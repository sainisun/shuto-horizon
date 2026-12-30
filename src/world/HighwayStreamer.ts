import * as THREE from 'three';
import type { HighwayConfig } from '../types';
import { ProceduralTextures } from '../assets/ProceduralTextures';
import { BiomeAssetPalette, populateChunkProps } from './HighwayProps';
import { CHUNK_LENGTH, SplineRoad, type RoadFrame, type RoadRamp } from './SplineRoad';

interface ChunkEntry {
  chunkIndex: number;
  group: THREE.Group;
  disposables: THREE.BufferGeometry[];
}

/**
 * Seamless infinite highway chunk streamer.
 * Builds curved/banked road deck, flanking biome ground/snow/desert/green valley shoulders,
 * 3D raised speed breakers & jump ramps, arched tunnels, and race finish line gantry.
 */
export class HighwayStreamer {
  public readonly root = new THREE.Group();
  public readonly spline: SplineRoad;
  public readonly config: HighwayConfig;
  public readonly palette: BiomeAssetPalette;

  private chunks = new Map<number, ChunkEntry>();
  private roadMat: THREE.MeshStandardMaterial;
  private barrierMat: THREE.MeshStandardMaterial;
  private guardrailMat: THREE.MeshStandardMaterial;
  private waterMesh: THREE.Mesh | null = null;
  private finishArch: THREE.Group | null = null;
  private helicopter: THREE.Group | null = null;
  private heliMainRotor: THREE.Mesh | null = null;
  private heliTailRotor: THREE.Mesh | null = null;
  private heliTime = 0;
  private textures: ProceduralTextures;
  private propDensity: number;
  private currentIsWet = false;

