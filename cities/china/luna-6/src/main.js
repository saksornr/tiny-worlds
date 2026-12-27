import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import './style.css';

const mount = document.querySelector('#canvas-wrap');
const scene = new THREE.Scene();
scene.background = new THREE.Color('#152b38');
scene.fog = new THREE.FogExp2('#152b38', 0.0125);

const camera = new THREE.PerspectiveCamera(39, window.innerWidth / window.innerHeight, 0.1, 150);
camera.position.set(27, 28, 32);
const initialCamera = camera.position.clone();

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.18;
mount.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 1.05, 0);
controls.enableDamping = true;
controls.dampingFactor = 0.055;
controls.minDistance = 19;
controls.maxDistance = 65;
controls.maxPolarAngle = Math.PI * 0.48;
controls.minPolarAngle = Math.PI * 0.13;
controls.autoRotate = false;

const world = new THREE.Group();
scene.add(world);
const clock = new THREE.Clock();
const animated = { water: [], cars: [], boats: [], walkers: [], clouds: [], gondolas: [], railcars: [], windows: [], glows: [] };
const mats = {};
const color = (hex, roughness = 0.82, metalness = 0) => new THREE.MeshStandardMaterial({ color: hex, roughness, metalness });

mats.land = color('#5d7560');
mats.landLight = color('#748467');
mats.road = color('#424b4b', 0.94);
mats.roadLine = color('#dcc28c', 0.8);
mats.concrete = color('#a99c80');
mats.darkWood = color('#382e2c');
mats.wood = color('#715044');
mats.red = color('#a9503d');
mats.roof = color('#39444b');
mats.leaf1 = color('#54745a');
mats.leaf2 = color('#78916a');
mats.leaf3 = color('#95a274');
mats.glass = new THREE.MeshStandardMaterial({ color: '#edbd78', emissive: '#f4aa4f', emissiveIntensity: 1.15, roughness: 0.42 });
mats.glassCool = new THREE.MeshStandardMaterial({ color: '#a7c0bb', emissive: '#5c817d', emissiveIntensity: 0.27, roughness: 0.3, metalness: 0.2 });
mats.neonGold = new THREE.MeshStandardMaterial({ color: '#ffcf78', emissive: '#f7943d', emissiveIntensity: 1.7, roughness: 0.35 });
mats.neonRed = new THREE.MeshStandardMaterial({ color: '#fc7655', emissive: '#f04431', emissiveIntensity: 1.6, roughness: 0.4 });
mats.water = new THREE.MeshStandardMaterial({ color: '#247a83', emissive: '#073440', emissiveIntensity: 0.36, roughness: 0.2, metalness: 0.23, transparent: true, opacity: 0.96 });
mats.waterEdge = color('#174c57', 0.28, 0.17);
mats.cream = color('#e0cc9e');

const box = (parent, w, h, d, material, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.set(x, y, z);
  mesh.rotation.set(rx, ry, rz);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
};
const cylinder = (parent, rt, rb, h, material, x, y, z, segments = 12) => {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, segments), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
};
const sphere = (parent, r, material, x, y, z, sx = 1, sy = 1, sz = 1, segments = 9) => {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(r, segments, Math.max(6, Math.round(segments * 0.72))), material);
  mesh.position.set(x, y, z);
  mesh.scale.set(sx, sy, sz);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
};

function curveFrom(points, closed = false, tension = 0.35) {
  return new THREE.CatmullRomCurve3(points.map(([x, z, y = 0]) => new THREE.Vector3(x, y, z)), closed, 'catmullrom', tension);
}

function ribbon(points, width, y, material, parent = world, closed = false, segments = 90) {
  const curve = curveFrom(points, closed);
  const verts = [];
  const uvs = [];
  const indices = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const p = curve.getPoint(t);
    const a = curve.getPoint(Math.max(0, t - 0.003));
    const b = curve.getPoint(Math.min(1, t + 0.003));
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const len = Math.hypot(dx, dz) || 1;
    const nx = -dz / len;
    const nz = dx / len;
    const wav = Math.sin(t * 28) * 0.025;
    verts.push(p.x + nx * width / 2, y + wav, p.z + nz * width / 2);
    verts.push(p.x - nx * width / 2, y + wav, p.z - nz * width / 2);
    uvs.push(0, t * 5, 1, t * 5);
    if (i < segments) {
      const n = i * 2;
      indices.push(n, n + 1, n + 2, n + 1, n + 3, n + 2);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const mesh = new THREE.Mesh(geometry, material);
  mesh.receiveShadow = true;
  parent.add(mesh);
  return { mesh, curve };
}

function makeTextSign(text, width = 1.1, height = 0.31, bg = '#372721', ink = '#f5cf85') {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 128);
  ctx.strokeStyle = '#d9ae68';
  ctx.lineWidth = 8;
  ctx.strokeRect(5, 5, 502, 118);
  ctx.fillStyle = ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '600 67px "Noto Serif CJK SC", "Songti SC", "SimSun", serif';
  ctx.fillText(text, 256, 66, 460);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide, toneMapped: false });
  return new THREE.Mesh(new THREE.PlaneGeometry(width, height), material);
}

// A small round table gives the city its hand-built, collectible-diorama silhouette.
const sea = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), color('#10232c', 0.78, 0.12));
sea.rotation.x = -Math.PI / 2;
sea.position.y = -1.16;
sea.receiveShadow = true;
scene.add(sea);
const base = new THREE.Mesh(new THREE.CylinderGeometry(11.72, 12.18, 0.92, 96, 1), color('#283c40', 0.46, 0.18));
base.position.y = -0.56;
base.castShadow = true;
base.receiveShadow = true;
world.add(base);
const baseLip = new THREE.Mesh(new THREE.TorusGeometry(12.08, 0.105, 8, 128), color('#c3965e', 0.32, 0.5));
baseLip.rotation.x = Math.PI / 2;
baseLip.position.y = -0.88;
world.add(baseLip);
const baseTop = new THREE.Mesh(new THREE.CircleGeometry(11.72, 96), mats.land);
baseTop.rotation.x = -Math.PI / 2;
baseTop.position.y = 0;
baseTop.receiveShadow = true;
world.add(baseTop);

