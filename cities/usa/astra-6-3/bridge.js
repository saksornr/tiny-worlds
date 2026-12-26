import { at, box, cyl, rope, pi, sin, cos, sides, r, tri, ball, choose } from './kit.js'
import { tree, rocks, iron, white } from './garden.js'

const steel = 0xe34724,
  shade = 0xaa3424,
  trim = 0xff622c
const angle = Math.atan2(48, 66)
export const span = () => [-18, 0, -16, angle]
export const bridgePoint = (x, y, z) => [
  -18 + x * cos(angle) + z * sin(angle),
  y,
  -16 - x * sin(angle) + z * cos(angle),
]
export const grade = (x) => 5.65 - Math.max(0, Math.abs(x) - 15) * 0.058
function tower(x) {
  const y = grade(x)
  box(x, 0.36, 0, 3.25, 0.76, 7.25, 0xa79c82)
  box(x, 0.81, 0, 3.08, 0.22, 7.08, 0xe2c9aa)
  for (const z of sides) {
    cyl(x, 0.33, z * 3.57, 1.5, 0.78, 0xaa9c8b, 12)
    for (let i = 0; i < 4; i++) {
      const y0 = [0.94, 5.12, 10.5, 15.25][i]
      const y1 = [5.12, 10.5, 15.25, 19.6][i]
      const w = 1.14 - i * 0.115
      box(x, (y0 + y1) / 2, z * 2.22, w, y1 - y0, w * 0.87, steel)
      for (let s of sides) {
        box(x + s * w * 0.38, (y0 + y1) / 2, z * 2.22, w * 0.18, y1 - y0, w, trim)
        box(x + s * w * 0.19, (y0 + y1) / 2, z * 2.22, 0.066, y1 - y0, w * 0.93, shade)
      }
      box(x, y1, z * 2.22, w + 0.06, 0.16, w + 0.06, steel)
    }
    box(x, 19.81, z * 2.22, 0.59, 0.35, 0.58, steel)
    cyl(x, 20.09, z * 2.22, 0.066, 0.25, iron, 6)
    ball(x, 20.23, z * 2.22, 0.15, 0.13, 0.15, 0xffb274, 0, 0, 0, 'light')
  }
  for (const h of [2.95, 4.8, 9.35, 12.45, 15.54, 18.64]) {
    box(x, h, 0, 0.64, 0.54, 4.53, steel)
    box(x, h + 0.27, 0, 0.75, 0.1, 4.54, trim)
    for (const s of sides) {
      box(x, h - 0.3, s * 1.65, 0.63, 0.5, 0.69, steel, 0, s * -0.63)
      box(x, h - 0.2, s * 1.3, 0.62, 0.35, 0.56, steel, 0, s * -0.43)
    }
  }
}
export function goldenGate() {
  at(...span(), () => {
    tower(-18)
    tower(18)
    for (let i = -44; i < 44; i += 2) {
      const y = grade(i + 1),
        slope = Math.atan2(grade(i + 2) - grade(i), 2)
      at(
        i + 1,
        y,
        0,
        0,
        () => {
          box(0, -0.12, 0, 2.024, 0.24, 4.16, 0x555c62)
          for (let s of sides) {
            box(0, -0.04, s * 1.86, 2.025, 0.18, 0.45, 0xe7b08b)
            for (let v of [0, -0.7, 0.32]) box(0, v, s * 2.06, 2.02, v === 0.32 ? 0.066 : 0.13, 0.102, steel)
            for (let k of [-0.75, -0.25, 0.25, 0.75]) {
              box(k, 0.14, s * 2.06, 0.055, 0.37, 0.054, steel)
              box(k, -0.38, s * 2.04, 0.052, 0.88, 0.09, steel, 0, 0, (k * 2) % 2 < 0 ? -0.68 : 0.68, 'detail')
            }
            box(0, 0.008, s * 0.83, 1.03, 0.012, 0.047, 0xffecb7, 0, 0, 0, 'detail')
          }
          box(0, 0.009, 0, 2.04, 0.014, 0.066, 0xffc446, 0, 0, 0, 'detail')
          box(0, -0.59, 0, 0.12, 0.21, 4.1, shade)
        },
        0,
        slope,
      )
      if (i % 4 === 0 && Math.abs(i) < 40) {
        for (let s of sides) {
          box(i, grade(i) + 0.63, s * 1.84, 0.036, 1.26, 0.05, shade)
          box(i, grade(i) + 1.28, s * 1.74, 0.09, 0.07, 0.29, white, 0, 0, 0, 'light')
        }
      }
    }
    function height(x) {
      const a = Math.abs(x)
      return a <= 18 ? 7.3 + 12.31 * (x / 18) ** 2 : 5.08 + 14.53 * ((44 - a) / 26) ** 2
    }
    for (const s of sides) {
      const z = s * 2.22
      for (let x = -44; x < 44; x++) {
        rope([x, height(x), z], [x + 1, height(x + 1), z], 0.185, steel, 'solid', 8)
        if (x % 2 === 0 && Math.abs(x) < 40)
          ball(x, height(x) + 0.096, z, 0.127, 0.134, 0.132, 0xffd498, 0, 0, 0, 'light')
        if (Math.abs(x) !== 18 && Math.abs(x) < 41) {
          let h = height(x),
            low = grade(x)
          box(x, (h + low) / 2, z, 0.049, h - low, 0.049, shade, 0, 0, 0, 'detail')
        }
      }
    }
    for (const x of [-39, -35, 35, 39]) {
      for (const z of sides) box(x, 2, z * 1.58, 0.83, 4, 0.72, steel)
      box(x, 3.89, 0, 0.96, 0.48, 4.35, steel)
      box(x, 0.37, 0, 1.42, 0.78, 4.96, 0x997d68)
    }
    // Southern approach through a stand of Monterey cypress.
    for (const s of sides) {
      box(s * 44, 2.35, 0, 4, 4.7, 6.8, 0xc19771)
      box(s * 44, 4, 0, 5, 1.2, 4.9, 0x637639)
      box(s * 45, 4.74, 0, 6, 0.19, 4.06, 0x636466)
    }
  })
}

