import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import './styles.css';

const canvas = document.querySelector('#scene');
const experience = document.querySelector('#experience');
const hotspotCard = document.querySelector('#hotspotCard');
const hotspotTitle = document.querySelector('#hotspotTitle');
const hotspotText = document.querySelector('#hotspotText');
const hotspotKicker = document.querySelector('#hotspotKicker');
const hotspotCoord = document.querySelector('#hotspotCoord');
const timeLabel = document.querySelector('#timeLabel');
const weatherLabel = document.querySelector('#weatherLabel');

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x7aa9a5, 0.009);

const camera = new THREE.OrthographicCamera(-18, 18, 11, -11, 0.1, 200);
camera.position.set(21, 18, 23);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.enablePan = true;
controls.minZoom = 0.72;
controls.maxZoom = 2.1;
controls.minPolarAngle = 0.48;
controls.maxPolarAngle = 1.42;
controls.target.set(0, 0.4, 0);
controls.autoRotate = false;
controls.autoRotateSpeed = 0.35;

const clock = new THREE.Clock();
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
const interactive = [];
const animated = { water: [], trees: [], people: [], vehicles: [], windows: [], lanterns: [], clouds: [] };
const city = new THREE.Group();
city.name = 'Guilin miniature';
scene.add(city);

const palettes = {
  dusk: {
    sky: 0x6c98a0,
    fog: 0x7aa9a5,
    hemiSky: 0xffdcb4,
    hemiGround: 0x365d51,
    sun: 0xffbd72,
    sunIntensity: 3.1,
    ambient: 1.3,
    water: 0x267d84,
    waterDeep: 0x12536a,
    grass: 0x3e865e,
    grassLight: 0x8cb96b,
    mountain: 0x4d7966,
    mountainLight: 0x729875,
    window: 0xffa85e,
    lantern: 0xff6a3d,
    outline: 0xd2b88b
  },
  night: {
    sky: 0x0a1a32,
    fog: 0x132a3f,
    hemiSky: 0x405d94,
    hemiGround: 0x112d33,
    sun: 0x9ebfff,
    sunIntensity: 0.75,
    ambient: 0.8,
    water: 0x103c5e,
    waterDeep: 0x071e3b,
    grass: 0x1c4e4c,
    grassLight: 0x386f5a,
    mountain: 0x1f3d48,
    mountainLight: 0x335b64,
    window: 0xffbd68,
    lantern: 0xff6038,
    outline: 0x547083
  }
};
let mood = 'dusk';

const hemiLight = new THREE.HemisphereLight(palettes.dusk.hemiSky, palettes.dusk.hemiGround, 2.0);
scene.add(hemiLight);
const sunLight = new THREE.DirectionalLight(palettes.dusk.sun, palettes.dusk.sunIntensity);
sunLight.position.set(-14, 24, 10);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.camera.left = -28;
sunLight.shadow.camera.right = 28;
sunLight.shadow.camera.top = 28;
sunLight.shadow.camera.bottom = -28;
sunLight.shadow.bias = -0.0005;
scene.add(sunLight);
const fillLight = new THREE.DirectionalLight(0x8fd5cf, 0.6);
fillLight.position.set(14, 10, -16);
scene.add(fillLight);

const mat = (color, options = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.78, metalness: 0.03, ...options });
const flat = (color, options = {}) => new THREE.MeshBasicMaterial({ color, ...options });
const glow = (color, intensity = 1.6) => new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: intensity, roughness: 0.45 });
const palette = () => palettes[mood];

function roundedBox(width, height, depth, radius, material, segments = 3) {
  const shape = new THREE.Shape();
  const x = -width / 2, y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSegments: segments, bevelSize: radius * 0.45, bevelThickness: radius * 0.42 });
  geo.center();
  return new THREE.Mesh(geo, material);
}

function addMesh(mesh, parent = city, { shadow = true, name, hotspot } = {}) {
  mesh.castShadow = shadow;
  mesh.receiveShadow = shadow;
  if (name) mesh.name = name;
  if (hotspot) {
    mesh.userData.hotspot = hotspot;
    interactive.push(mesh);
  }
  parent.add(mesh);
  return mesh;
}

function createBase() {
  const baseMat = mat(0x173948, { roughness: 0.45, metalness: 0.08 });
  const base = roundedBox(34, 1.5, 25.4, 1.35, baseMat, 6);
  base.position.y = -1.8;
  addMesh(base, city, { name: 'Diorama base' });

  const rim = roundedBox(33.0, 0.34, 24.4, 1.1, mat(0xe8c992, { roughness: 0.55 }), 5);
  rim.position.y = -0.95;
  addMesh(rim);

  const island = roundedBox(32.2, 0.55, 23.6, 1.1, mat(palette().grass, { roughness: 1 }), 5);
  island.position.y = -0.6;
  addMesh(island);

  const inset = roundedBox(31.4, 0.18, 22.8, 0.9, mat(0x6ea16d, { roughness: 0.94 }), 4);
  inset.position.y = -0.26;
  addMesh(inset);
  return { base, island, inset };
}

