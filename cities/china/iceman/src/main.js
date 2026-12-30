import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

/* ==========================================================
   THE MINIATURE CHINESE CITY — Lijiang (丽江)
   A living diorama of Dayan Old Town, Yunnan, China.
   Everything is built procedurally with code.
   ========================================================== */

const canvas = document.getElementById('c');
const loadingEl = document.getElementById('loading');
const loadingFill = document.getElementById('loading-fill');
const loadingText = document.getElementById('loading-text');

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.setClearColor(0xdbe9f2, 1);

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0xdbe9f2, 0.012);

const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 200);
camera.position.set(18, 14, 18);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 1.5, 0);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.maxPolarAngle = Math.PI / 2.12;
controls.minDistance = 8;
controls.maxDistance = 42;
controls.enablePan = true;
controls.panSpeed = 0.8;
controls.rotateSpeed = 0.8;
controls.zoomSpeed = 0.7;
controls.autoRotate = false;
controls.autoRotateSpeed = 0.35;

/* ---------- state ---------- */
const clock = new THREE.Clock();
const world = new THREE.Group();
scene.add(world);

const animated = []; // { update(t, dt) }
const walkers = [];
const vehicles = [];
const lanternLights = [];
const windowMaterials = [];
const waterMaterials = [];
const cloudPuffs = [];
const petals = [];
const ducks = [];
const birds = [];
const smokePuffs = [];

const state = {
  mode: 'day', // day | golden | night
  tour: false,
  tourAngle: 0,
};

/* ---------- helpers ---------- */
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function lerp(a, b, t) { return a + (b - a) * t; }
function rand(a = 0, b = 1) { return a + Math.random() * (b - a); }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function setLoading(pct, text) {
  loadingFill.style.width = `${pct}%`;
  if (text) loadingText.textContent = text;
}

function makeMat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.8,
    metalness: opts.metalness ?? 0.05,
    flatShading: opts.flatShading ?? false,
    emissive: opts.emissive ?? 0x000000,
    emissiveIntensity: opts.emissiveIntensity ?? 0,
    transparent: opts.transparent ?? false,
    opacity: opts.opacity ?? 1,
    side: opts.side ?? THREE.FrontSide,
  });
}

function box(w, h, d, mat) {
  const g = new THREE.BoxGeometry(w, h, d);
  const m = new THREE.Mesh(g, mat);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function cyl(rt, rb, h, seg, mat) {
  const g = new THREE.CylinderGeometry(rt, rb, h, seg);
  const m = new THREE.Mesh(g, mat);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function sphere(r, seg, mat) {
  const g = new THREE.SphereGeometry(r, seg, seg);
  const m = new THREE.Mesh(g, mat);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function addTo(parent, child, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1) {
  child.position.set(x, y, z);
  child.rotation.set(rx, ry, rz);
  if (typeof s === 'number') child.scale.setScalar(s);
  else child.scale.set(s.x, s.y, s.z);
  parent.add(child);
  return child;
}

function shadowify(obj, cast = true, receive = true) {
  obj.traverse((n) => {
    if (n.isMesh) {
      n.castShadow = cast;
      n.receiveShadow = receive;
    }
  });
  return obj;
}

function makeLabelTexture(lines, opts = {}) {
  const w = opts.w || 256;
  const h = opts.h || 128;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, w, h);
  // background
  const bg = opts.bg || '#7a3e2e';
  const fg = opts.fg || '#f5e6c8';
  const radius = opts.radius || 18;
  ctx.fillStyle = bg;
  roundRect(ctx, 6, 6, w - 12, h - 12, radius);
  ctx.fill();
  // border
  ctx.strokeStyle = opts.border || '#d8c08a';
  ctx.lineWidth = 5;
  roundRect(ctx, 14, 14, w - 28, h - 28, radius - 6);
  ctx.stroke();
  // text
  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const arr = Array.isArray(lines) ? lines : [lines];
  const main = arr[0] || '';
  const sub = arr[1] || '';
  ctx.font = `bold ${opts.fontSize || 52}px "Noto Serif SC", "Songti SC", serif`;
  ctx.fillText(main, w / 2, sub ? h / 2 - 14 : h / 2 + 2);
  if (sub) {
    ctx.font = `${opts.subSize || 22}px "DM Sans", sans-serif`;
    ctx.globalAlpha = 0.9;
    ctx.fillText(sub, w / 2, h / 2 + 28);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function roundRect(ctx, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function makeSign(text, sub, opts = {}) {
  const tex = makeLabelTexture([text, sub], opts);
  const w = opts.width || 1.6;
  const h = opts.height || 0.8;
  const group = new THREE.Group();
  const board = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, 0.08),
    new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7, metalness: 0.05 })
  );
  board.castShadow = true;
  board.receiveShadow = true;
  group.add(board);
  const poleMat = makeMat(0x6a4a32, { roughness: 0.85 });
  const pole = box(0.08, opts.poleH || 1.4, 0.08, poleMat);
  pole.position.y = -h / 2 - (opts.poleH || 1.4) / 2 + 0.05;
  group.add(pole);
  return group;
}

function makeHangingSign(text, opts = {}) {
  const tex = makeLabelTexture(text, { w: 256, h: 160, bg: opts.bg || '#6b3a2a', fg: '#f7ecd0', fontSize: 48, radius: 14 });
  const w = opts.w || 0.9;
  const h = opts.h || 0.56;
  const g = new THREE.Group();
  const board = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, 0.05),
    new THREE.MeshStandardMaterial({ map: tex, roughness: 0.75 })
  );
  board.castShadow = true;
  g.add(board);
  // hanger
  const hangerMat = makeMat(0x5a4632, { roughness: 0.9 });
  const arm = box(0.04, 0.04, 0.45, hangerMat);
  arm.position.set(0, h / 2 + 0.02, -0.2);
  g.add(arm);
  const rope = box(0.02, 0.18, 0.02, hangerMat);
  rope.position.set(0, h / 2 + 0.11, -0.02);
  g.add(rope);
  return g;
}
/* ==========================================================
   LIGHTING
   ========================================================== */
const ambient = new THREE.AmbientLight(0xffffff, 0.65);
scene.add(ambient);

const hemi = new THREE.HemisphereLight(0xcfe8ff, 0x8a7a5a, 0.55);
scene.add(hemi);

const sun = new THREE.DirectionalLight(0xfff1d6, 1.45);
sun.position.set(18, 28, 14);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
const d = 26;
sun.shadow.camera.left = -d;
sun.shadow.camera.right = d;
sun.shadow.camera.top = d;
sun.shadow.camera.bottom = -d;
sun.shadow.camera.near = 1;
sun.shadow.camera.far = 80;
sun.shadow.bias = -0.0005;
sun.shadow.normalBias = 0.02;
scene.add(sun);
scene.add(sun.target);

const moonLight = new THREE.DirectionalLight(0x8fb5ff, 0.0);
moonLight.position.set(-14, 20, -10);
scene.add(moonLight);

const warmFill = new THREE.PointLight(0xffc98a, 0.0, 40, 2);
warmFill.position.set(0, 8, 0);
scene.add(warmFill);

/* ==========================================================
   DIORAMA BASE
   ========================================================== */
function buildBase() {
  const baseGroup = new THREE.Group();
  world.add(baseGroup);

  // main platform (a chunky miniature base)
  const topGeo = new THREE.CylinderGeometry(14.5, 15.2, 1.2, 48);
  const topMat = makeMat(0xcbb89a, { roughness: 0.95 });
  const top = new THREE.Mesh(topGeo, topMat);
  top.position.y = -0.6;
  top.receiveShadow = true;
  top.castShadow = true;
  baseGroup.add(top);

  // grassy rim
  const rimGeo = new THREE.CylinderGeometry(14.9, 15.6, 0.45, 48);
  const rimMat = makeMat(0x7ea86a, { roughness: 1 });
  const rim = new THREE.Mesh(rimGeo, rimMat);
  rim.position.y = -0.25;
  rim.receiveShadow = true;
  baseGroup.add(rim);

  // lower wooden/earth layer
  const lowerGeo = new THREE.CylinderGeometry(15.2, 14.2, 1.4, 48);
  const lowerMat = makeMat(0x8a6a4f, { roughness: 0.95 });
  const lower = new THREE.Mesh(lowerGeo, lowerMat);
  lower.position.y = -1.5;
  lower.receiveShadow = true;
  lower.castShadow = true;
  baseGroup.add(lower);

  // bottom plinth
  const plinthGeo = new THREE.CylinderGeometry(14.4, 14.8, 0.6, 48);
  const plinthMat = makeMat(0x6d543f, { roughness: 0.95 });
  const plinth = new THREE.Mesh(plinthGeo, plinthMat);
  plinth.position.y = -2.4;
  plinth.receiveShadow = true;
  baseGroup.add(plinth);

  // ground disc (cobblestone/plaza mix)
  const groundGeo = new THREE.CircleGeometry(14.2, 64);
  const groundMat = makeMat(0xd8ccb5, { roughness: 1 });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = 0.01;
  ground.receiveShadow = true;
  baseGroup.add(ground);

  // subtle stone patches
  for (let i = 0; i < 120; i++) {
    const a = rand(0, Math.PI * 2);
    const r = rand(0.5, 13.2);
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    if (isInCanal(x, z)) continue;
    const s = rand(0.18, 0.55);
    const stone = new THREE.Mesh(
      new THREE.CylinderGeometry(s, s * rand(0.8, 1.1), 0.04, rand(4, 7) | 0),
      makeMat(pick([0xcfc3aa, 0xd9ceb8, 0xc7baa0, 0xe2d8c4]), { roughness: 1 })
    );
    stone.position.set(x, 0.03, z);
    stone.rotation.y = rand(0, Math.PI);
    stone.receiveShadow = true;
    baseGroup.add(stone);
  }
}

/* ---------- canal path definition ---------- */
// Canal runs as a gentle S curve through the town
function canalCenterX(z) {
  return Math.sin(z * 0.22) * 2.2 + Math.sin(z * 0.55) * 0.6;
}
function canalWidth(z) {
  return 1.9 + Math.sin(z * 0.35) * 0.25;
}
function isInCanal(x, z) {
  const cx = canalCenterX(z);
  const w = canalWidth(z) * 0.5 + 0.5; // include banks
  return Math.abs(x - cx) < w && z > -11 && z < 11;
}
function isOnWater(x, z) {
  const cx = canalCenterX(z);
  const w = canalWidth(z) * 0.5;
  return Math.abs(x - cx) < w && z > -10.5 && z < 10.5;
}
/* ==========================================================
   CANAL
   ========================================================== */
function buildCanal() {
  const canalGroup = new THREE.Group();
  world.add(canalGroup);

  // Water surface: build a ribbon geometry along the canal curve
  const segments = 120;
  const zMin = -10.8;
  const zMax = 10.8;
  const positions = [];
  const uvs = [];
  const indices = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const z = lerp(zMin, zMax, t);
    const cx = canalCenterX(z);
    const w = canalWidth(z) * 0.5;
    // left and right bank points
    positions.push(cx - w, 0.06, z);
    positions.push(cx + w, 0.06, z);
    uvs.push(0, t * 4);
    uvs.push(1, t * 4);
    if (i < segments) {
      const a = i * 2;
      indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const waterGeo = new THREE.BufferGeometry();
  waterGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  waterGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  waterGeo.setIndex(indices);
  waterGeo.computeVertexNormals();

  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x7fc6d8,
    roughness: 0.18,
    metalness: 0.1,
    transparent: true,
    opacity: 0.82,
    emissive: 0x2a6a7a,
    emissiveIntensity: 0.08,
  });
  const water = new THREE.Mesh(waterGeo, waterMat);
  water.receiveShadow = true;
  canalGroup.add(water);
  waterMaterials.push(waterMat);

  // canal bed (darker, slightly lower)
  const bedPositions = [];
  const bedIndices = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const z = lerp(zMin, zMax, t);
    const cx = canalCenterX(z);
    const w = canalWidth(z) * 0.5;
    bedPositions.push(cx - w, -0.25, z);
    bedPositions.push(cx + w, -0.25, z);
    if (i < segments) {
      const a = i * 2;
      bedIndices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const bedGeo = new THREE.BufferGeometry();
  bedGeo.setAttribute('position', new THREE.Float32BufferAttribute(bedPositions, 3));
  bedGeo.setIndex(bedIndices);
  bedGeo.computeVertexNormals();
  const bed = new THREE.Mesh(bedGeo, makeMat(0x6a7a6a, { roughness: 1 }));
  canalGroup.add(bed);

  // stone banks
  for (let i = 0; i <= segments; i += 2) {
    const t = i / segments;
    const z = lerp(zMin, zMax, t);
    const cx = canalCenterX(z);
    const w = canalWidth(z) * 0.5;
    [-1, 1].forEach((side) => {
      const x = cx + side * (w + 0.18);
      const stone = new THREE.Mesh(
        new THREE.BoxGeometry(0.38, 0.28, 0.32),
        makeMat(pick([0x9a9486, 0xa8a294, 0x8e887a, 0xb0aa9c]), { roughness: 0.95 })
      );
      stone.position.set(x + rand(-0.05, 0.05), 0.08, z + rand(-0.05, 0.05));
      stone.rotation.y = rand(-0.2, 0.2);
      stone.rotation.x = rand(-0.05, 0.05);
      stone.castShadow = true;
      stone.receiveShadow = true;
      canalGroup.add(stone);
    });
  }

  // little water plants / moss tufts near banks
  for (let i = 0; i < 40; i++) {
    const z = rand(-9.5, 9.5);
    const cx = canalCenterX(z);
    const w = canalWidth(z) * 0.5;
    const side = pick([-1, 1]);
    const x = cx + side * (w + rand(0.25, 0.7));
    const tuft = makePlant(x, 0.02, z, rand(0.18, 0.35), pick([0x6a9a52, 0x7aaa5a, 0x5f8f4a]));
    canalGroup.add(tuft);
  }
}

