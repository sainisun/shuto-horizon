export type HighwayId = 'shuto' | 'wangan' | 'hakone' | 'green_valley' | 'desert_hot' | 'alpine_snow' | 'osaka';
export type CarId =
  | 'veyra_w16'
  | 'korsara_v12'
  | 'kuroha_gt'
  | 'tempesta_v10'
  | 'voltara_ev'
  | 'solare_f88'
  | 'bravura_v8'
  | 'aetheris_x1';
export type CarArchetype = 'hyper_curve' | 'wedge_v12' | 'track_gt' | 'jdm_coupe' | 'muscle_gt';
export type WeatherMode = 'day' | 'sunset' | 'hot_sunny' | 'snow' | 'night' | 'night_rain';
export type TrafficDensity = 'empty' | 'light' | 'medium' | 'heavy';
export type QualityPreset = 'low' | 'medium' | 'high' | 'ultra';
export type CameraMode = 'chase_near' | 'chase_far' | 'bumper' | 'cockpit';
export type PaintFinish = 'metallic' | 'matte' | 'pearlescent';
export type GameMode = 'garage' | 'countdown' | 'driving' | 'paused' | 'finished' | 'wrecked';
export type PlayMode = 'race' | 'freeroam';

export interface TorquePoint {
  rpm: number;
  torque: number; // Nm
}

export interface NodeMapping {
  bodyMaterial: string;
  wheels: { fl: string; fr: string; rl: string; rr: string };
  calipers: { fl: string; fr: string; rl: string; rr: string };
  steeringWheel: string;
  headlights: string;
  brakeLights: string;
  exhaustTips: string[];
  cockpitAnchor: string;
}

export interface CarSpec {
  id: CarId;
  name: string;
  brand: string;
  archetype: CarArchetype;
  subtitle: string;
  priceCredits: number; // 0 = unlocked from start
  drivetrain: 'AWD' | 'RWD' | 'FWD';
  isElectric: boolean;
  massKg: number;
  gears: number;
  gearRatios: number[];
  finalDrive: number;
  topSpeedKmh: number;
  idleRpm: number;
  redlineRpm: number;
  maxRpm: number;
  dragCoefficient: number;
  frontalArea: number;
  downforceFactor: number;
  gripMu: number;
  brakeForceN: number;
  wheelRadius: number;
  wheelbase: number;
  trackWidth: number;
  cgHeight: number;
  torqueCurve: TorquePoint[];
  dimensions: { length: number; width: number; height: number };
  audioProfile: 'jdm_turbo' | 'v12_scream' | 'track_aero' | 'ev_hyper';
  defaultColor: string;
  defaultCaliper: string;
  defaultWheelTint: string;
  defaultFinish: PaintFinish;
  glbPath?: string;
  nodes: NodeMapping;
  stats: {
    speed: number;
    acceleration: number;
    handling: number;
    braking: number;
  };
}

export type BiomeType = 'city' | 'coastal' | 'mountain_green' | 'desert' | 'snow_alpine';

export interface HighwayConfig {
  id: HighwayId;
  name: string;
  shortName: string;
  regionLabel: string;
  biome: BiomeType;
  description: string;
  lanes: number;
  laneWidth: number;
  shoulderWidth: number;
  curvatureScale: number;
  elevationScale: number;
  bankingScale: number;
  hasTunnels: boolean;
  tunnelFrequency: number;
  tunnelLength: number;
  hasSuspensionBridge: boolean;
  hasWater: boolean;
  hasMountains: boolean;
  hasSnow: boolean;
  hasCherryBlossoms: boolean;
  defaultWeather: WeatherMode;
  recommendedSpeedKmh: number;
  signPrefix: string;
  signDestinations: string[];
  lampColor: string;
  lampSpacing: number;
  fogDensityScale: number;
  rampIntervalChunks: number; // speed breakers / jump ramps spacing
}

export interface LevelConfig {
  level: number;
  name: string;
  cityTag: string;
  highwayId: HighwayId;
  weather: WeatherMode;
  distanceKm: number;
  rivalCount: number;
  rivalSkillMin: number; // 0.55..1.02
  rivalSkillMax: number;
  trafficDensity: TrafficDensity;
  rewardCredits: number;
  rampDensity: 'normal' | 'high';
  description: string;
}

