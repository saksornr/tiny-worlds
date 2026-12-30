import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

/* -------------------------------------------------------------------------- */
/*  RENDERER / SCENE / CAMERA                                                 */
/* -------------------------------------------------------------------------- */
const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.setClearColor(0xd9cdb8, 1);

const scene = new THREE.Scene();
const fog = new THREE.FogExp2(0xd9cdb8, 0.0085);
scene.fog = fog;

const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 200);
camera.position.set(28, 22, 28);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 1.5, 0);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.maxPolarAngle = Math.PI / 2.12;
controls.minDistance = 10;
controls.maxDistance = 70;
controls.enablePan = true;
controls.panSpeed = 0.8;
controls.rotateSpeed = 0.8;
controls.zoomSpeed = 0.7;
controls.autoRotate = false;
controls.autoRotateSpeed = 0.25;

/* -------------------------------------------------------------------------- */
/*  UTILITIES                                                                 */
/* -------------------------------------------------------------------------- */
const rand = (a = 0, b = 1) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;

function mat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.8, metalness: 0.05, ...opts });
}
function flatMat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.95, metalness: 0.02, flatShading: true, ...opts });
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
function sphere(r, seg, material) {
  const g = new THREE.SphereGeometry(r, seg, seg);
  const m = new THREE.Mesh(g, material);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}
function addTo(parent, child, x = 0, y = 0, z = 0) {
  child.position.set(x, y, z);
  parent.add(child);
  return child;
}

/* -------------------------------------------------------------------------- */
/*  LIGHTING & MOOD                                                           */
/* -------------------------------------------------------------------------- */
const ambient = new THREE.HemisphereLight(0xffe8c4, 0x7a8a6a, 0.85);
scene.add(ambient);

const sun = new THREE.DirectionalLight(0xffd59a, 1.85);
sun.position.set(18, 28, 14);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
const d = 34;
sun.shadow.camera.left = -d;
sun.shadow.camera.right = d;
sun.shadow.camera.top = d;
sun.shadow.camera.bottom = -d;
sun.shadow.camera.near = 1;
sun.shadow.camera.far = 90;
sun.shadow.bias = -0.0005;
sun.shadow.normalBias = 0.02;
scene.add(sun);
scene.add(sun.target);

const fill = new THREE.DirectionalLight(0xaec8ff, 0.25);
fill.position.set(-18, 12, -10);
scene.add(fill);

const rim = new THREE.PointLight(0xffb46a, 0.6, 80);
rim.position.set(-10, 10, 18);
scene.add(rim);

const moonLight = new THREE.DirectionalLight(0x8faed8, 0.0);
moonLight.position.set(-15, 25, -10);
scene.add(moonLight);

// A soft warm glow near the fountain square
const fountainGlow = new THREE.PointLight(0xffdca8, 0.8, 25);
fountainGlow.position.set(0, 4, 2);
scene.add(fountainGlow);

const nightGlow = new THREE.PointLight(0x9db7ff, 0, 60);
nightGlow.position.set(0, 18, 0);
scene.add(nightGlow);

const moods = {
  golden: {
    name: 'Golden Hour',
    sky: 0xdccfb2,
    fog: 0xdccfb2,
    fogDensity: 0.0085,
    ambColor: 0xffe8c4,
    ambGround: 0x7a8a6a,
    ambInt: 0.85,
    sunColor: 0xffc97a,
    sunInt: 1.85,
    sunPos: [18, 22, 14],
    fillColor: 0xaec8ff,
    fillInt: 0.25,
    rimInt: 0.6,
    moonInt: 0,
    exposure: 1.05,
    windowEmissive: 0xffe6a8,
    windowEmissiveInt: 0.15,
    fountainGlow: 0.8,
    nightGlow: 0,
    waterColor: 0x6fa7b3,
    waterDeep: 0x3f6f7a,
    sunSize: 1,
  },
  day: {
    name: 'Midday',
    sky: 0xcfe3ee,
    fog: 0xcfe3ee,
    fogDensity: 0.0065,
    ambColor: 0xffffff,
    ambGround: 0x8fa07a,
    ambInt: 1.0,
    sunColor: 0xfff6df,
    sunInt: 2.1,
    sunPos: [12, 35, 10],
    fillColor: 0xc9ddff,
    fillInt: 0.45,
    rimInt: 0.2,
    moonInt: 0,
    exposure: 1.15,
    windowEmissive: 0xfff0c0,
    windowEmissiveInt: 0.0,
    fountainGlow: 0.3,
    nightGlow: 0,
    waterColor: 0x74b6c4,
    waterDeep: 0x4a8794,
    sunSize: 1,
  },
  night: {
    name: 'Evening Glow',
    sky: 0x182435,
    fog: 0x182435,
    fogDensity: 0.011,
    ambColor: 0x7f9bc4,
    ambGround: 0x2a3340,
    ambInt: 0.28,
    sunColor: 0x6680aa,
    sunInt: 0.12,
    sunPos: [-10, 18, -12],
    fillColor: 0x4a6a9a,
    fillInt: 0.1,
    rimInt: 0.05,
    moonInt: 0.85,
    exposure: 1.25,
    windowEmissive: 0xffcc72,
    windowEmissiveInt: 1.6,
    fountainGlow: 1.4,
    nightGlow: 0.55,
    waterColor: 0x2f5568,
    waterDeep: 0x1a3442,
    sunSize: 0,
  }
};

let moodKey = 'golden';
const moodKeys = ['golden', 'day', 'night'];
const windowMats = [];
const lampLights = [];
const lampBulbs = [];
let waterUniforms = null;

function applyMood(key, immediate = false) {
  moodKey = key;
  const m = moods[key];
  const sky = new THREE.Color(m.sky);
  renderer.setClearColor(sky, 1);
  scene.fog.color.copy(sky);
  scene.fog.density = m.fogDensity;

  ambient.color.setHex(m.ambColor);
  ambient.groundColor.setHex(m.ambGround);
  ambient.intensity = m.ambInt;

  sun.color.setHex(m.sunColor);
  sun.intensity = m.sunInt;
  sun.position.set(m.sunPos[0], m.sunPos[1], m.sunPos[2]);

  fill.color.setHex(m.fillColor);
  fill.intensity = m.fillInt;
  rim.intensity = m.rimInt;
  moonLight.intensity = m.moonInt;
  renderer.toneMappingExposure = m.exposure;

  fountainGlow.intensity = m.fountainGlow;
  nightGlow.intensity = m.nightGlow;

  windowMats.forEach((wm) => {
    wm.emissive.setHex(m.windowEmissive);
    wm.emissiveIntensity = m.windowEmissiveInt * (wm.userData.baseEmissive || 1);
    wm.needsUpdate = true;
  });
  lampLights.forEach((l) => { l.intensity = key === 'night' ? 1.4 : (key === 'golden' ? 0.35 : 0.0); });
  lampBulbs.forEach((b) => {
    b.material.emissiveIntensity = key === 'night' ? 2.2 : (key === 'golden' ? 0.6 : 0.0);
  });

  if (waterUniforms) {
    waterUniforms.uColorA.value.setHex(m.waterColor);
    waterUniforms.uColorB.value.setHex(m.waterDeep);
  }

  // UI
  const label = document.getElementById('timeLabel');
  const dot = document.getElementById('timeDot');
  if (label) label.textContent = m.name;
  if (dot) {
    dot.className = 'chip-dot ' + (key === 'night' ? 'night' : key === 'day' ? 'day' : '');
  }

  // stars visibility handled in animate via global
  starsGroup.visible = key === 'night';
  firefliesGroup.visible = key === 'night' || key === 'golden';
  sunMesh.visible = key !== 'night';
  sunGlow.visible = key !== 'night';
  moonMesh.visible = key === 'night';
  moonGlow.visible = key === 'night';
}

/* -------------------------------------------------------------------------- */
/*  DIORAMA BASE                                                              */
/* -------------------------------------------------------------------------- */
const city = new THREE.Group();
scene.add(city);

const groundY = 0;

// Main grass/earth platform
const baseGeo = new THREE.CylinderGeometry(26, 27.5, 3.2, 64);
const baseMat = mat(0x8a7a63, { roughness: 1 });
const base = new THREE.Mesh(baseGeo, baseMat);
base.position.y = -1.7;
base.receiveShadow = true;
city.add(base);

// (top surface handled by landMass; keeps river area open)

// A subtle "table" plinth under the diorama for presentation
const plinthGeo = new THREE.CylinderGeometry(29.5, 31, 2.2, 64);
const plinthMat = mat(0x6d5e4c, { roughness: 0.95 });
const plinth = new THREE.Mesh(plinthGeo, plinthMat);
plinth.position.y = -4.0;
plinth.receiveShadow = true;
city.add(plinth);

const plinthRingGeo = new THREE.TorusGeometry(29.6, 0.25, 12, 80);
const plinthRingMat = mat(0x5a4d3f, { roughness: 0.9 });
const plinthRing = new THREE.Mesh(plinthRingGeo, plinthRingMat);
plinthRing.rotation.x = Math.PI / 2;
plinthRing.position.y = -2.9;
city.add(plinthRing);

// (land mass provides the green surface; river area left open for water)

/* -------------------------------------------------------------------------- */
/*  RIVER                                                                     */
/* -------------------------------------------------------------------------- */
const riverGroup = new THREE.Group();
city.add(riverGroup);

// River water surface
const waterGeo = new THREE.CircleGeometry(24.6, 64);
waterUniforms = {
  uTime: { value: 0 },
  uColorA: { value: new THREE.Color(moods.golden.waterColor) },
  uColorB: { value: new THREE.Color(moods.golden.waterDeep) },
  uSunDir: { value: new THREE.Vector3(0.5, 0.8, 0.4).normalize() }
};
const waterMat = new THREE.ShaderMaterial({
  uniforms: waterUniforms,
  vertexShader: `
    uniform float uTime;
    varying vec2 vUv;
    varying vec3 vWorld;
    varying float vWave;
    void main() {
      vUv = uv;
      vec3 pos = position;
      float w1 = sin(pos.x * 0.8 + uTime * 0.8) * 0.06;
      float w2 = sin(pos.y * 1.6 - uTime * 0.6) * 0.04;
      float w3 = sin((pos.x + pos.y) * 0.5 + uTime * 1.1) * 0.035;
      pos.z += w1 + w2 + w3;
      vWave = w1 + w2 + w3;
      vec4 world = modelMatrix * vec4(pos, 1.0);
      vWorld = world.xyz;
      gl_Position = projectionMatrix * viewMatrix * world;
    }
  `,
  fragmentShader: `
    uniform float uTime;
    uniform vec3 uColorA;
    uniform vec3 uColorB;
    uniform vec3 uSunDir;
    varying vec2 vUv;
    varying vec3 vWorld;
    varying float vWave;
    void main() {
      vec2 p = vWorld.xz * 0.15;
      float ripple = sin(p.x * 4.0 + uTime * 0.7) * 0.5 + 0.5;
      ripple += sin(p.y * 6.0 - uTime * 0.9 + p.x * 2.0) * 0.25;
      ripple += sin((p.x - p.y) * 8.0 + uTime * 0.5) * 0.15;
      ripple = clamp(ripple / 1.4, 0.0, 1.0);

      float depth = smoothstep(0.45, 0.0, vUv.y);
      vec3 col = mix(uColorA, uColorB, depth * 0.75);

      // subtle sparkle
      float sparkle = pow(max(0.0, sin(vWorld.x * 3.5 + uTime * 1.2) * sin(vWorld.z * 5.5 - uTime * 0.8)), 18.0);
      col += vec3(1.0, 0.95, 0.85) * sparkle * 0.35;

      // fresnel-ish edge brightening
      col = mix(col, uColorA * 1.15 + vec3(0.08, 0.07, 0.05), ripple * 0.25);

      // bank foam hint near top edge (where land meets water)
      float bank = smoothstep(0.54, 0.58, vUv.y) * smoothstep(0.66, 0.58, vUv.y);
      col = mix(col, vec3(0.85, 0.88, 0.84), bank * 0.25);

      gl_FragColor = vec4(col, 0.92);
    }
  `,
  transparent: true,
});
const water = new THREE.Mesh(waterGeo, waterMat);
water.rotation.x = -Math.PI / 2;
water.position.y = -0.02;
water.receiveShadow = true;
riverGroup.add(water);

// Land mass that covers the southern part (sits above water)
// Shape drawn in XY, extruded along Z, then rotateX(-PI/2):
// (x, y_shape, 0) -> (x, 0, y_shape) in world XZ, so shape Y = world Z.
const R = 24.7;
const landShape = new THREE.Shape();
landShape.moveTo(-R, -R);
landShape.absarc(0, 0, R, Math.PI + 0.35, -0.35, false); // bottom/side arc (most of circle)
landShape.lineTo(R, -6.0);
// organic riverbank edge (world Z around -6 to -8)
landShape.bezierCurveTo(18, -5.5, 12, -8.2, 6, -7.0);
landShape.bezierCurveTo(0, -5.8, -5, -8.8, -10, -7.2);
landShape.bezierCurveTo(-16, -5.8, -20, -7.0, -R, -6.2);
landShape.closePath();

function buildLandMesh() {
  const geo = new THREE.ExtrudeGeometry(landShape, { depth: 0.75, bevelEnabled: false, curveSegments: 64 });
  geo.rotateX(-Math.PI / 2);
  // After rotation, extrusion depth went to -Y. Top surface is at y=0.
  geo.translate(0, 0.1, 0);
  const m = new THREE.Mesh(geo, mat(0x8fa06a, { roughness: 1 }));
  m.receiveShadow = true;
  m.castShadow = false;
  return m;
}
const landMass = buildLandMesh();
city.add(landMass);

// Riverbank wall (quay) along the river edge
function buildQuay() {
  const quay = new THREE.Group();
  const pts = [
    [-24, -6.5], [-18, -6.8], [-12, -7.0], [-6, -8.5], [0, -6.8], [6, -7.6], [12, -8.2], [18, -5.8], [24, -6.2]
  ];
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, z1] = pts[i];
    const [x2, z2] = pts[i + 1];
    const mx = (x1 + x2) / 2;
    const mz = (z1 + z2) / 2;
    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.sqrt(dx * dx + dz * dz);
    const ang = Math.atan2(dz, dx);
    const wall = box(len + 0.2, 0.9, 1.2, mat(0x9a8a78, { roughness: 0.95 }));
    wall.position.set(mx, -0.15, mz);
    wall.rotation.y = -ang;
    wall.receiveShadow = true;
    wall.castShadow = true;
    quay.add(wall);

    // capstones
    const cap = box(len + 0.2, 0.08, 1.35, mat(0xb5a795, { roughness: 0.9 }));
    cap.position.set(mx, 0.32, mz);
    cap.rotation.y = -ang;
    cap.receiveShadow = true;
    quay.add(cap);
  }
  return quay;
}
city.add(buildQuay());

// Cobblestone River Street surface
const riverStreet = box(38, 0.12, 4.2, mat(0xa89a86, { roughness: 1 }));
riverStreet.position.set(0, 0.12, -4.2);
riverStreet.receiveShadow = true;
city.add(riverStreet);

