import * as THREE from 'three';
import type { CollisionEvent, VehiclePhysics } from './VehiclePhysics';
import type { SplineRoad } from '../world/SplineRoad';
import type { TrafficManager } from '../world/TrafficManager';

export interface NearMissResult {
  triggered: boolean;
  bonus: number;
}

/**
 * Anti-tunneling swept collision solver in road-aligned (s, lateral) coordinates.
 * Tests the full swept displacement segment [prevS -> s] against guardrails and traffic OBBs
 * so high-speed vehicles (350-400+ km/h) never clip through barriers or cars.
 */
export class CollisionSystem {
  private tmpPos = new THREE.Vector3();
  private tmpNormal = new THREE.Vector3();

  public resolve(
    player: VehiclePhysics,
    spline: SplineRoad,
    traffic: TrafficManager,
    onCollision: (ev: CollisionEvent) => void,
    onNearMiss: (bonus: number) => void
  ): void {
    const halfRoadW = spline.halfRoadWidth;
    const carHalfW = player.spec.dimensions.width * 0.5;
    const carHalfL = player.spec.dimensions.length * 0.5;
    const wallLimit = halfRoadW - carHalfW - 0.14;

    // 1) Guardrail / Concrete Barrier sliding deflection (never traps the player)
    if (Math.abs(player.lateral) > wallLimit) {
      const side = Math.sign(player.lateral);
      const penetration = Math.abs(player.lateral) - wallLimit;
      player.lateral = side * wallLimit;

      // Deflect angle inward smoothly & scrub small amount of speed
      const impactIntensity = THREE.MathUtils.clamp(
        (Math.abs(player.speedLateral) + penetration * 8 + Math.abs(player.headingOffset) * 28) / 14,
        0.15,
        1.0
      );
      if (player.headingOffset * side < 0) {
        player.headingOffset *= -0.35;
      } else {
        player.headingOffset *= 0.6;
      }
      player.speedLateral = -side * Math.min(4.0, Math.abs(player.speedLateral) * 0.45 + 1.2);
      player.speedForward *= 1 - THREE.MathUtils.clamp(0.015 + impactIntensity * 0.04, 0, 0.08);
      player.angularVel *= 0.4;

      this.tmpPos
        .copy(player.worldPos)
        .addScaledVector(player.currentFrame.right, side * carHalfW);
      this.tmpNormal.copy(player.currentFrame.right).multiplyScalar(-side);

      onCollision({
        type: 'guardrail',
        intensity: impactIntensity,
        worldPos: this.tmpPos.clone(),
        normal: this.tmpNormal.clone(),
      });
    }

    // 2) Swept Anti-Tunneling Traffic OBB checks along [prevS -> s]
    const sMin = Math.min(player.prevS, player.s);
    const sMax = Math.max(player.prevS, player.s);
    const speedKmh = player.getSpeedKmh();

    for (const v of traffic.pool) {
      if (!v.active) continue;

      const combinedHalfL = carHalfL + v.length * 0.5;
      const combinedHalfW = carHalfW + v.width * 0.5;

      // Check longitudinal overlap over entire swept frame interval!
      const lonOverlap = sMax >= v.s - combinedHalfL && sMin <= v.s + combinedHalfL;
      const latDist = Math.abs(player.lateral - v.lateral);

      if (lonOverlap && latDist < combinedHalfW) {
        // Determine whether this was primarily a rear-end hit or side-swipe
        const prevLonDist = player.prevS - v.s;
        const wasBehind = prevLonDist < -combinedHalfL * 0.72;

        if (wasBehind && player.speedForward > v.speedMs) {
          // Place cleanly behind vehicle bumper, bounce & shed speed (NO game over!)
          player.s = v.s - combinedHalfL - 0.12;
          const relSpeed = player.speedForward - v.speedMs;
          player.speedForward = Math.max(v.speedMs * 0.85, player.speedForward - relSpeed * 0.62 - 6);
          player.speedLateral += (player.lateral >= v.lateral ? 1 : -1) * 3.5;

          const impactIntensity = THREE.MathUtils.clamp(relSpeed / 40, 0.35, 1.0);
          onCollision({
            type: 'traffic',
            intensity: impactIntensity,
            worldPos: player.worldPos.clone().addScaledVector(player.currentFrame.tangent, carHalfL),
            normal: player.currentFrame.tangent.clone().negate(),
          });
        } else {
          // Side-swipe push away along lateral normal
          const side = player.lateral >= v.lateral ? 1 : -1;
          player.lateral = v.lateral + side * (combinedHalfW + 0.12);
          player.speedLateral = side * Math.max(3.2, Math.abs(player.speedLateral) * 0.5);
          player.headingOffset = side * -0.10;
          player.speedForward *= 0.88;

          onCollision({
            type: 'traffic',
            intensity: 0.65,
            worldPos: player.worldPos.clone().addScaledVector(player.currentFrame.right, -side * carHalfW),
            normal: player.currentFrame.right.clone().multiplyScalar(side),
          });
        }
        v.nearMissedByPlayer = true;
      } else if (
        !v.nearMissedByPlayer &&
        speedKmh > 105 &&
        player.s > v.s + combinedHalfL * 0.4 &&
        player.prevS <= v.s + combinedHalfL * 0.9 &&
        latDist >= combinedHalfW &&
        latDist < combinedHalfW + 2.15
      ) {
        // Thrilling Near Miss!
        v.nearMissedByPlayer = true;
        const speedBonus = Math.round(speedKmh * 1.25);
        onNearMiss(speedBonus);
      }
    }
  }
}
