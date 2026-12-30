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
  ctx.fillStyle = 'rgba(245, 158, 11, 0.94)';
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
 * Generates realistic multi-octave displaced mountain peak geometry with slope & height vertex colors.
 */
function buildDisplacedMountainGeo(kind: 'green' | 'snow' | 'desert'): THREE.BufferGeometry {
  const geo = new THREE.ConeGeometry(48, 86, 16, 8);
  const pos = geo.getAttribute('position') as THREE.BufferAttribute;
  const colors = new Float32Array(pos.count * 3);
  const col = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);
    const hNorm = (y + 43) / 86; // 0 bottom .. 1 apex
    const ang = Math.atan2(z, x);

    // Organic craggy ridge displacement (never a smooth toy cone!)
    const ridge = Math.sin(ang * 5.0 + y * 0.08) * 0.16 + Math.cos(ang * 3.0 - y * 0.12) * 0.12;
    const micro = (hash(i * 1.37) - 0.5) * 0.10;
    const radScale = (1 + ridge + micro) * (kind === 'desert' ? 1.15 : 1.0);
    x *= radScale;
    z *= radScale;

    if (kind === 'desert' && hNorm > 0.72) {
      // Terracotta flat-topped canyon mesa stratification!
      y = 43 * 0.44 + (hNorm - 0.72) * 6.0;
    } else if (hNorm > 0.82) {
      // Natural rounded rocky ridges instead of needle-sharp cone tips
      const t = (hNorm - 0.82) / 0.18;
      y -= t * 9.5;
      x *= 1 + t * 0.55;
      z *= 1 + t * 0.55;
    }
    pos.setXYZ(i, x, y, z);

    if (kind === 'snow') {
      if (hNorm > 0.58 + ridge * 0.35) col.set('#eef5fc');
      else if (hNorm > 0.35) col.set('#627488');
      else col.set('#3d4c5c');
    } else if (kind === 'desert') {
      // Warm stratified sandstone bands
      const band = Math.sin(hNorm * 22.0) * 0.5 + 0.5;
      col.set('#9e4e31').lerp(new THREE.Color('#c87648'), band);
      if (hNorm > 0.7) col.lerp(new THREE.Color('#d99b6a'), 0.45);
    } else {
      // Lush green valley hills fading to mossy rock higher up
      if (hNorm > 0.74) col.set('#5e6b64');
      else if (hNorm > 0.45) col.set('#2c6638');
      else col.set('#1f4f2b');
    }
    colors[i * 3] = col.r;
    colors[i * 3 + 1] = col.g;
    colors[i * 3 + 2] = col.b;
  }

  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  return geo;
}

/**
 * Shared immutable geometries and materials for zero per-chunk GPU leaks across all 5 biomes.
 */
export class BiomeAssetPalette {
  public concreteMat: THREE.MeshStandardMaterial;
  public darkSteelMat: THREE.MeshStandardMaterial;
  public lampGlowMat: THREE.MeshStandardMaterial;
  public lampPoolMat: THREE.MeshBasicMaterial;
  public tunnelLightMat: THREE.MeshStandardMaterial;
  public tunnelWallMat: THREE.MeshStandardMaterial;
  public buildingMats: THREE.MeshStandardMaterial[];
  public desertBuildingMat: THREE.MeshStandardMaterial;
  public buildingRoofMat: THREE.MeshStandardMaterial;
  public billboardMats: THREE.MeshBasicMaterial[];
  public bridgeRedMat: THREE.MeshStandardMaterial;
  public cableMat: THREE.MeshStandardMaterial;
  public pineLeafMat: THREE.MeshStandardMaterial;
  public snowPineMat: THREE.MeshStandardMaterial;
  public snowCapMat: THREE.MeshStandardMaterial;
  public mountainVertexMat: THREE.MeshStandardMaterial;
  public greenGroundMat: THREE.MeshStandardMaterial;
  public snowGroundMat: THREE.MeshStandardMaterial;
  public desertGroundMat: THREE.MeshStandardMaterial;
  public palmLeafMat: THREE.MeshStandardMaterial;
  public sakuraLeafMat: THREE.MeshStandardMaterial;
  public trunkMat: THREE.MeshStandardMaterial;
  public pillarMat: THREE.MeshStandardMaterial;
  public tollRoofMat: THREE.MeshStandardMaterial;
  public signBackMat: THREE.MeshStandardMaterial;
  public speedBreakerMat: THREE.MeshStandardMaterial;
  public jumpRampMat: THREE.MeshStandardMaterial;
  public jumpRampSideMat: THREE.MeshStandardMaterial;
  public finishBannerMat: THREE.MeshBasicMaterial;
  public chevronMat: THREE.MeshBasicMaterial;
  public whiteSteelMat: THREE.MeshStandardMaterial;
  public speedCamMat: THREE.MeshStandardMaterial;
  public antennaLightMat: THREE.MeshBasicMaterial;
  public neonCyanMat: THREE.MeshBasicMaterial;
  public neonMagentaMat: THREE.MeshBasicMaterial;
  public turbineRotors: THREE.Group[] = [];

