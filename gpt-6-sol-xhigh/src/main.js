import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import '@fontsource/noto-serif-sc/chinese-simplified-600.css';
import './style.css';

const canvas = document.querySelector('#world');
const scene = new THREE.Scene();
const daylight = new THREE.Color('#eee5d1');
const nightSky = new THREE.Color('#1c2b38');
scene.background = daylight.clone();
const camera = new THREE.PerspectiveCamera(38, innerWidth / innerHeight, 0.1, 120);
camera.position.set(14.5, 11.7, 17.5);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.58;
renderer.outputColorSpace = THREE.SRGBColorSpace;
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.075;
controls.target.set(0, 0.5, 0);
controls.minDistance = 5;
controls.maxDistance = 31;
controls.minPolarAngle = 0.35;
controls.maxPolarAngle = 1.46;
controls.enablePan = true;
controls.panSpeed = 0.65;
controls.update();

const M = (color, roughness = 0.85, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness, ...extra });
const mats = {
  ground: M('#829b69'), meadow: M('#8ca773'), rim: M('#c0aa81'), earth: M('#856b50'),
  earthDark: M('#604e3f'), stone: M('#d1c4aa'), stoneDark: M('#a79f88'),
  sandstone: M('#e1d0ac'), wood: M('#7f3d32'), woodDark: M('#5f302c'),
  red: M('#9f3d33'), roof: M('#693e3b', 0.68, { side: THREE.DoubleSide }),
  roofLight: M('#86504a', 0.7, { side: THREE.DoubleSide }), gold: M('#d1a25c', 0.45),
  goldPale: M('#efcd85', 0.5), porcelain: M('#efe5ca'), ink: M('#405348'),
  leaf: [M('#426d54'), M('#5b825c'), M('#75986b'), M('#8a9d62')],
  blossom: [M('#cf8790'), M('#e3a4a3'), M('#f0c4b6'), M('#f5dbca')],
  bamboo: M('#64956a'), bambooDark: M('#426d50'),
  water: M('#4c9c9f', 0.22, { metalness: 0.08, transparent: true, opacity: 0.9, side: THREE.DoubleSide }),
  waterLight: M('#8fd1c5', 0.27, { transparent: true, opacity: 0.45, side: THREE.DoubleSide }),
  lantern: M('#ffb860', 0.42, { emissive: '#ff9634', emissiveIntensity: 2.2 }),
};
const world = new THREE.Group();
scene.add(world);
const animated = { people: [], boats: [], koi: [], trees: [], leaves: [], ripples: [], clouds: [], fireflies: [], water: null };
const tableDay = new THREE.Color('#e9deca'), tableNight = new THREE.Color('#203644');
let tabletop;
const clickables = [];
const v = (x, y, z) => new THREE.Vector3(x, y, z);
const rng = (() => { let seed = 90631; return () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296); })();
const rand = (a, b) => a + (b - a) * rng();

function addMesh(parent, geometry, material, position = [0, 0, 0], shadow = true) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(...position);
  mesh.castShadow = shadow;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
function box(parent, w, h, d, material, x, y, z, shadow = true) {
  return addMesh(parent, new THREE.BoxGeometry(w, h, d), material, [x, y, z], shadow);
}
function sphere(parent, r, material, x, y, z, scale = [1, 1, 1], detail = 12) {
  const mesh = addMesh(parent, new THREE.SphereGeometry(r, detail, 8), material, [x, y, z], false);
  mesh.scale.set(...scale);
  return mesh;
}
function cyl(parent, radiusTop, radiusBottom, h, material, x, y, z, sides = 8) {
  return addMesh(parent, new THREE.CylinderGeometry(radiusTop, radiusBottom, h, sides), material, [x, y, z]);
}
function rod(parent, start, end, radius, material, sides = 7) {
  const a = Array.isArray(start) ? v(...start) : start;
  const b = Array.isArray(end) ? v(...end) : end;
  const diff = b.clone().sub(a);
  const mesh = addMesh(parent, new THREE.CylinderGeometry(radius, radius, diff.length(), sides), material, a.clone().add(b).multiplyScalar(0.5).toArray(), false);
  mesh.quaternion.setFromUnitVectors(v(0, 1, 0), diff.normalize());
  return mesh;
}
function tube(parent, points, radius, material, closed = false, segments = 60) {
  const curve = new THREE.CatmullRomCurve3(points, closed, 'centripetal');
  return addMesh(parent, new THREE.TubeGeometry(curve, segments, radius, 6, closed), material, [0, 0, 0], false);
}
function oval(parent, rx, rz, material, x, y, z, segments = 48) {
  const mesh = addMesh(parent, new THREE.CircleGeometry(1, segments), material, [x, y, z], false);
  mesh.rotation.x = -Math.PI / 2;
  mesh.scale.set(rx, rz, 1);
  return mesh;
}
function ring(parent, rx, rz, radius, material, x, y, z, segments = 48) {
  const pts = [];
  for (let i = 0; i <= segments; i++) {
    const a = i / segments * Math.PI * 2;
    pts.push(v(x + Math.cos(a) * rx, y, z + Math.sin(a) * rz));
  }
  return tube(parent, pts, radius, material, false, segments * 2);
}

