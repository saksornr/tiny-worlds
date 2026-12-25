import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { buildWorld } from './world.js';

const canvas = document.getElementById('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 600);
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.minDistance = 8;
controls.maxDistance = 150;
controls.maxPolarAngle = Math.PI / 2.15;

const world = buildWorld(scene, camera, controls);
window.__scene = scene;
window.__world = world;
window.__camera = camera;

const INITIAL_POS = new THREE.Vector3(26, 26, 42);
const INITIAL_TARGET = new THREE.Vector3(0, 2, 0);
camera.position.copy(INITIAL_POS);
controls.target.copy(INITIAL_TARGET);

let last = performance.now();
let t = 0;
function animate() {
  requestAnimationFrame(animate);
  const now = performance.now();
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  t += dt;
  world.update(dt, t);
  controls.update();
  renderer.render(scene, camera);
}
animate();

// ---------------------------------------------------------- UI wiring
const btnMood = document.getElementById('btnMood');
const btnAuto = document.getElementById('btnAuto');
const btnCycle = document.getElementById('btnCycle');
const btnReset = document.getElementById('btnReset');
const btnHelp = document.getElementById('btnHelp');
const help = document.getElementById('help');
const MOODS = ['day', 'golden', 'night'];
let moodIdx = 0;
let autoCycle = false;

function applyMoodLabel() {
  btnMood.textContent = 'Lighting: ' + MOODS[moodIdx];
}
function cycleMood() {
  moodIdx = (moodIdx + 1) % MOODS.length;
  world.setMood(MOODS[moodIdx]);
  applyMoodLabel();
}
btnMood.addEventListener('click', cycleMood);
btnCycle.addEventListener('click', () => {
  autoCycle = !autoCycle;
  btnCycle.textContent = 'Auto-cycle: ' + (autoCycle ? 'on' : 'off');
  if (autoCycle && !window.__autoCycleTimer) {
    window.__autoCycleTimer = setInterval(cycleMood, 20000);
  }
  if (!autoCycle && window.__autoCycleTimer) {
    clearInterval(window.__autoCycleTimer);
    window.__autoCycleTimer = null;
  }
});
btnAuto.addEventListener('click', () => {
  controls.autoRotate = !controls.autoRotate;
  btnAuto.textContent = 'Auto-orbit: ' + (controls.autoRotate ? 'on' : 'off');
  btnAuto.classList.toggle('active', controls.autoRotate);
});
btnReset.addEventListener('click', () => {
  camera.position.copy(INITIAL_POS);
  controls.target.copy(INITIAL_TARGET);
  controls.update();
});
btnHelp.addEventListener('click', () => { help.style.display = 'flex'; });
applyMoodLabel();
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
});