// Quiet green ridges frame the dense river city.
const hillPositions = [
  [-9.4, 3.6, 2.25, 1.35, 2.4], [-8.3, 6.1, 2.5, 1.55, 2.1], [-10.1, -2.7, 1.6, 1.15, 1.7],
  [9.2, 6.1, 2.3, 1.4, 2.1], [10.0, 3.9, 1.7, 1.1, 1.7], [9.4, -5.7, 2.4, 1.3, 2.0],
  [-7.7, -7.5, 2.1, 1.0, 1.4], [6.6, -8.2, 2.0, 1.0, 1.4], [-1.4, 8.7, 2.1, 1.0, 1.4],
];
hillPositions.forEach(([x, z, sx, sy, sz], i) => {
  sphere(world, 1, i % 2 ? mats.landLight : mats.land, x, 0.02, z, sx, sy, sz, 13);
});

// River ribbons are generated from centerlines. The two branches meet just above the table's center.
const yangtzePts = [[-12, -3.1], [-9.3, -2.2], [-6.8, -1.65], [-4.7, -1.5], [-2.5, -1.15], [0.2, -0.25], [2.7, 0.75], [5.1, 1.25], [8, 1.5], [12, 2.7]];
const jialingPts = [[-2.5, 9.5], [-1.2, 7.1], [0.0, 5.1], [0.8, 3.1], [1.1, 1.6], [1.5, 0.45], [2.7, 0.75]];
const riverEdgeMat = mats.waterEdge;
const yangtzeBank = ribbon(yangtzePts, 4.32, 0.014, riverEdgeMat, world, false, 100);
const jialingBank = ribbon(jialingPts, 3.35, 0.016, riverEdgeMat, world, false, 70);
const riverMat = mats.water.clone();
riverMat.onBeforeCompile = (shader) => {
  shader.uniforms.uCityTime = { value: 0 };
  shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nuniform float uCityTime;');
  shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.y += sin(position.x * 1.45 + position.z * 0.72 + uCityTime * 1.15) * 0.028 + cos(position.z * 1.1 - uCityTime * 0.72) * 0.018;');
  riverMat.userData.shader = shader;
};
riverMat.customProgramCacheKey = () => 'chongqing-river-ripple-v1';
const river = ribbon(yangtzePts, 4.0, 0.045, riverMat, world, false, 100);
const branch = ribbon(jialingPts, 3.04, 0.048, riverMat, world, false, 70);
animated.water.push(river, branch);

// A handful of hand-laid neighborhood streets trace the city's steep contour.
const roadPaths = [
  { pts: [[-9.0, -5.4], [-7.4, -5.6], [-5.5, -5.0], [-3.4, -4.5], [-1.1, -4.1], [1.0, -4.25], [3.2, -4.0], [5.4, -4.3], [7.7, -5.5]], w: 0.83 },
  { pts: [[-9.0, 3.1], [-7.4, 3.3], [-5.3, 3.0], [-3.2, 2.5], [-1.4, 2.0], [-0.3, 1.7]], w: 0.72 },
  { pts: [[4.4, 6.5], [6.1, 5.3], [7.6, 3.8], [8.1, 1.8], [7.5, -0.4], [6.0, -2.3], [4.5, -3.8]], w: 0.82 },
  { pts: [[-7.0, -7.4], [-5.3, -6.7], [-3.4, -6.1], [-1.5, -5.8], [0.5, -6.0], [2.1, -6.6]], w: 0.64 },
  { pts: [[-7.7, 5.8], [-6.3, 6.6], [-4.4, 6.9], [-2.8, 6.2], [-1.8, 4.8], [-1.4, 3.0]], w: 0.64 },
];
roadPaths.forEach(({ pts, w }) => ribbon(pts, w, 0.065, mats.road, world, false, 44));

// Painted lane marks break up the little hillside roads.
for (const pts of [roadPaths[0].pts, roadPaths[2].pts]) {
  const c = curveFrom(pts);
  for (let i = 0; i < 15; i++) {
    const p = c.getPoint((i + 0.4) / 16);
    const next = c.getPoint(Math.min(1, (i + 0.48) / 16));
    const mark = box(world, 0.045, 0.012, 0.23, mats.roadLine, p.x, 0.078, p.z);
    mark.rotation.y = Math.atan2(next.x - p.x, next.z - p.z);
  }
}

// Tiny elevated lanes and bridges cross the water like ribbons between neighborhoods.
function makeBridge(x, z, length, angle = 0, material = mats.concrete) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  group.rotation.y = angle;
  world.add(group);
  box(group, 1.46, 0.2, length, material, 0, 0.78, 0);
  box(group, 0.09, 0.27, length, mats.cream, -0.7, 0.96, 0);
  box(group, 0.09, 0.27, length, mats.cream, 0.7, 0.96, 0);
  const archPoints = [];
  for (let i = 0; i <= 16; i++) {
    const u = i / 16;
    const zz = (u - 0.5) * (length * 0.9);
    const yy = 0.21 + Math.sin(u * Math.PI) * 0.5;
    archPoints.push(new THREE.Vector3(0, yy, zz));
  }
  const archCurve = new THREE.CatmullRomCurve3(archPoints);
  const arch = new THREE.Mesh(new THREE.TubeGeometry(archCurve, 32, 0.1, 7, false), mats.red);
  arch.castShadow = true;
  group.add(arch);
  for (const side of [-1, 1]) {
    for (const u of [0.14, 0.86]) {
      const pillar = box(group, 0.22, 0.75, 0.28, material, side * 0.47, 0.4, (u - 0.5) * length * 0.9);
      pillar.castShadow = true;
    }
  }
  for (let i = 0; i < 7; i++) {
    const u = (i + 0.5) / 7;
    const z0 = (u - 0.5) * length;
    for (const side of [-1, 1]) {
      const lamp = new THREE.Group();
      lamp.position.set(side * 0.88, 0.94, z0);
      group.add(lamp);
      box(lamp, 0.09, 0.09, 0.09, mats.darkWood, 0, 0.02, 0);
      sphere(lamp, 0.055, mats.neonGold, 0, 0.13, 0, 1, 1, 1, 7);
    }
  }
  return group;
}
makeBridge(-4.35, -1.3, 5.7, 0.02);
makeBridge(4.65, 1.1, 4.5, -0.08, color('#c6b38e'));

// Small terraces, stair runs and retaining walls give the hills a stacked rhythm.
function makeStaircase(x, z, count = 8, angle = 0, width = 0.5) {
  const g = new THREE.Group();
  g.position.set(x, 0.08, z);
  g.rotation.y = angle;
  world.add(g);
  for (let i = 0; i < count; i++) {
    box(g, width, 0.09, 0.22, i % 3 === 0 ? mats.cream : mats.concrete, 0, i * 0.105, i * 0.22);
  }
  for (const side of [-1, 1]) {
    box(g, 0.1, count * 0.1, count * 0.22, mats.darkWood, side * (width * 0.56), count * 0.05, count * 0.11);
  }
  return g;
}
makeStaircase(-7.65, -3.8, 8, -0.14, 0.52);
makeStaircase(8.0, 4.25, 7, -0.45, 0.52);
makeStaircase(-1.95, 4.55, 7, 0.5, 0.48);

