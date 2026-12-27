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
  speedMs: number;
  targetSpeedMs: number;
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
    l: 3.6,
    w: 1.56,
    h: 1.78,
    speedMin: 68 / 3.6,
    speedMax: 92 / 3.6,
    colors: ['#eef1f4', '#cfd6df', '#7ea1c4'],
  },
  sedan: {
    l: 4.55,
    w: 1.80,
    h: 1.44,
    speedMin: 82 / 3.6,
    speedMax: 122 / 3.6,
    colors: ['#d7dce2', '#262b34', '#9c2d2d', '#2d4d70', '#c4ab7a', '#35403d'],
  },
  box_van: {
    l: 5.2,
    w: 1.92,
    h: 2.32,
    speedMin: 74 / 3.6,
    speedMax: 104 / 3.6,
    colors: ['#edf0f2', '#c8ced6', '#3d5870', '#d8a642'],
  },
  bus: {
    l: 10.6,
    w: 2.48,
    h: 3.15,
    speedMin: 72 / 3.6,
    speedMax: 96 / 3.6,
    colors: ['#e9edf2', '#1d5e96', '#cc522e'],
  },
};

/**
 * Pooled Japanese highway AI traffic with realistic lane bands, safe following distance,
 * brake lights, and animated amber turn signals during lane changes.
 */
export class TrafficManager {
  public readonly root = new THREE.Group();
  public readonly pool: TrafficVehicle[] = [];
  private maxPoolSize = 48;
  private activeTargetCount = 16;
  private config: HighwayConfig;
  private blinkPhase = 0;

