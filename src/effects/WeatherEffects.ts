import * as THREE from 'three';

/**
 * Rain streak 3D LineSegments + falling 3D winter snowflakes Points + radial speed lines Canvas2D overlay.
 */
export class WeatherEffects {
  public readonly rainLines: THREE.LineSegments;
  public readonly snowPoints: THREE.Points;
  private maxDrops: number;
  private rainPositions: Float32Array;
  private rainOffsets: Float32Array;
  private activeDrops = 0;

  private maxFlakes = 900;
  private snowPositions: Float32Array;
  private snowOffsets: Float32Array;
  private activeFlakes = 0;
  private snowTime = 0;

  private speedCanvas: HTMLCanvasElement;
  private speedCtx: CanvasRenderingContext2D;
  private speedAngles: number[] = [];
  private speedSeeds: number[] = [];

  constructor(speedCanvas: HTMLCanvasElement, maxDrops = 1500) {
    this.maxDrops = maxDrops;
    this.rainPositions = new Float32Array(maxDrops * 2 * 3);
    this.rainOffsets = new Float32Array(maxDrops * 3);

    for (let i = 0; i < maxDrops; i++) {
      this.rainOffsets[i * 3] = (Math.random() - 0.5) * 64;
      this.rainOffsets[i * 3 + 1] = Math.random() * 26;
      this.rainOffsets[i * 3 + 2] = (Math.random() - 0.5) * 76;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.rainPositions, 3));
    const mat = new THREE.LineBasicMaterial({
      color: '#a8cef5',
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.rainLines = new THREE.LineSegments(geo, mat);
    this.rainLines.frustumCulled = false;
    this.rainLines.visible = false;

    // 3D falling winter snow particle field
    this.snowPositions = new Float32Array(this.maxFlakes * 3);
    this.snowOffsets = new Float32Array(this.maxFlakes * 3);
    for (let i = 0; i < this.maxFlakes; i++) {
      this.snowOffsets[i * 3] = (Math.random() - 0.5) * 70;
      this.snowOffsets[i * 3 + 1] = Math.random() * 28;
      this.snowOffsets[i * 3 + 2] = (Math.random() - 0.5) * 80;
    }
    const snowGeo = new THREE.BufferGeometry();
    snowGeo.setAttribute('position', new THREE.BufferAttribute(this.snowPositions, 3));
    const snowMat = new THREE.PointsMaterial({
      color: '#ffffff',
      size: 0.36,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    });
    this.snowPoints = new THREE.Points(snowGeo, snowMat);
    this.snowPoints.frustumCulled = false;
    this.snowPoints.visible = false;

    this.speedCanvas = speedCanvas;
    this.speedCtx = speedCanvas.getContext('2d')!;
    for (let i = 0; i < 42; i++) {
      this.speedAngles.push((i / 42) * Math.PI * 2 + Math.random() * 0.14);
      this.speedSeeds.push(Math.random());
    }
    this.resizeSpeedCanvas();
  }

  public resizeSpeedCanvas(): void {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.speedCanvas.width = Math.floor(window.innerWidth * dpr);
    this.speedCanvas.height = Math.floor(window.innerHeight * dpr);
    this.speedCanvas.style.width = '100%';
    this.speedCanvas.style.height = '100%';
  }

  public setRain(enabled: boolean, count: number): void {
    this.activeDrops = enabled ? Math.min(this.maxDrops, count) : 0;
    this.rainLines.visible = this.activeDrops > 0;
    this.rainLines.geometry.setDrawRange(0, this.activeDrops * 2);
  }

  public setSnow(enabled: boolean, count = 650): void {
    this.activeFlakes = enabled ? Math.min(this.maxFlakes, count) : 0;
    this.snowPoints.visible = this.activeFlakes > 0;
    this.snowPoints.geometry.setDrawRange(0, this.activeFlakes);
  }

  public updateRain(dt: number, anchorPos: THREE.Vector3, speedMs: number, inTunnel: boolean): void {
    // Update Rain
    if (this.activeDrops > 0) {
      this.rainLines.visible = !inTunnel;
      if (!inTunnel) {
        const fallSpeed = 30;
        const streakLen = 1.6 + Math.min(2.8, speedMs * 0.032);
        const windZ = Math.min(1.6, speedMs * 0.025);

        for (let i = 0; i < this.activeDrops; i++) {
          let ox = this.rainOffsets[i * 3];
          let oy = this.rainOffsets[i * 3 + 1];
          let oz = this.rainOffsets[i * 3 + 2];

          oy -= fallSpeed * dt;
          oz += speedMs * 0.55 * dt;
          if (oy < -4) {
            oy = 22 + Math.random() * 6;
            ox = (Math.random() - 0.5) * 64;
            oz = -52 + Math.random() * 28;
          }
          if (oz > 24) oz -= 76;

          this.rainOffsets[i * 3] = ox;
          this.rainOffsets[i * 3 + 1] = oy;
          this.rainOffsets[i * 3 + 2] = oz;

          const x = anchorPos.x + ox;
          const y = anchorPos.y + oy;
          const z = anchorPos.z + oz;

          const idx = i * 6;
          this.rainPositions[idx] = x;
          this.rainPositions[idx + 1] = y;
          this.rainPositions[idx + 2] = z;
          this.rainPositions[idx + 3] = x;
          this.rainPositions[idx + 4] = y - streakLen;
          this.rainPositions[idx + 5] = z + windZ;
        }
        (this.rainLines.geometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
      }
    }

    // Update Snowflakes
    if (this.activeFlakes > 0) {
      this.snowPoints.visible = !inTunnel;
      if (!inTunnel) {
        this.snowTime += dt;
        for (let i = 0; i < this.activeFlakes; i++) {
          let ox = this.snowOffsets[i * 3];
          let oy = this.snowOffsets[i * 3 + 1];
          let oz = this.snowOffsets[i * 3 + 2];

          oy -= (3.8 + (i % 5) * 0.45) * dt;
          ox += Math.sin(this.snowTime * 1.4 + i) * 1.4 * dt;
          oz += speedMs * 0.42 * dt;

          if (oy < -3) {
            oy = 22 + Math.random() * 6;
            ox = (Math.random() - 0.5) * 70;
            oz = -55 + Math.random() * 30;
          }
          if (oz > 25) oz -= 80;

          this.snowOffsets[i * 3] = ox;
          this.snowOffsets[i * 3 + 1] = oy;
          this.snowOffsets[i * 3 + 2] = oz;

          this.snowPositions[i * 3] = anchorPos.x + ox;
          this.snowPositions[i * 3 + 1] = anchorPos.y + oy;
          this.snowPositions[i * 3 + 2] = anchorPos.z + oz;
        }
        (this.snowPoints.geometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
      }
    }
  }

  public updateSpeedLines(speedKmh: number, nitroActive: boolean, timeSec: number): void {
    const ctx = this.speedCtx;
    const w = this.speedCanvas.width;
    const h = this.speedCanvas.height;
    ctx.clearRect(0, 0, w, h);

    const threshold = nitroActive ? 140 : 215;
    if (speedKmh < threshold) return;

    const intensity = Math.min(1, (speedKmh - threshold) / (nitroActive ? 110 : 140)) * (nitroActive ? 1.2 : 0.72);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const minR = Math.min(w, h) * 0.36;
    const maxR = Math.hypot(cx, cy);

    ctx.save();
    ctx.lineCap = 'round';
    for (let i = 0; i < this.speedAngles.length; i++) {
      const ang = this.speedAngles[i];
      const pulse = (timeSec * 8 + this.speedSeeds[i] * 10) % 1;
      const r0 = minR + pulse * (maxR - minR) * 0.38;
      const r1 = r0 + (maxR - minR) * (0.28 + this.speedSeeds[i] * 0.34);

      ctx.strokeStyle = nitroActive
        ? `rgba(110, 215, 255, ${0.22 * intensity * (1 - pulse * 0.45)})`
        : `rgba(235, 244, 255, ${0.14 * intensity * (1 - pulse * 0.45)})`;
      ctx.lineWidth = (1.2 + this.speedSeeds[i] * 1.8) * intensity;

      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
      ctx.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
      ctx.stroke();
    }
    ctx.restore();
  }

  public dispose(): void {
    this.rainLines.geometry.dispose();
    (this.rainLines.material as THREE.Material).dispose();
    this.snowPoints.geometry.dispose();
    (this.snowPoints.material as THREE.Material).dispose();
  }
}
