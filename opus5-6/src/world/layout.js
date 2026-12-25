// The map. x runs east, z runs south (towards the opening view), water sits at y = 0.
// One person is about 0.8 units tall.
import { clamp, lerp, smooth, fbm2, noise2, distPoly, distSeg } from '../core/util.js';

export const R = 22;            // radius of the water inside the tray
export const BED = -1.15;       // depth of the porcelain floor
export const GROUND = 0.52;     // height of level ground

// Each island is a handful of overlapping circles [x, z, r].
const LAND = [
  [4, -9, 6.8], [-3, -11.5, 5.6], [10, -7.6, 4.8], [-9, -10, 4.8], [-12.4, -6, 3.1], [-6.6, -6.2, 3.1], [-1.2, -6.8, 3.1],     // north
  [-6, 8.5, 5.6], [-11, 7.6, 4.3], [1.2, 10.6, 5.3], [-3, 12.6, 4.6],                    // south
  [12.8, 6.4, 3.7], [14.9, 4.8, 2.1],                                                      // tea isle
];
export const NORTH = { x: 4.8, z: -9.8 };
export const SOUTH = { x: -7.3, z: 8.0 };
export const TEA = { x: 13.0, z: 6.3 };
export const POND = { x: 1.8, z: 10.5, rx: 2.35, rz: 1.85 };
export const POOL = { x: -4.3, z: -8.1, rx: 1.9, rz: 1.5 };
export const STREAM = [[-6.2, -9.3], [-4.3, -7.9], [-4.1, -5.6], [-5.0, -3.4], [-5.2, -1.6]];
export const FALL = { x: -6.55, z: -9.75, top: 3.7 };

// Peaks: x, z, height, radius, seed
export const PEAKS = [
  [-9.1, -12.0, 8.2, 3.3, 3], [-6.0, -13.9, 6.4, 2.7, 11, 0.8], [-12.4, -10.2, 5.6, 2.6, 23, 0.72],
  [-3.1, -15.2, 4.1, 2.1, 31], [-7.6, -10.9, 4.3, 1.9, 47], [-14.4, -7.4, 2.7, 1.5, 59],
];

export const BRIDGE = { ax: -2.9, az: 4.4, bx: 0.35, bz: -4.05, w: 1.7, h: 2.55 };
export const SLAB = { ax: -2.9, az: -5.15, bx: -5.5, bz: -4.6, w: 1.0, h: 0.35 };
export const ZIGZAG = [[5.5, 9.6], [7.1, 9.6], [7.1, 8.0], [8.7, 8.0], [8.7, 6.6], [10.1, 6.6]];
export const ZIG_Y = 0.55;
export const GATE = { x: 10.7, z: -6.8 };   // moon gate in the white wall
export const DOCK = { x: -2.0, z0: 16.0, z1: 18.3 };

export const PATHS = {
  spine: [[-2.0, 16.2], [-2.1, 13.4], [-1.9, 10.6], [-2.4, 7.4], [-2.9, 4.6]],
  hall: [[-2.1, 13.2], [-4.6, 12.6], [-7.3, 12.2], [-7.3, 11.2]],
  hallN: [[-2.6, 5.0], [-5.0, 4.3], [-7.3, 4.6]],
  pond: [[-2.0, 13.0], [0.6, 13.3], [3.0, 13.2], [4.8, 11.9], [5.4, 9.8]],
  tower: [[0.4, -4.2], [1.6, -4.6], [3.4, -4.7], [4.8, -4.7], [4.8, -5.6]],
  court: [[4.8, -4.7], [7.4, -5.0], [9.6, -6.0], [10.8, -6.9], [12.4, -8.2]],
  stream: [[0.4, -4.4], [-1.2, -5.2], [-2.9, -5.15]],
  west: [[-5.5, -4.6], [-7.8, -5.6], [-10.2, -5.6], [-12.6, -5.2]],
  tea: [[10.1, 6.6], [11.2, 6.4], [13.0, 6.3]],
};

const smin = (a, b, k) => { const h = clamp(0.5 + (0.5 * (b - a)) / k); return lerp(b, a, h) - k * h * (1 - h); };

// Signed distance to the shoreline (negative on land), before ponds are cut.
function coast(x, z) {
  let d = 1e9;
  for (const [cx, cz, r] of LAND) d = smin(d, Math.hypot(x - cx, z - cz) - r, 1.1);
  return d + (fbm2(x * 0.55 + 5, z * 0.55, 3) - 0.5) * 1.5 + (noise2(x * 2.1, z * 2.1) - 0.5) * 0.28;
}
const ellipse = (x, z, e) => (Math.hypot((x - e.x) / e.rx, (z - e.z) / e.rz) - 1) * Math.min(e.rx, e.rz);
export const pondDist = (x, z) => ellipse(x, z, POND) + (noise2(x * 1.3, z * 1.3) - 0.5) * 0.35;

