// Accumulates thousands of small parts into one big vertex buffer.
// Every vertex carries a "kind" that the shared material turns into roof tile, brick, lattice, lantern and so on.
import * as THREE from 'three';

export const K = {
  PLAIN: 0, TILE: 1, BRICK: 2, PLASTER: 3, WOOD: 4, WINDOW: 5, PAVE: 6, GOLD: 7, LANTERN: 8, EARTH: 9,
  LED: 10, MOSAIC: 11, LATTICE: 12, SHOP: 13, GLAZE: 14, FABRIC: 15, SCREEN: 16, CLAY: 17, ROCK: 18, SHUTTER: 19, LAMP: 20, ASPHALT: 21, LAND: 22,
};

const _v = new THREE.Vector3(), _n = new THREE.Vector3(), _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Color();
const hexCache = new Map();
function rgb(c) {
  if (Array.isArray(c)) return c;
  let r = hexCache.get(c);
  if (!r) {
    _c.set(c);
    _c.getRGB(_c, THREE.SRGBColorSpace);
    r = [_c.r, _c.g, _c.b];
    hexCache.set(c, r);
  }
  return r;
}

export class Builder {
  constructor(cap = 4096) {
    this.cap = cap;
    this.n = 0;
    this.pos = new Float32Array(cap * 3);
    this.nor = new Float32Array(cap * 3);
    this.uv = new Float32Array(cap * 2);
    this.col = new Uint8Array(cap * 4);
    this.kr = new Float32Array(cap * 2);
    this.ext = null;
    this.idx = [];
    this.m = new THREE.Matrix4();
    this.nm = new THREE.Matrix3();
    this.stack = [];
    this.c = [1, 1, 1];
    this.k = 0;
    this.r = 0;
    this.flipped = false;
  }
  // Optional extra per-vertex data (used for rigs: part index and colour slot).
  withExt() { this.ext = new Float32Array(this.cap * 4); this.e = [0, 0, 0, 0]; return this; }
  setExt(...e) { this.e = e; return this; }
  grow(need) {
    if (this.n + need <= this.cap) return;
    while (this.cap < this.n + need) this.cap = Math.ceil(this.cap * 1.7);
    const g = (o, C, s) => { const a = new C(this.cap * s); a.set(o); return a; };
    this.pos = g(this.pos, Float32Array, 3);
    this.nor = g(this.nor, Float32Array, 3);
    this.uv = g(this.uv, Float32Array, 2);
    this.col = g(this.col, Uint8Array, 4);
    this.kr = g(this.kr, Float32Array, 2);
    if (this.ext) this.ext = g(this.ext, Float32Array, 4);
  }
  // --- transform stack -------------------------------------------------------
  _upd() { this.nm.getNormalMatrix(this.m); this.flipped = this.m.determinant() < 0; }
  push() { this.stack.push(this.m.clone()); return this; }
  pop() { this.m.copy(this.stack.pop()); this._upd(); return this; }
  at(x, y, z, ry = 0, s = 1) {
    this.push();
    this.m.multiply(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)),
      typeof s === 'number' ? new THREE.Vector3(s, s, s) : new THREE.Vector3(...s)));
    this._upd();
    return this;
  }
  rot(rx, ry, rz) { this.m.multiply(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz))); this._upd(); return this; }
  mul(m) { this.m.multiply(m); this._upd(); return this; }
  // --- style -----------------------------------------------------------------
  s(color, kind = 0, rand = 0) { this.c = rgb(color); this.k = kind; this.r = rand; return this; }
  // --- vertices --------------------------------------------------------------
  v(x, y, z, nx, ny, nz, u = 0, v = 0, shade = 1) {
    this.grow(1);
    const i = this.n++;
    _v.set(x, y, z).applyMatrix4(this.m);
    _n.set(nx, ny, nz).applyMatrix3(this.nm);
    if (!(_n.lengthSq() > 1e-14)) _n.set(0, 1, 0);
    _n.normalize();
    this.pos[i * 3] = _v.x; this.pos[i * 3 + 1] = _v.y; this.pos[i * 3 + 2] = _v.z;
    this.nor[i * 3] = _n.x; this.nor[i * 3 + 1] = _n.y; this.nor[i * 3 + 2] = _n.z;
    this.uv[i * 2] = u; this.uv[i * 2 + 1] = v;
    const c = this.c;
    this.col[i * 4] = Math.min(255, c[0] * shade * 255);
    this.col[i * 4 + 1] = Math.min(255, c[1] * shade * 255);
    this.col[i * 4 + 2] = Math.min(255, c[2] * shade * 255);
    this.col[i * 4 + 3] = 255;
    this.kr[i * 2] = this.k; this.kr[i * 2 + 1] = this.r;
    if (this.ext) { this.ext[i * 4] = this.e[0]; this.ext[i * 4 + 1] = this.e[1]; this.ext[i * 4 + 2] = this.e[2]; this.ext[i * 4 + 3] = this.e[3]; }
    return i;
  }
  f(a, b, c) { if (this.flipped) this.idx.push(a, c, b); else this.idx.push(a, b, c); }
  // Quad a,b,c,d counter-clockwise when seen from outside.
  quad(a, b, c, d, uv = null, shades = null) {
    _a.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    _b.set(d[0] - a[0], d[1] - a[1], d[2] - a[2]);
    if (_b.lengthSq() < 1e-9) _b.set(c[0] - a[0], c[1] - a[1], c[2] - a[2]);
    const lu = _a.length(), lv = _b.length();
    _a.cross(_b).normalize();
    const { x, y, z } = _a;
    const U = uv || [[0, 0], [lu, 0], [lu, lv], [0, lv]], S = shades || [1, 1, 1, 1];
    const i = this.v(...a, x, y, z, ...U[0], S[0]);
    this.v(...b, x, y, z, ...U[1], S[1]);
    this.v(...c, x, y, z, ...U[2], S[2]);
    this.v(...d, x, y, z, ...U[3], S[3]);
    this.f(i, i + 1, i + 2); this.f(i, i + 2, i + 3);
    return this;
  }
  tri(a, b, c) {
    _a.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    _b.set(c[0] - a[0], c[1] - a[1], c[2] - a[2]);
    _a.cross(_b).normalize();
    const { x, y, z } = _a;
    const i = this.v(...a, x, y, z, a[0] + a[2], a[1]);
    this.v(...b, x, y, z, b[0] + b[2], b[1]);
    this.v(...c, x, y, z, c[0] + c[2], c[1]);
    this.f(i, i + 1, i + 2);
    return this;
  }
  // Box standing on y, centred on x and z. skip: string of faces to leave out, from "xXyYzZ" (lower case = negative side).
  box(w, h, d, x = 0, y = 0, z = 0, skip = 'y') {
    const x0 = x - w / 2, x1 = x + w / 2, y1 = y + h, z0 = z - d / 2, z1 = z + d / 2;
    if (!skip.includes('Z')) this.quad([x0, y, z1], [x1, y, z1], [x1, y1, z1], [x0, y1, z1]);
    if (!skip.includes('z')) this.quad([x1, y, z0], [x0, y, z0], [x0, y1, z0], [x1, y1, z0]);
    if (!skip.includes('X')) this.quad([x1, y, z1], [x1, y, z0], [x1, y1, z0], [x1, y1, z1]);
    if (!skip.includes('x')) this.quad([x0, y, z0], [x0, y, z1], [x0, y1, z1], [x0, y1, z0]);
    if (!skip.includes('Y')) this.quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]);
    if (!skip.includes('y')) this.quad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]);
    return this;
  }
  // Tapered cylinder on y. Smooth sides.
  cyl(r0, r1, h, seg = 8, x = 0, y = 0, z = 0, caps = 'Y') {
    const base = this.n, sl = (r0 - r1) / h;
    for (let i = 0; i <= seg; i++) {
      const a = (i / seg) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
      this.v(x + c * r0, y, z + s * r0, c, sl, s, (a * (r0 + r1)) / 2, 0);
      this.v(x + c * r1, y + h, z + s * r1, c, sl, s, (a * (r0 + r1)) / 2, h);
    }
    for (let i = 0; i < seg; i++) { const q = base + i * 2; this.f(q, q + 1, q + 3); this.f(q, q + 3, q + 2); }
    if (caps.includes('Y') && r1 > 0.001) this.disc(r1, seg, x, y + h, z, 1);
    if (caps.includes('y') && r0 > 0.001) this.disc(r0, seg, x, y, z, -1);
    return this;
  }
  disc(r, seg, x, y, z, up = 1, rz = r) {
    const c = this.v(x, y, z, 0, up, 0, 0, 0);
    for (let i = 0; i <= seg; i++) {
      const a = (i / seg) * Math.PI * 2;
      this.v(x + Math.cos(a) * r, y, z + Math.sin(a) * rz, 0, up, 0, Math.cos(a) * r, Math.sin(a) * r);
    }
    for (let i = 1; i <= seg; i++) up > 0 ? this.f(c, c + i + 1, c + i) : this.f(c, c + i, c + i + 1);
    return this;
  }
  // Revolve a list of [radius, y] pairs.
  lathe(pts, seg = 16, x = 0, y = 0, z = 0) {
    const base = this.n, m = pts.length;
    let len = 0;
    for (let j = 0; j < m; j++) {
      const p = pts[Math.max(0, j - 1)], q = pts[Math.min(m - 1, j + 1)];
      let nx = q[1] - p[1], ny = -(q[0] - p[0]);
      const l = Math.hypot(nx, ny) || 1;
      nx /= l; ny /= l;
      if (j) len += Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]);
      for (let i = 0; i <= seg; i++) {
        const a = (i / seg) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
        this.v(x + c * pts[j][0], y + pts[j][1], z + s * pts[j][0], c * nx, ny, s * nx, a * pts[j][0], len);
      }
    }
    for (let j = 0; j < m - 1; j++)
      for (let i = 0; i < seg; i++) {
        const a = base + j * (seg + 1) + i, b = a + seg + 1;
        this.f(a, b, b + 1); this.f(a, b + 1, a + 1);
      }
    return this;
  }
  sphere(r, seg = 10, x = 0, y = 0, z = 0, sy = 1, rings = 0) {
    const pts = [], n = rings || Math.max(4, Math.round(seg * 0.6));
    for (let i = 0; i <= n; i++) { const a = -Math.PI / 2 + (i / n) * Math.PI; pts.push([Math.cos(a) * r, Math.sin(a) * r * sy]); }
    return this.lathe(pts, seg, x, y, z);
  }
  // Smooth surface from fn(u, v) -> [x, y, z] with u and v in 0..1.
  grid(fn, nu, nv, { flip = false, uv = null, shade = null } = {}) {
    const base = this.n, P = [];
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) P.push(fn(i / nu, j / nv));
    const g = (i, j) => P[Math.max(0, Math.min(nv, j)) * (nu + 1) + Math.max(0, Math.min(nu, i))];
    for (let j = 0; j <= nv; j++)
      for (let i = 0; i <= nu; i++) {
        const l = g(i - 1, j), r = g(i + 1, j), d = g(i, j - 1), t = g(i, j + 1), p = g(i, j);
        _a.set(r[0] - l[0], r[1] - l[1], r[2] - l[2]);
        _b.set(t[0] - d[0], t[1] - d[1], t[2] - d[2]);
        _a.cross(_b).normalize();
        if (flip) _a.negate();
        const q = uv ? uv(i / nu, j / nv, p) : [i / nu, j / nv];
        this.v(p[0], p[1], p[2], _a.x, _a.y, _a.z, q[0], q[1], shade ? shade(i / nu, j / nv, p) : 1);
      }
    for (let j = 0; j < nv; j++)
      for (let i = 0; i < nu; i++) {
        const a = base + j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1;
        if (flip) { this.f(a, d, b); this.f(a, c, d); } else { this.f(a, b, d); this.f(a, d, c); }
      }
    return this;
  }
  // Round tube along points [[x,y,z], ...]; radius may be a number or fn(t).
  tube(pts, radius = 0.05, seg = 5, caps = true) {
    const base = this.n, n = pts.length, T = new THREE.Vector3(), N = new THREE.Vector3(), B = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
    let len = 0;
    for (let i = 0; i < n; i++) {
      const p = pts[Math.max(0, i - 1)], q = pts[Math.min(n - 1, i + 1)], c = pts[i];
      T.set(q[0] - p[0], q[1] - p[1], q[2] - p[2]).normalize();
      if (Math.abs(T.y) > 0.98) up.set(1, 0, 0); else up.set(0, 1, 0);
      N.crossVectors(up, T).normalize();
      B.crossVectors(T, N);
      if (i) len += Math.hypot(c[0] - pts[i - 1][0], c[1] - pts[i - 1][1], c[2] - pts[i - 1][2]);
      const r = typeof radius === 'function' ? radius(i / (n - 1)) : radius;
      for (let k = 0; k <= seg; k++) {
        const a = (k / seg) * Math.PI * 2, cs = Math.cos(a), sn = Math.sin(a);
        const nx = N.x * cs + B.x * sn, ny = N.y * cs + B.y * sn, nz = N.z * cs + B.z * sn;
        this.v(c[0] + nx * r, c[1] + ny * r, c[2] + nz * r, nx, ny, nz, a * r, len);
      }
    }
    for (let i = 0; i < n - 1; i++)
      for (let k = 0; k < seg; k++) {
        const a = base + i * (seg + 1) + k, b = a + seg + 1;
        this.f(a, a + 1, b + 1); this.f(a, b + 1, b);
      }
    if (caps) {
      const c0 = this.v(...pts[0], -T.x, -T.y, -T.z);
      for (let k = 0; k < seg; k++) this.f(c0, base + k + 1, base + k);
      const l = base + (n - 1) * (seg + 1), c1 = this.v(...pts[n - 1], T.x, T.y, T.z);
      for (let k = 0; k < seg; k++) this.f(c1, l + k, l + k + 1);
    }
    return this;
  }
  // Rectangular beam between two points.
  beam(a, b, w, h) {
    const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], l = Math.hypot(dx, dy, dz);
    const m = new THREE.Matrix4().lookAt(new THREE.Vector3(dx, dy, dz), new THREE.Vector3(), Math.abs(dy) > l * 0.98 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0));
    m.setPosition(a[0], a[1], a[2]);
    this.push(); this.mul(m);
    this.box(w, h, l, 0, -h / 2, l / 2, '');
    return this.pop();
  }
  // Extrude a flat outline of [x, y] pairs along z (counter-clockwise, convex or not), centred on z = 0.
  extrude(poly, depth, front = true, back = true) {
    const sh = poly.map((p) => new THREE.Vector2(p[0], p[1])), tri = THREE.ShapeUtils.triangulateShape(sh, []), z1 = depth / 2;
    if (front) { const o = this.n; for (const p of poly) this.v(p[0], p[1], z1, 0, 0, 1, p[0], p[1]); for (const t of tri) this.f(o + t[0], o + t[1], o + t[2]); }
    if (back) { const o = this.n; for (const p of poly) this.v(p[0], p[1], -z1, 0, 0, -1, p[0], p[1]); for (const t of tri) this.f(o + t[0], o + t[2], o + t[1]); }
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length];
      this.quad([a[0], a[1], z1], [a[0], a[1], -z1], [b[0], b[1], -z1], [b[0], b[1], z1]);
    }
    return this;
  }
  geometry() {
    const g = new THREE.BufferGeometry(), n = this.n;
    g.setAttribute('position', new THREE.BufferAttribute(this.pos.slice(0, n * 3), 3));
    g.setAttribute('normal', new THREE.BufferAttribute(this.nor.slice(0, n * 3), 3));
    g.setAttribute('aUv', new THREE.BufferAttribute(this.uv.slice(0, n * 2), 2));
    g.setAttribute('aCol', new THREE.BufferAttribute(this.col.slice(0, n * 4), 4, true));
    g.setAttribute('aKR', new THREE.BufferAttribute(this.kr.slice(0, n * 2), 2));
    if (this.ext) g.setAttribute('aExt', new THREE.BufferAttribute(this.ext.slice(0, n * 4), 4));
    g.setIndex(n > 65535 ? new THREE.BufferAttribute(new Uint32Array(this.idx), 1) : new THREE.BufferAttribute(new Uint16Array(this.idx), 1));
    g.computeBoundingSphere();
    return g;
  }
}
