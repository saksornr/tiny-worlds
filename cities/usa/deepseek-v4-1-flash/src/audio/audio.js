// Fully procedural WebAudio soundscape — no samples, everything synthesised.
// Breeze, soft pad, crickets, distant river horn, bells, streetcar dings, jazz riffs, gator grunts…

import { Rng } from '../core/utils.js';

export function createAudio() {
  let ctx = null;
  let master, dry, sfxBus, ambBus, reverb, reverbGain;
  let enabled = false, built = false;
  let mood = 'golden';
  let lampMode = 'golden';
  const rng = new Rng(9871);
  let chirpT = 0.6, hornT = 26, frogT = 4;
  // ambience nodes
  let padGain, padFilter, rippleGain, waveGain, breezeGain, windGain;
  let ambNodes = [];
  const targets = { wave: 0.055, pad: 0.02, padCut: 500, breeze: 0.03, cricket: 0.1, frog: 0.05 };
  let cur = { wave: 0.055, pad: 0.0, padCut: 500, breeze: 0.03, cricket: 0.1, frog: 0.05 };

  function ensure() {
    if (ctx) return true;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();

    master = ctx.createGain(); master.gain.value = 0.0;
    // gentle limiter-ish saturation via compressor
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16; comp.knee.value = 18; comp.ratio.value = 3.2; comp.attack.value = 0.006; comp.release.value = 0.22;
    master.connect(comp); comp.connect(ctx.destination);

    // reverb (generated impulse: decaying, slightly lowpassed noise)
    reverb = ctx.createConvolver();
    reverb.buffer = makeImpulse(2.6, 3.4);
    reverbGain = ctx.createGain(); reverbGain.gain.value = 0.32;
    reverb.connect(reverbGain); reverbGain.connect(master);

    sfxBus = ctx.createGain(); sfxBus.gain.value = 1.0;
    sfxBus.connect(master); sfxBus.connect(reverb);

    ambBus = ctx.createGain(); ambBus.gain.value = 1.0;
    ambBus.connect(master);
    const ambSend = ctx.createGain(); ambSend.gain.value = 0.12; ambBus.connect(ambSend); ambSend.connect(reverb);

    buildAmbience();
    return true;
  }

  function makeImpulse(sec, decay) {
    const len = Math.floor(ctx.sampleRate * sec);
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      let lp = 0;
      for (let i = 0; i < len; i++) {
        const t = i / len;
        const n = rng.f() * 2 - 1;
        lp += (n - lp) * (0.32 - 0.24 * t);
        d[i] = lp * Math.pow(1 - t, decay) * (1 - Math.exp(-i / 200));
      }
    }
    return buf;
  }

  function makeNoise(sec = 2) {
    const len = Math.floor(ctx.sampleRate * sec);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) {
      const w = rng.f() * 2 - 1;
      // pinkish
      b0 = 0.99765 * b0 + w * 0.099046; b1 = 0.963 * b1 + w * 0.2965164; b2 = 0.57 * b2 + w * 1.0526913;
      d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.22;
    }
    return buf;
  }

  function loopNoise(buf) {
    const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; s.start(); return s;
  }
  function lfo(freq, depth, param, base = 0) {
    const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = freq;
    const g = ctx.createGain(); g.gain.value = depth; o.connect(g); g.connect(param);
    if (base) param.value = base;
    o.start();
    return o;
  }

  function buildAmbience() {
    if (built) return; built = true;
    const noise = makeNoise(3.2);

    // ── river lapping: low-passed pink noise, slowly breathing ──
    waveGain = ctx.createGain(); waveGain.gain.value = 0; waveGain.connect(ambBus);
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 380; lp.Q.value = 0.4;
    loopNoise(noise).connect(lp); lp.connect(waveGain);
    lfo(0.11, 120, lp.frequency, 380);
    lfo(0.083, 0.016, waveGain.gain, 0.04);

    // ── soft shimmer of ripples on the far right ──
    rippleGain = ctx.createGain(); rippleGain.gain.value = 0; rippleGain.connect(ambBus);
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2100; bp.Q.value = 0.7;
    loopNoise(noise).connect(bp); bp.connect(rippleGain);
    lfo(0.19, 0.007, rippleGain.gain, 0.012);
    lfo(0.07, 500, bp.frequency, 2100);

    // ── breeze through palms & oaks ──
    breezeGain = ctx.createGain(); breezeGain.gain.value = 0; breezeGain.connect(ambBus);
    const brF = ctx.createBiquadFilter(); brF.type = 'bandpass'; brF.frequency.value = 760; brF.Q.value = 0.55;
    loopNoise(noise).connect(brF); brF.connect(breezeGain);
    lfo(0.13, 260, brF.frequency, 760);
    lfo(0.21, 0.014, breezeGain.gain, 0.028);

    // extra wind layer
    windGain = ctx.createGain(); windGain.gain.value = 0.012; windGain.connect(ambBus);
    const wf = ctx.createBiquadFilter(); wf.type = 'lowpass'; wf.frequency.value = 1200;
    loopNoise(noise).connect(wf); wf.connect(windGain);
    lfo(0.05, 0.008, windGain.gain, 0.014);

    // ── warm humid pad (D minor-ish: D2 A2 D3 F3 A3) ──
    padGain = ctx.createGain(); padGain.gain.value = 0; padGain.connect(ambBus);
    padFilter = ctx.createBiquadFilter(); padFilter.type = 'lowpass'; padFilter.frequency.value = 500; padFilter.Q.value = 0.3;
    padFilter.connect(padGain);
    const padNotes = [73.42, 110.0, 146.83, 174.61, 220.0];
    const padVols = [0.5, 0.4, 0.34, 0.26, 0.2];
    padNotes.forEach((f, i) => {
      for (const det of [-4, 3]) {
        const o = ctx.createOscillator();
        o.type = i < 2 ? 'sine' : 'triangle';
        o.frequency.value = f; o.detune.value = det + rng.range(-2, 2);
        const g = ctx.createGain(); g.gain.value = padVols[i] / 2;
        o.connect(g); g.connect(padFilter);
        o.start();
        // slow drift
        const l = ctx.createOscillator(); l.type = 'sine'; l.frequency.value = 0.05 + i * 0.031 + rng.range(0, 0.04);
        const lg = ctx.createGain(); lg.gain.value = padVols[i] * 0.28;
        l.connect(lg); lg.connect(g.gain); l.start();
        ambNodes.push(o, l);
      }
    });
    lfo(0.037, 130, padFilter.frequency, 520);
  }

  // ────────────────────────────── low level helpers ──────────────────────────────
  function T() { return ctx.currentTime; }

  function partial(freq, t0, dur, vol, { type = 'sine', attack = 0.004, release = null, bus = null, pan = 0, lp = null } = {}) {
    const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t0);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    let node = o;
    if (lp) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp; node.connect(f); node = f; }
    node.connect(g);
    if (ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = pan; g.connect(p); p.connect(bus || sfxBus); }
    else g.connect(bus || sfxBus);
    o.start(t0); o.stop(t0 + dur + 0.03);
    return { o, g };
  }

  function glide(f0, f1, t0, dur, vol, { type = 'sine', attack = 0.01, lp = null, bus = null, exp = true } = {}) {
    const o = ctx.createOscillator(); o.type = type;
    o.frequency.setValueAtTime(f0, t0);
    if (exp) o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t0 + dur);
    else o.frequency.linearRampToValueAtTime(f1, t0 + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    let node = o;
    if (lp) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp; node.connect(f); node = f; }
    node.connect(g); g.connect(bus || sfxBus);
    o.start(t0); o.stop(t0 + dur + 0.03);
    return { o, g };
  }

  function noiseBurst(t0, dur, vol, { type = 'bandpass', f0 = 1000, f1 = null, q = 0.8, attack = 0.01, bus = null } = {}) {
    const len = Math.max(1, Math.floor(ctx.sampleRate * (dur + 0.05)));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = rng.f() * 2 - 1;
    const s = ctx.createBufferSource(); s.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = type; f.Q.value = q;
    f.frequency.setValueAtTime(f0, t0);
    if (f1) f.frequency.exponentialRampToValueAtTime(f1, t0 + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    s.connect(f); f.connect(g); g.connect(bus || sfxBus);
    s.start(t0); s.stop(t0 + dur + 0.05);
  }

  /** Inharmonic bell. */
  function bell(freq, t0, { vol = 0.18, dur = 3.4, bright = 1, bus = null } = {}) {
    const ratios = [0.5, 1.0, 1.19, 1.5, 2.0, 2.52, 3.01, 4.07];
    const gains = [0.55, 1.0, 0.5, 0.42, 0.34, 0.2 * bright, 0.14 * bright, 0.08 * bright];
    const decs = [1.15, 1.0, 0.72, 0.6, 0.46, 0.32, 0.24, 0.18];
    ratios.forEach((r, i) => {
      partial(freq * r, t0, dur * decs[i], vol * gains[i] * 0.5, { bus });
    });
    // strike transient
    noiseBurst(t0, 0.05, vol * 0.3, { f0: freq * 3, q: 1.2, bus, type: 'bandpass' });
  }

  function pluck(freq, t0, { vol = 0.12, dur = 0.9, type = 'sawtooth', lp0 = 3200, lp1 = 420, bus = null, pan = 0 } = {}) {
    const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t0);
    const o2 = ctx.createOscillator(); o2.type = 'triangle'; o2.frequency.setValueAtTime(freq * 2.002, t0);
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = 1.2;
    f.frequency.setValueAtTime(lp0, t0); f.frequency.exponentialRampToValueAtTime(Math.max(120, lp1), t0 + dur * 0.7);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(f);
    const g2 = ctx.createGain(); g2.gain.value = 0.3; o2.connect(g2); g2.connect(f);
    f.connect(g);
    if (ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = pan; g.connect(p); p.connect(bus || sfxBus); }
    else g.connect(bus || sfxBus);
    o.start(t0); o.stop(t0 + dur + 0.05); o2.start(t0); o2.stop(t0 + dur + 0.05);
  }

  function celesta(freq, t0, vol = 0.1, pan = 0) {
    partial(freq, t0, 1.5, vol * 0.6, { pan });
    partial(freq * 2, t0, 0.9, vol * 0.22, { pan });
    partial(freq * 3.01, t0, 0.4, vol * 0.1, { pan });
    partial(freq * 0.5, t0, 1.1, vol * 0.2, { pan, type: 'triangle' });
  }

  // ────────────────────────────── sound effects ──────────────────────────────
  const tone = (semis) => 440 * Math.pow(2, semis / 12); // semitones from A4

  const sfx = {
    bell() {
      const t = T();
      bell(146.83, t, { vol: 0.42, dur: 5.2, bright: 1.0 });      // D3 bourdon
      bell(220.0, t + 0.02, { vol: 0.24, dur: 4.0, bright: 0.8 });
      bell(293.66, t + 0.05, { vol: 0.16, dur: 3.6, bright: 1.1 });
      bell(146.83, t + 2.3, { vol: 0.18, dur: 3.6, bright: 0.7 });
      bell(220.0, t + 2.32, { vol: 0.1, dur: 2.8, bright: 0.6 });
    },
    chime() {
      const t = T();
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => celesta(f, t + i * 0.16, 0.13, (i % 2 ? 0.25 : -0.25)));
      bell(783.99, t + 0.02, { vol: 0.12, dur: 3.0, bright: 0.8 });
    },
    streetcarDing() {
      const t = T();
      for (const d of [0, 0.21]) {
        const tt = t + d, v = d ? 0.16 : 0.2;
        for (const [r, g] of [[1, 1], [2.31, 0.55], [3.86, 0.34], [5.12, 0.18], [0.5, 0.28]]) {
          partial(1568 * r, tt, d ? 0.55 : 0.75, v * g, { pan: -0.1 });
        }
        noiseBurst(tt, 0.035, v * 0.5, { f0: 5200, q: 1.2, type: 'bandpass' });
      }
      // toe-tapping clack
      noiseBurst(t + 0.5, 0.07, 0.05, { f0: 260, q: 1.0, type: 'lowpass' });
      noiseBurst(t + 0.72, 0.07, 0.04, { f0: 220, q: 1.0, type: 'lowpass' });
    },
    boatWhistle(vol = 1, wet = 0.5) {
      const t = T();
      const base = 233.08; // Bb3
      const notes = [base, base * Math.pow(2, 4 / 12), base * Math.pow(2, 7 / 12), base * 2];
      const dur = 1.9;
      for (const f of notes) {
        for (const [mul, v, type] of [[1, 0.2, 'sawtooth'], [1.005, 0.14, 'triangle'], [2, 0.05, 'sine']]) {
          const o = ctx.createOscillator(); o.type = type;
          const t0 = t + 0.02 * rng.f();
          o.frequency.setValueAtTime(f * mul * 0.965, t0);
          o.frequency.linearRampToValueAtTime(f * mul, t0 + 0.22);
          o.frequency.setValueAtTime(f * mul, t0 + dur - 0.45);
          o.frequency.linearRampToValueAtTime(f * mul * 0.93, t0 + dur);
          const g = ctx.createGain();
          g.gain.setValueAtTime(0.0001, t0);
          g.gain.linearRampToValueAtTime(v * vol, t0 + 0.16);
          g.gain.setValueAtTime(v * vol, t0 + dur - 0.4);
          g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
          const f1 = ctx.createBiquadFilter(); f1.type = 'lowpass'; f1.frequency.value = 1500 * wet + 700;
          o.connect(f1); f1.connect(g); g.connect(sfxBus);
          o.start(t0); o.stop(t0 + dur + 0.05);
        }
      }
      // breathy steam
      noiseBurst(t, dur, 0.06 * vol, { f0: 1800, f1: 900, q: 0.6, attack: 0.12 });
      // pressure release toot
      glide(base * 2, base * 1.7, t + dur - 0.05, 0.22, 0.07 * vol, { type: 'sawtooth', lp: 1400, attack: 0.02 });
    },
    jazz(vol = 1) {
      const t = T() + 0.03;
      const swing = 0.18, bpm = 132, beat = 60 / bpm;
      // lead melody in F blues (swing eighths): C Eb F | Eb C Bb Ab | F Ab Bb | C Bb F
      const mel = [
        [0, 3, 0.17], [0.6, 6, 0.14], [1.0, 5, 0.24], [1.6, 6, 0.14], [2.0, 3, 0.17], [2.5, 7, 0.17], [3.0, 8, 0.3],
        [3.9, 5, 0.17], [4.45, 3, 0.4], [5.2, 1, 0.2], [5.7, 3, 0.2], [6.1, 5, 0.18], [6.6, 8, 0.2], [7.2, 7, 0.2], [7.6, -2, 0.6],
      ];
      for (const [b, semi, len] of mel) {
        const f = tone(semi);
        const tt = t + b * beat * 0.82;
        const d = Math.max(0.12, len * beat);
        // muted-trumpet-ish brass: saw + square, lowpass sweep
        for (const [mul, g, type] of [[1, 0.15, 'sawtooth'], [2, 0.045, 'square'], [0.5, 0.04, 'triangle']]) {
          const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f * mul * 0.985, tt);
          o.frequency.linearRampToValueAtTime(f * mul, tt + 0.035);
          const vib = ctx.createOscillator(); vib.frequency.value = 5.6; const vg = ctx.createGain(); vg.gain.value = mul === 1 ? f * 0.007 : 0;
          vib.connect(vg); vg.connect(o.frequency); vib.start(tt + 0.1); vib.stop(tt + d + 0.1);
          const flt = ctx.createBiquadFilter(); flt.type = 'lowpass'; flt.Q.value = 1.5;
          flt.frequency.setValueAtTime(900, tt); flt.frequency.linearRampToValueAtTime(2600, tt + 0.05); flt.frequency.exponentialRampToValueAtTime(1100, tt + d);
          const gn = ctx.createGain();
          gn.gain.setValueAtTime(0.0001, tt);
          gn.gain.linearRampToValueAtTime(g * vol, tt + 0.025);
          gn.gain.setValueAtTime(g * vol * 0.85, tt + Math.max(0.04, d - 0.06));
          gn.gain.exponentialRampToValueAtTime(0.0001, tt + d + 0.09);
          o.connect(flt); flt.connect(gn); gn.connect(sfxBus);
          o.start(tt); o.stop(tt + d + 0.12);
        }
      }
      // walking bass
      const bass = [[0, -19], [1, -16], [2, -14], [3, -12], [4, -14], [5, -16], [6, -17], [7, -19]]; // F2 Ab2 Bb2 C3 ...
      bass.forEach(([b, semi], i) => {
        const tt = t + b * beat * 0.82 * 1.1 + 0.0;
        const f = tone(semi);
        const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.setValueAtTime(f, tt);
        const o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.setValueAtTime(f * 2, tt);
        const gn = ctx.createGain();
        gn.gain.setValueAtTime(0.0001, tt); gn.gain.linearRampToValueAtTime(0.2 * vol, tt + 0.015); gn.gain.exponentialRampToValueAtTime(0.0001, tt + beat * 0.9);
        o.connect(gn); const g2 = ctx.createGain(); g2.gain.value = 0.25; o2.connect(g2); g2.connect(gn); gn.connect(sfxBus);
        o.start(tt); o.stop(tt + beat); o2.start(tt); o2.stop(tt + beat);
      });
      // brushes / snare swing
      for (let b = 0; b < 16; b++) {
        const tt = t + b * beat * 0.41;
        noiseBurst(tt, b % 2 ? 0.06 : 0.035, (b % 2 ? 0.045 : 0.03) * vol, { f0: b % 2 ? 2200 : 5200, q: 1.0, type: b % 2 ? 'bandpass' : 'highpass' });
      }
      // ride bell ting
      for (const b of [1, 3, 5, 7]) partial(2980, t + b * beat * 0.82, 0.25, 0.03 * vol, { type: 'triangle' });
    },
    gator(vol = 1) {
      const t = T();
      // two rumbling grunts
      for (const [dt, f0, f1, dur, v] of [[0, 74, 52, 0.55, 0.5], [0.62, 82, 58, 0.42, 0.34]]) {
        const t0 = t + dt;
        const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f0, t0); o.frequency.exponentialRampToValueAtTime(f1, t0 + dur);
        const o2 = ctx.createOscillator(); o2.type = 'square'; o2.frequency.setValueAtTime(f0 * 1.5, t0); o2.frequency.exponentialRampToValueAtTime(f1 * 1.4, t0 + dur);
        const flt = ctx.createBiquadFilter(); flt.type = 'lowpass'; flt.frequency.value = 340; flt.Q.value = 2.0;
        const bp = ctx.createBiquadFilter(); bp.type = 'peaking'; bp.frequency.value = 128; bp.gain.value = 12; bp.Q.value = 1.2;
        const g = ctx.createGain(); g.gain.value = 0.0001;
        const o2g = ctx.createGain(); o2g.gain.value = 0.35;
        // growl AM at ~27 Hz
        const l = ctx.createOscillator(); l.type = 'sawtooth'; l.frequency.value = 27 + dt * 6;
        const lg = ctx.createGain(); lg.gain.value = 0.45; l.connect(lg); lg.connect(g.gain);
        const env = ctx.createGain(); env.gain.setValueAtTime(0.0001, t0); env.gain.linearRampToValueAtTime(v * vol, t0 + 0.06); env.gain.setValueAtTime(v * vol, t0 + dur * 0.7); env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        o.connect(flt); o2.connect(o2g); o2g.connect(flt); flt.connect(bp); bp.connect(g); g.connect(env); env.connect(sfxBus);
        o.start(t0); o.stop(t0 + dur + 0.05); o2.start(t0); o2.stop(t0 + dur + 0.05); l.start(t0); l.stop(t0 + dur + 0.05);
        // tail slap splash
        if (dt === 0) noiseBurst(t0 + 0.42, 0.34, 0.09 * vol, { f0: 480, f1: 1500, q: 0.7, type: 'bandpass' });
      }
    },
    boom(vol = 1, delay = 0) {
      const t = T() + delay;
      // chest thump
      glide(112, 36, t, 0.55, 0.6 * vol, { attack: 0.005, lp: 300 });
      glide(70, 30, t + 0.01, 0.85, 0.32 * vol, { type: 'triangle', attack: 0.005 });
      // body
      noiseBurst(t, 0.75, 0.4 * vol, { f0: 780, f1: 160, q: 0.5, type: 'lowpass', attack: 0.004 });
      // crackle
      noiseBurst(t + 0.05, 1.1, 0.11 * vol, { f0: 3200, f1: 5200, q: 1.0, type: 'highpass', attack: 0.25 });
      for (let i = 0; i < 5; i++) noiseBurst(t + 0.12 + rng.f() * 0.55, 0.035, 0.12 * vol * rng.range(0.5, 1), { f0: 3600 + rng.f() * 2500, q: 2, type: 'bandpass' });
    },
    launch(vol = 1) {
      const t = T();
      noiseBurst(t, 0.95, 0.1 * vol, { f0: 420, f1: 3400, q: 1.6, type: 'bandpass', attack: 0.4 });
      glide(900, 2800, t, 0.9, 0.025 * vol, { attack: 0.5 });
    },
    fortune() {
      const t = T();
      // mysterious rising arpeggio (D lydian-ish, celesta + shimmer)
      [587.33, 739.99, 880.0, 1108.73, 1318.5, 1479.98].forEach((f, i) => celesta(f, t + i * 0.085, 0.11, -0.3 + i * 0.12));
      [1174.66, 1479.98, 1760.0].forEach((f, i) => celesta(f, t + 0.62 + i * 0.12, 0.07, 0.3 - i * 0.2));
      noiseBurst(t, 1.2, 0.025, { f0: 5000, f1: 8000, q: 0.8, type: 'bandpass', attack: 0.4 });
    },
    sparkle(vol = 1) {
      const t = T();
      for (let i = 0; i < 9; i++) celesta(tone(14 + Math.floor(rng.f() * 14)), t + i * 0.045 + rng.f() * 0.02, 0.06 * vol, rng.range(-0.5, 0.5));
    },
    beads(vol = 1) {
      const t = T();
      for (let i = 0; i < 8; i++) glide(700 + rng.f() * 900, 1500 + rng.f() * 900, t + i * 0.035 + rng.f() * 0.03, 0.07, 0.07 * vol, { type: 'triangle' });
      [1046.5, 1318.5, 1568, 2093].forEach((f, i) => celesta(f, t + 0.12 + i * 0.06, 0.07 * vol, rng.range(-0.4, 0.4)));
      noiseBurst(t + 0.1, 0.5, 0.04 * vol, { f0: 6000, q: 0.8, type: 'highpass', attack: 0.05 });
    },
    ding() {
      const t = T();
      for (const [r, v, d] of [[1, 0.16, 0.9], [2.02, 0.08, 0.6], [3.1, 0.04, 0.35], [4.2, 0.025, 0.25]]) partial(1568 * r, t, d, v);
      celesta(783.99, t + 0.16, 0.08);
    },
    strum(vol = 1) {
      const t = T();
      [196.0, 246.94, 293.66, 392.0, 493.88].forEach((f, i) => pluck(f, t + i * 0.035, { vol: 0.105 * vol, dur: 1.7, type: 'sawtooth', lp0: 2600, lp1: 380, pan: -0.3 + i * 0.15 }));
      // a tiny melodic tag
      [440, 523.25, 587.33, 523.25].forEach((f, i) => pluck(f, t + 0.42 + i * 0.15, { vol: 0.07 * vol, dur: 0.9, type: 'triangle', lp0: 2800, lp1: 600, pan: 0.15 }));
    },
    horn() {
      const t = T();
      for (const d of [0, 0.34]) {
        for (const f of [392, 494]) {
          for (const det of [-5, 5]) {
            const o = ctx.createOscillator(); o.type = 'square'; o.frequency.value = f; o.detune.value = det;
            const flt = ctx.createBiquadFilter(); flt.type = 'lowpass'; flt.frequency.value = 1500;
            const g = ctx.createGain();
            g.gain.setValueAtTime(0.0001, t + d); g.gain.linearRampToValueAtTime(0.075, t + d + 0.012);
            g.gain.setValueAtTime(0.075, t + d + 0.2); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.28);
            o.connect(flt); flt.connect(g); g.connect(sfxBus);
            o.start(t + d); o.stop(t + d + 0.32);
          }
        }
      }
    },
    artist() {
      const t = T();
      celesta(659.25, t, 0.09, -0.2); celesta(987.77, t + 0.11, 0.08, 0.2);
      noiseBurst(t, 0.5, 0.03, { f0: 2600, q: 1.4, type: 'bandpass', attack: 0.08 });
    },
    goal() {
      const t = T();
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => celesta(f, t + i * 0.07, 0.11));
    },
  };

  // ────────────────────────────── ambience scheduler ──────────────────────────────
  function chirp(t0, amp, freq) {
    // cricket: a few fast pulses
    const pulses = 3 + Math.floor(rng.f() * 4);
    for (let i = 0; i < pulses; i++) {
      const s = t0 + i * 0.042;
      partial(freq, s, 0.034, amp, { attack: 0.006, pan: rng.range(-0.6, 0.6), bus: null });
    }
  }
  function frog(t0, amp) {
    // low "rib-bit" pulses
    for (let i = 0; i < 2; i++) {
      const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(150 - i * 18, t0 + i * 0.13);
      const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 560; f.Q.value = 3.2;
      const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t0 + i * 0.13); g.gain.linearRampToValueAtTime(amp, t0 + i * 0.13 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + i * 0.13 + 0.09);
      o.connect(f); f.connect(g); g.connect(ambBus); o.start(t0 + i * 0.13); o.stop(t0 + i * 0.13 + 0.12);
    }
  }

  function update(dt) {
    if (!ctx || !enabled) return;
    const T0 = ctx.currentTime;
    // targets by mood
    const m = lampMode;
    const tg = m === 'night' ? { wave: 0.06, pad: 0.036, padCut: 620, breeze: 0.022, cricket: 0.032, frog: 0.035, ripple: 0.014 }
      : m === 'blue' ? { wave: 0.062, pad: 0.03, padCut: 540, breeze: 0.028, cricket: 0.018, frog: 0.02, ripple: 0.012 }
        : { wave: 0.056, pad: 0.018, padCut: 470, breeze: 0.036, cricket: 0.004, frog: 0.006, ripple: 0.01 };
    const k = 1 - Math.exp(-dt * 1.4);
    cur.wave += (tg.wave - cur.wave) * k; cur.pad += (tg.pad - cur.pad) * k; cur.padCut += (tg.padCut - cur.padCut) * k;
    cur.breeze += (tg.breeze - cur.breeze) * k; cur.cricket += (tg.cricket - cur.cricket) * k; cur.frog += (tg.frog - cur.frog) * k;
    const ripple = tg.ripple;
    waveGain.gain.setTargetAtTime(cur.wave, T0, 0.25);
    padGain.gain.setTargetAtTime(cur.pad, T0, 0.3);
    padFilter.frequency.setTargetAtTime(cur.padCut, T0, 0.3);
    breezeGain.gain.setTargetAtTime(cur.breeze, T0, 0.25);
    rippleGain.gain.setTargetAtTime(ripple, T0, 0.3);

    // crickets
    chirpT -= dt;
    if (chirpT <= 0) {
      if (cur.cricket > 0.006) {
        const n = 1 + Math.floor(rng.f() * 3);
        for (let i = 0; i < n; i++) chirp(T0 + i * 0.035 + rng.f() * 0.05, cur.cricket * rng.range(0.6, 1.1), rng.range(3700, 4700));
      }
      chirpT = rng.range(0.35, 1.7);
    }
    // frogs in the bayou
    frogT -= dt;
    if (frogT <= 0) {
      if (cur.frog > 0.008) frog(T0 + 0.02, cur.frog * rng.range(0.6, 1));
      frogT = rng.range(1.6, 5.2);
    }
    // occasional far-off riverboat call
    hornT -= dt;
    if (hornT <= 0) {
      if (enabled) {
        const v = m === 'night' ? 0.11 : 0.075;
        // mellow distant horn: filtered, a little delayed
        const t = T0 + 0.05, base = 196;
        for (const f of [base, base * 1.26, base * 1.5]) {
          const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.setValueAtTime(f * 0.97, t); o.frequency.linearRampToValueAtTime(f, t + 0.25); o.frequency.setValueAtTime(f, t + 1.0); o.frequency.linearRampToValueAtTime(f * 0.95, t + 1.5);
          const flt = ctx.createBiquadFilter(); flt.type = 'lowpass'; flt.frequency.value = 620;
          const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v * 0.3, t + 0.3); g.gain.setValueAtTime(v * 0.3, t + 1.0); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.5);
          o.connect(flt); flt.connect(g); g.connect(ambBus); g.connect(reverb);
          o.start(t); o.stop(t + 1.55);
        }
      }
      hornT = rng.range(32, 58);
    }
  }

  return {
    get enabled() { return enabled; },
    get ctx() { return ctx; },
    setMood(name) { lampMode = name; },
    /** Must be called from a user gesture. Returns the new enabled state. */
    toggle() {
      if (!ensure()) return false;
      enabled = !enabled;
      if (enabled) {
        if (ctx.state === 'suspended') ctx.resume();
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setTargetAtTime(0.85, ctx.currentTime, 0.12);
        // friendly "power on" chime
        setTimeout(() => { if (enabled && ctx) { sfx.artist(); } }, 120);
      } else {
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.08);
      }
      return enabled;
    },
    /** Fire a named effect; silently ignored while sound is off. */
    play(name, ...args) {
      if (!ctx || !enabled || !sfx[name]) return;
      try { sfx[name](...args); } catch (e) { /* ignore audio hiccups */ }
    },
    update,
  };
}
