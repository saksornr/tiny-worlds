// Procedural Chinese architecture: sweeping roofs with upturned eaves, the
// three-storey Nanbei Pavilion, a pagoda, pavilions, bridges, garden walls
// with a moon gate, a ceremonial archway and a white-walled water town.
import * as THREE from 'three';
import { GeoBag, mat, lerp, clamp, rng, polyDist, smoothstep } from './util.js';
import {
  HERO, PLAZA, PAGODA, ISLAND, GARDEN, BRIDGES, ZIGZAG, DOCK, RIVER, riverHalfWidth, TOWN_T,
  TOWN_HOUSE_E, TOWN_HOUSE_W, NODES, POND, SUMMIT_PAVILION, PEAKS, GO_SPOT, TEA_TABLE, TERRACES,
} from './layout.js';
import { getH, addDeck, groundY } from './terrain.js';
import { distToPaths, occupy, isFree } from './paths.js';

export const C = {
  red: 0x9a2618, redDeep: 0x6a1710, white: 0xeeeae0, stone: 0x8e8980, stoneLt: 0xb8b0a2, marble: 0xdcd6ca,
  tile: 0x33373c, tileDk: 0x26292d, glaze: 0x1d5b55, gold: 0xd9a63c, wood: 0x5c3420, woodDk: 0x3a2116,
  paper: 0xf4d9a2, teal: 0x2a7a82, blue: 0x2a4f86, green: 0x3f7f45, lantern: 0xff5a24, cloth1: 0xb8362a,
  cloth2: 0x2f5d8a, cloth3: 0xd9a03a, cloth4: 0x3f7a52,
};

const _M = new THREE.Matrix4();
const P = (M, x = 0, y = 0, z = 0, ry = 0, sx = 1, sy = sx, sz = sx, rx = 0, rz = 0) => M.clone().multiply(mat(x, y, z, rx, ry, rz, sx, sy, sz));
const boxG = (w, h, d) => new THREE.BoxGeometry(w, h, d).translate(0, h / 2, 0);
function addBox(bag, M, w, h, d, x, y, z, color, ry = 0, opts = {}) {
  bag.add(boxG(w, h, d), color, { ...opts, matrix: P(M, x, y, z, ry) });
}
function addCyl(bag, M, rt, rb, h, x, y, z, color, seg = 8, opts = {}) {
  bag.add(new THREE.CylinderGeometry(rt, rb, h, seg).translate(0, h / 2, 0), color, { ...opts, matrix: P(M, x, y, z) });
}

// ---------------------------------------------------------------- roofs
// A roof is lofted from an eave polygon up to a ridge (a line or a point).
// Concave profile, corrugated tiles, and corners that lift and fly outward.
export function roofGeo({ eave, ridge, h, vmax = 1, up = 0.45, push = 0.35, segU = 14, segV = 7, tile = 0.17, amp = 0.035, prof = 1.7, thick = 0.1 }) {
  const n = eave.length;
  let cx = 0, cz = 0; for (const e of eave) { cx += e[0] / n; cz += e[1] / n; }
  const out = eave.map(([x, z]) => { const l = Math.hypot(x - cx, z - cz) || 1; return [(x - cx) / l, (z - cz) / l]; });
  const surf = [], fascia = [], seams = [], tips = [];
  const Pt = (i, u, v) => {
    const a = eave[i], b = eave[(i + 1) % n], ta = ridge[i], tb = ridge[(i + 1) % n];
    let x = lerp(lerp(a[0], b[0], u), lerp(ta[0], tb[0], u), v);
    let z = lerp(lerp(a[1], b[1], u), lerp(ta[1], tb[1], u), v);
    const c0 = Math.max(0, 1 - u / 0.3) ** 2, c1 = Math.max(0, 1 - (1 - u) / 0.3) ** 2;
    const fall = (1 - v) ** 2.2;
    const d0 = out[i], d1 = out[(i + 1) % n];
    x += (d0[0] * c0 + d1[0] * c1) * push * fall;
    z += (d0[1] * c0 + d1[1] * c1) * push * fall;
    const nt = Math.max(2, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / tile));
    const y = h * Math.pow(v, prof) + up * (c0 + c1) * fall + amp * Math.abs(Math.sin(Math.PI * u * nt)) * (1 - 0.6 * v);
    return [x, y, z];
  };
  for (let i = 0; i < n; i++) {
    const a = eave[i], b = eave[(i + 1) % n];
    const nt = Math.max(2, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / tile));
    const SU = Math.max(segU, nt * 2);
    const pos = [], idx = [];
    for (let vi = 0; vi <= segV; vi++) for (let ui = 0; ui <= SU; ui++) pos.push(...Pt(i, ui / SU, (vi / segV) * vmax));
    for (let vi = 0; vi < segV; vi++) for (let ui = 0; ui < SU; ui++) {
      const p0 = vi * (SU + 1) + ui, p1 = p0 + 1, p2 = p0 + SU + 1, p3 = p2 + 1;
      idx.push(p0, p1, p2, p1, p3, p2);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    // Make sure the surface faces up.
    const A = new THREE.Vector3(...pos.slice(0, 3)), B = new THREE.Vector3(...pos.slice(3, 6)), Cc = new THREE.Vector3(...pos.slice((SU + 1) * 3, (SU + 1) * 3 + 3));
    const nrm = new THREE.Vector3().subVectors(B, A).cross(new THREE.Vector3().subVectors(Cc, A));
    if (nrm.y < 0) { const ii = g.index.array; for (let k = 0; k < ii.length; k += 3) { const t = ii[k]; ii[k] = ii[k + 1]; ii[k + 1] = t; } }
    g.computeVertexNormals();
    surf.push(g);
    // Fascia board along the eave edge.
    const fp = [], fi = [];
    for (let ui = 0; ui <= SU; ui++) { const p = Pt(i, ui / SU, 0); p[1] -= Math.abs(Math.sin(Math.PI * (ui / SU) * nt)) * amp; fp.push(...p, p[0], p[1] - thick, p[2]); }
    for (let ui = 0; ui < SU; ui++) { const k = ui * 2; fi.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.Float32BufferAttribute(fp, 3)); fg.setIndex(fi); fg.computeVertexNormals();
    fascia.push(fg);
    // Hip ridge along the seam at this corner.
    const sp = [];
    for (let k = 0; k <= 10; k++) { const p = Pt(i, 0, (k / 10) * vmax); sp.push(new THREE.Vector3(p[0], p[1] + 0.03, p[2])); }
    seams.push(sp);
    tips.push({ p: Pt(i, 0, 0), dir: out[i] });
  }
  return { surf, fascia, seams, tips };
}

function addRoof(bag, M, spec, color, ridgeColor = C.tileDk, opts = {}) {
  const r = roofGeo(spec);
  const sw = spec.sway || 0;
  for (const g of r.surf) bag.add(g, color, { matrix: M, sway: sw });
  for (const g of r.fascia) bag.add(g, ridgeColor, { matrix: M });
  const rr = spec.ridgeR || 0.045;
  for (const s of r.seams) bag.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(s), 10, rr, 5), ridgeColor, { matrix: M });
  // Little upturned horns at every corner.
  for (const t of r.tips) {
    const g = new THREE.ConeGeometry(rr * 1.3, 0.32, 5).translate(0, 0.16, 0);
    const ang = Math.atan2(t.dir[0], t.dir[1]);
    bag.add(g, opts.tipColor || ridgeColor, { matrix: P(M, t.p[0], t.p[1], t.p[2], ang, 1, 1, 1, 0.75) });
  }
  return r;
}

export function hipRoof(bag, M, { W, D, h, y0 = 0, vmax = 1, up = 0.5, push = 0.4, color = C.tile, ridgeColor = C.tileDk, ornament = C.gold, ridgeR }) {
  const R = Math.max(0.05, W - D * 0.85);
  const eave = [[-W, -D], [W, -D], [W, D], [-W, D]];
  const ridge = [[-R, 0], [R, 0], [R, 0], [-R, 0]];
  const Mm = P(M, 0, y0, 0);
  addRoof(bag, Mm, { eave, ridge, h, vmax, up, push, ridgeR }, color, ridgeColor);
  if (vmax >= 0.999) {
    addBox(bag, Mm, R * 2 + 0.3, 0.2, 0.16, 0, h - 0.04, 0, ridgeColor);
    // Ridge-end ornaments (chiwen), curling upward.
    for (const s of [-1, 1]) {
      const g = new THREE.TorusGeometry(0.16, 0.055, 6, 10, Math.PI * 1.3);
      bag.add(g, ornament, { matrix: P(Mm, s * (R + 0.12), h + 0.2, 0, s > 0 ? 0 : Math.PI, 1, 1, 1, 0, -0.6) });
    }
    // A small pearl on the ridge centre.
    bag.add(new THREE.SphereGeometry(0.11, 10, 8), ornament, { matrix: P(Mm, 0, h + 0.2, 0) });
  }
}

