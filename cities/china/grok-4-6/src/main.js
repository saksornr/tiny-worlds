import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { createMaterials } from './textures.js';
import { createTerrain, updateFlora } from './terrain.js';
import { createTown } from './buildings.js';
import { createLife, updateLife, spawnLotusLantern } from './life.js';
import { paintSeal, paintTitleColumn, paintBrassCaption, blitCanvas } from './glyphs.js';
import { createAmbience } from './audio.js';
import { RIVER_HALF } from './lib.js';

function showError(message) {
  const d = document.createElement('pre');
  d.style.cssText = 'position:fixed;bottom:12px;left:16px;right:16px;color:#ffb0a0;z-index:40;font:12px/1.4 monospace;white-space:pre-wrap';
  d.textContent = message;
  document.body.appendChild(d);
}
window.addEventListener('error', (e) => showError(e.message));
window.addEventListener('unhandledrejection', (e) => showError(String(e.reason)));

const canvas = document.getElementById('scene');
const loader = document.getElementById('loader');

blitCanvas(paintSeal(160), document.getElementById('seal'));
blitCanvas(paintSeal(180), document.getElementById('loader-seal'));
blitCanvas(paintTitleColumn(), document.getElementById('title-zh'));
blitCanvas(paintBrassCaption(), document.getElementById('plaque-canvas'));

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  powerPreference: 'high-performance',
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x1a1020, 0.012);

const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 400);
camera.position.set(28, 16, 32);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.055;
controls.target.set(0, 2.2, 0);
controls.minDistance = 7;
controls.maxDistance = 95;
controls.maxPolarAngle = Math.PI * 0.48;
controls.minPolarAngle = 0.18;
controls.autoRotate = true;
controls.autoRotateSpeed = 0.35;

const clock = new THREE.Clock();
const materials = createMaterials();
const terrain = createTerrain(scene, materials);
const town = createTown(materials);
scene.add(town.group);
const life = createLife(materials);
scene.add(life.group);
for (let i = 0; i < 8; i++) {
  spawnLotusLantern(life, new THREE.Vector3(-22 + i * 5.5, 0.12, (i % 2 === 0 ? 0.9 : -0.7)));
}

const hemi = new THREE.HemisphereLight(0x8899bb, 0x2a1810, 0.55);
scene.add(hemi);

const sun = new THREE.DirectionalLight(0xffc08a, 1.35);
sun.position.set(24, 18, 10);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.near = 4;
sun.shadow.camera.far = 80;
sun.shadow.camera.left = -40;
sun.shadow.camera.right = 40;
sun.shadow.camera.top = 28;
sun.shadow.camera.bottom = -28;
sun.shadow.bias = -0.0004;
scene.add(sun);

const fill = new THREE.DirectionalLight(0x6a7aaa, 0.25);
fill.position.set(-20, 10, -16);
scene.add(fill);

const clusterLights = [];
const clusterSpots = [
  [0, 3.6, 0, 1.6, 14],
  [-32, 3.2, -7, 1.1, 10],
  [24, 5.5, 16, 1.0, 11],
  [-20, 3.2, 14, 0.9, 9],
  [-10.5, 2.2, 10.6, 0.7, 7],
  [18.5, 2.6, 0, 0.6, 7],
];
for (const [x, y, z, i, d] of clusterSpots) {
  const L = new THREE.PointLight(0xff7a3a, i, d, 2);
  L.position.set(x, y, z);
  scene.add(L);
  clusterLights.push(L);
}

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.38, 0.7, 0.72);
composer.addPass(bloom);
composer.addPass(new OutputPass());

