import { V, flush, surface, animations, halos, mix, clamp, smooth, cos, sin, pi, tau } from './kit.js'
import { paint, mood, camera, frameReady } from './light.js'
import { goldenGate, marin, bridgePoint } from './bridge.js'
import { city, cityPoint, height } from './city.js'
import { bay } from './bay.js'
import { life, cableU } from './life.js'
import { ambience } from './sound.js'

marin()
goldenGate()
city()
bay()
life()
surface()
flush()
halos()

const byId = (id) => document.getElementById(id)
const canvas = byId('stage'),
  nameplate = byId('name'),
  tag = byId('tag')
const menu = byId('list'),
  picker = byId('places')
const aspect = () => innerWidth / innerHeight
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
const frame = (center, span, pitch, yaw = 0) => ({ center: V(...center), span, pitch, yaw })
const copy = (v) => ({ ...v, center: v.center.clone() })
const tour = [
  ['City overview', [0, 3.43, -4.26], 104, 0.545, 0],
  ['Golden Gate Bridge', [-18.8, 8.8, -17.16], 61, 0.371, -0.17],
  ['Alcatraz Island', [6.78, 2.75, -16.6], 23, 0.536, 0.19],
  ['Fisherman’s Wharf', cityPoint(-9, 2.49, -5.45), 24, 0.606, 0.24],
  ['Ferry Building', cityPoint(12, 4.34, -1.6), 25, 0.55, 3.84],
  ['Financial District', cityPoint(39, 9.54, -2.94), 48, 0.498, -0.02],
  ['Chinatown', cityPoint(12, 5.94, 22.23), 15.6, 0.601, 0.257],
  ['Coit Tower', cityPoint(-24, 7.41, -3), 28, 0.42, -0.18],
  ['Lombard Street', cityPoint(-24, 4, 9), 16, 1.011, 0.67],
  ['Painted Ladies', cityPoint(-6.72, 7.32, 24.7), 23, 0.43, 0.237],
  ['Cable car ride', cityPoint(-14, 6, 27), 14.7, 0.708, 0.18],
]
const last = tour.length - 1
let now = 5,
  paused = reduce,
  selected = 0,
  transition,
  follow = false,
  riding = 0,
  lastCable = 0
let light = 0,
  wantedLight = 0,
  muted = true,
  dirty = true
function shot(index) {
  let [, p, span, pitch, yaw] = tour[index]
  const ar = aspect()
  if (!index) {
    const narrow = smooth((1.5 - ar) / 1.05)
    return frame(
      [mix(p[0], -6.81, narrow), p[1], mix(p[2], 0, narrow)],
      Math.max(mix(span, 64, narrow), ar * 55),
      mix(pitch, 0.835, narrow),
      -0.42 * narrow,
    )
  }
  if (index === last) {
    const u = cableU(now, riding)
    p = cityPoint(u, height(u, 27) + 1.331, 27)
  }
  return frame(p, span * clamp(ar / 1.85, clamp(0.69 + ar * 0.18, 0.76, 1), 1.72), pitch, yaw)
}
let view = shot(0),
  target = copy(view)
