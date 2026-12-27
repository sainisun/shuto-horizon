import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import carsJson from '../config/cars.json';
import { HIGHWAYS } from '../config/highways';
import { getLevelConfig } from '../config/levels';
import { QUALITY_LIST, QUALITY_PRESETS } from '../config/quality';
import { WEATHER_CONFIGS, WEATHER_LIST } from '../config/weather';
import type {
  CarId,
  CarSpec,
  GameMode,
  HighwayId,
  InputState,
  PaintSelection,
  PlayMode,
  QualityPreset,
  TelemetrySnapshot,
  TrafficDensity,
  WeatherMode,
} from '../types';
import { EnvironmentLoader } from '../assets/EnvironmentLoader';
import { ProceduralTextures } from '../assets/ProceduralTextures';
import { VehicleLoader, type VehicleRig } from '../assets/VehicleLoader';
import { AudioEngine } from '../audio/AudioEngine';
import { CameraRig } from '../camera/CameraRig';
import { ParticleSystem } from '../effects/ParticleSystem';
import { SkidMarks } from '../effects/SkidMarks';
import { WeatherEffects } from '../effects/WeatherEffects';
import { GarageScene } from '../garage/GarageScene';
import { CollisionSystem } from '../physics/CollisionSystem';
import { VehiclePhysics } from '../physics/VehiclePhysics';
import { SaveManager } from '../storage/SaveManager';
import { GarageUI } from '../ui/GarageUI';
import { HUD } from '../ui/HUD';
import { PauseMenu } from '../ui/PauseMenu';
import { TouchControls } from '../ui/TouchControls';
import { HighwayStreamer } from '../world/HighwayStreamer';
import { RivalManager } from '../world/RivalManager';
import { TrafficManager } from '../world/TrafficManager';

const CARS = carsJson as unknown as CarSpec[];
const FIXED_DT = 1 / 120;
const START_S = 24;

// Greatly reduced traffic density so high-speed supercars always have clean wide passing gaps!
const TRAFFIC_BASE_COUNTS: Record<TrafficDensity, number> = {
  empty: 0,
  light: 4,
  medium: 8,
  heavy: 13,
};
const TRAFFIC_LABELS: Record<TrafficDensity, string> = {
  empty: 'OFF',
  light: 'LOW',
  medium: 'MED',
  heavy: 'HIGH',
};
const TRAFFIC_ORDER: TrafficDensity[] = ['empty', 'light', 'medium', 'heavy'];

export class GameEngine {
  private renderer: THREE.WebGLRenderer;
  private driveScene = new THREE.Scene();
  private camera: THREE.PerspectiveCamera;
  private composer: EffectComposer;
  private renderPass: RenderPass;
  private bloomPass: UnrealBloomPass;

  private sunLight: THREE.DirectionalLight;
  private hemiLight: THREE.HemisphereLight;
  private ambientLight: THREE.AmbientLight;
  private tunnelAmbientBoost = 0;

  private saveManager = new SaveManager();
  private textures: ProceduralTextures;
  private envLoader: EnvironmentLoader;
  private vehicleLoader = new VehicleLoader();
  private audio = new AudioEngine();
  private cameraRig = new CameraRig();
  private collision = new CollisionSystem();
  private particles: ParticleSystem;
  private skidMarks: SkidMarks;
  private weatherEffects: WeatherEffects;
  private garageScene: GarageScene;

  private streamer!: HighwayStreamer;
  private traffic!: TrafficManager;
  private rivals!: RivalManager;
  private physics!: VehiclePhysics;
  private vehicleRig!: VehicleRig;

  private hud: HUD;
  private garageUI: GarageUI;
  private pauseMenu: PauseMenu;
  private touchControls: TouchControls;

  private mode: GameMode = 'garage';
  private playMode: PlayMode = 'race';
  private currentLevel = 1;
  private raceFinishS = 1800;
  private countdownTimer = 0;
  private countdownVal = -1;
  private goBannerTimer = 0;
  private headlightsOn = true;

  private currentCarSpec: CarSpec;
  private currentHighwayId: HighwayId;
  private currentWeather: WeatherMode;
  private currentTrafficDensity: TrafficDensity;
  private currentQuality: QualityPreset;

  // Input state
  private keys = new Set<string>();
  private shiftUpQueue = false;
  private shiftDownQueue = false;
  private input: InputState = {
    throttle: 0,
    brake: 0,
    steer: 0,
    handbrake: false,
    nitro: false,
    shiftUpPressed: false,
    shiftDownPressed: false,
  };

  // Loop & telemetry state
  private rafId = 0;
  private lastFrameTime = 0;
  private accumulator = 0;
  private elapsedDriveSec = 0;
  private totalTimeSec = 0;
  private lastSavedDistanceKm = 0;
  private saveTimer = 0;
  private nearMissCount = 0;
  private nearMissStreak = 0;
  private nearMissTimer = 0;
  private nearMissDecayTimer = 0;
  private lastNearMissBonus = 0;
  private jumpToastTimer = 0;
  private lastJumpToastM = 0;
  private collisionFlash = 0;
  private fpsFrames = 0;
  private fpsClock = 0;
  private currentFps = 60;
  private dashUpdateTimer = 0;

  private tmpVecA = new THREE.Vector3();
  private tmpVecB = new THREE.Vector3();
  private tmpVecC = new THREE.Vector3();

