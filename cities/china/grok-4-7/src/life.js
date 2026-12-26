import * as THREE from 'three';
import { heightAt, peninsulaCenter, findShore, isLand, oppositeShore } from './geo.js';
import { hash2 } from './noise.js';
import {
  makeBangbang,
  makeBoat,
  makeBus,
  makeGondola,
  makePerson,
  makeTaxi,
  makeTrainCar,
  poseIdle,
  poseWalk,
} from './kit.js';

function followCurve(obj, curve, t, lookAhead = 0.01, yOff = 0) {
  const u = ((t % 1) + 1) % 1;
  const p = curve.getPointAt(u);
  const q = curve.getPointAt((u + lookAhead) % 1);
  obj.position.set(p.x, p.y + yOff, p.z);
  obj.lookAt(q.x, p.y + yOff, q.z);
}

function roadCurve(points) {
  return new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.1);
}

function riverLoop(side) {
  const pts = [];
  for (let x = -16; x <= 18; x += 1.2) {
    const xx = Math.min(x, 14.5);
    const z = side > 0
      ? (findShore(xx, 1) + oppositeShore(xx, 1)) * 0.5
      : (findShore(xx, -1) + oppositeShore(xx, -1)) * 0.5;
    pts.push(new THREE.Vector3(x, 0.12, z + (side > 0 ? 0.35 : -0.35)));
  }
  for (let x = 18; x >= -16; x -= 1.2) {
    const xx = Math.min(x, 14.5);
    const z = side > 0
      ? (findShore(xx, 1) + oppositeShore(xx, 1)) * 0.5
      : (findShore(xx, -1) + oppositeShore(xx, -1)) * 0.5;
    pts.push(new THREE.Vector3(x, 0.12, z + (side > 0 ? -0.35 : 0.35)));
  }
  return new THREE.CatmullRomCurve3(pts, true, 'catmullrom', 0.2);
}

