import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import './style.css';
import { M, std, MAT, rr, pick, rand, V3, GROUND_Y, ISLAND_Y, WATER_Y, canalCurve, glowTex } from './util.js';
import { buildWorld } from './world.js';
import { buildBoatsAndKoi } from './boats.js';
import { buildPeople } from './people.js';

// ---------------- renderer / scene / camera ----------------
const app = document.getElementById('app');
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
app.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xf2a56b, 62, 135);
const camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, .1, 320);
camera.position.set(25, 19, 28);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 1.6, 0);
controls.enableDamping = true; controls.dampingFactor = .06;
controls.minDistance = 6; controls.maxDistance = 75;
controls.maxPolarAngle = 1.52;
controls.autoRotate = true; controls.autoRotateSpeed = .55;

// ---------------- sky dome, table, celestial ----------------
const skyUniforms = {
  topColor: { value: new THREE.Color(0x6d6bb0) },
  bottomColor: { value: new THREE.Color(0xffb169) },
};
const sky = new THREE.Mesh(new THREE.SphereGeometry(110, 24, 16), new THREE.ShaderMaterial({
  uniforms: skyUniforms, side: THREE.BackSide, depthWrite: false, fog: false,
  vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: 'uniform vec3 topColor; uniform vec3 bottomColor; varying vec3 vP; void main(){ float h = clamp(normalize(vP).y * 1.6 + 0.12, 0.0, 1.0); gl_FragColor = vec4(mix(bottomColor, topColor, pow(h, 0.72)), 1.0); }',
}));
scene.add(sky);

const tableMat = std(0x9a6a4a, { rough: 1 });
const table = new THREE.Mesh(new THREE.CircleGeometry(72, 40), tableMat);
table.rotation.x = -Math.PI / 2; table.position.y = -.06; table.receiveShadow = true;
table.material.color.set(0xb07a52);
scene.add(table);

const sunLight = new THREE.DirectionalLight(0xff9a3d, 2.2);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.camera.left = -27; sunLight.shadow.camera.right = 27;
sunLight.shadow.camera.top = 24; sunLight.shadow.camera.bottom = -24;
sunLight.shadow.camera.near = 5; sunLight.shadow.camera.far = 160;
sunLight.shadow.bias = -0.0004; sunLight.shadow.normalBias = .03;
scene.add(sunLight); scene.add(sunLight.target);
const hemi = new THREE.HemisphereLight(0xffd9b0, 0x5d7a44, .55);
scene.add(hemi);

// registry shared by builders
const R = {
  updaters: [], sway: [], lanternLights: [], windowMats: [], smokeSources: [],
  lanternGlow: .85, koiBoost: 0, boatBoost: 0, bellBoost: 0, birdBoost: 0,
};

const refs = buildWorld(scene, R);
const boatRefs = buildBoatsAndKoi(scene, R);
buildPeople(scene, R, refs);
// incense smoke at pagoda burner
if (refs.bellPivot?.parent) R.smokeSources.push({ parent: refs.bellPivot.parent, x: 0, y: 1.05, z: 2.15, s: .5 });

// sun & moon sprites/spheres
const sunMesh = new THREE.Mesh(new THREE.SphereGeometry(2.6, 16, 12),
  new THREE.MeshBasicMaterial({ color: 0xffd27a, transparent: true, fog: false }));
const sunGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffb45e, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
sunGlow.scale.set(26, 26, 1);
scene.add(sunMesh, sunGlow);
const moonMesh = new THREE.Mesh(new THREE.SphereGeometry(1.9, 18, 12),
  new THREE.MeshBasicMaterial({ color: 0xf4ecd8, transparent: true, fog: false }));
const moonGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xcfe0ff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
moonGlow.scale.set(13, 13, 1);
scene.add(moonMesh, moonGlow);

// stars
{
  const n = 700, pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const a = rr(0, Math.PI * 2), e = Math.asin(rr(.06, 1));
    const r = 100;
    pos[i * 3] = Math.cos(a) * Math.cos(e) * r;
    pos[i * 3 + 1] = Math.sin(e) * r;
    pos[i * 3 + 2] = Math.sin(a) * Math.cos(e) * r;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  var starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 1.7, sizeAttenuation: false, transparent: true, opacity: .1, depthWrite: false, fog: false });
  scene.add(new THREE.Points(g, starMat));
}

