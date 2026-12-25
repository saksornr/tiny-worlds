import './style.css';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

/**
 * 南北阁 · The Miniature Chinese World
 * A living miniature diorama built entirely with procedural geometry.
 */

const canvas = document.getElementById('c');
const loadingEl = document.getElementById('loading');
const loadingFill = document.getElementById('loading-fill');
const loadingText = document.getElementById('loading-text');

function setLoading(pct, text) {
  loadingFill.style.width = `${pct}%`;
  if (text) loadingText.textContent = text;
}

// -------------------------------------------------------------
// Renderer / Scene / Camera
// -------------------------------------------------------------
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.setClearColor(0xc9dbe8, 1);

const scene = new THREE.Scene();
const fog = new THREE.FogExp2(0xc9dbe8, 0.012);
scene.fog = fog;

const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 120);
camera.position.set(18, 14, 18);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 2.2, 0);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.maxPolarAngle = Math.PI / 2.05;
controls.minDistance = 8;
controls.maxDistance = 42;
controls.minPolarAngle = Math.PI / 6;
controls.rotateSpeed = 0.8;
controls.zoomSpeed = 0.7;
controls.panSpeed = 0.7;
controls.enablePan = true;
controls.maxTargetRadius = 14;

// -------------------------------------------------------------
// Utilities
// -------------------------------------------------------------
const rand = (a = 0, b = 1) => a + Math.random() * (b - a);
const randInt = (a, b) => Math.floor(rand(a, b + 1));
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = (a, b, t) => {
  t = clamp((t - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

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
function sph(r, seg, mat) {
  const g = new THREE.SphereGeometry(r, seg, seg);
  const m = new THREE.Mesh(g, mat);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

// -------------------------------------------------------------
// Palette
// -------------------------------------------------------------
const PAL = {
  plaster: 0xf2eadb,
  plasterWarm: 0xefe2cc,
  woodDark: 0x5b3a2a,
  woodRed: 0x7a3b2e,
  woodLight: 0x9b6a4a,
  roofDark: 0x3a3f46,
  roofBlue: 0x556a78,
  roofGold: 0xc9a45a,
  stone: 0x9a9a93,
  stoneLight: 0xc4beb3,
  stoneDark: 0x6e6e68,
  grass: 0x7a9a62,
  grassLight: 0x96b37a,
  moss: 0x6e8a5a,
  dirt: 0x8a6f58,
  sand: 0xd8ccb0,
  water: 0x6fa7b6,
  bamboo: 0x7da06a,
  bambooDark: 0x5e7f52,
  leaf: 0x6f9b5e,
  leafDark: 0x4f7a48,
  leafPink: 0xe8b7b7,
  lantern: 0xf2d7a6,
  lanternRed: 0xd96b5a,
  koiOrange: 0xf28a4a,
  koiWhite: 0xf2eee8,
  koiRed: 0xe05a4a,
  gold: 0xd8b26a,
};

// -------------------------------------------------------------
// Groups
// -------------------------------------------------------------
const world = new THREE.Group();
scene.add(world);

const groundGroup = new THREE.Group();
const waterGroup = new THREE.Group();
const natureGroup = new THREE.Group();
const archGroup = new THREE.Group();
const peopleGroup = new THREE.Group();
const boatGroup = new THREE.Group();
const fxGroup = new THREE.Group();
world.add(groundGroup, waterGroup, natureGroup, archGroup, peopleGroup, boatGroup, fxGroup);

// -------------------------------------------------------------
// Base / Ground
// -------------------------------------------------------------
function buildBase() {
  // Outer table/plinth
  const plinth = cyl(15.5, 16.2, 1.2, 64, makeMat(0x6b4f3a, { roughness: 0.85, flat: false }));
  plinth.position.y = -0.6;
  plinth.receiveShadow = true;
  plinth.castShadow = true;
  groundGroup.add(plinth);

  const plinthRim = cyl(15.8, 15.8, 0.12, 64, makeMat(0x7a5a42, { roughness: 0.75 }));
  plinthRim.position.y = 0.02;
  plinthRim.receiveShadow = true;
  groundGroup.add(plinthRim);

  // Grass top
  const grassTop = cyl(15.2, 15.5, 0.5, 64, makeMat(PAL.grass, { roughness: 1 }));
  grassTop.position.y = 0.25;
  grassTop.receiveShadow = true;
  groundGroup.add(grassTop);

  // A slightly raised island mound for the main pavilion
  const mound = new THREE.Mesh(
    new THREE.SphereGeometry(4.2, 32, 24, 0, Math.PI * 2, 0, Math.PI / 2),
    makeMat(PAL.grassLight, { roughness: 1 })
  );
  mound.scale.set(1.2, 0.45, 1.1);
  mound.position.set(-3.8, 0.45, -2.2);
  mound.receiveShadow = true;
  groundGroup.add(mound);

  // Secondary mound near gazebo
  const mound2 = new THREE.Mesh(
    new THREE.SphereGeometry(2.6, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2),
    makeMat(PAL.grass, { roughness: 1 })
  );
  mound2.scale.set(1.1, 0.35, 1.3);
  mound2.position.set(5.8, 0.45, -4.2);
  mound2.receiveShadow = true;
  groundGroup.add(mound2);

  // Dirt/shore patches around water
  const shoreMat = makeMat(PAL.dirt, { roughness: 1 });
  for (let i = 0; i < 18; i++) {
    const s = new THREE.Mesh(
      new THREE.SphereGeometry(rand(0.8, 1.8), 16, 12, 0, Math.PI * 2, 0, Math.PI / 2),
      shoreMat
    );
    const a = rand(0, Math.PI * 2);
    const r = rand(2.5, 7.2);
    const x = 2.2 + Math.cos(a) * r * 0.9;
    const z = 2.0 + Math.sin(a) * r * 0.7;
    // keep mostly near pond area
    if (x < -7 || x > 10 || z < -5 || z > 9) continue;
    s.scale.set(rand(0.8, 1.6), rand(0.12, 0.25), rand(0.8, 1.6));
    s.position.set(x, 0.46, z);
    s.rotation.y = rand(0, Math.PI * 2);
    s.receiveShadow = true;
    groundGroup.add(s);
  }

  // Stone edge around platform top (decorative)
  const rimStones = new THREE.Group();
  const stoneMat = makeMat(PAL.stoneLight, { roughness: 0.95 });
  for (let i = 0; i < 70; i++) {
    const a = (i / 70) * Math.PI * 2 + rand(-0.02, 0.02);
    const r = 14.7 + rand(-0.15, 0.15);
    const st = new THREE.Mesh(new THREE.DodecahedronGeometry(rand(0.18, 0.32), 0), stoneMat);
    st.position.set(Math.cos(a) * r, 0.35 + rand(0, 0.08), Math.sin(a) * r);
    st.scale.set(1, rand(0.5, 0.9), 1);
    st.rotation.set(rand(0, 1), rand(0, Math.PI), rand(0, 1));
    st.receiveShadow = true;
    st.castShadow = true;
    rimStones.add(st);
  }
  groundGroup.add(rimStones);
}
// -------------------------------------------------------------
// Water
// -------------------------------------------------------------
let waterMaterial;
let waterUniforms;

function buildWater() {
  // Pond bed
  const bedShape = makePondShape(1.0);
  const bedGeo = new THREE.ShapeGeometry(bedShape, 48);
  bedGeo.rotateX(-Math.PI / 2);
  const bed = new THREE.Mesh(bedGeo, makeMat(0x6a7a6a, { roughness: 1 }));
  bed.position.set(2.5, 0.36, 2.2);
  bed.receiveShadow = true;
  waterGroup.add(bed);

  // Water surface
  const waterShape = makePondShape(0.96);
  const waterGeo = new THREE.ShapeGeometry(waterShape, 64);
  waterGeo.rotateX(-Math.PI / 2);

  waterUniforms = {
    uTime: { value: 0 },
    uColorA: { value: new THREE.Color(0x7fc2cf) },
    uColorB: { value: new THREE.Color(0x4f8f9e) },
    uGlow: { value: new THREE.Color(0xffe6b0) },
    uGlowStrength: { value: 0.25 },
    uOpacity: { value: 0.82 },
  };

  waterMaterial = new THREE.ShaderMaterial({
    uniforms: waterUniforms,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    vertexShader: `
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vWorld;
      varying float vWave;
      void main() {
        vUv = uv;
        vec3 pos = position;
        // Geometry is rotated to lie in XZ; displace along local Y (up).
        float w1 = sin(pos.x * 1.4 + uTime * 0.8) * 0.03;
        float w2 = sin(pos.z * 1.8 + uTime * 0.6) * 0.025;
        float w3 = sin((pos.x + pos.z) * 0.9 + uTime * 1.1) * 0.02;
        pos.y += w1 + w2 + w3;
        vWave = w1 + w2 + w3;
        vec4 worldPos = modelMatrix * vec4(pos, 1.0);
        vWorld = worldPos.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      uniform vec3 uGlow;
      uniform float uGlowStrength;
      uniform float uOpacity;
      varying vec2 vUv;
      varying vec3 vWorld;
      varying float vWave;
      void main() {
        vec2 p = vWorld.xz * 0.35;
        float r1 = sin(p.x * 2.2 + uTime * 0.7) * 0.5 + 0.5;
        float r2 = sin(p.y * 2.8 - uTime * 0.5) * 0.5 + 0.5;
        float r3 = sin((p.x + p.y) * 1.6 + uTime * 0.9) * 0.5 + 0.5;
        float ripple = r1 * 0.45 + r2 * 0.35 + r3 * 0.2;
        float depth = smoothstep(0.0, 1.0, ripple);
        vec3 col = mix(uColorB, uColorA, depth * 0.7 + 0.15);

        // subtle caustic-like highlights
        float sparkle = smoothstep(0.78, 0.98, sin(p.x * 5.0 + uTime * 1.2) * sin(p.y * 5.5 - uTime * 0.9) * 0.5 + 0.5);
        col += sparkle * 0.08;

        // sun/moon glow reflection
        float glowMask = smoothstep(0.3, 0.9, 1.0 - length(vUv - vec2(0.45, 0.55)));
        col += uGlow * glowMask * uGlowStrength * (0.5 + 0.5 * sin(uTime * 0.4));

        // edge foam
        float edge = smoothstep(0.0, 0.08, min(vUv.x, min(vUv.y, min(1.0-vUv.x, 1.0-vUv.y))));
        col = mix(vec3(0.92, 0.95, 0.93), col, smoothstep(0.0, 0.25, edge));

        // wave highlight
        col += vWave * 0.8;

        gl_FragColor = vec4(col, uOpacity);
      }
    `,
  });

  const water = new THREE.Mesh(waterGeo, waterMaterial);
  water.position.set(2.5, 0.52, 2.2);
  water.renderOrder = 2;
  waterGroup.add(water);

  // A small canal extension to the right edge
  const canalGeo = new THREE.PlaneGeometry(5.5, 2.2, 20, 8);
  canalGeo.rotateX(-Math.PI / 2);
  const canal = new THREE.Mesh(canalGeo, waterMaterial);
  canal.position.set(9.2, 0.52, 4.8);
  canal.rotation.y = -0.25;
  canal.renderOrder = 2;
  waterGroup.add(canal);

  // Canal bed
  const canalBedGeo = new THREE.PlaneGeometry(5.8, 2.5, 1, 1);
  canalBedGeo.rotateX(-Math.PI / 2);
  const canalBed = new THREE.Mesh(canalBedGeo, makeMat(0x6a7a6a, { roughness: 1 }));
  canalBed.position.set(9.2, 0.36, 4.8);
  canalBed.rotation.y = -0.25;
  canalBed.receiveShadow = true;
  waterGroup.add(canalBed);

  // Lily pads
  const padMat = makeMat(0x6f9b63, { roughness: 0.9 });
  const padDark = makeMat(0x5c8452, { roughness: 0.9 });
  for (let i = 0; i < 10; i++) {
    const pad = new THREE.Mesh(
      new THREE.CylinderGeometry(rand(0.28, 0.45), rand(0.28, 0.45), 0.03, 12, 1, false, 0, Math.PI * 1.75),
      i % 2 === 0 ? padMat : padDark
    );
    const p = randomPointInPond();
    pad.position.set(p.x, 0.54, p.z);
    pad.rotation.y = rand(0, Math.PI * 2);
    pad.receiveShadow = true;
    waterGroup.add(pad);

    // occasional lotus flower
    if (i % 3 === 0) {
      const flower = buildLotus();
      flower.position.set(p.x, 0.56, p.z);
      flower.scale.setScalar(rand(0.7, 1));
      waterGroup.add(flower);
    }
  }
}

function makePondShape(scale = 1) {
  const s = new THREE.Shape();
  // A blobby pond outline centered roughly at origin
  const pts = [
    [-4.8, -2.6], [-3.8, -3.8], [-1.8, -4.2], [0.8, -4.0], [2.8, -3.4],
    [4.4, -2.2], [5.4, -0.4], [5.8, 1.6], [5.0, 3.2], [3.4, 4.2],
    [1.2, 4.6], [-1.2, 4.4], [-3.2, 3.6], [-4.6, 2.2], [-5.2, 0.2], [-5.0, -1.2]
  ];
  const scaled = pts.map(([x, y]) => [x * scale, y * scale]);
  s.moveTo(scaled[0][0], scaled[0][1]);
  for (let i = 0; i < scaled.length; i++) {
    const a = scaled[i];
    const b = scaled[(i + 1) % scaled.length];
    const mx = (a[0] + b[0]) / 2;
    const my = (a[1] + b[1]) / 2;
    s.quadraticCurveTo(a[0], a[1], mx, my);
  }
  s.closePath();
  return s;
}

function randomPointInPond() {
  // rejection sampling in pond bounding box (local to pond center 2.5,2.2)
  for (let i = 0; i < 40; i++) {
    const x = rand(-4.5, 5.0);
    const z = rand(-3.8, 4.0);
    // rough ellipse test
    const nx = x / 5.2;
    const nz = z / 4.2;
    if (nx * nx + nz * nz < rand(0.2, 0.85)) {
      return { x: 2.5 + x, z: 2.2 + z };
    }
  }
  return { x: 2.5, z: 2.2 };
}

function buildLotus() {
  const g = new THREE.Group();
  const petalMat = makeMat(0xf7d7df, { roughness: 0.7 });
  for (let i = 0; i < 8; i++) {
    const petal = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), petalMat);
    petal.scale.set(0.7, 1.6, 0.4);
    const a = (i / 8) * Math.PI * 2;
    petal.position.set(Math.cos(a) * 0.05, 0.06, Math.sin(a) * 0.05);
    petal.rotation.z = Math.cos(a) * 0.6;
    petal.rotation.x = Math.sin(a) * 0.6;
    g.add(petal);
  }
  const center = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), makeMat(0xf2d06a, { roughness: 0.8 }));
  center.position.y = 0.08;
  g.add(center);
  return g;
}
// -------------------------------------------------------------
// Architecture: Pavilions, gazebo, bridges
// -------------------------------------------------------------
function buildArchitecture() {
  // Main pavilion on the mound
  const pavilion = buildPavilion({
    baseW: 3.2,
    baseD: 2.6,
    baseH: 0.45,
    colH: 1.6,
    roofScale: 1.0,
    tiers: 2,
    accent: 0x7a3b2e,
  });
  pavilion.position.set(-3.8, 0.85, -2.4);
  pavilion.rotation.y = Math.PI * 0.08;
  archGroup.add(pavilion);

  // Small side gazebo near pond
  const gazebo = buildGazebo();
  gazebo.position.set(6.2, 0.52, -4.0);
  gazebo.rotation.y = -Math.PI * 0.18;
  archGroup.add(gazebo);

  // Moon bridge
  const moonBridge = buildMoonBridge();
  moonBridge.position.set(1.2, 0.52, 5.2);
  moonBridge.rotation.y = Math.PI * 0.12;
  archGroup.add(moonBridge);

  // Small stone bridge
  const stoneBridge = buildStoneBridge();
  stoneBridge.position.set(6.6, 0.52, 1.0);
  stoneBridge.rotation.y = -Math.PI * 0.42;
  archGroup.add(stoneBridge);

  // Stone path from pavilion to pond area
  buildStonePath();

  // Rock garden
  buildRockGarden();

  // Fence / railing segments
  buildFence();
}