// A hand-cut island, complete with layers of exposed earth and a carved sandstone edge.
function island() {
  const n = 72;
  const edge = [];
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2;
    const wobble = 1 + 0.022 * Math.sin(a * 7 + 0.7) + 0.016 * Math.cos(a * 11);
    edge.push([Math.cos(a) * 8.55 * wobble, Math.sin(a) * 5.9 * wobble]);
  }
  const pos = [], normals = [], colors = [];
  const top = new THREE.Color('#8ba572');
  const sideTop = new THREE.Color('#92775a');
  const sideBottom = new THREE.Color('#63513f');
  const push = (p, color) => { pos.push(...p); colors.push(color.r, color.g, color.b); };
  for (let i = 0; i < n; i++) {
    const a = edge[i], b = edge[(i + 1) % n];
    push([0, -0.035, 0], top); push([a[0], -0.035, a[1]], top); push([b[0], -0.035, b[1]], top);
    const a1 = [a[0], -0.10, a[1]], b1 = [b[0], -0.10, b[1]];
    const a2 = [a[0] * 0.94, -0.87, a[1] * 0.94], b2 = [b[0] * 0.94, -0.87, b[1] * 0.94];
    push(a1, sideTop); push(a2, sideBottom); push(b1, sideTop);
    push(b1, sideTop); push(a2, sideBottom); push(b2, sideBottom);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  const mesh = addMesh(world, geometry, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.96, side: THREE.DoubleSide }), [0, 0, 0]);
  mesh.castShadow = true;
  ring(world, 8.46, 5.80, 0.07, mats.rim, 0, -0.09, 0, 100);
  for (let i = 0; i < 3; i++) ring(world, 8.2 - i * 0.1, 5.62 - i * 0.1, 0.012, mats.earthDark, 0, -0.40 - i * 0.15, 0, 100);
  oval(world, 8.25, 5.58, mats.earthDark, 0, -0.9, 0);
  // The little world rests on a crafted plinth with a quiet contact shadow.
  box(world, 17.35, 0.2, 12.0, mats.earthDark, 0, -1.03, 0);
  box(world, 17.75, 0.14, 12.4, mats.rim, 0, -1.17, 0);
  box(world, 18.05, 0.16, 12.7, mats.earthDark, 0, -1.32, 0);
  box(world, 18.45, 0.13, 13.1, mats.rim, 0, -1.47, 0);
  tabletop = addMesh(scene, new THREE.PlaneGeometry(200, 200), M('#e9deca'), [0, -1.56, 0], false);
  tabletop.rotation.x = -Math.PI / 2;
  tabletop.receiveShadow = true;
}
island();