  private loadingOverlay: HTMLElement;
  private loadingFill: HTMLElement;
  private deferredInstallPrompt: (Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> }) | null = null;

  constructor() {
    const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
    const speedCanvas = document.getElementById('speedlines-canvas') as HTMLCanvasElement;
    this.loadingOverlay = document.getElementById('loading-overlay')!;
    this.loadingFill = document.getElementById('loading-bar-fill')!;

    const save = this.saveManager.get();
    this.currentCarSpec = CARS.find((c) => c.id === save.selectedCar) ?? CARS[0];
    this.currentHighwayId = save.selectedHighway;
    this.currentWeather = save.weather;
    this.currentTrafficDensity = save.trafficDensity;
    this.currentQuality = save.quality;
    this.currentLevel = save.selectedLevel;
    this.playMode = save.playMode;

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.setSize(window.innerWidth, window.innerHeight);

    this.camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.25, 1300);

    this.composer = new EffectComposer(this.renderer);
    this.renderPass = new RenderPass(this.driveScene, this.camera);
    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      0.55,
      0.48,
      0.74
    );
    this.composer.addPass(this.renderPass);
    this.composer.addPass(this.bloomPass);

    this.sunLight = new THREE.DirectionalLight('#fff2dd', 1.8);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    this.sunLight.shadow.camera.near = 2;
    this.sunLight.shadow.camera.far = 160;
    const sd = 48;
    this.sunLight.shadow.camera.left = -sd;
    this.sunLight.shadow.camera.right = sd;
    this.sunLight.shadow.camera.top = sd;
    this.sunLight.shadow.camera.bottom = -sd;
    this.driveScene.add(this.sunLight, this.sunLight.target);

    this.hemiLight = new THREE.HemisphereLight('#8cb8e8', '#222630', 0.9);
    this.driveScene.add(this.hemiLight);

    this.ambientLight = new THREE.AmbientLight('#202a3c', 0.3);
    this.driveScene.add(this.ambientLight);

    this.textures = new ProceduralTextures(this.renderer.capabilities.getMaxAnisotropy());
    this.envLoader = new EnvironmentLoader(this.renderer);
    this.driveScene.add(this.envLoader.getSkyMesh());

    this.particles = new ParticleSystem(600);
    this.driveScene.add(this.particles.points);

    this.skidMarks = new SkidMarks();
    this.driveScene.add(this.skidMarks.mesh);

    this.weatherEffects = new WeatherEffects(speedCanvas, 1500);
    this.driveScene.add(this.weatherEffects.rainLines);
    this.driveScene.add(this.weatherEffects.snowPoints);

    this.garageScene = new GarageScene(this.camera, canvas);

    this.audio.setVolume(save.volume, save.muted);
    this.audio.setProfile(this.currentCarSpec.audioProfile);

    this.hud = new HUD(document.getElementById('hud-root')!, {
      onCycleCamera: () => this.cameraRig.cycleMode(),
      onCycleWeather: () => this.cycleWeather(),
      onCycleTraffic: () => this.cycleTraffic(),
      onCycleQuality: () => this.cycleQuality(),
      onToggleMute: () => this.toggleMute(),
      onToggleTransmission: () => this.toggleTransmission(),
      onGarage: () => this.enterGarage(),
      onPause: () => this.togglePause(),
    });

    this.garageUI = new GarageUI(document.getElementById('garage-root')!, CARS, save, {
      onSelectCar: (id) => void this.selectCar(id),
      onBuyCar: (id, price) => this.buyCar(id, price),
      onSelectHighway: (id) => this.selectHighway(id),
      onSelectWeather: (w) => this.applyWeather(w),
      onSelectTraffic: (t) => this.applyTrafficDensity(t),
      onSelectLevel: (lv) => this.selectLevel(lv),
      onPaintChange: (paint) => this.applyPaint(paint),
      onInstallApp: () => void this.installApp(),
      onStartPlay: (pm) => this.startSession(pm),
    });

    this.pauseMenu = new PauseMenu(document.getElementById('pause-root')!, {
      onResume: () => this.resumeDriving(),
      onRestart: () => this.startSession(this.playMode),
      onRepairCar: () => {
        this.repairCar();
        this.resumeDriving();
      },
      onNextLevel: () => {
        if (this.currentLevel < 10) {
          this.currentLevel++;
          this.saveManager.update({ selectedLevel: this.currentLevel });
        }
        this.startSession('race');
      },
      onReturnToGarage: () => this.enterGarage(),
      onToggleTilt: () => this.touchControls.toggleTilt(),
      onInstallApp: () => void this.installApp(),
      onWeather: (w) => this.applyWeather(w),
      onTraffic: (t) => this.applyTrafficDensity(t),
      onQuality: (q) => this.applyQuality(q),
      onVolume: (v) => {
        this.saveManager.update({ volume: v, muted: v === 0 });
        this.audio.setVolume(v, v === 0);
        this.syncHUDLabels();
      },
      onToggleMute: () => this.toggleMute(),
    });

    this.touchControls = new TouchControls(document.getElementById('touch-root')!);

    this.bindEvents();
  }

  public async init(): Promise<void> {
    this.setLoadingProgress(30);

    this.physics = new VehiclePhysics(this.currentCarSpec);
    this.physics.manualMode = this.saveManager.get().manualTransmission;

    this.buildHighwayWorld(this.currentHighwayId, 1.0);
    this.setLoadingProgress(65);

    await this.loadCurrentCar();
    this.setLoadingProgress(88);

    this.applyQuality(this.currentQuality);
    this.applyWeather(this.currentWeather);
    this.syncHUDLabels();

    this.enterGarage();
    this.setLoadingProgress(100);

    setTimeout(() => {
      this.loadingOverlay.classList.add('hidden');
    }, 260);

    (window as unknown as { __SHUTO_DEBUG__: unknown }).__SHUTO_DEBUG__ = {
      getMode: () => this.mode,
      getPlayMode: () => this.playMode,
      getLevel: () => this.currentLevel,
      getCar: () => this.currentCarSpec.id,
      getHighway: () => this.currentHighwayId,
      getWeather: () => this.currentWeather,
      getSpeedKmh: () => Math.round(this.physics.getSpeedKmh()),
      getDamagePct: () => Math.round((this.vehicleRig?.damage.total ?? 0) * 100),
      getCredits: () => this.saveManager.get().credits,
      getAirborne: () => this.physics.airborne,
      getHeight: () => Number(this.physics.heightAboveRoad.toFixed(2)),
      getBestJump: () => Math.round(this.physics.bestJumpDistanceM),
      getFPS: () => this.currentFps,
      getActiveTraffic: () => this.traffic.pool.filter((v) => v.active).length,
      getActiveRivals: () => this.rivals.racers.filter((r) => r.active).length,
      startRace: (lv = 1) => {
        this.currentLevel = lv;
        this.startSession('race');
      },
      startFreeRoam: (hw: HighwayId, w?: WeatherMode) => {
        this.currentHighwayId = hw;
        if (w) this.currentWeather = w;
        this.startSession('freeroam');
      },
      enterGarage: () => this.enterGarage(),
      selectCar: (id: CarId) => this.selectCar(id),
      setWeather: (w: WeatherMode) => this.applyWeather(w),
      setQuality: (q: QualityPreset) => this.applyQuality(q),
      triggerJump: () => {
        this.physics.airborne = true;
        this.physics.verticalVel = 15;
        this.physics.jumpStartS = this.physics.s;
        this.physics.speedForward = 90;
      },
      triggerWreck: () => {
        if (this.vehicleRig) {
          this.vehicleLoader.applyImpactDamage(this.vehicleRig, 'front', 1.0);
          this.vehicleRig.damage.total = 1.0;
          this.handleWrecked('High-speed head-on impact');
        }
      },
      finishNow: () => {
        if (this.playMode === 'race') {
          this.physics.s = this.raceFinishS + 5;
          this.handleRaceFinish();
        }
      },
    };

    this.lastFrameTime = performance.now();
    this.rafId = requestAnimationFrame(this.loop);
  }

  private setLoadingProgress(pct: number): void {
    this.loadingFill.style.width = `${pct}%`;
  }

  private buildHighwayWorld(highwayId: HighwayId, rampDensityScale = 1.0): void {
    if (this.streamer) {
      this.driveScene.remove(this.streamer.root);
      this.streamer.dispose();
    }
    if (this.traffic) {
      this.driveScene.remove(this.traffic.root);
      this.traffic.dispose();
    }
    if (this.rivals) {
      this.driveScene.remove(this.rivals.root);
      this.rivals.dispose();
    }

    const hwConfig = HIGHWAYS[highwayId];
    const qCfg = QUALITY_PRESETS[this.currentQuality];
    const wCfg = WEATHER_CONFIGS[this.currentWeather];

    this.streamer = new HighwayStreamer(hwConfig, this.textures, wCfg.isWet, qCfg.propDensity, rampDensityScale);
    this.driveScene.add(this.streamer.root);

    this.traffic = new TrafficManager(hwConfig);
    this.driveScene.add(this.traffic.root);

    this.rivals = new RivalManager(hwConfig);
    this.driveScene.add(this.rivals.root);

    this.physics.reset(START_S, 0);
    this.physics.updateWorldTransform(this.streamer.spline);
    this.streamer.update(this.physics.s, this.physics.worldPos, qCfg.viewChunksAhead, qCfg.viewChunksBehind);
    this.applyTrafficDensity(this.currentTrafficDensity);
    this.traffic.seedAround(this.physics.s, this.streamer.spline);
    this.skidMarks.clear();
  }

  private async loadCurrentCar(): Promise<void> {
    if (this.vehicleRig) {
      this.garageScene.carMount.remove(this.vehicleRig.root);
      this.driveScene.remove(this.vehicleRig.root);
      this.vehicleLoader.disposeRig(this.vehicleRig);
    }

    const savedPaint = this.saveManager.getCarPaint(this.currentCarSpec.id);
    this.vehicleRig = await this.vehicleLoader.loadVehicle(this.currentCarSpec, savedPaint);
    this.physics.setSpec(this.currentCarSpec);
    this.audio.setProfile(this.currentCarSpec.audioProfile);

    if (this.mode === 'garage') {
      this.vehicleRig.root.position.set(0, 0, 0);
      this.vehicleRig.root.quaternion.identity();
      this.vehicleRig.bodyGroup.quaternion.identity();
      this.garageScene.carMount.add(this.vehicleRig.root);
      this.vehicleLoader.setLightsState(this.vehicleRig, true, false, true);
    } else {
      this.driveScene.add(this.vehicleRig.root);
      this.cameraRig.snapTo(this.camera, this.physics, this.vehicleRig);
    }
  }

  public async selectCar(id: CarId): Promise<void> {
    const next = CARS.find((c) => c.id === id);
    if (!next || next.id === this.currentCarSpec.id) return;
    this.currentCarSpec = next;
    if (this.saveManager.get().unlockedCars.includes(id) || next.priceCredits === 0) {
      this.saveManager.update({ selectedCar: id });
    }
    await this.loadCurrentCar();
  }

  private buyCar(id: CarId, price: number): boolean {
    const ok = this.saveManager.unlockCar(id, price);
    if (ok) {
      this.saveManager.update({ selectedCar: id });
      this.garageUI.render(this.saveManager.get());
    }
    return ok;
  }

  private selectLevel(lv: number): void {
    this.currentLevel = lv;
    const cfg = getLevelConfig(lv);
    this.saveManager.update({ selectedLevel: lv, selectedHighway: cfg.highwayId, weather: cfg.weather });
  }

  public selectHighway(id: HighwayId): void {
    this.currentHighwayId = id;
    this.currentWeather = HIGHWAYS[id].defaultWeather;
    this.saveManager.update({ selectedHighway: id, weather: this.currentWeather });
    this.buildHighwayWorld(id, 1.0);
    this.applyWeather(this.currentWeather);
    this.syncHUDLabels();
  }

  private applyPaint(paint: PaintSelection): void {
    this.saveManager.setCarPaint(this.currentCarSpec.id, paint);
    if (this.vehicleRig) {
      this.vehicleLoader.applyPaint(this.vehicleRig, paint);
    }
  }

  private applyWeather(mode: WeatherMode): void {
    this.currentWeather = mode;
    this.saveManager.update({ weather: mode });
    const wCfg = WEATHER_CONFIGS[mode];
    const hwCfg = HIGHWAYS[this.currentHighwayId];
    const qCfg = QUALITY_PRESETS[this.currentQuality];

    this.driveScene.fog = new THREE.FogExp2(wCfg.fogColor, wCfg.fogDensity * hwCfg.fogDensityScale);
    this.driveScene.background = new THREE.Color(wCfg.fogColor);

    this.sunLight.color.set(wCfg.sunColor);
    this.sunLight.intensity = wCfg.sunIntensity;
    this.hemiLight.color.set(wCfg.hemiSky);
    this.hemiLight.groundColor.set(wCfg.hemiGround);
    this.hemiLight.intensity = wCfg.hemiIntensity;
    this.ambientLight.intensity = wCfg.ambientIntensity;
    this.renderer.toneMappingExposure = wCfg.exposure;

    this.bloomPass.strength = wCfg.bloomStrength;
    this.bloomPass.threshold = wCfg.bloomThreshold;
    this.bloomPass.radius = wCfg.bloomRadius;

    this.envLoader.applyWeather(this.driveScene, wCfg, qCfg.envMapSize);
    if (this.mode === 'garage') {
      this.garageScene.scene.environment = this.driveScene.environment;
    }

    this.streamer.setWetness(wCfg.isWet, wCfg.isNight, wCfg.windowGlow);
    this.weatherEffects.setRain(wCfg.isWet, qCfg.rainCount);
    this.weatherEffects.setSnow(wCfg.isSnow, 680);
    this.syncHUDLabels();
  }

  private applyTrafficDensity(density: TrafficDensity): void {
    this.currentTrafficDensity = density;
    this.saveManager.update({ trafficDensity: density });
    const mult = QUALITY_PRESETS[this.currentQuality].trafficMultiplier;
    const count = Math.round(TRAFFIC_BASE_COUNTS[density] * mult);
    this.traffic.setDensityCount(count);
    this.syncHUDLabels();
  }

  private applyQuality(preset: QualityPreset): void {
    this.currentQuality = preset;
    this.saveManager.update({ quality: preset });
    const qCfg = QUALITY_PRESETS[preset];
    const wCfg = WEATHER_CONFIGS[this.currentWeather];

    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, qCfg.dprMax));
    this.renderer.shadowMap.enabled = qCfg.shadows;
    this.bloomPass.enabled = qCfg.bloom;
    this.weatherEffects.setRain(wCfg.isWet, qCfg.rainCount);
    this.weatherEffects.setSnow(wCfg.isSnow, qCfg.id === 'low' ? 320 : 680);
    this.applyTrafficDensity(this.currentTrafficDensity);
    this.syncHUDLabels();
  }

  private cycleWeather(): void {
    const idx = WEATHER_LIST.indexOf(this.currentWeather);
    this.applyWeather(WEATHER_LIST[(idx + 1) % WEATHER_LIST.length]);
  }

  private cycleTraffic(): void {
    const idx = TRAFFIC_ORDER.indexOf(this.currentTrafficDensity);
    this.applyTrafficDensity(TRAFFIC_ORDER[(idx + 1) % TRAFFIC_ORDER.length]);
  }

  private cycleQuality(): void {
    const idx = QUALITY_LIST.indexOf(this.currentQuality);
    this.applyQuality(QUALITY_LIST[(idx + 1) % QUALITY_LIST.length]);
  }

  private toggleMute(): void {
    const save = this.saveManager.get();
    const muted = !save.muted;
    this.saveManager.update({ muted });
    this.audio.setVolume(save.volume, muted);
    this.syncHUDLabels();
  }

  private toggleTransmission(): void {
    this.physics.manualMode = !this.physics.manualMode;
    this.saveManager.update({ manualTransmission: this.physics.manualMode });
  }

  private syncHUDLabels(): void {
    this.hud.setQuickLabels(
      WEATHER_CONFIGS[this.currentWeather].label.toUpperCase(),
      TRAFFIC_LABELS[this.currentTrafficDensity],
      QUALITY_PRESETS[this.currentQuality].label.toUpperCase(),
      this.saveManager.get().muted
    );
  }

  public enterGarage(): void {
    this.saveDriveProgress();
    this.mode = 'garage';
    this.pauseMenu.hide();
    this.hud.setVisible(false);
    this.touchControls.setDrivingVisible(false);

    // Ensure selected car is owned when returning to garage
    const save = this.saveManager.get();
    if (!save.unlockedCars.includes(this.currentCarSpec.id) && this.currentCarSpec.priceCredits > 0) {
      const fallback = CARS.find((c) => save.unlockedCars.includes(c.id)) ?? CARS[0];
      this.currentCarSpec = fallback;
      void this.loadCurrentCar();
    }

    this.garageUI.render(this.saveManager.get());
    this.garageUI.setVisible(true);
    this.weatherEffects.updateSpeedLines(0, false, 0);

    if (this.vehicleRig) {
      this.driveScene.remove(this.vehicleRig.root);
      this.vehicleRig.root.position.set(0, 0, 0);
      this.vehicleRig.root.quaternion.identity();
      this.vehicleRig.bodyGroup.quaternion.identity();
      this.vehicleLoader.repairVehicle(this.vehicleRig);
      for (const m of this.vehicleRig.exteriorCabinMeshes) m.visible = true;
      this.garageScene.carMount.add(this.vehicleRig.root);
      this.vehicleLoader.setLightsState(this.vehicleRig, true, false, true);
    }

    this.renderPass.scene = this.garageScene.scene;
    this.garageScene.activate(this.camera, this.driveScene.environment);
  }

  public startSession(pm: PlayMode): void {
    this.audio.unlock();
    this.playMode = pm;
    this.saveManager.update({ playMode: pm });

    if (pm === 'race') {
      const lv = getLevelConfig(this.currentLevel);
      this.currentHighwayId = lv.highwayId;
      this.currentWeather = lv.weather;
      this.currentTrafficDensity = lv.trafficDensity;
      this.raceFinishS = START_S + lv.distanceKm * 1000;
      this.buildHighwayWorld(lv.highwayId, lv.rampDensity === 'high' ? 1.45 : 1.0);
      this.streamer.setFinishLine(this.raceFinishS);
      this.applyWeather(lv.weather);
      this.applyTrafficDensity(lv.trafficDensity);
      this.rivals.setupRace(lv.rivalCount, START_S, this.currentCarSpec, lv.rivalSkillMin, lv.rivalSkillMax, this.streamer.spline);
      this.countdownTimer = 2.6;
      this.countdownVal = 3;
      this.goBannerTimer = 0;
      this.mode = 'countdown';
    } else {
      this.buildHighwayWorld(this.currentHighwayId, 1.15);
      this.streamer.setFinishLine(null);
      this.rivals.hideAll();
      this.applyWeather(this.currentWeather);
      this.applyTrafficDensity(this.currentTrafficDensity);
      this.countdownTimer = 0;
      this.countdownVal = -1;
      this.goBannerTimer = 0;
      this.mode = 'driving';
    }

    this.garageScene.deactivate();
    this.garageUI.setVisible(false);
    this.pauseMenu.hide();
    this.hud.setVisible(true);
    this.touchControls.setDrivingVisible(true);

    this.elapsedDriveSec = 0;
    this.nearMissCount = 0;
    this.nearMissStreak = 0;
    this.nearMissTimer = 0;
    this.jumpToastTimer = 0;
    this.lastSavedDistanceKm = 0;
    this.physics.distanceM = 0;
    this.physics.peakSpeedKmh = 0;
    this.physics.bestJumpDistanceM = 0;
    this.repairCar();

    const safeLane = Math.max(0, this.streamer.config.lanes - 1);
    const startLat = this.streamer.spline.getLaneOffset(safeLane);
    this.physics.reset(START_S, startLat, pm === 'race' ? 0 : 12);
    this.physics.updateWorldTransform(this.streamer.spline);
    this.skidMarks.clear();
    this.traffic.seedAround(this.physics.s, this.streamer.spline);

    if (this.vehicleRig) {
      this.garageScene.carMount.remove(this.vehicleRig.root);
      this.driveScene.add(this.vehicleRig.root);
      this.vehicleRig.root.position.copy(this.physics.worldPos);
      this.vehicleRig.root.quaternion.copy(this.physics.worldQuat);
    }

    this.renderPass.scene = this.driveScene;
    this.cameraRig.snapTo(this.camera, this.physics, this.vehicleRig);
    this.lastFrameTime = performance.now();
  }

  private togglePause(): void {
    if (this.mode === 'driving' || this.mode === 'countdown') {
      this.mode = 'paused';
      this.saveDriveProgress();
      this.touchControls.setDrivingVisible(false);
      this.pauseMenu.show(this.saveManager.get(), this.playMode === 'freeroam', this.touchControls.state.tiltEnabled);
    } else if (this.mode === 'paused') {
      this.resumeDriving();
    }
  }

  private resumeDriving(): void {
    this.mode = this.countdownTimer > 0 ? 'countdown' : 'driving';
    this.pauseMenu.hide();
    this.touchControls.setDrivingVisible(true);
    this.lastFrameTime = performance.now();
  }

  private repairCar(): void {
    if (this.vehicleRig) {
      this.vehicleLoader.repairVehicle(this.vehicleRig);
    }
    this.physics.wrecked = false;
  }

  private handleWrecked(cause: string): void {
    if (this.mode === 'wrecked' || this.mode === 'finished') return;
    this.physics.wrecked = true;
    this.mode = 'wrecked';
    this.touchControls.setDrivingVisible(false);
    this.saveDriveProgress();
    this.audio.playCollision(1.0);
    this.cameraRig.addShake(1.0);
    this.collisionFlash = 0.85;
    this.pauseMenu.showWrecked(
      this.physics.distanceM / 1000,
      this.physics.peakSpeedKmh,
      this.physics.bestJumpDistanceM,
      cause
    );
  }

  private handleRaceFinish(): void {
    if (this.mode === 'finished' || this.mode === 'wrecked') return;
    this.mode = 'finished';
    this.touchControls.setDrivingVisible(false);

    const lv = getLevelConfig(this.currentLevel);
    const rank = this.rivals.getPlayerPosition(this.physics.s);
    const dmgPct = Math.round((this.vehicleRig?.damage.total ?? 0) * 100);
    const stars = rank.position === 1 ? 3 : rank.position <= 3 ? 2 : 1;

    const baseReward = Math.round(lv.rewardCredits * 0.55);
    const positionBonus = rank.position === 1 ? lv.rewardCredits : rank.position === 2 ? Math.round(lv.rewardCredits * 0.5) : rank.position === 3 ? Math.round(lv.rewardCredits * 0.25) : 0;
    const jumpBonus = Math.round(Math.min(1000, this.physics.bestJumpDistanceM * 8));
    const cleanBonus = dmgPct < 20 ? Math.round(lv.rewardCredits * 0.25) : 0;
    const totalReward = baseReward + positionBonus + jumpBonus + cleanBonus;

    const { unlockedNext, newRecord } = this.saveManager.recordRaceFinish(
      this.currentLevel,
      rank.position,
      this.elapsedDriveSec,
      stars,
      totalReward,
      this.physics.bestJumpDistanceM
    );

    this.pauseMenu.showRaceFinish({
      level: this.currentLevel,
      levelName: lv.name,
      position: rank.position,
      totalRacers: rank.total,
      timeSeconds: this.elapsedDriveSec,
      peakSpeedKmh: this.physics.peakSpeedKmh,
      bestJumpM: this.physics.bestJumpDistanceM,
      damagePct: dmgPct,
      stars,
      baseReward,
      positionBonus,
      jumpBonus,
      cleanBonus,
      totalReward,
      unlockedNextLevel: unlockedNext,
      newRecord,
    });
  }

  private async installApp(): Promise<void> {
    if (this.deferredInstallPrompt) {
      await this.deferredInstallPrompt.prompt();
      await this.deferredInstallPrompt.userChoice;
      this.deferredInstallPrompt = null;
      return;
    }
    window.alert('To install: open browser menu → "Add to Home Screen" / "Install app".');
  }

  private saveDriveProgress(): void {
    if (!this.physics) return;
    const totalKm = this.physics.distanceM / 1000;
    const deltaKm = Math.max(0, totalKm - this.lastSavedDistanceKm);
    this.lastSavedDistanceKm = totalKm;
    this.saveManager.recordDriveStats(
      this.currentHighwayId,
      deltaKm,
      this.physics.peakSpeedKmh,
      this.nearMissStreak,
      this.physics.bestJumpDistanceM
    );
  }

  /**
   * 100% Pure Driver Input Sampling — NO autopilot, NO auto-throttle, NO auto-steering!
   */
  private sampleInput(): void {
    const t = this.touchControls.state;
    const down = this.keys.has('KeyS') || this.keys.has('ArrowDown') || t.brake;
    const up = this.keys.has('KeyW') || this.keys.has('ArrowUp') || t.gas;
    const left = this.keys.has('KeyA') || this.keys.has('ArrowLeft') || t.left;
    const right = this.keys.has('KeyD') || this.keys.has('ArrowRight') || t.right;
    const buttonSteer = (right ? 1 : 0) - (left ? 1 : 0);

    const rawSteer = buttonSteer !== 0 ? buttonSteer : t.tiltEnabled ? t.tiltSteer : 0;

    this.input.throttle = up ? 1 : 0;
    this.input.brake = down ? 1 : 0;
    this.input.steer = THREE.MathUtils.clamp(rawSteer, -1, 1);
    this.input.handbrake = this.keys.has('Space') || t.drift;
    this.input.nitro = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight') || t.nitro;
    this.input.shiftUpPressed = this.shiftUpQueue;
    this.input.shiftDownPressed = this.shiftDownQueue;
    this.shiftUpQueue = false;
    this.shiftDownQueue = false;
  }

  private loop = (now: number): void => {
    this.rafId = requestAnimationFrame(this.loop);

    const rawDt = Math.min(0.05, Math.max(0.0001, (now - this.lastFrameTime) / 1000));
    this.lastFrameTime = now;
    this.totalTimeSec += rawDt;

    this.fpsFrames++;
    this.fpsClock += rawDt;
    if (this.fpsClock >= 0.45) {
      this.currentFps = Math.round(this.fpsFrames / this.fpsClock);
      this.fpsFrames = 0;
      this.fpsClock = 0;
    }

    if (this.mode === 'garage') {
      this.garageScene.update(rawDt);
      this.audio.update(0, 0, 8000, 0, false, false, false, 999, false);
      this.renderActiveFrame();
      return;
    }

    if (this.mode === 'paused' || this.mode === 'finished' || this.mode === 'wrecked') {
      // Keep gentle smoke billowing if wrecked!
      if (this.mode === 'wrecked' && this.vehicleRig && Math.random() < 0.6) {
        this.tmpVecA.set(0, 0.72, -this.currentCarSpec.dimensions.length * 0.35)
          .applyQuaternion(this.physics.worldQuat)
          .add(this.physics.worldPos);
        this.particles.emitSmoke(this.tmpVecA, 1.3);
        this.particles.update(rawDt);
      }
      this.audio.update(0, 0, 8000, 0, false, false, false, 999, false);
      this.renderActiveFrame();
      return;
    }

    // Race Countdown (3 - 2 - 1 - GO!)
    if (this.mode === 'countdown') {
      this.countdownTimer -= rawDt;
      if (this.countdownTimer > 1.7) this.countdownVal = 3;
      else if (this.countdownTimer > 0.85) this.countdownVal = 2;
      else if (this.countdownTimer > 0) this.countdownVal = 1;
      else {
        this.countdownVal = 0;
        this.goBannerTimer = 0.85;
        this.mode = 'driving';
      }
    } else if (this.goBannerTimer > 0) {
      this.goBannerTimer -= rawDt;
      this.countdownVal = this.goBannerTimer > 0 ? 0 : -1;
    } else {
      this.countdownVal = -1;
    }

    if (this.mode === 'driving') {
      this.elapsedDriveSec += rawDt;
    }

    this.saveTimer += rawDt;
    if (this.saveTimer >= 5.0) {
      this.saveTimer = 0;
      this.saveDriveProgress();
    }

    this.sampleInput();

    const wCfg = WEATHER_CONFIGS[this.currentWeather];
    const qCfg = QUALITY_PRESETS[this.currentQuality];
    const locked = this.mode === 'countdown';

    // Fixed-timestep physics substeps (1/120s)
    this.accumulator += rawDt;
    let steps = 0;
    while (this.accumulator >= FIXED_DT && steps < 6) {
      this.physics.step(FIXED_DT, this.input, this.streamer.spline, wCfg.gripMultiplier, locked);
      if (this.physics.shiftPopEvent) this.audio.playShiftPop();

      // Handle heavy landing from speed breaker / jump ramp!
      if (this.physics.justLandedIntensity > 0) {
        const intensity = this.physics.justLandedIntensity;
        const jumpM = this.physics.justLandedDistanceM;
        this.cameraRig.addShake(intensity * 0.55);
        this.audio.playCollision(intensity * 0.5);
        if (jumpM >= 8) {
          this.lastJumpToastM = jumpM;
          this.jumpToastTimer = 2.0;
        }
        if (intensity > 0.55) {
          this.particles.emitSparks(this.physics.worldPos, new THREE.Vector3(0, 1, 0), Math.round(intensity * 14));
          if (this.vehicleRig && intensity > 0.85) {
            this.vehicleLoader.applyImpactDamage(this.vehicleRig, 'front', (intensity - 0.75) * 0.35);
          }
        }
      }

      if (!locked) {
        this.collision.resolve(
          this.physics,
          this.streamer.spline,
          this.traffic,
          this.playMode === 'race' ? this.rivals : null,
          (ev) => {
            this.particles.emitSparks(ev.worldPos, ev.normal, Math.round(10 + ev.intensity * 18));
            this.cameraRig.addShake(ev.intensity * 0.75);
            this.collisionFlash = Math.min(0.9, 0.28 + ev.intensity * 0.62);
            this.audio.playCollision(ev.intensity);
            this.nearMissStreak = 0;

            if (this.vehicleRig && ev.intensity > 0.14) {
              this.vehicleLoader.applyImpactDamage(this.vehicleRig, ev.zone, ev.intensity);
              if (this.vehicleRig.damage.total >= 1.0) {
                const cause = ev.type === 'traffic' ? 'Severe traffic collision' : ev.type === 'rival' ? 'High-speed racing crash' : 'Catastrophic barrier impact';
                this.handleWrecked(cause);
                return;
              }
            }
          },
          (bonus) => {
            this.nearMissCount++;
            this.nearMissStreak++;
            this.lastNearMissBonus = bonus * Math.min(5, this.nearMissStreak);
            this.nearMissTimer = 1.9;
            this.nearMissDecayTimer = 6.5;
          }
        );
      }

      this.accumulator -= FIXED_DT;
      steps++;
    }

    // Check Finish Line in Race Mode!
    if (this.playMode === 'race' && this.mode === 'driving' && this.physics.s >= this.raceFinishS) {
      this.handleRaceFinish();
    }

    this.nearMissTimer = Math.max(0, this.nearMissTimer - rawDt);
    this.nearMissDecayTimer = Math.max(0, this.nearMissDecayTimer - rawDt);
    if (this.nearMissDecayTimer <= 0) this.nearMissStreak = 0;
    this.jumpToastTimer = Math.max(0, this.jumpToastTimer - rawDt);
    this.collisionFlash = Math.max(0, this.collisionFlash - rawDt * 2.8);

    this.streamer.update(
      this.physics.s,
      this.physics.worldPos,
      qCfg.viewChunksAhead,
      qCfg.viewChunksBehind
    );

    this.traffic.update(rawDt, this.physics.s, this.streamer.spline, wCfg.isNight);

    if (this.playMode === 'race') {
      this.rivals.update(
        rawDt,
        this.physics.s,
        this.raceFinishS,
        this.elapsedDriveSec,
        this.streamer.spline,
        this.traffic.pool,
        this.mode === 'driving'
      );
    }

    this.syncVehicleVisuals(rawDt, wCfg.isNight, wCfg.isWet);

    this.envLoader.getSkyMesh().position.copy(this.physics.worldPos);
    const elev = THREE.MathUtils.degToRad(wCfg.sunElevation);
    const azim = THREE.MathUtils.degToRad(wCfg.sunAzimuth);
    this.sunLight.position.set(
      this.physics.worldPos.x + Math.cos(elev) * Math.sin(azim) * 70,
      this.physics.worldPos.y + Math.sin(elev) * 70,
      this.physics.worldPos.z - Math.cos(elev) * Math.cos(azim) * 70
    );
    this.sunLight.target.position.copy(this.physics.worldPos);

    const inTunnel = this.physics.currentFrame.inTunnel;
    this.tunnelAmbientBoost = THREE.MathUtils.lerp(this.tunnelAmbientBoost, inTunnel ? 1.0 : 0.0, Math.min(1, rawDt * 3.5));
    this.renderer.toneMappingExposure = wCfg.exposure + this.tunnelAmbientBoost * 0.24;
    this.ambientLight.intensity = wCfg.ambientIntensity + this.tunnelAmbientBoost * 0.45;

    this.particles.update(rawDt);
    this.weatherEffects.updateRain(rawDt, this.physics.worldPos, this.physics.speedForward, inTunnel);
    this.weatherEffects.updateSpeedLines(this.physics.getSpeedKmh(), this.physics.nitroActive, this.totalTimeSec);

    this.cameraRig.update(rawDt, this.camera, this.physics, this.vehicleRig);

    const closestTrafficDist = this.traffic.getClosestPassingDistance(this.physics);
    this.audio.update(
      this.physics.getSpeedKmh(),
      this.physics.rpm,
      this.physics.spec.maxRpm,
      this.physics.throttle,
      this.physics.drifting,
      this.physics.nitroActive,
      inTunnel,
      closestTrafficDist,
      true
    );

    const hwCfg = HIGHWAYS[this.currentHighwayId];
    const lvCfg = getLevelConfig(this.currentLevel);
    const rank = this.playMode === 'race' ? this.rivals.getPlayerPosition(this.physics.s) : { position: 1, total: 1 };
    const dmgPct = Math.round((this.vehicleRig?.damage.total ?? 0) * 100);

    const snap: TelemetrySnapshot = {
      speedKmh: this.physics.getSpeedKmh(),
      rpm: this.physics.rpm,
      redlineRpm: this.physics.spec.redlineRpm,
      maxRpm: this.physics.spec.maxRpm,
      gear: this.physics.gear,
      throttle: this.physics.throttle,
      brake: this.physics.brake,
      steerAngle: this.physics.visualSteerAngle,
      nitro: this.physics.nitro,
      nitroActive: this.physics.nitroActive,
      drifting: this.physics.drifting,
      slipAngle: this.physics.slipAngle,
      airborne: this.physics.airborne,
      airHeightM: this.physics.heightAboveRoad,
      lastJumpM: this.lastJumpToastM,
      jumpToastTimer: this.jumpToastTimer,
      inTunnel,
      headlightsOn: this.headlightsOn,
      distanceKm: Math.max(0, (this.physics.s - START_S) / 1000),
      elapsedSeconds: this.elapsedDriveSec,
      peakSpeedKmh: this.physics.peakSpeedKmh,
      nearMissCount: this.nearMissCount,
      nearMissStreak: this.nearMissStreak,
      nearMissTimer: this.nearMissTimer,
      lastNearMissBonus: this.lastNearMissBonus,
      manualMode: this.physics.manualMode,
      fps: this.currentFps,
      damagePct: dmgPct,
      healthPct: Math.max(0, 100 - dmgPct),
      collisionFlash: this.collisionFlash,
      cameraMode: this.cameraRig.mode,
      highwayName: hwCfg.shortName,
      highwayRegion: hwCfg.regionLabel,
      carName: this.currentCarSpec.name,
      playMode: this.playMode,
      levelNumber: this.currentLevel,
      levelName: lvCfg.name,
      raceDistanceKm: lvCfg.distanceKm,
      racePosition: rank.position,
      totalRacers: rank.total,
      countdownVal: this.countdownVal,
      credits: this.saveManager.get().credits,
      weatherLabel: wCfg.label,
    };
    this.hud.update(snap);

    if (this.vehicleRig && this.vehicleRig.damage.total > 0.42 && Math.random() < 0.38) {
      this.tmpVecA.set(0, 0.72, -this.currentCarSpec.dimensions.length * 0.38)
        .applyQuaternion(this.physics.worldQuat)
        .add(this.physics.worldPos);
      this.particles.emitSmoke(this.tmpVecA, this.vehicleRig.damage.total > 0.72 ? 1.15 : 0.75);
    }

    this.renderActiveFrame();
  };

  private syncVehicleVisuals(dt: number, isNight: boolean, isWet: boolean): void {
    const rig = this.vehicleRig;
    const p = this.physics;
    rig.root.position.copy(p.worldPos);
    rig.root.quaternion.copy(p.worldQuat);
    rig.bodyGroup.quaternion.copy(p.getBodyLocalQuat());

    rig.wheelPivots.fl.rotation.y = p.visualSteerAngle;
    rig.wheelPivots.fr.rotation.y = p.visualSteerAngle;
    rig.wheelSpinners.fl.rotation.x = -p.wheelSpinAngle;
    rig.wheelSpinners.fr.rotation.x = -p.wheelSpinAngle;
    rig.wheelSpinners.rl.rotation.x = -p.wheelSpinAngle;
    rig.wheelSpinners.rr.rotation.x = -p.wheelSpinAngle;

    rig.steeringWheel.rotation.z = p.visualSteerAngle * 2.4;
    const hideCabin = this.cameraRig.mode === 'cockpit';
    for (const m of rig.exteriorCabinMeshes) m.visible = !hideCabin;

    for (const m of rig.brakeDiscMaterials) m.emissiveIntensity = p.brakeTemp * 1.65;

    this.vehicleLoader.setLightsState(rig, this.headlightsOn, p.brake > 0.1 || this.input.handbrake, isNight || p.currentFrame.inTunnel);

    for (const flame of rig.nitroFlames) {
      flame.visible = p.nitroActive;
      if (p.nitroActive) {
        const flicker = 0.78 + Math.random() * 0.45;
        flame.scale.set(0.95, 0.95, flicker);
        (flame.material as THREE.MeshBasicMaterial).opacity = 0.72;
        flame.getWorldPosition(this.tmpVecA);
        this.particles.emitNitroFlame(this.tmpVecA, p.spec.isElectric);
      }
    }

    const rearHalfTrack = p.spec.trackWidth * 0.5 + 0.08;
    const rearZ = p.spec.wheelbase * 0.5;
    this.tmpVecA.set(-rearHalfTrack, 0.06, rearZ).applyQuaternion(p.worldQuat).add(p.worldPos);
    this.tmpVecB.set(rearHalfTrack, 0.06, rearZ).applyQuaternion(p.worldQuat).add(p.worldPos);
    this.tmpVecC.set(1, 0, 0).applyQuaternion(p.worldQuat);

    const skidActive = !p.airborne && (p.drifting || (p.brake > 0.75 && p.getSpeedKmh() > 80));
    this.skidMarks.emit(this.tmpVecA, this.tmpVecB, this.tmpVecC, skidActive);
    if (skidActive && !isWet) {
      this.particles.emitSmoke(this.tmpVecA, 1.0);
      this.particles.emitSmoke(this.tmpVecB, 1.0);
    }
    if (!p.airborne && isWet && p.getSpeedKmh() > 65 && !p.currentFrame.inTunnel) {
      this.particles.emitSpray(this.tmpVecA, 1);
      this.particles.emitSpray(this.tmpVecB, 1);
    }

    this.dashUpdateTimer += dt;
    if (this.dashUpdateTimer >= 0.065) {
      this.dashUpdateTimer = 0;
      this.vehicleLoader.updateDashDisplay(rig, p.getSpeedKmh(), p.gear, p.rpm / Math.max(1000, p.spec.maxRpm));
    }
  }

  private renderActiveFrame(): void {
    const qCfg = QUALITY_PRESETS[this.currentQuality];
    if (qCfg.bloom) this.composer.render();
    else this.renderer.render(this.renderPass.scene, this.camera);
  }

  private bindEvents(): void {
    window.addEventListener('resize', () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
      this.composer.setSize(w, h);
      this.bloomPass.setSize(w, h);
      this.weatherEffects.resizeSpeedCanvas();
    });

    window.addEventListener('keydown', (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        e.preventDefault();
      }
      this.keys.add(e.code);

      if (e.repeat) return;
      if (e.code === 'KeyC' && (this.mode === 'driving' || this.mode === 'countdown')) this.cameraRig.cycleMode();
      else if (e.code === 'KeyL' && this.mode === 'driving') this.headlightsOn = !this.headlightsOn;
      else if (e.code === 'KeyR' && (this.mode === 'driving' || this.mode === 'wrecked')) this.startSession(this.playMode);
      else if (e.code === 'KeyE' && this.mode === 'driving') this.shiftUpQueue = true;
      else if (e.code === 'KeyQ' && this.mode === 'driving') this.shiftDownQueue = true;
      else if ((e.code === 'Escape' || e.code === 'KeyP') && (this.mode === 'driving' || this.mode === 'countdown' || this.mode === 'paused')) {
        this.togglePause();
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });

    window.addEventListener('beforeunload', () => {
      this.saveDriveProgress();
    });

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      this.deferredInstallPrompt = e as Event & {
        prompt: () => Promise<void>;
        userChoice: Promise<{ outcome: string }>;
      };
    });
  }

  public dispose(): void {
    cancelAnimationFrame(this.rafId);
    this.saveDriveProgress();
    this.streamer.dispose();
    this.traffic.dispose();
    this.rivals.dispose();
    this.vehicleLoader.disposeRig(this.vehicleRig);
    this.envLoader.dispose();
    this.textures.dispose();
    this.particles.dispose();
    this.skidMarks.dispose();
    this.weatherEffects.dispose();
    this.garageScene.dispose();
    this.audio.dispose();
    this.renderer.dispose();
  }
}
