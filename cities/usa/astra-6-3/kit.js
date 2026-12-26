// A small set of model-making tools. Local +Z is the front of a building.
import * as T from 'three'

export const scene = new T.Scene()
export const pi = Math.PI,
  tau = pi * 2,
  sin = Math.sin,
  cos = Math.cos
export const V = (x, y, z) => new T.Vector3(x, y, z)
export const clamp = (t, min = 0, max = 1) => Math.max(min, Math.min(max, t))
export const mix = (a, b, t) => a + (b - a) * t
export const smooth = (t) => clamp(t) ** 2 * (3 - 2 * clamp(t))
let seed = 4848
export const r = (a = 0, b = 1) => mix(a, b, (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296)
export const choose = (list) => list[Math.floor(r() * list.length)]
export const sides = [-1, 1]
export const animations = []
export const night = { value: 0 },
  time = { value: 0 }
const materials = {}
const geometries = {
  box: new T.BoxGeometry(),
  ball: new T.DodecahedronGeometry(0.5),
  rock: new T.IcosahedronGeometry(0.5),
  face: new T.PlaneGeometry(),
  roof: new T.CylinderGeometry(0, 0.5, 1, 4, 1).rotateY(pi / 4).scale(Math.SQRT2, 1, Math.SQRT2),
}
function material(type) {
  if (!materials[type]) {
    const mat = new T.MeshLambertMaterial()
    if (['glow', 'light', 'bridge', 'lantern'].includes(type)) {
      mat.onBeforeCompile = (shader) => {
        shader.uniforms.darkness = night
        shader.fragmentShader =
          'uniform float darkness;\n' +
          shader.fragmentShader.replace(
            '#include <opaque_fragment>',
            `
          outgoingLight += darkness * ${type === 'bridge' ? 'diffuseColor.rgb * vec3(.39,.65,.85)' : type === 'glow' ? 'vec3(1.,.52,.14) * (.43 + fract(206. * diffuseColor.r))' : type === 'lantern' ? 'vec3(1.,.126,.014)' : 'vec3(1.6,1.,.38)'};
          #include <opaque_fragment>`,
          )
      }
      mat.customProgramCacheKey = () => type
    }
    materials[type] = mat
  }
  return materials[type]
}
const base = new T.Matrix4(),
  local = new T.Matrix4(),
  p = V(),
  s = V(),
  q = new T.Quaternion(),
  euler = new T.Euler(),
  up = V(0, 1, 0)
let batches = new Map(),
  dynamic = false
function transform(x, y, z, yaw = 0, rx = 0, rz = 0, scale = 1) {
  local.compose(p.set(x, y, z), q.setFromEuler(euler.set(rx, yaw, rz, 'YXZ')), s.setScalar(scale))
}
export function at(x, y, z, yaw, fn, rx = 0, rz = 0, scale = 1) {
  const prev = base.clone()
  transform(x, y, z, yaw, rx, rz, scale)
  base.multiply(local)
  fn()
  base.copy(prev)
}
export const world = (x, y, z) => V(x, y, z).applyMatrix4(base)
const colors = new Map()
function put(shape, w, h, d, color, type, rotation) {
  if (type === 'solid' && [0xe34724, 0xaa3424, 0xff622c].includes(color)) type = 'bridge'
  if (!dynamic && (type === 'light' || type === 'lantern') && w >= 0.08) {
    const pos = p.clone().applyMatrix4(base)
    haloPositions.push(pos.x, pos.y, pos.z)
    haloRadii.push(type === 'lantern' ? -1.26 : Math.max(1.12, Math.min(3.7, w * 7)))
  }
  const id = shape + type
  let batch = batches.get(id)
  if (!batch) {
    batch = { shape, type, matrices: [], colors: [] }
    batches.set(id, batch)
  }
  local.compose(p, rotation, s.set(w, h, d)).premultiply(base)
  const a = batch.matrices
  for (let i = 0; i < 16; i++) a.push(local.elements[i])
  if (!colors.has(color)) colors.set(color, new T.Color(color))
  const c = colors.get(color)
  batch.colors.push(c.r, c.g, c.b)
}
export function shape(name, x, y, z, w, h, d, col, yaw = 0, rx = 0, rz = 0, type = 'solid') {
  p.set(x, y, z)
  put(name, w, h, d, col, type, q.setFromEuler(euler.set(rx, yaw, rz, 'YXZ')))
}
export function box(x, y, z, w, h, d, col, yaw = 0, rx = 0, rz = 0, type = 'solid') {
  shape('box', x, y, z, w, h, d, col, yaw, rx, rz, type)
}
export function pane(x, y, z, w, h, c, yaw = 0, type = 'detail') {
  shape('face', x, y, z, w, h, 1, c, yaw, 0, 0, type)
}
export function ball(x, y, z, w, h, d, col, yaw = 0, rx = 0, rz = 0, type = 'solid') {
  shape('ball', x, y, z, w, h, d, col, yaw, rx, rz, type)
}
export function stone(x, y, z, w, h, d, col, yaw = 0) {
  shape('rock', x, y, z, w, h, d, col, yaw, r(-0.25, 0.25), r(-0.18, 0.18))
}
function round(n, ratio) {
  const name = 'c' + n + '_' + ratio
  if (!geometries[name]) {
    let g = new T.CylinderGeometry(0.5 * ratio, 0.5, 1, n)
    if (n <= 9) g = g.toNonIndexed()
    if (!g.index) g.computeVertexNormals()
    geometries[name] = g
  }
  return name
}
export function cyl(x, y, z, rad, h, col, n = 10, ratio = 1, rx = 0, rz = 0, type = 'solid') {
  shape(round(n, ratio), x, y, z, rad * 2, h, rad * 2, col, 0, rx, rz, type)
}
export function beam(x, y, z, X, Y, Z, a, col, b = a, type = 'solid', n = 0) {
  let h = Math.hypot(X - x, Y - y, Z - z)
  if (h < 0.0001) return
  q.setFromUnitVectors(up, s.set(X - x, Y - y, Z - z).divideScalar(h))
  p.set((x + X) / 2, (y + Y) / 2, (z + Z) / 2)
  put(n ? round(n, 1) : 'box', a, h, b, col, type, q)
}
export function rope(a, b, w, col, type = 'solid', n = 6) {
  beam(...a, ...b, w, col, w, type, n)
}
export function flush() {
  const root = dynamic ? new T.Group() : scene
  for (const { shape, type, matrices, colors } of batches.values()) {
    const mesh = new T.InstancedMesh(geometries[shape], material(type), colors.length / 3)
    mesh.instanceMatrix.array.set(matrices)
    mesh.instanceColor = new T.InstancedBufferAttribute(new Float32Array(colors), 3)
    mesh.castShadow = type === 'solid' || type === 'bridge'
    mesh.receiveShadow = type !== 'light'
    root.add(mesh)
  }
  batches = new Map()
  return root
}
// Convert each moving model into a single geometry, then instance its entire fleet.
export function fleet(make, count, update, shadow = true) {
  const old = batches,
    prev = base.clone()
  batches = new Map()
  base.identity()
  dynamic = true
  make()
  const template = flush(),
    vs = [],
    ns = [],
    cs = []
  for (const child of template.children) {
    const g = child.geometry.index ? child.geometry.toNonIndexed() : child.geometry
    const m = new T.Matrix4(),
      c = new T.Color()
    for (let i = 0; i < child.count; i++) {
      child.getMatrixAt(i, m)
      child.getColorAt(i, c)
      const part = g.clone().applyMatrix4(m)
      vs.push(...part.attributes.position.array)
      ns.push(...part.attributes.normal.array)
      for (let j = 0; j < part.attributes.position.count; j++) cs.push(c.r, c.g, c.b)
    }
  }
  batches = old
  dynamic = false
  base.copy(prev)
  const g = new T.BufferGeometry()
  for (const [key, arr] of Object.entries({ position: vs, normal: ns, color: cs }))
    g.setAttribute(key, new T.Float32BufferAttribute(arr, 3))
  const paint = new T.MeshLambertMaterial({ vertexColors: true })
  paint.onBeforeCompile = (shader) => {
    shader.uniforms.darkness = night
    shader.fragmentShader =
      'uniform float darkness;\n' +
      shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
      if(distance(diffuseColor.rgb,vec3(1.,.89627,.42869))<.006)
        outgoingLight+=darkness*vec3(1.,.84,.43);
      #include <opaque_fragment>`,
      )
  }
  const mesh = new T.InstancedMesh(g, paint, count)
  scene.add(mesh)
  mesh.layers.set(1)
  mesh.frustumCulled = false
  mesh.castShadow = shadow
  mesh.receiveShadow = true
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  const frame = new T.Object3D()
  animations.push((t) => {
    for (let i = 0; i < count; i++) {
      update(t, i, frame)
      frame.updateMatrix()
      mesh.setMatrixAt(i, frame.matrix)
    }
    mesh.instanceMatrix.needsUpdate = true
  })
  return mesh
}
const faces = [],
  shades = []
