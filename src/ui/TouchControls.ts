export interface TouchState {
  left: boolean;
  right: boolean;
  gas: boolean;
  brake: boolean;
  nitro: boolean;
  drift: boolean;
  tiltEnabled: boolean;
  tiltSteer: number;
}

type OrientationEventWithPerm = typeof DeviceOrientationEvent & {
  requestPermission?: () => Promise<'granted' | 'denied'>;
};

/**
 * 100% Driver-controlled multi-touch mobile controls (NO autopilot, NO auto-gas, NO auto-steering).
 * Clean non-overlapping bottom dock leaving the road view and top HUD completely clear.
 */
export class TouchControls {
  public readonly state: TouchState = {
    left: false,
    right: false,
    gas: false,
    brake: false,
    nitro: false,
    drift: false,
    tiltEnabled: false,
    tiltSteer: 0,
  };

  private layer: HTMLElement;
  private isTouchDevice: boolean;
  private tiltCalibAngle: number | null = null;
  private activePointers = new Map<string, Set<number>>();
  private orientationListening = false;

  constructor(container: HTMLElement) {
    this.isTouchDevice =
      'ontouchstart' in window || navigator.maxTouchPoints > 0 || window.matchMedia('(pointer: coarse)').matches;

    container.innerHTML = `
      <div class="touch-layer" id="touch-layer">
        <div class="touch-bottom-controls">
          <div class="touch-group touch-left-group">
            <button class="touch-btn steer-btn" data-t="left" type="button" aria-label="Steer Left">◀</button>
            <button class="touch-btn steer-btn" data-t="right" type="button" aria-label="Steer Right">▶</button>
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

    window.addEventListener('blur', () => this.clearAllButtons());
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.clearAllButtons();
    });
  }

  private clearAllButtons(): void {
    this.activePointers.forEach((set, key) => {
      set.clear();
      const k = key as 'left' | 'right' | 'gas' | 'brake' | 'nitro' | 'drift';
      this.state[k] = false;
    });
    this.layer.querySelectorAll('.touch-btn.pressed').forEach((el) => el.classList.remove('pressed'));
  }

  public async toggleTilt(): Promise<boolean> {
    if (this.state.tiltEnabled) {
      this.state.tiltEnabled = false;
      this.state.tiltSteer = 0;
      this.tiltCalibAngle = null;
      return false;
    }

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

    this.state.tiltEnabled = true;
    this.tiltCalibAngle = null;
    this.enableOrientationListener();
    return true;
  }

  private enableOrientationListener(): void {
    if (this.orientationListening) return;
    this.orientationListening = true;

    window.addEventListener('deviceorientation', (e: DeviceOrientationEvent) => {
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
        this.tiltCalibAngle = Math.abs(rawTilt) < 12 ? rawTilt : 0;
      }

      const delta = rawTilt - (this.tiltCalibAngle ?? 0);
      const deadzone = 2.0;
      const maxRange = 17.5;
      let norm = 0;
      if (Math.abs(delta) > deadzone) {
        const mag = Math.min(1, (Math.abs(delta) - deadzone) / (maxRange - deadzone));
        norm = Math.sign(delta) * mag;
      }

      this.state.tiltSteer = this.state.tiltSteer * 0.68 + norm * 0.32;
    });
  }

  public setDrivingVisible(visible: boolean): void {
    this.layer.classList.toggle('enabled', visible && this.isTouchDevice);
    if (!visible) this.clearAllButtons();
  }
}