// drifting miniature clouds
const cloudGroup = new THREE.Group(); scene.add(cloudGroup);
const cloudMats = [];
const clouds = [];
for (let i = 0; i < 6; i++) {
  const cg = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color: 0xfff2e0, roughness: 1, transparent: true, opacity: .88, emissive: 0xffd9b0, emissiveIntensity: .12 });
  cloudMats.push(mat);
  const puffs = 3 + Math.floor(rr(0, 3));
  for (let p = 0; p < puffs; p++) {
    const s = M(new THREE.SphereGeometry(rr(1.1, 2.2), 12, 9), mat, cg, p * rr(1.2, 1.9) - puffs, rr(-.3, .4), rr(-.8, .8), false);
    s.scale.y = .55; s.castShadow = false; s.receiveShadow = false;
  }
  cg.position.set(rr(-55, 55), rr(19, 27), rr(-42, 14));
  cg.scale.setScalar(rr(1.1, 2.1));
  cloudGroup.add(cg);
  clouds.push({ g: cg, speed: rr(.25, .6) });
}

// mist over water
const mistGroup = new THREE.Group(); scene.add(mistGroup);
const mistMats = [];
const mists = [];
for (let i = 0; i < 7; i++) {
  const mat = new THREE.MeshBasicMaterial({ color: 0xfff6e8, transparent: true, opacity: .08, depthWrite: false });
  mistMats.push(mat);
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), mat);
  const p = canalCurve.getPointAt(i / 7 + .02);
  m.position.set(p.x, WATER_Y + .4, p.z);
  m.scale.set(2.6, .32, 1.15); m.rotation.y = rr(0, 3);
  mistGroup.add(m);
  mists.push({ m, base: p.clone(), phase: rr(0, 6.3) });
}

// fireflies / drifting pollen
let fireflyMat, fireflyBase, fireflyPhase;
{
  const n = 230;
  fireflyBase = new Float32Array(n * 3); fireflyPhase = new Float32Array(n);
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const a = rr(0, Math.PI * 2), rad = Math.sqrt(rand()) * .92;
    const x = Math.cos(a) * rad * 17.5, z = Math.sin(a) * rad * 11.5;
    fireflyBase[i * 3] = x; fireflyBase[i * 3 + 1] = rr(1.7, 6); fireflyBase[i * 3 + 2] = z;
    fireflyPhase[i] = rr(0, 6.3);
    pos.set([x, fireflyBase[i * 3 + 1], z], i * 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  fireflyMat = new THREE.PointsMaterial({
    map: glowTex, color: 0xffd977, size: .42, transparent: true, opacity: .5,
    depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true,
  });
  scene.add(new THREE.Points(g, fireflyMat));
  var fireflyGeo = g;
}

// falling petals
const petalMesh = (() => {
  const n = 150;
  const geo = new THREE.CircleGeometry(.055, 6);
  const mat = std(0xf2b8c6, { rough: .7, side: THREE.DoubleSide });
  const inst = new THREE.InstancedMesh(geo, mat, n);
  inst.castShadow = false; inst.receiveShadow = false;
  const trees = [
    { x: -6.2, z: .4, top: ISLAND_Y + 2.9, ground: ISLAND_Y, r: 1.5 },
    { x: -4.5, z: 9.6, top: GROUND_Y + 2.7, ground: GROUND_Y, r: 1.5 },
    { x: 16.3, z: 2.6, top: GROUND_Y + 2.9, ground: GROUND_Y, r: 1.4 },
  ];
  const parts = [];
  const col = new THREE.Color();
  for (let i = 0; i < n; i++) {
    const tr = pick(trees);
    const p = { tr, x: tr.x + rr(-tr.r, tr.r), z: tr.z + rr(-tr.r, tr.r), y: rr(tr.ground + .3, tr.top), vy: rr(.28, .5), ph: rr(0, 6.3), rs: rr(.6, 2.2) };
    if (i % 3 === 2) { p.tr = trees[2]; p.x = p.tr.x + rr(-p.tr.r, p.tr.r); p.z = p.tr.z + rr(-p.tr.r, p.tr.r); }
    parts.push(p);
    inst.setColorAt(i, col.set(pick([0xf2b8c6, 0xf7cfda, 0xe8a0b4, 0xf2d492])));
  }
  scene.add(inst);
  const dummy = new THREE.Object3D();
  R.updaters.push((t, dt) => {
    if (!inst.visible) return;
    parts.forEach((p, i) => {
      p.y -= p.vy * dt;
      p.x += (Math.sin(t * 1.3 + p.ph) * .35 + .22) * dt;
      p.z += Math.cos(t * 1.1 + p.ph) * .3 * dt;
      if (p.y < p.tr.ground + .05) { p.y = p.tr.top + rr(-.3, .3); p.x = p.tr.x + rr(-p.tr.r, p.tr.r); p.z = p.tr.z + rr(-p.tr.r, p.tr.r); }
      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(t * p.rs + p.ph, p.ph * 2, Math.cos(t * p.rs + p.ph) * .8);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
    });
    inst.instanceMatrix.needsUpdate = true;
  });
  return inst;
})();

// chimney / incense smoke sprites
const smokeSprites = [];
for (const src of R.smokeSources) {
  for (let i = 0; i < 6; i++) {
    const mat = new THREE.SpriteMaterial({ map: glowTex, color: 0xd8d3c8, transparent: true, opacity: 0, depthWrite: false });
    const sp = new THREE.Sprite(mat);
    src.parent.add(sp);
    smokeSprites.push({ sp, src, phase: i / 6 });
  }
}
R.updaters.push((t) => {
  for (const s of smokeSprites) {
    const k = (t * .14 + s.phase) % 1;
    const sc = (s.src.s || 1);
    s.sp.position.set(s.src.x + k * .7 * sc, s.src.y + k * 1.7 * sc, s.src.z + Math.sin(k * 6 + s.phase * 9) * .12);
    const sz = (.28 + k * 1.15) * sc;
    s.sp.scale.set(sz, sz, 1);
    s.sp.material.opacity = .32 * (1 - k) * Math.min(1, k * 6);
  }
});

// sky lanterns rising from the village
const skyLanterns = [];
for (let i = 0; i < 9; i++) {
  const g = new THREE.Group();
  const mat = std(pick([0xffc98a, 0xffb0a0, 0xffe3a8]), { emissive: 0xff9a3c, ei: .6, transparent: true, opacity: .95, rough: .6 });
  const body = M(new THREE.SphereGeometry(.3, 10, 8), mat, g, 0, .1, 0, false);
  body.scale.set(1, 1.15, 1); body.castShadow = false;
  M(new THREE.CylinderGeometry(.12, .14, .1, 8), MAT.woodDark, g, 0, -.2, 0, false);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffb45e, transparent: true, opacity: .4, depthWrite: false, blending: THREE.AdditiveBlending }));
  glow.scale.set(1.05, 1.05, 1); g.add(glow);
  scene.add(g);
  skyLanterns.push({
    g, mat, glow, phase: i / 9, dur: rr(24, 34),
    bx: pick([-13, 11, 5, -5, 13]) + rr(-2, 2), bz: pick([3, 8, -9, 9]) + rr(-2, 2),
    drift: rr(.5, 1.1), sway: rr(0, 6.3),
  });
}
R.updaters.push((t) => {
  for (const L of skyLanterns) {
    const k = ((t / L.dur) + L.phase) % 1;
    const fade = Math.sin(Math.min(k * 1.15, 1) * Math.PI);
    L.g.position.set(
      L.bx + k * 9 * L.drift + Math.sin(t * .7 + L.sway) * .5,
      2 + k * 15,
      L.bz + Math.cos(t * .5 + L.sway) * .7 + k * 3);
    L.g.rotation.y = t * .2 + L.sway;
    L.mat.opacity = .95 * fade;
    L.mat.emissiveIntensity = .25 + (R.lanternGlow ?? .8) * .55;
    L.glow.material.opacity = .3 * fade * (R.lanternGlow ?? .8);
  }
});

