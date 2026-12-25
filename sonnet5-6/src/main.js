// 微缩中华 · The Miniature Chinese World — by 南北阁
// Boots the renderer, builds the diorama step by step, runs the clock and
// the camera modes, and wires up taps, tours, boat rides and sound.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { initMaterials, MAT, U } from './materials.js';
import { buildHeightGrid, buildTerrainMesh, buildWaterData, buildTray, buildDesk, buildTerraces, getH, groundY } from './terrain.js';
import { buildWater, buildWaterfall, WU, addRipple } from './water.js';
import { buildArchitecture, plaqueTexture } from './architecture.js';
import { buildVegetation } from './vegetation.js';
import { People, populate, Boat, sampanRoute, KoiSchool, Cranes, Ducks, buildCreatures, buildKite, Washer, sampanGeo, dragonGeo, buildRoute } from './life.js';
import { Effects } from './effects.js';
import { buildDeskProps } from './props.js';
import { buildSky, TimeOfDay, SU } from './sky.js';
import { Post } from './post.js';
import { SoundScape } from './audio.js';
import { UI } from './ui.js';
import { LAKE, POND, POOL, WATERFALL, TRAY } from './layout.js';
import { clamp, lerp, smoothstep, rng } from './util.js';

const params = new URLSearchParams(location.search);
const TEST = params.has('test');
const coarse = matchMedia('(pointer: coarse)').matches;
const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || (coarse && Math.min(screen.width, screen.height) < 900);
const quality = params.has('q') ? +params.get('q') : isMobile ? 0.65 : 1;

const ui = new UI({
  setTime: (h, jump) => { app.hours = h; if (jump) app.playing = app.playing; },
  togglePlay: () => { app.playing = !app.playing; ui.setPlaying(app.playing); },
  tour: () => (app.mode === 'tour' ? exitMode() : startTour()),
  ride: () => rideNext(),
  followRandom: () => { const w = app.walkers[Math.floor(Math.random() * app.walkers.length)]; startFollow(w); },
  follow: (p) => startFollow(p),
  festival: () => festival(),
  sound: () => toggleSound(),
  exitMode: () => exitMode(),
});

const app = { hours: 16.6, playing: true, speed: 1 / 25, mode: 'orbit', follow: null, t: 0, walkers: [], ready: false };
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));

// ---------------------------------------------------------------- renderer
const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false, preserveDrawingBuffer: TEST });
const maxPR = isMobile ? Math.min(devicePixelRatio, 1.6) : Math.min(devicePixelRatio, 2);
let pixelRatio = params.has('pr') ? +params.get('pr') : maxPR;
renderer.setPixelRatio(pixelRatio);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.NoToneMapping;

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xcccccc, 95, 290);
const camera = new THREE.PerspectiveCamera(34, innerWidth / innerHeight, 0.3, 3000);
const VIEWS = {
  hero: { pos: [36, 27, 44], tgt: [2, 1.6, 1.5] },
  pavilion: { pos: [11.5, 5.5, 11], tgt: [3, 4.2, -1.5] },
  town: { pos: [-2.5, 6.5, 4], tgt: [-11, 1.2, -5] },
  lake: { pos: [20, 4.8, 24], tgt: [11, 0.6, 12] },
  garden: { pos: [-5, 9, 24], tgt: [-14.5, 1, 13] },
  pagoda: { pos: [24, 9, 0], tgt: [15, 6, -9.5] },
  falls: { pos: [-9.6, 4.0, -5.0], tgt: [-8, 3.2, -15] },
  desk: { pos: [78, 46, 76], tgt: [0, -1, 0] },
  bamboo: { pos: [-17, 4, 4], tgt: [-24.5, 1.5, -1] },
  terraces: { pos: [14, 7, 8], tgt: [23, 2, 0] },
  top: { pos: [0.1, 85, 12], tgt: [0, 0, 0] },
};
// On tall phone screens pull the camera back so the whole tray fits.
function viewFor(name) {
  const v = VIEWS[name];
  const asp = innerWidth / innerHeight;
  const k = asp < 1 ? clamp(0.95 / asp, 1, 1.9) : 1;
  const t = new THREE.Vector3(...v.tgt), p = new THREE.Vector3(...v.pos);
  p.sub(t).multiplyScalar(name === 'hero' || name === 'desk' || name === 'top' ? k : Math.sqrt(k)).add(t);
  return { pos: p.toArray(), tgt: v.tgt };
}
const v0 = viewFor('hero');
camera.position.set(...v0.pos);
const controls = new OrbitControls(camera, canvas);
controls.target.set(...v0.tgt);
controls.enableDamping = true; controls.dampingFactor = 0.07;
controls.minDistance = 4; controls.maxDistance = 140; controls.maxPolarAngle = 1.43;
controls.screenSpacePanning = false; controls.zoomSpeed = 0.9; controls.rotateSpeed = 0.6; controls.panSpeed = 0.8;
controls.update();

