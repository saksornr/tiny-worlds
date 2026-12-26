import { S } from '../core/geo.js';
import { CANAL, H, LAKE_X } from '../core/layout.js';
import { C, win, SHOP, wrap, bench, rock, lampPost, BULB, facade } from './kit.js';

const PC = S(0xc6beae), PC2 = S(0xaea696), WHITE = S(0xf3efe5, { r: 0.7 }), RED = S(0xa63328, { r: 0.6 }), BLACK = S(0x25282c, { r: 0.5, m: 0.3 });

/** The twin concrete piers, their lamps, and three lighthouses. */
export function buildCanal(ctx) {
  const g = ctx.g.canal, { r, signs, lamps } = ctx;
  for (const [z, inner] of [[CANAL.z0 - 0.25, 1], [CANAL.z1 + 0.25, -1]]) {
    const x0 = CANAL.x0, x1 = CANAL.x1, w = 1.9, cz = z - inner * 0.25;
    for (let x = x0; x < x1; x += 2.2) { const l = Math.min(2.2, x1 - x); g.box(x + l / 2, -5.5, cz, l - 0.03, 6.62, w, r.chance(0.5) ? PC : PC2, S(r.pick([0xcdc6b7, 0xc6bfb0, 0xd1cabb]))); }
    g.box((x0 + x1) / 2, -5.5, cz, x1 - x0, 6.55, w - 0.06, PC2);
    // low parapet toward the lake side of each pier
    g.box((13.5 + x1) / 2, 1.12, z - inner * 1.12, x1 - 13.5, 0.26, 0.12, PC);
    for (let x = x0 + 1; x < x1; x += 1.6) g.box(x, 0.35, z + inner * 0.72, 0.12, 0.5, 0.06, S(0x4a3a2c)); // fenders
    for (let x = x0 + 2; x < x1 - 1.5; x += 4) {
      if (Math.abs(x - LAKE_X) < 2.4) continue;
      lampPost(g, lamps, x, z - inner * 0.86, { y: 1.12, h: 1.45, rad: 3.2, k: 0.62 });
    }
    for (let x = x0 + 4; x < x1 - 3; x += 4) if (Math.abs(x - LAKE_X) > 3) { bench(g, x, z - inner * 0.7, inner > 0 ? 0 : Math.PI, 1.12); if (r.chance(0.7)) ctx.spots.push({ x, y: 1.12, z: z - inner * 0.7, ry: inner > 0 ? 0 : Math.PI, act: 'sit' }); }
    // riprap apron around the pier heads
    for (let i = 0; i < 46; i++) { const a = r() * Math.PI, rr = 1.2 + r() * 1.1; rock(g, r, x1 + Math.sin(a) * rr, -0.15 + r() * 0.3, cz + Math.cos(a) * rr * 1.25, 0.42, S(0x6d6e6c)); }
    for (let x = 14; x < x1; x += 0.8) rock(g, r, x, -0.1 + r() * 0.25, z - inner * (1.65 + r() * 0.5), 0.38 + r() * 0.2, S(0x6d6e6c));
  }

  // North Pier Light, 1910: white steel cone, black lantern
  {
    const x = 26.6, z = 12.95, y = 1.12;
    g.cyl(x, y, z, 0.95, 0.95, 0.22, 16, PC); g.cyl(x, y + 0.22, z, 0.56, 0.4, 2.9, 18, WHITE, BLACK);
    for (const [a, h] of [[0.4, 0.9], [2.4, 1.6], [4.4, 2.2]]) g.box(x + Math.cos(a) * 0.49, y + h, z + Math.sin(a) * 0.49, 0.16, 0.26, 0.16, S(0x2b3a44, { r: 0.2, g: 0xffd79c, t: 0.3 }));
    g.box(x - 0.5, y + 0.22, z, 0.2, 0.6, 0.26, BLACK);
    g.cyl(x, y + 3.1, z, 0.62, 0.62, 0.07, 16, BLACK); rail(g, x, y + 3.17, z, 0.58, BLACK);
    lantern(g, x, y + 3.17, z, 0.3, 0.52, BLACK, 0xfff3d2);
    ctx.lights.push({ x, y: y + 3.45, z, color: 0xfff0c8, mode: 'occult', name: 'north' });
    lamps.pool(x, z, 4, [255, 230, 180], 0.4);
  }
  // South Breakwater Outer Light, 1901: fog-signal house with a red roof; shows green
  {
    const x = 25.9, z = 25.05, y = 1.12;
    g.box(x, y, z, 2.7, 1.25, 1.5, WHITE); g.box(x, y, z, 2.78, 0.2, 1.58, S(0x9a9286));
    wrap(g, x, y + 0.2, z, 2.7, 1.5, 1, 1, { bay: 0.6, ww: 0.26, wh: 0.5, trim: RED, lintel: true });
    g.hip(x, y + 1.25, z, 2.7, 0.62, 1.5, RED, 1.3, 0.1, 0.16);
    g.box(x + 0.92, y, z, 1.02, 2.75, 1.02, WHITE); wrap(g, x + 0.92, y + 1.5, z, 1.02, 1.02, 1, 0.9, { bay: 0.8, ww: 0.24, wh: 0.42, trim: RED });
    g.box(x + 0.92, y + 2.75, z, 1.3, 0.09, 1.3, RED); rail(g, x + 0.92, y + 2.84, z, 0.58, BLACK);
    lantern(g, x + 0.92, y + 2.84, z, 0.34, 0.6, RED, 0x66ffb0);
    for (const k of [-0.3, 0.3]) g.pushM(new ctx.THREE.Matrix4().makeRotationZ(-Math.PI / 2).setPosition(x + 1.45, y + 1.9, z + k)).cyl(0, 0, 0, 0.05, 0.17, 0.4, 8, C.gold, null).pop(); // foghorns
    ctx.lights.push({ x: x + 0.92, y: y + 3.16, z, color: 0x39ff9a, mode: 'sweep', name: 'south' });
    lamps.pool(x + 0.9, z, 5, [90, 255, 170], 0.4);
  }
  // South Breakwater Inner Light, 1901: skeletal white iron
  {
    const x = 9.2, z = 25.8, y = 1.1, t = 5.6;
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      g.beam([x + a * 0.95, y, z + b * 0.95], [x + a * 0.36, y + t, z + b * 0.36], 0.1, WHITE);
      for (let i = 0; i < 4; i++) { const f = (k) => 0.95 - 0.59 * (k / 4), y0 = y + (t * i) / 4, y1 = y + (t * (i + 1)) / 4, p = f(i), q = f(i + 1); const [c, d] = [-b, a]; g.beam([x + a * p, y0, z + b * p], [x + c * q, y1, z + d * q], 0.035, WHITE); g.beam([x + c * p, y0, z + d * p], [x + a * q, y1, z + b * q], 0.035, WHITE); g.beam([x + a * q, y1, z + b * q], [x + c * q, y1, z + d * q], 0.05, WHITE); }
    }
    g.cyl(x, y, z, 0.3, 0.3, t, 12, WHITE); g.cyl(x, y + t, z, 0.72, 0.72, 0.07, 14, BLACK); rail(g, x, y + t + 0.07, z, 0.66, BLACK);
    g.cyl(x, y + t + 0.07, z, 0.44, 0.44, 0.4, 10, WHITE); lantern(g, x, y + t + 0.47, z, 0.36, 0.55, BLACK, 0xfff3d2);
    ctx.lights.push({ x, y: y + t + 0.8, z, color: 0xfff2cf, mode: 'flash', name: 'inner' });
  }
  // Pilothouse window on the lake: Lake Superior Maritime Visitor Center
  {
    const x = 1.6, z = 11.05, y = 1.06, TAN = S(0xb59a76);
    g.box(x, y, z, 6, 1.35, 2.1, TAN, C.tar); g.box(x, y + 1.35, z, 6.2, 0.14, 2.3, S(0x5a4334));
    facade(g, x - 3, y, z + 1.05, 1, 0, 6, 1, 1.3, { bay: 0.5, ww: 0.42, wh: 0.72, sill: 0.25, lit: 1 });
    facade(g, x + 3, y, z - 1.05, -1, 0, 6, 1, 1.3, { bay: 1, ww: 0.6, wh: 0.7, sill: 0.2, lit: 1 });
    g.box(x + 1.7, y + 1.49, z + 0.1, 2.3, 1.0, 1.7, TAN); wrap(g, x + 1.7, y + 1.55, z + 0.1, 2.3, 1.7, 1, 0.95, { bay: 0.36, ww: 0.31, wh: 0.5, sill: 0.3, margin: 0.1, lit: 1 });
    g.box(x + 1.7, y + 2.49, z + 0.1, 2.6, 0.1, 2.0, S(0x5a4334)); g.cyl(x + 1.2, y + 2.59, z, 0.05, 0.03, 1.8, 5, WHITE); g.beam([x + 0.8, y + 3.7, z], [x + 1.6, y + 3.7, z], 0.03, WHITE);
    signs.add('MARITIME VISITOR CENTER', x - 1.2, y + 1.16, z + 1.09, 0, 3, 0.24, { fg: '#fff', bg: '#5a4334' });
    // ship's propeller and a great iron anchor on the lawn
    const px = 7.4, pz = 11.2; g.box(px, 1.0, pz, 0.7, 0.35, 0.5, PC); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.4; g.ball(px + Math.cos(a) * 0.36, 1.95 + Math.sin(a) * 0.36, pz, 0.34, 0.34, 0.06, S(0xb08a3e, { r: 0.35, m: 0.7 }), 1); } g.ball(px, 1.95, pz, 0.15, 0.15, 0.16, S(0x9a7836, { r: 0.35, m: 0.7 }), 1); g.box(px, 1.3, pz, 0.12, 0.6, 0.12, BLACK);
    const ax = -11.4, az = 12; g.beam([ax, 1.05, az], [ax + 0.2, 2.25, az], 0.12, BLACK); g.beam([ax - 0.5, 1.35, az], [ax, 1.08, az], 0.12, BLACK); g.beam([ax + 0.5, 1.3, az], [ax, 1.08, az], 0.12, BLACK); g.beam([ax - 0.2, 2.1, az - 0.35], [ax + 0.5, 2.12, az + 0.35], 0.07, C.wood);
  }
}
function lantern(g, x, y, z, r, h, roof, glow) {
  g.cyl(x, y, z, r, r, h, 8, S(0xcfe3e6, { r: 0.1, m: 0.2, g: glow, t: 0.1, ns: 1 }), null, false);
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; g.box(x + Math.cos(a) * r, y, z + Math.sin(a) * r, 0.03, h, 0.03, roof); }
  g.cyl(x, y + h, z, r * 1.25, 0.05, r * 0.85, 10, roof, null); g.ball(x, y + h + r * 0.9, z, 0.07, 0.07, 0.07, roof, 0); g.box(x, y + h + r * 0.9, z, 0.02, 0.36, 0.02, roof);
}
function rail(g, x, y, z, r, s) {
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, b = ((i + 1) / 12) * Math.PI * 2, p = [x + Math.cos(a) * r, y + 0.24, z + Math.sin(a) * r], q = [x + Math.cos(b) * r, y + 0.24, z + Math.sin(b) * r]; g.beam(p, q, 0.022, s); g.beam([p[0], y, p[2]], p, 0.018, s); }
}
