import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

import { createMaterials } from './materials.js';
import { createPaths } from './paths.js';
import { createWater, createTerrain } from './terrain.js';
import { createAtmosphere } from './atmosphere.js';
import { createArchitecture } from './architecture.js';
import { createProps } from './props.js';
import { createAgents } from './agents.js';
import { optimizeStatic } from './optimize.js';
import { createUI } from './ui.js';

const progress = (pct, text) => {
  const fill = document.getElementById('load-fill');
  const note = document.getElementById('load-note');
  if (fill) fill.style.width = `${pct}%`;
  if (note && text) note.textContent = text;
};

const nextFrame = () => new Promise(r => requestAnimationFrame(r));

async function init() {
  progress(10, '绘制两江与山势 · Carving the cliffs…');
  const host = document.getElementById('canvas-host');
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.3, 650);
  camera.position.set(38, 60, 72);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.target.set(0, 9, 2);
  controls.minDistance = 10;
  controls.maxDistance = 170;
  controls.minPolarAngle = 0.1;
  controls.maxPolarAngle = Math.PI * 0.485;
  controls.autoRotateSpeed = 0.42;
  controls.screenSpacePanning = true;

  const ctx = {
    scene, camera, renderer, controls,
    updatables: [], landmarks: [], swayers: [], lanternSwings: [], steamSources: [],
  };

  ctx.M = createMaterials(ctx);
  const paths = createPaths();
  createWater(ctx);
  const atmosphere = createAtmosphere(ctx);
  ctx.atmosphere = atmosphere;

  await nextFrame();
  progress(28, '垒起层层石阶 · Stacking the 8D terraces…');
  createTerrain(ctx);

  await nextFrame();
  progress(52, '点亮洪崖洞与穿楼轻轨 · Lighting Hongyadong & Liziba…');
  createArchitecture(ctx, paths);

  await nextFrame();
  progress(76, '栽下黄桷树、挂起灯笼 · Planting banyans & lanterns…');
  createProps(ctx);

  await nextFrame();
  progress(92, '唤醒山城的人与车 · Waking the streets…');
  createAgents(ctx, paths);

  await nextFrame();
  progress(96, '优化山城细节 · Batching miniature details…');
  ctx.optimizeResult = optimizeStatic(scene);

  // Post-processing bloom for neon, lanterns and river reflections
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight), 0.75, 0.62, 0.74
  );
  composer.addPass(bloomPass);
  composer.addPass(new OutputPass());
  ctx.bloomPass = bloomPass;
  ctx.composer = composer;
  atmosphere.setHour(18.8);

  const ui = createUI(ctx);
  progress(100, '山城已点亮 · Welcome to Chongqing');

  window.addEventListener('resize', () => {
    const w = window.innerWidth, h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    composer.setSize(w, h);
    bloomPass.setSize(w, h);
  });

  let last = performance.now(), elapsed = 0;
  function animate() {
    requestAnimationFrame(animate);
    const now = performance.now();
    const rawDt = (now - last) / 1000;
    const dt = Math.min(0.05, rawDt);
    last = now;
    elapsed += dt;

    ctx.waterUniforms.uTime.value = elapsed;
    atmosphere.update(dt, elapsed);
    const night = atmosphere.state.palette.night;
    for (const fn of ctx.updatables) fn(dt, elapsed, night);
    controls.update();
    ui.update(dt, Math.min(0.5, rawDt));
    composer.render();
  }
  animate();

  // Expose a small debug handle for verification
  window.__miniatureCity = { ctx, paths, atmosphere, ui, renderer, scene, camera, THREE };
}

init().catch(err => {
  console.error('Failed to build miniature city:', err);
  const note = document.getElementById('load-note');
  if (note) note.textContent = `加载失败 · ${err.message}`;
});
