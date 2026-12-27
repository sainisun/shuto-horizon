import type { CarId, CarSpec, HighwayId, PaintFinish, PaintSelection, SaveData } from '../types';
import { HIGHWAY_LIST } from '../config/highways';

const PAINT_SWATCHES = ['#1759d6', '#ff5a14', '#24c45c', '#edf2f7', '#d92828', '#f2b705', '#15181f', '#8e98a8'];
const CALIPER_SWATCHES = ['#f2b705', '#ff5a14', '#ef4444', '#00d4ff', '#22c55e', '#f5f7fb'];
const WHEEL_SWATCHES = ['#18191e', '#2f3542', '#9ca5b5', '#c9a15d'];
const FINISH_OPTIONS: { id: PaintFinish; label: string }[] = [
  { id: 'metallic', label: 'Metallic' },
  { id: 'pearlescent', label: 'Pearl' },
  { id: 'matte', label: 'Matte' },
];

export interface GarageUICallbacks {
  onSelectCar: (id: CarId) => void;
  onSelectHighway: (id: HighwayId) => void;
  onPaintChange: (paint: PaintSelection) => void;
  onInstallApp: () => void;
  onDrive: () => void;
}

export class GarageUI {
  private root: HTMLElement;
  private layer: HTMLElement;
  private cars: CarSpec[];
  private cb: GarageUICallbacks;
  private currentCar: CarSpec;
  private currentHighway: HighwayId;
  private currentPaint: PaintSelection;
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
    const hwTopSpeed = save.perHighwayTopSpeed[this.currentHighway] ?? 0;

    this.layer.innerHTML = `
      <div class="garage-header">
        <div class="garage-brand">
          <h1>SHUTO<span>HORIZON</span></h1>
          <p>Bugatti & Lamborghini Edition • Endless Highway</p>
        </div>
        <div class="garage-header-right">
          ${this.showInstallBtn ? `<button class="install-app-btn" id="garage-install-btn" type="button">⬇ Install App</button>` : ''}
          <div class="garage-lifetime-card">
            <div class="hud-stat">
              <span class="hud-stat-label">Lifetime</span>
              <span class="hud-stat-value">${save.lifetimeDistanceKm.toFixed(1)} km</span>
            </div>
            <div class="hud-stat">
              <span class="hud-stat-label">Best</span>
              <span class="hud-stat-value">${hwTopSpeed} km/h</span>
            </div>
          </div>
        </div>
      </div>

      <div class="garage-mid">
        <div class="garage-panel">
          <div class="panel-eyebrow">${c.drivetrain} • ${c.massKg.toLocaleString()} KG • ${c.gears}-SPD</div>
          <div class="car-title">${c.name}</div>
          <div class="car-subtitle">${c.subtitle} • ${c.topSpeedKmh} km/h</div>

          ${this.statBar('Top Speed', c.stats.speed)}
          ${this.statBar('Accel', c.stats.acceleration)}
          ${this.statBar('Handling', c.stats.handling)}
          ${this.statBar('Braking', c.stats.braking)}

          <div class="custom-group">
            <div class="panel-eyebrow">Body Paint</div>
            <div class="swatch-row">
              ${PAINT_SWATCHES.map(
                (hex) => `<button type="button" class="swatch-btn ${this.currentPaint.color.toLowerCase() === hex ? 'active' : ''}" data-paint="${hex}" style="background:${hex}" aria-label="Paint ${hex}"></button>`
              ).join('')}
            </div>
            <div class="seg-row">
              ${FINISH_OPTIONS.map(
                (f) => `<button type="button" class="seg-btn ${this.currentPaint.finish === f.id ? 'active' : ''}" data-finish="${f.id}">${f.label}</button>`
              ).join('')}
            </div>
          </div>

          <div class="custom-group">
            <div class="panel-eyebrow">Calipers & Rims</div>
            <div class="swatch-row">
              ${CALIPER_SWATCHES.map(
                (hex) => `<button type="button" class="swatch-btn ${this.currentPaint.caliperColor.toLowerCase() === hex ? 'active' : ''}" data-caliper="${hex}" style="background:${hex}" aria-label="Caliper ${hex}"></button>`
              ).join('')}
            </div>
            <div class="swatch-row">
              ${WHEEL_SWATCHES.map(
                (hex) => `<button type="button" class="swatch-btn ${this.currentPaint.wheelTint.toLowerCase() === hex ? 'active' : ''}" data-wheel="${hex}" style="background:${hex}" aria-label="Wheel ${hex}"></button>`
              ).join('')}
            </div>
          </div>
        </div>

        <div class="garage-panel">
          <div class="panel-eyebrow">Select Highway</div>
          <div class="hw-list">
            ${HIGHWAY_LIST.map(
              (hw) => `
              <button type="button" class="hw-btn ${hw.id === this.currentHighway ? 'active' : ''}" data-hw="${hw.id}">
                <div class="hw-btn-top">
                  <span>${hw.name}</span>
                  <span class="hw-btn-jp">${hw.regionJp}</span>
                </div>
                <div class="hw-btn-sub">${hw.lanes} Lanes • High-Speed Weave</div>
              </button>`
            ).join('')}
          </div>
        </div>
      </div>

      <div class="garage-footer">
        <div class="car-tabs">
          ${this.cars
            .map(
              (car) => `
            <button type="button" class="car-tab-btn ${car.id === c.id ? 'active' : ''}" data-car="${car.id}">
              <div class="car-tab-name">${car.name}</div>
              <div class="car-tab-meta">${car.drivetrain} • ${car.topSpeedKmh} km/h</div>
            </button>`
            )
            .join('')}
        </div>
        <button type="button" class="drive-cta-btn" id="garage-drive-btn">DRIVE →</button>
      </div>
    `;

    this.layer.querySelector('#garage-install-btn')?.addEventListener('click', this.cb.onInstallApp);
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
    this.layer.querySelector('#garage-drive-btn')!.addEventListener('click', this.cb.onDrive);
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
