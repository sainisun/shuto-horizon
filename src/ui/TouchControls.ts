export interface TouchState {
  left: boolean;
  right: boolean;
  gas: boolean;
  brake: boolean;
  nitro: boolean;
  drift: boolean;
  autoGas: boolean;
  tiltEnabled: boolean;
  tiltSteer: number; // -1 (left) to +1 (right)
}

type OrientationEventWithPerm = typeof DeviceOrientationEvent & {
  requestPermission?: () => Promise<'granted' | 'denied'>;
};

/**
 * Reliable multi-touch mobile controls + smooth gyroscope/tilt steering.
 * Supports Android & iOS Safari, landscape-left, landscape-right, and portrait orientations.
 */
export class TouchControls {
  public readonly state: TouchState = {
    left: false,
    right: false,
    gas: false,
    brake: false,
    nitro: false,
    drift: false,
    autoGas: true, // Default ON on touch devices so players can tilt-steer effortlessly right away!
    tiltEnabled: false,
    tiltSteer: 0,
  };

  private layer: HTMLElement;
  private isTouchDevice: boolean;
  private tiltBtn!: HTMLButtonElement;
  private autoGasBtn!: HTMLButtonElement;
  private tiltHintEl!: HTMLElement;
  private tiltCalibAngle: number | null = null;
  private activePointers = new Map<string, Set<number>>();
  private orientationListening = false;

