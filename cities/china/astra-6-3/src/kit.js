import * as T from 'three'

export { T }
export const pi = Math.PI,
  tau = pi * 2,
  { cos, sin, abs, sqrt, pow, min, max } = Math
export const vec = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z)
let seed = 37867
export function rnd(lo = 0, hi = 1) {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
  return lo + ((hi - lo) * seed) / 4294967296
}
export const pick = (a) => a[Math.floor(rnd(0, a.length))]
export const tint = (hex, k) => new T.Color(hex).multiplyScalar(k)
export const world = new T.Scene()
export const lights = { heat: { value: 0 }, night: { value: 0 }, time: { value: 0 } }
export const animations = []
const cube = new T.BoxGeometry(),
  cylinder = new T.CylinderGeometry(0.5, 0.5, 1, 10),
  pine = new T.CylinderGeometry(0.05, 0.5, 1, 8),
  sphere = new T.IcosahedronGeometry(0.5, 1),
  pebble = new T.DodecahedronGeometry(0.5),
  disc = new T.PlaneGeometry().rotateX(-pi / 2)
const paper = new T.MeshLambertMaterial()
function glowing(type) {
  const mat = new T.MeshLambertMaterial()
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, lights)
    shader.fragmentShader =
      'uniform float heat; uniform float night;\n' +
      shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        (type === 1
          ? 'outgoingLight += diffuseColor.rgb * (0.51 + heat * 1.20 + night * 1.95);'
          : 'outgoingLight += vec3(1.0,0.54,0.158)*(0.44*heat + night*1.35) * (0.4 + diffuseColor.g);') +
          '\n#include <opaque_fragment>',
      )
  }
  mat.customProgramCacheKey = () => 'glow' + type
  return mat
}
const lit = glowing(1),
  windows = glowing(2)
export function painted(size, draw) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  draw(ctx, size)
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  return map
}
const shadowMap = painted(128, (ctx, size) => {
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  g.addColorStop(0, '#141717bd')
  g.addColorStop(0.45, '#1c121572')
  g.addColorStop(1, '#29202000')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
})
const shadowMat = new T.MeshBasicMaterial({
  map: shadowMap,
  transparent: true,
  depthWrite: false,
  opacity: 0.64,
})
const shapes = [cube, cylinder, sphere, pebble, pine, disc, cube, cube, sphere]
const mats = [paper, paper, paper, paper, paper, shadowMat, lit, windows, lit]
const axis = vec(0, 1, 0),
  dummy = new T.Object3D(),
  col = new T.Color()
let current
export function batch(parent = world) {
  const data = shapes.map(() => []),
    surface = [],
    colors = []
  return { parent, data, surface, colors }
}
export function use(b) {
  const prev = current
  current = b
  return prev
}
export const city = batch()
use(city)
// A separate batch for each moving rigid object keeps the city to a handful of draw calls.
export function model(build, parent = world) {
  const obj = new T.Group()
  parent.add(obj)
  const prev = use(batch(obj))
  build(obj)
  finish()
  use(prev)
  obj.traverse((o) => o.layers.set(1))
  return obj
}
export function finish(b = current) {
  b.data.forEach((list, k) => {
    if (!list.length) return
    const obj = new T.InstancedMesh(shapes[k], mats[k], list.length / 2)
    for (let j = 0; j < list.length; j += 2) {
      obj.setMatrixAt(j / 2, list[j])
      obj.setColorAt(j / 2, list[j + 1])
    }
    obj.castShadow = k < 5 && b === city
    obj.receiveShadow = k !== 5
    b.parent.add(obj)
    list.length = 0
  })
  if (b.surface.length) {
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(b.surface, 3))
    geo.setAttribute('color', new T.Float32BufferAttribute(b.colors, 3))
    geo.computeVertexNormals()
    const obj = new T.Mesh(geo, new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }))
    obj.castShadow = b === city
    obj.receiveShadow = true
    b.parent.add(obj)
    b.surface.length = b.colors.length = 0
  }
}
export function shape(k, c, x, y, z, w, h, d, ry = 0, rx = 0, rz = 0) {
  dummy.position.set(x, y, z)
  dummy.scale.set(w, h, d)
  if (ry?.isQuaternion) dummy.quaternion.copy(ry)
  else dummy.rotation.set(rx, ry, rz, 'YXZ')
  dummy.updateMatrix()
  current.data[k].push(dummy.matrix.clone(), col.set(c).clone())
}
export const box = (c, ...args) => shape(0, c, ...args)
export const glow = (c, ...args) => shape(6, c, ...args)
export const glass = (c, ...args) => shape(7, c, ...args)
export const bulb = (c, x, y, z, w, h = w, d = w) => shape(8, c, x, y, z, w, h, d)
export const ball = (c, x, y, z, w, h = w, d = w, ry = 0) => shape(2, c, x, y, z, w, h, d, ry)
export const stone = (c, x, y, z, w, h = w, d = w, ry = 0, rx = 0) => shape(3, c, x, y, z, w, h, d, ry, rx)
export const cone = (c, x, y, z, w, h, d = w) => shape(4, c, x, y, z, w, h, d)
export const cyl = (c, x, y, z, w, h, d = w, ry = 0, rx = 0, rz = 0) =>
  shape(1, c, x, y, z, w, h, d, ry, rx, rz)