const river = new THREE.CatmullRomCurve3([
  v(-8.4, 0, 1.85), v(-6.0, 0, 1.5), v(-3.75, 0, 0.95), v(-1.8, 0, 0.72),
  v(0.25, 0, 0.28), v(2.45, 0, -0.42), v(5.0, 0, -1.20), v(8.45, 0, -1.82)
], false, 'centripetal');
function riverFrame(t) {
  const p = river.getPoint(t), dir = river.getTangent(t).normalize();
  const normal = v(-dir.z, 0, dir.x);
  return { p, dir, normal, width: 0.73 + 0.12 * Math.sin(t * 13) + 0.08 * Math.sin(t * 29 + 1) };
}
function createRiver() {
  const samples = 150, rows = 8;
  const verts = [], uvs = [], indices = [];
  const banks = [[], []], glints = [];
  for (let i = 0; i <= samples; i++) {
    const t = i / samples, f = riverFrame(t);
    for (let j = 0; j <= rows; j++) {
      const across = j / rows * 2 - 1;
      const point = f.p.clone().addScaledVector(f.normal, across * f.width);
      verts.push(point.x, 0.055, point.z);
      uvs.push(t * 6, j / rows);
      if (i < samples && j < rows) {
        const a = i * (rows + 1) + j, b = a + rows + 1;
        indices.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
    for (let s = 0; s < 2; s++) banks[s].push(f.p.clone().addScaledVector(f.normal, (s ? 1 : -1) * (f.width + 0.065)).setY(0.075));
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  animated.water = addMesh(world, geo, mats.water, [0, 0, 0], false);
  animated.water.userData.base = new Float32Array(verts);
  banks.forEach(path => tube(world, path, 0.07, mats.stoneDark, false, 180));
  banks.forEach(path => tube(world, path.map(p => p.clone().add(v(0, 0.02, 0))), 0.024, mats.sandstone, false, 180));
  // Uneven carved stones break up the edges of the stream.
  for (let i = 7; i < 145; i += 4) {
    const t = i / 150, f = riverFrame(t), sign = (i % 3) ? 1 : -1;
    const p = f.p.clone().addScaledVector(f.normal, sign * (f.width + rand(0.13, 0.29)));
    const s = rand(0.12, 0.3);
    const stone = sphere(world, 1, i % 2 ? mats.stone : mats.stoneDark, p.x, 0.025, p.z, [s, s * 0.27, s * rand(0.65, 1.05)], 8);
    stone.rotation.y = rand(0, Math.PI);
  }
  for (let i = 0; i < 22; i++) {
    const t = rand(0.04, 0.96), f = riverFrame(t);
    const p = f.p.clone().addScaledVector(f.normal, rand(-0.43, 0.43));
    const line = tube(world, [v(p.x - 0.13, 0.083, p.z), v(p.x, 0.085, p.z + 0.025), v(p.x + 0.14, 0.083, p.z)], 0.009, mats.waterLight, false, 8);
    glints.push(line);
  }
}
createRiver();

function createPond() {
  const center = v(3.15, 0, -3.64);
  oval(world, 1.87, 1.16, mats.stoneDark, center.x, 0.025, center.z);
  oval(world, 1.72, 1.03, mats.water, center.x, 0.07, center.z);
  ring(world, 1.82, 1.1, 0.095, mats.sandstone, center.x, 0.09, center.z);
  ring(world, 1.57, 0.92, 0.012, mats.waterLight, center.x, 0.085, center.z);
  for (let i = 0; i < 20; i++) {
    const a = i / 20 * Math.PI * 2, x = center.x + Math.cos(a) * rand(1.8, 2.0), z = center.z + Math.sin(a) * rand(1.07, 1.25);
    const s = rand(0.13, 0.31);
    sphere(world, 1, i % 3 ? mats.stone : mats.stoneDark, x, 0.05, z, [s, s * 0.3, s * 0.8], 8).rotation.y = a;
  }
  // Lily pads with hand-cut notches, stems and tiny lotus blossoms.
  for (let i = 0; i < 13; i++) {
    const a = rand(0, Math.PI * 2), r = Math.sqrt(rng()) * 0.88;
    const x = center.x + Math.cos(a) * 1.55 * r, z = center.z + Math.sin(a) * 0.83 * r;
    const size = rand(0.12, 0.24);
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    for (let j = 0; j <= 24; j++) {
      const ang = 0.24 + j / 24 * (Math.PI * 2 - 0.48);
      shape.lineTo(Math.cos(ang) * size, Math.sin(ang) * size);
    }
    shape.closePath();
    const pad = addMesh(world, new THREE.ShapeGeometry(shape), mats.leaf[i % 3], [x, 0.102, z], false);
    pad.rotation.x = -Math.PI / 2;
    pad.rotation.z = a;
    if (i % 4 === 0) {
      const blossom = new THREE.Group(); blossom.position.set(x + 0.06, 0.16, z + 0.02); world.add(blossom);
      for (let k = 0; k < 7; k++) {
        const q = k / 7 * Math.PI * 2;
        const petal = sphere(blossom, 0.08, mats.blossom[2 + (k % 2)], Math.cos(q) * 0.055, 0.015, Math.sin(q) * 0.055, [0.7, 1.1, 0.55], 8);
        petal.rotation.z = -Math.cos(q) * 0.35;
      }
      sphere(blossom, 0.04, mats.gold, 0, 0.055, 0, [1, 0.6, 1], 8);
    }
  }
  for (let i = 0; i < 5; i++) {
    const koi = new THREE.Group();
    const bodyMat = i % 2 ? mats.porcelain : M('#d57849');
    sphere(koi, 0.13, bodyMat, 0, 0, 0, [1.9, 0.38, 0.68], 10);
    sphere(koi, 0.055, i % 2 ? M('#b84e3b') : mats.porcelain, -0.08, 0.03, 0, [1, 0.25, 1.4], 8);
    const tail = new THREE.Group(); tail.position.x = -0.25; koi.add(tail);
    const finShape = new THREE.Shape(); finShape.moveTo(0, 0); finShape.lineTo(-0.15, -0.11); finShape.lineTo(-0.08, 0); finShape.lineTo(-0.15, 0.11); finShape.closePath();
    const fin = addMesh(tail, new THREE.ShapeGeometry(finShape), bodyMat, [0, 0, 0], false); fin.rotation.x = -Math.PI / 2;
    sphere(koi, 0.013, mats.ink, 0.21, 0.015, 0.052, [1, 1, 1], 6);
    sphere(koi, 0.013, mats.ink, 0.21, 0.015, -0.052, [1, 1, 1], 6);
    world.add(koi);
    animated.koi.push({ group: koi, tail, phase: i * 1.37, radius: 0.36 + i * 0.13, speed: 0.27 + i * 0.035, center });
  }
  // A seated fisherman waits beside the water.
  const stool = box(world, 0.37, 0.1, 0.19, mats.wood, 4.87, 0.23, -4.02);
  box(world, 0.035, 0.3, 0.035, mats.woodDark, 4.73, 0.09, -4.02);
  box(world, 0.035, 0.3, 0.035, mats.woodDark, 5.0, 0.09, -4.02);
  const fisher = makePerson(4.85, -4.02, '#637d65', false, true); fisher.rotation.y = -0.6;
  rod(world, [4.76, 0.55, -3.95], [3.95, 0.27, -3.86], 0.012, mats.woodDark);
}
createPond();

function roof(parent, radius, eaveY, centerY, material, ribs = 8) {
  const points = [], idx = [];
  for (let i = 0; i <= ribs; i++) {
    const a = i / ribs * Math.PI * 2 + Math.PI / ribs;
    for (let j = 0; j < 4; j++) {
      const k = j / 3;
      const rr = radius * k * (j === 3 ? 1.09 : 1);
      const yy = centerY * (1 - k) + eaveY * k + (j === 3 ? 0.19 : j === 2 ? -0.12 : 0);
      points.push(Math.cos(a) * rr, yy, Math.sin(a) * rr);
    }
  }
  for (let i = 0; i < ribs; i++) for (let j = 0; j < 3; j++) {
    const a = i * 4 + j, b = a + 4;
    idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(points, 3)); geo.setIndex(idx); geo.computeVertexNormals();
  addMesh(parent, geo, material);
  for (let i = 0; i < ribs; i++) {
    const a = i / ribs * Math.PI * 2 + Math.PI / ribs;
    const line = [];
    for (let j = 0; j <= 8; j++) {
      const k = j / 8, rr = radius * k * (j === 8 ? 1.09 : 1);
      const y = centerY * (1 - k) + eaveY * k + (j === 8 ? 0.19 : k > 0.56 ? -0.10 : 0) + 0.022;
      line.push(v(Math.cos(a) * rr, y, Math.sin(a) * rr));
    }
    tube(parent, line, 0.026, mats.gold, false, 14);
    sphere(parent, 0.057, mats.goldPale, Math.cos(a) * radius * 1.09, eaveY + 0.19, Math.sin(a) * radius * 1.09, [1, 1, 1], 8);
  }
  for (let i = 0; i < ribs; i++) {
    const a = i / ribs * Math.PI * 2 + Math.PI / ribs;
    const b = (i + 1) / ribs * Math.PI * 2 + Math.PI / ribs;
    tube(parent, [v(Math.cos(a) * radius * 1.09, eaveY + 0.18, Math.sin(a) * radius * 1.09), v(Math.cos((a+b)/2) * radius, eaveY + 0.015, Math.sin((a+b)/2) * radius), v(Math.cos(b) * radius * 1.09, eaveY + 0.18, Math.sin(b) * radius * 1.09)], 0.035, mats.woodDark, false, 12);
    for (let k = 1; k < 5; k++) {
      const frac = k / 5, ang = a + (b - a) * frac;
      rod(parent, [Math.cos(ang) * radius * 0.92, eaveY + 0.12, Math.sin(ang) * radius * 0.92], [Math.cos(ang) * radius * 0.97, eaveY + 0.02, Math.sin(ang) * radius * 0.97], 0.01, mats.roofLight);
    }
  }
}
function pavilion(x, z, scale = 1, rotation = 0, name = 'South pavilion') {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(scale); g.rotation.y = rotation; world.add(g);
  const n = 8;
  cyl(g, 1.5, 1.57, 0.18, mats.stoneDark, 0, 0.09, 0, 8);
  cyl(g, 1.43, 1.49, 0.14, mats.sandstone, 0, 0.21, 0, 8);
  cyl(g, 1.32, 1.36, 0.1, mats.woodDark, 0, 0.33, 0, 8);
  cyl(g, 1.25, 1.25, 0.045, mats.wood, 0, 0.395, 0, 8);
  const r = 1.13;
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
    const p = [Math.cos(a) * r, Math.sin(a) * r], q = [Math.cos(b) * r, Math.sin(b) * r];
    cyl(g, 0.075, 0.088, 1.66, mats.red, p[0], 1.25, p[1], 10);
    cyl(g, 0.10, 0.10, 0.085, mats.gold, p[0], 0.46, p[1], 8);
    cyl(g, 0.094, 0.094, 0.09, mats.gold, p[0], 2.05, p[1], 8);
    rod(g, [p[0], 1.90, p[1]], [q[0], 1.90, q[1]], 0.045, mats.woodDark);
    if (i !== 1 && i !== 5) {
      rod(g, [p[0], 0.83, p[1]], [q[0], 0.83, q[1]], 0.037, mats.woodDark);
      rod(g, [p[0], 0.56, p[1]], [q[0], 0.56, q[1]], 0.026, mats.woodDark);
      for (let j = 1; j < 4; j++) {
        const t = j / 4;
        rod(g, [p[0] * (1-t) + q[0] * t, 0.56, p[1] * (1-t) + q[1] * t], [p[0] * (1-t) + q[0] * t, 0.83, p[1] * (1-t) + q[1] * t], 0.018, mats.gold);
      }
    }
    // Hanging lattice ornaments and a softly lit tassel.
    if (i % 2 === 0) {
      const mx = (p[0] + q[0]) / 2, mz = (p[1] + q[1]) / 2;
      rod(g, [mx, 1.89, mz], [mx, 1.60, mz], 0.011, mats.gold);
      sphere(g, 0.057, mats.lantern, mx, 1.57, mz, [0.8, 1.35, 0.8], 8);
      rod(g, [mx, 1.5, mz], [mx, 1.42, mz], 0.009, mats.red);
    }
  }
  // Decorative brackets sit beneath the overhanging two-tier tiled roof.
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2;
    const x = Math.cos(a) * 1.15, z = Math.sin(a) * 1.15;
    rod(g, [x, 1.98, z], [x * 1.22, 2.15, z * 1.22], 0.055, mats.woodDark);
  }
  roof(g, 1.74, 2.19, 2.94, mats.roof);
  cyl(g, 0.61, 0.68, 0.63, mats.red, 0, 3.12, 0, 8);
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2;
    rod(g, [Math.cos(a) * 0.55, 2.86, Math.sin(a) * 0.55], [Math.cos(a) * 0.55, 3.40, Math.sin(a) * 0.55], 0.032, mats.gold);
  }
  roof(g, 1.02, 3.5, 3.99, mats.roofLight);
  cyl(g, 0.055, 0.07, 0.32, mats.gold, 0, 4.15, 0, 10);
  sphere(g, 0.12, mats.goldPale, 0, 4.36, 0, [1, 1.25, 1], 10);
  sphere(g, 0.045, mats.gold, 0, 4.53, 0, [1, 1, 1], 8);
  // A low table, teapot and cups make the pavilion feel occupied.
  cyl(g, 0.35, 0.37, 0.06, mats.woodDark, 0, 0.71, 0, 12);
  cyl(g, 0.07, 0.07, 0.30, mats.woodDark, 0, 0.54, 0, 8);
  sphere(g, 0.095, mats.porcelain, 0, 0.79, 0, [1, 0.7, 1], 10);
  sphere(g, 0.025, mats.gold, 0, 0.87, 0, [1, 1, 1], 8);
  for (let i = 0; i < 3; i++) cyl(g, 0.025, 0.03, 0.04, mats.porcelain, Math.cos(i * 2.1) * 0.21, 0.765, Math.sin(i * 2.1) * 0.21, 8);
  for (let i = 0; i < 2; i++) {
    const person = makePerson(x + Math.cos(i * Math.PI) * 0.7 * scale, z + Math.sin(i * Math.PI + 0.6) * 0.52 * scale, i ? '#d8aa6a' : '#7a9e87', false, true, scale * 0.8);
    person.rotation.y = i * Math.PI;
  }
  g.traverse(o => { if (o.isMesh) { o.userData.place = name === 'South pavilion' ? 'pavilion' : 'north'; clickables.push(o); } });
  return g;
}
pavilion(-3.25, -2.25, 1.0, 0.18);
pavilion(3.52, 2.30, 0.78, -0.42, 'North pavilion');

