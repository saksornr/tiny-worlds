// The map of our miniature Quanzhou. +X is east, +Z is south (toward the viewer), 1 unit ~ 1.8 m.
import { fbm, smooth, lerp, clamp } from '../util/rng.js';

export const HW = 90; // half width (x)
export const HD = 70; // half depth (z)
export const WATER_Y = -0.6;
export const BASE_Y = -8;

export const RIVER = [
  [-92, 40], [-70, 39], [-46, 41.5], [-22, 39.5], [2, 40.5], [22, 39], [32, 37], [44, 34], [54, 31], [62, 24],
  [69, 15], [80, 12], [92, 7], [92, 74], [-92, 74],
];
export const ISLAND = [[58, 52], [63, 46], [74, 43.5], [84, 46], [87, 54], [84, 62.5], [73, 66], [63, 62.5]];
export const CANAL = [[-64, -43], [-66.5, -28], [-67.5, -12], [-69, 0], [-70, 12], [-68, 26], [-66, 36], [-65, 44]];
export const CANAL_W = 3.6;
export const POND = { x: 47, z: -20, rx: 9.5, rz: 7.5 };
export const FALLS = { x: -64, z: -43.5, r: 3.4 };
export const LAOZI = { x: -38, z: -48, h: 6.2 };
export const PEAK_PAVILION = { x: -58, z: -58 };
export const TEA = { x0: 34, x1: 84, z0: -68, z1: -39 };

function segDist(px, pz, ax, az, bx, bz) {
  const dx = bx - ax, dz = bz - az;
  const t = clamp(((px - ax) * dx + (pz - az) * dz) / (dx * dx + dz * dz || 1), 0, 1);
  return Math.hypot(px - ax - dx * t, pz - az - dz * t);
}
export function polySDF(px, pz, poly) {
  let d = Infinity, inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, zi] = poly[i], [xj, zj] = poly[j];
    d = Math.min(d, segDist(px, pz, xi, zi, xj, zj));
    if (zi > pz !== zj > pz && px < ((xj - xi) * (pz - zi)) / (zj - zi) + xi) inside = !inside;
  }
  return inside ? -d : d;
}
function lineDist(px, pz, pts) {
  let d = Infinity;
  for (let i = 1; i < pts.length; i++) d = Math.min(d, segDist(px, pz, pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1]));
  return d;
}

/** negative inside water, positive on land (approximate distance in units) */
export function waterSDF(x, z) {
  let d = polySDF(x, z, RIVER);
  // the river polygon reaches past the board edge: do not count those edges as shore
  if (z > 45 && d < 0) d = Math.min(d, -6);
  const isl = polySDF(x, z, ISLAND);
  d = Math.max(d, -isl);
  d = Math.min(d, lineDist(x, z, CANAL) - CANAL_W / 2);
  const px = (x - POND.x) / POND.rx, pz = (z - POND.z) / POND.rz;
  const wob = 1 + (fbm(Math.atan2(pz, px) * 2.3 + 7, 0.5) - 0.45) * 0.28;
  d = Math.min(d, (Math.hypot(px, pz) - wob) * Math.min(POND.rx, POND.rz));
  d = Math.min(d, Math.hypot(x - FALLS.x, z - FALLS.z) - FALLS.r);
  return d;
}

export function mountainHeight(x, z) {
  const ramp = smooth(-37, -66, z);
  if (ramp <= 0) return 0;
  const g = (c, w) => Math.exp(-(((x - c) / w) ** 2));
  const ridge = 6.5 + 12 * g(-42, 26) + 8 * g(58, 20) + 5 * g(2, 16) + 4 * g(-82, 12);
  let h = ramp * ridge * (0.62 + 0.75 * fbm(x * 0.07 + 3, z * 0.07 + 9));
  h += ramp * (fbm(x * 0.22, z * 0.22) - 0.5) * 2.6;
  // terraced tea garden
  if (x > TEA.x0 && x < TEA.x1 && z < TEA.z1) {
    const w = smooth(TEA.x0, TEA.x0 + 6, x) * smooth(TEA.x1, TEA.x1 - 4, x);
    const step = 1.35;
    const k = h / step;
    const f = k - Math.floor(k);
    const terr = (Math.floor(k) + smooth(0.72, 1, f)) * step;
    h = lerp(h, terr, w);
  }
  return Math.max(0, h);
}

