import * as THREE from 'three';

export const CAMERA_VIEWS = {
  overview:   { pos: [38, 60, 72], target: [0, 9, 2] },
  hongyadong: { pos: [5, 17, 40], target: [5, 10, 10] },
  liziba:     { pos: [-38, 23, 24], target: [-20, 16, 0] },
  bridge:     { pos: [-30, 18, 49], target: [0, 11, 17] },
  cableway:   { pos: [58, 29, 42], target: [33, 13, 8] },
  jiefangbei: { pos: [20, 31, 3], target: [6, 20, -19] },
  shibati:    { pos: [-28, 24, 15], target: [-11, 10, -2] },
  river:      { pos: [4, 9, 46], target: [5, 9, 8] },
};

const LANDMARK_VIEWS = {
  hongyadong: 'hongyadong', liziba: 'liziba', bridge: 'bridge',
  cableway: 'cableway', jiefangbei: 'jiefangbei', shibati: 'shibati', hotpot: 'hongyadong',
};

function ambientAudio() {
  let ctx = null, gain = null, on = false;
  return {
    toggle() {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return false;
        ctx = new AC();
        const len = ctx.sampleRate * 3;
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = buf.getChannelData(0);
        let last = 0;
        for (let i = 0; i < len; i++) {
          const white = Math.random() * 2 - 1;
          last = (last + 0.02 * white) / 1.02;
          data[i] = last * 3.2;
        }
        const src = ctx.createBufferSource();
        src.buffer = buf; src.loop = true;
        const filt = ctx.createBiquadFilter();
        filt.type = 'lowpass'; filt.frequency.value = 420;
        gain = ctx.createGain(); gain.gain.value = 0.0;
        src.connect(filt).connect(gain).connect(ctx.destination);
        src.start();
        // faint warm city hum
        const osc = ctx.createOscillator();
        osc.type = 'sine'; osc.frequency.value = 110;
        const og = ctx.createGain(); og.gain.value = 0.012;
        osc.connect(og).connect(gain);
        osc.start();
      }
      on = !on;
      if (on) ctx.resume();
      gain.gain.setTargetAtTime(on ? 0.35 : 0, ctx.currentTime, 0.35);
      return on;
    },
  };
}

function timeLabel(h) {
  if (h >= 5 && h < 7.4) return '清晨薄雾 · Dawn Mist';
  if (h >= 7.4 && h < 11) return '晨光初照 · Morning';
  if (h >= 11 && h < 15.2) return '山城正午 · Midday';
  if (h >= 15.2 && h < 17.3) return '午后暖阳 · Afternoon';
  if (h >= 17.3 && h < 18.4) return '鎏金时刻 · Golden Hour';
  if (h >= 18.4 && h < 20.2) return '蓝调时刻 · Blue Hour';
  return '山城夜色 · City of Lights';
}

