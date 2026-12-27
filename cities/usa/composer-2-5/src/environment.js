import * as THREE from "three";
import { mulberry32 } from "./rng.js";

export function buildEnvironment(scene) {
  const rng = mulberry32(1701);
  const env = new THREE.Group();

  addOakTrees(env, rng);
  addPalmettos(env, rng);
  addGasLamps(env, rng);
  addBenches(env);
  cloudsAndParticles(scene);
  addTableDioramaBase(env);

  scene.add(env);
  return env;
}

function addOakTrees(parent, rng) {
  const trunkMat = new THREE.MeshStandardMaterial({
    color: 0x4a3728,
    roughness: 0.95,
  });
  const leafMat = new THREE.MeshStandardMaterial({
    color: 0x2d5016,
    roughness: 0.9,
  });

  const spots = [
    [12, 8],
    [-14, -6],
    [18, -20],
    [-8, 22],
    [5, -12],
    [-20, 15],
  ];

  for (const [x, z] of spots) {
    const tree = new THREE.Group();
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.35, 0.5, 3, 8),
      trunkMat
    );
    trunk.position.y = 1.5;
    trunk.castShadow = true;
    tree.add(trunk);

    const canopy = new THREE.Mesh(
      new THREE.SphereGeometry(2.5 + rng() * 1.5, 10, 10),
      leafMat
    );
    canopy.position.y = 4.5;
    canopy.scale.y = 0.75;
    canopy.castShadow = true;
    canopy.userData.sway = true;
    canopy.userData.phase = rng() * Math.PI * 2;
    tree.add(canopy);

    if (rng() > 0.4) {
      const moss = new THREE.Mesh(
        new THREE.SphereGeometry(0.8, 6, 6),
        new THREE.MeshStandardMaterial({ color: 0x6b8e4e })
      );
      moss.position.set(0.3, 2.5, 0.2);
      moss.scale.set(1.5, 2, 0.8);
      tree.add(moss);
    }

    tree.position.set(x + (rng() - 0.5) * 3, 0, z + (rng() - 0.5) * 3);
    parent.add(tree);
  }
}

function addPalmettos(parent, rng) {
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x8b7355 });
  const frondMat = new THREE.MeshStandardMaterial({
    color: 0x3d7a37,
    side: THREE.DoubleSide,
  });

  for (let i = 0; i < 14; i++) {
    const palm = new THREE.Group();
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.15, 0.22, 5, 6),
      trunkMat
    );
    trunk.position.y = 2.5;
    palm.add(trunk);

    for (let f = 0; f < 7; f++) {
      const frond = new THREE.Mesh(
        new THREE.PlaneGeometry(0.4, 3.5),
        frondMat
      );
      const ang = (f / 7) * Math.PI * 2;
      frond.position.set(Math.cos(ang) * 0.3, 5, Math.sin(ang) * 0.3);
      frond.rotation.set(-0.6, ang, 0);
      frond.userData.sway = true;
      frond.userData.phase = f;
      palm.add(frond);
    }

    const angle = (i / 14) * Math.PI * 2;
    palm.position.set(
      Math.cos(angle) * 95 + (rng() - 0.5) * 5,
      0,
      Math.sin(angle) * 95 + (rng() - 0.5) * 5
    );
    parent.add(palm);
  }
}

function addGasLamps(parent, rng) {
  const poleMat = new THREE.MeshStandardMaterial({
    color: 0x1a1a1a,
    metalness: 0.7,
  });
  const lampMat = new THREE.MeshStandardMaterial({
    color: 0xffcc66,
    emissive: 0xff9933,
    emissiveIntensity: 1.5,
  });

  for (let gz = -3; gz <= 3; gz++) {
    for (const side of [-1, 1]) {
      const lamp = new THREE.Group();
      const pole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.1, 3.5, 8),
        poleMat
      );
      pole.position.y = 1.75;
      lamp.add(pole);
      const head = new THREE.Mesh(
        new THREE.SphereGeometry(0.25, 8, 8),
        lampMat.clone()
      );
      head.position.y = 3.6;
      head.userData.gasLamp = true;
      lamp.add(head);
      const point = new THREE.PointLight(0xffaa55, 0.4, 12);
      point.position.y = 3.5;
      lamp.add(point);

      lamp.position.set(side * 5.5, 0, gz * 22 + (rng() - 0.5));
      parent.add(lamp);
    }
  }
}

function addBenches(parent) {
  const wood = new THREE.MeshStandardMaterial({ color: 0x5c4033 });
  const spots = [
    [4, 6],
    [-5, -4],
    [0, 10],
  ];
  for (const [x, z] of spots) {
    const bench = new THREE.Group();
    const seat = new THREE.Mesh(
      new THREE.BoxGeometry(2, 0.12, 0.6),
      wood
    );
    seat.position.y = 0.55;
    bench.add(seat);
    for (const sx of [-0.85, 0.85]) {
      const leg = new THREE.Mesh(
        new THREE.BoxGeometry(0.1, 0.55, 0.5),
        wood
      );
      leg.position.set(sx, 0.28, 0);
      bench.add(leg);
    }
    bench.position.set(x, 0, z);
    bench.rotation.y = Math.random() * 0.5;
    parent.add(bench);
  }
}

