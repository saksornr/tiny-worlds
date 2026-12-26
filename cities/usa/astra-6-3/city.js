import { at, box, cyl, beam, ball, shape, quad, rope, r, choose, pi, sides, cos, sin, mix, clamp, sign } from './kit.js'
import { tree, shrubs, lamp, bench, umbrella, iron, white, wood, brass, rocks } from './garden.js'
import { coit, office, rowhouse, transamerica, salesforce } from './architecture.js'
export const yaw = 0.54
export const grid = (fn) => at(0, 0, 16, yaw, fn)
export const cityPoint = (u, y, v) => [cos(yaw) * u + sin(yaw) * v, y, 16 - sin(yaw) * u + cos(yaw) * v]
const cement = 0xe0caa8,
  road = 0x60696a,
  stripe = 0xffde85,
  park = 0x99b952
const coast = (u) => (u <= -48 ? -21 : u < -12 ? -9 : u <= 24 ? 3 : u <= 36 ? -9 : -21)
function level(i, j) {
  const u = i * 12 + 6,
    v = j * 12 + 3
  // Low quay and abrupt climbs up the western hills.
  let base = j <= -1 ? 0.83 : 0.84
  if (j >= 0 && u <= -30) base += u === -30 ? 1.34 : 1.03
  if (u < -42 && j < 0) base += 1.6
  if (j > 0) {
    const heights = [
      [2.3, 2.8, 4.75, 4.1, 2.85, 1.25, 0.37],
      [3.2, 4.55, 6, 5.25, 4.4, 2.64, 1.15],
      [2, 3.5, 5.25, 4.68, 4.1, 3.22, 2.1],
      [1.4, 2, 3.4, 3.8, 3, 3.98, 2.6],
    ]
    base += heights[Math.min(3, j - 1)][clamp(i + 4, 0, 6)] * (u > 30 ? 0.24 : 1)
  }
  return base
}
export function height(u, v) {
  const i = Math.floor((u - 6) / 12),
    j = Math.floor((v - 3) / 12)
  const a = clamp((u - i * 12 - 7.5) / 9),
    b = clamp((v - j * 12 - 4.5) / 9)
  return mix(mix(level(i, j), level(i + 1, j), a), mix(level(i, j + 1), level(i + 1, j + 1), a), b)
}
function patch(x, z, w, d, col, offset = 0, wall = false) {
  const points = [
    [-1, -1],
    [-1, 1],
    [1, 1],
    [1, -1],
  ].map(([i, j]) => {
    const u = x + i * w * 0.5,
      v = z + j * d * 0.5
    return [u, height(u, v) + offset, v]
  })
  if (wall && w > 7 && d > 7) {
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 4; j++) {
        patch(x + ((i - 1.5) * w) / 4, z + ((j - 1.5) * d) / 4, w / 4, d / 4, col, offset)
      }
  } else quad(...points, col)
  if (wall)
    for (let i = 0; i < 4; i++) {
      const [a, b, c] = points[i],
        [d, e, f] = points[(i + 1) % 4]
      quad([a, b, c], [d, e, f], [d, -0.6, f], [a, -0.6, c], wall === true ? 0xb9a890 : wall)
    }
}
const avenues = new Set(),
  nodes = new Set()
