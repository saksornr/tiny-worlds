import {
  T,
  animations,
  vec,
  box,
  model,
  stone,
  ball,
  cyl,
  rod,
  beam,
  shade,
  glow,
  bulb,
  footprint,
  rnd,
  pick,
  sin,
  cos,
  min,
  pi,
  tau,
  metal,
  ink,
  ivory,
  red,
  gold,
  sign,
} from './kit.js'
import { street, slope, quay, hill, tree, shrub, lantern, railing } from './land.js'

const vermilion = 0xe5371c,
  oxblood = 0x9b291d,
  yellow = 0xffb400,
  blue = 0x267789
const bridgeX = 16.89,
  bridgeH = 5.57
function bridge() {
  const X = bridgeX,
    Z = 4.07,
    Y = bridgeH
  box(0x465458, X, Y - 0.1, 2.1, 2.5, 0.2, 27.66)
  box(oxblood, X, Y - 0.92, 5.54, 2.38, 0.19, 20.87)
  for (const s of [-1, 1]) {
    const x = X + s * 1.18
    box(0xf9e7b7, X + s * 0.95, Y + 0.014, 2.1, 0.048, 0.022, 27.57)
    box(0xe5c7a2, x, Y, 2.1, 0.21, 0.083, 27.66)
    box(vermilion, x, Y - 0.167, 5.54, 0.178, 0.288, 20.87)
    box(vermilion, x, Y - 0.94, 5.54, 0.144, 0.21, 20.87)
    railing([x, Y, -6.2], [x, Y, 15.91], 0.46, 0.29, vermilion)
    for (let i = 0; i < 26; i++) {
      const z = -4.8 + i * 0.795
      beam(oxblood, [x, Y - (i % 2 ? 0.23 : 0.95), z], [x, Y - (i % 2 ? 0.95 : 0.23), z + 0.795], 0.119)
    }
    glow(0xe14f17, x + s * 0.08, Y - 0.259, 5.54, 0.053, 0.066, 20.79)
    for (let z = -5; z < 16; z += 3.34) {
      cyl(metal, x, Y + 0.513, z, 0.036, 1.05)
      glow(0xffb753, x, Y + 1.06, z, 0.105, 0.103, 0.211)
    }
    for (const z of [-1.66, 13.48]) {
      box(0x9d5440, X + s * 0.76, Y / 2 - 0.41, z, 0.4, Y - 0.86, 0.75)
      box(0xae9e83, X + s * 0.76, 0.38, z, 0.68, 0.83, 1.09)
    }
    const pts = [
      [X + s * 0.71, 0.41, Z],
      [X + s * 1.53, Y - 0.6, Z],
      [X + s * 1.59, Y + 1.35, Z],
      [X + s * 0.44, Y + 7.67, Z],
      [X + s * 0.22, Y + 10.7, Z],
    ]
    for (let i = 0; i < 4; i++) beam(vermilion, pts[i], pts[i + 1], i < 2 ? 0.6 : 0.46, 0.86)
    for (const dir of [-1, 1]) {
      for (let j = 0; j < 10; j++) {
        const a = j / 9
        const p = [X + s * (0.455 - a * 0.23), Y + 7.74 + a * 2.83, Z + 0.26 * dir]
        const q = [x, Y + 0.16, Z + (2.11 + a * (dir === 1 ? 9.18 : 7.06)) * dir]
        rod(0xffebbf, p, q, 0.052)
        box(gold, x, Y + 0.17, q[2], 0.109, 0.27, 0.13)
      }
    }
  }
  box(vermilion, X, Y + 8.99, Z, 0.65, 3.5, 0.83)
  box(oxblood, X, Y + 10.76, Z, 0.96, 0.16, 0.89)
  for (const s of [-1, 1]) bulb(red, X + 0.36 * s, Y + 10.91, Z, 0.135)
  box(0x948974, X, 0.54, Z, 2.73, 1.18, 1.65)
  box(0xddd0a8, X, 1.11, Z, 2.81, 0.21, 1.75)
  box(0x836b58, X, 2.74, 14.76, 2.5, 3.81, 2.34)
  for (let i = 0; i < 5; i++) {
    box(0x9d8673, X, 1.64 + i * 0.641, 15.95, 2.5, 0.62, 0.048)
    for (let s of [-1, 1]) box(0xd1b99b, X + 1.14 * s, 1.64 + i * 0.641, 15.99, 0.15, 0.64, 0.069)
  }
  for (const s of [-1, 1]) {
    tree(X + 1.84 * s, 1.39, 14.83, 2.54, s === 1 ? 0xe47e24 : 0x84a742)
    shrub(X + 1.72 * s, 1.37, 15.32, 0.9)
  }
  for (let z = -11; z < 16; z += 1.14) box(ivory, X, Y + 0.017, z, 0.046, 0.02, 0.61)
  box(0x285f5e, X, 6.03, -8.5, 2.95, 1.35, 0.54)
  box(0x344d49, X, 6.64, -8.53, 3.3, 0.46, 1.39)
  sign('千厮门大桥', X, 6.66, -7.82, 2.42, 0.39, '#1a4c52', '#ffecc6', 0, false)
  for (let i = 0; i < 15; i++) tree(rnd(15.2, 18.4), hill, rnd(-13.6, -9.42), rnd(1.2, 2.65))
}
function car(color, bus = false) {
  return model(() => {
    const w = bus ? 1.94 : 1.02
    shade(0, 0, 0, w * 1.6, 0.92)
    for (const dir of [-1, 1]) {
      for (const s of [-1, 1]) {
        cyl(0x262c30, dir * w * 0.32, 0.117, s * 0.218, 0.22, 0.088, 0.22, 0, pi / 2)
        cyl(0xc4c8b6, dir * w * 0.32, 0.117, s * 0.263, 0.102, 0.018, 0.102, 0, pi / 2)
        glow(dir === 1 ? 0xffedb8 : 0xe4351a, dir * w * 0.506, 0.221, s * 0.145, 0.035, 0.082, 0.117)
      }
    }
    box(color, 0, 0.239, 0, w, 0.25, 0.491)
    if (bus) {
      box(ink, 0, 0.489, 0, w * 0.981, 0.295, 0.464)
      box(ivory, 0, 0.677, 0, w, 0.106, 0.495)
      box(0xded8c6, 0, 0.766, 0, w * 0.51, 0.092, 0.36)
      for (let j = -2; j <= 2; j++) box(color, j * 0.346, 0.483, 0, 0.048, 0.302, 0.492)
      box(ivory, 0, 0.323, 0, w * 1.01, 0.074, 0.5)
    } else {
      box(0x203744, -0.06, 0.401, 0, 0.65, 0.215, 0.44)
      box(color, -0.07, 0.528, 0, 0.606, 0.087, 0.448)
      box(color, -0.131, 0.42, 0, 0.051, 0.23, 0.461)
      if (color === yellow) glow(0xfff6cb, 0, 0.617, 0, 0.156, 0.094, 0.245)
    }
  })
}
function traffic() {
  for (let lane of [-1, 1]) {
    for (let j = 0; j < 6; j++) {
      const v = car([yellow, ivory, red, yellow, 0x269788, 0x4c7281][j], j === 4)
      const start = (j + rnd(0.04, 0.48)) / 6
      animations.push((t) => {
        const u = (start + t * 0.055) % 1,
          x = -4.9 + lane * (u - 0.5) * 34.1
        v.rotation.y = -slope(x) + (lane === 1 ? 0 : pi)
        v.position.set(x, quay + 0.025, street(x) + 0.495 * lane)
        v.scale.setScalar(min(1, 26 * u, 26 * (1 - u)))
      })
    }
    for (let j = 0; j < 4; j++) {
      const v = car([yellow, 0xeb5a2b, ivory, blue][j], j === 3)
      const start = (j + rnd(0, 0.31)) / 4
      animations.push((t) => {
        const u = (start + t * 0.074) % 1
        v.rotation.y = (-lane * pi) / 2
        v.position.set(bridgeX - lane * 0.536, bridgeH + 0.033, 3.94 + lane * (u - 0.5) * 22.61)
        v.scale.setScalar(min(0.96, 25 * u, 25 * (1 - u)))
      })
    }
  }
}
function monorail() {
  const Y = 5.63
  const route = new T.CatmullRomCurve3(
    [
      [-24, -3.1],
      [-21, -2.18],
      [-17.5, -0.81],
      [-15, -0.58],
      [-13.5, 0.02],
      [-11.54, 1.02],
      [-9.91, 1.47],
      [-8.54, 1.04],
      [-7.2, -0.26],
      [-6.1, -2.31],
    ].map(([x, z]) => vec(x, Y, z)),
  )
  const length = route.getLength(),
    at = (u) => route.getPointAt(u).toArray()
  for (let j = 3; j < 60; j++) {
    const p = at(j / 60),
      q = at((j + 1) / 60)
    // A rectangular guideway follows the bend through the station.
    const a = Math.atan2(p[2] - q[2], q[0] - p[0]),
      l = vec(...p).distanceTo(vec(...q)) + 0.045
    box(0xaaa48d, (p[0] + q[0]) / 2, Y - 0.21, (p[2] + q[2]) / 2, l, 0.41, 0.51, a)
    box(ink, (p[0] + q[0]) / 2, Y, (p[2] + q[2]) / 2, l, 0.054, 0.41, a)
    if (j % 9 === 0 && (p[0] > -13.5 || p[0] < -18.5)) {
      box(0xd7c4a2, p[0], (Y + quay) / 2 - 0.23, p[2], 0.49, Y - quay - 0.39, 0.65, a)
      box(0xe9ddc1, p[0], Y - 0.68, p[2], 0.84, 0.55, 1.02, a)
      box(0x847965, p[0], quay + 0.19, p[2], 0.93, 0.38, 1.19, a)
    }
  }
  for (const [x, z] of [
    [-21.7, -2.46],
    [-7.92, 0.65],
  ]) {
    stone(0x756d55, x, 4.48, z, 3.36, 6.36, 3.71)
    for (let i = 0; i < 11; i++)
      shrub(x + rnd(-1.12, 0.91), rnd(6.31, 7.3), z + rnd(-0.8, 0.86), rnd(1, 1.77))
  }
  // Stone portal on the eastbound curve.
  const a = 0.44
  for (let s of [-1, 1]) {
    const x = -9.07 + s * 0.69 * sin(a),
      z = 1.4 + s * 0.69 * cos(a)
    box(0xc5ad87, x, 6.08, z, 0.36, 2.04, 0.168, a)
  }
  box(0xc7b899, -9.07, 7.11, 1.4, 0.42, 0.271, 1.7, a)
  box(0x212326, -8.91, 6.27, 1.314, 0.17, 1.54, 1.43, a)
  for (let j = 0; j < 3; j++) {
    const carriage = model(() => {
      box(0x25535b, 0, 0.15, 0, 1.95, 0.3, 0.78)
      box(0xfff4d9, 0, 0.58, 0, 2.18, 0.87, 0.91)
      box(0x159779, 0, 0.38, 0, 2.21, 0.16, 0.92)
      box(ink, 0, 0.73, 0, 2.188, 0.404, 0.934)
      box(0x148b72, 0, 0.962, 0, 2.16, 0.071, 0.948)
      box(ivory, 0, 1.057, 0, 2.17, 0.122, 0.929)
      box(0xcccebd, 0, 1.16, 0, 0.9, 0.103, 0.58)
      for (let i = -2; i <= 2; i++) box(ivory, i * 0.448, 0.722, 0, 0.064, 0.47, 0.945)
      for (let s of [-1, 1]) {
        glow(0xffea92, 1.104, 0.53, 0.33 * s, 0.04, 0.1, 0.115)
        glow(red, -1.104, 0.53, 0.33 * s, 0.04, 0.092, 0.102)
        box(0x597474, -0.45, 0.72, s * 0.477, 0.225, 0.353, 0.013)
      }
    })
    animations.push((t) => {
      const cycle = (t + 5.48) % 18,
        reverse = cycle > 9
      const progress = (reverse ? 18 - cycle : cycle) / 9
      const u = progress * 0.879 + 0.044 + ((1 - j) * 2.24) / length
      carriage.visible = u > 0.08 && u < 0.91
      if (!carriage.visible) return
      const p = route.getPointAt(u),
        s = route.getTangentAt(u)
      carriage.position.copy(p)
      carriage.rotation.y = -Math.atan2(s.z, s.x)
      carriage.scale.setScalar(min(1, (u - 0.08) * 16, (0.91 - u) * 16))
    })
  }
}
function hull(w, d, h, c) {
  const points = [
    [-0.5, -0.22],
    [-0.38, -0.49],
    [0.31, -0.5],
    [0.45, -0.32],
    [0.54, 0],
    [0.45, 0.32],
    [0.31, 0.5],
    [-0.38, 0.49],
    [-0.5, 0.22],
  ]
  const ring = (k) => points.map(([x, z]) => [x * w * k, z * d * k])
  const p = ring(1)
  footprint(c, p, h, 0.07)
  footprint(0xdca36c, ring(1.055), h + 0.059, h - 0.026, ivory)
  footprint(0xb53421, ring(0.924), 0.118, -0.052)
}
function createBoat(big) {
  return model(() => {
    const w = big ? 4.35 : 2.46,
      d = big ? 1.36 : 0.86
    hull(w, d, big ? 0.42 : 0.28, big ? 0x16525c : 0x905132)
    if (big) {
      for (let i = 0; i < 2; i++) {
        const W = 3.39 - 0.59 * i,
          y = 0.48 + i * 0.57
        box(ivory, -0.131, y + 0.28, 0, W, 0.56, 1.045)
        box(0x155267, -0.131, y + 0.331, 0, W + 0.019, 0.324, 1.072)
        for (let j = 0; j < 8; j++) box(ivory, W * (j / 7 - 0.5) - 0.131, y + 0.314, 0, 0.057, 0.38, 1.091)
        box(0xe65b35, -0.131, y + 0.552, 0, W + 0.21, 0.099, 1.22)
        for (const s of [-1, 1]) {
          railing([-0.131 - W / 2, y, s * 0.6], [W / 2 - 0.131, y, s * 0.6], 0.39, 0.18, ivory)
          for (let j = -1; j <= 1; j++) bulb(0xffa62c, j * 0.88, y + 0.39, 0.616 * s, 0.101)
        }
      }
      box(0xffefc9, -0.73, 1.75, 0, 0.57, 0.23, 0.64)
      for (const s of [-1, 1]) {
        cyl(red, -0.78, 2.01, s * 0.21, 0.226, 0.541)
        cyl(ink, -0.78, 2.26, s * 0.21, 0.25, 0.119)
      }
      box(metal, 0.69, 2.01, 0, 0.046, 0.797, 0.046)
      box(red, 0.48, 2.279, 0, 0.43, 0.248, 0.044)
      bulb(gold, 0.625, 2.32, 0.024, 0.075)
      for (let s of [-1, 1]) cyl(red, 1.82, 0.56, s * 0.27, 0.17, 0.186)
    } else {
      box(0x364744, -0.143, 0.58, 0, 1.53, 0.47, 0.658)
      for (let i = -2; i <= 2; i++) box(0xecad53, i * 0.328 - 0.141, 0.573, 0, 0.052, 0.52, 0.72)
      box(0xa92f1e, -0.134, 0.836, 0, 1.72, 0.102, 0.86)
      box(0xf3b246, -0.134, 0.912, 0, 1.45, 0.11, 0.75)
      for (let s of [-1, 1]) lantern(0.61, 0.68, 0.375 * s, 0.143)
    }
    for (let i = 0; i < 37; i++) {
      const f = rnd(0.09, 1),
        s = i % 2 === 0 ? 1 : -1
      ball(
        pick([0xa9e6da, 0x89ceca, 0xe1f5e8]),
        w * (0.36 - f * 1.37),
        0.029,
        d * s * (0.48 + f * f * 0.32) + rnd(-0.086, 0.086),
        rnd(0.121, 0.54),
        0.036,
        rnd(0.031, 0.13),
      )
    }
  })
}
function boats() {
  for (let i = 0; i < 3; i++) {
    const boat = createBoat(i === 0)
    animations.push((t) => {
      const a = 1.59 - (i * tau) / 3 - t * 0.081
      const x = -2.25 + 15.83 * cos(a),
        z = 10.48 + 2.84 * sin(a)
      boat.position.set(x, 0.014 + 0.019 * sin(t * 2 + i), z)
      boat.rotation.set(
        0.018 * cos(t * 1.95 + i),
        Math.atan2(2.84 * cos(a), 15.83 * sin(a)),
        0.009 * sin(t * 2.8 + i),
        'YXZ',
      )
    })
  }
}
export function transit() {
  bridge()
  traffic()
  monorail()
  boats()
}