function makePlant(x, y, z, scale, color) {
  const g = new THREE.Group();
  const mat = makeMat(color, { roughness: 1, flatShading: true });
  const count = 5 + Math.floor(Math.random() * 4);
  for (let i = 0; i < count; i++) {
    const blade = new THREE.Mesh(
      new THREE.ConeGeometry(0.08 * scale * 3, rand(0.4, 0.9) * scale * 3, 4),
      mat
    );
    blade.position.set(rand(-0.12, 0.12) * scale, rand(0.15, 0.35) * scale * 3, rand(-0.12, 0.12) * scale);
    blade.rotation.set(rand(-0.5, 0.5), rand(0, Math.PI), rand(-0.5, 0.5));
    blade.castShadow = true;
    g.add(blade);
  }
  g.position.set(x, y, z);
  return g;
}
/* ==========================================================
   BRIDGES
   ========================================================== */
function buildBridge(z, opts = {}) {
  const group = new THREE.Group();
  const cx = canalCenterX(z);
  const w = canalWidth(z) * 0.5 + 0.6;
  const span = w * 2;
  const archH = opts.archH || 0.55;
  const deckW = opts.deckW || 1.4;
  const stoneMat = makeMat(0xb8b0a0, { roughness: 0.95 });
  const stoneDark = makeMat(0x9a9286, { roughness: 0.96 });

  // deck
  const deck = box(span + 0.6, 0.18, deckW, stoneMat);
  deck.position.set(cx, 0.42, z);
  deck.receiveShadow = true;
  deck.castShadow = true;
  group.add(deck);

  // arch blocks
  const steps = 7;
  for (let i = 0; i < steps; i++) {
    const t = (i / (steps - 1)) * 2 - 1; // -1..1
    const x = cx + t * w * 0.7;
    const y = 0.18 + Math.cos(t * Math.PI * 0.5) * archH * 0.6;
    const b = box(0.55, 0.22, deckW + 0.05, i % 2 === 0 ? stoneMat : stoneDark);
    b.position.set(x, y, z);
    b.castShadow = true;
    b.receiveShadow = true;
    group.add(b);
  }

  // side rails
  [-1, 1].forEach((side) => {
    const rail = box(span + 0.5, 0.18, 0.1, stoneDark);
    rail.position.set(cx, 0.62, z + side * (deckW / 2 - 0.05));
    rail.castShadow = true;
    rail.receiveShadow = true;
    group.add(rail);
    // posts
    for (let i = -2; i <= 2; i++) {
      const post = box(0.1, 0.38, 0.1, stoneDark);
      post.position.set(cx + i * (span / 5), 0.58, z + side * (deckW / 2 - 0.05));
      post.castShadow = true;
      group.add(post);
      // cap
      const cap = box(0.16, 0.06, 0.16, stoneMat);
      cap.position.set(cx + i * (span / 5), 0.8, z + side * (deckW / 2 - 0.05));
      group.add(cap);
    }
  });

  // small lantern posts on bridge ends
  [-1, 1].forEach((end) => {
    [-1, 1].forEach((side) => {
      const lantern = makeLanternPost(0.75);
      lantern.position.set(cx + end * (w + 0.1), 0.02, z + side * (deckW / 2 + 0.25));
      group.add(lantern);
    });
  });

  world.add(group);
  return group;
}
/* ==========================================================
   LANTERNS
   ========================================================== */
function makeLanternPost(height = 1.1, opts = {}) {
  const g = new THREE.Group();
  const wood = makeMat(0x6a4a32, { roughness: 0.9 });
  const pole = box(0.07, height, 0.07, wood);
  pole.position.y = height / 2;
  g.add(pole);

  const arm = box(0.06, 0.06, 0.35, wood);
  arm.position.set(0, height - 0.1, 0.14);
  g.add(arm);

  // lantern
  const lanternColor = opts.color || 0xd85a4a;
  const lantern = new THREE.Group();
  lantern.position.set(0, height - 0.45, 0.28);

  const topCap = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.1, 0.06, 6), makeMat(0x4a3a28));
  topCap.position.y = 0.18;
  lantern.add(topCap);
  const botCap = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.06, 0.06, 6), makeMat(0x4a3a28));
  botCap.position.y = -0.18;
  lantern.add(botCap);

  const bodyMat = new THREE.MeshStandardMaterial({
    color: lanternColor,
    roughness: 0.6,
    metalness: 0.05,
    emissive: new THREE.Color(0xffaa66),
    emissiveIntensity: 0.15,
    transparent: true,
    opacity: 0.92,
  });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.3, 8), bodyMat);
  body.castShadow = true;
  lantern.add(body);

  // tassel
  const tassel = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.02, 0.14, 6), makeMat(0xcaa24a));
  tassel.position.y = -0.28;
  lantern.add(tassel);

  g.add(lantern);

  // light source (activated at night)
  const light = new THREE.PointLight(0xffb06a, 0, 4.5, 2);
  light.position.set(0, height - 0.45, 0.28);
  g.add(light);
  lanternLights.push({ light, bodyMat, base: 0.15 });

  // gentle sway data
  g.userData.sway = { phase: rand(0, Math.PI * 2), amp: rand(0.008, 0.02), speed: rand(0.8, 1.4) };
  animated.push({
    update(t) {
      const s = g.userData.sway;
      lantern.rotation.z = Math.sin(t * s.speed + s.phase) * s.amp;
      lantern.rotation.x = Math.sin(t * s.speed * 0.7 + s.phase) * s.amp * 0.5;
    }
  });

  return g;
}

function makeHangingLantern(color = 0xd85a4a, scale = 1) {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.55,
    metalness: 0.05,
    emissive: new THREE.Color(0xffaa66),
    emissiveIntensity: 0.15,
    transparent: true,
    opacity: 0.92,
  });
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.16 * scale, 8, 8), bodyMat);
  body.scale.y = 1.2;
  body.castShadow = true;
  g.add(body);
  const capMat = makeMat(0x4a3a28);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.05 * scale, 0.09 * scale, 0.05 * scale, 6), capMat);
  top.position.y = 0.2 * scale;
  g.add(top);
  const bot = new THREE.Mesh(new THREE.CylinderGeometry(0.09 * scale, 0.04 * scale, 0.05 * scale, 6), capMat);
  bot.position.y = -0.2 * scale;
  g.add(bot);
  const tassel = new THREE.Mesh(new THREE.CylinderGeometry(0.008 * scale, 0.02 * scale, 0.18 * scale, 6), makeMat(0xd4b04a));
  tassel.position.y = -0.32 * scale;
  g.add(tassel);

  const light = new THREE.PointLight(0xffb06a, 0, 3.5, 2);
  light.position.set(0, -0.05, 0);
  g.add(light);
  lanternLights.push({ light, bodyMat, base: 0.15 });

  g.userData.sway = { phase: rand(0, Math.PI * 2), amp: rand(0.015, 0.04), speed: rand(1.0, 1.8) };
  animated.push({
    update(t) {
      const s = g.userData.sway;
      g.rotation.z = Math.sin(t * s.speed + s.phase) * s.amp;
      g.rotation.x = Math.sin(t * s.speed * 0.8 + s.phase * 1.3) * s.amp * 0.6;
    }
  });
  return g;
}
/* ==========================================================
   WATER WHEEL (iconic Lijiang landmark)
   ========================================================== */
function buildWaterWheel(x, y, z, scale = 1, rotationY = 0) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = rotationY;
  g.scale.setScalar(scale);

  const wood = makeMat(0x7a583a, { roughness: 0.9 });
  const woodDark = makeMat(0x5c402a, { roughness: 0.92 });

  // axle supports
  [-0.55, 0.55].forEach((sx) => {
    const post = box(0.22, 1.8, 0.25, woodDark);
    post.position.set(sx, 0.9, 0);
    g.add(post);
    const brace = box(0.18, 1.2, 0.18, woodDark);
    brace.position.set(sx, 0.55, 0.45);
    brace.rotation.x = -0.45;
    g.add(brace);
  });
  // cross beam
  const beam = box(1.5, 0.15, 0.2, woodDark);
  beam.position.set(0, 1.55, 0);
  g.add(beam);

  // wheel
  const wheel = new THREE.Group();
  wheel.position.set(0, 1.55, 0);
  g.add(wheel);

  const ringGeo = new THREE.TorusGeometry(1.0, 0.07, 8, 24);
  const ring = new THREE.Mesh(ringGeo, wood);
  ring.rotation.y = Math.PI / 2;
  ring.castShadow = true;
  wheel.add(ring);

  const innerRing = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.05, 8, 20), wood);
  innerRing.rotation.y = Math.PI / 2;
  wheel.add(innerRing);

  // spokes
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const spoke = box(0.06, 1.0, 0.1, wood);
    spoke.rotation.x = a;
    spoke.position.set(0, Math.sin(a) * 0.5, Math.cos(a) * 0.5);
    wheel.add(spoke);
  }

  // paddles
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const paddle = box(0.28, 0.02, 0.32, woodDark);
    const r = 1.0;
    paddle.position.set(0, Math.sin(a) * r, Math.cos(a) * r);
    paddle.rotation.x = a;
    paddle.castShadow = true;
    wheel.add(paddle);
  }

  // axle
  const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.3, 10), makeMat(0x5a4a3a));
  axle.rotation.z = Math.PI / 2;
  axle.position.set(0, 0, 0);
  wheel.add(axle);

  // water trough
  const trough = box(1.8, 0.25, 0.7, makeMat(0x8a7a6a, { roughness: 0.95 }));
  trough.position.set(0, 0.15, 0.75);
  trough.receiveShadow = true;
  g.add(trough);
  const troughInner = box(1.6, 0.18, 0.5, makeMat(0x6f9aa8, { roughness: 0.3, metalness: 0.1 }));
  troughInner.position.set(0, 0.22, 0.75);
  g.add(troughInner);

  // stone base
  const baseStone = box(2.2, 0.35, 1.8, makeMat(0x9a9486, { roughness: 0.98 }));
  baseStone.position.set(0, -0.05, 0.25);
  baseStone.receiveShadow = true;
  g.add(baseStone);

  animated.push({
    update(t) {
      wheel.rotation.x = t * 0.35;
    }
  });

  world.add(g);
  return g;
}
/* ==========================================================
   NAXI HOUSES
   ========================================================== */
