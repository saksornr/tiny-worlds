import { installSound } from './sound.js'
import { paperLanterns } from './wishes.js'
import * as T from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { PI, clamp, mix, v, makeMesh } from './geometry.js'
import { palace, openPavilion, bridge } from './architecture.js'
import { plinth, landscape, rocks, groves, tree, bamboo, lotus } from './garden.js'
import { bakeAO, lighting } from './light.js'
import { inhabitants } from './life.js'
import { pond, atmosphere, falls } from './water.js'
import { softwareCache } from './cache.js'
import { paint } from './sky.js'
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)]
const canvas = $('#world'),
  sky = $('#sky')
const tip = $('#tip'),
  basic = matchMedia('(pointer:coarse)').matches
    ? 'Drag to orbit <b>·</b> Pinch to zoom <b>·</b> Two fingers to pan'
    : tip.innerHTML
let mode = 'day',
  width = innerWidth,
  height = innerHeight
if (!canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'high-performance' })) {
  $('#loading').textContent =
    'This garden needs WebGL 2. Open it in a browser with graphics acceleration enabled.'
  throw new Error('WebGL 2 unavailable')
}
const renderer = new T.WebGLRenderer({
  canvas,
  alpha: true,
  antialias: true,
  powerPreference: 'high-performance',
})
const scene = new T.Scene(),
  model = new T.Scene(),
  cam = new T.PerspectiveCamera(31, width / height, 0.12, 250)
const controls = new OrbitControls(cam, canvas)
controls.enableDamping = true
controls.dampingFactor = 0.115
controls.zoomSpeed = 1.07
controls.rotateSpeed = 0.69
controls.maxPolarAngle = 1.454
controls.minPolarAngle = 0.069
controls.minDistance = 4
controls.maxDistance = 190
controls.screenSpacePanning = false
const { u, material, bake } = lighting(renderer)
const batch = (f) => model.add(makeMesh(material, f))
batch(plinth)
batch(landscape)
batch(rocks)
for (const grove of groves) batch((b) => grove.forEach((args) => tree(b, ...args)))
batch(bamboo)
batch(lotus)
batch(palace)
batch(openPavilion)
let redPath, whitePath
batch((b) => {
  redPath = bridge(b, [-3.041, 0.27], [3.021, 5.875], 1.09, 1.582, 1.416)
  whitePath = bridge(b, [10.338, -1.53], [10.558, 2.592], 1, 0.714, 1.17, true)
})
bakeAO(model.children.slice(1))
bake(model)
scene.add(model)
const living = inhabitants(scene, material, redPath, whitePath)
const pondFX = pond(renderer, scene, model, u, living.boats)
const wishes = paperLanterns(scene, material)
const cache = softwareCache(renderer, scene, model, cam)
if (cache) controls.dampingFactor = 0.85
const mist = falls(scene, material),
  air = atmosphere(scene, u, material)
let view = 0,
  t = 0,
  lastTime = performance.now(),
  transition = null,
  follow = false,
  autoRide = false,
  dirty = true,
  frame = 0