function bridge() {
  const g = new THREE.Group(); g.position.set(0.28, 0, 0.18); g.rotation.y = -0.23; world.add(g);
  const n = 17, span = 1.45;
  function height(z) { return 0.21 + 0.39 * (1 - Math.pow(z / span, 2)); }
  for (let i = 0; i < n; i++) {
    const z = -span + (i + 0.5) * 2 * span / n, y = height(z);
    const plank = box(g, 1.12, 0.065, 2 * span / n + 0.012, i % 2 ? mats.sandstone : mats.stone, 0, y, z);
    plank.rotation.x = -(height(z + 0.06) - height(z - 0.06)) / 0.12;
    if (i % 2 === 0) box(g, 1.16, 0.02, 0.019, mats.stoneDark, 0, y + 0.042, z);
  }
  for (const side of [-1, 1]) {
    const base = [], top = [];
    for (let i = 0; i <= 32; i++) {
      const z = -span + i * 2 * span / 32;
      base.push(v(side * 0.61, height(z) + 0.02, z));
      top.push(v(side * 0.66, height(z) + 0.58, z));
    }
    tube(g, base, 0.07, mats.stoneDark, false, 40);
    tube(g, top, 0.048, mats.sandstone, false, 40);
    for (let i = 0; i <= 8; i++) {
      const z = -span + i * 2 * span / 8, h = height(z);
      cyl(g, 0.055, 0.075, 0.59, mats.stone, side * 0.64, h + 0.28, z, 7);
      sphere(g, 0.083, mats.sandstone, side * 0.64, h + 0.65, z, [1, 1.15, 1], 8);
    }
  }
  for (const z of [-span, span]) {
    box(g, 1.28, 0.09, 0.34, mats.stoneDark, 0, 0.14, z);
    box(g, 1.2, 0.045, 0.28, mats.sandstone, 0, 0.21, z);
  }
  g.traverse(o => { if (o.isMesh) { o.userData.place = 'bridge'; clickables.push(o); } });
}
bridge();

