// ============================================================================
//  terrain.js — the land/water layout: pond outline, river spline, signed
//  distance field and the single ground-height function shared by geometry,
//  object placement and walking actors.
// ============================================================================
import * as THREE from 'three';
import { rr, smoothstep, clamp } from './theme.js';

export const WORLD = {
  x: 46,      // half-extent of the diorama (x)
  z: 36,      // half-extent of the diorama (z)
  baseY: -3.2 // top of the lacquer plinth
};
export const WATER_Y = 0.16;

/* ------------------------------------------------------------- pond outline */
export const POND = { cx: -14, cz: 6, R: 13, pts: [], n: 110 };
for (let i = 0; i < POND.n; i++) {
  const a = (i / POND.n) * Math.PI * 2;
  const r = POND.R * (1 + 0.155 * Math.sin(3 * a + 1.2) + 0.10 * Math.sin(5 * a - 0.6) + 0.055 * Math.sin(7 * a + 2.4));
  POND.pts.push(new THREE.Vector2(POND.cx + Math.cos(a) * r, POND.cz + Math.sin(a) * r * 0.86));
}
POND.pts.push(POND.pts[0].clone());

/* -------------------------------------------------------------- river spline */
export const RIVER = {
  curve: new THREE.CatmullRomCurve3([
    new THREE.Vector3(41, 0, -28),
    new THREE.Vector3(35, 0, -19),
    new THREE.Vector3(29, 0, -10),
    new THREE.Vector3(24.5, 0, -1),
    new THREE.Vector3(19, 0, 6),
    new THREE.Vector3(11, 0, 10),
    new THREE.Vector3(2, 0, 10.5),
    new THREE.Vector3(-3, 0, 9),
  ], false, 'catmullrom', 0.4),
  samples: [], N: 190,
};
for (let i = 0; i <= RIVER.N; i++) {
  const t = i / RIVER.N;
  const p = RIVER.curve.getPointAt(t);
  const tan = RIVER.curve.getTangentAt(t);
  const hw = 3.5 + 0.95 * Math.sin(t * 5.4 + 0.7) + 0.55 * smoothstep(0.55, 1, t);
  RIVER.samples.push({ x: p.x, z: p.z, hw, tx: tan.x, tz: tan.z });
}

/* ------------------------------------------------------- signed distance fn */
function pondSD(x, z) {
  let inside = false, d = Infinity;
  const pts = POND.pts;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const xi = pts[i].x, zi = pts[i].y, xj = pts[j].x, zj = pts[j].y;
    if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
    const dx = x - xi, dz = z - zi, ex = xj - xi, ez = zj - zi;
    const len2 = ex * ex + ez * ez || 1e-6;
    const t = clamp((dx * ex + dz * ez) / len2, 0, 1);
    const px = dx - ex * t, pz = dz - ez * t;
    d = Math.min(d, px * px + pz * pz);
  }
  d = Math.sqrt(d);
  return inside ? -d : d;
}
function riverSD(x, z) {
  let best = Infinity;
  const S = RIVER.samples;
  for (let i = 0; i < S.length; i++) {
    const s = S[i];
    const dx = x - s.x, dz = z - s.z;
    const d = Math.sqrt(dx * dx + dz * dz) - s.hw;
    if (d < best) best = d;
  }
  return best;
}
/** negative inside water, positive on land (approx. world units) */
export function waterSD(x, z) {
  return Math.min(pondSD(x, z), riverSD(x, z));
}
export function isWater(x, z) { return waterSD(x, z) < 0; }

/* ------------------------------------------------------------- ground height */
const HILLS = [
  { x: -35, z: -20, h: 6.2, r: 15 },
  { x: 36, z: -24, h: 5.4, r: 14 },
  { x: 42, z: 6, h: 3.6, r: 12 },
  { x: -42, z: 24, h: 3.0, r: 11 },
  { x: 6, z: -30, h: 3.4, r: 12 },
  { x: -8, z: 27, h: 1.6, r: 10 },
];
export const PADS = [
  { x: -5, z: -8, r: 12.5, h: 0.9 },   // main pavilion terrace
  { x: -33, z: -22, r: 8.5, h: 4.4 },  // hilltop pagoda
  { x: 22, z: -18, r: 7.5, h: 1.2 },   // east pavilion
  { x: 12, z: 22, r: 9.0, h: 0.6 },    // south pavilion / tea deck
  { x: -30, z: 22, r: 8.0, h: 0.5 },   // rock garden court
  { x: 34, z: 16, r: 6.5, h: 1.4 },    // east gate court
  { x: 2, z: 6, r: 6.0, h: 0.35 },     // plaza by the water
];

export function groundHeight(x, z) {
  let h = 0;
  for (let i = 0; i < HILLS.length; i++) {
    const m = HILLS[i];
    const dx = x - m.x, dz = z - m.z;
    const d2 = (dx * dx + dz * dz) / (m.r * m.r);
    if (d2 < 4) h += m.h * Math.exp(-d2 * 1.15);
  }
  const e = Math.sqrt((x / WORLD.x) ** 2 + (z / WORLD.z) ** 2);
  h += smoothstep(0.80, 1.02, e) * 6.5;

  // pull the land down under the water so banks slope naturally
  const sd = waterSD(x, z);
  h = h + (-0.75 - h) * smoothstep(3.6, -0.4, sd);

  // flatten building pads
  for (let i = 0; i < PADS.length; i++) {
    const p = PADS[i];
    const d = Math.hypot(x - p.x, z - p.z);
    if (d < p.r + 4) h = h + (p.h - h) * smoothstep(p.r + 4, p.r - 1.5, d);
  }
  return h;
}

/** cheap ground normal via finite differences */
export function groundNormal(x, z, out = new THREE.Vector3()) {
  const e = 0.6;
  const hx = groundHeight(x + e, z) - groundHeight(x - e, z);
  const hz = groundHeight(x, z + e) - groundHeight(x, z - e);
  return out.set(-hx, 2 * e, -hz).normalize();
}

/** find a walkable point near (x,z) that is on land */
export function landNear(x, z, maxR = 14) {
  for (let i = 0; i < 60; i++) {
    const a = rr(0, Math.PI * 2), r = rr(0, maxR);
    const px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r;
    if (waterSD(px, pz) > 1.4) return new THREE.Vector3(px, groundHeight(px, pz), pz);
  }
  return new THREE.Vector3(x, groundHeight(x, z), z);
}
