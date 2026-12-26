// Kaiyuan Temple, Han Yu's temple, Phoenix Pagoda, the opera stage, the northern lantern pavilion and the islet terrace.
import { Builder, K, cityMesh } from './deps.js';
import { roof, polyRoof, skirt, column, lantern, rail, brackets, windows, PAL, finial, hall, archBlock } from './kit.js';
import { CITY, EAST, keep, TEMPLE, PAGODA, ISLET, height } from './layout.js';
import { lerp, TAU } from '../core/util.js';

function greatHall(b, W, { w, d, h, y = 0, x = 0, z = 0, ry = 0, double = true, color = PAL.tileGold, name, wall = '#9c3a26', nx = 5, led = false }) {
  b.at(x, y, z, ry);
  b.s('#b9b0a0', K.BRICK); b.box(w + 2.6, 0.7, d + 2.6, 0, 0, 0); b.s('#c4bbaa', K.PAVE); b.box(w + 2.7, 0.06, d + 2.7, 0, 0.7, 0);
  for (let i = 0; i < 5; i++) { b.s('#c4bbaa', K.PAVE); b.box(3.4, 0.76 - i * 0.15, 0.34, 0, 0, d / 2 + 1.45 + i * 0.34); }
  for (const s of [-1, 1]) { rail(b, s * 1.9, d / 2 + 1.2, s * (w / 2 + 1.2), d / 2 + 1.2, 0.76, 0.5, '#cfc7b6'); rail(b, s * (w / 2 + 1.2), -d / 2 - 1.2, s * (w / 2 + 1.2), d / 2 + 1.2, 0.76, 0.5, '#cfc7b6'); }
  const Y = 0.76;
  b.s(wall, K.PLASTER, 0.3); b.box(w - 1.5, h, d - 1.6, 0, Y, -0.15);
  for (let i = 0; i <= nx; i++) for (const s of [-1, 1]) column(b, lerp(-w / 2 + 0.2, w / 2 - 0.2, i / nx), s * (d / 2 - 0.2), Y, h, 0.17);
  windows(b, 0, Y + 0.1, d / 2 - 0.93, w - 1.7, h - 0.7, nx * 2, 0, '#a33a26', 0.35, K.SCREEN);
  b.s('#2f5f78', K.MOSAIC, 0.2); b.box(w, 0.34, 0.14, 0, Y + h - 0.42, d / 2 - 0.2, '');
  brackets(b, w - 0.2, d - 0.2, Y + h - 0.06, 0.55);
  let top = Y + h + 0.16;
  if (double) {
    skirt(b, { w: w - 1.8, d: d - 1.8, y: top, h: 1.1, over: 1.95, lift: 0.5, color, led });
    top += 0.95; b.s('#7a2a1d', K.WOOD); b.box(w - 1.9, 1.15, d - 1.9, 0, top, 0); brackets(b, w - 1.8, d - 1.8, top + 0.85, 0.55); top += 1.1;
    roof(b, { w: w - 1.7, d: d - 1.7, y: top, h: 2.1, over: 1.0, lift: 0.62, color, ridge: 0.5, beasts: true, nu: 12, led });
  } else roof(b, { w, d, y: top, h: 1.9, over: 0.85, lift: 0.5, color, ridge: 0.42, beasts: true, nu: 12, led });
  if (name) W.signs.put(b, name, { y: Y + h - 0.95 + (double ? 1.7 : 0.1), z: d / 2 + (double ? 0.35 : 0.06), h: 0.66, bg: '#22201e', fg: '#f1c667', border: '#d9a441', glow: 0.9 });
  for (let i = 0; i < nx; i++) lantern(b, lerp(-w / 2 + 0.2, w / 2 - 0.2, (i + 0.5) / nx), Y + h - 0.85, d / 2, 0.22);
  b.pop();
}

