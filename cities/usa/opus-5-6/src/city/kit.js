import * as THREE from 'three';
import { S, vary, style } from '../core/geo.js';
import { mulberry } from '../core/rng.js';
import { H, W, D, HX, HZ } from '../core/layout.js';
import { cityMaterial } from '../core/materials.js';

const wr = mulberry(77);
const WARM = [0xffd89a, 0xffcf86, 0xffc474, 0xffe0ae, 0xffd08e, 0xfff0d2];
const GLASS = [0x4d6674, 0x5a7582, 0x425966, 0x6b8390];
const WINS = Array.from({ length: 160 }, () => S(wr.pick(GLASS), { r: 0.1, m: 0.62, g: wr.pick(WARM), t: 0.2 + wr() * 0.72 + wr() * 1e-4, ns: 1 }));
const DARKWINS = Array.from({ length: 12 }, () => S(wr.pick(GLASS), { r: 0.1, m: 0.62, ns: 1 }));
/** A window that might or might not have someone home. */
export const win = (p = 0.72) => (wr() < p ? wr.pick(WINS) : wr.pick(DARKWINS));
export const SHOP = (t = 0.18) => S(0x5b6f76, { r: 0.1, m: 0.5, g: 0xffd79c, t, ns: 1 });

export const C = {
  brownstone: S(0x8a4f3c, { brick: 1 }), brick: S(0xa2503c, { brick: 1 }), brickDk: S(0x874236, { brick: 1 }), brickLt: S(0xb97a60, { brick: 1 }), cream: S(0xe3d5b8, { brick: 1 }), limestone: S(0xd9cfba), stone: S(0x8b8a86), basalt: S(0x5e676d),
  tan: S(0xcbb08a, { brick: 1 }), white: S(0xf1ece1), trim: S(0xf4efe4), slate: S(0x4d545c), roofDk: S(0x3f4145), roofBr: S(0x6a4a3b), copper: S(0x5fa38d, { r: 0.6 }), steel: S(0xb9c2c6, { r: 0.42, m: 0.55 }),
  conc: S(0xbab3a5), concDk: S(0x958f83), wood: S(0x8a6440), woodDk: S(0x5b4030), iron: S(0x2b2e32, { r: 0.5, m: 0.4 }), red: S(0xb7312b, { r: 0.55 }), green: S(0x2f6b4d), grass: S(0x7d8240), gold: S(0xd8a63a, { r: 0.35, m: 0.6 }),
  glassBlue: S(0x5b8296, { r: 0.1, m: 0.55, ns: 1 }), yellow: S(0xe7b53a), rust: S(0x8f4a2c), tar: S(0x55524d),
};

/**
 * Windows across one wall. (ox,oy,oz) is the wall's lower left as you face it,
 * (ux,uz) its direction, and the outward normal is (-uz... ) worked out from it.
 */
export function facade(g, ox, oy, oz, ux, uz, len, floors, fh, o = {}) {
  const nx = -uz, nz = ux; // facing the wall, u runs left to right, so n = u rotated toward us
  const N = [-nx, 0, -nz].map((v) => -v);
  const bay = o.bay ?? 0.62, ww = o.ww ?? 0.32, wh = o.wh ?? 0.5, inset = 0.018, m = o.margin ?? 0.18;
  const cols = Math.max(1, Math.floor((len - m * 2) / bay)), step = (len - m * 2) / cols;
  const put = (s0, s1, y0, y1, st, off = inset) => {
    const a = [ox + ux * s0 + N[0] * off, y0, oz + uz * s0 + N[2] * off], b = [ox + ux * s1 + N[0] * off, y0, oz + uz * s1 + N[2] * off];
    g.quad(a, b, [b[0], y1, b[2]], [a[0], y1, a[2]], st);
  };
  for (let f = o.from ?? 0; f < floors; f++) for (let c = 0; c < cols; c++) {
    const mid = m + (c + 0.5) * step, y = oy + f * fh + (o.sill ?? 0.24) * fh;
    const hh = Math.min(fh * 0.72, wh);
    put(mid - ww / 2, mid + ww / 2, y, y + hh, win(o.lit));
    if (o.trim) { put(mid - ww / 2 - 0.03, mid + ww / 2 + 0.03, y - 0.05, y, o.trim, 0.04); if (o.lintel) put(mid - ww / 2 - 0.03, mid + ww / 2 + 0.03, y + hh, y + hh + 0.05, o.trim, 0.04); }
    if (o.mull) put(mid - 0.012, mid + 0.012, y, y + hh, o.trim || C.trim, 0.024);
  }
  return put;
}
/** Put facades on all four sides of an upright box centred on x,z. */
export function wrap(g, x, y, z, w, d, floors, fh, o = {}, sides = 'fbrl') {
  if (sides.includes('f')) facade(g, x - w / 2, y, z + d / 2, 1, 0, w, floors, fh, o);
  if (sides.includes('b')) facade(g, x + w / 2, y, z - d / 2, -1, 0, w, floors, fh, o);
  if (sides.includes('r')) facade(g, x + w / 2, y, z + d / 2, 0, -1, d, floors, fh, o);
  if (sides.includes('l')) facade(g, x - w / 2, y, z - d / 2, 0, 1, d, floors, fh, o);
}
/** Lowest and front ground levels under a footprint. */
/** Every footprint ever asked about, so nothing gets planted indoors. */
export const FOOT = [];
export function ground(x, z, w, d) { FOOT.push([x, z, w / 2, d / 2]);
  let lo = 1e9, hi = -1e9;
  for (const a of [-0.5, 0, 0.5]) for (const b of [-0.5, 0, 0.5]) { const h = H(x + a * w, z + b * d); lo = Math.min(lo, h); hi = Math.max(hi, h); }
  return { lo, hi, front: H(x, z + d / 2), back: H(x, z - d / 2) };
}

