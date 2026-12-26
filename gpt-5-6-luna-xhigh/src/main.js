import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import './style.css';

const scene = new THREE.Scene();
scene.background = new THREE.Color('#d9c79b');
scene.fog = new THREE.Fog('#d9c79b', 34, 82);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
document.querySelector('#scene').appendChild(renderer.domElement);

const camera = new THREE.OrthographicCamera(-14, 14, 10, -10, 0.1, 120);
camera.position.set(21, 18, 24);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.enablePan = true;
controls.minZoom = 0.72;
controls.maxZoom = 2.15;
controls.zoomSpeed = 0.7;
controls.target.set(0, 1.1, 0);
controls.update();

const palette = {
  ink: '#2f3028',
  earth: '#8c6b4b',
  earthDark: '#544333',
  moss: '#60734a',
  mossDark: '#314d3c',
  jade: '#3c8a7a',
  jadeDark: '#1f5c58',
  water: '#4a9c9b',
  waterDeep: '#23646c',
  vermilion: '#a7473d',
  vermilionDark: '#6d2d2c',
  roof: '#d8b866',
  roofLight: '#ead391',
  stone: '#9e987f',
  sand: '#d8c389',
  gold: '#e3ad45',
  paper: '#f5edcf',
};

const world = new THREE.Group();
world.rotation.y = -0.12;
scene.add(world);

const animated = {
  ripples: [],
  boats: [],
  walkers: [],
  leaves: [],
  clouds: [],
  lights: [],
};

const mat = (color, roughness = 0.8, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
const transparentMat = (color, opacity) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false });

const mats = {
  earth: mat(palette.earth, 1),
  earthDark: mat(palette.earthDark, 1),
  moss: mat(palette.moss, 1),
  mossDark: mat(palette.mossDark, 1),
  jade: mat(palette.jade, .3, .05),
  jadeDeep: mat(palette.jadeDark, .5),
  vermilion: mat(palette.vermilion, .65),
  vermilionDark: mat(palette.vermilionDark, .8),
  roof: mat(palette.roof, .65),
  roofLight: mat(palette.roofLight, .58),
  stone: mat(palette.stone, 1),
  sand: mat(palette.sand, 1),
  gold: mat(palette.gold, .35, .1),
  paper: mat(palette.paper, .75),
  water: new THREE.MeshStandardMaterial({ color: palette.water, roughness: .2, metalness: .05, transparent: true, opacity: .9 }),
  waterDeep: new THREE.MeshStandardMaterial({ color: palette.waterDeep, roughness: .16, metalness: .1, transparent: true, opacity: .94 }),
  glow: new THREE.MeshStandardMaterial({ color: '#f6ad4d', emissive: '#f36d2d', emissiveIntensity: 1.5, roughness: .3 }),
};

function shadow(mesh, cast = true, receive = true) {
  mesh.castShadow = cast;
  mesh.receiveShadow = receive;
  return mesh;
}

function addBox(parent, size, position, material, options = {}) {
  const mesh = shadow(new THREE.Mesh(new THREE.BoxGeometry(...size), material), options.cast ?? true, options.receive ?? true);
  mesh.position.set(...position);
  if (options.rotation) mesh.rotation.set(...options.rotation);
  parent.add(mesh);
  return mesh;
}

function addCylinder(parent, radiusTop, radiusBottom, height, position, material, radialSegments = 12, rotation = null) {
  const mesh = shadow(new THREE.Mesh(new THREE.CylinderGeometry(radiusTop, radiusBottom, height, radialSegments), material));
  mesh.position.set(...position);
  if (rotation) mesh.rotation.set(...rotation);
  parent.add(mesh);
  return mesh;
}

function addSphere(parent, radius, position, material, scale = [1, 1, 1]) {
  const mesh = shadow(new THREE.Mesh(new THREE.SphereGeometry(radius, 16, 10), material));
  mesh.position.set(...position);
  mesh.scale.set(...scale);
  parent.add(mesh);
  return mesh;
}

function addTorus(parent, radius, tube, position, material, rotation = [-Math.PI / 2, 0, 0]) {
  const mesh = shadow(new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 8, 64), material));
  mesh.position.set(...position);
  mesh.rotation.set(...rotation);
  parent.add(mesh);
  return mesh;
}

