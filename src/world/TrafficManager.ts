import * as THREE from 'three';
import type { HighwayConfig } from '../types';
import type { VehiclePhysics } from '../physics/VehiclePhysics';
import type { SplineRoad } from '../world/SplineRoad';

export type TrafficKind = 'kei_truck' | 'sedan' | 'box_van' | 'bus';

export interface TrafficVehicle {
  id: number;
  kind: TrafficKind;
  group: THREE.Group;
  brakeMat: THREE.MeshStandardMaterial;
  leftSignalMat: THREE.MeshBasicMaterial;
  rightSignalMat: THREE.MeshBasicMaterial;
  s: number;
  lateral: number;
  targetLane: number;
  speedMs: number; // positive = same direction, negative = oncoming toward player!
  targetSpeedMs: number;
  isOncoming: boolean;
  length: number;
  width: number;
  height: number;
  laneChangeTimer: number;
  signalDir: -1 | 0 | 1;
  active: boolean;
  nearMissedByPlayer: boolean;
  braking: boolean;
}

const KIND_SPECS: Record<TrafficKind, { l: number; w: number; h: number; speedMin: number; speedMax: number; colors: string[] }> = {
  kei_truck: {
    l: 3.7,
    w: 1.62,
    h: 1.82,
    speedMin: 68 / 3.6,
    speedMax: 92 / 3.6,
    colors: ['#eef1f4', '#cfd6df', '#7ea1c4', '#e8a538'],
  },
  sedan: {
    l: 4.65,
    w: 1.86,
    h: 1.46,
    speedMin: 82 / 3.6,
    speedMax: 122 / 3.6,
    colors: ['#f0f3f7', '#262b34', '#c92e2e', '#1f64b5', '#d9a42a', '#168f68', '#d7dde5'],
  },
  box_van: {
    l: 5.3,
    w: 1.98,
    h: 2.38,
    speedMin: 72 / 3.6,
    speedMax: 102 / 3.6,
    colors: ['#f2f4f7', '#cbd2dc', '#33628a', '#e09d2c'],
  },
  bus: {
    l: 10.6,
    w: 2.52,
    h: 3.20,
    speedMin: 68 / 3.6,
    speedMax: 94 / 3.6,
    colors: ['#edf1f5', '#1d5e96', '#d64928'],
  },
};

/**
 * Dense pooled Japanese highway AI traffic with lane-aligned SAME-DIRECTION + ONCOMING vehicles,
 * realistic sloped silhouettes, glowing headlights/taillights, braking lights, and amber turn signals.
 */
export class TrafficManager {
  public readonly root = new THREE.Group();
  public readonly pool: TrafficVehicle[] = [];
  private maxPoolSize = 56;
  private activeTargetCount = 30;
  private config: HighwayConfig;
  private blinkPhase = 0;