// birds circling the pagoda
const birds = [];
for (let i = 0; i < 6; i++) {
  const g = new THREE.Group();
  const mat = std(pick([0x3a3f4a, 0x5d4a3a, 0x2f3a4a]), { rough: .9 });
  const body = M(new THREE.SphereGeometry(.14, 8, 6), mat, g, 0, 0, 0, false);
  body.scale.set(.8, .7, 1.9); body.castShadow = false;
  M(new THREE.SphereGeometry(.09, 7, 6), mat, g, 0, .03, .26, false);
  const beak = M(new THREE.ConeGeometry(.03, .12, 5), std(0xe88a2e, { rough: .6 }), g, 0, .02, .38, false);
  beak.rotation.x = Math.PI / 2;
  const wingGeo = new THREE.BoxGeometry(.62, .015, .2); wingGeo.translate(.31, 0, 0);
  const wl = new THREE.Group(); wl.position.set(-.08, .06, 0); g.add(wl);
  const wr = new THREE.Group(); wr.position.set(.08, .06, 0); g.add(wr);
  const wlm = M(wingGeo, mat, wl, 0, 0, 0, false); wlm.scale.x = -1;
  const wrm = M(wingGeo, mat, wr, 0, 0, 0, false);
  const tail = M(new THREE.BoxGeometry(.16, .015, .2), mat, g, 0, .02, -.3, false);
  g.scale.setScalar(.8);
  scene.add(g);
  birds.push({ g, wl, wr, r: rr(6, 11), h: rr(7.5, 11), speed: rr(.05, .09) * (rand() < .5 ? 1 : -1), phase: rr(0, 6.3), flap: rr(6, 9) });
}
R.updaters.push((t, dt) => {
  const boost = 1 + (R.birdBoost || 0) * 2.4;
  for (const b of birds) {
    const a = t * b.speed * boost + b.phase;
    const px = -3.4 + Math.cos(a) * b.r, pz = -2.4 + Math.sin(a) * b.r;
    const py = b.h + Math.sin(t * .9 + b.phase) * .5 + (R.birdBoost || 0) * 2.2;
    b.g.position.set(px, py, pz);
    const a2 = a + .05 * Math.sign(b.speed);
    b.g.lookAt(-3.4 + Math.cos(a2) * b.r, py, -2.4 + Math.sin(a2) * b.r);
    b.g.rotateZ(Math.sign(b.speed) * .32);
    const flap = Math.sin(t * b.flap + b.phase * 3) * .75;
    b.wr.rotation.z = flap; b.wl.rotation.z = -flap;
  }
  R.birdBoost = Math.max(0, (R.birdBoost || 0) - dt * .35);
});

