import * as THREE from 'three';
import { Rng, box, cyl, sph, shadow, mat, C } from './lib.js';

export function createLife(materials) {
  const { mats, glowSpriteMat } = materials;
  const rng = new Rng(99);
  const group = new THREE.Group();
  group.name = 'life';

  const people = [];
  spawnPeople(group, people, mats, rng);
  const boats = spawnBoats(group, mats, glowSpriteMat, rng);
  const cats = spawnCats(group, mats, rng);
  const scooters = spawnScooters(group, mats, rng);
  const phoenix = createPhoenix(mats, glowSpriteMat);
  group.add(phoenix.group);
  const fireflies = createFireflies();
  group.add(fireflies.points);
  const petals = createPetals();
  group.add(petals.points);
  const fish = createFish(mats, rng);
  group.add(fish.group);
  const riverLanterns = [];
  const motes = createMotes();
  group.add(motes.points);
  const skyLanterns = createSkyLanterns(mats, glowSpriteMat, rng);
  group.add(skyLanterns.group);
  const steam = createSteam();
  group.add(steam.points);

  return {
    group,
    people,
    boats,
    cats,
    scooters,
    phoenix,
    fireflies,
    petals,
    fish,
    riverLanterns,
    motes,
    skyLanterns,
    steam,
    mats,
    glowSpriteMat,
  };
}

function createPerson(kind, rng, mats) {
  const g = new THREE.Group();
  const skin = rng.pick([0xf1d0b0, 0xe0b894, 0xc9956c]);
  const palettes = {
    miaoWoman: { top: 0x1a2744, bottom: 0x9b1b30, accent: 0xd4a017 },
    miaoMan: { top: 0x243044, bottom: 0x1a1a22, accent: 0xc9d0d8 },
    tourist: { top: rng.pick([0x3d6a8a, 0x8a5a3a, 0xdfe6ea]), bottom: 0x4a4038, accent: 0x222 },
    child: { top: rng.pick([0xd45a6a, 0x5aaa7a, 0xf0c060]), bottom: 0x3a5070, accent: 0xfff },
    fisher: { top: 0x4a5a48, bottom: 0x2a2a28, accent: 0x6b3d1f },
    vendor: { top: 0x8a2420, bottom: 0x2a2a28, accent: 0xd4a054 },
    dancer: { top: 0x7a1a32, bottom: 0x1a2744, accent: 0xf0d48a },
  };
  const pal = palettes[kind] || palettes.tourist;
  const s = kind === 'child' ? 0.78 : 1;

  const hips = box(0.12 * s, 0.08 * s, 0.08 * s, mat({ color: pal.bottom, roughness: 0.8 }));
  hips.position.y = 0.28 * s;
  g.add(hips);

  const torso = box(0.16 * s, 0.22 * s, 0.1 * s, mat({ color: pal.top, roughness: 0.75 }));
  torso.position.y = 0.44 * s;
  g.add(torso);

  const head = sph(0.075 * s, 8, mat({ color: skin, roughness: 0.7 }));
  head.position.y = 0.62 * s;
  g.add(head);

  const hair = sph(0.078 * s, 8, mats.black);
  hair.position.y = 0.64 * s;
  hair.scale.set(1, 0.7, 1);
  g.add(hair);

  if (kind === 'miaoWoman' || kind === 'dancer') {
    const hoop = new THREE.Mesh(
      new THREE.TorusGeometry(0.1 * s, 0.012, 6, 12),
      mats.silver,
    );
    hoop.position.y = 0.7 * s;
    hoop.rotation.x = Math.PI / 2;
    g.add(hoop);
    const skirt = new THREE.Mesh(
      new THREE.ConeGeometry(0.14 * s, 0.22 * s, 8),
      mat({ color: pal.bottom, roughness: 0.8 }),
    );
    skirt.position.y = 0.18 * s;
    g.add(skirt);
  }

  const armL = new THREE.Group();
  const armR = new THREE.Group();
  const aL = box(0.045 * s, 0.2 * s, 0.045 * s, mat({ color: pal.top, roughness: 0.75 }));
  aL.position.y = -0.1 * s;
  const aR = aL.clone();
  armL.add(aL);
  armR.add(aR);
  armL.position.set(-0.11 * s, 0.52 * s, 0);
  armR.position.set(0.11 * s, 0.52 * s, 0);
  g.add(armL, armR);

  const legL = new THREE.Group();
  const legR = new THREE.Group();
  const lL = box(0.05 * s, 0.22 * s, 0.05 * s, mat({ color: pal.bottom, roughness: 0.8 }));
  lL.position.y = -0.11 * s;
  const lR = lL.clone();
  legL.add(lL);
  legR.add(lR);
  legL.position.set(-0.045 * s, 0.24 * s, 0);
  legR.position.set(0.045 * s, 0.24 * s, 0);
  g.add(legL, legR);

  if (kind === 'tourist' && rng.chance(0.5)) {
    const umbrella = new THREE.Group();
    const pole = cyl(0.01, 0.01, 0.42, 5, mats.wood);
    pole.position.y = 0.2;
    umbrella.add(pole);
    const canopy = new THREE.Mesh(
      new THREE.ConeGeometry(0.22, 0.1, 10),
      mat({ color: 0xe8c36a, roughness: 0.55, side: THREE.DoubleSide }),
    );
    canopy.position.y = 0.42;
    umbrella.add(canopy);
    umbrella.position.set(0.14 * s, 0.42 * s, 0);
    g.add(umbrella);
    g.userData.umbrella = umbrella;
  }

  if (kind === 'fisher') {
    const rod = cyl(0.01, 0.01, 0.7, 5, mats.wood);
    rod.rotation.z = -0.9;
    rod.position.set(0.18, 0.5, 0.1);
    g.add(rod);
    const line = box(0.005, 0.5, 0.005, mats.black);
    line.position.set(0.42, 0.2, 0.1);
    g.add(line);
  }

  g.userData = {
    ...g.userData,
    kind,
    armL,
    armR,
    legL,
    legR,
    phase: rng.range(0, Math.PI * 2),
    speed: rng.range(0.55, 1.05),
    pose: 'walk',
  };
  g.scale.setScalar(1.05);
  return g;
}

