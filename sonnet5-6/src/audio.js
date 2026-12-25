// Procedural sound, no samples: a plucked-string "guzheng" improvising in the
// pentatonic gong mode, a stream, wind, birds by day, crickets by night, the
// temple bell on the hour, the dragon-boat drum and festival fireworks.
const PENTA = [0, 2, 4, 7, 9];

export class SoundScape {
  constructor() { this.ctx = null; this.on = false; this.notes = {}; }
  async start() {
    if (!this.ctx) await this.init();
    if (this.ctx.state === 'suspended') await this.ctx.resume();
    this.on = true;
    this.master.gain.setTargetAtTime(0.8, this.ctx.currentTime, 0.4);
  }
  stop() {
    if (!this.ctx) return;
    this.on = false;
    this.master.gain.setTargetAtTime(0, this.ctx.currentTime, 0.25);
  }
  async init() {
    const AC = window.AudioContext || window.webkitAudioContext;
    const ctx = this.ctx = new AC();
    const sr = ctx.sampleRate;
    this.master = ctx.createGain(); this.master.gain.value = 0;
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 3;
    this.master.connect(comp).connect(ctx.destination);
    // Reverb from a generated impulse response.
    const len = Math.floor(sr * 3.2), ir = ctx.createBuffer(2, len, sr);
    for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
    this.verb = ctx.createConvolver(); this.verb.buffer = ir;
    const verbGain = ctx.createGain(); verbGain.gain.value = 0.55;
    this.verb.connect(verbGain).connect(this.master);
    this.music = ctx.createGain(); this.music.gain.value = 0.5;
    this.music.connect(this.master); this.music.connect(this.verb);
    this.fx = ctx.createGain(); this.fx.gain.value = 0.7;
    this.fx.connect(this.master); this.fx.connect(this.verb);
    // Noise beds.
    const noise = (kind) => {
      const b = ctx.createBuffer(1, sr * 4, sr), d = b.getChannelData(0);
      let last = 0, b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < d.length; i++) {
        const w = Math.random() * 2 - 1;
        if (kind === 'brown') { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; }
        else { b0 = 0.997 * b0 + w * 0.029591; b1 = 0.985 * b1 + w * 0.032534; b2 = 0.95 * b2 + w * 0.048056; d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.5; }
      }
      const s = ctx.createBufferSource(); s.buffer = b; s.loop = true; s.start(); return s;
    };
    const water = noise('brown'); const wf = ctx.createBiquadFilter(); wf.type = 'lowpass'; wf.frequency.value = 900;
    this.waterGain = ctx.createGain(); this.waterGain.gain.value = 0.18;
    water.connect(wf).connect(this.waterGain).connect(this.master);
    const fall = noise('pink'); const ff = ctx.createBiquadFilter(); ff.type = 'bandpass'; ff.frequency.value = 1400; ff.Q.value = 0.5;
    this.fallGain = ctx.createGain(); this.fallGain.gain.value = 0.0;
    fall.connect(ff).connect(this.fallGain).connect(this.master);
    const wind = noise('pink'); const wnd = ctx.createBiquadFilter(); wnd.type = 'bandpass'; wnd.frequency.value = 420; wnd.Q.value = 0.7;
    this.windGain = ctx.createGain(); this.windGain.gain.value = 0.05;
    wind.connect(wnd).connect(this.windGain).connect(this.master);
    this.windFilter = wnd;
    // Pre-render plucked strings (Karplus–Strong) for every note we use.
    const base = 293.66; // D4, gong mode on D
    this.scale = [];
    for (let oct = -1; oct <= 1; oct++) for (const s of PENTA) this.scale.push(base * Math.pow(2, oct + s / 12));
    this.scale.push(base * 4);
    for (const f of this.scale) this.notes[f.toFixed(2)] = this.pluckBuffer(f);
    this.nextNote = ctx.currentTime + 0.5; this.idx = 7; this.phraseLeft = 0; this.lastHour = null;
    this.birdAt = 0; this.cricketAt = 0;
  }
  pluckBuffer(f) {
    const ctx = this.ctx, sr = ctx.sampleRate;
    const N = Math.round(sr / f), len = Math.floor(sr * 3.4);
    const d = new Float32Array(len);
    const buf = new Float32Array(N);
    for (let i = 0; i < N; i++) buf[i] = Math.random() * 2 - 1;
    for (let k = 0; k < 2; k++) for (let i = 1; i < N; i++) buf[i] = (buf[i] + buf[i - 1]) * 0.5; // soften attack
    const damp = 0.9965 - (f > 600 ? 0.002 : 0);
    let p = 0;
    for (let i = 0; i < len; i++) {
      const a = buf[p], b = buf[(p + 1) % N];
      d[i] = a;
      buf[p] = damp * 0.5 * (a + b);
      p = (p + 1) % N;
    }
    // Pluck position comb for a brighter, zither-like tone.
    const off = Math.round(N * 0.13);
    for (let i = len - 1; i >= off; i--) d[i] = d[i] - 0.6 * d[i - off];
    let peak = 0; for (let i = 0; i < len; i++) peak = Math.max(peak, Math.abs(d[i]));
    const b = ctx.createBuffer(1, len, sr); const out = b.getChannelData(0);
    for (let i = 0; i < len; i++) out[i] = (d[i] / peak) * Math.min(1, i / 40);
    return b;
  }
  pluck(i, when, vel = 0.5, bend = 0) {
    const f = this.scale[Math.max(0, Math.min(this.scale.length - 1, i))];
    const src = this.ctx.createBufferSource();
    src.buffer = this.notes[f.toFixed(2)];
    const g = this.ctx.createGain(); g.gain.value = vel;
    const pan = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
    if (pan) { pan.pan.value = (i / this.scale.length - 0.5) * 0.8; src.connect(g).connect(pan).connect(this.music); } else src.connect(g).connect(this.music);
    if (bend) { src.playbackRate.setValueAtTime(1, when + 0.18); src.playbackRate.linearRampToValueAtTime(Math.pow(2, bend / 12), when + 0.42); }
    else { // gentle vibrato on long notes
      const lfo = this.ctx.createOscillator(), lg = this.ctx.createGain();
      lfo.frequency.value = 5.2; lg.gain.value = 0.004;
      lfo.connect(lg).connect(src.playbackRate); lfo.start(when + 0.4); lfo.stop(when + 3);
    }
    src.start(when); src.stop(when + 3.3);
  }
  scheduleMusic(night) {
    const ctx = this.ctx;
    const beat = night > 0.5 ? 0.62 : 0.5;
    while (this.nextNote < ctx.currentTime + 0.4) {
      const t = this.nextNote;
      if (this.phraseLeft <= 0) {
        // Rest, then begin a phrase with a low drone note.
        this.phraseLeft = 5 + Math.floor(Math.random() * 6);
        this.nextNote += beat * (2 + Math.random() * 3);
        this.pluck(Math.random() < 0.6 ? 0 : 3, this.nextNote, 0.35);
        this.idx = 5 + Math.floor(Math.random() * 5) - (night > 0.5 ? 2 : 0);
        continue;
      }
      const steps = [-2, -1, -1, 1, 1, 2, 0];
      this.idx = Math.max(2, Math.min(this.scale.length - 1, this.idx + steps[Math.floor(Math.random() * steps.length)]));
      const r = Math.random();
      if (this.phraseLeft === 1 && r < 0.3) {
        // The guzheng glissando: a quick sweep up the strings.
        for (let k = 0; k < 9; k++) this.pluck(4 + k, t + k * 0.045, 0.18 + k * 0.02);
        this.nextNote += beat * 2;
      } else {
        this.pluck(this.idx, t, 0.32 + Math.random() * 0.2, r < 0.15 ? 2 : 0);
        if (Math.random() < 0.18) this.pluck(this.idx - 5 >= 0 ? this.idx - 5 : this.idx + 5, t, 0.15);
        this.nextNote += beat * [0.5, 1, 1, 1.5, 0.5, 2][Math.floor(Math.random() * 6)];
      }
      this.phraseLeft--;
    }
  }
  chirp(when, vol) {
    const ctx = this.ctx;
    const n = 2 + Math.floor(Math.random() * 4), f0 = 2600 + Math.random() * 1800;
    for (let k = 0; k < n; k++) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      const t = when + k * (0.09 + Math.random() * 0.05);
      o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f0 * (1.3 + Math.random() * 0.4), t + 0.06);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
      o.connect(g).connect(this.fx); o.start(t); o.stop(t + 0.1);
    }
  }
  cricket(when, vol) {
    const ctx = this.ctx;
    const o = ctx.createOscillator(), am = ctx.createOscillator(), ag = ctx.createGain(), g = ctx.createGain();
    o.frequency.value = 4300 + Math.random() * 500; am.frequency.value = 28 + Math.random() * 8; am.type = 'square';
    ag.gain.value = 0.5; g.gain.value = 0;
    am.connect(ag).connect(g.gain);
    g.gain.setValueAtTime(0, when); g.gain.linearRampToValueAtTime(vol, when + 0.05); g.gain.linearRampToValueAtTime(0, when + 0.45);
    o.connect(g).connect(this.fx);
    o.start(when); am.start(when); o.stop(when + 0.5); am.stop(when + 0.5);
  }
  bell(vol = 0.25) {
    const ctx = this.ctx, t = ctx.currentTime + 0.05;
    for (const [r, a, d] of [[1, 1, 6], [2.0, 0.5, 4], [2.76, 0.35, 3], [5.4, 0.18, 2], [8.9, 0.08, 1.2]]) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = 130 * r; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol * a, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g).connect(this.fx); o.start(t); o.stop(t + d + 0.1);
    }
  }
  drum(vol) {
    if (vol < 0.01) return;
    const ctx = this.ctx, t = ctx.currentTime + 0.01;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(95, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.25);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
    o.connect(g).connect(this.fx); o.start(t); o.stop(t + 0.4);
  }
  boom(vol, delay = 0) {
    const ctx = this.ctx, t = ctx.currentTime + delay;
    const len = ctx.sampleRate * 1.2, b = ctx.createBuffer(1, len, ctx.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 4);
    const s = ctx.createBufferSource(); s.buffer = b;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 500;
    const g = ctx.createGain(); g.gain.value = vol;
    s.connect(f).connect(g).connect(this.fx); s.start(t);
    // crackle
    for (let k = 0; k < 10; k++) { const tt = t + 0.3 + Math.random() * 0.8; const o = ctx.createOscillator(), gg = ctx.createGain(); o.type = 'square'; o.frequency.value = 2000 + Math.random() * 3000; gg.gain.setValueAtTime(vol * 0.05, tt); gg.gain.exponentialRampToValueAtTime(0.0001, tt + 0.03); o.connect(gg).connect(this.fx); o.start(tt); o.stop(tt + 0.04); }
  }
  splash(vol) {
    const ctx = this.ctx, t = ctx.currentTime;
    const len = ctx.sampleRate * 0.4, b = ctx.createBuffer(1, len, ctx.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    const s = ctx.createBufferSource(); s.buffer = b;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1800; f.Q.value = 0.8;
    const g = ctx.createGain(); g.gain.value = vol;
    s.connect(f).connect(g).connect(this.fx); s.start(t);
  }
  update(dt, w) {
    if (!this.on || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.scheduleMusic(w.night);
    const day = 1 - w.night;
    if (now > this.birdAt) { this.birdAt = now + 2 + Math.random() * 6; if (day > 0.3) this.chirp(now + 0.05, 0.035 * day * w.near); }
    if (now > this.cricketAt) { this.cricketAt = now + 0.6 + Math.random() * 1.2; if (w.night > 0.4) this.cricket(now + 0.02, 0.012 * w.night); }
    this.fallGain.gain.setTargetAtTime(0.25 * Math.exp(-w.fallDist / 10), now, 0.3);
    this.waterGain.gain.setTargetAtTime(0.06 + 0.1 * w.near, now, 0.5);
    this.windGain.gain.setTargetAtTime(0.03 + 0.04 * (1 - w.near), now, 0.5);
    this.windFilter.frequency.setTargetAtTime(380 + Math.sin(now * 0.2) * 120, now, 0.5);
    const hr = Math.floor(w.hours);
    if (this.lastHour !== null && hr !== this.lastHour && (hr % 3 === 0)) this.bell(0.22);
    this.lastHour = hr;
    for (const e of w.events) {
      if (e.type === 'drum') this.drum(0.35 * Math.exp(-e.dist / 22));
      if (e.type === 'boom') this.boom(0.5 * Math.exp(-e.dist / 60), e.dist / 340 * 3);
      if (e.type === 'splash' || e.type === 'catch') this.splash(0.25 * Math.exp(-e.dist / 30));
      if (e.type === 'bell') this.bell(0.3);
    }
  }
}