function buildPavilion({ baseW, baseD, baseH, colH, roofScale, tiers, accent }) {
  const g = new THREE.Group();
  const stoneMat = makeMat(PAL.stoneLight, { roughness: 0.9 });
  const woodMat = makeMat(PAL.woodDark, { roughness: 0.75 });
  const redMat = makeMat(accent, { roughness: 0.7 });
  const plasterMat = makeMat(PAL.plaster, { roughness: 0.85 });
  const roofMat = makeMat(PAL.roofDark, { roughness: 0.7, metalness: 0.05 });
  const roofTrimMat = makeMat(PAL.roofGold, { roughness: 0.5, metalness: 0.2 });

  // Base platform
  const base = box(baseW + 0.8, baseH, baseD + 0.8, stoneMat);
  base.position.y = baseH / 2;
  g.add(base);
  const baseTop = box(baseW + 0.5, 0.1, baseD + 0.5, makeMat(0xd8d2c8, { roughness: 0.85 }));
  baseTop.position.y = baseH + 0.05;
  g.add(baseTop);

  // Steps
  for (let i = 0; i < 3; i++) {
    const step = box(1.2 - i * 0.12, 0.12, 0.5, stoneMat);
    step.position.set(0, 0.06 + i * 0.12, baseD / 2 + 0.45 + i * 0.18);
    g.add(step);
  }

  // Columns
  const colR = 0.09;
  const colPositions = [
    [-baseW / 2, -baseD / 2], [baseW / 2, -baseD / 2],
    [-baseW / 2, baseD / 2], [baseW / 2, baseD / 2],
    [0, -baseD / 2], [0, baseD / 2],
  ];
  colPositions.forEach(([x, z]) => {
    const col = cyl(colR, colR * 1.1, colH, 10, redMat);
    col.position.set(x, baseH + 0.1 + colH / 2, z);
    g.add(col);
  });

  // Upper floor / lintel
  const lintel = box(baseW + 0.3, 0.14, baseD + 0.3, woodMat);
  lintel.position.y = baseH + 0.1 + colH;
  g.add(lintel);

  // Railings
  const railMat = makeMat(PAL.woodRed, { roughness: 0.7 });
  const railH = 0.38;
  const railY = baseH + 0.1 + railH / 2;
  function addRailing(x1, z1, x2, z2, segments = 4) {
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const post = cyl(0.035, 0.035, railH, 6, railMat);
      post.position.set(lerp(x1, x2, t), railY, lerp(z1, z2, t));
      g.add(post);
    }
    const topRail = box(Math.abs(x2 - x1) + 0.05, 0.05, Math.abs(z2 - z1) + 0.05, railMat);
    topRail.position.set((x1 + x2) / 2, baseH + 0.1 + railH, (z1 + z2) / 2);
    topRail.castShadow = true;
    topRail.receiveShadow = true;
    g.add(topRail);
    const bottomRail = box(Math.abs(x2 - x1) + 0.05, 0.04, Math.abs(z2 - z1) + 0.05, railMat);
    bottomRail.position.set((x1 + x2) / 2, baseH + 0.14, (z1 + z2) / 2);
    g.add(bottomRail);
  }
  // back and sides (leave front opening)
  addRailing(-baseW / 2, -baseD / 2, baseW / 2, -baseD / 2, 5);
  addRailing(-baseW / 2, -baseD / 2, -baseW / 2, baseD / 2, 4);
  addRailing(baseW / 2, -baseD / 2, baseW / 2, baseD / 2, 4);
  addRailing(-baseW / 2, baseD / 2, -0.45, baseD / 2, 2);
  addRailing(0.45, baseD / 2, baseW / 2, baseD / 2, 2);

  // Inner back wall panel
  const backWall = box(baseW - 0.2, colH - 0.1, 0.08, plasterMat);
  backWall.position.set(0, baseH + 0.1 + (colH - 0.1) / 2, -baseD / 2 + 0.1);
  g.add(backWall);

  // Table inside
  const table = box(0.9, 0.08, 0.5, woodMat);
  table.position.set(0, baseH + 0.45, -0.2);
  g.add(table);
  const tLeg1 = box(0.06, 0.3, 0.06, woodMat);
  tLeg1.position.set(-0.35, baseH + 0.25, -0.35);
  g.add(tLeg1);
  const tLeg2 = tLeg1.clone(); tLeg2.position.set(0.35, baseH + 0.25, -0.35); g.add(tLeg2);
  const tLeg3 = tLeg1.clone(); tLeg3.position.set(-0.35, baseH + 0.25, -0.05); g.add(tLeg3);
  const tLeg4 = tLeg1.clone(); tLeg4.position.set(0.35, baseH + 0.25, -0.05); g.add(tLeg4);

  // Roof tiers
  function buildRoofTier(y, w, d, h, overhang) {
    const tier = new THREE.Group();
    // main roof body (pyramid-like)
    const roofGeo = new THREE.ConeGeometry(1, h, 4);
    roofGeo.rotateY(Math.PI / 4);
    const roof = new THREE.Mesh(roofGeo, roofMat);
    roof.scale.set(w / 1.4, 1, d / 1.4);
    roof.position.y = h / 2;
    roof.castShadow = true;
    roof.receiveShadow = true;
    tier.add(roof);

    // eave rim
    const eave = box(w + overhang, 0.07, d + overhang, woodMat);
    eave.position.y = 0.02;
    tier.add(eave);

    // corner tips (upturned suggestion via small boxes)
    const corners = [
      [1, 1], [1, -1], [-1, 1], [-1, -1]
    ];
    corners.forEach(([sx, sz]) => {
      const tip = box(0.35, 0.06, 0.12, roofTrimMat);
      tip.position.set(sx * (w + overhang) / 2 - sx * 0.15, 0.06, sz * (d + overhang) / 2 - sz * 0.15);
      tip.rotation.y = Math.atan2(sz, sx) + Math.PI / 4;
      tier.add(tip);

      // hanging charm
      const charm = new THREE.Mesh(new THREE.SphereGeometry(0.04, 6, 6), makeMat(PAL.gold, { roughness: 0.4, metalness: 0.3 }));
      charm.position.set(sx * (w + overhang) / 2 - sx * 0.1, -0.08, sz * (d + overhang) / 2 - sz * 0.1);
      tier.add(charm);
    });

    tier.position.y = y;
    return tier;
  }

  const roof1Y = baseH + 0.1 + colH + 0.07;
  g.add(buildRoofTier(roof1Y, baseW * 0.95 * roofScale, baseD * 0.95 * roofScale, 0.9 * roofScale, 1.2 * roofScale));

  if (tiers >= 2) {
    // small upper drum
    const drum = box(baseW * 0.45, 0.5, baseD * 0.45, plasterMat);
    drum.position.y = roof1Y + 0.75;
    g.add(drum);
    // upper roof
    g.add(buildRoofTier(roof1Y + 1.0, baseW * 0.55 * roofScale, baseD * 0.55 * roofScale, 0.65 * roofScale, 0.8 * roofScale));
    // finial
    const finialBase = cyl(0.08, 0.12, 0.18, 8, roofTrimMat);
    finialBase.position.y = roof1Y + 1.75;
    g.add(finialBase);
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 10), makeMat(PAL.gold, { roughness: 0.35, metalness: 0.35 }));
    finial.position.y = roof1Y + 1.95;
    g.add(finial);
    const spire = cyl(0.02, 0.02, 0.35, 6, roofTrimMat);
    spire.position.y = roof1Y + 2.18;
    g.add(spire);
  }

  // Hanging lanterns under eaves
  [-1, 1].forEach((side) => {
    const lantern = buildHangingLantern(0.18, PAL.lanternRed);
    lantern.position.set(side * (baseW * 0.35), baseH + 0.1 + colH - 0.25, baseD / 2 - 0.1);
    g.add(lantern);
  });

  return g;
}

