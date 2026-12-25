import * as THREE from 'three';
import { mesh } from './architecture.js';
import { fbm2, fbm3, mulberry32 } from './noise.js';
import { WORLD, POND, WEST_POND, groundHeight, isWater, walkable } from './layout.js';

export function createTerrain(mats) {
  const segs = 140;
  const geo = new THREE.PlaneGeometry(WORLD.radius * 2.15, WORLD.radius * 2.15, segs, segs);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const colors = [];
  const cGrass = new THREE.Color('#6eaa52');
  const cMoss = new THREE.Color('#4a8444');
  const cDirt = new THREE.Color('#9a7348');
  const cSand = new THREE.Color('#c4b089');
  const cPath = new THREE.Color('#b7a27a');
  const tmp = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const y = groundHeight(x, z);
    pos.setY(i, y);
    const n = fbm2(x * 0.22, z * 0.22, 4);
    const wear = fbm2(x * 0.07 + 4, z * 0.07, 3);
    if (y < WORLD.waterY - 0.05) tmp.copy(cSand).lerp(cDirt, 0.35);
    else if (n > 0.58) tmp.copy(cMoss).lerp(cGrass, n);
    else tmp.copy(cGrass).lerp(cDirt, 0.12 + n * 0.18);
    if (wear > 0.62 && y > WORLD.waterY) tmp.lerp(cPath, 0.18);
    colors.push(tmp.r, tmp.g, tmp.b);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  const mat = mats.grass.clone();
  mat.vertexColors = true;
  mat.color = new THREE.Color('#e4f0cc');
  return mesh(geo, mat, false, true);
}

export function createTable(mats) {
  const g = new THREE.Group();
  const top = mesh(new THREE.CylinderGeometry(19.2, 19.4, 0.55, 72), mats.tableWood);
  top.position.y = WORLD.tableY;
  const rim = mesh(new THREE.TorusGeometry(19.15, 0.12, 12, 96), mats.gold);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = WORLD.tableY + 0.28;
  const apron = mesh(new THREE.CylinderGeometry(18.6, 18.2, 0.7, 56), mats.darkWood);
  apron.position.y = WORLD.tableY - 0.55;
  g.add(top, rim, apron);

  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const leg = mesh(new THREE.CylinderGeometry(0.38, 0.48, 3.4, 12), mats.darkWood);
    leg.position.set(Math.cos(a) * 13.5, WORLD.tableY - 2.3, Math.sin(a) * 13.5);
    const foot = mesh(new THREE.CylinderGeometry(0.52, 0.56, 0.16, 12), mats.darkWood);
    foot.position.set(Math.cos(a) * 13.5, WORLD.tableY - 4.05, Math.sin(a) * 13.5);
    g.add(leg, foot);
  }

  const plaque = mesh(new THREE.BoxGeometry(3.6, 0.78, 0.08), mats.plaque);
  plaque.position.set(0, WORLD.tableY + 0.08, 18.55);
  g.add(plaque);
  return g;
}

function displaceRock(geo, seed, amount = 0.28) {
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const n = fbm3(x * 1.5 + seed, y * 1.5, z * 1.5, 4);
    const ridge = Math.abs(fbm3(x * 2.4 + seed, y * 0.6, z * 2.4, 3) - 0.5);
    const s = 1 + (n - 0.5) * amount * 2 - (ridge < 0.08 ? 0.12 : 0);
    pos.setXYZ(i, x * s, y * s * 0.9, z * s);
  }
  geo.computeVertexNormals();
}

export function createTaihuRock(mats, scale = 1, seed = 1) {
  const geo = new THREE.IcosahedronGeometry(0.72, 3);
  displaceRock(geo, seed, 0.48);
  const rock = mesh(geo, mats.mossStone);
  rock.scale.set(scale * 0.82, scale * 1.38, scale * 0.76);
  const g = new THREE.Group();
  g.add(rock);
  if (scale > 0.7) {
    const hole = mesh(new THREE.TorusGeometry(0.2 * scale, 0.055 * scale, 8, 16), mats.stone);
    hole.position.set(0.1 * scale, 0.22 * scale, 0.16 * scale);
    hole.rotation.set(0.55, 0.35, 0.15);
    g.add(hole);
  }
  const pebble = mesh(new THREE.IcosahedronGeometry(0.18 * scale, 1), mats.stone);
  pebble.position.set(0.28 * scale, -0.18 * scale, 0.12 * scale);
  pebble.scale.y = 0.55;
  g.add(pebble);
  return g;
}

