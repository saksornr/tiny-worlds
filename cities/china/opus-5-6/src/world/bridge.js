// Guangji Bridge: 24 pavilions on stone piers, no two alike, and 18 moored boats that open to let the river through.
import * as THREE from 'three';
import { Builder, K, cityMesh } from './deps.js';
import { roof, polyRoof, skirt, column, lantern, rail, brackets, PAL, finial, windows } from './kit.js';
import { CITY, EAST, height } from './layout.js';
import { mulberry, lerp, smooth, clamp, ease, TAU } from '../core/util.js';

export const DECK = 3.35, BOAT_DECK = 1.05;
export const WEST = { x0: -29, x1: 2.6 }, EASTB = { x0: 25, x1: 69.3 };
export const FLOAT0 = 4.0, BOAT_W = 1.1, NBOAT = 18, FLOAT1 = FLOAT0 + BOAT_W * NBOAT;
const NAMES = ['奇觀', '廣濟', '凌霄', '登瀛', '得月', '朝仙', '乘駟', '飛躍', '涉川', '右通', '左達', '濟川', '雲衢', '冰壺', '小蓬萊', '鳳麟洲', '摘星', '凌波', '飛虹', '觀灩', '浥翠', '澄鑒', '升仙', '仰韓'];

// Walking height along the bridge
export function deckY(x) {
  if (x < WEST.x0) return lerp(CITY, DECK, smooth(-31.5, -29.2, x));
  if (x < WEST.x1) return DECK;
  if (x < FLOAT0) return lerp(DECK, BOAT_DECK, (x - WEST.x1) / (FLOAT0 - WEST.x1));
  if (x < FLOAT1) return BOAT_DECK;
  if (x < EASTB.x0) return lerp(BOAT_DECK, DECK, (x - FLOAT1) / (EASTB.x0 - FLOAT1));
  if (x < EASTB.x1) return DECK;
  return lerp(DECK, EAST, smooth(EASTB.x1, EASTB.x1 + 2.6, x));
}

// Twenty-four recipes
const R = [
  { t: 'xie', n: 2, w: 2.5, d: 3.3, h: 1.9 }, { t: 'sq', n: 1, h: 2.2 }, { t: 'hex', n: 2, h: 1.9 }, { t: 'xieT', n: 1, w: 2.4, d: 2.7, h: 2.2 }, { t: 'oct', n: 2, h: 1.9 }, { t: 'cross', n: 1, h: 2.2 },
  { t: 'xie', n: 1, w: 2.5, d: 2.5, h: 2.3, green: 1 }, { t: 'sq', n: 3, h: 1.7 }, { t: 'fan', n: 1, h: 2.2 }, { t: 'xie', n: 2, w: 2.6, d: 3.6, h: 2.0, twin: 1 },
  { t: 'xie', n: 2, w: 2.6, d: 3.6, h: 2.0 }, { t: 'round', n: 1, h: 2.3 }, { t: 'xieT', n: 2, w: 2.5, d: 3.0, h: 1.9 }, { t: 'hex', n: 1, h: 2.3 }, { t: 'sq', n: 2, h: 2.0, green: 1 }, { t: 'twinSq', n: 1, h: 2.1 },
  { t: 'oct', n: 3, h: 1.6 }, { t: 'hip', n: 1, w: 2.5, d: 2.9, h: 2.2 }, { t: 'cross', n: 2, h: 1.9 }, { t: 'xie', n: 1, w: 2.5, d: 3.4, h: 2.2 }, { t: 'round', n: 2, h: 1.9 }, { t: 'sq', n: 2, h: 1.9 }, { t: 'hip', n: 2, w: 2.5, d: 3.2, h: 1.9 }, { t: 'hex', n: 3, h: 1.6 },
];

