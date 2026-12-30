import * as THREE from 'three';
import type { HighwayConfig } from '../types';

export interface RoadFrame {
  s: number;
  position: THREE.Vector3;
  tangent: THREE.Vector3;
  right: THREE.Vector3;
  up: THREE.Vector3;
  curvature: number; // rad/m
  bank: number; // radians
  yaw: number; // radians around Y (0 = facing -Z)
  inTunnel: boolean;
  onBridge: boolean;
}

export interface RoadRamp {
  kind: 'speed_breaker' | 'jump_ramp';
  sStart: number;
  length: number;
  height: number;
  lateralCenter: number;
  halfWidth: number;
  chunkIndex: number;
}

export const CHUNK_LENGTH = 50; // meters per chunk
export const SAMPLE_STEP = 5;   // meters between spline integration steps
const SAMPLES_PER_CHUNK = CHUNK_LENGTH / SAMPLE_STEP;

/**
 * Infinite C1-continuous spline highway generator.
 * Integrates smooth deterministic curvature/elevation/banking profiles into cached chunks
 * with zero seams, deterministic speed breakers & jump ramps, and fast O(1) frame lookups.
 */
export class SplineRoad {
  public readonly config: HighwayConfig;
  public rampDensityScale = 1.0; // 1.0 normal, 1.4 high
  private chunkFrames = new Map<number, RoadFrame[]>();
  private tunnelCache = new Map<number, boolean>();
  private bridgeCache = new Map<number, boolean>();
  private rampCache = new Map<number, RoadRamp[]>();
  private seed: number;

  private lastChunkEnd = new Map<number, { pos: THREE.Vector3; yaw: number; y: number }>();

  constructor(config: HighwayConfig, seed = 42, rampDensityScale = 1.0) {
    this.config = config;
    this.seed = seed;
    this.rampDensityScale = rampDensityScale;
    for (let i = -4; i <= 26; i++) {
      this.ensureChunk(i);
    }
  }

  public get roadWidth(): number {
    return this.config.lanes * this.config.laneWidth + this.config.shoulderWidth * 2;
  }

  public get halfRoadWidth(): number {
    return this.roadWidth * 0.5;
  }

  public getLaneOffset(laneIndex: number): number {
    const totalLaneW = this.config.lanes * this.config.laneWidth;
    return -totalLaneW * 0.5 + (laneIndex + 0.5) * this.config.laneWidth;
  }

  private hash(n: number): number {
    const x = Math.sin((n + this.seed) * 127.1 + 311.7) * 43758.5453123;
    return x - Math.floor(x);
  }

  /**
   * Returns deterministic speed breakers & jump ramps inside a given chunk.
   */
  public getRampsForChunk(chunkIndex: number): RoadRamp[] {
    const cached = this.rampCache.get(chunkIndex);
    if (cached) return cached;

    const list: RoadRamp[] = [];
    // Never place ramps right at start line or inside tunnels
    if (chunkIndex < 5 || this.isChunkTunnel(chunkIndex)) {
      this.rampCache.set(chunkIndex, list);
      return list;
    }

    const baseInterval = Math.max(5, Math.round(this.config.rampIntervalChunks / this.rampDensityScale));
    const slot = ((chunkIndex % baseInterval) + baseInterval) % baseInterval;
    if (slot === 0) {
      const r = this.hash(chunkIndex * 7.13 + 3.1);
      const isBigJump = r > 0.42;
      const chunkS = chunkIndex * CHUNK_LENGTH;

      if (isBigJump) {
        // Sloped highway launch ramp spanning 2 right-side lanes so drivers can choose to hit it or weave around!
        const usableRight = this.config.lanes >= 5 ? 2 : 1;
        const laneSpan = Math.max(1, this.config.lanes - usableRight);
        const targetLane = usableRight + Math.floor(this.hash(chunkIndex * 11.3) * laneSpan);
        const halfW = this.config.laneWidth * 0.62;
        const latCenter = THREE.MathUtils.clamp(
          this.getLaneOffset(targetLane),
          -this.halfRoadWidth + halfW + 1.0,
          this.halfRoadWidth - halfW - 1.0
        );
        list.push({
          kind: 'jump_ramp',
          sStart: chunkS + 10,
          length: 13.5,
          height: 1.55,
          lateralCenter: latCenter,
          halfWidth: halfW,
          chunkIndex,
        });
      } else {
        // Full-width yellow/black painted highway speed breaker hump!
        list.push({
          kind: 'speed_breaker',
          sStart: chunkS + 20,
          length: 4.8,
          height: 0.42,
          lateralCenter: 0,
          halfWidth: this.halfRoadWidth - 0.6,
          chunkIndex,
        });
      }
    }

    this.rampCache.set(chunkIndex, list);
    return list;
  }

