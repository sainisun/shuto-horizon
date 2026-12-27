import * as THREE from 'three';
import type { HighwayConfig } from '../types';
import { ProceduralTextures } from '../assets/ProceduralTextures';
import type { RoadFrame } from './SplineRoad';

function hash(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}

function createHazardStripeTexture(baseColor: string, stripeColor: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, 256, 128);
  ctx.fillStyle = stripeColor;
  for (let i = -256; i < 512; i += 48) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 24, 0);
    ctx.lineTo(i + 88, 128);
    ctx.lineTo(i + 64, 128);
    ctx.closePath();
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createFinishBannerTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 96;
  const ctx = c.getContext('2d')!;
  const sz = 24;
  for (let y = 0; y < 96; y += sz) {
    for (let x = 0; x < 512; x += sz) {
      ctx.fillStyle = ((x / sz) + (y / sz)) % 2 === 0 ? '#f8fafc' : '#111827';
      ctx.fillRect(x, y, sz, sz);
    }
  }
  ctx.fillStyle = 'rgba(245, 158, 11, 0.92)';
  ctx.fillRect(156, 18, 200, 60);
  ctx.fillStyle = '#090d14';
  ctx.font = 'bold 40px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('FINISH', 256, 50);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Shared immutable geometries and materials for zero per-chunk GPU leaks across all 5 biomes.
 */
export class BiomeAssetPalette {
  public concreteMat: THREE.MeshStandardMaterial;
  public darkSteelMat: THREE.MeshStandardMaterial;
  public lampGlowMat: THREE.MeshStandardMaterial;
  public tunnelLightMat: THREE.MeshStandardMaterial;
  public tunnelWallMat: THREE.MeshStandardMaterial;
  public buildingMat: THREE.MeshStandardMaterial;
  public desertBuildingMat: THREE.MeshStandardMaterial;
  public buildingRoofMat: THREE.MeshStandardMaterial;
  public billboardMats: THREE.MeshBasicMaterial[];
  public bridgeRedMat: THREE.MeshStandardMaterial;
  public pineLeafMat: THREE.MeshStandardMaterial;
  public snowPineMat: THREE.MeshStandardMaterial;
  public snowCapMat: THREE.MeshStandardMaterial;
  public greenHillMat: THREE.MeshStandardMaterial;
  public desertSandMat: THREE.MeshStandardMaterial;
  public desertMesaMat: THREE.MeshStandardMaterial;
  public palmLeafMat: THREE.MeshStandardMaterial;
  public sakuraLeafMat: THREE.MeshStandardMaterial;
  public trunkMat: THREE.MeshStandardMaterial;
  public rockMat: THREE.MeshStandardMaterial;
  public snowRockMat: THREE.MeshStandardMaterial;
  public pillarMat: THREE.MeshStandardMaterial;
  public tollRoofMat: THREE.MeshStandardMaterial;
  public signBackMat: THREE.MeshStandardMaterial;
  public speedBreakerMat: THREE.MeshStandardMaterial;
  public jumpRampMat: THREE.MeshStandardMaterial;
  public jumpRampSideMat: THREE.MeshStandardMaterial;
  public finishBannerMat: THREE.MeshBasicMaterial;
  public snowGroundMat: THREE.MeshStandardMaterial;

  public poleGeo: THREE.CylinderGeometry;
  public armGeo: THREE.BoxGeometry;
  public lampHeadGeo: THREE.BoxGeometry;
  public pillarGeo: THREE.BoxGeometry;
  public boxGeo: THREE.BoxGeometry;
  public pineGeo: THREE.ConeGeometry;
  public pineTopGeo: THREE.ConeGeometry;
  public mountainGeo: THREE.ConeGeometry;
  public mountainCapGeo: THREE.ConeGeometry;
  public mesaGeo: THREE.CylinderGeometry;
  public trunkGeo: THREE.CylinderGeometry;
  public palmTrunkGeo: THREE.CylinderGeometry;
  public palmFrondGeo: THREE.ConeGeometry;
  public sakuraGeo: THREE.DodecahedronGeometry;
  public rockGeo: THREE.DodecahedronGeometry;

  private textures: ProceduralTextures;
  private localTextures: THREE.CanvasTexture[] = [];

