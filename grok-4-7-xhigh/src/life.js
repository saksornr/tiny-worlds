import * as THREE from 'three';
import { mesh } from './architecture.js';
import { CANAL, POND, WORLD, groundHeight, walkable } from './layout.js';
import { mulberry32 } from './noise.js';

const ROBES = [0xb4332a, 0x2c4c7c, 0x2f6b57, 0xc9a15b, 0x6b3a6b, 0xe8d7b0, 0x3d4f6f, 0x8c3b2a];

export function createPerson(mats, options = {}) {
  const robeColor = options.robe ?? 0xb4332a;
  const g = new THREE.Group();
  const robeMat = new THREE.MeshStandardMaterial({ color: robeColor, roughness: 0.58 });
  const sashMat = new THREE.MeshStandardMaterial({ color: 0xc9a15b, roughness: 0.45, metalness: 0.2 });
  const robe = mesh(new THREE.CylinderGeometry(0.1, 0.2, 0.42, 10), robeMat);
  robe.position.y = 0.28;
  const hem = mesh(new THREE.TorusGeometry(0.19, 0.018, 6, 14), robeMat);
  hem.rotation.x = Math.PI / 2;
  hem.position.y = 0.08;
  const torso = mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.18, 10), robeMat);
  torso.position.y = 0.52;
  const sash = mesh(new THREE.TorusGeometry(0.105, 0.016, 6, 12), sashMat);
  sash.rotation.x = Math.PI / 2;
  sash.position.y = 0.44;
  const collar = mesh(new THREE.TorusGeometry(0.055, 0.012, 6, 10), mats.cream);
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 0.6;
  const head = mesh(new THREE.SphereGeometry(0.078, 12, 10), mats.skin);
  head.position.y = 0.67;
  const hair = mesh(new THREE.SphereGeometry(0.08, 10, 8), mats.hair);
  hair.position.y = 0.71;
  hair.scale.y = 0.68;
  const bun = mesh(new THREE.SphereGeometry(0.038, 8, 6), mats.hair);
  bun.position.set(0, 0.78, -0.02);
  const pin = mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.1, 5), mats.gold, false, false);
  pin.rotation.z = Math.PI / 2;
  pin.position.set(0, 0.79, -0.02);
  g.add(robe, hem, torso, sash, collar, head, hair, bun, pin);

  for (const side of [-1, 1]) {
    const eye = mesh(new THREE.SphereGeometry(0.011, 6, 4), mats.ink, false, false);
    eye.position.set(side * 0.026, 0.68, 0.07);
    g.add(eye);
  }

  const armL = new THREE.Group();
  const armR = new THREE.Group();
  const sleeveL = mesh(new THREE.CylinderGeometry(0.045, 0.07, 0.26, 8), robeMat);
  const sleeveR = sleeveL.clone();
  sleeveL.position.y = -0.12;
  sleeveR.position.y = -0.12;
  const handL = mesh(new THREE.SphereGeometry(0.028, 7, 6), mats.skin);
  const handR = handL.clone();
  handL.position.y = -0.26;
  handR.position.y = -0.26;
  armL.add(sleeveL, handL);
  armR.add(sleeveR, handR);
  armL.position.set(-0.12, 0.54, 0);
  armR.position.set(0.12, 0.54, 0);
  g.add(armL, armR);

  const legL = mesh(new THREE.CylinderGeometry(0.032, 0.038, 0.16, 6), mats.ink);
  const legR = legL.clone();
  const shoeL = mesh(new THREE.BoxGeometry(0.05, 0.03, 0.09), mats.darkWood);
  const shoeR = shoeL.clone();
  legL.position.set(-0.048, 0.09, 0);
  legR.position.set(0.048, 0.09, 0);
  shoeL.position.set(-0.048, 0.02, 0.02);
  shoeR.position.set(0.048, 0.02, 0.02);
  g.add(legL, legR, shoeL, shoeR);

  if (options.hat) {
    const brim = mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.018, 12), mats.darkWood);
    brim.position.y = 0.76;
    const crown = mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.08, 10), mats.darkWood);
    crown.position.y = 0.81;
    g.add(brim, crown);
  }
  if (options.fan) {
    const fan = mesh(new THREE.CircleGeometry(0.09, 12, 0, Math.PI), mats.silk, false, false);
    fan.position.set(0, -0.24, 0.04);
    armR.add(fan);
  }
  if (options.rod) {
    const rod = mesh(new THREE.CylinderGeometry(0.007, 0.012, 0.82, 5), mats.wood, false, false);
    rod.position.set(0.02, -0.18, 0.32);
    rod.rotation.x = 0.95;
    const line = mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.35, 4), mats.cream, false, false);
    line.position.set(0.02, -0.42, 0.62);
    armR.add(rod, line);
  }
  if (options.tray) {
    const tray = mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.016, 12), mats.darkWood);
    tray.position.set(0, 0.43, 0.18);
    g.add(tray);
    const cup = mesh(new THREE.CylinderGeometry(0.026, 0.02, 0.042, 8), mats.cream);
    cup.position.set(-0.03, 0.46, 0.18);
    const pot = mesh(new THREE.SphereGeometry(0.035, 8, 6), mats.cream);
    pot.position.set(0.04, 0.47, 0.18);
    g.add(cup, pot);
  }

  g.userData.armL = armL;
  g.userData.armR = armR;
  g.userData.legL = legL;
  g.userData.legR = legR;
  g.scale.setScalar(options.scale ?? 1.48);
  return g;
}

