import * as THREE from 'three';
import { box, cyl, sph, mesh, add } from './geo.js';
import { randRange, chance, pick } from './rng.js';

export function createLiveOak(mats, rand, scale = 1) {
  const g = new THREE.Group();
  const trunkH = randRange(rand, 1.3, 1.9) * scale;
  add(g, cyl(0.16 * scale, 0.28 * scale, trunkH, mats.bark, 0, trunkH / 2, 0, 8));

  const branchCount = 4 + Math.floor(rand() * 3);
  for (let i = 0; i < branchCount; i++) {
    const ang = (i / branchCount) * Math.PI * 2 + rand() * 0.4;
    const len = randRange(rand, 0.9, 1.6) * scale;
    const branch = cyl(0.05 * scale, 0.09 * scale, len, mats.barkLight, 0, 0, 0, 6);
    branch.position.set(Math.cos(ang) * len * 0.28, trunkH * 0.78, Math.sin(ang) * len * 0.28);
    branch.rotation.z = Math.cos(ang) * 0.9;
    branch.rotation.x = Math.sin(ang) * 0.9;
    add(g, branch);
  }

  const canopy = new THREE.Group();
  canopy.name = 'canopy';
  const blobs = 6 + Math.floor(rand() * 4);
  const oakMats = [mats.oak, mats.oakMid, mats.oakLite];
  for (let i = 0; i < blobs; i++) {
    const r = randRange(rand, 0.7, 1.25) * scale;
    const leaf = sph(r, pick(rand, oakMats), 0, 0, 0, 8);
    leaf.scale.set(1.55, 0.42, 1.55);
    leaf.position.set(
      randRange(rand, -1.55, 1.55) * scale,
      trunkH + randRange(rand, 0.05, 0.55) * scale,
      randRange(rand, -1.55, 1.55) * scale,
    );
    add(canopy, leaf);
  }
  add(g, canopy);

  const moss = new THREE.Group();
  moss.name = 'moss';
  const strands = 18 + Math.floor(rand() * 10);
  for (let i = 0; i < strands; i++) {
    const len = randRange(rand, 0.85, 1.9) * scale;
    const strand = box(0.07 * scale, len, 0.025 * scale, chance(rand, 0.5) ? mats.moss : mats.mossDark);
    strand.position.set(
      randRange(rand, -1.7, 1.7) * scale,
      trunkH + randRange(rand, -0.15, 0.35) * scale - len / 2,
      randRange(rand, -1.7, 1.7) * scale,
    );
    strand.userData.phase = rand() * Math.PI * 2;
    strand.userData.amp = 0.05 + rand() * 0.06;
    add(moss, strand);
  }
  add(g, moss);

  g.userData.canopy = canopy;
  g.userData.moss = moss;
  g.userData.sway = 0.015 + rand() * 0.02;
  g.userData.phase = rand() * Math.PI * 2;
  return g;
}

export function createPalm(mats, rand, scale = 1) {
  const g = new THREE.Group();
  const h = 2.1 * scale;
  add(g, cyl(0.07 * scale, 0.11 * scale, h, mats.barkLight, 0, h / 2, 0, 7));
  for (let i = 0; i < 7; i++) {
    const frond = mesh(new THREE.SphereGeometry(0.55 * scale, 6, 4), mats.palm, 0, 0, 0);
    frond.scale.set(1.4, 0.12, 0.35);
    const ang = (i / 7) * Math.PI * 2;
    frond.position.set(Math.cos(ang) * 0.4 * scale, h + 0.05, Math.sin(ang) * 0.4 * scale);
    frond.rotation.y = ang;
    frond.rotation.z = 0.45;
    add(g, frond);
  }
  g.userData.canopy = g;
  g.userData.sway = 0.02;
  g.userData.phase = rand() * Math.PI * 2;
  return g;
}

export function createAzalea(mats, rand) {
  const g = new THREE.Group();
  const mat = pick(rand, [mats.azaleaPink, mats.azaleaWhite, mats.azaleaCoral, mats.hedge]);
  add(g, sph(0.28 + rand() * 0.12, mat, 0, 0.22, 0, 7));
  add(g, sph(0.2, mats.hedge, 0.12, 0.16, 0.08, 6));
  return g;
}

export function createHedge(mats, w, d) {
  return box(w, 0.38, d, mats.hedge, 0, 0.19, 0);
}

export function createLamp(mats) {
  const g = new THREE.Group();
  add(g, cyl(0.04, 0.05, 1.35, mats.iron, 0, 0.68, 0, 6));
  add(g, box(0.16, 0.18, 0.16, mats.lampGlow, 0, 1.42, 0));
  add(g, box(0.2, 0.04, 0.2, mats.iron, 0, 1.53, 0));
  const light = new THREE.PointLight(0xffc888, 0, 9, 1.8);
  light.position.set(0, 1.42, 0);
  g.add(light);
  g.userData.light = light;
  return g;
}

export function createBench(mats) {
  const g = new THREE.Group();
  add(g, box(0.85, 0.06, 0.28, mats.wood, 0, 0.28, 0));
  add(g, box(0.85, 0.28, 0.05, mats.wood, 0, 0.44, -0.12));
  add(g, box(0.06, 0.28, 0.26, mats.iron, -0.36, 0.14, 0));
  add(g, box(0.06, 0.28, 0.26, mats.iron, 0.36, 0.14, 0));
  return g;
}

export function createFountainSprayUpdate(fountain, t) {
  const spray = fountain.userData.spray;
  if (!spray) return;
  spray.children.forEach((drop, i) => {
    const a = drop.userData.angle + t * drop.userData.speed;
    const life = (t * drop.userData.speed + i * 0.13) % 1;
    drop.position.set(
      Math.cos(a) * drop.userData.radius * life * 1.4,
      2.15 + Math.sin(life * Math.PI) * 0.55 - life * 0.9,
      Math.sin(a) * drop.userData.radius * life * 1.4,
    );
    drop.scale.setScalar(0.6 + life * 0.6);
  });
}

export function updateTrees(trees, t) {
  for (const tree of trees) {
    const s = Math.sin(t * 0.7 + tree.userData.phase) * tree.userData.sway;
    if (tree.userData.canopy) {
      tree.userData.canopy.rotation.z = s;
      tree.userData.canopy.rotation.x = s * 0.6;
    }
    if (tree.userData.moss) {
      tree.userData.moss.children.forEach((strand) => {
        strand.rotation.z = Math.sin(t * 1.3 + strand.userData.phase) * strand.userData.amp;
        strand.rotation.x = Math.cos(t * 1.1 + strand.userData.phase) * strand.userData.amp * 0.7;
      });
    }
  }
}