export function polyRoof(bag, M, { n, r, h, y0 = 0, rot = 0, vmax = 1, up = 0.45, push = 0.35, color = C.tile, ridgeColor = C.tileDk, finial = C.gold, finialScale = 1 }) {
  const eave = [], ridge = [];
  for (let i = 0; i < n; i++) { const a = rot + (i / n) * Math.PI * 2; eave.push([Math.cos(a) * r, Math.sin(a) * r]); ridge.push([0, 0]); }
  const Mm = P(M, 0, y0, 0);
  addRoof(bag, Mm, { eave, ridge, h, vmax, up, push }, color, ridgeColor);
  if (vmax >= 0.999 && finial) {
    const s = finialScale;
    addCyl(bag, Mm, 0.06 * s, 0.12 * s, 0.14 * s, 0, h - 0.05, 0, finial, 8);
    bag.add(new THREE.SphereGeometry(0.13 * s, 10, 8), finial, { matrix: P(Mm, 0, h + 0.18 * s, 0) });
    bag.add(new THREE.SphereGeometry(0.09 * s, 10, 8), finial, { matrix: P(Mm, 0, h + 0.36 * s, 0) });
    bag.add(new THREE.ConeGeometry(0.04 * s, 0.25 * s, 6).translate(0, 0.12 * s, 0), finial, { matrix: P(Mm, 0, h + 0.42 * s, 0) });
  }
}

// Simple curved gable roof for houses; ridge runs along x.
function gableRoof(bag, M, { W, D, h, over = 0.35, color = C.tile, ridgeColor = C.tileDk, endLift = 0.0 }) {
  for (const s of [1, -1]) {
    const SU = 40, SV = 6, pos = [], idx = [];
    const nt = Math.round((W * 2) / 0.17);
    for (let vi = 0; vi <= SV; vi++) for (let ui = 0; ui <= SU; ui++) {
      const u = ui / SU, v = vi / SV;
      const x = lerp(-W, W, u);
      const z = s * (D + over) * (1 - v);
      const lift = endLift * (Math.max(0, 1 - u / 0.15) ** 2 + Math.max(0, 1 - (1 - u) / 0.15) ** 2) * (1 - v);
      const y = h * Math.pow(v, 1.35) + 0.03 * Math.abs(Math.sin(Math.PI * u * nt)) + lift;
      pos.push(x, y, z);
    }
    for (let vi = 0; vi < SV; vi++) for (let ui = 0; ui < SU; ui++) {
      const a = vi * (SU + 1) + ui, b = a + 1, c = a + SU + 1, d = c + 1;
      if (s > 0) idx.push(a, b, c, b, d, c); else idx.push(a, c, b, b, c, d);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    bag.add(g, color, { matrix: M });
    addBox(bag, M, W * 2, 0.07, 0.07, 0, -0.06, s * (D + over), ridgeColor);
  }
  addBox(bag, M, W * 2 + 0.1, 0.14, 0.14, 0, h - 0.05, 0, ridgeColor);
  for (const sx of [-1, 1]) addBox(bag, M, 0.1, 0.12, 0.12, sx * (W + 0.02), h + 0.06, 0, ridgeColor, 0, {});
}

// ---------------------------------------------------------------- details
function latticeWindow(bag, M, w, h, { frame = C.woodDk, paper = C.paper, bars = 3, glow = 1 } = {}) {
  bag.add(new THREE.PlaneGeometry(w, h), paper, { matrix: M, glow: glow * 0.4 });
  const t = 0.045, d = 0.04;
  bag.add(new THREE.BoxGeometry(w + t, t, d), frame, { matrix: P(M, 0, h / 2, d / 2) });
  bag.add(new THREE.BoxGeometry(w + t, t, d), frame, { matrix: P(M, 0, -h / 2, d / 2) });
  bag.add(new THREE.BoxGeometry(t, h, d), frame, { matrix: P(M, -w / 2, 0, d / 2) });
  bag.add(new THREE.BoxGeometry(t, h, d), frame, { matrix: P(M, w / 2, 0, d / 2) });
  for (let i = 1; i <= bars; i++) {
    bag.add(new THREE.BoxGeometry(0.018, h, 0.02), frame, { matrix: P(M, -w / 2 + (w * i) / (bars + 1), 0, 0.012) });
    bag.add(new THREE.BoxGeometry(w, 0.018, 0.02), frame, { matrix: P(M, 0, -h / 2 + (h * i) / (bars + 1), 0.012) });
  }
}

export function lantern(bag, M, x, y, z, s = 1, color = C.lantern) {
  const body = new THREE.SphereGeometry(0.13, 12, 9);
  bag.add(body, color, { matrix: P(M, x, y, z, 0, s, s * 1.15, s), glow: 1 });
  addCyl(bag, M, 0.06 * s, 0.07 * s, 0.04 * s, x, y + 0.13 * s, z, C.gold, 8);
  addCyl(bag, M, 0.07 * s, 0.06 * s, 0.04 * s, x, y - 0.17 * s, z, C.gold, 8);
  bag.add(new THREE.CylinderGeometry(0.004 * s, 0.004 * s, 0.25 * s, 3).translate(0, 0.12 * s, 0), C.woodDk, { matrix: P(M, x, y + 0.15 * s, z) });
  bag.add(new THREE.ConeGeometry(0.035 * s, 0.14 * s, 5).translate(0, -0.07 * s, 0), C.cloth3, { matrix: P(M, x, y - 0.19 * s, z), sway: 0.02 });
}

function stoneLantern(bag, x, z, s = 1) {
  const y = getH(x, z);
  const M = mat(x, y, z, 0, (x * 7 + z) % 3, 0, s);
  addBox(bag, M, 0.34, 0.1, 0.34, 0, 0, 0, C.stone);
  addCyl(bag, M, 0.06, 0.08, 0.42, 0, 0.1, 0, C.stone, 6);
  addBox(bag, M, 0.3, 0.06, 0.3, 0, 0.52, 0, C.stone);
  addBox(bag, M, 0.2, 0.18, 0.2, 0, 0.58, 0, 0xffd38a, 0, { glow: 1 });
  for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) addBox(bag, M, 0.04, 0.18, 0.04, a * 0.1, 0.58, b * 0.1, C.stone);
  bag.add(new THREE.ConeGeometry(0.26, 0.18, 4).translate(0, 0.09, 0), C.stone, { matrix: P(M, 0, 0.76, 0, Math.PI / 4) });
  bag.add(new THREE.SphereGeometry(0.04, 6, 5), C.stone, { matrix: P(M, 0, 0.96, 0) });
  occupy(x, z, 0.35 * s);
}

function columnRing(bag, M, xs, zs, y0, h, r = 0.11, color = C.red) {
  const pts = [];
  for (const x of xs) for (const z of [zs[0], zs[zs.length - 1]]) pts.push([x, z]);
  for (const z of zs.slice(1, -1)) for (const x of [xs[0], xs[xs.length - 1]]) pts.push([x, z]);
  for (const [x, z] of pts) {
    addCyl(bag, M, r * 1.5, r * 1.6, 0.1, x, y0, z, C.stoneLt, 8);
    addCyl(bag, M, r, r, h, x, y0 + 0.1, z, color, 8);
  }
}

function beamRing(bag, M, W, D, y, h = 0.2) {
  addBox(bag, M, W * 2 + 0.2, h, 0.14, 0, y, D, C.teal);
  addBox(bag, M, W * 2 + 0.2, h, 0.14, 0, y, -D, C.teal);
  addBox(bag, M, 0.14, h, D * 2 + 0.2, W, y, 0, C.teal);
  addBox(bag, M, 0.14, h, D * 2 + 0.2, -W, y, 0, C.teal);
  addBox(bag, M, W * 2 + 0.22, 0.04, 0.16, 0, y + h * 0.45, D, C.gold);
  addBox(bag, M, W * 2 + 0.22, 0.04, 0.16, 0, y + h * 0.45, -D, C.gold);
  addBox(bag, M, 0.16, 0.04, D * 2 + 0.22, W, y + h * 0.45, 0, C.gold);
  addBox(bag, M, 0.16, 0.04, D * 2 + 0.22, -W, y + h * 0.45, 0, C.gold);
  // Dougong brackets: a row of small painted blocks.
  const cols = [C.green, C.blue, C.gold];
  let k = 0;
  const step = 0.3;
  for (let x = -W; x <= W + 1e-3; x += step) for (const z of [D, -D]) addBox(bag, M, 0.13, 0.12, 0.2, x, y + h, z + Math.sign(z) * 0.04, cols[k++ % 3]);
  for (let z = -D + step; z <= D - step + 1e-3; z += step) for (const x of [W, -W]) addBox(bag, M, 0.2, 0.12, 0.13, x + Math.sign(x) * 0.04, y + h, z, cols[k++ % 3]);
}

