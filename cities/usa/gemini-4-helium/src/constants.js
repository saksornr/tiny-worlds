// Single source of truth for dimensions, tiers, curves, and closed vehicle loops.

export const DIORAMA = {
  halfW: 34, // X: -34 .. +34 (68 units wide)
  halfD: 28, // Z: -28 .. +28 (56 units deep)
  cornerR: 1.5,

  // Vertical strata (Y coordinates)
  plinthBottomY: -5.2,
  plinthTopY: -0.35,
  cutawayBottomY: -3.2,
  riverbedY: -3.05,
  waterY: -0.78,
  roadY: 0.0,
  sidewalkY: 0.24,
  squareY: 0.26,
  moonwalkY: 0.68,
  pierY: -0.05,
};

// Mississippi Crescent curve (North shoreline facing the French Quarter)
export function shoreZ(x) {
  return 16.6 - 0.0022 * x * x;
}

// Steamboat Natchez cruising curve downstream (-X to +X)
export function riverPathZ(x) {
  return 22.4 - 0.0020 * x * x;
}

// Derivative dZ/dX for steamboat yaw alignment along crescent bend
export function riverPathSlope(x) {
  return -0.0040 * x;
}

// Closed rounded-rectangle path sampler (clockwise or counter-clockwise)
export function createRoundedRectLoop({ minX, maxX, minZ, maxZ, radius }) {
  const r = Math.min(radius, (maxX - minX) / 2, (maxZ - minZ) / 2);
  const wStraight = maxX - minX - 2 * r;
  const dStraight = maxZ - minZ - 2 * r;
  const arcLen = 0.5 * Math.PI * r;

  // Segments ordered counter-clockwise in XZ looking from +Y (south: +X, east: -Z, north: -X, west: +Z)
  const segments = [
    // South straight: left -> right along maxZ
    { type: 'line', len: wStraight, x0: minX + r, z0: maxZ, dx: 1, dz: 0 },
    // SE corner arc around (maxX - r, maxZ - r), angle: PI/2 -> 0
    { type: 'arc', len: arcLen, cx: maxX - r, cz: maxZ - r, r, a0: Math.PI / 2, da: -Math.PI / 2 },
    // East straight: south -> north along maxX
    { type: 'line', len: dStraight, x0: maxX, z0: maxZ - r, dx: 0, dz: -1 },
    // NE corner arc around (maxX - r, minZ + r), angle: 0 -> -PI/2
    { type: 'arc', len: arcLen, cx: maxX - r, cz: minZ + r, r, a0: 0, da: -Math.PI / 2 },
    // North straight: right -> left along minZ
    { type: 'line', len: wStraight, x0: maxX - r, z0: minZ, dx: -1, dz: 0 },
    // NW corner arc around (minX + r, minZ + r), angle: -PI/2 -> -PI
    { type: 'arc', len: arcLen, cx: minX + r, cz: minZ + r, r, a0: -Math.PI / 2, da: -Math.PI / 2 },
    // West straight: north -> south along minX
    { type: 'line', len: dStraight, x0: minX, z0: minZ + r, dx: 0, dz: 1 },
    // SW corner arc around (minX + r, maxZ - r), angle: PI -> PI/2
    { type: 'arc', len: arcLen, cx: minX + r, cz: maxZ - r, r, a0: Math.PI, da: -Math.PI / 2 },
  ];

  const totalLength = segments.reduce((acc, s) => acc + s.len, 0);

  function sample(u, offset = 0) {
    // u in [0, 1), offset > 0 pushes outward (right of CCW motion)
    let dist = (((u % 1) + 1) % 1) * totalLength;
    for (let i = 0; i < segments.length; i++) {
      const s = segments[i];
      if (dist <= s.len || i === segments.length - 1) {
        const t = Math.min(1, Math.max(0, dist / s.len));
        if (s.type === 'line') {
          const tx = s.dx;
          const tz = s.dz;
          // Right-hand normal in XZ (cross(T, UP)): T=(1,0)->N=(0,1) outward on south
          const nx = -tz;
          const nz = tx;
          return {
            x: s.x0 + s.dx * s.len * t + nx * offset,
            z: s.z0 + s.dz * s.len * t + nz * offset,
            tx,
            tz,
            nx,
            nz,
            angle: Math.atan2(tx, tz),
          };
        } else {
          const ang = s.a0 + s.da * t;
          const rr = s.r + offset;
          const nx = Math.cos(ang);
          const nz = Math.sin(ang);
          // Tangent direction of decreasing angle: (sin(a), -cos(a))
          const tx = Math.sin(ang);
          const tz = -Math.cos(ang);
          return {
            x: s.cx + nx * rr,
            z: s.cz + nz * rr,
            tx,
            tz,
            nx,
            nz,
            angle: Math.atan2(tx, tz),
          };
        }
      }
      dist -= s.len;
    }
    return { x: 0, z: 0, tx: 1, tz: 0, nx: 0, nz: 1, angle: Math.PI / 2 };
  }

  function getPoints(samples = 160, offset = 0) {
    const pts = [];
    for (let i = 0; i <= samples; i++) {
      pts.push(sample(i / samples, offset));
    }
    return pts;
  }

  return { totalLength, sample, getPoints, minX, maxX, minZ, maxZ, radius: r };
}

