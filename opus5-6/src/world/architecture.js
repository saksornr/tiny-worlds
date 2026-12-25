// Pavilions, halls and gates. Roofs are true surfaces: concave slopes whose corners
// lift and reach outward, tiled row by row, with rafters and brackets underneath.
import * as THREE from 'three';
import { col, mix } from '../core/builder.js';
import { TAU, lerp, clamp, rng } from '../core/util.js';
import { writeGlyph } from '../core/glyphs.js';

export const C = {
  vermilion: '#b02a1a', crimson: '#8a1d15', timber: '#6a3f24', dark: '#33201a', beam: '#1c7466', azurite: '#1c5590',
  gold: '#e0a53a', stone: '#b9b2a2', marble: '#ded8ca', plaster: '#ece4d2', paper: '#f3d9a2', slate: '#4a5660', moss: '#5d7a48',
};
const GOLD = { r: 0.32, m: 0.85 }, LACQ = { r: 0.42 }, GLAZE = { r: 0.27 }, STONE = { r: 0.92 };
const INKGOLD = { r: 0.5, m: 0.1, g: 0.9, ph: 0.2 };
const rand = rng(88);

export const polyPlan = (n, a) => ({
  n, a, cx: Math.sin(Math.PI / n), cz: Math.cos(Math.PI / n),
  sides: Array.from({ length: n }, (_, i) => ({ ry: (i * TAU) / n, d: (o) => a + o, hw: (o) => (a + o) * Math.tan(Math.PI / n) })),
});
export const rectPlan = (W, D) => ({
  n: 4, W, D, cx: Math.SQRT1_2, cz: Math.SQRT1_2,
  sides: [0, 1, 2, 3].map((i) => { const s = i & 1; return { ry: (i * TAU) / 4, d: (o) => (s ? W : D) / 2 + o, hw: (o) => (s ? D : W) / 2 + o }; }),
});

// One slope of a roof ----------------------------------------------------------
function slope(b, f, o) {
  const P = (x, v, up = 0) => {
    const hw = f.hw(v), s = clamp(Math.abs(x) / Math.max(hw, 1e-4)), k = Math.pow(s, 4.5) * Math.pow(v, 2.4);
    return [x + Math.sign(x) * k * f.ext * f.cx, f.y(v) + k * f.lift + up, f.d(v) + k * f.ext * f.cz];
  };
  const nv = o.nv || 8, base = mix(o.tile, '#0b1014', 0.42);
  b.surface(14, nv, (u, v) => P((u * 2 - 1) * f.hw(v), v), base, { flip: true, ...GLAZE });
  // Rows of half-round tiles, each ending in a gilded disc
  const W = f.hw(1), n = Math.max(3, Math.round((W * 2) / (o.gap || 0.2))), r = 0.062 * (o.fat || 1);
  for (let i = 0; i < n; i++) {
    const x = -W + ((i + 0.5) / n) * 2 * W; let v0 = 0;
    if (f.hw(0) < Math.abs(x)) { let lo = 0, hi = 1; for (let k = 0; k < 14; k++) { const m = (lo + hi) / 2; if (f.hw(m) < Math.abs(x)) lo = m; else hi = m; } v0 = hi; }
    if (v0 > 0.965) continue;
    const segs = Math.max(2, Math.round((1 - v0) * nv)), pos = [], nor = [], idx = [];
    const pts = []; for (let k = 0; k <= segs; k++) pts.push(P(x, lerp(v0, 1, k / segs), 0.005));
    for (let k = 0; k <= segs; k++) {
      const a = pts[Math.max(0, k - 1)], c = pts[Math.min(segs, k + 1)], ty = c[1] - a[1], tz = c[2] - a[2], L = Math.hypot(ty, tz) || 1;
      for (let j = 0; j < 4; j++) {
        const an = (j / 3) * Math.PI, cx = Math.cos(an), cy = Math.sin(an), ny = (cy * tz) / L, nz = (-cy * ty) / L;
        pos.push(pts[k][0] + cx * r, pts[k][1] + ny * r, pts[k][2] + nz * r); nor.push(cx, ny, nz);
      }
      if (k < segs) for (let j = 0; j < 3; j++) { const q = k * 4 + j; idx.push(q, q + 4, q + 1, q + 1, q + 4, q + 5); }
    }
    b.raw(pos, nor, idx, mix(o.tile, '#ffffff', rand() * 0.09), GLAZE);
    const e = pts[segs]; b.cyl(e[0], e[1] + 0.012, e[2] - 0.01, r * 1.05, r * 1.05, 0.03, 7, o.trim || C.gold, { ...GOLD, rx: Math.PI / 2 });
  }
  // Eave board, underside and rafters
  const E = (u) => P((u * 2 - 1) * W, 1);
  b.surface(14, 1, (u, v) => { const p = E(u); return [p[0], p[1] - v * 0.09, p[2] - v * 0.02]; }, mix(o.tile, '#000000', 0.55), { flip: true, r: 0.6 });
  if (o.wall) {
    const { d, hw, y } = o.wall;
    b.surface(12, 2, (u, v) => { const p = E(u); return [lerp(p[0], (u * 2 - 1) * hw, v), lerp(p[1] - 0.09, y, v), lerp(p[2] - 0.02, d, v)]; }, '#3f1a14', { r: 0.85 });
    const m = Math.round((W * 2) / 0.24);
    for (let i = 0; i <= m; i++) {
      const u = i / m, p = E(u), x = (u * 2 - 1) * hw;
      b.beam(p[0], p[1] - 0.12, p[2] - 0.05, x, y - 0.03, d, 0.05, 0.05, i & 1 ? C.beam : mix(C.beam, C.azurite, 0.6), { r: 0.6 });
    }
  }
  return P;
}
function hip(b, P, f, v0, o) {
  // Ridge down the corner, sweeping past the eave into an upturned tip
  const pts = []; for (let k = 0; k <= 9; k++) { const v = lerp(v0, 1, k / 9), p = P(f.hw(v), v, 0.05 * (o.fat || 1)); pts.push(new THREE.Vector3(...p)); }
  const a = pts[8], z = pts[9], dir = z.clone().sub(a).setY(0).normalize(), t = o.tip ?? 0.34;
  pts.push(z.clone().addScaledVector(dir, t * 0.5).add(new THREE.Vector3(0, t * 0.3, 0)), z.clone().addScaledVector(dir, t * 0.85).add(new THREE.Vector3(0, t * 0.85, 0)));
  b.tube(pts, (q) => 0.095 * (o.fat || 1) * (q > 0.8 ? lerp(1, 0.32, (q - 0.8) / 0.2) : 1), 6, o.ridge, GLAZE);
  const e = pts[pts.length - 1]; const k = 0.05 * Math.sqrt(o.trimSize ?? 1); b.ball(e.x, e.y + 0.02, e.z, k, k, k, C.gold, { ...GOLD, seg: 6 });
  for (let k = 0; k < 3; k++) { const p = pts[8 - k]; const g = o.trimSize ?? 1; b.cone(p.x, p.y + 0.06 * g, p.z, 0.045 * g, 0.15 * g, 5, C.gold, GOLD); }
  return e;
}

