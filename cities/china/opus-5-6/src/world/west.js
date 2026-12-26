// West bank: Guangji Gate, the city wall, the riverside promenade and the square behind the gate.
import { Builder, K, cityMesh } from './deps.js';
import { roof, skirt, column, lantern, rail, brackets, archBlock, windows, PAL, finial } from './kit.js';
import { CITY, WALL_X, WALL_W, WALL_H, keep, shoreW, height } from './layout.js';
import { lerp, TAU } from '../core/util.js';

export const GATE_H = 5.4;

export function buildWest(W) {
  const b = new Builder(200000);
  const y = CITY;
  // --- wall -----------------------------------------------------------------
  const z0 = -45, z1 = 62, gates = [{ z: -30, n: '上水門', hw: 2.2 }, { z: 0, hw: 7 }, { z: 33, n: '下水門', hw: 2.2 }, { z: 50, n: '竹木門', hw: 2.2 }];
  let a = z0;
  const top = y + WALL_H;
  const wallRun = (s, e) => {
    const L = e - s, c = (s + e) / 2;
    b.s('#8f8a80', K.BRICK); b.box(WALL_W, WALL_H, L, WALL_X, y, c);
    b.s('#a39b8c', K.PAVE); b.box(WALL_W - 0.5, 0.03, L, WALL_X, top, c);
    b.s('#8a857b', K.BRICK);
    b.box(0.3, 0.45, L, WALL_X + WALL_W / 2 - 0.15, top, c); b.box(0.24, 0.55, L, WALL_X - WALL_W / 2 + 0.12, top, c);
    const n = Math.round(L / 1.05); for (let i = 0; i < n; i++) b.box(0.3, 0.5, 0.62, WALL_X + WALL_W / 2 - 0.15, top + 0.45, s + (i + 0.5) * (L / n));
  };
  for (const g of gates) {
    wallRun(a, g.z - g.hw);
    if (g.n) {
      b.at(WALL_X, y, g.z, Math.PI / 2); archBlock(b, g.hw * 2, WALL_H, WALL_W + 0.2, 1.7, 2.5, '#948f85');
      b.s('#a39b8c', K.PAVE); b.box(g.hw * 2, 0.03, WALL_W - 0.4, 0, WALL_H, 0);
      for (const s of [-1, 1]) { b.s('#8a857b', K.BRICK); b.box(g.hw * 2, 0.5, 0.3, 0, WALL_H, (s * WALL_W) / 2); }
      W.signs.put(b, g.n, { y: 3.12, z: WALL_W / 2 + 0.13, h: 0.62, bg: '#8d2a1e', fg: '#f0cf86', border: '#d9a441' });
      // small watch pavilion
      b.at(0, WALL_H, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) column(b, sx * 1.25, sz * 1.0, 0, 1.9, 0.09); brackets(b, 2.5, 2, 1.62, 0.6); roof(b, { w: 2.8, d: 2.2, y: 1.95, h: 1.05, over: 0.5, led: true }); lantern(b, 0, 1.45, 1.05, 0.18); b.pop();
      b.pop();
      W.lamp(WALL_X + 3, g.z, 4, [1, 0.55, 0.22], 0.8);
    }
    a = g.z + g.hw;
  }
  wallRun(a, z1);
  b.s('#8f8a80', K.BRICK); b.box(4.6, WALL_H + 0.3, 3, WALL_X, y, z1); b.box(4.6, WALL_H + 0.3, 3, WALL_X, y, z0);
  for (const zz of [z0, z1]) { b.at(WALL_X, y + WALL_H + 0.3, zz, Math.PI / 2); for (const sx of [-1, 1]) for (const sz of [-1, 1]) column(b, sx * 0.95, sz * 1.2, 0, 1.9, 0.1); roof(b, { w: 2.4, d: 2.9, y: 1.95, h: 1.2, over: 0.55, type: 'hip', led: true }); b.pop(); }
  // wall lights and banners
  for (let z = z0 + 5; z < z1; z += 4.2) {
    if (Math.abs(z) < 8) continue;
    b.s('#ffc070', K.LED); b.tube([[WALL_X + WALL_W / 2 + 0.05, top - 0.2, z - 1.8], [WALL_X + WALL_W / 2 + 0.05, top - 0.2, z + 1.8]], 0.04, 3, false);
    b.s('#4a2a1c', K.WOOD); b.tube([[WALL_X + 1.6, top + 0.6, z], [WALL_X + 1.9, top + 2.5, z]], 0.045, 4);
    b.s(['#c8371f', '#d9a13a', '#2f6b62'][Math.abs(Math.round(z)) % 3], K.FABRIC); b.quad([WALL_X + 1.9, top + 1.3, z + 0.02], [WALL_X + 1.96, top + 1.45, z + 1.15], [WALL_X + 1.98, top + 2.4, z + 1.05], [WALL_X + 1.9, top + 2.45, z + 0.02]); b.quad([WALL_X + 1.96, top + 1.45, z + 1.15], [WALL_X + 1.9, top + 1.3, z + 0.02], [WALL_X + 1.9, top + 2.45, z + 0.02], [WALL_X + 1.98, top + 2.4, z + 1.05]);
    W.lamp(WALL_X + 2.6, z, 3.2, [1, 0.6, 0.28], 0.45);
  }
  // --- Guangji Gate ----------------------------------------------------------
  b.at(WALL_X, y, 0, Math.PI / 2);
  const GD = 6.6;
  archBlock(b, 14, GATE_H, GD, 3.1, 3.9, '#96897c');
  b.s('#a39b8c', K.PAVE); b.box(14, 0.05, GD, 0, GATE_H, 0);
  b.s('#8a7f73', K.BRICK);
  for (const s of [-1, 1]) { b.box(14.3, 0.22, 0.3, 0, GATE_H - 0.25, (s * GD) / 2, ''); const n = 15; for (let i = 0; i < n; i++) b.box(0.6, 0.62, 0.3, -6.8 + (i * 13.6) / (n - 1), GATE_H, (s * (GD - 0.3)) / 2); }
  for (const s of [-1, 1]) b.box(0.3, 0.62, GD, s * 6.85, GATE_H, 0);
  // open doors, studded
  for (const s of [-1, 1]) { b.at(s * 1.5, 0, GD / 2 - 0.4, s * 1.35); b.s('#7a2018', K.WOOD); b.box(1.45, 3.0, 0.14, -s * 0.72, 0, 0); b.s(PAL.gold, K.GOLD); for (let i = 0; i < 3; i++) for (let j = 0; j < 5; j++) b.sphere(0.06, 5, -s * (0.35 + i * 0.4), 0.45 + j * 0.55, 0.09); b.pop(); }
  W.signs.put(b, '廣濟門', { y: 4.6, z: GD / 2 + 0.12, h: 0.86, bg: '#22201e', fg: '#f1c667', border: '#d9a441', glow: 1 });
  W.signs.put(b, '廣濟門', { y: 4.6, z: -GD / 2 - 0.12, ry: Math.PI, h: 0.86, bg: '#22201e', fg: '#f1c667', border: '#d9a441', glow: 1 });
  let yy = GATE_H + 0.05;
  const S = [{ w: 11.6, d: 4.9, h: 2.9 }, { w: 9.9, d: 3.9, h: 2.35 }, { w: 8.4, d: 3.1, h: 2.1 }];
  S.forEach((s, i) => {
    const nx = 6 - i, px = s.w / 2 - 0.25, pz = s.d / 2 - 0.2;
    b.s('#8f857a', K.PAVE); b.box(s.w + 0.7, 0.14, s.d + 0.7, 0, yy, 0, '');
    b.s('#5a2018', K.WOOD); b.box(s.w - 1.3, s.h, s.d - 1.2, 0, yy + 0.1, 0);
    for (let c = 0; c <= nx; c++) for (const sz of [-1, 1]) column(b, lerp(-px, px, c / nx), sz * pz, yy + 0.12, s.h - 0.1, 0.15);
    for (const sx of [-1, 1]) column(b, sx * px, 0, yy + 0.12, s.h - 0.1, 0.15);
    for (const sz of [-1, 1]) {
      windows(b, 0, yy + 0.45, sz * (s.d / 2 - 0.57), s.w - 1.5, s.h - 0.95, nx * 2, sz > 0 ? 0 : Math.PI, '#a33a26', W.r(), K.SCREEN);
      rail(b, -px, sz * (pz + 0.22), px, sz * (pz + 0.22), yy + 0.12, 0.55);
      b.s('#345a7a', K.MOSAIC, 0.3); b.box(s.w - 0.4, 0.3, 0.12, 0, yy + s.h - 0.28, sz * pz, '');
    }
    for (const sx of [-1, 1]) { windows(b, sx * (s.w / 2 - 0.62), yy + 0.45, 0, s.d - 1.4, s.h - 0.95, 4, (sx * Math.PI) / 2, '#a33a26', W.r(), K.SCREEN); rail(b, sx * (px + 0.22), -pz, sx * (px + 0.22), pz, yy + 0.12, 0.55); }
    brackets(b, s.w - 0.4, s.d - 0.3, yy + s.h - 0.04, 0.62);
    for (let c = 0; c < nx; c++) for (const sz of [-1, 1]) if (i < 2) lantern(b, lerp(-px, px, (c + 0.5) / nx), yy + s.h - 0.55, sz * (pz + 0.15), 0.21);
    yy += s.h + 0.16;
    const next = S[i + 1];
    if (next) { skirt(b, { w: next.w + 0.5, d: next.d + 0.5, y: yy, h: 0.95, over: (s.w - next.w) / 2 + 0.95, lift: 0.5, led: true, color: '#59635c' }); yy += 0.55; }
    else roof(b, { w: s.w, d: s.d, y: yy, h: 2.35, over: 1.05, lift: 0.7, led: true, ridge: 0.42, beasts: true, nu: 12, color: '#59635c' });
  });
  W.signs.put(b, '廣濟樓', { y: GATE_H + 2.95 + 0.72 + 1.75, z: S[1].d / 2 + 0.42, h: 0.62, bg: '#1d3b57', fg: '#f1c667', border: '#d9a441', glow: 1.2 });
  b.pop();
  W.lamp(WALL_X + 5, 0, 7.5, [1, 0.58, 0.24], 1.1); W.lamp(WALL_X - 5, 0, 7.5, [1, 0.58, 0.24], 1.0); W.lamp(WALL_X, 0, 6, [1, 0.62, 0.3], 0.7);
  keep(-39.5, -47, -30.5, 64);

  // --- quay, embankment and river steps ---------------------------------------
  b.s('#a0978a', K.BRICK);
  for (let z = -56; z < 72; z += 2) {
    const xa = shoreW(z), xc = shoreW(z + 2);
    b.s('#9a9184', K.BRICK); b.quad([xa + 0.45, -2.6, z], [xa + 0.05, CITY + 0.02, z], [xc + 0.05, CITY + 0.02, z + 2], [xc + 0.45, -2.6, z + 2], [[0, 0], [0, 4.8], [2, 4.8], [2, 0]]);
    b.quad([xc + 0.45, -2.6, z + 2], [xc + 0.05, CITY + 0.02, z + 2], [xa + 0.05, CITY + 0.02, z], [xa + 0.45, -2.6, z], [[0, 0], [0, 4.8], [2, 4.8], [2, 0]]);
    b.s('#bdb4a4', K.PAVE); b.quad([xa - 3.3, CITY + 0.06, z], [xc - 3.3, CITY + 0.06, z + 2], [xc + 0.1, CITY + 0.06, z + 2], [xa + 0.1, CITY + 0.06, z], [[0, z], [0, z + 2], [3.4, z + 2], [3.4, z]]);
    const gap = Math.abs(z + 1) < 3.2 || [-22, 18, 40].some((s) => Math.abs(z + 1 - s) < 2.2);
    if (!gap && z > -54 && z < 66) { rail(b, xa - 0.06, z, xc - 0.06, z + 2, CITY + 0.05, 0.62, '#c9c1b1'); b.s('#c9c1b1', K.PLAIN); b.box(0.2, 0.84, 0.2, xa - 0.06, CITY, z); b.sphere(0.13, 6, xa - 0.06, CITY + 0.92, z); }
  }
  for (const s of [-22, 18, 40]) { const x = shoreW(s); for (let i = 0; i < 9; i++) { b.s('#aaa091', K.PAVE); b.box(0.5, 2.6, 4, x + 0.25 + i * 0.42, CITY - 2.6 - i * 0.27, s); } W.river.stampFoam(x + 3.5, s, 3, 0.5); }
  const mesh = cityMesh(b, { reflect: true });
  W.scene.add(mesh);
  W.pick(mesh, 'gate');
}
