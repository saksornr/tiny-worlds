// Architectural vocabulary of old Chaozhou: curved tile roofs, porcelain-mosaic ridges, "five element" gables,
// lacquered columns, lattice, lanterns. Everything is drawn into a Builder.
import { K } from '../core/builder.js';
import { lerp, clamp, TAU } from '../core/util.js';

export const PAL = {
  tile: '#5d6460', tileWarm: '#6f655a', tileGreen: '#4d6f5a', tileGold: '#b98a35', red: '#8c2f22', redDeep: '#6d231b', wood: '#6b4029', woodDark: '#432a1d',
  stone: '#b3aa9c', stoneDark: '#8f877b', plaster: '#e4ddcd', plasterGrey: '#c7c1b3', gold: '#d9a441', granite: '#a89f92', brick: '#9a938a', lantern: '#e2321c', lanternWarm: '#ffb054',
};
const prof = (v) => 0.58 * v + 0.42 * v * v;

// Curved Chinese roof. type: 'hip' | 'xie' (hip-and-gable) | 'gable'. Ridge runs along x.
export function roof(b, o) {
  const { w, d, y = 0, h = 1.2, over = 0.55, lift = 0.38, type = 'xie', color = PAL.tile, ridge = 0.3, led = false, mosaic = true, x = 0, z = 0, nu = 8, beasts = false, under = PAL.redDeep, rc = '#7d8580' } = o;
  const W = w + over * 2, D = d + over * 2;
  const v0 = type === 'xie' ? 0.46 : 1;
  const G = type === 'hip' ? Math.max(0, (W - D) / 2) : type === 'gable' ? W / 2 : Math.max(W / 2 - (D / 2) * v0 * 0.95, W * 0.2);
  const cl = (s, v) => (type === 'gable' ? 0 : Math.pow(Math.abs(s), 5) * (1 - v) * (1 - v));
  const vs = type === 'xie' ? [0, 0.15, 0.3, v0, v0 + 0.001, 0.65, 0.82, 1] : [0, 0.17, 0.36, 0.58, 0.8, 1];
  const half = (v) => (type === 'gable' ? W / 2 : type === 'hip' ? lerp(W / 2, G, v) : v <= v0 ? lerp(W / 2, G, v / v0) : G);
  const sl = Math.hypot(D / 2, h);
  b.at(x, y, z);
  for (const sg of [1, -1]) {
    const F = (dy) => (u, vi) => {
      const v = vs[Math.round(vi * (vs.length - 1))], s = (u * 2 - 1) * sg, c = cl(s, v);
      return [s * half(v) + Math.sign(s) * c * 0.22, prof(v) * h + c * lift + dy, sg * (lerp(D / 2, 0, v) + c * 0.22)];
    };
    b.s(color, K.TILE);
    b.grid(F(0), nu, vs.length - 1, { uv: (u, vi, p) => [p[0], vs[Math.round(vi * (vs.length - 1))] * sl] });
    b.s(under, K.WOOD);
    b.grid((u, v) => { const f = F(-0.13)(u, v > 0.5 ? 2 / (vs.length - 1) : 0); return f; }, nu, 1, { flip: true, uv: (u, v, p) => [p[2], p[0]] });
    // fascia with round eave tiles
    b.s('#8b6a45', K.TILE);
    b.grid((u, v) => { const f = F(0)(u, 0); return [f[0], f[1] - (1 - v) * 0.14, f[2]]; }, nu, 1, { uv: (u, v, p) => [p[0], v * 0.2] });
  }
  if (type !== 'gable') {
    for (const sg of [1, -1]) {
      const vm = type === 'hip' ? 1 : v0, steps = 4;
      const F = (dy) => (u, vi) => {
        const v = vi * vm, s = (u * 2 - 1) * -sg, c = cl(s, v);
        return [sg * (lerp(W / 2, G, vi) + c * 0.22), prof(v) * h + c * lift + dy, s * lerp(D / 2, 0, v) + Math.sign(s) * c * 0.22];
      };
      b.s(color, K.TILE);
      b.grid(F(0), nu, steps, { uv: (u, vi, p) => [p[2], vi * vm * sl] });
      b.s(under, K.WOOD);
      b.grid((u, v) => F(-0.13)(u, v * 0.35), nu, 1, { flip: true });
      b.s('#8b6a45', K.TILE);
      b.grid((u, v) => { const f = F(0)(u, 0); return [f[0], f[1] - (1 - v) * 0.14, f[2]]; }, nu, 1, { uv: (u, v, p) => [p[2], v * 0.2] });
      if (type === 'xie') {
        const zz = (D / 2) * (1 - v0), y0 = prof(v0) * h;
        b.s(PAL.red, K.WOOD, 0.4);
        const pts = [[zz, y0], [zz * 0.5, prof(v0 + (1 - v0) * 0.5) * h], [0, h], [-zz * 0.5, prof(v0 + (1 - v0) * 0.5) * h], [-zz, y0]];
        for (let i = 0; i < 4; i++) sg > 0 ? b.tri([G - 0.02, y0, 0], [G - 0.02, pts[i][1], pts[i][0]], [G - 0.02, pts[i + 1][1], pts[i + 1][0]]) : b.tri([-G + 0.02, y0, 0], [-G + 0.02, pts[i + 1][1], pts[i + 1][0]], [-G + 0.02, pts[i][1], pts[i][0]]);
        b.s(PAL.gold, K.GOLD); b.box(0.06, 0.26, 0.26, sg * (G + 0.02), y0 + (h - y0) * 0.42, 0, '');
      }
    }
    // corner ridges
    b.s(rc, K.PLAIN);
    for (const sx of [1, -1]) for (const sz of [1, -1]) {
      const vm = type === 'hip' ? 1 : v0, pts = [];
      for (let i = 0; i <= 5; i++) { const v = (i / 5) * vm, c = cl(1, v); pts.push([sx * (half(v) + c * 0.22), prof(v) * h + c * lift + 0.07, sz * (lerp(D / 2, 0, v) + c * 0.22)]); }
      const p0 = pts[0], p1 = pts[1];
      pts.unshift([p0[0] + (p0[0] - p1[0]) * 0.22, p0[1] + 0.2 * (lift / 0.38), p0[2] + (p0[2] - p1[2]) * 0.22]);
      b.tube(pts, 0.085, 5);
      if (type === 'xie') b.tube([[sx * G, prof(v0) * h + 0.06, sz * (D / 2) * (1 - v0)], [sx * G, prof(v0 + (1 - v0) * 0.5) * h + 0.06, sz * (D / 4) * (1 - v0)], [sx * G, h + 0.06, 0]], 0.085, 5);
      if (beasts) { b.s(PAL.gold, K.GOLD); for (let i = 1; i < 4; i++) { const q = pts[i]; b.sphere(0.09, 5, lerp(q[0], pts[i + 1][0], 0.4), lerp(q[1], pts[i + 1][1], 0.4) + 0.14, lerp(q[2], pts[i + 1][2], 0.4)); } b.s(rc, K.PLAIN); }
      if (led) { b.s('#ffc070', K.LED); b.tube(pts.map((p) => [p[0], p[1] + 0.1, p[2]]), 0.035, 3, false); b.s(rc, K.PLAIN); }
    }
    if (led) {
      b.s('#ffc070', K.LED);
      const E = [];
      for (let i = 0; i <= 10; i++) { const s = (i / 10) * 2 - 1, c = cl(s, 0); E.push([s, c]); }
      for (const sg of [1, -1]) {
        b.tube(E.map(([s, c]) => [s * (W / 2) + Math.sign(s) * c * 0.22, c * lift - 0.12, sg * (D / 2 + c * 0.22 + 0.04)]), 0.04, 3, false);
        b.tube(E.map(([s, c]) => [sg * (W / 2 + c * 0.22 + 0.04), c * lift - 0.12, s * (D / 2) + Math.sign(s) * c * 0.22]), 0.04, 3, false);
      }
    }
  }
  if (ridge && (G > 0.15 || type === 'gable')) mainRidge(b, G, h, ridge, mosaic, led);
  else finial(b, 0, h, 0, ridge * 1.4);
  b.pop();
}

