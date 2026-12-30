import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import type { HighwayConfig } from '../types';
import type { VehiclePhysics } from '../physics/VehiclePhysics';
import type { SplineRoad } from '../world/SplineRoad';

export type TrafficKind = 'truck' | 'tanker' | 'suv' | 'sedan' | 'bus' | 'police' | 'ambulance' | 'bike';

const TRAFFIC_GLB_MAP: Partial<Record<TrafficKind, { file: string; rotY: number }>> = {
  sedan: { file: 'sedan.glb', rotY: Math.PI },
  suv: { file: 'suv.glb', rotY: Math.PI },
  truck: { file: 'box_truck.glb', rotY: 0 },
  tanker: { file: 'tanker.glb', rotY: 0 },
  bus: { file: 'bus.glb', rotY: Math.PI },
  police: { file: 'police.glb', rotY: Math.PI },
};

export interface TrafficVehicle {
  id: number;
  kind: TrafficKind;
  group: THREE.Group;
  proceduralGroup: THREE.Group;
  overlayGroup: THREE.Group;
  brakeMat: THREE.MeshStandardMaterial;
  tailPoolMat: THREE.MeshBasicMaterial;
  leftSignalMat: THREE.MeshBasicMaterial;
  rightSignalMat: THREE.MeshBasicMaterial;
  sirenRedMat?: THREE.MeshBasicMaterial;
  sirenBlueMat?: THREE.MeshBasicMaterial;
  s: number;
  lateral: number;
  targetLane: number;
  speedMs: number;
  targetSpeedMs: number;
  isOncoming: boolean;
  length: number;
  width: number;
  height: number;
  laneChangeTimer: number;
  signalDir: -1 | 0 | 1;
  active: boolean;
  nearMissedByPlayer: boolean;
  braking: boolean;
}

const KIND_SPECS: Record<TrafficKind, { l: number; w: number; h: number; speedMin: number; speedMax: number; colors: string[] }> = {
  sedan: { l: 5.2, w: 2.12, h: 1.62, speedMin: 86 / 3.6, speedMax: 124 / 3.6, colors: ['#eef2f6', '#1e242e', '#c82333', '#1a569e', '#34495e', '#d6d9df', '#2c6b4f', '#eab308'] },
  suv: { l: 5.55, w: 2.28, h: 2.12, speedMin: 82 / 3.6, speedMax: 114 / 3.6, colors: ['#f2f4f7', '#262b33', '#525f58', '#8d96a2', '#324861'] },
  truck: { l: 8.6, w: 2.62, h: 3.55, speedMin: 70 / 3.6, speedMax: 94 / 3.6, colors: ['#f0f2f5', '#2a5a96', '#d9532b', '#e5a428'] },
  tanker: { l: 9.8, w: 2.62, h: 3.58, speedMin: 68 / 3.6, speedMax: 90 / 3.6, colors: ['#d9532b', '#b91c1c', '#f59e0b', '#1e3a8a'] },
  bus: { l: 11.4, w: 2.72, h: 3.55, speedMin: 68 / 3.6, speedMax: 92 / 3.6, colors: ['#edf1f5', '#1d5e96', '#cc4a28'] },
  police: { l: 5.25, w: 2.12, h: 1.66, speedMin: 96 / 3.6, speedMax: 136 / 3.6, colors: ['#111827'] },
  ambulance: { l: 6.3, w: 2.38, h: 2.72, speedMin: 92 / 3.6, speedMax: 124 / 3.6, colors: ['#f8fafc'] },
  bike: { l: 2.35, w: 0.96, h: 1.52, speedMin: 115 / 3.6, speedMax: 152 / 3.6, colors: ['#ef4444', '#22c55e', '#3b82f6', '#f59e0b'] },
};

function buildTailReflectionTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  const g1 = ctx.createRadialGradient(34, 52, 2, 34, 56, 38);
  g1.addColorStop(0, 'rgba(255,38,48,0.88)');
  g1.addColorStop(0.45, 'rgba(255,20,30,0.34)');
  g1.addColorStop(1, 'rgba(255,0,0,0)');
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, 128, 128);
  const g2 = ctx.createRadialGradient(94, 52, 2, 94, 56, 38);
  g2.addColorStop(0, 'rgba(255,38,48,0.88)');
  g2.addColorStop(0.45, 'rgba(255,20,30,0.34)');
  g2.addColorStop(1, 'rgba(255,0,0,0)');
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Realistic highway simulator AI traffic with full-sized presence, fuel tankers, SUVs,
 * box trucks, buses, police, wet tail-light reflection pools, and clean overtaking lanes.
 */