// A ring of eaves around a storey, or a full pointed roof when oTop reaches the centre
export function ringRoof(b, plan, o) {
  const tips = [];
  for (const s of plan.sides) {
    const off = (v) => lerp(o.oTop, o.oEave, v);
    const f = { d: (v) => s.d(off(v)), hw: (v) => s.hw(off(v)), y: (v) => o.y + o.rise * Math.pow(1 - v, 1.6), lift: o.lift, ext: o.ext, cx: plan.cx, cz: plan.cz };
    b.push(0, 0, 0, s.ry);
    const P = slope(b, f, { ...o, wall: { d: s.d(0), hw: s.hw(0), y: o.y + 0.02 } });
    const e = hip(b, P, f, 0, o); tips.push(b.at(e.x, e.y, e.z)); b.pop();
  }
  return tips;
}
// Hip-and-gable roof over a rectangle. waist = 0 gives a plain hipped roof.
export function gableRoof(b, W, D, o) {
  const hD = D / 2 + o.oEave, hW = W / 2 + o.oEave, vm = o.waist ?? 0.52, G = hW - hD * (1 - vm), tips = [];
  const Y = (v) => o.y + o.rise * Math.pow(1 - v, 1.5), cc = Math.SQRT1_2;
  const front = { d: (v) => hD * v, hw: (v) => (v < vm ? G : G + hD * (v - vm)), y: Y, lift: o.lift, ext: o.ext, cx: cc, cz: cc };
  const end = { d: (t) => G + hD * (1 - vm) * t, hw: (t) => hD * lerp(vm, 1, t), y: (t) => Y(lerp(vm, 1, t)), lift: o.lift, ext: o.ext, cx: cc, cz: cc };
  for (const k of [0, 1]) {
    b.push(0, 0, 0, k * Math.PI); const P = slope(b, front, { ...o, nv: 10, wall: { d: D / 2, hw: W / 2, y: o.y + 0.02 } });
    for (const s of [-1, 1]) if (vm > 0) b.tube([0, 0.25, 0.5, 0.75, 1].map((t) => new THREE.Vector3(...P(s * G, t * vm, 0.05 * (o.fat || 1))).setX(s * G)), 0.085 * (o.fat || 1), 6, o.ridge, GLAZE);
    b.pop();
    b.push(0, 0, 0, k * Math.PI + Math.PI / 2); const Q = slope(b, end, { ...o, nv: 5, wall: { d: W / 2, hw: D / 2, y: o.y + 0.02 } });
    for (const s of [-1, 1]) {
      const fe = { ...end, hw: (t) => s * end.hw(t) }; const e = hip(b, Q, fe, 0, o); tips.push(b.at(e.x, e.y, e.z));
    }
    if (vm > 0) {
      const g = G - 0.1, n = 8, wall = mix(C.vermilion, '#200808', 0.25);
      for (let i = 0; i < n; i++) { // gable wall in vertical slices
        const z0 = lerp(-1, 1, i / n) * hD * vm, z1 = lerp(-1, 1, (i + 1) / n) * hD * vm, y0 = Y(Math.abs(z0) / hD), y1 = Y(Math.abs(z1) / hD), yb = Y(vm) - 0.1;
        b.quad([z0, yb, g], [z1, yb, g], [z1, y1, g], [z0, y0, g], wall, { r: 0.8 });
      }
      for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const a = (i / 5) * vm, c = ((i + 1) / 5) * vm; b.beam(s * a * hD, Y(a) - 0.12, G + 0.02, s * c * hD, Y(c) - 0.12, G + 0.02, 0.05, 0.17 * (o.trimSize ?? 1), C.crimson, LACQ); }
      { const g = o.trimSize ?? 1; b.ball(0, Y(0) - 0.42 * g, G + 0.05, 0.1 * g, 0.17 * g, 0.03, C.gold, GOLD); }
    }
    b.pop();
  }
  // Main ridge with curled finials
  const top = Y(0), z = o.trimSize ?? 1;
  b.tube(Array.from({ length: 9 }, (_, i) => { const u = i / 4 - 1; return new THREE.Vector3(u * G, top + z * (0.12 + 0.16 * Math.pow(Math.abs(u), 3)), 0); }), 0.11 * (o.fat || 1), 6, o.ridge, { ...GLAZE, flat: 1.7 });
  for (const s of [-1, 1]) {
    const q = []; for (let i = 0; i <= 8; i++) { const a = (i / 8) * 4.4, r = z * 0.26 * (1 - i / 13); q.push(new THREE.Vector3(s * (G - 0.02 - Math.sin(a) * r * 0.9), top + z * 0.5 - Math.cos(a) * r, 0)); }
    b.tube(q, (t) => z * lerp(0.115, 0.03, t), 6, C.gold, GOLD);
  }
  b.ball(0, top + z * 0.36, 0, z * 0.12, z * 0.15, z * 0.12, C.gold, GOLD);
  return tips;
}
export function finial(b, y, s = 1) {
  b.push(0, y, 0, 0, s);
  b.lathe([[0.0, 0], [0.3, 0], [0.32, 0.07], [0.17, 0.14], [0.15, 0.22], [0.25, 0.33], [0.24, 0.47], [0.1, 0.58], [0.08, 0.64], [0.15, 0.74], [0.13, 0.84], [0.04, 0.94], [0.015, 1.25], [0, 1.27]], 12, C.gold, GOLD);
  b.pop();
}