function poseWalk(person, t, speed = 1) {
  const s = Math.sin(t * 8 * speed);
  person.userData.armL.rotation.x = s * 0.55;
  person.userData.armR.rotation.x = -s * 0.55;
  person.userData.legL.rotation.x = -s * 0.5;
  person.userData.legR.rotation.x = s * 0.5;
  person.position.y += Math.abs(s) * 0.015;
}

function poseIdle(person, t) {
  person.userData.armL.rotation.x = Math.sin(t * 1.4) * 0.08;
  person.userData.armR.rotation.x = Math.sin(t * 1.4 + 1) * 0.08;
  person.userData.legL.rotation.x = 0;
  person.userData.legR.rotation.x = 0;
}

function poseSit(person) {
  person.userData.legL.rotation.x = -1.2;
  person.userData.legR.rotation.x = -1.2;
  person.userData.armL.rotation.x = -0.4;
  person.userData.armR.rotation.x = -0.5;
}

function poseFish(person, t) {
  poseSit(person);
  person.userData.armR.rotation.x = -0.9 + Math.sin(t * 1.2) * 0.08;
}

function poseSweep(person, t) {
  const s = Math.sin(t * 3.2);
  person.userData.armL.rotation.x = -0.8 + s * 0.3;
  person.userData.armR.rotation.x = -0.8 + s * 0.3;
}

