import {
  box,
  stone,
  ball,
  cyl,
  beam,
  shade,
  glow,
  bulb,
  quad,
  slab,
  rnd,
  pick,
  tint,
  max,
  pow,
  abs,
  ink,
  red,
  gold,
  sign,
} from './kit.js'
import { street, quay, tree, shrub, lantern, railing, hill } from './land.js'

const teak = 0x6e3322,
  wood = 0x9b4020,
  cedar = 0xaf5226,
  dark = 0x442720
const slate = [0x26454a, 0x33494b, 0x2c3e42, 0x314d52, 0x373839]
// Four hip surfaces with an eased slope, a lifted corner and a rolled ceramic ridge.
function roof(x, y, z, w, d, h, tiles = pick(slate), ornate = false) {
  const a = w * 0.5,
    b = d * 0.5,
    rid = max(0.18, a - b * 0.77)
  function surface(s, t, dir) {
    const dx = dir % 2 === 0 ? s * (a - t * (a - rid)) : (dir === 1 ? 1 : -1) * (a - t * (a - rid))
    const dz = dir % 2 === 0 ? (dir === 0 ? 1 : -1) * b * (1 - t) : s * b * (1 - t)
    const curl = 0.28 * pow(abs(s), 4) * pow(1 - t, 2)
    return [x + dx, y + h * (0.27 * t + 0.73 * t * t + curl), z + dz]
  }
  for (let dir = 0; dir < 4; dir++) {
    const p = (s, t) => surface(s, t, dir)
    for (let i = -4; i < 4; i++) {
      const u = i / 4,
        v = (i + 1) / 4
      for (let j = 0; j < 4; j++) quad(tiles, p(u, j / 4), p(v, j / 4), p(v, (j + 1) / 4), p(u, (j + 1) / 4))
      beam(0x1f302f, p(u, 0), p(v, 0), 0.094)
      const edge = (t) => {
        const v = p(t, 0)
        v[1] -= 0.042
        return v
      }
      beam(0xf1af51, edge(u), edge(v), 0.038)
    }
    for (let j = 0; j < 4; j++) beam(0x526267, p(1, j / 4), p(1, (j + 1) / 4), 0.083)
    if (ornate || dir === 0) {
      const n = Math.round((dir % 2 ? d : w) * 5)
      for (let i = 1; i < n; i++) {
        const u = (i / n) * 2 - 1
        for (let j = 0; j < 3; j++) beam(tint(tiles, 1.26), p(u, j / 3), p(u, (j + 1) / 3), 0.027)
      }
    }
  }
  box(0x253939, x, y + h, z, 2 * rid + 0.26, 0.119, 0.135)
  for (let s of [-1, 1]) {
    beam(tiles, [x + s * rid, y + h, z], [x + s * (rid + 0.23), y + h + 0.15, z], 0.106)
    if (ornate) bulb(0xffb137, x + s * (rid + 0.23), y + h + 0.21, z, 0.096)
  }
}
function storey(x, y, z, w, d, levels, style = 0) {
  const h = 1.065,
    back = pick([teak, wood, cedar]),
    n = max(3, Math.round(w / 0.65))
  for (let i = 0; i < levels; i++) {
    const b = y + i * h
    box(dark, x, b + h / 2, z - d / 2, w, h, d)
    box(back, x, b + 0.19, z - d / 2, w + 0.06, 0.32, d + 0.06)
    for (let face of [-1, 1]) {
      const Z = z + (face === 1 ? 0 : -d)
      const deck = i > 0 || y > 2
      if (deck) {
        box(wood, x, b + 0.036, Z + 0.13 * face, w + 0.4, 0.135, 0.66)
        box(0xe89741, x, b + 0.06, Z + 0.478 * face, w + 0.43, 0.072, 0.052)
        for (let o of [0.2, 0.37]) box(teak, x, b + o, Z + 0.42 * face, w + 0.3, 0.052, 0.054)
      }
      for (let j = 0; j < n; j++) {
        const X = x + ((j + 0.5) / n - 0.5) * w
        let hue = pick([0xffad43, 0xfc9626, 0xffc454, 0xd77828, 0xffb734])
        const win = rnd() < 0.17 ? box : glow
        win(win === box ? 0x844021 : hue, X, b + 0.57, Z + 0.02 * face, (w / n) * 0.8, 0.58, 0.041)
        if (face === 1) {
          box(back, X, b + 0.57, Z + 0.05, (w / n) * 0.065, 0.63, 0.048)
          box(teak, X, b + 0.68, Z + 0.059, w / n, 0.033, 0.045)
          if (deck) box(cedar, X, b + 0.24, Z + 0.42, 0.048, 0.3, 0.044)
        }
      }
      for (let j = 0; j <= n; j++) {
        const X = x + (j / n - 0.5) * w
        box(back, X, b + 0.53, Z + 0.136 * face, 0.098, 1.12, 0.137)
        if (deck) box(red, X, b + 0.23, Z + 0.42 * face, 0.069, 0.42, 0.063)
        if (face === 1 && (j === 0 || j === n || (j % 2 === 0 && (i + style) % 2 === 0))) {
          lantern(X, b + 0.783, Z + 0.34, 0.197)
        }
      }
      box(teak, x, b + 0.94, Z + 0.11 * face, w + 0.34, 0.17, 0.3)
      glow(0xff9525, x, b + 1.018, Z + 0.275 * face, w + 0.28, 0.035, 0.084)
    }
    for (const dir of [-1, 1]) {
      const X = x + dir * w * 0.5
      box(back, X, b + 0.15, z - d / 2, 0.11, 0.26, d + 0.18)
      for (let j = 0; j < 3; j++) {
        glow(0xfaaa3b, X, b + 0.56, z - (d * (j + 0.5)) / 3, 0.046, 0.5, d * 0.238)
        box(teak, X + dir * 0.035, b + 0.55, z - (d * (j + 0.5)) / 3, 0.041, 0.61, 0.048)
      }
      box(wood, X, b + 0.95, z - d / 2, 0.21, 0.15, d + 0.36)
    }
  }
  const top = y + h * levels
  box(wood, x, top - 0.03, z - d / 2, w + 0.49, 0.14, d + 0.53)
  box(ink, x, top + 0.043, z - d / 2, w + 0.73, 0.088, d + 0.7)
  roof(x, top + 0.066, z - d / 2, w + 0.99, d + 1.06, 0.65 + w * 0.062, pick(slate), style === 1)
  return top
}
function stilts(x, y, z, w, height) {
  for (let i = 0; i < 5; i++) {
    const X = x + w * (i / 4 - 0.5)
    cyl(teak, X, y + height / 2, z, 0.139, height)
    cyl(0xaba082, X, y + 0.19, z, 0.235, 0.38)
    if (i < 4) {
      beam(wood, [X, y + 0.42, z], [X + w / 4, y + height - 0.05, z], 0.09)
      beam(wood, [X + w / 4, y + 0.42, z], [X, y + height - 0.05, z], 0.09)
    }
  }
  box(dark, x, y + height, z, w + 0.34, 0.18, 0.39)
}
function stairs(x, z, y, rise, run, w, n) {
  for (let j = 0; j < n; j++) {
    box(
      j % 5 ? 0xbca88b : 0xd8c3a4,
      x,
      y + (rise * (j + 0.5)) / n - 0.071,
      z - (run * (j + 0.5)) / n,
      w,
      0.27,
      run / n + 0.01,
    )
  }
  for (let dir of [-1, 1])
    railing([x + w * 0.47 * dir, y, z], [x + w * 0.47 * dir, y + rise, z - run], 0.49, 0.44, teak)
}
export function oldTown() {
  box(0x645848, 0, 2.68, -1.77, 16.6, 2.8, 4.5)
  box(0x7e6652, 0, 5.27, -2.27, 15.1, 2.76, 2.15)
  for (const [x, w, lv, tag] of [
    [-6.8, 2.32, 2, '山城火锅'],
    [-3.86, 2.94, 3, '吊脚楼'],
    [-0.91, 2.52, 2, '重庆小面'],
    [3.36, 2.47, 3, '两江茶馆'],
    [6.25, 2.69, 2, '老街'],
  ]) {
    const z = street(x) - 1.95
    const base = quay + (lv === 3 ? 0 : 0.93)
    if (lv === 2) stilts(x, quay, z, w, 0.96)
    storey(x, base, z, w, 2.25, lv)
    sign(tag, x, base + 0.62, z + 0.385, 1.48, 0.43, pick(['#8d2017', '#262e29', '#954022']))
    shade(x, quay, z + 0.33, w * 1.67, 1.65)
    if (lv === 2) {
      box(0x91331d, x, quay + 0.23, z + 0.1, 0.97, 0.47, 0.5)
      for (let i = 0; i < 8; i++)
        ball(pick([0xfd6f19, 0xc75205, 0xffcd37]), x + rnd(-0.4, 0.4), quay + 0.54, z + rnd(0.03, 0.3), 0.137)
    }
  }
  stairs(1.21, 3.08, quay, 2.68, 3.08, 1.32, 18)
  stairs(0.91, -0.16, 4.04, 1.16, 1.04, 1.25, 7)
  box(ink, 0.91, 5.65, -1.16, 1.41, 1.6, 0.096)
  for (const x of [0.25, 1.57]) {
    cyl(teak, x, 5.47, -1.02, 0.158, 2.12)
    lantern(x, 6.23, -0.92, 0.216)
  }
  sign('山城巷', 0.91, 6.33, -0.94, 0.96, 0.36, '#853228')
  roof(0.91, 6.59, -1.21, 1.95, 1.09, 0.48)
  for (let s of [-1, 1]) {
    const x = 1.22 + s * 0.66
    cyl(0x992b12, x, 2.16, 2.91, 0.13, 1.71)
    lantern(x, 2.66, 3.05, 0.32)
  }
  box(teak, 1.2, 2.99, 2.91, 1.73, 0.16, 0.16)
  roof(1.2, 3.12, 2.95, 1.98, 0.88, 0.37)
  sign('洪崖洞', 1.205, 2.84, 3.079, 0.96, 0.34, '#312823')
  for (const [x, w, z, lv] of [
    [-6.55, 2.72, -0.24, 3],
    [-3.29, 3.09, 0.01, 4],
    [-0.84, 1.51, -0.1, 3],
    [3.33, 2.98, -0.02, 3],
    [6.59, 2.86, -0.45, 4],
  ]) {
    storey(x, 4.06, z, w, 2.36, lv, 1)
    if (lv === 4) storey(x, 8.65, z - 0.38, w * 0.67, 1.52, 1, 1)
  }
  storey(-5.79, 6.61, -2.62, 3.3, 2.35, 3)
  storey(-1.98, 6.61, -2.48, 3.56, 2.6, 4, 1)
  storey(2.39, 6.61, -2.52, 4.11, 2.54, 3, 1)
  storey(6.36, 6.61, -2.68, 3.15, 2.54, 2)
  // Suspended shop sign with porcelain letters and gold edging.
  box(0x582416, -2.41, 6.49, 0.84, 1.01, 3.52, 0.21)
  sign('洪崖洞', -2.41, 6.49, 0.955, 0.946, 3.37, '#b62e16', '#fff0aa')
  for (let i = 0; i < 8; i++) {
    const y = 5.03 + i * 0.42
    for (let s of [-1, 1]) bulb(0xffd976, -2.41 + s * 0.5, y, 0.956, 0.09)
  }
  sign('山城', 6.43, 6.4, 0.12, 1.31, 0.55, '#183c3d')
  for (let s of [-1, 1]) {
    for (let i = 0; i < 22; i++) {
      const x = s * rnd(7.9, 9.29),
        z = rnd(-2, 0.94)
      const h = rnd(0.8, 4.6)
      stone(0x73684f, x, quay + h * 0.33, z, 1.93, h, 1.85, rnd(-0.3, 0.3))
      shrub(x, quay + h * 0.73, z, 1.42)
      if (i % 3 === 0) tree(x, quay + h * 0.64, z, rnd(1.21, 2.28))
    }
    for (let i = 0; i < 12; i++) tree(s * rnd(8.4, 10.3), hill, rnd(-5, -3.65), rnd(1.3, 2.49))
    for (let i = 0; i < 5; i++) tree(s * rnd(6.9, 8.6), quay, rnd(0.48, 1.25), rnd(1.6, 2.5))
  }
  for (let x of [-7.5, -5, -2.38, 0.34, 2.09, 4.6, 7.49]) {
    box(0x6a3422, x, quay + 0.23, street(x) - 1.49, 0.39, 0.46, 0.38)
    shrub(x, quay + 0.47, street(x) - 1.49, 0.62)
  }
}
export function gazebo(x, y, z) {
  slab(0xccaa75, x, y + 0.13, z, 2.2, 0.13, 2.2, 0.15)
  for (const s of [-1, 1])
    for (const r of [-1, 1]) {
      cyl(0xb03919, x + 0.76 * s, y + 0.88, z + 0.76 * r, 0.122, 1.51)
      cyl(0x805439, x + 0.76 * s, y + 0.23, z + 0.76 * r, 0.19, 0.21)
      lantern(x + 0.84 * s, y + 1.4, z + 0.84 * r)
    }
  roof(x, y + 1.66, z, 2.47, 2.47, 1, pick(slate), true)
  ball(gold, x, y + 2.82, z, 0.187)
}
