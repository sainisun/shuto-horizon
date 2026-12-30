import * as THREE from 'three';
import type { CameraMode } from '../types';
import type { VehicleRig } from '../assets/VehicleLoader';
import type { VehiclePhysics } from '../physics/VehiclePhysics';

export const CAMERA_MODES: CameraMode[] = ['chase_near', 'chase_far', 'bumper', 'cockpit', 'look_back'];

export const CAMERA_LABELS: Record<CameraMode, string> = {
  chase_near: 'Chase Near',
  chase_far: 'Chase Far',
  bumper: 'Hood',
  cockpit: 'Cockpit',
  look_back: 'Rear',
};

/**
 * 5-mode cinematic vehicle camera rig with smooth lag, speed-based dynamic FOV,
 * rear-view look-back, nitro kickback, and impact camera shake.
 */
export class CameraRig {
  public mode: CameraMode = 'chase_near';
  public forceLookBack = false;
  public shakeIntensity = 0;
  public orbitYaw = 0;
  public orbitPitch = 0;
  public orbitActive = false;

  private currentPos = new THREE.Vector3(0, 14, 10);
  private currentLook = new THREE.Vector3(0, 11, -10);
  private desiredPos = new THREE.Vector3();
  private desiredLook = new THREE.Vector3();
  private tmpOffset = new THREE.Vector3();
  private tmpLookOffset = new THREE.Vector3();
  private baseFov = 48; // Narrower simulator FOV makes distant vehicles & plates look ~15% larger!
  private gSurge = 0; // smoothed longitudinal G pullback/dive
  private driftSwing = 0; // lateral swing revealing rear quarter on slides
  private camRoll = 0; // subtle horizon bank into corners
  private vibPhase = 0;

  public cycleMode(): CameraMode {
    this.resetOrbit();
    const idx = CAMERA_MODES.indexOf(this.mode);
    this.mode = CAMERA_MODES[(idx + 1) % CAMERA_MODES.length];
    return this.mode;
  }

  public addOrbit(dYaw: number, dPitch: number): void {
    this.orbitYaw += dYaw;
    this.orbitPitch = THREE.MathUtils.clamp(this.orbitPitch + dPitch, -0.24, 0.92);
    this.orbitActive = true;
  }

  public resetOrbit(): void {
    this.orbitYaw = 0;
    this.orbitPitch = 0;
    this.orbitActive = false;
  }

  public addShake(amount: number): void {
    this.shakeIntensity = Math.min(1.0, this.shakeIntensity + amount);
  }

  public snapTo(camera: THREE.PerspectiveCamera, physics: VehiclePhysics, rig: VehicleRig): void {
    this.gSurge = 0;
    this.driftSwing = 0;
    this.camRoll = 0;
    this.computeTargets(physics, rig);
    this.currentPos.copy(this.desiredPos);
    this.currentLook.copy(this.desiredLook);
    camera.position.copy(this.currentPos);
    camera.lookAt(this.currentLook);
  }

  private computeTargets(physics: VehiclePhysics, rig: VehicleRig): void {
    const q = physics.worldQuat;
    const p = physics.worldPos;
    const speedNorm = THREE.MathUtils.clamp(physics.getSpeedKmh() / 350, 0, 1);
    const activeMode: CameraMode = this.forceLookBack ? 'look_back' : this.mode;
    const carH = physics.spec.dimensions.height * 1.25;

    // 360° Free Orbit Camera around player car while driving!
    if (this.orbitActive && !this.forceLookBack) {
      const dist = activeMode === 'chase_far' ? 9.6 : 7.4;
      const pitch = THREE.MathUtils.clamp(0.26 + this.orbitPitch, 0.06, 1.28);
      const horiz = Math.cos(pitch) * dist;
      const oy = Math.sin(pitch) * dist + carH * 0.56;
      const ox = Math.sin(this.orbitYaw) * horiz;
      const oz = Math.cos(this.orbitYaw) * horiz;
      this.tmpOffset.set(ox, oy, oz);
      this.tmpLookOffset.set(0, carH * 0.54, 0);
      this.desiredPos.copy(p).add(this.tmpOffset.applyQuaternion(q));
      this.desiredLook.copy(p).add(this.tmpLookOffset.applyQuaternion(q));
      return;
    }

    if (activeMode === 'look_back') {
      this.tmpOffset.set(0, Math.max(2.95, carH + 0.72), -6.85);
      this.tmpLookOffset.set(0, 1.05, 32);
      this.desiredPos.copy(p).add(this.tmpOffset.applyQuaternion(q));
      this.desiredLook.copy(p).add(this.tmpLookOffset.applyQuaternion(q));
    } else if (activeMode === 'chase_near') {
      // Elevated expressway angle so road opens up far ahead & distant vehicles read much bigger!
      this.tmpOffset.set(
        this.driftSwing,
        Math.max(3.15, carH + 0.92) + speedNorm * 0.22 - Math.min(0.08, this.gSurge * 0.05),
        6.95 + this.gSurge * 0.55 + (physics.nitroActive ? 0.5 : 0) + speedNorm * 0.35
      );
      this.tmpLookOffset.set(-this.driftSwing * 0.6 + physics.visualSteerAngle * -4.2, 1.05, -52);
      this.desiredPos.copy(p).add(this.tmpOffset.applyQuaternion(q));
      this.desiredLook.copy(p).add(this.tmpLookOffset.applyQuaternion(q));
    } else if (activeMode === 'chase_far') {
      this.tmpOffset.set(
        this.driftSwing * 1.15,
        Math.max(4.45, carH + 1.98) + speedNorm * 0.32,
        9.4 + this.gSurge * 0.7 + (physics.nitroActive ? 0.65 : 0) + speedNorm * 0.45
      );
      this.tmpLookOffset.set(-this.driftSwing * 0.5 + physics.visualSteerAngle * -4.8, 1.12, -62);
      this.desiredPos.copy(p).add(this.tmpOffset.applyQuaternion(q));
      this.desiredLook.copy(p).add(this.tmpLookOffset.applyQuaternion(q));
    } else if (activeMode === 'bumper') {
      this.tmpOffset.set(0, Math.max(1.18, carH * 0.72), -1.95 + this.gSurge * 0.08);
      this.tmpLookOffset.set(physics.visualSteerAngle * -5.2, Math.max(0.95, carH * 0.65), -52);
      this.desiredPos.copy(p).add(this.tmpOffset.applyQuaternion(q));
      this.desiredLook.copy(p).add(this.tmpLookOffset.applyQuaternion(q));
    } else {
      // Driver eye position framed cleanly behind the 3-spoke steering wheel & digital dash with wide road view!
      rig.cockpitAnchor.getWorldPosition(this.desiredPos);
      this.tmpOffset.set(-physics.bodyRoll * 0.55, -Math.abs(physics.bodyPitch) * 0.16, this.gSurge * 0.045);
      this.desiredPos.add(this.tmpOffset.applyQuaternion(q));
      this.tmpLookOffset.set(
        rig.cockpitAnchor.position.x * 1.25 + physics.visualSteerAngle * -5.8,
        rig.cockpitAnchor.position.y * 1.25 - 0.14,
        -44
      );
      this.desiredLook.copy(p).add(this.tmpLookOffset.applyQuaternion(q));
    }
  }

