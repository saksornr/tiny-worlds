import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

import { drawSeal, sanitizeNormals, trimShadows } from './utils.js';
import { buildTerrain, buildWater, buildTray, buildSky, buildClouds, buildMist, buildPaths } from './world.js';
import { createArchitecture } from './architecture.js';
import { createNature } from './nature.js';
import { createLife } from './life.js';
import { createDetails } from './details.js';
import { createAudio } from './audio.js';

// ---- Mood presets -------------------------------------------------------
const MOODS = {
  dawn: {
    sunDir: [-0.75, 0.26, 0.55], sunColor: 0xffb384, sunInt: 2.1,
    hemiSky: 0x9db9d8, hemiGround: 0x53463f, hemiInt: 0.95,
    skyTop: 0x4b6a99, skyHorizon: 0xf4b392, skyBottom: 0x2c2534,
    fog: 0xd9ac98, fogDensity: 0.011,
    shallow: 0x6fb5a5, deep: 0x265969,
    lantern: 0.55, glow: 0.38, night: 0.0, stars: 0.0, bloom: 0.38, exposure: 1.06,
  },
  day: {
    sunDir: [0.45, 0.88, 0.4], sunColor: 0xfff4df, sunInt: 2.75,
    hemiSky: 0xb9d8f0, hemiGround: 0x5a614b, hemiInt: 1.15,
    skyTop: 0x4c86c0, skyHorizon: 0xd9e8e9, skyBottom: 0x394956,
    fog: 0xc7d9dc, fogDensity: 0.008,
    shallow: 0x79ccb6, deep: 0x236a7e,
    lantern: 0.18, glow: 0.07, night: 0.0, stars: 0.0, bloom: 0.2, exposure: 1.0,
  },
  golden: {
    sunDir: [-0.7, 0.32, 0.62], sunColor: 0xffc189, sunInt: 2.5,
    hemiSky: 0x9aaec4, hemiGround: 0x5c4a3d, hemiInt: 0.95,
    skyTop: 0x3f5f8a, skyHorizon: 0xf0a977, skyBottom: 0x2b2230,
    fog: 0xd6a88a, fogDensity: 0.0068,
    shallow: 0x5ea995, deep: 0x164454,
    lantern: 0.95, glow: 0.58, night: 0.08, stars: 0.05, bloom: 0.42, exposure: 1.08,
  },
  night: {
    sunDir: [0.42, 0.78, -0.55], sunColor: 0x9cb7e8, sunInt: 0.85,
    hemiSky: 0x2b395f, hemiGround: 0x171922, hemiInt: 0.46,
    skyTop: 0x0a1126, skyHorizon: 0x252f50, skyBottom: 0x080a14,
    fog: 0x1b243c, fogDensity: 0.012,
    shallow: 0x265b6c, deep: 0x0c2438,
    lantern: 2.1, glow: 1.0, night: 1.0, stars: 1.0, bloom: 0.72, exposure: 1.16,
  },
};

// Convert declarative hex / array presets into live Three.js values
const COLOR_KEYS = ['sunColor', 'hemiSky', 'hemiGround', 'skyTop', 'skyHorizon', 'skyBottom', 'fog', 'shallow', 'deep'];
for (const preset of Object.values(MOODS)) {
  preset.sunDir = new THREE.Vector3(...preset.sunDir).normalize();
  for (const key of COLOR_KEYS) preset[key] = new THREE.Color(preset[key]);
}

const VIEWS = {
  overview: { pos: [-7.5, 15.5, 24], target: [0, 0.35, 0] },
  pavilion: { pos: [-10.8, 6.2, 2.2], target: [-5.4, 1.55, -4.7] },
  pond: { pos: [2.8, 5.4, 10.6], target: [-0.6, 0.05, 0.45] },
  bridge: { pos: [10.8, 4.8, 7.2], target: [4.6, 0.55, 0.15] },
  bamboo: { pos: [-15.0, 6.2, 11.2], target: [-7.5, 0.9, 5.6] },
};

function lerpColor(a, b, t) { return a.clone().lerp(b, t); }

function moodValue(cur, target, key, t) {
  const a = cur[key], b = target[key];
  if (typeof a === 'number') return a + (b - a) * t;
  if (a instanceof THREE.Color) return lerpColor(a, b, t);
  if (a instanceof THREE.Vector3) return a.clone().lerp(b, t);
  return b;
}

/** Detect whether the system has a CJK font, so decorative Chinese never shows as tofu. */
function hasCJKFont() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const ctx = c.getContext('2d');
  const render = (ch) => {
    ctx.clearRect(0, 0, 64, 64);
    ctx.font = '46px "PingFang SC", "Noto Sans CJK SC", "Microsoft YaHei", sans-serif';
    ctx.fillText(ch, 6, 50);
    return ctx.getImageData(0, 0, 64, 64).data;
  };
  const a = render('南'), b = render('\uFFFF');
  let diff = 0;
  for (let i = 3; i < a.length; i += 4) diff += Math.abs(a[i] - b[i]);
  return diff > 1200;
}

