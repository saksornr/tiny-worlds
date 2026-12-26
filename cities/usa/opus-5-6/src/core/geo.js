import * as THREE from 'three';
// A tiny modelling kit. Everything in the city is cut from these primitives and
// glued into a handful of meshes. Each vertex carries its own colour, roughness,
// metalness and "glow" (an emissive colour plus the dusk level it wakes up at).

const _c = new THREE.Color();
const cache = new Map();
/** Style: S(0xhex, {r: roughness, m: metalness, g: glowHex, t: 0..1 wake threshold}) */
export function S(color, o = {}) {
  const key = typeof color === 'number' ? `${color}|${o.r ?? ''}|${o.m ?? ''}|${o.g ?? ''}|${o.t ?? ''}|${o.ns || 0}|${o.tint ? 1 : 0}|${o.brick ? 1 : 0}` : null;
  if (key && cache.has(key)) return cache.get(key);
  _c.set(color);
  const s = { c: [_c.r, _c.g, _c.b], m: [o.r ?? 0.85, o.m ?? 0, +(o.ns || 0), o.tint ? 1 : o.brick ? 0.5 : 0], g: [0, 0, 0, 0] };
  if (o.g !== undefined) { _c.set(o.g); s.g = [_c.r, _c.g, _c.b, clampT(o.t ?? 0.4)]; }
  if (key) cache.set(key, s);
  return s;
}
const clampT = (t) => Math.min(1, Math.max(0.01, t));
export const style = (s) => (typeof s === 'number' ? S(s) : s);
/** Same style, brightness-jittered: hand-painted things are never quite uniform. */
export function vary(s, k) {
  s = style(s);
  return { c: s.c.map((v) => Math.min(1, v * k)), m: s.m, g: s.g };
}

class Buf {
  constructor(n, stride, T = Float32Array) { this.a = new T(n * stride); this.n = 0; }
  need(k) { if (this.n + k > this.a.length) { const b = new this.a.constructor(Math.max(this.a.length * 2, this.n + k)); b.set(this.a); this.a = b; } }
}

export class Geo {
  constructor(cap = 4096) {
    this.p = new Buf(cap, 3); this.nn = new Buf(cap, 3); this.c = new Buf(cap, 3);
    this.g = new Buf(cap, 4, Uint8Array); this.mm = new Buf(cap, 4, Uint8Array);
    this.count = 0;
    this.stack = [];
    this.M = new THREE.Matrix4();
    this.identity = true;
    this.limb = null; this.limbs = [];
  }
  push(x = 0, y = 0, z = 0, ry = 0, s = 1) {
    this.stack.push(this.M.clone());
    const t = new THREE.Matrix4().makeRotationY(ry);
    if (s !== 1) t.scale(new THREE.Vector3(s, s, s));
    t.setPosition(x, y, z);
    this.M.multiply(t); this.identity = false;
    return this;
  }
  pushM(m) { this.stack.push(this.M.clone()); this.M.multiply(m); this.identity = false; return this; }
  pop() { this.M = this.stack.pop(); this.identity = this.stack.length === 0; return this; }

