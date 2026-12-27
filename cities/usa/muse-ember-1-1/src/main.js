import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import './style.css';
import { TEX, MATS, V3, rand, pick } from './core.js';
import { buildCity } from './city.js';
import { buildLandmarks, LANDMARK_INFO } from './landmarks.js';
import { buildLife } from './life.js';

window.addEventListener('error', (e) => {
  const b = document.getElementById('errorBox');
  if (b) { b.hidden = false; b.textContent = 'Something hiccuped: ' + (e.message || 'unknown error'); }
});

const app = document.getElementById('app');
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.outputColorSpace = THREE.SRGBColorSpace;
app.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xe8a06b, 170, 500);

const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.5, 1500);
camera.position.set(-94, 58, 97);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(6, 0, -6);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.minDistance = 9;
controls.maxDistance = 280;
controls.maxPolarAngle = 1.47;
controls.autoRotate = true;
controls.autoRotateSpeed = 0.55;

// ----- sky dome, stars, sun/moon glow, clouds, table -----
const skyUniforms = {
  topColor: { value: new THREE.Color(0x5468b8) },
  bottomColor: { value: new THREE.Color(0xffb37a) },
  offset: { value: 30 },
  exponent: { value: 0.38 },
};
const sky = new THREE.Mesh(
  new THREE.SphereGeometry(430, 32, 16),
  new THREE.ShaderMaterial({
    uniforms: skyUniforms, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: `varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `uniform vec3 topColor; uniform vec3 bottomColor; uniform float offset; uniform float exponent; varying vec3 vW;
      void main(){ float h = normalize(vW + offset).y; float t = pow(max(h, 0.0), exponent); vec3 col = mix(bottomColor, topColor, t); col = mix(col, bottomColor * 0.72, smoothstep(0.0, -0.35, h)); gl_FragColor = vec4(col, 1.0); }`,
  }),
);
sky.frustumCulled = false;
scene.add(sky);

const starGeo = new THREE.BufferGeometry();
{
  const n = 700, pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const th = rand(0, Math.PI * 2), ph = Math.acos(rand(0.06, 1));
    const r = 405;
    pos.set([r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph), r * Math.sin(ph) * Math.sin(th)], i * 3);
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
}
const starMat = new THREE.PointsMaterial({ map: TEX.softDot, color: 0xffffff, size: 1.9, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, fog: false });
const stars = new THREE.Points(starGeo, starMat); stars.frustumCulled = false; scene.add(stars);

function glowSprite(color, scale, opacity) {
  const m = new THREE.SpriteMaterial({ map: TEX.softDot, color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
  const s = new THREE.Sprite(m); s.scale.set(scale, scale, 1); scene.add(s); return s;
}
const sunGlow = glowSprite(0xffb066, 260, .7); sunGlow.position.set(-330, 42, -190);
const moonGlow = glowSprite(0xdfe8ff, 54, 0); moonGlow.position.set(230, 240, -260);
const moonDisc = glowSprite(0xf4f7ff, 26, 0); moonDisc.position.copy(moonGlow.position);

const cloudMat = new THREE.MeshBasicMaterial({ color: 0xffd9b8, transparent: true, opacity: .94, fog: false });
const clouds = [];
for (let i = 0; i < 9; i++) {
  const c = new THREE.Group();
  const puffs = 3 + Math.floor(rand(0, 3));
  for (let j = 0; j < puffs; j++) {
    const m = new THREE.Mesh(new THREE.IcosahedronGeometry(rand(1.5, 2.9), 1), cloudMat);
    m.position.set(j * rand(2.0, 3.2) - puffs * 1.4, rand(-.5, .7), rand(-1.4, 1.4));
    m.scale.set(1.5, .55, 1);
    c.add(m);
  }
  c.position.set(rand(-230, 230), rand(54, 80), rand(-210, 140));
  c.scale.setScalar(rand(.9, 1.5));
  scene.add(c);
  clouds.push({ g: c, speed: rand(.5, 1.1) });
}
// the table the miniature sits on
const tableTex = TEX.wood.clone(); tableTex.needsUpdate = true; tableTex.wrapS = tableTex.wrapT = THREE.RepeatWrapping; tableTex.repeat.set(16, 16);
const table = new THREE.Mesh(new THREE.CircleGeometry(300, 48), new THREE.MeshStandardMaterial({ map: tableTex, color: 0xa8889a, roughness: .85 }));
table.rotation.x = -Math.PI / 2; table.position.y = -7.0; table.receiveShadow = true; scene.add(table);

// ----- lights -----
const hemi = new THREE.HemisphereLight(0x8fa3d9, 0x7a5a44, 0.5);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xff9e57, 2.6);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -105; sun.shadow.camera.right = 105;
sun.shadow.camera.top = 105; sun.shadow.camera.bottom = -105;
sun.shadow.camera.near = 10; sun.shadow.camera.far = 420;
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 0.35;
scene.add(sun); scene.add(sun.target);

// ----- build the world -----
const R = { updaters: [], landmarks: [], lampLights: [], streetcarLights: [], mood: null };
R.world = buildCity(scene, R);
buildLandmarks(scene, R);
buildLife(scene, R);
R.movingLabels = R.movingLabels || [];

// selection beacon
const beacon = new THREE.Group(); beacon.visible = false; scene.add(beacon);
{
  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(1.5, 2.6, 30, 20, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xffd98a, transparent: true, opacity: .13, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }),
  );
  beam.position.y = 15; beacon.add(beam);
  const ring = new THREE.Mesh(new THREE.RingGeometry(2.6, 3.4, 44), new THREE.MeshBasicMaterial({ color: 0xffd98a, transparent: true, opacity: .85, side: THREE.DoubleSide, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = .18; beacon.add(ring);
  beacon.userData.ring = ring; beacon.userData.beam = beam;
}

// ----- moods -----
function parseMood(m) {
  return {
    sunColor: new THREE.Color(m.sun), sunInt: m.sunInt, sunPos: V3(...m.sunPos),
    hemiInt: m.hemiInt, hemiSky: new THREE.Color(m.hemiSky), hemiGround: new THREE.Color(m.hemiGround),
    skyTop: new THREE.Color(m.skyTop), skyBot: new THREE.Color(m.skyBot), fog: new THREE.Color(m.fog),
    fogNear: m.fogNear, fogFar: m.fogFar, exposure: m.exposure,
    win: m.win, lamp: m.lamp, neon: m.neon, head: m.head, stained: m.stained, shop: m.shop,
    firefly: m.firefly, dust: m.dust, stars: m.stars, moon: m.moon, sunGlow: m.sunGlow,
    cloud: new THREE.Color(m.cloud), lampLight: m.lampLight,
  };
}
const MOODS = {
  day: parseMood({
    sun: 0xfff1d6, sunInt: 3.0, sunPos: [-70, 130, 45], hemiInt: .85, hemiSky: 0xbfe3ff, hemiGround: 0x8aa06a,
    skyTop: 0x4ea8e8, skyBot: 0xdff3ff, fog: 0xcfe6f2, fogNear: 200, fogFar: 560, exposure: 1.0,
    win: .06, lamp: .05, neon: .35, head: .08, stained: .18, shop: .12, firefly: 0, dust: .2, stars: 0, moon: 0, sunGlow: .04,
    cloud: 0xffffff, lampLight: 0,
  }),
  golden: parseMood({
    sun: 0xff9e57, sunInt: 2.7, sunPos: [-130, 52, 55], hemiInt: .85, hemiSky: 0x93a9dd, hemiGround: 0x8a6a4e,
    skyTop: 0x5f74c4, skyBot: 0xffab6e, fog: 0xe09a68, fogNear: 210, fogFar: 640, exposure: 1.14,
    win: .9, lamp: .85, neon: .85, head: .7, stained: .55, shop: .5, firefly: .4, dust: .65, stars: .1, moon: 0, sunGlow: .8,
    cloud: 0xffd9b8, lampLight: 14,
  }),
  night: parseMood({
    sun: 0x93aee8, sunInt: .55, sunPos: [95, 120, -70], hemiInt: .4, hemiSky: 0x46538a, hemiGround: 0x2c283e,
    skyTop: 0x070b24, skyBot: 0x2c2749, fog: 0x23233e, fogNear: 140, fogFar: 430, exposure: 1.06,
    win: 1.75, lamp: 2.3, neon: 2.0, head: 2.4, stained: 1.35, shop: 1.25, firefly: 1, dust: 0, stars: 1, moon: .95, sunGlow: 0,
    cloud: 0x5a6480, lampLight: 52,
  }),
};
function cloneMood(m) {
  return {
    sunColor: m.sunColor.clone(), sunInt: m.sunInt, sunPos: m.sunPos.clone(),
    hemiInt: m.hemiInt, hemiSky: m.hemiSky.clone(), hemiGround: m.hemiGround.clone(),
    skyTop: m.skyTop.clone(), skyBot: m.skyBot.clone(), fog: m.fog.clone(), fogNear: m.fogNear, fogFar: m.fogFar,
    exposure: m.exposure, win: m.win, lamp: m.lamp, neon: m.neon, head: m.head, stained: m.stained, shop: m.shop,
    firefly: m.firefly, dust: m.dust, stars: m.stars, moon: m.moon, sunGlow: m.sunGlow, cloud: m.cloud.clone(), lampLight: m.lampLight,
  };
}
const current = cloneMood(MOODS.golden);
R.mood = current;
let moodTarget = MOODS.golden;
function applyMood(dt) {
  const k = 1 - Math.exp(-dt * 2.4);
  current.sunColor.lerp(moodTarget.sunColor, k);
  current.hemiSky.lerp(moodTarget.hemiSky, k);
  current.hemiGround.lerp(moodTarget.hemiGround, k);
  current.skyTop.lerp(moodTarget.skyTop, k);
  current.skyBot.lerp(moodTarget.skyBot, k);
  current.fog.lerp(moodTarget.fog, k);
  current.cloud.lerp(moodTarget.cloud, k);
  current.sunPos.lerp(moodTarget.sunPos, k);
  for (const f of ['sunInt', 'hemiInt', 'fogNear', 'fogFar', 'exposure', 'win', 'lamp', 'neon', 'head', 'stained', 'shop', 'firefly', 'dust', 'stars', 'moon', 'sunGlow', 'lampLight']) {
    current[f] += (moodTarget[f] - current[f]) * k;
  }
  sun.color.copy(current.sunColor); sun.intensity = current.sunInt; sun.position.copy(current.sunPos);
  hemi.color.copy(current.hemiSky); hemi.groundColor.copy(current.hemiGround); hemi.intensity = current.hemiInt;
  skyUniforms.topColor.value.copy(current.skyTop);
  skyUniforms.bottomColor.value.copy(current.skyBot);
  scene.fog.color.copy(current.fog); scene.fog.near = current.fogNear; scene.fog.far = current.fogFar;
  renderer.toneMappingExposure = current.exposure;
  MATS.winLitTex.emissiveIntensity = current.win;
  MATS.windowLit.emissiveIntensity = current.win;
  MATS.shopTex.emissiveIntensity = current.shop;
  MATS.shopGlow.emissiveIntensity = current.shop;
  MATS.stained.emissiveIntensity = current.stained;
  MATS.lampGlobe.emissiveIntensity = current.lamp;
  MATS.headlight.emissiveIntensity = current.head;
  for (const m of MATS.neonMats) m.emissiveIntensity = current.neon;
  for (const pl of R.lampLights) pl.intensity = current.lampLight;
  for (const sp of R.streetcarLights) sp.intensity = current.head * 70;
  starMat.opacity = current.stars * .95;
  moonGlow.material.opacity = current.moon * .8;
  moonDisc.material.opacity = current.moon;
  sunGlow.material.opacity = current.sunGlow * .75;
  cloudMat.color.copy(current.cloud);
}

// ----- camera flights -----
const VIEWS = {
  overview: { pos: [-94, 58, 97], tgt: [6, 0, -6] },
  jackson: { pos: [-6, 16, 4], tgt: [20, 6, -14] },
  river: { pos: [18, 17, 40], tgt: [55, 3, -4] },
  bourbon: { pos: [-34, 9, 27], tgt: [-28, 3, -4] },
  garden: { pos: [-66, 16, 38], tgt: [-32, 2, 14] },
};
let camAnim = null;
function flyTo(pos, tgt, dur = 2.0) {
  camAnim = {
    t: 0, dur,
    fromPos: camera.position.clone(), toPos: V3(...pos),
    fromTgt: controls.target.clone(), toTgt: V3(...tgt),
  };
  followStreetcar = false; syncToggle(btnFollow, false);
  controls.autoRotate = false; syncToggle(btnOrbit, false);
}
const easeInOut = (t) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

// ----- landmark selection -----
const infoCard = document.getElementById('infoCard');
const infoTitle = document.getElementById('infoTitle');
const infoSub = document.getElementById('infoSub');
const infoDesc = document.getElementById('infoDesc');
const infoFly = document.getElementById('infoFly');
let selectedId = null;
let selectedAnchor = null;
const MOVING_IDS = new Set(['streetcar', 'steamboat']);
function showInfo(id) {
  const info = LANDMARK_INFO[id]; if (!info) return;
  selectedId = id;
  infoTitle.textContent = info.title;
  infoSub.textContent = info.sub;
  infoDesc.textContent = info.desc;
  infoFly.onclick = () => { if (info.view) flyTo(info.view.pos, info.view.tgt); };
  infoCard.hidden = false;
  const entry = R.landmarks.find((l) => l.id === id);
  if (entry && !MOVING_IDS.has(id)) {
    beacon.visible = true;
    beacon.position.copy(entry.anchor); beacon.position.y = 0;
    selectedAnchor = entry.anchor.clone();
  } else if (entry && MOVING_IDS.has(id)) {
    beacon.visible = true;
    beacon.position.copy(entry.group.position); beacon.position.y = 0;
    selectedAnchor = null;
  } else {
    beacon.visible = false; selectedAnchor = null;
  }
  document.querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c.dataset.id === id));
}
document.getElementById('infoClose').addEventListener('click', () => {
  infoCard.hidden = true; beacon.visible = false; selectedId = null; selectedAnchor = null;
  document.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
});
const raycaster = new THREE.Raycaster();
const pointerNDC = new THREE.Vector2();
let pointerDirty = false, hoverId = null;
function pickLandmark(cx, cy) {
  pointerNDC.set((cx / window.innerWidth) * 2 - 1, -(cy / window.innerHeight) * 2 + 1);
  raycaster.setFromCamera(pointerNDC, camera);
  const hits = raycaster.intersectObjects(R.landmarks.map((l) => l.group), true);
  for (const h of hits) {
    let o = h.object;
    while (o) { if (o.userData.lid) return o.userData.lid; o = o.parent; }
  }
  return null;
}
let downX = 0, downY = 0, downT = 0;
renderer.domElement.addEventListener('pointermove', (e) => {
  pointerNDC.set(e.clientX, e.clientY); pointerDirty = true;
});
renderer.domElement.addEventListener('pointerdown', (e) => {
  downX = e.clientX; downY = e.clientY; downT = performance.now();
  camAnim = null;
  if (followStreetcar) { followStreetcar = false; syncToggle(btnFollow, false); }
  if (controls.autoRotate) { controls.autoRotate = false; syncToggle(btnOrbit, false); }
});
renderer.domElement.addEventListener('pointerup', (e) => {
  const dx = e.clientX - downX, dy = e.clientY - downY;
  if (Math.hypot(dx, dy) > 6 || performance.now() - downT > 450) return;
  const id = pickLandmark(e.clientX, e.clientY);
  if (id) showInfo(id);
});

// landmark chips
const chipOrder = ['cathedral', 'jackson', 'pontalba', 'cafe', 'market', 'bourbon', 'congo', 'steamboat', 'streetcar', 'bridge', 'cemetery', 'garden'];
const chipBox = document.getElementById('landmarkChips');
chipOrder.forEach((id) => {
  const info = LANDMARK_INFO[id]; if (!info) return;
  const b = document.createElement('button');
  b.className = 'chip'; b.dataset.id = id;
  b.textContent = id === 'cathedral' ? 'St. Louis Cathedral' : info.title.replace('The ', '');
  b.addEventListener('click', () => {
    showInfo(id);
    if (info.view) flyTo(info.view.pos, info.view.tgt);
  });
  chipBox.appendChild(b);
});

// ----- UI wiring -----
function syncToggle(btn, on) {
  btn.classList.toggle('active', on);
  btn.setAttribute('aria-pressed', on ? 'true' : 'false');
}
const btnLabels = document.getElementById('btnLabels');
const btnOrbit = document.getElementById('btnOrbit');
const btnFollow = document.getElementById('btnFollow');
const btnJazz = document.getElementById('btnJazz');
let followStreetcar = false;

document.querySelectorAll('#moodSeg button').forEach((b) => {
  b.addEventListener('click', () => {
    document.querySelectorAll('#moodSeg button').forEach((x) => x.classList.remove('active'));
    b.classList.add('active');
    moodTarget = MOODS[b.dataset.mood];
  });
});
document.querySelectorAll('.views button').forEach((b) => {
  b.addEventListener('click', () => {
    const v = VIEWS[b.dataset.view]; if (v) flyTo(v.pos, v.tgt);
  });
});
btnLabels.addEventListener('click', () => {
  const vis = !R.labelsGroup.visible;
  R.labelsGroup.visible = vis;
  for (const s of R.movingLabels) s.visible = vis;
  syncToggle(btnLabels, vis);
});
btnOrbit.addEventListener('click', () => {
  controls.autoRotate = !controls.autoRotate;
  syncToggle(btnOrbit, controls.autoRotate);
});
btnFollow.addEventListener('click', () => {
  followStreetcar = !followStreetcar;
  camAnim = null;
  if (followStreetcar) { controls.autoRotate = false; syncToggle(btnOrbit, false); }
  syncToggle(btnFollow, followStreetcar);
});

// ----- gentle generative jazz (WebAudio, off by default) -----
let audioCtx = null, musicTimer = null, musicOn = false;
let nextStepTime = 0, stepIdx = 0;
const PROG = [ // [rootMidi, chordTones] C7 | F7 | C7 | G7 F7 | C7 ...
  [36, [60, 64, 70, 76]], [41, [65, 69, 72, 76]], [36, [60, 64, 70, 76]], [43, [67, 71, 74, 79]],
];
const midiHz = (m) => 440 * Math.pow(2, (m - 69) / 12);
function tone(freq, t0, dur, type, gainVal, filterFreq = 3200) {
  const o = audioCtx.createOscillator(), g = audioCtx.createGain(), f = audioCtx.createBiquadFilter();
  o.type = type; o.frequency.value = freq;
  f.type = 'lowpass'; f.frequency.value = filterFreq;
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(gainVal, t0 + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(f); f.connect(g); g.connect(audioCtx.masterGain);
  o.start(t0); o.stop(t0 + dur + 0.05);
}
function scheduleStep(step, t0) {
  const bar = Math.floor(step / 8) % PROG.length;
  const [root, chord] = PROG[bar];
  const s8 = step % 8;
  const spb = 60 / 112 / 2; // eighth note at 112bpm
  if (s8 % 2 === 0) { // walking bass on beats
    const walk = [0, 4, 7, 9, 12, 9, 7, 4][s8];
    tone(midiHz(root + 12 + walk - 12), t0, spb * 1.8, 'triangle', .20, 900);
  }
  if (s8 === 3 || s8 === 6) { // piano comp
    chord.forEach((n) => tone(midiHz(n), t0, spb * 1.1, 'triangle', .055, 2600));
  }
  if (s8 % 2 === 1 && Math.random() < .42) { // wandering horn line
    const scale = [0, 3, 5, 7, 10, 12, 15];
    const n = chord[0] + 12 + scale[Math.floor(Math.random() * scale.length)];
    tone(midiHz(n), t0, spb * rand(1.2, 2.2), 'sawtooth', .028, 1500);
  }
}
btnJazz.addEventListener('click', () => {
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      audioCtx.masterGain = audioCtx.createGain();
      audioCtx.masterGain.gain.value = .5;
      audioCtx.masterGain.connect(audioCtx.destination);
    }
    if (!musicOn) {
      audioCtx.resume();
      nextStepTime = audioCtx.currentTime + 0.1; stepIdx = 0;
      musicTimer = setInterval(() => {
        const spb = 60 / 112 / 2;
        while (nextStepTime < audioCtx.currentTime + 0.35) {
          scheduleStep(stepIdx, nextStepTime);
          nextStepTime += spb; stepIdx++;
        }
      }, 120);
      musicOn = true;
    } else {
      clearInterval(musicTimer); musicTimer = null;
      audioCtx.suspend();
      musicOn = false;
    }
    syncToggle(btnJazz, musicOn);
  } catch (err) { /* audio is optional garnish */ }
});

// ----- resize + main loop -----
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
const clock = new THREE.Clock();
let loaderHidden = false;
const _desired = V3(0, 0, 0), _ahead = V3(0, 0, 0);
function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const t = clock.elapsedTime;

  for (const fn of R.updaters) fn(dt, t);
  applyMood(dt);

  // flowing river
  TEX.water.offset.y -= dt * 0.045;
  TEX.water.offset.x = Math.sin(t * 0.11) * 0.02;

  // drifting clouds
  for (const c of clouds) {
    c.g.position.x += c.speed * dt * 2.2;
    if (c.g.position.x > 260) c.g.position.x = -260;
  }

  // camera flight / streetcar ride
  if (camAnim) {
    camAnim.t += dt;
    const k = easeInOut(Math.min(1, camAnim.t / camAnim.dur));
    camera.position.lerpVectors(camAnim.fromPos, camAnim.toPos, k);
    controls.target.lerpVectors(camAnim.fromTgt, camAnim.toTgt, k);
    if (camAnim.t >= camAnim.dur) camAnim = null;
  } else if (followStreetcar && R.streetcarGroup) {
    const sc = R.streetcarGroup;
    _desired.set(-11, 5.5, 0).applyQuaternion(sc.quaternion).add(sc.position);
    camera.position.lerp(_desired, 1 - Math.exp(-dt * 2.6));
    _ahead.set(4, 2, 0).applyQuaternion(sc.quaternion).add(sc.position);
    controls.target.lerp(_ahead, 1 - Math.exp(-dt * 3.2));
  }

  // hover cursor (cheap enough on move frames)
  if (pointerDirty) {
    pointerDirty = false;
    const id = pickLandmark(pointerNDC.x, pointerNDC.y);
    if (id !== hoverId) { hoverId = id; renderer.domElement.style.cursor = id ? 'pointer' : ''; }
  }

  // beacon follows moving landmarks, pulses gently
  if (beacon.visible && selectedId && MOVING_IDS.has(selectedId)) {
    const entry = R.landmarks.find((l) => l.id === selectedId);
    if (entry) { beacon.position.set(entry.group.position.x, 0, entry.group.position.z); }
  }
  if (beacon.visible) {
    const s = 1 + Math.sin(t * 2.4) * .08;
    beacon.userData.ring.scale.set(s, s, 1);
    beacon.userData.beam.material.opacity = .11 + Math.sin(t * 2.4) * .035;
  }

  // keep landmark labels a sensible screen size at any zoom
  {
    const all = R.labelsGroup ? [...R.labelsGroup.children, ...R.movingLabels] : [];
    for (const sp of all) {
      sp.getWorldPosition(_desired);
      const d = camera.position.distanceTo(_desired);
      const wdt = THREE.MathUtils.clamp(d * 0.105, 5.5, 15);
      sp.scale.set(wdt, wdt * 0.22, 1);
    }
  }

  controls.update();
  renderer.render(scene, camera);

  if (!loaderHidden) {
    loaderHidden = true;
    const loader = document.getElementById('loader');
    loader.classList.add('hidden');
    setTimeout(() => loader.remove(), 1200);
  }
}
// deep-link params: ?view=jackson&mood=night&still=1&labels=0
{
  const q = new URLSearchParams(location.search);
  const vname = q.get('view');
  if (vname && VIEWS[vname]) {
    camera.position.set(...VIEWS[vname].pos);
    controls.target.set(...VIEWS[vname].tgt);
  }
  const mname = q.get('mood');
  if (mname && MOODS[mname]) {
    moodTarget = MOODS[mname];
    Object.assign(current, cloneMood(moodTarget));
    document.querySelectorAll('#moodSeg button').forEach((b) => b.classList.toggle('active', b.dataset.mood === mname));
  }
  if (q.has('still') || q.has('noauto')) { controls.autoRotate = false; syncToggle(btnOrbit, false); }
  if (q.get('labels') === '0') {
    R.labelsGroup.visible = false;
    for (const s of R.movingLabels) s.visible = false;
    syncToggle(btnLabels, false);
  }
}
animate();
