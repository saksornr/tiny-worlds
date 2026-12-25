import * as THREE from "three";

export function createBoat(style = 0) {
  const boat = new THREE.Group();
  const hullMat = new THREE.MeshStandardMaterial({
    color: style === 0 ? 0x5c3a21 : 0x3d2818,
    roughness: 0.8,
  });
  const hullShape = new THREE.Shape();
  hullShape.moveTo(-0.6, 0);
  hullShape.quadraticCurveTo(-0.65, 0.2, -0.4, 0.25);
  hullShape.lineTo(0.5, 0.22);
  hullShape.quadraticCurveTo(0.7, 0.15, 0.65, 0);
  hullShape.lineTo(-0.6, 0);

  const hull = new THREE.Mesh(
    new THREE.ExtrudeGeometry(hullShape, { depth: 0.35, bevelEnabled: false }),
    hullMat
  );
  hull.rotation.x = -Math.PI / 2;
  hull.position.y = 0.08;
  hull.castShadow = true;
  boat.add(hull);

  const canopy = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.04, 0.4),
    new THREE.MeshStandardMaterial({ color: 0x2a4a5c })
  );
  canopy.position.set(-0.05, 0.45, 0);
  boat.add(canopy);
  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.02, 0.02, 0.5, 6),
    new THREE.MeshStandardMaterial({ color: WOOD_COLOR() })
  );
  pole.position.set(-0.3, 0.3, 0);
  boat.add(pole);

  if (style === 1) {
    const lantern = new THREE.Mesh(
      new THREE.SphereGeometry(0.08, 8, 8),
      new THREE.MeshStandardMaterial({
        color: 0xff5544,
        emissive: 0xff3300,
        emissiveIntensity: 0.6,
      })
    );
    lantern.position.set(0.2, 0.35, 0);
    boat.add(lantern);
    boat.userData.lantern = lantern;
  }

  const oarL = createOar();
  oarL.position.set(-0.35, 0.15, 0.22);
  oarL.rotation.z = 0.4;
  boat.add(oarL);
  boat.userData.oar = oarL;

  boat.userData.bobOffset = Math.random() * 10;
  return boat;
}

function WOOD_COLOR() {
  return 0x4a3528;
}

function createOar() {
  const oar = new THREE.Group();
  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.02, 0.025, 0.7, 6),
    new THREE.MeshStandardMaterial({ color: WOOD_COLOR() })
  );
  shaft.rotation.z = Math.PI / 2;
  shaft.position.x = 0.2;
  oar.add(shaft);
  const blade = new THREE.Mesh(
    new THREE.BoxGeometry(0.15, 0.04, 0.22),
    new THREE.MeshStandardMaterial({ color: 0x6a5040 })
  );
  blade.position.set(0.55, 0, 0);
  oar.add(blade);
  return oar;
}

export function createBoatAgent(curve, speed = 0.04, offset = 0) {
  return {
    curve,
    speed,
    t: offset % 1,
    direction: 1,
  };
}

export function updateBoat(agent, boat, time, dt, waterY = 0.02) {
  agent.t += agent.speed * dt * agent.direction * 0.15;
  if (agent.t > 1) {
    agent.t = 1;
    agent.direction = -1;
  } else if (agent.t < 0) {
    agent.t = 0;
    agent.direction = 1;
  }

  const pos = agent.curve.getPointAt(agent.t);
  const tangent = agent.curve.getTangentAt(agent.t).normalize();

  boat.position.set(pos.x, waterY, pos.z);
  boat.position.y += Math.sin(time * 1.5 + boat.userData.bobOffset) * 0.03;
  boat.rotation.y = Math.atan2(tangent.x, tangent.z);
  boat.rotation.z = Math.sin(time * 1.2 + boat.userData.bobOffset) * 0.04;

  if (boat.userData.oar) {
    boat.userData.oar.rotation.x = Math.sin(time * 3) * 0.35;
  }
}