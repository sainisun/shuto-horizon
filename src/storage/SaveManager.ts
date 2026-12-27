import type { CarId, HighwayId, PaintSelection, SaveData } from '../types';

const STORAGE_KEY = 'shuto_horizon_save_v2';

const DEFAULT_SAVE: SaveData = {
  lifetimeDistanceKm: 0,
  credits: 1500, // Starter bonus credits
  unlockedCars: ['veyra_w16', 'korsara_v12', 'kuroha_gt'],
  unlockedLevel: 1,
  selectedLevel: 1,
  playMode: 'race',
  levelBestStars: {},
  levelBestTimes: {},
  totalWins: 0,
  bestJumpM: 0,
  perHighwayTopSpeed: {
    shuto: 0,
    wangan: 0,
    hakone: 0,
    green_valley: 0,
    desert_hot: 0,
    alpine_snow: 0,
    osaka: 0,
  },
  bestNearMissStreak: 0,
  selectedCar: 'veyra_w16',
  selectedHighway: 'shuto',
  carPaints: {},
  weather: 'night',
  trafficDensity: 'light', // Low traffic by default with wide gaps!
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
      const validCars = new Set<string>(['veyra_w16', 'korsara_v12', 'kuroha_gt', 'tempesta_v10', 'voltara_ev', 'solare_f88', 'bravura_v8', 'aetheris_x1']);
      const selectedCar = parsed.selectedCar && validCars.has(parsed.selectedCar) ? parsed.selectedCar : DEFAULT_SAVE.selectedCar;
      const unlockedCars = Array.isArray(parsed.unlockedCars)
        ? parsed.unlockedCars.filter((c): c is CarId => validCars.has(c))
        : [...DEFAULT_SAVE.unlockedCars];
      if (!unlockedCars.includes('veyra_w16')) unlockedCars.push('veyra_w16');
      if (!unlockedCars.includes('korsara_v12')) unlockedCars.push('korsara_v12');
      if (!unlockedCars.includes('kuroha_gt')) unlockedCars.push('kuroha_gt');

      return {
        ...structuredClone(DEFAULT_SAVE),
        ...parsed,
        selectedCar,
        unlockedCars,
        perHighwayTopSpeed: {
          ...DEFAULT_SAVE.perHighwayTopSpeed,
          ...(parsed.perHighwayTopSpeed ?? {}),
        },
        levelBestStars: { ...(parsed.levelBestStars ?? {}) },
        levelBestTimes: { ...(parsed.levelBestTimes ?? {}) },
        carPaints: { ...(parsed.carPaints ?? {}) },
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

  public unlockCar(carId: CarId, price: number): boolean {
    if (this.data.unlockedCars.includes(carId)) return true;
    if (this.data.credits < price) return false;
    this.data.credits -= price;
    this.data.unlockedCars.push(carId);
    this.persist();
    return true;
  }

  public recordRaceFinish(
    level: number,
    position: number,
    timeSeconds: number,
    stars: number,
    rewardCredits: number,
    bestJumpM: number
  ): { unlockedNext: boolean; newRecord: boolean } {
    this.data.credits += Math.max(0, Math.round(rewardCredits));
    if (position === 1) this.data.totalWins++;
    if (bestJumpM > this.data.bestJumpM) this.data.bestJumpM = Math.round(bestJumpM);

    const prevStars = this.data.levelBestStars[level] ?? 0;
    if (stars > prevStars) this.data.levelBestStars[level] = stars;

    const prevTime = this.data.levelBestTimes[level];
    let newRecord = false;
    if (prevTime === undefined || timeSeconds < prevTime) {
      this.data.levelBestTimes[level] = Number(timeSeconds.toFixed(2));
      newRecord = true;
    }

    let unlockedNext = false;
    if (level >= this.data.unlockedLevel && level < 10 && stars >= 1) {
      this.data.unlockedLevel = level + 1;
      unlockedNext = true;
    }

    this.persist();
    return { unlockedNext, newRecord };
  }

  public recordDriveStats(highwayId: HighwayId, addedDistanceKm: number, peakSpeedKmh: number, nearMissStreak: number, bestJumpM = 0): void {
    if (addedDistanceKm > 0 && Number.isFinite(addedDistanceKm)) {
      this.data.lifetimeDistanceKm += addedDistanceKm;
    }
    if (peakSpeedKmh > (this.data.perHighwayTopSpeed[highwayId] ?? 0)) {
      this.data.perHighwayTopSpeed[highwayId] = Math.round(peakSpeedKmh);
    }
    if (nearMissStreak > this.data.bestNearMissStreak) {
      this.data.bestNearMissStreak = nearMissStreak;
    }
    if (bestJumpM > this.data.bestJumpM) {
      this.data.bestJumpM = Math.round(bestJumpM);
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
