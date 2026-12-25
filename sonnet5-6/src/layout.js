// The map of the miniature world: every landmark, waterway and path lives here
// so that terrain, buildings, boats and villagers all agree on where things are.
import { polyDist } from './util.js';

export const TRAY = { rx: 34, rz: 25 };
export const WATER_Y = 0;
export const GROUND = 0.9;

export const PEAKS = [
  // x, z, radius, height
  [-22, -15, 5.5, 12], [-14, -19.5, 5, 15.5], [-8, -19.6, 4.2, 9.5], [-1, -20.5, 5.5, 13],
  [6, -20, 5, 17], [14, -19, 4.5, 11], [21, -16, 5.5, 13.5], [28, -8.5, 4.5, 8],
  [-28.5, -6, 4.5, 8.5], [-19.5, -10.5, 2.8, 5.5], [10, -15.5, 2.6, 5.5], [-30, 3, 2.6, 4],
];
export const SUMMIT_PAVILION = { x: 6, z: -20, peak: 4 };

export const RIVER = [
  [-8, -14.2], [-8.8, -11], [-10.2, -7.5], [-11, -4], [-10.6, -0.5], [-8.8, 2.8],
  [-5.8, 5.6], [-2.2, 7.6], [1.6, 8.8], [4.5, 10],
];
export const riverHalfWidth = (t) => 1.55 + 0.45 * Math.min(1, t * 1.6);
// Town stretch of the river: stone quays instead of soft banks.
export const TOWN_T = [0.1, 0.44];

export const POOL = { x: -8, z: -13.9, r: 2.5 };
export const WATERFALL = { top: [-8, -16.9], bottom: [-8, -14.6], width: 1.6 };
export const LAKE = { x: 11, z: 12, rx: 9.5, rz: 7.5 };
export const ISLAND = { x: 14.5, z: 9.3, r: 2.0 };
export const POND = { x: -14.5, z: 13, r: 3.2 };
export const GARDEN = { x0: -21, x1: -8, z0: 8, z1: 18.5 };
export const HERO = { x: 3, z: -2, hx: 4.2, hz: 3.4, top: 2.0 };
export const PLAZA = { x: 3, z: 3.6, hx: 5.2, hz: 2.6 };
export const PAGODA = { x: 15, z: -9.6, r: 1.8, hillR: 5.5, top: 4.2 };
export const TERRACES = { x: 24, z: 1, r: 7.2, h: 3.6, step: 0.45 };
export const BAMBOO = { x: -24, z: -1, r: 4.6 };
export const DOCK = { x: 7.2, z0: 5.2, z1: 7.6, y: 0.32 };
export const ZIGZAG = [[13.9, 5.0], [14.9, 5.9], [13.7, 6.7], [14.8, 7.5], [14.5, 8.0]];
export const GO_SPOT = { x: -3.4, z: -3.3 };
export const KITE_SPOT = { x: -4.2, z: 18.6 };
export const CHILD_SPOT = { x: 1.5, z: 19.0, r: 1.3 };
export const TEA_TABLE = { x: -2.4, z: 4.6 };

// Arched bridges: centre, axis (across the river) and half length.
function bridgeAt(cx, cz, pts) {
  const r = polyDist(cx, cz, pts);
  return { x: cx, z: cz, ax: -r.tz, az: r.tx, half: 3.2, rise: 1.35 };
}
export const BRIDGES = [bridgeAt(-0.4, 8.2, RIVER), { ...bridgeAt(-11, -4, RIVER), half: 3.0, rise: 1.25 }];

export function riverOffset(pts, off) {
  return pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz);
    return [p[0] - (dz / l) * off, p[1] + (dx / l) * off];
  });
}
// Quay streets along both banks of the town canal.
const townSeg = RIVER.slice(1, 5);
export const TOWN_E = riverOffset(townSeg, -2.95);
export const TOWN_W = riverOffset(townSeg, 2.95);
export const TOWN_HOUSE_E = riverOffset(townSeg, -4.75);
export const TOWN_HOUSE_W = riverOffset(townSeg, 4.75);

