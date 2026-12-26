import * as THREE from 'three';
import { Rng, shade, Builder, mat4, TAU } from '../core/utils.js';
import { LAND } from '../core/config.js';

// Shared foliage material (faceted, vertex-coloured)
let _natureMat = null;
export function natureMaterial() {
  if (!_natureMat) {
    _natureMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.84, metalness: 0.0, flatShading: true });
  }
  return _natureMat;
}

const GREENS = ['#3f5f3c', '#4a6c40', '#567a48', '#39573a', '#60854c', '#446646'];
const DEEP_GREENS = ['#2f5240', '#375e47', '#2a4938', '#3f6a4f', '#274435'];

// ─────────────────────────── tree generators (local space, base at y=0) ───────────────────────────

function trunk(b, rng, col, x0, z0, x1, y1, z1, r0, r1, seg = 7) {
  const dx = x1 - x0, dy = y1, dz = z1 - z0;
  const len = Math.hypot(dx, dy, dz);
  const g = new THREE.CylinderGeometry(r1, r0, len, seg);
  // tilt from Y toward (dx, dz)
  const tilt = Math.atan2(Math.hypot(dx, dz), dy);
  const ry = Math.atan2(dx, dz);
  b.add('nature', g, col, (x0 + x1) / 2, y1 / 2, (z0 + z1) / 2, tilt, ry, 0);
  const mid = len;
  return mid;
}

function moss(b, rng, x, y, z, n = 3) {
  for (let i = 0; i < n; i++) {
    const len = rng.range(0.18, 0.4);
    const g = new THREE.CylinderGeometry(0.006, 0.028, len, 4, 1, true);
    b.add('nature', g, i % 2 ? '#a7b396' : '#8e9b84', x + rng.range(-0.08, 0.08), y - len / 2, z + rng.range(-0.08, 0.08), rng.range(-0.12, 0.12), rng.range(0, TAU), rng.range(-0.12, 0.12));
  }
}

function genOak(b, rng, s, withMoss) {
  const trunkC = ['#5c4b3d', '#665444', '#54453a'][rng.int(0, 2)];
  const H = rng.range(0.78, 0.95) * s;
  trunk(b, rng, trunkC, 0, -0.05, rng.range(-0.06, 0.06), H * 0.62, rng.range(-0.05, 0.05), 0.1 * s, 0.075 * s, 8);
  // flared root
  b.cone('nature', shade(trunkC, -0.1), 0.17 * s, 0.16 * s, 0, 0.03, 0, 8);
  // main limbs
  const limbs = 4 + (rng.chance(0.5) ? 1 : 0);
  const tips = [];
  for (let i = 0; i < limbs; i++) {
    const a = (i / limbs) * TAU + rng.range(-0.35, 0.35);
    const r = rng.range(0.36, 0.58) * s;
    const tipY = H * rng.range(0.92, 1.18);
    const tx = Math.cos(a) * r, tz = Math.sin(a) * r, sx = Math.cos(a) * 0.06 * s, sz = Math.sin(a) * 0.06 * s;
    trunk(b, rng, shade(trunkC, 0.04), sx, H * 0.58, tx, tipY, tz, 0.055 * s, 0.035 * s, 6);
    tips.push([tx, tipY, tz]);
    // secondary twigs
    const a2 = a + rng.range(0.4, 0.9) * rng.sign();
    const r2 = r * 1.15;
    trunk(b, rng, trunkC, tx * 0.7, H * 0.8, Math.cos(a2) * r2, tipY + rng.range(-0.05, 0.12) * s, Math.sin(a2) * r2, 0.032 * s, 0.02 * s, 5);
  }
  // canopy blobs
  const blobs = [];
  const n = 8 + rng.int(0, 3);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + rng.range(-0.3, 0.3);
    const rr = i === 0 ? 0 : rng.range(0.3, 0.66) * s;
    const bx = Math.cos(a) * rr, bz = Math.sin(a) * rr;
    const by = H * 0.98 + (i === 0 ? 0.22 * s : rng.range(-0.12, 0.2) * s) + (rr < 0.35 ? 0.08 * s : 0);
    const rad = rng.range(0.34, 0.5) * s * (i === 0 ? 1.12 : 1);
    const c = new THREE.Color(rng.pick(GREENS));
    c.offsetHSL(rng.range(-0.02, 0.02), rng.range(-0.04, 0.05), rng.range(-0.03, 0.04));
    b.add('nature', new THREE.IcosahedronGeometry(rad, 1), c, bx, by, bz, rng.range(-0.3, 0.3), rng.range(0, TAU), rng.range(-0.3, 0.3), 1.2, rng.range(0.62, 0.82), 1.2);
    blobs.push([bx, by, bz, rad]);
  }
  // shade underside blobs
  for (let i = 0; i < 4; i++) {
    const [bx, by, bz, rad] = rng.pick(blobs);
    b.add('nature', new THREE.IcosahedronGeometry(rad * 0.7, 0), '#334c35', bx * 1.06, by - rad * 0.55, bz * 1.06, 0, rng.range(0, TAU), 0, 1.15, 0.55, 1.15);
  }
  if (withMoss) {
    for (const [tx, ty, tz] of tips) moss(b, rng, tx * 1.05, ty - 0.02, tz * 1.05, 3);
    for (let i = 0; i < 4; i++) {
      const [bx, by, bz, rad] = rng.pick(blobs);
      moss(b, rng, bx * 1.15, by - rad * 0.35, bz * 1.15, 2);
    }
  }
}

