import * as THREE from 'three';
import type { CollisionEvent, VehiclePhysics } from './VehiclePhysics';
import type { SplineRoad } from '../world/SplineRoad';
import type { TrafficManager } from '../world/TrafficManager';
import type { RivalManager } from '../world/RivalManager';

/**
 * Anti-tunneling swept collision solver in road-aligned (s, lateral) coordinates.
 * Respects vertical clearance (flying over traffic on huge jumps!) and computes
 * physics-based impulse intensity from relative velocity for realistic car damage.
 */
export class CollisionSystem {
  private tmpPos = new THREE.Vector3();
  private tmpNormal = new THREE.Vector3();

  public resolve(
    player: VehiclePhysics,
    _spline: SplineRoad,
    traffic: TrafficManager,
    rivals: RivalManager | null,
    onCollision: (ev: CollisionEvent) => void,
    onNearMiss: (bonus: number) => void,
    onTakedown?: (rivalName: string, pos: THREE.Vector3) => void
  ): void {
    const halfRoadW = _spline.halfRoadWidth;
    const playerScale = 1.25;
    const carHalfW = player.spec.dimensions.width * 0.5 * playerScale;
    const carHalfL = player.spec.dimensions.length * 0.5 * playerScale;
    const wallLimit = halfRoadW - carHalfW - 0.14;
    const dirSign = player.facingSign; // +1 forward along +s, -1 reversed along -s

    // 1) Forgiving Guardrail / Concrete Barrier sliding deflection (NEVER causes wreck/out!)
    if (Math.abs(player.lateral) > wallLimit) {
      const side = Math.sign(player.lateral);
      const penetration = Math.abs(player.lateral) - wallLimit;
      player.lateral = side * wallLimit;

      const relLat = Math.abs(player.speedLateral) + Math.abs(player.driftYaw) * player.speedForward * 0.45;
      const impactIntensity = THREE.MathUtils.clamp(
        (relLat + penetration * 5) / 28,
        0.08,
        0.48
      );
      // Gentle parallel slide back along highway in current facing direction without snapping sideways
      player.driftYaw = THREE.MathUtils.clamp(player.driftYaw * 0.55 - side * dirSign * 0.04, -0.75, 0.75);
      player.speedLateral = -side * dirSign * Math.min(2.6, Math.abs(player.speedLateral) * 0.3 + 0.8);
      player.speedForward *= 1 - THREE.MathUtils.clamp(0.01 + impactIntensity * 0.03, 0, 0.05);

      this.tmpPos.copy(player.worldPos).addScaledVector(player.currentFrame.right, side * carHalfW);
      this.tmpNormal.copy(player.currentFrame.right).multiplyScalar(-side);

      onCollision({
        type: 'guardrail',
        zone: side * dirSign > 0 ? 'right' : 'left',
        intensity: impactIntensity,
        relSpeedMs: relLat,
        isRearEnd: false,
        worldPos: this.tmpPos.clone(),
        normal: this.tmpNormal.clone(),
      });
    }

    // 2) Swept Traffic OBB checks (player can soar right OVER cars during high air jumps!)
    const sMin = Math.min(player.prevS, player.s);
    const sMax = Math.max(player.prevS, player.s);
    const speedKmh = player.getSpeedKmh();

    for (const v of traffic.pool) {
      if (!v.active) continue;

      const combinedHalfL = carHalfL + v.length * 0.5;
      const combinedHalfW = carHalfW + v.width * 0.5;

      const lonOverlap = sMax >= v.s - combinedHalfL && sMin <= v.s + combinedHalfL;
      const latDist = Math.abs(player.lateral - v.lateral);

      // Vertical clearance check: if airborne above roof of traffic vehicle, fly straight over cleanly!
      const clearedVertically = player.heightAboveRoad > v.height * 0.85;

      if (lonOverlap && latDist < combinedHalfW && !clearedVertically) {
        const side = player.lateral >= v.lateral ? 1 : -1;
        const movingWithTraffic = (dirSign === 1 && !v.isOncoming) || (dirSign === -1 && v.isOncoming);

        if (!movingWithTraffic) {
          const relSpeedMs = player.speedForward + Math.abs(v.speedMs);
          const impactIntensity = THREE.MathUtils.clamp(relSpeedMs / 68, 0.35, 0.85);
          player.lateral = THREE.MathUtils.clamp(v.lateral + side * (combinedHalfW + 0.45), -wallLimit, wallLimit);
          player.speedLateral = side * dirSign * 5.2;
          player.driftYaw = THREE.MathUtils.clamp(player.driftYaw + side * dirSign * -0.18, -0.75, 0.75);
          player.speedForward = Math.max(10, player.speedForward * 0.58);

          onCollision({
            type: 'traffic',
            zone: 'front',
            intensity: impactIntensity,
            relSpeedMs,
            isRearEnd: false,
            worldPos: player.worldPos.clone().addScaledVector(player.currentFrame.tangent, dirSign * carHalfL),
            normal: player.currentFrame.tangent.clone().multiplyScalar(-dirSign),
          });
        } else {
          const prevLonDist = (player.prevS - v.s) * dirSign;
          const wasBehind = prevLonDist < -combinedHalfL * 0.65;
          const vAlongPlayer = Math.abs(v.speedMs);

          if (wasBehind && player.speedForward > vAlongPlayer) {
            const relSpeedMs = Math.max(4, player.speedForward - vAlongPlayer);
            player.s = v.s - dirSign * (combinedHalfL + 0.16);
            player.speedForward = Math.max(8, player.speedForward - relSpeedMs * 0.62 - 4);
            player.speedLateral += side * dirSign * 4.2;
            player.driftYaw = THREE.MathUtils.clamp(player.driftYaw - side * dirSign * 0.16, -0.96, 0.96);

            const impactIntensity = THREE.MathUtils.clamp(relSpeedMs / 46, 0.25, 1.0);
            onCollision({
              type: 'traffic',
              zone: 'front',
              intensity: impactIntensity,
              relSpeedMs,
              isRearEnd: true,
              worldPos: player.worldPos.clone().addScaledVector(player.currentFrame.tangent, dirSign * carHalfL),
              normal: player.currentFrame.tangent.clone().multiplyScalar(-dirSign),
            });
          } else {
            const relSpeedMs = Math.max(3, Math.abs(player.speedLateral) + Math.abs(player.speedForward - vAlongPlayer) * 0.35);
            player.lateral = THREE.MathUtils.clamp(v.lateral + side * (combinedHalfW + 0.14), -wallLimit, wallLimit);
            player.speedLateral = side * dirSign * Math.max(3.2, Math.abs(player.speedLateral) * 0.45);
            player.driftYaw = THREE.MathUtils.clamp(player.driftYaw + side * dirSign * -0.10, -0.75, 0.75);
            player.speedForward *= 0.92;

            const impactIntensity = THREE.MathUtils.clamp(relSpeedMs / 32, 0.14, 0.55);
            onCollision({
              type: 'traffic',
              zone: side * dirSign > 0 ? 'left' : 'right',
              intensity: impactIntensity,
              relSpeedMs,
              isRearEnd: false,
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
        latDist < combinedHalfW + 2.4
      ) {
        v.nearMissedByPlayer = true;
        const oncomingMult = v.isOncoming ? 1.8 : 1.0;
        const speedBonus = Math.round(speedKmh * 1.4 * oncomingMult);
        onNearMiss(speedBonus);
      }
    }

    // 3) Rival supercar wheel-to-wheel racing collisions!
    if (rivals) {
      for (const rv of rivals.racers) {
        if (!rv.active) continue;
        const combinedHalfL = carHalfL + 2.35;
        const combinedHalfW = carHalfW + 1.02;
        const lonOverlap = sMax >= rv.s - combinedHalfL && sMin <= rv.s + combinedHalfL;
        const latDist = Math.abs(player.lateral - rv.lateral);
        const clearedVert = Math.abs(player.heightAboveRoad - rv.heightAboveRoad) > 1.25;

        if (lonOverlap && latDist < combinedHalfW && !clearedVert && !rv.eliminated) {
          const side = player.lateral >= rv.lateral ? 1 : -1;
          const relSpeedMs = Math.max(2, Math.abs(player.speedForward - rv.speedMs));
          const impactIntensity = THREE.MathUtils.clamp(relSpeedMs / 38 + 0.14, 0.16, 0.72);
          const sideSlam = Math.abs(player.speedLateral) > 8.5 && player.getSpeedKmh() > 130;

          player.lateral = THREE.MathUtils.clamp(rv.lateral + side * (combinedHalfW + 0.12), -wallLimit, wallLimit);
          rv.lateral = THREE.MathUtils.clamp(rv.lateral - side * (sideSlam ? 2.6 : 0.45), -wallLimit, wallLimit);
          player.speedLateral = side * dirSign * 3.5;
          player.driftYaw = THREE.MathUtils.clamp(player.driftYaw - side * dirSign * impactIntensity * 0.14, -0.96, 0.96);

          const wasBehind = player.prevS < rv.s - combinedHalfL * 0.6;
          if (wasBehind && player.speedForward > rv.speedMs) {
            player.speedForward = Math.max(10, player.speedForward - relSpeedMs * 0.35);
            rv.speedMs = Math.min(rv.maxSpeedMs * 1.05, rv.speedMs + relSpeedMs * 0.25);
          }

          if (sideSlam || (wasBehind && relSpeedMs > 28 && player.nitroActive)) {
            rivals.triggerTakedown(rv);
            onTakedown?.(rv.name, player.worldPos.clone().addScaledVector(player.currentFrame.right, -side * carHalfW));
          }

          onCollision({
            type: 'rival',
            zone: wasBehind ? 'front' : side > 0 ? 'left' : 'right',
            intensity: sideSlam ? 0.35 : impactIntensity,
            relSpeedMs,
            worldPos: player.worldPos.clone().addScaledVector(player.currentFrame.right, -side * carHalfW),
            normal: player.currentFrame.right.clone().multiplyScalar(side),
          });
        }
      }
    }
  }
}
