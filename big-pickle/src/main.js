import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

/**
 * 南北阁 - The Miniature Chinese World
 * A procedural, interactive 3D diorama built entirely with code.
 */

const canvas = document.getElementById('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.setClearColor(0xdde8f0, 1);

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0xe9dcc8, 0.012);

const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 200);
camera.position.set(18, 14, 18);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 1.5, 0);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.maxPolarAngle = Math.PI / 2.05;
controls.minDistance = 8;
controls.maxDistance = 42;
controls.autoRotate = false;
controls.autoRotateSpeed = 0.35;
controls.enablePan = true;
controls.panSpeed = 0.7;

// ---------- Utilities ----------
const rand = (a = 0, b = 1) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;

function makeMat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.8,
    metalness: opts.metalness ?? 0.05,
    flatShading: opts.flat ?? false,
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

// ---------- Palette ----------
const C = {
  plaster: 0xf3ede2,
  plasterWarm: 0xefe3cf,
  wood: 0x7a4a2f,
  woodDark: 0x5a3522,
  woodRed: 0x8b3f2f,
  roofDark: 0x3b3a3f,
  roofBlue: 0x556a7a,
  roofGold: 0xcaa86a,
  stone: 0x9a968f,
  stoneLight: 0xcfcac0,
  jade: 0x7fb6a3,
  jadeDark: 0x4f8a7a,
  water: 0x7fc6c9,
  grass: 0x8fb978,
  grassDark: 0x6e9a5a,
  sand: 0xdccfb2,
  pink: 0xe9b7b0,
  lantern: 0xf4c76a,
  skin: 0xf2d6b8,
};

// ---------- Groups ----------
const world = new THREE.Group();
scene.add(world);

const groundGroup = new THREE.Group();
const waterGroup = new THREE.Group();
const decorGroup = new THREE.Group();
const treeGroup = new THREE.Group();
const pavilionGroup = new THREE.Group();
const bridgeGroup = new THREE.Group();
const lanternGroup = new THREE.Group();
const boatGroup = new THREE.Group();
const peopleGroup = new THREE.Group();
const fxGroup = new THREE.Group();
world.add(groundGroup, waterGroup, decorGroup, treeGroup, pavilionGroup, bridgeGroup, lanternGroup, boatGroup, peopleGroup, fxGroup);

// ---------- Lights ----------
const ambient = new THREE.AmbientLight(0xfff2dd, 0.55);
scene.add(ambient);

const hemi = new THREE.HemisphereLight(0xfff0d8, 0x7a8a6a, 0.65);
hemi.position.set(0, 20, 0);
scene.add(hemi);

const sun = new THREE.DirectionalLight(0xffd9a3, 1.35);
sun.position.set(18, 24, 12);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
const d = 26;
sun.shadow.camera.left = -d;
sun.shadow.camera.right = d;
sun.shadow.camera.top = d;
sun.shadow.camera.bottom = -d;
sun.shadow.camera.near = 1;
sun.shadow.camera.far = 70;
sun.shadow.bias = -0.0005;
scene.add(sun);
scene.add(sun.target);

const rim = new THREE.DirectionalLight(0xbad7ff, 0.35);
rim.position.set(-15, 10, -18);
scene.add(rim);

// A gentle warm fill for lantern glow ambience
const lanternAmbient = new THREE.PointLight(0xffb86a, 0.0, 30, 2);
lanternAmbient.position.set(0, 4, 0);
scene.add(lanternAmbient);

// ---------- Ground / Island Base ----------
function buildGround() {
  // Main island slab - a soft rounded shape made from a cylinder
  const baseGeo = new THREE.CylinderGeometry(13.5, 14.5, 1.4, 48, 1, false);
  const baseMat = makeMat(0x8a7a62, { roughness: 0.95 });
  const base = new THREE.Mesh(baseGeo, baseMat);
  base.position.y = -0.7;
  base.receiveShadow = true;
  base.castShadow = true;
  groundGroup.add(base);

  // Top grass surface
  const topGeo = new THREE.CylinderGeometry(13.2, 13.6, 0.35, 48);
  const topMat = makeMat(C.grass, { roughness: 1 });
  const top = new THREE.Mesh(topGeo, topMat);
  top.position.y = 0.05;
  top.receiveShadow = true;
  groundGroup.add(top);

  // Mossy patches
  for (let i = 0; i < 18; i++) {
    const r = rand(0.8, 2.6);
    const patch = new THREE.Mesh(
      new THREE.CylinderGeometry(r, r * 1.1, 0.08, 20),
      makeMat(pick([0x9cc286, 0x7fae6a, 0xa8c98f, 0x88b57a]), { roughness: 1 })
    );
    const a = rand(0, Math.PI * 2);
    const dist = rand(1.5, 10.5);
    patch.position.set(Math.cos(a) * dist, 0.22, Math.sin(a) * dist);
    patch.receiveShadow = true;
    groundGroup.add(patch);
  }

  // Sandy path areas
  for (let i = 0; i < 6; i++) {
    const r = rand(0.9, 1.8);
    const patch = new THREE.Mesh(
      new THREE.CylinderGeometry(r, r * 1.05, 0.06, 18),
      makeMat(C.sand, { roughness: 1 })
    );
    const a = rand(0, Math.PI * 2);
    const dist = rand(2, 8);
    patch.position.set(Math.cos(a) * dist, 0.24, Math.sin(a) * dist);
    patch.receiveShadow = true;
    groundGroup.add(patch);
  }

  // Stone edge ring
  for (let i = 0; i < 70; i++) {
    const a = (i / 70) * Math.PI * 2 + rand(-0.02, 0.02);
    const rad = 13.35 + rand(-0.15, 0.15);
    const stone = new THREE.Mesh(
      new THREE.DodecahedronGeometry(rand(0.18, 0.35), 0),
      makeMat(pick([0xb8b2a8, 0xa8a39a, 0xc9c3b8]), { roughness: 0.95, flat: true })
    );
    stone.position.set(Math.cos(a) * rad, rand(-0.1, 0.05), Math.sin(a) * rad);
    stone.rotation.set(rand(0, Math.PI), rand(0, Math.PI), rand(0, Math.PI));
    stone.scale.y = rand(0.6, 1.2);
    stone.receiveShadow = true;
    stone.castShadow = true;
    groundGroup.add(stone);
  }

  // Outer water bed (large disk)
  const seaGeo = new THREE.CylinderGeometry(40, 40, 1.2, 64);
  const seaMat = new THREE.MeshStandardMaterial({
    color: 0x8ecfd2,
    roughness: 0.35,
    metalness: 0.05,
    transparent: true,
    opacity: 0.92,
  });
  const sea = new THREE.Mesh(seaGeo, seaMat);
  sea.position.y = -1.2;
  sea.receiveShadow = true;
  groundGroup.add(sea);

  // Decorative outer ring (table surface feel)
  const tableGeo = new THREE.CylinderGeometry(44, 44, 1, 64);
  const tableMat = makeMat(0xe6ddd0, { roughness: 0.9 });
  const table = new THREE.Mesh(tableGeo, tableMat);
  table.position.y = -1.85;
  table.receiveShadow = true;
  groundGroup.add(table);
}

// ---------- Water (ponds + canal) ----------
const waterMats = [];
function makeWaterMaterial({ color = 0x7fd3d6, opacity = 0.82 } = {}) {
  const mat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.18,
    metalness: 0.1,
    transparent: true,
    opacity,
  });
  mat.userData.baseColor = new THREE.Color(color);
  waterMats.push(mat);
  return mat;
}

function buildWater() {
  // Main pond (irregular-ish by using a circle with vertex wobble)
  const pondGeo = new THREE.CircleGeometry(4.6, 64);
  const pos = pondGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i); // circle is in XY before rotation
    const a = Math.atan2(y, x);
    const r = Math.sqrt(x * x + y * y);
    if (r > 0.5) {
      const wobble = 1 + Math.sin(a * 3) * 0.06 + Math.sin(a * 5 + 1.2) * 0.04 + Math.sin(a * 2 + 0.4) * 0.05;
      pos.setXY(i, x * wobble, y * wobble);
    }
  }
  pondGeo.computeVertexNormals();
  const pond = new THREE.Mesh(pondGeo, makeWaterMaterial({ color: 0x7fd6d8, opacity: 0.84 }));
  pond.rotation.x = -Math.PI / 2;
  pond.position.set(-3.2, 0.28, 1.2);
  pond.receiveShadow = true;
  waterGroup.add(pond);

  // A smaller side pond
  const pond2Geo = new THREE.CircleGeometry(2.4, 48);
  const pos2 = pond2Geo.attributes.position;
  for (let i = 0; i < pos2.count; i++) {
    const x = pos2.getX(i);
    const y = pos2.getY(i);
    const a = Math.atan2(y, x);
    const r = Math.sqrt(x * x + y * y);
    if (r > 0.4) {
      const wobble = 1 + Math.sin(a * 4 + 0.5) * 0.07 + Math.cos(a * 2) * 0.05;
      pos2.setXY(i, x * wobble, y * wobble);
    }
  }
  pond2Geo.computeVertexNormals();
  const pond2 = new THREE.Mesh(pond2Geo, makeWaterMaterial({ color: 0x86d9d5, opacity: 0.82 }));
  pond2.rotation.x = -Math.PI / 2;
  pond2.position.set(6.2, 0.28, -3.8);
  pond2.receiveShadow = true;
  waterGroup.add(pond2);

  // Canal ring around the island core (a torus-ish ribbon)
  const canalGeo = new THREE.RingGeometry(8.2, 9.8, 80, 1);
  const canal = new THREE.Mesh(canalGeo, makeWaterMaterial({ color: 0x7cccd2, opacity: 0.8 }));
  canal.rotation.x = -Math.PI / 2;
  canal.position.set(0, 0.26, 0);
  canal.receiveShadow = true;
  waterGroup.add(canal);

  // Canal bed (darker)
  const bedGeo = new THREE.RingGeometry(8.1, 9.9, 80, 1);
  const bed = new THREE.Mesh(bedGeo, makeMat(0x6aa7a8, { roughness: 0.9 }));
  bed.rotation.x = -Math.PI / 2;
  bed.position.set(0, 0.12, 0);
  bed.receiveShadow = true;
  groundGroup.add(bed);

  // Pond beds
  const pondBed = new THREE.Mesh(new THREE.CircleGeometry(4.7, 48), makeMat(0x6faeac, { roughness: 0.95 }));
  pondBed.rotation.x = -Math.PI / 2;
  pondBed.position.set(-3.2, 0.12, 1.2);
  groundGroup.add(pondBed);

  const pondBed2 = new THREE.Mesh(new THREE.CircleGeometry(2.5, 40), makeMat(0x6faeac, { roughness: 0.95 }));
  pondBed2.rotation.x = -Math.PI / 2;
  pondBed2.position.set(6.2, 0.12, -3.8);
  groundGroup.add(pondBed2);

  // Tiny stream connecting pond to canal
  const stream = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 4.2), makeWaterMaterial({ color: 0x86d7d8, opacity: 0.78 }));
  stream.rotation.x = -Math.PI / 2;
  stream.rotation.z = 0.55;
  stream.position.set(1.6, 0.27, 5.2);
  stream.receiveShadow = true;
  waterGroup.add(stream);

  const streamBed = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 4.4), makeMat(0x6aa7a8, { roughness: 0.95 }));
  streamBed.rotation.x = -Math.PI / 2;
  streamBed.rotation.z = 0.55;
  streamBed.position.set(1.6, 0.12, 5.2);
  groundGroup.add(streamBed);
}

