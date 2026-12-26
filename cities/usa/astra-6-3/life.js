import { at, box, ball, beam, shape, cyl, fleet, pi, sin, cos, r, sides, choose, mix, V } from './kit.js'
import { iron, white, brass, wood } from './garden.js'
import { bridgePoint, span, grade } from './bridge.js'
import { height, cityPoint, yaw, walks } from './city.js'

const dark = 0x263940,
  glass = 0x35576a,
  red = 0xe6492c,
  yellow = 0xffbd28
const mod = (t, n) => ((t % n) + n) % n
function car(col, van = false) {
  box(0, 0.267, 0, 0.75, 0.289, 1.505, col)
  box(0, 0.496, -0.096, 0.67, 0.291, van ? 1.191 : 0.881, glass)
  box(0, 0.663, -0.129, 0.675, 0.072, van ? 1.147 : 0.806, van ? white : col)
  if (van) box(0, 0.53, -0.336, 0.7, 0.317, 0.715, col)
  for (let s of sides) {
    box(s * 0.213, 0.311, 0.761, 0.164, 0.098, 0.032, 0xfff3af)
    box(s * 0.241, 0.312, -0.761, 0.123, 0.076, 0.038, 0xfa3922)
    box(s * 0.334, 0.544, -0.094, 0.028, 0.242, 0.064, col)
    for (let k of sides) cyl(s * 0.352, 0.16, k * 0.477, 0.156, 0.112, dark, 8, 1, 0, pi / 2)
  }
  if (col === yellow) box(0, 0.759, 0, 0.298, 0.128, 0.159, white)
}
function trolley(color) {
  box(0, 0.217, 0, 1.06, 0.229, 2.97, dark)
  box(0, 0.46, 0, 0.922, 0.32, 2.851, color)
  box(0, 0.626, 0, 0.957, 0.066, 2.879, yellow)
  box(0, 0.98, -0.395, 0.891, 0.667, 1.834, 0x395563)
  box(0, 1.329, 0, 1.006, 0.139, 2.93, color)
  box(0, 1.446, 0, 1.181, 0.156, 3.203, 0xffedae)
  box(0, 1.596, 0, 0.737, 0.17, 2.794, wood)
  box(0, 1.693, 0, 0.857, 0.091, 2.87, 0xfff6cf)
  for (const s of sides) {
    for (let i = 0; i <= 6; i++) box(s * 0.455, 0.953, -1.355 + i * 0.45, 0.063, 0.609, 0.051, 0xfaba47)
    for (let a of sides) cyl(s * 0.273, 0.183, a * 0.971, 0.169, 0.119, iron, 8, 1, 0, pi / 2)
    box(s * 0.528, 0.301, 0.853, 0.23, 0.084, 1.03, wood)
    box(0, 0.916, s * 1.354, 0.066, 0.684, 0.095, brass)
    box(0, 1.272, s * 1.471, 0.7, 0.197, 0.066, 0x2c4244)
    cyl(0, 0.594, s * 1.456, 0.126, 0.09, brass, 10, 1, pi / 2)
    cyl(0, 0.594, s * 1.521, 0.076, 0.07, white, 9, 1, pi / 2)
    box(s * 0.235, 0.747, 0.949, 0.262, 0.479, 0.239, s > 0 ? 0x44888b : 0xd86637)
    ball(s * 0.235, 1.068, 0.95, 0.261, 0.277, 0.277, 0xe8a775)
    cyl(s * 0.235, 1.194, 0.95, 0.133, 0.106, 0x512c1f, 7)
  }
}
function cityPose(m, u, v, angle, offset = 0) {
  m.position.set(...cityPoint(u, height(u, v) + offset, v))
  let a = 0.615 * sin(angle),
    b = 0.615 * cos(angle)
  const up = height(u + a, v + b) - height(u - a, v - b)
  m.rotation.set(-Math.atan(up / 1.23), yaw + angle, 0, 'YXZ')
}
export const cableU = (t, i = 0) => mod(30 + t * 2.18 + i * 24, 96) - 48
function traffic() {
  const fleetColors = [red, 0x377bad, white, yellow, 0x54b7b2, 0x233c53, 0xeff1db, 0xf58442]
  const routes = fleetColors.map(() => [])
  function add(route) {
    choose(routes).push(route)
  }
  for (let side of sides) {
    for (let lane of [0, 1]) {
      const speed = side * (3.03 + lane * 0.797)
      const n = lane ? 8 : 6
      for (let i = 0; i < n; i++) {
        const phase = ((i + r(0.1, 0.73)) * 88) / n
        add((t, m) => {
          const x = mod(phase + t * speed, 88) - 44
          m.position.set(...bridgePoint(x, grade(x) + 0.012, side * (lane ? 1.221 : 0.432)))
          m.rotation.set(
            -Math.atan2(grade(x + 0.58 * side) - grade(x - 0.58 * side), 1.16),
            span()[3] + (side * pi) / 2,
            0,
            'YXZ',
          )
        })
      }
    }
    // Stagger cross traffic by half a block at intersections.
    for (let z of [3, 15, 39, 51, -9]) {
      let start = z < 0 ? 30 : -54,
        blocks = z < 0 ? 3 : 10
      for (let i = 0; i < blocks; i++) {
        if (r() < 0.35) continue
        const phase = i * 12 + r(-0.867, 0.867)
        add((t, m) => {
          const x = start + mod(phase + t * 2.18 * side, 12 * blocks)
          cityPose(m, x, z + 0.764 * side, (side * pi) / 2, 0.019)
        })
      }
    }
    for (let x = -42; x <= 54; x += 12) {
      let start = x >= 30 || x <= -30 ? -9 : 3,
        blocks = x >= 54 ? 4 : 5
      if (x < 30 && x > -30) blocks = 4
      for (let i = 0; i < blocks; i++) {
        if (r() < 0.248) continue
        const phase = i * 12 + 6 + r(-1.33, 1.33)
        add((t, m) => {
          const z = start + mod(phase + t * 2.18 * side, 12 * blocks)
          cityPose(m, x - side * 0.736, z, side > 0 ? 0 : pi, 0.023)
        })
      }
    }
    fleet(
      () => trolley(side > 0 ? 0xad3125 : 0x156957),
      4,
      (t, i, m) => {
        const u = side * cableU(t, i)
        cityPose(m, u, 27 + 0.682 * side, (side * pi) / 2, 0.068)
      },
    )
  }
  routes.forEach((cars, k) =>
    fleet(
      () => car(fleetColors[k], k >= 6),
      cars.length,
      (t, i, m) => {
        m.scale.x = 0.94
        cars[i](t, m)
      },
    ),
  )
}
function pedestrians() {
  const skin = [0xffbf8a, 0x935238, 0xc8774b, 0xed9b68, 0xffc491]
  const shirts = [0xffb335, 0xd55838, 0x136685, 0xf9e6c3, 0x308e77, 0xc43d41, 0x4e89b7, 0xf57e53]
  const walkers = walks.filter((w) => w.z < 41 && Math.abs(w.x) < 50)
  const groups = shirts.map(() => [])
  walkers.forEach((w, index) => {
    w.size = r(0.82, 1.15)
    w.length = Math.hypot(w.X - w.x, w.Z - w.z)
    w.a = Math.atan2(w.X - w.x, w.Z - w.z)
    w.pos = V()
    choose(groups).push(w)
  })
  const pose = (w, m) => {
    m.position.copy(w.pos)
    m.rotation.set(0, w.angle, 0, 'YXZ')
    m.scale.setScalar(w.size)
  }
  // A lead batch computes the shared pose before the arms and legs.
  fleet(
    () => box(0, 0.217, 0, 0.133, 0.068, 0.108, 0x2d445f),
    walkers.length,
    (t, i, m) => {
      const w = walkers[i]
      let f = mod((t * w.speed) / w.length + w.phase * 2, 2)
      let a = f < 1 ? f : 2 - f
      let x = mix(w.x, w.X, a),
        z = mix(w.z, w.Z, a)
      // Keep to one side of the promenade while passing walkers coming back.
      const shift = 0.118 * sin(a * pi) * (f < 1 ? 1 : -1)
      if (w.offset > 0.15 || (w.z > 17 && w.z < 18)) {
        x += shift * cos(w.a)
        z -= shift * sin(w.a)
      }
      w.angle = yaw + w.a + (f >= 1 ? pi : 0)
      w.stride = sin(w.phase * 22 + t * w.speed * 16)
      w.pos.set(...cityPoint(x, height(x, z) + w.offset + 0.018 * Math.abs(w.stride), z))
      pose(w, m)
    },
    false,
  )
  groups.forEach((group, j) => {
    fleet(
      () => {
        box(0, 0.334, 0, 0.167, 0.219, 0.131, shirts[j])
        ball(0, 0.522, 0.021, 0.186, 0.199, 0.191, skin[j % 5])
        ball(0, 0.58, 0, 0.194, 0.121, 0.188, j % 3 ? 0x502f23 : 0x252832)
        if (j === 0 || j === 3 || j === 7) cyl(0, 0.612, 0.027, 0.116, 0.071, shirts[j], 8)
        if (j % 3 === 1) box(0, 0.317, -0.086, 0.144, 0.153, 0.09, 0x613e31)
      },
      group.length,
      (t, i, m) => pose(group[i], m),
    )
  })
  for (const s of sides) {
    for (const arm of [false, true]) {
      fleet(
        () => {
          if (arm) {
            box(0.101 * s, -0.077, 0, 0.048, 0.164, 0.068, 0xf1ac71)
          } else {
            box(0.044 * s, -0.086, 0, 0.064, 0.192, 0.078, 0x2d445f)
            box(0.044 * s, -0.188, 0.016, 0.073, 0.048, 0.103, 0x3f3434)
          }
        },
        walkers.length,
        (t, i, m) => {
          let w = walkers[i]
          pose(w, m)
          m.rotation.x = w.stride * s * (arm ? -0.56 : 0.615)
          m.position.y += (arm ? 0.387 : 0.216) * w.size
        },
        false,
      )
    }
  }
}
function ferry() {
  box(0, 0.358, 0, 1.996, 0.632, 5.16, 0x24415b)
  box(0, 0.465, 0, 2.041, 0.106, 5.18, red)
  box(0, 0.71, 0, 2.094, 0.152, 5.38, white)
  box(0, 0.923, 0, 1.866, 0.497, 4.2, white)
  box(0, 1.245, 0, 1.845, 0.521, 4.2, glass)
  box(0, 1.537, -0.12, 2.051, 0.172, 4.688, white)
  box(0, 1.794, 0.908, 1.52, 0.41, 1.669, glass)
  box(0, 2.094, 0.91, 1.771, 0.196, 1.959, white)
  box(0, 1.97, -1.135, 0.721, 0.696, 0.704, red)
  box(0, 2.271, -1.135, 0.736, 0.214, 0.715, iron)
  cyl(0, 2.417, 0.885, 0.038, 0.83, iron, 6)
  for (let s of sides) {
    for (let i = -3; i <= 3; i++) box(s * 0.919, 1.246, 0.64 * i, 0.068, 0.478, 0.082, white)
    box(s * 0.918, 0.958, 0, 0.063, 0.098, 5.19, white)
    box(s * 0.616, 0.45, -2.549, 0.38, 0.46, 0.267, iron)
  }
}
function sailboat(color) {
  box(0, 0.17, 0, 1.044, 0.366, 2.867, white)
  box(0, 0.138, 0, 1.072, 0.141, 2.89, color)
  box(0, 0.437, 0, 0.742, 0.226, 0.916, wood)
  cyl(0, 2.161, 0, 0.041, 3.777, white, 6)
  // Two very thin, tapered pennants form the jib and mainsail.
  shape('roof', 0, 2.319, -0.682, 0.119, 3.187, 1.504, white, 0, 0.338)
  shape('roof', 0, 1.859, 0.653, 0.118, 2.348, 1.398, color, 0, -0.434)
  box(0, 3.911, -0.241, 0.081, 0.156, 0.489, color)
}
function boats() {
  const positions = []
  function boat(model, path, size, wake = 1) {
    const obj = { p: V(), dir: 0, size, wake }
    positions.push(obj)
    fleet(model, 1, (t, i, m) => {
      const [x, z] = path(t),
        [X, Z] = path(t + 0.11)
      const a = Math.atan2(X - x, Z - z)
      obj.p.set(x, 0.042 * sin(t * 1.67 + x), z)
      obj.dir = a
      m.position.copy(obj.p)
      m.rotation.set(0.027 * sin(t + x), a, 0.049 * sin(t * 1.881 + z), 'YXZ')
      m.scale.setScalar(size)
    })
  }
  boat(
    ferry,
    (t) => {
      let a = t * 0.058 + 1.82,
        x = -8 + 19 * cos(a)
      return [x, -3 + 5.592 * sin(a) - 0.134 * x]
    },
    0.832,
    1.47,
  )
  for (const [x, z, rad, s, phase, col] of [
    [-16.45, -11.4, 3.16, 0.92, red],
    [-22.5, 8.5, 3.12, 0.76, 0xf3c243],
    [17.81, -12.53, 1.48, 0.85, 0x3e86a0],
    [-4, -2.91, 3.48, 0.73, 0xf7ba36],
    [-34.5, -16.3, 6.2, 0.85, white],
    [4.55, -33, 4.34, 0.84, red],
    [-46, -28, 8, 0.95, 0x3b94a8],
    [18, -22, 2.8, 0.78, red],
  ].map(([x, z, r, s, c]) => [x, z, r, s, r * 0.65, c])) {
    boat(
      () => sailboat(col),
      (t) => [x + rad * cos(t * 0.109 + phase), z + rad * 0.538 * sin(t * 0.109 + phase)],
      s,
      0.84,
    )
  }
  fleet(
    () => ball(0, 0, 0, 0.164, 0.081, 0.919, 0xcaf6e9),
    positions.length * 26,
    (t, i, m) => {
      const boat = positions[Math.floor(i / 26)],
        s = i % 2 ? 1 : -1
      let f = mod((i % 13) / 13 + t * 0.494, 1),
        a = boat.dir
      const w = boat.size * boat.wake,
        x = w * s * (0.64 + f * 1.01),
        z = -w * (0.53 + f * 4.21)
      m.position.set(boat.p.x + x * cos(a) + z * sin(a), 0.047, boat.p.z - x * sin(a) + z * cos(a))
      m.scale.setScalar(w * 1.17 * (1 - f * 0.81))
      m.rotation.y = a - s * 0.291
    },
    false,
  )
  for (const [x, z] of [
    [-16, 0.06],
    [-25, -10.51],
    [16, -17.8],
    [-30.5, 5.57],
    [1.216, -10.97],
  ]) {
    cyl(x, 0.219, z, 0.241, 0.442, red, 9, 0.71)
    cyl(x, 0.527, z, 0.101, 0.255, white, 8)
  }
}
function gulls() {
  const count = 21
  for (let s of sides) {
    fleet(
      () => {
        beam(0, 0, 0, s * 0.341, 0.123, -0.074, 0.058, white, 0.122)
        beam(s * 0.341, 0.123, -0.074, s * 0.639, 0.036, -0.168, 0.044, white, 0.091)
        beam(s * 0.601, 0.042, -0.161, s * 0.748, -0.041, -0.201, 0.039, iron, 0.076)
        if (s === 1) ball(0, 0, 0, 0.164, 0.133, 0.52, white)
      },
      count,
      (t, i, m) => {
        let a = t * 0.171 + i * 3.283,
          d = 5 + (i % 7)
        const x = [-14, -34, 13, -2][i % 4] + cos(a) * d
        const y = 6 + (i % 6) * 1.277 + sin(t * 0.58 + i) * 0.421
        const z = [-3, 3, -10, 13][i % 4] + sin(a) * d
        m.scale.setScalar(0.53 + (i % 4) * 0.096)
        m.position.set(x, y, z)
        m.rotation.set(0, -a, 0.172 + s * (0.244 + 0.19 * sin(t * 0.56 + i)) * sin(t * 5.312 + i), 'YXZ')
      },
      false,
    )
  }
}
export function life() {
  traffic()
  pedestrians()
  boats()
  gulls()
}