function stonePath(points, count, size = 0.17) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => v(p[0], 0, p[1])));
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count, p = curve.getPoint(t);
    const s = size * rand(0.7, 1.25), stone = sphere(world, 1, i % 3 ? mats.stone : mats.sandstone, p.x + rand(-0.06, 0.06), 0.038, p.z + rand(-0.06, 0.06), [s * 1.2, 0.04, s * 0.87], 9);
    stone.rotation.y = rand(-0.4, 0.4);
  }
}
stonePath([[-3.1,-0.86],[-2.1,-0.75],[-0.7,-1.05],[0.18,-1.25]], 28, 0.15);
stonePath([[0.55,1.5],[1.7,1.6],[2.5,1.82],[3.2,1.4]], 22, 0.15);
stonePath([[4.2,1.5],[5.4,0.65],[5.7,-1.2],[4.7,-2.7]], 26, 0.16);
stonePath([[-6.4,-3.85],[-5.65,-3.1],[-4.6,-2.7]], 14, 0.13);

function tree(x, z, style = 'green', size = 1) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(size); world.add(g);
  const trunk = style === 'blossom' ? mats.woodDark : mats.earthDark;
  const sway = new THREE.Group(); g.add(sway);
  rod(sway, [0,0,0], [0.08,1.05,0], 0.105, trunk);
  rod(sway, [0.08,1.05,0], [0.22,1.83,0.03], 0.075, trunk);
  const clusters = style === 'blossom' ? mats.blossom : mats.leaf;
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * Math.PI * 2 + 0.25, spread = i % 2 ? 0.95 : 0.72;
    const x1 = Math.cos(a) * spread, z1 = Math.sin(a) * spread;
    rod(sway, [0.08, 1.02 + i * 0.11, 0], [x1, 1.60 + (i % 3) * 0.17, z1], 0.042, trunk);
    sphere(sway, 0.65, clusters[i % clusters.length], x1, 1.73 + (i % 3) * 0.17, z1, [1.0, 0.48, 0.8], 9);
    sphere(sway, 0.48, clusters[(i + 2) % clusters.length], x1 + 0.15, 1.98 + (i % 3) * 0.14, z1 - 0.05, [0.95, 0.44, 0.75], 9);
  }
  sphere(sway, 0.71, clusters[style === 'blossom' ? 2 : 1], 0.13, 2.18, 0.04, [1.25, 0.52, 1], 10);
  if (style === 'blossom') {
    for (let i = 0; i < 23; i++) {
      const a = rand(0, Math.PI * 2), r = rand(0, 1.3);
      const petal = sphere(world, rand(0.022,0.045), mats.blossom[i % 4], x + Math.cos(a) * r, rand(0.04,0.13), z + Math.sin(a) * r, [1, 0.25, 0.7], 6);
      petal.rotation.y = a;
    }
    for (let i = 0; i < 11; i++) {
      const p = sphere(world, rand(0.025, 0.04), mats.blossom[i % 4], x + rand(-1.2, 1.2), rand(0.6, 2.2), z + rand(-1.2, 1.2), [1, 0.4, 0.7], 6);
      animated.leaves.push({ mesh:p, base:p.position.clone(), phase:rand(0,6.28), speed:rand(0.5,1.1) });
    }
  }
  animated.trees.push({ g:sway, phase:rand(0,6.28), strength:rand(0.005,0.016) });
}
tree(-5.78,-3.30,'blossom',0.96);
tree(5.85,3.35,'green',1.08);
tree(-6.25,3.73,'green',0.78);
tree(6.85,-3.46,'green',0.75);
tree(-1.65,3.75,'blossom',0.67);
tree(1.63,-4.58,'green',0.61);
tree(-7.1,-0.14,'green',0.58);

function bambooCluster(x, z, scale = 1) {
  const group = new THREE.Group(); group.position.set(x,0,z); group.scale.setScalar(scale); world.add(group);
  for (let i = 0; i < 7; i++) {
    const bx = rand(-0.28,0.28), bz = rand(-0.24,0.24), h = rand(1.1,1.85);
    for (let j = 0; j < 5; j++) {
      const y0 = j/5*h, y1=(j+1)/5*h;
      rod(group,[bx+Math.sin(y0*2+i)*0.03,y0,bz],[bx+Math.sin(y1*2+i)*0.03,y1,bz],0.022,mats.bamboo);
      cyl(group,0.035,0.035,0.012,mats.bambooDark,bx+Math.sin(y1*2+i)*0.03,y1,bz,8);
    }
    for (let j = 1; j < 5; j++) {
      const y = h * (0.38 + j * 0.12), a = rand(0,6.28);
      rod(group,[bx,y,bz],[bx+Math.cos(a)*0.31,y+0.18,bz+Math.sin(a)*0.31],0.01,mats.bambooDark);
      const leaf = sphere(group,0.17,mats.leaf[(i+j)%4],bx+Math.cos(a)*0.35,y+0.20,bz+Math.sin(a)*0.35,[1.6,0.13,0.38],8);
      leaf.rotation.y = -a;
      leaf.rotation.z = 0.3;
    }
  }
  animated.trees.push({g:group,phase:rand(0,6.28),strength:0.01});
}
bambooCluster(-7.32,2.0,0.8);
bambooCluster(-0.9,4.58,0.72);
bambooCluster(6.8,1.38,0.81);
bambooCluster(5.55,-4.22,0.65);
bambooCluster(-5.7,0.23,0.69);

