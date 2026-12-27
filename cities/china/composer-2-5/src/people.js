import * as THREE from 'three';

function makePerson(hue) {
  const g = new THREE.Group();
  const skin = new THREE.MeshStandardMaterial({ color: 0xe8c4a8, roughness: 0.9 });
  const cloth = new THREE.MeshStandardMaterial({
    color: new THREE.Color().setHSL(hue, 0.45, 0.45),
    roughness: 0.85,
  });
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 10), skin);
  head.position.y = 0.72;
  g.add(head);
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.35, 8), cloth);
  body.position.y = 0.42;
  g.add(body);
  const legMat = new THREE.MeshStandardMaterial({ color: 0x2a3040, roughness: 0.9 });
  const legL = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.32, 6), legMat);
  legL.position.set(-0.06, 0.16, 0);
  const legR = legL.clone();
  legR.position.x = 0.06;
  g.add(legL, legR);
  g.userData.legL = legL;
  g.userData.legR = legR;
  g.userData.armL = null;
  return g;
}

export function createInhabitants(count) {
  const people = [];
  const group = new THREE.Group();
  const paths = [
    { axis: 'x', min: -12, max: 12, z: 5.5, speed: 0.015 },
    { axis: 'z', min: -8, max: 14, x: -8, speed: 0.012 },
    { axis: 'x', min: -10, max: 8, z: -4, speed: -0.01 },
    { circle: true, cx: 6, cz: 2, r: 3, speed: 0.008 },
  ];

  for (let i = 0; i < count; i++) {
    const p = makePerson(Math.random() * 0.15 + 0.55);
    const path = paths[i % paths.length];
    const state = {
      mesh: p,
      path,
      t: Math.random(),
      phase: Math.random() * Math.PI * 2,
      sitting: i % 11 === 0,
    };
    if (state.sitting) {
      p.position.set(-2 + (i % 4) * 1.2, 0, 6.2);
      p.rotation.y = Math.PI + (Math.random() - 0.5) * 0.4;
      p.userData.legL.rotation.x = -Math.PI / 2.2;
      p.userData.legR.rotation.x = -Math.PI / 2.2;
      p.position.y = 0.35;
    }
    group.add(p);
    people.push(state);
  }
  return { group, people };
}

export function updatePeople(people, time) {
  for (const s of people) {
    if (s.sitting) {
      s.mesh.position.y = 0.35 + Math.sin(time * 1.5 + s.phase) * 0.02;
      continue;
    }
    const p = s.path;
    s.t += p.speed * (p.speed > 0 ? 1 : -1) * 0.5;
    let x, z;
    if (p.circle) {
      const ang = s.t * Math.PI * 2;
      x = p.cx + Math.cos(ang) * p.r;
      z = p.cz + Math.sin(ang) * p.r;
      s.mesh.rotation.y = -ang + Math.PI / 2;
    } else if (p.axis === 'x') {
      const range = p.max - p.min;
      x = p.min + (((s.t % 1) + 1) % 1) * range;
      z = p.z;
      s.mesh.rotation.y = p.speed > 0 ? Math.PI / 2 : -Math.PI / 2;
    } else {
      x = p.x;
      const range = p.max - p.min;
      z = p.min + (((s.t % 1) + 1) % 1) * range;
      s.mesh.rotation.y = p.speed > 0 ? 0 : Math.PI;
    }
    s.mesh.position.set(x, 0, z);
    const walk = Math.sin(time * 8 + s.phase) * 0.45;
    s.mesh.userData.legL.rotation.x = walk;
    s.mesh.userData.legR.rotation.x = -walk;
    s.mesh.position.y = Math.abs(Math.sin(time * 8 + s.phase)) * 0.04;
  }
}