// Procedural buildings: each one has its own warm window rhythm and roof details.
const buildingPalette = ['#c17e5b', '#b89978', '#798879', '#7d7771', '#d3b58a', '#a86652', '#81938a', '#9c8d79', '#bc9a7b'];
const roofPalette = ['#465454', '#3e494c', '#524b45', '#69706a'];
let seeded = 4317;
const rnd = () => { seeded = (seeded * 1664525 + 1013904223) >>> 0; return seeded / 4294967296; };

function addWindows(group, w, d, h, floors, countX, countZ, baseY = 0) {
  const floorH = h / Math.max(1, floors);
  for (let f = 0; f < floors; f++) {
    const wy = baseY + floorH * (f + 0.52);
    for (let j = 0; j < countX; j++) {
      const wx = -w / 2 + (j + 0.5) * w / countX;
      const active = rnd() > 0.18;
      const winMat = active ? mats.glass : mats.glassCool;
      box(group, Math.min(0.17, w / countX * 0.48), Math.min(0.21, floorH * 0.43), 0.035, winMat, wx, wy, d / 2 + 0.023);
      if (d > 1.4) box(group, 0.035, Math.min(0.21, floorH * 0.43), Math.min(0.17, d / countZ * 0.48), winMat, w / 2 + 0.023, wy, -d / 2 + (j % countZ + 0.5) * d / countZ);
      if (active && rnd() > 0.72) animated.windows.push({ mesh: group.children[group.children.length - 1], phase: rnd() * 6.28 });
    }
  }
}

function makeBuilding(x, z, w, d, h, opts = {}) {
  const g = new THREE.Group();
  g.position.set(x, 0.07, z);
  g.rotation.y = opts.rotation || 0;
  world.add(g);
  const floors = opts.floors || Math.max(2, Math.round(h / 0.45));
  const body = color(opts.color || buildingPalette[Math.floor(rnd() * buildingPalette.length)], 0.9);
  box(g, w, h, d, body, 0, h / 2, 0);
  box(g, w + 0.13, 0.11, d + 0.12, color(roofPalette[Math.floor(rnd() * roofPalette.length)]), 0, h + 0.02, 0);
  if (opts.top) {
    box(g, w * 0.7, 0.24, d * 0.7, mats.red, 0, h + 0.19, 0);
    box(g, w * 0.82, 0.09, d * 0.8, mats.roof, 0, h + 0.35, 0);
  }
  const cols = Math.max(2, Math.min(5, Math.floor(w / 0.43)));
  addWindows(g, w, d, h, floors, cols, 3);
  box(g, w + 0.06, 0.11, d + 0.06, color('#5a5148'), 0, 0.08, 0);
  if (opts.shop) {
    const awning = box(g, w * 0.9, 0.11, 0.38, opts.awning || mats.red, 0, 0.7, d / 2 + 0.2);
    awning.rotation.x = -0.05;
    const sign = makeTextSign(opts.shop, Math.min(1.3, w * 0.84), 0.27, '#342b27', '#f5d48c');
    sign.position.set(0, 0.96, d / 2 + 0.23);
    g.add(sign);
    box(g, w * 0.27, 0.45, 0.045, color('#302c29'), 0, 0.3, d / 2 + 0.028);
  }
  return g;
}

const blocks = [
  [-8.3, 0.2, 1.15, 1.1, 1.45, { shop: '面馆', color: '#b78262' }], [-6.65, 0.0, 1.25, 1.25, 1.85, { color: '#809085', top: true }], [-5.0, 0.4, 1.2, 1.1, 1.25, { shop: '茶', color: '#c8ae83' }],
  [-8.0, 1.8, 1.0, 1.1, 1.0, { color: '#b07058' }], [-6.25, 1.7, 1.3, 1.05, 1.45, { shop: '小馆', color: '#9a9a7a' }], [-4.7, 2.2, 1.1, 1.2, 1.7, { color: '#d0b995', top: true }],
  [-7.9, -6.2, 1.15, 1.05, 1.1, { shop: '豆花', color: '#b4896b' }], [-6.1, -6.0, 1.3, 1.2, 1.6, { color: '#7e8d81' }], [-4.35, -5.8, 1.1, 1.15, 1.35, { shop: '茶馆', color: '#c29b72' }],
  [-3.2, -6.75, 1.25, 1.2, 1.75, { color: '#8e8975' }], [-1.2, -6.75, 1.2, 1.15, 1.22, { shop: '小面', color: '#b97459' }], [0.8, -6.5, 1.35, 1.25, 1.8, { top: true, color: '#a6a188' }],
  [2.75, -6.4, 1.2, 1.1, 1.4, { shop: '火锅', color: '#b47760' }], [5.15, -6.5, 1.4, 1.2, 1.85, { color: '#7b8880' }], [7.35, -6.3, 1.2, 1.3, 1.35, { shop: '串串', color: '#c2a17d' }],
  [8.1, -3.8, 1.15, 1.1, 1.35, { color: '#a76d58' }], [7.6, -2.0, 1.2, 1.05, 1.7, { shop: '茶', color: '#c4aa83' }], [8.4, 0.2, 1.1, 1.1, 1.45, { color: '#899485' }],
  [7.9, 6.2, 1.2, 1.3, 1.45, { shop: '好吃', color: '#b6805c' }], [5.75, 6.9, 1.4, 1.1, 1.65, { top: true, color: '#b8a17e' }], [3.9, 7.6, 1.15, 1.1, 1.35, { color: '#7b8c84' }],
  [-7.2, 6.7, 1.4, 1.2, 1.5, { shop: '早点', color: '#c09a74' }], [-5.1, 7.7, 1.2, 1.1, 1.2, { color: '#8f8e78' }], [-3.3, 7.5, 1.2, 1.1, 1.65, { top: true, color: '#ae725a' }],
];
blocks.forEach(([x, z, w, d, h, opts]) => makeBuilding(x, z, w, d, h, opts));

