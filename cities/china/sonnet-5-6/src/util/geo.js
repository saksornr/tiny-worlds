// The "Builder": every static brick, tile and leaf is appended into one big vertex-coloured
// buffer per material family, so a city of ~100k parts renders in a handful of draw calls.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { rng } from './rng.js';

class Grow {
  constructor(Type, size = 4096) {
    this.Type = Type;
    this.a = new Type(size);
    this.n = 0;
  }
  reserve(extra) {
    if (this.n + extra <= this.a.length) return;
    let len = this.a.length * 2;
    while (len < this.n + extra) len *= 2;
    const b = new this.Type(len);
    b.set(this.a.subarray(0, this.n));
    this.a = b;
  }
  view() {
    return this.a.slice(0, this.n);
  }
}

class Bucket {
  constructor() {
    this.pos = new Grow(Float32Array);
    this.nrm = new Grow(Float32Array);
    this.col = new Grow(Float32Array);
    this.ext = new Grow(Float32Array);
    this.uv = new Grow(Float32Array);
    this.idx = new Grow(Uint32Array);
    this.verts = 0;
  }
  toGeometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos.view(), 3));
    g.setAttribute('normal', new THREE.BufferAttribute(this.nrm.view(), 3));
    g.setAttribute('color', new THREE.BufferAttribute(this.col.view(), 3));
    g.setAttribute('aExtra', new THREE.BufferAttribute(this.ext.view(), 2));
    g.setAttribute('uv', new THREE.BufferAttribute(this.uv.view(), 2));
    g.setIndex(new THREE.BufferAttribute(this.idx.view(), 1));
    g.computeBoundingSphere();
    return g;
  }
}

/* ------------------------------ template geometry ------------------------------ */
const cache = new Map();
function cached(key, make) {
  let g = cache.get(key);
  if (!g) {
    g = make();
    if (!g.index) {
      const n = g.attributes.position.count;
      const ix = new Array(n);
      for (let i = 0; i < n; i++) ix[i] = i;
      g.setIndex(ix);
    }
    cache.set(key, g);
  }
  return g;
}

export const T = {
  box: () => cached('box', () => new THREE.BoxGeometry(1, 1, 1)),
  cyl: (rt, rb, seg = 8, open = false) =>
    cached(`cyl${rt.toFixed(3)}_${rb.toFixed(3)}_${seg}_${open}`, () => new THREE.CylinderGeometry(rt, rb, 1, seg, 1, open)),
  sphere: (ws = 10, hs = 7) => cached(`sph${ws}_${hs}`, () => new THREE.SphereGeometry(1, ws, hs)),
  dome: (ws = 10, hs = 5) => cached(`dome${ws}_${hs}`, () => new THREE.SphereGeometry(1, ws, hs, 0, Math.PI * 2, 0, Math.PI / 2)),
  ico: (d = 0) => cached(`ico${d}`, () => new THREE.IcosahedronGeometry(1, d)),
  tet: () => cached('tet', () => new THREE.TetrahedronGeometry(1, 0)),
  cone: (seg = 8) => cached(`cone${seg}`, () => new THREE.ConeGeometry(1, 1, seg)),
  torus: (tube = 0.2, rs = 6, ts = 16, arc = Math.PI * 2) =>
    cached(`tor${tube}_${rs}_${ts}_${arc.toFixed(3)}`, () => new THREE.TorusGeometry(1, tube, rs, ts, arc)),
  plane: () => cached('plane', () => new THREE.PlaneGeometry(1, 1)),
  disc: (seg = 16) => cached(`disc${seg}`, () => new THREE.CircleGeometry(1, seg, 0.35, Math.PI * 2 - 0.35)),
};

const _v = new THREE.Vector3();
const _n = new THREE.Vector3();
const _nm = new THREE.Matrix3();
const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _s = new THREE.Vector3();
const _p = new THREE.Vector3();
const _c = new THREE.Color();
const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const UP = new THREE.Vector3(0, 1, 0);

export function trs(x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  _p.set(x, y, z);
  _e.set(rx, ry, rz, 'YXZ');
  _q.setFromEuler(_e);
  _s.set(sx, sy, sz);
  return new THREE.Matrix4().compose(_p, _q, _s);
}

