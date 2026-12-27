import type { QualityPreset, RaceResultSummary, SaveData, TrafficDensity, WeatherMode } from '../types';
import { QUALITY_LIST, QUALITY_PRESETS } from '../config/quality';
import { WEATHER_CONFIGS, WEATHER_LIST } from '../config/weather';

const TRAFFIC_OPTIONS: { id: TrafficDensity; label: string }[] = [
  { id: 'empty', label: 'Off' },
  { id: 'light', label: 'Low' },
  { id: 'medium', label: 'Med' },
  { id: 'heavy', label: 'High' },
];

export interface PauseMenuCallbacks {
  onResume: () => void;
  onRestart: () => void;
  onRepairCar: () => void;
  onNextLevel: () => void;
  onReturnToGarage: () => void;
  onToggleTilt: () => Promise<boolean>;
  onInstallApp: () => void;
  onWeather: (w: WeatherMode) => void;
  onTraffic: (t: TrafficDensity) => void;
  onQuality: (q: QualityPreset) => void;
  onVolume: (v: number) => void;
  onToggleMute: () => void;
}

function fmtTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = (sec % 60).toFixed(1).padStart(4, '0');
  return `${m}:${s}`;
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

  public show(save: SaveData, isFreeRoam: boolean, tiltEnabled: boolean): void {
    this.layer.innerHTML = `
      <div class="pause-card">
        <div class="pause-header-row">
          <div class="pause-title">PAUSED</div>
          <button type="button" class="seg-btn mini ${tiltEnabled ? 'active' : ''}" id="pause-tilt-btn">TILT: ${tiltEnabled ? 'ON' : 'OFF'}</button>
        </div>

        <div class="setting-row">
          <div class="setting-label">Weather</div>
          <div class="seg-grid">
            ${WEATHER_LIST.map(
              (w) => `<button type="button" class="seg-btn ${save.weather === w ? 'active' : ''}" data-weather="${w}">${WEATHER_CONFIGS[w].label}</button>`
            ).join('')}
          </div>
        </div>

        <div class="setting-row">
          <div class="setting-label">Traffic</div>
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
          <button type="button" class="pause-btn primary" id="pause-resume-btn">▶ Resume</button>
          <button type="button" class="pause-btn" id="pause-restart-btn">Restart</button>
          ${isFreeRoam ? `<button type="button" class="pause-btn" id="pause-repair-btn">Repair Car</button>` : `<button type="button" class="pause-btn" id="pause-garage-btn-sm">Garage / Cars</button>`}
          <button type="button" class="pause-btn span2" id="pause-garage-btn">Garage / Levels (1–10)</button>
        </div>
      </div>
    `;

    this.layer.classList.remove('hidden');

    this.layer.querySelectorAll('[data-weather]').forEach((el) => {
      el.addEventListener('click', () => {
        const w = el.getAttribute('data-weather') as WeatherMode;
        this.cb.onWeather(w);
        this.show({ ...save, weather: w }, isFreeRoam, tiltEnabled);
      });
    });
    this.layer.querySelectorAll('[data-traffic]').forEach((el) => {
      el.addEventListener('click', () => {
        const t = el.getAttribute('data-traffic') as TrafficDensity;
        this.cb.onTraffic(t);
        this.show({ ...save, trafficDensity: t }, isFreeRoam, tiltEnabled);
      });
    });
    this.layer.querySelectorAll('[data-quality]').forEach((el) => {
      el.addEventListener('click', () => {
        const q = el.getAttribute('data-quality') as QualityPreset;
        this.cb.onQuality(q);
        this.show({ ...save, quality: q }, isFreeRoam, tiltEnabled);
      });
    });
    this.layer.querySelector('#pause-vol-slider')!.addEventListener('input', (e) => {
      const v = parseFloat((e.target as HTMLInputElement).value);
      this.cb.onVolume(v);
    });
    this.layer.querySelector('#pause-mute-btn')!.addEventListener('click', () => {
      this.cb.onToggleMute();
      this.show({ ...save, muted: !save.muted }, isFreeRoam, tiltEnabled);
    });
    this.layer.querySelector('#pause-tilt-btn')!.addEventListener('click', async () => {
      const next = await this.cb.onToggleTilt();
      this.show(save, isFreeRoam, next);
    });
    this.layer.querySelector('#pause-repair-btn')?.addEventListener('click', this.cb.onRepairCar);
    this.layer.querySelector('#pause-resume-btn')!.addEventListener('click', this.cb.onResume);
    this.layer.querySelector('#pause-restart-btn')!.addEventListener('click', this.cb.onRestart);
    this.layer.querySelector('#pause-garage-btn')!.addEventListener('click', this.cb.onReturnToGarage);
    this.layer.querySelector('#pause-garage-btn-sm')?.addEventListener('click', this.cb.onReturnToGarage);
  }

  public showRaceFinish(res: RaceResultSummary): void {
    const starsStr = '★'.repeat(res.stars) + '☆'.repeat(Math.max(0, 3 - res.stars));
    const ord = res.position === 1 ? '1ST' : res.position === 2 ? '2ND' : res.position === 3 ? '3RD' : `${res.position}TH`;
    const isWin = res.position === 1;

    this.layer.innerHTML = `
      <div class="pause-card result-card">
        <div class="result-eyebrow">LEVEL ${res.level} COMPLETE ${res.newRecord ? '• NEW RECORD' : ''}</div>
        <div class="result-title ${isWin ? 'win' : ''}">${ord} PLACE</div>
        <div class="result-stars">${starsStr}</div>
        <div class="result-sub">${res.levelName}</div>

        <div class="result-grid">
          <div class="res-box"><span>TIME</span><strong>${fmtTime(res.timeSeconds)}</strong></div>
          <div class="res-box"><span>TOP SPEED</span><strong>${Math.round(res.peakSpeedKmh)} km/h</strong></div>
          <div class="res-box"><span>BEST JUMP</span><strong>${Math.round(res.bestJumpM)} m</strong></div>
          <div class="res-box"><span>DAMAGE</span><strong>${res.damagePct}%</strong></div>
        </div>

        <div class="reward-breakdown">
          <div class="rw-line"><span>Base Reward</span><span>+${res.baseReward.toLocaleString()} CR</span></div>
          ${res.positionBonus > 0 ? `<div class="rw-line"><span>Podium Bonus</span><span>+${res.positionBonus.toLocaleString()} CR</span></div>` : ''}
          ${res.jumpBonus > 0 ? `<div class="rw-line"><span>Air Jump Bonus</span><span>+${res.jumpBonus.toLocaleString()} CR</span></div>` : ''}
          ${res.cleanBonus > 0 ? `<div class="rw-line"><span>Clean Car Bonus</span><span>+${res.cleanBonus.toLocaleString()} CR</span></div>` : ''}
          <div class="rw-total"><span>TOTAL REWARD</span><span>+${res.totalReward.toLocaleString()} CR</span></div>
        </div>

        ${res.unlockedNextLevel ? `<div class="unlock-banner">Level ${res.level + 1} Unlocked!</div>` : ''}

        <div class="pause-actions">
          ${res.level < 10 ? `<button type="button" class="pause-btn primary" id="res-next-btn">Next Level (${res.level + 1}) →</button>` : `<button type="button" class="pause-btn primary" id="res-again-btn">Race Again</button>`}
          <button type="button" class="pause-btn" id="res-retry-btn">Replay</button>
          <button type="button" class="pause-btn" id="res-garage-btn">Garage / Cars</button>
        </div>
      </div>
    `;

    this.layer.classList.remove('hidden');
    this.layer.querySelector('#res-next-btn')?.addEventListener('click', this.cb.onNextLevel);
    this.layer.querySelector('#res-again-btn')?.addEventListener('click', this.cb.onRestart);
    this.layer.querySelector('#res-retry-btn')?.addEventListener('click', this.cb.onRestart);
    this.layer.querySelector('#res-garage-btn')?.addEventListener('click', this.cb.onReturnToGarage);
  }

  public showWrecked(distanceKm: number, peakSpeedKmh: number, bestJumpM: number, cause: string): void {
    this.layer.innerHTML = `
      <div class="pause-card result-card wrecked">
        <div class="result-eyebrow wrecked">TOTALED • OUT</div>
        <div class="result-title wrecked">CAR WRECKED</div>
        <div class="result-sub">${cause}</div>

        <div class="result-grid">
          <div class="res-box"><span>DISTANCE</span><strong>${distanceKm.toFixed(2)} km</strong></div>
          <div class="res-box"><span>TOP SPEED</span><strong>${Math.round(peakSpeedKmh)} km/h</strong></div>
          <div class="res-box"><span>BEST JUMP</span><strong>${Math.round(bestJumpM)} m</strong></div>
          <div class="res-box"><span>DAMAGE</span><strong>100%</strong></div>
        </div>

        <div class="pause-actions">
          <button type="button" class="pause-btn primary" id="wrk-retry-btn">↻ Retry</button>
          <button type="button" class="pause-btn span2" id="wrk-garage-btn">Garage / Change Car</button>
        </div>
      </div>
    `;

    this.layer.classList.remove('hidden');
    this.layer.querySelector('#wrk-retry-btn')!.addEventListener('click', this.cb.onRestart);
    this.layer.querySelector('#wrk-garage-btn')!.addEventListener('click', this.cb.onReturnToGarage);
  }

  public hide(): void {
    this.layer.classList.add('hidden');
  }
}
