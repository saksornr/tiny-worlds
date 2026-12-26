import { at, box, cyl, ball, beam, shape, r, choose, sides, tau, pi, sin, cos, stone } from './kit.js'
export const iron = 0x28434a,
  white = 0xfff7db,
  wood = 0xad6341,
  brass = 0xe89e36
const greens = [0x347759, 0x417e4d, 0x71a542, 0x84ac42, 0x90b44a, 0x619d51, 0x4b8540]
export function tree(x, y, z, h = 2, kind = 0) {
  const leaf = choose(greens)
  const trunk = 0x82503b
  if (kind === 1) {
    cyl(x, y + h * 0.24, z, h * 0.054, h * 0.48, trunk, 6, 0.77)
    cyl(x, y + h * 0.55, z, h * 0.24, h * 0.56, choose([0x28645a, 0x205449, 0x307064]), 8, 0.04)
    cyl(x, y + h * 0.765, z, h * 0.19, h * 0.54, choose([0x337960, 0x36795a, 0x50924d]), 8, 0.015)
  } else if (kind === 2) {
    cyl(x, y + h * 0.23, z, h * 0.048, h * 0.46, trunk, 6)
    ball(x, y + h * 0.63, z, h * 0.31, h * 0.87, h * 0.34, choose([0x41774b, 0x306748, 0x578644]), r(0, tau))
  } else if (kind === 3) {
    beam(x, y, z, x + h * 0.056, y + h * 0.91, z, h * 0.065, 0x966744, h * 0.065, 'solid', 6)
    const a0 = r(0, tau)
    for (let i = 0; i < 9; i++) {
      const a = i * 2.4 + a0
      const col = i < 5 ? 0x368354 : 0x6da146
      shape(
        'rock',
        x + h * (0.056 + 0.144 * sin(a)),
        y + h * (i < 5 ? 0.9 : 1),
        z + h * 0.144 * cos(a),
        h * 0.135,
        h * 0.076,
        h * 0.405,
        col,
        a,
        i < 5 ? 0.35 : -0.29,
      )
    }
  } else {
    cyl(x, y + h * 0.26, z, h * 0.058, h * 0.52, trunk, 7, 0.72)
    ball(x, y + h * 0.68, z, h * 0.65, h * 0.75, h * 0.65, leaf, r(0, pi))
    ball(x - h * 0.19, y + h * 0.6, z + h * 0.12, h * 0.46, h * 0.48, h * 0.48, leaf, r(0, pi))
    if (h > 1.9) ball(x + h * 0.22, y + h * 0.66, z, h * 0.43, h * 0.49, h * 0.53, leaf, r(0, pi))
  }
}
export function shrubs(x, y, z, w = 0.6, c = choose(greens)) {
  ball(x, y + w * 0.3, z, w, w * 0.8, w * 0.94, c, r(0, tau))
}
export function lamp(x, y, z, h = 1.32) {
  cyl(x, y + h * 0.45, z, 0.032, h * 0.9, iron, 6, 0.7)
  cyl(x, y + 0.1, z, 0.068, 0.21, iron, 7, 0.74)
  cyl(x, y + h * 0.85, z, 0.085, 0.08, iron, 7, 1.38)
  ball(x, y + h * 0.95, z, 0.235, 0.27, 0.235, 0xfff2c8, 0, 0, 0, 'light')
  cyl(x, y + h * 1.05, z, 0.077, 0.068, iron, 8, 0.14)
}
export function bench(x, y, z, a = 0) {
  at(x, y, z, a, () => {
    for (let i of sides) {
      box(i * 0.33, 0.12, 0, 0.05, 0.24, 0.27, iron)
      box(i * 0.33, 0.29, -0.115, 0.045, 0.32, 0.045, iron)
      box(0, 0.23, i * 0.075, 0.91, 0.043, 0.138, wood)
    }
    box(0, 0.405, -0.13, 0.91, 0.13, 0.04, wood)
  })
}
export function umbrella(x, y, z, w, color) {
  cyl(x, y + 0.48, z, 0.029, 0.96, wood, 7)
  for (let i = 0; i < 8; i++) {
    at(x, y + 0.93, z, (pi * i) / 4, () => {
      shape('rock', 0, 0.005, w * 0.23, w * 0.49, 0.13, w * 0.61, i % 2 ? white : color, 0, 0.38)
    })
  }
  cyl(x, y + 1.03, z, w * 0.125, 0.12, color, 8, 0.18)
}
export function rocks(x, z, w) {
  stone(
    x,
    0.07,
    z,
    w,
    w * r(0.5, 1.4),
    w * r(0.6, 1.5),
    choose([0x938577, 0xac9270, 0x866c5e, 0x816e64, 0xb69b7a]),
    r(0, tau),
  )
}
