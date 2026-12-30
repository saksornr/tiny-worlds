import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/**
 * THE MINIATURE AMERICAN CITY — Savannah, Georgia
 * A procedural 3D diorama built with Three.js.
 * Landmarks & local character: Forsyth Park fountain, live oaks with Spanish moss,
 * historic squares, River Street cobblestones & factors' walk, City Hall gold dome,
 * cathedral spire, riverfront, streetcar/trolley, and southern golden light.
 */

// --------------------------------------------------
// RENDERER / SCENE / CAMERA
// --------------------------------------------------
const canvas = document.getElementById('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.setClearColor(0xdbe9d8, 1);

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0xe6efe0, 0.0065);

const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 220);
camera.position.set(34, 26, 34);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.target.set(0, 2.5, 0);
controls.minDistance = 18;
controls.maxDistance = 78;
controls.maxPolarAngle = Math.PI / 2.12;
controls.minPolarAngle = Math.PI / 5.5;
controls.enablePan = true;
controls.panSpeed = 0.7;
controls.rotateSpeed = 0.7;
controls.zoomSpeed = 0.7;

// --------------------------------------------------
// STATE / PALETTES
// --------------------------------------------------
const state = {
  mode: 'golden', // 'golden' | 'night'
  targetMode: 'golden',
  blend: 0, // 0 = golden, 1 = night
  time: 0,
};

const palettes = {
  golden: {
    sky: 0xdcebdd,
    fog: 0xe6efe2,
    sunColor: 0xfff2d6,
    sunIntensity: 2.6,
    sunPos: new THREE.Vector3(35, 45, 25),
    hemiSky: 0xfff3d9,
    hemiGround: 0x8a9a7a,
    hemiIntensity: 0.75,
    ambient: 0xfff6e8,
    ambientIntensity: 0.25,
    exposure: 1.08,
    water: 0x7fb0c2,
    waterEmissive: 0x000000,
    windowEmissive: 0x000000,
    lampEmissive: 0x000000,
    lampLight: 0,
  },
  night: {
    sky: 0x182433,
    fog: 0x1a2633,
    sunColor: 0x8fb6ff,
    sunIntensity: 0.55,
    sunPos: new THREE.Vector3(-20, 35, -15),
    hemiSky: 0x6a8cc0,
    hemiGround: 0x1a1f1a,
    hemiIntensity: 0.35,
    ambient: 0x6f8fc0,
    ambientIntensity: 0.12,
    exposure: 1.25,
    water: 0x2f5f7a,
    waterEmissive: 0x0a1a22,
    windowEmissive: 0xffd37a,
    lampEmissive: 0xffcc66,
    lampLight: 1.8,
  }
};

// --------------------------------------------------
// LIGHTS
// --------------------------------------------------
const ambient = new THREE.AmbientLight(palettes.golden.ambient, palettes.golden.ambientIntensity);
scene.add(ambient);

const hemi = new THREE.HemisphereLight(palettes.golden.hemiSky, palettes.golden.hemiGround, palettes.golden.hemiIntensity);
scene.add(hemi);

const sun = new THREE.DirectionalLight(palettes.golden.sunColor, palettes.golden.sunIntensity);
sun.position.copy(palettes.golden.sunPos);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
const d = 55;
sun.shadow.camera.left = -d;
sun.shadow.camera.right = d;
sun.shadow.camera.top = d;
sun.shadow.camera.bottom = -d;
sun.shadow.camera.near = 1;
sun.shadow.camera.far = 140;
sun.shadow.bias = -0.0005;
sun.shadow.normalBias = 0.02;
scene.add(sun);
scene.add(sun.target);

// A soft fill from opposite side
const fill = new THREE.DirectionalLight(0xc9d8ff, 0.35);
fill.position.set(-30, 25, -20);
scene.add(fill);

// --------------------------------------------------
// UTILITIES
// --------------------------------------------------
const rand = (a = 0, b = 1) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;

// Shared material cache: dramatically reduces draw calls after static batching
const matCache = new Map();
function mat(color, opts = {}) {
  const key = `${color}|${JSON.stringify(opts)}`;
  if (matCache.has(key)) return matCache.get(key);
  const m = new THREE.MeshStandardMaterial({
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
  matCache.set(key, m);
  return m;
}

// Dedicated shared materials that are animated at night
const windowGlassCache = new Map();
function windowGlass(color = 0xf7f1d8) {
  if (!windowGlassCache.has(color)) {
    windowGlassCache.set(color, new THREE.MeshStandardMaterial({
      color, roughness: 0.25, metalness: 0.1, emissive: 0x000000,
    }));
  }
  return windowGlassCache.get(color);
}
const lampGlassMat = new THREE.MeshStandardMaterial({
  color: 0xfff2c9, emissive: 0xffcc66, emissiveIntensity: 0,
  roughness: 0.3, transparent: true, opacity: 0.9,
});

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

function sphere(r, seg, material) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, seg, seg), material);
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

// --------------------------------------------------
// GROUPS
// --------------------------------------------------
const world = new THREE.Group();
scene.add(world);

const groundGroup = new THREE.Group();
const waterGroup = new THREE.Group();
const roadGroup = new THREE.Group();
const buildingGroup = new THREE.Group();
const treeGroup = new THREE.Group();
const propGroup = new THREE.Group();
const peopleGroup = new THREE.Group();
const vehicleGroup = new THREE.Group();
const fxGroup = new THREE.Group();
world.add(groundGroup, waterGroup, roadGroup, buildingGroup, treeGroup, propGroup, peopleGroup, vehicleGroup, fxGroup);

// Animated registries
const mossInstances = [];
let mossMesh = null;
const _mossDummy = new THREE.Object3D();

function addMoss(treeGroup, lx, ly, lz, sx, sy, sz, rx, rz) {
  mossInstances.push({
    x: treeGroup.position.x + lx,
    y: ly,
    z: treeGroup.position.z + lz,
    sx, sy, sz,
    rx, rz,
    phase: rand(0, Math.PI * 2),
    amp: rand(0.03, 0.09),
  });
}

function buildMossInstances() {
  const geo = new THREE.BoxGeometry(1, 1, 1);
  const material = mat(0x9aab8a, { roughness: 1, transparent: true, opacity: 0.78 });
  mossMesh = new THREE.InstancedMesh(geo, material, mossInstances.length);
  mossMesh.castShadow = false;
  mossMesh.receiveShadow = false;
  mossMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  treeGroup.add(mossMesh);
  updateMossInstances(0);
}

function updateMossInstances(t) {
  if (!mossMesh) return;
  for (let i = 0; i < mossInstances.length; i++) {
    const m = mossInstances[i];
    _mossDummy.position.set(m.x, m.y, m.z);
    _mossDummy.scale.set(m.sx, m.sy, m.sz);
    _mossDummy.rotation.set(
      m.rx + Math.cos(t * 0.6 + m.phase) * m.amp * 0.7,
      0,
      m.rz + Math.sin(t * 0.8 + m.phase) * m.amp
    );
    _mossDummy.updateMatrix();
    mossMesh.setMatrixAt(i, _mossDummy.matrix);
  }
  mossMesh.instanceMatrix.needsUpdate = true;
}
const vehicles = [];
const people = [];
const boats = [];
const birds = [];
const clouds = [];
const fountainJets = [];
const windowLights = [];
const streetLamps = [];
const blinkingLights = [];

// --------------------------------------------------
// GROUND / BASE PLATFORM (diorama table)
// --------------------------------------------------
function buildGround() {
  // Main grassy platform (Forsyth side / inland)
  const grassMat = mat(0x8faf72, { roughness: 1 });
  const grass = box(70, 2.2, 52, grassMat);
  grass.position.set(-4, -1.1, 2);
  grass.receiveShadow = true;
  groundGroup.add(grass);

  // Slightly raised park lawn
  const parkMat = mat(0x93b57a, { roughness: 1 });
  const park = box(28, 0.35, 22, parkMat);
  park.position.set(-20, 0.18, 10);
  park.receiveShadow = true;
  groundGroup.add(park);

  // Historic district paved base
  const paveMat = mat(0xd8ccb8, { roughness: 0.95 });
  const district = box(34, 0.25, 36, paveMat);
  district.position.set(8, 0.13, 2);
  district.receiveShadow = true;
  groundGroup.add(district);

  // Riverfront cobble strip (River Street)
  const cobbleMat = mat(0xb9a89a, { roughness: 1 });
  const cobble = box(70, 0.28, 8, cobbleMat);
  cobble.position.set(-4, 0.14, -19.5);
  cobble.receiveShadow = true;
  groundGroup.add(cobble);

  // River bank / edge
  const bankMat = mat(0x9a8d7a, { roughness: 1 });
  const bank = box(70, 1.2, 3, bankMat);
  bank.position.set(-4, -0.6, -24.2);
  bank.receiveShadow = true;
  groundGroup.add(bank);

  // Water bed
  const waterBed = box(78, 1.2, 14, mat(0x6d8f88, { roughness: 1 }));
  waterBed.position.set(-4, -1.1, -32);
  waterBed.receiveShadow = true;
  groundGroup.add(waterBed);

  // Diorama pedestal edges (like a model on a table)
  const sideMat = mat(0xcdbfa8, { roughness: 0.9 });
  const frontLip = box(78, 1.4, 1.2, sideMat);
  frontLip.position.set(-4, -1.5, 28.4);
  groundGroup.add(frontLip);
  const backLip = box(78, 1.4, 1.2, sideMat);
  backLip.position.set(-4, -1.5, -39.4);
  groundGroup.add(backLip);
  const leftLip = box(1.2, 1.4, 69, sideMat);
  leftLip.position.set(-43.4, -1.5, -5.5);
  groundGroup.add(leftLip);
  const rightLip = box(1.2, 1.4, 69, sideMat);
  rightLip.position.set(35.4, -1.5, -5.5);
  groundGroup.add(rightLip);

  // Ground topper base
  const baseMat = mat(0xd9cdb8, { roughness: 0.95 });
  const base = box(80, 0.8, 70, baseMat);
  base.position.set(-4, -2.1, -5.5);
  base.receiveShadow = true;
  groundGroup.add(base);

  // Little dirt patches and garden beds in park
  for (let i = 0; i < 18; i++) {
    const patch = new THREE.Mesh(
      new THREE.CircleGeometry(rand(0.6, 1.8), 8),
      mat(pick([0x7f9a67, 0x88a36f, 0x759060, 0xa7b98a]), { roughness: 1 })
    );
    patch.rotation.x = -Math.PI / 2;
    patch.position.set(rand(-30, -10), 0.37, rand(2, 18));
    patch.receiveShadow = true;
    groundGroup.add(patch);
  }

  // Flower beds around fountain
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2;
    const r = rand(2.2, 3.2);
    const flower = box(0.18, 0.18, 0.18, mat(pick([0xf2a7c2, 0xf4d06a, 0xf0f0e8, 0xd98ab0, 0xffc4a8]), { roughness: 0.9 }));
    flower.position.set(-20 + Math.cos(a) * r, 0.45, 10 + Math.sin(a) * r);
    flower.rotation.y = rand(0, Math.PI);
    flower.castShadow = true;
    groundGroup.add(flower);
  }
}

// --------------------------------------------------
// WATER (Savannah River)
// --------------------------------------------------
let waterMesh;
function buildWater() {
  const waterGeo = new THREE.PlaneGeometry(74, 12, 40, 12);
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x7fb0c2,
    roughness: 0.25,
    metalness: 0.15,
    transparent: true,
    opacity: 0.88,
    emissive: 0x000000,
  });
  waterMesh = new THREE.Mesh(waterGeo, waterMat);
  waterMesh.rotation.x = -Math.PI / 2;
  waterMesh.position.set(-4, 0.05, -32);
  waterMesh.receiveShadow = true;
  waterGroup.add(waterMesh);

  // subtle shoreline foam strips
  for (let i = 0; i < 18; i++) {
    const foam = new THREE.Mesh(
      new THREE.BoxGeometry(rand(2, 5), 0.04, rand(0.15, 0.35)),
      mat(0xe8f3f5, { roughness: 0.5, transparent: true, opacity: 0.45 })
    );
    foam.position.set(rand(-35, 28), 0.08, -26.4 + rand(-0.6, 0.6));
    foam.rotation.y = rand(-0.2, 0.2);
    waterGroup.add(foam);
  }
}

function animateWater(t) {
  if (!waterMesh) return;
  const pos = waterMesh.geometry.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const wave = Math.sin(x * 0.35 + t * 0.8) * 0.08 + Math.cos(y * 0.8 + t * 0.6) * 0.05;
    pos.setZ(i, wave);
  }
  pos.needsUpdate = true;
  waterMesh.geometry.computeVertexNormals();
}

// --------------------------------------------------
// ROADS / PATHS
// --------------------------------------------------
function buildRoads() {
  const asphalt = mat(0x8a8884, { roughness: 0.95 });
  const asphaltDark = mat(0x7a7875, { roughness: 0.98 });
  const pathMat = mat(0xd7cdb8, { roughness: 1 });
  const lineMat = mat(0xe8e0c8, { roughness: 0.8 });

  // Main north-south boulevard (Bull St inspired) through park and district
  const bull = box(5.2, 0.08, 52, asphalt);
  bull.position.set(-8, 0.28, 2);
  bull.receiveShadow = true;
  roadGroup.add(bull);

  // East-west cross street (Bay St inspired) near riverfront
  const bay = box(58, 0.08, 4.6, asphalt);
  bay.position.set(0, 0.28, -10);
  bay.receiveShadow = true;
  roadGroup.add(bay);

  // East-west street through district
  const liberty = box(44, 0.08, 4.2, asphaltDark);
  liberty.position.set(2, 0.28, 6);
  liberty.receiveShadow = true;
  roadGroup.add(liberty);

  // River Street lane (cobblestone-adjacent, narrower)
  const riverSt = box(64, 0.09, 3.4, mat(0xa89a8a, { roughness: 1 }));
  riverSt.position.set(-2, 0.29, -17);
  riverSt.receiveShadow = true;
  roadGroup.add(riverSt);

  // Park paths (Forsyth)
  const path1 = box(2.2, 0.06, 18, pathMat);
  path1.position.set(-20, 0.39, 10);
  roadGroup.add(path1);
  const path2 = box(20, 0.06, 2.2, pathMat);
  path2.position.set(-20, 0.39, 10);
  roadGroup.add(path2);
  const pathDiag1 = box(2, 0.06, 16, pathMat);
  pathDiag1.position.set(-20, 0.39, 10);
  pathDiag1.rotation.y = Math.PI / 4;
  roadGroup.add(pathDiag1);
  const pathDiag2 = box(2, 0.06, 16, pathMat);
  pathDiag2.position.set(-20, 0.39, 10);
  pathDiag2.rotation.y = -Math.PI / 4;
  roadGroup.add(pathDiag2);

  // Fountain plaza circle
  const plaza = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.2, 0.1, 32), mat(0xd9cfbe, { roughness: 0.95 }));
  plaza.position.set(-20, 0.4, 10);
  plaza.receiveShadow = true;
  roadGroup.add(plaza);
  const plazaRing = new THREE.Mesh(new THREE.RingGeometry(3.8, 4.2, 40), mat(0xcfc2ad, { roughness: 1 }));
  plazaRing.rotation.x = -Math.PI / 2;
  plazaRing.position.set(-20, 0.46, 10);
  roadGroup.add(plazaRing);

  // A small square in historic district (Chippewa-style)
  const squareBase = box(8, 0.07, 8, mat(0xb9ccaa, { roughness: 1 }));
  squareBase.position.set(8, 0.3, 6);
  roadGroup.add(squareBase);
  const squarePath = box(7.5, 0.08, 1.2, pathMat);
  squarePath.position.set(8, 0.33, 6);
  roadGroup.add(squarePath);
  const squarePath2 = box(1.2, 0.08, 7.5, pathMat);
  squarePath2.position.set(8, 0.33, 6);
  roadGroup.add(squarePath2);

  // Road markings (dashed center lines)
  for (let z = -22; z < 26; z += 2.2) {
    const dash = box(0.18, 0.02, 0.9, lineMat);
    dash.position.set(-8, 0.34, z);
    roadGroup.add(dash);
  }
  for (let x = -26; x < 26; x += 2.4) {
    const dash = box(0.9, 0.02, 0.16, lineMat);
    dash.position.set(x, 0.34, -10);
    roadGroup.add(dash);
  }
  for (let x = -16; x < 22; x += 2.2) {
    const dash = box(0.8, 0.02, 0.14, lineMat);
    dash.position.set(x, 0.34, 6);
    roadGroup.add(dash);
  }

  // Crosswalks
  function crosswalk(cx, cz, dir = 'z', count = 5) {
    for (let i = 0; i < count; i++) {
      const stripe = dir === 'z'
        ? box(0.35, 0.02, 1.6, mat(0xefe8d8, { roughness: 0.8 }))
        : box(1.6, 0.02, 0.35, mat(0xefe8d8, { roughness: 0.8 }));
      stripe.position.set(cx + (dir === 'x' ? 0 : (i - (count - 1) / 2) * 0.55), 0.34, cz + (dir === 'z' ? 0 : (i - (count - 1) / 2) * 0.55));
      roadGroup.add(stripe);
    }
  }
  crosswalk(-8, -6.8, 'x', 6);
  crosswalk(-8, -13.2, 'x', 6);
  crosswalk(-4.2, -10, 'z', 5);
  crosswalk(-11.8, -10, 'z', 5);
  crosswalk(-8, 2.5, 'x', 6);
}