export class TrafficManager {
  public readonly root = new THREE.Group();
  public readonly pool: TrafficVehicle[] = [];
  private maxPoolSize = 36;
  private activeTargetCount = 14;
  private config: HighwayConfig;
  private blinkPhase = 0;

  private glassMat = new THREE.MeshStandardMaterial({ color: '#0d1522', roughness: 0.05, metalness: 0.82 });
  private darkTrimMat = new THREE.MeshStandardMaterial({ color: '#16191f', roughness: 0.62, metalness: 0.42 });
  private chromeMat = new THREE.MeshStandardMaterial({ color: '#d8dee9', roughness: 0.14, metalness: 0.94 });
  private tireMat = new THREE.MeshStandardMaterial({ color: '#141518', roughness: 0.85 });
  private rimMat = new THREE.MeshStandardMaterial({ color: '#cbd3df', roughness: 0.22, metalness: 0.92 });
  private plateMat = new THREE.MeshBasicMaterial({ color: '#eef2f5' });
  private headlightMat = new THREE.MeshStandardMaterial({ color: '#f4fbff', emissive: '#e6f5ff', emissiveIntensity: 3.8 });
  private tailPoolTex = buildTailReflectionTexture();
  private tailPoolGeo = new THREE.PlaneGeometry(3.4, 5.4);
  private wheelGeo = new THREE.CylinderGeometry(0.40, 0.40, 0.31, 16);
  private rimGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.33, 14);
  private tmpPos = new THREE.Vector3();
  private tmpBasis = new THREE.Matrix4();
  private tmpForward = new THREE.Vector3();
  private tmpFlipQuat = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI);
  private tmpFrame = {
    s: 0,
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

  constructor(config: HighwayConfig) {
    this.config = config;
    this.wheelGeo.rotateZ(Math.PI / 2);
    this.rimGeo.rotateZ(Math.PI / 2);
    this.tailPoolGeo.rotateX(-Math.PI / 2);

    const kinds: TrafficKind[] = ['suv', 'sedan', 'tanker', 'sedan', 'truck', 'suv', 'police', 'bike', 'bus', 'ambulance'];
    for (let i = 0; i < this.maxPoolSize; i++) {
      const kind = kinds[i % kinds.length];
      const v = this.createVehicle(i, kind);
      v.group.visible = false;
      this.pool.push(v);
      this.root.add(v.group);
    }

    this.loadTrafficGLBs();
  }

  private loadTrafficGLBs(): void {
    const loader = new GLTFLoader();
    (Object.entries(TRAFFIC_GLB_MAP) as Array<[TrafficKind, { file: string; rotY: number }]>).forEach(([kind, cfg]) => {
      const spec = KIND_SPECS[kind];
      loader.load(
        `./models/traffic/${cfg.file}`,
        (gltf) => {
          const model = gltf.scene;
          model.traverse((obj) => {
            if (obj instanceof THREE.Mesh) {
              // Skip heavy traffic shadow casting to eliminate mobile stuttering
              obj.castShadow = false;
              obj.receiveShadow = false;
              const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
              for (const m of mats) {
                if (m instanceof THREE.MeshStandardMaterial) {
                  m.envMapIntensity = 0.85;
                  m.needsUpdate = true;
                }
              }
            }
          });

          // Normalize orientation with UNIFORM scaling so wheels stay round and proportions look natural!
          const wrapper = new THREE.Group();
          model.rotation.y = cfg.rotY;
          wrapper.add(model);
          wrapper.updateMatrixWorld(true);
          const box = new THREE.Box3().setFromObject(wrapper);
          const size = new THREE.Vector3();
          const center = new THREE.Vector3();
          box.getSize(size);
          box.getCenter(center);

          if (size.z > 0.01 && size.x > 0.01) {
            const uniformScale = Math.min(spec.l / size.z, (spec.w * 1.18) / size.x);
            wrapper.scale.setScalar(uniformScale);
            wrapper.position.set(
              -center.x * uniformScale,
              -box.min.y * uniformScale,
              -center.z * uniformScale
            );

            for (const v of this.pool) {
              if (v.kind !== kind) continue;
              const inst = wrapper.clone(true);
              v.proceduralGroup.visible = false;
              v.overlayGroup.visible = false;
              v.group.add(inst);
            }
          }
        },
        undefined,
        () => {
          // Safe procedural fallback already active
        }
      );
    });
  }

  public setConfig(config: HighwayConfig, playerS: number, spline: SplineRoad): void {
    this.config = config;
    for (const v of this.pool) {
      v.active = false;
      v.group.visible = false;
    }
    this.seedAround(playerS, spline);
  }

  public setDensityCount(count: number): void {
    this.activeTargetCount = Math.max(0, Math.min(this.maxPoolSize, count));
    let activeNow = 0;
    for (const v of this.pool) {
      if (v.active) {
        activeNow++;
        if (activeNow > this.activeTargetCount) {
          v.active = false;
          v.group.visible = false;
        }
      }
    }
  }

  private getOncomingLaneCount(): number {
    return this.config.lanes >= 5 ? 2 : 1;
  }

  private isSpotClear(candidateS: number, candidateLane: number, spline: SplineRoad, ignoreId: number): boolean {
    const candLat = spline.getLaneOffset(candidateLane);
    for (const other of this.pool) {
      if (!other.active || other.id === ignoreId) continue;
      const ds = Math.abs(other.s - candidateS);
      const dl = Math.abs(other.lateral - candLat);
      // Generous expressway spacing: wide, clear overtaking gaps even at 320+ km/h!
      if (dl < 3.4 && ds < 115) return false;
      if (dl >= 3.4 && ds < 48) return false;
    }
    return true;
  }

  private placeVehicle(v: TrafficVehicle, playerS: number, distAhead: number, lane: number, spline: SplineRoad): void {
    const oncomingCount = this.getOncomingLaneCount();
    const spec = KIND_SPECS[v.kind];
    const baseSpeed = spec.speedMin + Math.random() * (spec.speedMax - spec.speedMin);

    let chosenLane = lane;
    let chosenS = playerS + distAhead;
    for (let attempt = 0; attempt < 10; attempt++) {
      if (this.isSpotClear(chosenS, chosenLane, spline, v.id)) break;
      chosenLane = (chosenLane + 1) % this.config.lanes;
      chosenS += 42;
    }

    v.s = chosenS;
    v.targetLane = chosenLane;
    v.lateral = spline.getLaneOffset(chosenLane);
    v.isOncoming = chosenLane < oncomingCount;
    v.targetSpeedMs = v.isOncoming ? -(baseSpeed * 0.85) : baseSpeed;
    v.speedMs = v.targetSpeedMs;
    v.signalDir = 0;
    v.laneChangeTimer = 7 + Math.random() * 9;
    v.nearMissedByPlayer = false;
    v.active = true;
    v.group.visible = true;
  }

  public seedAround(playerS: number, spline: SplineRoad): void {
    let spawned = 0;
    for (const v of this.pool) {
      if (spawned >= this.activeTargetCount) {
        v.active = false;
        v.group.visible = false;
        continue;
      }
      // Clear 115m launch corridor + generous spacing far down the highway
      const lane = spawned % this.config.lanes;
      const distAhead = 115 + spawned * 72 + Math.random() * 34;
      this.placeVehicle(v, playerS, distAhead, lane, spline);
      spawned++;
    }
  }

  private createVehicle(id: number, kind: TrafficKind): TrafficVehicle {
    const spec = KIND_SPECS[kind];
    const colorHex = spec.colors[id % spec.colors.length];
    const group = new THREE.Group();

    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: colorHex,
      metalness: kind === 'sedan' || kind === 'suv' ? 0.72 : 0.25,
      roughness: kind === 'sedan' || kind === 'suv' ? 0.20 : 0.48,
      clearcoat: kind === 'sedan' || kind === 'suv' ? 0.9 : 0.15,
    });
    const cargoMat = new THREE.MeshStandardMaterial({ color: '#eceff4', roughness: 0.55, metalness: 0.18 });
    const brakeMat = new THREE.MeshStandardMaterial({ color: '#5a0c10', emissive: '#ff1f2d', emissiveIntensity: 2.2 });
    const leftSignalMat = new THREE.MeshBasicMaterial({ color: '#442600' });
    const rightSignalMat = new THREE.MeshBasicMaterial({ color: '#442600' });

    if (kind === 'sedan') {
      // Realistic sculpted 4-door saloon (Toyota Crown / BMW / Honda Accord profile)
      const lower = new THREE.Mesh(new THREE.BoxGeometry(spec.w, 0.58, spec.l), bodyMat);
      lower.position.set(0, 0.54, 0);
      lower.castShadow = true;
      const hood = new THREE.Mesh(new THREE.BoxGeometry(spec.w * 0.96, 0.14, 1.38), bodyMat);
      hood.position.set(0, 0.84, -spec.l * 0.30);
      hood.rotation.x = 0.08;
      const trunk = new THREE.Mesh(new THREE.BoxGeometry(spec.w * 0.94, 0.14, 1.05), bodyMat);
      trunk.position.set(0, 0.86, spec.l * 0.34);
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(spec.w * 0.82, 0.48, 2.15), this.glassMat);
      cabin.position.set(0, 1.06, 0.16);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(spec.w * 0.78, 0.08, 1.55), bodyMat);
      roof.position.set(0, 1.32, 0.18);
      const grille = new THREE.Mesh(new THREE.BoxGeometry(spec.w * 0.62, 0.24, 0.08), this.darkTrimMat);
      grille.position.set(0, 0.48, -spec.l * 0.5 - 0.01);
      for (const s of [-1, 1]) {
        const mir = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.08, 0.14), bodyMat);
        mir.position.set(s * (spec.w * 0.52), 0.92, -0.58);
        group.add(mir);
      }
      group.add(lower, hood, trunk, cabin, roof, grille);
    } else if (kind === 'suv') {
      // Realistic modern luxury SUV (Toyota Land Cruiser / Range Rover style)
      const lower = new THREE.Mesh(new THREE.BoxGeometry(spec.w, 0.74, spec.l), bodyMat);
      lower.position.set(0, 0.66, 0);
      lower.castShadow = true;
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(spec.w * 0.88, 0.66, spec.l * 0.66), this.glassMat);
      cabin.position.set(0, 1.30, 0.32);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(spec.w * 0.86, 0.10, spec.l * 0.60), bodyMat);
      roof.position.set(0, 1.66, 0.34);
      const grille = new THREE.Mesh(new THREE.BoxGeometry(spec.w * 0.72, 0.32, 0.10), this.darkTrimMat);
      grille.position.set(0, 0.66, -spec.l * 0.5 - 0.01);
      for (const s of [-1, 1]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 2.2), this.darkTrimMat);
        rail.position.set(s * 0.62, 1.74, 0.34);
        group.add(rail);
      }
      group.add(lower, cabin, roof, grille);
    } else if (kind === 'truck') {
      // Realistic Japanese Freight Box Truck (Isuzu Elf / Hino Ranger)
      const cab = new THREE.Mesh(new THREE.BoxGeometry(spec.w * 0.92, 1.78, 1.95), bodyMat);
      cab.position.set(0, 1.24, -spec.l * 0.36);
      cab.castShadow = true;
      const windshield = new THREE.Mesh(new THREE.BoxGeometry(spec.w * 0.86, 0.68, 0.12), this.glassMat);
      windshield.position.set(0, 1.56, -spec.l * 0.36 - 0.95);
      const grille = new THREE.Mesh(new THREE.BoxGeometry(spec.w * 0.78, 0.42, 0.10), this.darkTrimMat);
      grille.position.set(0, 0.78, -spec.l * 0.36 - 0.96);
      const cargoBox = new THREE.Mesh(new THREE.BoxGeometry(spec.w, 2.22, 5.15), cargoMat);
      cargoBox.position.set(0, 1.72, spec.l * 0.14);
      cargoBox.castShadow = true;
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(spec.w + 0.03, 0.18, 5.10), bodyMat);
      stripe.position.set(0, 1.38, spec.l * 0.14);
      const rearBar = new THREE.Mesh(new THREE.BoxGeometry(spec.w * 0.92, 0.18, 0.18), this.darkTrimMat);
      rearBar.position.set(0, 0.44, spec.l * 0.5);
      const chassis = new THREE.Mesh(new THREE.BoxGeometry(spec.w * 0.72, 0.24, spec.l * 0.94), this.darkTrimMat);
      chassis.position.set(0, 0.48, 0);
      group.add(cab, windshield, grille, cargoBox, stripe, rearBar, chassis);
    } else if (kind === 'tanker') {
      // Gleaming metallic Fuel Tanker Truck (matches mountain/coastal highway realism!)
      const cab = new THREE.Mesh(new THREE.BoxGeometry(spec.w * 0.92, 1.92, 2.05), bodyMat);
      cab.position.set(0, 1.32, -spec.l * 0.37);
      cab.castShadow = true;
      const windshield = new THREE.Mesh(new THREE.BoxGeometry(spec.w * 0.85, 0.72, 0.12), this.glassMat);
      windshield.position.set(0, 1.68, -spec.l * 0.37 - 1.0);
      const tank = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.12, spec.l * 0.68, 18), this.chromeMat);
      tank.rotation.x = Math.PI / 2;
      tank.position.set(0, 2.05, spec.l * 0.13);
      tank.castShadow = true;
      const rearCap = new THREE.Mesh(new THREE.SphereGeometry(1.12, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), this.chromeMat);
      rearCap.rotation.x = Math.PI / 2;
      rearCap.scale.set(1, 0.35, 1);
      rearCap.position.set(0, 2.05, spec.l * 0.47);
      for (const rz of [-1.2, 0.8, 2.8]) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(1.14, 0.06, 6, 18), bodyMat);
        ring.position.set(0, 2.05, rz);
        group.add(ring);
      }
      const hazardBar = new THREE.Mesh(new THREE.BoxGeometry(spec.w * 0.92, 0.24, 0.16), new THREE.MeshBasicMaterial({ color: '#facc15' }));
      hazardBar.position.set(0, 0.62, spec.l * 0.49);
      const chassis = new THREE.Mesh(new THREE.BoxGeometry(spec.w * 0.74, 0.28, spec.l * 0.94), this.darkTrimMat);
      chassis.position.set(0, 0.52, 0);
      group.add(cab, windshield, tank, rearCap, hazardBar, chassis);
    }
    let sirenRedMat: THREE.MeshBasicMaterial | undefined;
    let sirenBlueMat: THREE.MeshBasicMaterial | undefined;

    if (kind === 'police') {
      const lower = new THREE.Mesh(new THREE.BoxGeometry(spec.w, 0.56, spec.l), bodyMat);
      lower.position.set(0, 0.54, 0);
      lower.castShadow = true;
      const whiteDoor = new THREE.Mesh(new THREE.BoxGeometry(spec.w + 0.03, 0.44, 1.9), cargoMat);
      whiteDoor.position.set(0, 0.54, 0);
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(spec.w * 0.82, 0.48, 2.2), this.glassMat);
      cabin.position.set(0, 1.06, 0.14);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(spec.w * 0.78, 0.08, 1.55), cargoMat);
      roof.position.set(0, 1.32, 0.14);
      sirenRedMat = new THREE.MeshBasicMaterial({ color: '#ff2222' });
      sirenBlueMat = new THREE.MeshBasicMaterial({ color: '#2288ff' });
      const barL = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.14, 0.24), sirenRedMat);
      barL.position.set(-0.32, 1.44, 0.08);
      const barR = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.14, 0.24), sirenBlueMat);
      barR.position.set(0.32, 1.44, 0.08);
      group.add(lower, whiteDoor, cabin, roof, barL, barR);
    } else if (kind === 'ambulance') {
      const cab = new THREE.Mesh(new THREE.BoxGeometry(spec.w * 0.94, 1.65, 1.6), cargoMat);
      cab.position.set(0, 1.15, -spec.l * 0.34);
      const box = new THREE.Mesh(new THREE.BoxGeometry(spec.w, 1.95, 3.8), cargoMat);
      box.position.set(0, 1.42, spec.l * 0.14);
      box.castShadow = true;
      const redStripe = new THREE.Mesh(new THREE.BoxGeometry(spec.w + 0.04, 0.22, 3.82), new THREE.MeshBasicMaterial({ color: '#ef4444' }));
      redStripe.position.set(0, 1.15, spec.l * 0.14);
      sirenRedMat = new THREE.MeshBasicMaterial({ color: '#ff2222' });
      sirenBlueMat = new THREE.MeshBasicMaterial({ color: '#38bdf8' });
      const sL = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.16, 0.28), sirenRedMat);
      sL.position.set(-0.48, 2.48, -0.5);
      const sR = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.16, 0.28), sirenBlueMat);
      sR.position.set(0.48, 2.48, -0.5);
      group.add(cab, box, redStripe, sL, sR);
    } else if (kind === 'bike') {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.56, 1.65), bodyMat);
      frame.position.set(0, 0.68, 0);
      const fairing = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.48, 0.68), bodyMat);
      fairing.position.set(0, 0.86, -0.58);
      fairing.rotation.x = 0.24;
      const rider = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.66, 0.42), this.darkTrimMat);
      rider.position.set(0, 1.24, 0.12);
      rider.rotation.x = 0.28;
      const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), cargoMat);
      helmet.position.set(0, 1.62, -0.05);
      group.add(frame, fairing, rider, helmet);
    } else if (kind === 'bus') {
      // Realistic Express Highway Coach Bus
      const hull = new THREE.Mesh(new THREE.BoxGeometry(spec.w, 2.68, spec.l), bodyMat);
      hull.position.set(0, 1.72, 0);
      hull.castShadow = true;
      const winBand = new THREE.Mesh(new THREE.BoxGeometry(spec.w + 0.04, 0.98, spec.l * 0.92), this.glassMat);
      winBand.position.set(0, 2.18, -0.05);
      const ac = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.26, 3.8), cargoMat);
      ac.position.set(0, 3.16, 0.4);
      group.add(hull, winBand, ac);
    }

    // Wheels (1 center pair for bike, dual side pairs for 4-wheel vehicles!)
    const wheelOffsets = kind === 'truck' || kind === 'tanker' || kind === 'bus' ? [-spec.l * 0.34, spec.l * 0.26] : [-spec.l * 0.31, spec.l * 0.31];
    const wheelXs = kind === 'bike' ? [0] : [-spec.w * 0.48, spec.w * 0.48];
    for (const wx of wheelXs) {
      for (const wz of wheelOffsets) {
        const w = new THREE.Mesh(this.wheelGeo, this.tireMat);
        w.position.set(wx, 0.40, wz);
        const r = new THREE.Mesh(this.rimGeo, this.rimMat);
        r.position.copy(w.position);
        group.add(w, r);
      }
    }

    // Move procedural body + wheels into proceduralGroup so real GLB meshes swap in cleanly
    const proceduralGroup = new THREE.Group();
    const keepOverlay = new Set<THREE.Object3D>();
    for (const child of group.children) {
      if (child instanceof THREE.Mesh && (child.material === sirenRedMat || child.material === sirenBlueMat)) {
        keepOverlay.add(child);
      }
    }
    const toMove = group.children.filter((c) => !keepOverlay.has(c));
    for (const c of toMove) proceduralGroup.add(c);
    group.add(proceduralGroup);

    // Blocky procedural overlays (hidden automatically once real PBR GLB loads!)
    const overlayGroup = new THREE.Group();
    group.add(overlayGroup);

    // Headlights, Taillights, Plates & Turn signals
    if (kind !== 'bike') {
      const rearPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.19), this.plateMat);
      rearPlate.position.set(0, 0.62, spec.l * 0.5 + 0.04);
      overlayGroup.add(rearPlate);
    }

    const tailPoolMat = new THREE.MeshBasicMaterial({
      map: this.tailPoolTex,
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const tailPool = new THREE.Mesh(this.tailPoolGeo, tailPoolMat);
    tailPool.scale.set(kind === 'bike' ? 0.35 : spec.w / 2.1, 1, kind === 'bike' ? 0.5 : 1.0);
    tailPool.position.set(0, 0.055, spec.l * 0.5 + 1.8);
    group.add(tailPool);

    const lightXs = kind === 'bike' ? [0] : [-1, 1];
    for (const side of lightXs) {
      const lx = kind === 'bike' ? 0 : side * (spec.w * 0.35);
      const hl = new THREE.Mesh(new THREE.BoxGeometry(kind === 'bike' ? 0.24 : 0.48, 0.19, 0.10), this.headlightMat);
      hl.position.set(lx, 0.72, -spec.l * 0.5 - 0.03);
      const tl = new THREE.Mesh(new THREE.BoxGeometry(kind === 'bike' ? 0.24 : 0.54, 0.18, 0.10), brakeMat);
      tl.position.set(lx, 0.76, spec.l * 0.5 + 0.03);
      overlayGroup.add(hl, tl);
      if (kind !== 'bike') {
        const sig = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.14, 0.11), side < 0 ? leftSignalMat : rightSignalMat);
        sig.position.set(side * (spec.w * 0.46), 0.76, spec.l * 0.5 + 0.035);
        overlayGroup.add(sig);
      }
    }

    return {
      id,
      kind,
      group,
      proceduralGroup,
      overlayGroup,
      brakeMat,
      tailPoolMat,
      leftSignalMat,
      rightSignalMat,
      sirenRedMat,
      sirenBlueMat,
      s: 0,
      lateral: 0,
      targetLane: 0,
      speedMs: 25,
      targetSpeedMs: 25,
      isOncoming: false,
      length: spec.l,
      width: spec.w,
      height: spec.h,
      laneChangeTimer: 6,
      signalDir: 0,
      active: false,
      nearMissedByPlayer: false,
      braking: false,
    };
  }

  public update(
    dt: number,
    playerS: number,
    spline: SplineRoad,
    isNight: boolean,
    heatLevel = 0,
    playerLat = 0,
    facingSign: 1 | -1 = 1
  ): void {
    this.blinkPhase += dt * (heatLevel > 0 ? 6.4 : 4.2);
    const blinkOn = Math.sin(this.blinkPhase * Math.PI) > 0;
    this.headlightMat.emissiveIntensity = isNight ? 4.4 : 1.7;

    let activeCount = 0;
    for (const v of this.pool) if (v.active) activeCount++;
    const oncomingCount = this.getOncomingLaneCount();

    // Pick ONE same-direction police unit to actively pursue the player when heatLevel >= 1
    let chaser: TrafficVehicle | null = null;
    if (heatLevel >= 1) {
      for (const v of this.pool) {
        if (v.active && v.kind === 'police' && !v.isOncoming) {
          chaser = v;
          break;
        }
      }
      if (!chaser) {
        chaser = this.pool.find((v) => v.kind === 'police') ?? null;
        if (chaser) {
          chaser.active = true;
          chaser.isOncoming = false;
          chaser.s = playerS - 38;
          chaser.lateral = THREE.MathUtils.clamp(playerLat + 2.8, -spline.halfRoadWidth + 2, spline.halfRoadWidth - 2);
          chaser.speedMs = 45;
          chaser.nearMissedByPlayer = true;
        }
      }
    }

    for (const v of this.pool) {
      if (!v.active && activeCount < this.activeTargetCount) {
        const lane = Math.floor(Math.random() * this.config.lanes);
        this.placeVehicle(v, playerS, facingSign * (260 + Math.random() * 260), lane, spline);
        activeCount++;
      }
      if (!v.active) continue;

      const isChaser = chaser !== null && v.id === chaser.id;
      const relAhead = (v.s - playerS) * facingSign;
      if (!isChaser && (relAhead < -55 || relAhead > 620)) {
        const lane = Math.floor(Math.random() * this.config.lanes);
        this.placeVehicle(v, playerS, facingSign * (290 + Math.random() * 270), lane, spline);
      }

      if (isChaser) {
        // Rubber-banded police interceptor pursuit behind/alongside player
        const gap = playerS - v.s;
        if (gap > 160 || gap < -70) {
          v.s = playerS - 34;
        }
        const chaseSpeed = (52 + heatLevel * 12) + THREE.MathUtils.clamp(gap * 0.55, -14, 28);
        v.speedMs = THREE.MathUtils.lerp(v.speedMs, chaseSpeed, Math.min(1, dt * 3.2));
        v.s += v.speedMs * dt;
        const targetOffset = Math.abs(gap) < 9 ? (playerLat > 0 ? -3.4 : 3.4) : 0;
        const targetLat = THREE.MathUtils.clamp(playerLat + targetOffset, -spline.halfRoadWidth + 2.2, spline.halfRoadWidth - 2.2);
        const latDiff = targetLat - v.lateral;
        v.lateral += Math.sign(latDiff) * Math.min(Math.abs(latDiff), dt * (4.2 + heatLevel * 1.1));
        v.braking = gap < 2;
        v.signalDir = 0;
      } else {
        // Safe following distance
        let desiredSpeed = v.targetSpeedMs;
        v.braking = false;
        for (const other of this.pool) {
          if (!other.active || other.id === v.id || other.isOncoming !== v.isOncoming) continue;
          const ds = v.isOncoming ? v.s - other.s : other.s - v.s;
          if (ds > 0 && ds < 44 && Math.abs(other.lateral - v.lateral) < 3.2) {
            desiredSpeed = Math.abs(other.speedMs) * 0.9 * (v.isOncoming ? -1 : 1);
            v.braking = true;
          }
        }
        v.speedMs = THREE.MathUtils.lerp(v.speedMs, desiredSpeed, Math.min(1, dt * 3.0));
        v.s += v.speedMs * dt;

        // Occasional lane changes only within same-direction lanes
        if (!v.isOncoming && this.config.lanes - oncomingCount >= 2) {
          v.laneChangeTimer -= dt;
          const targetLat = spline.getLaneOffset(v.targetLane);
          const latDiff = targetLat - v.lateral;

          if (v.laneChangeTimer <= 0 && Math.abs(latDiff) < 0.08) {
            v.laneChangeTimer = 7 + Math.random() * 8;
            const dir = Math.random() > 0.5 ? 1 : -1;
            const candLane = v.targetLane + dir;
            if (candLane >= oncomingCount && candLane < this.config.lanes) {
              if (this.isSpotClear(v.s, candLane, spline, v.id)) {
                v.targetLane = candLane;
                v.signalDir = dir > 0 ? 1 : -1;
              }
            }
          }
          if (Math.abs(latDiff) > 0.05) {
            v.lateral += Math.sign(latDiff) * Math.min(Math.abs(latDiff), dt * 2.1);
          } else {
            v.signalDir = 0;
          }
        }
      }

      v.brakeMat.emissiveIntensity = v.braking ? 5.6 : isNight ? 2.8 : 1.1;
      v.tailPoolMat.opacity = v.braking ? (isNight ? 0.78 : 0.46) : (isNight ? 0.52 : 0.16);
      v.leftSignalMat.color.set(v.signalDir === -1 && blinkOn ? '#ffaa00' : '#3a2200');
      v.rightSignalMat.color.set(v.signalDir === 1 && blinkOn ? '#ffaa00' : '#3a2200');
      if (v.sirenRedMat && v.sirenBlueMat) {
        const fast = Math.sin(this.blinkPhase * (isChaser ? 6.5 : 3.8)) > 0;
        v.sirenRedMat.color.set(fast ? '#ff2020' : '#400808');
        v.sirenBlueMat.color.set(fast ? '#081840' : '#22aaff');
      }

      spline.sampleAt(v.s, this.tmpFrame);
      this.tmpPos.copy(this.tmpFrame.position).addScaledVector(this.tmpFrame.right, v.lateral);
      v.group.position.copy(this.tmpPos);
      this.tmpForward.copy(this.tmpFrame.tangent).negate();
      this.tmpBasis.makeBasis(this.tmpFrame.right, this.tmpFrame.up, this.tmpForward);
      v.group.quaternion.setFromRotationMatrix(this.tmpBasis);
      if (v.isOncoming) v.group.quaternion.multiply(this.tmpFlipQuat);
    }
  }

  public yieldToHorn(playerS: number, playerLat: number, spline: SplineRoad): number {
    const oncomingCount = this.getOncomingLaneCount();
    let moved = 0;
    for (const v of this.pool) {
      if (!v.active || v.isOncoming) continue;
      const ds = v.s - playerS;
      if (ds > 4 && ds < 68 && Math.abs(v.lateral - playerLat) < 2.6) {
        const dir = v.targetLane < this.config.lanes - 1 ? 1 : -1;
        const cand = v.targetLane + dir;
        if (cand >= oncomingCount && cand < this.config.lanes) {
          v.targetLane = cand;
          v.signalDir = dir > 0 ? 1 : -1;
          moved++;
          void spline;
        }
      }
    }
    return moved;
  }

  public getClosestPassingDistance(player: VehiclePhysics): number {
    let minD = Infinity;
    for (const v of this.pool) {
      if (!v.active) continue;
      const ds = Math.abs(v.s - player.s);
      if (ds < 14) {
        const d = Math.hypot(ds, Math.abs(v.lateral - player.lateral));
        if (d < minD) minD = d;
      }
    }
    return minD;
  }

  public dispose(): void {
    this.wheelGeo.dispose();
    this.rimGeo.dispose();
    this.tailPoolGeo.dispose();
    this.tailPoolTex.dispose();
    this.glassMat.dispose();
    this.darkTrimMat.dispose();
    this.chromeMat.dispose();
    this.tireMat.dispose();
    this.rimMat.dispose();
    this.plateMat.dispose();
    this.headlightMat.dispose();
    this.root.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const m of mats) m.dispose();
      }
    });
  }
}