// ---------- Stones / rock garden ----------
function makeRock(scale = 1, color = 0x9d9890) {
  const geo = new THREE.DodecahedronGeometry(0.6 * scale, 0);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    pos.setY(i, pos.getY(i) * rand(0.7, 1.4));
    pos.setX(i, pos.getX(i) * rand(0.85, 1.15));
    pos.setZ(i, pos.getZ(i) * rand(0.85, 1.15));
  }
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, makeMat(color, { roughness: 0.96, flat: true }));
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function buildRocks() {
  // Rock garden near right side
  const garden = new THREE.Group();
  garden.position.set(6.2, 0.22, 3.8);
  decorGroup.add(garden);

  const rocks = [
    [0, 0.35, 0, 1.2, 0x9a958f],
    [0.9, 0.2, 0.5, 0.7, 0xb1aba2],
    [-0.8, 0.18, 0.6, 0.6, 0x8f8a84],
    [0.4, 0.15, -0.9, 0.55, 0xa7a29a],
    [-0.3, 0.12, -0.8, 0.45, 0xbab4ab],
  ];
  rocks.forEach(([x, y, z, s, c]) => {
    const rock = makeRock(s, c);
    rock.position.set(x, y * s, z);
    rock.rotation.set(rand(0, 1), rand(0, Math.PI * 2), rand(0, 1));
    garden.add(rock);
  });

  // Raked sand base for rock garden
  const sand = new THREE.Mesh(
    new THREE.CircleGeometry(2.1, 32),
    makeMat(0xe2d6bf, { roughness: 1 })
  );
  sand.rotation.x = -Math.PI / 2;
  sand.position.y = 0.02;
  sand.receiveShadow = true;
  garden.add(sand);

  // small rake lines (thin ridges)
  for (let i = 0; i < 9; i++) {
    const ridge = new THREE.Mesh(
      new THREE.TorusGeometry(0.6 + i * 0.14, 0.015, 8, 40, Math.PI * 1.2),
      makeMat(0xd6c9af, { roughness: 1 })
    );
    ridge.rotation.x = Math.PI / 2;
    ridge.rotation.z = 0.6;
    ridge.position.set(0.3, 0.04, -0.1);
    garden.add(ridge);
  }

  // Scattered stones around the world
  const scatter = [
    [-7.5, 0.2, -2.5, 0.7], [-6.8, 0.18, 4.8, 0.6], [2.5, 0.2, -7.5, 0.8],
    [8.5, 0.18, 1.5, 0.5], [-2, 0.18, -8.2, 0.55], [0.5, 0.18, 7.8, 0.6],
    [-9.5, 0.16, 0.5, 0.5], [9.2, 0.16, -1.2, 0.45]
  ];
  scatter.forEach(([x, y, z, s]) => {
    const rock = makeRock(s, pick([0xa8a39c, 0xbab4aa, 0x96918a]));
    rock.position.set(x, y, z);
    rock.rotation.y = rand(0, Math.PI * 2);
    decorGroup.add(rock);
  });

  // Pebble clusters near ponds
  function pebbleCluster(cx, cz, count, spread) {
    for (let i = 0; i < count; i++) {
      const a = rand(0, Math.PI * 2);
      const r = rand(0, spread);
      const pebble = new THREE.Mesh(
        new THREE.SphereGeometry(rand(0.05, 0.12), 6, 5),
        makeMat(pick([0xcfc9bf, 0xbab5aa, 0xded8ce, 0xa9a49d]), { roughness: 0.95 })
      );
      pebble.position.set(cx + Math.cos(a) * r, 0.24, cz + Math.sin(a) * r);
      pebble.scale.y = 0.6;
      pebble.receiveShadow = true;
      decorGroup.add(pebble);
    }
  }
  pebbleCluster(-6.8, -1.5, 24, 1.2);
  pebbleCluster(-0.5, 4.8, 18, 0.9);
  pebbleCluster(4.2, -2.0, 16, 0.8);
  pebbleCluster(7.2, -5.8, 14, 0.7);
}

// ---------- Paths ----------
function buildPaths() {
  // Stone path from main pavilion to bridge area
  const pathPoints = [
    [0.5, 3.2], [0.2, 4.2], [-0.2, 5.2], [-0.8, 6.2], [-1.2, 7.1],
    [-1.8, 6.0], [-2.2, 5.0], [-1.5, 4.0], [-0.5, 3.0], [0.8, 2.2],
    [2.0, 1.5], [3.2, 1.0], [4.2, 0.4], [5.0, -0.4], [5.6, -1.4],
    [3.8, -1.8], [2.5, -2.2], [1.2, -2.0], [0.0, -1.5]
  ];
  pathPoints.forEach(([x, z], i) => {
    const stone = new THREE.Mesh(
      new THREE.CylinderGeometry(rand(0.32, 0.5), rand(0.38, 0.55), 0.07, rand(5, 8)),
      makeMat(pick([0xd8d2c6, 0xcfc8bc, 0xe2dbcf, 0xc8c1b4]), { roughness: 0.95, flat: true })
    );
    stone.position.set(x + rand(-0.1, 0.1), 0.25, z + rand(-0.1, 0.1));
    stone.rotation.y = rand(0, Math.PI);
    stone.scale.y = rand(0.8, 1.2);
    stone.receiveShadow = true;
    stone.castShadow = true;
    decorGroup.add(stone);
  });

  // Small plaza near pavilion
  const plaza = new THREE.Mesh(
    new THREE.CylinderGeometry(2.2, 2.3, 0.08, 24),
    makeMat(0xdacebc, { roughness: 0.95 })
  );
  plaza.position.set(0.2, 0.24, 0.8);
  plaza.receiveShadow = true;
  decorGroup.add(plaza);
}

// ---------- Trees / bamboo / plants ----------
function buildPineTree(x, z, scale = 1) {
  const g = new THREE.Group();
  g.position.set(x, 0.2, z);

  const trunkH = 1.6 * scale;
  const trunk = cyl(0.12 * scale, 0.22 * scale, trunkH, 8, makeMat(C.woodDark, { roughness: 1 }));
  trunk.position.y = trunkH / 2;
  g.add(trunk);

  // layered canopy (cloud-like stacked spheres/cones)
  const greens = [0x6f9b5c, 0x7eab68, 0x5f8f52, 0x88b06f];
  const levels = [
    [0, trunkH + 0.2, 0, 1.0],
    [0.45 * scale, trunkH + 0.1, 0.1, 0.75],
    [-0.5 * scale, trunkH + 0.0, -0.2, 0.7],
    [0.1, trunkH + 0.7, -0.3, 0.75],
    [-0.2, trunkH + 1.1, 0.2, 0.55],
    [0.5, trunkH + 0.55, 0.4, 0.55],
  ];
  levels.forEach(([lx, ly, lz, s]) => {
    const puff = new THREE.Mesh(
      new THREE.SphereGeometry(0.85 * s * scale, 7, 6),
      makeMat(pick(greens), { roughness: 1, flat: true })
    );
    puff.position.set(lx, ly, lz);
    puff.scale.y = 0.7;
    puff.castShadow = true;
    puff.receiveShadow = true;
    g.add(puff);
  });

  // a small exposed branch
  const branch = cyl(0.04 * scale, 0.06 * scale, 0.9 * scale, 6, makeMat(C.woodDark));
  branch.position.set(0.45 * scale, trunkH * 0.72, 0);
  branch.rotation.z = -Math.PI / 3;
  g.add(branch);

  treeGroup.add(g);
  return g;
}

function buildBonsai(x, z, scale = 1) {
  const g = new THREE.Group();
  g.position.set(x, 0.24, z);

  // pot
  const pot = cyl(0.32 * scale, 0.22 * scale, 0.26 * scale, 10, makeMat(0x6a6a6f, { roughness: 0.7 }));
  pot.position.y = 0.13 * scale;
  g.add(pot);
  const rim = cyl(0.36 * scale, 0.34 * scale, 0.06 * scale, 10, makeMat(0x5e5e63, { roughness: 0.7 }));
  rim.position.y = 0.26 * scale;
  g.add(rim);
  const soil = new THREE.Mesh(
    new THREE.CylinderGeometry(0.3 * scale, 0.3 * scale, 0.05 * scale, 10),
    makeMat(0x6a4a32, { roughness: 1 })
  );
  soil.position.y = 0.27 * scale;
  g.add(soil);

  // trunk
  const trunk = cyl(0.05 * scale, 0.08 * scale, 0.7 * scale, 7, makeMat(0x6a3f28, { roughness: 1 }));
  trunk.position.set(0, 0.55 * scale, 0);
  trunk.rotation.z = 0.25;
  g.add(trunk);
  const trunk2 = cyl(0.035 * scale, 0.05 * scale, 0.45 * scale, 7, makeMat(0x6a3f28, { roughness: 1 }));
  trunk2.position.set(0.12 * scale, 0.9 * scale, 0);
  trunk2.rotation.z = -0.5;
  g.add(trunk2);

  // canopy puffs
  const puffs = [
    [0.25, 1.05, 0, 0.32], [-0.05, 1.0, 0.1, 0.28], [0.45, 0.9, -0.05, 0.22], [0.1, 1.2, -0.05, 0.2]
  ];
  puffs.forEach(([px, py, pz, ps]) => {
    const puff = new THREE.Mesh(
      new THREE.SphereGeometry(ps * scale, 7, 6),
      makeMat(pick([0x6f9e5a, 0x83b26a, 0x5f8e50]), { roughness: 1, flat: true })
    );
    puff.position.set(px * scale, py * scale, pz * scale);
    puff.scale.y = 0.75;
    puff.castShadow = true;
    g.add(puff);
  });

  treeGroup.add(g);
  return g;
}