function buildGazebo() {
  const g = new THREE.Group();
  const stoneMat = makeMat(PAL.stoneLight, { roughness: 0.9 });
  const woodMat = makeMat(PAL.woodDark, { roughness: 0.75 });
  const redMat = makeMat(PAL.woodRed, { roughness: 0.7 });
  const roofMat = makeMat(0x5a6a78, { roughness: 0.7 });

  // base
  const base = cyl(1.35, 1.5, 0.25, 8, stoneMat);
  base.position.y = 0.125;
  g.add(base);
  const baseTop = cyl(1.25, 1.35, 0.08, 8, makeMat(0xd6d0c6, { roughness: 0.85 }));
  baseTop.position.y = 0.29;
  g.add(baseTop);

  // columns
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const col = cyl(0.07, 0.08, 1.4, 8, redMat);
    col.position.set(Math.cos(a) * 1.0, 0.33 + 0.7, Math.sin(a) * 1.0);
    g.add(col);
  }

  // roof
  const roof = new THREE.Mesh(new THREE.ConeGeometry(1.8, 0.9, 6), roofMat);
  roof.position.y = 0.33 + 1.4 + 0.45;
  roof.castShadow = true;
  roof.receiveShadow = true;
  g.add(roof);
  const eave = cyl(1.75, 1.75, 0.06, 6, woodMat);
  eave.position.y = 0.33 + 1.4 + 0.03;
  g.add(eave);
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 8), makeMat(PAL.gold, { roughness: 0.4, metalness: 0.3 }));
  finial.position.y = 0.33 + 1.4 + 0.95;
  g.add(finial);

  // bench inside
  const bench = box(0.9, 0.08, 0.35, woodMat);
  bench.position.set(0, 0.55, 0);
  g.add(bench);

  return g;
}
function buildMoonBridge() {
  const g = new THREE.Group();
  const stoneMat = makeMat(0xd8d2c8, { roughness: 0.9 });
  const railMat = makeMat(PAL.stoneLight, { roughness: 0.85 });

  // arch deck made of stepped boxes
  const steps = 13;
  for (let i = 0; i < steps; i++) {
    const t = i / (steps - 1);
    const x = lerp(-2.2, 2.2, t);
    const y = Math.sin(t * Math.PI) * 1.05;
    const seg = box(0.42, 0.16, 1.1, stoneMat);
    seg.position.set(x, y, 0);
    seg.rotation.z = (t - 0.5) * -0.6;
    seg.castShadow = true;
    seg.receiveShadow = true;
    g.add(seg);
  }

  // rail posts
  for (let side = -1; side <= 1; side += 2) {
    for (let i = 0; i < 7; i++) {
      const t = i / 6;
      const x = lerp(-2.0, 2.0, t);
      const y = Math.sin(t * Math.PI) * 1.05 + 0.18;
      const post = cyl(0.05, 0.06, 0.45, 6, railMat);
      post.position.set(x, y + 0.22, side * 0.45);
      g.add(post);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.07, 6, 6), railMat);
      cap.position.set(x, y + 0.48, side * 0.45);
      g.add(cap);
    }
  }

  return g;
}

function buildStoneBridge() {
  const g = new THREE.Group();
  const stoneMat = makeMat(0xcfc8bc, { roughness: 0.92 });
  for (let i = 0; i < 7; i++) {
    const t = i / 6;
    const x = lerp(-1.4, 1.4, t);
    const y = Math.sin(t * Math.PI) * 0.25;
    const slab = box(0.5, 0.12, 1.0, stoneMat);
    slab.position.set(x, y, 0);
    slab.rotation.z = (t - 0.5) * -0.25;
    slab.castShadow = true;
    slab.receiveShadow = true;
    g.add(slab);
  }
  return g;
}

function buildStonePath() {
  const pathMat = makeMat(PAL.stoneLight, { roughness: 0.95 });
  const pathMat2 = makeMat(0xbab4a8, { roughness: 0.95 });
  const pts = [
    [-3.6, 0.1], [-3.2, 1.2], [-2.4, 2.2], [-1.2, 2.8], [0.2, 3.2],
    [1.8, 3.8], [3.4, 4.2], [4.8, 3.6], [5.6, 2.2], [6.0, 0.8],
    [5.8, -0.8], [5.6, -2.2], [5.2, -3.2]
  ];
  pts.forEach(([x, z], i) => {
    const stone = new THREE.Mesh(new THREE.CylinderGeometry(rand(0.28, 0.42), rand(0.32, 0.48), 0.07, 7), i % 2 === 0 ? pathMat : pathMat2);
    stone.position.set(x + rand(-0.08, 0.08), 0.53, z + rand(-0.08, 0.08));
    stone.rotation.y = rand(0, Math.PI);
    stone.scale.y = rand(0.8, 1.2);
    stone.receiveShadow = true;
    stone.castShadow = true;
    groundGroup.add(stone);
  });

  // path from pavilion down the mound
  const pts2 = [
    [-3.8, -0.6], [-3.6, 0.0], [-3.4, 0.6], [-2.8, 1.4], [-2.0, 2.0], [-1.0, 2.5]
  ];
  pts2.forEach(([x, z], i) => {
    const stone = new THREE.Mesh(new THREE.CylinderGeometry(rand(0.22, 0.35), rand(0.26, 0.4), 0.07, 7), pathMat);
    stone.position.set(x + rand(-0.06, 0.06), 0.54, z + rand(-0.06, 0.06));
    stone.rotation.y = rand(0, Math.PI);
    stone.receiveShadow = true;
    groundGroup.add(stone);
  });
}

function buildRockGarden() {
  const g = new THREE.Group();
  g.position.set(-9.5, 0.52, 3.5);

  // sand base
  const sand = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.8, 0.12, 32), makeMat(PAL.sand, { roughness: 1 }));
  sand.position.y = 0.02;
  sand.receiveShadow = true;
  g.add(sand);

  // rake lines (thin ridges)
  const rakeMat = makeMat(0xcfc2a3, { roughness: 1 });
  for (let i = 0; i < 9; i++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.6 + i * 0.2, 0.025, 6, 48, Math.PI * 1.6), rakeMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(0.6, 0.085, -0.2);
    ring.rotation.z = i * 0.04;
    g.add(ring);
  }

  // rocks
  const rockMat = makeMat(0x7f7f79, { roughness: 0.96 });
  const rockMat2 = makeMat(0x96968f, { roughness: 0.96 });
  const rocks = [
    { x: -0.4, z: 0.5, s: 0.55 }, { x: 0.2, z: 0.2, s: 0.32 },
    { x: 0.8, z: -0.4, s: 0.42 }, { x: -1.0, z: -0.6, s: 0.28 },
    { x: 1.3, z: 0.8, s: 0.22 }
  ];
  rocks.forEach((r, idx) => {
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(r.s, 0), idx % 2 ? rockMat2 : rockMat);
    rock.position.set(r.x, r.s * 0.45 + 0.05, r.z);
    rock.scale.set(1, rand(0.6, 1.1), rand(0.8, 1.2));
    rock.rotation.set(rand(0, 1), rand(0, Math.PI), rand(0, 1));
    rock.castShadow = true;
    rock.receiveShadow = true;
    g.add(rock);
  });

  // tiny rake
  const rakeHandle = cyl(0.03, 0.03, 1.2, 6, makeMat(PAL.woodLight, { roughness: 0.8 }));
  rakeHandle.rotation.z = Math.PI / 2;
  rakeHandle.rotation.y = 0.5;
  rakeHandle.position.set(-1.6, 0.12, 1.4);
  g.add(rakeHandle);

  groundGroup.add(g);
}

