import * as THREE from 'three';
import type { CarSpec, HighwayConfig, RaceMarkerDot } from '../types';
import type { SplineRoad } from './SplineRoad';

export interface RivalRacer {
  id: number;
  name: string;
  color: string;
  group: THREE.Group;
  wheelMeshes: THREE.Object3D[];
  s: number;
  lateral: number;
  targetLane: number;
  speedMs: number;
  maxSpeedMs: number;
  skill: number;
  heightAboveRoad: number;
  verticalVel: number;
  airborne: boolean;
  airPitch: number;
  spinYaw: number;
  laneChangeTimer: number;
  finished: boolean;
  finishTimeSec: number;
  eliminated: boolean;
  takedownCooldown: number;
  active: boolean;
}

const RIVAL_LIVERIES = [
  { name: 'APEX-01', color: '#ef4444', accent: '#f8fafc' },
  { name: 'NOVA-07', color: '#f97316', accent: '#111827' },
  { name: 'ZENITH-4', color: '#22c55e', accent: '#0f172a' },
  { name: 'PULSE-9', color: '#06b6d4', accent: '#f8fafc' },
  { name: 'KRONOS-2', color: '#eab308', accent: '#111827' },
  { name: 'STRIKE-5', color: '#ec4899', accent: '#f8fafc' },
  { name: 'SPECTRE-8', color: '#e2e8f0', accent: '#2563eb' },
];

/**
 * Multi-car AI supercar racing manager with Takedowns, Knockout Elimination,
 * live Leader Gap distance calculation, and minimap progress dots.
 */
export class RivalManager {
  public readonly root = new THREE.Group();
  public readonly racers: RivalRacer[] = [];
  private config: HighwayConfig;
  private maxPool = 7;