function buildHouse(opts = {}) {
  const g = new THREE.Group();
  const w = opts.w || 2.2;
  const d = opts.d || 2.0;
  const h = opts.h || 1.6;
  const roofH = opts.roofH || 1.0;
  const wallColor = opts.wallColor || 0xefe8da;
  const trimColor = opts.trimColor || 0x5a3f2a;
  const roofColor = opts.roofColor || 0x6a6a6a;
  const accent = opts.accent || 0x8b4a3a;

  const wallMat = makeMat(wallColor, { roughness: 0.92 });
  const trimMat = makeMat(trimColor, { roughness: 0.85 });
  const roofMat = makeMat(roofColor, { roughness: 0.95 });
  const darkWood = makeMat(0x4a3525, { roughness: 0.9 });

  // main body
  const body = box(w, h, d, wallMat);
  body.position.y = h / 2;
  g.add(body);

  // timber frame posts at corners
  const postGeo = new THREE.BoxGeometry(0.1, h, 0.1);
  [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([sx, sz]) => {
    const p = new THREE.Mesh(postGeo, trimMat);
    p.position.set(sx * (w/2 - 0.05), h/2, sz * (d/2 - 0.05));
    p.castShadow = true;
    g.add(p);
  });
  // horizontal beams
  const beamF = box(w + 0.1, 0.1, 0.12, trimMat);
  beamF.position.set(0, h, d/2);
  g.add(beamF);
  const beamB = box(w + 0.1, 0.1, 0.12, trimMat);
  beamB.position.set(0, h, -d/2);
  g.add(beamB);
  const beamL = box(0.12, 0.1, d + 0.1, trimMat);
  beamL.position.set(-w/2, h, 0);
  g.add(beamL);
  const beamR = box(0.12, 0.1, d + 0.1, trimMat);
  beamR.position.set(w/2, h, 0);
  g.add(beamR);
  // mid beam
  const midBeam = box(w + 0.1, 0.08, 0.1, trimMat);
  midBeam.position.set(0, h * 0.55, d/2 + 0.01);
  g.add(midBeam);

  // roof (gable) - using custom geometry
  const roofOverhang = 0.35;
  const rw = w / 2 + roofOverhang;
  const rd = d / 2 + roofOverhang;
  const roofShape = new THREE.Shape();
  roofShape.moveTo(-rw, 0);
  roofShape.lineTo(0, roofH);
  roofShape.lineTo(rw, 0);
  roofShape.closePath();
  const extrudeSettings = { depth: rd * 2, bevelEnabled: false };
  const roofGeo = new THREE.ExtrudeGeometry(roofShape, extrudeSettings);
  // center the extrusion on z
  roofGeo.translate(0, 0, -rd);
  const roof = new THREE.Mesh(roofGeo, roofMat);
  roof.position.y = h;
  roof.castShadow = true;
  roof.receiveShadow = true;
  g.add(roof);

  // ridge cap
  const ridge = box(0.16, 0.1, rd * 2 + 0.1, makeMat(0x555555, { roughness: 0.9 }));
  ridge.position.set(0, h + roofH, 0);
  g.add(ridge);

  // eave trim (Naxi style dark trim under roof)
  const eaveF = box(w + roofOverhang * 2 + 0.1, 0.06, 0.12, darkWood);
  eaveF.position.set(0, h + 0.03, rd);
  g.add(eaveF);
  const eaveB = box(w + roofOverhang * 2 + 0.1, 0.06, 0.12, darkWood);
  eaveB.position.set(0, h + 0.03, -rd);
  g.add(eaveB);

  // door (front)
  const doorW = Math.min(0.55, w * 0.28);
  const doorH = Math.min(1.0, h * 0.72);
  const door = box(doorW, doorH, 0.06, makeMat(accent, { roughness: 0.8 }));
  door.position.set(opts.doorOffsetX || 0, doorH / 2, d / 2 + 0.02);
  g.add(door);
  // door frame
  const frameMat = darkWood;
  const frameTop = box(doorW + 0.12, 0.06, 0.08, frameMat);
  frameTop.position.set(opts.doorOffsetX || 0, doorH + 0.03, d/2 + 0.03);
  g.add(frameTop);
  const frameL = box(0.06, doorH, 0.08, frameMat);
  frameL.position.set((opts.doorOffsetX || 0) - doorW/2 - 0.03, doorH/2, d/2 + 0.03);
  g.add(frameL);
  const frameR = box(0.06, doorH, 0.08, frameMat);
  frameR.position.set((opts.doorOffsetX || 0) + doorW/2 + 0.03, doorH/2, d/2 + 0.03);
  g.add(frameR);

  // windows
  const windowMat = new THREE.MeshStandardMaterial({
    color: 0xfff2c9,
    roughness: 0.3,
    metalness: 0.1,
    emissive: new THREE.Color(0xffd37a),
    emissiveIntensity: 0.0,
  });
  windowMaterials.push(windowMat);

  function addWindow(x, y, z, ww = 0.45, wh = 0.4, rotY = 0) {
    const win = new THREE.Mesh(new THREE.BoxGeometry(ww, wh, 0.05), windowMat);
    win.position.set(x, y, z);
    win.rotation.y = rotY;
    g.add(win);
    // lattice frame
    const f = makeMat(0x4a3525, { roughness: 0.9 });
    const vBar = box(0.04, wh + 0.04, 0.07, f);
    vBar.position.set(x, y, z);
    vBar.rotation.y = rotY;
    g.add(vBar);
    const hBar = box(ww + 0.04, 0.04, 0.07, f);
    hBar.position.set(x, y, z);
    hBar.rotation.y = rotY;
    g.add(hBar);
    // outer frame
    const fTop = box(ww + 0.1, 0.05, 0.08, f);
    fTop.position.set(x, y + wh/2, z);
    fTop.rotation.y = rotY;
    g.add(fTop);
    const fBot = box(ww + 0.1, 0.05, 0.08, f);
    fBot.position.set(x, y + wh/2 * -1, z);
    fBot.rotation.y = rotY;
    g.add(fBot);
  }

  // front windows (either side of door)
  const winY = h * 0.58;
  if (w > 1.8) {
    addWindow(-w * 0.28, winY, d/2 + 0.02, 0.42, 0.38);
    addWindow(w * 0.28, winY, d/2 + 0.02, 0.42, 0.38);
  } else {
    addWindow(w * 0.22, winY, d/2 + 0.02, 0.35, 0.35);
  }
  // back window
  addWindow(0, winY, -d/2 - 0.02, 0.45, 0.38);
  // side windows
  addWindow(-w/2 - 0.02, winY, 0, 0.4, 0.35, Math.PI / 2);
  addWindow(w/2 + 0.02, winY, 0, 0.4, 0.35, Math.PI / 2);

  // small porch step
  const step = box(doorW + 0.5, 0.08, 0.45, makeMat(0xb8aa94, { roughness: 0.95 }));
  step.position.set(opts.doorOffsetX || 0, 0.04, d/2 + 0.25);
  step.receiveShadow = true;
  g.add(step);

  // optional hanging lanterns under eaves
  if (opts.lanterns) {
    const count = opts.lanternCount || 2;
    for (let i = 0; i < count; i++) {
      const t = count === 1 ? 0.5 : i / (count - 1);
      const lx = lerp(-w * 0.35, w * 0.35, t);
      const lantern = makeHangingLantern(pick([0xd85a4a, 0xe06a52, 0xd95444]), 0.8);
      lantern.position.set(lx, h - 0.15, d/2 + 0.28);
      g.add(lantern);
    }
  }

  // optional sign
  if (opts.sign) {
    const sign = makeHangingSign(opts.sign, { bg: opts.signBg || '#6b3a2a' });
    sign.position.set(w * 0.35, h * 0.72, d/2 + 0.45);
    g.add(sign);
  }

  g.traverse((n) => { if (n.isMesh) { n.castShadow = true; n.receiveShadow = true; } });
  return g;
}
/* ==========================================================
   JADE DRAGON SNOW MOUNTAIN (玉龙雪山)
   ========================================================== */
function buildMountain() {
  const g = new THREE.Group();
  world.add(g);

  // Main snow mountain - layered peaks
  function makePeak(x, y, z, scaleX, scaleY, scaleZ, color) {
    const geo = new THREE.ConeGeometry(1, 1, 5, 1);
    const mat = makeMat(color, { roughness: 0.95, flatShading: true });
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.scale.set(scaleX, scaleY, scaleZ);
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  }

  // Far backdrop mountains (blue-grey)
  const farMat1 = 0x9fb0c3;
  const farMat2 = 0x8fa2b8;
  g.add(makePeak(-10, 2.2, -18, 7, 5.5, 4, farMat2));
  g.add(makePeak(8, 2.0, -19, 6, 5.0, 4, farMat1));
  g.add(makePeak(0, 2.5, -20, 8, 6.5, 5, 0xa8b8c8));

  // Jade Dragon Snow Mountain main massif (iconic 13 peaks suggestion, stylized as dramatic range)
  const snow = 0xf3f6fb;
  const rock = 0x9aa3ad;
  const mid = 0xb7c3cf;

  // main peak (Shanzidou-like central peak)
  const main = makePeak(-2, 3.2, -16, 5.5, 8.5, 4.5, mid);
  g.add(main);
  const mainSnow = makePeak(-2, 5.8, -15.8, 3.2, 4.2, 2.8, snow);
  g.add(mainSnow);

  // secondary peaks
  g.add(makePeak(-7, 2.5, -15.5, 4.2, 6.2, 3.5, rock));
  g.add(makePeak(-7, 4.5, -15.3, 2.4, 3.0, 2.2, snow));

  g.add(makePeak(3.5, 2.6, -15.5, 4.5, 6.8, 3.6, mid));
  g.add(makePeak(3.5, 4.8, -15.3, 2.6, 3.2, 2.2, snow));

  g.add(makePeak(-11, 1.8, -14.5, 3.5, 4.8, 3, rock));
  g.add(makePeak(-11, 3.5, -14.3, 1.8, 2.2, 1.8, 0xeef2f7));

  g.add(makePeak(8, 1.8, -14.8, 3.8, 5.0, 3, rock));
  g.add(makePeak(8, 3.6, -14.6, 2.0, 2.4, 1.8, 0xeef2f7));

  // foothills (green/brown, closer)
  const footColors = [0x7a9a6a, 0x6f8f62, 0x8aa578, 0x658458];
  const foothills = [
    [-10, 0.6, -11, 4.5, 2.2, 3.2],
    [-5, 0.7, -11.5, 4, 2.6, 3],
    [0, 0.6, -11.2, 4.8, 2.0, 3.2],
    [5, 0.7, -11.5, 4.2, 2.5, 3],
    [10, 0.6, -11, 4.5, 2.2, 3.2],
    [-12, 0.4, -9.5, 3.5, 1.6, 2.8],
    [12, 0.4, -9.5, 3.5, 1.6, 2.8],
  ];
  foothills.forEach((f, i) => {
    g.add(makePeak(f[0], f[1], f[2], f[3], f[4], f[5], footColors[i % footColors.length]));
  });

  // soft cloud/mist band around mountain base
  for (let i = 0; i < 10; i++) {
    const puff = new THREE.Mesh(
      new THREE.SphereGeometry(rand(1.2, 2.2), 7, 6),
      new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.28, roughness: 1, flatShading: true })
    );
    puff.position.set(rand(-12, 12), rand(1.8, 3.2), -13.5 + rand(-1.5, 1.5));
    puff.scale.y = 0.35;
    puff.scale.x = 1.6;
    g.add(puff);
  }
}
/* ==========================================================
   TREES & PLANTS
   ========================================================== */
function buildWillow(x, z, scale = 1) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.scale.setScalar(scale);

  const trunkMat = makeMat(0x6a4f35, { roughness: 0.95 });
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, 1.8, 7), trunkMat);
  trunk.position.y = 0.9;
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  g.add(trunk);

  // branches leaning out
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.06, 0.9, 5), trunkMat);
    branch.position.set(Math.cos(a) * 0.25, 1.6, Math.sin(a) * 0.25);
    branch.rotation.z = Math.cos(a) * 0.8;
    branch.rotation.x = Math.sin(a) * 0.8;
    branch.castShadow = true;
    g.add(branch);
  }

  const leafMat = makeMat(0x7cad5a, { roughness: 1, flatShading: true });
  const leafDark = makeMat(0x679a4e, { roughness: 1, flatShading: true });

  // canopy top
  const top = new THREE.Mesh(new THREE.SphereGeometry(0.85, 7, 6), leafMat);
  top.position.y = 2.0;
  top.scale.y = 0.7;
  top.castShadow = true;
  g.add(top);

  // hanging willow fronds
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    const r = 0.55 + rand(0, 0.35);
    const len = rand(0.7, 1.3);
    const frond = new THREE.Mesh(new THREE.ConeGeometry(0.12, len, 5), i % 2 === 0 ? leafMat : leafDark);
    frond.position.set(Math.cos(a) * r, 1.75 - len / 2, Math.sin(a) * r);
    frond.rotation.x = rand(-0.2, 0.2);
    frond.rotation.z = rand(-0.2, 0.2);
    frond.castShadow = true;
    g.add(frond);
  }

  g.userData.sway = { phase: rand(0, Math.PI * 2), amp: rand(0.01, 0.025), speed: rand(0.6, 1.0) };
  animated.push({
    update(t) {
      const s = g.userData.sway;
      g.rotation.z = Math.sin(t * s.speed + s.phase) * s.amp;
      g.rotation.x = Math.cos(t * s.speed * 0.8 + s.phase) * s.amp * 0.6;
    }
  });

  world.add(g);
  return g;
}