const sun = new THREE.DirectionalLight(0xffffff, 3);
sun.castShadow = true;
const sm = isMobile ? 1024 : 2048;
sun.shadow.mapSize.set(sm, sm);
Object.assign(sun.shadow.camera, { left: -44, right: 44, top: 44, bottom: -44, near: 1, far: 190 });
sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.035; sun.shadow.radius = 2;
scene.add(sun, sun.target);

const hasHalf = renderer.extensions.has('EXT_color_buffer_float') || renderer.extensions.has('EXT_color_buffer_half_float');
const post = new Post(renderer, { msaa: isMobile ? 2 : 4, taps: isMobile ? 12 : 22 });
if (!hasHalf) { post.sceneRT.texture.type = THREE.UnsignedByteType; post.dofRT.texture.type = THREE.UnsignedByteType; }

function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setPixelRatio(pixelRatio);
  renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.updateProjectionMatrix();
  post.setSize(Math.floor(w * pixelRatio), Math.floor(h * pixelRatio));
}
addEventListener('resize', resize);
resize();

// ---------------------------------------------------------------- build
let tod, effects, people, boats = [], dragon, kois = [], cranes, ducks, creatures = [], kite, water, plaque, nightLights = [], fishLine, catchFish, jumper, foodPts, deskProps;
const world = { camPos: new THREE.Vector3(), night: 0, twilight: 0, wind: 1, events: [], food: null, kite: null, fishLine: null, cloudColor: new THREE.Color(), mistColor: new THREE.Color(), pointScale: 300, hours: 17, near: 0.5, fallDist: 30 };
const secretMeshes = [], boatMeshes = [];

