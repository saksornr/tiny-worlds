// The sound of the harbor, synthesised from scratch. Nothing plays until asked.
export class Harbor {
  constructor() { this.on = false; }
  start() {
    if (this.ac) return;
    const ac = (this.ac = new (window.AudioContext || window.webkitAudioContext)()), sr = ac.sampleRate;
    this.out = ac.createGain(); this.out.gain.value = 0; const comp = ac.createDynamicsCompressor(); this.out.connect(comp); comp.connect(ac.destination);
    // a hillside-shaped echo
    const len = sr * 3.4, ir = ac.createBuffer(2, len, sr); for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) { const t = i / sr; d[i] = (Math.random() * 2 - 1) * Math.exp(-t * 1.9) * (t < 0.06 ? 0.2 : 1) * (1 + 1.4 * Math.exp(-Math.pow((t - 0.62) * 9, 2))); } }
    this.verb = ac.createConvolver(); this.verb.buffer = ir; const vg = ac.createGain(); vg.gain.value = 0.5; this.verb.connect(vg); vg.connect(this.out);
    // water: slow-breathing filtered noise
    const nb = (this.noise = ac.createBuffer(1, sr * 6, sr)), nd = nb.getChannelData(0); let l = 0; for (let i = 0; i < nd.length; i++) { l = l * 0.97 + (Math.random() * 2 - 1) * 0.16; nd[i] = l; }
    const bed = (freq, q, gain, rate, depth) => { const s = ac.createBufferSource(); s.buffer = nb; s.loop = true; s.playbackRate.value = 0.9 + Math.random() * 0.2; const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = freq; f.Q.value = q; const g = ac.createGain(); g.gain.value = gain; const o = ac.createOscillator(), og = ac.createGain(); o.frequency.value = rate; og.gain.value = gain * depth; o.connect(og); og.connect(g.gain); s.connect(f); f.connect(g); g.connect(this.out); s.start(); o.start(); return g; };
    bed(520, 0.4, 0.5, 0.11, 0.7); bed(1500, 0.3, 0.12, 0.17, 0.9); this.wind = bed(260, 1.5, 0.3, 0.05, 0.6);
    this.nextGull = 3; this.nextLoon = 6;
  }
  toggle(v = !this.on) { this.on = v; if (v) { this.start(); this.ac.resume(); } if (this.ac) this.out.gain.setTargetAtTime(v ? 0.8 : 0, this.ac.currentTime, 0.35); return v; }
  get live() { return this.on && this.ac; }
  blast(t, dur, base, vol) {
    const ac = this.ac, g = ac.createGain(), f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(260, t); f.frequency.linearRampToValueAtTime(900, t + 0.25); f.frequency.linearRampToValueAtTime(320, t + dur + 0.3); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.13); g.gain.setValueAtTime(vol, t + dur); g.gain.exponentialRampToValueAtTime(0.0005, t + dur + 0.5);
    for (const [m, a] of [[1, 0.5], [1.004, 0.4], [1.262, 0.34], [1.5, 0.26], [2.01, 0.12]]) { const o = ac.createOscillator(), og = ac.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(base * m * 0.94, t); o.frequency.linearRampToValueAtTime(base * m, t + 0.18); og.gain.value = a; o.connect(og); og.connect(f); o.start(t); o.stop(t + dur + 0.6); }
    f.connect(g); g.connect(this.out); g.connect(this.verb);
  }
  /** One long, two short: the captain's salute. */
  salute(kind = 'classic') { if (!this.live) return; const b = { thousand: 74, classic: 92, saltie: 104, bridge: 147 }[kind] || 92, v = kind === 'bridge' ? 0.13 : 0.24, t = this.ac.currentTime + 0.05; this.blast(t, 2.3, b, v); this.blast(t + 3.1, 0.55, b, v); this.blast(t + 4.2, 0.6, b, v); }
  tone(f, dur, vol, type = 'sine', at = 0, slide = 0, wet = 1) { if (!this.live) return; const ac = this.ac, t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(f * slide, t + dur); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0002, t + dur); o.connect(g); g.connect(this.out); if (wet) g.connect(this.verb); o.start(t); o.stop(t + dur + 0.05); }
  bridgeBell() { for (let i = 0; i < 7; i++) { this.tone(1180, 0.5, 0.045, 'sine', i * 0.42); this.tone(2790, 0.3, 0.02, 'sine', i * 0.42); } }
  peaceBell() { for (const [m, v, d] of [[1, 0.2, 7], [2.02, 0.09, 5], [2.71, 0.07, 4], [4.1, 0.03, 2.2]]) this.tone(132 * m, d, v); }
  whistle() { for (const f of [311, 370, 466, 554]) { this.tone(f, 1.1, 0.028, 'sawtooth'); this.tone(f, 1.6, 0.028, 'sawtooth', 1.4); } }
  growl() { if (!this.live) return; const ac = this.ac, t = ac.currentTime; const o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter(), m = ac.createOscillator(), mg = ac.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(82, t); o.frequency.linearRampToValueAtTime(58, t + 1.1); m.frequency.value = 27; mg.gain.value = 24; m.connect(mg); mg.connect(o.frequency); f.type = 'lowpass'; f.frequency.value = 420; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.2, t + 0.15); g.gain.exponentialRampToValueAtTime(0.001, t + 1.2); o.connect(f); f.connect(g); g.connect(this.out); g.connect(this.verb); o.start(t); m.start(t); o.stop(t + 1.3); m.stop(t + 1.3); }
  loon() { if (!this.live) return; const ac = this.ac, t = ac.currentTime + 0.05, o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; const F = [[0, 560], [0.35, 590], [0.55, 940], [1.55, 960], [1.8, 610], [2.4, 580]]; o.frequency.setValueAtTime(560, t); F.forEach(([a, f]) => o.frequency.linearRampToValueAtTime(f, t + a)); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.06, t + 0.2); g.gain.linearRampToValueAtTime(0.1, t + 0.7); g.gain.setValueAtTime(0.1, t + 1.5); g.gain.linearRampToValueAtTime(0, t + 2.5); o.connect(g); g.connect(this.verb); const d = ac.createGain(); d.gain.value = 0.35; g.connect(d); d.connect(this.out); o.start(t); o.stop(t + 2.6); }
  gull() { if (!this.live) return; const n = 2 + Math.floor(Math.random() * 4), b = 1050 + Math.random() * 350; for (let i = 0; i < n; i++) this.tone(b * (1 + Math.random() * 0.08), 0.26, 0.018, 'sawtooth', i * 0.3, 0.72); }
  geese() { for (let i = 0; i < 9; i++) this.tone(420 + Math.random() * 130, 0.16, 0.02, 'square', i * 0.23 + Math.random() * 0.1, 1.25); }
  boom(v = 1) { if (!this.live) return; const ac = this.ac, t = ac.currentTime + v, s = ac.createBufferSource(), g = ac.createGain(), f = ac.createBiquadFilter(); s.buffer = this.noise; f.type = 'lowpass'; f.frequency.setValueAtTime(900, t); f.frequency.exponentialRampToValueAtTime(70, t + 0.8); g.gain.setValueAtTime(1.3, t); g.gain.exponentialRampToValueAtTime(0.001, t + 1.1); s.connect(f); f.connect(g); g.connect(this.out); g.connect(this.verb); s.start(t, Math.random() * 4); s.stop(t + 1.2); }
  chime() { [659, 880, 1175, 1568].forEach((f, i) => this.tone(f, 1.4, 0.05, 'triangle', i * 0.09)); }
  update(dt, night) { if (!this.live) return; this.nextGull -= dt; if (this.nextGull < 0) { this.nextGull = 3 + Math.random() * 9 + night * 30; this.gull(); } this.nextLoon -= dt; if (this.nextLoon < 0) { this.nextLoon = 26 + Math.random() * 40; if (night > 0.4) this.loon(); } }
}
