import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import type { CarSpec, PaintFinish, PaintSelection } from '../types';

export interface DamageZones {
  front: number; // 0..1
  rear: number;
  left: number;
  right: number;
  total: number;
}

export interface VehicleRig {
  root: THREE.Group;
  bodyGroup: THREE.Group;
  bodyMesh: THREE.Mesh | null;
  bodyOrigPositions: Float32Array | null;
  wingGroup: THREE.Group | null;
  stripeGroup: THREE.Group | null;
  underglowMesh: THREE.Mesh | null;
  glassMaterial: THREE.MeshPhysicalMaterial | null;
  scrapeDecals: THREE.Mesh[];
  damage: DamageZones;
  bodyMaterials: THREE.MeshPhysicalMaterial[];
  wheelPivots: { fl: THREE.Group; fr: THREE.Group; rl: THREE.Group; rr: THREE.Group };
  wheelSpinners: { fl: THREE.Object3D; fr: THREE.Object3D; rl: THREE.Object3D; rr: THREE.Object3D };
  wheelMaterials: THREE.MeshStandardMaterial[];
  caliperMaterials: THREE.MeshStandardMaterial[];
  brakeDiscMaterials: THREE.MeshStandardMaterial[];
  steeringWheel: THREE.Object3D;
  headlightMeshes: THREE.Mesh[];
  headlightMaterials: THREE.MeshStandardMaterial[];
  brakeLightMaterials: THREE.MeshStandardMaterial[];
  headlightBeams: THREE.SpotLight[];
  headlightCones: THREE.Mesh[];
  exhaustTips: THREE.Object3D[];
  nitroFlames: THREE.Mesh[];
  exteriorCabinMeshes: THREE.Object3D[];
  cockpitOnlyMeshes: THREE.Object3D[];
  cockpitAnchor: THREE.Object3D;
  dashSpeedCanvas: HTMLCanvasElement;
  dashSpeedCtx: CanvasRenderingContext2D;
  dashSpeedTexture: THREE.CanvasTexture;
  spec: CarSpec;
}

interface CrossSection {
  z: number;
  halfWBottom: number;
  halfWMid: number;
  halfWTop: number;
  yBottom: number;
  yMid: number;
  yTop: number;
  crown: number;
}

