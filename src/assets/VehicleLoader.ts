import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import type { CarSpec, PaintFinish, PaintSelection } from '../types';

export interface VehicleRig {
  root: THREE.Group;
  bodyGroup: THREE.Group; // pitches and rolls with weight transfer
  bodyMaterials: THREE.MeshPhysicalMaterial[];
  wheelPivots: {
    fl: THREE.Group;
    fr: THREE.Group;
    rl: THREE.Group;
    rr: THREE.Group;
  };
  wheelSpinners: {
    fl: THREE.Object3D;
    fr: THREE.Object3D;
    rl: THREE.Object3D;
    rr: THREE.Object3D;
  };
  wheelMaterials: THREE.MeshStandardMaterial[];
  caliperMaterials: THREE.MeshStandardMaterial[];
  brakeDiscMaterials: THREE.MeshStandardMaterial[];
  steeringWheel: THREE.Object3D;
  headlightMaterials: THREE.MeshStandardMaterial[];
  brakeLightMaterials: THREE.MeshStandardMaterial[];
  headlightBeams: THREE.SpotLight[];
  headlightCones: THREE.Mesh[];
  exhaustTips: THREE.Object3D[];
  nitroFlames: THREE.Mesh[];
  exteriorCabinMeshes: THREE.Object3D[];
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
  crown: number; // center hood/deck arch lift
}

/**
 * Generates a smooth, watertight sculpted automotive body mesh by lofting rounded
 * cross-sectional stations along the Z axis (forward = -Z) and subdividing smoothly.
 */
