import * as THREE from 'three';
import type { CarSpec, InputState, TorquePoint } from '../types';
import { createEmptyRoadFrame, type RoadFrame, type SplineRoad } from '../world/SplineRoad';

const AIR_DENSITY = 1.225; // kg/m^3

export interface CollisionEvent {
  type: 'guardrail' | 'traffic';
  intensity: number; // 0..1
  worldPos: THREE.Vector3;
  normal: THREE.Vector3;
}

export class VehiclePhysics {
  public spec: CarSpec;

  // Spline-coupled physical state
  public s = 20;
  public prevS = 20;
  public lateral = 0; // meters from road centerline (+ right)
  public prevLateral = 0;
  public headingOffset = 0; // radians relative to road tangent (+ right turn? Let's define +yaw = left, -yaw = right)

  // Velocities in car local space (forward + along car nose, lateral + to right of car nose)
  public speedForward = 0; // m/s
  public speedLateral = 0; // m/s
  public angularVel = 0;

  // Drivetrain state
  public gear = 1;
  public rpm = 1000;
  public shiftCooldown = 0;
  public manualMode = false;

  // Nitro state (unlimited, auto-recharging)
  public nitro = 1.0; // 0..1
  public nitroActive = false;

  // Suspension / weight transfer visuals
  public bodyPitch = 0;
  public bodyPitchVel = 0;
  public bodyRoll = 0;
  public bodyRollVel = 0;
  public wheelSpinAngle = 0;
  public visualSteerAngle = 0;
  public brakeTemp = 0; // 0..1 for subtle rotor glow

  // Telemetry helpers
  public drifting = false;
  public slipAngle = 0;
  public throttle = 0;
  public brake = 0;
  public distanceM = 0;
  public peakSpeedKmh = 0;
  public shiftPopEvent = false; // triggers turbo blowoff/exhaust crackle

  // World transform cache
  public readonly worldPos = new THREE.Vector3();
  public readonly worldQuat = new THREE.Quaternion();
  public readonly currentFrame: RoadFrame = createEmptyRoadFrame();

  private tmpBasis = new THREE.Matrix4();
  private tmpForward = new THREE.Vector3();
  private tmpRight = new THREE.Vector3();
  private tmpUp = new THREE.Vector3();
  private tmpQuatYaw = new THREE.Quaternion();
  private tmpQuatLocal = new THREE.Quaternion();
  private tmpEuler = new THREE.Euler(0, 0, 0, 'YXZ');

  constructor(spec: CarSpec) {
    this.spec = spec;
    this.reset(20, 0);
  }

  public setSpec(spec: CarSpec): void {
    this.spec = spec;
    this.gear = Math.min(this.gear, spec.gears);
    this.rpm = Math.max(spec.idleRpm, this.rpm);
  }

  public reset(s: number, lateral = 0): void {
    this.s = s;
    this.prevS = s;
    this.lateral = lateral;
    this.prevLateral = lateral;
    this.headingOffset = 0;
    this.speedForward = 0;
    this.speedLateral = 0;
    this.angularVel = 0;
    this.gear = 1;
    this.rpm = this.spec.idleRpm;
    this.shiftCooldown = 0;
    this.bodyPitch = 0;
    this.bodyPitchVel = 0;
    this.bodyRoll = 0;
    this.bodyRollVel = 0;
    this.drifting = false;
    this.slipAngle = 0;
    this.brakeTemp = 0;
  }

  private lookupTorque(curve: TorquePoint[], rpm: number): number {
    if (rpm <= curve[0].rpm) return curve[0].torque;
    for (let i = 0; i < curve.length - 1; i++) {
      const a = curve[i];
      const b = curve[i + 1];
      if (rpm <= b.rpm) {
        const t = (rpm - a.rpm) / Math.max(1, b.rpm - a.rpm);
        return a.torque + (b.torque - a.torque) * t;
      }
    }
    return curve[curve.length - 1].torque;
  }