export function spawnLife(scene, extras) {
  const actors = {
    vehicles: [],
    people: [],
    boats: [],
    gondolas: [],
    train: [],
    birds: [],
  };

  const roadPts = extras.road.map((p) => p.clone());
  const road = roadCurve(roadPts);
  const roadBack = roadCurve(roadPts.map((p) => p.clone()).reverse());

  for (let i = 0; i < 7; i += 1) {
    const taxi = makeTaxi();
    taxi.scale.setScalar(1.55);
    scene.add(taxi);
    actors.vehicles.push({ mesh: taxi, curve: i % 2 ? road : roadBack, t: i / 7, speed: 0.035 + (i % 3) * 0.008, yOff: 0.02 });
  }

  for (let i = 0; i < 2; i += 1) {
    const bus = makeBus();
    bus.scale.setScalar(1.42);
    scene.add(bus);
    actors.vehicles.push({ mesh: bus, curve: i ? road : roadBack, t: 0.2 + i * 0.4, speed: 0.022, yOff: 0.02 });
  }

  const jialing = riverLoop(1);
  const yangtze = riverLoop(-1);
  for (let i = 0; i < 3; i += 1) {
    const boat = makeBoat();
    boat.scale.setScalar(1.5);
    scene.add(boat);
    actors.boats.push({ mesh: boat, curve: i === 2 ? jialing : yangtze, t: i * 0.28, speed: 0.018 + i * 0.004 });
  }

  extras.cable.curve && [0, 0.5].forEach((t, i) => {
    const gondola = makeGondola();
    gondola.scale.setScalar(1.72);
    scene.add(gondola);
    actors.gondolas.push({ mesh: gondola, curve: extras.cable.curve, t, dir: i === 0 ? 1 : -1, speed: 0.06 });
  });
  const g2 = makeGondola();
  g2.scale.setScalar(1.72);
  scene.add(g2);
  actors.gondolas.push({ mesh: g2, curve: extras.cable.curve, t: 0.25, dir: 1, speed: 0.06 });

  for (let i = 0; i < 4; i += 1) {
    const car = makeTrainCar(i === 0 ? 0x1f7a52 : 0x2f8f6b);
    car.scale.setScalar(1.48);
    scene.add(car);
    actors.train.push({ mesh: car, t: i * 0.02 });
  }

  const shirts = [0xc4452d, 0x2f5d8c, 0xe8dcc4, 0x3f6b3a, 0x6b4c7a, 0xd4a24a, 0x333333, 0xf0efe8];
  for (let i = 0; i < 36; i += 1) {
    const person = makePerson({
      shirt: shirts[i % shirts.length],
      pants: i % 2 ? 0x2b2b2b : 0x3a4450,
      scale: 1.48 + hash2(i, 3) * 0.22,
    });
    const x = -16 + hash2(i, 4) * 28;
    const z = peninsulaCenter(x) + (hash2(i, 5) > 0.5 ? 1.35 : -1.35);
    const y = heightAt(x, z);
    person.position.set(x, y, z);
    scene.add(person);
    actors.people.push({
      mesh: person,
      kind: 'wander',
      x,
      z,
      heading: hash2(i, 6) * Math.PI * 2,
      speed: 0.35 + hash2(i, 7) * 0.25,
      phase: hash2(i, 8) * 10,
    });
  }

  extras.stairs.forEach((step, i) => {
    if (i % 4 !== 0) return;
    const person = makePerson({ shirt: shirts[i % shirts.length], scale: 1.42 });
    person.position.copy(step);
    scene.add(person);
    actors.people.push({
      mesh: person,
      kind: 'stairs',
      index: i,
      dir: i % 8 === 0 ? 1 : -1,
      phase: i,
    });
  });

  for (let i = 0; i < 8; i += 1) {
    const porter = makeBangbang();
    const x = -6 + i * 1.5;
    const z = peninsulaCenter(x) + 1.45;
    porter.position.set(x, heightAt(x, z), z);
    scene.add(porter);
    actors.people.push({
      mesh: porter,
      kind: 'wander',
      x,
      z,
      heading: 0.4,
      speed: 0.28,
      phase: i,
    });
  }

  const plazaPeople = [
    [-2.1, 1.4],
    [-1.4, -0.8],
    [-2.8, 0.2],
    [14.6, 0.4],
    [15.1, -0.3],
    [-8.4, 0.4],
  ];
  plazaPeople.forEach(([x, z], i) => {
    const person = makePerson({ shirt: shirts[(i + 2) % shirts.length], scale: 1.42 });
    person.position.set(x, heightAt(x, z), z);
    scene.add(person);
    actors.people.push({ mesh: person, kind: 'idle', phase: i * 0.7 });
  });

  const viewers = [
    [3.7, findShore(3.7, 1) - 0.35],
    [4.6, findShore(4.6, 1) - 0.28],
    [5.5, findShore(5.5, 1) - 0.32],
    [-13.4, findShore(-13.4, 1) - 0.2],
    [-15.0, findShore(-15.0, 1) - 0.22],
  ];
  viewers.forEach(([x, z], i) => {
    const person = makePerson({ shirt: shirts[(i + 4) % shirts.length], scale: 1.4 });
    person.position.set(x, heightAt(x, z), z);
    scene.add(person);
    actors.people.push({ mesh: person, kind: 'idle', phase: i * 0.9 });
  });

  for (let i = 0; i < 8; i += 1) {
    const bird = new THREE.Group();
    const wingM = new THREE.MeshStandardMaterial({ color: 0x2a2a2a });
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 6), wingM);
    const wingL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.01, 0.05), wingM);
    const wingR = wingL.clone();
    wingL.position.x = -0.08;
    wingR.position.x = 0.08;
    bird.add(body, wingL, wingR);
    bird.userData = { wingL, wingR };
    scene.add(bird);
    actors.birds.push({ mesh: bird, phase: i * 0.8, radius: 8 + i, height: 8 + (i % 3) });
  }

  return actors;
}