// Cobble texture suggestion: small strips
const cobbleMat = mat(0x9c8e7c, { roughness: 1 });
for (let x = -18; x <= 18; x += 1.6) {
  for (let z = -5.8; z <= -2.6; z += 1.1) {
    if (Math.abs(x) > 18) continue;
    const stone = box(1.3, 0.03, 0.85, cobbleMat);
    stone.position.set(x + rand(-0.05, 0.05), 0.2, z + rand(-0.05, 0.05));
    stone.rotation.y = rand(-0.04, 0.04);
    stone.receiveShadow = true;
    stone.castShadow = false;
    city.add(stone);
  }
}

/* -------------------------------------------------------------------------- */
/*  ROADS, PLAZAS, TRACKS                                                     */
/* -------------------------------------------------------------------------- */
const roadMat = mat(0x8a847a, { roughness: 0.95 });
const sidewalkMat = mat(0xcfc4ad, { roughness: 0.95 });
const curbMat = mat(0xb8ab96, { roughness: 0.9 });
const grassDark = mat(0x7e915f, { roughness: 1 });

function addRoad(x, z, w, d) {
  const r = box(w, 0.06, d, roadMat);
  r.position.set(x, 0.13, z);
  r.receiveShadow = true;
  r.castShadow = false;
  city.add(r);
  return r;
}
function addSidewalk(x, z, w, d) {
  const s = box(w, 0.1, d, sidewalkMat);
  s.position.set(x, 0.14, z);
  s.receiveShadow = true;
  city.add(s);
  return s;
}

function addCurb(x, z, w, d) {
  const c = box(w, 0.14, d, curbMat);
  c.position.set(x, 0.12, z);
  c.receiveShadow = true;
  city.add(c);
  return c;
}

// Main roads
addRoad(0, 2.5, 36, 3.0);   // Bay-ish east-west road
addRoad(0, 13.5, 30, 2.6);  // southern east-west road
addRoad(-10, 8, 2.6, 20);   // west north-south
addRoad(10, 8, 2.6, 20);    // east north-south
addRoad(0, 8, 2.4, 20);     // central north-south (Bull St feel)

// Sidewalk strips along roads
addSidewalk(0, 0.6, 34, 0.8);
addSidewalk(0, 4.4, 34, 0.8);
addSidewalk(0, 11.9, 28, 0.7);
addSidewalk(0, 15.1, 28, 0.7);
addSidewalk(-11.5, 8, 0.7, 18);
addSidewalk(-8.5, 8, 0.7, 18);
addSidewalk(8.5, 8, 0.7, 18);
addSidewalk(11.5, 8, 0.7, 18);
addSidewalk(-1.4, 8, 0.6, 18);
addSidewalk(1.4, 8, 0.6, 18);

// Plaza / square ground (Forsyth-like main square)
const squareGrass = box(9.5, 0.08, 9.5, grassDark);
squareGrass.position.set(0, 0.14, 8.5);
squareGrass.receiveShadow = true;
city.add(squareGrass);

// Square border path
const squarePath = box(10.5, 0.06, 10.5, mat(0xd2c6ad, { roughness: 1 }));
squarePath.position.set(0, 0.12, 8.5);
squarePath.receiveShadow = true;
city.add(squarePath);
const squareInner = box(8.2, 0.07, 8.2, grassDark);
squareInner.position.set(0, 0.145, 8.5);
squareInner.receiveShadow = true;
city.add(squareInner);

// Smaller square (Chippewa-style) on the west
const smallSquare = box(5.5, 0.07, 5.5, mat(0x7f9360, { roughness: 1 }));
smallSquare.position.set(-10, 0.14, 8.5);
smallSquare.receiveShadow = true;
city.add(smallSquare);
const smallSquarePath = box(6.3, 0.05, 6.3, mat(0xd5c9b2, { roughness: 1 }));
smallSquarePath.position.set(-10, 0.12, 8.5);
smallSquarePath.receiveShadow = true;
city.add(smallSquarePath);
const smallSquareInner = box(4.6, 0.08, 4.6, mat(0x7f9360, { roughness: 1 }));
smallSquareInner.position.set(-10, 0.145, 8.5);
smallSquareInner.receiveShadow = true;
city.add(smallSquareInner);

// East plaza
const eastPlaza = box(5.5, 0.07, 5.5, mat(0x829663, { roughness: 1 }));
eastPlaza.position.set(10, 0.14, 8.5);
eastPlaza.receiveShadow = true;
city.add(eastPlaza);
const eastPlazaPath = box(6.3, 0.05, 6.3, mat(0xd5c9b2, { roughness: 1 }));
eastPlazaPath.position.set(10, 0.12, 8.5);
eastPlazaPath.receiveShadow = true;
city.add(eastPlazaPath);
const eastPlazaInner = box(4.6, 0.08, 4.6, mat(0x829663, { roughness: 1 }));
eastPlazaInner.position.set(10, 0.145, 8.5);
eastPlazaInner.receiveShadow = true;
city.add(eastPlazaInner);

// Street markings (simple dashed center lines)
const lineMat = mat(0xe8dcc2, { roughness: 0.7 });
for (let x = -16; x <= 16; x += 2.2) {
  const dash = box(1.0, 0.01, 0.12, lineMat);
  dash.position.set(x, 0.17, 2.5);
  dash.receiveShadow = false;
  city.add(dash);
}
for (let z = -0.5; z <= 16; z += 2.0) {
  [-10, 0, 10].forEach((x) => {
    const dash = box(0.12, 0.01, 0.9, lineMat);
    dash.position.set(x, 0.17, z);
    dash.receiveShadow = false;
    city.add(dash);
  });
}

// Streetcar tracks along River Street
const trackMat = mat(0x7a7368, { roughness: 0.5, metalness: 0.3 });
const sleeperMat = mat(0x6a5a48, { roughness: 0.95 });
for (let x = -18; x <= 18; x += 1.2) {
  const sleeper = box(0.35, 0.06, 1.7, sleeperMat);
  sleeper.position.set(x, 0.2, -3.2);
  city.add(sleeper);
}
[-3.85, -2.55].forEach((z) => {
  const rail = box(38, 0.07, 0.08, trackMat);
  rail.position.set(0, 0.26, z);
  rail.receiveShadow = true;
  city.add(rail);
});

/* -------------------------------------------------------------------------- */
/*  BUILDINGS                                                                 */
/* -------------------------------------------------------------------------- */
const buildingGroup = new THREE.Group();
city.add(buildingGroup);

function makeWindowMaterial(baseColor, litChance = 0.5) {
  const m = mat(baseColor, { roughness: 0.35, metalness: 0.1 });
  m.emissive = new THREE.Color(0xffe6a8);
  m.emissiveIntensity = 0.0;
  m.userData.baseEmissive = litChance;
  windowMats.push(m);
  return m;
}

function addWindow(parent, x, y, z, w, h, opts = {}) {
  const color = opts.color || 0x6f8fa5;
  const frameColor = opts.frame || 0xf2eadc;
  const win = box(w, h, 0.06, makeWindowMaterial(color, opts.lit ?? 0.6));
  win.position.set(x, y, z);
  win.castShadow = false;
  parent.add(win);
  // frame
  const frame = box(w + 0.1, h + 0.1, 0.03, mat(frameColor, { roughness: 0.8 }));
  frame.position.set(x, y, z + (z > 0 ? -0.02 : 0.02));
  frame.castShadow = false;
  parent.add(frame);
  return win;
}

function addShutters(parent, x, y, z, w, h, color = 0x3f6a58) {
  const shutterMat = mat(color, { roughness: 0.9 });
  const sW = w * 0.28;
  const sH = h + 0.08;
  const zOff = z > 0 ? -0.01 : 0.01;
  const left = box(sW, sH, 0.04, shutterMat);
  left.position.set(x - w * 0.65, y, z + zOff);
  left.castShadow = false;
  parent.add(left);
  const right = box(sW, sH, 0.04, shutterMat);
  right.position.set(x + w * 0.65, y, z + zOff);
  right.castShadow = false;
  parent.add(right);
}

function addBalcony(parent, x, y, z, w, depth = 0.45) {
  const iron = mat(0x2f3a3a, { roughness: 0.5, metalness: 0.35 });
  const floor = box(w, 0.06, depth, mat(0x8a7a66, { roughness: 0.9 }));
  floor.position.set(x, y, z);
  floor.castShadow = true;
  floor.receiveShadow = true;
  parent.add(floor);
  // railing
  const railH = 0.32;
  const frontZ = z + (z > 0 ? depth/2 : -depth/2);
  const rail = box(w, 0.04, 0.04, iron);
  rail.position.set(x, y + railH, frontZ);
  rail.castShadow = false;
  parent.add(rail);
  // balusters
  const count = Math.max(3, Math.floor(w / 0.25));
  for (let i = 0; i <= count; i++) {
    const bx = x - w/2 + (i / count) * w;
    const bal = box(0.04, railH, 0.04, iron);
    bal.position.set(bx, y + railH/2, frontZ);
    bal.castShadow = false;
    parent.add(bal);
  }
}

function addAwning(parent, x, y, z, w, depth = 0.6, color = 0xb65f52) {
  const aw = box(w, 0.08, depth, mat(color, { roughness: 0.85 }));
  aw.position.set(x, y, z);
  aw.rotation.x = z > 0 ? -0.15 : 0.15;
  parent.add(aw);
  // stripes suggestion via small stripes
  const stripe = mat(0xf2e8d8, { roughness: 0.85 });
  for (let i = -Math.floor(w/0.5)/2; i < Math.floor(w/0.5)/2; i += 2) {
    const s = box(0.18, 0.09, depth - 0.05, stripe);
    s.position.set(x + i * 0.45, y + 0.01, z);
    s.rotation.x = z > 0 ? -0.15 : 0.15;
    s.castShadow = false;
    parent.add(s);
  }
}

function makeBuilding(opts) {
  const {
    x, z, w, d, h, color = 0xd8cbb5, roofColor = 0x7a5a4a,
    roofType = 'flat', name = '', shutters = false, shutterColor = 0x3f6a58,
    balconies = false, awning = false, awningColor = 0xb65f52,
    windowColor = 0x7da0b8, litChance = 0.5, sign = null
  } = opts;

  const g = new THREE.Group();
  g.position.set(x, 0, z);

  // body
  const body = box(w, h, d, mat(color, { roughness: 0.9 }));
  body.position.y = h / 2 + 0.1;
  g.add(body);

  // cornice
  const cornice = box(w + 0.15, 0.12, d + 0.15, mat(roofColor, { roughness: 0.85 }));
  cornice.position.y = h + 0.12;
  g.add(cornice);

  // roof
  if (roofType === 'flat') {
    const roof = box(w + 0.25, 0.18, d + 0.25, mat(roofColor, { roughness: 0.9 }));
    roof.position.y = h + 0.28;
    g.add(roof);
  } else if (roofType === 'hip') {
    const roofH = Math.min(w, d) * 0.35;
    const roofGeo = new THREE.ConeGeometry(Math.max(w, d) * 0.72, roofH, 4);
    const roof = new THREE.Mesh(roofGeo, mat(roofColor, { roughness: 0.95, flatShading: true }));
    roof.position.y = h + 0.1 + roofH / 2;
    roof.rotation.y = Math.PI / 4;
    roof.scale.set(w / Math.max(w, d), 1, d / Math.max(w, d));
    roof.castShadow = true;
    roof.receiveShadow = true;
    g.add(roof);
  } else if (roofType === 'gable') {
    const roofH = Math.min(w, d) * 0.4;
    const shape = new THREE.Shape();
    shape.moveTo(-d / 2 - 0.15, 0);
    shape.lineTo(0, roofH);
    shape.lineTo(d / 2 + 0.15, 0);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, { depth: w + 0.2, bevelEnabled: false });
    geo.rotateY(Math.PI / 2);
    geo.translate(- (w + 0.2) / 2, h + 0.1, 0);
    const roof = new THREE.Mesh(geo, mat(roofColor, { roughness: 0.95 }));
    roof.castShadow = true;
    roof.receiveShadow = true;
    g.add(roof);
  }

  // windows
  const floors = Math.max(1, Math.floor(h / 1.2));
  const colsFront = Math.max(1, Math.floor(w / 1.0));
  const colsSide = Math.max(1, Math.floor(d / 1.0));
  const winW = Math.min(0.45, (w - 0.6) / colsFront - 0.2);
  const winH = 0.55;

  for (let f = 0; f < floors; f++) {
    const wy = 0.85 + f * 1.15;
    if (wy > h - 0.2) break;
    // front/back (z faces)
    for (let c = 0; c < colsFront; c++) {
      const wx = -w/2 + 0.55 + c * ((w - 1.1) / Math.max(1, colsFront - 1 || 1));
      const xx = colsFront === 1 ? 0 : wx;
      addWindow(g, xx, wy + 0.1, d/2 + 0.03, winW, winH, { color: windowColor, lit: litChance });
      addWindow(g, xx, wy + 0.1, -d/2 - 0.03, winW, winH, { color: windowColor, lit: litChance });
      if (shutters) {
        addShutters(g, xx, wy + 0.1, d/2 + 0.04, winW, winH, shutterColor);
        addShutters(g, xx, wy + 0.1, -d/2 - 0.04, winW, winH, shutterColor);
      }
      if (balconies && f > 0 && f < floors - 0) {
        addBalcony(g, xx, wy - 0.25 + 0.1, d/2 + 0.25, winW + 0.35, 0.4);
      }
    }
    // sides
    for (let c = 0; c < colsSide; c++) {
      const wz = -d/2 + 0.55 + c * ((d - 1.1) / Math.max(1, colsSide - 1 || 1));
      const zz = colsSide === 1 ? 0 : wz;
      const winSide = box(0.06, winH, winW, makeWindowMaterial(windowColor, litChance));
      winSide.position.set(w/2 + 0.03, wy + 0.1, zz);
      winSide.castShadow = false;
      g.add(winSide);
      const winSide2 = winSide.clone();
      winSide2.position.set(-w/2 - 0.03, wy + 0.1, zz);
      g.add(winSide2);
    }
  }

  // door
  const door = box(0.6, 0.95, 0.08, mat(0x4a3a2e, { roughness: 0.85 }));
  door.position.set(0, 0.58, d/2 + 0.04);
  g.add(door);
  const doorFrame = box(0.75, 1.05, 0.04, mat(0xefe6d6, { roughness: 0.8 }));
  doorFrame.position.set(0, 0.6, d/2 + 0.02);
  doorFrame.castShadow = false;
  g.add(doorFrame);
  // doorstep
  const step = box(0.9, 0.08, 0.35, mat(0xb8aa96, { roughness: 0.95 }));
  step.position.set(0, 0.1, d/2 + 0.25);
  step.receiveShadow = true;
  g.add(step);

  if (awning) {
    addAwning(g, 0, 1.25, d/2 + 0.45, Math.min(w - 0.4, 2.2), 0.7, awningColor);
  }

  // small rooftop AC/box detail
  if (roofType === 'flat' && Math.random() > 0.4) {
    const ac = box(0.5, 0.35, 0.5, mat(0x9a958c, { roughness: 0.9 }));
    ac.position.set(rand(-w*0.2, w*0.2), h + 0.55, rand(-d*0.2, d*0.2));
    g.add(ac);
  }

  buildingGroup.add(g);
  return g;
}

