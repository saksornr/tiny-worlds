import * as THREE from 'three';
import { box, cyl, mesh, add } from './geo.js';

function gableRoof(w, d, h, mat, y) {
  const shape = new THREE.Shape();
  shape.moveTo(-w / 2, 0);
  shape.lineTo(0, h);
  shape.lineTo(w / 2, 0);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: false });
  geo.translate(0, 0, -d / 2);
  const roof = mesh(geo, mat, 0, y, 0);
  return roof;
}
import { pick, chance, randRange } from './rng.js';

function addWindow(group, mats, x, y, z, w, h, rotY = 0) {
  const frame = box(w + 0.06, h + 0.06, 0.05, mats.trim, x, y, z);
  frame.rotation.y = rotY;
  const glass = box(w, h, 0.04, mats.window, x, y, z);
  glass.rotation.y = rotY;
  glass.position.x += Math.sin(rotY) * 0.02;
  glass.position.z += Math.cos(rotY) * 0.02;
  add(group, frame);
  add(group, glass);
  return glass;
}

function addShutterPair(group, mats, x, y, z, h, rotY, mat) {
  const left = box(0.08, h, 0.03, mat, 0, 0, 0);
  const right = box(0.08, h, 0.03, mat, 0, 0, 0);
  left.rotation.y = rotY;
  right.rotation.y = rotY;
  const ox = Math.cos(rotY) * 0.16;
  const oz = -Math.sin(rotY) * 0.16;
  left.position.set(x - ox, y, z - oz);
  right.position.set(x + ox, y, z + oz);
  add(group, left);
  add(group, right);
}

function addBalcony(group, mats, width, y, z) {
  add(group, box(width * 0.72, 0.05, 0.38, mats.iron, 0, y, z + 0.22));
  const railY = y + 0.22;
  add(group, box(width * 0.72, 0.03, 0.03, mats.iron, 0, railY, z + 0.4));
  const n = Math.max(4, Math.floor(width * 2.2));
  for (let i = 0; i < n; i++) {
    const x = -width * 0.34 + (i / (n - 1)) * width * 0.68;
    add(group, box(0.025, 0.28, 0.025, mats.iron, x, y + 0.16, z + 0.4));
  }
}

function addStoop(group, mats, z) {
  add(group, box(0.7, 0.08, 0.42, mats.stone, 0, 0.04, z + 0.28));
  add(group, box(0.58, 0.08, 0.28, mats.stone, 0, 0.12, z + 0.2));
}

export function createTownhouse(mats, rand, opts = {}) {
  const w = opts.w ?? randRange(rand, 1.7, 2.5);
  const d = opts.d ?? randRange(rand, 2.2, 3.1);
  const floors = opts.floors ?? (chance(rand, 0.45) ? 3 : 2);
  const h = floors * 1.05 + 0.15;
  const wall = opts.wall ?? pick(rand, [mats.brick, mats.brick, mats.plaster, mats.cream, mats.sage, mats.blush]);
  const roofMat = opts.roof ?? pick(rand, [mats.roof, mats.roofRed, mats.slate]);
  const shutter = chance(rand, 0.5) ? mats.shutter : mats.shutterBlue;
  const g = new THREE.Group();

  add(g, box(w, h, d, wall, 0, h / 2, 0));
  add(g, box(w + 0.08, 0.08, d + 0.08, mats.trim, 0, h + 0.02, 0));

  const roofH = 0.62 + rand() * 0.18;
  add(g, gableRoof(w + 0.12, d + 0.12, roofH, roofMat, h));

  if (chance(rand, 0.7)) {
    add(g, box(0.22, 0.55, 0.22, mats.brickDark, w * 0.28, h + 0.35, -d * 0.18));
  }

  const cols = w > 2.1 ? 3 : 2;
  for (let f = 0; f < floors; f++) {
    const y = 0.62 + f * 1.05;
    for (let c = 0; c < cols; c++) {
      const x = -w * 0.28 + (cols === 1 ? 0 : (c / (cols - 1)) * w * 0.56);
      if (f === 0 && Math.abs(x) < 0.22) continue;
      addWindow(g, mats, x, y, d / 2 + 0.01, 0.28, 0.42);
      if (chance(rand, 0.75)) addShutterPair(g, mats, x, y, d / 2 + 0.03, 0.42, 0, shutter);
    }
    if (f > 0 && chance(rand, 0.55)) {
      addWindow(g, mats, w / 2 + 0.01, y, 0, 0.26, 0.4, Math.PI / 2);
    }
  }

  add(g, box(0.32, 0.62, 0.06, chance(rand, 0.4) ? mats.doorRed : mats.door, 0, 0.34, d / 2 + 0.02));
  addStoop(g, mats, d / 2);

  if (floors >= 2 && chance(rand, 0.55)) {
    addBalcony(g, mats, w, 1.18, d / 2);
  }

  g.userData.kind = 'townhouse';
  return g;
}