function polylineX(z, y, from, to, step = 1.45) {
  const pts = [];
  const dir = from < to ? 1 : -1;
  for (let x = from; dir > 0 ? x <= to : x >= to; x += dir * step) {
    pts.push(new THREE.Vector3(x, y, z));
  }
  return pts;
}

function spawnPeople(group, people, mats, rng) {
  const kinds = ['miaoWoman', 'miaoMan', 'tourist', 'child', 'vendor', 'fisher', 'dancer'];
  const paths = [
    polylineX(5.55, 0.28, -28, 28),
    polylineX(-5.55, 0.28, 28, -28),
    polylineX(7.2, 0.28, 26, -26),
    polylineX(-7.2, 0.28, -26, 26),
  ];
  const bridge = [];
  for (let z = -6; z <= 6; z += 0.8) bridge.push(new THREE.Vector3(0, 1.62, z));
  paths.push(bridge);

  for (let i = 0; i < 46; i++) {
    const kind = rng.pick(kinds);
    const p = createPerson(kind, rng, mats);
    const path = paths[i % paths.length];
    const start = rng.int(0, path.length - 1);
    p.userData.path = path;
    p.userData.seg = start;
    p.userData.t = rng.next();
    p.userData.pose = kind === 'fisher' ? 'sit' : kind === 'dancer' && i < 6 ? 'dance' : rng.chance(0.12) ? 'sit' : 'walk';
    if (p.userData.pose === 'sit') {
      const seat = rng.pick([
        new THREE.Vector3(rng.range(-20, 20), 0.22, rng.sign() * 4.4),
        new THREE.Vector3(rng.range(-8, 8), 1.62, rng.range(-2, 2)),
      ]);
      p.position.copy(seat);
      p.userData.armL.rotation.x = -0.6;
      p.userData.legL.rotation.x = -1.2;
      p.userData.legR.rotation.x = -1.1;
    } else if (p.userData.pose === 'dance') {
      p.position.set(-10.5 + rng.range(-1.2, 1.2), 0.36, 10.6 + rng.range(-1.0, 1.0));
    } else {
      p.position.copy(path[start]);
    }
    group.add(p);
    people.push(p);
  }
}