// Cliffside stilt-house landmark: the stacked timber balconies of Hongyadong.
const hong = new THREE.Group();
hong.position.set(5.75, 0.08, 4.55);
hong.rotation.y = -0.06;
world.add(hong);
const hongLevels = 5;
const hongW = 3.25;
const hongD = 2.35;
for (let f = 0; f < hongLevels; f++) {
  const y = 0.45 + f * 0.73;
  const levelDepth = hongD + (f % 2 === 0 ? 0.24 : 0.06);
  box(hong, hongW, 0.55, 1.82, f % 2 ? color('#6a4938') : color('#81543c'), 0, y + 0.26, -0.16);
  box(hong, hongW + 0.34, 0.13, levelDepth, f === hongLevels - 1 ? mats.red : color('#4c3831'), 0, y + 0.6, 0.04);
  box(hong, hongW + 0.16, 0.08, levelDepth + 0.08, color('#b77a4e'), 0, y, 0.03);
  // Front veranda posts and railings.
  for (let i = 0; i < 7; i++) {
    const px = -hongW / 2 + i * hongW / 6;
    box(hong, 0.085, 0.52, 0.085, mats.darkWood, px, y + 0.32, 0.9);
    box(hong, 0.1, 0.09, 0.1, mats.neonGold, px, y + 0.62, 0.9);
    if (i < 6) box(hong, hongW / 6, 0.08, 0.08, color('#b58b62'), px + hongW / 12, y + 0.29, 0.9);
  }
  for (let i = 0; i < 5; i++) {
    const px = -1.15 + i * 0.57;
    box(hong, 0.19, 0.28, 0.045, i % 3 === 0 ? mats.glassCool : mats.glass, px, y + 0.34, 0.78);
  }
  // Layered dark tile roof with lifted eaves.
  for (const side of [-1, 1]) {
    box(hong, 0.42, 0.08, levelDepth + 0.26, mats.roof, side * (hongW / 2 + 0.1), y + 0.68, 0.03, 0, 0, side * -0.12);
  }
}
for (let i = 0; i < 8; i++) {
  const px = -1.55 + i * 0.44;
  box(hong, 0.12, 2.95, 0.12, color('#674733'), px, 1.48, -1.0);
}
box(hong, 3.7, 0.18, 2.95, mats.roof, 0, 4.25, 0.03);
const hongSign = makeTextSign('洪崖洞', 1.55, 0.43, '#3d2520', '#f6d280');
hongSign.position.set(0, 3.75, 1.03);
hong.add(hongSign);
box(hong, 0.09, 0.7, 0.09, mats.darkWood, -1.4, 3.54, 1.05);
box(hong, 0.09, 0.7, 0.09, mats.darkWood, 1.4, 3.54, 1.05);
// Red lanterns, strings, and the little stair climbing past the house.
for (let i = 0; i < 8; i++) {
  const lantern = new THREE.Group();
  lantern.position.set(-1.45 + i * 0.41, 2.12 + (i % 2) * 0.74, 1.22);
  hong.add(lantern);
  cylinder(lantern, 0.11, 0.11, 0.21, mats.neonRed, 0, 0, 0, 10);
  cylinder(lantern, 0.12, 0.12, 0.04, mats.neonGold, 0, 0.13, 0, 8);
  cylinder(lantern, 0.12, 0.12, 0.04, mats.neonGold, 0, -0.13, 0, 8);
  sphere(lantern, 0.025, mats.neonGold, 0, -0.19, 0, 1, 1.7, 1, 6);
  const lamp = new THREE.PointLight('#ff7645', 0.45, 1.9, 2);
  lamp.position.set(0, 0, 0.14);
  lantern.add(lamp);
}
makeStaircase(7.65, 3.62, 9, -0.12, 0.6);

// Chaotianmen's contemporary landmark: four tapering towers tied by an elevated crystal bridge.
const landmark = new THREE.Group();
landmark.position.set(2.8, 0.08, -4.0);
landmark.rotation.y = -0.12;
world.add(landmark);
const towerMat = new THREE.MeshStandardMaterial({ color: '#718994', roughness: 0.32, metalness: 0.34 });
const towerGlass = new THREE.MeshStandardMaterial({ color: '#a9c6c3', emissive: '#496b6c', emissiveIntensity: 0.28, roughness: 0.24, metalness: 0.34 });
for (const [tx, tz, hh] of [[-0.84, -0.72, 5.1], [0.84, -0.72, 5.3], [-0.84, 0.72, 4.5], [0.84, 0.72, 4.7]]) {
  const tower = new THREE.Group();
  tower.position.set(tx, 0.1, tz);
  landmark.add(tower);
  const w = 0.82;
  const towerBody = new THREE.Mesh(new THREE.BoxGeometry(w, hh, w), towerMat);
  towerBody.position.y = hh / 2;
  towerBody.castShadow = true;
  towerBody.receiveShadow = true;
  tower.add(towerBody);
  for (let f = 0; f < Math.floor(hh / 0.34); f++) {
    const yy = 0.23 + f * 0.34;
    box(tower, 0.63, 0.065, 0.035, towerGlass, 0, yy, w / 2 + 0.022);
    box(tower, 0.035, 0.065, 0.63, towerGlass, w / 2 + 0.022, yy, 0);
  }
  box(tower, 0.93, 0.14, 0.94, color('#58696d'), 0, hh + 0.02, 0);
  // Fine vertical fins make the towers catch the last light.
  for (const side of [-1, 1]) box(tower, 0.045, hh, 0.045, mats.cream, side * 0.44, hh / 2, 0.42);
}
box(landmark, 2.18, 0.29, 0.83, towerGlass, 0, 5.08, 0);
box(landmark, 2.34, 0.1, 0.98, mats.cream, 0, 5.27, 0);
box(landmark, 0.12, 0.6, 0.12, mats.neonGold, 0, 5.62, 0);
for (let i = 0; i < 5; i++) {
  const light = new THREE.PointLight('#eaa968', 0.25, 5, 2);
  light.position.set(-1.5 + i * 0.75, 4.7, 0.2);
  landmark.add(light);
}

// A low-rise tea house and street market gives the bridge approach a human scale.
function makeMarket(x, z, colorMat = mats.red) {
  const group = new THREE.Group();
  group.position.set(x, 0.08, z);
  world.add(group);
  box(group, 0.95, 0.65, 0.75, color('#c1a47e'), 0, 0.34, 0);
  box(group, 1.15, 0.12, 0.92, colorMat, 0, 0.72, 0);
  box(group, 0.88, 0.12, 0.65, mats.roof, 0, 0.84, 0);
  box(group, 0.72, 0.38, 0.06, mats.darkWood, 0, 0.34, 0.4);
  for (let i = 0; i < 3; i++) box(group, 0.13, 0.26, 0.04, mats.glass, -0.25 + i * 0.25, 0.42, 0.44);
  const sign = makeTextSign('茶', 0.34, 0.22, '#3a2d25', '#f8d393');
  sign.position.set(0, 0.66, 0.48);
  group.add(sign);
  return group;
}
makeMarket(-2.4, -5.0, color('#a65440'));
makeMarket(1.55, -5.05, color('#a97a4e'));
makeMarket(-6.1, 4.3, color('#b86c4b'));
makeMarket(7.25, 5.7, color('#a65d43'));

