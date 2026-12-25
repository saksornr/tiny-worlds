import * as THREE from 'three';
import {
  WATER_LEVEL, PLACES, WORLD_RADIUS, waterSDF, terrainHeight, terrainNormal, onLand, BOAT_LOOP,
} from './layout.js';
import { clamp, lerp, smoothstep, mulberry32, TAU, valueNoise, fbm } from './utils.js';
import { PATHS } from './terrain.js';
import { createStoneLantern } from './architecture.js';

const V3 = THREE.Vector3;
const PINE_COLORS = ['#2f5a45', '#234a3a', '#3d6b4d', '#4b7a56', '#2a5140', '#56845d'];
const WILLOW_COLORS = ['#93b85a', '#a8c76a', '#7fa855', '#b8d27a', '#89ad52', '#c2d885'];
const BLOSSOM_COLORS = ['#ffb7c9', '#ff9fb8', '#ffd3de', '#ffc0d0', '#f78aa8', '#ffe6ec'];
const BLOSSOM_DOTS = ['#fff7f8', '#ffe1ea', '#ffd2e0', '#ffc2d5'];
const MAPLE_COLORS = ['#d9532f', '#e8792f', '#c23a2a', '#f09a3e', '#b42f2c', '#e2633a'];
const MAPLE_DOTS = ['#ffd08a', '#ffb060', '#ffe0a8'];
const BAMBOO_COLORS = ['#5a9a4b', '#74ae55', '#488a48', '#8cc063', '#3f7f45', '#67a34e'];
const CULM_COLORS = ['#7fa650', '#8fae4c', '#6d9648', '#a3b85a', '#779e44'];
const VINE_COLORS = ['#4f7d47', '#6d9a55', '#3f6f43', '#5c8c4c'];
const VINE_DOTS = ['#ffd2e0', '#fff2f6', '#e8b6ff', '#ffc2b8', '#fff7d6'];
const ROCK_COLORS = ['#9a988f', '#868a82', '#a9a493', '#747a73', '#b3ad9d', '#6d786c'];
const LOTUS_PAD_COLORS = ['#4f8f48', '#3f7f46', '#6aa552', '#5a9a4e', '#4a8a52', '#77ad5a'];

const _dummy = new THREE.Object3D();

/**
 * Patch a standard material with vertex sway.
 * modes:
 *  - instHeight   : instanced geometry with local y in [0,1] (bamboo culms)
 *  - instDriftY   : instanced, constant world-ish shift (bamboo leaves)
 *  - instDrift    : instanced, world-space drift (corrected for instance scale) — foliage canopies
 */
function windMaterial(mat, windUniform, { mode = 'instDrift', amp = 0.1, freq = 1.2, key = '' } = {}) {
  const f = (n) => Number(n).toFixed(4);
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = windUniform;
    let inject = '';
    if (mode === 'instHeight') {
      inject = /* glsl */ `
        float nph = instanceMatrix[3].x * 0.73 + instanceMatrix[3].z * 0.91;
        float nk = transformed.y * transformed.y;
        transformed.x += sin(uTime * ${f(freq)} + nph) * ${f(amp)} * nk;
        transformed.z += cos(uTime * ${f(freq * 0.77)} + nph * 1.3) * ${f(amp * 0.6)} * nk;`;
    } else if (mode === 'instDriftY') {
      inject = /* glsl */ `
        float nph = instanceMatrix[3].x * 0.73 + instanceMatrix[3].z * 0.91;
        transformed.x += sin(uTime * ${f(freq)} + nph) * ${f(amp)};
        transformed.z += cos(uTime * ${f(freq * 0.8)} + nph * 1.2) * ${f(amp * 0.6)};`;
    } else {
      inject = /* glsl */ `
        float nph = instanceMatrix[3].x * 0.73 + instanceMatrix[3].z * 0.91;
        float nsx = max(length(instanceMatrix[0].xyz), 0.001);
        float nsz = max(length(instanceMatrix[2].xyz), 0.001);
        transformed.x += sin(uTime * ${f(freq)} + nph) * ${f(amp)} / nsx;
        transformed.z += cos(uTime * ${f(freq * 0.8)} + nph * 1.2 + transformed.y * 0.8) * ${f(amp * 0.55)} / nsz;`;
    }
    shader.vertexShader = 'uniform float uTime;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\n' + inject,
    );
  };
  mat.customProgramCacheKey = () => 'nature-' + mode + '-' + key;
  return mat;
}

/* ------------------------------------------------------------------ */
/*  Path helpers                                                       */
/* ------------------------------------------------------------------ */

function segDist(px, pz, ax, az, bx, bz) {
  const vx = bx - ax, vz = bz - az;
  const wx = px - ax, wz = pz - az;
  const l2 = vx * vx + vz * vz;
  const t = l2 > 0 ? clamp((wx * vx + wz * vz) / l2, 0, 1) : 0;
  return Math.hypot(px - (ax + vx * t), pz - (az + vz * t));
}

function pathClearance(x, z) {
  let best = 99;
  for (const p of PATHS) {
    let d = 99;
    for (let i = 0; i < p.pts.length - 1; i++) {
      d = Math.min(d, segDist(x, z, p.pts[i][0], p.pts[i][1], p.pts[i + 1][0], p.pts[i + 1][1]));
    }
    best = Math.min(best, d - p.width * 0.5);
  }
  return best;
}

/* ------------------------------------------------------------------ */
/*  Instanced foliage batch                                            */
/* ------------------------------------------------------------------ */

class PadBatch {
  constructor() {
    this.buckets = new Map();
  }
  add(bucket, x, y, z, sx, sy, sz, color, rx = 0, ry = 0, rz = 0) {
    let list = this.buckets.get(bucket);
    if (!list) { list = []; this.buckets.set(bucket, list); }
    _dummy.position.set(x, y, z);
    _dummy.rotation.set(rx, ry, rz);
    _dummy.scale.set(sx, sy, sz);
    _dummy.updateMatrix();
    list.push({ m: _dummy.matrix.clone(), c: new THREE.Color(color) });
  }
  build(materials, geos, parent) {
    for (const [bucket, items] of this.buckets) {
      const isDot = bucket === 'dot' || bucket === 'dotGlow';
      const geo = isDot ? geos.dot : geos.pad;
      const mat = materials[bucket] || materials.pad;
      const inst = new THREE.InstancedMesh(geo, mat, items.length);
      for (let i = 0; i < items.length; i++) {
        inst.setMatrixAt(i, items[i].m);
        inst.setColorAt(i, items[i].c);
      }
      inst.instanceMatrix.needsUpdate = true;
      if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
      inst.castShadow = !isDot;
      inst.receiveShadow = false;
      inst.frustumCulled = false;
      inst.name = 'foliage-' + bucket;
      parent.add(inst);
    }
  }
}

/* ------------------------------------------------------------------ */
/*  Trunk / branch helpers                                             */
/* ------------------------------------------------------------------ */