function railing(bag, M, pts, y, h = 0.4, { post = C.red, rail = C.red, spacing = 0.45, skip = null, postW = 0.06 } = {}) {
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, az] = pts[i], [bx, bz] = pts[i + 1];
    const len = Math.hypot(bx - ax, bz - az), ang = Math.atan2(bx - ax, bz - az);
    const n = Math.max(1, Math.round(len / spacing));
    for (let k = 0; k <= n; k++) {
      const t = k / n, x = lerp(ax, bx, t), z = lerp(az, bz, t);
      if (skip && skip(x, z)) continue;
      addBox(bag, M, postW, h + 0.06, postW, x, y, z, post);
      if (k < n) {
        const t2 = (k + 0.5) / n, mx = lerp(ax, bx, t2), mz = lerp(az, bz, t2);
        if (skip && skip(mx, mz)) continue;
        addBox(bag, M, 0.035, 0.04, len / n, mx, y + h - 0.04, mz, rail, ang);
        addBox(bag, M, 0.025, 0.025, len / n, mx, y + h * 0.35, mz, rail, ang);
      }
    }
  }
}
const rectPts = (W, D) => [[-W, -D], [W, -D], [W, D], [-W, D], [-W, -D]];

function wallWithWindows(bag, M, W, D, y0, h, { color = C.red, front = 4, side = 2, back = 3, ww = 0.55, wh = 0.7, wy = null, doors = false } = {}) {
  addBox(bag, M, W * 2, h, D * 2, 0, y0, 0, color);
  const cy = wy ?? y0 + h * 0.55;
  const place = (count, len, fn) => { for (let i = 0; i < count; i++) fn(-len + (len * 2 * (i + 0.5)) / count); };
  if (doors) place(front, W, (x) => latticeWindow(bag, P(M, x, y0 + 0.72, D + 0.012), (W * 2) / front - 0.18, 1.35, { bars: 4 }));
  else place(front, W, (x) => latticeWindow(bag, P(M, x, cy, D + 0.012), ww, wh));
  place(back, W, (x) => latticeWindow(bag, P(M, x, cy, -D - 0.012, Math.PI), ww, wh));
  place(side, D, (z) => { latticeWindow(bag, P(M, W + 0.012, cy, z, Math.PI / 2), ww, wh); latticeWindow(bag, P(M, -W - 0.012, cy, z, -Math.PI / 2), ww, wh); });
}

// ---------------------------------------------------------------- plaque texture
export function plaqueTexture(text, vertical = true) {
  const w = vertical ? 128 : 384, h = vertical ? 384 : 128;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  const draw = () => {
    g.fillStyle = '#16264a'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#d9a63c'; g.lineWidth = 10; g.strokeRect(8, 8, w - 16, h - 16);
    g.lineWidth = 3; g.strokeRect(20, 20, w - 40, h - 40);
    g.fillStyle = '#f0c45a';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    const font = '"Ma Shan Zheng","STKaiti","KaiTi","Kaiti SC","Noto Serif CJK SC","Songti SC",serif';
    const chars = [...text];
    if (vertical) {
      g.font = `${Math.floor(w * 0.66)}px ${font}`;
      chars.forEach((ch, i) => g.fillText(ch, w / 2, 40 + ((h - 80) * (i + 0.5)) / chars.length));
    } else {
      g.font = `${Math.floor(h * 0.62)}px ${font}`;
      chars.forEach((ch, i) => g.fillText(ch, 40 + ((w - 80) * (i + 0.5)) / chars.length, h / 2 + 4));
    }
  };
  draw();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (document.fonts?.load) document.fonts.load('40px "Ma Shan Zheng"', text).then(() => { draw(); t.needsUpdate = true; }).catch(() => {});
  return t;
}

// ================================================================ landmarks
export function buildArchitecture(scene) {
  const bag = new GeoBag();      // general opaque, single-sided
  const roofs = new GeoBag();    // roofs (double sided)
  const glaze = new GeoBag();    // glazed teal roofs (double sided, glossy)
  const lights = [];             // positions for real point lights / water glints
  const extras = { plaques: [], decorations: {} };

  buildHero(bag, glaze, lights, extras);
  buildPagoda(bag, roofs, lights);
  buildLakePavilion(bag, roofs, lights);
  buildGarden(bag, roofs, lights);
  buildPaifang(bag, roofs);
  buildBridges(bag, lights);
  buildZigzagAndDock(bag);
  buildTown(bag, roofs, lights, extras);
  buildMarket(bag, roofs);
  buildSummitPavilion(bag, roofs);
  buildFarmhouse(bag, roofs);
  buildSmallThings(bag);

  return { bag, roofs, glaze, lights, extras };
}

// ---------------------------------------------------------------- 南北阁
function buildHero(bag, glaze, lights, extras) {
  const y0 = 0.95;
  const M = mat(HERO.x, y0, HERO.z);
  const T = HERO.top - y0; // terrace height
  addBox(bag, M, HERO.hx * 2, T - 0.1, HERO.hz * 2, 0, 0, 0, C.stone);
  addBox(bag, M, HERO.hx * 2 + 0.16, 0.12, HERO.hz * 2 + 0.16, 0, T - 0.12, 0, C.marble);
  addBox(bag, M, HERO.hx * 2 + 0.1, 0.2, HERO.hz * 2 + 0.1, 0, 0, 0, C.stoneLt);
  // Front stairs.
  const steps = 7;
  for (let k = 0; k < steps; k++) {
    const top = (T * (k + 1)) / steps;
    const depth = 1.5 * (1 - k / steps);
    addBox(bag, M, 2.4, top, depth, 0, 0, HERO.hz + depth / 2, k % 2 ? C.stoneLt : C.marble);
  }
  addBox(bag, M, 0.25, T + 0.1, 1.6, -1.32, 0, HERO.hz + 0.75, C.marble);
  addBox(bag, M, 0.25, T + 0.1, 1.6, 1.32, 0, HERO.hz + 0.75, C.marble);
  // White marble balustrade, open at the stairs.
  railing(bag, M, rectPts(HERO.hx - 0.12, HERO.hz - 0.12), T, 0.38, { post: C.marble, rail: C.marble, spacing: 0.55, postW: 0.09, skip: (x, z) => z > HERO.hz - 0.3 && Math.abs(x) < 1.35 });
  addDeck((x, z) => {
    const lx = x - HERO.x, lz = z - HERO.z;
    if (Math.abs(lx) < HERO.hx && Math.abs(lz) < HERO.hz) return HERO.top + 0.02;
    if (Math.abs(lx) < 1.15 && lz >= HERO.hz && lz < HERO.hz + 1.5) return y0 + T * (1 - (lz - HERO.hz) / 1.5) + 0.03;
    return null;
  });
  occupy(HERO.x, HERO.z, 5.2);

  const F = T + 0.12; // floor 1 level relative to ground
  // ---- floor 1
  columnRing(bag, M, [-3, -1.5, 0, 1.5, 3], [-2.2, -0.73, 0.73, 2.2], F, 1.95, 0.12);
  wallWithWindows(bag, M, 2.55, 1.75, F, 2.0, { doors: true, front: 4, side: 2, back: 3 });
  beamRing(bag, M, 3.0, 2.2, F + 2.0);
  // Vertical plaque above the doors: 南北阁
  extras.plaques.push({ text: '南北阁', pos: new THREE.Vector3(HERO.x, y0 + F + 2.05 + 0.4, HERO.z + 1.75 + 0.09), w: 0.42, h: 0.95 });
  addBox(bag, M, 0.52, 1.05, 0.05, 0, F + 1.92, 1.77, C.gold);
  // Lanterns along the front beam.
  for (const x of [-2.25, -0.75, 0.75, 2.25]) lantern(bag, M, x, F + 1.62, 2.3, 1.15);
  for (const [x, z] of [[-3.0, -2.2], [3.0, -2.2]]) lantern(bag, M, x, F + 1.62, z - 0.05, 1.0);
  const r1y = F + 2.32;
  hipRoof(glaze, M, { W: 3.75, D: 2.95, h: 2.6, y0: r1y, vmax: 0.42, up: 0.55, push: 0.45, color: C.glaze, ridgeColor: 0x16403c });
  // ---- floor 2
  const F2 = r1y + 2.6 * Math.pow(0.42, 1.7) - 0.05;
  addBox(bag, M, 5.8, 0.12, 4.2, 0, F2 - 0.1, 0, C.woodDk);
  railing(bag, M, rectPts(2.8, 1.98), F2, 0.36, { spacing: 0.4 });
  columnRing(bag, M, [-2.45, -1.2, 0, 1.2, 2.45], [-1.7, 0, 1.7], F2, 1.55, 0.1);
  wallWithWindows(bag, M, 2.2, 1.45, F2, 1.6, { front: 4, side: 3, back: 4, ww: 0.6, wh: 0.85 });
  beamRing(bag, M, 2.45, 1.7, F2 + 1.6, 0.18);
  for (const [x, z] of [[-2.7, 1.95], [2.7, 1.95], [-2.7, -1.95], [2.7, -1.95]]) lantern(bag, M, x, F2 + 1.3, z, 0.95);
  const r2y = F2 + 1.9;
  hipRoof(glaze, M, { W: 3.2, D: 2.5, h: 2.2, y0: r2y, vmax: 0.42, up: 0.5, push: 0.42, color: C.glaze, ridgeColor: 0x16403c });
  // ---- floor 3
  const F3 = r2y + 2.2 * Math.pow(0.42, 1.7) - 0.05;
  addBox(bag, M, 4.2, 0.1, 3.2, 0, F3 - 0.08, 0, C.woodDk);
  railing(bag, M, rectPts(2.0, 1.5), F3, 0.32, { spacing: 0.38 });
  columnRing(bag, M, [-1.75, 0, 1.75], [-1.25, 1.25], F3, 1.35, 0.09);
  wallWithWindows(bag, M, 1.55, 1.05, F3, 1.4, { front: 3, side: 2, back: 3, ww: 0.55, wh: 0.75 });
  beamRing(bag, M, 1.75, 1.25, F3 + 1.4, 0.16);
  const r3y = F3 + 1.68;
  hipRoof(glaze, M, { W: 2.75, D: 2.15, h: 2.1, y0: r3y, up: 0.55, push: 0.45, color: C.glaze, ridgeColor: C.gold, ornament: C.gold, ridgeR: 0.055 });
  lights.push({ pos: new THREE.Vector3(HERO.x, y0 + F + 1.5, HERO.z + 3.2), color: 0xff8a3a, power: 1.0 });
  // Bronze incense burner (ding) in front of the stairs.
  const D = mat(HERO.x, y0, HERO.z + HERO.hz + 3.0);
  addCyl(bag, D, 0.32, 0.25, 0.32, 0, 0.18, 0, 0x6b5a38, 12);
  for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2; addCyl(bag, D, 0.04, 0.05, 0.2, Math.cos(a) * 0.22, 0, Math.sin(a) * 0.22, 0x5a4a2e, 6); }
  for (const s of [-1, 1]) bag.add(new THREE.TorusGeometry(0.08, 0.02, 5, 10, Math.PI), 0x6b5a38, { matrix: P(D, s * 0.25, 0.5, 0, Math.PI / 2) });
  extras.incense = new THREE.Vector3(HERO.x, y0 + 0.55, HERO.z + HERO.hz + 3.0);
  occupy(HERO.x, HERO.z + HERO.hz + 3.0, 0.5);
}

