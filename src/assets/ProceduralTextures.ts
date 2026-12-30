import * as THREE from 'three';
import type { HighwayConfig } from '../types';

export interface PBRTextureSet {
  map: THREE.Texture;
  normalMap: THREE.Texture;
  roughnessMap: THREE.Texture;
  emissiveMap?: THREE.Texture;
}

const imageCache = new Map<string, Promise<HTMLImageElement | null>>();

function loadPhotoImage(url: string): Promise<HTMLImageElement | null> {
  const existing = imageCache.get(url);
  if (existing) return existing;
  const p = new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = url;
  });
  imageCache.set(url, p);
  return p;
}

function createCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  return [c, ctx];
}

function hash2d(x: number, y: number): number {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

/**
 * Generates height-to-normal canvas texture from a grayscale height canvas.
 */
function buildNormalFromHeight(heightData: Float32Array, w: number, h: number, strength = 2.0): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(w, h);
  const img = ctx.createImageData(w, h);
  const data = img.data;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const xm = (x - 1 + w) % w;
      const xp = (x + 1) % w;
      const ym = (y - 1 + h) % h;
      const yp = (y + 1) % h;
      const dx = (heightData[y * w + xp] - heightData[y * w + xm]) * strength;
      const dy = (heightData[yp * w + x] - heightData[ym * w + x]) * strength;
      const nx = -dx;
      const ny = -dy;
      const nz = 1.0;
      const invLen = 1.0 / Math.sqrt(nx * nx + ny * ny + nz * nz);
      const idx = (y * w + x) * 4;
      data[idx] = Math.round((nx * invLen * 0.5 + 0.5) * 255);
      data[idx + 1] = Math.round((ny * invLen * 0.5 + 0.5) * 255);
      data[idx + 2] = Math.round((nz * invLen * 0.5 + 0.5) * 255);
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.NoColorSpace;
  return tex;
}

export class ProceduralTextures {
  private asphaltCache = new Map<string, PBRTextureSet>();
  private concreteSet: PBRTextureSet | null = null;
  private guardrailSet: PBRTextureSet | null = null;
  private tunnelTileSet: PBRTextureSet | null = null;
  private buildingWindowSet: PBRTextureSet | null = null;
  private buildingFacadeSets: PBRTextureSet[] | null = null;
  private terrainCache = new Map<string, PBRTextureSet>();
  private lightPoolTex: THREE.CanvasTexture | null = null;
  private signCache = new Map<string, THREE.CanvasTexture>();
  private billboardTextures: THREE.CanvasTexture[] | null = null;
  private maxAniso: number;

  constructor(maxAnisotropy = 8) {
    this.maxAniso = Math.min(8, Math.max(1, maxAnisotropy));
  }

