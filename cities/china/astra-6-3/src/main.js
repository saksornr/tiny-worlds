import { haze, clouds, lamps } from './sky.js'
import { life } from './life.js'
import { createRenderer } from './renderer.js'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { T, world, animations, lights, finish, vec, painted, pi, sin, cos, min, max } from './kit.js'
import { landscape } from './land.js'
import { skyline } from './skyline.js'
import { oldTown } from './oldtown.js'
import { transit } from './transit.js'
import { interfaceSetup, views, byId } from './interface.js'

function makeRenderer() {
  try {
    return new T.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
  } catch (error) {
    byId('loading').textContent =
      'Chongqing needs WebGL 2. Open this file in a browser with graphics acceleration enabled.'
    throw error
  }
}
const renderer = makeRenderer()
renderer.shadowMap.enabled = true
renderer.shadowMap.type = T.PCFSoftShadowMap
renderer.shadowMap.autoUpdate = false
renderer.shadowMap.needsUpdate = true
byId('view').appendChild(renderer.domElement)
const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.3, 230)
const gl = renderer.getContext(),
  info = gl.getExtension('WEBGL_debug_renderer_info')
const enableInertia = !info || !/SwiftShader|llvmpipe/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL))
const controls = new OrbitControls(camera, renderer.domElement)
Object.assign(controls, {
  enableDamping: enableInertia,
  dampingFactor: 0.115,
  rotateSpeed: 0.59,
  zoomSpeed: 1.03,
  minZoom: 0.63,
  maxZoom: 9,
  minPolarAngle: 0.09,
  maxPolarAngle: pi / 2 - 0.09,
})
let dirty = true,
  paused = false,
  transition = null,
  scaleTo = null
const spherical = (az, el) => vec(cos(el) * sin(az), sin(el), cos(el) * cos(az)).multiplyScalar(92)
function setView(target, az, el, zoom) {
  controls.target.copy(target)
  camera.position.copy(target).add(spherical(az, el))
  camera.zoom = zoom
  camera.updateProjectionMatrix()
  controls.update()
  dirty = true
}
function go([_, x, y, z, az, el, scale], instant = false) {
  const target = vec(x, y, z)
  if (instant) {
    setView(target, az, el, scale)
    return
  }
  controls.enableDamping = false
  controls.update()
  controls.enableDamping = enableInertia
  const start = controls.getAzimuthalAngle()
  const da = Math.atan2(sin(az - start), cos(az - start))
  transition = {
    from: controls.target.clone(),
    target,
    scale,
    start,
    da,
    el,
    fromEl: pi / 2 - controls.getPolarAngle(),
    zoom: camera.zoom,
    time: performance.now(),
  }
  scaleTo = null
}
controls.addEventListener('change', () => (dirty = true))
controls.addEventListener('start', () => {
  transition = null
  scaleTo = null
})
function zoom(factor) {
  transition = null
  scaleTo = T.MathUtils.clamp((scaleTo || camera.zoom) * factor, controls.minZoom, controls.maxZoom)
}
function resize() {
  const ratio = innerWidth / innerHeight,
    h = max(44.85, 57.75 / ratio)
  Object.assign(camera, { left: (-h * ratio) / 2, right: (h * ratio) / 2, top: h / 2, bottom: -h / 2 })
  camera.updateProjectionMatrix()
  renderer.setPixelRatio(min(1.7, devicePixelRatio, Math.sqrt(3000000 / (innerWidth * innerHeight))))
  renderer.setSize(innerWidth, innerHeight)
  dirty = true
}
addEventListener('resize', resize)
resize()
go(views[0], true)
const sun = new T.DirectionalLight(),
  sky = new T.HemisphereLight(),
  rim = new T.DirectionalLight()
