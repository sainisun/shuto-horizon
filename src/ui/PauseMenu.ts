import type { QualityPreset, SaveData, TrafficDensity, WeatherMode } from '../types';
import { QUALITY_LIST, QUALITY_PRESETS } from '../config/quality';
import { WEATHER_CONFIGS, WEATHER_LIST } from '../config/weather';

const TRAFFIC_OPTIONS: { id: TrafficDensity; label: string }[] = [
  { id: 'empty', label: 'Empty' },
  { id: 'light', label: 'Light' },
  { id: 'medium', label: 'Med' },
  { id: 'heavy', label: 'Heavy' },
];

export interface PauseMenuCallbacks {
  onResume: () => void;
  onResetCar: () => void;
  onRepairCar: () => void;
  onReturnToGarage: () => void;
  onInstallApp: () => void;
  onWeather: (w: WeatherMode) => void;
  onTraffic: (t: TrafficDensity) => void;
  onQuality: (q: QualityPreset) => void;
  onVolume: (v: number) => void;
  onToggleMute: () => void;
}

export class PauseMenu {
  private root: HTMLElement;
  private layer: HTMLElement;
  private cb: PauseMenuCallbacks;

  constructor(container: HTMLElement, cb: PauseMenuCallbacks) {
    this.root = container;
    this.cb = cb;
    this.root.innerHTML = `<div class="pause-layer hidden" id="pause-layer"></div>`;
    this.layer = this.root.querySelector('#pause-layer')!;
  }

  public show(save: SaveData): void {
    this.layer.innerHTML = `
      <div class="pause-card">
        <div class="pause-header-row">
          <div class="pause-title">MENU</div>
          <button type="button" class="install-app-btn" id="pause-install-btn">⬇ Install App</button>
        </div>

        <div class="setting-row">
          <div class="setting-label">Weather / Time of Day</div>
          <div class="seg-row">
            ${WEATHER_LIST.map(
              (w) => `<button type="button" class="seg-btn ${save.weather === w ? 'active' : ''}" data-weather="${w}">${WEATHER_CONFIGS[w].label}</button>`
            ).join('')}
          </div>
        </div>

        <div class="setting-row">
          <div class="setting-label">Traffic Density</div>
          <div class="seg-row">
            ${TRAFFIC_OPTIONS.map(
              (t) => `<button type="button" class="seg-btn ${save.trafficDensity === t.id ? 'active' : ''}" data-traffic="${t.id}">${t.label}</button>`
            ).join('')}
          </div>
        </div>

        <div class="setting-row">
          <div class="setting-label">Graphics Quality</div>
          <div class="seg-row">
            ${QUALITY_LIST.map(
              (q) => `<button type="button" class="seg-btn ${save.quality === q ? 'active' : ''}" data-quality="${q}">${QUALITY_PRESETS[q].label}</button>`
            ).join('')}
          </div>
        </div>

        <div class="setting-row">
          <div class="setting-label-row">
            <span class="setting-label">Audio (${save.muted ? 'Muted' : `${Math.round(save.volume * 100)}%`})</span>
            <button type="button" class="seg-btn mini ${save.muted ? 'active' : ''}" id="pause-mute-btn">${save.muted ? 'UNMUTE' : 'MUTE'}</button>
          </div>
          <input type="range" min="0" max="1" step="0.05" value="${save.volume}" class="volume-slider" id="pause-vol-slider" />
        </div>

        <div class="pause-actions">
          <button type="button" class="pause-btn primary" id="pause-resume-btn">Resume Driving</button>
          <button type="button" class="pause-btn" id="pause-repair-btn">Repair Car</button>
          <button type="button" class="pause-btn" id="pause-reset-btn">Reset (R)</button>
          <button type="button" class="pause-btn span2" id="pause-garage-btn">Return to Garage</button>
        </div>
      </div>
    `;

    this.layer.classList.remove('hidden');

    this.layer.querySelectorAll('[data-weather]').forEach((el) => {
      el.addEventListener('click', () => {
        const w = el.getAttribute('data-weather') as WeatherMode;
        this.cb.onWeather(w);
        this.show({ ...save, weather: w });
      });
    });
    this.layer.querySelectorAll('[data-traffic]').forEach((el) => {
      el.addEventListener('click', () => {
        const t = el.getAttribute('data-traffic') as TrafficDensity;
        this.cb.onTraffic(t);
        this.show({ ...save, trafficDensity: t });
      });
    });
    this.layer.querySelectorAll('[data-quality]').forEach((el) => {
      el.addEventListener('click', () => {
        const q = el.getAttribute('data-quality') as QualityPreset;
        this.cb.onQuality(q);
        this.show({ ...save, quality: q });
      });
    });
    this.layer.querySelector('#pause-vol-slider')!.addEventListener('input', (e) => {
      const v = parseFloat((e.target as HTMLInputElement).value);
      this.cb.onVolume(v);
    });
    this.layer.querySelector('#pause-mute-btn')!.addEventListener('click', () => {
      this.cb.onToggleMute();
      this.show({ ...save, muted: !save.muted });
    });
    this.layer.querySelector('#pause-install-btn')!.addEventListener('click', this.cb.onInstallApp);
    this.layer.querySelector('#pause-repair-btn')!.addEventListener('click', this.cb.onRepairCar);
    this.layer.querySelector('#pause-resume-btn')!.addEventListener('click', this.cb.onResume);
    this.layer.querySelector('#pause-reset-btn')!.addEventListener('click', this.cb.onResetCar);
    this.layer.querySelector('#pause-garage-btn')!.addEventListener('click', this.cb.onReturnToGarage);
  }

  public hide(): void {
    this.layer.classList.add('hidden');
  }
}
