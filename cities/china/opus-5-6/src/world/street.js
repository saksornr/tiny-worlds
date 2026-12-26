// Memorial Arch Street (Paifang Jie): granite arches marching between arcaded shophouses, plus the lanes of courtyard houses.
import { Builder, K, cityMesh } from './deps.js';
import { roof, column, lantern, clump, rail, brackets, windows, hall, PAL, GABLE_KEYS, archBlock, mainRidge } from './kit.js';
import { CITY, keep, blocked, ellipse, height } from './layout.js';
import { lerp, mulberry, TAU } from '../core/util.js';

export const ST_X = -66;
export const ARCHES = [[-53, '皇命三錫'], [-42.5, '狀元'], [-32, '四進士'], [-21.5, '七俊'], [-10.5, '三世尚書'], [10.5, '理學儒宗'], [21, '吳楚重鎮'], [31.5, '木天人瑞'], [42, '賜錦重光'], [52.5, '十相留聲']];
const SHOPS = ['牛肉丸', '蠔烙', '鴨母捻', '春卷', '腐乳餅', '功夫茶', '單叢茶行', '潮繡', '木雕', '手拉壺', '涼茶', '粿條', '腸粉', '糖葱薄餅', '滷鵝', '牛肉火鍋', '砂鍋粥', '陶瓷', '剪紙', '書局', '藥房', '理髮', '照相館', '甘草水果', '老香黃', '布莊', '米行', '酒樓', '客棧', '豆花'];
const PAINT = ['#e8d8b2', '#e2c27c', '#d7a48e', '#a9c2b0', '#d8d2c4', '#c98d68', '#a3b8c2', '#e6cfa6', '#d9b48a', '#c8cbb2'];
const SHUT = ['#2f6157', '#46705f', '#7a3526', '#31516b', '#6b4a2e', '#4e6b46'];