function rocksAndGarden() {
  // A contemplative rock garden with raked rings and upright scholars' stones.
  oval(world,1.48,0.78,M('#b8aa8e'),-5.55,0.015,4.12);
  for(let i=0;i<4;i++) ring(world,1.41-i*0.17,0.72-i*0.09,0.012,mats.sandstone,-5.55,0.027,4.12);
  for(let i=0;i<5;i++) {
    const x=-6.2+i*0.32,z=4.05+Math.sin(i*2)*0.18;
    const stone=sphere(world,1,i%2?mats.stoneDark:mats.ink,x,0.26,z,[0.19+rand(0,0.1),0.32+rand(0,0.2),0.16],7);
    stone.rotation.z=rand(-0.25,0.25);
  }
  // Low shrubs, grasses and tiny wildflowers are placed around the garden's outer edges.
  for(let i=0;i<170;i++) {
    const a=rand(0,Math.PI*2), r=Math.sqrt(rng());
    const x=Math.cos(a)*7.55*r,z=Math.sin(a)*5.15*r;
    const nearRiver = Math.abs(z-(0.26-0.21*x))<1.05;
    const nearPond = ((x-3.15)/2.2)**2+((z+3.64)/1.5)**2<1;
    const nearPavilions = (x+3.25)**2+(z+2.25)**2<4 || (x-3.52)**2+(z-2.3)**2<3;
    const nearGarden=(x+5.55)**2+(z-4.12)**2<2.5;
    if(nearRiver||nearPond||nearPavilions||nearGarden) continue;
    if(i%5===0) {
      const s=rand(0.13,0.27);
      sphere(world,1,mats.leaf[i%4],x,0.1,z,[s,0.13,s*0.8],8);
    } else {
      const h=rand(0.09,0.25);
      for(let k=0;k<3;k++) rod(world,[x,0.02,z],[x+Math.cos(k*2.1+i)*0.07,h,z+Math.sin(k*2.1+i)*0.07],0.008,mats.leaf[(i+k)%4],4);
      if(i%13===0) sphere(world,0.035,i%2?mats.blossom[2]:mats.goldPale,x,h+0.025,z,[1,0.65,1],6);
    }
  }
  // Short reed beds soften the stream.
  for(let i=0;i<38;i++) {
    const t=rand(0.03,0.97), f=riverFrame(t), sign=i%2?1:-1;
    const p=f.p.clone().addScaledVector(f.normal,sign*(f.width+rand(0.17,0.44)));
    if(Math.abs(p.x)<0.85)continue;
    rod(world,[p.x,0,p.z],[p.x+rand(-0.05,0.05),rand(0.27,0.53),p.z+rand(-0.05,0.05)],0.009,mats.bambooDark,5);
    if(i%4===0)cyl(world,0.028,0.028,0.13,mats.earthDark,p.x,0.42,p.z,6);
  }
}
rocksAndGarden();

function lantern(x,z,height=1.25,scale=1) {
  const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(scale);world.add(g);
  cyl(g,0.055,0.075,height,mats.woodDark,0,height/2,0,8);
  cyl(g,0.17,0.17,0.045,mats.woodDark,0,height,0,8);
  const chamber=new THREE.Group();chamber.position.y=height+0.29;g.add(chamber);
  cyl(chamber,0.14,0.14,0.42,mats.lantern,0,0,0,6);
  for(let i=0;i<6;i++) {
    const a=i/6*Math.PI*2;
    rod(chamber,[Math.cos(a)*0.145,-0.23,Math.sin(a)*0.145],[Math.cos(a)*0.145,0.23,Math.sin(a)*0.145],0.021,mats.woodDark);
  }
  cyl(chamber,0.23,0.24,0.07,mats.roof,0,0.25,0,6);
  cyl(chamber,0.19,0.20,0.05,mats.woodDark,0,-0.25,0,6);
  sphere(chamber,0.05,mats.gold,0,0.33,0,[1,1,1],8);
  rod(chamber,[0,-0.28,0],[0,-0.44,0],0.009,mats.red);
  return g;
}
[[-4.75,-0.94],[-1.45,-1.20],[1.46,1.46],[4.85,1.54],[4.72,-2.7],[-6.7,-2.9]].forEach((p,i)=>lantern(p[0],p[1],i%2?1.15:1.38,i%3===0?0.85:1));

function makePerson(x,z,robe='#9c6d58',walking=false,seated=false,scale=1) {
  const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(scale);world.add(g);
  const body=new THREE.Group();body.position.y=seated?0.34:0.31;g.add(body);
  const cloth=M(robe);
  const robeMesh=addMesh(body,new THREE.ConeGeometry(0.115,0.31,8),cloth,[0,0,0]);robeMesh.rotation.z=Math.PI;
  sphere(body,0.093,M('#e7ba8b'),0,0.24,0,[1,1.07,1],10);
  sphere(body,0.1,mats.earthDark,0,0.315,0,[1,0.38,1],8);
  rod(body,[-0.085,0.09,0],[0,0.03,0.12],0.025,cloth);
  rod(body,[0.085,0.09,0],[0.14,-0.04,0.06],0.025,cloth);
  const legs=[];
  for(const side of [-1,1]) {
    const leg=new THREE.Group();leg.position.set(side*0.045,-0.14,0);body.add(leg);
    rod(leg,[0,0,0],[0,-0.16,0.015],0.025,mats.woodDark);
    legs.push(leg);
  }
  if(seated) { body.rotation.x=-0.13; legs.forEach((leg,i)=>{leg.rotation.x=-1.25;leg.position.y=-0.12;}); }
  if(walking) animated.people.push({g,body,legs,phase:rand(0,6.28),speed:rand(0.36,0.53)});
  return g;
}
function walkingPerson(path,robe,phase=0) {
  const curve=new THREE.CatmullRomCurve3(path.map(p=>v(p[0],0,p[1])),true,'centripetal');
  const g=makePerson(0,0,robe,true,false,1);
  const data=animated.people.at(-1);data.curve=curve;data.offset=phase;
  return g;
}
walkingPerson([[-5.3,-1.0],[-4.15,-0.74],[-2.5,-0.72],[-1.8,-1.22],[-3.7,-1.45]],'#c56e5e',0.12);
walkingPerson([[-2.8,1.8],[-1.42,1.52],[-0.76,2.03],[-1.38,3.36],[-3.06,3.2]],'#d2a85e',0.66);
walkingPerson([[1.42,1.75],[2.43,1.49],[4.72,1.08],[5.41,0.3],[4.21,0.74]],'#729b8a',0.38);
walkingPerson([[5.16,-2.64],[5.67,-3.65],[6.5,-3.1],[5.86,-2.25]],'#b85e4e',0.7);
walkingPerson([[-6.41,-3.3],[-5.26,-2.17],[-4.5,-2.79],[-5.38,-4.1]],'#8f8176',0.3);
// A pair carrying a conversation along the garden path.
walkingPerson([[1.12,3.36],[1.78,2.8],[2.11,3.85],[1.28,4.28]],'#b4849b',0.13);
walkingPerson([[1.36,3.45],[2.02,2.9],[2.35,3.9],[1.52,4.33]],'#c9a96f',0.16);

