import type { CarId, CarUpgrades, HighwayId, PaintSelection, SaveData } from '../types';

const STORAGE_KEY = 'shuto_horizon_save_v3';

export const DEFAULT_UPGRADES: CarUpgrades = {
  engine: 1,
  nitro: 1,
  grip: 1,
  armor: 1,
};

const DEFAULT_SAVE: SaveData = {
  lifetimeDistanceKm: 0,
  credits: 1800,
  // Balanced progression: 5 diverse starter vehicles (GT, V12, Kashmir 4x4 SUV, RJ25 Mini-Van, V8 Muscle) ready immediately!
  unlockedCars: ['kuroha_gt', 'korsara_v12', 'kashmir_4x4', 'rj25_magic', 'bravura_v8'],
  carUpgrades: {},
  unlockedLevel: 1,
  selectedLevel: 1,
  playMode: 'race',
  levelBestStars: {},
  levelBestTimes: {},
  completedMissions: [],
  unlockedAchievements: [],
  totalWins: 0,
  totalTakedowns: 0,
  totalCoins: 0,
  bestJumpM: 0,
  perHighwayTopSpeed: {
    shuto: 0,
    wangan: 0,
    hakone: 0,
    green_valley: 0,
    desert_hot: 0,
    alpine_snow: 0,
    kashmir_valley: 0,
    jungle_trail: 0,
    osaka: 0,
  },
  bestNearMissStreak: 0,
  selectedCar: 'kuroha_gt',
  selectedHighway: 'shuto',
  carPaints: {},
  garageBackdrop: 'studio',
  weather: 'night',
  trafficDensity: 'light',
  quality: 'medium',
  volume: 0.72,
  muted: false,
  musicEnabled: true,
  hapticsEnabled: true,
  steerSensitivity: 1.0,
  steeringMode: 'buttons',
  manualTransmission: false,
  simMode: false,
  language: 'en',
};

export function getUpgradeCost(currentLevel: number): number {
  if (currentLevel >= 5) return 0;
  return 600 + currentLevel * 650;
}

export class SaveManager {
  private data: SaveData;

  constructor() {
    this.data = this.load();
  }

  private load(): SaveData {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY) || window.localStorage.getItem('shuto_horizon_save_v2');
      if (!raw) return structuredClone(DEFAULT_SAVE);
      const parsed = JSON.parse(raw) as Partial<SaveData>;
      const validCars = new Set<string>(['veyra_w16', 'korsara_v12', 'kuroha_gt', 'kashmir_4x4', 'rj25_magic', 'tempesta_v10', 'voltara_ev', 'solare_f88', 'bravura_v8', 'aetheris_x1']);
      const selectedCar = parsed.selectedCar && validCars.has(parsed.selectedCar) ? parsed.selectedCar : DEFAULT_SAVE.selectedCar;
      const unlockedCars = Array.isArray(parsed.unlockedCars)
        ? parsed.unlockedCars.filter((c): c is CarId => validCars.has(c))
        : [...DEFAULT_SAVE.unlockedCars];
      for (const freeId of ['kuroha_gt', 'korsara_v12', 'kashmir_4x4', 'rj25_magic', 'bravura_v8'] as CarId[]) {
        if (!unlockedCars.includes(freeId)) unlockedCars.push(freeId);
      }

      return {
        ...structuredClone(DEFAULT_SAVE),
        ...parsed,
        selectedCar,
        unlockedCars,
        carUpgrades: { ...(parsed.carUpgrades ?? {}) },
        completedMissions: Array.isArray(parsed.completedMissions) ? parsed.completedMissions : [],
        unlockedAchievements: Array.isArray(parsed.unlockedAchievements) ? parsed.unlockedAchievements : [],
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

  public getCarUpgrades(carId: CarId): CarUpgrades {
    return this.data.carUpgrades[carId] ?? { ...DEFAULT_UPGRADES };
  }

  public buyUpgrade(carId: CarId, stat: keyof CarUpgrades): boolean {
    const up = { ...this.getCarUpgrades(carId) };
    const lv = up[stat];
    if (lv >= 5) return false;
    const cost = getUpgradeCost(lv);
    if (this.data.credits < cost) return false;
    this.data.credits -= cost;
    up[stat] = lv + 1;
    this.data.carUpgrades[carId] = up;
    this.persist();
    return true;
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

  public addCredits(amount: number): void {
    if (amount > 0 && Number.isFinite(amount)) {
      this.data.credits += Math.round(amount);
      this.persist();
    }
  }

  public markAchievement(id: string, reward: number): boolean {
    if (this.data.unlockedAchievements.includes(id)) return false;
    this.data.unlockedAchievements.push(id);
    this.data.credits += reward;
    this.persist();
    return true;
  }

  public recordRaceFinish(
    level: number,
    position: number,
    timeSeconds: number,
    stars: number,
    rewardCredits: number,
    bestJumpM: number,
    takedowns: number,
    coins: number,
    newlyDoneMissionIds: string[]
  ): { unlockedNext: boolean; newRecord: boolean } {
    this.data.credits += Math.max(0, Math.round(rewardCredits));
    if (position === 1) this.data.totalWins++;
    this.data.totalTakedowns += takedowns;
    this.data.totalCoins += coins;
    if (bestJumpM > this.data.bestJumpM) this.data.bestJumpM = Math.round(bestJumpM);

    for (const mid of newlyDoneMissionIds) {
      if (!this.data.completedMissions.includes(mid)) this.data.completedMissions.push(mid);
    }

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
