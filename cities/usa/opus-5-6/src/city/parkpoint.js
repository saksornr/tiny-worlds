import { S } from '../core/geo.js';
import { H, ppLeft, ppRight, zOf, shoreZ, vOf, creekX, ENGER, HAWK, CREEK_V0, SKYLINE, hillY } from '../core/layout.js';
import { C, win, wrap, facade, bench, lampPost, parkedCar, rock, flag, house, ground, BULB, cornice } from './kit.js';
import { umbrella } from './downtown.js';
import { roadDistance } from './roads.js';
import { noise2, smooth } from '../core/rng.js';
const { PI, cos, sin } = Math;

export function buildParkPoint(ctx) {
  const g = ctx.g.parkpoint, { r, signs, lamps } = ctx;
  const row = [[-8.2, 32.2, PI / 2], [-7.4, 35.0, PI / 2], [-6.7, 37.8, PI / 2], [-5.9, 40.8, PI / 2], [-5.1, 43.8, PI / 2], [-4.7, 47.0, PI / 2], [-3.0, 32.6, -PI / 2], [-1.6, 35.6, -PI / 2], [0.6, 43.0, -PI / 2], [1.4, 46.2, -PI / 2]];
  const cols = [0x8fb0b8, 0xe9e1cf, 0xd98f6a, 0x5f7f86, 0xf0dca8, 0x9fb3a4, 0xc7705a, 0xe5cd86, 0x6d8fae, 0xefe9dc];
  row.forEach(([x, z, ry], i) => { house(g, r, x, z, ry, { paint: cols[i], h: r.range(0.95, 1.25) }); if (r.chance(0.6)) parkedCar(g, r, x + (ry > 0 ? 1.3 : -1.3), 1.02, z + 1.35, PI / 2); });
  for (const [x, z] of [[-7.1, 31.4], [-5.1, 38.4], [-3.4, 45], [0.2, 41], [6.4, 38.2]]) lampPost(g, lamps, x, z, { rad: 2.8 });
  // The beach house, lifeguard chair, volleyball
  { const x = 5.2, z = 43.6, y = H(x, z); g.box(x, y - 0.4, z, 2.6, 1.3, 1.6, S(0xd9c59e)); g.hip(x, y + 0.9, z, 2.6, 0.7, 1.6, S(0x3f6a72), 1.2, 0.1, 0.3); wrap(g, x, y, z, 2.6, 1.6, 1, 0.9, { bay: 0.6, ww: 0.3, wh: 0.4 }); signs.add('PARK POINT BEACH', x + 1.33, y + 0.7, z, PI / 2, 1.3, 0.2, { fg: '#fff', bg: '#2d5c6b' });
    // duckboards over the dune
    for (let k = 0; k < 13; k++) { const X = 6.2 + k * 0.42; g.box(X, H(X, 41.7) + 0.07, 41.7, 0.36, 0.04, 0.7, C.wood); }
    const lx = ppRight(45) - 2.7, ly = H(lx, 45); for (const a of [-0.2, 0.2]) for (const b of [-0.2, 0.2]) g.beam([lx + a * 1.4, ly - 0.1, 45 + b * 1.4], [lx + a, ly + 0.9, 45 + b], 0.05, C.white); g.box(lx, ly + 0.9, 45, 0.5, 0.05, 0.5, C.white); g.box(lx - 0.2, ly + 0.95, 45, 0.05, 0.4, 0.46, S(0xc8352c)); ctx.spots.push({ x: lx, y: ly + 0.95, z: 45, ry: PI / 2, act: 'sit' });
    const vz = 48.4, vx = ppRight(vz) - 3.3, vy = H(vx, vz); for (const k of [-0.95, 0.95]) g.box(vx, vy, vz + k, 0.05, 0.95, 0.05, C.wood); g.box(vx, vy + 0.62, vz, 0.012, 0.3, 1.9, S(0xf4f0e4)); ctx.volley = { x: vx, y: vy, z: vz }; }
  // beach blankets, a bonfire, driftwood
  for (let i = 0; i < 9; i++) { const z = 33 + r() * 20, x = ppRight(z) - r.range(1.6, 3.4), y = H(x, z) + 0.03, a = r() * 3; g.push(x, y, z, a); g.box(0, 0, 0, 0.55, 0.015, 0.8, S(r.pick([0xc8423a, 0x2f6fae, 0xe7b53a, 0x3f8a72]))); g.pop(); ctx.spots.push({ x, y: y + 0.01, z, ry: PI / 2 + (r() - 0.5), act: 'lounge' }); if (r.chance(0.4)) umbrella(g, x - 0.4, y, z + 0.4, r.pick([0xc8423a, 0xe7b53a, 0x2f6fae])); }
  { const z = 36.2, x = ppRight(z) - 2.6, y = H(x, z); for (let i = 0; i < 9; i++) { const a = (i / 9) * PI * 2; rock(g, r, x + cos(a) * 0.34, y + 0.02, z + sin(a) * 0.34, 0.08); } for (let i = 0; i < 5; i++) { const a = i * 1.25; g.beam([x + cos(a) * 0.2, y, z + sin(a) * 0.2], [x - cos(a) * 0.05, y + 0.3, z - sin(a) * 0.05], 0.05, C.woodDk); } for (const a of [0.6, 2.4, 4.4]) { g.push(x + cos(a) * 0.85, y, z + sin(a) * 0.85, -a + PI / 2); g.box(0, 0, 0, 0.8, 0.13, 0.15, C.wood); g.pop(); for (const k of [-0.2, 0.18]) ctx.spots.push({ x: x + cos(a) * 0.85 - sin(a) * k, y: y + 0.02, z: z + sin(a) * 0.85 + cos(a) * k, ry: -a - PI / 2, act: 'sit' }); } ctx.fire = { x, y: y + 0.1, z }; lamps.pool(x, z, 3.2, [255, 140, 60], 0.95); ctx.spots.push({ x: x + 0.2, y, z: z + 1.0, ry: PI, act: 'guitar' }); }
  for (let i = 0; i < 16; i++) { const z = 28 + r() * 26, x = ppRight(z) - r.range(0.6, 1.6), y = H(x, z) + 0.05, a = r() * 3, l = r.range(0.4, 1.1); g.beam([x, y, z], [x + cos(a) * l, y + r() * 0.1, z + sin(a) * l], 0.09, S(0xb9ab95)); }
  // harbor side: a small dock with a float plane, and rowboats
  { const z = 44, x = ppLeft(z); g.box(x - 1.6, 0.35, z, 3.6, 0.08, 0.5, C.wood); for (let i = 0; i < 4; i++) for (const k of [-0.2, 0.2]) g.box(x - 0.2 - i, -2, z + k, 0.08, 2.6, 0.08, C.woodDk); ctx.spots.push({ x: x - 3.1, y: 0.43, z, ry: -PI / 2, act: 'fish' }); }
  { const z = 34.5, x = ppLeft(z); for (let k = 0; k < 3; k++) g.box(x - 0.9 - 0.001 * k, 0.35, z - 1.4 + k * 1.4, 2.4, 0.07, 0.34, C.wood); g.box(x + 0.2, 0.35, z, 0.4, 0.07, 3.4, C.wood); }
  // dune grass tufts
  for (let i = 0; i < 620; i++) { const z = 27 + r() * 27.5, x = ppRight(z) - 6.1 + (r() + r() - 1) * 2.5; if (roadDistance(x, z) < 1.9 || Math.abs(z - 41.7) < 0.5) continue; const y = H(x, z), h = r.range(0.14, 0.34), s = S(r.pick([0xa9a35a, 0xb8a766, 0x8f8f4c, 0xc2b27a])); for (let k = 0; k < 3; k++) { const a = r() * 6.28, dx = cos(a) * 0.09, dz = sin(a) * 0.09; g.tri([x - dz * 0.3, y - 0.02, z + dx * 0.3], [x + dz * 0.3, y - 0.02, z - dx * 0.3], [x + dx, y + h, z + dz], s); } }
}