export function shophouse(b, W, { w = 3.9, d = 6.4, floors = 2, seed }) {
  const r = mulberry(seed), col = r.pick(PAINT), sh = r.pick(SHUT), trim = '#efe7d6';
  const g = 2.65, fh = 2.2, H = g + floors * fh;
  // ground floor, set back behind the arcade
  b.s('#cdbfa6', K.PLASTER, r()); b.box(w, g, d - 1.8, 0, 0, -1.8 - (d - 1.8) / 2, 'yYZ');
  b.s('#b9b0a0', K.PAVE); b.box(w, 0.08, 1.9, 0, 0, -0.95);
  const s = r();
  b.s('#4a2c1c', K.SHOP, s); b.quad([-w / 2 + 0.2, 0.1, -1.8], [w / 2 - 0.2, 0.1, -1.8], [w / 2 - 0.2, 2.1, -1.8], [-w / 2 + 0.2, 2.1, -1.8], [[0, 0], [1, 0], [1, 1], [0, 1]]);
  b.s('#5b3524', K.WOOD); b.box(w, g - 2.1, 0.12, 0, 2.1, -1.76, '');
  for (const sx of [-1, 1]) b.box(0.22, 2.1, 0.14, sx * (w / 2 - 0.12), 0, -1.75);
  // counter with goods
  b.s(r.pick(['#6e4527', '#80512f', '#3f5d57']), K.WOOD); b.box(w * 0.5, 0.62, 0.5, r.range(-0.5, 0.5), 0.08, -1.45);
  for (let i = 0; i < 6; i++) { b.s(r.pick(['#c84b28', '#e0b04a', '#7fa05a', '#efe5cf', '#a5552a', '#d98a3a']), K.PLAIN); b.sphere(0.13, 5, -0.8 + i * 0.32, 0.76, -1.4, 0.8); }
  // arcade columns and flat arch
  for (const sx of [-1, 1]) { b.s(col, K.PLASTER, r()); b.box(0.42, g, 0.42, sx * (w / 2 - 0.2), 0, -0.21); b.s(trim, K.PLAIN); b.box(0.54, 0.14, 0.54, sx * (w / 2 - 0.2), g - 0.5, -0.21, ''); b.box(0.5, 0.2, 0.5, sx * (w / 2 - 0.2), 0, -0.21); }
  b.s(col, K.PLASTER, r()); b.box(w, 0.4, 0.4, 0, g - 0.32, -0.2, '');
  // upper floors
  b.s(col, K.PLASTER, s); b.box(w, H - g, d, 0, g, -d / 2, 'yY');
  const bay = r.chance(0.5) ? 3 : 2, ww = (w - 0.6) / bay;
  for (let f = 0; f < floors; f++) {
    const y = g + f * fh;
    b.s(trim, K.PLAIN); b.box(w + 0.1, 0.13, 0.2, 0, y - 0.03, 0.06, ''); 
    for (let i = 0; i < bay; i++) {
      const x = (i - (bay - 1) / 2) * ww, arched = seed % 3 !== 0;
      b.s(trim, K.PLAIN); b.box(ww * 0.72, 1.42, 0.08, x, y + 0.42, 0.02, 'z');
      windows(b, x, y + 0.5, 0.075, ww * 0.56, 1.22, 1, 0, sh, r(), K.WINDOW);
      if (arched) { b.s(trim, K.PLAIN); b.tube(Array.from({ length: 8 }, (_, k) => { const a = Math.PI * (1 - k / 7); return [x + Math.cos(a) * ww * 0.36, y + 1.74 + Math.sin(a) * 0.3, 0.05]; }), 0.055, 4, false); }
      if (r.chance(0.55)) for (const sx of [-1, 1]) { b.s(sh, K.SHUTTER); b.at(x + sx * ww * 0.3, y + 0.5, 0.08, sx * 0.5); b.box(ww * 0.28, 1.22, 0.05, sx * ww * 0.14, 0, 0, ''); b.pop(); }
    }
    if (r.chance(0.45)) { // iron balcony with flowers
      b.s(trim, K.PLAIN); b.box(w * 0.7, 0.1, 0.62, 0, y + 0.2, 0.3, ''); rail(b, -w * 0.35, 0.6, w * 0.35, 0.6, y + 0.3, 0.45, '#2c3a38');
      for (let i = 0; i < 5; i++) clump(b, r, -w * 0.28 + i * w * 0.14, y + 0.5, 0.5, r.range(0.16, 0.26), r.pick(['#c23a66', '#d8557e', '#4c7a3a', '#5b8a43', '#e07a2e']), 16);
    }
    if (r.chance(0.3)) { b.s('#d6d3ca', K.SHUTTER); b.box(0.62, 0.42, 0.32, w * 0.3 * (r() < 0.5 ? 1 : -1), y + 0.12, 0.24, ''); }
  }
  // the unglamorous back of the house: small windows, drainpipe, lean-to kitchen
  for (let f = 0; f <= floors; f++) for (let i = 0; i < 2; i++) { const y = f ? g + (f - 1) * fh : 0; if (r.chance(0.2)) continue; windows(b, (i - 0.5) * w * 0.5 + r.range(-0.15, 0.15), y + 0.75, -d - 0.02, 0.62, 0.86, 1, Math.PI, r.pick(['#5b3524', sh, '#e6e0d2']), r(), K.WINDOW); if (r.chance(0.3)) { b.s('#d6d3ca', K.SHUTTER); b.box(0.52, 0.36, 0.28, (i - 0.5) * w * 0.5, y + 0.3, -d - 0.16, ''); } }
  b.s('#7d7a70', K.PLAIN); b.box(0.09, H, 0.09, w * 0.46, 0, -d - 0.05);
  if (r.chance(0.55)) { b.s('#c7bca6', K.PLASTER, r()); b.box(w * 0.5, 1.5, 0.95, -w * 0.18, 0, -d - 0.48); b.s(PAL.tileWarm, K.TILE); b.quad([-w * 0.18 + w * 0.27, 1.45, -d - 1.12], [-w * 0.18 - w * 0.27, 1.45, -d - 1.12], [-w * 0.18 - w * 0.27, 1.95, -d], [-w * 0.18 + w * 0.27, 1.95, -d]); }
  if (r.chance(0.35)) { const c = r.pick(['#c23a66', '#b8327a', '#5b8a43']); for (let i = 0; i < 7; i++) clump(b, r, w * 0.2 + r.range(-0.45, 0.45), g + 1.7 - i * 0.34, -d - 0.12, r.range(0.24, 0.42), c, 24, 0.9); }
  // parapet
  b.s(trim, K.PLAIN); b.box(w + 0.16, 0.16, 0.32, 0, H, 0.02, '');
  const st = seed % 4;
  if (st === 0) { b.s(col, K.PLASTER, s); b.extrude([[-w / 2, H + 0.1], [w / 2, H + 0.1], [w / 2, H + 0.6], [w * 0.26, H + 0.65], ...Array.from({ length: 7 }, (_, i) => { const a = (i / 6) * Math.PI; return [Math.cos(a) * w * 0.2, H + 0.8 + Math.sin(a) * 0.62]; }), [-w * 0.26, H + 0.65], [-w / 2, H + 0.6]], 0.26); b.s(PAL.gold, K.GOLD); b.sphere(0.17, 7, 0, H + 1.02, 0.14); }
  else if (st === 1) { rail(b, -w / 2, 0, w / 2, 0, H + 0.14, 0.55, trim); for (const x of [-w / 2 + 0.1, 0, w / 2 - 0.1]) { b.s(trim, K.PLAIN); b.box(0.2, 0.75, 0.2, x, H + 0.1, 0); b.sphere(0.14, 6, x, H + 0.95, 0); } }
  else if (st === 2) { b.s(col, K.PLASTER, s); b.extrude([[-w / 2, H + 0.1], [w / 2, H + 0.1], [w / 2, H + 0.5], [w * 0.3, H + 0.5], [w * 0.3, H + 0.86], [0, H + 1.4], [-w * 0.3, H + 0.86], [-w * 0.3, H + 0.5], [-w / 2, H + 0.5]], 0.24); }
  else { b.s(col, K.PLASTER, s); b.box(w, 0.62, 0.24, 0, H + 0.1, 0); b.s(sh, K.LATTICE, 0.5); }
  // tiled roof behind the parapet, or a terrace with a water tank
  if (r.chance(0.68)) { b.push(); b.m.multiply(b.m.clone().identity().makeTranslation(0, H - 0.05, -d / 2 - 0.1)); roof(b, { w, d: d - 0.7, h: 0.95, over: 0.06, type: 'gable', nu: 1, ridge: 0.16, mosaic: false, color: r.pick([PAL.tile, PAL.tileWarm, '#7d5a4a']) }); b.pop(); b.s(col, K.PLASTER, s); for (const sx of [-1, 1]) b.tri([sx * (w / 2 - 0.02), H, -0.45], [sx * (w / 2 - 0.02), H + 0.9, -d / 2 - 0.1], [sx * (w / 2 - 0.02), H, -d + 0.25]), b.tri([sx * (w / 2 - 0.02), H, -d + 0.25], [sx * (w / 2 - 0.02), H + 0.9, -d / 2 - 0.1], [sx * (w / 2 - 0.02), H, -0.45]); }
  else {
    b.s('#a8957f', K.PAVE); b.box(w, 0.05, d, 0, H, -d / 2); b.s(col, K.PLASTER, s); b.box(0.14, 0.4, d, w / 2 - 0.07, H, -d / 2); b.box(0.14, 0.4, d, -w / 2 + 0.07, H, -d / 2); b.box(w, 0.4, 0.14, 0, H, -d + 0.07);
    b.s('#c9cfd2', K.GLAZE); b.cyl(0.42, 0.42, 0.75, 10, r.range(-0.8, 0.8), H + 0.35, -d * 0.72); 
    for (let i = 0; i < 4; i++) { b.s(r.pick(['#8a4a2a', '#a5653c']), K.CLAY); const px = -w * 0.35 + i * 0.6; b.cyl(0.12, 0.17, 0.28, 6, px, H, -1.2); clump(b, r, px, H + 0.42, -1.2, 0.25, r.pick(['#4c7a3a', '#5b9448', '#c23a66']), 18); }
    if (r.chance(0.6)) { b.s('#777', K.PLAIN); b.tube([[-w * 0.35, H + 1.1, -d * 0.5], [w * 0.35, H + 1.1, -d * 0.5]], 0.02, 3); for (const sx of [-1, 1]) b.box(0.05, 1.1, 0.05, sx * w * 0.35, H, -d * 0.5); for (let i = 0; i < 5; i++) { b.s(r.pick(['#e8e4da', '#c2543c', '#4c7a94', '#e0b04a', '#dba6b0']), K.FABRIC); const x = -w * 0.28 + i * w * 0.14; b.box(0.36, r.range(0.4, 0.7), 0.03, x, H + 0.4, -d * 0.5, ''); } }
  }
  // signs
  const name = SHOPS[seed % SHOPS.length], ST = r.pick([['#7a1f17', '#f0cd7e', '#d9a441'], ['#20302c', '#efc772', '#c9953c'], ['#e9dcc0', '#7a1f17', '#7a1f17'], ['#24405a', '#f2e6cc', '#d9a441'], ['#3a2417', '#f0cd7e', '#d9a441']]);
  W.signs.put(b, name, { y: g - 0.02, z: 0.09, h: 0.56, bg: ST[0], fg: ST[1], border: ST[2], glow: 0.9 });
  if (r.chance(0.62)) { const h = Math.min(2, 0.55 * name.length + 0.3); W.signs.put(b, name, { vertical: true, both: true, x: r.pick([-1, 1]) * w * 0.42, y: g + 1.35, z: 0.55, ry: Math.PI / 2, h, bg: ST[0], fg: ST[1], border: ST[2], glow: 1.1 }); }
  for (const sx of [-1, 1]) lantern(b, sx * w * 0.24, g - 0.68, -0.25, 0.19);
  if (r.chance(0.4)) { b.s(r.pick(['#b84a2c', '#d8c49a', '#3f6e62', '#c9953c']), K.FABRIC); b.grid((u, v) => [lerp(-w / 2 + 0.3, w / 2 - 0.3, u), g - 0.18 - v * 0.42 - Math.sin(v * 3) * 0.03, 0.05 + v * 1.05], 6, 2, { flip: true }); b.grid((u, v) => [lerp(-w / 2 + 0.3, w / 2 - 0.3, u), g - 0.2 - v * 0.42 - Math.sin(v * 3) * 0.03, 0.05 + v * 1.05], 6, 2); }
  return H;
}