// Bodies -----------------------------------------------------------------------
export function prism(b, plan, o, y0, y1, colour, opt = STONE) {
  for (const s of plan.sides) {
    const d = s.d(o), w = s.hw(o); b.push(0, 0, 0, s.ry);
    b.quad([-w, y0, d], [w, y0, d], [w, y1, d], [-w, y1, d], colour, opt);
    b.raw([0, y1, 0, -w, y1, d, w, y1, d], [0, 1, 0, 0, 1, 0, 0, 1, 0], [0, 1, 2], colour, opt); b.pop();
  }
}
export function platform(b, plan, o, y0, y1) {
  prism(b, plan, o + 0.12, y0 - 0.3, y0 + 0.1, C.stone);
  prism(b, plan, o - 0.03, y0, y1 - 0.09, mix(C.stone, C.marble, 0.4));
  prism(b, plan, o + 0.07, y1 - 0.1, y1, C.marble);
}
export function rail(b, plan, o, y, h, colour, { gaps = [], gap = 0.75, post = colour, step = 0.62, opt = LACQ } = {}) {
  plan.sides.forEach((s, i) => {
    const d = s.d(o), w = s.hw(o), n = Math.max(1, Math.round((2 * w) / step)); b.push(0, 0, 0, s.ry);
    for (let k = 0; k <= n; k++) {
      const x = -w + (k / n) * 2 * w; if (gaps.includes(i) && Math.abs(x) < gap - 0.01) continue;
      if (k < n || plan.n === 0) { b.box(x, y + h * 0.56, d, 0.075, h * 1.12, 0.075, post, opt); b.ball(x, y + h * 1.18, d, 0.05, 0.06, 0.05, post, { ...opt, seg: 6 }); }
      if (k === n) continue;
      const x1 = x + (2 * w) / n; if (gaps.includes(i) && Math.min(Math.abs(x), Math.abs(x1)) < gap - 0.01 && x * x1 <= gap * gap && Math.abs((x + x1) / 2) < gap) continue;
      const m = (x + x1) / 2, L = x1 - x;
      b.box(m, y + h * 0.96, d, L, 0.055, 0.06, colour, opt); b.box(m, y + h * 0.62, d, L, 0.035, 0.035, colour, opt); b.box(m, y + h * 0.12, d, L, 0.045, 0.05, colour, opt);
      b.box(m, y + h * 0.37, d, L * 0.62, h * 0.3, 0.025, mix(colour, '#ffffff', 0.12), opt);
    }
    b.pop();
  });
}
export function stairs(b, z, w, y0, y1, n = 5, tread = 0.2) {
  for (let i = 0; i < n; i++) { const y = lerp(y1, y0, (i + 1) / n); b.box(0, (y + y0 - 0.3) / 2, z + (i + 0.5) * tread, w, y - y0 + 0.3, tread, mix(C.marble, C.stone, (i & 1) * 0.4), STONE); }
  for (const s of [-1, 1]) b.beam(s * (w / 2 + 0.07), y1 + 0.02, z - 0.02, s * (w / 2 + 0.07), y0 + 0.02, z + n * tread + 0.12, 0.13, 0.2, C.marble, STONE);
}

