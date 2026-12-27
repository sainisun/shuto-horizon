import type { CarId, HighwayId, PaintSelection, SaveData } from '../types';

const STORAGE_KEY = 'shuto_horizon_save_v1';

const DEFAULT_SAVE: SaveData = {
  lifetimeDistanceKm: 0,
  perHighwayTopSpeed: {
    shuto: 0,
    wangan: 0,
    hakone: 0,
    osaka: 0,
  },
  bestNearMissStreak: 0,
  selectedCar: 'kuroha_gtr',
  selectedHighway: 'shuto',
  carPaints: {},
  weather: 'night_rain',
  trafficDensity: 'medium',
  quality: 'high',
  volume: 0.7,
  muted: false,
  manualTransmission: false,
};

export class SaveManager {
  private data: SaveData;

  constructor() {
    this.data = this.load();
  }

  private load(): SaveData {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_SAVE);
      const parsed = JSON.parse(raw) as Partial<SaveData>;
      return {
        ...structuredClone(DEFAULT_SAVE),
        ...parsed,
        perHighwayTopSpeed: {
          ...DEFAULT_SAVE.perHighwayTopSpeed,
          ...(parsed.perHighwayTopSpeed ?? {}),
        },
        carPaints: {
          ...(parsed.carPaints ?? {}),
        },
      };
    } catch {
      return structuredClone(DEFAULT_SAVE);
    }
  }

  public get(): SaveData {
    return this.data;
  }

  public update(patch: Partial<SaveData>): void {
    Object.assign(this.data, patch);
    this.persist();
  }

  public setCarPaint(carId: CarId, paint: PaintSelection): void {
    this.data.carPaints[carId] = { ...paint };
    this.persist();
  }

  public getCarPaint(carId: CarId): PaintSelection | undefined {
    return this.data.carPaints[carId];
  }

  public recordDriveStats(highwayId: HighwayId, addedDistanceKm: number, peakSpeedKmh: number, nearMissStreak: number): void {
    if (addedDistanceKm > 0 && Number.isFinite(addedDistanceKm)) {
      this.data.lifetimeDistanceKm += addedDistanceKm;
    }
    if (peakSpeedKmh > (this.data.perHighwayTopSpeed[highwayId] ?? 0)) {
      this.data.perHighwayTopSpeed[highwayId] = Math.round(peakSpeedKmh);
    }
    if (nearMissStreak > this.data.bestNearMissStreak) {
      this.data.bestNearMissStreak = nearMissStreak;
    }
    this.persist();
  }

  public persist(): void {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch {
      // Ignore quota / privacy mode failures
    }
  }
}
