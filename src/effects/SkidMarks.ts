import * as THREE from 'three';

/**
 * Pooled ribbon-style skid mark quad buffer placed directly under rear tires during drift/hard braking.
 * Zero per-frame memory allocations.
 */
export class SkidMarks {
  public readonly mesh: THREE.Mesh;
  private maxSegments = 480;
  private cursor = 0;
  private positions: Float32Array;
  private lastLeft = new THREE.Vector3();
  private lastRight = new THREE.Vector3();
  private hasLast = false;

  constructor() {
    // Each segment = 2 triangles (6 vertices) x 3 coords
    this.positions = new Float32Array(this.maxSegments * 6 * 3);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));

    const mat = new THREE.MeshBasicMaterial({
      color: '#090a0d',
      transparent: true,
      opacity: 0.56,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
    });

    this.mesh = new THREE.Mesh(geo, mat);
    this.mesh.frustumCulled = false;
  }

  private pushQuad(a: THREE.Vector3, b: THREE.Vector3, right: THREE.Vector3, width: number): void {
    const hw = width * 0.5;
    const ax1 = a.x - right.x * hw, ay1 = a.y, az1 = a.z - right.z * hw;
    const ax2 = a.x + right.x * hw, ay2 = a.y, az2 = a.z + right.z * hw;
    const bx1 = b.x - right.x * hw, by1 = b.y, bz1 = b.z - right.z * hw;
    const bx2 = b.x + right.x * hw, by2 = b.y, bz2 = b.z + right.z * hw;

    const i = this.cursor * 18;
    const p = this.positions;
    p[i] = ax1; p[i + 1] = ay1; p[i + 2] = az1;
    p[i + 3] = ax2; p[i + 4] = ay2; p[i + 5] = az2;
    p[i + 6] = bx1; p[i + 7] = by1; p[i + 8] = bz1;

    p[i + 9] = ax2; p[i + 10] = ay2; p[i + 11] = az2;
    p[i + 12] = bx2; p[i + 13] = by2; p[i + 14] = bz2;
    p[i + 15] = bx1; p[i + 16] = by1; p[i + 17] = bz1;

    this.cursor = (this.cursor + 1) % this.maxSegments;
  }

  public emit(leftWheel: THREE.Vector3, rightWheel: THREE.Vector3, rightDir: THREE.Vector3, active: boolean): void {
    if (!active) {
      this.hasLast = false;
      return;
    }
    if (this.hasLast) {
      const dist = leftWheel.distanceTo(this.lastLeft);
      if (dist > 0.35 && dist < 8.0) {
        this.pushQuad(this.lastLeft, leftWheel, rightDir, 0.28);
        this.pushQuad(this.lastRight, rightWheel, rightDir, 0.28);
        (this.mesh.geometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
      }
    }
    this.lastLeft.copy(leftWheel);
    this.lastRight.copy(rightWheel);
    this.hasLast = true;
  }

  public clear(): void {
    this.positions.fill(0);
    this.hasLast = false;
    (this.mesh.geometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
  }

  public dispose(): void {
    this.mesh.geometry.dispose();
    (this.mesh.material as THREE.Material).dispose();
  }
}