function addTube(parent, points, radius, mat, radial = 6, segs = 14, closed = false) {
  const curve = points.length > 2
    ? new THREE.CatmullRomCurve3(points, closed, 'centripetal', 0.5)
    : new THREE.LineCurve3(points[0], points[1]);
  const geo = new THREE.TubeGeometry(curve, segs, radius, radial, closed);
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = true;
  m.receiveShadow = false;
  parent.add(m);
  return m;
}

function addRootFlare(g, scale, radius, mat) {
  const cone = new THREE.Mesh(new THREE.ConeGeometry(radius * 1.85, radius * 3.4, 7), mat);
  cone.position.y = radius * 1.3;
  cone.rotation.y = 0.4;
  cone.castShadow = true;
  g.add(cone);
}

const randPick = (rnd, arr) => arr[Math.floor(rnd() * arr.length) % arr.length];

/* ------------------------------------------------------------------ */
/*  Tree builders                                                      */
/* ------------------------------------------------------------------ */

function addPine(state, x, z, scale, seed, opts = {}) {
  const { pads, group, mats, anchors } = state;
  const rnd = mulberry32(seed);
  const baseY = terrainHeight(x, z) - 0.06;
  const H = (2.75 + rnd() * 0.75) * scale;
  const leanA = opts.leanA ?? rnd() * TAU;
  const lean = (opts.lean ?? (0.24 + rnd() * 0.3)) * scale;
  const lx = Math.cos(leanA), lz = Math.sin(leanA);
  const w1 = (rnd() - 0.5) * 0.5 * scale;
  const w2 = (rnd() - 0.5) * 0.7 * scale;
  const curve = new THREE.CatmullRomCurve3([
    new V3(0, -0.2, 0),
    new V3(lx * lean * 0.12 + w1, H * 0.3, lz * lean * 0.12 - w2 * 0.6),
    new V3(lx * lean * 0.52 - w1 * 0.8, H * 0.62, lz * lean * 0.52 + w2),
    new V3(lx * lean, H, lz * lean),
  ], false, 'centripetal', 0.5);

  const g = new THREE.Group();
  g.position.set(x, baseY, z);
  group.add(g);
  addTube(g, curve.getPoints(14), 0.105 * scale * (opts.girth ?? 1), mats.barkPine, 7, 16);
  addRootFlare(g, scale, 0.105 * scale * (opts.girth ?? 1), mats.barkPine);

  const tiers = opts.tiers ?? 5;
  const topPad = new V3(lx * lean, H + 0.12 * scale, lz * lean);
  for (let t = 0; t < tiers; t++) {
    const k = t / (tiers - 1);
    const f = lerp(0.4, 0.97, k);
    const p = curve.getPointAt(f);
    const tierR = lerp(1.42, 0.42, k) * scale * (0.88 + rnd() * 0.26);
    const isTop = t === tiers - 1;
    // alternate the main sweep direction, like wind-sculpted Huangshan pines
    const baseAng = rnd() * TAU + t * 1.9;
    const nPads = isTop ? 1 : 2 + (rnd() > 0.55 ? 1 : 0);
    for (let i = 0; i < nPads; i++) {
      const ang = baseAng + (i / nPads) * TAU + (rnd() - 0.5) * 0.45;
      const rr = isTop ? 0.06 * scale : tierR * (0.62 + rnd() * 0.38);
      const px = p.x + Math.cos(ang) * rr;
      const pz = p.z + Math.sin(ang) * rr;
      const py = p.y + (rnd() - 0.3) * 0.14 * scale + (i === 0 && !isTop ? 0.06 * scale : 0);
      const rw = (isTop ? 0.7 : lerp(1.0, 0.66, k)) * scale * (0.82 + rnd() * 0.36);
      const rh = rw * (0.32 + rnd() * 0.1);
      const color = randPick(rnd, PINE_COLORS);
      pads.add('pad', x + px, baseY + py, z + pz, rw, rh, rw * (0.74 + rnd() * 0.34), color,
        (rnd() - 0.5) * 0.25, rnd() * TAU, (rnd() - 0.5) * 0.25);
      if (!isTop) {
        const start = curve.getPointAt(Math.max(0.08, f - 0.07));
        const mid = start.clone().lerp(new V3(px, py, pz), 0.5);
        mid.y -= 0.09 * scale;
        addTube(g, [start, mid, new V3(px - Math.cos(ang) * rw * 0.38, py - rh * 0.2, pz - Math.sin(ang) * rw * 0.38)],
          0.036 * scale, mats.barkPine, 5, 7);
      }
    }
  }
  // little top tuft
  pads.add('pad', x + topPad.x, baseY + topPad.y, z + topPad.z, 0.42 * scale, 0.2 * scale, 0.4 * scale,
    '#4b7a56', 0.1, rnd() * TAU, 0.05);
  anchors.trees.push({ x, z, baseY, height: H, kind: 'pine' });
}

