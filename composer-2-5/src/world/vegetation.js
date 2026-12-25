import * as THREE from "three";

export function createBambooCluster(count = 12, spread = 2) {
  const group = new THREE.Group();
  const stalkMat = new THREE.MeshStandardMaterial({
    color: 0x3d6b4f,
    roughness: 0.75,
  });
  const jointMat = new THREE.MeshStandardMaterial({ color: 0x5a8058 });

  for (let i = 0; i < count; i++) {
    const stalk = new THREE.Group();
    const h = 2.5 + Math.random() * 2;
    const r = 0.04 + Math.random() * 0.02;
    const segments = Math.floor(h / 0.4);
    let y = 0;
    for (let s = 0; s < segments; s++) {
      const segH = 0.35 + Math.random() * 0.1;
      const cyl = new THREE.Mesh(
        new THREE.CylinderGeometry(r * (1 - s * 0.02), r * (1 - s * 0.015), segH, 6),
        stalkMat
      );
      cyl.position.y = y + segH / 2;
      stalk.add(cyl);
      const joint = new THREE.Mesh(
        new THREE.TorusGeometry(r * 1.3, r * 0.25, 4, 8),
        jointMat
      );
      joint.rotation.x = Math.PI / 2;
      joint.position.y = y + segH;
      stalk.add(joint);
      y += segH;
    }
    const leafCount = 2 + Math.floor(Math.random() * 3);
    const leafMat = new THREE.MeshStandardMaterial({
      color: 0x4a8f5c,
      side: THREE.DoubleSide,
    });
    for (let l = 0; l < leafCount; l++) {
      const leaf = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.12), leafMat);
      leaf.position.y = h - 0.3 - l * 0.2;
      leaf.rotation.y = Math.random() * Math.PI;
      leaf.rotation.z = 0.4 + Math.random() * 0.3;
      stalk.add(leaf);
      stalk.userData.swayOffset = Math.random() * Math.PI * 2;
    }
    stalk.position.set(
      (Math.random() - 0.5) * spread * 2,
      0,
      (Math.random() - 0.5) * spread * 2
    );
    stalk.rotation.z = (Math.random() - 0.5) * 0.08;
    group.add(stalk);
  }
  group.userData.animateSway = true;
  return group;
}

export function createBonsaiTree(variant = 0) {
  const tree = new THREE.Group();
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x4a3528, roughness: 0.9 });
  const trunkCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0.15, 0.4, 0.05),
    new THREE.Vector3(-0.1, 0.8, -0.08),
    new THREE.Vector3(0.05, 1.1, 0.1),
  ]);
  const trunk = new THREE.Mesh(
    new THREE.TubeGeometry(trunkCurve, 20, 0.08 + variant * 0.02, 6, false),
    trunkMat
  );
  trunk.castShadow = true;
  tree.add(trunk);

  const foliageMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color().setHSL(0.28 + variant * 0.05, 0.45, 0.32),
    roughness: 0.85,
  });
  const clouds = [
    [0.1, 1.25, 0.05, 0.45],
    [-0.25, 1.1, -0.1, 0.35],
    [0.2, 1.45, -0.05, 0.3],
  ];
  clouds.forEach(([x, y, z, r]) => {
    const f = new THREE.Mesh(new THREE.SphereGeometry(r, 8, 8), foliageMat);
    f.position.set(x, y, z);
    f.scale.y = 0.65;
    f.castShadow = true;
    tree.add(f);
  });

  const pot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.35, 0.28, 0.25, 8),
    new THREE.MeshStandardMaterial({ color: 0x6b3030, roughness: 0.7 })
  );
  pot.position.y = 0.12;
  tree.add(pot);

  tree.userData.swayOffset = variant * 1.7;
  tree.userData.animateSway = true;
  return tree;
}

export function createRockGarden(count = 8, area = 4) {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color: 0x7a7570, roughness: 0.95 });
  for (let i = 0; i < count; i++) {
    const rock = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.25 + Math.random() * 0.5, 0),
      mat
    );
    rock.scale.set(
      0.8 + Math.random() * 0.6,
      0.5 + Math.random() * 0.8,
      0.8 + Math.random() * 0.5
    );
    rock.rotation.set(
      Math.random() * Math.PI,
      Math.random() * Math.PI,
      Math.random() * Math.PI
    );
    rock.position.set(
      (Math.random() - 0.5) * area,
      rock.scale.y * 0.2,
      (Math.random() - 0.5) * area
    );
    rock.castShadow = true;
    rock.receiveShadow = true;
    group.add(rock);
  }
  const sand = new THREE.Mesh(
    new THREE.CircleGeometry(area * 0.9, 32),
    new THREE.MeshStandardMaterial({ color: 0xc9c4b8, roughness: 1 })
  );
  sand.rotation.x = -Math.PI / 2;
  sand.position.y = 0.02;
  sand.receiveShadow = true;
  group.add(sand);
  return group;
}

export function animateVegetation(group, time) {
  group.traverse((obj) => {
    if (obj.userData.animateSway) {
      const off = obj.userData.swayOffset || 0;
      obj.rotation.z = Math.sin(time * 0.8 + off) * 0.04;
      obj.rotation.x = Math.cos(time * 0.6 + off) * 0.02;
    }
  });
}