function buildFence() {
  const fenceMat = makeMat(PAL.woodLight, { roughness: 0.85 });
  // small fence near rock garden
  const g = new THREE.Group();
  g.position.set(-9.5, 0.52, 3.5);
  const posts = 10;
  for (let i = 0; i < posts; i++) {
    const a = (i / posts) * Math.PI * 1.3 + Math.PI * 0.85;
    const r = 2.9;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    const post = box(0.08, 0.55, 0.08, fenceMat);
    post.position.set(x, 0.28, z);
    post.rotation.y = -a;
    g.add(post);
    if (i < posts - 1) {
      const a2 = ((i + 1) / posts) * Math.PI * 1.3 + Math.PI * 0.85;
      const x2 = Math.cos(a2) * r;
      const z2 = Math.sin(a2) * r;
      const rail = box(0.7, 0.05, 0.05, fenceMat);
      rail.position.set((x + x2) / 2, 0.42, (z + z2) / 2);
      rail.rotation.y = -a - 0.2;
      rail.scale.x = Math.hypot(x2 - x, z2 - z) / 0.7;
      g.add(rail);
      const rail2 = rail.clone();
      rail2.position.y = 0.2;
      g.add(rail2);
    }
  }
  groundGroup.add(g);
}
// -------------------------------------------------------------
// Nature
// -------------------------------------------------------------
function buildNature() {
  // Bonsai / pine trees
  const treeConfigs = [
    { x: -7.5, z: -5.5, s: 1.1, type: 'pine' },
    { x: -1.5, z: -7.2, s: 0.9, type: 'pine' },
    { x: 9.0, z: -1.5, s: 1.0, type: 'pine' },
    { x: -10.5, z: -1.0, s: 0.75, type: 'pine' },
    { x: 4.5, z: -7.0, s: 0.85, type: 'blossom' },
    { x: -6.8, z: 6.8, s: 0.8, type: 'blossom' },
    { x: 10.2, z: 6.8, s: 0.7, type: 'pine' },
  ];
  treeConfigs.forEach(cfg => {
    const t = cfg.type === 'blossom' ? buildBlossomTree(cfg.s) : buildPineTree(cfg.s);
    t.position.set(cfg.x, 0.52, cfg.z);
    t.rotation.y = rand(0, Math.PI * 2);
    natureGroup.add(t);
  });

  // Bamboo grove
  buildBambooGrove({ x: 8.8, z: -6.5, count: 18, radius: 1.8 });
  buildBambooGrove({ x: -10.2, z: -6.0, count: 12, radius: 1.4 });
  buildBambooGrove({ x: 11.5, z: 2.5, count: 10, radius: 1.1 });

  // Bushes
  for (let i = 0; i < 28; i++) {
    const a = rand(0, Math.PI * 2);
    const r = rand(4.5, 13.5);
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    // avoid pond center and pavilion footprint
    if (isInPond(x, z, 0.8)) continue;
    if (Math.abs(x + 3.8) < 2.8 && Math.abs(z + 2.4) < 2.2) continue;
    if (Math.abs(x - 6.2) < 2.0 && Math.abs(z + 4.0) < 2.0) continue;
    const bush = buildBush(rand(0.25, 0.55));
    bush.position.set(x, 0.55, z);
    natureGroup.add(bush);
  }

  // Grass tufts (instanced)
  buildGrassTufts();

  // Small rocks scattered
  const rockMat = makeMat(PAL.stone, { roughness: 0.96 });
  for (let i = 0; i < 35; i++) {
    const a = rand(0, Math.PI * 2);
    const r = rand(2.5, 14.2);
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    if (isInPond(x, z, 0.3)) continue;
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(rand(0.08, 0.22), 0), rockMat);
    rock.position.set(x, 0.52 + rand(0, 0.04), z);
    rock.scale.set(1, rand(0.5, 0.9), rand(0.8, 1.2));
    rock.rotation.set(rand(0, 2), rand(0, Math.PI), rand(0, 2));
    rock.receiveShadow = true;
    rock.castShadow = true;
    natureGroup.add(rock);
  }
}

function isInPond(x, z, margin = 0) {
  // pond center (2.5, 2.2), rough ellipse
  const dx = (x - 2.5) / (5.4 + margin);
  const dz = (z - 2.2) / (4.4 + margin);
  if (dx * dx + dz * dz < 1) return true;
  // canal area
  if (x > 6.5 && x < 12.5 && z > 3.2 && z < 6.5) return true;
  return false;
}

function buildPineTree(scale = 1) {
  const g = new THREE.Group();
  const trunkMat = makeMat(0x6a4a35, { roughness: 0.9 });
  const leafMat = makeMat(PAL.leafDark, { roughness: 0.95 });
  const leafMat2 = makeMat(PAL.leaf, { roughness: 0.95 });

  // trunk
  const trunk = cyl(0.12 * scale, 0.2 * scale, 1.2 * scale, 7, trunkMat);
  trunk.position.y = 0.6 * scale;
  g.add(trunk);

  // branch
  const branch = cyl(0.05 * scale, 0.08 * scale, 0.8 * scale, 6, trunkMat);
  branch.position.set(0.25 * scale, 0.9 * scale, 0);
  branch.rotation.z = -Math.PI / 3;
  g.add(branch);

  // foliage blobs (cloud-pruned / bonsai feel)
  const blobs = [
    { x: 0, y: 1.4, z: 0, s: 0.85 },
    { x: -0.45, y: 1.15, z: 0.15, s: 0.55 },
    { x: 0.55, y: 1.05, z: -0.1, s: 0.5 },
    { x: 0.1, y: 1.75, z: -0.1, s: 0.55 },
    { x: -0.2, y: 0.95, z: -0.35, s: 0.4 },
  ];
  blobs.forEach((b, i) => {
    const mat = i % 2 === 0 ? leafMat : leafMat2;
    const blob = new THREE.Mesh(new THREE.SphereGeometry(b.s * scale, 8, 7), mat);
    blob.position.set(b.x * scale, b.y * scale, b.z * scale);
    blob.scale.y = 0.75;
    blob.castShadow = true;
    blob.receiveShadow = true;
    g.add(blob);
  });

  return g;
}

function buildBlossomTree(scale = 1) {
  const g = new THREE.Group();
  const trunkMat = makeMat(0x6b4a3a, { roughness: 0.9 });
  const pinkMat = makeMat(PAL.leafPink, { roughness: 0.9 });
  const pinkMat2 = makeMat(0xf2c9cf, { roughness: 0.9 });
  const whiteMat = makeMat(0xf7ecec, { roughness: 0.9 });

  const trunk = cyl(0.1 * scale, 0.18 * scale, 1.3 * scale, 7, trunkMat);
  trunk.position.y = 0.65 * scale;
  g.add(trunk);

  // branches
  [[-0.4, 1.1, 0, 0.8], [0.35, 1.0, 0.2, -0.7], [0.0, 1.3, -0.3, 0.5]].forEach(([x, y, z, rz]) => {
    const br = cyl(0.035 * scale, 0.06 * scale, 0.7 * scale, 6, trunkMat);
    br.position.set(x * scale, y * scale, z * scale);
    br.rotation.z = rz;
    g.add(br);
  });

  const blobs = [
    { x: 0, y: 1.7, z: 0, s: 0.75, m: pinkMat },
    { x: -0.55, y: 1.35, z: 0.1, s: 0.5, m: pinkMat2 },
    { x: 0.55, y: 1.25, z: 0.25, s: 0.48, m: pinkMat },
    { x: 0.1, y: 1.45, z: -0.45, s: 0.45, m: whiteMat },
    { x: -0.2, y: 1.9, z: -0.15, s: 0.42, m: pinkMat2 },
  ];
  blobs.forEach((b) => {
    const blob = new THREE.Mesh(new THREE.SphereGeometry(b.s * scale, 8, 7), b.m);
    blob.position.set(b.x * scale, b.y * scale, b.z * scale);
    blob.scale.y = 0.75;
    blob.castShadow = true;
    blob.receiveShadow = true;
    g.add(blob);
  });

  return g;
}

function buildBush(scale = 1) {
  const g = new THREE.Group();
  const mats = [makeMat(PAL.leaf, { roughness: 1 }), makeMat(PAL.leafDark, { roughness: 1 }), makeMat(0x86a86a, { roughness: 1 })];
  const count = randInt(2, 4);
  for (let i = 0; i < count; i++) {
    const b = new THREE.Mesh(new THREE.SphereGeometry(scale * rand(0.5, 0.85), 7, 6), pick(mats));
    b.position.set(rand(-0.2, 0.2) * scale, rand(0.15, 0.35) * scale, rand(-0.2, 0.2) * scale);
    b.scale.y = rand(0.7, 1);
    b.castShadow = true;
    b.receiveShadow = true;
    g.add(b);
  }
  return g;
}
const swayingPlants = [];

function buildBambooGrove({ x, z, count, radius }) {
  const g = new THREE.Group();
  g.position.set(x, 0.52, z);

  for (let i = 0; i < count; i++) {
    const a = rand(0, Math.PI * 2);
    const r = rand(0, radius);
    const bx = Math.cos(a) * r;
    const bz = Math.sin(a) * r;
    if (isInPond(x + bx, z + bz, 0.2)) continue;

    const stalkH = rand(1.8, 3.2);
    const stalk = cyl(0.045, 0.06, stalkH, 6, makeMat(PAL.bamboo, { roughness: 0.8 }));
    stalk.position.set(bx, stalkH / 2, bz);
    stalk.castShadow = true;
    g.add(stalk);

    // joints
    const joints = Math.floor(stalkH / 0.35);
    for (let j = 1; j < joints; j++) {
      const joint = cyl(0.055, 0.055, 0.03, 6, makeMat(PAL.bambooDark, { roughness: 0.8 }));
      joint.position.set(bx, j * 0.35, bz);
      g.add(joint);
    }

    // leaves at top
    const leafCount = randInt(3, 5);
    for (let l = 0; l < leafCount; l++) {
      const leaf = new THREE.Mesh(
        new THREE.ConeGeometry(0.06, 0.55, 4),
        makeMat(rand(0, 1) > 0.5 ? PAL.leaf : PAL.bamboo, { roughness: 0.9 })
      );
      leaf.position.set(bx + rand(-0.05, 0.05), stalkH - rand(0.1, 0.5), bz + rand(-0.05, 0.05));
      const la = (l / leafCount) * Math.PI * 2 + rand(-0.3, 0.3);
      leaf.rotation.z = Math.PI / 2.5;
      leaf.rotation.y = la;
      leaf.scale.y = rand(0.8, 1.2);
      g.add(leaf);
    }

    swayingPlants.push({ mesh: stalk, baseX: stalk.rotation.x, baseZ: stalk.rotation.z, phase: rand(0, Math.PI * 2), amp: rand(0.008, 0.02), speed: rand(0.6, 1.1) });
  }

  natureGroup.add(g);
}

function buildGrassTufts() {
  const tuftGeo = new THREE.ConeGeometry(0.06, 0.35, 4);
  tuftGeo.translate(0, 0.175, 0);
  const tuftMat = makeMat(0x7ea36a, { roughness: 1 });
  const count = 500;
  const inst = new THREE.InstancedMesh(tuftGeo, tuftMat, count);
  inst.receiveShadow = true;
  const dummy = new THREE.Object3D();
  let placed = 0;
  for (let i = 0; i < count * 2 && placed < count; i++) {
    const a = rand(0, Math.PI * 2);
    const r = Math.sqrt(rand(0, 1)) * 14.5;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    if (isInPond(x, z, 0.15)) continue;
    if (Math.abs(x + 3.8) < 2.2 && Math.abs(z + 2.4) < 1.8) continue;
    if (Math.abs(x - (-9.5)) < 3.2 && Math.abs(z - 3.5) < 3.2) continue; // rock garden
    dummy.position.set(x, 0.5, z);
    dummy.rotation.set(rand(-0.2, 0.2), rand(0, Math.PI * 2), rand(-0.2, 0.2));
    const s = rand(0.5, 1.4);
    dummy.scale.set(s * rand(0.7, 1.2), s, s * rand(0.7, 1.2));
    dummy.updateMatrix();
    inst.setMatrixAt(placed, dummy.matrix);
    placed++;
  }
  inst.count = placed;
  inst.instanceMatrix.needsUpdate = true;
  natureGroup.add(inst);
}
// -------------------------------------------------------------
// Lanterns
// -------------------------------------------------------------
const lanternLights = [];
const lanternMeshes = [];