async function main() {
  const canvas = document.getElementById('scene');
  if (!hasCJKFont()) document.body.classList.add('no-cjk');
  drawSeal(document.getElementById('seal'));
  drawSeal(document.getElementById('loading-seal'));
  const fill = document.getElementById('loading-fill');
  const setProgress = (v) => { fill.style.width = v + '%'; };
  const yieldFrame = () => new Promise((r) => requestAnimationFrame(() => r()));

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = MOODS.golden.exposure;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(MOODS.golden.fog, MOODS.golden.fogDensity);

  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 260);
  camera.position.set(...VIEWS.overview.pos);
  const controls = new OrbitControls(camera, canvas);
  controls.target.set(...VIEWS.overview.target);
  controls.enableDamping = true;
  controls.dampingFactor = 0.065;
  controls.minDistance = 4.5;
  controls.maxDistance = 48;
  controls.maxPolarAngle = Math.PI * 0.485;
  controls.minPolarAngle = 0.12;
  controls.screenSpacePanning = true;
  controls.update();

  // ---- Lighting ---------------------------------------------------------
  const hemi = new THREE.HemisphereLight(MOODS.golden.hemiSky, MOODS.golden.hemiGround, MOODS.golden.hemiInt);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(MOODS.golden.sunColor, MOODS.golden.sunInt);
  sun.position.set(-14, 8, 14);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -18;
  sun.shadow.camera.right = 18;
  sun.shadow.camera.top = 18;
  sun.shadow.camera.bottom = -18;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 60;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.025;
  scene.add(sun);
  const fillLight = new THREE.DirectionalLight(0x9ab4c8, 0.35);
  fillLight.position.set(12, 7, -10);
  scene.add(fillLight);
  // Warm point lights for the main landmark glow (limited count for perf)
  const warmA = new THREE.PointLight(0xff9b4a, 2.0, 9, 2);
  warmA.position.set(-5.4, 2.0, -4.4);
  const warmB = new THREE.PointLight(0xff9b4a, 1.6, 8, 2);
  warmB.position.set(5.2, 2.2, -4.9);
  const warmC = new THREE.PointLight(0xff9b4a, 1.2, 7, 2);
  warmC.position.set(6.3, 1.6, 5.0);
  scene.add(warmA, warmB, warmC);

  // ---- Build the world in staged steps ----------------------------------
  setProgress(8);
  const sky = buildSky();
  scene.add(sky.mesh);
  const tray = buildTray(); scene.add(tray);
  setProgress(20); await yieldFrame();

  const terrain = buildTerrain(); scene.add(terrain);
  const water = buildWater(); scene.add(water.mesh);
  setProgress(38); await yieldFrame();

  const paths = buildPaths(); scene.add(paths.group);
  const arch = createArchitecture(); scene.add(arch.group);
  setProgress(58); await yieldFrame();

  const nature = createNature(); scene.add(nature.group);
  setProgress(76); await yieldFrame();

  const life = createLife({ paths: paths.paths }); scene.add(life.group);
  const details = createDetails({ makeLantern: arch.makeLantern }); scene.add(details.group);
  const clouds = buildClouds(); scene.add(clouds.group);
  const mist = buildMist(); scene.add(mist.group);
  setProgress(92); await yieldFrame();

  // ---- Post-processing --------------------------------------------------
  sanitizeNormals(scene);
  trimShadows(scene, 0.15);
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    MOODS.golden.bloom, 0.55, 0.78
  );
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  // ---- Mood state -------------------------------------------------------
  let moodName = 'golden';
  let current = {
    ...MOODS.golden,
    sunDir: MOODS.golden.sunDir.clone(),
    ...Object.fromEntries(COLOR_KEYS.map(k => [k, MOODS.golden[k].clone()])),
  };
  let targetMood = moodName;

  function applyMood(dt) {
    const target = MOODS[targetMood];
    const t = Math.min(1, dt * 1.6);
    current.sunDir = current.sunDir.clone().lerp(target.sunDir, t).normalize();
    for (const key of ['sunInt', 'hemiInt', 'fogDensity', 'lantern', 'glow', 'night', 'stars', 'bloom', 'exposure']) {
      current[key] = moodValue(current, target, key, t);
    }
    for (const key of ['sunColor', 'hemiSky', 'hemiGround', 'skyTop', 'skyHorizon', 'skyBottom', 'fog', 'shallow', 'deep']) {
      current[key] = moodValue(current, target, key, t);
    }
    sun.position.copy(current.sunDir).multiplyScalar(22);
    sun.color.copy(current.sunColor);
    sun.intensity = current.sunInt;
    hemi.color.copy(current.hemiSky);
    hemi.groundColor.copy(current.hemiGround);
    hemi.intensity = current.hemiInt;
    scene.fog.color.copy(current.fog);
    scene.fog.density = current.fogDensity;
    sky.uniforms.uTop.value.copy(current.skyTop);
    sky.uniforms.uHorizon.value.copy(current.skyHorizon);
    sky.uniforms.uBottom.value.copy(current.skyBottom);
    sky.uniforms.uStars.value = current.stars;
    sky.uniforms.uMoon.value.copy(current.sunDir);
    water.uniforms.uSkyTop.value.copy(current.skyTop);
    water.uniforms.uSkyHorizon.value.copy(current.skyHorizon);
    water.uniforms.uShallow.value.copy(current.shallow);
    water.uniforms.uDeep.value.copy(current.deep);
    water.uniforms.uSunDir.value.copy(current.sunDir);
    water.uniforms.uSunColor.value.copy(current.sunColor);
    water.uniforms.uNight.value = current.night;
    water.uniforms.uLanternGlow.value = current.glow;
    for (const m of arch.lanternMaterials) m.emissiveIntensity = current.lantern;
    for (const g of arch.lanternGlows) g.material.opacity = g.userData.baseOpacity * (0.25 + current.glow * 1.05);
    for (const g of life.glowSprites) g.material.opacity = g.userData.baseOpacity * (0.35 + current.glow * 0.9);
    for (const p of [warmA, warmB, warmC]) p.intensity = 0.4 + current.glow * 2.4;
    bloom.strength = current.bloom;
    renderer.toneMappingExposure = current.exposure;
    for (const sp of clouds.clouds) {
      for (const puff of sp.children) puff.material.opacity = puff.userData.baseOpacity * (1 - current.night * 0.65);
    }
    for (const sp of mist.sprites) sp.material.opacity = sp.userData.baseOpacity * (1 + current.night * 0.4);
  }

  // ---- Landmark hotspots & captions -------------------------------------
  const landmarks = [...arch.landmarks, ...nature.landmarks, ...life.landmarks];
  const hotspotGroup = new THREE.Group();
  const hotspotMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false });
  const hotspots = [];
  for (const lm of landmarks) {
    const s = new THREE.Mesh(new THREE.SphereGeometry(0.7, 8, 6), hotspotMat);
    s.position.copy(lm.position);
    s.userData.landmark = lm;
    hotspotGroup.add(s);
    hotspots.push(s);
  }
  scene.add(hotspotGroup);

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const tooltip = document.getElementById('tooltip');
  const caption = document.getElementById('caption');
  const audio = createAudio();
  let captionTimer = null;

  function showCaption(lm) {
    caption.innerHTML = `<div class="cn cjk">${lm.cn}</div><div class="en">${lm.name}</div><div class="poem">${lm.poem}</div>`;
    caption.classList.add('show');
    clearTimeout(captionTimer);
    captionTimer = setTimeout(() => caption.classList.remove('show'), 6000);
  }

  // ---- Camera tween -----------------------------------------------------
  let camTween = null;
  function flyTo(pos, target, dur = 1.35) {
    camTween = {
      fromPos: camera.position.clone(), toPos: new THREE.Vector3(...pos),
      fromTarget: controls.target.clone(), toTarget: new THREE.Vector3(...target),
      t: 0, dur,
    };
  }
  function focusLandmark(lm) {
    const dir = camera.position.clone().sub(controls.target).normalize();
    const pos = lm.focus.clone().add(dir.multiplyScalar(lm.dist || 8));
    pos.y = Math.max(pos.y, lm.focus.y + 2.2);
    flyTo(pos.toArray(), lm.focus.toArray(), 1.3);
    showCaption(lm);
    audio.chime();
  }
  controls.addEventListener('start', () => { camTween = null; });

  // ---- UI wiring --------------------------------------------------------
  document.querySelectorAll('[data-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-view]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const v = VIEWS[btn.dataset.view];
      flyTo(v.pos, v.target);
    });
  });
  document.querySelectorAll('[data-mood]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-mood]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      targetMood = btn.dataset.mood;
      if (targetMood === 'night' && Math.random() > 0.5) life.releaseSkyLanterns(3);
    });
  });
  document.getElementById('btn-lanterns').addEventListener('click', () => {
    life.releaseSkyLanterns(12);
    audio.chime();
    showCaption({ cn: '孔明灯', name: 'Sky Lanterns', poem: 'A thousand small wishes rising into the indigo evening.' });
  });
  const soundBtn = document.getElementById('btn-sound');
  soundBtn.addEventListener('click', () => {
    const on = audio.toggle();
    soundBtn.classList.toggle('on', on);
    document.getElementById('sound-glyph').textContent = on ? '♫' : '♪';
    document.getElementById('sound-label').textContent = on ? 'Sound On' : 'Sound Off';
  });
  let paused = false;
  const pauseBtn = document.getElementById('btn-pause');
  pauseBtn.addEventListener('click', () => {
    paused = !paused;
    pauseBtn.classList.toggle('on', paused);
    document.getElementById('pause-glyph').textContent = paused ? '▶' : '❚❚';
    document.getElementById('pause-label').textContent = paused ? 'Resume' : 'Pause';
  });

  // Pointer hover & click
  let downPos = null;
  canvas.addEventListener('pointerdown', (e) => { downPos = [e.clientX, e.clientY]; });
  canvas.addEventListener('pointermove', (e) => {
    pointer.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(hotspots, false);
    if (hits.length) {
      const lm = hits[0].object.userData.landmark;
      tooltip.textContent = document.body.classList.contains('no-cjk') ? lm.name : `${lm.cn} · ${lm.name}`;
      tooltip.style.left = e.clientX + 'px';
      tooltip.style.top = e.clientY + 'px';
      tooltip.classList.add('show');
      canvas.style.cursor = 'pointer';
    } else {
      tooltip.classList.remove('show');
      canvas.style.cursor = '';
    }
  });
  canvas.addEventListener('pointerup', (e) => {
    if (!downPos) return;
    const moved = Math.hypot(e.clientX - downPos[0], e.clientY - downPos[1]);
    downPos = null;
    if (moved > 6) return;
    pointer.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(hotspots, false);
    if (hits.length) focusLandmark(hits[0].object.userData.landmark);
  });

  // ---- Resize -----------------------------------------------------------
  window.addEventListener('resize', () => {
    const w = window.innerWidth, h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    composer.setSize(w, h);
    bloom.setSize(w, h);
  });

  // ---- Animation loop ---------------------------------------------------
  const clock = new THREE.Clock();
  let simTime = 0;
  setProgress(100);
  setTimeout(() => document.getElementById('loading').classList.add('done'), 350);

  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!paused) simTime += dt;
    const t = simTime;

    applyMood(dt);
    sky.uniforms.uTime.value = t;
    water.uniforms.uTime.value = t;

    // Gentle tree & lantern sway
    for (const s of nature.swaying) {
      s.obj.rotation[s.axis] = Math.sin(t * 0.85 + s.phase) * s.amp + Math.sin(t * 1.7 + s.phase * 0.5) * s.amp * 0.35;
    }
    for (const s of arch.swayLanterns) {
      s.obj.rotation.z = Math.sin(t * 1.1 + s.phase) * s.amp;
      s.obj.rotation.x = Math.cos(t * 0.9 + s.phase) * s.amp * 0.7;
    }
    for (const l of nature.lotus) {
      l.obj.position.y = l.baseY + Math.sin(t * 1.2 + l.phase) * l.amp;
      l.obj.rotation.z = Math.sin(t * 0.9 + l.phase) * 0.03;
    }
    // Clouds drifting & mist breathing
    for (const c of clouds.clouds) {
      c.userData.baseAngle += c.userData.speed * dt * 0.02;
      c.position.x = Math.cos(c.userData.baseAngle) * c.userData.radius;
      c.position.z = Math.sin(c.userData.baseAngle) * c.userData.radius;
      c.position.y = c.userData.baseY + Math.sin(t * 0.25 + c.userData.radius) * 0.4;
    }
    for (const sp of mist.sprites) {
      const a = sp.userData.angle + t * 0.012;
      sp.position.x = Math.cos(a) * sp.userData.radius;
      sp.position.z = Math.sin(a) * sp.userData.radius * 0.85;
      sp.position.y = -0.55 + Math.sin(t * 0.5 + sp.userData.phase) * 0.16;
    }
    if (!paused) {
      life.update(t, dt, current.night);
      details.update(t, dt, current.night);
    }

    if (camTween) {
      camTween.t += dt;
      const k = Math.min(1, camTween.t / camTween.dur);
      const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      camera.position.lerpVectors(camTween.fromPos, camTween.toPos, e);
      controls.target.lerpVectors(camTween.fromTarget, camTween.toTarget, e);
      if (k >= 1) camTween = null;
    }
    controls.update();
    composer.render();
  }
  animate();

  // Expose light debugging hook
  window.__WORLD__ = { scene, camera, renderer, controls, setMood: (m) => { targetMood = m; } };
}

main().catch((err) => {
  console.error(err);
  document.getElementById('loading').innerHTML =
    `<div class="loading-title">Unable to start</div><div class="loading-sub">${err.message}</div>`;
});