export function memorialArch(b, W, z, text) {
  const g = PAL.granite, y = CITY;
  b.at(ST_X, y, z);
  const P = [-2.75, -1.32, 1.32, 2.75];
  b.s(g, K.PLAIN);
  P.forEach((x, i) => { const h = i % 3 ? 5.3 : 4.0; b.s(g, K.ROCK); b.box(0.34, h, 0.38, x, 0, 0); b.s('#9b9285', K.PLAIN); b.box(0.5, 0.42, 1.25, x, 0, 0); for (const s of [-1, 1]) { b.push(); b.m.multiply(b.m.clone().identity().makeTranslation(x, 0.72, s * 0.42)); b.rot(0, 0, Math.PI / 2); b.cyl(0.34, 0.34, 0.24, 10, 0, -0.12, 0, 'Yy'); b.pop(); } });
  const beam = (x0, x1, yy, h = 0.36, t = 0.4, c = g) => { b.s(c, K.ROCK); b.box(x1 - x0, h, t, (x0 + x1) / 2, yy, 0, ''); };
  beam(-1.5, 1.5, 3.2); beam(-1.5, 1.5, 4.3, 0.3); beam(-1.5, 1.5, 5.15, 0.28);
  for (const s of [-1, 1]) { const a = s < 0 ? [-2.95, -1.2] : [1.2, 2.95]; beam(...a, 2.65, 0.32); beam(...a, 3.5, 0.28); b.s('#b9b0a2', K.MOSAIC, 0.9); b.box(1.15, 0.52, 0.14, s * 2.03, 2.97, 0, ''); }
  b.s('#b3a998', K.ROCK); b.box(2.4, 0.78, 0.16, 0, 3.55, 0, ''); b.box(1.5, 0.6, 0.16, 0, 4.58, 0, '');
  for (const s of [1, -1]) { W.signs.put(b, text, { y: 3.93, z: s * 0.11, ry: s > 0 ? 0 : Math.PI, h: 0.7, bg: '#8d8578', fg: '#7a1d14', glow: 0.45 }); W.signs.put(b, '進士', { y: 4.88, z: s * 0.11, ry: s > 0 ? 0 : Math.PI, h: 0.5, bg: '#3f5f8a', fg: '#f1c667', border: '#d9a441', glow: 0.5 }); }
  const rc = '#8d877c';
  roof(b, { w: 2.7, d: 0.62, y: 5.42, h: 0.5, over: 0.34, lift: 0.3, type: 'hip', color: rc, ridge: 0.2, led: true, nu: 6 });
  for (const s of [-1, 1]) roof(b, { w: 1.5, d: 0.55, y: 3.78, h: 0.42, over: 0.28, lift: 0.24, type: 'hip', color: rc, ridge: 0.16, x: s * 2.12, led: true, nu: 6 });
  for (const s of [-1, 1]) lantern(b, s * 2.03, 2.35, 0, 0.2);
  b.pop();
  W.lamp(ST_X, z, 4.2, [1, 0.55, 0.22], 0.85);
}

