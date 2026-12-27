import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/600.css';
import '@fontsource/dm-sans/700.css';
import '@fontsource/dm-mono/400.css';
import '@fontsource/dm-mono/500.css';
import '@fontsource/playfair-display/500.css';
import '@fontsource/playfair-display/500-italic.css';
import './style.css';

const mount = document.querySelector('#scene');
const scene = new THREE.Scene();
scene.background = new THREE.Color('#243a44');
scene.fog = new THREE.Fog('#243a44', 28, 56);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(mount.clientWidth, mount.clientHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.18;
mount.appendChild(renderer.domElement);

const camera = new THREE.PerspectiveCamera(35, mount.clientWidth / mount.clientHeight, 0.1, 100);
camera.position.set(19.8, 18.6, 22.5);
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(-.7, .55, .15);
controls.enableDamping = true;
controls.dampingFactor = .055;
controls.minDistance = 13;
controls.maxDistance = 38;
controls.maxPolarAngle = Math.PI * .48;
controls.autoRotateSpeed = .42;
controls.update();

const hemi = new THREE.HemisphereLight('#dcecf0', '#776347', 1.65);
scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffddb0', 3.1);
sun.position.set(-9, 15, -7);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -15;
sun.shadow.camera.right = 15;
sun.shadow.camera.top = 14;
sun.shadow.camera.bottom = -14;
sun.shadow.bias = -.00025;
sun.shadow.normalBias = .025;
scene.add(sun);
const fill = new THREE.DirectionalLight('#8ac8d3', .55);
fill.position.set(9, 7, 12);
scene.add(fill);

const mat = (color, options = {}) => new THREE.MeshStandardMaterial({ color, roughness: .76, ...options });
const materials = {
  grass: mat('#849d69'), grassLight: mat('#94a879'), dirt: mat('#bd9a65'), edge: mat('#5b473b'),
  concrete: mat('#bdb8a6'), road: mat('#424b4c', { roughness: .93 }), lane: mat('#e7d8ad'),
  river: mat('#328c91', { color: '#328c91', roughness: .24, metalness: .18, emissive: '#12505a', emissiveIntensity: .2 }),
  bank: mat('#c4af7d'), gold: mat('#eab744', { metalness: .42, roughness: .42 }),
  red: mat('#c45b42'), dark: mat('#26363d'), window: new THREE.MeshStandardMaterial({ color: '#bdd6d7', emissive: '#f4bd65', emissiveIntensity: .36, roughness: .32 }),
};
const root = new THREE.Group();
scene.add(root);
const people = [];
const vehicles = [];
const riverGeometries = [];
const landmarkMarkers = [];
const clouds = [];
const windowMaterials = [materials.window];
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
const clock = new THREE.Clock();

function box(parent, width, height, depth, x, y, z, material, options = {}) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material);
  mesh.position.set(x, y, z);
  if (options.rotation) mesh.rotation.set(...options.rotation);
  mesh.castShadow = options.castShadow !== false;
  mesh.receiveShadow = options.receiveShadow !== false;
  parent.add(mesh);
  return mesh;
}
function sphere(parent, radius, x, y, z, material, scale = [1, 1, 1], segments = 12) {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, segments, Math.max(6, segments >> 1)), material);
  mesh.position.set(x, y, z);
  mesh.scale.set(...scale);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
function cylinder(parent, rTop, rBottom, height, x, y, z, material, segments = 8) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBottom, height, segments), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
function beam(parent, start, end, radius, material, sides = 5) {
  const a = new THREE.Vector3(...start), b = new THREE.Vector3(...end);
  const delta = new THREE.Vector3().subVectors(b, a);
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, delta.length(), sides), material);
  mesh.position.copy(a).add(b).multiplyScalar(.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), delta.normalize());
  mesh.castShadow = true;
  parent.add(mesh);
  return mesh;
}
function tube(parent, points, radius, material, tubular = 40, radial = 5) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
  const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, tubular, radius, radial, false), material);
  mesh.castShadow = true;
  parent.add(mesh);
  return mesh;
}
function seeded(seed = 7261) {
  let state = seed;
  return () => { state = (state * 1664525 + 1013904223) >>> 0; return state / 4294967296; };
}
const random = seeded();
const choose = list => list[Math.floor(random() * list.length)];

// The hand-cut table edge and pale grass-paper surface.
box(root, 21.4, .7, 16.3, 0, -.38, 0, materials.edge);
box(root, 21.15, .17, 16.05, 0, -.025, 0, materials.dirt);
const ground = new THREE.Mesh(new THREE.PlaneGeometry(21.12, 16.02), materials.grass);
ground.rotation.x = -Math.PI / 2;
ground.position.y = .065;
ground.receiveShadow = true;
root.add(ground);
box(root, 21.28, .055, .08, 0, -.04, 8.08, materials.gold, { castShadow: false });
box(root, 21.28, .055, .08, 0, -.04, -8.08, materials.gold, { castShadow: false });
box(root, .08, .055, 16.15, 10.62, -.04, 0, materials.gold, { castShadow: false });
box(root, .08, .055, 16.15, -10.62, -.04, 0, materials.gold, { castShadow: false });

// Mount Washington's rounded green shoulder, plus a quieter wooded bank.
const hills = [
  { x: -5.6, z: 5.8, rx: 4.5, ry: 1.02, rz: 2.45, color: '#809967' },
  { x: -8.5, z: 3.0, rx: 2.2, ry: .48, rz: 2.4, color: '#82996d' },
  { x: 8.0, z: -6.2, rx: 2.5, ry: .45, rz: 1.65, color: '#91a374' },
];
for (const h of hills) {
  const mound = sphere(root, 1, h.x, .03, h.z, mat(h.color), [h.rx, h.ry, h.rz], 32);
  mound.castShadow = false;
}
function hillHeight(x, z) {
  const h = hills[0];
  const q = ((x - h.x) / h.rx) ** 2 + ((z - h.z) / h.rz) ** 2;
  return q < 1 ? .03 + h.ry * Math.sqrt(1 - q) : .07;
}