function spawnBoats(group, mats, glowSpriteMat, rng) {
  const boats = [];
  for (let i = 0; i < 8; i++) {
    const b = createBoat(mats, glowSpriteMat, rng);
    b.userData.lane = i % 2 === 0 ? -1.5 : 1.4;
    b.userData.x = rng.range(-28, 28);
    b.userData.dir = i % 2 === 0 ? 1 : -1;
    b.userData.speed = rng.range(0.55, 1.05);
    b.userData.bob = rng.range(0, 6);
    b.position.set(b.userData.x, 0.12, b.userData.lane);
    group.add(b);
    boats.push(b);
  }
  return boats;
}

function createBoat(mats, glowSpriteMat, rng) {
  const g = new THREE.Group();
  const hull = new THREE.Mesh(
    new THREE.BoxGeometry(1.7, 0.18, 0.5),
    mats.woodDark,
  );
  hull.position.y = 0.05;
  shadow(hull);
  g.add(hull);
  const prow = new THREE.Mesh(
    new THREE.ConeGeometry(0.22, 0.55, 6),
    mats.woodDark,
  );
  prow.rotation.z = -Math.PI / 2;
  prow.position.set(0.95, 0.08, 0);
  g.add(prow);
  const canopy = new THREE.Mesh(
    new THREE.SphereGeometry(0.42, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.55),
    mat({ color: rng.pick([0x3a2416, 0x1b2744, 0x6b1a1c]), roughness: 0.7 }),
  );
  canopy.position.set(-0.1, 0.12, 0);
  canopy.scale.set(1.3, 0.7, 0.7);
  g.add(canopy);
  const lantern = sph(0.08, 8, mats.lantern);
  lantern.position.set(0.55, 0.38, 0);
  g.add(lantern);
  const spr = new THREE.Sprite(glowSpriteMat);
  spr.scale.set(0.5, 0.5, 1);
  spr.position.set(0.55, 0.38, 0);
  g.add(spr);
  const bench = box(0.5, 0.06, 0.28, mats.wood);
  bench.position.set(-0.15, 0.16, 0);
  g.add(bench);
  if (rng.chance(0.75)) {
    const rower = createPerson(rng.pick(['miaoMan', 'tourist', 'miaoWoman']), rng, mats);
    rower.scale.setScalar(0.55);
    rower.position.set(-0.2, 0.12, 0);
    rower.userData.pose = 'sit';
    rower.userData.legL.rotation.x = -1.1;
    rower.userData.legR.rotation.x = -1.1;
    rower.userData.armL.rotation.x = -0.6;
    g.add(rower);
  }
  return g;
}

function spawnCats(group, mats, rng) {
  const cats = [];
  for (let i = 0; i < 4; i++) {
    const c = createCat(mats, rng);
    c.userData.x = rng.range(-20, 20);
    c.userData.z = rng.sign() * rng.range(5.2, 6.5);
    c.userData.y = rng.chance(0.5) ? 3.2 : 0.35;
    c.userData.dir = rng.sign();
    c.userData.speed = rng.range(0.25, 0.5);
    c.position.set(c.userData.x, c.userData.y, c.userData.z);
    group.add(c);
    cats.push(c);
  }
  return cats;
}

function createCat(mats, rng) {
  const g = new THREE.Group();
  const col = rng.pick([0x222222, 0xe8dcc8, 0x8a5a32]);
  const body = sph(0.09, 7, mat({ color: col, roughness: 0.8 }));
  body.scale.set(1.4, 0.8, 0.8);
  body.position.y = 0.08;
  g.add(body);
  const head = sph(0.06, 7, mat({ color: col, roughness: 0.8 }));
  head.position.set(0.1, 0.12, 0);
  g.add(head);
  for (const z of [-0.035, 0.035]) {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.05, 5), mat({ color: col }));
    ear.position.set(0.08, 0.18, z);
    g.add(ear);
  }
  const tail = cyl(0.012, 0.018, 0.16, 5, mat({ color: col }));
  tail.position.set(-0.12, 0.12, 0);
  tail.rotation.z = 0.8;
  g.add(tail);
  return g;
}

function spawnScooters(group, mats, rng) {
  const scooters = [];
  for (let i = 0; i < 5; i++) {
    const s = createScooter(mats, rng);
    s.userData.side = i % 2 === 0 ? 1 : -1;
    s.userData.x = rng.range(-26, 26);
    s.userData.speed = rng.range(1.4, 2.2);
    s.userData.dir = rng.sign();
    s.position.set(s.userData.x, 0.28, s.userData.side * 7.15);
    s.rotation.y = s.userData.dir > 0 ? 0 : Math.PI;
    group.add(s);
    scooters.push(s);
  }
  return scooters;
}