function createRiver() {
  const shape = new THREE.Shape();
  shape.moveTo(-15.8, -10.2);
  shape.bezierCurveTo(-12.4, -7.1, -14.5, -3.6, -9.8, -0.8);
  shape.bezierCurveTo(-5.7, 1.6, -7.4, 4.5, -2.6, 5.3);
  shape.bezierCurveTo(3.4, 6.3, 2.2, 9.2, 7.8, 10.9);
  shape.lineTo(15.8, 10.9);
  shape.lineTo(15.8, 8.9);
  shape.bezierCurveTo(9.2, 7.7, 10.2, 4.7, 3.2, 3.7);
  shape.bezierCurveTo(-0.6, 3.1, 0.1, 0.1, -4.7, -1.8);
  shape.bezierCurveTo(-9.8, -3.8, -8.2, -6.1, -12.6, -9.8);
  shape.lineTo(-15.8, -10.2);
  const geo = new THREE.ShapeGeometry(shape, 18);
  const water = new THREE.Mesh(geo, mat(palette().water, { roughness: 0.2, metalness: 0.12, emissive: palette().waterDeep, emissiveIntensity: 0.13 }));
  water.rotation.x = -Math.PI / 2;
  water.position.y = -0.08;
  water.name = 'Li River';
  addMesh(water, city, { shadow: false, name: 'Li River' });
  animated.water.push({ mesh: water, baseY: water.position.y });

  const bankMat = mat(0xa8c37f, { roughness: 1 });
  const bankPaths = [
    { x: -10.9, z: -6.0, sx: 0.7, sz: 4.8, r: -0.3 },
    { x: -5.2, z: 3.0, sx: 0.45, sz: 2.7, r: 0.2 },
    { x: 5.3, z: 7.6, sx: 0.7, sz: 3.6, r: -0.2 }
  ];
  bankPaths.forEach((p) => {
    const bank = new THREE.Mesh(new THREE.TorusGeometry(1.65, 0.1, 4, 14, Math.PI * 0.9), bankMat);
    bank.scale.set(p.sx, 1, p.sz);
    bank.rotation.set(0, p.r, 0);
    bank.position.set(p.x, -0.02, p.z);
    addMesh(bank, city, { shadow: false });
  });

  const rippleMat = new THREE.LineBasicMaterial({ color: 0xa6e0cf, transparent: true, opacity: 0.34 });
  for (let i = 0; i < 22; i++) {
    const z = -9.6 + i * 0.92;
    const x = -12 + Math.sin(i * 1.7) * 3.4 + i * 0.68;
    const pts = [new THREE.Vector3(x - 0.45, 0, z), new THREE.Vector3(x + 0.38, 0, z + 0.04)];
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), rippleMat);
    line.position.y = 0.02;
    line.userData.phase = i * 0.43;
    city.add(line);
    animated.water.push({ mesh: line, ripple: true, baseY: line.position.y });
  }
}

function createKarstPeak({ x, z, height, width, color = null, name }) {
  const group = new THREE.Group();
  group.position.set(x, -0.1, z);
  group.name = name || 'Karst peak';
  const peakColor = color || palette().mountain;
  const material = mat(peakColor, { roughness: 0.95, flatShading: true });
  const vertexCount = 14;
  const rings = 5;
  const vertices = [];
  const indices = [];
  for (let ring = 0; ring <= rings; ring++) {
    const t = ring / rings;
    const radius = width * (1 - t) ** 0.72 * (0.84 + 0.1 * Math.sin(ring * 2.1 + x));
    const y = height * t;
    for (let i = 0; i < vertexCount; i++) {
      const a = (i / vertexCount) * Math.PI * 2;
      const noise = 0.84 + 0.16 * Math.sin(i * 2.7 + ring * 0.8 + x * 0.3);
      vertices.push(Math.cos(a) * radius * noise, y, Math.sin(a) * radius * noise);
    }
  }
  vertices.push(0, height * 1.08, 0);
  for (let ring = 0; ring < rings; ring++) {
    for (let i = 0; i < vertexCount; i++) {
      const next = (i + 1) % vertexCount;
      const a = ring * vertexCount + i;
      const b = ring * vertexCount + next;
      const c = (ring + 1) * vertexCount + next;
      const d = (ring + 1) * vertexCount + i;
      indices.push(a, b, d, b, c, d);
    }
  }
  const apex = (rings + 1) * vertexCount;
  const last = rings * vertexCount;
  for (let i = 0; i < vertexCount; i++) {
    const next = (i + 1) % vertexCount;
    indices.push(last + i, last + next, apex);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);

  const mist = new THREE.Mesh(new THREE.SphereGeometry(width * 0.55, 10, 6), flat(0xd4e8cf, { transparent: true, opacity: 0.06 }));
  mist.scale.y = 0.24;
  mist.position.y = height * 0.16;
  group.add(mist);
  city.add(group);
  return group;
}