function addBranch(g, mats, x, y, z, len, rx, rz, scale) {
  const branch = mesh(new THREE.CylinderGeometry(0.018 * scale, 0.035 * scale, len, 6), mats.wood);
  branch.position.set(x, y, z);
  branch.rotation.set(rx, 0, rz);
  g.add(branch);
}

export function createPine(mats, scale = 1) {
  const g = new THREE.Group();
  g.userData.sway = 0.028;
  const trunk = mesh(new THREE.CylinderGeometry(0.06 * scale, 0.13 * scale, 1.55 * scale, 8), mats.darkWood);
  trunk.position.y = 0.78 * scale;
  g.add(trunk);
  addBranch(g, mats, 0.18 * scale, 1.05 * scale, 0.04 * scale, 0.42 * scale, 0.2, -0.9, scale);
  addBranch(g, mats, -0.16 * scale, 1.28 * scale, -0.06 * scale, 0.38 * scale, -0.15, 0.85, scale);

  const layers = 7;
  for (let i = 0; i < layers; i++) {
    const t = i / (layers - 1);
    const y = (0.95 + i * 0.32) * scale;
    const radius = (0.92 - t * 0.62) * scale;
    const pads = 5 + (i % 2);
    for (let p = 0; p < pads; p++) {
      const a = (p / pads) * Math.PI * 2 + i * 0.4;
      const pad = mesh(
        new THREE.IcosahedronGeometry(radius * 0.42, 1),
        i % 2 ? mats.leafDark : mats.leaf
      );
      pad.position.set(Math.cos(a) * radius * 0.38, y, Math.sin(a) * radius * 0.38);
      pad.scale.set(1.15, 0.38, 1.05);
      pad.rotation.y = a;
      g.add(pad);
    }
    const cap = mesh(new THREE.ConeGeometry(radius * 0.55, 0.28 * scale, 7), mats.leafDark);
    cap.position.y = y + 0.08 * scale;
    g.add(cap);
  }
  return g;
}

function leafCard(mat, scale) {
  const leaf = mesh(new THREE.CircleGeometry(0.09 * scale, 5), mat, false, false);
  return leaf;
}

export function createMaple(mats, scale = 1, gold = false) {
  const g = new THREE.Group();
  g.userData.sway = 0.045;
  const trunk = mesh(new THREE.CylinderGeometry(0.055 * scale, 0.11 * scale, 1.25 * scale, 8), mats.wood);
  trunk.position.y = 0.62 * scale;
  g.add(trunk);
  addBranch(g, mats, 0.22 * scale, 1.05 * scale, 0.08 * scale, 0.55 * scale, 0.3, -0.8, scale);
  addBranch(g, mats, -0.2 * scale, 1.12 * scale, -0.1 * scale, 0.5 * scale, -0.2, 0.9, scale);
  addBranch(g, mats, 0.04 * scale, 1.28 * scale, -0.18 * scale, 0.42 * scale, 0.7, 0.2, scale);

  const leafMat = gold ? mats.mapleGold : mats.maple;
  const clusters = [
    [0, 1.42, 0, 0.7],
    [0.38, 1.22, 0.16, 0.46],
    [-0.36, 1.26, -0.12, 0.48],
    [0.1, 1.62, -0.22, 0.38],
    [-0.12, 1.55, 0.3, 0.36],
    [0.22, 1.48, 0.28, 0.32]
  ];
  for (const [x, y, z, r] of clusters) {
    const crown = mesh(new THREE.IcosahedronGeometry(r * scale * 0.72, 1), leafMat);
    crown.position.set(x * scale, y * scale, z * scale);
    crown.scale.y = 0.68;
    g.add(crown);
    for (let i = 0; i < 14; i++) {
      const leaf = leafCard(leafMat, scale);
      const a = (i / 14) * Math.PI * 2 + r;
      const elev = ((i % 5) - 2) * 0.07;
      leaf.position.set(
        (x + Math.cos(a) * r * 0.85) * scale,
        (y + elev) * scale,
        (z + Math.sin(a) * r * 0.85) * scale
      );
      leaf.rotation.set(0.5 + (i % 3) * 0.2, a, 0.25);
      g.add(leaf);
    }
  }
  return g;
}