function createScooter(mats, rng) {
  const g = new THREE.Group();
  const deck = box(0.55, 0.05, 0.18, mats.black);
  deck.position.y = 0.08;
  g.add(deck);
  const wheelMat = mats.black;
  const w1 = cyl(0.07, 0.07, 0.05, 8, wheelMat);
  w1.rotation.x = Math.PI / 2;
  w1.position.set(0.22, 0.07, 0);
  g.add(w1);
  const w2 = w1.clone();
  w2.position.x = -0.22;
  g.add(w2);
  const stem = cyl(0.015, 0.015, 0.28, 5, mats.black);
  stem.position.set(0.2, 0.22, 0);
  g.add(stem);
  const rider = createPerson('tourist', rng, mats);
  rider.scale.setScalar(0.72);
  rider.position.y = 0.12;
  rider.userData.pose = 'sit';
  rider.userData.legL.rotation.x = -0.8;
  rider.userData.legR.rotation.x = -0.8;
  g.add(rider);
  return g;
}

function createPhoenix(mats, glowSpriteMat) {
  const group = new THREE.Group();
  const bird = new THREE.Group();
  const head = sph(0.14, 8, mat({ color: 0xff9a3a, emissive: 0xff6a20, emissiveIntensity: 0.9 }));
  bird.add(head);
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.12, 5), mats.gold);
  beak.rotation.z = -Math.PI / 2;
  beak.position.x = 0.16;
  bird.add(beak);
  const crest = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.18, 5), mat({ color: 0xc41e30, emissive: 0xff4020, emissiveIntensity: 0.6 }));
  crest.position.set(0.02, 0.18, 0);
  bird.add(crest);
  const body = sph(0.18, 8, mat({ color: 0xff7a30, emissive: 0xff5510, emissiveIntensity: 0.7 }));
  body.scale.set(1.6, 0.8, 0.7);
  body.position.x = -0.12;
  bird.add(body);
  const wingL = new THREE.Mesh(
    new THREE.ConeGeometry(0.12, 0.55, 6),
    mat({ color: 0xff5530, emissive: 0xff3310, emissiveIntensity: 0.8 }),
  );
  wingL.rotation.z = 1.2;
  wingL.position.set(-0.1, 0.05, 0.22);
  bird.add(wingL);
  const wingR = wingL.clone();
  wingR.position.z = -0.22;
  wingR.rotation.z = -1.2;
  bird.add(wingR);
  group.add(bird);

  const embers = [];
  const emberGeo = new THREE.SphereGeometry(1, 6, 6);
  const emberMat = new THREE.MeshBasicMaterial({ color: 0xffaa55, transparent: true, opacity: 0.85, depthWrite: false });
  for (let i = 0; i < 42; i++) {
    const e = new THREE.Mesh(emberGeo, emberMat.clone());
    e.scale.setScalar(0.08 * (1 - i / 50));
    group.add(e);
    embers.push(e);
  }
  const spr = new THREE.Sprite(glowSpriteMat.clone());
  spr.scale.set(2.4, 2.4, 1);
  bird.add(spr);

  const light = new THREE.PointLight(0xff6a2a, 1.4, 12, 2);
  bird.add(light);

  bird.position.copy(new THREE.Vector3(0, 11.5, 0));

  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 11.5, 0),
    new THREE.Vector3(16, 9.5, 8),
    new THREE.Vector3(10, 13, -10),
    new THREE.Vector3(-6, 8.5, -14),
    new THREE.Vector3(-22, 10, -4),
    new THREE.Vector3(-14, 14, 10),
    new THREE.Vector3(4, 9, 12),
    new THREE.Vector3(0, 11.5, 0),
  ], true, 'catmullrom', 0.35);

  const history = [];
  for (let i = 0; i < 42; i++) history.push(new THREE.Vector3());

  return { group, bird, curve, embers, history, spr, light, wings: [wingL, wingR] };
}