function addBroadleaf(state, x, z, scale, seed, opts) {
  const {
    palette, dotColors = null, mainH = 1.95, spread = 1.28, girth = 1.0, anchorsKind = 'blossom',
    dotsPerPad = 7, branchFactor = 4, flat = 0.72,
  } = opts;
  const { pads, group, mats, anchors } = state;
  const rnd = mulberry32(seed);
  const baseY = terrainHeight(x, z) - 0.05;
  const H = (mainH + rnd() * 0.45) * scale;
  const leanA = rnd() * TAU;
  const lean = (0.28 + rnd() * 0.32) * scale;
  const lx = Math.cos(leanA), lz = Math.sin(leanA);
  const w1 = (rnd() - 0.5) * 0.5 * scale;
  const splitP = new V3(lx * lean * 0.45 + w1, H * 0.62, lz * lean * 0.45 - w1 * 0.7);
  const topP = new V3(lx * lean * 1.05, H, lz * lean * 1.05);

  const g = new THREE.Group();
  g.position.set(x, baseY, z);
  group.add(g);
  addTube(g, [new V3(0, -0.2, 0), new V3(lx * lean * 0.15 - w1, H * 0.32, lz * lean * 0.15 + w1 * 0.6), splitP, topP],
    0.125 * scale * girth, mats.barkDark, 7, 16);
  addRootFlare(g, scale, 0.125 * scale * girth, mats.barkDark);

  const clusters = [];
  // main forks
  const nBranches = branchFactor;
  const startAng = rnd() * TAU;
  for (let b = 0; b < nBranches; b++) {
    const ang = startAng + (b / nBranches) * TAU + (rnd() - 0.5) * 0.55;
    const dist = (spread * (0.72 + rnd() * 0.4)) * scale;
    const start = b % 2 === 0 ? splitP.clone() : splitP.clone().lerp(topP, 0.55);
    const end = new V3(start.x + Math.cos(ang) * dist, H * (0.9 + rnd() * 0.24), start.z + Math.sin(ang) * dist);
    const mid = start.clone().lerp(end, 0.5);
    mid.y += dist * (0.22 + rnd() * 0.14);
    addTube(g, [start, mid, end], 0.06 * scale * girth, mats.barkDark, 5, 9);
    clusters.push({ p: end, r: (0.62 + rnd() * 0.3) * scale });
    // secondary twig
    const ang2 = ang + (rnd() > 0.5 ? 1 : -1) * (0.55 + rnd() * 0.3);
    const d2 = dist * (0.45 + rnd() * 0.25);
    const end2 = new V3(mid.x + Math.cos(ang2) * d2, end.y + (rnd() - 0.3) * 0.3 * scale, mid.z + Math.sin(ang2) * d2);
    addTube(g, [mid, end2], 0.04 * scale * girth, mats.barkDark, 5, 7);
    clusters.push({ p: end2, r: (0.5 + rnd() * 0.26) * scale });
  }
  // crown cluster
  clusters.push({ p: topP.clone().add(new V3((rnd() - 0.5) * 0.3 * scale, 0.22 * scale, (rnd() - 0.5) * 0.3 * scale)), r: (0.68 + rnd() * 0.24) * scale });

  for (const c of clusters) {
    const nPads = 3 + Math.floor(rnd() * 3);
    for (let i = 0; i < nPads; i++) {
      const a = rnd() * TAU;
      const rr = c.r * (0.2 + rnd() * 0.75);
      const px = c.p.x + Math.cos(a) * rr;
      const pz = c.p.z + Math.sin(a) * rr;
      const py = c.p.y + (rnd() - 0.42) * c.r * 0.62;
      const rw = c.r * (0.42 + rnd() * 0.32);
      const rh = rw * (flat + rnd() * 0.14);
      const color = randPick(rnd, palette);
      const wx = x + px, wy = baseY + py, wz = z + pz;
      pads.add('pad', wx, wy, wz, rw, rh, rw * (0.8 + rnd() * 0.3), color,
        (rnd() - 0.5) * 0.5, rnd() * TAU, (rnd() - 0.5) * 0.5);
      if (dotColors) {
        const nD = Math.floor(dotsPerPad * (0.6 + rnd() * 0.8));
        for (let d = 0; d < nD; d++) {
          const th = rnd() * TAU;
          const ph = Math.acos(1 - rnd() * 0.9);
          const dx = Math.sin(ph) * Math.cos(th);
          const dy = Math.cos(ph);
          const dz = Math.sin(ph) * Math.sin(th);
          const ds = (0.055 + rnd() * 0.065) * scale;
          pads.add('dot', wx + dx * rw * 1.02, wy + dy * rh * 1.08 + 0.02, wz + dz * rw * 1.02,
            ds, ds * 0.9, ds, randPick(rnd, dotColors), 0, 0, 0);
        }
      }
    }
  }
  // a few ground-level blossoms / petals
  if (opts.groundDots) {
    for (let i = 0; i < 14; i++) {
      const a = rnd() * TAU, rr = (0.5 + rnd() * 1.2) * scale;
      const dx = x + Math.cos(a) * rr, dz = z + Math.sin(a) * rr;
      if (waterSDF(dx, dz) > -0.2) continue;
      const ds = 0.045 + rnd() * 0.04;
      pads.add('dot', dx, terrainHeight(dx, dz) + 0.05, dz, ds * 1.6, ds * 0.4, ds * 1.6, randPick(rnd, dotColors), 0, rnd() * TAU, 0);
    }
  }
  anchors.trees.push({
    x, z, baseY, height: H, kind: anchorsKind,
    canopyY: baseY + H * 0.88, radius: spread * scale * 1.15,
  });
  anchors[anchorsKind === 'blossom' ? 'blossom' : 'maple'].push({
    x, z, y: baseY + H * 0.85, r: spread * scale, seed,
  });
}

function addWillow(state, x, z, scale, seed, { toward = [-0.4, -1] } = {}) {
  const { pads, group, mats, anchors } = state;
  const rnd = mulberry32(seed);
  const baseY = terrainHeight(x, z) - 0.05;
  const H = (2.45 + rnd() * 0.4) * scale;
  const tl = Math.hypot(toward[0], toward[1]) || 1;
  const tx = toward[0] / tl, tz = toward[1] / tl;
  const lean = (0.62 + rnd() * 0.22) * scale;
  const topP = new V3(tx * lean, H, tz * lean);
  const midP = new V3(tx * lean * 0.32 + 0.08 * scale, H * 0.52, tz * lean * 0.32 - 0.1 * scale);
  const g = new THREE.Group();
  g.position.set(x, baseY, z);
  group.add(g);
  const trunkCurve = new THREE.CatmullRomCurve3([
    new V3(0, -0.2, 0), new V3(tx * lean * 0.06 - 0.08 * scale, H * 0.25, tz * lean * 0.06),
    midP, topP,
  ], false, 'centripetal', 0.5);
  addTube(g, trunkCurve.getPoints(14), 0.115 * scale, mats.barkWillow, 7, 16);
  addRootFlare(g, scale, 0.115 * scale, mats.barkWillow);

  const crown = topP.clone();
  const worldTop = new V3(x + crown.x, baseY + crown.y, z + crown.z);

  // crown pads
  for (let i = 0; i < 5; i++) {
    const a = rnd() * TAU, rr = rnd() * 0.55 * scale;
    pads.add('willow', x + crown.x + Math.cos(a) * rr, baseY + crown.y + 0.18 * scale + rnd() * 0.2 * scale,
      z + crown.z + Math.sin(a) * rr, (0.58 + rnd() * 0.25) * scale, (0.32 + rnd() * 0.12) * scale, (0.55 + rnd() * 0.25) * scale,
      randPick(rnd, WILLOW_COLORS), (rnd() - 0.5) * 0.3, rnd() * TAU, (rnd() - 0.5) * 0.3);
  }

  const strands = 9;
  for (let s = 0; s < strands; s++) {
    const ang = (s / strands) * TAU + (rnd() - 0.5) * 0.5;
    const dx = Math.cos(ang), dz = Math.sin(ang);
    const reach = (0.95 + rnd() * 0.85) * scale;
    const droop = (1.45 + rnd() * 0.95) * scale;
    const start = crown.clone().add(new V3(dx * 0.18 * scale, 0.16 * scale, dz * 0.18 * scale));
    const p1 = new V3(crown.x + dx * reach * 0.62, crown.y + (0.36 + rnd() * 0.16) * scale, crown.z + dz * reach * 0.62);
    const p2 = new V3(crown.x + dx * reach, crown.y + 0.1 * scale, crown.z + dz * reach);
    const p3 = new V3(crown.x + dx * reach * 1.05, crown.y - droop * 0.45, crown.z + dz * reach * 1.05);
    const p4 = new V3(crown.x + dx * reach * 0.98 + (rnd() - 0.5) * 0.25 * scale, crown.y - droop, crown.z + dz * reach * 0.98 + (rnd() - 0.5) * 0.25 * scale);
    const strandCurve = new THREE.CatmullRomCurve3([start, p1, p2, p3, p4], false, 'centripetal', 0.5);
    addTube(g, [start, p1, p2, p3], 0.03 * scale, mats.barkWillow, 5, 9);
    const nPads = 8 + Math.floor(rnd() * 3);
    for (let i = 0; i < nPads; i++) {
      const t = lerp(0.22, 1.0, i / (nPads - 1));
      const q = strandCurve.getPointAt(t);
      const len = (0.46 + rnd() * 0.26) * scale * lerp(1.15, 0.8, t);
      const wid = (0.11 + rnd() * 0.05) * scale;
      const sway = Math.sin(t * 5.0 + s) * 0.12;
      pads.add('willow', x + q.x + (rnd() - 0.5) * 0.12 * scale, baseY + q.y - 0.05, z + q.z + (rnd() - 0.5) * 0.12 * scale,
        wid, len, wid * 1.1, randPick(rnd, WILLOW_COLORS), (rnd() - 0.5) * 0.3, rnd() * TAU, sway + (rnd() - 0.5) * 0.2);
    }
  }
  anchors.trees.push({ x, z, baseY, height: H + 0.4 * scale, kind: 'willow', canopyY: baseY + H * 0.95, radius: 1.4 * scale });
}

