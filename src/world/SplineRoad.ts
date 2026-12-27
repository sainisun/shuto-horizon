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

export const CHUNK_LENGTH = 50; // meters per chunk
export const SAMPLE_STEP = 5;   // meters between spline integration steps
const SAMPLES_PER_CHUNK = CHUNK_LENGTH / SAMPLE_STEP;

/**
 * Infinite C1-continuous spline highway generator.
 * Integrates smooth deterministic curvature/elevation/banking profiles into cached chunks
 * with zero seams and fast O(1) frame lookups for physics, traffic, and rendering.
 */
export class SplineRoad {
  public readonly config: HighwayConfig;
  private chunkFrames = new Map<number, RoadFrame[]>();
  private tunnelCache = new Map<number, boolean>();
  private bridgeCache = new Map<number, boolean>();
  private seed: number;

  // Scratch vectors to avoid per-frame allocations
  private lastChunkEnd = new Map<number, { pos: THREE.Vector3; yaw: number; y: number }>();

  constructor(config: HighwayConfig, seed = 42) {
    this.config = config;
    this.seed = seed;
    // Pre-generate initial chunks around origin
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
    // laneIndex: 0 = leftmost, lanes-1 = rightmost
    const totalLaneW = this.config.lanes * this.config.laneWidth;
    return -totalLaneW * 0.5 + (laneIndex + 0.5) * this.config.laneWidth;
  }

  private hash(n: number): number {
    const x = Math.sin((n + this.seed) * 127.1 + 311.7) * 43758.5453123;
    return x - Math.floor(x);
  }

  /**
   * Smooth analytical curvature (rad/m) keeping the road winding in -Z general direction
   * so players get authentic sweeping S-curves without extreme self-overlapping hairpins.
   */
  private evalCurvature(s: number, currentYaw: number): number {
    const c = this.config.curvatureScale;
    const wave1 = Math.sin(s * 0.0052 + 0.7) * 0.0038;
    const wave2 = Math.sin(s * 0.0118 + 2.1) * 0.0029;
    const wave3 = Math.cos(s * 0.0027 - 0.5) * 0.0022;
    let k = (wave1 + wave2 + wave3) * c;

    // Gentle restoring force keeps overall corridor heading roughly North (-Z)
    // so distant mountain/skyline landmarks and floating-point precision stay crisp.
    const maxYaw = this.config.id === 'hakone' ? 1.05 : this.config.id === 'wangan' ? 0.42 : 0.78;
    if (Math.abs(currentYaw) > maxYaw * 0.55) {
      k -= currentYaw * 0.0032;
    }
    return THREE.MathUtils.clamp(k, -0.0095, 0.0095);
  }

  private evalHeight(s: number): number {
    const e = this.config.elevationScale;
    if (this.config.id === 'hakone') {
      // Flowing mountain touge climbs and descents
      return (
        Math.sin(s * 0.0042) * 16 * e +
        Math.sin(s * 0.0095 + 1.3) * 6.5 * e +
        Math.cos(s * 0.0021) * 10 * e
      );
    }
    if (this.config.id === 'wangan') {
      // Gentle rise over the grand suspension bridge
      const bridgeCycle = ((s % 1600) + 1600) % 1600;
      const onBridge = bridgeCycle > 350 && bridgeCycle < 1050;
      const bridgeLift = onBridge ? Math.sin(((bridgeCycle - 350) / 700) * Math.PI) * 18 : 0;
      return 12 + bridgeLift + Math.sin(s * 0.0025) * 2.5 * e;
    }
    // Urban elevated expressway viaduct undulations
    return 10 + Math.sin(s * 0.0038 + 0.5) * 5.2 * e + Math.sin(s * 0.0082) * 2.4 * e;
  }

  public isChunkTunnel(chunkIndex: number): boolean {
    if (!this.config.hasTunnels || chunkIndex < 4) return false;
    const cached = this.tunnelCache.get(chunkIndex);
    if (cached !== undefined) return cached;

    // Group tunnels into clean contiguous runs of `tunnelLength` chunks
    const period = this.config.id === 'osaka' ? 11 : 18;
    const offset = ((chunkIndex % period) + period) % period;
    const groupStart = Math.floor(chunkIndex / period);
    const active = this.hash(groupStart * 3.7) < (this.config.id === 'osaka' ? 0.85 : 0.7);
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

    // Find start state from previous chunk (or integrate forward/backward cleanly)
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
      // Negative chunks behind start: extend cleanly straight-ish backward along +Z
      const next = this.ensureChunk(chunkIndex + 1);
      const first = next[0];
      startYaw = 0;
      startPos = new THREE.Vector3(first.position.x, this.evalHeight(chunkIndex * CHUNK_LENGTH), first.position.z + CHUNK_LENGTH);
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

      // Forward tangent: yaw=0 points toward -Z
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);
      const tx = -Math.sin(curYaw) * cosP;
      const ty = sinP;
      const tz = -Math.cos(curYaw) * cosP;
      const tangent = new THREE.Vector3(tx, ty, tz).normalize();

      // Super-elevation bank angle proportional to curvature
      const bank = inTunnel ? 0 : THREE.MathUtils.clamp(-curvature * 14.0 * this.config.bankingScale, -0.14, 0.14);

      const flatRight = new THREE.Vector3(Math.cos(curYaw), 0, -Math.sin(curYaw));
      const baseUp = new THREE.Vector3().crossVectors(flatRight, tangent).normalize();
      if (baseUp.y < 0) baseUp.negate();

      // Rotate right and up around tangent by bank angle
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
        // Advance horizontally along forward direction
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

  public pruneBefore(minChunk: number): void {
    for (const key of this.chunkFrames.keys()) {
      if (key < minChunk - 1) {
        this.chunkFrames.delete(key);
        this.lastChunkEnd.delete(key);
      }
    }
  }

  /**
   * Samples interpolated RoadFrame at arbitrary arc-length s (zero allocations via `out`).
   */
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

  /**
   * Computes world position & orientation for a car given (s, lateralOffset).
   */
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
