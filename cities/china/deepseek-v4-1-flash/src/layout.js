/* Shared placement layout for the diorama (all coordinates in world units) */

export const SITES = {
  hongya: { x: 1.55, z: 2.35 },
  liziba: {
    x: -4.1, z: 2.10,
    trackZ: 2.35, trackY: 4.22,
    xMin: -9.0, xMax: -0.95,
    stationW: 1.75, stationD: 1.25, stationBase: 1.68,
  },
  raffles: { x: 3.85, z: 0.0, y: 0.62 },
  monument: { x: -1.35, y: 3.86, z: 0.05 },
  cableway: {
    penAnchor: [1.95, 4.34, 1.48],
    southAnchor: [5.45, 4.02, 6.6],
    penBase: [1.75, 3.32, 0.85],
    southBase: [5.45, 0.5, 6.8],
  },
  hotpot: { x: 4.35, y: 0.5, z: 7.05, radius: 1.15, scale: 0.9 },
  pagoda: { x: 7.5, y: 2.28, z: 8.95 },
  teahouse: { x: 2.55, y: 0.5, z: 9.0 },
  dance: { x: -5.55, y: 0.45, z: -6.72 },
  bridges: {
    qiansimen: { start: [-1.45, 2.74, -3.28], end: [-1.45, 2.74, -6.16] },
    dongshuimen: { start: [3.35, 3.0, 2.25], end: [7.45, 3.0, 5.88] },
    redarch: { start: [-8.3, 2.02, -2.62], end: [-8.3, 2.02, -6.32] },
  },
};

/** rectangular exclusions: [region, xMin, xMax, zMin, zMax, label] */
export const EXCLUDE_RECTS = [
  // Hongya Cave + cableway upper station + cliff gardens
  ['pen', 0.05, 3.25, 0.55, 3.45],
  // Liziba monorail building, track corridor, stilt houses west of it
  ['pen', -9.4, -1.55, 1.15, 3.5],
  // grand stair corridor + open riverfront stage west of Hongya
  ['pen', -2.25, 0.25, 0.1, 3.4],
  // Liberation Monument plaza & top terrace
  ['pen', -3.4, 0.4, -1.4, 1.2],
  // Raffles City footprint
  ['pen', 2.95, 5.0, -2.5, 2.45],
  // Qiansimen bridge portals on both banks
  ['pen', -2.15, -0.75, -3.7, -2.2],
  ['north', -2.15, -0.75, -7.5, -5.6],
  // red arch bridge portals
  ['pen', -8.9, -7.7, -3.4, -1.7],
  ['north', -8.9, -7.7, -7.6, -5.8],
  // south bank: hotpot terrace, cableway station, stairs, pagoda, teahouse, bridge landing
  ['south', 2.2, 6.1, 5.0, 9.9],
  // north bank: grand theatre + promenade / dance plaza strip
  ['north', -1.2, 3.3, -9.1, -6.1],
  ['north', -8.8, -1.4, -8.35, -5.5],
];

/** circular exclusions: [region, x, z, radius] */
export const EXCLUDE_CIRCLES = [
  ['pen', 1.8, 0.85, 1.35], // cableway pen station
  ['south', 5.45, 6.8, 0.85],
  ['south', 7.5, 8.95, 0.95],
  ['south', 2.55, 9.0, 0.78],
  ['south', 4.35, 7.05, 1.72],
];

export function isExcluded(region, x, z, pad = 0) {
  for (const [r, x0, x1, z0, z1] of EXCLUDE_RECTS) {
    if (r !== region) continue;
    if (x > x0 - pad && x < x1 + pad && z > z0 - pad && z < z1 + pad) return true;
  }
  for (const [r, cx, cz, rad] of EXCLUDE_CIRCLES) {
    if (r !== region) continue;
    if (Math.hypot(x - cx, z - cz) < rad + pad) return true;
  }
  return false;
}
