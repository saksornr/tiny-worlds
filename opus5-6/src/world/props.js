// Lanterns and the small still things people leave about.
import * as THREE from 'three';
import { Builder, mix } from '../core/builder.js';
import { craft } from '../core/materials.js';
import { TAU, lerp, rng } from '../core/util.js';
import { C, stoneLantern, plaque } from './architecture.js';
import { writeGlyph } from '../core/glyphs.js';
import { summit } from './nature.js';
import { height, SOUTH, NORTH, TEA, PEAKS, R } from './layout.js';

const LACQ = { r: 0.42 }, GOLD = { r: 0.35, m: 0.8 };

export function lanternGeometry() {
  // Hangs from the origin
  const b = new Builder(); b.box(0, -0.05, 0, 0.012, 0.1, 0.012, C.dark); b.cyl(0, -0.125, 0, 0.055, 0.07, 0.03, 10, C.gold, GOLD);
  const n = 12, pos = [], nor = [], idx = []; for (let j = 0; j <= 7; j++) for (let i = 0; i <= n * 2; i++) { const v = j / 7, a = (i / (n * 2)) * TAU, r = (0.065 + 0.085 * Math.sin(v * Math.PI)) * (i & 1 ? 0.93 : 1); pos.push(Math.cos(a) * r, -0.125 - v * 0.21, Math.sin(a) * r); nor.push(Math.cos(a), 0.6 * (0.5 - v), Math.sin(a)); }
  const w = n * 2 + 1; for (let j = 0; j < 7; j++) for (let i = 0; i < n * 2; i++) { const a = j * w + i; idx.push(a, a + 1, a + w, a + 1, a + w + 1, a + w); }
  b.raw(pos, nor, idx, '#c4200f', { r: 0.6, g: 3.1 }); b.cyl(0, -0.36, 0, 0.07, 0.055, 0.03, 10, C.gold, GOLD); b.cyl(0, -0.5, 0, 0.022, 0.034, 0.14, 6, '#d9502a', { r: 0.8, g: 0.6 }); return b.build();
}
export const lanternMaterial = () => craft({ key: 'lantern', vertex: `{ float ph = vMat.w*30.; float s = -transformed.y; transformed.x += sin(uTime*1.3+ph)*.16*s*uWind; transformed.z += cos(uTime*1.05+ph*1.7)*.12*s*uWind; }` });

export function hangLanterns(ctx) {
  const m = new THREE.InstancedMesh(lanternGeometry(), lanternMaterial(), ctx.lanterns.length), M = new THREE.Matrix4();
  ctx.lanterns.forEach((l, i) => { M.makeScale(l.s, l.s, l.s).setPosition(l.x, l.y, l.z); m.setMatrixAt(i, M); ctx.glows.push({ x: l.x, y: l.y - 0.25, z: l.z, i: 0.6 * l.s, r: 1.9 }); }); m.castShadow = true; m.frustumCulled = false; return m;
}
// A string of lanterns sagging between two poles
export function festoon(b, ctx, ax, az, bx, bz, h, n, sag = 0.5) {
  const ya = Math.max(0, height(ax, az)) + h, yb = Math.max(0, height(bx, bz)) + h; for (const [x, z, y] of [[ax, az, ya], [bx, bz, yb]]) { b.cyl(x, y - h - 0.2, z, 0.03, 0.045, h + 0.25, 7, C.dark, LACQ); b.ball(x, y + 0.07, z, 0.05, 0.06, 0.05, C.gold, { ...GOLD, seg: 6 }); }
  const at = (t) => new THREE.Vector3(lerp(ax, bx, t), lerp(ya, yb, t) - sag * 4 * t * (1 - t), lerp(az, bz, t)); b.tube(Array.from({ length: 13 }, (_, i) => at(i / 12)), 0.009, 4, C.dark); for (let i = 0; i < n; i++) { const p = at((i + 0.7) / (n + 0.4)); ctx.lanterns.push({ x: p.x, y: p.y, z: p.z, s: 0.7 }); }
}