export function createCherry(mats, scale = 1) {
  const g = new THREE.Group();
  g.userData.sway = 0.04;
  const trunk = mesh(new THREE.CylinderGeometry(0.05 * scale, 0.1 * scale, 1.2 * scale, 8), mats.darkWood);
  trunk.position.y = 0.6 * scale;
  g.add(trunk);
  addBranch(g, mats, 0.2 * scale, 1.0 * scale, 0.05 * scale, 0.5 * scale, 0.25, -0.85, scale);
  addBranch(g, mats, -0.18 * scale, 1.08 * scale, -0.08 * scale, 0.46 * scale, -0.2, 0.8, scale);
  const clusters = [
    [0, 1.38, 0, 0.62],
    [0.34, 1.2, 0.12, 0.4],
    [-0.32, 1.24, -0.1, 0.42],
    [0.08, 1.58, -0.18, 0.34]
  ];
  for (const [x, y, z, r] of clusters) {
    const crown = mesh(new THREE.IcosahedronGeometry(r * scale * 0.7, 1), mats.blossom);
    crown.position.set(x * scale, y * scale, z * scale);
    crown.scale.y = 0.7;
    g.add(crown);
    for (let i = 0; i < 16; i++) {
      const bloom = mesh(new THREE.SphereGeometry(0.045 * scale, 6, 5), i % 3 ? mats.blossom : mats.lotusPink, false, false);
      const a = (i / 16) * Math.PI * 2;
      bloom.position.set(
        (x + Math.cos(a) * r * 0.8) * scale,
        (y + ((i % 4) - 1.5) * 0.06) * scale,
        (z + Math.sin(a) * r * 0.8) * scale
      );
      g.add(bloom);
    }
  }
  return g;
}

export function createWillow(mats, scale = 1) {
  const g = new THREE.Group();
  g.userData.sway = 0.06;
  g.userData.willow = true;
  const trunk = mesh(new THREE.CylinderGeometry(0.075 * scale, 0.14 * scale, 1.6 * scale, 8), mats.wood);
  trunk.position.y = 0.8 * scale;
  trunk.rotation.z = 0.08;
  g.add(trunk);
  const crown = mesh(new THREE.SphereGeometry(0.42 * scale, 10, 8), mats.leaf);
  crown.position.y = 1.68 * scale;
  crown.scale.set(1.35, 0.48, 1.25);
  g.add(crown);
  for (let b = 0; b < 6; b++) {
    const a = (b / 6) * Math.PI * 2;
    const branch = mesh(new THREE.CylinderGeometry(0.015 * scale, 0.028 * scale, 0.7 * scale, 5), mats.wood);
    branch.position.set(Math.cos(a) * 0.28 * scale, 1.55 * scale, Math.sin(a) * 0.28 * scale);
    branch.rotation.set(0.9, a, 0.4);
    g.add(branch);
  }
  const strands = new THREE.Group();
  strands.userData.strands = true;
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    const rad = (0.22 + (i % 6) * 0.07) * scale;
    const strand = new THREE.Group();
    strand.userData.phase = i * 0.35;
    const segs = 6 + (i % 3);
    for (let k = 0; k < segs; k++) {
      const leaf = mesh(new THREE.PlaneGeometry(0.08 * scale, 0.2 * scale), k % 2 ? mats.leafDark : mats.leaf, false, false);
      leaf.position.set(Math.sin(k * 0.4) * 0.03 * scale, -k * 0.18 * scale, 0);
      leaf.rotation.set(0.15, a, 0.2);
      strand.add(leaf);
    }
    strand.position.set(Math.cos(a) * rad, 1.58 * scale, Math.sin(a) * rad);
    strands.add(strand);
  }
  g.add(strands);
  return g;
}

export function createBambooClump(mats, count = 9, seed = 3) {
  const rand = mulberry32(seed);
  const g = new THREE.Group();
  g.userData.sway = 0.035;
  for (let i = 0; i < count; i++) {
    const stalk = new THREE.Group();
    const h = 2.4 + rand() * 1.8;
    const x = (rand() - 0.5) * 1.4;
    const z = (rand() - 0.5) * 1.4;
    const segs = 7;
    for (let s = 0; s < segs; s++) {
      const cyl = mesh(
        new THREE.CylinderGeometry(0.032, 0.04, h / segs, 7),
        s % 2 ? mats.bamboo : mats.bambooDark
      );
      cyl.position.y = (s + 0.5) * (h / segs);
      stalk.add(cyl);
      const node = mesh(new THREE.TorusGeometry(0.042, 0.009, 5, 8), mats.bambooDark, false, false);
      node.rotation.x = Math.PI / 2;
      node.position.y = (s + 1) * (h / segs);
      stalk.add(node);
    }
    for (let L = 0; L < 8; L++) {
      const leaf = mesh(new THREE.PlaneGeometry(0.07, 0.48), L % 2 ? mats.leaf : mats.leafDark, false, false);
      const a = rand() * Math.PI * 2;
      leaf.position.set(Math.cos(a) * 0.14, h * (0.5 + rand() * 0.45), Math.sin(a) * 0.14);
      leaf.rotation.set(0.9, a, 0.35);
      stalk.add(leaf);
    }
    stalk.position.set(x, 0, z);
    stalk.rotation.z = (rand() - 0.5) * 0.1;
    stalk.rotation.x = (rand() - 0.5) * 0.06;
    g.add(stalk);
  }
  return g;
}