export function createWarehouse(mats, rand, w = 6.5, d = 3.4, h = 3.4) {
  const g = new THREE.Group();
  add(g, box(w, h, d, mats.brick, 0, h / 2, 0));
  add(g, box(w + 0.1, 0.12, d + 0.1, mats.slate, 0, h + 0.04, 0));
  const cols = Math.max(3, Math.floor(w / 1.15));
  for (let f = 0; f < 3; f++) {
    for (let c = 0; c < cols; c++) {
      const x = -w / 2 + 0.7 + c * ((w - 1.4) / Math.max(1, cols - 1));
      addWindow(g, mats, x, 0.7 + f * 1.0, d / 2 + 0.01, 0.38, 0.55);
    }
  }
  add(g, box(1.1, 1.5, 0.08, mats.woodDark, 0, 0.78, d / 2 + 0.03));
  if (chance(rand, 0.6)) {
    add(g, box(w * 0.9, 0.08, 0.7, mats.wood, 0, 1.55, d / 2 + 0.4));
    for (let i = -2; i <= 2; i++) {
      add(g, box(0.06, 1.4, 0.06, mats.iron, i * (w * 0.18), 0.85, d / 2 + 0.7));
    }
  }
  return g;
}

export function createMansion(mats, rand) {
  const w = 4.2;
  const d = 3.4;
  const h = 3.3;
  const g = new THREE.Group();
  const wall = pick(rand, [mats.cream, mats.plaster, mats.sage]);
  add(g, box(w, h, d, wall, 0, h / 2, 0));
  add(g, box(w + 0.12, 0.1, d + 0.12, mats.trim, 0, h + 0.04, 0));
  add(g, gableRoof(w + 0.16, d + 0.16, 0.85, mats.slate, h));

  for (let i = -1; i <= 1; i++) {
    add(g, cyl(0.09, 0.1, 1.7, mats.trim, i * 0.85, 0.9, d / 2 + 0.55, 8));
  }
  add(g, box(3.1, 0.1, 1.3, mats.trim, 0, 1.8, d / 2 + 0.5));
  add(g, box(3.2, 0.08, 1.4, mats.stone, 0, 0.08, d / 2 + 0.45));

  for (let f = 0; f < 2; f++) {
    for (let c = -1; c <= 1; c++) {
      if (f === 0 && c === 0) continue;
      addWindow(g, mats, c * 1.15, 0.85 + f * 1.15, d / 2 + 0.01, 0.36, 0.55);
      addShutterPair(g, mats, c * 1.15, 0.85 + f * 1.15, d / 2 + 0.03, 0.55, 0, mats.shutter);
    }
  }
  add(g, box(0.42, 0.85, 0.07, mats.door, 0, 0.48, d / 2 + 0.02));
  addBalcony(g, mats, w * 0.7, 1.85, d / 2);
  return g;
}

export function createShop(mats, rand) {
  const w = randRange(rand, 2.2, 3.0);
  const d = 2.6;
  const h = 2.3;
  const g = new THREE.Group();
  add(g, box(w, h, d, pick(rand, [mats.brick, mats.cream, mats.blush]), 0, h / 2, 0));
  add(g, box(w + 0.2, 0.08, 0.7, mats.shutter, 0, 1.55, d / 2 + 0.28));
  add(g, box(w * 0.7, 0.7, 0.06, mats.window, 0, 0.85, d / 2 + 0.02));
  add(g, box(0.34, 0.7, 0.06, mats.door, w * 0.28, 0.4, d / 2 + 0.02));
  addWindow(g, mats, -w * 0.22, 1.9, d / 2 + 0.01, 0.3, 0.38);
  addWindow(g, mats, w * 0.22, 1.9, d / 2 + 0.01, 0.3, 0.38);
  add(g, box(w, 0.18, d, mats.roof, 0, h + 0.08, 0));
  return g;
}