const overview = () => {
  const portrait = cam.aspect < 0.84
  const minDistance = height <= 530 ? 50.4 : 47.25 + clamp((900 - height) * 0.011, 0, 4)
  const dist = Math.max(minDistance + (width <= 909 && height > 530 ? 3.6 : 0), 53.65 / cam.aspect)
  const f = clamp((dist - 49) / 16)
  return [v(0, mix(0.78, 1.46, f), 0), dist, -0.048, portrait ? 0.693 : mix(0.446, 0.543, f)]
}
function rideAngles() {
  const { x, z } = living.boats[0].position
  const bank = clamp((6 - z) / 2)
  return [0.31 - 0.72 * clamp((x - 0.3) / 5) * bank, 0.34 + 0.86 * clamp((x + 0.9) / 4.3) * bank]
}
function getView(i) {
  const factor = Math.max(1, 0.867 / cam.aspect)
  return [
    overview(),
    [v(-0.56, 5.21, -3.37), 25.9 * factor, 0.17, 0.276],
    [v(-0.36, 1.39, 3.02), 17.5 * factor, -0.4, 0.286],
    [v(-1.393, 0.1, 8.39), 12.664 * factor, -0.196, 0.945],
    [living.boats[0].position.clone().add(v(0, 0.637, 0)), 10.64 * factor, ...rideAngles()],
  ][i]
}
const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches
function select(i, instant = false) {
  view = i
  follow = i === 4
  autoRide = follow
  $$('nav button').forEach((b, j) => b.setAttribute('aria-pressed', i === j))
  controls.enabled = false
  controls.enableDamping = false
  controls.update()
  controls.enableDamping = true
  const [target, len, az, alt] = getView(i),
    angle = controls.getAzimuthalAngle()
  transition = {
    from: controls.target.clone(),
    len0: controls.getDistance(),
    angle,
    elev: PI / 2 - controls.getPolarAngle(),
    target,
    len,
    az: angle + Math.atan2(Math.sin(az - angle), Math.cos(az - angle)),
    alt,
    start: performance.now(),
    duration: instant || reduce ? 0 : 1480,
  }
  tip.innerHTML =
    i === 3 ? 'Tap the water to feed the koi' : i === 4 ? 'Drag to look around as you sail' : basic
  dirty = true
}
function cameraStep(now) {
  if (transition) {
    const a = transition,
      s = a.duration ? clamp((now - a.start) / a.duration) : 1,
      k = s * s * (3 - 2 * s)
    if (follow) {
      a.target.copy(living.boats[0].position).y = 0.65
      const [yaw, pitch] = rideAngles()
      a.az = a.angle + Math.atan2(Math.sin(yaw - a.angle), Math.cos(yaw - a.angle))
      a.alt = pitch
    }
    controls.target.lerpVectors(a.from, a.target, k)
    cam.position
      .setFromSphericalCoords(mix(a.len0, a.len, k), PI / 2 - mix(a.elev, a.alt, k), mix(a.angle, a.az, k))
      .add(controls.target)
    if (s === 1) {
      transition = null
      controls.enabled = true
    }
  } else if (follow) {
    const d = living.boats[0].position.clone().sub(controls.target)
    d.y = 0.65 - controls.target.y
    controls.target.add(d)
    cam.position.add(d)
    if (autoRide) {
      const [yaw, pitch] = rideAngles()
      cam.position.setFromSphericalCoords(controls.getDistance(), PI / 2 - pitch, yaw).add(controls.target)
    }
  }
  controls.target.x = clamp(controls.target.x, -13, 13)
  controls.target.z = clamp(controls.target.z, -13, 13)
  controls.update()
  const zoomed =
    cam.position.distanceTo(controls.target) < overview()[1] * 0.89 ||
    Math.hypot(controls.target.x, controls.target.z) > 2.5
  document.body.classList.toggle('close', zoomed || view !== 0)
  $('#needle').style.transform = 'rotate(' + -controls.getAzimuthalAngle() + 'rad)'
}
controls.addEventListener('change', () => (dirty = true))
controls.addEventListener('start', () => (autoRide = false))
function resize() {
  width = innerWidth
  height = innerHeight
  cam.aspect = width / height
  cam.updateProjectionMatrix()
  const dpr = Math.min(devicePixelRatio, 2, Math.sqrt(3200000 / width / height))
  renderer.setPixelRatio(dpr)
  renderer.setSize(width, height, false)
  sky.width = Math.round(width * dpr)
  sky.height = Math.round(height * dpr)
  paint(sky, mode)
  select(view, true)
}
window.addEventListener('resize', resize)
resize()
let wasMoving = false
function draw(now) {
  const dt = clamp((now - lastTime) * 0.001, 0, cache ? 0.243 : 0.088)
  lastTime = now
  t += dt
  u.clock.value = t
  for (const key of ['night', 'dusk']) {
    const dest = +(mode === (key === 'night' ? 'night' : 'sunset'))
    if (Math.abs(u[key].value - dest) > 0.002) {
      u[key].value = mix(u[key].value, dest, cache ? 1 : 1 - Math.exp(-5 * dt))
      dirty = true
    } else u[key].value = dest
  }
  wishes.tick(t, mode === 'night')
  living.tick(t)
  pondFX.tick()
  mist(t, u.night.value)
  air(t)
  cameraStep(now)
  const moving = !!(transition || follow)
  if (dirty || wasMoving) {
    model.visible = true
    pondFX.reflect(cam, controls.target)
  }
  cache?.(dirty || wasMoving, moving)
  wasMoving = moving
  dirty = false
  renderer.render(scene, cam)
  if (!frame++) $('#loading').remove()
}
function loop(now) {
  draw(now)
  requestAnimationFrame(loop)
}
requestAnimationFrame(loop)
$$('[data-view]').forEach((b, i) => (b.onclick = () => select(i)))
$('#compass').onclick = () => select(0)
const ray = new T.Raycaster()
let press = null
canvas.addEventListener(
  'wheel',
  () => {
    if (transition) {
      transition = null
      controls.enabled = true
    }
  },
  { capture: true, passive: true },
)
canvas.addEventListener(
  'pointerdown',
  (ev) => {
    if (transition) {
      transition = null
      controls.enabled = true
    }
    press = ev.button === 0 && ev.isPrimary ? [ev.clientX, ev.clientY] : null
  },
  true,
)
canvas.addEventListener('pointerup', (ev) => {
  if (!press || Math.hypot(press[0] - ev.clientX, press[1] - ev.clientY) > 5) return
  ray.setFromCamera({ x: (ev.clientX / width) * 2 - 1, y: 1 - (ev.clientY / height) * 2 }, cam)
  const hit = ray.intersectObject(pondFX.water)[0]
  if (hit && !ray.intersectObjects(model.children).some((h) => h.distance < hit.distance)) {
    living.feed(hit.point, t)
    pondFX.drop.copy(hit.point)
    pondFX.drop.y = t
    if (view !== 3) toast('Feeding the koi')
  } else if (
    mode === 'night' &&
    !hit &&
    ev.clientY < height * 0.63 &&
    !ray.intersectObjects(model.children).length
  ) {
    wishes.launch(ray.ray, controls.getDistance(), t)
  }
})
const menu = $('#options'),
  light = $('#lighting')