async function build() {
  const step = async (label, pct) => { ui.setLoader(label, pct); await nextFrame(); };
  await step('Grinding ink…', 0.04);
  initMaterials();
  await step('Raising karst mountains…', 0.1);
  buildHeightGrid();
  const terrain = buildTerrainMesh(isMobile ? 160 : 210);
  scene.add(terrain);
  const terraces = buildTerraces();
  scene.add(terraces.mesh);
  scene.add(buildTray());
  scene.add(buildDesk());
  await step('Filling the river and the lake…', 0.24);
  water = buildWater(buildWaterData());
  scene.add(water, buildWaterfall());
  await step('Raising pavilions and bridges…', 0.36);
  const arch = buildArchitecture(scene);
  const mk = (bag, m) => { const mesh = new THREE.Mesh(bag.build(), m); mesh.castShadow = true; mesh.receiveShadow = true; scene.add(mesh); return mesh; };
  mk(arch.bag, MAT.world); mk(arch.roofs, MAT.worldDS); mk(arch.glaze, MAT.glaze);
  for (const p of arch.extras.plaques) {
    const tex = plaqueTexture(p.text, true);
    plaque = new THREE.Mesh(new THREE.PlaneGeometry(p.w, p.h), new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: 0.15, roughness: 0.5 }));
    plaque.position.copy(p.pos);
    scene.add(plaque);
  }
  // Warm point lights that wake up at dusk.
  const lights = arch.lights.sort((a, b) => b.power - a.power).slice(0, isMobile ? 4 : 6);
  lights.forEach((l, i) => {
    const pl = new THREE.PointLight(l.color, 0, 11, 1.8);
    pl.position.copy(l.pos); pl.userData.power = l.power;
    scene.add(pl); nightLights.push(pl);
    WU.uLightPos.value[i].copy(l.pos); WU.uLightCol.value[i].set(l.color).multiplyScalar(l.power);
  });
  await step('Planting pines, willows and bamboo…', 0.52);
  const veg = buildVegetation(quality, terraces.rice);
  for (const m of veg.meshes) scene.add(m);
  await step('Waking the villagers…', 0.66);
  people = new People(120);
  for (const m of people.meshes) scene.add(m);
  // Boats.
  const route = sampanRoute();
  const sg = sampanGeo();
  for (let k = 0; k < 3; k++) {
    const m = new THREE.Mesh(sg, MAT.worldDS); m.castShadow = true; m.receiveShadow = true;
    scene.add(m); boatMeshes.push(m);
    const b = new Boat(m, route, (route.len * k) / 3 + 3, 0.5 + k * 0.03, { phase: k * 2 });
    m.userData.boat = b; boats.push(b);
  }
  const dr = [];
  for (let i = 0; i < 28; i++) { const a = (i / 28) * Math.PI * 2; dr.push([11 + Math.cos(a) * 5.2, 15.2 + Math.sin(a) * 2.2]); }
  const dm = new THREE.Mesh(dragonGeo(), MAT.world); dm.castShadow = true; dm.receiveShadow = true;
  scene.add(dm); boatMeshes.push(dm);
  dragon = new Boat(dm, buildRoute(dr, true, 500), 0, 1.25, { kind: 'dragon', deck: 0.12, phase: 1 });
  dm.userData.boat = dragon; boats.push(dragon);
  app.walkers = populate(people, { sampans: boats.slice(0, 3), dragon });
  const ws = arch.extras.decorations.washSteps;
  if (ws) {
    const fx = Math.sin(ws.face), fz = Math.cos(ws.face);
    people.add({ activity: new Washer(ws.wx, ws.wz, ws.face, 'washing clothes in the canal', 0.03), hat: 'hair', robe: 0x2f4f86 });
    people.add({ activity: new Washer(ws.wx - fz * 0.45, ws.wz + fx * 0.45, ws.face, 'rinsing vegetables and chatting', 0.03), hat: 'hat', robe: 0xb85a3a });
  }
  people.finalize();
  // Koi, birds, creatures, kite.
  const kc = [0xffffff, 0xffb070, 0xffd890, 0xffffff, 0xff8a50];
  kois.push(new KoiSchool(POND.x, POND.z, POND.r * 0.72, 16, 3, kc));
  kois.push(new KoiSchool(8.8, 11.6, 3.2, 18, 7, kc));
  for (const k of kois) scene.add(k.bodyMesh, k.tailMesh);
  cranes = new Cranes(7); scene.add(cranes.body, cranes.wings);
  ducks = new Ducks(); for (const m of ducks.meshes) scene.add(m);
  creatures = buildCreatures();
  for (const c of creatures) { scene.add(c.obj); c.obj.traverse((o) => { if (o.isMesh && o.userData.secret) secretMeshes.push(o); }); }
  kite = buildKite(); world.kite = kite; scene.add(kite.group, kite.tail, kite.string);
  // Fishing line, a fish on the hook, a jumping carp, koi food.
  fishLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), new THREE.LineBasicMaterial({ color: 0xdddddd, transparent: true, opacity: 0.7 }));
  scene.add(fishLine);
  const fishGeo = new THREE.SphereGeometry(1, 10, 6).scale(0.05, 0.035, 0.14);
  catchFish = new THREE.Mesh(fishGeo, new THREE.MeshStandardMaterial({ color: 0xd8dde0, metalness: 0.6, roughness: 0.3 }));
  catchFish.visible = false; scene.add(catchFish);
  jumper = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 6).scale(0.08, 0.06, 0.22), new THREE.MeshStandardMaterial({ color: 0xff7a2a, roughness: 0.4 }));
  jumper.visible = false; jumper.castShadow = true; scene.add(jumper);
  foodPts = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(24 * 3), 3)), new THREE.PointsMaterial({ color: 0xc8a060, size: 0.05 }));
  foodPts.visible = false; scene.add(foodPts);
  await step('Hanging lanterns and clouds…', 0.8);
  deskProps = buildDeskProps();
  scene.add(deskProps.group);
  effects = new Effects(scene, { blossoms: veg.info.blossoms, quality, teacup: deskProps.steamSrc, incense: arch.extras.incense });
  const sky = buildSky(); scene.add(sky);
  tod = new TimeOfDay(renderer, scene, sun, sky);
  const startH = params.has('h') ? +params.get('h') : app.hours;
  app.hours = startH;
  tod.set(app.hours, 0, true);
  await step('Painting the sky…', 0.92);
  // Compile shaders while the loader is still up.
  renderer.compile(scene, camera);
  renderFrame();
  await step('Ready', 1);
}

