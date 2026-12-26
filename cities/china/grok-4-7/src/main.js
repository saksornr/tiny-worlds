import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { LANDMARKS } from './geo.js';
import { createSharedUniforms, buildWorld } from './world.js';
import { spawnLife, updateLife } from './life.js';

const canvas = document.getElementById('scene');
const loader = document.getElementById('loader');
const loaderBar = document.getElementById('loader-bar');
const toast = document.getElementById('toast');
const clockEl = document.getElementById('clock');

const MOODS = {
  golden: {
    night: 0.28,
    fog: 0.0062,
    fogColor: 0xd4b48e,
    exposure: 1.12,
    sun: [0.55, 0.38, 0.28],
    sunColor: 0xffc48a,
    sunIntensity: 2.25,
    hemiSky: 0xf0d2b0,
    hemiGround: 0x4a3a2c,
    hemiInt: 1.05,
    skyTop: 0x6f8fb8,
    skyHorizon: 0xf0c39a,
    skyBottom: 0x8a6a52,
    waterDeep: 0x1c5160,
    waterShallow: 0x3f8d88,
  },
  day: {
    night: 0.05,
    fog: 0.0066,
    fogColor: 0xc5d2dc,
    exposure: 1.12,
    sun: [0.35, 0.82, 0.2],
    sunColor: 0xfff1d6,
    sunIntensity: 2.4,
    hemiSky: 0xd7e6f2,
    hemiGround: 0x6a6258,
    hemiInt: 1.0,
    skyTop: 0x6aa0d8,
    skyHorizon: 0xd7e6f0,
    skyBottom: 0x9aafb8,
    waterDeep: 0x1d4a58,
    waterShallow: 0x3f7f86,
  },
  night: {
    night: 1,
    fog: 0.011,
    fogColor: 0x1a1824,
    exposure: 1.22,
    sun: [-0.2, 0.42, -0.35],
    sunColor: 0x9aafd0,
    sunIntensity: 0.85,
    hemiSky: 0x3a4a66,
    hemiGround: 0x2a221c,
    hemiInt: 0.82,
    skyTop: 0x070b16,
    skyHorizon: 0x241e38,
    skyBottom: 0x121018,
    waterDeep: 0x0a1c28,
    waterShallow: 0x1a3c48,
  },
  fog: {
    night: 0.18,
    fog: 0.0115,
    fogColor: 0xb9b4ac,
    exposure: 1.08,
    sun: [0.2, 0.5, 0.3],
    sunColor: 0xe8e0d4,
    sunIntensity: 1.1,
    hemiSky: 0xcfd3d6,
    hemiGround: 0x6a6660,
    hemiInt: 0.9,
    skyTop: 0x9aa3aa,
    skyHorizon: 0xc5c2bc,
    skyBottom: 0x8d8a84,
    waterDeep: 0x2a4448,
    waterShallow: 0x4a6a6c,
  },
};

function setProgress(p) {
  loaderBar.style.width = `${Math.round(p * 100)}%`;
}

function showToast(text) {
  toast.hidden = false;
  toast.textContent = text;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => {
    toast.hidden = true;
  }, 1600);
}