const MOODS = {
  dawn: {
    fog: 0xb08978,
    fogDen: 0.01,
    hemiSky: 0xddc2b0,
    hemiGround: 0x5a4030,
    hemiInt: 0.85,
    sunColor: 0xffd2b0,
    sunInt: 1.55,
    sunPos: new THREE.Vector3(32, 8, -8),
    fill: 0x88a0c0,
    fillInt: 0.3,
    exposure: 1.12,
    bloom: 0.22,
    lantern: 0.55,
    cluster: 0.45,
    skyZenith: 0x6a88b8,
    skyHorizon: 0xf0b090,
    skyNadir: 0x8a6058,
    sunDir: new THREE.Vector3(0.75, 0.18, -0.2),
    sunCol: 0xffe0c0,
    night: 0.05,
    waterDeep: 0x1a4048,
    waterShallow: 0x4a8888,
    waterSky: 0xf0b090,
    stars: 0.0,
    moon: 0.15,
    sunVis: 1,
    firefly: 0.15,
  },
  dusk: {
    fog: 0x241820,
    fogDen: 0.012,
    hemiSky: 0xc48a78,
    hemiGround: 0x2a1810,
    hemiInt: 0.5,
    sunColor: 0xff9a62,
    sunInt: 1.25,
    sunPos: new THREE.Vector3(22, 9, 14),
    fill: 0x4a5a88,
    fillInt: 0.28,
    exposure: 1.05,
    bloom: 0.4,
    lantern: 1,
    cluster: 1,
    skyZenith: 0x1a1a42,
    skyHorizon: 0xc4785a,
    skyNadir: 0x1a1020,
    sunDir: new THREE.Vector3(0.62, 0.2, 0.28),
    sunCol: 0xffc08a,
    night: 0.38,
    waterDeep: 0x081c24,
    waterShallow: 0x1c5a60,
    waterSky: 0xc4785a,
    stars: 0.4,
    moon: 0.55,
    sunVis: 1,
    firefly: 0.85,
  },
  night: {
    fog: 0x0b1020,
    fogDen: 0.014,
    hemiSky: 0x4a5a88,
    hemiGround: 0x120c10,
    hemiInt: 0.28,
    sunColor: 0xc8d8f0,
    sunInt: 0.22,
    sunPos: new THREE.Vector3(-26, 22, -16),
    fill: 0x223355,
    fillInt: 0.12,
    exposure: 0.92,
    bloom: 0.55,
    lantern: 1.35,
    cluster: 1.4,
    skyZenith: 0x070818,
    skyHorizon: 0x1a2448,
    skyNadir: 0x08060c,
    sunDir: new THREE.Vector3(-0.45, 0.55, -0.3),
    sunCol: 0xe8eef8,
    night: 1,
    waterDeep: 0x041018,
    waterShallow: 0x123840,
    waterSky: 0x2a3a60,
    stars: 1,
    moon: 1,
    sunVis: 0,
    firefly: 1,
  },
};

let moodName = 'dusk';
let moodFrom = MOODS.dusk;
let moodTo = MOODS.dusk;
let moodBlend = 1;
let lanternFactor = 1;

function applyMood(a, b, t) {
  const mixC = (ca, cb) => new THREE.Color(ca).lerp(new THREE.Color(cb), t);
  const mixN = (na, nb) => na + (nb - na) * t;
  scene.fog.color.copy(mixC(a.fog, b.fog));
  scene.fog.density = mixN(a.fogDen, b.fogDen);
  hemi.color.copy(mixC(a.hemiSky, b.hemiSky));
  hemi.groundColor.copy(mixC(a.hemiGround, b.hemiGround));
  hemi.intensity = mixN(a.hemiInt, b.hemiInt);
  sun.color.copy(mixC(a.sunColor, b.sunColor));
  sun.intensity = mixN(a.sunInt, b.sunInt);
  sun.position.lerpVectors(a.sunPos, b.sunPos, t);
  fill.color.copy(mixC(a.fill, b.fill));
  fill.intensity = mixN(a.fillInt, b.fillInt);
  renderer.toneMappingExposure = mixN(a.exposure, b.exposure);
  bloom.strength = mixN(a.bloom, b.bloom);
  const u = terrain.sky.uniforms;
  u.uZenith.value.copy(mixC(a.skyZenith, b.skyZenith));
  u.uHorizon.value.copy(mixC(a.skyHorizon, b.skyHorizon));
  u.uNadir.value.copy(mixC(a.skyNadir, b.skyNadir));
  u.uSunDir.value.copy(a.sunDir).lerp(b.sunDir, t).normalize();
  u.uSunColor.value.copy(mixC(a.sunCol, b.sunCol));
  u.uNight.value = mixN(a.night, b.night);
  const w = terrain.water.uniforms;
  w.uDeep.value.copy(mixC(a.waterDeep, b.waterDeep));
  w.uShallow.value.copy(mixC(a.waterShallow, b.waterShallow));
  w.uSky.value.copy(mixC(a.waterSky, b.waterSky));
  w.uLightDir.value.copy(sun.position).normalize();
  terrain.stars.points.material.opacity = mixN(a.stars, b.stars);
  terrain.moon.group.visible = mixN(a.moon, b.moon) > 0.2;
  terrain.moon.group.traverse((ch) => {
    if (ch.isSprite) ch.material.opacity = mixN(a.moon, b.moon);
  });
  terrain.sun.group.visible = mixN(a.sunVis, b.sunVis) > 0.2;
  terrain.sun.group.position.copy(sun.position).setLength(48);
  terrain.moon.group.position.set(-28, 24, -18);
  const lan = mixN(a.lantern, b.lantern);
  lanternFactor = lan;
  for (const pane of town.windows) {
    if (pane.material && pane.material.emissiveIntensity !== undefined) {
      pane.material.emissiveIntensity = 0.35 + lan * 0.7;
    }
  }
  for (const L of clusterLights) L.intensity = L.userData.base * mixN(a.cluster, b.cluster);
  life.fireflies.points.material.opacity = mixN(a.firefly, b.firefly);
}

