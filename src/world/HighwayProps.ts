import * as THREE from 'three';
import type { HighwayConfig } from '../types';
import { ProceduralTextures } from '../assets/ProceduralTextures';
import { CHUNK_LENGTH, type RoadFrame } from './SplineRoad';

function hash(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}

/**
 * Shared immutable geometries and materials for zero per-chunk GPU leaks.
 */
export class BiomeAssetPalette {
  public concreteMat: THREE.MeshStandardMaterial;
  public darkSteelMat: THREE.MeshStandardMaterial;
  public lampGlowMat: THREE.MeshStandardMaterial;
  public tunnelLightMat: THREE.MeshStandardMaterial;
  public tunnelWallMat: THREE.MeshStandardMaterial;
  public buildingMat: THREE.MeshStandardMaterial;
  public buildingRoofMat: THREE.MeshStandardMaterial;
  public billboardMats: THREE.MeshBasicMaterial[];
  public bridgeRedMat: THREE.MeshStandardMaterial;
  public pineLeafMat: THREE.MeshStandardMaterial;
  public sakuraLeafMat: THREE.MeshStandardMaterial;
  public trunkMat: THREE.MeshStandardMaterial;
  public rockMat: THREE.MeshStandardMaterial;
  public pillarMat: THREE.MeshStandardMaterial;
  public tollRoofMat: THREE.MeshStandardMaterial;
  public signBackMat: THREE.MeshStandardMaterial;
  public poleGeo: THREE.CylinderGeometry;
  public armGeo: THREE.BoxGeometry;
  public lampHeadGeo: THREE.BoxGeometry;
  public pillarGeo: THREE.BoxGeometry;
  public boxGeo: THREE.BoxGeometry;
  public pineGeo: THREE.ConeGeometry;
  public trunkGeo: THREE.CylinderGeometry;
  public sakuraGeo: THREE.DodecahedronGeometry;
  public rockGeo: THREE.DodecahedronGeometry;
  private textures: ProceduralTextures;

  constructor(textures: ProceduralTextures, config: HighwayConfig) {
    this.textures = textures;
    const concrete = textures.getConcreteTextures();
    const tunnelTile = textures.getTunnelTileTextures();
    const winTex = textures.getBuildingWindowTextures();

    this.concreteMat = new THREE.MeshStandardMaterial({
      map: concrete.map,
      normalMap: concrete.normalMap,
      roughnessMap: concrete.roughnessMap,
      roughness: 0.9,
      metalness: 0.05,
    });

    this.darkSteelMat = new THREE.MeshStandardMaterial({
      color: '#2b323d',
      metalness: 0.72,
      roughness: 0.42,
    });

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

    this.buildingRoofMat = new THREE.MeshStandardMaterial({
      color: '#22262e',
      roughness: 0.8,
      metalness: 0.25,
    });

    this.billboardMats = textures.getBillboardTextures().map(
      (tex) =>
        new THREE.MeshBasicMaterial({
          map: tex,
          color: new THREE.Color(1.4, 1.4, 1.4), // subtle selective bloom pop
        })
    );

    this.bridgeRedMat = new THREE.MeshStandardMaterial({
      color: '#c94032',
      metalness: 0.45,
      roughness: 0.48,
    });

    this.pineLeafMat = new THREE.MeshStandardMaterial({
      color: '#224734',
      roughness: 0.9,
    });

    this.sakuraLeafMat = new THREE.MeshStandardMaterial({
      color: '#f2b8c9',
      roughness: 0.82,
    });

    this.trunkMat = new THREE.MeshStandardMaterial({
      color: '#4c382a',
      roughness: 0.95,
    });

    this.rockMat = new THREE.MeshStandardMaterial({
      color: '#5a5c5e',
      roughness: 0.95,
      flatShading: true,
    });

    this.pillarMat = new THREE.MeshStandardMaterial({
      color: '#565c64',
      roughness: 0.9,
      metalness: 0.08,
    });

    this.tollRoofMat = new THREE.MeshStandardMaterial({
      color: '#d8dee6',
      roughness: 0.42,
      metalness: 0.4,
    });

    this.signBackMat = new THREE.MeshStandardMaterial({
      color: '#283038',
      roughness: 0.65,
      metalness: 0.4,
    });

    this.poleGeo = new THREE.CylinderGeometry(0.11, 0.15, 7.6, 8);
    this.armGeo = new THREE.BoxGeometry(2.6, 0.14, 0.18);
    this.lampHeadGeo = new THREE.BoxGeometry(0.9, 0.12, 0.34);
    this.pillarGeo = new THREE.BoxGeometry(2.8, 36, 2.8);
    this.boxGeo = new THREE.BoxGeometry(1, 1, 1);
    this.pineGeo = new THREE.ConeGeometry(2.4, 7.5, 7);
    this.trunkGeo = new THREE.CylinderGeometry(0.28, 0.42, 3.2, 6);
    this.sakuraGeo = new THREE.DodecahedronGeometry(2.8, 1);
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
    this.concreteMat.dispose();
    this.darkSteelMat.dispose();
    this.lampGlowMat.dispose();
    this.tunnelLightMat.dispose();
    this.tunnelWallMat.dispose();
    this.buildingMat.dispose();
    this.buildingRoofMat.dispose();
    this.billboardMats.forEach((m) => m.dispose());
    this.bridgeRedMat.dispose();
    this.pineLeafMat.dispose();
    this.sakuraLeafMat.dispose();
    this.trunkMat.dispose();
    this.rockMat.dispose();
    this.pillarMat.dispose();
    this.tollRoofMat.dispose();
    this.signBackMat.dispose();
    this.poleGeo.dispose();
    this.armGeo.dispose();
    this.lampHeadGeo.dispose();
    this.pillarGeo.dispose();
    this.boxGeo.dispose();
    this.pineGeo.dispose();
    this.trunkGeo.dispose();
    this.sakuraGeo.dispose();
    this.rockGeo.dispose();
  }
}

