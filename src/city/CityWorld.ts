import * as THREE from 'three';
import type { CityMapId } from '../types';
import { CityTextures } from './CityTextures';

export interface RoadAxis {
  coord: number; // centerline x or z
  width: number; // total road width
  kind: 'bypass' | 'boulevard' | 'bazaar' | 'gali';
  labelTokyo: string;
  labelJaipur: string;
}

export interface BuildingCollider {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export interface TrafficSignalNode {
  x: number;
  z: number;
  phaseOffset: number;
  nsRedMat: THREE.MeshBasicMaterial;
  nsYellowMat: THREE.MeshBasicMaterial;
  nsGreenMat: THREE.MeshBasicMaterial;
  ewRedMat: THREE.MeshBasicMaterial;
  ewYellowMat: THREE.MeshBasicMaterial;
  ewGreenMat: THREE.MeshBasicMaterial;
  nsState: 'green' | 'yellow' | 'red';
  ewState: 'green' | 'yellow' | 'red';
}

export interface CitySpeedBreaker {
  x: number;
  z: number;
  halfW: number;
  halfD: number;
  height: number;
}

export const CITY_HALF = 360;
export const ROAD_AXES: RoadAxis[] = [
  { coord: -300, width: 28, kind: 'bypass', labelTokyo: 'WANGAN RING BYPASS', labelJaipur: 'JAIPUR RING BYPASS' },
  { coord: -180, width: 20, kind: 'boulevard', labelTokyo: 'GINZA BOULEVARD', labelJaipur: 'MI ROAD BOULEVARD' },
  { coord: -60, width: 17, kind: 'bazaar', labelTokyo: 'SHIBUYA BAZAAR', labelJaipur: 'JOHARI BAZAAR' },
  { coord: 60, width: 17, kind: 'boulevard', labelTokyo: 'SHINJUKU AVENUE', labelJaipur: 'HAWA MAHAL ROAD' },
  { coord: 180, width: 9.5, kind: 'gali', labelTokyo: 'AKIBA BACK ALLEY (GALI)', labelJaipur: 'OLD CITY GALI' },
  { coord: 300, width: 28, kind: 'bypass', labelTokyo: 'SHUTO OUTER BYPASS', labelJaipur: 'SANGANER BYPASS' },
];

function hash(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}

/**
 * Full drivable open-grid City World for Tokyo City & Jaipur City (Pink City):
 * - 6x6 road network with Outer Ring Bypass, Boulevards, Bazaar Markets, and narrow Galiyas!
 * - Working Red / Yellow / Green traffic signals at every major Choraha!
 * - Iconic Landmarks (Tokyo Radio Tower + Shibuya Scramble vs Hawa Mahal + Tripolia Gates + Aravalli Hills)!
 * - Exact AABB building colliders & live minimap radar drawer!
 */
export class CityWorld {
  public readonly cityId: CityMapId;
  public readonly root = new THREE.Group();
  public readonly colliders: BuildingCollider[] = [];
  public readonly signals: TrafficSignalNode[] = [];
  public readonly speedBreakers: CitySpeedBreaker[] = [];
  private textures: CityTextures;
  private signalClock = 0;

  constructor(cityId: CityMapId, textures: CityTextures) {
    this.cityId = cityId;
    this.textures = textures;
    this.buildWorld();
  }

