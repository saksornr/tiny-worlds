import assert from 'node:assert/strict'
import * as T from 'three'
import { inhabitants } from '../src/life.js'
import { bridge } from '../src/architecture.js'
import { v, makeMesh } from '../src/geometry.js'

// Check the span at the prow, passengers, rower and stern, not only at the
// boat's origin. Both vessels should fit below the arch on each crossing.
const bridgeMesh = makeMesh(new T.MeshBasicMaterial({ side: T.DoubleSide }), (b) =>
  bridge(b, [-3.041, 0.27], [3.021, 5.875], 1.09, 1.582, 1.416),
)
const scene = new T.Scene()
const sim = inhabitants(
  scene,
  bridgeMesh.material,
  () => v(),
  () => v(),
)
const up = v(0, 1, 0),
  ray = new T.Raycaster()
const toLocalWorld = (b, x, z) => v(x, 0, z).applyAxisAngle(up, b.rotation.y).add(b.position)
const points = [
  [-1.51, 0.67],
  [-0.775, 1.31],
  [0, 1.26],
  [0.83, 1.26],
  [1.375, 1.29],
]
const prev = [null, null]
let clearance = Infinity,
  gap = Infinity,
  rate = 0
for (let frame = 0; frame < 462; frame++) {
  sim.tick(frame * 0.1)
  const hulls = sim.boats.map((boat, i) => {
    if (prev[i] !== null) rate = Math.max(rate, 10 * Math.acos(Math.cos(boat.rotation.y - prev[i])))
    prev[i] = boat.rotation.y
    return points.map(([z, h]) => {
      const p = toLocalWorld(boat, 0, z)
      ray.set(p, up)
      const deck = ray.intersectObject(bridgeMesh)[0]
      if (deck) clearance = Math.min(clearance, deck.distance - h)
      return p
    })
  })
  for (const a of hulls[0]) for (const b of hulls[1]) gap = Math.min(gap, a.distanceTo(b))
}
console.log(
  'Minimum sampled vertical clearance',
  clearance.toFixed(2),
  'closest hull centerline samples',
  gap.toFixed(2),
  'maximum yaw rate',
  rate.toFixed(2),
)
assert(clearance > 0.1 && clearance < 2)
assert(gap > 1.05)
assert(rate < 1.45)