  vert(x, y, z, nx, ny, nz, s) {
    if (!this.identity) {
      const e = this.M.elements;
      const X = e[0] * x + e[4] * y + e[8] * z + e[12], Y = e[1] * x + e[5] * y + e[9] * z + e[13], Z = e[2] * x + e[6] * y + e[10] * z + e[14];
      const A = e[0] * nx + e[4] * ny + e[8] * nz, B = e[1] * nx + e[5] * ny + e[9] * nz, C = e[2] * nx + e[6] * ny + e[10] * nz;
      const l = Math.hypot(A, B, C) || 1;
      x = X; y = Y; z = Z; nx = A / l; ny = B / l; nz = C / l;
    }
    const { p, nn, c, g, mm } = this;
    p.need(3); nn.need(3); c.need(3); g.need(4); mm.need(4);
    p.a[p.n++] = x; p.a[p.n++] = y; p.a[p.n++] = z;
    nn.a[nn.n++] = nx; nn.a[nn.n++] = ny; nn.a[nn.n++] = nz;
    c.a[c.n++] = s.c[0]; c.a[c.n++] = s.c[1]; c.a[c.n++] = s.c[2];
    g.a[g.n++] = s.g[0] * 255; g.a[g.n++] = s.g[1] * 255; g.a[g.n++] = s.g[2] * 255; g.a[g.n++] = s.g[3] * 255;
    mm.a[mm.n++] = s.m[0] * 255; mm.a[mm.n++] = s.m[1] * 255; mm.a[mm.n++] = s.m[2] * 255; mm.a[mm.n++] = (s.m[3] || 0) * 255;
    if (this.limb) this.limbs.push(...this.limb);
    this.count++;
  }
  tri(a, b, c, s) {
    s = style(s);
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], wx = c[0] - a[0], wy = c[1] - a[1], wz = c[2] - a[2];
    let nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx;
    const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    this.vert(a[0], a[1], a[2], nx, ny, nz, s); this.vert(b[0], b[1], b[2], nx, ny, nz, s); this.vert(c[0], c[1], c[2], nx, ny, nz, s);
  }
  /** Counter-clockwise quad a,b,c,d. */
  quad(a, b, c, d, s) { this.tri(a, b, c, s); this.tri(a, c, d, s); }
  /** Box centred on (x,z) standing on y. `faces` may drop hidden sides, e.g. '-b' (bottom). */
  box(x, y, z, w, h, d, s, top = s, bottom = false) {
    s = style(s); top = style(top);
    const x0 = x - w / 2, x1 = x + w / 2, z0 = z - d / 2, z1 = z + d / 2, y1 = y + h;
    this.quad([x0, y, z1], [x1, y, z1], [x1, y1, z1], [x0, y1, z1], s);
    this.quad([x1, y, z0], [x0, y, z0], [x0, y1, z0], [x1, y1, z0], s);
    this.quad([x1, y, z1], [x1, y, z0], [x1, y1, z0], [x1, y1, z1], s);
    this.quad([x0, y, z0], [x0, y, z1], [x0, y1, z1], [x0, y1, z0], s);
    this.quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], top);
    if (bottom) this.quad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], s);
    return this;
  }
  cyl(x, y, z, r0, r1, h, seg, s, cap = s, smoothN = true) {
    s = style(s); cap = cap && style(cap);
    const y1 = y + h, sl = (r0 - r1) / (h || 1e-6), nl = Math.hypot(1, sl);
    for (let i = 0; i < seg; i++) {
      const a = (i / seg) * Math.PI * 2, b = ((i + 1) / seg) * Math.PI * 2;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      const P = [[x + ca * r0, y, z + sa * r0], [x + cb * r0, y, z + sb * r0], [x + cb * r1, y1, z + sb * r1], [x + ca * r1, y1, z + sa * r1]];
      if (smoothN) {
        const na = [ca / nl, sl / nl, sa / nl], nb = [cb / nl, sl / nl, sb / nl];
        const v = (p, n) => this.vert(p[0], p[1], p[2], n[0], n[1], n[2], s);
        v(P[0], na); v(P[2], nb); v(P[1], nb);
        v(P[0], na); v(P[3], na); v(P[2], nb);
      } else { this.quad(P[1], P[0], P[3], P[2], s); }
      if (cap && r1 > 1e-4) this.tri([x, y1, z], P[2], P[3], cap);
      if (cap && r0 > 1e-4 && this.capBottom) this.tri([x, y, z], P[0], P[1], cap);
    }
    return this;
  }
  /** Low-poly ball; `lump(nx,ny,nz)` scales the radius for hand-shaped foliage and rocks. */
  ball(x, y, z, rx, ry, rz, s, det = 1, lump = null, flat = false) {
    s = style(s);
    const T = icos(det);
    const f = (n) => { const k = lump ? lump(n[0], n[1], n[2]) : 1; return [x + n[0] * rx * k, y + n[1] * ry * k, z + n[2] * rz * k]; };
    for (const [a, b, c] of T) {
      const A = f(a), B = f(b), C = f(c);
      if (flat) this.tri(A, B, C, s);
      else for (const [q, n] of [[A, a], [B, b], [C, c]]) {
        const nx = n[0] / rx, ny = n[1] / ry, nz = n[2] / rz, l = Math.hypot(nx, ny, nz);
        this.vert(q[0], q[1], q[2], nx / l, ny / l, nz / l, s);
      }
    }
    return this;
  }
  /** Gable roof; ridge runs along x when axis = 'x'. */
  gable(x, y, z, w, h, d, s, axis = 'x', wall = null, over = 0.12) {
    const hw = w / 2, hd = d / 2, o = over;
    s = style(s);
    const th = 0.07;
    if (axis === 'x') {
      const dy = (h * o) / hd;
      const L = [[-hw - o, -dy, hd + o], [hw + o, -dy, hd + o], [hw + o, h, 0], [-hw - o, h, 0]];
      this.push(x, y, z);
      this.quad(...L, s);
      this.quad([hw + o, -dy, -hd - o], [-hw - o, -dy, -hd - o], [-hw - o, h, 0], [hw + o, h, 0], s);
      for (const sx of [-1, 1]) {
        const X = sx * (hw + o);
        const q = [[X, -dy, hd + o], [X, -dy - th, hd + o], [X, h - th, 0], [X, h, 0]], r = [[X, -dy, -hd - o], [X, -dy - th, -hd - o], [X, h - th, 0], [X, h, 0]];
        if (sx > 0) { this.quad(q[0], q[1], q[2], q[3], s); this.quad(r[3], r[2], r[1], r[0], s); } else { this.quad(q[3], q[2], q[1], q[0], s); this.quad(r[0], r[1], r[2], r[3], s); }
        if (wall) {
          const Y = sx * hw;
          if (sx > 0) this.tri([Y, 0, hd], [Y, 0, -hd], [Y, h - 0.02, 0], wall); else this.tri([Y, 0, -hd], [Y, 0, hd], [Y, h - 0.02, 0], wall);
        }
      }
      this.quad([-hw - o, -dy - th, hd + o], [hw + o, -dy - th, hd + o], [hw + o, -dy, hd + o], [-hw - o, -dy, hd + o], s);
      this.quad([hw + o, -dy - th, -hd - o], [-hw - o, -dy - th, -hd - o], [-hw - o, -dy, -hd - o], [hw + o, -dy, -hd - o], s);
      this.pop();
    } else {
      this.push(x, y, z, Math.PI / 2);
      this.gable(0, 0, 0, d, h, w, s, 'x', wall, over);
      this.pop();
    }
    return this;
  }
  hip(x, y, z, w, h, d, s, topW = 0, topD = 0, over = 0.12) {
    const a = w / 2 + over, b = d / 2 + over, c = topW / 2, e = topD / 2;
    const A = [[x - a, y, z + b], [x + a, y, z + b], [x + a, y, z - b], [x - a, y, z - b]];
    const B = [[x - c, y + h, z + e], [x + c, y + h, z + e], [x + c, y + h, z - e], [x - c, y + h, z - e]];
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; this.quad(A[i], A[j], B[j], B[i], s); }
    if (topW && topD) this.quad(B[0], B[1], B[2], B[3], s);
    this.quad([x - a, y, z - b], [x + a, y, z - b], [x + a, y, z + b], [x - a, y, z + b], s);
    return this;
  }
  /** Square-section beam between two points. */
  beam(a, b, t, s, t2 = t) {
    s = style(s);
    const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    const L = d.length(); if (L < 1e-5) return this;
    d.divideScalar(L);
    const up = Math.abs(d.y) > 0.95 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    const r = new THREE.Vector3().crossVectors(up, d).normalize(), u = new THREE.Vector3().crossVectors(d, r);
    const m = new THREE.Matrix4().makeBasis(r, u, d).setPosition(a[0], a[1], a[2]);
    this.pushM(m);
    const x = t / 2, y = t2 / 2;
    this.quad([-x, -y, L], [x, -y, L], [x, y, L], [-x, y, L], s);
    this.quad([x, -y, 0], [-x, -y, 0], [-x, y, 0], [x, y, 0], s);
    this.quad([x, -y, L], [x, -y, 0], [x, y, 0], [x, y, L], s);
    this.quad([-x, -y, 0], [-x, -y, L], [-x, y, L], [-x, y, 0], s);
    this.quad([-x, y, L], [x, y, L], [x, y, 0], [-x, y, 0], s);
    this.quad([-x, -y, 0], [x, -y, 0], [x, -y, L], [-x, -y, L], s);
    this.pop();
    return this;
  }
  /** Extrude a counter-clockwise (seen from above, x right / z down => pass as listed) footprint. */
  prism(pts, y, h, s, top = s, inset = 0) {
    let area = 0;
    for (let i = 0; i < pts.length; i++) { const [a, b] = pts[i], [c, d] = pts[(i + 1) % pts.length]; area += a * d - c * b; }
    if (area > 0) pts = pts.slice().reverse();
    let cx = 0, cz = 0; for (const p of pts) { cx += p[0]; cz += p[1]; } cx /= pts.length; cz /= pts.length;
    const q = inset ? pts.map(([a, b]) => [a + (cx - a) * inset, b + (cz - b) * inset]) : pts;
    for (let i = 0; i < pts.length; i++) {
      const j = (i + 1) % pts.length;
      this.quad([pts[i][0], y, pts[i][1]], [pts[j][0], y, pts[j][1]], [q[j][0], y + h, q[j][1]], [q[i][0], y + h, q[i][1]], s);
    }
    if (top) {
      const tris = THREE.ShapeUtils.triangulateShape(q.map((p) => new THREE.Vector2(p[0], p[1])), []);
      for (const [a, b, c] of tris) {
        const A = [q[a][0], y + h, q[a][1]], B = [q[b][0], y + h, q[b][1]], C = [q[c][0], y + h, q[c][1]];
        const ny = (B[2] - A[2]) * (C[0] - A[0]) - (B[0] - A[0]) * (C[2] - A[2]);
        if (ny > 0) this.tri(A, B, C, top); else this.tri(A, C, B, top);
      }
    }
    return this;
  }
  build() {
    const b = new THREE.BufferGeometry();
    const n = this.count;
    b.setAttribute('position', new THREE.BufferAttribute(this.p.a.slice(0, n * 3), 3));
    b.setAttribute('normal', new THREE.BufferAttribute(this.nn.a.slice(0, n * 3), 3));
    b.setAttribute('color', new THREE.BufferAttribute(this.c.a.slice(0, n * 3), 3));
    b.setAttribute('aGlow', new THREE.BufferAttribute(this.g.a.slice(0, n * 4), 4, true));
    b.setAttribute('aMat', new THREE.BufferAttribute(this.mm.a.slice(0, n * 4), 4, true));
    if (this.limbs.length) b.setAttribute('aLimb', new THREE.BufferAttribute(new Float32Array(this.limbs), 4));
    b.computeBoundingSphere(); b.computeBoundingBox();
    return b;
  }
}

