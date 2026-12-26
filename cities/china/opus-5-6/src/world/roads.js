// Ring road, Jinshan road bridge, east-bank road, plus street furniture and the dragon kiln.
import { Builder, K, cityMesh } from './deps.js';
import { hall, lantern, rail, PAL, roof, column, windows } from './kit.js';
import { CITY, EAST, keep, shoreE, shoreW, height, ellipse, PAGODA, inRiver } from './layout.js';
import { Path, lerp, smooth, TAU } from '../core/util.js';
import { courtyard, walkup } from './street.js';

export const RING = { x0: -79, x1: -41.6, z0: -53.5, z1: 57.5 };
export const NB = { z: -50, y: 4.6 }; // northern road bridge
export const eastX = (z) => shoreE(z) + 5.4 + smooth(24, 40, z) * 3 - smooth(44, 60, z) * 1.5;

// Road surface height for vehicles anywhere on the network
export function roadY(x, z) {
  const w = shoreW(NB.z), e = shoreE(NB.z);
  if (Math.abs(z - NB.z) < 9 && x > w - 8 && x < e + 10) {
    const up = smooth(w - 8, w + 3, x) * smooth(e + 9.5, e + 1.5, x) * smooth(9, 3, Math.abs(z - NB.z));
    return lerp(x < 0 ? CITY : EAST, NB.y, up) + 0.07;
  }
  return (x < 0 ? CITY : EAST) + 0.07;
}

