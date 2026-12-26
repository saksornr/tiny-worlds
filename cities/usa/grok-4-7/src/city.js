import * as THREE from 'three';
import { box, cyl, add } from './geo.js';
import { mulberry32, randRange, chance, pick } from './rng.js';
import { createTownhouse, createWarehouse, createMansion, createShop } from './buildings.js';
import {
  createCathedral,
  createCityHall,
  createIndependentPresbyterian,
  createForsythFountain,
  createTalmadgeBridge,
  createWavingGirl,
  createFactorsWalk,
  createStreetSign,
} from './landmarks.js';
import {
  createLiveOak,
  createPalm,
  createAzalea,
  createHedge,
  createLamp,
  createBench,
} from './nature.js';
import { createRiver } from './river.js';
import {
  createPerson,
  createCarriage,
  createTrolley,
  createCar,
  createRiverboat,
  createPathWalker,
  createMusician,
  createCat,
} from './life.js';

function makePlaque() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#c4a05a';
  ctx.fillRect(0, 0, 512, 128);
  ctx.strokeStyle = '#6a4e22';
  ctx.lineWidth = 10;
  ctx.strokeRect(8, 8, 496, 112);
  ctx.fillStyle = '#2a1c10';
  ctx.font = 'bold 54px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('SAVANNAH', 256, 68);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.35, metalness: 0.55 });
  const g = new THREE.Group();
  const plate = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.12, 1.8), mat);
  plate.castShadow = true;
  plate.receiveShadow = true;
  g.add(plate);
  return g;
}

const SQUARES = [
  { name: 'Johnson Square', x: 0, z: -8 },
  { name: 'Wright Square', x: 0, z: 0 },
  { name: 'Chippewa Square', x: 0, z: 8 },
  { name: 'Madison Square', x: 0, z: 16 },
  { name: 'Monterey Square', x: 0, z: 24 },
];

function occupy(map, x, z, r = 2.4) {
  map.push({ x, z, r });
}

function blocked(map, x, z) {
  return map.some((b) => (b.x - x) ** 2 + (b.z - z) ** 2 < b.r ** 2);
}

