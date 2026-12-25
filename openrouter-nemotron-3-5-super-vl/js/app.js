import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

/* The Miniature Chinese World — 南北阁 (Nanbeige)
 * A fully procedural, asset-free miniature world in Three.js.
 * No external models or textures: all geometry, colors and motion are code-generated.
 */

'use strict';

const CFG = {
  cycleSeconds: 80,      // one full day cycle
  worldSize: 220,
  inhabitantCount: 44,
  boatCount: 5,
  koiCount: 10,
  fireflyCount: 140,
  petalCount: 90,
};

let scene, camera, renderer, controls;
let clock = new THREE.Clock();
let time = 0;
let speed = 1;
let paused = false;
let phase = 0.28;        // 0..1 day cycle; 0.25 = dawn, 0.5 = noon, 0.75 = dusk

const mats = {};         // shared materials
const objs = {};         // key objects
const groups = {};       // object groups
const persons = [];      // inhabitants
const boats = [];
const koiList = [];

const canvas = document.getElementById('glcanvas');
const $ = (id) => document.getElementById(id);
const _v = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _m = new THREE.Matrix4();

init();
animate();

// ------------------------------------------------------------------
// setup
// ------------------------------------------------------------------
function init() {
  scene = new THREE.Scene();

  camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.5, 900);
  camera.position.set(-78, 60, 92);
  camera.lookAt(0, 8, 36);

  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.minDistance = 6;
  controls.maxDistance = 300;
  controls.maxPolarAngle = Math.PI / 2 - 0.03;
  controls.target.set(0, 7, 34);
  controls.autoRotate = false;
  controls.autoRotateSpeed = 1.0;

  // ---------- lights ----------
  const hemi = new THREE.HemisphereLight(0xaedbff, 0x5a584a, 0.6);
  scene.add(hemi);
  objs.hemi = hemi;

  const sun = new THREE.DirectionalLight(0xfff4e0, 1.4);
  sun.castShadow = true;
  sun.shadow.mapSize.width = 2048;
  sun.shadow.mapSize.height = 2048;
  sun.shadow.camera.near = 0.5;
  sun.shadow.camera.far = 360;
  sun.shadow.camera.left = sun.shadow.camera.bottom = -160;
  sun.shadow.camera.right = sun.shadow.camera.top = 160;
  sun.shadow.bias = -0.0004;
  scene.add(sun);
  objs.sun = sun;

  const moon = new THREE.DirectionalLight(0xdfe3f5, 0);
  scene.add(moon);
  objs.moon = moon;

  scene.add(new THREE.AmbientLight(0x30304a, 0.10));

  scene.fog = new THREE.Fog(0xaedbff, 22, 200);
  renderer.setClearColor(scene.fog.color);

  // ---------- procedural sun / moon sprites ----------
  objs.sunSprite = new THREE.Sprite(new THREE.SpriteMaterial({
    map: makeSunTexture(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
  }));
  objs.sunSprite.scale.set(24, 24, 1);
  scene.add(objs.sunSprite);

  objs.moonSprite = new THREE.Sprite(new THREE.SpriteMaterial({
    map: makeMoonTexture(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0
  }));
  objs.moonSprite.scale.set(18, 18, 1);
  scene.add(objs.moonSprite);

  // ---------- materials ----------
  buildMaterials();

  // ---------- world ----------
  createGround();
  createPaths();
  createPavilion();
  createPond();
  createRiver();
  createBridge();
  createRockGarden();
  createBambooGrove();
  createTrees();
  createBonsai();
  createPaperLanterns();
  createStoneLanterns();
  createBenches();
  createInhabitants();
  createBoats();
  createKoi();
  createParticles();
  createSky();

  setTime(phase);

  // ---------- UI ----------
  const btnTime = $('#btnTime');
  const btnRotate = $('#btnRotate');
  const spd = $('#spd');
  btnTime.addEventListener('click', () => {
    paused = !paused;
    btnTime.textContent = paused ? '时钟：已暂停' : '时钟：运行中';
  });
  btnRotate.addEventListener('click', () => {
    controls.autoRotate = !controls.autoRotate;
    btnRotate.textContent = controls.autoRotate ? '环视：开启' : '环视：关闭';
  });
  spd.addEventListener('input', () => { speed = parseFloat(spd.value); });

  window.addEventListener('resize', onResize);

  window.addEventListener('error', (e) => {
    const d = $('#error');
    d.style.display = 'block';
    d.textContent = 'Error: ' + (e.message || e.error || String(e));
    console.error(e);
  });
}

// ------------------------------------------------------------------
// textures (procedural, canvas-generated)
// ------------------------------------------------------------------
function makeSunTexture() {
  const c = document.createElement('canvas');
  c.width = 64; c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 30);
  g.addColorStop(0, '#fffbe8');
  g.addColorStop(0.30, '#ffd16b');
  g.addColorStop(0.70, '#ff9d3c');
  g.addColorStop(1, 'rgba(255, 110, 30, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

function makeMoonTexture() {
  const c = document.createElement('canvas');
  c.width = 64; c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 30);
  g.addColorStop(0, '#e3eafd');
  g.addColorStop(0.45, '#aec6f3');
  g.addColorStop(1, 'rgba(120, 140, 200, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

// ------------------------------------------------------------------
// materials
// ------------------------------------------------------------------
function buildMaterials() {
  const stone = new THREE.MeshStandardMaterial({ color: 0x8c897a, roughness: 0.95, flatShading: true });
  const stoneLight = new THREE.MeshStandardMaterial({ color: 0xcdcab4, roughness: 0.9, flatShading: true });
  const pillar = new THREE.MeshStandardMaterial({ color: 0x7d7766, roughness: 0.95, flatShading: true });
  const roofGold = new THREE.MeshStandardMaterial({ color: 0xc89a2e, roughness: 0.65 });
  const roofDark = new THREE.MeshStandardMaterial({ color: 0x8a6d1c, roughness: 0.75 });
  const roofEdge = new THREE.MeshStandardMaterial({ color: 0x6b5416, roughness: 0.8 });
  const wood = new THREE.MeshStandardMaterial({ color: 0x6f4a2c, roughness: 0.9 });
  const woodDark = new THREE.MeshStandardMaterial({ color: 0x4e3520, roughness: 0.9 });
  const foliage = new THREE.MeshStandardMaterial({ color: 0x639566, roughness: 1, flatShading: true });
  const foliageDark = new THREE.MeshStandardMaterial({ color: 0x4a744d, roughness: 1, flatShading: true });
  const bamboo = new THREE.MeshStandardMaterial({ color: 0x5d8e67, roughness: 0.9 });
  const bambooDark = new THREE.MeshStandardMaterial({ color: 0x3d5f44, roughness: 0.9 });
  const skin = new THREE.MeshStandardMaterial({ color: 0xe9cfa3, roughness: 1, flatShading: true });
  const tunicA = new THREE.MeshStandardMaterial({ color: 0x5b6b9a, roughness: 1, flatShading: true });
  const tunicB = new THREE.MeshStandardMaterial({ color: 0x8a4b56, roughness: 1, flatShading: true });
  const tunicC = new THREE.MeshStandardMaterial({ color: 0x6e8a5b, roughness: 1, flatShading: true });
  const tunicD = new THREE.MeshStandardMaterial({ color: 0xa87a3c, roughness: 1, flatShading: true });
  const pants = new THREE.MeshStandardMaterial({ color: 0x3a3a4a, roughness: 1, flatShading: true });
  const lanternRed = new THREE.MeshStandardMaterial({ color: 0xd9442f, emissive: 0xff7a3c, emissiveIntensity: 0.4, roughness: 0.75 });
  const lanternDark = new THREE.MeshStandardMaterial({ color: 0x7a1a15, roughness: 0.8 });
  const waterMat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 } },
    vertexShader: `
      uniform float uTime;
      varying float vWave;
      varying vec3 vNormal;
      void main(){
        vec3 p = position;
        float wave = sin(p.x * 0.40 + uTime) * 0.06;
        wave += cos(p.z * 0.40 + uTime * 1.1) * 0.05;
        wave += sin((p.x + p.z) * 0.28 + uTime * 1.7) * 0.03;
        p.y += wave;
        vWave = wave;
        vNormal = normal;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: `
      varying float vWave;
      varying vec3 vNormal;
      void main(){
        float w = clamp(vWave * 4.5 + 0.45, 0.0, 1.0);
        vec3 deep = vec3(0.055, 0.175, 0.29);
        vec3 surf = vec3(0.42, 0.70, 0.82);
        vec3 foam = vec3(0.88, 0.94, 0.99);
        vec3 c = mix(deep, surf, w);
        c = mix(c, foam, smoothstep(0.88, 1.0, w));
        float light = 0.55 + 0.45 * dot(normalize(vNormal), vec3(0.3, 1, 0.3));
        c *= light;
        gl_FragColor = vec4(c, 0.94);
      }
    `,
    transparent: true,
  });
  const riverMat = waterMat.clone();
  riverMat.uniforms.uTime = { value: 0 };
  riverMat.vertexShader = `
    uniform float uTime;
    varying float vWave;
    void main(){
      vec3 p = position;
      float wave = sin(p.x * 0.45 - uTime * 1.9) * 0.05;
      wave += cos(p.z * 0.35 + uTime * 1.4) * 0.035;
      p.y += wave;
      vWave = wave;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    }
  `;

  mats.stone = stone;
  mats.stoneLight = stoneLight;
  mats.pillar = pillar;
  mats.roofGold = roofGold;
  mats.roofDark = roofDark;
  mats.roofEdge = roofEdge;
  mats.wood = wood;
  mats.woodDark = woodDark;
  mats.foliage = foliage;
  mats.foliageDark = foliageDark;
  mats.bamboo = bamboo;
  mats.bambooDark = bambooDark;
  mats.skin = skin;
  mats.tunics = [tunicA, tunicB, tunicC, tunicD];
  mats.pants = pants;
  mats.lanternRed = lanternRed;
  mats.lanternDark = lanternDark;
  mats.water = waterMat;
  mats.river = riverMat;
  mats.bambooLeaf = new THREE.MeshStandardMaterial({ color: 0x528a57, roughness: 1, flatShading: true });
}

// ------------------------------------------------------------------
// helpers
// ------------------------------------------------------------------
function M(geo, mat, o = {}) {
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(o.x ?? 0, o.y ?? 0, o.z ?? 0);
  mesh.rotation.set(o.rx ?? 0, o.ry ?? 0, o.rz ?? 0);
  mesh.scale.set(o.sx ?? 1, o.sy ?? 1, o.sz ?? 1);
  if (o.cast) mesh.castShadow = true;
  if (o.receive) mesh.receiveShadow = true;
  return mesh;
}

// Align a mesh so its local X axis follows `tangent` and its local Z axis is world up.
function alignTo(mesh, p, tangent) {
  const x = _v.copy(tangent).normalize();
  const up = new THREE.Vector3(0, 1, 0);
  const z = up.clone();
  const y = new THREE.Vector3().crossVectors(z, x);
  _m.set(
    x.x, y.x, z.x, p.x,
    x.y, y.y, z.y, p.y,
    x.z, y.z, z.z, p.z,
    0, 0, 0, 1
  );
  mesh.matrix.copy(m);
  mesh.matrix.decompose(mesh.position, mesh.quaternion, mesh.scale);
}

function lerpColor(a, b, t) {
  return new THREE.Color().copy(a).lerp(b, t);
}

// ------------------------------------------------------------------
// ground
// ------------------------------------------------------------------
function createGround() {
  const size = CFG.worldSize;
  const seg = 52;
  const geo = new THREE.PlaneGeometry(size, size, seg, seg);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const colors = [];
  const c = new THREE.Color();
  const sand = new THREE.Color(0xe6d5b8);
  const grass = new THREE.Color(0x7e9f66);
  const earth = new THREE.Color(0x8a8877);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    let h = 0.85 * Math.sin(x / 26) * Math.cos(z / 26);
    h += 0.45 * Math.sin(x / 11 + z / 15);
    h += 0.3 * Math.cos((x - z) / 19);
    h = Math.max(h, -0.05);
    pos.setY(i, h);
    let col;
    if (h < 0.3) col = sand;
    else if (h < 0.8) col = grass;
    else col = earth;
    colors.push(col.r, col.g, col.b);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: 1, flatShading: true
  }));
  mesh.receiveShadow = true;
  scene.add(mesh);
  groups.ground = mesh;
}

// ------------------------------------------------------------------
// stone paths
// ------------------------------------------------------------------
function createPaths() {
  const grp = new THREE.Group();
  const pathMat = mats.stoneLight;
  // main path: front -> pavilion
  addPathStrip(grp, new THREE.Vector3(0, 0.04, -52), new THREE.Vector3(0, 0.04, 44), 5.2);
  // branch to pond
  addPathStrip(grp, new THREE.Vector3(0, 0.04, -8), new THREE.Vector3(-28, 0.04, -12), 3.6);
  // branch to rock garden
  addPathStrip(grp, new THREE.Vector3(8, 0.04, 16), new THREE.Vector3(58, 0.04, 12), 3.6);
  // branch to bamboo
  addPathStrip(grp, new THREE.Vector3(-2, 0.04, -16), new THREE.Vector3(-62, 0.04, -14), 3.2);
  scene.add(grp);
  groups.paths = grp;
}

function addPathStrip(grp, a, b, width) {
  const len = a.distanceTo(b);
  const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
  const tangent = new THREE.Vector3().subVectors(b, a);
  const geo = new THREE.PlaneGeometry(len, width);
  const mesh = new THREE.Mesh(geo, pathMat);
  alignTo(mesh, mid, tangent);
  mesh.position.y += 0.02;
  mesh.receiveShadow = true;
  grp.add(mesh);
}

// ------------------------------------------------------------------
// pavilion (central landmark)
// ------------------------------------------------------------------
function createPavilion() {
  const grp = new THREE.Group();
  const cx = 0, cy = 3.4, cz = 40;

  // platform (octagon)
  const platform = M(new THREE.CircleGeometry(29, 8), mats.stoneLight, { x: cx, y: cy, z: cz, rx: -Math.PI / 2, cast: true, receive: true });
  grp.add(platform);

  // veranda railing posts around platform
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const post = M(new THREE.CylinderGeometry(0.14, 0.14, 1.1, 8), mats.woodDark, {
      x: cx + Math.cos(a) * 25.5, y: cy + 1.6, z: cz + Math.sin(a) * 25.5, cast: true, receive: true
    });
    grp.add(post);
  }
  // railing rails
  for (let i = 0; i < 16; i++) {
    const a0 = (i / 16) * Math.PI * 2;
    const a1 = ((i + 1) / 16) * Math.PI * 2;
    const p0 = new THREE.Vector3(cx + Math.cos(a0) * 25.5, cy + 2.1, cz + Math.sin(a0) * 25.5);
    const p1 = new THREE.Vector3(cx + Math.cos(a1) * 25.5, cy + 2.1, cz + Math.sin(a1) * 25.5);
    const rail = M(new THREE.BoxGeometry(p0.distanceTo(p1), 0.09, 0.09), mats.woodDark, { cast: true, receive: true });
    alignTo(rail, new THREE.Vector3().addVectors(p0, p1).multiplyScalar(0.5), new THREE.Vector3().subVectors(p1, p0));
    rail.position.y = cy + 2.1;
    grp.add(rail);
  }

  // columns
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const col = M(new THREE.CylinderGeometry(0.55, 0.55, 7.2, 12), mats.pillar, {
      x: cx + Math.cos(a) * 21.5, y: cy + 3.6, z: cz + Math.sin(a) * 21.5, cast: true, receive: true
    });
    grp.add(col);
  }

  // roof tiers
  const tiers = [
    { r: 20.5, h: 2.9, y: 11.2, mat: mats.roofGold, eave: 1.35, rot: 0 },
    { r: 16.5, h: 2.5, y: 14.9, mat: mats.roofDark, eave: 1.05, rot: Math.PI / 8 },
    { r: 12.5, h: 2.1, y: 17.9, mat: mats.roofGold, eave: 0.85, rot: 0 },
  ];
  tiers.forEach((t) => {
    const roof = createRoofTier(t.r, t.h, t.eave);
    const mesh = new THREE.Mesh(roof, t.mat);
    mesh.position.set(cx, t.y, cz);
    mesh.rotation.y = t.rot;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    grp.add(mesh);
    // eave trim under corners
    const trimGeo = new THREE.ConeGeometry(t.r + 0.5, 0.35, 8, 1);
    const trim = new THREE.Mesh(trimGeo, mats.roofEdge);
    trim.position.set(cx, t.y + 0.02, cz);
    trim.rotation.y = t.rot;
    trim.castShadow = true;
    grp.add(trim);
  });

  // finial
  const finial = new THREE.Group();
  finial.position.set(cx, 20.7, cz);
  finial.add(M(new THREE.CylinderGeometry(0.28, 0.28, 1.4, 10), mats.woodDark, { y: 0.7, cast: true }));
  finial.add(M(new THREE.ConeGeometry(0.5, 0.9, 8), mats.woodDark, { y: 1.85, cast: true }));
  finial.add(M(new THREE.SphereGeometry(0.22, 10, 10), new THREE.MeshStandardMaterial({ color: 0xc89a2e }), { y: 2.5, cast: true }));
  grp.add(finial);

  // small hanging lanterns under eaves
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    addPaperLantern(grp, cx + Math.cos(a) * 18.5, 13.6, cz + Math.sin(a) * 18.5, 0.55, false);
  }

  scene.add(grp);
  groups.pavilion = grp;
}

function createRoofTier(r, h, eave) {
  const geo = new THREE.ConeGeometry(r, h, 8, 1);
  const pos = geo.attributes.position;
  const arr = pos.array;
  // vertex 0 = apex; base ring starts at index 3 (three.js ConeGeometry layout)
  // base ring vertices only (skip apex at 0 and base center at the end)
  for (let i = 3; i < 3 + 8 * 3; i += 3) {
    const x = arr[i];
    const z = arr[i + 2];
    const ang = Math.atan2(z, x);
    const lift = eave * (0.4 + 0.6 * Math.cos(4 * ang)); // corners curl up, edges sag
    arr[i + 1] += lift;
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

// ------------------------------------------------------------------
// pond
// ------------------------------------------------------------------
function createPond() {
  const grp = new THREE.Group();
  const geo = new THREE.PlaneGeometry(20, 14, 32, 20);
  geo.rotateX(-Math.PI / 2);
  const water = new THREE.Mesh(geo, mats.water);
  water.position.set(-36, 0.52, -12);
  water.receiveShadow = true;
  groups.waterMesh = water;
  grp.add(water);

  // stone coping around the pond
  const steps = 44;
  for (let i = 0; i < steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const a2 = ((i + 1) / steps) * Math.PI * 2;
    const rx = 10 * Math.cos(a);
    const rz = 7 * Math.sin(a);
    const rx2 = 10 * Math.cos(a2);
    const rz2 = 7 * Math.sin(a2);
    const stone = M(new THREE.BoxGeometry(Math.hypot(rx2 - rx, rz2 - rz) + 0.4, 0.75, 0.55), mats.stone, {
      x: -36 + (rx + rx2) / 2, y: 0.52 + 0.38, z: -12 + (rz + rz2) / 2, cast: true, receive: true
    });
    alignTo(stone, stone.position, new THREE.Vector3(rx2 - rx, 0, rz2 - rz));
    stone.position.y = 0.52 + 0.38;
    grp.add(stone);
  }

  // lotus blossoms
  for (let i = 0; i < 6; i++) {
    const a = Math.random() * Math.PI * 2;
    const rad = 6 + Math.random() * 9;
    const lotus = new THREE.Group();
    for (let j = 0; j < 7; j++) {
      const ja = (j / 7) * Math.PI * 2;
      lotus.add(M(new THREE.SphereGeometry(0.35, 6, 6), new THREE.MeshStandardMaterial({ color: 0xef8fb5, roughness: 1 }), {
        x: Math.cos(ja) * 0.5, y: 0.55 + Math.sin(ja) * 0.15, z: Math.sin(ja) * 0.5, cast: true
      }));
    }
    lotus.position.set(-36 + Math.cos(a) * rad, 0.545, -12 + Math.sin(a) * (rad * 0.62));
    grp.add(lotus);
  }

  scene.add(grp);
  groups.pond = grp;
}

// ------------------------------------------------------------------
// river / canal
// ------------------------------------------------------------------
function createRiver() {
  const grp = new THREE.Group();
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-98, 0, 24),
    new THREE.Vector3(-62, 0, 12),
    new THREE.Vector3(-8, 0, -2),
    new THREE.Vector3(32, 0, -14),
    new THREE.Vector3(78, 0, -40),
    new THREE.Vector3(110, 0, -66),
  ]);
  const segs = 22;
  for (let i = 0; i < segs; i++) {
    const t0 = i / segs;
    const t1 = (i + 1) / segs;
    const p0 = curve.getPoint(t0);
    const p1 = curve.getPoint(t1);
    const len = p0.distanceTo(p1);
    const mid = new THREE.Vector3().addVectors(p0, p1).multiplyScalar(0.5);
    const tangent = new THREE.Vector3().subVectors(p1, p0);
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(len + 1.2, 7.2), mats.river);
    alignTo(plane, mid, tangent);
    plane.position.y = 0.62;
    plane.receiveShadow = true;
    grp.add(plane);

    // banks
    const sideways = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), tangent).normalize();
    const off = sideways.clone().multiplyScalar(3.7 + 0.4);
    [1, -1].forEach((side) => {
      const bank = M(new THREE.BoxGeometry(len + 2.4, 0.55, 1.4), mats.stone, { cast: true, receive: true });
      bank.position.copy(mid).add(off.multiplyScalar(side));
      alignTo(bank, bank.position, tangent);
      bank.position.copy(mid).add(off.multiplyScalar(side));
      bank.position.y = 0.62 + 0.6;
      grp.add(bank);
    });
  }
  groups.riverCurve = curve;
  groups.riverMeshes = grp;
  scene.add(grp);
}

// ------------------------------------------------------------------
// bridge (moon bridge across the pond)
// ------------------------------------------------------------------
function createBridge() {
  const grp = new THREE.Group();
  const steps = 14;
  const start = new THREE.Vector3(-46, 0.62, -12);
  const end = new THREE.Vector3(-26, 0.62, -12);
  const apex = new THREE.Vector3(-36, 5.6, -12);
  // arch stones
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    // quadratic bezier through apex
    const p = new THREE.Vector3().lerpVectors(start, apex, t);
    const p2 = new THREE.Vector3().lerpVectors(apex, end, t);
    const pt = new THREE.Vector3().lerpVectors(p, p2, t);
    const next = new THREE.Vector3().lerpVectors(start, apex, (t + 1 / steps));
    const next2 = new THREE.Vector3().lerpVectors(apex, end, (t + 1 / steps));
    const nt = new THREE.Vector3().lerpVectors(next, next2, t + 1 / steps);
    const tan = new THREE.Vector3().subVectors(nt, pt);
    const stone = M(new THREE.BoxGeometry(0.85, 0.85, 2.2), mats.stone, { cast: true, receive: true });
    alignTo(stone, pt, tan);
    stone.position.y = pt.y;
    grp.add(stone);
  }
  // deck
  const deck = M(new THREE.BoxGeometry(24, 0.18, 2.6), mats.stoneLight, { y: 4.62, z: -12, receive: true, cast: true });
  grp.add(deck);
  // railings
  [-1, 1].forEach((side) => {
    for (let i = 0; i <= 12; i++) {
      const t = i / 12;
      const x = -46 + t * 20;
      const post = M(new THREE.CylinderGeometry(0.09, 0.09, 0.55, 6), mats.woodDark, { x, y: 4.9, z: -12 + side * 1.3, cast: true });
      grp.add(post);
    }
    const rail = M(new THREE.BoxGeometry(20, 0.08, 0.08), mats.woodDark, { y: 5.18, z: -12 + side * 1.3, cast: true });
    grp.add(rail);
  });
  scene.add(grp);
  groups.bridge = grp;
}

// ------------------------------------------------------------------
// rock garden
// ------------------------------------------------------------------
function createRockGarden() {
  const grp = new THREE.Group();
  const gravel = new THREE.Mesh(
    new THREE.CircleGeometry(20, 32),
    new THREE.MeshStandardMaterial({ color: 0xd8d0b8, roughness: 1, flatShading: true, vertexColors: true })
  );
  gravel.rotateX(-Math.PI / 2);
  gravel.position.set(58, 0.06, 12);
  gravel.receiveShadow = true;
  // vertex color noise
  const gc = gravel.geometry.attributes.position;
  const gcols = [];
  for (let i = 0; i < gc.count; i++) {
    const n = 0.5 + 0.5 * Math.sin(gc.getX(i) * 0.7) * Math.cos(gc.getZ(i) * 0.7);
    const col = new THREE.Color(0xd8d0b8).lerp(new THREE.Color(0xb8b098), n);
    gcols.push(col.r, col.g, col.b);
  }
  gravel.geometry.setAttribute('color', new THREE.Float32BufferAttribute(gcols, 3));
  gravel.geometry.computeVertexNormals();
  grp.add(gravel);

  for (let i = 0; i < 14; i++) {
    const rock = new THREE.Group();
    const nx = (Math.random() - 0.5) * 26;
    const nz = (Math.random() - 0.5) * 26;
    if (Math.hypot(nx, nz) > 15.5) continue;
    const parts = 3 + Math.floor(Math.random() * 4);
    for (let j = 0; j < parts; j++) {
      const s = 0.7 + Math.random() * 1.1;
      rock.add(M(new THREE.SphereGeometry(s, 8, 8), mats.stone, {
        x: (Math.random() - 0.5) * 1.4, y: 0.5 + Math.random() * 0.6, z: (Math.random() - 0.5) * 1.4, cast: true, receive: true
      }));
    }
    rock.position.set(58 + nx, 0.5, 12 + nz);
    grp.add(rock);
  }

  // lone pine beside garden
  const pine = new THREE.Group();
  pine.add(M(new THREE.CylinderGeometry(0.32, 0.22, 5.2, 10), mats.woodDark, { y: 2.6, cast: true }));
  for (let j = 0; j < 4; j++) {
    pine.add(M(new THREE.SphereGeometry(1.1 - j * 0.2, 10, 10), mats.foliageDark, {
      y: 4.6 - j * 1.15, cast: true
    }));
  }
  pine.position.set(42, 0, 22);
  pine.userData = { sway: Math.random() * 6 };
  grp.add(pine);
  groups.trees = groups.trees || new THREE.Group();
  groups.trees.add(pine);

  scene.add(grp);
  groups.rockGarden = grp;
}

// ------------------------------------------------------------------
// bamboo grove
// ------------------------------------------------------------------
function createBambooGrove() {
  const grp = new THREE.Group();
  for (let i = 0; i < 26; i++) {
    const x = -68 + Math.random() * 24;
    const z = -24 + Math.random() * 20;
    const h = 5.5 + Math.random() * 3.5;
    const culm = M(new THREE.CylinderGeometry(0.13, 0.10, h, 6), mats.bamboo, { x, y: h / 2, z, cast: true, receive: true });
    // rings
    for (let r = 1; r < h; r += 1.1) {
      culm.add(M(new THREE.CylinderGeometry(0.132, 0.102, 0.12, 6), mats.bambooDark, { y: r - 0.06 }));
    }
    const leaves = new THREE.Group();
    for (let j = 0; j < 4; j++) {
      const leaf = M(new THREE.CylinderGeometry(0.02, 0.16, 1.1, 4), mats.bambooLeaf, { cast: true });
      leaf.rotation.z = (j / 4) * Math.PI * 2;
      leaf.position.y = h - 0.5 - j * 0.8;
      leaf.position.z = -0.55;
      leaves.add(leaf);
    }
    culm.add(leaves);
    grp.add(culm);
    culm.userData = { baseY: h / 2, sway: Math.random() * 6, speed: 0.9 + Math.random() * 0.6, h };
  }
  scene.add(grp);
  groups.bamboo = grp;
}

// ------------------------------------------------------------------
// scattered trees
// ------------------------------------------------------------------
function createTrees() {
  const grp = new THREE.Group();
  const spots = [
    [-95, -20], [-92, 45], [-60, -55], [-30, -62], [30, -62], [85, -52],
    [98, -12], [92, 38], [62, 62], [10, 66], [-45, 62], [-88, 55]
  ];
  spots.forEach(([x, z]) => {
    const s = 0.85 + Math.random() * 0.6;
    const tree = new THREE.Group();
    const trunk = M(new THREE.CylinderGeometry(0.4 * s, 0.28 * s, 6.5 * s, 10), mats.woodDark, { y: 3.25 * s, cast: true, receive: true });
    const foliage = new THREE.Group();
    const layers = 4;
    for (let j = 0; j < layers; j++) {
      const r = 1.5 * s - j * 0.25 * s;
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2 + j * 0.3;
        foliage.add(M(new THREE.SphereGeometry(r, 9, 9), j % 2 === 0 ? mats.foliage : mats.foliageDark, {
          x: Math.cos(a) * (r * 0.55), y: 4.2 * s + j * 1.35 * s - r * 0.35, z: Math.sin(a) * (r * 0.55), cast: true
        }));
      }
    }
    tree.add(trunk, foliage);
    tree.position.set(x, 0, z);
    tree.userData = { foliage, sway: Math.random() * 6, s };
    grp.add(tree);
  });
  scene.add(grp);
  groups.trees = grp;
}

// ------------------------------------------------------------------
// bonsai
// ------------------------------------------------------------------
function createBonsai() {
  const grp = new THREE.Group();
  const tables = [
    [-16, 4.2, 26], [16, 4.2, 26], [-20, 6.4, 36], [20, 6.4, 36]
  ];
  tables.forEach(([x, y, z]) => {
    const table = new THREE.Group();
    table.add(M(new THREE.BoxGeometry(2.6, 0.5, 2.6), mats.woodDark, { y: 0.25, cast: true, receive: true }));
    for (const dx of [-1, 1]) {
      for (const dz of [-1, 1]) {
        table.add(M(new THREE.CylinderGeometry(0.18, 0.18, 2.6, 6), mats.woodDark, { x: dx * 1.05, y: -1.05, z: dz * 1.05, cast: true }));
      }
    }
    table.position.set(x, y, z);
    grp.add(table);

    const pot = new THREE.Group();
    pot.add(M(new THREE.CylinderGeometry(0.6, 0.45, 0.6, 10), mats.stone, { y: 0.2, cast: true }));
    pot.add(M(new THREE.CylinderGeometry(0.72, 0.72, 0.18, 10), mats.woodDark, { y: 0.55, cast: true }));
    pot.position.set(x, y + 1.5, z);

    const bonsai = new THREE.Group();
    const trunk = M(new THREE.CylinderGeometry(0.14, 0.06, 1.1, 6), mats.woodDark, { y: 0.65, cast: true });
    trunk.rotation.z = 0.25;
    const foliage = new THREE.Group();
    for (let j = 0; j < 6; j++) {
      const a = (j / 6) * Math.PI * 2;
      foliage.add(M(new THREE.SphereGeometry(0.42, 8, 8), mats.foliage, {
        x: Math.cos(a) * 0.5, y: 1.35 + Math.sin(a) * 0.1, z: Math.sin(a) * 0.5, cast: true
      }));
    }
    bonsai.add(trunk, foliage);
    bonsai.position.set(x, y + 1.5, z);
    bonsai.userData = { foliage, sway: Math.random() * 6 };
    grp.add(pot, bonsai);
  });
  scene.add(grp);
  groups.bonsai = grp;
}

// ------------------------------------------------------------------
// paper lanterns
// ------------------------------------------------------------------
function addPaperLantern(parent, x, y, z, scale = 1, attachLight = true) {
  const grp = new THREE.Group();
  const body = M(new THREE.CylinderGeometry(0.62 * scale, 0.62 * scale, 1.5 * scale, 10), mats.lanternRed, { y: 0, cast: false });
  grp.add(body);
  grp.add(M(new THREE.CylinderGeometry(0.72 * scale, 0.72 * scale, 0.28 * scale, 10), mats.lanternDark, { y: 0.75 * scale, cast: true }));
  grp.add(M(new THREE.CylinderGeometry(0.72 * scale, 0.72 * scale, 0.28 * scale, 10), mats.lanternDark, { y: -0.75 * scale, cast: true }));
  const tassel = M(new THREE.CylinderGeometry(0.055 * scale, 0.055 * scale, 1.1 * scale, 6), mats.lanternDark, { y: -1.35 * scale, cast: true });
  grp.add(tassel);
  let light = null;
  if (attachLight) {
    light = new THREE.PointLight(0xffb86b, 0, 14);
    light.position.set(0, 0, 0);
    grp.add(light);
  }
  grp.position.set(x, y, z);
  grp.userData = { body, light, off: Math.random() * 100, scale };
  parent.add(grp);
  return grp;
}

function createPaperLanterns() {
  const grp = new THREE.Group();
  const cx = 0, cz = 40;
  // around pavilion eaves
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.19;
    addPaperLantern(grp, cx + Math.cos(a) * 23.5, 11.2, cz + Math.sin(a) * 23.5, 0.75, true);
  }
  // along main path
  [-42, -22, -2, 18].forEach((z) => {
    [-4.5, 4.5].forEach((x) => addPaperLantern(grp, x, 0.9, z, 0.65, true));
  });
  // around pond
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    addPaperLantern(grp, -36 + Math.cos(a) * 14, 0.9, -12 + Math.sin(a) * 9, 0.6, true);
  }
  scene.add(grp);
  groups.lanterns = grp;
}

// ------------------------------------------------------------------
// stone lanterns
// ------------------------------------------------------------------
function createStoneLanterns() {
  const grp = new THREE.Group();
  const places = [
    [-6, 0.62, -14], [6, 0.62, -14], [-22, 0.62, 6], [24, 0.62, 14],
    [44, 0.62, 16], [52, 0.62, 0], [-68, 0.62, -8]
  ];
  places.forEach(([x, y, z]) => {
    const lan = new THREE.Group();
    lan.add(M(new THREE.CylinderGeometry(1.5, 1.5, 0.4, 10), mats.stone, { y: 0.2, cast: true, receive: true }));
    lan.add(M(new THREE.CylinderGeometry(0.45, 0.45, 2.2, 8), mats.stone, { y: 1.5, cast: true }));
    lan.add(M(new THREE.BoxGeometry(1.05, 1.05, 1.05, 6), mats.stone, { y: 2.85, cast: true }));
    lan.add(M(new THREE.ConeGeometry(1.25, 0.55, 8), mats.stoneDark, { y: 3.65, cast: true }));
    lan.position.set(x, y, z);
    grp.add(lan);
  });
  scene.add(grp);
  groups.stoneLanterns = grp;
}

// ------------------------------------------------------------------
// benches
// ------------------------------------------------------------------
function createBenches() {
  const grp = new THREE.Group();
  const places = [
    [-36, 3.4, 44, Math.PI / 4], [36, 3.4, 44, -Math.PI / 4],
    [-33, 3.4, 30, Math.PI / 2], [33, 3.4, 30, -Math.PI / 2],
    [0, 3.4, 76, 0], [0, 3.4, 10, Math.PI],
    [-72, 0, -8, 0.4], [88, 0, -30, -0.5]
  ];
  places.forEach(([x, y, z, ry]) => {
    const b = new THREE.Group();
    b.add(M(new THREE.BoxGeometry(1.7, 0.14, 0.55), mats.stoneLight, { y: 0.4, cast: true, receive: true }));
    b.add(M(new THREE.BoxGeometry(1.7, 0.5, 0.07), mats.woodDark, { y: 0.78, z: -0.26, cast: true }));
    for (const dx of [-0.65, 0.65]) {
      b.add(M(new THREE.CylinderGeometry(0.09, 0.09, 0.44, 6), mats.woodDark, { x: dx, y: 0.2, cast: true }));
    }
    b.position.set(x, y, z);
    b.rotation.y = ry;
    b.userData = { ry, seatY: y + 0.4 };
    grp.add(b);
  });
  scene.add(grp);
  groups.benches = grp;
}

// ------------------------------------------------------------------
// inhabitants
// ------------------------------------------------------------------
function createInhabitants() {
  const walkPaths = [
    [new THREE.Vector3(-4, 0.06, -44), new THREE.Vector3(-2, 0.06, 38)],
    [new THREE.Vector3(4, 0.06, -40), new THREE.Vector3(2, 0.06, 36)],
    [new THREE.Vector3(-47, 0.06, -10), new THREE.Vector3(-47, 0.06, 2)],
    [new THREE.Vector3(44, 0.06, 8), new THREE.Vector3(60, 0.06, 14)],
    [new THREE.Vector3(-70, 0.06, -10), new THREE.Vector3(-52, 0.06, -14)],
  ];
  const tunics = mats.tunics;

  for (let i = 0; i < CFG.inhabitantCount; i++) {
    const s = 0.42 + Math.random() * 0.34;
    const g = new THREE.Group();
    const tunic = tunics[Math.floor(Math.random() * tunics.length)];
    const head = M(new THREE.SphereGeometry(0.17 * s, 7, 7), mats.skin, { y: 0.9 * s });
    const body = M(new THREE.BoxGeometry(0.34 * s, 0.58 * s, 0.18 * s), tunic, { y: 0.6 * s });
    const mkLimb = (mat, h) => M(new THREE.CylinderGeometry(0.07 * s, 0.07 * s, h, 5), mat);
    const lArm = mkLimb(tunic, 0.5 * s); lArm.position.set(-0.2 * s, 0.78 * s, 0.02 * s);
    const rArm = mkLimb(tunic, 0.5 * s); rArm.position.set(0.2 * s, 0.78 * s, -0.02 * s);
    const lLeg = mkLimb(mats.pants, 0.42 * s); lLeg.position.set(-0.1 * s, 0.14 * s, 0);
    const rLeg = mkLimb(mats.pants, 0.42 * s); rLeg.position.set(0.1 * s, 0.14 * s, 0);
    g.add(head, body, lArm, rArm, lLeg, rLeg);
    g.userData = {
      s, lArm, rArm, lLeg, rLeg, body,
      state: i < 18 ? 'walk' : i < 30 ? 'sit' : 'gather',
      t: Math.random(),
      dir: 1,
      off: Math.random() * 100,
    };
    scene.add(g);
    persons.push(g);
  }

  // assign walkers to paths
  let wi = 0;
  persons.forEach((p) => {
    if (p.userData.state === 'walk') {
      const path = walkPaths[wi % walkPaths.length];
      wi++;
      p.userData.path = path;
      p.position.copy(path[0]);
    } else if (p.userData.state === 'sit') {
      const bench = groups.benches.children[Math.floor(Math.random() * groups.benches.children.length)];
      const side = Math.random() > 0.5 ? 1 : -1;
      p.position.set(bench.position.x + side * 0.55, bench.userData.seatY - 0.3 * s, bench.position.z);
      p.rotation.y = bench.userData.ry;
      p.userData.bench = bench;
      p.userData.faceY = bench.userData.ry;
      ud.baseY = bench.userData.seatY - 0.3 * s;
    } else {
      const cx = -44 + Math.random() * 4;
      const cz = -5 + Math.random() * 4;
      p.position.set(cx, 0.55, cz);
      p.userData.home = new THREE.Vector3(cx, 0.55, cz);
    }
  });
}

function updateInhabitants(dt) {
  persons.forEach((p) => {
    const ud = p.userData;
    const s = ud.s;
    const now = time;
    const bob = Math.sin(now * 6 + ud.off) * 0.014 * s;
    p.position.y = (ud.baseY ?? 0.55) + bob;

    if (ud.state === 'walk') {
      const [a, b] = ud.path;
      ud.t += dt * speed * 0.55 * ud.dir;
      if (ud.t > 1) { ud.t = 1; ud.dir = -1; }
      if (ud.t < 0) { ud.t = 0; ud.dir = 1; }
      _v.copy(a).lerp(b, ud.t);
      p.position.copy(_v);
      const heading = new THREE.Vector3().subVectors(b, a).normalize();
      p.rotation.y = Math.atan2(heading.x, heading.z);
      p.position.y += bob;
      const moving = Math.abs(ud.dir) > 0;
      const swing = moving ? Math.sin(now * 14 + ud.off) * 0.5 : 0;
      ud.lArm.rotation.z = -swing * 0.5;
      ud.rArm.rotation.z = swing * 0.5;
      ud.lLeg.rotation.x = swing;
      ud.rLeg.rotation.x = -swing;
      ud.body.rotation.x = Math.sin(now * 14 + ud.off) * 0.05 * (moving ? 1 : 0);
    } else if (ud.state === 'sit') {
      p.rotation.y = ud.faceY + Math.sin(now * 1.4 + ud.off) * 0.18;
    } else {
      // gather: idle chatter, turn toward group center
      _v.copy(ud.home).add(new THREE.Vector3(0, 0.9, 0));
      p.lookAt(_v);
      ud.faceY = p.rotation.y;
      ud.lArm.rotation.z = Math.sin(now * 3 + ud.off) * 0.2;
      ud.rArm.rotation.z = -Math.sin(now * 3 + ud.off) * 0.2;
      ud.lLeg.rotation.x = 0;
      ud.rLeg.rotation.x = 0;
    }
  });
}

// ------------------------------------------------------------------
// boats
// ------------------------------------------------------------------
function createBoats() {
  const curve = groups.riverCurve;
  for (let i = 0; i < CFG.boatCount; i++) {
    const u = i / CFG.boatCount;
    const boat = new THREE.Group();
    const hull = M(new THREE.BoxGeometry(1.0, 0.28, 2.3), new THREE.MeshStandardMaterial({ color: 0x5d4037, roughness: 0.9 }), { cast: true, receive: true });
    const cabin = M(new THREE.BoxGeometry(0.75, 0.42, 1.0), new THREE.MeshStandardMaterial({ color: 0x8d5a2c, roughness: 0.9 }), { y: 0.38, cast: true, receive: true });
    const roof = M(new THREE.BoxGeometry(0.88, 0.18, 1.2), new THREE.MeshStandardMaterial({ color: 0x2e2418, roughness: 0.9 }), { y: 0.68, cast: true, receive: true });
    const lamp = M(new THREE.CylinderGeometry(0.08, 0.08, 0.22, 6), new THREE.MeshStandardMaterial({ color: 0xd9442f, emissive: 0xffa84d, emissiveIntensity: 0.6 }), { y: 0.95, z: -0.42, cast: true });
    boat.add(hull, cabin, roof, lamp);
    boat.userData = { u, speed: 0.03 + Math.random() * 0.02, hull, lamp, off: i };
    boats.push(boat);
    scene.add(boat);
  }
}

function updateBoats(dt) {
  const curve = groups.riverCurve;
  boats.forEach((b) => {
    const ud = b.userData;
    ud.u = (ud.u + dt * speed * ud.speed) % 1;
    const p = curve.getPoint(ud.u);
    const tan = curve.getTangent(ud.u);
    b.position.set(p.x, 0.62 + 0.12 + Math.sin(time * 5 + ud.off) * 0.025, p.z);
    const roll = Math.sin(time * 3 + ud.off) * 0.05;
    b.rotation.set(0, Math.atan2(tan.x, tan.z), roll);
    // tiny lantern flicker
    b.userData.lamp.material.emissiveIntensity = 0.6 + Math.sin(time * 8 + ud.off) * 0.25;
  });
}

// ------------------------------------------------------------------
// koi
// ------------------------------------------------------------------
function createKoi() {
  const cx = -36, cz = -12;
  for (let i = 0; i < CFG.koiCount; i++) {
    const koi = M(new THREE.SphereGeometry(0.5, 8, 6), new THREE.MeshStandardMaterial({ color: 0xe07a24, roughness: 0.8 }), { cast: true });
    koi.scale.set(0.45, 0.32, 1.0);
    const tail = M(new THREE.ConeGeometry(0.22, 0.45, 4), new THREE.MeshStandardMaterial({ color: 0xf08a3c, roughness: 0.8 }), { z: -0.55, rx: Math.PI / 2, cast: true });
    koi.add(tail);
    koiList.push({
      mesh: koi,
      a: Math.random() * Math.PI * 2,
      speed: 0.15 + Math.random() * 0.2,
      rx: 6 + Math.random() * 10,
      rz: 3.5 + Math.random() * 5,
      off: Math.random() * 100,
    });
    scene.add(koi);
  }
}

function updateKoi(dt) {
  koiList.forEach((k) => {
    k.a += dt * speed * k.speed;
    const x = -36 + Math.cos(k.a) * k.rx;
    const z = -12 + Math.sin(k.a) * k.rz;
    const y = 0.55 + Math.sin(time * 4 + k.off) * 0.03;
    k.mesh.position.set(x, y, z);
    k.mesh.rotation.y = Math.atan2(-Math.sin(k.a) * k.rx, Math.cos(k.a) * k.rz) + Math.PI / 2;
    k.mesh.rotation.z = Math.sin(time * 7 + k.off) * 0.12;
    k.mesh.rotation.x = Math.cos(time * 5 + k.off) * 0.06;
  });
}

// ------------------------------------------------------------------
// particles: fireflies, petals, stars, clouds
// ------------------------------------------------------------------
function createParticles() {
  // fireflies
  const count = CFG.fireflyCount;
  const pos = new Float32Array(count * 3);
  const base = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    base[i * 3] = -80 + Math.random() * 160;
    base[i * 3 + 1] = 1.5 + Math.random() * 12;
    base[i * 3 + 2] = -70 + Math.random() * 140;
    pos.set(base.subarray(i * 3, i * 3 + 3), i * 3);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({ color: 0xf0e68a, size: 1.1, transparent: true, sizeAttenuation: true });
  const mesh = new THREE.Points(geo, mat);
  scene.add(mesh);
  fireflies.mesh = mesh;
  fireflies.pos = pos;
  fireflies.base = base;
  fireflies.phase = new Float32Array(count);
  for (let i = 0; i < count; i++) fireflies.phase[i] = Math.random() * Math.PI * 2;

  // petals
  const pcount = CFG.petalCount;
  const ppos = new Float32Array(pcount * 3);
  for (let i = 0; i < pcount; i++) {
    ppos[i * 3] = -100 + Math.random() * 200;
    ppos[i * 3 + 1] = 2 + Math.random() * 20;
    ppos[i * 3 + 2] = -100 + Math.random() * 200;
  }
  const pgeo = new THREE.BufferGeometry();
  pgeo.setAttribute('position', new THREE.BufferAttribute(ppos, 3));
  const pmat = new THREE.PointsMaterial({ color: 0xf29bb2, size: 1.0, transparent: true, opacity: 0.85, sizeAttenuation: true });
  const pmesh = new THREE.Points(pgeo, pmat);
  scene.add(pmesh);
  groups.petals = { mesh: pmesh, pos: ppos };

  // stars
  const scount = 260;
  const spos = new Float32Array(scount * 3);
  for (let i = 0; i < scount; i++) {
    const r = 360 + Math.random() * 260;
    const a = Math.random() * Math.PI * 2;
    const e = (Math.random() - 0.5) * 1.4;
    spos[i * 3] = Math.cos(a) * Math.cos(e) * r;
    spos[i * 3 + 1] = 200 + Math.sin(e) * r * 0.6;
    spos[i * 3 + 2] = Math.sin(a) * Math.cos(e) * r;
  }
  const sgeo = new THREE.BufferGeometry();
  sgeo.setAttribute('position', new THREE.BufferAttribute(spos, 3));
  const smat = new THREE.PointsMaterial({ color: 0xffffff, size: 1.3, transparent: true, opacity: 0, sizeAttenuation: true });
  objs.stars = new THREE.Points(sgeo, smat);
  scene.add(objs.stars);
}

// ------------------------------------------------------------------
// sky elements (sun sprite, moon sprite, clouds)
// ------------------------------------------------------------------
function createSky() {
  const grp = new THREE.Group();
  for (let i = 0; i < 7; i++) {
    const w = 10 + Math.random() * 26;
    const h = 2.5 + Math.random() * 4;
    const d = 16 + Math.random() * 22;
    const cloud = M(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0 }), { cast: false });
    cloud.position.set(-160 + Math.random() * 320, 55 + Math.random() * 40, -120 + Math.random() * 140);
    cloud.userData = { speed: 0.04 + Math.random() * 0.08 };
    grp.add(cloud);
  }
  scene.add(grp);
  groups.clouds = grp;
}

// ------------------------------------------------------------------
// time of day / lighting
// ------------------------------------------------------------------
function setTime(p) {
  phase = ((p % 1) + 1) % 1;
  const hour = (phase * 24) % 24;
  const h = Math.floor(hour);
  const m = Math.floor((hour % 1) * 60);
  $('#clock').textContent = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')} · ${periodName(h)}`;

  const alt = Math.sin((phase - 0.25) * Math.PI * 2); // -1..1
  const day = Math.max(0, alt);
  const night = 1 - day;
  const az = (phase - 0.25) * Math.PI * 2;

  // sun
  objs.sun.position.set(Math.cos(az) * 160, alt * 130, Math.sin(az) * 160);
  const warm = 1 - Math.min(day / 0.45, 1);
  objs.sun.color.setHex(0xfff3dc).lerp(new THREE.Color(0xffb74e), warm);
  objs.sun.intensity = day * 1.5;
  objs.sun.visible = day > 0.02;

  // moon
  objs.moon.position.set(-Math.cos(az) * 140, 12, -Math.sin(az) * 140);
  objs.moon.intensity = night * 0.35;
  objs.moon.visible = night > 0.1;

  // hemisphere
  const skyC = day > 0.5 ? 0xaedbff : day > 0 ? 0x5c6c90 : 0x2b2a4a;
  const groundC = day > 0.5 ? 0x7e7a64 : day > 0 ? 0x383644 : 0x161420;
  objs.hemi.color.setHex(skyC);
  objs.hemi.groundColor.setHex(groundC);
  objs.hemi.intensity = 0.45 + day * 0.55;

  // fog
  const fogC = day > 0.5 ? 0xaedbff : day > 0 ? 0x445268 : 0x12121e;
  scene.fog.color.setHex(fogC);
  scene.fog.near = 18 + night * 12;
  scene.fog.far = 200 - night * 115;
  renderer.setClearColor(fogC);

  // sprites
  objs.sunSprite.position.copy(objs.sun.position);
  objs.sunSprite.visible = day > 0.12;
  objs.moonSprite.position.copy(objs.moon.position);
  objs.moonSprite.visible = night > 0.22;

  // stars
  objs.stars.material.opacity = THREE.MathUtils.clamp(night * 0.95, 0, 1);

  // clouds tint
  groups.clouds.children.forEach((c) => {
    c.material.color.setHex(day > 0.5 ? 0xffffff : day > 0 ? 0x9aa0b0 : 0x525066);
    c.material.opacity = THREE.MathUtils.clamp((day > 0.5 ? 0.62 : day > 0 ? 0.45 : 0.28) + night * 0.3, 0, 0.85);
  });

  // lanterns
  const lanE = 0.35 + night * 1.85;
  groups.lanterns.children.forEach((l) => {
    const ud = l.userData;
    const flicker = 0.75 + 0.25 * Math.sin(time * 7 + ud.off);
    ud.body.material.emissiveIntensity = lanE * flicker;
    if (ud.light) ud.light.intensity = lanE * 0.5 * flicker;
  });
  boats.forEach((b) => {
    b.userData.lamp.material.emissiveIntensity = (0.45 + night * 1.1) * (0.75 + 0.25 * Math.sin(time * 8 + b.userData.off));
  });
}

function periodName(h) {
  if (h < 6) return '深夜';
  if (h < 12) return '早晨';
  if (h < 13) return '正午';
  if (h < 18) return '午后';
  if (h < 21) return '黄昏';
  return '夜晚';
}

// ------------------------------------------------------------------
// animation
// ------------------------------------------------------------------
function updateFireflies(dt) {
  const { pos, base, phase: ph, mesh } = fireflies;
  const night = 1 - Math.max(0, Math.sin((phase - 0.25) * Math.PI * 2));
  mesh.material.opacity = THREE.MathUtils.clamp(0.15 + night * 0.85, 0, 1);
  const count = CFG.fireflyCount;
  for (let i = 0; i < count; i++) {
    const t = time * (0.6 + i * 0.015) + ph[i];
    let x = base[i * 3] + Math.sin(t) * 1.5 + Math.cos(t * 0.7) * 1.2;
    let y = base[i * 3 + 1] + Math.sin(t * 1.3 + i) * 0.5 + Math.cos(t * 0.9) * 0.4;
    let z = base[i * 3 + 2] + Math.cos(t * 1.1) * 1.4 + Math.sin(t * 0.6) * 1.0;
    // keep within world
    x = Math.max(-95, Math.min(95, x));
    z = Math.max(-85, Math.min(60, z));
    y = Math.max(1, Math.min(14, y));
    pos[i * 3] = x;
    pos[i * 3 + 1] = y;
    pos[i * 3 + 2] = z;
  }
  mesh.geometry.attributes.position.needsUpdate = true;
}

function updatePetals(dt) {
  const { pos, mesh } = groups.petals;
  const count = CFG.petalCount;
  const night = 1 - Math.max(0, Math.sin((phase - 0.25) * Math.PI * 2));
  mesh.material.opacity = THREE.MathUtils.clamp(0.5 + night * 0.5, 0, 1);
  for (let i = 0; i < count; i++) {
    pos[i * 3 + 1] -= dt * speed * (0.09 + Math.random() * 0.06);
    pos[i * 3] += Math.sin(time + i) * dt * speed * 0.12;
    pos[i * 3 + 2] += Math.cos(time * 0.7 + i) * dt * speed * 0.08;
    if (pos[i * 3 + 1] < -1) {
      pos[i * 3 + 1] = 22 + Math.random() * 12;
      pos[i * 3] = -100 + Math.random() * 200;
      pos[i * 3 + 2] = -100 + Math.random() * 200;
    }
  }
  mesh.geometry.attributes.position.needsUpdate = true;
}

function updateTrees() {
  groups.trees.children.forEach((tree, i) => {
    const f = tree.userData.foliage;
    const a = time * 1.6 + tree.userData.sway;
    f.rotation.z = Math.sin(a) * 0.04;
    f.position.y = Math.abs(Math.sin(a * 0.7)) * 0.05;
  });
  groups.bamboo.children.forEach((culm) => {
    const ud = culm.userData;
    const a = time * ud.speed + ud.sway;
    culm.rotation.z = Math.sin(a) * 0.025;
    culm.position.y = ud.baseY + Math.sin(a * 0.8) * 0.03;
  });
  groups.bonsai.children.forEach((o) => {
    if (!o.userData) return;
    const f = o.userData.foliage;
    if (f) {
      const a = time * 1.3 + o.userData.sway;
      f.rotation.z = Math.sin(a) * 0.035;
    }
  });
}

function updateClouds(dt) {
  groups.clouds.children.forEach((c) => {
    c.position.x += dt * speed * c.userData.speed * 0.6;
    if (c.position.x > 170) c.position.x = -175;
  });
}

// ------------------------------------------------------------------
// frame
// ------------------------------------------------------------------
function animate() {
  requestAnimationFrame(animate);
  const dt = clock.getDelta();

  if (!paused) {
    time += dt * speed;
    phase += (dt * speed) / CFG.cycleSeconds;
    setTime(phase);

    // water shaders
    const mWater = groups.waterMesh.material;
    mWater.uniforms.uTime.value = time;
    groups.riverMeshes.children.forEach((c) => { c.material.uniforms.uTime.value = time; });

    // motion
    updateTrees();
    updateClouds(dt);
    updateFireflies(dt);
    updatePetals(dt);
    updateInhabitants(dt);
    updateBoats(dt);
    updateKoi(dt);

    renderer.shadowMap.needsUpdate = true;
  }

  controls.update();
  renderer.render(scene, camera);
}

// ------------------------------------------------------------------
// resize
// ------------------------------------------------------------------
function onResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}
