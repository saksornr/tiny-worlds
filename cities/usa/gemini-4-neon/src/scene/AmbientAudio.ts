import { UpdateContext } from '../types';

/**
 * Pure Web Audio API procedural New Orleans ambient soundscape (zero external audio files).
 * Muted by default until toggled by the user.
 */
export class AmbientAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private riverGain: GainNode | null = null;
  private rainGain: GainNode | null = null;
  private cricketGain: GainNode | null = null;
  private enabled = false;

  isEnabled(): boolean {
    return this.enabled;
  }

  toggle(): boolean {
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.ensureInitialized();
      if (this.ctx && this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(0.32, this.ctx.currentTime, 0.25);
      }
    } else if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(0.0, this.ctx.currentTime, 0.2);
    }
    return this.enabled;
  }

  private ensureInitialized(): void {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0;
    this.masterGain.connect(this.ctx.destination);

    // Generate soft 3-second looped brown/pink noise buffer for river & rain layers
    const bufferSize = this.ctx.sampleRate * 3;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.03 * white) / 1.03;
      data[i] = lastOut * 3.5;
    }

    // 1. Gentle Mississippi River water wash
    const riverSrc = this.ctx.createBufferSource();
    riverSrc.buffer = noiseBuffer;
    riverSrc.loop = true;
    const riverFilter = this.ctx.createBiquadFilter();
    riverFilter.type = 'lowpass';
    riverFilter.frequency.value = 340;
    this.riverGain = this.ctx.createGain();
    this.riverGain.gain.value = 0.28;
    riverSrc.connect(riverFilter).connect(this.riverGain).connect(this.masterGain);
    riverSrc.start();

    // 2. Bayou Sunshower rain patter layer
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

    // 3. Soft twilight bayou cricket hum
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = 4150;
    const lfo = this.ctx.createOscillator();
    lfo.frequency.value = 14;
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.value = 0.015;
    this.cricketGain = this.ctx.createGain();
    this.cricketGain.gain.value = 0.0;
    lfo.connect(lfoGain);
    lfoGain.connect(this.cricketGain.gain);
    osc.connect(this.cricketGain).connect(this.masterGain);
    osc.start();
    lfo.start();
  }

  update(ctx: UpdateContext): void {
    if (!this.enabled || !this.ctx || !this.rainGain || !this.cricketGain) return;
    const now = this.ctx.currentTime;
    this.rainGain.gain.setTargetAtTime(ctx.rainFactor * 0.26, now, 0.25);
    const nightCricket = Math.max(0, ctx.nightFactor - 0.35) * (1 - ctx.rainFactor * 0.8);
    this.cricketGain.gain.setTargetAtTime(nightCricket * 0.016, now, 0.3);
  }

  playStreetcarBell(): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    for (const delay of [0, 0.19]) {
      const osc = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      osc2.type = 'sine';
      osc.frequency.setValueAtTime(1046, now + delay);
      osc2.frequency.setValueAtTime(2120, now + delay);
      g.gain.setValueAtTime(0.001, now + delay);
      g.gain.exponentialRampToValueAtTime(0.22, now + delay + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0008, now + delay + 0.65);
      osc.connect(g);
      osc2.connect(g);
      g.connect(this.masterGain);
      osc.start(now + delay);
      osc2.start(now + delay);
      osc.stop(now + delay + 0.68);
      osc2.stop(now + delay + 0.68);
    }
  }

  playSteamWhistle(): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    // Warm classic Mississippi three-chime steamboat chord (C4 + E4 + G4)
    const freqs = [261.6, 329.6, 392.0];
    for (const f of freqs) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f * 0.98, now);
      osc.frequency.exponentialRampToValueAtTime(f, now + 0.12);

      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 680;

      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.07, now + 0.15);
      g.gain.setValueAtTime(0.07, now + 0.85);
      g.gain.exponentialRampToValueAtTime(0.0008, now + 1.45);

      osc.connect(lp).connect(g).connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 1.5);
    }
  }

  playJazzFlourish(): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    // Playful New Orleans brass triad arpeggio (Bb3 -> D4 -> F4 -> G4 -> Bb4)
    const notes = [233.08, 293.66, 349.23, 392.0, 466.16];
    notes.forEach((freq, i) => {
      if (!this.ctx || !this.masterGain) return;
      const t = now + i * 0.085;
      const osc = this.ctx.createOscillator();
      const lp = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      lp.type = 'lowpass';
      lp.frequency.value = 1100;
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.16, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
      osc.connect(lp).connect(g).connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.3);
    });
  }

  dispose(): void {
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}
