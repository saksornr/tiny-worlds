import { S } from '../core/geo.js';
import { H, zOf } from '../core/layout.js';
import { C, win, SHOP, wrap, facade, block, cornice, roofJunk, bench, lampPost, parkedCar, rock, flag } from './kit.js';
import { umbrella } from './downtown.js';
const { PI } = Math;

export function buildCanalPark(ctx) {
  const g = ctx.g.canalpark, { r, signs, lamps } = ctx, Y = 1.0;
  // DeWitt-Seitz Building, 1909
  {
    const x = -1, z = 3.9, BR = S(0x9d4f3a), o = block(g, r, { x, z, w: 5.4, d: 4, floors: 5, wall: BR, shop: true, win: { lintel: true, trim: S(0xcfb799), bay: 0.52, ww: 0.32 }, cornice: 0.16, fh: 0.74 });
    signs.add('DeWITT-SEITZ\nMARKETPLACE', x, o.top - 0.62, z + 2.03, 0, 3.1, 0.72, { fg: '#f5ead2' }); signs.add('DeWITT-SEITZ CO.', x + 2.73, o.top - 0.5, z, PI / 2, 3, 0.5, { fg: '#f5ead2' });
    g.box(x + 1.4, o.top, z - 0.9, 1.1, 0.8, 1.1, BR); ctx.pick('dewitt', x, 3.5, z, 2.8, 2.8);
  }
  // the old suitcase factory
  { const x = -1, z = -0.4, o = block(g, r, { x, z, w: 5.2, d: 2.5, floors: 2, wall: S(0xb27555), shop: true, win: { lintel: true } }); signs.add('SUITCASE BUILDING', x, o.top - 0.35, z + 1.28, 0, 2.6, 0.3, { fg: '#fff3da', bg: '#3e5b5a' }); }
  // Grandma's Saloon & Grill, under the bridge approach
  {
    const x = -10.8, z = 9.5, GR = S(0x4f7a63), RD = S(0x9c3b2e), CR = S(0xefe2c4);
    g.box(x, 0.6, z, 4.0, 2.4, 3.1, RD, C.tar); wrap(g, x, Y + 0.95, z, 4.0, 3.1, 1, 0.95, { bay: 0.62, ww: 0.32, wh: 0.55, trim: CR, lintel: true, lit: 1 }); g.gable(x, 3.0, z, 4.0, 1.2, 3.1, S(0x54565a), 'x', RD, 0.16);
    facade(g, x - 2, Y, z + 1.55, 1, 0, 4, 1, 0.9, { bay: 0.8, ww: 0.6, wh: 0.55, lit: 1 }); facade(g, x + 2, Y, z + 1.55, 0, -1, 3.1, 1, 0.9, { bay: 0.8, ww: 0.6, wh: 0.55, lit: 1 });
    g.box(x, 2.0, z + 2.0, 4.4, 0.08, 0.95, C.wood); for (let i = 0; i < 6; i++) g.box(x - 2.1 + i * 0.84, Y, z + 2.42, 0.06, 1.0, 0.06, CR); g.box(x, 2.35, z + 2.44, 4.4, 0.05, 0.04, CR); for (let i = 0; i < 15; i++) g.box(x - 2.1 + i * 0.3, 2.08, z + 2.44, 0.03, 0.28, 0.03, CR);
    for (const k of [-1.3, 0, 1.3]) umbrella(g, x + k, 2.08, z + 2.0, [0xb7312b, 0xf1ece1, 0x2f6b4d][Math.round(k / 1.3 + 1)]);
    signs.add("GRANDMA'S", x, 3.42, z + 1.66 - 0.62, 0, 2.6, 0.62, { fg: '#ffe7a8', bg: '#7a221c', border: '#e8c15a', neon: 0.7, tilt: 0.6 });
    signs.add("GRANDMA'S SALOON & GRILL", x + 2.03, 1.93, z, PI / 2, 2.9, 0.26, { fg: '#ffe7a8', bg: '#7a221c', neon: 0.7 });
    g.box(x - 1.1, 3.6, z - 0.4, 0.34, 1.3, 0.34, C.brickDk); ctx.smoke.push({ x: x - 1.1, y: 5.0, z: z - 0.4, k: 0.4 }); lamps.pool(x, z + 2, 4, [255, 180, 100], 0.6); ctx.pick('grandmas', x, 2.4, z, 2.3, 1.9);
  }
  // West side of Lake Avenue
  block(g, r, { x: -10.6, z: 4.4, w: 3.8, d: 3.2, floors: 2, wall: C.brick, shop: true, win: { lintel: true } }); block(g, r, { x: -10.5, z: 0.4, w: 3.9, d: 3.6, floors: 3, wall: C.brownstone, shop: true, win: { trim: S(0xcfb799) } }); block(g, r, { x: -10.8, z: -3.8, w: 3.4, d: 2.8, floors: 2, wall: S(0xc3a27a), shop: true });
  // Lakeside inn, all balconies
  { const x = 7.95, z = -0.6, o = { w: 2.6, d: 5.6, h: 3.4 }, SG = S(0xa9886a); g.box(x, 0.5, z, o.w, o.h + 0.5, o.d, SG); wrap(g, x, Y, z, o.w, o.d, 4, 0.84, { bay: 0.62, ww: 0.36, wh: 0.52, trim: C.trim, lit: 0.7 }); g.gable(x, Y + o.h, z, o.w, 1.1, o.d, S(0x476257), 'z', SG, 0.18);
    for (let f = 1; f < 4; f++) for (let i = 0; i < 8; i++) { g.box(x + 1.42, Y + f * 0.84, z - 2.45 + i * 0.7, 0.24, 0.04, 0.5, C.trim); g.box(x + 1.53, Y + f * 0.84 + 0.04, z - 2.45 + i * 0.7, 0.02, 0.16, 0.5, C.trim); }
    for (const k of [-1.8, 0, 1.8]) { g.push(x + 0.9, Y + o.h, z + k, PI / 2); g.gable(0, 0.1, 0, 1, 0.72, 1.3, S(0x476257), 'z', SG, 0.06); g.pop(); } }
  // Endion Station: a little sandstone depot
  { const x = 7.6, z = 5.4, SS = S(0xa97f63); g.box(x, 0.6, z, 2.3, 1.5, 1.7, SS); g.hip(x, 2.1, z, 2.3, 0.95, 1.7, S(0x7b3b2f), 0.7, 0.1, 0.3); wrap(g, x, Y, z, 2.3, 1.7, 1, 1.05, { bay: 0.6, ww: 0.3, wh: 0.55, trim: S(0xd8b99b), lintel: true, lit: 1 }); g.cyl(x + 0.95, 0.6, z + 0.75, 0.42, 0.42, 1.8, 10, SS); g.cyl(x + 0.95, 2.4, z + 0.75, 0.52, 0, 0.9, 10, S(0x7b3b2f), null); }
  // the corner clock
  { const x = 5.9, z = 8.9; g.cyl(x, Y, z, 0.09, 0.06, 1.7, 8, S(0x24463c)); g.box(x, Y + 1.7, z, 0.5, 0.5, 0.26, S(0x24463c)); for (const k of [0, PI]) signs.add(null, x, Y + 1.95, z + (k ? -0.14 : 0.14), k, 0.44, 0.44, { neon: 1, ppu: 300, draw: (c, w) => { c.fillStyle = '#fff6df'; c.beginPath(); c.arc(w / 2, w / 2, w * 0.46, 0, 7); c.fill(); c.strokeStyle = '#1d1d1d'; c.lineWidth = w * 0.05; c.beginPath(); c.moveTo(w * 0.5, w * 0.2); c.lineTo(w * 0.5, w * 0.5); c.lineTo(w * 0.68, w * 0.6); c.stroke(); } }); }
  // parking, planters, lamps, benches
  for (let i = 0; i < 6; i++) if (r.chance(0.85)) parkedCar(g, r, -4.0 + i * 0.78, Y + 0.01, -2.05, r.chance(0.5) ? 0 : PI);
  for (let i = 0; i < 4; i++) parkedCar(g, r, -13.0 + i * 0.8, Y, -6.6, 0);
  for (let i = 0; i < 6; i++) parkedCar(g, r, 6.6 + i * 0.75, Y, -6.2, r.chance(0.5) ? 0 : PI); for (let i = 0; i < 5; i++) parkedCar(g, r, 7.0 + i * 0.75, Y, -8.0, PI);
  for (let z = -7; z < 12.4; z += 3.1) { lampPost(g, lamps, 10.35, z, { rad: 2.8 }); if (r.chance(0.8)) { bench(g, 10.55, z + 1.4, PI / 2); if (r.chance(0.65)) ctx.spots.push({ x: 10.55, y: Y, z: z + 1.4, ry: PI / 2, act: 'sit' }); } }
  // food stands on the lakewalk: fish from a landlocked boat, and mini donuts
  {
    const x = 9.6, z = 7.9; g.prism([[x - 0.45, z - 1], [x + 0.45, z - 1], [x + 0.5, z + 0.3], [x, z + 1.15], [x - 0.5, z + 0.3]], Y, 0.65, S(0x2c5f8a), S(0xd9c39a), -0.12); g.box(x, Y + 0.65, z - 0.4, 0.72, 0.6, 0.9, C.white); g.quad([x - 0.38, Y + 0.8, z + 0.0], [x - 0.38, Y + 0.8, z - 0.8], [x - 0.38, Y + 1.12, z - 0.8], [x - 0.38, Y + 1.12, z], SHOP(0.1)); g.quad([x - 0.7, Y + 1.12, z - 0.9], [x - 0.7, Y + 1.12, z + 0.1], [x - 0.36, Y + 1.3, z + 0.1], [x - 0.36, Y + 1.3, z - 0.9], S(0xb7312b)); signs.add('SMOKED FISH', x - 0.42, Y + 1.42, z - 0.4, -PI / 2, 1.0, 0.24, { bg: '#fff3da', fg: '#1f4d73', neon: 0.8 }); lamps.pool(x - 0.6, z, 2.4, [255, 205, 140], 0.6);
    const a = 7.4, b = 8.3; g.box(a, Y + 0.12, b, 1.5, 0.95, 0.75, S(0xe9a9b8)); g.box(a, Y + 1.07, b, 1.56, 0.08, 0.82, C.white); g.quad([a - 0.55, Y + 0.5, b + 0.385], [a + 0.35, Y + 0.5, b + 0.385], [a + 0.35, Y + 0.88, b + 0.385], [a - 0.55, Y + 0.88, b + 0.385], SHOP(0.1)); signs.add('MINI DONUTS', a - 0.1, Y + 1.28, b + 0.2, 0, 1.2, 0.28, { bg: '#fff7e6', fg: '#c2415c', neon: 0.8 }); for (const k of [-0.5, 0.5]) g.box(a + k, Y, b + 0.36, 0.22, 0.22, 0.06, C.iron); lamps.pool(a, b + 0.8, 2.2, [255, 205, 140], 0.6);
    for (let i = 0; i < 5; i++) ctx.spots.push({ x: a - 0.2 + (i % 2) * 0.12, y: Y, z: b + 0.75 + i * 0.32, ry: PI, act: 'stand' });
  }
  // cobble beach and boulders below the Lakewalk, stacked cairns included
  for (let i = 0; i < 210; i++) { const z = -9.5 + r() * 21.4, x = 12.0 + Math.pow(r(), 0.7) * 2.3; rock(g, r, x, H(x, z) + 0.02, z, 0.1 + Math.pow(r(), 3) * 0.42, S(r.pick([0x6d6e6c, 0x7d7a74, 0x8b5a4a, 0x5f666b, 0x93877a]))); }
  for (const [x, z] of [[12.4, -4], [12.7, 1.2], [12.3, 6.4]]) { let y = H(x, z); for (let i = 0; i < 5; i++) { const s = 0.2 - i * 0.032; g.ball(x + (r() - 0.5) * 0.04, y + s * 0.4, z, s * 1.2, s * 0.5, s, S(r.pick([0x6d6e6c, 0x8b5a4a, 0x93877a])), 1); y += s * 0.86; } }
  // steel sculpture and flags
  g.cyl(-3.4, Y, 10.8, 0.04, 0.025, 4.2, 6, C.steel); flag(ctx.flags, -3.4, 5.1, 10.8, 'us'); g.cyl(-2.9, Y, 11.2, 0.035, 0.02, 3.6, 6, C.steel); flag(ctx.flags, -2.9, 4.5, 11.2, 'mn');
  signs.add('LAKE\nSUPERIOR', 11.0, 1.5, 9.4, PI / 2, 0.8, 0.44, { bg: '#5b3a22', fg: '#f5e6b8', border: '#f5e6b8', two: true }); g.box(11.0, Y, 9.4, 0.05, 0.4, 0.3, C.woodDk);
  // I-35 guide signs and the overpass lettering
  { const x = -16, z = zOf(x, 4.7); g.box(x, Y, z - 1.35, 0.1, 2.5, 0.1, C.steel); g.box(x, Y, z + 1.35, 0.1, 2.5, 0.1, C.steel); g.box(x, Y + 2.4, z, 0.1, 0.1, 2.8, C.steel);
    const pan = (t, sub) => ({ bg: '#1f6b46', border: '#f2f2ea', draw: null, neon: 0.35 }); signs.add('NORTH 35\nLake Ave · Canal Park', x - 0.07, Y + 2.2, z + 0.66, -PI / 2, 1.25, 0.6, { ...pan(), font: '"Overpass Variable"', weight: 700, fill: 0.62 }); signs.add('SOUTH 35\nMinneapolis · St Paul', x + 0.07, Y + 2.2, z - 0.66, PI / 2, 1.25, 0.6, { ...pan(), font: '"Overpass Variable"', weight: 700, fill: 0.62 }); }
}
