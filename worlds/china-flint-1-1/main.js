import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { buildWorld } from './world.js';
import { setWindowGlow } from './world.js';

const CYCLE_MS = 90000;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 600);
camera.position.set(0, 58, 66);

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 0, 0);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.minDistance = 8;
controls.maxDistance = 260;
controls.enablePan = true;

const hemi = new THREE.HemisphereLight(0x9db4d0, 0x5a7a4a, 0.9);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffffff, 1.8);
sun.castShadow = true;
scene.add(sun);

const world = buildWorld();
scene.add(world.group);
world.setNight(false);

// ---------------- lighting (golden-hour day cycle with night mode) ----------------
let elapsed = 0;
let nightMode = false;

const bgStops = [
  { el: -0.55, c: new THREE.Color(0x2b2350) },
  { el: -0.2, c: new THREE.Color(0x8a5a6b) },
  { el: 0.0, c: new THREE.Color(0xff9a5e) },
  { el: 0.6, c: new THREE.Color(0x87b5d0) },
  { el: 1.2, c: new THREE.Color(0xcfe8ff) },
];
function bgFor(el) {
  if (el <= -0.55) return new THREE.Color(0x1a1733);
  if (el >= 1.2) return new THREE.Color(0xd8ecff);
  for (let i = 0; i < bgStops.length - 1; i++) {
    const a = bgStops[i], b = bgStops[i + 1];
    if (el >= a.el && el <= b.el) {
      const t = (el - a.el) / (b.el - a.el);
      return a.c.clone().lerp(b.c, t);
    }
  }
  return new THREE.Color(0x87b5d0);
}
function lightingState() {
  if (nightMode) return { night: true, el: -1.2 };
  const p = mod(elapsed % CYCLE_MS, CYCLE_MS) / CYCLE_MS;
  let tri = p < 0.5 ? p * 2 : (1 - p) * 2;
  const el = -0.55 + 1.75 * tri;
  return { night: false, el: el };
}
function mod(a, n) { return a - Math.floor(a / n) * n; }
function applyLighting() {
  const s = lightingState();
  let bg;
  if (s.night) bg = new THREE.Color(0x060914);
  else bg = bgFor(s.el);
  scene.background = bg;
  scene.fog = null;
  if (!s.night) scene.fog = new THREE.Fog(bg, 60, 190);
  if (s.night) {
    hemi.intensity = 0.3;
    hemi.color.set(0x1a2340);
    hemi.groundColor.set(0x0d1424);
    sun.intensity = 0;
    sun.color.set(0x334466);
  } else {
    hemi.intensity = 0.7;
    hemi.color.set(0x9db4d0);
    hemi.groundColor.set(0x5a7a4a);
    const az = Math.PI * 0.35;
    const el = s.el;
    const dir = new THREE.Vector3(Math.cos(az) * Math.cos(el), Math.sin(el), Math.sin(az) * Math.cos(el));
    sun.position.copy(dir).multiplyScalar(120);
    const to = new THREE.Vector3(0, 0, 0).sub(sun.position).normalize();
    sun.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, -1), to);
    sun.intensity = el > 0 ? 1.9 : 0.55;
    sun.color.set(el > 0 ? 0xffffff : 0xffc9a0);
  }
  world.setNight(s.night);
  setWindowGlow(s.night, s.el);
}

// ---------------- UI ----------------
function updateToggleLabel() {
  document.getElementById('nightToggle').textContent = nightMode ? 'Night mode: on' : 'Day / Night cycle: on';
}
document.getElementById('nightToggle').addEventListener('click', function () {
  nightMode = !nightMode;
  updateToggleLabel();
});
document.getElementById('resetView').addEventListener('click', function () {
  camera.position.set(0, 58, 66);
  controls.target.set(0, 0, 0);
  controls.update();
});

window.addEventListener('resize', function () {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ---------------- loop ----------------
let lastTime = performance.now();
let simTime = 20;
function animate() {
  requestAnimationFrame(animate);
  const now = performance.now();
  const dt = Math.min((now - lastTime) / 1000, 0.1);
  simTime += dt;
  lastTime = now;
  elapsed = simTime * 1000;
  controls.update();
  for (const u of world.updates) { try { u(simTime, dt); } catch (e) { console.error('update error', e && e.stack || e); } }
  try { applyLighting(); } catch (e) { console.error('lighting error', e && e.stack || e); }
  try { renderer.render(scene, camera); } catch (e) { console.error('render error', e && e.stack || e); }
}
animate();

// debug handle
window.__city = { scene: scene, world: world, camera: camera, renderer: renderer };
updateToggleLabel();
