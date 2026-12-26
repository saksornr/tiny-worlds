import { at, box, ball, beam, shape, sign, pane, tri, pi, sin, cos, sides, tau, r, choose, cyl } from './kit.js'
import { iron, white, brass } from './garden.js'

const pastel = [
  0xf5bb72, 0xffd788, 0xf38f70, 0x86c5b5, 0xb3cdd0, 0xf7dec4, 0x99b2d0, 0xb0c182, 0xffcdad, 0xffeecc, 0xd9a597,
]
const tiles = [0xab5741, 0x814539, 0x485263, 0x65616a, 0x537574, 0x52474e]
const glass = [0x3a6370, 0x385a68, 0x4a6872, 0x335563, 0x60919e, 0x537789]
const houseGlass = [0x244653, 0x3b5964, 0x5e8585, 0x346374]
const shopSigns = [
  'TARTINE',
  'BAY BOOKS',
  'CAFFÈ',
  'FLOWERS',
  'TACOS',
  'MARKET',
  'LAUNDRY',
  'BAKERY',
  'PIZZA',
  'RECORDS',
  'PHỞ',
  'SUNSET',
  'SUSHI',
]
const paint = [0xb34230, 0x226459, 0xe39832, 0x477787, 0xd65241, 0x2b5961, 0x4d8463]
function sash(x, y, z, w, h, c, decorated = false) {
  pane(x, y, z, w + 0.084, h + 0.092, white)
  pane(x, y, z + 0.012, w, h, c, 0, r() < 0.37 ? 'glow' : 'detail')
  if (decorated) {
    pane(x, y + 0.065, z + 0.021, w, 0.028, white)
    box(x, y - h / 2 - 0.043, z, w + 0.14, 0.069, 0.097, white)
  }
}
export function rowhouse(w, d, height = 3, col = choose(pastel), fancy = false, shop = false, base = 0.7) {
  const roof = choose(tiles),
    accent = choose(paint),
    sashColor = choose(houseGlass),
    z = d / 2
  const floors = Math.max(2, Math.round(height / 1.2))
  const fh = height / floors
  box(0, (height - base) / 2, 0, w, height + base, d, col)
  box(0, 0.09, 0, w + 0.04, 0.18, d + 0.04, white)
  box(0, height - 0.09, 0, w + 0.12, 0.15, d + 0.13, white)
  box(0, height + 0.015, 0, w + 0.08, 0.09, d + 0.06, roof)
  if (fancy) {
    // Peaked, shingled gable and projecting three-sided bay.
    const peak = w * 0.405
    for (const a of sides) {
      box(
        a * w * 0.25,
        height + peak * 0.5,
        0,
        Math.hypot(w * 0.55, peak * 1.1),
        0.135,
        d + 0.36,
        roof,
        0,
        0,
        -a * Math.atan(0.81),
      )
      box(
        a * w * 0.25,
        height + peak * 0.5,
        z + 0.155,
        Math.hypot(w * 0.55, peak * 1.1),
        0.11,
        0.085,
        white,
        0,
        0,
        -a * Math.atan(0.81),
      )
      tri(
        [-w * 0.5, height, a * (z + 0.01)],
        [w * 0.5, height, a * (z + 0.01)],
        [0, height + peak, a * (z + 0.01)],
        col,
      )
    }
    cyl(0, height + peak * 0.38, z + 0.05, 0.196, 0.08, white, 12, 1, pi / 2)
    cyl(0, height + peak * 0.38, z + 0.102, 0.128, 0.07, sashColor, 12, 1, pi / 2)
    box(-w * 0.2, height * 0.51, z + 0.115, w * 0.48, height * 0.98, 0.38, col)
    box(-w * 0.2, height - 0.029, z + 0.135, w * 0.57, 0.124, 0.44, white)
    for (let j = 0; j < floors; j++) {
      let y = fh * (j + 0.52)
      for (let i = -1; i <= 1; i++) sash(-w * 0.2 + i * w * 0.15, y, z + 0.309, w * 0.119, fh * 0.55, sashColor, true)
      box(-w * 0.2, y - fh * 0.427, z + 0.155, w * 0.53, 0.105, 0.43, white)
      if (j) sash(w * 0.281, y, z + 0.034, w * 0.2, fh * 0.54, sashColor, true)
    }
    for (const a of sides) box(a * w * 0.468, height * 0.5, z + 0.03, 0.083, height, 0.097, white)
    box(w * 0.278, 0.44, z + 0.025, 0.51, 0.95, 0.09, accent)
    pane(w * 0.278, 0.593, z + 0.077, 0.31, 0.397, sashColor)
    box(w * 0.278, 0.94, z + 0.19, 0.78, 0.098, 0.47, white)
    for (const s of sides) box(w * 0.278 + s * 0.316, 0.5, z + 0.35, 0.042, 0.93, 0.05, white)
    for (let i = 0; i < 3; i++) box(w * 0.278, 0.034 - i * 0.083, z + 0.33 + i * 0.13, 0.73, 0.145, 0.33, 0xe5d0b4)
  } else {
    const n = Math.floor(w / 0.95)
    for (let j = shop ? 1 : 0; j < floors; j++) {
      for (let i = 0; i < n; i++)
        sash(w * ((i + 0.5) / n - 0.5), fh * (j + 0.51), z + 0.012, 0.425, fh * 0.51, sashColor)
      if (j > 0) box(0, fh * j, z, w + 0.04, 0.083, 0.13, white)
    }
    if (shop) {
      box(0, 0.44, z, w * 0.87, 0.82, 0.04, sashColor)
      for (let i = -1; i <= 1; i++) box(i * w * 0.235, 0.44, z + 0.027, 0.042, 0.88, 0.04, white)
      for (let i = 0; i < 9; i++)
        box((i - 4) * w * 0.102, 0.86, z + 0.24, w * 0.102, 0.079, 0.58, i % 2 ? white : accent, 0, 0.38)
      if (r() < 0.72)
        sign(choose(shopSigns), 0, 1.146, z + 0.081, w * 0.83, 0.36, '#' + accent.toString(16), whiteToCSS)
    } else {
      box(0, 0.419, z + 0.05, 0.51, 0.91, 0.09, accent)
      box(0, 0.91, z + 0.128, 0.8, 0.116, 0.32, white)
    }
    if (r() < 0.78) {
      box(w * 0.18, height + 0.19, -0.56, w * 0.42, 0.34, 0.8, 0xb5afa0)
      box(w * 0.18, height + 0.38, -0.56, w * 0.46, 0.067, 0.87, white)
    }
  }
  for (const side of sides) {
    at(side * w * 0.503, 0, 0, (side * pi) / 2, () => {
      for (let j = 0; j < floors; j++)
        for (let i of sides) {
          pane(i * 0.245 * d, fh * (j + 0.5), 0.008, 0.42, fh * 0.514, sashColor, 0, r() < 0.25 ? 'glow' : 'detail')
        }
    })
    for (let j = 0; j < floors; j++)
      for (let i of sides) {
        pane(i * w * 0.24, fh * (j + 0.5), -z - 0.022, 0.43, fh * 0.52, sashColor, pi, r() < 0.25 ? 'glow' : 'detail')
      }
  }
  if (r() < 0.72) box(-w * 0.34, height + 0.326, -0.71, 0.345, 0.81, 0.37, 0xaa5f49)
}
const whiteToCSS = '#fff7de'
export function office(w, d, h, kind = 0) {
  const col = choose(
    kind
      ? [0x9bc6c9, 0x7cb4be, 0x378696, 0x648f9e, 0x406d82]
      : [0xdabda3, 0xebd0ad, 0xc49e84, 0xece4cb, 0xcb8470, 0xe8c594],
  )
  const tint = choose(glass)
  box(0, h * 0.5 - 0.27, 0, w, h + 0.54, d, col)
  box(0, 0.23, 0, w + 0.2, 0.48, d + 0.18, 0xc4b19e)
  let floors = Math.round(h / 0.96)
  for (let i = 0; i < 4; i++)
    at(0, 0, 0, (i * pi) / 2, () => {
      const width = i % 2 ? d : w,
        depth = i % 2 ? w : d,
        z = depth / 2,
        n = Math.max(3, Math.round(width / 0.84))
      if (kind === 1) {
        for (let j = 1; j < floors; j++) pane(0, (j * h) / floors, z + 0.019, width, 0.113, tint)
        for (let k = 0; k < n; k++) {
          pane(
            ((k - (n - 1) * 0.5) * width) / n,
            h * 0.5,
            z + 0.024,
            (width / n) * 0.64,
            h - 0.21,
            k % 2 ? tint : choose(glass),
          )
          for (let j = 1; j < floors; j++)
            if (r() < 0.14)
              pane(
                ((k - (n - 1) * 0.5) * width) / n,
                ((j + 0.44) * h) / floors,
                z + 0.03,
                (width / n) * 0.52,
                0.53,
                tint,
                0,
                'glow',
              )
        }
      } else {
        for (let j = 0; j < floors; j++)
          for (let k = 0; k < n; k++) {
            pane(
              ((k - (n - 1) * 0.5) * width) / n,
              ((j + 0.51) * h) / floors,
              z + 0.024,
              (width / n) * (kind ? 0.86 : 0.58),
              kind ? 0.67 : 0.51,
              tint,
              0,
              r() < 0.21 ? 'glow' : 'detail',
            )
          }
      }
    })
  box(0, h, 0, w + 0.18, 0.21, d + 0.18, kind ? 0xbad1cf : white)
  box(0, h + 0.137, 0, w - 0.225, 0.12, d - 0.22, 0x8c948f)
  box(-w * 0.16, h + 0.37, 0, w * 0.44, 0.49, d * 0.57, col)
  for (let i = 0; i < 3; i++) cyl(w * 0.24, h + 0.31, (i - 1) * d * 0.2, 0.26, 0.31, 0xc4beb2, 9)
  if (h > 9) cyl(-w * 0.26, h + 1.03, -0.6, 0.04, 1.44, iron, 6)
}
export function transamerica() {
  let base = 6.6,
    h = 21.7
  box(0, 0.76, 0, base, 1.53, base, 0x4e6574)
  shape('roof', 0, h / 2 + 1.2, 0, base, h, base, 0xffebca)
  for (let i = 0; i < 4; i++)
    at(0, 0, 0, (i * pi) / 2, () => {
      for (let j = 0; j < 20; j++) {
        let y = j * 0.823 + 1.9,
          w = base * (1 - (y - 1.2) / h),
          n = Math.floor(w / 0.45)
        for (let k = 0; k < n; k++)
          shape(
            'face',
            (k - (n - 1) * 0.5) * 0.43,
            y,
            w / 2 + 0.02,
            0.263,
            0.51,
            1,
            0x526679,
            0,
            Math.atan(base / (2 * h)),
            0,
            r() < 0.3 ? 'glow' : 'detail',
          )
      }
      for (let j = -3; j <= 3; j++)
        for (const a of sides) beam(j * 0.91, 0, 3.13, j * 0.91 + a * 0.49, 1.55, 3.13, 0.157, white)
    })
  for (let i of sides) {
    box(i * 1.29, 11.7, 0, 0.83, 6.7, 1.38, 0xf9dfbd)
    box(i * 1.29, 15.08, 0, 0.85, 0.12, 1.44, white)
  }
  cyl(0, 22.92, 0, 0.051, 0.68, iron, 6)
  ball(0, 23.3, 0, 0.17, 0.17, 0.17, 0xffb441, 0, 0, 0, 'light')
}
export function salesforce() {
  for (let i = 0; i < 30; i++) {
    const radius = 2.94 - 0.0014 * i * i
    cyl(
      0,
      0.4 + i * 0.774,
      0,
      radius,
      0.783,
      i > 26 ? 0xacc5ce : i % 2 ? 0x669bab : 0x6d9fb1,
      24,
      1,
      0,
      0,
      i > 26 ? 'glow' : 'solid',
    )
    cyl(0, 0.788 + i * 0.774, 0, radius + 0.04, 0.082, 0xc9dddb, 24)
  }
  cyl(0, 23.285, 0, 1.717, 0.14, 0xbbd9dc, 24)
}
export function coit() {
  cyl(0, 0.27, 0, 2.38, 0.54, 0xe4cca4, 16)
  cyl(0, 0.84, 0, 1.86, 0.85, 0xffe9c7, 16, 0.8)
  cyl(0, 4.33, 0, 1.01, 6.8, 0xffefce, 16, 0.84)
  for (let i = 0; i < 12; i++) {
    at(0, 0, 0, (i * tau) / 12, () => {
      beam(0, 1.18, 1.006, 0, 7.68, 0.831, 0.117, 0xe0c9a6)
      pane(0, 8.256, 1.068, 0.286, 0.623, 0x435760, 0, 'glow')
      cyl(0, 8.58, 1.059, 0.146, 0.036, 0x435760, 9, 1, pi / 2)
    })
  }
  cyl(0, 8.25, 0, 1.07, 1.3, 0xffe6c1, 16)
  for (const h of [7.62, 8.84, 9.09]) cyl(0, h, 0, 1.123, 0.151, white, 16)
  cyl(0, 9.16, 0, 0.879, 0.22, 0xe6d8ba, 16)
  cyl(0, 9.307, 0, 0.732, 0.08, 0x8e8c7f, 16)
}
export function ferryBuilding() {
  const terra = 0xc56647,
    stucco = 0xffdfb0
  box(0, 1.22, 0, 11.75, 2.43, 2.26, stucco)
  for (let s of sides) {
    box(0, 2.7, 0.61 * s, 12, 0.162, 1.532, terra, 0, 0.462 * s)
    for (let j = -9; j <= 9; j++) {
      const x = j * 0.595
      box(x, 0.716, s * 1.14, 0.422, 1, 0.06, 0x436671)
      cyl(x, 1.21, s * 1.139, 0.215, 0.063, 0x436671, 9, 1, pi / 2)
      box(x, 1.921, s * 1.14, 0.36, 0.468, 0.056, 0x577d80)
    }
    box(0, 1.562, s * 1.152, 11.9, 0.115, 0.19, white)
    box(0, 2.338, s * 1.152, 11.985, 0.134, 0.276, white)
    box(s * 5.69, 1.44, 0, 0.94, 2.92, 2.74, stucco)
    shape('roof', s * 5.69, 3.16, 0, 1.13, 0.69, 2.93, terra)
    for (let j = 0; j < 2; j++) for (let k of sides) box(s * 5.7, 1 + j * 1.23, k * 1.385, 0.531, 0.755, 0.027, iron)
    for (let x = -4.55; x <= 4.55; x += 1.2) box(x, 1.79, s * 1.175, 0.452, 0.471, 0.051, 0x577d80, 0, 0, 0, 'glow')
  }
  box(0, 3.74, 0, 1.795, 7.48, 1.74, stucco)
  for (let a of [0, pi / 2, pi, -pi / 2])
    at(0, 0, 0, a, () => {
      for (let x of [-0.51, 0, 0.51]) box(x, 4.298, 0.9, 0.29, 1.92, 0.065, 0x5b716b)
      cyl(0, 6.45, 0.91, 0.732, 0.095, 0x3c5751, 24, 1, pi / 2)
      cyl(0, 6.45, 0.978, 0.615, 0.06, white, 24, 1, pi / 2, 0, 'light')
      for (let i = 0; i < 12; i++) {
        let t = (i * pi) / 6
        box(0.498 * sin(t), 6.45 + 0.498 * cos(t), 1.023, 0.046, 0.104, 0.028, iron, 0, 0, -t)
      }
      beam(0, 6.45, 1.05, -0.253, 6.645, 1.05, 0.086, iron)
      beam(0, 6.45, 1.05, 0.376, 6.716, 1.05, 0.063, iron)
    })
  for (const h of [3.15, 5.47, 7.366, 7.69]) box(0, h, 0, 2.11, 0.183, 2.065, white)
  shape('roof', 0, 8.47, 0, 2.16, 1.48, 2.13, 0x709785)
  cyl(0, 9.479, 0, 0.072, 1.1, brass, 7)
  ball(0, 10.021, 0, 0.239, 0.235, 0.235, brass)
  for (let s of sides)
    sign('F E R R Y   B U I L D I N G', 0, 2.28, s * 1.37, 4.85, 0.473, '#366469', '#fff0c6', s > 0 ? 0 : pi)
}
