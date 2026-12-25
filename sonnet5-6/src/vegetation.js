// Trees, bamboo, grass, rice, reeds, lotus and scholar's rocks — all built
// from code, instanced so hundreds of plants cost only a few draw calls.
import * as THREE from 'three';
import { GeoBag, rng, blob, lerp, clamp, smoothstep, noise2, mat, ensureAttrs, TAU } from './util.js';
import { getH, slopeAt, scatter, inTray } from './terrain.js';
import { distToPaths, isFree, occupy, segments } from './paths.js';
import {
  LAKE, RIVER, riverHalfWidth, TOWN_T, POND, GARDEN, BAMBOO, PAGODA, HERO, GO_SPOT, TERRACES, ISLAND, PLAZA, POOL,
} from './layout.js';
import { MAT } from './materials.js';
import { polyDist } from './util.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

function taperTube(points, r0, r1, radial = 6, seg = 10) {
  const curve = new THREE.CatmullRomCurve3(points);
  const frames = curve.computeFrenetFrames(seg, false);
  const pos = [], idx = [];
  for (let i = 0; i <= seg; i++) {
    const t = i / seg, p = curve.getPointAt(t), N = frames.normals[i], B = frames.binormals[i];
    const r = lerp(r0, r1, t);
    for (let j = 0; j <= radial; j++) {
      const a = (j / radial) * TAU;
      pos.push(p.x + (N.x * Math.cos(a) + B.x * Math.sin(a)) * r, p.y + (N.y * Math.cos(a) + B.y * Math.sin(a)) * r, p.z + (N.z * Math.cos(a) + B.z * Math.sin(a)) * r);
    }
  }
  for (let i = 0; i < seg; i++) for (let j = 0; j < radial; j++) {
    const a = i * (radial + 1) + j, b = a + radial + 1;
    idx.push(a, b, a + 1, a + 1, b, b + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}

// Colour a prepared geometry lighter on top, darker below (fake occlusion).
function shade(g, top = 1.15, bottom = 0.7) {
  const n = g.attributes.normal.array, c = g.attributes.color.array;
  for (let i = 0; i < c.length / 3; i++) {
    const k = lerp(bottom, top, n[i * 3 + 1] * 0.5 + 0.5);
    c[i * 3] *= k; c[i * 3 + 1] *= k; c[i * 3 + 2] *= k;
  }
  return g;
}
function addShaded(bag, geo, color, opts, top, bottom) {
  bag.add(geo, color, opts);
  shade(bag.parts[bag.parts.length - 1], top, bottom);
}

// ---------------------------------------------------------------- tree variants
function pineVariant(seed) {
  const r = rng(seed), bag = new GeoBag();
  const H = r.range(2.4, 3.2);
  const pts = [V3(0, 0, 0)];
  let x = 0, z = 0;
  for (let i = 1; i <= 4; i++) { x += r.range(-0.35, 0.35); z += r.range(-0.35, 0.35); pts.push(V3(x, (H * i) / 4, z)); }
  bag.add(taperTube(pts, 0.17, 0.05, 6, 12), 0x5a4030, { sway: 0.02, swayByHeight: [0.5, H] });
  const curve = new THREE.CatmullRomCurve3(pts);
  const pads = [[pts[4].x, H + 0.05, pts[4].z, 0.62]];
  const nb = Math.floor(r.range(3, 6));
  for (let i = 0; i < nb; i++) {
    const t = r.range(0.4, 0.88), p = curve.getPointAt(t);
    const a = r.range(0, TAU), len = r.range(0.6, 1.15);
    const e = V3(p.x + Math.cos(a) * len, p.y + r.range(-0.1, 0.25), p.z + Math.sin(a) * len);
    const m = V3((p.x + e.x) / 2, Math.max(p.y, e.y) + 0.1, (p.z + e.z) / 2);
    bag.add(taperTube([p, m, e], 0.06, 0.025, 5, 6), 0x5a4030, { sway: 0.03, swayByHeight: [0.5, H] });
    pads.push([e.x, e.y + 0.08, e.z, r.range(0.45, 0.7)]);
  }
  for (const [px, py, pz, s] of pads) {
    const g = blob(s, 1, seed + px * 10, 0.28, 1.8, 0.36);
    g.translate(px, py, pz);
    addShaded(bag, g, r() < 0.5 ? 0x1f4a2a : 0x245432, { sway: 0.05, swayByHeight: [0.5, H + 0.5] }, 1.35, 0.55);
  }
  return bag.build();
}

function willowVariant(seed) {
  const r = rng(seed), bag = new GeoBag();
  const H = r.range(1.6, 2.0);
  const lean = r.range(-0.3, 0.3);
  bag.add(taperTube([V3(0, 0, 0), V3(lean * 0.5, H * 0.5, 0.1), V3(lean, H, -0.1)], 0.16, 0.08, 6, 6), 0x4d3a2a);
  for (let i = 0; i < 3; i++) {
    const g = blob(r.range(0.45, 0.6), 1, seed + i, 0.25, 1.6, 0.6);
    g.translate(lean + r.range(-0.4, 0.4), H + r.range(0.2, 0.45), r.range(-0.4, 0.4));
    addShaded(bag, g, 0x6f8a32, { sway: 0.05 }, 1.25, 0.7);
  }
  // Drooping strands — thin ribbons that sway more the lower they hang.
  const strands = 70;
  for (let i = 0; i < strands; i++) {
    const a = r.range(0, TAU), rad = r.range(0.4, 1.25);
    const ax = lean + Math.cos(a) * rad, az = Math.sin(a) * rad, ay = H + 0.45 - rad * 0.25 + r.range(-0.1, 0.1);
    const L = r.range(1.0, Math.max(1.1, ay - 0.35)), segs = 6, w = 0.08;
    const pos = [], sw = [], idx = [];
    for (let k = 0; k <= segs; k++) {
      const t = k / segs;
      const out = Math.sin(t * Math.PI * 0.6) * 0.25;
      const x = ax + Math.cos(a) * out, z = az + Math.sin(a) * out, y = ay - t * L;
      const px = -Math.sin(a) * w * (1 - t * 0.5), pz = Math.cos(a) * w * (1 - t * 0.5);
      pos.push(x - px, y, z - pz, x + px, y, z + pz);
      sw.push(0.04 + t * 0.32, 0.04 + t * 0.32);
      if (k) { const b = (k - 1) * 2; idx.push(b, b + 2, b + 1, b + 1, b + 2, b + 3); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx); g.computeVertexNormals();
    const pg = g.toNonIndexed();
    const n = pg.attributes.position.count;
    const c = new THREE.Color().setHSL(0.21 + r.range(-0.02, 0.03), 0.55, r.range(0.34, 0.46));
    const col = new Float32Array(n * 3); for (let k = 0; k < n; k++) { col[k * 3] = c.r; col[k * 3 + 1] = c.g; col[k * 3 + 2] = c.b; }
    pg.setAttribute('color', new THREE.BufferAttribute(col, 3));
    // sway per vertex from the indexed version
    const swi = new Float32Array(n); const ii = g.index.array; for (let k = 0; k < ii.length; k++) swi[k] = sw[ii[k]];
    pg.setAttribute('sway', new THREE.BufferAttribute(swi, 1));
    pg.setAttribute('glow', new THREE.BufferAttribute(new Float32Array(n), 1));
    bag.addRaw(pg);
  }
  return bag.build();
}

function canopyTree(seed, leafColors, { H = [1.4, 1.9], blobs = [4, 6], size = [0.42, 0.62], branches = 3, trunkCol = 0x4a3426, spread = 0.75 } = {}) {
  const r = rng(seed), bag = new GeoBag();
  const h = r.range(H[0], H[1]);
  const top = V3(r.range(-0.2, 0.2), h, r.range(-0.2, 0.2));
  bag.add(taperTube([V3(0, 0, 0), V3(top.x * 0.4 + r.range(-0.1, 0.1), h * 0.5, top.z * 0.4), top], 0.13, 0.07, 6, 6), trunkCol, { sway: 0.015, swayByHeight: [0.4, h] });
  const ends = [top];
  for (let i = 0; i < branches; i++) {
    const a = (i / branches) * TAU + r.range(-0.4, 0.4), len = r.range(0.45, spread);
    const s = V3(top.x * 0.7, h * r.range(0.6, 0.85), top.z * 0.7);
    const e = V3(s.x + Math.cos(a) * len, h + r.range(0.0, 0.45), s.z + Math.sin(a) * len);
    bag.add(taperTube([s, V3((s.x + e.x) / 2, (s.y + e.y) / 2 + 0.12, (s.z + e.z) / 2), e], 0.06, 0.03, 5, 5), trunkCol, { sway: 0.02, swayByHeight: [0.4, h] });
    ends.push(e);
  }
  const nb = Math.floor(r.range(blobs[0], blobs[1] + 1));
  for (let i = 0; i < nb; i++) {
    const e = ends[i % ends.length];
    const g = blob(r.range(size[0], size[1]), 1, seed * 3 + i, 0.3, 1.7, 0.85);
    g.translate(e.x + r.range(-0.3, 0.3), e.y + r.range(0.0, 0.35), e.z + r.range(-0.3, 0.3));
    addShaded(bag, g, r.pick(leafColors), { sway: 0.045, swayByHeight: [0.3, h + 1] }, 1.3, 0.62);
  }
  return bag.build();
}

function bambooVariant(seed) {
  const r = rng(seed), bag = new GeoBag();
  const H = r.range(3.6, 5.2), nodes = 9, bend = r.range(0.15, 0.4), ba = r.range(0, TAU);
  for (let i = 0; i < nodes; i++) {
    const y0 = (H * i) / nodes, y1 = (H * (i + 1)) / nodes;
    const off = (y) => bend * (y / H) ** 2;
    const g = new THREE.CylinderGeometry(0.045, 0.05, y1 - y0, 6, 1).translate(0, (y0 + y1) / 2, 0);
    // bend the culm
    const p = g.attributes.position;
    for (let k = 0; k < p.count; k++) { const y = p.getY(k); p.setX(k, p.getX(k) + Math.cos(ba) * off(y)); p.setZ(k, p.getZ(k) + Math.sin(ba) * off(y)); }
    g.computeVertexNormals();
    bag.add(g, i % 2 ? 0x5f8a32 : 0x56802d, { sway: 0.28, swayByHeight: [0.4, H] });
    const ring = new THREE.CylinderGeometry(0.056, 0.056, 0.035, 6).translate(Math.cos(ba) * off(y1), y1, Math.sin(ba) * off(y1));
    bag.add(ring, 0x9aa860, { sway: 0.28, swayByHeight: [0.4, H] });
  }
  // Leaf sprays near the top.
  const leaves = 26;
  for (let i = 0; i < leaves; i++) {
    const y = H * r.range(0.45, 1.0);
    const off = bend * (y / H) ** 2;
    const a = r.range(0, TAU);
    const len = r.range(0.28, 0.42);
    const g = new THREE.PlaneGeometry(0.06, len).translate(0, -len / 2, 0);
    const m = mat(Math.cos(ba) * off + Math.cos(a) * 0.08, y, Math.sin(ba) * off + Math.sin(a) * 0.08, r.range(0.7, 1.3), a, r.range(-0.4, 0.4));
    bag.add(g, r() < 0.5 ? 0x5d8f35 : 0x7aa144, { matrix: m, sway: 0.3, swayByHeight: [0.4, H] });
  }
  return bag.build();
}

// ---------------------------------------------------------------- small plants
function grassTuft() {
  const bag = new GeoBag(); const r = rng(5);
  for (let i = 0; i < 5; i++) {
    const g = new THREE.BufferGeometry();
    const h = r.range(0.14, 0.26), w = 0.025, a = r.range(0, TAU), lean = r.range(0.02, 0.08);
    g.setAttribute('position', new THREE.Float32BufferAttribute([-w, 0, 0, w, 0, 0, lean, h, 0], 3));
    g.computeVertexNormals();
    bag.add(g, 0xffffff, { matrix: mat(r.range(-0.06, 0.06), 0, r.range(-0.06, 0.06), 0, a, 0), sway: 0.1, swayByHeight: [0, 0.25] });
  }
  return bag.build();
}
function riceTuft() {
  const bag = new GeoBag(); const r = rng(8);
  for (let i = 0; i < 7; i++) {
    const g = new THREE.BufferGeometry();
    const h = r.range(0.18, 0.28), w = 0.012, a = r.range(0, TAU), lean = r.range(0.03, 0.09);
    g.setAttribute('position', new THREE.Float32BufferAttribute([-w, 0, 0, w, 0, 0, lean, h, 0], 3));
    g.computeVertexNormals();
    bag.add(g, 0xffffff, { matrix: mat(0, 0, 0, 0, a, 0), sway: 0.06, swayByHeight: [0, 0.3] });
  }
  return bag.build();
}
function reedTuft() {
  const bag = new GeoBag(); const r = rng(11);
  for (let i = 0; i < 6; i++) {
    const h = r.range(0.45, 0.8), a = r.range(0, TAU);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([-0.015, 0, 0, 0.015, 0, 0, r.range(0.05, 0.14), h, 0], 3));
    g.computeVertexNormals();
    bag.add(g, 0x8a9a4a, { matrix: mat(r.range(-0.08, 0.08), 0, r.range(-0.08, 0.08), 0, a, 0), sway: 0.14, swayByHeight: [0, 0.8] });
    if (i % 2 === 0) bag.add(new THREE.CylinderGeometry(0.018, 0.018, 0.12, 4).translate(0, h + 0.03, 0), 0x6b4a2a, { matrix: mat(r.range(-0.08, 0.08), 0, r.range(-0.08, 0.08)), sway: 0.14 });
  }
  return bag.build();
}
function flowerHead() {
  const bag = new GeoBag();
  bag.add(new THREE.CylinderGeometry(0.006, 0.006, 0.16, 3, 1, true).translate(0, 0.08, 0), 0x3a6a2a, { sway: 0.06, swayByHeight: [0, 0.2] });
  bag.add(new THREE.IcosahedronGeometry(0.045, 0).scale(1, 0.45, 1), 0xffffff, { matrix: mat(0, 0.17, 0), sway: 0.07 });
  bag.add(new THREE.OctahedronGeometry(0.018, 0), 0xffd34a, { matrix: mat(0, 0.19, 0), sway: 0.07 });
  return bag.build();
}
function lilyPad() {
  const g = new THREE.CircleGeometry(0.24, 12, 0.35, TAU - 0.35);
  g.rotateX(-Math.PI / 2);
  const bag = new GeoBag(); bag.add(g, 0x3c6e2c); return bag.build();
}
function lotus() {
  const bag = new GeoBag();
  for (let ring = 0; ring < 2; ring++) for (let i = 0; i < 7; i++) {
    const a = (i / 7) * TAU + ring * 0.4;
    const g = new THREE.SphereGeometry(0.06, 6, 5).scale(0.5, 1.2, 0.3).translate(0, 0.06, 0);
    bag.add(g, ring ? 0xf6b3c8 : 0xee8fb0, { matrix: mat(Math.cos(a) * 0.04, 0.02, Math.sin(a) * 0.04, ring ? 0.5 : 0.9, a + Math.PI / 2, 0) });
  }
  bag.add(new THREE.CylinderGeometry(0.03, 0.025, 0.04, 8).translate(0, 0.06, 0), 0xe6c84a);
  return bag.build();
}
function taihuRock(seed) {
  const r = rng(seed);
  const g = blob(0.5, 3, seed, 0.42, 2.7, 1);
  g.scale(r.range(0.7, 1.0), r.range(1.4, 2.1), r.range(0.6, 0.9));
  g.translate(0, 0.5, 0);
  const pg = ensureAttrs(g);
  const p = pg.attributes.position.array, c = pg.attributes.color.array;
  for (let i = 0; i < c.length / 3; i++) {
    const n = noise2(p[i * 3] * 6 + seed, p[i * 3 + 1] * 6 + p[i * 3 + 2] * 4);
    const hole = smoothstep(0.35, 0.65, n);
    const k = lerp(1, 0.32, hole);
    c[i * 3] = 0.66 * k; c[i * 3 + 1] = 0.68 * k; c[i * 3 + 2] = 0.67 * k;
  }
  return pg;
}
function riverStone(seed) {
  const g = blob(0.22, 1, seed, 0.25, 1.4, 0.55);
  const bag = new GeoBag(); bag.add(g, 0x8f8a7e); return bag.build();
}
function slabGeo() {
  const g = new THREE.BoxGeometry(0.36, 0.06, 0.28);
  const bag = new GeoBag(); bag.add(g, 0xffffff); return bag.build();
}

// ---------------------------------------------------------------- instancing helper
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(), _p = new THREE.Vector3();
function instanced(geo, material, items, { shadow = true, receive = true, color = null } = {}) {
  const im = new THREE.InstancedMesh(geo, material, Math.max(1, items.length));
  items.forEach((it, i) => {
    _e.set(it.rx || 0, it.ry || 0, it.rz || 0, 'YXZ'); _q.setFromEuler(_e);
    _p.set(it.x, it.y, it.z); _s.set(it.s, it.sy ?? it.s, it.s);
    im.setMatrixAt(i, _m.compose(_p, _q, _s));
    if (color) im.setColorAt(i, color(it, i));
  });
  im.count = items.length;
  im.castShadow = shadow; im.receiveShadow = receive;
  im.instanceMatrix.needsUpdate = true;
  if (im.instanceColor) im.instanceColor.needsUpdate = true;
  im.computeBoundingSphere();
  return im;
}

// ---------------------------------------------------------------- placement
function okLand(x, z, { pathGap = 1.1, minH = 0.4, maxSlope = 1.0, free = 0.6 } = {}) {
  if (!inTray(x, z, 1.4)) return false;
  const h = getH(x, z);
  if (h < minH) return false;
  if (slopeAt(x, z) > maxSlope) return false;
  if (distToPaths(x, z) < pathGap) return false;
  if (!isFree(x, z, free)) return false;
  return true;
}

export function buildVegetation(quality = 1, ricePts = []) {
  const meshes = [];
  const info = { blossoms: [], bamboo: [], willows: [] };
  const R = rng(2024);

  // ---- pines
  const pineGeos = [1, 2, 3, 4, 5].map((s) => pineVariant(s * 17));
  const pines = [];
  const placePine = (x, z, s) => { pines.push({ x, y: getH(x, z) - 0.05, z, s, ry: R.range(0, TAU) }); occupy(x, z, 0.9 * s); };
  placePine(GO_SPOT.x - 1.2, GO_SPOT.z - 1.0, 1.45);
  placePine(HERO.x - 5.7, HERO.z - 2.8, 1.2); placePine(HERO.x + 5.8, HERO.z - 3.0, 1.15);
  placePine(PAGODA.x - 2.6, PAGODA.z - 2.0, 1.1); placePine(PAGODA.x + 2.4, PAGODA.z - 2.4, 1.0);
  placePine(-12.6, -12.6, 1.0); placePine(-5.2, -13.0, 1.05);
  for (const p of scatter(46, 31, (x, z) => {
    const h = getH(x, z);
    if (h < 3.0 || slopeAt(x, z) > 1.7 || !isFree(x, z, 0.5) || distToPaths(x, z) < 1) return false;
    return { x, z, h };
  })) { pines.push({ x: p.x, y: p.h - 0.1, z: p.z, s: R.range(0.6, 1.0), ry: R.range(0, TAU) }); occupy(p.x, p.z, 0.5); }
  pineGeos.forEach((g, i) => { const items = pines.filter((_, k) => k % pineGeos.length === i); if (items.length) meshes.push(instanced(g, MAT.world, items)); });

  // ---- willows around the lake and soft river banks
  const willowGeos = [3, 7, 9].map((s) => willowVariant(s));
  const willows = [];
  for (let a = 0; a < TAU; a += 0.26) {
    const x = LAKE.x + Math.cos(a) * LAKE.rx * 1.02, z = LAKE.z + Math.sin(a) * LAKE.rz * 1.03;
    if (R() < 0.35) continue;
    if (!okLand(x, z, { pathGap: 0.9, minH: 0.35, maxSlope: 1.4, free: 1.0 })) continue;
    willows.push({ x, y: getH(x, z) - 0.05, z, s: R.range(0.85, 1.1), ry: R.range(0, TAU) }); occupy(x, z, 1.0);
  }
  {
    let acc = 0; const total = 33.3;
    for (let i = 0; i < RIVER.length - 1; i++) {
      const [ax, az] = RIVER[i], [bx, bz] = RIVER[i + 1];
      const len = Math.hypot(bx - ax, bz - az), tx = (bx - ax) / len, tz = (bz - az) / len;
      for (let s = 0; s < len; s += 2.6) {
        const t = (acc + s) / total;
        if (t > TOWN_T[0] - 0.03 && t < TOWN_T[1] + 0.03) continue;
        const hw = riverHalfWidth(t) + 0.9;
        for (const side of [-1, 1]) {
          const x = ax + tx * s - tz * hw * side, z = az + tz * s + tx * hw * side;
          if (R() < 0.45 || !okLand(x, z, { pathGap: 1.0, minH: 0.4, maxSlope: 1.2, free: 1.1 })) continue;
          willows.push({ x, y: getH(x, z) - 0.05, z, s: R.range(0.8, 1.05), ry: R.range(0, TAU) }); occupy(x, z, 1.0);
        }
      }
      acc += len;
    }
  }
  willowGeos.forEach((g, i) => { const items = willows.filter((_, k) => k % willowGeos.length === i); if (items.length) meshes.push(instanced(g, MAT.worldDS, items)); });
  info.willows = willows;

  // ---- flowering plum / cherry
  const blossomGeos = [1, 2, 3].map((s) => canopyTree(s * 101, [0xf4b6c8, 0xf8d2dc, 0xee9fb8], { H: [1.2, 1.7], blobs: [5, 7], size: [0.3, 0.45], branches: 4, trunkCol: 0x3e2a22, spread: 0.85 }));
  const blossoms = [];
  const blossomZones = [
    [GARDEN.x0 + 2, GARDEN.x1 - 2, GARDEN.z0 + 1.5, GARDEN.z1 - 1.5, 7],
    [-8, 6, 13, 22, 6], [PLAZA.x - 7, PLAZA.x + 7, PLAZA.z - 4, PLAZA.z + 4, 4], [14, 26, 16, 22, 3],
  ];
  blossomZones.forEach(([x0, x1, z0, z1, n], zi) => {
    let placed = 0;
    for (let tries = 0; tries < 400 && placed < n; tries++) {
      const x = R.range(x0, x1), z = R.range(z0, z1);
      if (!okLand(x, z, { pathGap: 1.0, minH: 0.5, free: 1.0 })) continue;
      if (Math.hypot(x - POND.x, z - POND.z) < POND.r + 0.6) continue;
      blossoms.push({ x, y: getH(x, z) - 0.05, z, s: R.range(0.85, 1.15), ry: R.range(0, TAU) }); occupy(x, z, 0.9); placed++;
    }
    void zi;
  });
  blossomGeos.forEach((g, i) => { const items = blossoms.filter((_, k) => k % blossomGeos.length === i); if (items.length) meshes.push(instanced(g, MAT.world, items)); });
  info.blossoms = blossoms;

  // ---- maples around the pagoda hill, broadleaf trees elsewhere
  const mapleGeos = [4, 5].map((s) => canopyTree(s * 53, [0xb8361e, 0xd4562a, 0xe07a30, 0xa82a1a], { H: [1.3, 1.8], blobs: [4, 6], size: [0.38, 0.55] }));
  const maples = [];
  for (let i = 0; i < 40 && maples.length < 9; i++) {
    const a = R.range(0, TAU), d = R.range(2.8, 5.2);
    const x = PAGODA.x + Math.cos(a) * d, z = PAGODA.z + Math.sin(a) * d;
    if (!okLand(x, z, { pathGap: 1.0, maxSlope: 1.6, free: 0.9 })) continue;
    maples.push({ x, y: getH(x, z) - 0.05, z, s: R.range(0.8, 1.1), ry: R.range(0, TAU) }); occupy(x, z, 0.8);
  }
  for (const [x, z] of [[-17.2, 17.0], [-9.6, 9.6]]) if (okLand(x, z, { pathGap: 0.8, free: 0.6 })) { maples.push({ x, y: getH(x, z) - 0.05, z, s: 0.9, ry: 1 }); occupy(x, z, 0.8); }
  mapleGeos.forEach((g, i) => { const items = maples.filter((_, k) => k % mapleGeos.length === i); if (items.length) meshes.push(instanced(g, MAT.world, items)); });

  const leafGeos = [6, 7, 8].map((s) => canopyTree(s * 37, [0x3a6a2a, 0x46782e, 0x52823a, 0x2f5c26], { H: [1.5, 2.2], blobs: [5, 7], size: [0.45, 0.7] }));
  const leafy = [];
  for (const p of scatter(34, 77, (x, z) => okLand(x, z, { pathGap: 1.5, minH: 0.6, maxSlope: 0.9, free: 1.2 }) && getH(x, z) < 3.2 && Math.hypot(x - BAMBOO.x, z - BAMBOO.z) > BAMBOO.r + 1 && Math.hypot(x - TERRACES.x, z - TERRACES.z) > TERRACES.r - 0.5)) {
    leafy.push({ x: p.x, y: getH(p.x, p.z) - 0.05, z: p.z, s: R.range(0.8, 1.15), ry: R.range(0, TAU) }); occupy(p.x, p.z, 1.0);
  }
  leafGeos.forEach((g, i) => { const items = leafy.filter((_, k) => k % leafGeos.length === i); if (items.length) meshes.push(instanced(g, MAT.world, items)); });

  // ---- bamboo
  const bambooGeos = [1, 2, 3].map((s) => bambooVariant(s * 13));
  const bamboo = [];
  const addBamboo = (cx, cz, rad, n, clear = null) => {
    for (let i = 0, placed = 0; i < n * 8 && placed < n; i++) {
      const a = R.range(0, TAU), d = Math.sqrt(R()) * rad;
      const x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d;
      if (clear && Math.hypot(x - clear[0], z - clear[1]) < clear[2]) continue;
      if (!inTray(x, z, 1.2) || getH(x, z) < 0.45 || distToPaths(x, z) < 0.6 || !isFree(x, z, 0.1)) continue;
      bamboo.push({ x, y: getH(x, z) - 0.05, z, s: R.range(0.75, 1.1), ry: R.range(0, TAU) }); placed++;
    }
  };
  addBamboo(BAMBOO.x, BAMBOO.z, BAMBOO.r, Math.round(150 * quality), [-25.3, -0.4, 1.1]);
  addBamboo(-17.8, 16.6, 1.6, 16); addBamboo(-10.0, 9.4, 1.0, 10); addBamboo(-15.6, -9.6, 2.0, 18); addBamboo(-4.5, -9.5, 1.8, 14);
  for (const b of bamboo) occupy(b.x, b.z, 0.12);
  bambooGeos.forEach((g, i) => { const items = bamboo.filter((_, k) => k % bambooGeos.length === i); if (items.length) meshes.push(instanced(g, MAT.worldDS, items)); });
  info.bamboo = bamboo;

  // ---- rocks
  const rockGeos = [1, 2, 3].map((s) => taihuRock(s * 7));
  const rocks = [];
  const rockCluster = (cx, cz, n, s0, s1) => { for (let i = 0; i < n; i++) { const x = cx + R.range(-1, 1), z = cz + R.range(-1, 1); rocks.push({ x, y: getH(x, z) - 0.15, z, s: R.range(s0, s1), ry: R.range(0, TAU) }); occupy(x, z, 0.5); } };
  rockCluster(-19.3, 9.6, 5, 0.6, 1.2); rockCluster(-9.7, 17.3, 4, 0.5, 1.0); rockCluster(HERO.x + 5.6, HERO.z + 1.8, 2, 0.5, 0.8);
  rockCluster(ISLAND.x + 1.0, ISLAND.z + 1.3, 2, 0.3, 0.5); rockCluster(POOL.x - 2.4, POOL.z + 0.6, 3, 0.4, 0.8);
  rockGeos.forEach((g, i) => { const items = rocks.filter((_, k) => k % rockGeos.length === i); if (items.length) meshes.push(instanced(g, MAT.world, items)); });

  const stoneGeo = riverStone(3);
  const stones = [];
  for (let a = 0; a < TAU; a += 0.42) { const x = POND.x + Math.cos(a) * POND.r * 1.02, z = POND.z + Math.sin(a) * POND.r * 1.0; stones.push({ x, y: getH(x, z) - 0.05, z, s: R.range(0.8, 1.5), ry: R.range(0, TAU) }); }
  for (const p of scatter(60, 91, (x, z) => { const h = getH(x, z); return h > -0.15 && h < 0.3 && isFree(x, z, 0.2) && distToPaths(x, z) > 0.6; })) stones.push({ x: p.x, y: getH(p.x, p.z) - 0.05, z: p.z, s: R.range(0.6, 1.4), ry: R.range(0, TAU) });
  for (const p of scatter(30, 92, (x, z) => getH(x, z) > 2.5 && slopeAt(x, z) < 1.2 && isFree(x, z, 0.3))) stones.push({ x: p.x, y: getH(p.x, p.z) - 0.1, z: p.z, s: R.range(1.2, 2.4), ry: R.range(0, TAU) });
  meshes.push(instanced(stoneGeo, MAT.world, stones));

  // ---- path paving
  const slabs = [];
  for (const [p, q] of segments) {
    const dx = q[0] - p[0], dz = q[1] - p[1], len = Math.hypot(dx, dz), ang = Math.atan2(dx, dz);
    const tx = dx / len, tz = dz / len;
    for (let s = 0.2; s < len; s += 0.36) {
      for (const side of [-1, 1]) {
        const lat = side * 0.17 + R.range(-0.04, 0.04);
        const x = p[0] + tx * s - tz * lat, z = p[1] + tz * s + tx * lat;
        const h = getH(x, z);
        if (h < 0.35) continue;
        if (Math.abs(x - PLAZA.x) < PLAZA.hx + 0.2 && Math.abs(z - PLAZA.z) < PLAZA.hz + 0.2) continue;
        if (Math.abs(x - HERO.x) < HERO.hx + 0.1 && Math.abs(z - HERO.z) < HERO.hz + 1.6 && Math.abs(x - HERO.x) < HERO.hx) continue;
        slabs.push({ x, y: h - 0.015, z, s: R.range(0.85, 1.1), ry: ang + R.range(-0.25, 0.25) });
      }
    }
  }
  meshes.push(instanced(slabGeo(), MAT.world, slabs, { shadow: false, color: () => new THREE.Color().setHSL(0.09, 0.08, R.range(0.5, 0.66)) }));

  // ---- grass, flowers, rice, reeds, lotus
  const grass = [];
  const gN = Math.round(2200 * quality);
  for (const p of scatter(gN, 41, (x, z) => { const h = getH(x, z); return Math.hypot(x - TERRACES.x, z - TERRACES.z) > TERRACES.r - 1.2 && h > 0.45 && h < 6 && slopeAt(x, z) < 0.9 && distToPaths(x, z) > 0.5 && isFree(x, z, 0.05) && !(Math.abs(x - PLAZA.x) < PLAZA.hx + 0.3 && Math.abs(z - PLAZA.z) < PLAZA.hz + 0.3); }, 8)) {
    grass.push({ x: p.x, y: getH(p.x, p.z) - 0.02, z: p.z, s: R.range(0.8, 1.5), ry: R.range(0, TAU) });
  }
  meshes.push(instanced(grassTuft(), MAT.worldDS, grass, { shadow: false, color: (it) => { const n = noise2(it.x * 0.2, it.z * 0.2); return new THREE.Color().setHSL(0.22 + n * 0.04, 0.5, 0.3 + n * 0.06); } }));

  const flowers = [];
  const fcols = [0xf2f0ea, 0xf6d24a, 0xe8607a, 0xb88ad8, 0xf2a0b8, 0xffffff];
  for (const p of scatter(Math.round(420 * quality), 43, (x, z) => { const h = getH(x, z); const zone = (x > GARDEN.x0 && x < GARDEN.x1 && z > GARDEN.z0 && z < GARDEN.z1) || z > 13 || Math.hypot(x - PAGODA.x, z - PAGODA.z) < 5; return zone && h > 0.5 && slopeAt(x, z) < 0.8 && distToPaths(x, z) > 0.45 && isFree(x, z, 0.05); }, 12)) {
    flowers.push({ x: p.x, y: getH(p.x, p.z), z: p.z, s: R.range(0.8, 1.3), ry: R.range(0, TAU), c: R.pick(fcols) });
  }
  meshes.push(instanced(flowerHead(), MAT.world, flowers, { shadow: false, color: (it) => new THREE.Color(it.c) }));

  const rice = ricePts.map((p) => ({ x: p.x, y: p.y, z: p.z, s: R.range(0.8, 1.2), ry: R.range(0, TAU) }));
  meshes.push(instanced(riceTuft(), MAT.worldDS, rice, { shadow: false, color: () => new THREE.Color().setHSL(0.24 + R.range(-0.02, 0.02), 0.65, R.range(0.36, 0.46)) }));

  const reeds = [];
  for (const p of scatter(Math.round(420 * quality), 47, (x, z) => {
    const h = getH(x, z);
    if (h < -0.22 || h > 0.12) return false;
    const rd = polyDist(x, z, RIVER);
    if (rd.t > TOWN_T[0] - 0.02 && rd.t < TOWN_T[1] + 0.02 && rd.d < 4) return false;
    if (Math.hypot(x - POND.x, z - POND.z) < POND.r + 1) return false;
    return distToPaths(x, z) > 0.7 && isFree(x, z, 0.2);
  }, 16)) reeds.push({ x: p.x, y: getH(p.x, p.z), z: p.z, s: R.range(0.7, 1.2), ry: R.range(0, TAU) });
  meshes.push(instanced(reedTuft(), MAT.worldDS, reeds, { shadow: false }));

  const pads = [], flowersL = [];
  const padPatch = (cx, cz, rad, n, nl) => {
    for (let i = 0, k = 0; i < n * 6 && k < n; i++) {
      const a = R.range(0, TAU), d = Math.sqrt(R()) * rad, x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d;
      if (getH(x, z) > -0.18) continue;
      pads.push({ x, y: 0.012, z, s: R.range(0.7, 1.3), ry: R.range(0, TAU) }); k++;
      if (flowersL.length < nl) flowersL.push({ x: x + 0.05, y: 0.02, z, s: R.range(0.9, 1.2), ry: R.range(0, TAU) });
    }
  };
  padPatch(POND.x + 0.8, POND.z + 0.8, POND.r * 0.7, 26, 9);
  padPatch(17.6, 12.6, 1.4, 22, 14);
  padPatch(4.2, 13.2, 0.9, 10, 18);
  meshes.push(instanced(lilyPad(), MAT.worldDS, pads, { shadow: false, color: (it, i) => new THREE.Color().setHSL(0.27 + (i % 5) * 0.01, 0.45, 0.28 + (i % 3) * 0.03) }));
  meshes.push(instanced(lotus(), MAT.world, flowersL, { shadow: false }));
  info.lilies = pads;

  for (const m of meshes) m.frustumCulled = true;
  return { meshes, info };
}

export { clamp };