// --- River Street warehouses (brick, low, long) ---
const warehouseColors = [0x8a5a48, 0x9a6452, 0x7b5548, 0xa06a58, 0x6f4e43];
const warehouseData = [
  { x: -14, z: -0.8, w: 5.5, d: 2.6, h: 2.4 },
  { x: -7.5, z: -0.8, w: 5.0, d: 2.6, h: 2.2 },
  { x: -1.5, z: -0.8, w: 4.8, d: 2.6, h: 2.6 },
  { x: 4.5, z: -0.8, w: 5.2, d: 2.6, h: 2.3 },
  { x: 11, z: -0.8, w: 5.5, d: 2.6, h: 2.5 },
  { x: 17.5, z: -0.8, w: 4.2, d: 2.4, h: 2.1 },
];
warehouseData.forEach((b, i) => {
  const g = makeBuilding({
    ...b,
    color: warehouseColors[i % warehouseColors.length],
    roofColor: 0x5a463c,
    roofType: 'flat',
    windowColor: 0x8fb0bf,
    litChance: 0.6,
    awning: i % 2 === 0,
    awningColor: pick([0x7a8e6a, 0xb86a58, 0x6f7f62, 0xa05a4a]),
  });
  // add cargo doors / warehouse details on front
  for (let dx = -b.w/2 + 1.2; dx < b.w/2 - 0.8; dx += 1.8) {
    const cargo = box(0.9, 1.2, 0.08, mat(0x5a463a, { roughness: 0.95 }));
    cargo.position.set(b.x + dx, 0.75, b.z - b.d/2 - 0.04);
    buildingGroup.add(cargo);
    // arch hint
    const arch = box(1.05, 0.1, 0.1, mat(0xc2b39f, { roughness: 0.9 }));
    arch.position.set(b.x + dx, 1.4, b.z - b.d/2 - 0.04);
    buildingGroup.add(arch);
  }
});

// --- North side of Bay Street (south of River St) - mixed historic buildings ---
const townColors = [0xf0e6d2, 0xe8dcc5, 0xdccfb8, 0xf2e8d8, 0xd9c4b0, 0xeadfce, 0xcbbba5];
const shutterColors = [0x3d6656, 0x2f5e52, 0x5a4a3e, 0x3a5a4a, 0x6a5042];
const townBuildings = [
  { x: -16, z: 5.6, w: 2.8, d: 2.4, h: 3.4, roof: 'gable' },
  { x: -12.5, z: 5.6, w: 2.4, d: 2.2, h: 3.0, roof: 'hip' },
  { x: -5.5, z: 5.6, w: 3.2, d: 2.6, h: 3.8, roof: 'flat', balconies: true },
  { x: -2.2, z: 5.8, w: 2.2, d: 2.2, h: 3.2, roof: 'gable' },
  { x: 2.5, z: 5.6, w: 2.8, d: 2.4, h: 3.6, roof: 'hip', balconies: true },
  { x: 6.0, z: 5.8, w: 2.4, d: 2.2, h: 3.0, roof: 'flat' },
  { x: 13.5, z: 5.6, w: 3.0, d: 2.6, h: 3.5, roof: 'gable' },
  { x: 17.2, z: 5.8, w: 2.4, d: 2.2, h: 2.8, roof: 'hip' },
];
townBuildings.forEach((b, i) => {
  makeBuilding({
    x: b.x, z: b.z, w: b.w, d: b.d, h: b.h,
    color: townColors[i % townColors.length],
    roofColor: pick([0x7a5a4a, 0x6a5a52, 0x8a6a58, 0x5e4a42]),
    roofType: b.roof,
    shutters: true,
    shutterColor: shutterColors[i % shutterColors.length],
    balconies: !!b.balconies,
    awning: i % 3 === 0,
    awningColor: pick([0x8a9a72, 0xb86a5a, 0x7a8d6a]),
    windowColor: 0x7ea4b8,
    litChance: rand(0.3, 0.8)
  });
});

// --- Buildings around the squares (south side of Bay St / around squares) ---
const southBlock = [
  // row between Bay St and mid (z ~ 6-7, but keep clear of squares)
  { x: -16.5, z: 6.2, w: 2.6, d: 2.2, h: 3.2, roof: 'hip' },
  { x: -16.5, z: 10.8, w: 2.6, d: 2.2, h: 3.0, roof: 'gable' },
  { x: -5.5, z: 10.8, w: 2.8, d: 2.4, h: 3.8, roof: 'flat', balconies: true },
  { x: -2.2, z: 10.8, w: 2.0, d: 2.0, h: 2.8, roof: 'gable' },
  { x: 2.4, z: 10.8, w: 2.4, d: 2.2, h: 3.4, roof: 'hip', balconies: true },
  { x: 5.8, z: 10.8, w: 2.6, d: 2.4, h: 3.2, roof: 'flat' },
  { x: 16.5, z: 6.2, w: 2.6, d: 2.2, h: 3.0, roof: 'gable' },
  { x: 16.5, z: 10.8, w: 2.6, d: 2.2, h: 3.4, roof: 'hip' },

  // south of southern road
  { x: -14, z: 16.5, w: 3.2, d: 2.6, h: 2.8, roof: 'hip' },
  { x: -9.5, z: 16.8, w: 2.6, d: 2.2, h: 2.6, roof: 'gable' },
  { x: -5.0, z: 16.5, w: 2.8, d: 2.4, h: 3.0, roof: 'hip' },
  { x: 0.0, z: 16.8, w: 3.4, d: 2.6, h: 2.8, roof: 'gable' },
  { x: 5.2, z: 16.5, w: 2.6, d: 2.4, h: 3.2, roof: 'flat', balconies: true },
  { x: 9.8, z: 16.8, w: 2.8, d: 2.2, h: 2.6, roof: 'hip' },
  { x: 14.5, z: 16.5, w: 3.0, d: 2.6, h: 3.0, roof: 'gable' },
];
southBlock.forEach((b, i) => {
  makeBuilding({
    x: b.x, z: b.z, w: b.w, d: b.d, h: b.h,
    color: pick(townColors),
    roofColor: pick([0x7a5a4a, 0x6a5a52, 0x8a6a58, 0x5e4a42, 0x76604e]),
    roofType: b.roof,
    shutters: Math.random() > 0.3,
    shutterColor: pick(shutterColors),
    balconies: !!b.balconies,
    awning: Math.random() > 0.7,
    awningColor: pick([0x8a9a72, 0xb86a5a, 0x7a8d6a, 0xa5a07a]),
    windowColor: 0x7ea4b8,
    litChance: rand(0.3, 0.8)
  });
});

/* -------------------------------------------------------------------------- */
/*  LANDMARK: SAVANNAH CITY HALL (GOLD DOME)                                  */
/* -------------------------------------------------------------------------- */
function buildCityHall() {
  const g = new THREE.Group();
  g.position.set(15.5, 0, 0.8);

  const stone = mat(0xd8ccb8, { roughness: 0.85 });
  const stoneDark = mat(0xc8bba5, { roughness: 0.88 });
  const trim = mat(0xefe6d6, { roughness: 0.8 });

  // base/podium
  const base = box(4.2, 0.6, 3.4, stoneDark);
  base.position.y = 0.4;
  g.add(base);
  const steps = box(2.0, 0.25, 0.8, mat(0xcfc2ad, { roughness: 0.95 }));
  steps.position.set(0, 0.18, 2.0);
  g.add(steps);
  const steps2 = box(1.6, 0.15, 0.5, mat(0xd6c9b5, { roughness: 0.95 }));
  steps2.position.set(0, 0.32, 2.2);
  g.add(steps2);

  // main body
  const body = box(3.6, 3.2, 2.8, stone);
  body.position.y = 2.2;
  g.add(body);

  // columns/pilasters on front
  for (let i = -1; i <= 1; i++) {
    const col = cyl(0.16, 0.18, 2.8, 10, trim);
    col.position.set(i * 1.1, 2.1, 1.5);
    col.castShadow = true;
    g.add(col);
    const cap = box(0.42, 0.12, 0.42, trim);
    cap.position.set(i * 1.1, 3.55, 1.5);
    g.add(cap);
  }

  // pediment
  const pedShape = new THREE.Shape();
  pedShape.moveTo(-2.0, 0);
  pedShape.lineTo(0, 0.9);
  pedShape.lineTo(2.0, 0);
  pedShape.closePath();
  const pedGeo = new THREE.ExtrudeGeometry(pedShape, { depth: 0.3, bevelEnabled: false });
  pedGeo.translate(0, 3.8, 1.25);
  const ped = new THREE.Mesh(pedGeo, stoneDark);
  ped.castShadow = true;
  ped.receiveShadow = true;
  g.add(ped);

  // upper tier
  const upper = box(2.4, 1.2, 2.0, stone);
  upper.position.y = 4.4;
  g.add(upper);

  // windows on body
  for (let row = 0; row < 2; row++) {
    for (let col = -1; col <= 1; col++) {
      const wy = 1.4 + row * 1.2;
      addWindow(g, col * 1.0, wy, 1.43, 0.45, 0.7, { color: 0x89b2c8, frame: 0xf3ecdf, lit: 0.7 });
      addWindow(g, col * 1.0, wy, -1.43, 0.45, 0.7, { color: 0x89b2c8, frame: 0xf3ecdf, lit: 0.7 });
    }
  }
  // side windows
  for (let row = 0; row < 2; row++) {
    for (let col = -0; col <= 0; col++) {
      const wy = 1.4 + row * 1.2;
      [-1, 1].forEach((side) => {
        const w = box(0.06, 0.7, 0.45, makeWindowMaterial(0x89b2c8, 0.7));
        w.position.set(side * 1.83, wy, col * 0.7);
        g.add(w);
      });
    }
  }

  // door
  const door = box(0.8, 1.3, 0.1, mat(0x4a3f35, { roughness: 0.8 }));
  door.position.set(0, 1.25, 1.45);
  g.add(door);
  const doorArch = box(0.95, 0.15, 0.12, trim);
  doorArch.position.set(0, 1.95, 1.45);
  g.add(doorArch);

  // dome drum
  const drum = cyl(1.05, 1.2, 1.0, 16, stoneDark);
  drum.position.y = 5.5;
  g.add(drum);
  // drum windows
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const wx = Math.cos(a) * 1.06;
    const wz = Math.sin(a) * 1.06;
    const win = box(0.25, 0.4, 0.06, makeWindowMaterial(0xcfe2f0, 0.9));
    win.position.set(wx, 5.5, wz);
    win.rotation.y = -a + Math.PI / 2;
    win.castShadow = false;
    g.add(win);
  }

  // GOLD DOME
  const domeMat = mat(0xd8b24a, { roughness: 0.25, metalness: 0.65 });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1.15, 20, 16, 0, Math.PI * 2, 0, Math.PI / 2), domeMat);
  dome.position.y = 6.0;
  dome.castShadow = true;
  dome.receiveShadow = true;
  g.add(dome);

  // dome cap
  const cap = cyl(0.12, 0.25, 0.4, 10, mat(0xd4a83e, { roughness: 0.3, metalness: 0.6 }));
  cap.position.y = 7.25;
  g.add(cap);
  const spire = cyl(0.04, 0.08, 0.8, 8, mat(0xd4a83e, { roughness: 0.3, metalness: 0.6 }));
  spire.position.y = 7.8;
  g.add(spire);
  // finial
  const finial = sphere(0.09, 8, mat(0xe8c86a, { roughness: 0.2, metalness: 0.7 }));
  finial.position.y = 8.25;
  g.add(finial);

  // clock face suggestion
  [0, Math.PI/2, Math.PI, -Math.PI/2].forEach((a) => {
    const face = new THREE.Mesh(new THREE.CircleGeometry(0.32, 16), mat(0xf5f0e4, { roughness: 0.6 }));
    face.position.set(Math.cos(a) * 1.22, 5.5, Math.sin(a) * 1.22);
    face.rotation.y = -a + Math.PI / 2;
    g.add(face);
    const hand = box(0.04, 0.2, 0.01, mat(0x333333));
    hand.position.set(Math.cos(a) * 1.23, 5.58, Math.sin(a) * 1.23);
    hand.rotation.y = -a + Math.PI / 2;
    g.add(hand);
  });

  // small flag
  const pole = cyl(0.02, 0.02, 0.8, 6, mat(0x888888, { metalness: 0.4, roughness: 0.4 }));
  pole.position.set(0, 8.7, 0);
  g.add(pole);
  const flag = box(0.45, 0.25, 0.02, mat(0xc45044, { roughness: 0.8 }));
  flag.position.set(0.24, 8.95, 0);
  g.add(flag);

  buildingGroup.add(g);
  return g;
}
buildCityHall();

/* -------------------------------------------------------------------------- */
/*  LANDMARK: FORSYTH PARK FOUNTAIN                                           */
/* -------------------------------------------------------------------------- */
const fountainGroup = new THREE.Group();
fountainGroup.position.set(0, 0.18, 8.5);
city.add(fountainGroup);

function buildFountain() {
  const stone = mat(0xe8e2d8, { roughness: 0.7 });
  const stone2 = mat(0xded7ca, { roughness: 0.75 });
  const waterBlue = mat(0x8ec8d8, { roughness: 0.2, metalness: 0.1, transparent: true, opacity: 0.85 });

  // basin
  const basinBase = cyl(2.1, 2.3, 0.25, 24, stone2);
  basinBase.position.y = 0.12;
  fountainGroup.add(basinBase);
  const basinRim = new THREE.Mesh(new THREE.TorusGeometry(2.0, 0.12, 10, 32), stone);
  basinRim.rotation.x = Math.PI / 2;
  basinRim.position.y = 0.28;
  basinRim.receiveShadow = true;
  fountainGroup.add(basinRim);
  const waterSurface = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 1.9, 0.12, 24), waterBlue);
  waterSurface.position.y = 0.22;
  fountainGroup.add(waterSurface);

  // central pedestal
  const pedestal = cyl(0.45, 0.6, 0.7, 12, stone);
  pedestal.position.y = 0.6;
  fountainGroup.add(pedestal);

  // second tier
  const bowl1 = cyl(0.95, 0.35, 0.35, 16, stone2);
  bowl1.position.y = 1.05;
  fountainGroup.add(bowl1);
  const bowl1Water = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.08, 16), waterBlue);
  bowl1Water.position.y = 1.2;
  fountainGroup.add(bowl1Water);
  const bowl1Rim = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.07, 8, 24), stone);
  bowl1Rim.rotation.x = Math.PI / 2;
  bowl1Rim.position.y = 1.23;
  fountainGroup.add(bowl1Rim);

  // column
  const col = cyl(0.18, 0.25, 0.9, 10, stone);
  col.position.y = 1.7;
  fountainGroup.add(col);

  // top tier
  const bowl2 = cyl(0.55, 0.2, 0.25, 14, stone2);
  bowl2.position.y = 2.2;
  fountainGroup.add(bowl2);
  const bowl2Water = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.06, 14), waterBlue);
  bowl2Water.position.y = 2.3;
  fountainGroup.add(bowl2Water);

  // top finial
  const finial = sphere(0.18, 10, stone);
  finial.position.y = 2.55;
  fountainGroup.add(finial);
  const tip = cyl(0.05, 0.1, 0.35, 8, stone);
  tip.position.y = 2.8;
  fountainGroup.add(tip);
  const topBall = sphere(0.08, 8, stone);
  topBall.position.y = 3.0;
  fountainGroup.add(topBall);

  // little spouts / figures suggestion (small spheres around pedestal)
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const bird = sphere(0.1, 6, mat(0xd6d0c4, { roughness: 0.7 }));
    bird.position.set(Math.cos(a) * 0.55, 1.0, Math.sin(a) * 0.55);
    fountainGroup.add(bird);
  }

  // water spray particles
  const sprayCount = 90;
  const sprayGeo = new THREE.SphereGeometry(0.035, 6, 6);
  for (let i = 0; i < sprayCount; i++) {
    const sprayMatM = new THREE.MeshBasicMaterial({ color: 0xc9ecf5, transparent: true, opacity: 0.75 });
    const p = new THREE.Mesh(sprayGeo, sprayMatM);
    const a = Math.random() * Math.PI * 2;
    const tier = Math.random();
    let r, yBase, speed, spread;
    if (tier < 0.35) {
      // top spray
      r = 0.05; yBase = 3.0; speed = rand(0.8, 1.4); spread = 0.35;
    } else if (tier < 0.7) {
      // middle
      r = 0.6; yBase = 2.25; speed = rand(0.6, 1.0); spread = 0.5;
    } else {
      // lower
      r = 1.2; yBase = 1.2; speed = rand(0.5, 0.9); spread = 0.6;
    }
    p.userData = {
      angle: a,
      radius: r,
      yBase,
      speed,
      spread,
      phase: Math.random() * Math.PI * 2,
      life: rand(0.4, 1.0)
    };
    p.position.set(Math.cos(a) * r, yBase, Math.sin(a) * r);
    fountainGroup.add(p);
    fountainSprays.push(p);
  }
}