// Signed distance to any water's edge: positive means water.
export function shore(x, z) {
  const c = coast(x, z);
  const cut = Math.min(pondDist(x, z), ellipse(x, z, POOL) + (noise2(x, z) - 0.5) * 0.4, distPoly(x, z, STREAM) - 0.62);
  return Math.max(c, -cut);
}

export function height(x, z) {
  const d = shore(x, z);
  let h;
  if (d > 0) {
    h = lerp(-0.12, BED, smooth(0, 1.5, d));
    // garden ponds stay shallow and clear so the koi can be seen
    if (ellipse(x, z, POND) < 0.6 || ellipse(x, z, POOL) < 0.9) h = Math.max(h, -0.5);
  }
  else h = lerp(-0.02, GROUND, smooth(0, -0.55, d)) + smooth(-0.6, -2, d) * (fbm2(x * 0.5, z * 0.5, 2) - 0.45) * 0.28;
  // Level the ground under buildings
  const flat = (cx, cz, r) => { const k = 1 - smooth(r, r + 1.2, Math.hypot(x - cx, z - cz)); if (k > 0 && d < 0) h = lerp(h, Math.min(h, GROUND), k); };
  flat(NORTH.x, NORTH.z, 4.4); flat(SOUTH.x, SOUTH.z, 4.6); flat(TEA.x, TEA.z, 2.4);
  // The mountain's skirts
  if (d < 0) for (const [px, pz, ph, pr] of PEAKS) {
    const q = Math.hypot(x - px, z - pz) / (pr * 1.35);
    if (q < 1) h += (1 - q) * (1 - q) * ph * 0.22 * smooth(0, -0.9, d);
  }
  return h;
}

const inRect = (b, x, z) => {
  const dx = b.bx - b.ax, dz = b.bz - b.az, L = Math.hypot(dx, dz);
  const t = ((x - b.ax) * dx + (z - b.az) * dz) / (L * L);
  const s = Math.abs((x - b.ax) * dz - (z - b.az) * dx) / L;
  return t >= 0 && t <= 1 && s < b.w * 0.5 ? t : -1;
};
export const archY = (b, t) => {
  const k = Math.sin(Math.PI * clamp(t));
  return GROUND + b.h * Math.pow(k, 1.55) * 0.92;
};

// The height a foot stands on, bridges and platforms included.
export function footing(x, z) {
  let t = inRect(BRIDGE, x, z); if (t >= 0) return archY(BRIDGE, t) + 0.05;
  t = inRect(SLAB, x, z); if (t >= 0) return archY(SLAB, t) + 0.1;
  if (distPoly(x, z, ZIGZAG) < 0.5) return ZIG_Y + 0.05;
  if (Math.abs(x - DOCK.x) < 0.8 && z > DOCK.z0 && z < DOCK.z1 + 0.1) return 0.42;
  return Math.max(height(x, z), 0) + 0.02;
}

export const pathDist = (x, z) => { let d = 1e9; for (const k in PATHS) d = Math.min(d, distPoly(x, z, PATHS[k])); return d; };

// Is this spot free for planting?
export function clear(x, z, pad = 0) {
  if (shore(x, z) > -0.35 - pad * 0.5) return false;
  if (Math.hypot(x, z) > R - 1) return false;
  if (pathDist(x, z) < 0.55 + pad) return false;
  if (Math.hypot(x - NORTH.x, z - NORTH.z) < 4.1 + pad) return false;
  if (Math.abs(x - SOUTH.x) < 4.5 + pad && Math.abs(z - SOUTH.z) < 3.5 + pad) return false;
  if (Math.hypot(x - TEA.x, z - TEA.z) < 2.1 + pad) return false;
  if (inRect({ ...BRIDGE, w: BRIDGE.w + 0.6 + pad }, x, z) >= 0) return false;
  for (const [px, pz, , pr] of PEAKS) if (Math.hypot(x - px, z - pz) < pr * 0.95 + pad) return false;
  if (distSeg(x, z, GATE.x - 1.32, GATE.z - 1.76, GATE.x + 1.32, GATE.z + 1.76) < 0.35 + pad) return false;
  return true;
}

// Boat loops, both running east through the central canal under the moon bridge.
export const LOOPS = {
  north: [[-10.5, -1.4], [-5, -1.1], [-1.28, 0.17], [2.4, 1.5], [7.5, 1.0], [12.6, -0.7], [17.2, -1.8], [19.3, -7], [16.2, -13.2], [9.4, -17.8], [0, -19.8], [-9.5, -18.4], [-16.6, -12.8], [-18.9, -6.4], [-16.2, -2.0]],
  south: [[-10.5, -1.2], [-5, -1.0], [-1.28, 0.17], [2.4, 1.5], [7.5, 1.5], [12.6, 0.5], [17.6, 1.2], [19.4, 6], [17.6, 11.6], [12.2, 16.2], [5, 19.2], [-3, 20.0], [-10.4, 17.0], [-16.4, 12], [-18.8, 5.4], [-16.0, 0.4]],
};