function genMagnolia(b, rng, s) {
  const H = 1.05 * s;
  b.cone('nature', '#4b3a2d', 0.12 * s, 0.16 * s, 0, 0.04, 0, 7);
  trunk(b, rng, '#4a3a2e', 0, -0.04, rng.range(-0.03, 0.03), H * 0.55, rng.range(-0.03, 0.03), 0.07 * s, 0.05 * s, 7);
  const cx = 0, cy = H * 0.82, cz = 0;
  const blobs = [];
  const n = 6 + rng.int(0, 2);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + rng.range(-0.3, 0.3);
    const rr = i === 0 ? 0 : rng.range(0.22, 0.4) * s;
    const by = cy + (i === 0 ? 0.26 * s : rng.range(-0.28, 0.16) * s);
    const rad = rng.range(0.3, 0.4) * s;
    const c = new THREE.Color(rng.pick(DEEP_GREENS));
    c.offsetHSL(rng.range(-0.015, 0.02), rng.range(-0.03, 0.06), rng.range(-0.02, 0.05));
    const bx = Math.cos(a) * rr, bz = Math.sin(a) * rr;
    b.add('nature', new THREE.IcosahedronGeometry(rad, 1), c, bx, by, bz, 0, rng.range(0, TAU), 0, 1.0, 1.25, 1.0);
    blobs.push([bx, by, bz, rad]);
  }
  // big creamy-white blossoms
  const flowers = 7 + rng.int(0, 4);
  for (let i = 0; i < flowers; i++) {
    const [bx, by, bz, rad] = rng.pick(blobs);
    const a = rng.range(0, TAU), el = rng.range(0.15, 0.95);
    const fx = bx + Math.cos(a) * Math.cos(el) * rad * 0.95;
    const fz = bz + Math.sin(a) * Math.cos(el) * rad * 0.95;
    const fy = by + Math.sin(el) * rad * 1.1;
    b.ball('nature', i % 3 === 0 ? '#fff6e2' : '#f7e9d2', 0.065 * s, fx, fy, fz, 1, 0.8, 1, 7, 5);
    for (let k = 0; k < 4; k++) {
      const pa = (k / 4) * TAU + rng.f();
      b.ball('nature', '#fff1dc', 0.04 * s, fx + Math.cos(pa) * 0.055 * s, fy - 0.01, fz + Math.sin(pa) * 0.055 * s, 1, 0.5, 1, 6, 4);
    }
  }
  // a few glossy highlight leaves sticking out
  for (let i = 0; i < 9; i++) {
    const a = rng.range(0, TAU), rr = rng.range(0.34, 0.5) * s;
    b.add('nature', new THREE.IcosahedronGeometry(0.11 * s, 0), rng.pick(['#3f7350', '#4d8458', '#356348']), Math.cos(a) * rr, cy + rng.range(-0.25, 0.2) * s, Math.sin(a) * rr, 0, a, 0.4, 1.5, 0.35, 0.8);
  }
}

function genPalm(b, rng, s) {
  const H = rng.range(1.35, 1.65) * s;
  const segs = 9;
  const leanX = rng.range(-0.18, 0.18) * s, leanZ = rng.range(-0.14, 0.14) * s;
  let px = 0, pz = 0, py = -0.05;
  for (let i = 0; i < segs; i++) {
    const t = (i + 1) / segs;
    const nx = leanX * t * t, nz = leanZ * t * t, ny = H * t;
    const r0 = (0.058 - t * 0.03) * s, r1 = (0.058 - (t + 1 / segs) * 0.03) * s;
    trunk(b, rng, i % 2 ? '#8b7357' : '#7a634a', px, py, nx, ny - py, nz, r0, Math.max(0.02, r1), 7);
    px = nx; pz = nz; py = ny;
  }
  // crown
  const fx = px, fy = py, fz = pz;
  b.ball('nature', '#6c5a40', 0.07 * s, fx, fy, fz, 1, 0.8, 1, 7, 5);
  const fronds = 10;
  for (let i = 0; i < fronds; i++) {
    const a = (i / fronds) * TAU + rng.range(-0.2, 0.2);
    const lenK = rng.range(0.85, 1.15) * s;
    const lift = i % 3 === 0 ? rng.range(0.35, 0.65) : rng.range(-0.25, 0.2);
    const c = new THREE.Color(rng.pick(['#4f7d4a', '#5f8f55', '#466f46', '#6b9a58']));
    if (i % 4 === 3) c.offsetHSL(0, -0.1, 0.05);
    // elongated flattened leaf, pivoting at crown
    const g = new THREE.SphereGeometry(0.5, 7, 4);
    b.add('nature', g, c, fx + Math.sin(a) * 0.3 * lenK, fy + lift * 0.28 * lenK, fz + Math.cos(a) * 0.3 * lenK, lift - 0.35, a, 0, 0.2 * lenK, 0.035 * lenK + 0.02, 0.8 * lenK);
    // drooping tip
    b.add('nature', g, c, fx + Math.sin(a) * 0.62 * lenK, fy + (lift * 0.45 - 0.36) * lenK, fz + Math.cos(a) * 0.62 * lenK, lift - 0.95, a, 0, 0.14 * lenK, 0.03 * lenK + 0.02, 0.48 * lenK);
  }
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * TAU + 0.5;
    b.ball('nature', '#6b4a2c', 0.05 * s, fx + Math.cos(a) * 0.06, fy - 0.07 * s, fz + Math.sin(a) * 0.06, 1, 1, 1, 6, 5);
  }
}

