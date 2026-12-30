import * as THREE from 'three';
import type { CarSpec, InputState, TorquePoint } from '../types';
import { createEmptyRoadFrame, type RoadFrame, type SplineRoad } from '../world/SplineRoad';

const AIR_DENSITY = 1.225; // kg/m^3
const GRAVITY = 11.4; // Realistic weightier jump arc close to Earth gravity (9.81) with crisp landing feel

export interface CollisionEvent {
  type: 'guardrail' | 'traffic' | 'rival' | 'landing';
  zone: 'front' | 'rear' | 'left' | 'right';
  intensity: number; // 0..1
  relSpeedMs: number;
  isRearEnd?: boolean;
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
  public headingOffset = 0; // total radians relative to road tangent (baseHeading + driftYaw)
  public facingSign: 1 | -1 = 1; // +1 forward (+s), -1 turned around (-s)
  public baseHeading = 0; // smoothly spins between 0 and Math.PI
  public targetBaseHeading = 0;
  public driftYaw = 0; // steering slip yaw relative to baseHeading

  // Vertical airborne / speed breaker / ramp physics
  public heightAboveRoad = 0; // meters above road surface
  public verticalVel = 0; // m/s upward
  public airborne = false;
  public airPitch = 0; // pitch angle while flying through the air
  public airTime = 0;
  public jumpStartS = 0;
  public lastJumpDistanceM = 0;
  public bestJumpDistanceM = 0;
  public justLandedIntensity = 0;
  public justLandedDistanceM = 0;
  public wrecked = false;

  // Upgrades (1..5 per stat)
  public engineMult = 1.0;
  public nitroCapMult = 1.0;
  public gripUpgradeMult = 1.0;
  public armorDamageMult = 1.0;
  public steerSensitivity = 1.0;

  // Slipstream & boost pad surge
  public slipstreaming = false;
  public boostPadTimer = 0;

  // Velocities in car local space
  public speedForward = 0; // m/s (negative = reverse!)
  public speedLateral = 0; // m/s
  public angularVel = 0;

  // Drivetrain state
  public gear = 1; // -1 = R, 1..8
  public rpm = 1000;
  public shiftCooldown = 0;
  public manualMode = false;

  // Nitro state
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

  // Sim feel state: turbo spool, longitudinal G, shoulder rumble, lift-off & downshift events
  public simMode = false;
  public turboBoost = 0; // 0..1 progressive spool lag
  public longAccel = 0; // m/s^2 for camera G-force surge & weight transfer
  public onRumbleStrip = false;
  public downshiftBlipEvent = false;
  public liftOffCrackleEvent = false;
  private prevThrottle = 0;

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

  private prevRampHeight = 0;
  private prevRampSlope = 0;
  private rampLaunchCooldown = 0;

  private tmpBasis = new THREE.Matrix4();
  private tmpForward = new THREE.Vector3();
  private tmpRight = new THREE.Vector3();
  private tmpUp = new THREE.Vector3();
  private tmpQuatYaw = new THREE.Quaternion();
  private tmpQuatPitch = new THREE.Quaternion();
  private tmpQuatLocal = new THREE.Quaternion();
  private tmpEuler = new THREE.Euler(0, 0, 0, 'YXZ');
  private readonly yAxis = new THREE.Vector3(0, 1, 0);
  private readonly xAxis = new THREE.Vector3(1, 0, 0);

  constructor(spec: CarSpec) {
    this.spec = spec;
    this.reset(20, 0);
  }

  public setSpec(spec: CarSpec): void {
    this.spec = spec;
    this.gear = Math.min(this.gear, spec.gears);
    this.rpm = Math.max(spec.idleRpm, this.rpm);
  }

  public setUpgrades(u: { engine: number; nitro: number; grip: number; armor: number }): void {
    this.engineMult = 1.0 + (u.engine - 1) * 0.065;   // up to +26% power & top speed!
    this.nitroCapMult = 1.0 + (u.nitro - 1) * 0.14;  // longer nitro burn & faster recharge
    this.gripUpgradeMult = 1.0 + (u.grip - 1) * 0.06;
    this.armorDamageMult = Math.max(0.48, 1.0 - (u.armor - 1) * 0.13);
  }

