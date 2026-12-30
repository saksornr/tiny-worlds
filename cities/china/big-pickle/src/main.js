import './style.css';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

/**
 * The Miniature Chinese City — Guilin (桂林)
 * A procedural miniature diorama of Guilin, Guangxi: karst peaks, the Li River,
 * West Street old town, bamboo rafts, and tiny daily life.
 */

const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.setClearColor(0xcfe3e6, 1);

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0xd9e8e8, 0.0065);

const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 220);
camera.position.set(28, 20, 28);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 2.5, 0);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.maxPolarAngle = Math.PI / 2.08;
controls.minDistance = 12;
controls.maxDistance = 70;
controls.maxTargetRadius = 30;
controls.enablePan = true;

// ---------- Utilities ----------
const rand = (a = 0, b = 1) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;

function mat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.85,
    metalness: opts.metalness ?? 0.05,
    flatShading: opts.flat ?? false,
    emissive: opts.emissive ?? 0x000000,
    emissiveIntensity: opts.emissiveIntensity ?? 0,
    transparent: opts.transparent ?? false,
    opacity: opts.opacity ?? 1,
    side: opts.side ?? THREE.FrontSide,
  });
}

function box(w, h, d, material) {
  const g = new THREE.BoxGeometry(w, h, d);
  const m = new THREE.Mesh(g, material);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}
function cyl(rt, rb, h, seg, material) {
  const g = new THREE.CylinderGeometry(rt, rb, h, seg);
  const m = new THREE.Mesh(g, material);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}
function sph(r, seg, material) {
  const g = new THREE.SphereGeometry(r, seg, seg);
  const m = new THREE.Mesh(g, material);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}
function cone(r, h, seg, material) {
  const g = new THREE.ConeGeometry(r, h, seg);
  const m = new THREE.Mesh(g, material);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

// ---------- Lights / time of day ----------
const ambient = new THREE.AmbientLight(0xdff0f2, 0.65);
scene.add(ambient);

const sun = new THREE.DirectionalLight(0xfff2d6, 1.35);
sun.position.set(30, 40, 20);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
const d = 45;
sun.shadow.camera.left = -d;
sun.shadow.camera.right = d;
sun.shadow.camera.top = d;
sun.shadow.camera.bottom = -d;
sun.shadow.camera.near = 1;
sun.shadow.camera.far = 120;
sun.shadow.bias = -0.0005;
scene.add(sun);
scene.add(sun.target);

const hemi = new THREE.HemisphereLight(0xcfe8ff, 0x7a8a5a, 0.45);
scene.add(hemi);

const moonLight = new THREE.DirectionalLight(0x8fb5ff, 0.0);
moonLight.position.set(-20, 35, -15);
scene.add(moonLight);

// A warm fill to mimic golden-hour bounce
const warmFill = new THREE.PointLight(0xffc07a, 0.6, 80, 2);
warmFill.position.set(-10, 12, 10);
scene.add(warmFill);

const timeModes = [
  {
    name: 'Day',
    icon: '☀️',
    sky: 0xcfe6ea,
    fog: 0xd6e7e6,
    fogDensity: 0.0062,
    ambient: 0xdff2f4,
    ambientI: 0.72,
    sunColor: 0xfff2d6,
    sunI: 1.35,
    sunPos: [30, 40, 20],
    hemiSky: 0xd6efff,
    hemiGround: 0x7a8a5a,
    hemiI: 0.5,
    warmI: 0.55,
    exposure: 1.08,
    moonI: 0.0,
    windowEmissive: 0.1,
  },
  {
    name: 'Golden Hour',
    icon: '🌇',
    sky: 0xf2c9a0,
    fog: 0xeabf9a,
    fogDensity: 0.0072,
    ambient: 0xffd9b0,
    ambientI: 0.52,
    sunColor: 0xffa45a,
    sunI: 1.25,
    sunPos: [45, 14, 18],
    hemiSky: 0xffc88a,
    hemiGround: 0x6a6a4a,
    hemiI: 0.35,
    warmI: 1.3,
    exposure: 1.0,
    moonI: 0.0,
    windowEmissive: 0.75,
  },
  {
    name: 'Night',
    icon: '🌙',
    sky: 0x142233,
    fog: 0x162538,
    fogDensity: 0.012,
    ambient: 0x6b8fc8,
    ambientI: 0.22,
    sunColor: 0x6a8cc8,
    sunI: 0.08,
    sunPos: [-10, 30, -20],
    hemiSky: 0x2a3f66,
    hemiGround: 0x1a1f1a,
    hemiI: 0.18,
    warmI: 0.25,
    exposure: 1.25,
    moonI: 0.85,
    windowEmissive: 2.4,
  },
];
let timeIndex = 0;
let timeBlend = { ...timeModes[0] };
const windowMaterials = [];
const lanternMaterials = [];

function applyTimeModeImmediate(idx) {
  timeIndex = idx;
  Object.assign(timeBlend, timeModes[idx]);
  syncTimeVisuals(1);
}
function syncTimeVisuals() {
  const t = timeBlend;
  renderer.setClearColor(t.sky, 1);
  scene.fog.color.setHex(t.fog);
  scene.fog.density = t.fogDensity;
  ambient.color.setHex(t.ambient);
  ambient.intensity = t.ambientI;
  sun.color.setHex(t.sunColor);
  sun.intensity = t.sunI;
  sun.position.set(t.sunPos[0], t.sunPos[1], t.sunPos[2]);
  hemi.color.setHex(t.hemiSky);
  hemi.groundColor.setHex(t.hemiGround);
  hemi.intensity = t.hemiI;
  warmFill.intensity = t.warmI;
  renderer.toneMappingExposure = t.exposure;
  moonLight.intensity = t.moonI;
  windowMaterials.forEach((m) => { m.emissiveIntensity = t.windowEmissive; });
  lanternMaterials.forEach((m) => { m.emissiveIntensity = 0.6 + t.windowEmissive * 0.7; });
}
function targetTimeMode(idx) {
  timeIndex = (idx + timeModes.length) % timeModes.length;
  const btnIcon = document.getElementById('time-icon');
  const btnLabel = document.getElementById('time-label');
  btnIcon.textContent = timeModes[timeIndex].icon;
  btnLabel.textContent = timeModes[timeIndex].name;
}
function stepTimeBlend(dt) {
  const target = timeModes[timeIndex];
  const k = 1 - Math.pow(0.04, dt);
  ['fogDensity','ambientI','sunI','hemiI','warmI','exposure','moonI','windowEmissive'].forEach((key) => {
    timeBlend[key] = lerp(timeBlend[key], target[key], k);
  });
  timeBlend.sky = target.sky;
  timeBlend.fog = target.fog;
  timeBlend.ambient = target.ambient;
  timeBlend.sunColor = target.sunColor;
  timeBlend.hemiSky = target.hemiSky;
  timeBlend.hemiGround = target.hemiGround;
  // smooth sun position
  const sp = target.sunPos;
  sun.position.x = lerp(sun.position.x, sp[0], k);
  sun.position.y = lerp(sun.position.y, sp[1], k);
  sun.position.z = lerp(sun.position.z, sp[2], k);
  // smooth color transitions
  renderer.setClearColor(target.sky, 1);
  scene.fog.color.lerp(new THREE.Color(target.fog), k);
  scene.fog.density = timeBlend.fogDensity;
  ambient.color.lerp(new THREE.Color(target.ambient), k);
  ambient.intensity = timeBlend.ambientI;
  sun.color.lerp(new THREE.Color(target.sunColor), k);
  sun.intensity = timeBlend.sunI;
  hemi.color.lerp(new THREE.Color(target.hemiSky), k);
  hemi.groundColor.lerp(new THREE.Color(target.hemiGround), k);
  hemi.intensity = timeBlend.hemiI;
  warmFill.intensity = timeBlend.warmI;
  renderer.toneMappingExposure = timeBlend.exposure;
  moonLight.intensity = timeBlend.moonI;
  windowMaterials.forEach((m) => { m.emissiveIntensity = lerp(m.emissiveIntensity, timeBlend.windowEmissive, k); });
  lanternMaterials.forEach((m) => { m.emissiveIntensity = lerp(m.emissiveIntensity, 0.6 + timeBlend.windowEmissive * 0.7, k); });
}

document.getElementById('btn-time').addEventListener('click', () => {
  targetTimeMode(timeIndex + 1);
});

// ---------- Base / island (the "tabletop" miniature) ----------
const world = new THREE.Group();
scene.add(world);

function makeIsland() {
  const g = new THREE.CylinderGeometry(32, 34, 3.2, 48, 1, false);
  const pos = g.attributes.position;
  // organic edge wobble
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const r = Math.sqrt(x * x + z * z);
    if (r > 10) {
      const ang = Math.atan2(z, x);
      const wobble = Math.sin(ang * 3) * 1.2 + Math.sin(ang * 7 + 1) * 0.6 + Math.sin(ang * 13) * 0.3;
      const nr = r + wobble * (r / 34);
      pos.setX(i, Math.cos(ang) * nr);
      pos.setZ(i, Math.sin(ang) * nr);
    }
    // slightly dish the top
    if (y > 0) {
      pos.setY(i, y - (r * r) * 0.0006);
    }
  }
  g.computeVertexNormals();
  const topMat = mat(0x8fae72, { roughness: 1 });
  const sideMat = mat(0x8a7660, { roughness: 1 });
  const bottomMat = mat(0x6a5a4a, { roughness: 1 });
  const island = new THREE.Mesh(g, [sideMat, topMat, bottomMat]);
  island.receiveShadow = true;
  island.castShadow = true;
  island.position.y = -1.6;
  world.add(island);

  // grass top surface overlay for nicer color variation (a disc with vertex colors)
  const topGeo = new THREE.CircleGeometry(31, 64);
  const colors = [];
  const c1 = new THREE.Color(0x8fb274);
  const c2 = new THREE.Color(0x769a5e);
  const c3 = new THREE.Color(0xa3be82);
  const tp = topGeo.attributes.position;
  for (let i = 0; i < tp.count; i++) {
    const x = tp.getX(i);
    const y = tp.getY(i); // circle is in XY
    const n = Math.sin(x * 0.4) * 0.5 + Math.sin(y * 0.35 + 1.2) * 0.5;
    const c = c1.clone().lerp(n > 0 ? c3 : c2, Math.abs(n) * 0.5);
    colors.push(c.r, c.g, c.b);
  }
  topGeo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  const top = new THREE.Mesh(topGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, flatShading: false }));
  top.rotation.x = -Math.PI / 2;
  top.position.y = 0.01;
  top.receiveShadow = true;
  world.add(top);

  // little dirt rim
  const rimGeo = new THREE.TorusGeometry(32.5, 0.5, 8, 64);
  const rim = new THREE.Mesh(rimGeo, mat(0x7a6654, { roughness: 1 }));
  rim.rotation.x = Math.PI / 2;
  rim.position.y = -0.8;
  rim.scale.y = 0.6;
  world.add(rim);
}
makeIsland();

