import '@fontsource/noto-serif-sc/chinese-simplified-400.css';
import '@fontsource/noto-serif-sc/latin-400.css';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { createWorld, moodFromTime, updateWorld } from './world.js';
import { createGardenAudio } from './audio.js';
import { paintSealElements } from './seal.js';

await paintSealElements();

const canvas = document.getElementById('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.22;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0xd7b48a, 0.009);

const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 180);
camera.position.set(20.5, 13.8, 22.5);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.target.set(0, 0.8, 0.4);
controls.minDistance = 4;
controls.maxDistance = 46;
controls.maxPolarAngle = Math.PI * 0.49;
controls.minPolarAngle = 0.18;

const world = createWorld(scene);
const audio = createGardenAudio();

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.32, 0.72, 0.78);
composer.addPass(bloom);
composer.addPass(new OutputPass());

const views = {
  overview: { pos: new THREE.Vector3(18.8, 12.6, 21.2), target: new THREE.Vector3(0, 1.0, 0.4) },
  pavilion: { pos: new THREE.Vector3(6.8, 4.2, 6.2), target: new THREE.Vector3(0.1, 2.05, -1.0) },
  pond: { pos: new THREE.Vector3(5.2, 4.35, 10.8), target: new THREE.Vector3(0.15, 0.05, 6.05) },
  bridge: { pos: new THREE.Vector3(3.6, 2.2, 9.4), target: new THREE.Vector3(1.6, 0.48, 6.15) },
  teahouse: { pos: new THREE.Vector3(5.2, 3.2, 5.9), target: new THREE.Vector3(6.55, 1.45, 0.5) },
  nightwalk: { pos: new THREE.Vector3(-5.2, 2.55, 4.35), target: new THREE.Vector3(-5.6, 1.35, 0.4) }
};

let camAnim = null;
function flyTo(name) {
  const view = views[name];
  if (!view) return;
  camAnim = {
    t: 0,
    fromPos: camera.position.clone(),
    fromTarget: controls.target.clone(),
    toPos: view.pos.clone(),
    toTarget: view.target.clone()
  };
}

const intro = document.getElementById('intro');
const hud = document.getElementById('hud');
const viewsEl = document.getElementById('views');
const hint = document.getElementById('hint');
const moodLabel = document.getElementById('mood-label');
const timeSlider = document.getElementById('time-slider');
const cycleBtn = document.getElementById('cycle-btn');
const soundBtn = document.getElementById('sound-btn');

let timeOfDay = 0.56;
let cycling = true;
const clock = new THREE.Clock();
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

document.getElementById('enter').addEventListener('click', async () => {
  intro.classList.add('hidden');
  hud.classList.remove('hidden');
  viewsEl.classList.remove('hidden');
  hint.classList.remove('hidden');
  await audio.start();
  soundBtn.classList.add('active');
});

timeSlider.addEventListener('input', () => {
  timeOfDay = Number(timeSlider.value) / 1000;
  cycling = false;
  cycleBtn.classList.remove('active');
});

cycleBtn.addEventListener('click', () => {
  cycling = !cycling;
  cycleBtn.classList.toggle('active', cycling);
});

soundBtn.addEventListener('click', () => {
  const on = audio.toggle();
  soundBtn.classList.toggle('active', on);
});

viewsEl.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  viewsEl.querySelectorAll('button').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
  flyTo(btn.dataset.view);
});

canvas.addEventListener('pointerdown', (e) => {
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(world.clickables, true);
  if (!hits.length) return;
  let obj = hits[0].object;
  while (obj && !obj.userData.lantern) obj = obj.parent;
  if (!obj) return;
  obj.userData.boost = obj.userData.boost ? 0 : 1.4;
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  composer.setSize(window.innerWidth, window.innerHeight);
});

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const time = clock.elapsedTime;
  if (cycling) {
    timeOfDay = (timeOfDay + dt * 0.012) % 1;
    timeSlider.value = String(Math.round(timeOfDay * 1000));
  }
  const mood = moodFromTime(timeOfDay);
  moodLabel.textContent = mood.name;
  scene.fog.color.copy(mood.horizon);
  scene.fog.density = 0.01 + mood.night * 0.008;
  bloom.strength = 0.2 + mood.night * 0.5;
  renderer.toneMappingExposure = 1.18 + mood.night * 0.12;

  if (camAnim) {
    camAnim.t += dt * 0.7;
    const k = 1 - Math.pow(1 - Math.min(camAnim.t, 1), 3);
    camera.position.lerpVectors(camAnim.fromPos, camAnim.toPos, k);
    controls.target.lerpVectors(camAnim.fromTarget, camAnim.toTarget, k);
    if (camAnim.t >= 1) camAnim = null;
  }

  updateWorld(world, time, dt, mood);
  controls.update();
  composer.render();
}

animate();
