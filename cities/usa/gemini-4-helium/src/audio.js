// Optional procedural Web Audio API soundscape (OFF by default until user clicks Sound).
export function createAmbientAudio() {
  let ctx = null;
  let enabled = false;
  let riverGain = null;

  function ensureContext() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      // Gentle filtered river water murmur using procedural noise buffer
      const bufSize = ctx.sampleRate * 2;
      const noiseBuf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < bufSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (last + 0.02 * white) / 1.02;
        last = data[i];
        data[i] *= 2.4;
      }
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;
      src.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 340;

      riverGain = ctx.createGain();
      riverGain.gain.value = 0.0;
      src.connect(filter).connect(riverGain).connect(ctx.destination);
      src.start();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function setEnabled(on) {
    enabled = on;
    if (on) {
      const c = ensureContext();
      if (c && riverGain) {
        riverGain.gain.cancelScheduledValues(c.currentTime);
        riverGain.gain.setTargetAtTime(0.08, c.currentTime, 0.35);
      }
    } else if (ctx && riverGain) {
      riverGain.gain.cancelScheduledValues(ctx.currentTime);
      riverGain.gain.setTargetAtTime(0.0, ctx.currentTime, 0.25);
    }
  }

  // Classic warm 3-tone Mississippi steamboat calliope/whistle chord!
  function playWhistle() {
    if (!enabled) return;
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime;
    const freqs = [220, 277.18, 329.63]; // Warm A major riverboat triad
    freqs.forEach((f, idx) => {
      const osc = c.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f * 0.985, now);
      osc.frequency.linearRampToValueAtTime(f, now + 0.14);
      osc.frequency.linearRampToValueAtTime(f * 0.98, now + 1.45);
      const gain = c.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(idx === 0 ? 0.075 : 0.05, now + 0.15);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.55);
      const lp = c.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 980;
      osc.connect(lp).connect(gain).connect(c.destination);
      osc.start(now);
      osc.stop(now + 1.65);
    });
  }

  // Warm brassy jazz seventh chord shimmer on Mardi Gras celebration!
  function playJazzFlourish() {
    if (!enabled) return;
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime;
    const notes = [261.63, 329.63, 392.0, 466.16, 587.33]; // C9 jazz chord!
    notes.forEach((f, idx) => {
      const osc = c.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.value = f;
      const lp = c.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 1100;
      const g = c.createGain();
      const t0 = now + idx * 0.06;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(0.028, t0 + 0.08);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.2);
      osc.connect(lp).connect(g).connect(c.destination);
      osc.start(t0);
      osc.stop(t0 + 1.25);
    });
  }

  return {
    setEnabled,
    isEnabled: () => enabled,
    playWhistle,
    playJazzFlourish,
  };
}
