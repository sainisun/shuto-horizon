import * as THREE from 'three';
import type { CarSpec, InputState, TorquePoint } from '../types';
import { createEmptyRoadFrame, type RoadFrame, type SplineRoad } from '../world/SplineRoad';

const AIR_DENSITY = 1.225; // kg/m^3

export interface CollisionEvent {
  type: 'guardrail' | 'traffic';
  zone: 'front' | 'rear' | 'left' | 'right';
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
  public headingOffset = 0; // radians relative to road tangent (- right, + left)

  // Velocities in car local space
  public speedForward = 0; // m/s (clamped >= 0 on highway so car never gets stuck going backward!)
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
  public brakeTemp = 0;

  // Telemetry helpers
  public drifting = false;
  public slipAngle = 0;
  public throttle = 0;
  public brake = 0;
  public distanceM = 0;
  public peakSpeedKmh = 0;
  public shiftPopEvent = false;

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
  private readonly yAxis = new THREE.Vector3(0, 1, 0);

  constructor(spec: CarSpec) {
    this.spec = spec;
    this.reset(20, 0);
  }

  public setSpec(spec: CarSpec): void {
    this.spec = spec;
    this.gear = Math.min(this.gear, spec.gears);
    this.rpm = Math.max(spec.idleRpm, this.rpm);
  }