export function tri(a, b, c, color) {
  for (const v of [a, b, c]) {
    const point = world(...v)
    faces.push(point.x, point.y, point.z)
    const col = new T.Color(color)
    shades.push(col.r, col.g, col.b)
  }
}
export function quad(a, b, c, d, color) {
  tri(a, b, c, color)
  tri(a, c, d, color)
}
export function surface() {
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(faces, 3))
  g.setAttribute('color', new T.Float32BufferAttribute(shades, 3))
  g.computeVertexNormals()
  const mesh = new T.Mesh(g, new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }))
  mesh.receiveShadow = mesh.castShadow = true
  scene.add(mesh)
  faces.length = shades.length = 0
}
// Hand-lettered signs are drawn into small local canvases.
const lettering = new Map()
export function sign(text, x, y, z, w, h, bg, fg, yaw = 0) {
  const key = text + bg + fg + w / h
  if (!lettering.has(key)) {
    const c = document.createElement('canvas')
    c.width = 512
    c.height = Math.ceil((512 * h) / w)
    const ctx = c.getContext('2d')
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, c.width, c.height)
    ctx.strokeStyle = fg
    ctx.lineWidth = 4
    ctx.strokeRect(6, 6, c.width - 12, c.height - 12)
    ctx.font = 'bold ' + Math.round(c.height * 0.72) + 'px sans-serif'
    ctx.fillStyle = fg
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(text, 256, c.height * 0.53, 472)
    const texture = new T.CanvasTexture(c)
    texture.colorSpace = T.SRGBColorSpace
    texture.anisotropy = 4
    lettering.set(key, new T.MeshLambertMaterial({ map: texture }))
  }
  const m = new T.Mesh(geometries.face, lettering.get(key))
  transform(x, y, z, yaw)
  m.matrix
    .copy(base)
    .multiply(local)
    .scale(V(w, h, 1))
  m.matrixAutoUpdate = false
  m.receiveShadow = true
  scene.add(m)
}