export function createShrub(mats, scale = 1, bloom = false) {
  const g = new THREE.Group();
  g.userData.sway = 0.03;
  const mound = mesh(new THREE.IcosahedronGeometry(0.38 * scale, 1), bloom ? mats.blossom : mats.leaf);
  mound.position.y = 0.28 * scale;
  mound.scale.y = 0.7;
  g.add(mound);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const puff = mesh(new THREE.SphereGeometry(0.16 * scale, 7, 6), i % 2 ? mats.leafDark : mats.leaf);
    puff.position.set(Math.cos(a) * 0.22 * scale, 0.26 * scale, Math.sin(a) * 0.22 * scale);
    g.add(puff);
  }
  return g;
}

export function createLotus(mats, pink = true) {
  const g = new THREE.Group();
  const pad = mesh(new THREE.CircleGeometry(0.3, 18), mats.pad, false, true);
  pad.rotation.x = -Math.PI / 2;
  pad.position.y = 0.01;
  const notch = mesh(new THREE.CircleGeometry(0.08, 8), mats.pad, false, false);
  notch.rotation.x = -Math.PI / 2;
  notch.position.set(0.22, 0.012, 0);
  notch.scale.set(0.7, 1, 0.35);
  g.add(pad);
  const flower = new THREE.Group();
  const petalMat = pink ? mats.lotusPink : mats.lotusWhite;
  for (let ring = 0; ring < 2; ring++) {
    const count = ring === 0 ? 8 : 6;
    for (let i = 0; i < count; i++) {
      const petal = mesh(new THREE.SphereGeometry(0.075, 8, 6), petalMat, false, false);
      const a = (i / count) * Math.PI * 2 + ring * 0.3;
      const rad = 0.07 + ring * 0.04;
      petal.position.set(Math.cos(a) * rad, 0.07 + ring * 0.02, Math.sin(a) * rad);
      petal.scale.set(0.65, 1.35, 0.4);
      petal.lookAt(Math.cos(a) * 0.45, 0.28, Math.sin(a) * 0.45);
      flower.add(petal);
    }
  }
  const heart = mesh(new THREE.SphereGeometry(0.045, 8, 6), mats.gold, false, false);
  heart.position.y = 0.11;
  flower.add(heart);
  flower.position.y = 0.04;
  g.add(flower);
  g.userData.bob = true;
  return g;
}

export function createGrassField(mats) {
  const count = 1800;
  const geo = new THREE.PlaneGeometry(0.035, 0.2);
  geo.translate(0, 0.1, 0);
  const mat = mats.leaf.clone();
  mat.side = THREE.DoubleSide;
  const blades = new THREE.InstancedMesh(geo, mat, count);
  blades.castShadow = false;
  blades.receiveShadow = true;
  const dummy = new THREE.Object3D();
  const rand = mulberry32(77);
  let placed = 0;
  let guard = 0;
  while (placed < count && guard < count * 8) {
    guard++;
    const x = (rand() - 0.5) * 32;
    const z = (rand() - 0.5) * 32;
    if (!walkable(x, z)) continue;
    if (Math.hypot(x, z + 1) < 3.0) continue;
    dummy.position.set(x, groundHeight(x, z), z);
    dummy.rotation.set((rand() - 0.5) * 0.2, rand() * Math.PI, (rand() - 0.5) * 0.25);
    dummy.scale.setScalar(0.7 + rand() * 0.8);
    dummy.updateMatrix();
    blades.setMatrixAt(placed, dummy.matrix);
    placed++;
  }
  blades.count = placed;
  blades.instanceMatrix.needsUpdate = true;
  return blades;
}