const fountainSprays = [];
buildFountain();

/* -------------------------------------------------------------------------- */
/*  TREES: LIVE OAKS + SPANISH MOSS + PALMETTOS                               */
/* -------------------------------------------------------------------------- */
const treeGroup = new THREE.Group();
city.add(treeGroup);

function createLiveOak(x, z, scale = 1) {
  const g = new THREE.Group();
  g.position.set(x, 0.1, z);

  const trunkMat = mat(0x5a4636, { roughness: 1 });
  const darkWood = mat(0x4a3a2c, { roughness: 1 });
  const leafColors = [0x5f7a42, 0x6e8a4a, 0x58733d, 0x6a8448, 0x4f6a38];

  // trunk
  const trunkH = 1.8 * scale;
  const trunk = cyl(0.22 * scale, 0.38 * scale, trunkH, 8, trunkMat);
  trunk.position.y = trunkH / 2;
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  g.add(trunk);

  // root flare
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const root = cyl(0.08 * scale, 0.2 * scale, 0.6 * scale, 6, darkWood);
    root.position.set(Math.cos(a) * 0.25 * scale, 0.25 * scale, Math.sin(a) * 0.25 * scale);
    root.rotation.z = Math.cos(a) * 0.6;
    root.rotation.x = Math.sin(a) * 0.6;
    g.add(root);
  }

  // main branches
  const branchCount = 5;
  for (let i = 0; i < branchCount; i++) {
    const a = (i / branchCount) * Math.PI * 2 + rand(-0.2, 0.2);
    const len = rand(1.4, 2.2) * scale;
    const branch = cyl(0.07 * scale, 0.14 * scale, len, 6, trunkMat);
    branch.position.set(Math.cos(a) * len * 0.35, trunkH + len * 0.15, Math.sin(a) * len * 0.35);
    branch.rotation.z = -Math.cos(a) * 0.95;
    branch.rotation.x = Math.sin(a) * 0.95;
    branch.castShadow = true;
    g.add(branch);

    // secondary branch
    const len2 = len * 0.55;
    const branch2 = cyl(0.04 * scale, 0.08 * scale, len2, 5, trunkMat);
    branch2.position.set(Math.cos(a) * len * 0.7, trunkH + len * 0.28 + 0.1 * scale, Math.sin(a) * len * 0.7);
    branch2.rotation.z = -Math.cos(a) * 1.15;
    branch2.rotation.x = Math.sin(a) * 1.15;
    g.add(branch2);
  }

  // canopy blobs
  const canopyPositions = [
    [0, trunkH + 1.1 * scale, 0, 1.5 * scale, 0.9 * scale],
    [1.1 * scale, trunkH + 0.85 * scale, 0.2 * scale, 1.1 * scale, 0.7 * scale],
    [-1.0 * scale, trunkH + 0.9 * scale, -0.3 * scale, 1.1 * scale, 0.75 * scale],
    [0.2 * scale, trunkH + 0.95 * scale, 1.1 * scale, 1.0 * scale, 0.7 * scale],
    [-0.2 * scale, trunkH + 0.85 * scale, -1.0 * scale, 1.05 * scale, 0.7 * scale],
    [0.7 * scale, trunkH + 1.3 * scale, -0.6 * scale, 0.9 * scale, 0.6 * scale],
    [-0.8 * scale, trunkH + 1.25 * scale, 0.6 * scale, 0.85 * scale, 0.6 * scale],
  ];

  canopyPositions.forEach((p, idx) => {
    const leafMat = mat(leafColors[idx % leafColors.length], { roughness: 1, flatShading: true });
    const blob = new THREE.Mesh(new THREE.SphereGeometry(p[3], 7, 6), leafMat);
    blob.position.set(p[0], p[1], p[2]);
    blob.scale.y = p[4] / p[3];
    blob.castShadow = true;
    blob.receiveShadow = true;
    g.add(blob);
  });

  // Spanish moss - dangling strands
  const mossMat = mat(0x9aa58a, { roughness: 1, transparent: true, opacity: 0.85 });
  const mossMat2 = mat(0x8f9a7c, { roughness: 1, transparent: true, opacity: 0.8 });
  const mossCount = Math.floor(26 * scale);
  for (let i = 0; i < mossCount; i++) {
    const a = rand(0, Math.PI * 2);
    const r = rand(0.5, 1.8) * scale;
    const px = Math.cos(a) * r * rand(0.5, 1.0);
    const pz = Math.sin(a) * r * rand(0.5, 1.0);
    const py = trunkH + rand(0.4, 1.2) * scale;
    const len = rand(0.35, 0.9) * scale;
    const strand = box(0.025 * scale, len, 0.025 * scale, i % 2 === 0 ? mossMat : mossMat2);
    strand.position.set(px, py - len / 2, pz);
    strand.rotation.x = rand(-0.2, 0.2);
    strand.rotation.z = rand(-0.2, 0.2);
    strand.castShadow = false;
    g.add(strand);

    // little clump at bottom
    if (Math.random() > 0.5) {
      const clump = box(0.06 * scale, 0.12 * scale, 0.06 * scale, mossMat2);
      clump.position.set(px, py - len - 0.04, pz);
      clump.castShadow = false;
      g.add(clump);
    }
  }

  treeGroup.add(g);
  return g;
}

function createPalmetto(x, z, scale = 1) {
  const g = new THREE.Group();
  g.position.set(x, 0.1, z);

  const trunkMat = mat(0x8a7660, { roughness: 1 });
  const trunkH = 1.6 * scale;
  const trunk = cyl(0.1 * scale, 0.16 * scale, trunkH, 7, trunkMat);
  trunk.position.y = trunkH / 2;
  trunk.rotation.z = rand(-0.08, 0.08);
  trunk.rotation.x = rand(-0.08, 0.08);
  trunk.castShadow = true;
  g.add(trunk);

  // trunk rings
  for (let i = 0; i < 6; i++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.13 * scale, 0.015 * scale, 6, 10), mat(0x7a6652, { roughness: 1 }));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.25 * scale + i * (trunkH / 6);
    g.add(ring);
  }

  // fronds
  const frondMat = mat(0x6f9a4e, { roughness: 1, flatShading: true });
  const frondMat2 = mat(0x5f8642, { roughness: 1, flatShading: true });
  const frondCount = 9;
  for (let i = 0; i < frondCount; i++) {
    const a = (i / frondCount) * Math.PI * 2;
    const frondLen = rand(0.9, 1.3) * scale;
    const frond = box(frondLen, 0.03 * scale, 0.28 * scale, i % 2 ? frondMat : frondMat2);
    frond.position.set(Math.cos(a) * frondLen * 0.45, trunkH + 0.08 * scale, Math.sin(a) * frondLen * 0.45);
    frond.rotation.y = -a;
    frond.rotation.z = Math.cos(a) * 0.55;
    frond.rotation.x = Math.sin(a) * 0.55;
    frond.castShadow = true;
    g.add(frond);
  }

  treeGroup.add(g);
  return g;
}

// --- Place live oaks in squares ---
const oakPlacements = [
  // Main square (Forsyth-like) - around fountain
  { x: -3.2, z: 5.8, s: 1.15 },
  { x: 3.2, z: 5.8, s: 1.1 },
  { x: -3.4, z: 11.2, s: 1.2 },
  { x: 3.4, z: 11.2, s: 1.05 },
  { x: -2.2, z: 8.5, s: 0.95 },
  { x: 2.2, z: 8.5, s: 1.0 },

  // West square
  { x: -12.2, z: 6.6, s: 1.0 },
  { x: -7.8, z: 6.6, s: 0.95 },
  { x: -12.2, z: 10.4, s: 1.05 },
  { x: -7.8, z: 10.4, s: 0.9 },

  // East square
  { x: 7.8, z: 6.6, s: 0.95 },
  { x: 12.2, z: 6.6, s: 1.0 },
  { x: 7.8, z: 10.4, s: 1.05 },
  { x: 12.2, z: 10.4, s: 0.9 },

  // River Street edge / promenade
  { x: -18, z: -2.0, s: 0.8 },
  { x: -10.5, z: -2.2, s: 0.75 },
  { x: 7.5, z: -2.2, s: 0.8 },
  { x: 18.5, z: -2.0, s: 0.75 },

  // South edge
  { x: -18, z: 14, s: 0.85 },
  { x: 18, z: 14, s: 0.85 },
  { x: -6, z: 19, s: 0.7 },
  { x: 6, z: 19, s: 0.7 },
  { x: 0, z: 19.5, s: 0.75 },

  // Near city hall
  { x: 18.5, z: 4.5, s: 0.8 },
];
oakPlacements.forEach((p) => createLiveOak(p.x, p.z, p.s));

// Palmettos
const palmettoPlacements = [
  { x: -20, z: 1, s: 0.9 },
  { x: -19, z: 10, s: 0.8 },
  { x: 20, z: 8, s: 0.85 },
  { x: 20, z: 16, s: 0.75 },
  { x: -4, z: 19.5, s: 0.7 },
  { x: 12, z: 19, s: 0.75 },
  { x: -16, z: 18, s: 0.7 },
  { x: 3, z: -2.0, s: 0.6 },
];
palmettoPlacements.forEach((p) => createPalmetto(p.x, p.z, p.s));

/* -------------------------------------------------------------------------- */
/*  STREET FURNITURE                                                          */
/* -------------------------------------------------------------------------- */
const furnitureGroup = new THREE.Group();
city.add(furnitureGroup);

function createLamppost(x, z) {
  const g = new THREE.Group();
  g.position.set(x, 0.14, z);
  const poleMat = mat(0x2f3a36, { roughness: 0.45, metalness: 0.35 });
  const pole = cyl(0.06, 0.08, 2.2, 8, poleMat);
  pole.position.y = 1.1;
  g.add(pole);
  const base = cyl(0.18, 0.22, 0.15, 10, poleMat);
  base.position.y = 0.08;
  g.add(base);
  const arm = box(0.55, 0.06, 0.06, poleMat);
  arm.position.set(0.22, 2.1, 0);
  g.add(arm);
  const lampTop = cyl(0.14, 0.18, 0.18, 8, poleMat);
  lampTop.position.set(0.45, 2.05, 0);
  g.add(lampTop);

  const bulbMat = mat(0xfff2c8, { roughness: 0.2, metalness: 0.1, emissive: 0xffe8a0, emissiveIntensity: 0.2 });
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 10), bulbMat);
  bulb.position.set(0.45, 1.9, 0);
  bulb.castShadow = false;
  g.add(bulb);
  lampBulbs.push(bulb);

  const light = new THREE.PointLight(0xffd58a, 0, 7, 2);
  light.position.set(0.45, 1.85, 0);
  g.add(light);
  lampLights.push(light);

  furnitureGroup.add(g);
  return g;
}

function createBench(x, z, rot = 0) {
  const g = new THREE.Group();
  g.position.set(x, 0.16, z);
  g.rotation.y = rot;
  const wood = mat(0x7a5a42, { roughness: 0.9 });
  const iron = mat(0x3a4442, { roughness: 0.5, metalness: 0.3 });
  // seat
  const seat = box(1.1, 0.08, 0.45, wood);
  seat.position.y = 0.38;
  g.add(seat);
  // back
  const back = box(1.1, 0.55, 0.08, wood);
  back.position.set(0, 0.68, -0.18);
  back.rotation.x = -0.12;
  g.add(back);
  // legs
  [[-0.45, 0.15], [0.45, 0.15], [-0.45, -0.15], [0.45, -0.15]].forEach(([lx, lz]) => {
    const leg = box(0.06, 0.38, 0.06, iron);
    leg.position.set(lx, 0.19, lz);
    g.add(leg);
  });
  // armrests
  [-0.52, 0.52].forEach((ax) => {
    const arm = box(0.06, 0.08, 0.42, iron);
    arm.position.set(ax, 0.52, 0);
    g.add(arm);
    const support = box(0.06, 0.2, 0.06, iron);
    support.position.set(ax, 0.42, 0.15);
    g.add(support);
  });
  furnitureGroup.add(g);
  return g;
}

// Lampposts
const lampPositions = [
  [-15, -2.0], [-8, -2.0], [0, -2.0], [8, -2.0], [15, -2.0],
  [-14, 4.2], [-6, 4.2], [6, 4.2], [14, 4.2],
  [-14, 11.8], [-6, 11.8], [6, 11.8], [14, 11.8],
  [-3.2, 5.2], [3.2, 5.2], [-3.2, 11.8], [3.2, 11.8],
];
lampPositions.forEach(([x, z]) => createLamppost(x, z));

// Benches around main square
createBench(-3.6, 7.2, Math.PI / 2);
createBench(3.6, 7.2, -Math.PI / 2);
createBench(-3.6, 9.8, Math.PI / 2);
createBench(3.6, 9.8, -Math.PI / 2);
createBench(0, 12.2, 0);
createBench(0, 4.9, Math.PI);

// Benches in west/east squares
createBench(-10, 6.2, Math.PI);
createBench(-10, 10.8, 0);
createBench(10, 6.2, Math.PI);
createBench(10, 10.8, 0);

// Riverfront benches
createBench(-12, -2.2, Math.PI);
createBench(-4, -2.2, Math.PI);
createBench(4, -2.2, Math.PI);
createBench(12, -2.2, Math.PI);