  private glassMat = new THREE.MeshStandardMaterial({ color: '#0f1726', roughness: 0.08, metalness: 0.72 });
  private tireMat = new THREE.MeshStandardMaterial({ color: '#141518', roughness: 0.85 });
  private rimMat = new THREE.MeshStandardMaterial({ color: '#b8c2d0', roughness: 0.25, metalness: 0.9 });
  private headlightMat = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#fff4d4', emissiveIntensity: 3.6 });
  private wheelGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.26, 14);
  private tmpPos = new THREE.Vector3();
  private tmpBasis = new THREE.Matrix4();
  private tmpForward = new THREE.Vector3();
  private tmpFlipQuat = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI);
  private tmpFrame = {
    s: 0,
    position: new THREE.Vector3(),
    tangent: new THREE.Vector3(),
    right: new THREE.Vector3(),
    up: new THREE.Vector3(),
    curvature: 0,
    bank: 0,
    yaw: 0,
    inTunnel: false,
    onBridge: false,
  };

  constructor(config: HighwayConfig) {
    this.config = config;
    this.wheelGeo.rotateZ(Math.PI / 2);

    const kinds: TrafficKind[] = ['sedan', 'sedan', 'sedan', 'sedan', 'box_van', 'kei_truck', 'bus'];
    for (let i = 0; i < this.maxPoolSize; i++) {
      const kind = kinds[i % kinds.length];
      const v = this.createVehicle(i, kind);
      v.group.visible = false;
      this.pool.push(v);
      this.root.add(v.group);
    }
  }

  public setConfig(config: HighwayConfig, playerS: number, spline: SplineRoad): void {
    this.config = config;
    for (const v of this.pool) {
      v.active = false;
      v.group.visible = false;
    }
    this.seedAround(playerS, spline);
  }

  public setDensityCount(count: number): void {
    this.activeTargetCount = Math.max(0, Math.min(this.maxPoolSize, count));
    let activeNow = 0;
    for (const v of this.pool) {
      if (v.active) {
        activeNow++;
        if (activeNow > this.activeTargetCount) {
          v.active = false;
          v.group.visible = false;
        }
      }
    }
  }

  private getOncomingLaneCount(): number {
    // Left half of the highway carries oncoming traffic to dodge!
    return this.config.lanes >= 4 ? 2 : 1;
  }

  private placeVehicle(v: TrafficVehicle, playerS: number, distAhead: number, lane: number, spline: SplineRoad): void {
    const oncomingCount = this.getOncomingLaneCount();
    const isOncoming = lane < oncomingCount;
    const spec = KIND_SPECS[v.kind];
    const baseSpeed = spec.speedMin + Math.random() * (spec.speedMax - spec.speedMin);

    v.s = playerS + distAhead;
    v.targetLane = lane;
    v.lateral = spline.getLaneOffset(lane);
    v.isOncoming = isOncoming;
    v.targetSpeedMs = isOncoming ? -(baseSpeed * 0.92) : baseSpeed;
    v.speedMs = v.targetSpeedMs;
    v.signalDir = 0;
    v.laneChangeTimer = 3.5 + Math.random() * 6.5;
    v.nearMissedByPlayer = false;
    v.active = true;
    v.group.visible = true;
  }

  public seedAround(playerS: number, spline: SplineRoad): void {
    let spawned = 0;
    for (const v of this.pool) {
      if (spawned >= this.activeTargetCount) {
        v.active = false;
        v.group.visible = false;
        continue;
      }
      // Spread cars evenly right in view starting ONLY 28m ahead!
      const lane = spawned % this.config.lanes;
      const distAhead = 28 + Math.floor(spawned / this.config.lanes) * 38 + Math.random() * 14;
      this.placeVehicle(v, playerS, distAhead, lane, spline);
      spawned++;
    }
  }

  private createVehicle(id: number, kind: TrafficKind): TrafficVehicle {
    const spec = KIND_SPECS[kind];
    const colorHex = spec.colors[id % spec.colors.length];
    const group = new THREE.Group();

    const bodyMat = new THREE.MeshStandardMaterial({
      color: colorHex,
      metalness: kind === 'sedan' ? 0.65 : 0.28,
      roughness: kind === 'sedan' ? 0.22 : 0.48,
    });
    const brakeMat = new THREE.MeshStandardMaterial({
      color: '#5a0c10',
      emissive: '#ff1f2d',
      emissiveIntensity: 2.2,
    });
    const leftSignalMat = new THREE.MeshBasicMaterial({ color: '#442600' });
    const rightSignalMat = new THREE.MeshBasicMaterial({ color: '#442600' });

    if (kind === 'kei_truck') {
      const cab = new THREE.Mesh(new THREE.BoxGeometry(spec.w, spec.h * 0.72, 1.55), bodyMat);
      cab.position.set(0, 0.92, -spec.l * 0.26);
      cab.castShadow = true;
      const glass = new THREE.Mesh(new THREE.BoxGeometry(spec.w * 0.92, 0.56, 0.95), this.glassMat);
      glass.position.set(0, 1.18, -spec.l * 0.34);
      const bed = new THREE.Mesh(new THREE.BoxGeometry(spec.w, 0.48, 2.05), bodyMat);
      bed.position.set(0, 0.64, spec.l * 0.22);
      const cargo = new THREE.Mesh(
        new THREE.BoxGeometry(spec.w * 0.88, 0.68, 1.8),
        new THREE.MeshStandardMaterial({ color: '#5c6b58', roughness: 0.9 })
      );
      cargo.position.set(0, 1.22, spec.l * 0.22);
      group.add(cab, glass, bed, cargo);
    } else if (kind === 'sedan') {
      // Sleeker Japanese sport sedan silhouette
      const lower = new THREE.Mesh(new THREE.BoxGeometry(spec.w, 0.62, spec.l), bodyMat);
      lower.position.set(0, 0.56, 0);
      lower.castShadow = true;
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(spec.w * 0.84, 0.48, spec.l * 0.54), this.glassMat);
      cabin.position.set(0, 1.06, 0.14);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(spec.w * 0.80, 0.08, spec.l * 0.38), bodyMat);
      roof.position.set(0, 1.32, 0.16);
      const bumper = new THREE.Mesh(new THREE.BoxGeometry(spec.w * 1.02, 0.18, 0.18), this.tireMat);
      bumper.position.set(0, 0.34, spec.l * 0.48);
      group.add(lower, cabin, roof, bumper);
    } else if (kind === 'box_van') {
      const box = new THREE.Mesh(new THREE.BoxGeometry(spec.w, spec.h * 0.80, spec.l), bodyMat);
      box.position.set(0, spec.h * 0.52, 0);
      box.castShadow = true;
      const wind = new THREE.Mesh(new THREE.BoxGeometry(spec.w * 0.92, 0.62, 0.14), this.glassMat);
      wind.position.set(0, spec.h * 0.66, -spec.l * 0.5);
      const sideGlass = new THREE.Mesh(new THREE.BoxGeometry(spec.w + 0.02, 0.56, spec.l * 0.72), this.glassMat);
      sideGlass.position.set(0, spec.h * 0.66, 0.1);
      group.add(box, wind, sideGlass);
    } else {
      const hull = new THREE.Mesh(new THREE.BoxGeometry(spec.w, spec.h * 0.86, spec.l), bodyMat);
      hull.position.set(0, spec.h * 0.53, 0);
      hull.castShadow = true;
      const winBand = new THREE.Mesh(new THREE.BoxGeometry(spec.w + 0.04, 0.96, spec.l * 0.92), this.glassMat);
      winBand.position.set(0, spec.h * 0.68, -0.05);
      const ac = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.28, 3.8), new THREE.MeshStandardMaterial({ color: '#d0d5dd' }));
      ac.position.set(0, spec.h * 0.98, 0.4);
      group.add(hull, winBand, ac);
    }

    // Wheels with bright metallic rim faces
    const wheelZ = spec.l * 0.32;
    const wheelX = spec.w * 0.49;
    const rimGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.28, 12);
    rimGeo.rotateZ(Math.PI / 2);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const w = new THREE.Mesh(this.wheelGeo, this.tireMat);
        w.position.set(sx * wheelX, 0.34, sz * wheelZ);
        const r = new THREE.Mesh(rimGeo, this.rimMat);
        r.position.copy(w.position);
        group.add(w, r);
      }
    }

    // Bright unmistakable Headlights (oncoming) & Taillights (same direction) + turn signals
    for (const side of [-1, 1]) {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.18, 0.10), this.headlightMat);
      hl.position.set(side * (spec.w * 0.34), 0.68, -spec.l * 0.5 - 0.03);
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 0.10), brakeMat);
      tl.position.set(side * (spec.w * 0.33), 0.72, spec.l * 0.5 + 0.03);
      const sig = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 0.14, 0.11),
        side < 0 ? leftSignalMat : rightSignalMat
      );
      sig.position.set(side * (spec.w * 0.46), 0.72, spec.l * 0.5 + 0.035);
      group.add(hl, tl, sig);
    }

    return {
      id,
      kind,
      group,
      brakeMat,
      leftSignalMat,
      rightSignalMat,
      s: 0,
      lateral: 0,
      targetLane: 0,
      speedMs: 25,
      targetSpeedMs: 25,
      isOncoming: false,
      length: spec.l,
      width: spec.w,
      height: spec.h,
      laneChangeTimer: 5,
      signalDir: 0,
      active: false,
      nearMissedByPlayer: false,
      braking: false,
    };
  }

  public update(dt: number, playerS: number, spline: SplineRoad, isNight: boolean): void {
    this.blinkPhase += dt * 4.2;
    const blinkOn = Math.sin(this.blinkPhase * Math.PI) > 0;
    this.headlightMat.emissiveIntensity = isNight ? 4.2 : 1.5;

    let activeCount = 0;
    for (const v of this.pool) if (v.active) activeCount++;

    const oncomingCount = this.getOncomingLaneCount();

    // Recycle or spawn up to target density right down the road ahead!
    for (const v of this.pool) {
      if (!v.active && activeCount < this.activeTargetCount) {
        const lane = Math.floor(Math.random() * this.config.lanes);
        this.placeVehicle(v, playerS, 140 + Math.random() * 240, lane, spline);
        activeCount++;
      }

      if (!v.active) continue;

      // Recycle vehicles passed behind or far ahead
      if (v.s < playerS - 45 || v.s > playerS + 460) {
        const lane = Math.floor(Math.random() * this.config.lanes);
        const distAhead = v.s < playerS - 45 ? 210 + Math.random() * 200 : 160 + Math.random() * 200;
        this.placeVehicle(v, playerS, distAhead, lane, spline);
      }

      // Safe following distance check within same-direction group
      let desiredSpeed = v.targetSpeedMs;
      v.braking = false;
      for (const other of this.pool) {
        if (!other.active || other.id === v.id || other.isOncoming !== v.isOncoming) continue;
        const ds = v.isOncoming ? v.s - other.s : other.s - v.s;
        if (ds > 0 && ds < 36 && Math.abs(other.lateral - v.lateral) < 2.1) {
          const safeGap = (v.length + other.length) * 0.5 + 14;
          if (ds < safeGap + 10) {
            desiredSpeed = Math.abs(other.speedMs) * 0.9 * (v.isOncoming ? -1 : 1);
            v.braking = true;
          }
        }
      }
      v.speedMs = THREE.MathUtils.lerp(v.speedMs, desiredSpeed, Math.min(1, dt * 3.0));
      v.s += v.speedMs * dt;

      // Keep same-direction cars switching between right lanes with amber signals (never cross into oncoming lanes!)
      if (!v.isOncoming && this.config.lanes - oncomingCount >= 2) {
        v.laneChangeTimer -= dt;
        const targetLat = spline.getLaneOffset(v.targetLane);
        const latDiff = targetLat - v.lateral;

        if (v.laneChangeTimer <= 0 && Math.abs(latDiff) < 0.08) {
          v.laneChangeTimer = 5 + Math.random() * 7;
          const dir = Math.random() > 0.5 ? 1 : -1;
          const candLane = v.targetLane + dir;
          if (candLane >= oncomingCount && candLane < this.config.lanes) {
            const candLat = spline.getLaneOffset(candLane);
            let clear = true;
            for (const other of this.pool) {
              if (!other.active || other.id === v.id) continue;
              if (Math.abs(other.s - v.s) < 22 && Math.abs(other.lateral - candLat) < 2.2) {
                clear = false;
                break;
              }
            }
            if (clear) {
              v.targetLane = candLane;
              v.signalDir = dir > 0 ? 1 : -1;
            }
          }
        }

        if (Math.abs(latDiff) > 0.05) {
          v.lateral += Math.sign(latDiff) * Math.min(Math.abs(latDiff), dt * 2.2);
        } else {
          v.signalDir = 0;
        }
      }

      // Brake & turn signal visuals
      v.brakeMat.emissiveIntensity = v.braking ? 5.2 : isNight ? 2.4 : 0.8;
      v.leftSignalMat.color.set(v.signalDir === -1 && blinkOn ? '#ffaa00' : '#3a2200');
      v.rightSignalMat.color.set(v.signalDir === 1 && blinkOn ? '#ffaa00' : '#3a2200');

      // Update world transform aligned to banked spline frame (flip 180° for oncoming!)
      spline.sampleAt(v.s, this.tmpFrame);
      this.tmpPos.copy(this.tmpFrame.position).addScaledVector(this.tmpFrame.right, v.lateral);
      v.group.position.copy(this.tmpPos);

      this.tmpForward.copy(this.tmpFrame.tangent).negate();
      this.tmpBasis.makeBasis(this.tmpFrame.right, this.tmpFrame.up, this.tmpForward);
      v.group.quaternion.setFromRotationMatrix(this.tmpBasis);
      if (v.isOncoming) {
        v.group.quaternion.multiply(this.tmpFlipQuat);
      }
    }
  }

  public getClosestPassingDistance(player: VehiclePhysics): number {
    let minD = Infinity;
    for (const v of this.pool) {
      if (!v.active) continue;
      const ds = Math.abs(v.s - player.s);
      if (ds < 14) {
        const dl = Math.abs(v.lateral - player.lateral);
        const d = Math.hypot(ds, dl);
        if (d < minD) minD = d;
      }
    }
    return minD;
  }

  public dispose(): void {
    this.wheelGeo.dispose();
    this.glassMat.dispose();
    this.tireMat.dispose();
    this.rimMat.dispose();
    this.headlightMat.dispose();
    this.root.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const m of mats) m.dispose();
      }
    });
  }
}