export function incense(b, W, x, y, z, s = 1) {
  b.at(x, y, z, 0, s);
  b.s('#4a4640', K.CLAY); b.lathe([[0.3, 0], [0.42, 0.1], [0.3, 0.3], [0.62, 0.62], [0.7, 0.95], [0.64, 1.02], [0.5, 0.95], [0.01, 0.9]], 12);
  for (const sx of [-1, 1]) b.tube([[sx * 0.62, 0.8, 0], [sx * 0.88, 0.95, 0], [sx * 0.82, 1.25, 0]], 0.06, 5);
  b.s('#c0392b', K.LAMP); for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU; b.cyl(0.014, 0.014, 0.45, 3, Math.cos(a) * 0.3, 0.9, Math.sin(a) * 0.3); }
  b.pop();
  W.smoke.push({ x, y: y + 1.5 * s, z, kind: 'incense' });
}

export function buildTemples(W) {
  const b = new Builder(300000), y = CITY, r = W.r;
  // --- Kaiyuan Temple -----------------------------------------------------------
  const cx = -93, Z = -2;
  keep(-107, -22, -80, 17.5);
  b.s('#bfb5a3', K.PAVE); b.box(25.6, 0.09, 38, cx, y, Z);
  // red outer wall with tile cap
  const wallSeg = (x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0), ry = Math.atan2(-(z1 - z0), x1 - x0); b.at((x0 + x1) / 2, y, (z0 + z1) / 2, ry); b.s('#a8452d', K.PLASTER, 0.4); b.box(L, 1.7, 0.3); b.s(PAL.tile, K.TILE); for (const s of [1, -1]) b.quad(...(s > 0 ? [[-L / 2, 1.66, 0.42], [L / 2, 1.66, 0.42], [L / 2, 2.0, 0], [-L / 2, 2.0, 0]] : [[L / 2, 1.66, -0.42], [-L / 2, 1.66, -0.42], [-L / 2, 2.0, 0], [L / 2, 2.0, 0]])); b.pop(); };
  wallSeg(-105.6, 15, -99, 16.5); wallSeg(-87, 16.5, -80.4, 16.5); wallSeg(-80.4, 16.5, -80.4, -21); wallSeg(-105.6, -20, -105.6, 15);
  greatHall(b, W, { w: 10.5, d: 4.4, h: 2.7, x: cx, y, z: 14.4, double: false, name: '開元鎮國禪寺', nx: 5, color: '#a8823a', led: true });
  greatHall(b, W, { w: 13, d: 7.8, h: 3.4, x: cx, y, z: -5.2, double: true, name: '開元寺', nx: 5, led: true });
  greatHall(b, W, { w: 12, d: 4.6, h: 2.7, x: cx, y, z: -17, double: false, nx: 5, color: '#a8823a' });
  for (const s of [-1, 1]) { // side galleries
    b.at(cx + s * 11, y, 1.2, (-s * Math.PI) / 2); b.s('#a8452d', K.PLASTER, 0.2); b.box(17, 2.2, 1.4, 0, 0, -0.5, 'yYZ'); windows(b, 0, 0.3, 0.21, 16.6, 1.7, 14, 0, '#8c2f22', 0.6 + s * 0.2, K.SCREEN); for (let i = 0; i <= 8; i++) column(b, -8.4 + i * 2.1, 1.0, 0, 2.2, 0.1); roof(b, { w: 17.4, d: 2.8, y: 2.2, h: 0.95, over: 0.4, type: 'gable', nu: 1, ridge: 0.2 }); for (let i = 0; i < 6; i++) lantern(b, -7 + i * 2.8, 1.8, 1.1, 0.16); b.pop();
  }
  // Tang dharani pillars
  for (const s of [-1, 1]) for (const z of [8.6, 3.2]) { b.s('#a39a8b', K.ROCK); b.at(cx + s * 5.2, y, z); b.lathe([[0.8, 0], [0.8, 0.3], [0.55, 0.42], [0.42, 0.6], [0.34, 0.7], [0.34, 1.9], [0.62, 2.0], [0.62, 2.12], [0.3, 2.2], [0.3, 2.8], [0.52, 2.9], [0.5, 3.0], [0.22, 3.1], [0.2, 3.5], [0.3, 3.62], [0.02, 4.1]], 8); b.pop(); }
  incense(b, W, cx, y + 0.1, 5.4, 1.3);
  for (const [px, pz] of [[cx, 9], [cx - 6, 5], [cx + 6, 5], [cx, -11.5], [cx, 1]]) W.lamp(px, pz, 5.2, [1, 0.6, 0.28], 0.75);
  // --- Opera stage --------------------------------------------------------------
  keep(-56, 20, -43, 42);
  b.at(-49.6, y, 24.2);
  b.s('#7a4a2e', K.WOOD); b.box(8.4, 1.25, 5.2); b.s('#a5764a', K.WOOD, 0.7); b.box(8.5, 0.06, 5.3, 0, 1.25, 0);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) column(b, sx * 3.9, sz * 2.3, 1.3, 3.0, 0.15);
  b.s('#a32a1e', K.FABRIC); b.box(7.6, 2.8, 0.1, 0, 1.3, -2.0, ''); b.s('#e0b04a', K.FABRIC); b.box(3.0, 2.0, 0.06, 0, 1.7, -1.92, '');
  b.s('#2f6b62', K.FABRIC); for (const s of [-1, 1]) b.grid((u, v) => [s * (2.0 + u * 1.7), 1.3 + v * 2.7, -1.8 + Math.sin(u * 20) * 0.08], 16, 1, { flip: s < 0 });
  b.s('#c2391f', K.FABRIC); b.grid((u, v) => [lerp(-3.85, 3.85, u), 4.25 - v * (0.55 + 0.18 * Math.abs(Math.sin(u * 15.7))), 2.36], 40, 1, { flip: true });
  b.grid((u, v) => [lerp(-3.85, 3.85, u), 4.25 - v * (0.55 + 0.18 * Math.abs(Math.sin(u * 15.7))), 2.34], 40, 1);
  brackets(b, 7.8, 4.6, 4.2, 0.6);
  roof(b, { w: 8.2, d: 5, y: 4.5, h: 2.0, over: 0.9, lift: 0.75, led: true, ridge: 0.5, beasts: true, nu: 12, color: PAL.tileGreen });
  W.signs.put(b, '老香潮戲班', { y: 4.55, z: 2.5, h: 0.6, bg: '#22201e', fg: '#f1c667', border: '#d9a441', glow: 1.2 });
  for (let i = 0; i < 5; i++) lantern(b, -3.2 + i * 1.6, 3.55, 2.5, 0.24);
  b.pop();
  W.lamp(-49.6, 25, 6.5, [1, 0.72, 0.42], 1.5); W.lamp(-49.6, 33, 6, [1, 0.6, 0.3], 0.6);
  // benches for the audience
  for (let j = 0; j < 4; j++) for (const s of [-1, 1]) { b.s('#7a4a2e', K.WOOD); b.box(3.2, 0.07, 0.3, -49.6 + s * 2.1, y + 0.4, 30.4 + j * 1.7, ''); for (const k of [-1, 1]) b.box(0.08, 0.4, 0.26, -49.6 + s * 2.1 + k * 1.4, y, 30.4 + j * 1.7); }
  // --- Beige "Buddha lamp" pavilion on Jinshan --------------------------------------
  {
    const px = -43, pz = -60, gy = height(px, pz);
    b.at(px, gy - 0.4, pz, 0.6); b.s('#a79d8e', K.BRICK); b.cyl(2.9, 2.6, 1.4, 8);
    for (let s = 0; s < 3; s++) { const R = 1.8 - s * 0.32, yy = 1.4 + s * 2.2; for (let c = 0; c < 8; c++) { const a = ((c + 0.5) / 8) * TAU; column(b, Math.sin(a) * R, Math.cos(a) * R, yy, 1.7, 0.1); } b.s('#7a2a1d', K.WOOD); b.cyl(R * 0.7, R * 0.7, 1.7, 8, 0, yy, 0); if (s < 2) polyRoof(b, { n: 8, r: R, y: yy + 1.7, h: 0.6, over: 0.7, top: R * 0.75, led: true, fin: 0 }); else polyRoof(b, { n: 8, r: R, y: yy + 1.7, h: 1.7, over: 0.7, led: true, fin: 0.5 }); }
    b.s('#ffcf80', K.LAMP); b.sphere(0.5, 10, 0, 6.6, 0); b.pop();
    W.signs.put(b, '北閣佛燈', { x: px + 1.9, y: gy + 2.4, z: pz + 1.6, ry: 0.9, h: 0.5, bg: '#22201e', fg: '#f1c667', border: '#d9a441', glow: 1 });
    W.lamp(px, pz, 6, [1, 0.68, 0.35], 1.0);
  }
  const m1 = cityMesh(b, { reflect: true }); W.scene.add(m1); W.pick(m1, 'kaiyuan');

  // --- east bank ------------------------------------------------------------------
  const e = new Builder(200000);
  {
    const t = TEMPLE;
    keep(70, t.z - 4, 98, t.z + 9);
    // long flight of stone steps
    const n = 42; for (let i = 0; i < n; i++) { const k = i / n, x = lerp(72.5, 81, k); e.s('#bdb4a3', K.PAVE); e.box(8.6 / n + 0.03, 1.2, 4.2, x, lerp(EAST, t.y, (i + 1) / n) - 1.2, t.z); }
    for (const s of [-1, 1]) { e.s('#a79d8e', K.BRICK); e.beam([72.4, EAST + 0.35, t.z + s * 2.3], [81, t.y + 0.35, t.z + s * 2.3], 0.4, 0.7); for (let i = 0; i < 6; i++) { const k = (i + 0.5) / 6, x = lerp(72.5, 81, k), yy = lerp(EAST, t.y, k) + 0.6; e.s('#a79d8e', K.PLAIN); e.box(0.3, 0.6, 0.3, x, yy, t.z + s * 2.3); e.s('#ffcf90', K.LAMP); e.box(0.3, 0.26, 0.3, x, yy + 0.6, t.z + s * 2.3, ''); W.lamp(x, t.z + s * 2.3, 2.4, [1, 0.66, 0.36], 0.6); } }
    // gateway at the foot
    e.at(71.6, EAST, t.z, -Math.PI / 2); for (const x of [-2.6, -1.1, 1.1, 2.6]) { e.s(PAL.granite, K.ROCK); e.box(0.3, Math.abs(x) < 2 ? 4.2 : 3.2, 0.34, x, 0, 0); } e.box(5.5, 0.3, 0.36, 0, 2.7, 0, ''); e.box(2.5, 0.3, 0.36, 0, 3.75, 0, ''); W.signs.put(e, '韓文公祠', { y: 3.35, z: 0.2, h: 0.66, bg: '#22201e', fg: '#f1c667', border: '#d9a441', glow: 1 });
    roof(e, { w: 2.6, d: 0.7, y: 4.2, h: 0.55, over: 0.35, type: 'hip', ridge: 0.2, led: true, nu: 6 }); for (const s of [-1, 1]) roof(e, { w: 1.5, d: 0.65, y: 3.2, h: 0.42, over: 0.28, type: 'hip', ridge: 0.15, x: s * 1.95, led: true, nu: 6 }); e.pop();
    e.s('#bdb4a3', K.PAVE); e.box(16, 0.1, 15, t.x, t.y - 0.02, t.z);
    greatHall(e, W, { w: 10, d: 5.6, h: 3.0, x: t.x + 1.6, y: t.y, z: t.z, ry: -Math.PI / 2, double: false, name: '韓文公祠', nx: 5, color: '#59635c', wall: '#d8cdb8', led: true });
    for (const s of [-1, 1]) e.at(t.x - 3, t.y, t.z + s * 6, s > 0 ? Math.PI : 0), hall(e, { w: 6, d: 2.4, h: 2.1, rh: 0.9, gable: 'fire', rnd: 0.4 }), e.pop();
    // Han Yu in bronze, scroll in hand, facing the river he freed of crocodiles
    e.at(t.x - 5.2, t.y, t.z, -Math.PI / 2); e.s('#a79d8e', K.BRICK); e.box(1.3, 0.9, 1.1); e.s('#5b5a45', K.CLAY); e.lathe([[0.42, 0], [0.4, 0.5], [0.34, 1.1], [0.36, 1.4], [0.16, 1.6]], 10, 0, 0.9, 0); e.sphere(0.2, 9, 0, 2.7, 0, 1.2); e.box(0.34, 0.2, 0.26, 0, 2.86, -0.02, ''); e.box(0.7, 0.05, 0.06, 0, 2.96, -0.1, ''); e.tube([[0.34, 2.2, 0], [0.44, 1.85, 0.2], [0.2, 1.8, 0.4]], 0.11, 6); e.tube([[-0.34, 2.2, 0], [-0.5, 1.8, 0.05]], 0.11, 6); e.s('#d8c79a', K.FABRIC); e.box(0.12, 0.5, 0.12, 0.2, 1.6, 0.45, ''); e.pop();
    for (const [px, pz] of [[t.x - 5, t.z], [t.x, t.z + 5], [t.x, t.z - 5]]) W.lamp(px, pz, 5, [1, 0.62, 0.3], 0.8);
  }
  // --- Phoenix Pagoda ---------------------------------------------------------------
  {
    const { x, z } = PAGODA; keep(x - 6, z - 6, x + 6, z + 6);
    e.at(x, EAST - 0.1, z);
    e.s('#a79d8e', K.BRICK); e.cyl(4.4, 4.1, 0.9, 8); e.s('#bdb4a3', K.PAVE); e.disc(4.1, 8, 0, 0.92, 0);
    let yy = 0.9, R = 2.75;
    for (let s = 0; s < 7; s++) {
      const h = 2.75 - s * 0.2, R1 = R * 0.965;
      for (let q = 0; q < 8; q++) {
        const a0 = ((q - 0.5) / 8) * TAU, a1 = ((q + 0.5) / 8) * TAU, am = (q / 8) * TAU, ap = R * Math.cos(Math.PI / 8);
        e.s('#d9c7a3', K.BRICK); e.quad([Math.sin(a0) * R, yy, Math.cos(a0) * R], [Math.sin(a1) * R, yy, Math.cos(a1) * R], [Math.sin(a1) * R1, yy + h, Math.cos(a1) * R1], [Math.sin(a0) * R1, yy + h, Math.cos(a0) * R1]);
        e.s('#8c3a26', K.PLAIN); e.beam([Math.sin(a1) * R * 1.01, yy, Math.cos(a1) * R * 1.01], [Math.sin(a1) * R1 * 1.01, yy + h, Math.cos(a1) * R1 * 1.01], 0.17, 0.17);
        // arched door on alternate faces, glowing by night
        e.push(); e.rot(0, am, 0);
        const dz = ap + 0.03, dh = h * 0.56, dw = R * 0.24, lit = (q + s) % 2 === 0;
        e.s(lit ? '#ffb869' : '#6b5a45', lit ? K.LAMP : K.PLAIN); if (lit) e.s('#8a5a30', K.WINDOW, 0.1 + ((q * 7 + s * 3) % 10) * 0.09);
        const o = e.v(0, yy + dh * 0.5 + 0.2, dz, 0, 0, 1, 0.5, 0.5); const pts = [[-dw, 0.25], [dw, 0.25], [dw, dh * 0.7], [dw * 0.7, dh * 0.92], [0, dh], [-dw * 0.7, dh * 0.92], [-dw, dh * 0.7]];
        pts.forEach((p) => e.v(p[0], yy + p[1], dz - (p[1] / h) * (ap - R1 * Math.cos(Math.PI / 8)), 0, 0, 1, 0.5 + (p[0] / dw) * 0.42, p[1] / dh)); for (let k = 0; k < pts.length; k++) e.f(o, o + 1 + k, o + 1 + ((k + 1) % pts.length));
        e.pop();
      }
      yy += h;
      // corbelled eave with balustrade
      e.s('#b9a27c', K.BRICK); e.cyl(R1, R1 + 0.55, 0.3, 8, 0, yy, 0, 'Y');
      e.push(); e.rot(0, 0, 0); polyRoof(e, { n: 8, r: (R1 + 0.15) * Math.cos(Math.PI / 8), y: yy + 0.24, h: 0.34, over: 0.62, top: R1 * 0.86, lift: 0.22, color: '#6e6a5e', led: true, fin: 0, a0: 0 }); e.pop();
      yy += 0.5; R = R1 * 0.945;
      if (s < 6) for (let q = 0; q < 8; q++) { const a0 = ((q - 0.5) / 8) * TAU, a1 = ((q + 0.5) / 8) * TAU, rr = R + 0.42; rail(e, Math.sin(a0) * rr, Math.cos(a0) * rr, Math.sin(a1) * rr, Math.cos(a1) * rr, yy - 0.02, 0.4, '#cbbd9d'); }
    }
    polyRoof(e, { n: 8, r: R * 0.95, y: yy - 0.2, h: 1.7, over: 0.6, lift: 0.3, color: '#6e6a5e', led: true, fin: 0 });
    e.s('#4f6b5f', K.GLAZE); e.lathe([[0.5, 0], [0.55, 0.3], [0.25, 0.55], [0.48, 1.0], [0.52, 1.3], [0.2, 1.75], [0.34, 2.05], [0.3, 2.3], [0.06, 2.6], [0.02, 3.3]], 12, 0, yy + 1.4, 0);
    e.pop();
    W.lamp(x, z, 7, [1, 0.62, 0.3], 0.9);
  }
  // --- Phoenix Terrace on the islet --------------------------------------------------
  {
    const x = ISLET.x, z = ISLET.z - 5, gy = height(x, z);
    e.at(x, gy - 0.3, z); e.s('#a79d8e', K.BRICK); e.box(5, 1.5, 5); e.s('#bdb4a3', K.PAVE); e.box(5.1, 0.05, 5.1, 0, 1.5, 0);
    for (const s of [-1, 1]) { rail(e, -2.4, s * 2.4, 2.4, s * 2.4, 1.52, 0.45, '#cfc7b6'); rail(e, s * 2.4, -2.4, s * 2.4, 2.4, 1.52, 0.45, '#cfc7b6'); }
    for (let c = 0; c < 6; c++) { const a = ((c + 0.5) / 6) * TAU; column(e, Math.sin(a) * 1.5, Math.cos(a) * 1.5, 1.5, 2.2, 0.11); }
    polyRoof(e, { n: 6, r: 1.45, y: 3.7, h: 1.6, over: 0.7, led: true, color: PAL.tileGreen, fin: 0.45 }); W.signs.put(e, '鳳凰臺', { y: 3.2, z: 1.5, h: 0.45, bg: '#22201e', fg: '#f1c667', border: '#d9a441', glow: 1 });
    e.pop(); W.lamp(x, z, 5, [1, 0.62, 0.3], 0.8);
  }
  const m2 = cityMesh(e, { reflect: true }); W.scene.add(m2); W.pick(m2, 'hanyu');
}
