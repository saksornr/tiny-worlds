import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

import { DIORAMA } from './constants.js';
import { createTextureLibrary } from './textures.js';
import { buildPlinthAndSky } from './plinth.js';
import { buildMississippiRiver } from './water.js';
import { buildTerrainAndRoads } from './terrain.js';
import { buildLandmarks } from './landmarks.js';
import { buildNeighborhoods } from './neighborhoods.js';
import { buildFoliage } from './foliage.js';
import { buildVehicles } from './vehicles.js';
import { buildInhabitantsAndBirds } from './inhabitants.js';
import { buildAtmosphere } from './atmosphere.js';
import { createAmbientAudio } from './audio.js';

// --- Lighting Moods (smoothly interpolated!) ---
const MOODS = {
  morning: {
    label: 'Bayou Morning',
    skyTop: new THREE.Color('#5a98cc'),
    skyHorizon: new THREE.Color('#ecdcc8'),
    skyBottom: new THREE.Color('#3a3533'),
    sunColor: new THREE.Color('#fff0cf'),
    sunDir: new THREE.Vector3(0.55, 0.72, 0.42).normalize(),
    sunInt: 2.05,
    sunGlow: 0.35,
    hemiSky: new THREE.Color('#b6d8f2'),
    hemiGround: new THREE.Color('#6b5e4d'),
    hemiInt: 0.92,
    rimColor: new THREE.Color('#ffe6bc'),
    rimInt: 0.42,
    tableColor: new THREE.Color('#3b3634'),
    waterShallow: new THREE.Color('#47786e'),
    waterDeep: new THREE.Color('#1d4446'),
    cloudTint: new THREE.Color('#fff4e6'),
    cloudOpacity: 0.7,
    mistOpacity: 0.65,
    lampIntensity: 0.08,
    windowEmissive: 0.06,
    starOpacity: 0.0,
    exposure: 0.92,
    bloomStrength: 0.06,
    fogDensity: 0.0068,
  },
  golden: {
    label: 'Golden Hour',
    skyTop: new THREE.Color('#2c4670'),
    skyHorizon: new THREE.Color('#e39c5f'),
    skyBottom: new THREE.Color('#1e1718'),
    sunColor: new THREE.Color('#ffbe70'),
    sunDir: new THREE.Vector3(-0.68, 0.36, 0.62).normalize(),
    sunInt: 2.35,
    sunGlow: 0.75,
    hemiSky: new THREE.Color('#b69790'),
    hemiGround: new THREE.Color('#4a352c'),
    hemiInt: 0.74,
    rimColor: new THREE.Color('#ff9a59'),
    rimInt: 0.65,
    tableColor: new THREE.Color('#241c1a'),
    waterShallow: new THREE.Color('#476359'),
    waterDeep: new THREE.Color('#1b3336'),
    cloudTint: new THREE.Color('#ffc994'),
    cloudOpacity: 0.72,
    mistOpacity: 0.42,
    lampIntensity: 0.58,
    windowEmissive: 0.68,
    starOpacity: 0.08,
    exposure: 0.94,
    bloomStrength: 0.16,
    fogDensity: 0.0074,
  },
  twilight: {
    label: 'Blue Hour Twilight',
    skyTop: new THREE.Color('#16203d'),
    skyHorizon: new THREE.Color('#8c516b'),
    skyBottom: new THREE.Color('#100e17'),
    sunColor: new THREE.Color('#ff9470'),
    sunDir: new THREE.Vector3(-0.8, 0.16, -0.35).normalize(),
    sunInt: 1.05,
    sunGlow: 0.62,
    hemiSky: new THREE.Color('#53618c'),
    hemiGround: new THREE.Color('#281f2c'),
    hemiInt: 0.58,
    rimColor: new THREE.Color('#7ca3e6'),
    rimInt: 0.62,
    tableColor: new THREE.Color('#191520'),
    waterShallow: new THREE.Color('#283f47'),
    waterDeep: new THREE.Color('#122029'),
    cloudTint: new THREE.Color('#a87c96'),
    cloudOpacity: 0.48,
    mistOpacity: 0.52,
    lampIntensity: 0.95,
    windowEmissive: 1.25,
    starOpacity: 0.68,
    exposure: 0.98,
    bloomStrength: 0.28,
    fogDensity: 0.0076,
  },
  night: {
    label: 'Lantern Jazz Night',
    skyTop: new THREE.Color('#070c1a'),
    skyHorizon: new THREE.Color('#1c2440'),
    skyBottom: new THREE.Color('#06070c'),
    sunColor: new THREE.Color('#8fb2e8'),
    sunDir: new THREE.Vector3(0.45, 0.68, -0.58).normalize(),
    sunInt: 0.65,
    sunGlow: 0.28,
    hemiSky: new THREE.Color('#283654'),
    hemiGround: new THREE.Color('#1c1613'),
    hemiInt: 0.36,
    rimColor: new THREE.Color('#5c7dbf'),
    rimInt: 0.46,
    tableColor: new THREE.Color('#0f111b'),
    waterShallow: new THREE.Color('#162830'),
    waterDeep: new THREE.Color('#0a141c'),
    cloudTint: new THREE.Color('#343f60'),
    cloudOpacity: 0.28,
    mistOpacity: 0.58,
    lampIntensity: 1.22,
    windowEmissive: 1.55,
    starOpacity: 1.0,
    exposure: 1.02,
    bloomStrength: 0.36,
    fogDensity: 0.0076,
  },
};