function createMountainRange() {
  const specs = [
    { x: -14.8, z: -8.2, height: 10.8, width: 3.9, color: 0x477464, name: 'Diecai Hill' },
    { x: -11.3, z: -10.0, height: 7.6, width: 3.5, color: 0x5b8a70, name: 'Folded Brocade Hill' },
    { x: -7.6, z: -9.8, height: 9.3, width: 3.2, color: 0x3f6d61, name: 'Wave-Subduing Hill' },
    { x: 10.7, z: 9.3, height: 9.9, width: 3.4, color: 0x4d7968, name: 'Chuanshan Hill' },
    { x: 14.0, z: 6.6, height: 7.3, width: 3.8, color: 0x638c70, name: 'Fubo Hill' },
    { x: 14.6, z: 0.6, height: 11.6, width: 4.0, color: 0x3d685d, name: 'Yao Mountain' },
    { x: -14.2, z: 5.0, height: 6.8, width: 3.0, color: 0x719779, name: 'Qixing Hill' }
  ];
  specs.forEach(createKarstPeak);
}

function createRoad(x, z, width, length, rotation = 0, color = 0x9b8e70) {
  const road = new THREE.Mesh(new THREE.BoxGeometry(width, 0.08, length), mat(color, { roughness: 0.96 }));
  road.position.set(x, 0.05, z);
  road.rotation.y = rotation;
  addMesh(road, city, { shadow: false, name: 'Street' });
  const laneMat = flat(0xe2c887, { transparent: true, opacity: 0.72 });
  const lanes = Math.max(2, Math.floor(length / 2.6));
  for (let i = -lanes; i <= lanes; i++) {
    const lane = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.012, 0.48), laneMat);
    lane.position.set(x, 0.102, z + i * 1.65);
    lane.rotation.y = rotation;
    city.add(lane);
  }
  return road;
}

function createBuilding({ x, z, w = 1.3, d = 1.0, h = 1.5, color = 0xe5cba2, roof = 0x5a3a32, floors = 2, style = 'tile', label = '' }) {
  const group = new THREE.Group();
  group.position.set(x, 0.15, z);
  if (label) group.name = label;
  const body = roundedBox(w, h, d, 0.08, mat(color, { roughness: 0.88 }), 2);
  body.position.y = h / 2;
  group.add(body);
  const roofMat = mat(roof, { roughness: 0.8 });
  if (style === 'tile') {
    const roof = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.72, w * 0.82, d * 1.16, 4), roofMat);
    roof.rotation.y = Math.PI / 4;
    roof.scale.y = 0.16;
    roof.position.y = h + 0.12;
    group.add(roof);
    const ridge = new THREE.Mesh(new THREE.BoxGeometry(w * 0.82, 0.09, 0.08), mat(0x3f2b2c));
    ridge.position.y = h + 0.22;
    group.add(ridge);
  } else {
    const roof = new THREE.Mesh(new THREE.BoxGeometry(w * 1.08, 0.13, d * 1.08), roofMat);
    roof.position.y = h + 0.08;
    group.add(roof);
  }
  const windowMat = glow(palette().window, 1.55);
  for (let floor = 0; floor < floors; floor++) {
    for (let side = -1; side <= 1; side += 2) {
      const win = new THREE.Mesh(new THREE.BoxGeometry(Math.max(0.12, w * 0.19), Math.max(0.18, h * 0.18), 0.025), windowMat);
      win.position.set(side * w * 0.27, 0.42 + floor * (h / floors), d / 2 + 0.014);
      group.add(win);
      animated.windows.push({ mesh: win, phase: (x + z + floor) * 0.7 });
    }
  }
  const door = new THREE.Mesh(new THREE.BoxGeometry(w * 0.17, h * 0.28, 0.028), mat(0x563d34));
  door.position.set(0, 0.24, d / 2 + 0.018);
  group.add(door);
  addMesh(group, city, { name: label || 'Riverside home' });
  return group;
}

function createNeighborhood() {
  createRoad(-7.2, -3.1, 1.45, 12.6, Math.PI / 2);
  createRoad(6.5, 1.6, 1.3, 12.5, Math.PI / 2);
  createRoad(1.6, -6.4, 1.35, 11.0, 0.08);
  createRoad(-1.4, 7.0, 1.25, 10.2, 0.18);
  createRoad(8.4, -6.4, 1.0, 5.8, 0.3);

  const homes = [
    [-10.9, -1.7, 1.4, 1.2, 1.35, 0xe6c897, 0x5a382e, 'tile'], [-10.5, 0.1, 1.1, 1.05, 1.9, 0xd6b37b, 0x70453a, 'tile'],
    [-9.0, -1.2, 1.2, 1.1, 1.25, 0xedcfab, 0x634039, 'tile'], [-9.3, 1.0, 1.3, 1.0, 1.5, 0xd4bb98, 0x4b3a36, 'tile'],
    [-5.0, -8.3, 1.5, 1.0, 1.4, 0xd7a96f, 0x684036, 'tile'], [-3.1, -8.0, 1.2, 1.1, 2.2, 0xe1c18c, 0x724039, 'tile'],
    [0.3, -8.1, 1.2, 1.1, 1.3, 0xe1c6a0, 0x4f3834, 'tile'], [3.0, -7.7, 1.4, 1.1, 1.7, 0xe4bd8d, 0x633c32, 'tile'],
    [8.8, -3.8, 1.0, 1.3, 1.6, 0xe5c596, 0x573c34, 'tile'], [10.1, -5.4, 1.5, 1.1, 1.35, 0xd5aa77, 0x5c3935, 'tile'],
    [9.2, 4.8, 1.3, 1.0, 1.4, 0xe1c49b, 0x583a35, 'tile'], [6.8, 5.3, 1.1, 1.0, 1.9, 0xd7ba8e, 0x6d4137, 'tile'],
    [3.1, 8.4, 1.4, 1.0, 1.5, 0xe9c99e, 0x663b31, 'tile'], [0.8, 8.0, 1.1, 1.0, 1.25, 0xd7b485, 0x4d3734, 'tile']
  ];
  homes.forEach((h, i) => createBuilding({ x: h[0], z: h[1], w: h[2], d: h[3], h: h[4], color: h[5], roof: h[6], style: h[7], floors: h[4] > 1.7 ? 2 : 1, label: `Guilin lane house ${i + 1}` }));

  // Blue-painted riverside shophouses.
  createBuilding({ x: -12.1, z: -3.9, w: 1.2, d: 1.5, h: 1.55, color: 0xb9d1c2, roof: 0x4d5b59, style: 'flat', floors: 2, label: 'Riverside tea house' });
  createBuilding({ x: -12.0, z: -6.0, w: 1.25, d: 1.55, h: 1.35, color: 0xd4c49a, roof: 0x4e4b45, style: 'flat', floors: 1, label: 'Bamboo craft shop' });
}

