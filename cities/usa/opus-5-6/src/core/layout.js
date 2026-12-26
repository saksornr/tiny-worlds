// ---------------------------------------------------------------------------
// The lay of the land.
//
// We look at Duluth from Park Point, facing north-west up the hill:
//   +x  north-east, out over Lake Superior
//   -x  south-west, into the harbor (St. Louis Bay)
//   -z  up the hillside toward Skyline Parkway
//   +z  down Park Point
// Lake level is y = 0. Mainland streets run along lines of constant `v`, the
// distance inland from the shore, so they stay level while avenues climb.
// ---------------------------------------------------------------------------
import { clamp, lerp, smooth, noise2, fbm } from './rng.js';

export const W = 150, D = 110;
export const HX = W / 2, HZ = D / 2;
export const BASE_Y = -7;

export const LAKE_X = -6;                 // Lake Avenue / the Aerial Lift Bridge
export const CANAL = { z: 19, z0: 13.4, z1: 24.6, x0: -16, x1: 28 };
export const AVES = [-50, -39, -28, -17, -6, 5, 16, 27, 38, 50, 62];
export const STREET_V = [11.5, 19.5, 27.5]; // Superior, First, Third

export const shoreZ = (x) => (x <= 12 ? -10 : -10 - 0.0032 * (x - 12) * (x - 12));
export const vOf = (x, z) => shoreZ(x) - z;
export const zOf = (x, v) => shoreZ(x) - v;

const PROFILE = [[-1, 1], [6.1, 1], [9.9, 2.6], [13.2, 2.6], [17.9, 4.9], [21.1, 4.9], [25.9, 7.8], [29.1, 7.8], [35.5, 12.3], [39.5, 13.3], [46, 16.2], [70, 18]];
function profile(v) {
  if (v <= PROFILE[0][0]) return PROFILE[0][1];
  for (let i = 1; i < PROFILE.length; i++) {
    if (v <= PROFILE[i][0]) {
      const [v0, h0] = PROFILE[i - 1], [v1, h1] = PROFILE[i];
      const t = (v - v0) / (v1 - v0);
      return lerp(h0, h1, lerp(t, t * t * (3 - 2 * t), 0.7));
    }
  }
  return 18;
}

// Skyline Parkway, as (x, v) control points; terrain is benched beneath it.
export const SKYLINE_XV = [[-50, 27.5], [-53.5, 30.5], [-56.5, 34], [-53, 37], [-47, 35.6], [-41, 34.6], [-34, 36], [-26, 37.6], [-17, 36.2], [-8, 38], [3, 36.4], [13, 38], [22, 36.2], [30, 33.2], [36, 31], [38, 27.5]];

function catmull(pts, n) {
  const out = [];
  const P = (i) => pts[clamp(i, 0, pts.length - 1)];
  for (let i = 0; i < pts.length - 1; i++) {
    const [p0, p1, p2, p3] = [P(i - 1), P(i), P(i + 1), P(i + 2)];
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map((a) => 0.5 * (2 * p1[a] + (p2[a] - p0[a]) * t + (2 * p0[a] - 5 * p1[a] + 4 * p2[a] - p3[a]) * t2 + (3 * p1[a] - p0[a] - 3 * p2[a] + p3[a]) * t3)));
    }
  }
  out.push(pts[pts.length - 1].slice());
  return out;
}
export const SKYLINE = catmull(SKYLINE_XV, 14).map(([x, v]) => [x, zOf(x, v)]);

// Chester Creek tumbles through its ravine to the lake.
export const creekX = (v) => 43.6 + 1.5 * Math.sin(v * 0.33) + 0.5 * Math.sin(v * 0.9);
export const CREEK_V0 = 37;

const gauss = (d, r) => Math.exp(-(d * d) / (r * r));

export const ENGER = { x: -45, z: -48.5 };
export const HAWK = { x: 66, z: -49 };

function rawHill(x, z) {
  const v = vOf(x, z);
  let h = profile(v);
  if (v > 12) {
    const east = smooth(44, 58, x);                 // the East End hillside is gentler
    h = lerp(h, 2.6 + (h - 2.6) * 0.78, east * smooth(12, 30, v));
  }
  if (v > 28.5) {
    const k = smooth(28.5, 35, v);
    h += k * (fbm(x * 0.13 + 9, z * 0.13, 4) - 0.45) * 5.5;
    // rock ribs: Duluth Complex gabbro breaking through the woods
    const rib = Math.abs(noise2(x * 0.21 + 31, z * 0.21) - 0.5);
    h += k * smooth(0.12, 0.0, rib) * 1.25;
    h += k * 5.2 * gauss(Math.hypot(x - ENGER.x, z - ENGER.z), 7.5);
    h += k * 3.4 * gauss(Math.hypot(x - HAWK.x, z - HAWK.z), 9);
  }
  return h;
}
const SKY_H = SKYLINE.map(([x, z]) => rawHill(x, z));
for (let pass = 0; pass < 24; pass++) for (let i = 1; i < SKY_H.length - 1; i++) SKY_H[i] = (SKY_H[i - 1] + SKY_H[i] * 2 + SKY_H[i + 1]) / 4;
SKY_H[0] = SKY_H[1] = 7.8; SKY_H[SKY_H.length - 1] = SKY_H[SKY_H.length - 2] = 7.8;

