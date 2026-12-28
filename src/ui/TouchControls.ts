import type { SteeringMode } from '../types';

export interface TouchState {
  left: boolean;
  right: boolean;
  gas: boolean;
  brake: boolean;
  nitro: boolean;
  drift: boolean;
  steeringMode: SteeringMode;
  tiltEnabled: boolean;
  tiltSteer: number;
  wheelSteer: number;
}

type OrientationEventWithPerm = typeof DeviceOrientationEvent & {
  requestPermission?: () => Promise<'granted' | 'denied'>;
};

/**
 * 100% Driver-controlled multi-touch mobile controls with 3 selectable steering modes:
 * 1) BUTTONS  — classic responsive ◀ ▶ buttons
 * 2) TILT     — gyroscope tilt left/right (iOS Safari + Android Chrome, all orientations + live meter + recenter!)
 * 3) WHEEL    — draggable rotatable sports steering wheel with red 12-o'clock marker & auto-return
 */
export class TouchControls {
  public readonly state: TouchState = {
    left: false,
    right: false,
    gas: false,
    brake: false,
    nitro: false,
    drift: false,
    steeringMode: 'buttons',
    tiltEnabled: false,
    tiltSteer: 0,
    wheelSteer: 0,
  };

  private layer: HTMLElement;
  private isTouchDevice: boolean;
  private tiltCalibAngle: number | null = null;
  private activePointers = new Map<string, Set<number>>();
  private orientationListening = false;
  private wheelEl!: HTMLElement;
  private wheelSvg!: HTMLElement;
  private btnSteerWrap!: HTMLElement;
  private tiltMeterWrap!: HTMLElement;
  private tiltDot!: HTMLElement;
  private modePillBtn!: HTMLButtonElement;
  private onModeChangeCb?: (m: SteeringMode) => void;
  private wheelPointerId: number | null = null;
  private wheelAngleDeg = 0;