function makeRoof(parent, radius, height, y, material, scale = 1) {
  const roof = shadow(new THREE.Mesh(new THREE.ConeGeometry(radius, height, 4, 1), material));
  roof.position.y = y;
  roof.rotation.y = Math.PI / 4;
  roof.scale.set(scale, 1, scale);
  parent.add(roof);
  return roof;
}

function makeBase() {
  const pedestal = shadow(new THREE.Mesh(new THREE.CylinderGeometry(13.4, 13.7, 1.5, 96), mats.earthDark));
  pedestal.position.y = -1.02;
  world.add(pedestal);
  const edge = shadow(new THREE.Mesh(new THREE.CylinderGeometry(13.05, 13.3, .42, 96), mats.earth));
  edge.position.y = -.14;
  world.add(edge);
  const island = shadow(new THREE.Mesh(new THREE.CylinderGeometry(12.2, 12.45, .55, 96), mats.moss));
  island.position.y = .3;
  world.add(island);
  addTorus(world, 12.25, .16, [0, .62, 0], mats.sand);
  addTorus(world, 13.26, .13, [0, -.18, 0], mats.gold);

  const inlay = new THREE.Mesh(new THREE.RingGeometry(10.4, 10.7, 96), transparentMat('#b6a96f', .2));
  inlay.rotation.x = -Math.PI / 2;
  inlay.position.y = .59;
  world.add(inlay);
}

function createRibbon(name, points, width, y, material) {
  const shape = new THREE.Shape();
  const left = [];
  const right = [];
  for (let i = 0; i < points.length; i++) {
    const current = new THREE.Vector2(points[i][0], points[i][1]);
    const previous = new THREE.Vector2(...points[Math.max(0, i - 1)]);
    const next = new THREE.Vector2(...points[Math.min(points.length - 1, i + 1)]);
    const direction = next.clone().sub(previous).normalize();
    const normal = new THREE.Vector2(-direction.y, direction.x).multiplyScalar(width / 2);
    left.push(current.clone().add(normal));
    right.push(current.clone().sub(normal));
  }
  const outline = [...left, ...right.reverse()];
  shape.moveTo(outline[0].x, outline[0].y);
  outline.slice(1).forEach((p) => shape.lineTo(p.x, p.y));
  shape.closePath();
  const mesh = new THREE.Mesh(new THREE.ShapeGeometry(shape), material);
  mesh.name = name;
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = y;
  world.add(mesh);
  return mesh;
}

function createPond(cx, cz, rx, rz, material = mats.water) {
  const pond = new THREE.Mesh(new THREE.CircleGeometry(1, 64), material);
  pond.scale.set(rx, rz, 1);
  pond.rotation.x = -Math.PI / 2;
  pond.position.set(cx, .62, cz);
  pond.receiveShadow = true;
  world.add(pond);
  const edge = new THREE.Mesh(new THREE.RingGeometry(.98, 1.04, 64), transparentMat('#b4d3ae', .42));
  edge.scale.set(rx, rz, 1);
  edge.rotation.x = -Math.PI / 2;
  edge.position.set(cx, .635, cz);
  world.add(edge);
  for (let i = 0; i < 5; i++) {
    const ring = new THREE.Mesh(new THREE.RingGeometry(.16 + i * .14, .18 + i * .14, 48), transparentMat('#b3e4cc', .18));
    ring.position.set(cx, .65 + i * .002, cz);
    ring.rotation.x = -Math.PI / 2;
    ring.scale.set(rx, rz, 1);
    world.add(ring);
    animated.ripples.push({ mesh: ring, phase: i * 1.2, rx, rz, cx, cz });
  }
  return pond;
}