function pavilion(b, W, i, x) {
  const p = R[i], y = DECK, led = true, color = p.green ? PAL.tileGreen : i % 5 === 3 ? PAL.tileWarm : PAL.tile;
  const lampSpots = (r, yy) => { for (const [sx, sz] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) lantern(b, sx * r, yy, sz * r, 0.15); };
  b.at(x, y, 0);
  const isPoly = p.t === 'hex' || p.t === 'oct' || p.t === 'round';
  const N = p.t === 'hex' ? 6 : p.t === 'oct' ? 8 : 14;
  let w = p.w || 2.35, d = p.d || 2.35, yy = 0, top = 0;
  if (p.t === 'fan') d = 3.1;
  for (let s = 0; s < p.n; s++) {
    const last = s === p.n - 1, k = 1 - s * 0.16, h = s === 0 ? p.h : p.h * 0.66;
    if (isPoly) {
      const r = 1.28 * k, M = p.t === 'round' ? 8 : N;
      for (let c = 0; c < M; c++) { const a = ((c + 0.5) / M) * TAU; column(b, Math.sin(a) * r, Math.cos(a) * r, yy, h, 0.1); }
      if (s > 0) for (let c = 0; c < M; c++) { const a = (c / M) * TAU, a1 = ((c + 0.5) / M) * TAU, a0 = ((c - 0.5) / M) * TAU; rail(b, Math.sin(a0) * r, Math.cos(a0) * r, Math.sin(a1) * r, Math.cos(a1) * r, yy + 0.05, 0.42); }
      b.s(PAL.wood, K.WOOD); b.cyl(r * 1.05, r * 1.05, 0.22, N, 0, yy + h - 0.2, 0, '');
      polyRoof(b, { n: N, r: r * 0.98, y: yy + h, h: last ? (p.t === 'round' ? 1.5 : 1.6) * k : 0.75, over: 0.62, top: last ? 0 : r * 0.8, color, led, fin: last ? 0.36 : 0, a0: 0, lift: p.t === 'round' ? 0.02 : 0.34 });
    } else {
      const ww = w * k, dd = d * k, px = ww / 2 - 0.16, pz = dd / 2 - 0.16;
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) column(b, sx * px, sz * pz, yy, h, 0.105);
      if (dd > 2.9) for (const sx of [-1, 1]) for (const sz of [-0.36, 0.36]) column(b, sx * px, sz * pz, yy, h, 0.09);
      b.s(PAL.wood, K.WOOD, 0.3); b.box(ww, 0.24, 0.12, 0, yy + h - 0.3, pz, ''); b.box(ww, 0.24, 0.12, 0, yy + h - 0.3, -pz, ''); b.box(0.12, 0.24, dd, px, yy + h - 0.3, 0, ''); b.box(0.12, 0.24, dd, -px, yy + h - 0.3, 0, '');
      brackets(b, ww - 0.1, dd - 0.1, yy + h - 0.26, 0.6, i % 2 ? '#3f7065' : '#345a7a');
      if (s === 0) { for (const sz of [-1, 1]) rail(b, -px, sz * pz, px, sz * pz, yy, 0.5); }
      else {
        b.s('#3a1b14', K.WOOD); b.box(ww - 0.5, h - 0.2, dd - 0.5, 0, yy, 0);
        const wn = Math.max(2, Math.round(dd / 0.6));
        windows(b, 0, yy + 0.3, dd / 2 - 0.23, ww - 0.55, h * 0.62, 3, 0, PAL.red, W.r(), K.SCREEN); windows(b, 0, yy + 0.3, -dd / 2 + 0.23, ww - 0.55, h * 0.62, 3, Math.PI, PAL.red, W.r(), K.SCREEN);
        windows(b, ww / 2 - 0.23, yy + 0.3, 0, dd - 0.55, h * 0.62, wn, Math.PI / 2, PAL.red, W.r(), K.SCREEN); windows(b, -ww / 2 + 0.23, yy + 0.3, 0, dd - 0.55, h * 0.62, wn, -Math.PI / 2, PAL.red, W.r(), K.SCREEN);
        for (const sz of [-1, 1]) rail(b, -px, sz * pz, px, sz * pz, yy, 0.38); for (const sx of [-1, 1]) rail(b, sx * px, -pz, sx * px, pz, yy, 0.38);
      }
      if (!last) skirt(b, { w: ww * 0.86, d: dd * 0.86, y: yy + h, h: 0.55, over: 0.72, color, led });
      else if (p.t === 'sq' || p.t === 'fan') { if (p.t === 'fan') roof(b, { w: ww, d: dd, y: yy + h, h: 1.35, type: 'hip', color, led, over: 0.6, ridge: 0.22 }); else polyRoof(b, { n: 4, r: ww / 2, y: yy + h, h: 1.55 * k, over: 0.6, color, led, fin: 0.36 }); }
      else if (p.t === 'twinSq') { for (const sz of [-1, 1]) polyRoof(b, { n: 4, r: 0.72, y: yy + h, h: 1.25, over: 0.5, z: sz * 0.66, color, led, fin: 0.28 }); }
      else if (p.t === 'cross') { roof(b, { w: ww, d: dd * 0.92, y: yy + h, h: 1.35 * k, color, led, over: 0.6, ridge: 0.2 }); b.push(); b.rot(0, Math.PI / 2, 0); roof(b, { w: dd, d: ww * 0.92, y: yy + h, h: 1.35 * k, color, led, over: 0.6, ridge: 0.2 }); b.pop(); finial(b, 0, yy + h + 1.35 * k + 0.15, 0, 0.3); }
      else if (p.t === 'xieT') { b.push(); b.rot(0, Math.PI / 2, 0); roof(b, { w: dd, d: ww, y: yy + h, h: 1.3, color, led, over: 0.6, ridge: 0.22 }); b.pop(); }
      else { b.push(); if (p.t === 'xie' && dd > ww) b.rot(0, Math.PI / 2, 0); roof(b, { w: Math.max(ww, dd), d: Math.min(ww, dd), y: yy + h, h: p.t === 'hip' ? 1.4 : 1.35 * k, type: p.t === 'hip' ? 'hip' : 'xie', color, led, over: 0.62, ridge: 0.24 }); b.pop(); }
    }
    if (s === 0) lampSpots(isPoly ? 0.95 : w / 2 - 0.05, yy + h - 0.62);
    yy += h + (last ? 0 : 0.5); top = yy;
  }
  // plaque on the downstream side
  const pz = isPoly ? 1.36 : d / 2 + 0.06;
  W.signs.put(b, NAMES[i], { x: 0, y: p.h - 0.52, z: pz + 0.05, h: 0.42, glow: 0.9, bg: '#17324a', fg: '#efc772', border: '#c9953c' });
  b.pop();
  W.lamp(x, 0, 4.4, [1, 0.56, 0.22], 1.0);
  W.lamp(x, 3.2, 3, [1, 0.5, 0.18], 0.35); W.lamp(x, -3.2, 3, [1, 0.5, 0.18], 0.35);
  return top;
}

