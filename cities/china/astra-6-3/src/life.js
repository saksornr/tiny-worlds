import {
  T,
  animations,
  world,
  model,
  ink,
  gold,
  ivory,
  box,
  cyl,
  rod,
  quad,
  tri,
  stone,
  shade,
  ball,
  sign,
  painted,
  pick,
  rnd,
  pi,
  tau,
  sin,
  cos,
  max,
  abs,
} from './kit.js'
import { slope, quay, street, tree, railing, lantern } from './land.js'
import { gazebo } from './oldtown.js'

const jackets = [
  0x00a69d, 0xec4334, 0xff9e14, 0x385bb0, 0xffb73a, 0xdd5752, 0xfcefce, 0x7b468c, 0x417d72, 0x218ab5,
  0xf57a65,
]
const trousers = [0x24364d, 0x222628, 0x354960, 0x993d25, 0x51423b]
const steamSources = []
const villagers = []
function person(at, pose = 'walk') {
  villagers.push({
    at,
    pose,
    coat: pick(jackets),
    legs: pick(trousers),
    face: pick([0xf2ba87, 0xf3cd9f, 0xe9a66b]),
    hat: pick([gold, 0xf65c44, ivory, 0x35636f]),
    hair: pick([ink, 0x34231b, 0x272126]),
    style: Math.floor(rnd(0, 6)),
    size: rnd(0.94, 1.16),
    offset: rnd(0, tau),
  })
}
function crowd() {
  for (const dir of [-1, 1]) {
    for (let i = 0; i < 18; i++) {
      const start = (i + rnd(0.05, 0.69)) / 18,
        pace = rnd(0.39, 0.58),
        track = 1.48 + dir * 0.101 + rnd(-0.04, 0.04)
      person((t) => {
        const x = -4.86 + dir * 32.7 * (((start + (t * pace) / 32.7) % 1) - 0.5)
        return [x, quay, street(x) + track, -slope(x) + (dir === 1 ? 0 : pi)]
      })
    }
    for (let i = 0; i < 3; i++) {
      const start = (i + 0.22) / 3
      person((t) => {
        const p = (start + dir * t * 0.084 + 10000) % 1
        return [
          1.21 + dir * 0.24,
          quay + (2.68 * (Math.floor(18 * p) + 1)) / 18,
          3.07 - 3.08 * p,
          (dir * pi) / 2,
        ]
      })
    }
    for (let i = 0; i < 6; i++) {
      const offset = rnd(0, 1)
      person((t) => [16.89 + dir * 1.09, 5.633, -6.7 + ((offset + t * 0.021) % 1) * 21, -pi * 0.5])
    }
  }
  for (const x of [-7.8, -6.55, -5.3, -4.41, -1.54, -0.62, 0.08, 2.45, 3.23, 4.05, 5.86, 6.32, 7.82]) {
    person(() => [x, quay, street(x) - 1.39, rndFacing(x)], 'shop')
  }
  for (let x of [-3, 0.28, 2.13, 5.85, 8.15]) {
    person(() => [x, quay + 0.011, street(x) + 1.74, pi / 2 - slope(x)], 'sit')
  }
  for (let j = 0; j < 12; j++) {
    const x = -16.8 + rnd(0, 3.89),
      z = rnd(1.49, 2.16)
    person(() => [x, quay, z, j % 2 ? -0.91 : 2.2], 'shop')
  }
  for (let i = 0; i < 8; i++) {
    const x = -12.53 + i * 0.55
    person(() => [x, quay, street(x) - 1.6, pi / 2 + rndFacing(x) * 0.23], 'shop')
  }
  const material = new T.MeshLambertMaterial()
  const bodies = new T.InstancedMesh(new T.BoxGeometry(), material, villagers.length * 16)
  const heads = new T.InstancedMesh(new T.DodecahedronGeometry(0.5), material, villagers.length * 2)
  const doll = new T.Object3D(),
    color = new T.Color()
  for (let m of [bodies, heads]) {
    m.frustumCulled = false
    m.layers.set(1)
    m.instanceMatrix.setUsage(T.DynamicDrawUsage)
    m.receiveShadow = true
    world.add(m)
  }
  // Limbs pivot at the hips and shoulders. All characters share two instanced draws.
  animations.push((t) => {
    bodies.count = heads.count = 0
    villagers.forEach(({ at, pose, coat, legs, face, hair, hat, style, size: s, offset }) => {
      let [x, y, z, a] = at(t)
      const cs = cos(a),
        sn = sin(a),
        gait = sin(10 * t + offset),
        sitting = pose === 'sit',
        walking = pose === 'walk'
      function part(c, u, v, w, l, h, d, angle = 0, m = bodies) {
        doll.position.set(x + (cs * u + sn * w) * s, y + v * s, z + (cs * w - sn * u) * s)
        doll.rotation.set(0, a, angle, 'YXZ')
        doll.scale.set(l * s, h * s, d * s)
        doll.updateMatrix()
        m.setMatrixAt(m.count, doll.matrix)
        m.setColorAt(m.count++, color.set(c))
      }
      const hip = sitting ? 0.184 : walking ? 0.181 + 0.021 * abs(gait) : 0.193 + 0.004 * sin(t * 3 + offset)
      for (let side of [-1, 1]) {
        const angle = walking ? gait * 0.51 * side : 0
        const d = side * 0.042
        if (sitting) {
          part(legs, 0.063, hip, d, 0.145, 0.067, 0.062)
          part(legs, 0.12, hip - 0.087, d, 0.06, 0.143, 0.059)
        } else part(legs, 0.08 * sin(angle), hip - 0.08 * cos(angle), d, 0.065, 0.171, 0.064, angle)
        part(0x231f22, sitting ? 0.134 : 0.159 * sin(angle) + 0.013, 0.034, d, 0.095, 0.048, 0.065)
        const arm = walking
          ? -angle
          : sitting
            ? 1 + 0.38 * sin(t * 3 + offset)
            : side === 1
              ? 0.94 + sin(t * 2 + offset) * 0.65
              : 0
        part(coat, 0.078 * sin(arm), hip + 0.139 - 0.069 * cos(arm), side * 0.101, 0.062, 0.158, 0.052, arm)
        part(face, 0.159 * sin(arm), hip + 0.143 - 0.155 * cos(arm), side * 0.1, 0.056, 0.058, 0.056)
      }
      part(coat, 0, hip + 0.086, 0, 0.143, 0.193, 0.167)
      part(face, 0.012, hip + 0.263, 0, 0.185, 0.2, 0.186, 0, heads)
      part(hair, -0.014, hip + 0.312, 0, 0.198, 0.133, 0.203, 0, heads)
      if (style < 2) {
        part(hat, 0, hip + 0.373, 0, 0.172, 0.077, 0.178)
        part(hat, 0.072, hip + 0.35, 0, 0.142, 0.024, 0.189)
      } else if (style === 2) part(hair, -0.091, hip + 0.345, 0, 0.072, 0.084, 0.08)
      if (style === 3 || style === 0) part(hat, -0.087, hip + 0.08, 0, 0.074, 0.147, 0.129)
    })
    for (let m of [heads, bodies]) {
      m.instanceMatrix.needsUpdate = true
      m.instanceColor.needsUpdate = true
    }
  })
}
const rndFacing = (x) => pi * 0.5 + sin(x * 1.73) * 0.5
function parasol(x, y, z, color) {
  cyl(0x724928, x, y + 0.62, z, 0.04, 1.24)
  const p = (i, r, h) => [x + r * cos((i * pi) / 6), y + h, z + r * sin((i * pi) / 6)]
  for (let i = 0; i < 12; i++) {
    const cloth = i % 2 ? ivory : color
    tri(cloth, p(i, 0.77, 1.13), p(i + 1, 0.77, 1.13), [x, y + 1.42, z])
    quad(cloth, p(i, 0.77, 1.13), p(i + 1, 0.77, 1.13), p(i + 1, 0.77, 1.03), p(i, 0.77, 1.03))
  }
  ball(gold, x, y + 1.434, z, 0.083)
  shade(x, y, z, 2, 1.8)
}
function market() {
  for (const [i, tag] of ['串串香', '酸辣粉', '凉面'].entries()) {
    const x = -12.21 + i * 1.59,
      z = street(x) - 2.23
    const c = pick([0xeb3d23, 0xe99414, 0x178575])
    box(0x9b5428, x, quay + 0.201, z, 1.198, 0.41, 0.67)
    box(ivory, x, quay + 0.444, z, 1.27, 0.07, 0.74)
    for (const side of [-1, 1]) box(0x643721, x + 0.53 * side, quay + 0.81, z - 0.23, 0.052, 0.95, 0.052)
    for (let j = -3; j <= 3; j++)
      box(j % 2 ? c : ivory, x + j * 0.196, quay + 1.14, z, 0.199, 0.098, 1.09, 0, 0.29)
    sign(tag, x, quay + 0.85, z + 0.523, 0.87, 0.268, '#a9321b')
    lantern(x + 0.541, quay + 0.8, z + 0.41, 0.166)
    cyl(ink, x + 0.24, quay + 0.56, z, 0.34, 0.213)
    cyl(0xc7411c, x + 0.24, quay + 0.673, z, 0.32, 0.035)
    for (let j = 0; j < 12; j++) {
      const t = x + rnd(-0.49, -0.08)
      ball(pick([0xe74612, 0x6ea625, gold]), t, quay + 0.534, z + rnd(-0.22, 0.223), 0.116)
    }
    steamSources.push([x + 0.24, quay + 0.71, z])
    person(() => [x, quay, z - 0.42, -pi / 2], 'shop')
  }
  // Lantern string above the snack stalls.
  for (let i = 0; i < 13; i++) {
    const x = -13.3 + i * 0.46
    const y = 3.54 - 0.44 * sin((i * pi) / 12)
    if (i < 12)
      rod(
        ink,
        [x, y, street(x) - 1.65],
        [x + 0.46, 3.54 - 0.44 * sin(((i + 1) * pi) / 12), street(x + 0.46) - 1.65],
        0.019,
      )
    if (i === 0 || i === 12) cyl(0x764229, x, 2.51, street(x) - 1.65, 0.069, 2.38)
    else lantern(x, y - 0.16, street(x) - 1.65, 0.212)
  }
}
function teahouse() {
  const cx = -12.2,
    y = 1.348,
    z = 7.238
  for (let i = -10; i <= 10; i++)
    box(i % 2 ? 0xbd7946 : 0xcd8b55, cx + i * 0.223, y - 0.093, z, 0.217, 0.182, 2.52)
  for (const s of [-1, 1]) {
    const x = cx + s * 2.23
    for (let k of [-1, 0, 1]) {
      cyl(0x663b25, x, 0.723, z + k * 1.18, 0.167, 1.52)
      cyl(0xffd788, x, 1.46, z + k * 1.18, 0.181, 0.088)
    }
    railing([x, y, z - 1.2], [x, y, z + 1.22], 0.58, 0.345, 0x5b3221)
  }
  railing([cx - 2.25, y, z + 1.19], [cx + 2.25, y, z + 1.19], 0.47, 0.35, 0x632a17)
  for (let i = 0; i < 3; i++) {
    const x = cx + (i - 1) * 1.44
    cyl(0x974724, x, y + 0.197, z, 0.14, 0.394)
    cyl(0xeca34d, x, y + 0.405, z, 0.722, 0.074)
    if (i !== 1) parasol(x, y, z, i === 0 ? 0xcf412e : 0x328778)
    for (const a of [0, pi, pi / 2]) {
      const X = x + 0.503 * cos(a),
        Z = z + 0.503 * sin(a)
      cyl(0x9c4821, X, y + 0.097, Z, 0.226, 0.195)
      person(() => [X, y, Z, pi - a], 'sit')
      cyl(ivory, x + 0.241 * cos(a), y + 0.5, z + 0.241 * sin(a), 0.134, 0.103)
    }
    if (i === 1) {
      cyl(ink, x, y + 0.525, z, 0.369, 0.161)
      cyl(0xe03a14, x, y + 0.61, z, 0.323, 0.017)
      for (let i = 0; i < 10; i++) {
        const a = i * 2.4,
          r = 0.045 + 0.01 * i
        ball(i % 3 === 0 ? 0x67bc52 : 0xff9033, x + r * cos(a), y + 0.622, z + r * sin(a), 0.06, 0.031, 0.056)
      }
      for (let s of [-1, 1])
        rod(0xdb9551, [x + 0.06, y + 0.6, z - 0.085], [x + 0.14 + s * 0.024, y + 0.9, z - 0.136], 0.014)
      steamSources.push([x, y + 0.63, z])
    }
  }
  // A ginger cat watches the passing boats from a corner of the pier.
  const cat = model(() => {
    const fur = 0xf08523
    ball(fur, 0, 0.146, 0, 0.23, 0.31, 0.256)
    ball(ivory, 0, 0.151, 0.049, 0.15, 0.232, 0.195)
    ball(fur, 0, 0.311, 0.049, 0.253, 0.226, 0.229)
    for (let s of [-1, 1]) {
      stone(fur, 0.078 * s, 0.421, 0.048, 0.085, 0.117, 0.066)
      ball(0x24190d, 0.049 * s, 0.323, 0.146, 0.024)
      ball(ivory, 0.058 * s, 0.048, 0.126, 0.079, 0.072, 0.108)
    }
    ball(0x9e4631, 0, 0.29, 0.165, 0.026)
    rod(fur, [-0.06, 0.038, -0.042], [-0.202, 0.088, -0.131], 0.066)
    rod(fur, [-0.202, 0.088, -0.131], [-0.263, 0.17, -0.093], 0.056)
  })
  cat.position.set(cx + 2.23, y + 0.35, z + 1.17)
  animations.push((t) => (cat.rotation.y = 0.75 * sin(t * 0.745)))
  box(0x582b15, cx, y + 0.235, z + 1.24, 1.62, 0.487, 0.09)
  sign('江边茶馆', cx, y + 0.24, z + 1.298, 1.61, 0.454, '#9c2814')
}
function steam() {
  const puff = painted(64, (ctx) => {
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
    g.addColorStop(0, '#fffdea7b')
    g.addColorStop(1, '#ffffff00')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 64, 64)
  })
  const mat = new T.SpriteMaterial({ map: puff, transparent: true, depthWrite: false })
  steamSources.push([-5.82, 10.21, -3.5], [1.99, 9.66, -3.55])
  for (const [x, y, z] of steamSources) {
    for (let i = 0; i < 5; i++) {
      const mist = new T.Sprite(mat)
      mist.layers.set(1)
      world.add(mist)
      animations.push((t) => {
        const f = (0.235 * t + i * 0.2) % 1
        const k = y > 5 ? 1.52 : 0.87
        mist.position.set(
          x + k * (f * 0.52 + 0.103 * sin(t * 2 + f * 9)),
          y + k * f * 1.59,
          z + k * 0.074 * sin(f * 5),
        )
        mist.scale.setScalar(k * (0.21 + sin(pi * f) * 0.58) * (1 - f ** 4))
      })
    }
  }
}
function birds() {
  for (let j = 0; j < 12; j++) {
    const bird = new T.Group()
    world.add(bird)
    const wings = [-1, 1].map((s) =>
      model(() => {
        tri(0x2b3841, [0.19, 0, 0], [-0.066, 0.127, s * 0.47], [-0.11, 0, 0])
        tri(0x2b3841, [0.04, 0, 0], [-0.175, 0.023, 0], [-0.26, 0.04, 0.06 * s])
      }, bird),
    )
    const shift = pick([-1, 1]) * rnd(0.05, 0.35)
    const size = rnd(0.53, 0.98)
    bird.scale.setScalar(size)
    animations.push((t) => {
      const theta = t * 0.109 + j * 0.52
      bird.position.set(20 * cos(theta), 11.82 + 3 * sin(j * 2.38) + 0.87 * cos(theta * 3), 11.7 * sin(theta))
      bird.rotation.y = Math.atan2(-11.7 * cos(theta), -20 * sin(theta))
      const flap = 0.26 + 0.58 * sin(7 * t + j * 31) * max(0, sin(t * 1.48 + j))
      wings[0].rotation.x = flap + shift
      wings[1].rotation.x = -flap + shift
    })
  }
}
function eastBank() {
  gazebo(12.88, quay, -0.42)
  for (let i = 0; i < 26; i++) {
    const x = rnd(10.7, 15.34),
      z = rnd(-2.88, -1.84)
    tree(x, quay, z, rnd(1.34, 3.32))
  }
  for (let i = 0; i < 15; i++) {
    const x = rnd(11.87, 13.51),
      z = rnd(0.68, 1.438)
    person(() => [x, quay, z, rndFacing(x)], 'shop')
  }
  for (let x of [-19.8, 12.3, 13.42, 14.23]) tree(x, quay, x < 0 ? 1.48 : 1.74, rnd(1.26, 2.34))
}
export function life() {
  teahouse()
  market()
  eastBank()
  crowd()
  steam()
  birds()
}