export function buildCity(mats) {
  const rand = mulberry32(1776);
  const root = new THREE.Group();
  root.name = 'Savannah';

  const trees = [];
  const lamps = [];
  const walkers = [];
  const vehicles = [];
  const idlePeople = [];
  const extras = [];

  const occupied = [];
  SQUARES.forEach((s) => occupy(occupied, s.x, s.z, 4.2));
  occupy(occupied, 0, 33, 8);
  occupy(occupied, 18.5, 4.5, 5);
  occupy(occupied, 0, -17.2, 5);
  occupy(occupied, -7.5, 16.2, 4);
  occupy(occupied, 0, -21.5, 3);

  // Diorama table and wooden base
  const table = box(128, 1.4, 118, mats.table, 0, -2.05, 0);
  table.receiveShadow = true;
  add(root, table);
  const base = box(94, 1.35, 86, mats.wood, 0, -0.72, 1);
  add(root, base);
  const rimH = 0.34;
  const rimY = 0.08;
  add(root, box(95.4, rimH, 1.3, mats.woodDark, 0, rimY, 44.05));
  add(root, box(95.4, rimH, 1.3, mats.woodDark, 0, rimY, -42.05));
  add(root, box(1.3, rimH, 87.4, mats.woodDark, 47.05, rimY, 1));
  add(root, box(1.3, rimH, 87.4, mats.woodDark, -47.05, rimY, 1));

  const plaque = makePlaque();
  plaque.position.set(0, 0.18, 42.4);
  add(root, plaque);

  // Ground
  const land = box(88, 0.18, 62, mats.grass, 0, 0.02, 8);
  add(root, land);
  const riverBank = box(88, 0.22, 4.2, mats.sand, 0, 0.04, -22.4);
  add(root, riverBank);

  const river = createRiver(92, 18);
  river.position.set(0, -0.02, -29.4);
  add(root, river);

  // Streets: north-south
  const ns = [-24, -12, 0, 12, 24];
  ns.forEach((x) => {
    add(root, box(3.1, 0.08, 56, mats.cobble, x, 0.1, 6));
    add(root, box(0.7, 0.09, 56, mats.sidewalk, x - 1.85, 0.11, 6));
    add(root, box(0.7, 0.09, 56, mats.sidewalk, x + 1.85, 0.11, 6));
  });
  // Streets: east-west
  const ew = [-16, -8, 0, 8, 16, 24, 31];
  ew.forEach((z) => {
    add(root, box(58, 0.08, 3.1, mats.cobble, 0, 0.1, z));
    add(root, box(58, 0.09, 0.7, mats.sidewalk, 0, 0.11, z - 1.85));
    add(root, box(58, 0.09, 0.7, mats.sidewalk, 0, 0.11, z + 1.85));
  });
  // River Street
  add(root, box(70, 0.09, 3.4, mats.cobble, 0, 0.11, -20.2));
  add(root, box(70, 0.1, 0.8, mats.sidewalk, 0, 0.12, -18.4));

  // Squares
  SQUARES.forEach((sq) => {
    add(root, box(6.4, 0.1, 6.4, mats.lawnDark, sq.x, 0.12, sq.z));
    const h1 = createHedge(mats, 6.5, 0.22);
    h1.position.set(sq.x, 0.12, sq.z - 3.15);
    add(root, h1);
    const h2 = createHedge(mats, 6.5, 0.22);
    h2.position.set(sq.x, 0.12, sq.z + 3.15);
    add(root, h2);
    const h3 = createHedge(mats, 0.22, 6.5);
    h3.position.set(sq.x - 3.15, 0.12, sq.z);
    add(root, h3);
    const h4 = createHedge(mats, 0.22, 6.5);
    h4.position.set(sq.x + 3.15, 0.12, sq.z);
    add(root, h4);

    for (let i = 0; i < 4; i++) {
      const oak = createLiveOak(mats, rand, 0.95 + rand() * 0.2);
      const ang = (i / 4) * Math.PI * 2 + 0.4;
      oak.position.set(sq.x + Math.cos(ang) * 1.7, 0.12, sq.z + Math.sin(ang) * 1.7);
      add(root, oak);
      trees.push(oak);
    }
    for (let i = 0; i < 6; i++) {
      const bush = createAzalea(mats, rand);
      bush.position.set(sq.x + randRange(rand, -2.4, 2.4), 0.12, sq.z + randRange(rand, -2.4, 2.4));
      add(root, bush);
    }
    const benchA = createBench(mats);
    benchA.position.set(sq.x - 1.4, 0.12, sq.z + 2.2);
    add(root, benchA);
    const benchB = createBench(mats);
    benchB.position.set(sq.x + 1.5, 0.12, sq.z - 2.1);
    benchB.rotation.y = Math.PI;
    add(root, benchB);

    const sitter = createPerson(mats, rand, 'sit');
    sitter.position.set(sq.x - 1.4, 0.18, sq.z + 2.15);
    add(root, sitter);
    idlePeople.push(sitter);

    const talkA = createPerson(mats, rand, 'talk');
    talkA.position.set(sq.x + 0.4, 0.12, sq.z + 0.3);
    add(root, talkA);
    idlePeople.push(talkA);
    const talkB = createPerson(mats, rand, 'talk');
    talkB.position.set(sq.x + 0.85, 0.12, sq.z + 0.15);
    talkB.rotation.y = -2.2;
    add(root, talkB);
    idlePeople.push(talkB);
  });

  // Forsyth Park
  add(root, box(18, 0.1, 12, mats.lawnDark, 0, 0.12, 34));
  const fountain = createForsythFountain(mats);
  fountain.position.set(0, 0.12, 34);
  add(root, fountain);
  for (let i = 0; i < 10; i++) {
    const oak = createLiveOak(mats, rand, 1.15 + rand() * 0.25);
    const side = i < 5 ? -6.4 : 6.4;
    oak.position.set(side, 0.12, 29.5 + (i % 5) * 2.1);
    add(root, oak);
    trees.push(oak);
  }
  for (let i = 0; i < 4; i++) {
    const oak = createLiveOak(mats, rand, 0.95);
    oak.position.set(-8.5 + i * 5.6, 0.12, 39.6);
    add(root, oak);
    trees.push(oak);
  }
  for (let i = 0; i < 14; i++) {
    const bush = createAzalea(mats, rand);
    bush.position.set(randRange(rand, -7.5, 7.5), 0.12, randRange(rand, 29.5, 38.5));
    if (Math.hypot(bush.position.x, bush.position.z - 34) < 3) continue;
    add(root, bush);
  }
  const parkBench = createBench(mats);
  parkBench.position.set(-3.2, 0.12, 31.2);
  add(root, parkBench);
  const parkSitter = createPerson(mats, rand, 'sit');
  parkSitter.position.set(-3.2, 0.18, 31.15);
  add(root, parkSitter);
  idlePeople.push(parkSitter);

  // Landmarks
  const hall = createCityHall(mats);
  hall.position.set(0, 0.12, -17.4);
  hall.rotation.y = Math.PI;
  add(root, hall);

  const cathedral = createCathedral(mats);
  cathedral.position.set(18.6, 0.12, 4.2);
  cathedral.rotation.y = -Math.PI / 2;
  add(root, cathedral);

  const ipc = createIndependentPresbyterian(mats);
  ipc.position.set(-7.6, 0.12, 16.4);
  ipc.rotation.y = Math.PI / 2;
  add(root, ipc);

  const waving = createWavingGirl(mats);
  waving.position.set(10.5, 0.12, -22.6);
  add(root, waving);

  const bridge = createTalmadgeBridge(mats);
  bridge.position.set(-34, 0.1, -30);
  add(root, bridge);

  // Riverfront warehouses and Factors Walk
  for (let i = 0; i < 8; i++) {
    const wh = createWarehouse(mats, rand, 6.2, 3.2, 3.2 + (i % 3) * 0.25);
    wh.position.set(-26 + i * 7.2, 0.12, -23.4);
    add(root, wh);
    const walk = createFactorsWalk(mats);
    walk.position.set(-26 + i * 7.2, 0.12, -21.5);
    add(root, walk);
  }
  for (let i = 0; i < 5; i++) {
    const palm = createPalm(mats, rand, 0.9);
    palm.position.set(-20 + i * 9, 0.12, -21.8);
    add(root, palm);
    trees.push(palm);
  }

  // Cotton bales
  for (let i = 0; i < 7; i++) {
    const bale = box(0.55, 0.38, 0.4, mats.cream, -18 + i * 1.1, 0.32, -21.2);
    add(root, bale);
  }

  // Blocks of townhouses
  const lots = [];
  for (const x of [-18, -6, 6, 18]) {
    for (const z of [-12, -4, 4, 12, 20, 27]) {
      lots.push({ x, z });
    }
  }
  lots.forEach((lot) => {
    if (blocked(occupied, lot.x, lot.z)) return;
    const count = 2 + Math.floor(rand() * 2);
    for (let i = 0; i < count; i++) {
      const maker = chance(rand, 0.12) ? createMansion : chance(rand, 0.22) ? createShop : createTownhouse;
      const b = maker(mats, rand);
      const ox = (i - (count - 1) / 2) * 2.35;
      b.position.set(lot.x + ox, 0.12, lot.z);
      if (lot.x < 0) b.rotation.y = Math.PI / 2;
      else b.rotation.y = -Math.PI / 2;
      if (Math.abs(lot.z) % 8 === 4) b.rotation.y += Math.PI;
      add(root, b);
    }
    if (chance(rand, 0.7)) {
      const oak = createLiveOak(mats, rand, 0.8 + rand() * 0.2);
      oak.position.set(lot.x + randRange(rand, -1.5, 1.5), 0.12, lot.z + 2.4);
      add(root, oak);
      trees.push(oak);
    }
  });

  // Extra street trees
  for (let i = 0; i < 18; i++) {
    const oak = createLiveOak(mats, rand, 0.85 + rand() * 0.25);
    const x = pick(rand, [-24, -12, 12, 24]) + (rand() > 0.5 ? 2.3 : -2.3);
    const z = randRange(rand, -14, 28);
    if (blocked(occupied, x, z)) continue;
    oak.position.set(x, 0.12, z);
    add(root, oak);
    trees.push(oak);
  }

  // Lamps
  const lampSpots = [];
  SQUARES.forEach((sq) => {
    lampSpots.push([sq.x - 3.4, sq.z - 3.4], [sq.x + 3.4, sq.z + 3.4]);
  });
  lampSpots.push([-4, -20], [4, -20], [0, 31], [-6, 34], [6, 34], [16, -20], [-16, -20], [-8, -18.6], [8, -18.6], [0, -4], [0, 12]);
  lampSpots.forEach(([x, z], i) => {
    const lamp = createLamp(mats);
    lamp.position.set(x, 0.12, z);
    add(root, lamp);
    lamps.push(lamp);
    if (i > 11) lamp.userData.light.intensity = 0;
  });

  // Signs
  const signs = [
    ['BULL ST', 2.3, -16.2],
    ['RIVER ST', 8, -18.6],
    ['BAY ST', -10, -14.4],
    ['PARK', 2.4, 30.4],
  ];
  signs.forEach(([label, x, z]) => {
    const sign = createStreetSign(label);
    sign.position.set(x, 0.12, z);
    add(root, sign);
  });

  // Musician, cat, wedding-ish gathering
  const musician = createMusician(mats, rand);
  musician.position.set(1.6, 0.12, 8.8);
  add(root, musician);
  extras.push(musician);

  const cat = createCat(mats);
  cat.position.set(-5.4, 0.2, -3.2);
  add(root, cat);
  extras.push(cat);

  const bride = createPerson(mats, rand, 'talk');
  bride.position.set(-0.4, 0.12, 24.4);
  add(root, bride);
  idlePeople.push(bride);
  const groom = createPerson(mats, rand, 'talk');
  groom.position.set(0.2, 0.12, 24.5);
  add(root, groom);
  idlePeople.push(groom);

  // Walking inhabitants along sidewalks
  const walkPaths = [
    [new THREE.Vector3(-2.2, 0.12, -15), new THREE.Vector3(-2.2, 0.12, 28), new THREE.Vector3(2.2, 0.12, 28), new THREE.Vector3(2.2, 0.12, -15)],
    [new THREE.Vector3(-22, 0.12, -18.4), new THREE.Vector3(22, 0.12, -18.4), new THREE.Vector3(22, 0.12, -19.4), new THREE.Vector3(-22, 0.12, -19.4)],
    [new THREE.Vector3(-10, 0.12, 8.9), new THREE.Vector3(10, 0.12, 8.9), new THREE.Vector3(10, 0.12, 7.1), new THREE.Vector3(-10, 0.12, 7.1)],
    [new THREE.Vector3(-5.5, 0.12, 30), new THREE.Vector3(5.5, 0.12, 30), new THREE.Vector3(5.5, 0.12, 38), new THREE.Vector3(-5.5, 0.12, 38)],
  ];
  walkPaths.forEach((path, pi) => {
    const n = pi === 0 ? 7 : 4;
    for (let i = 0; i < n; i++) {
      const person = createPerson(mats, rand, 'walk');
      add(root, person);
      const walker = createPathWalker(person, path, 0.7 + rand() * 0.5);
      walker.dist = i * 4.2;
      walkers.push(walker);
    }
  });

  // Vehicles
  const carriagePath = [
    new THREE.Vector3(-11.2, 0.14, -15.2),
    new THREE.Vector3(-11.2, 0.14, 23.2),
    new THREE.Vector3(11.2, 0.14, 23.2),
    new THREE.Vector3(11.2, 0.14, -15.2),
  ];
  for (let i = 0; i < 3; i++) {
    const carriage = createCarriage(mats, rand);
    carriage.scale.setScalar(1.25);
    add(root, carriage);
    vehicles.push({
      mesh: carriage,
      points: carriagePath,
      speed: 1.5 + i * 0.15,
      dist: i * 18,
      kind: 'carriage',
    });
  }

  const trolleyPath = [
    new THREE.Vector3(-28, 0.14, -20.2),
    new THREE.Vector3(28, 0.14, -20.2),
    new THREE.Vector3(28, 0.14, -19.4),
    new THREE.Vector3(-28, 0.14, -19.4),
  ];
  const trolley = createTrolley(mats);
  trolley.scale.setScalar(1.2);
  add(root, trolley);
  vehicles.push({ mesh: trolley, points: trolleyPath, speed: 2.4, dist: 0, kind: 'trolley' });

  const carPathA = [
    new THREE.Vector3(-26, 0.14, -16),
    new THREE.Vector3(26, 0.14, -16),
    new THREE.Vector3(26, 0.14, -15.2),
    new THREE.Vector3(-26, 0.14, -15.2),
  ];
  for (let i = 0; i < 3; i++) {
    const car = createCar(mats, rand);
    car.scale.setScalar(1.2);
    add(root, car);
    vehicles.push({ mesh: car, points: carPathA, speed: 3.2 + i * 0.3, dist: i * 14, kind: 'car' });
  }

  const boatPath = [
    new THREE.Vector3(-30, 0.02, -30.5),
    new THREE.Vector3(30, 0.02, -30.5),
    new THREE.Vector3(30, 0.02, -32.2),
    new THREE.Vector3(-30, 0.02, -32.2),
  ];
  const boat = createRiverboat(mats);
  boat.scale.setScalar(1.35);
  add(root, boat);
  vehicles.push({ mesh: boat, points: boatPath, speed: 1.8, dist: 8, kind: 'boat' });

  const boat2 = createRiverboat(mats);
  boat2.scale.setScalar(0.75);
  add(root, boat2);
  vehicles.push({ mesh: boat2, points: boatPath, speed: 1.35, dist: 40, kind: 'boat' });

  return {
    root,
    river,
    trees,
    lamps,
    walkers,
    vehicles,
    idlePeople,
    extras,
    fountain,
    landmarks: {
      overview: { pos: [32, 20, 34], target: [0, 1.6, -2] },
      river: { pos: [16, 9, -11], target: [0, 1.6, -22] },
      cathedral: { pos: [8, 8.5, 12], target: [18.6, 4.4, 4.2] },
      forsyth: { pos: [9, 12, 45], target: [0, 1.4, 34] },
      hall: { pos: [10, 8, -8], target: [0, 2.8, -17.4] },
      squares: { pos: [10, 8, 10], target: [0, 1.4, 0] },
    },
  };
}