function createPagodas() {
  const lake = new THREE.Mesh(new THREE.CircleGeometry(2.5, 32), mat(palette().waterDeep, { roughness: 0.15, metalness: 0.24 }));
  lake.rotation.x = -Math.PI / 2;
  lake.position.set(5.3, 0.04, -1.7);
  addMesh(lake, city, { shadow: false, name: 'Shanhu Lake' });

  const buildPagoda = (x, z, height, color, name, hotspot) => {
    const group = new THREE.Group();
    group.position.set(x, 0.1, z);
    group.name = name;
    const bodyMat = mat(color, { roughness: 0.46, metalness: 0.12 });
    const tiers = 5;
    for (let i = 0; i < tiers; i++) {
      const t = i / tiers;
      const tierH = height / tiers;
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.30 - t * 0.045, 0.35 - t * 0.045, tierH * 0.83, 8), bodyMat);
      body.position.y = tierH * (i + 0.5);
      group.add(body);
      const eave = new THREE.Mesh(new THREE.ConeGeometry(0.54 - t * 0.065, 0.16, 8), mat(color === 0xe8b34f ? 0xa95a31 : 0x778e98, { roughness: 0.55 }));
      eave.position.y = tierH * (i + 0.9);
      eave.scale.z = 0.86;
      group.add(eave);
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), glow(palette().window, 1.2));
      orb.position.y = tierH * (i + 0.94);
      group.add(orb);
      animated.lanterns.push({ mesh: orb, phase: i * 0.7 });
    }
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.78, 6), bodyMat);
    spire.position.y = height + 0.4;
    group.add(spire);
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), bodyMat);
    finial.position.y = height + 0.82;
    group.add(finial);
    const base = roundedBox(1.05, 0.22, 1.05, 0.08, mat(0xdbc68e));
    base.position.y = 0.05;
    group.add(base);
    const hit = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.72, height + 1.5, 8), flat(0xffffff, { transparent: true, opacity: 0 }));
    hit.position.y = (height + 1.5) / 2;
    hit.userData.hotspot = hotspot;
    group.add(hit);
    interactive.push(hit);
    city.add(group);
    return group;
  };
  buildPagoda(4.5, -1.8, 4.2, 0xe8b34f, 'Sun Pagoda · 日塔', 'pagodas');
  buildPagoda(6.05, -1.7, 3.35, 0x8fb2bd, 'Moon Pagoda · 月塔', 'pagodas');
  createBridge(4.9, -4.1, 3.1, 0.62, -0.05, 'Moonlight bridge');
}

function createBridge(x, z, length, width, rotation, name) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  group.rotation.y = rotation;
  group.name = name;
  const stone = mat(0xd7c18e, { roughness: 0.95 });
  for (let i = 0; i < 7; i++) {
    const block = roundedBox(length / 7.2, 0.28, width, 0.04, stone, 2);
    block.position.set(-length / 2 + i * (length / 6.5), 0.18 + Math.sin((i / 6) * Math.PI) * 0.18, 0);
    group.add(block);
  }
  [-1, 1].forEach((side) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(length, 0.1, 0.08), mat(0x9b7652));
    rail.position.set(0, 0.67, side * width * 0.66);
    group.add(rail);
    for (let i = 0; i < 7; i++) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.58, 6), mat(0x9b7652));
      post.position.set(-length / 2 + i * length / 6, 0.39, side * width * 0.66);
      group.add(post);
    }
  });
  addMesh(group, city, { name });
  return group;
}

