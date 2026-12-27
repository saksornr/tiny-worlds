import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { CSS2DRenderer } from 'three/addons/renderers/CSS2DRenderer.js';
import { buildWorld, applyTimeOfDay, updateWorld } from './world.js';

const canvas = document.getElementById('scene');
const labelHost = document.getElementById('labels');

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  powerPreference: 'high-performance'
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const labelRenderer = new CSS2DRenderer();
labelRenderer.setSize(window.innerWidth, window.innerHeight);
labelRenderer.domElement.style.position = 'absolute';
labelRenderer.domElement.style.inset = '0';
labelRenderer.domElement.style.pointerEvents = 'none';
labelHost.appendChild(labelRenderer.domElement);

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xf3b36a, 30, 95);
scene.background = new THREE.Color(0xf3b36a);

const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 400);
camera.position.set(26, 18, 34);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.minDistance = 6;
controls.maxDistance = 92;
controls.minPolarAngle = 0.18;
controls.maxPolarAngle = 1.38;
controls.target.set(0, 1.4, 2);
controls.autoRotate = true;
controls.autoRotateSpeed = 0.35;

const composer = new EffectComposer(renderer);
const renderPass = new RenderPass(scene, camera);
const bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.28, 0.55, 0.85);
const output = new OutputPass();
composer.addPass(renderPass);
composer.addPass(bloom);
composer.addPass(output);

const world = buildWorld(scene);

let tod = 0.74;
let labelsOn = true;
let tour = null;
document.getElementById('tod-name').textContent = applyTimeOfDay(world, scene, tod, bloom);

const slider = document.getElementById('tod');
slider.addEventListener('input', () => {
  tod = Number(slider.value) / 1000;
  document.getElementById('tod-name').textContent = applyTimeOfDay(world, scene, tod, bloom);
});

document.getElementById('auto-rotate').addEventListener('click', (e) => {
  controls.autoRotate = !controls.autoRotate;
  e.currentTarget.classList.toggle('on', controls.autoRotate);
});

document.getElementById('labels-toggle').addEventListener('click', (e) => {
  labelsOn = !labelsOn;
  e.currentTarget.classList.toggle('on', labelsOn);
  labelRenderer.domElement.style.display = labelsOn ? 'block' : 'none';
});

document.getElementById('parade').addEventListener('click', (e) => {
  world.paradeBoost = world.paradeBoost > 1.2 ? 1 : 2.4;
  e.currentTarget.classList.toggle('on', world.paradeBoost > 1.2);
});

function goTo(name) {
  const f = world.focuses[name];
  if (!f) return;
  tour = {
    t: 0,
    fromPos: camera.position.clone(),
    fromTarget: controls.target.clone(),
    toPos: f.pos.clone(),
    toTarget: f.target.clone()
  };
  controls.autoRotate = false;
  document.getElementById('auto-rotate').classList.remove('on');
}

document.querySelectorAll('.legend button').forEach((btn) => {
  btn.addEventListener('click', () => goTo(btn.dataset.focus));
});

window.addEventListener('keydown', (e) => {
  const map = { 1: 'cathedral', 2: 'square', 3: 'cafe', 4: 'jazz', 5: 'river', 6: 'streetcar', 0: 'overview' };
  if (map[e.key]) goTo(map[e.key]);
  if (e.key === 'h' || e.key === 'H') {
    document.getElementById('plaque').style.display =
      document.getElementById('plaque').style.display === 'none' ? '' : 'none';
  }
  if (e.key === '[' ) slider.value = String(Math.max(0, Number(slider.value) - 40));
  if (e.key === ']' ) slider.value = String(Math.min(1000, Number(slider.value) + 40));
  if (e.key === '[' || e.key === ']') {
    slider.dispatchEvent(new Event('input'));
  }
});

let idle = 0;
const mark = () => {
  idle = 0;
};
renderer.domElement.addEventListener('pointerdown', mark);
renderer.domElement.addEventListener('wheel', mark, { passive: true });

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  composer.setSize(window.innerWidth, window.innerHeight);
  bloom.setSize(window.innerWidth, window.innerHeight);
  labelRenderer.setSize(window.innerWidth, window.innerHeight);
});

const clock = new THREE.Clock();

function ease(t) {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}

function frame() {
  const dt = Math.min(clock.getDelta(), 0.05);
  const t = clock.elapsedTime;
  idle += dt;

  if (tour) {
    tour.t += dt * 0.55;
    const k = ease(Math.min(1, tour.t));
    camera.position.lerpVectors(tour.fromPos, tour.toPos, k);
    controls.target.lerpVectors(tour.fromTarget, tour.toTarget, k);
    if (tour.t >= 1) tour = null;
  }

  if (idle > 8 && !tour) controls.autoRotate = document.getElementById('auto-rotate').classList.contains('on');

  updateWorld(world, t, dt);
  controls.update();
  composer.render();
  if (labelsOn) labelRenderer.render(scene, camera);
  requestAnimationFrame(frame);
}

document.getElementById('loader')?.classList.add('hide');
setTimeout(() => document.getElementById('loader')?.remove(), 900);
requestAnimationFrame(frame);
