import type { TelemetrySnapshot } from '../types';
import { CAMERA_LABELS } from '../camera/CameraRig';

export interface HUDCallbacks {
  onCycleCamera: () => void;
  onCycleWeather: () => void;
  onCycleTraffic: () => void;
  onCycleQuality: () => void;
  onToggleMute: () => void;
  onToggleTransmission: () => void;
  onGarage: () => void;
  onPause: () => void;
}

function formatElapsed(sec: number): string {
  const s = Math.floor(sec);
  const mins = Math.floor(s / 60);
  const remS = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(remS).padStart(2, '0')}`;
}

export class HUD {
  private root: HTMLElement;
  private layer: HTMLElement;
  private vignette: HTMLElement;

  private modeBadge!: HTMLElement;
  private posBadge!: HTMLElement;
  private hwName!: HTMLElement;
  private hpFill!: HTMLElement;
  private hpText!: HTMLElement;
  private progressWrap!: HTMLElement;
  private progressFill!: HTMLElement;
  private progressText!: HTMLElement;
  private tunnelBadge!: HTMLElement;
  private elapsedEl!: HTMLElement;
  private distEl!: HTMLElement;
  private creditsEl!: HTMLElement;

  private speedEl!: HTMLElement;
  private gearEl!: HTMLElement;
  private rpmFill!: HTMLElement;
  private nitroFill!: HTMLElement;
  private fpsEl!: HTMLElement;

  private nearMissToast!: HTMLElement;
  private nearMissStreakEl!: HTMLElement;
  private nearMissBonusEl!: HTMLElement;

  private jumpToast!: HTMLElement;
  private jumpDistEl!: HTMLElement;

  private countdownEl!: HTMLElement;

  private camBtn!: HTMLButtonElement;
  private weatherBtn!: HTMLButtonElement;
  private trafficBtn!: HTMLButtonElement;
  private transBtn!: HTMLButtonElement;
  private muteBtn!: HTMLButtonElement;

  constructor(container: HTMLElement, cb: HUDCallbacks) {
    this.root = container;
    this.vignette = document.createElement('div');
    this.vignette.className = 'collision-vignette';
    document.body.appendChild(this.vignette);

    this.root.innerHTML = `
      <div class="hud-layer hidden" id="hud-layer">
        <div class="hud-top-row">
          <div class="hud-left-stack">
            <div class="hud-badge-line">
              <span class="hud-mode-badge" id="hud-mode-badge">LVL 1</span>
              <span class="hud-pos-badge" id="hud-pos-badge">P1 / 4</span>
              <span class="highway-name" id="hud-hw-name">Metro Neon</span>
              <span class="tunnel-indicator" id="hud-tunnel-badge" style="display:none">TUNNEL</span>
            </div>

            <div class="hud-bars-line">
              <div class="hud-mini-bar">
                <span class="mini-label">HP</span>
                <div class="mini-track"><div class="mini-fill hp" id="hud-hp-fill" style="width:100%"></div></div>
                <span class="mini-val" id="hud-hp-text">100%</span>
              </div>

              <div class="hud-mini-bar" id="hud-progress-wrap">
                <span class="mini-label">RACE</span>
                <div class="mini-track"><div class="mini-fill prog" id="hud-prog-fill" style="width:0%"></div></div>
                <span class="mini-val" id="hud-prog-text">0.0/1.8km</span>
              </div>
            </div>

            <div class="hud-stats-strip">
              <span class="hud-chip-val" id="hud-elapsed">00:00</span>
              <span class="hud-chip-sep">•</span>
              <span class="hud-chip-val" id="hud-dist">0.00 km</span>
              <span class="hud-chip-sep">•</span>
              <span class="hud-chip-val accent" id="hud-credits">CR 1,500</span>
            </div>
          </div>

          <div class="hud-quick-bar">
            <button class="hud-icon-btn" id="hud-btn-cam" type="button" title="Camera (C)">CAM</button>
            <button class="hud-icon-btn desktop-only" id="hud-btn-weather" type="button" title="Weather">NIGHT</button>
            <button class="hud-icon-btn desktop-only" id="hud-btn-traffic" type="button" title="Traffic">LIGHT</button>
            <button class="hud-icon-btn desktop-only" id="hud-btn-trans" type="button" title="Transmission">AUTO</button>
            <button class="hud-icon-btn desktop-only" id="hud-btn-mute" type="button" title="Audio">SFX</button>
            <button class="hud-icon-btn" id="hud-btn-garage" type="button" title="Change Car / Levels">CARS</button>
            <button class="hud-icon-btn accent" id="hud-btn-pause" type="button" title="Pause (Esc)">PAUSE</button>
          </div>
        </div>

        <div class="hud-center-alerts">
          <div class="countdown-banner" id="hud-countdown"></div>
          <div class="jump-toast" id="hud-jump-toast">
            <span class="jump-label">AIR JUMP</span>
            <span class="jump-dist" id="hud-jump-dist">0m</span>
          </div>
          <div class="near-miss-toast" id="hud-nearmiss">
            <span class="near-miss-title">NEAR MISS</span>
            <span class="near-miss-streak" id="hud-nm-streak">×1</span>
            <span class="hud-stat-label" id="hud-nm-bonus">+180</span>
          </div>
        </div>

        <div class="hud-bottom-row">
          <div class="hud-hints">
            <span><kbd>W</kbd>/<kbd>↑</kbd> Gas</span>
            <span><kbd>S</kbd>/<kbd>↓</kbd> Brake</span>
            <span><kbd>A</kbd><kbd>D</kbd> Steer</span>
            <span><kbd>SPACE</kbd> Drift</span>
            <span><kbd>SHIFT</kbd> Nitro</span>
            <span><kbd>C</kbd> Cam</span>
            <span><kbd>P</kbd> Pause</span>
          </div>

          <div class="hud-cluster">
            <div class="fps-pill" id="hud-fps">60 FPS</div>
            <div class="rpm-bar-wrap">
              <div class="rpm-bar-fill" id="hud-rpm-fill"></div>
            </div>
            <div class="speed-row">
              <div class="speed-digits" id="hud-speed">0</div>
              <div class="speed-unit-col">
                <div class="gear-badge" id="hud-gear">1</div>
                <div class="speed-unit">KM/H</div>
              </div>
            </div>
            <div class="nitro-row">
              <span class="nitro-label">NOS</span>
              <div class="nitro-track">
                <div class="nitro-fill" id="hud-nitro-fill"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    this.layer = this.root.querySelector('#hud-layer')!;
    this.modeBadge = this.root.querySelector('#hud-mode-badge')!;
    this.posBadge = this.root.querySelector('#hud-pos-badge')!;
    this.hwName = this.root.querySelector('#hud-hw-name')!;
    this.hpFill = this.root.querySelector('#hud-hp-fill')!;
    this.hpText = this.root.querySelector('#hud-hp-text')!;
    this.progressWrap = this.root.querySelector('#hud-progress-wrap')!;
    this.progressFill = this.root.querySelector('#hud-prog-fill')!;
    this.progressText = this.root.querySelector('#hud-prog-text')!;
    this.tunnelBadge = this.root.querySelector('#hud-tunnel-badge')!;
    this.elapsedEl = this.root.querySelector('#hud-elapsed')!;
    this.distEl = this.root.querySelector('#hud-dist')!;
    this.creditsEl = this.root.querySelector('#hud-credits')!;

    this.speedEl = this.root.querySelector('#hud-speed')!;
    this.gearEl = this.root.querySelector('#hud-gear')!;
    this.rpmFill = this.root.querySelector('#hud-rpm-fill')!;
    this.nitroFill = this.root.querySelector('#hud-nitro-fill')!;
    this.fpsEl = this.root.querySelector('#hud-fps')!;

    this.nearMissToast = this.root.querySelector('#hud-nearmiss')!;
    this.nearMissStreakEl = this.root.querySelector('#hud-nm-streak')!;
    this.nearMissBonusEl = this.root.querySelector('#hud-nm-bonus')!;

    this.jumpToast = this.root.querySelector('#hud-jump-toast')!;
    this.jumpDistEl = this.root.querySelector('#hud-jump-dist')!;
    this.countdownEl = this.root.querySelector('#hud-countdown')!;

    this.camBtn = this.root.querySelector('#hud-btn-cam')!;
    this.weatherBtn = this.root.querySelector('#hud-btn-weather')!;
    this.trafficBtn = this.root.querySelector('#hud-btn-traffic')!;
    this.transBtn = this.root.querySelector('#hud-btn-trans')!;
    this.muteBtn = this.root.querySelector('#hud-btn-mute')!;

    this.camBtn.addEventListener('click', cb.onCycleCamera);
    this.weatherBtn.addEventListener('click', cb.onCycleWeather);
    this.trafficBtn.addEventListener('click', cb.onCycleTraffic);
    this.transBtn.addEventListener('click', cb.onToggleTransmission);
    this.muteBtn.addEventListener('click', cb.onToggleMute);
    this.root.querySelector('#hud-btn-garage')!.addEventListener('click', cb.onGarage);
    this.root.querySelector('#hud-btn-pause')!.addEventListener('click', cb.onPause);
  }

  public setVisible(visible: boolean): void {
    this.layer.classList.toggle('hidden', !visible);
  }

  public setQuickLabels(weatherLabel: string, trafficLabel: string, _qualityLabel: string, muted: boolean): void {
    this.weatherBtn.textContent = weatherLabel;
    this.trafficBtn.textContent = trafficLabel;
    this.muteBtn.textContent = muted ? 'MUTE' : 'SFX';
    this.muteBtn.classList.toggle('active', muted);
  }

  public update(t: TelemetrySnapshot): void {
    if (t.playMode === 'race') {
      this.modeBadge.textContent = `LVL ${t.levelNumber}`;
      this.posBadge.style.display = 'inline-flex';
      this.posBadge.textContent = `P${t.racePosition}/${t.totalRacers}`;
      this.posBadge.classList.toggle('lead', t.racePosition === 1);
      this.progressWrap.style.display = 'flex';
      const pct = Math.max(0, Math.min(100, (t.distanceKm / Math.max(0.1, t.raceDistanceKm)) * 100));
      this.progressFill.style.width = `${pct}%`;
      this.progressText.textContent = `${t.distanceKm.toFixed(1)}/${t.raceDistanceKm.toFixed(1)}km`;
    } else {
      this.modeBadge.textContent = 'FREE';
      this.posBadge.style.display = 'none';
      this.progressWrap.style.display = 'none';
    }

    this.hwName.textContent = t.highwayName;
    this.tunnelBadge.style.display = t.inTunnel ? 'inline-flex' : 'none';

    // Car Integrity / Health bar
    const hp = Math.max(0, Math.min(100, Math.round(t.healthPct)));
    this.hpFill.style.width = `${hp}%`;
    this.hpFill.classList.toggle('warn', hp <= 55 && hp > 25);
    this.hpFill.classList.toggle('crit', hp <= 25);
    this.hpText.textContent = `${hp}%`;

    this.elapsedEl.textContent = formatElapsed(t.elapsedSeconds);
    this.distEl.textContent = `${t.distanceKm.toFixed(2)} km`;
    this.creditsEl.textContent = `CR ${t.credits.toLocaleString()}`;

    this.speedEl.textContent = Math.round(t.speedKmh).toString();
    this.gearEl.textContent = t.gear <= 0 ? 'N' : `${t.gear}`;

    const rpmPct = Math.max(4, Math.min(100, (t.rpm / Math.max(1000, t.maxRpm)) * 100));
    this.rpmFill.style.width = `${rpmPct}%`;
    this.rpmFill.classList.toggle('redline', t.rpm >= t.redlineRpm * 0.96);
    this.rpmFill.classList.toggle('high', t.rpm >= t.redlineRpm * 0.72 && t.rpm < t.redlineRpm * 0.96);

    this.nitroFill.style.width = `${Math.round(t.nitro * 100)}%`;
    this.fpsEl.textContent = `${t.fps} FPS`;
    this.camBtn.textContent = CAMERA_LABELS[t.cameraMode].split(' ')[0].toUpperCase();
    this.transBtn.textContent = t.manualMode ? 'MAN' : 'AUTO';
    this.transBtn.classList.toggle('active', t.manualMode);

    // Countdown overlay (3 - 2 - 1 - GO!)
    if (t.countdownVal >= 0) {
      this.countdownEl.classList.add('visible');
      this.countdownEl.textContent = t.countdownVal === 0 ? 'GO!' : `${t.countdownVal}`;
      this.countdownEl.classList.toggle('go', t.countdownVal === 0);
    } else {
      this.countdownEl.classList.remove('visible');
    }

    // Air Jump toast
    if (t.jumpToastTimer > 0 && t.lastJumpM >= 8) {
      this.jumpToast.classList.add('visible');
      this.jumpDistEl.textContent = `${Math.round(t.lastJumpM)}m`;
    } else {
      this.jumpToast.classList.remove('visible');
    }

    // Near Miss toast
    if (t.nearMissTimer > 0) {
      this.nearMissToast.classList.add('visible');
      this.nearMissStreakEl.textContent = `×${t.nearMissStreak}`;
      this.nearMissBonusEl.textContent = `+${t.lastNearMissBonus}`;
    } else {
      this.nearMissToast.classList.remove('visible');
    }

    this.vignette.style.opacity = t.collisionFlash.toFixed(2);
  }
}
