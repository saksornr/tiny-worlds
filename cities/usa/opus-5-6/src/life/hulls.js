import { S } from '../core/geo.js';
import { C, win, BULB } from '../city/kit.js';

const RED = 0x7a2f28, GL = () => win(0.95);
export const SHIPS = {
  thousand: { L: 24, B: 3.3, F: 1.75, hull: 0x7b3329, stripe: null, house: 'aft', boom: true, hatches: 34, name: 'NOKOMIS STAR' },
  classic: { L: 19, B: 2.7, F: 1.6, hull: 0x87302a, stripe: 0xf0e8d8, house: 'both', boom: true, hatches: 17, name: 'ARROWHEAD MINER' },
  saltie: { L: 17.5, B: 2.8, F: 1.75, hull: 0x1f4d78, stripe: 0xf2f0ea, house: 'aft', cranes: 3, hatches: 5, name: 'BALTIC HERON' },
  irvin: { L: 13, B: 2.3, F: 1.35, hull: 0xa3362a, stripe: 0xf0e8d8, house: 'both', hatches: 12, name: '' },
  moored: { L: 17, B: 2.5, F: 1.5, hull: 0x32363a, stripe: 0xf0e8d8, house: 'both', boom: true, hatches: 15, name: 'IRON RANGER', open: true },
};

function plan(L, w, bowK, sternK, e = 0) {
  const p = [], h = L / 2, n = 8;
  for (let i = 0; i <= n; i++) { const t = i / n; p.push([h - bowK * Math.pow(t, 1.45) - e, -w * (1 - Math.pow(1 - t, 2.1))]); }
  const q = p.map(([x, z]) => [x, z]);                             // starboard bow curve, stem -> shoulder
  const st = [[-h + sternK + e, -w], [-h + sternK * 0.35 + e, -w * 0.86], [-h + e, -w * 0.55]];
  const side = [...q, ...st];
  return [...side, ...side.slice().reverse().filter(([, z]) => z < -1e-6).map(([x, z]) => [x, -z])];
}