function buildBlossomTree(x, z, scale = 1, pink = 0xf2a7b8) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.scale.setScalar(scale);

  const trunkMat = makeMat(0x6b4a35, { roughness: 0.95 });
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.18, 1.6, 7), trunkMat);
  trunk.position.y = 0.8;
  trunk.castShadow = true;
  g.add(trunk);

  // branches
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.3;
    const br = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.05, 0.8, 5), trunkMat);
    br.position.set(Math.cos(a) * 0.2, 1.35, Math.sin(a) * 0.2);
    br.rotation.z = Math.cos(a) * 0.9;
    br.rotation.x = Math.sin(a) * 0.9;
    g.add(br);
  }

  const colors = [pink, 0xf7bfd0, 0xee9fb2, 0xf9d0da];
  const puffs = [
    [0, 1.8, 0, 0.75],
    [-0.45, 1.55, 0.2, 0.5],
    [0.45, 1.6, -0.15, 0.52],
    [0.1, 1.45, 0.45, 0.45],
    [-0.2, 1.95, -0.3, 0.42],
  ];
  puffs.forEach((p, i) => {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(p[3], 7, 6),
      makeMat(colors[i % colors.length], { roughness: 1, flatShading: true })
    );
    m.position.set(p[0], p[1], p[2]);
    m.castShadow = true;
    g.add(m);
  });

  g.userData.sway = { phase: rand(0, Math.PI * 2), amp: rand(0.008, 0.02), speed: rand(0.7, 1.1) };
  animated.push({
    update(t) {
      const s = g.userData.sway;
      g.rotation.z = Math.sin(t * s.speed + s.phase) * s.amp;
      g.rotation.x = Math.cos(t * s.speed * 0.8 + s.phase) * s.amp * 0.5;
    }
  });

  world.add(g);
  return g;
}

function buildPine(x, z, scale = 1) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.scale.setScalar(scale);
  const trunkMat = makeMat(0x6a4f35, { roughness: 0.95 });
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.16, 1.2, 6), trunkMat);
  trunk.position.y = 0.6;
  trunk.castShadow = true;
  g.add(trunk);
  const greens = [0x4f7a45, 0x5a8a4f, 0x3f6d3a];
  for (let i = 0; i < 3; i++) {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.75 - i * 0.15, 0.9, 7), makeMat(greens[i], { roughness: 1, flatShading: true }));
    cone.position.y = 1.2 + i * 0.55;
    cone.castShadow = true;
    g.add(cone);
  }
  world.add(g);
  return g;
}

function buildBush(x, z, scale = 1, color = 0x6a9a52) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  const mat = makeMat(color, { roughness: 1, flatShading: true });
  for (let i = 0; i < 3; i++) {
    const s = new THREE.Mesh(new THREE.SphereGeometry(rand(0.25, 0.4) * scale, 6, 5), mat);
    s.position.set(rand(-0.2, 0.2), rand(0.15, 0.3) * scale, rand(-0.2, 0.2));
    s.castShadow = true;
    s.receiveShadow = true;
    g.add(s);
  }
  world.add(g);
  return g;
}

function buildFlowerPot(x, y, z, flowerColor = 0xe86a7a) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.09, 0.18, 8), makeMat(0xb86a4a, { roughness: 0.9 }));
  pot.position.y = 0.09;
  pot.castShadow = true;
  g.add(pot);
  const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.03, 8), makeMat(0x5a3f2a));
  soil.position.y = 0.18;
  g.add(soil);
  for (let i = 0; i < 5; i++) {
    const stem = box(0.015, 0.22, 0.015, makeMat(0x5a8a42));
    stem.position.set(rand(-0.04, 0.04), 0.28, rand(-0.04, 0.04));
    stem.rotation.z = rand(-0.2, 0.2);
    stem.rotation.x = rand(-0.2, 0.2);
    g.add(stem);
    const fl = new THREE.Mesh(new THREE.SphereGeometry(0.035, 5, 4), makeMat(flowerColor, { roughness: 0.8 }));
    fl.position.set(stem.position.x * 1.6, 0.4, stem.position.z * 1.6);
    g.add(fl);
  }
  world.add(g);
  return g;
}
/* ==========================================================
   INHABITANTS (tiny animated people)
   ========================================================== */
function buildPerson(opts = {}) {
  const g = new THREE.Group();
  const bodyColor = opts.bodyColor || pick([0xc85a52, 0x4a7a9a, 0x6a8a52, 0xd4a05a, 0x8a6a9a, 0xd97a5a, 0x5a8a8a]);
  const pantsColor = opts.pantsColor || pick([0x4a4a52, 0x6a5a4a, 0x3e4a5a, 0x5a4a3a]);
  const skin = 0xf2d6c2;
  const scale = opts.scale || 1;
  g.scale.setScalar(scale);

  const legMat = makeMat(pantsColor, { roughness: 0.9 });
  const bodyMat = makeMat(bodyColor, { roughness: 0.85 });
  const skinMat = makeMat(skin, { roughness: 0.7 });

  // legs
  const legGeo = new THREE.BoxGeometry(0.07, 0.22, 0.07);
  const legL = new THREE.Mesh(legGeo, legMat);
  legL.position.set(-0.045, 0.11, 0);
  g.add(legL);
  const legR = new THREE.Mesh(legGeo, legMat);
  legR.position.set(0.045, 0.11, 0);
  g.add(legR);

  // body
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.26, 0.12), bodyMat);
  torso.position.y = 0.35;
  torso.castShadow = true;
  g.add(torso);

  // arms
  const armGeo = new THREE.BoxGeometry(0.05, 0.2, 0.05);
  const armL = new THREE.Mesh(armGeo, bodyMat);
  armL.position.set(-0.135, 0.33, 0);
  g.add(armL);
  const armR = new THREE.Mesh(armGeo, bodyMat);
  armR.position.set(0.135, 0.33, 0);
  g.add(armR);

  // head
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.14), skinMat);
  head.position.y = 0.56;
  head.castShadow = true;
  g.add(head);

  // hair/hat
  const hairColor = opts.hatColor || pick([0x2a2a2a, 0x4a3525, 0x1f1f1f, 0x6a4a32]);
  const hair = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.06, 0.16), makeMat(hairColor));
  hair.position.y = 0.65;
  g.add(hair);

  // little prop (bag/camera/basket)
  if (opts.prop === 'camera') {
    const cam = box(0.08, 0.06, 0.04, makeMat(0x333333));
    cam.position.set(0.16, 0.4, 0.06);
    g.add(cam);
  } else if (opts.prop === 'basket') {
    const basket = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.05, 0.07, 6), makeMat(0xc9a46a));
    basket.position.set(-0.17, 0.25, 0.05);
    g.add(basket);
  } else if (opts.prop === 'stick') {
    const stick = box(0.03, 0.5, 0.03, makeMat(0x7a5a3a));
    stick.position.set(0.16, 0.25, 0.02);
    g.add(stick);
  }

  g.userData.parts = { legL, legR, armL, armR, head };
  g.traverse((n) => { if (n.isMesh) { n.castShadow = true; } });
  return g;
}

function addWalker(path, opts = {}) {
  const person = buildPerson(opts);
  const speed = opts.speed || rand(0.4, 0.7);
  const offset = opts.offset || rand(0, 1);
  const dir = opts.direction || 1;
  world.add(person);

  const walker = { person, path, speed, offset, dir, t: offset, pause: 0, pauseAt: opts.pauseAt || [] };
  walkers.push(walker);

  // position initial
  updateWalker(walker, 0);
  return walker;
}

function getPathPoint(path, t) {
  // path is array of {x,z}, t 0..1
  const n = path.length;
  if (n === 0) return { x: 0, z: 0, angle: 0 };
  const total = n;
  const scaled = ((t % 1) + 1) % 1 * total;
  const i = Math.floor(scaled) % total;
  const j = (i + 1) % total;
  const f = scaled - Math.floor(scaled);
  const a = path[i];
  const b = path[j];
  const x = lerp(a.x, b.x, f);
  const z = lerp(a.z, b.z, f);
  const dx = b.x - a.x;
  const dz = b.z - a.z;
  const angle = Math.atan2(dx, dz);
  return { x, z, angle };
}

function updateWalker(w, dt) {
  // pause logic
  if (w.pause > 0) {
    w.pause -= dt;
    // idle bob
    const p = w.person.userData.parts;
    const t = performance.now() * 0.002;
    p.armL.rotation.x = Math.sin(t) * 0.05;
    p.armR.rotation.x = -Math.sin(t) * 0.05;
    return;
  }

  w.t = (w.t + dt * w.speed * 0.03 * w.dir) % 1;
  if (w.t < 0) w.t += 1;

  // occasional pause
  for (const pAt of w.pauseAt) {
    if (Math.abs(w.t - pAt) < 0.01 && Math.random() < 0.01) {
      w.pause = rand(1.5, 3.5);
    }
  }

  const pt = getPathPoint(w.path, w.t);
  w.person.position.set(pt.x, 0.02, pt.z);
  w.person.rotation.y = pt.angle;

  // walk cycle
  const swing = Math.sin(performance.now() * 0.008 * w.speed * 1.5);
  const parts = w.person.userData.parts;
  parts.legL.rotation.x = swing * 0.6;
  parts.legR.rotation.x = -swing * 0.6;
  parts.armL.rotation.x = -swing * 0.5;
  parts.armR.rotation.x = swing * 0.5;
  parts.head.rotation.y = Math.sin(performance.now() * 0.002) * 0.1;
}

function addSittingPerson(x, z, rotY, opts = {}) {
  const p = buildPerson(opts);
  p.position.set(x, 0.22, z);
  p.rotation.y = rotY;
  const parts = p.userData.parts;
  // sit pose
  parts.legL.rotation.x = -Math.PI / 2;
  parts.legR.rotation.x = -Math.PI / 2;
  parts.legL.position.y = 0.16;
  parts.legR.position.y = 0.16;
  parts.legL.position.z = 0.1;
  parts.legR.position.z = 0.1;
  p.position.y = 0.14;
  world.add(p);
  animated.push({
    update(t) {
      parts.head.rotation.y = Math.sin(t * 0.7 + x) * 0.25;
      parts.armL.rotation.x = Math.sin(t * 0.5) * 0.05;
      parts.armR.rotation.x = -Math.sin(t * 0.5) * 0.05;
    }
  });
  return p;
}

function addStandingPerson(x, z, rotY, opts = {}) {
  const p = buildPerson(opts);
  p.position.set(x, 0.02, z);
  p.rotation.y = rotY;
  world.add(p);
  const parts = p.userData.parts;
  const phase = rand(0, Math.PI * 2);
  animated.push({
    update(t) {
      parts.head.rotation.y = Math.sin(t * 0.6 + phase) * 0.2;
      parts.armL.rotation.x = Math.sin(t * 0.8 + phase) * 0.06;
      parts.armR.rotation.x = -Math.sin(t * 0.8 + phase) * 0.06;
      // subtle weight shift
      p.rotation.z = Math.sin(t * 0.5 + phase) * 0.01;
    }
  });
  return p;
}
/* ==========================================================
   VEHICLES
   ========================================================== */
function buildSightseeingCart(color = 0x6fbf7a) {
  const g = new THREE.Group();
  const bodyMat = makeMat(color, { roughness: 0.6, metalness: 0.1 });
  const white = makeMat(0xf2f2ee, { roughness: 0.6 });
  const dark = makeMat(0x3a3a3a, { roughness: 0.7 });

  // chassis
  const chassis = box(1.2, 0.25, 0.7, bodyMat);
  chassis.position.y = 0.35;
  g.add(chassis);

  // cabin
  const cabin = box(0.55, 0.55, 0.66, white);
  cabin.position.set(0.28, 0.72, 0);
  g.add(cabin);
  // roof
  const roof = box(1.25, 0.08, 0.78, bodyMat);
  roof.position.set(-0.02, 1.02, 0);
  g.add(roof);
  // roof supports
  [[-0.55, -0.32], [-0.55, 0.32], [0.2, -0.32], [0.2, 0.32]].forEach(([x, z]) => {
    const p = box(0.04, 0.32, 0.04, dark);
    p.position.set(x, 0.86, z);
    g.add(p);
  });

  // windshield frame
  const wf = box(0.04, 0.45, 0.6, dark);
  wf.position.set(0.56, 0.72, 0);
  g.add(wf);

  // seats (rear)
  for (let i = 0; i < 2; i++) {
    const seat = box(0.28, 0.2, 0.5, makeMat(0xf7e6b8, { roughness: 0.8 }));
    seat.position.set(-0.15 - i * 0.32, 0.55, 0);
    g.add(seat);
  }

  // wheels
  const wheelGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.1, 10);
  const wheelMat = makeMat(0x2f2f2f, { roughness: 0.8 });
  [[0.42, 0.38], [0.42, -0.38], [-0.42, 0.38], [-0.42, -0.38]].forEach(([x, z]) => {
    const w = new THREE.Mesh(wheelGeo, wheelMat);
    w.rotation.x = Math.PI / 2;
    w.position.set(x, 0.16, z);
    w.castShadow = true;
    g.add(w);
  });

  // headlights
  [-0.18, 0.18].forEach((zz) => {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.08, 0.1), makeMat(0xfff6c0, { emissive: 0xfff0a0, emissiveIntensity: 0.2 }));
    hl.position.set(0.62, 0.4, zz);
    g.add(hl);
  });

  g.traverse((n) => { if (n.isMesh) { n.castShadow = true; n.receiveShadow = true; } });
  return g;
}