  constructor(
    config: HighwayConfig,
    textures: ProceduralTextures,
    isWet: boolean,
    propDensity: number,
    rampDensityScale = 1.0
  ) {
    this.config = config;
    this.textures = textures;
    this.propDensity = propDensity;
    this.currentIsWet = isWet;
    this.spline = new SplineRoad(config, 42, rampDensityScale);
    this.palette = new BiomeAssetPalette(textures, config);

    const isKashmir = config.biome === 'kashmir_snow';
    const isJungle = config.biome === 'jungle_dirt';
    const roadTex = isKashmir
      ? textures.getSnowRoadTextures(config.lanes)
      : isJungle
        ? textures.getDirtRoadTextures(config.lanes)
        : textures.getRoadTextures(config.lanes, isWet);
    this.roadMat = new THREE.MeshStandardMaterial({
      map: roadTex.map,
      normalMap: roadTex.normalMap,
      roughnessMap: roadTex.roughnessMap,
      emissive: '#ffffff',
      emissiveMap: roadTex.emissiveMap,
      emissiveIntensity: isKashmir || isJungle ? 0.04 : 0.9,
      roughness: isJungle ? 0.94 : isKashmir ? 0.56 : isWet ? 0.16 : 0.72,
      metalness: isJungle ? 0.02 : isKashmir ? 0.12 : isWet ? 0.56 : 0.10,
      side: THREE.DoubleSide,
    });

    const concrete = textures.getConcreteTextures();
    this.barrierMat = new THREE.MeshStandardMaterial({
      map: concrete.map,
      normalMap: concrete.normalMap,
      roughnessMap: concrete.roughnessMap,
      roughness: 0.85,
      metalness: 0.06,
      side: THREE.DoubleSide,
    });

    const railTex = textures.getGuardrailTextures();
    this.guardrailMat = new THREE.MeshStandardMaterial({
      map: railTex.map,
      normalMap: railTex.normalMap,
      roughnessMap: railTex.roughnessMap,
      roughness: 0.30,
      metalness: 0.84,
      side: THREE.DoubleSide,
    });

    if (config.hasWater) {
      const waterGeo = new THREE.PlaneGeometry(1800, 1800, 1, 1);
      waterGeo.rotateX(-Math.PI / 2);
      const waterMat = new THREE.MeshStandardMaterial({
        color: config.biome === 'mountain_green' ? '#1c657d' : '#0e2842',
        roughness: 0.12,
        metalness: 0.88,
      });
      this.waterMesh = new THREE.Mesh(waterGeo, waterMat);
      this.waterMesh.position.y = config.biome === 'mountain_green' ? -18 : -4;
      this.root.add(this.waterMesh);
    }

    // Ambient flying helicopter for scenic coastal/mountain/desert realism!
    if (config.biome !== 'city') {
      const h = new THREE.Group();
      const bodyMat = new THREE.MeshStandardMaterial({ color: '#1e293b', metalness: 0.65, roughness: 0.32 });
      const fus = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.35, 3.8), bodyMat);
      const nose = new THREE.Mesh(new THREE.SphereGeometry(0.75, 8, 8), this.palette.darkSteelMat);
      nose.scale.set(0.95, 0.82, 1.35);
      nose.position.set(0, -0.05, -2.0);
      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.42, 4.4), bodyMat);
      tail.position.set(0, 0.2, 3.8);
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.25, 0.7), bodyMat);
      fin.position.set(0, 0.65, 5.8);
      const rotorMat = new THREE.MeshBasicMaterial({ color: '#0f172a', transparent: true, opacity: 0.7 });
      this.heliMainRotor = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.08, 0.28), rotorMat);
      this.heliMainRotor.position.set(0, 1.05, -0.2);
      this.heliTailRotor = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.4, 0.2), rotorMat);
      this.heliTailRotor.position.set(0.22, 0.65, 5.9);
      h.add(fus, nose, tail, fin, this.heliMainRotor, this.heliTailRotor);
      h.scale.setScalar(1.35);
      this.helicopter = h;
      this.root.add(h);
    }
  }

  public setFinishLine(finishS: number | null): void {
    if (this.finishArch) {
      this.root.remove(this.finishArch);
      this.finishArch = null;
    }
    if (finishS === null) return;

    const g = new THREE.Group();
    const halfW = this.spline.halfRoadWidth;
    const span = halfW * 2 + 2.4;

    for (const side of [-1, 1]) {
      const post = new THREE.Mesh(this.palette.boxGeo, this.palette.darkSteelMat);
      post.scale.set(0.75, 11.5, 0.75);
      post.position.set(side * (halfW + 0.85), 5.75, 0);
      g.add(post);

      const beacon = new THREE.Mesh(this.palette.boxGeo, this.palette.lampGlowMat);
      beacon.scale.set(1.2, 1.2, 1.2);
      beacon.position.set(side * (halfW + 0.85), 11.8, 0);
      g.add(beacon);
    }

    const banner = new THREE.Mesh(this.palette.boxGeo, this.palette.finishBannerMat);
    banner.scale.set(span, 2.8, 0.45);
    banner.position.set(0, 9.6, 0);
    g.add(banner);

    // Checkered road paint strip right underneath finish arch!
    const strip = new THREE.Mesh(new THREE.PlaneGeometry(halfW * 2, 3.2), this.palette.finishBannerMat);
    strip.rotation.x = -Math.PI / 2;
    strip.position.set(0, 0.04, 0);
    g.add(strip);

    const f: RoadFrame = {
      s: finishS,
      position: new THREE.Vector3(),
      tangent: new THREE.Vector3(),
      right: new THREE.Vector3(),
      up: new THREE.Vector3(),
      curvature: 0,
      bank: 0,
      yaw: 0,
      inTunnel: false,
      onBridge: false,
    };
    this.spline.sampleAt(finishS, f);
    g.position.copy(f.position);
    const basis = new THREE.Matrix4().makeBasis(f.right, f.up, f.tangent.clone().negate());
    g.quaternion.setFromRotationMatrix(basis);

    this.finishArch = g;
    this.root.add(g);
  }

  public setWetness(isWet: boolean, isNight: boolean, windowGlow: number): void {
    this.palette.setWindowGlow(windowGlow, isNight);
    if (this.config.biome === 'kashmir_snow' || this.config.biome === 'jungle_dirt') {
      this.roadMat.emissiveIntensity = isNight ? 0.20 : 0.04;
      return;
    }
    this.roadMat.emissiveIntensity = isNight ? 1.25 : 0.14;

    if (this.currentIsWet === isWet) return;
    this.currentIsWet = isWet;
    const roadTex = this.textures.getRoadTextures(this.config.lanes, isWet);
    this.roadMat.map = roadTex.map;
    this.roadMat.normalMap = roadTex.normalMap;
    this.roadMat.roughnessMap = roadTex.roughnessMap;
    this.roadMat.emissiveMap = roadTex.emissiveMap ?? null;
    this.roadMat.roughness = isWet ? 0.16 : 0.72;
    this.roadMat.metalness = isWet ? 0.56 : 0.10;
    this.roadMat.needsUpdate = true;
  }

  public update(
    playerS: number,
    playerPos: THREE.Vector3,
    aheadChunks: number,
    behindChunks: number,
    facingSign: 1 | -1 = 1
  ): void {
    const centerChunk = Math.floor(playerS / CHUNK_LENGTH);
    const minChunk = facingSign === 1 ? centerChunk - behindChunks : centerChunk - aheadChunks;
    const maxChunk = facingSign === 1 ? centerChunk + aheadChunks : centerChunk + behindChunks;

    for (const [idx, entry] of this.chunks.entries()) {
      if (idx < minChunk || idx > maxChunk) {
        this.root.remove(entry.group);
        for (const geo of entry.disposables) geo.dispose();
        this.chunks.delete(idx);
      }
    }
    this.spline.pruneBefore(minChunk, maxChunk);

    for (let idx = minChunk; idx <= maxChunk; idx++) {
      if (!this.chunks.has(idx)) {
        const entry = this.buildChunk(idx);
        this.chunks.set(idx, entry);
        this.root.add(entry.group);
      }
    }

    if (this.waterMesh) {
      this.waterMesh.position.x = playerPos.x;
      this.waterMesh.position.z = playerPos.z - 220 * facingSign;
    }

    this.heliTime += 0.016;
    if (this.helicopter && this.heliMainRotor && this.heliTailRotor) {
      const sway = Math.sin(this.heliTime * 0.28) * 34;
      this.helicopter.position.set(
        playerPos.x + sway + 16,
        playerPos.y + 38 + Math.sin(this.heliTime * 0.7) * 3.5,
        playerPos.z - 145
      );
      this.helicopter.rotation.z = -Math.cos(this.heliTime * 0.28) * 0.16;
      this.heliMainRotor.rotation.y += 0.55;
      this.heliTailRotor.rotation.x += 0.85;
    }

    this.palette.spinTurbines(0.025);
  }

  private buildChunk(chunkIndex: number): ChunkEntry {
    const group = new THREE.Group();
    const disposables: THREE.BufferGeometry[] = [];
    const frames = this.spline.ensureChunk(chunkIndex);
    const halfW = this.spline.halfRoadWidth;
    const inTunnel = frames[0].inTunnel;

    // 1) Road Deck Ribbon
    const roadGeo = this.buildRibbonGeometry(frames, -halfW, halfW, 0, 0, CHUNK_LENGTH / 14);
    disposables.push(roadGeo);
    const roadMesh = new THREE.Mesh(roadGeo, this.roadMat);
    roadMesh.receiveShadow = true;
    group.add(roadMesh);

    // 2) Underside viaduct slab OR wide biome valley terrain (snow / grass / desert sand!)
    if (this.config.biome === 'city' || this.config.biome === 'coastal') {
      const slabGeo = this.buildRibbonGeometry(frames, -halfW - 0.8, halfW + 0.8, -1.2, -1.2, 1);
      disposables.push(slabGeo);
      const slabMesh = new THREE.Mesh(slabGeo, this.palette.concreteMat);
      group.add(slabMesh);
    } else {
      const groundMat =
        this.config.biome === 'snow_alpine' || this.config.biome === 'kashmir_snow'
          ? this.palette.snowGroundMat
          : this.config.biome === 'desert'
            ? this.palette.desertGroundMat
            : this.palette.greenGroundMat;
      for (const side of [-1, 1]) {
        const innerX = side * halfW;
        const outerX = side * (halfW + 135);
        const yOuter = this.config.biome === 'desert' ? -2.0 : 4.5;
        const terrainGeo = this.buildRibbonGeometry(
          frames,
          Math.min(innerX, outerX),
          Math.max(innerX, outerX),
          side < 0 ? yOuter : -0.45,
          side < 0 ? -0.45 : yOuter,
          2
        );
        disposables.push(terrainGeo);
        const terrainMesh = new THREE.Mesh(terrainGeo, groundMat);
        terrainMesh.receiveShadow = true;
        group.add(terrainMesh);
      }
    }

    // 3) Side concrete barriers / metal guardrails / earthy dirt bank on jungle trail
    const isDirt = this.config.biome === 'jungle_dirt';
    const wallMat = isDirt
      ? this.palette.trunkMat
      : this.config.biome === 'mountain_green' || this.config.biome === 'snow_alpine' || this.config.biome === 'kashmir_snow'
        ? this.guardrailMat
        : this.barrierMat;
    const wallH = isDirt ? 0.55 : this.config.id === 'osaka' ? 1.55 : 1.18;
    for (const side of [-1, 1]) {
      const innerX = side * halfW;
      const wallGeo = this.buildVerticalWallGeometry(frames, innerX, 0, wallH, side);
      disposables.push(wallGeo);
      const wallMesh = new THREE.Mesh(wallGeo, wallMat);
      wallMesh.castShadow = true;
      wallMesh.receiveShadow = true;
      group.add(wallMesh);
    }

    // 4) Snow banks along shoulder edges on alpine snow pass!
    if (this.config.hasSnow && !inTunnel) {
      for (const side of [-1, 1]) {
        const bankGeo = this.buildRibbonGeometry(
          frames,
          side * (halfW - 0.5) - 0.45,
          side * (halfW - 0.5) + 0.45,
          0.08,
          0.24,
          2
        );
        disposables.push(bankGeo);
        group.add(new THREE.Mesh(bankGeo, this.palette.snowCapMat));
      }
    }

    // 5) 3D Raised Speed Breakers & Highway Jump Ramps!
    const ramps = this.spline.getRampsForChunk(chunkIndex);
    for (const r of ramps) {
      this.buildRampMesh(group, disposables, r);
    }

    // 6) Tunnel arched shell + ceiling lights
    if (inTunnel) {
      const archGeo = this.buildTunnelArchGeometry(frames, halfW + 0.4, 7.6);
      disposables.push(archGeo);
      group.add(new THREE.Mesh(archGeo, this.palette.tunnelWallMat));

      const stripGeo = this.buildRibbonGeometry(frames, -0.75, 0.75, 7.32, 7.32, 1);
      disposables.push(stripGeo);
      group.add(new THREE.Mesh(stripGeo, this.palette.tunnelLightMat));

      for (const side of [-1, 1]) {
        const sideStrip = this.buildRibbonGeometry(
          frames,
          side * (halfW - 0.6) - 0.25,
          side * (halfW - 0.6) + 0.25,
          5.4,
          5.4,
          1
        );
        disposables.push(sideStrip);
        group.add(new THREE.Mesh(sideStrip, this.palette.tunnelLightMat));
      }
    }

    // 7) Biome props, mountains, skyscrapers, trees, cranes, signs
    populateChunkProps(group, chunkIndex, frames, this.config, this.palette, halfW, this.propDensity);

    return { chunkIndex, group, disposables };
  }

  private buildRampMesh(group: THREE.Group, disposables: THREE.BufferGeometry[], r: RoadRamp): void {
    const segs = 10;
    const positions: number[] = [];
    const uvs: number[] = [];
    const indices: number[] = [];
    const frame: RoadFrame = {
      s: 0, position: new THREE.Vector3(), tangent: new THREE.Vector3(),
      right: new THREE.Vector3(), up: new THREE.Vector3(), curvature: 0, bank: 0, yaw: 0,
      inTunnel: false, onBridge: false,
    };
    const pL = new THREE.Vector3();
    const pR = new THREE.Vector3();

    for (let i = 0; i <= segs; i++) {
      const u = i / segs;
      const s = r.sStart + u * r.length;
      const h = r.kind === 'jump_ramp' ? r.height * Math.pow(u, 1.35) : r.height * Math.sin(u * Math.PI);
      this.spline.sampleAt(s, frame);

      pL.copy(frame.position)
        .addScaledVector(frame.right, r.lateralCenter - r.halfWidth)
        .addScaledVector(frame.up, h + 0.04);
      pR.copy(frame.position)
        .addScaledVector(frame.right, r.lateralCenter + r.halfWidth)
        .addScaledVector(frame.up, h + 0.04);

      positions.push(pL.x, pL.y, pL.z, pR.x, pR.y, pR.z);
      uvs.push(0, u * 2, 1, u * 2);

      if (i < segs) {
        const a = i * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        indices.push(a, b, c, b, d, c);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    disposables.push(geo);

    const mesh = new THREE.Mesh(geo, r.kind === 'jump_ramp' ? this.palette.jumpRampMat : this.palette.speedBreakerMat);
    mesh.receiveShadow = true;
    group.add(mesh);

    // Side drop wall skirt on jump ramps so they look solid from every camera angle!
    if (r.kind === 'jump_ramp') {
      const endFrame: RoadFrame = {
        s: r.sStart + r.length, position: new THREE.Vector3(), tangent: new THREE.Vector3(),
        right: new THREE.Vector3(), up: new THREE.Vector3(), curvature: 0, bank: 0, yaw: 0,
        inTunnel: false, onBridge: false,
      };
      this.spline.sampleAt(r.sStart + r.length, endFrame);
      const backGeo = new THREE.BoxGeometry(r.halfWidth * 2, r.height, 0.25);
      disposables.push(backGeo);
      const backMesh = new THREE.Mesh(backGeo, this.palette.jumpRampSideMat);
      backMesh.position
        .copy(endFrame.position)
        .addScaledVector(endFrame.right, r.lateralCenter)
        .addScaledVector(endFrame.up, r.height * 0.5);
      const basis = new THREE.Matrix4().makeBasis(endFrame.right, endFrame.up, endFrame.tangent.clone().negate());
      backMesh.quaternion.setFromRotationMatrix(basis);
      group.add(backMesh);
    }
  }

  private buildRibbonGeometry(
    frames: RoadFrame[],
    xLeft: number,
    xRight: number,
    yLeft: number,
    yRight: number,
    vRepeat: number
  ): THREE.BufferGeometry {
    const n = frames.length;
    const positions = new Float32Array(n * 2 * 3);
    const uvs = new Float32Array(n * 2 * 2);
    const indices: number[] = [];
    const tmp = new THREE.Vector3();

    for (let i = 0; i < n; i++) {
      const f = frames[i];
      const v = (i / (n - 1)) * vRepeat;

      tmp.copy(f.position).addScaledVector(f.right, xLeft).addScaledVector(f.up, yLeft);
      positions[i * 6] = tmp.x;
      positions[i * 6 + 1] = tmp.y;
      positions[i * 6 + 2] = tmp.z;

      tmp.copy(f.position).addScaledVector(f.right, xRight).addScaledVector(f.up, yRight);
      positions[i * 6 + 3] = tmp.x;
      positions[i * 6 + 4] = tmp.y;
      positions[i * 6 + 5] = tmp.z;

      uvs[i * 4] = 0;
      uvs[i * 4 + 1] = v;
      uvs[i * 4 + 2] = 1;
      uvs[i * 4 + 3] = v;

      if (i < n - 1) {
        const a = i * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        indices.push(a, b, c, b, d, c);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  private buildVerticalWallGeometry(
    frames: RoadFrame[],
    xOffset: number,
    yBottom: number,
    yTop: number,
    side: number
  ): THREE.BufferGeometry {
    const n = frames.length;
    const thickness = 0.55;
    const outerX = xOffset + side * thickness;
    const positions = new Float32Array(n * 4 * 3);
    const uvs = new Float32Array(n * 4 * 2);
    const indices: number[] = [];
    const tmp = new THREE.Vector3();

    for (let i = 0; i < n; i++) {
      const f = frames[i];
      const u = (i / (n - 1)) * 4;
      const pts: [number, number, number][] = [
        [xOffset, yBottom, 0],
        [xOffset, yTop, 0.5],
        [outerX, yTop, 0.75],
        [outerX, yBottom, 1.0],
      ];

      for (let j = 0; j < 4; j++) {
        tmp.copy(f.position).addScaledVector(f.right, pts[j][0]).addScaledVector(f.up, pts[j][1]);
        const vi = (i * 4 + j) * 3;
        positions[vi] = tmp.x;
        positions[vi + 1] = tmp.y;
        positions[vi + 2] = tmp.z;
        const ui = (i * 4 + j) * 2;
        uvs[ui] = u;
        uvs[ui + 1] = pts[j][2];
      }

      if (i < n - 1) {
        const base = i * 4;
        const next = (i + 1) * 4;
        for (let j = 0; j < 3; j++) {
          indices.push(base + j, base + j + 1, next + j);
          indices.push(base + j + 1, next + j + 1, next + j);
        }
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  private buildTunnelArchGeometry(frames: RoadFrame[], radiusX: number, radiusY: number): THREE.BufferGeometry {
    const n = frames.length;
    const segs = 12;
    const positions = new Float32Array(n * (segs + 1) * 3);
    const uvs = new Float32Array(n * (segs + 1) * 2);
    const indices: number[] = [];
    const tmp = new THREE.Vector3();

    for (let i = 0; i < n; i++) {
      const f = frames[i];
      const v = (i / (n - 1)) * 4;
      for (let j = 0; j <= segs; j++) {
        const theta = (j / segs) * Math.PI;
        const x = Math.cos(theta) * radiusX;
        const y = Math.sin(theta) * radiusY;
        tmp.copy(f.position).addScaledVector(f.right, x).addScaledVector(f.up, y);
        const vi = (i * (segs + 1) + j) * 3;
        positions[vi] = tmp.x;
        positions[vi + 1] = tmp.y;
        positions[vi + 2] = tmp.z;
        const ui = (i * (segs + 1) + j) * 2;
        uvs[ui] = j / segs;
        uvs[ui + 1] = v;
      }

      if (i < n - 1) {
        for (let j = 0; j < segs; j++) {
          const a = i * (segs + 1) + j;
          const b = a + 1;
          const c = a + (segs + 1);
          const d = c + 1;
          indices.push(a, c, b, b, c, d);
        }
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  public dispose(): void {
    for (const entry of this.chunks.values()) {
      this.root.remove(entry.group);
      for (const geo of entry.disposables) geo.dispose();
    }
    this.chunks.clear();
    this.roadMat.dispose();
    this.barrierMat.dispose();
    this.guardrailMat.dispose();
    this.palette.dispose();
    if (this.waterMesh) {
      this.waterMesh.geometry.dispose();
      (this.waterMesh.material as THREE.Material).dispose();
    }
  }
}