// ---------------------------------------------------------------- 塔
function buildPagoda(bag, roofs, lights) {
  const M = mat(PAGODA.x, PAGODA.top, PAGODA.z, 0, Math.PI / 8, 0);
  addCyl(bag, M, 2.0, 2.15, 0.45, 0, -0.1, 0, C.stone, 8);
  addCyl(bag, M, 1.75, 1.85, 0.2, 0, 0.35, 0, C.marble, 8);
  let y = 0.55;
  for (let k = 0; k < 7; k++) {
    const r = 1.4 - k * 0.12, hgt = k === 0 ? 1.45 : 0.95 - k * 0.03;
    addCyl(bag, M, r, r, hgt, 0, y, 0, 0xe6dcc6, 8);
    // Doors and windows on alternate faces.
    for (let f = 0; f < 8; f++) {
      const a = (f / 8) * Math.PI * 2 + Math.PI / 8;
      const ap = r * Math.cos(Math.PI / 8) + 0.01;
      const Mw = P(M, Math.sin(a) * ap, y + hgt * 0.48, Math.cos(a) * ap, a);
      if ((f + k) % 2 === 0) latticeWindow(bag, Mw, r * 0.42, hgt * (k === 0 ? 0.62 : 0.5), { frame: C.redDeep, bars: 2 });
      else addBox(bag, Mw, r * 0.38, hgt * 0.45, 0.03, 0, -hgt * 0.22, 0, C.redDeep);
    }
    // Painted band + brackets under each eave.
    addCyl(bag, M, r + 0.06, r + 0.06, 0.12, 0, y + hgt - 0.12, 0, C.teal, 8);
    addCyl(bag, M, r + 0.12, r + 0.1, 0.1, 0, y + hgt, 0, C.red, 8);
    const er = r + 0.85;
    polyRoof(roofs, M, { n: 8, r: er, h: 1.6, y0: y + hgt + 0.06, rot: 0, vmax: 0.36, up: 0.38, push: 0.3, color: C.tile, finial: null });
    // Tiny lanterns at each corner.
    if (k % 2 === 0) for (let f = 0; f < 8; f++) {
      const a = (f / 8) * Math.PI * 2;
      lantern(bag, M, Math.cos(a) * (er + 0.12), y + hgt - 0.12, Math.sin(a) * (er + 0.12), 0.6);
    }
    y += hgt + 1.6 * Math.pow(0.36, 1.7) + 0.02;
  }
  polyRoof(roofs, M, { n: 8, r: 1.25, h: 1.2, y0: y - 0.02, vmax: 1, up: 0.3, push: 0.25, color: C.tile, finial: null });
  // Spire with stacked rings.
  const top = y + 1.15;
  addCyl(bag, M, 0.05, 0.07, 1.8, 0, top, 0, C.gold, 8);
  for (let i = 0; i < 5; i++) bag.add(new THREE.TorusGeometry(0.16 - i * 0.02, 0.03, 6, 14), C.gold, { matrix: P(M, 0, top + 0.35 + i * 0.22, 0, 0, 1, 1, 1, Math.PI / 2) });
  bag.add(new THREE.SphereGeometry(0.12, 10, 8), C.gold, { matrix: P(M, 0, top + 1.6, 0) });
  bag.add(new THREE.SphereGeometry(0.08, 10, 8), C.gold, { matrix: P(M, 0, top + 1.8, 0) });
  occupy(PAGODA.x, PAGODA.z, 2.4);
  lights.push({ pos: new THREE.Vector3(PAGODA.x, PAGODA.top + 2.5, PAGODA.z + 1.5), color: 0xff7a30, power: 0.8 });
  // Temple bell frame beside the pagoda.
  const B = mat(PAGODA.x + 2.6, PAGODA.top, PAGODA.z + 0.6, 0, -0.5, 0);
  for (const s of [-0.55, 0.55]) addBox(bag, B, 0.1, 1.5, 0.1, s, 0, 0, C.red);
  addBox(bag, B, 1.4, 0.1, 0.14, 0, 1.5, 0, C.redDeep);
  hipRoof(roofs, B, { W: 0.9, D: 0.5, h: 0.45, y0: 1.58, up: 0.18, push: 0.12, color: C.tile, ornament: C.tileDk });
  bag.add(new THREE.CylinderGeometry(0.17, 0.26, 0.5, 14, 1, true).translate(0, -0.25, 0), 0x4e5a3a, { matrix: P(B, 0, 1.48, 0) });
  bag.add(new THREE.SphereGeometry(0.17, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), 0x4e5a3a, { matrix: P(B, 0, 1.47, 0) });
  occupy(PAGODA.x + 2.6, PAGODA.z + 0.6, 0.9);
}