async function boot() {
  setProgress(0.08);
  try {
    await document.fonts.load('700 48px "Noto Serif SC"');
    await document.fonts.load('400 16px "Noto Serif SC"');
  } catch (err) {
    console.warn('Font load fallback', err);
  }
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0xc9b39a, 0.012);

  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 260);
  camera.position.set(41.8, 31.4, 30.6);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.target.set(0, 2.6, 0);
  controls.maxPolarAngle = Math.PI * 0.49;
  controls.minDistance = 2.6;
  controls.maxDistance = 92;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.35;

  const hemi = new THREE.HemisphereLight(0xf0d2b0, 0x4a3a2c, 0.85);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffc48a, 2.1);
  sun.position.set(18, 16, 10);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 2;
  sun.shadow.camera.far = 70;
  sun.shadow.camera.left = -28;
  sun.shadow.camera.right = 28;
  sun.shadow.camera.top = 28;
  sun.shadow.camera.bottom = -28;
  sun.shadow.bias = -0.0008;
  scene.add(sun);
  const fill = new THREE.DirectionalLight(0x88aacc, 0.72);
  fill.position.set(-12, 8, -10);
  const southFill = new THREE.DirectionalLight(0xffe0b8, 0.68);
  southFill.position.set(6, 10, -16);
  scene.add(fill);
  scene.add(southFill);
  const lanternLight = new THREE.PointLight(0xff7a3a, 0, 18, 2);
  lanternLight.position.set(4.6, 6.2, 5.5);
  scene.add(lanternLight);
  const plazaLight = new THREE.PointLight(0xffd2a0, 0, 16, 2);
  plazaLight.position.set(-2.1, 6.2, 0.3);
  scene.add(plazaLight);
  const rafflesLight = new THREE.PointLight(0x8fd4ea, 0, 16, 2);
  rafflesLight.position.set(11.05, 18.4, 0.1);
  scene.add(rafflesLight);
  const riverLight = new THREE.PointLight(0xffc48a, 0.55, 14, 2);
  riverLight.position.set(3.6, 5.4, -5.2);
  scene.add(riverLight);

  setProgress(0.2);
  const shared = createSharedUniforms();
  const extras = buildWorld(scene, shared);
  setProgress(0.7);
  const actors = spawnLife(scene, extras);
  setProgress(0.9);

  let moodName = 'golden';
  const fly = { active: false, t: 0, fromPos: new THREE.Vector3(), toPos: new THREE.Vector3(), fromTarget: new THREE.Vector3(), toTarget: new THREE.Vector3() };

  function applyMood(name) {
    moodName = name;
    const m = MOODS[name];
    shared.uNight.value = m.night;
    shared.uFogDensity.value = m.fog;
    shared.uFogColor.value.set(m.fogColor);
    shared.uSunDir.value.set(...m.sun).normalize();
    shared.uSunColor.value.set(m.sunColor);
    scene.fog.color.set(m.fogColor);
    scene.fog.density = m.fog;
    renderer.toneMappingExposure = m.exposure;
    sun.color.set(m.sunColor);
    sun.intensity = m.sunIntensity;
    sun.position.set(m.sun[0] * 28, m.sun[1] * 28, m.sun[2] * 28);
    hemi.color.set(m.hemiSky);
    hemi.groundColor.set(m.hemiGround);
    hemi.intensity = m.hemiInt;
    lanternLight.intensity = name === 'night' ? 4.0 : name === 'golden' ? 1.35 : 0.25;
    plazaLight.intensity = name === 'night' ? 2.1 : name === 'golden' ? 0.55 : 0.12;
    rafflesLight.intensity = name === 'night' ? 2.0 : 0.35;
    riverLight.intensity = name === 'night' ? 1.8 : name === 'golden' ? 0.85 : 0.28;
    extras.sky.material.uniforms.uTop.value.set(m.skyTop);
    extras.sky.material.uniforms.uHorizon.value.set(m.skyHorizon);
    extras.sky.material.uniforms.uBottom.value.set(m.skyBottom);
    extras.water.material.uniforms.uDeep.value.set(m.waterDeep);
    extras.water.material.uniforms.uShallow.value.set(m.waterShallow);
    extras.mist.material.opacity = name === 'fog' ? 0.5 : name === 'night' ? 0.16 : 0.26;
    document.body.dataset.mood = name;
    document.querySelectorAll('#moods button').forEach((b) => b.classList.toggle('active', b.dataset.mood === name));
  }

  function flyTo(key) {
    const lm = LANDMARKS[key] || LANDMARKS.overview;
    fly.active = true;
    fly.t = 0;
    fly.fromPos.copy(camera.position);
    fly.toPos.set(...lm.pos);
    fly.fromTarget.copy(controls.target);
    fly.toTarget.set(...lm.target);
    controls.autoRotate = false;
    document.querySelectorAll('#landmarks button').forEach((b) => b.classList.toggle('active', b.dataset.landmark === key));
    showToast(key === 'overview' ? '重庆 · 山城全景' : document.querySelector(`[data-landmark="${key}"]`).textContent);
  }

  document.querySelectorAll('#moods button').forEach((btn) => {
    btn.addEventListener('click', () => applyMood(btn.dataset.mood));
  });
  document.querySelectorAll('#landmarks button').forEach((btn) => {
    btn.addEventListener('click', () => flyTo(btn.dataset.landmark));
  });
  canvas.addEventListener('pointerdown', () => {
    controls.autoRotate = false;
  });

  const params = new URLSearchParams(location.search);
  applyMood(params.get('mood') || 'golden');
  if (params.get('view') && LANDMARKS[params.get('view')]) {
    const lm = LANDMARKS[params.get('view')];
    camera.position.set(...lm.pos);
    controls.target.set(...lm.target);
    controls.autoRotate = false;
  }
  if (params.get('still') === '1') controls.autoRotate = false;
  setProgress(1);

  const timer = new THREE.Clock();
  function animate() {
    const dt = Math.min(timer.getDelta(), 0.05);
    const t = timer.elapsedTime;
    shared.uTime.value = t;

    if (fly.active) {
      fly.t = Math.min(1, fly.t + dt * 0.7);
      const k = fly.t * fly.t * (3 - 2 * fly.t);
      camera.position.lerpVectors(fly.fromPos, fly.toPos, k);
      controls.target.lerpVectors(fly.fromTarget, fly.toTarget, k);
      if (fly.t >= 1) fly.active = false;
    }

    updateLife(actors, extras, t, dt);
    controls.update();
    renderer.render(scene, camera);

    const hours = ['晨雾', '日间', '金色黄昏', '华灯初上', '夜山城'];
    clockEl.textContent = `${hours[Math.floor((t / 12) % hours.length)]} · ${moodName === 'night' ? '夜' : '山城'}`;
    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  requestAnimationFrame(() => {
    loader.classList.add('done');
    setTimeout(() => {
      loader.style.display = 'none';
    }, 800);
  });

  animate();
}

boot().catch((err) => {
  console.error(err);
  loader.querySelector('p:last-of-type').textContent = `无法启动场景：${err.message}`;
});
