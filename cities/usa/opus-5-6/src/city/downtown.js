import * as THREE from 'three';
import { S, Geo } from '../core/geo.js';
import { zOf, H, AVES } from '../core/layout.js';
import { C, win, SHOP, wrap, facade, block, cornice, roofJunk, ground, lampPost, bench, house, flag, parkedCar } from './kit.js';
import { cityMaterial } from '../core/materials.js';
const { PI, cos, sin } = Math;

export function buildDowntown(ctx) {
  const g = ctx.g.downtown, { r, signs, lamps } = ctx;
  const B = (o) => block(g, r, { ...o, z: zOf(o.x, o.v) });
  const north = 15.6, south = 8.05;

  // ---- The Depot: chateau towers over the tracks ----
  {
    const x = -33.5, z = zOf(x, 8.0), YB = S(0xc8a566), RS = S(0x8a5a40), RF = S(0x5a3f3a), y = 1.0;
    g.box(x, y - 0.4, z, 8.2, 3.6, 2.7, YB, RF); g.box(x, y - 0.4, z, 8.3, 0.9, 2.8, RS);
    wrap(g, x, y + 0.5, z, 8.2, 2.7, 3, 0.9, { bay: 0.62, ww: 0.3, wh: 0.52, trim: S(0xe7d3a2), lintel: true });
    g.hip(x, y + 3.2, z, 8.2, 1.7, 2.7, RF, 6.2, 0.25, 0.14);
    for (const k of [-2.6, 0, 2.6]) for (const f of [1, -1]) { g.push(x + k, y + 3.2, z + f * 1.05, f > 0 ? 0 : PI); g.box(0, 0, 0, 0.8, 0.5, 0.6, YB); g.gable(0, 0.5, 0, 0.8, 0.6, 0.6, RF, 'z', YB, 0.06); g.quad([-0.15, 0.1, 0.31], [0.15, 0.1, 0.31], [0.15, 0.5, 0.31], [-0.15, 0.5, 0.31], win(1)); g.pop(); }
    for (const k of [-1.35, 1.35]) { const tx = x + k, tz = z + 1.35; g.cyl(tx, y - 0.4, tz, 0.72, 0.72, 4.5, 14, YB); g.cyl(tx, y + 4.1, tz, 0.84, 0.84, 0.12, 14, RS); g.cyl(tx, y + 4.22, tz, 0.86, 0.02, 2.0, 14, RF, null); g.box(tx, y + 6.2, tz, 0.03, 0.5, 0.03, C.iron); for (let f = 0; f < 4; f++) for (let i = 0; i < 5; i++) { const a = (i / 4) * PI; const c = cos(a), s = sin(a), X = tx + c * 0.735, Z = tz + s * 0.735, t = 0.11; g.quad([X + s * t, y + 0.6 + f * 0.9, Z - c * t], [X - s * t, y + 0.6 + f * 0.9, Z + c * t], [X - s * t, y + 1.1 + f * 0.9, Z + c * t], [X + s * t, y + 1.1 + f * 0.9, Z - c * t], win(0.9)); } }
    signs.add('DULUTH', x, y + 3.02, z + 1.38, 0, 1.7, 0.32, { fg: '#fff6da', bg: '#5a3f3a' });
    // train shed platforms
    for (const v of [3.7]) { const pz = zOf(x, v); g.box(x + 2, 1.0, pz, 13, 0.16, 0.8, C.conc); for (let i = 0; i < 7; i++) g.box(x - 4 + i * 2, 1.16, pz, 0.07, 1.15, 0.07, C.iron); g.box(x + 2, 2.3, pz, 13.2, 0.07, 1.5, S(0x4a5c58)); g.box(x + 2, 2.37, pz, 13, 0.08, 0.5, S(0x5c706b)); for (let i = 0; i < 6; i++) g.box(x - 3 + i * 2, 2.24, pz, 0.3, 0.05, 0.1, S(0xffeecb, { g: 0xffdba0, t: 0.1, ns: 1 })); lamps.pool(x, pz, 4, [255, 205, 140], 0.4); lamps.pool(x + 5, pz, 4, [255, 205, 140], 0.4); }
  }
  // ---- Public Library: Gunnar Birkerts' ore boat, aground on Superior Street ----
  {
    const x = -22.4, z = zOf(x, 8.15), y = 1.4, HULL = S(0x6d5147, { r: 0.4, m: 0.45 }), DK = S(0x9fa6a6, { r: 0.4, m: 0.4 });
    const hull = (e, w) => [[x - 4.4 + e, z - w], [x + 3.1 - e, z - w], [x + 4.5 - e, z], [x + 3.1 - e, z + w], [x - 4.4 + e, z + w]];
    g.box(x - 0.4, 0.4, z, 6.2, 2.1, 1.9, S(0x4b5458, { r: 0.3, m: 0.3 }), C.conc); facade(g, x - 3.4, 1.2, z + 0.95, 1, 0, 6, 1, 1.1, { bay: 0.45, ww: 0.4, wh: 0.75, sill: 0.1, lit: 1 });
    g.prism(hull(0, 1.45), y + 1.1, 1.35, HULL, DK); g.prism(hull(0.05, 1.48), y + 1.55, 0.22, S(0x2d3a42, { r: 0.12, m: 0.3, g: 0xffe2b0, t: 0.25, ns: 1 }), null);
    g.prism(hull(0.5, 1.2), y + 2.45, 0.85, HULL, DK); g.prism(hull(0.48, 1.22), y + 2.72, 0.2, S(0x2d3a42, { r: 0.12, m: 0.3, g: 0xffe2b0, t: 0.35, ns: 1 }), null);
    for (let i = 0; i < 5; i++) g.box(x - 3 + i * 1.2, y + 3.3, z, 0.6, 0.2, 1.1, DK);
    signs.add('PUBLIC LIBRARY', x - 0.8, y + 1.32, z + 1.47, 0, 2.6, 0.24, { fg: '#e9e2d2', ppu: 120 });
  }
  // ---- south side of Superior Street ----
  B({ x: -47.2, v: south, w: 3.2, d: 3, floors: 3, wall: C.brickDk, face: 'up', shop: true }); B({ x: -43.2, v: south, w: 3.6, d: 3, floors: 2, wall: C.brickLt, face: 'up', shop: true });
  B({ x: -13.4, v: south, w: 3.4, d: 3.1, floors: 5, wall: C.brownstone, face: 'up', shop: true, win: { lintel: true, trim: S(0xcaa98a) } });
  B({ x: -9.6, v: south, w: 3.4, d: 3, floors: 3, wall: C.cream, face: 'up', shop: true });
  B({ x: -2.6, v: south, w: 3, d: 3.1, floors: 4, wall: C.brick, face: 'up', shop: true, win: { lintel: true } }); B({ x: 0.45, v: south, w: 2.7, d: 3, floors: 3, wall: S(0xa88a6a), face: 'up', shop: true });
  B({ x: 8.2, v: south, w: 2.7, d: 3, floors: 3, wall: C.brickDk, face: 'up', shop: true }); B({ x: 11.1, v: south, w: 2.8, d: 3, floors: 4, wall: C.tan, face: 'up', shop: true, win: { lintel: true } }); B({ x: 13.6, v: south, w: 1.9, d: 3, floors: 2, wall: C.brick, face: 'up', shop: true });

  // ---- north side ----
  B({ x: -47, v: north, w: 3.4, d: 3.6, floors: 3, wall: C.brick, shop: true, win: { lintel: true } }); B({ x: -43.1, v: north, w: 3.4, d: 3.4, floors: 4, wall: S(0xb08c64), shop: true });
  B({ x: -36, v: north, w: 2.8, d: 3.6, floors: 5, wall: C.limestone, shop: true }); B({ x: -32.4, v: north, w: 3.4, d: 3.4, floors: 3, wall: C.brownstone, shop: true, win: { lintel: true } });
  // The Radisson: a poured-concrete cylinder with a restaurant that turns
  {
    const x = -23.9, z = zOf(x, north), y = H(x, z + 1.6), R = 1.85, fl = 13, fh = 0.62;
    g.box(x + 0.7, y - 1.2, z + 0.1, 5.8, 2.1, 3.9, S(0xc9c0ae), C.tar); facade(g, x - 2.2, y, z + 2.05, 1, 0, 5.8, 1, 0.9, { bay: 0.7, ww: 0.6, wh: 0.6, lit: 1 });
    g.cyl(x, y + 0.9, z, R, R, fl * fh, 40, S(0xd2c9b8), null);
    for (let f = 0; f < fl; f++) for (let i = 0; i < 26; i++) { const a = (i / 26) * PI * 2, c = cos(a), s = sin(a), X = x + c * (R + 0.012), Z = z + s * (R + 0.012), t = 0.15, y0 = y + 1.06 + f * fh; g.quad([X + s * t, y0, Z - c * t], [X - s * t, y0, Z + c * t], [X - s * t, y0 + 0.36, Z + c * t], [X + s * t, y0 + 0.36, Z - c * t], win(0.62)); }
    for (let i = 0; i < 26; i++) { const a = ((i + 0.5) / 26) * PI * 2; g.box(x + cos(a) * (R + 0.03), y + 0.9, z + sin(a) * (R + 0.03), 0.06, fl * fh, 0.06, S(0xe2dacb)); }
    const top = y + 0.9 + fl * fh, q = new Geo(4000);
    q.cyl(0, 0, 0, R * 1.02, R * 1.22, 0.3, 40, S(0xbdb4a3), null); q.cyl(0, 0.3, 0, R * 1.22, R * 1.22, 0.62, 40, S(0x2c3c47, { r: 0.12, m: 0.3, g: 0xffcf8a, t: 0.12, ns: 1 }), null);
    for (let i = 0; i < 20; i++) { const a = (i / 20) * PI * 2; q.box(cos(a) * R * 1.225, 0.3, sin(a) * R * 1.225, 0.07, 0.62, 0.07, S(0xd9d0bf)); }
    q.cyl(0, 0.92, 0, R * 1.26, R * 1.26, 0.22, 40, S(0xcfc6b4)); q.cyl(0.3, 1.14, 0, 0.7, 0.7, 0.5, 16, C.conc);
    const m = new THREE.Mesh(q.build(), ctx.mats.city); m.position.set(x, top, z); m.castShadow = m.receiveShadow = true; ctx.scene.add(m); ctx.anim.push((t) => { m.rotation.y = t * 0.035; });
    ctx.pick('radisson', x, y + 5, z, 2.4, 5);
  }
  B({ x: -19.9, v: north, w: 2.3, d: 3.6, floors: 5, wall: C.brickLt, shop: true, win: { lintel: true } });
  // Alworth Building: Burnham's sixteen-story sliver
  {
    const x = -14.3, o = B({ x, v: north, w: 2.7, d: 3, floors: 14, fh: 0.66, wall: S(0xe6dfce), trim: S(0xf3eddf), shop: true, win: { bay: 0.44, ww: 0.26, wh: 0.44, lintel: false }, cornice: 0.2 }), z = zOf(x, north);
    for (let i = 0; i < 6; i++) g.box(x - 1.15 + i * 0.46, o.top - 1.9, z + 1.52, 0.08, 1.6, 0.05, S(0xf3eddf));
    signs.add('ALWORTH', x, o.y0 + 0.76, z + 1.54, 0, 1.2, 0.17, { fg: '#4a3b28' });
  }
  B({ x: -11.2, v: north, w: 2.9, d: 3.4, floors: 9, wall: C.tan, shop: true, win: { bay: 0.5 }, cornice: 0.16 }); B({ x: -8.6, v: north, w: 1.6, d: 3.2, floors: 4, wall: C.brick, shop: true });
  // Medical Arts: stepped Art Deco
  {
    const x = -2.6, z = zOf(x, north), y = H(x, z + 1.7), L = S(0xd8cdb6);
    g.box(x, y - 0.2, z, 3.9, 4.6, 3.4, L, C.tar); wrap(g, x, y + 0.9, z, 3.9, 3.4, 5, 0.66, { bay: 0.46, ww: 0.24, wh: 0.46 }); g.box(x, y + 4.4, z, 3.1, 3.0, 2.7, L, C.tar); wrap(g, x, y + 4.5, z, 3.1, 2.7, 4, 0.66, { bay: 0.46, ww: 0.24, wh: 0.46 });
    g.box(x, y + 7.4, z, 1.9, 0.9, 1.7, L, C.copper); g.hip(x, y + 8.3, z, 1.5, 0.5, 1.3, C.copper, 0.5, 0.4, 0);
    for (let i = 0; i < 9; i++) g.box(x - 1.84 + i * 0.46, y + 0.9, z + 1.72, 0.09, 3.65, 0.06, S(0xe6ddca)); for (let i = 0; i < 7; i++) g.box(x - 1.38 + i * 0.46, y + 4.5, z + 1.37, 0.09, 3.0, 0.06, S(0xe6ddca));
    facade(g, x - 1.9, y, z + 1.7, 1, 0, 3.8, 1, 0.9, { bay: 0.9, ww: 0.75, wh: 0.55, lit: 1 });
  }
  B({ x: 1.35, v: north, w: 3.1, d: 3.5, floors: 6, wall: S(0x9c958a), shop: true, win: { bay: 0.5, ww: 0.42, wh: 0.4 } });
  // NorShor Theatre and its blade
  {
    const x = 8.4, z = zOf(x, north), y = H(x, z + 1.7), L = S(0xcdb491);
    g.box(x, y - 0.3, z, 3.0, 3.4, 3.5, L, C.tar); g.box(x, y + 3.0, z + 1.6, 3.0, 0.5, 0.3, L); wrap(g, x, y + 1.5, z, 3.0, 3.5, 2, 0.7, { bay: 0.6 }, 'fr');
    g.box(x, y + 0.86, z + 2.05, 2.5, 0.42, 0.95, S(0x7c1f2b)); g.box(x, y + 0.82, z + 2.05, 2.4, 0.04, 0.85, S(0xfff0cc, { g: 0xffe2a0, t: 0.08, ns: 1 }), undefined, true);
    signs.add('SMELT: THE MUSICAL', x, y + 1.07, z + 2.54, 0, 2.3, 0.34, { bg: '#fff4d8', fg: '#7c1f2b', neon: 1 });
    g.box(x + 1.0, y + 1.4, z + 2.05, 0.24, 2.9, 0.6, S(0x7c1f2b)); for (const k of [-1, 1]) signs.add(null, x + 1.0 + k * 0.13, y + 2.85, z + 2.05, k * PI / 2, 0.56, 2.8, { neon: 1, draw: (c, w, h) => { c.fillStyle = '#7c1f2b'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffd36b'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `900 ${w * 0.62}px "Big Shoulders Display"`; [...'NORSHOR'].forEach((l, i) => c.fillText(l, w / 2, h * (0.09 + i * 0.137))); c.strokeStyle = '#ff9e5a'; c.lineWidth = 5; c.strokeRect(5, 5, w - 10, h - 10); } });
    lamps.pool(x, z + 2.3, 3.4, [255, 190, 110], 0.8); ctx.pick('norshor', x, y + 2, z + 1, 1.8, 2.6);
  }
  // Hotel Duluth, and the bear
  {
    const x = 12.4, z = zOf(x, north), y = H(x, z + 1.8), T = S(0xb98d66), Q = S(0xe2d5bb);
    g.box(x, y - 1.2, z, 4.6, 3.2, 3.7, Q, C.tar); for (const k of [-1.55, 1.55]) { g.box(x + k, y + 2.0, z, 1.5, 6.0, 3.5, T, C.tar); wrap(g, x + k, y + 2.1, z, 1.5, 3.5, 8, 0.7, { bay: 0.48, ww: 0.24, wh: 0.42, trim: Q, lintel: true }); cornice(g, x + k, y + 8.0, z, 1.5, 3.5, Q, 0.12); }
    g.box(x, y + 2.0, z - 0.8, 1.8, 6.0, 1.9, T, C.tar); wrap(g, x, y + 2.1, z - 0.8, 1.7, 1.9, 8, 0.7, { bay: 0.48, ww: 0.24, wh: 0.42, trim: Q }, 'fb'); cornice(g, x, y + 2.0, z, 4.6, 3.7, Q, 0.1);
    for (let i = 0; i < 5; i++) { const cx = x - 1.84 + i * 0.92; if (i === 0) continue; g.box(cx, y + 0.15, z + 1.86, 0.62, 1.35, 0.02, SHOP(0.12)); g.ball(cx, y + 1.5, z + 1.85, 0.31, 0.26, 0.03, SHOP(0.12), 1); }
    g.box(x - 1.84, y + 0.15, z + 1.86, 0.62, 1.35, 0.02, S(0x120f0d)); // the famous broken window
    for (const [a, b, c] of [[-0.31, 0, 0.5], [0.31, 0, 0.4], [-0.31, 1.35, -0.4], [0.31, 1.35, -0.55]]) g.tri([x - 1.84 + a, y + 0.15 + b, z + 1.885], [x - 1.84 + a * 0.2, y + 0.15 + b, z + 1.885], [x - 1.84 + a, y + 0.15 + b + c, z + 1.885], S(0x9fc0cc, { r: 0.05, m: 0.4 }));
    for (let i = 0; i < 8; i++) g.box(x - 1.9 + i * 0.54, y + 8.2, z + 1.4, 0.04, 1.1, 0.04, C.iron); g.beam([x - 1.9, y + 8.4, z + 1.4], [x + 1.9, y + 8.4, z + 1.4], 0.04, C.iron); g.beam([x - 1.9, y + 9.2, z + 1.4], [x + 1.9, y + 9.2, z + 1.4], 0.04, C.iron);
    signs.add('HOTEL DULUTH', x, y + 9.0, z + 1.46, 0, 4.2, 0.95, { fg: '#ff5a3c', weight: 900, neon: 1 }); signs.add('HOTEL DULUTH', x, y + 9.0, z + 1.36, PI, 4.2, 0.95, { fg: '#ff5a3c', weight: 900, neon: 1 });
    lamps.pool(x, z + 2.2, 4, [255, 200, 130], 0.6);
    ctx.bear = { x: x - 1.84, y: y + 0.15, z: z + 1.9 }; ctx.pick('bear', x - 1.84, y + 0.9, z + 2.1, 0.7, 1.0); ctx.pick('hotel', x, y + 5, z, 2.4, 4.4);
  }
  // St. Mary's: the new glass sail on the skyline
  {
    const x = 21.6, z = zOf(x, 15.4), y = H(x, z + 1.8), n = 14, out = [], GL = S(0x5f8ba0, { r: 0.1, m: 0.6, ns: 1 });
    const W = 7, dep = 2.4, hgt = 9.4, fl = 15; g.box(x, y - 1.4, z, 7.4, 2.7, 4.1, S(0xd9d6cd), C.conc); facade(g, x - 3.7, y + 0.1, z + 2.05, 1, 0, 7.4, 1, 1.1, { bay: 0.5, ww: 0.46, wh: 0.8, sill: 0.1, lit: 1 });
    const f = (i) => { const t = i / n * 2 - 1; return [x + t * W / 2, z + 0.4 + (1 - t * t) * 0.95]; };
    for (let k = 0; k < fl; k++) for (let i = 0; i < n; i++) { const [a, b] = f(i), [c, d] = f(i + 1), y0 = y + 1.3 + k * hgt / fl, y1 = y0 + hgt / fl; g.quad([a, y0, b], [c, y0, d], [c, y1 - 0.07, d], [a, y1 - 0.07, b], ((i * 7 + k * 3) % 11 < 7 ? GL : win(0.75))); g.quad([a, y1 - 0.07, b], [c, y1 - 0.07, d], [c, y1, d], [a, y1, b], S(0xdfe6e6, { r: 0.4 })); }
    for (let i = 0; i <= n; i++) { const q = f(i); out.push([x + (q[0] - x) * 0.985, q[1] - 0.08]); } out.push([x + W / 2, z - 1.1], [x - W / 2, z - 1.1]); g.prism(out, y + 1.3, hgt, S(0xcfd8da, { r: 0.4, m: 0.2 }), S(0xb7bdbd)); facade(g, x + W / 2, y + 1.4, z - 1.12, -1, 0, W, fl, hgt / fl, { bay: 0.6, ww: 0.44, wh: 0.3 });
    g.box(x, y + 1.3 + hgt, z - 0.3, 3, 0.7, 1, S(0xc4cbcc)); signs.add('+', x + 2.6, y + hgt + 0.7, z + 1.0, 0.25, 0.7, 0.7, { fg: '#ffffff', neon: 1 });
  }

  // ---- Civic Center: courthouse, city hall, federal building ----
  {
    const cx = -33.5, base = zOf(cx, 23.4), GR = S(0xd6cfbf);
    const temple = (x, z, ry, w, d, h, col) => { const gr = ground(x, z, 3, 3), y = Math.max(gr.lo + 0.15, H(cx, base + 1.6)); g.push(x, 0, z, ry); g.box(0, gr.lo - 0.4, 0, w + 0.2, y - gr.lo + 0.55, d + 0.2, S(0xb5ae9f)); g.box(0, y + 0.15, 0, w, h, d, GR, C.tar); wrap(g, 0, y + 0.3, 0, w, d, Math.round(h / 0.75), 0.75, { bay: 0.52, ww: 0.25, wh: 0.46, trim: S(0xeae4d6) }); for (let i = 0; i < col; i++) g.cyl(-w * 0.32 + (i * w * 0.64) / (col - 1), y + 0.75, d / 2 + 0.16, 0.08, 0.07, h - 0.95, 8, S(0xebe5d8)); g.box(0, y + h - 0.2, d / 2 + 0.14, w * 0.74, 0.22, 0.36, S(0xeae4d6)); g.box(0, y + 0.15, d / 2 + 0.2, w * 0.74, 0.6, 0.4, GR); cornice(g, 0, y + h + 0.15, 0, w, d, S(0xeae4d6), 0.14); g.pop(); return y; };
    temple(cx, zOf(cx, 24.7), 0, 4.6, 1.9, 3.1, 8); temple(-37, zOf(cx, 23.1), PI / 2, 3, 1.6, 2.5, 6); temple(-30, zOf(cx, 23.1), -PI / 2, 3, 1.6, 2.5, 6);
    const fz = base + 1.2, fy = H(cx, fz); g.cyl(cx, fy, fz, 0.8, 0.8, 0.2, 18, GR, S(0x5a8f9c, { r: 0.1 })); g.cyl(cx, fy, fz, 0.1, 0.1, 0.8, 8, GR); g.cyl(cx, fy + 0.6, fz, 0.06, 0.34, 0.1, 12, GR, S(0x5a8f9c, { r: 0.1 }));
    g.cyl(cx + 1.4, fy, fz + 0.3, 0.03, 0.02, 2.6, 5, C.steel); flag(ctx.flags, cx + 1.4, fy + 2.5, fz + 0.3, 'us');
  }
  // ---- Old Central High School: 1892 brownstone and a clock you can read from the lake ----
  {
    const x = -0.6, v = 23.3, z = zOf(x, v), gr = ground(x, z, 8, 3), y = H(x, z + 1.7), B1 = S(0x8d5440), B2 = S(0x75422f), RF = S(0x4c4a4d), T = S(0xb27d62);
    g.box(x, gr.lo - 0.5, z, 8.2, y - gr.lo + 3.7, 3.0, B1, RF); g.box(x, gr.lo - 0.5, z, 8.35, y - gr.lo + 1.1, 3.15, B2); wrap(g, x, y + 0.75, z, 8.2, 3.0, 3, 0.8, { bay: 0.56, ww: 0.28, wh: 0.5, trim: T, lintel: true });
    g.hip(x, y + 3.2, z, 8.2, 1.5, 3.0, RF, 6.4, 0.3, 0.12);
    for (const k of [-3.1, 3.1]) { g.box(x + k, y, z + 1.2, 1.7, 3.6, 1.3, B1); wrap(g, x + k, y + 0.8, z + 1.2, 1.7, 1.3, 3, 0.8, { bay: 0.5, ww: 0.26, wh: 0.5, trim: T, lintel: true }, 'frl'); g.gable(x + k, y + 3.6, z + 1.2, 1.7, 1.1, 1.3, RF, 'z', B1, 0.08); }
    const tz = z + 1.0, tw = 1.7; g.box(x, y - 0.4, tz, tw, 7.0, tw, B1); g.box(x, y - 0.4, tz, tw + 0.16, 1.2, tw + 0.16, B2);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { g.cyl(x + sx * tw / 2, y + 0.8, tz + sz * tw / 2, 0.17, 0.17, 6.4, 8, B2); g.cyl(x + sx * tw / 2, y + 7.2, tz + sz * tw / 2, 0.22, 0, 0.9, 8, RF, null); }
    wrap(g, x, y + 1.0, tz, tw, tw, 5, 0.86, { bay: 0.6, ww: 0.2, wh: 0.55, trim: T }); g.box(x, y + 5.0, tz, tw + 0.14, 0.12, tw + 0.14, T); g.box(x, y + 6.55, tz, tw + 0.26, 0.16, tw + 0.26, T);
    g.hip(x, y + 6.7, tz, tw, 2.7, tw, RF, 0, 0, 0.1); g.box(x, y + 9.3, tz, 0.04, 0.6, 0.04, C.gold);
    ctx.clocks = [0, PI / 2, PI, -PI / 2].map((a) => ({ x: x + sin(a) * (tw / 2 + 0.03), y: y + 5.85, z: tz + cos(a) * (tw / 2 + 0.03), ry: a, r: 0.6 }));
    ctx.pick('central', x, y + 4.5, z + 0.5, 3.6, 5); lamps.pool(x, z + 2.6, 4, [255, 200, 130], 0.4);
  }
  // Sacred Heart Music Center
  church(ctx, g, -25, 23.2, 0, { wall: S(0x8a4a3a), roof: S(0x4c4e50), w: 2.1, d: 3.6, h: 2.1, tower: 4.4, spire: 2.6, trim: S(0xc9a98c) });
  church(ctx, g, 58.2, 23.2, 0, { wall: S(0xe9e4d6), roof: S(0x5b4a44), w: 1.6, d: 3, h: 1.6, tower: 2.9, spire: 2.4, trim: C.white });

  // ---- First Street and up: brick walk-ups and small apartments ----
  const rows = [[-20.3, 3.4, 3, C.brick], [-13.2, 3, 3, C.brickLt], [-9.4, 3, 4, S(0xc2a37c)], [9.2, 3.2, 4, C.brickDk], [13, 3, 3, C.cream], [18.8, 2.8, 3, C.brick], [22.4, 3.4, 5, S(0xbfb6a4)]];
  for (const [x, w, fl, wall] of rows) B({ x, v: 23.3, w, d: 3.3, floors: fl, wall, shop: r.chance(0.5), win: { lintel: r.chance(0.5) } });

  // ---- Fitger's: lakeside brewery, 1885 ----
  {
    const x = 21.6, z = zOf(x, 8.2), y = 1.0, BS = S(0x9b8267), BR = S(0x8d4635), RF = S(0x55575a);
    const part = (cx, w, h, wall, d = 2.9) => { g.box(cx, y - 0.4, z, w, h + 0.4, d, wall, RF); wrap(g, cx, y + 0.1, z, w, d, Math.floor(h / 0.78), 0.78, { bay: 0.56, ww: 0.28, wh: 0.46, trim: S(0xcdb99a), lintel: true }); cornice(g, cx, y + h, z, w, d, S(0xb59f82), 0.08); };
    part(18.6, 1.9, 3.3, BS); part(20.8, 2.5, 4.4, BR, 3.1); part(23.4, 2.7, 3.6, BS); part(25.2, 1.0, 2.6, BR);
    g.hip(18.6, y + 3.3, z, 1.9, 0.9, 2.9, RF, 0.6, 1.2, 0.1); g.box(20.8, y + 4.4, z, 1.1, 0.9, 1.2, BR); g.hip(20.8, y + 5.3, z, 1.1, 0.6, 1.2, RF, 0.2, 0.2, 0.1);
    const cy = z + 0.4, cxx = 22.35; g.cyl(cxx, y + 3, cy, 0.42, 0.27, 7.2, 16, S(0x9c4a37)); g.cyl(cxx, y + 10.1, cy, 0.34, 0.34, 0.2, 16, S(0x6e3226));
    // name painted down the stack, one letter at a time
    [..."FITGER'S"].forEach((l, i) => signs.add(l, cxx, y + 9.4 - i * 0.62, cy + 0.36 + i * 0.013, 0, 0.42, 0.56, { fg: '#f6efe0', weight: 900, fill: 1.05 })); [..."FITGER'S"].forEach((l, i) => signs.add(l, cxx + 0.36 + i * 0.013, y + 9.4 - i * 0.62, cy, PI / 2, 0.42, 0.56, { fg: '#f6efe0', weight: 900, fill: 1.05 }));
    signs.add('FITGER BREWING CO.', 20.8, y + 4.0, z + 1.58, 0, 2.3, 0.32, { fg: '#f3e6c8', bg: '#5a2a20', neon: 0.6 });
    ctx.smoke.push({ x: cxx, y: y + 10.4, z: cy, k: 1.0 }); ctx.pick('fitgers', 21.8, y + 3.5, z, 3.6, 6);
    g.box(21.8, 1.0, z + 2.05, 7.2, 0.3, 1.1, C.wood); for (let i = 0; i < 5; i++) umbrella(g, 19 + i * 1.35, 1.3, z + 2.05, r.pick([0xb7312b, 0x2f6b4d, 0xe7b53a])); lamps.pool(21.8, z + 2, 5, [255, 190, 110], 0.5);
  }
}

export function umbrella(g, x, y, z, col) { g.cyl(x, y, z, 0.02, 0.02, 0.62, 4, C.wood, null); g.cyl(x, y + 0.52, z, 0.42, 0.02, 0.2, 8, S(col), null, false); g.cyl(x, y, z, 0.14, 0.14, 0.22, 8, C.white); }

export function church(ctx, g, x, v, ry, o) {
  const z = zOf(x, v), gr = ground(x, z, o.w, o.d), y = H(x, z + o.d / 2);
  g.push(x, 0, z, ry); const { w, d, h, wall, roof, trim } = o;
  g.box(0, gr.lo - 0.5, 0, w, y - gr.lo + 0.5 + h, d, wall); g.gable(0, y + h, 0, w, w * 0.62, d, roof, 'z', wall, 0.1);
  wrap(g, 0, y + 0.3, 0, w, d, 1, h, { bay: 0.62, ww: 0.24, wh: 1.0, sill: 0.1, trim, lit: 0.9 }, 'rl');
  const tx = o.side ? w * 0.42 : 0, tz = d / 2 + 0.25; g.box(tx, y - 0.4, tz, 0.95, o.tower + 0.4, 0.95, wall); wrap(g, tx, y + o.tower - 1.1, tz, 0.95, 0.95, 1, 0.9, { bay: 0.7, ww: 0.26, wh: 0.6, trim }); g.box(tx, y + o.tower, tz, 1.08, 0.1, 1.08, trim); g.hip(tx, y + o.tower + 0.1, tz, 0.95, o.spire, 0.95, roof, 0, 0, 0.03);
  g.box(tx, y + o.tower + o.spire, tz, 0.04, 0.5, 0.04, C.gold); g.box(tx, y + o.tower + o.spire + 0.28, tz, 0.22, 0.04, 0.04, C.gold); g.box(tx, y, tz + 0.49, 0.36, 0.7, 0.02, S(0x5a2f24)); g.cyl(tx, y + 1.45, tz + 0.48, 0.2, 0.2, 0.02, 10, trim); g.pop();
}