/** Lofted ship, bow toward +x, waterline at y = 0. */
export function hullGeo(g, kind) {
  const o = SHIPS[kind], { L, B, F } = o, w = B / 2, h = L / 2;
  const HULL = S(o.hull, { r: 0.55, m: 0.12, ns: 1 }), BOOT = S(RED, { r: 0.7, ns: 1 }), DECK = S(0x7a4036, { r: 0.85 }), WHITE = S(0xf3efe6, { r: 0.6 });
  g.prism(plan(L, w, B * 0.72, B * 0.5, 0.12), -1.2, 1.32, BOOT, null, 0);
  g.prism(plan(L, w, B * 0.7, B * 0.45), 0.1, F - 0.1, HULL, DECK, 0);
  if (o.stripe) g.prism(plan(L + 0.03, w + 0.015, B * 0.7, B * 0.45), F - 0.2, 0.09, S(o.stripe, { ns: 1 }), null, 0);
  // bulwark at the bow, rails along the deck
  const bow = plan(L, w, B * 0.7, B * 0.45).filter(([x]) => x > h - B * 0.72); for (const s of [1, -1]) { const pts = bow.filter(([, z]) => z * s >= -1e-6).sort((a, b) => a[0] - b[0]); for (let i = 0; i < pts.length - 1; i++) { const [a, b] = pts[i], [c, d] = pts[i + 1]; g.quad([a, F, b], [c, F, d], [c, F + 0.34, d], [a, F + 0.34, b], HULL); } }
  for (const s of [1, -1]) { g.box(0, F + 0.2, s * (w - 0.03), L * 0.86, 0.02, 0.02, WHITE); for (let x = -h * 0.84; x < h * 0.84; x += 0.7) g.box(x, F, s * (w - 0.03), 0.02, 0.2, 0.02, WHITE); }
  const both = o.house === 'both', x0 = -h + (both ? B * 1.75 : B * 1.65), x1 = h - (both ? B * 1.15 : B * 0.75);
  // hatches
  const step = (x1 - x0) / o.hatches; for (let i = 0; i < o.hatches; i++) { const x = x0 + (i + 0.5) * step; g.box(x, F, 0, step * 0.72, 0.14, B * 0.66, o.open && i > 3 && i < 9 ? S(0x4a3a34) : S(0x8c4f40, { r: 0.8 })); if (o.open && i > 3 && i < 9) g.ball(x, F + 0.08, 0, step * 0.32, 0.16, B * 0.28, S(0x5a4038), 1); }
  // aft accommodation block
  const ax = -h + B * 0.85, aw = B * 1.15;
  if (kind === 'thousand') {
    g.box(ax, F, 0, aw, 0.75, B * 0.94, WHITE); g.box(ax + 0.1, F + 0.75, 0, aw * 0.85, 0.7, B * 0.9, WHITE); g.box(ax + 0.3, F + 1.45, 0, aw * 0.62, 0.7, B * 0.84, WHITE); g.box(ax + 0.45, F + 2.15, 0, aw * 0.45, 0.62, B * 0.78, WHITE); g.box(ax + 0.62, F + 2.77, 0, aw * 0.36, 0.6, B * 1.0, WHITE);
    ports(g, ax + aw / 2, F, B * 0.94, aw, ax, 1, 0.75); ports(g, ax + 0.1 + aw * 0.425, F + 0.75, B * 0.9, aw * 0.85, ax + 0.1, 1, 0.7); ports(g, ax + 0.3 + aw * 0.31, F + 1.45, B * 0.84, aw * 0.62, ax + 0.3, 1, 0.7); bridgeGlass(g, ax + 0.62 + aw * 0.18, F + 2.95, B * 1.0, aw * 0.36, ax + 0.62);
    g.box(ax - 0.9, F + 1.45, 0, 0.95, 1.9, 1.2, S(0x2c3033)); g.box(ax - 0.9, F + 2.5, 0, 0.98, 0.4, 1.23, S(0xd8893a)); mast(g, ax + 0.6, F + 3.37, 1.0);
  } else {
    g.box(ax, F, 0, aw, 0.72, B * 0.9, WHITE); g.box(ax, F + 0.72, 0, aw * 0.72, 0.6, B * 0.72, WHITE); ports(g, ax + aw / 2, F, B * 0.9, aw, ax, 1, 0.72); ports(g, ax + aw * 0.36, F + 0.72, B * 0.72, aw * 0.72, ax, 1, 0.6);
    if (!both) { g.box(ax + 0.2, F + 1.32, 0, aw * 0.5, 0.6, B * 0.7, WHITE); g.box(ax + 0.3, F + 1.92, 0, aw * 0.42, 0.55, B * 1.02, WHITE); ports(g, ax + 0.2 + aw * 0.25, F + 1.32, B * 0.7, aw * 0.5, ax + 0.2, 1, 0.6); bridgeGlass(g, ax + 0.3 + aw * 0.21, F + 2.06, B * 1.02, aw * 0.42, ax + 0.3); mast(g, ax + 0.3, F + 2.47, 0.9); }
    const st = both ? [ax - 0.1, F + 1.32, 1.25] : [ax - 0.75, F + 1.32, 1.0]; g.cyl(st[0], st[1], 0, 0.34, 0.31, st[2], 14, S(both ? 0x23262a : 0xf2f0ea), S(0x17181a)); g.cyl(st[0], st[1] + st[2] * 0.45, 0, 0.345, 0.335, 0.26, 14, S(both ? 0xc9552f : 0x2f6fae), null);
    for (const s of [1, -1]) { g.ball(ax - aw * 0.2, F + 0.98, s * B * 0.43, 0.42, 0.14, 0.13, S(0xe8803a), 1); g.beam([ax - aw * 0.2 - 0.3, F + 0.72, s * B * 0.43], [ax - aw * 0.2 - 0.3, F + 1.2, s * B * 0.4], 0.03, WHITE); g.beam([ax - aw * 0.2 + 0.3, F + 0.72, s * B * 0.43], [ax - aw * 0.2 + 0.3, F + 1.2, s * B * 0.4], 0.03, WHITE); }
  }
  // forward pilothouse, the old Great Lakes way
  if (both) {
    const fx = h - B * 0.78; g.box(fx, F, 0, B * 0.62, 0.62, B * 0.78, WHITE); g.cyl(fx + B * 0.31, F, 0, B * 0.3, B * 0.3, 0.62, 14, WHITE); g.box(fx - 0.05, F + 0.62, 0, B * 0.52, 0.52, B * 0.6, WHITE); g.cyl(fx + B * 0.2, F + 0.62, 0, B * 0.26, B * 0.26, 0.52, 14, WHITE); ports(g, fx + B * 0.3, F, B * 0.78, B * 0.62, fx, 0, 0.62);
    const px = fx + 0.06, py = F + 1.14; g.cyl(px, py, 0, B * 0.24, B * 0.24, 0.16, 14, WHITE, null); g.cyl(px, py + 0.16, 0, B * 0.24, B * 0.24, 0.27, 14, S(0x2b3a44, { r: 0.12, m: 0.3, g: 0xffd79a, t: 0.3, ns: 1 }), null); g.cyl(px, py + 0.43, 0, B * 0.28, B * 0.27, 0.09, 14, S(o.stripe || 0xffffff), WHITE); for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.box(px + Math.cos(a) * B * 0.243, py + 0.16, Math.sin(a) * B * 0.243, 0.03, 0.27, 0.03, WHITE); } mast(g, px - 0.15, py + 0.5, 0.95);
  }
  if (o.boom) { const bx = x0 - 0.1, by = F + 0.55, bl = (x1 - x0) * (kind === 'thousand' ? 0.42 : 0.55), Bm = S(kind === 'thousand' ? 0xd9d3c4 : 0xcfc7b6), n = Math.round(bl / 0.7); for (const s of [-0.24, 0.24]) { g.beam([bx, by, s], [bx + bl, by + 0.12, s], 0.07, Bm); g.beam([bx, by + 0.42, s], [bx + bl, by + 0.42, s], 0.06, Bm); for (let i = 0; i < n; i++) { const a = bx + (i / n) * bl, b = bx + ((i + 1) / n) * bl; g.beam([a, by, s], [b, by + 0.42, s], 0.035, Bm); } } g.box(bx + bl / 2, by + 0.05, 0, bl, 0.05, 0.4, S(0x3a3632)); for (const s of [-0.5, 0.5]) g.beam([bx, F, s], [bx + 0.2, F + 1.75, 0], 0.1, Bm); g.beam([bx + 0.2, F + 1.75, 0], [bx + bl * 0.7, by + 0.42, 0], 0.035, C.iron); }
  if (o.cranes) for (let i = 0; i < o.cranes; i++) { const x = x0 + ((i + 0.98) * (x1 - x0)) / (o.cranes + 0.4), Y = S(0xe2a43a, { r: 0.6 }); g.cyl(x, F, 0, 0.24, 0.2, 1.7, 10, Y); g.box(x, F + 1.7, 0, 0.6, 0.4, 0.5, Y); g.box(x + 0.32, F + 1.74, 0, 0.02, 0.24, 0.3, GL()); g.beam([x + 0.25, F + 1.85, 0], [x + 2.6, F + 2.25, 0], 0.14, Y); g.beam([x + 0.0, F + 2.4, 0], [x + 2.5, F + 2.3, 0], 0.025, C.iron); g.box(x, F + 2.1, 0, 0.12, 0.4, 0.12, Y); }
  // lights along the deck
  for (let x = x0 + 1; x < x1; x += 2.4) for (const s of [1, -1]) { g.box(x, F, s * (w - 0.12), 0.025, 0.5, 0.025, WHITE); g.box(x, F + 0.5, s * (w - 0.12), 0.06, 0.05, 0.06, BULB); }
  g.box(h - B * 0.45, F, 0, 0.05, 0.7, 0.05, WHITE); g.box(ax, F + 1, w * 0.92, 0.08, 0.08, 0.05, S(0xff3322, { g: 0xff2010, t: 0.1, ns: 1 })); g.box(ax, F + 1, -w * 0.92, 0.08, 0.08, 0.05, S(0x22cc66, { g: 0x20ff70, t: 0.1, ns: 1 }));
  for (const s of [1, -1]) g.ball(h - B * 0.42, F * 0.62, s * w * 0.62, 0.12, 0.16, 0.05, C.iron, 0);
}
function ports(g, xf, y, bw, len, cx, front, hh) {
  const n = Math.max(2, Math.floor(len / 0.42)), m = Math.max(2, Math.floor(bw / 0.42)), H = hh * 0.36, y0 = y + hh * 0.38;
  for (const s of [1, -1]) for (let i = 0; i < n; i++) { const x = cx - len / 2 + ((i + 0.5) * len) / n, z = s * (bw / 2 + 0.012), t = 0.075; const a = [x - t, y0, z], b = [x + t, y0, z], c = [x + t, y0 + H, z], d = [x - t, y0 + H, z]; if (s > 0) g.quad(a, b, c, d, GL()); else g.quad(b, a, d, c, GL()); }
  if (front) for (let i = 0; i < m; i++) { const z = -bw / 2 + ((i + 0.5) * bw) / m, x = xf + 0.012, t = 0.075; g.quad([x, y0, z + t], [x, y0, z - t], [x, y0 + H, z - t], [x, y0 + H, z + t], GL()); }
}
function bridgeGlass(g, xf, y, bw, len, cx) {
  const G = S(0x22313b, { r: 0.1, m: 0.35, g: 0xb9d6c8, t: 0.35, ns: 1 }), x = xf + 0.014, z = bw / 2; g.quad([x, y, z - 0.06], [x, y, -z + 0.06], [x, y + 0.28, -z + 0.06], [x, y + 0.28, z - 0.06], G);
  for (const s of [1, -1]) { const Z = s * (z + 0.014), a = [cx - len * 0.3, y, Z], b = [xf - 0.04, y, Z], c = [xf - 0.04, y + 0.28, Z], d = [cx - len * 0.3, y + 0.28, Z]; if (s > 0) g.quad(a, b, c, d, G); else g.quad(b, a, d, c, G); }
}
function mast(g, x, y, h) { const W = S(0xe9e4d8); g.cyl(x, y, 0, 0.045, 0.025, h, 6, W); g.box(x, y + h * 0.7, 0, 0.03, 0.03, 0.7, W); g.box(x + 0.06, y + h * 0.45, 0, 0.06, 0.07, 0.6, W); g.ball(x, y + h + 0.05, 0, 0.055, 0.055, 0.055, S(0xffffff, { g: 0xfff4dd, t: 0.1, ns: 1 }), 0); }