// ---------------------------------------------------------------- simulation
let lastJump = 0, foodT = -100, shootAt = 30, festivalT = -100;
const WHITE = new THREE.Color(1, 1, 1), NIGHT_CLOUD = new THREE.Color(0.17, 0.2, 0.3), _ev = new THREE.Vector3(), _end = new THREE.Vector3();
const FALL_POS = new THREE.Vector3(WATERFALL.bottom[0], 2, WATERFALL.bottom[1]);
const rnd = rng(55);
function simulate(dt) {
  app.t += dt;
  const t = app.t;
  if (app.playing) app.hours = (app.hours + dt * app.speed) % 24;
  tod.set(app.hours, t);
  ui.setTime(app.hours, tod.shichen());
  world.hours = app.hours;
  world.night = tod.night;
  world.twilight = smoothstep(14, 0, Math.abs(tod.sunElev)) * (1 - tod.night * 0.5);
  world.wind = 0.8 + 0.5 * Math.sin(t * 0.13) + 0.2 * Math.sin(t * 0.37);
  world.camPos.copy(camera.position);
  world.cloudColor.copy(SU.uHor.value).lerp(WHITE, 0.55).lerp(NIGHT_CLOUD, tod.night);
  world.mistColor.copy(SU.uHor.value).lerp(WHITE, 0.5).multiplyScalar(lerp(1, 0.5, tod.night));
  world.pointScale = innerHeight * pixelRatio * 0.5;
  world.events.length = 0;
  U.uTime.value = t; U.uWind.value = world.wind;
  WU.uTime.value = t; SU.uTime.value = t;
  // Night lights and plaque glow.
  for (const l of nightLights) l.intensity = world.night * l.userData.power * 10;
  if (plaque) plaque.material.emissiveIntensity = 0.12 + world.night * 0.9;
  // Life.
  for (const b of boats) b.update(dt, t, world);
  people.update(dt, t, world);
  for (const k of kois) k.update(dt, t, world.food);
  cranes.update(dt, t); ducks.update(dt, t);
  for (const c of creatures) c.update(t);
  kite.update(t);
  effects.update(dt, t, world);
  // Fishing line and the occasional catch.
  const fl = world.fishLine;
  if (fl) {
    const end = _end.set(fl.x, fl.catching ? -0.05 + fl.lift * 0.75 : -0.02, fl.z);
    const p = fishLine.geometry.attributes.position.array;
    p[0] = fl.tip.x; p[1] = fl.tip.y; p[2] = fl.tip.z; p[3] = end.x; p[4] = end.y; p[5] = end.z;
    fishLine.geometry.attributes.position.needsUpdate = true;
    catchFish.visible = fl.catching && fl.lift > 0.2;
    if (catchFish.visible) { catchFish.position.set(end.x, end.y - 0.12, end.z); catchFish.rotation.set(Math.PI / 2, 0, Math.sin(t * 18) * 0.6); }
  }
  // A carp leaps from the lake now and then.
  if (t - lastJump > 14 + rnd() * 10) {
    lastJump = t;
    const a = rnd() * Math.PI * 2, d = rnd() * 4;
    const x = 10 + Math.cos(a) * d * 1.3, z = 12 + Math.sin(a) * d;
    if (getH(x, z) < -0.4) { jumper.userData = { x, z, dx: Math.cos(a + 1.2), dz: Math.sin(a + 1.2), t0: t }; jumper.visible = true; addRipple(x, z, 0.8, t); world.events.push({ type: 'splash', x, z }); }
  }
  if (jumper.visible) {
    const u = jumper.userData, k = (t - u.t0) / 0.9;
    if (k >= 1) { jumper.visible = false; addRipple(u.x + u.dx * 1.2, u.z + u.dz * 1.2, 0.9, t); world.events.push({ type: 'splash', x: u.x, z: u.z }); }
    else { jumper.position.set(u.x + u.dx * k * 1.2, Math.sin(k * Math.PI) * 0.7 - 0.05, u.z + u.dz * k * 1.2); jumper.rotation.set(-Math.cos(k * Math.PI) * 1.1, Math.atan2(u.dx, u.dz), Math.sin(t * 20) * 0.2, 'YXZ'); }
  }
  // Koi food floating where you tapped.
  if (foodPts.visible) {
    const k = t - foodT;
    if (k > 8) foodPts.visible = false;
    else foodPts.material.opacity = 1 - k / 8;
  }
  // Shooting stars on clear nights.
  if (world.night > 0.8 && t > shootAt) { shootAt = t + 14 + rnd() * 20; SU.uShoot.value.set(rnd() * 2 - 1, -(rnd() * 0.8 + 0.2), 0, t); SU.uShoot.value.x = Math.cos(rnd() * 6.28); SU.uShoot.value.y = Math.sin(rnd() * 6.28) * 0.6 - 0.6; }
  // Events → sound and ripples.
  for (const e of world.events) {
    e.dist = camera.position.distanceTo(_ev.set(e.x, 0, e.z));
    if (e.type === 'catch') addRipple(e.x, e.z, 0.7, t);
  }
  world.fallDist = camera.position.distanceTo(FALL_POS);
  world.near = clamp(1 - (camera.position.distanceTo(controls.target) - 8) / 60, 0, 1);
  sound.update(dt, world);
}

