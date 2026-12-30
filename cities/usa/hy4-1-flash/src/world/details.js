import * as THREE from 'three';
import { makeSignTexture } from './materials.js';

/** Map facade-local (u=along wall, v=up, n=outward) to world coordinates. */
export function fp(facing, x, y, z, u, v, n) {
  switch (facing) {
    case '+z': return [x + u, y + v, z + n];
    case '-z': return [x - u, y + v, z - n];
    case '+x': return [x + n, y + v, z - u];
    case '-x': return [x - n, y + v, z + u];
    default: return [x + u, y + v, z + n];
  }
}

/** Add a box in facade-local coords. w along facade, h vertical, d outward depth. */
export function fbox(b, facing, x, y, z, u, v, n, w, h, d, mat, rotExtra = 0) {
  const [wx, wy, wz] = fp(facing, x, y, z, u, v, n);
  const alongX = facing === '+z' || facing === '-z';
  const sx = alongX ? w : d;
  const sz = alongX ? d : w;
  let rx = 0, rz = 0;
  if (rotExtra) {
    if (facing === '+z') rx = rotExtra;
    else if (facing === '-z') rx = -rotExtra;
    else if (facing === '+x') rz = -rotExtra;
    else rz = rotExtra;
  }
  b.box(mat, wx, wy, wz, sx, h, sz, rx, 0, rz);
}

export function buildWindow(b, facing, x, y, z, u, v, w = 1.05, h = 1.6, mats, opts = {}) {
  const { shutters = true, lit = false, arch = false } = opts;
  const frame = mats.cream;
  const glass = lit ? mats.litWindow : mats.glass;
  // recessed dark frame + glass
  fbox(b, facing, x, y, z, u, v, 0.02, w + 0.16, h + 0.16, 0.08, frame);
  fbox(b, facing, x, y, z, u, v, 0.05, w, h, 0.05, glass);
  // muntins
  fbox(b, facing, x, y, z, u, v, 0.09, 0.06, h, 0.04, frame);
  fbox(b, facing, x, y, z, u, v, 0.09, w, 0.06, 0.04, frame);
  // sill
  fbox(b, facing, x, y, z, u, v - h / 2 - 0.09, 0.12, w + 0.34, 0.11, 0.26, frame);
  if (shutters) {
    const sw = w * 0.36;
    const off = w / 2 + sw / 2 + 0.12;
    fbox(b, facing, x, y, z, u - off, v, 0.1, sw, h + 0.04, 0.07, mats.ironGreen);
    fbox(b, facing, x, y, z, u + off, v, 0.1, sw, h + 0.04, 0.07, mats.ironGreen);
    for (let i = -2; i <= 2; i++) {
      fbox(b, facing, x, y, z, u - off, v + i * (h / 6), 0.145, sw - 0.08, 0.045, 0.02, mats.ironGreen);
      fbox(b, facing, x, y, z, u + off, v + i * (h / 6), 0.145, sw - 0.08, 0.045, 0.02, mats.ironGreen);
    }
  }
  if (arch) {
    fbox(b, facing, x, y, z, u, v + h / 2 + 0.07, 0.08, w + 0.3, 0.14, 0.14, frame);
  }
}

export function buildDoor(b, facing, x, y, z, u, v, mats, color = null) {
  const w = 1.15, h = 2.35;
  const doorMat = color || mats.wood;
  fbox(b, facing, x, y, z, u, v, 0.04, w + 0.24, h + 0.22, 0.1, mats.cream);
  fbox(b, facing, x, y, z, u, v - 0.06, 0.08, w, h - 0.15, 0.07, doorMat);
  // panels
  for (const py of [-0.55, 0.45]) {
    fbox(b, facing, x, y, z, u, v + py, 0.125, w - 0.34, 0.72, 0.03, mats.woodLight);
  }
  // brass knob
  fbox(b, facing, x, y, z, u + 0.36, v - 0.15, 0.16, 0.09, 0.09, 0.09, mats.brass);
  // fanlight transom
  fbox(b, facing, x, y, z, u, v + h / 2 - 0.02, 0.08, w, 0.42, 0.05, mats.litWindow);
  for (let i = -2; i <= 2; i++) {
    fbox(b, facing, x, y, z, u + i * 0.2, v + h / 2 - 0.02, 0.12, 0.035, 0.4, 0.03, mats.cream);
  }
}