  public update(dt: number, camera: THREE.PerspectiveCamera, physics: VehiclePhysics, rig: VehicleRig): void {
    // Smooth G-force surge & drift rear-quarter swing
    const targetSurge = THREE.MathUtils.clamp(physics.longAccel / 14, -0.55, 0.9);
    this.gSurge = THREE.MathUtils.lerp(this.gSurge, targetSurge, Math.min(1, dt * 5.2));
    const targetSwing = THREE.MathUtils.clamp(physics.slipAngle * 2.1, -1.35, 1.35);
    this.driftSwing = THREE.MathUtils.lerp(this.driftSwing, targetSwing, Math.min(1, dt * 4.5));
    const targetRoll = THREE.MathUtils.clamp(physics.visualSteerAngle * 0.095 + physics.slipAngle * -0.04, -0.045, 0.045);
    this.camRoll = THREE.MathUtils.lerp(this.camRoll, targetRoll, Math.min(1, dt * 6.0));

    this.computeTargets(physics, rig);

    const isFixed = !this.orbitActive && (this.mode === 'bumper' || this.mode === 'cockpit');
    if (isFixed) {
      this.currentPos.copy(this.desiredPos);
      this.currentLook.copy(this.desiredLook);
    } else {
      const followRate = 1 - Math.exp(-(this.orbitActive ? 18.0 : 11.5) * dt);
      const lookRate = 1 - Math.exp(-(this.orbitActive ? 22.0 : 15.0) * dt);
      this.currentPos.lerp(this.desiredPos, followRate);
      this.currentLook.lerp(this.desiredLook, lookRate);
    }

    // Dynamic speed + nitro FOV (tighter simulator range avoids tiny-car fisheye!)
    const speedKmh = physics.getSpeedKmh();
    const targetFov =
      this.baseFov +
      THREE.MathUtils.clamp(speedKmh / 360, 0, 1) * (isFixed ? 10 : 8.5) +
      (physics.nitroActive ? 5.5 : 0);
    camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, Math.min(1, dt * 6));
    camera.updateProjectionMatrix();

    // Smooth impact shake + harmonic high-speed / rumble-strip vibration
    this.shakeIntensity = Math.max(0, this.shakeIntensity - dt * 3.0);
    this.vibPhase += dt * (28 + speedKmh * 0.14);
    const rumbleAmt = physics.onRumbleStrip && !physics.airborne ? 0.042 * Math.min(1, speedKmh / 90) : 0;
    const micro = speedKmh > 180 ? ((speedKmh - 180) / 220) * 0.014 : 0;
    const sx = (Math.sin(this.vibPhase * 1.37) * (micro + rumbleAmt)) + (Math.random() - 0.5) * this.shakeIntensity * 0.44;
    const sy = (Math.cos(this.vibPhase * 2.13) * (micro + rumbleAmt * 1.4)) + (Math.random() - 0.5) * this.shakeIntensity * 0.38;

    camera.position.set(this.currentPos.x + sx, this.currentPos.y + sy, this.currentPos.z);
    camera.lookAt(this.currentLook);
    if (!this.orbitActive && Math.abs(this.camRoll) > 0.0005 && !this.forceLookBack) {
      camera.rotateZ(this.camRoll);
    }
  }
}