// ---------------------------------------------------------------- camera modes
let intro = null, tour = null;
const easeIO = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
function flyTo(view, dur = 3) {
  intro = { from: camera.position.clone(), fromT: controls.target.clone(), to: new THREE.Vector3(...view.pos), toT: new THREE.Vector3(...view.tgt), t: 0, dur };
}
function startTour() {
  exitMode(); app.mode = 'tour'; ui.setMode('tour');
  const seq = ['pavilion', 'lake', 'garden', 'town', 'falls', 'bamboo', 'pagoda', 'terraces', 'hero'];
  tour = { seq, i: 0, t: 0, seg: 9, from: camera.position.clone(), fromT: controls.target.clone() };
  ui.toast('Tour of the miniature world — drag anytime to take over');
}
function updateTour(dt) {
  tour.t += dt;
  const v = viewFor(tour.seq[tour.i]);
  const k = clamp(tour.t / (tour.seg * 0.55), 0, 1), e = easeIO(k);
  const to = new THREE.Vector3(...v.pos), toT = new THREE.Vector3(...v.tgt);
  // Slow orbit drift once arrived.
  const drift = tour.t * 0.03;
  const rel = to.clone().sub(toT);
  rel.applyAxisAngle(new THREE.Vector3(0, 1, 0), drift);
  camera.position.lerpVectors(tour.from, toT.clone().add(rel), e);
  controls.target.lerpVectors(tour.fromT, toT, e);
  if (tour.t > tour.seg) { tour.i = (tour.i + 1) % tour.seq.length; tour.t = 0; tour.from = camera.position.clone(); tour.fromT = controls.target.clone(); }
}
function startFollow(p) {
  exitMode();
  app.mode = 'follow'; ui.setMode('follow');
  app.follow = { kind: 'person', p };
  ui.toast(`Following ${p.name[0]} ${p.name[1]} — ${p.activity.describe()}`, 4000);
}
let rideIdx = -1;
function rideNext() {
  exitMode();
  rideIdx = (rideIdx + 1) % boats.length;
  const b = boats[rideIdx];
  app.mode = 'ride'; ui.setMode('ride');
  app.follow = { kind: 'boat', b };
  ui.toast(b.kind === 'dragon' ? 'Aboard the dragon boat — hear the drum?' : 'Riding a wupeng sampan through the water town', 3500);
}
function exitMode() {
  app.mode = 'orbit'; app.follow = null; tour = null; ui.setMode('orbit');
}
const fPos = new THREE.Vector3(), fTgt = new THREE.Vector3();
function updateFollow(dt) {
  const f = app.follow;
  let x, y, z, h, dist, hgt;
  if (f.kind === 'boat') { x = f.b.x; y = f.b.y + 0.5; z = f.b.z; h = f.b.heading; dist = f.b.kind === 'dragon' ? 6.5 : 3.3; hgt = f.b.kind === 'dragon' ? 1.8 : 0.5; }
  else { x = f.p.x; y = f.p.y + 0.4; z = f.p.z; h = f.p.heading; dist = 3.2; hgt = 1.6; }
  fTgt.set(x, y, z);
  fPos.set(x - Math.sin(h) * dist, y + hgt, z - Math.cos(h) * dist);
  fPos.y = Math.max(fPos.y, groundY(fPos.x, fPos.z) + 0.8);
  camera.position.lerp(fPos, 1 - Math.exp(-dt * 1.8));
  controls.target.lerp(fTgt, 1 - Math.exp(-dt * 4));
}
controls.addEventListener('start', () => { intro = null; if (app.mode !== 'orbit') exitMode(); ui.hint(false); });

