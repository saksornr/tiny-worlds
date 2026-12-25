/**
 * 100% Procedural Web Audio API Chinese Pentatonic Soundscape (宫商角徵羽)
 * Synthesizes gentle Guzheng / Guqin plucks, soft babbling canal water,
 * rain patter, temple chimes, and water-drop interaction plops with zero external files.
 */
export class ChineseSoundscape {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private brookGain: GainNode | null = null;
  private rainGain: GainNode | null = null;
  private enabled = false;
  private nextNoteTimer: number | null = null;

  // D Major Pentatonic (宫商角徵羽): D4, E4, F#4, A4, B4, D5, E5, F#5, A5
  private readonly scale = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25, 739.99, 880.0];
  private lastIdx = 2;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public toggle(): boolean {
    if (!this.enabled) {
      this.start();
    } else {
      this.stop();
    }
    return this.enabled;
  }

  private ensureContext() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.ctx = new AudioCtx();

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.0001;
    this.masterGain.connect(this.ctx.destination);

    // Create looping soft pink-noise buffer for brook & misty rain
    const bufferSize = this.ctx.sampleRate * 3;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.06;
      b6 = white * 0.115926;
    }

    // Gentle waterfall & canal brook bed
    const brookSrc = this.ctx.createBufferSource();
    brookSrc.buffer = noiseBuffer;
    brookSrc.loop = true;
    const brookFilter = this.ctx.createBiquadFilter();
    brookFilter.type = 'bandpass';
    brookFilter.frequency.value = 620;
    brookFilter.Q.value = 0.7;
    this.brookGain = this.ctx.createGain();
    this.brookGain.gain.value = 0.24;
    brookSrc.connect(brookFilter).connect(this.brookGain).connect(this.masterGain);
    brookSrc.start();

    // Misty rain shimmer layer (controlled dynamically by weather)
    const rainSrc = this.ctx.createBufferSource();
    rainSrc.buffer = noiseBuffer;
    rainSrc.loop = true;
    const rainFilter = this.ctx.createBiquadFilter();
    rainFilter.type = 'highpass';
    rainFilter.frequency.value = 1850;
    this.rainGain = this.ctx.createGain();
    this.rainGain.gain.value = 0.0001;
    rainSrc.connect(rainFilter).connect(this.rainGain).connect(this.masterGain);
    rainSrc.start();
  }

  private start() {
    this.ensureContext();
    if (!this.ctx || !this.masterGain) return;
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    this.enabled = true;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.45, now + 0.8);
    this.scheduleNextPluck();
  }

  private stop() {
    this.enabled = false;
    if (this.nextNoteTimer !== null) {
      window.clearTimeout(this.nextNoteTimer);
      this.nextNoteTimer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
    }
  }

  public setRainLevel(level: number) {
    if (!this.ctx || !this.rainGain) return;
    const target = Math.max(0.0001, level * 0.28);
    this.rainGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.4);
  }

  private scheduleNextPluck() {
    if (!this.enabled) return;
    const step = Math.floor(Math.random() * 5) - 2;
    this.lastIdx = Math.max(0, Math.min(this.scale.length - 1, this.lastIdx + step));
    const freq = this.scale[this.lastIdx];
    this.playGuzhengPluck(freq, 0.14 + Math.random() * 0.08);

    // Occasional delicate graceful octave/fifth arpeggio ornament
    if (Math.random() < 0.34) {
      const pairIdx = Math.min(this.scale.length - 1, this.lastIdx + 2);
      window.setTimeout(() => {
        if (this.enabled) this.playGuzhengPluck(this.scale[pairIdx], 0.09);
      }, 240 + Math.random() * 180);
    }

    const delay = 1450 + Math.random() * 2400;
    this.nextNoteTimer = window.setTimeout(() => this.scheduleNextPluck(), delay);
  }

  private playGuzhengPluck(freq: number, volume = 0.16) {
    if (!this.ctx || !this.masterGain || !this.enabled) return;
    const now = this.ctx.currentTime;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    osc1.type = 'triangle';
    osc2.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2.0, now);

    // Subtle Chinese Guqin vibrato slide
    osc1.frequency.exponentialRampToValueAtTime(freq * 1.003, now + 0.12);
    osc1.frequency.exponentialRampToValueAtTime(freq, now + 0.45);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2400, now);
    filter.frequency.exponentialRampToValueAtTime(420, now + 2.4);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(volume, now + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.value = 0.28;

    osc1.connect(filter);
    osc2.connect(overtoneGain).connect(filter);
    filter.connect(env).connect(this.masterGain);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 3.3);
    osc2.stop(now + 3.3);
  }

  public playWaterDrop() {
    if (!this.ctx || !this.masterGain || !this.enabled) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(1180, now + 0.09);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.18, now + 0.01);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);

    osc.connect(env).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.26);
  }

  public playTempleChime() {
    if (!this.ctx || !this.masterGain || !this.enabled) return;
    const now = this.ctx.currentTime;
    const base = 587.33; // D5 bell
    [1, 2.756, 5.4].forEach((ratio, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(base * ratio, now);
      const env = this.ctx.createGain();
      const amp = idx === 0 ? 0.14 : idx === 1 ? 0.045 : 0.02;
      const dur = idx === 0 ? 3.0 : 1.4;
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(amp, now + 0.01);
      env.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(env).connect(this.masterGain);
      osc.start(now);
      osc.stop(now + dur + 0.05);
    });
  }
}