// ---------- River ----------
const riverCurve = new THREE.CatmullRomCurve3([
  new THREE.Vector3(-34, 0, 18),
  new THREE.Vector3(-18, 0, 10),
  new THREE.Vector3(-8, 0, 6),
  new THREE.Vector3(2, 0, 2),
  new THREE.Vector3(10, 0, -4),
  new THREE.Vector3(18, 0, -10),
  new THREE.Vector3(34, 0, -18),
]);

function makeRiver() {
  // river bed (carved darker)
  const shape = [];
  const width = 5.2;
  const segments = 80;
  const geo = new THREE.PlaneGeometry(1, 1, segments, 1);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i) + 0.5; // 0..1 along length
    const v = pos.getY(i);       // -0.5..0.5 across width
    const t = clamp(u, 0, 1);
    const p = riverCurve.getPointAt(t);
    const tangent = riverCurve.getTangentAt(t).normalize();
    const normal = new THREE.Vector3(-tangent.z, 0, tangent.x);
    const w = width * (0.85 + Math.sin(t * Math.PI * 2) * 0.12);
    const final = p.clone().add(normal.multiplyScalar(v * w * 2));
    pos.setX(i, final.x);
    pos.setY(i, final.z); // plane is XY before rotation
    pos.setZ(i, 0);
  }
  geo.computeVertexNormals();
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x7fc3d8,
    roughness: 0.18,
    metalness: 0.1,
    transparent: true,
    opacity: 0.82,
    side: THREE.DoubleSide,
  });
  const water = new THREE.Mesh(geo, waterMat);
  water.rotation.x = -Math.PI / 2;
  water.position.y = -0.12;
  water.receiveShadow = true;
  world.add(water);

  // deeper river bed
  const bedMat = mat(0x6a8e7a, { roughness: 1 });
  const bed = water.clone();
  bed.material = bedMat;
  bed.position.y = -0.35;
  bed.scale.set(1.02, 1.02, 1);
  world.add(bed);

  // river banks (sandy/muddy strips)
  [-1, 1].forEach((side) => {
    const bankGeo = new THREE.PlaneGeometry(1, 1, segments, 1);
    const bp = bankGeo.attributes.position;
    for (let i = 0; i < bp.count; i++) {
      const u = bp.getX(i) + 0.5;
      const v = bp.getY(i); // -0.5..0.5
      const t = clamp(u, 0, 1);
      const p = riverCurve.getPointAt(t);
      const tangent = riverCurve.getTangentAt(t).normalize();
      const normal = new THREE.Vector3(-tangent.z, 0, tangent.x);
      const w = width * (0.85 + Math.sin(t * Math.PI * 2) * 0.12);
      const offset = side * (w + 0.6 + (v + 0.5) * 1.2);
      const final = p.clone().add(normal.multiplyScalar(offset));
      bp.setX(i, final.x);
      bp.setY(i, final.z);
      bp.setZ(i, 0);
    }
    bankGeo.computeVertexNormals();
    const bank = new THREE.Mesh(bankGeo, mat(0xcdbb93, { roughness: 1 }));
    bank.rotation.x = -Math.PI / 2;
    bank.position.y = 0.005;
    bank.receiveShadow = true;
    world.add(bank);
  });

  return { waterMat };
}
const river = makeRiver();

// ---------- Karst mountains (Guilin's signature) ----------
function makeKarstPeak(x, z, height, radius, lean = 0) {
  const group = new THREE.Group();
  const layers = 5;
  for (let i = 0; i < layers; i++) {
    const t = i / (layers - 1);
    const r = radius * (1.05 - t * 0.75) * rand(0.9, 1.1);
    const h = height * (0.22 + (1 - t) * 0.08) * rand(0.85, 1.15);
    const seg = 7 + Math.floor(rand(0, 3));
    const geo = new THREE.CylinderGeometry(r * 0.7, r, h, seg, 1);
    // jitter vertices for rocky look
    const pos = geo.attributes.position;
    for (let j = 0; j < pos.count; j++) {
      const yy = pos.getY(j);
      const jitter = (1 - Math.abs(yy) / (h * 0.6)) * 0.25;
      pos.setX(j, pos.getX(j) + (Math.random() - 0.5) * jitter * r);
      pos.setZ(j, pos.getZ(j) + (Math.random() - 0.5) * jitter * r);
      pos.setY(j, yy + (Math.random() - 0.5) * 0.2);
    }
    geo.computeVertexNormals();
    const greenMix = rand(0, 0.25);
    const col = new THREE.Color(0x7f8a73).lerp(new THREE.Color(0x5f7a55), greenMix);
    const m = new THREE.Mesh(geo, mat(col.getHex(), { roughness: 1, flat: true }));
    m.position.y = i * (height / layers) * 0.85 + h / 2;
    m.position.x = lean * i * 0.25 + rand(-0.2, 0.2);
    m.position.z = rand(-0.2, 0.2);
    m.rotation.y = rand(0, Math.PI);
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
  }

  // leafy clumps on the karst
  for (let i = 0; i < Math.floor(radius * 2.2); i++) {
    const a = rand(0, Math.PI * 2);
    const rr = radius * rand(0.2, 0.85);
    const y = rand(height * 0.15, height * 0.85);
    const s = rand(0.35, 0.9);
    const bush = sph(s, 6, mat(pick([0x5f8a4e, 0x6f9a5a, 0x4f7a42, 0x7aa665]), { flat: true }));
    bush.position.set(Math.cos(a) * rr * 0.5, y, Math.sin(a) * rr * 0.5);
    bush.scale.y = 0.7;
    bush.castShadow = true;
    group.add(bush);
  }

  group.position.set(x, 0, z);
  world.add(group);
  return group;
}

function makeKarstRange() {
  // Backdrop range (larger, further away, hazier colors)
  const backdrop = [
    [-26, -26, 11, 5.2], [-16, -28, 9, 4.5], [-4, -30, 12, 5.8],
    [8, -28, 10, 4.8], [20, -26, 13, 6.0], [30, -22, 9, 4.2],
    [-32, -16, 8, 4.0], [32, -14, 8.5, 4.2],
    // right side
    [30, 10, 10, 4.8], [26, 22, 8, 4.0],
    // left side
    [-30, 20, 9, 4.5], [-24, 28, 7, 3.6],
  ];
  backdrop.forEach(([x, z, h, r]) => {
    const peak = makeKarstPeak(x, z, h, r, rand(-0.4, 0.4));
    // haze the distant ones
    peak.traverse((o) => {
      if (o.isMesh && o.material && o.material.color) {
        o.material = o.material.clone();
        o.material.color.lerp(new THREE.Color(0xa9bdb5), 0.35);
        o.material.roughness = 1;
      }
    });
  });

  // Signature hero peaks framing the river (closer, greener)
  makeKarstPeak(-18, -10, 8.5, 3.8, -0.3);
  makeKarstPeak(-10, -16, 10.5, 4.6, 0.2);
  makeKarstPeak(16, -14, 9.5, 4.2, 0.15);
  makeKarstPeak(24, -6, 7.5, 3.4, -0.2);
  makeKarstPeak(-24, 6, 7.0, 3.2, 0.3);

  // Smaller near-river karst mounds
  makeKarstPeak(-14, 14, 4.5, 2.2, 0.1);
  makeKarstPeak(22, 8, 5.0, 2.4, -0.1);
  makeKarstPeak(6, 18, 3.8, 1.9, 0.2);
}
makeKarstRange();

// ---------- Landmarks & town (Guilin) ----------
const town = new THREE.Group();
world.add(town);

function makeRoof(width, depth, height, color = 0x7a4a3a) {
  const geo = new THREE.ConeGeometry(1, height, 4);
  const roof = new THREE.Mesh(geo, mat(color, { roughness: 0.9, flat: true }));
  roof.scale.set(width * 0.78, 1, depth * 0.78);
  roof.rotation.y = Math.PI / 4;
  roof.castShadow = true;
  roof.receiveShadow = true;
  return roof;
}