function toggle(open) {
  menu.hidden = !open
  light.setAttribute('aria-expanded', open)
}
light.onclick = () => toggle(menu.hidden)
window.addEventListener('pointerdown', (ev) => {
  if (!ev.target.closest('#moods')) toggle(false)
})
function setIcon(btn, key) {
  $(btn + ' use').setAttribute('href', '#' + key)
}
function choose(key) {
  mode = key
  paint(sky, key)
  document.body.classList.toggle('dark', key === 'night')
  setIcon('#lighting', key)
  if (key === 'night' && view === 0) toast('Tap the sky to release a paper lantern')
  $$('[data-light]').forEach((b) => {
    b.setAttribute('aria-pressed', b.dataset.light === mode)
    if (b.dataset.light === mode) $('#lighting span').textContent = b.textContent
  })
  toggle(false)
}
$$('[data-light]').forEach((b) => (b.onclick = () => choose(b.dataset.light)))
let timeout
function toast(s) {
  $('#toast').textContent = s
  $('#toast').style.opacity = 1
  clearTimeout(timeout)
  timeout = setTimeout(() => ($('#toast').style.opacity = 0), 2300)
}
$('#camera').onclick = () => {
  renderer.render(scene, cam)
  const photo = document.createElement('canvas')
  photo.width = sky.width
  photo.height = sky.height
  const ctx = photo.getContext('2d')
  ctx.drawImage(sky, 0, 0)
  ctx.drawImage(canvas, 0, 0, photo.width, photo.height)
  const a = document.createElement('a')
  a.href = photo.toDataURL()
  a.download = 'Nanbeige-' + mode + '.png'
  a.click()
  toast('Postcard captured')
}
$('#screen').onclick = async () => {
  try {
    document.fullscreenElement
      ? await document.exitFullscreen()
      : await document.documentElement.requestFullscreen()
  } catch {
    toast('Full screen unavailable in this browser')
  }
}
document.onfullscreenchange = () => {
  if (!$('#screen')) return
  setIcon('#screen', document.fullscreenElement ? 'small' : 'full')
  $('#screen').setAttribute('aria-label', document.fullscreenElement ? 'Exit full screen' : 'Full screen')
}
if (!document.fullscreenEnabled) $('#screen').remove()
window.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.altKey || e.metaKey) return
  if ('12345'.includes(e.key)) select(+e.key - 1)
  if (e.key === 'Escape') toggle(false)
  const button = { r: 'compass', m: 'audio', p: 'camera', f: 'screen' }[e.key.toLowerCase()]
  if (button) $('#' + button)?.click()
})
installSound($('#audio'))
