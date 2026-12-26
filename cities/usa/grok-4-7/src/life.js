import * as THREE from 'three';
import { box, cyl, sph, add } from './geo.js';
import { pick, randRange } from './rng.js';

function limb(mat, w, h, d) {
  const m = box(w, h, d, mat);
  m.geometry.translate(0, -h / 2, 0);
  return m;
}

export function createPerson(mats, rand, pose = 'walk') {
  const g = new THREE.Group();
  const skin = pick(rand, mats.skin);
  const cloth = pick(rand, mats.cloth);
  const pants = pick(rand, mats.cloth);
  const scale = randRange(rand, 0.92, 1.08);

  const hips = new THREE.Group();
  hips.position.y = 0.28;
  add(g, hips);

  const torso = box(0.16, 0.22, 0.1, cloth, 0, 0.14, 0);
  add(hips, torso);
  add(hips, sph(0.075, skin, 0, 0.32, 0, 8));

  if (rand() > 0.55) {
    add(hips, sph(0.08, pick(rand, [mats.woodDark, mats.iron, mats.cloth[2]]), 0, 0.38, 0, 7));
  }

  const armL = limb(cloth, 0.045, 0.2, 0.045);
  const armR = limb(cloth, 0.045, 0.2, 0.045);
  armL.position.set(-0.11, 0.22, 0);
  armR.position.set(0.11, 0.22, 0);
  add(hips, armL);
  add(hips, armR);

  const legL = limb(pants, 0.05, 0.26, 0.05);
  const legR = limb(pants, 0.05, 0.26, 0.05);
  legL.position.set(-0.045, 0.02, 0);
  legR.position.set(0.045, 0.02, 0);
  add(hips, legL);
  add(hips, legR);

  g.scale.setScalar(scale * 1.7);
  g.userData = {
    pose,
    armL,
    armR,
    legL,
    legR,
    hips,
    phase: rand() * Math.PI * 2,
    speed: randRange(rand, 0.55, 0.95),
  };

  if (pose === 'sit') {
    hips.position.y = 0.2;
    legL.rotation.x = -1.15;
    legR.rotation.x = -1.15;
    armL.rotation.x = -0.4;
    armR.rotation.x = -0.4;
  }
  if (pose === 'talk') {
    armR.rotation.z = -0.6;
  }
  return g;
}

export function updatePerson(person, t) {
  const u = person.userData;
  if (u.pose === 'walk') {
    const swing = Math.sin(t * 6.2 * u.speed + u.phase);
    u.legL.rotation.x = swing * 0.55;
    u.legR.rotation.x = -swing * 0.55;
    u.armL.rotation.x = -swing * 0.45;
    u.armR.rotation.x = swing * 0.45;
    u.hips.position.y = 0.28 + Math.abs(swing) * 0.015;
  } else if (u.pose === 'talk') {
    u.armR.rotation.z = -0.45 + Math.sin(t * 2.2 + u.phase) * 0.25;
    u.hips.rotation.y = Math.sin(t * 0.7 + u.phase) * 0.08;
  } else if (u.pose === 'sit') {
    u.hips.rotation.y = Math.sin(t * 0.5 + u.phase) * 0.05;
  } else if (u.pose === 'play') {
    u.armR.rotation.x = Math.sin(t * 8 + u.phase) * 0.5;
    u.armL.rotation.x = Math.cos(t * 8 + u.phase) * 0.4;
    u.hips.position.y = 0.28 + Math.abs(Math.sin(t * 4 + u.phase)) * 0.02;
  }
}

export function createHorse(mats, rand) {
  const g = new THREE.Group();
  const coat = rand() > 0.5 ? mats.horse : mats.horseBay;
  add(g, box(0.55, 0.28, 0.22, coat, 0, 0.42, 0));
  add(g, box(0.18, 0.16, 0.14, coat, 0.32, 0.52, 0));
  add(g, box(0.08, 0.22, 0.08, coat, 0.28, 0.62, 0));
  const legs = [];
  for (const [x, z] of [[-0.18, 0.07], [-0.18, -0.07], [0.16, 0.07], [0.16, -0.07]]) {
    const leg = limb(coat, 0.05, 0.28, 0.05);
    leg.position.set(x, 0.28, z);
    add(g, leg);
    legs.push(leg);
  }
  add(g, box(0.04, 0.16, 0.04, mats.woodDark, -0.3, 0.4, 0));
  g.userData.legs = legs;
  return g;
}

export function createCarriage(mats, rand) {
  const g = new THREE.Group();
  const bodyMat = rand() > 0.5 ? mats.carriage : mats.carriageGreen;
  add(g, box(0.7, 0.32, 0.42, bodyMat, -0.15, 0.38, 0));
  add(g, box(0.62, 0.28, 0.38, mats.cream, -0.15, 0.64, 0));
  add(g, box(0.66, 0.05, 0.4, mats.iron, -0.15, 0.8, 0));
  const wheels = [];
  for (const [x, z] of [[-0.38, 0.24], [-0.38, -0.24], [0.12, 0.24], [0.12, -0.24]]) {
    const wheel = cyl(0.14, 0.14, 0.04, mats.iron, x, 0.14, z, 10);
    wheel.rotation.x = Math.PI / 2;
    add(g, wheel);
    wheels.push(wheel);
  }
  const horse = createHorse(mats, rand);
  horse.position.set(0.72, 0, 0);
  add(g, horse);
  const driver = createPerson(mats, rand, 'sit');
  driver.position.set(0.12, 0.42, 0);
  driver.scale.multiplyScalar(0.85);
  add(g, driver);
  g.userData.wheels = wheels;
  g.userData.horse = horse;
  g.userData.driver = driver;
  return g;
}

