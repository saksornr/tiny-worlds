/* ------------------------------------------------------------------ */
/*  山城 · 重庆 — The Miniature Mountain City                           */
/*  entry point: renderer, post-processing, world assembly & controls   */
/* ------------------------------------------------------------------ */
import '@fontsource/ma-shan-zheng/400.css';
import '@fontsource/noto-serif-sc/500.css';
import '@fontsource/noto-serif-sc/700.css';
import './style.css';

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

import { LANDMARK_BY_ID, GLYPH_SAMPLE, MOODS, CAMERA, WORLD } from './config.js';
import { mulberry32, clamp, easeInOutCubic, lerp } from './utils.js';
import { SkySystem } from './sky.js';
import { WaterSystem } from './water.js';
import { MoodManager } from './mood.js';
import { Signs, createBuildings } from './buildings.js';
import { createTerrain } from './terrain.js';
import { createLandmarks } from './landmarks.js';
import { createHotpot } from './hotpot.js';
import { createNature } from './nature.js';
import { createVehicles } from './vehicles.js';
import { createPeople } from './people.js';
import { createProps } from './props.js';
import { createEffects } from './effects.js';
import { createAudio } from './audio.js';
import { createUI } from './ui.js';

const canvas = document.getElementById('scene');
const isMobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) || window.innerWidth < 720;