function buildSculptedLoftGeometry(stations: CrossSection[], radialSegs = 28): THREE.BufferGeometry {
  const numStations = stations.length;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let si = 0; si < numStations; si++) {
    const st = stations[si];
    const v = si / (numStations - 1);

    for (let ri = 0; ri <= radialSegs; ri++) {
      const u = ri / radialSegs;
      const a = u * Math.PI * 2;
      const sx = Math.sin(a);
      const cy = Math.cos(a);
      let x = 0;
      let y = 0;

      if (cy >= 0) {
        const ease = Math.pow(cy, 0.7);
        const w = st.halfWMid * (1 - ease * 0.25) + st.halfWTop * (ease * 0.25);
        x = Math.sign(sx) * Math.pow(Math.abs(sx), 0.74) * w;
        const arch = (1 - Math.abs(sx)) * st.crown;
        y = st.yMid + Math.pow(cy, 0.62) * (st.yTop - st.yMid) + arch * cy;
      } else {
        const tBot = -cy;
        const ease = Math.pow(tBot, 0.85);
        const w = st.halfWMid * (1 - ease * 0.14) + st.halfWBottom * (ease * 0.14);
        x = Math.sign(sx) * Math.pow(Math.abs(sx), 0.78) * w;
        y = st.yMid - Math.pow(tBot, 0.74) * (st.yMid - st.yBottom);
      }

      positions.push(x, y, st.z);
      uvs.push(u, v);
    }
  }

  const ringStride = radialSegs + 1;
  for (let si = 0; si < numStations - 1; si++) {
    for (let ri = 0; ri < radialSegs; ri++) {
      const a = si * ringStride + ri;
      const b = a + 1;
      const c = a + ringStride;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  const addCap = (stationIdx: number, flip: boolean) => {
    const st = stations[stationIdx];
    const centerIdx = positions.length / 3;
    positions.push(0, (st.yBottom + st.yTop) * 0.5, st.z);
    uvs.push(0.5, 0.5);
    const base = stationIdx * ringStride;
    for (let ri = 0; ri < radialSegs; ri++) {
      if (flip) indices.push(centerIdx, base + ri + 1, base + ri);
      else indices.push(centerIdx, base + ri, base + ri + 1);
    }
  };
  addCap(0, false);
  addCap(numStations - 1, true);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 128, 18, 64, 128, 62);
  grad.addColorStop(0, 'rgba(0,0,0,0.92)');
  grad.addColorStop(0.55, 'rgba(0,0,0,0.52)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.save();
  ctx.scale(1, 2);
  ctx.fillRect(0, 0, 128, 128);
  ctx.restore();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createCarbonTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#12151a';
  ctx.fillRect(0, 0, 64, 64);
  for (let y = 0; y < 64; y += 8) {
    for (let x = 0; x < 64; x += 8) {
      ctx.fillStyle = ((x + y) / 8) % 2 === 0 ? '#242a34' : '#14171d';
      ctx.fillRect(x, y, 6, 4);
      ctx.fillStyle = ((x + y) / 8) % 2 === 0 ? '#181c23' : '#2a313c';
      ctx.fillRect(x, y + 4, 6, 4);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createScrapeTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 64;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, 128, 64);
  for (let i = 0; i < 28; i++) {
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(180,190,200,0.8)' : 'rgba(18,18,22,0.85)';
    ctx.lineWidth = 1 + Math.random() * 2.5;
    const y = 8 + Math.random() * 48;
    ctx.beginPath();
    ctx.moveTo(4 + Math.random() * 20, y);
    ctx.lineTo(75 + Math.random() * 48, y + (Math.random() - 0.5) * 14);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class VehicleLoader {
  private gltfLoader: GLTFLoader;
  private dracoLoader: DRACOLoader;
  private shadowTex: THREE.CanvasTexture;
  private carbonTex: THREE.CanvasTexture;
  private scrapeTex: THREE.CanvasTexture;

  constructor() {
    this.gltfLoader = new GLTFLoader();
    this.dracoLoader = new DRACOLoader();
    this.dracoLoader.setDecoderPath('./draco/');
    this.gltfLoader.setDRACOLoader(this.dracoLoader);
    this.shadowTex = createContactShadowTexture();
    this.carbonTex = createCarbonTexture();
    this.scrapeTex = createScrapeTexture();
  }

  public async loadVehicle(spec: CarSpec, paint?: PaintSelection): Promise<VehicleRig> {
    if (spec.glbPath && spec.glbPath.trim().length > 0) {
      try {
        const gltf = await this.gltfLoader.loadAsync(spec.glbPath);
        const rig = this.bindGLTFVehicle(gltf.scene, spec);
        this.applyPaint(rig, paint ?? {
          color: spec.defaultColor,
          finish: spec.defaultFinish,
          caliperColor: spec.defaultCaliper,
          wheelTint: spec.defaultWheelTint,
          underglowColor: '',
          windowTint: 0.86,
          spoilerStyle: 'default',
          racingStripe: spec.archetype === 'muscle_gt',
        });
        return rig;
      } catch (err) {
        console.warn(`[VehicleLoader] Failed loading ${spec.glbPath}, using procedural hypercar:`, err);
      }
    }

    const rig = spec.archetype === 'mini_van' ? this.buildMiniVan(spec) : this.buildHypercar(spec);
    this.applyPaint(rig, paint ?? {
      color: spec.defaultColor,
      finish: spec.defaultFinish,
      caliperColor: spec.defaultCaliper,
      wheelTint: spec.defaultWheelTint,
      underglowColor: '',
      windowTint: 0.86,
      spoilerStyle: 'default',
      racingStripe: spec.archetype === 'muscle_gt',
    });
    return rig;
  }

  private bindGLTFVehicle(sceneRoot: THREE.Group, spec: CarSpec): VehicleRig {
    const root = new THREE.Group();
    const bodyGroup = new THREE.Group();
    root.add(bodyGroup);
    bodyGroup.add(sceneRoot);

    const bodyMaterials: THREE.MeshPhysicalMaterial[] = [];
    const headlightMaterials: THREE.MeshStandardMaterial[] = [];
    const brakeLightMaterials: THREE.MeshStandardMaterial[] = [];

    sceneRoot.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const m of mats) {
          if (m.name === spec.nodes.bodyMaterial && m instanceof THREE.MeshPhysicalMaterial) bodyMaterials.push(m);
          else if (m.name === spec.nodes.headlights && m instanceof THREE.MeshStandardMaterial) headlightMaterials.push(m);
          else if (m.name === spec.nodes.brakeLights && m instanceof THREE.MeshStandardMaterial) brakeLightMaterials.push(m);
        }
      }
    });

    const wrapWheel = (name: string) => {
      const found = sceneRoot.getObjectByName(name) ?? new THREE.Group();
      const pivot = new THREE.Group();
      pivot.position.copy(found.position);
      found.position.set(0, 0, 0);
      pivot.add(found);
      bodyGroup.add(pivot);
      return { pivot, spinner: found };
    };
    const fl = wrapWheel(spec.nodes.wheels.fl);
    const fr = wrapWheel(spec.nodes.wheels.fr);
    const rl = wrapWheel(spec.nodes.wheels.rl);
    const rr = wrapWheel(spec.nodes.wheels.rr);
    const steeringWheel = sceneRoot.getObjectByName(spec.nodes.steeringWheel) ?? new THREE.Group();
    const cockpitAnchor = sceneRoot.getObjectByName(spec.nodes.cockpitAnchor) ?? new THREE.Object3D();
    if (!cockpitAnchor.parent) {
      cockpitAnchor.position.set(-0.34, 1.0, -0.05);
      bodyGroup.add(cockpitAnchor);
    }
    const { canvas, ctx, texture } = this.createDashCanvas();

    return {
      root,
      bodyGroup,
      bodyMesh: null,
      bodyOrigPositions: null,
      wingGroup: null,
      stripeGroup: null,
      underglowMesh: null,
      glassMaterial: null,
      scrapeDecals: [],
      damage: { front: 0, rear: 0, left: 0, right: 0, total: 0 },
      bodyMaterials,
      wheelPivots: { fl: fl.pivot, fr: fr.pivot, rl: rl.pivot, rr: rr.pivot },
      wheelSpinners: { fl: fl.spinner, fr: fr.spinner, rl: rl.spinner, rr: rr.spinner },
      wheelMaterials: [],
      caliperMaterials: [],
      brakeDiscMaterials: [],
      steeringWheel,
      headlightMeshes: [],
      headlightMaterials,
      brakeLightMaterials,
      headlightBeams: [],
      headlightCones: [],
      exhaustTips: [],
      nitroFlames: [],
      exteriorCabinMeshes: [],
      cockpitOnlyMeshes: [],
      cockpitAnchor,
      dashSpeedCanvas: canvas,
      dashSpeedCtx: ctx,
      dashSpeedTexture: texture,
      spec,
    };
  }

  private createDashCanvas() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 96;
    const ctx = canvas.getContext('2d')!;
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return { canvas, ctx, texture };
  }

  public updateDashDisplay(rig: VehicleRig, speedKmh: number, gear: number, rpmRatio: number): void {
    const ctx = rig.dashSpeedCtx;
    ctx.fillStyle = '#070b12';
    ctx.fillRect(0, 0, 256, 96);
    const barW = Math.round(232 * Math.min(1, Math.max(0, rpmRatio)));
    ctx.fillStyle = '#182233';
    ctx.fillRect(12, 10, 232, 10);
    ctx.fillStyle = rpmRatio > 0.88 ? '#ff3a3a' : rpmRatio > 0.65 ? '#ffaa2b' : '#28d8ff';
    ctx.fillRect(12, 10, barW, 10);
    ctx.fillStyle = '#f4f8ff';
    ctx.font = 'bold 50px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(Math.round(speedKmh).toString(), 170, 74);
    ctx.fillStyle = '#7a90b0';
    ctx.font = 'bold 14px Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('KM/H', 176, 52);
    ctx.fillStyle = '#ffb347';
    ctx.font = 'bold 30px "Chakra Petch", sans-serif';
    ctx.fillText(gear <= 0 ? 'N' : `G${gear}`, 176, 80);
    rig.dashSpeedTexture.needsUpdate = true;
  }

  /**
   * Builds signature Bugatti Chiron SS / Tourbillon & Lamborghini Revuelto / Huracan STO inspired hypercars!
   * Includes real-time vertex-dent crash damage & scrape decal system.
   */
  private buildHypercar(spec: CarSpec): VehicleRig {
    const root = new THREE.Group();
    const bodyGroup = new THREE.Group();
    root.add(bodyGroup);

    const { length: L, width: W, height: H } = spec.dimensions;
    const hw = W * 0.5;
    const hl = L * 0.5;
    const isHyperCurve = spec.archetype === 'hyper_curve';
    const isWedge = spec.archetype === 'wedge_v12';
    const isTrack = spec.archetype === 'track_gt';
    const isJdm = spec.archetype === 'jdm_coupe';
    const isMuscle = spec.archetype === 'muscle_gt';

    const isBugatti = isHyperCurve;
    const isLambo = isWedge || isTrack;
    const isHuracanSTO = isTrack;
    const isRevuelto = isWedge;
    const isChiron = isHyperCurve && !spec.isElectric;

    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: spec.defaultColor,
      metalness: 0.88,
      roughness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.025,
      reflectivity: 1.0,
      envMapIntensity: 1.85,
    });
    const darkTwoToneMat = new THREE.MeshPhysicalMaterial({
      color: '#11151d',
      metalness: 0.72,
      roughness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      envMapIntensity: 1.5,
    });
    const carbonMat = new THREE.MeshStandardMaterial({
      map: this.carbonTex,
      color: '#1b1f27',
      metalness: 0.44,
      roughness: 0.30,
      envMapIntensity: 1.25,
    });
    const chromeMat = new THREE.MeshStandardMaterial({
      color: '#e5ecf6',
      metalness: 0.96,
      roughness: 0.10,
    });
    const ventMat = new THREE.MeshStandardMaterial({ color: '#090b0f', metalness: 0.3, roughness: 0.72 });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: '#09111f',
      metalness: 0.38,
      roughness: 0.03,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      transparent: true,
      opacity: 0.92,
      envMapIntensity: 2.2,
    });
    const headlightMat = new THREE.MeshStandardMaterial({
      color: '#f5fbff',
      emissive: '#dff2ff',
      emissiveIntensity: 4.0,
      roughness: 0.08,
    });
    const brakeLightMat = new THREE.MeshStandardMaterial({
      color: '#7a0a10',
      emissive: '#ff1b2d',
      emissiveIntensity: 3.2,
      roughness: 0.14,
    });
    const wheelMat = new THREE.MeshStandardMaterial({
      color: spec.defaultWheelTint,
      metalness: 0.92,
      roughness: 0.18,
      envMapIntensity: 1.6,
    });
    const tireMat = new THREE.MeshStandardMaterial({ color: '#14161a', metalness: 0.06, roughness: 0.78 });
    const caliperMat = new THREE.MeshStandardMaterial({ color: spec.defaultCaliper, metalness: 0.55, roughness: 0.24 });
    const discMat = new THREE.MeshStandardMaterial({ color: '#8f98a6', metalness: 0.92, roughness: 0.22, emissive: '#ff4a00', emissiveIntensity: 0 });

    // === 1) SCULPTED BODYWORK (Distinct Bugatti Rounded Muscle vs Lamborghini Sharp Stealth Wedge!) ===
    const deckH = isBugatti ? 0.88 : 0.80;
    const noseH = isBugatti ? 0.48 : 0.40;
    const waist = isBugatti ? 0.92 : 0.87;

    const lowerStations: CrossSection[] = [
      { z: -hl,          halfWBottom: hw * 0.76, halfWMid: hw * 0.82, halfWTop: hw * (isBugatti ? 0.68 : 0.72), yBottom: 0.19, yMid: 0.30, yTop: noseH, crown: isBugatti ? 0.06 : 0.02 },
      { z: -hl + 0.36,   halfWBottom: hw * 0.93, halfWMid: hw * 0.98, halfWTop: hw * 0.88, yBottom: 0.17, yMid: 0.40, yTop: noseH + 0.14, crown: isBugatti ? 0.07 : 0.03 },
      { z: -hl + 0.98,   halfWBottom: hw * 0.98, halfWMid: hw * 1.05, halfWTop: hw * 0.95, yBottom: 0.17, yMid: 0.52, yTop: deckH - 0.11, crown: 0.05 }, // flared front fenders
      { z: -0.78,        halfWBottom: hw * 0.92, halfWMid: hw * 0.96, halfWTop: hw * 0.88, yBottom: 0.17, yMid: 0.52, yTop: deckH - 0.05, crown: 0.04 },
      { z: 0.0,          halfWBottom: hw * waist, halfWMid: hw * (waist + 0.03), halfWTop: hw * 0.88, yBottom: 0.17, yMid: 0.52, yTop: deckH - 0.03, crown: 0.03 }, // pinched aero waist
      { z: 0.88,         halfWBottom: hw * 1.0,  halfWMid: hw * 1.08, halfWTop: hw * 0.99, yBottom: 0.18, yMid: 0.55, yTop: deckH + 0.03, crown: 0.04 }, // wide muscular rear haunch
      { z: hl - 0.52,    halfWBottom: hw * 0.98, halfWMid: hw * 1.04, halfWTop: hw * 0.96, yBottom: 0.21, yMid: 0.54, yTop: deckH - 0.01, crown: 0.03 },
      { z: hl - 0.08,    halfWBottom: hw * 0.90, halfWMid: hw * 0.96, halfWTop: hw * 0.88, yBottom: 0.25, yMid: 0.50, yTop: deckH - 0.08, crown: 0.02 },
      { z: hl,           halfWBottom: hw * 0.86, halfWMid: hw * 0.90, halfWTop: hw * 0.82, yBottom: 0.26, yMid: 0.48, yTop: deckH - 0.12, crown: 0.01 },
    ];
    const bodyGeo = buildSculptedLoftGeometry(lowerStations, isLambo ? 18 : 28);
    const bodyOrigPositions = new Float32Array((bodyGeo.getAttribute('position') as THREE.BufferAttribute).array);
    const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    bodyMesh.castShadow = true;
    bodyMesh.receiveShadow = true;
    bodyGroup.add(bodyMesh);

    // === 2) SIGNATURE BUGATTI C-LINE ARCH & HORSESHOE GRILLE ===
    if (isBugatti) {
      for (const side of [-1, 1]) {
        // Iconic chrome/bright C-line curve wrapping around the door intake!
        const cArch = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.032, 10, 24, Math.PI * 1.15), chromeMat);
        cArch.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2;
        cArch.rotation.z = side > 0 ? -Math.PI * 0.58 : -Math.PI * 0.58;
        cArch.position.set(side * (hw * 0.96), 0.56, 0.05);
        bodyGroup.add(cArch);

        // Dark rear engine bay contrast panel (Bugatti two-tone!)
        const rearPanel = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.48, 1.38), darkTwoToneMat);
        rearPanel.position.set(side * (hw * 0.95), 0.54, 0.92);
        bodyGroup.add(rearPanel);
      }

      // Signature Bugatti horseshoe front grille!
      const horseshoe = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.038, 10, 22, Math.PI * 1.2), chromeMat);
      horseshoe.rotation.z = -Math.PI * 0.1;
      horseshoe.position.set(0, 0.34, -hl - 0.01);
      const horseshoeFill = new THREE.Mesh(new THREE.CircleGeometry(0.23, 18), ventMat);
      horseshoeFill.position.set(0, 0.34, -hl - 0.02);
      horseshoeFill.rotation.y = Math.PI;
      bodyGroup.add(horseshoe, horseshoeFill);

      // Subtle dorsal spine running down Bugatti roof to rear deck!
      const spine = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.06, 1.45), chromeMat);
      spine.position.set(0, H - 0.02, 0.85);
      spine.rotation.x = 0.18;
      bodyGroup.add(spine);
    }

    // === 3) SIGNATURE TEARDROP / STEALTH CANOPY ===
    const canopyStations: CrossSection[] = [
      { z: isBugatti ? -1.16 : -1.32, halfWBottom: hw * 0.72, halfWMid: hw * 0.68, halfWTop: hw * 0.54, yBottom: deckH - 0.10, yMid: deckH - 0.04, yTop: deckH + 0.02, crown: 0.03 },
      { z: -0.44, halfWBottom: hw * 0.76, halfWMid: hw * 0.72, halfWTop: hw * 0.55, yBottom: deckH - 0.05, yMid: deckH + 0.18, yTop: H - 0.03, crown: 0.05 },
      { z: 0.22,  halfWBottom: hw * 0.75, halfWMid: hw * 0.70, halfWTop: hw * 0.53, yBottom: deckH - 0.04, yMid: deckH + 0.19, yTop: H, crown: 0.05 },
      { z: 0.90,  halfWBottom: hw * 0.72, halfWMid: hw * 0.66, halfWTop: hw * 0.48, yBottom: deckH - 0.03, yMid: deckH + 0.10, yTop: H - 0.17, crown: 0.03 },
      { z: 1.62,  halfWBottom: hw * 0.62, halfWMid: hw * 0.56, halfWTop: hw * 0.42, yBottom: deckH - 0.06, yMid: deckH - 0.01, yTop: deckH + 0.03, crown: 0.02 },
    ];
    const cabin = new THREE.Mesh(buildSculptedLoftGeometry(canopyStations, isLambo ? 14 : 20), glassMat);
    cabin.castShadow = true;
    bodyGroup.add(cabin);

    const roofCap = new THREE.Mesh(
      new THREE.BoxGeometry(W * 0.50, 0.052, isBugatti ? 0.92 : 0.78),
      isHuracanSTO ? carbonMat : isBugatti ? darkTwoToneMat : bodyMat
    );
    roofCap.position.set(0, H + 0.005, -0.06);
    roofCap.castShadow = true;
    bodyGroup.add(roofCap);

    // Lamborghini exposed V12 / V10 engine bay slats
    if (isLambo) {
      for (let i = 0; i < 5; i++) {
        const louver = new THREE.Mesh(new THREE.BoxGeometry(W * 0.48, 0.028, 0.13), carbonMat);
        louver.position.set(0, H - 0.18 - i * 0.048, 0.92 + i * 0.21);
        louver.rotation.x = 0.24;
        bodyGroup.add(louver);
      }
      // Side scissor-door boomerang intake fins
      for (const side of [-1, 1]) {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.34, 0.76), carbonMat);
        blade.position.set(side * (hw * 0.95), 0.48, 0.20);
        blade.rotation.y = side * 0.12;
        bodyGroup.add(blade);
      }
    }

    // Front splitter + carbon side skirts + side mirrors
    const splitter = new THREE.Mesh(new THREE.BoxGeometry(W * 1.04, 0.045, 0.58), carbonMat);
    splitter.position.set(0, 0.15, -hl + 0.16);
    bodyGroup.add(splitter);
    const lipAccent = new THREE.Mesh(new THREE.BoxGeometry(W * 1.02, 0.018, 0.08), caliperMat);
    lipAccent.position.set(0, 0.152, -hl - 0.11);
    bodyGroup.add(lipAccent);

    for (const side of [-1, 1]) {
      const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.052, spec.wheelbase - 0.32), carbonMat);
      skirt.position.set(side * (hw * 0.98), 0.16, 0);
      const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.068, 0.16), carbonMat);
      mirror.position.set(side * (hw * 0.96), deckH + 0.04, -0.68);
      const stalk = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.032, 0.06), carbonMat);
      stalk.position.set(side * (hw * 0.84), deckH - 0.01, -0.68);
      bodyGroup.add(skirt, mirror, stalk);
    }

    // Rear sculpted carbon diffuser + shark strakes (skip on rugged off-road SUV so bumper stays clean!)
    if (spec.archetype !== 'offroad_suv') {
      const diffuser = new THREE.Mesh(new THREE.BoxGeometry(W * 0.92, 0.23, 0.34), carbonMat);
      diffuser.position.set(0, 0.24, hl - 0.02);
      bodyGroup.add(diffuser);
      for (let i = -3; i <= 3; i++) {
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.22, 0.38), ventMat);
        fin.position.set(i * (W * 0.125), 0.24, hl + 0.05);
        bodyGroup.add(fin);
      }
    }

    // Rear Wing Group (can tilt/loosen on heavy crash damage!)
    let wingGroup: THREE.Group | null = null;
    if (isHuracanSTO || isRevuelto || isChiron || isJdm || isMuscle) {
      wingGroup = new THREE.Group();
      const wingW = isHuracanSTO ? W * 1.12 : isJdm ? W * 0.98 : isRevuelto ? W * 0.96 : W * 0.90;
      const wingH = isHuracanSTO ? H + 0.07 : isJdm ? deckH + 0.32 : isRevuelto ? deckH + 0.28 : isMuscle ? deckH + 0.10 : deckH + 0.16;
      const wingD = isHuracanSTO ? 0.42 : isJdm ? 0.32 : 0.26;
      const wingBlade = new THREE.Mesh(new THREE.BoxGeometry(wingW, 0.042, wingD), isMuscle ? bodyMat : carbonMat);
      wingBlade.position.set(0, wingH, hl - 0.12);
      wingBlade.rotation.x = isHuracanSTO ? 0.14 : 0.08;
      wingBlade.castShadow = true;
      wingGroup.add(wingBlade);
      for (const side of [-1, 1]) {
        const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.04, wingH - deckH + 0.10, 0.20), carbonMat);
        pylon.position.set(side * (wingW * 0.28), (wingH + deckH - 0.04) * 0.5, hl - 0.16);
        const endplate = new THREE.Mesh(new THREE.BoxGeometry(0.035, isHuracanSTO ? 0.34 : 0.18, wingD + 0.12), isHuracanSTO || isJdm ? bodyMat : carbonMat);
        endplate.position.set(side * (wingW * 0.5), wingH - 0.02, hl - 0.12);
        wingGroup.add(pylon, endplate);
      }
      bodyGroup.add(wingGroup);
    }

    // Dual racing stripes on Muscle GT for bold distinct silhouette
    if (isMuscle) {
      for (const sx of [-0.18, 0.18]) {
        const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.02, L * 0.92), darkTwoToneMat);
        stripe.position.set(sx, deckH - 0.01, 0);
        bodyGroup.add(stripe);
      }
    }

    // Track roof snorkel + shark fin on Track GT archetype
    if (isHuracanSTO) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.26, 1.0), carbonMat);
      fin.position.set(0, H - 0.14, 0.90);
      bodyGroup.add(fin);
    }

    // Iconic Red & White Kashmir 4x4 Expedition SUV details (matches user's reference photo!)
    if (spec.archetype === 'offroad_suv') {
      const whiteRoofMat = new THREE.MeshStandardMaterial({ color: '#f1f5f9', roughness: 0.45, metalness: 0.12 });
      const darkRackMat = new THREE.MeshStandardMaterial({ color: '#14171c', roughness: 0.65, metalness: 0.72 });

      // Crisp white upper expedition cabin + hardtop roof over red lower body
      const suvBox = new THREE.Mesh(new THREE.BoxGeometry(W * 0.88, 0.68, L * 0.58), whiteRoofMat);
      suvBox.position.set(0, deckH + 0.34, 0.52);
      suvBox.castShadow = true;
      const rearGlass = new THREE.Mesh(new THREE.BoxGeometry(W * 0.62, 0.36, 0.06), ventMat);
      rearGlass.position.set(0, deckH + 0.40, 0.52 + L * 0.29 + 0.01);
      bodyGroup.add(suvBox, rearGlass);

      // Black steel roof luggage rack + rolled Kashmiri patterned carpet/luggage
      const rackBase = new THREE.Mesh(new THREE.BoxGeometry(W * 0.78, 0.05, L * 0.46), darkRackMat);
      rackBase.position.set(0, deckH + 0.72, 0.44);
      const rugCanvas = document.createElement('canvas');
      rugCanvas.width = 128; rugCanvas.height = 32;
      const rg = rugCanvas.getContext('2d')!;
      rg.fillStyle = '#7c2d12'; rg.fillRect(0, 0, 128, 32);
      rg.fillStyle = '#facc15';
      for (let x = 0; x < 128; x += 16) { rg.fillRect(x + 4, 6, 8, 20); }
      rg.fillStyle = '#f8fafc';
      for (let x = 8; x < 128; x += 16) { rg.fillRect(x, 12, 4, 8); }
      const rugTex = new THREE.CanvasTexture(rugCanvas); rugTex.colorSpace = THREE.SRGBColorSpace;
      const rugBox = new THREE.Mesh(new THREE.BoxGeometry(W * 0.68, 0.22, L * 0.36), new THREE.MeshStandardMaterial({ map: rugTex, roughness: 0.9 }));
      rugBox.position.set(0, deckH + 0.85, 0.46);
      bodyGroup.add(rackBase, rugBox);

      // Rear-mounted spare tire with bold "12" expedition cover!
      const spareTire = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.26, 20), tireMat);
      spareTire.rotation.x = Math.PI / 2;
      spareTire.position.set(0, deckH + 0.04, hl + 0.14);
      const c12 = document.createElement('canvas');
      c12.width = 128; c12.height = 128;
      const cx12 = c12.getContext('2d')!;
      cx12.fillStyle = '#f1f5f9'; cx12.beginPath(); cx12.arc(64, 64, 60, 0, Math.PI * 2); cx12.fill();
      cx12.fillStyle = '#111827'; cx12.font = 'bold 64px sans-serif'; cx12.textAlign = 'center'; cx12.textBaseline = 'middle';
      cx12.fillText('12', 64, 68);
      const tex12 = new THREE.CanvasTexture(c12); tex12.colorSpace = THREE.SRGBColorSpace;
      const cover12 = new THREE.Mesh(new THREE.CircleGeometry(0.32, 20), new THREE.MeshBasicMaterial({ map: tex12 }));
      cover12.position.set(0, deckH + 0.04, hl + 0.28);
      bodyGroup.add(spareTire, cover12);

      // HORN OK PLEASE rear bumper + JK 01 KR 12 plate!
      const hCanvas = document.createElement('canvas');
      hCanvas.width = 256; hCanvas.height = 48;
      const hCtx = hCanvas.getContext('2d')!;
      hCtx.fillStyle = '#111827'; hCtx.fillRect(0, 0, 256, 48);
      hCtx.fillStyle = '#facc15'; hCtx.font = 'bold 24px sans-serif'; hCtx.textAlign = 'center'; hCtx.textBaseline = 'middle';
      hCtx.fillText('HORN OK PLEASE', 128, 25);
      const hTex = new THREE.CanvasTexture(hCanvas); hTex.colorSpace = THREE.SRGBColorSpace;
      const hornBumper = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.72, 0.22), new THREE.MeshBasicMaterial({ map: hTex }));
      hornBumper.position.set(0, 0.42, hl + 0.14);
      bodyGroup.add(hornBumper);

      const pCanvas = document.createElement('canvas');
      pCanvas.width = 512; pCanvas.height = 128;
      const pCtx = pCanvas.getContext('2d')!;
      pCtx.fillStyle = '#f8fafc'; pCtx.fillRect(0, 0, 512, 128);
      pCtx.strokeStyle = '#111827'; pCtx.lineWidth = 8; pCtx.strokeRect(4, 4, 504, 120);
      pCtx.fillStyle = '#090d16'; pCtx.font = '900 62px "JetBrains Mono", monospace'; pCtx.textAlign = 'center'; pCtx.textBaseline = 'middle';
      pCtx.fillText('JK 01 KR 12', 256, 68);
      const pTex = new THREE.CanvasTexture(pCanvas); pTex.colorSpace = THREE.SRGBColorSpace; pTex.anisotropy = 8;
      const jkPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.58, 0.16), new THREE.MeshBasicMaterial({ map: pTex }));
      jkPlate.position.set(-0.56, 0.58, hl + 0.13);
      bodyGroup.add(jkPlate);

      // Left-rear off-road whip antenna flag
      const whip = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.016, 1.35, 6), darkRackMat);
      whip.position.set(-hw * 0.86, deckH + 1.0, hl - 0.14);
      const flag = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.18, 0.28), caliperMat);
      flag.position.set(-hw * 0.86, deckH + 1.56, hl - 0.02);
      bodyGroup.add(whip, flag);
    }

    // === 4) SIGNATURE HEADLIGHTS & TAILLIGHTS ===
    const headlightMeshes: THREE.Mesh[] = [];
    const hlY = isBugatti ? 0.52 : 0.44;
    const hlZ = -hl + 0.28;
    for (const side of [-1, 1]) {
      if (isLambo) {
        const barA = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.048, 0.12), headlightMat);
        barA.position.set(side * (hw * 0.65), hlY, hlZ - 0.06);
        barA.rotation.y = side * -0.26;
        const barB = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.042, 0.10), headlightMat);
        barB.position.set(side * (hw * 0.56), hlY + 0.055, hlZ - 0.02);
        barB.rotation.z = side * 0.52;
        bodyGroup.add(barA, barB);
        headlightMeshes.push(barA);
      } else if (isJdm || isMuscle) {
        const pod = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.10, 0.12), headlightMat);
        pod.position.set(side * (hw * 0.66), hlY + 0.04, hlZ - 0.05);
        bodyGroup.add(pod);
        headlightMeshes.push(pod);
      } else {
        for (let d = 0; d < 4; d++) {
          const dot = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.048, 0.09), headlightMat);
          dot.position.set(side * (hw * 0.52 + d * 0.095), hlY, hlZ - 0.06 + d * 0.025);
          bodyGroup.add(dot);
          if (d === 0) headlightMeshes.push(dot);
        }
      }
    }

    const rearFascia = new THREE.Mesh(new THREE.BoxGeometry(W * 0.88, 0.28, 0.10), ventMat);
    rearFascia.position.set(0, deckH - 0.24, hl + 0.02);
    bodyGroup.add(rearFascia);

    const rearLightZ = hl + 0.08;
    if (spec.archetype === 'offroad_suv') {
      // Classic round rugged expedition tail lights on outer corners (leaves JK plate & "12" wheel clean!)
      for (const side of [-1, 1]) {
        const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.08, 14), brakeLightMat);
        lamp.rotation.x = Math.PI / 2;
        lamp.position.set(side * (hw * 0.78), deckH - 0.12, rearLightZ + 0.01);
        const turnLamp = new THREE.Mesh(
          new THREE.CylinderGeometry(0.065, 0.065, 0.08, 12),
          new THREE.MeshBasicMaterial({ color: '#f59e0b' })
        );
        turnLamp.rotation.x = Math.PI / 2;
        turnLamp.position.set(side * (hw * 0.78), deckH - 0.29, rearLightZ + 0.01);
        bodyGroup.add(lamp, turnLamp);
      }
    } else if (isBugatti) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(W * 0.84, 0.058, 0.08), brakeLightMat);
      bar.position.set(0, deckH - 0.21, rearLightZ);
      bodyGroup.add(bar);
      for (const side of [-1, 1]) {
        const outer = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.09, 0.09), brakeLightMat);
        outer.position.set(side * (hw * 0.72), deckH - 0.21, rearLightZ + 0.004);
        bodyGroup.add(outer);
      }
    } else if (isJdm) {
      for (const side of [-1, 1]) {
        for (const ox of [0.46, 0.72]) {
          const ring = new THREE.Mesh(new THREE.TorusGeometry(0.082, 0.022, 8, 20), brakeLightMat);
          ring.position.set(side * (hw * ox), deckH - 0.22, rearLightZ);
          bodyGroup.add(ring);
        }
      }
    } else if (isMuscle) {
      for (const side of [-1, 1]) {
        for (const ox of [0.42, 0.58, 0.74]) {
          const bar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.16, 0.08), brakeLightMat);
          bar.position.set(side * (hw * ox), deckH - 0.22, rearLightZ);
          bodyGroup.add(bar);
        }
      }
    } else {
      for (const side of [-1, 1]) {
        const stem = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.052, 0.08), brakeLightMat);
        stem.position.set(side * (hw * 0.44), deckH - 0.22, rearLightZ);
        const topArm = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.048, 0.08), brakeLightMat);
        topArm.position.set(side * (hw * 0.68), deckH - 0.15, rearLightZ);
        topArm.rotation.z = side * 0.48;
        const botArm = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.048, 0.08), brakeLightMat);
        botArm.position.set(side * (hw * 0.68), deckH - 0.29, rearLightZ);
        botArm.rotation.z = side * -0.48;
        bodyGroup.add(stem, topArm, botArm);
      }
    }

    // Exhausts & Nitro Flames
    const exhaustTips: THREE.Object3D[] = [];
    const nitroFlames: THREE.Mesh[] = [];
    const tipGeo = new THREE.CylinderGeometry(0.062, 0.068, 0.20, isLambo ? 6 : 16);
    tipGeo.rotateX(Math.PI / 2);
    const tipMat = new THREE.MeshStandardMaterial({ color: '#dce4ef', metalness: 0.96, roughness: 0.14 });
    const flameGeo = new THREE.ConeGeometry(0.11, 1.4, 12);
    flameGeo.rotateX(Math.PI / 2);
    flameGeo.translate(0, 0, 0.68);
    const flameMat = new THREE.MeshBasicMaterial({
      color: spec.isElectric ? '#00e5ff' : '#35a8ff',
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const tipXs = isChiron || isMuscle ? [-0.30, -0.14, 0.14, 0.30] : isRevuelto || isJdm ? [-0.26, 0.26] : isHuracanSTO ? [-0.18, 0.18] : [];
    const tipY = isRevuelto ? deckH - 0.22 : isHuracanSTO ? 0.38 : 0.27;
    for (const tx of tipXs) {
      const tip = new THREE.Mesh(tipGeo, tipMat);
      tip.position.set(tx, tipY, hl + 0.11);
      bodyGroup.add(tip);
      exhaustTips.push(tip);

      const flame = new THREE.Mesh(flameGeo, flameMat.clone());
      flame.position.copy(tip.position);
      flame.visible = false;
      bodyGroup.add(flame);
      nitroFlames.push(flame);
    }

    // Scrape decals (hidden until car suffers impact damage!)
    const scrapeMat = new THREE.MeshBasicMaterial({
      map: this.scrapeTex,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -4,
    });
    const scrapeDecals: THREE.Mesh[] = [];
    const addScrape = (w: number, h: number, pos: [number, number, number], rotY: number) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), scrapeMat.clone());
      m.position.set(pos[0], pos[1], pos[2]);
      m.rotation.y = rotY;
      m.visible = false;
      bodyGroup.add(m);
      scrapeDecals.push(m);
    };
    addScrape(1.1, 0.36, [0, 0.42, -hl - 0.04], Math.PI);        // 0: front
    addScrape(1.2, 0.36, [0, 0.48, hl + 0.12], 0);               // 1: rear
    addScrape(1.4, 0.38, [-hw - 0.02, 0.48, -0.15], -Math.PI/2); // 2: left
    addScrape(1.4, 0.38, [hw + 0.02, 0.48, -0.15], Math.PI/2);   // 3: right

    // === 5) REALISTIC SUPERCAR COCKPIT INTERIOR ===
    const cockpitBaseY = Math.max(deckH - 0.02, H - 0.28);
    const alcantaraMat = new THREE.MeshStandardMaterial({ color: '#14161b', roughness: 0.92, metalness: 0.06 });
    const trimAccentMat = new THREE.MeshStandardMaterial({ color: '#ef4444', emissive: '#991b1b', emissiveIntensity: 0.45, roughness: 0.35, metalness: 0.3 });
    const metalBrushMat = new THREE.MeshStandardMaterial({ color: '#b9c2cf', metalness: 0.9, roughness: 0.24 });

    // Lower dashboard body (always inside car)
    const dash = new THREE.Mesh(new THREE.BoxGeometry(W * 0.72, 0.22, 0.44), alcantaraMat);
    dash.position.set(0, cockpitBaseY - 0.09, -0.66);
    bodyGroup.add(dash);

    // High-resolution digital TFT instrument cluster right behind steering wheel (fully unobstructed!)
    const { canvas: dashCanvas, ctx: dashCtx, texture: dashTex } = this.createDashCanvas();
    const dashScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.32, 0.12),
      new THREE.MeshBasicMaterial({ map: dashTex })
    );
    dashScreen.position.set(-0.34, cockpitBaseY + 0.105, -0.50);
    dashScreen.rotation.x = -0.10;
    bodyGroup.add(dashScreen);

    // Tilted steering column + 3-spoke flat-bottom F1/GT steering wheel (spins cleanly around local Z!)
    const steeringColumnPivot = new THREE.Group();
    steeringColumnPivot.position.set(-0.34, cockpitBaseY + 0.015, -0.34);
    steeringColumnPivot.rotation.x = -0.18;
    bodyGroup.add(steeringColumnPivot);

    // Fixed column stalk & housing
    const colShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.042, 0.24, 12), alcantaraMat);
    colShaft.rotation.x = Math.PI / 2;
    colShaft.position.set(0, 0, -0.12);
    steeringColumnPivot.add(colShaft);

    const steeringWheel = new THREE.Group();
    steeringColumnPivot.add(steeringWheel);

    // Sculpted thick wheel rim (top 270 deg rounded + flat bottom sport bar)
    const rimArc = new THREE.Mesh(new THREE.TorusGeometry(0.148, 0.021, 14, 34, Math.PI * 1.56), carbonMat);
    rimArc.rotation.z = -Math.PI * 0.28;
    steeringWheel.add(rimArc);
    const flatBottom = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.036, 0.036), alcantaraMat);
    flatBottom.position.set(0, -0.12, 0);
    steeringWheel.add(flatBottom);

    // Bright red 12-o'clock centering stripe (makes every degree of turning super clear!)
    const topMarker = new THREE.Mesh(new THREE.CylinderGeometry(0.0235, 0.0235, 0.032, 12), trimAccentMat);
    topMarker.rotation.z = Math.PI / 2;
    topMarker.position.set(0, 0.148, 0);
    steeringWheel.add(topMarker);

    // Left / right leather thumb grips at 9 & 3 o'clock
    for (const side of [-1, 1]) {
      const grip = new THREE.Mesh(new THREE.BoxGeometry(0.040, 0.064, 0.042), alcantaraMat);
      grip.position.set(side * 0.144, 0.014, 0.004);
      steeringWheel.add(grip);

      // Horizontal brushed aluminum sport spokes
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.118, 0.028, 0.020), metalBrushMat);
      spoke.position.set(side * 0.084, -0.005, -0.004);
      steeringWheel.add(spoke);

      // F1 aluminum paddle shifters behind wheel (- left / + right)
      const paddle = new THREE.Mesh(new THREE.BoxGeometry(0.030, 0.090, 0.012), metalBrushMat);
      paddle.position.set(side * 0.10, 0.036, -0.040);
      paddle.rotation.z = side * -0.12;
      steeringWheel.add(paddle);
    }

    // Vertical bottom spoke
    const botSpoke = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.090, 0.020), metalBrushMat);
    botSpoke.position.set(0, -0.068, -0.004);
    steeringWheel.add(botSpoke);

    // Center horn boss + anodized mode rotary dial
    const hornBoss = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.058, 0.034, 6), alcantaraMat);
    hornBoss.rotation.x = Math.PI / 2;
    hornBoss.position.set(0, 0, 0.008);
    const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.022, 12), caliperMat);
    dial.rotation.x = Math.PI / 2;
    dial.position.set(0.034, -0.038, 0.020);
    const startBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.020, 12), trimAccentMat);
    startBtn.rotation.x = Math.PI / 2;
    startBtn.position.set(-0.034, -0.038, 0.020);
    steeringWheel.add(hornBoss, dial, startBtn);

    // Cockpit-only high-detail cabin frame (hidden outside cockpit view so zero exterior clipping!)
    const cockpitOnlyMeshes: THREE.Object3D[] = [];
    const cockpitShell = new THREE.Group();
    cockpitShell.visible = false;
    bodyGroup.add(cockpitShell);
    cockpitOnlyMeshes.push(cockpitShell);

    // Sleek sculpted Alcantara dashboard cowl positioned cleanly BELOW TFT screen line
    const dashTop = new THREE.Mesh(new THREE.BoxGeometry(W * 0.80, 0.055, 0.42), alcantaraMat);
    dashTop.position.set(0, cockpitBaseY + 0.005, -0.70);
    cockpitShell.add(dashTop);

    const redStitch = new THREE.Mesh(new THREE.BoxGeometry(W * 0.78, 0.006, 0.012), trimAccentMat);
    redStitch.position.set(0, cockpitBaseY + 0.034, -0.49);
    cockpitShell.add(redStitch);

    // Thin curved-look carbon hood visor above TFT screen (never blocks highway horizon!)
    const gaugeHood = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.018, 0.16), carbonMat);
    gaugeHood.position.set(-0.34, cockpitBaseY + 0.172, -0.55);
    gaugeHood.rotation.x = 0.05;
    cockpitShell.add(gaugeHood);

    // Carbon center console + crisp lit infotainment GPS display + air vents
    const consoleBody = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.20, 0.85), carbonMat);
    consoleBody.position.set(0.06, cockpitBaseY - 0.12, -0.24);
    cockpitShell.add(consoleBody);

    const infoCanvas = document.createElement('canvas');
    infoCanvas.width = 256;
    infoCanvas.height = 128;
    const iCtx = infoCanvas.getContext('2d')!;
    iCtx.fillStyle = '#091526';
    iCtx.fillRect(0, 0, 256, 128);
    iCtx.strokeStyle = '#1e3a5f';
    iCtx.lineWidth = 2;
    for (let x = 24; x < 256; x += 32) { iCtx.beginPath(); iCtx.moveTo(x, 0); iCtx.lineTo(x, 128); iCtx.stroke(); }
    for (let y = 24; y < 128; y += 32) { iCtx.beginPath(); iCtx.moveTo(0, y); iCtx.lineTo(256, y); iCtx.stroke(); }
    iCtx.strokeStyle = '#38bdf8';
    iCtx.lineWidth = 5;
    iCtx.beginPath(); iCtx.moveTo(28, 108); iCtx.quadraticCurveTo(96, 62, 168, 52); iCtx.lineTo(232, 22); iCtx.stroke();
    iCtx.fillStyle = '#f8fafc';
    iCtx.font = 'bold 18px sans-serif';
    iCtx.fillText('NAV • TELEMETRY', 14, 24);
    iCtx.fillStyle = '#22d3ee';
    iCtx.fillText('TIRE OK   100%', 14, 114);
    const infoTex = new THREE.CanvasTexture(infoCanvas);
    infoTex.colorSpace = THREE.SRGBColorSpace;
    const centerScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.24, 0.125),
      new THREE.MeshBasicMaterial({ map: infoTex })
    );
    centerScreen.position.set(0.06, cockpitBaseY + 0.085, -0.50);
    centerScreen.rotation.y = -0.22;
    cockpitShell.add(centerScreen);

    for (const vx of [-0.60, -0.10, 0.22, 0.56]) {
      const vent = new THREE.Mesh(new THREE.TorusGeometry(0.028, 0.007, 8, 16), metalBrushMat);
      vent.position.set(vx, cockpitBaseY + 0.01, -0.48);
      cockpitShell.add(vent);
    }

    // Slim Left & Right A-Pillars positioned wide at windshield corners + high top header ABOVE eye level!
    for (const side of [-1, 1]) {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.68, 0.055), alcantaraMat);
      pillar.position.set(side * (hw * 0.78), cockpitBaseY + 0.30, -0.46);
      pillar.rotation.z = side * 0.18;
      pillar.rotation.x = -0.58;
      cockpitShell.add(pillar);

      // Door top shoulder card inside view edge
      const doorCard = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.15, 0.88), alcantaraMat);
      doorCard.position.set(side * (hw * 0.78), cockpitBaseY - 0.03, -0.18);
      cockpitShell.add(doorCard);
    }

    // Top windshield frame placed well ABOVE driver eye height so 100% of road ahead is wide open!
    const header = new THREE.Mesh(new THREE.BoxGeometry(W * 0.78, 0.048, 0.12), alcantaraMat);
    header.position.set(0, cockpitBaseY + 0.56, -0.28);
    cockpitShell.add(header);

    const rvStem = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.07, 8), darkTwoToneMat);
    rvStem.position.set(0.04, cockpitBaseY + 0.50, -0.34);
    const rvMirror = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.052, 0.022), darkTwoToneMat);
    rvMirror.position.set(0.04, cockpitBaseY + 0.455, -0.34);
    const rvGlass = new THREE.Mesh(
      new THREE.PlaneGeometry(0.175, 0.040),
      new THREE.MeshBasicMaterial({ color: '#1b2738' })
    );
    rvGlass.position.set(0.04, cockpitBaseY + 0.455, -0.327);
    cockpitShell.add(rvStem, rvMirror, rvGlass);

    // Sculpted visible hood/bonnet ahead through the windshield (painted in car's own bodyMat!)
    const cockpitHood = new THREE.Mesh(new THREE.BoxGeometry(W * 0.88, 0.055, 1.38), bodyMat);
    cockpitHood.position.set(0, deckH - 0.05, -1.42);
    cockpitHood.rotation.x = 0.075;
    cockpitShell.add(cockpitHood);

    // Driver eye anchor framed cleanly behind the steering wheel with 100% clear panoramic view of road ahead!
    const cockpitAnchor = new THREE.Object3D();
    cockpitAnchor.position.set(-0.34, cockpitBaseY + 0.245, 0.08);
    bodyGroup.add(cockpitAnchor);

    // === 6) WHEELS ===
    const buildWheel = (isLeft: boolean, isRear: boolean) => {
      const pivot = new THREE.Group();
      const spinner = new THREE.Group();
      const r = spec.wheelRadius;
      const w = isRear ? 0.35 : 0.29;
      const sideSign = isLeft ? -1 : 1;

      const tireGeo = new THREE.CylinderGeometry(r, r, w, 32);
      tireGeo.rotateZ(Math.PI / 2);
      const tire = new THREE.Mesh(tireGeo, tireMat);
      tire.castShadow = true;
      tire.receiveShadow = true;
      spinner.add(tire);

      const lipRing = new THREE.Mesh(new THREE.TorusGeometry(r * 0.75, 0.02, 10, 28), chromeMat);
      lipRing.rotation.y = Math.PI / 2;
      lipRing.position.x = sideSign * (w * 0.48);
      spinner.add(lipRing);

      const barrelGeo = new THREE.CylinderGeometry(r * 0.73, r * 0.73, w * 0.90, 24, 1, true);
      barrelGeo.rotateZ(Math.PI / 2);
      spinner.add(new THREE.Mesh(barrelGeo, wheelMat));

      const spokeCount = isLambo ? 5 : 10;
      const spokeGeo = new THREE.BoxGeometry(0.036, r * 0.7, isLambo ? 0.068 : 0.034);
      for (let i = 0; i < spokeCount; i++) {
        const angle = (i / spokeCount) * Math.PI * 2;
        const spoke = new THREE.Mesh(spokeGeo, wheelMat);
        spoke.position.set(sideSign * (w * 0.39), Math.cos(angle) * r * 0.35, Math.sin(angle) * r * 0.35);
        spoke.rotation.x = angle;
        spinner.add(spoke);
      }

      const hubGeo = new THREE.CylinderGeometry(r * 0.16, r * 0.18, 0.06, 16);
      hubGeo.rotateZ(Math.PI / 2);
      const hub = new THREE.Mesh(hubGeo, caliperMat);
      hub.position.x = sideSign * (w * 0.42);
      spinner.add(hub);

      const discGeo = new THREE.CylinderGeometry(r * 0.56, r * 0.56, 0.04, 24);
      discGeo.rotateZ(Math.PI / 2);
      const disc = new THREE.Mesh(discGeo, discMat);
      disc.position.x = sideSign * (w * 0.16);
      spinner.add(disc);

      const cal = new THREE.Mesh(new THREE.BoxGeometry(0.10, r * 0.44, r * 0.25), caliperMat);
      cal.position.set(sideSign * (w * 0.22), 0.06, isRear ? -r * 0.38 : r * 0.38);
      pivot.add(cal);

      pivot.add(spinner);
      return { pivot, spinner };
    };

    const frontZ = -spec.wheelbase * 0.5;
    const rearZ = spec.wheelbase * 0.5;
    const halfTrack = spec.trackWidth * 0.5 + 0.10;
    const fl = buildWheel(true, false); fl.pivot.position.set(-halfTrack, spec.wheelRadius, frontZ);
    const fr = buildWheel(false, false); fr.pivot.position.set(halfTrack, spec.wheelRadius, frontZ);
    const rl = buildWheel(true, true); rl.pivot.position.set(-halfTrack - 0.04, spec.wheelRadius, rearZ);
    const rr = buildWheel(false, true); rr.pivot.position.set(halfTrack + 0.04, spec.wheelRadius, rearZ);
    root.add(fl.pivot, fr.pivot, rl.pivot, rr.pivot);

    // Soft headlights & volumetric beams
    const headlightBeams: THREE.SpotLight[] = [];
    const headlightCones: THREE.Mesh[] = [];
    const coneGeo = new THREE.ConeGeometry(3.2, 26, 20, 1, true);
    coneGeo.rotateX(Math.PI / 2);
    coneGeo.translate(0, 0, -13);
    const coneMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: { uColor: { value: new THREE.Color('#dceeff') } },
      vertexShader: `
        varying vec2 vUv; varying vec3 vNormal; varying vec3 vViewDir;
        void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vNormal = normalize(normalMatrix * normal); vViewDir = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }
      `,
      fragmentShader: `
        uniform vec3 uColor; varying vec2 vUv; varying vec3 vNormal; varying vec3 vViewDir;
        void main() { float df = pow(clamp(vUv.y, 0.0, 1.0), 1.8) * (1.0 - smoothstep(0.92, 1.0, vUv.y)); float ef = pow(abs(dot(vNormal, vViewDir)), 1.65); gl_FragColor = vec4(uColor, df * ef * 0.14); }
      `,
    });
    for (const side of [-1, 1]) {
      const spot = new THREE.SpotLight('#eef6ff', 42, 72, Math.PI * 0.22, 0.62, 1.25);
      spot.position.set(side * (hw * 0.66), hlY, hlZ - 0.15);
      spot.target.position.set(side * 1.1, 0.0, -36);
      bodyGroup.add(spot, spot.target);
      headlightBeams.push(spot);

      const cone = new THREE.Mesh(coneGeo, coneMat);
      cone.position.set(side * (hw * 0.66), hlY - 0.02, hlZ - 0.22);
      cone.rotation.x = -0.07;
      bodyGroup.add(cone);
      headlightCones.push(cone);
    }

    const contactShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(W * 1.38, L * 1.24),
      new THREE.MeshBasicMaterial({ map: this.shadowTex, transparent: true, depthWrite: false, opacity: 0.72 })
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = 0.025;
    root.add(contactShadow);

    // Neon Underglow ground aura mesh (toggled via garage customization!)
    const underglowMat = new THREE.MeshBasicMaterial({
      map: this.shadowTex,
      color: '#00d4ff',
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const underglowMesh = new THREE.Mesh(new THREE.PlaneGeometry(W * 1.65, L * 1.32), underglowMat);
    underglowMesh.rotation.x = -Math.PI / 2;
    underglowMesh.position.y = 0.032;
    underglowMesh.visible = false;
    root.add(underglowMesh);

    // Toggleable dual racing stripe group
    const stripeGroup = new THREE.Group();
    for (const sx of [-0.18, 0.18]) {
      const sMesh = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.022, L * 0.90), darkTwoToneMat);
      sMesh.position.set(sx, deckH + 0.012, 0);
      stripeGroup.add(sMesh);
    }
    stripeGroup.visible = isMuscle;
    bodyGroup.add(stripeGroup);

    return {
      root,
      bodyGroup,
      bodyMesh,
      bodyOrigPositions,
      wingGroup,
      stripeGroup,
      underglowMesh,
      glassMaterial: glassMat,
      scrapeDecals,
      damage: { front: 0, rear: 0, left: 0, right: 0, total: 0 },
      bodyMaterials: [bodyMat],
      wheelPivots: { fl: fl.pivot, fr: fr.pivot, rl: rl.pivot, rr: rr.pivot },
      wheelSpinners: { fl: fl.spinner, fr: fr.spinner, rl: rl.spinner, rr: rr.spinner },
      wheelMaterials: [wheelMat],
      caliperMaterials: [caliperMat],
      brakeDiscMaterials: [discMat],
      steeringWheel,
      headlightMeshes,
      headlightMaterials: [headlightMat],
      brakeLightMaterials: [brakeLightMat],
      headlightBeams,
      headlightCones,
      exhaustTips,
      nitroFlames,
      exteriorCabinMeshes: [cabin, roofCap],
      cockpitOnlyMeshes,
      cockpitAnchor,
      dashSpeedCanvas: dashCanvas,
      dashSpeedCtx: dashCtx,
      dashSpeedTexture: dashTex,
      spec,
    };
  }

  /**
   * Builds a detailed white Indian passenger mini-van (Tata Magic / Ace Magic Express style)
   * matching the user's photo: RJ25 TA 2720 yellow plate, matte black bumper, swept headlamps,
   * "Jai Bajrang Bali" windshield header, marigold dash garland, black side canopy curtains,
   * white tubular roof luggage rack, tall black wing mirrors, and full rotating cockpit.
   */
  private buildMiniVan(spec: CarSpec): VehicleRig {
    const root = new THREE.Group();
    const bodyGroup = new THREE.Group();
    root.add(bodyGroup);

    const { length: L, width: W, height: H } = spec.dimensions; // 3.92, 1.66, 1.98
    const hw = W * 0.5;
    const hl = L * 0.5;

    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: spec.defaultColor,
      metalness: 0.14,
      roughness: 0.36,
      clearcoat: 0.55,
      clearcoatRoughness: 0.22,
      envMapIntensity: 1.15,
    });
    const bumperMat = new THREE.MeshStandardMaterial({ color: '#1b1d22', roughness: 0.86, metalness: 0.08 });
    const canopyMat = new THREE.MeshStandardMaterial({ color: '#17191e', roughness: 0.92, metalness: 0.05 });
    const rackMat = new THREE.MeshStandardMaterial({ color: '#e5e7eb', roughness: 0.42, metalness: 0.55 });
    const darkTrimMat = new THREE.MeshStandardMaterial({ color: '#111317', roughness: 0.72, metalness: 0.25 });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: '#1e2c3a',
      metalness: 0.18,
      roughness: 0.08,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.42,
      envMapIntensity: 1.25,
    });
    const curtainVinylMat = new THREE.MeshStandardMaterial({
      color: '#0f172a',
      roughness: 0.25,
      metalness: 0.25,
      transparent: true,
      opacity: 0.55,
    });
    const headlightMat = new THREE.MeshStandardMaterial({
      color: '#fffdf2',
      emissive: '#fff4cf',
      emissiveIntensity: 3.4,
      roughness: 0.12,
    });
    const amberMat = new THREE.MeshStandardMaterial({
      color: '#f59e0b',
      emissive: '#d97706',
      emissiveIntensity: 1.4,
      roughness: 0.22,
    });
    const brakeLightMat = new THREE.MeshStandardMaterial({
      color: '#7a0a10',
      emissive: '#ff1b2d',
      emissiveIntensity: 3.0,
      roughness: 0.16,
    });
    const wheelMat = new THREE.MeshStandardMaterial({ color: spec.defaultWheelTint, metalness: 0.42, roughness: 0.48 });
    const hubcapMat = new THREE.MeshStandardMaterial({ color: '#cfd6df', metalness: 0.78, roughness: 0.26 });
    const tireMat = new THREE.MeshStandardMaterial({ color: '#14161a', metalness: 0.05, roughness: 0.85 });
    const caliperMat = new THREE.MeshStandardMaterial({ color: spec.defaultCaliper, metalness: 0.45, roughness: 0.3 });
    const discMat = new THREE.MeshStandardMaterial({ color: '#7a828f', metalness: 0.88, roughness: 0.25, emissive: '#ff4a00', emissiveIntensity: 0 });
    const alcantaraMat = new THREE.MeshStandardMaterial({ color: '#1a1c20', roughness: 0.9, metalness: 0.06 });

    // === 1) LOWER WHITE BODY + CHASSIS UNDERBODY ===
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(W * 0.88, 0.22, L * 0.92), darkTrimMat);
    chassis.position.set(0, 0.36, 0);
    bodyGroup.add(chassis);

    // Lower white passenger tub + cab skirt
    const lowerBody = new THREE.Mesh(new THREE.BoxGeometry(W, 0.62, L * 0.96), bodyMat);
    lowerBody.position.set(0, 0.72, 0.02);
    lowerBody.castShadow = true;
    lowerBody.receiveShadow = true;
    bodyGroup.add(lowerBody);

    // Subtle yellow horizontal commercial side stripe along body beltline
    for (const side of [-1, 1]) {
      const stripe = new THREE.Mesh(
        new THREE.BoxGeometry(0.025, 0.055, L * 0.88),
        new THREE.MeshBasicMaterial({ color: '#d4a62a' })
      );
      stripe.position.set(side * (hw + 0.004), 0.76, 0.14);
      bodyGroup.add(stripe);
    }

    // Wheel arch flares (matte dark trim around each fender)
    const wheelZ = [-1.14, 1.14];
    for (const side of [-1, 1]) {
      for (const wz of wheelZ) {
        const arch = new THREE.Mesh(new THREE.TorusGeometry(0.39, 0.045, 8, 18, Math.PI), darkTrimMat);
        arch.rotation.y = Math.PI / 2;
        arch.position.set(side * (hw - 0.01), 0.38, wz);
        bodyGroup.add(arch);
      }
    }

    // === 2) CAB-OVER WHITE FRONT NOSE, DOORS & MATTE BLACK BUMPER ===
    // Short slightly sloped front white cowl/nose panel
    const frontNose = new THREE.Mesh(new THREE.BoxGeometry(W * 0.98, 0.42, 0.42), bodyMat);
    frontNose.position.set(0, 0.92, -hl + 0.24);
    frontNose.rotation.x = 0.22;
    frontNose.castShadow = true;
    bodyGroup.add(frontNose);

    // Matte black front bumper with lower grille air intake & fog lamp recesses
    const frontBumper = new THREE.Mesh(new THREE.BoxGeometry(W * 1.01, 0.38, 0.28), bumperMat);
    frontBumper.position.set(0, 0.48, -hl + 0.04);
    frontBumper.castShadow = true;
    bodyGroup.add(frontBumper);

    const upperGrille = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.19, 0.06), darkTrimMat);
    upperGrille.position.set(0, 0.72, -hl + 0.02);
    const badgeRing = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.012, 8, 16), hubcapMat);
    badgeRing.position.set(0, 0.72, -hl - 0.015);
    bodyGroup.add(upperGrille, badgeRing);

    for (const side of [-1, 1]) {
      const fogRecess = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, 0.06), darkTrimMat);
      fogRecess.position.set(side * 0.56, 0.44, -hl - 0.09);
      const fogDot = new THREE.Mesh(new THREE.CircleGeometry(0.04, 12), headlightMat);
      fogDot.rotation.y = Math.PI;
      fogDot.position.set(side * 0.56, 0.44, -hl - 0.122);
      bodyGroup.add(fogRecess, fogDot);
    }

    // Swept trapezoidal commercial headlamps with amber turn corners
    const headlightMeshes: THREE.Mesh[] = [];
    for (const side of [-1, 1]) {
      const housing = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.22, 0.10), darkTrimMat);
      housing.position.set(side * 0.57, 0.78, -hl + 0.05);
      housing.rotation.y = side * -0.10;
      const lens = new THREE.Mesh(new THREE.BoxGeometry(0.31, 0.16, 0.06), headlightMat);
      lens.position.set(side * 0.57, 0.76, -hl + 0.015);
      lens.rotation.y = side * -0.10;
      const turnCorner = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.055, 0.065), amberMat);
      turnCorner.position.set(side * 0.66, 0.85, -hl + 0.025);
      turnCorner.rotation.y = side * -0.10;
      bodyGroup.add(housing, lens, turnCorner);
      headlightMeshes.push(lens);
    }

    // Commercial bright yellow license plate: "RJ25-TA-2720" (high-res crisp front AND rear!)
    const makePlateTex = () => {
      const pc = document.createElement('canvas');
      pc.width = 512; pc.height = 128;
      const pctx = pc.getContext('2d')!;
      pctx.fillStyle = '#facc15';
      pctx.fillRect(0, 0, 512, 128);
      pctx.strokeStyle = '#111827';
      pctx.lineWidth = 10;
      pctx.strokeRect(5, 5, 502, 118);
      pctx.fillStyle = '#090d16';
      pctx.font = '900 60px "JetBrains Mono", monospace';
      pctx.textAlign = 'center';
      pctx.textBaseline = 'middle';
      pctx.fillText('RJ25-TA-2720', 256, 68);
      const t = new THREE.CanvasTexture(pc);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
      return t;
    };
    const plateTex = makePlateTex();
    const plateMat = new THREE.MeshBasicMaterial({ map: plateTex });
    const plateFrameMat = new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.7, metalness: 0.25 });

    const frontFrame = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.24, 0.02), plateFrameMat);
    frontFrame.position.set(0, 0.50, -hl - 0.112);
    const frontPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 0.21), plateMat);
    frontPlate.rotation.y = Math.PI;
    frontPlate.position.set(0, 0.50, -hl - 0.125);

    // Mounted cleanly above & proud of the rear bumper (bumper ends at y=0.52, z=hl+0.07) so full number is unmistakable!
    const rearFrame = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.27, 0.024), plateFrameMat);
    rearFrame.position.set(0, 0.69, hl + 0.068);
    const rearPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 0.235), plateMat);
    rearPlate.position.set(0, 0.69, hl + 0.083);
    bodyGroup.add(frontFrame, frontPlate, rearFrame, rearPlate);

    // Tall front cab pillars + white front cab roof cap
    const cabBody = new THREE.Mesh(new THREE.BoxGeometry(W * 0.96, 0.86, 1.06), bodyMat);
    cabBody.position.set(0, 1.44, -hl + 0.80);
    cabBody.castShadow = true;

    // White rounded roof header above windshield
    const roofCap = new THREE.Mesh(new THREE.BoxGeometry(W * 0.94, 0.14, L * 0.86), bodyMat);
    roofCap.position.set(0, H - 0.09, 0.08);
    roofCap.castShadow = true;

    // Wide slanted panoramic front windshield
    const windshield = new THREE.Mesh(new THREE.BoxGeometry(W * 0.86, 0.72, 0.05), glassMat);
    windshield.position.set(0, 1.44, -hl + 0.25);
    windshield.rotation.x = 0.24;

    // Cursive windshield top decal: "Jai Bajrang Bali"
    const wsBannerC = document.createElement('canvas');
    wsBannerC.width = 512; wsBannerC.height = 64;
    const wbCtx = wsBannerC.getContext('2d')!;
    wbCtx.fillStyle = 'rgba(15, 23, 42, 0.82)';
    wbCtx.fillRect(0, 0, 512, 64);
    wbCtx.fillStyle = '#f8fafc';
    wbCtx.font = 'italic bold 36px Georgia, serif';
    wbCtx.textAlign = 'center';
    wbCtx.textBaseline = 'middle';
    wbCtx.fillText('Jai Bajrang Bali', 256, 34);
    const wsBannerTex = new THREE.CanvasTexture(wsBannerC);
    wsBannerTex.colorSpace = THREE.SRGBColorSpace;
    const wsBanner = new THREE.Mesh(
      new THREE.PlaneGeometry(W * 0.82, 0.13),
      new THREE.MeshBasicMaterial({ map: wsBannerTex, transparent: true })
    );
    wsBanner.position.set(0, 1.72, -hl + 0.27);
    wsBanner.rotation.y = Math.PI;
    wsBanner.rotation.x = -0.24;

    // Wipers & marigold flower garland along lower windshield edge!
    const wiperMat = darkTrimMat;
    for (const wx of [-0.30, 0.22]) {
      const wiper = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.02, 0.025), wiperMat);
      wiper.position.set(wx, 1.12, -hl + 0.19);
      wiper.rotation.z = 0.08;
      bodyGroup.add(wiper);
    }
    const marigoldMatA = new THREE.MeshStandardMaterial({ color: '#f59e0b', roughness: 0.9 });
    const marigoldMatB = new THREE.MeshStandardMaterial({ color: '#ea580c', roughness: 0.9 });
    for (let i = 0; i < 11; i++) {
      const fx = -0.58 + i * 0.116;
      const dip = Math.sin((i / 10) * Math.PI) * -0.05;
      const bloom = new THREE.Mesh(new THREE.SphereGeometry(0.036, 7, 7), i % 2 === 0 ? marigoldMatA : marigoldMatB);
      bloom.position.set(fx, 1.16 + dip, -hl + 0.26);
      bodyGroup.add(bloom);
    }

    // Front side door windows
    const sideGlassMeshes: THREE.Object3D[] = [];
    for (const side of [-1, 1]) {
      const doorWin = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.56, 0.72), glassMat);
      doorWin.position.set(side * (hw - 0.03), 1.43, -hl + 0.84);
      bodyGroup.add(doorWin);
      sideGlassMeshes.push(doorWin);

      // Tall commercial curved black wing mirrors on both doors
      const mirrorArm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.03, 0.03), darkTrimMat);
      mirrorArm.position.set(side * (hw + 0.08), 1.38, -hl + 0.50);
      const mirrorStem = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.24, 0.03), darkTrimMat);
      mirrorStem.position.set(side * (hw + 0.16), 1.28, -hl + 0.50);
      const mirrorHead = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.24, 0.13), darkTrimMat);
      mirrorHead.position.set(side * (hw + 0.17), 1.30, -hl + 0.48);
      bodyGroup.add(mirrorArm, mirrorStem, mirrorHead);
    }

    // Twin grey front passenger & driver seats with headrests (visible through clear windshield!)
    const seatMat = new THREE.MeshStandardMaterial({ color: '#9ca3af', roughness: 0.85, metalness: 0.05 });
    for (const sx of [-0.36, 0.36]) {
      const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.42), seatMat);
      cushion.position.set(sx, 0.98, -hl + 1.05);
      const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.48, 0.10), seatMat);
      backrest.position.set(sx, 1.24, -hl + 1.22);
      backrest.rotation.x = -0.10;
      const headrest = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 0.09), seatMat);
      headrest.position.set(sx, 1.56, -hl + 1.25);
      bodyGroup.add(cushion, backrest, headrest);
    }

    // Black rubber windshield surround trim & vertical B-pillar air vents
    const wsTopTrim = new THREE.Mesh(new THREE.BoxGeometry(W * 0.90, 0.05, 0.06), darkTrimMat);
    wsTopTrim.position.set(0, 1.79, -hl + 0.34);
    const wsBotTrim = new THREE.Mesh(new THREE.BoxGeometry(W * 0.90, 0.07, 0.06), darkTrimMat);
    wsBotTrim.position.set(0, 1.10, -hl + 0.18);
    bodyGroup.add(wsTopTrim, wsBotTrim);

    for (const side of [-1, 1]) {
      const bVent = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.22, 0.07), darkTrimMat);
      bVent.position.set(side * (hw - 0.015), 1.52, -hl + 1.26);
      bodyGroup.add(bVent);
    }

    bodyGroup.add(cabBody, roofCap, windshield, wsBanner);

    // === 3) BLACK SOFT-TOP CANOPY & VINYL SIDE CURTAINS (PASSENGER BAY) ===
    const canopyTop = new THREE.Mesh(new THREE.BoxGeometry(W * 0.96, 0.18, L * 0.62), canopyMat);
    canopyTop.position.set(0, 1.76, 0.64);
    canopyTop.castShadow = true;

    const canopyBack = new THREE.Mesh(new THREE.BoxGeometry(W * 0.94, 0.76, 0.08), canopyMat);
    canopyBack.position.set(0, 1.40, hl - 0.10);

    // Clear framed rear back window inside black canopy flap
    const rearBackWin = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.58, 0.42), curtainVinylMat);
    rearBackWin.position.set(0, 1.44, hl - 0.055);

    bodyGroup.add(canopyTop, canopyBack, rearBackWin);

    for (const side of [-1, 1]) {
      // Black canopy curtain frame behind front doors
      const curtainBody = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.74, L * 0.58), canopyMat);
      curtainBody.position.set(side * (hw - 0.025), 1.38, 0.66);
      bodyGroup.add(curtainBody);

      // 2 translucent rolled/framed plastic vinyl windows per side!
      for (const wz of [0.18, 1.18]) {
        const vWin = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.46), curtainVinylMat);
        vWin.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2;
        vWin.position.set(side * (hw + 0.002), 1.40, wz);
        bodyGroup.add(vWin);
      }
    }

    // === 4) WHITE TUBULAR STEEL ROOF LUGGAGE CARRIER RACK ===
    const rackGroup = new THREE.Group();
    const rackY = H + 0.02;
    for (const side of [-1, 1]) {
      const topRail = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, L * 0.72, 8), rackMat);
      topRail.rotation.x = Math.PI / 2;
      topRail.position.set(side * (hw * 0.78), rackY + 0.11, 0.22);
      const botRail = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.020, L * 0.74, 8), rackMat);
      botRail.rotation.x = Math.PI / 2;
      botRail.position.set(side * (hw * 0.78), rackY - 0.01, 0.22);
      rackGroup.add(topRail, botRail);
      for (let pz = -0.95; pz <= 1.35; pz += 0.57) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.16, 6), rackMat);
        post.position.set(side * (hw * 0.78), rackY + 0.04, pz);
        rackGroup.add(post);
      }
    }
    for (const cz of [-1.05, -0.35, 0.35, 1.05, 1.52]) {
      const cross = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, W * 0.78, 8), rackMat);
      cross.rotation.z = Math.PI / 2;
      cross.position.set(0, rackY + 0.02, cz);
      rackGroup.add(cross);
    }
    bodyGroup.add(rackGroup);

    // === 5) REAR TAILGATE, BUMPER, VERTICAL TAIL LAMPS & EXHAUST ===
    const rearBumper = new THREE.Mesh(new THREE.BoxGeometry(W * 1.0, 0.20, 0.18), bumperMat);
    rearBumper.position.set(0, 0.42, hl - 0.02);
    bodyGroup.add(rearBumper);

    for (const side of [-1, 1]) {
      const rLamp = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.34, 0.06), brakeLightMat);
      rLamp.position.set(side * (hw - 0.10), 0.76, hl - 0.02);
      const rTurn = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.12, 0.065), amberMat);
      rTurn.position.set(side * (hw - 0.10), 0.76, hl - 0.018);
      bodyGroup.add(rLamp, rTurn);
    }

    const exhaustTips: THREE.Object3D[] = [];
    const nitroFlames: THREE.Mesh[] = [];
    const tipGeo = new THREE.CylinderGeometry(0.04, 0.045, 0.22, 10);
    tipGeo.rotateX(Math.PI / 2);
    const tip = new THREE.Mesh(tipGeo, hubcapMat);
    tip.position.set(-0.46, 0.30, hl + 0.06);
    bodyGroup.add(tip);
    exhaustTips.push(tip);

    const flameGeo = new THREE.ConeGeometry(0.08, 1.0, 10);
    flameGeo.rotateX(Math.PI / 2);
    flameGeo.translate(0, 0, 0.5);
    const flame = new THREE.Mesh(
      flameGeo,
      new THREE.MeshBasicMaterial({ color: '#35a8ff', transparent: true, opacity: 0.0, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    flame.position.copy(tip.position);
    flame.visible = false;
    bodyGroup.add(flame);
    nitroFlames.push(flame);

    // Scrape decals
    const scrapeMat = new THREE.MeshBasicMaterial({
      map: this.scrapeTex, transparent: true, opacity: 0.0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4,
    });
    const scrapeDecals: THREE.Mesh[] = [];
    const addScrape = (sw: number, sh: number, pos: [number, number, number], rotY: number) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(sw, sh), scrapeMat.clone());
      m.position.set(pos[0], pos[1], pos[2]);
      m.rotation.y = rotY;
      m.visible = false;
      bodyGroup.add(m);
      scrapeDecals.push(m);
    };
    addScrape(1.0, 0.36, [0, 0.65, -hl - 0.05], Math.PI);
    addScrape(1.1, 0.38, [0, 0.72, hl + 0.05], 0);
    addScrape(1.4, 0.38, [-hw - 0.02, 0.72, 0], -Math.PI / 2);
    addScrape(1.4, 0.38, [hw + 0.02, 0.72, 0], Math.PI / 2);

    // === 6) COCKPIT & ROTATING STEERING WHEEL (Tall panoramic cab view!) ===
    const cockpitY = 1.24;
    const dash = new THREE.Mesh(new THREE.BoxGeometry(W * 0.88, 0.24, 0.42), alcantaraMat);
    dash.position.set(0, cockpitY - 0.14, -hl + 0.46);
    bodyGroup.add(dash);

    const { canvas: dashCanvas, ctx: dashCtx, texture: dashTex } = this.createDashCanvas();
    const dashScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.30, 0.115),
      new THREE.MeshBasicMaterial({ map: dashTex })
    );
    dashScreen.position.set(-0.34, cockpitY + 0.02, -hl + 0.66);
    dashScreen.rotation.x = -0.10;
    bodyGroup.add(dashScreen);

    const steeringColumnPivot = new THREE.Group();
    steeringColumnPivot.position.set(-0.34, cockpitY - 0.08, -hl + 0.80);
    steeringColumnPivot.rotation.x = -0.42;
    bodyGroup.add(steeringColumnPivot);

    const colShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.04, 0.26, 10), alcantaraMat);
    colShaft.rotation.x = Math.PI / 2;
    colShaft.position.set(0, 0, -0.13);
    steeringColumnPivot.add(colShaft);

    const steeringWheel = new THREE.Group();
    steeringColumnPivot.add(steeringWheel);
    steeringWheel.add(
      new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.022, 10, 28), darkTrimMat),
      new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.032, 0.024), darkTrimMat),
      new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.15, 0.024), darkTrimMat)
    );
    const swMark = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.048, 0.048), amberMat);
    swMark.position.set(0, 0.17, 0);
    steeringWheel.add(swMark);

    const cockpitAnchor = new THREE.Object3D();
    cockpitAnchor.position.set(-0.34, cockpitY + 0.24, -hl + 1.18);
    bodyGroup.add(cockpitAnchor);

    // === 7) COMPACT COMMERCIAL WHEELS ===
    const buildWheel = (isLeft: boolean) => {
      const pivot = new THREE.Group();
      const spinner = new THREE.Group();
      const r = spec.wheelRadius;
      const w = 0.21;
      const sSign = isLeft ? -1 : 1;

      const tireGeo = new THREE.CylinderGeometry(r, r, w, 24);
      tireGeo.rotateZ(Math.PI / 2);
      const tire = new THREE.Mesh(tireGeo, tireMat);
      tire.castShadow = true;
      spinner.add(tire);

      const rimGeo = new THREE.CylinderGeometry(r * 0.56, r * 0.56, w + 0.015, 16);
      rimGeo.rotateZ(Math.PI / 2);
      spinner.add(new THREE.Mesh(rimGeo, wheelMat));

      const capGeo = new THREE.CylinderGeometry(r * 0.26, r * 0.28, 0.04, 14);
      capGeo.rotateZ(Math.PI / 2);
      const cap = new THREE.Mesh(capGeo, hubcapMat);
      cap.position.x = sSign * (w * 0.52);
      spinner.add(cap);

      pivot.add(spinner);
      root.add(pivot);
      return { pivot, spinner };
    };

    const halfTrack = spec.trackWidth * 0.5;
    const halfWB = spec.wheelbase * 0.5;
    const wy = spec.wheelRadius;
    const fl = buildWheel(true); fl.pivot.position.set(-halfTrack, wy, -halfWB);
    const fr = buildWheel(false); fr.pivot.position.set(halfTrack, wy, -halfWB);
    const rl = buildWheel(true); rl.pivot.position.set(-halfTrack, wy, halfWB);
    const rr = buildWheel(false); rr.pivot.position.set(halfTrack, wy, halfWB);

    // Headlight SpotLights & subtle beams
    const headlightBeams: THREE.SpotLight[] = [];
    const headlightCones: THREE.Mesh[] = [];
    const coneGeo = new THREE.ConeGeometry(2.2, 16, 16, 1, true);
    coneGeo.rotateX(Math.PI / 2);
    coneGeo.translate(0, 0, -8);
    const coneMat = new THREE.MeshBasicMaterial({
      color: '#fff4cf', transparent: true, opacity: 0.07, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    });
    for (const side of [-1, 1]) {
      const spot = new THREE.SpotLight('#fff4cf', 34, 62, Math.PI * 0.24, 0.65, 1.3);
      spot.position.set(side * 0.57, 0.76, -hl - 0.1);
      spot.target.position.set(side * 1.0, 0, -32);
      bodyGroup.add(spot, spot.target);
      headlightBeams.push(spot);

      const cone = new THREE.Mesh(coneGeo, coneMat);
      cone.position.set(side * 0.57, 0.74, -hl - 0.16);
      bodyGroup.add(cone);
      headlightCones.push(cone);
    }

    const contactShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(W * 1.36, L * 1.18),
      new THREE.MeshBasicMaterial({ map: this.shadowTex, transparent: true, depthWrite: false, opacity: 0.74 })
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = 0.025;
    root.add(contactShadow);

    const underglowMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(W * 1.55, L * 1.25),
      new THREE.MeshBasicMaterial({ map: this.shadowTex, color: '#00d4ff', transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    underglowMesh.rotation.x = -Math.PI / 2;
    underglowMesh.position.y = 0.032;
    underglowMesh.visible = false;
    root.add(underglowMesh);

    return {
      root,
      bodyGroup,
      bodyMesh: lowerBody,
      bodyOrigPositions: null,
      wingGroup: null,
      stripeGroup: null,
      underglowMesh,
      glassMaterial: glassMat,
      scrapeDecals,
      damage: { front: 0, rear: 0, left: 0, right: 0, total: 0 },
      bodyMaterials: [bodyMat],
      wheelPivots: { fl: fl.pivot, fr: fr.pivot, rl: rl.pivot, rr: rr.pivot },
      wheelSpinners: { fl: fl.spinner, fr: fr.spinner, rl: rl.spinner, rr: rr.spinner },
      wheelMaterials: [wheelMat],
      caliperMaterials: [caliperMat],
      brakeDiscMaterials: [discMat],
      steeringWheel,
      headlightMeshes,
      headlightMaterials: [headlightMat],
      brakeLightMaterials: [brakeLightMat],
      headlightBeams,
      headlightCones,
      exhaustTips,
      nitroFlames,
      exteriorCabinMeshes: [cabBody, roofCap, windshield, wsBanner, ...sideGlassMeshes],
      cockpitOnlyMeshes: [],
      cockpitAnchor,
      dashSpeedCanvas: dashCanvas,
      dashSpeedCtx: dashCtx,
      dashSpeedTexture: dashTex,
      spec,
    };
  }

  /**
   * Real-time crash dent deformation + scuff decals + loosened wing / cracked headlight!
   */
  public applyImpactDamage(rig: VehicleRig, zone: 'front' | 'rear' | 'left' | 'right', intensity: number): void {
    const added = Math.max(0.06, intensity * 0.36);
    const dmg = Math.min(1, rig.damage[zone] + added);
    rig.damage[zone] = dmg;
    rig.damage.total = Math.min(1, rig.damage.total + intensity * 0.28);

    // Show scrape/scuff decal on the damaged zone
    const decalIdx = zone === 'front' ? 0 : zone === 'rear' ? 1 : zone === 'left' ? 2 : 3;
    const decal = rig.scrapeDecals[decalIdx];
    if (decal) {
      decal.visible = dmg > 0.1;
      (decal.material as THREE.MeshBasicMaterial).opacity = Math.min(0.92, dmg * 1.15);
    }

    // Tilt/loosen rear wing on heavy rear impact
    if (zone === 'rear' && rig.wingGroup && dmg > 0.25) {
      rig.wingGroup.rotation.z = 0.08 * dmg;
      rig.wingGroup.rotation.x = -0.06 * dmg;
    }

    // Crack/hide one headlight on heavy front impact
    if (zone === 'front' && dmg > 0.55 && rig.headlightMeshes[0]) {
      rig.headlightMeshes[0].visible = false;
    }

    // Physically dent & crumple the sculpted body mesh vertices!
    if (!rig.bodyMesh || !rig.bodyOrigPositions) return;
    const posAttr = rig.bodyMesh.geometry.getAttribute('position') as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    const orig = rig.bodyOrigPositions;
    const { length: L, width: W } = rig.spec.dimensions;
    const hl = L * 0.5;
    const hw = W * 0.5;

    for (let i = 0; i < posAttr.count; i++) {
      const ix = i * 3;
      const ox = orig[ix];
      const oy = orig[ix + 1];
      const oz = orig[ix + 2];

      let dent = 0;
      const wrinkle = 0.65 + 0.35 * Math.sin(ox * 17.3 + oz * 13.7 + oy * 9.1);

      if (zone === 'front' && oz < -hl * 0.45) {
        const f = THREE.MathUtils.clamp((-oz - hl * 0.45) / (hl * 0.55), 0, 1);
        dent = f * f * dmg * 0.28 * wrinkle;
        arr[ix + 2] = Math.max(arr[ix + 2], oz + dent);
        arr[ix + 1] = oy + dent * 0.14; // slight hood buckle upward!
      } else if (zone === 'rear' && oz > hl * 0.45) {
        const f = THREE.MathUtils.clamp((oz - hl * 0.45) / (hl * 0.55), 0, 1);
        dent = f * f * dmg * 0.24 * wrinkle;
        arr[ix + 2] = Math.min(arr[ix + 2], oz - dent);
      } else if (zone === 'left' && ox < -hw * 0.55) {
        const f = THREE.MathUtils.clamp((-ox - hw * 0.55) / (hw * 0.52), 0, 1);
        dent = f * dmg * 0.22 * wrinkle;
        arr[ix] = Math.max(arr[ix], ox + dent);
      } else if (zone === 'right' && ox > hw * 0.55) {
        const f = THREE.MathUtils.clamp((ox - hw * 0.55) / (hw * 0.52), 0, 1);
        dent = f * dmg * 0.22 * wrinkle;
        arr[ix] = Math.min(arr[ix], ox - dent);
      }
    }
    posAttr.needsUpdate = true;
    rig.bodyMesh.geometry.computeVertexNormals();
  }

  public repairVehicle(rig: VehicleRig): void {
    rig.damage = { front: 0, rear: 0, left: 0, right: 0, total: 0 };
    if (rig.bodyMesh && rig.bodyOrigPositions) {
      const posAttr = rig.bodyMesh.geometry.getAttribute('position') as THREE.BufferAttribute;
      (posAttr.array as Float32Array).set(rig.bodyOrigPositions);
      posAttr.needsUpdate = true;
      rig.bodyMesh.geometry.computeVertexNormals();
    }
    if (rig.wingGroup) {
      rig.wingGroup.rotation.set(0, 0, 0);
    }
    for (const hl of rig.headlightMeshes) hl.visible = true;
    for (const d of rig.scrapeDecals) {
      d.visible = false;
      (d.material as THREE.MeshBasicMaterial).opacity = 0;
    }
  }

  public applyPaint(rig: VehicleRig, paint: PaintSelection): void {
    const finishConfig: Record<PaintFinish, { metalness: number; roughness: number; clearcoat: number; clearcoatRoughness: number; iridescence: number }> = {
      metallic: { metalness: 0.88, roughness: 0.12, clearcoat: 1.0, clearcoatRoughness: 0.025, iridescence: 0.0 },
      matte: { metalness: 0.18, roughness: 0.68, clearcoat: 0.1, clearcoatRoughness: 0.45, iridescence: 0.0 },
      pearlescent: { metalness: 0.78, roughness: 0.10, clearcoat: 1.0, clearcoatRoughness: 0.02, iridescence: 1.0 },
    };
    const cfg = finishConfig[paint.finish];
    for (const m of rig.bodyMaterials) {
      m.color.set(paint.color);
      m.metalness = cfg.metalness;
      m.roughness = cfg.roughness;
      m.clearcoat = cfg.clearcoat;
      m.clearcoatRoughness = cfg.clearcoatRoughness;
      m.iridescence = cfg.iridescence;
      m.needsUpdate = true;
    }
    for (const m of rig.caliperMaterials) m.color.set(paint.caliperColor);
    for (const m of rig.wheelMaterials) m.color.set(paint.wheelTint);
    if (rig.underglowMesh) {
      const hasGlow = Boolean(paint.underglowColor);
      rig.underglowMesh.visible = hasGlow;
      if (hasGlow) {
        (rig.underglowMesh.material as THREE.MeshBasicMaterial).color.set(paint.underglowColor);
      }
    }
    if (rig.glassMaterial) {
      rig.glassMaterial.opacity = Math.max(0.35, Math.min(0.96, paint.windowTint ?? 0.86));
      rig.glassMaterial.needsUpdate = true;
    }
    if (rig.stripeGroup) {
      rig.stripeGroup.visible = Boolean(paint.racingStripe);
    }
    if (rig.wingGroup) {
      if (paint.spoilerStyle === 'none') {
        rig.wingGroup.visible = false;
      } else {
        rig.wingGroup.visible = true;
        const sy = paint.spoilerStyle === 'gt_wing' ? 1.18 : paint.spoilerStyle === 'ducktail' ? 0.65 : 1.0;
        const sx = paint.spoilerStyle === 'gt_wing' ? 1.12 : paint.spoilerStyle === 'ducktail' ? 0.88 : 1.0;
        rig.wingGroup.scale.set(sx, sy, 1.0);
      }
    }
  }

  public setLightsState(rig: VehicleRig, headlightsOn: boolean, braking: boolean, isNight: boolean, isLowLight = false): void {
    const hlIntensity = headlightsOn ? (isNight ? 4.2 : isLowLight ? 2.8 : 1.6) : 0.08;
    for (const m of rig.headlightMaterials) m.emissiveIntensity = hlIntensity;
    for (const spot of rig.headlightBeams) spot.visible = headlightsOn && isNight;
    for (const cone of rig.headlightCones) cone.visible = headlightsOn && (isNight || isLowLight);
    const blIntensity = braking ? 7.0 : headlightsOn ? 3.2 : 1.2;
    for (const m of rig.brakeLightMaterials) m.emissiveIntensity = blIntensity;
  }

  public disposeRig(rig: VehicleRig): void {
    rig.dashSpeedTexture.dispose();
    rig.root.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const m of mats) m.dispose();
      }
    });
  }
}