function boat(start, speed, size=1) {
  const g=new THREE.Group();g.scale.setScalar(size);world.add(g);
  const hull=new THREE.Group();g.add(hull);
  const shape=new THREE.Shape();
  shape.moveTo(-0.72,0);shape.quadraticCurveTo(-0.52,-0.21,0,-0.19);shape.quadraticCurveTo(0.52,-0.21,0.72,0);shape.quadraticCurveTo(0.52,0.21,0,0.19);shape.quadraticCurveTo(-0.52,0.21,-0.72,0);
  const geo=new THREE.ExtrudeGeometry(shape,{depth:0.16,bevelEnabled:true,bevelSize:0.035,bevelThickness:0.035,bevelSegments:2,steps:1,curveSegments:10});
  const boatMesh=addMesh(hull,geo,mats.woodDark,[0,0.08,0]);boatMesh.rotation.x=Math.PI/2;
  box(hull,0.75,0.035,0.3,mats.wood,0,0.16,0);
  for(const x of [-0.39,0.35])box(hull,0.07,0.15,0.35,mats.woodDark,x,0.22,0);
  // Curved bamboo canopy, tassel, and a tiny passenger.
  for(const x of [-0.18,0.19]){
    rod(hull,[x,0.18,-0.19],[x,0.52,-0.19],0.017,mats.woodDark);
    rod(hull,[x,0.18,0.19],[x,0.52,0.19],0.017,mats.woodDark);
  }
  const canopy=addMesh(hull,new THREE.CylinderGeometry(0.30,0.29,0.48,7,1,false,0,Math.PI),M('#dbc69b',0.88),[0,0.50,0]);
  canopy.rotation.z=Math.PI/2;
  sphere(hull,0.07,M('#d4a67d'),0.06,0.30,0,[1,1,1],8);
  sphere(hull,0.08,mats.earthDark,0.06,0.36,0,[1,0.35,1],8);
  rod(hull,[0.42,0.27,0.03],[0.75,0.02,0.38],0.018,mats.woodDark);
  animated.boats.push({g,hull,start,speed,size});
}
boat(0.1,0.021,0.82);
boat(0.6,0.016,0.72);
boat(0.84,0.018,0.57);

function cloudsAndParticles() {
  for(let i=0;i<4;i++) {
    const g=new THREE.Group();g.position.set(-6+i*3.9,5.6+i*0.36,-4.5+i*1.2);world.add(g);
    const cloudMat=M('#fff4dc',1,{transparent:true,opacity:0.42,depthWrite:false});
    sphere(g,0.63,cloudMat,0,0,0,[1.7,0.35,0.65],12);
    sphere(g,0.55,cloudMat,-0.46,0.14,0,[1.1,0.5,0.72],12);
    sphere(g,0.48,cloudMat,0.53,0.07,0.04,[1.2,0.43,0.72],12);
    animated.clouds.push({g,origin:g.position.x,phase:i*1.8});
  }
  const dotMat=M('#ffe9a8',0.4,{emissive:'#ffc767',emissiveIntensity:2,transparent:true,opacity:0.8});
  for(let i=0;i<35;i++) {
    const x=rand(-7.2,7.2),z=rand(-4.8,4.8), y=rand(0.3,2.1);
    const dot=sphere(world,rand(0.018,0.04),dotMat,x,y,z,[1,1,1],6);
    dot.visible=false;
    animated.fireflies.push({mesh:dot,base:v(x,y,z),phase:rand(0,6.28),speed:rand(0.4,1)});
  }
}
cloudsAndParticles();

const hemi=new THREE.HemisphereLight('#fff6db','#677965',2.25);scene.add(hemi);
const sun=new THREE.DirectionalLight('#ffe5b2',3.0);sun.position.set(-7,12,7);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-16;sun.shadow.camera.right=16;sun.shadow.camera.top=16;sun.shadow.camera.bottom=-16;sun.shadow.camera.near=1;sun.shadow.camera.far=40;sun.shadow.bias=-0.00035;sun.shadow.normalBias=0.024;scene.add(sun);
const fill=new THREE.DirectionalLight('#d1efef',0.65);fill.position.set(7,6,-8);scene.add(fill);
const lampLights=[];
for(const [x,y,z] of [[-4.75,1.8,-0.94],[1.46,1.7,1.46],[4.72,1.7,-2.7]]) {
  const l=new THREE.PointLight('#ffae56',0,4.5,2);l.position.set(x,y,z);scene.add(l);lampLights.push(l);
}

let isNight=false, nightMix=0, targetNight=0;
const moodButton=document.querySelector('#mood-toggle');
moodButton.addEventListener('click',()=>{
  isNight=!isNight;targetNight=isNight?1:0;nightMix=targetNight;
  document.body.classList.toggle('night',isNight);
  moodButton.querySelector('.mood-icon').textContent=isNight?'☀':'☾';
  moodButton.querySelector('.mood-label').textContent=isNight?'Golden hour':'Lantern night';
  moodButton.setAttribute('aria-label',isNight?'Switch to golden hour':'Switch to lantern night');
  showToast(isNight?'The lanterns have woken up':'Sunlight returns to the garden');
});
const views={
  overview:{target:v(0,0.5,0),position:v(14.5,11.7,17.5),label:'The entire little world'},
  pavilion:{target:v(-3.2,1.5,-2.25),position:v(1.7,5.6,5.3),label:'The South Pavilion · 南阁'},
  bridge:{target:v(0.25,0.35,0.2),position:v(5.25,4.15,4.5),label:'The moon bridge'},
  pond:{target:v(3.15,0.25,-3.64),position:v(7.75,4.1,0.4),label:'The koi garden'},
  north:{target:v(3.52,1.2,2.3),position:v(7.8,5.1,7.5),label:'The North Pavilion · 北阁'}
};
let cameraFlight=null;
function focusPlace(key) {
  const view=views[key]||views.overview;
  cameraFlight={fromPos:camera.position.clone(),fromTarget:controls.target.clone(),toPos:view.position.clone(),toTarget:view.target.clone(),start:performance.now(),duration:1050};
  document.querySelectorAll('.place').forEach(b=>b.classList.toggle('active',b.dataset.place===key));
  document.querySelector('.intro-card').classList.add('hidden');
  showToast(view.label);
}
document.querySelectorAll('.place').forEach(button=>button.addEventListener('click',()=>focusPlace(button.dataset.place)));
document.querySelector('#explore-button').addEventListener('click',()=>focusPlace('overview'));
let toastTimer;
function showToast(message) {
  const toast=document.querySelector('#toast');toast.textContent=message;toast.classList.add('show');
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2600);
}
const raycaster=new THREE.Raycaster(), pointer=new THREE.Vector2();
let pointerDown=null;
canvas.addEventListener('pointerdown',e=>{pointerDown={x:e.clientX,y:e.clientY};cameraFlight=null;});
canvas.addEventListener('pointerup',e=>{
  if(!pointerDown||Math.hypot(e.clientX-pointerDown.x,e.clientY-pointerDown.y)>5)return;
  pointer.set(e.clientX/innerWidth*2-1,-e.clientY/innerHeight*2+1);
  raycaster.setFromCamera(pointer,camera);
  const hit=raycaster.intersectObjects(clickables,false)[0];
  if(hit?.object.userData.place)focusPlace(hit.object.userData.place);
});
canvas.addEventListener('pointermove',e=>{
  if(e.buttons)return;
  pointer.set(e.clientX/innerWidth*2-1,-e.clientY/innerHeight*2+1);
  raycaster.setFromCamera(pointer,camera);
  canvas.style.cursor=raycaster.intersectObjects(clickables,false).length?'pointer':'grab';
});
canvas.addEventListener('wheel',()=>{cameraFlight=null;},{passive:true});

