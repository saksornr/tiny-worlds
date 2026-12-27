/* ------------------------------------------------------------------ */
/*  Audio — fully synthesized soundscape (no samples)                  */
/*  river hush, mountain wind, soft pentatonic plucks, firework booms  */
/* ------------------------------------------------------------------ */

const scale = [
  293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25, 739.99, 880.0, 987.77, 1174.66,
];

const PHRASES = [
  [0, 2, 4, 3, 1],
  [5, 4, 2, 0, 2],
  [3, 4, 5, 7, 5, 4],
  [0, 1, 3, 5, 3, 2],
  [2, 4, 6, 5, 3, 1],
  [7, 5, 4, 2, 4, 3],
];

export function createAudio() {
  let ctx = null;
  let enabled = false;
  let master = null;
  let riverGain = null, riverFilter = null, windGain = null, windFilter = null;
  let droneGain = null;
  let delaySend = null;
  let wetGain = null;
  let noiseBuf = null;
  let moodKey = 'dusk';
  let nextNote = 2.2;
  let phraseIdx = 0;
  let noteIdx = 0;
  let phraseTime = 0;
  let timers = [];
  let started = false;

  function makeNoise() {
    const len = ctx.sampleRate * 4;
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        // Paul Kellet pink-ish filter
        b0 = 0.99765 * b0 + white * 0.099046;
        b1 = 0.963 * b1 + white * 0.2965164;
        b2 = 0.57 * b2 + white * 1.0526913;
        data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.22;
      }
    }
    return buf;
  }

  function init() {
    if (started) return true;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    started = true;

    master = ctx.createGain();
    master.gain.value = 0.0;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.ratio.value = 3;
    master.connect(comp);
    comp.connect(ctx.destination);

    // gentle feedback delay for plucks
    const delay = ctx.createDelay(1.0);
    delay.delayTime.value = 0.36;
    const fb = ctx.createGain(); fb.gain.value = 0.32;
    const fbFilter = ctx.createBiquadFilter(); fbFilter.type = 'lowpass'; fbFilter.frequency.value = 2200;
    delay.connect(fb); fb.connect(fbFilter); fbFilter.connect(delay);
    wetGain = ctx.createGain(); wetGain.gain.value = 0.34;
    delay.connect(wetGain); wetGain.connect(master);
    delaySend = delay;

    noiseBuf = makeNoise();

    // --- river hush (low-passed noise with slow swell)
    {
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf; src.loop = true;
      riverFilter = ctx.createBiquadFilter();
      riverFilter.type = 'lowpass'; riverFilter.frequency.value = 520; riverFilter.Q.value = 0.4;
      riverGain = ctx.createGain(); riverGain.gain.value = 0.3;
      const lfo = ctx.createOscillator(); lfo.frequency.value = 0.09;
      const lfoG = ctx.createGain(); lfoG.gain.value = 0.09;
      lfo.connect(lfoG); lfoG.connect(riverGain.gain);
      src.connect(riverFilter); riverFilter.connect(riverGain); riverGain.connect(master);
      src.start(); lfo.start();
    }
    // --- mountain wind (band-passed noise, slow filter sweep)
    {
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf; src.loop = true; src.playbackRate.value = 1.31;
      windFilter = ctx.createBiquadFilter();
      windFilter.type = 'bandpass'; windFilter.frequency.value = 720; windFilter.Q.value = 0.7;
      windGain = ctx.createGain(); windGain.gain.value = 0.055;
      const lfo = ctx.createOscillator(); lfo.frequency.value = 0.065;
      const lfoF = ctx.createGain(); lfoF.gain.value = 280;
      lfo.connect(lfoF); lfoF.connect(windFilter.frequency);
      const lfo2 = ctx.createOscillator(); lfo2.frequency.value = 0.11;
      const lfoG = ctx.createGain(); lfoG.gain.value = 0.032;
      lfo2.connect(lfoG); lfoG.connect(windGain.gain);
      src.connect(windFilter); windFilter.connect(windGain); windGain.connect(master);
      src.start(); lfo.start(); lfo2.start();
    }
    // --- low warm drone (D + A)
    {
      droneGain = ctx.createGain(); droneGain.gain.value = 0.028;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 380;
      for (const [f, g, det] of [[73.42, 0.7, -4], [110.0, 0.45, 5], [146.83, 0.22, 3]]) {
        const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f; o.detune.value = det;
        const gn = ctx.createGain(); gn.gain.value = g;
        const l = ctx.createOscillator(); l.frequency.value = 0.03 + Math.random() * 0.04;
        const lg = ctx.createGain(); lg.gain.value = 0.3;
        l.connect(lg); lg.connect(gn.gain);
        o.connect(gn); gn.connect(lp); o.start(); l.start();
      }
      lp.connect(droneGain); droneGain.connect(master);
    }
    applyMood(moodKey);
    return true;
  }

  function applyMood(key) {
    if (!started) return;
    const t = ctx.currentTime;
    const presets = {
      dawn: { river: 0.42, riverF: 620, wind: 0.07, drone: 0.024, wet: 0.4, noteGap: 2.6, noteVol: 0.075 },
      dusk: { river: 0.3, riverF: 500, wind: 0.05, drone: 0.03, wet: 0.36, noteGap: 2.3, noteVol: 0.085 },
      night: { river: 0.2, riverF: 400, wind: 0.032, drone: 0.036, wet: 0.42, noteGap: 1.95, noteVol: 0.095 },
    };
    const p = presets[key] || presets.dusk;
    riverGain.gain.setTargetAtTime(p.river, t, 1.5);
    riverFilter.frequency.setTargetAtTime(p.riverF, t, 1.5);
    windGain.gain.setTargetAtTime(p.wind, t, 1.8);
    droneGain.gain.setTargetAtTime(p.drone, t, 1.6);
    if (wetGain) wetGain.gain.setTargetAtTime(p.wet, t, 1.2);
    noteGap = p.noteGap;
    noteVol = p.noteVol;
  }
  let noteGap = 2.3, noteVol = 0.085;

  /** pluck a single pentatonic note with a guzheng-like envelope */
  function pluck(freq, when, vel = 0.8, pan = 0) {
    if (!started) return;
    const t = when ?? ctx.currentTime;
    const out = ctx.createGain();
    out.gain.value = 0.0;
    const panner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    if (panner) panner.pan.value = pan;
    // bright string: triangle + plucky high sine harmonic
    const o1 = ctx.createOscillator(); o1.type = 'triangle'; o1.frequency.value = freq;
    const o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = freq * 2.0;
    const o2g = ctx.createGain(); o2g.gain.value = 0.28;
    const o3 = ctx.createOscillator(); o3.type = 'sine'; o3.frequency.value = freq * 3.01;
    const o3g = ctx.createGain(); o3g.gain.value = 0.1;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = Math.min(5200, freq * 6 + 600); lp.Q.value = 0.6;
    const amp = ctx.createGain();
    amp.gain.setValueAtTime(0.0001, t);
    amp.gain.exponentialRampToValueAtTime(vel * noteVol, t + 0.012);
    amp.gain.exponentialRampToValueAtTime(vel * noteVol * 0.4, t + 0.22);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + 2.4);
    o1.connect(lp); o2.connect(o2g); o2g.connect(lp); o3.connect(o3g); o3g.connect(lp);
    lp.connect(amp); amp.connect(out);
    if (panner) { out.connect(panner); panner.connect(master); } else out.connect(master);
    // reverb-ish send
    const send = ctx.createGain(); send.gain.value = 0.55;
    amp.connect(send); send.connect(delaySend);
    for (const [o, det] of [[o1, -3], [o2, 4], [o3, 6]]) {
      o.detune.value = det;
      o.start(t); o.stop(t + 2.6);
    }
  }

  function schedulePluck() {
    const phrase = PHRASES[phraseIdx % PHRASES.length];
    const deg = phrase[noteIdx % phrase.length];
    const t0 = ctx.currentTime + 0.05;
    const vel = 0.55 + Math.random() * 0.4;
    pluck(scale[deg], t0, vel, (Math.random() - 0.5) * 0.8);
    // occasional grace note or octave shimmer
    timers.push({ at: t0 + 0.09 + Math.random() * 0.09, fn: () => pluck(scale[deg] * 2, undefined, 0.24, (Math.random() - 0.5) * 0.9) });
    timers.push({ at: t0 + 0.2, fn: () => {} });
    noteIdx++;
    if (noteIdx >= phrase.length) {
      noteIdx = 0;
      phraseIdx++;
      phraseTime = 0.8 + Math.random() * 1.0;
    }
    phraseTime += 0.36 + Math.random() * 0.34;
  }

  function boom() {
    if (!started || !enabled) return;
    const t = ctx.currentTime;
    // low thump (pitch drop)
    const o = ctx.createOscillator(); o.type = 'sine';
    o.frequency.setValueAtTime(120 + Math.random() * 30, t);
    o.frequency.exponentialRampToValueAtTime(38, t + 0.34);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.42, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.6);
    // crackle: short filtered noise burst
    const src = ctx.createBufferSource(); src.buffer = noiseBuf;
    src.playbackRate.value = 1.7 + Math.random() * 0.5;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.setValueAtTime(1800, t); f.frequency.exponentialRampToValueAtTime(420, t + 0.4); f.Q.value = 0.8;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.0001, t);
    ng.gain.exponentialRampToValueAtTime(0.26, t + 0.01);
    ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
    src.connect(f); f.connect(ng); ng.connect(master);
    src.start(t, Math.random() * 2.5); src.stop(t + 0.55);
    // tiny delayed sparkle tail
    for (let i = 0; i < 4; i++) {
      const tt = t + 0.16 + Math.random() * 0.5;
      const o2 = ctx.createOscillator(); o2.type = 'triangle';
      o2.frequency.value = 1800 + Math.random() * 2600;
      const og = ctx.createGain();
      og.gain.setValueAtTime(0.0001, tt);
      og.gain.exponentialRampToValueAtTime(0.035, tt + 0.006);
      og.gain.exponentialRampToValueAtTime(0.0001, tt + 0.16);
      o2.connect(og); og.connect(master); o2.start(tt); o2.stop(tt + 0.18);
    }
  }

  function chime() {
    if (!started || !enabled) return;
    const t = ctx.currentTime;
    pluck(scale[5], t, 0.6, 0.2);
    pluck(scale[7], t + 0.11, 0.5, -0.2);
  }

  function setEnabled(on) {
    if (on) {
      if (!init()) return false;
      if (ctx.state === 'suspended') ctx.resume();
      const t = ctx.currentTime;
      master.gain.cancelScheduledValues(t);
      master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), t);
      master.gain.exponentialRampToValueAtTime(0.62, t + 1.2);
      enabled = true;
    } else {
      enabled = false;
      if (started) {
        const t = ctx.currentTime;
        master.gain.cancelScheduledValues(t);
        master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), t);
        master.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
      }
    }
    return enabled;
  }

  return {
    toggle() { return setEnabled(!enabled); },
    get enabled() { return enabled; },
    get state() { return ctx ? ctx.state : 'none'; },
    setMood(key) { moodKey = key; if (started) applyMood(key); },
    boom,
    chime,
    update(dt) {
      if (!enabled || !started) return;
      // run any scheduled one-shots
      if (timers.length) {
        const now = ctx.currentTime;
        for (let i = timers.length - 1; i >= 0; i--) {
          if (timers[i].at <= now) { const fn = timers[i].fn; timers.splice(i, 1); try { fn(); } catch (e) { /* noop */ } }
        }
      }
      nextNote -= dt;
      if (nextNote <= 0) {
        if (phraseTime > 0) phraseTime -= 0.6;
        schedulePluck();
        nextNote = 0.5 + Math.random() * 0.8;
        if (Math.random() < 0.22) nextNote += 1.4;
      }
      // random chime at night
      if (moodKey === 'night' && Math.random() < dt * 0.04) chime();
    },
  };
}