/** Ornate New Orleans wrought-iron balcony. */
export function buildBalcony(b, facing, x, y, z, width, depth = 0.95, mats, opts = {}) {
  const { brackets = true } = opts;
  const iron = opts.color || mats.iron;
  const railH = 0.88;
  // deck
  fbox(b, facing, x, y, z, 0, 0, depth / 2, width, 0.11, depth, iron);
  fbox(b, facing, x, y, z, 0, -0.07, depth / 2, width, 0.06, depth * 0.9, mats.wood);
  // top & bottom rail along front and sides
  fbox(b, facing, x, y, z, 0, railH, depth, width + 0.06, 0.075, 0.075, iron);
  fbox(b, facing, x, y, z, 0, 0.12, depth, width + 0.06, 0.06, 0.06, iron);
  for (const side of [-1, 1]) {
    fbox(b, facing, x, y, z, side * width / 2, railH, depth / 2, 0.065, 0.065, depth, iron);
    fbox(b, facing, x, y, z, side * width / 2, 0.12, depth / 2, 0.055, 0.055, depth, iron);
  }
  // balusters
  const count = Math.max(6, Math.round(width * 3.2));
  for (let i = 0; i <= count; i++) {
    const u = -width / 2 + (i * width) / count;
    fbox(b, facing, x, y, z, u, railH / 2 + 0.05, depth, 0.045, railH - 0.1, 0.045, iron);
  }
  for (let i = 1; i < count; i++) {
    const u = -width / 2 + (i * width) / count;
    const [px, py, pz] = fp(facing, x, y, z, u, railH * 0.52, depth);
    b.cyl(iron, px, py, pz, 0.13, 0.13, 0.035, Math.PI / 2, facing === '+x' || facing === '-x' ? Math.PI / 2 : 0, 0, 8);
  }
  // side balusters
  for (const side of [-1, 1]) {
    for (let i = 1; i < 4; i++) {
      fbox(b, facing, x, y, z, side * width / 2, railH / 2 + 0.05, (i * depth) / 4, 0.04, railH - 0.1, 0.04, iron);
    }
  }
  // decorative brackets beneath
  if (brackets) {
    const bc = Math.max(2, Math.round(width / 2.4));
    for (let i = 0; i <= bc; i++) {
      const u = -width / 2 + (i * width) / bc;
      fbox(b, facing, x, y, z, u, -0.32, depth * 0.5, 0.06, 0.62, 0.06, iron, 0.55);
    }
  }
}

export function buildAwning(b, facing, x, y, z, u, v, w, d, mat, mats, { scallop = true } = {}) {
  fbox(b, facing, x, y, z, u, v, d / 2 + 0.08, w, 0.08, d, mat, 0.32);
  if (scallop) {
    fbox(b, facing, x, y, z, u, v - 0.3, d + 0.04, w, 0.25, 0.06, mat);
    const n = Math.max(4, Math.round(w * 2));
    for (let i = 0; i < n; i++) {
      const uu = u - w / 2 + (i + 0.5) * (w / n);
      const [px, py, pz] = fp(facing, x, y, z, uu, v - 0.44, d + 0.04);
      b.sphere(mat, px, py, pz, w / (n * 2), 0.09, 0.04);
    }
  }
  // iron support rods
  for (const s of [-1, 1]) {
    fbox(b, facing, x, y, z, u + s * (w / 2 - 0.05), v - 0.2, d * 0.55, 0.04, 0.04, d, mats.iron, -0.4);
  }
}

export function buildSign(b, facing, x, y, z, u, v, text, opts = {}) {
  const w = opts.w || 3.4, h = opts.h || 0.8;
  const tex = makeSignTexture(text, opts.sign || {});
  const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7, side: THREE.DoubleSide });
  fbox(b, facing, x, y, z, u, v, opts.n ?? 0.12, w, h, 0.07, mat);
  fbox(b, facing, x, y, z, u, v, (opts.n ?? 0.12) - 0.05, w + 0.12, h + 0.12, 0.05, opts.frame || b._mats?.iron || null || mat);
}