// Three individually ribboned rivers meet at the Point.
function makeRibbon(points, width, material, y, bank = false) {
  const curve = new THREE.CatmullRomCurve3(points.map(([x, z]) => new THREE.Vector3(x, y, z)), false, 'centripetal');
  const count = 90;
  const positions = new Float32Array((count + 1) * 2 * 3);
  const baseY = [];
  const indices = [];
  for (let i = 0; i <= count; i++) {
    const t = i / count;
    const p = curve.getPoint(t);
    const tangent = curve.getTangent(t).setY(0).normalize();
    const normal = new THREE.Vector3(-tangent.z, 0, tangent.x);
    const taper = bank ? 1 : .82 + .18 * Math.sin(Math.PI * (t * .8 + .1));
    const edge = width * .5 * taper;
    for (let s = -1; s <= 1; s += 2) {
      const n = (i * 2 + (s > 0 ? 1 : 0)) * 3;
      positions[n] = p.x + normal.x * edge * s;
      positions[n + 1] = y;
      positions[n + 2] = p.z + normal.z * edge * s;
      baseY.push(y);
    }
    if (i < count) {
      const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
      // Keep the ribbon faces pointed up so the water is visible from above.
      indices.push(a, b, c, b, d, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, material);
  mesh.receiveShadow = true;
  mesh.userData.waveBase = baseY;
  mesh.userData.phase = random() * Math.PI * 2;
  root.add(mesh);
  if (!bank) riverGeometries.push(mesh);
  return mesh;
}
const riverPaths = [
  [[-3.72, .35], [-5.15, -.15], [-6.75, -.95], [-8.55, -1.55], [-10.35, -2.15]],
  [[-3.72, .35], [-3.35, -1.2], [-2.55, -2.85], [-1.5, -4.65], [-.45, -7.65]],
  [[-3.72, .35], [-2.55, 1.25], [-1.55, 2.85], [-.45, 4.8], [.65, 7.65]],
];
riverPaths.forEach((path, i) => makeRibbon(path, [2.55, 2.35, 2.4][i] + .3, materials.bank, .105, true));
riverPaths.forEach((path, i) => makeRibbon(path, [2.55, 2.35, 2.4][i], materials.river, .135));

// A little white fountain marks the place where the rivers become the Ohio.
const pointPark = new THREE.Group();
pointPark.position.set(-3.72, .17, .35);
root.add(pointPark);
cylinder(pointPark, .69, .72, .09, 0, 0, 0, mat('#d1c49c'), 24);
cylinder(pointPark, .55, .64, .1, 0, .095, 0, mat('#6eaaa0'), 24);
const fountain = cylinder(pointPark, .13, .21, .37, 0, .29, 0, mat('#e3e2d1'), 16);
cylinder(pointPark, .28, .2, .065, 0, .5, 0, mat('#e1dbbd'), 20);
for (let i = 0; i < 7; i++) {
  const a = i / 7 * Math.PI * 2;
  const drop = sphere(pointPark, .036, Math.cos(a) * .22, .62 + Math.sin(i * 2) * .07, Math.sin(a) * .22, mat('#d8f5ee', { emissive: '#99e7db', emissiveIntensity: .45 }), [.7, 1.7, .7], 8);
  drop.userData.fountainDrop = i;
}
fountain.material.color.set('#ddd8c4');

// Downtown blocks, sidewalks, tiny crosswalk bars, and alleys.
const roadXs = [-.1, 1.65, 3.45, 5.25, 7.05, 8.85];
const roadZs = [-4.55, -2.75, -.95, .85, 2.65, 4.45];
for (const z of roadZs) {
  box(root, 9.6, .026, .38, 4.35, .105, z, materials.concrete, { castShadow: false });
  box(root, 9.6, .035, .28, 4.35, .125, z, materials.road, { castShadow: false });
  for (let x = -.25; x < 9; x += .58) box(root, .27, .008, .018, x, .146, z, materials.lane, { castShadow: false });
}
for (const x of roadXs) {
  box(root, .38, .025, 9.45, x, .105, 0, materials.concrete, { castShadow: false });
  box(root, .28, .035, 9.45, x, .125, 0, materials.road, { castShadow: false });
  for (let z = -4.6; z < 4.5; z += .58) box(root, .018, .008, .27, x, .146, z, materials.lane, { castShadow: false });
}
for (const z of roadZs) for (const x of roadXs) {
  for (let k = -2; k <= 2; k++) box(root, .06, .012, .13, x + k * .12, .148, z + .3, mat('#eee4c8'), { castShadow: false });
}

// Small reusable tree with a hand-layered canopy.
function tree(x, z, scale = 1, tint = '#668d69', groundY = .09) {
  const group = new THREE.Group();
  group.position.set(x, groundY, z);
  group.scale.setScalar(scale);
  root.add(group);
  cylinder(group, .055, .08, .42, 0, .21, 0, mat('#795d42'), 7);
  const green = mat(tint, { roughness: .94 });
  sphere(group, .26, 0, .48, 0, green, [1, 1.1, 1], 10);
  sphere(group, .18, -.13, .66, .04, green, [1, 1.15, 1], 9);
  sphere(group, .18, .14, .64, -.02, green, [1, 1.1, 1], 9);
  return group;
}
const treeColors = ['#567e66', '#769867', '#a2a665', '#67886c'];
// Parks on the north bank and along Mount Washington.
for (let i = 0; i < 25; i++) {
  const x = -9.2 + random() * 5.2, z = -6.9 + random() * 2.3;
  if (Math.hypot(x + 3.7, z - .35) > 4.0) tree(x, z, .72 + random() * .45, choose(treeColors));
}
for (let i = 0; i < 35; i++) {
  const x = -8.7 + random() * 5.8, z = 4.8 + random() * 2.2;
  if (Math.hypot(x + 3.7, z - .35) > 3.0) tree(x, z, .7 + random() * .47, choose(treeColors), hillHeight(x, z));
}
for (let i = 0; i < 17; i++) {
  const x = 7.2 + random() * 2.3, z = -7 + random() * 2.2;
  tree(x, z, .65 + random() * .42, choose(treeColors));
}

// Facade windows are instanced: every little pane is still modeled, without a texture.
const windowGeometry = new THREE.BoxGeometry(.105, .145, .025);
const temp = new THREE.Object3D();
function addWindows(parent, x, z, w, d, h, floors, spacing = .25) {
  const inst = [];
  const rows = Math.max(2, floors);
  const stepY = Math.min(.34, (h - .25) / rows);
  const addFace = (axis, sign, length) => {
    const cols = Math.max(2, Math.floor((length - .18) / spacing));
    for (let row = 0; row < rows; row++) for (let col = 0; col < cols; col++) {
      const px = -length / 2 + .15 + col * ((length - .3) / Math.max(1, cols - 1));
      const py = .23 + row * stepY;
      temp.position.set(x + (axis === 'x' ? px : sign * (w / 2 + .014)), py, z + (axis === 'z' ? px : sign * (d / 2 + .014)));
      temp.rotation.set(0, axis === 'x' ? (sign > 0 ? 0 : Math.PI) : (sign > 0 ? Math.PI / 2 : -Math.PI / 2), 0);
      temp.updateMatrix();
      inst.push(temp.matrix.clone());
    }
  };
  addFace('x', 1, w); addFace('x', -1, w); addFace('z', 1, d); addFace('z', -1, d);
  const mesh = new THREE.InstancedMesh(windowGeometry, materials.window, inst.length);
  inst.forEach((m, i) => { mesh.setMatrixAt(i, m); if (random() > .36) mesh.setColorAt(i, new THREE.Color(choose(['#ffe0a1', '#d8e4de', '#9fc6cf']))); else mesh.setColorAt(i, new THREE.Color('#667e83')); });
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  mesh.castShadow = false;
  parent.add(mesh);
  return mesh;
}
function makeBuilding(x, z, w, d, h, color, options = {}) {
  const group = new THREE.Group();
  group.position.set(x, options.y ?? .16, z);
  root.add(group);
  const body = box(group, w, h, d, 0, h / 2, 0, mat(color, { roughness: options.roughness ?? .52, metalness: options.metalness ?? .06 }));
  if (options.base) box(group, w + .11, .11, d + .11, 0, .055, 0, mat(options.base));
  const floors = Math.max(2, Math.floor(h / .33));
  const winMesh = addWindows(group, 0, 0, w, d, h, floors, options.spacing ?? .25);
  if (options.roof !== false) box(group, w * .93, .08, d * .93, 0, h + .04, 0, mat(options.roofColor ?? '#55696b'));
  if (options.rooftop) options.rooftop(group, w, d, h);
  body.userData.building = true;
  return { group, body, windows: winMesh };
}

// Row houses with painted doors, stoops, and mismatched little bay windows.
const rowColors = ['#d78e69', '#b8aa79', '#799f9a', '#bf7359', '#b0a4bd', '#d2b36b', '#779090'];
function rowhouse(x, z, y = .14, rotation = 0, color = choose(rowColors)) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = rotation;
  root.add(g);
  const width = .51 + random() * .2, depth = .48 + random() * .15, height = .57 + random() * .2;
  box(g, width, height, depth, 0, height / 2, 0, mat(color, { roughness: .78 }));
  box(g, width + .035, .09, depth + .035, 0, height + .035, 0, mat('#403d3c'));
  box(g, width * .28, .09, .045, 0, .12, depth / 2 + .026, mat(choose(['#38484a', '#b8d7d5', '#f1d6a0'])));
  box(g, .11, .2, .045, width * .29, .12, depth / 2 + .027, mat(choose(['#526965', '#a7523e', '#e8bd65'])));
  box(g, .21, .06, .13, width * .29, .035, depth / 2 + .075, mat('#b5aa93'));
  return g;
}
for (let row = 0; row < 3; row++) {
  for (let col = 0; col < 7; col++) {
    const x = -9.2 + col * .74 + random() * .08;
    const z = 4.55 + row * .68;
    const y = hillHeight(x, z);
    if (Math.hypot(x + 3.7, z - .35) < 3.1) continue;
    rowhouse(x, z, y, -.06 + random() * .12);
  }
}
for (let row = 0; row < 3; row++) for (let col = 0; col < 6; col++) {
  const x = -9 + col * .74;
  const z = -7 + row * .62;
  if (Math.hypot(x + 3.7, z - .35) < 3.4) continue;
  rowhouse(x, z, .14, .03);
}

// Pittsburgh's quiet grid of shopfronts and brick warehouses.
const lowColors = ['#c49b72', '#a9aaa0', '#b8907a', '#96a2a0', '#b9aa86', '#a77e67', '#c7b994'];
const specialLots = [
  { x: 1.65, z: -.95, r: 1.9 }, { x: 4.45, z: .85, r: 1.45 },
  { x: 7.05, z: -4.55, r: 1.4 }, { x: 1.65, z: 2.65, r: 1.05 },
];
for (let ix = 0; ix < 6; ix++) for (let iz = 0; iz < 5; iz++) {
  const x = .73 + ix * 1.67 + (random() - .5) * .25;
  const z = -3.7 + iz * 1.62 + (random() - .5) * .25;
  if (specialLots.some(s => Math.hypot(x - s.x, z - s.z) < s.r)) continue;
  const w = .8 + random() * .46, d = .72 + random() * .4, h = .55 + random() * 1.15;
  makeBuilding(x, z, w, d, h, choose(lowColors), { base: '#d1c6a9', spacing: .29, roofColor: choose(['#526264', '#a59b82', '#494e4c']) });
  if (random() > .55) {
    cylinder(root, .034, .04, .26, x + w * .28, .3, z + d * .52, mat('#383c39'), 7);
    sphere(root, .055, x + w * .28, .45, z + d * .52, mat('#e4ad5d', { emissive: '#f2aa43', emissiveIntensity: .5 }), [1, .65, 1], 8);
  }
}

// The Gothic glass crown of PPG Place: six blue-black spires around one court.
const ppgX = 1.65, ppgZ = -.95;
const ppgGlass = mat('#2a5060', { metalness: .5, roughness: .29 });
box(root, 2.35, .13, 2.15, ppgX, .18, ppgZ, mat('#626e68'));
const ppgTowers = [
  [-.74, -.69, 2.45, .52], [0, -.78, 3.05, .63], [.74, -.69, 2.45, .52],
  [-.75, .12, 2.7, .57], [0, .1, 3.63, .72], [.75, .12, 2.7, .57],
];
for (const [dx, dz, h, width] of ppgTowers) {
  const y = .25;
  box(root, width, h, width, ppgX + dx, y + h / 2, ppgZ + dz, ppgGlass);
  const floors = Math.floor(h / .21);
  for (let f = 0; f < floors; f++) {
    const yy = y + .16 + f * .205;
    for (const sign of [-1, 1]) {
      box(root, .045, .1, width + .02, ppgX + dx + sign * width * .27, yy, ppgZ + dz, mat('#8db6bb', { emissive: '#f1c979', emissiveIntensity: .25, roughness: .35 }));
      box(root, width + .02, .1, .045, ppgX + dx, yy, ppgZ + dz + sign * width * .27, mat('#8db6bb', { emissive: '#f1c979', emissiveIntensity: .25, roughness: .35 }));
    }
  }
  const roofY = y + h;
  box(root, width * 1.12, .12, width * 1.12, ppgX + dx, roofY + .04, ppgZ + dz, mat('#193a48', { metalness: .45, roughness: .33 }));
  const cone = new THREE.Mesh(new THREE.ConeGeometry(width * .7, .76, 4), mat('#294653', { metalness: .48, roughness: .3 }));
  cone.position.set(ppgX + dx, roofY + .46, ppgZ + dz);
  cone.rotation.y = Math.PI / 4;
  cone.castShadow = true;
  root.add(cone);
  cylinder(root, .025, .035, .28, ppgX + dx, roofY + .96, ppgZ + dz, materials.gold, 6);
}

// The dark, cross-braced US Steel Tower.
const steel = makeBuilding(4.48, .82, 1.08, .95, 4.65, '#263940', { metalness: .42, roughness: .34, spacing: .23, roofColor: '#202c30' });
for (let f = 0; f < 11; f++) {
  const y = .38 + f * .37;
  const span = 1.01;
  beam(root, [4.48 - span / 2, y, 1.315], [4.48 + span / 2, y + .35, 1.315], .022, mat('#849692', { metalness: .5, roughness: .4 }), 5);
  beam(root, [4.48 + span / 2, y, 1.315], [4.48 - span / 2, y + .35, 1.315], .022, mat('#849692', { metalness: .5, roughness: .4 }), 5);
}
box(root, 1.23, .12, 1.1, 4.48, 4.88, .82, mat('#405259'));
box(root, .58, .11, .5, 4.48, 4.99, .82, mat('#e6ad51', { emissive: '#bb7132', emissiveIntensity: .25 }));

// Cathedral of Learning, with stone ribs, pointed crown, and a little warm hall below.
const cathedralX = 7.08, cathedralZ = -4.55;
const cathedral = makeBuilding(cathedralX, cathedralZ, 1.05, .98, 3.62, '#b4a68d', { base: '#867b6c', roughness: .87, roofColor: '#645b51', spacing: .24 });
for (let i = -2; i <= 2; i++) {
  box(root, .045, 3.56, .06, cathedralX + i * .19, 1.97, cathedralZ + .51, mat('#ded1b5'));
  const point = new THREE.Mesh(new THREE.ConeGeometry(.075, .34, 4), mat('#76695a'));
  point.position.set(cathedralX + i * .19, 3.91, cathedralZ + .51);
  point.rotation.y = Math.PI / 4;
  root.add(point);
}
const cathRoof = new THREE.Mesh(new THREE.ConeGeometry(.55, 1.05, 4), mat('#71675a'));
cathRoof.position.set(cathedralX, 4.25, cathedralZ);
cathRoof.rotation.y = Math.PI / 4;
root.add(cathRoof);
for (let i = -1; i <= 1; i++) box(root, .08, 3.2, .07, cathedralX + i * .32, 1.8, cathedralZ - .51, mat('#897d6a'));

// Heinz Hall: warm stone, tall windows, and a red marquee.
const hallX = .5, hallZ = 2.77;
box(root, 1.65, .91, 1.2, hallX, .64, hallZ, mat('#c9a96d', { roughness: .76 }));
box(root, 1.73, .17, 1.28, hallX, 1.1, hallZ, mat('#ded0ad'));
for (let i = 0; i < 5; i++) {
  box(root, .13, .52, .035, hallX - .61 + i * .3, .61, hallZ + .62, mat('#48585a', { emissive: '#e5b15f', emissiveIntensity: .34 }));
  box(root, .035, .55, .08, hallX - .75 + i * .38, .64, hallZ + .63, mat('#eee0bf'));
}
box(root, .43, .14, .06, hallX, .37, hallZ + .65, mat('#9e4536', { emissive: '#b34b31', emissiveIntensity: .18 }));

// Market Square / Mellon Green: a pocket of shade in the steel grid.
const plazaX = 6.15, plazaZ = 2.65;
box(root, 1.27, .055, 1.1, plazaX, .13, plazaZ, mat('#cbbb94'), { castShadow: false });
for (let i = 0; i < 4; i++) {
  tree(plazaX - .42 + (i % 2) * .82, plazaZ - .35 + Math.floor(i / 2) * .7, .52, '#658967', .17);
}
for (let i = 0; i < 3; i++) box(root, .32, .055, .1, plazaX - .4 + i * .39, .18, plazaZ + .46, mat('#765d43'));

// Little rooftop tanks, water towers, aerials, and fire escapes.
for (let i = 0; i < 12; i++) {
  const x = .35 + random() * 8.1, z = -4.1 + random() * 8.1;
  if (specialLots.some(s => Math.hypot(x - s.x, z - s.z) < s.r + .4)) continue;
  const r = .09 + random() * .07;
  cylinder(root, r, r, .14 + random() * .12, x, .91 + random() * .7, z, mat(choose(['#5e6864', '#b79b6b', '#806a57'])), 8);
}

// Three famous golden bridges, each with a deck, side truss, hangers, and lamps.
function bridge(cx, cz, dx, dz, length, label = 'bridge') {
  const g = new THREE.Group();
  g.position.set(cx, .29, cz);
  g.rotation.y = -Math.atan2(dz, dx);
  root.add(g);
  const steelGold = mat('#e2a92f', { metalness: .35, roughness: .44 });
  const paleGold = mat('#efc75a', { metalness: .28, roughness: .48 });
  box(g, length, .2, .7, 0, .03, 0, steelGold);
  box(g, length, .055, .56, 0, .14, 0, materials.road, { castShadow: false });
  for (let x = -length / 2 + .28; x < length / 2; x += .55) box(g, .2, .012, .018, x, .176, 0, mat('#f2d78f'), { castShadow: false });
  for (const side of [-1, 1]) {
    const z = side * .31;
    box(g, length, .08, .065, 0, .24, z, paleGold);
    const bays = 9;
    for (let i = 0; i <= bays; i++) {
      const x = -length / 2 + i * length / bays;
      box(g, .075, .46, .065, x, .45, z, steelGold);
      if (i < bays) {
        const nx = x + length / bays;
        beam(g, [x, .67, z], [nx, .27, z], .025, paleGold, 5);
        beam(g, [x, .27, z], [nx, .67, z], .025, paleGold, 5);
      }
    }
    box(g, .08, .56, .08, -length * .24, .62, z, paleGold);
    box(g, .08, .56, .08, length * .24, .62, z, paleGold);
    tube(g, [[-length * .48, .73, z], [-length * .25, 1.02, z], [0, .87, z], [length * .25, 1.02, z], [length * .48, .73, z]], .026, paleGold, 30, 5);
    for (let i = 0; i < 11; i++) {
      const x = -length * .44 + i * length * .088;
      beam(g, [x, .7 + .28 * (1 - Math.min(1, Math.abs(x) / (length * .25))), z], [x, .25, z], .012, mat('#efd477'), 4);
    }
  }
  for (const x of [-length * .24, length * .24]) {
    box(g, .18, 1.15, .84, x, .58, 0, steelGold);
    box(g, .28, .08, .92, x, 1.18, 0, paleGold);
  }
  for (let i = 0; i < 7; i++) {
    const x = -length * .41 + i * length * .137;
    cylinder(g, .025, .025, .24, x, .37, .46, mat('#494b42'), 6);
    sphere(g, .045, x, .5, .46, mat('#ffd478', { emissive: '#ffc258', emissiveIntensity: .78 }), [1, 1.35, 1], 8);
    cylinder(g, .025, .025, .24, x, .37, -.46, mat('#494b42'), 6);
    sphere(g, .045, x, .5, -.46, mat('#ffd478', { emissive: '#ffc258', emissiveIntensity: .78 }), [1, 1.35, 1], 8);
  }
  g.userData.name = label;
  return g;
}
bridge(-7.7, -1.2, -.25, .97, 4.5, 'Fort Pitt Bridge');
bridge(-2.1, -3.5, .87, .49, 4.7, 'Roberto Clemente Bridge');
bridge(-1.2, 3.15, .82, -.57, 4.4, 'Smithfield Street Bridge');

// Monongahela Incline: wood ties, bright rails, and one tiny yellow car climbing up.
const inclineStart = [-2.35, .19, 3.8];
const inclineEnd = [-5.5, 1.0, 7.05];
for (const side of [-1, 1]) {
  beam(root, [inclineStart[0] + side * .15, inclineStart[1], inclineStart[2]], [inclineEnd[0] + side * .15, inclineEnd[1], inclineEnd[2]], .035, mat('#4d5550', { metalness: .55 }), 6);
}
for (let i = 0; i <= 15; i++) {
  const t = i / 15;
  const x = inclineStart[0] + (inclineEnd[0] - inclineStart[0]) * t;
  const z = inclineStart[2] + (inclineEnd[2] - inclineStart[2]) * t;
  const y = inclineStart[1] + (inclineEnd[1] - inclineStart[1]) * t;
  const tie = box(root, .48, .045, .1, x, y, z, mat('#6f5844'));
  tie.rotation.y = Math.atan2(inclineEnd[2] - inclineStart[2], inclineEnd[0] - inclineStart[0]);
}
const inclineStation = box(root, .78, .65, .62, -2.45, .48, 3.62, mat('#c48a59'));
box(root, .9, .12, .7, -2.45, .84, 3.62, mat('#644f43'));
const upperStation = box(root, .7, .6, .6, -5.65, 1.27, 7.05, mat('#b98157'));
box(root, .82, .11, .72, -5.65, 1.61, 7.05, mat('#57483f'));
const inclineCar = new THREE.Group();
box(inclineCar, .62, .27, .42, 0, .2, 0, mat('#edb63f'), { castShadow: false });
box(inclineCar, .34, .18, .36, -.03, .39, 0, mat('#587b82', { metalness: .17, roughness: .3 }), { castShadow: false });
box(inclineCar, .67, .055, .45, 0, .1, 0, mat('#a24e37'), { castShadow: false });
for (const x of [-.2, .2]) for (const z of [-.2, .2]) cylinder(inclineCar, .07, .07, .06, x, .08, z, mat('#353b3a'), 8).rotation.x = Math.PI / 2;
root.add(inclineCar);

// Everyday city furniture: benches, hydrants, lamps, and bus stops.
function lamp(x, z, y = .17) {
  cylinder(root, .022, .03, .48, x, y + .24, z, mat('#394442'), 7);
  beam(root, [x, y + .44, z], [x + .11, y + .54, z], .02, mat('#394442'), 6);
  sphere(root, .052, x + .11, y + .54, z, mat('#f6d17f', { emissive: '#ffc75e', emissiveIntensity: .8 }), [1, .72, 1], 8);
}
for (const [x, z] of [[-.5, -2.7], [.2, 1.7], [5.25, -2.7], [5.2, 4.0], [7.9, 1.6], [-1.3, 2.6]]) lamp(x, z);
for (let i = 0; i < 5; i++) {
  const x = 2.9 + i * .55;
  box(root, .4, .055, .12, x, .18, 3.55, mat('#735c43'));
  for (const dx of [-.14, .14]) box(root, .035, .15, .04, x + dx, .1, 3.55, mat('#494943'));
}
box(root, .44, .57, .06, 8.23, .43, 2.25, mat('#5a7770'));
box(root, .5, .08, .08, 8.23, .75, 2.25, mat('#d6b869'));
box(root, .32, .22, .018, 8.23, .44, 2.285, mat('#c9e2da', { emissive: '#8bb4aa', emissiveIntensity: .24 }));

// Story labels are hand drawn onto a tiny canvas, then attached above the model.
function makeTag(text) {
  const canvas = document.createElement('canvas');
  canvas.width = 640; canvas.height = 150;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = 'rgba(22, 39, 43, .91)';
  ctx.beginPath(); ctx.roundRect(8, 8, 624, 134, 14); ctx.fill();
  ctx.strokeStyle = 'rgba(239, 200, 118, .72)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#ecc46e'; ctx.beginPath(); ctx.arc(48, 75, 10, 0, Math.PI * 2); ctx.fill();
  ctx.font = '500 33px Arial'; ctx.letterSpacing = '3px'; ctx.fillStyle = '#f5f0df';
  ctx.fillText(text.toUpperCase(), 80, 87);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false }));
  sprite.scale.set(1.75, .41, 1);
  return sprite;
}
const stories = [
  { key: 'point', x: -3.72, z: .35, y: 1.2, tag: 'THE POINT', kicker: 'WHERE THE WATERS MEET', title: 'Three rivers,<br />one bright beginning.', text: 'At Point State Park, the Allegheny and Monongahela become the Ohio. Pittsburgh grew around this small, remarkable meeting place.' },
  { key: 'ppg', x: ppgX, z: ppgZ, y: 4.3, tag: 'PPG PLACE', kicker: 'A GLASS FOREST', title: 'A crown of<br />six little towers.', text: 'Six blue glass buildings borrow their pointed silhouettes from Gothic cathedrals, sparkling above the downtown streets.' },
  { key: 'steel', x: 4.48, z: .82, y: 5.45, tag: 'US STEEL TOWER', kicker: 'THE CITY, IN STEEL', title: 'A little X<br />marks the skyline.', text: 'The dark landmark is wrapped in a bold cross-braced frame: a quiet nod to the steel that shaped the city.' },
  { key: 'cathedral', x: cathedralX, z: cathedralZ, y: 4.75, tag: 'CATHEDRAL OF LEARNING', kicker: 'A UNIVERSITY IN THE SKY', title: 'Gothic stone<br />meets student life.', text: 'The Cathedral of Learning rises above Oakland, its stone ribs and pointed crown visible from across the city.' },
  { key: 'incline', x: -5.4, z: 6.65, y: 2.05, tag: 'MONONGAHELA INCLINE', kicker: 'UP THE HILL, PLEASE', title: 'A little car<br />climbs Mount Washington.', text: 'Since 1870, the steep ride has linked the riverfront to a neighborhood with one of Pittsburgh’s grandest views.' },
  { key: 'bridge', x: -2.1, z: -3.5, y: 1.65, tag: 'THE THREE SISTERS', kicker: 'BRIDGES IN GOLD', title: 'A city stitched<br />together in yellow.', text: 'Pittsburgh has more bridges than any other American city. Their warm yellow steel is one of its most familiar signatures.' },
];
for (const s of stories) {
  const marker = new THREE.Group();
  marker.position.set(s.x, s.y, s.z);
  const halo = new THREE.Mesh(new THREE.TorusGeometry(.16, .018, 6, 24), mat('#f4c666', { emissive: '#d18a30', emissiveIntensity: .7 }));
  halo.rotation.x = Math.PI / 2;
  marker.add(halo);
  const dot = sphere(marker, .072, 0, .02, 0, mat('#ffe29a', { emissive: '#e8a845', emissiveIntensity: 1.2 }), [1, 1, 1], 12);
  dot.userData.story = s;
  marker.userData.story = s;
  const sprite = makeTag(s.tag);
  sprite.position.set(.02, .36, 0);
  sprite.userData.story = s;
  marker.add(sprite);
  marker.userData.sprite = sprite;
  root.add(marker);
  landmarkMarkers.push(marker);
}