function buildBamboo(x, z, count = 6, scale = 1) {
  const g = new THREE.Group();
  g.position.set(x, 0.22, z);
  for (let i = 0; i < count; i++) {
    const h = rand(1.8, 3.2) * scale;
    const r = rand(0.04, 0.07) * scale;
    const stalk = cyl(r, r * 1.1, h, 7, makeMat(pick([0x8fb36a, 0x7ea45f, 0x96b86f]), { roughness: 0.9 }));
    stalk.position.set(rand(-0.35, 0.35) * scale, h / 2, rand(-0.35, 0.35) * scale);
    stalk.rotation.z = rand(-0.08, 0.08);
    stalk.rotation.x = rand(-0.08, 0.08);
    g.add(stalk);

    // joints
    for (let j = 1; j < 4; j++) {
      const joint = new THREE.Mesh(
        new THREE.TorusGeometry(r * 1.15, r * 0.18, 6, 10),
        makeMat(0x6f8f55, { roughness: 0.9 })
      );
      joint.rotation.x = Math.PI / 2;
      joint.position.set(stalk.position.x, (h * j) / 4, stalk.position.z);
      joint.rotation.z = stalk.rotation.z;
      g.add(joint);
    }

    // leaves
    for (let l = 0; l < 3; l++) {
      const leaf = new THREE.Mesh(
        new THREE.ConeGeometry(0.08 * scale, 0.7 * scale, 4),
        makeMat(pick([0x8fbe72, 0x7ea95f]), { roughness: 1, flat: true })
      );
      leaf.position.set(
        stalk.position.x + rand(-0.1, 0.1),
        h * rand(0.6, 0.95),
        stalk.position.z + rand(-0.1, 0.1)
      );
      leaf.rotation.z = rand(-1.2, 1.2);
      leaf.rotation.x = rand(-0.5, 0.5);
      leaf.scale.y = rand(0.6, 1.2);
      g.add(leaf);
    }
  }
  treeGroup.add(g);
  return g;
}

function buildBush(x, z, scale = 1, color = 0x7fab63) {
  const g = new THREE.Group();
  g.position.set(x, 0.25, z);
  const count = 4 + Math.floor(rand(0, 3));
  for (let i = 0; i < count; i++) {
    const puff = new THREE.Mesh(
      new THREE.SphereGeometry(rand(0.25, 0.45) * scale, 7, 6),
      makeMat(color, { roughness: 1, flat: true })
    );
    puff.position.set(rand(-0.4, 0.4) * scale, rand(0.1, 0.35) * scale, rand(-0.4, 0.4) * scale);
    puff.scale.y = 0.8;
    puff.castShadow = true;
    puff.receiveShadow = true;
    g.add(puff);
  }
  // tiny flowers sometimes
  if (Math.random() > 0.45) {
    for (let i = 0; i < 5; i++) {
      const fl = new THREE.Mesh(
        new THREE.SphereGeometry(0.05 * scale, 6, 6),
        makeMat(pick([0xf2b7c6, 0xf5d2a4, 0xf0a8a0, 0xffffff]), { roughness: 0.8 })
      );
      fl.position.set(rand(-0.4, 0.4) * scale, rand(0.25, 0.5) * scale, rand(-0.4, 0.4) * scale);
      g.add(fl);
    }
  }
  decorGroup.add(g);
  return g;
}

function buildTrees() {
  // Pines / feature trees
  buildPineTree(-7.8, -5.2, 1.1);
  buildPineTree(-8.8, 4.5, 0.95);
  buildPineTree(8.6, 5.8, 1.0);
  buildPineTree(9.5, -0.5, 0.8);
  buildPineTree(-2.5, -8.2, 0.85);
  buildPineTree(4.8, -7.8, 0.9);

  // Bonsai near pavilion and rock garden
  buildBonsai(2.2, 2.2, 1.1);
  buildBonsai(-2.8, -1.5, 0.9);
  buildBonsai(5.0, 2.8, 0.85);
  buildBonsai(-5.8, -3.2, 1.0);

  // Bamboo groves
  buildBamboo(-6.5, 6.2, 7, 1.0);
  buildBamboo(-5.2, 7.0, 5, 0.9);
  buildBamboo(7.8, -6.2, 7, 1.0);
  buildBamboo(6.8, -7.2, 5, 0.85);
  buildBamboo(-9.2, -1.5, 6, 0.9);

  // Bushes
  const bushPositions = [
    [-4.5, 2.2], [-3.5, -2.5], [3.8, 5.2], [6.8, 0.8], [1.5, -5.8],
    [-1.2, 6.8], [7.8, 2.8], [-7.2, 1.8], [2.2, 7.2], [-5.5, -6.5],
    [5.2, -5.2], [-8.5, -3.5], [8.8, 3.2]
  ];
  bushPositions.forEach(([x, z], i) => {
    buildBush(x, z, rand(0.8, 1.3), pick([0x7fab63, 0x6f9f5a, 0x8bb86f, 0x6a9758]));
  });
}

// ---------- Pavilion / architecture ----------
function buildRoof({ width = 3.2, depth = 3.2, y = 2.2, color = C.roofDark, accent = C.roofGold, tiers = 2 }) {
  const g = new THREE.Group();
  g.position.y = y;

  for (let t = 0; t < tiers; t++) {
    const s = 1 - t * 0.28;
    const h = 0.55 * (1 - t * 0.1);
    const w = width * s;
    const d = depth * s;
    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(Math.max(w, d) * 0.72, h, 4),
      makeMat(color, { roughness: 0.75, flat: true })
    );
    roof.position.y = t * 0.55;
    roof.rotation.y = Math.PI / 4;
    roof.castShadow = true;
    roof.receiveShadow = true;
    g.add(roof);

    // eave rim
    const rimGeo = new THREE.BoxGeometry(w * 1.25, 0.08, d * 1.25);
    const rimMat = makeMat(accent, { roughness: 0.7 });
    const rim = new THREE.Mesh(rimGeo, rimMat);
    rim.position.y = t * 0.55 - h * 0.35;
    rim.castShadow = true;
    rim.receiveShadow = true;
    g.add(rim);

    // corner tips (upturned eaves suggestion)
    const corners = [
      [w * 0.62, d * 0.62],
      [-w * 0.62, d * 0.62],
      [w * 0.62, -d * 0.62],
      [-w * 0.62, -d * 0.62],
    ];
    corners.forEach(([cx, cz]) => {
      const tip = new THREE.Mesh(
        new THREE.BoxGeometry(0.35 * s, 0.06, 0.18 * s),
        makeMat(accent, { roughness: 0.7 })
      );
      tip.position.set(cx, t * 0.55 - h * 0.35 + 0.06, cz);
      tip.rotation.y = Math.atan2(cz, cx);
      tip.rotation.z = -0.35;
      g.add(tip);
    });
  }

  // finial
  const finialBase = cyl(0.12, 0.16, 0.2, 8, makeMat(accent, { roughness: 0.6, metalness: 0.1 }));
  finialBase.position.y = tiers * 0.55 + 0.1;
  g.add(finialBase);
  const finial = sphere(0.12, 10, makeMat(0xd8b36a, { roughness: 0.5, metalness: 0.15 }));
  finial.position.y = tiers * 0.55 + 0.3;
  g.add(finial);
  const spire = cyl(0.02, 0.04, 0.35, 8, makeMat(0xd8b36a, { roughness: 0.5, metalness: 0.2 }));
  spire.position.y = tiers * 0.55 + 0.55;
  g.add(spire);

  return g;
}

function buildPavilion({ x = 0, z = 0, scale = 1, name = 'main' } = {}) {
  const g = new THREE.Group();
  g.position.set(x, 0.22, z);
  g.scale.setScalar(scale);

  // platform
  const platform = box(3.2, 0.35, 3.2, makeMat(0xded6c6, { roughness: 0.9 }));
  platform.position.y = 0.175;
  g.add(platform);
  const platformTop = box(2.8, 0.1, 2.8, makeMat(0xeae3d5, { roughness: 0.9 }));
  platformTop.position.y = 0.38;
  g.add(platformTop);

  // steps
  for (let i = 0; i < 3; i++) {
    const step = box(1.4 - i * 0.12, 0.1, 0.35, makeMat(0xd6cdbb, { roughness: 0.95 }));
    step.position.set(0, 0.05 + i * 0.1, 1.75 + i * 0.25);
    g.add(step);
  }

  // pillars
  const pillarMat = makeMat(C.woodRed, { roughness: 0.75 });
  const pillarPositions = [
    [-1.1, 0, -1.1], [1.1, 0, -1.1], [-1.1, 0, 1.1], [1.1, 0, 1.1],
    [0, 0, 1.1], [0, 0, -1.1], [-1.1, 0, 0], [1.1, 0, 0]
  ];
  pillarPositions.forEach(([px, py, pz]) => {
    const p = cyl(0.09, 0.11, 1.8, 10, pillarMat);
    p.position.set(px, 1.32, pz);
    g.add(p);
  });

  // railings
  const railMat = makeMat(C.wood, { roughness: 0.8 });
  function rail(x1, z1, x2, z2) {
    const len = Math.hypot(x2 - x1, z2 - z1);
    const r = box(len, 0.07, 0.07, railMat);
    r.position.set((x1 + x2) / 2, 0.85, (z1 + z2) / 2);
    r.rotation.y = Math.atan2(z2 - z1, x2 - x1);
    g.add(r);
    const r2 = box(len, 0.07, 0.07, railMat);
    r2.position.set((x1 + x2) / 2, 0.6, (z1 + z2) / 2);
    r2.rotation.y = Math.atan2(z2 - z1, x2 - x1);
    g.add(r2);
    // balusters
    const count = Math.max(2, Math.floor(len / 0.28));
    for (let i = 0; i <= count; i++) {
      const t = i / count;
      const b = box(0.05, 0.35, 0.05, railMat);
      b.position.set(lerp(x1, x2, t), 0.68, lerp(z1, z2, t));
      g.add(b);
    }
  }
  // back and sides (leave front open)
  rail(-1.1, -1.1, 1.1, -1.1);
  rail(-1.1, -1.1, -1.1, 1.1);
  rail(1.1, -1.1, 1.1, 1.1);
  rail(-1.1, 1.1, -0.4, 1.1);
  rail(0.4, 1.1, 1.1, 1.1);

  // inner floor
  const floor = box(2.2, 0.06, 2.2, makeMat(0xcfae7a, { roughness: 0.85 }));
  floor.position.y = 0.46;
  g.add(floor);

  // inner table
  const tableTop = cyl(0.45, 0.45, 0.06, 16, makeMat(0x8a5a3a, { roughness: 0.75 }));
  tableTop.position.y = 0.78;
  g.add(tableTop);
  const tableLeg = cyl(0.06, 0.08, 0.32, 8, makeMat(0x7a4a2f, { roughness: 0.8 }));
  tableLeg.position.y = 0.6;
  g.add(tableLeg);

  // stools
  [[-0.65, 0.2], [0.65, 0.2], [0, -0.65]].forEach(([sx, sz]) => {
    const stool = cyl(0.18, 0.2, 0.22, 10, makeMat(0x8a5a3a, { roughness: 0.8 }));
    stool.position.set(sx, 0.57, sz);
    g.add(stool);
  });

  // hanging tassel/lantern inside
  const hang = cyl(0.01, 0.01, 0.5, 6, makeMat(0x8a6a4a));
  hang.position.set(0, 1.95, 0);
  g.add(hang);
  const innerLantern = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 10, 10),
    makeMat(0xf7d98a, { roughness: 0.6, emissive: 0xffc95a, emissiveIntensity: 0.2 })
  );
  innerLantern.position.set(0, 1.65, 0);
  innerLantern.castShadow = true;
  g.add(innerLantern);

  // roof
  const roof = buildRoof({ width: 3.1, depth: 3.1, y: 2.25, color: C.roofDark, accent: C.roofGold, tiers: 2 });
  g.add(roof);

  // small plaque
  const plaque = box(0.7, 0.22, 0.05, makeMat(0x6a3b2a, { roughness: 0.7 }));
  plaque.position.set(0, 1.7, 1.12);
  g.add(plaque);
  const plaqueGold = box(0.55, 0.12, 0.06, makeMat(0xd6b06a, { roughness: 0.6, metalness: 0.1 }));
  plaqueGold.position.set(0, 1.7, 1.13);
  g.add(plaqueGold);

  pavilionGroup.add(g);
  return g;
}