// Main ridge with up-swept swallow ends and cut-porcelain mosaic
export function mainRidge(b, L, y, s = 0.3, mosaic = true, led = false) {
  const top = [], n = 10;
  for (let i = 0; i <= n; i++) { const t = (i / n) * 2 - 1; top.push([t * (L + s * 1.1), y + s * 1.05 + Math.pow(Math.abs(t), 6) * s * 1.7]); }
  const poly = [[-L, y - 0.05], [L, y - 0.05], ...top.reverse()];
  b.s(mosaic ? '#c9c0a8' : '#7d8580', mosaic ? K.MOSAIC : K.PLAIN, 0.3 + (L % 1) * 0.4);
  b.extrude(poly, 0.2);
  b.s('#6d746f', K.PLAIN);
  b.tube(top.map((p) => [p[0], p[1] + 0.03, 0]), 0.075, 4);
  if (led) { b.s('#ffc070', K.LED); b.tube(top.map((p) => [p[0], p[1] + 0.12, 0]), 0.04, 3, false); }
}
export function finial(b, x, y, z, s = 0.4) {
  b.s(PAL.gold, K.GOLD);
  b.lathe([[s * 0.55, 0], [s * 0.6, s * 0.2], [s * 0.25, s * 0.45], [s * 0.52, s * 0.9], [s * 0.28, s * 1.35], [s * 0.34, s * 1.6], [s * 0.12, s * 1.95], [0.01, s * 2.8]], 8, x, y - 0.05, z);
}
// n-sided pointed roof
export function polyRoof(b, o) {
  const { n = 6, r, y = 0, h = 1.6, over = 0.5, lift = 0.35, color = PAL.tile, x = 0, z = 0, led = false, top = 0, fin = 0.4, a0 = 0, rc = '#7d8580' } = o;
  const R = r + over, tn = Math.tan(Math.PI / n);
  b.at(x, y, z, a0);
  for (let i = 0; i < n; i++) {
    b.push(); b.rot(0, (i / n) * TAU, 0);
    const F = (dy) => (u, v) => { const s = u * 2 - 1, c = Math.pow(Math.abs(s), 5) * (1 - v) * (1 - v), D = lerp(R, top, v); return [s * D * tn * (1 + c * 0.06), prof(v) * h + c * lift + dy, D + c * 0.12]; };
    b.s(color, K.TILE); b.grid(F(0), 6, 5, { uv: (u, v, p) => [p[0], v * Math.hypot(R, h)] });
    b.s(PAL.redDeep, K.WOOD); b.grid((u, v) => F(-0.12)(u, v * 0.4), 6, 1, { flip: true });
    b.s('#8b6a45', K.TILE); b.grid((u, v) => { const f = F(0)(u, 0); return [f[0], f[1] - (1 - v) * 0.13, f[2]]; }, 6, 1, { uv: (u, v, p) => [p[0], v * 0.2] });
    const pts = []; for (let k = 0; k <= 5; k++) { const f = F(0.06)(1, k / 5); pts.push(f); }
    pts.unshift([pts[0][0] * 1.05, pts[0][1] + 0.16, pts[0][2] * 1.05]);
    b.s(rc, K.PLAIN); b.tube(pts, 0.075, 4);
    if (led) { b.s('#ffc070', K.LED); b.tube(pts.map((p) => [p[0], p[1] + 0.09, p[2]]), 0.035, 3, false); const e = []; for (let k = 0; k <= 6; k++) { const f = F(-0.1)(k / 6, 0); e.push([f[0], f[1], f[2] + 0.04]); } b.tube(e, 0.04, 3, false); }
    b.pop();
  }
  if (fin) finial(b, 0, h, 0, fin);
  b.pop();
}