export function buildRoads(W) {
  const b = new Builder(120000);
  const strip = (path, w, color, dy = 0.05, kind = K.ASPHALT, yf = roadY) => {
    const n = Math.round(path.len / 1.2), q = {}; let prev = null;
    b.s(color, kind);
    for (let i = 0; i <= n; i++) {
      path.at((i / n) * path.len - (path.closed && i === n ? 1e-4 : 0), q);
      const yy = yf(q.x, q.z) - 0.07 + dy, L = [q.x + q.dz * (w / 2), yy, q.z - q.dx * (w / 2)], R = [q.x - q.dz * (w / 2), yy, q.z + q.dx * (w / 2)];
      if (prev) {
        b.quad(prev[1], R, L, prev[0], [[0, 0], [0, 1], [w, 1], [w, 0]]);
        if (yy > 2.5 && w > 5 && height(q.x, q.z) > 0.6) { b.s('#b5ab9b', K.BRICK); const dn = (p) => [p[0], p[1] - 3.4, p[2]]; b.quad(dn(L), dn(prev[0]), prev[0], L); b.quad(dn(prev[1]), dn(R), R, prev[1]); b.s(color, kind); }
      }
      prev = [L, R];
    }
  };
  const { x0, x1, z0, z1 } = RING;
  const ring = Path.rounded([[x1, z1], [x1, z0], [x0, z0], [x0, z1]], 4, true);
  strip(ring, 4.6, '#b9b0a2', 0.04, K.PAVE); strip(ring, 3.7, '#5b5a58', 0.07);
  const cross = Path.rounded([[x1, -50], [-30, -50], [0, -50], [40, -50], [eastX(-50) - 3, -50], [eastX(-46), -44], ...[-36, -26, -16, -6, 4, 14, 24, 34, 44].map((z) => [eastX(z), z]), [eastX(54), 54]], 5);
  strip(cross, 5.2, '#b9b0a2', 0.04, K.PAVE); strip(cross, 4.3, '#5b5a58', 0.07);
  // turning circle at the south end
  const ex = eastX(56), ez = 56; b.s('#5b5a58', K.ASPHALT); b.at(ex, EAST + 0.075, ez); b.disc(3.4, 26, 0, 0, 0, 1); b.s('#7f9a55', K.EARTH); b.cyl(1.0, 0.9, 0.35, 14); b.pop();
  // dashes
  const dash = (p, off = 0) => { const q = {}; for (let s = 1; s < p.len - 1; s += 2.4) { p.at(s, q); b.at(q.x, roadY(q.x, q.z) + 0.012, q.z, q.h); b.s('#d9d2c2', K.PLAIN); b.quad([-0.05 + off, 0, 0.55], [0.05 + off, 0, 0.55], [0.05 + off, 0, -0.55], [-0.05 + off, 0, -0.55]); b.pop(); } };
  dash(cross); dash(ring);
  const q = {}; for (let s = 0; s < cross.len; s += 1.5) { cross.at(s, q); keep(q.x - 3.2, q.z - 3.2, q.x + 3.2, q.z + 3.2); }
  for (let s = 0; s < ring.len; s += 1.5) { ring.at(s, q); keep(q.x - 2.6, q.z - 2.6, q.x + 2.6, q.z + 2.6); }
  keep(ex - 4.4, ez - 4.4, ex + 4.4, ez + 4.4);
  W.cross = cross; W.ring = ring;

  // --- the northern bridge: low modern arches ------------------------------------
  const w = shoreW(NB.z), e = shoreE(NB.z), span = (e + 2 - (w - 1)) / 5;
  for (let i = 0; i < 5; i++) {
    const a = w - 1 + i * span, c = a + span;
    const poly = [[a, NB.y - 0.12], [a, -0.4]]; const inner = [];
    for (let k = 0; k <= 12; k++) { const t = k / 12; inner.push([lerp(a + 0.7, c - 0.7, t), -0.4 + Math.sin(t * Math.PI) * (NB.y - 0.9)]); }
    const P = [...poly, ...inner, [c, -0.4], [c, NB.y - 0.12]];
    b.s('#c9c2b4', K.PLASTER, 0.3); b.at(0, 0, NB.z); b.extrude(P, 5.0); b.pop();
    W.river.stampFoam(a, NB.z, 3, 0.8);
    b.s('#ffc070', K.LED); for (const s of [-1, 1]) { b.at(0, 0, NB.z + s * 2.56); b.tube(inner.map((p) => [p[0], p[1] - 0.12, 0]), 0.045, 3, false); b.pop(); }
  }
  for (const s of [-1, 1]) { rail(b, w - 6, NB.z + s * 2.5, w + 2, NB.z + s * 2.5, CITY + 1.1, 0.5, '#d8d2c4'); for (let x = w + 2; x < e - 4; x += 4) rail(b, x, NB.z + s * 2.5, x + 4, NB.z + s * 2.5, NB.y, 0.5, '#d8d2c4'); }

  // --- lamp posts -----------------------------------------------------------------
  const post = (x, z, ry, y) => {
    b.at(x, y, z, ry); b.s('#38433f', K.PLAIN); b.cyl(0.09, 0.05, 3.4, 6); b.tube([[0, 3.3, 0], [0, 3.6, 0.3], [0, 3.62, 0.75]], 0.045, 4);
    b.s('#ffcf90', K.LAMP); b.sphere(0.16, 7, 0, 3.45, 0.78); b.s('#c8371f', K.FABRIC); b.box(0.03, 0.8, 0.38, 0, 2.2, 0.28, ''); b.pop();
    W.lamp(x + Math.sin(ry) * 0.8, z + Math.cos(ry) * 0.8, 5, [1, 0.7, 0.4], 0.8);
  };
  for (let z = -40; z < 56; z += 10.5) if (Math.abs(z - 2) > 7) post(-39.2, z, -Math.PI / 2, CITY);
  for (let z = -46; z < 52; z += 11) post(-76.95, z, -Math.PI / 2, CITY);
  for (let s = 8; s < cross.len - 4; s += 10) { cross.at(s, q); const k = Math.round(s / 10) % 2 ? 1 : -1; const lx = q.x + q.dz * 2.55 * k, lz = q.z - q.dx * 2.55 * k; post(lx, lz, q.h + (k > 0 ? -Math.PI / 2 : Math.PI / 2), roadY(q.x, q.z) - 0.05); }

  // --- blue-and-white street name plates, bus stop, bins, bikes ---------------------
  const plate = (x, z, t, ry = 0) => { b.at(x, CITY, z, ry); b.s('#4a5552', K.PLAIN); b.cyl(0.05, 0.05, 2.1, 5); W.signs.put(b, t, { y: 2.0, h: 0.42, both: true, bg: '#1f4f94', fg: '#ffffff', glow: 0.5 }); b.pop(); };
  plate(-62, 4.6, '太平路'); plate(-43.8, 9.4, '東門街'); plate(-33.7, 14.6, '一江'); plate(-76.8, 4.2, '開元路');
  b.at(-39.0, CITY, 20, -Math.PI / 2); b.s('#38433f', K.PLAIN); for (const s of [-1, 1]) b.box(0.08, 2.1, 0.08, s * 1.5, 0, -0.3); b.s(PAL.tile, K.TILE); b.box(3.6, 0.1, 1.3, 0, 2.1, 0, ''); b.s('#2b5fa0', K.LAMP); b.box(0.9, 1.5, 0.06, -0.95, 0.4, -0.3, ''); b.s('#7a4a2e', K.WOOD); b.box(1.6, 0.08, 0.35, 0.5, 0.42, -0.2, ''); b.pop();

  // --- east-bank village and the dragon kiln -----------------------------------------
  let seed = 300;
  for (const [x, z, ry, big] of [[80, 5.6, -Math.PI / 2], [91.5, 6.8, -Math.PI / 2], [80, 16.4, -Math.PI / 2], [79.5, 26.4, -Math.PI / 2, true], [63, -34, -Math.PI / 2]]) {
    if (ellipse(x + 4, z + 4) > 0.97) continue;
    if (Math.abs(height(x, z) - EAST) > 1.2) continue;
    big ? walkup(b, W, { x, z, ry, w: 6.4, d: 6, floors: 3, seed: seed++ }) : courtyard(b, W, { x, z, ry, w: 7.6, d: 7.8, seed: seed++ });
    keep(x - 4.4, z - 4.4, x + 4.4, z + 4.4);
  }
  // Song-dynasty style dragon kiln climbing the hillside
  {
    const kx = 88, kz = 27, n = 9; keep(84, 21, 99, 32);
    const len = n * 1.15 + 0.5, hy = (x) => { let q = 0; for (let k = -3; k <= 3; k++) q += height(x + k * 0.6, kz); return q / 7 - 0.12; }; // the vault follows a smoothed line up the slope
    b.s('#a8664a', K.BRICK, 0.3); b.grid((u, v) => { const x = kx - 0.6 + v * len, a = Math.PI * u, ch = 1 + 0.055 * Math.abs(Math.sin((v * n) * Math.PI)); return [x, hy(x) + Math.sin(a) * 1.4 * ch - 0.15, kz - Math.cos(a) * 1.2 * ch]; }, 14, 72, { flip: false, uv: (u, v) => [v * len, u * 3.9] });
    for (let i = 0; i < n; i++) { const x = kx + (i + 0.45) * 1.15; b.s('#6d3f2c', K.BRICK); b.box(0.34, 0.42, 0.14, x, hy(x) + 0.5, kz + 1.1, ''); b.s('#ff8a3a', K.LAMP); b.box(0.2, 0.24, 0.05, x, hy(x) + 0.58, kz + 1.19, ''); if (i % 3 === 1) { b.s('#7a5a3a', K.WOOD); for (let k = 0; k < 4; k++) b.box(0.5, 0.09, 0.09, x + 0.5, height(x + 0.5, kz + 1.8) + (k >> 1) * 0.1, kz + 1.75 + (k % 2) * 0.12, ''); } }
    const y0 = height(kx - 0.6, kz); b.s('#8a4a30', K.BRICK); b.at(kx - 0.65, y0 - 0.1, kz, -Math.PI / 2); b.box(2.5, 1.6, 0.3); b.s('#ff6a1c', K.LAMP); b.box(0.8, 0.7, 0.06, 0, 0.1, 0.16, ''); b.pop();
    const cxx = kx + n * 1.15, y1 = height(cxx, kz); b.s('#8a4a30', K.BRICK); b.cyl(0.75, 0.5, 3.4, 10, cxx, y1, kz); W.smoke.push({ x: cxx, y: y1 + 3.5, z: kz, kind: 'kiln' });
    for (let i = 0; i < 26; i++) { const x = kx - 2.6 + (i % 7) * 0.62, z = kz + 2.6 + Math.floor(i / 7) * 0.6, y = height(x, z); b.s(['#e9efe9', '#6f8fb0', '#9fc0ae', '#b4532e'][i % 4], K.GLAZE); b.lathe([[0.1, 0], [0.2, 0.18], [0.22, 0.34], [0.1, 0.5], [0.14, 0.58]], 12, x, y, z); }
    W.lamp(kx - 1.6, kz, 4, [1, 0.42, 0.12], 1.4); W.lamp(kx + 4, kz + 1.5, 4, [1, 0.45, 0.15], 0.8);
  }
  const m = cityMesh(b, { reflect: true }); W.scene.add(m); W.pick(m, 'eastbank');
}
