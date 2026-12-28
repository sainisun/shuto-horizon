import type { QualityPreset, RaceResultSummary, SaveData, SteeringMode, TrafficDensity, WeatherMode } from '../types';
import { QUALITY_LIST, QUALITY_PRESETS } from '../config/quality';
import { WEATHER_CONFIGS, WEATHER_LIST } from '../config/weather';
import { tr } from '../config/i18n';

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
  onSteeringMode: (m: SteeringMode) => Promise<SteeringMode>;
  onRecenterTilt: () => void;
  onToggleMusic: () => void;
  onToggleHaptics: () => void;
  onToggleSimMode: () => void;
  onSensitivity: (v: number) => void;
  onToggleLang: () => void;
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
    const lang = save.language;
    const steerMode = save.steeringMode ?? (tiltEnabled ? 'tilt' : 'buttons');
    this.layer.innerHTML = `
      <div class="pause-card">
        <div class="pause-header-row">
          <div class="pause-title">${tr(lang, 'pause')}</div>
          <div class="pause-mini-toggles">
            <button type="button" class="seg-btn mini ${save.language === 'hi' ? 'active' : ''}" id="pause-lang-btn">${lang === 'hi' ? 'हिंदी' : 'EN'}</button>
            ${steerMode === 'tilt' ? `<button type="button" class="seg-btn mini" id="pause-recenter-btn">⌖</button>` : ''}
          </div>
        </div>

        <div class="setting-row">
          <div class="setting-label">${tr(lang, 'steerMode')}</div>
          <div class="seg-row">
            <button type="button" class="seg-btn ${steerMode === 'buttons' ? 'active' : ''}" data-steer="buttons">${tr(lang, 'btnMode')}</button>
            <button type="button" class="seg-btn ${steerMode === 'tilt' ? 'active' : ''}" data-steer="tilt">📱 ${tr(lang, 'tiltMode')}</button>
            <button type="button" class="seg-btn ${steerMode === 'wheel' ? 'active' : ''}" data-steer="wheel">🎡 ${tr(lang, 'wheelMode')}</button>
          </div>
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
            <span class="setting-label">${tr(lang, 'sensitivity')} (${save.steerSensitivity.toFixed(1)}×)</span>
          </div>
          <input type="range" min="0.6" max="1.6" step="0.1" value="${save.steerSensitivity}" class="volume-slider" id="pause-sens-slider" />
        </div>

        <div class="setting-row">
          <div class="setting-label-row">
            <span class="setting-label">Audio (${save.muted ? 'Muted' : `${Math.round(save.volume * 100)}%`})</span>
            <div style="display:flex;gap:5px">
              <button type="button" class="seg-btn mini ${save.simMode ? 'active' : ''}" id="pause-sim-btn">${save.simMode ? 'SIM' : 'ARC'}</button>
              <button type="button" class="seg-btn mini ${save.musicEnabled ? 'active' : ''}" id="pause-music-btn">♪ ${save.musicEnabled ? 'ON' : 'OFF'}</button>
              <button type="button" class="seg-btn mini ${save.hapticsEnabled ? 'active' : ''}" id="pause-hap-btn">VIB</button>
              <button type="button" class="seg-btn mini ${save.muted ? 'active' : ''}" id="pause-mute-btn">${save.muted ? 'UNMUTE' : 'MUTE'}</button>
            </div>
          </div>
          <input type="range" min="0" max="1" step="0.05" value="${save.volume}" class="volume-slider" id="pause-vol-slider" />
        </div>

        <div class="pause-actions">
          <button type="button" class="pause-btn primary" id="pause-resume-btn">${tr(lang, 'resume')}</button>
          <button type="button" class="pause-btn" id="pause-restart-btn">${tr(lang, 'restart')}</button>
          ${isFreeRoam ? `<button type="button" class="pause-btn" id="pause-repair-btn">${tr(lang, 'repair')}</button>` : `<button type="button" class="pause-btn" id="pause-garage-btn-sm">${tr(lang, 'garage')}</button>`}
          <button type="button" class="pause-btn span2" id="pause-garage-btn">${tr(lang, 'garage')} / Levels</button>
        </div>
      </div>
    `;

    this.layer.classList.remove('hidden');

    this.layer.querySelectorAll('[data-steer]').forEach((el) => {
      el.addEventListener('click', async () => {
        const m = el.getAttribute('data-steer') as SteeringMode;
        const actual = await this.cb.onSteeringMode(m);
        this.show({ ...save, steeringMode: actual }, isFreeRoam, actual === 'tilt');
      });
    });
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
      this.cb.onVolume(parseFloat((e.target as HTMLInputElement).value));
    });
    this.layer.querySelector('#pause-sens-slider')!.addEventListener('input', (e) => {
      this.cb.onSensitivity(parseFloat((e.target as HTMLInputElement).value));
    });
    this.layer.querySelector('#pause-sim-btn')!.addEventListener('click', () => {
      this.cb.onToggleSimMode();
      this.show({ ...save, simMode: !save.simMode }, isFreeRoam, tiltEnabled);
    });
    this.layer.querySelector('#pause-music-btn')!.addEventListener('click', () => {
      this.cb.onToggleMusic();
      this.show({ ...save, musicEnabled: !save.musicEnabled }, isFreeRoam, tiltEnabled);
    });
    this.layer.querySelector('#pause-hap-btn')!.addEventListener('click', () => {
      this.cb.onToggleHaptics();
      this.show({ ...save, hapticsEnabled: !save.hapticsEnabled }, isFreeRoam, tiltEnabled);
    });
    this.layer.querySelector('#pause-lang-btn')!.addEventListener('click', () => {
      this.cb.onToggleLang();
      this.show({ ...save, language: save.language === 'en' ? 'hi' : 'en' }, isFreeRoam, tiltEnabled);
    });
    this.layer.querySelector('#pause-mute-btn')!.addEventListener('click', () => {
      this.cb.onToggleMute();
      this.show({ ...save, muted: !save.muted }, isFreeRoam, tiltEnabled);
    });
    this.layer.querySelector('#pause-recenter-btn')?.addEventListener('click', () => {
      this.cb.onRecenterTilt();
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
        <div class="result-eyebrow">${res.playMode === 'time_attack' ? 'TIME ATTACK' : res.playMode === 'knockout' ? 'KNOCKOUT' : `LEVEL ${res.level}`} COMPLETE ${res.newRecord ? '• NEW RECORD' : ''}</div>
        <div class="result-title ${isWin ? 'win' : ''}">${ord} PLACE</div>
        <div class="result-stars">${starsStr}</div>
        <div class="result-sub">${res.levelName}</div>

        <div class="result-grid">
          <div class="res-box"><span>TIME</span><strong>${fmtTime(res.timeSeconds)}</strong></div>
          <div class="res-box"><span>TOP SPEED</span><strong>${Math.round(res.peakSpeedKmh)} km/h</strong></div>
          <div class="res-box"><span>BEST JUMP</span><strong>${Math.round(res.bestJumpM)} m</strong></div>
          <div class="res-box"><span>COINS / TD</span><strong>🪙${res.coinsCollected} / 💥${res.takedowns}</strong></div>
        </div>

        ${res.missions.length > 0 ? `
          <div class="mission-list">
            ${res.missions.map((m) => `
              <div class="mission-row ${m.done ? 'done' : ''}">
                <span>${m.done ? '✓' : '○'} ${m.label}</span>
                <span>${m.done ? `+${m.reward} CR` : ''}</span>
              </div>
            `).join('')}
          </div>
        ` : ''}

        <div class="reward-breakdown">
          <div class="rw-line"><span>Base + Podium</span><span>+${(res.baseReward + res.positionBonus).toLocaleString()} CR</span></div>
          ${res.nearMissBonus > 0 ? `<div class="rw-line"><span>Near-Miss Bonus</span><span>+${res.nearMissBonus.toLocaleString()} CR</span></div>` : ''}
          ${res.jumpBonus > 0 ? `<div class="rw-line"><span>Air Jump Bonus</span><span>+${res.jumpBonus.toLocaleString()} CR</span></div>` : ''}
          ${res.takedownBonus > 0 ? `<div class="rw-line"><span>Takedown Bonus</span><span>+${res.takedownBonus.toLocaleString()} CR</span></div>` : ''}
          ${res.coinBonus > 0 ? `<div class="rw-line"><span>Coin Tokens</span><span>+${res.coinBonus.toLocaleString()} CR</span></div>` : ''}
          ${res.cleanBonus > 0 ? `<div class="rw-line"><span>Clean Car Bonus</span><span>+${res.cleanBonus.toLocaleString()} CR</span></div>` : ''}
          ${res.missionBonus > 0 ? `<div class="rw-line"><span>Missions Bonus</span><span>+${res.missionBonus.toLocaleString()} CR</span></div>` : ''}
          <div class="rw-total"><span>TOTAL REWARD</span><span>+${res.totalReward.toLocaleString()} CR</span></div>
        </div>

        ${res.unlockedNextLevel ? `<div class="unlock-banner">Level ${res.level + 1} Unlocked!</div>` : ''}
        ${res.newAchievements.length > 0 ? `<div class="unlock-banner ach">🏆 ${res.newAchievements.join(', ')}</div>` : ''}

        <div class="pause-actions">
          ${res.playMode === 'race' && res.level < 10 ? `<button type="button" class="pause-btn primary" id="res-next-btn">Next Level (${res.level + 1}) →</button>` : `<button type="button" class="pause-btn primary" id="res-again-btn">Race Again</button>`}
          <button type="button" class="pause-btn" id="res-share-btn">Share Score</button>
          <button type="button" class="pause-btn" id="res-garage-btn">Garage</button>
        </div>
      </div>
    `;

    this.layer.classList.remove('hidden');
    this.layer.querySelector('#res-next-btn')?.addEventListener('click', this.cb.onNextLevel);
    this.layer.querySelector('#res-again-btn')?.addEventListener('click', this.cb.onRestart);
    this.layer.querySelector('#res-garage-btn')?.addEventListener('click', this.cb.onReturnToGarage);
    this.layer.querySelector('#res-share-btn')?.addEventListener('click', () => {
      const text = `🏁 SHUTO HORIZON — Level ${res.level} (${res.levelName}): ${ord} Place | ${Math.round(res.peakSpeedKmh)} km/h | Jump ${Math.round(res.bestJumpM)}m | +${res.totalReward} CR!`;
      if (navigator.share) {
        void navigator.share({ title: 'Shuto Horizon Score', text }).catch(() => {});
      } else if (navigator.clipboard) {
        void navigator.clipboard.writeText(text).then(() => window.alert('Score copied! Share it anywhere:\n\n' + text));
      } else {
        window.alert(text);
      }
    });
  }

  public showWrecked(distanceKm: number, peakSpeedKmh: number, bestJumpM: number, cause: string, titleOverride = 'CAR WRECKED'): void {
    this.layer.innerHTML = `
      <div class="pause-card result-card wrecked">
        <div class="result-eyebrow wrecked">OUT • ELIMINATED</div>
        <div class="result-title wrecked">${titleOverride}</div>
        <div class="result-sub">${cause}</div>

        <div class="result-grid">
          <div class="res-box"><span>DISTANCE</span><strong>${distanceKm.toFixed(2)} km</strong></div>
          <div class="res-box"><span>TOP SPEED</span><strong>${Math.round(peakSpeedKmh)} km/h</strong></div>
          <div class="res-box"><span>BEST JUMP</span><strong>${Math.round(bestJumpM)} m</strong></div>
          <div class="res-box"><span>STATUS</span><strong>OUT</strong></div>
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
