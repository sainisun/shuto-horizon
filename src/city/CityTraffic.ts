import * as THREE from 'three';
import type { CityMapId } from '../types';
import { ROAD_AXES, type CityWorld } from './CityWorld';

interface CityCar {
  group: THREE.Group;
  x: number;
  z: number;
  axis: 'x' | 'z';
  dir: 1 | -1;
  roadCoord: number;
  speed: number;
  maxSpeed: number;
  laneOffset: number;
  sirenRed?: THREE.MeshBasicMaterial;
  sirenBlue?: THREE.MeshBasicMaterial;
}

/**
 * Ambient NPC City Traffic that cruises along bypasses, boulevards, and bazaars —
 * INCLUDES Auto-Rickshaws (Jaipur!), Neon Taxis (Tokyo!), Police Interceptors & Buses —
 * and OBEYS real Red/Yellow/Green Traffic Signals at every Choraha!
 */
export class CityTraffic {
  public readonly root = new THREE.Group();
  public readonly cars: CityCar[] = [];
  private blink = 0;

  constructor(cityId: CityMapId, count = 20) {
    const isJaipur = cityId === 'jaipur_city';
    const colors = isJaipur
      ? ['#facc15', '#22c55e', '#f8fafc', '#ef4444', '#3b82f6'] // Auto-rickshaw yellow/green & city taxis!
      : ['#111827', '#f8fafc', '#f59e0b', '#0ea5e9', '#ef4444'];

    const glassMat = new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.1, metalness: 0.7 });
    const tireMat = new THREE.MeshStandardMaterial({ color: '#111', roughness: 0.85 });

    for (let i = 0; i < count; i++) {
      const axis: 'x' | 'z' = i % 2 === 0 ? 'x' : 'z';
      const dir: 1 | -1 = i % 4 < 2 ? 1 : -1;
      const road = ROAD_AXES[i % ROAD_AXES.length];
      const isAuto = isJaipur && i % 3 === 0;
      const isPolice = i % 7 === 0;
      const g = new THREE.Group();
      let sirenRed: THREE.MeshBasicMaterial | undefined;
      let sirenBlue: THREE.MeshBasicMaterial | undefined;

      if (isAuto) {
        // Iconic Indian Yellow-Green Auto-Rickshaw!
        const base = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.72, 2.5), new THREE.MeshStandardMaterial({ color: '#16a34a', roughness: 0.45 }));
        base.position.y = 0.6;
        const hood = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.86, 1.9), new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.5 }));
        hood.position.set(0, 1.32, 0.22);
        g.add(base, hood);
      } else {
        const col = isPolice ? '#111827' : colors[i % colors.length];
        const body = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.62, 4.4), new THREE.MeshStandardMaterial({ color: col, metalness: 0.65, roughness: 0.28 }));
        body.position.y = 0.56;
        const cab = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.46, 2.1), glassMat);
        cab.position.set(0, 1.06, 0.1);
        g.add(body, cab);
        if (isPolice) {
          sirenRed = new THREE.MeshBasicMaterial({ color: '#ff2222' });
          sirenBlue = new THREE.MeshBasicMaterial({ color: '#22aaff' });
          const bL = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.14, 0.22), sirenRed);
          bL.position.set(-0.32, 1.36, 0);
          const bR = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.14, 0.22), sirenBlue);
          bR.position.set(0.32, 1.36, 0);
          g.add(bL, bR);
        }
      }

      // Simple headlights & brake lights
      const hlMat = new THREE.MeshBasicMaterial({ color: '#f8fafc' });
      const tlMat = new THREE.MeshBasicMaterial({ color: '#ef4444' });
      const hl = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.16, 0.08), hlMat);
      hl.position.set(0, 0.65, -2.22);
      const tl = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.16, 0.08), tlMat);
      tl.position.set(0, 0.68, 2.22);
      g.add(hl, tl);

      for (const sx of [-0.88, 0.88]) {
        for (const sz of [-1.35, 1.35]) {
          const w = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.24, 10).rotateZ(Math.PI / 2), tireMat);
          w.position.set(sx, 0.32, sz);
          g.add(w);
        }
      }

      const laneOffset = (road.width > 12 ? 3.8 : 2.1) * dir;
      const startAlong = -260 + ((i * 57) % 520);
      const x = axis === 'x' ? startAlong : road.coord + laneOffset;
      const z = axis === 'z' ? startAlong : road.coord - laneOffset;

      this.root.add(g);
      this.cars.push({
        group: g,
        x, z, axis, dir,
        roadCoord: road.coord,
        speed: 11,
        maxSpeed: isAuto ? 10 + (i % 4) : 14 + (i % 8) * 1.4,
        laneOffset,
        sirenRed,
        sirenBlue,
      });
    }
  }

  public update(dt: number, world: CityWorld): void {
    this.blink += dt * 7;
    const flash = Math.sin(this.blink) > 0;

    for (const c of this.cars) {
      let mustStop = false;

      // OBEY real Red / Yellow traffic signals at Choraha stop lines!
      for (const sig of world.signals) {
        if (c.axis === 'z' && Math.abs(c.roadCoord - sig.x) < 12) {
          const ds = (sig.z - c.z) * c.dir;
          if (ds > 8 && ds < 22 && sig.nsState !== 'green') mustStop = true;
        } else if (c.axis === 'x' && Math.abs(c.roadCoord - sig.z) < 12) {
          const ds = (sig.x - c.x) * c.dir;
          if (ds > 8 && ds < 22 && sig.ewState !== 'green') mustStop = true;
        }
      }

      const target = mustStop ? 0 : c.maxSpeed;
      c.speed = THREE.MathUtils.lerp(c.speed, target, Math.min(1, dt * (mustStop ? 6.5 : 2.5)));

      if (c.axis === 'x') {
        c.x += c.speed * c.dir * dt;
        if (c.x > 318) c.x = -318;
        if (c.x < -318) c.x = 318;
        c.group.rotation.y = c.dir > 0 ? -Math.PI / 2 : Math.PI / 2;
      } else {
        c.z += c.speed * c.dir * dt;
        if (c.z > 318) c.z = -318;
        if (c.z < -318) c.z = 318;
        c.group.rotation.y = c.dir > 0 ? Math.PI : 0;
      }

      c.group.position.set(c.x, 0, c.z);
      if (c.sirenRed && c.sirenBlue) {
        c.sirenRed.color.set(flash ? '#ff2020' : '#300808');
        c.sirenBlue.color.set(flash ? '#081838' : '#22aaff');
      }
    }
  }

  public getPositions(): { x: number; z: number }[] {
    return this.cars.map((c) => ({ x: c.x, z: c.z }));
  }

  public getClosestDistance(px: number, pz: number): number {
    let best = 999;
    for (const c of this.cars) {
      const d = Math.hypot(c.x - px, c.z - pz);
      if (d < best) best = d;
    }
    return best;
  }

  public yieldToHorn(px: number, pz: number): number {
    let moved = 0;
    for (const c of this.cars) {
      const d = Math.hypot(c.x - px, c.z - pz);
      if (d < 26) {
        c.speed = Math.min(c.maxSpeed * 1.15, c.speed + 4);
        if (c.axis === 'x') c.z += Math.sign(c.laneOffset || 1) * 0.6;
        else c.x += Math.sign(c.laneOffset || 1) * 0.6;
        moved++;
      }
    }
    return moved;
  }

  public resolvePlayerCollision(
    px: number,
    pz: number,
    speedMs: number
  ): { hit: boolean; pushX: number; pushZ: number; intensity: number; nearMiss: boolean } {
    let hit = false;
    let pushX = 0;
    let pushZ = 0;
    let intensity = 0;
    let nearMiss = false;
    for (const c of this.cars) {
      const dx = px - c.x;
      const dz = pz - c.z;
      const d = Math.hypot(dx, dz);
      if (d < 2.85 && d > 0.01) {
        hit = true;
        pushX += (dx / d) * (2.95 - d);
        pushZ += (dz / d) * (2.95 - d);
        intensity = Math.max(intensity, Math.min(0.88, 0.22 + Math.abs(speedMs) / 48));
        c.speed *= 0.35;
      } else if (d < 5.0 && Math.abs(speedMs) > 18) {
        nearMiss = true;
      }
    }
    return { hit, pushX, pushZ, intensity, nearMiss };
  }

  public dispose(): void {
    this.root.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const m of mats) m.dispose();
      }
    });
  }
}