// Small additive discs around streetlights, bridge lights and lanterns.
const haloPositions = [],
  haloRadii = []
export const pixelsPerUnit = { value: 1 }
export function halos() {
  const geom = new T.BufferGeometry()
  geom.setAttribute('position', new T.Float32BufferAttribute(haloPositions, 3))
  geom.setAttribute('size', new T.Float32BufferAttribute(haloRadii, 1))
  const mat = new T.ShaderMaterial({
    uniforms: { darkness: night, scale: pixelsPerUnit },
    vertexShader: `attribute float size;
      uniform float scale;
      varying float red;
      void main(){
        vec4 center=modelViewMatrix*vec4(position,1.);
        center.z+=min(.55,.125*abs(size));
        gl_Position=projectionMatrix*center;
        gl_PointSize=clamp(scale*abs(size),3.,130.);
        red=size<0.?1.:0.;
      }`,
    fragmentShader: `uniform float darkness;
      varying float red;
      void main(){
        float d=length(gl_PointCoord-.5)*2.;
        float light=pow(max(0.,1.-d),3.);
        gl_FragColor=vec4(mix(vec3(1.,.49,.113),vec3(1.,.11,.025),red),light*darkness*.77);
      }`,
    transparent: true,
    blending: T.AdditiveBlending,
    depthWrite: false,
  })
  const points = new T.Points(geom, mat)
  scene.add(points)
  animations.push(() => (points.visible = night.value > 0.01))
}
