import * as THREE from 'three';

function makeScooter() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(0.5, 0.35, 1.1),
    new THREE.MeshStandardMaterial({ color: 0x00aa88, roughness: 0.5, metalness: 0.2 })
  );
  body.position.y = 0.35;
  g.add(body);
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.6 });
  for (const [wx, wz] of [
    [-0.22, 0.35],
    [0.22, 0.35],
    [-0.22, -0.35],
    [0.22, -0.35],
  ]) {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.08, 12), wheelMat);
    w.rotation.z = Math.PI / 2;
    w.position.set(wx, 0.14, wz);
    g.add(w);
  }
  return g;
}

function makeTourBus() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(1.4, 0.9, 2.8),
    new THREE.MeshStandardMaterial({ color: 0xf4c430, roughness: 0.4 })
  );
  body.position.y = 0.65;
  g.add(body);
  const win = new THREE.Mesh(
    new THREE.BoxGeometry(1.2, 0.45, 0.05),
    new THREE.MeshStandardMaterial({
      color: 0x88ccff,
      transparent: true,
      opacity: 0.7,
    })
  );
  win.position.set(0, 0.85, 1.42);
  g.add(win);
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x222222 });
  for (const z of [0.9, -0.9]) {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.12, 12), wheelMat);
    w.rotation.z = Math.PI / 2;
    w.position.set(0.75, 0.22, z);
    g.add(w);
    const w2 = w.clone();
    w2.position.x = -0.75;
    g.add(w2);
  }
  return g;
}

export function createVehicles() {
  const list = [];
  const group = new THREE.Group();

  const routes = [
    { mesh: makeTourBus(), from: { x: -14, z: 8 }, to: { x: 12, z: 8 }, speed: 0.04 },
    { mesh: makeScooter(), from: { x: 10, z: -2 }, to: { x: -6, z: 5 }, speed: 0.06 },
    { mesh: makeScooter(), from: { x: -8, z: 10 }, to: { x: 4, z: -6 }, speed: 0.055 },
    { mesh: makeTourBus(), from: { x: 8, z: -10 }, to: { x: -10, z: 4 }, speed: 0.035 },
  ];

  for (const r of routes) {
    r.mesh.position.set(r.from.x, 0, r.from.z);
    const dx = r.to.x - r.from.x;
    const dz = r.to.z - r.from.z;
    r.mesh.rotation.y = Math.atan2(dx, dz);
    group.add(r.mesh);
    list.push({ ...r, t: Math.random(), dx, dz });
  }
  return { group, list };
}

export function updateVehicles(list, dt) {
  for (const v of list) {
    v.t += v.speed * dt;
    if (v.t > 1) {
      v.t -= 1;
      const tmp = { ...v.from };
      v.from = { ...v.to };
      v.to = tmp;
      v.dx = v.to.x - v.from.x;
      v.dz = v.to.z - v.from.z;
      v.mesh.rotation.y = Math.atan2(v.dx, v.dz);
    }
    v.mesh.position.x = v.from.x + v.dx * v.t;
    v.mesh.position.z = v.from.z + v.dz * v.t;
  }
}