function buildLanterns() {
  const positions = [
    { x: -1.2, z: 4.8, s: 1.0 },
    { x: 5.5, z: -1.2, s: 0.9 },
    { x: -6.8, z: -0.5, s: 0.95 },
    { x: 8.5, z: 2.2, s: 0.85 },
    { x: -2.2, z: -6.2, s: 0.9 },
  ];
  positions.forEach((p, i) => {
    const l = buildStoneLantern(p.s);
    l.position.set(p.x, 0.52, p.z);
    l.rotation.y = rand(0, Math.PI * 2);
    archGroup.add(l);
  });

  // A few warm point lights (limited for perf)
  const lightPositions = [
    { x: -3.8, z: -2.0, y: 2.6, intensity: 1.2, color: 0xffc97a },
    { x: 6.2, z: -4.0, y: 2.0, intensity: 0.8, color: 0xffc97a },
    { x: -1.2, z: 4.8, y: 1.2, intensity: 0.7, color: 0xffd89a },
    { x: 5.5, z: -1.2, y: 1.1, intensity: 0.6, color: 0xffd89a },
  ];
  lightPositions.forEach((lp) => {
    const light = new THREE.PointLight(lp.color, lp.intensity, 8, 2);
    light.position.set(lp.x, lp.y, lp.z);
    scene.add(light);
    lanternLights.push({ light, base: lp.intensity, phase: rand(0, Math.PI * 2) });
  });
}

function buildStoneLantern(scale = 1) {
  const g = new THREE.Group();
  const stoneMat = makeMat(0xb8b2a8, { roughness: 0.92 });
  const darkMat = makeMat(0x8f8a82, { roughness: 0.92 });

  const base = cyl(0.28 * scale, 0.34 * scale, 0.18 * scale, 8, stoneMat);
  base.position.y = 0.09 * scale;
  g.add(base);

  const pillar = cyl(0.1 * scale, 0.12 * scale, 0.55 * scale, 6, stoneMat);
  pillar.position.y = 0.18 * scale + 0.275 * scale;
  g.add(pillar);

  const platform = cyl(0.26 * scale, 0.2 * scale, 0.1 * scale, 8, stoneMat);
  platform.position.y = 0.78 * scale;
  g.add(platform);

  // light chamber
  const chamberMat = makeMat(0xfff0c8, { roughness: 0.4, emissive: 0xffc86a, emissiveIntensity: 0.8, transparent: true, opacity: 0.92 });
  const chamber = box(0.28 * scale, 0.28 * scale, 0.28 * scale, chamberMat);
  chamber.position.y = 0.97 * scale;
  g.add(chamber);
  lanternMeshes.push(chamber);

  // roof
  const roof = new THREE.Mesh(new THREE.ConeGeometry(0.38 * scale, 0.28 * scale, 4), darkMat);
  roof.position.y = 1.25 * scale;
  roof.rotation.y = Math.PI / 4;
  roof.castShadow = true;
  g.add(roof);

  const top = new THREE.Mesh(new THREE.SphereGeometry(0.08 * scale, 6, 6), darkMat);
  top.position.y = 1.45 * scale;
  g.add(top);

  return g;
}

function buildHangingLantern(scale = 1, color = 0xf2d7a6) {
  const g = new THREE.Group();
  const cord = cyl(0.01, 0.01, 0.25, 6, makeMat(0x554433, { roughness: 0.9 }));
  cord.position.y = -0.125;
  g.add(cord);
  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12 * scale, 0.14 * scale, 0.26 * scale, 8),
    makeMat(color, { roughness: 0.6, emissive: 0xffb85a, emissiveIntensity: 0.9 })
  );
  body.position.y = -0.32;
  body.castShadow = true;
  g.add(body);
  lanternMeshes.push(body);
  const cap = cyl(0.13 * scale, 0.1 * scale, 0.04, 8, makeMat(PAL.woodDark, { roughness: 0.8 }));
  cap.position.y = -0.18;
  g.add(cap);
  const bottom = cyl(0.1 * scale, 0.13 * scale, 0.04, 8, makeMat(PAL.woodDark, { roughness: 0.8 }));
  bottom.position.y = -0.46;
  g.add(bottom);
  return g;
}
// -------------------------------------------------------------
// Boats
// -------------------------------------------------------------
const boats = [];

function buildBoats() {
  const boat1 = buildBoat({ hull: 0x8a5a3a, canopy: 0xd9c8a8, accent: 0x7a3b2e });
  boat1.scale.setScalar(0.9);
  world.add(boat1);
  boats.push({
    mesh: boat1,
    t: 0,
    speed: 0.018,
    path: (t) => boatPathA(t),
    bobPhase: rand(0, Math.PI * 2),
  });

  const boat2 = buildBoat({ hull: 0x6f4f3a, canopy: 0xc8d8d8, accent: 0x556a78 });
  boat2.scale.setScalar(0.75);
  world.add(boat2);
  boats.push({
    mesh: boat2,
    t: 0.52,
    speed: 0.014,
    path: (t) => boatPathB(t),
    bobPhase: rand(0, Math.PI * 2),
  });
}

function boatPathA(t) {
  // Loop around the pond
  const a = t * Math.PI * 2;
  const rx = 3.1;
  const rz = 2.3;
  const x = 2.5 + Math.cos(a) * rx;
  const z = 2.3 + Math.sin(a) * rz * 0.95;
  // direction
  const a2 = a + 0.05;
  const x2 = 2.5 + Math.cos(a2) * rx;
  const z2 = 2.3 + Math.sin(a2) * rz * 0.95;
  return { x, z, angle: Math.atan2(x2 - x, z2 - z) };
}

function boatPathB(t) {
  // Smaller loop / figure-ish in other part
  const a = t * Math.PI * 2;
  const rx = 2.0;
  const rz = 1.4;
  const x = 2.2 + Math.cos(-a + 1.2) * rx;
  const z = 1.8 + Math.sin(-a + 1.2) * rz;
  const a2 = a + 0.05;
  const x2 = 2.2 + Math.cos(-(a2) + 1.2) * rx;
  const z2 = 1.8 + Math.sin(-(a2) + 1.2) * rz;
  return { x, z, angle: Math.atan2(x2 - x, z2 - z) };
}

function buildBoat({ hull, canopy, accent }) {
  const g = new THREE.Group();
  const hullMat = makeMat(hull, { roughness: 0.75 });

  // hull
  const hullGeo = new THREE.BoxGeometry(1.2, 0.22, 0.6);
  // taper ends by manipulating vertices
  const pos = hullGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const taper = Math.abs(x) > 0.4 ? 1 - (Math.abs(x) - 0.4) * 0.9 : 1;
    pos.setZ(i, z * taper);
    if (Math.abs(x) > 0.5) pos.setY(i, y + 0.08);
  }
  hullGeo.computeVertexNormals();
  const hullMesh = new THREE.Mesh(hullGeo, hullMat);
  hullMesh.position.y = 0.12;
  hullMesh.castShadow = true;
  hullMesh.receiveShadow = true;
  g.add(hullMesh);

  // inner
  const inner = box(0.75, 0.08, 0.36, makeMat(0x6b4a35, { roughness: 0.9 }));
  inner.position.y = 0.2;
  g.add(inner);

  // canopy posts
  const postMat = makeMat(PAL.woodDark, { roughness: 0.8 });
  [[-0.2, -0.18], [-0.2, 0.18], [0.2, -0.18], [0.2, 0.18]].forEach(([x, z]) => {
    const p = cyl(0.02, 0.02, 0.45, 6, postMat);
    p.position.set(x, 0.42, z);
    g.add(p);
  });
  // canopy roof
  const canopyMesh = box(0.65, 0.06, 0.55, makeMat(canopy, { roughness: 0.75 }));
  canopyMesh.position.y = 0.66;
  canopyMesh.castShadow = true;
  g.add(canopyMesh);
  const canopyTop = box(0.55, 0.08, 0.45, makeMat(accent, { roughness: 0.7 }));
  canopyTop.position.y = 0.72;
  g.add(canopyTop);

  // lantern on boat
  const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), makeMat(0xffe2a0, { roughness: 0.4, emissive: 0xffc86a, emissiveIntensity: 1.2 }));
  lantern.position.set(0.42, 0.38, 0);
  g.add(lantern);

  // small rower figure (sitting)
  const rower = buildMiniPerson({ seated: true, robe: 0x6a7a8a, skin: 0xf0d6c0, hat: true });
  rower.position.set(-0.35, 0.22, 0);
  rower.rotation.y = Math.PI / 2;
  rower.scale.setScalar(0.22);
  g.add(rower);

  return g;
}

// -------------------------------------------------------------
// Koi fish
// -------------------------------------------------------------
const koiFish = [];

function buildKoi() {
  const koiMatA = makeMat(PAL.koiOrange, { roughness: 0.6 });
  const koiMatB = makeMat(PAL.koiWhite, { roughness: 0.6 });
  const koiMatC = makeMat(PAL.koiRed, { roughness: 0.6 });
  const mats = [koiMatA, koiMatB, koiMatC];

  for (let i = 0; i < 9; i++) {
    const fish = buildFish(pick(mats));
    const p = randomPointInPond();
    fish.position.set(p.x, 0.44, p.z);
    fish.scale.setScalar(rand(0.7, 1.1));
    waterGroup.add(fish);
    koiFish.push({
      mesh: fish,
      phase: rand(0, Math.PI * 2),
      speed: rand(0.15, 0.32),
      radiusX: rand(0.6, 2.2),
      radiusZ: rand(0.5, 1.8),
      cx: p.x,
      cz: p.z,
      dir: Math.random() > 0.5 ? 1 : -1,
      y: 0.42 + rand(-0.03, 0.03),
    });
  }
}

function buildFish(mat) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), mat);
  body.scale.set(1.8, 0.7, 0.8);
  g.add(body);
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.18, 6), mat);
  tail.rotation.z = Math.PI / 2;
  tail.position.x = -0.26;
  tail.scale.y = 0.5;
  g.add(tail);
  return g;
}
// -------------------------------------------------------------
// Tiny inhabitants
// -------------------------------------------------------------
const villagers = [];

