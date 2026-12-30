import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import carsJson from '../config/cars.json';
import { ACHIEVEMENTS } from '../config/achievements';
import { HIGHWAYS } from '../config/highways';
import { tr } from '../config/i18n';
import { getLevelConfig } from '../config/levels';
import { QUALITY_PRESETS } from '../config/quality';
import { WEATHER_CONFIGS, WEATHER_LIST } from '../config/weather';
import type {
  CarId,
  CarSpec,
  CarUpgrades,
  CityMapId,
  GameMode,
  GarageBackdrop,
  HighwayId,
  InputState,
  MissionProgressResult,
  PaintSelection,
  PlayMode,
  QualityPreset,
  SteeringMode,
  TelemetrySnapshot,
  TrafficDensity,
  WeatherMode,
} from '../types';
import { EnvironmentLoader } from '../assets/EnvironmentLoader';
import { ProceduralTextures } from '../assets/ProceduralTextures';
import { VehicleLoader, type VehicleRig } from '../assets/VehicleLoader';
import { AudioEngine } from '../audio/AudioEngine';
import { CameraRig } from '../camera/CameraRig';
import { CityPhysics } from '../city/CityPhysics';
import { CityTextures } from '../city/CityTextures';
import { CityTraffic } from '../city/CityTraffic';
import { CityWorld } from '../city/CityWorld';
import { ParticleSystem } from '../effects/ParticleSystem';
import { CinematicFXShader } from '../effects/PostFXShader';
import { SkidMarks } from '../effects/SkidMarks';
import { WeatherEffects } from '../effects/WeatherEffects';
import { GarageScene } from '../garage/GarageScene';
import { CollisionSystem } from '../physics/CollisionSystem';
import { VehiclePhysics } from '../physics/VehiclePhysics';
import { SaveManager } from '../storage/SaveManager';
import { loadBestGhost, sampleGhostAt, saveBestGhost, type GhostSample } from '../storage/GhostStore';
import { GarageUI } from '../ui/GarageUI';
import { HUD } from '../ui/HUD';
import { PauseMenu } from '../ui/PauseMenu';
import { TouchControls } from '../ui/TouchControls';
import { HighwayStreamer } from '../world/HighwayStreamer';
import { RivalManager } from '../world/RivalManager';
import { CHUNK_LENGTH, createEmptyRoadFrame } from '../world/SplineRoad';
import { TrackPickups } from '../world/TrackPickups';
import { TrafficManager } from '../world/TrafficManager';

const CARS = carsJson as unknown as CarSpec[];
const FIXED_DT = 1 / 120;
const START_S = 24;
const PLAYER_CAR_SCALE = 1.25; // +25% bigger player cars so RJ25 & other plates read sharply while driving!