for (let i = 0; i < clusterLights.length; i++) {
  clusterLights[i].userData.base = clusterSpots[i][3];
}

document.querySelectorAll('[data-mood]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-mood]').forEach((b) => b.classList.remove('on'));
    btn.classList.add('on');
    moodFrom = lerpMoodSnapshot();
    moodName = btn.dataset.mood;
    moodTo = MOODS[moodName];
    moodBlend = 0;
  });
});

function lerpMoodSnapshot() {
  const a = moodFrom;
  const b = moodTo;
  const t = moodBlend;
  const mixC = (ca, cb) => new THREE.Color(ca).lerp(new THREE.Color(cb), t).getHex();
  const mixN = (na, nb) => na + (nb - na) * t;
  const mixV = (va, vb) => va.clone().lerp(vb, t);
  return {
    fog: mixC(a.fog, b.fog),
    fogDen: mixN(a.fogDen, b.fogDen),
    hemiSky: mixC(a.hemiSky, b.hemiSky),
    hemiGround: mixC(a.hemiGround, b.hemiGround),
    hemiInt: mixN(a.hemiInt, b.hemiInt),
    sunColor: mixC(a.sunColor, b.sunColor),
    sunInt: mixN(a.sunInt, b.sunInt),
    sunPos: mixV(a.sunPos, b.sunPos),
    fill: mixC(a.fill, b.fill),
    fillInt: mixN(a.fillInt, b.fillInt),
    exposure: mixN(a.exposure, b.exposure),
    bloom: mixN(a.bloom, b.bloom),
    lantern: mixN(a.lantern, b.lantern),
    cluster: mixN(a.cluster, b.cluster),
    skyZenith: mixC(a.skyZenith, b.skyZenith),
    skyHorizon: mixC(a.skyHorizon, b.skyHorizon),
    skyNadir: mixC(a.skyNadir, b.skyNadir),
    sunDir: mixV(a.sunDir, b.sunDir),
    sunCol: mixC(a.sunCol, b.sunCol),
    night: mixN(a.night, b.night),
    waterDeep: mixC(a.waterDeep, b.waterDeep),
    waterShallow: mixC(a.waterShallow, b.waterShallow),
    waterSky: mixC(a.waterSky, b.waterSky),
    stars: mixN(a.stars, b.stars),
    moon: mixN(a.moon, b.moon),
    sunVis: mixN(a.sunVis, b.sunVis),
    firefly: mixN(a.firefly, b.firefly),
  };
}

const ambience = createAmbience();
const muteBtn = document.getElementById('mute');
let soundOn = false;
muteBtn.textContent = 'Play chimes';
muteBtn.addEventListener('click', async () => {
  if (!soundOn) {
    await ambience.start();
    soundOn = true;
    muteBtn.textContent = 'Mute chimes';
  } else {
    await ambience.stop();
    soundOn = false;
    muteBtn.textContent = 'Play chimes';
  }
});