// --------------------------------------------------
// BUILDINGS
// --------------------------------------------------
function makeWindow(x, y, z, w, h, parent, color = 0xf7f1d8) {
  const frame = box(w + 0.08, h + 0.08, 0.06, mat(0xe8e0d5, { roughness: 0.8 }));
  frame.position.set(x, y, z);
  parent.add(frame);
  const glass = box(w, h, 0.07, windowGlass(color));
  glass.position.set(x, y, z);
  glass.userData.isWindow = true;
  parent.add(glass);
  windowLights.push(glass);

  // cross bars
  const vBar = box(0.03, h, 0.08, mat(0xf0ebe2, { roughness: 0.7 }));
  vBar.position.set(x, y, z);
  parent.add(vBar);
  const hBar = box(w, 0.03, 0.08, mat(0xf0ebe2, { roughness: 0.7 }));
  hBar.position.set(x, y, z);
  parent.add(hBar);
  return glass;
}

function makeShutteredWindow(x, y, z, w, h, parent, shutterColor = 0x355a4a) {
  makeWindow(x, y, z, w, h, parent);
  const shutterW = w * 0.35;
  const sl = box(shutterW, h + 0.1, 0.06, mat(shutterColor, { roughness: 0.85 }));
  sl.position.set(x - w / 2 - shutterW / 2 - 0.03, y, z);
  parent.add(sl);
  const sr = box(shutterW, h + 0.1, 0.06, mat(shutterColor, { roughness: 0.85 }));
  sr.position.set(x + w / 2 + shutterW / 2 + 0.03, y, z);
  parent.add(sr);
}

function makeDoor(x, y, z, w, h, parent, doorColor = 0x5a3a2a) {
  const door = box(w, h, 0.1, mat(doorColor, { roughness: 0.75 }));
  door.position.set(x, y, z);
  parent.add(door);
  const knob = sphere(0.04, 8, mat(0xd4b56a, { roughness: 0.3, metalness: 0.6 }));
  knob.position.set(x + w * 0.25, y, z + 0.07);
  parent.add(knob);
  // transom
  const transom = box(w, 0.25, 0.08, windowGlass(0xf2ecd8));
  transom.position.set(x, y + h / 2 + 0.18, z);
  transom.userData.isWindow = true;
  parent.add(transom);
  windowLights.push(transom);
}

function makeStoop(x, y, z, w, d, h, parent) {
  const steps = box(w, h, d, mat(0xd8ccb8, { roughness: 0.95 }));
  steps.position.set(x, y, z);
  steps.receiveShadow = true;
  steps.castShadow = true;
  parent.add(steps);
  // tiny railings
  for (const side of [-1, 1]) {
    const post = cyl(0.04, 0.04, 0.7, 8, mat(0x3a3a3a, { roughness: 0.5, metalness: 0.4 }));
    post.position.set(x + side * (w / 2 - 0.1), y + h / 2 + 0.35, z + d / 2 - 0.1);
    parent.add(post);
  }
}

function makeChimney(parent, x, y, z) {
  const chimney = box(0.45, 1.0, 0.45, mat(0xb46a5a, { roughness: 0.95 }));
  chimney.position.set(x, y, z);
  chimney.castShadow = true;
  parent.add(chimney);
  const cap = box(0.6, 0.12, 0.6, mat(0x9a5a4a, { roughness: 0.9 }));
  cap.position.set(x, y + 0.52, z);
  parent.add(cap);
}

function makeTownhouse(opts) {
  const {
    x, z, w = 2.2, d = 2.2, h = 3.2, color = 0xe8d7c4,
    roofColor = 0x7a5a52, shutterColor = 0x3a5a4a, doorColor = 0x5a3a2a,
    rot = 0, stories = 2, steps = true
  } = opts;

  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = rot;

  // body
  const body = box(w, h, d, mat(color, { roughness: 0.9 }));
  body.position.y = h / 2 + 0.25;
  g.add(body);

  // cornice
  const cornice = box(w + 0.2, 0.15, d + 0.2, mat(0xf2ebe2, { roughness: 0.8 }));
  cornice.position.y = h + 0.28;
  g.add(cornice);

  // roof (flat-ish Savannah style with slight pitch look via a cap)
  const roof = box(w + 0.25, 0.25, d + 0.25, mat(roofColor, { roughness: 0.95 }));
  roof.position.y = h + 0.48;
  g.add(roof);
  // tiny roof parapet / ridge detail
  const ridge = box(w * 0.5, 0.18, d * 0.4, mat(roofColor, { roughness: 0.95 }));
  ridge.position.y = h + 0.68;
  g.add(ridge);

  // front face faces +z
  const frontZ = d / 2 + 0.01;
  const backZ = -d / 2 - 0.01;

  // door
  makeDoor(0, 0.85, frontZ, 0.55, 1.0, g, doorColor);
  if (steps) makeStoop(0, 0.18, frontZ + 0.35, 0.9, 0.7, 0.22, g);

  // windows per story
  const floors = stories;
  for (let f = 0; f < floors; f++) {
    const wy = 1.1 + f * 1.25;
    if (f === 0) {
      // ground floor: windows on sides of door
      makeShutteredWindow(-w * 0.28, wy, frontZ, 0.45, 0.7, g, shutterColor);
      makeShutteredWindow(w * 0.28, wy, frontZ, 0.45, 0.7, g, shutterColor);
    } else {
      // upper floors: 3 windows
      for (let i = -1; i <= 1; i++) {
        makeShutteredWindow(i * (w * 0.28), wy, frontZ, 0.42, 0.65, g, shutterColor);
      }
    }
  }

  // back windows (simpler)
  for (let f = 0; f < floors; f++) {
    const wy = 1.1 + f * 1.25;
    for (let i = -1; i <= 1; i += 2) {
      makeWindow(i * (w * 0.25), wy, backZ, 0.4, 0.6, g);
    }
  }

  // side windows
  for (const side of [-1, 1]) {
    const sx = side * (w / 2 + 0.01);
    for (let f = 0; f < floors; f++) {
      const wy = 1.1 + f * 1.25;
      const win = box(0.06, 0.6, 0.4, windowGlass(0xf5efd8));
      win.position.set(sx, wy, 0);
      win.userData.isWindow = true;
      g.add(win);
      windowLights.push(win);
    }
  }

  // chimney
  if (Math.random() > 0.4) makeChimney(g, rand(-w * 0.25, w * 0.25), h + 0.9, rand(-d * 0.2, d * 0.2));

  buildingGroup.add(g);
  return g;
}

function makeShop(opts) {
  const { x, z, w = 3, d = 2.6, h = 2.8, color = 0xc9a88a, awningColor = 0x8a5a4a, rot = 0, sign = null } = opts;
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = rot;

  const body = box(w, h, d, mat(color, { roughness: 0.92 }));
  body.position.y = h / 2 + 0.25;
  g.add(body);

  const roof = box(w + 0.2, 0.25, d + 0.2, mat(0x6f5a52, { roughness: 0.95 }));
  roof.position.y = h + 0.45;
  g.add(roof);

  // big front windows
  const frontZ = d / 2 + 0.01;
  const win = box(w * 0.65, 1.1, 0.08, windowGlass(0xdff0f4));
  win.position.set(0, 1.1, frontZ);
  win.userData.isWindow = true;
  g.add(win);
  windowLights.push(win);
  const frame = box(w * 0.65 + 0.1, 1.1 + 0.1, 0.05, mat(0xf0e8dc, { roughness: 0.7 }));
  frame.position.set(0, 1.1, frontZ - 0.01);
  g.add(frame);

  // door
  makeDoor(-w * 0.32, 0.8, frontZ, 0.5, 1.0, g, 0x5a6a5a);

  // awning
  const awning = box(w + 0.3, 0.12, 0.9, mat(awningColor, { roughness: 0.85 }));
  awning.position.set(0, 1.85, frontZ + 0.4);
  awning.rotation.x = 0.18;
  g.add(awning);
  // awning stripes (small)
  for (let i = -3; i <= 3; i++) {
    const stripe = box(0.18, 0.13, 0.92, mat(i % 2 === 0 ? awningColor : 0xf2eadc, { roughness: 0.85 }));
    stripe.position.set(i * (w / 7), 1.85, frontZ + 0.4);
    stripe.rotation.x = 0.18;
    g.add(stripe);
  }

  // sign board
  if (sign) {
    const board = box(Math.min(w, 2.6), 0.45, 0.08, mat(0x4a5a4a, { roughness: 0.8 }));
    board.position.set(0, 2.45, frontZ + 0.05);
    g.add(board);
    const signText = makeSignTexture(sign, '#f5ecd8', '#4a5a4a');
    const signMat = new THREE.SpriteMaterial({ map: signText, transparent: true, depthWrite: false });
    const sprite = new THREE.Sprite(signMat);
    sprite.scale.set(2.2, 0.55, 1);
    sprite.position.set(0, 2.45, frontZ + 0.15);
    g.add(sprite);
  }

  // side windows
  for (const side of [-1, 1]) {
    const win2 = box(0.06, 0.6, 0.5, windowGlass(0xf2ead8));
    win2.position.set(side * (w / 2 + 0.01), 1.8, 0);
    win2.userData.isWindow = true;
    g.add(win2);
    windowLights.push(win2);
  }

  buildingGroup.add(g);
  return g;
}

