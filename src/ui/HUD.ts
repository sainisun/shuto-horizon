import type { TelemetrySnapshot } from '../types';
import { CAMERA_LABELS } from '../camera/CameraRig';

export interface HUDCallbacks {
  onCycleCamera: () => void;
  onCycleWeather: () => void;
  onCycleTraffic: () => void;
  onCycleQuality: () => void;
  onToggleMute: () => void;
  onToggleTransmission: () => void;
  onPause: () => void;
}

function formatElapsed(sec: number): string {
  const s = Math.floor(sec);
  const mins = Math.floor(s / 60);
  const hrs = Math.floor(mins / 60);
  const remM = mins % 60;
  const remS = s % 60;
  if (hrs > 0) return `${hrs}:${String(remM).padStart(2, '0')}:${String(remS).padStart(2, '0')}`;
  return `${String(remM).padStart(2, '0')}:${String(remS).padStart(2, '0')}`;
}

export class HUD {
  private root: HTMLElement;
  private layer: HTMLElement;
  private vignette: HTMLElement;

  private hwJp!: HTMLElement;
  private hwName!: HTMLElement;
  private tunnelBadge!: HTMLElement;
  private dmgBadge!: HTMLElement;
  private elapsedEl!: HTMLElement;
  private distEl!: HTMLElement;
  private peakEl!: HTMLElement;
  private speedEl!: HTMLElement;
  private gearEl!: HTMLElement;
  private rpmFill!: HTMLElement;
  private nitroFill!: HTMLElement;
  private fpsEl!: HTMLElement;
  private nearMissToast!: HTMLElement;
  private nearMissStreakEl!: HTMLElement;
  private nearMissBonusEl!: HTMLElement;

  private camBtn!: HTMLButtonElement;
  private weatherBtn!: HTMLButtonElement;
  private trafficBtn!: HTMLButtonElement;
  private qualityBtn!: HTMLButtonElement;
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
          <div class="hud-highway-block">
            <div class="highway-badge">
              <span class="highway-jp" id="hud-hw-jp">C1</span>
              <span class="highway-name" id="hud-hw-name">Shuto C1</span>
              <span class="tunnel-indicator" id="hud-tunnel-badge" style="display:none">TUNNEL</span>
              <span class="damage-indicator" id="hud-dmg-badge" style="display:none">DMG 0%</span>
            </div>
            <div class="hud-stats-strip">
              <span class="hud-chip-val" id="hud-elapsed">00:00</span>
              <span class="hud-chip-sep">•</span>
              <span class="hud-chip-val" id="hud-dist">0.00 km</span>
              <span class="hud-chip-sep">•</span>
              <span class="hud-chip-val" id="hud-peak">0 km/h</span>
            </div>
          </div>

          <div class="hud-quick-bar">
            <button class="hud-icon-btn" id="hud-btn-cam" type="button" title="Cycle Camera (C)">CAM</button>
            <button class="hud-icon-btn desktop-only" id="hud-btn-weather" type="button" title="Cycle Weather">NIGHT RAIN</button>
            <button class="hud-icon-btn desktop-only" id="hud-btn-traffic" type="button" title="Traffic Density">MED</button>
            <button class="hud-icon-btn desktop-only" id="hud-btn-quality" type="button" title="Graphics Preset">HIGH</button>
            <button class="hud-icon-btn desktop-only" id="hud-btn-trans" type="button" title="Auto/Manual Shift (Q/E)">AUTO</button>
            <button class="hud-icon-btn desktop-only" id="hud-btn-mute" type="button" title="Mute Audio">SFX</button>
            <button class="hud-icon-btn" id="hud-btn-pause" type="button" title="Pause / Menu (Esc)">MENU</button>
          </div>
        </div>

        <div class="near-miss-toast" id="hud-nearmiss">
          <span class="near-miss-title">NEAR MISS</span>
          <span class="near-miss-streak" id="hud-nm-streak">×1</span>
          <span class="hud-stat-label" id="hud-nm-bonus">+180</span>
        </div>