// Tiny citizens have hinged arms and legs, plus a gentle strolling loop.
const skinTones = ['#d2a07a', '#e2b58c', '#956a50', '#ba7b5c', '#edc49d'];
const coatColors = ['#bf5944', '#527d82', '#e5b250', '#796d92', '#ded1b7', '#3f5c50', '#d27458'];
function person(x, z, index, y = .17, walking = true) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = random() * Math.PI * 2;
  const coat = mat(choose(coatColors), { roughness: .8 });
  const skin = mat(choose(skinTones), { roughness: .88 });
  const dark = mat('#38413e');
  cylinder(g, .085, .105, .2, 0, .28, 0, coat, 8);
  sphere(g, .073, 0, .43, 0, skin, [1, 1.05, .96], 10);
  sphere(g, .075, 0, .47, -.005, mat(choose(['#443c36', '#67503c', '#403e3a'])), [1, .55, 1], 9);
  const arms = [], legs = [];
  for (const side of [-1, 1]) {
    const arm = new THREE.Group();
    arm.position.set(side * .085, .34, 0);
    cylinder(arm, .026, .035, .15, 0, -.075, 0, coat, 6);
    sphere(arm, .026, 0, -.15, 0, skin, [1, 1, 1], 7);
    g.add(arm); arms.push(arm);
    const leg = new THREE.Group();
    leg.position.set(side * .045, .19, 0);
    cylinder(leg, .026, .03, .16, 0, -.075, 0, dark, 6);
    sphere(leg, .04, 0, -.15, .035, dark, [1, .6, 1.25], 7);
    g.add(leg); legs.push(leg);
  }
  root.add(g);
  const angle = random() * Math.PI * 2;
  people.push({ group: g, arms, legs, phase: index * 1.71, walking, base: new THREE.Vector3(x, y, z), radius: walking ? .1 + random() * .2 : 0, angle });
  return g;
}
for (let i = 0; i < 47; i++) {
  const x = .3 + random() * 8.2;
  const z = -4.25 + random() * 8.25;
  if (Math.hypot(x - plazaX, z - plazaZ) < .8) continue;
  person(x, z, i, .17, random() > .2);
}
for (let i = 0; i < 10; i++) person(-1.5 + random() * 1.6, 2.3 + random() * 1.3, i + 60, .17, i % 3 !== 0);
for (let i = 0; i < 8; i++) person(-8.5 + random() * 2.4, 5.2 + random() * 1.4, i + 80, hillHeight(-7.2, 5.9), i % 2 === 0);