function buildSmallPavilion({ x = 0, z = 0, scale = 0.75, rotation = 0 } = {}) {
  const g = new THREE.Group();
  g.position.set(x, 0.22, z);
  g.rotation.y = rotation;
  g.scale.setScalar(scale);

  const platform = box(2.4, 0.28, 2.4, makeMat(0xded6c6, { roughness: 0.9 }));
  platform.position.y = 0.14;
  g.add(platform);
  const platformTop = box(2.0, 0.08, 2.0, makeMat(0xeae3d5, { roughness: 0.9 }));
  platformTop.position.y = 0.32;
  g.add(platformTop);

  const pillarMat = makeMat(C.woodRed, { roughness: 0.75 });
  [[-0.8, -0.8], [0.8, -0.8], [-0.8, 0.8], [0.8, 0.8]].forEach(([px, pz]) => {
    const p = cyl(0.08, 0.1, 1.5, 10, pillarMat);
    p.position.set(px, 1.07, pz);
    g.add(p);
  });

  const floor = box(1.7, 0.05, 1.7, makeMat(0xcfae7a, { roughness: 0.85 }));
  floor.position.y = 0.38;
  g.add(floor);

  const roof = buildRoof({ width: 2.5, depth: 2.5, y: 1.85, color: 0x4a5f70, accent: C.roofGold, tiers: 1 });
  g.add(roof);

  pavilionGroup.add(g);
  return g;
}

function buildGate(x, z, rotation = 0) {
  const g = new THREE.Group();
  g.position.set(x, 0.22, z);
  g.rotation.y = rotation;

  const mat = makeMat(C.woodRed, { roughness: 0.75 });
  const postL = box(0.28, 2.2, 0.28, mat);
  postL.position.set(-1.1, 1.1, 0);
  g.add(postL);
  const postR = box(0.28, 2.2, 0.28, mat);
  postR.position.set(1.1, 1.1, 0);
  g.add(postR);

  const beam1 = box(2.8, 0.22, 0.35, mat);
  beam1.position.set(0, 2.0, 0);
  g.add(beam1);
  const beam2 = box(3.1, 0.16, 0.28, makeMat(C.woodDark, { roughness: 0.75 }));
  beam2.position.set(0, 2.28, 0);
  g.add(beam2);

  // small roof cap
  const cap = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.12, 0.9), makeMat(0x4a4a50, { roughness: 0.8 }));
  cap.position.set(0, 2.45, 0);
  cap.castShadow = true;
  g.add(cap);
  const capTop = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.9, 0.35, 4), makeMat(0x4a4a50, { roughness: 0.8, flat: true }));
  capTop.position.set(0, 2.65, 0);
  capTop.rotation.y = Math.PI / 4;
  capTop.scale.set(1.8, 1, 0.6);
  capTop.castShadow = true;
  g.add(capTop);

  // lanterns on gate
  [-1.1, 1.1].forEach((lx) => {
    const hanger = box(0.04, 0.25, 0.04, makeMat(C.woodDark));
    hanger.position.set(lx, 1.72, 0.22);
    g.add(hanger);
    const lantern = buildLantern(lx, 1.45, 0.22, 0.7, false);
    g.add(lantern);
  });

  decorGroup.add(g);
  return g;
}

// ---------- Lanterns ----------
const lanternLights = [];
const lanternMeshes = [];

function buildLantern(x, y, z, scale = 1, addLight = true) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.scale.setScalar(scale);

  const capMat = makeMat(0x6a3e2a, { roughness: 0.7 });
  const topCap = cyl(0.16, 0.22, 0.1, 8, capMat);
  topCap.position.y = 0.28;
  g.add(topCap);
  const bottomCap = cyl(0.2, 0.14, 0.08, 8, capMat);
  bottomCap.position.y = -0.28;
  g.add(bottomCap);

  const bodyMat = makeMat(0xf2c96f, {
    roughness: 0.55,
    emissive: 0xffb84a,
    emissiveIntensity: 0.45,
    transparent: true,
    opacity: 0.95,
  });
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), bodyMat);
  body.scale.y = 1.15;
  body.castShadow = true;
  g.add(body);
  lanternMeshes.push(body);

  // frame ribs
  for (let i = 0; i < 4; i++) {
    const rib = new THREE.Mesh(
      new THREE.TorusGeometry(0.235, 0.012, 6, 16, Math.PI),
      makeMat(0x7a4a30, { roughness: 0.8 })
    );
    rib.rotation.y = (i / 4) * Math.PI;
    rib.position.y = 0;
    g.add(rib);
  }

  const tassel = cyl(0.015, 0.015, 0.18, 6, makeMat(0xc44a3a));
  tassel.position.y = -0.4;
  g.add(tassel);
  const tasselKnob = sphere(0.035, 8, makeMat(0xc44a3a));
  tasselKnob.position.y = -0.5;
  g.add(tasselKnob);

  if (addLight) {
    const light = new THREE.PointLight(0xffb45a, 0.8, 7, 2);
    light.position.set(0, 0, 0);
    g.add(light);
    lanternLights.push(light);
  }

  return g;
}

function buildLanternPost(x, z, scale = 1) {
  const g = new THREE.Group();
  g.position.set(x, 0.22, z);

  const post = cyl(0.07 * scale, 0.1 * scale, 2.2 * scale, 8, makeMat(0x6a4a32, { roughness: 0.85 }));
  post.position.y = 1.1 * scale;
  g.add(post);

  const arm = box(0.55 * scale, 0.07 * scale, 0.07 * scale, makeMat(0x6a4a32, { roughness: 0.85 }));
  arm.position.set(0.22 * scale, 2.15 * scale, 0);
  g.add(arm);

  const hanger = cyl(0.015 * scale, 0.015 * scale, 0.25 * scale, 6, makeMat(0x5a3a28));
  hanger.position.set(0.45 * scale, 2.0 * scale, 0);
  g.add(hanger);

  const lantern = buildLantern(0.45 * scale, 1.72 * scale, 0, scale * 0.9, true);
  g.add(lantern);

  // base stone
  const base = cyl(0.2 * scale, 0.28 * scale, 0.16 * scale, 8, makeMat(0x9a958f, { roughness: 0.95 }));
  base.position.y = 0.08 * scale;
  g.add(base);

  lanternGroup.add(g);
  return g;
}

// ---------- Bridges ----------
function buildBridge({ x = 0, z = 0, rotation = 0, length = 3.2, width = 1.1 } = {}) {
  const g = new THREE.Group();
  g.position.set(x, 0.28, z);
  g.rotation.y = rotation;

  const deckMat = makeMat(0xd8ccb8, { roughness: 0.9 });
  const railMat = makeMat(0x8a4a36, { roughness: 0.8 });
  const stoneMat = makeMat(0xa8a39a, { roughness: 0.95 });

  // Arched deck segments
  const segments = 13;
  for (let i = 0; i < segments; i++) {
    const t = i / (segments - 1);
    const px = (t - 0.5) * length;
    const arch = Math.sin(t * Math.PI) * 0.55;
    const seg = box(length / segments * 1.05, 0.1, width, deckMat);
    seg.position.set(px, arch, 0);
    seg.rotation.z = Math.cos(t * Math.PI) * -0.25;
    seg.castShadow = true;
    seg.receiveShadow = true;
    g.add(seg);
  }

  // Rails
  for (const side of [-1, 1]) {
    const posts = 6;
    for (let i = 0; i < posts; i++) {
      const t = i / (posts - 1);
      const px = (t - 0.5) * length;
      const arch = Math.sin(t * Math.PI) * 0.55;
      const post = box(0.07, 0.55, 0.07, railMat);
      post.position.set(px, arch + 0.32, side * (width / 2 - 0.08));
      post.rotation.z = Math.cos(t * Math.PI) * -0.15;
      g.add(post);

      // top rail segments
      if (i < posts - 1) {
        const t2 = (i + 1) / (posts - 1);
        const px2 = (t2 - 0.5) * length;
        const arch2 = Math.sin(t2 * Math.PI) * 0.55;
        const mx = (px + px2) / 2;
        const my = (arch + arch2) / 2 + 0.58;
        const len = Math.hypot(px2 - px, arch2 - arch);
        const rail = box(len * 1.05, 0.06, 0.06, railMat);
        rail.position.set(mx, my, side * (width / 2 - 0.08));
        rail.rotation.z = Math.atan2(arch2 - arch, px2 - px);
        g.add(rail);
      }
    }
  }

  // Stone abutments
  [-1, 1].forEach((side) => {
    const abut = box(0.6, 0.5, width + 0.3, stoneMat);
    abut.position.set(side * (length / 2 + 0.15), -0.05, 0);
    g.add(abut);
  });

  bridgeGroup.add(g);
  return g;
}