function createBridge(cx, cz, length, width) {
  const bridge = new THREE.Group();
  bridge.position.set(cx, 0, cz);
  for (let i = 0; i < 13; i++) {
    const t = i / 12;
    const x = (t - .5) * length;
    const z = Math.sin(t * Math.PI) * 1.05;
    const y = .7 + Math.sin(t * Math.PI) * .56;
    const dx = length / 12;
    const dz = Math.cos(t * Math.PI) * Math.PI / 12 * 1.05;
    const plank = addBox(bridge, [length / 14, .16, width], [x, y, z], mats.roof, { receive: true });
    plank.rotation.y = Math.atan2(dz, dx);
    plank.rotation.z = Math.sin(t * Math.PI) * -.05;
    if (i % 2 === 0) {
      const postHeight = .72;
      addCylinder(bridge, .045, .065, postHeight, [x, y + .42, z - width / 2 + .08], mats.vermilionDark, 8);
      addCylinder(bridge, .045, .065, postHeight, [x, y + .42, z + width / 2 - .08], mats.vermilionDark, 8);
    }
  }
  const railPoints = (side) => Array.from({ length: 8 }, (_, i) => {
    const t = i / 7;
    return new THREE.Vector3((t - .5) * length, .7 + Math.sin(t * Math.PI) * .56 + .75, Math.sin(t * Math.PI) * 1.05 + side * (width / 2 - .08));
  });
  [-1, 1].forEach((side) => {
    const curve = new THREE.CatmullRomCurve3(railPoints(side));
    const rail = shadow(new THREE.Mesh(new THREE.TubeGeometry(curve, 30, .055, 8, false), mats.vermilionDark));
    bridge.add(rail);
  });
  world.add(bridge);
  return bridge;
}

function createStonePath(points, count = 18, size = .34) {
  const curve = new THREE.CatmullRomCurve3(points.map(([x, y, z]) => new THREE.Vector3(x, y, z)));
  for (let i = 0; i < count; i++) {
    const t = (i + .5) / count;
    const p = curve.getPoint(t);
    const stone = shadow(new THREE.Mesh(new THREE.DodecahedronGeometry(size * (0.85 + Math.random() * .35), 0), mats.sand));
    stone.position.copy(p);
    stone.position.y = .66;
    stone.scale.y = .26;
    stone.rotation.y = Math.random() * Math.PI;
    world.add(stone);
  }
}

function createPavilion(x, z, scale = 1, isMain = false) {
  const pavilion = new THREE.Group();
  pavilion.position.set(x, .66, z);
  pavilion.scale.setScalar(scale);
  const half = isMain ? 2.35 : 1.65;
  addBox(pavilion, [half * 2.25, .28, half * 2.25], [0, .15, 0], mats.stone);
  addBox(pavilion, [half * 1.95, .2, half * 1.95], [0, .34, 0], mats.roofLight);
  const columnY = isMain ? 2.25 : 1.7;
  const columnH = isMain ? 3.65 : 2.65;
  [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => {
    addCylinder(pavilion, .14, .17, columnH, [sx * (half - .35), columnY, sz * (half - .35)], mats.vermilion, 12);
    addSphere(pavilion, .16, [sx * (half - .35), columnY + columnH / 2, sz * (half - .35)], mats.gold, [.75, .42, .75]);
  }));
  addBox(pavilion, [half * 2.12, .2, .18], [0, columnY + columnH / 2 - .15, half - .28], mats.vermilionDark);
  addBox(pavilion, [half * 2.12, .2, .18], [0, columnY + columnH / 2 - .15, -half + .28], mats.vermilionDark);
  addBox(pavilion, [.18, .2, half * 2.12], [half - .28, columnY + columnH / 2 - .15, 0], mats.vermilionDark);
  addBox(pavilion, [.18, .2, half * 2.12], [-half + .28, columnY + columnH / 2 - .15, 0], mats.vermilionDark);
  makeRoof(pavilion, half * 1.5, .82, columnY + columnH / 2 + .12, mats.roof);
  makeRoof(pavilion, half * 1.12, .62, columnY + columnH / 2 + .8, mats.roofLight);
  addCylinder(pavilion, .12, .1, .72, [0, columnY + columnH / 2 + 1.32, 0], mats.gold, 10);
  addSphere(pavilion, .18, [0, columnY + columnH / 2 + 1.73, 0], mats.gold, [.7, 1.2, .7]);
  if (isMain) {
    addBox(pavilion, [.9, .33, .6], [0, .64, 0], mats.earthDark);
    addCylinder(pavilion, .16, .19, .28, [-.5, .88, 0], mats.roofLight, 12);
    addCylinder(pavilion, .16, .19, .28, [.5, .88, 0], mats.roofLight, 12);
  }
  const lanternOffsets = isMain ? [[-half + .35, 2.0, half - .35], [half - .35, 2.0, -half + .35]] : [[0, 1.2, half - .18]];
  lanternOffsets.forEach(([lx, ly, lz], index) => createLantern(pavilion, lx, ly, lz, .72 / scale, index));
  world.add(pavilion);
  return pavilion;
}