export interface RaceResultSummary {
  level: number;
  levelName: string;
  position: number;
  totalRacers: number;
  timeSeconds: number;
  peakSpeedKmh: number;
  bestJumpM: number;
  damagePct: number;
  stars: number; // 0..3
  baseReward: number;
  positionBonus: number;
  jumpBonus: number;
  cleanBonus: number;
  totalReward: number;
  unlockedNextLevel: boolean;
  newRecord: boolean;
}

export interface WeatherConfig {
  id: WeatherMode;
  label: string;
  skyTop: string;
  skyHorizon: string;
  fogColor: string;
  fogDensity: number;
  sunColor: string;
  sunIntensity: number;
  sunElevation: number;
  sunAzimuth: number;
  hemiSky: string;
  hemiGround: string;
  hemiIntensity: number;
  ambientIntensity: number;
  exposure: number;
  isNight: boolean;
  isWet: boolean;
  isSnow: boolean;
  isHot: boolean;
  gripMultiplier: number;
  bloomStrength: number;
  bloomThreshold: number;
  bloomRadius: number;
  windowGlow: number;
}

export interface QualityConfig {
  id: QualityPreset;
  label: string;
  dprMax: number;
  shadows: boolean;
  shadowMapSize: number;
  bloom: boolean;
  envMapSize: number;
  viewChunksAhead: number;
  viewChunksBehind: number;
  propDensity: number;
  rainCount: number;
  maxParticles: number;
  trafficMultiplier: number;
}

export interface PaintSelection {
  color: string;
  finish: PaintFinish;
  caliperColor: string;
  wheelTint: string;
}

export interface SaveData {
  lifetimeDistanceKm: number;
  credits: number;
  unlockedCars: CarId[];
  unlockedLevel: number; // 1..10
  selectedLevel: number; // 1..10
  playMode: PlayMode;
  levelBestStars: Record<number, number>;
  levelBestTimes: Record<number, number>;
  totalWins: number;
  bestJumpM: number;
  perHighwayTopSpeed: Record<HighwayId, number>;
  bestNearMissStreak: number;
  selectedCar: CarId;
  selectedHighway: HighwayId;
  carPaints: Partial<Record<CarId, PaintSelection>>;
  weather: WeatherMode;
  trafficDensity: TrafficDensity;
  quality: QualityPreset;
  volume: number;
  muted: boolean;
  manualTransmission: boolean;
}

export interface TelemetrySnapshot {
  speedKmh: number;
  rpm: number;
  redlineRpm: number;
  maxRpm: number;
  gear: number; // 0 = N, -1 = R, 1..8
  throttle: number;
  brake: number;
  steerAngle: number;
  nitro: number; // 0..1
  nitroActive: boolean;
  drifting: boolean;
  slipAngle: number;
  airborne: boolean;
  airHeightM: number;
  lastJumpM: number;
  jumpToastTimer: number;
  inTunnel: boolean;
  headlightsOn: boolean;
  distanceKm: number;
  elapsedSeconds: number;
  peakSpeedKmh: number;
  nearMissCount: number;
  nearMissStreak: number;
  nearMissTimer: number;
  lastNearMissBonus: number;
  manualMode: boolean;
  fps: number;
  damagePct: number;
  healthPct: number;
  collisionFlash: number;
  cameraMode: CameraMode;
  highwayName: string;
  highwayRegion: string;
  carName: string;
  playMode: PlayMode;
  levelNumber: number;
  levelName: string;
  raceDistanceKm: number;
  racePosition: number;
  totalRacers: number;
  countdownVal: number; // 3,2,1,0(GO),-1(none)
  credits: number;
  weatherLabel: string;
}

export interface InputState {
  throttle: number;
  brake: number;
  steer: number; // -1 left, +1 right
  handbrake: boolean;
  nitro: boolean;
  shiftUpPressed: boolean;
  shiftDownPressed: boolean;
}