function makeBuilding(opts) {
  const {
    x, z, w = 1.6, d = 1.6, h = 1.4,
    bodyColor = 0xe8dcc8,
    roofColor = 0x7a4a3a,
    roofH = 0.9,
    rot = 0,
    sign = null,
    signColor = 0xd85a4a,
    lanterns = false,
  } = opts;
  const g = new THREE.Group();
  const bodyMat = mat(bodyColor, { roughness: 0.9 });
  const body = box(w, h, d, bodyMat);
  body.position.y = h / 2;
  g.add(body);

  // roof
  const roof = makeRoof(w, d, roofH, roofColor);
  roof.position.y = h + roofH / 2;
  g.add(roof);

  // timber trim
  const trim = box(w + 0.08, 0.08, d + 0.08, mat(0x6a4a32));
  trim.position.y = h;
  g.add(trim);

  // door
  const door = box(w * 0.28, h * 0.45, 0.06, mat(0x5a3a28));
  door.position.set(0, h * 0.22, d / 2 + 0.01);
  g.add(door);

  // windows (emissive at night)
  const winMat = mat(0xfff0c8, { emissive: 0xffd37a, emissiveIntensity: 0.1, roughness: 0.4 });
  windowMaterials.push(winMat);
  const winW = w * 0.18;
  const winH = h * 0.22;
  [-0.28, 0.28].forEach((sx) => {
    [-1, 1].forEach((side) => {
      if (Math.abs(sx) > w * 0.4) return;
      const win = box(winW, winH, 0.05, winMat);
      win.position.set(sx * w, h * 0.58, side * (d / 2 + 0.01));
      g.add(win);
    });
  });

  // side windows
  [-1, 1].forEach((side) => {
    const win = box(0.05, winH, winW, winMat);
    win.position.set(side * (w / 2 + 0.01), h * 0.58, 0);
    g.add(win);
  });

  // shop sign / awning
  if (sign) {
    const awning = box(w * 0.9, 0.08, 0.45, mat(signColor, { roughness: 0.8 }));
    awning.position.set(0, h * 0.72, d / 2 + 0.25);
    awning.rotation.x = 0.18;
    g.add(awning);
    // hanging sign board
    const board = box(0.5, 0.35, 0.05, mat(0xf2e6c8));
    board.position.set(w * 0.28, h * 0.45, d / 2 + 0.35);
    g.add(board);
    const boardTrim = box(0.54, 0.39, 0.03, mat(0x6a4a32));
    boardTrim.position.set(w * 0.28, h * 0.45, d / 2 + 0.33);
    g.add(boardTrim);
  }

  // hanging lanterns
  if (lanterns) {
    [[-w * 0.35, d / 2 + 0.25], [w * 0.35, d / 2 + 0.25]].forEach(([lx, lz]) => {
      const lmat = mat(0xff6a4a, { emissive: 0xff5a2a, emissiveIntensity: 1.0, roughness: 0.5 });
      lanternMaterials.push(lmat);
      const lantern = sph(0.12, 8, lmat);
      lantern.scale.y = 1.2;
      lantern.position.set(lx, h * 0.55, lz);
      g.add(lantern);
      const cap = cyl(0.06, 0.06, 0.04, 6, mat(0x5a3a20));
      cap.position.set(lx, h * 0.55 + 0.14, lz);
      g.add(cap);
    });
  }

  g.position.set(x, 0, z);
  g.rotation.y = rot;
  g.traverse((o) => { o.castShadow = true; o.receiveShadow = true; });
  town.add(g);
  return g;
}

// Zhengyang Pedestrian Street / old town cluster (Guilin's lively shopping street feel)
const shopPalette = [
  { body: 0xefe3cc, roof: 0x7a4a3a, sign: 0xd85a4a },
  { body: 0xe8dcc8, roof: 0x6a5a4a, sign: 0xe8a040 },
  { body: 0xf2e8d4, roof: 0x8a5a42, sign: 0x6aaa6a },
  { body: 0xe6d8bf, roof: 0x6a4a3a, sign: 0xd86a5a },
  { body: 0xede2ce, roof: 0x7a5545, sign: 0x5a8ac8 },
];

// Main street row (along z ~ 6, facing the river)
for (let i = 0; i < 7; i++) {
  const p = shopPalette[i % shopPalette.length];
  const x = -9 + i * 3.0;
  makeBuilding({
    x, z: 7.2, w: 2.1, d: 1.8, h: 1.5 + (i % 2) * 0.25,
    bodyColor: p.body, roofColor: p.roof, roofH: 0.95,
    rot: Math.PI, sign: true, signColor: p.sign, lanterns: true,
  });
}
// Second row behind
for (let i = 0; i < 6; i++) {
  const p = shopPalette[(i + 2) % shopPalette.length];
  const x = -7.5 + i * 3.1;
  makeBuilding({
    x, z: 11.0, w: 1.9, d: 1.7, h: 1.8 + (i % 3) * 0.35,
    bodyColor: p.body, roofColor: p.roof, roofH: 1.0,
    rot: Math.PI, sign: i % 2 === 0, signColor: p.sign, lanterns: i % 2 === 1,
  });
}
// A few houses on the other side / near river bend
const sideHouses = [
  { x: 14, z: 5, rot: -Math.PI / 2 },
  { x: 17.5, z: 6.5, rot: -Math.PI / 2 },
  { x: -16, z: 6, rot: Math.PI / 2 },
  { x: -13, z: 10.5, rot: 0.1 },
  { x: 12, z: 11.5, rot: -0.2 },
];
sideHouses.forEach((h, i) => {
  const p = shopPalette[i % shopPalette.length];
  makeBuilding({
    x: h.x, z: h.z, w: 1.7, d: 1.6, h: 1.4 + (i % 2) * 0.3,
    bodyColor: p.body, roofColor: p.roof, roofH: 0.85,
    rot: h.rot, sign: false, signColor: p.sign, lanterns: i % 2 === 0,
  });
});

// ---------- Stone bridge over Li River ----------
function makeBridge() {
  const group = new THREE.Group();
  // find a point on river
  const t = 0.46;
  const p = riverCurve.getPointAt(t);
  const tangent = riverCurve.getTangentAt(t).normalize();
  const angle = Math.atan2(tangent.x, tangent.z);

  const deck = box(4.2, 0.28, 1.6, mat(0xd8ccb4, { roughness: 0.95 }));
  deck.position.y = 0.55;
  group.add(deck);

  // arch
  const archGeo = new THREE.TorusGeometry(0.85, 0.22, 8, 20, Math.PI);
  const arch = new THREE.Mesh(archGeo, mat(0xcfc2a8, { roughness: 1 }));
  arch.rotation.z = Math.PI;
  arch.rotation.y = Math.PI / 2;
  arch.position.y = 0.45;
  arch.scale.z = 1.1;
  group.add(arch);

  // railings
  [-0.72, 0.72].forEach((sz) => {
    for (let i = -3; i <= 3; i++) {
      const post = box(0.1, 0.55, 0.1, mat(0xe6ddc8));
      post.position.set(i * 0.55, 0.85, sz);
      group.add(post);
    }
    const rail = box(3.8, 0.08, 0.1, mat(0xe6ddc8));
    rail.position.set(0, 1.12, sz);
    group.add(rail);
  });

  // steps on both ends
  [-1, 1].forEach((side) => {
    for (let i = 0; i < 3; i++) {
      const step = box(0.6 - i * 0.08, 0.12, 1.8, mat(0xd2c6aa));
      step.position.set(side * (2.2 + i * 0.35), 0.35 - i * 0.12, 0);
      group.add(step);
    }
  });

  group.position.set(p.x, 0, p.z);
  group.rotation.y = angle;
  group.traverse((o) => { o.castShadow = true; o.receiveShadow = true; });
  world.add(group);
}
makeBridge();

// ---------- Sun and Moon Twin Pagodas (Riyue Shuangta) ----------
// A Guilin landmark in the central lakes; we place them near the river as a miniature homage.
function makePagoda(x, z, opts = {}) {
  const {
    tiers = 5,
    color = 0xcaa86a, // bronze/gold for Sun Pagoda
    accent = 0x8a6a3a,
    name = '',
    lanternColor = 0xffcc66,
    scale = 1,
  } = opts;
  const g = new THREE.Group();

  // base platform
  const base = cyl(1.1 * scale, 1.35 * scale, 0.5 * scale, 8, mat(0xd8ccb8));
  base.position.y = 0.25 * scale;
  g.add(base);
  const baseTop = cyl(0.95 * scale, 1.1 * scale, 0.12 * scale, 8, mat(0xcfc2a8));
  baseTop.position.y = 0.56 * scale;
  g.add(baseTop);

  for (let i = 0; i < tiers; i++) {
    const t = i / tiers;
    const radius = (0.72 - t * 0.28) * scale;
    const tierH = 0.72 * scale;
    const y = 0.62 * scale + i * tierH;

    // tier body (octagonal)
    const body = cyl(radius * 0.85, radius, tierH * 0.72, 8, mat(color, { roughness: 0.7, metalness: 0.1 }));
    body.position.y = y + tierH * 0.36;
    g.add(body);

    // windows / openings (glowing)
    for (let s = 0; s < 8; s++) {
      if (s % 2 !== 0) continue;
      const a = (s / 8) * Math.PI * 2;
      const wmat = mat(0xfff2c0, { emissive: lanternColor, emissiveIntensity: 0.8, roughness: 0.3 });
      windowMaterials.push(wmat);
      const win = box(0.12 * scale, 0.26 * scale, 0.08 * scale, wmat);
      win.position.set(Math.cos(a) * radius * 0.82, y + tierH * 0.38, Math.sin(a) * radius * 0.82);
      win.rotation.y = -a + Math.PI / 2;
      g.add(win);
    }

    // eave
    const eave = cyl(radius * 1.25, radius * 1.05, 0.1 * scale, 8, mat(accent, { roughness: 0.8 }));
    eave.position.y = y + tierH * 0.72;
    g.add(eave);
    const eaveLip = cyl(radius * 1.32, radius * 1.25, 0.05 * scale, 8, mat(accent, { roughness: 0.8 }));
    eaveLip.position.y = y + tierH * 0.78;
    g.add(eaveLip);

    // corner upturned tips (small cones)
    for (let c = 0; c < 8; c++) {
      const a = (c / 8) * Math.PI * 2;
      const tip = cone(0.05 * scale, 0.16 * scale, 4, mat(accent));
      tip.position.set(Math.cos(a) * radius * 1.28, y + tierH * 0.86, Math.sin(a) * radius * 1.28);
      g.add(tip);
    }

    // balcony rail
    const rail = new THREE.TorusGeometry(radius * 1.0, 0.025 * scale, 6, 16);
    const railMesh = new THREE.Mesh(rail, mat(0x8a6a45));
    railMesh.rotation.x = Math.PI / 2;
    railMesh.position.y = y + tierH * 0.05;
    g.add(railMesh);
  }

  // spire
  const spireY = 0.62 * scale + tiers * 0.72 * scale;
  const spireBase = cyl(0.18 * scale, 0.28 * scale, 0.35 * scale, 8, mat(accent));
  spireBase.position.y = spireY + 0.15 * scale;
  g.add(spireBase);
  const spire = cone(0.14 * scale, 0.9 * scale, 8, mat(accent, { metalness: 0.2 }));
  spire.position.y = spireY + 0.72 * scale;
  g.add(spire);
  // finial ball
  const finial = sph(0.09 * scale, 8, mat(0xf2c96a, { emissive: lanternColor, emissiveIntensity: 0.6, metalness: 0.3, roughness: 0.4 }));
  finial.position.y = spireY + 1.2 * scale;
  g.add(finial);
  lanternMaterials.push(finial.material);

  // small tree next to pagoda base
  const bush = sph(0.45 * scale, 7, mat(0x6a9a5a, { flat: true }));
  bush.position.set(1.0 * scale, 0.35 * scale, 0.6 * scale);
  bush.scale.y = 0.8;
  g.add(bush);

  g.position.set(x, 0, z);
  g.traverse((o) => { o.castShadow = true; o.receiveShadow = true; });
  world.add(g);
  return g;
}