controls.addEventListener('start', () => {
  controls.autoRotate = false;
});

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
canvas.addEventListener('pointerdown', (e) => {
  if (intro.t < intro.dur) {
    intro.t = intro.dur;
    camera.position.copy(camTo);
    controls.target.copy(tgtTo);
    camera.lookAt(controls.target);
    controls.enabled = true;
    controls.autoRotate = false;
  }
  if (e.button !== 0) return;
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hit = raycaster.intersectObject(terrain.water.mesh);
  if (hit[0] && Math.abs(hit[0].point.z) < RIVER_HALF + 0.8) {
    spawnLotusLantern(life, hit[0].point);
  }
});

const intro = { t: 0, dur: 5.2 };
const camFrom = new THREE.Vector3(48, 28, 44);
const camTo = new THREE.Vector3(22, 13, 26);
const tgtFrom = new THREE.Vector3(0, 1, 0);
const tgtTo = new THREE.Vector3(0, 2.4, 0);
camera.position.copy(camFrom);
controls.enabled = false;
controls.autoRotate = false;

function gatherLanterns(t) {
  const arr = terrain.water.lanterns;
  let i = 0;
  for (const b of life.boats) {
    if (i >= 8) break;
    arr[i].set(b.position.x + 0.55 * (b.userData.dir || 1), 0.5, b.position.z);
    i++;
  }
  const extras = [
    [0, 3.4, 0],
    [0, 3.4, 3],
    [-10, 1.8, 8],
    [18.5, 2.4, 0],
    [life.phoenix.bird.position.x, life.phoenix.bird.position.y, life.phoenix.bird.position.z],
  ];
  for (const L of life.riverLanterns.slice(-4)) extras.push([L.position.x, 0.4, L.position.z]);
  for (const p of extras) {
    if (i >= 16) break;
    arr[i].set(p[0], p[1], p[2]);
    i++;
  }
  terrain.water.uniforms.uLanternCount.value = i;
}

function tick() {
  const dt = Math.min(clock.getDelta(), 0.05);
  const t = clock.elapsedTime;

  if (intro.t < intro.dur) {
    intro.t += dt;
    const k = 1 - Math.pow(1 - Math.min(intro.t / intro.dur, 1), 3);
    camera.position.lerpVectors(camFrom, camTo, k);
    controls.target.lerpVectors(tgtFrom, tgtTo, k);
    camera.lookAt(controls.target);
    if (intro.t >= intro.dur) {
      controls.enabled = true;
      controls.autoRotate = true;
    }
  }

  if (moodBlend < 1) {
    moodBlend = Math.min(1, moodBlend + dt * 0.65);
  }
  applyMood(moodFrom, moodTo, moodBlend);

  if (intro.t >= intro.dur) controls.update();
  updateLife(life, t, dt);
  updateFlora(terrain.flora, t);
  terrain.water.uniforms.uTime.value = t;
  terrain.water.uniforms.uCam.value.copy(camera.position);
  terrain.sky.uniforms.uTime.value = t;
  gatherLanterns(t);

  for (const c of terrain.clouds.group.children) {
    c.position.x += c.userData.speed * dt;
    if (c.position.x > 50) c.position.x = -50;
    if (c.position.x < -50) c.position.x = 50;
  }
  for (const cloth of town.laundry) {
    cloth.rotation.z = Math.sin(t * 2.2 + cloth.userData.phase) * 0.18;
    cloth.rotation.x = Math.cos(t * 1.6 + cloth.userData.phase) * 0.08;
  }
  town.windows.forEach((pane, i) => {
    if (pane.material && pane.material.emissive) {
      pane.material.emissiveIntensity = (0.35 + lanternFactor * 0.7) * (0.82 + 0.18 * Math.sin(t * 1.7 + i * 0.35));
    }
  });
  town.group.traverse((ch) => {
    if (ch.userData.flag) ch.rotation.y = Math.sin(t * 2) * 0.2;
  });

  composer.render();
  requestAnimationFrame(tick);
}

function onResize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
  composer.setSize(w, h);
  bloom.setSize(w, h);
}
window.addEventListener('resize', onResize);

applyMood(MOODS.dusk, MOODS.dusk, 1);
tick();
requestAnimationFrame(() => {
  loader.classList.add('hide');
});
