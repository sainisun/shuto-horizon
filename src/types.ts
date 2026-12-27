export type HighwayId = 'shuto' | 'wangan' | 'hakone' | 'osaka';
export type CarId = 'kuroha_gtr' | 'apex_v12' | 'valkyrie_r' | 'solar_evx';
export type WeatherMode = 'day' | 'sunset' | 'night' | 'night_rain';
export type TrafficDensity = 'empty' | 'light' | 'medium' | 'heavy';
export type QualityPreset = 'low' | 'medium' | 'high' | 'ultra';
export type CameraMode = 'chase_near' | 'chase_far' | 'bumper' | 'cockpit';
export type PaintFinish = 'metallic' | 'matte' | 'pearlescent';
export type GameMode = 'garage' | 'driving' | 'paused';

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
  subtitle: string;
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

export interface HighwayConfig {
  id: HighwayId;
  name: string;
  shortName: string;
  regionJp: string;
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
  hasCherryBlossoms: boolean;
  defaultWeather: WeatherMode;
  recommendedSpeedKmh: number;
  signPrefix: string;
  signDestinations: string[];
  lampColor: string;
  lampSpacing: number;
  fogDensityScale: number;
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
  gear: number; // 0 = N, -1 = R, 1..7
  throttle: number;
  brake: number;
  steerAngle: number;
  nitro: number; // 0..1
  nitroActive: boolean;
  drifting: boolean;
  slipAngle: number;
  inTunnel: boolean;
  headlightsOn: boolean;
  distanceKm: number;
  elapsedSeconds: number;
  peakSpeedKmh: number;
  nearMissCount: number;
  nearMissStreak: number;
  nearMissTimer: number; // display fade timer for combo badge
  lastNearMissBonus: number;
  manualMode: boolean;
  fps: number;
  damagePct: number;
  collisionFlash: number;
  cameraMode: CameraMode;
  highwayName: string;
  highwayRegion: string;
  carName: string;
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