  constructor(textures: ProceduralTextures, config: HighwayConfig) {
    this.textures = textures;
    const concrete = textures.getConcreteTextures();
    const tunnelTile = textures.getTunnelTileTextures();
    const winTex = textures.getBuildingWindowTextures();

    const sbTex = createHazardStripeTexture('#facc15', '#17191f');
    const rampTex = createHazardStripeTexture('#f97316', '#f8fafc');
    const finishTex = createFinishBannerTexture();
    this.localTextures.push(sbTex, rampTex, finishTex);

    this.concreteMat = new THREE.MeshStandardMaterial({
      map: concrete.map,
      normalMap: concrete.normalMap,
      roughnessMap: concrete.roughnessMap,
      roughness: 0.9,
      metalness: 0.05,
    });

    this.darkSteelMat = new THREE.MeshStandardMaterial({ color: '#2b323d', metalness: 0.72, roughness: 0.42 });

    this.lampGlowMat = new THREE.MeshStandardMaterial({
      color: config.lampColor,
      emissive: config.lampColor,
      emissiveIntensity: 3.4,
      roughness: 0.2,
    });

    this.tunnelLightMat = new THREE.MeshStandardMaterial({
      color: config.id === 'osaka' ? '#ff9d42' : '#d8eeff',
      emissive: config.id === 'osaka' ? '#ff8b2e' : '#b7deff',
      emissiveIntensity: 3.2,
      roughness: 0.2,
    });

    this.tunnelWallMat = new THREE.MeshStandardMaterial({
      map: tunnelTile.map,
      normalMap: tunnelTile.normalMap,
      roughnessMap: tunnelTile.roughnessMap,
      roughness: 0.78,
      metalness: 0.08,
      side: THREE.DoubleSide,
    });

    this.buildingMat = new THREE.MeshStandardMaterial({
      map: winTex.map,
      normalMap: winTex.normalMap,
      roughnessMap: winTex.roughnessMap,
      emissive: '#ffffff',
      emissiveMap: winTex.emissiveMap,
      emissiveIntensity: 1.35,
      roughness: 0.35,
      metalness: 0.55,
    });

    this.desertBuildingMat = new THREE.MeshStandardMaterial({
      map: winTex.map,
      color: '#e8d4b5',
      roughness: 0.52,
      metalness: 0.25,
    });

    this.buildingRoofMat = new THREE.MeshStandardMaterial({ color: '#22262e', roughness: 0.8, metalness: 0.25 });

    this.billboardMats = textures.getBillboardTextures().map(
      (tex) => new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(1.4, 1.4, 1.4) })
    );

    this.bridgeRedMat = new THREE.MeshStandardMaterial({ color: '#c94032', metalness: 0.45, roughness: 0.48 });
    this.pineLeafMat = new THREE.MeshStandardMaterial({ color: '#1d4f32', roughness: 0.92 });
    this.snowPineMat = new THREE.MeshStandardMaterial({ color: '#284a40', roughness: 0.92 });
    this.snowCapMat = new THREE.MeshStandardMaterial({ color: '#f2f7fc', roughness: 0.68, metalness: 0.04 });
    this.snowGroundMat = new THREE.MeshStandardMaterial({ color: '#e6eff7', roughness: 0.82, side: THREE.DoubleSide });
    this.greenHillMat = new THREE.MeshStandardMaterial({ color: '#2d6636', roughness: 0.94, flatShading: true, side: THREE.DoubleSide });
    this.desertSandMat = new THREE.MeshStandardMaterial({ color: '#d4a36e', roughness: 0.96, side: THREE.DoubleSide });
    this.desertMesaMat = new THREE.MeshStandardMaterial({ color: '#a85a3a', roughness: 0.94, flatShading: true });
    this.palmLeafMat = new THREE.MeshStandardMaterial({ color: '#3b7a38', roughness: 0.88 });
    this.sakuraLeafMat = new THREE.MeshStandardMaterial({ color: '#f2b8c9', roughness: 0.82 });
    this.trunkMat = new THREE.MeshStandardMaterial({ color: '#4c382a', roughness: 0.95 });
    this.rockMat = new THREE.MeshStandardMaterial({ color: '#586068', roughness: 0.95, flatShading: true });
    this.snowRockMat = new THREE.MeshStandardMaterial({ color: '#7b8a99', roughness: 0.9, flatShading: true });
    this.pillarMat = new THREE.MeshStandardMaterial({ color: '#565c64', roughness: 0.9, metalness: 0.08 });
    this.tollRoofMat = new THREE.MeshStandardMaterial({ color: '#d8dee6', roughness: 0.42, metalness: 0.4 });
    this.signBackMat = new THREE.MeshStandardMaterial({ color: '#283038', roughness: 0.65, metalness: 0.4 });

    this.speedBreakerMat = new THREE.MeshStandardMaterial({
      map: sbTex,
      roughness: 0.58,
      metalness: 0.12,
      emissive: '#facc15',
      emissiveIntensity: 0.18,
    });
    this.jumpRampMat = new THREE.MeshStandardMaterial({
      map: rampTex,
      roughness: 0.36,
      metalness: 0.35,
      emissive: '#f97316',
      emissiveIntensity: 0.32,
    });
    this.jumpRampSideMat = new THREE.MeshStandardMaterial({ color: '#1f2937', metalness: 0.72, roughness: 0.4 });
    this.finishBannerMat = new THREE.MeshBasicMaterial({ map: finishTex, side: THREE.DoubleSide });

    this.poleGeo = new THREE.CylinderGeometry(0.11, 0.15, 7.6, 8);
    this.armGeo = new THREE.BoxGeometry(2.6, 0.14, 0.18);
    this.lampHeadGeo = new THREE.BoxGeometry(0.9, 0.12, 0.34);
    this.pillarGeo = new THREE.BoxGeometry(2.8, 36, 2.8);
    this.boxGeo = new THREE.BoxGeometry(1, 1, 1);
    this.pineGeo = new THREE.ConeGeometry(2.6, 7.2, 7);
    this.pineTopGeo = new THREE.ConeGeometry(1.75, 4.4, 7);
    this.mountainGeo = new THREE.ConeGeometry(42, 74, 8);
    this.mountainCapGeo = new THREE.ConeGeometry(17.5, 29, 8);
    this.mesaGeo = new THREE.CylinderGeometry(18, 32, 34, 7);
    this.trunkGeo = new THREE.CylinderGeometry(0.28, 0.42, 3.2, 6);
    this.palmTrunkGeo = new THREE.CylinderGeometry(0.22, 0.36, 9.2, 6);
    this.palmFrondGeo = new THREE.ConeGeometry(2.6, 2.2, 6);
    this.sakuraGeo = new THREE.DodecahedronGeometry(2.9, 1);
    this.rockGeo = new THREE.DodecahedronGeometry(1, 0);
  }

  public getSignMaterial(config: HighwayConfig, index: number): THREE.MeshBasicMaterial {
    const tex = this.textures.getHighwaySignTexture(config, index);
    return new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(1.05, 1.05, 1.05) });
  }

  public setWindowGlow(intensity: number, isNight: boolean): void {
    this.buildingMat.emissiveIntensity = intensity * (isNight ? 1.45 : 0.25);
    this.lampGlowMat.emissiveIntensity = isNight ? 3.8 : 0.18;
    for (const bm of this.billboardMats) {
      const m = isNight ? 1.45 : 0.95;
      bm.color.setRGB(m, m, m);
    }
  }

  public dispose(): void {
    this.localTextures.forEach((t) => t.dispose());
    const mats = [
      this.concreteMat, this.darkSteelMat, this.lampGlowMat, this.tunnelLightMat,
      this.tunnelWallMat, this.buildingMat, this.desertBuildingMat, this.buildingRoofMat,
      this.bridgeRedMat, this.pineLeafMat, this.snowPineMat, this.snowCapMat, this.snowGroundMat,
      this.greenHillMat, this.desertSandMat, this.desertMesaMat, this.palmLeafMat,
      this.sakuraLeafMat, this.trunkMat, this.rockMat, this.snowRockMat, this.pillarMat,
      this.tollRoofMat, this.signBackMat, this.speedBreakerMat, this.jumpRampMat,
      this.jumpRampSideMat, this.finishBannerMat, ...this.billboardMats,
    ];
    mats.forEach((m) => m.dispose());
    [
      this.poleGeo, this.armGeo, this.lampHeadGeo, this.pillarGeo, this.boxGeo,
      this.pineGeo, this.pineTopGeo, this.mountainGeo, this.mountainCapGeo,
      this.mesaGeo, this.trunkGeo, this.palmTrunkGeo, this.palmFrondGeo, this.sakuraGeo, this.rockGeo,
    ].forEach((g) => g.dispose());
  }
}