// Place Twin Pagodas near the river/lake edge (Guilin's signature)
const sunPagoda = makePagoda(-5.5, -1.5, {
  tiers: 6,
  color: 0xd2a860,   // warm copper/gold
  accent: 0x9a6a3a,
  lanternColor: 0xffb84a,
  scale: 1.0,
});
const moonPagoda = makePagoda(-2.2, -3.8, {
  tiers: 5,
  color: 0xbfd0d8,   // silvery/glazed
  accent: 0x7a8a96,
  lanternColor: 0xaad8ff,
  scale: 0.9,
});

// Little connecting water-edge platform between pagodas
const pagodaPlaza = box(4.5, 0.12, 2.2, mat(0xd8ccb8));
pagodaPlaza.position.set(-3.8, 0.06, -2.6);
pagodaPlaza.rotation.y = -0.45;
pagodaPlaza.receiveShadow = true;
world.add(pagodaPlaza);

// ---------- Elephant Trunk Hill (Xiangbishan) miniature ----------
// Guilin's most iconic landmark: a hill that looks like an elephant drinking from the Li River.
function makeElephantTrunkHill() {
  const g = new THREE.Group();
  // Main hill body
  const bodyGeo = new THREE.SphereGeometry(2.4, 10, 8);
  const bp = bodyGeo.attributes.position;
  for (let i = 0; i < bp.count; i++) {
    let x = bp.getX(i);
    let y = bp.getY(i);
    let z = bp.getZ(i);
    // flatten bottom, elongate into hill
    if (y < 0) y *= 0.25;
    x *= 1.25;
    z *= 0.95;
    // hump
    y *= 0.95;
    bp.setXYZ(i, x, y, z);
  }
  bodyGeo.computeVertexNormals();
  const hillMat = mat(0x7f8f72, { roughness: 1, flat: true });
  const body = new THREE.Mesh(bodyGeo, hillMat);
  body.position.set(0, 1.5, 0);
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(body);

  // "Trunk" dipping toward river
  const trunk = cyl(0.55, 0.75, 2.2, 8, mat(0x7a8a6e, { flat: true }));
  trunk.position.set(2.1, 0.9, 0.2);
  trunk.rotation.z = 0.45;
  trunk.castShadow = true;
  g.add(trunk);
  const trunkTip = cyl(0.35, 0.55, 1.0, 8, mat(0x76886a, { flat: true }));
  trunkTip.position.set(2.85, 0.15, 0.3);
  trunkTip.rotation.z = 0.25;
  trunkTip.castShadow = true;
  g.add(trunkTip);

  // "Legs" suggestion
  [-0.6, 0.6].forEach((zz) => {
    const leg = cyl(0.55, 0.7, 1.2, 7, mat(0x748466, { flat: true }));
    leg.position.set(0.8, 0.5, zz);
    g.add(leg);
  });

  // Arch / water moon cave (the hole between trunk and body)
  const archRing = new THREE.TorusGeometry(0.65, 0.28, 8, 16);
  const archMat = mat(0x6f8266, { flat: true });
  const arch = new THREE.Mesh(archRing, archMat);
  arch.position.set(1.55, 0.75, 0.1);
  arch.rotation.y = Math.PI / 2;
  arch.scale.y = 0.85;
  g.add(arch);

  // Dark water-moon hole (suggests the cave)
  const hole = new THREE.Mesh(
    new THREE.CircleGeometry(0.55, 16),
    mat(0x4a6a78, { roughness: 0.4, metalness: 0.1 })
  );
  hole.position.set(1.55, 0.75, 0.1);
  hole.rotation.y = Math.PI / 2;
  g.add(hole);

  // Small Puxian pagoda on top (on the real hill)
  const pagBase = cyl(0.28, 0.35, 0.25, 6, mat(0xcdbb9a));
  pagBase.position.set(-0.3, 3.1, -0.1);
  g.add(pagBase);
  const pagBody = cyl(0.18, 0.24, 0.7, 6, mat(0xd8c8a8));
  pagBody.position.set(-0.3, 3.55, -0.1);
  g.add(pagBody);
  const pagRoof = cone(0.35, 0.45, 6, mat(0x8a6a50));
  pagRoof.position.set(-0.3, 4.05, -0.1);
  g.add(pagRoof);
  const pagSpire = cone(0.08, 0.35, 6, mat(0x7a5a42));
  pagSpire.position.set(-0.3, 4.4, -0.1);
  g.add(pagSpire);

  // Vegetation on the hill
  for (let i = 0; i < 18; i++) {
    const a = rand(0, Math.PI * 2);
    const rr = rand(0.2, 1.8);
    const y = 1.2 + Math.random() * 1.6;
    const s = rand(0.25, 0.6);
    const bush = sph(s, 6, mat(pick([0x5f8a4e, 0x6f9a5a, 0x4f7a42, 0x7aa665]), { flat: true }));
    bush.position.set(Math.cos(a) * rr * 0.8 - 0.2, y, Math.sin(a) * rr * 0.7);
    bush.scale.y = 0.75;
    g.add(bush);
  }

  // Place near the river bend
  g.position.set(10.5, 0, -0.5);
  g.rotation.y = -0.35;
  g.scale.set(1.15, 1.15, 1.15);
  g.traverse((o) => { o.castShadow = true; o.receiveShadow = true; });
  world.add(g);
}
makeElephantTrunkHill();

// ---------- Paths, plaza, and riverfront ----------
function makePaths() {
  // Riverside promenade
  const promGeo = new THREE.PlaneGeometry(20, 2.6);
  const prom = new THREE.Mesh(promGeo, mat(0xd9cbaa, { roughness: 1 }));
  prom.rotation.x = -Math.PI / 2;
  prom.position.set(-1, 0.03, 4.2);
  prom.receiveShadow = true;
  world.add(prom);

  // Cross path to bridge
  const cross = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 8), mat(0xd6c8a6, { roughness: 1 }));
  cross.rotation.x = -Math.PI / 2;
  cross.position.set(2.5, 0.03, 5.5);
  cross.receiveShadow = true;
  world.add(cross);

  // Street in front of shops
  const street = new THREE.Mesh(new THREE.PlaneGeometry(24, 2.4), mat(0xcfc4ae, { roughness: 1 }));
  street.rotation.x = -Math.PI / 2;
  street.position.set(-1, 0.025, 9.0);
  street.receiveShadow = true;
  world.add(street);

  // small plaza near pagodas
  const plaza = new THREE.Mesh(new THREE.CircleGeometry(2.4, 20), mat(0xdaccab, { roughness: 1 }));
  plaza.rotation.x = -Math.PI / 2;
  plaza.position.set(-4, 0.028, 1.2);
  plaza.receiveShadow = true;
  world.add(plaza);

  // path to Elephant Trunk Hill
  const path2 = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 6), mat(0xd6c8a6, { roughness: 1 }));
  path2.rotation.x = -Math.PI / 2;
  path2.rotation.z = 0.6;
  path2.position.set(7.5, 0.028, 2.5);
  path2.receiveShadow = true;
  world.add(path2);
}
makePaths();

// ---------- Trees, bamboo, osmanthus, and greenery ----------
function makeBamboo(x, z, scale = 1) {
  const g = new THREE.Group();
  const stalks = 5 + Math.floor(Math.random() * 4);
  for (let i = 0; i < stalks; i++) {
    const h = rand(1.8, 3.2) * scale;
    const r = rand(0.04, 0.07) * scale;
    const leanX = rand(-0.25, 0.25);
    const leanZ = rand(-0.25, 0.25);
    const stalk = cyl(r * 0.7, r, h, 6, mat(0x7a9a55, { roughness: 0.8 }));
    stalk.position.set(leanX * 0.3, h / 2, leanZ * 0.3);
    stalk.rotation.x = leanZ * 0.15;
    stalk.rotation.z = -leanX * 0.15;
    g.add(stalk);
    // nodes
    for (let j = 1; j < 4; j++) {
      const ny = (j / 4) * h;
      const node = cyl(r * 1.05, r * 1.05, 0.04, 6, mat(0x6a8a48));
      node.position.set(leanX * 0.3 * (ny / h), ny, leanZ * 0.3 * (ny / h));
      node.rotation.x = stalk.rotation.x;
      node.rotation.z = stalk.rotation.z;
      g.add(node);
    }
    // leaves
    for (let j = 0; j < 4; j++) {
      const ly = h * rand(0.55, 0.95);
      const la = rand(0, Math.PI * 2);
      const leaf = new THREE.Mesh(
        new THREE.ConeGeometry(0.18 * scale, 0.55 * scale, 4),
        mat(0x6fa05a, { roughness: 1, flat: true })
      );
      leaf.position.set(leanX * 0.3 + Math.cos(la) * 0.18, ly, leanZ * 0.3 + Math.sin(la) * 0.18);
      leaf.rotation.z = Math.cos(la) * 0.9;
      leaf.rotation.x = Math.sin(la) * 0.9;
      leaf.rotation.y = la;
      g.add(leaf);
    }
  }
  g.position.set(x, 0, z);
  g.userData.sway = { phase: rand(0, Math.PI * 2), amp: rand(0.015, 0.035), speed: rand(0.6, 1.1) };
  g.traverse((o) => { o.castShadow = true; o.receiveShadow = true; });
  world.add(g);
  return g;
}

