import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { buildCity } from './world/city.js';
import { createLiving } from './world/living.js';
import { createAtmosphere } from './world/atmosphere.js';

const canvas = document.getElementById('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.06;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.2, 400);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.maxPolarAngle = Math.PI * 0.485;
controls.minPolarAngle = 0.12;
controls.minDistance = 9;
controls.maxDistance = 105;
controls.panSpeed = 0.9;
controls.rotateSpeed = 0.7;
controls.target.set(-4, 1.5, 0);

const city = buildCity(scene);
const living = createLiving(scene, city);
const atmosphere = createAtmosphere(scene, city, renderer);

const VIEWS = {
  overview: { pos: [20, 38, 46], target: [-6, 1.2, -2] },
  square: { pos: [-5, 14, 19], target: [-6, 2.5, -5] },
  river: { pos: [38, 15, 14], target: [6, 1.5, 1] },
  street: { pos: [17, 5.5, 18.5], target: [-9, 2.6, -3] },
};

let camAnim = null;
function goToView(name) {
  const v = VIEWS[name] || VIEWS.overview;
  camAnim = {
    t: 0,
    fromPos: camera.position.clone(),
    toPos: new THREE.Vector3(...v.pos),
    fromTgt: controls.target.clone(),
    toTgt: new THREE.Vector3(...v.target),
  };
}
camera.position.set(...VIEWS.overview.pos);
controls.update();

// Landmark pins (projected from 3D world space)
const LANDMARKS = [
  { text: 'St. Louis Cathedral', pos: [-6, 16.2, -12] },
  { text: 'Jackson Square', pos: [-6, 4.4, -2] },
  { text: 'Café du Monde', pos: [7.6, 4.8, 8.8] },
  { text: 'Mississippi River', pos: [23, 1.4, -11] },
];
const pinsEl = document.getElementById('pins');
const pinNodes = LANDMARKS.map((lm) => {
  const el = document.createElement('div');
  el.className = 'pin';
  el.innerHTML = `<div class="pin-label">${lm.text}</div><div class="pin-stem"></div><div class="pin-dot"></div>`;
  pinsEl.appendChild(el);
  return { el, pos: new THREE.Vector3(...lm.pos) };
});
let showPins = true;
const proj = new THREE.Vector3();
function updatePins() {
  const w = window.innerWidth, h = window.innerHeight;
  const placed = [];
  for (const p of pinNodes) {
    if (!showPins) { p.el.style.opacity = '0'; continue; }
    proj.copy(p.pos).project(camera);
    const sx = (proj.x * 0.5 + 0.5) * w;
    const sy = (-proj.y * 0.5 + 0.5) * h;
    let visible = proj.z < 1 && proj.z > -1 && Math.abs(proj.x) < 1.05 && Math.abs(proj.y) < 1.05;
    if (visible) {
      for (const q of placed) {
        if (Math.abs(sx - q.x) < 165 && Math.abs(sy - q.y) < 36) { visible = false; break; }
      }
    }
    if (visible) placed.push({ x: sx, y: sy });
    p.el.style.opacity = visible ? '1' : '0';
    p.el.style.left = `${sx}px`;
    p.el.style.top = `${sy}px`;
  }
}

// UI wiring
let autoOrbit = false;
document.getElementById('mood-row').addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-mood]');
  if (!btn) return;
  document.querySelectorAll('#mood-row button').forEach((b) => b.classList.toggle('active', b === btn));
  atmosphere.setMood(btn.dataset.mood);
});
document.getElementById('view-row').addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-view]');
  if (!btn) return;
  document.querySelectorAll('#view-row button').forEach((b) => b.classList.toggle('active', b === btn));
  autoOrbit = false;
  document.getElementById('orbit-toggle').checked = false;
  goToView(btn.dataset.view);
});
document.getElementById('orbit-toggle').addEventListener('change', (e) => {
  autoOrbit = e.target.checked;
  if (autoOrbit) camAnim = null;
});
document.getElementById('labels-toggle').addEventListener('change', (e) => {
  showPins = e.target.checked;
});
controls.addEventListener('start', () => { camAnim = null; });

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

let lastTime = performance.now();
let elapsed = 0;
function animate() {
  requestAnimationFrame(animate);
  const now = performance.now();
  const realDt = Math.min((now - lastTime) / 1000, 0.35);
  const dt = Math.min(realDt, 0.12);
  lastTime = now;
  elapsed += dt;

  // Sway trees gently
  for (const s of city.swayList) {
    s.obj.rotation.z = Math.sin(elapsed * 1.2 + s.phase) * s.amp;
    s.obj.rotation.x = Math.cos(elapsed * 0.9 + s.phase) * s.amp * 0.7;
    if (s.moss) s.moss.rotation.z = Math.sin(elapsed * 1.6 + s.phase) * s.amp * 1.6;
  }

  const night = atmosphere.update(elapsed, realDt);
  living.update(elapsed, dt, night);

  if (camAnim) {
    camAnim.t = Math.min(1, camAnim.t + realDt * 0.85);
    const e = camAnim.t * camAnim.t * (3 - 2 * camAnim.t);
    camera.position.lerpVectors(camAnim.fromPos, camAnim.toPos, e);
    controls.target.lerpVectors(camAnim.fromTgt, camAnim.toTgt, e);
    if (camAnim.t >= 1) camAnim = null;
  } else if (autoOrbit) {
    const offset = camera.position.clone().sub(controls.target);
    const a = realDt * 0.11;
    const x = offset.x * Math.cos(a) - offset.z * Math.sin(a);
    const z = offset.x * Math.sin(a) + offset.z * Math.cos(a);
    offset.x = x; offset.z = z;
    camera.position.copy(controls.target).add(offset);
  }

  controls.update();
  updatePins();
  renderer.render(scene, camera);
}

// Kick off after first frame so loading overlay fades smoothly
animate();
requestAnimationFrame(() => {
  setTimeout(() => document.getElementById('loading').classList.add('done'), 280);
});

// Expose for debugging
window.__CITY__ = { scene, camera, renderer, controls, city, living, atmosphere, goToView };