export const shade = (x, y, z, w, d, ry = 0) => shape(5, 0xffffff, x, y + 0.012, z, w, 1, d, ry)
export function beam(c, p, q, w, d = w, k = 0) {
  const v = vec(q[0] - p[0], q[1] - p[1], q[2] - p[2]),
    h = v.length()
  shape(
    k,
    c,
    (q[0] + p[0]) / 2,
    (q[1] + p[1]) / 2,
    (q[2] + p[2]) / 2,
    w,
    h + 0.003,
    d,
    new T.Quaternion().setFromUnitVectors(axis, v.normalize()),
  )
}
export const rod = (c, p, q, r) => beam(c, p, q, r, r, 1)
export function tri(c, ...pts) {
  current.surface.push(...pts[0], ...pts[1], ...pts[2])
  const { r, g, b } = col.set(c)
  current.colors.push(r, g, b, r, g, b, r, g, b)
}
export function quad(c, a, b, d, e) {
  tri(c, a, b, d)
  tri(c, a, d, e)
}
export function footprint(c, pts, top, bottom, wall = c, topOnly = false) {
  const lift = (i, y) => [pts[i][0], y, pts[i][1]]
  const faces = T.ShapeUtils.triangulateShape(
    pts.map(([x, z]) => new T.Vector2(x, z)),
    [],
  )
  for (const [a, b, d] of faces) tri(c, lift(d, top), lift(b, top), lift(a, top))
  if (topOnly) return
  for (let i = 0; i < pts.length; i++) {
    const j = (i + 1) % pts.length
    quad(wall, lift(i, top), lift(i, bottom), lift(j, bottom), lift(j, top))
  }
}
export function rounded(x, z, w, d, r, segments = 12) {
  const pts = []
  for (let j = 0; j < 4; j++)
    for (let i = 0; i <= segments; i++) {
      const a = (pi / 2) * (j + i / segments)
      pts.push([
        x + (j === 0 || j === 3 ? 1 : -1) * (w / 2 - r) + cos(a) * r,
        z + (j < 2 ? 1 : -1) * (d / 2 - r) + sin(a) * r,
      ])
    }
  return pts
}
export function slab(c, x, y, z, w, h, d, r, wall = c) {
  footprint(c, rounded(x, z, w, d, r), y, y - h, wall)
}
const signCache = new Map()
export function sign(text, x, y, z, w, h, bg = '#a42b23', ink = '#ffdf9b', ry = 0, frame = true) {
  const key = [text, w / h, bg, ink, frame].join(':')
  if (!signCache.has(key)) {
    const canvas = document.createElement('canvas')
    const vertical = h > w * 1.35
    canvas.width = Math.round(Math.min(1, w / h) * 512)
    canvas.height = Math.round(Math.min(1, h / w) * 512)
    const ctx = canvas.getContext('2d'),
      W = canvas.width,
      H = canvas.height
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, W, H)
    ctx.fillStyle = ctx.strokeStyle = ink
    const s = min(W, H) * 0.055
    if (frame) {
      ctx.lineWidth = s * 0.52
      ctx.strokeRect(s, s, W - 2 * s, H - 2 * s)
    }
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font =
      '700 ' +
      min(
        vertical ? W * 0.73 : H * 0.74,
        (((vertical ? H : W) * 0.86) / text.length) * (/^[A-Z0-9]/.test(text) ? 1.83 : 1),
      ) +
      'px "Noto Sans SC", sans-serif'
    if (vertical)
      [...text].forEach((t, i) => ctx.fillText(t, W / 2, H * 0.08 + (H * 0.85 * (i + 0.5)) / text.length))
    else ctx.fillText(text, W / 2, H * 0.52)
    const map = new T.CanvasTexture(canvas)
    map.colorSpace = T.SRGBColorSpace
    map.anisotropy = 4
    signCache.set(key, new T.MeshBasicMaterial({ map }))
  }
  const obj = new T.Mesh(new T.PlaneGeometry(w, h), signCache.get(key))
  obj.position.set(x, y, z)
  obj.rotation.y = ry
  current.parent.add(obj)
}
export const ink = 0x22323a,
  ivory = 0xfff4d7,
  metal = 0x3a4a49,
  red = 0xd63820,
  gold = 0xf9b149