function genCypress(b, rng, s, withKnees) {
  const trunkC = '#6e5847';
  // flared buttress
  b.cone('nature', '#64503f', 0.2 * s, 0.42 * s, 0, 0.16 * s, 0, 8);
  trunk(b, rng, trunkC, 0, 0.1, 0, 1.15 * s, 0, 0.1 * s, 0.04 * s, 8);
  // feathery column
  const layers = 5;
  for (let i = 0; i < layers; i++) {
    const t = i / (layers - 1);
    const y = (0.95 + t * 0.95) * s;
    const r = (0.3 - t * 0.2) * s + 0.05;
    const c = new THREE.Color(i % 2 ? '#4a6a48' : '#587c54');
    c.offsetHSL(0, rng.range(-0.04, 0.04), rng.range(-0.03, 0.03));
    b.add('nature', new THREE.IcosahedronGeometry(0.5, 1), c, rng.range(-0.04, 0.04), y, rng.range(-0.04, 0.04), rng.range(-0.2, 0.2), rng.range(0, TAU), rng.range(-0.2, 0.2), r * 1.9, r * 1.5, r * 1.9);
  }
  // side tufts
  for (let i = 0; i < 4; i++) {
    const a = rng.range(0, TAU), rr = rng.range(0.2, 0.34) * s;
    b.add('nature', new THREE.IcosahedronGeometry(0.5, 0), rng.pick(['#41613f', '#4f7350']), Math.cos(a) * rr, rng.range(0.9, 1.3) * s, Math.sin(a) * rr, 0, 0, 0, 0.5 * s, 0.36 * s, 0.5 * s);
  }
  if (withKnees) {
    for (let i = 0; i < 8; i++) {
      const a = rng.range(0, TAU), rr = rng.range(0.16, 0.36) * s;
      const h = rng.range(0.08, 0.2) * s;
      b.cyl('nature', '#6a5847', 0.014, 0.045, h, Math.cos(a) * rr, h / 2 - 0.01, Math.sin(a) * rr, 6);
    }
  }
}

function genMyrtle(b, rng, s) {
  const stems = 3 + (rng.chance(0.5) ? 1 : 0);
  const tops = [];
  for (let i = 0; i < stems; i++) {
    const a = (i / stems) * TAU + rng.range(-0.4, 0.4);
    const lean = rng.range(0.14, 0.3) * s;
    const h = rng.range(0.72, 0.95) * s;
    const tx = Math.cos(a) * lean, tz = Math.sin(a) * lean;
    trunk(b, rng, i % 2 ? '#9a7c64' : '#8c6e58', 0, -0.04, tx, h, tz, 0.036 * s, 0.022 * s, 6);
    tops.push([tx, h, tz]);
  }
  const cols = ['#e87ba6', '#f3a3c4', '#d95c8f', '#f7bcd6', '#c94a80'];
  for (const [tx, ty, tz] of tops) {
    for (let k = 0; k < 5; k++) {
      const c = new THREE.Color(rng.pick(cols));
      b.add('nature', new THREE.IcosahedronGeometry(rng.range(0.11, 0.17) * s, 1), c, tx + rng.range(-0.16, 0.16) * s, ty + rng.range(-0.06, 0.16) * s, tz + rng.range(-0.16, 0.16) * s, 0, rng.range(0, TAU), 0, 1.1, 0.85, 1.1);
    }
    // a few green leaves underneath the bloom
    b.add('nature', new THREE.IcosahedronGeometry(0.12 * s, 0), '#4a6e42', tx, ty - 0.12 * s, tz, 0, 0, 0, 1.2, 0.6, 1.2);
  }
}

