/* =========================================================================
   THE MINIATURE CHINESE WORLD — entry point
   The Miniature Chinese World · 南北阁
   Build the diorama, run the animation loop, wire UI, and deliver a living world.
   ========================================================================= */

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/RenderPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

import { createWorld } from './world.js';

/* -------------------------------------------------------------------------
   Shared helpers
   ------------------------------------------------------------------------- */

const sceneRef = { scene: null };

function bindUI(world) {
  /* ---- Mood / day <-> night ---- */
  const moodButtons = document.querySelectorAll('[data-mood]');
  moodButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mood = btn.dataset.mood;
      world.setMood(mood === 'night' ? 1 : 0);
      moodButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
    });
  });

  /* ---- Atmosphere / breeze toggle ---- */
  const breezeBtn = document.getElementById('breezeToggle');
  if (breezeBtn) {
    breezeBtn.addEventListener('click', () => {
      const next = breezeBtn.getAttribute('aria-pressed') !== 'true';
      world.setBreeze(next);
      breezeBtn.setAttribute('aria-pressed', String(next));
    });
  }

  /* ---- Info card (landmark story panel) ---- */
  const infoCard = document.getElementById('infoCard');
  const infoClose = document.getElementById('infoClose');
  const infoEyebrow = document.getElementById('infoEyebrow');
  const infoTitle = document.getElementById('infoTitle');
  const infoText = document.getElementById('infoText');

  const showLandmark = (index) => {
    if (!world.getLandmarks().length) return;
    const entry = world.getLandmarks()[index];
    if (!entry) return;
    infoEyebrow.textContent = 'Landmark · 亭阁';
    infoTitle.textContent = entry.title;
    infoText.textContent = entry.text;
    infoCard.classList.add('open');
  };

  infoClose && infoClose.addEventListener('click', () => {
    infoCard.classList.remove('open');
  });

  /* ---- Click-to-inspect landmarks ---- */
  world.pick(camera, { clientX: 0, clientY: 0 }).then((landmark) => {
    if (landmark) showLandmark(landmark.index);
  });
}

/* -------------------------------------------------------------------------
   Boot
   ------------------------------------------------------------------------- */

const container = document.getElementById('scene');
const fallback = document.getElementById('fallback');

let renderer;
try {
  renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance',
    alpha: false
  });
} catch (err) {
  console.warn('[Miniature World] WebGL unavailable:', err);
  if (fallback) fallback.hidden = false;
  throw err;
}

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
container.appendChild(renderer.domElement);

/* ---- Camera ---- */
const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 400);
camera.position.set(26, 20, 30);

/* ---- Create world ---- */
sceneRef.scene = container;
let world = null;
try {
  world = createWorld(sceneRef.scene, camera, renderer);
} catch (err) {
  console.error('[Miniature World] Failed to build world:', err);
  if (fallback) fallback.hidden = false;
  throw err;
}

/* ---- Wire UI ---- */
bindUI(world);

/* ---- Resize handling ---- */
function onResize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
}
window.addEventListener('resize', onResize);

/* -------------------------------------------------------------------------
   PROGRESSING ANIMATION LOOP
   ------------------------------------------------------------------------- */
let lastTime = performance.now();
let elapsedGlobal = 0;

function animate(now) {
  requestAnimationFrame(animate);

  const rawDt = Math.min((now - lastTime) / 1000, 0.05); // clamp to avoid jumps
  lastTime = now;
  elapsedGlobal += rawDt;

  if (world) {
    world.update(rawDt, world.state);
  }

  // Post-process composer runs after the scene render pass
  if (world.composer) {
    world.composer.render();
  }
}

// Kick off
animate(performance.now());

/* -------------------------------------------------------------------------
   Expose a tiny API for tinkering / debugging & future enhancements
   ------------------------------------------------------------------------- */
window.__miniatureWorld = {
  world,
  camera,
  renderer,
  setMood: (mood) => world.setMood(mood === 'night' ? 1 : 0),
  setBreeze: (enabled) => world.setBreeze(enabled),
  triggerLandmark: (index) => world.triggerLandmark(index),
  getLandmarks: () => world.getLandmarks(),
  resetCamera() {
    world.controls.autoRotate = false;
    world.controls.target.set(0, 2.0, 0);
    world.controls.reset();
  }
};

// Hide loading overlay once the first frame has painted
requestAnimationFrame(() => {
  const loader = document.getElementById('loading');
  if (loader) {
    loader.style.opacity = '0';
    setTimeout(() => {
      loader.style.display = 'none';
    }, 600);
  }
});

// Graceful error fallback
window.addEventListener('error', (e) => {
  console.error('[Miniature World] Runtime error:', e.message);
  if (fallback) fallback.hidden = false;
});
