// A small procedural mesh builder. Each batch has local coordinates and becomes
// a single draw call. Colors are artist-specified sRGB values in the shaders.
import * as T from 'three'
export const PI = Math.PI,
  TAU = 2 * PI,
  { cos, sin, sqrt, pow, abs, min, max } = Math
export const clamp = (x, a = 0, b = 1) => min(b, max(a, x))
export const mix = (a, b, t) => a + (b - a) * t
export const v = (...xs) => new T.Vector3(...xs)
let seed = 1948
export function rand(a = 0, b = 1) {
  seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
  return mix(a, b, seed / 4294967296)
}
export const pick = (a) => a[Math.floor(rand() * a.length)]
export const rgb = (c) =>
  typeof c === 'number' ? [(c >> 16) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255] : c
export const shade = (c, s) => rgb(c).map((k) => k * s)
export const blend = (a, b, t) => rgb(a).map((k, i) => mix(k, rgb(b)[i], t))
const library = new Map()
const tmp = v(),
  tn = v(),
  up = v(0, 1, 0),
  mat = new T.Matrix4(),
  norm = new T.Matrix3(),
  q = new T.Quaternion(),
  e = new T.Euler()
function base(id, make) {
  if (!library.has(id)) {
    const g = make()
    library.set(id, [g.attributes.position.array, g.attributes.normal.array, g.index?.array])
  }
  return library.get(id)
}
// Shared vertices avoid the triangle soup of unindexed procedural rocks.
// The facet normals are recreated in the material for the small leaves.
function pebble(l) {
  const g = new T.IcosahedronGeometry(1, l),
    src = g.attributes.position.array
  const p = [],
    i = [],
    seen = new Map()
  for (let k = 0; k < src.length; k += 3) {
    const id =
      Math.round(src[k] * 1000) +
      Math.round(src[k + 1] * 1000) * 4096 +
      Math.round(src[k + 2] * 1000) * 16777216
    if (!seen.has(id)) {
      seen.set(id, p.length / 3)
      p.push(src[k], src[k + 1], src[k + 2])
    }
    i.push(seen.get(id))
  }
  g.setAttribute('position', new T.Float32BufferAttribute(p, 3))
  g.setAttribute('normal', new T.Float32BufferAttribute(p, 3))
  g.setIndex(i)
  return g
}
export class Batch {
  constructor() {
    this.p = []
    this.n = []
    this.c = []
    this.f = []
    this.i = []
    this.frame = new T.Matrix4()
    this.glow = 0
    this.wind = 0
  }
  local(x, y, z, r, s, fn) {
    const prev = this.frame
    this.frame = prev.clone().multiply(
      new T.Matrix4()
        .makeRotationY(r)
        .scale(v(s, s, s))
        .setPosition(x, y, z),
    )
    fn()
    this.frame = prev
  }
  add(x, y, z, dx, dy, dz, col, obj, rot) {
    const [p, n, i] = obj,
      offset = this.p.length / 3
    const color = rgb(col)
    if (typeof rot === 'number') q.setFromAxisAngle(up, rot)
    else if (Array.isArray(rot)) q.setFromEuler(e.set(...rot))
    else if (rot) q.copy(rot)
    else q.identity()
    mat.compose(tmp.set(x, y, z), q, tn.set(dx, dy, dz)).premultiply(this.frame)
    norm.getNormalMatrix(mat)
    for (let j = 0; j < p.length; j += 3) {
      tmp.fromArray(p, j).applyMatrix4(mat)
      tn.fromArray(n, j).applyNormalMatrix(norm)
      this.p.push(tmp.x, tmp.y, tmp.z)
      this.n.push(tn.x, tn.y, tn.z)
      this.c.push(color[0], color[1], color[2])
      this.f.push(this.glow, this.wind)
      if (!i) this.i.push(offset + j / 3)
    }
    if (i) for (let j = 0; j < i.length; j++) this.i.push(offset + i[j])
  }
  box(x, y, z, w, h, d, c, r) {
    this.add(
      x,
      y,
      z,
      w,
      h,
      d,
      c,
      base('b', () => new T.BoxGeometry()),
      r,
    )
  }
  ball(x, y, z, w, h, d, c, l = 8, r) {
    this.add(
      x,
      y,
      z,
      w,
      h,
      d,
      c,
      base('s' + l, () => new T.SphereGeometry(1, l, Math.ceil(l * 0.65))),
      r,
    )
  }
  rock(x, y, z, w, h, d, c, l = 0, r) {
    this.add(
      x,
      y,
      z,
      w,
      h,
      d,
      c,
      base('i' + l, () => pebble(l)),
      r,
    )
  }
  cyl(x, y, z, rt, rb, h, c, l = 10, r, open = false) {
    const ratio = Math.round((rt / rb) * 1000) * 0.001
    this.add(
      x,
      y,
      z,
      rb,
      h,
      rb,
      c,
      base('c' + ratio + '_' + l + open, () => new T.CylinderGeometry(ratio, 1, 1, l, 1, open)),
      r,
    )
  }
  rod(a, b, r, c, top = r, l = 7, open = false) {
    const dir = v(b[0] - a[0], b[1] - a[1], b[2] - a[2]),
      h = dir.length()
    if (h < 1e-6) return
    this.cyl(
      (a[0] + b[0]) / 2,
      (a[1] + b[1]) / 2,
      (a[2] + b[2]) / 2,
      top,
      r,
      h,
      c,
      l,
      q.setFromUnitVectors(up, dir.normalize()),
      open,
    )
  }
  path(points, r, c, l = 5) {
    for (let j = 1; j < points.length; j++) this.rod(points[j - 1], points[j], r, c, r, l, true)
  }
  // Rectangular patch with parametrically positioned vertices and optional vertex tint.
  surface(m, n, fn, col, flip = false) {
    const p = [],
      i = [],
      colors = []
    for (let j = 0; j <= n; j++)
      for (let k = 0; k <= m; k++) {
        const a = fn(k / m, j / n)
        p.push(a[0], a[1], a[2])
        colors.push(...rgb(a[3] ?? col))
        if (j < n && k < m) {
          const u = j * (m + 1) + k,
            b = u + 1,
            d = b + m,
            f = d + 1
          if (flip) i.push(u, d, b, b, d, f)
          else i.push(u, b, d, b, f, d)
        }
      }
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(p, 3))
    g.setIndex(i)
    g.computeVertexNormals()
    const start = this.c.length
    this.add(0, 0, 0, 1, 1, 1, 0, [p, g.attributes.normal.array, i])
    for (let j = 0; j < colors.length; j++) this.c[start + j] = colors[j]
  }
  mesh(material) {
    const g = new T.BufferGeometry()
    for (const [name, data, size] of [
      ['position', this.p, 3],
      ['normal', this.n, 3],
      ['tint', this.c, 3],
      ['fx', this.f, 2],
    ])
      g.setAttribute(name, new T.Float32BufferAttribute(data, size))
    g.setIndex(this.i)
    const mesh = new T.Mesh(g, material)
    this.p = this.n = this.c = this.f = this.i = null
    return mesh
  }
}
export function makeMesh(material, fn) {
  const b = new Batch()
  fn(b)
  return b.mesh(material)
}
export const space = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i / n))
export const curve = (pts, closed = false) =>
  new T.CatmullRomCurve3(
    pts.map((p) => v(...p)),
    closed,
  )