function cloneMood(m) {
  return {
    skyTop: m.skyTop.clone(),
    skyHorizon: m.skyHorizon.clone(),
    skyBottom: m.skyBottom.clone(),
    sunColor: m.sunColor.clone(),
    sunDir: m.sunDir.clone(),
    sunInt: m.sunInt,
    sunGlow: m.sunGlow,
    hemiSky: m.hemiSky.clone(),
    hemiGround: m.hemiGround.clone(),
    hemiInt: m.hemiInt,
    rimColor: m.rimColor.clone(),
    rimInt: m.rimInt,
    tableColor: m.tableColor.clone(),
    waterShallow: m.waterShallow.clone(),
    waterDeep: m.waterDeep.clone(),
    cloudTint: m.cloudTint.clone(),
    cloudOpacity: m.cloudOpacity,
    mistOpacity: m.mistOpacity,
    lampIntensity: m.lampIntensity,
    windowEmissive: m.windowEmissive,
    starOpacity: m.starOpacity,
    exposure: m.exposure,
    bloomStrength: m.bloomStrength,
    fogDensity: m.fogDensity,
  };
}

function lerpMood(cur, tgt, a) {
  cur.skyTop.lerp(tgt.skyTop, a);
  cur.skyHorizon.lerp(tgt.skyHorizon, a);
  cur.skyBottom.lerp(tgt.skyBottom, a);
  cur.sunColor.lerp(tgt.sunColor, a);
  cur.sunDir.lerp(tgt.sunDir, a).normalize();
  cur.hemiSky.lerp(tgt.hemiSky, a);
  cur.hemiGround.lerp(tgt.hemiGround, a);
  cur.rimColor.lerp(tgt.rimColor, a);
  cur.tableColor.lerp(tgt.tableColor, a);
  cur.waterShallow.lerp(tgt.waterShallow, a);
  cur.waterDeep.lerp(tgt.waterDeep, a);
  cur.cloudTint.lerp(tgt.cloudTint, a);
  for (const k of ['sunInt', 'sunGlow', 'hemiInt', 'rimInt', 'cloudOpacity', 'mistOpacity', 'lampIntensity', 'windowEmissive', 'starOpacity', 'exposure', 'bloomStrength', 'fogDensity']) {
    cur[k] = THREE.MathUtils.lerp(cur[k], tgt[k], a);
  }
}