function createLantern(parent, x, y, z, size = 1, index = 0) {
  const lantern = new THREE.Group();
  lantern.position.set(x, y, z);
  lantern.scale.setScalar(size);
  addCylinder(lantern, .045, .045, .35, [0, .28, 0], mats.gold, 8);
  const glow = addSphere(lantern, .25, [0, 0, 0], mats.glow, [.8, 1, .8]);
  addTorus(lantern, .25, .035, [0, -.19, 0], mats.vermilionDark, [Math.PI / 2, 0, 0]);
  addTorus(lantern, .25, .035, [0, .19, 0], mats.vermilionDark, [Math.PI / 2, 0, 0]);
  const light = new THREE.PointLight('#ffc56a', 1.25, 4.6, 2);
  light.position.set(0, 0, 0);
  lantern.add(light);
  animated.lights.push({ glow, light, phase: index * 1.7 + Math.random() * 2 });
  parent.add(lantern);
  return lantern;
}

function createBonsai(x, z, scale = 1) {
  const tree = new THREE.Group();
  tree.position.set(x, .62, z);
  tree.scale.setScalar(scale);
  addCylinder(tree, .13, .23, 1.65, [0, .8, 0], mats.earthDark, 9, [0, 0, .08]);
  addCylinder(tree, .06, .1, 1.15, [.22, 1.55, 0], mats.earthDark, 8, [0, 0, -.55]);
  const canopies = [[-.3, 2.05, .05, .85], [.3, 2.22, .06, .9], [0, 2.62, 0, .78], [-.7, 1.92, .08, .62]];
  canopies.forEach(([cx, cy, cz, size], i) => {
    addSphere(tree, size, [cx, cy, cz], i % 2 ? mats.moss : mats.mossDark, [1.15, .72, .95]);
  });
  world.add(tree);
  return tree;
}

function createBamboo(x, z, count = 5, scale = 1) {
  const grove = new THREE.Group();
  grove.position.set(x, .62, z);
  grove.scale.setScalar(scale);
  for (let i = 0; i < count; i++) {
    const lean = (Math.random() - .5) * .18;
    const height = 2.4 + Math.random() * 1.3;
    const stalk = addCylinder(grove, .055, .075, height, [(i - count / 2) * .22, height / 2, (Math.random() - .5) * .28], mats.mossDark, 8, [0, 0, lean]);
    for (let j = 1; j < 4; j++) addTorus(stalk, .063, .022, [0, -height / 2 + j * height / 4, 0], mats.moss, [Math.PI / 2, 0, 0]);
    for (let j = 0; j < 2; j++) {
      const leaf = addBox(grove, [.06, .5, .16], [(i - count / 2) * .22 + .14, height * (.55 + j * .17), (Math.random() - .5) * .2], mats.moss, { receive: false });
      leaf.rotation.set(.2, Math.random() * Math.PI, (Math.random() - .5) * .85);
    }
  }
  world.add(grove);
  return grove;
}

function createRockGarden() {
  const garden = new THREE.Group();
  garden.position.set(7.2, .64, -3.3);
  addBox(garden, [4.4, .08, 3.25], [0, .02, 0], mats.sand);
  for (let i = 0; i < 11; i++) {
    const rock = shadow(new THREE.Mesh(new THREE.DodecahedronGeometry(.28 + Math.random() * .42, 1), i % 3 === 0 ? mats.stone : mats.earth));
    rock.position.set((Math.random() - .5) * 3.6, .16 + Math.random() * .25, (Math.random() - .5) * 2.3);
    rock.scale.set(1.15, .62, .9);
    rock.rotation.set(Math.random(), Math.random(), Math.random());
    garden.add(rock);
  }
  for (let i = 0; i < 9; i++) {
    const line = new THREE.Mesh(new THREE.BoxGeometry(.055, .012, 2.4), transparentMat('#8d7854', .5));
    line.position.set(-1.6 + i * .4, .1, .05);
    line.rotation.y = .18;
    garden.add(line);
  }
  world.add(garden);
}

