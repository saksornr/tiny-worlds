import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { createMaterials, setNightGlow } from './materials.js';
import { buildCity } from './city.js';
import { createSky, createSun, createMoon, createStars, createClouds, createBirds, createFireflies, updateSky } from './sky.js';
import { updateRiver } from './river.js';
import { updateTrees, createFountainSprayUpdate } from './nature.js';
import { updateWalker, updateVehicle, updatePerson, pointOnPath } from './life.js';

const canvas = document.getElementById('scene');
const loader = document.getElementById('loader');
const loaderFill = document.getElementById('loader-fill');
const hud = document.getElementById('hud');
const panel = document.getElementById('panel');
const clockLabel = document.getElementById('clock-label');
const timeSlider = document.getElementById('time-slider');
const landmarkGrid = document.getElementById('landmark-grid');
const helpModal = document.getElementById('help-modal');
const toast = document.getElementById('toast');

function setLoad(p) {
  loaderFill.style.width = `${Math.round(p * 100)}%`;
}

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0xe8c4a0, 0.0036);

const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 280);
camera.position.set(32, 20, 34);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.target.set(0, 1.6, -2);
controls.minDistance = 6;
controls.maxDistance = 78;
controls.maxPolarAngle = Math.PI * 0.48;
controls.minPolarAngle = 0.18;

const hemi = new THREE.HemisphereLight(0xffe6c8, 0x4a5a38, 0.78);
scene.add(hemi);
const sunLight = new THREE.DirectionalLight(0xffd0a0, 2.05);
sunLight.position.set(28, 32, 16);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.camera.near = 2;
sunLight.shadow.camera.far = 120;
sunLight.shadow.camera.left = -50;
sunLight.shadow.camera.right = 50;
sunLight.shadow.camera.top = 50;
sunLight.shadow.camera.bottom = -50;
sunLight.shadow.bias = -0.00025;
scene.add(sunLight);
const fill = new THREE.DirectionalLight(0x9bb8d0, 0.25);
fill.position.set(-20, 12, -10);
scene.add(fill);
const moonLight = new THREE.DirectionalLight(0x9bb0d8, 0);
moonLight.position.set(-18, 24, -12);
scene.add(moonLight);

setLoad(0.12);
const mats = createMaterials();
setLoad(0.28);

const sky = createSky();
scene.add(sky);
const sun = createSun();
scene.add(sun);
const moon = createMoon();
scene.add(moon);
const stars = createStars();
scene.add(stars);
const clouds = createClouds(mats);
scene.add(clouds);
const birds = createBirds(mats);
scene.add(birds);
const fireflies = createFireflies();
scene.add(fireflies);
setLoad(0.42);

const city = buildCity(mats);
scene.add(city.root);
setLoad(0.78);

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.28, 0.7, 0.82);
composer.addPass(bloom);
composer.addPass(new OutputPass());
setLoad(0.92);

const LANDMARKS = [
  ['Whole city', 'overview'],
  ['River Street', 'river'],
  ['City Hall', 'hall'],
  ['The squares', 'squares'],
  ['Cathedral', 'cathedral'],
  ['Forsyth Park', 'forsyth'],
];
LANDMARKS.forEach(([label, key]) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.textContent = label;
  btn.addEventListener('click', () => flyTo(key, label));
  landmarkGrid.appendChild(btn);
});

let timeOfDay = 0.72;
let fly = null;
const clock = new THREE.Clock();
const sunDir = new THREE.Vector3();
const sunColor = new THREE.Color();

function flyTo(key, label) {
  const view = city.landmarks[key];
  controls.enableDamping = false;
  fly = {
    t: 0,
    fromPos: camera.position.clone(),
    toPos: new THREE.Vector3(...view.pos),
    fromTarget: controls.target.clone(),
    toTarget: new THREE.Vector3(...view.target),
  };
  showToast(label);
}

function showToast(text) {
  toast.textContent = text;
  toast.classList.remove('hidden');
  clearTimeout(showToast._id);
  showToast._id = setTimeout(() => toast.classList.add('hidden'), 1600);
}

function moodName(t) {
  if (t < 0.18) return 'Humid morning';
  if (t < 0.5) return 'Bright Lowcountry noon';
  if (t < 0.8) return 'Golden hour';
  return 'Lantern night';
}