export function column(b, x, z, y, h, r = 0.13, color = PAL.red) {
  b.s(PAL.stone, K.PLAIN); b.cyl(r * 1.7, r * 1.4, 0.16, 7, x, y, z);
  b.s(color, K.WOOD, 0.2); b.cyl(r, r * 0.92, h - 0.16, 7, x, y + 0.16, z, '');
}
// A pot plant or a spill of bougainvillea: small folded leaves over an egg shape
export function clump(b, r, x, y, z, R, col, n = 24, sy = 0.85) {
  const flower = !/^#[4-6]/.test(col);
  for (let i = 0; i < n; i++) {
    const ph = Math.acos(1 - (2 * (i + 0.5)) / n), th = i * 2.39996 + r() * 0.5, nx = Math.sin(ph) * Math.cos(th), ny = Math.cos(ph), nz = Math.sin(ph) * Math.sin(th), k = R * (0.78 + 0.3 * r()), s = R * (0.34 + 0.2 * r()), a = r() * TAU;
    const px = x + nx * k, py = y + ny * k * sy, pz = z + nz * k, ux = -Math.sin(th) * Math.cos(a) - nx * ny * Math.sin(a), uy = Math.sin(ph) * Math.sin(a), uz = Math.cos(th) * Math.cos(a) - nz * ny * Math.sin(a), vx = ny * uz - nz * uy, vy = nz * ux - nx * uz, vz = nx * uy - ny * ux;
    b.s(flower && r() < 0.72 ? col : r.pick(['#4c7a3a', '#5f8f40', '#3f6b30']), K.PLAIN); const sh = 0.7 + 0.3 * ny + r() * 0.12, N = [nx, ny + 0.3, nz];
    const o = b.v(px - ux * s, py - uy * s, pz - uz * s, ...N, 0, 0, sh); b.v(px + vx * s * 0.62 + nx * s * 0.2, py + vy * s * 0.62 + ny * s * 0.2, pz + vz * s * 0.62 + nz * s * 0.2, ...N, 1, 0, sh); b.v(px + ux * s, py + uy * s, pz + uz * s, ...N, 1, 1, sh); b.v(px - vx * s * 0.62 + nx * s * 0.2, py - vy * s * 0.62 + ny * s * 0.2, pz - vz * s * 0.62 + nz * s * 0.2, ...N, 0, 1, sh);
    b.f(o, o + 1, o + 2); b.f(o, o + 2, o + 3); b.f(o, o + 2, o + 1); b.f(o, o + 3, o + 2);
  }
}
export function lantern(b, x, y, z, r = 0.2, color = PAL.lantern) {
  b.s(color, K.LANTERN);
  b.lathe([[r * 0.45, -r * 0.95], [r * 0.85, -r * 0.6], [r, 0], [r * 0.85, r * 0.6], [r * 0.45, r * 0.95]], 8, x, y, z);
  b.s(PAL.gold, K.GOLD); b.cyl(r * 0.5, r * 0.5, r * 0.22, 6, x, y + r * 0.9, z); b.cyl(r * 0.45, r * 0.45, r * 0.2, 6, x, y - r * 1.1, z, '');
  b.s('#c23a20', K.FABRIC); b.cyl(0.02, r * 0.22, r * 0.9, 4, x, y - r * 2, z, '');
}
export function rail(b, ax, az, bx, bz, y, h = 0.5, color = PAL.red) {
  const L = Math.hypot(bx - ax, bz - az), ry = Math.atan2(-(bz - az), bx - ax);
  b.at((ax + bx) / 2, y, (az + bz) / 2, ry);
  b.s(color, K.WOOD, 0.5); b.box(L, 0.07, 0.1, 0, h, 0, ''); 
  b.s(color, K.LATTICE, h);
  b.quad([-L / 2, 0, 0.02], [L / 2, 0, 0.02], [L / 2, h, 0.02], [-L / 2, h, 0.02]);
  b.quad([L / 2, 0, -0.02], [-L / 2, 0, -0.02], [-L / 2, h, -0.02], [L / 2, h, -0.02]);
  b.pop();
}
// Row of small bracket blocks beneath the eaves
export function brackets(b, w, d, y, step = 0.55, color = '#3f7065') {
  for (const [L, f] of [[w, (t) => [t, d / 2]], [w, (t) => [t, -d / 2]], [d, (t) => [w / 2, t]], [d, (t) => [-w / 2, t]]]) {
    const n = Math.max(1, Math.round(L / step));
    for (let i = 0; i <= n; i++) { const [x, z] = f((i / n - 0.5) * L); b.s(i % 2 ? color : PAL.gold, i % 2 ? K.PLAIN : K.WOOD); b.box(0.18, 0.2, 0.18, x, y, z); b.box(0.32, 0.1, 0.32, x, y + 0.2, z, ''); }
  }
}
// Wall panel of repeated lattice windows (faces +z at local origin)
export function windows(b, x, y, z, w, h, n, ry, color, rnd, kind = K.WINDOW) {
  b.at(x, y, z, ry);
  b.s(color, kind, rnd);
  b.quad([-w / 2, 0, 0], [w / 2, 0, 0], [w / 2, h, 0], [-w / 2, h, 0], [[0, 0], [n, 0], [n, 1], [0, 1]]);
  b.pop();
}

