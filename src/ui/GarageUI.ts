import type { CarId, CarSpec, CarUpgrades, GarageBackdrop, HighwayId, PaintFinish, PaintSelection, PlayMode, SaveData, SpoilerStyle, SteeringMode, TrafficDensity, WeatherMode } from '../types';
import { HIGHWAY_LIST } from '../config/highways';
import { LEVELS } from '../config/levels';
import { ACHIEVEMENTS } from '../config/achievements';
import { WEATHER_CONFIGS, WEATHER_LIST } from '../config/weather';
import { getUpgradeCost } from '../storage/SaveManager';
import { tr } from '../config/i18n';

const PAINT_SWATCHES = ['#1759d6', '#ff5a14', '#24c45c', '#edf2f7', '#d92828', '#f2b705', '#15181f', '#06b6d4'];
const UNDERGLOW_SWATCHES = ['', '#00e5ff', '#ff2a6d', '#22c55e', '#f59e0b', '#a855f7'];
const CALIPER_SWATCHES = ['#f2b705', '#ff5a14', '#ef4444', '#00d4ff', '#22c55e', '#f5f7fb'];
const WHEEL_SWATCHES = ['#18191e', '#2f3542', '#9ca5b5', '#c9a15d'];
const FINISH_OPTIONS: { id: PaintFinish; label: string }[] = [
  { id: 'metallic', label: 'Metal' },
  { id: 'pearlescent', label: 'Pearl' },
  { id: 'matte', label: 'Matte' },
];
const SPOILER_OPTIONS: { id: SpoilerStyle; label: string }[] = [
  { id: 'default', label: 'Std' },
  { id: 'gt_wing', label: 'GT Wing' },
  { id: 'ducktail', label: 'Low' },
  { id: 'none', label: 'None' },
];

type GarageTab = 'levels' | 'cars' | 'modes' | 'trophies';

export interface GarageUICallbacks {
  onSelectCar: (id: CarId) => void;
  onBuyCar: (id: CarId, price: number) => boolean;
  onBuyUpgrade: (id: CarId, stat: keyof CarUpgrades) => boolean;
  onSelectHighway: (id: HighwayId) => void;
  onSelectWeather: (w: WeatherMode) => void;
  onSelectTraffic: (t: TrafficDensity) => void;
  onSelectLevel: (level: number) => void;
  onPaintChange: (paint: PaintSelection) => void;
  onBackdropChange: (b: GarageBackdrop) => void;
  onRevEngine: () => void;
  onToggleLang: () => void;
  onInstallApp: () => void;
  onStartPlay: (mode: PlayMode) => void;
  onStartKashmir: () => void;
  onStartJungle: () => void;
  onSteeringMode: (m: SteeringMode) => void;
}

export class GarageUI {
  private root: HTMLElement;
  private layer: HTMLElement;
  private cars: CarSpec[];
  private cb: GarageUICallbacks;
  private currentCar: CarSpec;
  private currentHighway: HighwayId;
  private currentPaint: PaintSelection;
  private activeTab: GarageTab = 'levels';
  private showInstallBtn = true;