function pier(b, W, x, w = 1.85, len = 6.6) {
  const y0 = -2.6, y1 = DECK - 0.42, half = len / 2, sh = w * 0.75;
  // boat-shaped plan with cutwaters up- and downstream
  const poly = (k) => [[-w / 2 * k, -half + sh], [0, -half * (0.96 + 0.04 * k)], [w / 2 * k, -half + sh], [w / 2 * k, half - sh], [0, half * (0.96 + 0.04 * k)], [-w / 2 * k, half - sh]];
  const lo = poly(1.16), hi = poly(0.96);
  b.s('#a79d8e', K.BRICK);
  for (let i = 0; i < 6; i++) {
    const a = lo[i], c = lo[(i + 1) % 6], A = hi[i], C = hi[(i + 1) % 6];
    b.quad([c[0] + x, y0, c[1]], [a[0] + x, y0, a[1]], [A[0] + x, y1, A[1]], [C[0] + x, y1, C[1]], null, [0.55, 0.55, 1, 1]);
  }
  b.s('#b8ae9d', K.PAVE);
  const o = b.v(x, y1, 0, 0, 1, 0, x, 0); for (let i = 0; i < 6; i++) b.v(x + hi[i][0] * 1.08, y1, hi[i][1] * 1.02, 0, 1, 0, x + hi[i][0], hi[i][1]);
  for (let i = 0; i < 6; i++) b.f(o, o + 1 + ((i + 1) % 6), o + 1 + i);
  // moss at the waterline
  b.s('#4d5a3c', K.ROCK);
  for (let i = 0; i < 6; i++) { const a = lo[i], c = lo[(i + 1) % 6]; b.quad([c[0] * 1.012 + x, -0.3, c[1] * 1.006], [a[0] * 1.012 + x, -0.3, a[1] * 1.006], [a[0] * 0.995 + x, 0.42, a[1]], [c[0] * 0.995 + x, 0.42, c[1]]); }
  W.river.stampFoam(x, -half, 2.2, 0.9); W.river.stampFoam(x - 1, 0, 1.6, 0.5); W.river.stampFoam(x + 1, 0, 1.6, 0.5); W.river.stampFoam(x, half + 1.5, 2.4, 0.6);
}

