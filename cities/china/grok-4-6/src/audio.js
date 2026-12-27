const PENTATONIC = [294, 330, 392, 440, 523, 587, 659];

export function createAmbience() {
  let ctx = null;
  let master = null;
  let running = false;
  let timer = 0;

  function ensure() {
    if (ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.07;
    master.connect(ctx.destination);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1800;
    master.disconnect();
    master.connect(filter);
    filter.connect(ctx.destination);
  }

  function chime() {
    if (!ctx || !running) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    const freq = PENTATONIC[(Math.random() * PENTATONIC.length) | 0];
    osc.type = 'sine';
    osc.frequency.value = freq;
    const partial = ctx.createOscillator();
    partial.type = 'sine';
    partial.frequency.value = freq * 2.003;
    const pg = ctx.createGain();
    pg.gain.value = 0.12;
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.22, ctx.currentTime + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 3.4);
    osc.connect(g);
    partial.connect(pg);
    pg.connect(g);
    g.connect(master);
    osc.start();
    partial.start();
    osc.stop(ctx.currentTime + 3.6);
    partial.stop(ctx.currentTime + 3.6);
  }

  function drone() {
    if (!ctx) return;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'triangle';
    o.frequency.value = 98;
    g.gain.value = 0.04;
    o.connect(g);
    g.connect(master);
    o.start();
    return { o, g };
  }

  let droneNode = null;

  return {
    async start() {
      ensure();
      if (!ctx) return;
      await ctx.resume();
      running = true;
      if (!droneNode) droneNode = drone();
      if (!timer) {
        const tick = () => {
          if (running && Math.random() < 0.65) chime();
          timer = window.setTimeout(tick, 2800 + Math.random() * 4200);
        };
        tick();
      }
    },
    async stop() {
      running = false;
      if (timer) {
        clearTimeout(timer);
        timer = 0;
      }
      if (ctx && ctx.state === 'running') await ctx.suspend();
    },
    get on() {
      return running;
    },
  };
}
