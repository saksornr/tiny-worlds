import * as THREE from 'three';
import { GEO, box, mesh, cyl, cone, group, hash, PathWalker } from './utils.js';
import { makeStreetcarSign } from './textures.js';
import { shareMat } from './utils.js';

function pick(arr, s) {
  return arr[Math.floor(hash(s) * arr.length) % arr.length];
}

export function createPerson(mats, seed, kind = 'walk') {
  const g = group();
  const skin = pick(mats.skin, seed);
  const cloth = pick(mats.cloth, seed + 3);
  const cloth2 = pick(mats.cloth, seed + 7);

  const hips = group(0, 0.42, 0);
  const legL = group(-0.07, 0, 0);
  const legR = group(0.07, 0, 0);
  legL.add(box(cloth2, 0.08, 0.42, 0.1, 0, -0.2, 0));
  legR.add(box(cloth2, 0.08, 0.42, 0.1, 0, -0.2, 0));
  hips.add(legL, legR);

  const torso = box(cloth, 0.28, 0.38, 0.16, 0, 0.72, 0);
  const head = mesh(GEO.sphere, skin, 0, 1.02, 0, 0.12, 0.13, 0.12);
  const armL = group(-0.18, 0.84, 0);
  const armR = group(0.18, 0.84, 0);
  armL.add(box(cloth, 0.07, 0.36, 0.07, 0, -0.16, 0));
  armR.add(box(cloth, 0.07, 0.36, 0.07, 0, -0.16, 0));

  if (kind === 'jazz' || kind === 'tuba' || kind === 'brass') {
    const hat = mesh(GEO.cyl, mats.black, 0, 1.16, 0, 0.13, 0.08, 0.13);
    g.add(hat);
    const brim = mesh(GEO.cyl, mats.black, 0, 1.12, 0, 0.18, 0.03, 0.18);
    g.add(brim);
  }
  if (kind === 'second') {
    const umbrella = group(0.22, 1.35, 0);
    umbrella.add(cyl(mats.iron, 0.015, 0.015, 0.7, 0, -0.2, 0));
    umbrella.add(cone(pick(mats.cloth, seed + 9), 0.42, 0.16, 0, 0.18, 0));
    armR.add(umbrella);
    umbrella.position.set(0.02, -0.02, 0.1);
    g.userData.umbrella = umbrella;
  }
  if (kind === 'artist') {
    armR.rotation.x = -0.9;
    const brush = box(mats.wood, 0.03, 0.28, 0.03, 0, -0.4, 0.05);
    armR.add(brush);
  }
  if (kind === 'sit') {
    hips.position.y = 0.28;
    legL.rotation.x = -1.2;
    legR.rotation.x = -1.2;
    torso.position.y = 0.58;
    head.position.y = 0.88;
    armL.position.y = 0.7;
    armR.position.y = 0.7;
  }

  if (kind === 'jazz') {
    const horn = group(0.05, 0, 0.12);
    horn.add(cyl(mats.gold, 0.03, 0.05, 0.45, 0, -0.05, 0.18, Math.PI / 2, 0));
    horn.add(mesh(GEO.sphereLo, mats.gold, 0, -0.05, 0.42, 0.08, 0.08, 0.06));
    armR.add(horn);
    armR.rotation.x = -1.15;
    armL.rotation.x = -0.8;
  }
  if (kind === 'tuba') {
    const tuba = group(0.1, 0.1, 0.15);
    tuba.add(mesh(GEO.torus, mats.gold, 0, 0, 0, 0.22, 0.22, 0.22));
    tuba.add(cyl(mats.gold, 0.12, 0.04, 0.2, 0.18, 0.1, 0.05, 0.6, 0.2));
    armL.add(tuba);
    armL.rotation.x = -0.4;
  }

  g.add(hips, torso, head, armL, armR);
  g.userData = {
    kind,
    legL,
    legR,
    armL,
    armR,
    torso,
    head,
    seed,
    phase: hash(seed) * Math.PI * 2,
    baseY: 0
  };
  return g;
}