// Street trees and riverside pines, assembled from trunks and soft, faceted crowns.
function makeTree(x, z, scale = 1, type = 'round') {
  const g = new THREE.Group();
  g.position.set(x, 0.07, z);
  g.scale.setScalar(scale);
  world.add(g);
  cylinder(g, 0.09, 0.13, 0.72, color('#685141'), 0, 0.38, 0, 7);
  if (type === 'pine') {
    for (let i = 0; i < 4; i++) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.5 - i * 0.075, 0.78, 7), i % 2 ? mats.leaf1 : mats.leaf2);
      cone.position.set(0, 0.72 + i * 0.33, 0);
      cone.castShadow = true;
      g.add(cone);
    }
  } else {
    sphere(g, 0.53, mats.leaf1, -0.2, 1.0, 0.02, 0.92, 1.0, 0.88, 8);
    sphere(g, 0.54, mats.leaf2, 0.24, 1.13, 0.06, 0.9, 0.88, 0.85, 8);
    sphere(g, 0.38, mats.leaf3, 0.02, 1.45, -0.08, 0.92, 0.84, 0.85, 8);
  }
  // One or two little warm bulbs make the riverside trees glow at blue hour.
  if (rnd() > 0.45) {
    const bulb = sphere(g, 0.045, mats.neonGold, (rnd() - 0.5) * 0.55, 1.02 + rnd() * 0.48, 0.48, 1, 1, 1, 6);
    animated.glows.push({ mesh: bulb, phase: rnd() * 6.28 });
  }
  return g;
}
[
  [-9.0, 4.7, 1.0, 'pine'], [-8.5, -1.1, 0.72, 'round'], [-9.1, -7.1, 0.8, 'round'], [-7.25, -4.1, 0.67, 'round'],
  [-5.7, 5.2, 0.72, 'pine'], [-3.7, 4.4, 0.78, 'round'], [-3.0, -3.5, 0.68, 'round'], [-2.0, -7.6, 0.8, 'pine'],
  [0.2, 6.1, 0.8, 'round'], [1.2, -7.7, 0.7, 'round'], [3.5, -7.1, 0.8, 'pine'], [4.2, 6.7, 0.75, 'round'],
  [7.1, 7.0, 0.75, 'pine'], [8.9, 5.4, 0.8, 'round'], [9.1, -4.6, 0.74, 'round'], [6.7, -5.0, 0.72, 'pine'],
  [4.6, 3.4, 0.55, 'round'], [8.3, 2.8, 0.6, 'round'], [-8.8, 2.3, 0.55, 'round'], [-4.0, -7.5, 0.65, 'pine'],
].forEach(([x, z, s, t]) => makeTree(x, z, s, t));

// Street lantern poles and suspended red lantern strings.
function makeStreetLamp(x, z, height = 1.0, warm = true) {
  const g = new THREE.Group();
  g.position.set(x, 0.08, z);
  world.add(g);
  cylinder(g, 0.035, 0.05, height, color('#363d38'), 0, height / 2, 0, 7);
  box(g, 0.25, 0.045, 0.14, color('#343b37'), 0.07, height + 0.04, 0);
  sphere(g, 0.105, warm ? mats.neonGold : mats.glassCool, 0.15, height - 0.02, 0, 1.1, 0.63, 0.75, 7);
  const light = new THREE.PointLight(warm ? '#f5bc6d' : '#a5d3cf', warm ? 0.23 : 0.1, 2.5, 2);
  light.position.set(0.15, height - 0.04, 0);
  g.add(light);
}
for (const [x, z] of [[-7.5, -5.0], [-5.0, -4.65], [-2.6, -4.15], [0, -3.8], [2.8, -3.7], [5.4, -3.9], [7.4, 3.4], [5.0, 5.5], [-6.8, 2.7], [-4.5, 2.1], [3.7, 5.6]]) makeStreetLamp(x, z, 0.82, true);

// Two public transport lines are visible at once: the cableway above the river and the monorail along the hill.
const cableStart = new THREE.Vector3(-8.6, 3.72, -1.6);
const cableEnd = new THREE.Vector3(0.55, 3.62, -0.35);
const cableCurve = new THREE.CatmullRomCurve3([
  cableStart,
  new THREE.Vector3(-6.2, 3.25, -1.35),
  new THREE.Vector3(-3.7, 3.15, -0.95),
  new THREE.Vector3(-1.5, 3.4, -0.65),
  cableEnd,
]);
const cableMesh = new THREE.Mesh(new THREE.TubeGeometry(cableCurve, 60, 0.035, 5, false), color('#252f32', 0.5, 0.2));
world.add(cableMesh);
function makeGondola(colorHex, accent) {
  const g = new THREE.Group();
  const cabinMat = color(colorHex, 0.38, 0.18);
  box(g, 0.72, 0.48, 0.54, cabinMat, 0, 0.75, 0);
  box(g, 0.56, 0.3, 0.035, mats.glassCool, 0, 0.78, 0.28);
  box(g, 0.035, 0.3, 0.43, mats.glassCool, 0.36, 0.78, 0);
  box(g, 0.78, 0.09, 0.59, accent, 0, 1.01, 0);
  box(g, 0.12, 0.15, 0.12, color('#333b3b'), 0, 1.15, 0);
  for (const side of [-1, 1]) cylinder(g, 0.035, 0.035, 0.23, mats.darkWood, side * 0.13, 1.26, 0, 7);
  const light = new THREE.PointLight('#f6c874', 0.35, 2.1, 2);
  light.position.set(0, 0.72, 0.1);
  g.add(light);
  world.add(g);
  animated.gondolas.push({ group: g, offset: Math.random() * 0.55 });
}
makeGondola('#bc543a', mats.neonGold);
makeGondola('#e0b75f', mats.red);