export class Builder {
  constructor() {
    this.buckets = new Map();
    this.stack = [new THREE.Matrix4()];
    this.lights = []; // {x,y,z,r,color,i} -> baked into the night-time light-pool map
    this.jitter = 0.07;
  }
  get top() {
    return this.stack[this.stack.length - 1];
  }
  bucket(name) {
    let b = this.buckets.get(name);
    if (!b) this.buckets.set(name, (b = new Bucket()));
    return b;
  }
  push(x = 0, y = 0, z = 0, ry = 0, s = 1, rx = 0, rz = 0) {
    const m = trs(x, y, z, rx, ry, rz, s, s, s);
    this.stack.push(new THREE.Matrix4().multiplyMatrices(this.top, m));
    return this;
  }
  pop() {
    this.stack.pop();
    return this;
  }
  at(args, fn) {
    this.push(...args);
    fn();
    this.pop();
  }
  /** world position of a local point (for registering lights, anchors, smoke…) */
  world(x, y, z) {
    return new THREE.Vector3(x, y, z).applyMatrix4(this.top);
  }
  light(x, y, z, r = 3, color = '#ffb066', i = 1) {
    const p = this.world(x, y, z);
    this.lights.push({ x: p.x, y: p.y, z: p.z, r, color, i });
  }

  /** Append geometry with a local matrix. opts: {b: bucket, sway, seed, j: jitter, uvRect} */
  geo(geometry, local, color, opts = {}) {
    const bk = this.bucket(opts.b || 'matte');
    const m = _m.multiplyMatrices(this.top, local);
    const flip = m.determinant() < 0;
    _nm.getNormalMatrix(m);
    const P = geometry.attributes.position;
    const N = geometry.attributes.normal;
    const U = geometry.attributes.uv;
    const count = P.count;
    const j = opts.j ?? this.jitter;
    _c.set(color);
    const k = 1 + (rng() - 0.5) * 2 * j;
    const cr = _c.r * k, cg = _c.g * k, cb = _c.b * k;
    const sway = opts.sway || 0;
    const seed = opts.seed ?? rng();
    bk.pos.reserve(count * 3);
    bk.nrm.reserve(count * 3);
    bk.col.reserve(count * 3);
    bk.ext.reserve(count * 2);
    bk.uv.reserve(count * 2);
    const rect = opts.uvRect;
    for (let i = 0; i < count; i++) {
      _v.fromBufferAttribute(P, i).applyMatrix4(m);
      _n.fromBufferAttribute(N, i).applyMatrix3(_nm).normalize();
      bk.pos.a[bk.pos.n++] = _v.x;
      bk.pos.a[bk.pos.n++] = _v.y;
      bk.pos.a[bk.pos.n++] = _v.z;
      bk.nrm.a[bk.nrm.n++] = _n.x;
      bk.nrm.a[bk.nrm.n++] = _n.y;
      bk.nrm.a[bk.nrm.n++] = _n.z;
      bk.col.a[bk.col.n++] = cr;
      bk.col.a[bk.col.n++] = cg;
      bk.col.a[bk.col.n++] = cb;
      bk.ext.a[bk.ext.n++] = sway;
      bk.ext.a[bk.ext.n++] = seed;
      let u = U ? U.getX(i) : 0;
      let v = U ? U.getY(i) : 0;
      if (rect) {
        u = rect.u0 + u * (rect.u1 - rect.u0);
        v = rect.v0 + v * (rect.v1 - rect.v0);
      }
      bk.uv.a[bk.uv.n++] = u;
      bk.uv.a[bk.uv.n++] = v;
    }
    const I = geometry.index ? geometry.index.array : Array.from({ length: count }, (_, i) => i);
    const base = bk.verts;
    bk.idx.reserve(I.length);
    for (let i = 0; i < I.length; i += 3) {
      bk.idx.a[bk.idx.n++] = base + I[i];
      bk.idx.a[bk.idx.n++] = base + I[flip ? i + 2 : i + 1];
      bk.idx.a[bk.idx.n++] = base + I[flip ? i + 1 : i + 2];
    }
    bk.verts += count;
    return this;
  }