export function placeProps(b, ctx) {
  const Y = (x, z) => height(x, z), r = rng(61);
  for (const [x, z] of [[-3.3, 12.6], [-0.9, 13.9], [2.6, 13.9], [5.6, 11.4], [0.9, -3.5], [3.1, -5.4], [8.2, -5.7], [-3.4, -6.2], [-8.6, -6.4], [11.2, 5.2], [-4.9, 4.7], [-10.5, 4.9], [12.9, -7.5]]) stoneLantern(b, ctx, x, z, Y(x, z), 0.95);
  festoon(b, ctx, -4.4, 12.0, -4.2, 15.2, 1.9, 5); festoon(b, ctx, 0.1, 12.2, -0.2, 15.0, 1.9, 5); festoon(b, ctx, 6.6, -4.2, 9.0, -5.0, 1.8, 4);
  // Three stone pagodas standing in the water, after the ones on West Lake
  for (const [x, z] of [[8.6, 11.8], [10.6, 12.6], [9.0, 13.7]]) {
    b.push(x, -0.25, z); b.cyl(0, -0.8, 0, 0.36, 0.42, 1.05, 10, C.stone); b.ball(0, 0.62, 0, 0.36, 0.38, 0.36, mix(C.stone, C.marble, 0.4), { seg: 14, r: 0.9 });
    for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU; b.push(0, 0, 0, a); b.cyl(0, 0.62, 0.325, 0.1, 0.1, 0.04, 10, C.paper, { rx: Math.PI / 2, g: 2.6, ph: 0.35 }); b.pop(); }
    b.cone(0, 0.93, 0, 0.44, 0.24, 8, C.stone); b.ball(0, 1.2, 0, 0.11, 0.1, 0.11, C.stone, { seg: 8 }); b.cone(0, 1.26, 0, 0.07, 0.28, 8, C.stone); b.pop(); ctx.glows.push({ x, y: 0.4, z, i: 1.1, r: 1.9 });
  }
  // A small stone pagoda on the mountain's shoulder
  const p = PEAKS[1]; const top = summit(1); b.push(top.x, top.y - 0.08, top.z); for (let i = 0; i < 5; i++) { const s = 0.36 - i * 0.05, y = i * 0.34; b.cyl(0, y, 0, s * 0.72, s * 0.75, 0.26, 6, C.plaster); b.box(0, y + 0.13, s * 0.62, 0.09, 0.13, 0.03, C.paper, { g: 1.8, ph: i * 0.15 }); b.cyl(0, y + 0.24, 0, s * 0.62, s * 1.15, 0.12, 6, '#3d4a50', { r: 0.5 }); } b.cone(0, 1.7, 0, 0.05, 0.42, 6, C.gold, GOLD); b.pop();
  // Go board under the pine, with a game half played
  let x = -11.6, z = 11.4; let y = Y(x, z); x = -5.6; z = 13.9; y = Y(x, z); ctx.marks.go = new THREE.Vector3(x, y, z);
  b.cyl(x, y - 0.05, z, 0.2, 0.26, 0.3, 9, C.stone); b.cyl(x, y + 0.24, z, 0.42, 0.42, 0.07, 14, C.marble); b.box(x, y + 0.33, z, 0.5, 0.05, 0.5, '#cf9a52'); for (let i = 0; i < 7; i++) { b.box(x - 0.21 + i * 0.07, y + 0.357, z, 0.005, 0.004, 0.44, C.dark); b.box(x, y + 0.357, z - 0.21 + i * 0.07, 0.44, 0.004, 0.005, C.dark); }
  for (let i = 0; i < 17; i++) b.ball(x - 0.21 + ((r() * 7) | 0) * 0.07, y + 0.366, z - 0.21 + ((r() * 7) | 0) * 0.07, 0.026, 0.013, 0.026, i & 1 ? '#17191b' : '#f3f0e6', { r: 0.25, seg: 6 }); for (const s of [-1, 1]) b.cyl(x + s * 0.72, y - 0.05, z, 0.16, 0.18, 0.3, 9, C.stone);
  // Zither table by the pond
  x = -0.7; z = 12.2; y = Y(x, z); ctx.marks.zither = new THREE.Vector3(x, y, z); b.push(x, y, z, 0.9); b.box(0, 0.3, 0, 1.0, 0.04, 0.26, C.dark, LACQ); for (const s of [-1, 1]) b.box(s * 0.42, 0.14, 0, 0.05, 0.3, 0.22, C.dark, LACQ); b.box(0, 0.35, 0, 0.92, 0.055, 0.17, '#6b2f1c', { r: 0.25 }); for (let i = 0; i < 6; i++) b.box(0, 0.381, -0.055 + i * 0.022, 0.86, 0.004, 0.004, '#e8d9b0'); b.pop();
  // Painter's easel table facing the tower
  x = 1.7; z = -6.4; y = Y(x, z); ctx.marks.easel = new THREE.Vector3(x, y, z); b.push(x, y, z, 2.2); b.box(0, 0.36, 0, 0.8, 0.04, 0.5, C.timber); for (const i of [-1, 1]) for (const j of [-1, 1]) b.box(i * 0.35, 0.17, j * 0.2, 0.045, 0.36, 0.045, C.timber); b.box(0, 0.385, 0, 0.62, 0.008, 0.38, '#f5efdf'); for (let i = 0; i < 4; i++) b.cone(-0.2 + i * 0.12, 0.392, 0.05 - i * 0.03, 0.06, 0.004, 5, '#4b6a72'); b.cyl(0.32, 0.38, 0.14, 0.035, 0.03, 0.05, 8, '#24201d'); b.pop();
  // Market stall by the landing: steamed buns and sugar hawthorn
  x = 0.55; z = 15.0; y = Y(x, z); ctx.marks.stall = new THREE.Vector3(x, y, z); b.push(x, y, z, -0.55); for (const i of [-1, 1]) for (const j of [-1, 1]) b.cyl(i * 0.55, 0, j * 0.32, 0.025, 0.03, j > 0 ? 1.12 : 1.3, 6, C.timber); b.box(0, 0.42, 0, 1.16, 0.05, 0.7, '#8c5a34'); b.box(0, 0.24, 0.33, 1.1, 0.34, 0.03, C.vermilion, LACQ);
  for (let i = 0; i < 8; i++) b.beam(-0.56 + i * 0.16, 1.34, -0.42, -0.56 + i * 0.16, 1.1, 0.5, 0.155, 0.02, i & 1 ? '#efe4c8' : '#c23a26', { r: 0.9 }); for (let i = 0; i < 3; i++) b.cyl(-0.32, 0.45 + i * 0.1, 0.02, 0.16, 0.16, 0.085, 14, i & 1 ? '#d9b878' : '#c9a25f'); for (let i = 0; i < 5; i++) { const a = i * 1.256; b.ball(-0.32 + Math.cos(a) * 0.08, 0.77, 0.02 + Math.sin(a) * 0.08, 0.045, 0.035, 0.045, '#f6efe2', { seg: 7 }); }
  for (let i = 0; i < 6; i++) { b.cyl(0.18 + (i % 3) * 0.13, 0.45, -0.1 + (i > 2) * 0.16, 0.006, 0.006, 0.34, 4, '#d8c08a'); for (let k = 0; k < 4; k++) b.ball(0.18 + (i % 3) * 0.13, 0.57 + k * 0.058, -0.1 + (i > 2) * 0.16, 0.03, 0.03, 0.03, '#c8201c', { r: 0.12, seg: 7 }); } b.pop(); ctx.lanterns.push({ x: x + 0.45, y: y + 1.12, z: z + 0.55, s: 0.7 });
  // Tea banner
  x = 11.0; z = 7.4; y = Y(x, z); b.cyl(x, y - 0.1, z, 0.03, 0.04, 2.5, 7, C.timber); b.beam(x, y + 2.3, z, x - 0.55, y + 2.3, z + 0.1, 0.035, 0.035, C.timber); ctx.marks.flag = new THREE.Vector3(x - 0.32, y + 2.28, z + 0.06);
  // Boat-shaped planters and jars
  for (const [jx, jz] of [[-3.05, 10.9], [-3.05, 5.1], [14.3, 7.8], [7.2, -6.4]]) { const jy = Y(jx, jz); b.push(jx, jy, jz); b.lathe([[0, 0], [0.13, 0], [0.2, 0.14], [0.21, 0.24], [0.15, 0.34], [0.17, 0.38], [0.13, 0.36]], 14, '#4a7f8c', { r: 0.2 }); b.pop(); }
}

export function flagMesh() { // cloth banner with the character for tea
  const b = new Builder(); b.surface(6, 12, (u, v) => [(u - 0.5) * 0.46, -v * 0.95, 0], '#efe2c2', { r: 0.95 }); b.surface(6, 1, (u, v) => [(u - 0.5) * 0.46, -0.9 - v * 0.07, 0.004], C.vermilion); writeGlyph(b, '茶', 0, -0.42, 0.01, 0.36, '#8a1d15', { r: 0.9 });
  const m = new THREE.Mesh(b.build(), craft({ key: 'flag', std: { side: THREE.DoubleSide }, vertex: `{ float k=-transformed.y; transformed.z += sin(uTime*2.2+k*4.)*.09*k*uWind; transformed.x += sin(uTime*1.4+k*2.)*.04*k*uWind; }` })); m.castShadow = true; return m;
}