// --- five-element gables ---------------------------------------------------
// The silhouettes 金 木 水 火 土 crown the side walls of Chaozhou houses.
export const GABLES = {
  metal: (t) => Math.sqrt(Math.max(0, 1 - Math.pow((t - 0.5) / 0.36, 2))) * 0.62,
  wood: (t) => (Math.abs(t - 0.5) < 0.17 ? 0.8 + 0.14 * Math.sqrt(Math.max(0, 1 - ((t - 0.5) / 0.17) ** 2)) : Math.abs(t - 0.5) < 0.3 ? 0.28 : 0),
  water: (t) => { const u = Math.abs(t - 0.5); return u < 0.14 ? 0.5 + 0.24 * Math.cos((u / 0.14) * 1.5) : u < 0.34 ? 0.16 + 0.26 * Math.sin(((u - 0.14) / 0.2) * Math.PI) : 0.04; },
  fire: (t) => { const u = Math.abs(t - 0.5); return Math.max(0.95 - u * 5.2, 0.62 - Math.abs(u - 0.2) * 6.5, 0.36 - Math.abs(u - 0.34) * 6, 0); },
  earth: (t) => (Math.abs(t - 0.5) < 0.2 ? 0.55 : Math.abs(t - 0.5) < 0.25 ? 0.55 - (Math.abs(t - 0.5) - 0.2) * 7 : 0.18 * Math.max(0, 1 - (Math.abs(t - 0.5) - 0.25) * 8)),
};
export const GABLE_KEYS = Object.keys(GABLES);