  /* ---- primitive helpers (x,y,z = centre unless noted) ---- */
  box(w, h, d, x, y, z, color, o = {}) {
    return this.geo(T.box(), trs(x, y, z, o.rx || 0, o.ry || 0, o.rz || 0, w, h, d), color, o);
  }
  /** box standing on y */
  block(w, h, d, x, y, z, color, o = {}) {
    return this.box(w, h, d, x, y + h / 2, z, color, o);
  }
  cyl(rt, rb, h, seg, x, y, z, color, o = {}) {
    const R = Math.max(rt, rb, 1e-4);
    return this.geo(
      T.cyl(rt / R, rb / R, seg, o.open),
      trs(x, y, z, o.rx || 0, o.ry || 0, o.rz || 0, R * (o.sx || 1), h, R * (o.sz || 1)),
      color,
      o,
    );
  }
  sphere(r, x, y, z, color, o = {}) {
    return this.geo(
      T.sphere(o.ws || 10, o.hs || 7),
      trs(x, y, z, o.rx || 0, o.ry || 0, o.rz || 0, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1)),
      color,
      o,
    );
  }
  dome(r, x, y, z, color, o = {}) {
    return this.geo(
      T.dome(o.ws || 10, o.hs || 4),
      trs(x, y, z, o.rx || 0, o.ry || 0, o.rz || 0, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1)),
      color,
      o,
    );
  }
  ico(r, x, y, z, color, o = {}) {
    return this.geo(
      T.ico(o.d || 0),
      trs(x, y, z, o.rx || 0, o.ry || rng() * 6, o.rz || 0, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1)),
      color,
      o,
    );
  }
  tet(r, x, y, z, color, o = {}) {
    return this.geo(
      T.tet(),
      trs(x, y, z, o.rx ?? rng() * 6, o.ry ?? rng() * 6, o.rz ?? rng() * 6, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1)),
      color,
      o,
    );
  }
  cone(r, h, x, y, z, color, o = {}) {
    return this.geo(
      T.cone(o.seg || 8),
      trs(x, y, z, o.rx || 0, o.ry || 0, o.rz || 0, r * (o.sx || 1), h, r * (o.sz || 1)),
      color,
      o,
    );
  }
  torus(R, tube, x, y, z, color, o = {}) {
    const t = Math.round((tube / R) * 200) / 200;
    return this.geo(
      T.torus(t, o.rs || 6, o.ts || 14, o.arc || Math.PI * 2),
      trs(x, y, z, o.rx || 0, o.ry || 0, o.rz || 0, R, R * (o.sy || 1), R),
      color,
      o,
    );
  }
  /** a tapered square/round rod from point a to point b */
  rod(a, b, r, color, o = {}) {
    _a.set(a[0], a[1], a[2]);
    _b.set(b[0], b[1], b[2]);
    const dir = _b.clone().sub(_a);
    const len = dir.length();
    if (len < 1e-4) return this;
    const mid = _a.clone().add(_b).multiplyScalar(0.5);
    const q = new THREE.Quaternion().setFromUnitVectors(UP, dir.normalize());
    const rt = o.rt ?? r;
    const R = Math.max(r, rt);
    const local = new THREE.Matrix4().compose(mid, q, new THREE.Vector3(R, len, R));
    return this.geo(T.cyl(rt / R, r / R, o.seg || 5), local, color, o);
  }
  /** triangle soup: array of [x,y,z] triples, flat normals */
  tris(points, color, o = {}) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(points.flat(), 3));
    g.computeVertexNormals();
    const n = points.length;
    const ix = new Array(n);
    for (let i = 0; i < n; i++) ix[i] = i;
    g.setIndex(ix);
    return this.geo(g, new THREE.Matrix4(), color, o);
  }
  quad(a, b, c, d, color, o = {}) {
    return this.tris([a, b, c, a, c, d], color, o);
  }
  /** vertical sign/plane facing +z (before rotation) using an atlas rect */
  sign(rect, w, h, x, y, z, o = {}) {
    return this.geo(T.plane(), trs(x, y, z, o.rx || 0, o.ry || 0, o.rz || 0, w, h, 1), o.color || '#ffffff', {
      b: o.b || 'sign',
      uvRect: rect,
      j: 0,
      sway: o.sway || 0,
    });
  }

  /** flat round leaf / coin facing up */
  geo_disc(r, x, y, z, color, o = {}) {
    return this.geo(T.disc(11), trs(x, y, z, -Math.PI / 2, 0, rng() * 6.3, r, r, 1), color, { b: 'foliage', ...o });
  }

  /** turn buckets into meshes using a {bucketName: material} table */
  build(materials, { cast = true, receive = true } = {}) {
    const group = new THREE.Group();
    const byMaterial = new Map();
    for (const [name, bk] of this.buckets) {
      if (!bk.verts) continue;
      const mat = materials[name] || materials.matte;
      let entry = byMaterial.get(mat);
      if (!entry) byMaterial.set(mat, (entry = { name, list: [] }));
      entry.list.push(bk.toGeometry());
    }
    for (const [mat, { name, list }] of byMaterial) {
      const geometry = list.length > 1 ? mergeGeometries(list) : list[0];
      const mesh = new THREE.Mesh(geometry, mat);
      mesh.name = name;
      mesh.castShadow = cast && name !== 'window' && name !== 'sign' && name !== 'glass';
      mesh.receiveShadow = receive;
      if (mat.userData.depthMaterial) mesh.customDepthMaterial = mat.userData.depthMaterial;
      mesh.matrixAutoUpdate = false;
      group.add(mesh);
    }
    return group;
  }
  stats() {
    let v = 0;
    for (const b of this.buckets.values()) v += b.verts;
    return v;
  }
}