const clampSpan = (v) => clamp(v, Math.min(8, aspect() * 10), Math.max(148, aspect() * 60))
function setList(open) {
  picker.setAttribute('aria-expanded', String(open))
  menu.hidden = !open
  if (open) menu.children[selected].scrollIntoView({ block: 'nearest' })
}
function select(index) {
  selected = (index + tour.length) % tour.length
  nameplate.textContent = tour[selected][0]
  for (let i = 0; i < menu.children.length; i++) menu.children[i].setAttribute('aria-current', String(selected === i))
  setList(false)
  tag.hidden = true
  // Start the ride in the western neighborhoods so a car is always in view
  // for the full trip past Alamo Square and Chinatown.
  if (selected === last) {
    riding = [0, 1, 2, 3].find((i) => {
      const u = cableU(now, i)
      return u >= -33 && u < -9
    })
  }
  target = shot(selected)
  target.yaw += tau * Math.round((view.yaw - target.yaw) / tau)
  follow = selected === last
  lastCable = cableU(now, riding)
  transition = { start: performance.now(), source: copy(view), duration: reduce ? 0 : 1350 }
  dirty = true
}
tour.forEach(([label], i) => {
  const button = document.createElement('button')
  button.dataset.index = String(i + 1).padStart(2, '0')
  button.textContent = label
  button.setAttribute('aria-current', String(i === 0))
  button.onclick = () => {
    select(i)
    picker.focus({ preventScroll: true })
  }
  menu.append(button)
})
picker.onclick = () => setList(menu.hidden)
byId('next').onclick = () => select(selected + 1)
byId('prev').onclick = () => select(selected - 1)
byId('home').onclick = () => select(0)
function begin() {
  if (transition) {
    transition = null
    target = copy(view)
  }
  follow = false
  dirty = true
  tag.hidden = true
}
function rotate(dx, dy) {
  begin()
  target.yaw -= dx * 0.006
  target.pitch = clamp(target.pitch + dy * 0.005, 0.243, 1.421)
}
function pan(dx, dy) {
  begin()
  const d = target.span / innerWidth,
    x = -dx * d,
    z = (-dy * d) / sin(target.pitch)
  target.center.x = clamp(target.center.x + cos(target.yaw) * x + sin(target.yaw) * z, -57, 57)
  target.center.z = clamp(target.center.z + cos(target.yaw) * z - sin(target.yaw) * x, -42, 58)
}
function zoom(f, x = innerWidth / 2, y = innerHeight / 2) {
  begin()
  const old = target.span
  target.span = clampSpan(old * f)
  const k = 1 - old / target.span
  pan((x - innerWidth / 2) * k, (y - innerHeight / 2) * k)
}
byId('closer').onclick = () => zoom(0.719)
byId('farther').onclick = () => zoom(1 / 0.719)
canvas.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault()
    zoom(Math.exp(clamp(e.deltaY * (e.deltaMode ? 19 : 1) * 0.0012, -0.52, 0.52)), e.clientX, e.clientY)
  },
  { passive: false },
)
canvas.oncontextmenu = (e) => e.preventDefault()
const pointers = new Map()
let clickStart
const targets = tour.map(([, center], index) => ({
  spots: [center],
  radius: [0, 4, 5, 4.5, 3, 6, 2.9, 2.5, 2.5, 2.8][index],
}))
for (let x = -36; x <= 36; x += 6) targets[1].spots.push(bridgePoint(x, 5.5, 0))
for (const x of [-18, 18]) for (const y of [1, 11, 17]) targets[1].spots.push(bridgePoint(x, y, 0))
targets[3].spots.push(cityPoint(-14, 4.5, -7), cityPoint(-5.5, 2, -6))
targets[4].spots.push(cityPoint(12, 8.5, -1.6))
targets[5].spots.push(cityPoint(48, 15, -3), cityPoint(36, 17, -3))
targets[7].spots.push(cityPoint(-24, 12, -3))