function makeTree(x, z, opts = {}) {
  const { scale = 1, type = 'round' } = opts;
  const g = new THREE.Group();
  const trunkH = rand(0.7, 1.1) * scale;
  const trunk = cyl(0.1 * scale, 0.16 * scale, trunkH, 6, mat(0x7a5a3a));
  trunk.position.y = trunkH / 2;
  g.add(trunk);

  const leafColor = type === 'osmanthus' ? pick([0x5f8f4a, 0x6a9a52]) : pick([0x5f8a4e, 0x6f9a5a, 0x4f7a42]);
  const crown = sph(rand(0.7, 1.0) * scale, 7, mat(leafColor, { flat: true }));
  crown.position.y = trunkH + 0.55 * scale;
  crown.scale.y = 0.85;
  g.add(crown);
  // second puff
  const crown2 = sph(rand(0.45, 0.65) * scale, 7, mat(leafColor, { flat: true }));
  crown2.position.set(0.25 * scale, trunkH + 0.95 * scale, -0.15 * scale);
  crown2.scale.y = 0.8;
  g.add(crown2);

  // Osmanthus blossoms (Guilin is the "City of Osmanthus")
  if (type === 'osmanthus') {
    for (let i = 0; i < 10; i++) {
      const a = rand(0, Math.PI * 2);
      const r = rand(0.2, 0.75) * scale;
      const y = trunkH + 0.45 * scale + rand(0, 0.7) * scale;
      const blossom = sph(0.06 * scale, 5, mat(0xf4c84a, { emissive: 0xf4b840, emissiveIntensity: 0.25, roughness: 0.8 }));
      blossom.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
      g.add(blossom);
    }
  }

  g.position.set(x, 0, z);
  g.userData.sway = { phase: rand(0, Math.PI * 2), amp: rand(0.008, 0.02), speed: rand(0.5, 0.9) };
  g.traverse((o) => { o.castShadow = true; o.receiveShadow = true; });
  world.add(g);
  return g;
}

function makeBush(x, z, s = 1) {
  const g = new THREE.Group();
  const n = 2 + Math.floor(Math.random() * 2);
  for (let i = 0; i < n; i++) {
    const b = sph(rand(0.25, 0.45) * s, 6, mat(pick([0x6a9a5a, 0x5f8a4f, 0x7aaa65]), { flat: true }));
    b.position.set(rand(-0.2, 0.2) * s, 0.2 * s, rand(-0.2, 0.2) * s);
    b.scale.y = 0.75;
    g.add(b);
  }
  // occasional small flowers
  if (Math.random() > 0.5) {
    for (let i = 0; i < 3; i++) {
      const f = sph(0.05 * s, 5, mat(pick([0xffc8d8, 0xffe0a0, 0xfff2f2])));
      f.position.set(rand(-0.25, 0.25) * s, 0.35 * s, rand(-0.25, 0.25) * s);
      g.add(f);
    }
  }
  g.position.set(x, 0, z);
  g.traverse((o) => { o.castShadow = true; o.receiveShadow = true; });
  world.add(g);
  return g;
}

const swayingPlants = [];

// Bamboo groves along river and behind town
[
  [-20, 2], [-22, -2], [-18, -2], [20, -1], [24, -10], [18, 14], [-12, 16],
  [-26, -8], [14, -20], [-6, -20], [8, 16], [-20, 12]
].forEach(([x, z]) => { swayingPlants.push(makeBamboo(x + rand(-0.5,0.5), z + rand(-0.5,0.5), rand(0.7, 1.1))); });

// Osmanthus trees (city flower of Guilin) scattered around town
[
  [-10, 12], [-4, 13], [5, 12.5], [10, 9], [-15, 9], [16, 10], [0, 14], [13, 14]
].forEach(([x, z]) => { swayingPlants.push(makeTree(x, z, { scale: rand(0.8, 1.1), type: 'osmanthus' })); });

// Regular trees
[
  [-24, 10], [-28, -4], [26, 4], [24, 16], [-8, -24], [4, -24], [20, -22], [-20, -20],
  [28, -18], [-14, -24], [8, -6], [-6, 15]
].forEach(([x, z]) => { swayingPlants.push(makeTree(x, z, { scale: rand(0.75, 1.2), type: 'round' })); });

// Bushes and flowers near paths and river
for (let i = 0; i < 40; i++) {
  const a = rand(0, Math.PI * 2);
  const r = rand(6, 26);
  const x = Math.cos(a) * r;
  const z = Math.sin(a) * r;
  // keep out of river area roughly
  const nearRiver = Math.abs(z - (-x * 0.45 + 2)) < 4.5 && x > -20 && x < 20;
  if (nearRiver) continue;
  if (x > -12 && x < 12 && z > 5 && z < 13) continue; // keep plaza/street clearer
  makeBush(x, z, rand(0.7, 1.3));
}

// ---------- Vehicles (Guilin streets: e-scooters, a small tour bus, delivery trike) ----------
const vehicles = [];

function makeScooter(color = 0x4aaad8) {
  const g = new THREE.Group();
  // body
  const body = box(0.55, 0.22, 0.28, mat(color, { roughness: 0.5, metalness: 0.2 }));
  body.position.y = 0.28;
  g.add(body);
  const seat = box(0.22, 0.06, 0.22, mat(0x333333, { roughness: 0.8 }));
  seat.position.set(-0.05, 0.42, 0);
  g.add(seat);
  const front = box(0.18, 0.35, 0.16, mat(color, { roughness: 0.5, metalness: 0.2 }));
  front.position.set(0.22, 0.42, 0);
  g.add(front);
  // handlebar
  const bar = box(0.04, 0.04, 0.28, mat(0x444444, { metalness: 0.4 }));
  bar.position.set(0.24, 0.6, 0);
  g.add(bar);
  const stem = box(0.04, 0.22, 0.04, mat(0x444444, { metalness: 0.4 }));
  stem.position.set(0.24, 0.5, 0);
  g.add(stem);
  // wheels
  [-0.18, 0.22].forEach((wx) => {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.08, 10), mat(0x2a2a2a, { roughness: 0.9 }));
    w.rotation.x = Math.PI / 2;
    w.position.set(wx, 0.12, 0);
    g.add(w);
  });
  // headlight
  const hl = sph(0.035, 6, mat(0xfff6b0, { emissive: 0xfff080, emissiveIntensity: 0.8 }));
  hl.position.set(0.32, 0.4, 0);
  g.add(hl);
  g.traverse((o) => { o.castShadow = true; });
  return g;
}

function makeTourBus() {
  const g = new THREE.Group();
  const body = box(1.6, 0.7, 0.7, mat(0xf2f0e8, { roughness: 0.6 }));
  body.position.y = 0.55;
  g.add(body);
  const roof = box(1.62, 0.1, 0.72, mat(0x7ab6d8, { roughness: 0.5 }));
  roof.position.y = 0.95;
  g.add(roof);
  // windows stripe
  const stripe = box(1.45, 0.28, 0.74, mat(0xa8d8f0, { roughness: 0.2, metalness: 0.2, transparent: true, opacity: 0.85 }));
  stripe.position.y = 0.62;
  g.add(stripe);
  // wheels
  [[-0.5, -0.36], [-0.5, 0.36], [0.5, -0.36], [0.5, 0.36]].forEach(([wx, wz]) => {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.1, 10), mat(0x2a2a2a));
    w.rotation.x = Math.PI / 2;
    w.position.set(wx, 0.16, wz);
    g.add(w);
  });
  // headlamps
  [-0.22, 0.22].forEach((wz) => {
    const hl = box(0.04, 0.1, 0.12, mat(0xfff2a0, { emissive: 0xffee88, emissiveIntensity: 0.8 }));
    hl.position.set(0.82, 0.45, wz);
    g.add(hl);
  });
  // tail
  [-0.22, 0.22].forEach((wz) => {
    const tl = box(0.04, 0.1, 0.12, mat(0xff6a5a, { emissive: 0xff4a3a, emissiveIntensity: 0.4 }));
    tl.position.set(-0.82, 0.45, wz);
    g.add(tl);
  });
  g.traverse((o) => { o.castShadow = true; });
  return g;
}

function makeDeliveryTrike() {
  const g = new THREE.Group();
  const cab = box(0.5, 0.5, 0.45, mat(0x5a8fd8, { roughness: 0.6 }));
  cab.position.y = 0.45;
  g.add(cab);
  // cargo box
  const cargo = box(0.7, 0.45, 0.55, mat(0x8a9a8a, { roughness: 0.8 }));
  cargo.position.set(-0.55, 0.42, 0);
  g.add(cargo);
  // roof
  const roof = box(0.52, 0.06, 0.47, mat(0x4a7fc0));
  roof.position.y = 0.73;
  g.add(roof);
  // wheels
  [[0.2, 0], [-0.45, -0.28], [-0.45, 0.28]].forEach(([wx, wz]) => {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.08, 10), mat(0x2a2a2a));
    w.rotation.x = Math.PI / 2;
    w.position.set(wx, 0.13, wz);
    g.add(w);
  });
  const hl = sph(0.04, 6, mat(0xfff6b0, { emissive: 0xfff080, emissiveIntensity: 0.8 }));
  hl.position.set(0.28, 0.45, 0);
  g.add(hl);
  g.traverse((o) => { o.castShadow = true; });
  return g;
}