function genBanana(b, rng, s) {
  b.cyl('nature', '#7c9a5a', 0.075 * s, 0.1 * s, 0.55 * s, 0, 0.27 * s, 0, 7);
  const leaves = 7;
  for (let i = 0; i < leaves; i++) {
    const a = (i / leaves) * TAU + rng.range(-0.3, 0.3);
    const lenK = rng.range(0.85, 1.2) * s;
    const lift = rng.range(-0.1, 0.75);
    const c = new THREE.Color(rng.pick(['#5c9a4a', '#6fae55', '#4f8a44', '#7ab85c']));
    if (i === 2) c.offsetHSL(0, -0.15, 0.06);
    const g = new THREE.SphereGeometry(0.5, 7, 4);
    // paddle leaf rising from the stalk then arcing outward
    b.add('nature', g, c, Math.sin(a) * 0.3 * lenK, (0.52 + lift * 0.35) * s, Math.cos(a) * 0.3 * lenK, lift - 0.2, a, 0, 0.3 * lenK, 0.035, 0.82 * lenK);
    b.add('nature', g, c, Math.sin(a) * 0.62 * lenK, (0.52 + lift * 0.35 - 0.2) * s, Math.cos(a) * 0.62 * lenK, lift - 0.9, a, 0, 0.24 * lenK, 0.03, 0.44 * lenK);
    b.box('nature', shade(c, -0.2), 0.016, 0.016, 0.6 * lenK, Math.sin(a) * 0.3 * lenK, (0.52 + lift * 0.35 - 0.02) * s, Math.cos(a) * 0.3 * lenK, -a, -lift + 0.2, 0);
  }
  // a bunch of little bananas
  for (let k = 0; k < 4; k++) {
    const a = (k / 4) * TAU;
    b.ball('nature', '#f0cf5a', 0.03 * s, Math.sin(a) * 0.05, 0.37 * s - k * 0.03, Math.cos(a) * 0.05, 1, 1.8, 1, 6, 4);
  }
}

function genBush(b, rng, s, color) {
  const base = new THREE.Color(color || rng.pick(GREENS));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * TAU + rng.range(-0.4, 0.4), rr = i === 0 ? 0 : rng.range(0.1, 0.17);
    const c = base.clone().offsetHSL(rng.range(-0.02, 0.02), rng.range(-0.05, 0.05), rng.range(-0.04, 0.05));
    b.add('nature', new THREE.IcosahedronGeometry(0.16 + (i === 0 ? 0.04 : 0), 1), c, Math.cos(a) * rr, 0.15 + rng.range(-0.02, 0.04), Math.sin(a) * rr, 0, rng.range(0, TAU), 0, 1.1, 0.85, 1.1);
  }
  // a few tiny blossoms
  for (let i = 0; i < 4; i++) {
    const a = rng.range(0, TAU), rr = rng.range(0.06, 0.2);
    b.ball('nature', rng.pick(['#f4a3c0', '#f6e2a0', '#f2f0e6', '#e98b6a']), 0.026, Math.cos(a) * rr, 0.29 + rng.range(-0.05, 0.05), Math.sin(a) * rr, 1, 1, 1, 6, 4);
  }
}

const FLOWER_COLS = [
  ['#f26d7d', '#ff9aa8', '#f7d1d8', '#ffe08a', '#f4f0e2', '#c98be0'],
  ['#f6b93b', '#f28e2b', '#f7d794', '#e55039', '#f8c291', '#f3a683'],
  ['#b57edc', '#d6a2e8', '#f0e3ff', '#f7a8c4', '#fff3b0', '#ff8fa8'],
  ['#ff6b6b', '#ffd166', '#f7f3e8', '#c084fc', '#fb923c', '#fde68a'],
];

function genFlowerBed(b, rng, w, d, baseY = 0) {
  // soil
  b.box('nature', '#5b4333', w, 0.05, d, 0, 0.025, 0);
  // little border stones / edging
  const n = Math.max(6, Math.round((w * d) * 95));
  const pal = rng.pick(FLOWER_COLS);
  // low green foliage cushion
  for (let i = 0; i < 4; i++) {
    const bx = rng.range(-w * 0.32, w * 0.32), bz = rng.range(-d * 0.25, d * 0.25);
    b.add('nature', new THREE.IcosahedronGeometry(0.5, 0), rng.pick(['#4a7a44', '#3f6d3e', '#588a4e']), bx, 0.06, bz, 0, rng.range(0, TAU), 0, Math.min(w * 0.5, 0.42), 0.18, Math.min(d * 0.5, 0.3));
  }
  for (let i = 0; i < n; i++) {
    const fx = rng.range(-w / 2 + 0.04, w / 2 - 0.04), fz = rng.range(-d / 2 + 0.04, d / 2 - 0.04);
    const h = rng.range(0.09, 0.2);
    b.cyl('nature', i % 3 ? '#4f7f45' : '#5f9450', 0.007, 0.009, h, fx, 0.04 + h / 2, fz, 4);
    const c = new THREE.Color(rng.pick(pal));
    c.offsetHSL(rng.range(-0.02, 0.02), rng.range(-0.08, 0.08), rng.range(-0.05, 0.05));
    const r = rng.range(0.026, 0.042);
    b.ball('nature', c, r, fx, 0.045 + h, fz, 1, rng.range(0.65, 0.95), 1, 6, 4);
    if (i % 4 === 0) b.ball('nature', '#ffe9a8', r * 0.42, fx, 0.045 + h + r * 0.45, fz, 1, 0.6, 1, 5, 3);
  }
  // a couple of taller spikes
  for (let i = 0; i < Math.max(2, Math.round(w * 3)); i++) {
    const fx = rng.range(-w * 0.4, w * 0.4), fz = rng.range(-d * 0.3, d * 0.3);
    const h = rng.range(0.24, 0.36);
    b.cyl('nature', '#557f47', 0.008, 0.01, h, fx, 0.04 + h / 2, fz, 4);
    const c = new THREE.Color(rng.pick(pal));
    for (let k = 0; k < 4; k++) b.ball('nature', c, 0.026 - k * 0.004, fx, 0.04 + h - k * 0.04, fz, 1, 0.9, 1, 5, 3);
  }
}

