import * as THREE from 'three';
import type { CarSpec, InputState } from '../types';
import type { CityWorld } from './CityWorld';

export interface CityCollisionEvent {
  zone: 'front' | 'rear' | 'left' | 'right';
  intensity: number;
  worldPos: THREE.Vector3;
  normal: THREE.Vector3;
}

/**
 * Full 360-degree free-driving City Vehicle Physics (x, z, yaw) with:
 * - Forward + Reverse gear (-1..8)
 * - Drift slip yaw, nitro boost, speed-breaker jumps & gravity!
 * - Smooth sliding AABB building collision solver (never traps the player!)
 */
export class CityPhysics {
  public spec: CarSpec;
  public x = -60;
  public z = -120;
  public y = 0;
  public vy = 0;
  public airborne = false;
  public yaw = 0; // 0 = facing -Z
  public speed = 0; // m/s signed (+ forward, - reverse)
  public gear = 1;
  public rpm = 1000;
  public nitro = 1.0;
  public nitroActive = false;
  public drifting = false;
  public steerAngle = 0;
  public wheelSpin = 0;
  public bodyPitch = 0;
  public bodyRoll = 0;
  public engineMult = 1.0;
  public nitroCapMult = 1.0;
  public gripMult = 1.0;
  public steerSensitivity = 1.0;
  public distanceM = 0;
  public peakSpeedKmh = 0;
  public wrecked = false;
  public readonly worldPos = new THREE.Vector3();
  public readonly worldQuat = new THREE.Quaternion();
  private euler = new THREE.Euler(0, 0, 0, 'YXZ');

  constructor(spec: CarSpec) {
    this.spec = spec;
    this.reset(-60, 120, 0);
  }

  public setSpec(spec: CarSpec): void {
    this.spec = spec;
  }

  public reset(x: number, z: number, yaw = 0): void {
    this.x = x;
    this.z = z;
    this.y = 0;
    this.vy = 0;
    this.airborne = false;
    this.yaw = yaw;
    this.speed = 0;
    this.gear = 1;
    this.rpm = this.spec.idleRpm;
    this.distanceM = 0;
    this.peakSpeedKmh = 0;
    this.wrecked = false;
    this.syncTransform();
  }

  public flipDirection(): void {
    if (this.wrecked) return;
    this.yaw += Math.PI;
    this.speed = Math.max(0, Math.abs(this.speed) * 0.55);
    this.syncTransform();
  }