export function createBoat(mats, canopy = true) {
  const g = new THREE.Group();
  const hullShape = new THREE.Shape();
  hullShape.moveTo(-0.95, 0);
  hullShape.quadraticCurveTo(-0.7, 0.26, -0.1, 0.3);
  hullShape.quadraticCurveTo(0.55, 0.28, 1.05, 0.02);
  hullShape.quadraticCurveTo(0.55, -0.16, -0.1, -0.18);
  hullShape.quadraticCurveTo(-0.7, -0.16, -0.95, 0);
  const hullGeo = new THREE.ExtrudeGeometry(hullShape, {
    depth: 0.16,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.03,
    bevelSegments: 2
  });
  hullGeo.rotateX(-Math.PI / 2);
  const hull = mesh(hullGeo, mats.darkWood);
  hull.position.y = 0.02;
  g.add(hull);

  const gunwale = mesh(new THREE.TorusGeometry(0.42, 0.025, 6, 16, Math.PI), mats.wood);
  gunwale.rotation.set(Math.PI / 2, 0, Math.PI / 2);
  gunwale.position.set(-0.05, 0.16, 0);
  gunwale.scale.set(1.8, 0.55, 1);
  g.add(gunwale);

  const bow = mesh(new THREE.ConeGeometry(0.11, 0.32, 8), mats.vermillion);
  bow.rotation.z = -Math.PI / 2;
  bow.position.set(1.1, 0.13, 0);
  g.add(bow);
  const stern = mesh(new THREE.BoxGeometry(0.08, 0.16, 0.22), mats.vermillion);
  stern.position.set(-0.92, 0.16, 0);
  g.add(stern);

  if (canopy) {
    for (const x of [-0.22, 0.28]) {
      for (const z of [-0.2, 0.2]) {
        const pole = mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.5, 6), mats.wood);
        pole.position.set(x, 0.4, z);
        g.add(pole);
      }
    }
    const roof = mesh(new THREE.BoxGeometry(0.74, 0.035, 0.54), mats.silk);
    roof.position.set(0.04, 0.64, 0);
    const ridge = mesh(new THREE.BoxGeometry(0.76, 0.03, 0.06), mats.vermillion);
    ridge.position.set(0.04, 0.68, 0);
    g.add(roof, ridge);
    const lan = mesh(new THREE.SphereGeometry(0.06, 8, 6), mats.lanternPaper, false, false);
    lan.position.set(0.04, 0.52, 0);
    g.add(lan);
  }

  const boatman = createPerson(mats, { robe: 0x2c4c7c, hat: true, scale: 1.12 });
  boatman.position.set(-0.18, 0.16, 0);
  g.add(boatman);
  g.userData.boatman = boatman;

  if (canopy) {
    const passenger = createPerson(mats, { robe: 0xc9a15b, fan: true, scale: 1.05 });
    passenger.position.set(0.22, 0.16, 0.02);
    passenger.rotation.y = 0.4;
    g.add(passenger);
    g.userData.passenger = passenger;
  }

  const oar = mesh(new THREE.CylinderGeometry(0.015, 0.02, 0.85, 6), mats.wood);
  oar.position.set(-0.38, 0.22, 0.4);
  oar.rotation.z = 0.7;
  const blade = mesh(new THREE.BoxGeometry(0.04, 0.22, 0.12), mats.wood);
  blade.position.set(-0.38, -0.18, 0.4);
  g.add(oar, blade);
  g.userData.oar = oar;
  return g;
}

