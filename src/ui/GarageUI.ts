import type { CarId, CarSpec, HighwayId, PaintFinish, PaintSelection, PlayMode, SaveData, TrafficDensity, WeatherMode } from '../types';
import { HIGHWAY_LIST } from '../config/highways';
import { LEVELS } from '../config/levels';
import { WEATHER_CONFIGS, WEATHER_LIST } from '../config/weather';

const PAINT_SWATCHES = ['#1759d6', '#ff5a14', '#24c45c', '#edf2f7', '#d92828', '#f2b705', '#15181f', '#06b6d4'];
const CALIPER_SWATCHES = ['#f2b705', '#ff5a14', '#ef4444', '#00d4ff', '#22c55e', '#f5f7fb'];
const WHEEL_SWATCHES = ['#18191e', '#2f3542', '#9ca5b5', '#c9a15d'];
const FINISH_OPTIONS: { id: PaintFinish; label: string }[] = [
  { id: 'metallic', label: 'Metal' },
  { id: 'pearlescent', label: 'Pearl' },
  { id: 'matte', label: 'Matte' },
];

type GarageTab = 'levels' | 'cars' | 'freeroam';

export interface GarageUICallbacks {
  onSelectCar: (id: CarId) => void;
  onBuyCar: (id: CarId, price: number) => boolean;
  onSelectHighway: (id: HighwayId) => void;
  onSelectWeather: (w: WeatherMode) => void;
  onSelectTraffic: (t: TrafficDensity) => void;
  onSelectLevel: (level: number) => void;
  onPaintChange: (paint: PaintSelection) => void;
  onInstallApp: () => void;
  onStartPlay: (mode: PlayMode) => void;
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
    this.currentPaint = save.carPaints[this.currentCar.id] ?? {
      color: this.currentCar.defaultColor,
      finish: this.currentCar.defaultFinish,
      caliperColor: this.currentCar.defaultCaliper,
      wheelTint: this.currentCar.defaultWheelTint,
    };

    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.matchMedia('(display-mode: fullscreen)').matches ||
      (navigator as unknown as { standalone?: boolean }).standalone === true;
    this.showInstallBtn = !standalone;

