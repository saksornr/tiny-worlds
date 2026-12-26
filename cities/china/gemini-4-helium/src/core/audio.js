// 100% procedural Web Audio API ambient Chongqing soundscape (no external files)
export class ChongqingAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.rainGain = null;
    this.enabled = false;
    this.hornTimer = null;
    this.currentRain = 0;
  }

  _init() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    this.ctx = new AudioCtx();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.0;
    this.master.connect(this.ctx.destination);

    // Pink-ish noise buffer for river lapping & canyon breeze
    const sr = this.ctx.sampleRate;
    const len = sr * 4;
    const buf = this.ctx.createBuffer(1, len, sr);
    const data = buf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.950 * b2 + white * 0.048;
      b3 = 0.850 * b3 + white * 0.068;
      data[i] = (b0 + b1 + b2 + b3 + white * 0.015) * 0.55;
    }

    // River flow loop
    const riverSrc = this.ctx.createBufferSource();
    riverSrc.buffer = buf;
    riverSrc.loop = true;
    const riverFilter = this.ctx.createBiquadFilter();
    riverFilter.type = 'lowpass';
    riverFilter.frequency.value = 340;
    const riverGain = this.ctx.createGain();
    riverGain.gain.value = 0.24;
    riverSrc.connect(riverFilter).connect(riverGain).connect(this.master);
    riverSrc.start();

    // Rain patter loop (modulated by mood)
    const rainSrc = this.ctx.createBufferSource();
    rainSrc.buffer = buf;
    rainSrc.loop = true;
    const rainFilter = this.ctx.createBiquadFilter();
    rainFilter.type = 'bandpass';
    rainFilter.frequency.value = 1850;
    rainFilter.Q.value = 0.65;
    this.rainGain = this.ctx.createGain();
    this.rainGain.gain.value = 0.0;
    rainSrc.connect(rainFilter).connect(this.rainGain).connect(this.master);
    rainSrc.start();

    return true;
  }

  _playDistantHorn() {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc1.type = 'sawtooth';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(118, now);
    osc2.frequency.setValueAtTime(176.5, now); // gentle fifth chord like a river ferry
    filter.type = 'lowpass';
    filter.frequency.value = 280;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.038, now + 0.45);
    gain.gain.setValueAtTime(0.034, now + 1.5);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.9);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain).connect(this.master);
    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 3.0);
    osc2.stop(now + 3.0);
  }

  toggle() {
    if (!this.ctx) {
      if (!this._init()) return false;
    }
    this.enabled = !this.enabled;
    const now = this.ctx.currentTime;
    if (this.enabled) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setTargetAtTime(0.6, now, 0.25);
      this._playDistantHorn();
      this.hornTimer = window.setInterval(() => this._playDistantHorn(), 24000);
    } else {
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setTargetAtTime(0.0, now, 0.2);
      if (this.hornTimer) {
        window.clearInterval(this.hornTimer);
        this.hornTimer = null;
      }
    }
    return this.enabled;
  }

  setRainLevel(level) {
    this.currentRain = level;
    if (!this.ctx || !this.rainGain) return;
    this.rainGain.gain.setTargetAtTime(level * 0.22, this.ctx.currentTime, 0.5);
  }

  dispose() {
    if (this.hornTimer) window.clearInterval(this.hornTimer);
    if (this.ctx) this.ctx.close().catch(() => {});
  }
}