function createBoat(color, scale = 1) {
  const boat = new THREE.Group();
  boat.scale.setScalar(scale);
  const hull = addSphere(boat, .65, [0, 0, 0], mat(color, .55), [1.65, .35, .55]);
  hull.position.y = .04;
  addBox(boat, [1.7, .07, .08], [0, .14, 0], mats.roofLight);
  addCylinder(boat, .035, .045, 1.65, [0, .7, 0], mats.earthDark, 8);
  const sailShape = new THREE.Shape();
  sailShape.moveTo(0, 0); sailShape.lineTo(.72, .18); sailShape.lineTo(.08, 1.32); sailShape.closePath();
  const sail = new THREE.Mesh(new THREE.ShapeGeometry(sailShape), transparentMat('#f2e4bd', .88));
  sail.position.set(.02, .6, 0);
  sail.rotation.y = Math.PI / 2;
  boat.add(sail);
  return boat;
}

function createBoatRoute(cx, cz, rx, rz, phase, color) {
  const boat = createBoat(color, .65);
  boat.position.set(cx + Math.cos(phase) * rx, .72, cz + Math.sin(phase) * rz);
  world.add(boat);
  animated.boats.push({ boat, cx, cz, rx, rz, phase, speed: .18 + Math.random() * .06 });
  return boat;
}

function createPerson(bodyColor, hatColor, scale = 1) {
  const person = new THREE.Group();
  person.scale.setScalar(scale);
  const body = addCylinder(person, .2, .24, .52, [0, .36, 0], mat(bodyColor, .86), 8);
  const head = addSphere(person, .17, [0, .78, 0], mat('#d4a779', .95), [.95, 1.05, .95]);
  addSphere(person, .2, [0, .91, 0], mat(hatColor, .75), [1.1, .35, 1.1]);
  const leftArm = addCylinder(person, .045, .055, .42, [-.22, .41, 0], mat(bodyColor, .86), 8, [0, 0, -.55]);
  const rightArm = addCylinder(person, .045, .055, .42, [.22, .41, 0], mat(bodyColor, .86), 8, [0, 0, .55]);
  const leftLeg = addCylinder(person, .055, .065, .38, [-.1, .05, 0], mats.earthDark, 8);
  const rightLeg = addCylinder(person, .055, .065, .38, [.1, .05, 0], mats.earthDark, 8);
  person.userData.limbs = { body, leftArm, rightArm, leftLeg, rightLeg };
  return person;
}

function addWalker(path, speed, phase, colors, scale = 1) {
  const person = createPerson(colors[0], colors[1], scale);
  world.add(person);
  animated.walkers.push({ person, curve: new THREE.CatmullRomCurve3(path.map(([x, y, z]) => new THREE.Vector3(x, y, z)), true), speed, phase });
  return person;
}

function createSeatedPerson(x, z, bodyColor, rotation = 0) {
  const person = createPerson(bodyColor, palette.roof, .78);
  person.position.set(x, .68, z);
  person.rotation.y = rotation;
  person.rotation.x = -.34;
  world.add(person);
  return person;
}

function createCloud(x, y, z, scale = 1) {
  const cloud = new THREE.Group();
  cloud.position.set(x, y, z);
  cloud.scale.setScalar(scale);
  const cloudMat = transparentMat('#fff6d7', .19);
  [[0, 0, 0, .72], [.7, .06, .05, .55], [-.65, .02, .12, .48], [.2, .2, -.08, .46]].forEach(([cx, cy, cz, r]) => addSphere(cloud, r, [cx, cy, cz], cloudMat, [1.4, .55, .75]));
  world.add(cloud);
  animated.clouds.push({ cloud, speed: .012 + Math.random() * .008, startX: x });
  return cloud;
}

function createAtmosphere() {
  const particleGeometry = new THREE.BufferGeometry();
  const positions = [];
  for (let i = 0; i < 120; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = 2 + Math.random() * 12;
    positions.push(Math.cos(angle) * radius, .8 + Math.random() * 6, Math.sin(angle) * radius);
  }
  particleGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  const particles = new THREE.Points(particleGeometry, new THREE.PointsMaterial({ color: '#fff0bd', size: .055, transparent: true, opacity: .42, depthWrite: false }));
  world.add(particles);
  return particles;
}

