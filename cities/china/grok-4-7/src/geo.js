import { clamp, fbm, lerp, ridged, smootherstep, smoothstep } from './noise.js';

export const WATER_Y = 0.02;
export const TABLE_RADIUS = 33.5;
export const WORLD = 64;

export const LANDMARKS = {
  overview: { pos: [41.8, 31.4, 30.6], target: [3.6, 7.4, 0.2] },
  chaotianmen: { pos: [27.8, 11.4, 9.6], target: [16.2, 3.6, 0.1] },
  raffles: { pos: [27.4, 23.4, 18.8], target: [11.05, 13.4, 0.3] },
  hongyadong: { pos: [11.2, 8.6, 12.4], target: [4.6, 4.8, 4.1] },
  jiefangbei: { pos: [12.8, 20.8, 18.2], target: [-2.1, 8.8, 0.3] },
  hall: { pos: [-16.8, 15.2, 5.4], target: [-8.4, 11.4, -1.3] },
  liziba: { pos: [-8.2, 9.8, 15.6], target: [-14.2, 5.5, 7.3] },
  cableway: { pos: [12.4, 11.4, -4.8], target: [2.2, 6.2, -9.6] },
  stairs: { pos: [5.6, 8.2, -8.6], target: [2.4, 4.0, -2.2] },
  hotpot: { pos: [1.2, 7.8, -11.2], target: [4.4, 3.3, -4.5] },
};

export function peninsulaCenter(x) {
  return 0.35 * Math.sin(x * 0.11) + 0.18 * Math.sin(x * 0.27);
}

export function peninsulaHalfWidth(x) {
  const t = smootherstep(-19.5, 16.2, x);
  const tip = smootherstep(13.4, 16.9, x);
  return lerp(8.5, 4.15, t) * (1 - tip * 0.26) + 0.22 * Math.sin(x * 0.4);
}

export function yangtzeWidth(x) {
  return 7.4 + 0.55 * Math.sin(x * 0.15) + smoothstep(12, 22, x) * 2.6;
}

export function jialingWidth(x) {
  return 6.6 + 0.5 * Math.cos(x * 0.18) + smoothstep(12, 22, x) * 2.3;
}

function peninsulaField(x, z) {
  const c = peninsulaCenter(x);
  const hw = peninsulaHalfWidth(x);
  const along = Math.max(-20.2 - x, x - 16.35);
  const across = Math.abs(z - c) - hw;
  return Math.max(along, across);
}

function northBankField(x, z) {
  const shore = peninsulaCenter(x) + peninsulaHalfWidth(Math.min(x, 15.2)) + jialingWidth(x);
  const inner = shore - z;
  const outer = z - 29.5;
  const west = -30 - x;
  const east = x - 30;
  return Math.max(inner, outer, west, east);
}

function southBankField(x, z) {
  const shore = peninsulaCenter(x) - peninsulaHalfWidth(Math.min(x, 15.2)) - yangtzeWidth(x);
  const inner = z - shore;
  const outer = -29.5 - z;
  const west = -30 - x;
  const east = x - 30;
  return Math.max(inner, outer, west, east);
}

function eastSpitField(x, z) {
  const dx = (x - 24.5) / 5.2;
  const dz = (z + 0.4) / 3.4;
  return Math.sqrt(dx * dx + dz * dz) - 1;
}

export function landSDF(x, z) {
  return Math.min(
    peninsulaField(x, z),
    northBankField(x, z),
    southBankField(x, z),
    eastSpitField(x, z),
  );
}

export function isLand(x, z, margin = 0) {
  return landSDF(x, z) < -margin;
}

export function shoreFactor(x, z) {
  return smoothstep(-0.15, -2.4, landSDF(x, z));
}

export function heightAt(x, z) {
  const sdf = landSDF(x, z);
  if (sdf > 0.55) return -1.35;

  const inland = clamp(-sdf, 0, 8);
  const cliff = smootherstep(0.42, -0.55, sdf);
  const n = fbm(x * 0.11 + 8.2, z * 0.11 - 3.4, 5);
  const ridge = ridged(x * 0.07, z * 0.07);

  let h = 0.3 + cliff * (1.72 + inland * 0.42);
  h += n * 0.38 * cliff;
  h += ridge * 0.34 * cliff;

  const pen = peninsulaField(x, z);
  if (pen < 0.4) {
    const c = peninsulaCenter(x);
    const hw = Math.max(peninsulaHalfWidth(x), 0.8);
    const across = 1 - clamp(Math.abs(z - c) / hw, 0, 1);
    const westHill = smootherstep(8, -16, x);
    h += across * (1.35 + westHill * 2.85);
    h += Math.sin(x * 0.33) * 0.18 * across;
    const terrace = Math.round(h * 2.8) / 2.8;
    h = lerp(h, terrace, 0.34 * across);
    const jiefang = Math.exp(-((x + 2.1) ** 2 + (z - 0.3) ** 2) / 18);
    h += jiefang * 1.15;
    const hall = Math.exp(-((x + 8.4) ** 2 + (z + 1.4) ** 2) / 10);
    h += hall * 0.62;
    const tip = smootherstep(10, 15.8, x);
    h -= tip * 0.7;
  }

  if (northBankField(x, z) < 0.4) {
    h += 1.28 + fbm(x * 0.08, z * 0.08, 4) * 1.35;
    h += smootherstep(18, 26, z) * 1.15;
  }

  if (southBankField(x, z) < 0.4) {
    h += 1.48 + fbm(x * 0.09 + 2, z * 0.09, 4) * 1.55;
    h += smootherstep(-18, -26, z) * 1.25;
  }

  const edge = 1 - smootherstep(TABLE_RADIUS - 3.2, TABLE_RADIUS - 0.4, Math.hypot(x, z));
  h = Math.max(h, 0.32 * cliff);
  return lerp(-1.25, h, edge);
}

export function normalAt(x, z) {
  const e = 0.18;
  const hL = heightAt(x - e, z);
  const hR = heightAt(x + e, z);
  const hD = heightAt(x, z - e);
  const hU = heightAt(x, z + e);
  const nx = hL - hR;
  const ny = 2 * e;
  const nz = hD - hU;
  const len = Math.hypot(nx, ny, nz) || 1;
  return [nx / len, ny / len, nz / len];
}

export function placeOnLand(x, z, yOff = 0) {
  return [x, heightAt(x, z) + yOff, z];
}

export function findShore(x, side = 1) {
  const c = peninsulaCenter(x);
  const hw = peninsulaHalfWidth(x);
  return c + side * (hw - 0.15);
}

export function oppositeShore(x, side = 1) {
  if (side > 0) {
    return peninsulaCenter(x) + peninsulaHalfWidth(Math.min(x, 15.2)) + jialingWidth(x);
  }
  return peninsulaCenter(x) - peninsulaHalfWidth(Math.min(x, 15.2)) - yangtzeWidth(x);
}