  public poleGeo: THREE.CylinderGeometry;
  public armGeo: THREE.BoxGeometry;
  public lampHeadGeo: THREE.BoxGeometry;
  public lampPoolGeo: THREE.PlaneGeometry;
  public pillarGeo: THREE.BoxGeometry;
  public boxGeo: THREE.BoxGeometry;
  public pineGeo: THREE.ConeGeometry;
  public pineTierGeo: THREE.ConeGeometry;
  public pineTopGeo: THREE.ConeGeometry;
  public greenMtnGeo: THREE.BufferGeometry;
  public snowMtnGeo: THREE.BufferGeometry;
  public desertMtnGeo: THREE.BufferGeometry;
  public trunkGeo: THREE.CylinderGeometry;
  public palmTrunkGeo: THREE.CylinderGeometry;
  public sakuraGeo: THREE.DodecahedronGeometry;
  public cableGeo: THREE.CylinderGeometry;

  private textures: ProceduralTextures;
  private localTextures: THREE.CanvasTexture[] = [];

  constructor(textures: ProceduralTextures, config: HighwayConfig) {
    this.textures = textures;
    const concrete = textures.getConcreteTextures();
    const tunnelTile = textures.getTunnelTileTextures();
    const facades = textures.getBuildingFacadeSets();
    const grassTex = textures.getTerrainTextures('grass');
    const snowTex = textures.getTerrainTextures('snow');
    const sandTex = textures.getTerrainTextures('sand');
    const rockTex = textures.getTerrainTextures('rock');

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

    this.lampPoolMat = new THREE.MeshBasicMaterial({
      map: textures.getLightPoolTexture(),
      color: config.lampColor,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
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

    this.buildingMats = facades.map((f, i) => new THREE.MeshStandardMaterial({
      map: f.map,
      normalMap: f.normalMap,
      roughnessMap: f.roughnessMap,
      emissive: '#ffffff',
      emissiveMap: f.emissiveMap,
      emissiveIntensity: 1.35,
      roughness: i === 1 ? 0.22 : 0.38,
      metalness: i === 1 ? 0.72 : 0.48,
    }));

    this.desertBuildingMat = new THREE.MeshStandardMaterial({
      map: facades[2].map,
      color: '#eed8b6',
      roughness: 0.46,
      metalness: 0.32,
    });

    this.buildingRoofMat = new THREE.MeshStandardMaterial({ color: '#1e242c', roughness: 0.8, metalness: 0.3 });
    this.antennaLightMat = new THREE.MeshBasicMaterial({ color: '#ff3b3b' });

    this.billboardMats = textures.getBillboardTextures().map(
      (tex) => new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(1.4, 1.4, 1.4) })
    );

    this.bridgeRedMat = new THREE.MeshStandardMaterial({ color: '#c94032', metalness: 0.48, roughness: 0.42 });
    this.cableMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', metalness: 0.82, roughness: 0.25 });
    this.pineLeafMat = new THREE.MeshStandardMaterial({ color: '#1b4f30', roughness: 0.92 });
    this.snowPineMat = new THREE.MeshStandardMaterial({ color: '#24463c', roughness: 0.92 });
    this.snowCapMat = new THREE.MeshStandardMaterial({ color: '#f2f7fc', roughness: 0.62, metalness: 0.05 });

    this.mountainVertexMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      map: rockTex.map,
      normalMap: rockTex.normalMap,
      normalScale: new THREE.Vector2(0.45, 0.45),
      roughness: 0.96,
      metalness: 0.0,
      envMapIntensity: 0.22,
      flatShading: false,
    });

    this.greenGroundMat = new THREE.MeshStandardMaterial({
      map: grassTex.map,
      normalMap: grassTex.normalMap,
      roughnessMap: grassTex.roughnessMap,
      roughness: 0.95,
      side: THREE.DoubleSide,
    });
    this.snowGroundMat = new THREE.MeshStandardMaterial({
      map: snowTex.map,
      normalMap: snowTex.normalMap,
      roughnessMap: snowTex.roughnessMap,
      roughness: 0.72,
      side: THREE.DoubleSide,
    });
    this.desertGroundMat = new THREE.MeshStandardMaterial({
      map: sandTex.map,
      normalMap: sandTex.normalMap,
      roughnessMap: sandTex.roughnessMap,
      roughness: 0.95,
      side: THREE.DoubleSide,
    });

    this.palmLeafMat = new THREE.MeshStandardMaterial({ color: '#3b7a38', roughness: 0.88 });
    this.sakuraLeafMat = new THREE.MeshStandardMaterial({ color: '#f2b8c9', roughness: 0.82 });
    this.trunkMat = new THREE.MeshStandardMaterial({ color: '#4c382a', roughness: 0.95 });
    this.pillarMat = new THREE.MeshStandardMaterial({ color: '#565c64', roughness: 0.9, metalness: 0.08 });
    this.tollRoofMat = new THREE.MeshStandardMaterial({ color: '#d8dee6', roughness: 0.42, metalness: 0.4 });
    this.signBackMat = new THREE.MeshStandardMaterial({ color: '#283038', roughness: 0.65, metalness: 0.4 });
    this.speedCamMat = new THREE.MeshStandardMaterial({ color: '#e2e8f0', emissive: '#38bdf8', emissiveIntensity: 1.6, metalness: 0.6 });

    this.speedBreakerMat = new THREE.MeshStandardMaterial({
      map: sbTex, roughness: 0.58, metalness: 0.12, emissive: '#facc15', emissiveIntensity: 0.2,
    });
    this.jumpRampMat = new THREE.MeshStandardMaterial({
      map: rampTex, roughness: 0.34, metalness: 0.38, emissive: '#f97316', emissiveIntensity: 0.35,
    });
    this.jumpRampSideMat = new THREE.MeshStandardMaterial({ color: '#1f2937', metalness: 0.72, roughness: 0.4 });
    this.finishBannerMat = new THREE.MeshBasicMaterial({ map: finishTex, side: THREE.DoubleSide });
    this.neonCyanMat = new THREE.MeshBasicMaterial({ color: '#38bdf8', transparent: true, opacity: 0.9 });
    this.neonMagentaMat = new THREE.MeshBasicMaterial({ color: '#f472b6', transparent: true, opacity: 0.88 });
    const chevC = document.createElement('canvas');
    chevC.width = 128; chevC.height = 128;
    const chCtx = chevC.getContext('2d')!;
    chCtx.fillStyle = '#facc15'; chCtx.fillRect(0, 0, 128, 128);
    chCtx.fillStyle = '#111827';
    chCtx.beginPath(); chCtx.moveTo(22, 16); chCtx.lineTo(66, 16); chCtx.lineTo(106, 64); chCtx.lineTo(66, 112); chCtx.lineTo(22, 112); chCtx.lineTo(62, 64); chCtx.closePath(); chCtx.fill();
    const chevTex = new THREE.CanvasTexture(chevC); chevTex.colorSpace = THREE.SRGBColorSpace;
    this.localTextures.push(chevTex);
    this.chevronMat = new THREE.MeshBasicMaterial({ map: chevTex, side: THREE.DoubleSide });
    this.whiteSteelMat = new THREE.MeshStandardMaterial({ color: '#e5ebf2', metalness: 0.35, roughness: 0.38 });

    this.poleGeo = new THREE.CylinderGeometry(0.11, 0.15, 7.6, 8);
    this.armGeo = new THREE.BoxGeometry(2.6, 0.14, 0.18);
    this.lampHeadGeo = new THREE.BoxGeometry(0.9, 0.12, 0.34);
    this.lampPoolGeo = new THREE.PlaneGeometry(11.5, 11.5);
    this.lampPoolGeo.rotateX(-Math.PI / 2);
    this.pillarGeo = new THREE.BoxGeometry(2.8, 36, 2.8);
    this.boxGeo = new THREE.BoxGeometry(1, 1, 1);
    this.pineGeo = new THREE.ConeGeometry(2.8, 5.4, 7);
    this.pineTierGeo = new THREE.ConeGeometry(2.15, 4.4, 7);
    this.pineTopGeo = new THREE.ConeGeometry(1.4, 3.6, 7);
    this.greenMtnGeo = buildDisplacedMountainGeo('green');
    this.snowMtnGeo = buildDisplacedMountainGeo('snow');
    this.desertMtnGeo = buildDisplacedMountainGeo('desert');
    this.trunkGeo = new THREE.CylinderGeometry(0.28, 0.42, 3.2, 6);
    this.palmTrunkGeo = new THREE.CylinderGeometry(0.22, 0.36, 9.2, 6);
    this.sakuraGeo = new THREE.DodecahedronGeometry(2.9, 1);
    this.cableGeo = new THREE.CylinderGeometry(0.08, 0.08, 1, 6);
  }

  public spinTurbines(delta: number): void {
    for (let i = this.turbineRotors.length - 1; i >= 0; i--) {
      const r = this.turbineRotors[i];
      if (!r.parent) {
        this.turbineRotors.splice(i, 1);
        continue;
      }
      r.rotation.z -= delta;
    }
  }

  public getSignMaterial(config: HighwayConfig, index: number): THREE.MeshBasicMaterial {
    const tex = this.textures.getHighwaySignTexture(config, index);
    return new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(1.05, 1.05, 1.05) });
  }

  public setWindowGlow(intensity: number, isNight: boolean): void {
    for (const bm of this.buildingMats) {
      bm.emissiveIntensity = intensity * (isNight ? 1.48 : 0.22);
    }
    this.lampGlowMat.emissiveIntensity = isNight ? 3.8 : 0.18;
    this.lampPoolMat.opacity = isNight ? 0.42 : 0.0;
    for (const bm of this.billboardMats) {
      const m = isNight ? 1.48 : 0.95;
      bm.color.setRGB(m, m, m);
    }
  }

  public dispose(): void {
    this.turbineRotors = [];
    this.localTextures.forEach((t) => t.dispose());
    const mats = [
      this.concreteMat, this.darkSteelMat, this.lampGlowMat, this.lampPoolMat, this.tunnelLightMat,
      this.tunnelWallMat, ...this.buildingMats, this.desertBuildingMat, this.buildingRoofMat,
      this.antennaLightMat, this.bridgeRedMat, this.cableMat, this.pineLeafMat, this.snowPineMat,
      this.snowCapMat, this.mountainVertexMat, this.greenGroundMat, this.snowGroundMat,
      this.desertGroundMat, this.palmLeafMat, this.sakuraLeafMat, this.trunkMat,
      this.pillarMat, this.tollRoofMat, this.signBackMat, this.speedCamMat,
      this.speedBreakerMat, this.jumpRampMat, this.jumpRampSideMat, this.finishBannerMat,
      this.chevronMat, this.whiteSteelMat, ...this.billboardMats,
    ];
    mats.forEach((m) => m.dispose());
    [
      this.poleGeo, this.armGeo, this.lampHeadGeo, this.lampPoolGeo, this.pillarGeo, this.boxGeo,
      this.pineGeo, this.pineTierGeo, this.pineTopGeo, this.greenMtnGeo, this.snowMtnGeo,
      this.desertMtnGeo, this.trunkGeo, this.palmTrunkGeo, this.sakuraGeo, this.cableGeo,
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

  // 2) Streetlamps + glowing night road light pools!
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

        // Glowing pool on asphalt beneath streetlamp (visible at night/sunset)
        const pool = new THREE.Mesh(palette.lampPoolGeo, palette.lampPoolMat);
        placeAtFrame(pool, f, side * (halfWidth - 2.6), 0.045);
        group.add(pool);
      }
    }
  }

  // 3) Overhead green highway gantry signs — realistic open steel lattice truss bridge!
  if (!inTunnel && chunkIndex > 1 && chunkIndex % 4 === 0) {
    const gantry = new THREE.Group();
    const span = halfWidth * 2 + 2.6;
    for (const side of [-1, 1]) {
      const post = new THREE.Mesh(palette.boxGeo, palette.darkSteelMat);
      post.scale.set(0.46, 9.4, 0.46);
      post.position.set(side * (halfWidth + 0.95), 4.7, 0);
      gantry.add(post);
    }
    // Top + bottom steel truss chords + vertical lattice braces
    for (const ty of [7.55, 9.15]) {
      for (const tz of [-0.36, 0.36]) {
        const chord = new THREE.Mesh(palette.boxGeo, palette.darkSteelMat);
        chord.scale.set(span, 0.18, 0.18);
        chord.position.set(0, ty, tz);
        gantry.add(chord);
      }
    }
    const braces = 8;
    for (let bi = 0; bi <= braces; bi++) {
      const bx = -span * 0.48 + (bi / braces) * span * 0.96;
      const strut = new THREE.Mesh(palette.boxGeo, palette.darkSteelMat);
      strut.scale.set(0.12, 1.62, 0.12);
      strut.position.set(bx, 8.35, -0.36);
      gantry.add(strut);
      if (bi < braces) {
        const diag = new THREE.Mesh(palette.boxGeo, palette.darkSteelMat);
        diag.scale.set(0.10, 2.35, 0.10);
        diag.position.set(bx + (span * 0.96) / (braces * 2), 8.35, -0.36);
        diag.rotation.z = bi % 2 === 0 ? 0.68 : -0.68;
        gantry.add(diag);
      }
    }

    const signW = Math.min(12.4, halfWidth * 1.48);
    const signH = signW * 0.3125;
    const signGeo = new THREE.BoxGeometry(signW, signH, 0.22);
    const signMat = palette.getSignMaterial(config, Math.abs(chunkIndex));
    const signMesh = new THREE.Mesh(signGeo, [
      palette.signBackMat, palette.signBackMat, palette.signBackMat,
      palette.signBackMat, signMat, palette.signBackMat,
    ]);
    signMesh.position.set(0, 8.35, 0.48);
    gantry.add(signMesh);
    placeAtFrame(gantry, mid, 0, 0);
    group.add(gantry);
  }

  // 3a) Yellow-Black Curve Chevron Signs on curved highway bends (matches real mountain expressways!)
  if (!inTunnel && Math.abs(mid.curvature) > 0.0018) {
    const outerSide = mid.curvature > 0 ? -1 : 1;
    for (let ci = 0; ci < frames.length; ci += 4) {
      const f = frames[ci];
      const signG = new THREE.Group();
      const post = new THREE.Mesh(palette.boxGeo, palette.darkSteelMat);
      post.scale.set(0.10, 1.8, 0.10);
      post.position.y = 0.9;
      const board = new THREE.Mesh(palette.boxGeo, palette.chevronMat);
      board.scale.set(0.95, 0.95, 0.08);
      board.position.y = 1.9;
      if (outerSide > 0) board.rotation.y = Math.PI;
      signG.add(post, board);
      placeAtFrame(signG, f, outerSide * (halfWidth + 1.05), 0);
      group.add(signG);
    }
  }

  // 3b) Highway Speed Camera Trap Gantry (every 15 chunks — flashes when you speed past!)
  if (!inTunnel && chunkIndex >= 10 && chunkIndex % 15 === 0) {
    const pole = new THREE.Group();
    const post = new THREE.Mesh(palette.boxGeo, palette.darkSteelMat);
    post.scale.set(0.32, 6.2, 0.32);
    post.position.y = 3.1;
    const camBox = new THREE.Mesh(palette.boxGeo, palette.speedCamMat);
    camBox.scale.set(0.95, 0.62, 0.72);
    camBox.position.set(-1.1, 5.9, 0);
    const arm = new THREE.Mesh(palette.boxGeo, palette.darkSteelMat);
    arm.scale.set(1.4, 0.22, 0.22);
    arm.position.set(-0.55, 5.9, 0);
    pole.add(post, arm, camBox);
    placeAtFrame(pole, mid, halfWidth + 0.5, 0);
    group.add(pole);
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

  // 4b) Futuristic neon cyber-arches (high-speed parallax & glowing Shuto vibe!)
  const archStep = config.biome === 'city' ? 6 : 10;
  if (!inTunnel && chunkIndex > 1 && chunkIndex % archStep === 0 && !(config.id === 'shuto' && chunkIndex % 16 === 0)) {
    const arch = new THREE.Group();
    const glowMat = (chunkIndex / archStep) % 2 === 0 ? palette.neonCyanMat : palette.neonMagentaMat;
    const span = halfWidth * 2 + 2.0;
    const archH = 7.4;
    for (const side of [-1, 1]) {
      const leg = new THREE.Mesh(palette.boxGeo, palette.darkSteelMat);
      leg.scale.set(0.36, archH, 0.56);
      leg.position.set(side * (halfWidth + 0.9), archH * 0.5, 0);
      const legGlow = new THREE.Mesh(palette.boxGeo, glowMat);
      legGlow.scale.set(0.10, archH - 0.5, 0.14);
      legGlow.position.set(side * (halfWidth + 0.68), archH * 0.5, 0.24);
      arch.add(leg, legGlow);
    }
    const bar = new THREE.Mesh(palette.boxGeo, palette.darkSteelMat);
    bar.scale.set(span + 0.4, 0.44, 0.62);
    bar.position.set(0, archH, 0);
    const barGlow = new THREE.Mesh(palette.boxGeo, glowMat);
    barGlow.scale.set(span, 0.12, 0.16);
    barGlow.position.set(0, archH - 0.24, 0.26);
    arch.add(bar, barGlow);
    placeAtFrame(arch, mid, 0, 0);
    group.add(arch);
  }

  // 5) Biome-specific realistic scenery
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
      const bh = 28 + r1 * 82;
      const f = frames[Math.min(frames.length - 1, Math.floor((bi / bCount) * frames.length))];
      const mat = palette.buildingMats[Math.floor(r2 * palette.buildingMats.length)];

      const bMesh = new THREE.Mesh(palette.boxGeo, mat);
      bMesh.scale.set(bw, bh, bd);
      bMesh.position.copy(f.position).addScaledVector(f.right, lateral);
      bMesh.position.y = bh * 0.5 - 24;
      bMesh.rotation.y = f.yaw;
      group.add(bMesh);

      // Stepped skyscraper penthouse + antenna + red aviation beacon
      const capH = 3.2 + r3 * 5;
      const cap = new THREE.Mesh(palette.boxGeo, palette.buildingRoofMat);
      cap.scale.set(bw * 0.58, capH, bd * 0.58);
      cap.position.set(bMesh.position.x, bh - 24 + capH * 0.5, bMesh.position.z);
      cap.rotation.y = f.yaw;
      group.add(cap);

      if (bh > 65) {
        const ant = new THREE.Mesh(palette.boxGeo, palette.darkSteelMat);
        ant.scale.set(0.35, 11, 0.35);
        ant.position.set(bMesh.position.x, bh - 24 + capH + 5.5, bMesh.position.z);
        const beacon = new THREE.Mesh(palette.boxGeo, palette.antennaLightMat);
        beacon.scale.set(0.8, 0.8, 0.8);
        beacon.position.set(bMesh.position.x, bh - 24 + capH + 11, bMesh.position.z);
        group.add(ant, beacon);
      }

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
    if (onBridge) {
      // Grand Suspension Bridge Towers + Vertical Hanger Cables!
      if (chunkIndex % 4 === 0) {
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
        const beacon = new THREE.Mesh(palette.boxGeo, palette.antennaLightMat);
        beacon.scale.set(1.8, 1.8, 1.8);
        beacon.position.set(0, towerH - 11, 0);
        tower.add(crossTop, crossMid, beacon);
        placeAtFrame(tower, mid, 0, 0);
        group.add(tower);
      }

      // Vertical suspension cables along bridge deck sides
      const phase = ((chunkIndex % 4) + 4) % 4;
      const sagH = 26 + Math.abs(phase - 2) * 12;
      for (const side of [-1, 1]) {
        const hanger = new THREE.Mesh(palette.cableGeo, palette.cableMat);
        hanger.scale.set(1.2, sagH, 1.2);
        placeAtFrame(hanger, mid, side * (halfWidth + 1.8), sagH * 0.5);
        group.add(hanger);

        const mainCab = new THREE.Mesh(palette.boxGeo, palette.cableMat);
        mainCab.scale.set(0.32, 0.32, 52);
        placeAtFrame(mainCab, mid, side * (halfWidth + 1.8), sagH);
        group.add(mainCab);
      }
    }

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

      const towerH = 34 + r * 52;
      const mat = palette.buildingMats[Math.floor(r * palette.buildingMats.length)];
      const tower = new THREE.Mesh(palette.boxGeo, mat);
      tower.scale.set(18, towerH, 20);
      tower.position.copy(mid.position).addScaledVector(mid.right, -side * (halfWidth + 48 + r * 25));
      tower.position.y = towerH * 0.5 - 6;
      tower.rotation.y = mid.yaw;
      group.add(tower);
    }

    // Tall Coastal Palm Trees along road shoulder
    if (!onBridge && propDensity > 0.25) {
      for (let pi = 0; pi < 5; pi++) {
        const r = hash(chunkIndex * 9.1 + pi * 4.7);
        const side = pi % 2 === 0 ? -1 : 1;
        const f = frames[Math.min(frames.length - 1, Math.floor((pi / 5) * frames.length))];
        const palm = new THREE.Group();
        const trunk = new THREE.Mesh(palette.palmTrunkGeo, palette.trunkMat);
        trunk.position.y = 4.6;
        trunk.rotation.z = side * -0.14;
        palm.add(trunk);
        for (let fi = 0; fi < 6; fi++) {
          const ang = (fi / 6) * Math.PI * 2 + r;
          const frond = new THREE.Mesh(palette.boxGeo, palette.palmLeafMat);
          frond.scale.set(0.65, 0.08, 4.2);
          frond.position.set(side * 0.65 + Math.sin(ang) * 1.85, 8.95, Math.cos(ang) * 1.85);
          frond.rotation.y = ang;
          frond.rotation.x = 0.44;
          palm.add(frond);
        }
        palm.position.copy(f.position).addScaledVector(f.right, side * (halfWidth + 4.8 + r * 5));
        palm.position.y -= 1.0;
        group.add(palm);
      }
    }
  } else if (config.biome === 'mountain_green') {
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
        // Multi-tiered realistic cedar pine tree
        const t1 = new THREE.Mesh(palette.pineGeo, palette.pineLeafMat);
        t1.position.y = 4.2;
        const t2 = new THREE.Mesh(palette.pineTierGeo, palette.pineLeafMat);
        t2.position.y = 6.2;
        const t3 = new THREE.Mesh(palette.pineTopGeo, palette.pineLeafMat);
        t3.position.y = 8.0;
        tree.add(t1, t2, t3);
        tree.scale.setScalar(0.75 + r1 * 0.55);
      }
      tree.position.copy(f.position).addScaledVector(f.right, side * dist);
      tree.position.y -= 0.9;
      group.add(tree);
    }

    for (const side of [-1, 1]) {
      const r = hash(chunkIndex * 19.3 + side * 7.7);
      const mtn = new THREE.Mesh(palette.greenMtnGeo, palette.mountainVertexMat);
      const scaleXZ = 0.85 + r * 0.95;
      const scaleY = 0.72 + r * 1.15;
      mtn.scale.set(scaleXZ, scaleY, scaleXZ * 1.18);
      mtn.position.copy(mid.position).addScaledVector(mid.right, side * (halfWidth + 56 + r * 36));
      mtn.position.y += scaleY * 26 - 24;
      mtn.rotation.y = r * Math.PI * 2;
      group.add(mtn);
    }

    // Spinning Wind Turbines on green valley hills (matches NH 48 reference!)
    if (chunkIndex % 3 === 0 && propDensity > 0.25) {
      const side = chunkIndex % 6 === 0 ? 1 : -1;
      const turb = new THREE.Group();
      const tower = new THREE.Mesh(palette.poleGeo, palette.whiteSteelMat);
      tower.scale.set(5.2, 4.8, 5.2);
      tower.position.y = 18;
      const hub = new THREE.Mesh(palette.boxGeo, palette.whiteSteelMat);
      hub.scale.set(1.6, 1.8, 3.6);
      hub.position.y = 36;
      const rotor = new THREE.Group();
      rotor.position.set(0, 36, 1.8);
      for (let b = 0; b < 3; b++) {
        const blade = new THREE.Mesh(palette.boxGeo, palette.whiteSteelMat);
        blade.scale.set(0.65, 13.5, 0.22);
        const ang = (b / 3) * Math.PI * 2;
        blade.position.set(Math.sin(ang) * 6.5, Math.cos(ang) * 6.5, 0);
        blade.rotation.z = -ang;
        rotor.add(blade);
      }
      turb.add(tower, hub, rotor);
      turb.position.copy(mid.position).addScaledVector(mid.right, side * (halfWidth + 46));
      turb.position.y += 2;
      turb.rotation.y = mid.yaw;
      group.add(turb);
      palette.turbineRotors.push(rotor);
    }
  } else if (config.biome === 'snow_alpine' || config.biome === 'kashmir_snow') {
    const isKashmir = config.biome === 'kashmir_snow';
    const treeCount = Math.max(7, Math.round((isKashmir ? 15 : 13) * propDensity));
    for (let ti = 0; ti < treeCount; ti++) {
      const r1 = hash(chunkIndex * 15.1 + ti * 3.7);
      const side = ti % 2 === 0 ? -1 : 1;
      const f = frames[Math.min(frames.length - 1, Math.floor((ti / treeCount) * frames.length))];
      const dist = halfWidth + (isKashmir ? 6.5 : 4.4) + r1 * 24;

      const tree = new THREE.Group();
      const trunk = new THREE.Mesh(palette.trunkGeo, palette.trunkMat);
      trunk.position.y = 1.6;
      const t1 = new THREE.Mesh(palette.pineGeo, palette.snowPineMat);
      t1.position.y = 4.2;
      const t2 = new THREE.Mesh(palette.pineTierGeo, palette.snowPineMat);
      t2.position.y = 6.2;
      const snowTop = new THREE.Mesh(palette.pineTopGeo, palette.snowCapMat);
      snowTop.position.y = 7.9;
      tree.add(trunk, t1, t2, snowTop);
      tree.scale.setScalar((isKashmir ? 1.05 : 0.8) + r1 * 0.65);
      tree.position.copy(f.position).addScaledVector(f.right, side * dist);
      tree.position.y -= 0.8;
      group.add(tree);
    }

    // Cozy Kashmiri wooden chalets with warm glowing amber windows & thick snow-covered pitched roofs!
    if (isKashmir && chunkIndex % 2 === 0) {
      for (const side of [-1, 1]) {
        if (hash(chunkIndex * 5.7 + side * 3.1) > 0.72) continue;
        const cabin = new THREE.Group();
        const wall = new THREE.Mesh(palette.boxGeo, palette.trunkMat);
        wall.scale.set(6.8, 3.6, 5.2);
        wall.position.y = 1.8;
        const roof = new THREE.Mesh(new THREE.ConeGeometry(5.6, 2.8, 4), palette.snowCapMat);
        roof.rotation.y = Math.PI / 4;
        roof.scale.set(1.12, 1.0, 0.92);
        roof.position.y = 4.9;
        // Glowing warm cozy cabin windows facing the snow road
        const winMat = new THREE.MeshBasicMaterial({ color: '#ffbe55' });
        for (const wx of [-1.6, 1.6]) {
          const win = new THREE.Mesh(palette.boxGeo, winMat);
          win.scale.set(1.05, 1.05, 5.34);
          win.position.set(wx, 1.85, 0);
          cabin.add(win);
        }
        cabin.add(wall, roof);
        cabin.position.copy(mid.position).addScaledVector(mid.right, side * (halfWidth + 11 + hash(chunkIndex + side) * 7));
        cabin.position.y -= 0.3;
        cabin.rotation.y = mid.yaw + (side > 0 ? Math.PI / 2 : -Math.PI / 2);
        group.add(cabin);
      }
    }

    for (const side of [-1, 1]) {
      const r = hash(chunkIndex * 23.1 + side * 9.3);
      const peak = new THREE.Mesh(palette.snowMtnGeo, palette.mountainVertexMat);
      const sXZ = (isKashmir ? 1.1 : 0.92) + r * 0.95;
      const sY = (isKashmir ? 1.2 : 0.95) + r * 1.25;
      peak.scale.set(sXZ, sY, sXZ * 1.12);
      peak.position.copy(mid.position).addScaledVector(mid.right, side * (halfWidth + 52 + r * 30));
      peak.position.y += sY * 29 - 24;
      peak.rotation.y = r * Math.PI * 2;
      group.add(peak);
    }
  } else if (config.biome === 'jungle_dirt') {
    const bushMat = new THREE.MeshStandardMaterial({ color: '#1e5224', roughness: 0.95 });
    const canopyMat = new THREE.MeshStandardMaterial({ color: '#24662c', roughness: 0.90 });
    const rockMat = new THREE.MeshStandardMaterial({ color: '#5c5951', roughness: 0.96 });
    const woodMat = new THREE.MeshStandardMaterial({ color: '#5a3a22', roughness: 0.95 });

    const treeCount = Math.max(10, Math.round(18 * propDensity));
    for (let ti = 0; ti < treeCount; ti++) {
      const r1 = hash(chunkIndex * 19.3 + ti * 4.1);
      const r2 = hash(chunkIndex * 7.9 + ti * 6.7);
      const side = ti % 2 === 0 ? -1 : 1;
      const f = frames[Math.min(frames.length - 1, Math.floor((ti / treeCount) * frames.length))];
      const dist = halfWidth + 4.8 + r1 * 22;

      const tree = new THREE.Group();
      // Thick tropical jungle trunk with wide leafy overhanging crown
      const trunk = new THREE.Mesh(palette.trunkGeo, woodMat);
      trunk.scale.set(1.25 + r2 * 0.6, 2.2 + r1 * 1.4, 1.25 + r2 * 0.6);
      trunk.position.y = (2.2 + r1 * 1.4) * 1.6;
      const crown1 = new THREE.Mesh(palette.sakuraGeo, canopyMat);
      crown1.scale.set(1.9 + r1 * 0.8, 1.15, 1.9 + r2 * 0.8);
      crown1.position.y = 7.4 + r1 * 3.8;
      const crown2 = new THREE.Mesh(palette.sakuraGeo, bushMat);
      crown2.scale.set(1.3, 0.95, 1.3);
      crown2.position.set((r1 - 0.5) * 3.2, 8.8 + r1 * 3.2, (r2 - 0.5) * 3.2);
      tree.add(trunk, crown1, crown2);
      tree.position.copy(f.position).addScaledVector(f.right, side * dist);
      tree.position.y -= 0.7;
      group.add(tree);

      // Thick roadside jungle bush / shrub right beside dirt trail
      const bush = new THREE.Mesh(palette.sakuraGeo, bushMat);
      bush.scale.set(0.8 + r2 * 0.6, 0.55 + r1 * 0.35, 0.9 + r1 * 0.6);
      bush.position.copy(f.position).addScaledVector(f.right, side * (halfWidth + 2.2 + r2 * 2.4));
      bush.position.y += 0.3;
      group.add(bush);
    }

    // Rustic wooden forest trail fence posts & mossy boulders
    for (let i = 0; i < frames.length; i += 3) {
      const f = frames[i];
      for (const side of [-1, 1]) {
        const post = new THREE.Mesh(palette.boxGeo, woodMat);
        post.scale.set(0.22, 1.25, 0.22);
        post.position.copy(f.position).addScaledVector(f.right, side * (halfWidth + 0.85));
        post.position.y += 0.45;
        group.add(post);

        if (hash(chunkIndex * 3.1 + i * 2.3 + side) > 0.62) {
          const rock = new THREE.Mesh(palette.sakuraGeo, rockMat);
          rock.scale.set(0.55, 0.35, 0.65);
          rock.position.copy(f.position).addScaledVector(f.right, side * (halfWidth + 2.4 + hash(i + side) * 3));
          rock.position.y += 0.15;
          group.add(rock);
        }
      }
    }

    // Lush rolling green jungle hills framing the distance
    for (const side of [-1, 1]) {
      const r = hash(chunkIndex * 14.7 + side * 5.5);
      const hill = new THREE.Mesh(palette.greenMtnGeo, palette.mountainVertexMat);
      hill.scale.set(1.25 + r * 0.8, 0.72 + r * 0.55, 1.3 + r * 0.7);
      hill.position.copy(mid.position).addScaledVector(mid.right, side * (halfWidth + 56 + r * 28));
      hill.position.y += 8 * r - 12;
      hill.rotation.y = r * Math.PI * 2;
      group.add(hill);
    }
  } else if (config.biome === 'desert') {
    const palmCount = Math.max(3, Math.round(7 * propDensity));
    for (let pi = 0; pi < palmCount; pi++) {
      const r = hash(chunkIndex * 11.9 + pi * 6.3);
      const side = pi % 2 === 0 ? -1 : 1;
      const f = frames[Math.min(frames.length - 1, Math.floor((pi / palmCount) * frames.length))];
      const palm = new THREE.Group();
      const trunk = new THREE.Mesh(palette.palmTrunkGeo, palette.trunkMat);
      trunk.position.y = 4.6;
      palm.add(trunk);
      for (let fi = 0; fi < 6; fi++) {
        const ang = (fi / 6) * Math.PI * 2 + r;
        const frond = new THREE.Mesh(palette.boxGeo, palette.palmLeafMat);
        frond.scale.set(0.65, 0.08, 3.8);
        frond.position.set(Math.sin(ang) * 1.65, 8.95, Math.cos(ang) * 1.65);
        frond.rotation.y = ang;
        frond.rotation.x = 0.44;
        palm.add(frond);
      }
      palm.position.copy(f.position).addScaledVector(f.right, side * (halfWidth + 5.5 + r * 10));
      palm.position.y -= 0.6;
      group.add(palm);
    }

    for (const side of [-1, 1]) {
      const r = hash(chunkIndex * 27.7 + side * 4.1);
      if (r > 0.32) {
        const mesa = new THREE.Mesh(palette.desertMtnGeo, palette.mountainVertexMat);
        mesa.scale.set(0.85 + r * 1.25, 0.85 + r * 1.2, 0.9 + r * 1.15);
        mesa.position.copy(mid.position).addScaledVector(mid.right, side * (halfWidth + 50 + r * 35));
        mesa.position.y += 14 * r - 12;
        mesa.rotation.y = r * Math.PI * 2;
        group.add(mesa);
      } else {
        const bh = 28 + r * 66;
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
