import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// ---------------------------------------------------------------- renderer / scene
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x221833, 300, 660);

const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1200);
camera.position.set(0, 55, 95);
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 0, 0);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.minDistance = 12;
controls.maxDistance = 520;
controls.maxPolarAngle = Math.PI * 0.55;

// ---------------------------------------------------------------- lights
const hemi = new THREE.HemisphereLight(0x8fb4d8, 0x7a6a4a, 0.75);
const sun = new THREE.DirectionalLight(0xffc98e, 2.0);
sun.position.set(-140, -170, 240);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -170;
sun.shadow.camera.right = 170;
sun.shadow.camera.top = 170;
sun.shadow.camera.bottom = -170;
sun.shadow.camera.near = 40;
sun.shadow.camera.far = 520;
sun.shadow.bias = -0.0004;
scene.add(hemi, sun);

// ---------------------------------------------------------------- sky dome
const SKY_R = 560;
const skyUniforms = {
  uTop: { value: new THREE.Color(0x2b3a67) },
  uBottom: { value: new THREE.Color(0xff9a5c) },
};
const skyMat = new THREE.ShaderMaterial({
  uniforms: skyUniforms,
  vertexShader: `
    varying vec3 vDir;
    void main() {
      vDir = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,
  fragmentShader: `
    varying vec3 vDir;
    uniform vec3 uTop;
    uniform vec3 uBottom;
    void main() {
      float h = clamp(normalize(vDir).y, 0.0, 1.0);
      vec3 col = mix(uBottom, uTop, pow(h, 0.62));
      gl_FragColor = vec4(col, 1.0);
    }`,
});
const sky = new THREE.Mesh(new THREE.SphereGeometry(SKY_R, 32, 16), skyMat);
sky.frustumCulled = false;
scene.add(sky);

// stars (shown in night mood)
const starCount = 260;
const starPos = new Float32Array(starCount * 3);
for (let i = 0; i < starCount; i++) {
  const th = Math.random() * Math.PI * 2;
  const ph = Math.acos(2 * Math.random() - 1);
  const dir = new THREE.Vector3(Math.sin(ph) * Math.cos(th), Math.sin(ph) * Math.sin(th), Math.cos(ph));
  const p = dir.multiplyScalar(SKY_R * 0.995);
  starPos[i * 3] = p.x; starPos[i * 3 + 1] = p.y; starPos[i * 3 + 2] = p.z;
}
const starGeo = new THREE.BufferGeometry();
starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({
  color: 0xffffff, size: 1.9, sizeAttenuation: true, transparent: true, opacity: 0, depthWrite: false,
}));
scene.add(stars);

// ---------------------------------------------------------------- ground (code-built, vertex colors)
const ggeo = new THREE.PlaneGeometry(340, 340, 72, 72);
{
  const pos = ggeo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    const n = Math.sin(x * 0.012 + z * 0.019) * 0.5 + Math.sin(x * 0.05) * 0.3 + Math.cos(z * 0.04) * 0.2;
    const t = (n + 1) / 2;
    const c = new THREE.Color(0xd9bf9a).lerp(new THREE.Color(0xa98a63), t);
    colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
  }
  ggeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
}
const ground = new THREE.Mesh(ggeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 }));
ground.rotation.x = Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// ---------------------------------------------------------------- helpers
function mat(color, opts) {
  return new THREE.MeshStandardMaterial(Object.assign({ color: new THREE.Color(color), roughness: 0.9, metalness: 0 }, opts || {}));
}
function box(w, h, d, material, x, y, z) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  m.position.set(x || 0, y || 0, z || 0);
  return m;
}
function cyl(radius, height, material, x, y, z, rot) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, height, 12), material);
  m.position.set(x || 0, y || 0, z || 0);
  if (rot) m.rotation.x = rot;
  return m;
}
function cone(r1, h, material, x, y, z, rot) {
  const m = new THREE.Mesh(new THREE.ConeGeometry(r1, h, 8), material);
  m.position.set(x || 0, y || 0, z || 0);
  if (rot) m.rotation.x = rot;
  return m;
}

// ---------------------------------------------------------------- roads, sidewalks, intersections
const ROAD_X = [-60, 0, 60];
const ROAD_Z = [-60, 0, 60];
const asphalt = mat(0x4b5563);
const sidewalkMat = mat(0xcfc4ae);
const grassMat = mat(0x7d8f5c);
const roadY = 5;

for (const x of ROAD_X) {
  scene.add(box(18, 0.6, 340, asphalt, x, roadY, 0));
  scene.add(box(8, 0.5, 340, sidewalkMat, x - 13, 4.7, 0));
  scene.add(box(8, 0.5, 340, sidewalkMat, x + 13, 4.7, 0));
}
for (const z of ROAD_Z) {
  scene.add(box(340, 0.6, 18, asphalt, 0, roadY, z));
  scene.add(box(340, 0.5, 8, sidewalkMat, 0, 4.7, z - 13));
  scene.add(box(340, 0.5, 8, sidewalkMat, 0, 4.7, z + 13));
}
for (const x of ROAD_X) for (const z of ROAD_Z) {
  scene.add(box(18, 1.0, 18, grassMat, x, 6.0, z));
}

// ---------------------------------------------------------------- window materials (emissive at night)
const windowMats = [];
function winMat() {
  const m = new THREE.MeshStandardMaterial({ color: 0x7fa8c9, roughness: 0.4, emissive: 0x000000, emissiveIntensity: 0 });
  windowMats.push(m);
  return m;
}
function setWindows(night) {
  const c = night ? 0xffc078 : 0x000000;
  for (const m of windowMats) { m.emissive.setHex(c); m.emissiveIntensity = night ? 0.9 : 0.0; }
}

// ---------------------------------------------------------------- adobe buildings
function makeAdobeBuilding(x, z, spec) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  const w = spec.w, d = spec.d, h = spec.h;
  const wall = mat(spec.color || 0xd8c6a4);
  g.add(box(w, h, d, wall, 0, h / 2, 0));
  const roofMat = mat(spec.roof === 'red' ? 0xb04a2e : 0x8a8f98);
  g.add(box(w + 1.4, 0.8, d + 1.4, roofMat, 0, h + 0.4, 0));
  g.add(box(w + 0.9, 0.35, d + 0.9, roofMat, 0, h + 0.975, 0));
  // door + steps
  g.add(box(1.8, h * 0.45, 0.25, mat(0x4a3b28), 0, h * 0.225, d / 2 + 0.05));
  g.add(box(2.6, 0.3, 1.2, mat(0x8d8172), 0, 0.15, d / 2 + 0.5));
  // windows on the front
  const xs = (w > 11) ? [-2.4, 2.4] : [-2.4, 0, 2.4];
  for (const wx of xs) {
    for (const wy of [h * 0.68, h * 0.32]) {
      const wm = winMat();
      const win = box(1.15, 0.95, 0.15, wm, wx, wy, d / 2 + 0.1);
      g.add(win);
    }
  }
  // wooden beams for 'wood' variant
  if (spec.roof === 'wood') {
    for (const sx of [-1, 1]) {
      g.add(box(0.3, h * 0.6, 0.2, mat(0x6b4a2a), sx * (w / 2 - 0.6), h * 0.3, 0));
    }
  }
  scene.add(g);
  return g;
}

// ---------------------------------------------------------------- signs (canvas-generated)
function makeSign(text, x, z, scale = 1) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#1c1410';
  ctx.fillRect(0, 0, 512, 128);
  ctx.strokeStyle = '#c9a24b'; ctx.lineWidth = 6; ctx.strokeRect(3, 3, 506, 122);
  ctx.fillStyle = '#f2e3bd';
  ctx.font = 'bold 64px Georgia, serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, 256, 66);
  const tex = new THREE.CanvasTexture(c);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(6 * scale, 1.5 * scale), new THREE.MeshBasicMaterial({ map: tex }));
  const g = new THREE.Group();
  g.position.set(x, 3 * scale, z);
  scene.add(g);
}

// ---------------------------------------------------------------- landmarks: plaza fountain, benches
function makeFountain(x, z) {
  scene.add(cyl(3.4, 0.9, mat(0xcfc4ae), x, 0.45, z));
  scene.add(cyl(2.9, 0.5, mat(0x8fb4d8), x, 0.7, z));
  const water = makeRiver([[-1, z], [0, z], [1, z]], 1.7, 1.05);
  scene.add(water.mesh);
}
function makeBench(x, z, rotY) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = rotY || 0;
  g.add(box(1.9, 0.18, 0.55, mat(0x8a6f4d), 0, 0.52, 0));
  g.add(box(1.9, 0.18, 0.55, mat(0x8a6f4d), 0, 0.3, 0.32));
  for (const sx of [-0.75, 0.75]) {
    g.add(cyl(0.1, 0.5, mat(0x5a4632), sx, 0.25, 0));
    g.add(box(0.25, 0.35, 0.6, mat(0x5a4632), sx, 0.7, 0.18));
  }
  g.add(box(0.25, 0.35, 0.6, mat(0x5a4632), 0, 0.7, -0.18));
  scene.add(g);
  return g;
}

// ---------------------------------------------------------------- lamp posts
const lampLights = [];
function makeLamp(x, z) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.add(cyl(0.14, 5, mat(0x3a3a44), 0, 2.5, 0));
  g.add(box(1.5, 0.4, 0.4, mat(0x22242a), 0, 5.2, 0));
  const light = new THREE.PointLight(0xffd9a0, 0, 28, 2);
  light.position.set(0, 4.6, 0);
  scene.add(light);
  lampLights.push(light);
  scene.add(g);
}

// ---------------------------------------------------------------- flowing water strip
function makeRiver(points, width, baseY) {
  const n = points.length;
  const segs = [];
  for (let i = 0; i < n; i++) {
    const a = points[i];
    const b = (i < n - 1) ? points[i + 1] : points[0];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 0.001;
    segs.push({ a: a, b: b, len: len, cum: 0 });
  }
  let acc = 0;
  for (const sg of segs) { sg.cum = acc; acc += sg.len; }
  const total = acc;
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(n * 2 * 3);
  const idx = [];
  for (let i = 0; i < n; i++) idx.push(i * 2, i * 2 + 1, ((i + 1) % n) * 2 + 1, ((i + 1) % n) * 2);
  geo.setIndex(idx);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x4a8fb0, roughness: 0.15, metalness: 0.2, transparent: true, opacity: 0.92,
  });
  const mesh = new THREE.Mesh(geo, waterMat);
  mesh.frustumCulled = false;
  scene.add(mesh);
  function at(s) {
    for (let i = 0; i < segs.length; i++) {
      if (s <= segs[i].cum + segs[i].len || i === segs.length - 1) {
        const t = (s - segs[i].cum) / segs[i].len;
        return [segs[i].a[0] + (segs[i].b[0] - segs[i].a[0]) * t,
                segs[i].a[1] + (segs[i].b[1] - segs[i].a[1]) * t];
      }
    }
  }
  function rebuild(t) {
    const offset = (t * 0.9) % total;
    for (let i = 0; i < n; i++) {
      const s = i * (total / n) + offset;
      const p = at(s);
      let tx = 1, tz = 0;
      for (const sg of segs) {
        if (s >= sg.cum && s <= sg.cum + sg.len) {
          const tt = (s - sg.cum) / sg.len;
          tx = (sg.b[0] - sg.a[0]) * tt;
          tz = (sg.b[1] - sg.a[1]) * tt;
          break;
        }
      }
      let l = Math.hypot(tx, tz) || 1;
      tx /= l; tz /= l;
      const nx = -tz, nz = tx;
      const y = baseY + Math.sin(s * 6 + t * 2.0) * 0.16;
      pos[(i * 2) * 3] = p[0] - nx * (width / 2);
      pos[(i * 2) * 3 + 1] = y;
      pos[(i * 2) * 3 + 2] = p[1] - nz * (width / 2);
      pos[(i * 2 + 1) * 3] = p[0] + nx * (width / 2);
      pos[(i * 2 + 1) * 3 + 1] = y;
      pos[(i * 2 + 1) * 3 + 2] = p[1] + nz * (width / 2);
    }
    mesh.geometry.attributes.position.needsUpdate = true;
  }
  return { mesh: mesh, rebuild: rebuild };
}

// ---------------------------------------------------------------- trees
const treeSpots = [[-120, -120], [-110, -95], [-95, -130], [-130, -110], [-60, -120],
  [60, -120], [120, -120], [0, -130], [-130, 0], [130, 0], [0, 130], [-120, 0],
  [120, 0], [-90, -60], [90, -60], [-90, 60], [90, 60], [0, -90], [0, 90],
  [40, -40], [-40, -40], [40, 40], [-40, 40], [-70, 70], [70, 70]];
const treeMats = [mat(0x2e6b3a), mat(0x3d8a4a), mat(0x4c9e5a)];
const pineT = [];
function makeTree(x, z, kind, i) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  if (kind === 'pine') {
    g.add(cyl(0.3, 1.1, mat(0x5a4632), 0, 0.55, 0));
    g.add(cone(1.5, 2.0, mat(0x1f5c2a), 0, 2.0, 0));
    g.add(cone(1.1, 1.6, mat(0x2a7a3a), 0, 3.6, 0));
    g.add(cone(0.7, 1.1, mat(0x3a9a50), 0, 4.4, 0));
  } else {
    const r = 0.9 + ((i * 37) % 10) / 10;
    const s = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), treeMats[i % treeMats.length]);
    s.scale.y = 0.7;
    s.position.y = r * 0.7;
    g.add(s);
  }
  scene.add(g);
  pineT.push({ g: g, phase: Math.random() * 10 });
  return g;
}
for (let i = 0; i < treeSpots.length; i++) makeTree(treeSpots[i][0], treeSpots[i][1], i % 3 === 2 ? 'bush' : 'pine', i);

const rivers = [];

// ---------------------------------------------------------------- cacti
function makeCactus(x, z, h) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  const segH = h / 3;
  g.add(cyl(0.35, segH, mat(0x3d7a4a), 0, segH / 2, 0));
  g.add(cyl(0.27, segH, mat(0x357a44), 0, segH * 1.5, 0));
  g.add(cyl(0.19, segH * 1.5, mat(0x419a58), 0, segH * 2 + segH * 0.75, 0));
  scene.add(g);
}
makeCactus(-20, -20, 3.2);
makeCactus(20, -20, 2.6);
makeCactus(-20, 20, 3.6);
makeCactus(20, 20, 2.4);
makeCactus(-150, -40, 2.2);
makeCactus(150, -40, 2.8);

// ---------------------------------------------------------------- building placement
const variants = [
  { w: 13, d: 9, h: 7, roof: 'red' },
  { w: 9, d: 8, h: 5, roof: 'gray' },
  { w: 14, d: 7, h: 6, roof: 'red' },
  { w: 8, d: 7, h: 4, roof: 'wood' },
];
const gridX = [-150, -60, 0, 60, 150];
const gridZ = [-150, -60, 0, 60, 150];
let vi = 0;
for (let i = 0; i < 4; i++) {
  for (let j = 0; j < 4; j++) {
    if (i === 1 && j === 1) continue; // plaza area
    if (i === 2 && j === 2) continue; // cathedral area
    const x0 = gridX[i], x1 = gridX[i + 1], z0 = gridZ[j], z1 = gridZ[j + 1];
    makeAdobeBuilding(x0 + (x1 - x0) * 0.3, z0 + (z1 - z0) * 0.5, variants[vi++ % variants.length]);
    makeAdobeBuilding(x0 + (x1 - x0) * 0.7, z0 + (z1 - z0) * 0.3, variants[vi++ % variants.length]);
  }
}

// ---------------------------------------------------------------- palace of the governors
function makePalace(x, z) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.add(box(24, 8, 7, mat(0xd8c6a4), 0, 4, 0));
  for (let k = -2; k <= 2; k++) {
    g.add(box(2.2, 1.6, 0.5, mat(0xcfc4ae), k * 2.2, 1.6, 3.75));
  }
  g.add(box(1.8, 1.6, 0.5, mat(0x4a3b28), 0, 1.6, 3.75));
  scene.add(g);
  makeSign('PALACE OF THE GOVERNORS', x, z - 1, 0.9);
}
// ---------------------------------------------------------------- cathedral
function makeCathedral(x, z) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.add(box(12, 7, 10, mat(0xd8c6a4), 0, 3.5, 0));
  g.add(cyl(1.8, 11, mat(0xd8c6a4), 0, 7 + 5.5, 0));
  g.add(cone(1.0, 5, mat(0xb04a2e), 0, 7 + 11 + 2.5, 0));
  g.add(box(13, 0.6, 11, mat(0xb04a2e), 0, 7 + 0.3, 0));
  scene.add(g);
  makeSign('CATHEDRAL', x, z, 0.9);
}
// ---------------------------------------------------------------- plaza
makeFountain(0, 0);
makeBench(0, -16, Math.PI / 2);
makeBench(0, 16, Math.PI / 2);
makeLamp(0, -30);
makeLamp(0, 30);
makeLamp(-30, 0);
makeLamp(30, 0);
makeSign('PLAZA', 0, -8, 1.0);
// ---------------------------------------------------------------- palace & cathedral placement
makePalace(-45, -45);
makeCathedral(45, 45);
// ---------------------------------------------------------------- canyon road signs
makeSign('CANYON ROAD', -95, -95, 1.0);
makeSign('CANYON ROAD', 95, 95, 1.0);
makeSign('SANTA FE', 0, -100, 1.0);

// ---------------------------------------------------------------- river
const riverPoints = [[-170, -140], [-120, -140], [-70, -130], [-30, -120], [0, -115], [40, -125], [90, -135], [140, -140]];
const river = makeRiver(riverPoints, 9, 0);
rivers.push(river);
// fountain water
const fountainWater = makeRiver([[-1, 0], [0, 0], [1, 0]], 1.7, 1.05);
rivers.push(fountainWater);

// ---------------------------------------------------------------- mesas (background desert)
function makeMesa(x, z, s, rot) {
  const m = new THREE.Mesh(new THREE.ConeGeometry(s * 1.2, s * 2.2, 4), mat(0xb0653a));
  m.position.set(x, 0, z);
  m.rotation.y = rot || 0;
  m.scale.z = 0.6;
  m.castShadow = true;
  scene.add(m);
}
makeMesa(-170, 170, 55, 0.6);
makeMesa(170, 170, 45, 2.1);
makeMesa(-170, -170, 50, 1.2);
makeMesa(170, -170, 40, 4.2);


// ---------------------------------------------------------------- cars
function makePath(points) {
  const segs = [];
  for (let i = 0; i < points.length; i++) {
    const a = points[i];
    const b = (i < points.length - 1) ? points[i + 1] : points[0];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 0.001;
    segs.push({ a: a, b: b, len: len, cum: 0 });
  }
  let acc = 0;
  for (const sg of segs) { sg.cum = acc; acc += sg.len; }
  const total = acc;
  function sample(u) {
    const s = u * total;
    for (let i = 0; i < segs.length; i++) {
      if (s <= segs[i].cum + segs[i].len || i === segs.length - 1) {
        const t = (s - segs[i].cum) / segs[i].len;
        return {
          x: segs[i].a[0] + (segs[i].b[0] - segs[i].a[0]) * t,
          z: segs[i].a[1] + (segs[i].b[1] - segs[i].a[1]) * t,
          ang: Math.atan2(segs[i].b[1] - segs[i].a[1], segs[i].b[0] - segs[i].a[0]),
        };
      }
    }
  }
  return { sample: sample, total: total };
}
function makeCarModel(kind, color) {
  const g = new THREE.Group();
  const bodyMat = mat(color);
  g.add(box(4.8, 1.0, 2.0, bodyMat, 0, 0.95, 0));
  g.add(box(2.4, 0.75, 1.8, mat(0x1f2a33), 0, 1.62, -0.1));
  g.add(box(2.2, 0.5, 1.7, mat(0x9fc3d8), 0, 1.62, -0.1));
  for (const sx of [-1.9, -0.9, 0.9, 1.9]) {
    for (const sz of [-0.7, 0.7]) {
      g.add(cyl(0.45, 0.4, mat(0x111318), sx, 0.45, sz, Math.PI / 2));
    }
  }
  const lampMat = new THREE.MeshBasicMaterial({ color: 0xffe9a0 });
  g.add(box(0.5, 0.2, 0.2, lampMat, 1.2, 1.0, 0.95));
  g.add(box(0.5, 0.2, 0.2, lampMat, 1.2, 1.0, -0.95));
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; } });
  return g;
}
const carDefs = [
  { type: 'sedan', color: 0xc0392b, path: [[-150, -60], [-60, -60], [-60, 160], [-150, 160]], speed: 1.0 },
  { type: 'pickup', color: 0x2e6da4, path: [[-60, -150], [60, -150], [60, 60], [-60, 60]], speed: 0.8 },
  { type: 'van', color: 0x8a6f4d, path: [[-150, -60], [-150, 160], [-60, 160], [-60, -60]], speed: 1.3 },
];
const cars = [];
for (const def of carDefs) {
  const path = makePath(def.path);
  const g = makeCarModel(def.type, def.color);
  scene.add(g);
  cars.push({ g: g, path: path, speed: path.total * def.speed });
}

// ---------------------------------------------------------------- people
function createPerson(x, z) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  const skin = mat(0xe8c9a0);
  const cloth = mat(0x3a5a8c);
  const legL = new THREE.Group(); legL.position.set(-0.2, 0, 0);
  const legR = new THREE.Group(); legR.position.set(0.2, 0, 0);
  legL.add(box(0.28, 0.55, 0.28, skin, 0, 0.275, 0));
  legR.add(box(0.28, 0.55, 0.28, skin, 0, 0.275, 0));
  const armL = new THREE.Group(); armL.position.set(-0.52, 1.0, 0);
  const armR = new THREE.Group(); armR.position.set(0.52, 1.0, 0);
  armL.add(box(0.24, 0.5, 0.2, cloth, 0, 0.25, 0));
  armR.add(box(0.24, 0.5, 0.2, cloth, 0, 0.25, 0));
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.26, 0.5, 4, 8), cloth);
  torso.position.y = 1.05;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), skin);
  head.position.set(0, 1.62, 0);
  g.add(torso, head);
  g.add(legL, legR, armL, armR);
  return { g: g, legL: legL, legR: legR, armL: armL, armR: armR, torso: torso, head: head,
           x: x, z: z, phase: Math.random() * 6, state: 'go', pos: { x: x, z: z },
           targets: [], ti: 0, speed: 1.4, sitPos: null, sitUntil: 0 };
}
const targetsPool = [[-95, -95], [-95, -45], [-45, -45], [45, 45], [95, 95], [45, -45], [-95, 45], [95, -45], [-45, 45]];
const starts = [[-95, -95], [-95, -45], [45, 45], [95, 95], [45, -45], [-45, 45], [-45, -45], [95, -45]];
const people = [];
for (const st of starts) {
  const p = createPerson(st[0], st[1]);
  p.targets = targetsPool.slice();
  people.push(p);
}
function stepPerson(p, dt, t) {
  if (p.state === 'go') {
    const target = p.targets[p.ti % p.targets.length];
    const dx = target[0] - p.pos.x, dz = target[1] - p.pos.z;
    const dist = Math.hypot(dx, dz) || 1;
    if (dist < p.speed * dt) {
      p.pos.x = target[0]; p.pos.z = target[1];
      p.ti++;
      if (p.ti % 3 === 0) {
        p.state = 'sit';
        p.sitPos = { x: 0, z: -16 };
        p.sitUntil = t + 4.5;
        p.pos.x = 0; p.pos.z = -16;
      }
    } else {
      p.pos.x += dx / dist * p.speed * dt;
      p.pos.z += dz / dist * p.speed * dt;
    }
    p.phase += dt * p.speed * 1.1;
  }
  if (p.state === 'sit' && t > p.sitUntil) p.state = 'go';
  const moving = p.state === 'go';
  const swing = moving ? Math.sin(p.phase) * 0.5 : Math.sin(t * 1.6) * 0.2;
  p.legL.rotation.x = swing;
  p.legR.rotation.x = -swing;
  p.armL.rotation.x = -swing;
  p.armR.rotation.x = swing;
  if (p.state === 'sit') {
    p.legL.rotation.x = 0.85;
    p.legR.rotation.x = -0.85;
    p.armL.rotation.x = 0.4;
    p.armR.rotation.x = -0.4;
  }
  p.torso.position.y = 1.05 + (moving ? Math.abs(Math.sin(p.phase)) * 0.04 : 0);
}

// ---------------------------------------------------------------- mood
let night = false;
const moodBtn = document.getElementById('moodBtn');
function setMood(n) {
  night = n;
  skyUniforms.uTop.value.set(n ? 0x050914 : 0x2b3a67);
  skyUniforms.uBottom.value.set(n ? 0x0d1330 : 0xff9a5c);
  hemi.intensity = n ? 0.25 : 0.75;
  sun.intensity = n ? 0 : 2.0;
  sun.visible = !n;
  stars.material.opacity = n ? 0.95 : 0;
  for (const l of lampLights) l.intensity = n ? 14 : 0;
  setWindows(n);
  moodBtn.textContent = n ? 'Day' : 'Night';
}
moodBtn.addEventListener('click', () => setMood(!night));
setMood(false);

// ---------------------------------------------------------------- clouds
const cloudMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 });
const clouds = [];
function makeCloud(x, z, s) {
  const g = new THREE.Group();
  g.position.set(x, 85 + Math.random() * 12, z);
  const mk = (r, dy) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), cloudMat); m.position.y = dy; return m; };
  g.add(mk(s, 0));
  g.add(mk(s * 0.65, s * 0.5));
  g.add(mk(s * 1.15, s * 0.6));
  g.add(mk(s * 0.4, s * 1.05));
  scene.add(g);
  clouds.push(g);
}
const cloudSpots = [[100, 120, 18], [-120, 140, 24], [60, 150, 14], [-60, 130, 20], [140, 60, 16], [-140, 40, 22]];
for (const c of cloudSpots) makeCloud(c[0], c[1], c[2]);

// ---------------------------------------------------------------- animation loop
const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.1);
  const t = clock.getElapsedTime();
  for (const c of clouds) {
    c.position.x += dt * 0.4;
    if (c.position.x > 230) c.position.x = -230;
  }
  for (const tr of pineT) {
    tr.g.rotation.x = Math.sin(t * 0.5 + tr.phase) * 0.05;
    tr.g.rotation.z = Math.sin(t * 0.4 + tr.phase * 1.7) * 0.05;
  }
  for (const c of cars) {
    const u = (t * c.speed) % 1;
    const p = c.path.sample(u);
    c.g.position.set(p.x, 0, p.z);
    c.g.rotation.y = p.ang;
  }
  for (const p of people) {
    stepPerson(p, dt, t);
    p.g.position.set(p.pos.x, 0, p.pos.z);
  }
  for (const r of rivers) r.rebuild(t);
  controls.update();
  renderer.render(scene, camera);
}
animate();

// debug handle for automated checks
window.__city = { scene: scene, camera: camera, controls: controls, cars: cars, people: people, rivers: rivers, trees: pineT };

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