// Flower planters
function createPlanter(x, z) {
  const g = new THREE.Group();
  g.position.set(x, 0.16, z);
  const pot = box(0.7, 0.35, 0.35, mat(0xb8a78e, { roughness: 0.95 }));
  pot.position.y = 0.18;
  g.add(pot);
  const soil = box(0.6, 0.08, 0.25, mat(0x5a4635, { roughness: 1 }));
  soil.position.y = 0.36;
  g.add(soil);
  const colors = [0xd87088, 0xf0a0b8, 0xf2c86a, 0xe07060, 0xffb0c8];
  for (let i = 0; i < 8; i++) {
    const flower = sphere(0.06, 5, mat(pick(colors), { roughness: 0.9 }));
    flower.position.set(rand(-0.25, 0.25), rand(0.42, 0.58), rand(-0.1, 0.1));
    g.add(flower);
    const stem = box(0.02, 0.2, 0.02, mat(0x5a7a42));
    stem.position.set(flower.position.x, 0.38, flower.position.z);
    stem.castShadow = false;
    g.add(stem);
  }
  furnitureGroup.add(g);
}

[[-6, 4.8], [6, 4.8], [-6, 12.0], [6, 12.0], [-14, -1.8], [14, -1.8]].forEach(([x,z]) => createPlanter(x,z));

// Small sign posts
function createSign(x, z, label, color = 0x3e5a4a) {
  const g = new THREE.Group();
  g.position.set(x, 0.14, z);
  const post = cyl(0.04, 0.05, 1.6, 6, mat(0x4a4a44, { roughness: 0.7, metalness: 0.2 }));
  post.position.y = 0.8;
  g.add(post);
  const board = box(1.2, 0.35, 0.06, mat(color, { roughness: 0.8 }));
  board.position.y = 1.65;
  g.add(board);
  const board2 = box(1.1, 0.25, 0.04, mat(0xf2eadc, { roughness: 0.8 }));
  board2.position.set(0, 1.65, 0.02);
  g.add(board2);
  // can't do real text in geometry easily; use a small contrasting stripe as "text"
  const stripe = box(0.7, 0.04, 0.01, mat(0x5a5045, { roughness: 0.9 }));
  stripe.position.set(0, 1.65, 0.045);
  g.add(stripe);
  furnitureGroup.add(g);
}

createSign(-16.5, 4.2, 'River St');
createSign(16.5, 4.2, 'River St');
createSign(-8.2, 5.2, 'Bull St');

/* -------------------------------------------------------------------------- */
/*  TALMADGE MEMORIAL BRIDGE + DISTANT BANK                                  */
/* -------------------------------------------------------------------------- */
function buildBridge() {
  const g = new THREE.Group();
  g.position.set(6, 0, -14);

  const concrete = mat(0xd8d4cc, { roughness: 0.85 });
  const cableMat = mat(0xd0ccc4, { roughness: 0.5, metalness: 0.2 });
  const deckMat = mat(0x9a9690, { roughness: 0.9 });

  // deck
  const deck = box(60, 0.35, 2.2, deckMat);
  deck.position.y = 3.2;
  g.add(deck);
  // deck railings
  [-1.0, 1.0].forEach((zz) => {
    const rail = box(60, 0.2, 0.08, concrete);
    rail.position.set(0, 3.55, zz);
    g.add(rail);
  });

  // two pylons
  [-8, 8].forEach((px) => {
    // pylon legs
    [-0.55, 0.55].forEach((lz) => {
      const leg = box(0.7, 8.5, 0.7, concrete);
      leg.position.set(px, 4.25, lz);
      leg.castShadow = true;
      g.add(leg);
    });
    // crossbeams
    [2.2, 4.5, 7.2].forEach((by) => {
      const beam = box(0.9, 0.35, 1.8, concrete);
      beam.position.set(px, by, 0);
      g.add(beam);
    });
    // top cap
    const cap = box(1.0, 0.5, 1.8, concrete);
    cap.position.set(px, 8.7, 0);
    g.add(cap);

    // cables
    const cableCount = 7;
    for (let i = 0; i < cableCount; i++) {
      const t = i / (cableCount - 1);
      const anchorX = px + (px < 0 ? -1 : 1) * (2.5 + t * 18);
      const anchorY = 3.4;
      const topY = 8.2 - t * 1.5;
      const dx = anchorX - px;
      const dy = anchorY - topY;
      const len = Math.sqrt(dx * dx + dy * dy);
      const angle = Math.atan2(dy, dx);
      const cable = box(len, 0.05, 0.05, cableMat);
      cable.position.set(px + dx / 2, topY + dy / 2, 0.7);
      cable.rotation.z = -angle;
      cable.castShadow = false;
      g.add(cable);

      const cable2 = box(len, 0.05, 0.05, cableMat);
      cable2.position.set(px + dx / 2, topY + dy / 2, -0.7);
      cable2.rotation.z = -angle;
      cable2.castShadow = false;
      g.add(cable2);
    }
  });

  // road on deck suggestion
  const roadStrip = box(60, 0.02, 1.2, mat(0x6a6864, { roughness: 1 }));
  roadStrip.position.y = 3.4;
  g.add(roadStrip);

  // support piers
  [-22, -15, 15, 22].forEach((px) => {
    const pier = box(0.8, 3.2, 1.2, concrete);
    pier.position.set(px, 1.6, 0);
    g.add(pier);
  });

  city.add(g);
}

buildBridge();

// Distant far bank (trees/land across the river)
function buildFarBank() {
  const g = new THREE.Group();
  g.position.set(0, -0.3, -20);
  const bank = box(60, 1.2, 10, mat(0x7a8e5e, { roughness: 1 }));
  bank.position.y = 0.2;
  bank.receiveShadow = true;
  g.add(bank);

  // distant tree masses
  const colors = [0x5f7a45, 0x6e8650, 0x4f683a, 0x728a52];
  for (let i = 0; i < 28; i++) {
    const x = -28 + i * 2.2 + rand(-0.4, 0.4);
    const z = rand(-3, 3);
    const h = rand(1.2, 2.8);
    const r = rand(0.8, 1.6);
    const tree = new THREE.Mesh(new THREE.SphereGeometry(r, 6, 5), mat(pick(colors), { roughness: 1, flatShading: true }));
    tree.position.set(x, 0.9 + h * 0.4, z);
    tree.scale.y = 0.8;
    g.add(tree);
    const trunk = cyl(r * 0.15, r * 0.2, h, 5, mat(0x5a4636));
    trunk.position.set(x, h / 2 + 0.2, z);
    g.add(trunk);
  }
  city.add(g);
}
buildFarBank();

/* -------------------------------------------------------------------------- */
/*  RIVERBOAT & DOCK                                                          */
/* -------------------------------------------------------------------------- */
const boat = new THREE.Group();
boat.position.set(-6, 0.1, -10.5);
city.add(boat);

function buildBoat() {
  const hullMat = mat(0xf0e8d8, { roughness: 0.7 });
  const redMat = mat(0xb85448, { roughness: 0.8 });
  const darkMat = mat(0x4a3f38, { roughness: 0.8 });
  const whiteMat = mat(0xf5efe4, { roughness: 0.75 });

  // hull
  const hull = box(4.2, 0.6, 1.6, hullMat);
  hull.position.y = 0.25;
  boat.add(hull);
  const hullBottom = box(3.8, 0.25, 1.4, redMat);
  hullBottom.position.y = -0.05;
  boat.add(hullBottom);
  // bow
  const bow = new THREE.Mesh(new THREE.CylinderGeometry(0, 0.8, 1.0, 4), hullMat);
  bow.rotation.z = Math.PI / 2;
  bow.rotation.y = Math.PI / 4;
  bow.position.set(2.5, 0.2, 0);
  bow.scale.set(1, 1, 0.9);
  boat.add(bow);

  // deck cabin
  const cabin = box(2.4, 0.8, 1.2, whiteMat);
  cabin.position.set(-0.2, 0.9, 0);
  boat.add(cabin);
  // cabin windows
  for (let i = -2; i <= 2; i++) {
    const w = box(0.25, 0.25, 0.05, makeWindowMaterial(0xaed0e0, 0.9));
    w.position.set(-0.2 + i * 0.45, 0.9, 0.63);
    w.castShadow = false;
    boat.add(w);
    const w2 = w.clone();
    w2.position.z = -0.63;
    boat.add(w2);
  }

  // upper deck
  const upper = box(1.8, 0.7, 1.0, whiteMat);
  upper.position.set(-0.3, 1.6, 0);
  boat.add(upper);
  for (let i = -1; i <= 1; i++) {
    const w = box(0.28, 0.22, 0.05, makeWindowMaterial(0xaed0e0, 0.9));
    w.position.set(-0.3 + i * 0.5, 1.6, 0.53);
    w.castShadow = false;
    boat.add(w);
    const w2 = w.clone();
    w2.position.z = -0.53;
    boat.add(w2);
  }

  // roof
  const roof = box(2.1, 0.12, 1.3, redMat);
  roof.position.set(-0.3, 2.0, 0);
  boat.add(roof);
  const roof2 = box(2.7, 0.12, 1.5, redMat);
  roof2.position.set(-0.2, 1.25, 0);
  boat.add(roof2);

  // smokestacks
  [-0.7, 0.2].forEach((sx) => {
    const stack = cyl(0.12, 0.16, 1.1, 8, darkMat);
    stack.position.set(sx, 2.3, 0);
    boat.add(stack);
    const ring = cyl(0.17, 0.17, 0.1, 8, mat(0xd4a84a, { roughness: 0.5, metalness: 0.3 }));
    ring.position.set(sx, 2.0, 0);
    boat.add(ring);
  });

  // paddle wheel at back
  const wheelFrame = box(0.15, 1.2, 1.7, darkMat);
  wheelFrame.position.set(-2.2, 0.55, 0);
  boat.add(wheelFrame);
  const paddleWheel = new THREE.Group();
  paddleWheel.position.set(-2.35, 0.45, 0);
  boat.add(paddleWheel);
  const wheelRing = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.06, 8, 16), darkMat);
  wheelRing.rotation.y = Math.PI / 2;
  paddleWheel.add(wheelRing);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const blade = box(0.05, 0.85, 0.22, mat(0x8a6a52, { roughness: 0.9 }));
    blade.position.set(0, Math.cos(a) * 0.22, Math.sin(a) * 0.22);
    blade.rotation.x = a;
    paddleWheel.add(blade);
  }
  boat.userData.paddleWheel = paddleWheel;

  // flag
  const pole = cyl(0.02, 0.02, 0.8, 6, mat(0x999999));
  pole.position.set(1.0, 1.8, 0);
  boat.add(pole);
  const flag = box(0.35, 0.2, 0.02, mat(0xcc5548));
  flag.position.set(1.2, 2.05, 0);
  boat.add(flag);

  // railing
  const rail = box(3.8, 0.15, 0.05, darkMat);
  rail.position.set(0, 0.72, 0.78);
  boat.add(rail);
  const rail2 = rail.clone();
  rail2.position.z = -0.78;
  boat.add(rail2);
}
buildBoat();

// Small dock
function buildDock() {
  const g = new THREE.Group();
  g.position.set(-6, 0, -7.5);
  const deckMat = mat(0x8a7662, { roughness: 0.95 });
  const deck = box(2.4, 0.15, 2.0, deckMat);
  deck.position.y = 0.08;
  deck.receiveShadow = true;
  g.add(deck);
  // posts
  [[-1, -0.8], [1, -0.8], [-1, 0.8], [1, 0.8]].forEach(([px, pz]) => {
    const post = cyl(0.08, 0.08, 1.2, 6, mat(0x6a5a4a));
    post.position.set(px, -0.2, pz);
    g.add(post);
  });
  // mooring post
  const moor = cyl(0.1, 0.12, 0.5, 8, mat(0x6a5a4a));
  moor.position.set(0.8, 0.35, -0.8);
  g.add(moor);
  city.add(g);
}
buildDock();

/* -------------------------------------------------------------------------- */
/*  VEHICLES: STREETCAR + CARS                                                */
/* -------------------------------------------------------------------------- */
const vehicleGroup = new THREE.Group();
city.add(vehicleGroup);

function buildStreetcar() {
  const g = new THREE.Group();
  const bodyMat = mat(0x2f6a5a, { roughness: 0.6, metalness: 0.15 }); // green streetcar
  const cream = mat(0xf0e6d2, { roughness: 0.7 });
  const dark = mat(0x3a3a36, { roughness: 0.6, metalness: 0.2 });

  // lower body
  const lower = box(3.2, 0.7, 1.3, bodyMat);
  lower.position.y = 0.72;
  g.add(lower);
  // upper body
  const upper = box(3.0, 0.75, 1.2, cream);
  upper.position.y = 1.42;
  g.add(upper);
  // roof
  const roof = box(3.2, 0.12, 1.4, mat(0x6a5a4a, { roughness: 0.8 }));
  roof.position.y = 1.86;
  g.add(roof);
  const roofTop = box(2.0, 0.18, 0.9, mat(0x7a6a58, { roughness: 0.8 }));
  roofTop.position.y = 1.98;
  g.add(roofTop);

  // windows
  for (let i = -2; i <= 2; i++) {
    const w = box(0.38, 0.38, 0.05, makeWindowMaterial(0xb8d8ea, 0.8));
    w.position.set(i * 0.55, 1.42, 0.63);
    w.castShadow = false;
    g.add(w);
    const w2 = w.clone();
    w2.position.z = -0.63;
    g.add(w2);
  }
  // front windows
  [-1, 1].forEach((side) => {
    const fw = box(0.05, 0.45, 0.45, makeWindowMaterial(0xb8d8ea, 0.8));
    fw.position.set(side * 1.62, 1.35, 0);
    g.add(fw);
  });

  // stripe
  const stripe = box(3.22, 0.12, 1.32, mat(0xd4b45a, { roughness: 0.6, metalness: 0.2 }));
  stripe.position.y = 1.0;
  g.add(stripe);

  // wheels/bogies
  [-1.0, 1.0].forEach((wx) => {
    const bogie = box(0.7, 0.18, 0.9, dark);
    bogie.position.set(wx, 0.3, 0);
    g.add(bogie);
    [-0.35, 0.35].forEach((wz) => {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.1, 10), dark);
      wheel.rotation.x = Math.PI / 2;
      wheel.position.set(wx, 0.18, wz);
      wheel.castShadow = true;
      g.add(wheel);
    });
  });

  // headlights
  [-0.35, 0.35].forEach((zz) => {
    const hl = sphere(0.07, 8, mat(0xfff4c0, { emissive: 0xfff0a0, emissiveIntensity: 0.5, roughness: 0.3 }));
    hl.position.set(1.62, 0.72, zz);
    hl.castShadow = false;
    g.add(hl);
  });

  // pantograph-like small detail
  const pole = cyl(0.03, 0.03, 0.5, 6, dark);
  pole.position.set(0, 2.2, 0);
  g.add(pole);

  g.position.set(0, 0.06, -3.2);
  vehicleGroup.add(g);
  return g;
}

const streetcar = buildStreetcar();