export function buildShore(ctx) {
  const g = ctx.g.shore, { r, signs, lamps } = ctx;
  // ---- Leif Erikson Park: castle stage, rose garden, the little Viking ship ----
  {
    const ST = S(0x7e7f7c), x = 34.4, v = 4.5, z = zOf(x, v), y = H(x, z);
    g.box(x, y - 0.3, z, 2.8, 0.75, 1.2, ST, S(0x9d9a90)); g.box(x, y, z - 0.6, 2.8, 1.7, 0.25, ST); for (const k of [-1.55, 1.55]) { g.cyl(x + k, y - 0.3, z - 0.35, 0.42, 0.42, 2.7, 12, ST); g.cyl(x + k, y + 2.4, z - 0.35, 0.52, 0, 0.8, 12, S(0x5a4a44), null); } g.cyl(x, y + 1.0, z - 0.45, 0.6, 0.6, 0.06, 16, ST); for (let i = 0; i < 9; i++) g.box(x - 1.2 + i * 0.3, y + 1.7, z - 0.6, 0.15, 0.14, 0.25, ST);
    ctx.spots.push({ x, y: y + 0.45, z: z + 0.1, ry: 0, act: 'bow' }, { x: x + 0.6, y: y + 0.45, z: z + 0.2, ry: -0.5, act: 'cheer' }); for (let i = 0; i < 8; i++) ctx.spots.push({ x: x - 1.4 + i * 0.4, y: H(x, z + 1.2), z: z + 1.1 + (i % 2) * 0.3, ry: PI, act: i % 3 ? 'sit' : 'cheer' });
    // rose garden parterre
    const gx = 34.4, gv = 8.1, gz = zOf(gx, gv); for (let ring = 0; ring < 2; ring++) for (let i = 0; i < 30; i++) { const a = (i / 30) * PI * 2, R = 0.85 + ring * 0.62; if (i % 8 === 0) continue; const X = gx + cos(a) * R * 1.9, Z = gz + sin(a) * R * 0.95, Yy = H(X, Z); g.box(X, Yy - 0.1, Z, 0.24, 0.28, 0.2, S(0x4b6a35)); for (let k = 0; k < 3; k++) g.ball(X + (r() - 0.5) * 0.2, Yy + 0.2, Z + (r() - 0.5) * 0.18, 0.045, 0.045, 0.045, S(r.pick([0xd9486a, 0xf0a0b0, 0xf6e6d8, 0xb52540, 0xf2c14e])), 0); }
    const fy = H(gx, gz); g.cyl(gx, fy - 0.1, gz, 0.4, 0.4, 0.26, 14, C.conc, S(0x5a8f9c, { r: 0.1 })); g.cyl(gx, fy, gz, 0.05, 0.05, 0.6, 6, C.conc); g.cyl(gx, fy + 0.5, gz, 0.05, 0.22, 0.1, 10, C.conc); { const X = 37.0, Z = zOf(X, 6.0), Y = H(X, Z); for (let i = 0; i < 6; i++) { const a = (i / 6) * PI * 2; g.box(X + cos(a) * 0.55, Y, Z + sin(a) * 0.55, 0.06, 0.95, 0.06, C.white); } g.cyl(X, Y, Z, 0.7, 0.7, 0.08, 6, C.conc); g.cyl(X, Y + 0.95, Z, 0.8, 0.02, 0.55, 6, S(0x5fa38d), null, false); }
    // "Leif Erikson": a 42-foot dragon-headed boat that really crossed the Atlantic
    const bx = 30.4, bz = zOf(bx, 7.4), by = H(bx, bz) + 0.32, W = S(0x7b4a2a), W2 = S(0xa0693d); const sec = (t) => { const k = 1 - Math.pow(Math.abs(t), 2.4); return [bx + t * 1.5, 0.42 * k, by + 0.36 + Math.pow(Math.abs(t), 3) * 0.62, by + Math.pow(Math.abs(t), 4) * 0.35]; }; const n = 14; for (let i = 0; i < n; i++) { const a = sec(i / n * 2 - 1), b = sec((i + 1) / n * 2 - 1); for (const s of [-1, 1]) { g.quad([a[0], a[3], bz], [b[0], b[3], bz], [b[0], b[2], bz + s * b[1]], [a[0], a[2], bz + s * a[1]], i % 2 ? W : W2); } g.quad([a[0], a[2] - 0.12, bz - a[1]], [b[0], b[2] - 0.12, bz - b[1]], [b[0], b[2] - 0.12, bz + b[1]], [a[0], a[2] - 0.12, bz + a[1]], S(0x5f3b22)); }
    for (let i = 0; i < 6; i++) g.cyl(bx - 0.9 + i * 0.36, by + 0.34, bz + 0.4, 0, 0, 0, 3, W); for (let i = 0; i < 6; i++) { g.pushM(new ctx.THREE.Matrix4().makeRotationX(PI / 2).setPosition(bx - 0.95 + i * 0.38, by + 0.36, bz + 0.41)).cyl(0, 0, 0, 0.13, 0.13, 0.03, 10, S([0xc8352c, 0xe7b53a, 0x2f5f86][i % 3])).pop(); } g.beam([bx + 1.45, by + 0.9, bz], [bx + 1.72, by + 1.45, bz], 0.09, W2); g.ball(bx + 1.8, by + 1.5, bz, 0.17, 0.1, 0.07, C.gold, 1); g.beam([bx - 1.45, by + 0.9, bz], [bx - 1.68, by + 1.4, bz], 0.07, W2); g.box(bx, by + 0.2, bz, 0.06, 1.9, 0.06, W); g.quad([bx - 0.55, by + 1.0, bz + 0.05], [bx + 0.55, by + 1.0, bz + 0.05], [bx + 0.55, by + 1.95, bz + 0.05], [bx - 0.55, by + 1.95, bz + 0.05], S(0xf1e6cf)); for (const k of [-0.33, 0, 0.33]) g.box(bx + k, by + 1.0, bz + 0.06, 0.14, 0.95, 0.02, S(0xb7312b)); for (const k of [-0.7, 0.7]) g.box(bx + k, by - 0.5, bz, 0.14, 0.6, 0.5, ST); ctx.pick('viking', bx, by + 0.8, bz, 1.7, 1.2, 0.9); ctx.pick('leif', x + 0.6, y + 1.2, z, 1.9, 1.5, 1.4);
    signs.add('LEIF ERIKSON PARK', 28.9, H(28.9, zOf(28.9, 9.4)) + 0.5, zOf(28.9, 9.4) - 0.1, PI, 1.6, 0.3, { bg: '#5b3a22', fg: '#f5e6b8', two: true });
    for (const X of [29, 31.5, 34, 36.5]) lampPost(g, lamps, X, zOf(X, 1.75), { rad: 2.6 });
    // the freeway goes to ground here
    const tz = zOf(27, 4.8), tx = 26.2; g.box(tx + 0.12, 0.8, tz, 0.3, 2.1, 4.3, S(0xb4ad9d)); g.box(tx + 0.12, 2.9, tz, 0.44, 0.14, 4.5, S(0xc7c0b0)); { const LG = [0x7a8743, 0x7d8a44, 0x788541, 0x808a45], a = tx + 0.2, len = 8.2, nu = 18, nw = 14, P = [];
      for (let i = 0; i <= nu; i++) { const u = i / nu, x = a + u * len; P.push([]); for (let j = 0; j <= nw; j++) { const w = (j / nw) * 2 - 1, lo = zOf(x, 3.15), hi = zOf(x, 6.9), z = lo + ((w + 1) / 2) * (hi - lo), prof = Math.pow(cos(w * PI / 2), 0.62), top = 2.0 * (1 - smooth(0.12, 1, u)); P[i].push([x, 0.9 + top * prof + (i && prof > 0.1 ? (noise2(x * 1.3, z * 1.3) - 0.5) * 0.3 * (1 - u) : 0), z]); } }
      for (let i = 0; i < nu; i++) for (let j = 0; j < nw; j++) g.quad(P[i][j], P[i + 1][j], P[i + 1][j + 1], P[i][j + 1], S(LG[Math.floor(noise2(i * 0.7, j * 0.7 + 9) * 3.99)]));
      for (let i = 0; i < 26; i++) { const p = P[1 + Math.floor(r() * 12)][3 + Math.floor(r() * 9)], q = r.range(0.14, 0.26); g.ball(p[0] + r() * 0.3, p[1] + q * 0.35, p[2] + r() * 0.3, q, q * 0.85, q, S(r.pick([0x5f7a35, 0xa85a2c, 0x6f8433, 0xc9762f, 0xd8a33a])), 1, (x, y, z) => 0.88 + 0.16 * Math.sin(x * 5 + i) * Math.sin(z * 5 + y * 4)); }
      for (const s of [-1, 1]) g.box(tx - 0.5, 0.8, tz + s * 2.2, 1.2, 0.9, 0.2, S(0xb4ad9d)); } for (const k of [-0.72, 0.72]) g.box(tx - 0.02, 1.0, tz + k, 0.05, 1.45, 1.18, S(0x0b0b0c)); g.box(tx - 0.06, 2.6, tz, 0.12, 0.26, 4.1, S(0xc7c0b0)); signs.add('I-35 TUNNEL', tx - 0.13, 2.74, tz, -PI / 2, 1.8, 0.22, { fg: '#4a453c' }); for (const k of [-0.72, 0.72]) g.box(tx + 0.02, 2.3, tz + k, 0.05, 0.06, 0.8, S(0xffe0a0, { g: 0xffcf80, t: 0.02, ns: 1 }));
    const px = -23.2, pz = zOf(px, 4.8); g.box(px - 0.6, 0.8, pz, 1.2, 2.1, 3.9, S(0xaca595)); for (const k of [-0.72, 0.72]) g.box(px + 0.02, 1.0, pz + k, 0.05, 1.45, 1.18, S(0x0b0b0c));
  }
  // ---- Glensheen: a lumber-and-ore fortune in brick ----
  {
    const x = 66.6, v = 6.4, z = zOf(x, v), y = Math.max(H(x, z), 1.05), BR = S(0x93493a), LS = S(0xd8c9a8), RF = S(0x6e5a4c);
    g.box(x, y - 0.6, z, 5.4, 2.6, 2.1, BR, RF); wrap(g, x, y + 0.15, z, 5.4, 2.1, 2, 0.88, { bay: 0.52, ww: 0.3, wh: 0.5, trim: LS, lintel: true, mull: true }); g.gable(x, y + 2.0, z, 5.4, 1.5, 2.1, RF, 'x', BR, 0.1);
    for (const k of [-1.9, 0.1, 1.9]) { g.push(x + k, y, z + 0.8); g.box(0, -0.5, 0, 1.35, 2.9, 0.9, BR); g.gable(0, 2.4, -0.2, 1.35, 1.25, 1.3, RF, 'z', BR, 0.02); wrap(g, 0, 0.15, 0, 1.35, 0.9, 3, 0.84, { bay: 0.5, ww: 0.3, wh: 0.5, trim: LS, lintel: true, mull: true }, 'f'); for (const s of [-1, 1]) g.beam([s * 0.7, 2.4, 0.48], [0, 3.68, 0.48], 0.07, LS); g.box(0, 3.62, 0.45, 0.12, 0.3, 0.12, LS); g.pop(); }
    for (const k of [-2.3, -0.9, 1.0, 2.3]) { g.box(x + k, y + 2.4, z - 0.35, 0.36, 2.0, 0.3, BR); g.box(x + k, y + 4.4, z - 0.35, 0.44, 0.1, 0.38, LS); } ctx.smoke.push({ x: x - 0.9, y: y + 4.6, z: z - 0.35, k: 0.3 });
    g.box(x, y - 0.6, z + 1.95, 5.8, 0.72, 1.3, S(0xb7ab97), S(0xc9bda6)); for (let i = 0; i < 20; i++) g.box(x - 2.8 + i * 0.295, y + 0.12, z + 2.56, 0.07, 0.22, 0.07, LS); g.box(x, y + 0.34, z + 2.56, 5.8, 0.06, 0.12, LS);
    const fz = z + 3.8, fy = H(x, fz); g.cyl(x, fy - 0.1, fz, 0.55, 0.55, 0.28, 16, LS, S(0x5a8f9c, { r: 0.1 })); g.cyl(x, fy, fz, 0.06, 0.04, 0.7, 6, LS); for (const sx of [-1, 1]) for (let i = 0; i < 7; i++) { g.box(x + sx * (0.9 + i * 0.25), fy - 0.05, fz - 0.6, 0.2, 0.22, 0.12, S(0x4f6b38)); g.box(x + sx * (0.9 + i * 0.25), fy - 0.05, fz + 0.6, 0.2, 0.22, 0.12, S(0x4f6b38)); }
    // boathouse and stone pier
    const bz = zOf(69.6, -1.6); g.box(69.6, -1.6, bz + 0.4, 1.5, 2.9, 2.0, S(0x8b8478), S(0xa39a8b)); g.box(69.6, 0.3, bz + 1.42, 0.9, 0.75, 0.03, S(0x1f1c1a)); const p2 = zOf(64.5, -2.2); g.box(64.5, -2.5, p2 + 1.2, 1.0, 3.2, 3.6, S(0x8b8478), S(0xa39a8b)); ctx.spots.push({ x: 64.4, y: 0.7, z: p2 + 2.5, ry: 0, act: 'fish' });
    lampPost(g, lamps, 63.2, zOf(63.2, 3.2), { rad: 2.6 }); lampPost(g, lamps, 70.2, zOf(70.2, 3.4), { rad: 2.6 }); lamps.pool(x, z + 2.4, 4, [255, 190, 120], 0.4); ctx.pick('glensheen', x, y + 1.8, z, 3, 2.6, 1.8);
  }
  // Boulders and cobbles along the open shore
  for (let i = 0; i < 520; i++) { const x = 13 + r() * 61, v = -2.6 + r() * 2.1 + (r.chance(0.2) ? -1.2 : 0), z = zOf(x, v); if (x > 63 && x < 71 && v < -1.2) continue; rock(g, r, x, H(x, z), z, 0.1 + Math.pow(r(), 2.6) * 0.62, S(r.pick([0x5f6264, 0x6d6e6c, 0x7a6257, 0x53585c, 0x84796c]))); }
  // Lakewalk lamps and benches along the shore
  for (let x = 14; x < 57; x += 3.4) { if (Math.abs(x - 43.6) < 1.6) continue; lampPost(g, lamps, x, zOf(x, 1.45), { rad: 2.6 }); if (r.chance(0.5)) { bench(g, x + 1.5, zOf(x + 1.5, 1.3), 0); if (r.chance(0.6)) ctx.spots.push({ x: x + 1.5, y: 1, z: zOf(x + 1.5, 1.3), ry: 0, act: 'sit' }); } }
}

