import { PI, TAU, sin, cos, mix, rand, pick, shade, space, curve } from './geometry.js'
import { lamp, lightPost, moonGate } from './architecture.js'
const bark = 0x55362d
const greens = [0x739736, 0x819e3e, 0x5e8b3c, 0x94ad47, 0x577d36]
const stones = [0x868779, 0xb2aa97, 0x6c766c, 0x9b9c8c, 0x777d76, 0xa5a691]
export const blossoms = []
export function plinth(b) {
  for (const [top, btm, y, h, c] of [
    [12.9, 12.72, -1.114, 0.215, 0x271a17],
    [13.02, 12.98, -0.992, 0.06, 0xda9134],
    [13.28, 13.18, -0.897, 0.157, 0x53251c],
    [13.3, 13.3, -0.799, 0.06, 0xffc15f],
    [13.4, 13.29, -0.62, 0.3, 0x254145],
    [13.46, 13.41, -0.45, 0.071, 0xffc86b],
    [13.5, 13.488, -0.243, 0.37, 0x73402a],
    [13.53, 13.52, -0.065, 0.055, 0xf0b85a],
    [13.5, 13.5, -0.026, 0.045, 0x452517],
  ])
    b.cyl(0, y, 0, top, btm, h, c, 180, 0, true)
  b.cyl(0, -1.228, 0, 12.71, 12.4, 0.076, 0x201715, 160)
  for (let i = 0; i < 144; i++) {
    const a = (TAU * i) / 144
    b.local(13.419 * sin(a), -0.621, 13.419 * cos(a), a, 1, () => {
      b.box(0, 0, 0, 0.124, 0.124, 0.02, 0xe8ad59, [0, 0, PI / 4])
      b.box(0, 0, 0.012, 0.062, 0.062, 0.025, 0x70392a, [0, 0, PI / 4])
      for (const s of [-1, 1]) b.box(0.187 * s, 0, 0, 0.14, 0.024, 0.018, 0xdca653)
    })
  }
}
function turf(b, x, y, z, s, flowers = false) {
  const c = pick(greens),
    num = flowers ? 8 : 5
  b.wind = 0.022
  for (let i = 0; i < num; i++) {
    const a = rand(0, TAU),
      h = rand(0.078, 0.32) * s,
      dx = cos(a) * s,
      dz = sin(a) * s
    const tip = [x + dx * 0.158, y + h, z + dz * 0.158]
    b.rod([x + dx * 0.061, y - 0.034, z + dz * 0.061], tip, 0.032 * s, c, 0.003, 4, true)
    if (flowers && i % 2 === 0)
      b.rock(...tip, 0.057 * s, 0.043 * s, 0.054 * s, pick([0xffede6, 0xffb862, 0xed7275]))
  }
  b.wind = 0
}
export function bush(b, x, y, z, s, c = pick(greens)) {
  b.rock(x, y + s * 0.175, z, s, s * 0.624, s * 0.89, c, 0)
  for (let i = 0; i < 4; i++) {
    const a = i * 2.4,
      r = 0.58 * s,
      k = rand(0.32, 0.55) * s
    b.rock(
      x + r * sin(a),
      y + rand(0.16, 0.41) * s,
      z + r * cos(a),
      k,
      k * 0.83,
      k,
      shade(c, rand(0.84, 1.21)),
      0,
      a,
    )
  }
}
function island(b, outline, cy, h, skip = () => false) {
  const line = curve(
    outline.map(([x, z]) => [x, 0, z]),
    true,
  )
  const n = Math.round(line.getLength() * 2.64)
  const edge = space(n, (t) => line.getPointAt(t))
  b.surface(
    n,
    9,
    (u, t) => {
      const a = edge[Math.round(u * n)],
        x = mix(cy[0], a.x, t),
        z = mix(cy[1], a.z, t)
      const dy = 0.055 * sin(x * 1.3) * cos(z * 1.35) + 0.033 * cos(z * 4 + x)
      return [x, h + dy - 0.34 * t ** 14, z, shade(t > 0.96 ? 0x696538 : 0x94a552, rand(0.88, 1.06))]
    },
    0,
  )
  b.surface(
    n,
    2,
    (u, t) => {
      const a = edge[Math.round(u * n)]
      return [a.x, mix(-0.27, h - 0.24, t), a.z]
    },
    0x756c51,
  )
  for (let i = 0; i < n; i++) {
    const { x, z } = edge[i],
      s = rand(0.235, 0.6)
    const y = h - 0.38 + rand(-0.18, 0.06)
    b.rock(x, y * 0.45 - 0.08, z, s, y * 0.63 + 0.24, s * 0.94, shade(pick(stones), 0.92), 0, rand(0, 6))
    const c = pick(stones)
    b.rock(x, y, z, s * 1.04, rand(0.19, 0.425), s * 0.89, c, i % 3 === 0 ? 1 : 0, rand(0, 6))
    if (skip(x, z)) continue
    if (rand() < 0.54) b.rock(x, y + 0.23, z, s * 0.889, 0.169, s * 0.79, pick(greens), 0)
    const xx = mix(x, cy[0], 0.081),
      zz = mix(z, cy[1], 0.081)
    if (rand() < 0.46) bush(b, xx, h - 0.16, zz, rand(0.21, 0.556))
    else turf(b, xx, h - 0.143, zz, 1.23, rand() < 0.27)
    if (i % 2 === 0)
      b.rock(x + rand(-0.404, 0.404), 0.011, z + rand(-0.42, 0.42), 0.29, 0.213, 0.34, pick(stones))
  }
}
function path(b, pts, w = 1.23) {
  const c = curve(pts),
    n = Math.ceil(c.getLength() / 0.425)
  for (let i = 0; i < n; i++) {
    const p = c.getPointAt(i / n),
      a = c.getTangentAt(i / n)
    b.local(p.x, p.y, p.z, Math.atan2(a.x, a.z), 1, () => {
      const f = rand(0.286, 0.736)
      for (const [x, len] of [
        [-0.5 + f / 2, f],
        [f / 2, 1 - f],
      ]) {
        b.box(
          x * w,
          0,
          0,
          w * len - 0.014,
          0.128,
          0.419,
          pick([0xe3cfac, 0xc8be9d, 0xd5c9aa, 0xbbb397]),
          rand(-0.041, 0.041),
        )
      }
    })
  }
}
export function landscape(b) {
  island(
    b,
    [
      [-12, -3],
      [-10.8, -6.85],
      [-7, -10.5],
      [-3, -12.3],
      [1.4, -12.8],
      [5.25, -11.59],
      [8.4, -9.53],
      [10.9, -6.16],
      [12.1, -3.17],
      [11.72, -1.19],
      [10.17, -1.17],
      [9.51, -2.4],
      [7.24, -2.33],
      [5.17, -1.55],
      [2.66, -1.85],
      [0.63, -0.56],
      [-1.53, 0.42],
      [-3.49, 0.71],
      [-5.35, -0.33],
      [-7.46, -0.11],
      [-9.72, 0.31],
      [-11.62, -0.64],
    ],
    [-0.18, -5.89],
    1.056,
    (x, z) => (z > -0.9 && x > -10 && x < 0.6) || (x > 9.4 && z > -2.5),
  )
  island(
    b,
    [
      [2.32, 5.458],
      [3.61, 4.922],
      [5.4, 4.54],
      [6.66, 4.42],
      [8.72, 3.51],
      [9.79, 2.351],
      [11.89, 2.22],
      [12, 3.96],
      [10.54, 6.58],
      [8.39, 9.14],
      [6.73, 10.36],
      [5.06, 9.13],
      [4.56, 7.9],
      [3.12, 7.42],
      [2.15, 6.61],
    ],
    [7.22, 6.43],
    0.86,
    (x, z) => (x < 3.39 && z < 6.5) || (x > 9.2 && z < 3.15),
  )
  island(
    b,
    [
      [-10.89, 5.01],
      [-9.56, 4.65],
      [-7.528, 5.938],
      [-7.31, 7.12],
      [-5.39, 8.14],
      [-5.65, 9.35],
      [-7.97, 9.55],
      [-10.21, 7.45],
    ],
    [-8.056, 7.44],
    0.642,
  )
  path(b, [
    [-9.5, 1.11, -3.6],
    [-6.55, 1.11, -2.326],
    [-4.161, 1.11, -1.418],
    [-2.616, 1.11, -0.902],
    [-2.98, 1.12, 0.38],
  ])
  path(b, [
    [-2, 1.12, -0.578],
    [1.25, 1.12, -1.59],
    [2.66, 1.12, -3.5],
    [4.65, 1.12, -4.51],
    [6.15, 1.12, -7.21],
  ])
  path(
    b,
    [
      [2.86, 0.924, 5.86],
      [4.55, 0.924, 6.135],
      [6.1, 0.924, 5.86],
      [8.89, 0.924, 4.738],
      [10.52, 0.924, 2.265],
    ],
    1.16,
  )
  moonGate(b, 7.63, 0.914, 5.49)
  for (const [x, z] of [
    [-5.46, -1.17],
    [2, -1.88],
    [-9.47, -4.61],
    [3.594, -3.19],
  ])
    lightPost(b, x, 1.042, z, rand(-2, 2))
  for (const [x, y, z, s] of [
    [-6.5, 0.59, 8, 1.3],
    [-10.68, 1, -1.61, 1.1],
    [-4.13, 1, 0.091, 0.86],
    [0.8, 1, -1.39, 1.26],
    [5.33, 0.9, 7.56, 0.95],
    [9.19, 0.86, 3.16, 1],
    [10.14, 1, -1.91, 1],
  ])
    lamp(b, x, y, z, s)
  // A dotted crossing between the pine islet and the tea terrace.
  for (let i = 0; i < 6; i++)
    b.cyl(
      -9.95 + sin(i * 0.86) * 0.57,
      0.077,
      1.39 + i * 0.631,
      0.35,
      0.41,
      0.259,
      pick(stones),
      7,
      rand(0, 3),
    )
}
function crag(b, x, y, z, w, h, d, moss = true) {
  const c = pick([0x687877, 0x768580, 0x87908a, 0xa4a59a, 0x878f82])
  const n = 15,
    rx = rand(-0.33, 0.33),
    rz = rand(-0.2, 0.28)
  const levels = [1, 0.956, 0.78, 0.838, 0.669, 0.51, 0.043]
  const scores = Array.from({ length: n }, () => rand(0.68, 1.254))
  const angles = Array.from({ length: n }, (_, i) => (i * TAU) / n + rand(-0.12, 0.12))
  const dy = Array.from({ length: n }, () => rand(-0.077, 0.06))
  b.wind = -0.01
  b.surface(
    n,
    6,
    (u, t) => {
      const k = Math.round(u * n) % n,
        j = Math.round(t * 6),
        a = angles[k],
        r = scores[k] * levels[j] * rand(0.94, 1.056)
      const ht = [0, 0.276, 0.468, 0.696, 0.897, 0.984, 1.0][j]
      return [
        x + w * (r * sin(a) + rx * ht),
        y + h * (ht + dy[k] * ht),
        z + d * (r * cos(a) + rz * ht),
        shade(c, rand(0.79, 1.085) * (0.61 + 0.45 * t)),
      ]
    },
    0,
  )
  b.wind = 0
  if (moss) {
    const tx = x + w * rx,
      tz = z + d * rz
    b.rock(tx, y + h, tz, w * 0.6, h * 0.032, d * 0.626, pick(greens), 1)
    for (let i = 0; i < 6; i++)
      bush(b, tx + rand(-0.53, 0.53) * w, y + h, tz + rand(-0.53, 0.53) * d, rand(0.18, 0.384) * w)
  }
}
export function rocks(b) {
  for (const [x, z, w, h, d] of [
    [7.73, -6.36, 2.17, 5.51, 2.071],
    [5.65, -7.48, 1.68, 4.266, 1.36],
    [9.54, -5.37, 1.264, 4.568, 1.66],
    [6.52, -5.21, 1.89, 3.52, 1.503],
    [8.894, -3.94, 1.33, 3.672, 1.341],
    [5.494, -3.485, 1.411, 2.274, 1.28],
    [7.06, -3.385, 2.08, 2.46, 1.635],
    [4.22, -2.84, 0.772, 1.511, 1.02],
    [9.37, -2.575, 1.02, 2.63, 1.087],
    [8.316, -2.067, 0.807, 1.566, 0.738],
    [5.658, -1.769, 0.831, 1.793, 0.753],
    [-6.65, -6.945, 1.78, 2.95, 1.325],
    [-9.33, -5.5, 1.091, 1.42, 1.28],
    [-4.638, -7.305, 1.34, 1.37, 1.656],
    [-9.2, 6.446, 0.83, 1.642, 0.83],
    [-8.633, 7.531, 0.5, 0.932, 0.574],
    [7.531, 8.41, 0.702, 1.563, 0.681],
    [8.43, 7.81, 0.63, 1.06, 0.57],
    [4.395, 7.73, 0.641, 0.732, 0.62],
  ])
    crag(b, x, 0.526, z, w, h, d)
  for (let i = 0; i < 42; i++) {
    const a = rand(0.35, PI - 0.34),
      r = rand(10.82, 11.94),
      s = rand(0.48, 1.44)
    crag(b, r * cos(a), 0.844, -r * sin(a), s, rand(0.53, 2.13), s)
  }
  for (const [x, z] of [
    [-0.84, -0.53],
    [-4.7, -3.314],
    [3.67, -4.648],
    [-10.42, -2.55],
    [10.96, -3.46],
    [5.66, 8.2],
    [10.427, 5.283],
    [-8.625, 7.866],
    [-5.72, -0.761],
    [5.54, -1.751],
  ]) {
    for (let k = 0; k < 9; k++)
      bush(b, x + rand(-0.83, 0.83), z > 4 ? 0.874 : 1.074, z + rand(-0.63, 0.63), rand(0.238, 0.548))
  }
}
const palettes = {
  cherry: [0xee7585, 0xffadc0, 0xffcad0, 0xff97a6, 0xf790a0],
  plum: [0xc63646, 0xec5360, 0xff8c87, 0xf65a6c],
  peach: [0xe65b20, 0xff8725, 0xffbc30, 0xed7225],
  pine: [0x245741, 0x306342, 0x477e46, 0x5a8946],
  lime: [0x639633, 0x90b835, 0xaac540, 0x7c9f27],
}
function leaves(b, x, y, z, s, type) {
  const pine = type === 'pine',
    cs = palettes[type],
    h = pine ? 0.36 : 0.69
  b.wind = 0.031
  b.rock(x, y, z, s * 0.936, h * s, 0.9 * s, shade(cs[0], 0.96), 1)
  for (let k = 0; k < 12; k++) {
    const a = k * 2.4,
      r = rand(0.38, 0.846),
      xx = x + sin(a) * s * r,
      zz = z + cos(a) * s * r,
      yy = y + rand(0.005, 0.486) * h * s
    const w = rand(0.32, 0.609) * s
    b.rock(xx, yy, zz, w, w * h, w * 0.946, pick(cs), 0, a)
  }
  b.wind = 0.038
  for (let j = 0; j < (pine ? 19 : 58); j++) {
    const a = rand(0, TAU),
      r = Math.sqrt(rand()) * 1.237,
      xx = x + sin(a) * r * s,
      zz = z + cos(a) * r * s,
      yy = y + (0.85 - 0.356 * r * r + rand(-0.44, 0.44)) * s * h
    const w = rand(0.041, 0.171) * s
    b.rock(xx, yy, zz, w, w * (pine ? 0.588 : 0.932), w, pick(cs), 0, a)
  }
  if (!pine) {
    for (let i = 0; i < 34; i++) {
      const a = i * 2.4,
        dy = rand(-0.78, 0.76),
        r = Math.sqrt(1 - dy * dy) * rand(0.933, 1.201)
      const k = s * rand(0.069, 0.193)
      b.rock(
        x + sin(a) * r * s,
        y + s * h * (dy + 0.081),
        z + cos(a) * r * s,
        k,
        k * 0.787,
        k,
        pick(cs),
        0,
        a,
      )
    }
  }
  b.wind = 0
}
export function tree(b, x, y, z, h, type = 'pine', turn = 0) {
  const pine = type === 'pine',
    lean = rand(0.141, 0.32),
    w = pine ? 0.25 : 0.307
  const route = [
    [0, -0.04, 0],
    [-0.07, 0.238, 0.033],
    [lean * 0.3, 0.446, -0.038],
    [lean, 0.642, 0.069],
    [lean * 0.736, 0.84, 0],
    [lean * 0.931, 1, 0],
  ]
  b.local(x, y, z, turn, h, () => {
    for (let i = 0; i < 5; i++) {
      b.rod(route[i], route[i + 1], 0.067 - i * 0.012, bark, 0.055 - i * 0.012, 8)
      b.ball(...route[i + 1], 0.058 - i * 0.011, 0.058 - i * 0.011, 0.058 - i * 0.011, bark, 6)
    }
    for (let i = 0; i < 6; i++) {
      let a = i * 1.05
      b.rod([-0.032, 0.091, 0.01], [0.17 * cos(a), -0.014, 0.162 * sin(a)], 0.041, bark, 0.016)
    }
    for (let i = 0; i < 6; i++) {
      const k = 1 + Math.floor(i * 0.416),
        [u, t, d] = route[k],
        a = i * 2.4 + 0.5
      const r = rand(0.243, 0.489) * (1 - i * 0.036),
        px = u + r * cos(a),
        pz = d + r * sin(a),
        py = t + rand(0.07, 0.237)
      const m = [u + r * 0.6 * cos(a + 0.236), t + 0.046, d + r * 0.6 * sin(a + 0.236)]
      b.rod(route[k], m, 0.032, bark, 0.022)
      b.rod(m, [px, py, pz], 0.022, bark, 0.009)
      b.rod(m, [px + 0.12 * sin(a), py - 0.012, pz - 0.119 * cos(a)], 0.016, bark, 0.005)
      leaves(b, px, py, pz, w * rand(0.72, 1.107), type)
    }
    leaves(b, ...route[5], w * 1.125, type)
  })
  if (['cherry', 'plum'].includes(type)) blossoms.push([x, y + 0.84 * h, z, h])
}
export const groves = [
  [
    [-10.04, 1.07, -3.414, 3.808, 'cherry', 2.75],
    [-7.04, 1.068, -4.063, 3.449, 'plum', 0.14],
    [-6.396, 3.466, -6.946, 2.765, 'pine', 1.96],
    [-4.624, 1.047, -3.813, 3.458, 'cherry', 3.04],
    [-2.924, 1.53, -9.442, 4.618, 'pine', 2.385],
    [0.04, 1.24, -10.126, 3.813, 'plum', 2.35],
  ],
  [
    [3.541, 1.05, -7.364, 4.628, 'cherry', -0.68],
    [3.442, 1.09, -3.028, 3.2, 'peach', 0.71],
    [7.945, 5.79, -6.387, 2.529, 'pine', -0.67],
    [9.57, 4.464, -5.18, 2.344, 'pine', 0.41],
    [5.318, 2.649, -3.44, 1.465, 'pine', 2.83],
    [10.988, 1.122, -3.36, 2.94, 'plum', -0.596],
  ],
  [
    [-8.679, 0.685, 6.322, 3.444, 'pine', 3.046],
    [-7.544, 0.653, 8.78, 1.44, 'lime', -0.36],
    [10.73, 0.976, 4.517, 3.65, 'cherry', -0.302],
    [6.037, 0.922, 8.526, 1.926, 'pine', 1.46],
    [4.131, 0.906, 4.881, 1.59, 'plum', 1.645],
    [-1.203, 1.042, -0.439, 1.73, 'pine', 0.447],
  ],
]
export function bamboo(b) {
  for (const [x, y, z, h] of [
    [-11, 1, -2.233, 3.05],
    [-5.7, 1, -3.24, 3.02],
    [3.017, 1, -4.629, 3.4],
    [10.74, 0.85, 3.764, 2.69],
    [8.732, 0.86, 7.807, 1.772],
    [-8.05, 0.66, 7.612, 1.861],
    [10.755, 1, -2.74, 3.088],
    [-4.479, 1, -0.71, 1.92],
  ]) {
    for (let i = 0; i < 7; i++) {
      const xx = x + rand(-0.55, 0.55),
        zz = z + rand(-0.353, 0.353),
        hh = h * rand(0.586, 1.23),
        dx = rand(-0.454, 0.454),
        dz = rand(-0.388, 0.398)
      const pt = (t) => [xx + t * dx, y + t * hh, zz + t * dz]
      b.rod(pt(0), pt(1), 0.039, 0x809636, 0.019, 6)
      for (let j = 2; j < 10; j++) {
        const t = j / 10
        b.cyl(...pt(t), 0.043, 0.043, 0.038, 0x52692f, 6)
        if (t < 0.4) continue
        const [px, py, pz] = pt(t),
          a = rand(0, TAU)
        const tip = [px + 0.249 * cos(a), py + 0.159, pz + 0.249 * sin(a)]
        b.rod([px, py, pz], tip, 0.013, 0x628027, 0.006, 4)
        b.wind = 0.039
        for (let k = -1; k < 2; k++)
          b.rock(
            tip[0] + 0.119 * cos(a + k),
            tip[1] + rand(-0.063, 0.085),
            tip[2] + 0.119 * sin(a + k),
            rand(0.173, 0.266),
            0.036,
            0.061,
            pick(greens),
            0,
            [0, -a - k, rand(-0.736, 0.648), 'YXZ'],
          )
        b.wind = 0
      }
    }
  }
}
export function lotus(b) {
  for (const [x, z, r] of [
    [-6.433, 2.347, 1.065],
    [-10.69, 3.524, 0.671],
    [-5.39, 7.183, 0.71],
    [-3.886, 10.453, 1.036],
    [4.502, 10.844, 0.743],
    [1.458, 6.615, 0.62],
    [3.723, 3.667, 0.72],
    [8.137, -0.818, 1.322],
    [1.81, -0.12, 0.869],
    [11.63, 0.17, 0.53],
  ]) {
    for (let j = 0; j < 21; j++) {
      const a = j * 2.4,
        d = r * Math.sqrt(j / 19),
        u = x + d * cos(a),
        w = z + d * sin(a),
        s = rand(0.118, 0.317),
        t = rand(0.026, 0.061)
      b.cyl(u, t, w, s, s, 0.021, pick([0x78a039, 0x90ad48, 0x527d39, 0x45844a, 0x6ea53b]), 10, [
        rand(-0.11, 0.11),
        a,
        rand(-0.09, 0.09),
      ])
      if (j % 8 === 0) {
        b.rod([u, t, w], [u, t + 0.159, w], 0.017, 0x78903e)
        for (let k = 0; k < 9; k++) {
          const a = (k * TAU) / 9
          b.ball(
            u + cos(a) * 0.081,
            t + 0.182,
            w + sin(a) * 0.081,
            0.065,
            0.044,
            0.118,
            k % 3 === 0 ? 0xffe3dd : 0xff86a6,
            6,
            [0, PI / 2 - a, -0.65, 'YXZ'],
          )
        }
        b.ball(u, t + 0.222, w, 0.063, 0.062, 0.063, 0xffbf30)
      }
    }
  }
}
