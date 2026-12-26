import { DIORAMA } from './config';

export function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

// Deterministic pseudo-random noise for natural limestone strata & rocky cliff facets
function hash2(ix: number, iz: number): number {
  const n = Math.sin(ix * 127.1 + iz * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

export function valueNoise(x: number, z: number): number {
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

export function fbm(x: number, z: number): number {
  let v = 0;
  let amp = 0.55;
  let freq = 1;
  for (let i = 0; i < 3; i++) {
    v += amp * valueNoise(x * freq, z * freq);
    freq *= 2.07;
    amp *= 0.45;
  }
  return v;
}

// Yuzhong Peninsula north & south shorelines
export function getYuzhongBounds(x: number): { zNorth: number; zSouth: number; valid: boolean } {
  if (x > 19.8) return { zNorth: -0.2, zSouth: -0.2, valid: false };
  const prowT = clamp((x - 9.2) / (19.8 - 9.2), 0, 1);
  const taper = Math.pow(prowT, 1.55);

  const baseNorth = -6.45 + 0.42 * Math.sin(x * 0.14);
  const baseSouth = 10.45 + 0.32 * Math.cos(x * 0.13);

  const zNorth = lerp(baseNorth, -0.2, taper);
  const zSouth = lerp(baseSouth, -0.2, taper);
  return { zNorth, zSouth, valid: zSouth - zNorth > 0.12 };
}

// North Bank (Jiangbei) south shoreline (facing Jialing River)
export function getNorthBankShoreZ(x: number): number {
  const base = -14.7 + 0.35 * Math.sin(x * 0.16);
  const eastRecess = smoothstep(9.5, 18.0, x) * 6.4;
  return base - eastRecess;
}

// South Bank (Nan'an) north shoreline (facing Yangtze River)
export function getSouthBankShoreZ(x: number): number {
  const t = clamp((x - 11.4) / 8.4, -1, 1);
  const bulge = Math.max(0, 1 - t * t);
  return 20.5 - 4.55 * Math.pow(bulge, 0.72);
}

// Positive = inland distance on whichever bank/peninsula; Negative = water distance
export function getLandSignedDistance(x: number, z: number): {
  dist: number;
  zone: 'yuzhong' | 'north' | 'south' | 'water';
} {
  // 1. Yuzhong Peninsula
  let dYuzhong = -999;
  const yb = getYuzhongBounds(x);
  if (x <= 20.4) {
    const dN = z - yb.zNorth;
    const dS = yb.zSouth - z;
    const dE = 19.8 - x;
    dYuzhong = Math.min(dN, dS, dE * 0.95);
  }

  // 2. North Bank (Jiangbei)
  const northShore = getNorthBankShoreZ(x);
  const dNorth = northShore - z;

  // 3. South Bank (Nan'an)
  const southShore = getSouthBankShoreZ(x);
  const dSouth = z - southShore;

  const maxD = Math.max(dYuzhong, dNorth, dSouth);
  if (maxD <= 0) {
    return { dist: maxD, zone: 'water' };
  }
  if (dYuzhong >= dNorth && dYuzhong >= dSouth) {
    return { dist: dYuzhong, zone: 'yuzhong' };
  }
  if (dNorth >= dSouth) {
    return { dist: dNorth, zone: 'north' };
  }
  return { dist: dSouth, zone: 'south' };
}

// Helper for crisp architectural flat pads with smooth rocky transition skirts
function blendPad(
  baseH: number,
  x: number,
  z: number,
  x0: number,
  x1: number,
  z0: number,
  z1: number,
  padY: number,
  margin: number
): number {
  const dx = Math.max(x0 - x, 0, x - x1);
  const dz = Math.max(z0 - z, 0, z - z1);
  const d = Math.hypot(dx, dz);
  const w = 1 - smoothstep(0, margin, d);
  return lerp(baseH, padY, w);
}

function blendCirclePad(
  baseH: number,
  x: number,
  z: number,
  cx: number,
  cz: number,
  r: number,
  padY: number,
  margin: number
): number {
  const d = Math.max(0, Math.hypot(x - cx, z - cz) - r);
  const w = 1 - smoothstep(0, margin, d);
  return lerp(baseH, padY, w);
}

/**
 * Shared exact terrain elevation for all meshes, props, roads, trees, and characters.
 * Returns Y in world units. Water surface is at Y = 0.0, riverbed at Y = -1.65.
 */
export function getTerrainHeight(x: number, z: number): number {
  const { dist, zone } = getLandSignedDistance(x, z);

  if (dist <= -0.9) {
    // Deep riverbed with subtle undulations
    const bedRipple = (fbm(x * 0.14, z * 0.14) - 0.5) * 0.22;
    return DIORAMA.RIVERBED_Y + bedRipple;
  }

  // Smooth seawall embankment transition across dist in [-0.9, +0.65]
  const bankFactor = smoothstep(-0.85, 0.55, dist);

  let targetY = 1.0;

  if (zone === 'yuzhong' || (zone === 'water' && z > -10 && z < 13 && x < 21)) {
    const yb = getYuzhongBounds(x);
    const width = Math.max(0.5, yb.zSouth - yb.zNorth);
    const v = clamp((z - yb.zNorth) / width, 0, 1); // 0 at north Jialing shore, 1 at south Yangtze shore

    // Natural asymmetric ridge peaking slightly north of center (classic Yuzhong silhouette)
    const ridgeCurve = Math.sin(Math.pow(v, 0.85) * Math.PI);
    const eastDrop = 1 - smoothstep(8.2, 17.5, x) * 0.68;
    const westUndulate = 0.85 + 0.15 * Math.sin(x * 0.18 + 0.8);
    const rockNoise = (fbm(x * 0.26, z * 0.26) - 0.5) * 0.9;

    targetY = 1.15 + ridgeCurve * 7.6 * eastDrop * westUndulate + rockNoise * smoothstep(0.6, 2.2, dist);

    // 1. Jialing Riverside Binjiang Road & Promenade (flat at Y = 1.05)
    const northRoadDist = Math.abs(z - (yb.zNorth + 0.95));
    if (x < 11.2) {
      const roadW = 1 - smoothstep(0.75, 1.85, northRoadDist);
      targetY = lerp(targetY, 1.05, roadW);
    }

    // 2. Yangtze Riverside Road & Promenade (flat at Y = 1.35)
    const southRoadDist = Math.abs(z - (yb.zSouth - 0.95));
    if (x < 10.8) {
      const roadW = 1 - smoothstep(0.75, 1.85, southRoadDist);
      targetY = lerp(targetY, 1.35, roadW);
    }

    // 3. Liziba Viewing Deck flat pad at (-14, -5.6), Y = 1.08
    targetY = blendPad(targetY, x, z, -17.0, -11.0, -6.1, -4.6, 1.08, 1.1);

    // 4. Liziba Apartment Tower terraced hillside behind viewing deck
    targetY = blendPad(targetY, x, z, -16.5, -11.5, -3.5, -0.8, 2.4, 1.6);

    // 5. Spiral Viaduct West-South gentle basin around (-15.5, 5.6) so tall piers rise dramatically
    targetY = blendCirclePad(targetY, x, z, -15.5, 5.8, 3.3, 2.1, 2.4);

    // 6. Upper Central Plateau (Cangbai Road + Jiefangbei Square) — crisp Y = 9.0
    targetY = blendPad(targetY, x, z, -4.6, 8.6, -1.35, 3.85, 9.0, 2.1);

    // 7. Hongyadong Cliff Backslope (steeply stepping from Y=1.05 at Z=-5.0 up to Y=9.0 at Z=-1.35)
    if (x >= -1.6 && x <= 6.4 && z >= -5.2 && z <= -1.0) {
      const cliffT = clamp((z - -5.0) / (-1.35 - -5.0), 0, 1);
      const cliffProfile = lerp(1.05, 9.0, smoothstep(0, 1, cliffT));
      const xFade =
        smoothstep(-1.6, -0.5, x) * (1 - smoothstep(5.3, 6.4, x));
      targetY = lerp(targetY, cliffProfile, xFade * 0.92);
    }

    // 8. Old Quarter / Hotpot & Teahouse Mid-Terrace — crisp Y = 4.8
    targetY = blendPad(targetY, x, z, -6.2, 5.6, 5.4, 8.2, 4.8, 1.6);

    // 9. Yangtze Cableway North Station Bastion at (6.8, 9.1), Y = 5.2
    targetY = blendPad(targetY, x, z, 5.4, 8.3, 7.8, 9.9, 5.2, 1.2);

    // 10. Raffles City Podium Terrace at X in [10.6, 16.5], Y = 3.25
    targetY = blendPad(targetY, x, z, 10.6, 16.4, -3.5, 5.4, 3.25, 1.8);

    // 11. Chaotianmen Stepped River Prow tapering gracefully toward the confluence
    if (x > 16.0) {
      const prowSlope = smoothstep(16.0, 19.6, x);
      targetY = lerp(targetY, 0.72, prowSlope);
    }
  } else if (zone === 'north' || z <= -12) {
    // Jiangbei North Bank: lower river promenade + raised urban bench for bridge abutment
    const shoreZ = getNorthBankShoreZ(x);
    const inland = Math.max(0, shoreZ - z);
    const promenade = 1.2;
    const upperBench = 5.85;
    const stepUp = smoothstep(1.1, 2.8, inland);
    const rockN = (fbm(x * 0.22, z * 0.22) - 0.5) * 0.45;
    targetY = lerp(promenade, upperBench, stepUp) + rockN * (1 - smoothstep(2.5, 4.0, inland));

    // Crisp flat abutment pad for Qiansimen Bridge north landing at X in [6.4, 10.8]
    targetY = blendPad(targetY, x, z, 6.5, 10.7, -19.8, -16.0, 6.0, 1.3);
  } else {
    // Nan'an South Bank rocky cliff headland
    const shoreZ = getSouthBankShoreZ(x);
    const inland = Math.max(0, z - shoreZ);
    const rockN = (fbm(x * 0.28, z * 0.28) - 0.5) * 0.55;
    targetY = 1.15 + smoothstep(0.2, 2.2, inland) * 3.85 + rockN;

    // Cableway South Station flat terrace at (10.8, 17.8), Y = 4.6
    targetY = blendPad(targetY, x, z, 8.8, 12.8, 16.8, 19.6, 4.6, 1.1);
    // Nanshan Pavilion peak at (15.4, 18.2), Y = 5.6
    targetY = blendCirclePad(targetY, x, z, 15.4, 18.2, 1.3, 5.65, 1.2);
  }

  return lerp(DIORAMA.RIVERBED_Y, targetY, bankFactor);
}

/**
 * Returns 0.0 for pure Jialing River (Jade Emerald) and 1.0 for pure Yangtze River (Warm Amber),
 * with an iconic swirling Yuanyang "Hotpot" mixing plume extending east past Chaotianmen prow!
 */
export function getRiverConfluenceMix(x: number, z: number): number {
  if (x < 16.5) {
    // Clearly separated by Yuzhong Peninsula
    return smoothstep(-2.0, 4.0, z);
  }
  // Downstream of Chaotianmen prow: sinuous swirling shear boundary!
  const dx = x - 16.5;
  const shearCenter = -0.3 + Math.sin(dx * 0.55) * 1.15 + Math.cos(dx * 1.1) * 0.35;
  const bandWidth = 1.2 + dx * 0.42;
  return smoothstep(shearCenter - bandWidth, shearCenter + bandWidth, z);
}

export function isOnWater(x: number, z: number): boolean {
  return getLandSignedDistance(x, z).dist < -0.15;
}