function createElephantHill() {
  const group = new THREE.Group();
  group.position.set(-2.5, 0.02, 3.8);
  group.name = 'Elephant Trunk Hill · 象鼻山';
  const body = new THREE.Mesh(new THREE.SphereGeometry(2.25, 14, 8), mat(0x4f7c61, { roughness: 0.98, flatShading: true }));
  body.scale.set(1.04, 1.12, 0.75);
  body.position.y = 1.28;
  group.add(body);
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.62, 2.55, 10), mat(0x4f7c61, { roughness: 0.98, flatShading: true }));
  trunk.rotation.z = -0.65;
  trunk.position.set(1.15, 0.72, -0.03);
  group.add(trunk);
  const foot = new THREE.Mesh(new THREE.SphereGeometry(0.7, 10, 6), mat(0x4f7c61, { roughness: 0.98, flatShading: true }));
  foot.scale.set(1.05, 0.62, 0.75);
  foot.position.set(1.85, 0.28, -0.1);
  group.add(foot);
  const cave = new THREE.Mesh(new THREE.TorusGeometry(0.63, 0.16, 7, 14, Math.PI), mat(0x172e35, { roughness: 1 }));
  cave.rotation.set(Math.PI / 2, 0, Math.PI / 2);
  cave.position.set(1.93, 0.57, 0.46);
  group.add(cave);
  const treeCap = new THREE.Mesh(new THREE.SphereGeometry(0.78, 9, 6), mat(0x6da06b, { roughness: 1, flatShading: true }));
  treeCap.scale.set(1.4, 0.5, 0.9);
  treeCap.position.set(-0.6, 3.06, 0.05);
  group.add(treeCap);
  const hit = new THREE.Mesh(new THREE.SphereGeometry(2.8, 8, 6), flat(0xffffff, { transparent: true, opacity: 0 }));
  hit.position.y = 1.3;
  hit.userData.hotspot = 'elephant';
  group.add(hit);
  interactive.push(hit);
  city.add(group);
}

function createTree(x, z, scale = 1, color = null) {
  const group = new THREE.Group();
  group.position.set(x, 0.16, z);
  group.scale.setScalar(scale);
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.11, 0.72, 6), mat(0x73513c));
  trunk.position.y = 0.35;
  group.add(trunk);
  const foliageMat = mat(color || palette().grassLight, { roughness: 1, flatShading: true });
  const blobs = [[0, 0.98, 0, 0.58], [-0.35, 0.83, 0.02, 0.4], [0.32, 0.86, -0.02, 0.43]];
  blobs.forEach(([px, py, pz, s]) => {
    const leaf = new THREE.Mesh(new THREE.IcosahedronGeometry(s, 1), foliageMat);
    leaf.position.set(px, py, pz);
    group.add(leaf);
  });
  city.add(group);
  animated.trees.push({ mesh: group, phase: (x * 0.7 + z) % 6.28 });
  return group;
}

function createTrees() {
  [[-13.2, -0.8, 1.2], [-13.7, 1.4, 0.9], [-11.5, 3.0, 1.1], [-5.2, 5.4, 1.0], [-4.3, 6.4, 0.72], [-0.1, -4.3, 0.8], [2.6, -4.4, 1.1], [8.0, -2.6, 0.75], [11.6, -1.4, 1.15], [11.4, 2.9, 0.95], [4.0, 6.9, 0.85], [-4.1, 9.0, 1.0], [11.1, 7.0, 0.85]].forEach((p) => createTree(...p));
}

function createBamboo(x, z, scale = 1) {
  const group = new THREE.Group();
  group.position.set(x, 0.12, z);
  group.scale.setScalar(scale);
  const bambooMat = mat(0x6d9958, { roughness: 0.88 });
  for (let i = 0; i < 5; i++) {
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 1.5 + i * 0.14, 6), bambooMat);
    stalk.position.set((i - 2) * 0.1, 0.73 + i * 0.05, Math.sin(i) * 0.08);
    stalk.rotation.z = (i - 2) * 0.045;
    group.add(stalk);
    for (let j = 0; j < 3; j++) {
      const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.45, 4), mat(0x4d855b, { flatShading: true }));
      leaf.scale.x = 0.35;
      leaf.rotation.z = (i % 2 ? 1 : -1) * 0.72;
      leaf.rotation.y = j * 1.9;
      leaf.position.set((i - 2) * 0.1 + (j - 1) * 0.11, 1.15 + j * 0.18 + i * 0.05, Math.cos(j) * 0.08);
      group.add(leaf);
    }
  }
  city.add(group);
  animated.trees.push({ mesh: group, phase: x + z, bamboo: true });
}

function createLantern(x, y, z, scale = 1) {
  const group = new THREE.Group();
  group.position.set(x, y, z);
  group.scale.setScalar(scale);
  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.36, 5), mat(0x372c2a));
  cord.position.y = 0.23;
  group.add(cord);
  const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 6), glow(palette().lantern, 1.4));
  lantern.scale.y = 1.18;
  group.add(lantern);
  const tassel = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.02, 0.22, 5), mat(0xe9a54d));
  tassel.position.y = -0.22;
  group.add(tassel);
  city.add(group);
  animated.lanterns.push({ mesh: lantern, phase: x * 0.2 + z });
}