// ---------- Lotus / pond details ----------
function buildLotus(x, z, scale = 1) {
  const g = new THREE.Group();
  g.position.set(x, 0.29, z);
  // pad
  const pad = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32 * scale, 0.32 * scale, 0.02, 12),
    makeMat(0x6ea86a, { roughness: 0.9 })
  );
  pad.receiveShadow = true;
  g.add(pad);
  // notch
  const notch = new THREE.Mesh(
    new THREE.BoxGeometry(0.12 * scale, 0.03, 0.25 * scale),
    makeMat(0x6ea86a, { roughness: 0.9 })
  );
  notch.position.set(0.18 * scale, 0, 0);
  g.add(notch);

  // flower
  const petalMat = makeMat(0xf4c6d2, { roughness: 0.8 });
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const petal = new THREE.Mesh(
      new THREE.SphereGeometry(0.09 * scale, 7, 6),
      petalMat
    );
    petal.scale.set(0.7, 1.6, 0.5);
    petal.position.set(Math.cos(a) * 0.07 * scale, 0.08 * scale, Math.sin(a) * 0.07 * scale);
    petal.rotation.z = Math.cos(a) * 0.6;
    petal.rotation.x = Math.sin(a) * 0.6;
    g.add(petal);
  }
  const center = new THREE.Mesh(
    new THREE.SphereGeometry(0.04 * scale, 8, 8),
    makeMat(0xf5d86a, { roughness: 0.7 })
  );
  center.position.y = 0.1 * scale;
  g.add(center);

  waterGroup.add(g);
  return g;
}

function buildReed(x, z, scale = 1) {
  const g = new THREE.Group();
  g.position.set(x, 0.25, z);
  for (let i = 0; i < 5; i++) {
    const h = rand(0.5, 0.9) * scale;
    const stalk = cyl(0.012 * scale, 0.015 * scale, h, 5, makeMat(0x7a9a5a, { roughness: 1 }));
    stalk.position.set(rand(-0.1, 0.1), h / 2, rand(-0.1, 0.1));
    stalk.rotation.z = rand(-0.15, 0.15);
    stalk.rotation.x = rand(-0.15, 0.15);
    g.add(stalk);
    const tip = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.03 * scale, 0.12 * scale, 4, 6),
      makeMat(0x8a6a4a, { roughness: 1 })
    );
    tip.position.set(stalk.position.x, h + 0.05 * scale, stalk.position.z);
    tip.rotation.copy(stalk.rotation);
    g.add(tip);
  }
  decorGroup.add(g);
  return g;
}

// ---------- Koi fish ----------
const koiFish = [];
function buildKoi(x, z, pondCx, pondCz, pondRx, pondRz) {
  const g = new THREE.Group();
  const color = pick([0xffffff, 0xffa86a, 0xff7a5a, 0xf2f2f2, 0xffc06a]);
  const accent = pick([0xff6a4a, 0x2a2a2a, 0xff9a6a, null]);

  // body
  const bodyMat = makeMat(color, { roughness: 0.6, metalness: 0.05 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), bodyMat);
  body.scale.set(1.8, 0.7, 0.9);
  body.castShadow = true;
  g.add(body);

  // tail
  const tail = new THREE.Mesh(
    new THREE.ConeGeometry(0.1, 0.22, 6),
    bodyMat
  );
  tail.rotation.z = Math.PI / 2;
  tail.position.x = -0.28;
  tail.scale.y = 0.6;
  g.add(tail);

  // dorsal
  const dorsal = new THREE.Mesh(
    new THREE.ConeGeometry(0.05, 0.12, 5),
    bodyMat
  );
  dorsal.position.set(-0.02, 0.1, 0);
  g.add(dorsal);

  // spots
  if (accent) {
    const spot = new THREE.Mesh(
      new THREE.SphereGeometry(0.07, 8, 6),
      makeMat(accent, { roughness: 0.6 })
    );
    spot.position.set(0.08, 0.04, 0.06);
    spot.scale.set(1.2, 0.6, 0.8);
    g.add(spot);
    const spot2 = spot.clone();
    spot2.position.set(-0.1, 0.02, -0.05);
    spot2.scale.set(0.8, 0.5, 0.7);
    g.add(spot2);
  }

  // eyes
  [-1, 1].forEach((side) => {
    const eye = new THREE.Mesh(
      new THREE.SphereGeometry(0.015, 6, 6),
      makeMat(0x1a1a1a)
    );
    eye.position.set(0.22, 0.03, side * 0.08);
    g.add(eye);
  });

  g.position.set(x, 0.27, z);
  waterGroup.add(g);

  koiFish.push({
    mesh: g,
    cx: pondCx,
    cz: pondCz,
    rx: pondRx,
    rz: pondRz,
    angle: rand(0, Math.PI * 2),
    speed: rand(0.15, 0.32) * (Math.random() > 0.5 ? 1 : -1),
    bobPhase: rand(0, Math.PI * 2),
    driftPhase: rand(0, Math.PI * 2),
    scale: rand(0.75, 1.15),
  });
  g.scale.setScalar(koiFish[koiFish.length - 1].scale);
}

function buildKoiPond() {
  // Main pond koi
  for (let i = 0; i < 9; i++) {
    const a = rand(0, Math.PI * 2);
    const r = rand(0.2, 0.8);
    buildKoi(-3.2 + Math.cos(a) * r * 3.2, 1.2 + Math.sin(a) * r * 2.6, -3.2, 1.2, 3.2, 2.6);
  }
  // Side pond koi
  for (let i = 0; i < 4; i++) {
    const a = rand(0, Math.PI * 2);
    const r = rand(0.2, 0.75);
    buildKoi(6.2 + Math.cos(a) * r * 1.6, -3.8 + Math.sin(a) * r * 1.4, 6.2, -3.8, 1.6, 1.4);
  }
}

// ---------- Boats ----------
const boats = [];

function buildBoat({ radius = 9.0, angle = 0, speed = 0.08, scale = 1, color = 0xcaa06a } = {}) {
  const g = new THREE.Group();

  // hull
  const hullGeo = new THREE.BoxGeometry(1.6 * scale, 0.28 * scale, 0.7 * scale, 4, 1, 2);
  // taper the hull
  const pos = hullGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const nx = x / (0.8 * scale);
    const taper = 1 - Math.abs(nx) * 0.35;
    pos.setZ(i, z * taper);
    // raise bow/stern slightly
    pos.setY(i, y + Math.abs(nx) * 0.08 * scale);
  }
  hullGeo.computeVertexNormals();
  const hull = new THREE.Mesh(hullGeo, makeMat(color, { roughness: 0.75, flat: true }));
  hull.castShadow = true;
  hull.receiveShadow = true;
  g.add(hull);

  // inner floor
  const inner = box(1.1 * scale, 0.06 * scale, 0.45 * scale, makeMat(0xb48758, { roughness: 0.85 }));
  inner.position.y = 0.1 * scale;
  g.add(inner);

  // small cabin/seat
  const seat = box(0.35 * scale, 0.18 * scale, 0.4 * scale, makeMat(0x8a5a3a, { roughness: 0.85 }));
  seat.position.set(-0.25 * scale, 0.2 * scale, 0);
  g.add(seat);

  // pole
  const pole = cyl(0.02 * scale, 0.02 * scale, 0.9 * scale, 6, makeMat(0x7a5a3a));
  pole.position.set(0.45 * scale, 0.55 * scale, 0);
  g.add(pole);

  // lantern on boat
  const lantern = buildLantern(0.15 * scale, 0.42 * scale, 0, 0.45 * scale, true);
  g.add(lantern);

  boatGroup.add(g);
  boats.push({ mesh: g, radius, angle, speed, scale, bobPhase: rand(0, Math.PI * 2) });
  return g;
}

// ---------- Tiny inhabitants ----------
const people = [];

function buildPerson({ x = 0, z = 0, robe = 0xd96c5a, accent = 0xf2d6b8, scale = 1, type = 'walk' } = {}) {
  const g = new THREE.Group();
  g.position.set(x, 0.28, z);
  g.scale.setScalar(scale);

  const skinMat = makeMat(0xf2d6bf, { roughness: 0.7 });
  const robeMat = makeMat(robe, { roughness: 0.85 });
  const darkMat = makeMat(0x3a2e2a, { roughness: 0.8 });

  // legs
  const legGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.28, 6);
  const legL = new THREE.Mesh(legGeo, darkMat);
  legL.position.set(-0.05, 0.14, 0);
  legL.castShadow = true;
  g.add(legL);
  const legR = new THREE.Mesh(legGeo, darkMat);
  legR.position.set(0.05, 0.14, 0);
  legR.castShadow = true;
  g.add(legR);

  // body / robe
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.38, 10), robeMat);
  body.position.y = 0.42;
  body.castShadow = true;
  g.add(body);

  // sleeves / arms
  const armGeo = new THREE.CylinderGeometry(0.035, 0.045, 0.26, 6);
  const armL = new THREE.Mesh(armGeo, robeMat);
  armL.position.set(-0.15, 0.42, 0);
  armL.rotation.z = 0.6;
  armL.castShadow = true;
  g.add(armL);
  const armR = new THREE.Mesh(armGeo, robeMat);
  armR.position.set(0.15, 0.42, 0);
  armR.rotation.z = -0.6;
  armR.castShadow = true;
  g.add(armR);

  // hands
  const handL = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 6), skinMat);
  handL.position.set(-0.24, 0.32, 0);
  g.add(handL);
  const handR = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 6), skinMat);
  handR.position.set(0.24, 0.32, 0);
  g.add(handR);

  // head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), skinMat);
  head.position.y = 0.72;
  head.castShadow = true;
  g.add(head);

  // hair/bun
  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.115, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), makeMat(0x2a2320, { roughness: 0.9 }));
  hair.position.y = 0.74;
  hair.rotation.x = Math.PI;
  g.add(hair);
  const bun = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), makeMat(0x2a2320, { roughness: 0.9 }));
  bun.position.set(0, 0.84, -0.05);
  g.add(bun);

  // hat for some
  if (Math.random() > 0.5) {
    const hat = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.08, 10), makeMat(0xd8c08a, { roughness: 0.9, flat: true }));
    hat.position.y = 0.83;
    g.add(hat);
  }

  peopleGroup.add(g);

  const person = {
    mesh: g,
    type,
    legL,
    legR,
    armL,
    armR,
    head,
    speed: rand(0.25, 0.45),
    phase: rand(0, Math.PI * 2),
    // for walkers
    pathCenter: new THREE.Vector3(x, 0.28, z),
    pathRadius: rand(0.6, 1.6),
    pathAngle: rand(0, Math.PI * 2),
    pathAxis: rand(0.7, 1.3),
    // for sitters / idlers
    baseY: 0.28,
    baseX: x,
    baseZ: z,
    facing: rand(0, Math.PI * 2),
  };
  people.push(person);
  g.rotation.y = person.facing;
  return person;
}