// --- Curated Camera Presets ---
const CAMERA_PRESETS = {
  overview: { pos: new THREE.Vector3(16, 30, 74), target: new THREE.Vector3(0, 0.0, 0.5) },
  cathedral: { pos: new THREE.Vector3(6.2, 10.2, 4.8), target: new THREE.Vector3(0, 4.8, -13.5) },
  steamboat: { pos: new THREE.Vector3(10.5, 7.2, 36.5), target: new THREE.Vector3(-2.5, 1.8, 22.0) },
  cafe: { pos: new THREE.Vector3(9.0, 5.8, 10.8), target: new THREE.Vector3(15.2, 1.5, 0.8) },
  royal: { pos: new THREE.Vector3(-8.2, 6.8, -0.5), target: new THREE.Vector3(-16.5, 2.2, -7.2) },
  streetcar: { pos: new THREE.Vector3(14.0, 5.2, 18.8), target: new THREE.Vector3(2.5, 1.2, 10.2) },
};

// --- Bootstrap Renderer & Scene ---
const root = document.getElementById('canvas-root');
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = MOODS.golden.exposure;
renderer.localClippingEnabled = true; // Crisp diorama edges for river vessels!
root.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color('#181318');
scene.fog = new THREE.FogExp2('#352a2c', MOODS.golden.fogDensity);

// Procedural studio environment map for realistic brass/water/chrome reflections
const pmrem = new THREE.PMREMGenerator(renderer);
const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
scene.environment = envRT.texture;
scene.environmentIntensity = 0.28;

// Camera & smooth OrbitControls
const camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, 0.5, 420);
camera.position.copy(CAMERA_PRESETS.overview.pos);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.copy(CAMERA_PRESETS.overview.target);
controls.enableDamping = true;
controls.dampingFactor = 0.065;
controls.minDistance = 7;
controls.maxDistance = 115;
controls.maxPolarAngle = Math.PI * 0.485;
controls.minPolarAngle = 0.14;
controls.autoRotate = false;
controls.autoRotateSpeed = 0.65;
controls.update();

// Postprocessing pipeline with calibrated UnrealBloomPass (ONLY HDR lamps/neon bloom — never white walls!)
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  MOODS.golden.bloomStrength,
  0.38,
  1.06
);
composer.addPass(bloomPass);
composer.addPass(new OutputPass());

// --- Lighting Rig ---
const hemiLight = new THREE.HemisphereLight(MOODS.golden.hemiSky, MOODS.golden.hemiGround, MOODS.golden.hemiInt);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(MOODS.golden.sunColor, MOODS.golden.sunInt);
sunLight.position.copy(MOODS.golden.sunDir).multiplyScalar(55);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.camera.near = 8;
sunLight.shadow.camera.far = 145;
sunLight.shadow.camera.left = -46;
sunLight.shadow.camera.right = 46;
sunLight.shadow.camera.top = 42;
sunLight.shadow.camera.bottom = -42;
sunLight.shadow.bias = -0.0005;
sunLight.shadow.normalBias = 0.04;
scene.add(sunLight);

const rimLight = new THREE.DirectionalLight(MOODS.golden.rimColor, MOODS.golden.rimInt);
rimLight.position.set(42, 24, -44);
scene.add(rimLight);

// --- Clipping Planes matching diorama plinth X boundaries for river vessels ---
const clipPlanes = [
  new THREE.Plane(new THREE.Vector3(1, 0, 0), DIORAMA.halfW - 0.1),
  new THREE.Plane(new THREE.Vector3(-1, 0, 0), DIORAMA.halfW - 0.1),
];

// Registry of warm window & neon sign emissive materials driven by lighting mood
const warmMaterials = [];
function registerWarmMat(mat, boost = 1.0) {
  warmMaterials.push({ mat, boost });
}

// --- Assemble the Miniature New Orleans World! ---
const tex = createTextureLibrary();
const plinth = buildPlinthAndSky(scene, tex);
const river = buildMississippiRiver(scene);
buildTerrainAndRoads(scene, tex);
const landmarks = buildLandmarks(scene, tex, registerWarmMat);
const neighborhoods = buildNeighborhoods(scene, tex, registerWarmMat);
const foliage = buildFoliage(scene);
const vehicles = buildVehicles(scene, tex, clipPlanes, registerWarmMat);
const inhabitants = buildInhabitantsAndBirds(scene);
const atmosphere = buildAtmosphere(scene, tex, {
  fountainJets: landmarks.fountainJets,
  cafeSteamOrigin: neighborhoods.cafeSteamOrigin,
  bandWorldPos: inhabitants.bandWorldPos,
});
const audio = createAmbientAudio();