// ---------- walking graph ----------
export const NODES = {
  plazaC: [3, 3.6], plazaW: [-0.8, 2.6], plazaE: [7.2, 3.4], heroFoot: [3, 3.1], heroTop: [3, 0.5],
  gate: [0.98, 3.75], bridgeN: [0.62, 4.96], bridgeS: [-1.42, 11.44], south: [-4.5, 14.2],
  gardenGateOut: [-7.0, 13.2], pE: [-10.4, 13.4], pNE: [-11.3, 10.3], pN: [-14.2, 9.2], pNW: [-17.6, 10.0],
  pW: [-18.0, 12.7], pSW: [-17.8, 16.0], pS: [-14.6, 17.0], pSE: [-11.4, 16.2], gardenN: [-14.2, 6.6],
  lakeW: [1.8, 15.6], lakeS: [8, 20.6], lakeSE: [16.5, 19.8], lakeE: [21.5, 12.5], lakeNE: [19, 5.6],
  zigShore: [13.9, 5.0], island: [14.5, 8.0], dock: [7.2, 7.25], dockFoot: [7.2, 4.6],
  east1: [9.8, -1.5], hill0: [11.2, -5.0], hill1: [12.8, -7.0], pagoda: [14.0, -7.75],
  terr0: [18.2, -0.6], market1: [-4.2, 1.9], market2: [-6.4, -0.6],
  goSpot: [-4.6, -2.0], meadow: [-2.0, 16.8],
  tE0: TOWN_E[0], tE1: TOWN_E[1], tE2: TOWN_E[2], tE3: TOWN_E[3],
  tW0: TOWN_W[0], tW1: TOWN_W[1], tW2: TOWN_W[2], tW3: TOWN_W[3],
  falls: [-11.4, -12.4], bamboo0: [-17.5, -5.0], bamboo1: [-21.0, -2.2],
};
export const EDGES = [
  ['plazaC', 'plazaW'], ['plazaC', 'plazaE'], ['plazaC', 'heroFoot'], ['heroFoot', 'heroTop'],
  ['plazaC', 'gate'], ['gate', 'bridgeN'], ['bridgeN', 'bridgeS'], ['bridgeS', 'south'],
  ['south', 'gardenGateOut'], ['gardenGateOut', 'pE'], ['pE', 'pNE'], ['pNE', 'pN'], ['pN', 'pNW'],
  ['pNW', 'pW'], ['pW', 'pSW'], ['pSW', 'pS'], ['pS', 'pSE'], ['pSE', 'pE'], ['pN', 'gardenN'],
  ['bridgeS', 'lakeW'], ['lakeW', 'meadow'], ['meadow', 'south'], ['lakeW', 'lakeS'], ['lakeS', 'lakeSE'],
  ['lakeSE', 'lakeE'], ['lakeE', 'lakeNE'], ['lakeNE', 'zigShore'], ['zigShore', 'plazaE'],
  ['zigShore', 'island'], ['plazaE', 'dockFoot'], ['dockFoot', 'dock'],
  ['plazaE', 'east1'], ['east1', 'hill0'], ['hill0', 'hill1'], ['hill1', 'pagoda'], ['east1', 'terr0'], ['terr0', 'lakeNE'],
  ['plazaW', 'market1'], ['market1', 'market2'], ['market2', 'tE3'], ['market2', 'goSpot'],
  ['tE3', 'tE2'], ['tE2', 'tE1'], ['tE1', 'tE0'], ['tW0', 'tW1'], ['tW1', 'tW2'], ['tW2', 'tW3'],
  ['tE2', 'tW2'], ['tW0', 'falls'], ['tW1', 'bamboo0'], ['bamboo0', 'bamboo1'], ['tW3', 'gardenN'],
];
// Edges that must follow a shaped route (bridges).
export const EDGE_VIA = {
  'zigShore|island': ZIGZAG.slice(1, -1),
};
