import * as THREE from 'three';

export function createBambooRaft() {
  const g = new THREE.Group();
  const bambooMat = new THREE.MeshStandardMaterial({ color: 0xc4a574, roughness: 0.95 });
  for (let i = -2; i <= 2; i++) {
    const log = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.1, 2.4, 6),
      bambooMat
    );
    log.rotation.z = Math.PI / 2;
    log.position.y = 0.08;
    log.position.z = i * 0.22;
    g.add(log);
  }
  const fisher = new THREE.Group();
  const hat = new THREE.Mesh(
    new THREE.ConeGeometry(0.35, 0.15, 12),
    new THREE.MeshStandardMaterial({ color: 0x3a3028, roughness: 0.9 })
  );
  hat.position.y = 0.95;
  fisher.add(hat);
  const torso = new THREE.Mesh(
    new THREE.CylinderGeometry(0.1, 0.12, 0.3, 8),
    new THREE.MeshStandardMaterial({ color: 0x4a5a6a })
  );
  torso.position.y = 0.65;
  fisher.add(torso);
  fisher.position.set(0, 0.05, 0);
  g.add(fisher);

  const bird = new THREE.Mesh(
    new THREE.SphereGeometry(0.08, 8, 8),
    new THREE.MeshStandardMaterial({ color: 0x1a1a1a })
  );
  bird.position.set(0.35, 0.35, 0.5);
  g.add(bird);
  g.userData.bird = bird;

  return g;
}

export function createRaftFleet() {
  const rafts = [];
  const group = new THREE.Group();
  const paths = [
    { z: 0.5, x0: -18, x1: 18, speed: 0.012, y: 0.02 },
    { z: -1.2, x0: 16, x1: -16, speed: 0.009, y: 0.02 },
    { z: 2.2, x0: -14, x1: 14, speed: 0.011, y: 0.02 },
  ];
  paths.forEach((path, i) => {
    const raft = createBambooRaft();
    raft.scale.setScalar(0.85 + i * 0.05);
    group.add(raft);
    rafts.push({ mesh: raft, ...path, t: i * 0.33 });
  });
  return { group, rafts };
}

export function updateRafts(rafts, time) {
  for (const r of rafts) {
    r.t += r.speed;
    const phase = ((r.t % 1) + 1) % 1;
    r.mesh.position.x = r.x0 + (r.x1 - r.x0) * phase;
    r.mesh.position.z = r.z;
    r.mesh.position.y = r.y + Math.sin(time * 1.5 + r.z * 2) * 0.04;
    r.mesh.rotation.y = r.x1 > r.x0 ? Math.PI / 2 : -Math.PI / 2;
    r.mesh.rotation.z = Math.sin(time * 2 + r.z) * 0.03;
    if (r.mesh.userData.bird) {
      r.mesh.userData.bird.position.y =
        0.35 + Math.sin(time * 4) * 0.05;
    }
  }
}