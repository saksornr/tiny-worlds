import * as T from 'three'
import { PI, TAU, cos, sin, abs, clamp, rand, pick, v, makeMesh, space, curve, shade } from './geometry.js'

const ink = 0x261c22,
  skin = 0xffc188,
  cream = 0xffe0a0,
  wood = 0x773f24,
  gold = 0xffb539
const robes = [0x1c8180, 0xd73226, 0x5095c6, 0xf0912b, 0x86375d, 0xe76d82, 0x3a555e, 0xc54524]
export function inhabitants(scene, material, redPath, whitePath) {
  const ticks = [],
    boats = [],
    fish = []
  const build = (fn) => makeMesh(material, fn)
  // Small local contact shadows stay attached to the actors on sloped paths.
  const shadeMat = new T.ShaderMaterial({
    vertexShader:
      'varying vec2 q;void main(){q=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:
      'varying vec2 q;void main(){gl_FragColor=vec4(.06,.04,.03,.39*(1.-smoothstep(.024,.246,dot(q,q))));}',
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -2,
  })
  function contact(parent, w, h, y) {
    const m = new T.Mesh(new T.PlaneGeometry(w, h), shadeMat)
    m.position.y = y
    m.rotation.x = -PI / 2
    parent.add(m)
    return m
  }
  function person(index, style = 'walk', hat = 'bun', scale = 1) {
    const root = new T.Group(),
      body = new T.Group(),
      legs = [],
      arms = []
    root.add(body)
    root.scale.setScalar(scale)
    const color = robes[index % robes.length],
      dress = index % 2 === 1
    const actor = build((b) => {
      b.cyl(0, 0.4, 0, 0.125, dress ? 0.21 : 0.162, dress ? 0.438 : 0.263, color, 10)
      b.cyl(0, 0.558, 0, 0.162, 0.119, 0.226, color, 10)
      b.cyl(0, 0.463, 0, 0.147, 0.143, 0.063, dress ? 0xfac44c : ink)
      b.rod([-0.107, 0.681, 0.048], [0.091, 0.485, 0.108], 0.021, cream)
      b.rod([0.112, 0.667, 0.06], [0.004, 0.569, 0.152], 0.019, cream)
      b.ball(0, 0.815, 0, 0.153, 0.16, 0.14, skin, 10)
      b.ball(0, 0.877, -0.034, 0.166, 0.15, 0.159, ink, 10)
      for (const s of [-1, 1]) b.ball(0.057 * s, 0.82, 0.126, 0.014, 0.019, 0.011, ink, 6)
      if (hat === 'straw') {
        b.cyl(0, 1.011, 0, 0.04, 0.312, 0.167, 0xe0a143, 14)
        b.cyl(0, 0.937, 0, 0.286, 0.316, 0.028, 0xffd27b, 14)
      } else {
        b.ball(0, 1.03, -0.059, 0.097, 0.107, 0.097, ink)
        b.cyl(0, 1.02, -0.059, 0.099, 0.099, 0.024, gold, 8)
        if (dress) {
          b.rod([-0.143, 1.04, -0.063], [0.137, 1.095, -0.062], 0.01, gold)
          b.ball(0.141, 1.09, -0.053, 0.041, 0.037, 0.039, 0xff7577)
          b.ball(0, 0.711, -0.118, 0.087, 0.186, 0.078, ink)
        }
      }
      if (hat === 'parasol') {
        b.rod([0.151, 0.528, 0.18], [0.169, 1.354, -0.261], 0.016, wood)
        b.local(0.154, 1.222, -0.225, 0, 1, () => {
          b.cyl(0, 0, 0, 0.063, 0.569, 0.19, index === 5 ? 0xee4d31 : 0xffc251, 16, [-0.28, 0, 0])
          b.cyl(0, 0.129, -0.024, 0.044, 0.042, 0.106, wood, 8)
          for (let j = 0; j < 16; j++) {
            const a = (TAU * j) / 16
            b.rod(
              [0, 0.108, -0.023],
              [0.575 * sin(a), -0.082 + 0.159 * cos(a), 0.552 * cos(a)],
              0.009,
              cream,
            )
          }
        })
      }
    })
    body.add(actor)
    for (const s of [-1, 1]) {
      const arm = build((b) => {
        b.cyl(0, -0.14, 0, 0.063, 0.092, 0.3, color, 8)
        b.cyl(0, -0.281, 0, 0.093, 0.096, 0.042, cream, 8)
        b.ball(0, -0.335, 0, 0.052, 0.065, 0.059, skin)
      })
      arm.position.set(0.16 * s, 0.631, 0)
      arm.rotation.z = 0.117 * s
      arms.push(arm)
      body.add(arm)
      const leg = build((b) => {
        b.cyl(0, -0.146, 0, 0.062, 0.049, 0.28, 0x3d3130, 7)
        b.ball(0, -0.275, 0.029, 0.062, 0.059, 0.109, ink)
      })
      leg.position.set(s * 0.073, 0.32, 0)
      legs.push(leg)
      body.add(leg)
    }
    const phase = rand(0, 6)
    if (style === 'sit') {
      legs.forEach((l) => (l.rotation.x = -1.51))
      root.add(
        build((b) => {
          b.cyl(0, 0.131, 0, 0.197, 0.175, 0.265, wood)
        }),
      )
    }
    ticks.push((t) => {
      const a = sin(t * 6.2 + phase),
        walking = style === 'walk',
        rowing = style === 'row'
      body.position.y =
        (walking ? 0.037 * abs(a) : 0.012 * sin(2 * t + phase)) - (style === 'sit' ? 0.094 : 0)
      body.rotation.x = rowing ? 0.128 * sin(t * 2.6) : 0.034 * sin(1.76 * t + phase)
      if (walking) {
        legs[0].rotation.x = a * 0.58
        legs[1].rotation.x = -a * 0.58
      }
      arms[0].rotation.x = walking
        ? -a * 0.369
        : rowing
          ? -1.2 - 0.42 * sin(t * 2.6)
          : -0.938 + 0.392 * sin(t * 2.775 + phase)
      arms[1].rotation.x =
        hat === 'parasol'
          ? -1.38
          : walking
            ? a * 0.369
            : rowing
              ? -1.09 + 0.24 * sin(t * 2.6)
              : -0.613 + 0.118 * sin(t * 1.5 + phase)
    })
    return root
  }
  function walk(p, fn, speed, phase, off = 0) {
    scene.add(p)
    const shadow = contact(p, 0.52, 0.36, 0.016)
    ticks.push((t) => {
      const x = (phase + t * speed) % 2,
        u = x > 1 ? 2 - x : x
      const pt = fn(u, off),
        d = fn(Math.min(1, u + 0.004), off).sub(fn(Math.max(0, u - 0.004), off))
      const turn = clamp(((x + 0.018) % 1) / 0.036)
      const yaw = Math.atan2(d.x, d.z)
      let angle = x < 1 ? 0 : PI
      if (x < 0.018 || x > 1.982) angle = PI + PI * turn
      if (abs(x - 1) < 0.018) angle = PI * turn
      p.position.copy(pt)
      p.rotation.y = yaw + angle
      shadow.rotation.x = -PI / 2 - Math.atan2(d.y, Math.hypot(d.x, d.z)) * Math.cos(angle)
    })
  }
  walk(person(5, 'walk', 'parasol'), redPath, 0.063, 0.37, -0.272)
  walk(person(0, 'walk', 'straw'), redPath, 0.072, 1.194, 0.255)
  walk(person(3, 'walk', 'bun', 0.73), redPath, 0.063, 0.281, -0.272)
  walk(person(2, 'walk', 'straw', 0.92), whitePath, 0.097, 0.4)
  for (const [i, x, y, z, r, style, hat] of [
    [4, -7.618, 1.061, -0.19, -1.816, 'sit'],
    [1, -9.048, 1.061, -0.242, 1.738, 'sit'],
    [6, -5.337, 1.19, -1.778, 1.2, 'talk', 'straw'],
    [3, -4.431, 1.19, -1.627, -1.991, 'talk'],
    [2, -1.626, 1.878, -2.452, 0.45, 'talk'],
    [1, 4.295, 0.987, 6.318, 1.544, 'talk', 'parasol'],
    [6, 5.157, 0.986, 6.083, -1.36, 'talk'],
    [1, -7.43, 0.727, 6.526, 0.875, 'sit'],
    [4, 9.437, 0.96, 3.922, -0.54, 'talk'],
  ]) {
    const p = person(i, style, hat, 0.965)
    scene.add(p)
    p.position.set(x, y, z)
    p.rotation.y = r
    contact(p, 0.58, 0.407, 0.016)
  }
  const route = curve(
    [
      [-4.24, 0, 4.803],
      [-2.43, 0, 4.117],
      [-0.296, 0, 2.839],
      [2.57, 0, 1.126],
      [4.941, 0, 0.556],
      [6.646, 0, 0.754],
      [7.504, 0, 1.712],
      [6.998, 0, 2.464],
      [5.643, 0, 2.973],
      [2.582, 0, 2.738],
      [0.491, 0, 3.537],
      [-2.551, 0, 6.669],
      [-1.83, 0, 8.015],
      [1.355, 0, 8.935],
      [2.573, 0, 10.072],
      [1.693, 0, 11.254],
      [-0.178, 0, 11.36],
      [-2.654, 0, 10.025],
      [-4.24, 0, 7.97],
      [-4.601, 0, 6.054],
    ],
    true,
  )
  route.arcLengthDivisions = 720
  function vessel(i) {
    const boat = build((b) => {
      const f = (t) => 1 - 0.829 * (t * 2 - 1) ** 2
      const point = (t, s, y = 0) => [
        s * f(t) * 0.495,
        0.316 + 0.242 * (t * 2 - 1) ** 4 + y,
        (t - 0.5) * 3.348,
      ]
      for (const side of [-1, 1]) {
        b.surface(
          24,
          3,
          (u, v) => {
            const p = point(u, side, v * 0.416 - 0.418)
            p[0] *= 0.544 + 0.456 * v
            return p
          },
          wood,
        )
        b.path(
          space(24, (u) => point(u, side)),
          0.054,
          0xb56b38,
          7,
        )
        b.path(
          space(24, (u) => point(u, side, -0.083)),
          0.021,
          0xffb955,
        )
      }
      for (let k = 0; k < 25; k++) {
        const t = (k + 0.5) / 25
        b.box(
          0,
          point(t, 0)[1] - 0.089,
          (t - 0.5) * 3.32,
          0.944 * f(t),
          0.05,
          0.128,
          shade(0xc6884a, rand(0.8, 1.03)),
        )
      }
      if (i === 0) {
        const arch = (u, t) => [0.53 * cos(u * PI), 0.491 + 0.672 * sin(PI * u), 0.06 + t * 1.064]
        b.surface(16, 4, arch, 0xd19b52)
        for (let j = 0; j < 9; j++)
          b.path(
            space(14, (u) => arch(u, j / 8)),
            j % 4 === 0 ? 0.033 : 0.012,
            j % 4 === 0 ? 0x60371e : 0xe7be77,
          )
      } else {
        for (let k = 0; k < 3; k++)
          b.cyl(k * 0.19 - 0.211, 0.412, 0.737 + sin(4 * k) * 0.219, 0.157, 0.129, 0.274, 0xc5803c, 8)
      }
      b.cyl(0, 0.765, 1.354, 0.017, 0.022, 0.683, wood, 7)
      b.glow = 1.175
      b.ball(0, 1.039, 1.354, 0.113, 0.143, 0.113, 0xff4d12, 9)
      b.glow = 0
      b.cyl(0, 1.18, 1.354, 0.065, 0.065, 0.042, wood, 6)
    })
    const rower = person(i ? 0 : 6, 'row', 'straw', 0.837)
    rower.position.set(0, 0.26, -0.775)
    boat.add(rower)
    contact(rower, 0.52, 0.411, 0.014)
    if (i === 1) {
      const passenger = person(1, 'sit', 'bun', 0.75)
      passenger.position.set(0, 0.236, 0.217)
      passenger.rotation.y = 2.48
      boat.add(passenger)
    }
    const oar = build((b) => {
      b.rod([-0.344, 0.428, 0], [0.88, -0.89, 0], 0.024, wood)
      b.ball(0.85, -0.877, 0, 0.069, 0.327, 0.04, wood, 7, [0, 0, 0.732])
    })
    oar.position.set(0.218, 0.719, -0.536)
    boat.add(oar)
    scene.add(boat)
    boats.push(boat)
    ticks.push((t) => {
      const u = (t * 0.022 + (i ? 0.521 : 0.676) + 0.002 * sin(t * 0.94 + i)) % 1,
        pt = route.getPointAt(u),
        d = route.getPointAt((u + 0.023) % 1).sub(route.getPointAt((u + 0.977) % 1))
      boat.position.copy(pt)
      boat.position.y = 0.018 * sin(3.08 * t + i)
      boat.rotation.set(0.017 * sin(t * 1.886), Math.atan2(d.x, d.z), 0.034 * sin(t * 2.76 + i), 'YXZ')
      oar.rotation.y = 0.71 * sin(2.6 * t)
      oar.rotation.z = 0.16 * cos(2.6 * t)
    })
  }
  vessel(0)
  vessel(1)
  const areas = [
    [-2.108, 7.794, 2.16, 1.367],
    [0.046, 9.683, 2.79, 1.57],
    [-5.152, 3.131, 1.759, 0.896],
    [4.686, 1.812, 2.485, 1.34],
    [1.88, 3.996, 1.153, 0.981],
  ]
  for (let i = 0; i < 28; i++) {
    const c = pick([0xfc4b16, 0xff7025, 0xffb729, 0xff441c]),
      base = i % 5 === 0 ? 0x354445 : i % 3 === 0 ? c : 0xfff2cd
    const koi = build((b) => {
      b.surface(
        12,
        14,
        (u, t) => {
          const width = Math.sqrt(Math.max(0, 1 - (2 * t - 1) ** 2)) * (0.64 + t * 0.598)
          const r = sin(TAU * u)
          const spot = (t > 0.645 && t < 0.885) || (t > 0.286 && t < 0.516 && r < 0.52)
          const tint = spot ? (t < 0.55 && i % 3 === 0 ? 0xffefca : c) : base
          return [0.125 * width * r, 0.098 * width * cos(TAU * u), (t - 0.5) * 0.683, tint]
        },
        base,
        true,
      )
      for (const j of [-1, 1]) {
        b.ball(j * 0.126, 0, 0.047, 0.076, 0.027, 0.105, base, 6, j * 0.55)
        b.ball(0.064 * j, 0.039, 0.243, 0.017, 0.016, 0.016, ink, 6)
      }
    })
    const tail = build((b) => {
      for (const s of [-1, 1]) b.ball(0.042 * s, 0, -0.079, 0.048, 0.026, 0.137, c, 6, -s * 0.438)
    })
    tail.position.z = -0.275
    koi.add(tail)
    scene.add(koi)
    fish.push(koi)
    contact(koi, 0.429, 0.821, -0.026)
    const [x, z, rx, rz] = areas[i % areas.length],
      a = rand(0, TAU),
      vel = rand(0.28, 0.63),
      r = rand(0.48, 1.04)
    koi.scale.setScalar(rand(0.727, 1.176))
    ticks.push((t) => {
      const u = t * vel + a
      koi.position.set(x + rx * r * cos(u), 0.036 + 0.007 * sin(u * 5), z + rz * r * sin(u))
      koi.rotation.y = Math.atan2(-rx * sin(u), rz * cos(u)) + 0.123 * sin(9 * t + a)
      tail.rotation.y = sin(9 * t + a) * 0.496
    })
  }
  let spot = null,
    feeding = []
  const crumbs = Array.from({ length: 12 }, () => {
    const m = build((b) => b.rock(0, 0, 0, 0.047, 0.036, 0.041, 0xffcd6e))
    scene.add(m)
    m.visible = false
    return m
  })
  function feed(p, t) {
    spot = p.clone()
    feeding = fish
      .map((f, i) => [i, f.position.distanceTo(p)])
      .sort((a, b) => a[1] - b[1])
      .slice(0, 9)
    crumbs.forEach((c, i) => {
      c.position.set(p.x + rand(-0.498, 0.498), 0.085, p.z + rand(-0.48, 0.48))
      c.visible = true
    })
    spot.time = t
  }
  function tick(t) {
    ticks.forEach((fn) => fn(t))
    if (spot) {
      const age = t - spot.time
      crumbs.forEach((c, i) => {
        c.visible = age < 1.36 + i * 0.291
        c.position.y = 0.084 + 0.025 * sin(t * 3 + i)
      })
      feeding.forEach(([i, d], j) => {
        const k = clamp(age / (0.718 + d * 0.32)) * clamp((8 - age) * 0.4),
          f = fish[i],
          a = j * 2.4 + t * 1.018
        const dest = v(spot.x + 0.596 * cos(a), 0.049, spot.z + 0.596 * sin(a)),
          from = f.position.clone()
        f.position.lerp(dest, k * k * (3 - 2 * k))
        if (k > 0.05)
          f.rotation.y =
            k > 0.96 ? a * -1 - PI / 2 : Math.atan2(dest.x - from.x, dest.z - from.z) + (age > 5.5 ? PI : 0)
      })
      if (age > 8) spot = null
    }
    // Hide below the surface when a hull approaches.
    for (const f of fish)
      for (const b of boats) {
        const dx = f.position.x - b.position.x,
          dz = f.position.z - b.position.z,
          a = b.rotation.y
        const r = Math.hypot(cos(a) * dx - sin(a) * dz, (sin(a) * dx + cos(a) * dz) * 0.408)
        f.position.y -= clamp((1.051 - r) * 2.9) * 0.22
      }
  }
  return { boats, feed, tick }
}
