import * as THREE from 'three';

export const WORLD_HALF = 14.0;
export const WORLD_SIZE = WORLD_HALF * 2;
export const WATER_LEVEL = 0.0;
export const PLINTH_TOP = -2.15;

// Closed scenic canal loop circling the Central-South Pavilion Island
export const BOAT_LOOP_2D: [number, number][] = [
  [-0.5, -0.75], // Under Grand Moon Bridge
  [3.6, -0.55],  // North-East entrance to Lotus Pond
  [5.75, 2.2],   // Passing South Pavilion eastern pier
  [5.45, 6.15],  // Gliding west of the Lotus Islet
  [2.75, 9.35],  // South-East bend
  [-1.2, 9.7],   // Under Southern Arch Bridge
  [-6.05, 8.95], // South-West peach bank bend
  [-8.35, 4.65], // West channel passing the waterwheel millrace
  [-7.55, 0.25], // North-West bend near waterfall pool
  [-4.55, -0.8], // Approaching Grand Moon Bridge
];

export const BOAT_CURVE = new THREE.CatmullRomCurve3(
  BOAT_LOOP_2D.map(([x, z]) => new THREE.Vector3(x, WATER_LEVEL, z)),
  true,
  'centripetal',
  0.5
);

// Pre-sampled dense points for fast exact point-to-canal distance queries
const LOOP_SAMPLES = 180;
const loopPts: [number, number][] = [];
for (let i = 0; i < LOOP_SAMPLES; i++) {
  const p = BOAT_CURVE.getPoint(i / LOOP_SAMPLES);
  loopPts.push([p.x, p.z]);
}

export const LANDMARKS = {
  northPavilion: { x: 0.0, z: -7.6, y: 2.25 },
  southPavilion: { x: -1.2, z: 4.35, y: 0.92 },
  moonBridge: { x: -0.5, zStart: -2.85, zEnd: 1.45, peakY: 2.48, width: 1.55 },
  southBridge: { x: -1.2, zStart: 7.55, zEnd: 11.75, peakY: 2.38, width: 1.45 },
  pagoda: { x: -9.55, z: -9.75, y: 4.75 },
  waterfallTop: { x: -7.4, z: -7.75, y: 3.85 },
  waterfallPool: { x: -6.85, z: -4.15, radius: 2.25 },
  lotusIslet: { x: 9.25, z: 4.85, radius: 1.72, y: 0.72 },
  zenCourtyard: { x: 8.6, z: -8.0, y: 1.12 },
  moonGate: { x: 5.2, z: -4.2, y: 1.05 },
  paifang: { x: -1.2, z: 12.55, y: 0.88 },
  waterwheel: { x: -11.05, z: 2.85, y: 0.45 },
} as const;

export const ZIGZAG_BRIDGE_POINTS: [number, number][] = [
  [10.2, -1.65],  // North-East shore stone landing
  [9.65, 0.35],   // Spanning over north lotus pond
  [11.05, 1.85],  // Crossing east lotus outflow stream
  [9.95, 3.45],   // Approaching Lotus Islet
  [9.25, 4.85],   // Lotus Islet center
  [10.35, 6.55],  // Spanning south lotus pond
  [8.95, 8.15],   // Southern zigzag bend
  [9.75, 9.65],   // South-East shore stone landing
];

// Utility math
export function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function smin(a: number, b: number, k: number): number {
  const h = clamp(0.5 + (0.5 * (b - a)) / k, 0, 1);
  return b * (1 - h) + a * h - k * h * (1 - h);
}

function distToSegment2D(
  px: number,
  pz: number,
  ax: number,
  az: number,
  bx: number,
  bz: number
): number {
  const vx = bx - ax;
  const vz = bz - az;
  const wx = px - ax;
  const wz = pz - az;
  const lenSq = vx * vx + vz * vz;
  const t = lenSq > 1e-6 ? clamp((wx * vx + wz * vz) / lenSq, 0, 1) : 0;
  const dx = px - (ax + vx * t);
  const dz = pz - (az + vz * t);
  return Math.hypot(dx, dz);
}

