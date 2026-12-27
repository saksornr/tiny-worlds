import * as THREE from "three";

export function addDelightfulDetails(scene) {
  addBourbonArch(scene);
  addConfetti(scene);
  addSecondLineParasol(scene);
}

function addBourbonArch(parent) {
  const arch = new THREE.Group();
  const iron = new THREE.MeshStandardMaterial({
    color: 0x141414,
    metalness: 0.85,
    roughness: 0.3,
  });

  for (const sx of [-1, 1]) {
    const pillar = new THREE.Mesh(
      new THREE.BoxGeometry(0.4, 5.5, 0.4),
      iron
    );
    pillar.position.set(sx * 2.2, 2.75, 0);
    arch.add(pillar);
  }

  const top = new THREE.Mesh(
    new THREE.TorusGeometry(2.3, 0.12, 8, 24, Math.PI),
    iron
  );
  top.rotation.z = Math.PI;
  top.position.y = 5.5;
  arch.add(top);

  const letters = new THREE.Group();
  const signMat = new THREE.MeshStandardMaterial({
    color: 0xffe066,
    emissive: 0xff8800,
    emissiveIntensity: 0.35,
  });
  const bar = new THREE.Mesh(
    new THREE.BoxGeometry(3.5, 0.35, 0.08),
    signMat
  );
  bar.position.y = 4.8;
  letters.add(bar);

  arch.add(letters);
  arch.position.set(22, 0, -44);
  arch.rotation.y = -Math.PI / 2;
  parent.add(arch);
}

function addConfetti(scene) {
  const count = 200;
  const colors = [0x9b59b6, 0x27ae60, 0xf1c40f, 0xe74c3c, 0x3498db];
  const geos = colors.map(
    (c) =>
      new THREE.Mesh(
        new THREE.PlaneGeometry(0.12, 0.08),
        new THREE.MeshBasicMaterial({
          color: c,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.9,
        })
      )
  );

  const group = new THREE.Group();
  for (let i = 0; i < count; i++) {
    const mesh = geos[i % geos.length].clone();
    mesh.position.set(
      (Math.random() - 0.5) * 50,
      8 + Math.random() * 25,
      (Math.random() - 0.5) * 50
    );
    mesh.rotation.set(
      Math.random() * Math.PI,
      Math.random() * Math.PI,
      Math.random() * Math.PI
    );
    mesh.userData.confetti = true;
    mesh.userData.vy = 0.4 + Math.random() * 0.6;
    mesh.userData.vx = (Math.random() - 0.5) * 0.3;
    mesh.userData.spin = (Math.random() - 0.5) * 3;
    group.add(mesh);
  }
  scene.add(group);
  scene.userData.confetti = group;
}

function addSecondLineParasol(parent) {
  const g = new THREE.Group();
  const handle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.03, 0.03, 1.2, 6),
    new THREE.MeshStandardMaterial({ color: 0x5c3317 })
  );
  handle.position.y = 0.6;
  g.add(handle);

  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(0.55, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2),
    new THREE.MeshStandardMaterial({ color: 0xe74c3c, side: THREE.DoubleSide })
  );
  dome.position.y = 1.2;
  g.add(dome);
  const fringe = new THREE.Mesh(
    new THREE.TorusGeometry(0.5, 0.04, 6, 20),
    new THREE.MeshStandardMaterial({ color: 0xf1c40f })
  );
  fringe.rotation.x = Math.PI / 2;
  fringe.position.y = 1.15;
  g.add(fringe);

  g.position.set(10, 0, 18);
  g.userData.spinSlow = true;
  parent.add(g);
}

export function updateDetails(scene, dt, time) {
  scene.userData.confetti?.children.forEach((p) => {
    p.position.y -= p.userData.vy * dt;
    p.position.x += p.userData.vx * dt;
    p.rotation.z += p.userData.spin * dt;
    if (p.position.y < 0.5) {
      p.position.y = 12 + Math.random() * 15;
      p.position.x = (Math.random() - 0.5) * 50;
      p.position.z = (Math.random() - 0.5) * 50;
    }
  });

  scene.traverse((o) => {
    if (o.userData.spinSlow) {
      o.rotation.y = time * 0.4;
    }
  });
}