/** A commercial block: foundation, storefront, floors, cornice, roof clutter. */
export function block(g, r, o) {
  const { x, z, w, d } = o, gr = ground(x, z, w, d); const roofC = o.roof || S(r.pick([0x6b655c, 0x5b5852, 0x7d766a, 0x8b8272, 0x4f5254]));
  const faceUp = o.face === 'up';
  const y0 = faceUp ? gr.back : gr.front, fh = o.fh ?? 0.72, gf = o.shop ? 0.9 : 0;
  const floors = o.floors, h = gf + floors * fh + 0.28, wall = o.wall, trim = o.trim || S(r.pick([0xf1e8d6, 0xd9c7a4, 0xc9b08c, 0x5f7f72, 0x7a4a3a, 0xe6dcc8, 0x8f8a80]));
  g.box(x, gr.lo - 0.4, z, w, y0 - gr.lo + 0.4 + h, d, wall, roofC);
  if (y0 - gr.lo > fh * 0.8) { // exposed lower levels on the downhill side
    const nf = Math.floor((y0 - gr.lo) / fh);
    wrap(g, x, y0 - nf * fh, z, w, d, nf, fh, { ...o.win, trim }, faceUp ? 'f' : '');
  }
  const wo = { trim, ...o.win };
  wrap(g, x, y0 + gf, z, w, d, floors, fh, wo);
  if (o.shop) {
    const F = faceUp ? [x + w / 2, z - d / 2, -1, 0] : [x - w / 2, z + d / 2, 1, 0];
    const n = Math.max(1, Math.round(w / 1.5)), sw = w / n, nz = faceUp ? -1 : 1, zf = z + nz * d / 2;
    for (let i = 0; i < n; i++) {
      const cx = x - w / 2 + (i + 0.5) * sw, sty = SHOP(0.1 + r() * 0.3);
      for (const k of [-1, 1]) { const px = cx + k * sw * 0.22; const q = [[px - sw * 0.17, y0 + 0.12, zf + nz * 0.02], [px + sw * 0.17, y0 + 0.12, zf + nz * 0.02], [px + sw * 0.17, y0 + 0.64, zf + nz * 0.02], [px - sw * 0.17, y0 + 0.64, zf + nz * 0.02]]; g.quad(...(nz > 0 ? q : [q[1], q[0], q[3], q[2]]), sty); }
      if (r.chance(0.75)) { // awning
        const aw = S(r.pick([0xa8362e, 0x2f5d4c, 0x2d4a6b, 0xd9a441, 0xe8e0cf, 0x7b2f3c])), a = sw * 0.42;
        g.quad([cx - a, y0 + 0.66, zf + nz * 0.42], [cx + a, y0 + 0.66, zf + nz * 0.42], [cx + a, y0 + 0.86, zf], [cx - a, y0 + 0.86, zf], aw);
        g.quad([cx - a, y0 + 0.58, zf + nz * 0.42], [cx + a, y0 + 0.58, zf + nz * 0.42], [cx + a, y0 + 0.66, zf + nz * 0.42], [cx - a, y0 + 0.66, zf + nz * 0.42], aw);
      }
    }
    g.box(x, y0 + gf - 0.05, z, w + 0.07, 0.08, d + 0.07, trim);
  }
  const top = y0 + h;
  cornice(g, x, top, z, w, d, trim, o.cornice ?? 0.1);
  roofJunk(g, r, x, top, z, w, d);
  if (w * d > 9 && floors > 2 && r.chance(0.34)) waterTank(g, x + (r() - 0.5) * (w - 1.6), top, z + (r() - 0.5) * (d - 1.6), r.range(0.85, 1.1));
  if (floors > 2 && floors < 7 && r.chance(0.4)) fireEscape(g, x + w / 2, y0 + gf, z + (r() - 0.5) * d * 0.3, floors, fh);
  return { y0, top };
}
function waterTank(g, x, y, z, s) {
  for (const a of [-1, 1]) for (const b of [-1, 1]) g.beam([x + a * 0.26 * s, y, z + b * 0.26 * s], [x + a * 0.2 * s, y + 0.5 * s, z + b * 0.2 * s], 0.05, C.iron);
  g.cyl(x, y + 0.5 * s, z, 0.34 * s, 0.32 * s, 0.72 * s, 12, C.wood, null); for (const k of [0.6, 0.85, 1.08]) g.cyl(x, y + k * s, z, 0.345 * s, 0.34 * s, 0.03, 12, C.iron, null); g.cyl(x, y + 1.22 * s, z, 0.39 * s, 0.02, 0.26 * s, 12, C.roofDk, null);
}
function fireEscape(g, x, y, z, floors, fh) {
  const I = S(0x2f3236, { r: 0.6, m: 0.3 }), X = x + 0.17;
  for (let f = 1; f < floors; f++) { const Y = y + f * fh + 0.04; g.box(X, Y, z, 0.3, 0.025, 1.0, I); g.box(X + 0.14, Y + 0.2, z, 0.015, 0.015, 1.0, I); for (let k = 0; k < 5; k++) g.box(X + 0.14, Y, z - 0.48 + k * 0.24, 0.015, 0.2, 0.015, I); if (f < floors - 1) g.beam([X, Y, z - 0.4], [X, Y + fh, z + 0.4], 0.05, I, 0.02); }
}
export function cornice(g, x, y, z, w, d, s, e = 0.1) {
  const t = 0.09;
  g.box(x, y - 0.12, z + d / 2 + e / 2 - 0.02, w + e * 2, 0.2, e, s); g.box(x, y - 0.12, z - d / 2 - e / 2 + 0.02, w + e * 2, 0.2, e, s);
  g.box(x + w / 2 + e / 2 - 0.02, y - 0.12, z, e, 0.2, d + e, s); g.box(x - w / 2 - e / 2 + 0.02, y - 0.12, z, e, 0.2, d + e, s);
  for (const k of [-1, 1]) { g.box(x, y, z + k * (d / 2 - t / 2), w, 0.16, t, s); g.box(x + k * (w / 2 - t / 2), y, z, t, 0.16, d, s); }
}
export function roofJunk(g, r, x, y, z, w, d) {
  const n = Math.round(w * d * 0.12);
  for (let i = 0; i < n; i++) {
    const a = x + (r() - 0.5) * (w - 0.9), b = z + (r() - 0.5) * (d - 0.9), k = r();
    if (k < 0.5) { g.box(a, y, b, r.range(0.3, 0.6), r.range(0.18, 0.34), r.range(0.3, 0.5), S(0xaaa89f, { r: 0.6, m: 0.2 })); } else if (k < 0.8) g.cyl(a, y, b, 0.06, 0.06, r.range(0.2, 0.45), 6, C.concDk);
    else g.box(a, y, b, 0.5, 0.42, 0.6, S(0x8c6656));
  }
}