function createMarket() {
  const group = new THREE.Group();
  group.position.set(-9.2, 0.12, -4.8);
  group.name = 'Zhengyang Pedestrian Street';
  const roofMat = mat(0x9c4435, { roughness: 0.72 });
  for (let i = 0; i < 5; i++) {
    const stall = new THREE.Group();
    stall.position.set(i * 0.95 - 1.9, 0, Math.sin(i * 1.4) * 0.3);
    const legs = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.52, 0.45), mat([0xbd7250, 0xd09a65, 0xc47f55][i % 3]));
    legs.position.y = 0.3;
    stall.add(legs);
    const awning = new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.18, 4), roofMat);
    awning.rotation.y = Math.PI / 4;
    awning.scale.z = 0.76;
    awning.position.y = 0.72;
    stall.add(awning);
    const tray = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.08, 0.38), mat(0x5f4734));
    tray.position.y = 0.58;
    stall.add(tray);
    group.add(stall);
    createLantern(-9.2 + i * 0.95 - 1.9, 1.4, -4.8 + Math.sin(i * 1.4) * 0.3, 0.75);
  }
  const sign = roundedBox(3.6, 0.42, 0.12, 0.04, mat(0x3d2927));
  sign.position.set(0, 1.45, 0.05);
  group.add(sign);
  const signLetters = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.06, 0.01), glow(0xe4b85b, 0.9));
  signLetters.position.set(0, 1.46, 0.13);
  group.add(signLetters);
  const hit = new THREE.Mesh(new THREE.BoxGeometry(4.8, 1.9, 1.2), flat(0xffffff, { transparent: true, opacity: 0 }));
  hit.position.y = 0.8;
  hit.userData.hotspot = 'market';
  group.add(hit);
  interactive.push(hit);
  city.add(group);
}

function createBoat(x, z, rotation = 0, color = 0xe4b46a) {
  const group = new THREE.Group();
  group.position.set(x, 0.19, z);
  group.rotation.y = rotation;
  const hull = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 1.2, 4, 8), mat(color, { roughness: 0.64 }));
  hull.rotation.z = Math.PI / 2;
  hull.scale.y = 0.75;
  group.add(hull);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.03, 0.9, 5), mat(0x68442f));
  pole.position.y = 0.42;
  group.add(pole);
  const canopy = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.24, 4), mat(0xe9d18b, { side: THREE.DoubleSide }));
  canopy.rotation.y = Math.PI / 4;
  canopy.scale.z = 1.2;
  canopy.position.y = 0.67;
  group.add(canopy);
  city.add(group);
  animated.vehicles.push({ mesh: group, type: 'boat', base: new THREE.Vector3(x, 0.19, z), phase: x * 0.3, speed: 0.22 });
}

function createVehicle(x, z, rotation, color, route = 0) {
  const group = new THREE.Group();
  group.position.set(x, 0.18, z);
  group.rotation.y = rotation;
  const body = roundedBox(0.48, 0.22, 0.82, 0.08, mat(color, { roughness: 0.58, metalness: 0.05 }), 2);
  body.position.y = 0.22;
  group.add(body);
  const cabin = roundedBox(0.34, 0.18, 0.38, 0.05, mat(0x354b55, { roughness: 0.35, metalness: 0.1 }), 2);
  cabin.position.set(0, 0.42, -0.02);
  group.add(cabin);
  const wheelMat = mat(0x242b2d);
  [-1, 1].forEach((side) => {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.08, 8), wheelMat);
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(side * 0.22, 0.11, 0.26);
    group.add(wheel);
    const wheel2 = wheel.clone();
    wheel2.position.z = -0.26;
    group.add(wheel2);
  });
  const headlight = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 6), glow(0xffe9a0, 1.5));
  headlight.position.set(0, 0.27, 0.43);
  group.add(headlight);
  city.add(group);
  animated.vehicles.push({ mesh: group, type: 'car', route, base: new THREE.Vector3(x, 0.18, z), phase: Math.random() * 10, speed: 0.42 + Math.random() * 0.2 });
}

function createPeople() {
  const colors = [0xdf6e4e, 0x527f9d, 0xe5bd68, 0x7f5b83, 0x3f7b67];
  const spots = [[-7.2, -7.5], [-7.2, -4.8], [6.5, -3.2], [6.5, 3.2], [-2.6, 5.5], [3.8, 8.0], [-10.2, -4.1], [1.5, -6.6], [8.0, 5.7]];
  spots.forEach(([x, z], i) => {
    const group = new THREE.Group();
    group.position.set(x, 0.18, z);
    group.userData.start = group.position.clone();
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.27, 3, 6), mat(colors[i % colors.length], { roughness: 0.85 }));
    body.position.y = 0.28;
    group.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), mat(0xd79c78, { roughness: 0.92 }));
    head.position.y = 0.54;
    group.add(head);
    const legMat = mat(0x354b57, { roughness: 0.88 });
    const legs = [];
    [-1, 1].forEach((side) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.027, 0.03, 0.22, 5), legMat);
      leg.position.set(side * 0.05, 0.08, 0);
      group.add(leg);
      legs.push(leg);
    });
    city.add(group);
    animated.people.push({ mesh: group, legs, phase: i * 1.6, speed: 0.5 + (i % 3) * 0.1, path: i % 3 });
  });
}