export function buildStreetLamp(b, x, z, mats, lampPositions, height = 4.2, twin = true) {
  const iron = mats.iron;
  b.cyl(iron, x, 0.22, z, 0.24, 0.3, 0.44, 0, 0, 0, 8);
  b.cyl(iron, x, height / 2, z, 0.07, 0.11, height, 0, 0, 0, 8);
  if (twin) {
    for (const s of [-1, 1]) {
      b.box(iron, x + s * 0.38, height - 0.08, z, 0.82, 0.06, 0.06);
      b.cyl(iron, x + s * 0.72, height - 0.32, z, 0.05, 0.05, 0.5, 0, 0, 0, 8);
      b.cyl(mats.lampGlow, x + s * 0.72, height + 0.02, z, 0.12, 0.10, 0.28, 0, 0, 0, 8);
      b.cone(mats.brass, x + s * 0.72, height + 0.23, z, 0.17, 0.11);
      b.sphere(mats.brass, x + s * 0.72, height + 0.31, z, 0.045);
      if (lampPositions) lampPositions.push(new THREE.Vector3(x + s * 0.72, height + 0.06, z));
    }
  } else {
    b.cyl(mats.lampGlow, x, height + 0.18, z, 0.13, 0.10, 0.3, 0, 0, 0, 8);
    b.cone(mats.brass, x, height + 0.39, z, 0.18, 0.11);
    b.sphere(mats.brass, x, height + 0.47, z, 0.045);
    if (lampPositions) lampPositions.push(new THREE.Vector3(x, height + 0.24, z));
  }
}

export function buildBench(b, x, z, ry, mats) {
  const cos = Math.cos(ry), sin = Math.sin(ry);
  const p = (u, v, n) => [x + u * cos + n * sin, v, z - u * sin + n * cos];
  for (const s of [-0.75, 0.75]) {
    const [lx, , lz] = p(s, 0.28, 0);
    b.box(mats.iron, lx, 0.28, lz, 0.09, 0.56, 0.07, 0, ry, 0);
  }
  const [sx, , sz] = p(0, 0.52, 0);
  b.box(mats.wood, sx, 0.52, sz, 1.85, 0.09, 0.5, 0, ry, 0);
  const [bx, , bz] = p(0, 0.82, -0.22);
  b.box(mats.wood, bx, 0.82, bz, 1.85, 0.44, 0.08, 0, ry, 0);
}

export function buildPlanter(b, x, y, z, w, d, mats, flowers = true) {
  b.box(mats.terracottaPot, x, y + 0.22, z, w, 0.44, d);
  b.box(mats.wood, x, y + 0.45, z, w + 0.08, 0.07, d + 0.08);
  b.box(mats.grass, x, y + 0.49, z, w - 0.1, 0.06, d - 0.1);
  if (flowers) {
    const n = Math.max(3, Math.round(w * 2.5));
    for (let i = 0; i < n; i++) {
      const u = -w / 2 + 0.22 + (i * (w - 0.44)) / Math.max(1, n - 1);
      const v = (i % 2 ? 1 : -1) * (d * 0.2);
      b.sphere(i % 3 === 0 ? mats.pink : mats.leafMid, x + u, y + 0.58, z + v, 0.13, 0.12, 0.13);
    }
  }
}

export function buildHydrant(b, x, z, mats) {
  b.cyl(mats.ironGreen, x, 0.3, z, 0.11, 0.14, 0.6, 0, 0, 0, 8);
  b.sphere(mats.ironGreen, x, 0.62, z, 0.14);
  b.box(mats.ironGreen, x, 0.48, z, 0.34, 0.08, 0.09);
  b.cyl(mats.brass, x, 0.75, z, 0.05, 0.08, 0.12, 0, 0, 0, 8);
}