  // Shared materials/geometries for minimal draw cost
  private glassMat = new THREE.MeshStandardMaterial({ color: '#111824', roughness: 0.12, metalness: 0.6 });
  private tireMat = new THREE.MeshStandardMaterial({ color: '#151618', roughness: 0.85 });
  private headlightMat = new THREE.MeshStandardMaterial({ color: '#fff8e8', emissive: '#fff0c8', emissiveIntensity: 2.4 });
  private wheelGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.24, 12);
  private tmpPos = new THREE.Vector3();
  private tmpBasis = new THREE.Matrix4();
  private tmpForward = new THREE.Vector3();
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

    const kinds: TrafficKind[] = ['sedan', 'sedan', 'sedan', 'box_van', 'kei_truck', 'bus'];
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

  public seedAround(playerS: number, spline: SplineRoad): void {
    let spawned = 0;
    for (const v of this.pool) {
      if (spawned >= this.activeTargetCount) {
        v.active = false;
        v.group.visible = false;
        continue;
      }
      const lane = spawned % this.config.lanes;
      const distAhead = 80 + spawned * 34 + Math.random() * 18;
      v.s = playerS + distAhead;
      v.targetLane = lane;
      v.lateral = spline.getLaneOffset(lane);
      const spec = KIND_SPECS[v.kind];
      v.targetSpeedMs = spec.speedMin + Math.random() * (spec.speedMax - spec.speedMin);
      v.speedMs = v.targetSpeedMs;
      v.signalDir = 0;
      v.laneChangeTimer = 3 + Math.random() * 8;
      v.nearMissedByPlayer = false;
      v.active = true;
      v.group.visible = true;
      spawned++;
    }
  }

  private createVehicle(id: number, kind: TrafficKind): TrafficVehicle {
    const spec = KIND_SPECS[kind];
    const colorHex = spec.colors[id % spec.colors.length];
    const group = new THREE.Group();

    const bodyMat = new THREE.MeshStandardMaterial({
      color: colorHex,
      metalness: kind === 'sedan' ? 0.55 : 0.25,
      roughness: kind === 'sedan' ? 0.3 : 0.52,
    });
    const brakeMat = new THREE.MeshStandardMaterial({
      color: '#5a0c10',
      emissive: '#ff1f2d',
      emissiveIntensity: 1.4,
    });
    const leftSignalMat = new THREE.MeshBasicMaterial({ color: '#442600' });
    const rightSignalMat = new THREE.MeshBasicMaterial({ color: '#442600' });

    if (kind === 'kei_truck') {
      // Cab forward + open flatbed cargo
      const cab = new THREE.Mesh(new THREE.BoxGeometry(spec.w, spec.h * 0.78, 1.45), bodyMat);
      cab.position.set(0, spec.h * 0.52, -spec.l * 0.28);
      cab.castShadow = true;
      const glass = new THREE.Mesh(new THREE.BoxGeometry(spec.w * 0.9, 0.5, 1.0), this.glassMat);
      glass.position.set(0, spec.h * 0.72, -spec.l * 0.34);
      const bed = new THREE.Mesh(new THREE.BoxGeometry(spec.w, 0.5, 2.0), bodyMat);
      bed.position.set(0, 0.62, spec.l * 0.22);
      const cargo = new THREE.Mesh(
        new THREE.BoxGeometry(spec.w * 0.88, 0.65, 1.75),
        new THREE.MeshStandardMaterial({ color: '#6b7562', roughness: 0.9 })
      );
      cargo.position.set(0, 1.15, spec.l * 0.22);
      group.add(cab, glass, bed, cargo);
    } else if (kind === 'sedan') {
      const lower = new THREE.Mesh(new THREE.BoxGeometry(spec.w, 0.68, spec.l), bodyMat);
      lower.position.set(0, 0.58, 0);
      lower.castShadow = true;
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(spec.w * 0.86, 0.54, spec.l * 0.52), this.glassMat);
      cabin.position.set(0, 1.12, 0.14);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(spec.w * 0.82, 0.08, spec.l * 0.36), bodyMat);
      roof.position.set(0, 1.40, 0.16);
      group.add(lower, cabin, roof);
    } else if (kind === 'box_van') {
      const box = new THREE.Mesh(new THREE.BoxGeometry(spec.w, spec.h * 0.82, spec.l), bodyMat);
      box.position.set(0, spec.h * 0.52, 0);
      box.castShadow = true;
      const wind = new THREE.Mesh(new THREE.BoxGeometry(spec.w * 0.92, 0.56, 0.14), this.glassMat);
      wind.position.set(0, spec.h * 0.64, -spec.l * 0.5);
      group.add(box, wind);
    } else {
      // Express Highway Bus
      const hull = new THREE.Mesh(new THREE.BoxGeometry(spec.w, spec.h * 0.86, spec.l), bodyMat);
      hull.position.set(0, spec.h * 0.53, 0);
      hull.castShadow = true;
      const winBand = new THREE.Mesh(new THREE.BoxGeometry(spec.w + 0.04, 0.95, spec.l * 0.92), this.glassMat);
      winBand.position.set(0, spec.h * 0.68, -0.05);
      const ac = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.28, 3.6), new THREE.MeshStandardMaterial({ color: '#d0d5dd' }));
      ac.position.set(0, spec.h * 0.98, 0.4);
      group.add(hull, winBand, ac);
    }

    // Wheels
    const wheelZ = spec.l * 0.32;
    const wheelX = spec.w * 0.48;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const w = new THREE.Mesh(this.wheelGeo, this.tireMat);
        w.position.set(sx * wheelX, 0.32, sz * wheelZ);
        group.add(w);
      }
    }

    // Headlights & Taillights
    for (const side of [-1, 1]) {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.08), this.headlightMat);
      hl.position.set(side * (spec.w * 0.35), 0.64, -spec.l * 0.5 - 0.02);
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.14, 0.08), brakeMat);
      tl.position.set(side * (spec.w * 0.34), 0.72, spec.l * 0.5 + 0.02);
      const sig = new THREE.Mesh(
        new THREE.BoxGeometry(0.16, 0.12, 0.09),
        side < 0 ? leftSignalMat : rightSignalMat
      );
      sig.position.set(side * (spec.w * 0.45), 0.72, spec.l * 0.5 + 0.025);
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
    this.headlightMat.emissiveIntensity = isNight ? 2.8 : 0.25;

    let activeCount = 0;
    for (const v of this.pool) if (v.active) activeCount++;

    // Recycle or spawn up to target density
    for (const v of this.pool) {
      if (!v.active && activeCount < this.activeTargetCount) {
        const lane = Math.floor(Math.random() * this.config.lanes);
        v.s = playerS + 260 + Math.random() * 280;
        v.targetLane = lane;
        v.lateral = spline.getLaneOffset(lane);
        const spec = KIND_SPECS[v.kind];
        v.targetSpeedMs = spec.speedMin + Math.random() * (spec.speedMax - spec.speedMin);
        v.speedMs = v.targetSpeedMs;
        v.signalDir = 0;
        v.laneChangeTimer = 3 + Math.random() * 7;
        v.nearMissedByPlayer = false;
        v.active = true;
        v.group.visible = true;
        activeCount++;
      }

      if (!v.active) continue;

      // Recycle vehicles far behind or too far ahead
      if (v.s < playerS - 75 || v.s > playerS + 680) {
        const lane = Math.floor(Math.random() * this.config.lanes);
        v.s = playerS + 320 + Math.random() * 260;
        v.targetLane = lane;
        v.lateral = spline.getLaneOffset(lane);
        v.signalDir = 0;
        v.nearMissedByPlayer = false;
      }

      // Safe following distance check
      let desiredSpeed = v.targetSpeedMs;
      v.braking = false;
      for (const other of this.pool) {
        if (!other.active || other.id === v.id) continue;
        const ds = other.s - v.s;
        if (ds > 0 && ds < 36 && Math.abs(other.lateral - v.lateral) < 2.2) {
          const safeGap = (v.length + other.length) * 0.5 + 14;
          if (ds < safeGap + 12) {
            desiredSpeed = Math.min(desiredSpeed, other.speedMs * 0.92);
            if (other.speedMs < v.speedMs - 1.5) v.braking = true;
          }
        }
      }
      v.speedMs = THREE.MathUtils.lerp(v.speedMs, desiredSpeed, Math.min(1, dt * 3.0));
      v.s += v.speedMs * dt;

      // Occasional lane changes with amber turn signal!
      v.laneChangeTimer -= dt;
      const targetLat = spline.getLaneOffset(v.targetLane);
      const latDiff = targetLat - v.lateral;

      if (v.laneChangeTimer <= 0 && Math.abs(latDiff) < 0.08) {
        v.laneChangeTimer = 6 + Math.random() * 9;
        const dir = Math.random() > 0.5 ? 1 : -1;
        const candidateLane = v.targetLane + dir;
        if (candidateLane >= 0 && candidateLane < this.config.lanes) {
          const candLat = spline.getLaneOffset(candidateLane);
          // Check clear space before lane change
          let clear = true;
          for (const other of this.pool) {
            if (!other.active || other.id === v.id) continue;
            if (Math.abs(other.s - v.s) < 22 && Math.abs(other.lateral - candLat) < 2.2) {
              clear = false;
              break;
            }
          }
          if (clear) {
            v.targetLane = candidateLane;
            v.signalDir = dir > 0 ? 1 : -1;
          }
        }
      }

      if (Math.abs(latDiff) > 0.05) {
        v.lateral += Math.sign(latDiff) * Math.min(Math.abs(latDiff), dt * 2.1);
      } else {
        v.signalDir = 0;
      }

      // Brake & turn-signal visuals
      v.brakeMat.emissiveIntensity = v.braking ? 4.4 : isNight ? 1.7 : 0.4;
      v.leftSignalMat.color.set(v.signalDir === -1 && blinkOn ? '#ffaa00' : '#3a2200');
      v.rightSignalMat.color.set(v.signalDir === 1 && blinkOn ? '#ffaa00' : '#3a2200');

      // Update world transform aligned to banked spline frame
      spline.sampleAt(v.s, this.tmpFrame);
      this.tmpPos.copy(this.tmpFrame.position).addScaledVector(this.tmpFrame.right, v.lateral);
      v.group.position.copy(this.tmpPos);

      this.tmpForward.copy(this.tmpFrame.tangent).negate();
      this.tmpBasis.makeBasis(this.tmpFrame.right, this.tmpFrame.up, this.tmpForward);
      v.group.quaternion.setFromRotationMatrix(this.tmpBasis);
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
