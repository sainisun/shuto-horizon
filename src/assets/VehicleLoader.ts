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

export class VehicleLoader {
  private gltfLoader: GLTFLoader;
  private dracoLoader: DRACOLoader;

  constructor() {
    this.gltfLoader = new GLTFLoader();
    this.dracoLoader = new DRACOLoader();
    this.dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');
    this.gltfLoader.setDRACOLoader(this.dracoLoader);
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

  /**
   * Maps an external Sketchfab / Blender .glb vehicle using cars.json node names.
   */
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

    // RPM arc strip along top
    const barW = Math.round(232 * Math.min(1, Math.max(0, rpmRatio)));
    ctx.fillStyle = '#182233';
    ctx.fillRect(12, 10, 232, 10);
    ctx.fillStyle = rpmRatio > 0.88 ? '#ff3a3a' : rpmRatio > 0.65 ? '#ffaa2b' : '#28d8ff';
    ctx.fillRect(12, 10, barW, 10);

    // Speed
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
   * Builds a high-detail multi-part procedural supercar with unique silhouette per CarId.
   * Local forward direction is -Z.
   */
  private buildProceduralSupercar(spec: CarSpec): VehicleRig {
    const root = new THREE.Group();
    const bodyGroup = new THREE.Group();
    root.add(bodyGroup);

    const { length: L, width: W, height: H } = spec.dimensions;
    const isGTR = spec.id === 'kuroha_gtr';
    const isV12 = spec.id === 'apex_v12';
    const isTrack = spec.id === 'valkyrie_r';
    const isEV = spec.id === 'solar_evx';

    // Shared materials
    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: spec.defaultColor,
      metalness: 0.72,
      roughness: 0.22,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      reflectivity: 1.0,
    });
    const carbonMat = new THREE.MeshStandardMaterial({
      color: '#17191f',
      metalness: 0.35,
      roughness: 0.38,
    });
    const trimMat = new THREE.MeshStandardMaterial({
      color: '#0e1014',
      metalness: 0.5,
      roughness: 0.55,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: '#0b1018',
      metalness: 0.15,
      roughness: 0.05,
      transmission: 0.18,
      transparent: true,
      opacity: 0.88,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
    });
    const headlightMat = new THREE.MeshStandardMaterial({
      color: '#f5fbff',
      emissive: '#d8eeff',
      emissiveIntensity: 3.4,
      roughness: 0.1,
    });
    const brakeLightMat = new THREE.MeshStandardMaterial({
      color: '#7a0a10',
      emissive: '#ff1b2d',
      emissiveIntensity: 1.6,
      roughness: 0.2,
    });
    const wheelMat = new THREE.MeshStandardMaterial({
      color: spec.defaultWheelTint,
      metalness: 0.85,
      roughness: 0.28,
    });
    const tireMat = new THREE.MeshStandardMaterial({
      color: '#141518',
      metalness: 0.05,
      roughness: 0.82,
    });
    const caliperMat = new THREE.MeshStandardMaterial({
      color: spec.defaultCaliper,
      metalness: 0.55,
      roughness: 0.3,
    });
    const discMat = new THREE.MeshStandardMaterial({
      color: '#6b7078',
      metalness: 0.9,
      roughness: 0.25,
      emissive: '#ff4800',
      emissiveIntensity: 0,
    });
    const interiorMat = new THREE.MeshStandardMaterial({
      color: '#1a1c22',
      roughness: 0.85,
    });

    // Helper: extruded side profile along X axis centered on 0
    const buildProfile = (pts: [number, number][], width: number, bevel = 0.09, mat: THREE.Material) => {
      const shape = new THREE.Shape();
      shape.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) shape.lineTo(pts[i][0], pts[i][1]);
      shape.closePath();