function addCart(path, opts = {}) {
  const cart = buildSightseeingCart(opts.color || 0x6fbf7a);
  world.add(cart);
  const v = { obj: cart, path, speed: opts.speed || 0.25, t: opts.offset || 0, dir: opts.direction || 1 };
  vehicles.push(v);
  return v;
}

function updateVehicle(v, dt) {
  v.t = (v.t + dt * v.speed * 0.025 * v.dir) % 1;
  if (v.t < 0) v.t += 1;
  const pt = getPathPoint(v.path, v.t);
  // look ahead for smooth rotation
  const ahead = getPathPoint(v.path, (v.t + 0.01 * v.dir + 1) % 1);
  const angle = Math.atan2(ahead.x - pt.x, ahead.z - pt.z);
  v.obj.position.set(pt.x, 0.02, pt.z);
  v.obj.rotation.y = angle;
  // gentle bobble
  v.obj.position.y = 0.02 + Math.sin(performance.now() * 0.01) * 0.005;
}

function buildBicycle(x, z, rotY = 0, color = 0x4a88b8) {
  const g = new THREE.Group();
  g.position.set(x, 0.18, z);
  g.rotation.y = rotY;
  const frameMat = makeMat(color, { roughness: 0.5, metalness: 0.3 });
  const wheelMat = makeMat(0x333333, { roughness: 0.8 });
  // wheels
  [-0.28, 0.28].forEach((fx) => {
    const w = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.025, 8, 16), wheelMat);
    w.position.set(fx, 0, 0);
    w.rotation.y = Math.PI / 2;
    g.add(w);
  });
  // frame
  const bar1 = box(0.56, 0.04, 0.04, frameMat);
  bar1.position.y = 0.12;
  g.add(bar1);
  const bar2 = box(0.04, 0.28, 0.04, frameMat);
  bar2.position.set(-0.15, 0.16, 0);
  bar2.rotation.z = -0.3;
  g.add(bar2);
  const bar3 = box(0.04, 0.28, 0.04, frameMat);
  bar3.position.set(0.15, 0.16, 0);
  bar3.rotation.z = 0.2;
  g.add(bar3);
  // seat
  const seat = box(0.12, 0.03, 0.08, makeMat(0x3a2a1a));
  seat.position.set(-0.08, 0.32, 0);
  g.add(seat);
  // handlebar
  const hb = box(0.04, 0.2, 0.04, frameMat);
  hb.position.set(0.24, 0.28, 0);
  hb.rotation.z = -0.2;
  g.add(hb);
  const hbar = box(0.04, 0.04, 0.26, frameMat);
  hbar.position.set(0.28, 0.38, 0);
  g.add(hbar);
  g.traverse((n) => { if (n.isMesh) n.castShadow = true; });
  world.add(g);
  return g;
}
/* ==========================================================
   DUCKS, BIRDS, PETALS, SMOKE
   ========================================================== */
function buildDuck(x, z, rotY = 0) {
  const g = new THREE.Group();
  g.position.set(x, 0.12, z);
  g.rotation.y = rotY;
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 7), makeMat(0xf2efe6, { roughness: 0.8 }));
  body.scale.set(1.2, 0.8, 1);
  body.castShadow = true;
  g.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.07, 7, 6), makeMat(0xf2efe6, { roughness: 0.8 }));
  head.position.set(0.14, 0.1, 0);
  g.add(head);
  const beak = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.025, 0.05), makeMat(0xe6a040));
  beak.position.set(0.22, 0.09, 0);
  g.add(beak);
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.1, 5), makeMat(0xf2efe6));
  tail.position.set(-0.16, 0.06, 0);
  tail.rotation.z = Math.PI / 2.2;
  g.add(tail);
  world.add(g);
  return g;
}

function addDuck(x, z, opts = {}) {
  const d = buildDuck(x, z, rand(0, Math.PI * 2));
  const duck = {
    obj: d,
    baseX: x,
    baseZ: z,
    phase: rand(0, Math.PI * 2),
    radius: opts.radius || rand(0.3, 0.8),
    speed: opts.speed || rand(0.3, 0.6),
    bobPhase: rand(0, Math.PI * 2),
  };
  ducks.push(duck);
  return duck;
}

function buildBird() {
  const g = new THREE.Group();
  const mat = makeMat(0x3a3a3a, { roughness: 0.8 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.08, 6, 5), mat);
  body.scale.set(1.4, 0.7, 0.8);
  g.add(body);
  const wingGeo = new THREE.BoxGeometry(0.28, 0.01, 0.1);
  const wingL = new THREE.Mesh(wingGeo, mat);
  wingL.position.set(0, 0, 0.1);
  wingL.geometry.translate(0, 0, 0.05);
  g.add(wingL);
  const wingR = new THREE.Mesh(wingGeo, mat);
  wingR.position.set(0, 0, -0.1);
  wingR.geometry.translate(0, 0, -0.05);
  g.add(wingR);
  g.userData.wingL = wingL;
  g.userData.wingR = wingR;
  return g;
}

function addBird(opts = {}) {
  const b = buildBird();
  b.position.set(opts.x || 0, opts.y || 8, opts.z || 0);
  world.add(b);
  birds.push({
    obj: b,
    cx: opts.cx || 0,
    cz: opts.cz || 0,
    radius: opts.radius || rand(5, 10),
    height: opts.y || rand(6, 9),
    speed: opts.speed || rand(0.2, 0.35),
    phase: rand(0, Math.PI * 2),
    flapPhase: rand(0, Math.PI * 2),
  });
}

function spawnPetal() {
  const geo = new THREE.PlaneGeometry(0.08, 0.1);
  const mat = new THREE.MeshStandardMaterial({
    color: pick([0xf4b7c6, 0xf7c8d6, 0xf2aebf, 0xfbe0e6]),
    roughness: 0.9,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.85,
  });
  const m = new THREE.Mesh(geo, mat);
  m.position.set(rand(-8, 8), rand(3, 7), rand(-6, 8));
  m.rotation.set(rand(0, Math.PI), rand(0, Math.PI), rand(0, Math.PI));
  world.add(m);
  petals.push({
    obj: m,
    vy: rand(-0.25, -0.12),
    vx: rand(-0.15, 0.15),
    vz: rand(-0.05, 0.1),
    rotSpeed: new THREE.Vector3(rand(-1, 1), rand(-1, 1), rand(-1, 1)),
    phase: rand(0, Math.PI * 2),
  });
}

function buildSmoke(x, y, z) {
  // source marker
  const source = { x, y, z };
  for (let i = 0; i < 6; i++) {
    const p = new THREE.Mesh(
      new THREE.SphereGeometry(rand(0.08, 0.16), 6, 5),
      new THREE.MeshStandardMaterial({ color: 0xe8e8e8, transparent: true, opacity: 0.35, roughness: 1 })
    );
    p.position.set(x + rand(-0.05, 0.05), y + i * 0.25, z + rand(-0.05, 0.05));
    world.add(p);
    smokePuffs.push({
      obj: p,
      baseX: x,
      baseY: y,
      baseZ: z,
      phase: rand(0, Math.PI * 2),
      speed: rand(0.25, 0.45),
      offset: i * 0.35,
      life: rand(0, 1),
    });
  }
}
/* ==========================================================
   SCENE COMPOSITION
   ========================================================== */
function canPlace(x, z, margin = 0.8) {
  // keep off canal and outside base
  const r = Math.sqrt(x * x + z * z);
  if (r > 12.5) return false;
  // sample around point
  for (let dx = -1; dx <= 1; dx++) {
    for (let dz = -1; dz <= 1; dz++) {
      if (isInCanal(x + dx * margin, z + dz * margin)) return false;
    }
  }
  return true;
}

function placeOnGround(obj, x, z, rotY = 0) {
  obj.position.x = x;
  obj.position.z = z;
  obj.rotation.y = rotY;
  world.add(obj);
  return obj;
}

function buildStonePaving() {
  // Sifang Square area (small plaza) - slightly raised flat stones
  const plazaX = -4.5;
  const plazaZ = 1.5;
  for (let i = 0; i < 60; i++) {
    const x = plazaX + rand(-2.2, 2.2);
    const z = plazaZ + rand(-2.2, 2.2);
    if (!canPlace(x, z, 0.2)) continue;
    const s = new THREE.Mesh(
      new THREE.BoxGeometry(rand(0.35, 0.7), 0.04, rand(0.35, 0.7)),
      makeMat(pick([0xd4cbb8, 0xcfc5b0, 0xddd3c0, 0xc8bea8]), { roughness: 1 })
    );
    s.position.set(x, 0.035, z);
    s.rotation.y = rand(0, Math.PI);
    s.receiveShadow = true;
    world.add(s);
  }

  // path stones along a route
  const pathPoints = [
    [-8, -6], [-6, -4], [-4, -2], [-3, 0], [-4, 2], [-5, 4], [-6, 6],
    [2, -6], [3, -3], [4, -1], [5, 2], [6, 4], [7, 6],
    [-2, 7], [0, 6], [2, 7], [-6, -1], [-8, 0]
  ];
  pathPoints.forEach(([x, z]) => {
    for (let i = 0; i < 3; i++) {
      const px = x + rand(-0.6, 0.6);
      const pz = z + rand(-0.6, 0.6);
      if (isInCanal(px, pz)) continue;
      const stone = new THREE.Mesh(
        new THREE.CylinderGeometry(rand(0.18, 0.32), rand(0.2, 0.35), 0.035, 6),
        makeMat(pick([0xcfc4ae, 0xdad0bd, 0xc5baa5]), { roughness: 1 })
      );
      stone.position.set(px, 0.03, pz);
      stone.receiveShadow = true;
      world.add(stone);
    }
  });
}

function buildMarketStall(x, z, rotY = 0) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  const wood = makeMat(0x7a583a, { roughness: 0.9 });
  // table
  const top = box(1.4, 0.08, 0.8, wood);
  top.position.y = 0.65;
  g.add(top);
  // legs
  [[-0.6, -0.32], [-0.6, 0.32], [0.6, -0.32], [0.6, 0.32]].forEach(([lx, lz]) => {
    const leg = box(0.07, 0.65, 0.07, wood);
    leg.position.set(lx, 0.325, lz);
    g.add(leg);
  });
  // canopy posts
  [[-0.6, -0.35], [-0.6, 0.35], [0.6, -0.35], [0.6, 0.35]].forEach(([lx, lz]) => {
    const p = box(0.05, 1.3, 0.05, wood);
    p.position.set(lx, 0.65 + 0.65, lz);
    g.add(p);
  });
  // canopy
  const canopyMat = makeMat(pick([0xc85a4a, 0xd8a04a, 0x7a9a6a]), { roughness: 0.85 });
  const canopy = box(1.6, 0.06, 1.0, canopyMat);
  canopy.position.y = 1.35;
  g.add(canopy);
  // goods on table
  const goodsColors = [0xe8a44a, 0xd86a5a, 0x8ab86a, 0xf2d06a, 0xc98a5a];
  for (let i = 0; i < 6; i++) {
    const item = new THREE.Mesh(
      new THREE.SphereGeometry(rand(0.07, 0.12), 6, 5),
      makeMat(pick(goodsColors), { roughness: 0.8 })
    );
    item.position.set(rand(-0.5, 0.5), 0.76, rand(-0.25, 0.25));
    item.scale.y = 0.7;
    g.add(item);
  }
  // hanging lantern
  const lantern = makeHangingLantern(0xe06a52, 0.7);
  lantern.position.set(-0.55, 1.05, 0.45);
  g.add(lantern);

  g.traverse((n) => { if (n.isMesh) { n.castShadow = true; n.receiveShadow = true; } });
  world.add(g);
  return g;
}

