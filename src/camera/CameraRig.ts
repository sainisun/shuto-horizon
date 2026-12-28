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
  private baseFov = 62;

  public cycleMode(): CameraMode {
    const idx = CAMERA_MODES.indexOf(this.mode);
    this.mode = CAMERA_MODES[(idx + 1) % CAMERA_MODES.length];
    return this.mode;
  }

  public addShake(amount: number): void {
    this.shakeIntensity = Math.min(1.0, this.shakeIntensity + amount);
  }

  public snapTo(camera: THREE.PerspectiveCamera, physics: VehiclePhysics, rig: VehicleRig): void {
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
      this.tmpOffset.set(0, 2.35, -5.8);
      this.tmpLookOffset.set(0, 1.0, 24);
      this.desiredPos.copy(p).add(this.tmpOffset.applyQuaternion(q));
      this.desiredLook.copy(p).add(this.tmpLookOffset.applyQuaternion(q));
    } else if (activeMode === 'chase_near') {
      this.tmpOffset.set(0, 2.25 + speedNorm * 0.25, 6.2 + (physics.nitroActive ? 0.85 : 0) + speedNorm * 0.55);
      this.tmpLookOffset.set(0, 1.05, -14);
      this.desiredPos.copy(p).add(this.tmpOffset.applyQuaternion(q));
      this.desiredLook.copy(p).add(this.tmpLookOffset.applyQuaternion(q));
    } else if (activeMode === 'chase_far') {
      this.tmpOffset.set(0, 3.4 + speedNorm * 0.4, 9.2 + (physics.nitroActive ? 1.1 : 0) + speedNorm * 0.8);
      this.tmpLookOffset.set(0, 1.1, -18);
      this.desiredPos.copy(p).add(this.tmpOffset.applyQuaternion(q));
      this.desiredLook.copy(p).add(this.tmpLookOffset.applyQuaternion(q));
    } else if (activeMode === 'bumper') {
      this.tmpOffset.set(0, 0.92, -1.65);
      this.tmpLookOffset.set(0, 0.78, -28);
      this.desiredPos.copy(p).add(this.tmpOffset.applyQuaternion(q));
      this.desiredLook.copy(p).add(this.tmpLookOffset.applyQuaternion(q));
    } else {
      rig.cockpitAnchor.getWorldPosition(this.desiredPos);
      this.tmpLookOffset.set(-0.34, rig.cockpitAnchor.position.y - 0.04, -26);
      this.desiredLook.copy(p).add(this.tmpLookOffset.applyQuaternion(q));
    }
  }

  public update(dt: number, camera: THREE.PerspectiveCamera, physics: VehiclePhysics, rig: VehicleRig): void {
    this.computeTargets(physics, rig);

    const isFixed = this.mode === 'bumper' || this.mode === 'cockpit';
    if (isFixed) {
      this.currentPos.copy(this.desiredPos);
      this.currentLook.copy(this.desiredLook);
    } else {
      const followRate = 1 - Math.exp(-10.5 * dt);
      const lookRate = 1 - Math.exp(-14.0 * dt);
      this.currentPos.lerp(this.desiredPos, followRate);
      this.currentLook.lerp(this.desiredLook, lookRate);
    }

    // Dynamic speed + nitro FOV
    const speedKmh = physics.getSpeedKmh();
    const targetFov =
      this.baseFov +
      THREE.MathUtils.clamp(speedKmh / 350, 0, 1) * (isFixed ? 16 : 13) +
      (physics.nitroActive ? 8.5 : 0);
    camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, Math.min(1, dt * 6));
    camera.updateProjectionMatrix();

    // Apply camera shake decay
    this.shakeIntensity = Math.max(0, this.shakeIntensity - dt * 3.2);
    const sx = (Math.random() - 0.5) * this.shakeIntensity * 0.48;
    const sy = (Math.random() - 0.5) * this.shakeIntensity * 0.42;

    // Subtle high-speed micro-vibration
    const micro = speedKmh > 250 ? ((speedKmh - 250) / 150) * 0.025 : 0;
    const mx = (Math.random() - 0.5) * micro;
    const my = (Math.random() - 0.5) * micro;

    camera.position.set(this.currentPos.x + sx + mx, this.currentPos.y + sy + my, this.currentPos.z);
    camera.lookAt(this.currentLook);
  }
}