// Hand-built cars and a river shuttle roll around closed neighborhood loops.
function car(color, route, type = 'car') {
  const g = new THREE.Group();
  const bodyColor = mat(color, { roughness: .4, metalness: .18 });
  const length = type === 'bus' ? .96 : type === 'van' ? .75 : .62;
  const width = type === 'bus' ? .32 : .3;
  box(g, length, .19, width, 0, .19, 0, bodyColor, { castShadow: false });
  box(g, length * .55, .18, width * .84, -.025, .34, 0, mat('#b7d4d0', { roughness: .2, metalness: .12 }), { castShadow: false });
  box(g, length + .04, .055, width + .025, 0, .11, 0, mat('#303b3c'), { castShadow: false });
  for (const z of [-width * .48, width * .48]) {
    for (const x of [-length * .31, length * .31]) {
      const wheel = cylinder(g, .075, .075, .05, x, .105, z, mat('#242c2c'), 8);
      wheel.rotation.x = Math.PI / 2;
    }
  }
  for (const z of [-width * .32, width * .32]) sphere(g, .036, length * .51, .2, z, mat('#ffe3a0', { emissive: '#ffbd52', emissiveIntensity: .65 }), [1, .75, .7], 7);
  root.add(g);
  const curve = new THREE.CatmullRomCurve3(route.map(([x, z]) => new THREE.Vector3(x, .18, z)), true, 'catmullrom', .2);
  vehicles.push({ group: g, curve, phase: random(), speed: .025 + random() * .016, wheels: g.children.filter(child => child.geometry?.type === 'CylinderGeometry') });
  return g;
}
car('#c84739', [[.2, -3.68], [4.9, -3.68], [8.45, -3.68], [8.45, -2.92], [4.9, -2.92], [.2, -2.92]], 'car');
car('#e7b53e', [[.2, -.8], [2.8, -.8], [4.9, -.8], [8.45, -.8], [8.45, -.08], [4.9, -.08], [2.8, -.08], [.2, -.08]], 'car');
car('#4d8990', [[.2, 2.82], [2.5, 2.82], [5.0, 2.82], [8.45, 2.82], [8.45, 3.58], [5, 3.58], [2.5, 3.58], [.2, 3.58]], 'van');
car('#f0dfbc', [[.3, 1.0], [1.65, 1.0], [3.45, 1.0], [5.25, 1.0], [7.05, 1.0], [8.45, 1.0], [8.45, 1.65], [5.25, 1.65], [3.45, 1.65], [1.65, 1.65]], 'bus');