// ─────────────────────────── build all plantings ───────────────────────────

const PIVOT_Y = 0.09;

export function buildNature(world) {
  const scene = world.scene;
  const mat = natureMaterial();
  const group = new THREE.Group();
  group.name = 'nature';
  scene.add(group);

  const swayers = [];
  const flowerAnchors = [];
  let seedI = 0;

  for (const p of world.plantings) {
    const rng = new Rng(9000 + seedI * 131 + Math.round((p.x + 40) * 57 + (p.z + 40) * 113));
    seedI++;
    if (p.type === 'flowerBed') {
      const b = new Builder();
      genFlowerBed(b, rng, p.w ?? 0.8, p.d ?? 0.28);
      const holder = new THREE.Group();
      b.merge({ nature: mat }, holder);
      holder.position.set(p.x, (p.y ?? PIVOT_Y) + 0.01, p.z);
      holder.name = 'flowerBed';
      group.add(holder);
      flowerAnchors.push({ x: p.x, z: p.z, w: p.w ?? 0.8, d: p.d ?? 0.28, y: (p.y ?? PIVOT_Y) + 0.3 });
      continue;
    }

    const b = new Builder();
    let amp = 0.018, mode = 'tree';
    const s = p.s ?? 0.8;
    switch (p.type) {
      case 'oak': genOak(b, rng, s, p.moss ?? true); amp = 0.014; break;
      case 'magnolia': genMagnolia(b, rng, s); amp = 0.012; break;
      case 'palm': genPalm(b, rng, s); amp = 0.028; mode = 'palm'; break;
      case 'cypress': genCypress(b, rng, s, p.knees ?? true); amp = 0.012; break;
      case 'myrtle': genMyrtle(b, rng, s); amp = 0.022; mode = 'palm'; break;
      case 'banana': genBanana(b, rng, s); amp = 0.03; mode = 'palm'; break;
      case 'bush': genBush(b, rng, s, p.color); amp = 0.01; break;
      default: genOak(b, rng, s, true);
    }
    const holder = new THREE.Group();
    b.merge({ nature: mat }, holder);
    const baseY = p.y ?? PIVOT_Y;
    holder.position.set(p.x, baseY, p.z);
    holder.rotation.y = rng.range(0, TAU);
    holder.name = 'tree:' + p.type;
    group.add(holder);
    swayers.push({ obj: holder, phase: rng.range(0, TAU), amp, mode, speed: rng.range(0.75, 1.15) });
    // register a soft wind sound anchor? (not needed)
  }

  // ── bayou extras: lily pads, lotus, reeds (static into the main builder) ──
  const sb = world.builder;
  const wy = LAND.waterY + 0.06;
  const brng = new Rng(4111);
  // lily pads
  for (let i = 0; i < 12; i++) {
    const px = brng.range(-13.0, -11.45), pz = brng.range(-8.55, -6.2);
    if (Math.abs(px + 12.22) < 0.2 && Math.abs(pz + 7.42) < 0.45) continue;
    const r = brng.range(0.08, 0.15);
    sb.cyl('satin', '#3f7a4a', r, r, 0.016, px, wy + 0.012, pz, 10, 0, 0, 0.0);
    if (i % 3 === 0) {
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * TAU;
        sb.ball('satin', i % 2 ? '#f5a7c6' : '#f8e2ee', 0.035, px + Math.cos(a) * 0.04, wy + 0.05, pz + Math.sin(a) * 0.04, 1, 0.7, 1, 6, 4);
      }
      sb.ball('satin', '#f7d24e', 0.026, px, wy + 0.06, pz, 1, 0.8, 1, 6, 4);
    }
  }
  // reeds along the pond banks
  for (let i = 0; i < 26; i++) {
    const side = i % 2 ? -1 : 1;
    const px = side < 0 ? brng.range(-13.14, -12.92) : brng.range(-11.48, -11.3);
    const pz = brng.range(-8.85, -6.0);
    const h = brng.range(0.32, 0.62);
    sb.cyl('matte', i % 4 === 0 ? '#7a8a4a' : '#557a48', 0.008, 0.014, h, px, wy + h / 2 - 0.05, pz, 4, 0, brng.range(-0.08, 0.08), brng.range(-0.08, 0.08));
    if (i % 5 === 0) sb.cyl('satin', '#6b4a2c', 0.022, 0.022, 0.09, px, wy + h - 0.02, pz, 6);
  }
  // moss strand hanging from the dock lantern post? skip.

  // ── birds (cathedral doves) ──
  const birdMat = new THREE.MeshBasicMaterial({ color: 0xf3ede2, side: THREE.DoubleSide, transparent: true, opacity: 0.92 });
  const birds = [];
  for (const flock of world.birdFlocks) {
    const frng = new Rng(700 + flock.seed * 13);
    for (let i = 0; i < flock.count; i++) {
      const g = new THREE.Group();
      const body = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.14, 5), birdMat);
      body.rotation.x = Math.PI / 2;
      g.add(body);
      const wingGeo = new THREE.PlaneGeometry(0.2, 0.075);
      wingGeo.translate(0.1, 0, 0);
      const wl = new THREE.Mesh(wingGeo, birdMat);
      const wr = new THREE.Mesh(wingGeo, birdMat);
      wr.rotation.z = Math.PI;
      wr.rotation.y = Math.PI;
      wl.position.set(0.01, 0.01, -0.01);
      wr.position.set(-0.01, 0.01, -0.01);
      g.add(wl, wr);
      const k = flock.size / 0.085;
      g.scale.setScalar(k * frng.range(0.8, 1.2));
      group.add(g);
      birds.push({
        g, wl, wr, flock,
        phase: (i / flock.count) * TAU + frng.range(-0.2, 0.2),
        rad: frng.range(0.72, 1.12),
        yOff: frng.range(-0.55, 0.65),
        ySpd: frng.range(0.6, 1.5),
        yPh: frng.range(0, TAU),
        flap: frng.range(7.5, 10.5),
        spd: frng.range(0.86, 1.16),
      });
    }
  }
  // extra gull-like birds over the river
  const riverFlock = { cx: 0, cy: 3.4, cz: 15.5, rx: 10.5, rz: 4.0, speed: 0.13, seed: 11 };
  {
    const frng = new Rng(1701);
    for (let i = 0; i < 9; i++) {
      const g = new THREE.Group();
      const body = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.18, 5), birdMat);
      body.rotation.x = Math.PI / 2;
      g.add(body);
      const wingGeo = new THREE.PlaneGeometry(0.34, 0.1);
      wingGeo.translate(0.17, 0, 0);
      const wl = new THREE.Mesh(wingGeo, birdMat), wr = new THREE.Mesh(wingGeo, birdMat);
      wr.rotation.z = Math.PI; wr.rotation.y = Math.PI;
      g.add(wl, wr);
      g.scale.setScalar(frng.range(0.85, 1.3));
      group.add(g);
      birds.push({ g, wl, wr, flock: riverFlock, phase: (i / 9) * TAU + frng.range(-0.3, 0.3), rad: frng.range(0.6, 1.1), yOff: frng.range(-0.5, 0.8), ySpd: frng.range(0.3, 0.8), yPh: frng.range(0, TAU), flap: frng.range(4.5, 6.5), spd: frng.range(0.8, 1.2) });
    }
  }

  // ── butterflies over the flowers ──
  const butterflies = [];
  if (flowerAnchors.length) {
    const wingGeo = new THREE.PlaneGeometry(0.075, 0.062);
    wingGeo.translate(0.038, 0, 0);
    const bCols = ['#ffb703', '#fb8500', '#8ecae6', '#ff7aa2', '#c77dff', '#f4e285'];
    const br = new Rng(888);
    for (let i = 0; i < 10; i++) {
      const anchor = flowerAnchors[i % flowerAnchors.length];
      const col = bCols[i % bCols.length];
      const m = new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide, transparent: true, opacity: 0.95 });
      const g = new THREE.Group();
      const wl = new THREE.Mesh(wingGeo, m), wr = new THREE.Mesh(wingGeo, m);
      wr.rotation.y = Math.PI;
      g.add(wl, wr);
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.07, 4), new THREE.MeshBasicMaterial({ color: 0x2a221c }));
      body.rotation.x = Math.PI / 2;
      g.add(body);
      group.add(g);
      butterflies.push({ g, wl, wr, ax: anchor.x, az: anchor.z, ay: anchor.y + 0.08, r: br.range(0.25, 0.5), sp: br.range(1.6, 3.0), ph: br.range(0, TAU), ph2: br.range(0, TAU), flap: br.range(16, 22), scale: br.range(0.9, 1.3) });
    }
  }

  // ── the bayou gator ──
  const gator = buildGator(world, group);

  // ─────────────────────────── animation ───────────────────────────
  function update(dt, time) {
    const gust = 0.6 + 0.4 * Math.sin(time * 0.37) + 0.25 * Math.sin(time * 0.93 + 1.3);
    for (const s of swayers) {
      const w = Math.sin(time * s.speed * 1.25 + s.phase) + 0.45 * Math.sin(time * s.speed * 2.7 + s.phase * 2.1);
      const a = s.amp * (0.55 + 0.45 * gust);
      s.obj.rotation.z = w * a;
      s.obj.rotation.x = Math.cos(time * s.speed * 0.95 + s.phase * 1.7) * a * 0.6;
      if (s.mode === 'palm') s.obj.rotation.z += Math.sin(time * s.speed * 0.5 + s.phase) * s.amp * 0.5;
    }
    for (const b of birds) {
      const f = b.flock;
      const ang = b.phase + time * f.speed * b.spd;
      const rr = b.rad;
      const x = f.cx + Math.cos(ang) * f.rx * rr + Math.sin(ang * 2.3 + b.phase) * 0.3;
      const z = f.cz + Math.sin(ang) * f.rz * rr;
      const y = f.cy + b.yOff + Math.sin(time * b.ySpd + b.yPh) * 0.35;
      b.g.position.set(x, y, z);
      // tangent direction
      const tx = -Math.sin(ang) * f.rx, tz = Math.cos(ang) * f.rz;
      b.g.rotation.set(0, Math.atan2(tx, tz), Math.sin(time * 0.7 + b.yPh) * 0.28);
      const flap = Math.sin(time * b.flap + b.yPh) * 0.85;
      b.wl.rotation.z = flap;
      b.wr.rotation.z = -flap;
    }
    for (const b of butterflies) {
      const a = time * b.sp + b.ph;
      const x = b.ax + Math.cos(a) * b.r + Math.sin(a * 2.1) * 0.1;
      const z = b.az + Math.sin(a * 1.3) * b.r * 0.7;
      const y = b.ay + 0.12 + Math.sin(time * 2.3 + b.ph2) * 0.1;
      b.g.position.set(x, y, z);
      b.g.rotation.set(0, -a + 0.6, Math.sin(time * 3.1 + b.ph2) * 0.2);
      const fl = Math.sin(time * b.flap + b.ph) * 1.0;
      b.wl.rotation.y = fl;
      b.wr.rotation.y = -fl;
      b.g.scale.setScalar(b.scale);
    }
    gator.update(dt, time);
  }

  world.nature = { group, update, gator, swayers };
  return world.nature;
}