export function heightAt(x, z) {
  let h = mountainHeight(x, z);
  // Laozi's ledge
  const dl = Math.hypot(x - LAOZI.x, (z - LAOZI.z) * 1.25);
  h = lerp(h, LAOZI.h, smooth(11, 6.5, dl));
  const dp = Math.hypot(x - PEAK_PAVILION.x, z - PEAK_PAVILION.z);
  h = lerp(h, 17, smooth(6.5, 3, dp));
  // waterfall cliff
  const dfx = Math.abs(x - FALLS.x);
  if (dfx < 9 && z < -45) h = Math.max(h, 9.5 * smooth(-45.8, -47.4, z) * smooth(9, 3, dfx));
  const w = waterSDF(x, z);
  if (w < 0) return Math.min(h, WATER_Y - 0.15 - Math.min(2.4, -w * 0.55));
  if (w < 0.7) return Math.min(h, lerp(WATER_Y - 0.15, Math.max(h, 0), w / 0.7));
  return h;
}

/** painted streets: [points, width, style] */
export const ROADS = [
  { pts: [[-86, 0], [20, 0]], w: 5.4, style: 'slab' }, // West Street 西街
  { pts: [[20, 0], [88, 0]], w: 5.4, style: 'slab' }, // East Street 东街
  { pts: [[20, -35], [20, 34]], w: 6.4, style: 'asphalt' }, // Zhongshan Road 中山路
  { pts: [[20, 22], [63, 22]], w: 4.8, style: 'asphalt' }, // Tumen Street 涂门街
  { pts: [[62, 22], [62, -35]], w: 4.6, style: 'asphalt' },
  { pts: [[20, -35], [62, -35]], w: 4.6, style: 'asphalt' },
  { pts: [[-76, 33], [31, 33]], w: 4.6, style: 'slab' }, // waterfront
  { pts: [[-76, 33], [-76, 0]], w: 4.4, style: 'asphalt' },
  // footpaths
  { pts: [[-30, -2], [-30, -9]], w: 4.2, style: 'path' },
  { pts: [[-55, 10], [14, 10]], w: 1.6, style: 'path' },
  { pts: [[-42, 3], [-42, 31]], w: 1.8, style: 'path' },
  { pts: [[-16, 3], [-16, 31]], w: 1.8, style: 'path' },
  { pts: [[-55, 3], [-55, 31]], w: 1.6, style: 'path' },
  { pts: [[30, -2], [31, -12], [36, -17], [36.5, -26], [47, -29.5], [57, -25], [58, -14], [50, -10], [36, -10], [31, -12]], w: 1.7, style: 'path' },
  { pts: [[-30, -34], [-33, -40], [-42, -41], [-42, -44], [-38, -45]], w: 1.5, style: 'stair' },
  { pts: [[-8, -36], [-4, -42], [-14, -46], [-8, -52], [-20, -58]], w: 1.2, style: 'path' },
  { pts: [[30, 35], [40, 30], [56, 25], [62, 22]], w: 2.4, style: 'path' },
];

/** courtyard / plaza paving rectangles [x0,z0,x1,z1,style] */
export const PLAZAS = [
  [-56, -37, -4, -8.4, 'templeBrick'],
  [-33, -36, -27, -8, 'slab'],
  [13, -7, 27, 7, 'round'],
  [-5, 13, 13, 30, 'templeBrick'],
  [29, 5.5, 60, 18.8, 'slab'],
  [-72, 3.4, 15, 31, 'earth'],
  [-72, -7.6, 15, -3, 'slab'],
  [14.6, -33, 25.4, 30, 'walk'],
  [27, 25, 56, 30.5, 'templeBrick'],
  [64, -32, 87, -3, 'earth'],
  [27, -8, 60, -3, 'walk'],
  [-76, 35, 30, 38.2, 'walk'],
];

export const BRIDGE = { a: [27.5, 35.2], b: [65.5, 50.5], deck: 0.55 };
export const PADDIES = { x0: -89, x1: -79.6, z0: -30, z1: 28 };
