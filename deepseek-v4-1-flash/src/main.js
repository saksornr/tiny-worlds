/* ================================================================== */
/*  南北阁 · 一匣山河 — main experience orchestrator                    */
/* ================================================================== */

import '@fontsource/ma-shan-zheng/index.css';
import '@fontsource/zcool-xiaowei/index.css';
import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import '@fontsource/cormorant-garamond/500-italic.css';
import '@fontsource/cormorant-garamond/600-italic.css';
import '@fontsource/outfit/400.css';
import '@fontsource/outfit/500.css';
import '@fontsource/outfit/600.css';
import './style.css';

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

import { clamp, easeInOutCubic } from './utils.js';
import { SPOTS, PLACES, WATER_LEVEL, waterSDF, terrainHeight } from './layout.js';
import { Atmosphere, TIME_PRESETS, createSky, createCloudSea, createLights } from './sky.js';
import { createWater, createWaterfall } from './water.js';
import { createTerrain, createIslandBody, createPathsAndDetails } from './terrain.js';
import { createArchMaterials, addLantern, updateArchGlow } from './arch-core.js';
import {
  createPagoda, createGardenPavilion, createHall, createPaifang, createMoonGate,
  createCourtyard, createRedBridge, createSlabBridge,
} from './architecture.js';
import { createNature } from './nature.js';
import { createLife, HALL_YAW } from './life.js';
import { AudioEngine } from './audio.js';

const V3 = THREE.Vector3;
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* ================================================================== */
/*  Small helpers                                                      */
/* ================================================================== */

function showToast(text, ms = 2600) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = text;
  el.classList.add('is-show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.classList.remove('is-show'), ms);
}

async function loadFonts() {
  const cn = '南北阁一匣山河游园指南朝霞晴昼暮金月夜云游声景归位听泉亭墨香斋听澜轩栖云阁锦鲤池方寸之间自有山水人间';
  const waits = [];
  const tryLoad = (spec, text) => {
    try {
      if (document.fonts && document.fonts.load) waits.push(document.fonts.load(spec, text).catch(() => {}));
    } catch (e) { /* ignore */ }
  };
  tryLoad('400 48px "Ma Shan Zheng"', cn);
  tryLoad('400 22px "ZCOOL XiaoWei"', cn);
  tryLoad('500 22px "Cormorant Garamond"', 'The Miniature Chinese World');
  tryLoad('italic 500 22px "Cormorant Garamond"', 'Golden Hour');
  tryLoad('500 16px "Outfit"', 'THE MINIATURE CHINESE WORLD');
  tryLoad('600 22px "Cormorant Garamond"', '01 08');
  await Promise.race([
    Promise.all(waits).then(() => document.fonts.ready).catch(() => {}),
    new Promise((r) => setTimeout(r, 4200)),
  ]);
}

/* ================================================================== */
/*  Tilt-shift + vignette post-process shader                          */
/* ================================================================== */

