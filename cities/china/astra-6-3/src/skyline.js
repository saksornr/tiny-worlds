import {
  box,
  glow,
  glass,
  bulb,
  beam,
  rod,
  cyl,
  quad,
  shade,
  slab,
  sign,
  ink,
  metal,
  red,
  rnd,
  pick,
  tint,
  min,
  sin,
  cos,
  pi,
} from './kit.js'
import { quay, hill, tree, shrub } from './land.js'
const cream = 0xffe2ad,
  frame = 0xfdf5dd,
  tile = 0xc57b57
const shades = [0x4c7a85, 0x395562, 0x366970, 0x53919a, 0x47616a, 0x446879]
function apartment(x, y, z, w, d, floors, c, track = false) {
  const pitch = 0.88,
    top = y + floors * pitch
  const n = Math.floor(w / 0.64),
    m = Math.floor(d / 0.74)
  box(c, x, (top + y) / 2, z, w, top - y, d)
  for (let dir of [-1, 1]) {
    const Z = z + dir * (d / 2 + 0.024),
      X = x + dir * (w / 2 + 0.021)
    for (let j = 0; j < floors; j++) {
      const b = y + j * pitch
      const facade = (k, side) => {
        const A = (k + 0.5) / (side ? m : n) - 0.5
        const p = side ? X : x + A * w,
          q = side ? z + A * d : Z
        const win = rnd() < 0.4 ? glass : box
        win(pick(shades), p, b + 0.46, q, side ? 0.054 : 0.436, 0.516, side ? 0.43 : 0.054)
        const ac = rnd() < 0.26
        if (ac)
          box(
            0xc4bdae,
            p + (side ? 0.061 : 0) * dir,
            b + 0.17,
            q + (side ? 0 : 0.062) * dir,
            side ? 0.18 : 0.26,
            0.145,
            side ? 0.26 : 0.18,
          )
        if (!side && (k === 1 || k === n - 2)) {
          box(0xa15336, p, b + 0.235, q + dir * 0.11, 0.73, 0.27, 0.25)
          box(cream, p, b + 0.37, q + dir * 0.11, 0.77, 0.065, 0.31)
          if (rnd() < 0.37) shrub(p, b + 0.39, q + dir * 0.11, 0.265)
        }
      }
      for (let i = 0; i < n; i++) facade(i, false)
      for (let i = 0; i < m; i++) facade(i, true)
      if (j % 3 === 0) box(tint(c, 0.78), x, b, Z, w + 0.11, 0.093, 0.15)
    }
    for (let i = 0; i <= n; i += 3)
      box(frame, x + w * (i / n - 0.5), 0.5 * (top + y), Z, 0.098, top - y, 0.091)
  }
  box(0x796050, x, top, z, w + 0.27, 0.16, d + 0.28)
  box(frame, x, top + 0.13, z, w + 0.35, 0.16, d + 0.36)
  box(0xb6a084, x, top + 0.23, z, w - 0.04, 0.06, d - 0.04)
  box(tint(c, 0.96), x + 0.22, top + 0.51, z - 0.1, w * 0.5, 0.61, d * 0.47)
  box(frame, x + 0.22, top + 0.86, z - 0.1, w * 0.53, 0.105, d * 0.51)
  for (let s of [-1, 1]) {
    cyl(metal, x + s * w * 0.36, top + 0.43, z + 0.5, 0.47, 0.54)
    if (rnd() < 0.86) {
      rod(metal, [x + s * 0.65, top + 0.9, z], [x + s * 0.65, top + 2.2, z], 0.046)
      rod(metal, [x + s * 0.65 - 0.41, top + 1.86, z], [x + s * 0.65 + 0.41, top + 1.86, z], 0.035)
    }
  }
  if (track) {
    box(0x288b75, x, y - 0.29, z, w + 0.07, 0.61, d + 0.24)
    box(0xfff1de, x, y - 0.052, z, w + 0.11, 0.144, d + 0.36)
    sign('李子坝', x, y - 0.32, z + d / 2 + 0.14, 1.63, 0.48, '#086c62', '#fffced', 0, false)
  }
}
function glassTower(x, z, w, d, h, style, lean = 0) {
  const count = Math.floor(h / 0.543)
  const shadeSets = [
    [0x347989, 0x57a5ad, 0x86c8c6],
    [0x467490, 0x74a6b2, 0x99d5da],
    [0x497d83, 0x68a5a2, 0x91c1b7],
    [0x406b7c, 0x618797, 0x99b4b9],
  ]
  const palette = shadeSets[style]
  const at = (t) => x + lean * (t * t - 0.25)
  const breadth = (t) => w * (1 - 0.13 * t * t)
  const face = (t, s, dir) => [at(t) + breadth(t) * s, hill + t * h, z + (dir * d) / 2]
  const lines = Math.floor(w / 0.44)
  for (const dir of [-1, 1]) {
    for (let i = 0; i < count; i++) {
      const a = i / count,
        b = (i + 1) / count,
        Y = hill + (h * (a + b)) / 2
      const [xl, , zf] = face(a, -0.5, dir)
      const c = tint(palette[min(2, Math.floor(a * 3))], rnd(0.85, 1.1))
      box(c, at(a), Y, zf - dir * 0.022, breadth(a), h / count + 0.01, 0.092)
      box(tint(c, 0.79), at(a) + (breadth(a) * dir) / 2, Y, z, 0.066, h / count + 0.01, d)
      for (let j = 0; j < lines; j++) {
        const X = xl + (breadth(a) * (j + 0.5)) / lines
        const window = rnd() < 0.32 ? glass : box
        if (window === glass || rnd() < 0.29)
          window(tint(c, rnd(0.61, 1.21)), X, Y, zf + dir * 0.029, (breadth(a) / lines) * 0.92, 0.36, 0.035)
      }
      if (i % 2) glass(c, at(a) + (breadth(a) * 0.5 + 0.034) * dir, Y, z - 0.39, 0.04, 0.32, 0.74)
      box(tint(c, 0.57), at(a), Y - 0.244, z, breadth(a) + 0.076, 0.05, d + 0.131)
    }
    for (let i = 0; i < 6; i++) {
      const a = i / 6,
        b = (i + 1) / 6
      for (let j = 0; j <= lines; j++) {
        const s = j / lines - 0.5
        const corner = j === 0 || j === lines
        const P = (t) => {
          const [X, Y, Z] = face(t, s, dir)
          return [X, Y, Z + 0.064 * dir]
        }
        beam(corner ? frame : 0xabd1cb, P(a), P(b), corner ? 0.103 : 0.034)
      }
      for (const offset of [-0.32, 0.14, 0.32]) {
        const p = (t) => [at(t) + dir * (breadth(t) / 2 + 0.08), hill + t * h, z + d * offset]
        beam(offset === 0.14 ? 0x739499 : frame, p(a), p(b), 0.076)
      }
    }
  }
  const X = at(1),
    Y = hill + h,
    W = breadth(1)
  box(frame, X, Y, z, W + 0.148, 0.21, d + 0.24)
  box(palette[0], X, Y + 0.168, z, W - 0.08, 0.18, d - 0.02)
  box(0x99b9bc, X, Y + 0.42, z, W * 0.71, 0.48, d * 0.67)
  for (let dir of [-1, 1]) {
    glow(0xffdaa4, X, Y + 0.028, z + dir * (d / 2 + 0.137), W + 0.09, 0.046, 0.043)
    box(frame, X + dir * 0.49 * W, Y + 0.35, z, 0.09, 0.59, d + 0.18)
  }
  if (h > 14) {
    cyl(metal, X, Y + 1.21, z, 0.071, 1.38)
    bulb(red, X, Y + 1.95, z, 0.134)
  }
  shade(x, hill, z, w * 1.9, d * 1.97)
}
function raffles() {
  slab(0xfdf1cc, 5.35, 6.14, -10.82, 15, 0.72, 6.16, 1.25, 0xd6c3a4)
  for (const [x, i] of [
    [0.2, 0],
    [3.58, 1],
    [6.97, 2],
    [10.35, 3],
  ])
    glassTower(x, -9.69, 2.68, 2.45, 11.2, i % 3, (i - 1.5) * 0.42)
  glassTower(2.24, -12.49, 2.72, 2.51, 16, 1, -0.59)
  glassTower(8.19, -12.23, 2.81, 2.54, 15.17, 0, 0.47)
  for (let i = 0; i < 24; i++) {
    const a = (i * pi) / 12,
      b = a + pi / 12
    const p = (x, t) => [x, 17.17 + sin(t) * 1.05, -9.66 + cos(t) * 1.35]
    quad(
      tint(i < 12 ? 0x69bfc3 : 0xb7d7cb, 0.84 + 0.17 * (i % 3)),
      p(-2.06, a),
      p(12.67, a),
      p(12.67, b),
      p(-2.06, b),
    )
    if (i % 2 === 0) beam(0xd4eadf, p(-2.06, a), p(12.67, a), 0.051)
    for (let j = 0; j <= 18; j++) {
      const x = -2.06 + (14.73 * j) / 18
      beam(j % 3 ? 0xe5efdf : 0xfff7eb, p(x, a), p(x, b), j % 3 ? 0.055 : 0.109)
    }
  }
  for (const x of [-2.05, 12.66]) cyl(0x397c87, x, 17.17, -9.66, 2.06, 0.08, 2.64, 0, 0, pi * 0.5)
  glow(0xffca7c, 5.31, 16.67, -8.46, 14.8, 0.097, 0.096)
  for (let i = 0; i < 26; i++) shrub(rnd(-1.76, 12.23), 18.17, -9.76, rnd(0.32, 0.74))
}
export function skyline() {
  raffles()
  glassTower(-5.79, -11.6, 3.62, 3.21, 13.57, 3)
  glassTower(-10, -12.14, 2.77, 2.89, 10.34, 2)
  glassTower(13.84, -11.49, 2.58, 2.89, 8.02, 1)
  apartment(-10.3, hill, -7, 3.5, 3.31, 8, 0xebba87)
  apartment(-14.25, hill, -9.1, 3.33, 3.22, 9, 0xdf8967)
  apartment(-17.54, hill, -6.65, 2.95, 3.62, 5, cream)
  apartment(-15.92, hill, -12.64, 3.54, 2.74, 7, 0xf9cc8b)
  apartment(-6.3, hill, -6.63, 3.44, 2.69, 6, 0xd99573)
  apartment(12.46, hill, -6.77, 3.25, 2.49, 6, cream)
  apartment(-15.61, 7.36, -0.76, 4, 3.78, 6, 0xffcf95, true)
  apartment(-19.53, quay, -0.7, 3.24, 3.04, 4, 0xd66b4b)
  box(0x987354, -15.61, 3.39, -0.76, 4.1, 4.19, 3.81)
  for (let x = -17.46; x < -13.55; x += 0.81) {
    box(cream, x, 3.44, 1.16, 0.21, 4.25, 0.23)
    box(tile, x, 5.86, 1.16, 0.21, 2.27, 0.23)
    box(0x384549, x + 0.31, 2.18, 1.17, 0.61, 1.74, 0.045)
  }
  for (let z of [-2.46, 1.07]) box(cream, -15.6, 6.21, z, 4.28, 2.02, 0.24)
  box(ink, -15.64, 4.38, 1.25, 4.27, 0.69, 0.16)
  sign('轨道交通', -15.6, 4.4, 1.345, 2.1, 0.53, '#255548')
  sign('山茶花', -19.48, 3.17, 0.856, 1.57, 0.48, '#a73f21')
  for (let x = -19.2; x <= 14.7; x += 0.55) {
    if (x > -8.3 && x < 8.4) continue
    shrub(x, hill, -4.22, 0.76)
    if (rnd() > 0.67) tree(x, hill, -4.28, rnd(1.5, 2.47))
  }
  box(0x526164, 2.54, hill + 0.032, -6.41, 15.88, 0.056, 1.92)
  for (let x = -4.76; x < 10.33; x += 1.05) {
    box(0xfbe7a9, x, hill + 0.07, -6.36, 0.52, 0.027, 0.052)
    tree(x, hill, -7.72, rnd(1.2, 2.3), undefined, true)
  }
}