export function createLife(mats, scene) {
  const rand = mulberry32(99);
  const people = [];
  const boats = [];

  const pathA = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-2.4, 0, 1.8),
    new THREE.Vector3(-4.8, 0, 0.4),
    new THREE.Vector3(-6.6, 0, -1.6),
    new THREE.Vector3(-4.2, 0, -3.6),
    new THREE.Vector3(-1.2, 0, -3.8),
    new THREE.Vector3(1.6, 0, -3.2),
    new THREE.Vector3(3.8, 0, -1.4),
    new THREE.Vector3(3.2, 0, 1.2),
    new THREE.Vector3(1.4, 0, 2.4),
    new THREE.Vector3(-0.6, 0, 2.2)
  ], true);

  const pathB = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-8.2, 0, 1.6),
    new THREE.Vector3(-10.4, 0, -1.4),
    new THREE.Vector3(-8.6, 0, -4.8),
    new THREE.Vector3(-5.4, 0, -7.2),
    new THREE.Vector3(-2.2, 0, -8.4),
    new THREE.Vector3(1.8, 0, -8.0),
    new THREE.Vector3(5.2, 0, -6.2),
    new THREE.Vector3(7.4, 0, -3.4)
  ]);

  const walkers = [
    { curve: pathA, t: 0.02, speed: 0.035, robe: ROBES[0], hat: false },
    { curve: pathA, t: 0.28, speed: 0.03, robe: ROBES[1], hat: true },
    { curve: pathA, t: 0.55, speed: 0.032, robe: ROBES[2], fan: true },
    { curve: pathA, t: 0.78, speed: 0.028, robe: ROBES[5], tray: true },
    { curve: pathB, t: 0.1, speed: 0.04, robe: ROBES[3], hat: true },
    { curve: pathB, t: 0.45, speed: 0.033, robe: ROBES[4] },
    { curve: pathB, t: 0.8, speed: 0.036, robe: ROBES[6], fan: true },
    { curve: pathA, t: 0.4, speed: 0.026, robe: ROBES[7], hat: true },
    { curve: pathB, t: 0.62, speed: 0.031, robe: ROBES[0], tray: true }
  ];

  for (const w of walkers) {
    const person = createPerson(mats, w);
    person.userData.kind = 'walk';
    person.userData.curve = w.curve;
    person.userData.t = w.t;
    person.userData.speed = w.speed;
    person.userData.dir = 1;
    scene.add(person);
    people.push(person);
  }

  const sitters = [
    { x: -1.3, z: 3.15, ry: 0.4, robe: ROBES[1], kind: 'sit' },
    { x: 1.8, z: 3.0, ry: -0.5, robe: ROBES[0], kind: 'fish', rod: true, hat: true },
    { x: -7.0, z: -1.3, ry: 1.2, robe: ROBES[2], kind: 'sit' },
    { x: 6.4, z: 1.5, ry: -2.2, robe: ROBES[5], kind: 'sit', fan: true },
    { x: 0.2, z: -0.4, ry: 0.2, robe: ROBES[3], kind: 'idle' },
    { x: -3.4, z: -2.2, ry: 2.4, robe: ROBES[7], kind: 'sweep' },
    { x: 4.6, z: 7.6, ry: -2.6, robe: ROBES[4], kind: 'fish', rod: true },
    { x: -8.6, z: 3.5, ry: 0.8, robe: ROBES[6], kind: 'sit' },
    { x: 6.7, z: 0.55, ry: 0.2, robe: ROBES[3], kind: 'sit', fan: true },
    { x: -3.2, z: -6.3, ry: 0.4, robe: ROBES[1], kind: 'idle' },
    { x: 1.7, z: -8.2, ry: 3.0, robe: ROBES[5], kind: 'sit' }
  ];

  for (const s of sitters) {
    const person = createPerson(mats, s);
    const y = groundHeight(s.x, s.z);
    person.position.set(s.x, y, s.z);
    person.rotation.y = s.ry;
    person.userData.kind = s.kind;
    if (s.kind === 'sit' || s.kind === 'fish') person.position.y -= 0.08;
    scene.add(person);
    people.push(person);
  }

  const canalCurve = new THREE.CatmullRomCurve3(CANAL.map((p) => new THREE.Vector3(p.x, WORLD.waterY + 0.02, p.z)));
  const pondCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(POND.x + 3.2, WORLD.waterY + 0.02, POND.z),
    new THREE.Vector3(POND.x, WORLD.waterY + 0.02, POND.z + 2.4),
    new THREE.Vector3(POND.x - 3.1, WORLD.waterY + 0.02, POND.z + 0.2),
    new THREE.Vector3(POND.x - 0.4, WORLD.waterY + 0.02, POND.z - 2.3)
  ], true);

  const boatDefs = [
    { curve: pondCurve, t: 0.1, speed: 0.03, canopy: true },
    { curve: pondCurve, t: 0.62, speed: 0.024, canopy: false },
    { curve: canalCurve, t: 0.2, speed: 0.035, canopy: true, pingpong: true }
  ];
  for (const b of boatDefs) {
    const boat = createBoat(mats, b.canopy);
    boat.userData.curve = b.curve;
    boat.userData.t = b.t;
    boat.userData.speed = b.speed;
    boat.userData.dir = 1;
    boat.userData.pingpong = !!b.pingpong;
    scene.add(boat);
    boats.push(boat);
  }

  const petals = createPetalField(mats);
  scene.add(petals.points);
  const fireflies = createFireflies();
  scene.add(fireflies.points);
  const clouds = createClouds(mats);
  scene.add(clouds.group);
  const birds = createBirds();
  scene.add(birds.group);
  const smoke = createSmoke();
  smoke.points.position.set(0.15, 0.7, -1.0);
  scene.add(smoke.points);
  const cranes = createCranes();
  scene.add(cranes.group);

  return { people, boats, petals, fireflies, clouds, birds, smoke, cranes, pathA, pathB };
}

