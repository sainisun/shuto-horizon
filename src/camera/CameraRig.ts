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

  private currentPos = new THREE.Vector3(0, 14, 10);
  private currentLook = new THREE.Vector3(0, 11, -10);
  private desiredPos = new THREE.Vector3();
  private desiredLook = new THREE.Vector3();
  private tmpOffset = new THREE.Vector3();
  private tmpLookOffset = new THREE.Vector3();
  private baseFov = 54;
  private gSurge = 0; // smoothed longitudinal G pullback/dive
  private driftSwing = 0; // lateral swing revealing rear quarter on slides
  private camRoll = 0; // subtle horizon bank into corners
  private vibPhase = 0;

  public cycleMode(): CameraMode {
    const idx = CAMERA_MODES.indexOf(this.mode);
    this.mode = CAMERA_MODES[(idx + 1) % CAMERA_MODES.length];
    return this.mode;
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

    if (activeMode === 'look_back') {
      this.tmpOffset.set(0, 1.95, -5.4);
      this.tmpLookOffset.set(0, 1.0, 28);
      this.desiredPos.copy(p).add(this.tmpOffset.applyQuaternion(q));
      this.desiredLook.copy(p).add(this.tmpLookOffset.applyQuaternion(q));
    } else if (activeMode === 'chase_near') {
      // Elevated, wide expressway chase view so road ahead & overtaking lanes read clearly far ahead!
      this.tmpOffset.set(
        this.driftSwing,
        2.08 + speedNorm * 0.16 - Math.min(0.08, this.gSurge * 0.05),
        5.85 + this.gSurge * 0.55 + (physics.nitroActive ? 0.5 : 0) + speedNorm * 0.4
      );
      this.tmpLookOffset.set(-this.driftSwing * 0.6 + physics.visualSteerAngle * -4.2, 1.24, -46);
      this.desiredPos.copy(p).add(this.tmpOffset.applyQuaternion(q));
      this.desiredLook.copy(p).add(this.tmpLookOffset.applyQuaternion(q));
    } else if (activeMode === 'chase_far') {
      this.tmpOffset.set(
        this.driftSwing * 1.15,
        3.02 + speedNorm * 0.28,
        8.4 + this.gSurge * 0.7 + (physics.nitroActive ? 0.7 : 0) + speedNorm * 0.5
      );
      this.tmpLookOffset.set(-this.driftSwing * 0.5 + physics.visualSteerAngle * -4.8, 1.38, -56);
      this.desiredPos.copy(p).add(this.tmpOffset.applyQuaternion(q));
      this.desiredLook.copy(p).add(this.tmpLookOffset.applyQuaternion(q));
    } else if (activeMode === 'bumper') {
      this.tmpOffset.set(0, 0.92, -1.55 + this.gSurge * 0.08);
      this.tmpLookOffset.set(physics.visualSteerAngle * -5.2, 0.85, -48);
      this.desiredPos.copy(p).add(this.tmpOffset.applyQuaternion(q));
      this.desiredLook.copy(p).add(this.tmpLookOffset.applyQuaternion(q));
    } else {
      // Driver eye position framed cleanly behind the 3-spoke steering wheel & digital dash with wide road view!
      rig.cockpitAnchor.getWorldPosition(this.desiredPos);
      this.tmpOffset.set(-physics.bodyRoll * 0.55, -Math.abs(physics.bodyPitch) * 0.16, this.gSurge * 0.045);
      this.desiredPos.add(this.tmpOffset.applyQuaternion(q));
      this.tmpLookOffset.set(
        rig.cockpitAnchor.position.x + physics.visualSteerAngle * -5.8,
        rig.cockpitAnchor.position.y - 0.12,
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

    const isFixed = this.mode === 'bumper' || this.mode === 'cockpit';
    if (isFixed) {
      this.currentPos.copy(this.desiredPos);
      this.currentLook.copy(this.desiredLook);
    } else {
      const followRate = 1 - Math.exp(-11.5 * dt);
      const lookRate = 1 - Math.exp(-15.0 * dt);
      this.currentPos.lerp(this.desiredPos, followRate);
      this.currentLook.lerp(this.desiredLook, lookRate);
    }

    // Dynamic speed + nitro FOV (tighter simulator range avoids tiny-car fisheye!)
    const speedKmh = physics.getSpeedKmh();
    const targetFov =
      this.baseFov +
      THREE.MathUtils.clamp(speedKmh / 360, 0, 1) * (isFixed ? 12 : 10.5) +
      (physics.nitroActive ? 6.5 : 0);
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
    if (Math.abs(this.camRoll) > 0.0005 && !this.forceLookBack) {
      camera.rotateZ(this.camRoll);
    }
  }
}