// --- State ---
let currentMoodKey = 'golden';
const currentMood = cloneMood(MOODS.golden);
let targetMood = MOODS.golden;

let cameraFlight = null;
function flyTo(presetKey, instant = false) {
  const preset = CAMERA_PRESETS[presetKey];
  if (!preset) return;
  let pos = preset.pos.clone();
  let target = preset.target.clone();
  // Dynamically frame Steamboat Natchez wherever she currently steams on the bend!
  if (presetKey === 'steamboat') {
    const bp = vehicles.getBoatPos();
    target.set(bp.x, bp.y + 1.8, bp.z);
    pos.set(bp.x + 11.5, bp.y + 7.2, bp.z + 15.0);
  }
  if (instant) {
    camera.position.copy(pos);
    controls.target.copy(target);
    controls.update();
    cameraFlight = null;
  } else {
    cameraFlight = {
      startPos: camera.position.clone(),
      startTarget: controls.target.clone(),
      endPos: pos,
      endTarget: target,
      t: 0,
      dur: 1.25,
    };
  }
  document.querySelectorAll('[data-cam]').forEach((b) => b.classList.toggle('active', b.dataset.cam === presetKey));
}

// Cancel scripted flight immediately on user drag/wheel
controls.addEventListener('start', () => {
  cameraFlight = null;
});

function setMood(key, instant = false) {
  if (!MOODS[key]) return;
  currentMoodKey = key;
  targetMood = MOODS[key];
  if (instant) Object.assign(currentMood, cloneMood(targetMood));
  document.querySelectorAll('[data-mood]').forEach((b) => b.classList.toggle('active', b.dataset.mood === key));
}

// Toast helper
const toastEl = document.getElementById('toast');
let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('visible'), 2400);
}

// Actions
function blowWhistle() {
  atmosphere.triggerWhistle(vehicles.getWhistlePos());
  audio.playWhistle();
  showToast('Toot-toot! Steamboat Natchez whistle');
}
function triggerMardiGras() {
  atmosphere.triggerMardiGras();
  audio.playJazzFlourish();
  showToast('Laissez les bons temps rouler!');
}

// --- Wire HUD Controls ---
document.querySelectorAll('[data-mood]').forEach((btn) => {
  btn.addEventListener('click', () => {
    setMood(btn.dataset.mood);
    showToast(MOODS[btn.dataset.mood].label);
  });
});
document.querySelectorAll('[data-cam]').forEach((btn) => {
  btn.addEventListener('click', () => flyTo(btn.dataset.cam));
});

document.getElementById('btn-whistle').addEventListener('click', blowWhistle);
document.getElementById('btn-mardi').addEventListener('click', triggerMardiGras);

const mistBtn = document.getElementById('btn-mist');
mistBtn.addEventListener('click', () => {
  const on = !mistBtn.classList.contains('active');
  mistBtn.classList.toggle('active', on);
  atmosphere.setMistEnabled(on);
});

const orbitBtn = document.getElementById('btn-orbit');
orbitBtn.addEventListener('click', () => {
  controls.autoRotate = !controls.autoRotate;
  orbitBtn.classList.toggle('active', controls.autoRotate);
});

const soundBtn = document.getElementById('btn-sound');
soundBtn.addEventListener('click', () => {
  const on = !audio.isEnabled();
  audio.setEnabled(on);
  soundBtn.classList.toggle('active', on);
  showToast(on ? 'Ambient river sound on' : 'Ambient sound muted');
});

const showHudBtn = document.getElementById('btn-show-hud');
function toggleHUD() {
  const hidden = document.body.classList.toggle('hud-hidden');
  showHudBtn.classList.toggle('hidden', !hidden);
}
document.getElementById('btn-hud').addEventListener('click', toggleHUD);
showHudBtn.addEventListener('click', toggleHUD);

