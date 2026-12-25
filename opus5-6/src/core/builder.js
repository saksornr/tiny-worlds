// Builder gathers hundreds of small hand-placed shapes into one mesh.
// Each vertex carries colour plus four craft values: roughness, metalness, glow
// and the moment in the evening at which that glow switches on.
import * as THREE from 'three';

const colours = new Map();
export function col(c) {
  if (c && c.isColor) return c;
  let k = colours.get(c);
  if (!k) colours.set(c, (k = new THREE.Color(c)));
  return k;
}
export const mix = (a, b, t) => col(a).clone().lerp(col(b), t);

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const v = V(), n = V(), nm = new THREE.Matrix3(), tmp = new THREE.Color();
const q = new THREE.Quaternion(), e = new THREE.Euler();

const cache = new Map();
const cached = (key, make) => { let g = cache.get(key); if (!g) cache.set(key, (g = make())); return g; };

export class Builder {
  constructor() {
    this.p = []; this.n = []; this.c = []; this.m = []; this.i = [];
    this.stack = [new THREE.Matrix4()];
  }
  get M() { return this.stack[this.stack.length - 1]; }
  get count() { return this.p.length / 3; }

  push(x = 0, y = 0, z = 0, ry = 0, s = 1, rx = 0, rz = 0) {
    q.setFromEuler(e.set(rx, ry, rz, 'YXZ'));
    const sc = typeof s === 'number' ? V(s, s, s) : V(...s);
    this.stack.push(this.M.clone().multiply(new THREE.Matrix4().compose(V(x, y, z), q, sc)));
    return this;
  }
  pop() { this.stack.pop(); return this; }
  // Where does a local point land in the world?
  at(x, y, z) { return V(x, y, z).applyMatrix4(this.M); }

  // Raw geometry: flat arrays in local space. colour may be a function (x,y,z) => Color
  raw(pos, nor, idx, colour, o = {}) {
    const base = this.count, M = this.M; nm.getNormalMatrix(M);
    const fn = typeof colour === 'function' ? colour : null, c0 = fn ? null : col(colour);
    const r = o.r ?? 0.82, mt = o.m ?? 0, g = o.g ?? 0, ph = o.ph ?? 0.5;
    for (let k = 0; k < pos.length; k += 3) {
      const x = pos[k], y = pos[k + 1], z = pos[k + 2];
      v.set(x, y, z).applyMatrix4(M); this.p.push(v.x, v.y, v.z);
      n.set(nor[k], nor[k + 1], nor[k + 2]).applyMatrix3(nm).normalize(); this.n.push(n.x, n.y, n.z);
      const c = fn ? fn(x, y, z, tmp) || tmp : c0; this.c.push(c.r, c.g, c.b);
      this.m.push(r, mt, g, ph);
    }
    if (idx) for (let k = 0; k < idx.length; k++) this.i.push(base + idx[k]);
    else for (let k = 0; k < pos.length / 3; k++) this.i.push(base + k);
    return this;
  }
  geo(g, colour, o) {
    return this.raw(g.attributes.position.array, g.attributes.normal.array, g.index && g.index.array, colour, o);
  }
  _unit(g, x, y, z, sx, sy, sz, colour, o = {}) {
    this.push(x, y, z, o.ry || 0, [sx, sy, sz], o.rx || 0, o.rz || 0);
    this.geo(g, colour, o); this.pop(); return this;
  }