const clock=new THREE.Clock();
const tempColor=new THREE.Color();
function animate() {
  requestAnimationFrame(animate);
  const dt=clock.getDelta(), elapsed=clock.elapsedTime;
  if(cameraFlight) {
    const t=Math.min(1,(performance.now()-cameraFlight.start)/cameraFlight.duration);
    const ease=t<0.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
    camera.position.lerpVectors(cameraFlight.fromPos,cameraFlight.toPos,ease);
    controls.target.lerpVectors(cameraFlight.fromTarget,cameraFlight.toTarget,ease);
    if(t===1)cameraFlight=null;
  }
  controls.update();
  nightMix=THREE.MathUtils.damp(nightMix,targetNight,1.5,dt);
  scene.background.copy(daylight).lerp(nightSky,nightMix);
  tabletop.material.color.copy(tableDay).lerp(tableNight,nightMix);
  hemi.intensity=2.25-1.75*nightMix;
  sun.intensity=3.0-2.55*nightMix;
  fill.intensity=0.65+0.42*nightMix;
  sun.color.copy(tempColor.set('#ffe5b2').lerp(new THREE.Color('#a7bddd'),nightMix));
  renderer.toneMappingExposure=1.58-0.22*nightMix;
  mats.lantern.emissiveIntensity=2.2+2.7*nightMix;
  lampLights.forEach(l=>l.intensity=2.4*nightMix);
  animated.fireflies.forEach(f=>{
    f.mesh.visible=nightMix>0.14;
    f.mesh.material.opacity=Math.min(0.9,nightMix)*(.45+.4*Math.sin(elapsed*f.speed*3+f.phase)**2);
    f.mesh.position.set(f.base.x+Math.sin(elapsed*0.45+f.phase)*0.24,f.base.y+Math.sin(elapsed*f.speed+f.phase)*0.18,f.base.z+Math.cos(elapsed*0.33+f.phase)*0.2);
  });
  animated.trees.forEach(t=>{t.g.rotation.z=Math.sin(elapsed*0.72+t.phase)*t.strength;t.g.rotation.x=Math.cos(elapsed*0.57+t.phase)*t.strength*0.6;});
  animated.leaves.forEach(l=>{l.mesh.position.y=l.base.y+Math.sin(elapsed*l.speed+l.phase)*0.14;l.mesh.position.x=l.base.x+Math.sin(elapsed*0.33+l.phase)*0.18;l.mesh.rotation.y=elapsed*0.5+l.phase;});
  animated.clouds.forEach(c=>{c.g.position.x=c.origin+Math.sin(elapsed*0.1+c.phase)*0.75;});
  animated.people.forEach(p=>{
    if(p.curve){const t=(elapsed*p.speed*0.032+p.offset)%1;const q=p.curve.getPoint(t),dir=p.curve.getTangent(t);p.g.position.set(q.x,0,q.z);p.g.rotation.y=Math.atan2(-dir.z,dir.x);}
    p.legs[0].rotation.x=Math.sin(elapsed*p.speed*8+p.phase)*0.55;
    p.legs[1].rotation.x=-p.legs[0].rotation.x;
    p.body.position.y=0.31+Math.abs(Math.sin(elapsed*p.speed*8+p.phase))*0.012;
    p.body.rotation.z=Math.sin(elapsed*p.speed*4+p.phase)*0.03;
  });
  animated.boats.forEach(b=>{
    const t=(b.start+elapsed*b.speed)%1,f=riverFrame(t),p=f.p;
    b.g.position.set(p.x,0.09+Math.sin(elapsed*2+b.start*20)*0.019,p.z);
    b.g.rotation.y=-Math.atan2(f.dir.z,f.dir.x);
    b.hull.rotation.z=Math.sin(elapsed*1.8+b.start*20)*0.025;
  });
  animated.koi.forEach(k=>{
    const a=elapsed*k.speed+k.phase;
    k.group.position.set(k.center.x+Math.cos(a)*k.radius*1.6,0.105,k.center.z+Math.sin(a)*k.radius*0.78);
    k.group.rotation.y=-a-Math.PI/2;
    k.tail.rotation.y=Math.sin(elapsed*7+k.phase)*0.35;
  });
  if(animated.water){
    const attr=animated.water.geometry.attributes.position, base=animated.water.userData.base;
    for(let i=0;i<attr.count;i++)attr.array[i*3+1]=base[i*3+1]+0.009*Math.sin(elapsed*2.4+base[i*3]*1.5+base[i*3+2]*2.6);
    attr.needsUpdate=true;
  }
  renderer.render(scene,camera);
}
animate();
requestAnimationFrame(()=>document.querySelector('#loading').classList.add('done'));
addEventListener('resize',()=>{
  camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();
  renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
});