/* ================================================================== */
/*  Post-processing grade pass (vignette + fine film grain)            */
/* ================================================================== */
const GradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uVignette: { value: 0.42 },
    uGrain: { value: 0.03 },
    uRes: { value: new THREE.Vector2(1, 1) },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uVignette;
    uniform float uGrain;
    uniform vec2 uRes;
    varying vec2 vUv;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453123); }
    void main() {
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      vec2 q = vUv - 0.5;
      q.x *= uRes.x / max(uRes.y, 1.0);
      float d = length(q);
      float vig = smoothstep(0.86, 0.22, d);
      c *= mix(1.0 - uVignette, 1.0, vig);
      // subtle warm lift in highlights, cool in the corners
      c = mix(c, c * vec3(1.035, 1.0, 0.955), smoothstep(0.35, 0.95, dot(c, vec3(0.299, 0.587, 0.114))));
      c *= vec3(0.985, 0.992, 1.02);
      float n = hash(floor(vUv * uRes) + vec2(fract(uTime * 0.73) * 131.0, fract(uTime * 0.37) * 71.0)) - 0.5;
      c += n * uGrain * (1.0 - 0.55 * clamp(dot(c, vec3(0.333)), 0.0, 1.0));
      gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
    }
  `,
};

/* ================================================================== */
/*  Boot                                                               */
/* ================================================================== */
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => r()));

async function waitForFonts() {
  if (!document.fonts || !document.fonts.load) return;
  const sample = (GLYPH_SAMPLE || '山城重庆').slice(0, 120) + '重庆洪崖洞九宫格火锅ABC';
  try {
    const jobs = [
      document.fonts.load('400 48px "Ma Shan Zheng"', sample),
      document.fonts.load('500 18px "Noto Serif SC"', sample),
      document.fonts.load('700 18px "Noto Serif SC"', sample),
    ];
    await Promise.race([
      Promise.allSettled(jobs).then(() => document.fonts.ready),
      new Promise((r) => setTimeout(r, 6500)),
    ]);
  } catch (e) {
    /* fonts failing should never block the city */
  }
}

async function boot() {
  /* ---------------- renderer / scene / camera ---------------- */
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', stencil: false });
  let dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
  renderer.setPixelRatio(dpr);
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#0b0f1d');
  scene.fog = new THREE.FogExp2('#e9a07b', 0.0062);

  const camera = new THREE.PerspectiveCamera(CAMERA.fov, window.innerWidth / window.innerHeight, CAMERA.near, CAMERA.far);

  // portrait / narrow screens: pull the camera back so the landmark + diorama still fit
  function framedCamera(camCfg) {
    const aspect = camera.aspect || 1.6;
    const gap = Math.max(0, 0.85 - aspect);
    if (gap === 0) return { pos: camCfg.pos, target: camCfg.target };
    const t = camCfg.target, p = camCfg.pos;
    const k = 1 + gap * 0.72;
    const tx = t[0], ty = t[1] + gap * 1.3, tz = t[2];
    return {
      pos: [tx + (p[0] - tx) * k, ty + (p[1] - t[1]) * k, tz + (p[2] - tz) * k],
      target: [tx, ty, tz],
    };
  }
  const startCam = framedCamera(LANDMARK_BY_ID.overview.camera);
  camera.position.set(...startCam.pos);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(...startCam.target);
  controls.enableDamping = true;
  controls.dampingFactor = 0.065;
  controls.rotateSpeed = 0.62;
  controls.zoomSpeed = 0.85;
  controls.panSpeed = 0.75;
  controls.screenSpacePanning = true;
  controls.minDistance = CAMERA.minDistance;
  controls.maxDistance = CAMERA.maxDistance;
  controls.minPolarAngle = CAMERA.minPolar;
  controls.maxPolarAngle = CAMERA.maxPolar;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.36;
  controls.enablePan = true;
  controls.update();

  /* ---------------- post-processing ---------------- */
  const composer = new EffectComposer(renderer);
  composer.setPixelRatio(dpr);
  composer.setSize(window.innerWidth, window.innerHeight);
  const renderPass = new RenderPass(scene, camera);
  const bloomPass = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.62, 0.62, 0.78);
  const gradePass = new ShaderPass(GradeShader);
  const outputPass = new OutputPass();
  // bloom works on linear HDR; tone-map & encode first, then grade in display space
  composer.addPass(renderPass);
  composer.addPass(bloomPass);
  composer.addPass(outputPass);
  composer.addPass(gradePass);
  gradePass.uniforms.uRes.value.set(window.innerWidth, window.innerHeight);

  /* ---------------- environment map (regenerated on mood change) ---------------- */
  let pmrem = null;
  let envRT = null;
  function buildEnv(cols) {
    if (!pmrem) pmrem = new THREE.PMREMGenerator(renderer);
    if (envRT) { envRT.dispose(); envRT = null; }
    const envScene = new THREE.Scene();
    const geo = new THREE.SphereGeometry(24, 32, 16);
    const mat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      uniforms: {
        cTop: { value: cols.envTop.clone() },
        cHor: { value: cols.envHorizon.clone() },
        cBot: { value: cols.envGround.clone() },
      },
      vertexShader: /* glsl */ `
        varying vec3 vP;
        void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 vP;
        uniform vec3 cTop, cHor, cBot;
        void main() {
          float h = normalize(vP).y;
          vec3 c = h > 0.0 ? mix(cHor, cTop, pow(clamp(h, 0.0, 1.0), 0.55)) : mix(cHor, cBot, pow(clamp(-h, 0.0, 1.0), 0.5));
          gl_FragColor = vec4(c, 1.0);
        }
      `,
    });
    envScene.add(new THREE.Mesh(geo, mat));
    const panel = (r, g, b, x, y, z, sx, sy) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(sx, sy),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(r, g, b), side: THREE.DoubleSide })
      );
      m.position.set(x, y, z);
      m.lookAt(0, 0, 0);
      envScene.add(m);
    };
    // soft studio "windows" that give glass, brass and water something to reflect
    panel(3.4, 2.6, 1.9, 11, 7, 9, 9, 6);
    panel(1.5, 2.0, 3.2, -11, 6, -8, 10, 6);
    panel(2.4, 1.5, 1.0, 0, -8, 3, 16, 5);
    envRT = pmrem.fromScene(envScene, 0.035);
    scene.environment = envRT.texture;
    envScene.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) o.material.dispose();
    });
  }

  /* ---------------- shared context ---------------- */
  const ctx = {
    scene, camera, renderer, composer, bloomPass,
    rng: mulberry32(20260826),
    glows: [],
    pickables: [],
  };

  /* ---------------- UI (handlers close over functions below) ---------------- */
  const ui = createUI({
    onChip: (id) => selectLandmark(id),
    onCloseInfo: () => onCloseInfo(),
    onMood: (key) => setMood(key),
    onFireworks: () => fireFireworks(),
    onToggleOrbit: () => toggleOrbit(),
    onToggleSound: () => toggleSound(),
  });

  ui.setLoading(0.04, '正在唤醒山城…');
  await waitForFonts();
  ui.setLoading(0.1, '两江水面映出倒影…');
  await nextFrame();

  /* ---------------- sky, water, mood ---------------- */
  const sky = new SkySystem(ctx);
  ctx.sky = sky;
  const water = new WaterSystem(ctx);
  ctx.water = water;
  const mood = new MoodManager({
    renderer, scene, camera, bloomPass,
    sunLight: sky.sunLight, sky, water, onEnvChange: buildEnv,
  });
  ctx.mood = mood;

  /* ---------------- build the city, layer by layer ---------------- */
  ctx.signs = new Signs(ctx);
  ctx.terrain = createTerrain(ctx);
  ui.setLoading(0.24, '依山就势，垒起渝中半岛…');
  await nextFrame();

  ctx.buildings = createBuildings(ctx);
  ui.setLoading(0.4, '吊脚楼与万家灯火…');
  await nextFrame();

  ctx.landmarks = createLandmarks(ctx);
  ui.setLoading(0.58, '轻轨穿楼，索道过江…');
  await nextFrame();

  ctx.hotpot = createHotpot(ctx);
  ctx.nature = createNature(ctx);
  ui.setLoading(0.7, '种下南山的树与花…');
  await nextFrame();

  ctx.vehicles = createVehicles(ctx);
  ctx.people = createPeople(ctx);
  ui.setLoading(0.82, '让山城居民走上街头…');
  await nextFrame();

  ctx.props = createProps(ctx);
  ctx.signs.build();
  ui.setLoading(0.9, '挂起灯笼、点燃火锅…');
  await nextFrame();

  ctx.effects = createEffects(ctx);
  mood.regenerateEnv();
  mood.applyToScene();
  ui.setLoading(0.96, '雾都的烟火气…');

  const audio = createAudio();
  audio.setMood(mood.mode);

  await nextFrame();

  /* ================================================================== */
  /*  Interaction state                                                  */
  /* ================================================================== */
  let activeId = null;
  let orbitEnabled = true;
  let flight = null;
  let ready = false;

  function autoRotateShouldRun() {
    return orbitEnabled && !flight && ready && (activeId === null || activeId === 'overview');
  }
  function syncAutoRotate() {
    controls.autoRotate = autoRotateShouldRun();
  }

  function flyTo(pos, target, dur = 1.7, done = null, instant = false) {
    if (instant) {
      flight = null;
      camera.position.set(...pos);
      controls.target.set(...target);
      controls.enabled = true;
      controls.update();
      syncAutoRotate();
      return;
    }
    const d = camera.position.distanceTo(new THREE.Vector3(...pos));
    flight = {
      t: 0,
      dur: Math.max(0.65, Math.min(2.6, dur * lerp(0.7, 1.15, clamp(d / 22, 0, 1)))),
      p0: camera.position.clone(), p1: new THREE.Vector3(...pos),
      t0: controls.target.clone(), t1: new THREE.Vector3(...target),
      done,
    };
    controls.enabled = false;
    controls.autoRotate = false;
  }
  function cancelFlight() {
    if (!flight) return;
    flight = null;
    controls.enabled = true;
    controls.update();
    syncAutoRotate();
  }

  function selectLandmark(id, opts = {}) {
    const lm = LANDMARK_BY_ID[id];
    if (!lm) return;
    activeId = id;
    ui.showInfo(id);
    if (id === 'hotpot') {
      // roll the broth, splash steam and let the diners cheer
      ctx.hotpot.trigger();
    }
    if (lm.camera) {
      const fr = framedCamera(lm.camera);
      flyTo(fr.pos, fr.target, id === 'overview' ? 2.0 : 1.75, null, !!opts.instant);
    }
    syncAutoRotate();
  }

  function onCloseInfo() {
    activeId = null;
    syncAutoRotate();
  }

  function setMood(key, announce = true) {
    if (!MOODS[key]) return;
    const prev = mood.mode;
    if (prev === key) { ui.setMoodActive(key); return; }
    mood.setMode(key);
    ui.setMoodActive(key);
    audio.setMood(key);
    if (announce) ui.showToast(MOODS[key].toastZh, MOODS[key].toastEn, 3600);
    if (prev !== 'night' && key === 'night') {
      window.setTimeout(() => { if (mood.mode === 'night') ctx.effects.fireworks.launch(3); }, 760);
    }
  }

  function fireFireworks() {
    ctx.effects.fireworks.launch(4);
    if (mood.mode === 'dawn') ui.showToast('晨雾里放烟花 · 切到夜色更绚烂', 'Try the fireworks at night for full glow', 2800);
    else if (mood.mode === 'dusk') ui.showToast('晚霞与烟花同框', 'Fireworks bloom against the sunset', 2400);
    else ui.showToast('烟花绽放 · 山城夜空', 'Fireworks bloom over the mountain city', 2400);
  }

  function toggleOrbit() {
    orbitEnabled = !orbitEnabled;
    ui.setOrbit(orbitEnabled);
    syncAutoRotate();
    ui.showToast(orbitEnabled ? '自动环绕 · 开' : '自动环绕 · 关', orbitEnabled ? 'Auto-orbit on' : 'Auto-orbit paused', 1900);
  }

  function toggleSound() {
    const on = audio.toggle();
    ui.setSound(on);
    if (on) ui.showToast('山城之声 · 环境音已开启', 'Ambient river, wind and plucked strings on', 2600);
    else ui.showToast('已静音', 'Ambient sound off', 1800);
  }

  /* ================================================================== */
  /*  Picking, hover tooltips, clicks & double-click fireworks           */
  /* ================================================================== */
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let hoverDirty = false;
  let hoverId = null;
  let hoverTimer = 0;
  let lastPointer = { x: 0, y: 0 };
  let downInfo = null;

  function pickAt(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(ctx.pickables, false);
    return hits.length ? hits[0].object.userData.landmarkId : null;
  }

  canvas.addEventListener('pointermove', (ev) => {
    lastPointer.x = ev.clientX; lastPointer.y = ev.clientY;
    hoverDirty = true;
  });
  canvas.addEventListener('pointerleave', () => {
    hoverId = null;
    hoverDirty = false;
    canvas.style.cursor = '';
    ui.hideTooltip();
  });
  canvas.addEventListener('pointerdown', (ev) => {
    downInfo = { x: ev.clientX, y: ev.clientY, t: performance.now(), button: ev.button };
    if (flight) cancelFlight();
  });
  canvas.addEventListener('pointerup', (ev) => {
    if (!downInfo) return;
    const d = Math.hypot(ev.clientX - downInfo.x, ev.clientY - downInfo.y);
    const quick = performance.now() - downInfo.t < 500;
    const btn = downInfo.button;
    downInfo = null;
    if (btn !== 0 || d > 6 || !quick) return;
    const id = pickAt(ev.clientX, ev.clientY);
    if (id) {
      if (audio.enabled) audio.chime();
      selectLandmark(id);
    }
  });
  canvas.addEventListener('wheel', () => { if (flight) cancelFlight(); }, { passive: true });
  canvas.addEventListener('dblclick', (ev) => {
    ev.preventDefault();
    const hit = pickAt(ev.clientX, ev.clientY);
    if (hit) return; // landmark double click behaves like a click
    // fire a firework burst where the pointer points into the sky
    const rect = canvas.getBoundingClientRect();
    ndc.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
    ndc.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(ndc, camera);
    const o = raycaster.ray.origin, dir = raycaster.ray.direction;
    let t = 18;
    if (dir.y > 0.03) t = clamp((7.0 - o.y) / Math.max(dir.y, 0.08), 8, 46);
    const p = o.clone().addScaledVector(dir, t);
    p.x = clamp(p.x, -9, 9);
    p.z = clamp(p.z, -6, 6);
    p.y = clamp(p.y, 4.6, 8.2);
    ctx.effects.fireworks.burstAt(p.x, p.y, p.z, { type: 'random', scale: 1.05 + Math.random() * 0.2, sound: true });
  });

  /* ================================================================== */
  /*  Resize + adaptive pixel ratio                                      */
  /* ================================================================== */
  function applySize() {
    const w = window.innerWidth, h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    composer.setPixelRatio(dpr);
    composer.setSize(w, h);
    gradePass.uniforms.uRes.value.set(w * dpr, h * dpr);
    bloomPass.resolution.set(w * dpr, h * dpr);
  }
  window.addEventListener('resize', applySize);
  applySize();

  /* ================================================================== */
  /*  Main loop                                                          */
  /* ================================================================== */
  let t = 0;
  let prevNow = performance.now();
  let perfSamples = 0, perfAccum = 0, dprAdjusted = 0;

  function frame() {
    requestAnimationFrame(frame);
    const now = performance.now();
    const rawDt = Math.max(0, (now - prevNow) / 1000);
    prevNow = now;
    const dt = Math.min(rawDt, 0.05);
    t += dt;

    // gentle camera flights
    if (flight) {
      flight.t += dt;
      const k = easeInOutCubic(clamp(flight.t / flight.dur, 0, 1));
      camera.position.lerpVectors(flight.p0, flight.p1, k);
      controls.target.lerpVectors(flight.t0, flight.t1, k);
      camera.lookAt(controls.target);
      if (flight.t >= flight.dur) {
        const done = flight.done;
        flight = null;
        controls.enabled = true;
        controls.update();
        syncAutoRotate();
        if (done) done();
      }
    } else {
      controls.update();
    }

    // atmosphere & systems
    mood.update(dt);
    sky.update(dt, t, mood);
    water.update(t);
    ctx.landmarks.update(t, dt);
    ctx.hotpot.update(t, dt);
    ctx.nature.update(t);
    ctx.vehicles.update(t, dt);
    ctx.people.update(t);
    ctx.props.update(t);
    ctx.effects.update(t, dt);
    audio.update(dt);
    gradePass.uniforms.uTime.value = t;

    // hover picking (throttled to ~18 Hz)
    if (hoverDirty && t - hoverTimer > 0.055 && !downInfo) {
      hoverTimer = t;
      hoverDirty = false;
      const id = pickAt(lastPointer.x, lastPointer.y);
      if (id !== hoverId) {
        hoverId = id;
        canvas.style.cursor = id ? 'pointer' : '';
      }
      if (id) ui.showTooltip(id, lastPointer.x, lastPointer.y);
      else ui.hideTooltip();
    } else if (!hoverId) {
      ui.hideTooltip();
    }

    composer.render();

    // adaptive resolution: step DPR down if the device struggles
    perfAccum += rawDt; perfSamples++;
    if (perfSamples >= 70) {
      const avg = perfAccum / perfSamples;
      perfAccum = 0; perfSamples = 0;
      if (avg > 0.036 && dpr > 1.01 && dprAdjusted < 2) {
        dpr = 1;
        dprAdjusted++;
        applySize();
      } else if (avg > 0.05 && dpr > 0.8 && dprAdjusted < 3) {
        dpr = 0.8;
        dprAdjusted++;
        applySize();
      }
    }
  }

  /* ---------------- debug / test handle ---------------- */
  window.__CQ = {
    ctx, camera, controls, mood, ui, audio, renderer, composer, bloomPass,
    setMood, selectLandmark, flyTo, toggleOrbit, toggleSound, fireFireworks,
    set flight(v) { flight = v; },
    get flight() { return flight; },
    get ready() { return ready; },
    get hoverId() { return hoverId; },
    get dpr() { return dpr; },
  };

  // first render, then lift the curtain
  ui.setMoodActive(mood.mode);
  ui.setOrbit(true);
  ui.setSound(false);
  ready = true;
  syncAutoRotate();
  frame();
  await nextFrame();
  await nextFrame();
  ui.finishLoading();
}

boot().catch((err) => {
  console.error('[山城] failed to boot:', err);
  const status = document.getElementById('loading-status');
  if (status) status.textContent = '加载遇到问题，请刷新重试 · ' + (err && err.message ? err.message : err);
});