// Whimsical clouds drift above the tabletop; their shadows never cover landmarks.
function cloud(x, y, z, size) {
  const group = new THREE.Group();
  group.position.set(x, y, z);
  const cloudMat = new THREE.MeshStandardMaterial({ color: '#e5e9de', transparent: true, opacity: .48, roughness: 1, depthWrite: false });
  for (let i = 0; i < 4; i++) sphere(group, size * (.34 + random() * .12), (i - 1.5) * size * .32, random() * size * .09, random() * .08, cloudMat, [1.5, .4, .8], 10).castShadow = false;
  root.add(group);
  clouds.push({ group, base: x, speed: .04 + random() * .04 });
}
cloud(-7.8, 6.8, -5.8, .85);
cloud(5.5, 7.4, 5.3, .65);

// A floating locator light makes the details readable at either time of day.
const beaconLight = new THREE.PointLight('#ffdc91', .65, 5, 2);
beaconLight.position.set(-3.72, 1.7, .35);
root.add(beaconLight);
const plazaLight = new THREE.PointLight('#ffcb6f', .55, 4, 2);
plazaLight.position.set(6.15, 1.1, 2.65);
root.add(plazaLight);

const storyCard = document.querySelector('#storyCard');
const storyKicker = document.querySelector('#storyKicker');
const storyTitle = document.querySelector('#storyTitle');
const storyText = document.querySelector('#storyText');
function showStory(s) {
  storyCard.style.transform = 'translateY(4px)';
  storyCard.style.opacity = '.35';
  setTimeout(() => {
    storyKicker.textContent = s.kicker;
    storyTitle.innerHTML = s.title;
    storyText.textContent = s.text;
    storyCard.style.transform = '';
    storyCard.style.opacity = '1';
  }, 120);
}

