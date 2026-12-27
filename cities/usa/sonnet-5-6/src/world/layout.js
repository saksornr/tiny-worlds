import * as THREE from 'three';
import { clamp, lerp, smooth, noise2, fbm, table, Path } from '../core/util.js';

/*
 * The shape of the miniature. One unit is roughly two metres. +z faces the
 * viewer (Tongass Narrows), -z climbs into the mountains behind town.
 */
export const BOARD = { x0: -110, x1: 110, z0: -90, z1: 90, base: -22 };
export const GROUND = 2;

const SHORE = [
  [-110, 30], [-90, 29], [-86, 26], [-62, 26], [-56, 20], [16, 20], [21, 3.6],
  [58, 3.6], [63, 15], [72, 17], [84, 15], [95, 22], [110, 18],
];
export function shoreZ(x) {
  const n = x > 66 ? (noise2(x * 0.19, 3.1) - 0.5) * 3 : 0;
  return table(SHORE, x) + n;
}

const HILL = [
  [-110, -4], [-80, -7], [-64, -10], [-56, -17], [-2, -17], [8, -22], [20, -24],
  [27, -31], [54, -31], [63, -15], [96, -12], [110, -8],
];
export const hillZ = (x) => table(HILL, x);

/** Ketchikan Creek, from the lake country down into Thomas Basin. [x, z, water level] */
export const CREEK = [
  [42, -80, 30], [44, -66, 22], [47, -56, 17], [46, -48.6, 14.2], [45.2, -46, 5.2],
  [42, -41, 3.6], [36.5, -34, 1.9], [38.5, -27, 0.6], [41, -19, 0], [37.5, -10, 0],
  [36, -2, 0], [36, 7, 0],
];
export const creekPath = new Path(CREEK.map(([x, z, y]) => new THREE.Vector3(x, y, z)));
export const FALLS = { x: 45.6, z: -47.2, top: 14.2, bottom: 5.2 };

const creekHit = { d: 0, level: 0, x: 0 };
export function creekDistance(x, z) {
  let best = 1e9, level = 0, cx = 0;
  for (let i = 1; i < CREEK.length; i++) {
    const [ax, az, al] = CREEK[i - 1];
    const [bx, bz, bl] = CREEK[i];
    const dx = bx - ax, dz = bz - az;
    const t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz));
    const px = ax + dx * t, pz = az + dz * t;
    const d = Math.hypot(x - px, z - pz);
    if (d < best) {
      best = d;
      level = lerp(al, bl, t);
      cx = px;
    }
  }
  creekHit.d = best;
  creekHit.level = level;
  creekHit.x = cx;
  return creekHit;
}
/** x coordinate of the creek at depth z (lower reaches only). */
export function creekX(z) {
  for (let i = CREEK.length - 1; i > 0; i--) {
    const [ax, az] = CREEK[i - 1];
    const [bx, bz] = CREEK[i];
    if (z <= bz && z >= az) return lerp(ax, bx, (z - az) / (bz - az));
  }
  return 36;
}

const PEAKS = [
  { x: 14, z: -93, r: 62, h: 50 },   // Deer Mountain
  { x: -74, z: -88, r: 56, h: 36 },
  { x: -30, z: -104, r: 54, h: 30 },
  { x: 92, z: -86, r: 50, h: 32 },
  { x: 62, z: -100, r: 40, h: 34 },
  { x: -112, z: -40, r: 40, h: 17 },
  { x: 114, z: -46, r: 36, h: 15 },
];

/** Level building pads cut into the slopes. */
export const PADS = [
  { x: 15, z: -47, rx: 9, rz: 6, y: 12.4 },   // Cape Fox lodge
  { x: 79, z: -8, rx: 10, rz: 6.5, y: GROUND }, // lumberjack arena
];

/** A little rock across the channel where the airport ferry calls. */
export const ISLET = { x: -38, z: 79, rx: 10, rz: 5.5 };
function isletAt(x, z) {
  const e = Math.hypot((x - ISLET.x) / ISLET.rx, (z - ISLET.z) / ISLET.rz);
  if (e >= 1.5) return -99;
  return lerp(1.5, -9, smooth(0.65, 1.5, e)) + (noise2(x * 0.4, z * 0.4) - 0.5) * 0.7;
}

export function heightAt(x, z) {
  const d = shoreZ(x) - z;
  if (d <= 0) {
    const t = -d;
    let h = -1.4 - Math.min(t * 0.34, 12.5) - (noise2(x * 0.12, z * 0.12) - 0.4) * 1.6;
    if (x > 22 && x < 60 && z < 24) h = Math.max(h, -3.6); // harbour is shallow
    return Math.max(h, isletAt(x, z));
  }
  let y = GROUND;
  const run = hillZ(x) - z;
  if (run > 0) {
    y += Math.min(run, 14) * 0.62 + Math.max(0, run - 14) * 0.16;
    y += (fbm(x * 0.07, z * 0.07) - 0.5) * 3.2 * smooth(0, 9, run);
  }
  let peak = 0;
  for (const p of PEAKS) {
    const r = Math.hypot(x - p.x, z - p.z) / p.r;
    if (r < 1) peak = Math.max(peak, p.h * Math.pow(1 - r, 1.35));
  }
  if (peak > 0) {
    const rugged = (fbm(x * 0.09 + 7, z * 0.09) - 0.47) * Math.min(peak, 14) * 0.7;
    y = Math.max(y, GROUND + (peak + rugged) * smooth(-2, 22, run + 4));
  }
  for (const p of PADS) {
    const e = Math.max(Math.abs(x - p.x) / p.rx, Math.abs(z - p.z) / p.rz);
    if (e < 1.7) y = lerp(p.y, y, smooth(1, 1.7, e));
  }
  if (d < 1.6 && !(x > -57 && x < 61)) y = lerp(-1.4, y, d / 1.6);
  y = Math.max(y, isletAt(x, z));
  const c = creekDistance(x, z);
  if (c.d < 11 && z < 8) {
    const bank = c.d - 3.0;
    if (bank <= 0) y = Math.min(y, c.level - 1.4);
    else y = Math.min(y, c.level + bank * (c.level > 6 ? 2.6 : 2.2));
  }
  return y;
}

export function slopeAt(x, z, e = 0.8) {
  return Math.hypot(heightAt(x + e, z) - heightAt(x - e, z), heightAt(x, z + e) - heightAt(x, z - e)) / (2 * e);
}

/** True where the flat downtown / waterfront paving is. */
export function inTown(x, z) {
  return z > hillZ(x) && z < shoreZ(x) && x > -108 && x < 62;
}

/** Areas trees and bushes must stay out of. Buildings register themselves here. */
export const keepOut = [];
export function reserve(x, z, w, d) {
  keepOut.push([x - w / 2, x + w / 2, z - d / 2, z + d / 2]);
}
export function isReserved(x, z, pad = 0) {
  for (const [a, b, c, d] of keepOut) {
    if (x > a - pad && x < b + pad && z > c - pad && z < d + pad) return true;
  }
  return false;
}