export function createCat(mats, x, y, z) {
  const g = group(x, y, z);
  const fur = shareMat(0x2a2a28, { roughness: 0.8 });
  g.add(box(fur, 0.28, 0.14, 0.14, 0, 0.12, 0));
  g.add(mesh(GEO.sphereLo, fur, 0.16, 0.16, 0, 0.08, 0.07, 0.07));
  g.add(box(fur, 0.04, 0.08, 0.03, 0.14, 0.24, -0.04));
  g.add(box(fur, 0.04, 0.08, 0.03, 0.14, 0.24, 0.04));
  g.add(box(fur, 0.05, 0.05, 0.22, -0.16, 0.16, 0));
  g.userData.kind = 'cat';
  return g;
}

export function createMule(mats) {
  const g = group();
  g.add(box(mats.mule, 0.32, 0.42, 0.9, 0, 0.72, 0));
  g.add(mesh(GEO.sphereLo, mats.mule, 0, 0.88, 0.52, 0.16, 0.16, 0.16));
  g.add(box(mats.mule, 0.08, 0.22, 0.06, -0.08, 1.1, 0.55));
  g.add(box(mats.mule, 0.08, 0.22, 0.06, 0.08, 1.1, 0.55));
  const legs = [];
  const offs = [
    [-0.12, 0.28],
    [0.12, 0.28],
    [-0.12, -0.32],
    [0.12, -0.32]
  ];
  offs.forEach(([x, z], i) => {
    const leg = group(x, 0.48, z);
    leg.add(box(mats.mule, 0.08, 0.5, 0.08, 0, -0.22, 0));
    g.add(leg);
    legs.push(leg);
  });
  g.add(box(mats.mule, 0.06, 0.08, 0.28, 0, 0.7, -0.55));
  g.userData.legs = legs;
  return g;
}

export function createCarriage(mats) {
  const g = group();
  const mule = createMule(mats);
  mule.position.set(0, 0, 1.35);
  g.add(mule);
  const coach = group(0, 0, -0.35);
  coach.add(box(mats.woodDark, 1.15, 0.12, 1.5, 0, 0.62, 0));
  coach.add(box(mats.red, 1.1, 0.7, 1.2, 0, 1.05, -0.05));
  coach.add(box(mats.gold, 1.12, 0.05, 1.22, 0, 1.42, -0.05));
  coach.add(box(windowMatLite(mats), 0.08, 0.28, 0.32, 0.56, 1.1, 0.15));
  coach.add(box(windowMatLite(mats), 0.08, 0.28, 0.32, -0.56, 1.1, 0.15));
  [-0.45, 0.45].forEach((z) => {
    const w = mesh(GEO.cyl, mats.iron, 0.58, 0.32, z, 0.28, 0.08, 0.28);
    w.rotation.z = Math.PI / 2;
    coach.add(w);
    const w2 = w.clone();
    w2.position.x = -0.58;
    coach.add(w2);
  });
  g.add(coach);
  g.userData.mule = mule;
  g.userData.wheels = coach.children.filter((c) => c.geometry === GEO.cyl);
  const driver = createPerson(mats, 88, 'sit');
  driver.position.set(0, 0.7, 0.45);
  driver.scale.setScalar(0.85);
  coach.add(driver);
  return g;
}

function windowMatLite(mats) {
  return mats.glassDay;
}