function buildStoneLion(x, z, rotY = 0) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  const stone = makeMat(0xb8b2a6, { roughness: 0.95 });
  // base
  const base = box(0.5, 0.18, 0.7, stone);
  base.position.y = 0.09;
  g.add(base);
  // body
  const body = box(0.38, 0.35, 0.55, stone);
  body.position.y = 0.35;
  g.add(body);
  // head
  const head = box(0.34, 0.32, 0.32, stone);
  head.position.set(0, 0.62, 0.18);
  g.add(head);
  // mane bumps
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI - Math.PI / 2;
    const bump = new THREE.Mesh(new THREE.SphereGeometry(0.07, 5, 4), stone);
    bump.position.set(Math.sin(a) * 0.18, 0.68 + Math.cos(a) * 0.1, 0.08);
    g.add(bump);
  }
  // ears
  [-0.1, 0.1].forEach((sx) => {
    const ear = box(0.08, 0.1, 0.06, stone);
    ear.position.set(sx, 0.82, 0.15);
    g.add(ear);
  });
  // legs
  [[-0.12, -0.18], [0.12, -0.18], [-0.12, 0.18], [0.12, 0.18]].forEach(([lx, lz]) => {
    const leg = box(0.1, 0.2, 0.1, stone);
    leg.position.set(lx, 0.18, lz);
    g.add(leg);
  });
  g.traverse((n) => { if (n.isMesh) { n.castShadow = true; n.receiveShadow = true; } });
  world.add(g);
  return g;
}

function buildWell(x, z) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  const stone = makeMat(0xa8a296, { roughness: 0.95 });
  // base ring
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.6, 0.45, 10, 1, true), stone);
  ring.position.y = 0.225;
  ring.castShadow = true;
  ring.receiveShadow = true;
  g.add(ring);
  const inner = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.4, 10), makeMat(0x567a84, { roughness: 0.3, metalness: 0.1 }));
  inner.position.y = 0.18;
  g.add(inner);
  // rim
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.07, 8, 16), stone);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.45;
  g.add(rim);
  // posts
  [-0.4, 0.4].forEach((sx) => {
    const p = box(0.08, 0.9, 0.08, makeMat(0x6a4a32));
    p.position.set(sx, 0.9, 0);
    g.add(p);
  });
  const beam = box(0.95, 0.08, 0.1, makeMat(0x6a4a32));
  beam.position.y = 1.35;
  g.add(beam);
  // rooflet
  const roofGeo = new THREE.ConeGeometry(0.75, 0.35, 4);
  const roof = new THREE.Mesh(roofGeo, makeMat(0x6a6a6a, { roughness: 0.95 }));
  roof.position.y = 1.55;
  roof.rotation.y = Math.PI / 4;
  roof.castShadow = true;
  g.add(roof);
  g.traverse((n) => { if (n.isMesh) { n.castShadow = true; n.receiveShadow = true; } });
  world.add(g);
  return g;
}
function buildTown() {
  buildStonePaving();

  // --- Bridges ---
  buildBridge(-5.2, { archH: 0.55, deckW: 1.5 });
  buildBridge(0.2, { archH: 0.6, deckW: 1.6 });
  buildBridge(5.8, { archH: 0.5, deckW: 1.4 });

  // --- Water wheels (iconic Lijiang landmark) ---
  buildWaterWheel(canalCenterX(8.5) - 2.6, 0.05, 8.5, 1.15, 0);
  buildWaterWheel(canalCenterX(8.8) + 2.6, 0.05, 8.8, 0.95, Math.PI);

  // --- Houses (Naxi style) ---
  const houses = [
    // west side, north
    { x: -6.5, z: -7.5, ry: 0.2, w: 2.4, d: 2.0, h: 1.7, lanterns: true, sign: '纳西人家', signBg: '#6b3a2a' },
    { x: -9.0, z: -5.5, ry: 0.5, w: 2.0, d: 1.8, h: 1.5, lanterns: true },
    { x: -5.8, z: -3.8, ry: -0.1, w: 2.2, d: 2.1, h: 1.6, lanterns: true, sign: '茶 馆', signBg: '#5a6a3a' },
    // west side, middle (near square)
    { x: -8.2, z: -1.0, ry: 0.3, w: 2.6, d: 2.0, h: 1.8, lanterns: true, sign: '东巴纸坊', signBg: '#7a4a2a' },
    { x: -7.5, z: 3.2, ry: -0.15, w: 2.2, d: 1.9, h: 1.6, lanterns: true },
    { x: -9.5, z: 5.5, ry: 0.6, w: 1.9, d: 1.8, h: 1.5, lanterns: true, sign: '银器', signBg: '#5a5a6a' },
    // west side, south
    { x: -6.0, z: 7.2, ry: 0.1, w: 2.3, d: 2.0, h: 1.6, lanterns: true },
    { x: -9.0, z: 8.5, ry: 0.4, w: 1.8, d: 1.7, h: 1.5, lanterns: false },

    // east side, north
    { x: 5.5, z: -7.0, ry: -0.25, w: 2.3, d: 2.0, h: 1.7, lanterns: true, sign: '花店', signBg: '#7a4a5a' },
    { x: 8.5, z: -5.0, ry: -0.5, w: 2.0, d: 1.8, h: 1.5, lanterns: true },
    { x: 6.8, z: -2.8, ry: 0.1, w: 2.5, d: 2.1, h: 1.75, lanterns: true, sign: '米线', signBg: '#8a4a2a' },
    // east side, middle
    { x: 9.0, z: 0.5, ry: -0.35, w: 2.0, d: 1.9, h: 1.6, lanterns: true },
    { x: 6.5, z: 2.2, ry: 0.05, w: 2.2, d: 2.0, h: 1.6, lanterns: true, sign: '客栈', signBg: '#5a4a6a' },
    { x: 9.2, z: 4.0, ry: -0.6, w: 1.9, d: 1.7, h: 1.5, lanterns: true },
    // east side, south
    { x: 6.0, z: 6.5, ry: 0.15, w: 2.1, d: 1.9, h: 1.6, lanterns: true },
    { x: 8.8, z: 7.5, ry: -0.3, w: 1.8, d: 1.8, h: 1.5, lanterns: false },

    // near center/back
    { x: -2.5, z: -8.5, ry: 0.05, w: 2.0, d: 1.8, h: 1.5, lanterns: true },
    { x: 2.2, z: -9.0, ry: -0.1, w: 1.9, d: 1.7, h: 1.5, lanterns: true },
  ];

  houses.forEach((h) => {
    if (!canPlace(h.x, h.z, 1.4)) return;
    const house = buildHouse({
      w: h.w, d: h.d, h: h.h,
      roofColor: pick([0x6a6a6a, 0x5f5f5f, 0x74706a, 0x666058]),
      lanterns: h.lanterns,
      lanternCount: h.w > 2.2 ? 2 : 1,
      sign: h.sign,
      signBg: h.signBg,
    });
    placeOnGround(house, h.x, h.z, h.ry);
  });

  // --- Big Lijiang sign near the water wheels ---
  const mainSign = makeSign('丽江古城', 'Dayan Old Town', { w: 320, h: 150, width: 2.4, height: 1.1, fontSize: 64, subSize: 24, bg: '#7a3e2e', poleH: 1.6 });
  mainSign.position.set(canalCenterX(7.2) + 3.8, 1.35, 7.2);
  mainSign.rotation.y = -0.35;
  world.add(mainSign);

  // --- Market stall near square ---
  buildMarketStall(-5.8, 3.8, 0.4);
  buildMarketStall(6.2, -0.5, -0.3);

  // --- Stone lions near a "gate" area ---
  buildStoneLion(-2.8, -6.5, 0.2);
  buildStoneLion(-1.6, -6.5, -0.2);

  // --- Well near square ---
  buildWell(-6.5, 0.8);

  // --- Trees ---
  // Willows along canal
  const willowSpots = [
    [-3.8, -7.5], [3.2, -6.5], [-4.2, -2.2], [4.5, -3.8],
    [-4.0, 3.5], [4.8, 4.5], [-3.5, 7.5], [3.0, 6.8],
    [5.2, 0.8], [-6.5, -4.8]
  ];
  willowSpots.forEach(([x, z], i) => {
    if (!canPlace(x, z, 0.6)) {
      // nudge outward
      const nx = x + (x < canalCenterX(z) ? -0.8 : 0.8);
      if (canPlace(nx, z, 0.6)) buildWillow(nx, z, 0.85 + (i % 3) * 0.1);
      return;
    }
    buildWillow(x, z, 0.85 + (i % 3) * 0.1);
  });

  // Blossom trees
  const blossomSpots = [
    [-9.5, -2.5], [9.5, -2.0], [-8.5, 6.8], [8.0, -7.5], [-2.0, -9.8], [2.5, 9.5], [10.5, 2.5]
  ];
  blossomSpots.forEach(([x, z], i) => {
    if (canPlace(x, z, 0.8)) buildBlossomTree(x, z, 0.8 + (i % 2) * 0.15, pick([0xf2a7b8, 0xf0b8c8, 0xeda0b5]));
  });

  // Pines near mountain edge
  [[-10.5, -8.5], [10.5, -8.5], [-11.5, -4], [11.5, -5], [-11, 7], [11, 6.5]].forEach(([x, z]) => {
    if (canPlace(x, z, 0.5)) buildPine(x, z, 0.75 + Math.random() * 0.3);
  });

  // Bushes and flowers
  for (let i = 0; i < 28; i++) {
    const a = rand(0, Math.PI * 2);
    const r = rand(3, 12.5);
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    if (!canPlace(x, z, 0.5)) continue;
    buildBush(x, z, rand(0.6, 1.1), pick([0x6a9a52, 0x7aaa5a, 0x5f8f4a, 0x88b060]));
  }

  // Flower pots near houses/bridges
  const potSpots = [
    [-5.0, -6.5], [-7.2, -2.5], [5.0, -5.8], [7.8, -1.5],
    [-6.0, 5.0], [7.0, 3.5], [-3.0, 8.5], [4.0, 8.0]
  ];
  potSpots.forEach(([x, z]) => {
    if (canPlace(x, z, 0.3)) buildFlowerPot(x, 0.02, z, pick([0xe86a7a, 0xf2a0b0, 0xffcc66, 0xff8866]));
  });

  // Bicycles parked
  buildBicycle(-5.2, -1.5, 0.5, 0x4a88b8);
  buildBicycle(7.2, 5.2, -0.8, 0xd86a5a);

  // Small bench near square
  const bench = new THREE.Group();
  bench.position.set(-3.2, 0, 2.8);
  bench.rotation.y = 0.3;
  const bWood = makeMat(0x7a583a, { roughness: 0.9 });
  const seat = box(0.9, 0.06, 0.35, bWood); seat.position.y = 0.32; bench.add(seat);
  const back = box(0.9, 0.35, 0.06, bWood); back.position.set(0, 0.52, -0.15); bench.add(back);
  [[-0.35,-0.12],[-0.35,0.12],[0.35,-0.12],[0.35,0.12]].forEach(([lx,lz])=>{
    const leg = box(0.06,0.32,0.06,bWood); leg.position.set(lx,0.16,lz); bench.add(leg);
  });
  bench.traverse((n)=>{if(n.isMesh){n.castShadow=true;n.receiveShadow=true;}});
  world.add(bench);

  // --- Lantern posts along paths ---
  const lanternPosts = [
    [-6.5, -6.0], [-8.5, 1.5], [-7.0, 5.5], [6.5, -5.5], [8.0, 2.5], [7.0, 6.8],
    [-2.5, -9.2], [3.5, -8.2], [-10.2, -3.5], [10.5, -0.5]
  ];
  lanternPosts.forEach(([x, z]) => {
    if (canPlace(x, z, 0.4)) {
      const lp = makeLanternPost(1.2, { color: pick([0xd85a4a, 0xe06a52]) });
      lp.position.set(x, 0, z);
      lp.rotation.y = rand(0, Math.PI * 2);
      world.add(lp);
    }
  });

  // --- Smoke from a chimney ---
  // add a chimney to one house area
  const chimneyHouseX = 6.8;
  const chimneyHouseZ = -2.8;
  const chimney = box(0.25, 0.7, 0.25, makeMat(0x8a7a6a));
  chimney.position.set(chimneyHouseX - 0.8, 2.2, chimneyHouseZ - 0.6);
  chimney.castShadow = true;
  world.add(chimney);
  buildSmoke(chimneyHouseX - 0.8, 2.6, chimneyHouseZ - 0.6);

  // --- Inhabitants ---
  // Walkers along paths
  const pathA = [
    {x:-8, z:-6}, {x:-6, z:-4}, {x:-4.5, z:-2}, {x:-5, z:0}, {x:-5.5, z:2}, {x:-6.5, z:4}, {x:-7.5, z:6}, {x:-6, z:7.5}, {x:-4, z:6}, {x:-4.5, z:3}, {x:-4, z:0}, {x:-5, z:-3}, {x:-7, z:-5}
  ];
  const pathB = [
    {x:8, z:-6}, {x:6.5, z:-4}, {x:5.5, z:-2}, {x:6.5, z:0}, {x:7.5, z:2}, {x:6.5, z:4}, {x:7, z:6.5}, {x:5, z:7.5}, {x:4.5, z:5}, {x:5.5, z:2}, {x:5, z:-1}, {x:6, z:-4}
  ];
  const pathC = [
    {x:-3, z:-8}, {x:-1, z:-7}, {x:1, z:-7.5}, {x:3, z:-8.5}, {x:2, z:-9.5}, {x:-1, z:-9.5}
  ];
  const pathD = [
    {x:-2, z:8.5}, {x:0, z:9.5}, {x:2, z:8.8}, {x:3.5, z:7.5}, {x:1, z:7.2}, {x:-1.5, z:7.5}
  ];

  addWalker(pathA, { speed: 0.55, offset: 0.0, bodyColor: 0xc85a52, prop: 'basket' });
  addWalker(pathA, { speed: 0.45, offset: 0.45, bodyColor: 0x4a7a9a, direction: -1 });
  addWalker(pathB, { speed: 0.5, offset: 0.1, bodyColor: 0xd4a05a, prop: 'camera' });
  addWalker(pathB, { speed: 0.6, offset: 0.6, bodyColor: 0x6a8a52 });
  addWalker(pathC, { speed: 0.35, offset: 0.2, bodyColor: 0x8a6a9a });
  addWalker(pathD, { speed: 0.4, offset: 0.7, bodyColor: 0x5a8a8a, prop: 'stick' });

  // Standing/sitting people (daily life moments)
  addStandingPerson(-4.8, 1.2, 0.8, { bodyColor: 0xd97a5a, prop: 'camera' }); // tourist taking photo
  addStandingPerson(-5.2, 1.8, 2.2, { bodyColor: 0x6a8a7a }); // friend posing
  addSittingPerson(canalCenterX(3) - 1.6, 3.3, 1.5, { bodyColor: 0x4a7a9a }); // sitting by canal
  addStandingPerson(6.0, -1.0, -0.5, { bodyColor: 0xc86a5a }); // shopper at stall
  addStandingPerson(-6.2, 3.5, 1.2, { bodyColor: 0x7a6a9a }); // shopper at stall
  addStandingPerson(2.5, -8.0, 0.2, { bodyColor: 0xd4a05a, prop: 'stick' }); // elder strolling
  addSittingPerson(-3.3, 2.9, 0.1, { bodyColor: 0x5a8a6a }); // on bench

  // Sweeper near square
  const sweeper = addStandingPerson(-5.0, 0.2, -0.5, { bodyColor: 0x7a8a5a, prop: 'stick' });
  // add broom animation by nudging rotation
  const sweeperParts = sweeper.userData.parts;
  animated.push({
    update(t) {
      sweeperParts.armR.rotation.x = -0.5 + Math.sin(t * 2.5) * 0.25;
      sweeper.rotation.y = -0.5 + Math.sin(t * 1.2) * 0.15;
    }
  });

  // --- Ducks in canal ---
  addDuck(canalCenterX(-2) + 0.2, -2.2, { radius: 0.5 });
  addDuck(canalCenterX(-2) - 0.3, -1.6, { radius: 0.4 });
  addDuck(canalCenterX(4) + 0.1, 4.2, { radius: 0.6 });
  addDuck(canalCenterX(6.5) - 0.2, 6.8, { radius: 0.35 });

  // --- Birds ---
  addBird({ cx: -2, cz: -2, radius: 7, y: 7.5, speed: 0.22, phase: 0 });
  addBird({ cx: -2, cz: -2, radius: 7, y: 7.8, speed: 0.22, phase: 0.4 });
  addBird({ cx: 3, cz: 1, radius: 9, y: 8.5, speed: 0.18, phase: 1.5 });
  addBird({ cx: 0, cz: -4, radius: 6, y: 6.8, speed: 0.26, phase: 2.2 });

  // --- Petals ---
  for (let i = 0; i < 35; i++) spawnPetal();

  // --- Sightseeing cart (vehicle that belongs in/around Lijiang) ---
  const cartPath = [
    {x: 10.5, z: -8}, {x: 10.8, z: -4}, {x: 10.5, z: 0}, {x: 10.8, z: 4}, {x: 10.0, z: 8},
    {x: 8.5, z: 10}, {x: 4, z: 11}, {x: 0, z: 11.5}, {x: -4, z: 11}, {x: -8, z: 9.5},
    {x: -10.5, z: 6}, {x: -11, z: 2}, {x: -10.8, z: -2}, {x: -10.5, z: -6}, {x: -9, z: -9},
    {x: -5, z: -10.5}, {x: 0, z: -11}, {x: 5, z: -10.5}, {x: 9, z: -9.5}
  ];
  addCart(cartPath, { color: 0x6fbf7a, speed: 0.28, offset: 0.1 });
}
/* ==========================================================
   SKY, CLOUDS, STARS
   ========================================================== */