function skylineNear(x, z) {
  let best = 1e9, bi = 0, bt = 0;
  for (let i = 0; i < SKYLINE.length - 1; i++) {
    const [ax, az] = SKYLINE[i], [bx, bz] = SKYLINE[i + 1];
    const dx = bx - ax, dz = bz - az;
    const t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz));
    const d = Math.hypot(x - ax - dx * t, z - az - dz * t);
    if (d < best) { best = d; bi = i; bt = t; }
  }
  return [best, lerp(SKY_H[bi], SKY_H[bi + 1], bt)];
}

/** Hill height where roads run (ignores the creek ravine, which roads bridge). */
export function hillY(x, z) {
  let h = rawHill(x, z);
  const v = vOf(x, z);
  if (v > 26 && x < 42) {
    const [d, sh] = skylineNear(x, z);
    if (d < 5) h = lerp(sh, h, smooth(1.5, 5, d));
  }
  if (v > 0 && v < 60) {
    // Enger Tower and Hawk Ridge stand on small level crowns.
    const de = Math.hypot(x - ENGER.x, z - ENGER.z);
    if (de < 4) h = lerp(ENGER_Y, h, smooth(1.8, 4, de));
    const dk = Math.hypot(x - HAWK.x, z - HAWK.z);
    if (dk < 3.6) h = lerp(HAWK_Y, h, smooth(1.4, 3.6, dk));
  }
  return h;
}
const ENGER_Y = rawHill(ENGER.x, ENGER.z);
const HAWK_Y = rawHill(HAWK.x, HAWK.z);

// Signed "landness": +1 solid ground, 0 waterline, -1 full depth.
const soft = (e, up, down) => (e > 0 ? Math.min(e / up, 1) : Math.max(e / down, -1));
const hard = (e) => clamp(e / 0.45, -1, 1);

export const ppLeft = (z) => -10.5 + smooth(30, 55, z) * 2.5 + Math.sin(z * 0.35) * 0.7;
export const ppRight = (z) => 11.5 - smooth(26, 55, z) * 1.5 + Math.sin(z * 0.22 + 1) * 0.8;

function landness(x, z) {
  const v = vOf(x, z);
  let L = x > 10 ? soft(v + 2.2, 2.5, 15) : hard(v);
  if (x > -16 && x < 26 && z > -13) {             // Canal Park
    const cp = Math.min(hard(x + 14.5), soft(13.6 - x, 2.5, 14), hard(CANAL.z0 - z));
    L = Math.max(L, cp);
  }
  if (x > -44 && x < -19 && z > -13) {            // the DECC pier
    L = Math.max(L, Math.min(hard(x + 42.5), hard(-20.5 - x), hard(6.6 - z)));
  }
  if (x > -62 && x < -44 && z > -13) {            // elevator row
    L = Math.max(L, Math.min(hard(x + 60), hard(-46 - x), hard(2.5 - z)));
  }
  if (z > 23) {                                   // Park Point
    const pp = Math.min(soft(x - ppLeft(z), 2, 9), soft(ppRight(z) - x, 5, 15), hard(z - CANAL.z1));
    L = Math.max(L, pp);
  }
  return L;
}

export function H(x, z) {
  const v = vOf(x, z);
  const L = landness(x, z);
  if (L < 0) {
    const lake = smooth(6, 26, x);
    const depth = lerp(3.4, 5.9, lake) * (0.9 + 0.2 * noise2(x * 0.12, z * 0.12));
    const t = -L;
    return -depth * (t * (1.35 - 0.35 * t)) + (fbm(x * 0.3, z * 0.3, 3) - 0.45) * 0.7 * Math.min(1, t * 3);
  }
  let h;
  if (v > 0) {
    h = hillY(x, z);
    if (v < 6) h = Math.min(h, 1) * smooth(0, 1, L);
    if (x > 34 && x < 54) {
      const vv = Math.min(v, CREEK_V0);
      const dc = Math.abs(x - creekX(vv));
      const cut = gauss(dc, 1.9) * smooth(-1, 3, v) * (1 - smooth(CREEK_V0 - 1, CREEK_V0 + 4, v));
      h -= cut * (v > 8 ? 2.5 : 1.0);
    }
  } else {
    h = (x > 10 && z < 14 ? 1 : 1) * smooth(0, 1, L);
    if (z > 24) {                                  // dunes along the lake side
      const dr = ppRight(z) - x;
      h = Math.min(h, 1.02) + gauss(dr - 6.1, 1.25) * (0.55 + 0.6 * noise2(x * 0.5, z * 0.4)) * smooth(26, 30, z);
      h = Math.max(h, 0);
    }
  }
  return h;
}
export function normalAt(x, z, e = 0.4) {
  const hx = H(x - e, z) - H(x + e, z), hz = H(x, z - e) - H(x, z + e);
  const l = Math.hypot(hx, 2 * e, hz);
  return [hx / l, (2 * e) / l, hz / l];
}
export const inBoard = (x, z, m = 0) => Math.abs(x) < HX - m && Math.abs(z) < HZ - m;
