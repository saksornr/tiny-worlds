import { PI, TAU, sin, cos, abs, mix, space, rand, pick, shade, v } from './geometry.js'

const cinnabar = 0xcd3825,
  red = 0xa5251b,
  plum = 0x702922,
  teak = 0x693d30,
  gold = 0xffbf53,
  brass = 0xd79032,
  jade = 0x32716b,
  tile = 0x234954,
  dark = 0x122e38,
  ivory = 0xffe5b2,
  granite = 0xb2a999
export const lights = []
export function lantern(b, x, y, z, s = 1, round = true) {
  const pt = v(x, y, z).applyMatrix4(b.frame)
  lights.push([pt.x, pt.y, pt.z, s * b.frame.getMaxScaleOnAxis()])
  b.local(x, y, z, 0, s, () => {
    b.rod([0, 0.18, 0], [0, 0.47, 0], 0.013, teak)
    b.glow = 1.24
    if (round) {
      b.ball(0, 0, 0, 0.183, 0.216, 0.183, 0xf3390d, 12)
      for (let k = -2; k <= 2; k++)
        b.cyl(
          0,
          k * 0.062,
          0,
          0.185 * Math.sqrt(1 - (k * 0.29) ** 2),
          0.185 * Math.sqrt(1 - (k * 0.29) ** 2),
          0.012,
          0xff7324,
          12,
        )
    } else b.cyl(0, 0, 0, 0.15, 0.15, 0.42, 0xffca70, 6)
    b.glow = 0
    for (const i of [-1, 1]) {
      b.cyl(0, 0.206 * i, 0, 0.109, 0.109, 0.063, teak)
      b.cyl(0, 0.179 * i, 0, 0.129, 0.129, 0.027, gold)
    }
    b.ball(0, -0.269, 0, 0.048, 0.06, 0.048, gold)
    b.cyl(0, -0.39, 0, 0.029, 0.049, 0.19, cinnabar, 6)
  })
}
export function lamp(b, x, y, z, s = 1) {
  b.local(x, y, z, 0, s, () => {
    b.cyl(0, 0.06, 0, 0.236, 0.278, 0.12, granite, 6)
    b.cyl(0, 0.34, 0, 0.102, 0.125, 0.52, granite, 6)
    b.cyl(0, 0.62, 0, 0.237, 0.13, 0.105, granite, 6)
    b.cyl(0, 0.695, 0, 0.24, 0.24, 0.05, 0x716b59, 6)
    lantern(b, 0, 0.91, 0, 0.92, false)
    for (let i = 0; i < 6; i++)
      b.cyl(0.16 * cos((i * PI) / 3), 0.91, 0.16 * sin((i * PI) / 3), 0.024, 0.024, 0.42, teak, 5)
    b.cyl(0, 1.17, 0, 0.065, 0.357, 0.21, 0x565850, 6)
    b.ball(0, 1.32, 0, 0.064, 0.101, 0.064, granite)
  })
}
export function lightPost(b, x, y, z, rot = 0, s = 1) {
  b.local(x, y, z, rot, s, () => {
    b.cyl(0, 0.15, 0, 0.113, 0.152, 0.3, 0x88847b, 6)
    b.cyl(0, 0.99, 0, 0.046, 0.07, 1.7, teak, 8)
    b.cyl(0, 1.83, 0, 0.067, 0.068, 0.092, brass)
    b.box(0.19, 1.698, 0, 0.82, 0.065, 0.073, plum)
    b.rod([0, 1.315, 0], [0.34, 1.69, 0], 0.031, plum)
    lantern(b, 0.493, 1.31, 0, 0.9)
  })
}
function railing(b, len, div, r = 0.48) {
  const lower = r * 0.24
  for (const [y, h, c] of [
    [lower, 0.079, red],
    [r * 0.83, 0.045, red],
    [r, 0.074, cinnabar],
    [r + 0.043, 0.019, gold],
  ])
    b.box(0, y, 0, len, h, 0.067, c)
  for (let i = 0; i <= div; i++) {
    const x = len * (i / div - 0.5)
    b.box(x, r * 0.56, 0, 0.087, r * 1.14, 0.089, red)
    b.box(x, r * 1.1, 0, 0.102, 0.047, 0.104, gold)
    b.ball(x, r * 1.2, 0, 0.049, 0.063, 0.049, brass)
    if (i < div)
      for (let k = 1; k < 4; k++)
        b.box(x + (len * k) / (div * 4), r * 0.55, 0, 0.032, r * 0.61, 0.035, cinnabar)
  }
}
// Each roof sector narrows towards its ridge. The ogee rises most at the
// outer corners. Ribs, fascia and hip ornaments follow the same surface.
function roof(b, R, h, n, opening) {
  const A = PI / n,
    S = R * Math.tan(A),
    lift = 0.225 * R
  for (let face = 0; face < n; face++)
    b.local(0, 0, 0, (face * TAU) / n, 1, () => {
      const point = (u, t, dy = 0) => [
        (u * 2 - 1) * S * mix(1, opening, t),
        h * (0.34 * t + 0.66 * t * t) + lift * abs(2 * u - 1) ** 3 * (1 - t) ** 1.5 + dy,
        R * mix(1, opening, t),
      ]
      b.surface(26, 9, point, tile)
      b.surface(16, 4, (u, t) => point(u, t, -0.115), plum, true)
      b.surface(28, 1, (u, t) => point(u, 0, -0.14 + t * 0.14), teak)
      const ribs = Math.ceil((2 * S) / 0.147)
      for (let i = 0; i <= ribs; i++) {
        const u = i / ribs,
          r = R * 0.012 + 0.006
        b.path(
          space(6, (t) => point(u, t, 0.022)),
          r,
          pick([0x35616a, 0x3b626a, 0x325965, 0x48717a]),
          5,
        )
        b.ball(...point(u, 0, 0.007), r * 1.23, r * 1.23, r * 1.23, 0x56767a, 6)
        if (i % 2 === 0)
          b.path(
            space(3, (t) => point(u, t * 0.52, -0.136)),
            0.038,
            red,
            5,
          )
      }
      for (const [dy, c, r] of [
        [-0.033, dark, 0.052],
        [-0.107, brass, 0.024],
        [-0.156, red, 0.036],
      ]) {
        b.path(
          space(22, (t) => point(t, 0, dy)),
          r,
          c,
        )
      }
      b.path(
        space(11, (t) => point(1, t, 0.063)),
        0.086,
        dark,
      )
      b.path(
        space(12, (t) => point(1, t, 0.142)),
        0.032,
        brass,
      )
      b.local(S, lift, R, A, 1, () => {
        const horn = [
          [0, 0.075, -0.22],
          [0, 0.105, 0],
          [0, 0.247, 0.18],
          [0, 0.445, 0.258],
        ]
        for (let j = 0; j < 3; j++) b.rod(horn[j], horn[j + 1], 0.095 - 0.02 * j, dark, 0.069 - 0.024 * j)
        b.ball(0, 0.438, 0.25, 0.052, 0.063, 0.052, gold)
        b.cyl(0, -0.2, 0, 0.014, 0.014, 0.25, brass)
        b.cyl(0, -0.36, 0, 0.044, 0.077, 0.117, gold, 8)
        b.ball(0, -0.459, 0, 0.026, 0.046, 0.026, brass)
      })
    })
  const r = (opening * R) / Math.cos(A)
  b.cyl(0, h, 0, r + 0.048, r + 0.104, 0.123, dark, n, A)
  b.cyl(0, h + 0.066, 0, r + 0.032, r + 0.043, 0.049, brass, n, A)
}
function finial(b, y, s = 1) {
  b.local(0, y, 0, 0, s, () => {
    b.cyl(0, 0.132, 0, 0.109, 0.25, 0.21, dark, 8)
    b.cyl(0, 0.475, 0, 0.019, 0.076, 0.65, brass)
    for (let i = 0; i < 3; i++)
      b.ball(0, 0.26 + 0.139 * i, 0, 0.143 - i * 0.031, 0.083, 0.143 - i * 0.031, gold)
    b.ball(0, 0.815, 0, 0.052, 0.089, 0.052, gold)
  })
}
function story(b, R, H, n, enclosed, level, top) {
  const A = PI / n,
    bay = R * 0.705,
    wall = R * 0.51,
    span = bay * Math.tan(A)
  b.cyl(0, 0, 0, (bay + 0.198) / cos(A), (bay + 0.167) / cos(A), 0.178, teak, n, A)
  b.cyl(0, -0.086, 0, (bay + 0.17) / cos(A), (bay + 0.136) / cos(A), 0.065, jade, n, A)
  for (let i = 0; i < n; i++)
    b.local(0, 0, 0, (i * TAU) / n, 1, () => {
      if (enclosed) {
        const w = wall * Math.tan(A)
        b.box(0, H * 0.49, wall, 2 * w, H, 0.09, plum)
        for (let k = 0; k < 4; k++)
          b.local((k - 1.5) * w * 0.5, 0, wall + 0.051, 0, 1, () => {
            const d = 0.45 * w
            b.glow = 0.82
            b.box(0, H * 0.514, 0, d, H * 0.622, 0.032, 0xffce80)
            b.glow = 0
            for (let j = -1; j <= 1; j++) b.box(j * d * 0.25, H * 0.51, 0.032, 0.022, H * 0.641, 0.033, red)
            for (const j of [0.21, 0.32, 0.69, 0.8]) b.box(0, H * j, 0.032, d, 0.03, 0.04, plum)
            b.box(d * 0.56, H * 0.505, 0.02, 0.053, H * 0.91, 0.066, cinnabar)
            b.box(0, 0.23, 0.041, d * 0.81, 0.185, 0.063, red)
            b.box(0, 0.234, 0.078, d * 0.66, 0.101, 0.01, plum)
          })
        b.box(0, H * 0.87, wall + 0.09, w * 2, 0.12, 0.1, brass)
      }
      const col = (x) => {
        b.cyl(x, H * 0.5, bay, (0.077 * R) / 2, (0.088 * R) / 2, H, red)
        for (const y of [0.152, 0.28, H - 0.385, H - 0.172])
          b.cyl(x, y, bay, 0.125, 0.125, 0.052, y === 0.152 ? teak : gold)
        for (let j = 0; j < 3; j++) {
          b.box(
            x,
            H - 0.34 + 0.093 * j,
            bay + 0.082 * j,
            0.24 + 0.215 * j,
            0.076,
            0.26,
            j === 1 ? jade : cinnabar,
          )
          b.box(
            x,
            H - 0.3 + 0.093 * j,
            bay + 0.115 * j,
            0.128,
            0.064,
            0.32 + 0.174 * j,
            j === 1 ? ivory : red,
          )
        }
      }
      col(span)
      if (enclosed && R > 1.95) {
        col(-span * 0.48)
        col(span * 0.48)
      }
      b.box(0, H - 0.11, bay, span * 2.19, 0.21, 0.21, red)
      b.box(0, H - 0.23, bay, span * 2.03, 0.135, 0.14, jade)
      for (let j = -5; j <= 5; j++)
        b.box(j * span * 0.167, H - 0.23, bay + 0.077, 0.069, 0.072, 0.032, gold, [0, 0, 0.785])
      b.box(0, H - 0.328, bay, span * 2.04, 0.041, 0.15, brass)
      if (!level && i % 2 === 0) {
        const len = span * 0.66
        for (const j of [-1, 1])
          b.local(j * (span - len / 2), 0.095, bay + 0.12, 0, 1, () => railing(b, len, 2))
      } else b.local(0, 0.095, bay + 0.13, 0, 1, () => railing(b, 2 * span + 0.18, n === 4 ? 5 : 3))
      if (((!level || level === 1 || i % 2 === 0) && n === 4) || n === 6) {
        const count = n === 6 ? 1 : 2
        for (let j = 0; j < count; j++)
          lantern(b, (2 * j - 1) * span * 0.756, H - 0.63, bay + 0.215, level ? 0.89 : 1.1)
      }
    })
  const roofHeight = top ? R * 0.71 : R * 0.465
  b.local(0, H, 0, 0, 1, () => roof(b, R, roofHeight, n, top ? 0.074 : 0.388))
  if (top) finial(b, H + roofHeight, n === 4 ? 1 : 0.78)
}
export function palace(b) {
  b.local(-0.55, 1.21, -4.12, -0.305, 1, () => {
    for (let k = 0; k < 3; k++) {
      const w = 5.42 - k * 0.25
      b.box(0, k * 0.18, 0, w, 0.234, w, granite)
      b.box(0, k * 0.18 + 0.099, 0, w + 0.033, 0.063, w + 0.033, 0xe1d5b9)
    }
    for (let i = 0; i < 5; i++) b.box(0, 0.43 - 0.113 * i, 2.55 + 0.184 * i, 1.86, 0.133, 0.355, 0xcbbd9f)
    b.local(0, 0.57, 0, 0, 1, () => story(b, 2.88, 2.16, 4, true, 0, false))
    b.local(0, 3.72, 0, 0, 1, () => story(b, 2.27, 1.7, 4, true, 1, false))
    b.local(0, 6.17, 0, 0, 1, () => story(b, 1.874, 1.52, 4, true, 2, true))
  })
}
export function openPavilion(b) {
  b.local(-8.38, 0.96, -0.35, 0.08, 1, () => {
    for (let j = 0; j < 10; j++) {
      const t = (j * TAU) / 10
      b.cyl(2.012 * sin(t), -0.64, 2.012 * cos(t), 0.116, 0.15, 1.33, teak, 8)
    }
    b.cyl(0, -0.17, 0, 2.245, 2.19, 0.23, plum, 12)
    b.cyl(0, -0.052, 0, 2.27, 2.27, 0.084, 0xd59a5e, 12)
    story(b, 2.31, 2.22, 6, false, 0, true)
    b.cyl(0, 0.33, 0, 0.157, 0.228, 0.469, teak)
    b.cyl(0, 0.59, 0, 0.457, 0.46, 0.079, 0x9b5234, 12)
    b.ball(0, 0.723, 0, 0.114, 0.108, 0.114, jade)
    for (const i of [-1, 1]) b.cyl(i * 0.26, 0.674, 0.04, 0.065, 0.044, 0.096, ivory)
  })
}
// A bridge in its own coordinates, with a matching walking surface.
export function bridge(b, p0, p1, h, rise, w, stone = false) {
  const dx = p1[0] - p0[0],
    dz = p1[1] - p0[1],
    L = Math.hypot(dx, dz),
    rot = -Math.atan2(dz, dx)
  const y = (t) => h + rise * 4 * t * (1 - t),
    point = (t, z = 0, o = 0) => [L * t, y(t) + o, z]
  const N = stone ? 22 : 36,
    bal = stone ? 8 : 12,
    main = stone ? 0xe9d9b8 : cinnabar,
    base = stone ? 0xbfb49e : red
  b.local(p0[0], 0, p0[1], rot, 1, () => {
    for (let i = 0; i < N; i++) {
      const t = (i + 0.5) / N,
        a = Math.atan((4 * rise * (1 - 2 * t)) / L),
        len = L / N / cos(a)
      b.box(...point(t, 0, -0.144), len + 0.016, 0.229, w, base, [0, 0, a])
      b.box(
        ...point(t, 0, -0.021),
        len * 0.982,
        0.07,
        w + 0.078,
        shade(stone ? 0xd6c7ab : 0xbb643a, rand(0.9, 1.1)),
        [0, 0, a],
      )
      if (stone)
        for (const j of [-1, 1])
          b.box(...point(t, j * w * 0.49, -0.3), len * 0.98, 0.399, 0.238, shade(base, rand(0.82, 1.07)), [
            0,
            0,
            a,
          ])
    }
    for (const j of [-1, 1]) {
      const z = j * w * 0.481
      for (const [off, r, c] of [
        [-0.26, 0.08, base],
        [-0.056, 0.046, stone ? main : brass],
        [0.165, 0.031, base],
        [0.504, 0.037, base],
        [0.631, 0.056, main],
      ]) {
        b.path(
          space(N, (t) => point(t, z, off)),
          r,
          c,
          8,
        )
      }
      for (let i = 0; i <= bal; i++) {
        const t = i / bal
        b.box(...point(t, z, 0.348), 0.121, 0.79, 0.125, base)
        b.box(...point(t, z, 0.709), 0.155, 0.055, 0.155, main)
        b.ball(...point(t, z, 0.82), 0.089, 0.104, 0.089, stone ? main : gold)
        if (i < bal)
          for (let k = 1; k <= 3; k++) b.box(...point(t + k / bal / 4, z, 0.307), 0.042, 0.576, 0.043, main)
      }
      if (!stone) for (const t of [0.02, 0.98]) lightPost(b, ...point(t, z), (j * PI) / 2, 0.94)
      for (const t of [0.047, 0.953]) {
        b.cyl(...point(t, z, -1.16), 0.142, 0.17, 1.96, base, 8)
        b.cyl(...point(t, z, -0.458), 0.17, 0.18, 0.091, stone ? main : brass, 8)
      }
    }
  })
  return (t, z = 0) => v(p0[0] + dx * t - (dz * z) / L, y(t) + 0.022, p0[1] + dz * t + (dx * z) / L)
}
export function moonGate(b, x, y, z) {
  b.local(x, y, z, -0.87, 1, () => {
    for (const s of [-1, 1]) b.box(s * 1.89, 1.18, 0, 1.68, 2.36, 0.235, 0xffefd2)
    for (const s of [-1, 1]) {
      for (const half of [-1, 1])
        b.surface(
          60,
          1,
          (u, t) => {
            const x = (2 * u - 1) * 1.052,
              y = 0.94 + half * Math.sqrt(Math.max(0, 1.036 ** 2 - x * x))
            return [x, mix(Math.max(0, y), half === 1 ? 2.36 : 0.002, t), s * 0.1175]
          },
          0xffefd2,
          half * s < 0,
        )
      b.box(1.889 * s, 0.126, 0, 1.679, 0.261, 0.304, 0x8b8a79)
    }
    b.box(0, 2.34, 0, 5.6, 0.087, 0.418, plum)
    b.path(
      space(60, (t) => [1.036 * cos(t * TAU), 0.94 + 1.036 * sin(TAU * t), 0.015]),
      0.129,
      0x526262,
      10,
    )
    for (let i = -20; i <= 20; i++) {
      let t = i / 20,
        h = 2.39 + 0.27 * t ** 6
      b.box(i * 0.136, h - (h - 2.39) / 2, 0, 0.15, 0.125 + (h - 2.39), 0.56, dark)
      b.rod([i * 0.136, h + 0.169, 0], [i * 0.136, h, 0.324], 0.057, tile)
      b.rod([i * 0.136, h + 0.169, 0], [i * 0.136, h, -0.324], 0.057, tile)
    }
    for (const s of [-1, 1]) lantern(b, s * 1.459, 1.962, 0.336, 0.96)
  })
}