function buildPeople() {
  const robeColors = [0xd96c5a, 0x6fa8a3, 0xe7c27a, 0x8a9fd1, 0xd8a4a8, 0x8fb37a, 0xc98b6a];

  // walkers on paths / plaza
  const walkers = [
    [-1.5, 3.5], [1.8, 2.8], [3.8, -0.8], [-3.5, -0.5], [5.2, 1.2], [-5.2, 2.5]
  ];
  walkers.forEach(([x, z]) => {
    const p = buildPerson({ x, z, robe: pick(robeColors), scale: 0.9, type: 'walk' });
    p.pathCenter.set(x, 0.28, z);
    p.pathRadius = rand(0.8, 2.0);
  });

  // idlers near pavilion / scenic spots
  const idlers = [
    [0.8, 1.2], [-0.6, 1.1], [-6.0, -2.2], [6.5, 3.2], [2.0, -1.5]
  ];
  idlers.forEach(([x, z], i) => {
    const p = buildPerson({ x, z, robe: pick(robeColors), scale: 0.88, type: 'idle' });
    p.facing = rand(0, Math.PI * 2);
    p.mesh.rotation.y = p.facing;
  });

  // a fisher by the pond
  const fisher = buildPerson({ x: -5.6, z: -0.2, robe: 0x7aa7b8, scale: 0.9, type: 'fisher' });
  fisher.mesh.rotation.y = Math.PI * 0.35;
  fisher.facing = fisher.mesh.rotation.y;

  // a sweeper near gate
  const sweeper = buildPerson({ x: -0.5, z: 6.2, robe: 0xb98a6a, scale: 0.9, type: 'sweeper' });
  sweeper.mesh.rotation.y = -0.4;
  sweeper.facing = sweeper.mesh.rotation.y;
}

// ---------- Clouds & ambient particles ----------
const clouds = [];
function buildClouds() {
  const cloudMat = makeMat(0xffffff, { roughness: 1, flat: true, transparent: true, opacity: 0.92 });
  for (let i = 0; i < 10; i++) {
    const g = new THREE.Group();
    const puffs = 3 + Math.floor(rand(0, 4));
    for (let j = 0; j < puffs; j++) {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(rand(0.7, 1.4), 7, 6), cloudMat);
      puff.position.set(j * rand(0.7, 1.1), rand(-0.1, 0.25), rand(-0.4, 0.4));
      puff.scale.y = rand(0.45, 0.7);
      puff.castShadow = true;
      g.add(puff);
    }
    const a = rand(0, Math.PI * 2);
    const dist = rand(18, 30);
    g.position.set(Math.cos(a) * dist, rand(10, 15), Math.sin(a) * dist);
    g.rotation.y = rand(0, Math.PI * 2);
    const s = rand(0.6, 1.2);
    g.scale.setScalar(s);
    scene.add(g);
    clouds.push({ mesh: g, speed: rand(0.15, 0.35), radius: dist, angle: a, y: g.position.y });
  }
}

const petals = [];
function buildPetals() {
  const petalGeo = new THREE.CircleGeometry(0.07, 5);
  const colors = [0xf4c4cf, 0xf7d6dd, 0xf2b8c8, 0xfff1d6];
  for (let i = 0; i < 90; i++) {
    const mat = new THREE.MeshStandardMaterial({
      color: pick(colors),
      roughness: 0.8,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85,
    });
    const m = new THREE.Mesh(petalGeo, mat);
    m.position.set(rand(-12, 12), rand(1.5, 8), rand(-12, 12));
    m.rotation.set(rand(0, Math.PI), rand(0, Math.PI), rand(0, Math.PI));
    fxGroup.add(m);
    petals.push({
      mesh: m,
      speed: rand(0.15, 0.35),
      drift: rand(0.2, 0.6),
      phase: rand(0, Math.PI * 2),
      rotSpeed: new THREE.Vector3(rand(-1, 1), rand(-1, 1), rand(-1, 1)),
    });
  }
}

// Fireflies / sparkles (visible mostly at night)
const fireflies = [];
function buildFireflies() {
  const geo = new THREE.SphereGeometry(0.05, 8, 8);
  for (let i = 0; i < 28; i++) {
    const mat = new THREE.MeshBasicMaterial({ color: 0xfff2a8, transparent: true, opacity: 0.0 });
    const m = new THREE.Mesh(geo, mat);
    m.position.set(rand(-8, 8), rand(0.8, 3.5), rand(-8, 8));
    fxGroup.add(m);
    fireflies.push({
      mesh: m,
      base: m.position.clone(),
      phase: rand(0, Math.PI * 2),
      speed: rand(0.4, 0.9),
      radius: rand(0.2, 0.8),
    });
  }
}

// ---------- Build the world ----------
buildGround();
buildWater();
buildRocks();
buildPaths();
buildTrees();

const mainPavilion = buildPavilion({ x: 0.3, z: -0.2, scale: 1.05, name: 'main' });
const sidePavilion = buildSmallPavilion({ x: -5.8, z: -4.8, scale: 0.85, rotation: Math.PI / 5 });
const gardenPavilion = buildSmallPavilion({ x: 5.4, z: 5.2, scale: 0.72, rotation: -Math.PI / 6 });

buildGate(-1.0, 7.6, 0);

buildBridge({ x: -1.5, z: 5.4, rotation: 0.15, length: 3.0, width: 1.0 });
buildBridge({ x: 4.8, z: 0.2, rotation: Math.PI / 2.2, length: 2.6, width: 0.95 });

// Lantern posts
const lanternPositions = [
  [-2.5, 3.2], [2.8, 3.0], [-4.2, 5.5], [2.0, 6.8],
  [-7.2, -0.5], [6.5, -1.2], [3.5, -5.0], [-3.5, -6.5],
  [8.2, 2.2], [-8.2, 2.5]
];
lanternPositions.forEach(([x, z]) => buildLanternPost(x, z, 0.95));

// Lotus and reeds
buildLotus(-4.8, 0.2, 1.1);
buildLotus(-2.2, 2.8, 0.9);
buildLotus(-1.2, -0.2, 1.0);
buildLotus(5.5, -4.8, 0.9);
buildLotus(7.0, -3.0, 0.8);
buildLotus(-4.2, 2.5, 0.75);

buildReed(-6.2, 2.8, 1.0);
buildReed(-5.2, -0.8, 0.9);
buildReed(5.2, -2.6, 0.8);
buildReed(7.2, -5.0, 1.0);
buildReed(0.8, 5.8, 0.7);

buildKoiPond();

buildBoat({ radius: 9.0, angle: 0.4, speed: 0.085, scale: 1.0, color: 0xc89a6a });
buildBoat({ radius: 9.0, angle: 2.4, speed: 0.065, scale: 0.9, color: 0xb8895e });
buildBoat({ radius: 9.0, angle: 4.2, speed: 0.075, scale: 0.85, color: 0xd2a878 });

buildPeople();
buildClouds();
buildPetals();
buildFireflies();

// ---------- Extra details: birds, incense smoke, stone lantern ----------
const birds = [];
function buildBirds() {
  for (let i = 0; i < 6; i++) {
    const g = new THREE.Group();
    const wingMat = makeMat(0x3a3a3a, { roughness: 0.8 });
    const wingL = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.02, 0.08), wingMat);
    wingL.position.x = -0.14;
    g.add(wingL);
    const wingR = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.02, 0.08), wingMat);
    wingR.position.x = 0.14;
    g.add(wingR);
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 6), wingMat);
    body.scale.x = 1.6;
    g.add(body);
    g.position.set(rand(-10, 10), rand(6, 10), rand(-10, 10));
    scene.add(g);
    birds.push({
      mesh: g,
      wingL,
      wingR,
      angle: rand(0, Math.PI * 2),
      radius: rand(6, 14),
      speed: rand(0.25, 0.45),
      y: g.position.y,
      phase: rand(0, Math.PI * 2),
      flapSpeed: rand(5, 8),
    });
  }
}
buildBirds();

// Stone lantern near rock garden
function buildStoneLantern(x, z) {
  const g = new THREE.Group();
  g.position.set(x, 0.22, z);
  const stone = 0x9c9891;
  const base = cyl(0.28, 0.34, 0.18, 8, makeMat(stone, { roughness: 0.95, flat: true }));
  base.position.y = 0.09;
  g.add(base);
  const pillar = cyl(0.12, 0.16, 0.6, 8, makeMat(stone, { roughness: 0.95, flat: true }));
  pillar.position.y = 0.48;
  g.add(pillar);
  const lightBox = box(0.32, 0.28, 0.32, makeMat(0xb0aaa0, { roughness: 0.9 }));
  lightBox.position.y = 0.92;
  g.add(lightBox);
  // light windows
  const windowMat = makeMat(0xffe6a8, { roughness: 0.5, emissive: 0xffcc66, emissiveIntensity: 0.2 });
  [[0, 0.17], [0, -0.17], [0.17, 0], [-0.17, 0]].forEach(([wx, wz], idx) => {
    const w = box(idx < 2 ? 0.18 : 0.04, 0.14, idx < 2 ? 0.04 : 0.18, windowMat);
    w.position.set(wx, 0.92, wz);
    g.add(w);
  });
  const roof = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.25, 4), makeMat(stone, { roughness: 0.95, flat: true }));
  roof.position.y = 1.2;
  roof.rotation.y = Math.PI / 4;
  g.add(roof);
  const top = sphere(0.08, 8, makeMat(stone, { roughness: 0.95 }));
  top.position.y = 1.38;
  g.add(top);
  decorGroup.add(g);
}
buildStoneLantern(7.4, 2.6);
buildStoneLantern(-4.2, -6.8);

