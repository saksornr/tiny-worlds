import {
  at,
  box,
  cyl,
  beam,
  ball,
  sign,
  pane,
  rope,
  shape,
  world,
  fleet,
  pi,
  tau,
  r,
  cos,
  sin,
  sides,
  choose,
} from './kit.js'
import { grid, yaw, walk } from './city.js'
import { ferryBuilding } from './architecture.js'
import { tree, lamp, shrubs, bench, white, umbrella, iron, wood, brass } from './garden.js'
import { headland, bluff } from './bridge.js'
const navy = 0x264e65,
  orange = 0xed5732,
  pale = 0xfff2d3
function pier(x, z, w, d, rails = true) {
  box(x, 0.757, z, w, 0.314, d, 0x956044)
  box(x, 0.954, z, w + 0.071, 0.125, d + 0.071, 0xd1a676)
  for (let i = 0; i < d * 2; i++) box(x, 1.018, z + d / 2 - i * 0.5, w, 0.012, 0.036, 0xb5815e, 0, 0, 0, 'detail')
  const n = Math.ceil(d / 1.56)
  for (const s of sides) {
    for (let i = 0; i <= n; i++) {
      const u = x + s * (w / 2 - 0.1),
        v = z + (i / n - 0.5) * d
      cyl(u, 0.558, v, 0.108, 1.217, wood, 8)
      cyl(u, 1.158, v, 0.123, 0.103, pale, 8)
      if (rails) cyl(u, 1.29, v, 0.039, 0.52, iron, 6)
      if (i % 3 === 1) cyl(u + s * 0.134, 0.51, v, 0.212, 0.131, iron, 9, 1, 0, pi / 2)
    }
    if (rails) box(x + s * (w / 2 - 0.1), 1.558, z, 0.066, 0.064, d, white)
  }
}
function wheel(x, z) {
  const y = 4.47,
    R = 2.98
  for (let s of sides) {
    for (let j of sides) beam(x + j * 1.51, 1.02, z + s * 0.7, x, y, z + 0.378 * s, 0.23, 0xf7e5c8)
    cyl(x, y, z + s * 0.48, 0.428, 0.19, orange, 16, 1, pi / 2)
    cyl(x, y, z + s * 0.595, 0.264, 0.076, white, 12, 1, pi / 2)
  }
  const center = world(x, y, z),
    a = yaw - 0.16
  const N = 18
  fleet(
    () => {
      for (let i = 0; i < N; i++) {
        const A = (i * tau) / N,
          B = ((i + 1) * tau) / N
        for (let s of sides) {
          rope([R * cos(A), R * sin(A), 0.228 * s], [R * cos(B), R * sin(B), 0.228 * s], 0.078, white, 'solid', 5)
          rope([0, 0, 0.23 * s], [R * cos(A), R * sin(A), 0.23 * s], 0.033, white, 'detail', 4)
        }
        ball(R * cos(A), R * sin(A), 0.283, 0.11, 0.11, 0.09, 0xf4ce54, 0, 0, 0, 'light')
      }
    },
    1,
    (t, i, m) => {
      m.position.copy(center)
      m.rotation.set(0, a, t * 0.095, 'YXZ')
    },
  )
  const colors = [orange, brass, 0x26a4ad]
  colors.forEach((c, j) =>
    fleet(
      () => {
        box(0, -0.189, 0, 0.541, 0.265, 0.547, c)
        box(0, 0.024, 0, 0.486, 0.247, 0.488, 0x376781)
        box(0, 0.175, 0, 0.554, 0.083, 0.578, white)
      },
      6,
      (t, i, m) => {
        const A = ((i * 3 + j) * tau) / N + t * 0.095
        m.rotation.y = a
        m.position.copy(center)
        m.position.x += cos(A) * R * cos(a)
        m.position.z -= cos(A) * R * sin(a)
        m.position.y += sin(A) * R - 0.146
      },
    ),
  )
}
function wharf() {
  pier(-14, -4.57, 6.64, 11.21)
  wheel(-14, -7.61)
  for (let s of sides) {
    const x = -14 + s * 1.914
    for (let i = 0; i < 3; i++) {
      const z = -1.13 - i * 1.696
      box(x, 1.558, z, 1.56, 1.035, 1.53, i === 2 ? 0x639e9f : 0xffd89c)
      shape('roof', x, 2.319, z, 1.89, 0.605, 1.817, choose([0xc75135, 0x31838a, 0xba583e]))
      box(x - 0.799 * s, 1.577, z, 0.072, 0.63, 1.04, navy)
    }
    walk(x - s * 1.313, -0.24, x - s * 1.313, -8.5, 7, 0.182)
    lamp(-14 + 2.96 * s, 1.036, -9.65)
  }
  pier(-5.5, -5.46, 6.6, 12.6)
  for (const s of sides) {
    const u = -5.5 + 1.93 * s
    box(u, 1.834, -4.831, 1.817, 1.62, 8.28, s > 0 ? 0xbf5e41 : 0xe5b46b)
    for (const a of sides) box(u + a * 0.507, 2.855, -4.83, 1.28, 0.137, 8.57, 0x48636c, 0, 0, -a * 0.491)
    for (let i = 0; i < 7; i++) {
      const z = -1.289 - i * 1.18
      box(u, 1.742, z, 1.831, 0.867, 0.701, navy)
      box(u - s * 0.922, 2.16, z, 0.713, 0.11, 1.172, i % 2 ? orange : pale, 0, 0, s * 0.34)
      pane(u, 1.839, -0.667, 1.269, 0.874, navy)
    }
    for (let j = 0; j < 4; j++) box(-5.5 + s * 2.507, 1.297, -10.793 + j * 0.71, 0.44, 0.593, 0.593, wood)
    box(-5.5 + s * 1.69, 2.386, -0.331, 0.126, 2.72, 0.126, iron)
    walk(-5.5 + 0.441 * s, -0.419, -5.5 + 0.441 * s, -10.324, 8, 0.182)
  }
  sign('PIER 39', -5.5, 3.446, -0.209, 3.64, 0.936, '#216077', '#fff7cf')
  sign('PIER 39', -5.5, 3.446, -0.459, 3.64, 0.936, '#216077', '#fff7cf', pi)
  pier(2, -3.3, 2.896, 8.322)
  for (let i = 0; i < 5; i++) {
    const z = -0.378 - i * 1.4
    umbrella(1.424, 1.034, z, 1.163, i % 2 ? 0xe85135 : brass)
    bench(2.824, 1.033, z, -pi / 2)
  }
  walk(2.178, 0.49, 2.178, -7.243, 6, 0.182)
  pier(12, -1.344, 13.07, 4.546, false)
  at(12, 1.021, -1.31, 0, ferryBuilding)
  walk(7.15, 0.306, 17.55, 0.306, 7, 0.182)
  for (let u of [7.15, 11.28, 15.41, 20.05]) {
    pier(u, -5.303, 1.02, 4.161)
    lamp(u, 1.016, -7.013)
  }
  pier(24.041, -2.828, 4.355, 7.303)
  box(24.041, 2.09, -2.791, 3.51, 2.24, 5.974, 0xe3b684)
  for (let s of sides) {
    box(24.041 + 0.962 * s, 3.61, -2.791, 2.271, 0.23, 6.42, 0xbf603e, 0, 0, -s * 0.493)
    for (let i = 0; i < 5; i++) box(24.041 + 1.759 * s, 2.209, -5 + i * 1.135, 0.1, 1.399, 0.799, 0x38646b)
    box(24.041, 1.991, -2.798 + s * 3.006, 2.189, 1.839, 0.104, 0x48606b)
  }
  sign('PORT OF SAN FRANCISCO', 24.041, 3.153, 0.349, 3.735, 0.439, '#285260', '#fff7d4')
  // Floating docks and sea lions.
  for (let i = 0; i < 3; i++) {
    let x = -9.666 + i * 2.26,
      z = -13.416 - i * 0.185
    box(x, 0.119, z, 1.99, 0.237, 1.686, 0xab7440)
    for (let j = 0; j < 4; j++) {
      at(x - 0.645 + j * 0.409, 0.244, z + r(-0.345, 0.335), r(-0.38, 0.38) + pi * (j % 2), () => {
        const fur = choose([0x865037, 0x774833, 0x6c5046, 0xb68a5f])
        ball(0, 0.139, 0, 0.319, 0.296, 0.747, fur)
        ball(0, 0.284, 0.271, 0.242, 0.435, 0.255, fur, 0, 0.341)
        ball(0, 0.394, 0.38, 0.189, 0.173, 0.141, 0x4a342b)
        for (let s of sides) ball(0.113 * s, 0.069, -0.369, 0.137, 0.065, 0.269, fur, s * -0.446)
      })
    }
  }
}
function island() {
  headland(6.7, -16.38, 8.29, 4.89, 2.39, 29, bluff, 0, 1)
  at(6.7, 0, -16.38, -0.318, () => {
    box(-0.3, 2.779, -0.638, 7.394, 2.2, 2.412, 0xf3d6ad)
    box(-0.316, 3.892, -0.638, 7.689, 0.17, 2.615, 0xfaf1d7)
    for (let i = -8; i <= 8; i++)
      for (let j = 0; j < 2; j++) {
        for (let s of sides) box(-0.312 + i * 0.395, 2.75 + j * 0.632, -0.638 + s * 1.22, 0.232, 0.349, 0.07, 0x44606b)
      }
    for (let i of sides) {
      box(-0.3, 4.07, -0.638 + i * 0.54, 7.26, 0.25, 0.073, 0xba9d79)
      box(i * 3.421, 2.47, -0.507, 1.37, 2.253, 2.956, 0xe8cc9e)
      box(i * 3.421, 3.642, -0.507, 1.526, 0.169, 3.136, white)
    }
    for (let i = 0; i < 4; i++) box(1.24 - i * 1.217, 4.234, -0.689, 0.749, 0.376, 0.441, 0xc7ae8e)
    for (let i = 0; i < 10; i++) {
      const a = i * 0.429 + 2.064
      tree(cos(a) * 5.91, 1.119, sin(a) * 3.219, r(1.409, 2.51), choose([0, 2]))
    }
    at(-2.473, 1.831, 1.279, 0, () => {
      cyl(0, 2.314, 0, 0.552, 4.639, white, 8, 0.597)
      cyl(0, 4.644, 0, 0.576, 0.166, iron, 10)
      cyl(0, 5.014, 0, 0.32, 0.629, 0xffedac, 8, 1, 0, 0, 'light')
      cyl(0, 5.457, 0, 0.523, 0.368, iron, 10, 0.094)
      for (let i = 0; i < 8; i++)
        cyl(0.308 * cos((i * pi) / 4), 5.022, 0.308 * sin((i * pi) / 4), 0.033, 0.718, iron, 5)
    })
    for (const s of sides)
      for (const j of sides) box(4.206 + s * 0.404, 2.943, -0.29 + j * 0.404, 0.066, 3.27, 0.066, 0x5c5044)
    cyl(4.206, 4.837, -0.29, 0.813, 1.214, 0xbca57f, 12)
    cyl(4.206, 5.603, -0.29, 0.902, 0.336, 0x906756, 12, 0.16)
    box(0.397, 2.125, 2.814, 2.8, 1.32, 1.625, 0xead2aa)
    box(0.397, 2.82, 2.814, 2.996, 0.21, 1.746, 0xac5946)
    sign('ALCATRAZ', 0.397, 2.302, 3.649, 2.173, 0.469, '#e3cda0', '#674638')
    for (let j = 0; j < 10; j++) {
      const x = 3 + j * 0.29,
        y = 1.479 - j * 0.104
      box(x, y, 2.326, 1, 0.246, 1.4, 0xc5aa8c)
      if (j % 3 === 0) cyl(x, y + 0.299, 3.018, 0.034, 0.517, iron, 7)
    }
    beam(3, 2.037, 3.018, 5.61, 1.101, 3.018, 0.054, iron)
    for (let i = 0; i < 9; i++) shrubs(-3.5 + i * 0.34, 1.291, 2.626 + 0.271 * sin(i), 0.66, 0x66833a)
    box(5.673, 0.536, 2.57, 2.415, 0.38, 1.49, 0xc7b68c)
  })
}
export function bay() {
  grid(wharf)
  island()
}