// butterflies + dragonfly
const flutterers = [];
const flutterCenters = [[-6, 1], [6.5, -2.5], [11, -6], [-12, 5], [3, 9.5], [13, 5.5]];
for (let i = 0; i < 7; i++) {
  const g = new THREE.Group();
  const col = pick([0xf28c3c, 0xf7f2e6, 0xb47ae8, 0xe86a9a]);
  const wm = std(col, { rough: .6, side: THREE.DoubleSide, transparent: true, opacity: .92 });
  const wg = new THREE.PlaneGeometry(.17, .13); wg.translate(.085, 0, 0);
  const wl = new THREE.Group(); g.add(wl);
  const wr = new THREE.Group(); g.add(wr);
  const lm = M(wg, wm, wl, 0, 0, 0, false); lm.scale.x = -1; lm.rotation.x = -Math.PI / 2;
  const rm = M(wg, wm, wr, 0, 0, 0, false); rm.rotation.x = -Math.PI / 2;
  M(new THREE.SphereGeometry(.025, 6, 5), MAT.black, g, 0, 0, .03, false).scale.set(1, 1, 2.2);
  g.traverse((o) => { o.castShadow = false; });
  scene.add(g);
  const c = pick(flutterCenters);
  flutterers.push({
    g, wl, wr, cx: c[0], cz: c[1], cy: (Math.abs(c[0]) < 9.5 && Math.abs(c[1]) < 6) ? ISLAND_Y : GROUND_Y,
    r: rr(1.1, 2.2), a: rr(.25, .45), b: rr(.3, .6), phase: rr(0, 6.3),
  });
}
function flutterPos(f, t) {
  return V3(
    f.cx + Math.sin(t * f.a + f.phase) * f.r + Math.sin(t * .9 + f.phase) * .3,
    f.cy + 1.1 + Math.sin(t * 1.7 + f.phase * 2) * .45,
    f.cz + Math.cos(t * f.b + f.phase) * f.r * .8);
}
R.updaters.push((t) => {
  for (const f of flutterers) {
    const p = flutterPos(f, t), pn = flutterPos(f, t + .12);
    f.g.position.copy(p); f.g.lookAt(pn.x, p.y, pn.z);
    const flap = Math.sin(t * 17 + f.phase * 7) * .95;
    f.wr.rotation.z = flap; f.wl.rotation.z = -flap;
  }
});