function buildSculptedLoftGeometry(stations: CrossSection[], radialSegs = 20): THREE.BufferGeometry {
  const numStations = stations.length;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let si = 0; si < numStations; si++) {
    const st = stations[si];
    const v = si / (numStations - 1);

    for (let ri = 0; ri <= radialSegs; ri++) {
      // theta goes from bottom-center (0) -> right side -> top-center -> left side -> bottom-center (2PI)
      const u = ri / radialSegs;
      const a = u * Math.PI * 2;
      const sx = Math.sin(a);
      const cy = Math.cos(a); // -1 = bottom, +1 = top

      let x = 0;
      let y = 0;
      const tTop = Math.max(0, cy);
      const tBot = Math.max(0, -cy);

      if (cy >= 0) {
        // Upper shoulder curve: smoothly transitions from wide flared haunch at yMid to sculpted shoulder at yTop
        const ease = Math.pow(tTop, 0.72);
        const w = st.halfWMid * (1 - ease * 0.24) + st.halfWTop * (ease * 0.24);
        x = Math.sign(sx) * Math.pow(Math.abs(sx), 0.76) * w;
        const arch = (1 - Math.abs(sx)) * st.crown;
        y = st.yMid + Math.pow(tTop, 0.65) * (st.yTop - st.yMid) + arch * tTop;
      } else {
        // Lower rocker curve: wide sill tucking cleanly into flat undertray
        const ease = Math.pow(tBot, 0.85);
        const w = st.halfWMid * (1 - ease * 0.14) + st.halfWBottom * (ease * 0.14);
        x = Math.sign(sx) * Math.pow(Math.abs(sx), 0.78) * w;
        y = st.yMid - Math.pow(tBot, 0.72) * (st.yMid - st.yBottom);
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

  // Cap front & rear ends smoothly
  const addCap = (stationIdx: number, flip: boolean) => {
    const st = stations[stationIdx];
    const centerIdx = positions.length / 3;
    positions.push(0, (st.yBottom + st.yTop) * 0.5, st.z);
    uvs.push(0.5, 0.5);
    const base = stationIdx * ringStride;
    for (let ri = 0; ri < radialSegs; ri++) {
      if (flip) {
        indices.push(centerIdx, base + ri + 1, base + ri);
      } else {
        indices.push(centerIdx, base + ri, base + ri + 1);
      }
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

/**
 * Generates a soft radial ground contact shadow canvas texture so the supercar sits planted on the road.
 */
function createContactShadowTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 128, 18, 64, 128, 62);
  grad.addColorStop(0, 'rgba(0,0,0,0.88)');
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

/**
 * Subtle carbon-fiber weave texture for splitters, diffusers, wings & interior.
 */
function createCarbonTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#12151a';
  ctx.fillRect(0, 0, 64, 64);
  for (let y = 0; y < 64; y += 8) {
    for (let x = 0; x < 64; x += 8) {
      ctx.fillStyle = ((x + y) / 8) % 2 === 0 ? '#212630' : '#14171d';
      ctx.fillRect(x, y, 6, 4);
      ctx.fillStyle = ((x + y) / 8) % 2 === 0 ? '#181c23' : '#262c36';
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

export class VehicleLoader {
  private gltfLoader: GLTFLoader;
  private dracoLoader: DRACOLoader;
  private shadowTex: THREE.CanvasTexture;
  private carbonTex: THREE.CanvasTexture;

  constructor() {
    this.gltfLoader = new GLTFLoader();
    this.dracoLoader = new DRACOLoader();
    this.dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');
    this.gltfLoader.setDRACOLoader(this.dracoLoader);
    this.shadowTex = createContactShadowTexture();
    this.carbonTex = createCarbonTexture();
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
        });
        return rig;
      } catch (err) {
        console.warn(`[VehicleLoader] Failed loading ${spec.glbPath}, using procedural fallback:`, err);
      }
    }

    const rig = this.buildProceduralSupercar(spec);
    this.applyPaint(rig, paint ?? {
      color: spec.defaultColor,
      finish: spec.defaultFinish,
      caliperColor: spec.defaultCaliper,
      wheelTint: spec.defaultWheelTint,
    });
    return rig;
  }

  private bindGLTFVehicle(sceneRoot: THREE.Group, spec: CarSpec): VehicleRig {
    const root = new THREE.Group();
    const bodyGroup = new THREE.Group();
    root.add(bodyGroup);
    bodyGroup.add(sceneRoot);

    const bodyMaterials: THREE.MeshPhysicalMaterial[] = [];
    const wheelMaterials: THREE.MeshStandardMaterial[] = [];
    const caliperMaterials: THREE.MeshStandardMaterial[] = [];
    const brakeDiscMaterials: THREE.MeshStandardMaterial[] = [];
    const headlightMaterials: THREE.MeshStandardMaterial[] = [];
    const brakeLightMaterials: THREE.MeshStandardMaterial[] = [];

    sceneRoot.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const m of mats) {
          if (m.name === spec.nodes.bodyMaterial && m instanceof THREE.MeshPhysicalMaterial) {
            bodyMaterials.push(m);
          } else if (m.name === spec.nodes.headlights && m instanceof THREE.MeshStandardMaterial) {
            headlightMaterials.push(m);
          } else if (m.name === spec.nodes.brakeLights && m instanceof THREE.MeshStandardMaterial) {
            brakeLightMaterials.push(m);
          }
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

    const exhaustTips = spec.nodes.exhaustTips
      .map((n) => sceneRoot.getObjectByName(n))
      .filter((o): o is THREE.Object3D => Boolean(o));

    const { canvas, ctx, texture } = this.createDashCanvas();

    return {
      root,
      bodyGroup,
      bodyMaterials,
      wheelPivots: { fl: fl.pivot, fr: fr.pivot, rl: rl.pivot, rr: rr.pivot },
      wheelSpinners: { fl: fl.spinner, fr: fr.spinner, rl: rl.spinner, rr: rr.spinner },
      wheelMaterials,
      caliperMaterials,
      brakeDiscMaterials,
      steeringWheel,
      headlightMaterials,
      brakeLightMaterials,
      headlightBeams: [],
      headlightCones: [],
      exhaustTips,
      nitroFlames: [],
      exteriorCabinMeshes: [],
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
   * Builds a high-craft sculpted widebody exotic supercar using multi-station smooth lofting.
   * Local forward direction is -Z.
   */
  private buildProceduralSupercar(spec: CarSpec): VehicleRig {
    const root = new THREE.Group();
    const bodyGroup = new THREE.Group();
    root.add(bodyGroup);

    const { length: L, width: W, height: H } = spec.dimensions;
    const hw = W * 0.5;
    const hl = L * 0.5;
    const isGTR = spec.id === 'kuroha_gtr';
    const isV12 = spec.id === 'apex_v12';
    const isTrack = spec.id === 'valkyrie_r';
    const isEV = spec.id === 'solar_evx';

    // Glossy Automotive Clearcoat PBR materials
    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: spec.defaultColor,
      metalness: 0.84,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      reflectivity: 1.0,
      envMapIntensity: 1.65,
    });
    const carbonMat = new THREE.MeshStandardMaterial({
      map: this.carbonTex,
      color: '#1b1f27',
      metalness: 0.42,
      roughness: 0.32,
      envMapIntensity: 1.2,
    });
    const ventMat = new THREE.MeshStandardMaterial({
      color: '#090b0f',
      metalness: 0.3,
      roughness: 0.72,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: '#0b1320',
      metalness: 0.35,
      roughness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      transparent: true,
      opacity: 0.9,
      envMapIntensity: 2.0,
    });
    const headlightMat = new THREE.MeshStandardMaterial({
      color: '#f5fbff',
      emissive: '#dff2ff',
      emissiveIntensity: 3.8,
      roughness: 0.08,
    });
    const brakeLightMat = new THREE.MeshStandardMaterial({
      color: '#7a0a10',
      emissive: '#ff1f33',
      emissiveIntensity: 2.8,
      roughness: 0.15,
    });
    const wheelMat = new THREE.MeshStandardMaterial({
      color: spec.defaultWheelTint,
      metalness: 0.9,
      roughness: 0.2,
      envMapIntensity: 1.5,
    });
    const lipRimMat = new THREE.MeshStandardMaterial({
      color: '#dce3ee',
      metalness: 0.96,
      roughness: 0.12,
    });
    const tireMat = new THREE.MeshStandardMaterial({
      color: '#14161a',
      metalness: 0.06,
      roughness: 0.78,
    });
    const caliperMat = new THREE.MeshStandardMaterial({
      color: spec.defaultCaliper,
      metalness: 0.5,
      roughness: 0.25,
    });
    const discMat = new THREE.MeshStandardMaterial({
      color: '#88909c',
      metalness: 0.92,
      roughness: 0.22,
      emissive: '#ff4a00',
      emissiveIntensity: 0,
    });
    const interiorMat = new THREE.MeshStandardMaterial({ color: '#181b21', roughness: 0.85 });

    // === 1) SCULPTED WIDEBODY LOFTED CHASSIS ===
    // Low aggressive nose (-hl) -> flared front fenders -> pinched waist -> wide muscular rear haunches -> tapered tail (+hl)
    const waistW = isTrack ? 0.86 : isV12 ? 0.89 : isEV ? 0.91 : 0.94;
    const deckH = isGTR ? 0.94 : isV12 ? 0.84 : isTrack ? 0.79 : 0.88;
    const noseH = isGTR ? 0.54 : isTrack ? 0.42 : 0.47;

    const lowerStations: CrossSection[] = [
      { z: -hl,         halfWBottom: hw * 0.74, halfWMid: hw * 0.80, halfWTop: hw * 0.68, yBottom: 0.20, yMid: 0.30, yTop: 0.40, crown: 0.04 },
      { z: -hl + 0.35,  halfWBottom: hw * 0.92, halfWMid: hw * 0.96, halfWTop: hw * 0.86, yBottom: 0.17, yMid: 0.38, yTop: noseH + 0.08, crown: 0.06 },
      { z: -hl + 0.92,  halfWBottom: hw * 0.96, halfWMid: hw * 1.03, halfWTop: hw * 0.94, yBottom: 0.17, yMid: 0.50, yTop: deckH - 0.14, crown: 0.05 }, // front fender bulge
      { z: -0.78,       halfWBottom: hw * 0.92, halfWMid: hw * 0.95, halfWTop: hw * 0.88, yBottom: 0.17, yMid: 0.52, yTop: deckH - 0.06, crown: 0.04 }, // base of windshield
      { z: 0.0,         halfWBottom: hw * waistW, halfWMid: hw * (waistW + 0.02), halfWTop: hw * 0.86, yBottom: 0.17, yMid: 0.52, yTop: deckH - 0.04, crown: 0.03 }, // pinched aero door waist
      { z: 0.86,        halfWBottom: hw * 0.98, halfWMid: hw * 1.06, halfWTop: hw * 0.98, yBottom: 0.18, yMid: 0.54, yTop: deckH + 0.02, crown: 0.04 }, // muscular rear haunch
      { z: hl - 0.55,   halfWBottom: hw * 0.96, halfWMid: hw * 1.02, halfWTop: hw * 0.94, yBottom: 0.21, yMid: 0.53, yTop: deckH - 0.02, crown: 0.03 },
      { z: hl - 0.08,   halfWBottom: hw * 0.88, halfWMid: hw * 0.94, halfWTop: hw * 0.86, yBottom: 0.25, yMid: 0.49, yTop: deckH - 0.10, crown: 0.02 },
      { z: hl,          halfWBottom: hw * 0.84, halfWMid: hw * 0.88, halfWTop: hw * 0.80, yBottom: 0.26, yMid: 0.48, yTop: deckH - 0.14, crown: 0.01 },
    ];
    const bodyMesh = new THREE.Mesh(buildSculptedLoftGeometry(lowerStations, 24), bodyMat);
    bodyMesh.castShadow = true;
    bodyMesh.receiveShadow = true;
    bodyGroup.add(bodyMesh);

    // === 2) SLEEK TEARDROP CANOPY (GLASSHOUSE) ===
    const canopyPeakY = H;
    const canopyStations: CrossSection[] = [
      { z: isGTR ? -1.05 : -1.28, halfWBottom: hw * 0.72, halfWMid: hw * 0.70, halfWTop: hw * 0.56, yBottom: deckH - 0.12, yMid: deckH - 0.06, yTop: deckH + 0.01, crown: 0.03 },
      { z: isGTR ? -0.42 : -0.48, halfWBottom: hw * 0.76, halfWMid: hw * 0.72, halfWTop: hw * 0.56, yBottom: deckH - 0.06, yMid: deckH + 0.18, yTop: canopyPeakY - 0.03, crown: 0.05 },
      { z: isGTR ? 0.28 : 0.18,   halfWBottom: hw * 0.75, halfWMid: hw * 0.70, halfWTop: hw * 0.54, yBottom: deckH - 0.05, yMid: deckH + 0.20, yTop: canopyPeakY, crown: 0.05 },
      { z: isGTR ? 0.92 : 0.86,   halfWBottom: hw * 0.72, halfWMid: hw * 0.66, halfWTop: hw * 0.48, yBottom: deckH - 0.04, yMid: deckH + 0.10, yTop: canopyPeakY - 0.16, crown: 0.03 },
      { z: isGTR ? 1.44 : 1.56,   halfWBottom: hw * 0.62, halfWMid: hw * 0.56, halfWTop: hw * 0.42, yBottom: deckH - 0.08, yMid: deckH - 0.02, yTop: deckH + 0.03, crown: 0.02 },
    ];
    const cabin = new THREE.Mesh(buildSculptedLoftGeometry(canopyStations, 18), glassMat);
    cabin.castShadow = true;
    bodyGroup.add(cabin);

    // Sculpted roof panel crown
    const roofCap = new THREE.Mesh(
      new THREE.BoxGeometry(W * 0.50, 0.055, isGTR ? 0.98 : 0.78),
      isTrack || isV12 ? carbonMat : bodyMat
    );
    roofCap.position.set(0, canopyPeakY + 0.005, isGTR ? 0.02 : -0.08);
    roofCap.castShadow = true;
    bodyGroup.add(roofCap);

    // Mid-engine louvers / rear window slats on V12 & Track
    if (isV12 || isTrack) {
      for (let i = 0; i < 4; i++) {
        const louver = new THREE.Mesh(new THREE.BoxGeometry(W * 0.46, 0.028, 0.14), carbonMat);
        louver.position.set(0, canopyPeakY - 0.18 - i * 0.055, 0.95 + i * 0.22);
        louver.rotation.x = 0.26;
        bodyGroup.add(louver);
      }
    }

    // === 3) AERO HARDWARE: SPLITTER, CANARDS, SIDE SKIRTS, SIDE VENTS, DIFFUSER ===
    const splitter = new THREE.Mesh(new THREE.BoxGeometry(W * 1.03, 0.045, 0.56), carbonMat);
    splitter.position.set(0, 0.155, -hl + 0.16);
    bodyGroup.add(splitter);

    // Front lip accent stripe
    const lipAccent = new THREE.Mesh(new THREE.BoxGeometry(W * 1.01, 0.018, 0.08), caliperMat);
    lipAccent.position.set(0, 0.155, -hl - 0.11);
    bodyGroup.add(lipAccent);

    // Front dark grille intake
    const frontIntake = new THREE.Mesh(new THREE.BoxGeometry(W * 0.70, 0.19, 0.10), ventMat);
    frontIntake.position.set(0, 0.26, -hl - 0.01);
    bodyGroup.add(frontIntake);

    // Carbon side skirts & deep side air-intake blades behind front wheels
    for (const side of [-1, 1]) {
      const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.05, spec.wheelbase - 0.35), carbonMat);
      skirt.position.set(side * (hw * 0.98), 0.16, 0);
      bodyGroup.add(skirt);

      const intakeScoop = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.34, 0.65), ventMat);
      intakeScoop.position.set(side * (hw * 0.94), 0.48, 0.24);
      bodyGroup.add(intakeScoop);

      // Front aero canards on Track / GT-R
      if (isTrack || isGTR) {
        const canard = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.025, 0.32), carbonMat);
        canard.position.set(side * (hw * 0.94), 0.34, -hl + 0.34);
        canard.rotation.z = side * 0.22;
        bodyGroup.add(canard);
      }

      // Sculpted aerodynamic side wing mirrors
      const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.07, 0.16), carbonMat);
      mirror.position.set(side * (hw * 0.96), deckH + 0.04, -0.68);
      mirror.rotation.y = side * -0.18;
      const stalk = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.035, 0.06), carbonMat);
      stalk.position.set(side * (hw * 0.84), deckH - 0.01, -0.68);
      bodyGroup.add(mirror, stalk);
    }

    // Rear sculpted carbon diffuser + 6 vertical shark strakes
    const diffuser = new THREE.Mesh(new THREE.BoxGeometry(W * 0.90, 0.22, 0.32), carbonMat);
    diffuser.position.set(0, 0.24, hl - 0.02);
    bodyGroup.add(diffuser);
    for (let i = -3; i <= 3; i++) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.22, 0.36), ventMat);
      fin.position.set(i * (W * 0.12), 0.24, hl + 0.05);
      bodyGroup.add(fin);
    }

    // Rear GT Wing / Swan-Neck Aero Spoiler
    if (isGTR || isV12 || isTrack) {
      const wingW = isTrack ? W * 1.12 : W * 0.98;
      const wingH = isTrack ? canopyPeakY + 0.06 : isV12 ? deckH + 0.34 : deckH + 0.26;
      const wingD = isTrack ? 0.42 : 0.30;
      const wingBlade = new THREE.Mesh(new THREE.BoxGeometry(wingW, 0.042, wingD), carbonMat);
      wingBlade.position.set(0, wingH, hl - 0.12);
      wingBlade.rotation.x = isTrack ? 0.14 : 0.08;
      wingBlade.castShadow = true;
      bodyGroup.add(wingBlade);

      for (const side of [-1, 1]) {
        const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.04, wingH - deckH + 0.12, 0.22), carbonMat);
        pylon.position.set(side * (wingW * 0.28), (wingH + deckH - 0.06) * 0.5, hl - 0.16);
        bodyGroup.add(pylon);

        const endplate = new THREE.Mesh(new THREE.BoxGeometry(0.035, isTrack ? 0.34 : 0.22, wingD + 0.14), isTrack ? bodyMat : carbonMat);
        endplate.position.set(side * (wingW * 0.5), wingH - 0.02, hl - 0.12);
        bodyGroup.add(endplate);
      }
    } else if (isEV) {
      // Integrated glowing aero ducktail blade
      const lip = new THREE.Mesh(new THREE.BoxGeometry(W * 0.88, 0.045, 0.22), carbonMat);
      lip.position.set(0, deckH - 0.02, hl - 0.08);
      lip.rotation.x = 0.26;
      bodyGroup.add(lip);
    }

    // Track shark fin + roof snorkel on Valkyrie R
    if (isTrack) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.26, 1.05), carbonMat);
      fin.position.set(0, canopyPeakY - 0.14, 0.92);
      bodyGroup.add(fin);
    }

    // === 4) RECESSED LED HEADLIGHTS & ICONIC SUPERCAR TAILLIGHTS ===
    const hlY = isGTR ? 0.56 : 0.46;
    const hlZ = -hl + 0.30;
    for (const side of [-1, 1]) {
      const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.095, 0.28), ventMat);
      bezel.position.set(side * (hw * 0.66), hlY, hlZ);
      bezel.rotation.y = side * -0.22;
      const drl = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.052, 0.12), headlightMat);
      drl.position.set(side * (hw * 0.66), hlY + 0.005, hlZ - 0.08);
      drl.rotation.y = side * -0.22;
      bodyGroup.add(bezel, drl);
    }
    if (isEV) {
      const drlBar = new THREE.Mesh(new THREE.BoxGeometry(W * 0.78, 0.04, 0.09), headlightMat);
      drlBar.position.set(0, hlY, -hl + 0.12);
      bodyGroup.add(drlBar);
    }

    // Rear recessed black fascia panel makes glowing red taillights POP wildly!
    const rearFascia = new THREE.Mesh(new THREE.BoxGeometry(W * 0.84, 0.26, 0.10), ventMat);
    rearFascia.position.set(0, deckH - 0.26, hl + 0.02);
    bodyGroup.add(rearFascia);

    const rearLightZ = hl + 0.075;
    if (isGTR) {
      // Iconic quad circular GT-R afterburner rings!
      for (const side of [-1, 1]) {
        for (const offset of [0.24, 0.36]) {
          const ring = new THREE.Mesh(
            new THREE.TorusGeometry(0.088, 0.026, 12, 24),
            brakeLightMat
          );
          ring.position.set(side * offset * W * 0.96, deckH - 0.24, rearLightZ);
          bodyGroup.add(ring);
        }
      }
    } else {
      // Ultra-sharp full-width cyber LED taillight bar + outer boomerang fangs
      const blade = new THREE.Mesh(new THREE.BoxGeometry(W * 0.82, 0.055, 0.08), brakeLightMat);
      blade.position.set(0, deckH - 0.24, rearLightZ);
      bodyGroup.add(blade);
      for (const side of [-1, 1]) {
        const outer = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.11, 0.09), brakeLightMat);
        outer.position.set(side * (hw * 0.66), deckH - 0.22, rearLightZ + 0.005);
        bodyGroup.add(outer);
      }
    }

    // Exhaust tips & Nitro Flame cones
    const exhaustTips: THREE.Object3D[] = [];
    const nitroFlames: THREE.Mesh[] = [];
    const tipGeo = new THREE.CylinderGeometry(0.058, 0.064, 0.20, 16);
    tipGeo.rotateX(Math.PI / 2);
    const tipMat = new THREE.MeshStandardMaterial({ color: '#dce4ef', metalness: 0.96, roughness: 0.14 });
    const flameGeo = new THREE.ConeGeometry(0.11, 1.35, 12);
    flameGeo.rotateX(Math.PI / 2);
    flameGeo.translate(0, 0, 0.66);
    const flameMat = new THREE.MeshBasicMaterial({
      color: isEV ? '#00e5ff' : '#35a8ff',
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const tipXs = isGTR ? [-0.62, -0.45, 0.45, 0.62] : isTrack ? [0] : isEV ? [-0.54, 0.54] : [-0.26, 0.26];
    for (const tx of tipXs) {
      const tip = new THREE.Mesh(tipGeo, isEV ? carbonMat : tipMat);
      tip.position.set(tx, isTrack ? 0.34 : 0.27, hl + 0.10);
      if (!isEV) bodyGroup.add(tip);
      exhaustTips.push(tip);

      const flame = new THREE.Mesh(flameGeo, flameMat.clone());
      flame.position.copy(tip.position);
      flame.visible = false;
      bodyGroup.add(flame);
      nitroFlames.push(flame);
    }

    // === 5) COCKPIT INTERIOR ===
    const cockpitBaseY = Math.max(deckH - 0.02, H - 0.28);
    const dash = new THREE.Mesh(new THREE.BoxGeometry(W * 0.68, 0.22, 0.40), interiorMat);
    dash.position.set(0, cockpitBaseY - 0.08, -0.68);
    bodyGroup.add(dash);

    const { canvas: dashCanvas, ctx: dashCtx, texture: dashTex } = this.createDashCanvas();
    const dashScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.34, 0.125),
      new THREE.MeshBasicMaterial({ map: dashTex })
    );
    dashScreen.position.set(-0.34, cockpitBaseY + 0.05, -0.49);
    dashScreen.rotation.x = -0.14;
    bodyGroup.add(dashScreen);

    const steeringWheel = new THREE.Group();
    steeringWheel.position.set(-0.34, cockpitBaseY - 0.02, -0.34);
    const swRim = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.019, 10, 24), carbonMat);
    const swCenter = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.07, 0.03), interiorMat);
    const swMarker = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.042, 0.04), caliperMat);
    swMarker.position.set(0, 0.145, 0);
    steeringWheel.add(swRim, swCenter, swMarker);
    bodyGroup.add(steeringWheel);

    const cockpitAnchor = new THREE.Object3D();
    cockpitAnchor.position.set(-0.34, cockpitBaseY + 0.22, 0.12);
    bodyGroup.add(cockpitAnchor);

    const exteriorCabinMeshes: THREE.Object3D[] = [cabin, roofCap];

    // === 6) DEEP-DISH CONCAVE MULTI-SPOKE FORGED WHEELS ===
    const buildWheel = (isLeft: boolean, isRear: boolean) => {
      const pivot = new THREE.Group();
      const spinner = new THREE.Group();
      const r = spec.wheelRadius;
      const w = isRear ? 0.34 : 0.28;
      const sideSign = isLeft ? -1 : 1;

      const tireGeo = new THREE.CylinderGeometry(r, r, w, 32);
      tireGeo.rotateZ(Math.PI / 2);
      const tire = new THREE.Mesh(tireGeo, tireMat);
      tire.castShadow = true;
      tire.receiveShadow = true;
      spinner.add(tire);

      // Polished outer rim lip ring
      const lipRing = new THREE.Mesh(new THREE.TorusGeometry(r * 0.74, 0.02, 10, 28), lipRimMat);
      lipRing.rotation.y = Math.PI / 2;
      lipRing.position.x = sideSign * (w * 0.48);
      spinner.add(lipRing);

      // Inner dark barrel
      const barrelGeo = new THREE.CylinderGeometry(r * 0.72, r * 0.72, w * 0.90, 24, 1, true);
      barrelGeo.rotateZ(Math.PI / 2);
      spinner.add(new THREE.Mesh(barrelGeo, wheelMat));

      // Forged twin-spoke Y-design
      const spokeCount = isTrack ? 7 : isEV ? 5 : 10;
      const spokeGeo = new THREE.BoxGeometry(0.036, r * 0.68, isEV ? 0.068 : 0.034);
      for (let i = 0; i < spokeCount; i++) {
        const angle = (i / spokeCount) * Math.PI * 2;
        const spoke = new THREE.Mesh(spokeGeo, wheelMat);
        spoke.position.set(sideSign * (w * 0.38), Math.cos(angle) * r * 0.35, Math.sin(angle) * r * 0.35);
        spoke.rotation.x = angle;
        spinner.add(spoke);
      }

      // Center-lock anodized nut
      const hubGeo = new THREE.CylinderGeometry(r * 0.16, r * 0.18, 0.06, 16);
      hubGeo.rotateZ(Math.PI / 2);
      const hub = new THREE.Mesh(hubGeo, caliperMat);
      hub.position.x = sideSign * (w * 0.42);
      spinner.add(hub);

      // Cross-drilled carbon ceramic rotor
      const discGeo = new THREE.CylinderGeometry(r * 0.56, r * 0.56, 0.04, 24);
      discGeo.rotateZ(Math.PI / 2);
      const disc = new THREE.Mesh(discGeo, discMat);
      disc.position.x = sideSign * (w * 0.16);
      spinner.add(disc);

      // Oversized painted monoblock brake caliper
      const cal = new THREE.Mesh(new THREE.BoxGeometry(0.10, r * 0.44, r * 0.25), caliperMat);
      cal.position.set(sideSign * (w * 0.22), 0.06, isRear ? -r * 0.38 : r * 0.38);
      pivot.add(cal);

      pivot.add(spinner);
      return { pivot, spinner };
    };

    const frontZ = -spec.wheelbase * 0.5;
    const rearZ = spec.wheelbase * 0.5;
    const halfTrack = spec.trackWidth * 0.5 + 0.10;

    const fl = buildWheel(true, false);
    fl.pivot.position.set(-halfTrack, spec.wheelRadius, frontZ);
    const fr = buildWheel(false, false);
    fr.pivot.position.set(halfTrack, spec.wheelRadius, frontZ);
    const rl = buildWheel(true, true);
    rl.pivot.position.set(-halfTrack - 0.04, spec.wheelRadius, rearZ);
    const rr = buildWheel(false, true);
    rr.pivot.position.set(halfTrack + 0.04, spec.wheelRadius, rearZ);

    root.add(fl.pivot, fr.pivot, rl.pivot, rr.pivot);

    // === 7) SOFT SPOTLIGHTS & VOLUMETRIC FADE HEADLIGHT BEAMS ===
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
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          vUv = uv;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          float distFade = pow(clamp(vUv.y, 0.0, 1.0), 1.8) * (1.0 - smoothstep(0.92, 1.0, vUv.y));
          float edgeFade = pow(abs(dot(vNormal, vViewDir)), 1.65);
          gl_FragColor = vec4(uColor, distFade * edgeFade * 0.14);
        }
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

    // Soft radial contact shadow under car
    const shadowMat = new THREE.MeshBasicMaterial({
      map: this.shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.72,
    });
    const contactShadow = new THREE.Mesh(new THREE.PlaneGeometry(W * 1.38, L * 1.24), shadowMat);
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = 0.025;
    root.add(contactShadow);

    return {
      root,
      bodyGroup,
      bodyMaterials: [bodyMat],
      wheelPivots: { fl: fl.pivot, fr: fr.pivot, rl: rl.pivot, rr: rr.pivot },
      wheelSpinners: { fl: fl.spinner, fr: fr.spinner, rl: rl.spinner, rr: rr.spinner },
      wheelMaterials: [wheelMat],
      caliperMaterials: [caliperMat],
      brakeDiscMaterials: [discMat],
      steeringWheel,
      headlightMaterials: [headlightMat],
      brakeLightMaterials: [brakeLightMat],
      headlightBeams,
      headlightCones,
      exhaustTips,
      nitroFlames,
      exteriorCabinMeshes,
      cockpitAnchor,
      dashSpeedCanvas: dashCanvas,
      dashSpeedCtx: dashCtx,
      dashSpeedTexture: dashTex,
      spec,
    };
  }

  public applyPaint(rig: VehicleRig, paint: PaintSelection): void {
    const finishConfig: Record<PaintFinish, { metalness: number; roughness: number; clearcoat: number; clearcoatRoughness: number; iridescence: number }> = {
      metallic: { metalness: 0.86, roughness: 0.14, clearcoat: 1.0, clearcoatRoughness: 0.03, iridescence: 0.0 },
      matte: { metalness: 0.18, roughness: 0.68, clearcoat: 0.1, clearcoatRoughness: 0.45, iridescence: 0.0 },
      pearlescent: { metalness: 0.74, roughness: 0.12, clearcoat: 1.0, clearcoatRoughness: 0.02, iridescence: 1.0 },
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
  }

  public setLightsState(rig: VehicleRig, headlightsOn: boolean, braking: boolean, isNight: boolean): void {
    const hlIntensity = headlightsOn ? (isNight ? 4.0 : 1.5) : 0.08;
    for (const m of rig.headlightMaterials) m.emissiveIntensity = hlIntensity;
    for (const spot of rig.headlightBeams) spot.visible = headlightsOn && isNight;
    for (const cone of rig.headlightCones) cone.visible = headlightsOn && isNight;
    const blIntensity = braking ? 6.8 : headlightsOn ? 3.2 : 1.1;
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