const tooltip = document.querySelector('#tooltip');
const canvas = renderer.domElement;
let pointerDown = null;
let hoveredMarker = null;
canvas.addEventListener('pointerdown', event => { pointerDown = { x: event.clientX, y: event.clientY }; });
canvas.addEventListener('pointermove', event => {
  pointer.set((event.clientX / window.innerWidth) * 2 - 1, -(event.clientY / window.innerHeight) * 2 + 1);
  raycaster.setFromCamera(pointer, camera);
  const dots = landmarkMarkers.map(m => m.children[1]);
  const hit = raycaster.intersectObjects(dots, false)[0];
  hoveredMarker = hit?.object?.userData?.story ?? null;
  canvas.style.cursor = hoveredMarker ? 'pointer' : 'grab';
  if (hoveredMarker) {
    tooltip.textContent = hoveredMarker.tag;
    tooltip.style.left = `${event.clientX + 13}px`;
    tooltip.style.top = `${event.clientY + 10}px`;
    tooltip.classList.add('visible');
  } else tooltip.classList.remove('visible');
});
canvas.addEventListener('pointerup', event => {
  if (!pointerDown || Math.hypot(event.clientX - pointerDown.x, event.clientY - pointerDown.y) > 5) return;
  if (hoveredMarker) showStory(hoveredMarker);
  pointerDown = null;
});

