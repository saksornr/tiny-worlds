import * as THREE from 'three';
import { Builder, K, cityMesh } from './deps.js';
import { A, B, CITY, height, shoreW, shoreE, teaZone, ellipse, ISLET, TEMPLE } from './layout.js';
import { smooth, lerp, noise2, fbm, clamp } from '../core/util.js';

const mix3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const C = {
  pave: [0.63, 0.59, 0.53], grass: [0.4, 0.5, 0.25], grass2: [0.27, 0.41, 0.2], sand: [0.76, 0.68, 0.52], mud: [0.36, 0.37, 0.27],
  rock: [0.52, 0.48, 0.43], soil: [0.55, 0.39, 0.27], tea: [0.32, 0.47, 0.2],
};

export function buildTerrain(scene) {
  const b = new Builder(80000);
  const NA = 384, NR = 118, base = b.n;
  // Tuck the ground in behind the stone quay so its coarse edge never shows through the wall
  const H = (x, z) => (z > -55 && z < 71 && x > shoreW(z) - 1.5 && x < shoreW(z) + 3 ? -2.2 : height(x, z));
  const rOf = (j) => Math.pow(j / NR, 0.72);
  for (let j = 0; j <= NR; j++) {
    for (let i = 0; i <= NA; i++) {
      const a = (i / NA) * Math.PI * 2, r = rOf(j) * 0.9995;
      const x = Math.cos(a) * r * A, z = Math.sin(a) * r * B, y = H(x, z) - (x > 24 && x < 77 && z < -52 && r < 0.985 ? 1.1 : 0), e = 0.6;
      const nx = H(x - e, z) - H(x + e, z), nz = H(x, z - e) - H(x, z + e);
      const slope = Math.hypot(nx, nz) / (2 * e);
      const n = fbm(x * 0.12, z * 0.12, 3), n2 = noise2(x * 0.6, z * 0.6);
      const west = shoreW(z) - x > x - shoreE(z);
      let c, rk = 0;
      const city = west && x > -200 && y < CITY + 0.35 && y > 1.2;
      if (y < 0.15) c = mix3(C.mud, C.sand, smooth(-1.4, 0.2, y));
      else if (city) { c = mix3(C.pave, [0.7, 0.66, 0.58], n2); rk = -1; }
      else {
        c = mix3(C.grass, C.grass2, smooth(0.35, 0.65, n));
        c = mix3(C.sand, c, smooth(0.5, 1.5, y + n2 * 0.5));
        const tz = teaZone(x, z);
        if (tz > 0.3 && y > 4) { c = mix3(C.tea, C.soil, smooth(0.5, 1.3, slope)); }
        else c = mix3(c, C.rock, smooth(1.5, 2.4, slope + (n2 - 0.5) * 0.9));
        rk = smooth(1.55, 2.3, slope + (n2 - 0.5) * 0.7);
        c = mix3(c, [c[0] * 0.82, c[1] * 0.92, c[2] * 0.95], smooth(10, 30, y));
      }
      b.s(c, K.LAND, rk);
      b.v(x, y, z, nx, 2 * e, nz, x, z);
    }
  }
  for (let j = 0; j < NR; j++)
    for (let i = 0; i < NA; i++) {
      const p = base + j * (NA + 1) + i, q = p + NA + 1;
      b.f(p, p + 1, q + 1); b.f(p, q + 1, q);
    }
  // Finer mesh where the tea terraces need crisp steps
  {
    const X0 = 21, X1 = 80, Z0 = -82, Z1 = -49, S = 0.34, nx = Math.round((X1 - X0) / S), nz = Math.round((Z1 - Z0) / S), o = b.n;
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
      let x = X0 + i * S, z = Z0 + j * S; const q = ellipse(x, z); if (q > 0.9994) { x *= 0.9994 / q; z *= 0.9994 / q; }
      const edge = Math.min(i, nx - i, j === 0 ? 9 : j, nz - j) / 5, y = H(x, z) + lerp(-0.25, 0.03, clamp(edge)), e = 0.3;
      const gx = H(x - e, z) - H(x + e, z), gz = H(x, z - e) - H(x, z + e), slope = Math.hypot(gx, gz) / (2 * e), n2 = noise2(x * 0.6, z * 0.6), tz = teaZone(x, z);
      let c = mix3(C.grass, C.grass2, smooth(0.35, 0.65, fbm(x * 0.12, z * 0.12, 3)));
      if (y < 1.5) c = mix3(C.sand, c, smooth(0.5, 1.5, y + n2 * 0.5));
      const wall = smooth(0.9, 1.7, slope);
      c = tz > 0.3 && y > 4 ? mix3([0.47, 0.47, 0.25], mix3([0.53, 0.41, 0.28], [0.36, 0.4, 0.22], n2), wall) : mix3(c, C.rock, smooth(1.4, 2.2, slope + (n2 - 0.5) * 0.7));
      b.s(c, K.LAND, tz > 0.3 && y > 4 ? wall * 0.35 : smooth(1.4, 2.2, slope + (n2 - 0.5) * 0.7)); b.v(x, y, z, gx, 2 * e, gz, x, z);
    }
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const p = o + j * (nx + 1) + i, q = p + nx + 1; b.f(p, q + 1, p + 1); b.f(p, q, q + 1); }
  }
  // Cut edge of the diorama: visible strata, like a slice of cake
  const strata = [['#6f7d45', 0], ['#8a6a47', 0.35], ['#a98258', 1.6], ['#8d7763', 3.4], ['#6f6459', 6.5], ['#57504a', 11], ['#46423f', 40]];
  for (let i = 0; i < NA; i++) {
    const a0 = (i / NA) * Math.PI * 2, a1 = ((i + 1) / NA) * Math.PI * 2;
    const P = (a) => { const x = Math.cos(a) * A * 0.9995, z = Math.sin(a) * B * 0.9995; return [x, H(x, z), z]; };
    const p = P(a0), q = P(a1);
    if (p[1] < 0.2 && q[1] < 0.2) continue;
    for (let s = 0; s < strata.length - 1; s++) {
      const w = (t) => (s === 0 ? 0 : (noise2(t * 40, s * 9) - 0.5) * 0.9);
      const y0p = Math.max(-4, p[1] - strata[s][1] + w(a0)), y1p = Math.max(-4, p[1] - strata[s + 1][1] + (noise2(a0 * 40, (s + 1) * 9) - 0.5) * 0.9);
      const y0q = Math.max(-4, q[1] - strata[s][1] + w(a1)), y1q = Math.max(-4, q[1] - strata[s + 1][1] + (noise2(a1 * 40, (s + 1) * 9) - 0.5) * 0.9);
      if (y0p <= -4 && y0q <= -4) break;
      b.s(strata[s][0], s < 1 ? K.EARTH : K.ROCK);
      b.quad([q[0], y1q, q[2]], [p[0], y1p, p[2]], [p[0], y0p, p[2]], [q[0], y0q, q[2]]);
    }
  }
  const mesh = cityMesh(b, { cast: true, reflect: true });
  scene.add(mesh);
  return mesh;
}