makeBase();
createPond(-4.3, 3.0, 4.05, 2.22);
createPond(4.75, 2.9, 2.05, 1.45, mats.waterDeep);
createRibbon('river', [[-9, -4.7], [-8.2, -2.6], [-8.7, -.2], [-7.3, 2.1], [-8.1, 4.6]], 1.05, .625, mats.waterDeep);

createPavilion(0, -1.25, 1.0, true);
createPavilion(6.1, 3.6, .72, false);
createBridge(-4.35, 3.0, 5.8, 1.08);
createBridge(4.72, 2.9, 3.25, .88);

createStonePath([[-.2, .68, -4.8], [-.1, .68, -3.2], [-.05, .68, -1.9]], 9, .31);
createStonePath([[2.3, .68, -.9], [4.2, .68, .4], [5.9, .68, 2.1]], 14, .29);
createStonePath([[-.8, .68, 1.3], [-2.2, .68, 1.8], [-3.6, .68, 2.2]], 11, .27);

createBonsai(-7.3, -2.4, 1.05);
createBonsai(7.35, .3, .88);
createBonsai(-6.6, 5.25, .72);
createBamboo(8.7, -1.3, 7, .95);
createBamboo(-7.45, 3.85, 5, .72);
createRockGarden();

createBoatRoute(-4.3, 3.0, 3.05, 1.42, .3, palette.vermilion);
createBoatRoute(-4.3, 3.0, 2.45, 1.05, 3.4, palette.jadeDark);
createBoatRoute(4.75, 2.9, 1.42, .88, 2.0, palette.roof);

addWalker([[-4.9, .65, -3.8], [-2.8, .65, -2.7], [-1.7, .65, -.9], [-3.4, .65, -.1]], .055, .02, [palette.vermilion, palette.roofLight], .75);
addWalker([[1.2, .65, 1.1], [2.6, .65, 2.8], [4.55, .65, 4.0], [5.4, .65, 2.2]], .042, .4, [palette.jadeDark, palette.roof], .7);
addWalker([[-7.1, .65, 4.8], [-5.3, .65, 5.1], [-3.6, .65, 4.5], [-4.9, .65, 3.6]], .035, .73, [palette.roof, palette.vermilion], .68);
addWalker([[5.6, .65, -4.7], [7.5, .65, -4.4], [8.3, .65, -2.3], [6.9, .65, -1.8]], .048, .22, [palette.vermilionDark, palette.roofLight], .66);
createSeatedPerson(-1.1, -1.12, palette.jadeDark, .8);
createSeatedPerson(1.2, -.5, palette.vermilion, -1.1);

createCloud(-11, 7.8, -5, 1.8);
createCloud(8, 8.8, 3, 1.3);
const atmosphere = createAtmosphere();

const hemi = new THREE.HemisphereLight('#fff2c9', '#53664b', 2.2);
scene.add(hemi);
const sun = new THREE.DirectionalLight('#fff2cf', 3.5);
sun.position.set(-12, 24, 10);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -22; sun.shadow.camera.right = 22; sun.shadow.camera.top = 22; sun.shadow.camera.bottom = -22;
sun.shadow.bias = -.0005;
scene.add(sun);
const fill = new THREE.DirectionalLight('#91c5bc', .65);
fill.position.set(12, 8, -16);
scene.add(fill);

let nightMode = false;
let focusTween = null;
let elapsed = 0;
let toastTimer = null;

