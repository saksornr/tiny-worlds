import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import './style.css';

// Make sure the embedded CJK fonts are ready before drawing canvas signs,
// so Chinese text renders the same everywhere (with a safety timeout).
try {
  await Promise.race([
    Promise.all([
      document.fonts.load('700 40px "MiniCJK Sans"'),
      document.fonts.load('500 40px "MiniCJK Sans"'),
      document.fonts.load('700 40px "MiniCJK Serif"'),
      document.fonts.load('900 40px "MiniCJK Serif"'),
    ]),
    new Promise(r => setTimeout(r, 2500)),
  ]);
} catch (e) { /* fall back to system CJK fonts */ }

/* ============================================================
   THE MINIATURE CHINESE CITY — 重庆 Chongqing
   A handcrafted diorama built entirely from procedural code:
   mountain-city terrain, two rivers, Hongyadong cliff houses,
   a cableway, a bridge city, and the Liziba monorail that
   passes straight through a residential tower.
   ============================================================ */

// ---------- deterministic rng ----------
let seed = 20261227;
function rng() { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
const rand = (a = 1, b) => (b === undefined ? rng() * a : a + rng() * (b - a));
const pick = (arr) => arr[Math.floor(rng() * arr.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = V3(0, 1, 0);

// ---------- renderer / scene / camera ----------
const container = document.getElementById('scene');
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
container.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xdfa87e, 85, 280);

const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.5, 1200);
const INIT_POS = V3(88, 74, -92);
const INIT_TGT = V3(-6, 6, -2);
camera.position.copy(INIT_POS);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.copy(INIT_TGT);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.minDistance = 14;
controls.maxDistance = 260;
controls.maxPolarAngle = 1.46;
controls.autoRotate = true;
controls.autoRotateSpeed = -0.45;

// ---------- lights ----------
const hemi = new THREE.HemisphereLight(0x8fa3cc, 0x6b5a4a, 0.55);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffab5e, 2.9);
sun.position.set(-75, 24, -30);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -90; sun.shadow.camera.right = 90;
sun.shadow.camera.top = 90; sun.shadow.camera.bottom = -90;
sun.shadow.camera.near = 10; sun.shadow.camera.far = 320;
sun.shadow.bias = -0.0005;
sun.shadow.normalBias = 0.5;
scene.add(sun); scene.add(sun.target);
const glowLights = [];
function addGlow(x, y, z, color = 0xffb45c, dist = 34) {
  const l = new THREE.PointLight(color, 40, dist, 2);
  l.position.set(x, y, z); scene.add(l); glowLights.push(l); return l;
}