export function createUI(ctx) {
  const { camera, controls, atmosphere } = ctx;
  const $ = (id) => document.getElementById(id);
  const slider = $('time-slider');
  const clockLabel = $('clock-label');
  const clockTime = $('clock-time');
  const clockIcon = $('clock-icon');
  const container = $('hotspots');
  const infoCard = $('info-card');
  const audio = ambientAudio();

  // Landmark hotspot DOM
  const spots = [];
  for (const lm of ctx.landmarks) {
    const el = document.createElement('div');
    el.className = 'hotspot';
    el.innerHTML = `<span class="dot"></span><span class="zh">${lm.zh}</span><span class="en">${lm.en}</span>`;
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      $('info-zh').textContent = lm.zh;
      $('info-en').textContent = lm.en;
      $('info-text').textContent = lm.desc;
      infoCard.classList.remove('hidden');
      const view = LANDMARK_VIEWS[lm.id];
      if (view) selectView(view);
    });
    container.appendChild(el);
    spots.push({ lm, el });
  }
  $('info-close').addEventListener('click', () => infoCard.classList.add('hidden'));

  function setTime(h) {
    atmosphere.setHour(h);
    slider.value = String(h);
    const hh = Math.floor(h) % 24;
    const mm = Math.floor((h - Math.floor(h)) * 60);
    clockTime.textContent = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
    clockLabel.textContent = timeLabel(h);
    clockIcon.textContent = h >= 6 && h < 18 ? '☀' : '☾';
    document.querySelectorAll('.presets button').forEach(b => {
      b.classList.toggle('active', Math.abs(parseFloat(b.dataset.time) - h) < 0.45);
    });
  }
  slider.addEventListener('input', () => setTime(parseFloat(slider.value)));
  document.querySelectorAll('.presets button').forEach(b => {
    b.addEventListener('click', () => setTime(parseFloat(b.dataset.time)));
  });
  setTime(18.8);

  // Camera view transitions
  let labelsOn = true, autoTime = false;
  function selectView(name) {
    const v = CAMERA_VIEWS[name];
    if (!v) return;
    ctx.cameraTween = {
      fromPos: camera.position.clone(), toPos: new THREE.Vector3(...v.pos),
      fromTarget: controls.target.clone(), toTarget: new THREE.Vector3(...v.target),
      t: 0, dur: 1.25,
    };
    document.querySelectorAll('#camera-bar button').forEach(b => b.classList.toggle('active', b.dataset.view === name));
  }
  document.querySelectorAll('#camera-bar button').forEach(b => {
    b.addEventListener('click', () => selectView(b.dataset.view));
  });

  // Toggles
  const tog = (id, init, cb) => {
    const el = $(id);
    let state = init;
    el.classList.toggle('on', state);
    el.addEventListener('click', () => {
      state = !state;
      el.classList.toggle('on', state);
      cb(state);
    });
    return { get: () => state, set: (v) => { state = v; el.classList.toggle('on', v); cb(v); } };
  };
  const orbitTog = tog('btn-orbit', false, v => { controls.autoRotate = v; });
  const labelsTog = tog('btn-labels', true, v => { labelsOn = v; });
  const lanternTog = tog('btn-lanterns', true, v => { atmosphere.setLanterns(v); });
  const mistTog = tog('btn-mist', true, v => { atmosphere.setMist(v); });
  tog('btn-sound', false, v => { audio.toggle(); });

  // Keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT') return;
    if (e.code === 'Space') { e.preventDefault(); orbitTog.set(!orbitTog.get()); }
    else if (e.key === 'l' || e.key === 'L') labelsTog.set(!labelsTog.get());
    else if (e.key === 'k' || e.key === 'K') lanternTog.set(!lanternTog.get());
    else if (e.key === 't' || e.key === 'T') autoTime = !autoTime;
    else if (e.key === 'h' || e.key === 'H') {
      const hud = $('hud');
      hud.style.opacity = hud.style.opacity === '0' ? '1' : '0';
      hud.style.transition = 'opacity 0.4s';
    } else if (e.key >= '1' && e.key <= '8') {
      selectView(Object.keys(CAMERA_VIEWS)[parseInt(e.key, 10) - 1]);
    }
  });

  // Loading fade (triggered before the first heavy render so the overlay never lingers)
  $('load-fill').style.width = '100%';
  $('load-note').textContent = '山城已点亮 · Welcome to Chongqing';
  $('loading').classList.add('done');

  const proj = new THREE.Vector3();
  let fpsFrames = 0, fpsLast = performance.now();
  function update(dt, rawDt = dt) {
    // Camera tween (uses wall-clock delta so transitions stay snappy on slow GPUs)
    if (ctx.cameraTween) {
      const tw = ctx.cameraTween;
      tw.t += rawDt / tw.dur;
      const k = Math.min(1, tw.t);
      const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      camera.position.lerpVectors(tw.fromPos, tw.toPos, e);
      controls.target.lerpVectors(tw.fromTarget, tw.toTarget, e);
      if (k >= 1) ctx.cameraTween = null;
    }
    if (autoTime) setTime((atmosphere.state.hour + dt * 0.35) % 24);

    // Hotspot projection
    const w = window.innerWidth, h = window.innerHeight;
    for (const sp of spots) {
      proj.copy(sp.lm.pos).project(camera);
      const visible = labelsOn && proj.z < 1 && proj.x > -1.15 && proj.x < 1.15 && proj.y > -1.1 && proj.y < 1.1;
      sp.el.classList.toggle('hidden-label', !visible);
      if (visible) {
        sp.el.style.left = `${(proj.x * 0.5 + 0.5) * w}px`;
        sp.el.style.top = `${(-proj.y * 0.5 + 0.5) * h}px`;
      }
    }
    fpsFrames++;
    const now = performance.now();
    if (now - fpsLast > 900) {
      $('fps').textContent = `${Math.round(fpsFrames * 1000 / (now - fpsLast))} FPS`;
      fpsFrames = 0; fpsLast = now;
    }
  }

  return { update, setTime, selectView };
}
