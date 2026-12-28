import * as THREE from 'three';
import { CHUNK_LENGTH, type RoadFrame, type SplineRoad } from './SplineRoad';

export interface PickupItem {
  kind: 'coin' | 'boost_pad';
  s: number;
  lateral: number;
  heightOffset: number;
  mesh: THREE.Object3D;
  collected: boolean;
}

/**
 * Manages glowing Highway Boost Pads (instant speed & NOS surge!) and floating Golden Coins
 * placed along fast racing lines AND in dramatic aerial arcs right off jump ramps!
 */
export class TrackPickups {
  public readonly root = new THREE.Group();
  private items: PickupItem[] = [];
  private spawnedChunks = new Set<number>();
  private coinGeo: THREE.CylinderGeometry;
  private coinMat: THREE.MeshStandardMaterial;
  private padGeo: THREE.PlaneGeometry;
  private padMat: THREE.MeshBasicMaterial;
  private tmpFrame: RoadFrame = {
    s: 0, position: new THREE.Vector3(), tangent: new THREE.Vector3(),
    right: new THREE.Vector3(), up: new THREE.Vector3(), curvature: 0, bank: 0, yaw: 0,
    inTunnel: false, onBridge: false,
  };
  private tmpBasis = new THREE.Matrix4();
  private spinPhase = 0;

  constructor() {
    this.coinGeo = new THREE.CylinderGeometry(0.65, 0.65, 0.16, 16);
    this.coinGeo.rotateX(Math.PI / 2);
    this.coinMat = new THREE.MeshStandardMaterial({
      color: '#fbbf24',
      emissive: '#f59e0b',
      emissiveIntensity: 1.8,
      metalness: 0.92,
      roughness: 0.16,
    });

    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 256;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = 'rgba(0, 212, 255, 0.18)';
    ctx.fillRect(0, 0, 128, 256);
    ctx.strokeStyle = '#22d3ee';
    ctx.lineWidth = 14;
    for (let y = 30; y < 250; y += 58) {
      ctx.beginPath();
      ctx.moveTo(16, y + 32);
      ctx.lineTo(64, y);
      ctx.lineTo(112, y + 32);
      ctx.stroke();
    }
    const padTex = new THREE.CanvasTexture(c);
    padTex.colorSpace = THREE.SRGBColorSpace;

    this.padGeo = new THREE.PlaneGeometry(3.1, 8.5);
    this.padGeo.rotateX(-Math.PI / 2);
    this.padMat = new THREE.MeshBasicMaterial({
      map: padTex,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
  }

  public clear(): void {
    for (const it of this.items) this.root.remove(it.mesh);
    this.items = [];
    this.spawnedChunks.clear();
  }

  public update(
    dt: number,
    playerS: number,
    playerLat: number,
    playerHeight: number,
    spline: SplineRoad,
    onCoin: () => void,
    onBoostPad: () => void
  ): void {
    this.spinPhase += dt * 3.8;
    const centerChunk = Math.floor(playerS / CHUNK_LENGTH);

    // Prune behind
    for (let i = this.items.length - 1; i >= 0; i--) {
      if (this.items[i].s < playerS - 60) {
        this.root.remove(this.items[i].mesh);
        this.items.splice(i, 1);
      }
    }
    for (const ci of this.spawnedChunks) {
      if (ci < centerChunk - 3) this.spawnedChunks.delete(ci);
    }

    // Spawn ahead
    for (let ci = centerChunk + 1; ci <= centerChunk + 12; ci++) {
      if (ci < 3 || this.spawnedChunks.has(ci)) continue;
      this.spawnedChunks.add(ci);
      this.populateChunk(ci, spline);
    }

    // Animate & check pickup collection
    for (const it of this.items) {
      if (it.collected) continue;
      if (it.kind === 'coin') {
        it.mesh.rotation.y = this.spinPhase + it.s * 0.1;
      }

      const ds = Math.abs(playerS - it.s);
      const dl = Math.abs(playerLat - it.lateral);
      const dh = Math.abs(playerHeight - it.heightOffset);

      if (it.kind === 'coin' && ds < 3.6 && dl < 2.2 && dh < 2.8) {
        it.collected = true;
        it.mesh.visible = false;
        onCoin();
      } else if (it.kind === 'boost_pad' && ds < 5.0 && dl < 2.1 && playerHeight < 1.2) {
        it.collected = true;
        onBoostPad();
      }
    }
  }

  private populateChunk(ci: number, spline: SplineRoad): void {
    const oncomingCount = spline.config.lanes >= 5 ? 2 : 1;
    const minLane = oncomingCount;
    const laneCount = Math.max(1, spline.config.lanes - oncomingCount);
    const baseS = ci * CHUNK_LENGTH;

    // 1) Aerial coin arc right after any jump ramp!
    const ramps = spline.getRampsForChunk(ci);
    for (const r of ramps) {
      if (r.kind === 'jump_ramp') {
        for (let k = 1; k <= 3; k++) {
          const cs = r.sStart + r.length + k * 9.5;
          const ch = r.height + 1.8 + Math.sin((k / 4) * Math.PI) * 3.8;
          this.addItem('coin', cs, r.lateralCenter, ch, spline);
        }
      }
    }

    // 2) Highway Boost Pads every 7 chunks!
    if (ci % 7 === 0 && !spline.isChunkTunnel(ci)) {
      const lane = minLane + (ci % laneCount);
      this.addItem('boost_pad', baseS + 18, spline.getLaneOffset(lane), 0.08, spline);
    }

    // 3) Ground Coin Line every 5 chunks!
    if (ci % 5 === 2) {
      const lane = minLane + ((ci + 1) % laneCount);
      const lat = spline.getLaneOffset(lane);
      for (let k = 0; k < 3; k++) {
        this.addItem('coin', baseS + 8 + k * 10, lat, 1.05, spline);
      }
    }
  }

  private addItem(kind: 'coin' | 'boost_pad', s: number, lat: number, h: number, spline: SplineRoad): void {
    spline.sampleAt(s, this.tmpFrame);
    const mesh = new THREE.Mesh(
      kind === 'coin' ? this.coinGeo : this.padGeo,
      kind === 'coin' ? this.coinMat : this.padMat
    );
    mesh.position
      .copy(this.tmpFrame.position)
      .addScaledVector(this.tmpFrame.right, lat)
      .addScaledVector(this.tmpFrame.up, h);

    if (kind === 'boost_pad') {
      this.tmpBasis.makeBasis(this.tmpFrame.right, this.tmpFrame.up, this.tmpFrame.tangent.clone().negate());
      mesh.quaternion.setFromRotationMatrix(this.tmpBasis);
    }

    this.root.add(mesh);
    this.items.push({ kind, s, lateral: lat, heightOffset: h, mesh, collected: false });
  }

  public dispose(): void {
    this.clear();
    this.coinGeo.dispose();
    this.coinMat.dispose();
    this.padGeo.dispose();
    this.padMat.map?.dispose();
    this.padMat.dispose();
  }
}
