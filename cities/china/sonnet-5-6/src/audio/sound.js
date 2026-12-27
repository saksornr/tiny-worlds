// All audio is synthesised: nanyin-flavoured pipa and dongxiao, river wash, birds, crickets,
// rain, temple bells and fireworks. Nothing is loaded from disk.

const NOTE = (n) => 293.66 * Math.pow(2, n / 12); // D4 based
const SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21]; // pentatonic

export class Sound {
  constructor() {
    this.on = false;
    this.ctx = null;
    this.night = 0;
    this.rain = 0;
  }

  async toggle() {
    if (!this.ctx) this.build();
    this.on = !this.on;
    if (this.on) await this.ctx.resume();
    this.master.gain.setTargetAtTime(this.on ? 0.7 : 0, this.ctx.currentTime, 0.25);
    return this.on;
  }

  build() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    const ctx = (this.ctx = new Ctx());
    this.master = ctx.createGain();
    this.master.gain.value = 0;
    this.master.connect(ctx.destination);
    // a small courtyard reverb
    const len = ctx.sampleRate * 2.2;
    const ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = ir.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.8);
    }
    this.reverb = ctx.createConvolver();
    this.reverb.buffer = ir;
    const wet = ctx.createGain();
    wet.gain.value = 0.3;
    this.reverb.connect(wet).connect(this.master);

    const nb = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
    const nd = nb.getChannelData(0);
    for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    this.noise = nb;

    const bed = (freq, type, gain, lfoF, lfoD) => {
      const s = ctx.createBufferSource();
      s.buffer = nb;
      s.loop = true;
      const f = ctx.createBiquadFilter();
      f.type = type;
      f.frequency.value = freq;
      const g = ctx.createGain();
      g.gain.value = gain;
      s.connect(f).connect(g).connect(this.master);
      if (lfoF) {
        const o = ctx.createOscillator();
        o.frequency.value = lfoF;
        const og = ctx.createGain();
        og.gain.value = lfoD;
        o.connect(og).connect(g.gain);
        o.start();
      }
      s.start();
      return g;
    };
    bed(420, 'lowpass', 0.09, 0.13, 0.055); // river wash
    this.rainGain = bed(2600, 'highpass', 0, 0, 0);
    this.plucks = new Map();
    this.nextPhrase = 0;
    this.nextBird = 0;
    this.nextChirp = 0;
    this.last = 4;
    this.timer = setInterval(() => this.schedule(), 200);
  }

  out(node, dry = 1) {
    const g = this.ctx.createGain();
    g.gain.value = dry;
    node.connect(g).connect(this.master);
    node.connect(this.reverb);
  }

  pluckBuffer(freq) {
    let buf = this.plucks.get(freq);
    if (buf) return buf;
    const sr = this.ctx.sampleRate;
    const n = Math.floor(sr * 1.8);
    buf = this.ctx.createBuffer(1, n, sr);
    const d = buf.getChannelData(0);
    const p = Math.max(2, Math.round(sr / freq));
    const ring = new Float32Array(p);
    for (let i = 0; i < p; i++) ring[i] = Math.random() * 2 - 1;
    for (let i = 0; i < n; i++) {
      const k = i % p;
      const v = ring[k];
      ring[k] = (v + ring[(k + 1) % p]) * 0.4975;
      d[i] = v * (1 - i / n);
    }
    this.plucks.set(freq, buf);
    return buf;
  }

  pluck(freq, when, vel) {
    const s = this.ctx.createBufferSource();
    s.buffer = this.pluckBuffer(freq);
    const g = this.ctx.createGain();
    g.gain.value = vel;
    s.connect(g);
    this.out(g, 0.8);
    s.start(when);
  }

  flute(freq, when, dur, vel) {
    const c = this.ctx;
    const o = c.createOscillator();
    o.type = 'triangle';
    o.frequency.setValueAtTime(freq * 0.985, when);
    o.frequency.linearRampToValueAtTime(freq, when + 0.18);
    const vib = c.createOscillator();
    vib.frequency.value = 5.2;
    const vg = c.createGain();
    vg.gain.setValueAtTime(0, when);
    vg.gain.linearRampToValueAtTime(freq * 0.012, when + dur * 0.6);
    vib.connect(vg).connect(o.frequency);
    const g = c.createGain();
    g.gain.setValueAtTime(0, when);
    g.gain.linearRampToValueAtTime(vel, when + 0.22);
    g.gain.setValueAtTime(vel, when + dur - 0.3);
    g.gain.linearRampToValueAtTime(0, when + dur);
    const f = c.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 1700;
    o.connect(f).connect(g);
    this.out(g, 0.6);
    o.start(when);
    vib.start(when);
    o.stop(when + dur + 0.05);
    vib.stop(when + dur + 0.05);
  }

  tone(freq, when, dur, vel, type = 'sine', slide = 0) {
    const c = this.ctx;
    const o = c.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, when);
    if (slide) o.frequency.exponentialRampToValueAtTime(freq * slide, when + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(vel, when + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    o.connect(g);
    this.out(g, 0.8);
    o.start(when);
    o.stop(when + dur + 0.05);
  }

  schedule() {
    if (!this.on || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.rainGain.gain.setTargetAtTime(this.rain * 0.12, now, 0.3);
    if (now > this.nextPhrase) {
      // a slow nanyin-like phrase: the flute holds, the pipa ornaments
      let t = now + 0.1;
      const count = 4 + Math.floor(Math.random() * 4);
      for (let i = 0; i < count; i++) {
        this.last = Math.max(0, Math.min(SCALE.length - 1, this.last + Math.floor(Math.random() * 5) - 2));
        const dur = [0.6, 0.9, 1.2, 1.8][Math.floor(Math.random() * 4)];
        const f = NOTE(SCALE[this.last]);
        this.flute(f, t, dur * 1.05, 0.05);
        this.pluck(f / 2, t, 0.16);
        if (dur > 0.8) this.pluck(f, t + dur * 0.5, 0.09);
        if (dur > 1.5) for (let k = 0; k < 4; k++) this.pluck(f, t + dur * 0.68 + k * 0.09, 0.05);
        if (i % 3 === 0) this.tone(1900, t, 0.05, 0.035, 'square');
        t += dur;
      }
      this.nextPhrase = t + 1.5 + Math.random() * 3;
    }
    if (this.night < 0.4 && this.rain < 0.5 && now > this.nextBird) {
      const base = 2200 + Math.random() * 1600;
      for (let i = 0; i < 2 + Math.random() * 4; i++) this.tone(base * (1 + Math.random() * 0.2), now + i * 0.11, 0.08, 0.02, 'sine', 1.35);
      this.nextBird = now + 1 + Math.random() * 4;
    }
    if (this.night > 0.6 && now > this.nextChirp) {
      for (let i = 0; i < 3; i++) this.tone(4300, now + i * 0.055, 0.035, 0.012);
      this.nextChirp = now + 0.35 + Math.random() * 0.5;
    }
  }

  bell(pitch = 1) {
    if (!this.on) return;
    const now = this.ctx.currentTime;
    for (let i = 0; i < 5; i++) {
      const f = NOTE(SCALE[(i * 3) % SCALE.length]) * 3 * pitch;
      const t = now + i * 0.16 + Math.random() * 0.05;
      this.tone(f, t, 2.2, 0.055);
      this.tone(f * 2.76, t, 0.8, 0.018);
    }
  }

  gong() {
    if (!this.on) return;
    const now = this.ctx.currentTime;
    for (const [f, v] of [[110, 0.22], [164, 0.11], [233, 0.07], [347, 0.04]]) this.tone(f, now, 3.4, v, 'sine', 0.985);
  }

  blip(f = 660) {
    if (!this.on) return;
    const now = this.ctx.currentTime;
    this.tone(f, now, 0.14, 0.08, 'triangle', 1.5);
  }

  meow() {
    if (!this.on) return;
    this.tone(780, this.ctx.currentTime, 0.45, 0.09, 'sawtooth', 0.6);
  }

  boom() {
    if (!this.on) return;
    const c = this.ctx;
    const t = c.currentTime + 0.05;
    const s = c.createBufferSource();
    s.buffer = this.noise;
    const f = c.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(2400, t);
    f.frequency.exponentialRampToValueAtTime(120, t + 1.1);
    const g = c.createGain();
    g.gain.setValueAtTime(0.28, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 1.3);
    s.connect(f).connect(g);
    this.out(g);
    s.start(t);
    s.stop(t + 1.4);
    this.tone(70, t, 0.5, 0.2, 'sine', 0.5);
  }
}
