import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import carsJson from '../config/cars.json';
import { HIGHWAYS } from '../config/highways';
import { QUALITY_LIST, QUALITY_PRESETS } from '../config/quality';
import { WEATHER_CONFIGS, WEATHER_LIST } from '../config/weather';
import type {
  CarId,
  CarSpec,
  GameMode,
  HighwayId,
  InputState,
  PaintSelection,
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
import { TrafficManager } from '../world/TrafficManager';

const CARS = carsJson as unknown as CarSpec[];
const FIXED_DT = 1 / 120;
const TRAFFIC_BASE_COUNTS: Record<TrafficDensity, number> = {
  empty: 0,
  light: 8,
  medium: 14,
  heavy: 22,
};
const TRAFFIC_LABELS: Record<TrafficDensity, string> = {
  empty: 'FREE',
  light: 'LIGHT',
  medium: 'MED',
  heavy: 'HEAVY',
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
  private physics!: VehiclePhysics;
  private vehicleRig!: VehicleRig;

  private hud: HUD;
  private garageUI: GarageUI;
  private pauseMenu: PauseMenu;
  private touchControls: TouchControls;

  private mode: GameMode = 'garage';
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
  private collisionFlash = 0;
  private fpsFrames = 0;
  private fpsClock = 0;
  private currentFps = 60;
  private dashUpdateTimer = 0;

  // Reusable scratch vectors (zero per-frame allocations)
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

    // WebGL2 Renderer with ACESFilmicToneMapping
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.setSize(window.innerWidth, window.innerHeight);

    this.camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.25, 1300);

    // Post-processing selective bloom pipeline
    this.composer = new EffectComposer(this.renderer);
    this.renderPass = new RenderPass(this.driveScene, this.camera);
    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      0.62,
      0.5,
      0.72
    );
    this.composer.addPass(this.renderPass);
    this.composer.addPass(this.bloomPass);

    // Core Lighting for Drive Scene
    this.sunLight = new THREE.DirectionalLight('#fff2dd', 1.6);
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

    // Subsystems
    this.textures = new ProceduralTextures(this.renderer.capabilities.getMaxAnisotropy());
    this.envLoader = new EnvironmentLoader(this.renderer);
    this.driveScene.add(this.envLoader.getSkyMesh());

    this.particles = new ParticleSystem(600);
    this.driveScene.add(this.particles.points);

    this.skidMarks = new SkidMarks();
    this.driveScene.add(this.skidMarks.mesh);

    this.weatherEffects = new WeatherEffects(speedCanvas, 1500);
    this.driveScene.add(this.weatherEffects.rainLines);

    this.garageScene = new GarageScene(this.camera, canvas);

    this.audio.setVolume(save.volume, save.muted);
    this.audio.setProfile(this.currentCarSpec.audioProfile);

    // UI overlays
    this.hud = new HUD(document.getElementById('hud-root')!, {
      onCycleCamera: () => this.cameraRig.cycleMode(),
      onCycleWeather: () => this.cycleWeather(),
      onCycleTraffic: () => this.cycleTraffic(),
      onCycleQuality: () => this.cycleQuality(),
      onToggleMute: () => this.toggleMute(),
      onToggleTransmission: () => this.toggleTransmission(),
      onPause: () => this.togglePause(),
    });

    this.garageUI = new GarageUI(document.getElementById('garage-root')!, CARS, save, {
      onSelectCar: (id) => void this.selectCar(id),
      onSelectHighway: (id) => this.selectHighway(id),
      onPaintChange: (paint) => this.applyPaint(paint),
      onInstallApp: () => void this.installApp(),
      onDrive: () => this.enterDriving(),
    });

    this.pauseMenu = new PauseMenu(document.getElementById('pause-root')!, {
      onResume: () => this.resumeDriving(),
      onResetCar: () => {
        this.resetCar();
        this.resumeDriving();
      },
      onRepairCar: () => {
        this.repairCar();
        this.resumeDriving();
      },
      onReturnToGarage: () => this.enterGarage(),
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

    // Physics
    this.physics = new VehiclePhysics(this.currentCarSpec);
    this.physics.manualMode = this.saveManager.get().manualTransmission;

    // Build initial highway & traffic
    this.buildHighwayWorld(this.currentHighwayId);
    this.setLoadingProgress(65);

    // Build initial supercar
    await this.loadCurrentCar();
    this.setLoadingProgress(88);

    // Apply initial quality & weather
    this.applyQuality(this.currentQuality);
    this.applyWeather(this.currentWeather);
    this.syncHUDLabels();

    // Activate 3D Garage first
    this.enterGarage();
    this.setLoadingProgress(100);

    setTimeout(() => {
      this.loadingOverlay.classList.add('hidden');
    }, 280);

    // Expose read-only state hook for runtime QA inspection
    (window as unknown as { __SHUTO_DEBUG__: unknown }).__SHUTO_DEBUG__ = {
      getMode: () => this.mode,
      getCar: () => this.currentCarSpec.id,
      getHighway: () => this.currentHighwayId,
      getSpeedKmh: () => Math.round(this.physics.getSpeedKmh()),
      getDistanceKm: () => Number((this.physics.distanceM / 1000).toFixed(3)),
      getS: () => this.physics.s,
      getFPS: () => this.currentFps,
      getActiveTraffic: () => this.traffic.pool.filter((v) => v.active).length,
      enterDriving: () => this.enterDriving(),
      enterGarage: () => this.enterGarage(),
      selectCar: (id: CarId) => this.selectCar(id),
      selectHighway: (id: HighwayId) => this.selectHighway(id),
      setWeather: (w: WeatherMode) => this.applyWeather(w),
      setQuality: (q: QualityPreset) => this.applyQuality(q),
      setCamera: (m: CameraRig['mode']) => { this.cameraRig.mode = m; },
      warpAhead: (ds: number) => {
        this.physics.s += ds;
        this.physics.prevS = this.physics.s;
        this.physics.speedForward = 98; // 352 km/h stress check!
        this.physics.updateWorldTransform(this.streamer.spline);
      },
    };

    this.lastFrameTime = performance.now();
    this.rafId = requestAnimationFrame(this.loop);
  }

  private setLoadingProgress(pct: number): void {
    this.loadingFill.style.width = `${pct}%`;
  }

  private buildHighwayWorld(highwayId: HighwayId): void {
    if (this.streamer) {
      this.driveScene.remove(this.streamer.root);
      this.streamer.dispose();
    }
    if (this.traffic) {
      this.driveScene.remove(this.traffic.root);
      this.traffic.dispose();
    }

    const hwConfig = HIGHWAYS[highwayId];
    const qCfg = QUALITY_PRESETS[this.currentQuality];
    const wCfg = WEATHER_CONFIGS[this.currentWeather];

    this.streamer = new HighwayStreamer(hwConfig, this.textures, wCfg.isWet, qCfg.propDensity);
    this.driveScene.add(this.streamer.root);

    this.traffic = new TrafficManager(hwConfig);
    this.driveScene.add(this.traffic.root);

    this.physics.reset(24, 0);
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
    this.saveManager.update({ selectedCar: id });
    await this.loadCurrentCar();
  }

  public selectHighway(id: HighwayId): void {
    if (id === this.currentHighwayId) return;
    this.currentHighwayId = id;
    this.saveManager.update({ selectedHighway: id });
    // Default each highway to its iconic signature weather on switch
    this.currentWeather = HIGHWAYS[id].defaultWeather;
    this.saveManager.update({ weather: this.currentWeather });
    this.buildHighwayWorld(id);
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
    this.garageUI.render(this.saveManager.get());
    this.garageUI.setVisible(true);
    this.weatherEffects.updateSpeedLines(0, false, 0);

    if (this.vehicleRig) {
      this.driveScene.remove(this.vehicleRig.root);
      this.vehicleRig.root.position.set(0, 0, 0);
      this.vehicleRig.root.quaternion.identity();
      this.vehicleRig.bodyGroup.quaternion.identity();
      for (const m of this.vehicleRig.exteriorCabinMeshes) {
        m.visible = true;
      }
      this.garageScene.carMount.add(this.vehicleRig.root);
      this.vehicleLoader.setLightsState(this.vehicleRig, true, false, true);
    }

    this.renderPass.scene = this.garageScene.scene;
    this.garageScene.activate(this.camera, this.driveScene.environment);
  }

  public enterDriving(): void {
    this.audio.unlock();
    this.mode = 'driving';
    this.garageScene.deactivate();
    this.garageUI.setVisible(false);
    this.pauseMenu.hide();
    this.hud.setVisible(true);
    this.touchControls.setDrivingVisible(true);

    this.elapsedDriveSec = 0;
    this.nearMissCount = 0;
    this.nearMissStreak = 0;
    this.nearMissTimer = 0;
    this.lastSavedDistanceKm = 0;
    this.physics.distanceM = 0;
    this.physics.peakSpeedKmh = 0;
    const safeLane = Math.max(0, this.streamer.config.lanes - 1);
    const startLat = this.streamer.spline.getLaneOffset(safeLane);
    this.physics.reset(24, startLat, 24);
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
  }

  private togglePause(): void {
    if (this.mode === 'driving') {
      this.mode = 'paused';
      this.saveDriveProgress();
      this.touchControls.setDrivingVisible(false);
      this.pauseMenu.show(this.saveManager.get());
    } else if (this.mode === 'paused') {
      this.resumeDriving();
    }
  }

  private resumeDriving(): void {
    this.mode = 'driving';
    this.pauseMenu.hide();
    this.touchControls.setDrivingVisible(true);
    this.lastFrameTime = performance.now();
  }

  private resetCar(): void {
    const safeLane = Math.max(0, this.streamer.config.lanes - 1);
    const safeLat = this.streamer.spline.getLaneOffset(safeLane);
    this.physics.reset(this.physics.s + 6, safeLat, 16);
    this.physics.updateWorldTransform(this.streamer.spline);
    this.repairCar();
    this.cameraRig.snapTo(this.camera, this.physics, this.vehicleRig);
    this.skidMarks.clear();
  }

  private repairCar(): void {
    if (this.vehicleRig) {
      this.vehicleLoader.repairVehicle(this.vehicleRig);
    }
  }

  private async installApp(): Promise<void> {
    if (this.deferredInstallPrompt) {
      await this.deferredInstallPrompt.prompt();
      await this.deferredInstallPrompt.userChoice;
      this.deferredInstallPrompt = null;
      return;
    }
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    if (isIOS) {
      window.alert('iPhone / iPad par install karne ke liye:\nSafari me Share button (↑) tap karein → "Add to Home Screen" choose karein!');
    } else {
      window.alert('Android par install karne ke liye:\nChrome menu (⋮) tap karein → "Install app" ya "Add to Home screen" choose karein!');
    }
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
      this.nearMissStreak
    );
  }

  private sampleInput(): void {
    const t = this.touchControls.state;
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0 || window.matchMedia('(pointer: coarse)').matches;
    const down = this.keys.has('KeyS') || this.keys.has('ArrowDown') || t.brake;
    const manualUp = this.keys.has('KeyW') || this.keys.has('ArrowUp') || t.gas;
    const up = manualUp || (isTouch && t.autoGas && !down);

    const left = this.keys.has('KeyA') || this.keys.has('ArrowLeft') || t.left;
    const right = this.keys.has('KeyD') || this.keys.has('ArrowRight') || t.right;
    const buttonSteer = (right ? 1 : 0) - (left ? 1 : 0);

    // Combine tilt steering cleanly with manual button/key override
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

    // FPS counter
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

    if (this.mode === 'paused') {
      this.audio.update(0, 0, 8000, 0, false, false, false, 999, false);
      this.renderActiveFrame();
      return;
    }

    // Active endless driving loop
    this.elapsedDriveSec += rawDt;
    this.saveTimer += rawDt;
    if (this.saveTimer >= 5.0) {
      this.saveTimer = 0;
      this.saveDriveProgress();
    }

    this.sampleInput();

    const wCfg = WEATHER_CONFIGS[this.currentWeather];
    const qCfg = QUALITY_PRESETS[this.currentQuality];

    // Fixed-timestep physics substeps (1/120s)
    this.accumulator += rawDt;
    let steps = 0;
    while (this.accumulator >= FIXED_DT && steps < 6) {
      this.physics.step(FIXED_DT, this.input, this.streamer.spline, wCfg.isWet);
      if (this.physics.shiftPopEvent) this.audio.playShiftPop();

      this.collision.resolve(
        this.physics,
        this.streamer.spline,
        this.traffic,
        (ev) => {
          this.particles.emitSparks(ev.worldPos, ev.normal, Math.round(10 + ev.intensity * 18));
          this.cameraRig.addShake(ev.intensity * 0.72);
          this.collisionFlash = Math.min(0.9, 0.3 + ev.intensity * 0.6);
          this.audio.playCollision(ev.intensity);
          this.nearMissStreak = 0;
          if (this.vehicleRig && ev.intensity > 0.18) {
            this.vehicleLoader.applyImpactDamage(this.vehicleRig, ev.zone, ev.intensity);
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

      this.accumulator -= FIXED_DT;
      steps++;
    }

    // Decay near-miss timers & collision flash
    this.nearMissTimer = Math.max(0, this.nearMissTimer - rawDt);
    this.nearMissDecayTimer = Math.max(0, this.nearMissDecayTimer - rawDt);
    if (this.nearMissDecayTimer <= 0) this.nearMissStreak = 0;
    this.collisionFlash = Math.max(0, this.collisionFlash - rawDt * 2.8);

    // Stream infinite road chunks ahead/behind player
    this.streamer.update(
      this.physics.s,
      this.physics.worldPos,
      qCfg.viewChunksAhead,
      qCfg.viewChunksBehind
    );

    // Update AI traffic
    this.traffic.update(rawDt, this.physics.s, this.streamer.spline, wCfg.isNight);

    // Update player supercar visual rig
    this.syncVehicleVisuals(rawDt, wCfg.isNight, wCfg.isWet);

    // Keep sky dome & shadow frustum centered on player
    this.envLoader.getSkyMesh().position.copy(this.physics.worldPos);
    const elev = THREE.MathUtils.degToRad(wCfg.sunElevation);
    const azim = THREE.MathUtils.degToRad(wCfg.sunAzimuth);
    this.sunLight.position.set(
      this.physics.worldPos.x + Math.cos(elev) * Math.sin(azim) * 70,
      this.physics.worldPos.y + Math.sin(elev) * 70,
      this.physics.worldPos.z - Math.cos(elev) * Math.cos(azim) * 70
    );
    this.sunLight.target.position.copy(this.physics.worldPos);

    // Smooth Tunnel lighting & exposure transition
    const inTunnel = this.physics.currentFrame.inTunnel;
    this.tunnelAmbientBoost = THREE.MathUtils.lerp(
      this.tunnelAmbientBoost,
      inTunnel ? 1.0 : 0.0,
      Math.min(1, rawDt * 3.5)
    );
    this.renderer.toneMappingExposure = wCfg.exposure + this.tunnelAmbientBoost * 0.24;
    this.ambientLight.intensity = wCfg.ambientIntensity + this.tunnelAmbientBoost * 0.45;

    // Particles, rain & speed lines
    this.particles.update(rawDt);
    this.weatherEffects.updateRain(rawDt, this.physics.worldPos, this.physics.speedForward, inTunnel);
    this.weatherEffects.updateSpeedLines(this.physics.getSpeedKmh(), this.physics.nitroActive, this.totalTimeSec);

    // Camera
    this.cameraRig.update(rawDt, this.camera, this.physics, this.vehicleRig);

    // Audio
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

    // HUD Telemetry update
    const hwCfg = HIGHWAYS[this.currentHighwayId];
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
      inTunnel,
      headlightsOn: this.headlightsOn,
      distanceKm: this.physics.distanceM / 1000,
      elapsedSeconds: this.elapsedDriveSec,
      peakSpeedKmh: this.physics.peakSpeedKmh,
      nearMissCount: this.nearMissCount,
      nearMissStreak: this.nearMissStreak,
      nearMissTimer: this.nearMissTimer,
      lastNearMissBonus: this.lastNearMissBonus,
      manualMode: this.physics.manualMode,
      fps: this.currentFps,
      damagePct: Math.round((this.vehicleRig?.damage.total ?? 0) * 100),
      collisionFlash: this.collisionFlash,
      cameraMode: this.cameraRig.mode,
      highwayName: hwCfg.name,
      highwayRegion: hwCfg.regionJp,
      carName: this.currentCarSpec.name,
    };
    this.hud.update(snap);

    // Subtle hood smoke when front end is heavily crashed
    if (this.vehicleRig && this.vehicleRig.damage.front > 0.42 && Math.random() < 0.35) {
      this.tmpVecA.set(0, 0.72, -this.currentCarSpec.dimensions.length * 0.38)
        .applyQuaternion(this.physics.worldQuat)
        .add(this.physics.worldPos);
      this.particles.emitSmoke(this.tmpVecA, 0.75);
    }

    this.renderActiveFrame();
  };

  private syncVehicleVisuals(dt: number, isNight: boolean, isWet: boolean): void {
    const rig = this.vehicleRig;
    const p = this.physics;
    rig.root.position.copy(p.worldPos);
    rig.root.quaternion.copy(p.worldQuat);
    rig.bodyGroup.quaternion.copy(p.getBodyLocalQuat());

    // Front wheel steer pivots & 4-wheel spin
    rig.wheelPivots.fl.rotation.y = p.visualSteerAngle;
    rig.wheelPivots.fr.rotation.y = p.visualSteerAngle;
    rig.wheelSpinners.fl.rotation.x = -p.wheelSpinAngle;
    rig.wheelSpinners.fr.rotation.x = -p.wheelSpinAngle;
    rig.wheelSpinners.rl.rotation.x = -p.wheelSpinAngle;
    rig.wheelSpinners.rr.rotation.x = -p.wheelSpinAngle;

    // Cockpit steering wheel rotation & unobstructed cockpit view toggle
    rig.steeringWheel.rotation.z = p.visualSteerAngle * 2.4;
    const hideCabin = this.cameraRig.mode === 'cockpit';
    for (const m of rig.exteriorCabinMeshes) {
      m.visible = !hideCabin;
    }

    // Brake rotor glowing warmth
    for (const m of rig.brakeDiscMaterials) {
      m.emissiveIntensity = p.brakeTemp * 1.65;
    }

    // Headlights / Brake lights
    this.vehicleLoader.setLightsState(rig, this.headlightsOn, p.brake > 0.1 || this.input.handbrake, isNight || p.currentFrame.inTunnel);

    // Exhaust Nitro Flame Cones + embers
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

    // Rear tire skid marks, smoke & wet rain spray
    const rearHalfTrack = p.spec.trackWidth * 0.5 + 0.08;
    const rearZ = p.spec.wheelbase * 0.5;
    this.tmpVecA.set(-rearHalfTrack, 0.06, rearZ).applyQuaternion(p.worldQuat).add(p.worldPos);
    this.tmpVecB.set(rearHalfTrack, 0.06, rearZ).applyQuaternion(p.worldQuat).add(p.worldPos);
    this.tmpVecC.set(1, 0, 0).applyQuaternion(p.worldQuat);

    const skidActive = p.drifting || (p.brake > 0.75 && p.getSpeedKmh() > 80);
    this.skidMarks.emit(this.tmpVecA, this.tmpVecB, this.tmpVecC, skidActive);
    if (skidActive && !isWet) {
      this.particles.emitSmoke(this.tmpVecA, 1.0);
      this.particles.emitSmoke(this.tmpVecB, 1.0);
    }
    if (isWet && p.getSpeedKmh() > 65 && !p.currentFrame.inTunnel) {
      this.particles.emitSpray(this.tmpVecA, 1);
      this.particles.emitSpray(this.tmpVecB, 1);
    }

    // Update cockpit digital dashboard canvas at ~15 Hz
    this.dashUpdateTimer += dt;
    if (this.dashUpdateTimer >= 0.065) {
      this.dashUpdateTimer = 0;
      this.vehicleLoader.updateDashDisplay(
        rig,
        p.getSpeedKmh(),
        p.gear,
        p.rpm / Math.max(1000, p.spec.maxRpm)
      );
    }
  }

  private renderActiveFrame(): void {
    const qCfg = QUALITY_PRESETS[this.currentQuality];
    if (qCfg.bloom) {
      this.composer.render();
    } else {
      this.renderer.render(this.renderPass.scene, this.camera);
    }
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
      if (e.code === 'KeyC' && this.mode === 'driving') this.cameraRig.cycleMode();
      else if (e.code === 'KeyL' && this.mode === 'driving') this.headlightsOn = !this.headlightsOn;
      else if (e.code === 'KeyR' && this.mode === 'driving') this.resetCar();
      else if (e.code === 'KeyE' && this.mode === 'driving') this.shiftUpQueue = true;
      else if (e.code === 'KeyQ' && this.mode === 'driving') this.shiftDownQueue = true;
      else if ((e.code === 'Escape' || e.code === 'KeyP') && (this.mode === 'driving' || this.mode === 'paused')) {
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