function createFireflies() {
  const n = 90;
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(n * 3);
  const phase = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 70;
    pos[i * 3 + 1] = 0.6 + Math.random() * 6;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 28;
    phase[i] = Math.random() * Math.PI * 2;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const points = new THREE.Points(
    geo,
    new THREE.PointsMaterial({
      color: 0xccff88,
      size: 0.12,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  return { points, phase, n };
}

function createPetals() {
  const n = 140;
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(n * 3);
  const vel = [];
  for (let i = 0; i < n; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 60;
    pos[i * 3 + 1] = 2 + Math.random() * 10;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 30;
    vel.push({ x: Math.random() * 0.3, y: 0.25 + Math.random() * 0.3, z: (Math.random() - 0.5) * 0.2 });
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const points = new THREE.Points(
    geo,
    new THREE.PointsMaterial({
      color: 0xf0a3b8,
      size: 0.1,
      transparent: true,
      opacity: 0.75,
      depthWrite: false,
    }),
  );
  return { points, vel, n };
}

function createFish(mats, rng) {
  const group = new THREE.Group();
  const fishes = [];
  for (let i = 0; i < 10; i++) {
    const f = sph(0.07, 6, mat({ color: rng.pick([0xd45a2a, 0xe8c36a, 0x888]), roughness: 0.4 }));
    f.scale.set(1.6, 0.6, 0.7);
    f.userData.x = rng.range(-20, 20);
    f.userData.z = rng.range(-2, 2);
    f.userData.phase = rng.range(0, 6);
    f.userData.jump = rng.range(4, 18);
    group.add(f);
    fishes.push(f);
  }
  return { group, fishes };
}

function createSkyLanterns(mats, glowSpriteMat, rng) {
  const group = new THREE.Group();
  const items = [];
  for (let i = 0; i < 7; i++) {
    const L = new THREE.Group();
    const paper = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.18, 0.28, 8, 1, true),
      mat({ color: 0xffd4a0, emissive: 0xff8a40, emissiveIntensity: 0.7, side: THREE.DoubleSide, roughness: 0.6 }),
    );
    L.add(paper);
    const cap = cyl(0.05, 0.12, 0.04, 8, mats.gold);
    cap.position.y = 0.16;
    L.add(cap);
    const spr = new THREE.Sprite(glowSpriteMat);
    spr.scale.set(0.7, 0.7, 1);
    L.add(spr);
    L.userData.x = rng.range(-16, 16);
    L.userData.z = rng.range(-8, 8);
    L.userData.y = rng.range(4, 10);
    L.userData.speed = rng.range(0.18, 0.38);
    L.userData.wobble = rng.range(0, 6);
    L.position.set(L.userData.x, L.userData.y, L.userData.z);
    group.add(L);
    items.push(L);
  }
  return { group, items };
}

function createSteam() {
  const n = 60;
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(n * 3);
  const origins = [
    [-10.5, 0.9, 8.2],
    [-8.4, 0.9, 8.3],
    [8.5, 0.9, -8.1],
    [-20, 1.1, 16.9],
  ];
  const which = [];
  for (let i = 0; i < n; i++) {
    which.push(origins[i % origins.length]);
    pos[i * 3] = which[i][0];
    pos[i * 3 + 1] = which[i][1] + Math.random() * 1.2;
    pos[i * 3 + 2] = which[i][2];
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const points = new THREE.Points(
    geo,
    new THREE.PointsMaterial({
      color: 0xddd8d0,
      size: 0.12,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    }),
  );
  return { points, n, which };
}

function createMotes() {
  const n = 80;
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 50;
    pos[i * 3 + 1] = Math.random() * 12;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 30;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const points = new THREE.Points(
    geo,
    new THREE.PointsMaterial({
      color: 0xffd9a0,
      size: 0.05,
      transparent: true,
      opacity: 0.25,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  return { points, n };
}

export function spawnLotusLantern(life, pos) {
  const g = new THREE.Group();
  const bowl = sph(0.12, 8, life.mats.lantern);
  bowl.scale.set(1, 0.45, 1);
  g.add(bowl);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const petal = new THREE.Mesh(
      new THREE.ConeGeometry(0.08, 0.16, 5),
      mat({ color: 0xf2d6c0, emissive: 0xffa060, emissiveIntensity: 0.4 }),
    );
    petal.position.set(Math.cos(a) * 0.1, 0.04, Math.sin(a) * 0.1);
    petal.rotation.z = Math.cos(a) * 0.7;
    petal.rotation.x = Math.sin(a) * 0.7;
    g.add(petal);
  }
  const flame = sph(0.04, 6, life.mats.glow);
  flame.position.y = 0.1;
  g.add(flame);
  const spr = new THREE.Sprite(life.glowSpriteMat);
  spr.scale.set(0.5, 0.5, 1);
  spr.position.y = 0.1;
  g.add(spr);
  g.position.copy(pos);
  g.position.y = 0.12;
  g.userData.vx = (Math.random() - 0.5) * 0.15;
  g.userData.vz = (Math.random() - 0.5) * 0.04;
  g.userData.born = performance.now();
  life.group.add(g);
  life.riverLanterns.push(g);
  if (life.riverLanterns.length > 24) {
    const old = life.riverLanterns.shift();
    life.group.remove(old);
  }
}

export function updateLife(life, t, dt) {
  for (const p of life.people) {
    const u = p.userData;
    if (u.pose === 'walk' && u.path) {
      u.t += dt * 0.35 * u.speed;
      while (u.t >= 1) {
        u.t -= 1;
        u.seg = (u.seg + 1) % u.path.length;
      }
      const a = u.path[u.seg];
      const b = u.path[(u.seg + 1) % u.path.length];
      p.position.lerpVectors(a, b, u.t);
      if (Math.abs(b.x - a.x) + Math.abs(b.z - a.z) > 0.05) {
        p.lookAt(b.x, p.position.y, b.z);
      }
      const w = t * 7 * u.speed + u.phase;
      u.legL.rotation.x = Math.sin(w) * 0.7;
      u.legR.rotation.x = Math.sin(w + Math.PI) * 0.7;
      u.armL.rotation.x = Math.sin(w + Math.PI) * 0.5;
      u.armR.rotation.x = Math.sin(w) * 0.5;
      p.position.y = a.y + Math.abs(Math.sin(w)) * 0.025;
    } else if (u.pose === 'dance') {
      p.rotation.y = Math.sin(t * 2.2 + u.phase) * 0.8;
      u.armL.rotation.z = 1.2 + Math.sin(t * 3) * 0.3;
      u.armR.rotation.z = -1.2 + Math.cos(t * 3) * 0.3;
      p.position.y = 0.36 + Math.abs(Math.sin(t * 4 + u.phase)) * 0.08;
    } else if (u.pose === 'sit') {
      u.armR.rotation.x = -0.4 + Math.sin(t * 1.5 + u.phase) * 0.15;
    }
  }

  for (const b of life.boats) {
    const u = b.userData;
    u.x += u.dir * u.speed * dt * 0.85;
    if (u.x > 32) u.x = -32;
    if (u.x < -32) u.x = 32;
    b.position.x = u.x;
    b.position.z = u.lane + Math.sin(t * 0.6 + u.bob) * 0.12;
    b.position.y = 0.1 + Math.sin(t * 1.6 + u.bob) * 0.04;
    b.rotation.y = u.dir > 0 ? 0 : Math.PI;
    b.rotation.z = Math.sin(t * 1.4 + u.bob) * 0.04;
    b.rotation.x = Math.cos(t * 1.1 + u.bob) * 0.03;
  }

  for (const c of life.cats) {
    const u = c.userData;
    u.x += u.dir * u.speed * dt;
    if (u.x > 24 || u.x < -24) u.dir *= -1;
    c.position.x = u.x;
    c.position.y = u.y + Math.abs(Math.sin(t * 6)) * 0.02;
    c.rotation.y = u.dir > 0 ? 0 : Math.PI;
  }

  for (const s of life.scooters) {
    const u = s.userData;
    u.x += u.dir * u.speed * dt;
    if (u.x > 30) u.x = -30;
    if (u.x < -30) u.x = 30;
    s.position.x = u.x;
    s.rotation.y = u.dir > 0 ? 0 : Math.PI;
  }

  const ph = life.phoenix;
  const u = (t * 0.035) % 1;
  const pos = ph.curve.getPointAt(u);
  const look = ph.curve.getPointAt((u + 0.01) % 1);
  ph.bird.position.copy(pos);
  ph.bird.lookAt(look);
  ph.bird.rotateY(Math.PI);
  if (ph.wings) {
    ph.wings[0].rotation.x = Math.sin(t * 8) * 0.45;
    ph.wings[1].rotation.x = Math.sin(t * 8 + Math.PI) * 0.45;
  }
  ph.history.unshift(pos.clone());
  ph.history.length = 42;
  for (let i = 0; i < ph.embers.length; i++) {
    const e = ph.embers[i];
    const hp = ph.history[Math.min(i, ph.history.length - 1)] || pos;
    e.position.copy(hp);
    const pulse = 0.05 + 0.07 * (1 - i / 42) * (0.6 + 0.4 * Math.sin(t * 8 + i));
    e.scale.setScalar(pulse);
    e.material.opacity = 0.9 * (1 - i / 42);
  }

  const fp = life.fireflies.points.geometry.attributes.position;
  for (let i = 0; i < life.fireflies.n; i++) {
    const phs = life.fireflies.phase[i];
    fp.array[i * 3] += Math.sin(t * 0.6 + phs) * 0.01;
    fp.array[i * 3 + 1] += Math.cos(t * 0.9 + phs) * 0.008;
    fp.array[i * 3 + 2] += Math.sin(t * 0.5 + phs * 2) * 0.01;
  }
  fp.needsUpdate = true;
  life.fireflies.points.material.opacity = 0.45 + 0.5 * (0.5 + 0.5 * Math.sin(t * 3));

  const pp = life.petals.points.geometry.attributes.position;
  for (let i = 0; i < life.petals.n; i++) {
    const v = life.petals.vel[i];
    pp.array[i * 3] += (v.x + Math.sin(t + i) * 0.15) * dt;
    pp.array[i * 3 + 1] -= v.y * dt;
    pp.array[i * 3 + 2] += v.z * dt;
    if (pp.array[i * 3 + 1] < 0.2) {
      pp.array[i * 3] = (Math.random() - 0.5) * 60;
      pp.array[i * 3 + 1] = 8 + Math.random() * 6;
      pp.array[i * 3 + 2] = (Math.random() - 0.5) * 30;
    }
  }
  pp.needsUpdate = true;

  for (const f of life.fish.fishes) {
    const u = f.userData;
    const cycle = (t + u.phase) % u.jump;
    u.x += dt * 0.6;
    if (u.x > 24) u.x = -24;
    f.position.x = u.x;
    f.position.z = u.z + Math.sin(t * 2 + u.phase) * 0.4;
    if (cycle < 1.1) {
      const k = cycle / 1.1;
      f.position.y = 0.05 + Math.sin(k * Math.PI) * 0.85;
      f.rotation.z = -k * Math.PI;
    } else {
      f.position.y = -0.12;
      f.rotation.z = 0;
    }
  }

  for (const L of life.riverLanterns) {
    L.position.x += L.userData.vx * dt;
    L.position.z += L.userData.vz * dt;
    L.position.y = 0.12 + Math.sin(t * 2 + L.position.x) * 0.03;
    L.rotation.y += dt * 0.4;
  }

  const mp = life.motes.points.geometry.attributes.position;
  for (let i = 0; i < life.motes.n; i++) {
    mp.array[i * 3 + 1] += dt * 0.15;
    if (mp.array[i * 3 + 1] > 12) mp.array[i * 3 + 1] = 0.4;
  }
  mp.needsUpdate = true;

  for (const L of life.skyLanterns.items) {
    const u = L.userData;
    u.y += u.speed * dt;
    if (u.y > 22) u.y = 3.5;
    L.position.set(
      u.x + Math.sin(t * 0.4 + u.wobble) * 0.8,
      u.y,
      u.z + Math.cos(t * 0.35 + u.wobble) * 0.6,
    );
    L.rotation.y += dt * 0.3;
  }

  const st = life.steam.points.geometry.attributes.position;
  for (let i = 0; i < life.steam.n; i++) {
    const o = life.steam.which[i];
    st.array[i * 3 + 1] += dt * 0.45;
    st.array[i * 3] = o[0] + Math.sin(t + i) * 0.12;
    st.array[i * 3 + 2] = o[2] + Math.cos(t * 0.8 + i) * 0.1;
    if (st.array[i * 3 + 1] > o[1] + 1.6) st.array[i * 3 + 1] = o[1];
  }
  st.needsUpdate = true;
}