      const geo = new THREE.ExtrudeGeometry(shape, {
        depth: width - bevel * 2,
        bevelEnabled: true,
        bevelThickness: bevel,
        bevelSize: bevel * 0.65,
        bevelSegments: 4,
        curveSegments: 10,
      });
      geo.translate(0, 0, -(width - bevel * 2) / 2);
      // Extrude shape X=forward (+Z after rotateY(-PI/2) -> wait: shape X maps to -Z when rotateY(+PI/2))
      geo.rotateY(Math.PI / 2);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      return mesh;
    };

    const halfL = L * 0.5;
    const baseY = 0.19;

    // Distinct silhouette per car!
    let lowerPts: [number, number][];
    let cabinPts: [number, number][];

    if (isGTR) {
      // Iconic muscular JDM GT-R coupe silhouette
      lowerPts = [
        [-halfL, baseY + 0.12],
        [-halfL + 0.18, baseY + 0.68],
        [-halfL + 0.72, baseY + 0.76],
        [-0.35, baseY + 0.79],
        [halfL - 0.95, baseY + 0.73],
        [halfL - 0.12, baseY + 0.55],
        [halfL, baseY + 0.25],
        [halfL - 0.05, baseY],
        [-halfL + 0.06, baseY],
      ];
      cabinPts = [
        [-1.32, baseY + 0.70],
        [-0.86, H - 0.04],
        [0.42, H - 0.02],
        [1.12, baseY + 0.68],
      ];
    } else if (isV12) {
      // Wedge mid-engine Italian/Japanese hypercar
      lowerPts = [
        [-halfL, baseY + 0.08],
        [-halfL + 0.35, baseY + 0.58],
        [-1.05, baseY + 0.66],
        [0.45, baseY + 0.68],
        [halfL - 0.8, baseY + 0.58],
        [halfL - 0.06, baseY + 0.30],
        [halfL, baseY + 0.16],
        [halfL - 0.08, baseY],
        [-halfL + 0.05, baseY],
      ];
      cabinPts = [
        [-1.28, baseY + 0.56],
        [-0.36, H - 0.02],
        [0.58, H - 0.04],
        [1.56, baseY + 0.58],
      ];
    } else if (isTrack) {
      // Extreme low-slung Valkyrie track aero silhouette
      lowerPts = [
        [-halfL, baseY + 0.12],
        [-halfL + 0.32, baseY + 0.52],
        [-1.2, baseY + 0.58],
        [0.4, baseY + 0.60],
        [halfL - 0.85, baseY + 0.50],
        [halfL - 0.12, baseY + 0.28],
        [halfL, baseY + 0.14],
        [halfL - 0.06, baseY - 0.02],
        [-halfL + 0.04, baseY - 0.02],
      ];
      cabinPts = [
        [-1.25, baseY + 0.50],
        [-0.35, H - 0.01],
        [0.48, H - 0.03],
        [1.42, baseY + 0.50],
      ];
    } else {
      // Solar EV-X sleek futuristic fastback hypercar
      lowerPts = [
        [-halfL, baseY + 0.10],
        [-halfL + 0.42, baseY + 0.60],
        [-0.95, baseY + 0.68],
        [0.5, baseY + 0.72],
        [halfL - 0.75, baseY + 0.60],
        [halfL - 0.06, baseY + 0.36],
        [halfL, baseY + 0.18],
        [halfL - 0.08, baseY],
        [-halfL + 0.06, baseY],
      ];
      cabinPts = [
        [-1.35, baseY + 0.58],
        [-0.45, H - 0.01],
        [0.72, H - 0.03],
        [1.76, baseY + 0.58],
      ];
    }

    // Main lower sculpted chassis (Shape X maps to -Z when rotated +PI/2, so positive shape X is front? Wait:
    // Let's check: rotateY(+PI/2) transforms (x,y,z) -> (z, y, -x). So shape X = +halfL goes to Z = -halfL (FORWARD!). Exact match!
    const chassis = buildProfile(lowerPts, W - 0.08, 0.11, bodyMat);
    bodyGroup.add(chassis);

    // Sculpted wider fender haunches (FL, FR, RL, RR)
    const archGeo = new THREE.BoxGeometry(0.18, 0.44, 1.05);
    const frontZ = -spec.wheelbase * 0.5;
    const rearZ = spec.wheelbase * 0.5;
    const archPositions: [number, number, number][] = [
      [-W * 0.47, baseY + 0.38, frontZ],
      [W * 0.47, baseY + 0.38, frontZ],
      [-W * 0.49, baseY + 0.41, rearZ],
      [W * 0.49, baseY + 0.41, rearZ],
    ];
    for (const [ax, ay, az] of archPositions) {
      const arch = new THREE.Mesh(archGeo, bodyMat);
      arch.position.set(ax, ay, az);
      arch.castShadow = true;
      bodyGroup.add(arch);
    }

    // Dark tinted greenhouse cabin
    const cabin = buildProfile(cabinPts, W * 0.72, 0.08, glassMat);
    bodyGroup.add(cabin);

    // Painted roof cap strip
    const roofCap = new THREE.Mesh(
      new THREE.BoxGeometry(W * 0.56, 0.045, isGTR ? 1.12 : 0.85),
      isTrack ? carbonMat : bodyMat
    );
    roofCap.position.set(0, H - 0.04, isGTR ? 0.12 : -0.05);
    roofCap.castShadow = true;
    bodyGroup.add(roofCap);

    // Side mirrors
    const mirrorGeo = new THREE.BoxGeometry(0.22, 0.075, 0.14);
    for (const side of [-1, 1]) {
      const mirror = new THREE.Mesh(mirrorGeo, isTrack ? carbonMat : bodyMat);
      mirror.position.set(side * (W * 0.49), baseY + 0.72, -0.78);
      const stalk = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.04, 0.06), carbonMat);
      stalk.position.set(side * (W * 0.42), baseY + 0.68, -0.78);
      bodyGroup.add(mirror, stalk);
    }

    // Front carbon splitter + side skirts
    const splitter = new THREE.Mesh(new THREE.BoxGeometry(W * 1.02, 0.055, 0.48), carbonMat);
    splitter.position.set(0, baseY - 0.02, -halfL + 0.16);
    bodyGroup.add(splitter);

    for (const side of [-1, 1]) {
      const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.06, spec.wheelbase - 0.45), carbonMat);
      skirt.position.set(side * (W * 0.48), baseY - 0.01, 0);
      bodyGroup.add(skirt);
    }

    // Front intake grille
    const grille = new THREE.Mesh(new THREE.BoxGeometry(W * 0.66, 0.22, 0.08), trimMat);
    grille.position.set(0, baseY + 0.14, -halfL + 0.01);
    bodyGroup.add(grille);

    // Rear carbon diffuser with vertical strakes
    const diffuser = new THREE.Mesh(new THREE.BoxGeometry(W * 0.90, 0.24, 0.34), carbonMat);
    diffuser.position.set(0, baseY + 0.09, halfL - 0.06);
    bodyGroup.add(diffuser);
    for (let i = -3; i <= 3; i++) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.22, 0.32), trimMat);
      fin.position.set(i * (W * 0.11), baseY + 0.09, halfL + 0.02);
      bodyGroup.add(fin);
    }

    // Rear Wing / Aero Spoiler (customized per car)
    if (isGTR || isV12 || isTrack) {
      const wingW = isTrack ? W * 1.1 : W * 0.94;
      const wingH = isTrack ? baseY + 1.08 : isV12 ? baseY + 0.92 : baseY + 0.88;
      const wingD = isTrack ? 0.44 : 0.28;
      const wingBlade = new THREE.Mesh(new THREE.BoxGeometry(wingW, 0.045, wingD), carbonMat);
      wingBlade.position.set(0, wingH, halfL - 0.14);
      wingBlade.rotation.x = isTrack ? 0.16 : 0.08;
      wingBlade.castShadow = true;
      bodyGroup.add(wingBlade);

      for (const side of [-1, 1]) {
        const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.045, wingH - (baseY + 0.56), 0.24), carbonMat);
        pylon.position.set(side * (wingW * 0.3), (wingH + baseY + 0.56) * 0.5, halfL - 0.18);
        bodyGroup.add(pylon);

        const endplate = new THREE.Mesh(new THREE.BoxGeometry(0.035, isTrack ? 0.36 : 0.20, wingD + 0.14), isTrack ? bodyMat : carbonMat);
        endplate.position.set(side * (wingW * 0.5), wingH - 0.02, halfL - 0.14);
        bodyGroup.add(endplate);
      }
    } else if (isEV) {
      // Subtle active ducktail lip with light bar
      const lip = new THREE.Mesh(new THREE.BoxGeometry(W * 0.84, 0.04, 0.18), carbonMat);
      lip.position.set(0, baseY + 0.64, halfL - 0.08);
      lip.rotation.x = 0.25;
      bodyGroup.add(lip);
    }

    // Track shark fin / intake scoop for Valkyrie R
    if (isTrack) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.28, 1.15), carbonMat);
      fin.position.set(0, H - 0.16, 0.95);
      bodyGroup.add(fin);
      const roofScoop = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.52), carbonMat);
      roofScoop.position.set(0, H + 0.03, 0.28);
      bodyGroup.add(roofScoop);
    }

    // Front LED Headlights + DRL strips
    const hlY = isGTR ? baseY + 0.52 : baseY + 0.42;
    const hlZ = -halfL + 0.24;
    for (const side of [-1, 1]) {
      const hl = new THREE.Mesh(
        new THREE.BoxGeometry(isEV ? 0.52 : 0.38, isEV ? 0.055 : 0.085, 0.22),
        headlightMat
      );
      hl.position.set(side * (W * 0.34), hlY, hlZ);
      hl.rotation.y = side * -0.18;
      bodyGroup.add(hl);
    }
    if (isEV) {
      const drlBar = new THREE.Mesh(new THREE.BoxGeometry(W * 0.78, 0.04, 0.08), headlightMat);
      drlBar.position.set(0, hlY, -halfL + 0.14);
      bodyGroup.add(drlBar);
    }

    // Iconic Rear Taillights (offset cleanly past extruded bevel so they glow vividly!)
    const rearFaceZ = halfL + 0.135;
    if (isGTR) {
      // Classic quad circular GT-R afterburner rings!
      for (const side of [-1, 1]) {
        for (const offset of [0.27, 0.39]) {
          const ring = new THREE.Mesh(
            new THREE.TorusGeometry(0.095, 0.028, 12, 24),
            brakeLightMat
          );
          ring.position.set(side * offset * W * 0.94, baseY + 0.56, rearFaceZ);
          bodyGroup.add(ring);
        }
      }
    } else {
      // Sleek full-width LED hypercar taillight blade + glowing side fangs
      const blade = new THREE.Mesh(new THREE.BoxGeometry(W * 0.88, 0.075, 0.12), brakeLightMat);
      blade.position.set(0, baseY + 0.44, rearFaceZ);
      bodyGroup.add(blade);
      for (const side of [-1, 1]) {
        const wing = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.12, 0.14), brakeLightMat);
        wing.position.set(side * (W * 0.36), baseY + 0.45, rearFaceZ + 0.01);
        bodyGroup.add(wing);
      }
    }

    // Exhaust tips & Nitro Flame cones
    const exhaustTips: THREE.Object3D[] = [];
    const nitroFlames: THREE.Mesh[] = [];
    const tipGeo = new THREE.CylinderGeometry(0.06, 0.068, 0.18, 16);
    tipGeo.rotateX(Math.PI / 2);
    const tipMat = new THREE.MeshStandardMaterial({ color: '#c4cdd9', metalness: 0.95, roughness: 0.18 });
    const flameGeo = new THREE.ConeGeometry(0.105, 1.15, 12);
    flameGeo.rotateX(Math.PI / 2);
    flameGeo.translate(0, 0, 0.56);
    const flameMat = new THREE.MeshBasicMaterial({
      color: isEV ? '#00e5ff' : '#35a8ff',
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const tipXs = isGTR ? [-0.62, -0.45, 0.45, 0.62] : isTrack ? [0] : isEV ? [-0.55, 0.55] : [-0.28, 0.28];
    for (const tx of tipXs) {
      const tip = new THREE.Mesh(tipGeo, isEV ? carbonMat : tipMat);
      tip.position.set(tx, baseY + (isTrack ? 0.24 : 0.18), halfL + 0.14);
      if (!isEV) bodyGroup.add(tip);
      else tip.position.set(tx, baseY + 0.20, halfL + 0.14);
      exhaustTips.push(tip);

      const flame = new THREE.Mesh(flameGeo, flameMat.clone());
      flame.position.copy(tip.position);
      flame.visible = false;
      bodyGroup.add(flame);
      nitroFlames.push(flame);
    }

    // Cockpit interior (dashboard, steering wheel, digital speed readout elevated cleanly above hood lip)
    const cockpitBaseY = Math.max(baseY + 0.80, H - 0.30);
    const dash = new THREE.Mesh(new THREE.BoxGeometry(W * 0.68, 0.24, 0.40), interiorMat);
    dash.position.set(0, cockpitBaseY - 0.08, -0.68);
    bodyGroup.add(dash);

    const { canvas: dashCanvas, ctx: dashCtx, texture: dashTex } = this.createDashCanvas();
    const dashScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.34, 0.125),
      new THREE.MeshBasicMaterial({ map: dashTex })
    );
    dashScreen.position.set(-0.34, cockpitBaseY + 0.06, -0.49);
    dashScreen.rotation.x = -0.14;
    bodyGroup.add(dashScreen);

    const steeringWheel = new THREE.Group();
    steeringWheel.position.set(-0.34, cockpitBaseY - 0.01, -0.34);
    const swRim = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.019, 10, 24), carbonMat);
    const swCenter = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.07, 0.03), interiorMat);
    const swMarker = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.042, 0.04), caliperMat);
    swMarker.position.set(0, 0.145, 0);
    steeringWheel.add(swRim, swCenter, swMarker);
    bodyGroup.add(steeringWheel);

    const cockpitAnchor = new THREE.Object3D();
    cockpitAnchor.position.set(-0.34, cockpitBaseY + 0.20, 0.12);
    bodyGroup.add(cockpitAnchor);

    const exteriorCabinMeshes: THREE.Object3D[] = [cabin, roofCap];

    // Build 4 detailed spoked wheels with brake discs & calipers
    const buildWheel = (isLeft: boolean, isRear: boolean) => {
      const pivot = new THREE.Group();
      const spinner = new THREE.Group();
      const r = spec.wheelRadius;
      const w = isRear ? 0.31 : 0.26;

      // Tire cylinder
      const tireGeo = new THREE.CylinderGeometry(r, r, w, 28);
      tireGeo.rotateZ(Math.PI / 2);
      const tire = new THREE.Mesh(tireGeo, tireMat);
      tire.castShadow = true;
      tire.receiveShadow = true;
      spinner.add(tire);

      // Outer rim barrel
      const rimGeo = new THREE.CylinderGeometry(r * 0.74, r * 0.74, w * 0.88, 24, 1, true);
      rimGeo.rotateZ(Math.PI / 2);
      const rim = new THREE.Mesh(rimGeo, wheelMat);
      spinner.add(rim);

      // 10 multi-spoke forged design
      const spokeCount = isTrack ? 7 : isEV ? 5 : 10;
      const spokeGeo = new THREE.BoxGeometry(0.035, r * 0.68, isEV ? 0.068 : 0.036);
      const sideSign = isLeft ? -1 : 1;
      for (let i = 0; i < spokeCount; i++) {
        const angle = (i / spokeCount) * Math.PI * 2;
        const spoke = new THREE.Mesh(spokeGeo, wheelMat);
        spoke.position.set(sideSign * (w * 0.34), Math.cos(angle) * r * 0.35, Math.sin(angle) * r * 0.35);
        spoke.rotation.x = angle;
        spinner.add(spoke);
      }

      // Center hub cap
      const hubGeo = new THREE.CylinderGeometry(r * 0.19, r * 0.19, 0.06, 16);
      hubGeo.rotateZ(Math.PI / 2);
      const hub = new THREE.Mesh(hubGeo, caliperMat);
      hub.position.x = sideSign * (w * 0.36);
      spinner.add(hub);

      // Carbon-ceramic brake rotor
      const discGeo = new THREE.CylinderGeometry(r * 0.56, r * 0.56, 0.04, 24);
      discGeo.rotateZ(Math.PI / 2);
      const disc = new THREE.Mesh(discGeo, discMat);
      disc.position.x = sideSign * (w * 0.16);
      spinner.add(disc);

      // Fixed brake caliper (attached to pivot, doesn't spin!)
      const cal = new THREE.Mesh(new THREE.BoxGeometry(0.09, r * 0.42, r * 0.24), caliperMat);
      cal.position.set(sideSign * (w * 0.20), 0.06, isRear ? -r * 0.40 : r * 0.40);
      pivot.add(cal);

      pivot.add(spinner);
      return { pivot, spinner };
    };

    const halfTrack = spec.trackWidth * 0.5 + 0.08;
    const fl = buildWheel(true, false);
    fl.pivot.position.set(-halfTrack, spec.wheelRadius, frontZ);
    const fr = buildWheel(false, false);
    fr.pivot.position.set(halfTrack, spec.wheelRadius, frontZ);
    const rl = buildWheel(true, true);
    rl.pivot.position.set(-halfTrack - 0.02, spec.wheelRadius, rearZ);
    const rr = buildWheel(false, true);
    rr.pivot.position.set(halfTrack + 0.02, spec.wheelRadius, rearZ);

    root.add(fl.pivot, fr.pivot, rl.pivot, rr.pivot);

    // Real SpotLights + smooth longitudinal-fade volumetric headlight beams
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
      uniforms: {
        uColor: { value: new THREE.Color('#dceeff') },
      },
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
          // vUv.y = 1 near tip (headlight lens), 0 near wide far edge
          float distFade = pow(clamp(vUv.y, 0.0, 1.0), 1.8) * (1.0 - smoothstep(0.92, 1.0, vUv.y));
          float edgeFade = pow(abs(dot(vNormal, vViewDir)), 1.65);
          float alpha = distFade * edgeFade * 0.14;
          gl_FragColor = vec4(uColor, alpha);
        }
      `,
    });

    for (const side of [-1, 1]) {
      const spot = new THREE.SpotLight('#eef6ff', 42, 72, Math.PI * 0.22, 0.62, 1.25);
      spot.position.set(side * (W * 0.34), hlY, hlZ - 0.15);
      spot.target.position.set(side * 1.1, 0.0, -36);
      bodyGroup.add(spot, spot.target);
      headlightBeams.push(spot);

      const cone = new THREE.Mesh(coneGeo, coneMat);
      cone.position.set(side * (W * 0.34), hlY - 0.02, hlZ - 0.22);
      cone.rotation.x = -0.07;
      bodyGroup.add(cone);
      headlightCones.push(cone);
    }

    // Subtle ground contact shadow disc beneath the car
    const shadowMat = new THREE.MeshBasicMaterial({
      color: '#000000',
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
    });
    const contactShadow = new THREE.Mesh(new THREE.PlaneGeometry(W * 1.06, L * 1.04), shadowMat);
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = 0.03;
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
      metallic: { metalness: 0.82, roughness: 0.20, clearcoat: 1.0, clearcoatRoughness: 0.05, iridescence: 0.0 },
      matte: { metalness: 0.18, roughness: 0.72, clearcoat: 0.08, clearcoatRoughness: 0.5, iridescence: 0.0 },
      pearlescent: { metalness: 0.68, roughness: 0.16, clearcoat: 1.0, clearcoatRoughness: 0.03, iridescence: 0.9 },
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
    for (const m of rig.caliperMaterials) {
      m.color.set(paint.caliperColor);
    }
    for (const m of rig.wheelMaterials) {
      m.color.set(paint.wheelTint);
    }
  }

  public setLightsState(rig: VehicleRig, headlightsOn: boolean, braking: boolean, isNight: boolean): void {
    const hlIntensity = headlightsOn ? (isNight ? 3.8 : 1.5) : 0.08;
    for (const m of rig.headlightMaterials) {
      m.emissiveIntensity = hlIntensity;
    }
    for (const spot of rig.headlightBeams) {
      spot.visible = headlightsOn && isNight;
    }
    for (const cone of rig.headlightCones) {
      cone.visible = headlightsOn && isNight;
    }
    const blIntensity = braking ? 6.4 : headlightsOn ? 2.8 : 0.9;
    for (const m of rig.brakeLightMaterials) {
      m.emissiveIntensity = blIntensity;
    }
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