function buildCar(color = 0xc85a4a) {
  const g = new THREE.Group();
  const bodyMat = mat(color, { roughness: 0.45, metalness: 0.2 });
  const dark = mat(0x2f3338, { roughness: 0.5, metalness: 0.2 });
  const glass = mat(0xb9d7e8, { roughness: 0.15, metalness: 0.3 });

  const body = box(1.3, 0.32, 0.7, bodyMat);
  body.position.y = 0.32;
  g.add(body);
  const top = box(0.7, 0.28, 0.6, bodyMat);
  top.position.set(-0.05, 0.58, 0);
  g.add(top);

  // windows
  const windshield = box(0.05, 0.2, 0.52, glass);
  windshield.position.set(0.3, 0.58, 0);
  g.add(windshield);
  const rear = box(0.05, 0.18, 0.52, glass);
  rear.position.set(-0.4, 0.58, 0);
  g.add(rear);

  // wheels
  [[0.42, 0.32], [0.42, -0.32], [-0.42, 0.32], [-0.42, -0.32]].forEach(([wx, wz]) => {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.1, 10), dark);
    w.rotation.x = Math.PI / 2;
    w.position.set(wx, 0.13, wz);
    w.castShadow = true;
    g.add(w);
  });

  // headlights
  [[0.67, 0.2], [0.67, -0.2]].forEach(([hx, hz]) => {
    const hl = box(0.04, 0.08, 0.12, mat(0xfff3b0, { emissive: 0xffee99, emissiveIntensity: 0.4 }));
    hl.position.set(hx, 0.32, hz);
    hl.castShadow = false;
    g.add(hl);
  });
  // taillights
  [[-0.67, 0.2], [-0.67, -0.2]].forEach(([hx, hz]) => {
    const tl = box(0.04, 0.08, 0.12, mat(0xff6655, { emissive: 0xff4433, emissiveIntensity: 0.3 }));
    tl.position.set(hx, 0.32, hz);
    tl.castShadow = false;
    g.add(tl);
  });

  g.position.y = 0.16;
  vehicleGroup.add(g);
  return g;
}

const cars = [
  { mesh: buildCar(0xc85a4a), route: 'loopA', t: 0, speed: 0.055, dir: 1 },
  { mesh: buildCar(0x5a8fb8), route: 'loopA', t: 0.5, speed: 0.055, dir: 1 },
  { mesh: buildCar(0xe8dcc8), route: 'loopB', t: 0.2, speed: 0.048, dir: 1 },
  { mesh: buildCar(0x7a9a68), route: 'loopB', t: 0.75, speed: 0.048, dir: 1 },
];

// Define routes as waypoint loops
const routes = {
  loopA: [
    { x: -16, z: 2.5, ry: 0 },
    { x: 16, z: 2.5, ry: 0 },
    { x: 16, z: 2.5, ry: Math.PI / 2 },
    { x: 16, z: 13.5, ry: Math.PI / 2 },
    { x: 16, z: 13.5, ry: Math.PI },
    { x: -16, z: 13.5, ry: Math.PI },
    { x: -16, z: 13.5, ry: -Math.PI / 2 },
    { x: -16, z: 2.5, ry: -Math.PI / 2 },
  ],
  loopB: [
    { x: 10, z: -1.5, ry: -Math.PI / 2 },
    { x: 10, z: 2.5, ry: -Math.PI / 2 },
    { x: 10, z: 2.5, ry: Math.PI },
    { x: -10, z: 2.5, ry: Math.PI },
    { x: -10, z: 2.5, ry: Math.PI / 2 },
    { x: -10, z: 13.5, ry: Math.PI / 2 },
    { x: -10, z: 13.5, ry: 0 },
    { x: 10, z: 13.5, ry: 0 },
    { x: 10, z: 13.5, ry: -Math.PI / 2 },
    { x: 10, z: 18, ry: -Math.PI / 2 },
    { x: 10, z: 18, ry: Math.PI },
    { x: -10, z: 18, ry: Math.PI },
    { x: -10, z: 18, ry: Math.PI / 2 },
    { x: -10, z: -1.5, ry: Math.PI / 2 },
    { x: -10, z: -1.5, ry: 0 },
    { x: 10, z: -1.5, ry: 0 },
  ]
};

function getRoutePoint(routeName, t) {
  const pts = routes[routeName];
  // compute total length
  const segs = [];
  let total = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const len = Math.sqrt(dx * dx + dz * dz);
    segs.push({ a, b, len, dx, dz });
    total += len;
  }
  let d = ((t % 1) + 1) % 1 * total;
  for (const s of segs) {
    if (d <= s.len || s === segs[segs.length - 1]) {
      const u = s.len === 0 ? 0 : clamp(d / s.len, 0, 1);
      const x = s.a.x + s.dx * u;
      const z = s.a.z + s.dz * u;
      // heading: use direction of segment, or keep previous
      let ry = s.a.ry;
      if (Math.abs(s.dx) > 0.01 || Math.abs(s.dz) > 0.01) {
        // car model faces +X by default
        ry = Math.atan2(-s.dz, s.dx);
      }
      return { x, z, ry };
    }
    d -= s.len;
  }
  const last = pts[pts.length - 1];
  return { x: last.x, z: last.z, ry: last.ry };
}

/* -------------------------------------------------------------------------- */
/*  PEOPLE                                                                    */
/* -------------------------------------------------------------------------- */
const peopleGroup = new THREE.Group();
city.add(peopleGroup);

function createPerson(opts = {}) {
  const {
    shirt = 0xd8a06a,
    pants = 0x5a6a7a,
    skin = 0xe8c8a8,
    hat = null,
    scale = 1
  } = opts;

  const g = new THREE.Group();
  const s = scale * 0.42;

  const legMat = mat(pants, { roughness: 0.9 });
  const shirtMat = mat(shirt, { roughness: 0.9 });
  const skinMat = mat(skin, { roughness: 0.8 });

  // legs
  const legGeo = new THREE.BoxGeometry(0.16 * s, 0.55 * s, 0.16 * s);
  const legL = new THREE.Mesh(legGeo, legMat);
  legL.position.set(-0.1 * s, 0.275 * s, 0);
  legL.castShadow = true;
  g.add(legL);
  const legR = new THREE.Mesh(legGeo, legMat);
  legR.position.set(0.1 * s, 0.275 * s, 0);
  legR.castShadow = true;
  g.add(legR);

  // torso
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.42 * s, 0.55 * s, 0.24 * s), shirtMat);
  torso.position.y = 0.82 * s;
  torso.castShadow = true;
  g.add(torso);

  // arms
  const armGeo = new THREE.BoxGeometry(0.12 * s, 0.45 * s, 0.12 * s);
  const armL = new THREE.Mesh(armGeo, shirtMat);
  armL.position.set(-0.28 * s, 0.78 * s, 0);
  armL.castShadow = true;
  g.add(armL);
  const armR = new THREE.Mesh(armGeo, shirtMat);
  armR.position.set(0.28 * s, 0.78 * s, 0);
  armR.castShadow = true;
  g.add(armR);

  // head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.18 * s, 8, 8), skinMat);
  head.position.y = 1.25 * s;
  head.castShadow = true;
  g.add(head);

  // hair
  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.185 * s, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x4a3a2c, { roughness: 1 }));
  hair.position.y = 1.28 * s;
  hair.castShadow = false;
  g.add(hair);

  if (hat) {
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.28 * s, 0.28 * s, 0.04 * s, 10), mat(hat, { roughness: 0.9 }));
    brim.position.y = 1.42 * s;
    g.add(brim);
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.16 * s, 0.18 * s, 0.18 * s, 10), mat(hat, { roughness: 0.9 }));
    crown.position.y = 1.52 * s;
    g.add(crown);
  }

  g.userData = { legL, legR, armL, armR, torso, head, scale: s, phase: rand(0, Math.PI * 2) };
  peopleGroup.add(g);
  return g;
}

const walkers = [];
const sitters = [];
const standers = [];

function addWalker(path, opts = {}) {
  const p = createPerson(opts);
  const speed = opts.speed || rand(0.25, 0.45);
  const t = rand(0, 1);
  walkers.push({ mesh: p, path, t, speed, phase: rand(0, Math.PI * 2) });
  return p;
}

function addSitter(x, z, rot, opts = {}) {
  const p = createPerson(opts);
  p.position.set(x, 0.32, z);
  p.rotation.y = rot;
  // sitting pose
  const d = p.userData;
  d.legL.rotation.x = -Math.PI / 2.2;
  d.legR.rotation.x = -Math.PI / 2.2;
  d.legL.position.z = 0.22 * d.scale;
  d.legR.position.z = 0.22 * d.scale;
  d.legL.position.y = 0.12 * d.scale;
  d.legR.position.y = 0.12 * d.scale;
  d.armL.rotation.x = -0.3;
  d.armR.rotation.x = -0.3;
  sitters.push({ mesh: p, phase: rand(0, Math.PI * 2) });
  return p;
}

function addStander(x, z, rot, opts = {}) {
  const p = createPerson(opts);
  p.position.set(x, 0.18, z);
  p.rotation.y = rot;
  standers.push({ mesh: p, phase: rand(0, Math.PI * 2), baseX: x, baseZ: z });
  return p;
}

// Walkers on paths
const shirtColors = [0xd8a06a, 0x7aa7c0, 0xc96a6a, 0x8ab07a, 0xe8d4a0, 0xb07a90, 0x6a8ab0, 0xd89070];
const pantColors = [0x5a6a7a, 0x6a5a4a, 0x4a5560, 0x7a6a5a, 0x3f4a55];

addWalker([
  { x: -14, z: 0.8 }, { x: 14, z: 0.8 }
], { shirt: pick(shirtColors), pants: pick(pantColors), speed: 0.35 });

addWalker([
  { x: 14, z: 1.2 }, { x: -14, z: 1.2 }
], { shirt: pick(shirtColors), pants: pick(pantColors), speed: 0.28 });

addWalker([
  { x: -5, z: 4.6 }, { x: 5, z: 4.6 }, { x: 5, z: 12.0 }, { x: -5, z: 12.0 }
], { shirt: pick(shirtColors), pants: pick(pantColors), speed: 0.3, hat: 0xd8c8a0 });

addWalker([
  { x: -12, z: 6 }, { x: -12, z: 11 }, { x: -8, z: 11 }, { x: -8, z: 6 }
], { shirt: pick(shirtColors), pants: pick(pantColors), speed: 0.32 });

addWalker([
  { x: 8, z: 11 }, { x: 12, z: 11 }, { x: 12, z: 6 }, { x: 8, z: 6 }
], { shirt: pick(shirtColors), pants: pick(pantColors), speed: 0.26 });

addWalker([
  { x: -16, z: 15.2 }, { x: 16, z: 15.2 }
], { shirt: pick(shirtColors), pants: pick(pantColors), speed: 0.22 });

addWalker([
  { x: 2, z: -1.8 }, { x: -10, z: -1.8 }
], { shirt: pick(shirtColors), pants: pick(pantColors), speed: 0.3 });

addWalker([
  { x: -1.2, z: 4.5 }, { x: -1.2, z: 12.0 }, { x: 1.2, z: 12.0 }, { x: 1.2, z: 4.5 }
], { shirt: pick(shirtColors), pants: pick(pantColors), speed: 0.2 });

// Sitters on benches
addSitter(-3.6, 7.2, Math.PI / 2, { shirt: 0x8ab0c8, pants: 0x5a5a6a });
addSitter(-3.6, 7.55, Math.PI / 2, { shirt: 0xd89a7a, pants: 0x6a5a4a, hat: 0xc8b090 });
addSitter(3.6, 9.8, -Math.PI / 2, { shirt: 0xb07a90, pants: 0x4a5560 });
addSitter(0, 12.2, 0, { shirt: 0x7aa07a, pants: 0x5a6a7a });
addSitter(-10, 6.2, Math.PI, { shirt: 0xd8c07a, pants: 0x6a5a4a });
addSitter(10, 10.8, 0, { shirt: 0x90b8d0, pants: 0x5a5a6a });
addSitter(-12, -2.2, Math.PI, { shirt: 0xe0a080, pants: 0x5a6a7a, hat: 0xe8dcc0 });

// Standers (chatting, looking at fountain)
addStander(-1.2, 7.2, 0.5, { shirt: 0xd08070, pants: 0x5a5a6a });
addStander(-0.7, 7.6, 2.5, { shirt: 0x7ab0d0, pants: 0x6a5a4a });
addStander(1.4, 9.8, -1.2, { shirt: 0x98c090, pants: 0x4a5560 });
addStander(-9.2, 8.5, 1.0, { shirt: 0xd8b070, pants: 0x5a6a7a });
addStander(10.8, 8.0, -0.5, { shirt: 0xc090a0, pants: 0x6a5a4a });

/* -------------------------------------------------------------------------- */
/*  SKY: SUN, MOON, CLOUDS, STARS, BIRDS, FIREFLIES                          */
/* -------------------------------------------------------------------------- */
const skyGroup = new THREE.Group();
scene.add(skyGroup);

// Sun
const sunMesh = new THREE.Mesh(
  new THREE.SphereGeometry(2.2, 16, 16),
  new THREE.MeshBasicMaterial({ color: 0xffe6a0 })
);
sunMesh.position.set(40, 35, 25);
skyGroup.add(sunMesh);
const sunGlow = new THREE.Mesh(
  new THREE.SphereGeometry(3.5, 16, 16),
  new THREE.MeshBasicMaterial({ color: 0xffd080, transparent: true, opacity: 0.18 })
);
sunGlow.position.copy(sunMesh.position);
skyGroup.add(sunGlow);

// Moon
const moonMesh = new THREE.Mesh(
  new THREE.SphereGeometry(1.6, 16, 16),
  new THREE.MeshBasicMaterial({ color: 0xe8eef8 })
);
moonMesh.position.set(-30, 32, -20);
moonMesh.visible = false;
skyGroup.add(moonMesh);
const moonGlow = new THREE.Mesh(
  new THREE.SphereGeometry(2.8, 16, 16),
  new THREE.MeshBasicMaterial({ color: 0xb0c8e8, transparent: true, opacity: 0.12 })
);
moonGlow.position.copy(moonMesh.position);
moonGlow.visible = false;
skyGroup.add(moonGlow);

// Clouds
const cloudsGroup = new THREE.Group();
skyGroup.add(cloudsGroup);
function createCloud(x, y, z, scale = 1) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  const cMat = mat(0xfffbf2, { roughness: 1, flatShading: true });
  const puffs = [
    [0, 0, 0, 1.8, 0.9],
    [1.3, -0.1, 0.3, 1.4, 0.75],
    [-1.4, -0.15, -0.2, 1.3, 0.7],
    [0.6, 0.25, -0.5, 1.1, 0.65],
    [-0.5, 0.2, 0.6, 1.0, 0.6],
  ];
  puffs.forEach(([px, py, pz, r, sy]) => {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(r * scale, 7, 6), cMat);
    puff.position.set(px * scale, py * scale, pz * scale);
    puff.scale.y = sy;
    puff.castShadow = false;
    puff.receiveShadow = false;
    g.add(puff);
  });
  g.userData.speed = rand(0.15, 0.3);
  g.userData.baseX = x;
  cloudsGroup.add(g);
  return g;
}
const clouds = [
  createCloud(-25, 22, -10, 1.2),
  createCloud(10, 24, -25, 1.0),
  createCloud(35, 20, 5, 1.4),
  createCloud(-5, 26, 20, 0.9),
  createCloud(25, 23, 28, 1.1),
];

