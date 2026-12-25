/**
 * Tiny generative soundscape: water + wind bed and pentatonic plucked notes.
 * Off by default; the AudioContext is only created after a user gesture.
 */
const SCALE = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25, 739.99, 880.0, 987.77];

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.on = false;
    this.started = false;
    this.timer = 0;
    this.seq = 0;
    this.bed = null;
    this.step = 0;
  }

  _makeNoise(c, seconds = 3.5) {
    const len = Math.floor(c.sampleRate * seconds);
    const buf = c.createBuffer(1, len, c.sampleRate);
    const d = buf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      // cheap pink-ish filtering
      b0 = 0.99765 * b0 + white * 0.099046;
      b1 = 0.963 * b1 + white * 0.2965164;
      b2 = 0.57 * b2 + white * 1.0526913;
      last = (b0 + b1 + b2 + white * 0.1848) * 0.22;
      d[i] = last;
    }
    return buf;
  }

  async enable() {
    if (this.on) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!this.ctx) {
      const c = new AC();
      this.ctx = c;
      this.master = c.createGain();
      this.master.gain.value = 0;
      this.master.connect(c.destination);
      // --- water bed ---
      const noise = this._makeNoise(c, 4.0);
      const src = c.createBufferSource();
      src.buffer = noise;
      src.loop = true;
      const lp = c.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 620;
      lp.Q.value = 0.4;
      const waterGain = c.createGain();
      waterGain.gain.value = 0.075;
      // slow LFO on water gain for ebb and flow
      const lfo = c.createOscillator();
      lfo.frequency.value = 0.11;
      const lfoGain = c.createGain();
      lfoGain.gain.value = 0.022;
      lfo.connect(lfoGain).connect(waterGain.gain);
      lfo.start();
      src.connect(lp).connect(waterGain).connect(this.master);
      src.start();
      // --- soft wind / leaves ---
      const src2 = c.createBufferSource();
      src2.buffer = noise;
      src2.loop = true;
      src2.playbackRate.value = 1.31;
      const bp = c.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1250;
      bp.Q.value = 0.6;
      const windGain = c.createGain();
      windGain.gain.value = 0.02;
      const lfo2 = c.createOscillator();
      lfo2.frequency.value = 0.07;
      const lfo2Gain = c.createGain();
      lfo2Gain.gain.value = 0.01;
      lfo2.connect(lfo2Gain).connect(windGain.gain);
      lfo2.start();
      src2.connect(bp).connect(windGain).connect(this.master);
      src2.start();
      // gentle delay for plucks
      const delay = c.createDelay(1.0);
      delay.delayTime.value = 0.42;
      const fb = c.createGain();
      fb.gain.value = 0.3;
      const wet = c.createGain();
      wet.gain.value = 0.34;
      delay.connect(fb).connect(delay);
      delay.connect(wet).connect(this.master);
      this.bed = { waterGain, windGain, delay, lp };
    }
    try { await this.ctx.resume(); } catch (e) { /* ignore */ }
    this.on = true;
    this.started = true;
    const t = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(t);
    this.master.gain.setValueAtTime(Math.max(0.0001, this.master.gain.value), t);
    this.master.gain.linearRampToValueAtTime(0.9, t + 1.1);
    this.timer = 0.6;
  }

  disable() {
    if (!this.on) return;
    this.on = false;
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(t);
    this.master.gain.setValueAtTime(Math.max(0.0001, this.master.gain.value), t);
    this.master.gain.linearRampToValueAtTime(0.0001, t + 0.5);
  }

  async toggle() {
    if (this.on) { this.disable(); return false; }
    await this.enable();
    return this.on;
  }

  _pluck(freq, when, vel = 0.5) {
    const c = this.ctx;
    const g = c.createGain();
    const o1 = c.createOscillator();
    o1.type = 'triangle';
    o1.frequency.value = freq;
    const o2 = c.createOscillator();
    o2.type = 'sine';
    o2.frequency.value = freq * 2.003;
    const g2 = c.createGain();
    g2.gain.value = 0.28;
    const lp = c.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 1900;
    lp.Q.value = 0.7;
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(0.16 * vel, when + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, when + 1.9);
    o1.connect(lp);
    o2.connect(g2).connect(lp);
    lp.connect(g);
    g.connect(this.master);
    if (this.bed?.delay) g.connect(this.bed.delay);
    o1.start(when); o2.start(when);
    o1.stop(when + 2.0); o2.stop(when + 2.0);
  }

  update(dt, state) {
    if (!this.ctx || !this.on) return;
    // mood adaptation
    if (this.bed) {
      const night = state?.night ?? 0.5;
      this.bed.waterGain.gain.value = 0.075 - night * 0.02;
      this.bed.windGain.gain.value = 0.018 + (1 - night) * 0.012;
    }
    this.timer -= dt;
    if (this.timer <= 0) {
      const night = state?.night ?? 0.5;
      const density = 1.9 + night * 1.3 + Math.random() * 1.5;
      this.timer = density;
      const when = this.ctx.currentTime + 0.05;
      const idx = Math.floor(Math.random() * SCALE.length);
      this._pluck(SCALE[idx], when, 0.42 + Math.random() * 0.26);
      if (Math.random() < 0.35) {
        const idx2 = idx + (Math.random() < 0.5 ? 1 : -1) + (Math.random() < 0.5 ? 2 : 0);
        if (idx2 >= 0 && idx2 < SCALE.length) this._pluck(SCALE[idx2], when + 0.24 + Math.random() * 0.14, 0.3);
      }
    }
  }
}