function createPetalField(mats) {
  const count = 180;
  const positions = new Float32Array(count * 3);
  const phases = [];
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 28;
    positions[i * 3 + 1] = 1 + Math.random() * 8;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 28;
    phases.push(Math.random() * 10);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    map: mats.petalMap,
    color: 0xf4c2cc,
    size: 0.18,
    transparent: true,
    depthWrite: false,
    opacity: 0.9
  });
  const points = new THREE.Points(geo, mat);
  return { points, phases, count };
}

function createFireflies() {
  const count = 80;
  const positions = new Float32Array(count * 3);
  const phases = [];
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 24;
    positions[i * 3 + 1] = 0.4 + Math.random() * 2.4;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 24;
    phases.push(Math.random() * 10);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color: 0xd6ff8a,
    size: 0.09,
    transparent: true,
    depthWrite: false,
    opacity: 0
  });
  return { points: new THREE.Points(geo, mat), phases, count };
}

function createClouds(mats) {
  const group = new THREE.Group();
  const clouds = [];
  for (let i = 0; i < 7; i++) {
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: mats.cloudMap,
      transparent: true,
      depthWrite: false,
      opacity: 0.55
    }));
    sprite.scale.set(8 + Math.random() * 5, 3.2 + Math.random() * 1.5, 1);
    sprite.position.set(-18 + i * 6, 11 + (i % 3), -16 + (i % 2) * 4);
    group.add(sprite);
    clouds.push(sprite);
  }
  return { group, clouds };
}

function createBirds() {
  const group = new THREE.Group();
  const birds = [];
  for (let i = 0; i < 5; i++) {
    const bird = new THREE.Group();
    const body = new THREE.Mesh(
      new THREE.SphereGeometry(0.06, 6, 4),
      new THREE.MeshStandardMaterial({ color: 0x2a2420 })
    );
    const wingL = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.01, 0.06),
      new THREE.MeshStandardMaterial({ color: 0x3a322c, side: THREE.DoubleSide })
    );
    const wingR = wingL.clone();
    wingL.position.x = -0.1;
    wingR.position.x = 0.1;
    bird.add(body, wingL, wingR);
    bird.userData.wingL = wingL;
    bird.userData.wingR = wingR;
    bird.userData.phase = i * 1.3;
    bird.userData.radius = 9 + i * 0.8;
    bird.userData.height = 6.5 + i * 0.25;
    group.add(bird);
    birds.push(bird);
  }
  return { group, birds };
}