function hit(e) {
  if (transition || view.span < 37) return
  let best,
    size = Infinity
  for (let i = 1; i < last; i++) {
    const { spots, radius } = targets[i]
    for (const point of spots) {
      const { x, y } = V(...point).project(camera)
      const d = Math.hypot(((x + 1) * innerWidth) / 2 - e.clientX, ((1 - y) * innerHeight) / 2 - e.clientY)
      if (d < size && d < clamp((innerWidth / view.span) * radius, 18, 94)) {
        best = i
        size = d
      }
    }
  }
  return best
}
canvas.onpointerdown = (e) => {
  canvas.setPointerCapture(e.pointerId)
  pointers.set(e.pointerId, e)
  clickStart = pointers.size === 1 && e.button === 0 ? e : null
  tag.hidden = true
}
const sep = (a, b) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)
canvas.onpointermove = (e) => {
  const old = pointers.get(e.pointerId)
  if (!old) {
    if (e.pointerType !== 'mouse') return
    const i = hit(e)
    canvas.style.cursor = i ? 'pointer' : ''
    tag.hidden = !i
    if (i) {
      tag.textContent = tour[i][0]
      tag.style.left = clamp(e.clientX, 89, innerWidth - 89) + 'px'
      tag.style.top = Math.max(54, e.clientY) + 'px'
    }
    return
  }
  const dx = e.clientX - old.clientX,
    dy = e.clientY - old.clientY
  if (clickStart) {
    if (sep(clickStart, e) <= 3) return
    clickStart = null
  }
  if (pointers.size === 2) {
    const other = [...pointers.values()].find((b) => b.pointerId !== e.pointerId)
    const f = sep(old, other) / Math.max(sep(e, other), 1)
    zoom(f, (other.clientX + e.clientX) / 2, (other.clientY + e.clientY) / 2)
    pan(dx / 2, dy / 2)
  } else if (e.shiftKey || e.buttons > 1) pan(dx, dy)
  else rotate(dx, dy)
  pointers.set(e.pointerId, e)
}
canvas.onpointerup = (e) => {
  pointers.delete(e.pointerId)
  if (clickStart) {
    const i = hit(e)
    if (i) select(i)
  }
  clickStart = null
}
canvas.onpointercancel = canvas.onlostpointercapture = (e) => {
  pointers.delete(e.pointerId)
  clickStart = null
}
canvas.onpointerleave = () => (tag.hidden = true)
document.addEventListener('pointerdown', (e) => {
  if (!byId('tour').contains(e.target)) setList(false)
})
window.addEventListener('resize', () => {
  if (!selected && Math.abs(view.yaw) < 0.46) select(0)
  dirty = true
})
function key(e) {
  if (e.altKey || e.ctrlKey || e.metaKey) return
  const move = e.shiftKey ? pan : rotate
  switch (e.key) {
    case 'ArrowUp':
      move(0, 21)
      break
    case 'ArrowDown':
      move(0, -21)
      break
    case 'ArrowLeft':
      move(-23, 0)
      break
    case 'ArrowRight':
      move(23, 0)
      break
    case 'Home':
      select(0)
      break
    case 'Escape':
      setList(false)
      break
    case '+':
    case '=':
      zoom(0.8)
      break
    case '-':
      zoom(1.25)
      break
    case ' ':
      if (e.target.tagName === 'BUTTON') return
      byId('motion').click()
      break
    default:
      return
  }
  e.preventDefault()
}
document.addEventListener('keydown', key)
const buttons = [...document.querySelectorAll('[data-mood]')]
buttons.forEach(
  (b, i) =>
    (b.onclick = () => {
      wantedLight = i
      document.body.classList.toggle('night', i === 2)
      buttons.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)))
      dirty = true
    }),
)
function icon(id, label, shape) {
  const button = byId(id)
  button.setAttribute('aria-label', label)
  button.title = label
  button.querySelector('use').setAttribute('href', '#' + shape)
}
function motionButton() {
  if (paused) icon('motion', 'Resume motion', 'play')
  else icon('motion', 'Pause motion', 'pause')
}
byId('motion').onclick = () => {
  paused = !paused
  motionButton()
  dirty = true
}
motionButton()
byId('audio').onclick = () => {
  muted = !muted
  ambience(!muted)
  if (muted) icon('audio', 'Turn sound on', 'quiet')
  else icon('audio', 'Mute sound', 'sound')
}
if (!document.fullscreenEnabled) byId('fullscreen').hidden = true
byId('fullscreen').onclick = async () => {
  if (document.fullscreenElement) await document.exitFullscreen()
  else await document.documentElement.requestFullscreen()
}
document.addEventListener('fullscreenchange', () => {
  if (document.fullscreenElement) icon('fullscreen', 'Exit fullscreen', 'exit')
  else icon('fullscreen', 'Enter fullscreen', 'full')
})
document.querySelectorAll('button[aria-label]').forEach((b) => {
  b.title = b.getAttribute('aria-label')
})

let previous = performance.now()
function render(ms) {
  const dt = clamp((ms - previous) / 1000, 0.001, 0.16)
  previous = ms
  if (!paused) {
    now += dt
    dirty = true
  }
  if (follow) {
    const u = cableU(now, riding)
    if (u < lastCable) {
      select(last - 1)
    } else target.center.set(...cityPoint(u, height(u, 27) + 1.177, 27))
    lastCable = u
  }
  if (!dirty) return
  const src = transition ? transition.source : view
  let f = transition
    ? transition.duration
      ? smooth((ms - transition.start) / transition.duration)
      : 1
    : reduce
      ? 1
      : 1 - Math.exp(-dt * 15)
  view.center.lerpVectors(src.center, target.center, f)
  view.yaw = mix(src.yaw, target.yaw, f)
  view.pitch = mix(src.pitch, target.pitch, f)
  view.span = mix(src.span, target.span, f)
  if (transition) {
    view.span += sin(pi * f) * Math.min(34, src.center.distanceTo(target.center) * 0.385)
    if (f === 1) transition = null
  }
  light = mix(light, wantedLight, reduce ? 1 : 1 - Math.exp(-dt * 4))
  if (Math.abs(light - wantedLight) < 0.003) light = wantedLight
  mood(light)
  for (const fn of animations) fn(now)
  paint(view, now)
  dirty =
    !!transition ||
    light !== wantedLight ||
    Math.abs(view.span - target.span) +
      view.center.distanceTo(target.center) +
      Math.abs(view.yaw - target.yaw) +
      Math.abs(view.pitch - target.pitch) >
      0.0001
}
function loop(ms) {
  if (frameReady()) render(ms)
  requestAnimationFrame(loop)
}
render(previous)
document.body.classList.add('ready')
requestAnimationFrame(loop)