export function createStreetcar(mats) {
  const g = group();
  g.add(box(mats.streetcarGreen, 1.7, 1.55, 5.4, 0, 1.15, 0));
  g.add(box(mats.white, 1.72, 0.45, 5.42, 0, 1.85, 0));
  g.add(box(mats.woodDark, 1.76, 0.12, 5.5, 0, 2.12, 0));
  g.add(box(mats.streetcarGreen, 1.5, 0.35, 5.2, 0, 2.32, 0));
  g.add(box(mats.iron, 0.04, 1.3, 0.04, 0, 2.9, 0.2));
  g.add(box(mats.iron, 0.04, 0.04, 2.2, 0, 3.55, -0.4));

  for (let i = 0; i < 4; i++) {
    g.add(box(mats.glassDay, 0.06, 0.42, 0.7, 0.86, 1.55, -1.6 + i * 1.1));
    g.add(box(mats.glassDay, 0.06, 0.42, 0.7, -0.86, 1.55, -1.6 + i * 1.1));
  }
  g.add(box(mats.gold, 0.7, 0.28, 0.06, 0, 1.7, 2.72));
  const signTex = makeStreetcarSign('ST. CHARLES');
  const signMat = shareMat(0xffffff, { map: signTex, roughness: 0.5 });
  g.add(mesh(GEO.plane, signMat, 0, 2.05, 2.74, 1.1, 0.28, 1));
  const desire = makeStreetcarSign('DESIRE');
  g.add(mesh(GEO.plane, shareMat(0xffffff, { map: desire, roughness: 0.5 }), 0, 2.05, -2.74, 1.0, 0.26, 1));
  const back = g.children[g.children.length - 1];
  back.rotation.y = Math.PI;

  [-1.6, 1.6].forEach((z) => {
    [-0.55, 0.55].forEach((x) => {
      const w = mesh(GEO.cyl, mats.iron, x, 0.28, z, 0.22, 0.14, 0.22);
      w.rotation.z = Math.PI / 2;
      g.add(w);
    });
  });

  const pole = box(mats.iron, 0.05, 0.05, 2.6, 0, 3.15, -0.2);
  g.add(pole);
  g.userData.kind = 'streetcar';
  const rider = createPerson(mats, 101, 'sit');
  rider.position.set(0.35, 0.85, 1.6);
  rider.scale.setScalar(0.8);
  g.add(rider);
  return g;
}

export function createPaddlewheeler(mats) {
  const g = group();
  g.add(box(mats.hull, 2.6, 0.7, 7.2, 0, 0.4, 0));
  g.add(box(mats.red, 2.65, 0.12, 7.3, 0, 0.08, 0));
  g.add(box(mats.white, 2.3, 0.7, 5.4, 0, 1.1, -0.2));
  g.add(box(mats.white, 2.0, 0.55, 4.2, 0, 1.72, -0.4));
  g.add(box(mats.white, 1.2, 0.35, 1.6, 0, 2.15, 1.6));

  g.add(cyl(mats.black, 0.22, 0.22, 1.6, -0.35, 2.7, -0.8));
  g.add(cyl(mats.black, 0.22, 0.22, 1.6, 0.35, 2.7, -0.8));
  g.add(cyl(mats.red, 0.24, 0.24, 0.12, -0.35, 3.5, -0.8));
  g.add(cyl(mats.red, 0.24, 0.24, 0.12, 0.35, 3.5, -0.8));

  const wheel = group(0, 0.7, -3.5);
  wheel.add(cyl(mats.paddle, 1.05, 1.05, 0.5, 0, 0, 0, 0, Math.PI / 2));
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const paddle = box(mats.paddle, 0.08, 0.7, 0.18, Math.cos(a) * 0.85, Math.sin(a) * 0.85, 0);
    paddle.lookAt(new THREE.Vector3(0, 0, 0));
    wheel.add(paddle);
  }
  g.add(wheel);
  g.userData.wheel = wheel;

  const name = makeStreetcarSign('NATCHEZ');
  g.add(mesh(GEO.plane, shareMat(0xffffff, { map: name, roughness: 0.45 }), 1.32, 1.15, 0.2, 1.4, 0.32, 1));
  g.children[g.children.length - 1].rotation.y = Math.PI / 2;

  const flag = box(mats.red, 0.4, 0.22, 0.02, 0, 2.55, 2.35);
  g.add(cyl(mats.iron, 0.02, 0.02, 0.7, 0, 2.35, 2.35));
  g.add(flag);
  flag.userData.sway = 1.2;
  g.userData.flag = flag;

  const cap = createPerson(mats, 77, 'walk');
  cap.position.set(0.2, 1.95, 1.5);
  cap.scale.setScalar(0.7);
  g.add(cap);
  return g;
}

export function createNutria(mats) {
  const g = group(16.5, 0.12, 20.4);
  g.add(mesh(GEO.sphereLo, mats.mule, 0, 0.12, 0, 0.16, 0.1, 0.22));
  g.add(mesh(GEO.sphereLo, mats.mule, 0.16, 0.16, 0.12, 0.08, 0.07, 0.08));
  g.add(box(mats.mule, 0.04, 0.03, 0.16, -0.18, 0.1, -0.05));
  g.userData.kind = 'nutria';
  return g;
}