function addBambooGrove(state, cx, cz, radius, count, seed, { maxH = 4.4 } = {}) {
  const { group, windUniform } = state;
  const rnd = mulberry32(seed);
  const placed = [];
  let guard = 0;
  while (placed.length < count && guard++ < count * 30) {
    const a = rnd() * TAU;
    const r = Math.sqrt(rnd()) * radius;
    const x = cx + Math.cos(a) * r;
    const z = cz + Math.sin(a) * r;
    if (waterSDF(x, z) > -0.42) continue;
    if (Math.hypot(x, z) > WORLD_RADIUS - 0.75) continue;
    if (pathClearance(x, z) < 0.35) continue;
    placed.push({ x, z, h: maxH * (0.62 + rnd() * 0.38), w: 0.8 + rnd() * 0.5, rotY: rnd() * TAU, lx: (rnd() - 0.5) * 0.12, lz: (rnd() - 0.5) * 0.12 });
  }
  if (!placed.length) return;
  const culmGeo = new THREE.CylinderGeometry(0.03, 0.052, 1, 6, 4, true);
  culmGeo.translate(0, 0.5, 0);
  const culmMat = windMaterial(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.62, metalness: 0.02 }), windUniform,
    { mode: 'instHeight', amp: 0.17, freq: 1.25, key: 'bambooStem' });
  const culms = new THREE.InstancedMesh(culmGeo, culmMat, placed.length);
  const col = new THREE.Color();

  const leafGeo = new THREE.IcosahedronGeometry(1, 1);
  leafGeo.scale(0.5, 0.07, 0.17);
  const leafMat = windMaterial(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8, metalness: 0 }), windUniform,
    { mode: 'instDriftY', amp: 0.17, freq: 1.25, key: 'bambooLeaf' });
  const leavesPer = 5;
  const leaves = new THREE.InstancedMesh(leafGeo, leafMat, placed.length * leavesPer);

  let li = 0;
  for (let i = 0; i < placed.length; i++) {
    const c = placed[i];
    const gy = terrainHeight(c.x, c.z) - 0.08;
    _dummy.position.set(c.x, gy, c.z);
    _dummy.rotation.set(c.lx, c.rotY, c.lz);
    _dummy.scale.set(c.w, c.h, c.w);
    _dummy.updateMatrix();
    culms.setMatrixAt(i, _dummy.matrix);
    col.set(randPick(rnd, CULM_COLORS)).multiplyScalar(0.86 + rnd() * 0.3);
    culms.setColorAt(i, col);

    for (let k = 0; k < leavesPer; k++) {
      const fh = 0.58 + (k / leavesPer) * 0.44 + rnd() * 0.06;
      const ang = rnd() * TAU;
      const reach = (0.12 + rnd() * 0.36) * (1 - fh * 0.45);
      _dummy.position.set(
        c.x + c.lx * c.h * fh + Math.cos(ang) * reach,
        gy + c.h * fh,
        c.z + c.lz * c.h * fh + Math.sin(ang) * reach,
      );
      _dummy.rotation.set((rnd() - 0.5) * 0.9, ang + Math.PI / 2, (rnd() - 0.5) * 0.7);
      const sc = c.w * (0.85 + rnd() * 0.75);
      _dummy.scale.set(sc, sc, sc);
      _dummy.updateMatrix();
      leaves.setMatrixAt(li, _dummy.matrix);
      col.set(randPick(rnd, BAMBOO_COLORS)).multiplyScalar(0.82 + rnd() * 0.34);
      leaves.setColorAt(li, col);
      li++;
    }
  }
  culms.instanceMatrix.needsUpdate = true;
  culms.instanceColor.needsUpdate = true;
  leaves.instanceMatrix.needsUpdate = true;
  leaves.instanceColor.needsUpdate = true;
  culms.castShadow = true;
  leaves.castShadow = true;
  culms.frustumCulled = false;
  leaves.frustumCulled = false;
  culms.name = 'bamboo-culms';
  leaves.name = 'bamboo-leaves';
  group.add(culms, leaves);
  state.anchors.bamboo.push({ x: cx, z: cz, radius, count: placed.length });
}

/* ------------------------------------------------------------------ */
/*  Rocks                                                              */
/* ------------------------------------------------------------------ */

function makeRockGeometry(seed) {
  const geo = new THREE.IcosahedronGeometry(1, 1);
  const pos = geo.attributes.position;
  const v = new V3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const n = valueNoise(v.x * 2.1 + seed * 3.1, v.y * 2.3 + v.z * 1.9 + seed);
    const n2 = valueNoise(v.y * 4.3 + 7.0, v.z * 4.1 + v.x * 2.0 - seed);
    const k = 0.74 + 0.32 * n + 0.12 * (n2 - 0.5);
    v.set(v.x * k, v.y * (k * 0.92), v.z * k);
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
}

/* ------------------------------------------------------------------ */
/*  Lotus pond life                                                    */
/* ------------------------------------------------------------------ */