  constructor(container: HTMLElement) {
    this.isTouchDevice =
      'ontouchstart' in window || navigator.maxTouchPoints > 0 || window.matchMedia('(pointer: coarse)').matches;

    container.innerHTML = `
      <div class="touch-layer" id="touch-layer">
        <div class="touch-top-bar">
          <button class="touch-pill-btn" id="touch-tilt-btn" type="button">TILT: OFF</button>
          <button class="touch-pill-btn active" id="touch-autogas-btn" type="button">AUTO GAS: ON</button>
          <span class="touch-tilt-hint" id="touch-tilt-hint" style="display:none">Tilt phone ◀ ▶ to steer</span>
        </div>

        <div class="touch-bottom-controls">
          <div class="touch-group touch-left-group">
            <button class="touch-btn steer-btn" data-t="left" type="button" aria-label="Steer Left">◀</button>
            <button class="touch-btn steer-btn" data-t="right" type="button" aria-label="Steer Right">▶</button>
            <button class="touch-btn drift-btn" data-t="drift" type="button" aria-label="Handbrake Drift">DRFT</button>
          </div>
          <div class="touch-group touch-right-group">
            <button class="touch-btn nitro" data-t="nitro" type="button" aria-label="Nitro Boost">NOS</button>
            <button class="touch-btn brake" data-t="brake" type="button" aria-label="Brake">BRK</button>
            <button class="touch-btn gas" data-t="gas" type="button" aria-label="Throttle">GAS</button>
          </div>
        </div>
      </div>
    `;

    this.layer = container.querySelector('#touch-layer')!;
    this.tiltBtn = container.querySelector('#touch-tilt-btn')!;
    this.autoGasBtn = container.querySelector('#touch-autogas-btn')!;
    this.tiltHintEl = container.querySelector('#touch-tilt-hint')!;

    // Multi-touch reliable binding using pointerId + touch fallback & preventDefault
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

    // Clear stuck states when app/tab loses focus
    window.addEventListener('blur', () => this.clearAllButtons());
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.clearAllButtons();
    });

    // TILT steering toggle (handles iOS 13+ permission prompt + Android immediate enable)
    this.tiltBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      void this.toggleTilt();
    });

    // AUTO GAS toggle
    this.autoGasBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.state.autoGas = !this.state.autoGas;
      this.autoGasBtn.textContent = this.state.autoGas ? 'AUTO GAS: ON' : 'AUTO GAS: OFF';
      this.autoGasBtn.classList.toggle('active', this.state.autoGas);
    });

    // On Android Chrome / non-iOS touch devices, auto-attach orientation listener silently
    if (this.isTouchDevice && typeof DeviceOrientationEvent !== 'undefined') {
      const ctor = DeviceOrientationEvent as OrientationEventWithPerm;
      if (typeof ctor.requestPermission !== 'function') {
        this.enableOrientationListener(true);
      }
    }
  }

  private clearAllButtons(): void {
    this.activePointers.forEach((set, key) => {
      set.clear();
      const k = key as 'left' | 'right' | 'gas' | 'brake' | 'nitro' | 'drift';
      this.state[k] = false;
    });
    this.layer.querySelectorAll('.touch-btn.pressed').forEach((el) => el.classList.remove('pressed'));
  }

  public async toggleTilt(): Promise<void> {
    if (this.state.tiltEnabled) {
      this.state.tiltEnabled = false;
      this.state.tiltSteer = 0;
      this.tiltCalibAngle = null;
      this.updateTiltUI();
      return;
    }

    if (typeof DeviceOrientationEvent === 'undefined') {
      this.tiltBtn.textContent = 'TILT: N/A';
      return;
    }

    const ctor = DeviceOrientationEvent as OrientationEventWithPerm;
    if (typeof ctor.requestPermission === 'function') {
      try {
        const res = await ctor.requestPermission();
        if (res !== 'granted') {
          this.tiltBtn.textContent = 'TILT: DENIED';
          return;
        }
      } catch {
        this.tiltBtn.textContent = 'TILT: DENIED';
        return;
      }
    }

    this.state.tiltEnabled = true;
    this.tiltCalibAngle = null;
    this.enableOrientationListener(false);
    this.updateTiltUI();
  }

  private enableOrientationListener(autoEnableOnFirstReading: boolean): void {
    if (this.orientationListening) return;
    this.orientationListening = true;

    window.addEventListener('deviceorientation', (e: DeviceOrientationEvent) => {
      if (e.gamma === null && e.beta === null) return;

      // Auto-enable on Android devices the moment real sensor data arrives
      if (autoEnableOnFirstReading && !this.state.tiltEnabled && (Math.abs(e.gamma ?? 0) > 0.2 || Math.abs(e.beta ?? 0) > 0.2)) {
        autoEnableOnFirstReading = false;
        this.state.tiltEnabled = true;
        this.updateTiltUI();
      }
      if (!this.state.tiltEnabled) return;

      // Handle orientation angle accurately for landscape-left, landscape-right, AND portrait!
      const angle =
        (screen.orientation && typeof screen.orientation.angle === 'number'
          ? screen.orientation.angle
          : (window as unknown as { orientation?: number }).orientation ?? 0) % 360;

      let rawTilt = 0;
      if (angle === 90) {
        // Landscape-left (phone top points left): tilting left/right changes beta
        rawTilt = e.beta ?? 0;
      } else if (angle === 270 || angle === -90) {
        // Landscape-right: opposite sign of beta
        rawTilt = -(e.beta ?? 0);
      } else {
        // Portrait mode: tilting left/right changes gamma
        rawTilt = e.gamma ?? 0;
      }

      if (this.tiltCalibAngle === null) {
        this.tiltCalibAngle = Math.abs(rawTilt) < 12 ? rawTilt : 0;
      }

      const delta = rawTilt - (this.tiltCalibAngle ?? 0);
      const deadzone = 2.0;
      const maxRange = 17.5; // gentle ±17.5° tilt = full lane-weave lock!
      let norm = 0;
      if (Math.abs(delta) > deadzone) {
        const mag = Math.min(1, (Math.abs(delta) - deadzone) / (maxRange - deadzone));
        norm = Math.sign(delta) * mag;
      }

      // Smooth low-pass filter eliminates jitter
      this.state.tiltSteer = this.state.tiltSteer * 0.68 + norm * 0.32;
    });
  }

  private updateTiltUI(): void {
    this.tiltBtn.textContent = this.state.tiltEnabled ? 'TILT: ON' : 'TILT: OFF';
    this.tiltBtn.classList.toggle('active', this.state.tiltEnabled);
    this.tiltHintEl.style.display = this.state.tiltEnabled ? 'inline-flex' : 'none';
  }

  public setDrivingVisible(visible: boolean): void {
    this.layer.classList.toggle('enabled', visible && this.isTouchDevice);
    if (!visible) this.clearAllButtons();
    if (visible && this.isTouchDevice) {
      this.updateTiltUI();
    }
  }
}
