import * as THREE from 'three';

/** Deterministic PRNG (Mulberry32) so every detail is reproducible */
export function createRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const BASIN_RADIUS = 15.6;
export const PLINTH_INNER_RADIUS = 15.5;
export const PLINTH_OUTER_RADIUS = 17.55;
export const WATER_LEVEL = 0.0;

/** Key landmark anchors (single source of truth) */
export const LANDMARKS = {
  northPavilion: { x: 0.3, z: -7.6, y: 1.68 },
  southPavilion: { x: 1.15, z: 5.05, y: 0.78 },
  mountainPeak: { x: -7.8, z: -7.6, y: 4.85 },
  pagoda: { x: -7.9, z: -8.0, y: 4.8 },
  waterfallTop: { x: -6.2, z: -5.4, y: 4.15 },
  waterfallMid: { x: -5.6, z: -4.1, y: 2.05 },
  waterfallPool: { x: -5.2, z: -2.4, y: 0.0 },
  waterwheel: { x: -4.2, z: -3.8, y: 0.55 },
  moonBridge: { x: -1.65, zStart: -2.75, zEnd: 2.75, width: 1.9, peakY: 2.42, baseY: 0.72 },
  eastArchBridge: { xStart: 3.85, xEnd: 8.65, z: 6.0, width: 1.48, peakY: 2.12, baseY: 0.74 },
  zigzagBridge: [
    { x: 4.3, z: -3.7 },
    { x: 5.5, z: -2.8 },
    { x: 5.0, z: -1.6 },
    { x: 6.8, z: -1.3 },
    { x: 7.4, z: -2.4 },
    { x: 9.1, z: -2.2 },
    { x: 10.1, z: -1.2 },
  ],
  moonGate: { x: 10.5, z: 2.6, rotY: 0.25 },
  goTable: { x: 10.8, z: 5.6 },
  boatDock: { x: -12.15, z: 3.6 },
  taiChiCenter: { x: 9.8, z: -5.2 },
  incenseBurner: { x: 0.3, z: -4.05 },
  bambooCenter: { x: 9.8, z: -8.2 },
  corridorCenter: { x: 5.8, z: -7.5 },
} as const;

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smin(a: number, b: number, k: number): number {
  const h = Math.max(k - Math.abs(a - b), 0.0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
}

function sdCapsule(px: number, pz: number, ax: number, az: number, bx: number, bz: number, r: number): number {
  const pax = px - ax;
  const paz = pz - az;
  const bax = bx - ax;
  const baz = bz - az;
  const denom = bax * bax + baz * baz;
  const h = denom > 1e-6 ? Math.max(0, Math.min(1, (pax * bax + paz * baz) / denom)) : 0;
  const dx = pax - bax * h;
  const dz = paz - baz * h;
  return Math.hypot(dx, dz) - r;
}

function sdEllipseApprox(px: number, pz: number, cx: number, cz: number, rx: number, rz: number): number {
  const nx = (px - cx) / rx;
  const nz = (pz - cz) / rz;
  const k = Math.hypot(nx, nz);
  return (k - 1.0) * Math.min(rx, rz);
}

/** Deterministic smooth value noise for natural shorelines and terrain undulations */
function hash2(ix: number, iz: number): number {
  let n = Math.imul(ix, 374761393) + Math.imul(iz, 668265263);
  n = (n ^ (n >>> 13)) >>> 0;
  n = Math.imul(n, 1274126177) >>> 0;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

export function valueNoise2D(x: number, z: number): number {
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
  return lerp(lerp(a, b, ux), lerp(c, d, ux), uz);
}

export function fbm2D(x: number, z: number): number {
  return (
    valueNoise2D(x, z) * 0.56 +
    valueNoise2D(x * 2.13 + 11.7, z * 2.13 - 4.3) * 0.28 +
    valueNoise2D(x * 4.41 - 7.1, z * 4.41 + 9.2) * 0.16
  );
}

/**
 * Canal loop waypoints (clockwise around Nan-Ge Island).
 * Boats follow smooth CatmullRom variations derived inside this exact ribbon.
 */
const CANAL_SEGMENTS: Array<[number, number, number, number, number]> = [
  // Main north channel (West Pool -> under Moon Bridge -> East Koi Pond)
  [-8.6, 0.7, -4.8, 0.15, 2.05],
  [-4.8, 0.15, -0.9, 0.05, 1.95],
  [-0.9, 0.05, 3.3, 0.1, 2.05],
  // East curving channel down past East Arch Bridge
  [5.8, 0.9, 6.45, 5.2, 1.95],
  [6.45, 5.2, 5.4, 8.6, 1.95],
  // South moat arm in front of Nan-Ge Islet
  [5.4, 8.6, 0.2, 9.75, 1.88],
  [0.2, 9.75, -5.2, 9.2, 1.85],
  // West curve past Timber Boat Dock
  [-5.2, 9.2, -8.5, 6.4, 1.88],
  [-8.5, 6.4, -9.2, 3.2, 1.95],
  [-9.2, 3.2, -8.6, 0.7, 2.0],
];

/**
 * Signed distance to water body.
 * Negative = inside water, 0 = shoreline, positive = dry land.
 */
export function getWaterSDF(x: number, z: number): number {
  let d = 1e6;

  for (let i = 0; i < CANAL_SEGMENTS.length; i++) {
    const [ax, az, bx, bz, r] = CANAL_SEGMENTS[i];
    d = smin(d, sdCapsule(x, z, ax, az, bx, bz, r), 0.95);
  }

  // East Koi Pond expansion
  d = smin(d, sdEllipseApprox(x, z, 5.8, -0.2, 3.9, 2.75), 1.0);

  // Northeast Shallow Lotus Cove (under Nine-Turn Zigzag Bridge)
  d = smin(d, sdEllipseApprox(x, z, 7.1, -2.35, 3.0, 2.0), 0.85);

  // Waterfall plunge pool lobe on northwest shore
  d = smin(d, sdEllipseApprox(x, z, -5.4, -2.1, 2.55, 1.95), 0.8);

  // Subtle shoreline organic waviness (dampened under bridges for crisp abutments)
  const nearMoonBridge = Math.exp(-((x + 1.65) * (x + 1.65)) / 4.2);
  const nearEastBridge = Math.exp(-((z - 6.0) * (z - 6.0)) / 3.8) * (x > 2.5 && x < 9.5 ? 1 : 0);
  const nScale = 1 - Math.max(nearMoonBridge, nearEastBridge) * 0.75;
  const wave = (fbm2D(x * 0.38 + 3.1, z * 0.38 - 2.2) - 0.5) * 0.42 * nScale;
  d += wave;

  // Keep water safely inside the circular rosewood basin rim
  const distFromCenter = Math.hypot(x, z);
  const rimConstraint = distFromCenter - (BASIN_RADIUS - 1.15);
  if (rimConstraint > -0.8) {
    d = Math.max(d, -(BASIN_RADIUS - 1.15 - distFromCenter) + 0.55);
  }

  return d;
}

/** Exact terrain elevation (including submerged riverbed for water < 0). */
export function getTerrainHeight(x: number, z: number): number {
  const sdf = getWaterSDF(x, z);
  const r = Math.hypot(x, z);

  // Base gentle garden bank height
  const bankHeight = 0.72 + (fbm2D(x * 0.16 + 7.2, z * 0.16 + 1.9) - 0.5) * 0.22;

  // Riverbed depth profile
  let bedDepth = -0.35 - smoothstep(0.0, -2.1, sdf) * 0.82;
  // Slightly shallower in NE lotus cove so koi and lotuses shimmer nicely
  const coveFactor = Math.exp(-((x - 7.1) * (x - 7.1)) / 9.0 - ((z + 2.35) * (z + 2.35)) / 5.5);
  bedDepth += coveFactor * 0.28;

  // Crisp stepped quay transition across shoreline (-0.18 to +0.26)
  let h = lerp(bedDepth, bankHeight, smoothstep(-0.32, 0.28, sdf));

  if (sdf > 0.05) {
    // Elevated North Pavilion terrace (North side)
    const northDist = Math.hypot((x - 0.3) / 6.2, (z + 7.6) / 4.2);
    const northTerrace = (1 - smoothstep(0.72, 1.38, northDist)) * 0.96;
    h = Math.max(h, 0.72 + northTerrace);

    // Gentle east garden rise behind Moon Gate
    const eastHill = smoothstep(7.5, 14.5, x) * (1 - smoothstep(-1.5, 5.5, z)) * 0.55;
    h += eastHill;

    // Northwest dramatic karst mountain massif (behind waterfall & pagoda)
    const m1 = Math.exp(-(((x + 7.8) * (x + 7.8)) / 18.5 + ((z + 7.6) * (z + 7.6)) / 18.0)) * 4.25;
    const m2 = Math.exp(-(((x + 11.2) * (x + 11.2)) / 12.0 + ((z + 4.4) * (z + 4.4)) / 10.5)) * 2.95;
    const m3 = Math.exp(-(((x + 4.5) * (x + 4.5)) / 10.0 + ((z + 10.5) * (z + 10.5)) / 9.5)) * 2.65;
    const rockRidges = (fbm2D(x * 0.48 - 3.4, z * 0.48 + 5.1) - 0.35) * 1.15;
    const mountainRaw = Math.max(m1, m2 * 0.92, m3 * 0.88) + Math.min(m1, m2) * 0.22;
    const mountainMask = smoothstep(0.35, 1.3, sdf) * smoothstep(-2.4, -4.6, z);
    h += Math.max(0, (mountainRaw + rockRidges * smoothstep(0.5, 2.2, mountainRaw)) * mountainMask);

    // Northeast gentle scholar hill behind bamboo grove
    const neHill = Math.exp(-(((x - 10.6) * (x - 10.6)) / 18 + ((z + 9.2) * (z + 9.2)) / 14)) * 1.55;
    h += neHill * smoothstep(0.4, 1.4, sdf);

    // Flatten exact hero architecture pads AFTER hills so podiums & courts sit dead-level!
    const nPad = 1 - smoothstep(3.4, 4.9, Math.max(Math.abs(x - 0.3) * 0.86, Math.abs(z + 7.6)));
    h = lerp(h, LANDMARKS.northPavilion.y, nPad);

    const sPad = 1 - smoothstep(2.0, 3.8, Math.hypot((x - 0.65) * 0.8, z - 5.15));
    h = lerp(h, LANDMARKS.southPavilion.y, sPad * smoothstep(0.15, 0.65, sdf));

    const tcDist = Math.hypot(x - LANDMARKS.taiChiCenter.x, z - LANDMARKS.taiChiCenter.z);
    const tcPad = 1 - smoothstep(1.9, 3.5, tcDist);
    h = lerp(h, 0.98, tcPad * smoothstep(0.15, 0.65, sdf));

    const goDist = Math.hypot(x - LANDMARKS.goTable.x, z - LANDMARKS.goTable.z);
    h = lerp(h, 0.86, (1 - smoothstep(2.1, 3.4, goDist)) * smoothstep(0.1, 0.5, sdf));

    // Flatten tiny pagoda summit plateau
    const pagDist = Math.hypot(x - LANDMARKS.pagoda.x, z - LANDMARKS.pagoda.z);
    if (pagDist < 2.2) {
      h = lerp(h, LANDMARKS.pagoda.y, 1 - smoothstep(1.15, 2.2, pagDist));
    }

    // Carve stepped waterfall channel along x ≈ -5.6..-6.3, z ≈ -5.8..-2.6
    const chuteDist = sdCapsule(x, z, -6.4, -5.6, -5.3, -2.9, 0.72);
    if (chuteDist < 0.75) {
      const tChute = Math.max(0, Math.min(1, (z + 5.6) / 2.7));
      const stepY = lerp(4.0, 0.35, tChute) + Math.sin(tChute * Math.PI * 3.0) * 0.14;
      h = lerp(h, Math.min(h, stepY), 1 - smoothstep(0.0, 0.75, chuteDist));
    }
  }

  // Smooth taper right near the wooden basin rim so terrain tucks crisply inside it
  const edgeFade = smoothstep(BASIN_RADIUS - 1.3, BASIN_RADIUS + 0.15, r);
  h = lerp(h, Math.min(h, 0.72), edgeFade * 0.72);

  return h;
}

/** Deck height along the arched Moon Bridge (North-South at x = -0.9) */
export function getMoonBridgeDeckY(z: number): number {
  const { zStart, zEnd, peakY, baseY } = LANDMARKS.moonBridge;
  const u = (z - zStart) / (zEnd - zStart); // 0..1
  if (u <= 0 || u >= 1) return baseY;
  const arch = Math.sin(u * Math.PI);
  return baseY + Math.pow(arch, 0.88) * (peakY - baseY);
}

/** Deck height along the arched East Timber Bridge (East-West at z = 6.0) */
export function getEastBridgeDeckY(x: number): number {
  const { xStart, xEnd, peakY, baseY } = LANDMARKS.eastArchBridge;
  const u = (x - xStart) / (xEnd - xStart);
  if (u <= 0 || u >= 1) return baseY;
  const arch = Math.sin(u * Math.PI);
  return baseY + Math.pow(arch, 0.86) * (peakY - baseY);
}

/** Main looping Pleasure Boat (画舫) spline inside the deepest canal centerline */
export function createHuafangCurve(): THREE.CatmullRomCurve3 {
  const pts = [
    new THREE.Vector3(-4.3, WATER_LEVEL, 0.25),
    new THREE.Vector3(-0.9, WATER_LEVEL, 0.08),   // straight under Moon Bridge!
    new THREE.Vector3(2.8, WATER_LEVEL, 0.12),
    new THREE.Vector3(5.6, WATER_LEVEL, 0.85),    // sweeping past East Koi Pond
    new THREE.Vector3(6.45, WATER_LEVEL, 3.65),
    new THREE.Vector3(6.42, WATER_LEVEL, 6.0),    // straight under East Arch Bridge!
    new THREE.Vector3(5.2, WATER_LEVEL, 8.65),
    new THREE.Vector3(0.4, WATER_LEVEL, 9.75),    // right across the sunny front moat!
    new THREE.Vector3(-4.8, WATER_LEVEL, 9.15),
    new THREE.Vector3(-8.2, WATER_LEVEL, 6.65),
    new THREE.Vector3(-8.95, WATER_LEVEL, 3.55),  // passing the Timber Boat Dock
    new THREE.Vector3(-8.2, WATER_LEVEL, 0.9),
  ];
  return new THREE.CatmullRomCurve3(pts, true, 'centripetal', 0.5);
}

/** Secondary Sampan (乌篷船) spline — offset slightly so boats gracefully cross or follow without collision */
export function createSampanCurve(): THREE.CatmullRomCurve3 {
  const pts = [
    new THREE.Vector3(-4.7, WATER_LEVEL, -0.35),
    new THREE.Vector3(-0.9, WATER_LEVEL, -0.22),  // Moon Bridge (offset lane!)
    new THREE.Vector3(2.9, WATER_LEVEL, -0.35),
    new THREE.Vector3(6.8, WATER_LEVEL, -0.45),   // scenic swing into East Koi Pond
    new THREE.Vector3(6.85, WATER_LEVEL, 3.2),
    new THREE.Vector3(6.65, WATER_LEVEL, 6.0),    // East Arch Bridge
    new THREE.Vector3(5.55, WATER_LEVEL, 8.55),
    new THREE.Vector3(0.2, WATER_LEVEL, 9.55),
    new THREE.Vector3(-5.4, WATER_LEVEL, 9.0),
    new THREE.Vector3(-8.6, WATER_LEVEL, 6.3),
    new THREE.Vector3(-9.15, WATER_LEVEL, 3.2),
    new THREE.Vector3(-8.65, WATER_LEVEL, 0.6),
  ];
  return new THREE.CatmullRomCurve3(pts, true, 'centripetal', 0.5);
}

/** Tiny Lantern Skiff (花灯船) drifting gently in the East Koi Pond & West Pool figure loop */
export function createLanternSkiffCurve(): THREE.CatmullRomCurve3 {
  const pts = [
    new THREE.Vector3(5.8, WATER_LEVEL, 1.3),
    new THREE.Vector3(8.1, WATER_LEVEL, 0.25),
    new THREE.Vector3(7.6, WATER_LEVEL, -1.0),
    new THREE.Vector3(4.5, WATER_LEVEL, -1.05),
    new THREE.Vector3(3.4, WATER_LEVEL, 0.55),
    new THREE.Vector3(4.3, WATER_LEVEL, 1.55),
  ];
  return new THREE.CatmullRomCurve3(pts, true, 'centripetal', 0.5);
}

export interface WalkWaypoint {
  x: number;
  z: number;
  /** Optional explicit Y override (for bridges or podium stairs) */
  y?: number;
}

/** Primary South-North grand promenade loop across Moon Bridge, North terrace, Zigzag Bridge, Moon Gate & East Arch Bridge! */
export function createGrandWalkPath(): WalkWaypoint[] {
  return [
    { x: -1.8, z: 5.8, y: LANDMARKS.southPavilion.y + 0.04 },
    { x: -1.7, z: 3.45, y: LANDMARKS.southPavilion.y + 0.03 },
    { x: -1.65, z: 2.75, y: LANDMARKS.moonBridge.baseY + 0.02 },
    { x: -1.65, z: 1.4, y: getMoonBridgeDeckY(1.4) + 0.02 },
    { x: -1.65, z: 0.0, y: getMoonBridgeDeckY(0.0) + 0.02 },
    { x: -1.65, z: -1.4, y: getMoonBridgeDeckY(-1.4) + 0.02 },
    { x: -1.65, z: -2.75, y: LANDMARKS.moonBridge.baseY + 0.02 },
    { x: -0.6, z: -3.55, y: getTerrainHeight(-0.6, -3.55) + 0.02 },
    { x: 2.0, z: -3.85, y: getTerrainHeight(2.0, -3.85) + 0.02 },
    { x: 4.3, z: -3.7, y: 0.58 },
    // Across Nine-Turn Zigzag Bridge!
    ...LANDMARKS.zigzagBridge.slice(1).map((p) => ({ x: p.x, z: p.z, y: 0.58 })),
    // Past Moon Gate to Go courtyard
    { x: 10.65, z: 0.8, y: getTerrainHeight(10.65, 0.8) + 0.02 },
    { x: 10.5, z: 2.6, y: getTerrainHeight(10.5, 2.6) + 0.02 },
    { x: 9.75, z: 4.6, y: getTerrainHeight(9.75, 4.6) + 0.02 },
    { x: 8.65, z: 6.0, y: LANDMARKS.eastArchBridge.baseY + 0.02 },
    // Across East Arch Bridge back onto South Island!
    { x: 7.45, z: 6.0, y: getEastBridgeDeckY(7.45) + 0.02 },
    { x: 6.25, z: 6.0, y: getEastBridgeDeckY(6.25) + 0.02 },
    { x: 5.05, z: 6.0, y: getEastBridgeDeckY(5.05) + 0.02 },
    { x: 3.85, z: 6.0, y: LANDMARKS.eastArchBridge.baseY + 0.02 },
    { x: 2.4, z: 6.95, y: LANDMARKS.southPavilion.y + 0.03 },
    { x: -0.6, z: 6.85, y: LANDMARKS.southPavilion.y + 0.03 },
  ];
}

/** Secondary gentle loop along the South outer promenade & Boat Dock */
export function createWestShorePath(): WalkWaypoint[] {
  return [
    { x: -11.6, z: 1.2 },
    { x: -11.7, z: 3.6 },
    { x: -11.3, z: 6.5 },
    { x: -9.8, z: 9.1 },
    { x: -6.8, z: 11.4 },
    { x: -2.2, z: 12.6 },
    { x: 2.6, z: 12.4 },
    { x: 6.8, z: 11.1 },
    { x: 9.8, z: 8.2 },
    { x: 11.2, z: 6.8 },
    { x: 10.6, z: 9.5 },
    { x: 7.8, z: 12.0 },
    { x: 2.6, z: 13.0 },
    { x: -2.4, z: 13.1 },
    { x: -7.5, z: 11.8 },
    { x: -10.8, z: 9.2 },
    { x: -12.3, z: 5.8 },
    { x: -12.3, z: 2.2 },
  ];
}

/** Stone courtyard loop around the South Island pavilion */
export function createSouthIslandPath(): WalkWaypoint[] {
  return [
    { x: -3.2, z: 5.2, y: LANDMARKS.southPavilion.y + 0.03 },
    { x: -2.0, z: 3.85, y: LANDMARKS.southPavilion.y + 0.03 },
    { x: -1.1, z: 6.85, y: LANDMARKS.southPavilion.y + 0.03 },
    { x: 2.8, z: 6.85, y: LANDMARKS.southPavilion.y + 0.03 },
    { x: 3.55, z: 5.1, y: LANDMARKS.southPavilion.y + 0.03 },
    { x: 2.65, z: 3.25, y: LANDMARKS.southPavilion.y + 0.03 },
    { x: -1.25, z: 3.3, y: LANDMARKS.southPavilion.y + 0.03 },
    { x: -3.1, z: 4.15, y: LANDMARKS.southPavilion.y + 0.03 },
  ];
}

/** Utility: check if (x, z) lies inside a safe stone surface area where trees/rocks shouldn't spawn */
export function isClearForNature(x: number, z: number): boolean {
  if (Math.hypot(x, z) > BASIN_RADIUS - 1.35) return false;
  if (getWaterSDF(x, z) < 0.72) return false;
  // North pavilion pad & front plaza
  if (Math.abs(x - LANDMARKS.northPavilion.x) < 4.5 && Math.abs(z - LANDMARKS.northPavilion.z) < 4.2) return false;
  // South pavilion & island walkway
  if (Math.hypot(x - LANDMARKS.southPavilion.x, z - LANDMARKS.southPavilion.z) < 3.4) return false;
  // Bridges & approaches
  if (Math.abs(x - LANDMARKS.moonBridge.x) < 1.9 && z > -4.2 && z < 4.0) return false;
  if (Math.abs(z - LANDMARKS.eastArchBridge.z) < 1.75 && x > 2.6 && x < 9.8) return false;
  // Zigzag bridge landings
  if (Math.hypot(x - 4.3, z + 3.7) < 1.6) return false;
  if (Math.hypot(x - 10.1, z + 1.2) < 1.7) return false;
  // Moon gate opening
  if (Math.hypot(x - LANDMARKS.moonGate.x, z - LANDMARKS.moonGate.z) < 2.2) return false;
  // Go table courtyard
  if (Math.hypot(x - LANDMARKS.goTable.x, z - LANDMARKS.goTable.z) < 2.3) return false;
  // Tai Chi lawn
  if (Math.hypot(x - LANDMARKS.taiChiCenter.x, z - LANDMARKS.taiChiCenter.z) < 2.8) return false;
  // Boat dock
  if (Math.hypot(x - LANDMARKS.boatDock.x, z - LANDMARKS.boatDock.z) < 2.3) return false;
  // Pagoda summit
  if (Math.hypot(x - LANDMARKS.pagoda.x, z - LANDMARKS.pagoda.z) < 2.4) return false;
  // Waterfall chute
  if (sdCapsule(x, z, -6.5, -5.8, -5.1, -2.5, 1.45) < 0) return false;
  return true;
}

/** Check if a coordinate is safe swimming water for koi fish */
export function isDeepWaterForKoi(x: number, z: number): boolean {
  if (Math.hypot(x, z) > BASIN_RADIUS - 1.6) return false;
  return getWaterSDF(x, z) < -0.55;
}