export const walks = []
export function walk(x, z, X, Z, count, h = 0.117) {
  for (let i = 0; i < count; i++)
    walks.push({ x, z, X, Z, offset: h, phase: (i + r(0.12, 0.9)) / count, speed: r(0.37, 0.62) })
}
function street(u, v, axis) {
  const key = [u, v, axis].join(',')
  if (avenues.has(key)) return
  avenues.add(key)
  const x = axis === 0 ? 1 : 0,
    z = 1 - x
  const part = (t, k, l, w, c, h = 0, b = false) =>
    patch(u + x * t + z * k, v + z * t + x * k, x ? l : w, x ? w : l, c, h, b)
  part(0, 0, 9, 3, road, 0, true)
  for (const side of sides) {
    part(0, side * 1.895, 9, 0.792, cement, 0.11, true)
    part(0, side * 1.457, 9, 0.06, 0xffedc9, 0.013)
    part(0, side * 0.053, 9, 0.046, stripe, 0.014)
    for (let i = 0; i < 5; i++) part(side * (4.19 - i * 0.238), 0, 0.119, 2.58, 0xfff4da, 0.021)
    const X = u + x * side * 3.17 + z * side * 1.75,
      Z = v + z * side * 3.17 + x * side * 1.75
    lamp(X, height(X, Z) + 0.111, Z)
    if (r() < 0.58)
      walk(
        u - 4.65 * x + z * side * 2.151,
        v - 4.65 * z + x * side * 2.151,
        u + 4.65 * x + z * side * 2.151,
        v + 4.65 * z + x * side * 2.151,
        Math.floor(r(1, 4)),
      )
    const k = side * 1.865
    if (r() < 0.78) {
      const tx = (u === 12 && v === 27 && side < 0 ? u - 2.49 : u) + z * k,
        tz = u === -18 && v === -3 && side > 0 ? -6.22 : v + x * k
      tree(tx, height(tx, tz) + 0.11, tz, r(1.41, 2.18), v < 3 || (v === 3 && u > 0) ? 3 : choose([0, 0, 0, 2]))
    }
    if (r() < 0.28)
      bench(
        u + x * 1.96 + z * k,
        height(u + x * 1.96 + z * k, v + z * 1.96 + x * k) + 0.11,
        v + z * 1.96 + x * k,
        (axis * pi) / 2 + (side > 0 ? pi : 0),
      )
  }
}
function node(u, v) {
  if (nodes.has(u + ',' + v)) return
  nodes.add(u + ',' + v)
  patch(u, v, 3, 3, road, 0, true)
  if (v === 3 || v === 27 || r() < 0.25) {
    for (const side of sides) {
      const x = u + side * 1.626,
        z = v + side * 1.585,
        y = height(x, z)
      cyl(x, y + 0.771, z, 0.038, 1.42, iron, 6)
      box(x, y + 1.266, z, 0.165, 0.43, 0.17, iron)
      for (let i = -1; i <= 1; i++)
        ball(
          x,
          y + 1.266 + i * 0.114,
          z + 0.085,
          0.097,
          0.095,
          0.074,
          i === side ? 0xe24229 : 0x29af77,
          0,
          0,
          0,
          'light',
        )
      box(x, y + 1.58, z, 0.57, 0.135, 0.054, 0x237357)
    }
  }
}
function blocks() {
  for (let u = -72; u <= 72; u += 12) {
    for (let v = coast(u) + 6; v <= 69; v += 12) {
      if ((u > 48 && v > 45) || (u < -48 && v > 45)) continue
      for (const side of sides) {
        street(u, v + 6 * side, 0)
        street(u + 6 * side, v, 1)
        for (const a of sides) node(u + 6 * side, v + 6 * a)
      }
      const h = (x, z) => height(u + x, v + z) + 0.116
      const fill = (x, z, w, d, c) => patch(u + x, v + z, w, d, c, 0.112, true)
      fill(0, 0, 7.44, 7.44, u === -24 && v === 9 ? 0x8bb153 : cement)
      at(u, 0, v, 0, () => {
        if (u === -24 && v === -3) {
          // Telegraph Hill, layered garden terraces and cypresses.
          cyl(0, 2.117, 0, 3.96, 2.6, 0xb5986b, 12, 0.85)
          cyl(0, 3.55, 0, 3.54, 0.426, 0x95b44c, 12)
          cyl(0, 4.22, 0, 2.946, 1.193, 0x8f9c49, 12, 0.83)
          at(0, 4.853, 0, 0, coit)
          for (let i = 0; i < 19; i++) {
            const a = i * 2.4
            tree(3.14 * sin(a), 3.44, 3.14 * cos(a), r(1.32, 2.72), choose([2, 0, 2]))
          }
          return
        }
        if (u === -24 && v === 9) {
          lombard(h)
          return
        }
        if (u === 12 && v === 21) {
          chinatown(h)
          return
        }
        if (u === 36 && v === -3) {
          at(0, h(0, 0), 0, 0, transamerica)
          return
        }
        if (u === 48 && v === -3) {
          at(0, h(0, 0), 0, 0, salesforce)
          return
        }
        if (
          (u === -36 && v === -3) ||
          ((v > 50 || Math.abs(u) >= 60) && r() < 0.42) ||
          (u === -12 && v === 33) ||
          (u === 24 && v === 9)
        ) {
          parkBlock(h, u === -12 && v === 33)
          return
        }
        const fancy = (v === 21 && u >= -36 && u <= 0) || (u === -24 && v === 33)
        const highrise = (u >= 24 && u <= 60 && v <= 21) || (u === 12 && v === 9)
        const distant = v > 45 || u < -48 || u > 60
        if (highrise) {
          const tall = v <= 9 && u >= 36
          const buildings =
            r() < 0.55
              ? [
                  [-1.52, 0, 3.57, 6.14],
                  [1.885, -1.85, 2.913, 3.118],
                  [1.885, 1.67, 2.96, 3.29],
                ]
              : [
                  [-1.85, -1.71, 3.12, 3.16],
                  [1.62, -1.774, 3.395, 3.1],
                  [-0.095, 1.67, 6.33, 3.15],
                ]
          for (const [x, z, w, d] of buildings) {
            let H = tall ? r(6.2, 14.68) : r(3.59, 7.79)
            if (v === -15) H *= 0.717
            at(x, h(x, z), z, 0, () => office(w, d, H, choose([0, 0, 1, 2])))
          }
        } else if (distant) {
          for (const s of sides) {
            let H = r(1, 3.33),
              y = h(s * 1.67, 0)
            box(s * 1.69, y + H / 2, 0, 3, H, 5.77, choose([0xfac287, 0xffd4a2, 0xbc9b7b, 0xd1ae8b]))
            box(s * 1.69, y + H, 0, 3.2, 0.22, 6.07, 0xbf694d)
          }
          for (let i = 0; i < 4; i++) {
            const x = r(-3, 3),
              z = choose(sides) * 3.33
            tree(x, h(x, z), z, r(1.58, 2.53), i % 2)
          }
        } else {
          // Terraced rows, with narrow passages behind.
          const colors = [0xfaad85, 0xffdd8d, 0x75b8a7, 0x8baccf, 0xe29788, 0xffcd76, 0xb899ae, 0x8bc6bc, 0xa4c970]
          const shop = v === 9 || u >= 12 || r() < 0.33
          for (const s of sides) {
            const n = fancy || !shop || r() > 0.63 ? 3 : 2
            for (let i = 0; i < n; i++) {
              const w = 7.19 / n
              const x = (i - (n - 1) / 2) * w,
                z = s * 1.69
              const y = h(x, z + s * 1.291)
              const fancyFacade = (fancy && s === 1) || ((u === -36 || u === -12) && r() < 0.347)
              const col = fancyFacade ? colors[(i + 3 * (u / 12 + 3)) % 9] : undefined
              const floors = fancyFacade ? 3 : choose([2, 2, 3])
              at(x, y, z, s > 0 ? 0 : pi, () =>
                rowhouse(w - 0.085, 2.61, floors * r(1.083, 1.24), col, fancyFacade, !fancyFacade && shop, 1.25),
              )
            }
          }
        }
      })
    }
  }
}
function parkBlock(h, green) {
  const n = green ? 7 : 15
  for (let i = -3; i <= 3; i++)
    for (let j = -3; j <= 3; j++) {
      const a = i - 0.5,
        b = i + 0.5,
        c = j - 0.5,
        d = j + 0.5
      quad([a, h(a, c) + 0.035, c], [a, h(a, d) + 0.035, d], [b, h(b, d) + 0.035, d], [b, h(b, c) + 0.035, c], park)
    }
  for (let i = 0; i < n; i++) {
    const a = r(-pi, pi),
      x = 3.12 * sin(a),
      z = 3.12 * cos(a)
    tree(x, h(x, z), z, r(1.84, 3.27), choose([0, 2, 0, 0, 1]))
  }
  for (let i = 0; i < 12; i++) {
    let x = r(-3.15, 3.15),
      z = r(-3.1, 3.1)
    shrubs(x, h(x, z), z, r(0.51, 1.19))
  }
  const y = h(0, 0)
  if (!green) {
    cyl(0, y + 0.093, 0, 1.52, 0.275, 0xdbc299, 14)
    cyl(0, y + 0.244, 0, 1.388, 0.038, 0x60c4c4, 14)
    cyl(0, y + 0.62, 0, 0.27, 0.76, 0xf3dab6, 9, 0.63)
    cyl(0, y + 1, 0, 0.434, 0.14, white, 10, 1.24)
    ball(0, y + 1.225, 0, 0.36, 0.53, 0.36, 0x87dccc)
  } else {
    for (const s of sides) {
      box(s * 1.192, h(s * 1.192, 0) + 0.075, 0, 1.31, 0.034, 1.43, s < 0 ? 0xed6e58 : 0xf3bc46, 0.41)
      umbrella(s * 1.192, h(s * 1.192, 0) + 0.066, 0, 1.51, s < 0 ? 0xe65c43 : 0x298789)
    }
  }
  bench(0, h(0, -3.3) + 0.046, -3.3, pi)
}
function lombard(h) {
  const freq = pi / 1.28
  for (let i = 0; i < 56; i++) {
    let z = 7.34 * (i / 56 - 0.5),
      Z = z + 7.34 / 56
    let x = 1.356 * sin(z * freq),
      X = 1.356 * sin(Z * freq)
    for (const s of sides) {
      let a = x + s * 0.754,
        b = X + s * 0.754
      quad([a, h(a, z) + 0.064, z], [b, h(b, Z) + 0.064, Z], [X, h(X, Z) + 0.065, Z], [x, h(x, z) + 0.065, z], 0xb36142)
      beam(a, h(a, z) + 0.09, z, b, h(b, Z) + 0.09, Z, 0.097, white)
      if (i % 2 === 0) {
        const k = mix(a, s * 2.46, r(0.27, 0.78)),
          y = h(k, z)
        shrubs(k, y, z, 0.674)
        if (i % 4 === 0) ball(k, y + 0.36, z, 0.453, 0.29, 0.421, choose([0xf65359, 0xda435a, 0xe889a4]))
      }
    }
  }
  for (let s of sides) {
    for (let i = -1; i <= 1; i++)
      at(s * 2.974, h(s * 2.454, i * 2.41), i * 2.41, (-s * pi) / 2, () =>
        rowhouse(2.196, 1.422, 2.39, undefined, true, false, 1.21),
      )
  }
}
function trolleyLine() {
  for (let x = -54; x < 54; x += 0.5) {
    const H = height(x, 27),
      G = height(x + 0.5, 27)
    for (let side of sides) {
      for (const dz of [-0.253, 0.253])
        beam(
          x,
          H + 0.032,
          27 + 0.682 * side + dz,
          x + 0.5,
          G + 0.032,
          27 + 0.682 * side + dz,
          0.047,
          0xb4b6b1,
          0.046,
          'detail',
        )
      beam(x, H + 0.032, 27 + 0.682 * side, x + 0.5, G + 0.032, 27 + 0.682 * side, 0.056, iron, 0.048, 'detail')
    }
  }
  for (let u = -54; u < 54; u += 6) {
    const v = 28.797,
      y = height(u, v)
    box(u, y + 1.125, v, 0.09, 2.27, 0.09, iron)
    rope([u, y + 2.22, v], [u + 6, height(u + 6, v) + 2.22, v], 0.026, iron, 'detail', 4)
  }
}
export function city() {
  grid(() => {
    blocks()
    trolleyLine()
    for (let i = 0; i < 32; i++) rocks(-20.56, r(-7.99, 0.53), r(0.25, 1.07))
  })
}