export function headland(x, z, rx, rz, h, n, colors, density = 0, fluff = 0) {
  // Irregular rings produce a continuous faceted grassy surface over a rock skirt.
  let rings = []
  const factors = Array.from({ length: n }, () => r(0.89, 1.1))
  for (let k = 0; k < 5; k++) {
    const ring = []
    for (let i = 0; i < n; i++) {
      let a = (i * 2 * pi) / n,
        f = factors[i] * [1, 0.9, 0.81, 0.53, 0.26][k],
        b = [-0.68, h * 0.23, h * 0.48, h * 0.79, h * 0.98][k] * (k ? r(0.88, 1.09) : 1)
      let p = [x + rx * f * cos(a) + rx * k * 0.019, b, z + rz * f * sin(a)]
      ring.push(p)
      if (k === 0 && (density > 0 || fluff)) rocks(p[0], p[2], r(0.8, 2.4))
      if (k === 0 && fluff) box(p[0], 0.026, p[2], r(0.8, 3.1), 0.02, 0.16, 0xcbeee0, a - pi / 2, 0, 0, 'detail')
      if (k > 1 && r() < density) {
        let hh = r(1.25, 3.15)
        tree(p[0], p[1] - 0.19, p[2], hh, r() < 0.75 ? 1 : 0)
      }
    }
    if (k)
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n,
          prev = rings[k - 1]
        const palette = k === 1 ? colors[0] : colors[1]
        tri(prev[i], ring[i], prev[j], choose(palette))
        tri(ring[i], ring[j], prev[j], choose(palette))
      }
    rings.push(ring)
  }
  for (let i = 0; i < n; i++) tri(rings[4][i], [x, h, z], rings[4][(i + 1) % n], choose(colors[1]))
}
export const bluff = [
  [0xb28158, 0x997454, 0xb79775],
  [0x8aa641, 0x78983a, 0x9eaf42, 0xa8b24f],
]
export function marin() {
  for (let i = 0; i < 27; i++) {
    let a = i * 0.24
    const w = r(15, 32)
    headland(120 * cos(a), 119 * sin(a), w, w * 0.9, r(9, 24), 12, [
      [0x6a9394],
      [0x659394, 0xa3b79e, 0x87a991, 0x609991],
    ])
  }
  for (let i = 0; i < 13; i++) {
    headland(
      -76 + i * 13,
      r(-69, -57),
      r(12, 21),
      r(10, 19),
      r(6, 14),
      14,
      [[0x8a9382], [0x678e69, 0xa5ae69, 0x749866, 0x91a569]],
      0.3,
    )
  }
  for (const [x, z, a, b, h] of [
    [24, -48, 16, 14, 8],
    [10, -49, 14, 12, 7],
    [32, -43, 15, 11, 6],
    [16, -43, 10, 10, 5.6],
    [57, -46, 14, 10, 5],
    [-61, 15, 19, 17, 8],
    [-51, 15, 14, 11, 5.5],
    [-44, 20, 12, 8, 4.2],
    [-62, 30, 17, 18, 7.5],
  ]) {
    headland(x, z, a, b, h, 23, bluff, 0.68, 1)
  }
}