timeSlider.addEventListener('input', () => {
  timeOfDay = Number(timeSlider.value);
  clockLabel.textContent = moodName(timeOfDay);
});
document.querySelectorAll('[data-time]').forEach((btn) => {
  btn.addEventListener('click', () => {
    timeOfDay = Number(btn.dataset.time);
    timeSlider.value = String(timeOfDay);
    clockLabel.textContent = moodName(timeOfDay);
  });
});
document.getElementById('btn-help').addEventListener('click', () => helpModal.classList.remove('hidden'));
document.getElementById('btn-close-help').addEventListener('click', () => helpModal.classList.add('hidden'));

function applyLighting(mood) {
  const { golden, night, day } = mood;
  setNightGlow(mats, night, golden);
  sunLight.intensity = THREE.MathUtils.lerp(2.15, 0.08, night) * (0.82 + golden * 0.28 + day * 0.18);
  sunLight.color.set(golden > 0.4 ? 0xffc080 : night > 0.5 ? 0x8899bb : 0xfff1d2);
  hemi.intensity = THREE.MathUtils.lerp(0.82, 0.28, night);
  hemi.color.set(night > 0.5 ? 0x6a7ea0 : golden > 0.4 ? 0xffd2a0 : 0xdce8f0);
  moonLight.intensity = night * 0.7;
  fill.intensity = 0.18 + day * 0.12;
  renderer.toneMappingExposure = THREE.MathUtils.lerp(1.14, 1.02, night);
  bloom.strength = 0.16 + golden * 0.18 + night * 0.46;
  scene.fog.color.set(night > 0.5 ? 0x101820 : golden > 0.4 ? 0xe4bc90 : 0xc9d6dc);
  scene.fog.density = 0.0034 + night * 0.0022;
  scene.background = scene.fog.color;

  sunLight.position.copy(sun.position);
  city.lamps.forEach((lamp, i) => {
    if (lamp.userData.light) {
      lamp.userData.light.intensity = (night * 2.4 + golden * 0.5) * (i < 14 ? 1 : 0);
    }
  });
}

function animate() {
  requestAnimationFrame(animate);
  const rawDt = clock.getDelta();
  const dt = Math.min(rawDt, 0.05);
  const t = clock.elapsedTime;

  if (fly) {
    fly.t += rawDt * 1.15;
    const k = Math.min(1, fly.t);
    const e = k * k * (3 - 2 * k);
    camera.position.lerpVectors(fly.fromPos, fly.toPos, e);
    controls.target.lerpVectors(fly.fromTarget, fly.toTarget, e);
    if (k >= 1) {
      camera.position.copy(fly.toPos);
      controls.target.copy(fly.toTarget);
      fly = null;
      controls.enableDamping = true;
    }
  }

  const mood = updateSky(sky, sun, moon, stars, clouds, birds, fireflies, t, timeOfDay);
  applyLighting(mood);

  sunDir.copy(sun.position).normalize();
  sunColor.copy(sunLight.color);
  updateRiver(city.river, t, mood.night, mood.golden, sunDir, sunColor);
  updateTrees(city.trees, t);
  createFountainSprayUpdate(city.fountain, t);

  city.walkers.forEach((w) => updateWalker(w, dt, t));
  city.idlePeople.forEach((p) => updatePerson(p, t));
  city.extras.forEach((ex) => {
    if (ex.userData.person) updatePerson(ex.userData.person, t);
    if (ex.userData.tail) ex.userData.tail.rotation.y = Math.sin(t * 3) * 0.5;
  });

  city.vehicles.forEach((v) => {
    v.dist += v.speed * dt;
    const { pos, dir } = pointOnPath(v.points, v.dist);
    v.mesh.position.copy(pos);
    v.mesh.rotation.y = Math.atan2(dir.x, dir.z) - Math.PI / 2;
    updateVehicle(v.mesh, dt, t, v.kind === 'boat' ? 0 : 10);
  });

  controls.update();
  composer.render();
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  composer.setSize(window.innerWidth, window.innerHeight);
});

setLoad(1);
requestAnimationFrame(() => {
  loader.classList.add('done');
  hud.classList.remove('hidden');
  panel.classList.remove('hidden');
});
animate();