  public step(
    dt: number,
    input: InputState,
    world: CityWorld,
    gripScale: number,
    onCollision: (ev: CityCollisionEvent) => void
  ): void {
    const thr = this.wrecked ? 0 : input.throttle;
    const brk = this.wrecked ? 0.65 : input.brake;
    const steer = this.wrecked ? 0 : THREE.MathUtils.clamp(input.steer * this.steerSensitivity, -1, 1);

    // Nitro
    if (input.nitro && !this.wrecked && this.nitro > 0.03) {
      this.nitroActive = true;
      this.nitro = Math.max(0, this.nitro - (dt * 0.22) / this.nitroCapMult);
    } else {
      this.nitroActive = false;
      this.nitro = Math.min(1.0, this.nitro + dt * (this.drifting ? 0.24 : 0.11) * this.nitroCapMult);
    }

    // Reverse logic (snappy reverse up to ~80 km/h!)
    const wantsRev = !this.wrecked && brk > 0.2 && thr < 0.05 && this.speed <= 0.4;
    const maxSpeedMs = ((this.spec.topSpeedKmh * 0.78) * this.engineMult + (this.nitroActive ? 28 : 0)) / 3.6;

    let accel = 0;
    if (wantsRev || this.speed < -0.2) {
      this.gear = -1;
      accel = thr > 0.1 ? 30 : brk > 0.1 ? -18 : 6;
    } else {
      const drivePull = (24 + this.spec.stats.acceleration * 0.16) * this.engineMult * gripScale * this.gripMult;
      accel = (this.nitroActive ? Math.max(thr, 1) : thr) * drivePull + (this.nitroActive ? 14 : 0);
      if (brk > 0.05) accel -= brk * 36;
      if (input.handbrake) accel -= Math.sign(this.speed) * 14;
      accel -= this.speed * 0.26; // natural aero drag
      if (this.speed > maxSpeedMs) accel = Math.min(accel, -4);
      this.gear = Math.max(1, Math.min(this.spec.gears, 1 + Math.floor(Math.abs(this.speed) / 14)));
    }

    this.speed = THREE.MathUtils.clamp(this.speed + accel * dt, -22, maxSpeedMs + 8);
    if (Math.abs(this.speed) < 0.08 && thr < 0.05 && !wantsRev) this.speed = 0;

    // 360° Free Turning!
    const turnRate = (input.handbrake ? 2.85 : 2.15) * (0.45 + 0.55 * Math.min(1, Math.abs(this.speed) / 12));
    const revSign = this.speed >= -0.1 ? 1 : -1;
    if (!this.airborne && Math.abs(this.speed) > 0.2) {
      this.yaw -= steer * turnRate * revSign * dt;
    }
    this.steerAngle = THREE.MathUtils.lerp(this.steerAngle, -steer * 0.48, Math.min(1, dt * 14));
    this.drifting = !this.airborne && Math.abs(this.speed) > 15 && (input.handbrake || (Math.abs(steer) > 0.85 && Math.abs(this.speed) > 28));

    // Move along yaw heading
    const dx = -Math.sin(this.yaw) * this.speed * dt;
    const dz = -Math.cos(this.yaw) * this.speed * dt;
    this.x += dx;
    this.z += dz;
    this.distanceM += Math.hypot(dx, dz);

    // City Speed Breaker Jumps!
    let groundY = 0;
    for (const sb of world.speedBreakers) {
      if (Math.abs(this.x - sb.x) < sb.halfW && Math.abs(this.z - sb.z) < sb.halfD) {
        groundY = sb.height;
        if (!this.airborne && Math.abs(this.speed) > 24) {
          this.airborne = true;
          this.vy = THREE.MathUtils.clamp(Math.abs(this.speed) * 0.22, 5, 13);
        }
      }
    }
    if (this.airborne) {
      this.vy -= 15.8 * dt;
      this.y += this.vy * dt;
      if (this.y <= groundY && this.vy < 0) {
        this.y = groundY;
        this.vy = 0;
        this.airborne = false;
      }
    } else {
      this.y = THREE.MathUtils.lerp(this.y, groundY, Math.min(1, dt * 16));
    }

    // Perimeter outer ring wall bounce
    const lim = 332;
    if (Math.abs(this.x) > lim) {
      this.x = Math.sign(this.x) * lim;
      this.speed *= 0.65;
    }
    if (Math.abs(this.z) > lim) {
      this.z = Math.sign(this.z) * lim;
      this.speed *= 0.65;
    }

    // Smooth AABB Building Collisions (sliding deflection!)
    const pad = 1.6;
    for (const b of world.colliders) {
      if (this.x > b.minX - pad && this.x < b.maxX + pad && this.z > b.minZ - pad && this.z < b.maxZ + pad) {
        const dL = Math.abs(this.x - (b.minX - pad));
        const dR = Math.abs((b.maxX + pad) - this.x);
        const dT = Math.abs(this.z - (b.minZ - pad));
        const dB = Math.abs((b.maxZ + pad) - this.z);
        const minD = Math.min(dL, dR, dT, dB);
        const normal = new THREE.Vector3();
        if (minD === dL) { this.x = b.minX - pad; normal.set(-1, 0, 0); }
        else if (minD === dR) { this.x = b.maxX + pad; normal.set(1, 0, 0); }
        else if (minD === dT) { this.z = b.minZ - pad; normal.set(0, 0, -1); }
        else { this.z = b.maxZ + pad; normal.set(0, 0, 1); }

        const impact = THREE.MathUtils.clamp(Math.abs(this.speed) / 48, 0.14, 0.92);
        this.speed *= 0.45;
        onCollision({
          zone: 'front',
          intensity: impact,
          worldPos: new THREE.Vector3(this.x, this.y + 0.6, this.z),
          normal,
        });
      }
    }

    this.rpm = THREE.MathUtils.lerp(
      this.rpm,
      Math.min(this.spec.maxRpm, this.spec.idleRpm + (Math.abs(this.speed) / 65) * this.spec.redlineRpm + thr * 900),
      Math.min(1, dt * 14)
    );
    this.wheelSpin += (this.speed / this.spec.wheelRadius) * dt;
    this.bodyRoll = THREE.MathUtils.lerp(this.bodyRoll, steer * Math.min(1, Math.abs(this.speed) / 18) * 0.055, Math.min(1, dt * 10));
    this.bodyPitch = THREE.MathUtils.lerp(this.bodyPitch, this.airborne ? -this.vy * 0.018 : -accel * 0.002, Math.min(1, dt * 10));
    const kmh = Math.abs(this.speed) * 3.6;
    if (kmh > this.peakSpeedKmh) this.peakSpeedKmh = kmh;
    this.syncTransform();
  }

  public syncTransform(): void {
    this.worldPos.set(this.x, this.y, this.z);
    this.euler.set(0, this.yaw, 0, 'YXZ');
    this.worldQuat.setFromEuler(this.euler);
  }

  public getSpeedKmh(): number {
    return Math.abs(this.speed) * 3.6;
  }
}