// Small offering/incense bowl near main pavilion
function buildIncense(x, z) {
  const g = new THREE.Group();
  g.position.set(x, 0.28, z);
  const bowl = cyl(0.18, 0.12, 0.12, 12, makeMat(0x7a6a5a, { roughness: 0.7 }));
  bowl.position.y = 0.06;
  g.add(bowl);
  const ash = cyl(0.14, 0.14, 0.03, 12, makeMat(0x9a8a7a, { roughness: 1 }));
  ash.position.y = 0.12;
  g.add(ash);
  // sticks
  for (let i = 0; i < 3; i++) {
    const stick = cyl(0.008, 0.008, 0.35, 5, makeMat(0x6a4a2a));
    stick.position.set((i - 1) * 0.03, 0.28, 0);
    stick.rotation.z = (i - 1) * 0.1;
    stick.rotation.x = -0.15;
    g.add(stick);
    const tip = sphere(0.015, 6, makeMat(0xff6a3a, { emissive: 0xff4a1a, emissiveIntensity: 0.8 }));
    tip.position.set((i - 1) * 0.03, 0.45, -0.05);
    g.add(tip);
  }
  decorGroup.add(g);
}
buildIncense(1.4, 0.2);

// Smoke particles from incense
const smokePuffs = [];
function buildSmoke() {
  for (let i = 0; i < 12; i++) {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(rand(0.03, 0.07), 6, 6),
      new THREE.MeshBasicMaterial({ color: 0xd8d4cc, transparent: true, opacity: 0.0 })
    );
    m.position.set(1.4, 0.8, 0.15);
    fxGroup.add(m);
    smokePuffs.push({ mesh: m, phase: rand(0, 1), speed: rand(0.12, 0.22), drift: rand(-0.2, 0.2) });
  }
}
buildSmoke();

// A tiny wooden sign near the gate
function buildSign(x, z) {
  const g = new THREE.Group();
  g.position.set(x, 0.22, z);
  const post = cyl(0.04, 0.05, 1.0, 6, makeMat(0x7a5235, { roughness: 0.9 }));
  post.position.y = 0.5;
  g.add(post);
  const board = box(0.8, 0.35, 0.06, makeMat(0x8a5f3a, { roughness: 0.85 }));
  board.position.set(0, 0.95, 0);
  g.add(board);
  const board2 = box(0.7, 0.25, 0.07, makeMat(0xcaa87a, { roughness: 0.8 }));
  board2.position.set(0, 0.95, 0);
  g.add(board2);
  decorGroup.add(g);
}
buildSign(1.8, 6.8);

// Lily pads on outer canal
for (let i = 0; i < 10; i++) {
  const a = rand(0, Math.PI * 2);
  const r = 9.0 + rand(-0.4, 0.4);
  const pad = new THREE.Mesh(
    new THREE.CylinderGeometry(rand(0.12, 0.22), rand(0.12, 0.22), 0.015, 10),
    makeMat(pick([0x6ea86a, 0x7ab078, 0x5f965a]), { roughness: 0.95 })
  );
  pad.position.set(Math.cos(a) * r, 0.27, Math.sin(a) * r);
  pad.rotation.y = rand(0, Math.PI);
  waterGroup.add(pad);
}

// ---------- Day / Golden hour / Night modes ----------
const modes = ['golden', 'day', 'night'];
let modeIndex = 0;

const modeSettings = {
  golden: {
    label: 'Golden Hour',
    dot: '',
    sky: 0xf2dcc4,
    fog: 0xe9d2b8,
    fogDensity: 0.0115,
    ambient: 0xffe8c8,
    ambientIntensity: 0.55,
    hemiSky: 0xffe8c0,
    hemiGround: 0x7a8a6a,
    hemiIntensity: 0.65,
    sunColor: 0xffc98a,
    sunIntensity: 1.45,
    sunPos: [18, 20, 12],
    rimColor: 0xffb08a,
    rimIntensity: 0.35,
    exposure: 1.08,
    lanternEmissive: 0.55,
    lanternLight: 1.1,
    ambientLantern: 0.25,
    fireflyOpacity: 0.15,
  },
  day: {
    label: 'Daylight',
    dot: 'day',
    sky: 0xd9edf6,
    fog: 0xdcece8,
    fogDensity: 0.009,
    ambient: 0xffffff,
    ambientIntensity: 0.72,
    hemiSky: 0xeef8ff,
    hemiGround: 0x8a9a78,
    hemiIntensity: 0.85,
    sunColor: 0xfff2d8,
    sunIntensity: 1.6,
    sunPos: [20, 28, 10],
    rimColor: 0xcfe2ff,
    rimIntensity: 0.25,
    exposure: 1.15,
    lanternEmissive: 0.08,
    lanternLight: 0.0,
    ambientLantern: 0.0,
    fireflyOpacity: 0.0,
  },
  night: {
    label: 'Moonlit Night',
    dot: 'night',
    sky: 0x182338,
    fog: 0x1a2638,
    fogDensity: 0.016,
    ambient: 0x9ab0d8,
    ambientIntensity: 0.22,
    hemiSky: 0x6f8fc8,
    hemiGround: 0x1e2a1e,
    hemiIntensity: 0.28,
    sunColor: 0x9fc0ff,
    sunIntensity: 0.55,
    sunPos: [-12, 22, -10],
    rimColor: 0x6a8fd8,
    rimIntensity: 0.25,
    exposure: 0.95,
    lanternEmissive: 1.4,
    lanternLight: 2.2,
    ambientLantern: 0.9,
    fireflyOpacity: 0.9,
  },
};

let targetMode = modeSettings.golden;
let currentModeState = JSON.parse(JSON.stringify({
  sky: targetMode.sky, fog: targetMode.fog, fogDensity: targetMode.fogDensity,
  ambient: targetMode.ambient, ambientIntensity: targetMode.ambientIntensity,
  hemiSky: targetMode.hemiSky, hemiGround: targetMode.hemiGround, hemiIntensity: targetMode.hemiIntensity,
  sunColor: targetMode.sunColor, sunIntensity: targetMode.sunIntensity,
  sunPos: [...targetMode.sunPos], rimColor: targetMode.rimColor, rimIntensity: targetMode.rimIntensity,
  exposure: targetMode.exposure, lanternEmissive: targetMode.lanternEmissive,
  lanternLight: targetMode.lanternLight, ambientLantern: targetMode.ambientLantern, fireflyOpacity: targetMode.fireflyOpacity
}));

function applyMode(name) {
  targetMode = modeSettings[name];
  const label = document.getElementById('time-label');
  const dot = document.getElementById('time-dot');
  label.textContent = targetMode.label;
  dot.className = 'chip-dot ' + (targetMode.dot || '');
}

function lerpColorHex(current, target, t) {
  const c = new THREE.Color(current);
  const d = new THREE.Color(target);
  c.lerp(d, t);
  return c.getHex();
}

function updateModeTransition(dt) {
  const k = 1 - Math.pow(0.04, dt);
  const s = currentModeState;
  const t = targetMode;

  s.sky = lerpColorHex(s.sky, t.sky, k);
  s.fog = lerpColorHex(s.fog, t.fog, k);
  s.fogDensity = lerp(s.fogDensity, t.fogDensity, k);
  s.ambient = lerpColorHex(s.ambient, t.ambient, k);
  s.ambientIntensity = lerp(s.ambientIntensity, t.ambientIntensity, k);
  s.hemiSky = lerpColorHex(s.hemiSky, t.hemiSky, k);
  s.hemiGround = lerpColorHex(s.hemiGround, t.hemiGround, k);
  s.hemiIntensity = lerp(s.hemiIntensity, t.hemiIntensity, k);
  s.sunColor = lerpColorHex(s.sunColor, t.sunColor, k);
  s.sunIntensity = lerp(s.sunIntensity, t.sunIntensity, k);
  s.sunPos[0] = lerp(s.sunPos[0], t.sunPos[0], k);
  s.sunPos[1] = lerp(s.sunPos[1], t.sunPos[1], k);
  s.sunPos[2] = lerp(s.sunPos[2], t.sunPos[2], k);
  s.rimColor = lerpColorHex(s.rimColor, t.rimColor, k);
  s.rimIntensity = lerp(s.rimIntensity, t.rimIntensity, k);
  s.exposure = lerp(s.exposure, t.exposure, k);
  s.lanternEmissive = lerp(s.lanternEmissive, t.lanternEmissive, k);
  s.lanternLight = lerp(s.lanternLight, t.lanternLight, k);
  s.ambientLantern = lerp(s.ambientLantern, t.ambientLantern, k);
  s.fireflyOpacity = lerp(s.fireflyOpacity, t.fireflyOpacity, k);

  renderer.setClearColor(s.sky, 1);
  scene.fog.color.setHex(s.fog);
  scene.fog.density = s.fogDensity;
  ambient.color.setHex(s.ambient);
  ambient.intensity = s.ambientIntensity;
  hemi.color.setHex(s.hemiSky);
  hemi.groundColor.setHex(s.hemiGround);
  hemi.intensity = s.hemiIntensity;
  sun.color.setHex(s.sunColor);
  sun.intensity = s.sunIntensity;
  sun.position.set(s.sunPos[0], s.sunPos[1], s.sunPos[2]);
  rim.color.setHex(s.rimColor);
  rim.intensity = s.rimIntensity;
  renderer.toneMappingExposure = s.exposure;
  lanternAmbient.intensity = s.ambientLantern;

  lanternMeshes.forEach((m) => {
    m.material.emissiveIntensity = s.lanternEmissive;
  });
  lanternLights.forEach((l) => {
    l.intensity = s.lanternLight;
  });
  fireflies.forEach((f) => {
    f.mesh.material.opacity = s.fireflyOpacity * (0.5 + 0.5 * Math.sin(performance.now() * 0.002 + f.phase));
  });
}

// UI wiring
document.getElementById('btn-time').addEventListener('click', () => {
  modeIndex = (modeIndex + 1) % modes.length;
  applyMode(modes[modeIndex]);
});