// Grant Avenue, with a little lantern-lined pedestrian court behind the gate.
function chinatown(h) {
  const jade = 0x236e60,
    tile = 0x448c6f,
    cinnabar = 0xc73726,
    stone = 0xead4b1
  function lantern(x, y, z) {
    cyl(x, y + 0.189, z, 0.081, 0.073, brass, 8)
    ball(x, y, z, 0.339, 0.381, 0.337, 0xe84225, 0, 0, 0, 'lantern')
    cyl(x, y - 0.191, z, 0.077, 0.081, brass, 8)
    cyl(x, y - 0.287, z, 0.032, 0.131, cinnabar, 6)
  }
  function eaves(x, y, z, w, d) {
    box(x, y, z, w, 0.241, d, cinnabar)
    box(x, y + 0.156, z, w + 0.33, 0.12, d + 0.183, brass)
    shape('roof', x, y + 0.49, z, w + 0.64, 0.733, d + 0.58, jade)
    for (let side of sides) {
      box(x, y + 0.492, z + side * d * 0.316, w * 0.82, 0.144, d * 0.87, tile, 0, side * 0.439)
      box(x + side * w * 0.485, y + 0.377, z, w * 0.215, 0.157, d + 0.569, jade, 0, 0, side * 0.302)
      for (let s of sides) ball(x + side * w * 0.599, y + 0.521, z + s * (d * 0.5 + 0.21), 0.131, 0.256, 0.131, brass)
      beam(x, y + 0.855, z, x + side * w * 0.41, y + 0.923, z, 0.112, jade)
      beam(x + side * w * 0.41, y + 0.923, z, x + side * w * 0.495, y + 1.096, z, 0.112, jade)
    }
  }
  for (const s of sides) {
    for (let j = -1; j <= 0; j++) {
      const x = s * 2.517,
        z = j * 2.804 + 0.818,
        y = h(x, z)
      at(x, y, z, (-s * pi) / 2, () => {
        box(0, 1.622, 0, 2.717, 4.47, 1.823, j === 0 ? 0xfab461 : 0xffdda5)
        for (let floor = 0; floor < 3; floor++) {
          const y = 1.241 * floor
          box(0, y + 0.656, 0.928, 2.34, 0.78, 0.091, 0x324c55, 0, 0, 0, floor === 0 ? 'glow' : 'solid')
          for (let n = -2; n <= 2; n++) box(n * 0.575, y + 0.555, 1, 0.082, 1.16, 0.108, cinnabar)
          box(0, y + 1.145, 1, 2.729, 0.17, 0.68, jade, 0, 0.23)
          if (floor) {
            for (let i = -6; i <= 6; i++) box(i * 0.199, y + 0.305, 1.241, 0.061, 0.394, 0.065, cinnabar)
            box(0, y + 0.517, 1.241, 2.656, 0.07, 0.083, cinnabar)
          }
        }
        for (let dir of sides)
          for (let j = 0; j < 3; j++)
            for (let k of sides) {
              box(k * 0.613, 0.667 + j * 1.22, dir * 1.409, 0.797, 0.782, 0.071, cinnabar)
              box(k * 0.613, 0.667 + j * 1.22, dir * 1.451, 0.655, 0.647, 0.071, 0x405958)
              box(k * 0.613, 0.957 + j * 1.22, dir * 1.514, 0.86, 0.091, 0.189, brass)
            }
        eaves(0, 3.784, 0, 2.616, 1.716)
        sign(j ? 'TEA HOUSE' : 'DIM SUM', 0, 1.349, 1.269, 1.965, 0.383, '#a33225', '#ffe4ac')
      })
    }
    for (let i = 0; i < 3; i++) {
      const x = s * (1.82 + 0.38 * i)
      box(x, h(x, 2.9) + 0.247, 3.039, 0.273, 0.457, 0.25, wood)
      shrubs(x, h(x, 2.9) + 0.484, 3, 0.311, 0x548a43)
    }
    for (const x of [1.24, 2.943]) {
      const X = x * s,
        y = h(X, 2.865)
      box(X, y + 1.278, 2.865, 0.25, 2.87, 0.315, stone)
      box(X, y + 0.292, 2.865, 0.456, 0.683, 0.52, 0xbdb79f)
      box(X, y + 2.369, 2.865, 0.432, 0.4, 0.465, cinnabar)
    }
    const y = h(s * 2.109, 2.865)
    eaves(s * 2.109, y + 2.419, 2.865, 1.61, 0.66)
    lantern(s * 2.09, y + 1.919, 2.942)
    ball(s * 1.4, y + 0.539, 3.318, 0.418, 0.645, 0.567, 0xa99b81)
    ball(s * 1.4, y + 0.793, 3.52, 0.376, 0.357, 0.345, stone)
    walk(12 + s * 0.348, 17.838, 12 + s * 0.348, 24.4, 5)
  }
  const H = h(0, 2.865)
  box(0, H + 2.854, 2.865, 2.792, 0.643, 0.887, cinnabar)
  sign('GRANT  AVE', 0, H + 2.784, 3.317, 1.937, 0.418, '#243f46', '#ffe7a9')
  eaves(0, H + 3.24, 2.865, 3.057, 0.987)
  for (let z = -2.86; z < 2.21; z += 1.486) {
    let prev
    for (let i = -3; i <= 3; i++) {
      const x = i * 0.429,
        y = h(x, z) + 2.367 + 0.055 * i * i
      if (prev) rope(prev, [x, y, z], 0.022, iron, 'detail', 4)
      if (i % 2 === 0) lantern(x, y - 0.223, z)
      prev = [x, y, z]
    }
  }
}