function buildVillagers() {
  // Walker 1: along stone path loop
  addWalker({
    color: 0x7a5a6a,
    path: [
      [-3.2, 1.2], [-1.2, 2.8], [1.8, 3.8], [4.8, 3.6], [5.6, 2.2], [4.8, 3.6], [1.8, 3.8], [-1.2, 2.8]
    ],
    speed: 0.35,
    offset: 0,
    scale: 0.22,
  });

  // Walker 2
  addWalker({
    color: 0x5a7a8a,
    path: [
      [-6.0, -4.0], [-7.5, -2.5], [-8.0, 0.5], [-6.5, 1.5], [-8.0, 0.5], [-7.5, -2.5]
    ],
    speed: 0.28,
    offset: 0.4,
    scale: 0.22,
  });

  // Walker 3 (near bamboo)
  addWalker({
    color: 0x8a6a4a,
    path: [
      [8.0, -5.5], [9.5, -4.0], [10.0, -2.0], [9.0, -1.0], [10.0, -2.0], [9.5, -4.0]
    ],
    speed: 0.25,
    offset: 0.7,
    scale: 0.21,
  });

  // Sweeper near pavilion
  const sweeper = buildMiniPerson({ seated: false, robe: 0x8b6a5a, skin: 0xf0d6c0, hat: false });
  sweeper.scale.setScalar(0.23);
  sweeper.position.set(-2.2, 0.52, -0.6);
  sweeper.rotation.y = 0.5;
  world.add(sweeper);
  villagers.push({ type: 'sweeper', mesh: sweeper, phase: rand(0, Math.PI * 2) });

  // Sitting person on gazebo bench
  const sitter1 = buildMiniPerson({ seated: true, robe: 0x6a8a7a, skin: 0xf0d6c0, hat: false });
  sitter1.scale.setScalar(0.22);
  sitter1.position.set(6.2, 0.82, -4.0);
  sitter1.rotation.y = -Math.PI * 0.18;
  world.add(sitter1);
  villagers.push({ type: 'sitter', mesh: sitter1, phase: rand(0, Math.PI * 2) });

  // Two people chatting near rock garden
  const chat1 = buildMiniPerson({ seated: false, robe: 0x9a6a5a, skin: 0xf0d6c0, hat: true });
  chat1.scale.setScalar(0.22);
  chat1.position.set(-8.2, 0.56, 5.2);
  chat1.rotation.y = 0.6;
  world.add(chat1);
  villagers.push({ type: 'chatter', mesh: chat1, phase: 0, partner: null });

  const chat2 = buildMiniPerson({ seated: false, robe: 0x5a6a8a, skin: 0xf0d6c0, hat: false });
  chat2.scale.setScalar(0.22);
  chat2.position.set(-7.6, 0.56, 5.6);
  chat2.rotation.y = -2.5;
  world.add(chat2);
  villagers.push({ type: 'chatter', mesh: chat2, phase: 1.2, partner: null });

  // Fisher/feeder on stone bridge
  const feeder = buildMiniPerson({ seated: false, robe: 0x7a7a5a, skin: 0xf0d6c0, hat: true });
  feeder.scale.setScalar(0.22);
  feeder.position.set(6.2, 0.86, 0.8);
  feeder.rotation.y = -0.8;
  world.add(feeder);
  villagers.push({ type: 'feeder', mesh: feeder, phase: rand(0, Math.PI * 2) });
}

function addWalker({ color, path, speed, offset, scale }) {
  const mesh = buildMiniPerson({ seated: false, robe: color, skin: 0xf0d6c0, hat: Math.random() > 0.5 });
  mesh.scale.setScalar(scale);
  world.add(mesh);
  villagers.push({
    type: 'walker',
    mesh,
    path,
    speed,
    offset,
    phase: rand(0, Math.PI * 2),
  });
}

function buildMiniPerson({ seated, robe, skin, hat }) {
  const g = new THREE.Group();
  const robeMat = makeMat(robe, { roughness: 0.85 });
  const skinMat = makeMat(skin, { roughness: 0.7 });
  const darkMat = makeMat(0x3f3a36, { roughness: 0.9 });

  // legs / base
  if (seated) {
    const hips = box(0.35, 0.25, 0.35, robeMat);
    hips.position.y = 0.35;
    g.add(hips);
    const legL = box(0.1, 0.12, 0.35, robeMat);
    legL.position.set(-0.09, 0.18, 0.12);
    g.add(legL);
    const legR = box(0.1, 0.12, 0.35, robeMat);
    legR.position.set(0.09, 0.18, 0.12);
    g.add(legR);
  } else {
    const legL = box(0.1, 0.35, 0.12, robeMat);
    legL.position.set(-0.08, 0.18, 0);
    legL.name = 'legL';
    g.add(legL);
    const legR = box(0.1, 0.35, 0.12, robeMat);
    legR.position.set(0.08, 0.18, 0);
    legR.name = 'legR';
    g.add(legR);
  }

  // body
  const body = box(0.38, 0.45, 0.24, robeMat);
  body.position.y = seated ? 0.65 : 0.55;
  body.name = 'body';
  g.add(body);

  // arms
  const armGeo = new THREE.BoxGeometry(0.1, 0.32, 0.1);
  const armL = new THREE.Mesh(armGeo, robeMat);
  armL.position.set(-0.26, seated ? 0.62 : 0.52, 0);
  armL.name = 'armL';
  armL.castShadow = true;
  g.add(armL);
  const armR = new THREE.Mesh(armGeo, robeMat);
  armR.position.set(0.26, seated ? 0.62 : 0.52, 0);
  armR.name = 'armR';
  armR.castShadow = true;
  g.add(armR);

  // head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 10), skinMat);
  head.position.y = seated ? 0.98 : 0.92;
  head.castShadow = true;
  head.name = 'head';
  g.add(head);

  // hair/bun
  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.165, 10, 10, 0, Math.PI * 2, 0, Math.PI / 2), darkMat);
  hair.position.y = seated ? 0.99 : 0.93;
  hair.rotation.x = Math.PI;
  g.add(hair);
  const bun = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), darkMat);
  bun.position.set(0, seated ? 1.1 : 1.04, -0.1);
  g.add(bun);

  if (hat) {
    const hatBrim = cyl(0.28, 0.28, 0.03, 10, makeMat(0xd8c8a0, { roughness: 0.9 }));
    hatBrim.position.y = seated ? 1.08 : 1.02;
    g.add(hatBrim);
    const hatTop = cyl(0.12, 0.16, 0.1, 10, makeMat(0xd8c8a0, { roughness: 0.9 }));
    hatTop.position.y = seated ? 1.14 : 1.08;
    g.add(hatTop);
  }

  // tiny feet shadow suggestion (not actual)
  return g;
}
// -------------------------------------------------------------
// Petals / ambient particles
// -------------------------------------------------------------
let petalSystem;
let fireflySystem;
let petalData = [];
let fireflyData = [];

function buildPetals() {
  const count = 120;
  const geo = new THREE.PlaneGeometry(0.12, 0.12);
  const mat = new THREE.MeshBasicMaterial({ color: 0xf3c9d2, side: THREE.DoubleSide, transparent: true, opacity: 0.85 });
  petalSystem = new THREE.InstancedMesh(geo, mat, count);
  petalSystem.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < count; i++) {
    petalData.push({
      x: rand(-10, 10),
      y: rand(1.5, 8),
      z: rand(-8, 8),
      vx: rand(-0.15, 0.15),
      vy: rand(-0.25, -0.12),
      vz: rand(-0.1, 0.1),
      rot: rand(0, Math.PI * 2),
      rotS: rand(-1.5, 1.5),
      s: rand(0.5, 1.1),
    });
    dummy.position.set(petalData[i].x, petalData[i].y, petalData[i].z);
    dummy.scale.setScalar(petalData[i].s);
    dummy.updateMatrix();
    petalSystem.setMatrixAt(i, dummy.matrix);
  }
  petalSystem.instanceMatrix.needsUpdate = true;
  fxGroup.add(petalSystem);
}

function buildFireflies() {
  const count = 45;
  const geo = new THREE.SphereGeometry(0.05, 6, 6);
  const mat = new THREE.MeshBasicMaterial({ color: 0xfff2a8, transparent: true, opacity: 0.0 });
  fireflySystem = new THREE.InstancedMesh(geo, mat, count);
  fireflySystem.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < count; i++) {
    fireflyData.push({
      x: rand(-10, 10),
      y: rand(1.0, 4.5),
      z: rand(-8, 8),
      phase: rand(0, Math.PI * 2),
      speed: rand(0.3, 0.8),
      r: rand(0.2, 0.8),
    });
    dummy.position.set(fireflyData[i].x, fireflyData[i].y, fireflyData[i].z);
    dummy.updateMatrix();
    fireflySystem.setMatrixAt(i, dummy.matrix);
  }
  fireflySystem.instanceMatrix.needsUpdate = true;
  fxGroup.add(fireflySystem);
}

// -------------------------------------------------------------
// Distant mountains / backdrop silhouettes
// -------------------------------------------------------------
function buildBackdrop() {
  // Soft distant hills as low-poly cones/spheres around edge
  const hillMat1 = makeMat(0x9fb0a8, { roughness: 1, flat: true });
  const hillMat2 = makeMat(0x8ea39a, { roughness: 1, flat: true });
  const hillMat3 = makeMat(0xb7c4b8, { roughness: 1, flat: true });
  const mats = [hillMat1, hillMat2, hillMat3];
  const hills = [
    { x: -28, z: -35, s: 10, h: 6 }, { x: -10, z: -40, s: 12, h: 7 },
    { x: 10, z: -42, s: 11, h: 6.5 }, { x: 30, z: -36, s: 10, h: 5.5 },
    { x: -38, z: -20, s: 8, h: 4.5 }, { x: 38, z: -18, s: 9, h: 5 },
    { x: -20, z: -48, s: 14, h: 8 }, { x: 20, z: -50, s: 13, h: 7.5 },
  ];
  hills.forEach((h, i) => {
    const hill = new THREE.Mesh(new THREE.ConeGeometry(h.s, h.h, 5), mats[i % mats.length]);
    hill.position.set(h.x, h.h / 2 - 1.5, h.z);
    hill.rotation.y = rand(0, Math.PI);
    scene.add(hill);
  });

  // Ground plane far away
  const farGround = new THREE.Mesh(
    new THREE.CircleGeometry(80, 48),
    makeMat(0xb8c7b5, { roughness: 1 })
  );
  farGround.rotation.x = -Math.PI / 2;
  farGround.position.y = -1.6;
  farGround.receiveShadow = true;
  scene.add(farGround);

  // subtle mist rings
  const mistMat = new THREE.MeshBasicMaterial({ color: 0xe8efe8, transparent: true, opacity: 0.18 });
  for (let i = 0; i < 3; i++) {
    const mist = new THREE.Mesh(new THREE.TorusGeometry(18 + i * 6, 1.2, 8, 48), mistMat);
    mist.rotation.x = Math.PI / 2;
    mist.position.y = 0.2 + i * 0.4;
    mist.position.z = -10 - i * 4;
    scene.add(mist);
  }
}
// -------------------------------------------------------------
// Lighting & Time of day
// -------------------------------------------------------------
const ambient = new THREE.AmbientLight(0xffffff, 0.55);
scene.add(ambient);

const hemi = new THREE.HemisphereLight(0xcfe2ff, 0x7a6a50, 0.55);
hemi.position.set(0, 20, 0);
scene.add(hemi);

const sun = new THREE.DirectionalLight(0xffe6b8, 1.6);
sun.position.set(12, 18, 10);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
const d = 22;
sun.shadow.camera.left = -d;
sun.shadow.camera.right = d;
sun.shadow.camera.top = d;
sun.shadow.camera.bottom = -d;
sun.shadow.camera.near = 1;
sun.shadow.camera.far = 60;
sun.shadow.bias = -0.0005;
sun.shadow.normalBias = 0.02;
scene.add(sun);
scene.add(sun.target);

