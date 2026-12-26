import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import './style.css';
import { MOODS, cloneMood, lerpMood } from './core/config.js';
import { Rng, Builder, clamp, smoothstep } from './core/utils.js';
import { createMaterials, createDynamicMaterials } from './core/materials.js';
import { createSky, updateSky, createBase, updateWater, finalizeGround } from './world/environment.js';
import { buildQuarter } from './world/quarter.js';
import { buildJacksonSquare } from './world/square.js';
import { buildCathedral, buildCabildo, buildPontalba, buildChapel } from './world/landmarks.js';
import { buildVenues } from './world/venues.js';
import { buildNature } from './world/nature.js';
import { buildPeople } from './world/people.js';
import { buildVehicles } from './world/vehicles.js';
import { createFireworks } from './effects/fireworks.js';
import { createAtmosphere } from './effects/atmosphere.js';
import { createAudio } from './audio/audio.js';
import { createPost } from './post.js';

// ───────────────────────────── DOM handles ─────────────────────────────
const $ = (s) => document.querySelector(s);
const app = $('#app');
const loader = $('#loader');
const loaderFill = $('#loader-fill');
const loaderPhase = $('#loader-phase');
const canvas = $('#scene');
const tooltip = $('#tooltip');
const tooltipText = $('#tooltip-text');
const toastEl = $('#toast');
const needle = $('#compass-needle');
const btnFireworks = $('#btn-fireworks');
const btnAudio = $('#btn-audio');
const btnOrbit = $('#btn-orbit');
const moodBtns = Array.from(document.querySelectorAll('[data-mood]'));
const viewBtns = Array.from(document.querySelectorAll('[data-view]'));

toastEl.setAttribute('role', 'status');
toastEl.setAttribute('aria-live', 'polite');

const waitFrame = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));
function setProgress(p, label) {
  loaderFill.style.transform = `scaleX(${Math.max(0, Math.min(1, p))})`;
  if (label) loaderPhase.textContent = label;
}

let toastTimer = 0;
function toast(msg, ms = 3400) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), ms);
}

// Camera presets
const VIEWS = {
  overview: { pos: [0, 20.6, 29.6], target: [0, 0.35, 0.9] },
  square: { pos: [1.0, 5.4, 13.2], target: [-0.05, 1.25, 0.45] },
  bourbon: { pos: [9.6, 3.05, -5.1], target: [-8.2, 0.72, -6.55] },
  river: { pos: [3.4, 6.6, 25.8], target: [0.4, 0.6, 9.4] },
};

const FORTUNES = [
  'A brass band will find you before sundown — follow the trumpet.',
  'You will meet a stranger wearing purple, green and gold. Lend them a nickel.',
  'Three beignets are in your future. Powdered sugar is inevitable.',
  'The river remembers every name it has ever carried. Yours is next.',
  'A streetcar named Desire passes twice; the second time, get on.',
  'Beneath the live oak, an old secret is waiting for a new listener.',
  'Good luck follows you like Spanish moss — lightly, and everywhere.',
  'Tonight the gator will smile at you. Do not smile back.',
  'Your fortune is written in café au lait: sweet, strong, and best shared.',
  'Lagniappe! A little something extra is headed your way.',
];

const easeInOut = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