// ---------- sky dome + stars ----------
const skyUniforms = {
  top: { value: new THREE.Color('#5d74ae') },
  bottom: { value: new THREE.Color('#f6b26b') },
};
const sky = new THREE.Mesh(
  new THREE.SphereGeometry(520, 28, 14),
  new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, uniforms: skyUniforms,
    vertexShader: `varying vec3 vP; void main(){ vP = (modelMatrix * vec4(position,1.0)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `uniform vec3 top; uniform vec3 bottom; varying vec3 vP;
      void main(){ float h = normalize(vP + vec3(0.0, 40.0, 0.0)).y; float t = pow(max(h, 0.0), 0.75); gl_FragColor = vec4(mix(bottom, top, t), 1.0); }`,
  })
);
scene.add(sky);

function softCircleTexture(size = 128, inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)') {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, inner); grad.addColorStop(0.4, inner.replace('1)', '0.55)')); grad.addColorStop(1, outer);
  g.fillStyle = grad; g.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(c);
}
const softTex = softCircleTexture();

const starGeo = new THREE.BufferGeometry();
{
  const pts = [];
  for (let i = 0; i < 420; i++) {
    const a = rand(Math.PI * 2), e = Math.acos(rand(0.12, 1));
    const r = 470;
    pts.push(r * Math.sin(e) * Math.cos(a), r * Math.cos(e) + 30, r * Math.sin(e) * Math.sin(a));
  }
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
}
const starMat = new THREE.PointsMaterial({ color: 0xdfe8ff, size: 1.7, sizeAttenuation: false, map: softTex, transparent: true, opacity: 0.15, depthWrite: false, fog: false });
scene.add(new THREE.Points(starGeo, starMat));

// ---------- registries ----------
const facadeMats = [];      // {userData.factor}
const signMats = [];
const bridgeLightMats = [];
const swayers = [];         // {obj, phase, speed, amp, axis}
const updaters = [];        // fn(dt, t)
const clickableGroups = [];
const occupied = [];        // building footprints {x,z,r}
function sway(obj, amp = 0.04, speed = 1) { swayers.push({ obj, phase: rand(Math.PI * 2), amp, speed, axis: rng() > 0.5 ? 'z' : 'x' }); }

// ---------- canvas texture helpers ----------
const cjkFont = (w, s) => `${w} ${s}px "MiniCJK Sans","Noto Sans CJK SC","PingFang SC","Microsoft YaHei","Songti SC",sans-serif`;

function makeFacade(o) {
  const W = 256, H = 512;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const e = document.createElement('canvas'); e.width = W; e.height = H;
  const g = c.getContext('2d'), ge = e.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, o.base); grad.addColorStop(1, o.shade || o.base);
  g.fillStyle = grad; g.fillRect(0, 0, W, H);
  ge.fillStyle = '#000'; ge.fillRect(0, 0, W, H);
  if (o.planks) {
    g.strokeStyle = 'rgba(40,22,10,0.55)'; g.lineWidth = 3;
    for (let x = 18; x < W; x += 36) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
    g.strokeStyle = 'rgba(255,220,170,0.12)'; g.lineWidth = 1;
    for (let x = 26; x < W; x += 36) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
  }
  const cols = o.cols, rows = o.rows, mx = 16, my = 16;
  const cw = (W - mx * 2) / cols, ch = (H - my * 2) / rows;
  const litCols = ['#ffd98a', '#ffbf69', '#ffe9b0', '#ffc478'];
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const x = mx + i * cw + cw * 0.2, y = my + j * ch + ch * 0.26, w = cw * 0.6, h = ch * 0.5;
    const lit = rng() < o.lit;
    if (lit) {
      const col = pick(litCols);
      g.fillStyle = col; g.fillRect(x, y, w, h);
      ge.fillStyle = col; ge.fillRect(x, y, w, h);
      if (!o.planks) { g.fillStyle = 'rgba(120,70,20,0.35)'; g.fillRect(x + w * 0.46, y, 2, h); }
    } else {
      g.fillStyle = o.winDark; g.fillRect(x, y, w, h);
      if (o.glassy) {
        g.strokeStyle = 'rgba(255,255,255,0.4)'; g.lineWidth = 3;
        g.beginPath(); g.moveTo(x + 3, y + h - 4); g.lineTo(x + w * 0.55, y + 3); g.stroke();
      }
    }
    if (o.planks) { g.fillStyle = 'rgba(35,18,6,0.85)'; g.fillRect(x - 2, y - 2, w + 4, 3); g.fillRect(x - 2, y + h - 1, w + 4, 3); }
  }
  if (!o.planks) {
    g.fillStyle = 'rgba(0,0,0,0.16)';
    for (let j = 0; j <= rows; j++) g.fillRect(0, my + j * ch - 1, W, 2);
  }
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
  const emi = new THREE.CanvasTexture(e); emi.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.MeshStandardMaterial({
    map, emissiveMap: emi, emissive: 0xffbe5e, emissiveIntensity: 0,
    roughness: o.glassy ? 0.5 : 0.85, metalness: o.glassy ? 0.25 : 0.02,
  });
  m.userData.factor = 1;
  facadeMats.push(m);
  return m;
}
const FACADES = {
  glass: makeFacade({ base: '#8fb4c9', shade: '#5f8299', cols: 6, rows: 12, lit: 0.34, winDark: '#27455e', glassy: true }),
  glassTall: makeFacade({ base: '#8fb4c9', shade: '#587b90', cols: 7, rows: 19, lit: 0.34, winDark: '#27455e', glassy: true }),
  glassDarkTall: makeFacade({ base: '#5d6d80', shade: '#3a4656', cols: 7, rows: 21, lit: 0.42, winDark: '#18242f', glassy: true }),
  glassDark: makeFacade({ base: '#5d6d80', shade: '#3d4a5c', cols: 6, rows: 14, lit: 0.42, winDark: '#18242f', glassy: true }),
  office: makeFacade({ base: '#ccd2d6', shade: '#9aa4ab', cols: 6, rows: 11, lit: 0.3, winDark: '#33424e', glassy: true }),
  beige: makeFacade({ base: '#ddc49c', shade: '#bd9c6e', cols: 5, rows: 10, lit: 0.48, winDark: '#4a4238' }),
  rose: makeFacade({ base: '#c99a7c', shade: '#a0714f', cols: 5, rows: 9, lit: 0.52, winDark: '#41332a' }),
  grey: makeFacade({ base: '#b9bdc0', shade: '#8e949a', cols: 5, rows: 10, lit: 0.45, winDark: '#39434a' }),
  timber: makeFacade({ base: '#8a5f38', shade: '#68431f', cols: 4, rows: 3, lit: 0.78, winDark: '#2e1c0c', planks: true }),
};

function makeSignTexture(text, { bg = '#7a1f16', fg = '#ffd98a', w = 512, h = 128, vertical = false, sub = null } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.strokeStyle = fg; g.globalAlpha = 0.85; g.lineWidth = 6; g.strokeRect(9, 9, w - 18, h - 18); g.globalAlpha = 1;
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  if (vertical) {
    g.font = cjkFont(700, 86);
    const chars = [...text];
    chars.forEach((ch, i) => g.fillText(ch, w / 2, (i + 0.5) * (h / chars.length)));
  } else {
    const size = Math.min(h * 0.52, (w * 1.7) / Math.max(1, text.length));
    g.font = cjkFont(700, size);
    g.fillText(text, w / 2, sub ? h * 0.4 : h * 0.53);
    if (sub) { g.font = `600 ${h * 0.2}px system-ui`; g.globalAlpha = 0.85; g.fillText(sub, w / 2, h * 0.76); g.globalAlpha = 1; }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
function signMesh(parent, text, w, h, opts, x, y, z, ry = 0) {
  const tex = makeSignTexture(text, opts);
  const m = new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: 0.3, roughness: 0.55 });
  m.userData.factor = opts?.factor ?? 1;
  signMats.push(m);
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
  mesh.position.set(x, y, z); mesh.rotation.y = ry;
  parent.add(mesh);
  return mesh;
}

function roadTexture() {
  const c = document.createElement('canvas'); c.width = 128; c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#3f3f45'; g.fillRect(0, 0, 128, 256);
  for (let i = 0; i < 500; i++) { g.fillStyle = rng() > 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.12)'; g.fillRect(rand(128), rand(256), 2, 2); }
  g.fillStyle = 'rgba(240,235,220,0.9)'; g.fillRect(6, 0, 4, 256); g.fillRect(118, 0, 4, 256);
  g.fillStyle = '#e8b04b'; g.fillRect(61, 18, 6, 64); g.fillRect(61, 146, 6, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
function noiseBumpTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#808080'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) {
    const x = rand(256), y = rand(256), r = rand(4, 20);
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    const v = rng() > 0.5 ? 255 : 0;
    gr.addColorStop(0, `rgba(${v},${v},${v},0.16)`); gr.addColorStop(1, 'rgba(128,128,128,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(14, 10);
  return t;
}
function streakTexture() {
  const c = document.createElement('canvas'); c.width = 128; c.height = 256;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 128, 256);
  for (let i = 0; i < 46; i++) {
    const x = rand(128);
    g.strokeStyle = `rgba(230,248,255,${rand(0.25, 0.8)})`; g.lineWidth = rand(1, 3.5);
    g.beginPath(); g.moveTo(x, rand(-20, 40)); g.lineTo(x + rand(-4, 4), rand(120, 270)); g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1.6, 1.4);
  return t;
}
function clockTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#f4ecd8'; g.beginPath(); g.arc(128, 128, 118, 0, 7); g.fill();
  g.strokeStyle = '#5a4632'; g.lineWidth = 10; g.stroke();
  g.fillStyle = '#3a2c1e';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    g.save(); g.translate(128 + Math.sin(a) * 92, 128 - Math.cos(a) * 92); g.rotate(a);
    g.fillRect(-4, -11, 8, 22); g.restore();
  }
  g.strokeStyle = '#2c2013'; g.lineCap = 'round';
  g.lineWidth = 11; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.sin(2.2) * 56, 128 - Math.cos(2.2) * 56); g.stroke();
  g.lineWidth = 7; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.sin(0.5) * 82, 128 - Math.cos(0.5) * 82); g.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function flagTexture() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 170;
  const g = c.getContext('2d');
  g.fillStyle = '#d23b2a'; g.fillRect(0, 0, 256, 170);
  const star = (cx, cy, r, rot) => {
    g.fillStyle = '#ffd94d'; g.beginPath();
    for (let i = 0; i < 10; i++) {
      const rr = i % 2 ? r * 0.42 : r, a = rot + (i / 10) * Math.PI * 2 - Math.PI / 2;
      const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
      i ? g.lineTo(x, y) : g.moveTo(x, y);
    }
    g.closePath(); g.fill();
  };
  star(46, 42, 20, 0);
  [[86, 18], [102, 40], [94, 68], [72, 80]].forEach(([x, y], i) => star(x, y, 9, i * 0.7));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// ---------- shared materials / geometries ----------
const matCache = new Map();
function std(color, rough = 0.9, metal = 0) {
  const key = `${color}|${rough}|${metal}`;
  if (!matCache.has(key)) matCache.set(key, new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal }));
  return matCache.get(key);
}
const MAT = {
  roofTop: std(0x474139, 0.95),
  tileDark: std(0x3c3a3e, 0.9),
  tileTerra: std(0x9a5638, 0.9),
  concrete: std(0xb5afa4, 0.95),
  concreteDark: std(0x8f8a80, 0.95),
  steel: std(0x6d7b88, 0.45, 0.7),
  steelDark: std(0x3c4652, 0.5, 0.6),
  white: std(0xf2ede2, 0.7),
  rock: std(0x776c5e, 1),
  woodDark: std(0x5d4026, 0.9),
  woodMid: std(0x8a6238, 0.9),
  trunk: std(0x6e4f30, 1),
  red: std(0xc23b2a, 0.6),
  gold: std(0xd9a441, 0.35, 0.6),
  black: std(0x1e2024, 0.7),
  tyre: std(0x17181a, 0.95),
};
const lampMat = new THREE.MeshStandardMaterial({ color: 0xfff2cc, emissive: 0xffc46b, emissiveIntensity: 1.4, roughness: 0.4 });
const lanternMat = new THREE.MeshStandardMaterial({ color: 0xe2482e, emissive: 0xff5a26, emissiveIntensity: 1.2, roughness: 0.6 });
const lanternMat2 = new THREE.MeshStandardMaterial({ color: 0xf07b2e, emissive: 0xff9a3d, emissiveIntensity: 1.2, roughness: 0.6 });
const headlightMat = new THREE.MeshStandardMaterial({ color: 0xfff6d8, emissive: 0xffedb5, emissiveIntensity: 1.2, roughness: 0.3 });
const taillightMat = new THREE.MeshStandardMaterial({ color: 0x8f1d16, emissive: 0xff2e1e, emissiveIntensity: 0.9, roughness: 0.4 });
const beaconMat = new THREE.MeshStandardMaterial({ color: 0xff3020, emissive: 0xff2010, emissiveIntensity: 2, roughness: 0.4 });
const vehicleGlassMat = new THREE.MeshStandardMaterial({ color: 0x24333f, emissive: 0xffd98a, emissiveIntensity: 0.2, roughness: 0.25, metalness: 0.3 });
vehicleGlassMat.userData.factor = 0.45; facadeMats.push(vehicleGlassMat);
const beamMat = new THREE.MeshBasicMaterial({ color: 0xffdf9e, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });

const unitBox = new THREE.BoxGeometry(1, 1, 1);
const unitCyl = new THREE.CylinderGeometry(1, 1, 1, 12);
const unitCyl6 = new THREE.CylinderGeometry(1, 1, 1, 7);
const unitSph = new THREE.SphereGeometry(1, 12, 9);
const unitSphLo = new THREE.SphereGeometry(1, 9, 7);
const cone4 = new THREE.ConeGeometry(1, 1, 4, 1);
const coneRound = new THREE.ConeGeometry(1, 1, 12, 1);

function B(parent, mat, w, h, d, x = 0, y = 0, z = 0, ry = 0) {
  const m = new THREE.Mesh(unitBox, mat);
  m.scale.set(w, h, d); m.position.set(x, y, z); m.rotation.y = ry;
  parent.add(m); return m;
}
function CY(parent, mat, r, h, x, y, z, geo = unitCyl) {
  const m = new THREE.Mesh(geo, mat);
  m.scale.set(r, h, r); m.position.set(x, y, z);
  parent.add(m); return m;
}
function SP(parent, mat, sx, sy, sz, x, y, z, lo = false) {
  const m = new THREE.Mesh(lo ? unitSphLo : unitSph, mat);
  m.scale.set(sx, sy, sz); m.position.set(x, y, z);
  parent.add(m); return m;
}
function beam(parent, a, b, r, mat, geo = unitCyl) {
  const dir = V3(0, 0, 0).subVectors(b, a);
  const len = dir.length();
  const m = new THREE.Mesh(geo, mat);
  m.scale.set(r, len, r);
  m.position.copy(a).addScaledVector(dir, 0.5);
  m.quaternion.setFromUnitVectors(UP, dir.normalize());
  parent.add(m); return m;
}
function slabBetween(parent, a, b, w, th, mat) {
  const len = a.distanceTo(b);
  const m = new THREE.Mesh(unitBox, mat);
  m.scale.set(w, th, len + 0.25);
  m.position.copy(a).lerp(b, 0.5);
  m.lookAt(b.x, b.y, b.z);
  parent.add(m); return m;
}

// ---------- terrain height field ----------
function terrainHeight(x, z) {
  const ell = (cx, cz, rx, rz) => Math.hypot((x - cx) / rx, (z - cz) / rz);
  const dPen = ell(-7, 0, 34, 20);
  const peak = Math.max(8.5, 13.3 - Math.abs(x + 3) * 0.05);
  const pen = peak * (1 - sstep(0.52, 1.02, dPen));
  const dN = ell(34, -34, 29, 13);
  const north = 8.5 * (1 - sstep(0.55, 1.05, dN));
  const dNW = ell(-24, -32, 23, 8.5);
  const nw = 5.5 * (1 - sstep(0.5, 1.05, dNW));
  const dS = ell(-2, 34, 36, 14);
  const hill = 4.4 * Math.exp(-(((x + 20) / 13) ** 2 + ((z - 33) / 8) ** 2));
  const south = 8.5 * (1 - sstep(0.55, 1.08, dS)) + hill * 0.85 * (1 - sstep(0.8, 1.2, dS));
  let h = Math.max(pen, north, nw, south);
  h = Math.max(h, -2.45 + 0.2 * Math.sin(x * 0.18 + 1.3) * Math.cos(z * 0.21));

  // urban plateaus
  const masks = [];
  const flat = (cx, cz, rx, rz, target, str) => {
    const d = ell(cx, cz, rx, rz);
    const m = (1 - sstep(0.72, 1.28, d)) * str;
    masks.push(m);
    h = lerp(h, target, m);
  };
  flat(-1, 0, 20, 11.5, 11.0, 0.93);      // Yuzhong CBD plateau
  flat(35, -33, 21, 9.5, 7.4, 0.93);      // Jiangbei
  flat(-33, -13, 11, 8, 5.6, 0.95);       // Liziba promontory
  flat(13, -3, 10, 7, 10.6, 0.85);        // Hongyadong top / bridge head

  const maskMax = Math.max(...masks);
  const natural = clamp(h / 9, 0, 1) * (1 - maskMax);
  h += (Math.sin(x * 0.55 + z * 0.3) * 0.22 + Math.sin(x * 1.35 - z * 0.9) * 0.09) * natural;
  return h;
}
function urbanMask(x, z) {
  const ell = (cx, cz, rx, rz) => Math.hypot((x - cx) / rx, (z - cz) / rz);
  const m1 = 1 - sstep(0.75, 1.3, ell(-1, 0, 20, 11.5));
  const m2 = 1 - sstep(0.75, 1.3, ell(35, -33, 21, 9.5));
  const m3 = 1 - sstep(0.7, 1.25, ell(-33, -13, 11, 8));
  return Math.max(m1, m2, m3);
}

// terrain mesh
{
  const geo = new THREE.PlaneGeometry(130, 90, 104, 72);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const cSand = new THREE.Color(0xcbb489), cBed = new THREE.Color(0x5d6b5c), cGrass1 = new THREE.Color(0x6f9e5f),
    cGrass2 = new THREE.Color(0x8db26e), cPave = new THREE.Color(0x9d978a), cRock = new THREE.Color(0x7d7468),
    cRockDark = new THREE.Color(0x5f574c), cHill = new THREE.Color(0x5d8a58), tmp = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    const y = terrainHeight(x, z);
    pos.setY(i, y);
    const e = 1.4;
    const slope = Math.hypot(terrainHeight(x + e, z) - terrainHeight(x - e, z), terrainHeight(x, z + e) - terrainHeight(x, z - e)) / (2 * e);
    const n = 0.5 + 0.5 * Math.sin(x * 0.8 + z * 1.7) * Math.cos(z * 0.6 - x * 0.3);
    if (y < 0.15) tmp.copy(cBed).lerp(cSand, clamp((y + 2.4) / 2.2, 0, 1) * 0.55);
    else if (y < 1.25) tmp.copy(cSand).lerp(cGrass1, (y - 0.15) / 1.1 * 0.65);
    else {
      tmp.copy(cGrass1).lerp(cGrass2, n);
      if (z > 24) tmp.lerp(cHill, 0.45);
      const um = urbanMask(x, z);
      if (um > 0.02) tmp.lerp(cPave, um * 0.88);
      const rockAmt = clamp((slope - 0.85) * 1.5, 0, 1);
      if (rockAmt > 0) tmp.lerp(n > 0.55 ? cRock : cRockDark, rockAmt * 0.92);
    }
    colors[i * 3] = tmp.r; colors[i * 3 + 1] = tmp.g; colors[i * 3 + 2] = tmp.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  const terrain = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 1 }));
  terrain.receiveShadow = true;
  scene.add(terrain);

  // skirt: solid sliced-earth edge of the diorama
  const pts = [];
  for (let x = -65; x <= 65; x += 2.5) pts.push([x, -45]);
  for (let z = -42.5; z <= 45; z += 2.5) pts.push([65, z]);
  for (let x = 62.5; x >= -65; x -= 2.5) pts.push([x, 45]);
  for (let z = 42.5; z >= -45; z -= 2.5) pts.push([-65, z]);
  const sp = [], si = [];
  pts.forEach(([x, z], i) => {
    sp.push(x, terrainHeight(x, z) + 0.05, z, x, -3.15, z);
    const a = i * 2, b = ((i + 1) % pts.length) * 2;
    si.push(a, b, a + 1, b, b + 1, a + 1);
  });
  const sg = new THREE.BufferGeometry();
  sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
  sg.setIndex(si); sg.computeVertexNormals();
  const skirt = new THREE.Mesh(sg, new THREE.MeshStandardMaterial({ color: 0x6e5136, roughness: 1, flatShading: true, side: THREE.DoubleSide }));
  scene.add(skirt);
}

// diorama base / plinth
{
  const base = new THREE.Group(); scene.add(base);
  B(base, std(0x7d5f3d, 1), 130.3, 1.1, 90.3, 0, -3.6, 0);
  B(base, std(0x5d4630, 1), 130.7, 1.2, 90.7, 0, -4.6, 0);
  B(base, std(0x4a3220, 0.7), 137, 2.0, 97, 0, -6.1, 0);
  B(base, std(0x38261a, 0.65), 139.5, 0.9, 99.5, 0, -7.4, 0);
  [[-62, -42], [62, -42], [-62, 42], [62, 42]].forEach(([x, z]) => CY(base, std(0x2c1d12, 0.6), 2.2, 1.4, x, -8.4, z));
  // brass plaque on the north-east edge
  const plaque = new THREE.Group(); plaque.position.set(34, -4.4, -49.6); plaque.rotation.x = -0.5; base.add(plaque);
  B(plaque, MAT.woodDark, 13, 3, 0.4, 0, 0, 0);
  signMesh(plaque, '重庆', 6.2, 2.0, { bg: '#2c1d12', fg: '#e8b04b', w: 512, h: 170, factor: 0.25 }, -2.6, 0, 0.24);
  signMesh(plaque, 'CHONGQING', 5.4, 2.0, { bg: '#2c1d12', fg: '#cbb489', w: 512, h: 170, factor: 0.25 }, 3.4, 0, 0.24);
}

// water
const waterBump = noiseBumpTexture();
const waterMat = new THREE.MeshStandardMaterial({ color: 0x2e6f73, transparent: true, opacity: 0.93, roughness: 0.18, metalness: 0.08, bumpMap: waterBump, bumpScale: 0.6 });
{
  const w = new THREE.Mesh(new THREE.PlaneGeometry(129.6, 89.6), waterMat);
  w.rotation.x = -Math.PI / 2; w.position.y = 0.55;
  w.receiveShadow = true;
  scene.add(w);
}

// ---------- ribbon builder (roads, decks, paths) ----------
function ribbon(curve, width, mat, { closed = false, vScale = 0.14, yOff = 0 } = {}) {
  const len = curve.getLength();
  const seg = Math.max(14, Math.floor(len / 1.6));
  const positions = [], uvs = [], indices = [];
  for (let i = 0; i <= seg; i++) {
    const u = i / seg;
    const p = curve.getPointAt(u);
    const t = curve.getTangentAt(u);
    let sx = -t.z, sz = t.x;
    const sl = Math.hypot(sx, sz) || 1; sx /= sl; sz /= sl;
    const hw = width / 2;
    positions.push(p.x - sx * hw, p.y + yOff, p.z - sz * hw, p.x + sx * hw, p.y + yOff, p.z + sz * hw);
    const v = (u * len) * vScale;
    uvs.push(0, v, 1, v);
    if (i < seg) { const a = i * 2; indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(indices); g.computeVertexNormals();
  const m = new THREE.Mesh(g, mat);
  m.receiveShadow = true;
  scene.add(m);
  return m;
}
const roadMat = new THREE.MeshStandardMaterial({ map: roadTexture(), roughness: 0.95, side: THREE.DoubleSide });
const paveMat = std(0xb5ab9c, 1); paveMat.side = THREE.DoubleSide;
const deckSideMat = std(0xa89f92, 0.95); deckSideMat.side = THREE.DoubleSide;

function pathCurve(pts, closed = false, yOff = 0.18, useY = false) {
  const v = pts.map(p => (useY ? V3(p[0], p[1], p[2]) : V3(p[0], terrainHeight(p[0], p[1]) + yOff, p[1])));
  return new THREE.CatmullRomCurve3(v, closed, 'centripetal');
}

// ---------- roads ----------
let cbdLoopCurve, bridgeCurveQ, bridgeCurveS, northShoreCurve, southShoreCurve, jiangbeiCurve;
{
  cbdLoopCurve = pathCurve([[-16, 7], [-8, 10.5], [4, 10], [14, 6], [17, -1], [12, -7], [0, -9.5], [-11, -8], [-17, -2]], true);
  ribbon(cbdLoopCurve, 4.6, roadMat, { closed: true });
  // west winding road to Liziba
  ribbon(pathCurve([[-16, 2], [-22, 5], [-27, 2], [-30, -4], [-32, -8]]), 3.6, roadMat);
  // Hongyadong top -> bridge head
  ribbon(pathCurve([[4, -2], [10, -4], [15, -6]]), 4.2, roadMat);
  // north riverside road along the cliff base
  northShoreCurve = pathCurve([[-24, -16.5], [-12, -17], [0, -17.5], [12, -17], [24, -15.5]]);
  ribbon(northShoreCurve, 3.8, roadMat);
  // north promenade (pedestrian)
  ribbon(pathCurve([[-24, -19.3], [-10, -19.8], [4, -19.4], [16, -19], [24, -18]], false, 0.14), 1.9, paveMat);
  // Jiangbei riverside
  jiangbeiCurve = pathCurve([[14, -25], [26, -26.5], [40, -26], [54, -25]]);
  ribbon(jiangbeiCurve, 4.2, roadMat);
  ribbon(pathCurve([[36, -31], [45, -35], [55, -37]]), 4.4, roadMat);
  // south riverside + promenade
  southShoreCurve = pathCurve([[-34, 16], [-18, 17.5], [2, 16.5], [18, 15], [28, 13]]);
  ribbon(southShoreCurve, 3.8, roadMat);
  ribbon(pathCurve([[-30, 19], [-12, 19.6], [8, 19.2], [22, 17.5]], false, 0.14), 1.9, paveMat);
  // Nan'an hill road
  ribbon(pathCurve([[-30, 27], [-16, 28.5], [0, 28], [16, 27.5], [28, 26]]), 4.2, roadMat);
  // south-western lane down to bridge & old town
  ribbon(pathCurve([[-8, 9], [-13, 11], [-17, 13]]), 3.6, roadMat);
  ribbon(pathCurve([[-6, 10], [-12, 12.5], [-19, 14.5], [-24, 16]]), 2.6, roadMat);
}

/* ============================================================
   BUILDINGS
   ============================================================ */
function addBuilding(o) {
  const { x, z, w = 5, d = 5, h = 10, rot = 0, tier = 'mid', roof = 'flat', base = null, parent = scene, balcony = false, sign = null, signOpts = null, antenna = false } = o;
  const y = base !== null ? base : terrainHeight(x, z) - 0.35;
  const g = new THREE.Group();
  g.position.set(x, y, z); g.rotation.y = rot;
  parent.add(g);
  const fac = tier === 'glass' ? (h >= 19 ? pick([FACADES.glassTall, FACADES.glassDarkTall, FACADES.glass]) : pick([FACADES.glass, FACADES.glassDark, FACADES.office]))
    : tier === 'house' ? pick([FACADES.timber, FACADES.timber, FACADES.rose])
    : pick([FACADES.beige, FACADES.rose, FACADES.grey, FACADES.office]);
  const mats = [fac, fac, MAT.roofTop, MAT.roofTop, fac, fac];
  const body = B(g, mats, w, h, d, 0, h / 2, 0);
  body.castShadow = true; body.receiveShadow = true;
  let topY = h;
  if (roof === 'pitched' || roof === 'pyramid') {
    const rh = roof === 'pyramid' ? Math.min(w, d) * 0.42 : Math.min(w, d) * 0.36;
    const rMat = rng() > 0.45 ? MAT.tileDark : MAT.tileTerra;
    const cone = new THREE.Mesh(cone4, rMat);
    cone.scale.set(w * 0.78, rh, d * 0.78);
    cone.position.y = h + rh / 2 - 0.05;
    cone.rotation.y = Math.PI / 4;
    cone.castShadow = true;
    g.add(cone);
    if (rng() > 0.6) SP(g, MAT.gold, 0.16, 0.16, 0.16, 0, h + rh + 0.1, 0, true);
    topY = h + rh;
  } else if (roof === 'setback') {
    const h2 = h * 0.28;
    const b2 = B(g, mats, w * 0.62, h2, d * 0.62, w * 0.1, h + h2 / 2, -d * 0.08);
    b2.castShadow = true;
    B(g, MAT.roofTop, w * 0.66, 0.3, d * 0.66, w * 0.1, h + h2 + 0.12, -d * 0.08);
    topY = h + h2;
  } else {
    B(g, MAT.roofTop, w + 0.22, 0.42, d + 0.22, 0, h + 0.18, 0).castShadow = true;
    const r = rng();
    if (r < 0.4) CY(g, MAT.concreteDark, rand(0.5, 0.85), rand(0.9, 1.5), rand(-w / 4, w / 4), h + 0.9, rand(-d / 4, d / 4));
    else if (r < 0.72) B(g, MAT.concreteDark, rand(0.8, 1.4), 0.7, 0.8, rand(-w / 3, w / 3), h + 0.65, rand(-d / 3, d / 3));
    else if (r < 0.9) B(g, std(0x6d8f57, 1), w * 0.5, 0.35, d * 0.5, rand(-1, 1), h + 0.55, rand(-1, 1));
  }
  if (balcony || (tier === 'house' && rng() > 0.45)) {
    const floors = Math.max(1, Math.floor(h / 3.2));
    for (let f = 1; f <= floors; f++) {
      if (rng() > 0.75) continue;
      const by = f * (h / (floors + 1));
      B(g, MAT.concreteDark, w * 0.72, 0.14, 0.75, 0, by, d / 2 + 0.38);
      B(g, MAT.steelDark, w * 0.72, 0.4, 0.08, 0, by + 0.28, d / 2 + 0.72);
    }
  }
  if (rng() > 0.45) {
    const n = 1 + Math.floor(rand(3));
    for (let i = 0; i < n; i++) B(g, MAT.concrete, 0.62, 0.5, 0.35, rand(-w / 2 + 0.6, w / 2 - 0.6), rand(1.6, h - 1), d / 2 + 0.18);
  }
  if (antenna && rng() > 0.4) {
    const ax = rand(-w / 3, w / 3), az = rand(-d / 3, d / 3);
    CY(g, MAT.steelDark, 0.05, 2.4, ax, topY + 1.2, az, unitCyl6);
    B(g, MAT.steelDark, 1.1, 0.06, 0.06, ax, topY + 2.1, az);
    B(g, MAT.steelDark, 0.06, 0.06, 0.8, ax, topY + 1.7, az);
  }
  if (sign) signMesh(g, sign, Math.min(w * 1.1, h * 0.9) * (signOpts?.ratio || 0.9), (signOpts?.ratio || 0.9) * 1.15, signOpts, 0, h - 1.1, d / 2 + 0.08);
  occupied.push({ x, z, r: Math.max(w, d) * 0.72 });
  return g;
}
function scatterOK(x, z, minR) {
  for (const o of occupied) { if (Math.hypot(x - o.x, z - o.z) < o.r + minR) return false; }
  return true;
}

// CBD towers (inside the loop, around Jiefangbei)
{
  // Hand-placed so the plaza and the SE/NE view corridors stay clear.
  const cbdTowers = [
    [-9, -3, 5.5, 5.5, 24], [-10, 3.5, 5, 5, 19], [-6.5, -6, 5, 5, 16], [-6.5, 6.5, 5.5, 5, 26],
    [-13, 0, 5, 5, 17], [-1, -9.5, 4.5, 4.5, 12], [9, -2, 4.5, 4.5, 18], [2, 10.5, 5, 5, 20],
    [-12, -4.5, 4.5, 4.5, 14], [-12, 5, 4.5, 4.5, 15], [0, 9.5, 4.5, 4.5, 13], [11, 3, 4, 4, 11],
  ];
  cbdTowers.forEach(([x, z, w, d, h]) => {
    addBuilding({ x, z, w, d, h, rot: rand(-0.12, 0.12), tier: 'glass', roof: h > 21 && rng() > 0.5 ? 'setback' : 'flat', antenna: h > 19 });
  });
  // mid-rise ring on the north slope + west slope
  const spots = [[-13, -7], [-7, -8.5], [-15, 3], [-18, -3], [16, 3], [-12, 8], [-2, 9], [6, 8.5]];
  spots.forEach(([x, z]) => {
    if (!scatterOK(x, z, 1.6)) return;
    addBuilding({ x: x + rand(-0.8, 0.8), z: z + rand(-0.8, 0.8), w: rand(4, 6), d: rand(4, 5.5), h: rand(7, 13), rot: rand(-0.3, 0.3), tier: 'mid', roof: rng() > 0.5 ? 'flat' : 'pitched', balcony: true });
  });
}
// Jiangbei towers
{
  const jbTowers = [
    [18, -33, 5, 5, 14], [24, -36, 5.5, 5.5, 18], [30, -34, 5, 5, 13], [38, -38, 5.5, 5.5, 20],
    [46, -35, 5, 5, 16], [20, -39, 4.5, 4.5, 11], [34, -40, 5, 5, 17], [48, -30, 4.5, 4.5, 12],
  ];
  jbTowers.forEach(([x, z, w, d, h]) => {
    addBuilding({ x, z, w, d, h, rot: rand(-0.1, 0.1), tier: rng() > 0.35 ? 'glass' : 'mid', roof: h > 18 ? 'setback' : 'flat', antenna: true });
  });
  // tallest Jiangbei tower with spire
  const tx = 54, tz = -41, th = 22, ty = terrainHeight(tx, tz);
  const t = addBuilding({ x: tx, z: tz, w: 6.4, d: 6.4, h: th, tier: 'glass', roof: 'setback' });
  CY(t, MAT.steel, 0.08, 5, 0.6, th + 7, -0.5, unitCyl6);
  SP(t, beaconMat, 0.17, 0.17, 0.17, 0.6, th + 9.4, -0.5, true);
  // billboard on its flank
  const bb = signMesh(t, '重庆欢迎你', 7.5, 2.2, { bg: '#8f2d4e', fg: '#ffe9a8', w: 768, h: 224, factor: 1.3 }, 0, th - 4, 3.28);
  bb.rotation.y = 0;
  // low riverside blocks
  [[18, -28.5], [23, -29], [28.5, -28.5]].forEach(([x, z]) => addBuilding({ x, z, w: rand(4, 5.5), d: 4.5, h: rand(6, 9), tier: 'mid', roof: 'flat', balcony: true }));
}
// Nan'an south bank
{
  let placed = 0, tries = 0;
  while (placed < 10 && tries < 300) {
    tries++;
    const x = rand(-32, 26), z = rand(26, 39);
    const y = terrainHeight(x, z);
    if (y < 2) continue;
    if (!scatterOK(x, z, 2.4)) continue;
    addBuilding({ x, z, w: rand(3.6, 5.5), d: rand(3.6, 5), h: rand(4, 9), rot: rand(-0.4, 0.4), tier: rng() > 0.5 ? 'house' : 'mid', roof: rng() > 0.4 ? 'pitched' : 'flat', balcony: rng() > 0.5 });
    placed++;
  }
}
// Old Bayu town on the south-west slope
{
  const oldSpots = [[-8, 11], [-11, 13], [-14, 12], [-16, 14.5], [-19, 13], [-21, 15.5], [-10, 9.5], [-15, 10.5], [-22, 12], [-7, 13.5], [-18, 11], [-24, 14]];
  oldSpots.forEach(([x, z]) => {
    if (!scatterOK(x, z, 1.2)) return;
    addBuilding({ x: x + rand(-0.6, 0.6), z: z + rand(-0.6, 0.6), w: rand(3, 4.6), d: rand(3, 4.2), h: rand(3.6, 6.2), rot: rand(-0.5, 0.5) + 0.4, tier: 'house', roof: 'pyramid', balcony: true, antenna: rng() > 0.6 });
  });
}
// west slope houses + Liziba neighbours
{
  [[-21, 6], [-24, 3], [-25, 8], [-19, -4]].forEach(([x, z]) => {
    if (!scatterOK(x, z, 1.5)) return;
    addBuilding({ x, z, w: rand(3.6, 5), d: rand(3.6, 5), h: rand(4.5, 8), rot: rand(-0.4, 0.4), tier: 'mid', roof: 'pitched', balcony: true });
  });
  addBuilding({ x: -37, z: -7, w: 5.5, d: 5, h: 9, rot: 0.3, tier: 'mid', roof: 'flat', balcony: true });
  addBuilding({ x: -24, z: -29, w: 4.5, d: 4, h: 5.5, rot: 0.2, tier: 'house', roof: 'pitched' });
  addBuilding({ x: -9, z: -29, w: 4.5, d: 4, h: 5, rot: -0.2, tier: 'house', roof: 'pyramid' });
}

/* ============================================================
   LANDMARKS
   ============================================================ */
function registerLandmark(id, group) { group.userData.landmarkId = id; clickableGroups.push(group); }

// ---- Jiefangbei monument & plaza ----
{
  const g = new THREE.Group(); scene.add(g);
  const py = terrainHeight(-1, 0);
  const plaza = new THREE.Mesh(new THREE.CircleGeometry(7.4, 36), paveMat);
  plaza.rotation.x = -Math.PI / 2; plaza.position.set(-1, py + 0.32, 0); plaza.receiveShadow = true; g.add(plaza);
  [5.4, 3.4].forEach((r, i) => {
    const ring = new THREE.Mesh(new THREE.RingGeometry(r - 0.22, r + 0.22, 40), i ? MAT.gold : std(0x8a7a5e, 1));
    ring.rotation.x = -Math.PI / 2; ring.position.set(-1, py + 0.35 + i * 0.01, 0); g.add(ring);
  });
  const mon = new THREE.Group(); mon.position.set(-1, py + 0.3, 0); g.add(mon);
  B(mon, std(0xd8cfbc, 0.9), 4.6, 1.1, 4.6, 0, 0.55, 0).castShadow = true;
  B(mon, std(0xe6ddc9, 0.85), 3.4, 0.8, 3.4, 0, 1.45, 0);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.95, 10.5, 4, 1), std(0xefe7d3, 0.8));
  shaft.rotation.y = Math.PI / 4; shaft.position.y = 1.8 + 5.25; shaft.castShadow = true; mon.add(shaft);
  B(mon, std(0xe6ddc9, 0.85), 3.3, 3.1, 3.3, 0, 8.6, 0).castShadow = true;
  const clockTex = clockTexture();
  const clockMat = new THREE.MeshStandardMaterial({ map: clockTex, emissiveMap: clockTex, emissive: 0xffdf9e, emissiveIntensity: 0.25, roughness: 0.6 });
  clockMat.userData.factor = 0.5; signMats.push(clockMat);
  [[0, 1.68, 0], [0, -1.68, Math.PI], [1.68, 0, Math.PI / 2], [-1.68, 0, -Math.PI / 2]].forEach(([cx, cz, ry]) => {
    const f = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 2.1), clockMat);
    f.position.set(cx === 0 ? 0 : cx, 8.6, cz === 0 ? 0 : cz); f.rotation.y = ry; mon.add(f);
  });
  const spire = new THREE.Mesh(cone4, std(0x54606e, 0.8));
  spire.scale.set(2.1, 3.6, 2.1); spire.rotation.y = Math.PI / 4; spire.position.y = 11.9; spire.castShadow = true; mon.add(spire);
  SP(mon, MAT.gold, 0.22, 0.22, 0.22, 0, 13.9, 0, true);
  CY(mon, MAT.steelDark, 0.04, 1.6, 0, 14.6, 0, unitCyl6);
  // flagpole with waving flag
  const poleX = 5.6, poleZ = 4.6;
  CY(g, MAT.steel, 0.07, 7.5, -1 + poleX, py + 3.9, poleZ, unitCyl6);
  const flagGeo = new THREE.PlaneGeometry(2.5, 1.65, 14, 8);
  const flag = new THREE.Mesh(flagGeo, new THREE.MeshStandardMaterial({ map: flagTexture(), side: THREE.DoubleSide, roughness: 0.9 }));
  flag.position.set(-1 + poleX + 1.28, py + 6.9, poleZ);
  flag.castShadow = true;
  g.add(flag);
  const flagBase = flagGeo.attributes.position.array.slice();
  updaters.push((dt, t) => {
    const p = flagGeo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = flagBase[i * 3];
      p.setZ(i, Math.sin(x * 2.6 - t * 6.5) * 0.13 * ((x + 1.25) / 2.5));
    }
    p.needsUpdate = true;
    flag.rotation.y = Math.sin(t * 0.4) * 0.25;
  });
  // flower beds
  [[4.8, -3.4], [-5.2, 3.6]].forEach(([fx, fz]) => {
    const bed = CY(g, std(0x5d4630, 1), 1.7, 0.5, -1 + fx, py + 0.5, fz);
    bed.receiveShadow = true;
    for (let i = 0; i < 22; i++) {
      const a = rand(Math.PI * 2), r = rand(1.35);
      SP(g, std(pick([0xe4573d, 0xf2b84b, 0xe88bb0, 0xf4ead8]), 0.8), 0.13, 0.13, 0.13, -1 + fx + Math.cos(a) * r, py + 0.85, fz + Math.sin(a) * r, true);
    }
  });
  registerLandmark('jiefangbei', g);
}

// ---- Hongyadong cliff complex ----
const hongOpts = {};
{
  const g = new THREE.Group(); scene.add(g);
  const tiers = 6;
  // rock cliff behind
  for (let i = 0; i < 7; i++) {
    const rx = 4 + i * 3.1 + rand(-0.7, 0.7);
    const rock = new THREE.Mesh(new THREE.ConeGeometry(1, 1, 5), i % 2 ? MAT.rock : std(0x665a4c, 1));
    rock.scale.set(rand(3.4, 5), rand(11, 15), rand(2.4, 3.4));
    rock.position.set(rx, 4.5, -7.5 + rand(-0.8, 0.8));
    rock.rotation.set(rand(-0.12, 0.12), rand(Math.PI), rand(-0.1, 0.1));
    rock.castShadow = true; rock.receiveShadow = true;
    g.add(rock);
  }
  // ivy patches on the cliff
  for (let i = 0; i < 12; i++) SP(g, std(0x4f7d44, 1), rand(0.9, 1.8), rand(0.6, 1.1), 0.5, rand(4, 22), rand(2, 11), -9.5 + rand(1.5), true);

  const tierInfo = [];
  for (let i = 0; i < tiers; i++) {
    const baseY = 0.7 + i * 2.05 - 1.1;
    const zFront = -17.6 + i * 1.5;
    const xs = [7.2, 12.6, 18.2];
    tierInfo.push({ baseY, zFront });
    xs.forEach((bx, bi) => {
      const w = bi === 1 ? 6.2 : 5.2;
      addBuilding({
        x: bx + rand(-0.2, 0.2), z: zFront + 2.4, w, d: 4.8, h: 5.0 + (i % 2) * 0.5,
        rot: Math.PI + rand(-0.03, 0.03), tier: 'house', roof: 'pyramid', base: baseY, parent: g, balcony: true,
      });
    });
    // terrace railing + lantern string along the front edge
    const ty = baseY + 3.1;
    B(g, MAT.woodDark, 19.5, 0.16, 0.7, 12.7, ty, zFront - 0.15);
    B(g, MAT.woodDark, 19.5, 0.55, 0.1, 12.7, ty + 0.3, zFront - 0.45);
    const lg = new THREE.Group(); lg.position.set(12.7, ty + 0.55, zFront - 0.55); g.add(lg);
    let prev = null;
    for (let lx = -9.4; lx <= 9.5; lx += 1.35) {
      const sag = -Math.abs(Math.sin(lx * 1.4)) * 0.28;
      const p = V3(lx, sag, 0);
      if (prev) beam(lg, prev, p, 0.025, MAT.black, unitCyl6);
      SP(lg, (Math.round(lx * 10) % 2 === 0) ? lanternMat : lanternMat2, 0.21, 0.25, 0.21, lx, sag - 0.24, 0, true);
      prev = p;
    }
    sway(lg, 0.02, 0.8);
  }
  // main vertical sign (east end)
  const vs = new THREE.Group(); vs.position.set(21.6, 7.5, -14.2); vs.rotation.y = Math.PI + 0.35; g.add(vs);
  B(vs, std(0x6e1a12, 0.7), 1.9, 9.5, 0.3, 0, 0, 0).castShadow = true;
  signMesh(vs, '洪崖洞', 1.7, 9.1, { bg: '#7a1f16', fg: '#ffd98a', w: 170, h: 768, vertical: true, factor: 1.7 }, 0, 0, 0.17).rotation.y = Math.PI;
  // top horizontal sign
  signMesh(g, '洪崖洞', 7.5, 1.7, { bg: '#7a1f16', fg: '#ffd98a', w: 640, h: 150, sub: 'HONGYADONG · 吊脚楼群', factor: 1.6 }, 12.7, 13.6, -7.2, Math.PI);
  // neon signs
  signMesh(g, '火锅', 2.6, 1.15, { bg: '#3d0f1e', fg: '#ff7ab0', factor: 1.9 }, 6.4, 6.4, -12.6, Math.PI);
  signMesh(g, '江湖小面', 3.4, 1.15, { bg: '#0f2b33', fg: '#7ce8ff', factor: 1.8 }, 15.5, 9.2, -10.4, Math.PI);
  signMesh(g, '老灶', 2.2, 1.15, { bg: '#33160a', fg: '#ffb45c', factor: 1.8 }, 19.6, 4.6, -15.6, Math.PI);
  // glass elevator on the east flank
  const elev = new THREE.Group(); elev.position.set(22.8, 0, -12.5); g.add(elev);
  [[-0.85, -0.85], [0.85, -0.85], [-0.85, 0.85], [0.85, 0.85]].forEach(([ex, ez]) => CY(elev, MAT.steel, 0.09, 13.5, ex, 6.75, ez, unitCyl6));
  const shaftGlass = B(elev, new THREE.MeshStandardMaterial({ color: 0x9fd4e0, transparent: true, opacity: 0.28, roughness: 0.15, metalness: 0.2 }), 1.5, 13, 1.5, 0, 6.8, 0);
  shaftGlass.castShadow = false;
  B(elev, MAT.steelDark, 2.1, 0.9, 2.1, 0, 13.8, 0);
  const cabin = new THREE.Group(); elev.add(cabin);
  B(cabin, std(0xd8542e, 0.5, 0.2), 1.3, 2.2, 1.3, 0, 1.1, 0);
  B(cabin, vehicleGlassMat, 1.36, 0.8, 1.36, 0, 1.55, 0);
  SP(cabin, lampMat, 0.12, 0.12, 0.12, 0, 2.35, 0, true);
  updaters.push((dt, t) => {
    const ph = (t * 0.045) % 1;
    const p = ph < 0.5 ? sstep(0, 1, ph * 2) : 1 - sstep(0, 1, (ph - 0.5) * 2);
    cabin.position.y = lerp(0.9, 10.6, p);
  });
  // waterfall at the west end
  const wfTex = streakTexture();
  const wf = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 7.5), new THREE.MeshBasicMaterial({ map: wfTex, transparent: true, opacity: 0.75, depthWrite: false, color: 0xd6eef8, side: THREE.DoubleSide }));
  wf.position.set(3.1, 4.6, -15.9); wf.rotation.y = Math.PI; g.add(wf);
  const pool = new THREE.Mesh(new THREE.CircleGeometry(2.1, 20), new THREE.MeshStandardMaterial({ color: 0x3d8b8f, roughness: 0.2, transparent: true, opacity: 0.9 }));
  pool.rotation.x = -Math.PI / 2; pool.position.set(3.1, 0.72, -16.4); g.add(pool);
  const foam = new THREE.Mesh(new THREE.RingGeometry(0.7, 1.25, 20), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45, depthWrite: false }));
  foam.rotation.x = -Math.PI / 2; foam.position.set(3.1, 0.78, -16.4); g.add(foam);
  updaters.push((dt, t) => {
    wfTex.offset.y = (wfTex.offset.y - dt * 0.85) % 1;
    const s = 1 + Math.sin(t * 3.2) * 0.14;
    foam.scale.set(s, s, 1);
    foam.material.opacity = 0.38 + Math.sin(t * 3.2) * 0.1;
  });
  hongOpts.group = g;
  registerLandmark('hongyadong', g);
}

// ---- Qiansimen Jialing River Bridge ----
function buildBridge({ id, pts, width, pylons = [], arch = false, archColor = 0xd8542e, name = null }) {
  const g = new THREE.Group(); scene.add(g);
  const curve = pathCurve(pts, false, 0, true);
  ribbon(curve, width + 1.2, deckSideMat, { yOff: -0.55 });
  ribbon(curve, width, roadMat);
  const len = curve.getLength();
  const segN = Math.floor(len / 2.4);
  const lightMats = arch ? [] : [0, 1, 2].map(() => {
    const m = new THREE.MeshStandardMaterial({ color: 0x222222, emissive: 0xffffff, emissiveIntensity: 1.2, roughness: 0.4 });
    bridgeLightMats.push(m); return m;
  });
  let li = 0;
  for (let i = 0; i <= segN; i++) {
    const u = i / segN;
    const p = curve.getPointAt(u), t = curve.getTangentAt(u);
    const side = V3(-t.z, 0, t.x).normalize();
    [-1, 1].forEach(s => {
      const bp = p.clone().addScaledVector(side, s * (width / 2 + 0.25));
      const bar = B(g, MAT.concrete, 0.34, 0.95, len / segN + 0.15, bp.x, bp.y + 0.5, bp.z);
      bar.rotation.y = Math.atan2(t.x, t.z);
      if (i % 2 === 0) {
        if (arch) SP(g, lampMat, 0.13, 0.13, 0.13, bp.x, bp.y + 1.25, bp.z, true);
        else SP(g, lightMats[li++ % 3], 0.14, 0.14, 0.14, bp.x, bp.y + 1.08, bp.z, true);
      }
    });
    if (i % 4 === 0 && i > 0 && i < segN) {
      const lp = p.clone().addScaledVector(side, width / 2 + 0.25);
      CY(g, MAT.steelDark, 0.06, 3.4, lp.x, lp.y + 1.7, lp.z, unitCyl6);
      SP(g, lampMat, 0.16, 0.16, 0.16, lp.x - side.x * 0.7, lp.y + 3.4, lp.z - side.z * 0.7, true);
    }
  }
  // piers
  [0.18, 0.5, 0.82].forEach(u => {
    const p = curve.getPointAt(u);
    CY(g, MAT.concreteDark, 1.15, p.y + 1.6, p.x, (p.y - 1.6) / 2 + 0.4, p.z, unitCyl).castShadow = true;
    B(g, MAT.concreteDark, width + 1.6, 0.8, 2.2, p.x, p.y - 0.95, p.z).rotation.y = Math.atan2(curve.getTangentAt(u).x, curve.getTangentAt(u).z);
  });
  if (arch) {
    const a = pts[0], b = pts[pts.length - 1];
    const mid = V3((a[0] + b[0]) / 2, Math.max(a[1], b[1]) + 6.5, (a[2] + b[2]) / 2);
    [-1, 1].forEach(s => {
      const off = s * (width / 2 - 0.4);
      const ac = new THREE.CatmullRomCurve3([
        V3(a[0] + off, a[1] - 7.5, a[2]), V3(lerp(a[0], mid.x, 0.5) + off, mid.y - 2.6, lerp(a[2], mid.z, 0.5)), V3(mid.x + off, mid.y, mid.z),
        V3(lerp(mid.x, b[0], 0.5) + off, mid.y - 2.6, lerp(mid.z, b[2], 0.5)), V3(b[0] + off, b[1] - 7.5, b[2]),
      ]);
      const tube = new THREE.Mesh(new THREE.TubeGeometry(ac, 36, 0.38, 8), std(archColor, 0.5, 0.3));
      tube.castShadow = true; g.add(tube);
      for (let i = 1; i < 8; i++) {
        const u = i / 8, ap = ac.getPointAt(u), dp = curve.getPointAt(u);
        beam(g, V3(ap.x, ap.y - 0.2, ap.z), V3(dp.x + off, dp.y + 0.4, dp.z), 0.05, MAT.steel, unitCyl6);
      }
    });
  }
  pylons.forEach(u => {
    const p = curve.getPointAt(u), t = curve.getTangentAt(u);
    const side = V3(-t.z, 0, t.x).normalize();
    const topY = p.y + 15.5;
    const topC = V3(p.x, topY, p.z);
    [-1, 1].forEach(s => {
      const foot = p.clone().addScaledVector(side, s * 3.1); foot.y = p.y - 0.3;
      const leg = beam(g, foot, topC.clone().addScaledVector(side, s * 0.5), 0.42, MAT.white);
      leg.castShadow = true;
      [-0.1, -0.02, 0.06, 0.14, 0.22].forEach(du => {
        const eu = u + du; if (eu < 0.02 || eu > 0.98) return;
        const dp = curve.getPointAt(eu);
        const ep = dp.clone().addScaledVector(side, s * (width / 2 - 0.2)); ep.y += 0.8;
        beam(g, topC.clone().addScaledVector(side, s * 0.5), ep, 0.045, MAT.steel, unitCyl6);
      });
    });
    const crossY = p.y + 3.4;
    beam(g, p.clone().addScaledVector(side, -2.6).setY(crossY), p.clone().addScaledVector(side, 2.6).setY(crossY), 0.3, MAT.white);
    SP(g, beaconMat, 0.2, 0.2, 0.2, topC.x, topY + 0.5, topC.z, true);
    if (name) signMesh(g, name, 5.2, 1.1, { bg: '#2b3a4a', fg: '#eaf2f8', factor: 1.2 }, p.x + side.x * 3.4, crossY + 0.4, p.z + side.z * 3.4, Math.atan2(side.x, side.z));
  });
  if (id) registerLandmark(id, g);
  return { group: g, curve };
}
const qiansimen = buildBridge({
  id: 'qiansimen', width: 7.6, pylons: [0.36, 0.64], name: '千厮门大桥',
  pts: [[15, 10.7, -6], [21, 10.1, -13], [27, 9.5, -20], [32, 8.9, -26], [36, 8.3, -32]],
});
bridgeCurveQ = qiansimen.curve;
const southBridge = buildBridge({
  id: null, width: 6.8, arch: true, archColor: 0xc94f30,
  pts: [[-18, 9.7, 11], [-18, 9.3, 18], [-18, 9.1, 24], [-18, 9.3, 29]],
});
bridgeCurveS = southBridge.curve;

// ---- Jialing River Cableway ----
let cableLaneA, cableLaneB;
{
  const g = new THREE.Group(); scene.add(g);
  const sBase = terrainHeight(-16, -13), nBase = terrainHeight(-16, -28);
  const topA = V3(-16, sBase + 10.5, -14.5), topB = V3(-16, nBase + 12.5, -27.5);
  // stations
  const stS = new THREE.Group(); stS.position.set(-16, sBase, -10.5); g.add(stS);
  B(stS, std(0xb8c4c9, 0.6), 8.5, 4.2, 5.5, 0, 2.1, 0).castShadow = true;
  B(stS, MAT.roofTop, 9, 0.5, 6, 0, 4.4, 0);
  signMesh(stS, '嘉陵江索道', 7.6, 1.5, { bg: '#27506e', fg: '#dff2ff', factor: 1.4 }, 0, 3.4, -2.78, Math.PI);
  const stN = new THREE.Group(); stN.position.set(-16, nBase, -30.5); g.add(stN);
  B(stN, std(0xb8c4c9, 0.6), 8, 4, 5, 0, 2, 0).castShadow = true;
  B(stN, MAT.roofTop, 8.5, 0.5, 5.5, 0, 4.2, 0);
  signMesh(stN, '嘉陵江索道', 7.2, 1.45, { bg: '#27506e', fg: '#dff2ff', factor: 1.4 }, 0, 3.2, 2.53, 0);
  // towers
  const tower = (top, baseY, bz) => {
    const tg = new THREE.Group(); g.add(tg);
    [[-1.7, -1.7], [1.7, -1.7], [-1.7, 1.7], [1.7, 1.7]].forEach(([lx, lz]) => {
      beam(tg, V3(top.x + lx, baseY - 0.5, bz + lz), V3(top.x + lx * 0.42, top.y, top.z + lz * 0.42), 0.17, MAT.steel);
    });
    for (let lv = 1; lv <= 3; lv++) {
      const f = lv / 4, yy = lerp(baseY, top.y, f), spread = lerp(1.7, 0.72, f);
      beam(tg, V3(top.x - spread, yy, top.z - spread), V3(top.x + spread, yy, top.z + spread), 0.08, MAT.steelDark, unitCyl6);
      beam(tg, V3(top.x + spread, yy, top.z - spread), V3(top.x - spread, yy, top.z + spread), 0.08, MAT.steelDark, unitCyl6);
    }
    B(tg, MAT.steelDark, 5.6, 0.55, 1.1, top.x, top.y + 0.25, top.z);
    return tg;
  };
  tower(topA, sBase, -14.5); tower(topB, nBase, -27.5);
  const sagCurve = (ox) => {
    const pts = [];
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      pts.push(V3(lerp(topA.x, topB.x, t) + ox, lerp(topA.y, topB.y, t) - Math.sin(Math.PI * t) * 2.1, lerp(topA.z, topB.z, t)));
    }
    return new THREE.CatmullRomCurve3(pts, false, 'centripetal');
  };
  cableLaneA = sagCurve(-1.15); cableLaneB = sagCurve(1.15);
  [cableLaneA, cableLaneB].forEach(c => {
    const tube = new THREE.Mesh(new THREE.TubeGeometry(c, 48, 0.055, 5), MAT.black);
    g.add(tube);
  });
  registerLandmark('cableway', g);
}

// ---- Liziba: monorail through a building ----
let monorailCurve, lizibaBaseY;
{
  const g = new THREE.Group(); scene.add(g);
  lizibaBaseY = terrainHeight(-33, -13);
  const H = 21, W = 20, D = 9, tunB = 6.2, tunT = 10.4, tunHW = 2.4;
  const bld = new THREE.Group(); bld.position.set(-33, lizibaBaseY, -13); g.add(bld);
  const fac = FACADES.beige;
  const mats = [fac, fac, MAT.roofTop, MAT.roofTop, fac, fac];
  const seg = (w, h, x, y) => { const m = B(bld, mats, w, h, D, x, y, 0); m.castShadow = true; m.receiveShadow = true; return m; };
  const sideW = (W / 2 - tunHW);
  seg(sideW, H, -(tunHW + sideW / 2), H / 2);
  seg(sideW, H, (tunHW + sideW / 2), H / 2);
  seg(tunHW * 2, tunB, 0, tunB / 2);
  seg(tunHW * 2, H - tunT, 0, tunT + (H - tunT) / 2);
  B(bld, MAT.roofTop, W + 0.4, 0.5, D + 0.4, 0, H + 0.2, 0);
  CY(bld, MAT.concreteDark, 1.1, 1.8, -6, H + 1.2, -2);
  // tunnel lining + mouths
  const linMat = std(0x4c4a48, 0.95);
  B(bld, linMat, 0.25, tunT - tunB, D, -tunHW - 0.1, (tunB + tunT) / 2, 0);
  B(bld, linMat, 0.25, tunT - tunB, D, tunHW + 0.1, (tunB + tunT) / 2, 0);
  B(bld, linMat, tunHW * 2 + 0.4, 0.3, D, 0, tunT + 0.12, 0);
  B(bld, linMat, tunHW * 2 + 0.4, 0.3, D, 0, tunB - 0.12, 0);
  const mouth = (zside) => {
    const mz = zside * (D / 2 + 0.06);
    B(bld, std(0x2e7d6b, 0.5, 0.3), 0.5, tunT - tunB + 0.6, 0.18, -tunHW - 0.25, (tunB + tunT) / 2, mz);
    B(bld, std(0x2e7d6b, 0.5, 0.3), 0.5, tunT - tunB + 0.6, 0.18, tunHW + 0.25, (tunB + tunT) / 2, mz);
    B(bld, std(0x2e7d6b, 0.5, 0.3), tunHW * 2 + 1, 0.55, 0.18, 0, tunT + 0.28, mz);
  };
  mouth(1); mouth(-1);
  signMesh(bld, '李子坝站', 5.4, 1.25, { bg: '#1f6b57', fg: '#ffffff', factor: 1.5 }, 0, tunT + 1.45, D / 2 + 0.12, 0);
  signMesh(bld, '轻轨穿楼', 4.6, 1.25, { bg: '#7a1f16', fg: '#ffd98a', factor: 1.5 }, 0, tunT + 1.45, -D / 2 - 0.12, Math.PI);
  // tunnel ceiling light strip
  B(bld, lampMat, 0.35, 0.12, D - 0.6, 0, tunT - 0.35, 0);
  // balconies on the side slabs
  for (let f = 1; f < 7; f++) {
    [1, -1].forEach(s => {
      const by = 2 + f * 2.7;
      B(bld, MAT.concreteDark, 6.4, 0.14, 0.7, s * (tunHW + sideW / 2), by, D / 2 + 0.35);
      B(bld, MAT.concreteDark, 6.4, 0.14, 0.7, s * (tunHW + sideW / 2), by, -D / 2 - 0.35);
    });
  }
  occupied.push({ x: -33, z: -13, r: 11 });
  // track loop
  const TY = lizibaBaseY + 8.15;
  monorailCurve = new THREE.CatmullRomCurve3([
    V3(-33, TY, -24), V3(-33, TY, -18), V3(-33, TY, -13), V3(-33, TY, -8), V3(-33, TY, -3),
    V3(-31, TY - 0.2, 2), V3(-36, TY - 0.5, 5), V3(-42, TY - 0.7, 2), V3(-44, TY - 0.7, -4),
    V3(-42, TY - 0.5, -12), V3(-38, TY - 0.2, -19), V3(-34, TY, -23),
  ], true, 'centripetal');
  const tLen = monorailCurve.getLength();
  const tSegs = 84;
  for (let i = 0; i < tSegs; i++) {
    const a = monorailCurve.getPointAt(i / tSegs), b = monorailCurve.getPointAt((i + 1) / tSegs);
    slabBetween(g, a.clone().setY(a.y - 0.62), b.clone().setY(b.y - 0.62), 2.7, 0.75, MAT.concrete);
    if (i % 7 === 0) {
      const inTunnel = Math.abs(a.x + 33) < 3 && a.z > -18 && a.z < -8;
      if (!inTunnel) {
        const gy = Math.max(terrainHeight(a.x, a.z), 0.2);
        CY(g, MAT.concreteDark, 0.55, a.y - 0.9 - gy + 1, a.x, (a.y - 0.9 + gy - 1) / 2 + 0.5, a.z);
      }
    }
  }
  ribbon(monorailCurve, 0.7, MAT.black, { closed: true, yOff: -0.18 });
  // viewing platform south of the tower (where people photograph the train)
  const vpY = terrainHeight(-33, -4);
  B(g, paveMat, 9, 0.35, 4, -33, vpY + 0.1, -4);
  signMesh(g, '最佳拍摄点', 4.6, 1.1, { bg: '#27506e', fg: '#ffffff', factor: 1.1 }, -37.2, vpY + 1.7, -4, Math.PI / 2);
  B(g, MAT.woodDark, 0.18, 2.2, 0.18, -37.2, vpY + 1, -5.6);
  B(g, MAT.woodDark, 0.18, 2.2, 0.18, -37.2, vpY + 1, -2.4);
  registerLandmark('liziba', g);
}

// ---- Raffles City crystal towers (east tip) ----
{
  const g = new THREE.Group(); scene.add(g);
  const towers = [[22, 1.5, 25], [25.2, -3.2, 28], [19.8, 4.6, 21]];
  const tops = [];
  towers.forEach(([x, z, h]) => {
    const by = terrainHeight(x, z) - 0.4;
    const t = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 1, 1, 18), FACADES.glass);
    t.scale.set(3.6, h, 2.7);
    t.position.set(x, by + h / 2, z);
    t.rotation.y = Math.atan2(x - 20, z);
    t.castShadow = true; t.receiveShadow = true;
    g.add(t);
    tops.push(V3(x, by + h - 2.5, z));
    occupied.push({ x, z, r: 4 });
  });
  const mid = tops[0].clone().lerp(tops[1], 0.5);
  const skyB = B(g, FACADES.glassDark, 2.4, 1.7, tops[0].distanceTo(tops[1]) + 3, mid.x, mid.y, mid.z);
  skyB.lookAt(tops[1].x, mid.y, tops[1].z);
  skyB.castShadow = true;
  const podY = Math.min(terrainHeight(22, 1), terrainHeight(25.2, -3.2));
  B(g, std(0x9db4c2, 0.6), 13, 2.2, 9, 22.5, podY + 1.1, 0.6, 0.4).castShadow = true;
  registerLandmark('raffles', g);
}

// ---- Nan'an hilltop pavilion ----
{
  const x = -20, z = 33, y = terrainHeight(x, z);
  const g = new THREE.Group(); g.position.set(x, y, z); scene.add(g);
  CY(g, paveMat, 3.4, 0.4, 0, 0.2, 0);
  [[-1.5, -1.5], [1.5, -1.5], [-1.5, 1.5], [1.5, 1.5]].forEach(([px, pz]) => CY(g, std(0xb3452e, 0.8), 0.16, 3, px, 1.9, pz, unitCyl6));
  const roof = new THREE.Mesh(cone4, std(0x3f6d5a, 0.8));
  roof.scale.set(4.6, 1.7, 4.6); roof.rotation.y = Math.PI / 4; roof.position.y = 4.2; roof.castShadow = true; g.add(roof);
  const roof2 = new THREE.Mesh(cone4, std(0x3f6d5a, 0.8));
  roof2.scale.set(2.7, 1.2, 2.7); roof2.rotation.y = Math.PI / 4; roof2.position.y = 5.4; roof2.castShadow = true; g.add(roof2);
  SP(g, MAT.gold, 0.17, 0.17, 0.17, 0, 6.15, 0, true);
  signMesh(g, '南山一棵树', 3.6, 0.95, { bg: '#274d3e', fg: '#ffd98a', factor: 1.2 }, 0, 3.1, 1.62, 0);
}

/* ============================================================
   NATURE — trees, bamboo, shrubs
   ============================================================ */
const canopyMats = [std(0x5d8a4a, 1), std(0x6fa055, 1), std(0x4c7a42, 1), std(0x7fae5f, 1)];
const pineMats = [std(0x3e6440, 1), std(0x2f5138, 1)];
const trunkGeo = new THREE.CylinderGeometry(0.55, 1, 1, 7); trunkGeo.translate(0, 0.5, 0);
function banyan(parent, x, z, s = 1) {
  const y = terrainHeight(x, z);
  const g = new THREE.Group(); g.position.set(x, y - 0.1, z); parent.add(g);
  const th = rand(2.2, 3.2) * s;
  const trunk = new THREE.Mesh(trunkGeo, MAT.trunk);
  trunk.scale.set(0.42 * s, th, 0.42 * s); trunk.castShadow = true; g.add(trunk);
  for (let i = 0; i < 3; i++) {
    const a = rand(Math.PI * 2);
    beam(g, V3(0, th * 0.7, 0), V3(Math.cos(a) * rand(0.8, 1.5) * s, th + rand(0.3, 0.7) * s, Math.sin(a) * rand(0.8, 1.5) * s), 0.11 * s, MAT.trunk, unitCyl6);
  }
  const can = new THREE.Group(); can.position.y = th; g.add(can);
  const cm = pick(canopyMats);
  const nb = 3;
  for (let i = 0; i < nb; i++) {
    const a = (i / nb) * Math.PI * 2 + rand(0.6);
    const b = SP(can, cm, rand(1.4, 2.2) * s, rand(0.8, 1.2) * s, rand(1.4, 2.2) * s, Math.cos(a) * rand(0.4, 1.3) * s, rand(0.5, 1.3) * s, Math.sin(a) * rand(0.4, 1.3) * s, true);
    b.castShadow = true;
  }
  SP(can, cm, 1.9 * s, 1.15 * s, 1.9 * s, 0, 1.25 * s, 0, true).castShadow = true;
  sway(can, 0.035, rand(0.7, 1.2));
  return g;
}
function pine(parent, x, z, s = 1) {
  const y = terrainHeight(x, z);
  const g = new THREE.Group(); g.position.set(x, y - 0.1, z); g.rotation.z = rand(-0.07, 0.07); parent.add(g);
  const th = rand(3.2, 4.4) * s;
  const trunk = new THREE.Mesh(trunkGeo, MAT.trunk);
  trunk.scale.set(0.3 * s, th, 0.3 * s); trunk.castShadow = true; g.add(trunk);
  const can = new THREE.Group(); can.position.y = th * 0.45; g.add(can);
  const cm = pick(pineMats);
  for (let i = 0; i < 3; i++) {
    const cone = new THREE.Mesh(coneRound, cm);
    cone.scale.set((2 - i * 0.45) * s, 1.1 * s, (2 - i * 0.45) * s);
    cone.position.y = i * 1.05 * s;
    cone.castShadow = true;
    can.add(cone);
  }
  sway(can, 0.025, rand(0.8, 1.3));
  return g;
}
function bamboo(parent, x, z, s = 1) {
  const y = terrainHeight(x, z);
  const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g);
  const stalkMat = std(0x7d9b52, 0.9), leafMat = std(0x5d8a44, 1);
  for (let i = 0; i < 6; i++) {
    const ox = rand(-0.5, 0.5), oz = rand(-0.5, 0.5), hh = rand(3.4, 5) * s;
    CY(g, stalkMat, 0.07, hh, ox, hh / 2, oz, unitCyl6);
    const leaf = new THREE.Mesh(coneRound, leafMat);
    leaf.scale.set(0.75 * s, 1.7 * s, 0.75 * s);
    leaf.position.set(ox, hh - 0.5, oz);
    g.add(leaf);
  }
  sway(g, 0.05, 1.4);
  return g;
}
{
  const nature = new THREE.Group(); scene.add(nature);
  // scattered trees with rejection against buildings & roads (approx via occupied + urban mask)
  let placed = 0, tries = 0;
  while (placed < 62 && tries < 900) {
    tries++;
    const x = rand(-58, 58), z = rand(-42, 42);
    const y = terrainHeight(x, z);
    if (y < 1.3 || y > 13) continue;
    if (urbanMask(x, z) > 0.55) continue;
    if (!scatterOK(x, z, 1.4)) continue;
    const e = 1.6, slope = Math.hypot(terrainHeight(x + e, z) - terrainHeight(x - e, z), terrainHeight(x, z + e) - terrainHeight(x, z - e)) / (2 * e);
    if (slope > 1.1) continue;
    const r = rng();
    if (r < 0.55) banyan(nature, x, z, rand(0.8, 1.35));
    else if (r < 0.8) pine(nature, x, z, rand(0.85, 1.3));
    else bamboo(nature, x, z, rand(0.9, 1.2));
    occupied.push({ x, z, r: 1.5 });
    placed++;
  }
  // avenue rows
  for (let x = -20; x <= 22; x += 7.5) { banyan(nature, x + rand(-0.4, 0.4), -20.2 + rand(-0.3, 0.3), 0.8); }
  for (let x = 17; x <= 52; x += 7.5) { banyan(nature, x, -23.8, 0.8); }
  for (let x = -26; x <= 20; x += 8) { if (terrainHeight(x, 20.4) > 1) banyan(nature, x, 20.4, 0.75); }
  // Nan'an hill pines
  for (let i = 0; i < 12; i++) pine(nature, -20 + rand(-9, 9), 33 + rand(-5, 5), rand(0.9, 1.5));
  // west tip park + bamboo by the water
  banyan(nature, -38, 6, 1.4); banyan(nature, -41, 1, 1.1); pine(nature, -35, 9, 1.2);
  bamboo(nature, -30, 20.5, 1.1); bamboo(nature, 12, -20.5, 1); bamboo(nature, 30, 18, 1.2); bamboo(nature, -44, -13, 1);
  // plaza planters
  [[3.8, -4.8], [-5.8, -4.2]].forEach(([x, z]) => banyan(nature, -1 + x, z, 0.8));
  // shrubs near buildings
  for (let i = 0; i < 34; i++) {
    const o = pick(occupied);
    if (!o || o.r > 6) continue;
    const x = o.x + rand(-1, 1) * (o.r + 1), z = o.z + rand(-1, 1) * (o.r + 1);
    const y = terrainHeight(x, z);
    if (y < 0.8) continue;
    SP(nature, pick(canopyMats), rand(0.5, 0.9), rand(0.35, 0.55), rand(0.5, 0.9), x, y + 0.35, z, true);
  }
}

/* ============================================================
   STREET FURNITURE & PROPS
   ============================================================ */
function lampPost(parent, x, y, z, armDir = null) {
  const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g);
  CY(g, MAT.steelDark, 0.07, 3.6, 0, 1.8, 0, unitCyl6);
  if (armDir) {
    const a = V3(0, 3.55, 0), b = V3(armDir[0] * 0.95, 3.75, armDir[1] * 0.95);
    beam(g, a, b, 0.05, MAT.steelDark, unitCyl6);
    SP(g, lampMat, 0.17, 0.17, 0.17, b.x, b.y - 0.08, b.z, true);
  } else {
    SP(g, lampMat, 0.19, 0.19, 0.19, 0, 3.7, 0, true);
  }
  return g;
}
{
  const props = new THREE.Group(); scene.add(props);
  const along = (curve, width, step, sides = [-1, 1]) => {
    const len = curve.getLength();
    const n = Math.floor(len / step);
    for (let i = 1; i < n; i++) {
      const u = i / n;
      const p = curve.getPointAt(u), t = curve.getTangentAt(u);
      const side = V3(-t.z, 0, t.x).normalize();
      const s = sides[i % sides.length];
      const lp = p.clone().addScaledVector(side, s * (width / 2 + 0.5));
      lampPost(props, lp.x, Math.max(lp.y - 0.2, terrainHeight(lp.x, lp.z)), lp.z, [-side.x * s, -side.z * s]);
    }
  };
  along(cbdLoopCurve, 4.6, 11);
  along(northShoreCurve, 3.8, 9);
  along(jiangbeiCurve, 4.2, 10);
  along(southShoreCurve, 3.8, 10);
  [[-6.5, -5], [4.5, 5], [-6, 4], [5, -5]].forEach(([x, z]) => lampPost(props, x, terrainHeight(x, z) + 0.3, z));
  // benches facing the water
  const benchAt = (x, z, ry) => {
    const y = terrainHeight(x, z);
    const g = new THREE.Group(); g.position.set(x, y + 0.15, z); g.rotation.y = ry; props.add(g);
    B(g, MAT.woodMid, 1.9, 0.12, 0.55, 0, 0.5, 0);
    B(g, MAT.woodMid, 1.9, 0.5, 0.1, 0, 0.85, -0.28);
    B(g, MAT.steelDark, 0.14, 0.5, 0.5, -0.8, 0.25, 0);
    B(g, MAT.steelDark, 0.14, 0.5, 0.5, 0.8, 0.25, 0);
    CY(g, std(0x3e6b3a, 0.8), 0.3, 0.85, 1.5, 0.42, 0.3, unitCyl6);
    return g;
  };
  benchAt(-14, -19.6, Math.PI); benchAt(6, -19.7, Math.PI); benchAt(18, -19.3, Math.PI);
  benchAt(-8, 20, 0); benchAt(12, 19.4, 0);
  benchAt(30, -23.6, Math.PI);
  // bus stop
  {
    const g = new THREE.Group(); g.position.set(-4, terrainHeight(-4, -18.6) + 0.15, -18.6); g.rotation.y = Math.PI; props.add(g);
    [[-1.8, -0.5], [1.8, -0.5], [-1.8, 0.5], [1.8, 0.5]].forEach(([px, pz]) => CY(g, MAT.steel, 0.06, 2.6, px, 1.3, pz, unitCyl6));
    const roof = B(g, std(0x2e7d6b, 0.5, 0.3), 4.4, 0.14, 1.7, 0, 2.7, 0); roof.rotation.z = 0.06;
    B(g, MAT.woodMid, 3.6, 0.12, 0.5, 0, 0.55, -0.45);
    signMesh(g, '公交站', 1.7, 0.85, { bg: '#27506e', fg: '#ffffff', factor: 1.2 }, 2.35, 2.2, 0, Math.PI / 2);
    SP(g, lampMat, 0.1, 0.1, 0.1, 0, 2.5, 0, true);
  }
  // traffic light at the Loop west junction
  {
    const g = new THREE.Group(); g.position.set(-17.5, terrainHeight(-17.5, 4.5), 4.5); props.add(g);
    CY(g, MAT.steelDark, 0.08, 3.6, 0, 1.8, 0, unitCyl6);
    B(g, MAT.black, 0.42, 1.15, 0.3, 0, 3.4, 0);
    const mk = (c) => new THREE.MeshStandardMaterial({ color: 0x222222, emissive: c, emissiveIntensity: 0.1, roughness: 0.4 });
    const mR = mk(0xff2e1e), mY = mk(0xffc21e), mG = mk(0x2ee06b);
    SP(g, mR, 0.12, 0.12, 0.12, 0, 3.72, 0.17, true);
    SP(g, mY, 0.12, 0.12, 0.12, 0, 3.4, 0.17, true);
    SP(g, mG, 0.12, 0.12, 0.12, 0, 3.08, 0.17, true);
    updaters.push((dt, t) => {
      const ph = t % 9;
      mG.emissiveIntensity = ph < 4 ? 2.4 : 0.08;
      mY.emissiveIntensity = ph >= 4 && ph < 5 ? 2.4 : 0.08;
      mR.emissiveIntensity = ph >= 5 ? 2.4 : 0.08;
    });
  }
  // vending machine by the cableway station
  {
    const g = new THREE.Group(); g.position.set(-11.8, terrainHeight(-11.8, -9.5), -9.5); g.rotation.y = -0.5; props.add(g);
    B(g, std(0xd8542e, 0.5), 1.1, 2, 0.7, 0, 1, 0).castShadow = true;
    B(g, vehicleGlassMat, 0.8, 1.2, 0.06, 0, 1.25, 0.36);
    SP(g, lampMat, 0.09, 0.09, 0.09, 0.35, 1.8, 0.36, true);
  }
  // laundry lines in the old town
  const laundry = (x1, z1, y1, x2, z2, y2) => {
    const g = new THREE.Group(); props.add(g);
    beam(g, V3(x1, y1, z1), V3(x2, y2, z2), 0.02, MAT.black, unitCyl6);
    for (let i = 1; i <= 4; i++) {
      const t = i / 5;
      const cl = B(g, std(pick([0xf4ead8, 0xe88bb0, 0x8fc3e8, 0xf2b84b, 0x9ed48a]), 0.95), 0.55, 0.75, 0.05, lerp(x1, x2, t), lerp(y1, y2, t) - 0.45, lerp(z1, z2, t));
      cl.rotation.y = Math.atan2(x2 - x1, z2 - z1) + Math.PI / 2;
      sway(cl, 0.1, 2);
    }
  };
  laundry(-12, 12.5, terrainHeight(-12, 12.5) + 6.2, -16, 14.5, terrainHeight(-16, 14.5) + 6.4);
  laundry(-19, 13, terrainHeight(-19, 13) + 6, -22, 12, terrainHeight(-22, 12) + 5.6);
}

// ---------- steam system ----------
const steamTex = softCircleTexture();
function makeSteam(x, y, z, { scale = 1, color = 0xffffff, opacity = 0.5, rise = 2.4, drift = 1 } = {}) {
  const g = new THREE.Group(); g.position.set(x, y, z); scene.add(g);
  const sprites = [];
  for (let i = 0; i < 5; i++) {
    const mat = new THREE.SpriteMaterial({ map: steamTex, color, transparent: true, opacity: 0, depthWrite: false });
    const s = new THREE.Sprite(mat);
    s.userData.off = i / 5;
    g.add(s); sprites.push(s);
  }
  updaters.push((dt, t) => {
    sprites.forEach(s => {
      const cyc = (t * 0.16 * (0.8 + scale * 0.2) + s.userData.off) % 1;
      s.position.set(Math.sin(cyc * 9 + s.userData.off * 20) * 0.3 * drift + cyc * 0.7 * drift, cyc * rise, Math.cos(cyc * 7) * 0.2);
      const sc = (0.45 + cyc * 1.7) * scale;
      s.scale.set(sc, sc, 1);
      s.material.opacity = opacity * (1 - cyc) * Math.min(1, cyc * 7);
    });
  });
  return g;
}

// ---------- food stalls, hotpot terrace ----------
function stall(parent, x, y, z, ry, label, canopyColor) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; parent.add(g);
  B(g, MAT.woodMid, 2.6, 1.05, 1.1, 0, 0.55, 0).castShadow = true;
  B(g, MAT.steelDark, 2.7, 0.1, 1.25, 0, 1.12, 0);
  [[-1.25, -0.55], [1.25, -0.55], [-1.25, 0.55], [1.25, 0.55]].forEach(([px, pz]) => CY(g, MAT.steelDark, 0.045, 2.5, px, 1.25, pz, unitCyl6));
  const can = B(g, std(canopyColor, 0.85), 3.1, 0.12, 1.8, 0, 2.55, 0);
  can.rotation.x = 0.14;
  const pot = CY(g, MAT.steelDark, 0.34, 0.42, -0.6, 1.38, 0.1);
  pot.castShadow = true;
  CY(g, std(0xc23b2a, 0.8), 0.16, 0.3, 0.55, 1.3, -0.2, unitCyl6);
  signMesh(g, label, 2.2, 0.62, { bg: '#7a1f16', fg: '#ffe9a8', factor: 1.3 }, 0, 2.15, 0.68, 0);
  return g;
}
const foodGroup = new THREE.Group(); scene.add(foodGroup);
{
  // Hongyadong food street at the cliff base
  const labels = ['酸辣粉', '烤苕皮', '冰粉'];
  labels.forEach((lb, i) => {
    const x = 7 + i * 4.6, z = -18.9;
    const y = terrainHeight(x, z);
    stall(foodGroup, x, y + 0.1, z, Math.PI, lb, pick([0xd8542e, 0xe8a33d, 0x2e7d6b]));
    makeSteam(x - 0.4, y + 1.7, z, { scale: 0.8 });
  });
  signMesh(foodGroup, '洪崖洞美食街', 6.4, 1.25, { bg: '#5d1408', fg: '#ffd98a', factor: 1.7 }, 11.6, terrainHeight(11.6, -19.4) + 3.3, -19.4, Math.PI);
  CY(foodGroup, MAT.woodDark, 0.09, 3.4, 8.2, terrainHeight(8.2, -19.4) + 1.7, -19.4, unitCyl6);
  CY(foodGroup, MAT.woodDark, 0.09, 3.4, 15, terrainHeight(15, -19.4) + 1.7, -19.4, unitCyl6);
  // south riverside night-market stalls
  [[-14, 20.6], [-9.5, 21], [-5, 20.6]].forEach(([x, z]) => {
    const y = terrainHeight(x, z);
    stall(foodGroup, x, y + 0.1, z, 0, pick(['炸洋芋', '糍粑', '豆花']), pick([0xc23b2a, 0x2e7d6b, 0xe8a33d]));
    makeSteam(x, y + 1.7, z, { scale: 0.75 });
  });
  // hotpot restaurant terrace (south shore, facing the river)
  const hx = 6, hz = 15.2, hy = terrainHeight(hx, hz);
  const hg = new THREE.Group(); hg.position.set(hx, hy, hz); hg.rotation.y = 0.15; foodGroup.add(hg);
  B(hg, FACADES.timber, 8, 4.6, 5, 0, 2.3, -1.4).castShadow = true;
  const hcone = new THREE.Mesh(cone4, MAT.tileDark);
  hcone.scale.set(6.4, 2, 4.2); hcone.rotation.y = Math.PI / 4; hcone.position.set(0, 5.5, -1.4); hcone.castShadow = true; hg.add(hcone);
  signMesh(hg, '老灶火锅', 6.8, 1.5, { bg: '#8f1d12', fg: '#ffd98a', w: 640, h: 150, sub: 'L A O Z A O   H O T P O T', factor: 1.8 }, 0, 4.1, 1.16, 0);
  B(hg, MAT.woodMid, 8.4, 0.3, 3.4, 0, 0.55, 2.4).receiveShadow = true;
  [[-3.6, 0.6], [3.6, 0.6], [-3.6, 3.8], [3.6, 3.8]].forEach(([px, pz]) => CY(hg, MAT.woodDark, 0.12, 1.4, px, -0.15, pz, unitCyl6));
  for (let i = 0; i < 6; i++) { // hanging lanterns along the terrace edge
    const lg = new THREE.Group(); lg.position.set(-3.4 + i * 1.35, 3.1, 3.9); hg.add(lg);
    CY(lg, MAT.black, 0.015, 0.5, 0, -0.25, 0, unitCyl6);
    SP(lg, i % 2 ? lanternMat : lanternMat2, 0.21, 0.25, 0.21, 0, -0.62, 0, true);
    sway(lg, 0.09, 1.6);
  }
  // chimney smoke
  CY(hg, MAT.concreteDark, 0.22, 1.6, 2.6, 5.8, -1.6, unitCyl6);
  makeSteam(hx + 2.6, hy + 6.8, hz - 1.6, { scale: 1.15, color: 0xb9b4ac, opacity: 0.32, rise: 3.2, drift: 1.6 });
  foodGroup.userData.hotpot = { x: hx, y: hy, z: hz, ry: 0.15 };
}

/* ============================================================
   PEOPLE
   ============================================================ */
const personShirts = [0xe4573d, 0xf2b84b, 0x4f83b8, 0x6fa055, 0xe88bb0, 0xf4ead8, 0x8a6bb8, 0x3fa8a0, 0xd95f4b, 0x5d7a9e, 0xc98a3d, 0x7a8a99];
const personPants = [0x2e3440, 0x4a3a2c, 0x39434a, 0x5d5348, 0x2c3e50, 0x6b5a44];
const skinMats = [0xf2c9a0, 0xe8b48a, 0xd9a06b, 0xc98a5e, 0xf7d3ae].map(c => std(c, 0.7));
const hairMats = [0x241a12, 0x3a2818, 0x17120e, 0x8a8078, 0x5d4a38].map(c => std(c, 0.95));
const legGeo = new THREE.BoxGeometry(0.17, 0.78, 0.19); legGeo.translate(0, -0.39, 0);
const armGeo = new THREE.BoxGeometry(0.13, 0.62, 0.15); armGeo.translate(0, -0.27, 0);
const shinGeo = new THREE.BoxGeometry(0.15, 0.42, 0.17); shinGeo.translate(0, -0.21, 0);
function makePerson(o = {}) {
  const shirt = o.shirt ?? pick(personShirts);
  const pants = o.pants ?? pick(personPants);
  const skin = o.skin ?? pick(skinMats);
  const hair = o.hair ?? pick(hairMats);
  const g = new THREE.Group();
  const s = (o.scale ?? 1) * 0.94;
  g.scale.setScalar(s);
  const shirtMat = std(shirt, 0.9), pantsMat = std(pants, 0.95);
  const legL = new THREE.Mesh(legGeo, pantsMat); legL.position.set(-0.12, 0.84, 0);
  const legR = new THREE.Mesh(legGeo, pantsMat); legR.position.set(0.12, 0.84, 0);
  g.add(legL, legR);
  const upper = new THREE.Group(); upper.position.y = 0.84; g.add(upper);
  B(upper, shirtMat, 0.47, 0.64, 0.27, 0, 0.3, 0);
  const headG = new THREE.Group(); headG.position.y = 0.78; upper.add(headG);
  SP(headG, skin, 0.19, 0.21, 0.19, 0, 0.02, 0, true);
  const hairM = SP(headG, hair, 0.2, 0.17, 0.2, 0, 0.1, -0.03, true);
  hairM.scale.y = 0.16;
  if (o.hat === 'cap') {
    const hm = std(pick([0xc23b2a, 0x27506e, 0xe8a33d]), 0.8);
    SP(headG, hm, 0.2, 0.12, 0.2, 0, 0.13, 0, true);
    B(headG, hm, 0.26, 0.04, 0.22, 0, 0.1, 0.24);
  } else if (o.hat === 'sun') {
    const hm = std(0xe8cf8a, 1);
    const cone = new THREE.Mesh(coneRound, hm);
    cone.scale.set(0.42, 0.22, 0.42); cone.position.y = 0.22; headG.add(cone);
  }
  const armL = new THREE.Mesh(armGeo, shirtMat); armL.position.set(-0.31, 0.56, 0);
  const armR = new THREE.Mesh(armGeo, shirtMat); armR.position.set(0.31, 0.56, 0);
  upper.add(armL, armR);
  const person = { group: g, legL, legR, armL, armR, upper, headG, seated: !!o.seated };
  if (o.seated) {
    upper.position.y = 0.5;
    legL.position.y = legR.position.y = 0.52;
    legL.rotation.x = legR.rotation.x = -1.45;
    [legL, legR].forEach(leg => {
      const shin = new THREE.Mesh(shinGeo, pantsMat);
      shin.position.set(0, -0.76, 0); shin.rotation.x = 1.45;
      leg.add(shin);
    });
  }
  return person;
}
function placePerson(p, x, y, z, ry) { p.group.position.set(x, y, z); p.group.rotation.y = ry; scene.add(p.group); return p; }

// walkers
const walkers = [];
function addWalker(curve, { count = 3, speed = 1.1, loop = false, lateral = 0.5, scale = 1 } = {}) {
  const len = curve.getLength();
  for (let i = 0; i < count; i++) {
    const p = makePerson({ scale: scale * rand(0.94, 1.05), hat: rng() > 0.78 ? pick(['cap', 'sun']) : null });
    scene.add(p.group);
    walkers.push({
      p, curve, len, loop,
      u: rand(1), dir: rng() > 0.5 ? 1 : -1,
      speed: speed * rand(0.8, 1.25),
      phase: rand(Math.PI * 2),
      lat: rand(-lateral, lateral),
      swing: rand(2.6, 3.4),
    });
  }
}
function walkerPath(pts, closed = false, yOff = 0.05) { return pathCurve(pts, closed, yOff); }
{
  addWalker(walkerPath([[-24, -19.3], [-10, -19.8], [4, -19.4], [16, -19], [24, -18]]), { count: 6, speed: 1.15 });
  addWalker(walkerPath([[-30, 19], [-12, 19.6], [8, 19.2], [22, 17.5]]), { count: 5, speed: 1.05 });
  addWalker(walkerPath([[18, -24], [30, -24.5], [44, -24]]), { count: 4, speed: 1.1 });
  // CBD sidewalk loop
  addWalker(walkerPath([[-15, 5], [-7, 8.6], [4, 8], [13, 4.5], [14.5, -1], [10, -6], [0, -7.6], [-10, -6.4], [-15, -1.5]], true), { count: 6, speed: 1.2, lateral: 0.8 });
  // plaza circle
  const plazaPts = [];
  for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; plazaPts.push([-1 + Math.cos(a) * 5.6, Math.sin(a) * 5.6]); }
  addWalker(walkerPath(plazaPts, true, 0.34), { count: 4, speed: 1.0, loop: true, lateral: 0.5 });
  // child chasing pigeons around the plaza (fast!)
  addWalker(walkerPath(plazaPts, true, 0.34), { count: 1, speed: 2.3, loop: true, lateral: 1.4, scale: 0.62 });
  // Hongyadong stairs (manual heights climbing the terraces)
  const stairCurve = new THREE.CatmullRomCurve3([
    V3(24, 1.6, -17.2), V3(20, 3.2, -16.2), V3(14, 4.8, -14.6), V3(8, 6.6, -12.4),
    V3(5, 8.4, -9.6), V3(7, 10.1, -6.2), V3(12, 10.9, -4.4), V3(15, 11.0, -5),
  ], false, 'centripetal');
  addWalker(stairCurve, { count: 5, speed: 0.85, lateral: 0.4 });
  // old town lane
  addWalker(walkerPath([[-6, 10], [-12, 12.5], [-19, 14.5], [-24, 16]]), { count: 4, speed: 0.95 });
  // west road to Liziba viewpoint
  addWalker(walkerPath([[-22, 4], [-27, 1], [-30, -3], [-32.5, -6]]), { count: 3, speed: 1.0 });
  // cableway station approach
  addWalker(walkerPath([[-9, -5.5], [-13, -8], [-15.5, -10]]), { count: 3, speed: 1.05 });
  // Qiansimen bridge pedestrians
  {
    const a = V3(15, 10.7, -6), b = V3(36, 8.3, -32);
    const dir = V3(0, 0, 0).subVectors(b, a); dir.y = 0; dir.normalize();
    const side = V3(-dir.z, 0, dir.x);
    const mk = (s) => new THREE.CatmullRomCurve3([0.08, 0.35, 0.65, 0.92].map(t => {
      const p = a.clone().lerp(b, t); p.y = bridgeCurveQ.getPointAt(t).y + 0.06; return p.addScaledVector(side, s * 3.1);
    }), false, 'centripetal');
    addWalker(mk(-1), { count: 3, speed: 1.15, lateral: 0.45 });
    addWalker(mk(1), { count: 3, speed: 1.15, lateral: 0.45 });
  }
  // south bridge pedestrians
  {
    const c = new THREE.CatmullRomCurve3([V3(-20.6, 9.75, 11.5), V3(-20.6, 9.4, 20), V3(-20.6, 9.45, 28.5)], false, 'centripetal');
    addWalker(c, { count: 3, speed: 1.1, lateral: 0.4 });
  }
}
// static groups: tai chi, mahjong, tea, hotpot diners, fisherman, photographer, queue...
{
  const py = terrainHeight(-1, 0) + 0.32;
  // tai chi circle in the plaza
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.4;
    const p = makePerson({ hat: rng() > 0.5 ? 'sun' : null });
    placePerson(p, -1 + Math.cos(a) * 4.4, py, Math.sin(a) * 4.4, Math.atan2(-Math.cos(a), -Math.sin(a)));
    p.legL.rotation.z = 0.16; p.legR.rotation.z = -0.16;
    p.legL.rotation.x = -0.18; p.legR.rotation.x = 0.22;
    p.upper.position.y = 0.76;
    const ph = rand(Math.PI * 2);
    updaters.push((dt, t) => {
      p.armL.rotation.x = -0.7 + Math.sin(t * 0.55 + ph) * 0.55;
      p.armR.rotation.x = -0.7 + Math.cos(t * 0.55 + ph) * 0.55;
      p.armL.rotation.z = 0.25 + Math.sin(t * 0.4 + ph) * 0.2;
      p.armR.rotation.z = -0.25 - Math.cos(t * 0.4 + ph) * 0.2;
      p.upper.rotation.y = Math.sin(t * 0.3 + ph) * 0.3;
    });
  }
  // mahjong under a banyan in the old town
  {
    const mx = -17.5, mz = 16.8, my = terrainHeight(mx, mz);
    const bany = banyan(scene, mx, mz - 1.5, 1.25);
    const g = new THREE.Group(); g.position.set(mx, my, mz); scene.add(g);
    B(g, MAT.woodDark, 1.9, 0.16, 1.9, 0, 0.78, 0).castShadow = true;
    B(g, std(0x2e6b4a, 0.8), 2.0, 0.07, 2.0, 0, 0.88, 0);
    [[-0.8, -0.8], [0.8, -0.8], [-0.8, 0.8], [0.8, 0.8]].forEach(([px, pz]) => B(g, MAT.woodDark, 0.14, 0.78, 0.14, px, 0.39, pz));
    for (let i = 0; i < 14; i++) B(g, MAT.white, 0.16, 0.24, 0.1, rand(-0.6, 0.6), 0.98, rand(-0.6, 0.6), rand(Math.PI));
    const seatAngles = [0, Math.PI / 2, Math.PI, -Math.PI / 2];
    const seated = seatAngles.map((a, i) => {
      const p = makePerson({ seated: true });
      const sx = mx + Math.sin(a) * 1.55, sz = mz + Math.cos(a) * 1.55;
      placePerson(p, sx, terrainHeight(sx, sz) + 0.06, sz, Math.atan2(-Math.sin(a), -Math.cos(a)));
      CY(scene, std(pick(personShirts), 0.8), 0.3, 0.45, sx, terrainHeight(sx, sz) + 0.24, sz, unitCyl6);
      p.armL.rotation.x = -0.55; p.armR.rotation.x = -0.55;
      return p;
    });
    updaters.push((dt, t) => {
      const reach = seated[0];
      const k = Math.max(0, Math.sin(t * 0.45));
      reach.armR.rotation.x = -0.55 - k * 0.75;
      reach.headG.rotation.x = 0.18 + k * 0.15;
      seated[1].headG.rotation.y = Math.sin(t * 0.7) * 0.25;
      seated[2].armL.rotation.x = -0.55 - Math.max(0, Math.sin(t * 0.45 + 2)) * 0.6;
    });
  }
  // tea stall sitters (old town)
  {
    const tx = -13.5, tz = 15.8, ty = terrainHeight(tx, tz) + 0.1;
    stall(scene, tx, ty, tz, 0.5, '盖碗茶', 0x7a5c9e);
    [[-1.2, 1.4], [0.9, 1.5], [0.1, -1.5]].forEach(([ox, oz]) => {
      const p = makePerson({ seated: true });
      placePerson(p, tx + ox, ty, tz + oz, Math.atan2(-ox, -oz));
      CY(scene, std(pick(personShirts), 0.8), 0.3, 0.45, tx + ox, ty + 0.24, tz + oz, unitCyl6);
      p.armR.rotation.x = -0.7;
    });
    makeSteam(tx + 0.6, ty + 1.5, tz, { scale: 0.6 });
  }
  // hotpot diners on the terrace
  {
    const { x: hx, y: hy, z: hz, ry } = foodGroup.userData.hotpot;
    const toWorld = (lx, lz) => {
      const c = Math.cos(ry), s = Math.sin(ry);
      return [hx + lx * c + lz * s, hz - lx * s + lz * c];
    };
    [[-2.2, 2.6], [2.2, 2.6]].forEach(([lx, lz], ti) => {
      const [wx, wz] = toWorld(lx, lz);
      CY(scene, MAT.steelDark, 0.62, 0.08, wx, hy + 1.15, wz);
      CY(scene, MAT.steelDark, 0.1, 1.1, wx, hy + 0.6, wz, unitCyl6);
      CY(scene, std(0xb03a24, 0.45, 0.4), 0.42, 0.24, wx, hy + 1.3, wz);
      makeSteam(wx, hy + 1.55, wz, { scale: 0.7, color: 0xf3e2d8 });
      [[-1, 0], [1, 0], [0, -1]].forEach(([ox, oz], si) => {
        const p = makePerson({ seated: true });
        placePerson(p, wx + ox * 1.05, hy + 0.7, wz + oz * 1.05, Math.atan2(-ox, -oz) + ry);
        p.armL.rotation.x = -0.5;
        if (si === 0) {
          const ph = rand(6);
          updaters.push((dt, t) => {
            const k = Math.pow(Math.max(0, Math.sin(t * 0.9 + ph)), 2);
            p.armR.rotation.x = -0.5 - k * 0.9;
            p.headG.rotation.x = 0.12 + k * 0.18;
          });
        } else p.armR.rotation.x = -0.5;
      });
    });
  }
  // fisherman on the south shore rocks
  {
    const fx = -29, fz = 19.6, fy = Math.max(terrainHeight(fx, fz), 0.9);
    const rock = SP(scene, MAT.rock, 1.5, 0.8, 1.3, fx, 0.6, fz, true); rock.castShadow = true;
    const p = makePerson({ seated: true, hat: 'sun', shirt: 0x5d7a9e });
    placePerson(p, fx, fy - 0.25, fz, Math.PI);
    p.armR.rotation.x = -0.9; p.armL.rotation.x = -0.5;
    const rodTip = V3(fx + 0.5, fy + 1.6, fz + 3.4);
    const hand = V3(fx + 0.25, fy + 1.15, fz + 0.75);
    beam(scene, hand, rodTip, 0.025, MAT.woodDark, unitCyl6);
    const bobber = SP(scene, std(0xf4ead8, 0.6), 0.13, 0.13, 0.13, rodTip.x, 0.75, rodTip.z, true);
    const line = beam(scene, rodTip, V3(rodTip.x, 0.8, rodTip.z), 0.012, MAT.white, unitCyl6);
    line.material = new THREE.MeshBasicMaterial({ color: 0xdddddd, transparent: true, opacity: 0.5 });
    updaters.push((dt, t) => {
      const dip = Math.pow(Math.max(0, Math.sin(t * 0.5)), 6);
      bobber.position.y = 0.75 - dip * 0.12 + Math.sin(t * 2.2) * 0.03;
      bobber.position.x = rodTip.x + Math.sin(t * 1.3) * 0.12;
    });
  }
  // photographer at the Liziba viewpoint + waving companion
  {
    const px = -34.5, pz = -4.6, ppy = terrainHeight(px, pz) + 0.3;
    const ph = makePerson({ shirt: 0xe4573d });
    placePerson(ph, px, ppy, pz, Math.atan2(1.5, -8));
    ph.armL.rotation.x = -2.2; ph.armR.rotation.x = -2.3;
    B(ph.group, MAT.black, 0.34, 0.2, 0.08, 0, 1.62, 0.34);
    const comp = makePerson({ hat: 'sun' });
    placePerson(comp, px + 1.1, ppy, pz + 0.4, Math.atan2(1.5, -8));
    updaters.push((dt, t) => {
      comp.armR.rotation.z = -2.5 + Math.sin(t * 5) * 0.35;
      comp.armR.rotation.x = -0.2;
    });
  }
  // cableway queue
  {
    const qy = terrainHeight(-13, -8.2);
    for (let i = 0; i < 4; i++) {
      const p = makePerson({});
      placePerson(p, -13.4 + i * 0.15, qy + 0.05, -8.2 + i * 0.85, Math.atan2(-2.6, -2.2));
      const ph = rand(6);
      updaters.push((dt, t) => {
        p.upper.rotation.z = Math.sin(t * 0.9 + ph) * 0.025;
        p.headG.rotation.y = Math.sin(t * 0.4 + ph) * 0.3;
      });
    }
  }
  // bus stop waiter
  {
    const p = makePerson({ shirt: 0x8a6bb8 });
    placePerson(p, -4.6, terrainHeight(-4.6, -18.4) + 0.15, -18.4, Math.PI + 0.3);
    B(p.group, std(0xd9a441, 0.8), 0.42, 0.55, 0.2, 0.42, 0.28, 0.1);
    p.armR.rotation.x = 0.25;
    updaters.push((dt, t) => { p.headG.rotation.y = Math.sin(t * 0.35) * 0.5; });
  }
  // elderly fan-sitter on the north promenade bench + a standing friend
  {
    const p = makePerson({ seated: true, shirt: 0xb8ac96, hair: hairMats[3] });
    placePerson(p, 6, terrainHeight(6, -19.7) + 0.35, -19.7, Math.PI);
    updaters.push((dt, t) => { p.armR.rotation.x = -0.6 + Math.sin(t * 3.4) * 0.4; });
    const q = makePerson({ hat: 'sun', shirt: 0x7fae9e });
    placePerson(q, 7.3, terrainHeight(7.3, -19.4), -19.4, Math.PI - 0.7);
    updaters.push((dt, t) => { q.headG.rotation.x = 0.08 + Math.sin(t * 1.1) * 0.05; });
  }
  // pigeons pecking in the plaza
  {
    const pigeons = [];
    for (let i = 0; i < 6; i++) {
      const g = new THREE.Group();
      const a = rand(Math.PI * 2), r = rand(2.5, 5);
      const px = -1 + Math.cos(a) * r + 4.5, pz = Math.sin(a) * r + 3;
      g.position.set(px, terrainHeight(-1, 0) + 0.42, pz);
      scene.add(g);
      SP(g, std(0x8a8f9e, 0.95), 0.13, 0.12, 0.19, 0, 0.1, 0, true);
      const hd = new THREE.Group(); hd.position.set(0, 0.16, 0.14); g.add(hd);
      SP(hd, std(0x6d7484, 0.95), 0.08, 0.08, 0.08, 0, 0.03, 0.03, true);
      pigeons.push({ g, hd, ph: rand(6), hx: px, hz: pz, ry: rand(Math.PI * 2) });
    }
    updaters.push((dt, t) => {
      pigeons.forEach(pg => {
        const peck = Math.max(0, Math.sin(t * 2.4 + pg.ph)) ** 3;
        pg.hd.rotation.x = peck * 0.9;
        pg.g.rotation.y = pg.ry + Math.sin(t * 0.5 + pg.ph) * 0.5;
        const hop = Math.max(0, Math.sin(t * 0.9 + pg.ph * 2)) ** 8;
        pg.g.position.x = pg.hx + Math.sin(t * 0.23 + pg.ph) * 0.5;
        pg.g.position.z = pg.hz + Math.cos(t * 0.19 + pg.ph) * 0.5;
        pg.g.position.y = terrainHeight(-1, 0) + 0.42 + hop * 0.12;
      });
    });
  }
  // orange cat on the riverside wall, tail wagging
  {
    const cx = 9.2, cz = -19.9, cy = terrainHeight(cx, cz) + 0.62;
    B(scene, MAT.concreteDark, 1.6, 0.5, 0.5, cx, terrainHeight(cx, cz) + 0.35, cz);
    const cat = new THREE.Group(); cat.position.set(cx, cy, cz); cat.rotation.y = Math.PI + 0.4; scene.add(cat);
    const cm = std(0xe89a3d, 0.95);
    SP(cat, cm, 0.21, 0.24, 0.2, 0, 0.2, 0, true);
    SP(cat, cm, 0.16, 0.15, 0.16, 0, 0.5, 0.05, true);
    [[-0.09, 0.6], [0.09, 0.6]].forEach(([ex, ey]) => {
      const ear = new THREE.Mesh(coneRound, cm);
      ear.scale.set(0.06, 0.12, 0.06); ear.position.set(ex, ey, 0.05); cat.add(ear);
    });
    const tail = new THREE.Group(); tail.position.set(0.16, 0.08, -0.14); cat.add(tail);
    const tm = CY(tail, cm, 0.045, 0.5, 0, 0.22, -0.08, unitCyl6);
    tm.rotation.x = 0.5;
    updaters.push((dt, t) => {
      tail.rotation.y = Math.sin(t * 1.8) * 0.55;
      cat.rotation.y = Math.PI + 0.4 + Math.sin(t * 0.3) * 0.12;
    });
  }
  // kite flyer on the west-tip park
  {
    const kx = -37, kz = 6.5, ky = terrainHeight(kx, kz);
    const p = makePerson({ shirt: 0xf2b84b, hat: 'sun' });
    placePerson(p, kx, ky, kz, Math.atan2(-6, -11));
    p.armR.rotation.x = -1.9; p.armL.rotation.x = -0.4;
    const kite = new THREE.Group(); scene.add(kite);
    const ks = B(kite, std(0xe4573d, 0.8), 0.05, 1.5, 0.05, 0, 0, 0);
    ks.visible = false;
    const diamond = new THREE.Mesh(new THREE.CircleGeometry(0.85, 4), new THREE.MeshStandardMaterial({ color: 0xe4573d, side: THREE.DoubleSide, roughness: 0.8 }));
    diamond.rotation.z = Math.PI / 4; diamond.scale.set(1, 1.35, 1); kite.add(diamond);
    const inner = new THREE.Mesh(new THREE.CircleGeometry(0.42, 4), new THREE.MeshStandardMaterial({ color: 0xf2b84b, side: THREE.DoubleSide, roughness: 0.8 }));
    inner.rotation.z = Math.PI / 4; inner.scale.set(1, 1.35, 1); inner.position.z = 0.02; kite.add(inner);
    const tailMesh = CY(kite, std(0x27455e, 0.8), 0.02, 1.6, 0, -1.5, 0, unitCyl6);
    tailMesh.rotation.z = 0.35;
    const stringMesh = new THREE.Mesh(unitCyl6, new THREE.MeshBasicMaterial({ color: 0xeeeeee, transparent: true, opacity: 0.55 }));
    scene.add(stringMesh);
    const handPos = V3(kx - 0.4, ky + 1.65, kz - 0.6);
    updaters.push((dt, t) => {
      const a = t * 0.35;
      kite.position.set(kx - 7 + Math.sin(a) * 2.4, ky + 11.5 + Math.sin(t * 0.9) * 1.1, kz - 12 + Math.cos(a * 0.8) * 2);
      kite.rotation.set(Math.sin(t * 0.7) * 0.25, Math.atan2(kx - kite.position.x, kz - kite.position.z), Math.sin(t * 1.3) * 0.3);
      const dir = V3(0, 0, 0).subVectors(kite.position, handPos);
      const len = dir.length();
      stringMesh.position.copy(handPos).addScaledVector(dir, 0.5);
      stringMesh.scale.set(0.015, len, 0.015);
      stringMesh.quaternion.setFromUnitVectors(UP, dir.normalize());
    });
  }
}

/* ============================================================
   VEHICLES
   ============================================================ */
const wheelGeo = new THREE.CylinderGeometry(1, 1, 1, 12); wheelGeo.rotateZ(Math.PI / 2);
const beamGeo = new THREE.ConeGeometry(1, 1, 14, 1); beamGeo.rotateX(-Math.PI / 2); beamGeo.translate(0, 0, 0.5);
function makeVehicle(type = 'sedan', color = null) {
  const g = new THREE.Group();
  const wheels = [];
  const bodyCol = color ?? pick([0xd8d3c8, 0x8a97a8, 0xb8543d, 0x4f6d8a, 0x6d7a5d, 0xe8e2d2]);
  const bodyMat = std(bodyCol, 0.35, 0.35);
  const addWheel = (x, y, z, r) => {
    const w = new THREE.Mesh(wheelGeo, MAT.tyre);
    w.scale.set(r * 0.55, r, r); w.position.set(x, y, z);
    g.add(w); wheels.push(w);
  };
  if (type === 'bus') {
    const side = B(g, MAT.white, 2.3, 2.5, 8.6, 0, 1.55, 0);
    side.castShadow = true;
    B(g, vehicleGlassMat, 2.36, 0.85, 7.6, 0, 2.15, -0.2);
    B(g, std(0x2e7d6b, 0.5), 2.34, 0.5, 8.65, 0, 0.95, 0);
    B(g, vehicleGlassMat, 2.0, 1.0, 0.1, 0, 1.9, 4.33);
    const dest = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.4), new THREE.MeshBasicMaterial({ color: 0xffc46b }));
    dest.position.set(0, 2.55, 4.36); g.add(dest);
    SP(g, headlightMat, 0.16, 0.16, 0.1, -0.8, 0.95, 4.33, true);
    SP(g, headlightMat, 0.16, 0.16, 0.1, 0.8, 0.95, 4.33, true);
    B(g, taillightMat, 0.5, 0.22, 0.08, -0.85, 1.0, -4.33);
    B(g, taillightMat, 0.5, 0.22, 0.08, 0.85, 1.0, -4.33);
    [[-1.05, 2.9], [1.05, 2.9], [-1.05, -2.9], [1.05, -2.9]].forEach(([x, z]) => addWheel(x, 0.48, z, 0.48));
  } else if (type === 'truck') {
    B(g, bodyMat, 1.9, 0.55, 6.4, 0, 0.85, -0.6).castShadow = true;
    B(g, std(0xe8e2d2, 0.7), 2.0, 2.1, 3.6, 0, 2.1, -2.2).castShadow = true;
    B(g, bodyMat, 1.85, 1.5, 1.7, 0, 1.35, 2.3).castShadow = true;
    B(g, vehicleGlassMat, 1.7, 0.7, 0.08, 0, 1.7, 3.16);
    SP(g, headlightMat, 0.15, 0.15, 0.09, -0.65, 0.85, 3.18, true);
    SP(g, headlightMat, 0.15, 0.15, 0.09, 0.65, 0.85, 3.18, true);
    [[-0.95, 2.2], [0.95, 2.2], [-0.95, -2.6], [0.95, -2.6]].forEach(([x, z]) => addWheel(x, 0.42, z, 0.42));
  } else {
    const suv = type === 'suv';
    const taxi = type === 'taxi';
    const bcol = taxi ? 0xe9e4d4 : bodyCol;
    const bm = std(bcol, 0.35, 0.35);
    const bh = suv ? 0.85 : 0.58;
    B(g, bm, 1.78, bh, 4.3, 0, 0.38 + bh / 2, 0).castShadow = true;
    if (taxi) B(g, std(0x5d9e6e, 0.4, 0.3), 1.82, 0.34, 4.34, 0, 0.62, 0);
    B(g, vehicleGlassMat, 1.58, suv ? 0.72 : 0.55, suv ? 2.5 : 2.05, 0, 0.38 + bh + (suv ? 0.36 : 0.27), suv ? -0.15 : -0.25).castShadow = true;
    B(g, bm, 1.62, 0.1, suv ? 2.55 : 2.1, 0, 0.38 + bh + (suv ? 0.76 : 0.57), suv ? -0.15 : -0.25);
    if (taxi) {
      const ts = B(g, lampMat, 0.72, 0.2, 0.34, 0, 0.38 + bh + 0.72, -0.25);
      ts.castShadow = false;
    }
    SP(g, headlightMat, 0.13, 0.11, 0.08, -0.58, 0.72, 2.16, true);
    SP(g, headlightMat, 0.13, 0.11, 0.08, 0.58, 0.72, 2.16, true);
    B(g, taillightMat, 0.42, 0.14, 0.07, -0.6, 0.78, -2.16);
    B(g, taillightMat, 0.42, 0.14, 0.07, 0.6, 0.78, -2.16);
    const wr = suv ? 0.4 : 0.33, wz = suv ? 1.45 : 1.38;
    [[-0.85, wz], [0.85, wz], [-0.85, -wz], [0.85, -wz]].forEach(([x, z]) => addWheel(x, wr, z, wr));
  }
  // headlight beam (visible at night via beamMat opacity)
  const beamM = new THREE.Mesh(beamGeo, beamMat);
  beamM.scale.set(1.15, 1.15, type === 'bus' ? 5.5 : 4.2);
  const fz = type === 'bus' ? 4.4 : type === 'truck' ? 3.3 : 2.2;
  beamM.position.set(0, 0.62, fz);
  beamM.rotation.x = 0.045;
  g.add(beamM);
  return { group: g, wheels };
}
const movers = [];
function addMover(curve, type, color, { speed = 3, loop = false, lane = 1.5, u0 = null } = {}) {
  const v = makeVehicle(type, color);
  scene.add(v.group);
  movers.push({ ...v, curve, len: curve.getLength(), loop, lane, speed, u: u0 ?? rand(1), dir: rng() > 0.5 ? 1 : -1 });
  return v;
}
{
  // CBD loop traffic (one-way)
  for (let i = 0; i < 5; i++) addMover(cbdLoopCurve, pick(['sedan', 'taxi', 'suv', 'sedan']), null, { speed: rand(2, 2.7), loop: true, lane: -1.4 });
  // Qiansimen bridge shuttle + bus
  const bq = pathCurve([[15, 10.7, -6], [21, 10.1, -13], [27, 9.5, -20], [32, 8.9, -26], [36, 8.3, -32]], false, 0, true);
  for (let i = 0; i < 4; i++) addMover(bq, pick(['sedan', 'taxi', 'truck']), null, { speed: rand(3.4, 4.4), lane: 1.9 });
  addMover(bq, 'bus', null, { speed: 2.9, lane: 1.9, u0: 0.3 });
  // south bridge
  const bs = pathCurve([[-18, 9.7, 11], [-18, 9.3, 18], [-18, 9.1, 24], [-18, 9.3, 29]], false, 0, true);
  for (let i = 0; i < 3; i++) addMover(bs, pick(['sedan', 'suv']), null, { speed: rand(3.2, 4), lane: 1.7 });
  // riverside shuttles
  const ns = pathCurve([[-22, -16.8], [-10, -17.2], [2, -17.6], [14, -17.1], [23, -15.8]]);
  for (let i = 0; i < 3; i++) addMover(ns, pick(['taxi', 'sedan']), null, { speed: rand(2.6, 3.4), lane: 1.1 });
  const ss = pathCurve([[-30, 17.2], [-12, 17.8], [6, 17.4], [20, 15.8]]);
  for (let i = 0; i < 2; i++) addMover(ss, 'sedan', null, { speed: rand(2.6, 3.2), lane: 1.1 });
  const jb = pathCurve([[16, -25.3], [28, -26.4], [42, -26.2], [52, -25.3]]);
  for (let i = 0; i < 2; i++) addMover(jb, pick(['suv', 'taxi']), null, { speed: rand(2.8, 3.6), lane: 1.2 });
}

// ---------- cable cars ----------
{
  const gondolas = [];
  const mkGondola = (color) => {
    const g = new THREE.Group();
    CY(g, MAT.steelDark, 0.07, 1.3, 0, -0.55, 0, unitCyl6);
    B(g, MAT.steelDark, 0.5, 0.3, 0.3, 0, -1.25, 0);
    B(g, std(color, 0.45, 0.25), 2.1, 1.9, 1.9, 0, -2.45, 0).castShadow = true;
    B(g, vehicleGlassMat, 2.16, 0.75, 1.96, 0, -2.25, 0);
    B(g, std(color, 0.45, 0.25), 2.2, 0.22, 2.0, 0, -1.5, 0);
    SP(g, lampMat, 0.11, 0.11, 0.11, 0, -3.45, 0, true);
    scene.add(g);
    return g;
  };
  [[cableLaneA, 1, [0xc93b2e, 0xe8a33d]], [cableLaneB, -1, [0xe8a33d, 0xc93b2e]]].forEach(([curve, dir, cols]) => {
    cols.forEach((c, i) => {
      const g = mkGondola(c);
      gondolas.push({ g, curve, u: i * 0.5 + 0.12, dir, speed: 0.021, ph: rand(6) });
    });
  });
  updaters.push((dt, t) => {
    gondolas.forEach(gd => {
      gd.u += gd.dir * gd.speed * dt;
      if (gd.u > 0.97) { gd.u = 0.97; gd.dir = -1; }
      if (gd.u < 0.03) { gd.u = 0.03; gd.dir = 1; }
      const p = gd.curve.getPointAt(gd.u);
      const tan = gd.curve.getTangentAt(gd.u);
      gd.g.position.copy(p);
      gd.g.rotation.y = Math.atan2(tan.x * gd.dir, tan.z * gd.dir);
      gd.g.rotation.z = Math.sin(t * 1.1 + gd.ph) * 0.055;
      gd.g.rotation.x = Math.sin(t * 0.9 + gd.ph) * 0.03;
    });
  });
}

// ---------- monorail train ----------
{
  const cars = [];
  const mkCar = (kind) => {
    const g = new THREE.Group();
    const body = B(g, std(0xeef0ea, 0.35, 0.2), 2.55, 2.5, 5.4, 0, 1.75, 0);
    body.castShadow = true;
    B(g, std(0x3f7d63, 0.45, 0.2), 2.6, 0.75, 5.45, 0, 1.05, 0);
    B(g, vehicleGlassMat, 2.6, 0.85, 5.42, 0, 2.35, 0);
    B(g, MAT.steelDark, 2.2, 0.35, 4.6, 0, 0.42, 0);
    if (kind === 'front') {
      const nose = B(g, std(0xeef0ea, 0.35, 0.2), 2.3, 2.0, 1.1, 0, 1.6, 3.1);
      nose.rotation.x = 0.32;
      B(g, vehicleGlassMat, 2.15, 0.8, 0.1, 0, 2.2, 3.62).rotation.x = 0.32;
      SP(g, headlightMat, 0.17, 0.17, 0.09, -0.75, 1.35, 3.66, true);
      SP(g, headlightMat, 0.17, 0.17, 0.09, 0.75, 1.35, 3.66, true);
      const ds = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.42), new THREE.MeshBasicMaterial({ color: 0x9fe8ff }));
      ds.position.set(0, 2.85, 3.35); ds.rotation.x = -0.3; g.add(ds);
    }
    if (kind === 'rear') {
      B(g, MAT.black, 2.3, 1.9, 0.12, 0, 1.7, -2.72);
      B(g, taillightMat, 0.5, 0.3, 0.08, -0.8, 1.4, -2.76);
      B(g, taillightMat, 0.5, 0.3, 0.08, 0.8, 1.4, -2.76);
    }
    scene.add(g);
    return g;
  };
  cars.push(mkCar('front'), mkCar('mid'), mkCar('rear'));
  // gangways
  const gangs = cars.slice(1).map(() => {
    const m = B(scene, MAT.black, 1.9, 1.9, 0.7, 0, 0, 0);
    return m;
  });
  let trainU = 0.1;
  const tLen = monorailCurve.getLength();
  updaters.push((dt, t) => {
    trainU = (trainU + (dt * 6.4) / tLen) % 1;
    const pitch = 6.1;
    cars.forEach((car, i) => {
      const u = ((trainU - (i * pitch) / tLen) % 1 + 1) % 1;
      const p = monorailCurve.getPointAt(u);
      const tan = monorailCurve.getTangentAt(u);
      car.position.set(p.x, p.y - 0.25, p.z);
      car.lookAt(p.x + tan.x, p.y - 0.25 + tan.y, p.z + tan.z);
      car.rotation.z += Math.sin(t * 7 + i) * 0.006;
    });
    gangs.forEach((gm, i) => {
      const a = cars[i].position, b = cars[i + 1].position;
      gm.position.copy(a).lerp(b, 0.5); gm.position.y += 1.75;
      gm.lookAt(b.x, gm.position.y, b.z);
    });
  });
}

/* ============================================================
   BOATS
   ============================================================ */
function hullMesh(len, w, h, mat) {
  const shape = new THREE.Shape();
  shape.moveTo(-w / 2, -len / 2);
  shape.lineTo(w / 2, -len / 2);
  shape.lineTo(w / 2, len * 0.26);
  shape.lineTo(0, len / 2);
  shape.lineTo(-w / 2, len * 0.26);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: h, bevelEnabled: false });
  geo.rotateX(Math.PI / 2);
  geo.translate(0, h, 0);
  const m = new THREE.Mesh(geo, mat);
  return m;
}
const boatLoop = new THREE.CatmullRomCurve3([
  V3(42, 0.55, -20.5), V3(10, 0.55, -20.8), V3(-20, 0.55, -20.8), V3(-42, 0.55, -16),
  V3(-50, 0.55, -4), V3(-46, 0.55, 8), V3(-24, 0.55, 16.5), V3(8, 0.55, 16.5), V3(32, 0.55, 15),
  V3(42, 0.55, 6), V3(44, 0.55, -8),
], true, 'centripetal');
function makeCruise() {
  const g = new THREE.Group();
  const hull = hullMesh(11, 3.6, 1.25, std(0x7a2e22, 0.55, 0.2));
  hull.castShadow = true; g.add(hull);
  B(g, MAT.white, 3.0, 1.05, 7.6, 0, 1.75, -0.7).castShadow = true;
  B(g, vehicleGlassMat, 3.06, 0.62, 7.66, 0, 1.95, -0.7);
  B(g, MAT.white, 2.5, 0.95, 5.4, 0, 2.7, -1.1).castShadow = true;
  B(g, vehicleGlassMat, 2.56, 0.55, 5.46, 0, 2.85, -1.1);
  B(g, std(0x9db4c2, 0.6), 2.7, 0.16, 5.8, 0, 3.25, -1.1);
  CY(g, std(0xc23b2a, 0.6), 0.34, 1.1, 0, 3.4, -3.4, unitCyl6);
  CY(g, MAT.steelDark, 0.05, 2.4, 0, 3.1, 3.2, unitCyl6);
  SP(g, lampMat, 0.13, 0.13, 0.13, 0, 4.35, 3.2, true);
  for (let i = 0; i < 6; i++) {
    const lx = -1.35 + (i % 2) * 2.7;
    SP(g, lampMat, 0.09, 0.09, 0.09, lx, 2.95, -3.4 + Math.floor(i / 2) * 2.2, true);
  }
  signMesh(g, '两江夜游', 3.6, 0.85, { bg: '#7a1f16', fg: '#ffd98a', factor: 1.6 }, 0, 2.35, 2.55, 0);
  const wakeGeo = new THREE.BufferGeometry();
  wakeGeo.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, -2.1, 0, -7, 2.1, 0, -7], 3));
  wakeGeo.setIndex([0, 1, 2, 1, 3, 2]); wakeGeo.computeVertexNormals();
  const wake = new THREE.Mesh(wakeGeo, new THREE.MeshBasicMaterial({ color: 0xeaf6fa, transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide }));
  wake.position.set(0, 0.18, -5.2); g.add(wake);
  g.userData.wake = wake;
  scene.add(g);
  return g;
}
function makeCargo() {
  const g = new THREE.Group();
  const hull = hullMesh(13, 3.4, 1.5, std(0x6e3a26, 0.7, 0.15));
  hull.castShadow = true; g.add(hull);
  B(g, std(0x5d6d5a, 0.9), 2.7, 0.9, 6.5, 0, 1.85, 1.2).castShadow = true;
  B(g, std(0x8a7a5c, 0.9), 2.7, 0.8, 3.2, 0, 1.8, -1.5);
  B(g, MAT.white, 2.3, 1.5, 2.2, 0, 2.3, -4.6).castShadow = true;
  B(g, vehicleGlassMat, 2.36, 0.55, 2.26, 0, 2.75, -4.6);
  CY(g, MAT.steelDark, 0.08, 3, 0, 3.2, -4.6, unitCyl6);
  SP(g, lampMat, 0.12, 0.12, 0.12, 0, 4.75, -4.6, true);
  scene.add(g);
  return g;
}
{
  const cruise = makeCruise();
  const cargo = makeCargo();
  const blen = boatLoop.getLength();
  updaters.push((dt, t) => {
    const mk = (obj, u, ph) => {
      const p = boatLoop.getPointAt(u);
      const tan = boatLoop.getTangentAt(u);
      obj.position.set(p.x, 0.32 + Math.sin(t * 0.9 + ph) * 0.07, p.z);
      obj.rotation.set(Math.sin(t * 0.7 + ph) * 0.018, Math.atan2(tan.x, tan.z), Math.sin(t * 0.85 + ph) * 0.025);
    };
    mk(cruise, (t * 0.55 / blen + 0.12) % 1, 0);
    mk(cargo, ((-t * 0.42 / blen) % 1 + 1) % 1, 2.4);
    if (cruise.userData.wake) {
      const s = 1 + Math.sin(t * 2.4) * 0.08;
      cruise.userData.wake.scale.set(s, 1, 1);
      cruise.userData.wake.material.opacity = 0.26 + Math.sin(t * 2.4) * 0.06;
    }
  });
  // little ferry crossing the north river near the cableway
  const ferry = new THREE.Group(); scene.add(ferry);
  {
    const hull = hullMesh(6.5, 3.2, 0.9, std(0x2e7d6b, 0.6));
    ferry.add(hull);
    B(ferry, MAT.white, 2.5, 1.15, 4.2, 0, 1.45, 0).castShadow = true;
    B(ferry, vehicleGlassMat, 2.56, 0.55, 4.26, 0, 1.75, 0);
    B(ferry, std(0x2e7d6b, 0.6), 2.7, 0.18, 4.6, 0, 2.1, 0);
    SP(ferry, lampMat, 0.11, 0.11, 0.11, 0, 2.35, 0, true);
    signMesh(ferry, '渡轮', 1.7, 0.55, { bg: '#1f5d4f', fg: '#ffffff', factor: 1.2 }, 0, 1.5, 2.14, 0);
  }
  updaters.push((dt, t) => {
    const T = 46;
    const u = 0.5 - 0.5 * Math.cos((t / T) * Math.PI * 2);
    const z = lerp(-17.8, -26.5, u);
    const going = Math.sin((t / T) * Math.PI * 2) > 0 ? 1 : -1;
    ferry.position.set(-5, 0.4 + Math.sin(t * 1.3) * 0.05, z);
    ferry.rotation.y = going > 0 ? 0 : Math.PI;
    ferry.rotation.z = Math.sin(t * 1.1) * 0.02;
  });
  // piers
  const pierAt = (x, z, ry) => {
    const g = new THREE.Group(); g.position.set(x, 0.75, z); g.rotation.y = ry; scene.add(g);
    B(g, MAT.woodMid, 3.2, 0.25, 5.5, 0, 0, 0).receiveShadow = true;
    [[-1.35, -2.4], [1.35, -2.4], [-1.35, 2.4], [1.35, 2.4]].forEach(([px, pz]) => CY(g, MAT.woodDark, 0.14, 2.2, px, -1, pz, unitCyl6));
    SP(g, lampMat, 0.13, 0.13, 0.13, 1.35, 1.1, -2.4, true);
    CY(g, MAT.steelDark, 0.05, 1.1, 1.35, 0.55, -2.4, unitCyl6);
  };
  pierAt(-5, -17.2, 0); pierAt(-5, -27.4, 0);
  pierAt(-28, 18.2, 0.4);
}

/* ============================================================
   ATMOSPHERE — clouds, mist, drifting motes, birds
   ============================================================ */
const cloudMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.16, transparent: true, opacity: 0.72, roughness: 1, flatShading: true });
const clouds = [];
{
  for (let i = 0; i < 6; i++) {
    const g = new THREE.Group();
    const n = 4 + Math.floor(rand(3));
    for (let j = 0; j < n; j++) {
      SP(g, cloudMat, rand(2.8, 5.2), rand(1.7, 2.7), rand(2.2, 3.8), j * rand(2.2, 3.6) - n * 1.5, rand(-0.4, 1.1), rand(-1.6, 1.6), false);
    }
    g.position.set(rand(-100, 100), rand(52, 74), rand(-70, 60));
    scene.add(g);
    clouds.push({ g, v: rand(0.5, 1.15) });
  }
  updaters.push((dt) => {
    clouds.forEach(c => {
      c.g.position.x += c.v * dt;
      if (c.g.position.x > 110) c.g.position.x = -110;
    });
  });
}
const mistMat = new THREE.SpriteMaterial({ map: softTex, color: 0xe9f1f3, transparent: true, opacity: 0.15, depthWrite: false });
const mistGroup = new THREE.Group(); scene.add(mistGroup);
{
  const spots = [];
  for (let i = 0; i < 10; i++) spots.push([rand(-45, 45), rand(3, 7), -20.5 + rand(-1.5, 1.5), rand(16, 30)]);
  for (let i = 0; i < 8; i++) spots.push([rand(-40, 35), rand(3, 6), 17 + rand(-1.5, 1.5), rand(16, 28)]);
  for (let i = 0; i < 6; i++) spots.push([rand(4, 22), rand(5, 11), -13 + rand(-3, 3), rand(12, 20)]);
  for (let i = 0; i < 5; i++) spots.push([rand(-48, -30), rand(3, 6), rand(-8, 8), rand(14, 22)]);
  spots.forEach(([x, y, z, s]) => {
    const sp = new THREE.Sprite(mistMat);
    sp.position.set(x, y, z);
    sp.scale.set(s, s * rand(0.26, 0.4), 1);
    sp.userData = { bx: x, ph: rand(6), sp: rand(0.03, 0.09) };
    mistGroup.add(sp);
  });
  updaters.push((dt, t) => {
    mistGroup.children.forEach(sp => {
      sp.position.x = sp.userData.bx + Math.sin(t * sp.userData.sp + sp.userData.ph) * 3.2;
    });
  });
}
// drifting motes / fireflies
let dustMat, dustBase;
{
  const N = 220;
  const posArr = new Float32Array(N * 3);
  dustBase = [];
  for (let i = 0; i < N; i++) {
    const x = rand(-52, 52), z = rand(-38, 38);
    const y = terrainHeight(x, z) + rand(0.6, 7);
    dustBase.push([x, y, z, rand(6.3), rand(0.4, 1.2)]);
    posArr[i * 3] = x; posArr[i * 3 + 1] = y; posArr[i * 3 + 2] = z;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
  dustMat = new THREE.PointsMaterial({ color: 0xffdf8a, size: 0.55, map: softTex, transparent: true, opacity: 0.5, depthWrite: false });
  const pts = new THREE.Points(g, dustMat);
  scene.add(pts);
  updaters.push((dt, t) => {
    const a = g.attributes.position;
    dustBase.forEach(([x, y, z, ph, s], i) => {
      a.setXYZ(i, x + Math.sin(t * 0.3 * s + ph) * 1.4, y + Math.sin(t * 0.5 * s + ph * 2) * 0.7, z + Math.cos(t * 0.22 * s + ph) * 1.4);
    });
    a.needsUpdate = true;
  });
}
// birds circling the confluence
{
  const flock = new THREE.Group(); scene.add(flock);
  const birds = [];
  const birdMat = std(0xf0ece2, 0.9), tipMat = std(0x8a8f9e, 0.9);
  for (let i = 0; i < 7; i++) {
    const b = new THREE.Group();
    SP(b, birdMat, 0.16, 0.13, 0.4, 0, 0, 0, true);
    const wl = new THREE.Group(), wr = new THREE.Group();
    const mkWing = (grp, sgn) => {
      const wgeo = new THREE.BoxGeometry(1.05, 0.04, 0.3); wgeo.translate(sgn * 0.52, 0, 0);
      const w = new THREE.Mesh(wgeo, tipMat); grp.add(w);
    };
    mkWing(wl, -1); mkWing(wr, 1);
    b.add(wl, wr);
    flock.add(b);
    birds.push({ b, wl, wr, off: i, ph: rand(6) });
  }
  updaters.push((dt, t) => {
    const cx = -34, cz = -6, r = 20, h = 33;
    const a = t * 0.09;
    birds.forEach((bd, i) => {
      const lag = i * 0.045;
      const aa = a - lag;
      const sideOff = (i % 2 === 0 ? 1 : -1) * Math.ceil(i / 2) * 1.6;
      const rr = r - Math.ceil(i / 2) * 0.9;
      const x = cx + Math.cos(aa) * rr - Math.sin(aa) * sideOff;
      const z = cz + Math.sin(aa) * rr + Math.cos(aa) * sideOff;
      const y = h + Math.sin(t * 0.8 + bd.ph) * 1.2 - i * 0.25;
      bd.b.position.set(x, y, z);
      bd.b.rotation.y = Math.atan2(-Math.sin(aa), Math.cos(aa)) + (i === 0 ? 0 : 0);
      const flap = Math.sin(t * 9 + bd.ph) * 0.65;
      bd.wl.rotation.z = flap; bd.wr.rotation.z = -flap;
    });
  });
}

/* ============================================================
   LANDMARK DATA, LABELS, PICKING
   ============================================================ */
const LANDMARKS = {
  jiefangbei: {
    zh: '解放碑', en: 'Jiefangbei', tag: '市中心 · CBD', label: true,
    anchor: V3(-1, 26.5, 0), base: V3(-1, 11.4, 0), cam: V3(24, 30, 24), tgt: V3(-1, 15, 0),
    desc: '重庆的城市客厅。解放碑是纪念抗战胜利的时钟塔，立在层层叠叠的山城商业中心里——脚下的plaza是市民晨练、跳坝坝舞、喂鸽子的地方。',
    fact: '小贴士：解放碑附近的千厮门大桥一到晚上就有灯光秀，桥面灯带会轮换彩虹色。',
  },
  hongyadong: {
    zh: '洪崖洞', en: 'Hongyadong', tag: '吊脚楼群 · 古迹', label: true,
    anchor: V3(12.7, 17.5, -12), base: V3(12.7, 1.2, -16), cam: V3(-8, 18, -44), tgt: V3(12.7, 9.5, -12.5),
    desc: '依悬崖而建的吊脚楼群，十一层楼高的洞窟式建筑群从江边一直长到山顶。夜里整片楼群灯火通明，被网友称为「千与千寻同款」。',
    fact: '小贴士：注意东侧那部玻璃电梯，它在楼群之间上下穿梭；西端还有一道小瀑布。',
  },
  cableway: {
    zh: '嘉陵江索道', en: 'Jialing River Cableway', tag: '跨江索道', label: true,
    anchor: V3(-16, 24, -21), base: V3(-16, 1, -21), cam: V3(-41, 27, -47), tgt: V3(-16, 16, -21),
    desc: '横跨嘉陵江的空中通道，1987年通车，是重庆最具代表性的过江方式。红黄相间的轿厢悬在江面上，脚下就是滚滚江水。',
    fact: '小贴士：索道轿厢是双向对开的，两端错时发车，桥塔之间还能看到对面的轿厢迎面而来。',
  },
  liziba: {
    zh: '李子坝轻轨站', en: 'Liziba Station', tag: '轻轨穿楼奇观', label: true,
    anchor: V3(-33, 29, -13), base: V3(-33, 5.6, -13), cam: V3(-62, 26, -48), tgt: V3(-33, 14, -13),
    desc: '轻轨2号线从一栋十九层居民楼的六至八层穿过。列车进洞、喇叭减速、出洞转弯——整套动作在楼里一气呵成，楼下还有专门的观景平台。',
    fact: '小贴士：站在南侧观景台，等一班从楼洞里穿出来的绿色轻轨，是游客最爱的机位。',
  },
  qiansimen: {
    zh: '千厮门大桥', en: 'Qiansimen Bridge', tag: '嘉陵江大桥', label: true,
    anchor: V3(26, 27, -19), base: V3(26, 1, -19), cam: V3(0, 26, -38), tgt: V3(26, 14, -19),
    desc: '连接渝中与江北的斜拉桥。桥身洁白，江面宽阔，夜里桥栏灯带依次点亮，车流在灯光里穿行——重庆是出了名的「桥都」。',
    fact: '小贴士：桥面两侧各有一条人行道，走到桥心回望洪崖洞，是拍夜景的绝佳位置。',
  },
  confluence: {
    zh: '两江交汇', en: 'Two Rivers Meet', tag: '长江 · 嘉陵江', label: true,
    anchor: V3(-44, 6, -1), base: V3(-43, 1, 0), cam: V3(-64, 27, -35), tgt: V3(-41, 3, 0),
    desc: '嘉陵江与长江在半岛西端汇合。左边是嘉陵江的清绿，右边是长江的浑黄，两江在山城脚下交汇成一幅天然的调色盘。',
    fact: '小贴士：注意水面上的游船和渡轮——它们正绕着半岛往返于两江之间。',
  },
  raffles: {
    zh: '来福士', en: 'Raffles City', tag: '水晶塔群', label: false,
    anchor: V3(22, 30, 0), base: V3(22, 3, 0), cam: V3(48, 26, -26), tgt: V3(22, 16, 0),
    desc: '立在半岛东端的四座水晶塔，塔顶由空中连桥相接，像一串悬在两江之上的水晶。',
    fact: '小贴士：从江北往渝中看，暮色里塔身的玻璃幕墙会泛起整片金紫色的反光。',
  },
};

// selection ring + beam
const selRing = new THREE.Group();
{
  const ring = new THREE.Mesh(new THREE.RingGeometry(2.5, 2.95, 40), new THREE.MeshBasicMaterial({ color: 0xe8b04b, transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.25; selRing.add(ring);
  const ring2 = new THREE.Mesh(new THREE.RingGeometry(3.4, 3.55, 40), new THREE.MeshBasicMaterial({ color: 0xe8b04b, transparent: true, opacity: 0.4, depthWrite: false, side: THREE.DoubleSide }));
  ring2.rotation.x = -Math.PI / 2; ring2.position.y = 0.25; selRing.add(ring2);
  const beamM = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 7, 8, 1, true), new THREE.MeshBasicMaterial({ color: 0xe8b04b, transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }));
  beamM.position.y = 3.5; selRing.add(beamM);
  selRing.visible = false;
  scene.add(selRing);
  updaters.push((dt, t) => {
    if (!selRing.visible) return;
    const s = 1 + Math.sin(t * 2.6) * 0.1;
    selRing.children[0].scale.set(s, s, 1);
    selRing.children[1].scale.set(2 - s, 2 - s, 1);
    selRing.children[0].material.opacity = 0.65 + Math.sin(t * 2.6) * 0.25;
  });
}

// projected labels
const labelsWrap = document.getElementById('labels');
const labelEls = [];
Object.entries(LANDMARKS).forEach(([id, lm]) => {
  if (!lm.label) return;
  const el = document.createElement('div');
  el.className = 'label3d';
  el.innerHTML = `<div class="pill">${lm.zh}<small>${lm.en}</small></div><div class="stem"></div><div class="dot"></div>`;
  el.addEventListener('click', (e) => { e.stopPropagation(); selectLandmark(id, true); });
  labelsWrap.appendChild(el);
  labelEls.push({ el, lm });
});
let labelsOn = true;
const projV = new THREE.Vector3();
function updateLabels() {
  labelEls.forEach(({ el, lm }) => {
    if (!labelsOn) { el.style.opacity = '0'; el.style.pointerEvents = 'none'; return; }
    projV.copy(lm.anchor).project(camera);
    const behind = projV.z > 1 || projV.z < -1;
    const x = (projV.x * 0.5 + 0.5) * window.innerWidth;
    const y = (-projV.y * 0.5 + 0.5) * window.innerHeight;
    el.style.left = `${x}px`; el.style.top = `${y}px`;
    const dist = camera.position.distanceTo(lm.anchor);
    const fade = behind ? 0 : clamp(1.25 - dist / 190, 0.25, 1);
    el.style.opacity = String(fade);
    el.style.pointerEvents = behind ? 'none' : 'auto';
  });
}

// camera fly-to
let camAnim = null;
function flyTo(pos, tgt, dur = 1500) {
  camAnim = {
    t0: performance.now(), dur,
    fp: camera.position.clone(), tp: pos.clone(),
    ft: controls.target.clone(), tt: tgt.clone(),
  };
  setAutoOrbit(false);
}
controls.addEventListener('start', () => { camAnim = null; });

// info card
const infoCard = document.getElementById('infoCard');
function selectLandmark(id, fly = false) {
  const lm = LANDMARKS[id];
  if (!lm) return;
  document.getElementById('infoTag').textContent = lm.tag;
  document.getElementById('infoZh').textContent = lm.zh;
  document.getElementById('infoEn').textContent = lm.en;
  document.getElementById('infoDesc').textContent = lm.desc;
  document.getElementById('infoFact').textContent = lm.fact;
  infoCard.classList.remove('hidden-card');
  selRing.position.copy(lm.base);
  selRing.visible = true;
  if (fly) flyTo(lm.cam, lm.tgt);
}
document.getElementById('btnInfoClose').addEventListener('click', () => {
  infoCard.classList.add('hidden-card');
  selRing.visible = false;
});

// raycast picking (click, not drag)
const raycaster = new THREE.Raycaster();
const pointerNDC = new THREE.Vector2();
let downX = 0, downY = 0, downT = 0;
renderer.domElement.addEventListener('pointerdown', (e) => { downX = e.clientX; downY = e.clientY; downT = performance.now(); });
renderer.domElement.addEventListener('pointerup', (e) => {
  if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6 || performance.now() - downT > 450) return;
  pointerNDC.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
  raycaster.setFromCamera(pointerNDC, camera);
  const hits = raycaster.intersectObjects(clickableGroups, true);
  if (!hits.length) return;
  let obj = hits[0].object;
  while (obj && !obj.userData.landmarkId) obj = obj.parent;
  if (obj && obj.userData.landmarkId) selectLandmark(obj.userData.landmarkId, true);
});

/* ============================================================
   ENVIRONMENT PRESETS (time of day)
   ============================================================ */
function resolvePreset(p) {
  return {
    top: new THREE.Color(p.top), bottom: new THREE.Color(p.bottom), fog: new THREE.Color(p.fog),
    fogNear: p.fogNear, fogFar: p.fogFar,
    sun: new THREE.Color(p.sun), sunI: p.sunI, sunPos: V3(...p.sunPos),
    hemiSky: new THREE.Color(p.hemiSky), hemiGround: new THREE.Color(p.hemiGround), hemiI: p.hemiI,
    exposure: p.exposure, windows: p.windows, lamps: p.lamps, signs: p.signs,
    water: new THREE.Color(p.water), stars: p.stars, mist: p.mist, glow: p.glow,
    bridge: p.bridge, dust: p.dust, cloud: new THREE.Color(p.cloud),
  };
}
const PRESETS = {
  morning: resolvePreset({ top: '#6fa8c4', bottom: '#e8f0e6', fog: '#c9dcd8', fogNear: 80, fogFar: 300, sun: '#fff2d8', sunI: 2.7, sunPos: [55, 42, -25], hemiSky: '#bcd8e6', hemiGround: '#7d8f6d', hemiI: 0.95, exposure: 1.02, windows: 0.3, lamps: 0.35, signs: 0.35, water: '#3f8580', stars: 0, mist: 0.34, glow: 6, bridge: 0.5, dust: 0.25, cloud: '#ffffff' }),
  golden: resolvePreset({ top: '#5d74ae', bottom: '#f2a863', fog: '#dda075', fogNear: 110, fogFar: 360, sun: '#ffab5e', sunI: 2.9, sunPos: [-75, 24, -30], hemiSky: '#8fa3cc', hemiGround: '#6b5a4a', hemiI: 0.72, exposure: 1.05, windows: 1.05, lamps: 1.5, signs: 0.85, water: '#2e6f73', stars: 0.18, mist: 0.15, glow: 45, bridge: 1.5, dust: 0.5, cloud: '#ffd9b0' }),
  night: resolvePreset({ top: '#0a0f28', bottom: '#2a3560', fog: '#161e38', fogNear: 90, fogFar: 330, sun: '#9db8ff', sunI: 0.55, sunPos: [45, 80, -45], hemiSky: '#2e3c6e', hemiGround: '#191722', hemiI: 0.5, exposure: 1.12, windows: 2.0, lamps: 2.8, signs: 1.6, water: '#17405a', stars: 1, mist: 0.1, glow: 90, bridge: 2.4, dust: 0.95, cloud: '#5a6b9e' }),
};
function cloneEnv(e) {
  const o = {};
  for (const k in e) {
    const v = e[k];
    o[k] = v && v.isColor ? v.clone() : v && v.isVector3 ? v.clone() : v;
  }
  return o;
}
let env = cloneEnv(PRESETS.golden);
let envFrom = cloneEnv(env), envTo = cloneEnv(env), envT = 1;
function applyEnv(e) {
  skyUniforms.top.value.copy(e.top);
  skyUniforms.bottom.value.copy(e.bottom);
  scene.fog.color.copy(e.fog); scene.fog.near = e.fogNear; scene.fog.far = e.fogFar;
  sun.color.copy(e.sun); sun.intensity = e.sunI; sun.position.copy(e.sunPos);
  hemi.color.copy(e.hemiSky); hemi.groundColor.copy(e.hemiGround); hemi.intensity = e.hemiI;
  renderer.toneMappingExposure = e.exposure;
  facadeMats.forEach(m => { m.emissiveIntensity = e.windows * (m.userData.factor ?? 1); });
  signMats.forEach(m => { m.emissiveIntensity = e.signs * (m.userData.factor ?? 1); });
  lampMat.emissiveIntensity = e.lamps;
  lanternMat.emissiveIntensity = e.lamps * 0.9;
  lanternMat2.emissiveIntensity = e.lamps * 0.9;
  headlightMat.emissiveIntensity = 0.35 + e.lamps * 0.85;
  taillightMat.emissiveIntensity = 0.4 + e.lamps * 0.5;
  beamMat.opacity = clamp((e.lamps - 0.3) * 0.22, 0, 0.3);
  waterMat.color.copy(e.water);
  starMat.opacity = e.stars;
  mistMat.opacity = e.mist;
  glowLights.forEach(l => { l.intensity = e.glow; });
  bridgeLightMats.forEach(m => { m.emissiveIntensity = e.bridge; });
  if (dustMat) dustMat.opacity = e.dust;
  cloudMat.color.copy(e.cloud);
}
applyEnv(env);
function setPreset(name) {
  envFrom = cloneEnv(env);
  envTo = cloneEnv(PRESETS[name]);
  envT = 0;
}
const colorKeys = ['top', 'bottom', 'fog', 'sun', 'hemiSky', 'hemiGround', 'water', 'cloud'];
const numKeys = ['fogNear', 'fogFar', 'sunI', 'hemiI', 'exposure', 'windows', 'lamps', 'signs', 'stars', 'mist', 'glow', 'bridge', 'dust'];
function stepEnv(dt) {
  if (envT >= 1) return;
  envT = Math.min(1, envT + dt / 1.5);
  const t = envT * envT * (3 - 2 * envT);
  colorKeys.forEach(k => env[k].copy(envFrom[k]).lerp(envTo[k], t));
  numKeys.forEach(k => { env[k] = lerp(envFrom[k], envTo[k], t); });
  env.sunPos.copy(envFrom.sunPos).lerp(envTo.sunPos, t);
  applyEnv(env);
}

// point glows at key spots
addGlow(12.7, 9, -13, 0xffa050, 42);
addGlow(-1, 15, 0, 0xffd9a0, 26);
addGlow(6, 4, 17, 0xff9a60, 24);
addGlow(-33, 14, -13, 0xbfe8ff, 26);

/* ============================================================
   UI WIRING
   ============================================================ */
const btnOrbit = document.getElementById('btnOrbit');
function setAutoOrbit(on) {
  controls.autoRotate = on;
  btnOrbit.classList.toggle('active', on);
}
btnOrbit.addEventListener('click', () => setAutoOrbit(!controls.autoRotate));
controls.addEventListener('start', () => { if (controls.autoRotate) setAutoOrbit(false); });

const btnLabels = document.getElementById('btnLabels');
btnLabels.addEventListener('click', () => {
  labelsOn = !labelsOn;
  btnLabels.classList.toggle('active', labelsOn);
});
const btnMist = document.getElementById('btnMist');
btnMist.addEventListener('click', () => {
  mistGroup.visible = !mistGroup.visible;
  btnMist.classList.toggle('active', mistGroup.visible);
});
document.getElementById('btnReset').addEventListener('click', () => {
  infoCard.classList.add('hidden-card');
  selRing.visible = false;
  flyTo(INIT_POS, INIT_TGT, 1600);
});
document.querySelectorAll('.preset').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.preset').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    setPreset(btn.dataset.preset);
  });
});
const compassNeedle = document.getElementById('compassNeedle');

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

/* ============================================================
   ANIMATION LOOP
   ============================================================ */
// debug/testing handle (also handy in the browser console)
window.__cq = {
  camera, controls, flyTo, selectLandmark, setPreset, scene, LANDMARKS, renderer,
  flyToXYZ: (x, y, z, a, b, c, dur = 1400) => flyTo(V3(x, y, z), V3(a, b, c), dur),
};

const clock = new THREE.Clock();
let firstFrame = true;
const easeInOut = (t) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

function animate() {
  requestAnimationFrame(animate);
  const rawDt = clock.getDelta();
  const dt = Math.min(rawDt, 0.05);
  const t = clock.elapsedTime;

  stepEnv(Math.min(rawDt, 0.5));

  // camera fly-to
  if (camAnim) {
    const k = clamp((performance.now() - camAnim.t0) / camAnim.dur, 0, 1);
    const e = easeInOut(k);
    camera.position.lerpVectors(camAnim.fp, camAnim.tp, e);
    controls.target.lerpVectors(camAnim.ft, camAnim.tt, e);
    if (k >= 1) camAnim = null;
  }
  controls.update();

  // water flow
  waterBump.offset.x = (t * 0.016) % 1;
  waterBump.offset.y = (t * 0.007) % 1;

  // swaying foliage & lanterns
  swayers.forEach(s => {
    const v = Math.sin(t * s.speed + s.phase) * s.amp;
    if (s.axis === 'z') s.obj.rotation.z = v; else s.obj.rotation.x = v;
  });

  // generic updaters
  updaters.forEach(f => f(dt, t));

  // walkers
  walkers.forEach(w => {
    w.u += (w.dir * w.speed * dt) / w.len;
    if (w.loop) {
      w.u = ((w.u % 1) + 1) % 1;
    } else if (w.u > 1) { w.u = 1; w.dir = -1; } else if (w.u < 0) { w.u = 0; w.dir = 1; }
    const p = w.curve.getPointAt(w.u);
    const tan = w.curve.getTangentAt(w.u);
    const side = V3(-tan.z, 0, tan.x).normalize();
    const px = p.x + side.x * w.lat, pz = p.z + side.z * w.lat;
    const py = p.y + Math.abs(Math.sin(w.phase)) * 0.02;
    w.p.group.position.set(px, py, pz);
    const dx = tan.x * w.dir, dz = tan.z * w.dir;
    w.p.group.rotation.y = Math.atan2(dx, dz);
    w.phase += dt * w.speed * w.swing * 2.4;
    const sw = Math.sin(w.phase);
    w.p.legL.rotation.x = sw * 0.62;
    w.p.legR.rotation.x = -sw * 0.62;
    w.p.armL.rotation.x = -sw * 0.5;
    w.p.armR.rotation.x = sw * 0.5;
    w.p.upper.position.y = 0.84 + Math.abs(Math.cos(w.phase)) * 0.045;
    w.p.upper.rotation.x = 0.05;
  });

  // traffic movers
  movers.forEach(m => {
    m.u += (m.dir * m.speed * dt) / m.len;
    if (m.loop) {
      m.u = ((m.u % 1) + 1) % 1;
    } else if (m.u > 1) { m.u = 1; m.dir = -1; } else if (m.u < 0) { m.u = 0; m.dir = 1; }
    const p = m.curve.getPointAt(m.u);
    const tan = m.curve.getTangentAt(m.u);
    const side = V3(-tan.z, 0, tan.x).normalize();
    const lat = m.loop ? m.lane : m.lane * m.dir;
    m.group.position.set(p.x + side.x * lat, p.y + 0.04, p.z + side.z * lat);
    m.group.rotation.y = Math.atan2(tan.x * m.dir, tan.z * m.dir);
    m.wheels.forEach(wh => { wh.rotation.x += (m.speed * dt * m.dir) / 0.35; });
  });

  // bridge light show (cycling colours)
  bridgeLightMats.forEach((m, i) => {
    m.emissive.setHSL(((t * 0.025) + i * 0.08) % 1, 0.78, 0.62);
    m.color.copy(m.emissive).multiplyScalar(0.35);
  });
  // beacon pulse
  beaconMat.emissiveIntensity = Math.sin(t * 2.2) > 0.1 ? 2.6 : 0.12;

  // labels + compass
  updateLabels();
  compassNeedle.style.transform = `rotate(${controls.getAzimuthalAngle()}rad)`;

  renderer.render(scene, camera);

  if (firstFrame) {
    firstFrame = false;
    setTimeout(() => document.getElementById('loader').classList.add('done'), 450);
  }
}
animate();