// A courtyard house in the "four points of gold" plan
export function courtyard(b, W, { x, z, ry = 0, w = 8, d = 8.4, seed }) {
  const r = mulberry(seed), wall = r.pick(['#e6dfcf', '#dcd3c0', '#cfc9bb', '#e9e3d6', '#d8cbb0']), gable = GABLE_KEYS[seed % 5], tile = r.pick([PAL.tile, '#666b64', PAL.tileWarm, '#55605d']);
  const trim = r.pick(['#33566e', '#7a2f22', '#2f6157', '#8a6a2a']);
  b.at(x, CITY, z, ry);
  b.s('#b0a695', K.PAVE); b.box(w + 0.5, 0.1, d + 0.5, 0, 0, 0);
  hall(b, { w, d: 2.9, h: 2.15, rh: 1.0, z: d / 2 - 1.45, y: 0.05, gable, wall, tile, rnd: r(), win: 2, trim, scale: 0.8 });
  hall(b, { w, d: 3.3, h: 2.65, rh: 1.25, z: -d / 2 + 1.65, y: 0.05, gable, wall, tile, rnd: r(), win: 2, trim, open: false, scale: 1 });
  const wd = d - 6.2;
  if (wd > 1) for (const s of [-1, 1]) { b.at(s * (w / 2 - 0.95), 0.05, d / 2 - 2.9 - wd / 2, (-s * Math.PI) / 2); b.s(wall, K.PLASTER, r()); b.box(wd, 1.95, 1.8, 0, 0, 0, 'yYxX'); windows(b, 0, 0.7, 0.93, 1.1, 0.95, 2, 0, '#5b3524', r(), K.SCREEN); roof(b, { w: wd + 0.6, d: 1.8, y: 1.95, h: 0.62, over: 0.25, type: 'gable', color: tile, ridge: 0.12, nu: 1, mosaic: false }); b.pop(); }
  // courtyard life: jar, plants, tea table
  b.s('#7a4a30', K.CLAY); b.lathe([[0.2, 0], [0.36, 0.2], [0.38, 0.42], [0.28, 0.56], [0.3, 0.6]], 9, w * 0.18, 0.12, 0.25);
  b.s('#4f7d3d', K.EARTH); b.sphere(0.32, 6, w * 0.18, 0.8, 0.25);
  for (const s of [-1, 1]) lantern(b, s * 1.05, 1.95, d / 2 + 0.35, 0.2);
  b.pop();
  const f = [Math.sin(ry), Math.cos(ry)];
  W.lamp(x + f[0] * (d / 2 + 0.6), z + f[1] * (d / 2 + 0.6), 2.8, [1, 0.5, 0.2], 0.75);
  W.lamp(x, z, 2.6, [1, 0.6, 0.3], 0.4);
}