export function populateChunkProps(
  group: THREE.Group,
  chunkIndex: number,
  frames: RoadFrame[],
  config: HighwayConfig,
  palette: BiomeAssetPalette,
  halfWidth: number,
  propDensity: number
): void {
  const mid = frames[Math.floor(frames.length / 2)];
  const inTunnel = mid.inTunnel;
  const onBridge = mid.onBridge;
  const tmpBasis = new THREE.Matrix4();

  const placeAtFrame = (obj: THREE.Object3D, frame: RoadFrame, lateral: number, yOffset: number) => {
    obj.position.copy(frame.position).addScaledVector(frame.right, lateral).addScaledVector(frame.up, yOffset);
    tmpBasis.makeBasis(frame.right, frame.up, frame.tangent.clone().negate());
    obj.quaternion.setFromRotationMatrix(tmpBasis);
  };

  // 1) Support viaduct pillars beneath elevated city/coastal expressways
  if ((config.biome === 'city' || config.biome === 'coastal') && !onBridge) {
    for (const frac of [0.25, 0.75]) {
      const f = frames[Math.floor(frac * (frames.length - 1))];
      const pillar = new THREE.Mesh(palette.pillarGeo, palette.pillarMat);
      pillar.position.copy(f.position);
      pillar.position.y -= 18.8;
      pillar.rotation.y = f.yaw;
      group.add(pillar);
    }
  }

  // 2) Streetlamps along road edges
  if (!inTunnel) {
    const lampCount = config.biome === 'mountain_green' || config.biome === 'snow_alpine' ? 1 : 2;
    for (let li = 0; li < lampCount; li++) {
      const f = frames[Math.min(frames.length - 1, Math.floor(((li + 0.5) / lampCount) * frames.length))];
      const sides = lampCount === 1 ? [chunkIndex % 2 === 0 ? -1 : 1] : [-1, 1];
      for (const side of sides) {
        const lamp = new THREE.Group();
        const pole = new THREE.Mesh(palette.poleGeo, palette.darkSteelMat);
        pole.position.y = 3.8;
        const arm = new THREE.Mesh(palette.armGeo, palette.darkSteelMat);
        arm.position.set(-side * 1.25, 7.55, 0);
        const head = new THREE.Mesh(palette.lampHeadGeo, palette.lampGlowMat);
        head.position.set(-side * 2.25, 7.45, 0);
        lamp.add(pole, arm, head);
        placeAtFrame(lamp, f, side * (halfWidth + 0.45), 0);
        group.add(lamp);
      }
    }
  }

  // 3) Overhead green highway gantry signs (every 4 chunks)
  if (!inTunnel && chunkIndex > 1 && chunkIndex % 4 === 0) {
    const gantry = new THREE.Group();
    const span = halfWidth * 2 + 2.4;
    for (const side of [-1, 1]) {
      const post = new THREE.Mesh(palette.boxGeo, palette.darkSteelMat);
      post.scale.set(0.42, 8.8, 0.42);
      post.position.set(side * (halfWidth + 0.9), 4.4, 0);
      gantry.add(post);
    }
    const truss = new THREE.Mesh(palette.boxGeo, palette.darkSteelMat);
    truss.scale.set(span, 0.52, 0.52);
    truss.position.set(0, 8.2, 0);
    gantry.add(truss);

    const signW = Math.min(11.5, halfWidth * 1.45);
    const signH = signW * 0.25;
    const signGeo = new THREE.BoxGeometry(signW, signH, 0.22);
    const signMat = palette.getSignMaterial(config, Math.abs(chunkIndex));
    const signMesh = new THREE.Mesh(signGeo, [
      palette.signBackMat, palette.signBackMat, palette.signBackMat,
      palette.signBackMat, signMat, palette.signBackMat,
    ]);
    signMesh.position.set(0, 7.9, 0.38);
    gantry.add(signMesh);
    placeAtFrame(gantry, mid, 0, 0);
    group.add(gantry);
  }

  // 4) Iconic Toll Plaza canopy on Shuto
  if (config.id === 'shuto' && !inTunnel && chunkIndex > 2 && chunkIndex % 16 === 0) {
    const toll = new THREE.Group();
    const canopy = new THREE.Mesh(palette.boxGeo, palette.tollRoofMat);
    canopy.scale.set(halfWidth * 2 + 4, 1.3, 8.5);
    canopy.position.set(0, 7.2, 0);
    const neonStrip = new THREE.Mesh(palette.boxGeo, palette.lampGlowMat);
    neonStrip.scale.set(halfWidth * 2 + 3.8, 0.28, 0.28);
    neonStrip.position.set(0, 6.45, 4.3);
    toll.add(canopy, neonStrip);
    for (const side of [-1, 1]) {
      const col = new THREE.Mesh(palette.boxGeo, palette.concreteMat);
      col.scale.set(1.2, 7.2, 2.2);
      col.position.set(side * (halfWidth + 1.2), 3.6, 0);
      toll.add(col);
    }
    placeAtFrame(toll, mid, 0, 0);
    group.add(toll);
  }

  // 5) Biome-specific roadside realistic architecture, mountains, greenery, snow & desert!
  if (config.biome === 'city') {
    const bCount = Math.max(3, Math.round((config.id === 'shuto' ? 7 : 6) * propDensity));
    for (let bi = 0; bi < bCount; bi++) {
      const r1 = hash(chunkIndex * 17.3 + bi * 5.1);
      const r2 = hash(chunkIndex * 29.7 + bi * 9.3);
      const r3 = hash(chunkIndex * 43.1 + bi * 2.9);
      const side = bi % 2 === 0 ? -1 : 1;
      const lateral = side * (halfWidth + 13 + r1 * 30);
      const bw = 11 + r2 * 16;
      const bd = 12 + r3 * 16;
      const bh = 28 + r1 * 80;
      const f = frames[Math.min(frames.length - 1, Math.floor((bi / bCount) * frames.length))];

      const bMesh = new THREE.Mesh(palette.boxGeo, palette.buildingMat);
      bMesh.scale.set(bw, bh, bd);
      bMesh.position.copy(f.position).addScaledVector(f.right, lateral);
      bMesh.position.y = bh * 0.5 - 24;
      bMesh.rotation.y = f.yaw;
      group.add(bMesh);

      // Rooftop penthouse / mechanical tier for realistic skyscraper silhouettes
      const cap = new THREE.Mesh(palette.boxGeo, palette.buildingRoofMat);
      cap.scale.set(bw * 0.58, 3.2 + r3 * 5, bd * 0.58);
      cap.position.copy(bMesh.position);
      cap.position.y = bh - 24 + (3.2 + r3 * 5) * 0.5;
      cap.rotation.y = f.yaw;
      group.add(cap);

      if (bi < 2 && !inTunnel && r3 > 0.32) {
        const bbMat = palette.billboardMats[Math.floor(r2 * palette.billboardMats.length)];
        const bb = new THREE.Mesh(palette.boxGeo, [
          bbMat, bbMat, palette.darkSteelMat, palette.darkSteelMat, palette.darkSteelMat, palette.darkSteelMat,
        ]);
        bb.scale.set(0.55, 5.8, 11.5);
        bb.position.copy(f.position).addScaledVector(f.right, side * (halfWidth + 10.5));
        bb.position.y += 10 + r1 * 12;
        bb.rotation.y = f.yaw;
        group.add(bb);
      }
    }
  } else if (config.biome === 'coastal') {
    if (onBridge && chunkIndex % 4 === 0) {
      const tower = new THREE.Group();
      const towerH = 68;
      for (const side of [-1, 1]) {
        const leg = new THREE.Mesh(palette.boxGeo, palette.bridgeRedMat);
        leg.scale.set(2.4, towerH, 3.6);
        leg.position.set(side * (halfWidth + 2.2), towerH * 0.5 - 12, 0);
        tower.add(leg);
      }
      const crossTop = new THREE.Mesh(palette.boxGeo, palette.bridgeRedMat);
      crossTop.scale.set((halfWidth + 2.2) * 2 + 2.4, 3.0, 2.8);
      crossTop.position.set(0, towerH - 18, 0);
      const crossMid = new THREE.Mesh(palette.boxGeo, palette.bridgeRedMat);
      crossMid.scale.set((halfWidth + 2.2) * 2 + 2.0, 2.2, 2.4);
      crossMid.position.set(0, 22, 0);
      const beacon = new THREE.Mesh(palette.boxGeo, palette.lampGlowMat);
      beacon.scale.set(2.2, 2.2, 2.2);
      beacon.position.set(0, towerH - 11, 0);
      tower.add(crossTop, crossMid, beacon);
      placeAtFrame(tower, mid, 0, 0);
      group.add(tower);
    }

    // Coastal skyline buildings on one side and harbor cranes on the other
    if (!onBridge && chunkIndex % 2 === 0 && propDensity > 0.3) {
      const side = chunkIndex % 4 === 0 ? -1 : 1;
      const r = hash(chunkIndex * 11.7);
      const crane = new THREE.Group();
      const body = new THREE.Mesh(palette.boxGeo, palette.bridgeRedMat);
      body.scale.set(2.5, 28, 2.5);
      body.position.y = 14;
      const boom = new THREE.Mesh(palette.boxGeo, palette.bridgeRedMat);
      boom.scale.set(24, 1.8, 1.8);
      boom.position.set(-side * 8, 26, 0);
      boom.rotation.z = side * 0.14;
      crane.add(body, boom);
      crane.position.copy(mid.position).addScaledVector(mid.right, side * (halfWidth + 32 + r * 24));
      crane.position.y = -4;
      crane.rotation.y = mid.yaw;
      group.add(crane);

      const towerH = 32 + r * 48;
      const tower = new THREE.Mesh(palette.boxGeo, palette.buildingMat);
      tower.scale.set(18, towerH, 20);
      tower.position.copy(mid.position).addScaledVector(mid.right, -side * (halfWidth + 48 + r * 25));
      tower.position.y = towerH * 0.5 - 6;
      tower.rotation.y = mid.yaw;
      group.add(tower);
    }
  } else if (config.biome === 'mountain_green') {
    // Lush green mountains & dense cedar/cherry blossom forest on BOTH sides of highway!
    const treeCount = Math.max(6, Math.round(14 * propDensity));
    for (let ti = 0; ti < treeCount; ti++) {
      const r1 = hash(chunkIndex * 13.7 + ti * 3.1);
      const r2 = hash(chunkIndex * 31.3 + ti * 7.9);
      const side = ti % 2 === 0 ? -1 : 1;
      const f = frames[Math.min(frames.length - 1, Math.floor((ti / treeCount) * frames.length))];
      const dist = halfWidth + 4.2 + r1 * 24;
      const isSakura = config.hasCherryBlossoms && r2 > 0.56;

      const tree = new THREE.Group();
      const trunk = new THREE.Mesh(palette.trunkGeo, palette.trunkMat);
      trunk.position.y = 1.6;
      tree.add(trunk);

      if (isSakura) {
        const crown = new THREE.Mesh(palette.sakuraGeo, palette.sakuraLeafMat);
        crown.position.y = 4.6;
        crown.scale.setScalar(0.85 + r1 * 0.55);
        tree.add(crown);
      } else {
        const pine = new THREE.Mesh(palette.pineGeo, palette.pineLeafMat);
        pine.position.y = 5.4;
        pine.scale.setScalar(0.85 + r1 * 0.65);
        tree.add(pine);
      }

      tree.position.copy(f.position).addScaledVector(f.right, side * dist);
      tree.position.y -= 0.9;
      group.add(tree);
    }

    // Majestic green mountain peaks flanking both sides of the road
    for (const side of [-1, 1]) {
      const r = hash(chunkIndex * 19.3 + side * 7.7);
      const mtn = new THREE.Mesh(palette.mountainGeo, palette.greenHillMat);
      const scaleXZ = 0.85 + r * 0.9;
      const scaleY = 0.65 + r * 1.1;
      mtn.scale.set(scaleXZ, scaleY, scaleXZ * 1.15);
      mtn.position.copy(mid.position).addScaledVector(mid.right, side * (halfWidth + 56 + r * 36));
      mtn.position.y += scaleY * 22 - 22;
      mtn.rotation.y = r * Math.PI;
      group.add(mtn);
    }
  } else if (config.biome === 'snow_alpine') {
    // Snow-capped majestic mountain peaks + frosted pines + rocky snow cliffs!
    const treeCount = Math.max(6, Math.round(13 * propDensity));
    for (let ti = 0; ti < treeCount; ti++) {
      const r1 = hash(chunkIndex * 15.1 + ti * 3.7);
      const side = ti % 2 === 0 ? -1 : 1;
      const f = frames[Math.min(frames.length - 1, Math.floor((ti / treeCount) * frames.length))];
      const dist = halfWidth + 4.4 + r1 * 22;

      const tree = new THREE.Group();
      const trunk = new THREE.Mesh(palette.trunkGeo, palette.trunkMat);
      trunk.position.y = 1.6;
      const lower = new THREE.Mesh(palette.pineGeo, palette.snowPineMat);
      lower.position.y = 5.0;
      const snowTop = new THREE.Mesh(palette.pineTopGeo, palette.snowCapMat);
      snowTop.position.y = 6.9;
      tree.add(trunk, lower, snowTop);
      tree.scale.setScalar(0.85 + r1 * 0.55);

      tree.position.copy(f.position).addScaledVector(f.right, side * dist);
      tree.position.y -= 0.8;
      group.add(tree);
    }

    // Tall snow-capped alpine peaks flanking BOTH sides of the highway!
    for (const side of [-1, 1]) {
      const r = hash(chunkIndex * 23.1 + side * 9.3);
      const peak = new THREE.Group();
      const base = new THREE.Mesh(palette.mountainGeo, palette.snowRockMat);
      const cap = new THREE.Mesh(palette.mountainCapGeo, palette.snowCapMat);
      cap.position.y = 22.8;
      peak.add(base, cap);
      const sXZ = 0.9 + r * 0.85;
      const sY = 0.95 + r * 1.15;
      peak.scale.set(sXZ, sY, sXZ * 1.1);
      peak.position.copy(mid.position).addScaledVector(mid.right, side * (halfWidth + 52 + r * 30));
      peak.position.y += sY * 26 - 24;
      peak.rotation.y = r * Math.PI * 2;
      group.add(peak);
    }
  } else if (config.biome === 'desert') {
    // Hot sunlit desert: realistic multi-frond palm trees, terracotta flat-top canyon mesas, and modern desert city towers!
    const palmCount = Math.max(3, Math.round(7 * propDensity));
    for (let pi = 0; pi < palmCount; pi++) {
      const r = hash(chunkIndex * 11.9 + pi * 6.3);
      const side = pi % 2 === 0 ? -1 : 1;
      const f = frames[Math.min(frames.length - 1, Math.floor((pi / palmCount) * frames.length))];
      const palm = new THREE.Group();
      const trunk = new THREE.Mesh(palette.palmTrunkGeo, palette.trunkMat);
      trunk.position.y = 4.6;
      palm.add(trunk);
      // 6 drooping radial palm fronds for a realistic silhouette
      for (let fi = 0; fi < 6; fi++) {
        const ang = (fi / 6) * Math.PI * 2 + r;
        const frond = new THREE.Mesh(palette.boxGeo, palette.palmLeafMat);
        frond.scale.set(0.65, 0.08, 3.6);
        frond.position.set(Math.sin(ang) * 1.55, 8.95, Math.cos(ang) * 1.55);
        frond.rotation.y = ang;
        frond.rotation.x = 0.42;
        palm.add(frond);
      }
      palm.position.copy(f.position).addScaledVector(f.right, side * (halfWidth + 5.5 + r * 10));
      palm.position.y -= 0.6;
      group.add(palm);
    }

    // Terracotta canyon mesas on sides
    for (const side of [-1, 1]) {
      const r = hash(chunkIndex * 27.7 + side * 4.1);
      if (r > 0.35) {
        const mesa = new THREE.Mesh(palette.mesaGeo, palette.desertMesaMat);
        mesa.scale.set(0.8 + r * 1.3, 0.8 + r * 1.4, 0.9 + r * 1.2);
        mesa.position.copy(mid.position).addScaledVector(mid.right, side * (halfWidth + 48 + r * 35));
        mesa.position.y += 8 * r - 6;
        mesa.rotation.y = r * Math.PI;
        group.add(mesa);
      } else {
        // Desert resort city tower
        const bh = 26 + r * 62;
        const b = new THREE.Mesh(palette.boxGeo, palette.desertBuildingMat);
        b.scale.set(16, bh, 18);
        b.position.copy(mid.position).addScaledVector(mid.right, side * (halfWidth + 28 + r * 18));
        b.position.y = bh * 0.5 - 6;
        b.rotation.y = mid.yaw;
        group.add(b);
      }
    }
  }
}
