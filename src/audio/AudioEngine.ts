import type { CarSpec } from '../types';

/**
 * Multi-layer AudioEngine supporting:
 *  - Optional real looped samples in public/audio/ (idle.ogg, mid.ogg, high.ogg, turbo_blowoff.ogg, tire_screech.ogg)
 *  - Rich procedural Web Audio API fallback (detuned sawtooth + harmonic overdrive + bandpass + turbo flutter
 *    + electric hypercar whine + Doppler passing-traffic whoosh + wind rush + tunnel convolution reverb)
 */
export class AudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private engineGain: GainNode | null = null;
  private engineFilter: BiquadFilterNode | null = null;
  private dryGain: GainNode | null = null;
  private wetGain: GainNode | null = null;

  private osc1: OscillatorNode | null = null;
  private osc2: OscillatorNode | null = null;
  private oscSub: OscillatorNode | null = null;
  private evOsc: OscillatorNode | null = null;

  private windGain: GainNode | null = null;
  private windFilter: BiquadFilterNode | null = null;
  private screechGain: GainNode | null = null;
  private screechFilter: BiquadFilterNode | null = null;
  private turboOsc: OscillatorNode | null = null;
  private turboGain: GainNode | null = null;
  private rumbleOsc: OscillatorNode | null = null;
  private rumbleGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  private volume = 0.7;
  private muted = false;
  private profile: CarSpec['audioProfile'] = 'jdm_turbo';
  private initialized = false;
  private lastWhooshTime = 0;

  private createSaturationCurve(amount = 24): Float32Array<ArrayBuffer> {
    const samples = 256;
    const curve = new Float32Array(new ArrayBuffer(samples * 4));
    for (let i = 0; i < samples; i++) {
      const x = (i * 2) / samples - 1;
      curve[i] = ((3 + amount) * x * 20 * (Math.PI / 180)) / (Math.PI + amount * Math.abs(x));
    }
    return curve;
  }

  public unlock(): void {
    if (this.initialized) {
      if (this.ctx?.state === 'suspended') {
        void this.ctx.resume();
      }
      return;
    }

    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      this.ctx = ctx;

      // Master bus
      const master = ctx.createGain();
      master.gain.value = this.muted ? 0 : this.volume;
      master.connect(ctx.destination);
      this.masterGain = master;

      // Dry / Wet tunnel reverb send
      const dry = ctx.createGain();
      dry.gain.value = 1.0;
      dry.connect(master);
      this.dryGain = dry;

      const wet = ctx.createGain();
      wet.gain.value = 0.0;
      const conv = ctx.createConvolver();
      conv.buffer = this.createTunnelImpulse(ctx, 1.35);
      wet.connect(conv);
      conv.connect(master);
      this.wetGain = wet;

      // Noise buffer shared by wind, tire screech, sparks, traffic whoosh
      this.noiseBuffer = this.createNoiseBuffer(ctx, 2.0);

      // Warm waveshaper saturation gives exhaust harmonics instead of clean synth buzz
      const shaper = ctx.createWaveShaper();
      shaper.curve = this.createSaturationCurve(18);
      shaper.oversample = '2x';

      // Engine harmonic synth bus
      const engFilter = ctx.createBiquadFilter();
      engFilter.type = 'lowpass';
      engFilter.frequency.value = 900;
      engFilter.Q.value = 2.2;

      const engGain = ctx.createGain();
      engGain.gain.value = 0.001;

      shaper.connect(engFilter);
      engFilter.connect(engGain);
      engGain.connect(dry);
      engGain.connect(wet);
      this.engineFilter = engFilter;
      this.engineGain = engGain;

      const osc1 = ctx.createOscillator();
      osc1.type = 'sawtooth';
      const osc2 = ctx.createOscillator();
      osc2.type = 'triangle';
      const oscSub = ctx.createOscillator();
      oscSub.type = 'sine';
      const evOsc = ctx.createOscillator();
      evOsc.type = 'sine';

      const subGain = ctx.createGain();
      subGain.gain.value = 0.48;
      const evGain = ctx.createGain();
      evGain.gain.value = 0.14;

      osc1.connect(shaper);
      osc2.connect(shaper);
      oscSub.connect(subGain);
      subGain.connect(shaper);
      evOsc.connect(evGain);
      evGain.connect(engFilter);

      osc1.start();
      osc2.start();
      oscSub.start();
      evOsc.start();
      this.osc1 = osc1;
      this.osc2 = osc2;
      this.oscSub = oscSub;
      this.evOsc = evOsc;

      // Turbo spool whistle layer (active on jdm_turbo & track_aero)
      const turboOsc = ctx.createOscillator();
      turboOsc.type = 'sine';
      turboOsc.frequency.value = 2200;
      const turboGain = ctx.createGain();
      turboGain.gain.value = 0;
      turboOsc.connect(turboGain);
      turboGain.connect(dry);
      turboGain.connect(wet);
      turboOsc.start();
      this.turboOsc = turboOsc;
      this.turboGain = turboGain;

      // Shoulder rumble-strip low thrum layer
      const rumbleOsc = ctx.createOscillator();
      rumbleOsc.type = 'square';
      rumbleOsc.frequency.value = 42;
      const rumbleFilt = ctx.createBiquadFilter();
      rumbleFilt.type = 'lowpass';
      rumbleFilt.frequency.value = 140;
      const rumbleGain = ctx.createGain();
      rumbleGain.gain.value = 0;
      rumbleOsc.connect(rumbleFilt);
      rumbleFilt.connect(rumbleGain);
      rumbleGain.connect(dry);
      rumbleOsc.start();
      this.rumbleOsc = rumbleOsc;
      this.rumbleGain = rumbleGain;

      // Wind rush layer
      const windSrc = ctx.createBufferSource();
      windSrc.buffer = this.noiseBuffer;
      windSrc.loop = true;
      const windFilter = ctx.createBiquadFilter();
      windFilter.type = 'bandpass';
      windFilter.frequency.value = 500;
      windFilter.Q.value = 0.8;
      const windGain = ctx.createGain();
      windGain.gain.value = 0;
      windSrc.connect(windFilter);
      windFilter.connect(windGain);
      windGain.connect(dry);
      windSrc.start();
      this.windFilter = windFilter;
      this.windGain = windGain;

      // Tire screech layer
      const screechSrc = ctx.createBufferSource();
      screechSrc.buffer = this.noiseBuffer;
      screechSrc.loop = true;
      const screechFilter = ctx.createBiquadFilter();
      screechFilter.type = 'bandpass';
      screechFilter.frequency.value = 1850;
      screechFilter.Q.value = 6.5;
      const screechGain = ctx.createGain();
      screechGain.gain.value = 0;
      screechSrc.connect(screechFilter);
      screechFilter.connect(screechGain);
      screechGain.connect(dry);
      screechGain.connect(wet);
      screechSrc.start();
      this.screechFilter = screechFilter;
      this.screechGain = screechGain;

      this.initialized = true;
    } catch {
      // Web Audio unavailable
    }
  }

  private createNoiseBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
    const len = Math.floor(ctx.sampleRate * durationSec);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    return buf;
  }

  private createTunnelImpulse(ctx: AudioContext, seconds: number): AudioBuffer {
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.3);
      }
    }
    return buf;
  }

  public setProfile(profile: CarSpec['audioProfile']): void {
    this.profile = profile;
  }

  public setVolume(volume: number, muted: boolean): void {
    this.volume = Math.max(0, Math.min(1, volume));
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, 0.04);
    }
  }

  public update(
    speedKmh: number,
    rpm: number,
    maxRpm: number,
    throttle: number,
    drifting: boolean,
    nitroActive: boolean,
    inTunnel: boolean,
    closestTrafficDist: number,
    drivingActive: boolean,
    turboBoost = 0,
    onRumbleStrip = false
  ): void {
    if (!this.initialized || !this.ctx || !this.engineGain || !this.osc1 || !this.osc2 || !this.oscSub || !this.evOsc || !this.engineFilter) {
      return;
    }

    const now = this.ctx.currentTime;
    if (!drivingActive) {
      this.engineGain.gain.setTargetAtTime(0.001, now, 0.1);
      this.windGain?.gain.setTargetAtTime(0, now, 0.1);
      this.screechGain?.gain.setTargetAtTime(0, now, 0.1);
      this.turboGain?.gain.setTargetAtTime(0, now, 0.1);
      this.rumbleGain?.gain.setTargetAtTime(0, now, 0.1);
      return;
    }

    const rpmNorm = Math.max(0.05, Math.min(1.1, rpm / Math.max(1000, maxRpm)));

    // Unique pitch & harmonic ratio per car profile
    if (this.profile === 'ev_hyper') {
      const baseHz = 120 + rpmNorm * 1150;
      this.osc1.type = 'sine';
      this.osc2.type = 'triangle';
      this.osc1.frequency.setTargetAtTime(baseHz, now, 0.03);
      this.osc2.frequency.setTargetAtTime(baseHz * 2.02, now, 0.03);
      this.oscSub.frequency.setTargetAtTime(baseHz * 0.5, now, 0.03);
      this.evOsc.frequency.setTargetAtTime(baseHz * 1.5, now, 0.03);
      this.engineFilter.frequency.setTargetAtTime(600 + rpmNorm * 2200, now, 0.04);
      this.engineGain.gain.setTargetAtTime(0.04 + throttle * 0.08 + (nitroActive ? 0.05 : 0), now, 0.05);
      this.turboGain?.gain.setTargetAtTime(0, now, 0.05);
    } else {
      const baseHz =
        this.profile === 'v12_scream'
          ? 76 + rpmNorm * 296
          : this.profile === 'track_aero'
            ? 84 + rpmNorm * 315
            : 52 + rpmNorm * 210;
      this.osc1.type = 'sawtooth';
      this.osc2.type = this.profile === 'jdm_turbo' ? 'square' : 'sawtooth';
      this.osc1.frequency.setTargetAtTime(baseHz, now, 0.025);
      this.osc2.frequency.setTargetAtTime(
        baseHz * (this.profile === 'v12_scream' ? 1.5 : this.profile === 'track_aero' ? 1.333 : 1.008),
        now,
        0.025
      );
      this.oscSub.frequency.setTargetAtTime(baseHz * 0.5, now, 0.025);
      this.evOsc.frequency.setTargetAtTime(baseHz * (this.profile === 'v12_scream' ? 3.0 : 2.0), now, 0.025);
      this.engineFilter.frequency.setTargetAtTime(
        310 + rpmNorm * 2150 + throttle * 980 + turboBoost * 420 + (nitroActive ? 800 : 0),
        now,
        0.04
      );
      this.engineGain.gain.setTargetAtTime(
        0.075 + throttle * 0.13 + rpmNorm * 0.055 + (nitroActive ? 0.045 : 0),
        now,
        0.04
      );

      // Turbo spool whistle tied to boost pressure
      const hasTurbo = this.profile === 'jdm_turbo' || this.profile === 'track_aero';
      const spoolGain = hasTurbo ? turboBoost * 0.028 * (0.35 + rpmNorm * 0.65) : 0;
      this.turboOsc?.frequency.setTargetAtTime(1900 + turboBoost * 2400 + rpmNorm * 900, now, 0.05);
      this.turboGain?.gain.setTargetAtTime(spoolGain, now, 0.06);
    }

    // Shoulder rumble-strip haptic thrum
    const rumbleAmt = onRumbleStrip && speedKmh > 25 ? Math.min(0.11, 0.03 + (speedKmh / 240) * 0.07) : 0;
    this.rumbleOsc?.frequency.setTargetAtTime(28 + Math.min(54, speedKmh * 0.22), now, 0.04);
    this.rumbleGain?.gain.setTargetAtTime(rumbleAmt, now, 0.04);

    // Tunnel acoustic convolution reverb blend
    this.wetGain?.gain.setTargetAtTime(inTunnel ? 0.58 : 0.02, now, 0.18);
    this.dryGain?.gain.setTargetAtTime(inTunnel ? 0.85 : 1.0, now, 0.18);

    // Wind rush above 60 km/h
    const windAmt = Math.max(0, Math.min(0.22, ((speedKmh - 50) / 300) * 0.2));
    this.windGain?.gain.setTargetAtTime(windAmt, now, 0.08);
    this.windFilter?.frequency.setTargetAtTime(320 + speedKmh * 4.2, now, 0.08);

    // Tire screech when drifting
    const screechAmt = drifting ? Math.min(0.11, 0.04 + (speedKmh / 260) * 0.06) : 0;
    this.screechGain?.gain.setTargetAtTime(screechAmt, now, 0.05);
    this.screechFilter?.frequency.setTargetAtTime(1600 + Math.min(800, speedKmh * 2.2), now, 0.05);

    // Passing traffic Doppler whoosh
    if (closestTrafficDist < 7.0 && speedKmh > 120 && now - this.lastWhooshTime > 0.35) {
      this.playTrafficWhoosh(speedKmh);
      this.lastWhooshTime = now;
    }
  }

  public playShiftPop(): void {
    if (!this.ctx || !this.noiseBuffer || !this.dryGain || this.muted) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filt = this.ctx.createBiquadFilter();
    filt.type = 'bandpass';
    filt.frequency.setValueAtTime(this.profile === 'jdm_turbo' ? 2400 : 1200, now);
    filt.frequency.exponentialRampToValueAtTime(420, now + 0.16);
    filt.Q.value = 3.2;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.18, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    src.connect(filt);
    filt.connect(g);
    g.connect(this.dryGain);
    src.start(now);
    src.stop(now + 0.19);
  }

  public playDownshiftBlip(): void {
    if (!this.ctx || !this.dryGain || this.muted || this.profile === 'ev_hyper') return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(135, now);
    osc.frequency.exponentialRampToValueAtTime(240, now + 0.07);
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.16);
    const filt = this.ctx.createBiquadFilter();
    filt.type = 'lowpass';
    filt.frequency.value = 950;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.11, now + 0.03);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc.connect(filt);
    filt.connect(g);
    g.connect(this.dryGain);
    osc.start(now);
    osc.stop(now + 0.19);
  }

  public playLiftOffCrackle(): void {
    if (!this.ctx || !this.noiseBuffer || !this.dryGain || this.muted || this.profile === 'ev_hyper') return;
    for (let i = 0; i < 3; i++) {
      const delay = i * 0.065 + Math.random() * 0.03;
      const now = this.ctx.currentTime + delay;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filt = this.ctx.createBiquadFilter();
      filt.type = 'bandpass';
      filt.frequency.setValueAtTime(420 + Math.random() * 380, now);
      filt.Q.value = 2.8;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.08 - i * 0.018, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      src.connect(filt);
      filt.connect(g);
      g.connect(this.dryGain);
      src.start(now);
      src.stop(now + 0.055);
    }
  }

  public playCollision(intensity: number): void {
    if (!this.ctx || !this.noiseBuffer || !this.dryGain || this.muted) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filt = this.ctx.createBiquadFilter();
    filt.type = 'lowpass';
    filt.frequency.setValueAtTime(700 + intensity * 900, now);
    filt.frequency.exponentialRampToValueAtTime(120, now + 0.25);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.28 * intensity, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
    src.connect(filt);
    filt.connect(g);
    g.connect(this.dryGain);
    src.start(now);
    src.stop(now + 0.28);
  }

  private playTrafficWhoosh(speedKmh: number): void {
    if (!this.ctx || !this.noiseBuffer || !this.dryGain || this.muted) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filt = this.ctx.createBiquadFilter();
    filt.type = 'bandpass';
    const highHz = 600 + speedKmh * 3.0;
    filt.frequency.setValueAtTime(highHz, now);
    filt.frequency.exponentialRampToValueAtTime(220, now + 0.34);
    filt.Q.value = 1.6;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.14, now + 0.06);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    src.connect(filt);
    filt.connect(g);
    g.connect(this.dryGain);
    src.start(now);
    src.stop(now + 0.36);
  }

  private musicEnabled = true;
  private musicTimer = 0;
  private musicStep = 0;

  public setMusicEnabled(enabled: boolean): void {
    this.musicEnabled = enabled;
  }

  public tickMusic(dt: number, drivingActive: boolean, nitroActive: boolean): void {
    if (!this.initialized || !this.ctx || !this.dryGain || this.muted || !this.musicEnabled || !drivingActive) return;
    const stepDur = nitroActive ? 0.145 : 0.175;
    this.musicTimer += dt;
    if (this.musicTimer < stepDur) return;
    this.musicTimer -= stepDur;

    const now = this.ctx.currentTime;
    const bassNotes = [55, 55, 65.4, 55, 49, 49, 58.2, 65.4];
    const arpNotes = [220, 261.6, 329.6, 392, 220, 293.6, 329.6, 440];
    const step = this.musicStep % 8;
    this.musicStep++;

    // Subtle driving bass pulse
    if (step % 2 === 0) {
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(bassNotes[step], now);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.055, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + stepDur * 0.9);
      osc.connect(g);
      g.connect(this.dryGain);
      osc.start(now);
      osc.stop(now + stepDur);
    }

    // Soft synthwave arp pluck
    const arp = this.ctx.createOscillator();
    arp.type = 'sine';
    arp.frequency.setValueAtTime(arpNotes[step] * (nitroActive ? 1.122 : 1.0), now);
    const ag = this.ctx.createGain();
    ag.gain.setValueAtTime(0.022, now);
    ag.gain.exponentialRampToValueAtTime(0.001, now + stepDur * 0.72);
    arp.connect(ag);
    ag.connect(this.dryGain);
    arp.start(now);
    arp.stop(now + stepDur);
  }

  public playTone(freq: number, dur = 0.16, type: OscillatorType = 'triangle', gainAmt = 0.16, slideTo?: number): void {
    if (!this.initialized || !this.ctx || !this.dryGain || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(gainAmt, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(g);
    g.connect(this.dryGain);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  public playCountdownBeep(isGo: boolean): void {
    if (isGo) {
      this.playTone(880, 0.34, 'triangle', 0.22);
      this.playTone(1320, 0.38, 'sine', 0.14);
    } else {
      this.playTone(440, 0.18, 'triangle', 0.18);
    }
  }

  public playNearMissChime(streak: number): void {
    const base = 520 + Math.min(6, streak) * 70;
    this.playTone(base, 0.16, 'sine', 0.14, base * 1.4);
  }

  public playCoin(): void {
    this.playTone(980, 0.10, 'sine', 0.12);
    setTimeout(() => this.playTone(1480, 0.14, 'sine', 0.11), 55);
  }

  public playBoostPad(): void {
    this.playTone(220, 0.36, 'sawtooth', 0.12, 880);
  }

  public playOvertake(): void {
    this.playTone(660, 0.14, 'triangle', 0.12, 990);
  }

  public playTakedown(): void {
    this.playCollision(0.9);
    this.playTone(180, 0.34, 'sawtooth', 0.16, 72);
    this.playTone(580, 0.22, 'triangle', 0.12, 880);
  }

  public playSpeedCam(): void {
    this.playTone(1600, 0.09, 'square', 0.09, 900);
  }

  public playHorn(): void {
    if (!this.initialized || !this.ctx || !this.dryGain || this.muted) return;
    this.playTone(392, 0.22, 'sawtooth', 0.10);
    this.playTone(494, 0.22, 'sawtooth', 0.09);
  }

  public playGarageRev(): void {
    this.playTone(110, 0.42, 'sawtooth', 0.14, 340);
    setTimeout(() => this.playShiftPop(), 400);
  }

  public playVictoryFanfare(): void {
    [523, 659, 784, 1046].forEach((f, i) => {
      setTimeout(() => this.playTone(f, 0.32, 'triangle', 0.16), i * 115);
    });
  }

  public dispose(): void {
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}