  /**
   * Samples exact ramp elevation & slope (dy/ds) at road coordinate (s, lateral).
   */
  public sampleRampAt(s: number, lateral: number): { height: number; slope: number; ramp: RoadRamp | null } {
    const chunkIndex = Math.floor(s / CHUNK_LENGTH);
    for (let ci = chunkIndex - 1; ci <= chunkIndex; ci++) {
      const ramps = this.getRampsForChunk(ci);
      for (const r of ramps) {
        if (s >= r.sStart && s <= r.sStart + r.length) {
          if (Math.abs(lateral - r.lateralCenter) <= r.halfWidth) {
            const u = (s - r.sStart) / r.length; // 0..1
            if (r.kind === 'jump_ramp') {
              // Smooth quadratic up-slope launching skyward right at u=1.0!
              const height = r.height * Math.pow(u, 1.35);
              const slope = (r.height * 1.35 * Math.pow(Math.max(0.05, u), 0.35)) / r.length;
              return { height, slope, ramp: r };
            } else {
              // Sinusoidal rounded speed breaker hump
              const height = r.height * Math.sin(u * Math.PI);
              const slope = (r.height * Math.PI * Math.cos(u * Math.PI)) / r.length;
              return { height, slope, ramp: r };
            }
          }
        }
      }
    }
    return { height: 0, slope: 0, ramp: null };
  }

  private evalCurvature(s: number, currentYaw: number): number {
    const c = this.config.curvatureScale;
    const wave1 = Math.sin(s * 0.0052 + 0.7) * 0.0038;
    const wave2 = Math.sin(s * 0.0118 + 2.1) * 0.0029;
    const wave3 = Math.cos(s * 0.0027 - 0.5) * 0.0022;
    let k = (wave1 + wave2 + wave3) * c;

    const maxYaw =
      this.config.id === 'hakone' || this.config.id === 'alpine_snow'
        ? 0.92
        : this.config.id === 'wangan'
          ? 0.38
          : 0.72;
    if (Math.abs(currentYaw) > maxYaw * 0.55) {
      k -= currentYaw * 0.0034;
    }
    return THREE.MathUtils.clamp(k, -0.009, 0.009);
  }

  private evalHeight(s: number): number {
    const e = this.config.elevationScale;
    if (this.config.id === 'hakone' || this.config.id === 'alpine_snow') {
      return (
        Math.sin(s * 0.0042) * 14 * e +
        Math.sin(s * 0.0095 + 1.3) * 5.8 * e +
        Math.cos(s * 0.0021) * 9 * e
      );
    }
    if (this.config.id === 'green_valley') {
      return (
        6 +
        Math.sin(s * 0.0038) * 11 * e +
        Math.sin(s * 0.0085 + 0.9) * 4.5 * e
      );
    }
    if (this.config.id === 'desert_hot') {
      return (
        4 +
        Math.sin(s * 0.0032) * 7.5 * e +
        Math.cos(s * 0.0074) * 3.0 * e
      );
    }
    if (this.config.id === 'wangan') {
      const bridgeCycle = ((s % 1600) + 1600) % 1600;
      const onBridge = bridgeCycle > 350 && bridgeCycle < 1050;
      const bridgeLift = onBridge ? Math.sin(((bridgeCycle - 350) / 700) * Math.PI) * 18 : 0;
      return 12 + bridgeLift + Math.sin(s * 0.0025) * 2.5 * e;
    }
    return 10 + Math.sin(s * 0.0038 + 0.5) * 5.0 * e + Math.sin(s * 0.0082) * 2.2 * e;
  }

  public isChunkTunnel(chunkIndex: number): boolean {
    if (!this.config.hasTunnels || chunkIndex < 4) return false;
    const cached = this.tunnelCache.get(chunkIndex);
    if (cached !== undefined) return cached;

    const period = this.config.id === 'osaka' ? 11 : 18;
    const offset = ((chunkIndex % period) + period) % period;
    const groupStart = Math.floor(chunkIndex / period);
    const active = this.hash(groupStart * 3.7) < (this.config.id === 'osaka' ? 0.85 : 0.65);
    const inTunnel = active && offset >= 2 && offset < 2 + this.config.tunnelLength;
    this.tunnelCache.set(chunkIndex, inTunnel);
    return inTunnel;
  }

  public isChunkBridge(chunkIndex: number): boolean {
    if (!this.config.hasSuspensionBridge) return false;
    const cached = this.bridgeCache.get(chunkIndex);
    if (cached !== undefined) return cached;
    const sMid = (chunkIndex + 0.5) * CHUNK_LENGTH;
    const cycle = ((sMid % 1600) + 1600) % 1600;
    const onBridge = cycle >= 350 && cycle <= 1050;
    this.bridgeCache.set(chunkIndex, onBridge);
    return onBridge;
  }