  public step(dt: number, input: InputState, spline: SplineRoad, isWet: boolean): void {
    this.prevS = this.s;
    this.prevLateral = this.lateral;
    this.shiftPopEvent = false;

    spline.sampleAt(this.s, this.currentFrame);

    const spec = this.spec;
    const speedMs = Math.max(0, this.speedForward);
    const speedKmh = speedMs * 3.6;

    this.throttle = input.throttle;
    this.brake = input.brake;

    // 1) Nitro boost (auto-recharging, unlimited)
    if (input.nitro && this.nitro > 0.04 && input.throttle > 0.1) {
      this.nitroActive = true;
      this.nitro = Math.max(0, this.nitro - dt * 0.24);
    } else {
      this.nitroActive = false;
      // Faster recharge while driving fast or drifting
      const driftBonus = this.drifting ? 0.12 : 0;
      this.nitro = Math.min(1.0, this.nitro + dt * (0.095 + driftBonus + Math.min(0.06, speedKmh / 5000)));
    }

    // 2) Manual / Auto Gearbox
    this.shiftCooldown = Math.max(0, this.shiftCooldown - dt);
    if (this.manualMode) {
      if (input.shiftUpPressed && this.gear < spec.gears && this.shiftCooldown <= 0) {
        this.gear++;
        this.shiftCooldown = 0.14;
        this.shiftPopEvent = true;
      }
      if (input.shiftDownPressed && this.gear > 1 && this.shiftCooldown <= 0) {
        this.gear--;
        this.shiftCooldown = 0.14;
      }
    }

    const gearRatio = spec.gearRatios[Math.max(0, Math.min(spec.gears - 1, this.gear - 1))];
    const wheelRpm = (speedMs / (2 * Math.PI * spec.wheelRadius)) * 60;
    const targetEngineRpm = Math.max(spec.idleRpm, wheelRpm * gearRatio * spec.finalDrive);
    this.rpm = THREE.MathUtils.lerp(this.rpm, Math.min(spec.maxRpm, targetEngineRpm), Math.min(1, dt * 16));

    // Automatic shifting logic
    if (!this.manualMode && this.shiftCooldown <= 0) {
      const upshiftRpm = spec.isElectric ? spec.redlineRpm * 0.90 : spec.redlineRpm * 0.94;
      const downshiftRpm = spec.isElectric ? spec.redlineRpm * 0.36 : spec.redlineRpm * 0.44;
      if (this.rpm >= upshiftRpm && this.gear < spec.gears && input.throttle > 0.2) {
        this.gear++;
        this.shiftCooldown = 0.18;
        if (!spec.isElectric) this.shiftPopEvent = true;
      } else if (this.rpm < downshiftRpm && this.gear > 1) {
        this.gear--;
        this.shiftCooldown = 0.18;
      }
    }

    // 3) Longitudinal forces: Engine Drive + Nitro - Drag - Rolling Resistance - Brakes
    const engineTorque = this.lookupTorque(spec.torqueCurve, this.rpm);
    const shiftDip = this.shiftCooldown > 0.08 && !spec.isElectric ? 0.35 : 1.0;
    const driveWheelForce =
      ((engineTorque * gearRatio * spec.finalDrive * 0.88) / spec.wheelRadius) *
      input.throttle *
      shiftDip;

    // Slight top-speed governor blend matching spec.topSpeedKmh (nitro lets you push slightly past!)
    const maxAllowedMs = (spec.topSpeedKmh + (this.nitroActive ? 34 : 0)) / 3.6;
    const softCap = speedMs > maxAllowedMs - 8 ? THREE.MathUtils.clamp((maxAllowedMs - speedMs) / 8, 0, 1) : 1.0;

    const nitroForce = this.nitroActive ? spec.massKg * 6.8 : 0;
    const aeroDrag = 0.5 * AIR_DENSITY * spec.dragCoefficient * spec.frontalArea * speedMs * speedMs;
    const downforce = 0.5 * AIR_DENSITY * spec.downforceFactor * spec.frontalArea * speedMs * speedMs;
    const rollingRes = 0.014 * (spec.massKg * 9.81 + downforce) * (speedMs > 0.1 ? 1 : 0);

    // Braking & handbrake
    const wetGripScale = isWet ? 0.78 : 1.0;
    const gripLimitForce = (spec.massKg * 9.81 + downforce) * spec.gripMu * wetGripScale;
    let brakeForce = input.brake * spec.brakeForceN * wetGripScale;
    if (input.handbrake) brakeForce += spec.brakeForceN * 0.45 * wetGripScale;
    brakeForce = Math.min(brakeForce, gripLimitForce * 1.15);

    let netLongForce = driveWheelForce * softCap + nitroForce - aeroDrag - rollingRes;
    if (this.speedForward > 0.25) {
      netLongForce -= brakeForce;
    } else if (input.brake > 0.1 && input.throttle < 0.05) {
      // Gentle reverse if stopped and holding brake
      netLongForce = -spec.massKg * 4.5 * input.brake;
      if (this.speedForward < -12) netLongForce = 0;
    }

    const longAccel = netLongForce / spec.massKg;
    this.speedForward += longAccel * dt;
    // Clamp near zero when braking to avoid reverse jitter
    if (Math.abs(this.speedForward) < 0.15 && input.throttle < 0.05 && input.brake < 0.05) {
      this.speedForward = 0;
    }

    // Brake disc thermal glow
    const brakingIntensity = input.brake * THREE.MathUtils.clamp(speedKmh / 140, 0, 1);
    this.brakeTemp = THREE.MathUtils.clamp(
      this.brakeTemp + (brakingIntensity * 1.8 - 0.35) * dt,
      0,
      1
    );

    // 4) Speed-sensitive steering (crisp at low speed, stable & planted at 300+ km/h)
    const maxSteerDeg = THREE.MathUtils.lerp(24, 5.2, THREE.MathUtils.clamp(speedKmh / 330, 0, 1));
    const maxSteerRad = THREE.MathUtils.degToRad(maxSteerDeg);
    const targetVisualSteer = -input.steer * THREE.MathUtils.degToRad(26);
    this.visualSteerAngle = THREE.MathUtils.lerp(this.visualSteerAngle, targetVisualSteer, Math.min(1, dt * 11));

    // Lateral slip & drift physics
    const gripRatio = (spec.gripMu * wetGripScale) + (downforce / (spec.massKg * 9.81)) * 0.45;
    const turnRateFactor = THREE.MathUtils.clamp(Math.abs(this.speedForward) / 14, 0, 1);
    const steerSign = this.speedForward >= -0.5 ? 1 : -1;

    const desiredYawRate = -input.steer * maxSteerRad * (speedMs / spec.wheelbase) * 0.56 * turnRateFactor * steerSign;
    const handbrakeBoost = input.handbrake ? 1.55 : 1.0;
    const driftFactor = input.handbrake || (isWet && Math.abs(input.steer) > 0.7 && speedKmh > 170) ? 0.52 : 1.0;

    // Road curvature induces gentle centrifugal lateral pull so banking & cornering feel physical!
    const centrifugalAccel = this.speedForward * this.speedForward * this.currentFrame.curvature;
    const bankAssistAccel = Math.sin(this.currentFrame.bank) * 9.81;

    this.angularVel = THREE.MathUtils.lerp(
      this.angularVel,
      desiredYawRate * handbrakeBoost,
      Math.min(1, dt * (input.handbrake ? 6.5 : 10.0))
    );

    // Lateral velocity response
    const lateralGripStiffness = 7.4 * gripRatio * driftFactor;
    const latAccelFromYaw = -this.angularVel * this.speedForward * 0.52;
    this.speedLateral += (latAccelFromYaw + (centrifugalAccel + bankAssistAccel) * 0.34) * dt;
    this.speedLateral *= Math.exp(-lateralGripStiffness * dt);

    // Track slip angle & drifting state
    this.slipAngle = Math.atan2(this.speedLateral, Math.max(4, Math.abs(this.speedForward)));
    this.drifting =
      speedKmh > 45 && (input.handbrake || Math.abs(this.slipAngle) > 0.13);

    // Subtle counter-steer stabilization so the car feels thrilling yet controllable
    this.headingOffset += (this.angularVel - this.currentFrame.curvature * this.speedForward * 0.92) * dt;
    this.headingOffset *= Math.exp(-(this.drifting ? 1.3 : 3.4) * dt);
    this.headingOffset = THREE.MathUtils.clamp(this.headingOffset, -0.58, 0.58);

    // 5) Advance spline arc-length `s` and road-relative `lateral`
    const cosH = Math.cos(this.headingOffset);
    const sinH = Math.sin(this.headingOffset);
    const ds = (this.speedForward * cosH + this.speedLateral * sinH) * dt;
    const dLat = (-this.speedForward * sinH + this.speedLateral * cosH) * dt;

    this.s += ds;
    this.lateral += dLat;
    if (ds > 0) this.distanceM += ds;

    // 6) Suspension weight transfer (spring-damper pitch & roll)
    const targetPitch = THREE.MathUtils.clamp(longAccel * -0.0058 + (this.nitroActive ? -0.012 : 0), -0.065, 0.065);
    const pitchForce = (targetPitch - this.bodyPitch) * 62 - this.bodyPitchVel * 11;
    this.bodyPitchVel += pitchForce * dt;
    this.bodyPitch += this.bodyPitchVel * dt;

    const lateralG = THREE.MathUtils.clamp((-input.steer * speedMs * 0.11 + centrifugalAccel) / 9.81, -1.6, 1.6);
    const targetRoll = THREE.MathUtils.clamp(lateralG * 0.036, -0.075, 0.075);
    const rollForce = (targetRoll - this.bodyRoll) * 58 - this.bodyRollVel * 10;
    this.bodyRollVel += rollForce * dt;
    this.bodyRoll += this.bodyRollVel * dt;

    // Wheel rotation
    this.wheelSpinAngle += (this.speedForward / spec.wheelRadius) * dt;

    // Peak speed record
    const finalKmh = Math.max(0, this.speedForward * 3.6);
    if (finalKmh > this.peakSpeedKmh) this.peakSpeedKmh = finalKmh;

    // Refresh world transform
    this.updateWorldTransform(spline);
  }

  public updateWorldTransform(spline: SplineRoad): void {
    spline.sampleAt(this.s, this.currentFrame);
    const f = this.currentFrame;

    this.worldPos
      .copy(f.position)
      .addScaledVector(f.right, this.lateral);

    // Base road frame orientation (-Z forward)
    this.tmpForward.copy(f.tangent).negate();
    this.tmpRight.copy(f.right);
    this.tmpUp.copy(f.up);
    this.tmpBasis.makeBasis(this.tmpRight, this.tmpUp, this.tmpForward);
    this.worldQuat.setFromRotationMatrix(this.tmpBasis);

    // Apply car yaw offset relative to road tangent
    this.tmpQuatYaw.setFromAxisAngle(new THREE.Vector3(0, 1, 0), this.headingOffset);
    this.worldQuat.multiply(this.tmpQuatYaw);
  }

  public getBodyLocalQuat(): THREE.Quaternion {
    this.tmpEuler.set(this.bodyPitch, 0, this.bodyRoll, 'YXZ');
    this.tmpQuatLocal.setFromEuler(this.tmpEuler);
    return this.tmpQuatLocal;
  }

  public getSpeedKmh(): number {
    return Math.max(0, this.speedForward * 3.6);
  }
}