// ---------------- moods ----------------
function moodDef(o) {
  return {
    skyTop: new THREE.Color(o.skyTop), skyBottom: new THREE.Color(o.skyBottom),
    fog: new THREE.Color(o.fog), fogNear: o.fogNear, fogFar: o.fogFar,
    sunColor: new THREE.Color(o.sunColor), sunInt: o.sunInt,
    hemiSky: new THREE.Color(o.hemiSky), hemiGround: new THREE.Color(o.hemiGround), hemiInt: o.hemiInt,
    exposure: o.exposure, lantern: o.lantern, stars: o.stars, sunVis: o.sunVis, moonVis: o.moonVis,
    celestial: V3(...o.celestial), table: new THREE.Color(o.table), cloud: new THREE.Color(o.cloud),
    mist: o.mist, firefly: o.firefly,
  };
}
const MOODS = {
  dawn: moodDef({ skyTop: 0x7ea8d8, skyBottom: 0xf6c9a8, fog: 0xeec09e, fogNear: 45, fogFar: 120, sunColor: 0xffb37a, sunInt: 1.9, hemiSky: 0xcfe0f2, hemiGround: 0x6d7a52, hemiInt: .7, exposure: 1.0, lantern: .55, stars: .08, sunVis: 1, moonVis: 0, celestial: [52, 14, -30], table: 0xc08a5e, cloud: 0xffe8dc, mist: .16, firefly: .35 }),
  day: moodDef({ skyTop: 0x5fb4f0, skyBottom: 0xd9f2e8, fog: 0xcfe8dd, fogNear: 70, fogFar: 160, sunColor: 0xfff2d0, sunInt: 2.7, hemiSky: 0xbfe3ff, hemiGround: 0x6d8a52, hemiInt: 1.0, exposure: 1.05, lantern: .14, stars: 0, sunVis: 1, moonVis: 0, celestial: [26, 62, 18], table: 0xb08a5e, cloud: 0xffffff, mist: .04, firefly: .08 }),
  golden: moodDef({ skyTop: 0x7d7fc0, skyBottom: 0xffc98a, fog: 0xf2b47e, fogNear: 60, fogFar: 145, sunColor: 0xff9a3d, sunInt: 2.6, hemiSky: 0xffd9b0, hemiGround: 0x5d7a44, hemiInt: .8, exposure: 1.12, lantern: .85, stars: .14, sunVis: 1, moonVis: 0, celestial: [-58, 13, 26], table: 0xc98d5f, cloud: 0xffdcbc, mist: .09, firefly: .6 }),
  night: moodDef({ skyTop: 0x050d26, skyBottom: 0x1b2a52, fog: 0x13233f, fogNear: 48, fogFar: 125, sunColor: 0x9fb8ff, sunInt: .55, hemiSky: 0x39507e, hemiGround: 0x1e2e22, hemiInt: .28, exposure: .92, lantern: 1.3, stars: 1, sunVis: 0, moonVis: 1, celestial: [38, 52, -34], table: 0x4a3d34, cloud: 0x5a6d94, mist: .13, firefly: 1 }),
};
let moodKey = 'golden';
let cur = {
  skyTop: MOODS.golden.skyTop.clone(), skyBottom: MOODS.golden.skyBottom.clone(), fog: MOODS.golden.fog.clone(),
  fogNear: MOODS.golden.fogNear, fogFar: MOODS.golden.fogFar, sunColor: MOODS.golden.sunColor.clone(),
  sunInt: MOODS.golden.sunInt, hemiSky: MOODS.golden.hemiSky.clone(), hemiGround: MOODS.golden.hemiGround.clone(),
  hemiInt: MOODS.golden.hemiInt, exposure: MOODS.golden.exposure, lantern: MOODS.golden.lantern,
  stars: MOODS.golden.stars, sunVis: MOODS.golden.sunVis, moonVis: MOODS.golden.moonVis,
  celestial: MOODS.golden.celestial.clone(), table: MOODS.golden.table.clone(), cloud: MOODS.golden.cloud.clone(),
  mist: MOODS.golden.mist, firefly: MOODS.golden.firefly,
};
function applyMood(dt, t) {
  const target = MOODS[moodKey];
  const f = 1 - Math.exp(-dt * 2.0);
  for (const k of ['skyTop', 'skyBottom', 'fog', 'sunColor', 'hemiSky', 'hemiGround', 'table', 'cloud']) cur[k].lerp(target[k], f);
  for (const k of ['fogNear', 'fogFar', 'sunInt', 'hemiInt', 'exposure', 'lantern', 'stars', 'sunVis', 'moonVis', 'mist', 'firefly']) cur[k] += (target[k] - cur[k]) * f;
  cur.celestial.lerp(target.celestial, f);
  R.lanternGlow = cur.lantern;
  skyUniforms.topColor.value.copy(cur.skyTop);
  skyUniforms.bottomColor.value.copy(cur.skyBottom);
  scene.fog.color.copy(cur.fog); scene.fog.near = cur.fogNear; scene.fog.far = cur.fogFar;
  sunLight.color.copy(cur.sunColor); sunLight.intensity = cur.sunInt;
  sunLight.position.copy(cur.celestial).multiplyScalar(.55);
  hemi.color.copy(cur.hemiSky); hemi.groundColor.copy(cur.hemiGround); hemi.intensity = cur.hemiInt;
  renderer.toneMappingExposure = cur.exposure;
  tableMat.color.copy(cur.table);
  sunMesh.position.copy(cur.celestial); sunGlow.position.copy(cur.celestial);
  sunMesh.material.opacity = cur.sunVis; sunGlow.material.opacity = cur.sunVis * .8;
  const moonPos = cur.celestial.clone().add(V3(10, 7, -6));
  moonMesh.position.copy(moonPos); moonGlow.position.copy(moonPos);
  moonMesh.material.opacity = cur.moonVis; moonGlow.material.opacity = cur.moonVis * .55;
  starMat.opacity = cur.stars * (0.85 + Math.sin(t * 1.7) * .15);
  fireflyMat.opacity = cur.firefly * (0.35 + (R.lanternGlow) * .5) * (0.8 + Math.sin(t * 2.3) * .2);
  for (const m of cloudMats) { m.color.copy(cur.cloud); m.emissive.copy(cur.cloud).multiplyScalar(.4); }
  for (const m of mistMats) m.opacity = cur.mist * .85;
  for (const m of R.windowMats) m.emissiveIntensity = cur.lantern * .95;
  for (const e of R.lanternLights) {
    const off = e.group && e.group.userData && e.group.userData.on === false;
    e.light.intensity = off ? 0 : e.base * cur.lantern * 2.3 * (1 + Math.sin(t * 9 + e.base) * .05);
  }
}