// ---------------------------------------------------------------- taps
const ray = new THREE.Raycaster();
const ndc = new THREE.Vector2();
let down = null;
canvas.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; });
canvas.addEventListener('pointerup', (e) => {
  if (!down || !app.ready) return;
  const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y), dur = performance.now() - down.t;
  down = null;
  if (moved < 8 && dur < 450) tap(e.clientX, e.clientY);
});
function tap(cx, cy) {
  const r = canvas.getBoundingClientRect();
  ndc.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  const hits = [];
  for (const h of ray.intersectObjects(secretMeshes, false)) { hits.push({ d: h.distance, kind: 'secret', key: h.object.userData.secret }); break; }
  for (const h of ray.intersectObjects([people.bodies, people.heads], false)) { hits.push({ d: h.distance - 0.4, kind: 'person', p: people.pick(h.instanceId) }); break; }
  for (const h of ray.intersectObjects(boatMeshes, false)) { hits.push({ d: h.distance, kind: 'boat', b: h.object.userData.boat }); break; }
  // Water plane.
  const o = ray.ray.origin, d = ray.ray.direction;
  if (d.y < 0) {
    const s = -o.y / d.y, x = o.x + d.x * s, z = o.z + d.z * s;
    if (getH(x, z) < -0.05 && (x / TRAY.rx) ** 2 + (z / TRAY.rz) ** 2 < 1) hits.push({ d: s, kind: 'water', x, z });
  }
  hits.sort((a, b) => a.d - b.d);
  const h = hits[0];
  if (!h) return;
  if (h.kind === 'secret') ui.discover(h.key);
  else if (h.kind === 'person') ui.showCard(h.p, h.p.activity.describe());
  else if (h.kind === 'boat') { rideIdx = boats.indexOf(h.b) - 1; rideNext(); }
  else if (h.kind === 'water') feed(h.x, h.z);
}
let fedOnce = false;
function feed(x, z) {
  addRipple(x, z, 1.1, app.t);
  world.food = { x, z, t0: app.t };
  foodT = app.t;
  const p = foodPts.geometry.attributes.position.array;
  for (let i = 0; i < 24; i++) { p[i * 3] = x + (Math.random() - 0.5) * 0.35; p[i * 3 + 1] = 0.01; p[i * 3 + 2] = z + (Math.random() - 0.5) * 0.35; }
  foodPts.geometry.attributes.position.needsUpdate = true; foodPts.visible = true; foodPts.material.transparent = true;
  const inPond = Math.hypot(x - POND.x, z - POND.z) < POND.r + 0.5;
  const inLake = Math.hypot((x - LAKE.x) / LAKE.rx, (z - LAKE.z) / LAKE.rz) < 1;
  if (!fedOnce && (inPond || inLake)) { fedOnce = true; ui.toast('You scattered some koi food — watch them come!'); }
}
// Pointer cursor over villagers (desktop).
let hoverAt = 0;
canvas.addEventListener('pointermove', (e) => {
  if (coarse || !app.ready || performance.now() - hoverAt < 120) return;
  hoverAt = performance.now();
  const r = canvas.getBoundingClientRect();
  ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  const hit = ray.intersectObjects([people.bodies, people.heads, ...secretMeshes, ...boatMeshes], false).length > 0;
  canvas.style.cursor = hit ? 'pointer' : '';
});

// ---------------------------------------------------------------- sound & festival
const sound = new SoundScape();
async function toggleSound() {
  try {
    if (sound.on) sound.stop(); else await sound.start();
    ui.setSound(sound.on);
    if (sound.on) ui.toast('Guzheng, water and wind — all synthesised live');
  } catch { ui.toast('Sound is not available in this browser'); }
}
function festival() {
  if (app.t - festivalT < 3) return;
  festivalT = app.t;
  if (world.night < 0.5) { app.hours = 20.2; ui.toast('Lantern Festival! Night falls over the miniature world…', 3500); }
  else ui.toast('Lantern Festival! 元宵快乐', 3000);
  setTimeout(() => effects.startFestival(), world.night < 0.5 ? 600 : 0);
}