        <div class="hud-bottom-row">
          <div class="hud-hints">
            <span><kbd>WASD</kbd> Drive</span>
            <span><kbd>SPACE</kbd> Drift</span>
            <span><kbd>SHIFT</kbd> Nitro</span>
            <span><kbd>Q</kbd><kbd>E</kbd> Shift</span>
            <span><kbd>C</kbd> Cam</span>
            <span><kbd>R</kbd> Repair/Reset</span>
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
    this.hwJp = this.root.querySelector('#hud-hw-jp')!;
    this.hwName = this.root.querySelector('#hud-hw-name')!;
    this.tunnelBadge = this.root.querySelector('#hud-tunnel-badge')!;
    this.dmgBadge = this.root.querySelector('#hud-dmg-badge')!;
    this.elapsedEl = this.root.querySelector('#hud-elapsed')!;
    this.distEl = this.root.querySelector('#hud-dist')!;
    this.peakEl = this.root.querySelector('#hud-peak')!;
    this.speedEl = this.root.querySelector('#hud-speed')!;
    this.gearEl = this.root.querySelector('#hud-gear')!;
    this.rpmFill = this.root.querySelector('#hud-rpm-fill')!;
    this.nitroFill = this.root.querySelector('#hud-nitro-fill')!;
    this.fpsEl = this.root.querySelector('#hud-fps')!;
    this.nearMissToast = this.root.querySelector('#hud-nearmiss')!;
    this.nearMissStreakEl = this.root.querySelector('#hud-nm-streak')!;
    this.nearMissBonusEl = this.root.querySelector('#hud-nm-bonus')!;

    this.camBtn = this.root.querySelector('#hud-btn-cam')!;
    this.weatherBtn = this.root.querySelector('#hud-btn-weather')!;
    this.trafficBtn = this.root.querySelector('#hud-btn-traffic')!;
    this.qualityBtn = this.root.querySelector('#hud-btn-quality')!;
    this.transBtn = this.root.querySelector('#hud-btn-trans')!;
    this.muteBtn = this.root.querySelector('#hud-btn-mute')!;

    this.camBtn.addEventListener('click', cb.onCycleCamera);
    this.weatherBtn.addEventListener('click', cb.onCycleWeather);
    this.trafficBtn.addEventListener('click', cb.onCycleTraffic);
    this.qualityBtn.addEventListener('click', cb.onCycleQuality);
    this.transBtn.addEventListener('click', cb.onToggleTransmission);
    this.muteBtn.addEventListener('click', cb.onToggleMute);
    this.root.querySelector('#hud-btn-pause')!.addEventListener('click', cb.onPause);
  }

  public setVisible(visible: boolean): void {
    this.layer.classList.toggle('hidden', !visible);
  }

  public setQuickLabels(weatherLabel: string, trafficLabel: string, qualityLabel: string, muted: boolean): void {
    this.weatherBtn.textContent = weatherLabel;
    this.trafficBtn.textContent = trafficLabel;
    this.qualityBtn.textContent = qualityLabel;
    this.muteBtn.textContent = muted ? 'MUTE' : 'SFX';
    this.muteBtn.classList.toggle('active', muted);
  }

  public update(t: TelemetrySnapshot): void {
    this.hwJp.textContent = t.highwayRegion;
    this.hwName.textContent = t.highwayName.split(' ')[0];
    this.tunnelBadge.style.display = t.inTunnel ? 'inline-flex' : 'none';
    if (t.damagePct >= 5) {
      this.dmgBadge.style.display = 'inline-flex';
      this.dmgBadge.textContent = `DMG ${t.damagePct}%`;
      this.dmgBadge.classList.toggle('severe', t.damagePct >= 45);
    } else {
      this.dmgBadge.style.display = 'none';
    }

    this.elapsedEl.textContent = formatElapsed(t.elapsedSeconds);
    this.distEl.textContent = `${t.distanceKm.toFixed(2)} km`;
    this.peakEl.textContent = `${Math.round(t.peakSpeedKmh)} km/h`;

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