const railPoints = [[4.0, -6.7, 2.23], [6.2, -6.45, 2.3], [7.85, -5.0, 2.4], [8.0, -2.8, 2.45], [7.0, -1.45, 2.45], [5.0, -1.55, 2.35], [4.0, -3.25, 2.25]];
const railCurve = curveFrom(railPoints, true, 0.25);
const railBody = new THREE.Mesh(new THREE.TubeGeometry(railCurve, 100, 0.105, 7, true), color('#3e4949', 0.45, 0.2));
world.add(railBody);
for (let i = 0; i < 19; i++) {
  const t = i / 19;
  const p = railCurve.getPoint(t);
  cylinder(world, 0.065, 0.1, p.y - 0.18, color('#626a60'), p.x, (p.y - 0.18) / 2 + 0.07, p.z, 7);
  box(world, 0.42, 0.055, 0.13, color('#424b4a'), p.x, p.y - 0.05, p.z);
}
function makeTrain() {
  const g = new THREE.Group();
  const trainBody = box(g, 0.54, 0.48, 1.36, color('#d8d4bd', 0.35, 0.18), 0, 0, 0);
  trainBody.castShadow = true;
  box(g, 0.57, 0.08, 1.38, mats.red, 0, -0.2, 0);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 4; i++) box(g, 0.03, 0.23, 0.2, mats.glassCool, side * 0.28, 0.055, -0.47 + i * 0.31);
  }
  box(g, 0.3, 0.17, 0.035, mats.glassCool, 0, 0.04, 0.69);
  box(g, 0.06, 0.045, 0.04, mats.neonGold, -0.17, 0.04, 0.72);
  box(g, 0.06, 0.045, 0.04, mats.neonGold, 0.17, 0.04, 0.72);
  world.add(g);
  animated.railcars.push({ group: g, offset: 0.1 });
}
makeTrain();
makeTrain();
animated.railcars[1].offset = 0.58;

// Cars and a tiny red bus follow the hill roads, each one oriented to its curve.
function makeVehicle(vehicleColor = '#d46544', bus = false) {
  const g = new THREE.Group();
  const length = bus ? 1.03 : 0.72;
  const width = bus ? 0.45 : 0.42;
  box(g, width, bus ? 0.34 : 0.24, length, color(vehicleColor, 0.43, 0.08), 0, 0.2, 0);
  box(g, width * 0.82, bus ? 0.28 : 0.2, length * 0.54, bus ? color('#a3b8af', 0.35, 0.12) : color('#697d7d', 0.31, 0.12), 0, bus ? 0.47 : 0.39, -0.015);
  if (bus) {
    for (let i = 0; i < 4; i++) box(g, 0.025, 0.15, 0.16, mats.glassCool, width / 2 + 0.015, 0.47, -0.37 + i * 0.23);
    box(g, 0.3, 0.11, 0.035, mats.glassCool, 0, 0.46, length / 2 + 0.01);
  }
  for (const side of [-1, 1]) for (const end of [-1, 1]) {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.055, 8), color('#252d2d', 0.74));
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(side * (width / 2 + 0.01), 0.105, end * (length * 0.31));
    wheel.castShadow = true;
    g.add(wheel);
  }
  for (const side of [-1, 1]) sphere(g, 0.04, mats.neonGold, side * 0.14, 0.22, length / 2 + 0.01, 1, 0.8, 0.55, 6);
  world.add(g);
  return g;
}
const vehiclePathA = curveFrom([[-8.2, -5.4], [-6.4, -5.35], [-4.0, -4.7], [-1.5, -4.2], [1.2, -4.25], [3.5, -4.05], [5.8, -4.4], [7.4, -5.25], [6.8, -6.65], [3.4, -7.0], [-0.2, -6.85], [-4.3, -6.25], [-7.0, -6.45]], true);
const vehiclePathB = curveFrom([[4.6, 6.3], [6.1, 5.0], [7.35, 3.35], [7.75, 1.1], [7.0, -0.55], [5.3, -2.0], [4.55, -3.65], [6.5, -5.1], [8.2, -4.6], [9.0, -1.2], [9.0, 2.6], [8.0, 5.0], [6.3, 6.5]], true);
for (let i = 0; i < 7; i++) {
  const g = makeVehicle(['#d46648', '#e5bd62', '#527a76', '#c0c1ac', '#a16b4f'][i % 5], i === 2 || i === 5);
  animated.cars.push({ group: g, path: i % 2 ? vehiclePathB : vehiclePathA, t: i / 7 + (i % 2 ? 0.15 : 0), speed: (i % 2 ? 0.018 : 0.014) * (i % 3 === 0 ? 1.12 : 1) });
}

// Boats drift downstream in the broad blue-green water.
function makeBoat(hullColor, offset = 0) {
  const g = new THREE.Group();
  const hull = new THREE.Mesh(new THREE.ConeGeometry(0.34, 1.18, 5), color(hullColor, 0.51));
  hull.rotation.x = Math.PI / 2;
  hull.rotation.z = Math.PI;
  hull.position.y = 0.05;
  hull.scale.set(0.8, 0.58, 1);
  g.add(hull);
  box(g, 0.34, 0.24, 0.45, color('#ead8ad'), 0, 0.22, 0.02);
  box(g, 0.39, 0.08, 0.51, mats.red, 0, 0.37, 0.02);
  box(g, 0.28, 0.12, 0.28, mats.glassCool, 0, 0.3, 0.01);
  world.add(g);
  animated.boats.push({ group: g, t: offset, path: yangtzeBank.curve });
}
makeBoat('#c9573f', 0.2);
makeBoat('#d3a65d', 0.46);
makeBoat('#607f77', 0.76);

// Tiny neighbors: articulated walkers on the paths, and a few seated figures by the water.
const skinMats = [color('#e8bd91'), color('#d3a27c'), color('#efcda2')];
const clothes = [color('#b95d43'), color('#617e72'), color('#d6ae62'), color('#627b98'), color('#8b7161'), color('#d1c2a0')];
function makePerson(x, z, path = null, t = 0, sitting = false) {
  const g = new THREE.Group();
  g.position.set(x, 0.08, z);
  const skin = skinMats[Math.floor(rnd() * skinMats.length)];
  const outfit = clothes[Math.floor(rnd() * clothes.length)];
  box(g, 0.14, sitting ? 0.2 : 0.25, 0.12, outfit, 0, 0.25, 0);
  sphere(g, 0.095, skin, 0, sitting ? 0.46 : 0.48, 0.015, 1, 1.06, 0.94, 7);
  sphere(g, 0.098, color('#292e2d'), 0, sitting ? 0.505 : 0.53, -0.003, 1.04, 0.68, 1, 7);
  const legs = [];
  for (const side of [-1, 1]) {
    const leg = box(g, 0.055, sitting ? 0.15 : 0.18, 0.065, color('#343b3b'), side * 0.045, sitting ? 0.095 : 0.075, sitting ? 0.08 : 0);
    legs.push(leg);
    box(g, 0.09, 0.045, 0.12, outfit, side * 0.045, 0.035, sitting ? 0.14 : 0.04);
  }
  if (sitting) box(g, 0.29, 0.09, 0.2, color('#78604c'), 0, 0.16, -0.05);
  g.scale.setScalar(0.78 + rnd() * 0.25);
  world.add(g);
  if (path) animated.walkers.push({ group: g, legs, path, t, phase: rnd() * 6.28, speed: 0.016 + rnd() * 0.007 });
  return g;
}
const footpathA = curveFrom([[-7.2, -4.9], [-5.2, -4.4], [-3.2, -4.0], [-1.3, -3.9], [0.7, -4.1], [2.9, -3.8], [5.0, -4.0], [6.8, -5.0], [4.8, -5.8], [1.5, -5.7], [-2.1, -5.6], [-5.1, -5.7]], true);
const footpathB = curveFrom([[4.5, 5.1], [6.1, 4.5], [7.1, 3.3], [7.3, 1.5], [6.4, -0.1], [5.0, -1.6], [4.4, -3.2], [6.5, -3.5], [7.7, -1.8], [8.1, 1.0], [7.4, 4.0], [6.1, 5.7]], true);
for (let i = 0; i < 10; i++) makePerson(0, 0, i % 3 ? footpathA : footpathB, i / 10);
for (const [x, z, sit] of [[-4.2, -3.4, true], [-3.8, -3.25, false], [6.9, 4.4, true], [4.6, 4.0, false], [-7.0, 3.8, true], [2.2, -6.9, false], [0.6, 5.7, false]]) makePerson(x, z, null, 0, sit);