world.add(sun, sky, rim)
sun.position.set(39, 53, 39)
for (const light of [sun, rim, sky]) light.layers.enableAll()
sun.castShadow = true
sun.shadow.mapSize.set(2048, 2048)
Object.assign(sun.shadow.camera, { left: -33, right: 33, top: 31, bottom: -26, near: 1, far: 121 })
sun.shadow.camera.updateProjectionMatrix()
sun.shadow.normalBias = 0.033
sun.shadow.bias = -0.00015
rim.position.set(17, 21, -22)
const moods = [
  [0xffefd4, 2.32, 0xe3f7ff, 0xffebdd, 1.51, 0xc2f7ff, 0.93, 0, 0],
  [0xffad58, 2.41, 0xffdec5, 0xd79686, 1.25, 0xffc999, 1.24, 1, 0],
  [0x8fbfff, 0.68, 0x768df9, 0x685486, 0.88, 0x76cdff, 0.94, 0, 1],
]
let blend = null
const tones = () => [
  sun.color.clone(),
  sun.intensity,
  sky.color.clone(),
  sky.groundColor.clone(),
  sky.intensity,
  rim.color.clone(),
  rim.intensity,
  lights.heat.value,
  lights.night.value,
]
function changeLight(index, instant = false) {
  const next = moods[index].map((c, j) => ([0, 2, 3, 5].includes(j) ? new T.Color(c) : c))
  blend = { a: tones(), b: next, time: performance.now() - (instant ? 1100 : 0) }
}
function skyStep(now) {
  const { a, b, time } = blend
  const k = T.MathUtils.smoothstep(now - time, 0, 970)
  const lerp = (i) => T.MathUtils.lerp(a[i], b[i], k)
  sun.color.lerpColors(a[0], b[0], k)
  sun.intensity = lerp(1)
  sky.color.lerpColors(a[2], b[2], k)
  sky.groundColor.lerpColors(a[3], b[3], k)
  sky.intensity = lerp(4)
  rim.color.lerpColors(a[5], b[5], k)
  rim.intensity = lerp(6)
  lights.heat.value = lerp(7)
  lights.night.value = lerp(8)
  if (k === 1) {
    blend = null
    dirty = true
  }
}
function ground() {
  const map = painted(512, (ctx) => {
    ctx.shadowColor = '#10272c'
    ctx.shadowBlur = 41
    ctx.fillStyle = '#17232c'
    ctx.beginPath()
    ctx.roundRect(71, 84, 370, 344, 48)
    ctx.fill()
    ctx.shadowBlur = 17
    ctx.fill()
  })
  const mesh = new T.Mesh(
    new T.PlaneGeometry(60, 46),
    new T.MeshBasicMaterial({ map, opacity: 0.64, depthWrite: false, transparent: true }),
  )
  mesh.rotation.x = -pi / 2
  mesh.position.set(0.18, -2, 0.01)
  world.add(mesh)
}
changeLight(0, true)
interfaceSetup({ go, zoom, changeLight, pause: () => (paused = !paused) })
await document.fonts.load('700 30px "Noto Sans SC"', '重庆洪崖洞')
ground()
const reflect = landscape()
skyline()
oldTown()
transit()
life()
haze()
clouds()
lamps()
finish()
const draw = createRenderer(renderer, world, camera, reflect, !enableInertia)
let prev = performance.now(),
  clock = 0
function tick(now) {
  const dt = min(0.1, (now - prev) * 0.001)
  prev = now
  if (!paused) clock += dt
  if (transition) {
    const v = transition,
      k = T.MathUtils.smootherstep(now - v.time, 0, 1150)
    setView(
      vec().lerpVectors(v.from, v.target, k),
      v.start + v.da * k,
      T.MathUtils.lerp(v.fromEl, v.el, k),
      v.zoom * Math.pow(v.scale / v.zoom, k),
    )
    if (k === 1) transition = null
  } else {
    if (scaleTo) {
      camera.zoom = T.MathUtils.damp(camera.zoom, scaleTo, 13, dt)
      if (Math.abs(camera.zoom - scaleTo) < 0.001) {
        camera.zoom = scaleTo
        scaleTo = null
      }
      camera.updateProjectionMatrix()
      dirty = true
    }
    controls.update()
  }
  if (blend) skyStep(now)
  document.body.classList.toggle(
    'close',
    camera.zoom > 1.17 ||
      Math.abs(controls.getAzimuthalAngle() + 0.465) > 0.39 ||
      Math.abs(controls.target.x) > 2.8,
  )
  for (const animate of animations) animate(clock)
  lights.time.value = clock
  byId('needle').style.transform = 'rotate(' + controls.getAzimuthalAngle() + 'rad)'
  draw(now, dirty, paused, !!blend || !!transition)
  dirty = false
}
tick(performance.now())
byId('loading').style.opacity = '0'
renderer.setAnimationLoop(tick)