// Cinematic tour
let tourActive = false;
let tourAngle = 0;
const btnTour = document.getElementById('btn-tour');
btnTour.addEventListener('click', () => {
  tourActive = !tourActive;
  btnTour.setAttribute('aria-pressed', tourActive ? 'true' : 'false');
  document.getElementById('tour-label').textContent = tourActive ? 'Tour On' : 'Cinematic Tour';
  controls.autoRotate = false; // we do our own smooth tour
});

// Hide hint after interaction
let hintHidden = false;
function hideHint() {
  if (hintHidden) return;
  hintHidden = true;
  document.getElementById('hint').classList.add('hidden');
}
window.addEventListener('pointerdown', hideHint);
window.addEventListener('wheel', hideHint);

// ---------- Animation ----------
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const t = clock.elapsedTime;

  // Water shimmer
  waterMats.forEach((mat, i) => {
    const pulse = 0.5 + 0.5 * Math.sin(t * 0.6 + i * 0.7);
    mat.roughness = 0.14 + pulse * 0.08;
    // subtle color shift
    const base = mat.userData.baseColor;
    mat.color.setRGB(
      clamp(base.r + Math.sin(t * 0.4 + i) * 0.015, 0, 1),
      clamp(base.g + Math.sin(t * 0.5 + i * 1.3) * 0.015, 0, 1),
      clamp(base.b + Math.sin(t * 0.35 + i * 0.8) * 0.01, 0, 1)
    );
  });

  // Koi
  koiFish.forEach((k, i) => {
    k.angle += k.speed * dt * 0.35;
    const wobble = Math.sin(t * 0.8 + k.driftPhase) * 0.25;
    const rr = 0.75 + wobble * 0.08;
    const x = k.cx + Math.cos(k.angle) * k.rx * rr;
    const z = k.cz + Math.sin(k.angle) * k.rz * rr;
    const nextA = k.angle + k.speed * 0.02;
    const nx = k.cx + Math.cos(nextA) * k.rx * rr;
    const nz = k.cz + Math.sin(nextA) * k.rz * rr;
    k.mesh.position.set(x, 0.27 + Math.sin(t * 1.8 + k.bobPhase) * 0.008, z);
    k.mesh.rotation.y = Math.atan2(nz - z, nx - x);
    // slight tail wiggle
    k.mesh.rotation.z = Math.sin(t * 4 + k.bobPhase) * 0.06;
  });

  // Boats
  boats.forEach((b) => {
    b.angle += b.speed * dt;
    const x = Math.cos(b.angle) * b.radius;
    const z = Math.sin(b.angle) * b.radius;
    const nextA = b.angle + 0.01;
    const nx = Math.cos(nextA) * b.radius;
    const nz = Math.sin(nextA) * b.radius;
    b.mesh.position.set(x, 0.34 + Math.sin(t * 1.5 + b.bobPhase) * 0.025, z);
    b.mesh.rotation.set(
      Math.sin(t * 1.2 + b.bobPhase) * 0.015,
      Math.atan2(nx - x, nz - z) + Math.PI / 2,
      Math.sin(t * 1.6 + b.bobPhase) * 0.02
    );
  });

  // People
  people.forEach((p) => {
    const ph = t * p.speed + p.phase;
    if (p.type === 'walk') {
      p.pathAngle += dt * p.speed * 0.35;
      const x = p.pathCenter.x + Math.cos(p.pathAngle) * p.pathRadius;
      const z = p.pathCenter.z + Math.sin(p.pathAngle * p.pathAxis) * p.pathRadius * 0.55;
      const dx = x - p.mesh.position.x;
      const dz = z - p.mesh.position.z;
      if (Math.abs(dx) + Math.abs(dz) > 0.0001) {
        p.mesh.rotation.y = Math.atan2(dx, dz);
      }
      p.mesh.position.set(x, p.baseY, z);
      // walk cycle
      const swing = Math.sin(ph * 5) * 0.55;
      p.legL.rotation.x = swing;
      p.legR.rotation.x = -swing;
      p.armL.rotation.x = -swing * 0.6;
      p.armR.rotation.x = swing * 0.6;
      p.armL.rotation.z = 0.6 + Math.sin(ph * 2) * 0.05;
      p.armR.rotation.z = -0.6 - Math.sin(ph * 2) * 0.05;
      p.mesh.position.y = p.baseY + Math.abs(Math.sin(ph * 5)) * 0.015;
    } else if (p.type === 'idle') {
      p.mesh.position.set(p.baseX, p.baseY, p.baseZ);
      p.mesh.rotation.y = p.facing + Math.sin(ph * 0.6) * 0.15;
      p.armL.rotation.z = 0.55 + Math.sin(ph * 1.2) * 0.08;
      p.armR.rotation.z = -0.55 - Math.sin(ph * 1.2 + 0.5) * 0.08;
      p.armL.rotation.x = 0;
      p.armR.rotation.x = 0;
      p.legL.rotation.x = 0;
      p.legR.rotation.x = 0;
      p.head.rotation.y = Math.sin(ph * 0.8) * 0.2;
      p.head.position.y = 0.72 + Math.sin(ph * 1.5) * 0.005;
    } else if (p.type === 'fisher') {
      p.mesh.position.set(p.baseX, p.baseY, p.baseZ);
      p.mesh.rotation.y = p.facing;
      // gentle bob and arm motion like fishing
      p.mesh.position.y = p.baseY + Math.sin(ph * 1.2) * 0.01;
      p.armR.rotation.z = -0.2 + Math.sin(ph * 1.5) * 0.15;
      p.armR.rotation.x = -0.8;
      p.armL.rotation.z = 0.4;
      p.armL.rotation.x = -0.3;
      p.legL.rotation.x = 0;
      p.legR.rotation.x = 0;
    } else if (p.type === 'sweeper') {
      p.mesh.position.set(p.baseX + Math.sin(ph * 0.8) * 0.25, p.baseY, p.baseZ);
      p.mesh.rotation.y = p.facing + Math.sin(ph * 0.8) * 0.1;
      const sweep = Math.sin(ph * 2.2);
      p.armL.rotation.z = 0.8 + sweep * 0.25;
      p.armR.rotation.z = -0.2 + sweep * 0.25;
      p.armL.rotation.x = -0.5;
      p.armR.rotation.x = -0.5;
      p.legL.rotation.x = Math.sin(ph * 0.8) * 0.1;
      p.legR.rotation.x = -Math.sin(ph * 0.8) * 0.1;
    }
  });

  // Clouds
  clouds.forEach((c) => {
    c.angle += c.speed * dt * 0.02;
    c.mesh.position.x = Math.cos(c.angle) * c.radius;
    c.mesh.position.z = Math.sin(c.angle) * c.radius;
    c.mesh.position.y = c.y + Math.sin(t * 0.2 + c.angle) * 0.3;
  });

  // Petals
  petals.forEach((p) => {
    p.mesh.position.y -= p.speed * dt;
    p.mesh.position.x += Math.sin(t * 0.8 + p.phase) * p.drift * dt;
    p.mesh.position.z += Math.cos(t * 0.6 + p.phase) * p.drift * dt * 0.6;
    p.mesh.rotation.x += p.rotSpeed.x * dt;
    p.mesh.rotation.y += p.rotSpeed.y * dt;
    p.mesh.rotation.z += p.rotSpeed.z * dt;
    if (p.mesh.position.y < 0.4) {
      p.mesh.position.y = rand(5, 9);
      p.mesh.position.x = rand(-12, 12);
      p.mesh.position.z = rand(-12, 12);
    }
  });

  // Smoke
  smokePuffs.forEach((s, i) => {
    const p = (t * s.speed + s.phase) % 1;
    s.mesh.position.y = 0.75 + p * 1.4;
    s.mesh.position.x = 1.4 + Math.sin(t * 0.8 + i) * 0.08 + s.drift * p;
    s.mesh.position.z = 0.15 + Math.cos(t * 0.6 + i * 0.5) * 0.05;
    const scale = 0.6 + p * 1.8;
    s.mesh.scale.setScalar(scale);
    s.mesh.material.opacity = (1 - p) * 0.25;
  });

  // Birds
  birds.forEach((b) => {
    b.angle += b.speed * dt * 0.15;
    b.mesh.position.x = Math.cos(b.angle) * b.radius;
    b.mesh.position.z = Math.sin(b.angle) * b.radius;
    b.mesh.position.y = b.y + Math.sin(t * 0.6 + b.phase) * 0.6;
    b.mesh.rotation.y = -b.angle + Math.PI / 2;
    const flap = Math.sin(t * b.flapSpeed + b.phase) * 0.45;
    b.wingL.rotation.z = flap;
    b.wingR.rotation.z = -flap;
  });

  // Lantern gentle sway
  lanternGroup.children.forEach((post, i) => {
    post.rotation.z = Math.sin(t * 0.8 + i * 0.7) * 0.003;
  });

  // Mode transition
  updateModeTransition(dt);

  // Cinematic tour
  if (tourActive) {
    tourAngle += dt * 0.12;
    const radius = 22 + Math.sin(t * 0.18) * 2;
    const height = 12 + Math.sin(t * 0.25) * 2.5;
    camera.position.x = Math.cos(tourAngle) * radius;
    camera.position.z = Math.sin(tourAngle) * radius;
    camera.position.y = height;
    controls.target.set(Math.sin(t * 0.15) * 1.5, 1.4, Math.cos(t * 0.12) * 1.2);
  }

  controls.update();
  renderer.render(scene, camera);
}

// ---------- Resize ----------
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ---------- Intro camera easing ----------
function introCamera() {
  const start = { x: 28, y: 22, z: 28 };
  const end = { x: 18, y: 13, z: 18 };
  const duration = 2400;
  const t0 = performance.now();
  camera.position.set(start.x, start.y, start.z);
  controls.enabled = false;

  function step(now) {
    const p = Math.min((now - t0) / duration, 1);
    // ease out cubic
    const e = 1 - Math.pow(1 - p, 3);
    camera.position.set(
      lerp(start.x, end.x, e),
      lerp(start.y, end.y, e),
      lerp(start.z, end.z, e)
    );
    controls.target.set(0, 1.5, 0);
    controls.update();
    if (p < 1) {
      requestAnimationFrame(step);
    } else {
      controls.enabled = true;
    }
  }
  requestAnimationFrame(step);
}

// Start
applyMode('golden');
introCamera();
animate();
