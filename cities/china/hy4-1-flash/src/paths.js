import * as THREE from 'three';
import { shoreZ, TIER_HEIGHTS, TIER_OFFSETS, groundAt } from './utils.js';

const cat = (pts, closed = false, curveType = 'catmullrom') =>
  new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(p[0], p[1], p[2])), closed, curveType, 0.5);

function shoreCurve(offset, y, x0 = -42, x1 = 42, n = 15) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const x = x0 + (x1 - x0) * i / n;
    pts.push([x, y, shoreZ(x) - offset]);
  }
  return cat(pts);
}

export function createPaths() {
  // Elevated monorail: closed loop diving through Liziba residential tower at (-21, 15, 1)
  const monorail = cat([
    [-43, 13.6, 9.5], [-33, 14.6, 4.5], [-21, 15.0, 1.0], [-10, 15.4, 0.4],
    [2, 16.0, -1.2], [14, 16.4, -4.0], [26, 16.0, -8.5], [34, 16.8, -16],
    [36, 18.6, -25], [24, 20.0, -29], [8, 20.8, -29.5], [-10, 20.4, -28.5],
    [-26, 19.4, -26], [-38, 17.0, -18], [-43, 14.6, -2],
  ], true);

  // Roads
  const binjiang = shoreCurve(0.75, TIER_HEIGHTS[0] + 0.08, -42, 40);
  const tier2 = shoreCurve(6.4, TIER_HEIGHTS[2] + 0.08, -41, 26);
  const tier4 = shoreCurve(18.2, TIER_HEIGHTS[4] + 0.08, -41, 20);
  const bridge = cat([[-45, 6.25, 23], [-22, 6.25, 23], [0, 6.25, 23], [22, 6.25, 23], [45, 6.25, 23]]);

  // Multi-level overpass loop (黄桷湾-inspired compact spiral/stack interchange)
  const overpass = cat([
    [10, 11.4, -14], [17, 11.6, -18], [25, 12.2, -17], [28, 13.2, -10],
    [24, 14.2, -4], [17, 14.8, -5], [13, 14.2, -10], [15, 13.2, -15],
    [22, 12.2, -20], [29, 11.2, -17], [30, 10.6, -9], [24, 10.2, -3],
    [16, 10.2, -2], [10, 10.6, -7],
  ], true);

  // River navigation routes
  const riverMain = cat([
    [-44, 0.85, 27], [-24, 0.85, 25], [-4, 0.85, 28], [16, 0.85, 27],
    [34, 0.85, 21], [43, 0.85, 11], [42, 0.85, 29], [26, 0.85, 31],
    [4, 0.85, 31], [-20, 0.85, 31], [-42, 0.85, 31],
  ], true);
  const riverInner = cat([
    [-38, 0.85, 18], [-18, 0.85, 17], [2, 0.85, 19], [16, 0.85, 17],
    [27, 0.85, 10], [36, 0.85, -4], [29, 0.85, 6], [17, 0.85, 22],
    [-2, 0.85, 23], [-22, 0.85, 21], [-38, 0.85, 22],
  ], true);

  // Pedestrian paths (all walkable surfaces)
  const promenadeWalk = shoreCurve(1.65, TIER_HEIGHTS[0] + 0.14, -40, 33);
  const tier2Walk = shoreCurve(7.9, TIER_HEIGHTS[2] + 0.14, -38, 22);
  const tier4Walk = shoreCurve(20.3, TIER_HEIGHTS[4] + 0.14, -38, 18);
  const bridgeWalkNorth = cat([[-43, 6.3, 22.1], [-20, 6.3, 22.1], [0, 6.3, 22.1], [20, 6.3, 22.1], [43, 6.3, 22.1]]);
  const bridgeWalkSouth = cat([[-43, 6.3, 23.9], [-20, 6.3, 23.9], [0, 6.3, 23.9], [20, 6.3, 23.9], [43, 6.3, 23.9]]);
  const plazaLoop = cat([
    [2.6, groundAt(2.6, -19) + 0.14, -19], [6, groundAt(6, -16.4) + 0.14, -16.4],
    [9.4, groundAt(9.4, -19) + 0.14, -19], [6, groundAt(6, -21.6) + 0.14, -21.6],
  ], true);

  // Shibati steep mountain staircase winding from upper alley to promenade
  const shibatiPts = [];
  for (let k = 4; k >= 0; k--) {
    const x = -11 + Math.sin(k * 1.3) * 1.2;
    const zEdge = shoreZ(x) - TIER_OFFSETS[k + 1];
    shibatiPts.push([x + 1.4, TIER_HEIGHTS[k + 1] + 0.14, zEdge - 1.6]);
    shibatiPts.push([x - 0.6, TIER_HEIGHTS[k] + 0.14, zEdge + 1.0]);
  }
  const shibati = cat(shibatiPts);

  // Hongyadong zig-zag terrace walkway
  const hongyadongWalk = cat([
    [-4, 15.6, 7.6], [2, 14.3, 8.4], [9, 12.9, 9.2], [13, 11.3, 9.8],
    [7, 9.8, 10.4], [0, 8.3, 10.9], [10, 6.8, 11.5], [4, 5.2, 12.0], [13, 3.4, 12.4],
  ]);

  return {
    monorail, binjiang, tier2, tier4, bridge, overpass, riverMain, riverInner,
    promenadeWalk, tier2Walk, tier4Walk, bridgeWalkNorth, bridgeWalkSouth,
    plazaLoop, shibati, hongyadongWalk,
    cablewayA: new THREE.Vector3(28, 22.5, -7),
    cablewayB: new THREE.Vector3(41, 18.5, 22),
  };
}
