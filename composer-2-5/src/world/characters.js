import * as THREE from "three";

const ROBE_COLORS = [0x2c4a6e, 0x5c3d2e, 0x4a5c3a, 0x6b4a5a, 0x8b6914];

export function createInhabitant(colorIndex = 0) {
  const person = new THREE.Group();
  const skin = new THREE.MeshStandardMaterial({ color: 0xe8c4a8, roughness: 0.7 });
  const robe = new THREE.MeshStandardMaterial({
    color: ROBE_COLORS[colorIndex % ROBE_COLORS.length],
    roughness: 0.75,
  });

  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.35, 8), robe);
  body.position.y = 0.42;
  person.add(body);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), skin);
  head.position.y = 0.72;
  person.add(head);

  const hat = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.16, 0.06, 8),
    new THREE.MeshStandardMaterial({ color: 0x1a1a1a })
  );
  hat.position.y = 0.82;
  person.add(hat);

  const legGeo = new THREE.CylinderGeometry(0.04, 0.05, 0.18, 6);
  const legL = new THREE.Mesh(legGeo, robe);
  legL.position.set(-0.05, 0.12, 0);
  person.add(legL);
  const legR = legL.clone();
  legR.position.x = 0.05;
  person.add(legR);

  const armGeo = new THREE.CylinderGeometry(0.035, 0.04, 0.2, 6);
  const armL = new THREE.Mesh(armGeo, robe);
  armL.position.set(-0.14, 0.48, 0);
  armL.rotation.z = 0.3;
  person.add(armL);
  const armR = armL.clone();
  armR.position.x = 0.14;
  armR.rotation.z = -0.3;
  person.add(armR);

  person.userData.legs = [legL, legR];
  person.userData.arms = [armL, armR];
  person.userData.body = body;
  person.scale.setScalar(0.85);

  return person;
}

export function createWalker(path, speed = 0.08, offset = 0, action = "walk") {
  const curve =
    path instanceof THREE.Curve
      ? path
      : new THREE.CatmullRomCurve3(path, false, "catmullrom", 0.5);

  return {
    curve,
    speed,
    t: offset % 1,
    action,
    sitTime: 0,
    wander: Math.random() * 1000,
  };
}

export function updateWalker(agent, person, time, dt) {
  if (agent.action === "sit") {
    agent.sitTime += dt;
    person.userData.legs.forEach((leg, i) => {
      leg.rotation.x = i === 0 ? 1.2 : -0.3;
    });
    person.userData.arms.forEach((arm) => {
      arm.rotation.x = -0.5;
    });
    if (agent.sitTime > 4 + (agent.wander % 3)) {
      agent.action = "walk";
      agent.sitTime = 0;
    }
    return;
  }

  agent.t = (agent.t + agent.speed * dt * 0.12) % 1;
  const pos = agent.curve.getPointAt(agent.t);
  const tangent = agent.curve.getTangentAt(agent.t).normalize();

  person.position.copy(pos);
  person.position.y = 0;
  person.lookAt(pos.clone().add(tangent));

  const stride = Math.sin(time * 6 + agent.wander) * 0.6;
  person.userData.legs[0].rotation.x = stride;
  person.userData.legs[1].rotation.x = -stride;
  person.userData.arms[0].rotation.x = -stride * 0.5;
  person.userData.arms[1].rotation.x = stride * 0.5;

  if (agent.action === "walk" && Math.random() < 0.0008) {
    agent.action = "sit";
  }
}

export function createSitter(position, facing) {
  const person = createInhabitant(Math.floor(Math.random() * 5));
  person.position.copy(position);
  person.lookAt(facing);
  person.userData.legs.forEach((leg, i) => {
    leg.rotation.x = i === 0 ? 1.2 : -0.3;
  });
  person.userData.arms.forEach((arm) => {
    arm.rotation.x = -0.4 + Math.sin(person.id) * 0.2;
  });
  return person;
}