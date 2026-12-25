/** Procedural ambient soundscape: pentatonic guqin plucks, soft water & breeze. */
export function createAudio() {
  let ctx = null, master = null, enabled = false, timer = null;
  const scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99];

  function init() {
    if (ctx) return;
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    // Soft filtered noise for water / breeze
    const bufferSize = ctx.sampleRate * 3;
    const buf = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.0;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    noise.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 620;
    const ng = ctx.createGain();
    ng.gain.value = 0.16;
    noise.connect(lp).connect(ng).connect(master);
    noise.start();

    // Slow breathing modulation on water ambience
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.08;
    const lg = ctx.createGain();
    lg.gain.value = 0.05;
    lfo.connect(lg).connect(ng.gain);
    lfo.start();
  }

  function pluck(freq, vol = 0.12) {
    if (!ctx || !enabled) return;
    const now = ctx.currentTime;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(vol, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(2200, now);
    lp.frequency.exponentialRampToValueAtTime(500, now + 2.4);
    g.connect(lp).connect(master);
    for (let h = 1; h <= 3; h++) {
      const osc = ctx.createOscillator();
      osc.type = h === 1 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq * h, now);
      osc.frequency.exponentialRampToValueAtTime(freq * h * 0.997, now + 2.5);
      const hg = ctx.createGain();
      hg.gain.value = 1 / (h * h);
      osc.connect(hg).connect(g);
      osc.start(now);
      osc.stop(now + 2.9);
    }
  }

  function schedule() {
    if (!enabled) return;
    const base = scale[Math.floor(Math.random() * scale.length)];
    pluck(base, 0.07 + Math.random() * 0.05);
    if (Math.random() > 0.55) {
      setTimeout(() => pluck(scale[Math.floor(Math.random() * scale.length)] * 0.5, 0.045), 400 + Math.random() * 700);
    }
    timer = setTimeout(schedule, 1800 + Math.random() * 3200);
  }

  return {
    toggle() {
      init();
      enabled = !enabled;
      if (enabled) {
        ctx.resume();
        master.gain.setTargetAtTime(0.45, ctx.currentTime, 0.6);
        pluck(392.0, 0.1);
        timer = setTimeout(schedule, 1200);
      } else {
        master.gain.setTargetAtTime(0, ctx.currentTime, 0.4);
        clearTimeout(timer);
      }
      return enabled;
    },
    chime() {
      if (!enabled || !ctx) return;
      pluck(783.99, 0.08);
      setTimeout(() => pluck(1046.5, 0.05), 180);
    },
  };
}