function buildLotus(scene, ctx, state) {
  const rnd = mulberry32(7741);
  // Sample the boat loop for clearance checks
  const loopCurve = new THREE.CatmullRomCurve3(BOAT_LOOP.map((p) => new V3(p[0], 0, p[1])), true, 'centripetal', 0.5);
  const loopPts = [];
  for (let i = 0; i < 300; i++) loopPts.push(loopCurve.getPointAt(i / 300));
  const loopDist = (x, z) => {
    let d = 99;
    for (const p of loopPts) d = Math.min(d, Math.hypot(x - p.x, z - p.z));
    return d;
  };

  const padCenters = [];
  const flowerSpots = [];
  const clusters = [
    [-7.45, 4.15, 1.35], [-6.2, 3.6, 1.1], [-5.4, 5.6, 1.0], [-7.8, 3.2, 0.95],
    [-3.6, 5.8, 1.0], [-2.2, 5.2, 0.85], [-9.3, 4.9, 0.85], [-5.0, 7.6, 0.8],
  ];
  const valid = (x, z, margin = 0.78) => waterSDF(x, z) > 0.32 && loopDist(x, z) > margin
    && Math.hypot(x - PLACES.waterfallTop.x, z - PLACES.waterfallTop.z) > 3.2;

  for (const [cx, cz, cr] of clusters) {
    for (let i = 0; i < 26; i++) {
      const a = rnd() * TAU, r = Math.sqrt(rnd()) * cr;
      const x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r;
      if (!valid(x, z)) continue;
      // keep pads from stacking too closely
      let near = false;
      for (const p of padCenters) if (Math.hypot(p.x - x, p.z - z) < 0.3) { near = true; break; }
      if (near) continue;
      padCenters.push({ x, z, s: 0.2 + rnd() * 0.27, rot: rnd() * TAU, lift: rnd() * 0.012 });
    }
  }

  // Instanced lotus pads
  const padGeo = new THREE.CircleGeometry(1, 18, 0.3, TAU - 0.58);
  padGeo.rotateX(-Math.PI / 2);
  const padMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.62, metalness: 0.0, side: THREE.DoubleSide });
  const pads = new THREE.InstancedMesh(padGeo, padMat, padCenters.length);
  const col = new THREE.Color();
  padCenters.forEach((p, i) => {
    _dummy.position.set(p.x, WATER_LEVEL + 0.03 + p.lift, p.z);
    _dummy.rotation.set((rnd() - 0.5) * 0.08, p.rot, (rnd() - 0.5) * 0.08);
    _dummy.scale.set(p.s, 1, p.s);
    _dummy.updateMatrix();
    pads.setMatrixAt(i, _dummy.matrix);
    col.set(randPick(rnd, LOTUS_PAD_COLORS)).multiplyScalar(0.85 + rnd() * 0.3);
    pads.setColorAt(i, col);
  });
  pads.instanceMatrix.needsUpdate = true;
  pads.instanceColor.needsUpdate = true;
  pads.receiveShadow = true;
  pads.frustumCulled = false;
  pads.name = 'lotus-pads';
  state.group.add(pads);

  // Pick a few flower positions inside dense pad clusters
  const flowerCandidates = [
    [-7.15, 4.3], [-7.85, 4.0], [-6.15, 3.65], [-5.3, 5.45], [-5.75, 5.95], [-8.0, 3.35],
    [-3.55, 5.72], [-3.95, 6.05], [-2.35, 5.1], [-9.25, 4.95], [-5.1, 7.5], [-6.55, 2.85],
  ];
  flowerCandidates.forEach(([x, z], i) => {
    if (!valid(x, z, 0.86)) return;
    flowerSpots.push({ x, z, seed: 9100 + i * 17, bud: i >= flowerCandidates.length - 2, tone: i % 3 });
  });

  const petalGeo = new THREE.SphereGeometry(0.055, 8, 6);
  petalGeo.scale(1.0, 0.34, 2.25);
  petalGeo.translate(0, 0, 0.11);
  const petalMats = [
    new THREE.MeshStandardMaterial({ color: '#ffb9cf', roughness: 0.5, metalness: 0, emissive: '#ff7ea6', emissiveIntensity: 0.12 }),
    new THREE.MeshStandardMaterial({ color: '#fff2f5', roughness: 0.5, metalness: 0, emissive: '#ffd6e2', emissiveIntensity: 0.1 }),
    new THREE.MeshStandardMaterial({ color: '#ffd9a0', roughness: 0.5, metalness: 0, emissive: '#ffb45e', emissiveIntensity: 0.1 }),
  ];
  const centerMat = new THREE.MeshStandardMaterial({ color: '#ffd857', roughness: 0.6, emissive: '#ffae2a', emissiveIntensity: 0.25 });

  const flowers = [];
  for (const f of flowerSpots) {
    const fr = mulberry32(f.seed);
    const g = new THREE.Group();
    const scale = (f.bud ? 0.62 : 0.9) + fr() * 0.4;
    g.scale.setScalar(scale);
    g.position.set(f.x, WATER_LEVEL + 0.045, f.z);
    const petals = [];
    const rings = [
      { n: 8, tilt: 0.82, s: 1.0 },   // outer ring: laid out wide
      { n: 7, tilt: 1.15, s: 0.82 },
      { n: 5, tilt: 1.38, s: 0.62 },
    ];
    rings.forEach((ring, ri) => {
      for (let i = 0; i < ring.n; i++) {
        const a = (i / ring.n) * TAU + ri * 0.45;
        const pivot = new THREE.Group();
        pivot.rotation.y = a;
        const inner = new THREE.Group();
        inner.rotation.x = -ring.tilt; // lift tip (+Z) upward when negative? tested sign below
        const petal = new THREE.Mesh(petalGeo, petalMats[f.tone]);
        petal.scale.setScalar(ring.s);
        petal.castShadow = false;
        inner.add(petal);
        pivot.add(inner);
        g.add(pivot);
        petals.push({ inner, baseTilt: -ring.tilt, phase: fr() * TAU, ring: ri });
      }
    });
    const center = new THREE.Mesh(new THREE.SphereGeometry(0.048, 8, 6), centerMat);
    center.position.y = 0.06;
    center.scale.y = 0.8;
    g.add(center);
    // small pad base under the flower
    const basePad = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.13, 0.025, 10), new THREE.MeshStandardMaterial({ color: '#3f7f46', roughness: 0.7 }));
    basePad.position.y = -0.02;
    g.add(basePad);
    state.group.add(g);
    flowers.push({ group: g, petals, phase: fr() * TAU, baseY: WATER_LEVEL + 0.045, bud: f.bud, scale });
  }

  return {
    pads,
    flowers,
    update(time, state) {
      for (const fl of flowers) {
        fl.group.position.y = fl.baseY + Math.sin(time * 1.05 + fl.phase) * 0.014;
        fl.group.rotation.y = Math.sin(time * 0.22 + fl.phase) * 0.07;
        fl.group.rotation.z = Math.sin(time * 0.8 + fl.phase * 1.3) * 0.025;
        for (const p of fl.petals) {
          const breathe = fl.bud ? 0.04 : 0.07;
          p.inner.rotation.x = p.baseTilt + Math.sin(time * 0.75 + p.phase + fl.phase) * breathe;
        }
      }
    },
  };
}

/* ------------------------------------------------------------------ */
/*  Vines & wall flowers                                               */
/* ------------------------------------------------------------------ */

