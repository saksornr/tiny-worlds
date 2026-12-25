import * as THREE from "three";

const KOI_COLORS = [0xff6b35, 0xffffff, 0xff4444, 0xffaa00, 0xcc6633];

export function createKoi(index = 0) {
  const fish = new THREE.Group();
  const color = KOI_COLORS[index % KOI_COLORS.length];
  const body = new THREE.Mesh(
    new THREE.SphereGeometry(0.12, 8, 6),
    new THREE.MeshStandardMaterial({
      color,
      roughness: 0.4,
      metalness: 0.15,
    })
  );
  body.scale.set(1.6, 0.6, 0.7);
  fish.add(body);

  const tail = new THREE.Mesh(
    new THREE.ConeGeometry(0.08, 0.18, 4),
    new THREE.MeshStandardMaterial({ color, roughness: 0.45 })
  );
  tail.rotation.z = Math.PI / 2;
  tail.position.x = -0.22;
  fish.add(tail);

  fish.userData.tail = tail;
  fish.userData.wander = Math.random() * 100;
  return fish;
}

export function createKoiAgent(bounds, speed = 0.3) {
  const center = bounds.center || { x: 0, z: 0 };
  const radius = bounds.radius || 2;
  return {
    x: center.x + (Math.random() - 0.5) * radius,
    z: center.z + (Math.random() - 0.5) * radius,
    angle: Math.random() * Math.PI * 2,
    speed,
    turn: (Math.random() - 0.5) * 0.02,
    bounds: { ...center, radius },
    depth: 0.3 + Math.random() * 0.15,
  };
}

export function updateKoi(agent, fish, time, dt) {
  agent.angle += agent.turn;
  agent.x += Math.cos(agent.angle) * agent.speed * dt;
  agent.z += Math.sin(agent.angle) * agent.speed * dt;

  const dx = agent.x - agent.bounds.x;
  const dz = agent.z - agent.bounds.z;
  const dist = Math.sqrt(dx * dx + dz * dz);
  if (dist > agent.bounds.radius) {
    agent.turn += 0.05;
  }
  agent.turn += (Math.random() - 0.5) * 0.01;
  agent.turn = Math.max(-0.04, Math.min(0.04, agent.turn));

  fish.position.set(agent.x, agent.depth, agent.z);
  fish.rotation.y = -agent.angle;
  if (fish.userData.tail) {
    fish.userData.tail.rotation.y = Math.sin(time * 8 + agent.wander) * 0.4;
  }
}