export function buildHillside(ctx) {
  const g = ctx.g.hillside, { r, signs, lamps } = ctx;
  // ---- Enger Tower: five storeys of bluestone, one green light ----
  {
    const { x, z } = ENGER, y = H(x, z), BS = S(0x6f7f8a), LT = S(0x9aa6ac), DK = S(0x20262b, { r: 0.3, g: 0x4dffa0, t: 0.35, ns: 1 });
    g.cyl(x, y - 1.2, z, 2.3, 2.1, 1.5, 8, S(0x7d838a), S(0xa7a498), false); const fh = 0.98; for (let f = 0; f < 5; f++) { const R0 = 1.12 - f * 0.035, y0 = y + 0.3 + f * fh; g.cyl(x, y0, z, R0, R0 - 0.03, fh, 8, BS, BS, false); g.cyl(x, y0 + fh - 0.1, z, R0 + 0.03, R0 + 0.03, 0.09, 8, LT, LT, false); for (let i = 0; i < 8; i++) { const a = ((i + 0.5) / 8) * PI * 2, d = R0 * cos(PI / 8) + 0.012, c = cos(a), s = sin(a), t = 0.14; g.quad([x + c * d + s * t, y0 + 0.24, z + s * d - c * t], [x + c * d - s * t, y0 + 0.24, z + s * d + c * t], [x + c * (d - 0.02) - s * t, y0 + 0.74, z + s * (d - 0.02) + c * t], [x + c * (d - 0.02) + s * t, y0 + 0.74, z + s * (d - 0.02) - c * t], f ? DK : S(0x20262b)); } }
    const ty = y + 0.3 + 5 * fh; for (let i = 0; i < 8; i++) { const a = (i / 8) * PI * 2; g.box(x + cos(a) * 0.9, ty, z + sin(a) * 0.9, 0.22, 0.24, 0.22, LT); } g.cyl(x, ty, z, 0.2, 0.2, 0.3, 8, C.iron); ctx.enger = { x, y: ty + 0.55, z }; ctx.pick('enger', x, y + 2.8, z, 1.5, 3.4);
    // Japanese garden bell from Ohara
    const bx = x + 3.4, bz = z + 1.6, by = H(bx, bz); for (const a of [-1, 1]) for (const b of [-1, 1]) g.box(bx + a * 0.45, by - 0.3, bz + b * 0.45, 0.08, 1.3, 0.08, S(0xa3382c)); g.hip(bx, by + 1.0, bz, 1.0, 0.4, 1.0, S(0x3c4a4c), 0.4, 0.1, 0.3); g.cyl(bx, by + 0.42, bz, 0.22, 0.13, 0.42, 10, S(0x5d7f6a, { r: 0.5, m: 0.5 })); ctx.bell = { x: bx, y: by + 0.6, z: bz };
    for (const [a, b] of [[-1.7, 2.1], [2.0, -1.0], [0.6, 2.4]]) lampPost(g, lamps, x + a, z + b, { rad: 2.4 }); lamps.pool(x, z, 4.5, [90, 255, 160], 0.55);
  }
  // Coppertop church
  { const x = -13.4, z = zOf(x, 33.2), gr = ground(x, z, 3, 3), y = gr.front; g.box(x, gr.lo - 0.5, z, 3, y - gr.lo + 1.5, 3, S(0xcbbd9f)); wrap(g, x, y, z, 3, 3, 1, 1, { bay: 0.6, ww: 0.44, wh: 0.6, lit: 1 }); g.hip(x, y + 1.0, z, 3, 3.4, 3, S(0x5fa98f, { r: 0.55 }), 0.1, 0.1, 0.35); g.box(x, y + 4.4, z, 0.05, 0.8, 0.05, C.gold); g.box(x, y + 4.95, z, 0.3, 0.05, 0.05, C.gold); ctx.occupied.push([x, z, 2.6]); ctx.pick('coppertop', x, y + 2, z, 1.7, 2.6); }
  // Hawk Ridge lookout
  { const { x, z } = HAWK, y = H(x, z); for (let i = 0; i < 12; i++) { const a = r() * 6.28; rock(g, r, x + cos(a) * r.range(1.4, 3), H(x + cos(a) * 2, z + sin(a) * 2), z + sin(a) * r.range(1.4, 3), r.range(0.3, 0.7), S(0x7d7f7c)); } for (let i = 0; i < 9; i++) { const a = r() * 6.28, d = r() * 1.2; ctx.spots.push({ x: x + cos(a) * d, y: H(x + cos(a) * d, z + sin(a) * d), z: z + sin(a) * d, ry: 0.4 + r() * 1.2, act: 'binoc' }); } signs.add('HAWK RIDGE', x - 1.3, y + 0.75, z + 1.5, 0.2, 1.0, 0.3, { bg: '#5b3a22', fg: '#f5e6b8', two: true }); g.box(x - 1.3, y - 0.2, z + 1.47, 0.07, 0.9, 0.05, C.woodDk); ctx.occupied.push([x, z, 1.8]); ctx.pick('hawk', x, y + 1, z, 2.4, 1.6); }
  ctx.occupied.push([ENGER.x, ENGER.z, 2.7], [ENGER.x + 3.4, ENGER.z + 1.6, 1.1]);

  // ---- Neighbourhoods ----
  const blocked = (x, z, rad) => roadDistance(x, z) < rad || ctx.occupied.some(([a, b, q]) => Math.hypot(a - x, b - z) < q + 0.7) || (x > 39 && x < 48 && Math.abs(x - creekX(Math.min(37, vOf(x, z)))) < 2.0);
  const place = (x, v, ry, o) => { const z = zOf(x, v); if (blocked(x, z, 2.35)) return; house(g, r, x, z, ry, o); ctx.occupied.push([x, z, 1.1]); };
  const lane = (v, ry, x0, x1, step, skip = () => false) => { for (let x = x0; x < x1; x += step + (r() - 0.5) * 0.25) if (!skip(x) && r.chance(0.93)) place(x, v + (r() - 0.5) * 0.12, ry); };
  const civic = (x) => (x > -39 && x < -28) || (x > -28 && x < -22.5) || (x > -22.2 && x < -7.2) || (x > -6 && x < 15.4) || (x > 16.8 && x < 25) || (x > 56.6 && x < 59.8);
  // birthplace of a certain songwriter gets its own plot
  { const x = 32.4, v = 25.0, z = zOf(x, v); house(g, r, x, z, PI, { paint: 0xe9e1cf, w: 1.8, d: 1.7, h: 1.4, roof: 0x5c4a42 }); ctx.occupied.push([x, z, 1.4]); ctx.spots.push({ x: x + 0.3, y: Math.max(H(x, z - 0.95), H(x, z) + 0.02) + 0.12, z: z - 1.12, ry: PI, act: 'guitar' }); ctx.pick('dylan', x, H(x, z) + 1, z, 1.2, 1.5); }
  lane(21.7 + 0.5, 0, -48, 61, 2.06, civic); lane(25.0, PI, -48, 61, 2.06, civic);
  lane(15.6, 0, 28.6, 61, 2.3); lane(17.3, PI, 28.6, 61, 2.4, (x) => x < 27); lane(30.2, 0, -48, 62, 2.05); lane(33.0, 0, -20, 24, 2.3, (x) => x > -16 && x < -11); lane(32.9, 0, 40, 64, 2.4); lane(35.4, 0, 47, 61, 2.6);
  lane(8.2, PI, 46.5, 61, 2.7);
}