// ─────────────────────────── bayou gator ───────────────────────────

function buildGator(world, parent) {
  const bayou = world.bayou || { cx: -12.22, cz: -7.42, y: LAND.waterY + 0.06, rx: 0.45, rz: 1.05 };
  const root = new THREE.Group();
  root.name = 'gator';
  const gmat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78, metalness: 0.02, flatShading: true });
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xffd84a, toneMapped: false });

  // body parts via a Builder in local space (faces +z, origin at waterline)
  const b = new Builder();
  const G1 = '#4f6a44', G2 = '#3f5838', G3 = '#68825a', BELLY = '#b9b98f';
  // tail (curving)
  b.add('g', new THREE.ConeGeometry(0.11, 0.5, 7), G1, 0, 0.02, -0.42, -Math.PI / 2 + 0.12, 0.25, 0, 1, 1, 0.72);
  b.add('g', new THREE.ConeGeometry(0.07, 0.34, 6), G2, 0.09, 0.0, -0.74, -Math.PI / 2 + 0.06, 0.75, 0, 1, 1, 0.6);
  // torso
  b.add('g', new THREE.SphereGeometry(0.19, 9, 7), G1, 0, 0.03, -0.02, 0, 0, 0, 1, 0.62, 1.85);
  b.add('g', new THREE.SphereGeometry(0.16, 8, 6), BELLY, 0, -0.02, -0.04, 0, 0, 0, 1.05, 0.4, 1.8);
  // back scutes (two ridges)
  for (let i = 0; i < 7; i++) {
    const z = 0.24 - i * 0.09;
    const w = 1 - i * 0.07;
    for (const sx of [-0.06, 0.06]) b.add('g', new THREE.ConeGeometry(0.035 * w, 0.075, 4), G2, sx * w, 0.15 - i * 0.004, z, 0.1, 0, 0);
  }
  // legs splayed
  for (const sx of [-1, 1]) {
    b.add('g', new THREE.SphereGeometry(0.06, 6, 5), G2, sx * 0.2, -0.03, 0.12, 0, 0, sx * 0.7, 1.2, 0.6, 1.6);
    b.add('g', new THREE.SphereGeometry(0.055, 6, 5), G2, sx * 0.21, -0.03, -0.2, 0, 0, sx * 0.8, 1.2, 0.6, 1.5);
  }
  // head & long snout
  b.add('g', new THREE.SphereGeometry(0.125, 8, 6), G1, 0, 0.05, 0.4, 0, 0, 0, 1.0, 0.66, 1.25);
  b.add('g', new THREE.BoxGeometry(0.14, 0.055, 0.34), G1, 0, 0.045, 0.64);
  b.add('g', new THREE.BoxGeometry(0.15, 0.022, 0.3), G3, 0, 0.078, 0.63);
  b.add('g', new THREE.BoxGeometry(0.125, 0.03, 0.32), BELLY, 0, 0.012, 0.64);
  // nostrils
  b.ball('g', G2, 0.025, -0.04, 0.085, 0.82);
  b.ball('g', G2, 0.025, 0.04, 0.085, 0.82);
  // brow ridges
  b.ball('g', G2, 0.04, -0.07, 0.128, 0.42);
  b.ball('g', G2, 0.04, 0.07, 0.128, 0.42);
  // teeth: tiny white cones along the jaw line
  for (let i = 0; i < 6; i++) {
    const z = 0.5 + i * 0.055;
    for (const sx of [-1, 1]) b.add('g', new THREE.ConeGeometry(0.013, 0.04, 4), '#f4efd8', sx * (0.068 - i * 0.004), 0.022, z, Math.PI, 0, 0);
  }
  const holder = new THREE.Group();
  b.merge({ g: gmat }, holder);
  root.add(holder);

  // glowing eyes
  const eyes = [];
  for (const sx of [-1, 1]) {
    const e = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 6), eyeMat);
    e.position.set(sx * 0.085, 0.13, 0.46);
    root.add(e);
    eyes.push(e);
  }
  // lower jaw (can open!)
  const jaw = new THREE.Group();
  const jb = new Builder();
  jb.add('g', new THREE.BoxGeometry(0.125, 0.028, 0.32), G3, 0, 0, 0.0);
  jb.add('g', new THREE.SphereGeometry(0.1, 8, 6), G1, 0, 0, -0.14, 0, 0, 0, 0.9, 0.3, 1.0);
  jb.merge({ g: gmat }, jaw);
  jaw.position.set(0, 0.03, 0.62);
  root.add(jaw);

  parent.add(root);

  // state
  const st = { t: 0, excite: 0, phase: 1.2, blinkT: 2, visibleT: 0, sound: 0 };
  const pos = new THREE.Vector3();

  function update(dt, time) {
    st.t += dt;
    let speed = 0.11;
    if (st.excite > 0) {
      st.excite = Math.max(0, st.excite - dt);
      speed = 0.05 + st.excite * 1.2;
      // spin & lunge
      const e = Math.min(1, st.excite);
      root.rotation.z = Math.sin(time * 14) * 0.16 * e;
      root.position.y += Math.sin(time * 18) * 0.05 * e * dt * 12;
      jaw.rotation.x = -Math.pow(Math.abs(Math.sin(time * 9)), 2) * 0.55 * e;
      root.scale.setScalar(1 + 0.1 * e * Math.abs(Math.sin(time * 7)));
    } else {
      root.rotation.z *= 0.88;
      jaw.rotation.x *= 0.9;
      root.scale.setScalar(1);
    }
    st.phase += dt * (st.excite > 0 ? 2.2 : 1) * speed * 2.2;
    const a = st.phase;
    const rx = bayou.rx, rz = bayou.rz;
    const x = bayou.cx + Math.cos(a) * rx, z = bayou.cz + Math.sin(a) * rz;
    const tx = -Math.sin(a) * rx, tz = Math.cos(a) * rz;
    root.position.set(x, bayou.y + 0.006 + Math.sin(time * 2.2) * 0.008, z);
    root.rotation.y = Math.atan2(tx, tz);
    // slight bank into the turn
    root.rotation.z += Math.sin(a) * 0.06;
    // occasional dive: sinks under, then rises
    st.blinkT -= dt;
    if (st.excite <= 0) {
      const cyc = (time * 0.045 + 0.35) % 1;
      let sink = 0;
      if (cyc > 0.82) sink = Math.sin(((cyc - 0.82) / 0.18) * Math.PI) * 0.2;
      root.position.y -= sink;
    }
    // tail wag via holder tiny yaw
    holder.rotation.y = Math.sin(time * 3.0 + a) * 0.07;
    // blink
    const bl = st.blinkT < 0.12 ? 0.15 : 1;
    for (const e of eyes) e.scale.y = bl;
    if (st.blinkT < 0) st.blinkT = 2.4 + Math.sin(time * 1.3) * 1.2;
  }

  return {
    root,
    update,
    react() { st.excite = 1.15; return true; },
    get pos() { return root.position; },
  };
}