function showToast(text) {
  const toast = document.querySelector('#toast');
  toast.textContent = text;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

function toggleMood() {
  nightMode = !nightMode;
  const target = nightMode ? '#303d4a' : '#d9c79b';
  const fogTarget = nightMode ? '#303d4a' : '#d9c79b';
  scene.background.set(target);
  scene.fog.color.set(fogTarget);
  hemi.color.set(nightMode ? '#8cafd0' : '#fff2c9');
  hemi.groundColor.set(nightMode ? '#1f2d32' : '#53664b');
  hemi.intensity = nightMode ? 1.25 : 2.2;
  sun.color.set(nightMode ? '#a9c9e7' : '#fff2cf');
  sun.intensity = nightMode ? .55 : 3.5;
  fill.intensity = nightMode ? .35 : .65;
  renderer.toneMappingExposure = nightMode ? .82 : 1.12;
  document.querySelector('#moodToggle').textContent = nightMode ? '☾' : '☼';
  document.querySelector('#worldClock').textContent = nightMode ? 'BLUE HOUR · 21:16' : 'DAWN · 06:42';
  showToast(nightMode ? 'Blue hour settles over the pavilions.' : 'Morning light returns to the jadewater.');
}

function focusPavilion() {
  focusTween = {
    t: 0,
    fromPosition: camera.position.clone(),
    toPosition: new THREE.Vector3(13.2, 11.5, 16.8),
    fromTarget: controls.target.clone(),
    toTarget: new THREE.Vector3(0, 1.7, -1.2),
  };
  showToast('The Moon Pavilion is ready for tea.');
}

document.querySelector('#moodToggle').addEventListener('click', toggleMood);
document.querySelector('#focusButton').addEventListener('click', focusPavilion);

function updateWorld(dt) {
  elapsed += dt;
  animated.ripples.forEach((ripple, i) => {
    const phase = (elapsed * .2 + ripple.phase) % 1.4;
    const scale = .42 + phase * .72;
    ripple.mesh.scale.set(ripple.rx * scale, ripple.rz * scale, 1);
    ripple.mesh.material.opacity = Math.max(0, .24 * (1 - phase / 1.4));
  });
  animated.boats.forEach((item) => {
    item.phase += dt * item.speed;
    item.boat.position.set(item.cx + Math.cos(item.phase) * item.rx, .74 + Math.sin(item.phase * 2.1) * .045, item.cz + Math.sin(item.phase) * item.rz);
    item.boat.rotation.y = -item.phase + Math.PI / 2;
  });
  animated.walkers.forEach((item) => {
    const t = (elapsed * item.speed + item.phase) % 1;
    const point = item.curve.getPointAt(t);
    const tangent = item.curve.getTangentAt(t);
    item.person.position.copy(point);
    item.person.position.y = .64 + Math.sin(elapsed * 5 + item.phase * 8) * .025;
    item.person.rotation.y = Math.atan2(tangent.x, tangent.z);
    const swing = Math.sin(elapsed * 8 + item.phase * 12) * .48;
    item.person.userData.limbs.leftArm.rotation.z = -.55 + swing * .35;
    item.person.userData.limbs.rightArm.rotation.z = .55 - swing * .35;
    item.person.userData.limbs.leftLeg.rotation.z = swing * .18;
    item.person.userData.limbs.rightLeg.rotation.z = -swing * .18;
  });
  animated.lights.forEach((item) => {
    const flicker = .88 + Math.sin(elapsed * 3.2 + item.phase) * .12 + Math.sin(elapsed * 7.1 + item.phase) * .04;
    item.light.intensity = (nightMode ? 2.4 : 1.25) * flicker;
    item.glow.material.emissiveIntensity = (nightMode ? 2.2 : 1.5) * flicker;
  });
  animated.clouds.forEach((item) => {
    item.cloud.position.x = item.startX + Math.sin(elapsed * item.speed) * 2.5;
    item.cloud.position.y += Math.sin(elapsed * .25 + item.startX) * .0008;
  });
  const positions = atmosphere.geometry.attributes.position.array;
  for (let i = 1; i < positions.length; i += 3) {
    positions[i] += Math.sin(elapsed * .4 + i) * .0005;
  }
  atmosphere.geometry.attributes.position.needsUpdate = true;
  if (focusTween) {
    focusTween.t = Math.min(1, focusTween.t + dt * 1.8);
    const eased = 1 - Math.pow(1 - focusTween.t, 3);
    camera.position.lerpVectors(focusTween.fromPosition, focusTween.toPosition, eased);
    controls.target.lerpVectors(focusTween.fromTarget, focusTween.toTarget, eased);
    if (focusTween.t >= 1) focusTween = null;
  }
}

const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), .04);
  updateWorld(dt);
  controls.update();
  renderer.render(scene, camera);
}
animate();

function resize() {
  const aspect = window.innerWidth / window.innerHeight;
  const frustum = 11.3;
  camera.left = -frustum * aspect;
  camera.right = frustum * aspect;
  camera.top = frustum;
  camera.bottom = -frustum;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}
window.addEventListener('resize', resize);
resize();