// Stars
const starsGroup = new THREE.Group();
scene.add(starsGroup);
const starCount = 180;
const starPos = new Float32Array(starCount * 3);
for (let i = 0; i < starCount; i++) {
  const theta = Math.random() * Math.PI * 2;
  const phi = Math.random() * Math.PI * 0.45;
  const r = 70 + Math.random() * 20;
  starPos[i * 3] = Math.cos(theta) * Math.sin(phi) * r;
  starPos[i * 3 + 1] = Math.cos(phi) * r * 0.8 + 10;
  starPos[i * 3 + 2] = Math.sin(theta) * Math.sin(phi) * r;
}
const starsGeo = new THREE.BufferGeometry();
starsGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
const starsMat = new THREE.PointsMaterial({ color: 0xf4f4ff, size: 0.6, sizeAttenuation: true, transparent: true, opacity: 0.9 });
const stars = new THREE.Points(starsGeo, starsMat);
starsGroup.add(stars);
starsGroup.visible = false;

// Fireflies
const firefliesGroup = new THREE.Group();
scene.add(firefliesGroup);
const fireflies = [];
for (let i = 0; i < 28; i++) {
  const m = new THREE.Mesh(
    new THREE.SphereGeometry(0.06, 6, 6),
    new THREE.MeshBasicMaterial({ color: 0xffe68a, transparent: true, opacity: 0.9 })
  );
  m.position.set(rand(-14, 14), rand(0.8, 3.5), rand(-2, 14));
  m.userData = {
    base: m.position.clone(),
    phase: rand(0, Math.PI * 2),
    speed: rand(0.4, 0.9),
    radius: rand(0.3, 1.2)
  };
  firefliesGroup.add(m);
  fireflies.push(m);
}
firefliesGroup.visible = false;

// Birds
const birds = [];
function createBird() {
  const g = new THREE.Group();
  const matB = mat(0x3a3a3a, { roughness: 0.8 });
  const body = box(0.25, 0.06, 0.08, matB);
  g.add(body);
  const wingGeo = new THREE.BoxGeometry(0.12, 0.02, 0.35);
  const wingL = new THREE.Mesh(wingGeo, matB);
  wingL.position.set(0, 0, 0.2);
  g.add(wingL);
  const wingR = new THREE.Mesh(wingGeo, matB);
  wingR.position.set(0, 0, -0.2);
  g.add(wingR);
  g.userData = { wingL, wingR, phase: rand(0, Math.PI * 2), speed: rand(0.4, 0.7), radius: rand(8, 16), cx: rand(-4, 4), cz: rand(0, 8), y: rand(7, 11) };
  g.castShadow = false;
  skyGroup.add(g);
  birds.push(g);
  return g;
}
for (let i = 0; i < 5; i++) createBird();

// Horse-drawn carriage (Savannah classic)
const carriage = new THREE.Group();
vehicleGroup.add(carriage);

function buildCarriage() {
  const wood = mat(0x7a4e3a, { roughness: 0.85 });
  const dark = mat(0x3a2e28, { roughness: 0.8 });
  const cream = mat(0xf0e6d4, { roughness: 0.8 });
  const metal = mat(0x6a6a66, { roughness: 0.4, metalness: 0.4 });

  // carriage body
  const body = box(1.6, 0.7, 1.0, cream);
  body.position.y = 0.85;
  carriage.add(body);
  const roof = box(1.7, 0.1, 1.1, wood);
  roof.position.y = 1.35;
  carriage.add(roof);
  // roof supports
  [[-0.7,-0.45],[0.7,-0.45],[-0.7,0.45],[0.7,0.45]].forEach(([px,pz]) => {
    const post = cyl(0.04, 0.04, 0.5, 6, dark);
    post.position.set(px, 1.1, pz);
    carriage.add(post);
  });
  // base
  const base = box(1.8, 0.15, 1.1, wood);
  base.position.y = 0.48;
  carriage.add(base);

  // wheels
  [[0.6, 0.6], [0.6, -0.6], [-0.6, 0.6], [-0.6, -0.6]].forEach(([wx, wz]) => {
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.06, 8, 14), dark);
    wheel.rotation.y = Math.PI / 2;
    wheel.position.set(wx, 0.28, wz);
    carriage.add(wheel);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.12, 8), metal);
    hub.rotation.x = Math.PI / 2;
    hub.position.set(wx, 0.28, wz);
    carriage.add(hub);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI;
      const spoke = box(0.02, 0.5, 0.02, wood);
      spoke.position.set(wx, 0.28, wz);
      spoke.rotation.x = a;
      carriage.add(spoke);
    }
  });

  // seat
  const seat = box(0.5, 0.3, 0.8, wood);
  seat.position.set(0.9, 0.75, 0);
  carriage.add(seat);

  // horse
  const horse = new THREE.Group();
  horse.position.set(2.0, 0, 0);
  const horseMat = mat(0x6a4a32, { roughness: 0.9 });
  const hBody = box(0.9, 0.45, 0.35, horseMat);
  hBody.position.y = 0.75;
  horse.add(hBody);
  const hNeck = box(0.25, 0.45, 0.25, horseMat);
  hNeck.position.set(0.45, 1.0, 0);
  hNeck.rotation.z = -0.4;
  horse.add(hNeck);
  const hHead = box(0.35, 0.22, 0.22, horseMat);
  hHead.position.set(0.68, 1.22, 0);
  horse.add(hHead);
  // legs
  [[0.3, 0.1],[0.3,-0.1],[-0.3,0.1],[-0.3,-0.1]].forEach(([lx,lz]) => {
    const leg = box(0.08, 0.5, 0.08, horseMat);
    leg.position.set(lx, 0.28, lz);
    horse.add(leg);
  });
  // tail
  const tail = box(0.08, 0.4, 0.1, mat(0x3a2a1c));
  tail.position.set(-0.55, 0.7, 0);
  tail.rotation.z = 0.35;
  horse.add(tail);
  // ears
  [[0.08],[ -0.08]].forEach(([ez]) => {
    const ear = box(0.05, 0.1, 0.05, horseMat);
    ear.position.set(0.72, 1.38, ez);
    horse.add(ear);
  });
  // harness
  const harness = box(0.15, 0.05, 0.4, dark);
  harness.position.set(0.15, 0.75, 0);
  horse.add(harness);

  carriage.add(horse);
  carriage.userData.horse = horse;

  // driver
  const driver = createPerson({ shirt: 0xf0e8d0, pants: 0x3a3a3a, hat: 0x2a2a2a, scale: 0.9 });
  driver.position.set(0.85, 0.95, 0);
  driver.rotation.y = Math.PI / 2;
  // sit driver
  const d = driver.userData;
  d.legL.rotation.x = -Math.PI / 2.2;
  d.legR.rotation.x = -Math.PI / 2.2;
  d.legL.position.z = 0.22 * d.scale;
  d.legR.position.z = 0.22 * d.scale;
  d.legL.position.y = 0.12 * d.scale;
  d.legR.position.y = 0.12 * d.scale;
  d.armL.rotation.x = -0.5;
  d.armR.rotation.x = -0.5;
  carriage.add(driver);

  carriage.position.y = 0.18;
}
buildCarriage();

const carriageState = { t: 0.1, speed: 0.02 };

/* -------------------------------------------------------------------------- */
/*  IN-SCENE LABEL / PLAQUE                                                    */
/* -------------------------------------------------------------------------- */
function makeLabelTexture(lines, opts = {}) {
  const w = opts.w || 512;
  const h = opts.h || 256;
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, w, h);
  // background
  ctx.fillStyle = opts.bg || '#f5efe3';
  roundRect(ctx, 8, 8, w - 16, h - 16, 18);
  ctx.fill();
  // border
  ctx.strokeStyle = opts.border || '#b8a88e';
  ctx.lineWidth = 4;
  roundRect(ctx, 18, 18, w - 36, h - 36, 12);
  ctx.stroke();
  // inner border
  ctx.strokeStyle = 'rgba(90,70,50,0.18)';
  ctx.lineWidth = 2;
  roundRect(ctx, 28, 28, w - 56, h - 56, 8);
  ctx.stroke();

  let y = opts.startY || 90;
  lines.forEach((line) => {
    ctx.fillStyle = line.color || '#3a3228';
    ctx.font = line.font || '600 28px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(line.text, w / 2, y);
    y += line.gap || 44;
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function createPlaque() {
  const g = new THREE.Group();
  g.position.set(-14, 0.18, 16.5);
  g.rotation.y = 0.25;

  const tex = makeLabelTexture([
    { text: 'SAVANNAH', font: '700 64px Georgia, serif', color: '#3a2f26', gap: 54 },
    { text: 'GEORGIA', font: '500 28px Georgia, serif', color: '#7a6552', gap: 40 },
    { text: 'Est. 1733  •  The Hostess City', font: 'italic 24px Georgia, serif', color: '#8a7a68', gap: 0 },
  ], { w: 768, h: 280, startY: 95 });

  const board = new THREE.Mesh(
    new THREE.BoxGeometry(2.8, 1.05, 0.1),
    [
      mat(0x8a7662),
      mat(0x8a7662),
      mat(0x8a7662),
      mat(0x8a7662),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 }),
      mat(0x8a7662),
    ]
  );
  board.position.y = 1.1;
  board.castShadow = true;
  g.add(board);

  // frame
  const frameMat = mat(0x6a5642, { roughness: 0.8 });
  const frameTop = box(2.95, 0.08, 0.16, frameMat);
  frameTop.position.y = 1.66;
  g.add(frameTop);
  const frameBot = box(2.95, 0.08, 0.16, frameMat);
  frameBot.position.y = 0.54;
  g.add(frameBot);
  const frameL = box(0.08, 1.2, 0.16, frameMat);
  frameL.position.set(-1.44, 1.1, 0);
  g.add(frameL);
  const frameR = box(0.08, 1.2, 0.16, frameMat);
  frameR.position.set(1.44, 1.1, 0);
  g.add(frameR);

  // posts
  [-0.9, 0.9].forEach((px) => {
    const post = cyl(0.08, 0.1, 1.3, 8, mat(0x5a4638, { roughness: 0.9 }));
    post.position.set(px, 0.65, 0);
    g.add(post);
    const cap = sphere(0.1, 8, mat(0x6a5642));
    cap.position.set(px, 1.32, 0);
    g.add(cap);
  });

  // small flowers at base
  for (let i = 0; i < 10; i++) {
    const fl = sphere(0.07, 5, mat(pick([0xf2a0b8, 0xf5c86a, 0xffb8c8]), { roughness: 0.9 }));
    fl.position.set(rand(-1.4, 1.4), 0.15 + rand(0, 0.15), rand(0.1, 0.35));
    g.add(fl);
  }

  city.add(g);
}
createPlaque();

/* -------------------------------------------------------------------------- */
/*  EXTRA DETAILS                                                             */
/* -------------------------------------------------------------------------- */
// Crates and barrels near riverfront
function createCrate(x, z, s = 1) {
  const g = new THREE.Group();
  g.position.set(x, 0.18, z);
  const crate = box(0.5 * s, 0.45 * s, 0.5 * s, mat(0x9a7a5a, { roughness: 0.95 }));
  crate.position.y = 0.225 * s;
  crate.rotation.y = rand(-0.3, 0.3);
  g.add(crate);
  const slat = box(0.52 * s, 0.04 * s, 0.52 * s, mat(0x7a5e44, { roughness: 0.95 }));
  slat.position.y = 0.45 * s;
  slat.rotation.y = crate.rotation.y;
  g.add(slat);
  city.add(g);
}
function createBarrel(x, z) {
  const g = new THREE.Group();
  g.position.set(x, 0.18, z);
  const barrel = cyl(0.28, 0.32, 0.7, 10, mat(0x8a6848, { roughness: 0.9 }));
  barrel.position.y = 0.35;
  g.add(barrel);
  const band1 = cyl(0.33, 0.33, 0.04, 10, mat(0x6a6a62, { roughness: 0.5, metalness: 0.3 }));
  band1.position.y = 0.2;
  g.add(band1);
  const band2 = band1.clone();
  band2.position.y = 0.5;
  g.add(band2);
  city.add(g);
}

createCrate(-8.5, -1.8, 1);
createCrate(-8.0, -1.9, 0.8);
createBarrel(-7.2, -1.8);
createBarrel(-3.5, -1.9);
createCrate(9.5, -1.8, 1.1);
createBarrel(10.2, -1.7);
createCrate(-17, -1.6, 0.9);

// Playful ghost tour sign (Savannah is famous for ghost tours)
function createGhostSign() {
  const g = new THREE.Group();
  g.position.set(13.2, 0.18, 4.8);
  g.rotation.y = -0.3;
  const post = cyl(0.04, 0.05, 1.5, 6, mat(0x3a3a38, { roughness: 0.7, metalness: 0.2 }));
  post.position.y = 0.75;
  g.add(post);
  const board = box(1.0, 0.45, 0.06, mat(0x2f3a36, { roughness: 0.85 }));
  board.position.y = 1.55;
  g.add(board);

  const tex = makeLabelTexture([
    { text: 'GHOST TOUR', font: '700 42px Georgia, serif', color: '#f2e8d0', gap: 34 },
    { text: 'this way...', font: 'italic 26px Georgia, serif', color: '#d8c8a8', gap: 0 },
  ], { w: 512, h: 200, bg: '#2f3a36', border: '#8a7a62', startY: 78 });
  const face = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.35), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 }));
  face.position.set(0, 1.55, 0.035);
  g.add(face);

  // little ghost figure on top
  const ghostMat = mat(0xf0ece8, { roughness: 0.6, transparent: true, opacity: 0.85 });
  const ghostBody = cyl(0.12, 0.18, 0.28, 10, ghostMat);
  ghostBody.position.y = 1.95;
  g.add(ghostBody);
  const ghostHead = sphere(0.13, 10, ghostMat);
  ghostHead.position.y = 2.12;
  g.add(ghostHead);
  const eye1 = sphere(0.025, 6, mat(0x2a2a2a));
  eye1.position.set(-0.04, 2.14, 0.11);
  g.add(eye1);
  const eye2 = sphere(0.025, 6, mat(0x2a2a2a));
  eye2.position.set(0.04, 2.14, 0.11);
  g.add(eye2);

  city.add(g);
}
createGhostSign();

// A small "River St" hanging sign on a warehouse
function createRiverStSign() {
  const g = new THREE.Group();
  g.position.set(0.5, 2.6, -2.2);
  const tex = makeLabelTexture([
    { text: 'RIVER STREET', font: '700 44px Georgia, serif', color: '#f2e8d4', gap: 0 }
  ], { w: 640, h: 160, bg: '#6a4a3a', border: '#c8b08a', startY: 85 });
  const sign = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.45, 0.08), [
    mat(0x6a4a3a), mat(0x6a4a3a), mat(0x6a4a3a), mat(0x6a4a3a),
    new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 }),
    mat(0x6a4a3a),
  ]);
  g.add(sign);
  const bracket = box(0.05, 0.5, 0.05, mat(0x4a4a44, { metalness: 0.3, roughness: 0.5 }));
  bracket.position.set(0, 0.45, -0.2);
  g.add(bracket);
  city.add(g);
}
createRiverStSign();

// Small park statue in west square
function createStatue() {
  const g = new THREE.Group();
  g.position.set(-10, 0.18, 8.5);
  const pedestal = cyl(0.35, 0.45, 0.7, 10, mat(0xb8b0a0, { roughness: 0.85 }));
  pedestal.position.y = 0.35;
  g.add(pedestal);
  const pedestalTop = cyl(0.45, 0.38, 0.12, 10, mat(0xc8c0b0, { roughness: 0.85 }));
  pedestalTop.position.y = 0.76;
  g.add(pedestalTop);
  // figure
  const fig = cyl(0.12, 0.16, 0.6, 8, mat(0x8a8a82, { roughness: 0.7, metalness: 0.2 }));
  fig.position.y = 1.12;
  g.add(fig);
  const head = sphere(0.12, 8, mat(0x8a8a82, { roughness: 0.7, metalness: 0.2 }));
  head.position.y = 1.52;
  g.add(head);
  city.add(g);
}
createStatue();

