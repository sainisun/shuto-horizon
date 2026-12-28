/**
 * Lightweight localStorage personal-best ghost recorder per race level.
 * Stores compact [s, lateral, headingOffset] tuples sampled every ~0.25s (max 2400 samples).
 */
export type GhostSample = [number, number, number];

const GHOST_PREFIX = 'shuto_ghost_v1_lvl_';
const MAX_SAMPLES = 2400;

export function loadBestGhost(level: number): GhostSample[] {
  try {
    const raw = window.localStorage.getItem(`${GHOST_PREFIX}${level}`);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as GhostSample[]) : [];
  } catch {
    return [];
  }
}

export function saveBestGhost(level: number, samples: GhostSample[]): void {
  if (!samples.length) return;
  try {
    const trimmed = samples.slice(0, MAX_SAMPLES);
    window.localStorage.setItem(`${GHOST_PREFIX}${level}`, JSON.stringify(trimmed));
  } catch {
    // Storage quota full — silently skip ghost persistence
  }
}

export function sampleGhostAt(samples: GhostSample[], elapsedSec: number, intervalSec = 0.25): GhostSample | null {
  if (samples.length < 2) return null;
  const f = elapsedSec / intervalSec;
  const i0 = Math.floor(f);
  if (i0 < 0 || i0 >= samples.length - 1) return null;
  const t = f - i0;
  const a = samples[i0];
  const b = samples[i0 + 1];
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ];
}
