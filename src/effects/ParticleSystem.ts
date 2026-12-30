import * as THREE from 'three';

interface Particle {
  active: boolean;
  life: number;
  maxLife: number;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  size: number;
  color: THREE.Color;
  gravity: number;
  kind: 'spark' | 'smoke' | 'spray' | 'flame';
}

/**
 * Pooled single-draw-call Points particle system for sparks, tire smoke, wet spray, and nitro embers.
 * Zero per-frame geometry/material allocations.
 */
export class ParticleSystem {
  public readonly points: THREE.Points;
  private pool: Particle[] = [];
  private maxCount: number;
  private positions: Float32Array;
  private colors: Float32Array;
  private sizes: Float32Array;
  private cursor = 0;

  constructor(maxCount = 500) {
    this.maxCount = maxCount;
    this.positions = new Float32Array(maxCount * 3);
    this.colors = new Float32Array(maxCount * 3);
    this.sizes = new Float32Array(maxCount);

    for (let i = 0; i < maxCount; i++) {
      this.pool.push({
        active: false,
        life: 0,
        maxLife: 1,
        pos: new THREE.Vector3(0, -1000, 0),
        vel: new THREE.Vector3(),
        size: 1,
        color: new THREE.Color(1, 1, 1),
        gravity: 0,
        kind: 'smoke',
      });
      this.positions[i * 3 + 1] = -1000;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(this.colors, 3));
    geo.setAttribute('size', new THREE.BufferAttribute(this.sizes, 1));

    const mat = new THREE.PointsMaterial({
      size: 0.72,
      map: this.createSoftParticleTexture(),
      vertexColors: true,
      transparent: true,
      opacity: 0.62,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });

    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
  }

  private createSoftParticleTexture(): THREE.CanvasTexture {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext('2d')!;
    const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    grad.addColorStop(0, 'rgba(255,255,255,1.0)');
    grad.addColorStop(0.35, 'rgba(255,255,255,0.55)');
    grad.addColorStop(0.7, 'rgba(255,255,255,0.14)');
    grad.addColorStop(1, 'rgba(255,255,255,0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  private alloc(): Particle {
    const p = this.pool[this.cursor];
    this.cursor = (this.cursor + 1) % this.maxCount;
    p.active = true;
    return p;
  }

  public emitSparks(origin: THREE.Vector3, normal: THREE.Vector3, count = 18): void {
    for (let i = 0; i < count; i++) {
      const p = this.alloc();
      p.kind = 'spark';
      p.life = 0;
      p.maxLife = 0.25 + Math.random() * 0.35;
      p.pos.copy(origin);
      p.vel.set(
        normal.x * (4 + Math.random() * 8) + (Math.random() - 0.5) * 9,
        2 + Math.random() * 6,
        normal.z * (4 + Math.random() * 8) + (Math.random() - 0.5) * 9
      );
      p.gravity = -16;
      p.size = 0.55;
      p.color.setRGB(2.8, 1.5 + Math.random() * 0.8, 0.3);
    }
  }

  public emitSmoke(origin: THREE.Vector3, driftIntensity = 1): void {
    const p = this.alloc();
    p.kind = 'smoke';
    p.life = 0;
    p.maxLife = 0.55 + Math.random() * 0.45;
    p.pos.copy(origin);
    p.vel.set((Math.random() - 0.5) * 1.4, 0.8 + Math.random() * 1.1, (Math.random() - 0.5) * 1.4);
    p.gravity = 0.6;
    p.size = 1.2 * driftIntensity;
    p.color.setRGB(0.45, 0.47, 0.52);
  }

  public emitDust(origin: THREE.Vector3, intensity = 1): void {
    const count = intensity > 1.2 ? 3 : 2;
    for (let i = 0; i < count; i++) {
      const p = this.alloc();
      p.kind = 'smoke';
      p.life = 0;
      p.maxLife = 0.75 + Math.random() * 0.65;
      p.pos.set(
        origin.x + (Math.random() - 0.5) * 0.85,
        origin.y + Math.random() * 0.25,
        origin.z + (Math.random() - 0.5) * 0.85
      );
      p.vel.set(
        (Math.random() - 0.5) * 2.8,
        1.1 + Math.random() * 2.2 * intensity,
        (Math.random() - 0.5) * 2.2
      );
      p.gravity = 0.45;
      p.size = (1.65 + Math.random() * 1.1) * Math.min(2.2, intensity);
      // Warm sunlit ochre-brown dust haze (pops beautifully against green jungle!)
      p.color.setRGB(
        0.72 + Math.random() * 0.14,
        0.56 + Math.random() * 0.12,
        0.34 + Math.random() * 0.10
      );
    }
  }

  public emitSpray(origin: THREE.Vector3, count = 1): void {
    for (let i = 0; i < count; i++) {
      const p = this.alloc();
      p.kind = 'spray';
      p.life = 0;
      p.maxLife = 0.28 + Math.random() * 0.22;
      p.pos.copy(origin);
      p.vel.set((Math.random() - 0.5) * 1.8, 1.0 + Math.random() * 1.8, (Math.random() - 0.5) * 1.6);
      p.gravity = -4.5;
      p.size = 0.65;
      p.color.setRGB(0.28, 0.36, 0.48);
    }
  }

  public emitNitroFlame(origin: THREE.Vector3, isElectric: boolean): void {
    const p = this.alloc();
    p.kind = 'flame';
    p.life = 0;
    p.maxLife = 0.14 + Math.random() * 0.08;
    p.pos.copy(origin);
    p.vel.set((Math.random() - 0.5) * 0.8, (Math.random() - 0.5) * 0.8, (Math.random() - 0.5) * 0.8);
    p.gravity = 0;
    p.size = 0.85;
    if (isElectric) {
      p.color.setRGB(0.2, 2.2, 3.0);
    } else {
      p.color.setRGB(0.5, 1.5, 3.0);
    }
  }

  public update(dt: number): void {
    for (let i = 0; i < this.maxCount; i++) {
      const p = this.pool[i];
      if (!p.active) continue;

      p.life += dt;
      if (p.life >= p.maxLife) {
        p.active = false;
        this.positions[i * 3 + 1] = -1000;
        this.colors[i * 3] = 0;
        this.colors[i * 3 + 1] = 0;
        this.colors[i * 3 + 2] = 0;
        continue;
      }

      p.vel.y += p.gravity * dt;
      p.pos.addScaledVector(p.vel, dt);

      const fade = 1 - p.life / p.maxLife;
      this.positions[i * 3] = p.pos.x;
      this.positions[i * 3 + 1] = p.pos.y;
      this.positions[i * 3 + 2] = p.pos.z;

      this.colors[i * 3] = p.color.r * fade;
      this.colors[i * 3 + 1] = p.color.g * fade;
      this.colors[i * 3 + 2] = p.color.b * fade;
      this.sizes[i] = p.size * fade;
    }

    (this.points.geometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
    (this.points.geometry.getAttribute('color') as THREE.BufferAttribute).needsUpdate = true;
    (this.points.geometry.getAttribute('size') as THREE.BufferAttribute).needsUpdate = true;
  }

  public dispose(): void {
    this.points.geometry.dispose();
    (this.points.material as THREE.Material).dispose();
  }
}