const TRAFFIC_BASE_COUNTS: Record<TrafficDensity, number> = {
  empty: 0,
  light: 6,
  medium: 9,
  heavy: 14,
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
  private fxPass: ShaderPass;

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
  private pickups = new TrackPickups();

  private streamer!: HighwayStreamer;
  private traffic!: TrafficManager;
  private rivals!: RivalManager;
  private physics!: VehiclePhysics;
  private vehicleRig!: VehicleRig;

  private cityTextures: CityTextures | null = null;
  private cityWorld: CityWorld | null = null;
  private cityTraffic: CityTraffic | null = null;
  private cityPhysics!: CityPhysics;
  private cityNearMissCooldown = 0;
  private cityCamPos = new THREE.Vector3();
  private cityCamLook = new THREE.Vector3();

  private hud: HUD;
  private garageUI: GarageUI;
  private pauseMenu: PauseMenu;
  private touchControls: TouchControls;

  private mode: GameMode = 'garage';
  private playMode: PlayMode = 'race';
  private currentLevel = 1;
  private raceFinishS = 1800;
  private timeRemainingSec = 45;
  private knockoutTimerSec = 15;
  private countdownTimer = 0;
  private lastCountdownBeep = 4;
  private countdownVal = -1;
  private goBannerTimer = 0;
  private perfectStartChecked = false;
  private prevRank = 4;
  private lastSpeedCamChunk = -1;
  private whiteFlash = 0;
  private hitStopTimer = 0;
  private headlightsOn = true;
  private hudLookBack = false;
  private canvasEl!: HTMLCanvasElement;
  private orbitPointerId: number | null = null;
  private orbitLastX = 0;
  private orbitLastY = 0;
  private lastCanvasTapMs = 0;

  private currentCarSpec: CarSpec;
  private currentHighwayId: HighwayId;
  private currentWeather: WeatherMode;
  private currentTrafficDensity: TrafficDensity;
  private currentQuality: QualityPreset;

  // Event & alert state
  private alertText = '';
  private alertKind: TelemetrySnapshot['alertKind'] = 'info';
  private alertTimer = 0;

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
    horn: false,
    lookBack: false,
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
  private nearMissEarnedCr = 0;
  private lastNearMissBonus = 0;
  private takedowns = 0;
  private coinsCollected = 0;
  private jumpToastTimer = 0;
  private lastJumpToastM = 0;
  private collisionFlash = 0;
  private rearCrashCooldown = 0;
  private fpsFrames = 0;
  private fpsClock = 0;
  private currentFps = 60;
  private lowFpsSec = 0;
  private wingAirbrakeAngle = 0;
  private heatLevel = 0;
  private heatCooldownSec = 0;
  private ghostSamples: GhostSample[] = [];
  private ghostBest: GhostSample[] = [];
  private ghostSampleClock = 0;
  private ghostFrame = createEmptyRoadFrame();
  private ghostMesh: THREE.Mesh;
  private dashUpdateTimer = 0;

  private tmpVecA = new THREE.Vector3();
  private tmpVecB = new THREE.Vector3();
  private tmpVecC = new THREE.Vector3();

  private loadingOverlay: HTMLElement;
  private loadingFill: HTMLElement;
  private deferredInstallPrompt: (Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> }) | null = null;

  constructor() {
    const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
    this.canvasEl = canvas;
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

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.setSize(window.innerWidth, window.innerHeight);

    this.camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.25, 1300);

    // Cinematic Post-Processing Pipeline: Render -> Bloom -> Color Grade / Vignette / Chromatic Aberration!
    this.composer = new EffectComposer(this.renderer);
    this.renderPass = new RenderPass(this.driveScene, this.camera);
    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(Math.max(1, Math.floor(window.innerWidth / 2)), Math.max(1, Math.floor(window.innerHeight / 2))),
      0.36,
      0.42,
      0.86
    );
    this.fxPass = new ShaderPass(CinematicFXShader);
    this.composer.addPass(this.renderPass);
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(this.fxPass);

    const initShadowSize = QUALITY_PRESETS[this.currentQuality].shadowMapSize;
    this.sunLight = new THREE.DirectionalLight('#fff2dd', 1.8);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(initShadowSize, initShadowSize);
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

    // Translucent holographic cyan ghost car silhouette (personal best replay)
    this.ghostMesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.92, 1.05, 4.45),
      new THREE.MeshBasicMaterial({
        color: '#22d3ee',
        transparent: true,
        opacity: 0.24,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    this.ghostMesh.visible = false;
    this.driveScene.add(this.ghostMesh);

    this.textures = new ProceduralTextures(this.renderer.capabilities.getMaxAnisotropy());
    this.envLoader = new EnvironmentLoader(this.renderer);
    this.driveScene.add(this.envLoader.getSkyMesh());

    this.particles = new ParticleSystem(680);
    this.driveScene.add(this.particles.points);
    this.skidMarks = new SkidMarks();
    this.driveScene.add(this.skidMarks.mesh);
    this.driveScene.add(this.pickups.root);

    this.weatherEffects = new WeatherEffects(speedCanvas, 1500);
    this.driveScene.add(this.weatherEffects.rainLines);
    this.driveScene.add(this.weatherEffects.snowPoints);

    this.garageScene = new GarageScene(this.camera, canvas);
    this.garageScene.setBackdrop(save.garageBackdrop);

    this.audio.setVolume(save.volume, save.muted);
    this.audio.setMusicEnabled(save.musicEnabled);
    this.audio.setProfile(this.currentCarSpec.audioProfile);

    this.hud = new HUD(document.getElementById('hud-root')!, {
      onCycleCamera: () => {
        this.cameraRig.cycleMode();
        this.hud.setOrbitActive(false);
      },
      onLookBackDown: () => { this.hudLookBack = true; },
      onLookBackUp: () => { this.hudLookBack = false; },
      onHorn: () => this.honkHorn(),
      onToggleMusic: () => this.toggleMusic(),
      onToggleLang: () => this.toggleLanguage(),
      onCycleWeather: () => this.cycleWeather(),
      onCycleTraffic: () => this.cycleTraffic(),
      onToggleMute: () => this.toggleMute(),
      onToggleTransmission: () => this.toggleTransmission(),
      onGarage: () => this.enterGarage('cars'),
      onPause: () => this.togglePause(),
      onUTurn: () => this.triggerUTurn(),
      onResetOrbit: () => {
        this.cameraRig.resetOrbit();
        this.hud.setOrbitActive(false);
      },
    });

    this.garageUI = new GarageUI(document.getElementById('garage-root')!, CARS, save, {
      onSelectCar: (id) => void this.selectCar(id),
      onBuyCar: (id, price) => this.buyCar(id, price),
      onBuyUpgrade: (id, stat) => this.buyUpgrade(id, stat),
      onSelectHighway: (id) => this.selectHighway(id),
      onSelectWeather: (w) => this.applyWeather(w),
      onSelectTraffic: (t) => this.applyTrafficDensity(t),
      onSelectLevel: (lv) => this.selectLevel(lv),
      onPaintChange: (paint) => this.applyPaint(paint),
      onBackdropChange: (b) => this.setGarageBackdrop(b),
      onRevEngine: () => {
        this.audio.unlock();
        this.audio.playGarageRev();
      },
      onToggleLang: () => this.toggleLanguage(),
      onInstallApp: () => void this.installApp(),
      onStartPlay: (pm) => this.startSession(pm),
      onStartKashmir: () => {
        this.currentHighwayId = 'kashmir_valley';
        this.currentWeather = 'snow';
        this.saveManager.update({ selectedHighway: 'kashmir_valley', weather: 'snow' });
        this.startSession('freeroam');
      },
      onStartJungle: () => {
        this.currentHighwayId = 'jungle_trail';
        this.currentWeather = 'day';
        this.saveManager.update({ selectedHighway: 'jungle_trail', weather: 'day' });
        this.startSession('freeroam');
      },
      onSteeringMode: (m) => void this.setSteeringMode(m),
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
      onToggleTilt: async () => {
        const on = await this.touchControls.toggleTilt();
        this.saveManager.update({ steeringMode: on ? 'tilt' : 'buttons' });
        return on;
      },
      onSteeringMode: (m) => this.setSteeringMode(m),
      onRecenterTilt: () => this.touchControls.recenterTilt(),
      onToggleMusic: () => this.toggleMusic(),
      onToggleHaptics: () => {
        const next = !this.saveManager.get().hapticsEnabled;
        this.saveManager.update({ hapticsEnabled: next });
      },
      onToggleSimMode: () => {
        const next = !this.saveManager.get().simMode;
        this.saveManager.update({ simMode: next });
        this.physics.simMode = next;
      },
      onSensitivity: (v) => {
        this.saveManager.update({ steerSensitivity: v });
        this.physics.steerSensitivity = v;
        if (this.cityPhysics) this.cityPhysics.steerSensitivity = v;
      },
      onToggleLang: () => this.toggleLanguage(),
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

    this.touchControls = new TouchControls(document.getElementById('touch-root')!, (mode) => {
      this.saveManager.update({ steeringMode: mode });
    });
    this.bindEvents();
  }

  public async init(): Promise<void> {
    this.setLoadingProgress(30);
    const save = this.saveManager.get();
    this.physics = new VehiclePhysics(this.currentCarSpec);
    this.physics.manualMode = save.manualTransmission;
    this.physics.steerSensitivity = save.steerSensitivity;
    this.physics.setUpgrades(this.saveManager.getCarUpgrades(this.currentCarSpec.id));
    this.cityPhysics = new CityPhysics(this.currentCarSpec);
    this.cityPhysics.steerSensitivity = save.steerSensitivity;
    this.syncCityUpgrades();
    void this.touchControls.setSteeringMode(save.steeringMode);

    this.buildHighwayWorld(this.currentHighwayId, 1.0);
    this.setLoadingProgress(65);
    await this.loadCurrentCar();
    this.setLoadingProgress(88);

    this.applyQuality(this.currentQuality);
    this.applyWeather(this.currentWeather);
    this.syncHUDLabels();

    this.enterGarage();
    this.setLoadingProgress(100);
    setTimeout(() => this.loadingOverlay.classList.add('hidden'), 260);

    (window as unknown as { __SHUTO_DEBUG__: unknown }).__SHUTO_DEBUG__ = {
      getMode: () => this.mode,
      getPlayMode: () => this.playMode,
      getCar: () => this.currentCarSpec.id,
      getCredits: () => this.saveManager.get().credits,
      getFPS: () => this.currentFps,
      startRace: (lv = 1) => { this.currentLevel = lv; this.startSession('race'); },
      startTimeAttack: () => this.startSession('time_attack'),
      startKnockout: () => this.startSession('knockout'),
      startTokyoCity: () => this.startSession('tokyo_city'),
      startJaipurCity: () => this.startSession('jaipur_city'),
      setSteeringMode: (m: SteeringMode) => void this.setSteeringMode(m),
      startFreeRoam: (hw: HighwayId, w?: WeatherMode) => {
        this.currentHighwayId = hw;
        if (w) this.currentWeather = w;
        this.startSession('freeroam');
      },
      enterGarage: () => this.enterGarage(),
      finishNow: () => {
        if (this.playMode !== 'freeroam' && !this.isCityMode()) {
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

  private buzz(ms: number | number[]): void {
    if (!this.saveManager.get().hapticsEnabled || !navigator.vibrate) return;
    try { navigator.vibrate(ms); } catch { /* ignore */ }
  }

  private showAlert(text: string, kind: TelemetrySnapshot['alertKind'] = 'info', dur = 1.6): void {
    this.alertText = text;
    this.alertKind = kind;
    this.alertTimer = dur;
  }

  private isCityMode(): boolean {
    return this.playMode === 'tokyo_city' || this.playMode === 'jaipur_city';
  }

  private async setSteeringMode(mode: SteeringMode): Promise<SteeringMode> {
    this.saveManager.update({ steeringMode: mode });
    return this.touchControls.setSteeringMode(mode);
  }

  private syncCityUpgrades(): void {
    if (!this.cityPhysics) return;
    const u = this.saveManager.getCarUpgrades(this.currentCarSpec.id);
    this.cityPhysics.engineMult = 1 + (u.engine - 1) * 0.05;
    this.cityPhysics.nitroCapMult = 1 + (u.nitro - 1) * 0.14;
    this.cityPhysics.gripMult = 1 + (u.grip - 1) * 0.07;
  }

  private disposeCityWorld(): void {
    if (this.cityWorld) {
      this.driveScene.remove(this.cityWorld.root);
      this.cityWorld.dispose();
      this.cityWorld = null;
    }
    if (this.cityTraffic) {
      this.driveScene.remove(this.cityTraffic.root);
      this.cityTraffic.dispose();
      this.cityTraffic = null;
    }
  }

  private setHighwayVisible(visible: boolean): void {
    if (this.streamer) this.streamer.root.visible = visible;
    if (this.traffic) this.traffic.root.visible = visible;
    if (this.rivals) this.rivals.root.visible = visible;
    this.pickups.root.visible = visible;
  }

  private buildCityWorld(cityId: CityMapId): void {
    this.disposeCityWorld();
    if (!this.cityTextures) {
      this.cityTextures = new CityTextures();
    }
    this.cityWorld = new CityWorld(cityId, this.cityTextures);
    this.driveScene.add(this.cityWorld.root);

    const densityCount =
      this.currentTrafficDensity === 'empty' ? 0 :
      this.currentTrafficDensity === 'light' ? 12 :
      this.currentTrafficDensity === 'medium' ? 20 : 28;
    this.cityTraffic = new CityTraffic(cityId, densityCount);
    this.driveScene.add(this.cityTraffic.root);

    this.cityPhysics.setSpec(this.currentCarSpec);
    this.syncCityUpgrades();
    // Spawn Tokyo facing up Shibuya Bazaar toward Tokyo Tower; Jaipur facing straight through Pink City Gate toward Hawa Mahal!
    if (cityId === 'jaipur_city') {
      this.cityPhysics.reset(-60, 148, 0);
    } else {
      this.cityPhysics.reset(-60, 132, 0);
    }
    this.cityPhysics.nitro = 1.0;
    this.skidMarks.clear();

    // Place chase camera immediately behind spawn
    const backX = Math.sin(this.cityPhysics.yaw) * 8.5;
    const backZ = Math.cos(this.cityPhysics.yaw) * 8.5;
    this.cityCamPos.set(this.cityPhysics.x + backX, 3.6, this.cityPhysics.z + backZ);
    this.cityCamLook.set(this.cityPhysics.x - backX * 1.4, 1.3, this.cityPhysics.z - backZ * 1.4);
  }

  private honkHorn(): void {
    this.audio.unlock();
    this.audio.playHorn();
    if (this.isCityMode() && this.cityTraffic) {
      if (this.cityTraffic.yieldToHorn(this.cityPhysics.x, this.cityPhysics.z) > 0) this.buzz(30);
      return;
    }
    const moved = this.traffic.yieldToHorn(this.physics.s, this.physics.lateral, this.streamer.spline);
    if (moved > 0) this.buzz(30);
  }

  private triggerUTurn(): void {
    if (this.mode !== 'driving') return;
    this.audio.unlock();
    this.buzz(35);
    this.cameraRig.resetOrbit();
    this.hud.setOrbitActive(false);
    if (this.isCityMode()) {
      this.cityPhysics.flipDirection();
      this.showAlert('⇄ U-TURN', 'cyan', 0.9);
      return;
    }
    this.physics.flipDirection();
    this.showAlert(this.physics.facingSign === -1 ? '⇄ REVERSE DIR' : '⇄ FORWARD DIR', 'cyan', 1.1);
  }

  private toggleMusic(): void {
    const next = !this.saveManager.get().musicEnabled;
    this.saveManager.update({ musicEnabled: next });
    this.audio.setMusicEnabled(next);
  }

  private toggleLanguage(): void {
    const next = this.saveManager.get().language === 'en' ? 'hi' : 'en';
    this.saveManager.update({ language: next });
  }

  private setGarageBackdrop(b: GarageBackdrop): void {
    this.saveManager.update({ garageBackdrop: b });
    this.garageScene.setBackdrop(b);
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
    this.pickups.clear();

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
    this.vehicleRig.root.scale.setScalar(PLAYER_CAR_SCALE);
    this.physics.setSpec(this.currentCarSpec);
    this.physics.setUpgrades(this.saveManager.getCarUpgrades(this.currentCarSpec.id));
    if (this.cityPhysics) {
      this.cityPhysics.setSpec(this.currentCarSpec);
      this.syncCityUpgrades();
    }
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
      this.audio.playCoin();
      this.garageUI.render(this.saveManager.get());
    }
    return ok;
  }

  private buyUpgrade(id: CarId, stat: keyof CarUpgrades): boolean {
    const ok = this.saveManager.buyUpgrade(id, stat);
    if (ok) {
      this.physics.setUpgrades(this.saveManager.getCarUpgrades(id));
      this.syncCityUpgrades();
      this.audio.playCoin();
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
    if (this.vehicleRig) this.vehicleLoader.applyPaint(this.vehicleRig, paint);
  }

  private applyWeather(mode: WeatherMode): void {
    this.currentWeather = mode;
    this.saveManager.update({ weather: mode });
    const wCfg = WEATHER_CONFIGS[mode];
    const hwCfg = HIGHWAYS[this.currentHighwayId];
    const qCfg = QUALITY_PRESETS[this.currentQuality];

    const fogScale = this.isCityMode() ? 0.55 : hwCfg.fogDensityScale;
    const isKashmir = hwCfg.biome === 'kashmir_snow';
    const isJungle = hwCfg.biome === 'jungle_dirt';
    const effFogColor =
      isKashmir && !wCfg.isNight
        ? '#ead9c2'
        : isJungle && !wCfg.isNight
          ? '#a9b38f'
          : wCfg.fogColor;
    this.driveScene.fog = new THREE.FogExp2(effFogColor, wCfg.fogDensity * fogScale);
    this.driveScene.background = new THREE.Color(effFogColor);
    this.sunLight.color.set(
      isKashmir && !wCfg.isNight
        ? '#ffe3b0'
        : isJungle && !wCfg.isNight
          ? '#ffebb8'
          : wCfg.sunColor
    );
    this.sunLight.intensity = isKashmir && !wCfg.isNight ? 2.85 : isJungle && !wCfg.isNight ? 2.95 : wCfg.sunIntensity;
    this.hemiLight.color.set(wCfg.hemiSky);
    this.hemiLight.groundColor.set(wCfg.hemiGround);
    this.hemiLight.intensity = wCfg.hemiIntensity;
    this.ambientLight.intensity = wCfg.ambientIntensity;
    this.renderer.toneMappingExposure = wCfg.exposure;

    this.bloomPass.strength = wCfg.bloomStrength;
    this.bloomPass.threshold = wCfg.bloomThreshold;
    this.bloomPass.radius = wCfg.bloomRadius;

    // Color tint grading per weather biome!
    const tint = wCfg.isHot ? [1.06, 1.01, 0.93] : wCfg.isSnow ? [0.95, 1.0, 1.07] : wCfg.isNight ? [0.95, 0.98, 1.05] : [1.02, 1.01, 0.99];
    this.fxPass.uniforms.uTint.value = tint;
    this.fxPass.uniforms.uSaturation.value = wCfg.isSnow ? 0.96 : wCfg.isHot ? 1.15 : 1.12;

    this.envLoader.applyWeather(this.driveScene, wCfg, qCfg.envMapSize, () => {
      if (this.mode === 'garage') {
        this.garageScene.scene.environment = this.driveScene.environment;
        this.garageScene.scene.environmentIntensity = Math.min(0.9, this.driveScene.environmentIntensity);
      }
    });
    if (this.mode === 'garage') this.garageScene.scene.environment = this.driveScene.environment;
    if (this.streamer) this.streamer.setWetness(wCfg.isWet, wCfg.isNight, wCfg.windowGlow);
    this.weatherEffects.setRain(wCfg.isWet, qCfg.rainCount);
    this.weatherEffects.setSnow(wCfg.isSnow, 680);
    this.syncHUDLabels();
  }

  private applyTrafficDensity(density: TrafficDensity): void {
    this.currentTrafficDensity = density;
    this.saveManager.update({ trafficDensity: density });
    const mult = QUALITY_PRESETS[this.currentQuality].trafficMultiplier;
    this.traffic.setDensityCount(Math.round(TRAFFIC_BASE_COUNTS[density] * mult));
    if (this.isCityMode() && this.cityWorld) {
      if (this.cityTraffic) {
        this.driveScene.remove(this.cityTraffic.root);
        this.cityTraffic.dispose();
      }
      const cnt = density === 'empty' ? 0 : density === 'light' ? 12 : density === 'medium' ? 20 : 28;
      this.cityTraffic = new CityTraffic(this.cityWorld.cityId, cnt);
      this.driveScene.add(this.cityTraffic.root);
    }
    this.syncHUDLabels();
  }

  private applyQuality(preset: QualityPreset): void {
    this.currentQuality = preset;
    this.saveManager.update({ quality: preset });
    const qCfg = QUALITY_PRESETS[preset];
    const wCfg = WEATHER_CONFIGS[this.currentWeather];
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, qCfg.dprMax));
    this.renderer.shadowMap.enabled = qCfg.shadows;
    if (this.sunLight.shadow.mapSize.x !== qCfg.shadowMapSize) {
      this.sunLight.shadow.mapSize.set(qCfg.shadowMapSize, qCfg.shadowMapSize);
      this.sunLight.shadow.map?.dispose();
      this.sunLight.shadow.map = null;
    }
    this.bloomPass.enabled = qCfg.bloom;
    this.weatherEffects.setRain(wCfg.isWet, qCfg.rainCount);
    this.weatherEffects.setSnow(wCfg.isSnow, qCfg.id === 'low' ? 320 : 680);
    this.applyTrafficDensity(this.currentTrafficDensity);
    this.syncHUDLabels();
  }

  private cycleWeather(): void {
    this.applyWeather(WEATHER_LIST[(WEATHER_LIST.indexOf(this.currentWeather) + 1) % WEATHER_LIST.length]);
  }
  private cycleTraffic(): void {
    this.applyTrafficDensity(TRAFFIC_ORDER[(TRAFFIC_ORDER.indexOf(this.currentTrafficDensity) + 1) % TRAFFIC_ORDER.length]);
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

  public enterGarage(initialTab?: 'levels' | 'cars' | 'modes' | 'trophies'): void {
    if (initialTab) this.garageUI.setActiveTab(initialTab);
    this.saveDriveProgress();
    this.disposeCityWorld();
    this.setHighwayVisible(true);
    this.mode = 'garage';
    this.pauseMenu.hide();
    this.hud.setVisible(false);
    this.touchControls.setDrivingVisible(false);
    this.cameraRig.forceLookBack = false;
    this.cameraRig.resetOrbit();
    this.hud.setOrbitActive(false);

    const save = this.saveManager.get();
    if (!save.unlockedCars.includes(this.currentCarSpec.id) && this.currentCarSpec.priceCredits > 0) {
      this.currentCarSpec = CARS.find((c) => save.unlockedCars.includes(c.id)) ?? CARS[0];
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
      for (const m of this.vehicleRig.cockpitOnlyMeshes) m.visible = false;
      this.garageScene.carMount.add(this.vehicleRig.root);
      this.vehicleLoader.setLightsState(this.vehicleRig, true, false, true);
    }

    this.renderPass.scene = this.garageScene.scene;
    this.bloomPass.strength = 0.16;
    this.bloomPass.threshold = 0.96;
    this.bloomPass.radius = 0.28;
    this.renderer.toneMappingExposure = 0.98;
    this.garageScene.scene.environmentIntensity = Math.min(0.9, this.driveScene.environmentIntensity || 0.9);
    this.garageScene.activate(this.camera, this.driveScene.environment);
  }

  public startSession(pm: PlayMode): void {
    this.audio.unlock();
    this.playMode = pm;
    this.saveManager.update({ playMode: pm });
    const lv = getLevelConfig(this.currentLevel);

    if (pm === 'tokyo_city' || pm === 'jaipur_city') {
      this.setHighwayVisible(false);
      this.currentWeather = pm === 'jaipur_city' ? 'hot_sunny' : 'night';
      this.currentTrafficDensity = this.currentTrafficDensity === 'empty' ? 'medium' : this.currentTrafficDensity;
      this.buildCityWorld(pm);
      this.applyWeather(this.currentWeather);
      this.countdownTimer = 0;
      this.countdownVal = -1;
      this.goBannerTimer = 0;
      this.mode = 'driving';
    } else if (pm === 'race' || pm === 'knockout') {
      this.disposeCityWorld();
      this.setHighwayVisible(true);
      this.currentHighwayId = lv.highwayId;
      this.currentWeather = lv.weather;
      this.currentTrafficDensity = lv.trafficDensity;
      this.raceFinishS = START_S + (pm === 'knockout' ? 3.2 : lv.distanceKm) * 1000;
      this.buildHighwayWorld(lv.highwayId, lv.rampDensity === 'high' ? 1.45 : 1.0);
      this.streamer.setFinishLine(this.raceFinishS);
      this.applyWeather(lv.weather);
      this.applyTrafficDensity(lv.trafficDensity);
      const rc = pm === 'knockout' ? Math.max(4, lv.rivalCount) : lv.rivalCount;
      this.rivals.setupRace(rc, START_S, this.currentCarSpec, lv.rivalSkillMin, lv.rivalSkillMax, this.streamer.spline);
      this.prevRank = rc + 1;
      this.knockoutTimerSec = 15;
      this.countdownTimer = 2.6;
      this.lastCountdownBeep = 4;
      this.countdownVal = 3;
      this.goBannerTimer = 0;
      this.perfectStartChecked = false;
      this.mode = 'countdown';
    } else if (pm === 'time_attack') {
      this.disposeCityWorld();
      this.setHighwayVisible(true);
      this.currentHighwayId = lv.highwayId;
      this.currentWeather = lv.weather;
      this.currentTrafficDensity = 'light';
      this.raceFinishS = START_S + lv.distanceKm * 1000;
      this.timeRemainingSec = lv.targetTimeSec + 4;
      this.buildHighwayWorld(lv.highwayId, 1.3);
      this.streamer.setFinishLine(this.raceFinishS);
      this.rivals.hideAll();
      this.applyWeather(lv.weather);
      this.applyTrafficDensity('light');
      this.countdownTimer = 2.2;
      this.lastCountdownBeep = 4;
      this.countdownVal = 3;
      this.goBannerTimer = 0;
      this.perfectStartChecked = false;
      this.mode = 'countdown';
    } else {
      this.disposeCityWorld();
      this.setHighwayVisible(true);
      this.buildHighwayWorld(this.currentHighwayId, 1.25);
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
    this.hud.setOrbitActive(false);
    this.cameraRig.resetOrbit();
    this.touchControls.setDrivingVisible(true);

    this.elapsedDriveSec = 0;
    this.nearMissCount = 0;
    this.nearMissStreak = 0;
    this.nearMissTimer = 0;
    this.nearMissEarnedCr = 0;
    this.cityNearMissCooldown = 0;
    this.takedowns = 0;
    this.coinsCollected = 0;
    this.lastSpeedCamChunk = -1;
    this.jumpToastTimer = 0;
    this.alertTimer = 0;
    this.lastSavedDistanceKm = 0;
    this.physics.distanceM = 0;
    this.physics.peakSpeedKmh = 0;
    this.physics.bestJumpDistanceM = 0;
    this.physics.nitro = 1.0;
    this.repairCar();

    if (this.isCityMode()) {
      if (this.vehicleRig) {
        this.garageScene.carMount.remove(this.vehicleRig.root);
        this.driveScene.add(this.vehicleRig.root);
        this.vehicleRig.root.position.copy(this.cityPhysics.worldPos);
        this.vehicleRig.root.quaternion.copy(this.cityPhysics.worldQuat);
        this.vehicleRig.bodyGroup.rotation.set(0, 0, 0);
      }
      this.camera.position.copy(this.cityCamPos);
      this.camera.lookAt(this.cityCamLook);
    } else {
      const safeLane = Math.max(0, this.streamer.config.lanes - 1);
      const startLat = this.streamer.spline.getLaneOffset(safeLane);
      this.physics.reset(START_S, startLat, pm === 'freeroam' ? 12 : 0);
      this.physics.simMode = Boolean(this.saveManager.get().simMode);
      this.heatLevel = 0;
      this.heatCooldownSec = 0;
      this.ghostSamples = [];
      this.ghostSampleClock = 0;
      this.ghostBest = pm === 'freeroam' ? [] : loadBestGhost(this.currentLevel);
      this.ghostMesh.visible = false;
      this.physics.updateWorldTransform(this.streamer.spline);
      this.skidMarks.clear();
      this.traffic.seedAround(this.physics.s, this.streamer.spline);

      if (this.vehicleRig) {
        this.garageScene.carMount.remove(this.vehicleRig.root);
        this.driveScene.add(this.vehicleRig.root);
        this.vehicleRig.root.position.copy(this.physics.worldPos);
        this.vehicleRig.root.quaternion.copy(this.physics.worldQuat);
      }
      this.cameraRig.snapTo(this.camera, this.physics, this.vehicleRig);
    }

    this.renderPass.scene = this.driveScene;
    this.lastFrameTime = performance.now();
  }

  private togglePause(): void {
    if (this.mode === 'driving' || this.mode === 'countdown') {
      this.mode = 'paused';
      this.saveDriveProgress();
      this.touchControls.setDrivingVisible(false);
      this.pauseMenu.show(this.saveManager.get(), this.playMode === 'freeroam' || this.isCityMode(), this.touchControls.state.tiltEnabled);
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
    if (this.vehicleRig) this.vehicleLoader.repairVehicle(this.vehicleRig);
    this.physics.wrecked = false;
    if (this.cityPhysics) this.cityPhysics.wrecked = false;
  }

  private handleWrecked(cause: string, titleOverride?: string): void {
    if (this.mode === 'wrecked' || this.mode === 'finished') return;
    this.physics.wrecked = true;
    if (this.cityPhysics) this.cityPhysics.wrecked = true;
    this.mode = 'wrecked';
    this.touchControls.setDrivingVisible(false);
    this.saveDriveProgress();
    this.audio.playCollision(1.0);
    this.buzz([120, 40, 180]);
    this.cameraRig.addShake(1.0);
    this.collisionFlash = 0.85;
    const lang = this.saveManager.get().language;
    const distKm = this.isCityMode() ? this.cityPhysics.distanceM / 1000 : this.physics.distanceM / 1000;
    const peak = this.isCityMode() ? this.cityPhysics.peakSpeedKmh : this.physics.peakSpeedKmh;
    this.pauseMenu.showWrecked(
      distKm,
      peak,
      this.isCityMode() ? 0 : this.physics.bestJumpDistanceM,
      cause,
      titleOverride ?? tr(lang, 'wrecked')
    );
  }

  private checkAchievements(position: number): string[] {
    const save = this.saveManager.get();
    const lang = save.language;
    const unlocked: string[] = [];
    const check = (id: string, cond: boolean) => {
      if (!cond) return;
      const def = ACHIEVEMENTS.find((a) => a.id === id);
      if (def && this.saveManager.markAchievement(id, def.rewardCredits)) {
        unlocked.push(lang === 'hi' ? def.titleHi : def.titleEn);
      }
    };
    check('first_win', position === 1);
    check('jumper_60', this.physics.bestJumpDistanceM >= 60);
    check('speed_380', this.physics.peakSpeedKmh >= 380);
    check('near_miss_5', this.nearMissStreak >= 5 || save.bestNearMissStreak >= 5);
    check('takedown_3', save.totalTakedowns + this.takedowns >= 3);
    check('coins_25', save.totalCoins + this.coinsCollected >= 25);
    check('garage_5', save.unlockedCars.length >= 5);
    check('champion_10', this.currentLevel === 10 && position >= 1 && this.playMode === 'race');
    return unlocked;
  }

  private handleRaceFinish(): void {
    if (this.mode === 'finished' || this.mode === 'wrecked') return;
    this.mode = 'finished';
    this.touchControls.setDrivingVisible(false);
    this.audio.playVictoryFanfare();
    this.buzz([80, 40, 120]);

    const lv = getLevelConfig(this.currentLevel);
    const lang = this.saveManager.get().language;
    const rank = this.playMode === 'time_attack'
      ? { position: this.timeRemainingSec >= 0 ? 1 : 2, total: 1 }
      : this.rivals.getPlayerPosition(this.physics.s, START_S, this.raceFinishS);
    const dmgPct = Math.round((this.vehicleRig?.damage.total ?? 0) * 100);
    const stars = rank.position === 1 ? 3 : rank.position <= 3 ? 2 : 1;

    // Evaluate Level's 3 Mini-Missions!
    let missionBonus = 0;
    const newlyDoneIds: string[] = [];
    const missionsRes: MissionProgressResult[] = this.playMode === 'race' ? lv.missions.map((m) => {
      const done =
        (m.kind === 'win' && rank.position === 1) ||
        (m.kind === 'near_miss' && this.nearMissCount >= m.target) ||
        (m.kind === 'top_speed' && this.physics.peakSpeedKmh >= m.target) ||
        (m.kind === 'jump_dist' && this.physics.bestJumpDistanceM >= m.target) ||
        (m.kind === 'low_damage' && dmgPct <= m.target) ||
        (m.kind === 'coins' && this.coinsCollected >= m.target) ||
        (m.kind === 'takedown' && this.takedowns >= m.target);
      if (done) {
        missionBonus += m.rewardCredits;
        newlyDoneIds.push(m.id);
      }
      return { id: m.id, label: lang === 'hi' ? m.labelHi : m.labelEn, done, reward: m.rewardCredits };
    }) : [];

    const baseReward = Math.round(lv.rewardCredits * 0.55);
    const positionBonus = rank.position === 1 ? lv.rewardCredits : rank.position === 2 ? Math.round(lv.rewardCredits * 0.5) : rank.position === 3 ? Math.round(lv.rewardCredits * 0.25) : 0;
    const jumpBonus = Math.round(Math.min(1000, this.physics.bestJumpDistanceM * 8));
    const cleanBonus = dmgPct < 20 ? Math.round(lv.rewardCredits * 0.25) : 0;
    const takedownBonus = this.takedowns * 500;
    const coinBonus = this.coinsCollected * 60;
    const totalReward = baseReward + positionBonus + jumpBonus + cleanBonus + this.nearMissEarnedCr + takedownBonus + coinBonus + missionBonus;

    const newAchievements = this.checkAchievements(rank.position);
    const { unlockedNext, newRecord } = this.saveManager.recordRaceFinish(
      this.currentLevel,
      rank.position,
      this.elapsedDriveSec,
      stars,
      totalReward,
      this.physics.bestJumpDistanceM,
      this.takedowns,
      this.coinsCollected,
      newlyDoneIds
    );
    if (this.playMode !== 'freeroam' && (newRecord || this.ghostBest.length === 0) && this.ghostSamples.length > 4) {
      saveBestGhost(this.currentLevel, this.ghostSamples);
    }

    this.pauseMenu.showRaceFinish({
      playMode: this.playMode,
      level: this.currentLevel,
      levelName: lv.name,
      position: rank.position,
      totalRacers: rank.total,
      timeSeconds: this.elapsedDriveSec,
      targetTimeSec: lv.targetTimeSec,
      peakSpeedKmh: this.physics.peakSpeedKmh,
      bestJumpM: this.physics.bestJumpDistanceM,
      nearMissCount: this.nearMissCount,
      takedowns: this.takedowns,
      coinsCollected: this.coinsCollected,
      damagePct: dmgPct,
      stars,
      baseReward,
      positionBonus,
      jumpBonus,
      cleanBonus,
      nearMissBonus: this.nearMissEarnedCr,
      takedownBonus,
      coinBonus,
      missionBonus,
      missions: missionsRes,
      totalReward,
      unlockedNextLevel: this.playMode === 'race' && unlockedNext,
      newRecord,
      newAchievements,
    });
  }

  private async installApp(): Promise<void> {
    const win = window as unknown as {
      __SHUTO_DEFERRED_PROMPT?: Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };
    };
    const promptEvt = this.deferredInstallPrompt ?? win.__SHUTO_DEFERRED_PROMPT ?? null;
    if (promptEvt) {
      this.deferredInstallPrompt = null;
      win.__SHUTO_DEFERRED_PROMPT = undefined;
      try {
        await promptEvt.prompt();
        const choice = await promptEvt.userChoice;
        if (choice?.outcome === 'accepted') this.garageUI.hideInstallButton();
        return;
      } catch {
        // Fall through to manual guide modal
      }
    }
    this.showInstallModal();
  }

  private showInstallModal(): void {
    document.getElementById('install-modal-backdrop')?.remove();
    const ua = navigator.userAgent || '';
    const isIOS = /iPhone|iPad|iPod/i.test(ua);
    const isInApp = /FBAN|FBAV|Instagram|WhatsApp|Telegram|Line|Snapchat|wv\)/i.test(ua);
    const hi = this.saveManager.get().language === 'hi';

    let title = hi ? 'Shuto Horizon App इंस्टॉल करें' : 'Install Shuto Horizon App';
    let intro = hi
      ? 'यह एक इंस्टॉल होने वाला Web App (PWA) है — Play Store APK की ज़रूरत नहीं। यह 1 सेकंड में आपके फ़ोन की Home Screen पर ऐप की तरह आ जाएगा!'
      : 'This is an installable Web App (PWA) — no Play Store APK needed. Add it straight to your Home Screen like a native app!';
    let stepsHtml = '';

    if (isInApp) {
      title = hi ? 'पहले Chrome / Safari में खोलें' : 'Open in Chrome / Safari First';
      intro = hi
        ? 'WhatsApp / Instagram जैसे In-App ब्राउज़र में ऐप इंस्टॉल नहीं होता। पहले इस लिंक को असली ब्राउज़र में खोलें:'
        : 'In-app browsers (WhatsApp / Instagram / Telegram) block app installation. Open this link in your main browser:';
      stepsHtml = hi
        ? `<li>नीचे <strong>Copy Link</strong> दबाएँ (या ऊपर <strong>⋮ / ⋯</strong> दबाकर <strong>Open in Chrome / Safari</strong> चुनें)।</li>
           <li>Chrome या Safari में लिंक पेस्ट करके खोलें।</li>
           <li>फिर <strong>⬇ Install</strong> या <strong>Add to Home Screen</strong> दबाएँ।</li>`
        : `<li>Tap <strong>Copy Link</strong> below (or tap <strong>⋮ / ⋯</strong> → <strong>Open in Chrome / Safari</strong>).</li>
           <li>Paste and open the link in Chrome or Safari.</li>
           <li>Then tap <strong>⬇ Install</strong> or <strong>Add to Home Screen</strong>.</li>`;
    } else if (isIOS) {
      stepsHtml = hi
        ? `<li>Safari में नीचे <strong>Share (↑)</strong> बटन दबाएँ।</li>
           <li>नीचे स्क्रॉल करके <strong>Add to Home Screen</strong> चुनें।</li>
           <li>ऊपर दाईं ओर <strong>Add</strong> दबाएँ — गेम ऐप बन जाएगा!</li>`
        : `<li>In Safari, tap the <strong>Share (↑)</strong> button at the bottom.</li>
           <li>Scroll down and tap <strong>Add to Home Screen</strong>.</li>
           <li>Tap <strong>Add</strong> — the game icon will appear on your Home Screen!</li>`;
    } else {
      stepsHtml = hi
        ? `<li>Chrome / Edge के ऊपर दाईं ओर <strong>⋮ (3 Dots)</strong> मेनू दबाएँ।</li>
           <li><strong>Install app</strong> या <strong>Add to Home screen</strong> चुनें।</li>
           <li><strong>Install</strong> दबाते ही गेम आपके फ़ोन में ऐप की तरह सेव हो जाएगा!</li>`
        : `<li>Tap the <strong>⋮ (3-dots)</strong> menu in the top-right of Chrome / Edge.</li>
           <li>Tap <strong>Install app</strong> or <strong>Add to Home screen</strong>.</li>
           <li>Confirm <strong>Install</strong> to save the game icon on your phone!</li>`;
    }

    const backdrop = document.createElement('div');
    backdrop.id = 'install-modal-backdrop';
    backdrop.className = 'install-modal-backdrop';
    backdrop.innerHTML = `
      <div class="install-modal-card" role="dialog" aria-modal="true">
        <h3>⬇ ${title}</h3>
        <p>${intro}</p>
        <ol class="install-modal-steps">${stepsHtml}</ol>
        <div class="install-modal-actions" style="flex-wrap:wrap">
          ${!isIOS ? `<a class="install-modal-btn primary" href="https://github.com/sainisun/shuto-horizon/releases/latest/download/ShutoHorizon.apk" target="_blank" rel="noopener" style="text-decoration:none;display:inline-flex;align-items:center">⬇ Download Android APK</a>` : ''}
          <button type="button" class="install-modal-btn" id="im-copy-btn">Copy Link</button>
          <button type="button" class="install-modal-btn" id="im-close-btn">${hi ? 'ठीक है' : 'Got It'}</button>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const close = () => backdrop.remove();
    backdrop.addEventListener('click', (e) => { if (e.target === backdrop) close(); });
    backdrop.querySelector('#im-close-btn')!.addEventListener('click', close);
    backdrop.querySelector('#im-copy-btn')!.addEventListener('click', () => {
      const btn = backdrop.querySelector('#im-copy-btn') as HTMLButtonElement;
      const url = window.location.href;
      if (navigator.clipboard?.writeText) {
        void navigator.clipboard.writeText(url).then(() => { btn.textContent = hi ? 'Copied ✓' : 'Copied ✓'; }).catch(() => {});
      } else {
        window.prompt(hi ? 'लिंक कॉपी करें:' : 'Copy link:', url);
      }
    });
  }

  private saveDriveProgress(): void {
    if (this.isCityMode() && this.cityPhysics) {
      const totalKm = this.cityPhysics.distanceM / 1000;
      const deltaKm = Math.max(0, totalKm - this.lastSavedDistanceKm);
      this.lastSavedDistanceKm = totalKm;
      this.saveManager.recordDriveStats(this.currentHighwayId, deltaKm, this.cityPhysics.peakSpeedKmh, this.nearMissStreak, 0);
      return;
    }
    if (!this.physics) return;
    const totalKm = this.physics.distanceM / 1000;
    const deltaKm = Math.max(0, totalKm - this.lastSavedDistanceKm);
    this.lastSavedDistanceKm = totalKm;
    this.saveManager.recordDriveStats(this.currentHighwayId, deltaKm, this.physics.peakSpeedKmh, this.nearMissStreak, this.physics.bestJumpDistanceM);
  }

  /**
   * 100% Pure Driver Input Sampling (Keyboard + Touch Buttons / Tilt / Wheel + Gamepad API) — ZERO Autopilot!
   */
  private sampleInput(): void {
    const t = this.touchControls.state;
    let gpGas = 0;
    let gpBrake = 0;
    let gpSteer = 0;
    let gpNitro = false;
    let gpDrift = false;
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads && pads[0];
    if (pad) {
      gpSteer = Math.abs(pad.axes[0] ?? 0) > 0.12 ? pad.axes[0] : 0;
      gpGas = pad.buttons[7]?.value ?? 0;
      gpBrake = pad.buttons[6]?.value ?? 0;
      gpNitro = Boolean(pad.buttons[0]?.pressed);
      gpDrift = Boolean(pad.buttons[1]?.pressed);
    }

    const down = this.keys.has('KeyS') || this.keys.has('ArrowDown') || t.brake || gpBrake > 0.1;
    const up = this.keys.has('KeyW') || this.keys.has('ArrowUp') || t.gas || gpGas > 0.1;
    const left = this.keys.has('KeyA') || this.keys.has('ArrowLeft') || t.left;
    const right = this.keys.has('KeyD') || this.keys.has('ArrowRight') || t.right;
    const keySteer = (right ? 1 : 0) - (left ? 1 : 0);
    const touchAnalogSteer =
      t.steeringMode === 'wheel' ? t.wheelSteer :
      t.steeringMode === 'tilt' ? t.tiltSteer :
      0;
    const rawSteer = keySteer !== 0 ? keySteer : Math.abs(gpSteer) > 0.05 ? gpSteer : touchAnalogSteer;

    this.input.throttle = Math.max(up ? 1 : 0, gpGas);
    this.input.brake = Math.max(down ? 1 : 0, gpBrake);
    this.input.steer = THREE.MathUtils.clamp(rawSteer, -1, 1);
    this.input.handbrake = this.keys.has('Space') || t.drift || gpDrift;
    this.input.nitro = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight') || t.nitro || gpNitro;
    this.input.lookBack = this.keys.has('KeyB');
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
      if (this.mode === 'driving' && this.currentQuality !== 'low') {
        if (this.currentFps < 40) {
          this.lowFpsSec += this.fpsClock;
          if (this.lowFpsSec >= 3.0) {
            const order: QualityPreset[] = ['low', 'medium', 'high', 'ultra'];
            const idx = order.indexOf(this.currentQuality);
            if (idx > 0) this.applyQuality(order[idx - 1]);
            this.lowFpsSec = 0;
          }
        } else {
          this.lowFpsSec = Math.max(0, this.lowFpsSec - this.fpsClock);
        }
      }
      this.fpsFrames = 0;
      this.fpsClock = 0;
    }

    this.envLoader.updateTime(this.totalTimeSec);

    if (this.mode === 'garage') {
      this.garageScene.update(rawDt);
      this.audio.update(0, 0, 8000, 0, false, false, false, 999, false);
      this.fxPass.uniforms.uSpeedNorm.value = 0;
      this.fxPass.uniforms.uNitro.value = 0;
      this.fxPass.uniforms.uWhiteFlash.value = 0;
      this.renderActiveFrame();
      return;
    }

    if (this.mode === 'paused' || this.mode === 'finished' || this.mode === 'wrecked') {
      if (this.mode === 'wrecked' && this.vehicleRig && Math.random() < 0.6) {
        const wq = this.isCityMode() ? this.cityPhysics.worldQuat : this.physics.worldQuat;
        const wp = this.isCityMode() ? this.cityPhysics.worldPos : this.physics.worldPos;
        this.tmpVecA.set(0, 0.72, -this.currentCarSpec.dimensions.length * 0.35).applyQuaternion(wq).add(wp);
        this.particles.emitSmoke(this.tmpVecA, 1.3);
        this.particles.update(rawDt);
      }
      this.audio.update(0, 0, 8000, 0, false, false, false, 999, false);
      this.renderActiveFrame();
      return;
    }

    // Hit-stop micro-freeze on dramatic Takedowns!
    if (this.hitStopTimer > 0) {
      this.hitStopTimer -= rawDt;
      this.renderActiveFrame();
      return;
    }

    this.sampleInput();
    this.cameraRig.forceLookBack = this.input.lookBack || this.hudLookBack;

    if (this.isCityMode() && this.cityWorld && this.cityTraffic) {
      this.stepCityFrame(rawDt);
      return;
    }

    const lang = this.saveManager.get().language;

    // Race Countdown with Audio Beeps & Perfect Start!
    if (this.mode === 'countdown') {
      this.countdownTimer -= rawDt;
      const nextVal = this.countdownTimer > 1.7 ? 3 : this.countdownTimer > 0.85 ? 2 : this.countdownTimer > 0 ? 1 : 0;
      if (nextVal < this.lastCountdownBeep && nextVal >= 1) {
        this.lastCountdownBeep = nextVal;
        this.audio.playCountdownBeep(false);
      }
      if (nextVal === 0) {
        this.lastCountdownBeep = 0;
        this.audio.playCountdownBeep(true);
        this.countdownVal = 0;
        this.goBannerTimer = 0.85;
        this.mode = 'driving';
        if (!this.perfectStartChecked && this.input.throttle > 0.5) {
          this.perfectStartChecked = true;
          this.physics.speedForward = 24;
          this.physics.boostPadTimer = 0.8;
          this.audio.playBoostPad();
          this.showAlert(tr(lang, 'perfectStart'), 'green', 1.6);
        }
      } else {
        this.countdownVal = nextVal;
      }
    } else if (this.goBannerTimer > 0) {
      this.goBannerTimer -= rawDt;
      this.countdownVal = this.goBannerTimer > 0 ? 0 : -1;
    } else {
      this.countdownVal = -1;
    }

    if (this.mode === 'driving') {
      this.elapsedDriveSec += rawDt;
      this.audio.tickMusic(rawDt, true, this.physics.nitroActive);

      if (this.playMode === 'time_attack') {
        this.timeRemainingSec -= rawDt;
        if (this.timeRemainingSec <= 0) {
          this.handleWrecked(tr(lang, 'timeUp'), tr(lang, 'timeUp'));
          return;
        }
      }

      if (this.playMode === 'knockout') {
        this.knockoutTimerSec -= rawDt;
        if (this.knockoutTimerSec <= 0) {
          this.knockoutTimerSec = 15;
          const res = this.rivals.eliminateLowest(this.physics.s);
          if (res.target === 'player') {
            this.handleWrecked(tr(lang, 'knockoutOut'), tr(lang, 'eliminated'));
            return;
          } else if (res.target) {
            this.showAlert(`${res.target.name} ${tr(lang, 'eliminated')}`, 'red', 1.8);
            this.audio.playOvertake();
          }
        }
      }
    }

    this.saveTimer += rawDt;
    if (this.saveTimer >= 5.0) {
      this.saveTimer = 0;
      this.saveDriveProgress();
    }

    const wCfg = WEATHER_CONFIGS[this.currentWeather];
    const qCfg = QUALITY_PRESETS[this.currentQuality];
    const locked = this.mode === 'countdown';

    // Slipstream / Drafting detection behind rivals!
    this.physics.slipstreaming = !locked && (this.playMode === 'race' || this.playMode === 'knockout')
      && this.physics.getSpeedKmh() > 130
      && this.rivals.getDraftingTarget(this.physics.s, this.physics.lateral) !== null;

    // Speed Camera Trap Flash every 15 chunks when flying fast!
    const curChunk = Math.floor(this.physics.s / CHUNK_LENGTH);
    if (!locked && curChunk >= 10 && curChunk % 15 === 0 && curChunk !== this.lastSpeedCamChunk && this.physics.getSpeedKmh() > 190) {
      this.lastSpeedCamChunk = curChunk;
      const spd = Math.round(this.physics.getSpeedKmh());
      this.whiteFlash = 0.72;
      this.audio.playSpeedCam();
      const bonus = Math.round(spd * 0.8);
      this.saveManager.addCredits(bonus);
      this.showAlert(`${tr(lang, 'speedCam')} ${spd} km/h +${bonus} CR`, 'cyan', 1.8);
    }

    // Track Pickups (Coins + Boost Pads!)
    this.pickups.update(
      rawDt,
      this.physics.s,
      this.physics.lateral,
      this.physics.heightAboveRoad,
      this.streamer.spline,
      () => {
        this.coinsCollected++;
        this.saveManager.addCredits(60);
        this.audio.playCoin();
        this.buzz(25);
      },
      () => {
        this.physics.boostPadTimer = 1.15;
        this.physics.nitro = Math.min(1.0, this.physics.nitro + 0.35);
        this.audio.playBoostPad();
        this.buzz([40, 20, 40]);
        this.showAlert(tr(lang, 'boostPad'), 'cyan', 1.1);
      }
    );

    this.accumulator += rawDt;
    let steps = 0;
    while (this.accumulator >= FIXED_DT && steps < 6) {
      this.physics.step(FIXED_DT, this.input, this.streamer.spline, wCfg.gripMultiplier, locked);
      if (this.physics.shiftPopEvent) this.audio.playShiftPop();
      if (this.physics.downshiftBlipEvent) this.audio.playDownshiftBlip();
      if (this.physics.liftOffCrackleEvent) this.audio.playLiftOffCrackle();

      if (this.physics.justLandedIntensity > 0) {
        const intensity = this.physics.justLandedIntensity;
        const jumpM = this.physics.justLandedDistanceM;
        this.cameraRig.addShake(intensity * 0.55);
        this.audio.playCollision(intensity * 0.5);
        this.buzz(Math.round(40 + intensity * 60));
        if (jumpM >= 8) {
          this.lastJumpToastM = jumpM;
          this.jumpToastTimer = 2.0;
        }
        if (intensity > 0.55) {
          this.particles.emitSparks(this.physics.worldPos, new THREE.Vector3(0, 1, 0), Math.round(intensity * 14));
        }
      }

      if (!locked) {
        this.collision.resolve(
          this.physics,
          this.streamer.spline,
          this.traffic,
          this.playMode === 'race' || this.playMode === 'knockout' ? this.rivals : null,
          (ev) => {
            const isWall = ev.type === 'guardrail';
            this.particles.emitSparks(ev.worldPos, ev.normal, Math.round((isWall ? 6 : 10) + ev.intensity * (isWall ? 8 : 16)));
            this.cameraRig.addShake(ev.intensity * (isWall ? 0.25 : 0.62));
            if (!isWall) {
              this.collisionFlash = Math.min(0.85, 0.22 + ev.intensity * 0.55);
            }
            this.audio.playCollision(ev.intensity * (isWall ? 0.45 : 0.9));
            this.buzz(Math.round((isWall ? 18 : 40) + ev.intensity * (isWall ? 35 : 90)));
            if (!isWall) this.nearMissStreak = 0;

            // ONLY hard rear-ending into the back of another traffic car counts toward damage / OUT!
            if (
              this.vehicleRig &&
              ev.type === 'traffic' &&
              ev.isRearEnd === true &&
              ev.intensity >= 0.30 &&
              this.rearCrashCooldown <= 0
            ) {
              this.rearCrashCooldown = 1.0;
              this.vehicleLoader.applyImpactDamage(this.vehicleRig, 'front', ev.intensity * 0.72 * this.physics.armorDamageMult);
              if (this.vehicleRig.damage.total >= 1.0) {
                this.handleWrecked('Rear-end traffic crash');
                return;
              }
            }
          },
          (bonus) => {
            this.nearMissCount++;
            this.nearMissStreak++;
            const cr = Math.min(600, Math.round(bonus * 0.35 * Math.min(4, this.nearMissStreak)));
            this.nearMissEarnedCr += cr;
            this.lastNearMissBonus = cr;
            this.physics.nitro = Math.min(1.0, this.physics.nitro + 0.22); // REAL Instant NOS Reward!
            this.nearMissTimer = 1.8;
            this.nearMissDecayTimer = 6.5;
            this.audio.playNearMissChime(this.nearMissStreak);
            this.buzz(28);
            if (this.nearMissStreak >= 5 && this.heatLevel < 2) {
              this.heatLevel = 2;
              this.heatCooldownSec = 14;
              this.showAlert('HEAT 2 • INTERCEPTOR', 'red', 1.4);
            } else if (this.nearMissStreak >= 3 && this.heatLevel < 1) {
              this.heatLevel = 1;
              this.heatCooldownSec = 12;
              this.showAlert('HEAT 1 • PURSUIT', 'red', 1.4);
            } else if (this.heatLevel > 0) {
              this.heatCooldownSec = Math.max(this.heatCooldownSec, 10);
            }
          },
          (rivalName, pos) => {
            this.takedowns++;
            this.hitStopTimer = 0.065;
            this.heatLevel = 3;
            this.heatCooldownSec = 16;
            this.physics.nitro = Math.min(1.0, this.physics.nitro + 0.45);
            this.particles.emitSparks(pos, new THREE.Vector3(0, 1, 0), 28);
            this.audio.playTakedown();
            this.buzz([90, 30, 120]);
            this.showAlert(`${tr(lang, 'takedown')} ${rivalName}! +500 CR`, 'gold', 2.0);
          }
        );
      }

      this.accumulator -= FIXED_DT;
      steps++;
    }

    if (this.playMode !== 'freeroam' && this.mode === 'driving' && this.physics.s >= this.raceFinishS) {
      this.handleRaceFinish();
    }

    this.nearMissTimer = Math.max(0, this.nearMissTimer - rawDt);
    this.nearMissDecayTimer = Math.max(0, this.nearMissDecayTimer - rawDt);
    if (this.nearMissDecayTimer <= 0) this.nearMissStreak = 0;
    this.jumpToastTimer = Math.max(0, this.jumpToastTimer - rawDt);
    this.alertTimer = Math.max(0, this.alertTimer - rawDt);
    this.collisionFlash = Math.max(0, this.collisionFlash - rawDt * 2.8);
    this.rearCrashCooldown = Math.max(0, this.rearCrashCooldown - rawDt);
    this.whiteFlash = Math.max(0, this.whiteFlash - rawDt * 3.2);

    this.streamer.update(this.physics.s, this.physics.worldPos, qCfg.viewChunksAhead, qCfg.viewChunksBehind, this.physics.facingSign);
    if (this.heatLevel > 0) {
      this.heatCooldownSec -= rawDt;
      if (this.heatCooldownSec <= 0) {
        this.heatLevel = Math.max(0, this.heatLevel - 1);
        this.heatCooldownSec = 10;
      }
    }
    this.traffic.update(rawDt, this.physics.s, this.streamer.spline, wCfg.isNight, this.heatLevel, this.physics.lateral, this.physics.facingSign);

    // Record & replay holographic PB ghost during race/time-attack/knockout runs
    if (this.playMode !== 'freeroam' && this.mode === 'driving') {
      this.ghostSampleClock += rawDt;
      if (this.ghostSampleClock >= 0.25) {
        this.ghostSampleClock -= 0.25;
        if (this.ghostSamples.length < 2400) {
          this.ghostSamples.push([
            Math.round(this.physics.s * 10) / 10,
            Math.round(this.physics.lateral * 100) / 100,
            Math.round(this.physics.headingOffset * 1000) / 1000,
          ]);
        }
      }
      const g = sampleGhostAt(this.ghostBest, this.elapsedDriveSec);
      if (g) {
        const gf = this.streamer.spline.sampleAt(g[0], this.ghostFrame);
        this.ghostMesh.position.copy(gf.position).addScaledVector(gf.right, g[1]).addScaledVector(gf.up, 0.56);
        this.ghostMesh.rotation.set(0, gf.yaw + g[2], 0);
        this.ghostMesh.visible = true;
      } else {
        this.ghostMesh.visible = false;
      }
    } else {
      this.ghostMesh.visible = false;
    }

    if (this.playMode === 'race' || this.playMode === 'knockout') {
      this.rivals.update(rawDt, this.physics.s, this.raceFinishS, this.elapsedDriveSec, this.streamer.spline, this.traffic.pool, this.mode === 'driving');
    }

    this.syncVehicleVisuals(rawDt, wCfg.isNight, wCfg.isWet, wCfg.isSnow);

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
    this.weatherEffects.updateSpeedLines(this.physics.getSpeedKmh(), this.physics.nitroActive || this.physics.slipstreaming, this.totalTimeSec);

    // Update Cinematic Post-FX Shader uniforms!
    this.fxPass.uniforms.uSpeedNorm.value = THREE.MathUtils.clamp(this.physics.getSpeedKmh() / 380, 0, 1);
    this.fxPass.uniforms.uNitro.value = this.physics.nitroActive ? 1.0 : 0.0;
    this.fxPass.uniforms.uWhiteFlash.value = this.whiteFlash;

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
      true,
      this.physics.turboBoost,
      this.physics.onRumbleStrip
    );

    const hwCfg = HIGHWAYS[this.currentHighwayId];
    const lvCfg = getLevelConfig(this.currentLevel);
    const rank = (this.playMode === 'race' || this.playMode === 'knockout')
      ? this.rivals.getPlayerPosition(this.physics.s, START_S, this.raceFinishS)
      : { position: 1, total: 1, leaderGapM: 0, dots: [] };

    if ((this.playMode === 'race' || this.playMode === 'knockout') && this.mode === 'driving') {
      if (rank.position < this.prevRank) {
        this.audio.playOvertake();
        this.showAlert(`${tr(lang, 'overtake')} → P${rank.position}`, 'green', 1.1);
      }
      this.prevRank = rank.position;
    }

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
      slipstreaming: this.physics.slipstreaming,
      slipAngle: this.physics.slipAngle,
      airborne: this.physics.airborne,
      airHeightM: this.physics.heightAboveRoad,
      lastJumpM: this.lastJumpToastM,
      jumpToastTimer: this.jumpToastTimer,
      alertText: this.alertText,
      alertKind: this.alertKind,
      alertTimer: this.alertTimer,
      inTunnel,
      headlightsOn: this.headlightsOn,
      distanceKm: Math.max(0, (this.physics.s - START_S) / 1000),
      elapsedSeconds: this.elapsedDriveSec,
      timeRemainingSec: this.timeRemainingSec,
      knockoutTimerSec: this.knockoutTimerSec,
      peakSpeedKmh: this.physics.peakSpeedKmh,
      nearMissCount: this.nearMissCount,
      nearMissStreak: this.nearMissStreak,
      nearMissTimer: this.nearMissTimer,
      lastNearMissBonus: this.lastNearMissBonus,
      takedowns: this.takedowns,
      coinsCollected: this.coinsCollected,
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
      raceDistanceKm: Math.max(0.1, (this.raceFinishS - START_S) / 1000),
      racePosition: rank.position,
      totalRacers: rank.total,
      leaderGapM: rank.leaderGapM,
      raceDots: rank.dots,
      countdownVal: this.countdownVal,
      perfectStartWindow: this.countdownVal === 0,
      credits: this.saveManager.get().credits,
      weatherLabel: wCfg.label,
      musicEnabled: this.saveManager.get().musicEnabled,
      heatLevel: this.heatLevel,
      language: lang,
    };
    this.hud.update(snap);

    if (this.vehicleRig && this.vehicleRig.damage.total > 0.42 && Math.random() < 0.38) {
      this.tmpVecA.set(0, 0.72 * PLAYER_CAR_SCALE, -this.currentCarSpec.dimensions.length * 0.38 * PLAYER_CAR_SCALE).applyQuaternion(this.physics.worldQuat).add(this.physics.worldPos);
      this.particles.emitSmoke(this.tmpVecA, this.vehicleRig.damage.total > 0.72 ? 1.15 : 0.75);
    }

    this.renderActiveFrame();
  };

  private syncVehicleVisuals(dt: number, isNight: boolean, isWet: boolean, isSnow: boolean): void {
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
    rig.steeringWheel.rotation.z = p.visualSteerAngle * 4.2;

    const hideCabin = this.cameraRig.mode === 'cockpit' && !this.cameraRig.forceLookBack && !this.cameraRig.orbitActive;
    for (const m of rig.exteriorCabinMeshes) m.visible = !hideCabin;
    for (const m of rig.cockpitOnlyMeshes) m.visible = hideCabin;
    for (const m of rig.brakeDiscMaterials) m.emissiveIntensity = p.brakeTemp * 1.65;

    const wCfg = WEATHER_CONFIGS[this.currentWeather];
    const isLowLight = wCfg.sunElevation <= 18;
    const isBraking = p.brake > 0.1 || this.input.handbrake;
    this.vehicleLoader.setLightsState(rig, this.headlightsOn, isBraking, isNight || p.currentFrame.inTunnel, isLowLight);

    // Active aero rear-wing airbrake tilt on heavy braking above 65 km/h
    const targetWingPitch = isBraking && p.getSpeedKmh() > 65 ? 0.34 : p.nitroActive ? -0.06 : 0;
    this.wingAirbrakeAngle = THREE.MathUtils.lerp(this.wingAirbrakeAngle, targetWingPitch, Math.min(1, dt * 10));
    if (rig.wingGroup && rig.damage.rear < 0.25) {
      rig.wingGroup.rotation.x = this.wingAirbrakeAngle;
    }

    // Subtle futuristic underglow pulse when nitro fires
    if (rig.underglowMesh && rig.underglowMesh.visible) {
      const mat = rig.underglowMesh.material as THREE.MeshBasicMaterial;
      mat.opacity = p.nitroActive ? 0.85 + Math.sin(this.totalTimeSec * 24) * 0.12 : 0.62;
    }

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

    const rearHalfTrack = p.spec.trackWidth * 0.5 * PLAYER_CAR_SCALE + 0.08;
    const rearZ = p.spec.wheelbase * 0.5 * PLAYER_CAR_SCALE;
    this.tmpVecA.set(-rearHalfTrack, 0.06, rearZ).applyQuaternion(p.worldQuat).add(p.worldPos);
    this.tmpVecB.set(rearHalfTrack, 0.06, rearZ).applyQuaternion(p.worldQuat).add(p.worldPos);
    this.tmpVecC.set(1, 0, 0).applyQuaternion(p.worldQuat);

    const skidActive = !p.airborne && (p.drifting || (p.brake > 0.75 && p.getSpeedKmh() > 80));
    this.skidMarks.emit(this.tmpVecA, this.tmpVecB, this.tmpVecC, skidActive);
    if (skidActive && !isWet && !isSnow) {
      this.particles.emitSmoke(this.tmpVecA, 1.0);
      this.particles.emitSmoke(this.tmpVecB, 1.0);
    }
    if (!p.airborne && (isWet || isSnow) && p.getSpeedKmh() > 60 && !p.currentFrame.inTunnel) {
      this.particles.emitSpray(this.tmpVecA, isSnow ? 1.4 : 1);
      this.particles.emitSpray(this.tmpVecB, isSnow ? 1.4 : 1);
    }
    const isJungleDirt = HIGHWAYS[this.currentHighwayId].biome === 'jungle_dirt';
    if (isJungleDirt && !p.airborne && p.getSpeedKmh() > 10) {
      const dustPower = THREE.MathUtils.clamp(p.getSpeedKmh() / 85, 0.55, 1.8) + (skidActive ? 0.45 : 0);
      this.particles.emitDust(this.tmpVecA, dustPower);
      this.particles.emitDust(this.tmpVecB, dustPower);
      // Slight dusty rumble vibration inside camera over rough kachha road!
      if (Math.random() < 0.25) {
        this.cameraRig.addShake(Math.min(0.18, p.getSpeedKmh() / 600));
      }
    }

    this.dashUpdateTimer += dt;
    if (this.dashUpdateTimer >= 0.065) {
      this.dashUpdateTimer = 0;
      this.vehicleLoader.updateDashDisplay(rig, p.getSpeedKmh(), p.gear, p.rpm / Math.max(1000, p.spec.maxRpm));
    }
  }

  private renderActiveFrame(): void {
    const qCfg = QUALITY_PRESETS[this.currentQuality];
    this.bloomPass.enabled = qCfg.bloom;
    this.composer.render();
  }

  private stepCityFrame(rawDt: number): void {
    const world = this.cityWorld!;
    const traf = this.cityTraffic!;
    const p = this.cityPhysics;
    const wCfg = WEATHER_CONFIGS[this.currentWeather];
    const lang = this.saveManager.get().language;
    const isJaipur = world.cityId === 'jaipur_city';

    this.elapsedDriveSec += rawDt;
    this.audio.tickMusic(rawDt, true, p.nitroActive);
    this.saveTimer += rawDt;
    if (this.saveTimer >= 5.0) {
      this.saveTimer = 0;
      this.saveDriveProgress();
    }

    this.rearCrashCooldown = Math.max(0, this.rearCrashCooldown - rawDt);
    const onHit = (pos: THREE.Vector3, normal: THREE.Vector3, intensity: number, cause: string, isTraffic = false) => {
      this.particles.emitSparks(pos, normal, Math.round((isTraffic ? 10 : 6) + intensity * 10));
      this.cameraRig.addShake(intensity * (isTraffic ? 0.55 : 0.25));
      if (isTraffic) this.collisionFlash = Math.min(0.85, 0.22 + intensity * 0.55);
      this.audio.playCollision(intensity * (isTraffic ? 0.9 : 0.45));
      this.buzz(Math.round((isTraffic ? 40 : 20) + intensity * 60));
      if (isTraffic) this.nearMissStreak = 0;
      if (this.vehicleRig && isTraffic && intensity >= 0.34 && this.rearCrashCooldown <= 0) {
        this.rearCrashCooldown = 1.0;
        const armorMult = 1 - (this.saveManager.getCarUpgrades(this.currentCarSpec.id).armor - 1) * 0.12;
        this.vehicleLoader.applyImpactDamage(this.vehicleRig, 'front', intensity * 0.45 * armorMult);
        if (this.vehicleRig.damage.total >= 1.0) {
          this.handleWrecked(cause);
        }
      }
    };

    this.accumulator += rawDt;
    let steps = 0;
    while (this.accumulator >= FIXED_DT && steps < 6) {
      p.step(FIXED_DT, this.input, world, wCfg.gripMultiplier, (ev) => {
        onHit(ev.worldPos, ev.normal, ev.intensity, 'City building collision', false);
      });
      this.accumulator -= FIXED_DT;
      steps++;
    }

    world.update(rawDt);
    traf.update(rawDt, world);

    // Player vs City Traffic (auto-rickshaws, taxis, police!)
    this.cityNearMissCooldown = Math.max(0, this.cityNearMissCooldown - rawDt);
    const tc = traf.resolvePlayerCollision(p.x, p.z, p.speed);
    if (tc.hit) {
      p.x += tc.pushX;
      p.z += tc.pushZ;
      p.speed *= 0.65;
      p.syncTransform();
      onHit(new THREE.Vector3(p.x, p.y + 0.6, p.z), new THREE.Vector3(0, 1, 0), tc.intensity, 'City traffic crash', true);
    } else if (tc.nearMiss && this.cityNearMissCooldown <= 0) {
      this.cityNearMissCooldown = 1.2;
      this.nearMissCount++;
      this.nearMissStreak++;
      const cr = Math.min(450, 90 * Math.min(4, this.nearMissStreak));
      this.nearMissEarnedCr += cr;
      this.lastNearMissBonus = cr;
      this.saveManager.addCredits(cr);
      p.nitro = Math.min(1.0, p.nitro + 0.22);
      this.nearMissTimer = 1.6;
      this.nearMissDecayTimer = 6.0;
      this.audio.playNearMissChime(this.nearMissStreak);
      this.buzz(26);
    }

    this.nearMissTimer = Math.max(0, this.nearMissTimer - rawDt);
    this.nearMissDecayTimer = Math.max(0, this.nearMissDecayTimer - rawDt);
    if (this.nearMissDecayTimer <= 0) this.nearMissStreak = 0;
    this.alertTimer = Math.max(0, this.alertTimer - rawDt);
    this.collisionFlash = Math.max(0, this.collisionFlash - rawDt * 2.8);
    this.whiteFlash = Math.max(0, this.whiteFlash - rawDt * 3.2);

    // Sync car visuals
    const rig = this.vehicleRig;
    if (rig) {
      rig.root.position.copy(p.worldPos);
      rig.root.quaternion.copy(p.worldQuat);
      rig.bodyGroup.rotation.set(p.bodyPitch, 0, p.bodyRoll);
      rig.wheelPivots.fl.rotation.y = p.steerAngle;
      rig.wheelPivots.fr.rotation.y = p.steerAngle;
      rig.wheelSpinners.fl.rotation.x = -p.wheelSpin;
      rig.wheelSpinners.fr.rotation.x = -p.wheelSpin;
      rig.wheelSpinners.rl.rotation.x = -p.wheelSpin;
      rig.wheelSpinners.rr.rotation.x = -p.wheelSpin;
      rig.steeringWheel.rotation.z = p.steerAngle * 3.8;

      const hideCabin = this.cameraRig.mode === 'cockpit' && !this.cameraRig.forceLookBack && !this.cameraRig.orbitActive;
      for (const m of rig.exteriorCabinMeshes) m.visible = !hideCabin;
      for (const m of rig.cockpitOnlyMeshes) m.visible = hideCabin;
      this.vehicleLoader.setLightsState(rig, this.headlightsOn, this.input.brake > 0.1 || this.input.handbrake || p.gear === -1, wCfg.isNight);

      for (const flame of rig.nitroFlames) {
        flame.visible = p.nitroActive;
        if (p.nitroActive) {
          flame.scale.set(0.95, 0.95, 0.8 + Math.random() * 0.4);
          flame.getWorldPosition(this.tmpVecA);
          this.particles.emitNitroFlame(this.tmpVecA, p.spec.isElectric);
        }
      }

      const rearHalfTrack = p.spec.trackWidth * 0.5 * PLAYER_CAR_SCALE + 0.08;
      const rearZ = p.spec.wheelbase * 0.5 * PLAYER_CAR_SCALE;
      this.tmpVecA.set(-rearHalfTrack, 0.06, rearZ).applyQuaternion(p.worldQuat).add(p.worldPos);
      this.tmpVecB.set(rearHalfTrack, 0.06, rearZ).applyQuaternion(p.worldQuat).add(p.worldPos);
      this.tmpVecC.set(1, 0, 0).applyQuaternion(p.worldQuat);
      const skid = !p.airborne && (p.drifting || (this.input.brake > 0.7 && p.getSpeedKmh() > 65));
      this.skidMarks.emit(this.tmpVecA, this.tmpVecB, this.tmpVecC, skid);
      if (skid && !wCfg.isWet && !wCfg.isSnow) {
        this.particles.emitSmoke(this.tmpVecA, 0.9);
        this.particles.emitSmoke(this.tmpVecB, 0.9);
      }
      if (!p.airborne && (wCfg.isWet || wCfg.isSnow) && p.getSpeedKmh() > 50) {
        this.particles.emitSpray(this.tmpVecA, wCfg.isSnow ? 1.3 : 0.9);
        this.particles.emitSpray(this.tmpVecB, wCfg.isSnow ? 1.3 : 0.9);
      }
      if (rig.damage.total > 0.42 && Math.random() < 0.35) {
        this.tmpVecA.set(0, 0.72 * PLAYER_CAR_SCALE, -this.currentCarSpec.dimensions.length * 0.38 * PLAYER_CAR_SCALE).applyQuaternion(p.worldQuat).add(p.worldPos);
        this.particles.emitSmoke(this.tmpVecA, rig.damage.total > 0.72 ? 1.15 : 0.75);
      }

      this.dashUpdateTimer += rawDt;
      if (this.dashUpdateTimer >= 0.065) {
        this.dashUpdateTimer = 0;
        this.vehicleLoader.updateDashDisplay(rig, p.getSpeedKmh(), p.gear, p.rpm / Math.max(1000, p.spec.maxRpm));
      }
    }

    // 360° City Camera Follow (raised angle + telephoto FOV 49 + drag orbit!)
    const mode = this.cameraRig.mode;
    const lookBack = this.cameraRig.forceLookBack;
    const dirSign = lookBack ? -1 : 1;
    const fx = -Math.sin(p.yaw) * dirSign;
    const fz = -Math.cos(p.yaw) * dirSign;
    const speedFrac = THREE.MathUtils.clamp(p.getSpeedKmh() / 220, 0, 1);
    const carH = p.spec.dimensions.height * PLAYER_CAR_SCALE;

    if (this.cameraRig.orbitActive && !lookBack) {
      const dist = mode === 'chase_far' ? 10.2 : 7.8;
      const pitch = THREE.MathUtils.clamp(0.28 + this.cameraRig.orbitPitch, 0.06, 1.28);
      const totalYaw = p.yaw + this.cameraRig.orbitYaw;
      const horiz = Math.cos(pitch) * dist;
      this.tmpVecA.set(
        p.x + Math.sin(totalYaw) * horiz,
        p.y + Math.sin(pitch) * dist + carH * 0.56,
        p.z + Math.cos(totalYaw) * horiz
      );
      this.tmpVecB.set(p.x, p.y + carH * 0.54, p.z);
      this.cityCamPos.lerp(this.tmpVecA, Math.min(1, rawDt * 18));
      this.cityCamLook.lerp(this.tmpVecB, Math.min(1, rawDt * 22));
    } else if (mode === 'bumper' && !lookBack) {
      this.tmpVecA.set(p.x + fx * 1.9, p.y + Math.max(1.22, carH * 0.72), p.z + fz * 1.9);
      this.tmpVecB.set(p.x + fx * 26, p.y + Math.max(1.0, carH * 0.65), p.z + fz * 26);
      this.cityCamPos.copy(this.tmpVecA);
      this.cityCamLook.copy(this.tmpVecB);
    } else if (mode === 'cockpit' && !lookBack && rig) {
      rig.cockpitAnchor.getWorldPosition(this.tmpVecA);
      this.tmpVecB.set(p.x + fx * 28, this.tmpVecA.y - 0.10, p.z + fz * 28);
      this.cityCamPos.copy(this.tmpVecA);
      this.cityCamLook.copy(this.tmpVecB);
    } else {
      const dist = mode === 'chase_far' ? 10.8 : 7.8;
      const height = mode === 'chase_far' ? Math.max(5.0, carH + 2.2) : Math.max(3.65, carH + 1.15);
      this.tmpVecA.set(p.x - fx * (dist + speedFrac * 1.0), p.y + height + (p.airborne ? 0.5 : 0), p.z - fz * (dist + speedFrac * 1.0));
      this.tmpVecB.set(p.x + fx * 16, p.y + 1.05, p.z + fz * 16);
      this.cityCamPos.lerp(this.tmpVecA, Math.min(1, rawDt * (lookBack ? 24 : 9.5)));
      this.cityCamLook.lerp(this.tmpVecB, Math.min(1, rawDt * (lookBack ? 28 : 12)));
    }
    this.camera.position.copy(this.cityCamPos);
    this.camera.lookAt(this.cityCamLook);
    this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, 49 + speedFrac * 10 + (p.nitroActive ? 5.5 : 0), Math.min(1, rawDt * 8));
    this.camera.updateProjectionMatrix();

    // Lighting & Sky follow player
    this.envLoader.getSkyMesh().position.copy(p.worldPos);
    const elev = THREE.MathUtils.degToRad(wCfg.sunElevation);
    const azim = THREE.MathUtils.degToRad(wCfg.sunAzimuth);
    this.sunLight.position.set(
      p.x + Math.cos(elev) * Math.sin(azim) * 70,
      p.y + Math.sin(elev) * 70,
      p.z - Math.cos(elev) * Math.cos(azim) * 70
    );
    this.sunLight.target.position.copy(p.worldPos);

    this.particles.update(rawDt);
    this.weatherEffects.updateRain(rawDt, p.worldPos, Math.abs(p.speed), false);
    this.weatherEffects.updateSpeedLines(p.getSpeedKmh(), p.nitroActive, this.totalTimeSec);
    this.fxPass.uniforms.uSpeedNorm.value = THREE.MathUtils.clamp(p.getSpeedKmh() / 340, 0, 1);
    this.fxPass.uniforms.uNitro.value = p.nitroActive ? 1.0 : 0.0;
    this.fxPass.uniforms.uWhiteFlash.value = this.whiteFlash;

    const closestDist = traf.getClosestDistance(p.x, p.z);
    this.audio.update(p.getSpeedKmh(), p.rpm, p.spec.maxRpm, this.input.throttle, p.drifting, p.nitroActive, false, closestDist, true);

    const dmgPct = Math.round((this.vehicleRig?.damage.total ?? 0) * 100);
    const cityZone = world.getZoneAt(p.x, p.z);
    const signalState = world.getNearestSignalState(p.x, p.z, p.yaw);

    this.hud.update({
      speedKmh: p.getSpeedKmh(),
      rpm: p.rpm,
      redlineRpm: p.spec.redlineRpm,
      maxRpm: p.spec.maxRpm,
      gear: p.gear,
      throttle: this.input.throttle,
      brake: this.input.brake,
      steerAngle: p.steerAngle,
      nitro: p.nitro,
      nitroActive: p.nitroActive,
      drifting: p.drifting,
      slipstreaming: false,
      slipAngle: 0,
      airborne: p.airborne,
      airHeightM: p.y,
      lastJumpM: 0,
      jumpToastTimer: 0,
      alertText: this.alertText,
      alertKind: this.alertKind,
      alertTimer: this.alertTimer,
      inTunnel: false,
      headlightsOn: this.headlightsOn,
      distanceKm: p.distanceM / 1000,
      elapsedSeconds: this.elapsedDriveSec,
      timeRemainingSec: 0,
      knockoutTimerSec: 0,
      peakSpeedKmh: p.peakSpeedKmh,
      nearMissCount: this.nearMissCount,
      nearMissStreak: this.nearMissStreak,
      nearMissTimer: this.nearMissTimer,
      lastNearMissBonus: this.lastNearMissBonus,
      takedowns: 0,
      coinsCollected: 0,
      manualMode: false,
      fps: this.currentFps,
      damagePct: dmgPct,
      healthPct: Math.max(0, 100 - dmgPct),
      collisionFlash: this.collisionFlash,
      cameraMode: this.cameraRig.mode,
      highwayName: isJaipur ? 'JAIPUR CITY' : 'TOKYO CITY',
      highwayRegion: isJaipur ? 'PINK CITY' : 'SHIBUYA',
      carName: this.currentCarSpec.name,
      playMode: this.playMode,
      levelNumber: 0,
      levelName: cityZone,
      raceDistanceKm: 1,
      racePosition: 1,
      totalRacers: 1,
      leaderGapM: 0,
      raceDots: [],
      countdownVal: -1,
      perfectStartWindow: false,
      credits: this.saveManager.get().credits,
      weatherLabel: wCfg.label,
      musicEnabled: this.saveManager.get().musicEnabled,
      language: lang,
      cityZone,
      signalState,
    });
    this.hud.drawCityMinimap(world, p, traf);

    this.renderActiveFrame();
  }

  private bindEvents(): void {
    window.addEventListener('resize', () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
      this.composer.setSize(w, h);
      this.bloomPass.setSize(Math.max(1, Math.floor(w / 2)), Math.max(1, Math.floor(h / 2)));
      this.weatherEffects.resizeSpeedCanvas();
    });

    // 360° Free Orbit Camera drag on canvas while driving (never interferes with Garage OrbitControls or HUD touch buttons!)
    this.canvasEl.addEventListener('pointerdown', (e) => {
      if (this.mode !== 'driving' && this.mode !== 'countdown') return;
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      const now = performance.now();
      if (now - this.lastCanvasTapMs < 280) {
        this.cameraRig.resetOrbit();
        this.hud.setOrbitActive(false);
        this.lastCanvasTapMs = 0;
        return;
      }
      this.lastCanvasTapMs = now;
      this.orbitPointerId = e.pointerId;
      this.orbitLastX = e.clientX;
      this.orbitLastY = e.clientY;
      try { this.canvasEl.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    });
    this.canvasEl.addEventListener('pointermove', (e) => {
      if (this.orbitPointerId !== e.pointerId) return;
      if (this.mode !== 'driving' && this.mode !== 'countdown') {
        this.orbitPointerId = null;
        return;
      }
      const dx = e.clientX - this.orbitLastX;
      const dy = e.clientY - this.orbitLastY;
      if (Math.abs(dx) + Math.abs(dy) > 1.5) {
        this.lastCanvasTapMs = 0; // drag cancels double-tap reset
        this.orbitLastX = e.clientX;
        this.orbitLastY = e.clientY;
        this.cameraRig.addOrbit(-dx * 0.0068, dy * 0.0046);
        this.hud.setOrbitActive(true);
      }
    });
    const endOrbit = (e: PointerEvent) => {
      if (this.orbitPointerId === e.pointerId) this.orbitPointerId = null;
    };
    this.canvasEl.addEventListener('pointerup', endOrbit);
    this.canvasEl.addEventListener('pointercancel', endOrbit);

    window.addEventListener('keydown', (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
      this.keys.add(e.code);
      if (e.repeat) return;
      if (e.code === 'KeyC' && (this.mode === 'driving' || this.mode === 'countdown')) {
        this.cameraRig.cycleMode();
        this.hud.setOrbitActive(false);
      }
      else if (e.code === 'KeyU' && this.mode === 'driving') this.triggerUTurn();
      else if (e.code === 'KeyO' && (this.mode === 'driving' || this.mode === 'countdown')) {
        this.cameraRig.resetOrbit();
        this.hud.setOrbitActive(false);
      }
      else if (e.code === 'KeyH' && this.mode === 'driving') this.honkHorn();
      else if (e.code === 'KeyL' && this.mode === 'driving') this.headlightsOn = !this.headlightsOn;
      else if (e.code === 'KeyM' && this.mode === 'driving') this.toggleMusic();
      else if (e.code === 'KeyR' && (this.mode === 'driving' || this.mode === 'wrecked')) this.startSession(this.playMode);
      else if (e.code === 'KeyE' && this.mode === 'driving') this.shiftUpQueue = true;
      else if (e.code === 'KeyQ' && this.mode === 'driving') this.shiftDownQueue = true;
      else if ((e.code === 'Escape' || e.code === 'KeyP') && (this.mode === 'driving' || this.mode === 'countdown' || this.mode === 'paused')) this.togglePause();
    });

    window.addEventListener('keyup', (e) => { this.keys.delete(e.code); });
    window.addEventListener('beforeunload', () => this.saveDriveProgress());
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      this.deferredInstallPrompt = e as Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };
    });
    window.addEventListener('appinstalled', () => {
      this.deferredInstallPrompt = null;
      this.garageUI.hideInstallButton();
    });
  }

  public dispose(): void {
    cancelAnimationFrame(this.rafId);
    this.saveDriveProgress();
    this.disposeCityWorld();
    this.cityTextures?.dispose();
    this.streamer.dispose();
    this.traffic.dispose();
    this.rivals.dispose();
    this.pickups.dispose();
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