let night = false;
document.querySelector('#moodButton').addEventListener('click', event => {
  night = !night;
  hemi.intensity = night ? .72 : 1.65;
  sun.intensity = night ? .65 : 3.1;
  sun.color.set(night ? '#9dbed2' : '#ffddb0');
  fill.intensity = night ? .9 : .55;
  materials.window.emissiveIntensity = night ? 1.35 : .36;
  materials.river.emissiveIntensity = night ? .48 : .2;
  renderer.toneMappingExposure = night ? 1.05 : 1.18;
  scene.background.set(night ? '#111d2b' : '#243a44');
  scene.fog.color.set(night ? '#111d2b' : '#243a44');
  beaconLight.intensity = night ? 1.15 : .65;
  plazaLight.intensity = night ? .92 : .55;
  event.currentTarget.setAttribute('aria-label', night ? 'Switch to golden hour lighting' : 'Switch to night lighting');
  event.currentTarget.querySelector('svg').innerHTML = night
    ? '<path d="M19.7 15.1A8 8 0 0 1 8.9 4.3 8.2 8.2 0 1 0 19.7 15.1Z"/>'
    : '<circle cx="12" cy="12" r="3.7"/><path d="M12 2v2.2m0 15.6V22M4.9 4.9l1.6 1.6m11 11 1.6 1.6M2 12h2.2m15.6 0H22M4.9 19.1l1.6-1.6m11-11 1.6-1.6"/>';
});
let showLabels = true;
document.querySelector('#labelsButton').addEventListener('click', event => {
  showLabels = !showLabels;
  landmarkMarkers.forEach(m => { m.userData.sprite.visible = showLabels; });
  event.currentTarget.style.background = showLabels ? 'rgba(19,34,42,.31)' : 'rgba(241,197,110,.2)';
});
document.querySelector('#resetButton').addEventListener('click', () => {
  controls.autoRotate = false;
  camera.position.set(19.8, 18.6, 22.5);
  controls.target.set(-.7, .55, .15);
  controls.update();
});
const tourButton = document.querySelector('#tourButton');
tourButton.addEventListener('click', () => {
  controls.autoRotate = !controls.autoRotate;
  tourButton.classList.toggle('touring', controls.autoRotate);
  tourButton.querySelector('span:nth-child(2)').textContent = controls.autoRotate ? 'PAUSE THE LITTLE TOUR' : 'TAKE A LITTLE TOUR';
});