// Single gabled hall. Front faces +z.
export function hall(b, o) {
  const { w, d, h = 2.4, rh = 1.15, x = 0, z = 0, y = 0, ry = 0, gable = 'metal', wall = PAL.plaster, tile = PAL.tile, door = true, rnd = 0.5, win = 2, back = true, scale = 1, plinth = 0.18, trim = '#33566e', open = false, ridge = 0.24 } = o;
  b.at(x, y, z, ry);
  b.s(PAL.stoneDark, K.BRICK); b.box(w + 0.25, plinth, d + 0.3, 0, 0, 0);
  const y0 = plinth;
  b.s(wall, K.PLASTER, rnd);
  if (!open) b.box(w, h, d, 0, y0, 0, 'yYxX'); else b.box(w, h, d, 0, y0, 0, 'yYxXZ');
  // gable walls
  const n = 26, g = GABLES[gable], dd = d + 0.24, roofY = (zz) => y0 + h + rh * prof(clamp(1 - Math.abs(zz) / (d / 2 + 0.45)));
  const crown = [];
  for (let i = 0; i <= n; i++) { const t = i / n, zz = (t - 0.5) * dd; crown.push([zz, roofY(zz) + 0.12 + g(t) * scale * 0.95]); }
  for (const sx of [1, -1]) {
    b.push(); b.m.multiply(b.m.clone().identity().makeTranslation(sx * (w / 2 - 0.06), 0, 0)); b.rot(0, -Math.PI / 2, 0);
    b.s(wall, K.PLASTER, rnd);
    b.extrude([[-dd / 2, y0], [dd / 2, y0], ...[...crown].reverse()], 0.2);
    b.s('#4a5254', K.PLAIN); b.tube(crown.map((p) => [p[0], p[1] + 0.03, 0]), 0.1, 5);
    // painted frieze following the outline
    b.s(trim, K.MOSAIC, rnd);
    for (let i = 3; i < n - 3; i++) { const a = crown[i], c = crown[i + 1], zf = -sx * 0.115; const q = [[a[0] * 0.95, a[1] - 0.36, zf], [c[0] * 0.95, c[1] - 0.36, zf], [c[0] * 0.97, c[1] - 0.14, zf], [a[0] * 0.97, a[1] - 0.14, zf]]; sx < 0 ? b.quad(q[0], q[1], q[2], q[3]) : b.quad(q[1], q[0], q[3], q[2]); }
    b.pop();
  }
  roof(b, { w: w - 0.4, d, y: y0 + h, h: rh, over: 0.45, type: 'gable', color: tile, ridge, nu: 1 });
  // openings
  if (door && !open) {
    const dw = Math.min(1.15, w * 0.3);
    b.s('#8c7f6e', K.BRICK); b.box(dw + 0.5, 1.95, 0.14, 0, y0, d / 2 + 0.02, 'yz');
    b.s('#3a1512', K.WOOD, rnd); b.box(dw, 1.6, 0.06, 0, y0, d / 2 + 0.1, 'yz');
    b.s('#c02a1c', K.FABRIC); for (const s of [-1, 1]) b.box(0.13, 1.1, 0.04, s * (dw / 2 + 0.13), y0 + 0.35, d / 2 + 0.1, 'yz');
    b.box(dw * 0.8, 0.16, 0.04, 0, y0 + 1.68, d / 2 + 0.1, 'yz');
  }
  if (win && !open) {
    for (let i = 0; i < win; i++) {
      const s = win === 1 ? 0 : i / (win - 1) * 2 - 1, wx = s * (w * 0.33);
      if (door && Math.abs(wx) < 1) continue;
      windows(b, wx, y0 + 0.85, d / 2 + 0.03, 0.85, 0.9, 1, 0, '#5b3524', rnd + i * 0.17, K.SCREEN);
      if (back) windows(b, wx, y0 + 0.95, -d / 2 - 0.03, 0.7, 0.75, 1, Math.PI, '#5b3524', rnd + i * 0.31, K.WINDOW);
    }
  }
  b.pop();
}

