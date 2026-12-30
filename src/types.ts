export type HighwayId = 'shuto' | 'wangan' | 'hakone' | 'green_valley' | 'desert_hot' | 'alpine_snow' | 'kashmir_valley' | 'jungle_trail' | 'osaka';
export type CityMapId = 'tokyo_city' | 'jaipur_city';
export type SteeringMode = 'buttons' | 'tilt' | 'wheel';
export type CarId =
  | 'veyra_w16'
  | 'korsara_v12'
  | 'kuroha_gt'
  | 'kashmir_4x4'
  | 'rj25_magic'
  | 'tempesta_v10'
  | 'voltara_ev'
  | 'solare_f88'
  | 'bravura_v8'
  | 'aetheris_x1';
export type CarArchetype = 'hyper_curve' | 'wedge_v12' | 'track_gt' | 'jdm_coupe' | 'muscle_gt' | 'offroad_suv' | 'mini_van';
export type WeatherMode = 'day' | 'sunset' | 'hot_sunny' | 'snow' | 'night' | 'night_rain';
export type TrafficDensity = 'empty' | 'light' | 'medium' | 'heavy';
export type QualityPreset = 'low' | 'medium' | 'high' | 'ultra';
export type CameraMode = 'chase_near' | 'chase_far' | 'bumper' | 'cockpit' | 'look_back';
export type PaintFinish = 'metallic' | 'matte' | 'pearlescent';
export type SpoilerStyle = 'default' | 'gt_wing' | 'ducktail' | 'none';
export type GarageBackdrop = 'studio' | 'rooftop' | 'daylight';
export type LanguageCode = 'en' | 'hi';
export type GameMode = 'garage' | 'countdown' | 'driving' | 'paused' | 'finished' | 'wrecked';
export type PlayMode = 'race' | 'time_attack' | 'knockout' | 'freeroam' | 'tokyo_city' | 'jaipur_city';

export interface CarUpgrades {
  engine: number; // 1..5
  nitro: number;  // 1..5
  grip: number;   // 1..5
  armor: number;  // 1..5
}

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
  priceCredits: number;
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

export type BiomeType = 'city' | 'coastal' | 'mountain_green' | 'desert' | 'snow_alpine' | 'kashmir_snow' | 'jungle_dirt';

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
  rampIntervalChunks: number;
}

export interface MissionDef {
  id: string;
  labelEn: string;
  labelHi: string;
  kind: 'top_speed' | 'near_miss' | 'jump_dist' | 'low_damage' | 'coins' | 'takedown' | 'win';
  target: number;
  rewardCredits: number;
}

export interface LevelConfig {
  level: number;
  name: string;
  cityTag: string;
  highwayId: HighwayId;
  weather: WeatherMode;
  distanceKm: number;
  targetTimeSec: number;
  rivalCount: number;
  rivalSkillMin: number;
  rivalSkillMax: number;
  trafficDensity: TrafficDensity;
  rewardCredits: number;
  rampDensity: 'normal' | 'high';
  description: string;
  missions: MissionDef[];
}

export interface MissionProgressResult {
  id: string;
  label: string;
  done: boolean;
  reward: number;
}

export interface RaceResultSummary {
  playMode: PlayMode;
  level: number;
  levelName: string;
  position: number;
  totalRacers: number;
  timeSeconds: number;
  targetTimeSec: number;
  peakSpeedKmh: number;
  bestJumpM: number;
  nearMissCount: number;
  takedowns: number;
  coinsCollected: number;
  damagePct: number;
  stars: number;
  baseReward: number;
  positionBonus: number;
  jumpBonus: number;
  cleanBonus: number;
  nearMissBonus: number;
  takedownBonus: number;
  coinBonus: number;
  missionBonus: number;
  missions: MissionProgressResult[];
  totalReward: number;
  unlockedNextLevel: boolean;
  newRecord: boolean;
  newAchievements: string[];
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
  underglowColor: string; // '' = off
  windowTint: number;     // 0.35..0.95
  spoilerStyle: SpoilerStyle;
  racingStripe: boolean;
}

export interface AchievementDef {
  id: string;
  titleEn: string;
  titleHi: string;
  descEn: string;
  descHi: string;
  rewardCredits: number;
  icon: string;
}

export interface SaveData {
  lifetimeDistanceKm: number;
  credits: number;
  unlockedCars: CarId[];
  carUpgrades: Partial<Record<CarId, CarUpgrades>>;
  unlockedLevel: number;
  selectedLevel: number;
  playMode: PlayMode;
  levelBestStars: Record<number, number>;
  levelBestTimes: Record<number, number>;
  completedMissions: string[];
  unlockedAchievements: string[];
  totalWins: number;
  totalTakedowns: number;
  totalCoins: number;
  bestJumpM: number;
  perHighwayTopSpeed: Record<HighwayId, number>;
  bestNearMissStreak: number;
  selectedCar: CarId;
  selectedHighway: HighwayId;
  carPaints: Partial<Record<CarId, PaintSelection>>;
  garageBackdrop: GarageBackdrop;
  weather: WeatherMode;
  trafficDensity: TrafficDensity;
  quality: QualityPreset;
  volume: number;
  muted: boolean;
  musicEnabled: boolean;
  hapticsEnabled: boolean;
  steerSensitivity: number; // 0.5..1.6
  steeringMode: SteeringMode;
  manualTransmission: boolean;
  simMode?: boolean;
  language: LanguageCode;
}

export interface RaceMarkerDot {
  id: string;
  frac: number; // 0..1
  color: string;
  isPlayer: boolean;
  eliminated?: boolean;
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
  nitro: number;
  nitroActive: boolean;
  drifting: boolean;
  slipstreaming: boolean;
  slipAngle: number;
  airborne: boolean;
  airHeightM: number;
  lastJumpM: number;
  jumpToastTimer: number;
  alertText: string;
  alertKind: 'info' | 'gold' | 'cyan' | 'red' | 'green';
  alertTimer: number;
  inTunnel: boolean;
  headlightsOn: boolean;
  distanceKm: number;
  elapsedSeconds: number;
  timeRemainingSec: number;
  knockoutTimerSec: number;
  peakSpeedKmh: number;
  nearMissCount: number;
  nearMissStreak: number;
  nearMissTimer: number;
  lastNearMissBonus: number;
  takedowns: number;
  coinsCollected: number;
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
  cityZone?: string;
  signalState?: 'red' | 'yellow' | 'green' | null;
  levelNumber: number;
  levelName: string;
  raceDistanceKm: number;
  racePosition: number;
  totalRacers: number;
  leaderGapM: number; // + ahead of player, - player leads
  raceDots: RaceMarkerDot[];
  countdownVal: number;
  perfectStartWindow: boolean;
  credits: number;
  weatherLabel: string;
  musicEnabled: boolean;
  heatLevel?: number;
  language: LanguageCode;
}

export interface InputState {
  throttle: number;
  brake: number;
  steer: number;
  handbrake: boolean;
  nitro: boolean;
  horn: boolean;
  lookBack: boolean;
  shiftUpPressed: boolean;
  shiftDownPressed: boolean;
}