export function scatterGarden(mats, scene) {
  const sway = [];
  const rand = mulberry32(42);

  const place = (obj, x, z, ry = 0) => {
    if (!walkable(x, z) && !isWater(x, z, -0.4)) return;
    obj.position.set(x, groundHeight(x, z), z);
    obj.rotation.y = ry;
    scene.add(obj);
    if (obj.userData.sway) sway.push(obj);
  };

  const pines = [
    [-11.2, -4.4, 1.2],
    [-12.0, 1.2, 1.0],
    [11.4, -6.2, 1.25],
    [12.2, 3.4, 1.05],
    [-4.8, -10.6, 1.15],
    [3.6, -11.2, 0.95],
    [-9.4, 8.6, 0.9],
    [9.8, 7.4, 0.88],
    [-13.2, -7.2, 0.82],
    [13.0, -1.4, 0.92]
  ];
  pines.forEach(([x, z, s], i) => place(createPine(mats, s), x, z, i * 0.4));

  const maples = [
    [-7.4, 3.8, 1.02, false],
    [4.8, 8.8, 0.98, true],
    [-10.2, -8.2, 1.12, true],
    [10.6, -2.8, 1.02, false],
    [2.2, -8.8, 0.9, true],
    [-1.8, 11.2, 0.84, false],
    [7.6, 5.6, 0.86, true]
  ];
  maples.forEach(([x, z, s, gold], i) => place(createMaple(mats, s, gold), x, z, i * 0.7));

  place(createCherry(mats, 1.05), -2.8, 9.6, 0.3);
  place(createCherry(mats, 0.92), 3.4, 10.4, 1.1);
  place(createCherry(mats, 0.88), -11.0, 4.2, 2.0);
  place(createCherry(mats, 0.8), 8.8, -8.2, 0.6);

  place(createWillow(mats, 1.2), -4.6, 8.8, 0.4);
  place(createWillow(mats, 1.05), 4.9, 8.4, 1.2);
  place(createWillow(mats, 0.95), -9.6, 5.8, 2.1);
  place(createWillow(mats, 0.88), 6.8, 7.2, 0.8);

  const clumps = [
    [-12.4, -1.2, 12, 3],
    [12.6, 0.4, 11, 7],
    [-2.2, -12.2, 9, 11],
    [8.8, -9.4, 10, 19],
    [-13.0, 3.6, 8, 23],
    [11.2, 6.8, 8, 29]
  ];
  clumps.forEach(([x, z, c, seed]) => {
    const b = createBambooClump(mats, c, seed);
    b.position.set(x, groundHeight(x, z), z);
    scene.add(b);
    sway.push(b);
  });

  const shrubs = [
    [-3.8, 4.6, 1.0, false],
    [3.6, 4.2, 0.9, true],
    [-6.2, -4.4, 1.05, false],
    [5.8, -2.4, 0.85, true],
    [-1.2, -6.8, 0.95, false],
    [2.8, -4.6, 0.8, true],
    [-8.4, 2.2, 0.9, false],
    [9.2, 1.8, 0.88, false],
    [-0.6, 10.8, 0.78, true],
    [1.4, -10.4, 0.82, false]
  ];
  shrubs.forEach(([x, z, s, bloom], i) => place(createShrub(mats, s, bloom), x, z, i));

  const rocks = [
    [-2.4, -4.8, 1.35, 2],
    [-1.4, -5.6, 0.85, 5],
    [2.8, -5.2, 1.15, 8],
    [-6.8, 1.4, 0.95, 4],
    [5.4, 3.2, 1.05, 9],
    [1.2, 10.6, 0.75, 12],
    [-8.8, -0.6, 1.2, 6],
    [0.4, -7.4, 0.9, 14],
    [8.2, -4.8, 1.0, 17]
  ];
  rocks.forEach(([x, z, s, seed]) => {
    const rock = createTaihuRock(mats, s, seed);
    rock.position.set(x, groundHeight(x, z) + 0.28 * s, z);
    rock.rotation.y = seed;
    scene.add(rock);
  });

  const shore = (pond, count, seed0) => {
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + seed0;
      const x = pond.x + Math.cos(a) * pond.rx * 1.05;
      const z = pond.z + Math.sin(a) * pond.rz * 1.05;
      if (Math.hypot(x, z) > WORLD.radius - 1.2) continue;
      const rock = createTaihuRock(mats, 0.26 + (i % 4) * 0.07, seed0 * 10 + i);
      rock.position.set(x, groundHeight(x, z) + 0.08, z);
      rock.scale.y *= 0.5;
      scene.add(rock);
    }
  };
  shore(POND, 28, 0.2);
  shore(WEST_POND, 16, 1.1);

  scene.add(createGrassField(mats));

  for (let i = 0; i < 40; i++) {
    const x = (rand() - 0.5) * 28;
    const z = (rand() - 0.5) * 28;
    if (!walkable(x, z)) continue;
    const flower = mesh(
      new THREE.SphereGeometry(0.045, 6, 5),
      i % 3 === 0 ? mats.lotusPink : i % 3 === 1 ? mats.blossom : mats.mapleGold,
      false,
      false
    );
    flower.position.set(x, groundHeight(x, z) + 0.08, z);
    scene.add(flower);
  }

  return sway;
}