  private buildWorld(): void {
    const isJaipur = this.cityId === 'jaipur_city';

    // 1) Ground base plane
    const groundMat = new THREE.MeshStandardMaterial({
      color: isJaipur ? '#c49678' : '#252a34',
      roughness: 0.94,
    });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(CITY_HALF * 3.4, CITY_HALF * 3.4), groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.08;
    ground.receiveShadow = true;
    this.root.add(ground);

    // 2) Road strips along both X and Z axes (Bypass, Boulevards, Bazaar, Narrow Gali!)
    const roadTex = isJaipur ? this.textures.jaipurAsphalt : this.textures.tokyoAsphalt;
    const roadMatX = new THREE.MeshStandardMaterial({ map: roadTex, roughness: isJaipur ? 0.85 : 0.52, metalness: isJaipur ? 0.05 : 0.18 });
    const roadMatZ = new THREE.MeshStandardMaterial({ map: roadTex, roughness: isJaipur ? 0.85 : 0.52, metalness: isJaipur ? 0.05 : 0.18 });

    const totalLen = CITY_HALF * 2 - 40;
    for (const ax of ROAD_AXES) {
      // Road running along Z (fixed X = ax.coord)
      const gZ = new THREE.PlaneGeometry(ax.width, totalLen);
      gZ.rotateX(-Math.PI / 2);
      const mZ = new THREE.Mesh(gZ, roadMatZ);
      mZ.position.set(ax.coord, 0.01, 0);
      mZ.receiveShadow = true;
      this.root.add(mZ);

      // Road running along X (fixed Z = ax.coord)
      const gX = new THREE.PlaneGeometry(ax.width, totalLen);
      gX.rotateX(-Math.PI / 2);
      gX.rotateY(Math.PI / 2);
      const mX = new THREE.Mesh(gX, roadMatX);
      mX.position.set(0, 0.015, ax.coord);
      mX.receiveShadow = true;
      this.root.add(mX);
    }

    // 3) Outer Ring Guardrail Perimeter Walls (keeps car cleanly inside city!)
    const wallMat = new THREE.MeshStandardMaterial({ color: isJaipur ? '#b86254' : '#475569', roughness: 0.78 });
    const bound = 336;
    for (const s of [-1, 1]) {
      const wN = new THREE.Mesh(new THREE.BoxGeometry(bound * 2, 2.2, 2.0), wallMat);
      wN.position.set(0, 1.1, s * bound);
      const wE = new THREE.Mesh(new THREE.BoxGeometry(2.0, 2.2, bound * 2), wallMat);
      wE.position.set(s * bound, 1.1, 0);
      this.root.add(wN, wE);
    }

    // 4) Intersections (Choraha): Zebra Crossings + Working Red/Yellow/Green Traffic Lights!
    const crossMat = new THREE.MeshBasicMaterial({ map: this.textures.crossingTex });
    const scrambleMat = new THREE.MeshBasicMaterial({ map: this.textures.scrambleTex });
    const poleMat = new THREE.MeshStandardMaterial({ color: '#1e293b', metalness: 0.65, roughness: 0.4 });
    const lampMat = new THREE.MeshBasicMaterial({ color: isJaipur ? '#ffd580' : '#bae6fd' });

    for (let xi = 0; xi < ROAD_AXES.length; xi++) {
      for (let zi = 0; zi < ROAD_AXES.length; zi++) {
        const axX = ROAD_AXES[xi];
        const axZ = ROAD_AXES[zi];
        const ix = axX.coord;
        const iz = axZ.coord;

        // Crosswalk overlay tile
        const isScramble = !isJaipur && ix === -60 && iz === -60;
        const cSize = Math.max(axX.width, axZ.width) + 0.5;
        const cMesh = new THREE.Mesh(new THREE.PlaneGeometry(cSize, cSize), isScramble ? scrambleMat : crossMat);
        cMesh.rotation.x = -Math.PI / 2;
        cMesh.position.set(ix, 0.03, iz);
        this.root.add(cMesh);

        // Place active Traffic Signal lights at major Boulevards & Bazaar Chorahas!
        const major = axX.kind !== 'bypass' && axZ.kind !== 'bypass' && axX.kind !== 'gali' && axZ.kind !== 'gali';
        if (major) {
          this.addTrafficSignalIntersection(ix, iz, Math.max(axX.width, axZ.width) * 0.5 + 1.2, (xi + zi) * 3.1, poleMat);
        }

        // Badi Chaupar circular heritage fountain monument in Jaipur at (-60, 60)!
        if (isJaipur && ix === -60 && iz === 60) {
          const base = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.6, 0.6, 20), new THREE.MeshStandardMaterial({ color: '#d47c6d', roughness: 0.8 }));
          base.position.set(ix, 0.3, iz);
          const col = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.85, 5.2, 12), new THREE.MeshStandardMaterial({ color: '#f8ead5', roughness: 0.6 }));
          col.position.set(ix, 2.8, iz);
          const dome = new THREE.Mesh(new THREE.SphereGeometry(1.1, 12, 10), new THREE.MeshStandardMaterial({ color: '#f59e0b', metalness: 0.6, roughness: 0.3 }));
          dome.position.set(ix, 5.6, iz);
          this.root.add(base, col, dome);
          this.colliders.push({ minX: ix - 3.3, maxX: ix + 3.3, minZ: iz - 3.3, maxZ: iz + 3.3 });
        }
      }
    }

    // 5) Populate every City Block inside the grid with realistic buildings, shops, bazaars & alleys!
    const sidewalkMat = new THREE.MeshStandardMaterial({
      map: isJaipur ? this.textures.sidewalkJaipur : this.textures.sidewalkTokyo,
      roughness: 0.88,
    });
    const tokyoShopMat = new THREE.MeshStandardMaterial({
      map: this.textures.tokyoShopfront,
      emissive: '#ffffff',
      emissiveMap: this.textures.tokyoShopfront,
      emissiveIntensity: 0.72,
      roughness: 0.38,
      metalness: 0.45,
    });
    const jaipurWallMat = new THREE.MeshStandardMaterial({ map: this.textures.jaipurPinkWall, roughness: 0.86 });
    const jaipurBazaarMat = new THREE.MeshStandardMaterial({ map: this.textures.jaipurBazaarFront, roughness: 0.82 });
    const roofMat = new THREE.MeshStandardMaterial({ color: isJaipur ? '#b86255' : '#1e2430', roughness: 0.85 });

    for (let xi = 0; xi < ROAD_AXES.length - 1; xi++) {
      for (let zi = 0; zi < ROAD_AXES.length - 1; zi++) {
        const axL = ROAD_AXES[xi];
        const axR = ROAD_AXES[xi + 1];
        const axT = ROAD_AXES[zi];
        const axB = ROAD_AXES[zi + 1];

        const minX = axL.coord + axL.width * 0.5 + 1.5;
        const maxX = axR.coord - axR.width * 0.5 - 1.5;
        const minZ = axT.coord + axT.width * 0.5 + 1.5;
        const maxZ = axB.coord - axB.width * 0.5 - 1.5;
        const bw = maxX - minX;
        const bd = maxZ - minZ;
        const cx = (minX + maxX) * 0.5;
        const cz = (minZ + maxZ) * 0.5;

        // Raised sidewalk slab
        const sw = new THREE.Mesh(new THREE.BoxGeometry(bw + 2.2, 0.22, bd + 2.2), sidewalkMat);
        sw.position.set(cx, 0.11, cz);
        sw.receiveShadow = true;
        this.root.add(sw);

        // Streetlamps along block corners
        for (const sx of [minX + 1.5, maxX - 1.5]) {
          for (const sz of [minZ + 1.5, maxZ - 1.5]) {
            const p = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 7.2, 6), poleMat);
            p.position.set(sx, 3.6, sz);
            const h = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.18, 0.45), lampMat);
            h.position.set(sx, 7.2, sz);
            this.root.add(p, h);
          }
        }

        // Iconic central landmark blocks!
        if (xi === 2 && zi === 2) {
          if (isJaipur) this.buildHawaMahalLandmark(cx, cz);
          else this.buildTokyoTowerLandmark(cx, cz);
          this.colliders.push({ minX: minX + 4, maxX: maxX - 4, minZ: minZ + 4, maxZ: maxZ - 4 });
          continue;
        }

        const isBazaarBlock = axL.kind === 'bazaar' || axR.kind === 'bazaar' || axT.kind === 'bazaar' || axB.kind === 'bazaar';
        const isGaliBlock = axL.kind === 'gali' || axR.kind === 'gali' || axT.kind === 'gali' || axB.kind === 'gali';

        // Subdivide each city block into 2x2 realistic buildings with shop awnings & signs!
        const gap = 3.0;
        const subW = (bw - gap * 3) * 0.5;
        const subD = (bd - gap * 3) * 0.5;
        for (let sx = 0; sx < 2; sx++) {
          for (let sz = 0; sz < 2; sz++) {
            const r = hash(xi * 17 + zi * 31 + sx * 7 + sz * 13);
            const bx = minX + gap + subW * 0.5 + sx * (subW + gap);
            const bz = minZ + gap + subD * 0.5 + sz * (subD + gap);
            const h = isJaipur
              ? (isBazaarBlock ? 11 + r * 8 : isGaliBlock ? 10 + r * 12 : 14 + r * 20)
              : (isBazaarBlock ? 18 + r * 22 : isGaliBlock ? 12 + r * 16 : 24 + r * 58);

            const bMat = isJaipur ? (isBazaarBlock ? jaipurBazaarMat : jaipurWallMat) : tokyoShopMat;
            const bMesh = new THREE.Mesh(new THREE.BoxGeometry(subW, h, subD), bMat);
            bMesh.position.set(bx, h * 0.5, bz);
            bMesh.castShadow = true;
            bMesh.receiveShadow = true;
            this.root.add(bMesh);

            // Rooftop parapet / chhatri dome (Jaipur) or penthouse AC unit (Tokyo)
            const roof = new THREE.Mesh(new THREE.BoxGeometry(subW * 0.96, 0.8, subD * 0.96), roofMat);
            roof.position.set(bx, h + 0.4, bz);
            this.root.add(roof);

            if (isJaipur && r > 0.55) {
              const dome = new THREE.Mesh(new THREE.SphereGeometry(2.2, 10, 8), new THREE.MeshStandardMaterial({ color: '#f8ead5', roughness: 0.6 }));
              dome.position.set(bx, h + 2.0, bz);
              this.root.add(dome);
            } else if (!isJaipur && (isBazaarBlock || isGaliBlock)) {
              const signTex = this.textures.tokyoNeonSigns[Math.floor(r * this.textures.tokyoNeonSigns.length)];
              const sign = new THREE.Mesh(new THREE.BoxGeometry(0.4, 7.5, 3.2), new THREE.MeshBasicMaterial({ map: signTex }));
              sign.position.set(bx + (sx === 0 ? -subW * 0.5 - 0.5 : subW * 0.5 + 0.5), 7.5 + r * 6, bz);
              this.root.add(sign);
            }

            // Colorful Jaipur Bazaar cloth awnings along shopfronts!
            if (isJaipur && isBazaarBlock) {
              const awColor = this.textures.shopAwningColors[Math.floor(r * this.textures.shopAwningColors.length)];
              const aw = new THREE.Mesh(new THREE.BoxGeometry(subW * 0.85, 0.25, 2.8), new THREE.MeshStandardMaterial({ color: awColor, roughness: 0.9 }));
              aw.position.set(bx, 4.1, bz + (sz === 0 ? -subD * 0.5 - 1.2 : subD * 0.5 + 1.2));
              aw.rotation.x = sz === 0 ? -0.22 : 0.22;
              this.root.add(aw);
            }

            this.colliders.push({
              minX: bx - subW * 0.5,
              maxX: bx + subW * 0.5,
              minZ: bz - subD * 0.5,
              maxZ: bz + subD * 0.5,
            });
          }
        }
      }
    }

    // 6) Jaipur Drive-Through Iconic Heritage Gates (Tripolia / Sanganeri Gate style!)
    if (isJaipur) {
      this.buildJaipurGate(-60, -120, false);
      this.buildJaipurGate(-60, 120, false);
      this.buildJaipurGate(0, 60, true);
      // Distant Aravalli Hills framing Jaipur outside the ring bypass!
      const hillMat = new THREE.MeshStandardMaterial({ color: '#8f7254', roughness: 0.96, flatShading: true });
      for (let i = 0; i < 20; i++) {
        const ang = (i / 20) * Math.PI * 2;
        const r = 460 + hash(i) * 90;
        const h = 48 + hash(i * 3) * 65;
        const hill = new THREE.Mesh(new THREE.ConeGeometry(85, h, 8), hillMat);
        hill.position.set(Math.cos(ang) * r, h * 0.42 - 6, Math.sin(ang) * r);
        this.root.add(hill);
      }
    }

    // 7) Speed Breakers on Bazaars & Gali lanes so cars can bounce & fly inside the city too!
    const sbMat = new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.5, emissive: '#eab308', emissiveIntensity: 0.22 });
    const breakerSpots = [
      { x: -60, z: 0, w: 16, d: 3.6 },
      { x: 0, z: -60, w: 3.6, d: 16 },
      { x: 180, z: 0, w: 9, d: 3.4 },
      { x: 0, z: 180, w: 3.4, d: 9 },
      { x: -180, z: 120, w: 19, d: 3.8 },
    ];
    for (const sp of breakerSpots) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(sp.w, 0.36, sp.d), sbMat);
      m.position.set(sp.x, 0.16, sp.z);
      this.root.add(m);
      this.speedBreakers.push({ x: sp.x, z: sp.z, halfW: sp.w * 0.5, halfD: sp.d * 0.5, height: 0.4 });
    }
  }

  private addTrafficSignalIntersection(ix: number, iz: number, offset: number, phaseOffset: number, poleMat: THREE.Material): void {
    const mk = () => new THREE.MeshBasicMaterial({ color: '#222' });
    const node: TrafficSignalNode = {
      x: ix, z: iz, phaseOffset,
      nsRedMat: mk(), nsYellowMat: mk(), nsGreenMat: mk(),
      ewRedMat: mk(), ewYellowMat: mk(), ewGreenMat: mk(),
      nsState: 'green', ewState: 'red',
    };

    const addPole = (px: number, pz: number, isNS: boolean, rotY: number) => {
      const g = new THREE.Group();
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 6.2, 6), poleMat);
      post.position.y = 3.1;
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.45, 0.45), poleMat);
      box.position.y = 5.4;
      const rM = isNS ? node.nsRedMat : node.ewRedMat;
      const yM = isNS ? node.nsYellowMat : node.ewYellowMat;
      const gM = isNS ? node.nsGreenMat : node.ewGreenMat;
      const lR = new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 8), rM);
      lR.position.set(0, 5.82, 0.24);
      const lY = new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 8), yM);
      lY.position.set(0, 5.40, 0.24);
      const lG = new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 8), gM);
      lG.position.set(0, 4.98, 0.24);
      g.add(post, box, lR, lY, lG);
      g.position.set(px, 0, pz);
      g.rotation.y = rotY;
      this.root.add(g);
    };

    addPole(ix + offset, iz + offset, true, Math.PI);
    addPole(ix - offset, iz - offset, true, 0);
    addPole(ix + offset, iz - offset, false, -Math.PI / 2);
    addPole(ix - offset, iz + offset, false, Math.PI / 2);
    this.signals.push(node);
  }

  private buildTokyoTowerLandmark(cx: number, cz: number): void {
    // Iconic Red & White Lattice Radio Tower rising over Tokyo City!
    const g = new THREE.Group();
    const redMat = new THREE.MeshStandardMaterial({ color: '#e11d48', metalness: 0.48, roughness: 0.4 });
    const whiteMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', metalness: 0.42, roughness: 0.35 });
    const base = new THREE.Mesh(new THREE.ConeGeometry(24, 52, 4), redMat);
    base.position.y = 26;
    base.rotation.y = Math.PI / 4;
    const midDeck = new THREE.Mesh(new THREE.BoxGeometry(18, 6, 18), whiteMat);
    midDeck.position.y = 48;
    const upper = new THREE.Mesh(new THREE.ConeGeometry(10, 56, 4), whiteMat);
    upper.position.y = 76;
    upper.rotation.y = Math.PI / 4;
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 2.2, 34, 8), redMat);
    spire.position.y = 114;
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(2.4, 10, 10), new THREE.MeshBasicMaterial({ color: '#ff3b3b' }));
    beacon.position.y = 132;
    g.add(base, midDeck, upper, spire, beacon);
    g.position.set(cx, 0, cz);
    this.root.add(g);
  }

  private buildHawaMahalLandmark(cx: number, cz: number): void {
    // Iconic multi-tiered Jaipur Pink Sandstone Palace with honeycomb jharokhas!
    const g = new THREE.Group();
    const hmMat = new THREE.MeshStandardMaterial({ map: this.textures.hawaMahalFacade, roughness: 0.78 });
    const pinkMat = new THREE.MeshStandardMaterial({ color: '#cf7466', roughness: 0.85 });
    const creamMat = new THREE.MeshStandardMaterial({ color: '#f8ead5', roughness: 0.65 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(58, 34, 24), hmMat);
    body.position.y = 17;
    const tier2 = new THREE.Mesh(new THREE.BoxGeometry(42, 12, 16), hmMat);
    tier2.position.y = 40;
    const crown = new THREE.Mesh(new THREE.BoxGeometry(22, 8, 12), pinkMat);
    crown.position.y = 50;
    for (const ox of [-20, 0, 20]) {
      const chhatri = new THREE.Mesh(new THREE.SphereGeometry(3.8, 12, 8), creamMat);
      chhatri.position.set(ox, ox === 0 ? 56 : 47, 0);
      g.add(chhatri);
    }
    g.add(body, tier2, crown);
    g.position.set(cx, 0, cz);
    this.root.add(g);
  }

  private buildJaipurGate(x: number, z: number, alongX: boolean): void {
    const g = new THREE.Group();
    const pinkMat = new THREE.MeshStandardMaterial({ color: '#c96f61', roughness: 0.82 });
    const creamMat = new THREE.MeshStandardMaterial({ color: '#f8ead5', roughness: 0.65 });
    for (const s of [-1, 1]) {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(4.2, 15, 5.2), pinkMat);
      pillar.position.set(s * 10.5, 7.5, 0);
      g.add(pillar);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(1.8, 10, 8), creamMat);
      cap.position.set(s * 10.5, 16.5, 0);
      g.add(cap);
    }
    const archTop = new THREE.Mesh(new THREE.BoxGeometry(25.2, 5.2, 5.2), pinkMat);
    archTop.position.set(0, 12.8, 0);
    const centerDome = new THREE.Mesh(new THREE.SphereGeometry(2.6, 12, 8), creamMat);
    centerDome.position.set(0, 16.8, 0);
    g.add(archTop, centerDome);
    g.position.set(x, 0, z);
    if (alongX) g.rotation.y = Math.PI / 2;
    this.root.add(g);
  }

  public update(dt: number): void {
    this.signalClock += dt;
    const cycle = 24;
    for (const sig of this.signals) {
      const t = (this.signalClock + sig.phaseOffset) % cycle;
      if (t < 9.5) { sig.nsState = 'green'; sig.ewState = 'red'; }
      else if (t < 12.0) { sig.nsState = 'yellow'; sig.ewState = 'red'; }
      else if (t < 21.5) { sig.nsState = 'red'; sig.ewState = 'green'; }
      else { sig.nsState = 'red'; sig.ewState = 'yellow'; }

      sig.nsRedMat.color.set(sig.nsState === 'red' ? '#ff2a2a' : '#2c1010');
      sig.nsYellowMat.color.set(sig.nsState === 'yellow' ? '#facc15' : '#2c2610');
      sig.nsGreenMat.color.set(sig.nsState === 'green' ? '#22c55e' : '#0f2c18');

      sig.ewRedMat.color.set(sig.ewState === 'red' ? '#ff2a2a' : '#2c1010');
      sig.ewYellowMat.color.set(sig.ewState === 'yellow' ? '#facc15' : '#2c2610');
      sig.ewGreenMat.color.set(sig.ewState === 'green' ? '#22c55e' : '#0f2c18');
    }
  }

  public getZoneAt(x: number, z: number): string {
    const isJaipur = this.cityId === 'jaipur_city';
    for (const ax of ROAD_AXES) {
      if (Math.abs(x - ax.coord) <= ax.width * 0.6) return isJaipur ? ax.labelJaipur : ax.labelTokyo;
    }
    for (const ax of ROAD_AXES) {
      if (Math.abs(z - ax.coord) <= ax.width * 0.6) return isJaipur ? ax.labelJaipur : ax.labelTokyo;
    }
    return isJaipur ? 'PINK CITY CHOWK' : 'TOKYO PLAZA';
  }

  public getNearestSignalState(x: number, z: number, yaw: number): 'red' | 'yellow' | 'green' | null {
    const fx = -Math.sin(yaw);
    const fz = -Math.cos(yaw);
    const movingNS = Math.abs(fz) > Math.abs(fx);
    for (const sig of this.signals) {
      const dx = sig.x - x;
      const dz = sig.z - z;
      const d = Math.hypot(dx, dz);
      if (d < 36 && d > 8) {
        const dot = (dx * fx + dz * fz) / d;
        if (dot > 0.65) {
          return movingNS ? sig.nsState : sig.ewState;
        }
      }
    }
    return null;
  }

  public drawMinimap(
    ctx: CanvasRenderingContext2D,
    size: number,
    playerX: number,
    playerZ: number,
    playerYaw: number,
    trafficPoints: { x: number; z: number }[]
  ): void {
    const isJaipur = this.cityId === 'jaipur_city';
    ctx.clearRect(0, 0, size, size);
    ctx.fillStyle = isJaipur ? 'rgba(54, 28, 24, 0.86)' : 'rgba(9, 13, 22, 0.86)';
    ctx.fillRect(0, 0, size, size);

    const toM = (v: number) => ((v + CITY_HALF) / (CITY_HALF * 2)) * size;

    // Draw roads
    for (const ax of ROAD_AXES) {
      const px = toM(ax.coord);
      const pw = Math.max(2, (ax.width / (CITY_HALF * 2)) * size);
      ctx.fillStyle = ax.kind === 'bypass' ? '#94a3b8' : ax.kind === 'bazaar' ? (isJaipur ? '#f472b6' : '#38bdf8') : ax.kind === 'gali' ? '#fbbf24' : '#475569';
      ctx.fillRect(px - pw * 0.5, 0, pw, size);
      ctx.fillRect(0, px - pw * 0.5, size, pw);
    }

    // Draw live signal dots!
    for (const sig of this.signals) {
      ctx.fillStyle = sig.nsState === 'red' ? '#ef4444' : sig.nsState === 'yellow' ? '#facc15' : '#22c55e';
      ctx.beginPath();
      ctx.arc(toM(sig.x), toM(sig.z), 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Traffic blips
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    for (const tp of trafficPoints) {
      ctx.fillRect(toM(tp.x) - 1, toM(tp.z) - 1, 2.2, 2.2);
    }

    // Player directional arrow
    const px = toM(playerX);
    const pz = toM(playerZ);
    ctx.save();
    ctx.translate(px, pz);
    ctx.rotate(-playerYaw);
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.moveTo(0, -5);
    ctx.lineTo(4, 4);
    ctx.lineTo(0, 2);
    ctx.lineTo(-4, 4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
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