// Road path for vehicles (a simple loop around the town street area)
const roadPoints = [
  new THREE.Vector3(-12, 0.05, 9.0),
  new THREE.Vector3(-6, 0.05, 9.0),
  new THREE.Vector3(0, 0.05, 9.0),
  new THREE.Vector3(6, 0.05, 9.0),
  new THREE.Vector3(11, 0.05, 9.0),
  new THREE.Vector3(13, 0.05, 8.0),
  new THREE.Vector3(13.5, 0.05, 6.0),
  new THREE.Vector3(12, 0.05, 4.8),
  new THREE.Vector3(6, 0.05, 4.2),
  new THREE.Vector3(0, 0.05, 4.0),
  new THREE.Vector3(-6, 0.05, 4.0),
  new THREE.Vector3(-11, 0.05, 4.5),
  new THREE.Vector3(-13, 0.05, 6.0),
  new THREE.Vector3(-13, 0.05, 8.0),
];
const roadCurve = new THREE.CatmullRomCurve3(roadPoints, true, 'catmullrom', 0.3);

function spawnVehicle(type) {
  let mesh;
  if (type === 'bus') mesh = makeTourBus();
  else if (type === 'trike') mesh = makeDeliveryTrike();
  else mesh = makeScooter(pick([0x4aaad8, 0xe86a5a, 0x6ab86a, 0xf2c84a, 0xf0f0f0]));
  world.add(mesh);
  vehicles.push({
    mesh,
    t: Math.random(),
    speed: type === 'bus' ? rand(0.012, 0.018) : type === 'trike' ? rand(0.015, 0.022) : rand(0.022, 0.035),
    offset: rand(-0.25, 0.25),
    bob: type !== 'bus',
  });
}

spawnVehicle('bus');
spawnVehicle('scooter');
spawnVehicle('scooter');
spawnVehicle('trike');
spawnVehicle('scooter');
spawnVehicle('scooter');

// ---------- Bamboo rafts and boats on the Li River ----------
const boats = [];

function makeBambooRaft() {
  const g = new THREE.Group();
  const bambooMat = mat(0xd8c88a, { roughness: 0.9 });
  // raft logs
  for (let i = 0; i < 5; i++) {
    const log = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 2.2, 8), bambooMat);
    log.rotation.z = Math.PI / 2;
    log.position.set(0, 0, (i - 2) * 0.2);
    log.castShadow = true;
    g.add(log);
  }
  // cross ties
  [-0.7, 0.7].forEach((x) => {
    const tie = box(0.1, 0.04, 1.0, mat(0x8a7a55));
    tie.position.set(x, 0.08, 0);
    g.add(tie);
  });
  // small chair / bench
  const bench = box(0.35, 0.22, 0.35, mat(0xb89868));
  bench.position.set(-0.1, 0.2, 0);
  g.add(bench);
  const back = box(0.06, 0.3, 0.35, mat(0xb89868));
  back.position.set(-0.28, 0.38, 0);
  g.add(back);

  // canopy (some rafts)
  if (Math.random() > 0.4) {
    const canopyMat = mat(pick([0x6a9ad8, 0xd87a5a, 0x7aaa6a]), { roughness: 0.8 });
    [-0.25, 0.25].forEach((zz) => {
      const pole = cyl(0.025, 0.025, 0.9, 6, mat(0x8a7a55));
      pole.position.set(0, 0.55, zz);
      g.add(pole);
    });
    const canopy = box(0.7, 0.05, 0.7, canopyMat);
    canopy.position.set(0, 1.0, 0);
    canopy.rotation.x = 0.05;
    g.add(canopy);
  }

  // boatman (tiny figure)
  const person = makePerson({ seated: true, shirt: pick([0x4a7ab8, 0xd86a5a, 0x7a8a6a]), hat: true });
  person.position.set(-0.05, 0.28, 0);
  person.scale.setScalar(0.85);
  g.add(person);

  g.traverse((o) => { o.castShadow = true; });
  return g;
}

function makeSmallBoat() {
  const g = new THREE.Group();
  // hull
  const hullGeo = new THREE.BoxGeometry(1.6, 0.25, 0.7);
  const hp = hullGeo.attributes.position;
  for (let i = 0; i < hp.count; i++) {
    const x = hp.getX(i);
    const y = hp.getY(i);
    if (y > 0) {
      hp.setX(i, x * 0.85);
      hp.setZ(i, hp.getZ(i) * 0.85);
    }
    // point the ends
    if (Math.abs(x) > 0.6) {
      const t = (Math.abs(x) - 0.6) / 0.2;
      hp.setZ(i, hp.getZ(i) * (1 - t * 0.6));
      hp.setY(i, y + t * 0.1);
    }
  }
  hullGeo.computeVertexNormals();
  const hull = new THREE.Mesh(hullGeo, mat(0x9a7a5a, { roughness: 0.9 }));
  hull.position.y = 0.12;
  hull.castShadow = true;
  g.add(hull);
  // interior
  const inner = box(1.0, 0.08, 0.45, mat(0x7a6048));
  inner.position.y = 0.18;
  g.add(inner);

  g.traverse((o) => { o.castShadow = true; });
  return g;
}

function spawnBoat(type = 'raft') {
  const mesh = type === 'raft' ? makeBambooRaft() : makeSmallBoat();
  world.add(mesh);
  boats.push({
    mesh,
    t: Math.random(),
    speed: type === 'raft' ? rand(0.008, 0.014) : rand(0.012, 0.018),
    dir: Math.random() > 0.5 ? 1 : -1,
    bobPhase: rand(0, Math.PI * 2),
  });
}

spawnBoat('raft');
spawnBoat('raft');
spawnBoat('raft');
spawnBoat('boat');

// ---------- Tiny people (inhabitants) ----------
const people = [];

function makePerson(opts = {}) {
  const {
    shirt = pick([0xe86a5a, 0x4a8ad8, 0x6ab86a, 0xf2c85a, 0xf0ece6, 0xd88ab8, 0x5ab8a8]),
    pants = pick([0x4a4a5a, 0x6a5a4a, 0x3a4a6a, 0x5a5a5a]),
    hat = false,
    seated = false,
  } = opts;
  const g = new THREE.Group();
  const legH = seated ? 0.12 : 0.2;
  const legMat = mat(pants);
  [-0.05, 0.05].forEach((sx) => {
    const leg = box(0.06, legH, 0.06, legMat);
    leg.position.set(sx, legH / 2, 0);
    leg.name = 'leg';
    leg.userData.side = sx > 0 ? 1 : -1;
    g.add(leg);
  });

  const torso = box(0.18, 0.22, 0.12, mat(shirt));
  torso.position.y = legH + 0.11;
  g.add(torso);

  const head = sph(0.085, 8, mat(0xf2d6b8, { roughness: 0.7 }));
  head.position.y = legH + 0.22 + 0.1;
  g.add(head);

  // hair
  const hair = sph(0.09, 8, mat(0x2a2a2a));
  hair.position.y = legH + 0.22 + 0.13;
  hair.scale.y = 0.6;
  hair.scale.z = 0.9;
  g.add(hair);

  if (hat) {
    const brim = cyl(0.16, 0.16, 0.025, 8, mat(0xd8c090));
    brim.position.y = legH + 0.22 + 0.18;
    g.add(brim);
    const crown = cone(0.11, 0.12, 8, mat(0xdcc890));
    crown.position.y = legH + 0.22 + 0.25;
    g.add(crown);
  }

  // arms
  [-0.12, 0.12].forEach((sx) => {
    const arm = box(0.05, 0.18, 0.05, mat(shirt));
    arm.position.set(sx, legH + 0.1, 0);
    arm.name = 'arm';
    arm.userData.side = sx > 0 ? 1 : -1;
    g.add(arm);
  });

  g.traverse((o) => { o.castShadow = true; });
  return g;
}

function spawnWalker() {
  const mesh = makePerson({ hat: Math.random() > 0.75 });
  const scale = rand(0.85, 1.0);
  mesh.scale.setScalar(scale);
  world.add(mesh);
  // walk along a segment on the promenade/street
  const paths = [
    { a: new THREE.Vector3(-10, 0, 4.5), b: new THREE.Vector3(10, 0, 4.5) },
    { a: new THREE.Vector3(-10, 0, 9.0), b: new THREE.Vector3(10, 0, 9.0) },
    { a: new THREE.Vector3(-4, 0, 1.5), b: new THREE.Vector3(-2, 0, 3.8) },
    { a: new THREE.Vector3(6, 0, 3.0), b: new THREE.Vector3(10, 0, 1.5) },
  ];
  const path = pick(paths);
  people.push({
    mesh,
    type: 'walker',
    a: path.a.clone(),
    b: path.b.clone(),
    t: Math.random(),
    speed: rand(0.015, 0.03),
    dir: Math.random() > 0.5 ? 1 : -1,
    phase: rand(0, Math.PI * 2),
  });
}

function spawnSitter(x, z, rot = 0) {
  const mesh = makePerson({ seated: true, hat: Math.random() > 0.7 });
  mesh.position.set(x, 0, z);
  mesh.rotation.y = rot;
  mesh.scale.setScalar(0.9);
  world.add(mesh);
  people.push({
    mesh,
    type: 'sitter',
    phase: rand(0, Math.PI * 2),
    baseY: 0,
  });
}

function spawnDancer(x, z) {
  const mesh = makePerson({ shirt: pick([0xe86a8a, 0xf2a0c0, 0x8a6ad8]), hat: false });
  mesh.position.set(x, 0, z);
  mesh.scale.setScalar(0.9);
  world.add(mesh);
  people.push({
    mesh,
    type: 'dancer',
    phase: rand(0, Math.PI * 2),
    baseX: x,
    baseZ: z,
  });
}

// walkers
for (let i = 0; i < 10; i++) spawnWalker();

// sitters on benches / by river
spawnSitter(-5, 3.5, 0.2);
spawnSitter(-4.5, 3.5, -0.1);
spawnSitter(6.5, 3.6, Math.PI + 0.2);
spawnSitter(-8, 3.6, -0.3);

// a couple of dancers / tai-chi-ish movers in the plaza
spawnDancer(-3.5, 1.0);
spawnDancer(-4.5, 1.5);

// photographer/tourist near elephant trunk hill
const photographer = makePerson({ shirt: 0xf2a040, pants: 0x4a5a6a, hat: true });
photographer.position.set(7.8, 0, 2.2);
photographer.rotation.y = 0.6;
photographer.scale.setScalar(0.9);
world.add(photographer);
people.push({ mesh: photographer, type: 'photo', phase: rand(0, Math.PI * 2) });