async function boot() {
  // ───────────────────────────── Renderer ─────────────────────────────
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, stencil: false, powerPreference: 'high-performance' });
  let pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(pixelRatio);
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = MOODS.golden.exposure;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.info.autoReset = true;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#0b0c1e');
  scene.fog = new THREE.FogExp2('#7a4c56', 0.008);

  const camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, 0.1, 420);
  camera.position.fromArray(VIEWS.overview.pos);

  const controls = new OrbitControls(camera, canvas);
  controls.target.fromArray(VIEWS.overview.target);
  controls.enableDamping = true;
  controls.dampingFactor = 0.065;
  controls.rotateSpeed = 0.55;
  controls.zoomSpeed = 0.85;
  controls.panSpeed = 0.8;
  controls.minDistance = 3.4;
  controls.maxDistance = 56;
  controls.minPolarAngle = 0.1;
  controls.maxPolarAngle = 1.47;
  controls.screenSpacePanning = false;
  controls.autoRotate = false;
  controls.autoRotateSpeed = 0.3;
  controls.update();
  canvas.style.cursor = 'grab';

  // Lights
  const hemi = new THREE.HemisphereLight(0xffd9b4, 0x4a3345, 0.95);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffb26a, 3.35);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -17.5;
  sun.shadow.camera.right = 17.5;
  sun.shadow.camera.top = 17.5;
  sun.shadow.camera.bottom = -17.5;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 110;
  sun.shadow.bias = -0.00045;
  sun.shadow.normalBias = 0.028;
  sun.target.position.set(0, 0, 0);
  scene.add(sun, sun.target);
  const fill = new THREE.DirectionalLight(0x7f8fe0, 0.45);
  fill.position.set(18, 12, -14);
  scene.add(fill);

  // ───────────────────────────── World context ─────────────────────────────
  const world = {
    scene,
    mats: createMaterials(),
    dynMats: createDynamicMaterials(),
    builder: new Builder(),
    rng: new Rng(1718),
    plantings: [],
    artistSpots: [],
    birdFlocks: [],
    courtyards: [],
    lamps: [],
    lightSpots: [],
    neonMats: [],
    signMats: [],
    proxies: [],
    proxyGroup: new THREE.Group(),
    staticGroup: new THREE.Group(),
  };
  world.proxyGroup.name = 'proxies';
  world.staticGroup.name = 'city-static';
  scene.add(world.proxyGroup, world.staticGroup);

  setProgress(0.05, 'Unrolling the river…');
  await waitFrame();

  // ───────────────────────────── Sky & base ─────────────────────────────
  const sky = createSky();
  scene.add(sky.mesh);
  setProgress(0.1, 'Pouring the Mississippi…');
  await waitFrame();
  const base = createBase(world);

  // ───────────────────────────── Buildings & landmarks ─────────────────────────────
  setProgress(0.2, 'Raising the French Quarter…');
  await waitFrame();
  buildQuarter(world);

  setProgress(0.32, 'Planting Jackson Square…');
  await waitFrame();
  buildJacksonSquare(world);

  setProgress(0.4, 'Crowning St. Louis Cathedral…');
  await waitFrame();
  buildCathedral(world);
  buildCabildo(world, { x: -3.16, z: -0.56, W: 2.92, D: 1.66, wall: '#ead7b2', roofColor: '#474b57', name: 'THE CABILDO', bays: 5, shutter: '#2d5a4c' });
  buildCabildo(world, { x: 3.16, z: -0.56, W: 2.92, D: 1.66, wall: '#f0e2c6', roofColor: '#4b4a55', name: 'THE PRESBYTÈRE', bays: 5, shutter: '#355a5e' });
  setProgress(0.48, 'Brick by brick along the Pontalba…');
  await waitFrame();
  buildPontalba(world, { x: -3.975, z: 1.82, ry: Math.PI / 2, wall: '#ad5a45', roofColor: '#4a4d57', name: 'PONTALBA', side: -1 });
  buildPontalba(world, { x: 3.975, z: 1.82, ry: -Math.PI / 2, wall: '#b46248', roofColor: '#4e4a52', name: 'PONTALBA', side: 1 });

  setProgress(0.56, 'Opening the cafés & markets…');
  await waitFrame();
  buildVenues(world, buildChapel);

  setProgress(0.66, 'Letting the gardens grow…');
  await waitFrame();
  buildNature(world);

  // ───────────────────────────── Merge static world ─────────────────────────────
  setProgress(0.76, 'Setting the last cobblestones…');
  await waitFrame();
  finalizeGround(world);
  world.staticMeshes = world.builder.merge(world.mats, world.staticGroup);

  setProgress(0.82, 'Inviting the people of New Orleans…');
  await waitFrame();
  buildPeople(world);

  setProgress(0.88, 'Sounding the streetcar bells…');
  await waitFrame();
  world.vehicles = buildVehicles(world, base);
  world.trackPath = base.trackPath;

  // ───────────────────────────── Living air, sound, post ─────────────────────────────
  setProgress(0.93, 'Lighting the lamps…');
  await waitFrame();
  const fireworks = createFireworks(world);
  const atmosphere = createAtmosphere(world);
  const audio = createAudio();
  const post = createPost(renderer, scene, camera);

  // ═════════════════════════════ Mood engine ═════════════════════════════
  let moodName = 'golden';
  const activeMood = cloneMood(MOODS.golden);
  let moodAnim = null;
  const sunDir = new THREE.Vector3();

  function applyMood(m, t) {
    renderer.toneMappingExposure = m.exposure;

    sun.color.copy(m.sun.color); sun.intensity = m.sun.intensity;
    sun.position.set(m.sun.pos[0], m.sun.pos[1], m.sun.pos[2]);
    fill.color.copy(m.fill.color); fill.intensity = m.fill.intensity;
    fill.position.set(m.fill.pos[0], m.fill.pos[1], m.fill.pos[2]);
    hemi.color.copy(m.hemi.sky); hemi.groundColor.copy(m.hemi.ground); hemi.intensity = m.hemi.intensity;

    scene.fog.color.copy(m.fog.color); scene.fog.density = m.fog.density * 1.7;

    sunDir.set(m.sun.pos[0], m.sun.pos[1], m.sun.pos[2]).normalize();
    const sunGlow = 0.42 + 0.58 * (1 - clamp(m.stars, 0, 1));
    updateSky(sky.uniforms, m, sunDir, t, sunGlow);
    if (base.riverMat) updateWater(base.riverMat.uniforms, m, sunDir, t, 0.28 + 0.42 * m.glow);
    if (base.pondMat) updateWater(base.pondMat.uniforms, m, sunDir, t, 0.22 + 0.5 * m.glow);
    world.waterRiver = base.riverMat;
    world.waterPond = base.pondMat;

    world.mats.winLit.emissiveIntensity = m.winLit;
    world.mats.winDim.emissiveIntensity = m.winDim;
    world.mats.winDark.emissiveIntensity = m.winDark;
    world.mats.glow.color.setScalar(m.glow * 0.95);
    world.dynMats.glass.emissiveIntensity = 0.5 + 0.45 * m.winLit;

    const neonK = 0.45 + m.neon * 0.62;
    for (const mat of world.neonMats) mat.color.setScalar((mat.userData.neonBase ?? 1.05) * neonK);
    const signK = 0.6 + 0.4 * clamp(m.neon, 0, 2.4);
    for (const mat of world.signMats) mat.color.setScalar((mat.userData.signBase ?? 0.94) * signK);

    post.applyMood(m, renderer.getPixelRatio());
  }

  function updateMoodButtons() {
    for (const b of moodBtns) b.classList.toggle('active', b.dataset.mood === moodName);
  }

  function setMood(name) {
    if (!MOODS[name] || name === moodName) return;
    moodAnim = { from: cloneMood(activeMood), to: name, t: 0, dur: 2.3 };
    moodName = name;
    audio.setMood(name);
    updateMoodButtons();
    const labels = { golden: 'Golden Hour settles over the Quarter', blue: 'Blue Hour — the lamps begin to glow', night: 'Night falls on the Crescent City' };
    toast(labels[name] || '', 2400);
  }

  updateMoodButtons();
  audio.setMood(moodName);

  // ═════════════════════════════ Camera tween / views ═════════════════════════════
  let tween = null;
  let activeView = 'overview';
  function setActiveView(name) {
    activeView = name;
    for (const b of viewBtns) b.classList.toggle('active', b.dataset.view === name);
  }
  function flyTo(name, dur = 1.9) {
    const v = VIEWS[name];
    if (!v) return;
    tween = {
      t: 0, dur,
      p0: camera.position.clone(), p1: new THREE.Vector3().fromArray(v.pos),
      t0: controls.target.clone(), t1: new THREE.Vector3().fromArray(v.target),
    };
    controls.enabled = false;
    tooltip.classList.remove('show');
    hoverInfo = null;
    setActiveView(name);
  }

  // ═════════════════════════════ Auto-orbit ═════════════════════════════
  let orbitOn = !reduceMotion;
  let resumeAt = 0;
  function paintOrbitBtn() {
    btnOrbit.classList.toggle('on', orbitOn);
    btnOrbit.innerHTML = `<span class="${orbitOn ? 'on' : 'off'}">◉</span> Auto-orbit`;
  }
  paintOrbitBtn();
  btnOrbit.addEventListener('click', () => {
    orbitOn = !orbitOn;
    resumeAt = 0;
    paintOrbitBtn();
    toast(orbitOn ? 'Slow orbit resumed — sit back and watch the city turn.' : 'Orbit paused — drag to explore at your own pace.', 2200);
  });

  // ═════════════════════════════ Fireworks ═════════════════════════════
  const fireTimers = [];
  function later(ms, fn) { fireTimers.push(setTimeout(fn, ms)); }
  function showFireworks(manual = true) {
    const n = moodName === 'golden' ? 7 : 9;
    fireworks.show(n);
    const vol = manual ? 1 : 0.8;
    audio.play('launch', vol);
    later(520, () => audio.play('launch', vol * 0.8));
    later(1000, () => audio.play('boom', vol * 0.9));
    later(1380, () => audio.play('boom', vol * 0.7));
    later(1720, () => audio.play('launch', vol * 0.8));
    later(2180, () => audio.play('boom', vol));
    later(2560, () => audio.play('boom', vol * 0.8));
    later(2900, () => audio.play('boom', vol));
    later(3350, () => audio.play('boom', vol * 1.0));
    later(3850, () => audio.play('boom', vol * 0.85));
    if (manual) {
      btnFireworks.classList.remove('spark');
      void btnFireworks.offsetWidth;
      btnFireworks.classList.add('spark');
      toast('Fireworks over the Mississippi — laissez les bons temps rouler!', 3200);
    }
  }
  btnFireworks.addEventListener('click', () => showFireworks(true));

  // ═════════════════════════════ Sound ═════════════════════════════
  btnAudio.addEventListener('click', () => {
    const on = audio.toggle();
    btnAudio.classList.toggle('on', on);
    btnAudio.innerHTML = `♪ Sound <span class="${on ? 'on' : 'off'}">${on ? 'on' : 'off'}</span>`;
    if (on) toast('Sound on — river breeze, crickets on the bayou & soft city jazz', 2800);
    else toast('Sound off', 1400);
  });

  // ═════════════════════════════ Interaction: proxies ═════════════════════════════
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const mouse = { x: 0, y: 0, inside: false, down: false, moved: false, downT: 0, downX: 0, downY: 0 };
  let hoverInfo = null;
  let proxyMeshes = [];

  function raycastAt(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(proxyMeshes, false);
    for (const h of hits) {
      const info = h.object.userData.proxy;
      if (info) return { info, object: h.object };
    }
    return null;
  }

  const pick = (arr) => arr[Math.floor(Math.random() * arr.length) % arr.length];
  const PAL_VIOLET = ['#a55cff', '#f2c14e', '#c08bff'];
  const PAL_FESTIVE = ['#a55cff', '#3fe39a', '#f2c14e'];

  function trigger(info, object) {
    switch (info.id) {
      case 'cafe': {
        atmosphere.boostSteam();
        audio.play('ding');
        const p = world.cafe;
        fireworks.sparkle(p.cx, (p.y ?? 0.03) + 0.95, p.cz - 0.05, ['#f2c14e', '#fff0c8', '#ffc27a']);
        toast('Café du Monde — café au lait, hot beignets, and a little powdered sugar on your shoes.', 3200);
        break;
      }
      case 'market': {
        audio.play('jazz', 0.85);
        audio.play('beads', 0.9);
        const mkt = world.market;
        fireworks.beads((mkt.x0 + mkt.x1) / 2, 1.0, mkt.z + 0.1, PAL_FESTIVE);
        toast('The French Market — pralines, oysters, peppers & a trumpet riff drift down the stalls.', 3200);
        break;
      }
      case 'gazebo': {
        audio.play('strum', 0.95);
        const gz = world.gazebo;
        fireworks.sparkle(gz.x, gz.y + 1.05, gz.z, PAL_VIOLET);
        toast('The gazebo band swings into “When the Saints Go Marching In.”', 3000);
        break;
      }
      case 'chapel': {
        audio.play('chime', 0.95);
        audio.play('bell', 0.55);
        const c = world.chapel;
        fireworks.sparkle(c.x, 1.42, c.z, ['#fff0c8', '#f2c14e', '#c08bff']);
        toast('St. Mary’s Chapel rings the Angelus across its garden of ivy and old stones.', 3200);
        break;
      }
      case 'gator': {
        world.nature.gator.react();
        audio.play('gator', 1.0);
        const gp = world.nature.gator.pos;
        fireworks.bubbles(gp.x, gp.y + 0.04, gp.z, 16);
        toast('The bayou gator grunts, rolls his golden eyes, and slips under the duckweed.', 3200);
        break;
      }
      case 'fortune': {
        audio.play('fortune');
        const f = world.fortuneSpot;
        fireworks.sparkle(f.x, 0.72, f.z, PAL_VIOLET);
        toast('Madame Laveau turns the cards: “' + pick(FORTUNES) + '”', 4200);
        break;
      }
      case 'artists': {
        audio.play('artist');
        world.artistSpots.forEach((s, i) => {
          const pal = i % 2 ? PAL_VIOLET : PAL_FESTIVE;
          fireworks.sparkle(s.x + 0.05, 0.52, s.z - 0.1, pal);
        });
        toast('The Jackson Square painters touch up their canvases — fresh purple, green & gold.', 3200);
        break;
      }
      case 'band': {
        const band = world.people.band;
        band.excite = 2.8;
        audio.play('jazz', 1.0);
        audio.play('beads', 0.85);
        const bp = band.proxy ? band.proxy.position : { x: 0, y: 0.6, z: 1.8 };
        fireworks.beads(bp.x, 0.95, bp.z + 0.25, PAL_FESTIVE);
        toast('The second line picks up the beat — let the good times roll!', 3200);
        break;
      }
      case 'streetcar': {
        audio.play('streetcarDing');
        fireworks.sparkle(object.parent.position.x, 0.86, object.parent.position.z, ['#f2c14e', '#ffd9a0', '#ffb347']);
        toast('Ding-ding! The St. Charles streetcar rolls around the Quarter on its overhead wire.', 3000);
        break;
      }
      case 'boat': {
        audio.play('boatWhistle', 1.0);
        const bp = world.boat.root.position;
        fireworks.sparkle(bp.x, bp.y + 2.25, bp.z, ['#f2c14e', '#fff0c8', '#ff9c58']);
        toast('The S.S. Natchez sounds her calliope whistle — all aboard for a river cruise!', 3400);
        break;
      }
      case 'taxi': {
        audio.play('horn');
        toast('Beep-beep! The yellow taxi weaves around Jackson Square like it owns St. Ann Street.', 2900);
        break;
      }
      default:
        toast(info.label || 'Good times roll here.', 2400);
    }
  }

  canvas.addEventListener('pointerdown', (e) => {
    mouse.down = true; mouse.moved = false; mouse.downT = performance.now(); mouse.downX = e.clientX; mouse.downY = e.clientY;
    resumeAt = timeNow + 6.5;
  });
  window.addEventListener('pointermove', (e) => {
    mouse.x = e.clientX; mouse.y = e.clientY;
    if (mouse.down) {
      if (Math.abs(e.clientX - mouse.downX) + Math.abs(e.clientY - mouse.downY) > 6) mouse.moved = true;
    }
  });
  canvas.addEventListener('pointerenter', () => { mouse.inside = true; });
  canvas.addEventListener('pointerleave', () => { mouse.inside = false; hoverInfo = null; tooltip.classList.remove('show'); });
  window.addEventListener('pointerup', (e) => {
    if (!mouse.down) return;
    mouse.down = false;
    const dt = performance.now() - mouse.downT;
    const dist = Math.abs(e.clientX - mouse.downX) + Math.abs(e.clientY - mouse.downY);
    if (!mouse.moved && dt < 650 && dt > 8) {
      // click / tap: raycast at release point
      const hit = raycastAt(e.clientX, e.clientY);
      if (hit) trigger(hit.info, hit.object);
    }
  });
  window.addEventListener('blur', () => { mouse.down = false; });

  // ═════════════════════════════ UI: moods, views, keyboard ═════════════════════════════
  for (const b of moodBtns) b.addEventListener('click', () => setMood(b.dataset.mood));
  for (const b of viewBtns) b.addEventListener('click', () => flyTo(b.dataset.view));

  window.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (e.key >= '1' && e.key <= '4') {
      flyTo(['overview', 'square', 'bourbon', 'river'][Number(e.key) - 1]);
    } else if (e.key === 'f' || e.key === 'F') {
      showFireworks(true);
    } else if (e.key === 'o' || e.key === 'O') {
      btnOrbit.click();
    }
  });

  // ═════════════════════════════ Resize ═════════════════════════════
  function onResize() {
    const w = window.innerWidth, h = window.innerHeight;
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const aspect = w / h;
    camera.fov = aspect < 1.1 ? 38 + (1.1 - aspect) * 30 : 38;
    camera.updateProjectionMatrix();
    post.setSize(w, h, pixelRatio);
    atmosphere.setPixelRatio(pixelRatio);
    fireworks.points.material.uniforms.uPixelRatio.value = pixelRatio;
    post.applyMood(activeMood, pixelRatio);
  }
  window.addEventListener('resize', onResize);
  onResize();

  // ═════════════════════════════ Main loop ═════════════════════════════
  let timeNow = 0;
  let lastNow = performance.now();
  let frames = 0;
  let started = false;

  applyMood(activeMood, 0);

  function frame(now) {
    requestAnimationFrame(frame);
    const rawDt = (now - lastNow) / 1000;
    lastNow = now;
    const dt = clamp(rawDt || 0.016, 0.0001, 0.05);
    const uiDt = clamp(rawDt || 0.016, 0.0001, 0.3); // wall-clock for camera & mood transitions
    timeNow += dt;
    const t = timeNow;

    // ── camera: tween takes priority, else orbit controls ──
    if (tween) {
      tween.t += uiDt / tween.dur;
      const k = easeInOut(clamp(tween.t, 0, 1));
      camera.position.lerpVectors(tween.p0, tween.p1, k);
      // gentle arc lift mid-flight so the camera clears rooftops
      camera.position.y += Math.sin(Math.PI * k) * 1.4;
      controls.target.lerpVectors(tween.t0, tween.t1, k);
      camera.lookAt(controls.target);
      if (tween.t >= 1) {
        camera.position.copy(tween.p1);
        controls.target.copy(tween.t1);
        tween = null;
        controls.enabled = true;
        controls.update();
      }
    } else {
      controls.autoRotate = orbitOn && t > resumeAt && !mouse.down;
      controls.update();
      // keep the focus point over the diorama
      const tg = controls.target;
      const cx = clamp(tg.x, -11, 11), cy = clamp(tg.y, 0.0, 4.2), cz = clamp(tg.z, -8.6, 9.8);
      if (cx !== tg.x || cy !== tg.y || cz !== tg.z) {
        camera.position.x += cx - tg.x; camera.position.y += cy - tg.y; camera.position.z += cz - tg.z;
        tg.set(cx, cy, cz);
      }
    }
    // keep sky centred on camera (so the horizon never clips)
    sky.mesh.position.copy(camera.position);

    // ── mood interpolation ──
    if (moodAnim) {
      moodAnim.t += uiDt / moodAnim.dur;
      const k = easeInOut(clamp(moodAnim.t, 0, 1));
      lerpMood(activeMood, moodAnim.from, MOODS[moodAnim.to], k);
      applyMood(activeMood, t);
      if (moodAnim.t >= 1) moodAnim = null;
    }
    // animate shader clocks
    sky.uniforms.uTime.value = t;
    if (base.riverMat) base.riverMat.uniforms.uTime.value = t;
    if (base.pondMat) base.pondMat.uniforms.uTime.value = t;

    // ── living scene ──
    world.nature.update(dt, t);
    world.people.update(dt, t);
    world.vehicles.update(dt, t, { mood: activeMood });
    fireworks.update(dt, t);
    atmosphere.update(dt, t, activeMood);
    audio.update(dt);

    // ── compass ──
    const az = Math.atan2(camera.position.x - controls.target.x, camera.position.z - controls.target.z);
    needle.setAttribute('transform', `rotate(${(az * 180) / Math.PI} 32 32)`);

    // ── hover tooltip ──
    if (mouse.inside && !mouse.down && !tween && started) {
      if (proxyMeshes.length === 0) proxyMeshes = world.proxies.map((p) => p.mesh);
      const hit = raycastAt(mouse.x, mouse.y);
      if (hit) {
        hoverInfo = hit.info;
        if (tooltipText.textContent !== hit.info.label) tooltipText.textContent = hit.info.label;
        tooltip.style.left = mouse.x + 'px';
        tooltip.style.top = mouse.y + 'px';
        tooltip.classList.add('show');
        canvas.style.cursor = 'pointer';
      } else {
        hoverInfo = null;
        tooltip.classList.remove('show');
        canvas.style.cursor = 'grab';
      }
    } else if (!mouse.down) {
      hoverInfo = null;
      tooltip.classList.remove('show');
      canvas.style.cursor = tween ? 'default' : 'grab';
    } else {
      tooltip.classList.remove('show');
      canvas.style.cursor = 'grabbing';
    }

    post.render();
    frames++;
    if (!started && frames >= 2) {
      started = true;
      setProgress(1, 'Welcome to New Orleans');
      app.classList.add('ready');
      loader.classList.add('done');
    }
  }

  // make sure the proxy list is complete before the first frame
  proxyMeshes = world.proxies.map((p) => p.mesh);

  // debugging / test hooks
  window.__city = {
    world, renderer, scene, camera, controls, fireworks, atmosphere, audio, post, sky,
    setMood, flyTo, showFireworks, toast,
    get mood() { return moodName; },
    get time() { return timeNow; },
    get ready() { return started; },
    trigger: (id) => {
      const p = world.proxies.find((p) => p.info.id === id);
      if (p) trigger(p.info, p.mesh);
    },
  };

  setProgress(0.97, 'Lighting the lamps…');
  lastNow = performance.now();
  requestAnimationFrame(frame);
}

boot().catch((err) => {
  console.error(err);
  if (loaderPhase) loaderPhase.textContent = 'The river would not unroll — ' + (err && err.message ? err.message : 'unknown error');
});