function createCranes() {
  const group = new THREE.Group();
  const cranes = [];
  const spots = [
    [-4.8, 9.6],
    [5.2, 9.4],
    [-6.8, 6.2]
  ];
  spots.forEach(([x, z], i) => {
    const crane = new THREE.Group();
    const body = mesh(new THREE.SphereGeometry(0.09, 8, 6), new THREE.MeshStandardMaterial({ color: 0xf4f0e6, roughness: 0.55 }), false, false);
    body.scale.set(1.3, 0.8, 0.8);
    const neck = mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.28, 6), new THREE.MeshStandardMaterial({ color: 0xf4f0e6 }), false, false);
    neck.position.set(0.08, 0.16, 0);
    neck.rotation.z = -0.5;
    const head = mesh(new THREE.SphereGeometry(0.035, 7, 6), new THREE.MeshStandardMaterial({ color: 0xf4f0e6 }), false, false);
    head.position.set(0.18, 0.28, 0);
    const crown = mesh(new THREE.SphereGeometry(0.016, 6, 4), new THREE.MeshStandardMaterial({ color: 0xb4332a }), false, false);
    crown.position.set(0.18, 0.32, 0);
    const beak = mesh(new THREE.ConeGeometry(0.012, 0.08, 5), new THREE.MeshStandardMaterial({ color: 0xc9a15b }), false, false);
    beak.rotation.z = -Math.PI / 2;
    beak.position.set(0.24, 0.27, 0);
    const legL = mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.28, 4), new THREE.MeshStandardMaterial({ color: 0x3a322c }), false, false);
    const legR = legL.clone();
    legL.position.set(-0.02, -0.18, 0.03);
    legR.position.set(-0.02, -0.18, -0.03);
    crane.add(body, neck, head, crown, beak, legL, legR);
    crane.position.set(x, groundHeight(x, z) + 0.28, z);
    crane.userData.phase = i * 1.7;
    crane.userData.home = { x, z, y: groundHeight(x, z) + 0.28 };
    group.add(crane);
    cranes.push(crane);
  });
  return { group, cranes };
}

function createSmoke() {
  const count = 24;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3 + 1] = i * 0.08;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color: 0xd9d0c4,
    size: 0.12,
    transparent: true,
    opacity: 0.28,
    depthWrite: false
  });
  return { points: new THREE.Points(geo, mat), count };
}

