import * as THREE from "three";
import { mulberry32, pick } from "./rng.js";

const SKIN = [0xd4a574, 0x8d5524, 0xf1c27d, 0xe0ac69];
const SHIRT = [0xe74c3c, 0x3498db, 0x9b59b6, 0x1abc9c, 0xf1c40f, 0xecf0f1];

export function createPedestrians(scene, count = 48) {
  const rng = mulberry32(42);
  const pedestrians = [];
  const routePool = buildRoutes();

  for (let i = 0; i < count; i++) {
    const person = buildPerson(rng);
    const route = pick(rng, routePool);
    person.userData.route = route;
    person.userData.t = rng();
    person.userData.speed = 0.3 + rng() * 0.4;
    person.userData.idlePhase = rng() * Math.PI * 2;
    person.userData.behavior = rng() > 0.85 ? "sit" : "walk";
    scene.add(person);
    pedestrians.push(person);
  }

  const musicians = createStreetMusicians(scene);
  pedestrians.push(...musicians);

  return pedestrians;
}

function buildRoutes() {
  const routes = [];
  for (let gz = -3; gz <= 3; gz++) {
    routes.push({
      type: "line",
      x: 0,
      z0: gz * 22 - 8,
      z1: gz * 22 + 8,
    });
    routes.push({
      type: "line",
      typeAxis: "x",
      x0: gz * 22 - 8,
      x1: gz * 22 + 8,
      z: 0,
    });
  }
  routes.push({ type: "circle", cx: 0, cz: 0, r: 10, behavior: "walk" });
  routes.push({ type: "circle", cx: -35, cz: -88, r: 3, behavior: "sit" });
  return routes;
}

function buildPerson(rng) {
  const g = new THREE.Group();
  const skin = new THREE.MeshStandardMaterial({
    color: pick(rng, SKIN),
    roughness: 0.8,
  });
  const shirt = new THREE.MeshStandardMaterial({
    color: pick(rng, SHIRT),
    roughness: 0.85,
  });
  const pants = new THREE.MeshStandardMaterial({
    color: 0x2c3e50,
    roughness: 0.9,
  });

  const legL = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.1, 0.7, 6),
    pants
  );
  legL.position.set(-0.1, 0.35, 0);
  legL.userData.leg = "L";
  g.add(legL);
  const legR = legL.clone();
  legR.position.x = 0.1;
  legR.userData.leg = "R";
  g.add(legR);

  const torso = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.25, 0.65, 8),
    shirt
  );
  torso.position.y = 1;
  g.add(torso);

  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 8, 8),
    skin
  );
  head.position.y = 1.55;
  g.add(head);

  const armL = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.05, 0.5, 6),
    shirt
  );
  armL.position.set(-0.28, 1.05, 0);
  armL.rotation.z = 0.3;
  armL.userData.arm = "L";
  g.add(armL);
  const armR = armL.clone();
  armR.position.x = 0.28;
  armR.rotation.z = -0.3;
  armR.userData.arm = "R";
  g.add(armR);

  g.userData.legs = [legL, legR];
  g.userData.arms = [armL, armR];
  return g;
}

function createStreetMusicians(scene) {
  const group = new THREE.Group();
  group.position.set(8, 0, 15);

  const tuba = buildPerson(mulberry32(7));
  tuba.scale.setScalar(1.1);
  tuba.userData.behavior = "musician";
  tuba.userData.instrument = "tuba";

  const horn = new THREE.Mesh(
    new THREE.TorusGeometry(0.35, 0.08, 8, 12, Math.PI * 1.2),
    new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.8 })
  );
  horn.position.set(0.4, 1.2, 0.3);
  horn.rotation.set(0.5, 0, -0.8);
  tuba.add(horn);
  group.add(tuba);

  const singer = buildPerson(mulberry32(9));
  singer.position.set(-1.5, 0, 0.5);
  singer.userData.behavior = "musician";
  group.add(singer);

  const instrumentCase = new THREE.Mesh(
    new THREE.BoxGeometry(1.2, 0.15, 0.5),
    new THREE.MeshStandardMaterial({ color: 0x5c3317 })
  );
  instrumentCase.position.set(1.2, 0.08, 0);
  instrumentCase.rotation.y = 0.4;
  group.add(instrumentCase);

  scene.add(group);
  tuba.userData.route = { type: "static" };
  singer.userData.route = { type: "static" };
  return [tuba, singer];
}

function positionOnRoute(route, t) {
  const phase = t % 1;
  if (route.type === "line") {
    if (route.typeAxis === "x") {
      const x = THREE.MathUtils.lerp(route.x0, route.x1, phase);
      return { x, z: route.z, angle: phase < 0.5 ? Math.PI / 2 : -Math.PI / 2 };
    }
    const z = THREE.MathUtils.lerp(route.z0, route.z1, phase);
    return { x: route.x, z, angle: phase < 0.5 ? 0 : Math.PI };
  }
  if (route.type === "circle") {
    const ang = phase * Math.PI * 2;
    return {
      x: route.cx + Math.cos(ang) * route.r,
      z: route.cz + Math.sin(ang) * route.r,
      angle: ang + Math.PI / 2,
    };
  }
  return { x: 0, z: 0, angle: 0 };
}

export function updatePedestrians(pedestrians, dt, time) {
  for (const p of pedestrians) {
    const route = p.userData.route;
    if (!route || route.type === "static") {
      if (p.userData.behavior === "musician") {
        animateMusician(p, time);
      }
      continue;
    }

    if (p.userData.behavior === "sit" || route.behavior === "sit") {
      p.position.set(route.cx ?? -35, 0, route.cz ?? -88);
      p.rotation.y = Math.sin(time * 0.5 + p.userData.idlePhase) * 0.2;
      p.userData.legs?.forEach((leg) => {
        leg.rotation.x = -Math.PI / 2.2;
        leg.position.y = 0.25;
      });
      continue;
    }

    p.userData.t += dt * p.userData.speed * 0.15;
    const pos = positionOnRoute(route, p.userData.t);
    p.position.set(pos.x, 0, pos.z);
    p.rotation.y = pos.angle;

    const walkCycle = Math.sin(time * 8 + p.userData.idlePhase);
    p.userData.legs?.forEach((leg, i) => {
      leg.rotation.x = walkCycle * (i === 0 ? 1 : -1) * 0.45;
    });
    p.userData.arms?.forEach((arm, i) => {
      arm.rotation.x = walkCycle * (i === 0 ? -1 : 1) * 0.35;
    });
    p.position.y = Math.abs(Math.sin(time * 16)) * 0.03;
  }
}

function animateMusician(p, time) {
  if (p.userData.instrument === "tuba") {
    p.rotation.y = Math.sin(time * 0.3) * 0.15;
    p.userData.arms?.forEach((arm) => {
      arm.rotation.x = -0.5 + Math.sin(time * 2) * 0.08;
    });
  } else {
    p.position.y = Math.sin(time * 3) * 0.02;
    p.userData.arms?.forEach((arm, i) => {
      arm.rotation.z = (i === 0 ? 0.8 : -0.8) + Math.sin(time * 4) * 0.2;
    });
  }
}