  public flipDirection(): void {
    if (this.wrecked) return;
    this.facingSign = this.facingSign === 1 ? -1 : 1;
    this.targetBaseHeading = this.facingSign === 1 ? 0 : Math.PI;
    this.speedLateral *= -0.3;
    this.speedForward = Math.max(0, this.speedForward * 0.58);
    this.bodyRollVel += this.facingSign * 0.9;
  }

  public reset(s: number, lateral = 0, launchSpeedMs = 0): void {
    this.s = s;
    this.prevS = s;
    this.lateral = lateral;
    this.prevLateral = lateral;
    this.facingSign = 1;
    this.baseHeading = 0;
    this.targetBaseHeading = 0;
    this.driftYaw = 0;
    this.headingOffset = 0;
    this.speedForward = Math.max(0, launchSpeedMs);
    this.speedLateral = 0;
    this.angularVel = 0;
    this.heightAboveRoad = 0;
    this.verticalVel = 0;
    this.airborne = false;
    this.airPitch = 0;
    this.airTime = 0;
    this.jumpStartS = s;
    this.lastJumpDistanceM = 0;
    this.justLandedIntensity = 0;
    this.justLandedDistanceM = 0;
    this.prevRampHeight = 0;
    this.prevRampSlope = 0;
    this.rampLaunchCooldown = 0;
    this.wrecked = false;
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
    this.turboBoost = 0;
    this.longAccel = 0;
    this.onRumbleStrip = false;
    this.downshiftBlipEvent = false;
    this.liftOffCrackleEvent = false;
    this.prevThrottle = 0;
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

  public step(dt: number, input: InputState, spline: SplineRoad, gripMultiplier = 1.0, controlsLocked = false): void {
    this.prevS = this.s;
    this.prevLateral = this.lateral;
    this.shiftPopEvent = false;
    this.downshiftBlipEvent = false;
    this.liftOffCrackleEvent = false;
    this.justLandedIntensity = 0;
    this.justLandedDistanceM = 0;
    this.rampLaunchCooldown = Math.max(0, this.rampLaunchCooldown - dt);

    spline.sampleAt(this.s, this.currentFrame);

    const spec = this.spec;
    const speedMs = Math.max(0, this.speedForward);
    const speedKmh = speedMs * 3.6;

    // 100% Driver-controlled inputs (ZERO autopilot!)
    const effThrottle = controlsLocked || this.wrecked ? 0 : input.throttle;
    const effBrake = controlsLocked ? 0 : this.wrecked ? 0.65 : input.brake;
    const effSteer = controlsLocked || this.wrecked ? 0 : input.steer;
    const effNitro = !controlsLocked && !this.wrecked && input.nitro;
    const effHandbrake = !controlsLocked && (this.wrecked || input.handbrake);

    this.throttle = effThrottle;
    this.brake = effBrake;

    // Detect sharp throttle lift-off at high RPM for realistic exhaust burble/crackle
    if (!spec.isElectric && this.prevThrottle > 0.65 && effThrottle < 0.12 && this.rpm > spec.redlineRpm * 0.56) {
      this.liftOffCrackleEvent = true;
    }
    this.prevThrottle = effThrottle;

    // 1) Nitro boost (boosted by upgrade level!)
    this.boostPadTimer = Math.max(0, this.boostPadTimer - dt);
    const padBoost = this.boostPadTimer > 0;
    if ((effNitro && this.nitro > 0.03) || padBoost) {
      this.nitroActive = true;
      if (!padBoost) {
        this.nitro = Math.max(0, this.nitro - (dt * 0.22) / this.nitroCapMult);
      }
    } else {
      this.nitroActive = false;
      const driftBonus = this.drifting ? 0.16 : 0;
      const draftBonus = this.slipstreaming ? 0.12 : 0;
      this.nitro = Math.min(1.0, this.nitro + dt * (0.12 + driftBonus + draftBonus + Math.min(0.06, speedKmh / 4800)) * this.nitroCapMult);
    }

    // 2) Manual / Auto Gearbox (supports Reverse gear -1 when stopped & holding brake!)
    this.shiftCooldown = Math.max(0, this.shiftCooldown - dt);
    const wantsReverse = !controlsLocked && !this.wrecked && effBrake > 0.2 && effThrottle < 0.05 && this.speedForward <= 0.4;
    if (wantsReverse || this.speedForward < -0.25) {
      this.gear = -1;
    } else if (this.gear === -1 && this.speedForward >= -0.1) {
      this.gear = 1;
    }

    if (this.manualMode && !controlsLocked && !this.wrecked && this.gear >= 1) {
      if (input.shiftUpPressed && this.gear < spec.gears && this.shiftCooldown <= 0) {
        this.gear++;
        this.shiftCooldown = 0.12;
        this.shiftPopEvent = true;
      }
      if (input.shiftDownPressed && this.gear > 1 && this.shiftCooldown <= 0) {
        this.gear--;
        this.shiftCooldown = 0.12;
        if (!spec.isElectric) this.downshiftBlipEvent = true;
      }
    }

    const absSpeedMs = Math.abs(this.speedForward);
    const gearRatio = spec.gearRatios[Math.max(0, Math.min(spec.gears - 1, Math.max(1, this.gear) - 1))];
    const wheelRpm = (absSpeedMs / (2 * Math.PI * spec.wheelRadius)) * 60;
    const targetEngineRpm = Math.max(
      spec.idleRpm + Math.max(effThrottle, this.gear === -1 ? effBrake : 0) * 1400,
      wheelRpm * gearRatio * spec.finalDrive
    );
    this.rpm = THREE.MathUtils.lerp(this.rpm, Math.min(spec.maxRpm, targetEngineRpm), Math.min(1, dt * 18));

    if (!this.manualMode && this.shiftCooldown <= 0 && !this.airborne && this.gear >= 1) {
      const upshiftRpm = spec.isElectric ? spec.redlineRpm * 0.88 : spec.redlineRpm * 0.92;
      const downshiftRpm = spec.isElectric ? spec.redlineRpm * 0.34 : spec.redlineRpm * 0.42;
      if (this.rpm >= upshiftRpm && this.gear < spec.gears && (effThrottle > 0.1 || this.nitroActive)) {
        this.gear++;
        this.shiftCooldown = 0.14;
        if (!spec.isElectric) this.shiftPopEvent = true;
      } else if (this.rpm < downshiftRpm && this.gear > 1) {
        this.gear--;
        this.shiftCooldown = 0.14;
        if (!spec.isElectric && speedKmh > 35) this.downshiftBlipEvent = true;
      }
    }

    // Turbo spool lag curve (EVs respond instantaneously)
    const rpmFrac = THREE.MathUtils.clamp((this.rpm - spec.idleRpm) / Math.max(1, spec.redlineRpm - spec.idleRpm), 0, 1);
    const targetBoost = spec.isElectric ? 0 : Math.max(effThrottle, this.nitroActive ? 1 : 0) * THREE.MathUtils.clamp((rpmFrac - 0.18) / 0.52, 0, 1);
    const spoolRate = targetBoost > this.turboBoost ? 3.8 : 6.2;
    this.turboBoost = THREE.MathUtils.lerp(this.turboBoost, targetBoost, Math.min(1, dt * spoolRate));

    // Surface rumble-strip / shoulder grip detection
    const rumbleThreshold = Math.max(2, spline.halfRoadWidth - spec.dimensions.width * 0.5 - 1.15);
    this.onRumbleStrip = !this.airborne && Math.abs(this.lateral) > rumbleThreshold;
    const surfaceGrip = this.onRumbleStrip ? 0.82 : 1.0;

    // 3) Longitudinal Physics (upgrades + turbo spool + slipstream + boost pad + reverse gear!)
    const tractionScale = this.airborne ? 0.0 : THREE.MathUtils.clamp(gripMultiplier * surfaceGrip * this.gripUpgradeMult, 0.62, 1.25);
    const spoolBonus = spec.isElectric ? 1.0 : (0.90 + this.turboBoost * 0.16);
    const engineTorque = this.lookupTorque(spec.torqueCurve, this.rpm) * 1.55 * this.engineMult * spoolBonus;
    const driveThrottle = this.nitroActive ? Math.max(effThrottle, 1.0) : effThrottle;
    const shiftDip = this.shiftCooldown > 0.08 && !spec.isElectric ? 0.65 : 1.0;

    const minLaunchForce = driveThrottle > 0.1 && speedKmh < 110 ? spec.massKg * 8.2 * this.engineMult * driveThrottle : 0;
    const driveWheelForce =
      Math.max(
        minLaunchForce,
        ((engineTorque * gearRatio * spec.finalDrive * 0.92) / spec.wheelRadius) *
          driveThrottle *
          shiftDip
      ) * tractionScale;

    const maxAllowedMs = (spec.topSpeedKmh * (0.94 + this.engineMult * 0.06) + (this.nitroActive ? 46 : 0) + (this.slipstreaming ? 24 : 0) + (padBoost ? 38 : 0)) / 3.6;
    const softCap = speedMs > maxAllowedMs - 10 ? THREE.MathUtils.clamp((maxAllowedMs - speedMs) / 10, 0, 1) : 1.0;

    const nitroForce = (this.nitroActive && !this.airborne ? spec.massKg * 11.4 * tractionScale : this.nitroActive ? spec.massKg * 2.2 : 0)
      + (this.slipstreaming && !this.airborne ? spec.massKg * 3.8 : 0)
      + (padBoost && !this.airborne ? spec.massKg * 12.0 : 0);
    const aeroDrag = 0.5 * AIR_DENSITY * spec.dragCoefficient * spec.frontalArea * speedMs * speedMs * 0.62 * (this.slipstreaming ? 0.68 : 1.0);
    const downforce = 0.5 * AIR_DENSITY * spec.downforceFactor * spec.frontalArea * speedMs * speedMs;
    const rollingRes = this.airborne ? 0 : 0.008 * (spec.massKg * 9.81 + downforce) * (absSpeedMs > 0.1 ? 1 : 0);

    if (this.gear === -1 && !this.airborne) {
      // Smooth fast reverse up to -90 km/h!
      const revAccel = effThrottle > 0.1 ? 26 : effBrake > 0.1 ? -18 : 6;
      this.speedForward = THREE.MathUtils.clamp(this.speedForward + revAccel * dt, -25.0, 0);
      this.longAccel = -4;
    } else {
      let brakeForce = effBrake * spec.brakeForceN * 1.25 * tractionScale;
      if (effHandbrake && !this.airborne) brakeForce += spec.brakeForceN * 0.45 * tractionScale;
      const coastDrag = !this.airborne && driveThrottle < 0.05 && speedMs > 0.5 ? spec.massKg * 0.65 : 0;
      let netLongForce = driveWheelForce * softCap + nitroForce - aeroDrag - rollingRes - coastDrag;
      if (effBrake > 0.05) netLongForce -= brakeForce;
      const rawAccel = netLongForce / spec.massKg;
      this.longAccel = THREE.MathUtils.lerp(this.longAccel, rawAccel, Math.min(1, dt * 10));
      this.speedForward = Math.max(0, this.speedForward + rawAccel * dt);
      if (this.speedForward < 0.08 && driveThrottle < 0.05 && !wantsReverse) {
        this.speedForward = 0;
      }
    }

    const longAccel = this.longAccel;

    // Brake disc thermal glow
    const brakingIntensity = effBrake * THREE.MathUtils.clamp(speedKmh / 120, 0, 1);
    this.brakeTemp = THREE.MathUtils.clamp(this.brakeTemp + (brakingIntensity * 2.0 - 0.35) * dt, 0, 1);

    // 4) Steering Physics (weight transfer + slip-angle grip curve + full 180° bidirectional heading!)
    const steerInput = THREE.MathUtils.clamp(effSteer * this.steerSensitivity, -1, 1);
    const targetVisualSteer = -steerInput * THREE.MathUtils.degToRad(28);
    this.visualSteerAngle = THREE.MathUtils.lerp(this.visualSteerAngle, targetVisualSteer, Math.min(1, dt * 14));

    // Smoothly turn baseHeading between 0 (forward +s) and Math.PI (backward -s) when U-turn triggered!
    if (Math.abs(this.targetBaseHeading - this.baseHeading) < 0.004) {
      this.baseHeading = this.targetBaseHeading;
    } else {
      this.baseHeading = THREE.MathUtils.lerp(this.baseHeading, this.targetBaseHeading, Math.min(1, dt * 6.8));
    }

    const speedFactor = THREE.MathUtils.clamp(Math.abs(this.speedForward) * 3.6 / 35, 0.22, 1.0);
    if (this.airborne) {
      this.speedLateral = THREE.MathUtils.lerp(this.speedLateral, steerInput * 1.8, Math.min(1, dt * 0.6));
      this.driftYaw = THREE.MathUtils.lerp(this.driftYaw, -steerInput * 0.08, Math.min(1, dt * 0.8));
    } else {
      // Longitudinal weight transfer: braking shifts grip forward (sharper turn-in, looser tail)
      const weightShift = THREE.MathUtils.clamp(-longAccel / 18, -0.22, 0.28);
      const downforceGrip = 1.0 + Math.min(0.18, downforce / (spec.massKg * 14));
      const slipPeak = 0.24;
      const absSlip = Math.abs(this.slipAngle);
      // Brush-style grip falloff once tires slide past peak slip angle
      const slipFalloff = absSlip <= slipPeak ? 1.0 : Math.max(0.58, 1.0 - (absSlip - slipPeak) * 0.65);

      const handbrakeBoost = effHandbrake ? (this.simMode ? 1.62 : 1.48) : 1.0;
      const simGripTrim = this.simMode ? 0.90 : 1.0;
      const brakeSlideLoss = this.simMode && effBrake > 0.55 && Math.abs(steerInput) > 0.2 ? 0.84 : 1.0;
      const gripResponse = THREE.MathUtils.clamp(gripMultiplier * surfaceGrip * this.gripUpgradeMult * downforceGrip * slipFalloff * simGripTrim * brakeSlideLoss, 0.52, 1.24);
      const turnInMult = 1.0 + weightShift * (this.simMode ? 0.72 : 0.55);
      const desiredLateralVel = steerInput * (14.2 + Math.min(9.5, speedKmh / 32)) * speedFactor * handbrakeBoost * turnInMult * (0.86 + 0.14 * gripResponse) * (this.gear === -1 ? -0.65 : 1.0);
      const latLerpRate = effHandbrake ? (this.simMode ? 3.2 : 3.8) : ((this.simMode ? 8.2 : 9.8) * gripResponse);
      this.speedLateral = THREE.MathUtils.lerp(this.speedLateral, desiredLateralVel, Math.min(1, dt * latLerpRate));

      const simTailMult = this.simMode ? 1.28 : 1.0;
      const tailLoose = (effHandbrake ? 0.58 : (weightShift > 0.08 ? 0.30 : 0.20) + (this.drifting ? 0.22 : 0)) * simTailMult;
      const targetHeading = THREE.MathUtils.clamp(-steerInput * tailLoose * speedFactor, -0.96, 0.96);
      const headingRate = effHandbrake ? 5.8 : 7.6 * gripResponse;
      this.driftYaw = THREE.MathUtils.lerp(this.driftYaw, targetHeading, Math.min(1, dt * headingRate));
      this.angularVel = (targetHeading - this.driftYaw) * 8;
    }
    this.headingOffset = this.baseHeading + this.driftYaw;

    this.slipAngle = Math.atan2(this.speedLateral, Math.max(6, Math.abs(this.speedForward)));
    this.drifting = !this.airborne && speedKmh > 52 && (effHandbrake || Math.abs(this.slipAngle) > 0.21 || (gripMultiplier < 0.88 && Math.abs(steerInput) > 0.55 && speedKmh > 130) || (Math.abs(steerInput) > 0.85 && speedKmh > 175));

    // 5) Advance spline arc-length `s` and road-relative `lateral` in EITHER direction!
    const dirCos = Math.cos(this.baseHeading);
    const ds = this.speedForward * dirCos * dt;
    const dLat = this.speedLateral * dirCos * dt;
    this.s += ds;
    this.lateral += dLat;
    this.distanceM += Math.abs(ds);

    // 6) TRUE SPEED BREAKER & RAMP LAUNCH / GRAVITY FLIGHT PHYSICS!
    const rampSample = spline.sampleRampAt(this.s, this.lateral);
    const groundY = rampSample.height;
    const dirSlope = rampSample.slope * this.facingSign;

    if (!this.airborne) {
      // Check if driving over a speed breaker crest or off the lip of a jump ramp!
      const wasOnRamp = this.prevRampHeight > 0.04;
      const droppedOffRampLip = wasOnRamp && rampSample.height < this.prevRampHeight - 0.15;
      const hitSpeedBreakerFast = rampSample.ramp?.kind === 'speed_breaker' && this.speedForward > 28 && dirSlope > 0.04 && this.rampLaunchCooldown <= 0;

      if (droppedOffRampLip && this.prevRampSlope > 0.05 && this.speedForward > 16) {
        // LAUNCH OFF RAMP LIP!
        this.airborne = true;
        this.verticalVel = THREE.MathUtils.clamp(this.speedForward * Math.max(0.14, this.prevRampSlope * 1.45), 6.5, 23.0);
        this.heightAboveRoad = this.prevRampHeight;
        this.airTime = 0;
        this.jumpStartS = this.s;
        this.airPitch = THREE.MathUtils.clamp(this.prevRampSlope * 1.65, 0.12, 0.34);
        this.rampLaunchCooldown = 0.7;
      } else if (hitSpeedBreakerFast && this.prevRampSlope > 0.08 && dirSlope < this.prevRampSlope) {
        // Speed breaker launches the car straight into the air when crossed fast!
        const launchVy = THREE.MathUtils.clamp((this.speedForward - 18) * 0.24, 5.2, 16.5);
        this.airborne = true;
        this.verticalVel = launchVy;
        this.heightAboveRoad = Math.max(this.heightAboveRoad, groundY);
        this.airTime = 0;
        this.jumpStartS = this.s;
        this.airPitch = THREE.MathUtils.clamp(launchVy * 0.018, 0.10, 0.28);
        this.rampLaunchCooldown = 0.65;
      } else {
        // Smoothly follow ramp deck height & tilt nose upward while climbing ramp
        this.heightAboveRoad = groundY;
        const slopePitch = THREE.MathUtils.clamp(Math.atan(dirSlope) * 0.85, -0.18, 0.24);
        this.airPitch = THREE.MathUtils.lerp(this.airPitch, slopePitch, Math.min(1, dt * 18));
      }
    } else {
      // Ballistic flight under gravity!
      this.airTime += dt;
      this.verticalVel -= GRAVITY * dt;
      this.heightAboveRoad += this.verticalVel * dt;

      // Pitch smoothly follows vertical velocity arc (nose up on rise, nose slightly down on descent)
      const targetAirPitch = THREE.MathUtils.clamp(this.verticalVel / Math.max(26, this.speedForward * 0.75), -0.26, 0.32);
      this.airPitch = THREE.MathUtils.lerp(this.airPitch, targetAirPitch, Math.min(1, dt * 4.5));

      // Check landing touchdown!
      if (this.heightAboveRoad <= groundY && this.verticalVel < 0) {
        const impactVy = Math.abs(this.verticalVel);
        this.heightAboveRoad = groundY;
        this.verticalVel = 0;
        this.airborne = false;

        const jumpDist = Math.abs(this.s - this.jumpStartS);
        this.lastJumpDistanceM = jumpDist;
        if (jumpDist > this.bestJumpDistanceM) this.bestJumpDistanceM = jumpDist;
        this.justLandedDistanceM = jumpDist;
        this.justLandedIntensity = THREE.MathUtils.clamp(impactVy / 18, 0.15, 1.0);

        // Suspension slam compression!
        this.bodyPitchVel -= this.justLandedIntensity * 1.4;
        this.airPitch *= 0.2;
        this.airTime = 0;
      }
    }

    this.prevRampHeight = groundY;
    this.prevRampSlope = dirSlope;

    // 7) Suspension weight transfer (spring-damper pitch & roll + rough jungle bumps!)
    const isDirtTrail = spline.config.biome === 'jungle_dirt';
    const bumpFactor = isDirtTrail && !this.airborne ? THREE.MathUtils.clamp(speedKmh / 95, 0, 1.35) : 0;
    const dirtPitchBump = bumpFactor * (Math.sin(this.s * 0.55) * 0.032 + Math.sin(this.s * 1.43) * 0.018);
    const dirtRollBump = bumpFactor * (Math.cos(this.s * 0.42 + this.lateral * 0.8) * 0.038 + Math.sin(this.s * 1.15) * 0.022);

    const targetPitch = this.airborne
      ? 0
      : THREE.MathUtils.clamp(longAccel * -0.0046 + (this.nitroActive ? -0.015 : 0) + dirtPitchBump, -0.09, 0.09);
    const pitchForce = (targetPitch - this.bodyPitch) * 68 - this.bodyPitchVel * 12;
    this.bodyPitchVel += pitchForce * dt;
    this.bodyPitch += this.bodyPitchVel * dt;

    const targetRoll = this.airborne
      ? 0
      : THREE.MathUtils.clamp(steerInput * speedFactor * 0.055 + dirtRollBump, -0.11, 0.11);
    const rollForce = (targetRoll - this.bodyRoll) * 64 - this.bodyRollVel * 11;
    this.bodyRollVel += rollForce * dt;
    this.bodyRoll += this.bodyRollVel * dt;

    // Wheel spin slows slightly in air
    if (!this.airborne) {
      this.wheelSpinAngle += (this.speedForward / spec.wheelRadius) * dt;
    } else {
      this.wheelSpinAngle += (this.speedForward / spec.wheelRadius) * dt * 0.4;
    }

    const finalKmh = this.speedForward * 3.6;
    if (finalKmh > this.peakSpeedKmh) this.peakSpeedKmh = finalKmh;

    this.updateWorldTransform(spline);
  }

  public updateWorldTransform(spline: SplineRoad): void {
    spline.sampleAt(this.s, this.currentFrame);
    const f = this.currentFrame;

    this.worldPos
      .copy(f.position)
      .addScaledVector(f.right, this.lateral)
      .addScaledVector(f.up, this.heightAboveRoad);

    this.tmpForward.copy(f.tangent).negate();
    this.tmpRight.copy(f.right);
    this.tmpUp.copy(f.up);
    this.tmpBasis.makeBasis(this.tmpRight, this.tmpUp, this.tmpForward);
    this.worldQuat.setFromRotationMatrix(this.tmpBasis);

    this.tmpQuatYaw.setFromAxisAngle(this.yAxis, this.headingOffset);
    this.worldQuat.multiply(this.tmpQuatYaw);
    this.tmpQuatPitch.setFromAxisAngle(this.xAxis, this.airPitch);
    this.worldQuat.multiply(this.tmpQuatPitch);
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