  public ensureChunk(chunkIndex: number): RoadFrame[] {
    const existing = this.chunkFrames.get(chunkIndex);
    if (existing) return existing;

    let startPos: THREE.Vector3;
    let startYaw: number;

    if (chunkIndex === 0) {
      startPos = new THREE.Vector3(0, this.evalHeight(0), 0);
      startYaw = 0;
    } else if (chunkIndex > 0) {
      const prevEnd = this.lastChunkEnd.get(chunkIndex - 1);
      if (prevEnd) {
        startPos = prevEnd.pos.clone();
        startYaw = prevEnd.yaw;
      } else {
        const prev = this.ensureChunk(chunkIndex - 1);
        const last = prev[prev.length - 1];
        startPos = last.position.clone();
        startYaw = last.yaw;
      }
    } else {
      // Negative chunks are straight extensions back along +Z from origin (no recursion, infinite reverse road!)
      startYaw = 0;
      startPos = new THREE.Vector3(0, this.evalHeight(chunkIndex * CHUNK_LENGTH), -chunkIndex * CHUNK_LENGTH);
    }

    const frames: RoadFrame[] = [];
    const curPos = startPos.clone();
    let curYaw = startYaw;
    const inTunnel = this.isChunkTunnel(chunkIndex);
    const onBridge = this.isChunkBridge(chunkIndex);

    for (let i = 0; i <= SAMPLES_PER_CHUNK; i++) {
      const s = chunkIndex * CHUNK_LENGTH + i * SAMPLE_STEP;
      const y = this.evalHeight(s);
      curPos.y = y;

      const curvature = chunkIndex < 0 ? 0 : this.evalCurvature(s, curYaw);
      const nextY = this.evalHeight(s + SAMPLE_STEP);
      const pitch = Math.atan2(nextY - y, SAMPLE_STEP);

      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);
      const tx = -Math.sin(curYaw) * cosP;
      const ty = sinP;
      const tz = -Math.cos(curYaw) * cosP;
      const tangent = new THREE.Vector3(tx, ty, tz).normalize();

      const bank = inTunnel ? 0 : THREE.MathUtils.clamp(-curvature * 14.0 * this.config.bankingScale, -0.14, 0.14);

      const flatRight = new THREE.Vector3(Math.cos(curYaw), 0, -Math.sin(curYaw));
      const baseUp = new THREE.Vector3().crossVectors(flatRight, tangent).normalize();
      if (baseUp.y < 0) baseUp.negate();

      const right = flatRight.clone().applyAxisAngle(tangent, bank).normalize();
      const up = new THREE.Vector3().crossVectors(right, tangent).normalize();

      frames.push({
        s,
        position: curPos.clone(),
        tangent,
        right,
        up,
        curvature,
        bank,
        yaw: curYaw,
        inTunnel,
        onBridge,
      });

      if (i < SAMPLES_PER_CHUNK) {
        curYaw += curvature * SAMPLE_STEP;
        curPos.x += -Math.sin(curYaw) * SAMPLE_STEP;
        curPos.z += -Math.cos(curYaw) * SAMPLE_STEP;
      }
    }

    this.chunkFrames.set(chunkIndex, frames);
    const last = frames[frames.length - 1];
    this.lastChunkEnd.set(chunkIndex, {
      pos: last.position.clone(),
      yaw: last.yaw,
      y: last.position.y,
    });
    return frames;
  }

  public pruneBefore(minChunk: number, maxChunk?: number): void {
    for (const key of this.chunkFrames.keys()) {
      if (key < minChunk - 1 || (maxChunk !== undefined && key > maxChunk + 1)) {
        this.chunkFrames.delete(key);
        this.lastChunkEnd.delete(key);
        this.rampCache.delete(key);
      }
    }
  }

  public sampleAt(s: number, out: RoadFrame): RoadFrame {
    const chunkIndex = Math.floor(s / CHUNK_LENGTH);
    const frames = this.ensureChunk(chunkIndex);
    const localS = s - chunkIndex * CHUNK_LENGTH;
    const fIdx = THREE.MathUtils.clamp(localS / SAMPLE_STEP, 0, SAMPLES_PER_CHUNK - 0.0001);
    const i0 = Math.floor(fIdx);
    const i1 = i0 + 1;
    const t = fIdx - i0;

    const a = frames[i0];
    const b = frames[i1];

    out.s = s;
    out.position.lerpVectors(a.position, b.position, t);
    out.tangent.lerpVectors(a.tangent, b.tangent, t).normalize();
    out.right.lerpVectors(a.right, b.right, t).normalize();
    out.up.lerpVectors(a.up, b.up, t).normalize();
    out.curvature = THREE.MathUtils.lerp(a.curvature, b.curvature, t);
    out.bank = THREE.MathUtils.lerp(a.bank, b.bank, t);
    out.yaw = THREE.MathUtils.lerp(a.yaw, b.yaw, t);
    out.inTunnel = a.inTunnel;
    out.onBridge = a.onBridge;
    return out;
  }

  public getWorldPoint(s: number, lateral: number, outPos: THREE.Vector3, outFrame?: RoadFrame): void {
    const f = outFrame ?? this.sampleAt(s, createEmptyRoadFrame());
    if (outFrame) this.sampleAt(s, outFrame);
    outPos.copy(f.position).addScaledVector(f.right, lateral);
  }
}

export function createEmptyRoadFrame(): RoadFrame {
  return {
    s: 0,
    position: new THREE.Vector3(),
    tangent: new THREE.Vector3(0, 0, -1),
    right: new THREE.Vector3(1, 0, 0),
    up: new THREE.Vector3(0, 1, 0),
    curvature: 0,
    bank: 0,
    yaw: 0,
    inTunnel: false,
    onBridge: false,
  };
}