window.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  if (e.code === 'Space') {
    e.preventDefault();
    blowWhistle();
  } else if (e.key === '1') setMood('morning');
  else if (e.key === '2') setMood('golden');
  else if (e.key === '3') setMood('twilight');
  else if (e.key === '4') setMood('night');
  else if (e.key === 'm' || e.key === 'M') triggerMardiGras();
  else if (e.key === 'h' || e.key === 'H') toggleHUD();
});

// Resize handler
window.addEventListener('resize', () => {
  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
  composer.setSize(w, h);
  bloomPass.setSize(w, h);
});

// --- Main Animation Loop ---
const clock = new THREE.Clock();
let elapsed = 0;

function tick(dt) {
  elapsed += dt;

  // Smoothly interpolate lighting mood
  lerpMood(currentMood, targetMood, Math.min(1, dt * 3.0));
  hemiLight.color.copy(currentMood.hemiSky);
  hemiLight.groundColor.copy(currentMood.hemiGround);
  hemiLight.intensity = currentMood.hemiInt;
  sunLight.color.copy(currentMood.sunColor);
  sunLight.intensity = currentMood.sunInt;
  sunLight.position.copy(currentMood.sunDir).multiplyScalar(55);
  rimLight.color.copy(currentMood.rimColor);
  // Tiny tweak: reduce sun specular bounce on bright cream roof trim
  rimLight.intensity = currentMood.rimInt * 0.85;
  renderer.toneMappingExposure = currentMood.exposure;
  bloomPass.strength = currentMood.bloomStrength;
  scene.fog.density = currentMood.fogDensity;
  scene.fog.color.copy(currentMood.skyHorizon).lerp(currentMood.tableColor, 0.35);

  // Update warm emissive windows & neon signs
  for (const wm of warmMaterials) {
    wm.mat.emissiveIntensity = currentMood.windowEmissive * wm.boost;
  }

  // Smooth eased camera preset transition
  if (cameraFlight) {
    cameraFlight.t = Math.min(1, cameraFlight.t + dt / cameraFlight.dur);
    const k = 1 - Math.pow(1 - cameraFlight.t, 3);
    camera.position.lerpVectors(cameraFlight.startPos, cameraFlight.endPos, k);
    controls.target.lerpVectors(cameraFlight.startTarget, cameraFlight.endTarget, k);
    if (cameraFlight.t >= 1) cameraFlight = null;
  }
  controls.update();

  // Animate all subsystems
  plinth.update(dt, elapsed, camera, currentMood);
  vehicles.update(dt, elapsed, currentMood);
  river.update(elapsed, vehicles.getBoatPos(), currentMood);
  landmarks.update(elapsed);
  neighborhoods.update(elapsed, currentMood);
  foliage.update(elapsed);
  inhabitants.update(dt, elapsed, atmosphere.getJazzBoost());
  atmosphere.update(dt, elapsed, camera, currentMood, vehicles.getStackPositions(), vehicles.getBoatPos());
}

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  tick(dt);
  composer.render();
}

// Fade loading veil after first crisp frame renders!
tick(0.016);
composer.render();
requestAnimationFrame(() => {
  document.getElementById('loader').classList.add('hidden');
});
animate();

// Expose clean debug hook for automated visual inspection
window.__cityApp = {
  setMood,
  flyTo,
  blowWhistle,
  triggerMardiGras,
  setCamera(pos, target) {
    cameraFlight = null;
    camera.position.set(pos[0], pos[1], pos[2]);
    controls.target.set(target[0], target[1], target[2]);
    controls.update();
    composer.render();
  },
  step(seconds) {
    const steps = Math.max(1, Math.round(seconds / 0.05));
    for (let i = 0; i < steps; i++) tick(seconds / steps);
    composer.render();
  },
  getState: () => ({
    mood: currentMoodKey,
    boatPos: vehicles.getBoatPos().toArray(),
    camera: camera.position.toArray(),
    target: controls.target.toArray(),
  }),
};