// Compass rose on the main square path (subtle, using boxes)
function createCompassRose() {
  const g = new THREE.Group();
  g.position.set(0, 0.19, 11.8);
  const stone = mat(0xd8ccb8, { roughness: 0.95 });
  const accent = mat(0xb8a88e, { roughness: 0.9 });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.7, 24), stone);
  ring.rotation.x = -Math.PI / 2;
  g.add(ring);
  const inner = new THREE.Mesh(new THREE.CircleGeometry(0.5, 24), mat(0xe2d8c8, { roughness: 0.95 }));
  inner.rotation.x = -Math.PI / 2;
  inner.position.y = -0.005;
  g.add(inner);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const arm = box(0.08, 0.01, 0.7, accent);
    arm.position.y = 0.005;
    arm.rotation.y = a;
    g.add(arm);
  }
  city.add(g);
}
createCompassRose();

// a few little bushes
function createBush(x, z, s = 1) {
  const g = new THREE.Group();
  g.position.set(x, 0.16, z);
  const greens = [0x6a8a4a, 0x5f7f42, 0x7a9a55];
  for (let i = 0; i < 3; i++) {
    const b = sphere(0.28 * s * rand(0.8, 1.1), 6, mat(pick(greens), { roughness: 1, flatShading: true }));
    b.position.set(rand(-0.2, 0.2) * s, 0.18 * s + i * 0.05, rand(-0.2, 0.2) * s);
    b.castShadow = true;
    b.receiveShadow = true;
    g.add(b);
  }
  city.add(g);
}
[[-2.5, 4.9],[2.5,4.9],[-2.5,12.1],[2.5,12.1],[-13.5,6.2],[-6.5,10.8],[13.5,6.2],[6.5,10.8],
 [-17, 2],[17,2],[ -19, 6], [19, 10]].forEach(([x,z]) => createBush(x,z, rand(0.7,1.1)));

// azalea bushes (Savannah is famous for azaleas)
function createAzalea(x, z) {
  const g = new THREE.Group();
  g.position.set(x, 0.16, z);
  const base = sphere(0.32, 6, mat(0x5f7a40, { roughness: 1, flatShading: true }));
  base.position.y = 0.2;
  base.castShadow = true;
  g.add(base);
  for (let i = 0; i < 6; i++) {
    const fl = sphere(0.1, 5, mat(pick([0xf09ab8, 0xe887aa, 0xf5b0c8]), { roughness: 0.9 }));
    fl.position.set(rand(-0.25, 0.25), 0.28 + rand(-0.05, 0.15), rand(-0.25, 0.25));
    g.add(fl);
  }
  city.add(g);
}
[[-4.2, 5.3],[4.2,5.3],[-4.2,11.7],[4.2,11.7],[-1,5.0],[1,12.0],[-11,5.8],[11,11.2]].forEach(([x,z]) => createAzalea(x,z));

/* -------------------------------------------------------------------------- */
/*  ANIMATION & INTERACTION                                                   */
/* -------------------------------------------------------------------------- */
const clock = new THREE.Clock();
let elapsed = 0;
let tourMode = false;
let tourAngle = 0;

function updateWalkers(dt, t) {
  walkers.forEach((w) => {
    const path = w.path;
    if (path.length < 2) return;
    // total path length
    let total = 0;
    const segs = [];
    for (let i = 0; i < path.length; i++) {
      const a = path[i];
      const b = path[(i + 1) % path.length];
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const len = Math.sqrt(dx * dx + dz * dz);
      segs.push({ a, b, dx, dz, len });
      total += len;
    }
    w.t = (w.t + (w.speed * dt) / total) % 1;
    let d = w.t * total;
    let px = path[0].x, pz = path[0].z, dx = 1, dz = 0;
    for (const s of segs) {
      if (d <= s.len || s === segs[segs.length - 1]) {
        const u = s.len === 0 ? 0 : clamp(d / s.len, 0, 1);
        px = s.a.x + s.dx * u;
        pz = s.a.z + s.dz * u;
        dx = s.dx; dz = s.dz;
        break;
      }
      d -= s.len;
    }
    w.mesh.position.set(px, 0.18, pz);
    if (Math.abs(dx) > 0.001 || Math.abs(dz) > 0.001) {
      w.mesh.rotation.y = Math.atan2(dx, dz);
    }

    // walk cycle
    const stride = Math.sin(t * 6 * w.speed * 2 + w.phase) * 0.6;
    const ud = w.mesh.userData;
    ud.legL.rotation.x = stride;
    ud.legR.rotation.x = -stride;
    ud.armL.rotation.x = -stride * 0.7;
    ud.armR.rotation.x = stride * 0.7;
    ud.torso.position.y = 0.82 * ud.scale + Math.abs(Math.sin(t * 6 * w.speed * 2 + w.phase)) * 0.015;
    ud.head.position.y = 1.25 * ud.scale + Math.abs(Math.sin(t * 6 * w.speed * 2 + w.phase)) * 0.01;
  });
}

function updateSitters(t) {
  sitters.forEach((s) => {
    const ud = s.mesh.userData;
    // subtle idle bob
    ud.torso.position.y = 0.82 * ud.scale + Math.sin(t * 1.5 + s.phase) * 0.008;
    ud.head.position.y = 1.25 * ud.scale + Math.sin(t * 1.5 + s.phase) * 0.01;
    ud.head.rotation.y = Math.sin(t * 0.6 + s.phase) * 0.25;
    ud.armR.rotation.x = -0.3 + Math.sin(t * 1.2 + s.phase) * 0.08;
  });
}

function updateStanders(t) {
  standers.forEach((s) => {
    const ud = s.mesh.userData;
    ud.torso.position.y = 0.82 * ud.scale + Math.sin(t * 1.2 + s.phase) * 0.006;
    ud.head.position.y = 1.25 * ud.scale + Math.sin(t * 1.2 + s.phase) * 0.008;
    ud.head.rotation.y = Math.sin(t * 0.5 + s.phase) * 0.35;
    ud.armL.rotation.z = 0.15 + Math.sin(t * 0.8 + s.phase) * 0.05;
    ud.armR.rotation.z = -0.15 - Math.sin(t * 0.8 + s.phase + 0.5) * 0.05;
  });
}

function updateVehicles(dt, t) {
  // Streetcar: back and forth
  const tramRange = 15;
  const tramSpeed = 1.8;
  const tramT = t * tramSpeed * 0.15;
  const tramPhase = (tramT % 2);
  let tramX, tramDir;
  if (tramPhase < 1) {
    tramX = lerp(-tramRange, tramRange, tramPhase);
    tramDir = 1;
  } else {
    tramX = lerp(tramRange, -tramRange, tramPhase - 1);
    tramDir = -1;
  }
  streetcar.position.x = tramX;
  streetcar.position.z = -3.2;
  streetcar.rotation.y = tramDir === 1 ? 0 : Math.PI;

  // Cars
  cars.forEach((car) => {
    car.t = (car.t + dt * car.speed * 0.08) % 1;
    const p = getRoutePoint(car.route, car.t);
    car.mesh.position.x = p.x;
    car.mesh.position.z = p.z;
    // smooth rotation
    const targetRy = p.ry;
    let diff = targetRy - car.mesh.rotation.y;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    car.mesh.rotation.y += diff * 0.18;
  });

  // Carriage
  carriageState.t = (carriageState.t + dt * carriageState.speed * 0.08) % 1;
  const cp = getRoutePoint('loopA', carriageState.t);
  carriage.position.x = cp.x;
  carriage.position.z = cp.z;
  let cdiff = cp.ry - carriage.rotation.y;
  while (cdiff > Math.PI) cdiff -= Math.PI * 2;
  while (cdiff < -Math.PI) cdiff += Math.PI * 2;
  carriage.rotation.y += cdiff * 0.12;
  // horse bob
  const horse = carriage.userData.horse;
  if (horse) {
    horse.position.y = Math.sin(t * 6) * 0.015;
    horse.rotation.z = Math.sin(t * 6) * 0.02;
  }
}

function updateBoat(t) {
  boat.position.x = -6 + Math.sin(t * 0.12) * 8;
  boat.position.y = 0.08 + Math.sin(t * 0.8) * 0.03;
  boat.rotation.z = Math.sin(t * 0.7) * 0.015;
  boat.rotation.x = Math.sin(t * 0.5 + 0.5) * 0.01;
  // face direction of travel
  const dir = Math.cos(t * 0.12);
  boat.rotation.y = dir >= 0 ? 0.08 : Math.PI - 0.08;
  if (boat.userData.paddleWheel) {
    boat.userData.paddleWheel.rotation.x += dir * 0.015;
  }
}

function updateFountain(t) {
  fountainSprays.forEach((p) => {
    const d = p.userData;
    const tt = (t * d.speed + d.phase) % d.life;
    const n = tt / d.life;
    const a = d.angle + t * 0.25;
    p.position.x = Math.cos(a) * (d.radius + n * d.spread);
    p.position.z = Math.sin(a) * (d.radius + n * d.spread);
    p.position.y = d.yBase + Math.sin(n * Math.PI) * 0.7 * d.spread;
    p.material.opacity = (1 - n) * 0.75;
    p.scale.setScalar(0.7 + (1 - n) * 0.6);
  });
}

function updateBirds(t) {
  birds.forEach((b) => {
    const d = b.userData;
    const a = t * d.speed * 0.25 + d.phase;
    b.position.x = d.cx + Math.cos(a) * d.radius;
    b.position.z = d.cz + Math.sin(a) * d.radius * 0.6;
    b.position.y = d.y + Math.sin(t * 0.8 + d.phase) * 0.6;
    b.rotation.y = -a + Math.PI / 2;
    const flap = Math.sin(t * 6 + d.phase) * 0.45;
    d.wingL.rotation.x = flap;
    d.wingR.rotation.x = -flap;
  });
}

function updateClouds(t) {
  clouds.forEach((c, i) => {
    c.position.x = c.userData.baseX + Math.sin(t * 0.015 + i) * 3;
    c.position.y += Math.sin(t * 0.1 + i) * 0.0005;
  });
}

function updateFireflies(t) {
  fireflies.forEach((f) => {
    const d = f.userData;
    f.position.x = d.base.x + Math.sin(t * d.speed + d.phase) * d.radius;
    f.position.y = d.base.y + Math.sin(t * d.speed * 1.3 + d.phase) * 0.4;
    f.position.z = d.base.z + Math.cos(t * d.speed * 0.8 + d.phase) * d.radius;
    f.material.opacity = 0.3 + (Math.sin(t * 2.2 + d.phase) * 0.5 + 0.5) * 0.7;
    f.scale.setScalar(0.7 + (Math.sin(t * 2.2 + d.phase) * 0.5 + 0.5) * 0.8);
  });
}

function updateWater(t) {
  if (waterUniforms) {
    waterUniforms.uTime.value = t;
  }
}

function updateTour(dt) {
  if (!tourMode) return;
  tourAngle += dt * 0.08;
  const radius = 34;
  const height = 20 + Math.sin(tourAngle * 0.4) * 3;
  camera.position.x = Math.cos(tourAngle) * radius;
  camera.position.z = Math.sin(tourAngle) * radius;
  camera.position.y = height;
  controls.target.set(0, 1.5, 2);
  controls.update();
}

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  elapsed += dt;
  const t = elapsed;

  updateWater(t);
  updateWalkers(dt, t);
  updateSitters(t);
  updateStanders(t);
  updateVehicles(dt, t);
  updateBoat(t);
  updateFountain(t);
  updateBirds(t);
  updateClouds(t);
  updateFireflies(t);
  updateTour(dt);

  // subtle sun glow pulse
  sunGlow.material.opacity = 0.14 + Math.sin(t * 0.6) * 0.02;
  moonGlow.material.opacity = 0.10 + Math.sin(t * 0.4) * 0.02;

  if (!tourMode) controls.update();
  renderer.render(scene, camera);
}

/* -------------------------------------------------------------------------- */
/*  UI                                                                        */
/* -------------------------------------------------------------------------- */
const overlay = document.getElementById('overlay');
const enterBtn = document.getElementById('enterBtn');
const hud = document.getElementById('hud');
const btnDay = document.getElementById('btnDay');
const btnTour = document.getElementById('btnTour');
const btnInfo = document.getElementById('btnInfo');
const infoPanel = document.getElementById('infoPanel');
const loading = document.getElementById('loading');

function enterExperience() {
  overlay.classList.add('hidden');
  hud.classList.add('visible');
  // gentle camera nudge toward a nicer angle
  if (!tourMode) {
    // keep current position but ensure controls enabled
  }
}

enterBtn.addEventListener('click', enterExperience);
// also allow clicking the overlay background (but not the card) to enter? maybe not necessary
window.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !overlay.classList.contains('hidden')) enterExperience();
  if (e.key === 'Escape') {
    infoPanel.classList.remove('open');
    btnInfo.setAttribute('aria-pressed', 'false');
  }
});

btnDay.addEventListener('click', () => {
  const idx = moodKeys.indexOf(moodKey);
  const next = moodKeys[(idx + 1) % moodKeys.length];
  applyMood(next);
});

btnTour.addEventListener('click', () => {
  tourMode = !tourMode;
  btnTour.setAttribute('aria-pressed', String(tourMode));
  document.getElementById('tourLabel').textContent = tourMode ? 'Stop tour' : 'Cinematic tour';
  controls.enabled = !tourMode;
  if (tourMode) {
    // start from current angle
    tourAngle = Math.atan2(camera.position.z, camera.position.x);
  }
});

btnInfo.addEventListener('click', () => {
  const open = infoPanel.classList.toggle('open');
  btnInfo.setAttribute('aria-pressed', String(open));
  infoPanel.setAttribute('aria-hidden', String(!open));
});

// prevent clicks on UI from hitting canvas (OrbitControls listens on canvas anyway)
['click', 'pointerdown', 'pointermove', 'wheel'].forEach((evt) => {
  [overlay, hud, infoPanel].forEach((el) => {
    el.addEventListener(evt, (e) => e.stopPropagation());
  });
});

/* -------------------------------------------------------------------------- */
/*  RESIZE                                                                    */
/* -------------------------------------------------------------------------- */
function onResize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
}
window.addEventListener('resize', onResize);

/* -------------------------------------------------------------------------- */
/*  START                                                                     */
/* -------------------------------------------------------------------------- */
function start() {
  // ensure everything has correct mood
  // Need moonGlow visibility handled in applyMood too
  applyMood('golden');

  // hide loading
  loading.classList.add('hidden');

  // start animation
  animate();

  // auto-show HUD after a moment if user hasn't clicked
  // (overlay remains until they click)
}

function waitForFonts() {
  if (document.fonts && document.fonts.ready) {
    return document.fonts.ready.catch(() => {});
  }
  return Promise.resolve();
}

waitForFonts().then(() => {
  // give the renderer a frame to compile shaders
  requestAnimationFrame(() => {
    start();
  });
});