  public reset(s: number, lateral = 0, launchSpeedMs = 0): void {
    this.s = s;
    this.prevS = s;
    this.lateral = lateral;
    this.prevLateral = lateral;
    this.headingOffset = 0;
    this.speedForward = Math.max(0, launchSpeedMs);
    this.speedLateral = 0;
    this.angularVel = 0;
    this.gear = launchSpeedMs > 18 ? 2 : 1;
    this.rpm = Math.max(this.spec.idleRpm, launchSpeedMs > 18 ? this.spec.redlineRpm * 0.45 : this.spec.idleRpm);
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

    // 1) Nitro boost (unlimited, auto-recharging, punchy rocket acceleration!)
    if (input.nitro && this.nitro > 0.03) {
      this.nitroActive = true;
      this.nitro = Math.max(0, this.nitro - dt * 0.22);
    } else {
      this.nitroActive = false;
      const driftBonus = this.drifting ? 0.16 : 0;
      this.nitro = Math.min(1.0, this.nitro + dt * (0.14 + driftBonus + Math.min(0.08, speedKmh / 4200)));
    }

    // 2) Manual / Auto Gearbox
    this.shiftCooldown = Math.max(0, this.shiftCooldown - dt);
    if (this.manualMode) {
      if (input.shiftUpPressed && this.gear < spec.gears && this.shiftCooldown <= 0) {
        this.gear++;
        this.shiftCooldown = 0.12;
        this.shiftPopEvent = true;
      }
      if (input.shiftDownPressed && this.gear > 1 && this.shiftCooldown <= 0) {
        this.gear--;
        this.shiftCooldown = 0.12;
      }
    }

    const gearRatio = spec.gearRatios[Math.max(0, Math.min(spec.gears - 1, this.gear - 1))];
    const wheelRpm = (speedMs / (2 * Math.PI * spec.wheelRadius)) * 60;
    const targetEngineRpm = Math.max(
      spec.idleRpm + input.throttle * 1200,
      wheelRpm * gearRatio * spec.finalDrive
    );
    this.rpm = THREE.MathUtils.lerp(this.rpm, Math.min(spec.maxRpm, targetEngineRpm), Math.min(1, dt * 18));

    if (!this.manualMode && this.shiftCooldown <= 0) {
      const upshiftRpm = spec.isElectric ? spec.redlineRpm * 0.88 : spec.redlineRpm * 0.92;
      const downshiftRpm = spec.isElectric ? spec.redlineRpm * 0.34 : spec.redlineRpm * 0.42;
      if (this.rpm >= upshiftRpm && this.gear < spec.gears && (input.throttle > 0.1 || this.nitroActive)) {
        this.gear++;
        this.shiftCooldown = 0.14;
        if (!spec.isElectric) this.shiftPopEvent = true;
      } else if (this.rpm < downshiftRpm && this.gear > 1) {
        this.gear--;
        this.shiftCooldown = 0.14;
      }
    }

    // 3) Punchy Supercar Longitudinal Physics (NO accidental reverse!)
    const engineTorque = this.lookupTorque(spec.torqueCurve, this.rpm) * 1.65; // thrilling arcade-sim pull
    const effectiveThrottle = this.nitroActive ? Math.max(input.throttle, 1.0) : input.throttle;
    const shiftDip = this.shiftCooldown > 0.08 && !spec.isElectric ? 0.65 : 1.0;

    // Ensure crisp launch off the line even at low RPM in 1st gear
    const minLaunchForce = effectiveThrottle > 0.1 && speedKmh < 120 ? spec.massKg * 8.5 * effectiveThrottle : 0;
    const driveWheelForce =
      Math.max(
        minLaunchForce,
        ((engineTorque * gearRatio * spec.finalDrive * 0.92) / spec.wheelRadius) *
          effectiveThrottle *
          shiftDip
      );

    // Top speed cap (Nitro pushes past rated speed by +45 km/h!)
    const maxAllowedMs = (spec.topSpeedKmh + (this.nitroActive ? 45 : 0)) / 3.6;
    const softCap = speedMs > maxAllowedMs - 10 ? THREE.MathUtils.clamp((maxAllowedMs - speedMs) / 10, 0, 1) : 1.0;

    const nitroForce = this.nitroActive ? spec.massKg * 11.8 : 0;
    const aeroDrag = 0.5 * AIR_DENSITY * spec.dragCoefficient * spec.frontalArea * speedMs * speedMs * 0.62;
    const downforce = 0.5 * AIR_DENSITY * spec.downforceFactor * spec.frontalArea * speedMs * speedMs;
    const rollingRes = 0.008 * (spec.massKg * 9.81 + downforce) * (speedMs > 0.1 ? 1 : 0);

    // Braking & handbrake (smoothly slows down to 0 km/h — never reverses accidentally!)
    const wetGripScale = isWet ? 0.85 : 1.0;
    let brakeForce = input.brake * spec.brakeForceN * 1.25 * wetGripScale;
    if (input.handbrake) brakeForce += spec.brakeForceN * 0.42 * wetGripScale;

    let netLongForce = driveWheelForce * softCap + nitroForce - aeroDrag - rollingRes;
    if (input.brake > 0.05) {
      netLongForce -= brakeForce;
    }

    const longAccel = netLongForce / spec.massKg;
    this.speedForward = Math.max(0, this.speedForward + longAccel * dt);
    // Clamp slightly when coasting near 0
    if (this.speedForward < 0.08 && effectiveThrottle < 0.05) {
      this.speedForward = 0;
    }

    // Brake disc thermal glow
    const brakingIntensity = input.brake * THREE.MathUtils.clamp(speedKmh / 120, 0, 1);
    this.brakeTemp = THREE.MathUtils.clamp(this.brakeTemp + (brakingIntensity * 2.0 - 0.35) * dt, 0, 1);

    // 4) Responsive Lane-Weaving Steering (works effortlessly with Tilt & Buttons even at 320+ km/h!)
    const steerInput = THREE.MathUtils.clamp(input.steer, -1, 1);
    const targetVisualSteer = -steerInput * THREE.MathUtils.degToRad(26);
    this.visualSteerAngle = THREE.MathUtils.lerp(this.visualSteerAngle, targetVisualSteer, Math.min(1, dt * 14));

    // Direct lateral lane agility scales cleanly with speed so dodging oncoming traffic feels razor sharp!
    const speedFactor = THREE.MathUtils.clamp(speedKmh / 35, 0.25, 1.0);
    const handbrakeBoost = input.handbrake ? 1.4 : 1.0;
    const desiredLateralVel = steerInput * (14.5 + Math.min(9.5, speedKmh / 32)) * speedFactor * handbrakeBoost;

    this.speedLateral = THREE.MathUtils.lerp(
      this.speedLateral,
      desiredLateralVel,
      Math.min(1, dt * (input.handbrake ? 6.2 : 11.5))
    );

    // Subtle yaw banking & counter-steer look matching lateral lane change velocity
    const targetHeading = THREE.MathUtils.clamp(-steerInput * (input.handbrake ? 0.36 : 0.16) * speedFactor, -0.45, 0.45);
    this.headingOffset = THREE.MathUtils.lerp(this.headingOffset, targetHeading, Math.min(1, dt * 10));
    this.angularVel = (targetHeading - this.headingOffset) * 8;

    // Track slip angle & drifting state
    this.slipAngle = Math.atan2(this.speedLateral, Math.max(6, this.speedForward));
    this.drifting = speedKmh > 55 && (input.handbrake || Math.abs(steerInput) > 0.85 && speedKmh > 170);

    // 5) Advance spline arc-length `s` and road-relative `lateral`
    const ds = this.speedForward * dt;
    const dLat = this.speedLateral * dt;
    this.s += ds;
    this.lateral += dLat;
    if (ds > 0) this.distanceM += ds;

    // 6) Suspension weight transfer (spring-damper pitch & roll)
    const targetPitch = THREE.MathUtils.clamp(longAccel * -0.0046 + (this.nitroActive ? -0.016 : 0), -0.06, 0.06);
    const pitchForce = (targetPitch - this.bodyPitch) * 65 - this.bodyPitchVel * 12;
    this.bodyPitchVel += pitchForce * dt;
    this.bodyPitch += this.bodyPitchVel * dt;

    const targetRoll = THREE.MathUtils.clamp(steerInput * speedFactor * 0.055, -0.08, 0.08);
    const rollForce = (targetRoll - this.bodyRoll) * 62 - this.bodyRollVel * 11;
    this.bodyRollVel += rollForce * dt;
    this.bodyRoll += this.bodyRollVel * dt;

    // Wheel rotation
    this.wheelSpinAngle += (this.speedForward / spec.wheelRadius) * dt;

    // Peak speed record
    const finalKmh = this.speedForward * 3.6;
    if (finalKmh > this.peakSpeedKmh) this.peakSpeedKmh = finalKmh;

    this.updateWorldTransform(spline);
  }

  public updateWorldTransform(spline: SplineRoad): void {
    spline.sampleAt(this.s, this.currentFrame);
    const f = this.currentFrame;

    this.worldPos.copy(f.position).addScaledVector(f.right, this.lateral);

    this.tmpForward.copy(f.tangent).negate();
    this.tmpRight.copy(f.right);
    this.tmpUp.copy(f.up);
    this.tmpBasis.makeBasis(this.tmpRight, this.tmpUp, this.tmpForward);
    this.worldQuat.setFromRotationMatrix(this.tmpBasis);

    this.tmpQuatYaw.setFromAxisAngle(this.yAxis, this.headingOffset);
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
