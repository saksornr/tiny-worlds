// The lie of the land. x runs west -> east, z runs north -> south (the Han River flows towards +z).
import { spline, smooth, clamp, lerp, fbm, noise2 } from '../core/util.js';

export const A = 112, B = 82; // tray half-axes
export const CITY = 2.2; // street level, west bank
export const EAST = 2.0; // street level, east bank
export const WALL_X = -36, WALL_W = 3.6, WALL_H = 4.2;

export const shoreW = spline([[-84, -3], [-74, -5], [-66, -13], [-58, -23], [-48, -28], [-30, -29], [0, -29], [40, -29], [60, -28], [84, -24]]);
export const shoreE = spline([[-84, 13], [-74, 16], [-62, 27], [-46, 44], [-25, 59], [0, 66], [22, 64], [42, 57], [60, 48], [84, 38]]);

export const ellipse = (x, z) => Math.hypot(x / A, z / B);
export const ellipseX = (z) => A * Math.sqrt(Math.max(0, 1 - (z * z) / (B * B)));
export const ellipseZ = (x) => B * Math.sqrt(Math.max(0, 1 - (x * x) / (A * A)));

const hill = (x, z, cx, cz, sx, sz, h) => h * Math.exp(-(((x - cx) / sx) ** 2) - ((z - cz) / sz) ** 2);
export const ISLET = { x: 30, z: 45, rx: 7.5, rz: 15 };
export const TEMPLE = { x: 89, z: -13, y: 9.4 };
export const PAGODA = { x: 75, z: 40 };

export function teaZone(x, z) {
  return smooth(24, 28, x) * smooth(-51, -55, z);
}
export function height(x, z) {
  const w = shoreW(z), e = shoreE(z);
  // Distance to the nearest bank, positive over land.
  const dw = w - x, de = x - e, d = Math.max(dw, de);
  let land;
  if (dw > de) land = CITY;
  else land = lerp(0.9, EAST, smooth(0, 4, de));
  let y;
  if (d > 0) y = lerp(dw > de ? CITY : 0.25, land, dw > de ? 1 : smooth(-0.5, 3.5, d));
  else y = lerp(-0.1, -2.6, smooth(0, dw > de ? 2.5 : 9, -d));
  if (dw > de && d <= 0) y = -2.2;

  // Phoenix Mountain, across the north
  let m = 0;
  m += hill(x, z, -25, -73, 15, 14, 14);
  m += hill(x, z, 39, -79, 21, 20, 25);
  m += hill(x, z, 60, -62, 14, 14, 14);
  m += hill(x, z, 8, -88, 17, 11, 27);
  m += hill(x, z, -50, -68, 13, 9, 9.5); // Jinshan, the hill inside the north wall
  // Brush-Rest Hill behind Han Yu's temple: three peaks like a calligrapher's brush rest
  m += hill(x, z, 100, -30, 12, 13, 19);
  m += hill(x, z, 84, -47, 12, 11, 17);
  m += hill(x, z, 108, -6, 11, 11, 15);
  m += hill(x, z, 98, 20, 11, 12, 5);
  const rough = fbm(x * 0.09 + 5, z * 0.09 + 3, 4);
  m *= 0.7 + 0.66 * rough;
  if (m > 1 && teaZone(x, z) < 0.5) m += (fbm(x * 0.33 + 40, z * 0.33, 3) - 0.5) * Math.min(m, 9) * 0.42;
  if (dw > de) m *= smooth(-56, -61.5, z); // the old town and its ring road stay level
  // Gorge for the upper river
  const mid = (w + e) / 2, half = (e - w) / 2;
  if (z < -40) {
    const g = smooth(half * 0.86, half + 15, Math.abs(x - mid));
    const fall = z < -76 ? 1 : 0;
    m *= fall ? Math.max(g, 0.55) : g;
  }
  if (d > 0 || m > 0.4) {
    const onLand = d > 0 ? smooth(0, z < -40 ? 9 : 6, d) : 0;
    y = Math.max(y, y + m * (z < -76 ? 1 : onLand));
  }
  // Lip of the waterfall
  if (z < -76) { const k = smooth(-76, -76.8, z); const ch = smooth(5.2, 2.4, Math.abs(x - 5.5)); y = lerp(y, lerp(Math.max(y, 6), 13.2, ch), k * smooth(16, 9, Math.abs(x - 5.5))); }

  // Tea terraces: quantise the south-facing slopes
  const tz = teaZone(x, z);
  if (tz > 0 && y > 4) {
    const s = 1.55, q = y / s, f = q - Math.floor(q);
    y = lerp(y, (Math.floor(q) + smooth(0.74, 1, f)) * s, smooth(0.2, 0.6, tz));
  }
  // Cutting for the east-bank road where it bends round the foot of the hills
  if (de > 0 && z < 0 && y > EAST) y = lerp(y, EAST, smooth(6.2, 3.3, Math.abs(x - (e + 5.4)) * 0.8) * smooth(-57, -54, z));
  // Level the terrace for Han Yu's temple and the stair in front of it
  {
    const t = TEMPLE, k = smooth(1.3, 0.85, Math.max(Math.abs(x - t.x) / 8.5, Math.abs(z - t.z) / 8.5));
    y = lerp(y, t.y, k);
    const ks = smooth(1.35, 0.9, Math.abs(z - t.z) / 3.4) * smooth(81.5, 80, x) * smooth(70, 72, x);
    y = lerp(y, lerp(EAST, t.y, clamp((x - 72.5) / 8.5)) - 0.25, ks);
  }
  // Phoenix Islet in midstream
  const isl = Math.hypot((x - ISLET.x) / ISLET.rx, (z - ISLET.z) / ISLET.rz);
  if (isl < 1.5) y = Math.max(y, lerp(1.5, -2.4, smooth(0.62, 1.4, isl)) + (noise2(x * 0.4, z * 0.4) - 0.5) * 0.35);
  // Lotus pond in the south-west garden
  const pd = Math.hypot((x + 84) / 7.5, (z - 33) / 9.5);
  if (pd < 1.3) y = Math.min(y, lerp(0.4, CITY, smooth(0.86, 1.02, pd)));
  return y;
}
export function groundY(x, z) {
  const y = height(x, z);
  return y;
}
export const inRiver = (x, z, m = 0) => x > shoreW(z) + m && x < shoreE(z) - m;

// Things that must not be planted or built over: [x0, z0, x1, z1]
export const KEEP = [];
export const blocked = (x, z, pad = 0) => KEEP.some((k) => x > k[0] - pad && x < k[2] + pad && z > k[1] - pad && z < k[3] + pad);
export const keep = (x0, z0, x1, z1) => KEEP.push([Math.min(x0, x1), Math.min(z0, z1), Math.max(x0, x1), Math.max(z0, z1)]);