// Smooth deterministic 2D value noise + fbm for natural diorama relief
function hash2(ix: number, iz: number): number {
  const n = Math.sin(ix * 127.1 + iz * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

export function noise2D(x: number, z: number): number {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uz = fz * fz * (3 - 2 * fz);
  const a = hash2(ix, iz);
  const b = hash2(ix + 1, iz);
  const c = hash2(ix, iz + 1);
  const d = hash2(ix + 1, iz + 1);
  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
}

export function fbm2D(x: number, z: number, octaves = 3): number {
  let sum = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    sum += amp * (noise2D(x * freq, z * freq) * 2 - 1);
    freq *= 2.04;
    amp *= 0.5;
  }
  return sum;
}

/**
 * Signed distance to water body.
 * Negative = underwater, 0 = shoreline, Positive = dry land.
 */
export function getWaterSDF(x: number, z: number): number {
  // 1. Main boat canal loop
  let minLoopDist = 999;
  for (let i = 0; i < LOOP_SAMPLES; i++) {
    const [ax, az] = loopPts[i];
    const [bx, bz] = loopPts[(i + 1) % LOOP_SAMPLES];
    const d = distToSegment2D(x, z, ax, az, bx, bz);
    if (d < minLoopDist) minLoopDist = d;
  }
  const canalHalfWidth = 1.88 + 0.14 * Math.sin(x * 0.45 + z * 0.35);
  let sdf = minLoopDist - canalHalfWidth;

  // 2. Eastern Lotus & Koi Pond expansion
  const lpDx = (x - 7.7) / 4.25;
  const lpDz = (z - 4.0) / 4.85;
  const lotusPondSdf = (Math.hypot(lpDx, lpDz) - 1.0) * 4.2;
  sdf = smin(sdf, lotusPondSdf, 1.25);

  // 3. Waterfall plunge pool + connecting stream to NW canal
  const poolDist =
    Math.hypot(x - LANDMARKS.waterfallPool.x, z - LANDMARKS.waterfallPool.z) -
    LANDMARKS.waterfallPool.radius;
  const streamDist = distToSegment2D(x, z, -6.85, -4.15, -7.55, 0.25) - 1.48;
  sdf = smin(sdf, smin(poolDist, streamDist, 0.9), 0.95);

  // 4. Edge cutaway tributaries (West millrace & East outflow)
  const westTrib = distToSegment2D(x, z, -8.35, 4.35, -14.8, 4.35) - 1.38;
  const eastTrib = distToSegment2D(x, z, 9.2, 1.25, 14.8, 1.25) - 1.28;
  sdf = smin(sdf, westTrib, 0.75);
  sdf = smin(sdf, eastTrib, 0.75);

  // 5. Carve out the Lotus Islet inside the pond (makes SDF positive inside islet)
  const isletDist =
    Math.hypot(x - LANDMARKS.lotusIslet.x, z - LANDMARKS.lotusIslet.z) -
    LANDMARKS.lotusIslet.radius;
  sdf = Math.max(sdf, -isletDist);

  // Organic shoreline micro-variation (small so channels stay reliable)
  const shoreWarp = fbm2D(x * 0.38, z * 0.38, 2) * 0.2;
  return sdf + shoreWarp;
}

export function isWater(x: number, z: number): boolean {
  return getWaterSDF(x, z) < 0;
}

/**
 * Computes terrain elevation Y at (x, z).
 * Carefully guarantees flat terraces for pavilions, smooth banks, dramatic NW cliffs,
 * and sculpted riverbed depth.
 */
export function getTerrainHeight(x: number, z: number): number {
  const sdf = getWaterSDF(x, z);

  // Base gentle garden ground height (0.85 .. 0.98)
  const micro = fbm2D(x * 0.22, z * 0.22, 3) * 0.14;
  let landH = 0.88 + micro;

  // --- Central-South Pavilion Island (flatten smoothly to 0.92) ---
  const islandMask =
    1 - smoothstep(3.2, 5.2, Math.hypot((x + 1.2) / 1.15, (z - 4.35) / 0.82));
  landH = THREE.MathUtils.lerp(landH, LANDMARKS.southPavilion.y, islandMask * 0.92);

  // --- Southern Entrance Plaza (flatten near Paifang archway) ---
  const southPlaza =
    (1 - smoothstep(1.2, 3.8, Math.abs(x + 1.2))) *
    smoothstep(11.1, 12.0, z);
  landH = THREE.MathUtils.lerp(landH, LANDMARKS.paifang.y, southPlaza * 0.9);

  // --- North Pavilion Grand Terrace (Y = 2.25) ---
  const npDx = (x - LANDMARKS.northPavilion.x) / 4.2;
  const npDz = (z - LANDMARKS.northPavilion.z) / 3.45;
  const npDist = Math.hypot(npDx, npDz);
  const npMask = 1 - smoothstep(0.84, 1.38, npDist);
  landH = Math.max(landH, THREE.MathUtils.lerp(landH, LANDMARKS.northPavilion.y, npMask));

  // Smooth grand front ramp / staircase corridor from z = -4.2 to z = -2.55
  const stairX = 1 - smoothstep(1.25, 1.95, Math.abs(x - LANDMARKS.northPavilion.x));
  if (stairX > 0.01 && z > -5.1 && z < -2.2) {
    const t = smoothstep(-2.6, -4.75, z);
    const stairH = THREE.MathUtils.lerp(0.92, LANDMARKS.northPavilion.y, t);
    landH = THREE.MathUtils.lerp(landH, stairH, stairX * 0.95);
  }

  // --- Northwest Scholar Mountain & Pagoda Peak ---
  const mtDx = (x - LANDMARKS.pagoda.x) / 4.9;
  const mtDz = (z - LANDMARKS.pagoda.z) / 4.8;
  const mtDist = Math.hypot(mtDx, mtDz);
  if (mtDist < 1.75) {
    const crag = fbm2D(x * 0.45 + 5.2, z * 0.45 - 3.1, 3) * 0.55;
    const peakShape = Math.pow(clamp(1 - mtDist / 1.65, 0, 1), 1.45);
    const mtH = 0.9 + peakShape * 4.55 + crag * peakShape;
    landH = Math.max(landH, mtH);
  }
  // Flatten Pagoda summit shelf cleanly
  const pagodaShelf =
    1 - smoothstep(1.35, 2.2, Math.hypot(x - LANDMARKS.pagoda.x, z - LANDMARKS.pagoda.z));
  landH = THREE.MathUtils.lerp(landH, LANDMARKS.pagoda.y, pagodaShelf * 0.96);

  // Waterfall cliff shoulder at (-7.4, -7.75)
  const wfDist = Math.hypot((x + 7.45) / 2.2, (z + 7.85) / 2.0);
  const wfShoulder = 1 - smoothstep(0.55, 1.35, wfDist);
  landH = Math.max(landH, THREE.MathUtils.lerp(landH, 3.85, wfShoulder));

  // Subtle Shan-Shui northern backdrop ridge behind North Pavilion
  const northRidge =
    smoothstep(-10.4, -13.2, z) *
    (1 - smoothstep(5.0, 9.5, Math.abs(x + 2.5)));
  landH += northRidge * (1.85 + 0.45 * Math.sin(x * 0.65));

  // --- Northeast Bamboo & Zen Courtyard (clean flat plateau at Y = 1.12) ---
  const zenX = smoothstep(4.2, 5.2, x) * (1 - smoothstep(12.2, 13.4, x));
  const zenZ = smoothstep(-12.8, -11.6, z) * (1 - smoothstep(-4.3, -3.2, z));
  const zenMask = zenX * zenZ;
  landH = THREE.MathUtils.lerp(landH, LANDMARKS.zenCourtyard.y, zenMask * 0.95);

  // --- Southwest Peach Blossom Knoll ---
  const swKnoll =
    1 - smoothstep(1.2, 4.4, Math.hypot((x + 11.4) / 1.1, (z - 10.6) / 1.1));
  landH += swKnoll * 0.68;

  // --- Southeast Willow Knoll ---
  const seKnoll =
    1 - smoothstep(1.2, 4.0, Math.hypot((x - 12.2) / 1.0, (z - 11.4) / 1.0));
  landH += seKnoll * 0.52;

  // --- Lotus Islet clean mound ---
  const isletCenterDist = Math.hypot(
    x - LANDMARKS.lotusIslet.x,
    z - LANDMARKS.lotusIslet.z
  );
  if (isletCenterDist < LANDMARKS.lotusIslet.radius + 0.6) {
    const t = 1 - smoothstep(0.4, LANDMARKS.lotusIslet.radius, isletCenterDist);
    landH = THREE.MathUtils.lerp(0.28, LANDMARKS.lotusIslet.y, t);
  }

  // Blend smoothly across shoreline into sculpted riverbed
  if (sdf <= 0) {
    const depthT = smoothstep(0.0, -1.65, sdf);
    const bedRipple = fbm2D(x * 0.55, z * 0.55, 2) * 0.1;
    return THREE.MathUtils.lerp(-0.08, -1.32 + bedRipple, depthT);
  }

  // Steep stone-like embankment rising from shoreline (sdf: 0 .. 0.65)
  const bankT = smoothstep(0.0, 0.78, sdf);
  return THREE.MathUtils.lerp(-0.08, landH, bankT);
}

/**
 * Returns 0..1 mask indicating cobblestone garden paths & courtyard stone paving.
 */
export function getPathMask(x: number, z: number): number {
  if (getWaterSDF(x, z) < 0.25) return 0;

  let m = 0;
  const addSeg = (ax: number, az: number, bx: number, bz: number, halfW: number) => {
    const d = distToSegment2D(x, z, ax, az, bx, bz);
    const v = 1 - smoothstep(halfW - 0.18, halfW + 0.24, d);
    if (v > m) m = v;
  };

  // Central Imperial Axis: Paifang -> South Bridge -> South Pavilion -> Moon Bridge -> North Stairs
  addSeg(-1.2, 13.3, -1.2, 11.4, 0.95);
  addSeg(-1.2, 7.6, -1.2, 5.8, 0.95);
  addSeg(-1.2, 2.8, -0.5, 1.35, 0.85);
  addSeg(-0.5, -2.7, 0.0, -4.6, 1.05);

  // North Promenade west to waterfall viewpoint & east to Moon Gate
  addSeg(0.0, -3.15, -3.9, -3.65, 0.68);
  addSeg(-3.9, -3.65, -4.9, -5.2, 0.6);
  addSeg(0.0, -3.15, 5.2, -4.15, 0.72);
  // Path through Moon Gate into Zen Courtyard
  addSeg(5.2, -4.15, 8.2, -6.5, 0.68);
  addSeg(8.2, -6.5, 9.4, -9.2, 0.62);

  // Island side paths around South Pavilion
  addSeg(-1.2, 2.7, -4.1, 4.3, 0.56);
  addSeg(-4.1, 4.3, -1.2, 6.2, 0.56);
  addSeg(-1.2, 2.7, 1.9, 4.3, 0.58);
  addSeg(1.9, 4.3, -1.2, 6.2, 0.58);

  // East Shore path connecting Moon Gate south to Zigzag Bridge start
  addSeg(5.2, -3.5, 10.6, -2.35, 0.6);
  // South Plaza to Peach Orchard & Zigzag exit
  addSeg(-1.2, 12.1, -7.8, 11.4, 0.62);
  addSeg(-1.2, 12.1, 9.6, 10.6, 0.62);

  // Circular stone apron around North Pavilion terrace
  const npApron = 1 - smoothstep(2.9, 3.55, Math.hypot(x - LANDMARKS.northPavilion.x, z - LANDMARKS.northPavilion.z));
  m = Math.max(m, npApron);

  // Circular stone patio around South Pavilion
  const spApron = 1 - smoothstep(2.5, 3.1, Math.hypot((x + 1.2) / 1.12, (z - 4.35) / 0.95));
  m = Math.max(m, spApron);

  return m;
}

/**
 * Exact elevation of the Moon Bridge or South Arch Bridge deck for walkers.
 */
export function getBridgeDeckY(
  bridge: { zStart: number; zEnd: number; peakY: number },
  z: number,
  baseY = 0.92
): number {
  const t = clamp((z - bridge.zStart) / (bridge.zEnd - bridge.zStart), 0, 1);
  const arch = Math.sin(t * Math.PI);
  return baseY + arch * (bridge.peakY - baseY);
}

/**
 * Exact walkable surface Y at (x, z), seamlessly elevating walkers across
 * the Moon Bridge, South Arch Bridge, and Zigzag Bridge.
 */
export function getWalkableY(x: number, z: number): number {
  // Check Grand Moon Bridge
  if (
    Math.abs(x - LANDMARKS.moonBridge.x) < LANDMARKS.moonBridge.width * 0.65 &&
    z >= LANDMARKS.moonBridge.zStart &&
    z <= LANDMARKS.moonBridge.zEnd
  ) {
    return getBridgeDeckY(LANDMARKS.moonBridge, z, 0.92);
  }
  // Check South Arch Bridge
  if (
    Math.abs(x - LANDMARKS.southBridge.x) < LANDMARKS.southBridge.width * 0.65 &&
    z >= LANDMARKS.southBridge.zStart &&
    z <= LANDMARKS.southBridge.zEnd
  ) {
    return getBridgeDeckY(LANDMARKS.southBridge, z, 0.9);
  }
  // Check Zigzag Bridge segments
  for (let i = 0; i < ZIGZAG_BRIDGE_POINTS.length - 1; i++) {
    const [ax, az] = ZIGZAG_BRIDGE_POINTS[i];
    const [bx, bz] = ZIGZAG_BRIDGE_POINTS[i + 1];
    if (distToSegment2D(x, z, ax, az, bx, bz) < 0.65) {
      return Math.max(getTerrainHeight(x, z), 0.88);
    }
  }
  return getTerrainHeight(x, z);
}
