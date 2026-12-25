import { clamp, lerp, smoothstep, fbm, gauss, TAU } from './utils.js';

/** World dimensions (shared by simulation, terrain mesh, water and layout) */
export const WORLD_RADIUS = 17.3;
export const WATER_LEVEL = 0.58;
export const TRAY_TOP = 1.42;
export const OUTLET_ANGLE = 0.762; // radians; direction of the waterfall in the XZ plane

export const SPOTS = {
  pagoda: { x: -1.7, z: -8.1, h: 6.35, r: 3.95, blend: 2.4 },
  garden: { x: 7.0, z: 8.0, h: 1.15, r: 2.8, blend: 1.3 },
  courtyard: { x: 8.8, z: -2.5, h: 2.85, r: 2.55, blend: 1.9 },
  waterside: { x: -10.2, z: 10.7, h: 1.55, r: 1.95, blend: 1.4 },
  paifang: { x: 1.4, z: 15.45, h: 1.44, r: 1.25, blend: 1.2 },
  redBridgeN: { x: 5.3, z: 1.18, h: 1.36, r: 0.62, blend: 0.8 },
  redBridgeS: { x: 5.3, z: 5.12, h: 1.17, r: 0.62, blend: 0.8 },
  slabBridgeS: { x: 5.55, z: 14.7, h: 1.25, r: 0.62, blend: 0.7 },
  slabBridgeN: { x: 5.3, z: 10.38, h: 1.16, r: 0.65, blend: 0.7 },
};

/** Bridges (world coordinates, aligned along Z) */
export const BRIDGES = {
  red: { x: 5.3, z0: 1.22, z1: 5.08, arch: 1.04, halfWidth: 0.94 },
  slab: { x: 5.3, z0: 10.42, z1: 14.68, arch: 1.14, halfWidth: 0.56 },
};

export const BRIDGE_Y = {
  red(z) {
    const b = BRIDGES.red;
    const t = clamp((z - b.z0) / (b.z1 - b.z0), 0, 1);
    return lerp(1.36, 1.17, t) + b.arch * Math.pow(Math.sin(Math.PI * t), 0.82);
  },
  slab(z) {
    const b = BRIDGES.slab;
    const t = clamp((z - b.z0) / (b.z1 - b.z0), 0, 1);
    return lerp(1.18, 1.25, t) + b.arch * Math.pow(Math.sin(Math.PI * t), 0.85);
  },
};

/* ------------------------------------------------------------------ */
/*  Water field — signed distance-like value, positive inside water    */
/* ------------------------------------------------------------------ */

const POND_LOBES = [
  { cx: -4.8, cz: 4.6, rx: 5.7, rz: 4.0, rot: 0.06 },
  { cx: -6.7, cz: 2.5, rx: 3.3, rz: 2.7, rot: 0.25 },
  { cx: -1.3, cz: 6.7, rx: 2.7, rz: 2.05, rot: -0.28 },
];

const CHANNEL_NORTH = [
  [0.2, 4.25],
  [2.4, 3.3],
  [5.3, 3.12],
  [8.2, 2.92],
  [10.5, 3.85],
  [12.2, 5.85],
  [12.78, 8.45],
];
const CHANNEL_SOUTH = [
  [12.78, 8.45],
  [11.9, 10.4],
  [10.1, 12.15],
  [8.2, 12.95],
  [5.9, 12.75],
  [3.8, 11.85],
  [1.4, 10.75],
  [-0.9, 9.3],
];
const OUTFLOW = [
  [11.55, 9.5],
  [12.25, 11.3],
  [13.25, 13.45],
  [14.5, 16.2],
];

function smoothMax(a, b, k) {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.max(a, b) + h * h * k * 0.25;
}

function segDist(px, pz, ax, az, bx, bz) {
  const vx = bx - ax;
  const vz = bz - az;
  const wx = px - ax;
  const wz = pz - az;
  const l2 = vx * vx + vz * vz;
  const t = l2 > 0 ? clamp((wx * vx + wz * vz) / l2, 0, 1) : 0;
  const dx = px - (ax + vx * t);
  const dz = pz - (az + vz * t);
  return Math.hypot(dx, dz);
}

function polylineInfluence(px, pz, pts, radius) {
  let d = Infinity;
  for (let i = 0; i < pts.length - 1; i++) {
    d = Math.min(d, segDist(px, pz, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]));
  }
  return radius - d;
}

/** > 0 inside water, approximate distance in world units */
export function waterSDF(x, z) {
  let pond = -Infinity;
  for (const l of POND_LOBES) {
    const c = Math.cos(l.rot);
    const s = Math.sin(l.rot);
    const dx = x - l.cx;
    const dz = z - l.cz;
    const lx = dx * c + dz * s;
    const lz = -dx * s + dz * c;
    const r = Math.sqrt((lx * lx) / (l.rx * l.rx) + (lz * lz) / (l.rz * l.rz));
    // Radial approximation converted into approximate world distance
    const d = (1 - r) * Math.min(l.rx, l.rz);
    pond = smoothMax(pond, d, 0.9);
  }
  const north = polylineInfluence(x, z, CHANNEL_NORTH, 1.1);
  const south = polylineInfluence(x, z, CHANNEL_SOUTH, 1.08);
  const outflow = polylineInfluence(x, z, OUTFLOW, 1.14);
  let channel = smoothMax(north, south, 0.7);
  channel = smoothMax(channel, outflow, 0.55);
  return smoothMax(pond, channel, 0.85);
}