/**
 * Populates a single road chunk group with biome-appropriate props, streetlamps, gantries,
 * viaduct pillars, skyscrapers, neon billboards, harbor cranes, pine/sakura trees, or suspension bridge towers.
 */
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

  // 1) Support viaduct pillars beneath elevated expressways
  if (!config.hasMountains && !onBridge && chunkIndex % 1 === 0) {
    for (const frac of [0.25, 0.75]) {
      const f = frames[Math.floor(frac * (frames.length - 1))];
      const pillar = new THREE.Mesh(palette.pillarGeo, palette.pillarMat);
      pillar.position.copy(f.position);
      pillar.position.y -= 18.8;
      pillar.rotation.y = f.yaw;
      group.add(pillar);
    }
  }

  // 2) Streetlamps along road edges (skipped inside tunnels)
  if (!inTunnel) {
    const lampCount = config.id === 'hakone' ? 1 : 2;
    for (let li = 0; li < lampCount; li++) {
      const f = frames[Math.min(frames.length - 1, Math.floor(((li + 0.5) / lampCount) * frames.length))];
      const sides = config.id === 'hakone' ? [li % 2 === 0 ? -1 : 1] : [-1, 1];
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

  // 3) Overhead Japanese green highway gantry signs (every 4 chunks)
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

    // Main green sign board
    const signW = Math.min(11.5, halfWidth * 1.45);
    const signH = signW * 0.25;
    const signGeo = new THREE.BoxGeometry(signW, signH, 0.22);
    const signMat = palette.getSignMaterial(config, Math.abs(chunkIndex));
    const signMesh = new THREE.Mesh(signGeo, [
      palette.signBackMat,
      palette.signBackMat,
      palette.signBackMat,
      palette.signBackMat,
      signMat,
      palette.signBackMat,
    ]);
    signMesh.position.set(0, 7.9, 0.38);
    gantry.add(signMesh);
    placeAtFrame(gantry, mid, 0, 0);
    group.add(gantry);
  }

  // 4) Iconic Toll Plaza canopy on Shuto C1 (every 16 chunks)
  if (config.id === 'shuto' && !inTunnel && chunkIndex > 2 && chunkIndex % 16 === 0) {
    const toll = new THREE.Group();
    const canopy = new THREE.Mesh(palette.boxGeo, palette.tollRoofMat);
    canopy.scale.set(halfWidth * 2 + 4, 1.3, 8.5);
    canopy.position.set(0, 7.2, 0);
    toll.add(canopy);
    const neonStrip = new THREE.Mesh(palette.boxGeo, palette.lampGlowMat);
    neonStrip.scale.set(halfWidth * 2 + 3.8, 0.28, 0.28);
    neonStrip.position.set(0, 6.45, 4.3);
    toll.add(neonStrip);
    for (const side of [-1, 1]) {
      const col = new THREE.Mesh(palette.boxGeo, palette.concreteMat);
      col.scale.set(1.2, 7.2, 2.2);
      col.position.set(side * (halfWidth + 1.2), 3.6, 0);
      toll.add(col);
    }
    placeAtFrame(toll, mid, 0, 0);
    group.add(toll);
  }

  // 5) Biome-specific scenery!
  if (config.id === 'shuto' || config.id === 'osaka') {
    // Dense Tokyo / Osaka skyline skyscrapers flanking the viaduct
    const bCount = Math.max(2, Math.round((config.id === 'shuto' ? 6 : 5) * propDensity));
    for (let bi = 0; bi < bCount; bi++) {
      const r1 = hash(chunkIndex * 17.3 + bi * 5.1);
      const r2 = hash(chunkIndex * 29.7 + bi * 9.3);
      const r3 = hash(chunkIndex * 43.1 + bi * 2.9);
      const side = bi % 2 === 0 ? -1 : 1;
      const lateral = side * (halfWidth + 14 + r1 * 28);
      const bw = 11 + r2 * 14;
      const bd = 12 + r3 * 16;
      const bh = 28 + r1 * 72;
      const f = frames[Math.min(frames.length - 1, Math.floor((bi / bCount) * frames.length))];

      const bMesh = new THREE.Mesh(palette.boxGeo, palette.buildingMat);
      bMesh.scale.set(bw, bh, bd);
      bMesh.position.copy(f.position).addScaledVector(f.right, lateral);
      bMesh.position.y = bh * 0.5 - 24;
      bMesh.rotation.y = f.yaw;
      group.add(bMesh);

      // Rooftop aviation light or neon billboard on closer towers
      if (bi < 2 && !inTunnel && r3 > 0.35) {
        const bbMat = palette.billboardMats[Math.floor(r2 * palette.billboardMats.length)];
        const bb = new THREE.Mesh(palette.boxGeo, [
          bbMat,
          bbMat,
          palette.darkSteelMat,
          palette.darkSteelMat,
          palette.darkSteelMat,
          palette.darkSteelMat,
        ]);
        bb.scale.set(0.55, 5.8, 11.5);
        bb.position.copy(f.position).addScaledVector(f.right, side * (halfWidth + 10.5));
        bb.position.y += 10 + r1 * 12;
        bb.rotation.y = f.yaw;
        group.add(bb);
      }
    }
  } else if (config.id === 'wangan') {
    // Grand Illuminated Suspension Bridge Towers & Cables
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

    // Coastal harbor cranes & industrial skyline far to the sides
    if (!onBridge && chunkIndex % 2 === 0 && propDensity > 0.4) {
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
    }
  } else if (config.id === 'hakone') {
    // Mountain cliffs, rock outcrops, Japanese pine & cherry blossom (sakura) trees
    const treeCount = Math.max(4, Math.round(12 * propDensity));
    for (let ti = 0; ti < treeCount; ti++) {
      const r1 = hash(chunkIndex * 13.7 + ti * 3.1);
      const r2 = hash(chunkIndex * 31.3 + ti * 7.9);
      const side = ti % 2 === 0 ? -1 : 1;
      const f = frames[Math.min(frames.length - 1, Math.floor((ti / treeCount) * frames.length))];
      const dist = halfWidth + 4.5 + r1 * 22;
      const isSakura = config.hasCherryBlossoms && r2 > 0.62;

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
        pine.scale.setScalar(0.75 + r1 * 0.6);
        tree.add(pine);
      }

      tree.position.copy(f.position).addScaledVector(f.right, side * dist);
      tree.position.y -= 1.2 + (side === -1 ? r2 * 2.5 : -r2 * 1.2);
      group.add(tree);
    }

    // Rock cliff wall on one side of the touge pass
    const cliffSide = Math.sin(chunkIndex * 0.35) > 0 ? 1 : -1;
    const rock = new THREE.Mesh(palette.rockGeo, palette.rockMat);
    rock.scale.set(14, 18, CHUNK_LENGTH * 0.62);
    rock.position.copy(mid.position).addScaledVector(mid.right, cliffSide * (halfWidth + 16));
    rock.position.y += 4;
    rock.rotation.y = mid.yaw;
    group.add(rock);
  }
}