// ---------------- camera views ----------------
const VIEWS = {
  overview: { pos: V3(25, 19, 28), tgt: V3(0, 1.6, 0) },
  pagoda: { pos: V3(7, 6.5, 8.5), tgt: V3(-3.4, 4.2, -2.4) },
  bridge: { pos: V3(-7.5, 6.5, 15), tgt: V3(.2, 2.2, 7.1) },
  zen: { pos: V3(2.5, 6.5, 11.5), tgt: V3(4.2, 1.9, 2.9) },
  pond: { pos: V3(18.5, 7.5, -8.5), tgt: V3(11.6, 1.2, .6) },
  falls: { pos: V3(-7.5, 5.2, .5), tgt: V3(-12.9, 2.2, -5.9) },
};
let camAnim = null;
const easeInOut = (x) => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
function flyTo(view) {
  camAnim = {
    t: 0, dur: 1.6, fp: camera.position.clone(), tp: view.pos.clone(),
    ft: controls.target.clone(), tt: view.tgt.clone(),
  };
  controls.autoRotate = false; syncOrbitBtn();
}

// ---------------- UI ----------------
const orbitBtn = document.getElementById('toggle-orbit');
function syncOrbitBtn() { orbitBtn.classList.toggle('on', controls.autoRotate); }
document.querySelectorAll('[data-mood]').forEach((b) => b.addEventListener('click', () => {
  moodKey = b.dataset.mood;
  document.querySelectorAll('[data-mood]').forEach((x) => x.classList.toggle('active', x === b));
}));
document.querySelectorAll('[data-view]').forEach((b) => b.addEventListener('click', () => {
  document.querySelectorAll('[data-view]').forEach((x) => x.classList.toggle('active', x === b));
  flyTo(VIEWS[b.dataset.view]);
}));
orbitBtn.addEventListener('click', () => { controls.autoRotate = !controls.autoRotate; syncOrbitBtn(); });
const petalsBtn = document.getElementById('toggle-petals');
petalsBtn.addEventListener('click', () => {
  petalMesh.visible = !petalMesh.visible;
  for (const f of flutterers) f.g.visible = petalMesh.visible;
  petalsBtn.classList.toggle('on', petalMesh.visible);
});
let soundOn = true;
const soundBtn = document.getElementById('toggle-sound');
soundBtn.addEventListener('click', () => { soundOn = !soundOn; soundBtn.classList.toggle('on', soundOn); });
controls.addEventListener('start', () => { camAnim = null; if (controls.autoRotate) { controls.autoRotate = false; syncOrbitBtn(); } });

const toastEl = document.getElementById('toast');
let toastTimer = null;
function toast(text) {
  toastEl.textContent = text;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
}

// ---------------- procedural audio chimes ----------------
let audioCtx = null;
function ensureAudio() {
  if (!audioCtx) { try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } }
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}
function chime(high = false) {
  if (!soundOn) return;
  const ctx = ensureAudio(); if (!ctx) return;
  const notes = high ? [1046, 1174, 1318, 1568] : [523, 587, 659, 784, 880];
  const f = pick(notes);
  const t0 = ctx.currentTime;
  for (const [mult, gain] of [[1, .16], [2, .05], [2.99, .02]]) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.value = f * mult;
    g.gain.setValueAtTime(gain, t0);
    g.gain.exponentialRampToValueAtTime(.0001, t0 + 1.4);
    o.connect(g).connect(ctx.destination);
    o.start(t0); o.stop(t0 + 1.5);
  }
}
function splashSound() {
  if (!soundOn) return;
  const ctx = ensureAudio(); if (!ctx) return;
  const t0 = ctx.currentTime;
  const len = ctx.sampleRate * .35;
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource(); src.buffer = buf;
  const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 900; bp.Q.value = .8;
  const g = ctx.createGain(); g.gain.setValueAtTime(.12, t0); g.gain.exponentialRampToValueAtTime(.0001, t0 + .35);
  src.connect(bp).connect(g).connect(ctx.destination); src.start(t0);
}
function knockSound() {
  if (!soundOn) return;
  const ctx = ensureAudio(); if (!ctx) return;
  const t0 = ctx.currentTime;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = 'triangle'; o.frequency.setValueAtTime(220, t0); o.frequency.exponentialRampToValueAtTime(90, t0 + .12);
  g.gain.setValueAtTime(.18, t0); g.gain.exponentialRampToValueAtTime(.0001, t0 + .18);
  o.connect(g).connect(ctx.destination); o.start(t0); o.stop(t0 + .2);
  chime(true);
}
function bellSound() {
  if (!soundOn) return;
  const ctx = ensureAudio(); if (!ctx) return;
  const t0 = ctx.currentTime;
  for (const [f, gain, dec] of [[392, .2, 2.4], [1176, .06, 1.6], [1568, .03, 1.1]]) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.value = f;
    g.gain.setValueAtTime(gain, t0); g.gain.exponentialRampToValueAtTime(.0001, t0 + dec);
    o.connect(g).connect(ctx.destination); o.start(t0); o.stop(t0 + dec + .1);
  }
}