// ---------- Street furniture and details ----------
function makeBench(x, z, rot = 0) {
  const g = new THREE.Group();
  const wood = mat(0xb88a5a, { roughness: 0.9 });
  const seat = box(0.9, 0.08, 0.35, wood);
  seat.position.y = 0.28;
  g.add(seat);
  const back = box(0.9, 0.35, 0.06, wood);
  back.position.set(0, 0.48, -0.14);
  back.rotation.x = -0.15;
  g.add(back);
  [[-0.35, -0.12], [0.35, -0.12], [-0.35, 0.12], [0.35, 0.12]].forEach(([lx, lz]) => {
    const leg = box(0.06, 0.28, 0.06, mat(0x6a6a6a, { metalness: 0.3 }));
    leg.position.set(lx, 0.14, lz);
    g.add(leg);
  });
  g.position.set(x, 0, z);
  g.rotation.y = rot;
  g.traverse((o) => { o.castShadow = true; o.receiveShadow = true; });
  world.add(g);
}
makeBench(-5, 3.4, 0);
makeBench(6.5, 3.5, Math.PI);
makeBench(-8, 3.5, 0);

function makeLamp(x, z) {
  const g = new THREE.Group();
  const pole = cyl(0.04, 0.05, 1.8, 6, mat(0x5a5a5a, { metalness: 0.4, roughness: 0.6 }));
  pole.position.y = 0.9;
  g.add(pole);
  const arm = box(0.35, 0.04, 0.04, mat(0x5a5a5a, { metalness: 0.4, roughness: 0.6 }));
  arm.position.set(0.15, 1.78, 0);
  g.add(arm);
  const lampMat = mat(0xfff0c0, { emissive: 0xffd88a, emissiveIntensity: 0.8, roughness: 0.3 });
  lanternMaterials.push(lampMat);
  const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 0.2, 6), lampMat);
  lamp.position.set(0.32, 1.65, 0);
  g.add(lamp);
  const cap = cone(0.14, 0.1, 6, mat(0x5a5a5a, { metalness: 0.4 }));
  cap.position.set(0.32, 1.78, 0);
  g.add(cap);
  g.position.set(x, 0, z);
  g.traverse((o) => { o.castShadow = true; });
  world.add(g);
}
[[-11, 4.2], [-5, 4.2], [1, 4.2], [7, 4.2], [12, 4.5], [-11, 9.8], [-2, 9.8], [6, 9.8]].forEach(([x, z]) => makeLamp(x, z));

function makeStoneLion(x, z, rot = 0) {
  const g = new THREE.Group();
  const stone = mat(0xd8d0c0, { roughness: 0.9 });
  const base = box(0.5, 0.2, 0.6, stone);
  base.position.y = 0.1;
  g.add(base);
  const body = box(0.35, 0.35, 0.45, stone);
  body.position.y = 0.38;
  g.add(body);
  const head = box(0.32, 0.32, 0.28, stone);
  head.position.set(0, 0.62, 0.12);
  g.add(head);
  // mane bumps
  [[-0.16,0.62,0.08],[0.16,0.62,0.08],[-0.14,0.75,0.08],[0.14,0.75,0.08]].forEach(([bx,by,bz]) => {
    const b = sph(0.07, 5, stone);
    b.position.set(bx, by, bz);
    g.add(b);
  });
  g.position.set(x, 0, z);
  g.rotation.y = rot;
  g.traverse((o) => { o.castShadow = true; o.receiveShadow = true; });
  world.add(g);
}
// Guardian lions near the pagoda plaza entrance
makeStoneLion(-5.5, 2.2, 0.2);
makeStoneLion(-2.5, 2.2, -0.2);

// Small vendor cart on the street
function makeVendorCart(x, z, rot = 0) {
  const g = new THREE.Group();
  const cart = box(0.9, 0.5, 0.55, mat(0xc89a6a, { roughness: 0.9 }));
  cart.position.y = 0.55;
  g.add(cart);
  const top = box(0.95, 0.06, 0.6, mat(0xd86a5a));
  top.position.y = 0.85;
  g.add(top);
  // canopy
  const canopy = box(0.95, 0.05, 0.7, mat(0xf2e6c8));
  canopy.position.set(0, 1.25, -0.05);
  canopy.rotation.x = -0.1;
  g.add(canopy);
  [[-0.4,0.25], [0.4,0.25], [-0.4,-0.25], [0.4,-0.25]].forEach(([px,pz]) => {
    const pole = cyl(0.02,0.02,0.7,5, mat(0x8a7a6a));
    pole.position.set(px, 0.95, pz);
    g.add(pole);
  });
  // wheels
  [-0.45, 0.45].forEach((wx) => {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.14,0.14,0.06,10), mat(0x5a4a3a));
    w.rotation.x = Math.PI/2;
    w.position.set(wx, 0.14, 0.3);
    g.add(w);
  });
  // fruit/display items
  const colors = [0xf28a40, 0xf2c840, 0xe86a5a];
  for (let i = 0; i < 6; i++) {
    const fruit = sph(0.07, 6, mat(pick(colors)));
    fruit.position.set(-0.25 + i * 0.1, 0.88, rand(-0.1, 0.1));
    g.add(fruit);
  }
  g.position.set(x, 0, z);
  g.rotation.y = rot;
  g.traverse((o) => { o.castShadow = true; o.receiveShadow = true; });
  world.add(g);
}
makeVendorCart(-1.5, 8.2, 0.1);
makeVendorCart(5, 8.4, -0.15);

// A little "Guilin" stone marker / welcome rock near plaza
function makeWelcomeStone() {
  const g = new THREE.Group();
  const rock = sph(0.9, 7, mat(0x9aa89a, { flat: true, roughness: 1 }));
  rock.scale.set(1.4, 0.9, 0.7);
  rock.position.y = 0.55;
  g.add(rock);
  const rock2 = sph(0.6, 7, mat(0x8f9f8f, { flat: true, roughness: 1 }));
  rock2.scale.set(1.2, 0.8, 0.8);
  rock2.position.set(0.6, 0.35, 0.2);
  g.add(rock2);
  // red accent (like painted characters suggestion)
  const plaque = box(0.7, 0.25, 0.08, mat(0xc85a4a, { roughness: 0.7 }));
  plaque.position.set(0, 0.65, 0.52);
  g.add(plaque);
  const plaqueGold = box(0.5, 0.12, 0.02, mat(0xf2d070, { roughness: 0.5 }));
  plaqueGold.position.set(0, 0.65, 0.57);
  g.add(plaqueGold);
  g.position.set(-9.5, 0, 2.5);
  g.rotation.y = 0.4;
  g.traverse((o) => { o.castShadow = true; o.receiveShadow = true; });
  world.add(g);
}
makeWelcomeStone();

// ---------- Clouds ----------
const clouds = [];
function makeCloud(x, y, z, scale = 1) {
  const g = new THREE.Group();
  const matCloud = mat(0xffffff, { roughness: 1, flat: true, transparent: true, opacity: 0.85 });
  const puffs = 4 + Math.floor(Math.random() * 4);
  for (let i = 0; i < puffs; i++) {
    const puff = sph(rand(0.8, 1.5) * scale, 7, matCloud);
    puff.position.set((i - puffs / 2) * 0.9 * scale + rand(-0.2, 0.2), rand(-0.1, 0.25) * scale, rand(-0.5, 0.5) * scale);
    puff.scale.y = 0.5;
    puff.scale.z = 0.7;
    puff.castShadow = false;
    puff.receiveShadow = false;
    g.add(puff);
  }
  g.position.set(x, y, z);
  g.userData = { speed: rand(0.15, 0.35), baseX: x, range: rand(18, 30), phase: rand(0, Math.PI * 2) };
  world.add(g);
  clouds.push(g);
  return g;
}
[
  [-18, 14, -18, 1.2], [10, 15, -22, 1.0], [28, 13, -5, 0.9],
  [-28, 12, 8, 0.8], [5, 16, 18, 1.1], [-5, 13.5, -28, 1.3],
].forEach(([x,y,z,s]) => makeCloud(x,y,z,s));

// ---------- Drifting mist / particles ----------
const mistParticles = [];
function makeMist() {
  const count = 90;
  const geo = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const speeds = [];
  for (let i = 0; i < count; i++) {
    positions[i * 3] = rand(-30, 30);
    positions[i * 3 + 1] = rand(0.2, 8);
    positions[i * 3 + 2] = rand(-25, 25);
    speeds.push({ vx: rand(0.05, 0.18), vz: rand(-0.02, 0.02), phase: rand(0, Math.PI * 2) });
  }
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const matP = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.35,
    transparent: true,
    opacity: 0.25,
    depthWrite: false,
  });
  const points = new THREE.Points(geo, matP);
  world.add(points);
  return { points, speeds, mat: matP };
}
const mist = makeMist();

// Firefly / lantern spark particles (more visible at night)
const sparkles = [];
function makeSparkles() {
  const count = 40;
  const geo = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const data = [];
  for (let i = 0; i < count; i++) {
    positions[i * 3] = rand(-15, 15);
    positions[i * 3 + 1] = rand(0.5, 4.5);
    positions[i * 3 + 2] = rand(-5, 14);
    data.push({ phase: rand(0, Math.PI * 2), speed: rand(0.4, 1.0), baseY: positions[i * 3 + 1] });
  }
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const m = new THREE.PointsMaterial({
    color: 0xffe6a0,
    size: 0.18,
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
  });
  const points = new THREE.Points(geo, m);
  world.add(points);
  return { points, data, mat: m };
}
const spark = makeSparkles();