  private glassMat = new THREE.MeshPhysicalMaterial({ color: '#09111f', roughness: 0.04, metalness: 0.72, clearcoat: 1.0 });
  private carbonMat = new THREE.MeshStandardMaterial({ color: '#171b22', roughness: 0.35, metalness: 0.55 });
  private tireMat = new THREE.MeshStandardMaterial({ color: '#14161a', roughness: 0.85 });
  private rimMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.2, metalness: 0.92 });
  private headlightMat = new THREE.MeshStandardMaterial({ color: '#f4fbff', emissive: '#e0f2fe', emissiveIntensity: 3.4 });
  private taillightMat = new THREE.MeshStandardMaterial({ color: '#7f1d1d', emissive: '#ff1f2d', emissiveIntensity: 3.2 });
  private wheelGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.32, 16);
  private tmpPos = new THREE.Vector3();
  private tmpBasis = new THREE.Matrix4();
  private tmpForward = new THREE.Vector3();
  private tmpQuatPitch = new THREE.Quaternion();
  private tmpQuatYaw = new THREE.Quaternion();
  private xAxis = new THREE.Vector3(1, 0, 0);
  private yAxis = new THREE.Vector3(0, 1, 0);
  private tmpFrame = {
    s: 0, position: new THREE.Vector3(), tangent: new THREE.Vector3(),
    right: new THREE.Vector3(), up: new THREE.Vector3(), curvature: 0, bank: 0, yaw: 0,
    inTunnel: false, onBridge: false,
  };

  constructor(config: HighwayConfig) {
    this.config = config;
    this.wheelGeo.rotateZ(Math.PI / 2);

    for (let i = 0; i < this.maxPool; i++) {
      const liv = RIVAL_LIVERIES[i % RIVAL_LIVERIES.length];
      const built = this.createRivalMesh(liv.color, liv.accent);
      built.group.visible = false;
      this.root.add(built.group);
      this.racers.push({
        id: i,
        name: liv.name,
        color: liv.color,
        group: built.group,
        wheelMeshes: built.wheels,
        s: 0,
        lateral: 0,
        targetLane: 1,
        speedMs: 0,
        maxSpeedMs: 90,
        skill: 0.75,
        heightAboveRoad: 0,
        verticalVel: 0,
        airborne: false,
        airPitch: 0,
        spinYaw: 0,
        laneChangeTimer: 2,
        finished: false,
        finishTimeSec: 0,
        eliminated: false,
        takedownCooldown: 0,
        active: false,
      });
    }
  }

  private createRivalMesh(color: string, accent: string): { group: THREE.Group; wheels: THREE.Object3D[] } {
    const group = new THREE.Group();
    const bodyMat = new THREE.MeshPhysicalMaterial({
      color, metalness: 0.82, roughness: 0.14, clearcoat: 1.0, clearcoatRoughness: 0.03,
    });
    const accentMat = new THREE.MeshStandardMaterial({ color: accent, roughness: 0.3, metalness: 0.4 });

    const lower = new THREE.Mesh(new THREE.BoxGeometry(2.02, 0.46, 4.72), bodyMat);
    lower.position.set(0, 0.46, 0);
    lower.castShadow = true;
    const nose = new THREE.Mesh(new THREE.BoxGeometry(1.90, 0.24, 1.35), bodyMat);
    nose.position.set(0, 0.56, -1.75);
    nose.rotation.x = 0.14;
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.40, 1.92), this.glassMat);
    canopy.position.set(0, 0.88, -0.02);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.06, 1.1), accentMat);
    roof.position.set(0, 1.10, 0.06);
    const splitter = new THREE.Mesh(new THREE.BoxGeometry(2.06, 0.05, 0.52), this.carbonMat);
    splitter.position.set(0, 0.18, -2.28);
    const rearWing = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.05, 0.34), this.carbonMat);
    rearWing.position.set(0, 1.04, 2.18);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.03, 4.4), accentMat);
    stripe.position.set(0, 0.70, 0.0);

    group.add(lower, nose, canopy, roof, splitter, rearWing, stripe);

    for (const s of [-1, 1]) {
      const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.38, 0.18), this.carbonMat);
      pylon.position.set(s * 0.56, 0.84, 2.12);
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.09, 0.10), this.headlightMat);
      hl.position.set(s * 0.68, 0.52, -2.35);
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.08, 0.10), this.taillightMat);
      tl.position.set(s * 0.62, 0.60, 2.38);
      group.add(pylon, hl, tl);
    }

    const markerMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.92 });
    const marker = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), markerMat);
    marker.position.set(0, 2.05, 0);
    group.add(marker);

    const wheels: THREE.Object3D[] = [];
    for (const sx of [-1, 1]) {
      for (const sz of [-1.42, 1.42]) {
        const w = new THREE.Mesh(this.wheelGeo, this.tireMat);
        w.position.set(sx * 0.98, 0.35, sz);
        const r = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.34, 12).rotateZ(Math.PI / 2), this.rimMat);
        w.add(r);
        group.add(w);
        wheels.push(w);
      }
    }
    return { group, wheels };
  }

  public setupRace(
    count: number,
    startS: number,
    playerSpec: CarSpec,
    skillMin: number,
    skillMax: number,
    spline: SplineRoad
  ): void {
    const oncomingCount = this.config.lanes >= 5 ? 2 : 1;
    const minLane = oncomingCount;
    const laneCount = Math.max(1, this.config.lanes - oncomingCount);
    const activeCount = Math.max(0, Math.min(this.maxPool, count));

    for (let i = 0; i < this.racers.length; i++) {
      const rv = this.racers[i];
      if (i >= activeCount) {
        rv.active = false;
        rv.group.visible = false;
        continue;
      }

      const frac = activeCount <= 1 ? 0.5 : i / (activeCount - 1);
      rv.skill = skillMin + frac * (skillMax - skillMin);
      rv.maxSpeedMs = Math.max(66, (playerSpec.topSpeedKmh / 3.6) * rv.skill);
      const laneIdx = minLane + (i % laneCount);
      rv.targetLane = laneIdx;
      rv.lateral = spline.getLaneOffset(laneIdx);
      rv.s = startS + 10 + Math.floor(i / 2) * 10 + (i % 2) * 4;
      rv.speedMs = 0;
      rv.heightAboveRoad = 0;
      rv.verticalVel = 0;
      rv.airborne = false;
      rv.airPitch = 0;
      rv.spinYaw = 0;
      rv.laneChangeTimer = 1.8 + Math.random() * 2.5;
      rv.finished = false;
      rv.finishTimeSec = 0;
      rv.eliminated = false;
      rv.takedownCooldown = 0;
      rv.active = true;
      rv.group.visible = true;
      this.syncTransform(rv, spline);
    }
  }

  public triggerTakedown(rv: RivalRacer): void {
    if (rv.eliminated) return;
    rv.eliminated = true;
    rv.takedownCooldown = 3.0;
    rv.speedMs *= 0.25;
    rv.spinYaw = 0.01;
  }

  public eliminateLowest(playerS: number): { target: 'player' | RivalRacer | null } {
    let minS = playerS;
    let lowest: 'player' | RivalRacer | null = 'player';
    let remainingRivals = 0;
    for (const rv of this.racers) {
      if (!rv.active || rv.eliminated) continue;
      remainingRivals++;
      if (rv.s < minS) {
        minS = rv.s;
        lowest = rv;
      }
    }
    if (remainingRivals === 0) return { target: null };
    if (lowest && lowest !== 'player') {
      lowest.eliminated = true;
      lowest.group.visible = false;
      lowest.active = false;
    }
    return { target: lowest };
  }

  public hideAll(): void {
    for (const rv of this.racers) {
      rv.active = false;
      rv.group.visible = false;
    }
  }

  public update(
    dt: number,
    playerS: number,
    raceDistanceM: number,
    elapsedSec: number,
    spline: SplineRoad,
    trafficPool: { active: boolean; s: number; lateral: number; length: number }[],
    started: boolean
  ): void {
    const oncomingCount = this.config.lanes >= 5 ? 2 : 1;
    const minLane = oncomingCount;
    const maxLane = this.config.lanes - 1;

    for (const rv of this.racers) {
      if (!rv.active) continue;
      if (!started) {
        this.syncTransform(rv, spline);
        continue;
      }

      if (rv.eliminated) {
        rv.takedownCooldown -= dt;
        rv.spinYaw += dt * 7.5;
        rv.speedMs = Math.max(0, rv.speedMs - dt * 18);
        rv.s += rv.speedMs * dt;
        this.syncTransform(rv, spline);
        if (rv.takedownCooldown <= 0) {
          rv.active = false;
          rv.group.visible = false;
        }
        continue;
      }

      const deltaToPlayer = rv.s - playerS;
      let targetSpeed = rv.maxSpeedMs;
      if (deltaToPlayer > 180) targetSpeed *= 0.86;
      else if (deltaToPlayer < -150) targetSpeed *= 1.09;
      if (rv.finished) targetSpeed = Math.min(targetSpeed, 42);

      rv.laneChangeTimer -= dt;
      let blockedAhead = false;
      for (const tv of trafficPool) {
        if (!tv.active) continue;
        const ds = tv.s - rv.s;
        if (ds > 4 && ds < 42 && Math.abs(tv.lateral - rv.lateral) < 2.1) {
          blockedAhead = true;
          if (ds < 16) targetSpeed = Math.min(targetSpeed, 28);
          break;
        }
      }

      if ((blockedAhead || rv.laneChangeTimer <= 0) && minLane < maxLane) {
        rv.laneChangeTimer = 2.4 + Math.random() * 2.8;
        const alt = rv.targetLane < maxLane ? rv.targetLane + 1 : rv.targetLane - 1;
        rv.targetLane = Math.max(minLane, Math.min(maxLane, alt));
      }

      const accel = rv.airborne ? 0 : rv.speedMs < targetSpeed ? 14.5 * rv.skill : -12;
      rv.speedMs = THREE.MathUtils.clamp(rv.speedMs + accel * dt, 10, rv.maxSpeedMs * 1.12);
      rv.s += rv.speedMs * dt;

      const targetLat = spline.getLaneOffset(rv.targetLane);
      const latDiff = targetLat - rv.lateral;
      if (Math.abs(latDiff) > 0.05 && !rv.airborne) {
        rv.lateral += Math.sign(latDiff) * Math.min(Math.abs(latDiff), dt * 6.2);
      }

      const rampSample = spline.sampleRampAt(rv.s, rv.lateral);
      if (!rv.airborne) {
        if (rampSample.ramp && rampSample.slope > 0.08 && rv.speedMs > 28) {
          rv.heightAboveRoad = rampSample.height;
          if (rampSample.ramp.kind === 'jump_ramp' && rv.s > rampSample.ramp.sStart + rampSample.ramp.length * 0.88) {
            rv.airborne = true;
            rv.verticalVel = THREE.MathUtils.clamp(rv.speedMs * rampSample.slope * 1.2, 6, 16);
          }
        } else {
          rv.heightAboveRoad = THREE.MathUtils.lerp(rv.heightAboveRoad, rampSample.height, Math.min(1, dt * 16));
        }
        rv.airPitch = THREE.MathUtils.lerp(rv.airPitch, rampSample.slope * 0.65, Math.min(1, dt * 12));
      } else {
        rv.verticalVel -= 15.8 * dt;
        rv.heightAboveRoad += rv.verticalVel * dt;
        rv.airPitch = THREE.MathUtils.lerp(rv.airPitch, rv.verticalVel * 0.015, Math.min(1, dt * 6));
        if (rv.heightAboveRoad <= rampSample.height && rv.verticalVel < 0) {
          rv.heightAboveRoad = rampSample.height;
          rv.verticalVel = 0;
          rv.airborne = false;
        }
      }

      if (!rv.finished && rv.s >= raceDistanceM) {
        rv.finished = true;
        rv.finishTimeSec = elapsedSec;
      }

      for (const w of rv.wheelMeshes) w.rotation.x -= (rv.speedMs / 0.35) * dt;
      this.syncTransform(rv, spline);
    }
  }

  public getPlayerPosition(playerS: number, startS: number, raceDistanceM: number): {
    position: number;
    total: number;
    leaderGapM: number;
    dots: RaceMarkerDot[];
  } {
    let ahead = 0;
    let total = 1;
    let maxS = playerS;
    const dots: RaceMarkerDot[] = [];
    const span = Math.max(100, raceDistanceM - startS);

    for (const rv of this.racers) {
      if (!rv.active || rv.eliminated) continue;
      total++;
      if (rv.s > playerS) ahead++;
      if (rv.s > maxS) maxS = rv.s;
      dots.push({
        id: rv.name,
        frac: THREE.MathUtils.clamp((rv.s - startS) / span, 0, 1),
        color: rv.color,
        isPlayer: false,
      });
    }
    dots.push({
      id: 'YOU',
      frac: THREE.MathUtils.clamp((playerS - startS) / span, 0, 1),
      color: '#ffffff',
      isPlayer: true,
    });
    return { position: ahead + 1, total, leaderGapM: Math.round(maxS - playerS), dots };
  }

  public getDraftingTarget(playerS: number, playerLat: number): RivalRacer | null {
    for (const rv of this.racers) {
      if (!rv.active || rv.eliminated) continue;
      const ds = rv.s - playerS;
      if (ds > 5 && ds < 34 && Math.abs(rv.lateral - playerLat) < 2.2) return rv;
    }
    return null;
  }

  private syncTransform(rv: RivalRacer, spline: SplineRoad): void {
    spline.sampleAt(rv.s, this.tmpFrame);
    this.tmpPos
      .copy(this.tmpFrame.position)
      .addScaledVector(this.tmpFrame.right, rv.lateral)
      .addScaledVector(this.tmpFrame.up, rv.heightAboveRoad);
    rv.group.position.copy(this.tmpPos);
    this.tmpForward.copy(this.tmpFrame.tangent).negate();
    this.tmpBasis.makeBasis(this.tmpFrame.right, this.tmpFrame.up, this.tmpForward);
    rv.group.quaternion.setFromRotationMatrix(this.tmpBasis);
    this.tmpQuatYaw.setFromAxisAngle(this.yAxis, rv.spinYaw);
    rv.group.quaternion.multiply(this.tmpQuatYaw);
    this.tmpQuatPitch.setFromAxisAngle(this.xAxis, rv.airPitch);
    rv.group.quaternion.multiply(this.tmpQuatPitch);
  }

  public dispose(): void {
    this.wheelGeo.dispose();
    this.glassMat.dispose();
    this.carbonMat.dispose();
    this.tireMat.dispose();
    this.rimMat.dispose();
    this.headlightMat.dispose();
    this.taillightMat.dispose();
    this.root.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const m of mats) m.dispose();
      }
    });
  }
}