  // Primitives -----------------------------------------------------------------
  box(x, y, z, w, h, d, colour, o) { return this._unit(cached('box', () => new THREE.BoxGeometry(1, 1, 1)), x, y, z, w, h, d, colour, o); }
  // Base sits at y.
  cyl(x, y, z, rt, rb, h, seg, colour, o) {
    const ratio = +(rt / rb).toFixed(3);
    const g = cached(`cyl${ratio}|${seg}`, () => new THREE.CylinderGeometry(ratio, 1, 1, seg).translate(0, 0.5, 0));
    return this._unit(g, x, y, z, rb, h, rb, colour, o);
  }
  ball(x, y, z, rx, ry, rz, colour, o = {}) {
    const d = o.seg || 10;
    const g = cached(`ball${d}`, () => new THREE.SphereGeometry(1, d, Math.max(5, Math.round(d * 0.65))));
    return this._unit(g, x, y, z, rx, ry, rz, colour, o);
  }
  cone(x, y, z, r, h, seg, colour, o) {
    const g = cached(`cone${seg}`, () => new THREE.ConeGeometry(1, 1, seg).translate(0, 0.5, 0));
    return this._unit(g, x, y, z, r, h, r, colour, o);
  }
  torus(x, y, z, r, t, colour, o = {}) {
    const g = cached(`tor${(t / r).toFixed(3)}|${o.arc || 0}|${o.seg || 16}`, () => new THREE.TorusGeometry(1, t / r, o.rs || 6, o.seg || 16, o.arc || Math.PI * 2));
    return this._unit(g, x, y, z, r, r, r, colour, o);
  }
  lathe(profile, seg, colour, o = {}) {
    const g = new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), seg);
    return this.geo(g, colour, o);
  }
  // A square beam from a to b, `up` tall and `wide` across.
  beam(ax, ay, az, bx, by, bz, wide, up, colour, o) {
    const dx = bx - ax, dy = by - ay, dz = bz - az, L = Math.hypot(dx, dy, dz) || 1e-5;
    const ry = Math.atan2(dx, dz), rx = -Math.asin(dy / L);
    return this._unit(cached('box', () => new THREE.BoxGeometry(1, 1, 1)), (ax + bx) / 2, (ay + by) / 2, (az + bz) / 2, wide, up, L, colour, { ...o, ry, rx });
  }
  // Round tube through points; radius is a number or t => number.
  tube(pts, radius, rad, colour, o = {}) {
    const N = pts.length, pos = [], nor = [], idx = [];
    const rf = typeof radius === 'function' ? radius : () => radius;
    let side = V(0, 0, 0); const T = V(), B = V();
    const sy = o.flat || 1;
    for (let k = 0; k < N; k++) {
      T.copy(pts[Math.min(N - 1, k + 1)]).sub(pts[Math.max(0, k - 1)]).normalize();
      if (k === 0) { side.set(0, 1, 0).cross(T); if (side.lengthSq() < 1e-4) side.set(1, 0, 0); side.normalize(); }
      else { side.addScaledVector(T, -side.dot(T)).normalize(); }
      B.copy(T).cross(side).normalize();
      const r = rf(k / (N - 1));
      for (let j = 0; j <= rad; j++) {
        const a = (j / rad) * Math.PI * 2, cx = Math.cos(a), cy = Math.sin(a) * sy;
        const nx = side.x * cx + B.x * cy, ny = side.y * cx + B.y * cy, nz = side.z * cx + B.z * cy;
        pos.push(pts[k].x + nx * r, pts[k].y + ny * r, pts[k].z + nz * r); nor.push(nx, ny, nz);
      }
    }
    const w = rad + 1;
    for (let k = 0; k < N - 1; k++) for (let j = 0; j < rad; j++) {
      const a = k * w + j, b = a + w; idx.push(a, a + 1, b, a + 1, b + 1, b);
    }
    return this.raw(pos, nor, idx, colour, o);
  }
  // A grid surface: fn(u,v) => [x,y,z]; normals from differences.
  surface(nu, nv, fn, colour, o = {}) {
    const pos = [], idx = [];
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) pos.push(...fn(i / nu, j / nv));
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
      const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1;
      if (o.flip) idx.push(a, c, b, b, c, d); else idx.push(a, b, c, b, d, c);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
    let use = g; if (o.facet) use = g.toNonIndexed();
    use.computeVertexNormals();
    return this.geo(use, colour, o);
  }
  // Flat quad from four corners, counter-clockwise as seen from the front.
  quad(a, b, c, d, colour, o) {
    // From the diagonals, so a quad folded into a triangle still has a normal
    const ux = c[0] - a[0], uy = c[1] - a[1], uz = c[2] - a[2], wx = d[0] - b[0], wy = d[1] - b[1], wz = d[2] - b[2];
    const N = V(uy * wz - uz * wy, uz * wx - ux * wz, ux * wy - uy * wx).normalize();
    const nn = [N.x, N.y, N.z];
    return this.raw([...a, ...b, ...c, ...d], [...nn, ...nn, ...nn, ...nn], [0, 1, 2, 0, 2, 3], colour, o);
  }

  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.setAttribute('aMat', new THREE.Float32BufferAttribute(this.m, 4));
    g.setIndex(this.count > 65535 ? new THREE.Uint32BufferAttribute(this.i, 1) : new THREE.Uint16BufferAttribute(this.i, 1));
    this.p = this.n = this.c = this.m = this.i = null;
    return g;
  }
}