  constructor(container: HTMLElement, onModeChange?: (m: SteeringMode) => void) {
    this.onModeChangeCb = onModeChange;
    this.isTouchDevice =
      'ontouchstart' in window || navigator.maxTouchPoints > 0 || window.matchMedia('(pointer: coarse)').matches;

    container.innerHTML = `
      <div class="touch-layer" id="touch-layer">
        <div class="touch-steer-bar">
          <button class="touch-mini-pill" id="touch-mode-pill" type="button">CTRL: BTN</button>
          <button class="touch-mini-pill" id="touch-recenter-pill" type="button" style="display:none">⌖</button>
          <div class="tilt-meter" id="touch-tilt-meter" style="display:none">
            <span>◀</span>
            <div class="tilt-track"><div class="tilt-dot" id="touch-tilt-dot"></div></div>
            <span>▶</span>
          </div>
        </div>

        <div class="touch-bottom-controls">
          <div class="touch-group touch-left-group">
            <div class="steer-buttons-wrap" id="steer-buttons-wrap">
              <button class="touch-btn steer-btn" data-t="left" type="button" aria-label="Steer Left">◀</button>
              <button class="touch-btn steer-btn" data-t="right" type="button" aria-label="Steer Right">▶</button>
            </div>
            <div class="steer-wheel-wrap" id="steer-wheel-wrap" style="display:none" aria-label="Steering Wheel">
              <div class="steer-wheel-svg" id="steer-wheel-svg">
                <svg viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="50" fill="rgba(10,14,22,0.58)" stroke="#e2e8f0" stroke-width="11"/>
                  <rect x="55" y="4" width="10" height="12" rx="2" fill="#ef4444"/>
                  <line x1="16" y1="60" x2="104" y2="60" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
                  <line x1="60" y1="60" x2="60" y2="104" stroke="#94a3b8" stroke-width="10" stroke-linecap="round"/>
                  <circle cx="60" cy="60" r="15" fill="#111827" stroke="#f59e0b" stroke-width="3"/>
                </svg>
              </div>
            </div>
            <button class="touch-btn drift-btn" data-t="drift" type="button" aria-label="Drift">DRFT</button>
          </div>
          <div class="touch-group touch-right-group">
            <button class="touch-btn nitro" data-t="nitro" type="button" aria-label="Nitro">NOS</button>
            <button class="touch-btn brake" data-t="brake" type="button" aria-label="Brake">BRK</button>
            <button class="touch-btn gas" data-t="gas" type="button" aria-label="Gas">GAS</button>
          </div>
        </div>
      </div>
    `;

    this.layer = container.querySelector('#touch-layer')!;
    this.btnSteerWrap = container.querySelector('#steer-buttons-wrap')!;
    this.wheelEl = container.querySelector('#steer-wheel-wrap')!;
    this.wheelSvg = container.querySelector('#steer-wheel-svg')!;
    this.tiltMeterWrap = container.querySelector('#touch-tilt-meter')!;
    this.tiltDot = container.querySelector('#touch-tilt-dot')!;
    this.modePillBtn = container.querySelector('#touch-mode-pill')!;

    this.modePillBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const order: SteeringMode[] = ['buttons', 'tilt', 'wheel'];
      const next = order[(order.indexOf(this.state.steeringMode) + 1) % order.length];
      void this.setSteeringMode(next);
      this.onModeChangeCb?.(next);
    });

    container.querySelector('#touch-recenter-pill')!.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.recenterTilt();
    });

    this.bindButtonControls();
    this.bindWheelControls();

    window.addEventListener('blur', () => this.clearAllButtons());
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.clearAllButtons();
    });
  }

  private bindButtonControls(): void {
    this.layer.querySelectorAll('[data-t]').forEach((el) => {
      const btn = el as HTMLButtonElement;
      const key = btn.getAttribute('data-t') as 'left' | 'right' | 'gas' | 'brake' | 'nitro' | 'drift';
      this.activePointers.set(key, new Set());

      const syncPressed = () => {
        const active = (this.activePointers.get(key)?.size ?? 0) > 0;
        this.state[key] = active;
        btn.classList.toggle('pressed', active);
      };
      const addPtr = (e: PointerEvent) => {
        e.preventDefault();
        e.stopPropagation();
        try { btn.setPointerCapture(e.pointerId); } catch { /* ignore */ }
        this.activePointers.get(key)!.add(e.pointerId);
        syncPressed();
      };
      const remPtr = (e: PointerEvent) => {
        e.preventDefault();
        e.stopPropagation();
        this.activePointers.get(key)!.delete(e.pointerId);
        syncPressed();
      };

      btn.addEventListener('pointerdown', addPtr);
      btn.addEventListener('pointerup', remPtr);
      btn.addEventListener('pointercancel', remPtr);
      btn.addEventListener('lostpointercapture', remPtr);
      btn.addEventListener('contextmenu', (e) => e.preventDefault());
    });
  }

  private bindWheelControls(): void {
    const calcAngle = (e: PointerEvent) => {
      const rect = this.wheelEl.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      // Combine horizontal swipe + angle so both rotating & dragging left/right feel natural!
      const rawDeg = Math.max(-105, Math.min(105, (dx / Math.max(24, rect.width * 0.42)) * 90 + (dy < -10 ? Math.atan2(dx, -dy) * 30 : 0)));
      this.wheelAngleDeg = rawDeg;
      this.state.wheelSteer = Math.max(-1, Math.min(1, rawDeg / 85));
      this.wheelSvg.style.transform = `rotate(${this.wheelAngleDeg.toFixed(1)}deg)`;
    };

    const endDrag = () => {
      this.wheelPointerId = null;
      this.wheelAngleDeg = 0;
      this.state.wheelSteer = 0;
      this.wheelSvg.style.transform = 'rotate(0deg)';
    };

    this.wheelEl.addEventListener('pointerdown', (e: PointerEvent) => {
      e.preventDefault();
      e.stopPropagation();
      this.wheelPointerId = e.pointerId;
      try { this.wheelEl.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      calcAngle(e);
    });
    this.wheelEl.addEventListener('pointermove', (e: PointerEvent) => {
      if (this.wheelPointerId !== e.pointerId) return;
      e.preventDefault();
      calcAngle(e);
    });
    this.wheelEl.addEventListener('pointerup', endDrag);
    this.wheelEl.addEventListener('pointercancel', endDrag);
    this.wheelEl.addEventListener('lostpointercapture', endDrag);
  }

  public async setSteeringMode(mode: SteeringMode): Promise<SteeringMode> {
    if (mode === 'tilt') {
      const ok = await this.enableTiltSensor();
      if (!ok) {
        // Still allow tilt visual fallback indication, or show brief note
        this.state.steeringMode = 'tilt';
        this.state.tiltEnabled = true;
      } else {
        this.state.steeringMode = 'tilt';
        this.state.tiltEnabled = true;
      }
    } else {
      this.state.steeringMode = mode;
      this.state.tiltEnabled = false;
      this.state.tiltSteer = 0;
      this.tiltCalibAngle = null;
    }

    this.state.left = false;
    this.state.right = false;
    this.state.wheelSteer = 0;
    this.wheelAngleDeg = 0;
    this.wheelSvg.style.transform = 'rotate(0deg)';
    this.syncModeUI();
    return this.state.steeringMode;
  }

  private syncModeUI(): void {
    const m = this.state.steeringMode;
    const show = this.drivingVisible && (this.isTouchDevice || m !== 'buttons');
    this.layer.classList.toggle('enabled', show);
    document.body.classList.toggle('touch-controls-active', show);
    this.btnSteerWrap.style.display = m === 'buttons' ? 'flex' : 'none';
    this.wheelEl.style.display = m === 'wheel' ? 'flex' : 'none';
    this.tiltMeterWrap.style.display = m === 'tilt' ? 'inline-flex' : 'none';
    const recBtn = this.layer.querySelector('#touch-recenter-pill') as HTMLElement | null;
    if (recBtn) recBtn.style.display = m === 'tilt' ? 'inline-flex' : 'none';
    this.modePillBtn.textContent = m === 'tilt' ? 'CTRL: TILT' : m === 'wheel' ? 'CTRL: WHEEL' : 'CTRL: BTN';
  }

  private async enableTiltSensor(): Promise<boolean> {
    if (typeof DeviceOrientationEvent === 'undefined') return false;
    const ctor = DeviceOrientationEvent as OrientationEventWithPerm;
    if (typeof ctor.requestPermission === 'function') {
      try {
        const res = await ctor.requestPermission();
        if (res !== 'granted') return false;
      } catch {
        return false;
      }
    }
    this.tiltCalibAngle = null;
    this.enableOrientationListener();
    return true;
  }

  public async toggleTilt(): Promise<boolean> {
    if (this.state.steeringMode === 'tilt') {
      await this.setSteeringMode('buttons');
      return false;
    }
    await this.setSteeringMode('tilt');
    return true;
  }

  public recenterTilt(): void {
    this.tiltCalibAngle = null;
    this.state.tiltSteer = 0;
    this.tiltDot.style.left = '50%';
  }

  private enableOrientationListener(): void {
    if (this.orientationListening) return;
    this.orientationListening = true;

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (!this.state.tiltEnabled || (e.gamma === null && e.beta === null)) return;

      const angle =
        (screen.orientation && typeof screen.orientation.angle === 'number'
          ? screen.orientation.angle
          : (window as unknown as { orientation?: number }).orientation ?? 0) % 360;

      let rawTilt = 0;
      if (angle === 90) rawTilt = e.beta ?? 0;
      else if (angle === 270 || angle === -90) rawTilt = -(e.beta ?? 0);
      else rawTilt = e.gamma ?? 0;

      if (this.tiltCalibAngle === null) {
        this.tiltCalibAngle = Math.abs(rawTilt) < 16 ? rawTilt : 0;
      }

      const delta = rawTilt - (this.tiltCalibAngle ?? 0);
      const deadzone = 1.6;
      const maxRange = 18.0;
      let norm = 0;
      if (Math.abs(delta) > deadzone) {
        const mag = Math.min(1, (Math.abs(delta) - deadzone) / (maxRange - deadzone));
        norm = Math.sign(delta) * mag;
      }

      this.state.tiltSteer = this.state.tiltSteer * 0.62 + norm * 0.38;
      this.tiltDot.style.left = `${(50 + this.state.tiltSteer * 44).toFixed(1)}%`;
    };

    window.addEventListener('deviceorientation', handleOrientation, true);
    window.addEventListener('deviceorientationabsolute' as keyof WindowEventMap, handleOrientation as EventListener, true);
  }

  private clearAllButtons(): void {
    this.activePointers.forEach((set, key) => {
      set.clear();
      const k = key as 'left' | 'right' | 'gas' | 'brake' | 'nitro' | 'drift';
      this.state[k] = false;
    });
    this.state.wheelSteer = 0;
    this.wheelAngleDeg = 0;
    this.wheelSvg.style.transform = 'rotate(0deg)';
    this.layer.querySelectorAll('.touch-btn.pressed').forEach((el) => el.classList.remove('pressed'));
  }

  private drivingVisible = false;

  public setDrivingVisible(visible: boolean): void {
    this.drivingVisible = visible;
    const show = visible && (this.isTouchDevice || this.state.steeringMode !== 'buttons');
    this.layer.classList.toggle('enabled', show);
    document.body.classList.toggle('touch-controls-active', show);
    if (!show) this.clearAllButtons();
    else this.syncModeUI();
  }
}
