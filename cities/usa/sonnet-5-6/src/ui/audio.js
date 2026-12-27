/*
 * A tiny synthesised soundscape — rain, tide, birds, engines, a ship's horn and
 * the arch-side fiddler. Nothing is recorded; everything is Web Audio.
 */
export class Soundscape {
  constructor() {
    this.ctx = null;
    this.on = false;
    this.birdT = 3;
    this.noteT = 0;
    this.note = 0;
  }
  start() {
    if (!this.ctx) this.init();
    this.ctx.resume();
    this.on = true;
    this.master.gain.setTargetAtTime(0.55, this.ctx.currentTime, 0.4);
  }
  stop() {
    this.on = false;
    if (this.ctx) this.master.gain.setTargetAtTime(0, this.ctx.currentTime, 0.2);
  }
  init() {
    const ac = (this.ctx = new (window.AudioContext || window.webkitAudioContext)());
    this.master = ac.createGain();
    this.master.gain.value = 0;
    this.master.connect(ac.destination);
    const len = ac.sampleRate * 3;
    this.noise = ac.createBuffer(1, len, ac.sampleRate);
    const d = this.noise.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      last = (last + 0.04 * w) / 1.04;
      d[i] = w * 0.5 + last * 2.2;
    }
    const loop = (type, freq, q) => {
      const src = ac.createBufferSource();
      src.buffer = this.noise;
      src.loop = true;
      const f = ac.createBiquadFilter();
      f.type = type;
      f.frequency.value = freq;
      f.Q.value = q;
      const g = ac.createGain();
      g.gain.value = 0;
      src.connect(f).connect(g).connect(this.master);
      src.start(0, Math.random() * 2);
      return g;
    };
    this.rain = loop('highpass', 1400, 0.4);
    this.tide = loop('lowpass', 420, 0.7);
    // floatplane radial engine
    this.engine = ac.createGain();
    this.engine.gain.value = 0;
    const lp = ac.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 380;
    this.osc = [62, 93.6].map((f) => {
      const o = ac.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = f;
      o.connect(lp);
      o.start();
      return o;
    });
    lp.connect(this.engine).connect(this.master);
  }
  tone(freq, dur, { type = 'sine', gain = 0.1, to = null, when = 0, vibrato = 0, attack = 0.02 } = {}) {
    if (!this.on || gain < 0.002) return;
    const ac = this.ctx, t = ac.currentTime + when;
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
    if (vibrato) {
      const l = ac.createOscillator(), lg = ac.createGain();
      l.frequency.value = 6;
      lg.gain.value = vibrato;
      l.connect(lg).connect(o.frequency);
      l.start(t);
      l.stop(t + dur);
    }
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.master);
    o.start(t);
    o.stop(t + dur + 0.05);
  }
  horn() {
    for (const f of [87, 110, 131]) this.tone(f, 2.8, { type: 'sawtooth', gain: 0.07, attack: 0.25 });
  }
  chime() {
    [784, 988, 1175, 1568].forEach((f, i) => this.tone(f, 0.5, { gain: 0.09, when: i * 0.09 }));
  }
  plop() {
    this.tone(520, 0.18, { gain: 0.12, to: 140 });
  }
  boom() {
    this.tone(90, 0.7, { type: 'triangle', gain: 0.22, to: 30 });
  }
  /** env: rain, night; near: { plane, fiddler } loudness 0..1 */
  update(dt, env, near) {
    if (!this.on) return;
    const t = this.ctx.currentTime;
    this.rain.gain.setTargetAtTime(env.rain * 0.16, t, 0.3);
    this.tide.gain.setTargetAtTime(0.09 + Math.sin(t * 0.7) * 0.04, t, 0.3);
    this.engine.gain.setTargetAtTime(near.plane * 0.12, t, 0.15);
    this.osc[0].frequency.setTargetAtTime(55 + near.rpm * 0.55, t, 0.2);
    this.osc[1].frequency.setTargetAtTime((55 + near.rpm * 0.55) * 1.51, t, 0.2);
    this.birdT -= dt;
    if (this.birdT < 0) {
      this.birdT = 3 + Math.random() * 7;
      if (env.night < 0.5) {
        if (Math.random() < 0.6) { // gull
          for (let i = 0; i < 3; i++) this.tone(1150, 0.22, { type: 'triangle', gain: 0.045, to: 780, when: i * 0.26 });
        } else { // eagle's thin chitter
          for (let i = 0; i < 6; i++) this.tone(2300 - i * 80, 0.09, { type: 'triangle', gain: 0.03, to: 1900, when: i * 0.1 });
        }
      } else if (Math.random() < 0.3) {
        this.tone(330, 0.5, { gain: 0.04, to: 300 });
        this.tone(330, 0.8, { gain: 0.04, to: 270, when: 0.65 });
      }
    }
    // the fiddler's reel, audible as you lean in
    this.noteT -= dt;
    if (this.noteT < 0) {
      const tune = [0, 2, 4, 7, 9, 7, 4, 2, 4, 7, 12, 9, 7, 4, 2, 0, 5, 9, 12, 9, 7, 4, 2, -1, 0, 4, 7, 4, 0, -5, 0, 0];
      this.noteT = 0.21;
      const n = tune[this.note++ % tune.length];
      this.tone(440 * Math.pow(2, n / 12), 0.23, { type: 'sawtooth', gain: near.fiddler * 0.05, vibrato: 4 });
    }
  }
}