export function updateLife(actors, extras, t, dt) {
  actors.vehicles.forEach((v) => {
    v.t += v.speed * dt;
    if (v.t > 1) v.t -= 1;
    followCurve(v.mesh, v.curve, v.t, 0.012, v.yOff);
    const p = v.mesh.position;
    p.y = heightAt(p.x, p.z) + 0.02;
  });

  actors.boats.forEach((b) => {
    b.t = (b.t + b.speed * dt) % 1;
    followCurve(b.mesh, b.curve, b.t, 0.01, 0);
    b.mesh.position.y = 0.1 + Math.sin(t * 2 + b.t * 8) * 0.03;
    b.mesh.rotation.z = Math.sin(t * 1.6 + b.t * 6) * 0.04;
  });

  actors.gondolas.forEach((g) => {
    g.t += g.dir * g.speed * dt;
    if (g.t > 1) {
      g.t = 1;
      g.dir = -1;
    }
    if (g.t < 0) {
      g.t = 0;
      g.dir = 1;
    }
    const p = g.curve.getPoint(g.t);
    g.mesh.position.set(p.x, p.y - 0.78, p.z);
    g.mesh.rotation.z = Math.sin(t * 1.5 + g.t * 4) * 0.05;
  });

  actors.train.forEach((car) => {
    car.t = (car.t + dt * 0.035) % 1;
    followCurve(car.mesh, extras.railCurve, car.t, 0.008, 0.08);
  });

  actors.people.forEach((p) => {
    if (p.kind === 'wander') {
      p.heading += Math.sin(t * 0.3 + p.phase) * 0.4 * dt;
      const nx = p.x + Math.cos(p.heading) * p.speed * dt;
      const nz = p.z + Math.sin(p.heading) * p.speed * dt;
      const nearRoad = Math.abs(nz - peninsulaCenter(nx)) < 2.15;
      if (isLand(nx, nz, 1.0) && heightAt(nx, nz) > 0.4 && nearRoad) {
        p.x = nx;
        p.z = nz;
      } else {
        p.heading += Math.PI * 0.6;
      }
      p.mesh.position.set(p.x, heightAt(p.x, p.z), p.z);
      p.mesh.rotation.y = -p.heading + Math.PI / 2;
      poseWalk(p.mesh, t + p.phase, 7);
      if (p.mesh.children.length > 1) {
        p.mesh.rotation.z = Math.sin(t * 2.2 + p.phase) * 0.04;
      }
    } else if (p.kind === 'stairs') {
      p.index += p.dir * dt * 6;
      if (p.index >= extras.stairs.length - 1) {
        p.index = extras.stairs.length - 1;
        p.dir = -1;
      }
      if (p.index <= 0) {
        p.index = 0;
        p.dir = 1;
      }
      const i0 = Math.floor(p.index);
      const i1 = Math.min(extras.stairs.length - 1, i0 + 1);
      const a = extras.stairs[i0];
      const b = extras.stairs[i1];
      const f = p.index - i0;
      p.mesh.position.lerpVectors(a, b, f);
      p.mesh.lookAt(b.x, p.mesh.position.y, b.z + p.dir);
      poseWalk(p.mesh, t + p.phase, 8);
    } else if (p.kind === 'idle') {
      poseIdle(p.mesh, t + p.phase);
    }
  });

  extras.hotpot.forEach((table, ti) => {
    table.steam.forEach((s, i) => {
      s.position.y = 0.78 + ((t * 0.35 + i * 0.12 + ti) % 0.62);
      s.material.opacity = 0.38 * (1 - (s.position.y - 0.78) / 0.62);
      s.scale.setScalar(1 + (s.position.y - 0.78) * 1.5);
    });
  });

  extras.trees.forEach((tree) => {
    tree.rotation.z = Math.sin(t * tree.userData.sway + tree.userData.phase) * 0.04;
    tree.rotation.x = Math.cos(t * tree.userData.sway * 0.8 + tree.userData.phase) * 0.03;
  });

  extras.clouds.clouds.forEach((c, i) => {
    c.position.x += dt * (0.25 + (i % 3) * 0.05);
    if (c.position.x > 32) c.position.x = -32;
  });

  extras.lanterns.forEach((lantern, i) => {
    lantern.rotation.z = Math.sin(t * 1.3 + i) * 0.1;
    const baseY = lantern.userData.baseY ?? lantern.position.y;
    lantern.position.y = baseY + Math.sin(t * 1.6 + i) * 0.035;
    if (lantern.userData.paper) {
      lantern.userData.paper.emissiveIntensity = 0.75 + 0.25 * Math.sin(t * 2.1 + i);
    }
  });

  extras.mist.rotation.y = t * 0.02;
  extras.mist.position.y = Math.sin(t * 0.3) * 0.15;

  actors.birds.forEach((b) => {
    const a = t * 0.25 + b.phase;
    b.mesh.position.set(Math.cos(a) * b.radius, b.height + Math.sin(a * 2) * 0.4, Math.sin(a) * b.radius * 0.7);
    b.mesh.rotation.y = -a;
    b.mesh.userData.wingL.rotation.z = Math.sin(t * 10 + b.phase) * 0.5;
    b.mesh.userData.wingR.rotation.z = -Math.sin(t * 10 + b.phase) * 0.5;
  });
}