function addVinePatch(state, { cx, baseY, cz, nx, nz, len, count, seed, ground = false }) {
  const { pads } = state;
  const rnd = mulberry32(seed);
  const nl = Math.hypot(nx, nz) || 1;
  const ux = nx / nl, uz = nz / nl;
  const tx = -uz, tz = ux;
  const wallYaw = Math.atan2(ux, uz);
  for (let i = 0; i < count; i++) {
    const t = (rnd() - 0.5) * len;
    const h = Math.pow(rnd(), 1.25) * (ground ? 0.45 : 1.05);
    const off = 0.05 + rnd() * 0.09;
    const x = cx + tx * t + ux * off;
    const z = cz + tz * t + uz * off;
    const y = baseY + (ground ? 0 : 0.28) + h;
    const s = (0.11 + rnd() * 0.15) * (1 - h * 0.18);
    pads.add('pad', x, y, z, s * 1.25, s * 0.9, s * 0.62, randPick(rnd, VINE_COLORS),
      (rnd() - 0.5) * 0.5, wallYaw + (rnd() - 0.5) * 0.8, (rnd() - 0.5) * 0.5);
    if (rnd() > 0.32) {
      const ds = 0.052 + rnd() * 0.05;
      pads.add('dot', x + ux * 0.1, y + (rnd() - 0.5) * 0.14, z + uz * 0.1, ds, ds * 0.9, ds,
        randPick(rnd, VINE_DOTS), 0, rnd() * TAU, 0);
    }
  }
}

/* ------------------------------------------------------------------ */
/*  Main assembly                                                      */
/* ------------------------------------------------------------------ */