// ---------------------------------------------------------------- 湖心亭
function buildLakePavilion(bag, roofs, lights) {
  const y0 = 0.86;
  const M = mat(ISLAND.x, y0, ISLAND.z, 0, Math.PI / 6, 0);
  addCyl(bag, M, 1.55, 1.7, 0.28, 0, -0.1, 0, 0x9d978a, 6);
  const R = 1.25;
  const pts = [];
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; pts.push([Math.cos(a) * R, Math.sin(a) * R]); }
  for (const [x, z] of pts) { addCyl(bag, M, 0.1, 0.11, 1.75, x, 0.18, z, C.red, 8); }
  // Curved "beauty's rest" benches between columns (skip the entrance).
  for (let i = 0; i < 6; i++) {
    if (i === 1) continue;
    const a = pts[i], b = pts[(i + 1) % 6];
    const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2, ang = Math.atan2(b[0] - a[0], b[1] - a[1]);
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    addBox(bag, M, 0.32, 0.06, len, mx * 0.95, 0.5, mz * 0.95, C.redDeep, ang);
    addBox(bag, M, 0.3, 0.3, len, mx * 0.95, 0.18, mz * 0.95, C.red, ang);
    for (let k = 1; k < 5; k++) { const t = k / 5; addBox(bag, M, 0.03, 0.4, 0.03, lerp(a[0], b[0], t) * 1.02, 0.56, lerp(a[1], b[1], t) * 1.02, C.redDeep); }
    addBox(bag, M, 0.05, 0.04, len, mx * 1.02, 0.96, mz * 1.02, C.redDeep, ang);
  }
  // Hexagonal beam and roof.
  for (let i = 0; i < 6; i++) {
    const a = pts[i], b = pts[(i + 1) % 6];
    const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2, ang = Math.atan2(b[0] - a[0], b[1] - a[1]);
    addBox(bag, M, 0.12, 0.2, Math.hypot(b[0] - a[0], b[1] - a[1]) + 0.1, mx, 1.86, mz, C.teal, ang);
    addBox(bag, M, 0.14, 0.04, Math.hypot(b[0] - a[0], b[1] - a[1]) + 0.12, mx, 1.95, mz, C.gold, ang);
    lantern(bag, M, a[0] * 1.08, 1.62, a[1] * 1.08, 0.85);
  }
  polyRoof(roofs, M, { n: 6, r: 1.72, h: 1.45, y0: 2.03, up: 0.5, push: 0.36, color: C.tile, finialScale: 1.0 });
  addDeck((x, z) => (Math.hypot(x - ISLAND.x, z - ISLAND.z) < 1.5 ? y0 + 0.2 : null));
  occupy(ISLAND.x, ISLAND.z, 1.9);
  lights.push({ pos: new THREE.Vector3(ISLAND.x, 2.2, ISLAND.z), color: 0xff8040, power: 0.9 });
}

// ---------------------------------------------------------------- walled garden
function buildGarden(bag, roofs, lights) {
  const { x0, x1, z0, z1 } = GARDEN;
  const base = 0.75, H = 2.25, T = 0.32;
  // Build a wall from a shape (with openings) and lay it along an axis.
  const wallShape = (len, holes = []) => {
    const s = new THREE.Shape();
    s.moveTo(0, 0); s.lineTo(len, 0); s.lineTo(len, H); s.lineTo(0, H); s.lineTo(0, 0);
    for (const hfn of holes) s.holes.push(hfn());
    return s;
  };
  const circle = (cx, cy, r) => () => { const p = new THREE.Path(); p.absarc(cx, cy, r, 0, Math.PI * 2, true); return p; };
  const hexWin = (cx, cy, r) => () => { const p = new THREE.Path(); for (let i = 0; i <= 6; i++) { const a = -(i / 6) * Math.PI * 2; i ? p.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r) : p.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } return p; };
  const fanWin = (cx, cy, r) => () => { const p = new THREE.Path(); p.absarc(cx, cy - r * 0.6, r, Math.PI * 0.2, Math.PI * 0.8, false); p.absarc(cx, cy - r * 0.6, r * 0.35, Math.PI * 0.8, Math.PI * 0.2, true); return p; };
  const segs = [];
  // a: start (x,z), dir (dx,dz), length, holes
  const leak = (len, kinds) => { const hs = []; const n = Math.floor(len / 3.2); for (let i = 0; i < n; i++) { const cx = (len * (i + 0.5)) / n; const k = kinds[i % kinds.length]; hs.push(k(cx, 1.45, 0.32)); } return hs; };
  const doorX = -14.2, doorW = 0.75;
  segs.push({ sx: x0, sz: z0, dx: 1, dz: 0, len: doorX - doorW - x0, holes: leak(doorX - doorW - x0, [hexWin, circle]) });
  segs.push({ sx: doorX + doorW, sz: z0, dx: 1, dz: 0, len: x1 - doorX - doorW, holes: leak(x1 - doorX - doorW, [fanWin, hexWin]) });
  segs.push({ sx: x0, sz: z1, dx: 1, dz: 0, len: x1 - x0, holes: leak(x1 - x0, [circle, hexWin, fanWin]) });
  segs.push({ sx: x0, sz: z0, dx: 0, dz: 1, len: z1 - z0, holes: leak(z1 - z0, [hexWin, circle]) });
  const gateZ = 13.2, gateR = 0.98;
  segs.push({ sx: x1, sz: z0, dx: 0, dz: 1, len: z1 - z0, holes: [circle(gateZ - z0, gateR + 0.02, gateR)] });
  for (const s of segs) {
    const g = new THREE.ExtrudeGeometry(wallShape(s.len, s.holes), { depth: T, bevelEnabled: false, curveSegments: 28 });
    g.translate(0, 0, -T / 2);
    const ry = s.dx ? 0 : -Math.PI / 2;
    const M = mat(s.sx, base, s.sz, 0, ry, 0);
    bag.add(g, C.white, { matrix: M });
    // Grey tile coping with a little roof.
    const cap = new THREE.Shape(); cap.moveTo(-0.32, 0); cap.lineTo(0.32, 0); cap.lineTo(0, 0.26); cap.lineTo(-0.32, 0);
    const cg = new THREE.ExtrudeGeometry(cap, { depth: s.len + 0.3, bevelEnabled: false });
    cg.rotateY(Math.PI / 2); cg.translate(-0.15, 0, 0);
    bag.add(cg, C.tile, { matrix: P(M, 0, H, 0) });
    bag.add(new THREE.BoxGeometry(s.len + 0.32, 0.08, 0.7).translate(s.len / 2, 0.04, 0), C.tileDk, { matrix: P(M, 0, H - 0.04, 0) });
    bag.add(new THREE.BoxGeometry(s.len, 0.3, T + 0.04).translate(s.len / 2, 0.15, 0), 0x6f6a62, { matrix: M });
  }
  // Moon gate trim.
  bag.add(new THREE.TorusGeometry(gateR + 0.02, 0.06, 8, 40), C.stoneLt, { matrix: mat(x1, base + gateR + 0.02, gateZ, 0, Math.PI / 2, 0, 1, 1, 1.0) });
  bag.add(new THREE.BoxGeometry(0.1, 0.45, 0.8), C.stoneLt, { matrix: mat(x1 + 0.2, base + 2.45, gateZ) });
  // Occupy the wall lines so trees stay off them.
  for (let x = x0; x <= x1; x += 1) { occupy(x, z0, 0.6); occupy(x, z1, 0.6); }
  for (let z = z0; z <= z1; z += 1) { occupy(x0, z, 0.6); occupy(x1, z, 0.6); }
  // Square pavilion overlooking the pond.
  const pm = mat(-19.3, 0.92, 12.8, 0, Math.PI / 2, 0);
  addBox(bag, pm, 2.3, 0.22, 2.3, 0, -0.05, 0, C.stoneLt);
  for (const [a, b] of [[-0.95, -0.95], [0.95, -0.95], [-0.95, 0.95], [0.95, 0.95]]) addCyl(bag, pm, 0.08, 0.09, 1.55, a, 0.17, b, C.red, 8);
  beamRing(bag, pm, 0.95, 0.95, 1.6, 0.16);
  polyRoof(roofs, pm, { n: 4, r: 1.95, h: 1.35, y0: 1.86, rot: Math.PI / 4, up: 0.45, push: 0.35, color: C.tile, finialScale: 0.9 });
  railing(bag, pm, [[-0.95, -0.95], [-0.95, 0.95], [0.95, 0.95], [0.95, -0.95]], 0.17, 0.32, { spacing: 0.35 });
  addBox(bag, pm, 0.6, 0.42, 0.6, 0, 0.17, 0, C.stoneLt);
  for (const [a, b] of [[-0.95, -0.95], [0.95, 0.95]]) lantern(bag, pm, a, 1.4, b, 0.8);
  addDeck((x, z) => (Math.abs(x + 19.3) < 1.1 && Math.abs(z - 12.8) < 1.1 ? 1.09 : null));
  occupy(-19.3, 12.8, 1.4);
  lights.push({ pos: new THREE.Vector3(-14.5, 2.0, 13), color: 0xff9050, power: 0.7 });
  // Stone lanterns around the pond.
  for (const a of [0.6, 2.3, 3.9, 5.3]) stoneLantern(bag, POND.x + Math.cos(a) * 4.6, POND.z + Math.sin(a) * 4.3, 1.1);
  // A flat slab bridge across the pond's narrow neck.
  const sb = mat(POND.x + 0.4, 0.18, POND.z - 0.2, 0, 0.5, 0);
  addBox(bag, sb, 0.7, 0.12, 2.0, 0, 0, 0, C.stoneLt);
}