// Later walk-up block: balconies, cages, laundry and rooftop tanks
export function walkup(b, W, { x, z, ry = 0, w = 6, d = 6, floors = 4, seed }) {
  const r = mulberry(seed), col = r.pick(['#d9cdb5', '#c9b79a', '#d4c4b8', '#bcc4bd', '#cfae93']), fh = 1.85, H = 0.4 + floors * fh;
  b.at(x, CITY, z, ry);
  b.s(col, K.PLASTER, r()); b.box(w, H, d);
  const n = Math.round(w / 1.6);
  for (let f = 0; f < floors; f++) for (const [face, L, off] of [[0, w, d / 2], [Math.PI / 2, d, w / 2], [Math.PI, w, d / 2], [-Math.PI / 2, d, w / 2]]) {
    const m = face % Math.PI === 0 ? n : Math.max(2, Math.round(L / 1.9));
    b.push(); b.rot(0, face, 0);
    for (let i = 0; i < m; i++) {
      const xx = (i - (m - 1) / 2) * (L / m), y = 0.4 + f * fh;
      if (f === 0 && face === 0) { b.s('#4a2c1c', K.SHOP, r()); b.quad([xx - 0.6, 0.05, off + 0.02], [xx + 0.6, 0.05, off + 0.02], [xx + 0.6, 1.7, off + 0.02], [xx - 0.6, 1.7, off + 0.02], [[0, 0], [1, 0], [1, 1], [0, 1]]); b.s(r.pick(['#3f6e62', '#a5432c', '#c9953c', '#4a6d8c']), K.FABRIC); b.quad([xx - 0.72, 1.62, off + 0.75], [xx + 0.72, 1.62, off + 0.75], [xx + 0.72, 1.95, off], [xx - 0.72, 1.95, off]); b.quad([xx + 0.72, 1.6, off + 0.75], [xx - 0.72, 1.6, off + 0.75], [xx - 0.72, 1.93, off], [xx + 0.72, 1.93, off]); continue; }
      windows(b, xx, y + 0.45, off + 0.02, 0.85, 1.0, 1, 0, r.pick(['#e6e0d2', '#4e6b62', '#7d6a55']), r(), K.WINDOW);
      const q = r();
      if (q < 0.34) { b.s('#cfc6b4', K.PLAIN); b.box(1.25, 0.09, 0.6, xx, y + 0.3, off + 0.3, ''); rail(b, xx - 0.6, off + 0.58, xx + 0.6, off + 0.58, y + 0.38, 0.42, '#5d6b69'); if (r.chance(0.6)) for (let k = 0; k < 3; k++) clump(b, r, xx - 0.35 + k * 0.35, y + 0.56, off + 0.45, 0.18, r.pick(['#4c7a3a', '#c23a66', '#5b9448']), 14); }
      else if (q < 0.55) { b.s('#dcd9d0', K.SHUTTER); b.box(0.55, 0.38, 0.3, xx + 0.1, y + 0.02, off + 0.16, ''); }
      else if (q < 0.7) for (let k = 0; k < 4; k++) { b.s(r.pick(['#e8e4da', '#c2543c', '#4c7a94', '#e0b04a']), K.FABRIC); b.box(0.22, 0.42, 0.02, xx - 0.36 + k * 0.24, y + 0.1, off + 0.4, ''); }
    }
    b.pop();
  }
  b.s('#b6ab98', K.PAVE); b.box(w, 0.05, d, 0, H, 0); b.s(col, K.PLASTER, r()); for (const s of [-1, 1]) { b.box(w, 0.45, 0.14, 0, H, s * (d / 2 - 0.07)); b.box(0.14, 0.45, d, s * (w / 2 - 0.07), H, 0); }
  b.box(1.7, 1.5, 1.7, -w * 0.2, H, -d * 0.15); b.s('#c9cfd2', K.GLAZE); for (let i = 0; i < 2; i++) { b.push(); b.m.multiply(b.m.clone().identity().makeTranslation(w * 0.22, H + 0.62, -0.6 + i * 1.1)); b.rot(0, 0, Math.PI / 2); b.cyl(0.36, 0.36, 1.1, 9, 0, -0.55, 0, 'yY'); b.pop(); }
  b.s('#6b8f49', K.EARTH); for (let i = 0; i < 5; i++) b.sphere(r.range(0.2, 0.38), 5, r.range(-w * 0.4, w * 0.4), H + 0.2, d * 0.32);
  b.pop();
  W.lamp(x + Math.sin(ry) * (d / 2 + 1), z + Math.cos(ry) * (d / 2 + 1), 3.6, [1, 0.72, 0.42], 0.7);
}