  public getRoadTextures(lanes: number, isWet: boolean): PBRTextureSet {
    const key = `${lanes}_${isWet ? 'wet' : 'dry'}`;
    const existing = this.asphaltCache.get(key);
    if (existing) return existing;

    const w = 1024;
    const h = 512;
    const [albedoC, aCtx] = createCanvas(w, h);
    const [roughC, rCtx] = createCanvas(w, h);
    const [emissiveC, eCtx] = createCanvas(w, h);
    const heights = new Float32Array(w * h);

    // Base dark aggregate asphalt
    aCtx.fillStyle = isWet ? '#171a20' : '#24272e';
    aCtx.fillRect(0, 0, w, h);

    // Base roughness
    rCtx.fillStyle = isWet ? '#6a6a6a' : '#d2d2d2';
    rCtx.fillRect(0, 0, w, h);

    eCtx.fillStyle = '#000000';
    eCtx.fillRect(0, 0, w, h);

    // Fine aggregate noise + tire track polishing
    const aImg = aCtx.getImageData(0, 0, w, h);
    const rImg = rCtx.getImageData(0, 0, w, h);
    const aData = aImg.data;
    const rData = rImg.data;

    const shoulderRatio = 0.085;
    const usableW = 1 - shoulderRatio * 2;

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const u = x / w;
        const v = y / h;
        const n = hash2d(x * 0.7, y * 0.7);
        const n2 = hash2d(Math.floor(x / 3), Math.floor(y / 3));
        const grain = (n * 0.65 + n2 * 0.35 - 0.5) * 24;

        // Tire wear bands inside each lane
        let wear = 0;
        if (u > shoulderRatio && u < 1 - shoulderRatio) {
          const lu = ((u - shoulderRatio) / usableW) * lanes;
          const lf = lu - Math.floor(lu);
          const dLeft = Math.abs(lf - 0.28);
          const dRight = Math.abs(lf - 0.72);
          wear = Math.max(0, 1 - dLeft * 7.5) + Math.max(0, 1 - dRight * 7.5);
          wear = Math.min(1, wear);
        }

        // Wet puddles (smooth organic patches using trig sum)
        let puddle = 0;
        if (isWet) {
          const p =
            Math.sin(u * Math.PI * 6 + Math.sin(v * Math.PI * 2) * 1.4) *
            Math.cos(v * Math.PI * 4 - u * 4.0) +
            0.35 * Math.sin(u * Math.PI * 14 - v * Math.PI * 6);
          puddle = Math.max(0, Math.min(1, (p - 0.08) * 1.7));
        }

        const idx = (y * w + x) * 4;
        const base = isWet ? 34 : 56;
        const darken = puddle * 9 + wear * 7;
        aData[idx] = Math.max(12, Math.min(255, base - darken + grain * 0.58));
        aData[idx + 1] = Math.max(13, Math.min(255, base + 1 - darken + grain * 0.58));
        aData[idx + 2] = Math.max(16, Math.min(255, base + 5 - darken + grain * 0.62));
        aData[idx + 3] = 255;

        let roughVal = isWet ? 96 - wear * 36 - puddle * 82 : 196 - wear * 38;
        roughVal += (n - 0.5) * 22;
        const rv = Math.max(12, Math.min(245, roughVal));
        rData[idx] = rv;
        rData[idx + 1] = rv;
        rData[idx + 2] = rv;
        rData[idx + 3] = 255;

        heights[y * w + x] = (n * 0.7 + n2 * 0.3) * (1 - puddle * 0.88);
      }
    }
    aCtx.putImageData(aImg, 0, 0);
    rCtx.putImageData(rImg, 0, 0);

    const drawRoadMarkings = () => {
      // Subtle longitudinal tarmac seams
      aCtx.fillStyle = 'rgba(0,0,0,0.28)';
      aCtx.fillRect(Math.floor(w * shoulderRatio), 0, 3, h);
      aCtx.fillRect(Math.floor(w * (1 - shoulderRatio)), 0, 3, h);

      // Outer solid lines (Japanese / NH highway shoulder markings)
      const leftEdge = Math.floor(w * shoulderRatio);
      const rightEdge = Math.floor(w * (1 - shoulderRatio));
      aCtx.fillStyle = '#e8ecf2';
      aCtx.fillRect(leftEdge - 7, 0, 10, h);
      aCtx.fillRect(rightEdge - 3, 0, 10, h);
      rCtx.fillStyle = '#808080';
      rCtx.fillRect(leftEdge - 7, 0, 10, h);
      rCtx.fillRect(rightEdge - 3, 0, 10, h);

      // Rumble strips on outer shoulders
      for (let y = 0; y < h; y += 22) {
        aCtx.fillStyle = '#c8c4b8';
        aCtx.fillRect(leftEdge - 26, y, 12, 8);
        aCtx.fillRect(rightEdge + 14, y, 12, 8);
      }

      // Center double-yellow median separating ONCOMING left lanes from SAME-DIRECTION right lanes
      const oncomingSplit = lanes >= 5 ? 2 : 1;
      for (let i = 1; i < lanes; i++) {
        const lx = Math.floor(w * (shoulderRatio + (usableW * i) / lanes));
        const isMedian = i === oncomingSplit;
        if (isMedian) {
          aCtx.fillStyle = '#f2b705';
          aCtx.fillRect(lx - 9, 0, 6, h);
          aCtx.fillRect(lx + 3, 0, 6, h);
          rCtx.fillStyle = '#707070';
          rCtx.fillRect(lx - 9, 0, 18, h);
          eCtx.fillStyle = '#ffaa22';
          for (let y = 32; y < h; y += 64) {
            eCtx.fillRect(lx - 3, y - 4, 6, 8);
          }
        } else {
          aCtx.fillStyle = '#e8edf5';
          for (let y = 0; y < h; y += 128) {
            aCtx.fillRect(lx - 4, y + 16, 8, 68);
          }
          for (let y = 64; y < h; y += 128) {
            eCtx.fillStyle = '#d8f0ff';
            eCtx.fillRect(lx - 3, y - 5, 6, 10);
            aCtx.fillStyle = '#ffffff';
            aCtx.fillRect(lx - 3, y - 4, 6, 8);
          }
        }
      }

      // Shoulder edge reflective studs
      for (let y = 40; y < h; y += 128) {
        eCtx.fillStyle = '#ff6a33';
        eCtx.fillRect(leftEdge - 6, y, 6, 9);
        eCtx.fillStyle = '#e8f6ff';
        eCtx.fillRect(rightEdge + 1, y, 6, 9);
      }
    };

    drawRoadMarkings();

    const map = new THREE.CanvasTexture(albedoC);
    map.wrapS = THREE.RepeatWrapping;
    map.wrapT = THREE.RepeatWrapping;
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = this.maxAniso;

    const roughnessMap = new THREE.CanvasTexture(roughC);
    roughnessMap.wrapS = THREE.RepeatWrapping;
    roughnessMap.wrapT = THREE.RepeatWrapping;
    roughnessMap.colorSpace = THREE.NoColorSpace;
    roughnessMap.anisotropy = this.maxAniso;

    const emissiveMap = new THREE.CanvasTexture(emissiveC);
    emissiveMap.wrapS = THREE.RepeatWrapping;
    emissiveMap.wrapT = THREE.RepeatWrapping;
    emissiveMap.colorSpace = THREE.SRGBColorSpace;

    const normalMap = buildNormalFromHeight(heights, w, h, isWet ? 1.1 : 1.85);
    normalMap.anisotropy = this.maxAniso;

    // Upgrade in-place with real CC0 photographed asphalt PBR maps
    Promise.all([
      loadPhotoImage('./textures/asphalt/color.webp'),
      loadPhotoImage('./textures/asphalt/roughness.webp'),
      loadPhotoImage('./textures/asphalt/normal.webp'),
    ]).then(([colImg, roughImg, normImg]) => {
      if (colImg) {
        aCtx.drawImage(colImg, 0, 0, w, h);
        // Darken/grade tarmac for realistic wet vs dry contrast while keeping fine aggregate photo detail
        aCtx.fillStyle = isWet ? 'rgba(12, 15, 22, 0.56)' : 'rgba(22, 24, 30, 0.34)';
        aCtx.fillRect(0, 0, w, h);
        // Subtle polished tire tracks inside each lane
        for (let i = 0; i < lanes; i++) {
          const lx0 = w * (shoulderRatio + (usableW * i) / lanes);
          const lw = (w * usableW) / lanes;
          aCtx.fillStyle = isWet ? 'rgba(0,0,0,0.20)' : 'rgba(0,0,0,0.12)';
          aCtx.fillRect(lx0 + lw * 0.2, 0, lw * 0.16, h);
          aCtx.fillRect(lx0 + lw * 0.64, 0, lw * 0.16, h);
        }
      }
      if (roughImg) {
        rCtx.drawImage(roughImg, 0, 0, w, h);
        if (isWet) {
          rCtx.fillStyle = 'rgba(0, 0, 0, 0.58)';
          rCtx.fillRect(0, 0, w, h);
          // Smooth mirror puddle patches for dramatic headlight/neon/tail-light reflections
          for (let py = 0; py < h; py += 64) {
            for (let px = 0; px < w; px += 96) {
              const seed = hash2d(px * 0.13, py * 0.17);
              if (seed > 0.42) {
                const rad = 52 + seed * 68;
                const g = rCtx.createRadialGradient(px + 48, py + 32, 4, px + 48, py + 32, rad);
                g.addColorStop(0, 'rgba(14,14,14,0.88)');
                g.addColorStop(1, 'rgba(14,14,14,0)');
                rCtx.fillStyle = g;
                rCtx.fillRect(px - rad, py - rad, rad * 2 + 96, rad * 2 + 64);
              }
            }
          }
        }
        roughnessMap.needsUpdate = true;
      }
      if (colImg) {
        drawRoadMarkings();
        map.needsUpdate = true;
        emissiveMap.needsUpdate = true;
      }
      if (normImg) {
        const nCanvas = normalMap.image as HTMLCanvasElement;
        const nCtx = nCanvas.getContext('2d');
        if (nCtx) {
          nCtx.drawImage(normImg, 0, 0, nCanvas.width, nCanvas.height);
          normalMap.needsUpdate = true;
        }
      }
    });

    const set: PBRTextureSet = { map, normalMap, roughnessMap, emissiveMap };
    this.asphaltCache.set(key, set);
    return set;
  }

  public getSnowRoadTextures(lanes: number): PBRTextureSet {
    const key = `kashmir_snow_${lanes}`;
    const existing = this.asphaltCache.get(key);
    if (existing) return existing;

    const w = 1024;
    const h = 512;
    const [albedoC, aCtx] = createCanvas(w, h);
    const [roughC, rCtx] = createCanvas(w, h);
    const [emissiveC, eCtx] = createCanvas(w, h);
    const heights = new Float32Array(w * h);

    eCtx.fillStyle = '#000000';
    eCtx.fillRect(0, 0, w, h);

    const drawSnowRuts = () => {
      // Soft icy blue snow banks at both shoulders
      const lGrad = aCtx.createLinearGradient(0, 0, w * 0.16, 0);
      lGrad.addColorStop(0, 'rgba(130, 152, 188, 0.72)');
      lGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      aCtx.fillStyle = lGrad;
      aCtx.fillRect(0, 0, w * 0.16, h);
      const rGrad = aCtx.createLinearGradient(w, 0, w * 0.84, 0);
      rGrad.addColorStop(0, 'rgba(130, 152, 188, 0.72)');
      rGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      aCtx.fillStyle = rGrad;
      aCtx.fillRect(w * 0.84, 0, w * 0.16, h);

      // Slushy carved dark-grey/blue tire tracks down each lane (matches Kashmir photo!)
      const usableW = 0.82;
      const shoulder = 0.09;
      for (let i = 0; i < lanes; i++) {
        const lx = w * (shoulder + (usableW * i) / lanes);
        const lw = (w * usableW) / lanes;
        for (const tOff of [0.27, 0.73]) {
          const cx = lx + lw * tOff;
          const tg = aCtx.createLinearGradient(cx - 22, 0, cx + 22, 0);
          tg.addColorStop(0, 'rgba(72, 82, 102, 0)');
          tg.addColorStop(0.5, 'rgba(68, 76, 94, 0.56)');
          tg.addColorStop(1, 'rgba(72, 82, 102, 0)');
          aCtx.fillStyle = tg;
          aCtx.fillRect(cx - 22, 0, 44, h);

          // Glossy packed ice roughness inside tire ruts
          rCtx.fillStyle = 'rgba(72, 72, 72, 0.65)';
          rCtx.fillRect(cx - 12, 0, 24, h);
        }
      }
      // Faint warm amber center marker line peeking through snow
      const midX = w * 0.5;
      aCtx.fillStyle = 'rgba(245, 190, 80, 0.42)';
      for (let y = 0; y < h; y += 96) {
        aCtx.fillRect(midX - 3, y + 10, 6, 48);
      }
    };

    aCtx.fillStyle = '#e7edf5';
    aCtx.fillRect(0, 0, w, h);
    rCtx.fillStyle = '#c8c8c8';
    rCtx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 4) {
      for (let x = 0; x < w; x += 4) {
        heights[y * w + x] = hash2d(x * 0.25, y * 0.25);
      }
    }
    drawSnowRuts();

    const map = new THREE.CanvasTexture(albedoC);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = this.maxAniso;

    const roughnessMap = new THREE.CanvasTexture(roughC);
    roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
    roughnessMap.colorSpace = THREE.NoColorSpace;
    roughnessMap.anisotropy = this.maxAniso;

    const emissiveMap = new THREE.CanvasTexture(emissiveC);
    emissiveMap.wrapS = emissiveMap.wrapT = THREE.RepeatWrapping;
    emissiveMap.colorSpace = THREE.SRGBColorSpace;

    const normalMap = buildNormalFromHeight(heights, w, h, 0.9);

    Promise.all([
      loadPhotoImage('./textures/snow/color.webp'),
      loadPhotoImage('./textures/snow/normal.webp'),
    ]).then(([colImg, normImg]) => {
      if (colImg) {
        aCtx.drawImage(colImg, 0, 0, w, h);
        aCtx.fillStyle = 'rgba(248, 240, 224, 0.16)';
        aCtx.fillRect(0, 0, w, h);
        drawSnowRuts();
        map.needsUpdate = true;
      }
      if (normImg) {
        const nCanvas = normalMap.image as HTMLCanvasElement;
        const nCtx = nCanvas.getContext('2d');
        if (nCtx) {
          nCtx.drawImage(normImg, 0, 0, nCanvas.width, nCanvas.height);
          normalMap.needsUpdate = true;
        }
      }
    });

    const set: PBRTextureSet = { map, normalMap, roughnessMap, emissiveMap };
    this.asphaltCache.set(key, set);
    return set;
  }

  public getDirtRoadTextures(lanes: number): PBRTextureSet {
    const key = `jungle_dirt_${lanes}`;
    const existing = this.asphaltCache.get(key);
    if (existing) return existing;

    const w = 1024;
    const h = 512;
    const [albedoC, aCtx] = createCanvas(w, h);
    const [roughC, rCtx] = createCanvas(w, h);
    const [emissiveC, eCtx] = createCanvas(w, h);
    const heights = new Float32Array(w * h);

    eCtx.fillStyle = '#000000';
    eCtx.fillRect(0, 0, w, h);

    const drawDirtDetails = () => {
      // Grassy overgrown mossy dirt shoulders on left/right edges
      const lg = aCtx.createLinearGradient(0, 0, w * 0.16, 0);
      lg.addColorStop(0, 'rgba(46, 82, 34, 0.92)');
      lg.addColorStop(0.55, 'rgba(72, 92, 42, 0.55)');
      lg.addColorStop(1, 'rgba(130, 92, 54, 0)');
      aCtx.fillStyle = lg;
      aCtx.fillRect(0, 0, w * 0.16, h);
      const rg = aCtx.createLinearGradient(w, 0, w * 0.84, 0);
      rg.addColorStop(0, 'rgba(46, 82, 34, 0.92)');
      rg.addColorStop(0.55, 'rgba(72, 92, 42, 0.55)');
      rg.addColorStop(1, 'rgba(130, 92, 54, 0)');
      aCtx.fillStyle = rg;
      aCtx.fillRect(w * 0.84, 0, w * 0.16, h);

      // Deep carved wheel ruts & dusty ochre mounds
      const usableW = 0.78;
      const shoulder = 0.11;
      for (let i = 0; i < lanes; i++) {
        const lx = w * (shoulder + (usableW * i) / lanes);
        const lw = (w * usableW) / lanes;
        for (const tOff of [0.28, 0.72]) {
          const cx = lx + lw * tOff;
          const tg = aCtx.createLinearGradient(cx - 30, 0, cx + 30, 0);
          tg.addColorStop(0, 'rgba(92, 62, 36, 0)');
          tg.addColorStop(0.5, 'rgba(68, 44, 24, 0.62)');
          tg.addColorStop(1, 'rgba(92, 62, 36, 0)');
          aCtx.fillStyle = tg;
          aCtx.fillRect(cx - 30, 0, 60, h);
        }
      }

      // Scattered potholes & rough gravel patches ("ubad-khabad")
      for (let p = 0; p < 28; p++) {
        const px = 110 + hash2d(p * 3.7, 9.1) * (w - 220);
        const py = hash2d(p * 8.3, 2.4) * h;
        const rx = 18 + hash2d(p, 5.2) * 34;
        const ry = 12 + hash2d(p, 1.9) * 20;
        const pg = aCtx.createRadialGradient(px, py, 2, px, py, rx);
        pg.addColorStop(0, 'rgba(42, 28, 16, 0.72)');
        pg.addColorStop(0.6, 'rgba(78, 52, 30, 0.35)');
        pg.addColorStop(1, 'rgba(130, 92, 54, 0)');
        aCtx.fillStyle = pg;
        aCtx.beginPath();
        aCtx.ellipse(px, py, rx, ry, 0, 0, Math.PI * 2);
        aCtx.fill();
      }
      // Small dry pebbles/stones
      for (let s = 0; s < 280; s++) {
        const sx = 80 + hash2d(s * 1.3, 7.7) * (w - 160);
        const sy = hash2d(s * 4.9, 3.1) * h;
        const sz = 2 + hash2d(s, 9.3) * 4;
        aCtx.fillStyle = s % 3 === 0 ? 'rgba(196, 166, 128, 0.55)' : 'rgba(64, 48, 32, 0.55)';
        aCtx.fillRect(sx, sy, sz, sz * 0.8);
      }
    };

    aCtx.fillStyle = '#9c7146';
    aCtx.fillRect(0, 0, w, h);
    rCtx.fillStyle = '#dcdcdc';
    rCtx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 2) {
      for (let x = 0; x < w; x += 2) {
        heights[y * w + x] = hash2d(x * 0.3, y * 0.3);
      }
    }
    drawDirtDetails();

    const map = new THREE.CanvasTexture(albedoC);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = this.maxAniso;

    const roughnessMap = new THREE.CanvasTexture(roughC);
    roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
    roughnessMap.colorSpace = THREE.NoColorSpace;

    const emissiveMap = new THREE.CanvasTexture(emissiveC);
    emissiveMap.wrapS = emissiveMap.wrapT = THREE.RepeatWrapping;
    emissiveMap.colorSpace = THREE.SRGBColorSpace;

    const normalMap = buildNormalFromHeight(heights, w, h, 2.2);

    Promise.all([
      loadPhotoImage('./textures/sand/color.webp'),
      loadPhotoImage('./textures/sand/normal.webp'),
    ]).then(([colImg, normImg]) => {
      if (colImg) {
        aCtx.drawImage(colImg, 0, 0, w, h);
        // Tint sand toward rich warm Indian forest mud/dirt road!
        aCtx.fillStyle = 'rgba(116, 72, 34, 0.44)';
        aCtx.fillRect(0, 0, w, h);
        drawDirtDetails();
        map.needsUpdate = true;
      }
      if (normImg) {
        const nCanvas = normalMap.image as HTMLCanvasElement;
        const nCtx = nCanvas.getContext('2d');
        if (nCtx) {
          nCtx.drawImage(normImg, 0, 0, nCanvas.width, nCanvas.height);
          normalMap.needsUpdate = true;
        }
      }
    });

    const set: PBRTextureSet = { map, normalMap, roughnessMap, emissiveMap };
    this.asphaltCache.set(key, set);
    return set;
  }

  public getConcreteTextures(): PBRTextureSet {
    if (this.concreteSet) return this.concreteSet;
    const w = 512;
    const h = 256;
    const [aC, aCtx] = createCanvas(w, h);
    const [rC, rCtx] = createCanvas(w, h);
    const heights = new Float32Array(w * h);

    aCtx.fillStyle = '#6c7076';
    aCtx.fillRect(0, 0, w, h);
    rCtx.fillStyle = '#dcdcdc';
    rCtx.fillRect(0, 0, w, h);

    const aImg = aCtx.getImageData(0, 0, w, h);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const n = hash2d(x * 0.8, y * 0.8);
        const streak = Math.sin((x / w) * Math.PI * 18) * 4 + (y / h) * -18;
        const val = Math.max(45, Math.min(185, 118 + (n - 0.5) * 26 + streak));
        const idx = (y * w + x) * 4;
        aImg.data[idx] = val;
        aImg.data[idx + 1] = val + 2;
        aImg.data[idx + 2] = val + 5;
        aImg.data[idx + 3] = 255;
        heights[y * w + x] = n;
      }
    }
    aCtx.putImageData(aImg, 0, 0);

    const drawConcreteDetails = () => {
      // Panel joints & hazard base line
      aCtx.strokeStyle = 'rgba(30,32,36,0.55)';
      aCtx.lineWidth = 3;
      for (let x = 0; x < w; x += 128) {
        aCtx.beginPath();
        aCtx.moveTo(x, 0);
        aCtx.lineTo(x, h);
        aCtx.stroke();
      }
      // Red/white reflector stripe at top edge of viaduct barrier
      for (let x = 0; x < w; x += 64) {
        aCtx.fillStyle = (x / 64) % 2 === 0 ? '#d9dde2' : '#cf4738';
        aCtx.fillRect(x, 12, 32, 12);
      }
    };
    drawConcreteDetails();

    const map = new THREE.CanvasTexture(aC);
    map.wrapS = THREE.RepeatWrapping;
    map.wrapT = THREE.RepeatWrapping;
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = this.maxAniso;

    const roughnessMap = new THREE.CanvasTexture(rC);
    roughnessMap.wrapS = THREE.RepeatWrapping;
    roughnessMap.wrapT = THREE.RepeatWrapping;
    roughnessMap.colorSpace = THREE.NoColorSpace;

    const normalMap = buildNormalFromHeight(heights, w, h, 1.4);

    Promise.all([
      loadPhotoImage('./textures/concrete/color.webp'),
      loadPhotoImage('./textures/concrete/roughness.webp'),
      loadPhotoImage('./textures/concrete/normal.webp'),
    ]).then(([colImg, roughImg, normImg]) => {
      if (colImg) {
        aCtx.drawImage(colImg, 0, 0, w, h);
        aCtx.fillStyle = 'rgba(46,50,56,0.28)';
        aCtx.fillRect(0, 0, w, h);
        drawConcreteDetails();
        map.needsUpdate = true;
      }
      if (roughImg) {
        rCtx.drawImage(roughImg, 0, 0, w, h);
        roughnessMap.needsUpdate = true;
      }
      if (normImg) {
        const nCanvas = normalMap.image as HTMLCanvasElement;
        const nCtx = nCanvas.getContext('2d');
        if (nCtx) {
          nCtx.drawImage(normImg, 0, 0, nCanvas.width, nCanvas.height);
          normalMap.needsUpdate = true;
        }
      }
    });

    this.concreteSet = { map, normalMap, roughnessMap };
    return this.concreteSet;
  }

  public getGuardrailTextures(): PBRTextureSet {
    if (this.guardrailSet) return this.guardrailSet;
    const w = 256;
    const h = 128;
    const [aC, aCtx] = createCanvas(w, h);
    const [rC, rCtx] = createCanvas(w, h);
    const heights = new Float32Array(w * h);

    const grad = aCtx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#c8cfd8');
    grad.addColorStop(0.25, '#8c949f');
    grad.addColorStop(0.5, '#d7dde5');
    grad.addColorStop(0.75, '#7e8690');
    grad.addColorStop(1, '#b5bcc7');
    aCtx.fillStyle = grad;
    aCtx.fillRect(0, 0, w, h);

    rCtx.fillStyle = '#5e5e5e';
    rCtx.fillRect(0, 0, w, h);

    for (let y = 0; y < h; y++) {
      const wave = Math.sin((y / h) * Math.PI * 4) * 0.5 + 0.5;
      for (let x = 0; x < w; x++) {
        heights[y * w + x] = wave + (hash2d(x, y) - 0.5) * 0.1;
      }
    }

    const map = new THREE.CanvasTexture(aC);
    map.wrapS = THREE.RepeatWrapping;
    map.wrapT = THREE.RepeatWrapping;
    map.colorSpace = THREE.SRGBColorSpace;

    const roughnessMap = new THREE.CanvasTexture(rC);
    roughnessMap.wrapS = THREE.RepeatWrapping;
    roughnessMap.wrapT = THREE.RepeatWrapping;
    roughnessMap.colorSpace = THREE.NoColorSpace;

    const normalMap = buildNormalFromHeight(heights, w, h, 2.2);
    this.guardrailSet = { map, normalMap, roughnessMap };
    return this.guardrailSet;
  }

  public getTunnelTileTextures(): PBRTextureSet {
    if (this.tunnelTileSet) return this.tunnelTileSet;
    const w = 512;
    const h = 512;
    const [aC, aCtx] = createCanvas(w, h);
    const [rC, rCtx] = createCanvas(w, h);
    const heights = new Float32Array(w * h);

    aCtx.fillStyle = '#757678';
    aCtx.fillRect(0, 0, w, h);
    rCtx.fillStyle = '#999999';
    rCtx.fillRect(0, 0, w, h);

    // Lower tiled dado band (characteristic Japanese tunnel panels)
    aCtx.fillStyle = '#9ca1a6';
    aCtx.fillRect(0, h * 0.45, w, h * 0.55);

    aCtx.strokeStyle = 'rgba(35,38,42,0.55)';
    aCtx.lineWidth = 2;
    for (let y = 0; y < h; y += 32) {
      aCtx.beginPath();
      aCtx.moveTo(0, y);
      aCtx.lineTo(w, y);
      aCtx.stroke();
    }
    for (let x = 0; x < w; x += 64) {
      aCtx.beginPath();
      aCtx.moveTo(x, 0);
      aCtx.lineTo(x, h);
      aCtx.stroke();
    }
    // Safety stripe
    aCtx.fillStyle = '#d98a2b';
    aCtx.fillRect(0, h * 0.72, w, 14);

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const grout = y % 32 < 2 || x % 64 < 2 ? -0.3 : 0;
        heights[y * w + x] = 0.5 + grout + (hash2d(x, y) - 0.5) * 0.08;
      }
    }

    const map = new THREE.CanvasTexture(aC);
    map.wrapS = THREE.RepeatWrapping;
    map.wrapT = THREE.RepeatWrapping;
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = this.maxAniso;

    const roughnessMap = new THREE.CanvasTexture(rC);
    roughnessMap.wrapS = THREE.RepeatWrapping;
    roughnessMap.wrapT = THREE.RepeatWrapping;
    roughnessMap.colorSpace = THREE.NoColorSpace;

    const normalMap = buildNormalFromHeight(heights, w, h, 1.5);
    this.tunnelTileSet = { map, normalMap, roughnessMap };
    return this.tunnelTileSet;
  }

  public getBuildingWindowTextures(): PBRTextureSet {
    if (this.buildingWindowSet) return this.buildingWindowSet;
    const w = 512;
    const h = 512;
    const [aC, aCtx] = createCanvas(w, h);
    const [eC, eCtx] = createCanvas(w, h);
    const [rC, rCtx] = createCanvas(w, h);
    const heights = new Float32Array(w * h);

    aCtx.fillStyle = '#181e28';
    aCtx.fillRect(0, 0, w, h);
    eCtx.fillStyle = '#000000';
    eCtx.fillRect(0, 0, w, h);
    rCtx.fillStyle = '#404040';
    rCtx.fillRect(0, 0, w, h);

    const cols = 12;
    const rows = 20;
    const cellW = w / cols;
    const cellH = h / rows;

    const palette = ['#ffe4b5', '#ffd394', '#cce6ff', '#a8d8ff', '#fff5e0', '#ffb870'];

    for (let ry = 0; ry < rows; ry++) {
      const floorLit = hash2d(ry * 3.1, 9.7);
      for (let cx = 0; cx < cols; cx++) {
        const px = cx * cellW + 5;
        const py = ry * cellH + 5;
        const pw = cellW - 10;
        const ph = cellH - 9;

        const rnd = hash2d(cx * 1.7 + 4, ry * 2.3 + 11);
        const isLit = rnd < 0.34 + floorLit * 0.22;

        aCtx.fillStyle = isLit ? '#3a4a62' : '#0f1520';
        aCtx.fillRect(px, py, pw, ph);
        rCtx.fillStyle = '#1e1e1e';
        rCtx.fillRect(px, py, pw, ph);

        if (isLit) {
          const col = palette[Math.floor(hash2d(cx, ry) * palette.length)];
          eCtx.fillStyle = col;
          eCtx.globalAlpha = 0.55 + hash2d(cx + 9, ry + 3) * 0.45;
          eCtx.fillRect(px + 2, py + 2, pw - 4, ph - 4);
          eCtx.globalAlpha = 1;
        }
      }
    }

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const inMullion = x % Math.floor(cellW) < 4 || y % Math.floor(cellH) < 4;
        heights[y * w + x] = inMullion ? 0.9 : 0.2;
      }
    }

    const map = new THREE.CanvasTexture(aC);
    map.wrapS = THREE.RepeatWrapping;
    map.wrapT = THREE.RepeatWrapping;
    map.colorSpace = THREE.SRGBColorSpace;

    const emissiveMap = new THREE.CanvasTexture(eC);
    emissiveMap.wrapS = THREE.RepeatWrapping;
    emissiveMap.wrapT = THREE.RepeatWrapping;
    emissiveMap.colorSpace = THREE.SRGBColorSpace;

    const roughnessMap = new THREE.CanvasTexture(rC);
    roughnessMap.wrapS = THREE.RepeatWrapping;
    roughnessMap.wrapT = THREE.RepeatWrapping;
    roughnessMap.colorSpace = THREE.NoColorSpace;

    const normalMap = buildNormalFromHeight(heights, w, h, 1.2);
    this.buildingWindowSet = { map, normalMap, roughnessMap, emissiveMap };
    return this.buildingWindowSet;
  }

  public getHighwaySignTexture(hw: HighwayConfig, destIndex: number): THREE.CanvasTexture {
    const key = `${hw.id}_${destIndex}`;
    const existing = this.signCache.get(key);
    if (existing) return existing;

    const w = 1024;
    const h = 320;
    const [canvas, ctx] = createCanvas(w, h);

    // Classic Expressway Forest Green with crisp white border
    ctx.fillStyle = '#0f5433';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 10;
    ctx.strokeRect(14, 14, w - 28, h - 28);

    // Authentic Yellow NH Highway Shield (matching reference images!)
    const shieldCode =
      hw.id === 'shuto' ? 'C1' :
      hw.id === 'wangan' ? 'NH\n66' :
      hw.id === 'desert_hot' ? 'NH\n48' :
      hw.id === 'green_valley' ? 'NH\n48' : hw.signPrefix;

    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.moveTo(56, 66);
    ctx.lineTo(188, 66);
    ctx.lineTo(188, 198);
    ctx.lineTo(122, 246);
    ctx.lineTo(56, 198);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = 6;
    ctx.stroke();

    ctx.fillStyle = '#111827';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const parts = shieldCode.split('\n');
    if (parts.length === 2) {
      ctx.font = 'bold 46px Inter, sans-serif';
      ctx.fillText(parts[0], 122, 118);
      ctx.font = 'bold 62px Inter, sans-serif';
      ctx.fillText(parts[1], 122, 174);
    } else {
      ctx.font = 'bold 68px Inter, sans-serif';
      ctx.fillText(shieldCode, 122, 146);
    }

    // 3-row Destination + km distance table
    const rows =
      hw.id === 'wangan'
        ? [
            ['Mumbai', '142 km'],
            ['Pune', '208 km'],
            ['Goa', '512 km'],
          ]
        : hw.id === 'desert_hot' || hw.id === 'green_valley'
          ? [
              ['Delhi', '178 km'],
              ['Jaipur', '312 km'],
              ['Agra', '364 km'],
            ]
          : [
              [hw.signDestinations[destIndex % hw.signDestinations.length], '12 km'],
              [hw.signDestinations[(destIndex + 1) % hw.signDestinations.length], '28 km'],
              [hw.signDestinations[(destIndex + 2) % hw.signDestinations.length], '45 km'],
            ];

    ctx.fillStyle = '#ffffff';
    rows.forEach(([city, km], idx) => {
      const ry = 88 + idx * 72;
      ctx.textAlign = 'left';
      ctx.font = 'bold 48px Inter, sans-serif';
      ctx.fillText(city, 232, ry);
      ctx.textAlign = 'right';
      ctx.font = '600 44px Inter, sans-serif';
      ctx.fillStyle = '#e2f1e8';
      ctx.fillText(km, w - 135, ry);
      ctx.fillStyle = '#ffffff';
    });

    // Crisp upward lane arrows on right
    for (let i = 0; i < 3; i++) {
      const ax = w - 74;
      const ay = 86 + i * 72;
      ctx.fillRect(ax - 5, ay - 6, 10, 34);
      ctx.beginPath();
      ctx.moveTo(ax, ay - 26);
      ctx.lineTo(ax - 18, ay);
      ctx.lineTo(ax + 18, ay);
      ctx.closePath();
      ctx.fill();
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = this.maxAniso;
    this.signCache.set(key, tex);
    return tex;
  }

  public getBillboardTextures(): THREE.CanvasTexture[] {
    if (this.billboardTextures) return this.billboardTextures;
    const designs = [
      { bg: '#0c1729', accent: '#00d9ff', line1: 'APEX MOTORSPORT', line2: '東京スピード' },
      { bg: '#220b12', accent: '#ff4252', line1: 'KUROHA TURBO', line2: '黒羽ターボ R35' },
      { bg: '#1e1306', accent: '#ffb02e', line1: 'SHUTO EXPRESS', line2: '首都高速 24H' },
      { bg: '#091f1a', accent: '#3ef0b4', line1: 'SOLAR EV-X', line2: '次世代ハイパー' },
      { bg: '#1b1c24', accent: '#f2f5f8', line1: 'VALKYRIE AERO', line2: '極限ダウンフォース' },
    ];

    this.billboardTextures = designs.map((d) => {
      const [c, ctx] = createCanvas(512, 256);
      ctx.fillStyle = d.bg;
      ctx.fillRect(0, 0, 512, 256);
      ctx.fillStyle = d.accent;
      ctx.fillRect(0, 0, 512, 16);
      ctx.fillRect(0, 240, 512, 16);
      ctx.fillRect(28, 56, 8, 144);
      ctx.textAlign = 'left';
      ctx.font = 'bold 48px Inter, sans-serif';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(d.line1, 56, 114);
      ctx.font = 'bold 42px Inter, sans-serif';
      ctx.fillStyle = d.accent;
      ctx.fillText(d.line2, 56, 178);
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    });
    return this.billboardTextures;
  }

  public getTerrainTextures(kind: 'grass' | 'snow' | 'sand' | 'rock'): PBRTextureSet {
    const existing = this.terrainCache.get(kind);
    if (existing) return existing;

    const w = 512;
    const h = 512;
    const [aC, aCtx] = createCanvas(w, h);
    const [rC, rCtx] = createCanvas(w, h);
    const aImg = aCtx.createImageData(w, h);
    const rImg = rCtx.createImageData(w, h);
    const heights = new Float32Array(w * h);

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const u = x / w;
        const v = y / h;
        const n1 = hash2d(x * 0.4, y * 0.4);
        const n2 = hash2d(Math.floor(x / 4), Math.floor(y / 4));
        const wave = Math.sin(u * Math.PI * 10 + Math.cos(v * Math.PI * 4) * 1.4) * 0.5 + 0.5;
        const idx = (y * w + x) * 4;

        if (kind === 'grass') {
          const patch = n2 * 0.55 + wave * 0.45;
          aImg.data[idx] = Math.round(34 + patch * 32 + (n1 - 0.5) * 18);
          aImg.data[idx + 1] = Math.round(82 + patch * 48 + (n1 - 0.5) * 24);
          aImg.data[idx + 2] = Math.round(36 + patch * 22 + (n1 - 0.5) * 14);
          rImg.data[idx] = rImg.data[idx + 1] = rImg.data[idx + 2] = Math.round(218 + (n1 - 0.5) * 30);
          heights[y * w + x] = patch * 0.65 + n1 * 0.35;
        } else if (kind === 'snow') {
          const drift = wave * 0.5 + n2 * 0.5;
          const sparkle = n1 > 0.985 ? 25 : 0;
          aImg.data[idx] = Math.min(255, Math.round(216 + drift * 28 + sparkle));
          aImg.data[idx + 1] = Math.min(255, Math.round(226 + drift * 24 + sparkle));
          aImg.data[idx + 2] = Math.min(255, Math.round(240 + drift * 15 + sparkle));
          const rv = sparkle > 0 ? 45 : Math.round(168 + drift * 40);
          rImg.data[idx] = rImg.data[idx + 1] = rImg.data[idx + 2] = rv;
          heights[y * w + x] = drift * 0.8 + n1 * 0.2;
        } else if (kind === 'rock') {
          const crag = n2 * 0.6 + wave * 0.4;
          const vCol = Math.round(165 + crag * 58 + (n1 - 0.5) * 26);
          aImg.data[idx] = vCol;
          aImg.data[idx + 1] = vCol;
          aImg.data[idx + 2] = Math.min(255, vCol + 4);
          rImg.data[idx] = rImg.data[idx + 1] = rImg.data[idx + 2] = Math.round(216 + (n1 - 0.5) * 28);
          heights[y * w + x] = crag * 0.7 + n1 * 0.3;
        } else {
          // Wind-rippled desert sand
          const ripple = Math.sin(v * Math.PI * 18 + Math.sin(u * Math.PI * 4) * 1.8) * 0.5 + 0.5;
          aImg.data[idx] = Math.round(198 + ripple * 28 + (n1 - 0.5) * 16);
          aImg.data[idx + 1] = Math.round(150 + ripple * 24 + (n1 - 0.5) * 14);
          aImg.data[idx + 2] = Math.round(98 + ripple * 18 + (n1 - 0.5) * 10);
          rImg.data[idx] = rImg.data[idx + 1] = rImg.data[idx + 2] = Math.round(224 + (n1 - 0.5) * 20);
          heights[y * w + x] = ripple * 0.72 + n1 * 0.28;
        }
        aImg.data[idx + 3] = 255;
        rImg.data[idx + 3] = 255;
      }
    }
    aCtx.putImageData(aImg, 0, 0);
    rCtx.putImageData(rImg, 0, 0);

    const repeatCount = kind === 'rock' ? 2 : 6;
    const map = new THREE.CanvasTexture(aC);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(repeatCount, repeatCount);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = this.maxAniso;

    const roughnessMap = new THREE.CanvasTexture(rC);
    roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
    roughnessMap.repeat.set(repeatCount, repeatCount);
    roughnessMap.colorSpace = THREE.NoColorSpace;

    const normalMap = buildNormalFromHeight(heights, w, h, kind === 'sand' ? 2.2 : 1.5);
    normalMap.repeat.set(repeatCount, repeatCount);

    Promise.all([
      loadPhotoImage(`./textures/${kind}/color.webp`),
      loadPhotoImage(`./textures/${kind}/roughness.webp`),
      loadPhotoImage(`./textures/${kind}/normal.webp`),
    ]).then(([colImg, roughImg, normImg]) => {
      if (colImg) {
        aCtx.drawImage(colImg, 0, 0, w, h);
        // Lighten rock albedo slightly so mountain vertex colors (snow/green/sand) stay vivid
        if (kind === 'rock') {
          aCtx.fillStyle = 'rgba(255,255,255,0.42)';
          aCtx.fillRect(0, 0, w, h);
        }
        map.needsUpdate = true;
      }
      if (roughImg) {
        rCtx.drawImage(roughImg, 0, 0, w, h);
        roughnessMap.needsUpdate = true;
      }
      if (normImg) {
        const nCanvas = normalMap.image as HTMLCanvasElement;
        const nCtx = nCanvas.getContext('2d');
        if (nCtx) {
          nCtx.drawImage(normImg, 0, 0, nCanvas.width, nCanvas.height);
          normalMap.needsUpdate = true;
        }
      }
    });

    const set: PBRTextureSet = { map, normalMap, roughnessMap };
    this.terrainCache.set(kind, set);
    return set;
  }

  public getBuildingFacadeSets(): PBRTextureSet[] {
    if (this.buildingFacadeSets) return this.buildingFacadeSets;
    const base = this.getBuildingWindowTextures();
    const styles = [
      { wall: '#1b2838', lit: ['#9be7ff', '#d8f4ff', '#65c4ff'], cols: 16, rows: 24 }, // Sleek glass skyscraper
      { wall: '#282220', lit: ['#ffdfad', '#ffc37a', '#fff1d6'], cols: 8, rows: 16 },  // Warm residential tower
      { wall: '#202630', lit: ['#ffffff', '#ffd6a5', '#bde0fe'], cols: 12, rows: 20 }, // Mixed office facade
    ];

    this.buildingFacadeSets = [base, ...styles.map((st) => {
      const w = 256;
      const h = 256;
      const [aC, aCtx] = createCanvas(w, h);
      const [eC, eCtx] = createCanvas(w, h);
      const [rC, rCtx] = createCanvas(w, h);
      aCtx.fillStyle = st.wall;
      aCtx.fillRect(0, 0, w, h);
      eCtx.fillStyle = '#000000';
      eCtx.fillRect(0, 0, w, h);
      rCtx.fillStyle = '#484848';
      rCtx.fillRect(0, 0, w, h);
      const cw = w / st.cols;
      const ch = h / st.rows;
      for (let ry = 0; ry < st.rows; ry++) {
        for (let cx = 0; cx < st.cols; cx++) {
          const rnd = hash2d(cx * 2.3 + st.cols, ry * 3.1 + st.rows);
          const px = cx * cw + 2;
          const py = ry * ch + 2;
          const pw = Math.max(2, cw - 4);
          const ph = Math.max(2, ch - 4);
          const lit = rnd < 0.42;
          aCtx.fillStyle = lit ? '#465d78' : '#10161f';
          aCtx.fillRect(px, py, pw, ph);
          rCtx.fillStyle = '#181818';
          rCtx.fillRect(px, py, pw, ph);
          if (lit) {
            eCtx.fillStyle = st.lit[Math.floor(rnd * 10) % st.lit.length];
            eCtx.globalAlpha = 0.55 + hash2d(ry, cx) * 0.4;
            eCtx.fillRect(px, py, pw, ph);
            eCtx.globalAlpha = 1;
          }
        }
      }
      const map = new THREE.CanvasTexture(aC);
      map.wrapS = map.wrapT = THREE.RepeatWrapping;
      map.colorSpace = THREE.SRGBColorSpace;
      const emissiveMap = new THREE.CanvasTexture(eC);
      emissiveMap.wrapS = emissiveMap.wrapT = THREE.RepeatWrapping;
      emissiveMap.colorSpace = THREE.SRGBColorSpace;
      const roughnessMap = new THREE.CanvasTexture(rC);
      roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
      roughnessMap.colorSpace = THREE.NoColorSpace;
      return { map, emissiveMap, roughnessMap, normalMap: base.normalMap };
    })];
    return this.buildingFacadeSets;
  }

  public getLightPoolTexture(): THREE.CanvasTexture {
    if (this.lightPoolTex) return this.lightPoolTex;
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext('2d')!;
    const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
    grad.addColorStop(0, 'rgba(255, 224, 168, 0.55)');
    grad.addColorStop(0.45, 'rgba(255, 198, 128, 0.18)');
    grad.addColorStop(1, 'rgba(255, 180, 90, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    this.lightPoolTex = tex;
    return tex;
  }

  public dispose(): void {
    const disposeSet = (s: PBRTextureSet | null) => {
      if (!s) return;
      s.map.dispose();
      s.normalMap.dispose();
      s.roughnessMap.dispose();
      s.emissiveMap?.dispose();
    };
    this.asphaltCache.forEach(disposeSet);
    this.asphaltCache.clear();
    this.terrainCache.forEach(disposeSet);
    this.terrainCache.clear();
    disposeSet(this.concreteSet);
    disposeSet(this.guardrailSet);
    disposeSet(this.tunnelTileSet);
    disposeSet(this.buildingWindowSet);
    this.buildingFacadeSets?.forEach((s, i) => { if (i > 0) disposeSet(s); });
    this.lightPoolTex?.dispose();
    this.signCache.forEach((t) => t.dispose());
    this.signCache.clear();
    this.billboardTextures?.forEach((t) => t.dispose());
  }
}