function resize() {
  const width = mount.clientWidth, height = mount.clientHeight;
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
}
window.addEventListener('resize', resize);

function animate() {
  const delta = Math.min(clock.getDelta(), .05);
  const elapsed = clock.elapsedTime;
  for (const mesh of riverGeometries) {
    const attr = mesh.geometry.attributes.position;
    const base = mesh.userData.waveBase;
    const phase = mesh.userData.phase;
    for (let i = 0; i < attr.count; i++) {
      const x = attr.getX(i), z = attr.getZ(i);
      attr.setY(i, base[i] + Math.sin(x * 1.15 + z * .8 + elapsed * 1.25 + phase) * .022 + Math.sin(z * 1.8 - elapsed * .72) * .01);
    }
    attr.needsUpdate = true;
    mesh.geometry.computeVertexNormals();
  }
  people.forEach(person => {
    const t = elapsed * (person.walking ? 3.1 : 1.2) + person.phase;
    const swing = person.walking ? Math.sin(t) * .48 : Math.sin(t) * .07;
    person.legs[0].rotation.z = swing;
    person.legs[1].rotation.z = -swing;
    person.arms[0].rotation.z = -swing * .7;
    person.arms[1].rotation.z = swing * .7;
    if (person.walking && person.radius > .18) {
      const a = elapsed * .2 + person.angle;
      person.group.position.x = person.base.x + Math.cos(a) * person.radius;
      person.group.position.z = person.base.z + Math.sin(a) * person.radius;
    }
    person.group.position.y = person.base.y + (person.walking ? Math.abs(Math.sin(t * 2)) * .018 : Math.sin(t) * .006);
  });
  vehicles.forEach(v => {
    const t = (elapsed * v.speed + v.phase) % 1;
    const p = v.curve.getPointAt(t), tangent = v.curve.getTangentAt(t);
    v.group.position.set(p.x, p.y, p.z);
    v.group.rotation.y = Math.atan2(-tangent.z, tangent.x);
  });
  const inclineT = .18 + .72 * (.5 + .5 * Math.sin(elapsed * .14 - 1));
  inclineCar.position.set(
    inclineStart[0] + (inclineEnd[0] - inclineStart[0]) * inclineT,
    inclineStart[1] + (inclineEnd[1] - inclineStart[1]) * inclineT + .07,
    inclineStart[2] + (inclineEnd[2] - inclineStart[2]) * inclineT,
  );
  inclineCar.rotation.y = Math.atan2(-(inclineEnd[2] - inclineStart[2]), inclineEnd[0] - inclineStart[0]);
  for (const c of clouds) {
    c.group.position.x = c.base + Math.sin(elapsed * c.speed) * .48;
    c.group.position.y += Math.sin(elapsed * .16 + c.base) * .0005;
  }
  landmarkMarkers.forEach((marker, i) => {
    marker.children[0].scale.setScalar(1 + Math.sin(elapsed * 2.3 + i) * .08);
    marker.children[1].scale.setScalar(1 + Math.sin(elapsed * 2.3 + i) * .12);
    marker.children[2].position.y = .36 + Math.sin(elapsed * 1.3 + i) * .035;
  });
  controls.update(delta);
  renderer.render(scene, camera);
}
renderer.setAnimationLoop(animate);
setTimeout(() => document.querySelector('#loading').classList.add('hidden'), 700);