export function ox(b, s = 1, color = '#3b3a38') {
  // cast-iron river guardian, lying down
  b.s(color, K.CLAY);
  b.at(0, 0, 0, 0, s);
  b.push(); b.m.scale(new THREE.Vector3(0.62, 0.6, 1.05)); b._upd(); b.sphere(0.62, 10, 0, 0.62, 0); b.pop();
  b.push(); b.m.scale(new THREE.Vector3(0.8, 1, 0.9)); b._upd(); b.sphere(0.32, 9, 0, 0.78, 0.55); b.sphere(0.24, 9, 0, 1.0, 0.95); b.sphere(0.17, 8, 0, 0.9, 1.16); b.pop();
  for (const sx of [-1, 1]) { b.tube([[sx * 0.12, 1.14, 0.84], [sx * 0.3, 1.2, 0.86], [sx * 0.42, 1.36, 0.9], [sx * 0.38, 1.52, 0.94]], (t) => 0.06 * (1 - t * 0.8), 5); b.tube([[sx * 0.2, 0.2, 0.35], [sx * 0.34, 0.12, 0.75], [sx * 0.26, 0.08, 1.02]], 0.1, 5); b.tube([[sx * 0.36, 0.26, -0.3], [sx * 0.42, 0.12, 0.1], [sx * 0.38, 0.08, 0.3]], 0.12, 5); }
  b.tube([[0, 0.6, -0.64], [0.1, 0.4, -0.74], [0.3, 0.16, -0.66]], 0.04, 4);
  b.pop();
}