const fill = new THREE.DirectionalLight(0xbfd6ff, 0.35);
fill.position.set(-15, 10, -8);
scene.add(fill);

const rim = new THREE.DirectionalLight(0xffcfa0, 0.25);
rim.position.set(-10, 8, 12);
scene.add(rim);

const moonLight = new THREE.DirectionalLight(0x8fb6ff, 0.0);
moonLight.position.set(-12, 16, -10);
scene.add(moonLight);

// A visible sun/moon sprite-like orb
const sunOrb = new THREE.Mesh(
  new THREE.SphereGeometry(1.2, 16, 16),
  new THREE.MeshBasicMaterial({ color: 0xfff0c0 })
);
sunOrb.position.set(24, 24, -30);
scene.add(sunOrb);

const moonOrb = new THREE.Mesh(
  new THREE.SphereGeometry(0.9, 16, 16),
  new THREE.MeshBasicMaterial({ color: 0xd8e8ff })
);
moonOrb.position.set(-24, 22, -28);
moonOrb.visible = false;
scene.add(moonOrb);

const TIME_MODES = ['golden', 'day', 'night'];
let timeModeIndex = 0;

function applyTimeMode(mode, immediate = false) {
  const settings = {
    golden: {
      bg: 0xf2d7b0,
      fog: 0xf2d7b0,
      fogDensity: 0.011,
      ambient: 0xffe8cc,
      ambientI: 0.52,
      hemiSky: 0xffe0b8,
      hemiGround: 0x7a5a40,
      hemiI: 0.55,
      sunColor: 0xffc97a,
      sunI: 1.75,
      sunPos: [14, 14, 10],
      fillColor: 0x9fb8d8,
      fillI: 0.25,
      rimColor: 0xffb070,
      rimI: 0.35,
      exposure: 1.08,
      waterA: 0x8fcfda,
      waterB: 0x5b98a8,
      glow: 0xffd9a0,
      glowStrength: 0.35,
      lanternEmissive: 0.9,
      lanternLight: 1.0,
      fireflyOpacity: 0.0,
      sunOrbColor: 0xfff0b8,
      sunOrbPos: [30, 18, -35],
      moonVisible: false,
      legend: 'Golden hour settles over the miniature world.',
      icon: '☀',
      label: 'Golden Hour',
    },
    day: {
      bg: 0xcfe6f4,
      fog: 0xcfe6f4,
      fogDensity: 0.0095,
      ambient: 0xffffff,
      ambientI: 0.62,
      hemiSky: 0xd8ecff,
      hemiGround: 0x8a7a60,
      hemiI: 0.65,
      sunColor: 0xfff2d8,
      sunI: 1.85,
      sunPos: [18, 24, 12],
      fillColor: 0xbfd6ff,
      fillI: 0.4,
      rimColor: 0xffe8c8,
      rimI: 0.2,
      exposure: 1.12,
      waterA: 0x7fc8d8,
      waterB: 0x4f97aa,
      glow: 0xfff2cc,
      glowStrength: 0.18,
      lanternEmissive: 0.25,
      lanternLight: 0.15,
      fireflyOpacity: 0.0,
      sunOrbColor: 0xfff6cc,
      sunOrbPos: [26, 30, -30],
      moonVisible: false,
      legend: 'A clear day. Tiny lives go about their quiet business.',
      icon: '☀',
      label: 'Daylight',
    },
    night: {
      bg: 0x142033,
      fog: 0x142033,
      fogDensity: 0.016,
      ambient: 0x8899cc,
      ambientI: 0.22,
      hemiSky: 0x445a88,
      hemiGround: 0x1a1a22,
      hemiI: 0.25,
      sunColor: 0x8fb6ff,
      sunI: 0.18,
      sunPos: [-10, 18, -10],
      fillColor: 0x4466aa,
      fillI: 0.12,
      rimColor: 0x88aaff,
      rimI: 0.15,
      exposure: 0.92,
      waterA: 0x3a6f8a,
      waterB: 0x1f4458,
      glow: 0x88b8ff,
      glowStrength: 0.18,
      lanternEmissive: 1.8,
      lanternLight: 1.8,
      fireflyOpacity: 0.9,
      sunOrbColor: 0xd8e8ff,
      sunOrbPos: [-30, 24, -35],
      moonVisible: true,
      legend: 'Night falls. Lanterns glow and fireflies wander.',
      icon: '☾',
      label: 'Night',
    },
  };

  const s = settings[mode];
  const bg = new THREE.Color(s.bg);
  scene.background = bg;
  fog.color.copy(bg);
  fog.density = s.fogDensity;

  ambient.color.set(s.ambient);
  ambient.intensity = s.ambientI;
  hemi.color.set(s.hemiSky);
  hemi.groundColor.set(s.hemiGround);
  hemi.intensity = s.hemiI;
  sun.color.set(s.sunColor);
  sun.intensity = s.sunI;
  sun.position.set(...s.sunPos);
  fill.color.set(s.fillColor);
  fill.intensity = s.fillI;
  rim.color.set(s.rimColor);
  rim.intensity = s.rimI;
  renderer.toneMappingExposure = s.exposure;

  if (waterUniforms) {
    waterUniforms.uColorA.value.set(s.waterA);
    waterUniforms.uColorB.value.set(s.waterB);
    waterUniforms.uGlow.value.set(s.glow);
    waterUniforms.uGlowStrength.value = s.glowStrength;
  }

  lanternMeshes.forEach(m => {
    if (m.material && m.material.emissive) {
      m.material.emissiveIntensity = s.lanternEmissive;
      m.material.needsUpdate = true;
    }
  });
  lanternLights.forEach(l => { l.light.intensity = l.base * s.lanternLight; l.baseCurrent = l.base * s.lanternLight; });

  if (fireflySystem) {
    fireflySystem.material.opacity = s.fireflyOpacity;
  }

  sunOrb.material.color.set(s.sunOrbColor);
  sunOrb.position.set(...s.sunOrbPos);
  moonOrb.visible = s.moonVisible;

  document.getElementById('time-icon').textContent = s.icon;
  document.getElementById('time-label').textContent = s.label;
  document.getElementById('legend-text').textContent = s.legend;
  window.__legendBase = s.legend;
}
// -------------------------------------------------------------
// Clouds & birds
// -------------------------------------------------------------
const clouds = [];
const birds = [];

function buildClouds() {
  const cloudMat = makeMat(0xffffff, { roughness: 1, flat: true });
  cloudMat.transparent = true;
  cloudMat.opacity = 0.75;
  for (let i = 0; i < 7; i++) {
    const g = new THREE.Group();
    const blobs = randInt(3, 5);
    for (let j = 0; j < blobs; j++) {
      const b = new THREE.Mesh(new THREE.SphereGeometry(rand(0.8, 1.6), 7, 6), cloudMat);
      b.position.set(j * 1.1 - blobs * 0.5, rand(-0.1, 0.3), rand(-0.5, 0.5));
      b.scale.y = rand(0.5, 0.7);
      g.add(b);
    }
    g.position.set(rand(-35, 35), rand(12, 18), rand(-35, -15));
    g.scale.setScalar(rand(0.8, 1.6));
    scene.add(g);
    clouds.push({ mesh: g, speed: rand(0.15, 0.35), baseX: g.position.x });
  }
}

function buildBirds() {
  for (let i = 0; i < 5; i++) {
    const bird = buildBird();
    bird.position.set(rand(-15, 15), rand(6, 10), rand(-10, 10));
    scene.add(bird);
    birds.push({
      mesh: bird,
      phase: rand(0, Math.PI * 2),
      speed: rand(0.25, 0.45),
      radius: rand(6, 12),
      cx: rand(-4, 4),
      cz: rand(-2, 4),
      y: rand(6, 9.5),
      dir: Math.random() > 0.5 ? 1 : -1,
      flapSpeed: rand(5, 8),
    });
  }
}

function buildBird() {
  const g = new THREE.Group();
  const mat = makeMat(0x3a3a3a, { roughness: 0.8 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.12, 6, 6), mat);
  body.scale.set(1.6, 0.8, 0.8);
  g.add(body);
  const wingGeo = new THREE.BoxGeometry(0.5, 0.02, 0.18);
  const wingL = new THREE.Mesh(wingGeo, mat);
  wingL.position.set(0, 0, 0.18);
  wingL.name = 'wingL';
  g.add(wingL);
  const wingR = new THREE.Mesh(wingGeo, mat);
  wingR.position.set(0, 0, -0.18);
  wingR.name = 'wingR';
  g.add(wingR);
  return g;
}
// -------------------------------------------------------------
// Animation
// -------------------------------------------------------------
const clock = new THREE.Clock();
let autoTour = false;
let tourAngle = 0;

function updateWalkers(t, dt) {
  villagers.forEach(v => {
    if (v.type === 'walker') {
      const path = v.path;
      const total = path.length;
      // compute segment lengths
      let lengths = [];
      let totalLen = 0;
      for (let i = 0; i < total; i++) {
        const a = path[i];
        const b = path[(i + 1) % total];
        const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
        lengths.push(len);
        totalLen += len;
      }
      let dist = ((t * v.speed + v.offset * totalLen) % totalLen + totalLen) % totalLen;
      let seg = 0;
      while (seg < total && dist > lengths[seg]) { dist -= lengths[seg]; seg++; }
      const a = path[seg % total];
      const b = path[(seg + 1) % total];
      const segLen = lengths[seg % total] || 1;
      const tt = dist / segLen;
      const x = lerp(a[0], b[0], tt);
      const z = lerp(a[1], b[1], tt);
      const y = 0.56;
      v.mesh.position.set(x, y, z);
      const angle = Math.atan2(b[0] - a[0], b[1] - a[1]);
      v.mesh.rotation.y = angle;

      // walk cycle
      const legL = v.mesh.getObjectByName('legL');
      const legR = v.mesh.getObjectByName('legR');
      const armL = v.mesh.getObjectByName('armL');
      const armR = v.mesh.getObjectByName('armR');
      const swing = Math.sin(t * v.speed * 12 + v.phase) * 0.45;
      if (legL) legL.rotation.x = swing;
      if (legR) legR.rotation.x = -swing;
      if (armL) armL.rotation.x = -swing * 0.7;
      if (armR) armR.rotation.x = swing * 0.7;
      // bob
      v.mesh.position.y = y + Math.abs(Math.sin(t * v.speed * 12 + v.phase)) * 0.015;
    }

    if (v.type === 'sweeper') {
      const armR = v.mesh.getObjectByName('armR');
      const armL = v.mesh.getObjectByName('armL');
      const body = v.mesh.getObjectByName('body');
      const sway = Math.sin(t * 2.2 + v.phase);
      if (armR) { armR.rotation.x = -0.7 + sway * 0.35; armR.rotation.z = -0.2; }
      if (armL) { armL.rotation.x = -0.5 + sway * 0.25; armL.rotation.z = 0.15; }
      if (body) body.rotation.y = sway * 0.08;
      v.mesh.rotation.y = 0.5 + sway * 0.12;
    }

    if (v.type === 'sitter') {
      const head = v.mesh.getObjectByName('head');
      const armL = v.mesh.getObjectByName('armL');
      const armR = v.mesh.getObjectByName('armR');
      if (head) head.rotation.y = Math.sin(t * 0.6 + v.phase) * 0.25;
      if (armL) armL.rotation.x = -0.2;
      if (armR) armR.rotation.x = -0.2;
    }

    if (v.type === 'chatter') {
      const armR = v.mesh.getObjectByName('armR');
      const head = v.mesh.getObjectByName('head');
      const body = v.mesh.getObjectByName('body');
      const nod = Math.sin(t * 1.8 + v.phase);
      if (head) { head.rotation.y = nod * 0.15; head.rotation.x = Math.sin(t * 1.2 + v.phase) * 0.06; }
      if (armR) armR.rotation.x = -0.5 + Math.max(0, nod) * 0.5;
      if (body) body.rotation.y = Math.sin(t * 0.8 + v.phase) * 0.04;
    }

    if (v.type === 'feeder') {
      const armR = v.mesh.getObjectByName('armR');
      const armL = v.mesh.getObjectByName('armL');
      const body = v.mesh.getObjectByName('body');
      const bend = Math.sin(t * 1.4 + v.phase);
      if (armR) armR.rotation.x = -0.9 + bend * 0.25;
      if (armL) armL.rotation.x = -0.3;
      if (body) body.rotation.x = 0.15 + Math.max(0, bend) * 0.1;
    }
  });
}