export function createPelican(mats) {
  const g = group();
  const body = shareMat(0xe8e0d0, { roughness: 0.8 });
  g.add(mesh(GEO.sphereLo, body, 0, 0, 0, 0.18, 0.1, 0.28));
  g.add(mesh(GEO.sphereLo, body, 0, 0.04, 0.22, 0.08, 0.07, 0.1));
  g.add(box(mats.gold, 0.05, 0.04, 0.22, 0, -0.02, 0.36));
  const wingL = box(mats.white, 0.55, 0.04, 0.18, -0.4, 0.02, 0);
  const wingR = box(mats.white, 0.55, 0.04, 0.18, 0.4, 0.02, 0);
  g.add(wingL, wingR);
  g.userData.wingL = wingL;
  g.userData.wingR = wingR;
  g.userData.kind = 'pelican';
  return g;
}

export function populateLife(mats) {
  const people = [];
  const vehicles = [];
  const animals = [];
  const g = group();

  const walkPaths = [
    [
      new THREE.Vector3(-20, 0, 8),
      new THREE.Vector3(-12, 0, 8.5),
      new THREE.Vector3(-2, 0, 9.5),
      new THREE.Vector3(8, 0, 9),
      new THREE.Vector3(16, 0, 7),
      new THREE.Vector3(16, 0, -6),
      new THREE.Vector3(8, 0, -10),
      new THREE.Vector3(-8, 0, -10),
      new THREE.Vector3(-16, 0, -6),
      new THREE.Vector3(-20, 0, 2)
    ],
    [
      new THREE.Vector3(-22, 0, -16),
      new THREE.Vector3(-10, 0, -18),
      new THREE.Vector3(0, 0, -19),
      new THREE.Vector3(12, 0, -18),
      new THREE.Vector3(20, 0, -8),
      new THREE.Vector3(20, 0, 8),
      new THREE.Vector3(10, 0, 16),
      new THREE.Vector3(-6, 0, 16)
    ],
    [
      new THREE.Vector3(-24, 0, -20),
      new THREE.Vector3(-24, 0, 0),
      new THREE.Vector3(-24, 0, 16),
      new THREE.Vector3(-10, 0, 17),
      new THREE.Vector3(0, 0, 17.5)
    ],
    [
      new THREE.Vector3(10, 0, 16),
      new THREE.Vector3(-2, 0, 11),
      new THREE.Vector3(-2, 0, 0),
      new THREE.Vector3(-2, 0, -12),
      new THREE.Vector3(6, 0, -19)
    ]
  ];

  for (let i = 0; i < 18; i++) {
    const p = createPerson(mats, i + 1, 'walk');
    const path = new PathWalker(walkPaths[i % walkPaths.length], 0.35 + hash(i) * 0.35, true);
    path.u = hash(i, 9);
    p.userData.path = path;
    p.scale.setScalar(0.95 + hash(i, 5) * 0.12);
    g.add(p);
    people.push(p);
  }

  const jazz = group(-20.2, 0, 6.4);
  ['jazz', 'jazz', 'tuba'].forEach((k, i) => {
    const m = createPerson(mats, 50 + i, k);
    m.position.set(i * 0.7 - 0.7, 0, i === 2 ? -0.4 : 0);
    m.rotation.y = 0.4;
    jazz.add(m);
    people.push(m);
  });
  g.add(jazz);
  g.userData.jazzBand = jazz;

  const sitters = [
    [2.7, 0, 17.4, Math.PI],
    [6.7, 0, 17.4, Math.PI],
    [9.9, 0, 17.4, Math.PI],
    [2.7, 0, 19.5, 0.2],
    [-4.5, 0, 9.6, 0],
    [4.8, 0, 9.8, Math.PI]
  ];
  sitters.forEach(([x, y, z, rot], i) => {
    const s = createPerson(mats, 70 + i, 'sit');
    s.position.set(x, y, z);
    s.rotation.y = rot;
    g.add(s);
    people.push(s);
  });

  const tarot = createPerson(mats, 91, 'sit');
  tarot.position.set(-6.2, 0, 2.35);
  tarot.rotation.y = Math.PI;
  g.add(tarot);
  people.push(tarot);

  const vendor = createPerson(mats, 92, 'walk');
  vendor.position.set(-6.8, 0, 12.4);
  vendor.rotation.y = Math.PI;
  vendor.userData.path = null;
  g.add(vendor);
  people.push(vendor);

  const artists = [
    [-4.9, 3.2, 0.4],
    [4.8, 4.0, -0.6],
    [3.0, -5.6, 2.8]
  ];
  artists.forEach(([x, z, rot], i) => {
    const a = createPerson(mats, 80 + i, 'artist');
    a.position.set(x, 0, z);
    a.rotation.y = rot;
    g.add(a);
    people.push(a);
  });

  const parade = group();
  parade.visible = true;
  const paradePath = new PathWalker(
    [
      new THREE.Vector3(-22, 0, 12),
      new THREE.Vector3(-12, 0, 10),
      new THREE.Vector3(-2, 0, 9.2),
      new THREE.Vector3(8, 0, 8.5),
      new THREE.Vector3(14, 0, 4),
      new THREE.Vector3(14, 0, -6),
      new THREE.Vector3(4, 0, -11),
      new THREE.Vector3(-10, 0, -11),
      new THREE.Vector3(-18, 0, -4),
      new THREE.Vector3(-22, 0, 6)
    ],
    0.42,
    true
  );
  for (let i = 0; i < 8; i++) {
    const k = i === 3 ? 'tuba' : i % 2 === 0 ? 'second' : 'brass';
    const p = createPerson(mats, 200 + i, k === 'brass' ? 'jazz' : k);
    p.userData.paradeIndex = i;
    p.userData.paradePath = paradePath;
    parade.add(p);
    people.push(p);
  }
  g.add(parade);
  g.userData.parade = parade;
  g.userData.paradePath = paradePath;

  const streetcar = createStreetcar(mats);
  streetcar.position.set(-24.2, 0.12, 0);
  streetcar.rotation.y = Math.PI;
  g.add(streetcar);
  vehicles.push(streetcar);

  const carriage = createCarriage(mats);
  g.add(carriage);
  vehicles.push(carriage);
  const carriagePath = new PathWalker(
    [
      new THREE.Vector3(-12, 0, 10.5),
      new THREE.Vector3(0, 0, 11.2),
      new THREE.Vector3(12, 0, 10),
      new THREE.Vector3(16.5, 0, 0),
      new THREE.Vector3(12, 0, -11),
      new THREE.Vector3(0, 0, -12.2),
      new THREE.Vector3(-12, 0, -11),
      new THREE.Vector3(-16.5, 0, 0)
    ],
    0.28,
    true
  );
  carriage.userData.path = carriagePath;

  const boat = createPaddlewheeler(mats);
  boat.position.set(0, 0.15, 27.2);
  g.add(boat);
  vehicles.push(boat);

  const cat = createCat(mats, 18.2, 2.7, -4.8);
  g.add(cat);
  animals.push(cat);

  const cat2 = createCat(mats, -18, 2.6, 2.4);
  g.add(cat2);
  animals.push(cat2);

  for (let i = 0; i < 3; i++) {
    const pel = createPelican(mats);
    pel.userData.phase = i * 2.1;
    g.add(pel);
    animals.push(pel);
  }

  const nutria = createNutria(mats);
  g.add(nutria);
  animals.push(nutria);

  return { group: g, people, vehicles, animals, streetcar, carriage, boat, parade, paradePath, jazzBand: jazz };
}

