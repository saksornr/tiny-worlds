import * as THREE from 'three';

/* -------------------------------------------------------------------------
   Tiny inhabitants — animated daily life
------------------------------------------------------------------------- */

function createPerson({
  scale = 0.9,
  robeColor = 0xb84b3e,
  blouseColor = 0xe7d7b2,
  hatColor = 0x2c3d3a,
  state = 'walk',
  speed = 0.6,
  path = null,
  phase = 0,
  home = null,
  blossom = false
}) {
  const group = new THREE.Group();
  group.scale.setScalar(scale);
  group.userData = {
    type: 'inhabitant',
    state,
    speed,
    phase,
    home,
    robeColor,
    blouseColor,
    hatColor,
    path: path ? new THREE.CatmullRomCurve3(path.map(p=>new THREE.Vector3(...p)), true, "catmullrom", 0.5) : null,
    walkPhase: phase,
    sway: Math.random() * Math.PI * 2
  };

  const robeMat = new THREE.MeshStandardMaterial({ color: robeColor, roughness: 0.82 });
  const blouseMat = new THREE.MeshStandardMaterial({ color: blouseColor, roughness: 0.86 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xf0cbb2, roughness: 0.7 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x25231f, roughness: 0.8 });
  const accentMat = new THREE.MeshStandardMaterial({ color: 0xd4a44e, roughness: 0.6, metalness: 0.4 });

  // legs
  const legGeo = new THREE.CylinderGeometry(0.035, 0.045, 0.55, 5);
  const legL = new THREE.Group();
  const legR = new THREE.Group();
  const legLMat = new THREE.Mesh(legGeo, robeMat);
  legL.add(legLMat);
  legLMat.position.x = 0.12;
  legLMat.position.y = 0.27;
  const legRMat = new THREE.Mesh(legGeo, robeMat);
  legR.add(legRMat);
  legRMat.position.x = -0.12;
  legRMat.position.y = 0.27;
  group.add(legL, legR);

  // robe body
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.2, 0.82, 10), robeMat);
  body.position.y = 0.72;
  body.castShadow = true;
  group.add(body);

  const waist = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.12, 8), blouseMat);
  waist.position.y = 0.55;
  group.add(waist);

  // arms
  const armL = new THREE.Group();
  const armR = new THREE.Group();
  const armGeo = new THREE.CylinderGeometry(0.045, 0.055, 0.42, 5);
  const armLMat = new THREE.Mesh(armGeo, robeMat);
  armLMat.position.x = -0.35;
  armLMat.position.y = 0.72;
  armL.add(armLMat);
  const armRMat = new THREE.Mesh(armGeo, robeMat);
  armRMat.position.x = 0.35;
  armRMat.position.y = 0.72;
  armR.add(armRMat);
  group.add(armL, armR);

  // head + face
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 10), skinMat);
  head.position.y = 1.32;
  head.castShadow = true;
  group.add(head);

  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.165, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), hairMat);
  hair.position.y = 1.37;
  hair.scale.y = 0.85;
  group.add(hair);

  // simple hat / cap
  const hat = new THREE.Mesh(new THREE.ConeGeometry(0.23, 0.12, 10), new THREE.MeshStandardMaterial({color:hatColor}));
  hat.position.y = 1.48;
  hat.rotation.x = -0.12;
  hat.castShadow = true;
  group.add(hat);

  // tiny decorative belt / sash
  const sash = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.045, 0.012), accentMat);
  sash.position.set(0, 0.66, 0.01);
  group.add(sash);

  group.userData.body = body;
  group.userData.head = head;
  group.userData.legL = legL;
  group.userData.legR = legR;
  group.userData.armL = armL;
  group.userData.armR = armR;
  group.userData.hat = hat;
  group.userData.scale = scale;

  return { group, update(dt, breeze, time) {
    const d = group.userData;
    const sway = breeze * Math.sin(time * 0.8 + d.sway) * 0.04;

    if (d.state === 'walk' && d.path) {
      d.phase += dt * d.speed * 6.5;
      const curve = d.path;
      const length = curve.getLength();
      d.walkPhase += (dt * d.speed * 1.35) % (Math.PI * 2);
      const t = (d.walkPhase / (Math.PI * 2)) % 1;
      const pos = curve.getPointAt(t);
      const next = curve.getPointAt((t + 0.012) % 1);
      group.position.copy(pos);
      group.rotation.y = Math.atan2(next.x - pos.x, next.z - pos.z);
      const swing = Math.sin(d.phase) * 0.55;
      d.legL.rotation.x = swing;
      d.legR.rotation.x = -swing;
      d.armL.rotation.x = -swing * 0.65;
      d.armR.rotation.x = swing * 0.65;
      group.position.y = Math.abs(Math.sin(d.phase)) * 0.025;
      group.rotation.z = sway + Math.sin(d.phase * 0.5) * 0.03;
    } else if (d.state === 'sit') {
      // sit on a bench: knees bent, robe settling, gentle breathing
      d.legL.rotation.x = -0.75;
      d.legR.rotation.x = -0.75;
      d.armL.rotation.x = -1.15;
      d.armR.rotation.x = -1.15;
      d.head.position.y = 1.3 + Math.sin(time * 1.2) * 0.008;
      group.userData.body.scale.y = 1 + Math.sin(time * 1.2) * 0.012;
      group.rotation.z = sway;
      group.position.y = Math.sin(time * 0.9) * 0.008;
    } else if (d.state === 'gather') {
      // gather flowers / stones, arms lifted in a graceful curve
      const lift = Math.sin(time * 1.5) * 0.55;
      d.armL.rotation.x = lift * 0.7;
      d.armR.rotation.x = -lift * 0.7;
      d.head.rotation.z = Math.sin(time * 1.1) * 0.12;
      group.position.y = Math.sin(time * 0.8) * 0.015;
      d.hat.rotation.y = Math.sin(time * 0.6) * 0.08;
    } else if (d.state === 'perform') {
      // dancer spins softly, arms out, body turns
      group.rotation.y += dt * 0.8;
      const lift = Math.sin(time * 2.2) * 0.8;
      d.armL.rotation.x = lift;
      d.armR.rotation.x = -lift;
      d.head.rotation.y = Math.sin(time * 0.5) * 0.25;
      group.position.y = Math.sin(time * 3.1) * 0.018;
      group.rotation.z = sway;
    } else if (d.state === 'meditate') {
      // still, slow breathing robe, eyes closed
      d.armL.rotation.x = -1.1;
      d.armR.rotation.x = -1.1;
      d.head.rotation.y = Math.sin(time * 0.35) * 0.08;
      group.userData.body.scale.y = 1 + Math.sin(time * 0.9) * 0.015;
      group.position.y = Math.sin(time * 0.5) * 0.008;
    } else {
      // idle idle
      d.head.rotation.y = Math.sin(time * 0.4 + d.sway) * 0.12;
      d.armL.rotation.x = Math.sin(time * 0.7) * 0.05;
      d.armR.rotation.x = -Math.sin(time * 0.7) * 0.05;
    }

    group.rotation.y += Math.sin(time * 0.3 + d.sway) * 0.001;
  }
  };
}

