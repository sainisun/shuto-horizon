export interface TouchState {
  left: boolean;
  right: boolean;
  gas: boolean;
  brake: boolean;
  nitro: boolean;
  drift: boolean;
}

/**
 * Responsive touch controls shown automatically on touch-capable devices.
 */
export class TouchControls {
  public readonly state: TouchState = {
    left: false,
    right: false,
    gas: false,
    brake: false,
    nitro: false,
    drift: false,
  };
  private layer: HTMLElement;
  private isTouchDevice: boolean;

  constructor(container: HTMLElement) {
    this.isTouchDevice =
      'ontouchstart' in window || navigator.maxTouchPoints > 0 || window.matchMedia('(pointer: coarse)').matches;

    container.innerHTML = `
      <div class="touch-layer" id="touch-layer">
        <div class="touch-group">
          <button class="touch-btn" data-t="left" aria-label="Steer Left">◀</button>
          <button class="touch-btn" data-t="right" aria-label="Steer Right">▶</button>
          <button class="touch-btn" data-t="drift" aria-label="Handbrake Drift">DRFT</button>
        </div>
        <div class="touch-group">
          <button class="touch-btn nitro" data-t="nitro" aria-label="Nitro Boost">NOS</button>
          <button class="touch-btn brake" data-t="brake" aria-label="Brake">BRK</button>
          <button class="touch-btn gas" data-t="gas" aria-label="Throttle">GAS</button>
        </div>
      </div>
    `;
    this.layer = container.querySelector('#touch-layer')!;

    this.layer.querySelectorAll('[data-t]').forEach((el) => {
      const key = el.getAttribute('data-t') as keyof TouchState;
      const down = (e: Event) => {
        e.preventDefault();
        this.state[key] = true;
      };
      const up = (e: Event) => {
        e.preventDefault();
        this.state[key] = false;
      };
      el.addEventListener('pointerdown', down);
      el.addEventListener('pointerup', up);
      el.addEventListener('pointercancel', up);
      el.addEventListener('pointerleave', up);
    });
  }

  public setDrivingVisible(visible: boolean): void {
    this.layer.classList.toggle('enabled', visible && this.isTouchDevice);
  }
}