// ---------------------------------------------------------------- 牌坊 archway
function buildPaifang(bag, roofs) {
  const [gx, gz] = NODES.gate;
  const br = BRIDGES[0];
  const ry = Math.atan2(br.ax, br.az);
  const y = getH(gx, gz);
  const M = mat(gx, y, gz, 0, ry, 0);
  for (const x of [-1.9, -0.95, 0.95, 1.9]) {
    const tall = Math.abs(x) < 1.5;
    addBox(bag, M, 0.5, 0.35, 0.6, x, 0, 0, C.stone);
    addBox(bag, M, 0.2, tall ? 3.25 : 2.5, 0.2, x, 0.3, 0, C.red);
  }
  addBox(bag, M, 2.3, 0.28, 0.24, 0, 2.55, 0, C.teal);
  addBox(bag, M, 2.3, 0.06, 0.26, 0, 2.68, 0, C.gold);
  addBox(bag, M, 2.1, 0.5, 0.12, 0, 2.86, 0, C.blue);
  addBox(bag, M, 1.1, 0.22, 0.24, -1.42, 2.05, 0, C.teal);
  addBox(bag, M, 1.1, 0.22, 0.24, 1.42, 2.05, 0, C.teal);
  hipRoof(roofs, M, { W: 1.35, D: 0.42, h: 0.55, y0: 3.45, up: 0.25, push: 0.2, color: C.tile, ornament: C.gold });
  hipRoof(roofs, M, { W: 0.75, D: 0.36, h: 0.45, y0: 2.62, up: 0.2, push: 0.16, color: C.tile, ornament: C.gold });
  const M2 = P(M, -1.42, 0, 0), M3 = P(M, 1.42, 0, 0);
  hipRoof(roofs, M2, { W: 0.75, D: 0.36, h: 0.45, y0: 2.3, up: 0.2, push: 0.16, color: C.tile, ornament: C.gold });
  hipRoof(roofs, M3, { W: 0.75, D: 0.36, h: 0.45, y0: 2.3, up: 0.2, push: 0.16, color: C.tile, ornament: C.gold });
  void M2;
}

// ---------------------------------------------------------------- arched bridges
function buildBridges(bag, lights) {
  for (const b of BRIDGES) {
    const ry = Math.atan2(b.ax, b.az);
    const base = 0.8;
    const M = mat(b.x, 0, b.z, 0, ry, 0);
    const L = b.half, W = 0.78, arch = 1.75, archH = 1.75;
    const deck = (s) => base + b.rise * Math.pow(Math.max(0, 1 - (s / L) ** 2), 0.75);
    const bottom = (s) => (Math.abs(s) < arch ? -0.35 + archH * Math.sqrt(1 - (s / arch) ** 2) : -0.6);
    // Side walls + arch underside + deck surface as one ribbon set.
    const N = 48;
    for (const side of [-1, 1]) {
      const pos = [], idx = [];
      for (let i = 0; i <= N; i++) { const s = -L + (2 * L * i) / N; pos.push(side * W, bottom(s), s, side * W, deck(s), s); }
      for (let i = 0; i < N; i++) { const k = i * 2; if (side > 0) idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); else idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
      bag.add(g, 0x9b968c, { matrix: M });
    }
    {
      const pos = [], idx = [];
      for (let i = 0; i <= N; i++) { const s = -L + (2 * L * i) / N; pos.push(-W, bottom(s), s, W, bottom(s), s); }
      for (let i = 0; i < N; i++) { const k = i * 2; idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
      bag.add(g, 0x77736a, { matrix: M });
    }
    // Arch ring stones.
    for (const side of [-1, 1]) bag.add(new THREE.TorusGeometry(arch + 0.04, 0.09, 6, 30, Math.PI), C.stoneLt, { matrix: P(M, side * (W + 0.02), -0.35, 0, Math.PI / 2, 1, archH / arch, 1) });
    // Stepped deck.
    const stepsN = 22;
    for (let i = 0; i < stepsN; i++) {
      const s0 = -L + (2 * L * i) / stepsN, s1 = s0 + (2 * L) / stepsN;
      const top = deck((s0 + s1) / 2) + 0.06;
      addBox(bag, M, W * 2 - 0.1, 0.14, s1 - s0 + 0.01, 0, top - 0.14, (s0 + s1) / 2, i % 2 ? C.stoneLt : 0xc3bcad);
    }
    // Railings following the hump.
    for (const side of [-1, 1]) {
      const n = 14;
      for (let i = 0; i <= n; i++) {
        const s = -L + 0.15 + ((2 * L - 0.3) * i) / n;
        addBox(bag, M, 0.1, 0.5, 0.1, side * (W - 0.05), deck(s), s, C.marble);
        bag.add(new THREE.SphereGeometry(0.06, 6, 5), C.marble, { matrix: P(M, side * (W - 0.05), deck(s) + 0.54, s) });
        if (i < n) {
          const s2 = -L + 0.15 + ((2 * L - 0.3) * (i + 0.5)) / n;
          const a = Math.atan2(deck(s + 0.01) - deck(s), 0.01);
          bag.add(new THREE.BoxGeometry(0.05, 0.3, (2 * L - 0.3) / n), C.marble, { matrix: P(M, side * (W - 0.05), deck(s2) + 0.22, s2, 0, 1, 1, 1, -Math.atan2(deck(s + (2 * L - 0.3) / n) - deck(s), (2 * L - 0.3) / n)) });
          void a;
        }
      }
    }
    // Lanterns on the bridge ends.
    for (const s of [-L + 0.1, L - 0.1]) for (const side of [-1, 1]) lantern(bag, M, side * (W + 0.05), deck(s) + 0.95, s, 0.8);
    for (const s of [-L + 0.1, L - 0.1]) for (const side of [-1, 1]) addBox(bag, M, 0.05, 0.45, 0.05, side * (W + 0.05), deck(s) + 0.5, s, C.woodDk);
    addDeck((x, z) => {
      const lx = x - b.x, lz = z - b.z;
      const s = lx * b.ax + lz * b.az, w = -lx * b.az + lz * b.ax;
      if (Math.abs(s) < L && Math.abs(w) < W) return deck(s) + 0.07;
      return null;
    });
    lights.push({ pos: new THREE.Vector3(b.x, deck(0) + 1.0, b.z), color: 0xff7a35, power: 0.6 });
  }
}

function buildZigzagAndDock(bag) {
  const y = 0.3;
  for (let i = 0; i < ZIGZAG.length - 1; i++) {
    const [ax, az] = ZIGZAG[i], [bx, bz] = ZIGZAG[i + 1];
    const len = Math.hypot(bx - ax, bz - az), ang = Math.atan2(bx - ax, bz - az);
    const M = mat((ax + bx) / 2, y, (az + bz) / 2, 0, ang, 0);
    addBox(bag, M, 0.8, 0.1, len + 0.8, 0, 0, 0, C.stoneLt);
    for (const s of [-1, 1]) for (const e of [-1, 1]) addBox(bag, M, 0.14, 1.4, 0.14, s * 0.32, -1.4, e * len / 2, C.stone);
    for (const s of [-1, 1]) {
      const n = Math.max(2, Math.round(len / 0.5));
      for (let k = 0; k <= n; k++) addBox(bag, M, 0.06, 0.3, 0.06, s * 0.36, 0.1, -len / 2 + (len * k) / n, C.marble);
      addBox(bag, M, 0.05, 0.05, len, s * 0.36, 0.36, 0, C.marble);
    }
  }
  addDeck((x, z) => {
    let best = Infinity;
    for (let i = 0; i < ZIGZAG.length - 1; i++) best = Math.min(best, polyDist(x, z, [ZIGZAG[i], ZIGZAG[i + 1]]).d);
    return best < 0.42 ? y + 0.1 : null;
  });
  // Wooden fishing dock.
  const len = DOCK.z1 - DOCK.z0;
  const M = mat(DOCK.x, DOCK.y, (DOCK.z0 + DOCK.z1) / 2);
  for (let k = 0; k < 12; k++) addBox(bag, M, 1.0, 0.06, len / 12 - 0.03, 0, 0, -len / 2 + (len * (k + 0.5)) / 12, k % 2 ? C.wood : 0x6a4128);
  for (const s of [-1, 1]) for (const z of [-len / 2, 0, len / 2]) addCyl(bag, M, 0.06, 0.06, 1.5, s * 0.45, -1.3, z, C.woodDk, 6);
  addDeck((x, z) => (Math.abs(x - DOCK.x) < 0.5 && z > DOCK.z0 - 0.3 && z < DOCK.z1 ? DOCK.y + 0.06 : null));
}

// ---------------------------------------------------------------- water town
function house(bag, roofs, M, { w = 2.4, d = 2.0, floors = 2, shop = false, seed = 1, lanterns = true } = {}) {
  const r = rng(seed);
  const H = floors === 2 ? 2.25 : 1.45;
  addBox(bag, M, w, 0.28, d, 0, -0.1, 0, C.stone);
  addBox(bag, M, w - 0.04, H, d - 0.04, 0, 0.18, 0, C.white);
  // Dark timber facade towards the water.
  addBox(bag, M, w - 0.3, 1.05, 0.06, 0, 0.18, d / 2 - 0.0, C.woodDk);
  const nDoor = shop ? 3 : 2;
  for (let i = 0; i < nDoor; i++) latticeWindow(bag, P(M, -w / 2 + 0.15 + ((w - 0.3) * (i + 0.5)) / nDoor, 0.72, d / 2 + 0.035), (w - 0.3) / nDoor - 0.1, 0.9, { bars: 3, glow: shop ? 1 : 0.7 });
  if (floors === 2) {
    // Overhanging upper storey of carved wood.
    addBox(bag, M, w - 0.1, 0.1, 0.25, 0, 1.25, d / 2 + 0.1, C.wood);
    const nw = Math.max(2, Math.round(w / 0.8));
    for (let i = 0; i < nw; i++) latticeWindow(bag, P(M, -w / 2 + 0.2 + ((w - 0.4) * (i + 0.5)) / nw, 1.82, d / 2 + 0.02), (w - 0.4) / nw - 0.14, 0.55, { bars: 2 });
    addBox(bag, M, w - 0.2, 0.06, 0.06, 0, 1.4, d / 2 + 0.2, C.woodDk);
  }
  // Small windows on the side walls.
  latticeWindow(bag, P(M, w / 2 - 0.01, H * 0.72, 0, Math.PI / 2), 0.35, 0.35, { bars: 1, glow: 0.8 });
  latticeWindow(bag, P(M, -w / 2 + 0.01, H * 0.72, 0, -Math.PI / 2), 0.35, 0.35, { bars: 1, glow: 0.8 });
  latticeWindow(bag, P(M, 0, H * 0.7, -d / 2 + 0.01, Math.PI), 0.4, 0.4, { bars: 1, glow: 0.8 });
  // Roof between the gable walls.
  const rh = d * 0.42;
  gableRoof(roofs, P(M, 0, H + 0.18, 0), { W: w / 2 - 0.08, D: d / 2, h: rh, over: 0.38 });
  // Stepped "horse-head" gable walls.
  for (const sx of [-1, 1]) {
    const s = new THREE.Shape();
    const D2 = d / 2 + 0.12;
    const st = [[-D2, 0], [-D2, 0.45], [-D2 * 0.45, 0.45], [-D2 * 0.45, rh * 0.62 + 0.4], [-0.32, rh * 0.62 + 0.4], [-0.32, rh + 0.38], [0.32, rh + 0.38], [0.32, rh * 0.62 + 0.4], [D2 * 0.45, rh * 0.62 + 0.4], [D2 * 0.45, 0.45], [D2, 0.45], [D2, 0]];
    s.moveTo(st[0][0], st[0][1]); for (const p of st.slice(1)) s.lineTo(p[0], p[1]);
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.2, bevelEnabled: false });
    g.rotateY(Math.PI / 2); g.translate(sx * (w / 2 - 0.1) - 0.1, H + 0.18, 0);
    bag.add(g, C.white, { matrix: M });
    // Black tile caps with flicked "horse heads".
    const caps = [[-D2, -D2 * 0.45, 0.45], [-D2 * 0.45, -0.32, rh * 0.62 + 0.4], [-0.32, 0.32, rh + 0.38], [0.32, D2 * 0.45, rh * 0.62 + 0.4], [D2 * 0.45, D2, 0.45]];
    for (const [a, b, yy] of caps) {
      addBox(bag, M, 0.36, 0.1, Math.abs(b - a) + 0.12, sx * (w / 2 - 0.1), H + 0.18 + yy, (a + b) / 2, C.tileDk);
      if (Math.abs(a) > 0.5 || Math.abs(b) > 0.5) {
        const end = Math.abs(a) > Math.abs(b) ? a : b;
        bag.add(new THREE.BoxGeometry(0.3, 0.1, 0.18), C.tileDk, { matrix: P(M, sx * (w / 2 - 0.1), H + 0.18 + yy + 0.07, end + Math.sign(end) * 0.06, 0, 1, 1, 1, Math.sign(end) * 0.5) });
      }
    }
  }
  if (lanterns) for (const sx of [-1, 1]) lantern(bag, M, sx * (w / 2 - 0.35), 1.05, d / 2 + 0.3, 0.75);
  if (shop) {
    addBox(bag, M, 0.28, 0.75, 0.04, w / 2 - 0.18, 0.35, d / 2 + 0.06, C.woodDk);
    addBox(bag, M, 0.2, 0.62, 0.05, w / 2 - 0.18, 0.41, d / 2 + 0.07, C.gold);
  }
  void r;
}

