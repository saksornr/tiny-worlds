import * as THREE from "three";

export function createCherryTree() {
  const tree = new THREE.Group();
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.2, 1.6, 8),
    new THREE.MeshStandardMaterial({ color: 0x4a3828, roughness: 0.9 })
  );
  trunk.position.y = 0.8;
  trunk.castShadow = true;
  tree.add(trunk);

  const blossom = new THREE.MeshStandardMaterial({
    color: 0xffb7c5,
    roughness: 0.8,
  });
  const clusters = 6;
  for (let i = 0; i < clusters; i++) {
    const blob = new THREE.Mesh(
      new THREE.SphereGeometry(0.35 + Math.random() * 0.25, 8, 8),
      blossom
    );
    const a = (i / clusters) * Math.PI * 2;
    blob.position.set(Math.cos(a) * 0.5, 1.8 + Math.random() * 0.4, Math.sin(a) * 0.5);
    blob.castShadow = true;
    tree.add(blob);
  }
  tree.userData.animateSway = true;
  tree.userData.swayOffset = Math.random() * 6;
  return tree;
}

export function createMoonGate(radius = 1.1) {
  const gate = new THREE.Group();
  const stone = new THREE.MeshStandardMaterial({ color: 0x9a9088, roughness: 0.88 });
  const wallL = new THREE.Mesh(new THREE.BoxGeometry(0.35, 2.4, 0.35), stone);
  wallL.position.set(-radius - 0.2, 1.2, 0);
  gate.add(wallL);
  const wallR = wallL.clone();
  wallR.position.x = radius + 0.2;
  gate.add(wallR);
  const top = new THREE.Mesh(new THREE.BoxGeometry(radius * 2 + 0.7, 0.35, 0.35), stone);
  top.position.y = 2.35;
  gate.add(top);

  const curve = new THREE.EllipseCurve(0, 1.35, radius, radius * 1.05, 0, Math.PI, false, 0);
  const pts = curve.getPoints(32);
  const archShape = new THREE.Shape();
  archShape.moveTo(pts[0].x, pts[0].y);
  pts.forEach((p) => archShape.lineTo(p.x, p.y));
  archShape.lineTo(-radius, 0);
  archShape.lineTo(radius, 0);
  archShape.closePath();

  const frame = new THREE.Mesh(
    new THREE.ExtrudeGeometry(archShape, { depth: 0.35, bevelEnabled: false }),
    stone
  );
  frame.position.z = -0.175;
  gate.add(frame);

  const opening = new THREE.Mesh(
    new THREE.RingGeometry(radius - 0.05, radius + 0.08, 32, 1, 0, Math.PI),
    new THREE.MeshStandardMaterial({ color: 0xb8a898, roughness: 0.9, side: THREE.DoubleSide })
  );
  opening.position.set(0, 1.35, 0.02);
  gate.add(opening);

  return gate;
}

export function createDock(length = 3) {
  const dock = new THREE.Group();
  const plankMat = new THREE.MeshStandardMaterial({ color: 0x5c4030, roughness: 0.85 });
  for (let i = 0; i < length * 4; i++) {
    const plank = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.05, 0.75),
      plankMat
    );
    plank.position.set((i % 2) * 0.23, 0.08, -i * 0.2);
    plank.receiveShadow = true;
    dock.add(plank);
  }
  const postGeo = new THREE.CylinderGeometry(0.05, 0.06, 0.5, 6);
  [0, length * 0.8].forEach((z) => {
    [-0.3, 0.3].forEach((x) => {
      const post = new THREE.Mesh(postGeo, plankMat);
      post.position.set(x, 0.15, -z);
      dock.add(post);
    });
  });
  return dock;
}

export function createKite() {
  const kite = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.ConeGeometry(0.35, 0.7, 4),
    new THREE.MeshStandardMaterial({ color: 0xc41e3a, roughness: 0.5, side: THREE.DoubleSide })
  );
  body.rotation.x = Math.PI;
  body.rotation.y = Math.PI / 4;
  kite.add(body);
  const tail = new THREE.Group();
  for (let i = 0; i < 5; i++) {
    const bow = new THREE.Mesh(
      new THREE.SphereGeometry(0.05, 6, 6),
      new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0xffd700 : 0xc41e3a })
    );
    bow.position.y = -0.35 - i * 0.12;
    tail.add(bow);
  }
  kite.add(tail);
  kite.userData.kite = true;
  return kite;
}

export function animateKite(kite, time) {
  kite.position.y = 11 + Math.sin(time * 0.4) * 0.5;
  kite.position.x = 6 + Math.sin(time * 0.25) * 2;
  kite.rotation.z = Math.sin(time * 0.6) * 0.15;
  kite.rotation.y = time * 0.15;
}