// A food cart and tiny round tables make the riverside promenade feel lived in.
function makeFoodCart(x, z) {
  const g = new THREE.Group();
  g.position.set(x, 0.08, z);
  world.add(g);
  box(g, 0.68, 0.42, 0.42, color('#bb6044'), 0, 0.34, 0);
  box(g, 0.8, 0.12, 0.52, mats.cream, 0, 0.6, 0);
  box(g, 0.84, 0.1, 0.56, mats.red, 0, 0.72, 0);
  box(g, 0.62, 0.22, 0.025, color('#3d3027'), 0, 0.37, 0.22);
  for (const side of [-1, 1]) {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.06, 9), color('#302b28'));
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(side * 0.36, 0.16, 0);
    g.add(wheel);
  }
  const menu = makeTextSign('小吃', 0.5, 0.2, '#422c24', '#f5d28b');
  menu.position.set(0, 0.64, 0.275);
  g.add(menu);
}
makeFoodCart(-2.85, -4.75);
makeFoodCart(2.1, -3.3);
for (const [x, z] of [[-3.2, -4.0], [-2.1, -4.15], [1.6, -3.7], [2.6, -3.8], [5.5, 4.3]]) {
  cylinder(world, 0.17, 0.17, 0.08, color('#8e6948'), x, 0.16, z, 10);
  cylinder(world, 0.035, 0.035, 0.22, color('#795c44'), x, 0.05, z, 7);
  for (let i = 0; i < 3; i++) cylinder(world, 0.045, 0.045, 0.035, mats.cream, x - 0.08 + i * 0.08, 0.23, z, 7);
}

// Paper lanterns, a bell tower, and temple-style rooflines tuck into the upper neighborhood.
const bellTower = new THREE.Group();
bellTower.position.set(-5.5, 0.08, 5.15);
world.add(bellTower);
box(bellTower, 1.05, 1.2, 1.0, color('#8f6348'), 0, 0.65, 0);
box(bellTower, 1.4, 0.14, 1.35, mats.roof, 0, 1.3, 0);
box(bellTower, 1.14, 0.1, 1.14, mats.red, 0, 1.4, 0);
for (const side of [-1, 1]) {
  box(bellTower, 1.6, 0.09, 0.18, mats.roof, 0, 1.52, side * 0.52, 0.12, 0, 0);
  sphere(bellTower, 0.1, mats.neonGold, 0, 1.63, side * 0.56, 1, 0.7, 1, 7);
}
const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.13, 0.34, 8), mats.neonGold);
bell.position.set(0, 1.02, 0.54);
bellTower.add(bell);
const templeSign = makeTextSign('山城', 0.66, 0.26, '#3f2922', '#f5d28b');
templeSign.position.set(0, 0.78, 0.52);
bellTower.add(templeSign);

// Luminous confluence marker and tiny ripples catch the light under the bridges.
const marker = new THREE.Group();
marker.position.set(1.15, 0.13, 0.55);
world.add(marker);
for (let i = 0; i < 3; i++) {
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.22 + i * 0.16, 0.012, 5, 28), new THREE.MeshBasicMaterial({ color: i === 1 ? '#f0c57f' : '#7ac4b8', transparent: true, opacity: 0.48 - i * 0.09 }));
  ring.rotation.x = Math.PI / 2;
  ring.position.y = i * 0.008;
  marker.add(ring);
  animated.glows.push({ mesh: ring, phase: i * 1.1, ring: true });
}
const markerLight = new THREE.PointLight('#68d2c2', 0.5, 4, 2);
markerLight.position.set(0, 0.8, 0);
world.add(markerLight);

// Low, slow clouds and floating dust are drawn entirely from geometry.
function makeCloud(x, y, z, size) {
  const group = new THREE.Group();
  group.position.set(x, y, z);
  const cloudMat = new THREE.MeshStandardMaterial({ color: '#ead7bb', transparent: true, opacity: 0.42, roughness: 1, depthWrite: false });
  for (let i = 0; i < 5; i++) {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(size * (0.34 + rnd() * 0.14), 8, 6), cloudMat);
    puff.position.set((i - 2) * size * 0.42, rnd() * size * 0.16, rnd() * size * 0.2);
    puff.scale.y = 0.44;
    group.add(puff);
  }
  world.add(group);
  animated.clouds.push({ group, speed: (rnd() - 0.42) * 0.035, start: x, baseY: y });
}
makeCloud(-8.7, 4.5, -3.7, 1.05);
makeCloud(9.0, 5.9, -1.5, 0.9);
makeCloud(-1.2, 6.4, 6.0, 0.75);

const particleCount = 115;
const particlePositions = new Float32Array(particleCount * 3);
const particleSeeds = [];
for (let i = 0; i < particleCount; i++) {
  const angle = rnd() * Math.PI * 2;
  const radius = 2 + rnd() * 8.7;
  particlePositions[i * 3] = Math.cos(angle) * radius;
  particlePositions[i * 3 + 1] = 0.65 + rnd() * 4.0;
  particlePositions[i * 3 + 2] = Math.sin(angle) * radius;
  particleSeeds.push(rnd() * Math.PI * 2);
}
const particleGeometry = new THREE.BufferGeometry();
particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
const particleBaseY = Array.from({ length: particleCount }, (_, i) => particlePositions[i * 3 + 1]);
const particleMat = new THREE.PointsMaterial({ color: '#f6d69d', size: 0.035, transparent: true, opacity: 0.64, depthWrite: false, sizeAttenuation: true });
const particles = new THREE.Points(particleGeometry, particleMat);
world.add(particles);