  constructor(container: HTMLElement, cars: CarSpec[], save: SaveData, cb: GarageUICallbacks) {
    this.root = container;
    this.cars = cars;
    this.cb = cb;
    this.currentCar = cars.find((c) => c.id === save.selectedCar) ?? cars[0];
    this.currentHighway = save.selectedHighway;
    this.currentPaint = this.defaultPaintFor(save, this.currentCar);

    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.matchMedia('(display-mode: fullscreen)').matches ||
      (navigator as unknown as { standalone?: boolean }).standalone === true;
    const isNative = Boolean(
      (window as unknown as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor?.isNativePlatform?.()
    );
    this.showInstallBtn = !standalone && !isNative;

    this.root.innerHTML = `<div class="garage-layer" id="garage-layer"></div>`;
    this.layer = this.root.querySelector('#garage-layer')!;
    this.render(save);
  }

  public setActiveTab(tab: GarageTab): void {
    this.activeTab = tab;
  }

  private defaultPaintFor(save: SaveData, car: CarSpec): PaintSelection {
    return save.carPaints[car.id] ?? {
      color: car.defaultColor,
      finish: car.defaultFinish,
      caliperColor: car.defaultCaliper,
      wheelTint: car.defaultWheelTint,
      underglowColor: '',
      windowTint: 0.86,
      spoilerStyle: 'default',
      racingStripe: car.archetype === 'muscle_gt',
    };
  }

  public setVisible(visible: boolean): void {
    this.layer.classList.toggle('hidden', !visible);
  }

  public hideInstallButton(): void {
    this.showInstallBtn = false;
    this.layer.querySelector('#garage-install-btn')?.remove();
  }

  public render(save: SaveData): void {
    const lang = save.language;
    const c = this.currentCar;
    const isUnlocked = save.unlockedCars.includes(c.id) || c.priceCredits === 0;
    const canAfford = save.credits >= c.priceCredits;
    const selLevel = LEVELS.find((l) => l.level === save.selectedLevel) ?? LEVELS[0];
    const carIdx = Math.max(0, this.cars.findIndex((item) => item.id === c.id));

    this.layer.innerHTML = `
      <div class="garage-header">
        <div class="garage-brand">
          <h1>SHUTO<span>HORIZON</span></h1>
          <p>v17 • Big Cars +25% • 360° Cam • U-Turn • RJ25 • Jungle • ${this.cars.length} Cars</p>
        </div>
        <div class="garage-header-right">
          <button class="install-app-btn subtle" id="garage-lang-btn" type="button">${lang === 'hi' ? 'हिंदी' : 'EN'}</button>
          <button class="install-app-btn subtle" id="garage-rev-btn" type="button">🔊 REV</button>
          ${this.showInstallBtn ? `<button class="install-app-btn" id="garage-install-btn" type="button">⬇ Install</button>` : ''}
          <div class="garage-lifetime-card">
            <div class="hud-stat">
              <span class="hud-stat-label">${tr(lang, 'credits')}</span>
              <span class="hud-stat-value accent">CR ${save.credits.toLocaleString()}</span>
            </div>
            <div class="hud-stat">
              <span class="hud-stat-label">Lv</span>
              <span class="hud-stat-value">${save.unlockedLevel}/10</span>
            </div>
            <div class="hud-stat">
              <span class="hud-stat-label">${tr(lang, 'wins')}</span>
              <span class="hud-stat-value">${save.totalWins}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="garage-mid">
        <div class="garage-panel compact-hub">
          <div class="hub-tabs quad">
            <button type="button" class="hub-tab-btn ${this.activeTab === 'levels' ? 'active' : ''}" data-tab="levels">LEVELS</button>
            <button type="button" class="hub-tab-btn ${this.activeTab === 'cars' ? 'active' : ''}" data-tab="cars">CARS (${this.cars.length})</button>
            <button type="button" class="hub-tab-btn ${this.activeTab === 'modes' ? 'active' : ''}" data-tab="modes">MODES</button>
            <button type="button" class="hub-tab-btn ${this.activeTab === 'trophies' ? 'active' : ''}" data-tab="trophies">🏆 ${save.unlockedAchievements.length}/${ACHIEVEMENTS.length}</button>
          </div>

          <div class="hub-content">
            ${this.activeTab === 'levels' ? this.renderLevelsTab(save) : ''}
            ${this.activeTab === 'cars' ? this.renderCarsTab(save, isUnlocked, canAfford) : ''}
            ${this.activeTab === 'modes' ? this.renderModesTab(save) : ''}
            ${this.activeTab === 'trophies' ? this.renderTrophiesTab(save) : ''}
          </div>
        </div>
      </div>

      <div class="garage-footer">
        <div class="garage-selected-strip">
          <div style="display:flex;align-items:center;gap:6px;">
            <button type="button" class="bg-pill" id="footer-prev-car" title="Previous Car">◀</button>
            <span class="sel-car-name">${c.name} <small style="opacity:0.65;font-weight:500;">(${carIdx + 1}/${this.cars.length})</small></span>
            <button type="button" class="bg-pill" id="footer-next-car" title="Next Car">▶</button>
          </div>
          <span class="sel-car-meta">${c.drivetrain} • ${c.topSpeedKmh} km/h • ${isUnlocked ? tr(lang, 'ready') : `${c.priceCredits.toLocaleString()} CR`}</span>
        </div>
        <div class="garage-cta-group">
          ${(['studio', 'rooftop', 'daylight'] as GarageBackdrop[]).map((b) => `
            <button type="button" class="bg-pill ${save.garageBackdrop === b ? 'active' : ''}" data-backdrop="${b}">${b === 'studio' ? 'DARK' : b === 'rooftop' ? 'SUNSET' : 'DAY'}</button>
          `).join('')}
          ${isUnlocked ? `
            <button type="button" class="city-cta-btn" id="footer-kashmir-btn" style="background:linear-gradient(135deg,#2b6cb0,#0f172a);border:1px solid #93c5fd;color:#fff;">🏔 KASHMIR</button>
            <button type="button" class="city-cta-btn" id="footer-jungle-btn" style="background:linear-gradient(135deg,#3f6212,#14532d);border:1px solid #bef264;color:#fff;">🌴 JUNGLE</button>
            <button type="button" class="city-cta-btn tokyo" id="footer-tokyo-btn">🗼 ${tr(lang, 'tokyoCity')}</button>
            <button type="button" class="city-cta-btn jaipur" id="footer-jaipur-btn">🏰 ${tr(lang, 'jaipurCity')}</button>
          ` : ''}
          ${
            !isUnlocked
              ? `<button type="button" class="drive-cta-btn ${canAfford ? 'buy' : 'locked'}" id="garage-buy-btn" ${canAfford ? '' : 'disabled'}>${tr(lang, 'buyBtn')} ${c.priceCredits.toLocaleString()} CR</button>`
              : this.activeTab === 'modes'
                ? `<button type="button" class="drive-cta-btn" id="garage-free-btn">${tr(lang, 'freeDriveBtn')}</button>`
                : `<button type="button" class="drive-cta-btn" id="garage-race-btn">${tr(lang, 'raceBtn')} ${selLevel.level} →</button>`
          }
        </div>
      </div>
    `;

    this.bindHandlers(save);
  }

  private renderLevelsTab(save: SaveData): string {
    const lang = save.language;
    const sel = LEVELS.find((l) => l.level === save.selectedLevel) ?? LEVELS[0];
    return `
      <div class="level-grid">
        ${LEVELS.map((lv) => {
          const unlocked = lv.level <= save.unlockedLevel;
          const active = lv.level === save.selectedLevel;
          const stars = save.levelBestStars[lv.level] ?? 0;
          const starStr = stars > 0 ? '★'.repeat(stars) + '☆'.repeat(3 - stars) : '';
          return `
            <button type="button" class="level-cell ${active ? 'active' : ''} ${unlocked ? '' : 'locked'}" data-level="${lv.level}" ${unlocked ? '' : 'disabled'}>
              <div class="lv-num">${unlocked ? `L${lv.level}` : `🔒`}</div>
              <div class="lv-city">${lv.cityTag}</div>
              <div class="lv-stars">${starStr || `${lv.distanceKm}km`}</div>
            </button>
          `;
        }).join('')}
      </div>
      <div class="level-detail-box">
        <div class="ld-top">
          <strong>Level ${sel.level}: ${sel.name}</strong>
          <span class="ld-reward">+${sel.rewardCredits.toLocaleString()} CR</span>
        </div>
        <div class="ld-meta">${sel.cityTag} • ${WEATHER_CONFIGS[sel.weather].label} • ${sel.distanceKm} km • ${sel.rivalCount} Rivals</div>
        <div class="mission-list compact">
          ${sel.missions.map((m) => {
            const done = save.completedMissions.includes(m.id);
            return `<div class="mission-row ${done ? 'done' : ''}"><span>${done ? '✓' : '○'} ${lang === 'hi' ? m.labelHi : m.labelEn}</span><span>+${m.rewardCredits} CR</span></div>`;
          }).join('')}
        </div>
      </div>
    `;
  }

  private renderCarsTab(save: SaveData, isUnlocked: boolean, canAfford: boolean): string {
    const lang = save.language;
    const c = this.currentCar;
    const up = save.carUpgrades[c.id] ?? { engine: 1, nitro: 1, grip: 1, armor: 1 };
    return `
      <div class="car-list-grid">
        ${this.cars.map((car) => {
          const owned = save.unlockedCars.includes(car.id) || car.priceCredits === 0;
          const active = car.id === c.id;
          return `
            <button type="button" class="car-mini-card ${active ? 'active' : ''} ${owned ? '' : 'locked'}" data-car="${car.id}">
              <div class="cmc-top"><span class="cmc-dot" style="background:${car.defaultColor}"></span><span class="cmc-brand">${car.brand}</span></div>
              <div class="cmc-name">${car.name}</div>
              <div class="cmc-meta">${car.topSpeedKmh} km/h • ${owned ? tr(lang, 'owned') : `${car.priceCredits.toLocaleString()} CR`}</div>
            </button>
          `;
        }).join('')}
      </div>

      ${isUnlocked ? `
        <div class="custom-group">
          <div class="panel-eyebrow">${tr(lang, 'upgrades')}</div>
          <div class="upgrade-grid">
            ${(['engine', 'nitro', 'grip', 'armor'] as (keyof CarUpgrades)[]).map((stat) => {
              const lv = up[stat];
              const cost = getUpgradeCost(lv);
              const affordable = lv < 5 && save.credits >= cost;
              return `
                <button type="button" class="upg-btn ${lv >= 5 ? 'max' : affordable ? '' : 'locked'}" data-upgrade="${stat}" ${lv >= 5 || !affordable ? 'disabled' : ''}>
                  <span class="upg-name">${stat.toUpperCase()}</span>
                  <span class="upg-pips">${'■'.repeat(lv)}${'□'.repeat(5 - lv)}</span>
                  <span class="upg-cost">${lv >= 5 ? 'MAX' : `${cost} CR`}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <div class="custom-group">
          <div class="panel-eyebrow">${tr(lang, 'paint')}</div>
          <div class="swatch-row">
            ${PAINT_SWATCHES.map((hex) => `<button type="button" class="swatch-btn ${this.currentPaint.color.toLowerCase() === hex ? 'active' : ''}" data-paint="${hex}" style="background:${hex}"></button>`).join('')}
          </div>
          <div class="seg-row">
            ${FINISH_OPTIONS.map((f) => `<button type="button" class="seg-btn ${this.currentPaint.finish === f.id ? 'active' : ''}" data-finish="${f.id}">${f.label}</button>`).join('')}
            <button type="button" class="seg-btn ${this.currentPaint.racingStripe ? 'active' : ''}" id="toggle-stripe-btn">Stripe</button>
          </div>
          <div class="panel-eyebrow" style="margin-top:6px">${tr(lang, 'underglow')} & ${tr(lang, 'spoiler')}</div>
          <div class="swatch-row">
            ${UNDERGLOW_SWATCHES.map((hex) => `<button type="button" class="swatch-btn sm ${this.currentPaint.underglowColor === hex ? 'active' : ''}" data-glow="${hex}" style="background:${hex || '#222'}" title="${hex || 'Off'}">${hex ? '' : '×'}</button>`).join('')}
            ${CALIPER_SWATCHES.slice(0, 4).map((hex) => `<button type="button" class="swatch-btn sm ${this.currentPaint.caliperColor.toLowerCase() === hex ? 'active' : ''}" data-caliper="${hex}" style="background:${hex}"></button>`).join('')}
            ${WHEEL_SWATCHES.slice(0, 2).map((hex) => `<button type="button" class="swatch-btn sm ${this.currentPaint.wheelTint.toLowerCase() === hex ? 'active' : ''}" data-wheel="${hex}" style="background:${hex}"></button>`).join('')}
          </div>
          <div class="seg-row">
            ${SPOILER_OPTIONS.map((sp) => `<button type="button" class="seg-btn ${this.currentPaint.spoilerStyle === sp.id ? 'active' : ''}" data-spoiler="${sp.id}">${sp.label}</button>`).join('')}
          </div>
        </div>
      ` : `
        <div class="unlock-note">${canAfford ? 'Ready to purchase with credits!' : `Win races to earn ${(c.priceCredits - save.credits).toLocaleString()} more CR.`}</div>
      `}
    `;
  }

  private renderModesTab(save: SaveData): string {
    const lang = save.language;
    const sm = save.steeringMode ?? 'buttons';
    return `
      <div class="panel-eyebrow">Open City Maps (Bypass • Bazaar • Gali • Red Lights)</div>
      <div class="city-launch-row">
        <button type="button" class="city-cta-btn tokyo wide" id="mode-tokyo-btn">🗼 ${tr(lang, 'tokyoCity')}<small>Shibuya • Tower • Neon</small></button>
        <button type="button" class="city-cta-btn jaipur wide" id="mode-jaipur-btn">🏰 ${tr(lang, 'jaipurCity')}<small>Hawa Mahal • Johari Bazaar</small></button>
      </div>
      <div class="panel-eyebrow" style="margin-top:8px">${tr(lang, 'steerMode')}</div>
      <div class="seg-row" style="margin-bottom:8px">
        <button type="button" class="seg-btn ${sm === 'buttons' ? 'active' : ''}" data-gsteer="buttons">${tr(lang, 'btnMode')}</button>
        <button type="button" class="seg-btn ${sm === 'tilt' ? 'active' : ''}" data-gsteer="tilt">📱 ${tr(lang, 'tiltMode')}</button>
        <button type="button" class="seg-btn ${sm === 'wheel' ? 'active' : ''}" data-gsteer="wheel">🎡 ${tr(lang, 'wheelMode')}</button>
      </div>
      <div class="panel-eyebrow">Quick Race Modes</div>
      <div class="seg-row" style="margin-bottom:8px">
        <button type="button" class="mode-cta-btn" id="mode-time-btn">⏱ ${tr(lang, 'timeAttackBtn')}</button>
        <button type="button" class="mode-cta-btn ko" id="mode-ko-btn">💀 ${tr(lang, 'knockoutBtn')}</button>
      </div>
      <div class="panel-eyebrow">Select Highway / Biome</div>
      <div class="hw-list">
        ${HIGHWAY_LIST.map((hw) => `
          <button type="button" class="hw-btn ${hw.id === this.currentHighway ? 'active' : ''}" data-hw="${hw.id}">
            <div class="hw-btn-top"><span>${hw.name}</span><span class="hw-btn-jp">${hw.regionLabel}</span></div>
          </button>`).join('')}
      </div>
      <div class="panel-eyebrow" style="margin-top:8px">Weather</div>
      <div class="seg-grid">
        ${WEATHER_LIST.map((w) => `<button type="button" class="seg-btn ${save.weather === w ? 'active' : ''}" data-weather="${w}">${WEATHER_CONFIGS[w].label}</button>`).join('')}
      </div>
      <div class="panel-eyebrow" style="margin-top:8px">Traffic Density</div>
      <div class="seg-row">
        ${(['empty', 'light', 'medium', 'heavy'] as TrafficDensity[]).map((t) => `<button type="button" class="seg-btn ${save.trafficDensity === t ? 'active' : ''}" data-traffic="${t}">${t === 'empty' ? 'Off' : t === 'light' ? 'Low' : t === 'medium' ? 'Med' : 'High'}</button>`).join('')}
      </div>
    `;
  }

  private renderTrophiesTab(save: SaveData): string {
    const lang = save.language;
    return `
      <div class="trophy-list">
        ${ACHIEVEMENTS.map((a) => {
          const got = save.unlockedAchievements.includes(a.id);
          return `
            <div class="trophy-row ${got ? 'got' : ''}">
              <span class="tr-ico">${got ? a.icon : '🔒'}</span>
              <div class="tr-info">
                <strong>${lang === 'hi' ? a.titleHi : a.titleEn}</strong>
                <span>${lang === 'hi' ? a.descHi : a.descEn}</span>
              </div>
              <span class="tr-rew">+${a.rewardCredits} CR</span>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  private bindHandlers(save: SaveData): void {
    this.layer.querySelector('#garage-install-btn')?.addEventListener('click', this.cb.onInstallApp);
    this.layer.querySelector('#garage-rev-btn')?.addEventListener('click', this.cb.onRevEngine);
    this.layer.querySelector('#garage-lang-btn')?.addEventListener('click', () => {
      this.cb.onToggleLang();
      this.render({ ...save, language: save.language === 'en' ? 'hi' : 'en' });
    });
    this.layer.querySelectorAll('[data-backdrop]').forEach((el) => {
      el.addEventListener('click', () => {
        const b = el.getAttribute('data-backdrop') as GarageBackdrop;
        this.cb.onBackdropChange(b);
        this.render({ ...save, garageBackdrop: b });
      });
    });
    this.layer.querySelectorAll('[data-tab]').forEach((el) => {
      el.addEventListener('click', () => {
        this.activeTab = el.getAttribute('data-tab') as GarageTab;
        this.render(save);
      });
    });
    this.layer.querySelectorAll('[data-level]').forEach((el) => {
      el.addEventListener('click', () => {
        const lv = parseInt(el.getAttribute('data-level')!, 10);
        this.cb.onSelectLevel(lv);
        this.render({ ...save, selectedLevel: lv });
      });
    });
    this.layer.querySelectorAll('[data-car]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.getAttribute('data-car') as CarId;
        const next = this.cars.find((car) => car.id === id);
        if (!next) return;
        this.currentCar = next;
        this.currentPaint = this.defaultPaintFor(save, next);
        this.cb.onSelectCar(id);
        this.render(save);
      });
    });
    this.layer.querySelectorAll('[data-upgrade]').forEach((el) => {
      el.addEventListener('click', () => {
        const stat = el.getAttribute('data-upgrade') as keyof CarUpgrades;
        if (this.cb.onBuyUpgrade(this.currentCar.id, stat)) this.render(save);
      });
    });
    this.layer.querySelectorAll('[data-hw]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.getAttribute('data-hw') as HighwayId;
        this.currentHighway = id;
        this.cb.onSelectHighway(id);
        this.render(save);
      });
    });
    this.layer.querySelectorAll('[data-weather]').forEach((el) => {
      el.addEventListener('click', () => {
        const w = el.getAttribute('data-weather') as WeatherMode;
        this.cb.onSelectWeather(w);
        this.render({ ...save, weather: w });
      });
    });
    this.layer.querySelectorAll('[data-traffic]').forEach((el) => {
      el.addEventListener('click', () => {
        const t = el.getAttribute('data-traffic') as TrafficDensity;
        this.cb.onSelectTraffic(t);
        this.render({ ...save, trafficDensity: t });
      });
    });
    this.layer.querySelectorAll('[data-paint]').forEach((el) => {
      el.addEventListener('click', () => {
        this.currentPaint = { ...this.currentPaint, color: el.getAttribute('data-paint')! };
        this.cb.onPaintChange(this.currentPaint);
        this.render(save);
      });
    });
    this.layer.querySelectorAll('[data-glow]').forEach((el) => {
      el.addEventListener('click', () => {
        this.currentPaint = { ...this.currentPaint, underglowColor: el.getAttribute('data-glow')! };
        this.cb.onPaintChange(this.currentPaint);
        this.render(save);
      });
    });
    this.layer.querySelectorAll('[data-spoiler]').forEach((el) => {
      el.addEventListener('click', () => {
        this.currentPaint = { ...this.currentPaint, spoilerStyle: el.getAttribute('data-spoiler') as SpoilerStyle };
        this.cb.onPaintChange(this.currentPaint);
        this.render(save);
      });
    });
    this.layer.querySelector('#toggle-stripe-btn')?.addEventListener('click', () => {
      this.currentPaint = { ...this.currentPaint, racingStripe: !this.currentPaint.racingStripe };
      this.cb.onPaintChange(this.currentPaint);
      this.render(save);
    });
    this.layer.querySelectorAll('[data-finish]').forEach((el) => {
      el.addEventListener('click', () => {
        this.currentPaint = { ...this.currentPaint, finish: el.getAttribute('data-finish') as PaintFinish };
        this.cb.onPaintChange(this.currentPaint);
        this.render(save);
      });
    });
    this.layer.querySelectorAll('[data-caliper]').forEach((el) => {
      el.addEventListener('click', () => {
        this.currentPaint = { ...this.currentPaint, caliperColor: el.getAttribute('data-caliper')! };
        this.cb.onPaintChange(this.currentPaint);
        this.render(save);
      });
    });
    this.layer.querySelectorAll('[data-wheel]').forEach((el) => {
      el.addEventListener('click', () => {
        this.currentPaint = { ...this.currentPaint, wheelTint: el.getAttribute('data-wheel')! };
        this.cb.onPaintChange(this.currentPaint);
        this.render(save);
      });
    });
    this.layer.querySelector('#garage-buy-btn')?.addEventListener('click', () => {
      if (this.cb.onBuyCar(this.currentCar.id, this.currentCar.priceCredits)) this.render(save);
    });
    this.layer.querySelector('#garage-race-btn')?.addEventListener('click', () => this.cb.onStartPlay('race'));
    this.layer.querySelector('#garage-free-btn')?.addEventListener('click', () => this.cb.onStartPlay('freeroam'));
    this.layer.querySelector('#mode-time-btn')?.addEventListener('click', () => this.cb.onStartPlay('time_attack'));
    this.layer.querySelector('#mode-ko-btn')?.addEventListener('click', () => this.cb.onStartPlay('knockout'));
    const cycleCar = (delta: number) => {
      const idx = Math.max(0, this.cars.findIndex((item) => item.id === this.currentCar.id));
      const next = this.cars[(idx + delta + this.cars.length) % this.cars.length];
      this.currentCar = next;
      this.currentPaint = this.defaultPaintFor(save, next);
      this.cb.onSelectCar(next.id);
      this.render(save);
    };
    this.layer.querySelector('#footer-prev-car')?.addEventListener('click', () => cycleCar(-1));
    this.layer.querySelector('#footer-next-car')?.addEventListener('click', () => cycleCar(1));
    this.layer.querySelector('#footer-kashmir-btn')?.addEventListener('click', () => this.cb.onStartKashmir());
    this.layer.querySelector('#footer-jungle-btn')?.addEventListener('click', () => this.cb.onStartJungle());
    this.layer.querySelector('#footer-tokyo-btn')?.addEventListener('click', () => this.cb.onStartPlay('tokyo_city'));
    this.layer.querySelector('#footer-jaipur-btn')?.addEventListener('click', () => this.cb.onStartPlay('jaipur_city'));
    this.layer.querySelector('#mode-tokyo-btn')?.addEventListener('click', () => this.cb.onStartPlay('tokyo_city'));
    this.layer.querySelector('#mode-jaipur-btn')?.addEventListener('click', () => this.cb.onStartPlay('jaipur_city'));
    this.layer.querySelectorAll('[data-gsteer]').forEach((el) => {
      el.addEventListener('click', () => {
        const m = el.getAttribute('data-gsteer') as SteeringMode;
        this.cb.onSteeringMode(m);
        this.render({ ...save, steeringMode: m });
      });
    });
  }
}