// ---------------- interaction (raycast) ----------------
const raycaster = new THREE.Raycaster();
const pointerNDC = new THREE.Vector2();
const tooltipEl = document.getElementById('tooltip');
let pointerClient = { x: 0, y: 0 }, pointerMoved = false, elapsed = 0;

// expanding ripple rings pool
const ripplePool = [];
for (let i = 0; i < 24; i++) {
  const m = new THREE.Mesh(new THREE.RingGeometry(.3, .37, 36),
    new THREE.MeshBasicMaterial({ color: 0xeafcff, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }));
  m.rotation.x = -Math.PI / 2; m.visible = false; scene.add(m);
  ripplePool.push({ m, t0: -10 });
}
function spawnRipple(point) {
  const r = ripplePool.find((x) => elapsed - x.t0 > 1.7) || ripplePool[0];
  r.t0 = elapsed;
  r.m.visible = true;
  r.m.position.set(point.x, WATER_Y + .07, point.z);
}
const interactiveRoots = [];
scene.traverse((o) => { if (o.userData && o.userData.action) interactiveRoots.push(o); });

function findAction(obj) {
  let o = obj;
  while (o) { if (o.userData && o.userData.action) return o; o = o.parent; }
  return null;
}
function castAt(cx, cy) {
  pointerNDC.set((cx / innerWidth) * 2 - 1, -(cy / innerHeight) * 2 + 1);
  raycaster.setFromCamera(pointerNDC, camera);
  const hits = raycaster.intersectObjects(interactiveRoots, true);
  if (!hits.length) return null;
  const root = findAction(hits[0].object);
  return root ? { root, point: hits[0].point } : null;
}

const WATER_PHRASES = ['The koi scatter, then drift back — curious little things.', 'Ripples carry your message to the far bank.', 'Somewhere below, a turtle approves.'];
let downInfo = null;
renderer.domElement.addEventListener('pointerdown', (e) => { downInfo = { x: e.clientX, y: e.clientY, t: performance.now() }; });
renderer.domElement.addEventListener('pointerup', (e) => {
  if (!downInfo) return;
  const moved = Math.hypot(e.clientX - downInfo.x, e.clientY - downInfo.y);
  const dtMs = performance.now() - downInfo.t;
  downInfo = null;
  if (moved > 6 || dtMs > 450) return;
  const hit = castAt(e.clientX, e.clientY);
  if (!hit) return;
  const { root, point } = hit;
  const a = root.userData.action;
  if (a === 'water') {
    spawnRipple(point); R.koiBoost = 1; splashSound();
    toast(pick(WATER_PHRASES));
  } else if (a === 'person') {
    root.userData.waveUntil = elapsed + 2.4;
    chime();
    toast(root.userData.phrase || 'Hello!');
  } else if (a === 'lantern') {
    root.userData.on = root.userData.on === false ? true : false;
    chime(true);
    toast(root.userData.on ? 'The lantern flickers on.' : 'The lantern goes dark — click again to relight it.');
  } else if (a === 'boat') {
    R.boatBoost = 1; knockSound();
    toast('The boatman waves — and rows a little faster!');
    spawnRipple(root.position.clone());
  } else if (a === 'landmark') {
    const label = root.userData.label || '';
    if (/Pagoda|南北阁/.test(label)) { R.bellBoost = 1; R.birdBoost = 1; bellSound(); toast('🔔 The pagoda bell rings — swallows scatter!'); }
    else if (/Waterfall/.test(label)) { splashSound(); toast('💧 The waterfall keeps its own time.'); }
    else if (/crane/i.test(label)) { chime(true); toast('The crane inclines its head, very slowly.'); }
    else { chime(); toast(label.replace(/^[^\w\u4e00-\u9fff]+/, '')); }
  }
});
renderer.domElement.addEventListener('pointermove', (e) => {
  pointerClient = { x: e.clientX, y: e.clientY };
  pointerMoved = true;
});

