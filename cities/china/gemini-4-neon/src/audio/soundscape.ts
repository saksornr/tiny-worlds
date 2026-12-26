import { WeatherId } from '../scene/config';

/**
 * Pure Web Audio API procedural Chongqing ambient soundscape (zero external audio files!):
 * - Gentle flowing two-river water ambience
 * - Soft pattering rain layer when Rain weather is selected
 * - Distant low Yangtze river ferry horn echoing occasionally
 * - Delicate Chinese D-major pentatonic guzheng chime when exploring landmarks
 */
export class ChongqingSoundscape {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private rainGain: GainNode | null = null;
  private enabled = false;
  private hornTimer = 0;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public toggle(): boolean {
    if (!this.enabled) {
      this.initIfNeeded();
      if (this.ctx && this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(0.24, this.ctx.currentTime, 0.35);
      }
      this.enabled = true;
      this.playPentatonicChime(0);
    } else {
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(0.0, this.ctx.currentTime, 0.25);
      }
      this.enabled = false;
    }
    return this.enabled;
  }

  private initIfNeeded(): void {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0;
    this.masterGain.connect(this.ctx.destination);

    // Create looping soft brown/pink noise buffer for river & rain layers
    const bufferSize = this.ctx.sampleRate * 4;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.04 * white) / 1.04;
      data[i] = lastOut * 2.8;
    }

    // 1. Gentle Two-Rivers Ambience (warm low-pass rumble)
    const riverSrc = this.ctx.createBufferSource();
    riverSrc.buffer = noiseBuffer;
    riverSrc.loop = true;
    const riverFilter = this.ctx.createBiquadFilter();
    riverFilter.type = 'lowpass';
    riverFilter.frequency.value = 340;
    const riverGain = this.ctx.createGain();
    riverGain.gain.value = 0.28;
    riverSrc.connect(riverFilter).connect(riverGain).connect(this.masterGain);
    riverSrc.start();

    // 2. Soft Mountain Rain Layer (bandpass hiss)
    const rainSrc = this.ctx.createBufferSource();
    rainSrc.buffer = noiseBuffer;
    rainSrc.loop = true;
    const rainFilter = this.ctx.createBiquadFilter();
    rainFilter.type = 'bandpass';
    rainFilter.frequency.value = 1850;
    rainFilter.Q.value = 0.7;
    this.rainGain = this.ctx.createGain();
    this.rainGain.gain.value = 0.0;
    rainSrc.connect(rainFilter).connect(this.rainGain).connect(this.masterGain);
    rainSrc.start();
  }

  public update(dt: number, weather: WeatherId): void {
    if (!this.enabled || !this.ctx || !this.rainGain) return;
    const targetRain = weather === 'rain' ? 0.34 : 0.0;
    this.rainGain.gain.setTargetAtTime(targetRain, this.ctx.currentTime, 0.6);

    // Distant warm river ferry horn every ~26 seconds
    this.hornTimer += dt;
    if (this.hornTimer > 26) {
      this.hornTimer = 0;
      this.playDistantFerryHorn();
    }
  }

  private playDistantFerryHorn(): void {
    if (!this.ctx || !this.masterGain || !this.enabled) return;
    const now = this.ctx.currentTime;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filt = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc1.type = 'sawtooth';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(118, now);
    osc2.frequency.setValueAtTime(177, now);

    filt.type = 'lowpass';
    filt.frequency.setValueAtTime(320, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.09, now + 0.45);
    gain.gain.exponentialRampToValueAtTime(0.075, now + 1.45);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);

    osc1.connect(filt);
    osc2.connect(filt);
    filt.connect(gain).connect(this.masterGain);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 2.5);
    osc2.stop(now + 2.5);
  }

  /**
   * Gentle Chinese D-major pentatonic plucked guzheng note (D4, E4, F#4, A4, B4, D5)
   */
  public playPentatonicChime(noteIndex = 0): void {
    if (!this.ctx || !this.masterGain || !this.enabled) return;
    const scale = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33];
    const freq = scale[Math.abs(noteIndex) % scale.length];
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.35);

    osc.connect(gain).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 1.4);
  }
}