// ---------- Birds (simple flying V shapes) ----------
const birds = [];
function makeBird() {
  const g = new THREE.Group();
  const matBird = mat(0x3a3a3a, { roughness: 1 });
  const body = box(0.25, 0.05, 0.06, matBird);
  g.add(body);
  const wingGeo = new THREE.BoxGeometry(0.22, 0.02, 0.18);
  const lw = new THREE.Mesh(wingGeo, matBird);
  lw.position.set(0, 0, -0.12);
  lw.name = 'lw';
  g.add(lw);
  const rw = new THREE.Mesh(wingGeo, matBird);
  rw.position.set(0, 0, 0.12);
  rw.name = 'rw';
  g.add(rw);
  g.traverse((o) => { o.castShadow = true; });
  return g;
}
function spawnBird() {
  const mesh = makeBird();
  const scale = rand(0.6, 1.0);
  mesh.scale.setScalar(scale);
  world.add(mesh);
  birds.push({
    mesh,
    t: Math.random(),
    speed: rand(0.008, 0.015),
    radius: rand(10, 22),
    cx: rand(-5, 5),
    cz: rand(-5, 5),
    y: rand(8, 14),
    phase: rand(0, Math.PI * 2),
    dir: Math.random() > 0.5 ? 1 : -1,
  });
}
for (let i = 0; i < 6; i++) spawnBird();

// ---------- Camera viewpoints ----------
const views = [
  { pos: new THREE.Vector3(28, 20, 28), target: new THREE.Vector3(0, 2.5, 0), label: 'Overview' },
  { pos: new THREE.Vector3(12, 6, 16), target: new THREE.Vector3(-2, 1.5, 6), label: 'West Street' },
  { pos: new THREE.Vector3(-14, 7, -6), target: new THREE.Vector3(-4, 2.5, -2), label: 'Twin Pagodas' },
  { pos: new THREE.Vector3(22, 6, 6), target: new THREE.Vector3(10, 1.5, 0), label: 'Elephant Trunk Hill' },
  { pos: new THREE.Vector3(-2, 10, -18), target: new THREE.Vector3(0, 2, -2), label: 'Karst Panorama' },
];
let viewIndex = 0;
let camAnim = null;

function goToView(idx) {
  viewIndex = (idx + views.length) % views.length;
  const v = views[viewIndex];
  camAnim = {
    fromPos: camera.position.clone(),
    toPos: v.pos.clone(),
    fromTarget: controls.target.clone(),
    toTarget: v.target.clone(),
    t: 0,
    dur: 1.4,
  };
  controls.enabled = false;
}
document.getElementById('btn-views').addEventListener('click', () => {
  goToView(viewIndex + 1);
});

// ---------- Animation ----------
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const t = clock.elapsedTime;

  // camera animation
  if (camAnim) {
    camAnim.t += dt / camAnim.dur;
    const k = camAnim.t >= 1 ? 1 : (1 - Math.pow(1 - camAnim.t, 3));
    camera.position.lerpVectors(camAnim.fromPos, camAnim.toPos, k);
    controls.target.lerpVectors(camAnim.fromTarget, camAnim.toTarget, k);
    controls.update();
    if (camAnim.t >= 1) {
      camAnim = null;
      controls.enabled = true;
    }
  } else {
    controls.update();
  }

  // time blend
  stepTimeBlend(dt);

  // water shimmer
  if (river.waterMat) {
    river.waterMat.opacity = 0.78 + Math.sin(t * 0.8) * 0.04;
    // subtle color shift
    const base = new THREE.Color(0x7fc3d8);
    const shift = new THREE.Color(0x9fd8e8);
    river.waterMat.color.copy(base).lerp(shift, (Math.sin(t * 0.6) + 1) * 0.15);
  }

  // vehicles on road
  vehicles.forEach((v) => {
    v.t = (v.t + v.speed * dt) % 1;
    const p = roadCurve.getPointAt(v.t);
    const ahead = roadCurve.getPointAt((v.t + 0.01) % 1);
    const tangent = ahead.clone().sub(p).normalize();
    // offset to the side a bit
    const normal = new THREE.Vector3(-tangent.z, 0, tangent.x);
    v.mesh.position.copy(p).add(normal.multiplyScalar(v.offset));
    v.mesh.position.y = 0.05;
    v.mesh.rotation.y = Math.atan2(tangent.x, tangent.z);
    if (v.bob) {
      v.mesh.position.y += Math.sin(t * 10 + v.t * 30) * 0.01;
    }
  });

  // boats on river
  boats.forEach((b) => {
    b.t = (b.t + b.speed * dt * (b.dir > 0 ? 1 : -1));
    if (b.t > 1) b.t -= 1;
    if (b.t < 0) b.t += 1;
    const p = riverCurve.getPointAt(b.t);
    const ahead = riverCurve.getPointAt((b.t + (b.dir > 0 ? 0.01 : 0.99)) % 1);
    const tangent = ahead.clone().sub(p).normalize();
    b.mesh.position.copy(p);
    b.mesh.position.y = -0.05 + Math.sin(t * 1.5 + b.bobPhase) * 0.035;
    b.mesh.rotation.y = Math.atan2(tangent.x, tangent.z);
    b.mesh.rotation.z = Math.sin(t * 1.2 + b.bobPhase) * 0.025;
    b.mesh.rotation.x = Math.sin(t * 0.9 + b.bobPhase) * 0.015;
  });

  // people
  people.forEach((p) => {
    if (p.type === 'walker') {
      p.t += p.speed * dt * p.dir;
      if (p.t > 1) { p.t = 1; p.dir *= -1; }
      if (p.t < 0) { p.t = 0; p.dir *= -1; }
      const pos = p.a.clone().lerp(p.b, p.t);
      p.mesh.position.copy(pos);
      // face direction
      const dirVec = p.b.clone().sub(p.a).multiplyScalar(p.dir);
      p.mesh.rotation.y = Math.atan2(dirVec.x, dirVec.z);
      // walk cycle
      const swing = Math.sin(t * 6 + p.phase) * 0.5;
      p.mesh.traverse((o) => {
        if (o.name === 'leg') o.rotation.x = swing * o.userData.side * 0.6;
        if (o.name === 'arm') o.rotation.x = -swing * o.userData.side * 0.6;
      });
      p.mesh.position.y = Math.abs(Math.sin(t * 6 + p.phase)) * 0.015;
    } else if (p.type === 'sitter') {
      // gentle idle bob
      p.mesh.position.y = Math.sin(t * 1.5 + p.phase) * 0.008;
      p.mesh.traverse((o) => {
        if (o.name === 'arm') o.rotation.x = Math.sin(t * 1.2 + p.phase) * 0.1;
      });
    } else if (p.type === 'dancer') {
      // simple tai-chi / dance sway
      p.mesh.rotation.y = Math.sin(t * 0.8 + p.phase) * 0.6;
      p.mesh.position.y = Math.abs(Math.sin(t * 1.6 + p.phase)) * 0.03;
      p.mesh.traverse((o) => {
        if (o.name === 'arm') {
          o.rotation.x = Math.sin(t * 1.2 + p.phase + o.userData.side) * 0.6;
          o.rotation.z = Math.sin(t * 0.8 + p.phase) * 0.3 * o.userData.side;
        }
      });
    } else if (p.type === 'photo') {
      // slight lean like taking a photo
      p.mesh.rotation.x = Math.sin(t * 0.7 + p.phase) * 0.03;
      p.mesh.traverse((o) => {
        if (o.name === 'arm') o.rotation.x = -0.8 + Math.sin(t * 0.5 + p.phase) * 0.05;
      });
    }
  });

  // sway plants
  swayingPlants.forEach((p) => {
    const s = p.userData.sway;
    if (!s) return;
    p.rotation.x = Math.sin(t * s.speed + s.phase) * s.amp;
    p.rotation.z = Math.cos(t * s.speed * 0.8 + s.phase) * s.amp * 0.7;
  });

  // clouds
  clouds.forEach((c) => {
    c.position.x += c.userData.speed * dt;
    if (c.position.x > 45) c.position.x = -45;
  });

  // mist
  const mp = mist.points.geometry.attributes.position;
  for (let i = 0; i < mist.speeds.length; i++) {
    let x = mp.getX(i);
    let y = mp.getY(i);
    let z = mp.getZ(i);
    const s = mist.speeds[i];
    x += s.vx * dt;
    z += Math.sin(t * 0.2 + s.phase) * 0.01;
    y += Math.sin(t * 0.3 + s.phase) * 0.003;
    if (x > 35) x = -35;
    mp.setXYZ(i, x, y, z);
  }
  mp.needsUpdate = true;
  // mist more visible at golden hour / day, less at night
  mist.mat.opacity = lerp(mist.mat.opacity, timeIndex === 1 ? 0.32 : (timeIndex === 2 ? 0.12 : 0.2), 0.05);

  // sparkles (fireflies at night)
  const sp = spark.points.geometry.attributes.position;
  for (let i = 0; i < spark.data.length; i++) {
    const d = spark.data[i];
    sp.setY(i, d.baseY + Math.sin(t * d.speed + d.phase) * 0.35);
    sp.setX(i, sp.getX(i) + Math.sin(t * 0.2 + d.phase) * 0.003);
  }
  sp.needsUpdate = true;
  spark.mat.opacity = lerp(spark.mat.opacity, timeIndex === 2 ? 0.85 : (timeIndex === 1 ? 0.25 : 0.0), 0.04);

  // birds
  birds.forEach((b) => {
    b.t += b.speed * dt * b.dir;
    const angle = b.t * Math.PI * 2;
    b.mesh.position.set(
      b.cx + Math.cos(angle) * b.radius,
      b.y + Math.sin(angle * 2) * 0.6,
      b.cz + Math.sin(angle) * b.radius * 0.6
    );
    b.mesh.rotation.y = -angle + (b.dir > 0 ? Math.PI / 2 : -Math.PI / 2);
    const flap = Math.sin(t * 6 + b.phase) * 0.45;
    const lw = b.mesh.getObjectByName('lw');
    const rw = b.mesh.getObjectByName('rw');
    if (lw) lw.rotation.x = flap;
    if (rw) rw.rotation.x = -flap;
  });

  renderer.render(scene, camera);
}

// ---------- Resize ----------
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ---------- Init ----------
applyTimeModeImmediate(0);
targetTimeMode(0);
// Start at a nice angle
camera.position.set(26, 18, 24);
controls.target.set(0, 2.5, 0);
controls.update();
animate();