export function buildStreet(W) {
  const b = new Builder(500000), r = W.r;
  keep(-77, -60, -55, 61);
  // paving stones of the street
  b.s('#c2b8a6', K.PAVE); b.box(6.6, 0.07, 122, ST_X, CITY - 0.02, 0);
  b.box(20, 0.08, 6.2, -52.6, CITY - 0.02, 0);
  let seed = 11;
  for (const side of [-1, 1]) {
    let z = -57.5;
    while (z < 58) {
      const w = r.range(3.5, 4.3);
      if (z + w > -4.2 && z < 4.2) { z = 4.2; continue; }
      const e = ellipse(ST_X + side * 9.5, z > 0 ? z + w : z);
      if (e < 0.94) {
        b.at(ST_X + side * 3.25, CITY, z + w / 2, side < 0 ? Math.PI / 2 : -Math.PI / 2);
        shophouse(b, W, { w: w - 0.04, d: 6.2 + r() * 0.5, floors: r.chance(0.32) ? 3 : 2, seed: seed++ });
        b.pop();
        W.lamp(ST_X + side * 4.1, z + w / 2, 2.9, [1, 0.6, 0.28], 0.95);
      }
      z += w;
    }
  }
  for (const [z, t] of ARCHES) memorialArch(b, W, z, t);
  // lantern strings zig-zagging over the street
  for (let i = 0; i < 26; i++) {
    const z = -56 + i * 4.4; if (Math.abs(z) < 4) continue;
    const pts = [], z1 = z + (i % 2 ? 1.8 : -1.8);
    for (let k = 0; k <= 8; k++) { const t = k / 8; pts.push([lerp(-69.2, -62.8, t), CITY + 5.4 - Math.sin(t * Math.PI) * 0.75, lerp(z, z1, t)]); }
    b.s('#3a2a20', K.PLAIN); b.tube(pts, 0.02, 3, false);
    for (let k = 1; k < 8; k++) lantern(b, pts[k][0], pts[k][1] - 0.24, pts[k][2], 0.16, k % 2 ? PAL.lantern : '#ffa53a');
    W.lamp(ST_X, z, 3.6, [1, 0.45, 0.18], 0.5);
  }
  const m = cityMesh(b); W.scene.add(m); W.pick(m, 'street');

  // --- lanes of courtyard houses ----------------------------------------------
  const c = new Builder(400000);
  const put = (x, z, w, d, ry, big = false) => {
    const hw = Math.abs(Math.cos(ry)) > 0.5 ? w / 2 : d / 2, hd = Math.abs(Math.cos(ry)) > 0.5 ? d / 2 : w / 2;
    for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) if (ellipse(x + sx * (hw + 0.6), z + sz * (hd + 0.6)) > 0.975 || Math.abs(height(x + sx * hw, z + sz * hd) - CITY) > 0.3) return false;
    if (blocked(x, z, 0.5)) return false;
    big ? walkup(c, W, { x, z, ry, w, d, floors: r.int(3, 5), seed: seed++ }) : courtyard(c, W, { x, z, ry, w, d, seed: seed++ });
    keep(x - hw, z - hd, x + hw, z + hd);
    return true;
  };
  // east blocks, between the arcades and the wall road
  for (let z = -47; z < -9; z += 9.6) put(-49.6, z + 0.6, 8.6, 8.4, r.chance(0.5) ? 0 : Math.PI);
  put(-49.6, 13.6, 8.6, 8.2, 0);
  for (const z of [47.6]) put(-49.6, z, 8.6, 8.2, Math.PI);
  // west blocks
  for (const [x, z, w, d, ry, big] of [
    [-86, -28.8, 8.4, 8.6, 0], [-96, -28.4, 8.6, 8.6, 0], [-86, -39.4, 8.4, 8.6, 0], [-96, -39.2, 7.4, 6.6, Math.PI / 2, true], [-85.5, -48.8, 7.2, 6.4, 0, true],
    [-97.5, 23.6, 6.2, 7.4, Math.PI / 2, true], [-97, 33.5, 7.4, 6.4, Math.PI / 2, true], [-92.5, 46.6, 6.6, 6.4, 0, true], [-84, 49.3, 8, 7.4, 0], [-101.5, -31, 2, 2, 0],
  ]) if (w > 3) put(x, z, w, d, ry, big);
  // south edge beyond the ring road
  for (const [x, z, w, d] of [[-60, 65.2, 8, 7], [-49.6, 64.6, 8.4, 8]]) put(x, z, w, d, 0);
  const cm = cityMesh(c); W.scene.add(cm); W.pick(cm, 'houses');
}