function createClouds() {
  const cloudMat = flat(0xf8e4d0, { transparent: true, opacity: 0.16, depthWrite: false });
  for (let i = 0; i < 6; i++) {
    const group = new THREE.Group();
    group.position.set(-15 + i * 6.2, 9 + (i % 2) * 2.4, -5 + (i % 3) * 5);
    for (let j = 0; j < 5; j++) {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(0.7 + (j % 2) * 0.35, 8, 6), cloudMat);
      puff.position.set(j * 0.72, Math.sin(j) * 0.22, Math.cos(j * 1.4) * 0.3);
      puff.scale.y = 0.34;
      group.add(puff);
    }
    city.add(group);
    animated.clouds.push({ mesh: group, speed: 0.05 + i * 0.008 });
  }
}

function createStreetDetails() {
  const planterMat = mat(0xb57851, { roughness: 0.85 });
  [[-7.9, -2.35], [-6.6, -2.35], [5.7, 2.35], [7.0, 2.35]].forEach(([x, z]) => {
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.17, 0.22, 8), planterMat);
    pot.position.set(x, 0.22, z);
    city.add(pot);
    createTree(x, z, 0.42, 0x7fa965);
  });
  const roadMarker = mat(0xe4d09a, { roughness: 0.65 });
  [[-7.2, -9.8], [-7.2, 3.1], [6.5, -4.4], [6.5, 6.6]].forEach(([x, z]) => {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.72, 5), mat(0x4e5a55));
    pole.position.set(x, 0.48, z);
    city.add(pole);
    const sign = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.03), roadMarker);
    sign.position.set(x, 0.8, z);
    city.add(sign);
  });
}

function populate() {
  createBase();
  createMountainRange();
  createRiver();
  createNeighborhood();
  createPagodas();
  createElephantHill();
  createTrees();
  createBamboo(-12.8, -2.0, 0.75);
  createBamboo(-12.9, 2.2, 0.62);
  createBamboo(8.8, 7.5, 0.75);
  createMarket();
  createBoat(-11.4, -7.2, -0.2, 0xdca35c);
  createBoat(-4.8, 1.9, 1.2, 0xe8bd6b);
  createBoat(6.7, 8.6, 2.2, 0xc68a4e);
  createVehicle(-7.2, -8.5, 0, 0xb24f39, 0);
  createVehicle(6.5, -5.5, Math.PI, 0x4d8094, 1);
  createVehicle(8.2, 1.6, Math.PI / 2, 0xd49b45, 2);
  createPeople();
  createClouds();
  createStreetDetails();
}

populate();

const hotspotData = {
  pagodas: {
    kicker: 'LANDMARK 01 · SHANHU LAKE',
    title: 'Sun & Moon Pagodas',
    text: 'Two lakeside towers hold the last warm light over Shanhu Lake — one bronze, one silver, both reflected in the water.',
    coord: '25.27° N · 110.29° E'
  },
  elephant: {
    kicker: 'LANDMARK 02 · THE CITY’S PROFILE',
    title: 'Elephant Trunk Hill',
    text: 'A karst hill that leans into the river like an elephant drinking. Locals call the cave beneath its trunk Water Moon Cave.',
    coord: '25.24° N · 110.25° E'
  },
  market: {
    kicker: 'LANDMARK 03 · EVENING RITUAL',
    title: 'Zhengyang Pedestrian Street',
    text: 'Steam, sweet osmanthus, bamboo crafts, and a loose string of red lanterns — the little street that stays awake after sunset.',
    coord: '25.28° N · 110.30° E'
  }
};

function showHotspot(key) {
  const data = hotspotData[key];
  if (!data) return;
  hotspotKicker.textContent = data.kicker;
  hotspotTitle.textContent = data.title;
  hotspotText.textContent = data.text;
  hotspotCoord.textContent = data.coord;
  hotspotCard.classList.add('visible');
  document.querySelectorAll('.map-pin').forEach((pin) => pin.classList.toggle('selected', pin.dataset.hotspot === key));
}

function closeHotspot() {
  hotspotCard.classList.remove('visible');
  document.querySelectorAll('.map-pin').forEach((pin) => pin.classList.remove('selected'));
}

document.querySelectorAll('.map-pin').forEach((pin) => pin.addEventListener('click', () => showHotspot(pin.dataset.hotspot)));
document.querySelector('#closeHotspot').addEventListener('click', closeHotspot);

function setMood(next) {
  mood = next;
  const p = palette();
  scene.background = new THREE.Color(p.sky);
  scene.fog.color.set(p.fog);
  hemiLight.color.set(p.hemiSky);
  hemiLight.groundColor.set(p.hemiGround);
  hemiLight.intensity = p.ambient;
  sunLight.color.set(p.sun);
  sunLight.intensity = p.sunIntensity;
  fillLight.intensity = next === 'night' ? 0.32 : 0.6;
  experience.dataset.mood = next;
  weatherLabel.textContent = next === 'night' ? 'LI RIVER · 22°C · CLEAR' : 'LI RIVER · 27°C';
  document.querySelector('#dayButton').classList.toggle('active', next === 'dusk');
  document.querySelector('#nightButton').classList.toggle('active', next === 'night');
}
setMood('dusk');