const PAINT = [0xe9e1cf, 0xd9b98a, 0x9fb3a4, 0x7f98a8, 0xc7705a, 0xe5cd86, 0xb9c4c0, 0x8a6f86, 0xd8a08a, 0x5f7f86, 0xefe9dc, 0xa3b26c, 0xb14b3c, 0x6d8fae, 0xf0dca8, 0x77594a, 0xcfd6d2, 0x93a7b9];
const ROOF = [0x4a4c50, 0x5c4a42, 0x55585f, 0x6b4338, 0x3f4a4a, 0x5a5148, 0x4b3f42];
/** A Duluth house: tall, narrow, gabled, stubbornly perched. `up` = front door faces uphill. */
export function house(g, r, x, z, ry, o = {}) {
  const w = o.w ?? r.range(1.25, 1.7), d = o.d ?? r.range(1.5, 1.85), h = o.h ?? r.range(1.15, 1.6);
  const gr = ground(x, z, Math.max(w, d) * 0.9, Math.max(w, d) * 0.9);
  const cx = Math.sin(ry), cz = Math.cos(ry);
  const y0 = Math.max(H(x + cx * d * 0.5, z + cz * d * 0.5), gr.lo + 0.02) + 0.1;
  const paint = S(o.paint ?? r.pick(PAINT)), roof = S(o.roof ?? r.pick(ROOF)), trim = r.chance(0.8) ? C.trim : S(0x4b3b36);
  g.push(x, 0, z, ry);
  g.box(0, gr.lo - 0.5, 0, w, y0 - gr.lo + 0.5, d, S(0x8a867d));
  g.box(0, y0, 0, w, h, d, paint);
  const fh = h > 1.35 ? h / 2 : h / 2;
  wrap(g, 0, y0, 0, w, d, 2, fh, { bay: 0.52, ww: 0.24, wh: 0.34, sill: 0.3, trim, lintel: true, margin: 0.12, lit: 0.85 }, 'brl');
  facade(g, -w / 2, y0 + fh, d / 2, 1, 0, w, 1, fh, { bay: 0.52, ww: 0.24, wh: 0.34, sill: 0.3, trim, lintel: true, margin: 0.12, lit: 0.85 });
  const kind = r();
  const rh = r.range(0.6, 0.95);
  if (kind < 0.62) g.gable(0, y0 + h, 0, w, rh, d, roof, 'z', paint, 0.13);
  else if (kind < 0.85) { g.gable(0, y0 + h, 0, w, rh * 0.95, d, roof, 'x', paint, 0.13); g.push(0, y0 + h, d * 0.24); g.gable(0, 0, 0, w * 0.5, rh * 0.8, d * 0.54, roof, 'z', paint, 0.08); g.pop(); } else g.hip(0, y0 + h, 0, w, rh * 0.8, d, roof, w * 0.15, d * 0.15, 0.15);
  if (kind < 0.62) { const y = y0 + h + rh * 0.2; g.quad([-0.11, y, d / 2 + 0.02], [0.11, y, d / 2 + 0.02], [0.11, y + 0.26, d / 2 + 0.02], [-0.11, y + 0.26, d / 2 + 0.02], win(0.7)); }
  // porch, door, steps
  const px = r.chance(0.5) ? 0.2 : -0.2;
  g.box(0, y0 - 0.1, d / 2 + 0.24, w * 0.96, 0.1, 0.48, S(0x9b8f7e));
  g.box(px, y0, d / 2 + 0.012, 0.24, 0.46, 0.03, S(r.pick([0x7b2c28, 0x2d4a57, 0x3f5a3b, 0x57392c, 0xc79433])));
  g.quad([-px - 0.17, y0 + 0.14, d / 2 + 0.02], [-px + 0.17, y0 + 0.14, d / 2 + 0.02], [-px + 0.17, y0 + 0.46, d / 2 + 0.02], [-px - 0.17, y0 + 0.46, d / 2 + 0.02], win(0.9));
  if (r.chance(0.78)) { for (const k of [-1, 0, 1]) g.box(k * w * 0.44, y0, d / 2 + 0.44, 0.05, 0.56, 0.05, trim); g.quad([-w * 0.52, y0 + 0.55, d / 2 + 0.54], [w * 0.52, y0 + 0.55, d / 2 + 0.54], [w * 0.5, y0 + 0.72, d / 2], [-w * 0.5, y0 + 0.72, d / 2], roof); }
  const gy = H(x + cx * (d * 0.5 + 0.75), z + cz * (d * 0.5 + 0.75));
  const st = Math.max(1, Math.min(7, Math.round((y0 - gy) / 0.1)));
  for (let i = 0; i < st; i++) g.box(px, y0 - 0.1 - (i + 1) * ((y0 - gy) / st), d / 2 + 0.52 + i * 0.09, 0.34, (y0 - gy) / st, 0.1, C.conc);
  if (r.chance(0.65)) g.box(w * 0.28, y0 + h + rh * 0.2, -d * 0.2, 0.17, rh * 1.0, 0.17, S(0x8a4b3b));
  g.pop();
  return y0;
}