function townSide(bag, roofs, lights, line, facingSign, seedBase, extras) {
  // Walk along the offset line placing houses every ~2.8 units.
  const pts = [];
  let acc = 0;
  for (let i = 0; i < line.length - 1; i++) {
    const [ax, az] = line[i], [bx, bz] = line[i + 1];
    const len = Math.hypot(bx - ax, bz - az);
    while (acc < len) { const t = acc / len; pts.push([lerp(ax, bx, t), lerp(az, bz, t), (bx - ax) / len, (bz - az) / len]); acc += 2.75; }
    acc -= len;
  }
  let k = 0;
  for (const [x, z, tx, tz] of pts) {
    // Face the river.
    const rp = nearestOnRiver(x, z);
    const fx = rp[0] - x, fz = rp[1] - z;
    const ang = Math.atan2(fx, fz);
    const w = 2.35 + (k % 3) * 0.12;
    if (distToPaths(x, z) < 1.5 || !isFree(x, z, 1.0)) { k++; continue; }
    const y = getH(x, z) + 0.05;
    const tea = extras && k === 2 && facingSign > 0;
    const M = mat(x, y, z, 0, ang, 0);
    house(bag, roofs, M, { w: tea ? 3.0 : w, d: 2.0, floors: (k + seedBase) % 4 === 3 ? 1 : 2, shop: k % 2 === 0, seed: seedBase + k });
    occupy(x, z, 1.6);
    if (tea) {
      // Tea house: a banner and extra lanterns.
      const pole = P(M, 1.75, 0, 0.9);
      addCyl(bag, pole, 0.03, 0.04, 3.5, 0, 0, 0, C.woodDk, 6);
      const flag = new THREE.PlaneGeometry(0.55, 1.1, 4, 6).translate(0.3, 2.75, 0);
      const fg = flag.toNonIndexed();
      const g = prepBanner(fg, C.cloth1);
      bag.addRaw(g.applyMatrix4(pole));
      extras.decorations.teahouse = new THREE.Vector3(x, y, z);
      lights.push({ pos: new THREE.Vector3(x + fx * 0.3, 1.8, z + fz * 0.3), color: 0xff8a40, power: 0.8 });
    }
    k++;
    void tx; void tz;
  }
}
function nearestOnRiver(x, z) {
  let best = Infinity, bp = [x, z];
  for (let i = 0; i < RIVER.length - 1; i++) {
    const [ax, az] = RIVER[i], [bx, bz] = RIVER[i + 1];
    const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz;
    const t = clamp(((x - ax) * dx + (z - az) * dz) / l2, 0, 1);
    const qx = ax + dx * t, qz = az + dz * t;
    const d = Math.hypot(x - qx, z - qz);
    if (d < best) { best = d; bp = [qx, qz]; }
  }
  return bp;
}
// Cloth that waves: sway grows away from the pole.
function prepBanner(g, color) {
  const n = g.attributes.position.count;
  const c = new THREE.Color(color);
  const col = new Float32Array(n * 3), sw = new Float32Array(n), gl = new Float32Array(n);
  const p = g.attributes.position.array;
  for (let i = 0; i < n; i++) { col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; sw[i] = Math.max(0, p[i * 3]) * 0.25; }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setAttribute('sway', new THREE.BufferAttribute(sw, 1));
  g.setAttribute('glow', new THREE.BufferAttribute(gl, 1));
  g.deleteAttribute('uv');
  g.computeVertexNormals();
  return g;
}