export function createTrolley(mats) {
  const g = new THREE.Group();
  add(g, box(1.7, 0.55, 0.62, mats.trolley, 0, 0.48, 0));
  add(g, box(1.55, 0.38, 0.58, mats.cream, 0, 0.88, 0));
  add(g, box(1.72, 0.06, 0.64, mats.iron, 0, 1.1, 0));
  for (let i = -2; i <= 2; i++) {
    add(g, box(0.22, 0.24, 0.02, mats.window, i * 0.28, 0.9, 0.3));
    add(g, box(0.22, 0.24, 0.02, mats.window, i * 0.28, 0.9, -0.3));
  }
  const wheels = [];
  for (const x of [-0.55, 0.55]) {
    for (const z of [-0.28, 0.28]) {
      const wheel = cyl(0.12, 0.12, 0.05, mats.iron, x, 0.12, z, 10);
      wheel.rotation.x = Math.PI / 2;
      add(g, wheel);
      wheels.push(wheel);
    }
  }
  g.userData.wheels = wheels;
  return g;
}

export function createCar(mats, rand) {
  const g = new THREE.Group();
  const colors = [0x2a3a4a, 0x6e2420, 0xd8d2c4, 0x1f3a2c, 0x3a3a3c];
  const body = new THREE.MeshStandardMaterial({ color: pick(rand, colors), roughness: 0.4, metalness: 0.25 });
  add(g, box(0.85, 0.22, 0.4, body, 0, 0.22, 0));
  add(g, box(0.48, 0.18, 0.36, mats.window, -0.04, 0.4, 0));
  const wheels = [];
  for (const [x, z] of [[-0.26, 0.2], [-0.26, -0.2], [0.26, 0.2], [0.26, -0.2]]) {
    const wheel = cyl(0.09, 0.09, 0.05, mats.iron, x, 0.09, z, 8);
    wheel.rotation.x = Math.PI / 2;
    add(g, wheel);
    wheels.push(wheel);
  }
  g.userData.wheels = wheels;
  return g;
}

export function createRiverboat(mats) {
  const g = new THREE.Group();
  add(g, box(2.6, 0.28, 0.85, mats.boatHull, 0, 0.16, 0));
  add(g, box(1.7, 0.45, 0.7, mats.boat, -0.15, 0.5, 0));
  add(g, box(1.2, 0.38, 0.58, mats.cream, -0.2, 0.9, 0));
  add(g, cyl(0.08, 0.1, 0.55, mats.iron, 0.35, 1.15, 0, 8));
  const wheel = new THREE.Group();
  wheel.position.set(-1.15, 0.38, 0);
  add(wheel, cyl(0.38, 0.38, 0.12, mats.iron, 0, 0, 0, 12));
  for (let i = 0; i < 8; i++) {
    const paddle = box(0.08, 0.7, 0.04, mats.wood, 0, 0, 0);
    paddle.rotation.z = (i / 8) * Math.PI;
    add(wheel, paddle);
  }
  wheel.rotation.x = Math.PI / 2;
  add(g, wheel);
  g.userData.paddle = wheel;
  return g;
}

export function createPathWalker(person, points, speed) {
  return {
    person,
    points,
    speed,
    dist: Math.random() * 20,
  };
}

export function pointOnPath(points, dist) {
  const lengths = [];
  let total = 0;
  for (let i = 0; i < points.length; i++) {
    const a = points[i];
    const b = points[(i + 1) % points.length];
    const len = a.distanceTo(b);
    lengths.push(len);
    total += len;
  }
  let d = ((dist % total) + total) % total;
  for (let i = 0; i < points.length; i++) {
    if (d <= lengths[i]) {
      const a = points[i];
      const b = points[(i + 1) % points.length];
      const t = lengths[i] === 0 ? 0 : d / lengths[i];
      const pos = a.clone().lerp(b, t);
      const dir = b.clone().sub(a).normalize();
      return { pos, dir, total };
    }
    d -= lengths[i];
  }
  return { pos: points[0].clone(), dir: new THREE.Vector3(1, 0, 0), total };
}

export function updateWalker(walker, dt, t) {
  walker.dist += walker.speed * dt;
  const { pos, dir } = pointOnPath(walker.points, walker.dist);
  walker.person.position.copy(pos);
  walker.person.rotation.y = Math.atan2(dir.x, dir.z);
  updatePerson(walker.person, t);
}

export function updateVehicle(vehicle, dt, t, spin = 8) {
  if (vehicle.userData.wheels) {
    vehicle.userData.wheels.forEach((w) => {
      w.rotation.z += dt * spin;
    });
  }
  if (vehicle.userData.horse) {
    vehicle.userData.horse.userData.legs.forEach((leg, i) => {
      leg.rotation.x = Math.sin(t * 8 + i) * 0.4;
    });
    updatePerson(vehicle.userData.driver, t);
  }
  if (vehicle.userData.paddle) {
    vehicle.userData.paddle.rotation.z += dt * 2.4;
  }
}

export function createMusician(mats, rand) {
  const g = new THREE.Group();
  const person = createPerson(mats, rand, 'play');
  add(g, person);
  add(g, box(0.22, 0.06, 0.16, mats.woodDark, 0.18, 0.08, 0.12));
  add(g, cyl(0.03, 0.03, 0.28, mats.wood, 0.12, 0.42, 0.08, 6));
  g.userData.person = person;
  return g;
}

export function createCat(mats) {
  const g = new THREE.Group();
  add(g, box(0.16, 0.08, 0.08, mats.horse, 0, 0.08, 0));
  add(g, sph(0.045, mats.horse, 0.09, 0.12, 0, 6));
  const tail = box(0.02, 0.02, 0.12, mats.horse, -0.1, 0.1, 0);
  add(g, tail);
  g.userData.tail = tail;
  return g;
}