// Riverfront + French Quarter historic Streetcar Loop
export const STREETCAR_LOOP = createRoundedRectLoop({
  minX: -29.0,
  maxX: 29.0,
  minZ: -24.2,
  maxZ: 10.6,
  radius: 4.2,
});

// Two-lane Decatur / French Quarter Cobblestone Avenue Loop
export const ROAD_LOOP = createRoundedRectLoop({
  minX: -25.8,
  maxX: 25.8,
  minZ: -21.0,
  maxZ: 7.2,
  radius: 3.1,
});
export const ROAD_HALF_WIDTH = 1.6;
export const LANE_OFFSET = 0.72; // outer CCW (+0.72), inner CW (-0.72)

// Horse-drawn Carriage Loop ringing Jackson Square
export const CARRIAGE_LOOP = createRoundedRectLoop({
  minX: -8.65,
  maxX: 8.65,
  minZ: -9.15,
  maxZ: 3.35,
  radius: 1.5,
});

// French Quarter authentic color palette
export const PALETTE = {
  cathedralCream: 0xe6d9c1,
  cathedralTrim: 0xd9c7a6,
  slateRoof: 0x353e48,
  slateBlue: 0x3d4b5c,
  copperPatina: 0x4c8a77,
  ironBlack: 0x1a1d21,
  brassGold: 0xcfa655,
  cafeGreen: 0x1c623f,
  streetcarRed: 0x9e1f23,
  streetcarRoof: 0xd2c3a7,
  steamboatWhite: 0xece3d2,
  steamboatRed: 0xa82529,
  walnutDark: 0x2b1b14,
  walnutMid: 0x422b1f,
  mossGreen: 0x677856,
  oakLeaf: 0x39562f,
  oakLeafLight: 0x4f703c,
  crapePink: 0xc96385,
  mardiPurple: 0x7b42b8,
  mardiGreen: 0x1f9e60,
  mardiGold: 0xe2b232,
  brickWarm: 0x944f3d,
  stuccoBlush: 0xdba695,
  stuccoButter: 0xe3c989,
  stuccoOchre: 0xd19652,
  stuccoSage: 0x95ac8b,
  stuccoCoral: 0xcf7258,
  stuccoLavender: 0xa897b5,
  stuccoAqua: 0x73a8a3,
  stuccoCerulean: 0x6c90a8,
  shutterGreen: 0x234736,
  shutterBurgundy: 0x57242b,
  shutterNavy: 0x223448,
  shutterSlate: 0x3e525c,
};

// Seeded deterministic PRNG so every reload produces the exact handcrafted city
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