export function updateLife(life, time, dt, mood) {
  for (const person of life.people) {
    const kind = person.userData.kind;
    if (kind === 'walk') {
      person.userData.t += person.userData.speed * dt * person.userData.dir;
      if (person.userData.curve.closed) {
        person.userData.t = (person.userData.t + 1) % 1;
      } else if (person.userData.t > 1 || person.userData.t < 0) {
        person.userData.dir *= -1;
        person.userData.t = THREE.MathUtils.clamp(person.userData.t, 0, 1);
      }
      const p = person.userData.curve.getPointAt(person.userData.t);
      const tan = person.userData.curve.getTangentAt(person.userData.t).multiplyScalar(person.userData.dir);
      let x = p.x;
      let z = p.z;
      if (!walkable(x, z)) {
        x *= 0.98;
        z *= 0.98;
      }
      person.position.set(x, groundHeight(x, z), z);
      person.rotation.y = Math.atan2(tan.x, tan.z);
      poseWalk(person, time, 1);
    } else if (kind === 'sit') {
      poseSit(person);
      person.userData.armR.rotation.z = Math.sin(time * 1.5 + person.position.x) * 0.15;
    } else if (kind === 'fish') {
      poseFish(person, time);
    } else if (kind === 'sweep') {
      poseSweep(person, time);
    } else {
      poseIdle(person, time);
    }
  }

  for (const boat of life.boats) {
    boat.userData.t += boat.userData.speed * dt * boat.userData.dir;
    if (boat.userData.pingpong) {
      if (boat.userData.t > 1 || boat.userData.t < 0) {
        boat.userData.dir *= -1;
        boat.userData.t = THREE.MathUtils.clamp(boat.userData.t, 0, 1);
      }
    } else {
      boat.userData.t = (boat.userData.t + 1) % 1;
    }
    const p = boat.userData.curve.getPointAt(boat.userData.t);
    const tan = boat.userData.curve.getTangentAt(boat.userData.t).multiplyScalar(boat.userData.dir);
    boat.position.set(p.x, WORLD.waterY + 0.02 + Math.sin(time * 1.8 + p.x) * 0.03, p.z);
    boat.rotation.y = Math.atan2(tan.x, tan.z);
    boat.rotation.z = Math.sin(time * 1.5 + p.z) * 0.04;
    boat.userData.oar.rotation.x = Math.sin(time * 3.2) * 0.35;
    poseIdle(boat.userData.boatman, time);
    boat.userData.boatman.userData.armR.rotation.x = Math.sin(time * 3.2) * 0.45;
    boat.userData.boatman.userData.armL.rotation.x = Math.sin(time * 3.2 + 0.6) * 0.3;
    if (boat.userData.passenger) {
      poseSit(boat.userData.passenger);
      boat.userData.passenger.userData.armR.rotation.z = Math.sin(time * 1.4) * 0.2;
    }
  }

  const petalPos = life.petals.points.geometry.attributes.position;
  for (let i = 0; i < life.petals.count; i++) {
    let x = petalPos.getX(i);
    let y = petalPos.getY(i);
    let z = petalPos.getZ(i);
    y -= dt * (0.35 + (i % 5) * 0.04);
    x += Math.sin(time * 0.7 + life.petals.phases[i]) * dt * 0.35;
    z += Math.cos(time * 0.5 + life.petals.phases[i]) * dt * 0.25;
    if (y < 0.05) {
      y = 6 + Math.random() * 3;
      x = (Math.random() - 0.5) * 26;
      z = (Math.random() - 0.5) * 26;
    }
    petalPos.setXYZ(i, x, y, z);
  }
  petalPos.needsUpdate = true;

  const flyPos = life.fireflies.points.geometry.attributes.position;
  for (let i = 0; i < life.fireflies.count; i++) {
    flyPos.setX(i, flyPos.getX(i) + Math.sin(time * 0.8 + life.fireflies.phases[i]) * dt * 0.3);
    flyPos.setY(i, 0.6 + Math.sin(time * 1.3 + life.fireflies.phases[i]) * 0.35 + (i % 7) * 0.12);
    flyPos.setZ(i, flyPos.getZ(i) + Math.cos(time * 0.7 + life.fireflies.phases[i]) * dt * 0.3);
  }
  flyPos.needsUpdate = true;
  life.fireflies.points.material.opacity = mood.night * 0.9;

  for (const cloud of life.clouds.clouds) {
    cloud.position.x += dt * 0.25;
    if (cloud.position.x > 22) cloud.position.x = -22;
    cloud.material.opacity = 0.28 + (1 - mood.night) * 0.3;
  }

  for (const bird of life.birds.birds) {
    const a = time * 0.18 + bird.userData.phase;
    bird.position.set(Math.cos(a) * bird.userData.radius, bird.userData.height + Math.sin(time + a) * 0.3, Math.sin(a) * bird.userData.radius);
    bird.rotation.y = -a;
    const flap = Math.sin(time * 10 + bird.userData.phase) * 0.6;
    bird.userData.wingL.rotation.z = flap;
    bird.userData.wingR.rotation.z = -flap;
  }

  for (const crane of life.cranes.cranes) {
    const dip = Math.max(0, Math.sin(time * 0.7 + crane.userData.phase));
    crane.rotation.x = dip * 0.35;
    crane.position.y = crane.userData.home.y + Math.sin(time * 1.1 + crane.userData.phase) * 0.01;
    crane.rotation.y = Math.sin(time * 0.25 + crane.userData.phase) * 0.4;
  }

  const smokePos = life.smoke.points.geometry.attributes.position;
  for (let i = 0; i < life.smoke.count; i++) {
    let y = smokePos.getY(i) + dt * 0.25;
    if (y > 1.8) y = 0;
    smokePos.setXYZ(i, Math.sin(time * 1.4 + i) * 0.06 * y, y, Math.cos(time * 1.1 + i * 0.4) * 0.05 * y);
  }
  smokePos.needsUpdate = true;
}