/** Raw sculpted terrain height, before water carving */
function sculptedHeight(x, z) {
  const r = Math.hypot(x, z);
  let h = 1.22 + 0.2 * fbm(x * 0.17 + 4.1, z * 0.17 - 1.7, 4) + 0.07 * fbm(x * 0.62 + 8, z * 0.62 + 3, 3);

  // Main mountain, slightly rotated so its ridge sweeps diagonally
  const ca = Math.cos(-0.22);
  const sa = Math.sin(-0.22);
  const mx = (x + 1.7) * ca + (z + 8.1) * sa;
  const mz = -(x + 1.7) * sa + (z + 8.1) * ca;
  let mountain = 5.55 * gauss(mx, mz, 3.55, 2.9);
  mountain += 1.55 * gauss(x - 4.8, z + 9.8, 2.5, 2.2);
  mountain += 1.7 * gauss(x + 7.6, z + 7.3, 2.7, 2.7);
  mountain += 0.75 * gauss(x + 10.8, z + 3.0, 2.3, 2.1);
  mountain *= 0.86 + 0.2 * fbm(x * 0.45 + 2, z * 0.45 - 3, 3);
  // craggy ridges
  mountain += 0.22 * Math.sin(x * 1.3 + z * 0.7) * gauss(x + 1.7, z + 8.1, 4.8, 4.0);
  h += mountain;

  // Courtyard hill on the east side
  h += 2.15 * gauss(x - 9.0, z + 2.5, 3.1, 2.9);
  // Gentle rise toward the back-left and front-left lawn
  h += 0.45 * gauss(x + 10.5, z - 12.0, 4, 3);

  // Raised, neatly levelled lip around the rim (keeps the edge tidy under the tray ring)
  h += smoothstep(15.6, 16.9, r) * 0.52;
  h = lerp(h, 1.5, smoothstep(16.92, 17.3, r));

  // Flattened building pads
  for (const key in SPOTS) {
    const s = SPOTS[key];
    const d = Math.hypot(x - s.x, z - s.z);
    const t = 1 - smoothstep(s.r, s.r + s.blend, d);
    h = lerp(h, s.h, t);
  }
  return h;
}

/** Final terrain height including water carving */
export function terrainHeight(x, z) {
  const h = sculptedHeight(x, z);
  const s = waterSDF(x, z);
  if (s < -1.0) return h;
  const t = smoothstep(-1.0, 0.18, s);
  const bed = WATER_LEVEL - 0.2 - Math.min(1.5, Math.max(0, s) * 0.62);
  return lerp(h, Math.min(h, bed), t);
}

/** Height without water carving – useful for placing water-side details */
export function terrainBeforeWater(x, z) {
  return sculptedHeight(x, z);
}

/** Approximate surface normal of the final terrain */
export function terrainNormal(x, z, eps = 0.12, out) {
  const hL = terrainHeight(x - eps, z);
  const hR = terrainHeight(x + eps, z);
  const hD = terrainHeight(x, z - eps);
  const hU = terrainHeight(x, z + eps);
  const nx = hL - hR;
  const nz = hD - hU;
  const ny = 2 * eps;
  const len = Math.hypot(nx, ny, nz) || 1;
  if (out) {
    out.set(nx / len, ny / len, nz / len);
    return out;
  }
  return { x: nx / len, y: ny / len, z: nz / len };
}

export function onLand(x, z, margin = 0.4) {
  return Math.hypot(x, z) < WORLD_RADIUS - margin && waterSDF(x, z) < -margin;
}

/**
 * Closed spline followed by the boats. Every control point must sit in water.
 */
export const BOAT_LOOP = [
  [-8.25, 5.8],
  [-6.1, 7.55],
  [-3.3, 7.75],
  [-1.15, 6.25],
  [0.55, 4.35],
  [2.6, 3.25],
  [5.3, 3.08],
  [7.9, 2.9],
  [10.15, 3.8],
  [11.7, 5.7],
  [12.25, 8.1],
  [11.35, 10.15],
  [9.65, 11.55],
  [7.75, 12.35],
  [5.55, 12.65],
  [3.35, 11.68],
  [1.25, 10.55],
  [-0.85, 8.95],
  [-2.65, 8.15],
  [-5.15, 8.2],
  [-7.3, 7.55],
];

/** Static geometry / garden placement hints (used across modules) */
export const PLACES = {
  pagoda: { x: SPOTS.pagoda.x, y: SPOTS.pagoda.h, z: SPOTS.pagoda.z },
  garden: { x: 5.9, y: SPOTS.garden.h, z: 7.1 }, // 听泉亭 pavilion centre
  moonGate: { x: 9.62, y: SPOTS.garden.h, z: 8.4 },
  teaTable: { x: 7.75, y: SPOTS.garden.h, z: 9.26 },
  blossom: { x: 8.9, y: SPOTS.garden.h, z: 10.25 },
  hall: { x: SPOTS.waterside.x, y: SPOTS.waterside.h, z: SPOTS.waterside.z },
  courtyard: { x: SPOTS.courtyard.x, y: SPOTS.courtyard.h, z: SPOTS.courtyard.z },
  paifang: { x: SPOTS.paifang.x, y: SPOTS.paifang.h, z: SPOTS.paifang.z },
  lotus: { x: -7.45, z: 4.15, y: WATER_LEVEL },
  waterfallTop: {
    x: Math.cos(OUTLET_ANGLE) * (WORLD_RADIUS - 0.08),
    z: Math.sin(OUTLET_ANGLE) * (WORLD_RADIUS - 0.08),
    y: WATER_LEVEL,
  },
};

export { POND_LOBES, CHANNEL_NORTH, CHANNEL_SOUTH, OUTFLOW };
