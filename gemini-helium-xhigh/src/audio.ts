/**
 * Procedural Chinese garden soundscape using Web Audio API.
 * Zero external audio files required:
 * - Soft filtered pink-noise brook / waterfall
 * - Slow modulated bamboo wind breeze
 * - Sparse Chinese pentatonic guzheng / wind-chime plucks (C D E G A)
 * - Interactive ripple plip & wish-lantern chime
 */
const PENTATONIC_HZ = [
  261.63, // C4 宫
  293.66, // D4 商
  329.63, // E4 角
  392.0,  // G4 徵
  440.0,  // A4 羽
  523.25, // C5
  587.33, // D5
  659.25, // E5
  783.99, // G5
];

export class GardenAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private enabled = false;
  private chimeTimer: number | null = null;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public toggle(): boolean {
    if (!this.ctx) {
      this.init();
    }
    if (!this.ctx || !this.masterGain) return false;
    this.enabled = !this.enabled;
    const now = this.ctx.currentTime;
    if (this.enabled) {
      void this.ctx.resume();
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.42, now, 0.45);
      this.startAmbientChimes();
    } else {
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.0, now, 0.25);
      this.stopAmbientChimes();
    }
    return this.enabled;
  }

  private init(): void {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    // Build looping pink-ish noise buffer
    const sr = ctx.sampleRate;
    const length = sr * 4;
    const buffer = ctx.createBuffer(1, length, sr);
    const data = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
      b6 = white * 0.115926;
    }

    // Gentle waterfall / brook stream layer
    const waterSrc = ctx.createBufferSource();
    waterSrc.buffer = buffer;
    waterSrc.loop = true;
    const waterFilter = ctx.createBiquadFilter();
    waterFilter.type = 'bandpass';
    waterFilter.frequency.value = 620;
    waterFilter.Q.value = 0.55;
    const waterGain = ctx.createGain();
    waterGain.gain.value = 0.24;
    waterSrc.connect(waterFilter).connect(waterGain).connect(master);
    waterSrc.start();

    // Soft bamboo breeze layer
    const windSrc = ctx.createBufferSource();
    windSrc.buffer = buffer;
    windSrc.loop = true;
    const windFilter = ctx.createBiquadFilter();
    windFilter.type = 'lowpass';
    windFilter.frequency.value = 280;
    const windLfo = ctx.createOscillator();
    windLfo.frequency.value = 0.11;
    const windLfoGain = ctx.createGain();
    windLfoGain.gain.value = 140;
    windLfo.connect(windLfoGain).connect(windFilter.frequency);
    const windGain = ctx.createGain();
    windGain.gain.value = 0.22;
    windSrc.connect(windFilter).connect(windGain).connect(master);
    windLfo.start();
    windSrc.start();

    this.ctx = ctx;
    this.masterGain = master;
  }

  private pluckNote(freq: number, volume = 0.12, duration = 2.8): void {
    if (!this.ctx || !this.masterGain || !this.enabled) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    // Subtle silk-string overtone
    const overtone = this.ctx.createOscillator();
    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 2, now);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(freq * 6, now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(220, freq * 1.4), now + duration * 0.7);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    const ovGain = this.ctx.createGain();
    ovGain.gain.setValueAtTime(0.32, now);

    osc.connect(filter);
    overtone.connect(ovGain).connect(filter);
    filter.connect(gain).connect(this.masterGain);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + duration + 0.05);
    overtone.stop(now + duration + 0.05);
  }

  public playRippleChime(): void {
    if (!this.enabled) return;
    const f = PENTATONIC_HZ[3 + Math.floor(Math.random() * 5)];
    this.pluckNote(f, 0.09, 1.9);
  }

  public playLanternChime(): void {
    if (!this.enabled) return;
    const idx = Math.floor(Math.random() * 4);
    this.pluckNote(PENTATONIC_HZ[idx + 2], 0.095, 3.2);
    window.setTimeout(() => {
      this.pluckNote(PENTATONIC_HZ[idx + 4], 0.07, 3.4);
    }, 240);
  }

  public playBoatBell(): void {
    if (!this.enabled) return;
    this.pluckNote(PENTATONIC_HZ[0] * 1.0, 0.11, 3.4);
    this.pluckNote(PENTATONIC_HZ[3] * 1.0, 0.06, 2.8);
  }

  private startAmbientChimes(): void {
    this.stopAmbientChimes();
    const scheduleNext = () => {
      if (!this.enabled) return;
      const delay = 2800 + Math.random() * 4200;
      this.chimeTimer = window.setTimeout(() => {
        if (!this.enabled) return;
        const f = PENTATONIC_HZ[Math.floor(Math.random() * PENTATONIC_HZ.length)];
        this.pluckNote(f, 0.055, 3.2);
        if (Math.random() > 0.55) {
          window.setTimeout(() => {
            const f2 = PENTATONIC_HZ[Math.floor(Math.random() * PENTATONIC_HZ.length)];
            this.pluckNote(f2, 0.04, 2.8);
          }, 420 + Math.random() * 480);
        }
        scheduleNext();
      }, delay);
    };
    scheduleNext();
  }

  private stopAmbientChimes(): void {
    if (this.chimeTimer !== null) {
      window.clearTimeout(this.chimeTimer);
      this.chimeTimer = null;
    }
  }
}
