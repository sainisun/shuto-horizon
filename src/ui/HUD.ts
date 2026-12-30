import type { TelemetrySnapshot } from '../types';
import type { CityPhysics } from '../city/CityPhysics';
import type { CityTraffic } from '../city/CityTraffic';
import type { CityWorld } from '../city/CityWorld';
import { CAMERA_LABELS } from '../camera/CameraRig';
import { tr } from '../config/i18n';

export interface HUDCallbacks {
  onCycleCamera: () => void;
  onLookBackDown: () => void;
  onLookBackUp: () => void;
  onHorn: () => void;
  onToggleMusic: () => void;
  onToggleLang: () => void;
  onCycleWeather: () => void;
  onCycleTraffic: () => void;
  onToggleMute: () => void;
  onToggleTransmission: () => void;
  onGarage: () => void;
  onPause: () => void;
  onUTurn: () => void;
  onResetOrbit: () => void;
}

function formatElapsed(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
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
  private gapBadge!: HTMLElement;
  private hwName!: HTMLElement;
  private hpFill!: HTMLElement;
  private hpText!: HTMLElement;
  private progressWrap!: HTMLElement;
  private progressTrack!: HTMLElement;
  private progressFill!: HTMLElement;
  private progressText!: HTMLElement;
  private tunnelBadge!: HTMLElement;
  private draftBadge!: HTMLElement;
  private heatBadge!: HTMLElement;
  private zoneBadge!: HTMLElement;
  private signalPill!: HTMLElement;
  private minimapWrap!: HTMLElement;
  private minimapCtx: CanvasRenderingContext2D | null = null;
  private elapsedEl!: HTMLElement;
  private distEl!: HTMLElement;
  private coinsEl!: HTMLElement;
  private creditsEl!: HTMLElement;
  private koBadge!: HTMLElement;

  private speedEl!: HTMLElement;
  private gearEl!: HTMLElement;
  private rpmArc!: SVGPathElement;
  private rpmNeedle!: SVGGElement;
  private nitroFill!: HTMLElement;
  private fpsEl!: HTMLElement;

  private nearMissToast!: HTMLElement;
  private nearMissStreakEl!: HTMLElement;
  private nearMissBonusEl!: HTMLElement;
  private jumpToast!: HTMLElement;
  private jumpDistEl!: HTMLElement;
  private eventBanner!: HTMLElement;
  private countdownEl!: HTMLElement;

  private camBtn!: HTMLButtonElement;
  private musicBtn!: HTMLButtonElement;
  private langBtn!: HTMLButtonElement;
  private weatherBtn!: HTMLButtonElement;
  private trafficBtn!: HTMLButtonElement;
  private transBtn!: HTMLButtonElement;
  private muteBtn!: HTMLButtonElement;
  private pauseBtn!: HTMLButtonElement;
  private resetOrbitBtn!: HTMLButtonElement;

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
              <span class="hud-pos-badge" id="hud-pos-badge">P1/4</span>
              <span class="hud-gap-badge" id="hud-gap-badge" style="display:none">LEAD</span>
              <span class="highway-name" id="hud-hw-name">Metro Neon</span>
              <span class="zone-badge" id="hud-zone-badge" style="display:none">BAZAAR</span>
              <span class="signal-pill" id="hud-signal-pill" style="display:none">RED • STOP</span>
              <span class="ko-badge" id="hud-ko-badge" style="display:none">KO 15s</span>
              <span class="tunnel-indicator" id="hud-tunnel-badge" style="display:none">TUNNEL</span>
              <span class="draft-indicator" id="hud-draft-badge" style="display:none">DRAFT</span>
              <span class="ko-badge urgent" id="hud-heat-badge" style="display:none">HEAT ●</span>
            </div>

            <div class="hud-bars-line">
              <div class="hud-mini-bar">
                <span class="mini-label">HP</span>
                <div class="mini-track"><div class="mini-fill hp" id="hud-hp-fill" style="width:100%"></div></div>
                <span class="mini-val" id="hud-hp-text">100%</span>
              </div>

              <div class="hud-mini-bar wide" id="hud-progress-wrap">
                <div class="mini-track gap-strip" id="hud-prog-track">
                  <div class="mini-fill prog" id="hud-prog-fill" style="width:0%"></div>
                </div>
                <span class="mini-val" id="hud-prog-text">0.0/1.8km</span>
              </div>
            </div>

            <div class="hud-stats-strip">
              <span class="hud-chip-val" id="hud-elapsed">00:00</span>
              <span class="hud-chip-sep">•</span>
              <span class="hud-chip-val" id="hud-dist">0.00 km</span>
              <span class="hud-chip-sep">•</span>
              <span class="hud-chip-val coin" id="hud-coins">🪙 0</span>
              <span class="hud-chip-sep">•</span>
              <span class="hud-chip-val accent" id="hud-credits">CR 1,800</span>
            </div>

            <div class="city-minimap-wrap" id="city-minimap-wrap" style="display:none">
              <canvas id="city-minimap" width="128" height="128"></canvas>
              <span class="minimap-caption">GPS</span>
            </div>
          </div>

          <div class="hud-quick-bar">
            <button class="hud-icon-btn" id="hud-btn-cam" type="button" title="Camera (C)">CAM</button>
            <button class="hud-icon-btn" id="hud-btn-orbit-reset" type="button" title="Reset 360° View (O)" style="display:none">↺ 360°</button>
            <button class="hud-icon-btn" id="hud-btn-uturn" type="button" title="U-Turn / Change Direction (U)">⇄ TURN</button>
            <button class="hud-icon-btn desktop-only" id="hud-btn-rear" type="button" title="Hold Rear View (B)">REAR</button>
            <button class="hud-icon-btn desktop-only" id="hud-btn-horn" type="button" title="Horn (H)">HORN</button>
            <button class="hud-icon-btn desktop-only" id="hud-btn-music" type="button" title="Radio Music">♪</button>
            <button class="hud-icon-btn desktop-only" id="hud-btn-weather" type="button" title="Weather">NIGHT</button>
            <button class="hud-icon-btn desktop-only" id="hud-btn-traffic" type="button" title="Traffic">LOW</button>
            <button class="hud-icon-btn desktop-only" id="hud-btn-trans" type="button" title="Transmission">AUTO</button>
            <button class="hud-icon-btn desktop-only" id="hud-btn-mute" type="button" title="Audio">SFX</button>
            <button class="hud-icon-btn desktop-only" id="hud-btn-lang" type="button" title="Language">EN</button>
            <button class="hud-icon-btn" id="hud-btn-garage" type="button" title="Garage / Cars">CARS</button>
            <button class="hud-icon-btn accent" id="hud-btn-pause" type="button" title="Pause (Esc)">PAUSE</button>
          </div>
        </div>

        <div class="hud-center-alerts">
          <div class="countdown-banner" id="hud-countdown"></div>
          <div class="event-banner" id="hud-event-banner"></div>
          <div class="jump-toast" id="hud-jump-toast">
            <span class="jump-label">AIR JUMP</span>
            <span class="jump-dist" id="hud-jump-dist">0m</span>
          </div>
          <div class="near-miss-toast" id="hud-nearmiss">
            <span class="near-miss-title">NEAR MISS</span>
            <span class="near-miss-streak" id="hud-nm-streak">×1</span>
            <span class="hud-stat-label" id="hud-nm-bonus">+CR & NOS</span>
          </div>
        </div>

        <div class="hud-bottom-row">
          <div class="hud-hints">
            <span><kbd>WASD</kbd> Drive</span>
            <span><kbd>U</kbd> U-Turn</span>
            <span><kbd>Drag</kbd> 360°</span>
            <span><kbd>SPACE</kbd> Drift</span>
            <span><kbd>SHIFT</kbd> Nitro</span>
            <span><kbd>C</kbd> Cam</span>
            <span><kbd>P</kbd> Pause</span>
          </div>

          <div class="hud-cluster tach-cluster">
            <div class="fps-pill" id="hud-fps">60 FPS</div>
            <div class="tach-dial">
              <svg class="tach-svg" viewBox="0 0 180 180" aria-hidden="true">
                <circle cx="90" cy="90" r="82" fill="rgba(7,11,18,0.72)" stroke="rgba(255,255,255,0.22)" stroke-width="2" />
                <path d="M 33 145 A 78 78 0 1 1 147 145" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="8" stroke-linecap="round" />
                <path d="M 152 43 A 78 78 0 0 1 147 145" fill="none" stroke="rgba(239,68,68,0.55)" stroke-width="8" stroke-linecap="round" />
                <path id="hud-rpm-arc" d="M 33 145 A 78 78 0 1 1 147 145" fill="none" stroke="#22d3ee" stroke-width="8" stroke-linecap="round" stroke-dasharray="368" stroke-dashoffset="320" />
                <g id="hud-rpm-needle" transform="rotate(-135 90 90)">
                  <line x1="90" y1="90" x2="90" y2="20" stroke="#ef4444" stroke-width="3.2" stroke-linecap="round" />
                </g>
              </svg>
              <div class="tach-readout">
                <div class="speed-digits" id="hud-speed">0</div>
                <div class="speed-unit">KM/H</div>
                <span class="gear-circle" id="hud-gear">G1</span>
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
    this.gapBadge = this.root.querySelector('#hud-gap-badge')!;
    this.hwName = this.root.querySelector('#hud-hw-name')!;
    this.hpFill = this.root.querySelector('#hud-hp-fill')!;
    this.hpText = this.root.querySelector('#hud-hp-text')!;
    this.progressWrap = this.root.querySelector('#hud-progress-wrap')!;
    this.progressTrack = this.root.querySelector('#hud-prog-track')!;
    this.progressFill = this.root.querySelector('#hud-prog-fill')!;
    this.progressText = this.root.querySelector('#hud-prog-text')!;
    this.tunnelBadge = this.root.querySelector('#hud-tunnel-badge')!;
    this.draftBadge = this.root.querySelector('#hud-draft-badge')!;
    this.heatBadge = this.root.querySelector('#hud-heat-badge')!;
    this.zoneBadge = this.root.querySelector('#hud-zone-badge')!;
    this.signalPill = this.root.querySelector('#hud-signal-pill')!;
    this.minimapWrap = this.root.querySelector('#city-minimap-wrap')!;
    const mmCanvas = this.root.querySelector('#city-minimap') as HTMLCanvasElement | null;
    this.minimapCtx = mmCanvas ? mmCanvas.getContext('2d') : null;
    this.koBadge = this.root.querySelector('#hud-ko-badge')!;
    this.elapsedEl = this.root.querySelector('#hud-elapsed')!;
    this.distEl = this.root.querySelector('#hud-dist')!;
    this.coinsEl = this.root.querySelector('#hud-coins')!;
    this.creditsEl = this.root.querySelector('#hud-credits')!;

    this.speedEl = this.root.querySelector('#hud-speed')!;
    this.gearEl = this.root.querySelector('#hud-gear')!;
    this.rpmArc = this.root.querySelector('#hud-rpm-arc')!;
    this.rpmNeedle = this.root.querySelector('#hud-rpm-needle')!;
    this.nitroFill = this.root.querySelector('#hud-nitro-fill')!;
    this.fpsEl = this.root.querySelector('#hud-fps')!;

    this.nearMissToast = this.root.querySelector('#hud-nearmiss')!;
    this.nearMissStreakEl = this.root.querySelector('#hud-nm-streak')!;
    this.nearMissBonusEl = this.root.querySelector('#hud-nm-bonus')!;
    this.jumpToast = this.root.querySelector('#hud-jump-toast')!;
    this.jumpDistEl = this.root.querySelector('#hud-jump-dist')!;
    this.eventBanner = this.root.querySelector('#hud-event-banner')!;
    this.countdownEl = this.root.querySelector('#hud-countdown')!;

    this.camBtn = this.root.querySelector('#hud-btn-cam')!;
    this.musicBtn = this.root.querySelector('#hud-btn-music')!;
    this.langBtn = this.root.querySelector('#hud-btn-lang')!;
    this.weatherBtn = this.root.querySelector('#hud-btn-weather')!;
    this.trafficBtn = this.root.querySelector('#hud-btn-traffic')!;
    this.transBtn = this.root.querySelector('#hud-btn-trans')!;
    this.muteBtn = this.root.querySelector('#hud-btn-mute')!;
    this.pauseBtn = this.root.querySelector('#hud-btn-pause')!;
    this.resetOrbitBtn = this.root.querySelector('#hud-btn-orbit-reset')!;

    const rearBtn = this.root.querySelector('#hud-btn-rear')!;
    rearBtn.addEventListener('pointerdown', cb.onLookBackDown);
    rearBtn.addEventListener('pointerup', cb.onLookBackUp);
    rearBtn.addEventListener('pointerleave', cb.onLookBackUp);
    this.root.querySelector('#hud-btn-horn')!.addEventListener('click', cb.onHorn);
    this.root.querySelector('#hud-btn-uturn')!.addEventListener('click', cb.onUTurn);
    this.resetOrbitBtn.addEventListener('click', cb.onResetOrbit);
    this.camBtn.addEventListener('click', cb.onCycleCamera);
    this.musicBtn.addEventListener('click', cb.onToggleMusic);
    this.langBtn.addEventListener('click', cb.onToggleLang);
    this.weatherBtn.addEventListener('click', cb.onCycleWeather);
    this.trafficBtn.addEventListener('click', cb.onCycleTraffic);
    this.transBtn.addEventListener('click', cb.onToggleTransmission);
    this.muteBtn.addEventListener('click', cb.onToggleMute);
    this.root.querySelector('#hud-btn-garage')!.addEventListener('click', cb.onGarage);
    this.pauseBtn.addEventListener('click', cb.onPause);
  }

  public setOrbitActive(active: boolean): void {
    this.resetOrbitBtn.style.display = active ? 'inline-flex' : 'none';
    this.resetOrbitBtn.classList.toggle('active', active);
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
    const lang = t.language;
    this.pauseBtn.textContent = tr(lang, 'pause');
    this.langBtn.textContent = tr(lang, 'langLabel');
    this.musicBtn.classList.toggle('active', t.musicEnabled);

    if (t.playMode === 'race' || t.playMode === 'knockout') {
      this.modeBadge.textContent = t.playMode === 'knockout' ? 'KO' : `LVL ${t.levelNumber}`;
      this.posBadge.style.display = 'inline-flex';
      this.posBadge.textContent = `P${t.racePosition}/${t.totalRacers}`;
      this.posBadge.classList.toggle('lead', t.racePosition === 1);
      this.gapBadge.style.display = 'inline-flex';
      this.gapBadge.textContent = t.racePosition === 1 ? 'LEAD' : `+${t.leaderGapM}m`;
      this.progressWrap.style.display = 'flex';
      const pct = Math.max(0, Math.min(100, (t.distanceKm / Math.max(0.1, t.raceDistanceKm)) * 100));
      this.progressFill.style.width = `${pct}%`;
      this.progressText.textContent = `${t.distanceKm.toFixed(1)}/${t.raceDistanceKm.toFixed(1)}km`;

      // Render live player & rival marker dots on race progress strip!
      this.progressTrack.querySelectorAll('.race-dot').forEach((n) => n.remove());
      for (const dot of t.raceDots) {
        const el = document.createElement('span');
        el.className = `race-dot ${dot.isPlayer ? 'player' : ''}`;
        el.style.left = `${(dot.frac * 100).toFixed(1)}%`;
        el.style.background = dot.color;
        this.progressTrack.appendChild(el);
      }

      if (t.playMode === 'knockout') {
        this.koBadge.style.display = 'inline-flex';
        this.koBadge.textContent = `KO ${Math.ceil(t.knockoutTimerSec)}s`;
        this.koBadge.classList.toggle('urgent', t.knockoutTimerSec < 5);
      } else {
        this.koBadge.style.display = 'none';
      }
    } else if (t.playMode === 'time_attack') {
      this.modeBadge.textContent = 'TIME';
      this.posBadge.style.display = 'none';
      this.gapBadge.style.display = 'none';
      this.koBadge.style.display = 'inline-flex';
      this.koBadge.textContent = `${Math.max(0, t.timeRemainingSec).toFixed(1)}s`;
      this.koBadge.classList.toggle('urgent', t.timeRemainingSec < 10);
      this.progressWrap.style.display = 'flex';
      const pct = Math.max(0, Math.min(100, (t.distanceKm / Math.max(0.1, t.raceDistanceKm)) * 100));
      this.progressFill.style.width = `${pct}%`;
      this.progressText.textContent = `${t.distanceKm.toFixed(1)}/${t.raceDistanceKm.toFixed(1)}km`;
    } else if (t.playMode === 'tokyo_city' || t.playMode === 'jaipur_city') {
      this.modeBadge.textContent = t.playMode === 'jaipur_city' ? 'JAIPUR' : 'TOKYO';
      this.posBadge.style.display = 'none';
      this.gapBadge.style.display = 'none';
      this.koBadge.style.display = 'none';
      this.progressWrap.style.display = 'none';
    } else {
      this.modeBadge.textContent = 'FREE';
      this.posBadge.style.display = 'none';
      this.gapBadge.style.display = 'none';
      this.koBadge.style.display = 'none';
      this.progressWrap.style.display = 'none';
    }

    const inCity = t.playMode === 'tokyo_city' || t.playMode === 'jaipur_city';
    this.minimapWrap.style.display = inCity ? 'block' : 'none';
    if (inCity && t.cityZone) {
      this.zoneBadge.style.display = 'inline-flex';
      this.zoneBadge.textContent = t.cityZone;
    } else {
      this.zoneBadge.style.display = 'none';
    }
    if (inCity && t.signalState) {
      this.signalPill.style.display = 'inline-flex';
      this.signalPill.className = `signal-pill ${t.signalState}`;
      this.signalPill.textContent = t.signalState === 'red' ? '● RED STOP' : t.signalState === 'yellow' ? '● YELLOW' : '● GREEN GO';
    } else {
      this.signalPill.style.display = 'none';
    }

    this.hwName.textContent = t.highwayName;
    this.tunnelBadge.style.display = t.inTunnel ? 'inline-flex' : 'none';
    this.draftBadge.style.display = t.slipstreaming ? 'inline-flex' : 'none';
    this.draftBadge.textContent = tr(lang, 'slipstream');
    const heat = t.heatLevel ?? 0;
    if (heat >= 1) {
      this.heatBadge.style.display = 'inline-flex';
      this.heatBadge.textContent = `HEAT ${'●'.repeat(Math.min(3, heat))}`;
    } else {
      this.heatBadge.style.display = 'none';
    }

    const hp = Math.max(0, Math.min(100, Math.round(t.healthPct)));
    this.hpFill.style.width = `${hp}%`;
    this.hpFill.classList.toggle('warn', hp <= 55 && hp > 25);
    this.hpFill.classList.toggle('crit', hp <= 25);
    this.hpText.textContent = `${hp}%`;

    this.elapsedEl.textContent = formatElapsed(t.elapsedSeconds);
    this.distEl.textContent = `${t.distanceKm.toFixed(2)} km`;
    this.coinsEl.textContent = `🪙 ${t.coinsCollected}`;
    this.creditsEl.textContent = `CR ${t.credits.toLocaleString()}`;

    this.speedEl.textContent = Math.round(t.speedKmh).toString();
    this.gearEl.textContent = t.gear === -1 ? 'R' : t.gear <= 0 ? 'N' : `G${t.gear}`;

    // Animated Circular Motorsport Tachometer Arc + Sweeping Needle
    const rpmFrac = Math.max(0.03, Math.min(1, t.rpm / Math.max(1000, t.maxRpm)));
    const arcLen = 368;
    this.rpmArc.setAttribute('stroke-dashoffset', String(Math.round(arcLen * (1 - rpmFrac))));
    this.rpmArc.setAttribute('stroke', t.rpm >= t.redlineRpm * 0.95 ? '#ef4444' : t.rpm >= t.redlineRpm * 0.72 ? '#f59e0b' : '#22d3ee');
    const needleDeg = -135 + rpmFrac * 270;
    this.rpmNeedle.setAttribute('transform', `rotate(${needleDeg.toFixed(1)} 90 90)`);

    this.nitroFill.style.width = `${Math.round(t.nitro * 100)}%`;
    this.fpsEl.textContent = `${t.fps} FPS`;
    this.camBtn.textContent = CAMERA_LABELS[t.cameraMode].split(' ')[0].toUpperCase();
    this.transBtn.textContent = t.manualMode ? 'MAN' : 'AUTO';
    this.transBtn.classList.toggle('active', t.manualMode);

    if (t.countdownVal >= 0) {
      this.countdownEl.classList.add('visible');
      this.countdownEl.textContent = t.countdownVal === 0 ? 'GO!' : `${t.countdownVal}`;
      this.countdownEl.classList.toggle('go', t.countdownVal === 0);
    } else {
      this.countdownEl.classList.remove('visible');
    }

    if (t.alertTimer > 0 && t.alertText) {
      this.eventBanner.textContent = t.alertText;
      this.eventBanner.className = `event-banner visible ${t.alertKind}`;
    } else {
      this.eventBanner.className = 'event-banner';
    }

    if (t.jumpToastTimer > 0 && t.lastJumpM >= 8) {
      this.jumpToast.classList.add('visible');
      this.jumpDistEl.textContent = `${Math.round(t.lastJumpM)}m`;
    } else {
      this.jumpToast.classList.remove('visible');
    }

    if (t.nearMissTimer > 0) {
      this.nearMissToast.classList.add('visible');
      this.nearMissStreakEl.textContent = `×${t.nearMissStreak}`;
      this.nearMissBonusEl.textContent = `+${t.lastNearMissBonus} CR • +NOS`;
    } else {
      this.nearMissToast.classList.remove('visible');
    }

    this.vignette.style.opacity = t.collisionFlash.toFixed(2);
  }

  public drawCityMinimap(world: CityWorld, physics: CityPhysics, traffic: CityTraffic): void {
    if (!this.minimapCtx) return;
    world.drawMinimap(this.minimapCtx, 128, physics.x, physics.z, physics.yaw, traffic.getPositions());
  }
}