// ---- Sign painter -------------------------------------------------------------------------
export class Signs {
  constructor() {
    this.cv = document.createElement('canvas'); this.cv.width = this.cv.height = 2048; this.cx = this.cv.getContext('2d');
    this.x = 4; this.y = 4; this.row = 0; this.pos = []; this.nor = []; this.uv = []; this.mat = []; this.glow = []; this.col = [];
  }
  slot(pw, ph) {
    pw = Math.ceil(pw); ph = Math.ceil(ph);
    if (this.x + pw + 6 > 2048) { this.x = 4; this.y += this.row + 6; this.row = 0; }
    const s = { x: this.x, y: this.y, w: pw, h: ph }; this.x += pw + 6; this.row = Math.max(this.row, ph);
    if (this.y + ph > 2048) console.warn('sign atlas is full');
    return s;
  }
  /** Paint `text` (or call draw(ctx,w,h)) on a w×h world-unit board facing +z rotated by ry. */
  add(text, x, y, z, ry, w, h, o = {}) {
    const ppu = o.ppu ?? Math.min(150, 420 / Math.max(w, h)), s = this.slot(w * ppu, h * ppu), c = this.cx;
    c.save(); c.translate(s.x, s.y); c.beginPath(); c.rect(0, 0, s.w, s.h); c.clip();
    if (o.bg) { c.fillStyle = o.bg; c.fillRect(0, 0, s.w, s.h); }
    if (o.border) { c.strokeStyle = o.border; c.lineWidth = Math.max(2, s.h * 0.05); c.strokeRect(c.lineWidth, c.lineWidth, s.w - c.lineWidth * 2, s.h - c.lineWidth * 2); }
    if (o.draw) o.draw(c, s.w, s.h);
    if (text) {
      const lines = text.split('\n'); c.fillStyle = o.fg || '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle';
      let fs = (s.h / lines.length) * (o.fill ?? 0.8);
      const font = (k) => `${o.weight || 800} ${k}px ${o.font || '"Big Shoulders Display"'}, "Arial Narrow", sans-serif`;
      c.font = font(fs); const mw = Math.max(...lines.map((l) => c.measureText(l).width));
      if (mw > s.w * 0.9) { fs *= (s.w * 0.9) / mw; c.font = font(fs); }
      lines.forEach((l, i) => c.fillText(l, s.w / 2, s.h * ((i + 0.5) / lines.length) + fs * 0.04));
    }
    c.restore();
    this.quad(s, x, y, z, ry, w, h, o); if (o.two) this.quad(s, x, y, z, ry + Math.PI, w, h, o);
    return s;
  }
  quad(s, x, y, z, ry, w, h, o = {}) {
    const ux = Math.cos(ry), uz = -Math.sin(ry), nx = Math.sin(ry), nz = Math.cos(ry), t = o.tilt || 0;
    const P = (a, b) => [x + ux * a * w / 2 - nx * t * b, y + b * h / 2, z + uz * a * w / 2 - nz * t * b];
    const u0 = s.x / 2048, u1 = (s.x + s.w) / 2048, v0 = 1 - (s.y + s.h) / 2048, v1 = 1 - s.y / 2048;
    const q = [[P(-1, -1), u0, v0], [P(1, -1), u1, v0], [P(1, 1), u1, v1], [P(-1, 1), u0, v1]];
    for (const i of [0, 1, 2, 0, 2, 3]) { const [p, a, b] = q[i]; this.pos.push(...p); this.nor.push(nx, 0, nz); this.uv.push(a, b); this.mat.push(0.6, 0, o.neon ?? 0, 0); this.glow.push(0, 0, 0, 0); this.col.push(1, 1, 1); }
  }
  build() {
    const g = new THREE.BufferGeometry(), A = (n, a, k) => g.setAttribute(n, new THREE.Float32BufferAttribute(a, k));
    A('position', this.pos, 3); A('normal', this.nor, 3); A('uv', this.uv, 2); A('aMat', this.mat, 4); A('aGlow', this.glow, 4); A('color', this.col, 3);
    const t = new THREE.CanvasTexture(this.cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const m = cityMaterial({ snow: 0, key: 'signs', frag: `totalEmissiveRadiance += diffuseColor.rgb * uNight * vMat.z * 1.9;` });
    m.map = t; m.alphaTest = 0.35;
    const mesh = new THREE.Mesh(g, m); mesh.castShadow = false; mesh.receiveShadow = true;
    return mesh;
  }
}

// ---- Lamplight ----------------------------------------------------------------------------
/** Lamps are baked into a top-down map: any surface near one picks up its light. */
export class Lamps {
  constructor() {
    this.cv = document.createElement('canvas'); this.cv.width = 2048; this.cv.height = Math.round((2048 * D) / W);
    this.c = this.cv.getContext('2d'); this.c.fillStyle = '#000'; this.c.fillRect(0, 0, 2048, 2048); this.c.globalCompositeOperation = 'lighter'; this.n = 0;
  }
  pool(x, z, rad = 3, col = [255, 190, 110], k = 0.6) {
    const s = 2048 / W, X = (x + HX) * s, Z = (z + HZ) * s, R = rad * s, g = this.c.createRadialGradient(X, Z, 0, X, Z, R), [r, gg, b] = col;
    for (let i = 0; i <= 6; i++) { const t = i / 6, a = k * Math.pow(1 - t, 1.5); g.addColorStop(t, `rgba(${r},${gg},${b},${a.toFixed(3)})`); }
    this.c.fillStyle = g; this.c.fillRect(X - R, Z - R, R * 2, R * 2); this.n++;
  }
  texture() { const t = new THREE.CanvasTexture(this.cv); t.colorSpace = THREE.NoColorSpace; t.flipY = false; t.anisotropy = 2; return t; }
}
export const BULB = S(0xfff3dc, { r: 0.4, g: 0xffd9a0, t: 0.1, ns: 1 });
export function lampPost(g, L, x, z, o = {}) {
  const y = o.y ?? H(x, z), h = o.h ?? 1.35, s = o.s || S(0x2f4a43, { r: 0.5, m: 0.3 });
  g.cyl(x, y, z, 0.05, 0.03, h, 5, s, null); g.cyl(x, y, z, 0.075, 0.055, 0.16, 5, s, null);
  if (o.arm) { const [ax, az] = o.arm; g.beam([x, y + h, z], [x + ax, y + h + 0.1, z + az], 0.035, s); g.box(x + ax, y + h + 0.04, z + az, 0.18, 0.05, 0.12, BULB); L.pool(x + ax, z + az, o.rad ?? 3.4, [255, 196, 124], o.k ?? 0.62); } else { g.ball(x, y + h + 0.07, z, 0.085, 0.1, 0.085, BULB, 0); L.pool(x, z, o.rad ?? 2.6, [255, 200, 130], o.k ?? 0.55); }
}

// ---- Street furniture and small stuff -----------------------------------------------------
export function bench(g, x, z, ry, y = H(x, z)) {
  g.push(x, y, z, ry); g.box(0, 0.13, 0, 0.52, 0.03, 0.17, C.wood); g.box(0, 0.2, -0.09, 0.52, 0.14, 0.025, C.wood);
  for (const k of [-0.2, 0.2]) g.box(k, 0, 0, 0.03, 0.14, 0.15, C.iron); g.pop();
}
export function rock(g, r, x, y, z, s, st = C.basalt) { const a = r() * 9, b = r() * 9; g.ball(x, y, z, s * r.range(0.8, 1.3), s * r.range(0.55, 0.85), s * r.range(0.8, 1.2), vary(st, r.range(0.75, 1.15)), 1, (nx, ny, nz) => 0.82 + 0.3 * Math.sin(nx * 3.1 + a) * Math.cos(nz * 2.7 + b) + 0.1 * Math.sin(ny * 5 + a), true); }
export const parkedCar = (g, r, x, y, z, ry) => {
  const c = S(r.pick([0x8f2e2a, 0x2f4d6e, 0xd8d6cf, 0x3a3d42, 0x6d7a80, 0x54693f, 0xb98a3a, 0xf0efe9, 0x22364a]), { r: 0.35, m: 0.25 });
  g.push(x, y, z, ry); g.box(0, 0.1, 0, 0.56, 0.2, 1.24, c); g.box(0, 0.3, -0.06, 0.48, 0.17, 0.66, S(0x2b363e, { r: 0.15, m: 0.3 }), c);
  for (const a of [-1, 1]) for (const b of [-1, 1]) { g.push(a * 0.26, 0.11, b * 0.38, 0); g.box(0, -0.1, 0, 0.09, 0.2, 0.2, S(0x1d1e20)); g.pop(); } g.pop();
};
export function flag(list, x, y, z, kind) { list.push({ x, y, z, kind }); }