function makeSignTexture(text, fg = '#f5ecd8', bg = '#4a5a4a') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, c.width, c.height);
  // subtle border
  ctx.strokeStyle = 'rgba(255,255,255,0.25)';
  ctx.lineWidth = 6;
  ctx.strokeRect(10, 10, c.width - 20, c.height - 20);
  ctx.fillStyle = fg;
  ctx.font = 'bold 52px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, c.width / 2, c.height / 2 + 2);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeLabelSprite(text, opts = {}) {
  const { fontSize = 42, fg = '#3f3a2f', bg = 'rgba(250,246,238,0.92)', pad = 20, scale = [2.8, 0.8, 1] } = opts;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 160;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, c.width, c.height);
  // rounded bg
  const r = 28;
  const x = 20, y = 20, w = c.width - 40, h = c.height - 40;
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(80,70,50,0.15)';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.fillStyle = fg;
  ctx.font = `600 ${fontSize}px Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, c.width / 2, c.height / 2 + 2);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
  sp.scale.set(scale[0], scale[1], scale[2]);
  return sp;
}

// --------------------------------------------------
// LANDMARKS
// --------------------------------------------------
function buildForsythFountain() {
  const g = new THREE.Group();
  g.position.set(-20, 0.45, 10);

  const stone = mat(0xe8e1d5, { roughness: 0.85 });
  const stone2 = mat(0xded5c6, { roughness: 0.9 });
  const waterMat = new THREE.MeshStandardMaterial({ color: 0xa9d7e8, roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.85 });

  // base pool
  const poolBase = cyl(2.6, 2.8, 0.35, 24, stone2);
  poolBase.position.y = 0.1;
  g.add(poolBase);
  const poolWater = cyl(2.25, 2.25, 0.22, 24, waterMat);
  poolWater.position.y = 0.22;
  g.add(poolWater);
  const rim = cyl(2.65, 2.65, 0.1, 24, stone);
  rim.position.y = 0.32;
  g.add(rim);

  // second tier
  const tier2 = cyl(1.3, 1.5, 0.3, 20, stone);
  tier2.position.y = 0.55;
  g.add(tier2);
  const bowl2 = cyl(1.15, 1.15, 0.16, 20, waterMat);
  bowl2.position.y = 0.68;
  g.add(bowl2);

  // pedestal
  const pedestal = cyl(0.45, 0.6, 1.2, 16, stone);
  pedestal.position.y = 1.2;
  g.add(pedestal);

  // top bowl
  const tier3 = cyl(0.7, 0.85, 0.2, 16, stone);
  tier3.position.y = 1.85;
  g.add(tier3);
  const bowl3 = cyl(0.58, 0.58, 0.1, 16, waterMat);
  bowl3.position.y = 1.92;
  g.add(bowl3);

  // statue/finial
  const figure = cyl(0.12, 0.2, 0.8, 10, mat(0xded7cc, { roughness: 0.7 }));
  figure.position.y = 2.45;
  g.add(figure);
  const head = sphere(0.16, 10, mat(0xded7cc, { roughness: 0.7 }));
  head.position.y = 2.95;
  g.add(head);
  const arm = box(0.55, 0.08, 0.08, mat(0xded7cc, { roughness: 0.7 }));
  arm.position.set(0, 2.6, 0);
  g.add(arm);
  const finial = sphere(0.1, 8, mat(0xded7cc, { roughness: 0.7 }));
  finial.position.y = 3.2;
  g.add(finial);

  // water jets (animated)
  const jetMat = mat(0xcfeaf2, { roughness: 0.1, transparent: true, opacity: 0.7 });
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const jet = cyl(0.04, 0.015, 0.9, 6, jetMat);
    jet.position.set(Math.cos(a) * 0.95, 1.2, Math.sin(a) * 0.95);
    jet.rotation.z = Math.cos(a) * 0.45;
    jet.rotation.x = Math.sin(a) * 0.45;
    jet.userData.baseY = 1.2;
    jet.userData.phase = i * 0.4;
    jet.userData.dynamic = true;
    g.add(jet);
    fountainJets.push(jet);
  }
  // top spray
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const jet = cyl(0.03, 0.01, 0.55, 6, jetMat);
    jet.position.set(Math.cos(a) * 0.35, 2.25, Math.sin(a) * 0.35);
    jet.rotation.z = Math.cos(a) * 0.6;
    jet.rotation.x = Math.sin(a) * 0.6;
    jet.userData.baseY = 2.25;
    jet.userData.phase = i * 0.7;
    jet.userData.dynamic = true;
    g.add(jet);
    fountainJets.push(jet);
  }

  // small plaque label
  const label = makeLabelSprite('Forsyth Fountain', { scale: [2.4, 0.7, 1], fontSize: 40 });
  label.position.set(0, 4.1, 0);
  g.add(label);

  propGroup.add(g);
}

function buildCityHall() {
  // Savannah City Hall inspired - building with gold dome near riverfront
  const g = new THREE.Group();
  g.position.set(18, 0.25, -12);

  const stone = mat(0xdccfb8, { roughness: 0.85 });
  const trim = mat(0xefe6d6, { roughness: 0.8 });
  const dark = mat(0x7a6a5a, { roughness: 0.8 });

  // base
  const base = box(5.5, 4.2, 4.2, stone);
  base.position.y = 2.1;
  g.add(base);

  // mid section
  const mid = box(4.2, 1.8, 3.4, stone);
  mid.position.y = 5.1;
  g.add(mid);

  // clock/drum
  const drum = cyl(1.3, 1.5, 1.4, 12, trim);
  drum.position.y = 6.6;
  g.add(drum);

  // clock faces
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const face = new THREE.Mesh(new THREE.CircleGeometry(0.55, 16), mat(0xf7f2e6, { roughness: 0.5 }));
    face.position.set(Math.cos(a) * 1.32, 6.6, Math.sin(a) * 1.32);
    face.rotation.y = -a + Math.PI / 2;
    g.add(face);
    // hands
    const hand = box(0.06, 0.35, 0.02, mat(0x3a3a3a, { roughness: 0.5 }));
    hand.position.set(Math.cos(a) * 1.34, 6.75, Math.sin(a) * 1.34);
    hand.rotation.y = -a + Math.PI / 2;
    g.add(hand);
    const hand2 = box(0.05, 0.25, 0.02, mat(0x3a3a3a, { roughness: 0.5 }));
    hand2.position.set(Math.cos(a) * 1.34, 6.55, Math.sin(a) * 1.34);
    hand2.rotation.y = -a + Math.PI / 2;
    hand2.rotation.z = 0.6;
    g.add(hand2);
  }

  // GOLD DOME (iconic)
  const domeMat = new THREE.MeshStandardMaterial({ color: 0xd8b45a, roughness: 0.25, metalness: 0.55, emissive: 0x332200, emissiveIntensity: 0.05 });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1.45, 20, 16, 0, Math.PI * 2, 0, Math.PI / 2), domeMat);
  dome.position.y = 7.3;
  dome.castShadow = true;
  g.add(dome);

  // dome lantern
  const lantern = cyl(0.25, 0.35, 0.7, 10, mat(0xd8b45a, { roughness: 0.3, metalness: 0.5 }));
  lantern.position.y = 8.2;
  g.add(lantern);
  const spire = cyl(0.04, 0.08, 0.9, 8, mat(0xcaa44a, { roughness: 0.3, metalness: 0.6 }));
  spire.position.y = 8.85;
  g.add(spire);

  // columns / entrance
  for (let i = -2; i <= 2; i++) {
    const col = cyl(0.18, 0.2, 2.2, 10, trim);
    col.position.set(i * 0.9, 1.35, 2.25);
    g.add(col);
  }
  const pediment = box(5.2, 0.35, 0.8, trim);
  pediment.position.set(0, 2.6, 2.25);
  g.add(pediment);
  const pedTop = new THREE.Mesh(new THREE.ConeGeometry(2.0, 0.9, 4), trim);
  pedTop.position.set(0, 3.3, 2.25);
  pedTop.rotation.y = Math.PI / 4;
  pedTop.scale.z = 0.35;
  g.add(pedTop);

  // door
  makeDoor(0, 0.9, 2.12, 0.8, 1.4, g, 0x5a3f2f);

  // windows grid
  for (let row = 0; row < 3; row++) {
    for (let col = -2; col <= 2; col++) {
      if (row === 0 && col === 0) continue;
      makeWindow(col * 0.95, 1.2 + row * 1.0, 2.12, 0.45, 0.65, g);
      makeWindow(col * 0.95, 1.2 + row * 1.0, -2.12, 0.45, 0.65, g);
    }
  }
  for (let row = 0; row < 3; row++) {
    for (let col = -1; col <= 1; col++) {
      makeWindow(2.77, 1.2 + row * 1.0, col * 0.9, 0.06, 0.65, g);
      makeWindow(-2.77, 1.2 + row * 1.0, col * 0.9, 0.06, 0.65, g);
    }
  }

  // steps
  const steps = box(5.8, 0.4, 1.2, mat(0xd8ccb8, { roughness: 0.95 }));
  steps.position.set(0, 0.15, 2.8);
  g.add(steps);
  const steps2 = box(5.2, 0.2, 0.8, mat(0xded2be, { roughness: 0.95 }));
  steps2.position.set(0, 0.35, 3.1);
  g.add(steps2);

  // label
  const label = makeLabelSprite('City Hall', { scale: [2.0, 0.65, 1] });
  label.position.set(0, 9.8, 0);
  g.add(label);

  buildingGroup.add(g);
}

function buildCathedral() {
  // Cathedral Basilica of St. John the Baptist inspired (twin spires)
  const g = new THREE.Group();
  g.position.set(14, 0.25, 8);
  g.rotation.y = Math.PI; // face toward street

  const stone = mat(0xe6dccb, { roughness: 0.88 });
  const trim = mat(0xf2eadc, { roughness: 0.8 });
  const dark = mat(0x8a7a6a, { roughness: 0.9 });
  const roofMat = mat(0x7a6a62, { roughness: 0.9 });

  // main nave
  const nave = box(4.2, 4.0, 6.5, stone);
  nave.position.y = 2.0;
  g.add(nave);

  // roof ridge
  const roof = new THREE.Mesh(new THREE.ConeGeometry(3.4, 1.8, 4), roofMat);
  roof.position.set(0, 4.9, 0);
  roof.rotation.y = Math.PI / 4;
  roof.scale.set(0.85, 1, 1.35);
  g.add(roof);

  // front facade
  const facade = box(4.6, 4.8, 0.8, trim);
  facade.position.set(0, 2.4, 3.4);
  g.add(facade);

  // twin towers
  for (const side of [-1, 1]) {
    const tower = box(1.2, 6.2, 1.2, stone);
    tower.position.set(side * 1.5, 3.1, 3.4);
    g.add(tower);

    // tower top
    const top = box(1.35, 0.3, 1.35, trim);
    top.position.y = 6.35;
    top.position.x = side * 1.5;
    top.position.z = 3.4;
    g.add(top);

    // spire
    const spire = new THREE.Mesh(new THREE.ConeGeometry(0.85, 3.2, 8), mat(0xcfc6ba, { roughness: 0.7 }));
    spire.position.set(side * 1.5, 8.1, 3.4);
    spire.castShadow = true;
    g.add(spire);

    // spire cross
    const v = box(0.06, 0.6, 0.06, mat(0xd8d0c0, { roughness: 0.5, metalness: 0.2 }));
    v.position.set(side * 1.5, 9.9, 3.4);
    g.add(v);
    const h = box(0.35, 0.06, 0.06, mat(0xd8d0c0, { roughness: 0.5, metalness: 0.2 }));
    h.position.set(side * 1.5, 10.05, 3.4);
    g.add(h);

    // tower windows
    for (let row = 0; row < 3; row++) {
      makeWindow(side * 1.5, 1.4 + row * 1.4, 4.02, 0.35, 0.8, g);
    }
    // arched top window (tall)
    makeWindow(side * 1.5, 5.2, 4.02, 0.3, 1.2, g);
  }

  // rose window (center)
  const roseOuter = new THREE.Mesh(new THREE.CircleGeometry(0.75, 20), mat(0xd8cfc0, { roughness: 0.7 }));
  roseOuter.position.set(0, 3.8, 3.82);
  g.add(roseOuter);
  const roseGlass = new THREE.Mesh(new THREE.CircleGeometry(0.6, 20), windowGlass(0xc9dbe8));
  roseGlass.position.set(0, 3.8, 3.83);
  roseGlass.userData.isWindow = true;
  g.add(roseGlass);
  windowLights.push(roseGlass);
  // rose spokes
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const spoke = box(0.04, 0.58, 0.02, mat(0xe8e0d5, { roughness: 0.7 }));
    spoke.position.set(Math.cos(a) * 0.28, 3.8 + Math.sin(a) * 0.28, 3.84);
    spoke.rotation.z = a;
    g.add(spoke);
  }

  // main entrance doors
  makeDoor(-0.45, 0.9, 3.82, 0.55, 1.3, g, 0x6a3f2a);
  makeDoor(0.45, 0.9, 3.82, 0.55, 1.3, g, 0x6a3f2a);
  // arch above doors
  const arch = box(1.6, 0.2, 0.15, trim);
  arch.position.set(0, 1.75, 3.85);
  g.add(arch);

  // side windows on nave
  for (const side of [-1, 1]) {
    for (let i = -2; i <= 2; i++) {
      makeWindow(side * 2.12, 2.0, i * 1.1, 0.06, 1.2, g);
      // small round top suggestion
      const top = box(0.07, 0.2, 0.35, mat(0xe8dcc8, { roughness: 0.8 }));
      top.position.set(side * 2.12, 2.7, i * 1.1);
      g.add(top);
    }
  }

  // steps
  const steps = box(5.2, 0.35, 1.4, mat(0xd8ccb8, { roughness: 0.95 }));
  steps.position.set(0, 0.12, 4.4);
  g.add(steps);

  const label = makeLabelSprite('Cathedral Basilica', { scale: [2.4, 0.7, 1], fontSize: 38 });
  label.position.set(0, 10.8, 3.4);
  g.add(label);

  buildingGroup.add(g);
}

// --------------------------------------------------
// RIVER STREET / FACTORS WALK (historic brick waterfront)
// --------------------------------------------------
function buildRiverStreet() {
  const brick = mat(0xa86a5a, { roughness: 0.96 });
  const brickDark = mat(0x945a4c, { roughness: 0.96 });
  const stone = mat(0xc8baa8, { roughness: 0.95 });

  // Factors Walk retaining wall / upper level behind river street
  const wall = box(50, 2.2, 1.2, brick);
  wall.position.set(2, 1.2, -14.2);
  wall.receiveShadow = true;
  wall.castShadow = true;
  buildingGroup.add(wall);

  // Wall top / walkway edge
  const wallTop = box(50, 0.2, 1.6, stone);
  wallTop.position.set(2, 2.35, -14.2);
  buildingGroup.add(wallTop);

  // Arches/bridges connecting to upper level
  for (let i = -4; i <= 4; i++) {
    const x = i * 5.2;
    // pillars
    for (const side of [-1, 1]) {
      const pillar = box(0.9, 2.0, 1.3, brickDark);
      pillar.position.set(x + side * 1.2, 1.1, -14.2);
      buildingGroup.add(pillar);
    }
    // arch lintel
    const lintel = box(1.8, 0.5, 1.3, brickDark);
    lintel.position.set(x, 1.95, -14.2);
    buildingGroup.add(lintel);
    // dark opening
    const opening = box(1.4, 1.2, 0.6, mat(0x3a2e2a, { roughness: 1 }));
    opening.position.set(x, 0.9, -14.0);
    buildingGroup.add(opening);
  }

  // Old warehouse/shops along River Street (lower level)
  const shopColors = [0xb87a64, 0xa86f5f, 0xc28a72, 0x9e6a5a, 0xb07a68];
  const shopNames = ['RIVER ST. SWEETS', 'COTTON & CO.', 'PRALINES', 'THE BOILED PEANUT', 'SAVANNAH GIFTS'];
  for (let i = 0; i < 7; i++) {
    const x = -18 + i * 5.2;
    const w = 4.4;
    const h = 2.6;
    const d = 2.2;
    const g = new THREE.Group();
    g.position.set(x, 0.28, -20.8);

    const body = box(w, h, d, mat(shopColors[i % shopColors.length], { roughness: 0.96 }));
    body.position.y = h / 2;
    g.add(body);

    // flat roof
    const roof = box(w + 0.15, 0.2, d + 0.15, mat(0x6a5a52, { roughness: 0.95 }));
    roof.position.y = h + 0.1;
    g.add(roof);

    // awning
    const awningColor = pick([0x6a7a5a, 0x7a5a4a, 0x5a6a6a, 0x8a6a52]);
    const awning = box(w + 0.2, 0.1, 0.8, mat(awningColor, { roughness: 0.9 }));
    awning.position.set(0, 1.7, d / 2 + 0.35);
    awning.rotation.x = 0.2;
    g.add(awning);

    // big doors/windows on river side
    const frontZ = d / 2 + 0.01;
    const win = box(1.4, 1.2, 0.07, windowGlass(0xdceef2));
    win.position.set(0.8, 1.1, frontZ);
    win.userData.isWindow = true;
    g.add(win);
    windowLights.push(win);
    makeDoor(-1.0, 0.85, frontZ, 0.7, 1.25, g, 0x5a4a3a);

    // small upper windows facing river (storage look)
    for (let j = -1; j <= 1; j++) {
      const uw = box(0.5, 0.45, 0.06, windowGlass(0xe8dcc8));
      uw.position.set(j * 1.2, 2.1, frontZ);
      uw.userData.isWindow = true;
      g.add(uw);
      windowLights.push(uw);
    }

    // sign
    if (i < shopNames.length) {
      const label = makeLabelSprite(shopNames[i], { fontSize: 30, scale: [2.4, 0.55, 1], bg: 'rgba(74,58,48,0.9)', fg: '#f5ead8' });
      label.position.set(0, 3.1, frontZ + 0.2);
      g.add(label);
    }

    buildingGroup.add(g);
  }

  // River Street sign
  const rsSign = makeLabelSprite('River Street', { fontSize: 38, scale: [2.6, 0.7, 1], bg: 'rgba(90,65,50,0.88)', fg: '#f6ecd8' });
  rsSign.position.set(-2, 4.2, -18.5);
  propGroup.add(rsSign);

  // Cargo / barrels / crates on the riverfront (historic cotton port vibe)
  for (let i = 0; i < 14; i++) {
    const x = rand(-25, 22);
    const z = rand(-19.2, -18.2);
    if (Math.random() > 0.4) {
      const barrel = cyl(0.28, 0.32, 0.6, 10, mat(pick([0x8a6a4a, 0x7a5a3a, 0x9a7a58]), { roughness: 0.95 }));
      barrel.position.set(x, 0.62, z);
      propGroup.add(barrel);
      const hoop = cyl(0.33, 0.33, 0.04, 10, mat(0x5a5a5a, { roughness: 0.5, metalness: 0.4 }));
      hoop.position.set(x, 0.75, z);
      propGroup.add(hoop);
    } else {
      const crate = box(0.7, 0.6, 0.7, mat(0xb08a62, { roughness: 0.95 }));
      crate.position.set(x, 0.6, z);
      crate.rotation.y = rand(0, 0.5);
      propGroup.add(crate);
    }
  }
}

// --------------------------------------------------
// TREES (Live Oaks with Spanish Moss - Savannah signature)
// --------------------------------------------------
function makeLiveOak(x, z, scale = 1) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);

  const trunkMat = mat(0x6a5642, { roughness: 1 });
  const branchMat = mat(0x6a5845, { roughness: 1 });
  const leafMat = mat(0x5f7a4a, { roughness: 1 });
  const leafMat2 = mat(0x6d8a56, { roughness: 1 });
  const mossMat = mat(0x9aab8a, { roughness: 1, transparent: true, opacity: 0.75 });

  // trunk
  const trunkH = 2.2 * scale;
  const trunk = cyl(0.28 * scale, 0.42 * scale, trunkH, 10, trunkMat);
  trunk.position.y = trunkH / 2 + 0.2;
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  g.add(trunk);

  // roots flare
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const root = cyl(0.08 * scale, 0.18 * scale, 0.6 * scale, 7, trunkMat);
    root.position.set(Math.cos(a) * 0.25 * scale, 0.25 * scale, Math.sin(a) * 0.25 * scale);
    root.rotation.z = Math.cos(a) * 0.55;
    root.rotation.x = Math.sin(a) * 0.55;
    g.add(root);
  }

  // main branches reaching outward
  const branchConfigs = [
    { a: 0.2, len: 2.4, lift: 1.6, droop: 0.2 },
    { a: 1.2, len: 2.2, lift: 1.5, droop: 0.15 },
    { a: 2.2, len: 2.6, lift: 1.7, droop: 0.25 },
    { a: 3.3, len: 2.3, lift: 1.55, droop: 0.18 },
    { a: 4.4, len: 2.5, lift: 1.65, droop: 0.22 },
    { a: 5.3, len: 2.0, lift: 1.45, droop: 0.1 },
  ];

  branchConfigs.forEach((b, idx) => {
    const len = b.len * scale;
    const branch = cyl(0.09 * scale, 0.14 * scale, len, 7, branchMat);
    branch.position.set(Math.cos(b.a) * len * 0.35, trunkH * 0.75 + b.lift * scale * 0.25, Math.sin(b.a) * len * 0.35);
    branch.rotation.z = -Math.cos(b.a) * 1.05;
    branch.rotation.x = Math.sin(b.a) * 1.05;
    branch.castShadow = true;
    g.add(branch);

    // canopy blobs along branch
    const canopyCount = 4;
    for (let i = 0; i < canopyCount; i++) {
      const t = 0.35 + (i / canopyCount) * 0.75;
      const bx = Math.cos(b.a) * len * t * 0.55;
      const bz = Math.sin(b.a) * len * t * 0.55;
      const by = trunkH + 0.5 * scale + b.lift * scale * 0.25 - t * 0.35 * scale;
      const blob = sphere((0.75 - i * 0.08) * scale, 8, i % 2 === 0 ? leafMat : leafMat2);
      blob.position.set(bx + rand(-0.2, 0.2) * scale, by, bz + rand(-0.2, 0.2) * scale);
      blob.scale.y = 0.65;
      blob.castShadow = true;
      blob.receiveShadow = true;
      g.add(blob);

      // Spanish moss hanging from canopy blobs (instanced for performance)
      const mossCount = 2 + Math.floor(Math.random() * 2);
      for (let m = 0; m < mossCount; m++) {
        const mossLen = rand(0.5, 1.3) * scale;
        addMoss(
          g,
          bx + rand(-0.35, 0.35) * scale,
          by - mossLen / 2 - 0.15 * scale,
          bz + rand(-0.35, 0.35) * scale,
          0.08 * scale, mossLen, 0.12 * scale,
          rand(-0.2, 0.2), rand(-0.2, 0.2)
        );
      }
    }
  });

  // top canopy
  const topBlob = sphere(1.1 * scale, 8, leafMat2);
  topBlob.position.y = trunkH + 1.1 * scale;
  topBlob.scale.y = 0.6;
  topBlob.castShadow = true;
  g.add(topBlob);
  const topBlob2 = sphere(0.8 * scale, 7, leafMat);
  topBlob2.position.set(0.3 * scale, trunkH + 1.35 * scale, -0.2 * scale);
  topBlob2.scale.y = 0.55;
  g.add(topBlob2);

  // hanging moss from top
  for (let m = 0; m < 6; m++) {
    const a = rand(0, Math.PI * 2);
    const r = rand(0.2, 0.8) * scale;
    const mossLen = rand(0.6, 1.5) * scale;
    addMoss(
      g,
      Math.cos(a) * r, trunkH + 0.85 * scale - mossLen / 2, Math.sin(a) * r,
      0.07 * scale, mossLen, 0.1 * scale, 0, 0
    );
  }

  treeGroup.add(g);
  return g;
}

// Smaller palmetto / bushes for variety
function makePalmetto(x, z, scale = 1) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  const trunk = cyl(0.1 * scale, 0.14 * scale, 1.2 * scale, 8, mat(0x8a7a5a, { roughness: 1 }));
  trunk.position.y = 0.6 * scale;
  g.add(trunk);
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    const frond = box(0.18 * scale, 0.04 * scale, 0.9 * scale, mat(0x6f9a58, { roughness: 1 }));
    frond.position.set(Math.cos(a) * 0.35 * scale, 1.2 * scale, Math.sin(a) * 0.35 * scale);
    frond.rotation.y = a;
    frond.rotation.x = 0.45;
    g.add(frond);
  }
  treeGroup.add(g);
  return g;
}

function makeBush(x, z, scale = 1) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  const colors = [0x6a8f5a, 0x7a9a62, 0x5f8452];
  for (let i = 0; i < 3; i++) {
    const b = sphere(rand(0.25, 0.45) * scale, 7, mat(pick(colors), { roughness: 1 }));
    b.position.set(rand(-0.2, 0.2) * scale, rand(0.2, 0.35) * scale, rand(-0.2, 0.2) * scale);
    b.scale.y = 0.75;
    b.castShadow = true;
    b.receiveShadow = true;
    g.add(b);
  }
  propGroup.add(g);
  return g;
}

// --------------------------------------------------
// PROPS (benches, lamps, signs, gazebo, etc.)
// --------------------------------------------------
function makeBench(x, z, rot = 0) {
  const g = new THREE.Group();
  g.position.set(x, 0.32, z);
  g.rotation.y = rot;
  const wood = mat(0x8a6a4a, { roughness: 0.9 });
  const iron = mat(0x3e4a40, { roughness: 0.6, metalness: 0.4 });
  // seat
  const seat = box(1.2, 0.08, 0.45, wood);
  seat.position.y = 0.42;
  g.add(seat);
  // back
  const back = box(1.2, 0.5, 0.08, wood);
  back.position.set(0, 0.7, -0.18);
  g.add(back);
  // legs
  for (const sx of [-0.45, 0.45]) {
    for (const sz of [-0.15, 0.15]) {
      const leg = box(0.06, 0.42, 0.06, iron);
      leg.position.set(sx, 0.21, sz);
      g.add(leg);
    }
    // arm
    const arm = box(0.06, 0.25, 0.45, iron);
    arm.position.set(sx, 0.55, 0);
    g.add(arm);
  }
  propGroup.add(g);
  return g;
}

function makeLamp(x, z, withLight = false) {
  const g = new THREE.Group();
  g.position.set(x, 0.3, z);
  const poleMat = mat(0x2f3a32, { roughness: 0.5, metalness: 0.5 });
  const pole = cyl(0.06, 0.08, 2.4, 8, poleMat);
  pole.position.y = 1.2;
  g.add(pole);
  const base = cyl(0.18, 0.22, 0.15, 10, poleMat);
  base.position.y = 0.08;
  g.add(base);
  // arm
  const arm = box(0.5, 0.05, 0.05, poleMat);
  arm.position.set(0.22, 2.35, 0);
  g.add(arm);
  // lamp housing
  const house = box(0.28, 0.35, 0.28, poleMat);
  house.position.set(0.42, 2.2, 0);
  g.add(house);
  // glass/glow (shared material so all lanterns light together)
  const glass = box(0.2, 0.22, 0.2, lampGlassMat);
  glass.position.set(0.42, 2.15, 0);
  g.add(glass);

  // point light (only on select lamps for performance; off by default)
  let light = null;
  if (withLight) {
    light = new THREE.PointLight(0xffc96a, 0, 10, 2);
    light.position.set(0.42, 2.1, 0);
    g.add(light);
  }

  streetLamps.push({ light });
  propGroup.add(g);
  return g;
}

function makeFountainSmall(x, z) {
  // small square fountain (for the district square)
  const g = new THREE.Group();
  g.position.set(x, 0.3, z);
  const stone = mat(0xded5c6, { roughness: 0.9 });
  const basin = cyl(0.9, 1.0, 0.25, 16, stone);
  basin.position.y = 0.12;
  g.add(basin);
  const water = cyl(0.75, 0.75, 0.12, 16, mat(0xa8d5e6, { roughness: 0.15, transparent: true, opacity: 0.85 }));
  water.position.y = 0.2;
  g.add(water);
  const pillar = cyl(0.12, 0.16, 0.7, 10, stone);
  pillar.position.y = 0.55;
  g.add(pillar);
  const top = sphere(0.18, 10, stone);
  top.position.y = 0.95;
  g.add(top);
  // mini jet
  const jet = cyl(0.025, 0.01, 0.4, 6, mat(0xd2ecf3, { roughness: 0.1, transparent: true, opacity: 0.7 }));
  jet.position.y = 1.2;
  jet.userData.baseY = 1.2;
  jet.userData.phase = rand(0, Math.PI * 2);
  jet.userData.dynamic = true;
  g.add(jet);
  fountainJets.push(jet);
  propGroup.add(g);
  return g;
}

function makeGazebo(x, z) {
  // Park gazebo/bandstand feel
  const g = new THREE.Group();
  g.position.set(x, 0.35, z);
  const wood = mat(0xf0e6d6, { roughness: 0.85 });
  const dark = mat(0x7a6a58, { roughness: 0.8 });
  const floor = cyl(1.8, 1.9, 0.2, 12, wood);
  floor.position.y = 0.1;
  g.add(floor);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const post = cyl(0.07, 0.08, 1.8, 8, wood);
    post.position.set(Math.cos(a) * 1.4, 1.1, Math.sin(a) * 1.4);
    g.add(post);
  }
  const roof = new THREE.Mesh(new THREE.ConeGeometry(2.1, 1.1, 6), mat(0x8a6a5a, { roughness: 0.9 }));
  roof.position.y = 2.45;
  roof.castShadow = true;
  g.add(roof);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.5, 8), dark);
  cap.position.y = 3.2;
  g.add(cap);
  propGroup.add(g);
  return g;
}

function makeStreetSign(x, z, text, rot = 0) {
  const g = new THREE.Group();
  g.position.set(x, 0.3, z);
  g.rotation.y = rot;
  const pole = cyl(0.04, 0.05, 1.8, 8, mat(0x4a5a4a, { roughness: 0.6, metalness: 0.3 }));
  pole.position.y = 0.9;
  g.add(pole);
  const board = box(1.4, 0.35, 0.05, mat(0x3f5a44, { roughness: 0.8 }));
  board.position.y = 1.85;
  g.add(board);
  const label = makeLabelSprite(text, { fontSize: 44, scale: [1.6, 0.45, 1], bg: 'rgba(63,90,68,0.95)', fg: '#f5f0e2' });
  label.position.set(0, 1.85, 0.05);
  g.add(label);
  propGroup.add(g);
  return g;
}

function makeTrolleyStop(x, z, rot = 0) {
  const g = new THREE.Group();
  g.position.set(x, 0.3, z);
  g.rotation.y = rot;
  const metal = mat(0x556a58, { roughness: 0.6, metalness: 0.3 });
  for (const sx of [-0.7, 0.7]) {
    const post = cyl(0.05, 0.05, 2.0, 8, metal);
    post.position.set(sx, 1.0, 0);
    g.add(post);
  }
  const roof = box(1.8, 0.1, 1.0, metal);
  roof.position.set(0, 2.0, 0);
  g.add(roof);
  const back = box(1.6, 1.1, 0.06, mat(0xdde8da, { roughness: 0.5, transparent: true, opacity: 0.45 }));
  back.position.set(0, 1.35, -0.35);
  g.add(back);
  const bench = box(1.2, 0.08, 0.35, mat(0x8a7a62, { roughness: 0.9 }));
  bench.position.set(0, 0.55, -0.05);
  g.add(bench);
  const sign = makeLabelSprite('DOT Trolley', { fontSize: 38, scale: [1.4, 0.45, 1], bg: 'rgba(80,110,80,0.92)', fg: '#f6f1e6' });
  sign.position.set(0, 2.25, 0.1);
  g.add(sign);
  propGroup.add(g);
  return g;
}

function makeBike(x, z, rot = 0) {
  const g = new THREE.Group();
  g.position.set(x, 0.42, z);
  g.rotation.y = rot;
  const metal = mat(0x6a8a8a, { roughness: 0.4, metalness: 0.5 });
  const rubber = mat(0x2f2f2f, { roughness: 0.9 });
  for (const dx of [-0.28, 0.28]) {
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.04, 8, 16), rubber);
    wheel.position.set(dx, 0.18, 0);
    wheel.rotation.y = Math.PI / 2;
    g.add(wheel);
  }
  const frame = box(0.55, 0.05, 0.05, metal);
  frame.position.set(0, 0.35, 0);
  g.add(frame);
  const seat = box(0.12, 0.04, 0.12, mat(0x5a3a2a, { roughness: 0.8 }));
  seat.position.set(-0.1, 0.45, 0);
  g.add(seat);
  propGroup.add(g);
  return g;
}

// --------------------------------------------------
// VEHICLES
// --------------------------------------------------
function makeCar(opts = {}) {
  const { color = 0xd96a5a, type = 'car' } = opts;
  const g = new THREE.Group();
  const bodyMat = mat(color, { roughness: 0.45, metalness: 0.2 });
  const dark = mat(0x2f2f2f, { roughness: 0.8 });
  const glass = mat(0xcfe7f2, { roughness: 0.1, metalness: 0.2, transparent: true, opacity: 0.75 });

  if (type === 'trolley') {
    // Savannah DOT-style trolley (green charming shuttle)
    const base = box(2.4, 0.7, 1.1, mat(0x5f8a62, { roughness: 0.6, metalness: 0.1 }));
    base.position.y = 0.65;
    g.add(base);
    const top = box(2.2, 0.75, 1.0, mat(0x6f9a72, { roughness: 0.6 }));
    top.position.y = 1.35;
    g.add(top);
    const roof = box(2.35, 0.15, 1.15, mat(0x4e6a52, { roughness: 0.7 }));
    roof.position.y = 1.78;
    g.add(roof);
    // windows
    for (let i = -2; i <= 2; i++) {
      const w1 = box(0.32, 0.4, 0.05, glass);
      w1.position.set(i * 0.42, 1.35, 0.53);
      g.add(w1);
      const w2 = box(0.32, 0.4, 0.05, glass);
      w2.position.set(i * 0.42, 1.35, -0.53);
      g.add(w2);
    }
    // front/back
    const fw = box(0.05, 0.45, 0.7, glass);
    fw.position.set(1.12, 1.35, 0);
    g.add(fw);
    // wheels
    const wheelPos = [[-0.8, 0.28, 0.55], [0.8, 0.28, 0.55], [-0.8, 0.28, -0.55], [0.8, 0.28, -0.55]];
    wheelPos.forEach(([wx, wy, wz]) => {
      const wheel = cyl(0.22, 0.22, 0.16, 10, dark);
      wheel.rotation.x = Math.PI / 2;
      wheel.position.set(wx, wy, wz);
      g.add(wheel);
    });
    // headlights
    const hl1 = box(0.05, 0.12, 0.18, mat(0xfff0b8, { roughness: 0.3, emissive: 0xffe8a0, emissiveIntensity: 0.2 }));
    hl1.position.set(1.22, 0.65, 0.3);
    g.add(hl1);
    const hl2 = hl1.clone();
    hl2.position.set(1.22, 0.65, -0.3);
    g.add(hl2);
    // cute label
    const label = makeLabelSprite('DOT', { fontSize: 50, scale: [0.8, 0.35, 1], bg: 'rgba(245,240,225,0.9)', fg: '#4f6a52' });
    label.position.set(0, 1.0, 0.58);
    g.add(label);

  } else if (type === 'truck') {
    const base = box(1.9, 0.55, 1.0, bodyMat);
    base.position.y = 0.55;
    g.add(base);
    const cab = box(0.8, 0.7, 0.95, bodyMat);
    cab.position.set(0.45, 1.0, 0);
    g.add(cab);
    const win = box(0.05, 0.4, 0.75, glass);
    win.position.set(0.87, 1.05, 0);
    g.add(win);
    const bed = box(0.95, 0.35, 0.9, mat(0x8a7a6a, { roughness: 0.9 }));
    bed.position.set(-0.4, 0.78, 0);
    g.add(bed);
    const wheelPos = [[-0.6, 0.22, 0.5], [0.65, 0.22, 0.5], [-0.6, 0.22, -0.5], [0.65, 0.22, -0.5]];
    wheelPos.forEach(([wx, wy, wz]) => {
      const wheel = cyl(0.2, 0.2, 0.14, 10, dark);
      wheel.rotation.x = Math.PI / 2;
      wheel.position.set(wx, wy, wz);
      g.add(wheel);
    });
  } else {
    // normal car
    const base = box(1.6, 0.45, 0.9, bodyMat);
    base.position.y = 0.45;
    g.add(base);
    const top = box(0.85, 0.45, 0.8, bodyMat);
    top.position.set(-0.05, 0.85, 0);
    g.add(top);
    // windows
    const wf = box(0.05, 0.3, 0.65, glass);
    wf.position.set(0.4, 0.86, 0);
    g.add(wf);
    const wb = box(0.05, 0.28, 0.65, glass);
    wb.position.set(-0.48, 0.86, 0);
    g.add(wb);
    const ws1 = box(0.5, 0.28, 0.05, glass);
    ws1.position.set(-0.05, 0.86, 0.42);
    g.add(ws1);
    const ws2 = box(0.5, 0.28, 0.05, glass);
    ws2.position.set(-0.05, 0.86, -0.42);
    g.add(ws2);
    // wheels
    const wheelPos = [[-0.5, 0.18, 0.45], [0.5, 0.18, 0.45], [-0.5, 0.18, -0.45], [0.5, 0.18, -0.45]];
    wheelPos.forEach(([wx, wy, wz]) => {
      const wheel = cyl(0.18, 0.18, 0.14, 10, dark);
      wheel.rotation.x = Math.PI / 2;
      wheel.position.set(wx, wy, wz);
      g.add(wheel);
    });
    // headlights
    const hl = box(0.04, 0.1, 0.16, mat(0xfff3c0, { roughness: 0.3, emissive: 0xffe8a0, emissiveIntensity: 0.2 }));
    hl.position.set(0.82, 0.45, 0.25);
    g.add(hl);
    const hl2 = hl.clone();
    hl2.position.set(0.82, 0.45, -0.25);
    g.add(hl2);
  }

  g.castShadow = true;
  g.traverse((c) => { if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; } });
  return g;
}

function makeCarriage() {
  // Savannah's iconic horse-drawn carriage tour
  const g = new THREE.Group();
  const wood = mat(0x7a4e36, { roughness: 0.8 });
  const woodDark = mat(0x523626, { roughness: 0.85 });
  const brass = mat(0xd8b45a, { roughness: 0.3, metalness: 0.6 });
  const black = mat(0x2e2e2e, { roughness: 0.7 });
  const horseMat = mat(0x8a5a3c, { roughness: 0.95 });
  const maneMat = mat(0x3f2a1e, { roughness: 1 });
  const cushion = mat(0xb85048, { roughness: 0.9 });

  // === CARRIAGE BODY (rear, x < 0) ===
  const cabin = box(1.4, 0.9, 0.95, wood);
  cabin.position.set(-0.75, 0.95, 0);
  g.add(cabin);
  const cabinTrim = box(1.5, 0.1, 1.05, brass);
  cabinTrim.position.set(-0.75, 1.42, 0);
  g.add(cabinTrim);
  // roof
  const roof = box(1.6, 0.14, 1.15, woodDark);
  roof.position.set(-0.75, 1.55, 0);
  g.add(roof);
  // passengers (tiny silhouettes)
  const seat = box(0.3, 0.16, 0.8, cushion);
  seat.position.set(-1.2, 0.7, 0);
  g.add(seat);
  for (const sz of [-0.2, 0.2]) {
    const pTorso = box(0.2, 0.35, 0.22, mat(sz < 0 ? 0x6a8aa8 : 0xd48a78, { roughness: 0.85 }));
    pTorso.position.set(-1.1, 1.0, sz);
    g.add(pTorso);
    const pHead = sphere(0.09, 8, mat(0xe0c0a0, { roughness: 0.85 }));
    pHead.position.set(-1.1, 1.26, sz);
    g.add(pHead);
  }
  // driver bench
  const driverSeat = box(0.35, 0.08, 0.9, woodDark);
  driverSeat.position.set(0.1, 1.1, 0);
  g.add(driverSeat);
  // lanterns
  for (const sz of [-0.52, 0.52]) {
    const lantern = box(0.12, 0.2, 0.12, lampGlassMat);
    lantern.position.set(0.02, 1.5, sz);
    g.add(lantern);
  }
  // wheels (big rear, small front)
  const wheels = [];
  for (const sz of [-0.55, 0.55]) {
    const w = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.05, 8, 16), black);
    w.position.set(-0.8, 0.42, sz);
    w.rotation.y = Math.PI / 2;
    g.add(w);
    wheels.push(w);
    // spokes
    for (let i = 0; i < 4; i++) {
      const spoke = box(0.03, 0.78, 0.03, wood);
      spoke.position.set(-0.8, 0.42, sz);
      spoke.rotation.x = (i / 4) * Math.PI;
      g.add(spoke);
    }
  }
  for (const sz of [-0.5, 0.5]) {
    const w = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.04, 8, 14), black);
    w.position.set(0.05, 0.28, sz);
    w.rotation.y = Math.PI / 2;
    g.add(w);
    wheels.push(w);
  }

  // === SHAFTS ===
  for (const sz of [-0.3, 0.3]) {
    const shaft = box(1.3, 0.05, 0.05, woodDark);
    shaft.position.set(0.85, 0.65, sz);
    shaft.rotation.z = -0.08;
    g.add(shaft);
  }

  // === HORSE (front, +X) ===
  const horse = new THREE.Group();
  horse.position.set(1.55, 0, 0);
  const body = box(0.95, 0.45, 0.42, horseMat);
  body.position.set(0, 0.85, 0);
  horse.add(body);
  const neck = box(0.24, 0.55, 0.28, horseMat);
  neck.position.set(0.42, 1.15, 0);
  neck.rotation.z = -0.35;
  horse.add(neck);
  const head = box(0.42, 0.22, 0.24, horseMat);
  head.position.set(0.62, 1.38, 0);
  head.rotation.z = -0.2;
  horse.add(head);
  const muzzle = box(0.16, 0.15, 0.2, mat(0x6a4530, { roughness: 0.95 }));
  muzzle.position.set(0.84, 1.3, 0);
  horse.add(muzzle);
  const mane = box(0.12, 0.5, 0.3, maneMat);
  mane.position.set(0.32, 1.2, 0);
  mane.rotation.z = -0.35;
  horse.add(mane);
  const tail = box(0.08, 0.45, 0.12, maneMat);
  tail.position.set(-0.52, 0.78, 0);
  tail.rotation.z = 0.35;
  horse.add(tail);
  // harness
  const harness = box(0.06, 0.5, 0.46, brass);
  harness.position.set(0.35, 0.9, 0);
  horse.add(harness);

  const legs = [];
  for (const [lx, lz] of [[0.32, 0.14], [0.32, -0.14], [-0.32, 0.14], [-0.32, -0.14]]) {
    const leg = box(0.1, 0.62, 0.1, horseMat);
    leg.position.set(lx, 0.31, lz);
    horse.add(leg);
    legs.push(leg);
  }
  g.add(horse);

  g.userData.carriage = { wheels, legs, horse };
  g.traverse((c) => { if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; } });
  return g;
}

// --------------------------------------------------
// PEOPLE
// --------------------------------------------------
function makePerson(opts = {}) {
  const { shirt = 0x6aa7c8, pants = 0x5a5a6a, skin = 0xe8c9a8, hat = null, scale = 1 } = opts;
  const g = new THREE.Group();
  const skinMat = mat(skin, { roughness: 0.8 });
  const shirtMat = mat(shirt, { roughness: 0.85 });
  const pantsMat = mat(pants, { roughness: 0.9 });

  // legs
  const legGeo = new THREE.BoxGeometry(0.12 * scale, 0.38 * scale, 0.12 * scale);
  const legL = new THREE.Mesh(legGeo, pantsMat);
  legL.position.set(-0.07 * scale, 0.19 * scale, 0);
  legL.castShadow = true;
  g.add(legL);
  const legR = new THREE.Mesh(legGeo, pantsMat);
  legR.position.set(0.07 * scale, 0.19 * scale, 0);
  legR.castShadow = true;
  g.add(legR);

  // torso
  const torso = box(0.32 * scale, 0.38 * scale, 0.2 * scale, shirtMat);
  torso.position.y = 0.57 * scale;
  torso.castShadow = true;
  g.add(torso);

  // arms
  const armGeo = new THREE.BoxGeometry(0.09 * scale, 0.32 * scale, 0.09 * scale);
  const armL = new THREE.Mesh(armGeo, shirtMat);
  armL.position.set(-0.22 * scale, 0.55 * scale, 0);
  armL.castShadow = true;
  g.add(armL);
  const armR = new THREE.Mesh(armGeo, shirtMat);
  armR.position.set(0.22 * scale, 0.55 * scale, 0);
  armR.castShadow = true;
  g.add(armR);

  // head
  const head = sphere(0.14 * scale, 10, skinMat);
  head.position.y = 0.9 * scale;
  head.castShadow = true;
  g.add(head);

  // hair
  const hair = sphere(0.145 * scale, 10, mat(pick([0x4a3a2a, 0x2f2a25, 0x7a5a3a, 0x1f1f1f, 0x8a6a4a]), { roughness: 1 }));
  hair.position.y = 0.95 * scale;
  hair.scale.y = 0.6;
  g.add(hair);

  // hat option
  if (hat) {
    const brim = cyl(0.2 * scale, 0.2 * scale, 0.04 * scale, 10, mat(hat, { roughness: 0.9 }));
    brim.position.y = 1.02 * scale;
    g.add(brim);
    const crown = cyl(0.12 * scale, 0.13 * scale, 0.12 * scale, 10, mat(hat, { roughness: 0.9 }));
    crown.position.y = 1.1 * scale;
    g.add(crown);
  }

  g.userData.parts = { legL, legR, armL, armR, head };
  g.traverse((c) => { if (c.isMesh) { c.castShadow = true; } });
  return g;
}

// --------------------------------------------------
// SCENE ASSEMBLY
// --------------------------------------------------
function buildBuildings() {
  // Historic district townhouses around the square / streets
  const houseColors = [0xecdcc8, 0xe6d5c4, 0xdccab8, 0xf0e4d4, 0xd9cfc0, 0xe8d8ca, 0xd4c8b8];
  const shutterColors = [0x3f5f4f, 0x4a5f45, 0x355a4a, 0x5a4a3a, 0x2f4f45];
  const roofColors = [0x7a5a52, 0x6f5a50, 0x8a6a5a, 0x6a5550];

  // Row along north side of Liberty St (facing south, rot 0)
  const row1Z = 9.5;
  for (let i = 0; i < 5; i++) {
    makeTownhouse({
      x: -2 + i * 3.2,
      z: row1Z,
      w: 2.4, d: 2.4, h: 3.4,
      color: houseColors[i % houseColors.length],
      shutterColor: pick(shutterColors),
      roofColor: pick(roofColors),
      rot: 0,
      stories: 2,
      steps: true,
    });
  }

  // Row along south side of Liberty St facing north
  const row2Z = 2.5;
  for (let i = 0; i < 4; i++) {
    if (i === 1) continue; // leave space near square
    makeTownhouse({
      x: 0 + i * 3.2,
      z: row2Z,
      w: 2.3, d: 2.2, h: 3.2,
      color: houseColors[(i + 2) % houseColors.length],
      shutterColor: pick(shutterColors),
      roofColor: pick(roofColors),
      rot: Math.PI,
      stories: 2,
      steps: true,
    });
  }

  // Row facing Bay St (north side of Bay St) - shops/townhouses
  for (let i = 0; i < 4; i++) {
    const x = -2 + i * 3.4;
    if (Math.abs(x - 18) < 3) continue; // skip city hall area
    makeTownhouse({
      x,
      z: -6.5,
      w: 2.5, d: 2.4, h: 3.5,
      color: houseColors[(i + 3) % houseColors.length],
      shutterColor: pick(shutterColors),
      roofColor: pick(roofColors),
      rot: Math.PI,
      stories: 2,
      steps: true,
    });
  }

  // Row south side of Bay St
  for (let i = 0; i < 4; i++) {
    makeShop({
      x: -1 + i * 3.6,
      z: -13.2,
      w: 2.8, d: 2.2, h: 2.8,
      color: pick([0xcab09a, 0xd2baa6, 0xbfa58f, 0xc8b59e]),
      awningColor: pick([0x7a8a6a, 0xa06a5a, 0x6f7f68, 0x8a6a58]),
      rot: 0,
      sign: ['ANTIQUES', 'GALLERY', 'BOOKS', 'COFFEE'][i],
    });
  }

  // East side of Bull St (historic homes)
  for (let i = 0; i < 4; i++) {
    makeTownhouse({
      x: -3.5,
      z: -2 + i * 4.2,
      w: 2.4, d: 2.6, h: 3.6,
      color: houseColors[(i + 1) % houseColors.length],
      shutterColor: pick(shutterColors),
      roofColor: pick(roofColors),
      rot: -Math.PI / 2,
      stories: 2,
      steps: true,
    });
  }

  // West side of Bull St near park (facing east)
  for (let i = 0; i < 3; i++) {
    makeTownhouse({
      x: -12.5,
      z: -2 + i * 5.2,
      w: 2.5, d: 2.6, h: 3.3,
      color: houseColors[(i + 4) % houseColors.length],
      shutterColor: pick(shutterColors),
      roofColor: pick(roofColors),
      rot: Math.PI / 2,
      stories: 2,
      steps: true,
    });
  }

  // A couple of larger homes near the park (more "mansion-y")
  makeTownhouse({
    x: -13.5, z: 18, w: 3.2, d: 3.0, h: 4.2,
    color: 0xefe4d2, shutterColor: 0x3a5a4a, roofColor: 0x6a5550,
    rot: Math.PI / 2, stories: 2, steps: true,
  });
  makeTownhouse({
    x: -26.5, z: 18, w: 3.0, d: 2.8, h: 4.0,
    color: 0xe8dcc8, shutterColor: 0x4a5a45, roofColor: 0x7a5a52,
    rot: -Math.PI / 2, stories: 2, steps: true,
  });
  makeTownhouse({
    x: -26.5, z: 2, w: 2.8, d: 2.6, h: 3.6,
    color: 0xe5d8c8, shutterColor: 0x355a4a, roofColor: 0x6f5a50,
    rot: -Math.PI / 2, stories: 2, steps: true,
  });

  // Small corner shop near park
  makeShop({
    x: -13.5, z: -5, w: 2.8, d: 2.4, h: 2.8,
    color: 0xd8c4aa, awningColor: 0x7a9a72, rot: Math.PI / 2,
    sign: 'PARK CAFE',
  });

  // Another shop on district edge
  makeShop({
    x: 20, z: 1, w: 2.8, d: 2.4, h: 2.9,
    color: 0xd4bea8, awningColor: 0xa86a5a, rot: -Math.PI / 2,
    sign: 'SCOOPS',
  });
}

function buildTreesAndGreenery() {
  // Iconic live oaks around Forsyth Park
  const parkTrees = [
    [-28, 4, 1.1], [-28, 16, 1.0], [-12, 4, 1.0], [-12, 16, 1.1],
    [-24, 0.5, 0.9], [-16, 0.5, 0.95], [-24, 19.5, 0.95], [-16, 19.5, 1.0],
    [-30, 10, 1.15], [-10, 10, 1.1], [-20, 2.5, 0.85], [-20, 17.5, 0.9],
    [-33, 6, 0.9], [-33, 14, 0.95],
  ];
  parkTrees.forEach(([x, z, s]) => makeLiveOak(x, z, s));

  // Oaks lining the "streets" (Savannah is famous for oak-lined streets)
  const streetOaks = [
    [-6, -4, 0.85], [-6, 0, 0.8], [-6, 12, 0.85], [-6, 18, 0.8],
    [-10.5, -4, 0.8], [-10.5, 14, 0.85],
    [2, -6.5, 0.75], [10, -6.5, 0.75],
    // near square
    [5, 3, 0.7], [11, 3, 0.7], [5, 9, 0.7], [11, 9, 0.7],
    // along bay street
    [-14, -13, 0.7], [-20, -13, 0.75],
    [22, -7, 0.7],
  ];
  streetOaks.forEach(([x, z, s]) => makeLiveOak(x, z, s));

  // Palmettos (southern touch)
  const palmettos = [
    [-30, 2, 0.9], [-26, 20, 1.0], [-14, 20, 0.8], [-32, 18, 0.85],
    [24, 10, 0.9], [26, -5, 0.8], [-34, -8, 0.9], [28, 16, 0.8],
  ];
  palmettos.forEach(([x, z, s]) => makePalmetto(x, z, s));

  // Bushes / shrubs
  for (let i = 0; i < 28; i++) {
    const x = rand(-32, 28);
    const z = rand(-12, 24);
    // avoid roads and water
    if (z < -15) continue;
    if (Math.abs(x + 8) < 3.2 && z > -14 && z < 24) continue;
    if (Math.abs(z + 10) < 2.8 && x > -26 && x < 26) continue;
    if (Math.abs(z - 6) < 2.6 && x > -18 && x < 22) continue;
    if (Math.abs(x + 20) < 5 && Math.abs(z - 10) < 5) continue; // fountain plaza
    makeBush(x, z, rand(0.6, 1.2));
  }

  // Flower patches in the square
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const r = rand(1.2, 2.2);
    const flower = box(0.14, 0.2, 0.14, mat(pick([0xf2b5c8, 0xf5d06a, 0xffffff, 0xffc49a]), { roughness: 0.9 }));
    flower.position.set(8 + Math.cos(a) * r, 0.42, 6 + Math.sin(a) * r);
    propGroup.add(flower);
  }
}

function buildProps() {
  // Benches around Forsyth fountain
  const benchPositions = [
    [-24.5, 10, 0], [-15.5, 10, Math.PI], [-20, 5.5, Math.PI / 2], [-20, 14.5, -Math.PI / 2],
    [-23.5, 6.5, 0.7], [-16.5, 13.5, -2.4],
  ];
  benchPositions.forEach(([x, z, r]) => makeBench(x, z, r));

  // Benches in the district square
  makeBench(5.5, 6, Math.PI / 2);
  makeBench(10.5, 6, -Math.PI / 2);
  makeBench(8, 8.5, Math.PI);

  // Lamps
  const lampPositions = [
    // around park
    [-25, 5,], [-15, 5], [-25, 15], [-15, 15], [-20, 2.8], [-20, 17.2],
    // along Bull St
    [-10.5, -2], [-10.5, 4], [-10.5, 12], [-10.5, 18],
    [-5.5, -2], [-5.5, 4], [-5.5, 12], [-5.5, 18],
    // Bay St
    [-2, -7.5], [6, -7.5], [14, -7.5], [22, -7.5],
    // River St
    [-18, -15.5], [-8, -15.5], [4, -15.5], [14, -15.5], [22, -15.5],
    // near square
    [5.5, 3.5], [10.5, 3.5], [5.5, 8.5], [10.5, 8.5],
  ];
  lampPositions.forEach(([x, z], idx) => makeLamp(x, z, idx % 2 === 0));

  // Small fountain in district square
  makeFountainSmall(8, 6);

  // Gazebo in park
  makeGazebo(-28, 10);

  // Street signs
  makeStreetSign(-6.8, -8.2, 'Bull St & Bay St', 0);
  makeStreetSign(-6.8, 7.5, 'Bull St & Liberty', 0);
  makeStreetSign(-20, 22, 'Forsyth Park', 0);
  makeStreetSign(2, -15.2, 'River Street', 0);

  // Trolley stop
  makeTrolleyStop(-12, -7.5, 0);
  makeTrolleyStop(4, 8.5, Math.PI);

  // Bikes
  makeBike(-14.5, 8.5, 0.4);
  makeBike(6.5, -15.5, -0.2);

  // A couple of planters near shops
  for (const [x, z] of [[-2.5, -11.5], [1, -11.5], [4.5, -11.5], [8, -11.5]]) {
    const planter = box(0.7, 0.35, 0.35, mat(0xb8a88a, { roughness: 0.9 }));
    planter.position.set(x, 0.45, z);
    propGroup.add(planter);
    const bush = sphere(0.25, 7, mat(0x6a9a5a, { roughness: 1 }));
    bush.position.set(x, 0.75, z);
    bush.scale.y = 0.7;
    propGroup.add(bush);
  }

  // Fire hydrant (small local detail)
  function makeHydrant(x, z) {
    const g = new THREE.Group();
    g.position.set(x, 0.32, z);
    const red = mat(0xc85a4a, { roughness: 0.7 });
    const body = cyl(0.1, 0.12, 0.35, 8, red);
    body.position.y = 0.18;
    g.add(body);
    const top = sphere(0.11, 8, red);
    top.position.y = 0.38;
    g.add(top);
    const side = cyl(0.05, 0.05, 0.22, 6, red);
    side.rotation.z = Math.PI / 2;
    side.position.y = 0.22;
    g.add(side);
    propGroup.add(g);
  }
  makeHydrant(-5.5, -5.5);
  makeHydrant(2, 3.5);
  makeHydrant(-14, 1);

  // Trash can
  function makeTrash(x, z) {
    const g = new THREE.Group();
    g.position.set(x, 0.32, z);
    const can = cyl(0.18, 0.16, 0.5, 10, mat(0x5a6a5a, { roughness: 0.8 }));
    can.position.y = 0.25;
    g.add(can);
    const lid = cyl(0.2, 0.2, 0.05, 10, mat(0x4a5a4a, { roughness: 0.8 }));
    lid.position.y = 0.52;
    g.add(lid);
    propGroup.add(g);
  }
  makeTrash(-11.5, -6.5);
  makeTrash(12.5, -15.5);
  makeTrash(-18, 16);

  // A "Savannah" welcome banner on the riverfront railing idea
  const bannerPoleL = cyl(0.05, 0.05, 2.2, 8, mat(0x5a5a5a, { roughness: 0.6, metalness: 0.4 }));
  bannerPoleL.position.set(-10, 1.4, -15.2);
  propGroup.add(bannerPoleL);
  const bannerPoleR = bannerPoleL.clone();
  bannerPoleR.position.set(-6, 1.4, -15.2);
  propGroup.add(bannerPoleR);
  const banner = box(4.2, 0.7, 0.06, mat(0xf2ead8, { roughness: 0.8 }));
  banner.position.set(-8, 2.2, -15.2);
  propGroup.add(banner);
  const bannerLabel = makeLabelSprite('Historic Savannah', { fontSize: 44, scale: [3.2, 0.7, 1], bg: 'rgba(245,236,220,0.95)', fg: '#5a4a3a' });
  bannerLabel.position.set(-8, 2.2, -15.1);
  propGroup.add(bannerLabel);

  // Little birdhouse in park (surprise detail)
  const birdhouse = new THREE.Group();
  birdhouse.position.set(-30.5, 0.35, 12);
  const post = cyl(0.05, 0.06, 1.2, 8, mat(0x8a7a62, { roughness: 0.9 }));
  post.position.y = 0.6;
  birdhouse.add(post);
  const house = box(0.35, 0.35, 0.35, mat(0xd8c8a8, { roughness: 0.9 }));
  house.position.y = 1.35;
  birdhouse.add(house);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.3, 4), mat(0xb86a5a, { roughness: 0.9 }));
  roof.position.y = 1.65;
  roof.rotation.y = Math.PI / 4;
  birdhouse.add(roof);
  propGroup.add(birdhouse);

  // Dog near park (tiny detail)
  const dog = makeDog(-17, 12.5, 0.5);
  propGroup.add(dog);

  // Picnic blanket
  const blanket = box(1.2, 0.03, 0.9, mat(0xd96a6a, { roughness: 0.95 }));
  blanket.position.set(-24, 0.39, 13.5);
  blanket.rotation.y = 0.3;
  propGroup.add(blanket);
  const basket = box(0.3, 0.2, 0.22, mat(0xb08a5a, { roughness: 0.95 }));
  basket.position.set(-23.6, 0.5, 13.2);
  propGroup.add(basket);

  // Sidewalk cafe tables with striped umbrellas (Park Cafe & River Street)
  const cafeSpots = [
    [-11.8, -3.5], [-11.8, -6.6],
    [-14, -19.1], [-6, -19.1], [2, -19.1],
  ];
  cafeSpots.forEach(([x, z], i) => makeCafeTable(x, z, i));

  // Factor's Walk wrought-iron railing along upper promenade
  const iron = mat(0x3a3a36, { roughness: 0.55, metalness: 0.45 });
  const rail = box(48, 0.05, 0.05, iron);
  rail.position.set(2, 3.15, -13.5);
  propGroup.add(rail);
  const midRail = box(48, 0.04, 0.04, iron);
  midRail.position.set(2, 2.75, -13.5);
  propGroup.add(midRail);
  for (let x = -22; x <= 26; x += 1.8) {
    const post = box(0.05, 0.8, 0.05, iron);
    post.position.set(x, 2.75, -13.5);
    propGroup.add(post);
  }
}

function makeCafeTable(x, z, idx = 0) {
  const g = new THREE.Group();
  g.position.set(x, 0.3, z);
  const metal = mat(0x4a5a4a, { roughness: 0.5, metalness: 0.4 });
  const tableTop = cyl(0.38, 0.38, 0.06, 12, mat(0xf0e6d6, { roughness: 0.8 }));
  tableTop.position.y = 0.62;
  g.add(tableTop);
  const stem = cyl(0.04, 0.05, 0.6, 8, metal);
  stem.position.y = 0.3;
  g.add(stem);
  const foot = cyl(0.22, 0.22, 0.04, 10, metal);
  foot.position.y = 0.02;
  g.add(foot);

  // two chairs
  for (const side of [-1, 1]) {
    const seat = box(0.3, 0.05, 0.3, mat(0x8a6a4a, { roughness: 0.9 }));
    seat.position.set(side * 0.62, 0.4, 0);
    g.add(seat);
    const back = box(0.05, 0.4, 0.3, mat(0x8a6a4a, { roughness: 0.9 }));
    back.position.set(side * 0.76, 0.6, 0);
    g.add(back);
    for (const sz of [-0.12, 0.12]) {
      const leg = box(0.04, 0.4, 0.04, metal);
      leg.position.set(side * 0.62, 0.2, sz);
      g.add(leg);
    }
  }

  // striped umbrella
  const umbrellaColor = idx % 2 === 0 ? 0xd96a5a : 0x6a8a6a;
  const canopy = new THREE.Mesh(new THREE.ConeGeometry(0.85, 0.45, 8), mat(umbrellaColor, { roughness: 0.9 }));
  canopy.position.y = 1.75;
  canopy.castShadow = true;
  g.add(canopy);
  const finial = sphere(0.06, 8, mat(0xe8d8a8, { roughness: 0.5, metalness: 0.3 }));
  finial.position.y = 2.0;
  g.add(finial);
  // tiny cup on table
  const cup = cyl(0.05, 0.04, 0.09, 8, mat(0xf8f2e6, { roughness: 0.5 }));
  cup.position.set(0.12, 0.7, 0.06);
  g.add(cup);
  propGroup.add(g);
  return g;
}

function makeDog(x, z, rot = 0) {
  const g = new THREE.Group();
  g.position.set(x, 0.35, z);
  g.rotation.y = rot;
  const fur = mat(0xd2a86a, { roughness: 0.95 });
  const body = box(0.5, 0.22, 0.22, fur);
  body.position.y = 0.22;
  g.add(body);
  const head = box(0.22, 0.2, 0.2, fur);
  head.position.set(0.28, 0.34, 0);
  g.add(head);
  const nose = box(0.06, 0.06, 0.08, mat(0x3a2a1a, { roughness: 0.8 }));
  nose.position.set(0.4, 0.32, 0);
  g.add(nose);
  const tail = box(0.05, 0.05, 0.22, fur);
  tail.position.set(-0.28, 0.32, 0);
  tail.rotation.x = 0.5;
  g.add(tail);
  for (const [lx, lz] of [[0.15, 0.07], [0.15, -0.07], [-0.15, 0.07], [-0.15, -0.07]]) {
    const leg = box(0.05, 0.18, 0.05, fur);
    leg.position.set(lx, 0.09, lz);
    g.add(leg);
  }
  const earL = box(0.06, 0.12, 0.03, fur);
  earL.position.set(0.24, 0.4, 0.1);
  g.add(earL);
  const earR = box(0.06, 0.12, 0.03, fur);
  earR.position.set(0.24, 0.4, -0.1);
  g.add(earR);
  return g;
}

// --------------------------------------------------
// ANIMATED ACTORS
// --------------------------------------------------
function spawnVehicles() {
  // Car/trolley routes along roads
  const routes = [
    // Bull St northbound
    { type: 'car', color: 0xd96a5a, points: [[-8.8, 0.45, -22], [-8.8, 0.45, 24]], speed: 1.8, phase: 0 },
    // Bull St southbound
    { type: 'car', color: 0x6aa7c8, points: [[-7.2, 0.45, 24], [-7.2, 0.45, -22]], speed: 1.6, phase: 0.5 },
    // Bay St eastbound
    { type: 'car', color: 0xf2d06a, points: [[-28, 0.45, -10.8], [28, 0.45, -10.8]], speed: 2.0, phase: 0.1 },
    // Bay St westbound
    { type: 'trolley', color: 0x6f9a72, points: [[28, 0.45, -9.2], [-28, 0.45, -9.2]], speed: 1.4, phase: 0.0 },
    // Liberty St eastbound
    { type: 'car', color: 0x8ab88a, points: [[-20, 0.45, 5.2], [24, 0.45, 5.2]], speed: 1.7, phase: 0.35 },
    // Liberty St westbound
    { type: 'car', color: 0xe8a86a, points: [[24, 0.45, 6.8], [-20, 0.45, 6.8]], speed: 1.5, phase: 0.7 },
    // River St truck
    { type: 'truck', color: 0x9a7a6a, points: [[-30, 0.45, -17.6], [28, 0.45, -17.6]], speed: 1.2, phase: 0.2 },
    // River St car opposite
    { type: 'car', color: 0xb0c4de, points: [[28, 0.45, -16.4], [-30, 0.45, -16.4]], speed: 1.8, phase: 0.6 },
  ];

  routes.forEach((r) => {
    const v = makeCar({ color: r.color, type: r.type });
    v.position.set(r.points[0][0], r.points[0][1], r.points[0][2]);
    vehicleGroup.add(v);

    // compute route length
    let total = 0;
    const segs = [];
    for (let i = 0; i < r.points.length - 1; i++) {
      const a = new THREE.Vector3(...r.points[i]);
      const b = new THREE.Vector3(...r.points[i + 1]);
      const len = a.distanceTo(b);
      segs.push({ a, b, len });
      total += len;
    }

    vehicles.push({
      mesh: v,
      segs,
      total,
      speed: r.speed,
      offset: r.phase * total,
      type: r.type,
    });
  });

  // Horse-drawn carriage touring the oak-lined park perimeter
  const carriage = makeCarriage();
  const cPoints = [[-30, 0.4, 2], [-12, 0.4, 2], [-12, 0.4, 18], [-30, 0.4, 18]];
  const cSegs = [];
  let cTotal = 0;
  for (let i = 0; i < cPoints.length; i++) {
    const a = new THREE.Vector3(...cPoints[i]);
    const b = new THREE.Vector3(...cPoints[(i + 1) % cPoints.length]);
    const len = a.distanceTo(b);
    cSegs.push({ a, b, len });
    cTotal += len;
  }
  vehicleGroup.add(carriage);
  vehicles.push({ mesh: carriage, segs: cSegs, total: cTotal, speed: 0.85, offset: 0.15 * cTotal, type: 'carriage' });

  // A boat on the river
  const boat = makeBoat();
  boat.position.set(-10, 0.15, -31);
  vehicleGroup.add(boat);
  boats.push({ mesh: boat, dir: 1, speed: 1.1, x: -10, baseX: -10, z: -31, minX: -32, maxX: 22 });

  const boat2 = makeBoat(0x8a6a5a);
  boat2.position.set(15, 0.15, -33.5);
  boat2.rotation.y = Math.PI;
  vehicleGroup.add(boat2);
  boats.push({ mesh: boat2, dir: -1, speed: 0.8, x: 15, baseX: 15, z: -33.5, minX: -32, maxX: 22 });
}

function makeBoat(color = 0xe8e0d5) {
  const g = new THREE.Group();
  const hull = box(2.4, 0.35, 0.9, mat(color, { roughness: 0.8 }));
  hull.position.y = 0.1;
  g.add(hull);
  const bow = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.8, 4), mat(color, { roughness: 0.8 }));
  bow.rotation.z = -Math.PI / 2;
  bow.rotation.y = Math.PI / 4;
  bow.position.set(1.55, 0.1, 0);
  bow.scale.y = 1;
  g.add(bow);
  const cabin = box(0.8, 0.55, 0.65, mat(0xcfc6b8, { roughness: 0.8 }));
  cabin.position.set(-0.2, 0.48, 0);
  g.add(cabin);
  const win = box(0.05, 0.25, 0.45, mat(0xcde6f2, { roughness: 0.2, transparent: true, opacity: 0.7 }));
  win.position.set(0.22, 0.52, 0);
  g.add(win);
  // little flag
  const pole = cyl(0.02, 0.02, 0.8, 6, mat(0x8a8a8a, { roughness: 0.6 }));
  pole.position.set(-0.6, 0.75, 0);
  g.add(pole);
  const flag = box(0.35, 0.2, 0.02, mat(0xd96a5a, { roughness: 0.8 }));
  flag.position.set(-0.42, 1.0, 0);
  g.add(flag);
  g.traverse((c) => { if (c.isMesh) c.castShadow = true; });
  return g;
}

function spawnPeople() {
  const shirtColors = [0x6aa7c8, 0xd96a5a, 0x7ab87a, 0xf2d06a, 0xc9a0d8, 0xf0a06a, 0x7a8ad8, 0xe8e0d0];
  const pantsColors = [0x5a5a6a, 0x6a6a5a, 0x4a5565, 0x7a6a5a, 0x3f4f5a];

  function addWalker(path, speed, phase, opts = {}) {
    const p = makePerson({
      shirt: pick(shirtColors),
      pants: pick(pantsColors),
      skin: pick([0xe8c9a8, 0xd8b08a, 0xc99a72, 0xf0d8c0, 0xb07a5a]),
      hat: Math.random() > 0.75 ? pick([0xd8c8a0, 0x8a6a4a, 0x6a7a6a]) : null,
      scale: opts.scale || 1,
    });
    p.position.set(path[0][0], 0.35, path[0][2]);
    peopleGroup.add(p);

    let total = 0;
    const segs = [];
    for (let i = 0; i < path.length - 1; i++) {
      const a = new THREE.Vector3(...path[i]);
      const b = new THREE.Vector3(...path[i + 1]);
      const len = a.distanceTo(b);
      segs.push({ a, b, len });
      total += len;
    }
    // close loop
    const a = new THREE.Vector3(...path[path.length - 1]);
    const b = new THREE.Vector3(...path[0]);
    const len = a.distanceTo(b);
    segs.push({ a, b, len });
    total += len;

    people.push({
      mesh: p,
      segs,
      total,
      speed,
      offset: phase * total,
      phase: rand(0, Math.PI * 2),
      type: 'walker',
    });
  }

  // Park walkers looping around fountain
  addWalker([[-23,0.35,10], [-23,0.35,14], [-20,0.35,16], [-17,0.35,14], [-17,0.35,10], [-17,0.35,6], [-20,0.35,4], [-23,0.35,6]], 0.55, 0.0);
  addWalker([[-20,0.35,4.5], [-16.5,0.35,7], [-16.5,0.35,13], [-20,0.35,15.5], [-23.5,0.35,13], [-23.5,0.35,7]], 0.45, 0.35);
  addWalker([[-28,0.35,10], [-26,0.35,14], [-22,0.35,16], [-18,0.35,16], [-14,0.35,14], [-12,0.35,10], [-14,0.35,6], [-18,0.35,4], [-22,0.35,4], [-26,0.35,6]], 0.5, 0.7);

  // Sidewalk walkers in district
  addWalker([[-5.5,0.35,-5], [-5.5,0.35,2], [-5.5,0.35,10], [-5.5,0.35,16]], 0.6, 0.1);
  addWalker([[-10.5,0.35,16], [-10.5,0.35,10], [-10.5,0.35,2], [-10.5,0.35,-5]], 0.5, 0.55);
  addWalker([[2,0.35,-7.5], [8,0.35,-7.5], [16,0.35,-7.5], [22,0.35,-7.5]], 0.55, 0.2);
  addWalker([[22,0.35,-12.5], [16,0.35,-12.5], [8,0.35,-12.5], [2,0.35,-12.5]], 0.5, 0.8);

  // River street strollers
  addWalker([[-20,0.35,-18.5], [-10,0.35,-18.5], [0,0.35,-18.5], [10,0.35,-18.5], [20,0.35,-18.5]], 0.45, 0.15);
  addWalker([[18,0.35,-19.2], [8,0.35,-19.2], [-2,0.35,-19.2], [-12,0.35,-19.2], [-22,0.35,-19.2]], 0.42, 0.6);

  // Square wanderers
  addWalker([[6,0.35,4], [10,0.35,4], [10,0.35,8], [6,0.35,8]], 0.35, 0.25);
  addWalker([[10,0.35,8], [6,0.35,8], [6,0.35,4], [10,0.35,4]], 0.32, 0.75);

  // Extra park people
  addWalker([[-14,0.35,18], [-18,0.35,20], [-24,0.35,20], [-28,0.35,18]], 0.4, 0.4);

  // Static/sitting people (seated on benches / picnic)
  function addSitter(x, z, rot, opts = {}) {
    const p = makePerson({
      shirt: pick(shirtColors),
      pants: pick(pantsColors),
      skin: pick([0xe8c9a8, 0xd8b08a, 0xc99a72, 0xf0d8c0, 0xb07a5a]),
      hat: opts.hat || null,
      scale: 0.95,
    });
    p.position.set(x, 0.35, z);
    p.rotation.y = rot;
    // sitting pose: bend legs/arms slightly
    const parts = p.userData.parts;
    parts.legL.rotation.x = -Math.PI / 2;
    parts.legL.position.y = 0.32;
    parts.legL.position.z = 0.15;
    parts.legR.rotation.x = -Math.PI / 2;
    parts.legR.position.y = 0.32;
    parts.legR.position.z = 0.15;
    parts.armL.rotation.x = -0.4;
    parts.armR.rotation.x = -0.4;
    p.position.y = 0.52;
    peopleGroup.add(p);
    people.push({ mesh: p, type: 'sitter', phase: rand(0, Math.PI * 2) });
  }

  // sitters on benches around fountain
  addSitter(-24.5, 10.1, Math.PI / 2);
  addSitter(-15.5, 9.9, -Math.PI / 2);
  addSitter(-20, 5.6, 0, { hat: 0xd8c8a0 });

  // picnic people
  addSitter(-24.1, 13.4, 0.5);
  addSitter(-23.8, 13.7, -1.0);

  // person sitting on square bench
  addSitter(5.6, 6.1, Math.PI / 2);

  // standing person near trolley stop (waiting)
  function addStander(x, z, rot) {
    const p = makePerson({
      shirt: pick(shirtColors),
      pants: pick(pantsColors),
      skin: pick([0xe8c9a8, 0xd8b08a, 0xc99a72, 0xf0d8c0]),
      hat: Math.random() > 0.6 ? pick([0xd8c8a0, 0x7a6a5a]) : null,
    });
    p.position.set(x, 0.35, z);
    p.rotation.y = rot;
    peopleGroup.add(p);
    people.push({ mesh: p, type: 'stander', phase: rand(0, Math.PI * 2) });
  }
  addStander(-12.5, -6.8, 0.2);
  addStander(-11.5, -6.6, -0.3);
  addStander(4.2, 9.2, Math.PI);

  // Street musician with a brass saxophone near the park gazebo
  const musician = makePerson({
    shirt: 0xd48a5a, pants: 0x4a5565,
    skin: 0xc99a72, hat: 0x8a6a4a,
  });
  musician.position.set(-26.2, 0.35, 12.4);
  musician.rotation.y = 0.7;
  const sax = cyl(0.045, 0.07, 0.42, 8, mat(0xe0bc62, { roughness: 0.25, metalness: 0.7 }));
  sax.position.set(0.16, 0.68, 0.22);
  sax.rotation.x = 0.4;
  musician.add(sax);
  peopleGroup.add(musician);
  people.push({ mesh: musician, type: 'musician', phase: rand(0, Math.PI * 2) });

  // open instrument case on the ground
  const caseBox = box(0.55, 0.07, 0.3, mat(0x4a3a2e, { roughness: 0.8 }));
  caseBox.position.set(-25.4, 0.4, 12.8);
  caseBox.rotation.y = 0.4;
  propGroup.add(caseBox);
  const caseLid = box(0.55, 0.04, 0.28, mat(0x7a4e36, { roughness: 0.8 }));
  caseLid.position.set(-25.4, 0.47, 12.55);
  caseLid.rotation.set(-0.5, 0.4, 0);
  propGroup.add(caseLid);
  // a few coins/tips
  for (let i = 0; i < 3; i++) {
    const coin = cyl(0.04, 0.04, 0.015, 8, mat(0xe8c86a, { roughness: 0.3, metalness: 0.7 }));
    coin.position.set(-25.5 + i * 0.1, 0.45, 12.8 + rand(-0.05, 0.05));
    propGroup.add(coin);
  }
}

// --------------------------------------------------
// SKY / ATMOSPHERE / FX
// --------------------------------------------------
function buildClouds() {
  const cloudMat = mat(0xffffff, { roughness: 1, flat: false, transparent: true, opacity: 0.85 });
  const configs = [
    { x: -20, y: 22, z: -10, s: 1.2, speed: 0.15 },
    { x: 10, y: 24, z: 5, s: 1.0, speed: 0.12 },
    { x: 30, y: 20, z: -20, s: 0.9, speed: 0.18 },
    { x: -35, y: 23, z: 15, s: 1.1, speed: 0.1 },
    { x: 5, y: 26, z: -30, s: 1.3, speed: 0.08 },
  ];
  configs.forEach((c) => {
    const g = new THREE.Group();
    g.position.set(c.x, c.y, c.z);
    const blobs = [
      [0, 0, 0, 1.8, 1.0, 1.2],
      [1.4, -0.1, 0.2, 1.3, 0.8, 1.0],
      [-1.4, -0.1, -0.1, 1.4, 0.85, 1.1],
      [0.5, 0.2, -0.8, 1.1, 0.7, 0.9],
      [-0.6, 0.15, 0.8, 1.0, 0.7, 0.9],
    ];
    blobs.forEach(([bx, by, bz, sx, sy, sz]) => {
      const b = sphere(1, 8, cloudMat);
      b.position.set(bx * c.s, by * c.s, bz * c.s);
      b.scale.set(sx * c.s, sy * c.s, sz * c.s);
      b.castShadow = false;
      b.receiveShadow = false;
      g.add(b);
    });
    fxGroup.add(g);
    clouds.push({ mesh: g, speed: c.speed, baseX: c.x, range: 60 });
  });
}

function buildBirds() {
  const birdMat = mat(0x3a3a3a, { roughness: 0.8 });
  for (let i = 0; i < 6; i++) {
    const g = new THREE.Group();
    // simple V bird
    const wingL = box(0.35, 0.02, 0.08, birdMat);
    wingL.position.set(-0.15, 0, 0);
    wingL.rotation.z = 0.3;
    g.add(wingL);
    const wingR = box(0.35, 0.02, 0.08, birdMat);
    wingR.position.set(0.15, 0, 0);
    wingR.rotation.z = -0.3;
    g.add(wingR);
    const body = box(0.1, 0.04, 0.18, birdMat);
    g.add(body);
    g.position.set(rand(-20, 20), rand(12, 20), rand(-10, 15));
    g.userData = {
      phase: rand(0, Math.PI * 2),
      speed: rand(0.4, 0.8),
      radius: rand(6, 14),
      cx: rand(-10, 10),
      cz: rand(-5, 10),
      cy: rand(12, 20),
      wingL, wingR,
    };
    fxGroup.add(g);
    birds.push(g);
  }
}

function buildSunGlow() {
  // A soft visible sun sphere in the distance
  const sunGlow = new THREE.Mesh(
    new THREE.SphereGeometry(3.5, 16, 16),
    new THREE.MeshBasicMaterial({ color: 0xfff0c8, transparent: true, opacity: 0.35 })
  );
  sunGlow.position.set(55, 45, 35);
  sunGlow.name = 'sunGlow';
  fxGroup.add(sunGlow);

  const sunCore = new THREE.Mesh(
    new THREE.SphereGeometry(1.8, 16, 16),
    new THREE.MeshBasicMaterial({ color: 0xfff8de })
  );
  sunCore.position.set(55, 45, 35);
  sunCore.name = 'sunCore';
  fxGroup.add(sunCore);
}

function buildFireflies() {
  // subtle floating particles (pollen/fireflies) - more visible at night
  const count = 120;
  const geo = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const phases = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = rand(-35, 30);
    positions[i * 3 + 1] = rand(0.5, 8);
    positions[i * 3 + 2] = rand(-20, 22);
    phases[i] = rand(0, Math.PI * 2);
  }
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('phase', new THREE.BufferAttribute(phases, 1));
  const matP = new THREE.PointsMaterial({
    color: 0xfff2b0,
    size: 0.12,
    transparent: true,
    opacity: 0.0,
    sizeAttenuation: true,
    depthWrite: false,
  });
  const points = new THREE.Points(geo, matP);
  points.name = 'fireflies';
  fxGroup.add(points);
}

function buildStars() {
  const count = 220;
  const geo = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    // place on a big dome behind/above
    const theta = rand(0, Math.PI * 2);
    const phi = rand(0.1, Math.PI / 2.2);
    const r = 90;
    positions[i * 3] = Math.cos(theta) * Math.sin(phi) * r;
    positions[i * 3 + 1] = Math.cos(phi) * r * 0.8 + 10;
    positions[i * 3 + 2] = Math.sin(theta) * Math.sin(phi) * r;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const matS = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.6,
    transparent: true,
    opacity: 0,
    sizeAttenuation: true,
    depthWrite: false,
  });
  const stars = new THREE.Points(geo, matS);
  stars.name = 'stars';
  fxGroup.add(stars);
}

function buildAmbientParticles() {
  // Musical notes drifting from the saxophonist
  for (let i = 0; i < 4; i++) {
    const note = makeLabelSprite('♪', {
      fontSize: 90, scale: [0.38, 0.48, 1],
      bg: 'rgba(255,255,255,0)', fg: '#7a5a3a',
    });
    note.position.set(-26.2, 1.3, 12.4);
    note.userData.notePhase = i * 0.25;
    note.userData.noteIndex = i;
    fxGroup.add(note);
  }

  // Warm drifting pollen / petals in golden hour
  const count = 90;
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(count * 3);
  const phase = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = rand(-34, 28);
    pos[i * 3 + 1] = rand(0.6, 7);
    pos[i * 3 + 2] = rand(-20, 24);
    phase[i] = rand(0, Math.PI * 2);
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('phase', new THREE.BufferAttribute(phase, 1));
  const m = new THREE.PointsMaterial({
    color: 0xfff0c8, size: 0.11, transparent: true, opacity: 0.55,
    sizeAttenuation: true, depthWrite: false,
  });
  const pollen = new THREE.Points(geo, m);
  pollen.name = 'pollen';
  fxGroup.add(pollen);
}

function animateAmbientParticles(t) {
  fxGroup.children.forEach((o) => {
    if (o.userData.notePhase !== undefined) {
      const p = (t * 0.35 + o.userData.notePhase) % 1;
      o.position.set(
        -26.2 + Math.sin(p * 5 + o.userData.noteIndex) * 0.35 + p * 0.3,
        1.3 + p * 2.0,
        12.4 + Math.cos(p * 4 + o.userData.noteIndex) * 0.2
      );
      o.material.opacity = Math.sin(p * Math.PI) * (1 - state.blend * 0.6);
      const s = 0.6 + p * 0.5;
      o.scale.set(0.38 * s, 0.48 * s, 1);
    }
  });
  const pollen = fxGroup.getObjectByName('pollen');
  if (pollen) {
    pollen.material.opacity = lerp(0.55, 0.0, state.blend);
    const pos = pollen.geometry.attributes.position;
    const phase = pollen.geometry.attributes.phase;
    for (let i = 0; i < pos.count; i++) {
      const p = phase.getX(i);
      pos.setX(i, pos.getX(i) + Math.sin(t * 0.5 + p) * 0.0015);
      pos.setY(i, pos.getY(i) + Math.cos(t * 0.4 + p) * 0.001);
    }
    pos.needsUpdate = true;
  }
}

// --------------------------------------------------
// ANIMATION
// --------------------------------------------------
function animateVehicles(t, dt) {
  vehicles.forEach((v) => {
    const dist = (t * v.speed + v.offset) % v.total;
    let d = dist;
    let seg = v.segs[0];
    for (let i = 0; i < v.segs.length; i++) {
      if (d <= v.segs[i].len) { seg = v.segs[i]; break; }
      d -= v.segs[i].len;
    }
    const tSeg = seg.len > 0 ? d / seg.len : 0;
    const pos = new THREE.Vector3().lerpVectors(seg.a, seg.b, tSeg);
    v.mesh.position.copy(pos);

    // Face direction: our vehicles are built facing local +X
    const dir = new THREE.Vector3().subVectors(seg.b, seg.a);
    if (dir.lengthSq() > 0.0001) {
      v.mesh.rotation.y = Math.atan2(-dir.z, dir.x);
    }

    // little bob
    v.mesh.position.y = seg.a.y + Math.sin(t * 8 + v.offset) * 0.01;

    // carriage: trotting horse legs + rolling wheels
    if (v.type === 'carriage') {
      const c = v.mesh.userData.carriage;
      const gait = t * 5;
      c.legs.forEach((leg, i) => {
        leg.rotation.z = Math.sin(gait + (i % 2) * Math.PI + (i < 2 ? 0 : 1.2)) * 0.45;
      });
      c.horse.position.y = Math.abs(Math.sin(gait)) * 0.04;
      c.wheels.forEach((w, i) => { w.rotation.x = t * 2.4 * (i < 2 ? 1 : 1.5); });
    }
  });

  // boats
  boats.forEach((b) => {
    b.x += b.dir * b.speed * dt;
    if (b.x > b.maxX) { b.x = b.maxX; b.dir = -1; b.mesh.rotation.y = Math.PI; }
    if (b.x < b.minX) { b.x = b.minX; b.dir = 1; b.mesh.rotation.y = 0; }
    b.mesh.position.x = b.x;
    b.mesh.position.y = 0.12 + Math.sin(t * 1.2 + b.baseX) * 0.05;
    b.mesh.rotation.z = Math.sin(t * 1.0 + b.baseX) * 0.02;
  });
}

function animatePeople(t) {
  people.forEach((p) => {
    if (p.type === 'walker') {
      const dist = (t * p.speed + p.offset) % p.total;
      let d = dist;
      let seg = p.segs[0];
      for (let i = 0; i < p.segs.length; i++) {
        if (d <= p.segs[i].len) { seg = p.segs[i]; break; }
        d -= p.segs[i].len;
      }
      const tSeg = seg.len > 0 ? d / seg.len : 0;
      const pos = new THREE.Vector3().lerpVectors(seg.a, seg.b, tSeg);
      p.mesh.position.copy(pos);

      const dir = new THREE.Vector3().subVectors(seg.b, seg.a);
      if (dir.lengthSq() > 0.0001) {
        p.mesh.rotation.y = Math.atan2(dir.x, dir.z);
      }

      // walk cycle
      const walk = Math.sin(t * 6 + p.phase);
      const parts = p.mesh.userData.parts;
      if (parts) {
        parts.legL.rotation.x = walk * 0.6;
        parts.legR.rotation.x = -walk * 0.6;
        parts.armL.rotation.x = -walk * 0.5;
        parts.armR.rotation.x = walk * 0.5;
        parts.head.position.y = 0.9 + Math.abs(Math.sin(t * 6 + p.phase)) * 0.015;
        p.mesh.position.y = 0.35 + Math.abs(Math.sin(t * 6 + p.phase)) * 0.015;
      }
    } else if (p.type === 'sitter') {
      // gentle idle bob / head turn
      const parts = p.mesh.userData.parts;
      if (parts) {
        parts.head.rotation.y = Math.sin(t * 0.8 + p.phase) * 0.25;
        parts.armL.rotation.x = -0.4 + Math.sin(t * 0.6 + p.phase) * 0.05;
        parts.armR.rotation.x = -0.4 + Math.sin(t * 0.6 + p.phase + 1) * 0.05;
      }
    } else if (p.type === 'stander') {
      const parts = p.mesh.userData.parts;
      if (parts) {
        parts.head.rotation.y = Math.sin(t * 0.7 + p.phase) * 0.35;
        parts.armL.rotation.x = Math.sin(t * 0.5 + p.phase) * 0.05;
        parts.armR.rotation.x = -Math.sin(t * 0.5 + p.phase) * 0.05;
        p.mesh.position.y = 0.35 + Math.sin(t * 1.2 + p.phase) * 0.005;
      }
    } else if (p.type === 'musician') {
      const parts = p.mesh.userData.parts;
      if (parts) {
        parts.armL.rotation.x = -0.6 + Math.sin(t * 2.4 + p.phase) * 0.08;
        parts.armR.rotation.x = -0.7 + Math.sin(t * 2.4 + p.phase) * 0.08;
        parts.head.rotation.z = Math.sin(t * 1.8 + p.phase) * 0.08;
        p.mesh.position.y = 0.35 + Math.sin(t * 2.4 + p.phase) * 0.015;
      }
    }
  });
}

function animateTrees(t) {
  updateMossInstances(t);
}

function animateFountain(t) {
  fountainJets.forEach((jet, i) => {
    const pulse = 0.7 + Math.sin(t * 3 + jet.userData.phase) * 0.3;
    jet.scale.y = pulse;
    jet.position.y = jet.userData.baseY + (pulse - 1) * 0.25;
    jet.material.opacity = 0.45 + Math.sin(t * 2.5 + jet.userData.phase) * 0.15;
  });
}

function animateClouds(t) {
  clouds.forEach((c) => {
    c.mesh.position.x = ((c.baseX + t * c.speed + c.range / 2) % c.range) - c.range / 2;
  });
}

function animateBirds(t) {
  birds.forEach((b) => {
    const d = b.userData;
    const a = t * d.speed + d.phase;
    b.position.x = d.cx + Math.cos(a) * d.radius;
    b.position.z = d.cz + Math.sin(a) * d.radius * 0.6;
    b.position.y = d.cy + Math.sin(a * 1.5) * 0.8;
    b.rotation.y = -a + Math.PI / 2;
    const flap = Math.sin(t * 6 + d.phase) * 0.35;
    d.wingL.rotation.z = 0.2 + flap;
    d.wingR.rotation.z = -0.2 - flap;
  });
}

function animateFireflies(t) {
  const points = fxGroup.getObjectByName('fireflies');
  if (!points) return;
  const pos = points.geometry.attributes.position;
  const phase = points.geometry.attributes.phase;
  for (let i = 0; i < pos.count; i++) {
    const p = phase.getX(i);
    const baseY = pos.getY(i);
    pos.setY(i, baseY + Math.sin(t * 1.5 + p) * 0.003);
    pos.setX(i, pos.getX(i) + Math.sin(t * 0.4 + p) * 0.002);
  }
  pos.needsUpdate = true;
}

// --------------------------------------------------
// DAY / NIGHT MODE
// --------------------------------------------------
const locationLabel = document.getElementById('locationLabel');
const statPeople = document.getElementById('statPeople');
const statVehicles = document.getElementById('statVehicles');

function setMode(mode) {
  state.targetMode = mode;
  document.getElementById('btnGolden').classList.toggle('active', mode === 'golden');
  document.getElementById('btnNight').classList.toggle('active', mode === 'night');
}

function updateModeBlend(dt) {
  const target = state.targetMode === 'night' ? 1 : 0;
  state.blend = lerp(state.blend, target, 1 - Math.pow(0.04, dt));
  if (Math.abs(state.blend - target) < 0.001) state.blend = target;

  const t = state.blend;
  const g = palettes.golden;
  const n = palettes.night;

  const sky = new THREE.Color(g.sky).lerp(new THREE.Color(n.sky), t);
  const fogC = new THREE.Color(g.fog).lerp(new THREE.Color(n.fog), t);
  scene.background = sky;
  scene.fog.color.copy(fogC);
  scene.fog.density = lerp(0.0055, 0.009, t);

  renderer.toneMappingExposure = lerp(g.exposure, n.exposure, t);

  ambient.color.set(g.ambient).lerp(new THREE.Color(n.ambient), t);
  ambient.intensity = lerp(g.ambientIntensity, n.ambientIntensity, t);

  hemi.color.set(g.hemiSky).lerp(new THREE.Color(n.hemiSky), t);
  hemi.groundColor.set(g.hemiGround).lerp(new THREE.Color(n.hemiGround), t);
  hemi.intensity = lerp(g.hemiIntensity, n.hemiIntensity, t);

  sun.color.set(g.sunColor).lerp(new THREE.Color(n.sunColor), t);
  sun.intensity = lerp(g.sunIntensity, n.sunIntensity, t);
  sun.position.lerpVectors(g.sunPos, n.sunPos, t);

  fill.intensity = lerp(0.35, 0.08, t);
  fill.color.set(0xc9d8ff).lerp(new THREE.Color(0x446688), t);

  // Water
  if (waterMesh) {
    waterMesh.material.color.set(g.water).lerp(new THREE.Color(n.water), t);
    waterMesh.material.emissive.set(g.waterEmissive).lerp(new THREE.Color(n.waterEmissive), t);
    waterMesh.material.emissiveIntensity = lerp(0, 0.25, t);
    waterMesh.material.roughness = lerp(0.25, 0.18, t);
  }

  // Windows (shared glass materials, animated together)
  const winIntensity = lerp(0, 1.0, clamp((t - 0.2) / 0.8, 0, 1));
  windowGlassCache.forEach((m) => {
    if (m.userData.baseColor === undefined) m.userData.baseColor = m.color.getHex();
    if (winIntensity > 0) {
      m.emissive.setHex(0xffd786);
      m.emissiveIntensity = winIntensity * 0.85;
      m.color.setHex(m.userData.baseColor).lerp(new THREE.Color(0xfff6dc), winIntensity);
    } else {
      m.emissive.setHex(0x000000);
      m.emissiveIntensity = 0;
      m.color.setHex(m.userData.baseColor);
    }
  });

  // Street lamps
  const lampIntensity = lerp(0, 1.4, clamp((t - 0.25) / 0.75, 0, 1));
  lampGlassMat.emissiveIntensity = lampIntensity;
  streetLamps.forEach((lamp) => {
    if (lamp.light) lamp.light.intensity = lampIntensity * 1.8;
  });

  // Sun glow / stars / fireflies
  const sunGlow = fxGroup.getObjectByName('sunGlow');
  const sunCore = fxGroup.getObjectByName('sunCore');
  const stars = fxGroup.getObjectByName('stars');
  const fireflies = fxGroup.getObjectByName('fireflies');

  if (sunGlow) {
    sunGlow.material.opacity = lerp(0.35, 0.0, t);
    sunGlow.position.lerpVectors(new THREE.Vector3(55, 45, 35), new THREE.Vector3(-30, 40, -30), t);
  }
  if (sunCore) {
    sunCore.material.opacity = lerp(1, 0.0, t);
    sunCore.material.transparent = true;
    sunCore.position.lerpVectors(new THREE.Vector3(55, 45, 35), new THREE.Vector3(-30, 40, -30), t);
    // moon appearance at night
    sunCore.material.color.setHex(t > 0.5 ? 0xdde8ff : 0xfff8de);
    sunCore.scale.setScalar(lerp(1, 0.7, t));
  }
  if (stars) stars.material.opacity = lerp(0, 0.9, clamp((t - 0.35) / 0.65, 0, 1));
  if (fireflies) fireflies.material.opacity = lerp(0.0, 0.75, clamp((t - 0.3) / 0.7, 0, 1));
}

// --------------------------------------------------
// STATIC GEOMETRY BATCHING (merges by shared material)
// --------------------------------------------------
function batchGroup(group) {
  group.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(group.matrixWorld).invert();
  const byMat = new Map();
  const toRemove = [];

  group.traverse((obj) => {
    if (!obj.isMesh || obj.isInstancedMesh || obj.userData.dynamic) return;
    let p = obj.parent;
    while (p && p !== group) {
      if (p.userData.dynamic) return;
      p = p.parent;
    }
    const rel = new THREE.Matrix4().multiplyMatrices(inv, obj.matrixWorld);
    const g = obj.geometry.index ? obj.geometry.toNonIndexed() : obj.geometry.clone();
    g.applyMatrix4(rel);
    if (!g.attributes.normal) g.computeVertexNormals();
    if (!g.attributes.uv) {
      g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    }
    const key = obj.material.uuid;
    if (!byMat.has(key)) byMat.set(key, { material: obj.material, geos: [] });
    byMat.get(key).geos.push(g);
    toRemove.push(obj);
  });

  toRemove.forEach((m) => {
    if (m.parent) m.parent.remove(m);
    m.geometry.dispose();
  });

  byMat.forEach(({ material, geos }) => {
    const merged = mergeGeometries(geos, false);
    geos.forEach((g) => g.dispose());
    if (!merged) return;
    const mesh = new THREE.Mesh(merged, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  });
}

function optimizeStaticScene() {
  buildMossInstances();
  [groundGroup, roadGroup, buildingGroup, treeGroup, propGroup].forEach(batchGroup);
}

// --------------------------------------------------
// INIT / LOADING
// --------------------------------------------------
const loadingEl = document.getElementById('loading');
const loadingFill = document.getElementById('loadingFill');
const loadingText = document.getElementById('loadingText');

const loadingSteps = [
  ['Shaping the riverfront...', buildGround],
  ['Filling the Savannah River...', buildWater],
  ['Laying cobblestones & streets...', buildRoads],
  ['Raising the historic district...', buildBuildings],
  ['Crowning City Hall with gold...', buildCityHall],
  ['Raising the cathedral spires...', buildCathedral],
  ['Building River Street...', buildRiverStreet],
  ['Planting live oaks & Spanish moss...', buildTreesAndGreenery],
  ['Placing benches, lamps & little details...', buildProps],
  ['Starting the fountain...', buildForsythFountain],
  ['Setting the clouds adrift...', buildClouds],
  ['Letting birds take flight...', buildBirds],
  ['Scattering golden pollen & music notes...', buildAmbientParticles],
  ['Adding golden light & fireflies...', buildSunGlow],
  [null, buildFireflies],
  [null, buildStars],
  ['Bringing the city to life...', spawnVehicles],
  ['Welcoming the locals...', spawnPeople],
];

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function init() {
  for (let i = 0; i < loadingSteps.length; i++) {
    const [label, fn] = loadingSteps[i];
    if (label) loadingText.textContent = label;
    loadingFill.style.width = `${Math.round(((i + 1) / loadingSteps.length) * 100)}%`;
    fn();
    // yield to browser so loading bar paints
    await sleep(60);
  }

  optimizeStaticScene();

  // Stats
  statPeople.textContent = String(people.length);
  statVehicles.textContent = String(vehicles.length + boats.length);

  // A tiny extra: add a sign sprite in the park for location context
  const parkLabel = makeLabelSprite('Forsyth Park', { scale: [2.2, 0.65, 1], fontSize: 40 });
  parkLabel.position.set(-20, 5.2, 10);
  propGroup.add(parkLabel);

  // A river label
  const riverLabel = makeLabelSprite('Savannah River', { scale: [2.4, 0.65, 1], fontSize: 38, bg: 'rgba(235,245,248,0.9)', fg: '#3f5f6a' });
  riverLabel.position.set(20, 3.2, -30);
  propGroup.add(riverLabel);

  // Museum-style name plaque on the front edge of the diorama
  const titleLabel = makeLabelSprite('Savannah, Georgia', { scale: [4.0, 1.0, 1], fontSize: 52, bg: 'rgba(250,246,238,0.95)', fg: '#3f4a38' });
  titleLabel.position.set(-4, 1.3, 28.8);
  propGroup.add(titleLabel);

  await sleep(350);
  loadingEl.classList.add('hidden');
}

// --------------------------------------------------
// UI
// --------------------------------------------------
document.getElementById('btnGolden').addEventListener('click', () => setMode('golden'));
document.getElementById('btnNight').addEventListener('click', () => setMode('night'));

// Camera viewpoint presets
const views = {
  overview: { pos: [34, 26, 34], target: [-2, 2.5, 0] },
  park: { pos: [-34, 13, 24], target: [-20, 1.5, 10] },
  river: { pos: [6, 12, -2], target: [-2, 1.5, -23] },
  district: { pos: [28, 14, 22], target: [10, 2, 4] },
};
let camTween = null;

function goToView(name) {
  const v = views[name];
  if (!v) return;
  camTween = {
    fromPos: camera.position.clone(),
    fromTarget: controls.target.clone(),
    toPos: new THREE.Vector3(...v.pos),
    toTarget: new THREE.Vector3(...v.target),
    progress: 0,
  };
  document.querySelectorAll('.view-btn').forEach((b) => b.classList.toggle('active', b.dataset.view === name));
}

function updateCamTween(dt) {
  if (!camTween) return;
  camTween.progress = Math.min(1, camTween.progress + dt / 1.0);
  const p = camTween.progress;
  const e = p * p * (3 - 2 * p); // smoothstep
  camera.position.lerpVectors(camTween.fromPos, camTween.toPos, e);
  controls.target.lerpVectors(camTween.fromTarget, camTween.toTarget, e);
  if (p >= 1) camTween = null;
}

controls.addEventListener('start', () => { camTween = null; });
document.querySelectorAll('.view-btn').forEach((btn) => {
  btn.addEventListener('click', () => goToView(btn.dataset.view));
});
window.addEventListener('keydown', (e) => {
  const map = { '1': 'overview', '2': 'park', '3': 'river', '4': 'district' };
  if (map[e.key]) goToView(map[e.key]);
});

// Location label based on camera target
function updateLocationLabel() {
  const t = controls.target;
  if (t.z < -20) {
    locationLabel.textContent = 'Savannah River & River Street';
  } else if (t.x < -14 && t.z > 0) {
    locationLabel.textContent = 'Forsyth Park & Fountain';
  } else if (t.x > 10 && t.z < -5) {
    locationLabel.textContent = 'City Hall & the Riverfront';
  } else if (t.x > 8 && t.z > 2) {
    locationLabel.textContent = 'Cathedral & Historic District';
  } else if (t.z < -5) {
    locationLabel.textContent = 'Bay Street & Factor\'s Walk';
  } else {
    locationLabel.textContent = 'Historic District Squares';
  }
}

// Resize
function onResize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
}
window.addEventListener('resize', onResize);

// --------------------------------------------------
// RENDER LOOP
// --------------------------------------------------
const clock = new THREE.Clock();

function tick() {
  requestAnimationFrame(tick);
  const rawDt = clock.getDelta();
  const dt = Math.min(rawDt, 0.08);
  state.time += dt;
  const t = state.time;

  updateCamTween(Math.min(rawDt, 0.35));
  controls.update();
  updateModeBlend(dt);
  animateWater(t);
  animateVehicles(t, dt);
  animatePeople(t);
  animateTrees(t);
  animateFountain(t);
  animateClouds(t);
  animateBirds(t);
  animateFireflies(t);
  animateAmbientParticles(t);
  updateLocationLabel();

  // subtle camera drift hint? no, let user control.
  renderer.render(scene, camera);
}

// Lightweight diagnostic hook for local testing
window.__diorama = {
  scene, renderer, camera, controls, state,
  info: () => ({
    calls: renderer.info.render.calls,
    triangles: renderer.info.render.triangles,
    geometries: renderer.info.memory.geometries,
    materials: renderer.info.memory.materials,
    programs: renderer.info.programs?.length,
    lights: renderer.info.render.lights,
  }),
};

// Kick off
init().then(() => {
  // ensure first frame reflects mode
  updateModeBlend(1);
  tick();
}).catch((err) => {
  console.error(err);
  loadingText.textContent = 'Something went wrong loading the miniature. Please refresh.';
});
