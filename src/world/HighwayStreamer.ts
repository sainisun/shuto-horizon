import * as THREE from 'three';
import type { HighwayConfig } from '../types';
import { ProceduralTextures } from '../assets/ProceduralTextures';
import { BiomeAssetPalette, populateChunkProps } from './HighwayProps';
import { CHUNK_LENGTH, SplineRoad, type RoadFrame } from './SplineRoad';

interface ChunkEntry {
  chunkIndex: number;
  group: THREE.Group;
  disposables: THREE.BufferGeometry[];
}

/**
 * Seamless infinite highway chunk streamer.
 * Generates curved/banked/elevated ribbon meshes for road deck, concrete barriers,
 * metal guardrails, and arched tunnels, recycling chunks smoothly ahead/behind the player.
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
  private fujiGroup: THREE.Group | null = null;
  private textures: ProceduralTextures;
  private propDensity: number;
  private currentIsWet = false;

  constructor(
    config: HighwayConfig,
    textures: ProceduralTextures,
    isWet: boolean,
    propDensity: number
  ) {
    this.config = config;
    this.textures = textures;
    this.propDensity = propDensity;
    this.currentIsWet = isWet;
    this.spline = new SplineRoad(config);
    this.palette = new BiomeAssetPalette(textures, config);

    const roadTex = textures.getRoadTextures(config.lanes, isWet);
    this.roadMat = new THREE.MeshStandardMaterial({
      map: roadTex.map,
      normalMap: roadTex.normalMap,
      roughnessMap: roadTex.roughnessMap,
      emissive: '#ffffff',
      emissiveMap: roadTex.emissiveMap,
      emissiveIntensity: 0.9,
      roughness: isWet ? 0.42 : 0.88,
      metalness: isWet ? 0.25 : 0.04,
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
      roughness: 0.36,
      metalness: 0.78,
      side: THREE.DoubleSide,
    });

    // Global Tokyo Bay animated water plane for Wangan route
    if (config.hasWater) {
      const waterGeo = new THREE.PlaneGeometry(1800, 1800, 1, 1);
      waterGeo.rotateX(-Math.PI / 2);
      const waterMat = new THREE.MeshStandardMaterial({
        color: '#0e2842',
        roughness: 0.14,
        metalness: 0.82,
      });
      this.waterMesh = new THREE.Mesh(waterGeo, waterMat);
      this.waterMesh.position.y = -4;
      this.root.add(this.waterMesh);
    }

    // Iconic distant Mount Fuji silhouette for Hakone Turnpike
    if (config.hasMountains) {
      this.fujiGroup = this.buildMountFuji();
      this.root.add(this.fujiGroup);
    }
  }

  private buildMountFuji(): THREE.Group {
    const g = new THREE.Group();
    const base = new THREE.Mesh(
      new THREE.ConeGeometry(280, 180, 32),
      new THREE.MeshStandardMaterial({ color: '#45546e', roughness: 0.95 })
    );
    const cap = new THREE.Mesh(
      new THREE.ConeGeometry(96, 62, 32),
      new THREE.MeshStandardMaterial({ color: '#f2f6fb', roughness: 0.72 })
    );
    cap.position.y = 60;
    g.add(base, cap);
    return g;
  }

  public setWetness(isWet: boolean, isNight: boolean, windowGlow: number): void {
    this.palette.setWindowGlow(windowGlow, isNight);
    this.roadMat.emissiveIntensity = isNight ? 1.15 : 0.12;

    if (this.currentIsWet === isWet) return;
    this.currentIsWet = isWet;
    const roadTex = this.textures.getRoadTextures(this.config.lanes, isWet);
    this.roadMat.map = roadTex.map;
    this.roadMat.normalMap = roadTex.normalMap;
    this.roadMat.roughnessMap = roadTex.roughnessMap;
    this.roadMat.emissiveMap = roadTex.emissiveMap ?? null;
    this.roadMat.roughness = isWet ? 0.36 : 0.88;
    this.roadMat.metalness = isWet ? 0.28 : 0.04;
    this.roadMat.needsUpdate = true;
  }

  public update(playerS: number, playerPos: THREE.Vector3, aheadChunks: number, behindChunks: number): void {
    const centerChunk = Math.floor(playerS / CHUNK_LENGTH);
    const minChunk = centerChunk - behindChunks;
    const maxChunk = centerChunk + aheadChunks;

    // Remove stale chunks behind camera
    for (const [idx, entry] of this.chunks.entries()) {
      if (idx < minChunk || idx > maxChunk) {
        this.root.remove(entry.group);
        for (const geo of entry.disposables) geo.dispose();
        this.chunks.delete(idx);
      }
    }
    this.spline.pruneBefore(minChunk);

    // Spawn missing chunks ahead
    for (let idx = minChunk; idx <= maxChunk; idx++) {
      if (!this.chunks.has(idx)) {
        const entry = this.buildChunk(idx);
        this.chunks.set(idx, entry);
        this.root.add(entry.group);
      }
    }

    // Keep ocean / Mt. Fuji anchored relative to player horizon
    if (this.waterMesh) {
      this.waterMesh.position.x = playerPos.x;
      this.waterMesh.position.z = playerPos.z - 220;
    }
    if (this.fujiGroup) {
      this.fujiGroup.position.set(playerPos.x + 190, -15, playerPos.z - 640);
    }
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

    // 2) Underside viaduct slab (gives highway solid thickness when viewed from curves)
    if (!this.config.hasMountains) {
      const slabGeo = this.buildRibbonGeometry(frames, -halfW - 0.8, halfW + 0.8, -1.2, -1.2, 1);
      disposables.push(slabGeo);
      const slabMesh = new THREE.Mesh(slabGeo, this.palette.concreteMat);
      group.add(slabMesh);
    }

    // 3) Side concrete barriers / metal guardrails (left & right walls)
    const wallMat = this.config.id === 'hakone' ? this.guardrailMat : this.barrierMat;
    const wallH = this.config.id === 'osaka' ? 1.55 : 1.18;
    for (const side of [-1, 1]) {
      const innerX = side * halfW;
      const wallGeo = this.buildVerticalWallGeometry(frames, innerX, 0, wallH, side);
      disposables.push(wallGeo);
      const wallMesh = new THREE.Mesh(wallGeo, wallMat);
      wallMesh.castShadow = true;
      wallMesh.receiveShadow = true;
      group.add(wallMesh);
    }

    // 4) Tunnel arched shell + ceiling light strips
    if (inTunnel) {
      const archGeo = this.buildTunnelArchGeometry(frames, halfW + 0.4, 7.6);
      disposables.push(archGeo);
      const archMesh = new THREE.Mesh(archGeo, this.palette.tunnelWallMat);
      group.add(archMesh);

      // Glowing ceiling light strip panels along tunnel roof
      const stripGeo = this.buildRibbonGeometry(frames, -0.75, 0.75, 7.32, 7.32, 1);
      disposables.push(stripGeo);
      const stripMesh = new THREE.Mesh(stripGeo, this.palette.tunnelLightMat);
      group.add(stripMesh);

      for (const side of [-1, 1]) {
        const sideStrip = this.buildRibbonGeometry(frames, side * (halfW - 0.6) - 0.25, side * (halfW - 0.6) + 0.25, 5.4, 5.4, 1);
        disposables.push(sideStrip);
        const sMesh = new THREE.Mesh(sideStrip, this.palette.tunnelLightMat);
        group.add(sMesh);
      }
    }

    // 5) Biome props, gantries, streetlamps, skyline, bridges, trees
    populateChunkProps(group, chunkIndex, frames, this.config, this.palette, halfW, this.propDensity);

    return { chunkIndex, group, disposables };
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

    // 4 verts per cross-section: innerBottom, innerTop, outerTop, outerBottom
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