document.querySelector('#dayButton').addEventListener('click', () => setMood('dusk'));
document.querySelector('#nightButton').addEventListener('click', () => setMood('night'));
const tourButton = document.querySelector('#tourButton');
tourButton.addEventListener('click', () => {
  controls.autoRotate = !controls.autoRotate;
  tourButton.classList.toggle('active', controls.autoRotate);
  if (controls.autoRotate) closeHotspot();
});

canvas.addEventListener('pointermove', (event) => {
  const rect = canvas.getBoundingClientRect();
  pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(interactive, true);
  canvas.style.cursor = hits.length ? 'pointer' : 'grab';
});

canvas.addEventListener('click', () => {
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(interactive, true);
  if (hits.length && hits[0].object.userData.hotspot) showHotspot(hits[0].object.userData.hotspot);
});

function updateAnimations(elapsed) {
  animated.water.forEach((item, i) => {
    if (item.ripple) {
      item.mesh.scale.x = 0.84 + Math.sin(elapsed * 1.7 + i) * 0.12;
      item.mesh.material.opacity = 0.2 + (Math.sin(elapsed * 1.4 + i * 0.55) + 1) * 0.13;
    } else {
      item.mesh.position.y = item.baseY + Math.sin(elapsed * 0.8) * 0.012;
    }
  });
  animated.trees.forEach((item) => {
    const sway = Math.sin(elapsed * 1.1 + item.phase) * (item.bamboo ? 0.045 : 0.022);
    item.mesh.rotation.z = sway;
    item.mesh.rotation.x = Math.cos(elapsed * 0.7 + item.phase) * 0.012;
  });
  animated.windows.forEach((item) => { item.mesh.material.emissiveIntensity = 0.9 + (Math.sin(elapsed * 1.2 + item.phase) + 1) * 0.45; });
  animated.lanterns.forEach((item) => { item.mesh.material.emissiveIntensity = 1.0 + (Math.sin(elapsed * 2.1 + item.phase) + 1) * 0.55; });
  animated.people.forEach((item) => {
    const t = elapsed * item.speed + item.phase;
    const travel = Math.sin(t * 0.45) * 0.82;
    if (item.path === 0) item.mesh.position.set(item.mesh.userData.start.x + travel, item.mesh.userData.start.y + Math.abs(Math.sin(t * 2)) * 0.025, item.mesh.userData.start.z);
    if (item.path === 1) item.mesh.position.set(item.mesh.userData.start.x, item.mesh.userData.start.y + Math.abs(Math.sin(t * 2)) * 0.025, item.mesh.userData.start.z + travel);
    if (item.path === 2) item.mesh.position.set(item.mesh.userData.start.x + travel * 0.7, item.mesh.userData.start.y + Math.abs(Math.sin(t * 2)) * 0.02, item.mesh.userData.start.z + travel * 0.35);
    item.legs.forEach((leg, index) => { leg.rotation.x = Math.sin(t * 2.2 + index * Math.PI) * 0.42; });
    item.mesh.children[1].rotation.y = Math.sin(t * 0.8) * 0.2;
  });
  animated.vehicles.forEach((item) => {
    const t = elapsed * item.speed + item.phase;
    if (item.type === 'boat') {
      item.mesh.position.x = item.base.x + Math.sin(t * 0.34) * 1.2;
      item.mesh.position.z = item.base.z + Math.cos(t * 0.34) * 0.65;
      item.mesh.position.y = item.base.y + Math.sin(t * 1.9) * 0.035;
      item.mesh.rotation.y += Math.sin(t * 0.34) * 0.001;
    } else if (item.route === 0) {
      item.mesh.position.z = -8.5 + ((t * 1.5) % 10.5);
    } else if (item.route === 1) {
      item.mesh.position.z = -5.5 + ((t * 1.2) % 11.5);
    } else {
      item.mesh.position.x = 8.2 + Math.sin(t * 0.35) * 2.0;
      item.mesh.position.z = 1.6 + Math.cos(t * 0.35) * 2.4;
      item.mesh.rotation.y = Math.atan2(-Math.sin(t * 0.35), Math.cos(t * 0.35)) + Math.PI / 2;
    }
  });
  animated.clouds.forEach((item) => { item.mesh.position.x += item.speed * 0.012; if (item.mesh.position.x > 22) item.mesh.position.x = -22; });
}

function resize() {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const aspect = width / height;
  const frustum = 21;
  camera.left = -frustum * aspect;
  camera.right = frustum * aspect;
  camera.top = frustum;
  camera.bottom = -frustum;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height, false);
}
window.addEventListener('resize', resize);
resize();

let last = 0;
function render(now = 0) {
  const elapsed = now * 0.001;
  const delta = Math.min(0.04, elapsed - last || 0.016);
  last = elapsed;
  updateAnimations(elapsed);
  controls.update(delta);
  renderer.render(scene, camera);
  requestAnimationFrame(render);
}
requestAnimationFrame(render);

// A small live clock keeps the travel-note UI feeling inhabited.
setInterval(() => {
  const baseMinutes = mood === 'night' ? 21 * 60 + 18 : 18 * 60 + 42;
  const minutes = baseMinutes + Math.floor((clock.getElapsedTime() * 0.32) % 60);
  timeLabel.textContent = `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
}, 1000);
