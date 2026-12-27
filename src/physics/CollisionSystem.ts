import * as THREE from 'three';
import type { CollisionEvent, VehiclePhysics } from './VehiclePhysics';
import type { SplineRoad } from '../world/SplineRoad';
import type { TrafficManager } from '../world/TrafficManager';

/**
 * Anti-tunneling swept collision solver in road-aligned (s, lateral) coordinates.
 * Tests the full swept displacement segment [prevS -> s] against guardrails, same-direction cars,
 * and oncoming head-on traffic OBBs so high-speed vehicles NEVER pass through traffic or walls.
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

      const impactIntensity = THREE.MathUtils.clamp(
        (Math.abs(player.speedLateral) + penetration * 8 + Math.abs(player.headingOffset) * 28) / 14,
        0.15,
        1.0
      );
      player.headingOffset *= 0.45;
      player.speedLateral = -side * Math.min(4.0, Math.abs(player.speedLateral) * 0.45 + 1.2);
      player.speedForward *= 1 - THREE.MathUtils.clamp(0.01 + impactIntensity * 0.03, 0, 0.06);

      this.tmpPos.copy(player.worldPos).addScaledVector(player.currentFrame.right, side * carHalfW);
      this.tmpNormal.copy(player.currentFrame.right).multiplyScalar(-side);

      onCollision({
        type: 'guardrail',
        zone: side > 0 ? 'right' : 'left',
        intensity: impactIntensity,
        worldPos: this.tmpPos.clone(),
        normal: this.tmpNormal.clone(),
      });
    }

    // 2) Swept Anti-Tunneling Traffic OBB checks (same-direction & oncoming head-on!)
    const sMin = Math.min(player.prevS, player.s);
    const sMax = Math.max(player.prevS, player.s);
    const speedKmh = player.getSpeedKmh();

    for (const v of traffic.pool) {
      if (!v.active) continue;

      const combinedHalfL = carHalfL + v.length * 0.5;
      const combinedHalfW = carHalfW + v.width * 0.5;

      const lonOverlap = sMax >= v.s - combinedHalfL && sMin <= v.s + combinedHalfL;
      const latDist = Math.abs(player.lateral - v.lateral);

      if (lonOverlap && latDist < combinedHalfW) {
        const side = player.lateral >= v.lateral ? 1 : -1;

        if (v.isOncoming) {
          player.lateral = THREE.MathUtils.clamp(
            v.lateral + side * (combinedHalfW + 0.35),
            -wallLimit,
            wallLimit
          );
          player.speedLateral = side * 6.5;
          player.speedForward = Math.max(12, player.speedForward * 0.48);

          onCollision({
            type: 'traffic',
            zone: 'front',
            intensity: 0.95,
            worldPos: player.worldPos.clone().addScaledVector(player.currentFrame.tangent, carHalfL),
            normal: player.currentFrame.tangent.clone().negate(),
          });
        } else {
          const prevLonDist = player.prevS - v.s;
          const wasBehind = prevLonDist < -combinedHalfL * 0.72;

          if (wasBehind && player.speedForward > v.speedMs) {
            player.s = v.s - combinedHalfL - 0.14;
            const relSpeed = player.speedForward - v.speedMs;
            player.speedForward = Math.max(10, player.speedForward - relSpeed * 0.52 - 4);
            player.speedLateral += side * 3.8;

            const impactIntensity = THREE.MathUtils.clamp(relSpeed / 40, 0.35, 1.0);
            onCollision({
              type: 'traffic',
              zone: 'front',
              intensity: impactIntensity,
              worldPos: player.worldPos.clone().addScaledVector(player.currentFrame.tangent, carHalfL),
              normal: player.currentFrame.tangent.clone().negate(),
            });
          } else {
            player.lateral = THREE.MathUtils.clamp(
              v.lateral + side * (combinedHalfW + 0.14),
              -wallLimit,
              wallLimit
            );
            player.speedLateral = side * Math.max(3.6, Math.abs(player.speedLateral) * 0.5);
            player.headingOffset = side * -0.10;
            player.speedForward *= 0.90;

            onCollision({
              type: 'traffic',
              zone: side > 0 ? 'left' : 'right',
              intensity: 0.65,
              worldPos: player.worldPos.clone().addScaledVector(player.currentFrame.right, -side * carHalfW),
              normal: player.currentFrame.right.clone().multiplyScalar(side),
            });
          }
        }
        v.nearMissedByPlayer = true;
      } else if (
        !v.nearMissedByPlayer &&
        speedKmh > 95 &&
        player.s > v.s + combinedHalfL * 0.35 &&
        player.prevS <= v.s + combinedHalfL * 1.1 &&
        latDist >= combinedHalfW &&
        latDist < combinedHalfW + 2.3
      ) {
        v.nearMissedByPlayer = true;
        const oncomingMult = v.isOncoming ? 1.8 : 1.0;
        const speedBonus = Math.round(speedKmh * 1.4 * oncomingMult);
        onNearMiss(speedBonus);
      }
    }
  }
}