// Lattice bay between two columns: panel below, glowing paper above
function bay(b, x, y, w, h, z, style) {
  const ph = rand(), red = style.wood || C.vermilion, low = style.door ? h * 0.22 : h * 0.3;
  b.box(x, y + low / 2, z, w, low, 0.05, mix(red, '#000000', 0.18), LACQ);
  b.box(x, y + low * 0.5, z + 0.03, w * 0.72, low * 0.5, 0.02, mix(red, C.gold, 0.25), LACQ);
  const ph2 = h - low; b.box(x, y + low + ph2 / 2, z - 0.01, w, ph2, 0.03, C.paper, { r: 0.9, g: 1.15, ph });
  const nx = Math.max(2, Math.round(w / 0.2)), ny = Math.max(3, Math.round(ph2 / 0.2)), t = 0.022;
  for (let i = 0; i <= nx; i++) b.box(x - w / 2 + (i / nx) * w, y + low + ph2 / 2, z + 0.02, i === 0 || i === nx || i * 2 === nx ? 0.055 : t, ph2, 0.03, red, LACQ);
  for (let j = 0; j <= ny; j++) b.box(x, y + low + (j / ny) * ph2, z + 0.02, w, j === 0 || j === ny ? 0.05 : t, 0.03, red, LACQ);
  if (w > 0.6) for (const r of [0, Math.PI / 4]) b.box(x, y + low + ph2 * 0.56, z + (r ? 0.05 : 0.038), w * 0.34, w * 0.34, 0.012, r ? red : C.gold, { ...LACQ, rz: r });
}
export function storey(b, plan, y, h, o = {}) {
  const beamH = 0.17;
  plan.sides.forEach((s, si) => {
    const d = s.d(0), w = s.hw(0), n = o.bays ? o.bays(s, si) : Math.max(1, Math.round((2 * w) / 1.0));
    b.push(0, 0, 0, s.ry);
    for (let i = 0; i <= n; i++) {
      const x = -w + (i / n) * 2 * w;
      if (i < n) { // each corner column is drawn once
        b.cyl(x, y, d, 0.085, 0.095, h, 9, C.vermilion, LACQ); b.cyl(x, y, d, 0.13, 0.16, 0.09, 9, C.marble, STONE);
      }
      if (i < n && !o.open) { const bw = (2 * w) / n; bay(b, x + bw / 2, y + 0.04, bw - 0.14, h - beamH - 0.05, d - 0.03, { door: si % 2 === 0, wood: o.wood }); }
    }
    // Painted beam: malachite, azurite and gold in repeating cartouches
    b.box(0, y + h - beamH / 2, d, 2 * w + 0.06, beamH, 0.13, C.beam, { r: 0.55 });
    const m = Math.max(2, Math.round((2 * w) / 0.5));
    for (let i = 0; i < m; i++) {
      const x = -w + ((i + 0.5) / m) * 2 * w; b.box(x, y + h - beamH / 2, d + 0.068, 0.24, beamH * 0.62, 0.012, i & 1 ? C.azurite : C.crimson, { r: 0.55 });
      b.box(x, y + h - beamH / 2, d + 0.076, 0.1, 0.06, 0.012, C.gold, { ...GOLD, rz: Math.PI / 4 });
    }
    b.box(0, y + h + 0.01, d, 2 * w + 0.1, 0.035, 0.17, C.gold, GOLD);
    // Bracket sets stepping outward
    const k = Math.max(2, Math.round((2 * w) / 0.42));
    for (let i = 0; i <= k; i++) {
      const x = -w + (i / k) * 2 * w, a = i & 1 ? C.azurite : C.beam, c = i & 1 ? C.beam : C.azurite;
      b.box(x, y + h + 0.07, d + 0.03, 0.1, 0.07, 0.16, a, { r: 0.55 }); b.box(x, y + h + 0.14, d + 0.08, 0.26, 0.055, 0.09, c, { r: 0.55 });
      b.box(x, y + h + 0.2, d + 0.15, 0.09, 0.06, 0.32, a, { r: 0.55 }); b.box(x, y + h + 0.255, d + 0.24, 0.24, 0.05, 0.08, c, { r: 0.55 });
    }
    b.pop();
  });
  if (!o.open) prism(b, plan, -0.1, y, y + h, '#5a2417', { r: 0.9 });
  prism(b, plan, 0, y + h, y + h + 0.34, '#143f3d', { r: 0.8 });
}
export function plaque(b, text, x, y, z, s, tilt = 0.18) {
  const n = text.length; b.push(x, y, z, 0, s, tilt);
  b.box(0, 0, 0, 0.62, 0.55 * n + 0.14, 0.07, C.gold, GOLD); b.box(0, 0, 0.02, 0.52, 0.55 * n + 0.04, 0.07, '#12305e', { r: 0.4 });
  [...text].forEach((ch, i) => writeGlyph(b, ch, 0, ((n - 1) / 2 - i) * 0.53, 0.066, 0.46, '#ffd27a', INKGOLD)); b.pop();
}
export function lion(b, x, z, y, ry) {
  b.push(x, y, z, ry); const m = mix(C.marble, C.stone, 0.3);
  b.box(0, 0.11, 0, 0.36, 0.22, 0.44, C.stone, STONE); b.ball(0, 0.4, -0.02, 0.13, 0.2, 0.17, m, STONE); b.ball(0, 0.64, 0.08, 0.14, 0.14, 0.14, m, STONE);
  for (let i = 0; i < 7; i++) { const a = -0.4 + (i / 6) * 3.94; b.ball(Math.cos(a) * 0.13, 0.65 + Math.sin(a) * 0.12, 0.02, 0.05, 0.05, 0.05, C.stone, { ...STONE, seg: 6 }); }
  b.ball(0, 0.6, 0.2, 0.07, 0.055, 0.06, m, STONE); for (const s of [-1, 1]) { b.cyl(s * 0.08, 0.2, 0.12, 0.04, 0.05, 0.24, 7, m, STONE); b.ball(s * 0.05, 0.68, 0.2, 0.018, 0.018, 0.018, '#221c18', { seg: 6 }); }
  b.ball(0.1, 0.27, 0.2, 0.07, 0.07, 0.07, C.stone, { ...STONE, seg: 8 }); b.pop();
}
export function stoneLantern(b, ctx, x, z, y, s = 1) {
  b.push(x, y, z, 0.4, s);
  b.cyl(0, -0.05, 0, 0.19, 0.23, 0.13, 6, C.stone, STONE); b.cyl(0, 0.08, 0, 0.07, 0.09, 0.4, 8, C.stone, STONE); b.cyl(0, 0.48, 0, 0.21, 0.13, 0.09, 6, C.stone, STONE);
  b.box(0, 0.67, 0, 0.2, 0.2, 0.2, C.paper, { g: 1.6, ph: rand() * 0.5 });
  for (const i of [-1, 1]) for (const j of [-1, 1]) b.box(i * 0.11, 0.67, j * 0.11, 0.05, 0.22, 0.05, C.stone, STONE);
  b.cone(0, 0.78, 0, 0.32, 0.2, 6, C.stone, STONE); b.ball(0, 1.0, 0, 0.05, 0.07, 0.05, C.stone, STONE);
  const p = b.at(0, 0.67, 0); ctx.glows.push({ x: p.x, y: p.y, z: p.z, i: 0.9, r: 2.0 }); b.pop();
}