const icoCache = {};
function icos(det) {
  if (icoCache[det]) return icoCache[det];
  const g = new THREE.IcosahedronGeometry(1, det), p = g.attributes.position, out = [];
  for (let i = 0; i < p.count; i += 3) out.push([0, 1, 2].map((k) => [p.getX(i + k), p.getY(i + k), p.getZ(i + k)]));
  return (icoCache[det] = out);
}

/** Arc-length parametrised polyline in x/z with optional y. */
export class Path {
  constructor(pts, closed = false) {
    this.pts = closed ? [...pts, pts[0]] : pts; this.closed = closed;
    this.cum = [0];
    for (let i = 1; i < this.pts.length; i++) this.cum.push(this.cum[i - 1] + Math.hypot(this.pts[i][0] - this.pts[i - 1][0], this.pts[i][1] - this.pts[i - 1][1]));
    this.length = this.cum[this.cum.length - 1];
  }
  /** -> out {x, z, dx, dz} */
  at(s, out = {}) {
    if (this.closed) { s %= this.length; if (s < 0) s += this.length; } else s = Math.min(this.length, Math.max(0, s));
    let lo = 0, hi = this.cum.length - 2;
    while (lo < hi) { const m = (lo + hi + 1) >> 1; if (this.cum[m] <= s) lo = m; else hi = m - 1; }
    const a = this.pts[lo], b = this.pts[lo + 1], L = this.cum[lo + 1] - this.cum[lo] || 1e-6, t = (s - this.cum[lo]) / L;
    out.x = a[0] + (b[0] - a[0]) * t; out.z = a[1] + (b[1] - a[1]) * t;
    out.dx = (b[0] - a[0]) / L; out.dz = (b[1] - a[1]) / L;
    return out;
  }
  offset(d) {
    const P = this.pts, n = P.length, out = [];
    const last = this.closed ? n - 1 : n;
    for (let i = 0; i < last; i++) {
      const a = this.closed ? P[(i - 1 + n - 1) % (n - 1)] : P[Math.max(0, i - 1)], b = this.closed ? P[(i + 1) % (n - 1)] : P[Math.min(n - 1, i + 1)];
      const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1;
      out.push([P[i][0] - (dz / l) * d, P[i][1] + (dx / l) * d]);
    }
    return new Path(out, this.closed);
  }
}
/** Closed or open Catmull-Rom through 2-D points. */
export function spline(pts, closed = false, step = 10) {
  const n = pts.length, out = [];
  const P = (i) => (closed ? pts[((i % n) + n) % n] : pts[Math.min(n - 1, Math.max(0, i))]);
  const m = closed ? n : n - 1;
  for (let i = 0; i < m; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    for (let k = 0; k < step; k++) {
      const t = k / step, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map((a) => 0.5 * (2 * p1[a] + (p2[a] - p0[a]) * t + (2 * p0[a] - 5 * p1[a] + 4 * p2[a] - p3[a]) * t2 + (3 * p1[a] - p0[a] - 3 * p2[a] + p3[a]) * t3)));
    }
  }
  if (!closed) out.push(pts[n - 1].slice());
  return new Path(out, closed);
}