export function buildBridge(W) {
  const b = new Builder(200000);
  const xs = [];
  for (let i = 0; i < 10; i++) xs.push(-27 + i * 3.1);
  for (let i = 0; i < 14; i++) xs.push(26.8 + i * 3.15);
  xs.forEach((x, i) => {
    const big = R[i].n > 1 || (R[i].d || 0) > 3;
    const gy = height(x, 0);
    if (gy < 1) pier(b, W, x, big ? 2.15 : 1.75, big ? 7.4 : 6.2);
    else { b.s('#a79d8e', K.BRICK); b.box(2.2, DECK - 0.42 - 1.4, 3.6, x, 1.4, 0); }
    pavilion(b, W, i, x);
  });
  // stone beams and decks
  for (const [x0, x1] of [[WEST.x0, WEST.x1], [EASTB.x0, EASTB.x1]]) {
    const L = x1 - x0, c = (x0 + x1) / 2;
    b.s('#aaa193', K.BRICK); b.box(L, 0.42, 2.7, c, DECK - 0.44, 0, '');
    b.s('#b9b0a0', K.PAVE); b.box(L, 0.03, 2.72, c, DECK - 0.02, 0, 'y');
    const seg = xs.filter((x) => x > x0 && x < x1);
    for (let i = 0; i < seg.length - 1; i++) for (const sz of [-1, 1]) rail(b, seg[i] + 1.15, sz * 1.28, seg[i + 1] - 1.15, sz * 1.28, DECK, 0.52);
  }
  // stairs down to the boats and to the banks
  const steps = (x0, y0, x1, y1, w = 2.6, n = 8) => { for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, x = lerp(x0, x1, t), y = lerp(y0, y1, t); b.s('#b9b0a0', K.PAVE); b.box(Math.abs(x1 - x0) / n + 0.02, Math.max(0.3, y - Math.min(y0, y1) + 0.15), w, x, Math.min(y0, y1) - 0.12, 0); } };
  steps(WEST.x1, DECK, FLOAT0 - 0.1, BOAT_DECK + 0.05, 2.4); steps(FLOAT1 + 0.1, BOAT_DECK + 0.05, EASTB.x0, DECK, 2.4);
  steps(-31.6, CITY, -29, DECK, 4.2, 7); steps(EASTB.x1, DECK, EASTB.x1 + 2.6, EAST, 3.6, 7);
  // iron ox, and the plinth whose ox was lost to the flood
  const oxAt = [{ x: 0.9, z: 2.75 }, { x: 26.8, z: 2.75 }];
  oxAt.forEach((o, i) => { b.s('#978d7e', K.BRICK); b.box(1.25, 0.42, 1.5, o.x, DECK - 0.45, o.z); });
  b.at(oxAt[0].x, DECK - 0.03, oxAt[0].z, 0.15); ox(b, 0.82); b.pop();
  W.oxHome = new THREE.Vector3(oxAt[1].x, DECK - 0.03, oxAt[1].z);
  W.oxWest = new THREE.Vector3(oxAt[0].x, DECK + 0.5, oxAt[0].z);
  const mesh = cityMesh(b, { reflect: true });
  W.scene.add(mesh);

  // --- pontoon -------------------------------------------------------------
  const rafts = [], mk = (n) => {
    const p = new Builder(8000);
    for (let i = 0; i < n; i++) {
      const x = (i - (n - 1) / 2) * BOAT_W;
      p.at(x, 0, 0);
      const HL = 3.9;
      p.s('#5e3423', K.WOOD, 0.3 + i * 0.2);
      const sec = (t) => { const u = Math.abs(t * 2 - 1), k = 1 - Math.pow(u, 3.2) * 0.72; return { z: (t * 2 - 1) * HL, hw: 0.5 * k, y0: -0.35 + Math.pow(u, 3) * 0.72, y1: 0.55 + Math.pow(u, 3) * 0.6 }; };
      for (const s of [-1, 1]) p.grid((u, v) => { const q = sec(u); return [s * lerp(q.hw * 0.62, q.hw, v), lerp(q.y0, q.y1, v), q.z]; }, 14, 2, { flip: s > 0, uv: (u, v, P) => [P[1] * 2, P[2]] });
      p.grid((u, v) => { const q = sec(u); return [lerp(-q.hw * 0.62, q.hw * 0.62, v), q.y0, q.z]; }, 14, 1, { flip: true });
      p.s('#3d2217', K.WOOD); p.grid((u, v) => { const q = sec(u); return [lerp(-q.hw, q.hw, v), q.y1 - 0.12, q.z]; }, 14, 1);
      p.s('#a5432c', K.WOOD); for (const s of [-1, 1]) p.tube(Array.from({ length: 11 }, (_, j) => { const q = sec(j / 10); return [s * q.hw, q.y1, q.z]; }), 0.05, 4);
      p.pop();
    }
    const L = n * BOAT_W;
    p.s('#8a6242', K.WOOD, 0.6); p.box(L + 0.06, 0.12, 2.5, 0, BOAT_DECK - 0.12, 0, '');
    p.s('#7a5436', K.WOOD, 0.1); for (let i = 0; i < n * 4; i++) p.box(0.03, 0.02, 2.5, -L / 2 + (i + 0.5) * (L / (n * 4)), BOAT_DECK, 0);
    for (const s of [-1, 1]) { rail(p, -L / 2 + 0.05, s * 1.2, L / 2 - 0.05, s * 1.2, BOAT_DECK, 0.5); p.s(PAL.red, K.WOOD); for (let i = 0; i <= n; i++) p.box(0.09, 0.66, 0.09, -L / 2 + 0.05 + (i * (L - 0.1)) / n, BOAT_DECK, s * 1.2); p.s('#ffc070', K.LED); p.tube([[-L / 2, BOAT_DECK - 0.16, s * 1.29], [L / 2, BOAT_DECK - 0.16, s * 1.29]], 0.035, 3, false); }
    for (let i = 0; i < n; i += 1) lantern(p, (i - (n - 1) / 2) * BOAT_W, BOAT_DECK + 0.78, i % 2 ? 1.2 : -1.2, 0.11);
    const m = cityMesh(p, { moving: true, reflect: true });
    const g = new THREE.Group(); g.add(m); W.scene.add(g);
    return g;
  };
  // 18 boats = six rafts of three. The middle four swing away and moor below the piers.
  const moor = [null, { x: -5.5, z: 9.6, d: 0.0 }, { x: 1.6, z: 9.2, d: 0.16 }, { x: 25.4, z: 9.2, d: 0.16 }, { x: 33, z: 9.6, d: 0.0 }, null];
  const order = [0, 0.26, 0, 0, 0.26, 0];
  for (let i = 0; i < 6; i++) {
    const g = mk(3), x = FLOAT0 + BOAT_W * (i * 3 + 1.5);
    g.position.set(x, 0, 0);
    rafts.push({ g, x, moor: moor[i], ph: i * 1.3, t0: order[i] });
  }
  W.pick(mesh, 'bridge');
  rafts.forEach((r) => W.pick(r.g.children[0], 'pontoon'));

  const st = { open: 0, target: 0, rafts, xs };
  st.isClosed = () => st.open < 0.02;
  st.isOpen = () => st.open > 0.97;
  st.update = (t, dt) => {
    const dir = Math.sign(st.target - st.open);
    if (dir) st.open = clamp(st.open + dir * dt / 13);
    for (const r of rafts) {
      let x = r.x, z = 0, ry = 0;
      if (r.moor) {
        const k = clamp((st.open - r.t0) / 0.72), a = ease(clamp(k / 0.45)), c = ease(clamp((k - 0.3) / 0.7));
        x = lerp(r.x, r.moor.x, c); z = lerp(0, r.moor.z, a); ry = Math.sin(k * Math.PI) * 0.22 * Math.sign(r.moor.x - r.x);
      }
      r.g.position.set(x, Math.sin(t * 1.1 + r.ph) * 0.045, z);
      r.g.rotation.set(Math.sin(t * 0.8 + r.ph) * 0.006, ry, Math.sin(t * 0.9 + r.ph * 2) * 0.012);
    }
  };
  return st;
}