// Sloping skirt of tiles around a storey: inner wall w x d, eaves reaching out by `over`.
export function skirt(b, { w, d, y, h = 0.7, over = 0.9, lift = 0.32, color = PAL.tile, led = false, rc = '#7d8580' }) {
  const W = w + over * 2, D = d + over * 2;
  for (let q = 0; q < 4; q++) {
    const L = q % 2 ? D : W, M = q % 2 ? W : D, l = q % 2 ? d : w, m = q % 2 ? w : d;
    b.push(); b.rot(0, (q * Math.PI) / 2, 0);
    const F = (dy) => (u, v) => { const s = u * 2 - 1, c = Math.pow(Math.abs(s), 5) * (1 - v) * (1 - v); return [s * lerp(L / 2, l / 2, v) + Math.sign(s) * c * 0.2, y + prof(v) * h + c * lift + dy, lerp(M / 2, m / 2, v) + c * 0.2]; };
    b.s(color, K.TILE); b.grid(F(0), 10, 3, { uv: (u, v, p) => [p[0], v * Math.hypot(over, h)] });
    b.s(PAL.redDeep, K.WOOD); b.grid((u, v) => F(-0.13)(u, v * 0.9), 10, 1, { flip: true });
    b.s('#8b6a45', K.TILE); b.grid((u, v) => { const f = F(0)(u, 0); return [f[0], f[1] - (1 - v) * 0.14, f[2]]; }, 10, 1, { uv: (u, v, p) => [p[0], v * 0.2] });
    const pts = []; for (let k = 0; k <= 4; k++) pts.push(F(0.06)(1, k / 4));
    pts.unshift([pts[0][0] + 0.18, pts[0][1] + 0.18, pts[0][2] + 0.18]);
    b.s(rc, K.PLAIN); b.tube(pts, 0.085, 5);
    if (led) { b.s('#ffc070', K.LED); const e = []; for (let k = 0; k <= 10; k++) { const f = F(-0.12)(k / 10, 0); e.push([f[0], f[1], f[2] + 0.05]); } b.tube(e, 0.045, 3, false); b.tube(pts.map((p) => [p[0], p[1] + 0.1, p[2]]), 0.035, 3, false); }
    b.pop();
  }
}
// Masonry block pierced by a round arch. Opening faces +/-z.
export function archBlock(b, w, h, depth, aw, ah, color = PAL.brick, kind = K.BRICK) {
  const r = aw / 2, spring = ah - r, p = [[-w / 2, 0], [-r, 0], [-r, spring]];
  for (let i = 1; i < 12; i++) { const a = Math.PI - (i / 12) * Math.PI; p.push([Math.cos(a) * r, spring + Math.sin(a) * r]); }
  p.push([r, spring], [r, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]);
  b.s(color, kind); b.extrude(p, depth);
  // voussoirs
  b.s('#c0b8a9', K.BRICK);
  for (const sg of [1, -1]) b.tube(Array.from({ length: 13 }, (_, i) => { const a = Math.PI - (i / 12) * Math.PI; return [Math.cos(a) * (r + 0.16), spring + Math.sin(a) * (r + 0.16), (sg * depth) / 2]; }), 0.13, 4, false);
}