function updateBoats(t, dt) {
  boats.forEach(b => {
    b.t = (b.t + dt * b.speed) % 1;
    const p = b.path(b.t);
    const bob = Math.sin(t * 1.6 + b.bobPhase) * 0.015;
    const roll = Math.sin(t * 1.2 + b.bobPhase) * 0.015;
    b.mesh.position.set(p.x, 0.54 + bob, p.z);
    b.mesh.rotation.set(roll, p.angle, Math.sin(t * 0.9 + b.bobPhase) * 0.01);
  });
}

function updateKoi(t) {
  koiFish.forEach(k => {
    const a = t * k.speed * k.dir + k.phase;
    const x = k.cx + Math.cos(a) * k.radiusX;
    const z = k.cz + Math.sin(a) * k.radiusZ;
    // clamp into pond roughly
    const dx = (x - 2.5) / 4.8;
    const dz = (z - 2.2) / 3.8;
    const inside = dx * dx + dz * dz < 1;
    const px = inside ? x : k.cx + Math.cos(a) * k.radiusX * 0.5;
    const pz = inside ? z : k.cz + Math.sin(a) * k.radiusZ * 0.5;
    const nextA = a + 0.05 * k.dir;
    const nx = k.cx + Math.cos(nextA) * k.radiusX;
    const nz = k.cz + Math.sin(nextA) * k.radiusZ;
    k.mesh.position.set(px, k.y + Math.sin(t * 2 + k.phase) * 0.01, pz);
    k.mesh.rotation.y = Math.atan2(nx - px, nz - pz) + Math.PI / 2;
    // tail wiggle
    const tail = k.mesh.children[1];
    if (tail) tail.rotation.y = Math.sin(t * 6 + k.phase) * 0.5;
  });
}

function updatePetals(t, dt) {
  if (!petalSystem) return;
  const dummy = new THREE.Object3D();
  for (let i = 0; i < petalData.length; i++) {
    const p = petalData[i];
    p.x += (p.vx + Math.sin(t * 0.4 + p.phase || i) * 0.08) * dt;
    p.y += p.vy * dt;
    p.z += (p.vz + Math.cos(t * 0.3 + i * 0.2) * 0.05) * dt;
    p.rot += p.rotS * dt;
    if (p.y < 0.6) {
      p.y = rand(5, 9);
      p.x = rand(-10, 10);
      p.z = rand(-8, 8);
    }
    if (p.x > 14) p.x = -14;
    if (p.x < -14) p.x = 14;
    if (p.z > 14) p.z = -14;
    if (p.z < -14) p.z = 14;
    dummy.position.set(p.x, p.y, p.z);
    dummy.rotation.set(p.rot * 0.7, p.rot, p.rot * 0.4);
    dummy.scale.setScalar(p.s);
    dummy.updateMatrix();
    petalSystem.setMatrixAt(i, dummy.matrix);
  }
  petalSystem.instanceMatrix.needsUpdate = true;
}

function updateFireflies(t) {
  if (!fireflySystem) return;
  const dummy = new THREE.Object3D();
  for (let i = 0; i < fireflyData.length; i++) {
    const f = fireflyData[i];
    const x = f.x + Math.sin(t * f.speed + f.phase) * f.r;
    const y = f.y + Math.sin(t * f.speed * 1.4 + f.phase) * 0.25;
    const z = f.z + Math.cos(t * f.speed + f.phase) * f.r;
    const pulse = 0.6 + 0.4 * Math.sin(t * 2.2 + f.phase);
    dummy.position.set(x, y, z);
    dummy.scale.setScalar(pulse);
    dummy.updateMatrix();
    fireflySystem.setMatrixAt(i, dummy.matrix);
  }
  fireflySystem.instanceMatrix.needsUpdate = true;
}

function updateClouds(t, dt) {
  clouds.forEach((c, i) => {
    c.mesh.position.x += c.speed * dt;
    if (c.mesh.position.x > 45) c.mesh.position.x = -45;
    c.mesh.position.y += Math.sin(t * 0.1 + i) * 0.002;
  });
}

function updateBirds(t) {
  birds.forEach(b => {
    const a = t * b.speed * b.dir + b.phase;
    const x = b.cx + Math.cos(a) * b.radius;
    const z = b.cz + Math.sin(a) * b.radius * 0.6;
    const y = b.y + Math.sin(t * 0.8 + b.phase) * 0.4;
    const nextA = a + 0.05 * b.dir;
    const nx = b.cx + Math.cos(nextA) * b.radius;
    const nz = b.cz + Math.sin(nextA) * b.radius * 0.6;
    b.mesh.position.set(x, y, z);
    b.mesh.rotation.y = Math.atan2(nx - x, nz - z);
    // flap
    const wingL = b.mesh.getObjectByName('wingL');
    const wingR = b.mesh.getObjectByName('wingR');
    const flap = Math.sin(t * b.flapSpeed + b.phase) * 0.45;
    if (wingL) wingL.rotation.x = flap;
    if (wingR) wingR.rotation.x = -flap;
  });
}

function updateLanterns(t) {
  lanternLights.forEach(l => {
    const base = l.baseCurrent ?? l.base;
    l.light.intensity = base * (0.85 + Math.sin(t * 2.2 + l.phase) * 0.1 + Math.sin(t * 5.1 + l.phase) * 0.05);
  });
}

function updateSwayingPlants(t) {
  swayingPlants.forEach(p => {
    p.mesh.rotation.x = p.baseX + Math.sin(t * p.speed + p.phase) * p.amp;
    p.mesh.rotation.z = p.baseZ + Math.cos(t * p.speed * 0.8 + p.phase) * p.amp * 0.7;
  });
}

function updateCameraTour(dt) {
  if (!autoTour) return;
  tourAngle += dt * 0.06;
  const r = Math.hypot(camera.position.x - controls.target.x, camera.position.z - controls.target.z);
  const targetR = clamp(r, 14, 28);
  camera.position.x = controls.target.x + Math.cos(tourAngle) * targetR;
  camera.position.z = controls.target.z + Math.sin(tourAngle) * targetR;
  camera.position.y = lerp(camera.position.y, 12.5, 0.02);
  controls.update();
}
// -------------------------------------------------------------
// Init / UI / Loop
// -------------------------------------------------------------
function init() {
  setLoading(10, 'Shaping the land…');
  buildBase();
  setLoading(25, 'Filling the pond…');
  buildWater();
  setLoading(40, 'Raising pavilions…');
  buildArchitecture();
  setLoading(55, 'Planting bamboo and blossoms…');
  buildNature();
  setLoading(68, 'Lighting lanterns…');
  buildLanterns();
  setLoading(78, 'Inviting tiny villagers…');
  buildVillagers();
  buildBoats();
  buildKoi();
  setLoading(88, 'Stirring petals and clouds…');
  buildPetals();
  buildFireflies();
  buildClouds();
  buildBirds();
  buildBackdrop();
  setLoading(96, 'Setting the golden hour…');
  applyTimeMode('golden', true);
  setLoading(100, 'Welcome.');

  // hide loading
  setTimeout(() => {
    loadingEl.classList.add('hidden');
  }, 450);
}

function onResize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
}
window.addEventListener('resize', onResize);

function setupUI() {
  const btnTime = document.getElementById('btn-time');
  const btnTour = document.getElementById('btn-tour');
  const hint = document.getElementById('hint');

  btnTime.addEventListener('click', () => {
    timeModeIndex = (timeModeIndex + 1) % TIME_MODES.length;
    applyTimeMode(TIME_MODES[timeModeIndex]);
  });

  btnTour.addEventListener('click', () => {
    autoTour = !autoTour;
    btnTour.classList.toggle('active', autoTour);
    document.getElementById('tour-label').textContent = autoTour ? 'Tour On' : 'Auto Tour';
    if (autoTour) {
      // set tour angle from current camera position
      tourAngle = Math.atan2(camera.position.x - controls.target.x, camera.position.z - controls.target.z);
    }
  });

  // Hide hint after first interaction
  let interacted = false;
  const hideHint = () => {
    if (interacted) return;
    interacted = true;
    hint.style.transition = 'opacity 1.2s ease';
    hint.style.opacity = '0';
    setTimeout(() => { hint.style.display = 'none'; }, 1300);
  };
  window.addEventListener('pointerdown', hideHint, { once: true });
  window.addEventListener('wheel', hideHint, { once: true });
}

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const t = clock.elapsedTime;

  if (waterUniforms) waterUniforms.uTime.value = t;

  updateWalkers(t, dt);
  updateBoats(t, dt);
  updateKoi(t);
  updatePetals(t, dt);
  updateFireflies(t);
  updateClouds(t, dt);
  updateBirds(t);
  updateLanterns(t);
  updateSwayingPlants(t);
  updateCameraTour(dt);

  controls.update();
  renderer.render(scene, camera);
}

const AMBIENT_LINES = [
  'A boat drifts lazily across the pond.',
  'Petals fall where no one is hurrying.',
  'The koi trace slow circles beneath the bridge.',
  'A breeze passes through the bamboo grove.',
  'Lantern light waits for evening.',
  'Small footsteps, big calm.',
  'Somewhere, tea is getting cold.',
];

function startLegendRotation() {
  let i = 0;
  setInterval(() => {
    const base = window.__legendBase || 'A tiny world, breathing quietly.';
    // show ambient line occasionally, otherwise show base
    const el = document.getElementById('legend-text');
    if (!el) return;
    if (i % 3 === 2) {
      el.textContent = AMBIENT_LINES[Math.floor(Math.random() * AMBIENT_LINES.length)];
    } else {
      el.textContent = base;
    }
    i++;
  }, 6000);
}

init();
setupUI();
startLegendRotation();
animate();
