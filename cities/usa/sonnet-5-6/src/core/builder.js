import * as THREE from 'three';

/*
 * Builder: every static object in the diorama is assembled from primitives
 * that are appended into one big vertex-coloured BufferGeometry, so a whole
 * town costs only a handful of draw calls.
 */
const _v = new THREE.Vector3();
const _n = new THREE.Vector3();
const _nm = new THREE.Matrix3();
const _m = new THREE.Matrix4();
const _local = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _s = new THREE.Vector3();
const _p = new THREE.Vector3();
const _c = new THREE.Color();
const UP = new THREE.Vector3(0, 1, 0);
const cache = new Map();

function cached(key, make) {
  let g = cache.get(key);
  if (!g) {
    g = make();
    if (g.index) g = g.toNonIndexed();
    cache.set(key, g);
  }
  return g;
}

export function compose(x, y, z, sx = 1, sy = 1, sz = 1, ry = 0, rx = 0, rz = 0) {
  _e.set(rx, ry, rz, 'YXZ');
  _q.setFromEuler(_e);
  return _local.compose(_p.set(x, y, z), _q, _s.set(sx, sy, sz));
}

function gableGeometry() {
  // unit gable roof: width 1 (x), height 1 (y), depth 1 (z), ridge along z
  const p = [
    // left slope
    -0.5, 0, 0.5, 0, 1, 0.5, 0, 1, -0.5,
    -0.5, 0, 0.5, 0, 1, -0.5, -0.5, 0, -0.5,
    // right slope
    0.5, 0, -0.5, 0, 1, -0.5, 0, 1, 0.5,
    0.5, 0, -0.5, 0, 1, 0.5, 0.5, 0, 0.5,
    // front & back
    -0.5, 0, 0.5, 0.5, 0, 0.5, 0, 1, 0.5,
    0.5, 0, -0.5, -0.5, 0, -0.5, 0, 1, -0.5,
    // underside
    -0.5, 0, -0.5, 0.5, 0, -0.5, 0.5, 0, 0.5,
    -0.5, 0, -0.5, 0.5, 0, 0.5, -0.5, 0, 0.5,
  ];
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.computeVertexNormals();
  return g;
}

export class Builder {
  constructor(extraSize = 0) {
    this.pos = [];
    this.nor = [];
    this.col = [];
    this.ext = [];
    this.extraSize = extraSize;
    this.extra = 0;
    this.stack = [new THREE.Matrix4()];
  }

  get matrix() {
    return this.stack[this.stack.length - 1];
  }

  push(x = 0, y = 0, z = 0, ry = 0, s = 1) {
    const m = new THREE.Matrix4().copy(compose(x, y, z, s, s, s, ry));
    this.stack.push(new THREE.Matrix4().multiplyMatrices(this.matrix, m));
    return this;
  }

  pop() {
    this.stack.pop();
    return this;
  }

  add(geo, color, local) {
    const m = local ? _m.multiplyMatrices(this.matrix, local) : this.matrix;
    _nm.getNormalMatrix(m);
    const p = geo.attributes.position;
    const n = geo.attributes.normal;
    _c.set(color);
    const flip = m.determinant() < 0;
    for (let i = 0; i < p.count; i++) {
      // swap winding for mirrored transforms
      const k = flip ? i - (i % 3) + [0, 2, 1][i % 3] : i;
      _v.fromBufferAttribute(p, k).applyMatrix4(m);
      this.pos.push(_v.x, _v.y, _v.z);
      _n.fromBufferAttribute(n, k).applyMatrix3(_nm).normalize();
      this.nor.push(_n.x, _n.y, _n.z);
      this.col.push(_c.r, _c.g, _c.b);
      if (this.extraSize) this.ext.push(this.extra);
    }
    return this;
  }

  /** Box whose base sits at y. */
  box(x, y, z, w, h, d, color, ry = 0, rx = 0, rz = 0) {
    const g = cached('box', () => new THREE.BoxGeometry(1, 1, 1));
    return this.add(g, color, compose(x, y + h / 2, z, w, h, d, ry, rx, rz));
  }

  /** Box centred on (x,y,z). */
  cube(x, y, z, w, h, d, color, ry = 0, rx = 0, rz = 0) {
    const g = cached('box', () => new THREE.BoxGeometry(1, 1, 1));
    return this.add(g, color, compose(x, y, z, w, h, d, ry, rx, rz));
  }

  cyl(x, y, z, rTop, rBot, h, color, seg = 8, ry = 0, rx = 0, rz = 0) {
    const max = Math.max(rTop, rBot) || 1;
    const a = Math.round((rTop / max) * 100) / 100;
    const b = Math.round((rBot / max) * 100) / 100;
    const g = cached(`cyl:${a}:${b}:${seg}`, () => new THREE.CylinderGeometry(a, b, 1, seg));
    return this.add(g, color, compose(x, y + h / 2, z, max, h, max, ry, rx, rz));
  }

  cone(x, y, z, r, h, color, seg = 8, ry = 0) {
    return this.cyl(x, y, z, 0, r, h, color, seg, ry);
  }

  ball(x, y, z, r, color, detail = 0, sy = 1, sz = 1, ry = 0) {
    const g = cached(`ico:${detail}`, () => new THREE.IcosahedronGeometry(1, detail));
    return this.add(g, color, compose(x, y, z, r, r * sy, r * sz, ry));
  }

  dome(x, y, z, r, color, sy = 1, seg = 10) {
    const g = cached(`dome:${seg}`, () => new THREE.SphereGeometry(1, seg, 4, 0, Math.PI * 2, 0, Math.PI / 2));
    return this.add(g, color, compose(x, y, z, r, r * sy, r));
  }

  gable(x, y, z, w, h, d, color, ry = 0) {
    const g = cached('gable', gableGeometry);
    return this.add(g, color, compose(x, y, z, w, h, d, ry));
  }

  pyramid(x, y, z, w, h, d, color) {
    const g = cached('pyr', () => {
      const c = new THREE.ConeGeometry(Math.SQRT1_2, 1, 4);
      c.rotateY(Math.PI / 4);
      return c;
    });
    return this.add(g, color, compose(x, y + h / 2, z, w, h, d));
  }

  /** A square strut from point a to point b. */
  beam(a, b, t, color, t2 = t) {
    const g = cached('box', () => new THREE.BoxGeometry(1, 1, 1));
    const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
    const dir = vb.clone().sub(va);
    const len = dir.length();
    if (len < 1e-5) return this;
    _q.setFromUnitVectors(UP, dir.divideScalar(len));
    const m = _local.compose(va.add(vb).multiplyScalar(0.5), _q, _s.set(t, len, t2));
    return this.add(g, color, m);
  }

  tri(a, b, c, color) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([...a, ...b, ...c], 3));
    g.computeVertexNormals();
    return this.add(g, color);
  }

  quad(a, b, c, d, color) {
    this.tri(a, b, c, color);
    return this.tri(a, c, d, color);
  }

  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    if (this.extraSize) g.setAttribute('aLit', new THREE.Float32BufferAttribute(this.ext, 1));
    g.computeBoundingSphere();
    g.computeBoundingBox();
    return g;
  }

  mesh(material, cast = true, receive = true) {
    const m = new THREE.Mesh(this.geometry(), material);
    m.castShadow = cast;
    m.receiveShadow = receive;
    return m;
  }

  get empty() {
    return this.pos.length === 0;
  }
}