function buildTown(bag, roofs, lights, extras) {
  townSide(bag, roofs, lights, TOWN_HOUSE_E, 1, 10, extras);
  townSide(bag, roofs, lights, TOWN_HOUSE_W, -1, 30, null);
  // Stone quays along the canal.
  const total = RIVER.reduce((s, p, i) => (i ? s + Math.hypot(p[0] - RIVER[i - 1][0], p[1] - RIVER[i - 1][1]) : 0), 0);
  let acc = 0;
  const r = rng(77);
  for (let i = 0; i < RIVER.length - 1; i++) {
    const [ax, az] = RIVER[i], [bx, bz] = RIVER[i + 1];
    const len = Math.hypot(bx - ax, bz - az), tx = (bx - ax) / len, tz = (bz - az) / len;
    for (let s = 0; s < len; s += 0.42) {
      const t = (acc + s) / total;
      if (t < TOWN_T[0] + 0.01 || t > TOWN_T[1] - 0.01) continue;
      const hw = riverHalfWidth(t) * 0.93;
      const cx = ax + tx * s, cz = az + tz * s;
      for (const side of [-1, 1]) {
        const x = cx - tz * hw * side, z = cz + tx * hw * side;
        // Skip under the town bridge.
        const b = BRIDGES[1];
        if (Math.hypot(x - b.x, z - b.z) < 0.9) continue;
        const ang = Math.atan2(tx, tz);
        const shade = [0x7d786f, 0x8a847a, 0x736e66][Math.floor(r() * 3)];
        addBox(bag, mat(x, -0.55, z, 0, ang, 0), 0.32, 1.4, 0.44, 0, 0, 0, shade);
        addBox(bag, mat(x - tz * side * 0.05, 0.82, z + tx * side * 0.05, 0, ang, 0), 0.42, 0.08, 0.44, 0, 0, 0, C.stoneLt);
      }
    }
    acc += len;
  }
  // Washing steps down to the water on the west quay.
  const ws = nearestStepSpot();
  extras.decorations.washSteps = ws;
  const M = mat(ws.x, 0, ws.z, 0, ws.ang, 0);
  for (let k = 0; k < 4; k++) addBox(bag, M, 0.9, 0.82 - k * 0.2, 0.32, 0, -0.4, -0.15 - k * 0.3, C.stoneLt);
  void lights;
}
function nearestStepSpot() {
  // On the west bank, a little upstream of the bridge.
  const i = 2; const [ax, az] = RIVER[i], [bx, bz] = RIVER[i + 1];
  const len = Math.hypot(bx - ax, bz - az), tx = (bx - ax) / len, tz = (bz - az) / len;
  const cx = lerp(ax, bx, 0.35), cz = lerp(az, bz, 0.35);
  const hw = riverHalfWidth(0.27) * 0.93;
  const x = cx - tz * hw, z = cz + tx * hw;
  return { x, z, ang: Math.atan2(-tz, tx), wx: cx - tz * (hw - 0.85), wz: cz + tx * (hw - 0.85), face: Math.atan2(tz, -tx) };
}

function buildMarket(bag, roofs) {
  // Stalls along the lane between the plaza and the town.
  const spots = [[-2.6, 1.0, 0.2], [-5.3, 1.9, -0.4], [-5.2, -1.6, 2.4], [-2.9, 3.4, Math.PI - 0.3]];
  const cloth = [C.cloth1, C.cloth2, C.cloth3, C.cloth4];
  spots.forEach(([x, z, ry], i) => {
    const y = getH(x, z);
    const M = mat(x, y, z, 0, ry, 0);
    addBox(bag, M, 1.2, 0.5, 0.6, 0, 0, 0, C.wood);
    for (const [a, b] of [[-0.55, -0.27], [0.55, -0.27], [-0.55, 0.27], [0.55, 0.27]]) addBox(bag, M, 0.05, b > 0 ? 1.15 : 1.35, 0.05, a, 0, b, C.woodDk);
    bag.add(new THREE.BoxGeometry(1.4, 0.04, 0.95), cloth[i], { matrix: P(M, 0, 1.25, 0.05, 0, 1, 1, 1, 0.22), sway: 0.015 });
    // Goods on the counter.
    const goods = [0xe0a030, 0xc23a2a, 0x6a9a3a, 0xf0e0c0, 0xd07a2a];
    for (let k = 0; k < 6; k++) bag.add(new THREE.SphereGeometry(0.07, 6, 5), goods[(k + i) % goods.length], { matrix: P(M, -0.45 + k * 0.18, 0.55, (k % 2) * 0.12 - 0.06) });
    addCyl(bag, M, 0.14, 0.11, 0.12, 0.4, 0.5, -0.12, 0x8a6a3a, 8);
    occupy(x, z, 0.9);
  });
  // Stone tables: tea on the plaza, the Go board under the pine.
  for (const [tx, tz] of [[TEA_TABLE.x, TEA_TABLE.z], [GO_SPOT.x, GO_SPOT.z]]) {
    const y = getH(tx, tz);
    const M = mat(tx, y, tz);
    addCyl(bag, M, 0.32, 0.2, 0.5, 0, 0, 0, C.stoneLt, 10);
    addCyl(bag, M, 0.38, 0.38, 0.06, 0, 0.5, 0, C.marble, 12);
    for (let k = 0; k < 4; k++) { const a = (k / 4) * Math.PI * 2 + Math.PI / 4; addCyl(bag, M, 0.12, 0.14, 0.3, Math.cos(a) * 0.65, 0, Math.sin(a) * 0.65, C.stoneLt, 8); }
    occupy(tx, tz, 0.9);
  }
  // Go board with stones.
  {
    const y = getH(GO_SPOT.x, GO_SPOT.z) + 0.56;
    const M = mat(GO_SPOT.x, y, GO_SPOT.z, 0, 0.3, 0);
    addBox(bag, M, 0.4, 0.04, 0.4, 0, 0, 0, 0xc89a55);
    const rr = rng(9);
    for (let k = 0; k < 16; k++) bag.add(new THREE.SphereGeometry(0.018, 5, 4), k % 2 ? 0x111111 : 0xf2f2ee, { matrix: P(M, rr.range(-0.17, 0.17), 0.045, rr.range(-0.17, 0.17), 0, 1, 0.5, 1) });
  }
  // Teapot and cups on the plaza tea table.
  {
    const y = getH(TEA_TABLE.x, TEA_TABLE.z) + 0.56;
    const M = mat(TEA_TABLE.x, y, TEA_TABLE.z);
    bag.add(new THREE.SphereGeometry(0.07, 10, 8), 0x7a4a2a, { matrix: P(M, 0, 0.06, 0, 0, 1, 0.8, 1) });
    for (let k = 0; k < 3; k++) { const a = k * 2.1; addCyl(bag, M, 0.025, 0.018, 0.03, Math.cos(a) * 0.2, 0, Math.sin(a) * 0.2, 0xf0f0e8, 8); }
  }
  // Stone lanterns lining the plaza and paths.
  for (const [x, z] of [[-1.8, 1.2], [7.8, 1.2], [-1.8, 5.8], [7.9, 5.6], [10.6, -3.4], [12.2, -6.3], [-4.6, 13.2], [3.0, 16.5], [13.3, 4.2], [-9.3, 12.0], [-9.3, 14.4]]) stoneLantern(bag, x, z);
  // Plaza paving.
  const pv = new GeoBag();
  for (let i = -5; i <= 5; i++) for (let j = -2; j <= 2; j++) {
    const x = PLAZA.x + i * 0.95, z = PLAZA.z + j * 0.95;
    pv.add(new THREE.BoxGeometry(0.9, 0.08, 0.9), (i + j) % 2 ? 0xa59e90 : 0x9a9384, { matrix: mat(x, getH(x, z) - 0.02, z) });
  }
  // Circular inlay at the centre.
  pv.add(new THREE.CylinderGeometry(1.0, 1.0, 0.1, 32), 0xb7ae9c, { matrix: mat(PLAZA.x, 0.97, PLAZA.z) });
  pv.add(new THREE.TorusGeometry(0.75, 0.05, 4, 32), 0x8c8476, { matrix: mat(PLAZA.x, 1.03, PLAZA.z, Math.PI / 2, 0, 0) });
  bag.parts.push(...pv.parts);
  void roofs;
}

function buildSummitPavilion(bag, roofs) {
  const [px, pz] = [SUMMIT_PAVILION.x, SUMMIT_PAVILION.z];
  const y = getH(px, pz) - 0.05;
  const M = mat(px, y, pz);
  addCyl(bag, M, 0.75, 0.9, 0.25, 0, -0.1, 0, C.stone, 6);
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; addCyl(bag, M, 0.05, 0.05, 0.95, Math.cos(a) * 0.6, 0.15, Math.sin(a) * 0.6, C.red, 6); }
  polyRoof(roofs, M, { n: 6, r: 1.05, h: 0.85, y0: 1.08, up: 0.3, push: 0.25, color: C.tile, finialScale: 0.6 });
  lantern(bag, M, 0, 0.85, 0, 0.6);
  void PEAKS;
}

function buildFarmhouse(bag, roofs) {
  const x = 20.2, z = -5.6;
  const y = getH(x, z);
  const M = mat(x, y, z, 0, -0.9, 0);
  house(bag, roofs, M, { w: 2.4, d: 1.9, floors: 1, shop: false, seed: 5, lanterns: true });
  occupy(x, z, 1.6);
  // Haystacks.
  for (const [hx, hz] of [[22.0, -6.6], [22.6, -5.6]]) {
    const hy = getH(hx, hz);
    bag.add(new THREE.ConeGeometry(0.38, 0.75, 9).translate(0, 0.37, 0), 0xc9a457, { matrix: mat(hx, hy, hz) });
    occupy(hx, hz, 0.4);
  }
  void TERRACES;
}

function buildSmallThings(bag) {
  void bag; void smoothstep; void groundY; void _M;
}