function cloudsAndParticles(scene) {
  const cloudGroup = new THREE.Group();
  const cloudMat = new THREE.MeshStandardMaterial({
    color: 0xfff5e6,
    transparent: true,
    opacity: 0.85,
    roughness: 1,
  });

  for (let i = 0; i < 8; i++) {
    const cloud = new THREE.Group();
    for (let b = 0; b < 5; b++) {
      const puff = new THREE.Mesh(
        new THREE.SphereGeometry(2 + Math.random() * 2, 8, 8),
        cloudMat
      );
      puff.position.set((b - 2) * 2, Math.random() * 0.5, Math.random());
      cloud.add(puff);
    }
    cloud.position.set(
      (Math.random() - 0.5) * 120,
      35 + Math.random() * 15,
      (Math.random() - 0.5) * 80
    );
    cloud.userData.drift = 0.5 + Math.random() * 0.5;
    cloudGroup.add(cloud);
  }
  scene.add(cloudGroup);
  scene.userData.clouds = cloudGroup;

  const fireflyCount = 120;
  const positions = new Float32Array(fireflyCount * 3);
  for (let i = 0; i < fireflyCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 80;
    positions[i * 3 + 1] = 0.5 + Math.random() * 6;
    positions[i * 3 + 2] = -70 + (Math.random() - 0.5) * 40;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color: 0xffff88,
    size: 0.35,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const fireflies = new THREE.Points(geo, mat);
  fireflies.userData.fireflies = true;
  scene.add(fireflies);
  scene.userData.fireflies = fireflies;
}

function addTableDioramaBase(parent) {
  const edgeMat = new THREE.MeshStandardMaterial({
    color: 0x3d2817,
    roughness: 0.85,
  });
  const rim = new THREE.Mesh(
    new THREE.BoxGeometry(210, 1.2, 210),
    edgeMat
  );
  rim.position.y = -0.5;
  parent.add(rim);

  const felt = new THREE.Mesh(
    new THREE.BoxGeometry(208, 0.15, 208),
    new THREE.MeshStandardMaterial({ color: 0x1a2e1a })
  );
  felt.position.y = 0.05;
  parent.add(felt);
}

export function updateEnvironment(scene, time, dt) {
  scene.userData.clouds?.children.forEach((cloud) => {
    cloud.position.x += dt * cloud.userData.drift;
    if (cloud.position.x > 100) cloud.position.x = -100;
  });

  scene.traverse((obj) => {
    if (obj.userData.sway) {
      const phase = obj.userData.phase ?? 0;
      obj.rotation.z = Math.sin(time * 1.2 + phase) * 0.06;
    }
    if (obj.userData.isWater && obj.geometry) {
      const pos = obj.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const z = pos.getZ(i);
        pos.setY(
          i,
          Math.sin(x * 0.15 + time * 1.5) * 0.15 +
            Math.cos(z * 0.2 + time) * 0.1
        );
      }
      pos.needsUpdate = true;
      obj.geometry.computeVertexNormals();
    }
    if (obj.userData.isPaddle) {
      obj.rotation.x = time * 2;
    }
    if (obj.userData.neonPulse) {
      obj.material.emissiveIntensity =
        0.8 + Math.sin(time * 4) * 0.5;
    }
    if (obj.userData.windowGlow) {
      const phase = obj.userData.phase ?? 0;
      obj.material.emissiveIntensity =
        0.12 + Math.sin(time * 0.7 + phase) * 0.08;
    }
    if (obj.userData.gasLamp) {
      obj.material.emissiveIntensity =
        1.2 + Math.sin(time * 3 + obj.id) * 0.3;
    }
  });

  const ff = scene.userData.fireflies;
  if (ff) {
    const arr = ff.geometry.attributes.position.array;
    for (let i = 0; i < arr.length / 3; i++) {
      arr[i * 3 + 1] +=
        Math.sin(time * 2 + i) * dt * 0.3;
      arr[i * 3] += Math.cos(time + i * 0.5) * dt * 0.2;
    }
    ff.geometry.attributes.position.needsUpdate = true;
    ff.material.opacity = 0.5 + Math.sin(time * 1.5) * 0.25;
  }

  scene.traverse((o) => {
    if (o.userData.bobPhase !== undefined && o.children?.length) {
      o.position.y = 0.5 + Math.sin(time * 0.8 + o.userData.bobPhase) * 0.12;
      o.rotation.z = Math.sin(time * 0.5 + o.userData.bobPhase) * 0.02;
    }
  });
}