/** Animated tree as a THREE.Group with sway metadata. */
export function makeTree(type, x, z, scale, mats, rand, swayList) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.scale.setScalar(scale);
  const r = (a, b) => a + rand() * (b - a);

  if (type === 'oak') {
    const trunkH = r(2.6, 3.4);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.42, trunkH, 8), mats.wood);
    trunk.position.y = trunkH / 2;
    trunk.castShadow = true;
    g.add(trunk);
    // gnarled limbs
    for (let i = 0; i < 5; i++) {
      const ang = (i / 5) * Math.PI * 2 + r(-0.3, 0.3);
      const limb = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.17, 1.7, 6), mats.wood);
      limb.position.set(Math.cos(ang) * 0.65, trunkH + 0.4, Math.sin(ang) * 0.65);
      limb.rotation.z = -Math.cos(ang) * 0.7;
      limb.rotation.x = Math.sin(ang) * 0.7;
      limb.castShadow = true;
      g.add(limb);
    }
    // broad canopy lobes
    const canopy = new THREE.Group();
    canopy.position.y = trunkH + 0.75;
    const leafMats = [mats.leafDark, mats.leafMid, mats.leafLight];
    for (let i = 0; i < 11; i++) {
      const ang = (i / 11) * Math.PI * 2 + r(-0.4, 0.4);
      const rad = r(0.4, 2.5);
      const sy = r(0.75, 1.25);
      const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r(0.85, 1.35), 1), leafMats[i % 3]);
      m.position.set(Math.cos(ang) * rad, r(-0.2, 0.9), Math.sin(ang) * rad);
      m.scale.set(1.25, sy, 1.25);
      m.castShadow = true;
      canopy.add(m);
    }
    // Spanish moss drapes
    const moss = new THREE.Group();
    for (let i = 0; i < 14; i++) {
      const ang = r(0, Math.PI * 2);
      const rad = r(0.7, 2.7);
      const len = r(0.7, 1.6);
      const strand = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.05, len, 5), mats.moss);
      strand.position.set(Math.cos(ang) * rad, -0.35 - len / 2, Math.sin(ang) * rad);
      moss.add(strand);
      const tuft = new THREE.Mesh(new THREE.IcosahedronGeometry(0.11, 0), mats.moss);
      tuft.position.set(strand.position.x, strand.position.y - len / 2, strand.position.z);
      moss.add(tuft);
    }
    canopy.add(moss);
    g.add(canopy);
    swayList.push({ obj: canopy, phase: rand() * 6.28, amp: 0.022, moss });
  } else if (type === 'palm') {
    const h = r(3.8, 5.0);
    const segs = 7;
    for (let i = 0; i < segs; i++) {
      const t = i / segs;
      const seg = new THREE.Mesh(new THREE.CylinderGeometry(0.13 - t * 0.05, 0.16 - t * 0.05, h / segs + 0.06, 7), mats.woodLight);
      seg.position.set(Math.sin(t * 0.8) * 0.42, (i + 0.5) * (h / segs), 0);
      seg.rotation.z = -0.11;
      seg.castShadow = true;
      g.add(seg);
    }
    const crown = new THREE.Group();
    crown.position.set(Math.sin(0.8) * 0.42, h, 0);
    for (let i = 0; i < 9; i++) {
      const ang = (i / 9) * Math.PI * 2;
      const frond = new THREE.Mesh(new THREE.ConeGeometry(0.32, 2.5, 4), i % 2 ? mats.leafMid : mats.leafDark);
      frond.position.set(Math.cos(ang) * 1.05, -0.1, Math.sin(ang) * 1.05);
      frond.rotation.z = -Math.cos(ang) * 1.15;
      frond.rotation.x = Math.sin(ang) * 1.15;
      frond.scale.set(1, 1, 0.32);
      frond.castShadow = true;
      crown.add(frond);
    }
    g.add(crown);
    swayList.push({ obj: crown, phase: rand() * 6.28, amp: 0.05 });
  } else if (type === 'crape') {
    const h = r(2.0, 2.7);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.16, h, 6), mats.wood);
    trunk.position.y = h / 2;
    trunk.castShadow = true;
    g.add(trunk);
    const crown = new THREE.Group();
    crown.position.y = h;
    for (let i = 0; i < 7; i++) {
      const ang = (i / 7) * Math.PI * 2 + r(-0.3, 0.3);
      const rad = r(0.25, 0.85);
      const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r(0.5, 0.8), 1), i % 3 === 0 ? mats.pink : mats.leafMid);
      m.position.set(Math.cos(ang) * rad, r(-0.1, 0.75), Math.sin(ang) * rad);
      m.castShadow = true;
      crown.add(m);
    }
    g.add(crown);
    swayList.push({ obj: crown, phase: rand() * 6.28, amp: 0.04 });
  } else if (type === 'banana') {
    const crown = new THREE.Group();
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2 + r(-0.2, 0.2);
      const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.05, 1.7), mats.leafLight);
      leaf.position.set(Math.cos(ang) * 0.7, 1.25 + r(-0.2, 0.4), Math.sin(ang) * 0.7);
      leaf.rotation.y = -ang + Math.PI / 2;
      leaf.rotation.x = -0.45;
      leaf.castShadow = true;
      crown.add(leaf);
    }
    g.add(crown);
    swayList.push({ obj: crown, phase: rand() * 6.28, amp: 0.07 });
  }
  return g;
}