// ---------------- resize / main loop ----------------
addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

// URL params: ?view=pagoda&mood=night&still=1 (handy for sharing a moment)
{
  const q = new URLSearchParams(location.search);
  if (q.has('mood') && MOODS[q.get('mood')]) {
    moodKey = q.get('mood');
    document.querySelectorAll('[data-mood]').forEach((x) => x.classList.toggle('active', x.dataset.mood === moodKey));
    // snap current mood to target for instant framing
    const t = MOODS[moodKey];
    for (const k of ['skyTop', 'skyBottom', 'fog', 'sunColor', 'hemiSky', 'hemiGround', 'table', 'cloud']) cur[k].copy(t[k]);
    for (const k of ['fogNear', 'fogFar', 'sunInt', 'hemiInt', 'exposure', 'lantern', 'stars', 'sunVis', 'moonVis', 'mist', 'firefly']) cur[k] = t[k];
    cur.celestial.copy(t.celestial);
  }
  if (q.has('view') && VIEWS[q.get('view')]) {
    const v = VIEWS[q.get('view')];
    camera.position.copy(v.pos); controls.target.copy(v.tgt);
    document.querySelectorAll('[data-view]').forEach((x) => x.classList.toggle('active', x.dataset.view === q.get('view')));
  }
  if (q.has('still')) { controls.autoRotate = false; syncOrbitBtn(); }
}

const clock = new THREE.Clock();
let loaderDone = false;
function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), .05);
  const t = clock.elapsedTime;
  elapsed = t;

  for (let i = 0; i < R.updaters.length; i++) {
    try { R.updaters[i](t, dt); }
    catch (e) { if (!R._updErr) R._updErr = new Set(); if (!R._updErr.has(i)) { R._updErr.add(i); console.error('updater', i, e); } }
  }
  for (const s of R.sway) {
    if (!s.amp) continue;
    s.obj.rotation.z = s.bz + Math.sin(t * s.speed + s.phase) * s.amp;
    s.obj.rotation.x = s.bx + Math.cos(t * s.speed * .83 + s.phase) * s.amp * .6;
  }
  // clouds drift
  for (const c of clouds) {
    c.g.position.x += dt * c.speed;
    if (c.g.position.x > 70) c.g.position.x = -70;
  }
  // mist drift along canal
  for (const mi of mists) {
    mi.m.position.x = mi.base.x + Math.sin(t * .07 + mi.phase) * 1.3;
    mi.m.position.z = mi.base.z + Math.cos(t * .06 + mi.phase) * 1.1;
    mi.m.rotation.y += dt * .02;
  }
  // fireflies wander
  {
    const pos = fireflyGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const ph = fireflyPhase[i];
      pos.array[i * 3] = fireflyBase[i * 3] + Math.sin(t * .4 + ph) * .5;
      pos.array[i * 3 + 1] = fireflyBase[i * 3 + 1] + Math.sin(t * .7 + ph * 2) * .35;
      pos.array[i * 3 + 2] = fireflyBase[i * 3 + 2] + Math.cos(t * .33 + ph) * .5;
    }
    pos.needsUpdate = true;
  }
  // ripple rings
  for (const r of ripplePool) {
    const k = (elapsed - r.t0) / 1.7;
    if (k >= 1) { r.m.visible = false; continue; }
    const s = .6 + k * 3.6;
    r.m.scale.set(s, s, s);
    r.m.material.opacity = .85 * (1 - k);
  }

  if (camAnim) {
    camAnim.t += dt / camAnim.dur;
    const k = easeInOut(Math.min(camAnim.t, 1));
    camera.position.lerpVectors(camAnim.fp, camAnim.tp, k);
    controls.target.lerpVectors(camAnim.ft, camAnim.tt, k);
    if (camAnim.t >= 1) camAnim = null;
  }
  controls.update();
  applyMood(dt, t);

  // hover tooltip (once per frame max)
  if (pointerMoved) {
    pointerMoved = false;
    const hit = castAt(pointerClient.x, pointerClient.y);
    if (hit) {
      tooltipEl.textContent = hit.root.userData.label || '';
      tooltipEl.style.left = pointerClient.x + 'px';
      tooltipEl.style.top = pointerClient.y + 'px';
      tooltipEl.classList.add('show');
      renderer.domElement.style.cursor = 'pointer';
    } else {
      tooltipEl.classList.remove('show');
      renderer.domElement.style.cursor = 'grab';
    }
  }

  renderer.render(scene, camera);
  if (!loaderDone) {
    loaderDone = true;
    document.getElementById('loader').classList.add('done');
    setTimeout(() => toast('Welcome to 南北阁 — drag to look around, and click anything that catches your eye. 🏮'), 700);
  }
}
animate();