// Dusk is the default mood; the small sun button shifts the whole city into soft daylight.
let daylight = false;
scene.background.set('#152b38');
scene.fog.color.set('#152b38');
const hemi = new THREE.HemisphereLight('#d0d9d2', '#302a2a', 1.05);
scene.add(hemi);
const key = new THREE.DirectionalLight('#ffd29b', 3.1);
key.position.set(-8, 15, 10);
key.castShadow = true;
key.shadow.mapSize.set(2048, 2048);
key.shadow.camera.left = -16;
key.shadow.camera.right = 16;
key.shadow.camera.top = 16;
key.shadow.camera.bottom = -16;
key.shadow.bias = -0.0005;
key.shadow.normalBias = 0.025;
scene.add(key);
const coolRim = new THREE.DirectionalLight('#8ab3c1', 1.3);
coolRim.position.set(11, 8, -10);
scene.add(coolRim);
const fill = new THREE.AmbientLight('#afc2b4', 0.32);
scene.add(fill);

function setMood(isDay) {
  daylight = isDay;
  scene.background.set(isDay ? '#a9c3c0' : '#152b38');
  scene.fog.color.set(isDay ? '#a9c3c0' : '#152b38');
  scene.fog.density = isDay ? 0.0078 : 0.0125;
  hemi.intensity = isDay ? 1.65 : 1.05;
  key.intensity = isDay ? 4.0 : 3.1;
  coolRim.intensity = isDay ? 0.65 : 1.3;
  fill.intensity = isDay ? 0.52 : 0.32;
  mats.glass.emissiveIntensity = isDay ? 0.24 : 1.15;
  mats.glassCool.emissiveIntensity = isDay ? 0.08 : 0.27;
  mats.neonGold.emissiveIntensity = isDay ? 0.48 : 1.7;
  mats.neonRed.emissiveIntensity = isDay ? 0.5 : 1.6;
  document.querySelector('#mood-toggle').setAttribute('aria-label', isDay ? 'Switch to blue hour' : 'Switch to daylight');
  document.querySelector('.mood-label').textContent = isDay ? 'BLUE HOUR' : 'DAYLIGHT';
  document.querySelector('.mood-icon').textContent = isDay ? '◔' : '☼';
}
document.querySelector('#mood-toggle').addEventListener('click', () => setMood(!daylight));
document.querySelector('#reset-view').addEventListener('click', () => {
  camera.position.copy(initialCamera);
  controls.target.set(0, 1.05, 0);
  controls.update();
});

const temp = new THREE.Vector3();
function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();
  if (riverMat.userData.shader) riverMat.userData.shader.uniforms.uCityTime.value = t;

  for (const car of animated.cars) {
    car.t = (car.t + car.speed * 0.012) % 1;
    const p = car.path.getPointAt(car.t);
    const q = car.path.getPointAt((car.t + 0.004) % 1);
    car.group.position.set(p.x, 0.045, p.z);
    car.group.rotation.y = Math.atan2(q.x - p.x, q.z - p.z);
  }
  for (const boat of animated.boats) {
    boat.t = (boat.t + 0.00042) % 1;
    const p = boat.path.getPointAt(boat.t);
    const q = boat.path.getPointAt((boat.t + 0.003) % 1);
    boat.group.position.set(p.x, 0.11 + Math.sin(t * 1.7 + boat.t * 20) * 0.035, p.z);
    boat.group.rotation.y = Math.atan2(q.x - p.x, q.z - p.z);
    boat.group.rotation.z = Math.sin(t * 1.25 + boat.t * 8) * 0.035;
  }
  for (const walker of animated.walkers) {
    walker.t = (walker.t + walker.speed * 0.009) % 1;
    const p = walker.path.getPointAt(walker.t);
    const q = walker.path.getPointAt((walker.t + 0.004) % 1);
    walker.group.position.set(p.x, 0.08 + Math.abs(Math.sin(t * 4.4 + walker.phase)) * 0.025, p.z);
    walker.group.rotation.y = Math.atan2(q.x - p.x, q.z - p.z);
    walker.legs[0].rotation.x = Math.sin(t * 4.4 + walker.phase) * 0.34;
    walker.legs[1].rotation.x = -Math.sin(t * 4.4 + walker.phase) * 0.34;
  }
  for (const gondola of animated.gondolas) {
    const f = (t * 0.023 + gondola.offset) % 1;
    const p = cableCurve.getPoint(f);
    gondola.group.position.set(p.x, p.y - 1.38, p.z);
    gondola.group.rotation.z = Math.sin(t * 0.8 + gondola.offset * 7) * 0.035;
  }
  for (const car of animated.railcars) {
    const f = (t * 0.025 + car.offset) % 1;
    const p = railCurve.getPointAt(f);
    const q = railCurve.getPointAt((f + 0.005) % 1);
    car.group.position.set(p.x, p.y + 0.26, p.z);
    car.group.rotation.y = Math.atan2(q.x - p.x, q.z - p.z);
  }
  animated.clouds.forEach((cloud, i) => {
    cloud.group.position.x = cloud.start + Math.sin(t * 0.09 + i) * 0.45 + Math.sin(t * 0.025 + i) * cloud.speed * 6;
    cloud.group.position.y = cloud.baseY + Math.sin(t * 0.4 + i) * 0.055;
  });
  animated.glows.forEach((glow) => {
    const pulse = 0.72 + Math.sin(t * 1.6 + glow.phase) * 0.24;
    if (glow.ring) {
      glow.mesh.scale.setScalar(0.86 + (Math.sin(t * 1.2 + glow.phase) + 1) * 0.12);
      glow.mesh.material.opacity = 0.25 + pulse * 0.3;
    } else glow.mesh.material.emissiveIntensity = 0.75 + pulse * 0.85;
  });
  const positions = particleGeometry.attributes.position.array;
  for (let i = 0; i < particleCount; i++) positions[i * 3 + 1] = 0.65 + ((particleBaseY[i] - 0.65 + t * (0.12 + particleSeeds[i] * 0.02)) % 4.0) + Math.sin(t * 0.7 + particleSeeds[i]) * 0.08;
  particleGeometry.attributes.position.needsUpdate = true;
  controls.update();
  renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});