    this.root.innerHTML = `<div class="garage-layer" id="garage-layer"></div>`;
    this.layer = this.root.querySelector('#garage-layer')!;
    this.render(save);
  }

  public setVisible(visible: boolean): void {
    this.layer.classList.toggle('hidden', !visible);
  }

  public render(save: SaveData): void {
    const c = this.currentCar;
    const isUnlocked = save.unlockedCars.includes(c.id) || c.priceCredits === 0;
    const canAfford = save.credits >= c.priceCredits;
    const selLevel = LEVELS.find((l) => l.level === save.selectedLevel) ?? LEVELS[0];

    this.layer.innerHTML = `
      <div class="garage-header">
        <div class="garage-brand">
          <h1>SHUTO<span>HORIZON</span></h1>
          <p>10-Level Highway Racing • 8 Supercars • Multi-Biome World</p>
        </div>
        <div class="garage-header-right">
          ${this.showInstallBtn ? `<button class="install-app-btn" id="garage-install-btn" type="button">⬇ Install</button>` : ''}
          <div class="garage-lifetime-card">
            <div class="hud-stat">
              <span class="hud-stat-label">Credits</span>
              <span class="hud-stat-value accent">CR ${save.credits.toLocaleString()}</span>
            </div>
            <div class="hud-stat">
              <span class="hud-stat-label">Levels</span>
              <span class="hud-stat-value">${save.unlockedLevel}/10</span>
            </div>
            <div class="hud-stat">
              <span class="hud-stat-label">Wins</span>
              <span class="hud-stat-value">${save.totalWins}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="garage-mid">
        <div class="garage-panel compact-hub">
          <div class="hub-tabs">
            <button type="button" class="hub-tab-btn ${this.activeTab === 'levels' ? 'active' : ''}" data-tab="levels">LEVELS (1-10)</button>
            <button type="button" class="hub-tab-btn ${this.activeTab === 'cars' ? 'active' : ''}" data-tab="cars">CARS (${this.cars.length})</button>
            <button type="button" class="hub-tab-btn ${this.activeTab === 'freeroam' ? 'active' : ''}" data-tab="freeroam">FREE ROAM</button>
          </div>

          <div class="hub-content">
            ${this.activeTab === 'levels' ? this.renderLevelsTab(save) : ''}
            ${this.activeTab === 'cars' ? this.renderCarsTab(save, isUnlocked, canAfford) : ''}
            ${this.activeTab === 'freeroam' ? this.renderFreeRoamTab(save) : ''}
          </div>
        </div>
      </div>

      <div class="garage-footer">
        <div class="garage-selected-strip">
          <span class="sel-car-name">${c.name}</span>
          <span class="sel-car-meta">${c.drivetrain} • ${c.topSpeedKmh} km/h • ${isUnlocked ? 'READY' : `LOCKED (${c.priceCredits.toLocaleString()} CR)`}</span>
        </div>
        ${
          !isUnlocked
            ? `<button type="button" class="drive-cta-btn ${canAfford ? 'buy' : 'locked'}" id="garage-buy-btn" ${canAfford ? '' : 'disabled'}>BUY ${c.priceCredits.toLocaleString()} CR</button>`
            : this.activeTab === 'freeroam'
              ? `<button type="button" class="drive-cta-btn" id="garage-free-btn">FREE DRIVE →</button>`
              : `<button type="button" class="drive-cta-btn" id="garage-race-btn">RACE LEVEL ${selLevel.level} →</button>`
        }
      </div>
    `;

    this.bindHandlers(save);
  }

  private renderLevelsTab(save: SaveData): string {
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
        <div class="ld-meta">${sel.cityTag} • ${WEATHER_CONFIGS[sel.weather].label} • ${sel.distanceKm} km • ${sel.rivalCount} Rivals • ${sel.trafficDensity.toUpperCase()} traffic</div>
        <div class="ld-desc">${sel.description}</div>
      </div>
    `;
  }

  private renderCarsTab(save: SaveData, isUnlocked: boolean, canAfford: boolean): string {
    const c = this.currentCar;
    return `
      <div class="car-list-grid">
        ${this.cars.map((car) => {
          const owned = save.unlockedCars.includes(car.id) || car.priceCredits === 0;
          const active = car.id === c.id;
          return `
            <button type="button" class="car-mini-card ${active ? 'active' : ''} ${owned ? '' : 'locked'}" data-car="${car.id}">
              <div class="cmc-top">
                <span class="cmc-dot" style="background:${car.defaultColor}"></span>
                <span class="cmc-brand">${car.brand}</span>
              </div>
              <div class="cmc-name">${car.name}</div>
              <div class="cmc-meta">${car.topSpeedKmh} km/h • ${owned ? 'OWNED' : `${car.priceCredits.toLocaleString()} CR`}</div>
            </button>
          `;
        }).join('')}
      </div>

      <div class="car-stats-compact">
        ${this.statBar('Speed', c.stats.speed)}
        ${this.statBar('Accel', c.stats.acceleration)}
        ${this.statBar('Handling', c.stats.handling)}
        ${this.statBar('Braking', c.stats.braking)}
      </div>

      ${isUnlocked ? `
        <div class="custom-group">
          <div class="panel-eyebrow">Paint & Finish</div>
          <div class="swatch-row">
            ${PAINT_SWATCHES.map(
              (hex) => `<button type="button" class="swatch-btn ${this.currentPaint.color.toLowerCase() === hex ? 'active' : ''}" data-paint="${hex}" style="background:${hex}"></button>`
            ).join('')}
          </div>
          <div class="seg-row">
            ${FINISH_OPTIONS.map(
              (f) => `<button type="button" class="seg-btn ${this.currentPaint.finish === f.id ? 'active' : ''}" data-finish="${f.id}">${f.label}</button>`
            ).join('')}
          </div>
          <div class="swatch-row" style="margin-top:6px">
            ${CALIPER_SWATCHES.map(
              (hex) => `<button type="button" class="swatch-btn sm ${this.currentPaint.caliperColor.toLowerCase() === hex ? 'active' : ''}" data-caliper="${hex}" style="background:${hex}" title="Caliper"></button>`
            ).join('')}
            ${WHEEL_SWATCHES.map(
              (hex) => `<button type="button" class="swatch-btn sm ${this.currentPaint.wheelTint.toLowerCase() === hex ? 'active' : ''}" data-wheel="${hex}" style="background:${hex}" title="Rim"></button>`
            ).join('')}
          </div>
        </div>
      ` : `
        <div class="unlock-note">${canAfford ? 'Ready to purchase with your credits!' : `Win races to earn ${(c.priceCredits - save.credits).toLocaleString()} more CR.`}</div>
      `}
    `;
  }

  private renderFreeRoamTab(save: SaveData): string {
    return `
      <div class="panel-eyebrow">Select Highway / Biome</div>
      <div class="hw-list">
        ${HIGHWAY_LIST.map(
          (hw) => `
          <button type="button" class="hw-btn ${hw.id === this.currentHighway ? 'active' : ''}" data-hw="${hw.id}">
            <div class="hw-btn-top">
              <span>${hw.name}</span>
              <span class="hw-btn-jp">${hw.regionLabel}</span>
            </div>
            <div class="hw-btn-sub">${hw.lanes} Lanes • ${hw.biome.replace('_', ' ')}</div>
          </button>`
        ).join('')}
      </div>
      <div class="panel-eyebrow" style="margin-top:8px">Weather</div>
      <div class="seg-grid">
        ${WEATHER_LIST.map(
          (w) => `<button type="button" class="seg-btn ${save.weather === w ? 'active' : ''}" data-weather="${w}">${WEATHER_CONFIGS[w].label}</button>`
        ).join('')}
      </div>
      <div class="panel-eyebrow" style="margin-top:8px">Traffic Density</div>
      <div class="seg-row">
        ${(['empty', 'light', 'medium', 'heavy'] as TrafficDensity[]).map(
          (t) => `<button type="button" class="seg-btn ${save.trafficDensity === t ? 'active' : ''}" data-traffic="${t}">${t === 'empty' ? 'Off' : t === 'light' ? 'Low' : t === 'medium' ? 'Med' : 'High'}</button>`
        ).join('')}
      </div>
    `;
  }

  private bindHandlers(save: SaveData): void {
    this.layer.querySelector('#garage-install-btn')?.addEventListener('click', this.cb.onInstallApp);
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
        this.currentPaint = save.carPaints[next.id] ?? {
          color: next.defaultColor,
          finish: next.defaultFinish,
          caliperColor: next.defaultCaliper,
          wheelTint: next.defaultWheelTint,
        };
        this.cb.onSelectCar(id);
        this.render(save);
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
      if (this.cb.onBuyCar(this.currentCar.id, this.currentCar.priceCredits)) {
        this.render(save);
      }
    });
    this.layer.querySelector('#garage-race-btn')?.addEventListener('click', () => this.cb.onStartPlay('race'));
    this.layer.querySelector('#garage-free-btn')?.addEventListener('click', () => this.cb.onStartPlay('freeroam'));
  }

  private statBar(label: string, val: number): string {
    return `
      <div class="stat-row">
        <span class="stat-label">${label}</span>
        <div class="stat-track"><div class="stat-fill" style="width:${val}%"></div></div>
        <span class="stat-num">${val}</span>
      </div>`;
  }
}