const TiltShiftShader = {
  name: 'TiltShiftGrade',
  uniforms: {
    tDiffuse: { value: null },
    uResolution: { value: new THREE.Vector2(1920, 1080) },
    uStrength: { value: 1.0 },
    uVignette: { value: 0.82 },
  },
  vertexShader: /* glsl */`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */`
    precision highp float;
    uniform sampler2D tDiffuse;
    uniform vec2 uResolution;
    uniform float uStrength;
    uniform float uVignette;
    varying vec2 vUv;

    void main() {
      vec2 uv = vUv;
      vec2 texel = 1.0 / uResolution;

      // miniature "tilt-shift": blur grows toward the top and bottom of frame
      float dy = abs(uv.y - 0.52);
      float band = smoothstep(0.17, 0.56, dy);
      float radius = band * 3.6 * uStrength;
      vec3 col = texture2D(tDiffuse, uv).rgb;
      if (radius > 0.05) {
        vec2 r = texel * radius;
        vec3 acc = col * 0.2;
        acc += texture2D(tDiffuse, uv + vec2( 0.30,  0.15) * r).rgb * 0.1;
        acc += texture2D(tDiffuse, uv + vec2(-0.30,  0.15) * r).rgb * 0.1;
        acc += texture2D(tDiffuse, uv + vec2( 0.30, -0.15) * r).rgb * 0.1;
        acc += texture2D(tDiffuse, uv + vec2(-0.30, -0.15) * r).rgb * 0.1;
        acc += texture2D(tDiffuse, uv + vec2( 0.80,  0.42) * r).rgb * 0.1;
        acc += texture2D(tDiffuse, uv + vec2(-0.80,  0.42) * r).rgb * 0.1;
        acc += texture2D(tDiffuse, uv + vec2( 0.80, -0.42) * r).rgb * 0.1;
        acc += texture2D(tDiffuse, uv + vec2(-0.80, -0.42) * r).rgb * 0.1;
        col = acc;
      }

      // soft lens vignette
      vec2 q = (uv - 0.5) * vec2(0.96, 1.0);
      float vig = smoothstep(0.82, 0.28, length(q));
      col *= mix(1.0, 0.58, vig * uVignette);

      // gentle warm highlights / cool shadows
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(col * vec3(0.97, 0.985, 1.03), col * vec3(1.045, 1.01, 0.955), smoothstep(0.18, 0.9, l));

      gl_FragColor = vec4(max(col, 0.0), 1.0);
    }
  `,
};

/* ================================================================== */
/*  Landmark guide data                                                */
/* ================================================================== */

const LANDMARKS = [
  {
    id: 'pagoda', num: '01', zh: '栖云阁', en: 'Qiyun Pagoda', desc: '五层八角，飞檐挑云，是全园最高处',
    pos: [11.6, 12.4, 19.2], target: [-1.7, 8.1, -7.4], anchor: [SPOTS.pagoda.x, SPOTS.pagoda.h + 8.15, SPOTS.pagoda.z],
  },
  {
    id: 'pond', num: '02', zh: '锦鲤池', en: 'Koi Pond', desc: '朱栏映水，投一撮鱼食，锦鳞便聚来',
    pos: [8.8, 11.4, 17.0], target: [-4.6, 0.7, 5.0], anchor: [-5.9, WATER_LEVEL + 0.62, 5.2],
  },
  {
    id: 'garden', num: '03', zh: '听泉亭', en: 'Listening Spring Pavilion', desc: '六角亭下，花树、茶烟与一局闲棋',
    pos: [15.2, 7.8, 21.4], target: [7.0, 1.95, 8.4], anchor: [PLACES.garden.x, PLACES.garden.y + 3.55, PLACES.garden.z],
  },
  {
    id: 'courtyard', num: '04', zh: '墨香斋', en: 'Ink Fragrance Study', desc: '粉墙月洞门内，书生正伏案临帖',
    pos: [18.6, 9.2, 8.2], target: [8.8, 3.6, -2.3], anchor: [PLACES.courtyard.x, PLACES.courtyard.y + 3.15, PLACES.courtyard.z - 0.9],
  },
  {
    id: 'hall', num: '05', zh: '听澜轩', en: 'Tide-Listening Hall', desc: '临水敞轩，画师在廊下铺纸点染',
    pos: [-0.2, 8.4, 0.2], target: [-10.0, 2.5, 10.2], anchor: [PLACES.hall.x + 0.9, PLACES.hall.y + 3.3, PLACES.hall.z - 0.5],
  },
  {
    id: 'paifang', num: '06', zh: '南北阁牌坊', en: 'Nanbeige Paifang', desc: '一匣山河的门面，四柱三间迎客',
    pos: [7.6, 5.7, 25.2], target: [1.4, 2.95, 15.4], anchor: [PLACES.paifang.x, PLACES.paifang.y + 3.55, PLACES.paifang.z],
  },
  {
    id: 'bridge', num: '07', zh: '朱栏虹桥', en: 'Cinnabar Arch Bridge', desc: '一拱跃碧水，行人提灯而过',
    pos: [15.2, 6.6, 11.2], target: [5.3, 2.05, 4.3], anchor: [5.3, 2.85, 3.15],
  },
  {
    id: 'waterfall', num: '08', zh: '云外飞瀑', en: 'Cloudfall', desc: '水自岛缘倾落，跌入茫茫云海',
    pos: [27.0, 8.8, 23.4], target: [12.1, -1.3, 11.7], anchor: [12.9, WATER_LEVEL + 0.15, 12.25],
  },
];

const HOME_VIEW = { id: 'home', zh: '归位', pos: [26.5, 19.0, 31.5], target: [1.5, 1.5, 0] };

/* ================================================================== */
/*  Boot                                                               */
/* ================================================================== */

async function boot() {
  const canvas = $('#scene');
  const app = $('#app');
  const fontPromise = loadFonts();

  /* ---------------------------- Renderer ---------------------------- */
  const renderer = new THREE.WebGLRenderer({
    canvas, antialias: true, alpha: false, powerPreference: 'high-performance', stencil: false,
  });
  const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  const dprCap = () => Math.min(window.devicePixelRatio || 1, window.innerWidth < 900 ? 1.55 : 1.75);
  renderer.setPixelRatio(dprCap());
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = true;
  renderer.info.autoReset = false; // reset once per frame so stats cover every pass

  /* ---------------------------- Scene ------------------------------- */
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#0a0b12');
  scene.fog = new THREE.FogExp2('#e8a27e', 0.0046);

  const camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, 0.3, 760);
  camera.position.set(...HOME_VIEW.pos);

  const controls = new OrbitControls(camera, canvas);
  controls.target.set(...HOME_VIEW.target);
  controls.enableDamping = true;
  controls.dampingFactor = 0.065;
  controls.rotateSpeed = 0.62;
  controls.zoomSpeed = 0.82;
  controls.panSpeed = 0.72;
  controls.screenSpacePanning = false;
  controls.minDistance = 7.5;
  controls.maxDistance = 58;
  controls.minPolarAngle = 0.16;
  controls.maxPolarAngle = 1.53;
  controls.autoRotate = false;
  controls.autoRotateSpeed = 0.34;
  controls.mouseButtons = { LEFT: THREE.MOUSE.ROTATE, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.PAN };
  controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };
  controls.update();

  /* -------------------------- Atmosphere ---------------------------- */
  const atmo = new Atmosphere(scene, renderer);
  let state = atmo.evaluate(atmo.value);

  /* --------------------------- World build -------------------------- */
  const ctx = {
    mats: createArchMaterials(),
    windUniform: { value: 0 },
    swingers: [],
    plaqueMats: [],
    addLantern: null,
  };
  ctx.addLantern = (parent, opts) => addLantern(ctx, parent, opts);

  const sky = createSky(scene);
  const cloudSea = createCloudSea(scene);
  const lights = createLights(scene);
  const water = createWater(scene);
  const waterfall = createWaterfall(scene);
  createTerrain(scene);
  createIslandBody(scene);
  createPathsAndDetails(scene, ctx.windUniform);

  // 栖云阁
  const pagoda = createPagoda(ctx);
  pagoda.position.set(SPOTS.pagoda.x, SPOTS.pagoda.h - 0.02, SPOTS.pagoda.z);
  scene.add(pagoda);
  LANDMARKS[0].anchor[1] = SPOTS.pagoda.h + (pagoda.userData.height || 7.9) - 0.35;

  // 听泉亭
  const pavilion = createGardenPavilion(ctx);
  pavilion.position.set(PLACES.garden.x, PLACES.garden.y - 0.02, PLACES.garden.z);
  scene.add(pavilion);

  // 月洞门
  const moonGate = createMoonGate(ctx);
  moonGate.position.set(PLACES.moonGate.x, PLACES.moonGate.y - 0.02, PLACES.moonGate.z);
  moonGate.rotation.y = -Math.PI / 2;
  scene.add(moonGate);

  // 墨香斋
  const courtyard = createCourtyard(ctx);
  courtyard.position.set(PLACES.courtyard.x, PLACES.courtyard.y, PLACES.courtyard.z);
  scene.add(courtyard);

  // 听澜轩
  const hall = createHall(ctx, {
    width: 3.4, depth: 2.4, bodyH: 2.0, roofRise: 1.05, roofMat: ctx.mats.roofSlate,
    plaqueText: '听澜轩', plaqueOpts: { bg: '#12202c', bg2: '#25445a', fg: '#f7d88d' },
    name: 'tinglan-hall', columnMat: ctx.mats.cinnabar,
  });
  hall.position.set(PLACES.hall.x, PLACES.hall.y - 0.02, PLACES.hall.z);
  hall.rotation.y = HALL_YAW;
  scene.add(hall);

  // 南北阁牌坊
  const paifang = createPaifang(ctx);
  paifang.position.set(PLACES.paifang.x, PLACES.paifang.y - 0.03, PLACES.paifang.z);
  scene.add(paifang);

  // bridges sit in world coordinates already
  scene.add(createRedBridge(ctx));
  scene.add(createSlabBridge(ctx));

  const nature = createNature(scene, ctx);
  const life = createLife(scene, ctx, nature);

  const audio = new AudioEngine();

  /* -------------------------- Post-process -------------------------- */
  const size = new THREE.Vector2(window.innerWidth, window.innerHeight);
  const pr = renderer.getPixelRatio();
  const rt = new THREE.WebGLRenderTarget(Math.floor(size.x * pr), Math.floor(size.y * pr), {
    type: THREE.HalfFloatType, samples: 4, depthBuffer: true,
  });
  rt.texture.colorSpace = THREE.NoColorSpace;
  const composer = new EffectComposer(renderer, rt);
  composer.setPixelRatio(pr);
  composer.setSize(size.x, size.y);
  const renderPass = new RenderPass(scene, camera);
  const bloomPass = new UnrealBloomPass(new THREE.Vector2(size.x * pr, size.y * pr), 0.62, 0.58, 0.82);
  const tiltPass = new ShaderPass(TiltShiftShader);
  tiltPass.uniforms.uResolution.value.set(size.x * pr, size.y * pr);
  tiltPass.uniforms.uStrength.value = 1.0;
  tiltPass.uniforms.uVignette.value = 0.82;
  const outputPass = new OutputPass();
  composer.addPass(renderPass);
  composer.addPass(bloomPass);
  composer.addPass(tiltPass);
  composer.addPass(outputPass);

  /* ----------------------------- UI build ---------------------------- */
  const placeList = $('#placeList');
  const hotspots = $('#hotspots');
  const viewsById = new Map();
  LANDMARKS.forEach((lm) => {
    viewsById.set(lm.id, lm);
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'place-row';
    btn.dataset.place = lm.id;
    btn.setAttribute('aria-label', `前往${lm.zh} ${lm.en}`);
    btn.innerHTML =
      `<span class="place-idx">${lm.num}</span>` +
      `<span class="place-main">` +
        `<span class="place-name">${lm.zh}<span class="place-en">${lm.en}</span></span>` +
        `<span class="place-desc">${lm.desc}</span>` +
      `</span>` +
      `<span class="place-arrow" aria-hidden="true">→</span>`;
    li.appendChild(btn);
    placeList.appendChild(li);

    const hs = document.createElement('button');
    hs.type = 'button';
    hs.className = 'hotspot';
    hs.dataset.place = lm.id;
    hs.setAttribute('aria-label', `${lm.zh} ${lm.en}`);
    hs.innerHTML = `<span class="hs-label"><span class="hs-num">${lm.num}</span>${lm.zh}</span><span class="hs-dot"></span>`;
    hotspots.appendChild(hs);
    lm.hotspotEl = hs;
  });

  /* ----------------------------- Flight ------------------------------ */
  let flying = false;
  let flight = null;
  let activePlace = null;
  const _fromPos = new V3(), _toPos = new V3(), _fromTarget = new V3(), _toTarget = new V3();

  function setActivePlace(id) {
    activePlace = id || null;
    $$('[data-place]', app).forEach((el) => {
      el.classList.toggle('is-active', !!activePlace && el.dataset.place === activePlace);
    });
  }

  function flyTo(view, { duration } = {}) {
    if (!view || !view.pos || !view.target) return;
    _fromPos.copy(camera.position);
    _toPos.set(view.pos[0], view.pos[1], view.pos[2]);
    _fromTarget.copy(controls.target);
    _toTarget.set(view.target[0], view.target[1], view.target[2]);
    const dist = _fromPos.distanceTo(_toPos) + _fromTarget.distanceTo(_toTarget) * 0.5;
    const dur = duration ?? clamp(1.15 + dist * 0.045, 1.1, 3.0);
    flight = {
      t: 0, dur, lift: Math.min(2.4, _fromPos.distanceTo(_toPos) * 0.055),
      fromPos: _fromPos.clone(), toPos: _toPos.clone(),
      fromTarget: _fromTarget.clone(), toTarget: _toTarget.clone(),
    };
    flying = true;
    tour.timer = 0;
  }

  function abortFlight() {
    if (!flying) return;
    flying = false;
    flight = null;
  }

  function finishFlight() {
    if (!flight) return;
    camera.position.copy(flight.toPos);
    controls.target.copy(flight.toTarget);
    camera.lookAt(controls.target);
    flight = null;
    flying = false;
    controls.update();
  }

  function updateFlight(dt) {
    if (!flight) return;
    flight.t += dt;
    const k = clamp(flight.t / flight.dur, 0, 1);
    const e = easeInOutCubic(k);
    camera.position.lerpVectors(flight.fromPos, flight.toPos, e);
    camera.position.y += Math.sin(Math.PI * k) * flight.lift;
    controls.target.lerpVectors(flight.fromTarget, flight.toTarget, e);
    camera.lookAt(controls.target);
    if (k >= 1) finishFlight();
  }

  /* ------------------------------ Tour ------------------------------- */
  const tour = { active: false, i: 0, timer: 0, dwell: 7.2 };
  const tourBtn = $('#tourBtn');

  function goTourStep() {
    const lm = LANDMARKS[tour.i % LANDMARKS.length];
    setActivePlace(lm.id);
    flyTo(lm);
  }

  function startTour() {
    if (tour.active) return;
    tour.active = true;
    tour.i = 0;
    tour.timer = 0;
    tourBtn.classList.add('is-active');
    tourBtn.setAttribute('aria-pressed', 'true');
    controls.autoRotate = true;
    goTourStep();
    showToast('云游已启 · 镜头带你依次造访八景', 2800);
  }

  function stopTour(announce = true) {
    if (!tour.active) return;
    tour.active = false;
    controls.autoRotate = false;
    tourBtn.classList.remove('is-active');
    tourBtn.setAttribute('aria-pressed', 'false');
    if (announce) showToast('已收云游 · 现在可自由游园', 2000);
  }

  function updateTour(dt) {
    if (!tour.active) return;
    if (flying) { tour.timer = 0; return; }
    tour.timer += dt;
    if (tour.timer >= tour.dwell) {
      tour.timer = 0;
      tour.i = (tour.i + 1) % LANDMARKS.length;
      goTourStep();
    }
  }

  function goPlace(id) {
    const lm = viewsById.get(id);
    if (!lm) return;
    if (tour.active) stopTour(false);
    setActivePlace(id);
    flyTo(lm);
  }

  function goHome() {
    if (tour.active) stopTour(false);
    setActivePlace(null);
    flyTo(HOME_VIEW);
  }

  tourBtn.addEventListener('click', () => {
    if (tour.active) stopTour(true);
    else startTour();
  });
  $('#homeBtn').addEventListener('click', goHome);

  $('#guide').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-place]');
    if (btn) goPlace(btn.dataset.place);
  });
  hotspots.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-place]');
    if (btn) goPlace(btn.dataset.place);
  });

  // user takes over the camera: cancel flight and tour
  controls.addEventListener('start', () => {
    if (flying) abortFlight();
    if (tour.active) stopTour(true);
  });

  /* ------------------------------ Sound ------------------------------ */
  const soundBtn = $('#soundBtn');
  soundBtn.addEventListener('click', async () => {
    try {
      const on = await audio.toggle();
      soundBtn.classList.toggle('is-active', !!on);
      soundBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      showToast(on ? '山水声景已开启 · 水声、风过竹叶与零落琴音' : '声景已静音', 2400);
    } catch (err) {
      showToast('此浏览器暂时无法播放声景', 2600);
    }
  });

  /* --------------------------- Time of day --------------------------- */
  const timeBtns = $$('.time-btn');
  const cycleBtn = $('#cycleBtn');
  const timeNameEl = $('#timeName');
  const timeEnEl = $('#timeEn');
  const timeHintEl = $('#timeHint');
  let shownPresetId = 'dusk';
  let hintTimer = 0;

  function refreshTimeUI(preset, immediate = false) {
    if (!preset) return;
    shownPresetId = preset.id;
    timeNameEl.textContent = preset.zh;
    timeEnEl.textContent = preset.en;
    timeBtns.forEach((b) => {
      const on = b.dataset.time === preset.id;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    const applyHint = () => {
      timeHintEl.textContent = preset.hint;
      timeHintEl.classList.remove('is-swapping');
    };
    if (immediate) {
      applyHint();
    } else {
      timeHintEl.classList.add('is-swapping');
      clearTimeout(hintTimer);
      hintTimer = setTimeout(applyHint, 190);
    }
  }

  function selectTime(id) {
    const preset = TIME_PRESETS.find((p) => p.id === id);
    if (!preset) return;
    atmo.setPreset(preset.t);
    cycleBtn.classList.remove('is-active');
    cycleBtn.setAttribute('aria-pressed', 'false');
    refreshTimeUI(preset);
    showToast(`时辰已换作「${preset.zh}」 · ${preset.hint}`, 2600);
  }

  timeBtns.forEach((btn) => btn.addEventListener('click', () => selectTime(btn.dataset.time)));

  cycleBtn.addEventListener('click', () => {
    const next = !atmo.auto;
    atmo.setAuto(next);
    cycleBtn.classList.toggle('is-active', next);
    cycleBtn.setAttribute('aria-pressed', next ? 'true' : 'false');
    if (next) {
      refreshTimeUI(atmo.getPhase());
      showToast('时辰自行流转 · 一昼夜约两分半', 2600);
    } else {
      atmo.setPreset(atmo.value);
      refreshTimeUI(atmo.getPhase());
      showToast('已定格此刻的光影', 2000);
    }
  });

  refreshTimeUI(TIME_PRESETS.find((p) => p.id === 'dusk'), true);

  /* --------------------------- World pointer ------------------------- */
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const pointer = { down: false, x: 0, y: 0, t: 0, moved: false, id: null };
  let lastFeed = -10;

  function hitWater(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    ndc.set(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObject(water.mesh, false);
    if (!hits.length) return null;
    const p = hits[0].point;
    if (waterSDF(p.x, p.z) < 0.3) return null;
    return p;
  }

  canvas.addEventListener('pointerdown', (e) => {
    pointer.down = true;
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.t = performance.now();
    pointer.moved = false;
    pointer.id = e.pointerId;
    canvas.classList.add('is-dragging');
  });

  canvas.addEventListener('pointermove', (e) => {
    if (pointer.down) {
      if (Math.hypot(e.clientX - pointer.x, e.clientY - pointer.y) > 6) pointer.moved = true;
      return;
    }
    if (e.pointerType === 'mouse' && !flying) {
      canvas.classList.toggle('is-pointing', !!hitWater(e.clientX, e.clientY));
    }
  });

  function endPointer(e, cancelled = false) {
    if (!pointer.down) return;
    pointer.down = false;
    canvas.classList.remove('is-dragging');
    if (cancelled) return;
    const dist = Math.hypot(e.clientX - pointer.x, e.clientY - pointer.y);
    const dt = performance.now() - pointer.t;
    if (pointer.moved || dist > 6 || dt > 700) return;
    // a clean click on the scene
    const now = performance.now() / 1000;
    if (now - lastFeed < 0.3) return;
    lastFeed = now;
    const p = hitWater(e.clientX, e.clientY);
    if (!p) {
      showToast('此处不是池水 · 点一点池面，再撒鱼食', 2200);
      return;
    }
    const res = life.feedAt(p.x, p.z);
    if (res.ok) showToast('撒下一撮鱼食 · 锦鲤正循着涟漪游来', 2800);
    else showToast('此处不是池水 · 点一点池面，再撒鱼食', 2200);
  }
  canvas.addEventListener('pointerup', (e) => endPointer(e, false));
  canvas.addEventListener('pointercancel', (e) => endPointer(e, true));
  canvas.addEventListener('pointerleave', () => canvas.classList.remove('is-pointing'));
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  /* ------------------------------ Keys ------------------------------- */
  window.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key.toLowerCase();
    if (k === 'escape') { stopTour(false); abortFlight(); return; }
    if (k === 'r') { goHome(); return; }
    if (k === 't') { if (tour.active) stopTour(true); else startTour(); return; }
    if (k === 'm') { soundBtn.click(); return; }
    const preset = ['dawn', 'day', 'dusk', 'night'][Number(k) - 1];
    if (preset) selectTime(preset);
  });

  /* ------------------------------ Resize ----------------------------- */
  function onResize() {
    const w = window.innerWidth, h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const ratio = dprCap();
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h, false);
    composer.setPixelRatio(ratio);
    composer.setSize(w, h);
    tiltPass.uniforms.uResolution.value.set(Math.max(1, Math.floor(w * ratio)), Math.max(1, Math.floor(h * ratio)));
  }
  window.addEventListener('resize', onResize);
  window.addEventListener('orientationchange', () => setTimeout(onResize, 120));

  /* --------------------------- Hotspot layout ------------------------ */
  const _proj = new V3();
  const _camDir = new V3();
  function updateHotspots() {
    const w = window.innerWidth, h = window.innerHeight;
    for (const lm of LANDMARKS) {
      const el = lm.hotspotEl;
      if (!el) continue;
      _proj.set(lm.anchor[0], lm.anchor[1], lm.anchor[2]);
      _proj.project(camera);
      let visible = _proj.z > -1 && _proj.z < 1 && Math.abs(_proj.x) < 0.96 && Math.abs(_proj.y) < 0.93;
      if (visible) {
        // fade labels that would sit behind the top bar
        const sy = (-_proj.y * 0.5 + 0.5) * h;
        const sx = (_proj.x * 0.5 + 0.5) * w;
        if (sy < 96 && sx > w - 420) visible = false;
        const tx = sx;
        const ty = sy;
        el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) translate(-50%, -100%)`;
      }
      el.classList.toggle('is-visible', visible);
      el.classList.toggle('is-offscreen', !visible);
    }
  }

  /* ---------------------------- First frame -------------------------- */
  function applyAtmosphere(s) {
    scene.fog.color.copy(s.fogColor);
    scene.fog.density = s.fogDensity;
    renderer.toneMappingExposure = s.exposure;
    bloomPass.strength = s.bloom * 0.9;
    bloomPass.radius = 0.55 + 0.07 * clamp(s.bloom, 0, 1);
    bloomPass.threshold = 0.82;
    sky.update(time, s);
    cloudSea.update(time, s);
    lights.apply(s);
    water.update(time, s);
    waterfall.update(time, s, camera);
    updateArchGlow(ctx, s);
  }

  let time = 0;
  let frameInfo = { triangles: 0, calls: 0 };
  applyAtmosphere(state);
  // warm up shaders (everything is procedural, so first compile is the slow part)
  try { renderer.compile(scene, camera); } catch (e) { /* non-fatal */ }
  life.update(0, 0.016, state);
  renderer.info.reset();
  composer.render();
  updateHotspots();

  let revealed = false;
  async function reveal() {
    await fontPromise;
    await new Promise((r) => setTimeout(r, 420));
    revealed = true;
    $('#loader').classList.add('is-hidden');
    document.body.classList.add('is-ready');
    window.__sceneReady = true;
    setTimeout(() => showToast('拖拽环视，点击池水可撒饵喂鱼 · 试试右上角的「云游」', 4200), 1100);
  }

  /* ------------------------------ Loop ------------------------------- */
  let lastNow = performance.now();
  let frameCount = 0;
  let autoShown = '';

  function frame() {
    requestAnimationFrame(frame);
    const now = performance.now();
    const raw = Math.max(0.0001, (now - lastNow) / 1000);
    lastNow = now;
    const dt = Math.min(0.05, raw);
    time += dt;
    frameCount++;

    state = atmo.update(dt);
    applyAtmosphere(state);

    // swaying lanterns
    const sw = ctx.swingers;
    for (let i = 0; i < sw.length; i++) {
      const s = sw[i];
      s.group.rotation.x = Math.sin(time * 1.3 + s.phase) * s.amp;
      s.group.rotation.z = Math.cos(time * 1.05 + s.phase * 1.3) * s.amp * 0.8;
    }

    ctx.windUniform.value = time;
    nature.update(time, dt, state);
    life.update(time, dt, state);
    audio.update(dt, state);

    if (atmo.auto) {
      const p = atmo.getPhase();
      if (p.id !== autoShown) {
        autoShown = p.id;
        if (p.id !== shownPresetId) refreshTimeUI(p);
      }
    } else if (shownPresetId !== atmo.getPhase().id && !flying) {
      // once an eased transition settles, make sure the dock reflects the true phase
      const p = atmo.getPhase();
      const targetT = atmo.target;
      if (Math.abs(atmo.value - targetT) < 0.004) {
        const tp = TIME_PRESETS.find((x) => Math.abs(x.t - (((targetT % 1) + 1) % 1)) < 0.02 || Math.abs(Math.abs(x.t - (((targetT % 1) + 1) % 1)) - 1) < 0.02);
        if (tp && tp.id !== shownPresetId) refreshTimeUI(tp);
      }
    }

    // camera flights run on wall-clock time so slow devices still arrive on schedule
    updateFlight(Math.min(raw, 0.5));
    updateTour(dt);
    if (!flying) controls.update();
    updateHotspots();

    renderer.info.reset();
    composer.render();
    frameInfo = { triangles: renderer.info.render.triangles, calls: renderer.info.render.calls };

    if (!revealed && frameCount === 2) reveal();
  }

  window.addEventListener('error', (e) => {
    if (!window.__sceneReady) {
      const note = $('#loaderNote');
      if (note) { note.textContent = '场景生成遇到问题：' + (e.message || '未知错误'); note.style.color = '#f0a58f'; }
    }
  });

  requestAnimationFrame(frame);

  /* --------------------------- Debug handle -------------------------- */
  window.__nb = {
    THREE, scene, camera, renderer, controls, composer, bloomPass, tiltPass, atmo, sky, lights, water, waterfall,
    nature, life, ctx, audio, views: LANDMARKS, HOME_VIEW,
    flyTo: (id, duration) => goPlace(id),
    goHome, startTour, stopTour,
    setTime: selectTime,
    setAuto: (on) => { if (!!atmo.auto !== !!on) cycleBtn.click(); },
    feedAtWorld: (x, z) => life.feedAt(x, z),
    getState: () => state,
    getFrameInfo: () => frameInfo,
    waterSDF, terrainHeight,
    getTime: () => ({ time, atmo: atmo.value, target: atmo.target, auto: atmo.auto, shown: shownPresetId, flying, activePlace, tour: tour.active }),
    hotspotWorld: () => viewsHotspotWorld(),
    ready: () => revealed,
  };
  function viewsHotspotWorld() {
    return LANDMARKS.map((l) => ({ id: l.id, anchor: l.anchor }));
  }
}

boot().catch((err) => {
  console.error('[南北阁] boot failed', err);
  const note = document.getElementById('loaderNote');
  if (note) {
    note.textContent = '场景生成遇到问题：' + (err && err.message ? err.message : String(err));
    note.style.color = '#f0a58f';
  }
});
