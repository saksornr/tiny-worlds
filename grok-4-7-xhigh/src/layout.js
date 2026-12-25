import { fbm2 } from './noise.js';

export const WORLD = {
  radius: 17.6,
  waterY: -0.14,
  tableY: -1.15
};

export const POND = { x: 0.3, z: 6.1, rx: 5.15, rz: 3.75 };
export const WEST_POND = { x: -8.4, z: 4.6, rx: 2.3, rz: 1.7 };

export const CANAL = [
  { x: 4.6, z: 5.4 },
  { x: 7.4, z: 4.2 },
  { x: 9.2, z: 1.6 },
  { x: 8.6, z: -1.8 },
  { x: 6.4, z: -4.6 },
  { x: 3.2, z: -6.4 }
];

function ellipseSdf(x, z, e) {
  const nx = (x - e.x) / e.rx;
  const nz = (z - e.z) / e.rz;
  return Math.hypot(nx, nz) - 1;
}

function distToSegment(px, pz, ax, az, bx, bz) {
  const abx = bx - ax;
  const abz = bz - az;
  const t = Math.max(0, Math.min(1, ((px - ax) * abx + (pz - az) * abz) / (abx * abx + abz * abz + 1e-6)));
  const dx = px - (ax + abx * t);
  const dz = pz - (az + abz * t);
  return Math.hypot(dx, dz);
}

export function canalDistance(x, z) {
  let d = 1e9;
  for (let i = 0; i < CANAL.length - 1; i++) {
    d = Math.min(d, distToSegment(x, z, CANAL[i].x, CANAL[i].z, CANAL[i + 1].x, CANAL[i + 1].z));
  }
  return d;
}

export function waterSdf(x, z) {
  const pond = ellipseSdf(x, z, POND);
  const west = ellipseSdf(x, z, WEST_POND);
  const canal = canalDistance(x, z) - 1.28;
  return Math.min(pond, west, canal);
}

export function isWater(x, z, margin = 0) {
  return waterSdf(x, z) < margin;
}

export function groundHeight(x, z) {
  const r = Math.hypot(x, z);
  if (r > WORLD.radius + 0.4) return WORLD.tableY + 0.08;
  const n = fbm2(x * 0.11, z * 0.11, 4);
  let h = 0.03 + n * 0.09;

  const flatten = (cx, cz, rad, target) => {
    const d = Math.hypot(x - cx, z - cz);
    if (d < rad) {
      const t = 1 - d / rad;
      h = h * (1 - t * t) + target * (t * t);
    }
  };
  flatten(0, -1.1, 3.4, 0.12);
  flatten(-7.1, -2.0, 2.4, 0.1);
  flatten(6.6, 0.6, 2.3, 0.1);
  flatten(-3.6, -6.4, 2.2, 0.08);
  flatten(1.8, -8.6, 2.0, 0.1);

  const sdf = waterSdf(x, z);
  if (sdf < 0.18) {
    const bank = THREE_SMOOTH(sdf, -0.08, 0.18);
    const bed = -0.52 + fbm2(x * 0.3, z * 0.3, 3) * 0.04;
    h = bed * (1 - bank) + h * bank;
  }

  const edge = THREE_SMOOTH(r, WORLD.radius - 0.7, WORLD.radius + 0.15);
  h = h * (1 - edge) + (WORLD.tableY + 0.12) * edge;
  return h;
}

function THREE_SMOOTH(x, a, b) {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

export function walkable(x, z) {
  const r = Math.hypot(x, z);
  return r < WORLD.radius - 1.1 && !isWater(x, z, 0.12);
}