export function createNature(scene, ctx) {
  const group = new THREE.Group();
  group.name = 'nature';
  scene.add(group);

  const mats = {
    pad: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.86, metalness: 0.0 }),
    dot: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6, metalness: 0.0, emissive: '#3a1a22', emissiveIntensity: 0.18 }),
    willow: windMaterial(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.84, metalness: 0.0 }),
      ctx.windUniform, { mode: 'instDrift', amp: 0.055, freq: 0.95, key: 'willow' }),
    barkPine: new THREE.MeshStandardMaterial({ color: '#6d5747', roughness: 0.94, metalness: 0.0 }),
    barkDark: new THREE.MeshStandardMaterial({ color: '#4d3c36', roughness: 0.95, metalness: 0.0 }),
    barkWillow: new THREE.MeshStandardMaterial({ color: '#5f5a4b', roughness: 0.95, metalness: 0.0 }),
  };
  const geos = {
    pad: new THREE.IcosahedronGeometry(1, 1),
    dot: new THREE.IcosahedronGeometry(1, 0),
  };

  const state = {
    pads: new PadBatch(),
    group,
    mats,
    anchors: { blossom: [], maple: [], trees: [], bamboo: [] },
    windUniform: ctx.windUniform,
  };

  /* ---------------- Pines on the mountain ---------------- */
  const pines = [
    [-6.2, -6.8, 1.22, 101, { leanA: 2.4 }],
    [-6.6, -9.6, 1.05, 102, { leanA: 0.6 }],
    [2.7, -10.8, 1.05, 103, { leanA: 3.4 }],
    [4.6, -7.9, 1.08, 104, { leanA: 2.9 }],
    [0.6, -12.6, 0.95, 105, { leanA: 1.2 }],
    [-4.8, -12.0, 0.9, 106, { leanA: 4.0 }],
    [5.9, -10.6, 0.88, 107, { leanA: 0.2 }],
    [-9.4, -10.2, 0.82, 108, { leanA: 0.9 }],
    [-7.0, -4.6, 1.0, 109, { leanA: 1.7 }],
    [-8.0, -5.6, 0.95, 110, { leanA: 2.7 }],
    [-5.0, -5.8, 1.12, 111, { leanA: 3.1 }],
    [-4.0, -5.15, 0.96, 112, { leanA: 0.4 }],
    [-13.0, -0.8, 0.92, 113, { leanA: 1.9 }],
    [-14.4, 0.8, 0.86, 114, { leanA: 2.4 }],
    [-11.8, -1.4, 0.82, 115, { leanA: 3.0 }],
    [-7.3, 12.1, 0.95, 116, { leanA: 0.3 }],
    [-1.6, 13.1, 1.06, 117, { leanA: 2.2 }],
    [11.8, -4.9, 1.02, 118, { leanA: 0.7 }],
    [6.0, -5.7, 1.06, 119, { leanA: 1.4 }],
    [12.5, -3.2, 1.08, 120, { leanA: 2.8 }],
    [4.2, -5.1, 0.88, 121, { leanA: 3.6 }],
    [12.6, 0.4, 0.86, 122, { leanA: 0.5 }],
    [4.1, 16.05, 0.94, 123, { leanA: 2.5 }],
    [-3.4, 16.2, 0.86, 124, { leanA: 1.2 }],
    [-12.3, -2.4, 0.9, 125, { leanA: 3.3 }],
    [-11.5, -3.9, 0.85, 126, { leanA: 0.8 }],
    [-2.4, 16.0, 0.78, 127, { leanA: 3.9 }],
  ];
  for (const [x, z, s, seed, opts] of pines) addPine(state, x, z, s, seed, opts);

  /* ---------------- Blossom & maple trees ---------------- */
  addBroadleaf(state, PLACES.blossom.x, PLACES.blossom.z, 1.2, 301, {
    palette: BLOSSOM_COLORS, dotColors: BLOSSOM_DOTS, mainH: 1.9, spread: 1.35, girth: 1.1, dotsPerPad: 9, groundDots: true,
  });
  addBroadleaf(state, 7.28, 11.28, 0.84, 302, {
    palette: BLOSSOM_COLORS, dotColors: BLOSSOM_DOTS, mainH: 1.85, spread: 1.15, girth: 0.9, dotsPerPad: 8, groundDots: true,
  });
  addBroadleaf(state, 0.25, 14.0, 0.9, 303, {
    palette: BLOSSOM_COLORS, dotColors: BLOSSOM_DOTS, mainH: 2.0, spread: 1.15, dotsPerPad: 8, groundDots: true,
  });
  addBroadleaf(state, 12.15, 0.15, 0.86, 304, {
    palette: BLOSSOM_COLORS, dotColors: BLOSSOM_DOTS, mainH: 1.95, spread: 1.15, dotsPerPad: 8, groundDots: true,
  });
  addBroadleaf(state, -0.3, -12.9, 0.92, 305, {
    palette: BLOSSOM_COLORS, dotColors: BLOSSOM_DOTS, mainH: 1.9, spread: 1.15, dotsPerPad: 7, groundDots: true, anchorsKind: 'blossom',
  });
  addBroadleaf(state, -3.8, -13.4, 0.8, 306, {
    palette: BLOSSOM_COLORS, dotColors: BLOSSOM_DOTS, mainH: 1.8, spread: 1.1, dotsPerPad: 7, groundDots: true,
  });
  // courtyard plum tree (planted inside the walls, beside the gravel circle)
  addBroadleaf(state, PLACES.courtyard.x - 1.35, PLACES.courtyard.z + 1.08, 0.72, 307, {
    palette: ['#e2493a', '#f06a52', '#c93532', '#ff8a70', '#e85a58'], dotColors: ['#fff1e6', '#ffd7cc', '#ffe8b8'],
    mainH: 1.85, spread: 1.1, girth: 0.85, dotsPerPad: 9, flat: 0.66,
  });

  // autumn maples
  const maples = [
    [-8.9, -7.4, 0.98, 401], [-5.5, 13.7, 0.95, 402], [-8.1, 12.8, 0.9, 403],
    [12.55, -1.15, 0.98, 404], [-13.9, 4.7, 0.82, 405], [10.5, 2.2, 0.76, 406],
  ];
  for (const [x, z, s, seed] of maples) {
    addBroadleaf(state, x, z, s, seed, {
      palette: MAPLE_COLORS, dotColors: MAPLE_DOTS, mainH: 1.9, spread: 1.25, dotsPerPad: 4, groundDots: true, anchorsKind: 'maple',
    });
  }

  /* ---------------- Willows ---------------- */
  addWillow(state, -3.25, 13.35, 1.02, 501, { toward: [-0.15, -1] });
  addWillow(state, -9.25, 8.05, 0.95, 502, { toward: [0.55, -0.85] });
  addWillow(state, -11.35, 6.55, 0.78, 503, { toward: [0.9, 0.1] });
  addWillow(state, 7.7, 11.65, 0.72, 504, { toward: [0.25, 0.9] });

  /* ---------------- Bamboo groves ---------------- */
  addBambooGrove(state, 11.35, -6.35, 1.35, 30, 601, { maxH: 4.6 });
  addBambooGrove(state, 5.35, -6.75, 0.85, 16, 602, { maxH: 4.1 });
  addBambooGrove(state, -10.85, 4.75, 0.8, 18, 603, { maxH: 3.9 });
  addBambooGrove(state, -12.6, 12.0, 0.75, 14, 604, { maxH: 3.7 });
  addBambooGrove(state, -11.9, 11.6, 0.55, 9, 605, { maxH: 3.4 });
  addBambooGrove(state, -11.2, -0.6, 0.65, 12, 606, { maxH: 3.5 });

  /* ---------------- Rocks ---------------- */
  const rockGroup = new THREE.Group();
  rockGroup.name = 'rocks';
  group.add(rockGroup);
  const rockGeo = makeRockGeometry(5);
  const rockMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.94, metalness: 0.0, flatShading: true });
  const rockList = [];
  const rndR = mulberry32(8841);
  const addRock = (x, y, z, sx, sy, sz, color, rx = 0, ry = 0, rz = 0) => {
    rockList.push({ x, y, z, sx, sy, sz, color, rx, ry, rz });
  };
  const addGroundRock = (x, z, sx, sy, sz, color, sink = 0.24) => {
    const base = Math.max(terrainHeight(x, z), WATER_LEVEL - sy * 0.55);
    addRock(x, base + sy * (0.5 - sink), z, sx, sy, sz, color, (rndR() - 0.5) * 0.4, rndR() * TAU, (rndR() - 0.5) * 0.4);
  };

  // feature scholar-rock stacks
  const rockStacks = [
    { x: -10.95, z: 6.15, n: 5, h: 2.2, r: 0.62, seed: 71 },
    { x: -3.85, z: 11.78, n: 4, h: 1.65, r: 0.52, seed: 72 },
    { x: 10.15, z: 9.95, n: 3, h: 1.2, r: 0.42, seed: 73 },
    { x: -1.05, z: 12.15, n: 3, h: 0.95, r: 0.4, seed: 74 },
    { x: -11.8, z: 8.55, n: 3, h: 1.15, r: 0.4, seed: 75 },
  ];
  for (const st of rockStacks) {
    const rp = mulberry32(st.seed);
    const gy = terrainHeight(st.x, st.z);
    const stackH = st.h;
    for (let i = 0; i < st.n; i++) {
      const f = i / Math.max(1, st.n - 1);
      const w = lerp(st.r, st.r * 0.5, f) * (0.85 + rp() * 0.35);
      const sy = (stackH / st.n) * (1.7 + rp() * 0.45);
      const ox = (rp() - 0.5) * st.r * (0.9 - f * 0.4);
      const oz = (rp() - 0.5) * st.r * (0.9 - f * 0.4);
      const y = gy + 0.18 + f * (stackH - 0.35) + sy * 0.25;
      const color = i === 0 ? '#7d8574' : randPick(rp, ROCK_COLORS);
      addRock(st.x + ox, y, st.z + oz, w, sy, w * (0.75 + rp() * 0.35), color,
        (rp() - 0.5) * 0.34, rp() * TAU, (rp() - 0.5) * 0.34);
    }
    // small satellites
    for (let k = 0; k < 2; k++) {
      const a = rp() * TAU, rr = st.r * (0.9 + rp() * 0.5);
      addGroundRock(st.x + Math.cos(a) * rr, st.z + Math.sin(a) * rr, 0.2 + rp() * 0.2, 0.18 + rp() * 0.18, 0.22 + rp() * 0.2, randPick(rp, ROCK_COLORS), 0.3);
    }
  }

  // waterline boulders (semi-submerged)
  {
    const rp = mulberry32(8842);
    let placed = 0, guard = 0;
    while (placed < 34 && guard++ < 2600) {
      const a = rp() * TAU;
      const r = 3.5 + Math.sqrt(rp()) * 12.6;
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      const s = waterSDF(x, z);
      if (s < -0.38 || s > 0.1) continue;
      if (pathClearance(x, z) < 0.18) continue;
      if (x > 4.2 && x < 6.4 && z > 0.7 && z < 5.5) continue;
      if (x > 4.0 && x < 6.5 && z > 10.0 && z < 15.1) continue;
      if (Math.hypot(x - PLACES.waterfallTop.x, z - PLACES.waterfallTop.z) < 2.6) continue;
      const sx = 0.2 + rp() * 0.42;
      const sy = 0.18 + rp() * 0.3;
      addRock(x, Math.max(terrainHeight(x, z), WATER_LEVEL - sy * 0.45) + sy * 0.32, z, sx, sy, sx * (0.75 + rp() * 0.5),
        rp() > 0.55 ? '#6d7d68' : randPick(rp, ROCK_COLORS), (rp() - 0.5) * 0.3, rp() * TAU, (rp() - 0.5) * 0.3);
      placed++;
    }
  }
  // scattered land boulders
  {
    const rp = mulberry32(8843);
    let placed = 0, guard = 0;
    while (placed < 26 && guard++ < 2000) {
      const a = rp() * TAU;
      const r = 3 + Math.sqrt(rp()) * 13.2;
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (waterSDF(x, z) > -0.75 || pathClearance(x, z) < 0.35) continue;
      if (Math.hypot(x - PLACES.pagoda.x, z - PLACES.pagoda.z) < 4.2) continue;
      if (Math.hypot(x - PLACES.garden.x, z - PLACES.garden.z) < 3.0) continue;
      if (Math.hypot(x - PLACES.hall.x, z - PLACES.hall.z) < 3.0) continue;
      if (x > 6.4 && x < 11.2 && z > -4.4 && z < -0.7) continue;
      if (Math.abs(x - 1.4) < 2.4 && Math.abs(z - 15.45) < 1.0) continue;
      const sx = 0.16 + rp() * 0.3;
      const sy = 0.14 + rp() * 0.22;
      addGroundRock(x, z, sx, sy, sx * (0.75 + rp() * 0.5), rp() > 0.7 ? '#75816c' : randPick(rp, ROCK_COLORS), 0.3);
      placed++;
    }
  }
  // cluster of small stepping stones / pebbles along the pond shore
  {
    const rp = mulberry32(8844);
    for (let i = 0; i < 40 && rockList.length < 160; i++) {
      const a = rp() * TAU;
      const r = 3 + rp() * 12;
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      const s = waterSDF(x, z);
      if (s < 0.0 || s > 0.55) continue;
      if (pathClearance(x, z) < 0.2) continue;
      const sx = 0.1 + rp() * 0.12, sy = 0.07 + rp() * 0.08;
      addRock(x, WATER_LEVEL - sy * 0.2, z, sx, sy, sx * (0.8 + rp() * 0.4), randPick(rp, ['#8e9188', '#a3a092', '#7b827a', '#b0aa9a']),
        0, rp() * TAU, 0);
    }
  }

  const rockInst = new THREE.InstancedMesh(rockGeo, rockMat, rockList.length);
  rockList.forEach((r, i) => {
    _dummy.position.set(r.x, r.y, r.z);
    _dummy.rotation.set(r.rx, r.ry, r.rz);
    _dummy.scale.set(r.sx, r.sy, r.sz);
    _dummy.updateMatrix();
    rockInst.setMatrixAt(i, _dummy.matrix);
    rockInst.setColorAt(i, new THREE.Color(r.color));
  });
  rockInst.instanceMatrix.needsUpdate = true;
  rockInst.instanceColor.needsUpdate = true;
  rockInst.castShadow = true;
  rockInst.receiveShadow = true;
  rockInst.frustumCulled = false;
  rockInst.name = 'rocks-instanced';
  rockGroup.add(rockInst);

  /* ---------------- Vines on walls ---------------- */
  // courtyard: world centre (8.8, 2.85, -2.5); walls at local x ±2.1, z -1.6 .. 1.6
  const cy = PLACES.courtyard.y;
  addVinePatch(state, { cx: 6.68, baseY: cy, cz: -3.65, nx: -1, nz: 0, len: 0.95, count: 22, seed: 701 });
  addVinePatch(state, { cx: 6.68, baseY: cy, cz: -3.45, nx: 0, nz: -1, len: 1.0, count: 16, seed: 702 });
  addVinePatch(state, { cx: 10.92, baseY: cy, cz: -2.65, nx: 1, nz: 0, len: 1.5, count: 30, seed: 703 });
  addVinePatch(state, { cx: 10.92, baseY: cy, cz: -1.35, nx: 0, nz: 1, len: 0.95, count: 18, seed: 704 });
  addVinePatch(state, { cx: 7.15, baseY: cy, cz: -0.82, nx: 0, nz: 1, len: 0.85, count: 18, seed: 705 });
  addVinePatch(state, { cx: 10.35, baseY: cy, cz: -0.82, nx: 0, nz: 1, len: 0.95, count: 22, seed: 706 });
  addVinePatch(state, { cx: 7.85, baseY: cy + 0.55, cz: -1.5, nx: 0, nz: 1, len: 0.6, count: 10, seed: 707 });
  // moon gate wall: world x≈9.5/9.74, z 7.1..9.7, base 1.15
  const gy = PLACES.moonGate.y;
  addVinePatch(state, { cx: 9.74, baseY: gy, cz: 7.48, nx: 1, nz: 0, len: 0.6, count: 18, seed: 711 });
  addVinePatch(state, { cx: 9.74, baseY: gy, cz: 9.32, nx: 1, nz: 0, len: 0.6, count: 18, seed: 712 });
  addVinePatch(state, { cx: 9.5, baseY: gy, cz: 7.5, nx: -1, nz: 0, len: 0.55, count: 16, seed: 713 });
  addVinePatch(state, { cx: 9.5, baseY: gy, cz: 9.3, nx: -1, nz: 0, len: 0.55, count: 16, seed: 714 });
  // low shrubs along path edge & hall base
  addVinePatch(state, { cx: -11.95, baseY: terrainHeight(-11.95, 9.85), cz: 9.85, nx: -0.6, nz: 0.8, len: 1.6, count: 22, seed: 721, ground: true });
  addVinePatch(state, { cx: -8.6, baseY: terrainHeight(-8.6, 12.75), cz: 12.75, nx: 0.5, nz: 0.8, len: 1.2, count: 18, seed: 722, ground: true });
  addVinePatch(state, { cx: 2.75, baseY: terrainHeight(2.75, 15.25), cz: 15.25, nx: 0.6, nz: 0.7, len: 1.1, count: 16, seed: 723, ground: true });
  addVinePatch(state, { cx: 11.4, baseY: terrainHeight(11.4, -0.2), cz: -0.2, nx: 0.5, nz: 0.8, len: 1.4, count: 20, seed: 724, ground: true });
  // Include the vine patches in the foliage batch and build once
  state.pads.build(mats, geos, group);

  /* ---------------- Stone lanterns ---------------- */
  const stoneLanternSpots = [
    [-2.7, 14.45, 0.95], [2.85, 14.55, 0.9], [-10.85, 6.55, 0.95],
    [10.25, -0.35, 0.92], [-6.85, 12.25, 1.0], [2.95, 13.25, 0.88],
  ];
  for (const [x, z, s] of stoneLanternSpots) {
    const lantern = createStoneLantern(ctx, s);
    lantern.position.set(x, terrainHeight(x, z) - 0.03, z);
    lantern.rotation.y = (x * 13.7 + z * 7.1) % TAU;
    group.add(lantern);
  }

  /* ---------------- Lotus pond ---------------- */
  const lotus = buildLotus(scene, ctx, state);

  /* ---------------- Update ---------------- */
  // (stone lantern windows share mats.window and glow automatically)
  return {
    group,
    anchors: state.anchors,
    lotus,
    update(time, dt, atmoState) {
      lotus.update(time, atmoState);
    },
  };
}