function buildClouds() {
  const cloudMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 1,
    transparent: true,
    opacity: 0.85,
    flatShading: true,
  });
  const configs = [
    { x: -14, y: 12, z: -10, s: 1.4, speed: 0.08 },
    { x: 6, y: 13, z: -14, s: 1.8, speed: 0.05 },
    { x: 18, y: 11.5, z: -6, s: 1.2, speed: 0.07 },
    { x: -6, y: 14, z: 10, s: 1.5, speed: 0.06 },
    { x: 12, y: 12.5, z: 12, s: 1.1, speed: 0.09 },
  ];
  configs.forEach((c) => {
    const g = new THREE.Group();
    g.position.set(c.x, c.y, c.z);
    const puffs = [
      [0, 0, 0, 1.2], [1.1, 0.1, 0.2, 0.9], [-1.0, -0.05, -0.1, 0.95],
      [0.4, 0.25, -0.5, 0.7], [-0.4, 0.2, 0.5, 0.75], [1.8, -0.05, 0, 0.6]
    ];
    puffs.forEach((p) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(p[3] * c.s, 7, 6), cloudMat.clone());
      m.position.set(p[0] * c.s, p[1] * c.s, p[2] * c.s);
      m.scale.y = 0.45;
      m.castShadow = false;
      g.add(m);
    });
    world.add(g);
    cloudPuffs.push({ obj: g, speed: c.speed, baseX: c.x, range: 28 });
  });
}

let stars;
function buildStars() {
  const count = 200;
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const theta = rand(0, Math.PI * 2);
    const phi = rand(0.1, Math.PI / 2 - 0.1);
    const r = 70;
    pos[i * 3] = Math.cos(theta) * Math.sin(phi) * r;
    pos[i * 3 + 1] = Math.cos(phi) * r;
    pos[i * 3 + 2] = Math.sin(theta) * Math.sin(phi) * r;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({ color: 0xfff8e6, size: 0.6, transparent: true, opacity: 0, sizeAttenuation: true });
  stars = new THREE.Points(geo, mat);
  scene.add(stars);
}
/* ==========================================================
   WATER GLINTS (simple animated sparkle on canal)
   ========================================================== */
const waterGlints = [];
function buildWaterGlints() {
  const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35 });
  for (let i = 0; i < 18; i++) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(rand(0.15, 0.35), 0.03), mat.clone());
    const z = rand(-9, 9);
    const cx = canalCenterX(z);
    m.position.set(cx + rand(-0.6, 0.6), 0.075, z);
    m.rotation.x = -Math.PI / 2;
    m.rotation.z = rand(0, Math.PI);
    world.add(m);
    waterGlints.push({ obj: m, phase: rand(0, Math.PI * 2), speed: rand(0.5, 1.2), baseZ: z, drift: rand(-0.15, 0.15) });
  }
}

/* ==========================================================
   DAY / GOLDEN / NIGHT MODES
   ========================================================== */
const modeOrder = ['day', 'golden', 'night'];
const modeLabels = {
  day: { icon: '☀️', label: 'Daylight', caption: 'Morning light over the canals of Dayan Ancient Town' },
  golden: { icon: '🌇', label: 'Golden Hour', caption: 'Golden hour warms the tiled roofs and snow mountain glows' },
  night: { icon: '🌙', label: 'Nightfall', caption: 'Lanterns glow along the canals as Lijiang settles into night' },
};

function applyMode(mode, immediate = false) {
  state.mode = mode;
  const preset = {
    day: {
      bg: 0xdbeef7,
      fog: 0xdbeef7,
      fogD: 0.011,
      amb: 0.72,
      hemiSky: 0xcfe8ff,
      hemiGround: 0x8a7a5a,
      hemi: 0.55,
      sunColor: 0xfff1d6,
      sunIntensity: 1.45,
      sunPos: [18, 28, 14],
      moon: 0.0,
      warm: 0.0,
      exposure: 1.05,
      lanternEmissive: 0.15,
      lanternLight: 0.0,
      windowEmissive: 0.0,
      starOpacity: 0.0,
    },
    golden: {
      bg: 0xf2cfa2,
      fog: 0xf2cfa2,
      fogD: 0.013,
      amb: 0.55,
      hemiSky: 0xffd9a8,
      hemiGround: 0x7a5a3a,
      hemi: 0.45,
      sunColor: 0xffb06a,
      sunIntensity: 1.25,
      sunPos: [30, 10, 10],
      moon: 0.0,
      warm: 0.35,
      exposure: 1.0,
      lanternEmissive: 0.6,
      lanternLight: 0.6,
      windowEmissive: 0.45,
      starOpacity: 0.0,
    },
    night: {
      bg: 0x14243a,
      fog: 0x14243a,
      fogD: 0.018,
      amb: 0.22,
      hemiSky: 0x446688,
      hemiGround: 0x1a1a2a,
      hemi: 0.25,
      sunColor: 0x8899cc,
      sunIntensity: 0.15,
      sunPos: [-10, 18, -10],
      moon: 0.45,
      warm: 0.25,
      exposure: 1.25,
      lanternEmissive: 1.4,
      lanternLight: 1.6,
      windowEmissive: 1.6,
      starOpacity: 0.9,
    },
  }[mode];

  const targetBg = new THREE.Color(preset.bg);
  const targetFog = new THREE.Color(preset.fog);

  if (immediate) {
    scene.background = targetBg;
    renderer.setClearColor(preset.bg, 1);
    scene.fog.color.copy(targetFog);
    scene.fog.density = preset.fogD;
    ambient.intensity = preset.amb;
    hemi.color.setHex(preset.hemiSky);
    hemi.groundColor.setHex(preset.hemiGround);
    hemi.intensity = preset.hemi;
    sun.color.setHex(preset.sunColor);
    sun.intensity = preset.sunIntensity;
    sun.position.set(...preset.sunPos);
    moonLight.intensity = preset.moon;
    warmFill.intensity = preset.warm;
    renderer.toneMappingExposure = preset.exposure;
    if (stars) stars.material.opacity = preset.starOpacity;
    lanternLights.forEach((l) => {
      l.light.intensity = preset.lanternLight;
      l.bodyMat.emissiveIntensity = preset.lanternEmissive;
    });
    windowMaterials.forEach((m) => { m.emissiveIntensity = preset.windowEmissive; });
  } else {
    // animate transition
    state.transition = {
      from: {
        bg: scene.background ? scene.background.clone() : new THREE.Color(preset.bg),
        fog: scene.fog.color.clone(),
        fogD: scene.fog.density,
        amb: ambient.intensity,
        hemiSky: hemi.color.clone(),
        hemiGround: hemi.groundColor.clone(),
        hemi: hemi.intensity,
        sunColor: sun.color.clone(),
        sunIntensity: sun.intensity,
        sunPos: sun.position.clone(),
        moon: moonLight.intensity,
        warm: warmFill.intensity,
        exposure: renderer.toneMappingExposure,
        starOpacity: stars ? stars.material.opacity : 0,
        lanternEmissive: lanternLights[0] ? lanternLights[0].bodyMat.emissiveIntensity : 0.15,
        lanternLight: lanternLights[0] ? lanternLights[0].light.intensity : 0,
        windowEmissive: windowMaterials[0] ? windowMaterials[0].emissiveIntensity : 0,
      },
      to: preset,
      t: 0,
      duration: 1.4,
    };
  }

  // UI
  const ui = modeLabels[mode];
  document.getElementById('time-icon').textContent = ui.icon;
  document.getElementById('time-label').textContent = ui.label;
  document.getElementById('caption-text').textContent = ui.caption;
}