export function updateLife(life, t, dt, paradeBoost = 1) {
  const { people, vehicles, animals, streetcar, carriage, boat } = life;

  people.forEach((p) => {
    const u = p.userData;
    const ph = t * 6 + u.phase;
    if (u.kind === 'walk' && u.path) {
      const s = u.path.sample(dt);
      p.position.copy(s.p);
      p.position.y = Math.abs(Math.sin(ph)) * 0.04;
      p.rotation.y = s.yaw;
      u.legL.rotation.x = Math.sin(ph) * 0.7;
      u.legR.rotation.x = Math.sin(ph + Math.PI) * 0.7;
      u.armL.rotation.x = Math.sin(ph + Math.PI) * 0.5;
      u.armR.rotation.x = Math.sin(ph) * 0.5;
    } else if (u.paradePath != null) {
      const idx = u.paradeIndex;
      const cloneU = (u.paradePath.u + 1 - idx * 0.018 * paradeBoost) % 1;
      const saved = u.paradePath.u;
      u.paradePath.u = cloneU;
      const s = u.paradePath.sample(0);
      u.paradePath.u = saved;
      p.position.copy(s.p);
      p.position.y = Math.abs(Math.sin(ph * 1.2)) * 0.08;
      p.rotation.y = s.yaw;
      u.legL.rotation.x = Math.sin(ph * 1.2) * 0.8;
      u.legR.rotation.x = Math.sin(ph * 1.2 + Math.PI) * 0.8;
      u.armL.rotation.x = Math.sin(ph + Math.PI) * 0.6;
      if (u.kind === 'second') {
        u.armR.rotation.x = -2.2 + Math.sin(ph) * 0.1;
      } else if (u.kind === 'jazz' || u.kind === 'tuba') {
        u.armR.rotation.x = -1.1 + Math.sin(ph * 2) * 0.15;
      }
    } else if (u.kind === 'jazz' || u.kind === 'tuba' || u.kind === 'brass') {
      u.armR.rotation.x = -1.15 + Math.sin(ph * 0.8) * 0.18;
      u.torso.rotation.z = Math.sin(ph * 0.5) * 0.06;
      u.head.rotation.y = Math.sin(ph * 0.3) * 0.15;
    } else if (u.kind === 'artist') {
      u.armR.rotation.x = -0.9 + Math.sin(ph * 0.7) * 0.25;
      u.head.rotation.z = Math.sin(ph * 0.2) * 0.05;
    } else if (u.kind === 'sit') {
      u.head.rotation.y = Math.sin(t * 0.4 + u.phase) * 0.2;
    }
  });

  const scZ = Math.sin(t * 0.12) * 16;
  streetcar.position.set(-24.2, 0.12, scZ);
  streetcar.rotation.y = Math.cos(t * 0.12) > 0 ? Math.PI : 0;

  if (carriage.userData.path) {
    const s = carriage.userData.path.sample(dt);
    carriage.position.copy(s.p);
    carriage.rotation.y = s.yaw;
    const mule = carriage.userData.mule;
    if (mule && mule.userData.legs) {
      mule.userData.legs.forEach((leg, i) => {
        leg.rotation.x = Math.sin(t * 8 + (i < 2 ? 0 : Math.PI) + (i % 2) * 0.4) * 0.45;
      });
    }
  }

  boat.position.x = Math.sin(t * 0.08) * 18;
  boat.position.z = 27.4 + Math.cos(t * 0.08) * 1.2;
  boat.rotation.y = Math.cos(t * 0.08) * 0.15 + Math.PI / 2;
  boat.position.y = 0.12 + Math.sin(t * 1.3) * 0.05;
  if (boat.userData.wheel) boat.userData.wheel.rotation.x = t * 1.8;

  animals.forEach((a) => {
    if (a.userData.kind === 'cat') {
      a.position.x += Math.sin(t * 0.4 + a.position.z) * 0.004;
      a.rotation.y = Math.sin(t * 0.4) * 0.4;
    }
    if (a.userData.kind === 'nutria') {
      a.position.x = 16.5 + Math.sin(t * 0.25) * 1.4;
      a.position.z = 20.4 + Math.cos(t * 0.25) * 0.6;
      a.rotation.y = t * 0.25 + Math.PI / 2;
    }
    if (a.userData.kind === 'pelican') {
      const ph = t * 0.35 + a.userData.phase;
      a.position.set(Math.cos(ph) * 22, 9 + Math.sin(ph * 2) * 1.2, 26 + Math.sin(ph) * 6);
      a.rotation.y = ph + Math.PI / 2;
      a.userData.wingL.rotation.z = Math.sin(t * 6 + ph) * 0.45;
      a.userData.wingR.rotation.z = -Math.sin(t * 6 + ph) * 0.45;
    }
  });
}
