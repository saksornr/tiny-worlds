import { T, world, lights, sin, cos, animations, rnd, painted } from './kit.js'
import { street, quay } from './land.js'

// Mist burns off in strips, leaving just the tops of successive mountain ridges.
export function haze() {
  const backdrop = document.createElement('div')
  backdrop.className = 'ranges'
  document.querySelector('#sky').after(backdrop)
  const line = (y, k, phase) => {
    const data = []
    for (let j = 0; j <= 440; j++) {
      const x = j / 440,
        t = (x + phase) * k
      const a =
        sin(t * 18) * 0.47 +
        cos(t * 37) * 0.26 +
        sin(t * 107) * 0.089 +
        sin(t * 177) * 0.025 +
        rnd(-0.02, 0.02)
      data.push(`${x * 1600},${y + a * 109}`)
    }
    return 'M' + data.join(' L') + ' L1600,420 L0,420Z'
  }
  backdrop.innerHTML = `<svg viewBox="0 0 1600 420" preserveAspectRatio="none">
    <defs><linearGradient id="hill" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
      <stop stop-color="currentColor" stop-opacity=".26"/><stop offset=".78" stop-color="currentColor" stop-opacity="0"/>
    </linearGradient></defs>
    <path fill="url(#hill)" d="${line(140, 1.68, 0.15)}"/>
    <path fill="url(#hill)" d="${line(203, 1.18, 0.69)}"/>
    <path fill="url(#hill)" d="${line(261, 1.45, 0.48)}"/>
  </svg>`
  const stars = document.createElement('div')
  stars.className = 'stars'
  backdrop.after(stars)
  let points = ''
  for (let j = 0; j < 170; j++) {
    const r = rnd(0.49, 1.52)
    points += `<circle cx="${rnd(0, 1600)}" cy="${rnd(0, 510)}" r="${r}" fill="#fff5dc" opacity="${rnd(0.24, 0.88)}"/>`
  }
  stars.innerHTML = `<svg viewBox="0 0 1600 550" preserveAspectRatio="none">${points}</svg>`
}
export function clouds() {
  const material = new T.MeshLambertMaterial({ color: 0xfffdf3, transparent: true, opacity: 0.86 })
  const tuft = new T.SphereGeometry(0.5, 18, 12)
  for (const [x, y, z, scale] of [
    [-20, 14.8, -6, 0.82],
    [20, 15.8, -9.4, 1],
    [10.66, 15.6, 1.24, 0.55],
    [-14.1, 16.45, -13, 0.41],
    [22.85, 11.81, 1, 0.47],
  ]) {
    const group = new T.Group()
    for (const [u, v, w, h, d] of [
      [0, 0, 6.85, 0.58, 1.13],
      [-0.53, 0.4, 2.02, 1.84, 1.54],
      [-1.63, 0.23, 1.59, 1.1, 1.33],
      [0.67, 0.238, 2.12, 1.16, 1.45],
      [1.92, 0.17, 1.39, 0.62, 0.89],
    ]) {
      const puff = new T.Mesh(tuft, material)
      puff.layers.set(1)
      puff.position.set(u, v, 0)
      puff.scale.set(w, h, d)
      group.add(puff)
    }
    group.scale.setScalar(scale)
    world.add(group)
    animations.push((t) =>
      group.position.set(
        x + 2.29 * sin(0.047 * t + z * 0.31),
        y + 0.126 * sin(t * 0.23 + z),
        z + 0.28 * cos(t * 0.06),
      ),
    )
  }
}
export function lamps() {
  const texture = painted(96, (ctx) => {
    const g = ctx.createRadialGradient(48, 48, 0, 48, 48, 48)
    g.addColorStop(0, '#ffebae')
    g.addColorStop(0.14, '#ffb54e99')
    g.addColorStop(0.38, '#ff8f2d4a')
    g.addColorStop(1, '#ff682900')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 96, 96)
  })
  const mat = new T.SpriteMaterial({
    map: texture,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: T.AdditiveBlending,
  })
  function halo(x, y, z, size) {
    const s = new T.Sprite(mat)
    s.layers.set(1)
    s.position.set(x, y, z)
    s.scale.setScalar(size)
    world.add(s)
  }
  for (let x = -21; x < 13; x += 2.5) halo(x, quay + 1.44, street(x) + 0.93, 1.73)
  for (let x = -7.2; x < 8; x += 2.5) {
    halo(x, quay + 1.34, street(x) - 1.42, 2.44)
    halo(x + 0.42, 6.92, 0.58, 2.26)
  }
  for (let s of [-1, 1]) for (let z = -5; z < 16; z += 3.34) halo(16.89 + s * 1.18, 6.63, z, 1.24)
  for (let i = 0; i < 8; i++) halo(-13 + i * 0.59, 3.25, 2.78, 1.4)
  halo(16.89, 16.49, 4.02, 1.39)
  animations.push(() => {
    mat.opacity = 0.03 + lights.heat.value * 0.27 + lights.night.value * 0.64
  })
}