function updateTransition(dt) {
  const tr = state.transition;
  if (!tr) return;
  tr.t += dt / tr.duration;
  const k = Math.min(1, tr.t);
  const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; // easeInOutQuad

  const bg = tr.from.bg.clone().lerp(new THREE.Color(tr.to.bg), e);
  scene.background = bg;
  renderer.setClearColor(bg.getHex(), 1);
  scene.fog.color.copy(tr.from.fog).lerp(new THREE.Color(tr.to.fog), e);
  scene.fog.density = lerp(tr.from.fogD, tr.to.fogD, e);
  ambient.intensity = lerp(tr.from.amb, tr.to.amb, e);
  hemi.color.copy(tr.from.hemiSky).lerp(new THREE.Color(tr.to.hemiSky), e);
  hemi.groundColor.copy(tr.from.hemiGround).lerp(new THREE.Color(tr.to.hemiGround), e);
  hemi.intensity = lerp(tr.from.hemi, tr.to.hemi, e);
  sun.color.copy(tr.from.sunColor).lerp(new THREE.Color(tr.to.sunColor), e);
  sun.intensity = lerp(tr.from.sunIntensity, tr.to.sunIntensity, e);
  sun.position.lerpVectors(tr.from.sunPos, new THREE.Vector3(...tr.to.sunPos), e);
  moonLight.intensity = lerp(tr.from.moon, tr.to.moon, e);
  warmFill.intensity = lerp(tr.from.warm, tr.to.warm, e);
  renderer.toneMappingExposure = lerp(tr.from.exposure, tr.to.exposure, e);
  if (stars) stars.material.opacity = lerp(tr.from.starOpacity, tr.to.starOpacity, e);

  const le = lerp(tr.from.lanternEmissive, tr.to.lanternEmissive, e);
  const ll = lerp(tr.from.lanternLight, tr.to.lanternLight, e);
  lanternLights.forEach((l) => { l.light.intensity = ll; l.bodyMat.emissiveIntensity = le; });
  const we = lerp(tr.from.windowEmissive, tr.to.windowEmissive, e);
  windowMaterials.forEach((m) => { m.emissiveIntensity = we; });

  if (k >= 1) state.transition = null;
}
/* ==========================================================
   SURPRISE DETAILS: KITE + CAT + BUTTERFLY
   ========================================================== */
function buildKite() {
  const g = new THREE.Group();
  g.position.set(-6, 8.5, -2);
  world.add(g);

  // kite body (diamond)
  const shape = new THREE.Shape();
  shape.moveTo(0, 0.5);
  shape.lineTo(0.35, 0);
  shape.lineTo(0, -0.55);
  shape.lineTo(-0.35, 0);
  shape.closePath();
  const geo = new THREE.ShapeGeometry(shape);
  const mat = new THREE.MeshStandardMaterial({ color: 0xe86a5a, side: THREE.DoubleSide, roughness: 0.8 });
  const kite = new THREE.Mesh(geo, mat);
  g.add(kite);
  // cross frame
  const frameMat = makeMat(0x6a4a32);
  const vBar = box(0.02, 1.05, 0.02, frameMat);
  vBar.position.y = -0.02;
  g.add(vBar);
  const hBar = box(0.7, 0.02, 0.02, frameMat);
  g.add(hBar);

  // tail
  const tailGroup = new THREE.Group();
  tailGroup.position.set(0, -0.55, 0);
  g.add(tailGroup);
  const tailColors = [0xf2d06a, 0x6fbf7a, 0x6aaad8, 0xe86a5a];
  for (let i = 0; i < 6; i++) {
    const seg = box(0.06, 0.18, 0.01, makeMat(tailColors[i % tailColors.length]));
    seg.position.y = -0.12 - i * 0.18;
    seg.position.x = Math.sin(i * 0.8) * 0.05;
    tailGroup.add(seg);
  }

  // string down to ground area
  const lineMat = new THREE.LineBasicMaterial({ color: 0xcccccc, transparent: true, opacity: 0.5 });
  const lineGeo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(0, -0.1, 0),
    new THREE.Vector3(3, -7.5, 2)
  ]);
  const line = new THREE.Line(lineGeo, lineMat);
  g.add(line);

  animated.push({
    update(t) {
      g.position.y = 8.5 + Math.sin(t * 0.8) * 0.4;
      g.position.x = -6 + Math.sin(t * 0.35) * 0.6;
      g.rotation.z = Math.sin(t * 0.9) * 0.12;
      g.rotation.x = Math.sin(t * 0.6) * 0.08;
      g.rotation.y = Math.sin(t * 0.25) * 0.2;
    }
  });
}

function buildRoofCat(x, y, z, rotY = 0) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = rotY;
  const fur = makeMat(0xf2e6d0, { roughness: 0.95 });
  const dark = makeMat(0x8a7a6a, { roughness: 0.95 });
  // body
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.12, 0.12), fur);
  body.position.y = 0.1;
  body.castShadow = true;
  g.add(body);
  // head
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.11, 0.11), fur);
  head.position.set(0.12, 0.16, 0);
  g.add(head);
  // ears
  [[0.15, 0.04], [0.15, -0.04]].forEach(([ex, ez]) => {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.06, 4), dark);
    ear.position.set(ex, 0.24, ez);
    g.add(ear);
  });
  // tail
  const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.02, 0.22, 5), dark);
  tail.position.set(-0.16, 0.16, 0);
  tail.rotation.z = 0.8;
  g.add(tail);
  // eyes
  [-0.025, 0.025].forEach((ez) => {
    const eye = box(0.015, 0.015, 0.015, makeMat(0x333333));
    eye.position.set(0.185, 0.17, ez);
    g.add(eye);
  });

  world.add(g);
  animated.push({
    update(t) {
      tail.rotation.z = 0.8 + Math.sin(t * 1.8) * 0.35;
      head.rotation.y = Math.sin(t * 0.6) * 0.2;
    }
  });
  return g;
}

/* ==========================================================
   ANIMATION LOOP
   ========================================================== */
function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const t = clock.elapsedTime;

  // controls / tour
  if (state.tour) {
    state.tourAngle += dt * 0.08;
    const r = 26;
    camera.position.x = Math.cos(state.tourAngle) * r;
    camera.position.z = Math.sin(state.tourAngle) * r;
    camera.position.y = 13 + Math.sin(state.tourAngle * 0.5) * 1.5;
    controls.target.set(0, 1.5, 0);
  }
  controls.update();

  // custom animations
  for (const a of animated) a.update(t, dt);

  // walkers
  for (const w of walkers) updateWalker(w, dt);

  // vehicles
  for (const v of vehicles) updateVehicle(v, dt);

  // ducks
  for (const d of ducks) {
    const a = t * d.speed + d.phase;
    d.obj.position.x = d.baseX + Math.cos(a) * d.radius;
    d.obj.position.z = d.baseZ + Math.sin(a) * d.radius * 0.5;
    d.obj.rotation.y = -a + Math.PI / 2;
    d.obj.position.y = 0.12 + Math.sin(t * 1.5 + d.bobPhase) * 0.015;
  }

  // birds
  for (const b of birds) {
    const a = t * b.speed + b.phase;
    b.obj.position.x = b.cx + Math.cos(a) * b.radius;
    b.obj.position.z = b.cz + Math.sin(a) * b.radius;
    b.obj.position.y = b.height + Math.sin(t * 0.8 + b.phase) * 0.4;
    b.obj.rotation.y = -a + Math.PI / 2;
    const flap = Math.sin(t * 6 + b.flapPhase) * 0.5;
    b.obj.userData.wingL.rotation.x = flap;
    b.obj.userData.wingR.rotation.x = -flap;
  }

  // petals
  for (const p of petals) {
    p.obj.position.y += p.vy * dt;
    p.obj.position.x += (p.vx + Math.sin(t + p.phase) * 0.15) * dt;
    p.obj.position.z += p.vz * dt;
    p.obj.rotation.x += p.rotSpeed.x * dt;
    p.obj.rotation.y += p.rotSpeed.y * dt;
    p.obj.rotation.z += p.rotSpeed.z * dt;
    if (p.obj.position.y < 0.05) {
      p.obj.position.set(rand(-8, 8), rand(4, 7.5), rand(-6, 8));
      p.obj.position.y = rand(4.5, 7.5);
    }
  }

  // smoke
  for (const s of smokePuffs) {
    s.life += dt * s.speed * 0.35;
    if (s.life > 1) {
      s.life = 0;
      s.obj.position.set(s.baseX + rand(-0.05, 0.05), s.baseY, s.baseZ + rand(-0.05, 0.05));
      s.obj.material.opacity = 0.35;
      s.obj.scale.setScalar(rand(0.8, 1.2));
    }
    s.obj.position.y = s.baseY + s.life * 1.6;
    s.obj.position.x = s.baseX + Math.sin(t * 0.8 + s.phase) * 0.15 * s.life;
    s.obj.position.z = s.baseZ + Math.cos(t * 0.6 + s.phase) * 0.1 * s.life;
    const sc = 0.8 + s.life * 1.2;
    s.obj.scale.setScalar(sc);
    s.obj.material.opacity = 0.35 * (1 - s.life);
  }

  // clouds
  for (const c of cloudPuffs) {
    c.obj.position.x += c.speed * dt;
    if (c.obj.position.x > c.baseX + c.range / 2) c.obj.position.x = c.baseX - c.range / 2;
  }

  // water glints
  for (const g of waterGlints) {
    const pulse = (Math.sin(t * g.speed + g.phase) + 1) / 2;
    g.obj.material.opacity = 0.05 + pulse * 0.35;
    g.obj.scale.x = 0.7 + pulse * 0.6;
    g.obj.position.x += g.drift * dt * 0.2;
    // keep on water
    const cz = g.baseZ;
    const cx = canalCenterX(cz);
    const w = canalWidth(cz) * 0.4;
    if (g.obj.position.x > cx + w || g.obj.position.x < cx - w) {
      g.obj.position.x = cx + rand(-w, w);
    }
  }

  // water shimmer (subtle emissive pulse)
  for (const wm of waterMaterials) {
    wm.emissiveIntensity = 0.06 + (Math.sin(t * 0.6) + 1) * 0.03;
  }

  updateTransition(dt);

  renderer.render(scene, camera);
}
/* ==========================================================
   INIT
   ========================================================== */
function init() {
  setLoading(10, 'Shaping the mountain...');
  buildBase();

  setLoading(25, 'Carving canals...');
  buildCanal();

  setLoading(40, 'Raising the old town...');
  buildTown();

  setLoading(60, 'Summoning Jade Dragon Snow Mountain...');
  buildMountain();

  setLoading(75, 'Hanging lanterns & clouds...');
  buildClouds();
  buildStars();
  buildWaterGlints();
  buildKite();
  buildRoofCat(-6.5, 2.35, -7.5, 0.3);
  buildRoofCat(6.5, 2.2, 2.2, -0.5);

  setLoading(90, 'Opening the gates...');

  // initial mode
  scene.background = new THREE.Color(0xdbeef7);
  applyMode('day', true);

  // UI wiring
  document.getElementById('btn-time').addEventListener('click', () => {
    const idx = modeOrder.indexOf(state.mode);
    const next = modeOrder[(idx + 1) % modeOrder.length];
    applyMode(next, false);
  });

  document.getElementById('btn-tour').addEventListener('click', () => {
    state.tour = !state.tour;
    controls.autoRotate = false; // we do our own tour
    document.getElementById('tour-label').textContent = state.tour ? 'Tour: On' : 'Tour: Off';
    if (!state.tour) {
      // leave camera where it is, just stop moving
    } else {
      // initialize tour angle from current camera position
      state.tourAngle = Math.atan2(camera.position.z, camera.position.x);
    }
  });

  // Resize
  window.addEventListener('resize', onResize);
  onResize();

  // kick off
  setLoading(100, 'Welcome to Lijiang.');
  setTimeout(() => {
    loadingEl.classList.add('hidden');
  }, 500);

  animate();
}

function onResize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const aspect = w / h;
  camera.aspect = aspect;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
}

// Boot with a tiny delay so loading UI paints
requestAnimationFrame(() => {
  setLoading(5, 'Gathering cobblestones...');
  setTimeout(init, 60);
});