// ---------------------------------------------------------------- loop
const clock = { last: performance.now() };
let frameTimes = [], adaptAt = 0;
function updateCamera(dt) {
  if (intro) {
    intro.t += dt;
    const k = easeIO(clamp(intro.t / intro.dur, 0, 1));
    camera.position.lerpVectors(intro.from, intro.to, k);
    controls.target.lerpVectors(intro.fromT, intro.toT, k);
    if (intro.t >= intro.dur) intro = null;
  } else if (app.mode === 'tour' && tour) updateTour(dt);
  else if (app.follow) updateFollow(dt);
  // Keep the orbit centre over the tray.
  const tg = controls.target;
  const e = Math.hypot(tg.x / (TRAY.rx + 6), tg.z / (TRAY.rz + 6));
  if (e > 1) { tg.x /= e; tg.z /= e; }
  tg.y = clamp(tg.y, -2, 14);
  controls.update();
  if (camera.position.y < -2.6) camera.position.y = -2.6;
}
function renderFrame() {
  const focus = camera.position.distanceTo(controls.target);
  post.render(scene, camera, { focus, exposure: tod ? tod.exposure : 1, time: app.t, night: world.night, aperture: clamp(1.4 + 30 / (focus + 10), 1.4, 2.6) });
}
function loop() {
  requestAnimationFrame(loop);
  const now = performance.now();
  const dt = Math.min(0.05, (now - clock.last) / 1000);
  clock.last = now;
  simulate(dt);
  updateCamera(dt);
  renderFrame();
  adapt(now, dt);
}
// Adaptive resolution: keep phones smooth.
function adapt(now, dt) {
  if (params.has('pr') || app.t < 4) return;
  frameTimes.push(dt);
  if (frameTimes.length < 90 || now < adaptAt) return;
  const avg = frameTimes.reduce((a, b) => a + b, 0) / frameTimes.length;
  frameTimes = [];
  adaptAt = now + 1500;
  if (avg > 1 / 34 && pixelRatio > 0.7) { pixelRatio = Math.max(0.7, pixelRatio - 0.2); resize(); }
  else if (avg > 1 / 30 && pixelRatio <= 0.7 && post.bloomOn) post.bloomOn = false;
  else if (avg < 1 / 58 && pixelRatio < maxPR) { pixelRatio = Math.min(maxPR, pixelRatio + 0.1); resize(); }
}

// ---------------------------------------------------------------- boot
build().then(() => {
  app.ready = true;
  ui.setPlaying(app.playing);
  ui.hideLoader();
  if (TEST) return;
  camera.position.set(95, 70, 115); controls.target.set(0, 0, 0);
  flyTo(viewFor('hero'), 5.5);
  setTimeout(() => ui.hint(true), 2500);
  setTimeout(() => ui.hint(false), 12000);
  clock.last = performance.now();
  loop();
}).catch((err) => {
  console.error(err);
  document.getElementById('loadLabel').textContent = 'Something went wrong building the world: ' + err.message;
});

// Test / debug hooks.
window.__mcw = {
  setTime: (h) => { app.hours = h; tod.set(h, app.t, true); },
  view: (name) => { const v = viewFor(name); camera.position.set(...v.pos); controls.target.set(...v.tgt); controls.update(); },
  frames: (n = 1, dt = 1 / 30) => { for (let i = 0; i < n; i++) { simulate(dt); updateCamera(dt); } renderer.info.autoReset = false; renderer.info.reset(); renderFrame(); renderer.info.autoReset = true; return renderer.info.render; },
  play: (on) => { app.playing = on; },
  ready: () => app.ready,
  info: () => ({ calls: renderer.info.render.calls, tris: renderer.info.render.triangles, geos: renderer.info.memory.geometries, people: people?.list.length }),
  tap: (x, y) => tap(x, y),
  feed: (x, z) => feed(x, z),
  follow: (i) => startFollow(people.list[i]),
  ride: () => rideNext(),
  festival: () => effects.startFestival(),
  breakdown: () => {
    const rows = [];
    scene.traverse((o) => {
      if (!o.isMesh || !o.geometry) return;
      const g = o.geometry;
      const tris = (g.index ? g.index.count : g.attributes.position.count) / 3;
      const n = o.isInstancedMesh ? o.count : 1;
      rows.push([o.name || o.material?.type + (o.isInstancedMesh ? '[inst]' : ''), Math.round(tris), n, Math.round(tris * n)]);
    });
    rows.sort((a, b) => b[3] - a[3]);
    return rows.slice(0, 25);
  },
  camera, controls, scene,
};
