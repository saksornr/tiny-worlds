import * as THREE from 'three';
import { Builder } from '../core/builder.js';
import { vehicleMat, glassMat, lampMat } from '../core/materials.js';

/** Build a movable object from three builders: paint, glass and lamps. */
export function kit(fn, { cast = true } = {}) {
  const b = new Builder(), g = new Builder(1), l = new Builder(1);
  fn(b, g, l);
  const group = new THREE.Group();
  if (!b.empty) group.add(b.mesh(vehicleMat, cast, true));
  if (!g.empty) group.add(g.mesh(glassMat, false, true));
  if (!l.empty) group.add(l.mesh(lampMat, false, false));
  return group;
}

/** A simple faceted hull, bow toward +z, deck at y = h. */
export function hull(b, len, wid, h, color, { y = 0, deck = '#c9b48d', stripe = null } = {}) {
  const L = len / 2, W = wid / 2;
  const top = [[-W * 0.82, -L], [W * 0.82, -L], [W, -L * 0.3], [W * 0.92, L * 0.3], [W * 0.55, L * 0.72], [0, L],
    [-W * 0.55, L * 0.72], [-W * 0.92, L * 0.3], [-W, -L * 0.3]];
  const bot = top.map(([x, z]) => [x * 0.62, z * 0.86 - len * 0.02]);
  const n = top.length;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    const a = [bot[i][0], y, bot[i][1]], c = [top[j][0], y + h, top[j][1]];
    const bb = [bot[j][0], y, bot[j][1]], d = [top[i][0], y + h, top[i][1]];
    b.tri(a, c, bb, color);
    b.tri(a, d, c, color);
    b.tri([0, y + h, 0], [top[j][0], y + h, top[j][1]], d, deck);
    b.tri([0, y, 0], a, bb, color);
    if (stripe) b.beam([top[i][0] * 1.01, y + h * 0.82, top[i][1] * 1.005], [top[j][0] * 1.01, y + h * 0.82, top[j][1] * 1.005], 0.12, stripe);
  }
}