function createInhabitants(scene, palette = []) {
  const inhabitants = [];

  // Walkers around the garden paths
  const pathA = [
    [-14, 0, 13], [-10, 0, 10], [-3, 0, 12], [6, 0, 10], [13, 0, 7], [12, 0, 2], [5, 0, 2], [-4, 0, 3]
  ];
  const walker1 = createPerson({
    scale: 0.95,
    robeColor: palette[0] || 0xb84b3e,
    blouseColor: palette[1] || 0xe7d7b2,
    hatColor: 0x2c3d3a,
    state: 'walk',
    speed: 0.48,
    path: pathA,
    home: pathA[0],
    phase: 0.4
  });

  const walker2 = createPerson({
    scale: 0.82,
    robeColor: palette[2] || 0x3d7f66,
    blouseColor: 0xe8c57d,
    hatColor: 0x7e6142,
    state: 'walk',
    speed: 0.56,
    path: [
      [-13, 0, -4], [-8, 0, -6], [-2, 0, -6], [6, 0, -6], [12, 0, -5], [13, 0, 0], [8, 0, 2], [-8, 0, 2]
    ],
    home: pathA[2],
    phase: 2.1
  });

  const walker3 = createPerson({
    scale: 0.76,
    robeColor: palette[3] || 0x6f6c9e,
    blouseColor: 0xf2d9a3,
    hatColor: 0x8c6a4f,
    state: 'walk',
    speed: 0.52,
    path: [
      [4, 0, 11], [10, 0, 9], [12, 0, 3], [8, 0, -1], [2, 0, -2], [-4, 0, 1], [-9, 0, 4], [-12, 0, 7]
    ],
    home: pathA[3],
    phase: 4.2
  });

  // Sitting / gathering / performing / meditating residents
  const sitter = createPerson({
    scale: 0.9,
    robeColor: 0xc76a4f,
    blouseColor: 0xf4e4c3,
    hatColor: 0x3d3128,
    state: 'sit',
    home: [-6.2, 0, 7.6],
    phase: 1.2
  });
  const gatherer = createPerson({
    scale: 0.72,
    robeColor: 0x4e8a64,
    blouseColor: 0xd9d0a8,
    hatColor: 0x2d3d37,
    state: 'gather',
    home: [3.8, 0, 4.2],
    phase: 3.4
  });
  const dancer = createPerson({
    scale: 0.78,
    robeColor: 0xb34c3f,
    blouseColor: 0xffd8a0,
    hatColor: 0x5e3b2c,
    state: 'perform',
    home: [7.4, 0, 8.8],
    phase: 0.7
  });
  const elder = createPerson({
    scale: 0.84,
    robeColor: 0x7b6d5a,
    blouseColor: 0xe7d3a8,
    hatColor: 0x3c3328,
    state: 'meditate',
    home: [-12.4, 0, -2.2],
    phase: 2.6
  });
  const child = createPerson({
    scale: 0.56,
    robeColor: 0xd9a06a,
    blouseColor: 0xf4dfb2,
    hatColor: 0x5a3c2e,
    state: 'gather',
    home: [10.8, 0, 5.2],
    phase: 5.0
  });

  // Attach and animate
  [walker1, walker2, walker3, sitter, gatherer, dancer, elder, child].forEach((person) => {
    person.group.position.set(...person.group.userData.home || [0, 0, 0]);
    scene.add(person.group);
    person.update(0, 0, 0);
    inhabitants.push(person);
  });

  return { inhabitants, update(dt, breeze, time) {
    inhabitants.forEach((person) => person.update(dt, breeze, time));
  }};
}

export { createPerson, createInhabitants };