const hang = (ctx, tips, s, drop = 0.1) => tips.forEach((t) => ctx.lanterns.push({ x: t.x, y: t.y - drop, z: t.z, s }));
const pull = (tips, x, z, k) => tips.map((t) => new THREE.Vector3(lerp(t.x, x, k), t.y - 0.36, lerp(t.z, z, k)));

// The two great pavilions --------------------------------------------------------
// North answers to water: an eight-sided tower under blue-black glaze.
export function northPavilion(b, ctx, x, z, y) {
  const tile = '#1d5f78', ridge = '#d7a03c', P = polyPlan(8, 2.45); b.push(x, y, z);
  platform(b, P, 1.35, 0, 0.45); platform(b, P, 0.85, 0.45, 0.8);
  rail(b, P, 1.28, 0.45, 0.34, C.marble, { gaps: [0], gap: 0.8, opt: STONE, step: 0.55 });
  b.push(0, 0, 0); stairs(b, 3.3, 1.35, 0.45, 0.8, 2, 0.17); stairs(b, 3.82, 1.35, 0, 0.45, 4, 0.19); b.pop();
  lion(b, -1.05, 4.55, 0, 0); lion(b, 1.05, 4.55, 0, 0);
  let base = 0.8; const tiers = [[2.45, 1.75, 1.2], [2.0, 1.35, 1.05], [1.55, 1.2, 1.0]];
  tiers.forEach(([a, h, eave], i) => {
    const pl = polyPlan(8, a); storey(b, pl, base, h, {});
    const last = i === 2, ye = base + h + 0.27;
    const tips = ringRoof(b, pl, last
      ? { oTop: -a, oEave: eave, y: ye, rise: 2.15, lift: 0.62, ext: 0.3, tile, ridge, nv: 10 }
      : { oTop: tiers[i + 1][0] - a + 0.3, oEave: eave, y: ye, rise: 0.62, lift: 0.52, ext: 0.28, tile, ridge });
    hang(ctx, pull(tips, x, z, 0.06), 0.8 - i * 0.08);
    if (last) { finial(b, ye + 1.98, 0.92); plaque(b, '北阁', 0, base + h - 0.02, a + 0.55, 0.78, 0.2); }
    else {
      const up = polyPlan(8, tiers[i + 1][0]); prism(b, up, 0.36, ye + 0.45, ye + 0.68, C.beam, { r: 0.6 }); prism(b, up, 0.42, ye + 0.66, ye + 0.72, C.timber, { r: 0.7 });
      rail(b, up, 0.36, ye + 0.72, 0.3, C.vermilion, { step: 0.5 }); base = ye + 0.72;
    }
  });
  for (const s of [-1, 1]) ctx.lanterns.push({ x: x + s * 0.55, y: y + 2.42, z: z + 2.75, s: 1.15 });
  ctx.glows.push({ x, y: y + 1.6, z, i: 1.0, r: 5.4 });
  ctx.marks.north = new THREE.Vector3(x, y + 4.2, z); ctx.marks.northTop = y + base + 1.2 + 0.27 + 2.1 + 1; b.pop();
}
// South answers to fire: a broad double-eaved hall under amber glaze.
export function southPavilion(b, ctx, x, z, y) {
  const tile = '#c4672a', ridge = '#2c7f6b', W = 6.0, D = 3.7, P = rectPlan(W, D); b.push(x, y, z);
  platform(b, P, 1.0, 0, 0.5); rail(b, P, 0.93, 0.5, 0.32, C.marble, { gaps: [0, 2], gap: 1.0, opt: STONE, step: 0.6 });
  for (const r of [0, Math.PI]) { b.push(0, 0, 0, r); stairs(b, D / 2 + 1.05, 1.7, 0, 0.5, 4, 0.19); b.pop(); }
  storey(b, P, 0.5, 1.75, { bays: (s, i) => (i & 1 ? 3 : 5) });
  let tips = ringRoof(b, P, { oTop: -0.32, oEave: 1.15, y: 2.52, rise: 0.75, lift: 0.5, ext: 0.3, tile, ridge });
  hang(ctx, pull(tips, x, z, 0.05), 0.95);
  const U = rectPlan(W - 1.0, D - 1.0); storey(b, U, 2.95, 0.95, { bays: (s, i) => (i & 1 ? 2 : 5) });
  tips = gableRoof(b, W - 1.0, D - 1.0, { oEave: 1.15, y: 4.17, rise: 1.75, lift: 0.55, ext: 0.32, waist: 0.5, tile, ridge });
  hang(ctx, pull(tips, x, z, 0.05), 0.8);
  for (const r of [0, Math.PI]) { b.push(0, 0, 0, r); plaque(b, '南阁', 0, 3.55, (D - 1) / 2 + 0.62, 0.72, 0.2); b.pop(); }
  for (const s of [-1.8, -0.6, 0.6, 1.8]) for (const f of [-1, 1]) ctx.lanterns.push({ x: x + s, y: y + 2.12, z: z + f * (D / 2 + 0.42), s: 0.95 });
  ctx.glows.push({ x: x - 1.6, y: y + 1.5, z, i: 1.0, r: 5 }, { x: x + 1.6, y: y + 1.5, z, i: 1.0, r: 5 });
  ctx.marks.south = new THREE.Vector3(x, y + 3, z); b.pop();
}
export function teaPavilion(b, ctx, x, z, y) {
  const P = polyPlan(6, 1.55), tile = '#4f7f5c', ridge = '#c98f3a'; b.push(x, y, z, Math.PI / 6);
  platform(b, P, 0.45, 0, 0.32); storey(b, P, 0.32, 1.75, { open: true, bays: () => 1 });
  P.sides.forEach((s, i) => { // leaning benches, open towards the bridge
    if (i === 4) return; b.push(0, 0, 0, s.ry); const w = s.hw(-0.1), d = s.d(-0.08);
    b.box(0, 0.62, d - 0.1, 2 * w - 0.2, 0.05, 0.26, C.timber); b.box(0, 0.47, d - 0.1, 2 * w - 0.24, 0.28, 0.05, C.crimson, LACQ);
    for (let k = 0; k < 7; k++) b.beam(-w + 0.18 + (k / 6) * (2 * w - 0.36), 0.64, d + 0.02, -w + 0.18 + (k / 6) * (2 * w - 0.36), 0.96, d + 0.17, 0.03, 0.03, C.vermilion, LACQ);
    b.beam(-w + 0.1, 0.97, d + 0.17, w - 0.1, 0.97, d + 0.17, 0.05, 0.05, C.vermilion, LACQ); b.pop();
  });
  const tips = ringRoof(b, P, { oTop: -1.55, oEave: 0.95, y: 2.33, rise: 1.7, lift: 0.62, ext: 0.3, tile, ridge, nv: 9 }); finial(b, 3.86, 0.72);
  hang(ctx, pull(tips, x, z, 0.05), 0.72);
  // Tea table, stove, kettle and cups
  b.cyl(0, 0.32, 0, 0.1, 0.16, 0.3, 8, C.timber); b.cyl(0, 0.62, 0, 0.42, 0.4, 0.05, 14, C.dark, LACQ);
  b.ball(0.05, 0.75, 0.02, 0.1, 0.08, 0.1, '#7a3b22', { r: 0.4 }); b.ball(0.05, 0.84, 0.02, 0.03, 0.03, 0.03, '#7a3b22'); b.beam(0.13, 0.75, 0.02, 0.21, 0.81, 0.02, 0.025, 0.025, '#7a3b22');
  for (let i = 0; i < 4; i++) { const a = i * 1.57 + 0.5; b.cyl(Math.cos(a) * 0.28, 0.67, Math.sin(a) * 0.28, 0.035, 0.022, 0.04, 8, '#e9efe6', GLAZE); }
  ctx.lanterns.push({ x, y: y + 2.1, z, s: 0.95 }); b.pop();
  ctx.marks.tea = new THREE.Vector3(x, y + 1.4, z); ctx.marks.kettle = new THREE.Vector3(x + 0.05, y + 0.9, z);
}
export function hermitage(b, ctx, x, z, y) { // a thatched rest near the clouds
  const P = polyPlan(4, 0.62); b.push(x, y, z, 0.5, 0.92); prism(b, P, 0.24, -0.5, 0.06, C.stone); storey(b, P, 0.06, 0.95, { open: true, bays: () => 1 });
  hang(ctx, pull(ringRoof(b, P, { oTop: -0.62, oEave: 0.55, y: 1.25, rise: 0.95, lift: 0.36, ext: 0.18, tile: '#7a5a34', ridge: '#8d6a3c', gap: 0.17, tip: 0.2, trimSize: 0.6 }), x, z, 0.12), 0.5); finial(b, 2.1, 0.45); b.pop();
}
export function paifang(b, ctx, x, z, y) {
  b.push(x, y, z); const xs = [-1.75, -0.75, 0.75, 1.75], hs = [1.95, 2.5, 2.5, 1.95];
  xs.forEach((px, i) => { b.box(px, 0.16, 0, 0.32, 0.42, 0.55, C.marble, STONE); b.cyl(px, 0.3, 0, 0.085, 0.1, hs[i], 9, C.vermilion, LACQ); });
  const bar = (x0, x1, yy, h) => {
    b.box((x0 + x1) / 2, yy, 0, x1 - x0, h, 0.13, C.beam, { r: 0.55 }); const n = Math.round((x1 - x0) / 0.36);
    for (let i = 0; i < n; i++) for (const f of [-1, 1]) { const px = lerp(x0, x1, (i + 0.5) / n); b.box(px, yy, f * 0.07, 0.2, h * 0.6, 0.012, i & 1 ? C.azurite : C.crimson); b.box(px, yy, f * 0.078, 0.07, 0.05, 0.012, C.gold, { ...GOLD, rz: 0.785 }); }
  };
  bar(-0.75, 0.75, 2.05, 0.15); bar(-0.75, 0.75, 2.66, 0.18); bar(-1.75, -0.75, 1.75, 0.13); bar(0.75, 1.75, 1.75, 0.13); bar(-1.75, -0.75, 2.14, 0.15); bar(0.75, 1.75, 2.14, 0.15);
  const roof = { oEave: 0.36, rise: 0.42, lift: 0.26, ext: 0.12, waist: 0, tile: '#2a6f6a', ridge: '#c98f3a', gap: 0.15, fat: 0.75, tip: 0.16, trimSize: 0.55 };
  b.push(0, 0, 0); gableRoof(b, 1.65, 0.24, { ...roof, y: 2.86 }); b.pop(); for (const s of [-1, 1]) { b.push(s * 1.28, 0, 0); gableRoof(b, 0.95, 0.2, { ...roof, y: 2.3, oEave: 0.3, rise: 0.34 }); b.pop(); }
  for (const f of [0, Math.PI]) { b.push(0, 0, 0, f); b.box(0, 2.35, 0.03, 1.2, 0.4, 0.05, C.gold, GOLD); b.box(0, 2.35, 0.045, 1.12, 0.33, 0.05, '#12305e', { r: 0.4 }); [...'南北阁'].forEach((c, i) => writeGlyph(b, c, (i - 1) * 0.35, 2.35, 0.08, 0.28, '#ffd27a', INKGOLD)); b.pop(); }
  for (const s of [-1.25, 1.25]) ctx.lanterns.push({ x: x + s, y: y + 1.66, z, s: 0.9 });
  ctx.marks.gate = new THREE.Vector3(x, y + 1.6, z); b.pop();
}
export function moonGate(b, x, z, y, ry) {
  // White garden wall with a round opening and a tiled, gently waving crest
  b.push(x, y, z, ry); const H = 1.95, hl = 2.2, r = 0.86, cy = 0.94, th = 0.22;
  const top = (px) => H + 0.18 * Math.cos((px / hl) * Math.PI * 1.5);
  const sh = new THREE.Shape(); sh.moveTo(-hl, -0.3); sh.lineTo(hl, -0.3); for (let i = 0; i <= 24; i++) { const px = lerp(hl, -hl, i / 24); sh.lineTo(px, top(px)); }
  const hole = new THREE.Path(); hole.absarc(0, cy, r, 0, TAU, true); sh.holes.push(hole);
  const g = new THREE.ExtrudeGeometry(sh, { depth: th, bevelEnabled: false, curveSegments: 36 }).translate(0, 0, -th / 2); b.geo(g, C.plaster, { r: 0.95 });
  for (const f of [-1, 1]) b.torus(0, cy, f * th * 0.5, r + 0.03, 0.05, C.slate, { seg: 40, r: 0.8 });
  for (let i = 0; i < 24; i++) { const x0 = lerp(-hl - 0.05, hl + 0.05, i / 24), x1 = lerp(-hl - 0.05, hl + 0.05, (i + 1) / 24); b.beam(x0, top(x0) + 0.1, 0, x1, top(x1) + 0.1, 0, 0.1, 0.12, '#37424a', { r: 0.5 });
    for (const s of [-1, 1]) b.beam((x0 + x1) / 2, top((x0 + x1) / 2) + 0.1, 0, (x0 + x1) / 2, top((x0 + x1) / 2) - 0.03, s * 0.25, 0.14, 0.05, i & 1 ? '#424e57' : '#37424a', { r: 0.5 }); }
  for (const s of [-1, 1]) { // leaking windows
    b.box(s * 1.55, 1.0, 0, 0.5, 0.5, th + 0.03, C.slate, { r: 0.8 }); b.box(s * 1.55, 1.0, 0, 0.42, 0.42, th + 0.05, '#cfe0d0', { g: 0.35, ph: 0.6 });
    for (const a of [0, 0.785, 1.57, 2.356]) b.box(s * 1.55, 1.0, 0, 0.42, 0.035, th + 0.08, C.slate, { rz: a });
  }
  b.box(0, 0.05, 0, 1.0, 0.1, 0.5, C.stone, STONE); b.pop();
}
