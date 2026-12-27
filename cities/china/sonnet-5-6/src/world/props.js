// Street furniture, stalls, stages and all the small things locals would recognise.
import { rng } from '../util/rng.js';
import { gableRoof, lantern } from './arch.js';

export function teaTable(b, x, y, z) {
  b.cyl(0.5, 0.5, 0.07, 12, x, y + 0.55, z, '#7a4a28', { b: 'gloss' });
  b.cyl(0.08, 0.14, 0.52, 6, x, y + 0.27, z, '#5d3720');
  b.cyl(0.3, 0.3, 0.035, 10, x, y + 0.6, z, '#3a2416');
  b.sphere(0.11, x, y + 0.7, z, '#8d3f27', { sy: 0.8, b: 'gloss', ws: 8, hs: 6 });
  b.rod([x + 0.08, y + 0.69, z], [x + 0.22, y + 0.77, z], 0.022, '#8d3f27');
  for (let i = 0; i < 4; i++) {
    const a = i * 1.57 + 0.5;
    b.cyl(0.05, 0.035, 0.07, 7, x + Math.cos(a) * 0.23, y + 0.66, z + Math.sin(a) * 0.23, '#f4f1e8', { b: 'gloss' });
  }
}

export function stool(b, x, y, z, color = '#8a5530') {
  b.cyl(0.2, 0.2, 0.08, 9, x, y + 0.34, z, color, { b: 'gloss' });
  for (let i = 0; i < 4; i++) {
    const a = i * 1.57 + 0.78;
    b.rod([x + Math.cos(a) * 0.17, y, z + Math.sin(a) * 0.17], [x + Math.cos(a) * 0.1, y + 0.32, z + Math.sin(a) * 0.1], 0.028, '#5d3720');
  }
}

export function bench(b, x, y, z, ry = 0) {
  b.push(x, y, z, ry);
  b.box(1.7, 0.14, 0.52, 0, 0.42, 0, '#bfb8aa', { b: 'stone' });
  for (const s of [-1, 1]) b.block(0.22, 0.36, 0.45, s * 0.65, 0, 0, '#a59e90', { b: 'stone' });
  b.pop();
}

export function streetLamp(b, x, y, z, ry = 0) {
  b.push(x, y, z, ry);
  b.cyl(0.16, 0.2, 0.25, 8, 0, 0.12, 0, '#2c2a26', { b: 'metal' });
  b.cyl(0.055, 0.075, 2.8, 6, 0, 1.5, 0, '#34302a', { b: 'metal' });
  b.rod([0, 2.75, 0], [0.55, 2.95, 0], 0.035, '#34302a', { b: 'metal' });
  b.torus(0.16, 0.022, 0.18, 2.72, 0, '#34302a', { b: 'metal', arc: Math.PI * 1.5 });
  lantern(b, 0.55, 2.55, 0, 0.55, { light: false });
  b.light(0.55, 2.4, 0, 4.6, '#ffb466', 1);
  b.pop();
}

export function foodStall(b, signs, x, y, z, ry, name, color = '#c9412c') {
  b.push(x, y, z, ry);
  b.block(1.9, 0.82, 0.85, 0, 0.12, 0, '#8a5a34');
  b.box(2, 0.09, 0.98, 0, 0.99, 0, '#c7b08a', { b: 'gloss' });
  for (const s of [-1, 1]) {
    b.cyl(0.19, 0.19, 0.1, 10, s * 0.62, 0.19, 0.46, '#26221e', { rx: Math.PI / 2 });
    b.block(0.07, 1.25, 0.07, s * 0.92, 1, -0.38, '#4a321e');
    b.block(0.07, 1.25, 0.07, s * 0.92, 1, 0.38, '#4a321e');
  }
  for (let i = 0; i < 10; i++) {
    const xx = -1.1 + i * 0.245;
    b.box(0.245, 0.05, 1.45, xx, 2.36, 0.08, i % 2 ? '#f4ead2' : color, { rx: 0.18, b: 'cloth' });
    b.box(0.245, 0.2, 0.03, xx, 2.13, 0.8, i % 2 ? color : '#f4ead2', { b: 'cloth', sway: 0.025 });
  }
  if (signs) b.sign(signs.text(name, { style: 'red', size: 48 }), Math.min(1.7, 0.36 * name.length + 0.3), 0.36, 0, 0.62, 0.44);
  // pots, bowls and goodies
  b.cyl(0.25, 0.22, 0.34, 10, -0.55, 1.2, 0, '#9aa0a4', { b: 'metal' });
  b.cyl(0.27, 0.27, 0.04, 10, -0.55, 1.39, 0, '#c8a368');
  for (let i = 0; i < 9; i++) b.cone(0.1, 0.17, 0.05 + (i % 5) * 0.17, 1.11 + Math.floor(i / 5) * 0.14, 0.1 - Math.floor(i / 5) * 0.12, rng.pick(['#c9a35a', '#e0b86a', '#8fa35a']), { seg: 4 });
  for (let i = 0; i < 4; i++) b.cyl(0.11, 0.07, 0.08, 8, -0.2 + i * 0.28, 1.08, 0.32, '#f2efe6', { b: 'gloss' });
  lantern(b, 0.95, 1.75, 0.55, 0.42, { light: false });
  b.light(0, 1.3, 0.3, 3.4, '#ffad55', 1.1);
  const p = b.world(-0.55, 1.6, 0);
  b.pop();
  return p;
}

/** 掌中木偶 glove puppet stage; returns the world anchor where puppets perform */
export function puppetStage(b, signs) {
  const red = '#a32a1a';
  b.block(4, 1.5, 1.7, 0, 0, 0, '#8a2416', { b: 'gloss' });
  for (let i = -3; i <= 3; i++) b.box(0.4, 0.7, 0.05, i * 0.54, 0.8, 0.87, i % 2 ? '#d8a736' : '#2f7b6e', { b: 'gloss' });
  for (const s of [-1, 1]) {
    b.block(0.22, 2.2, 0.3, s * 1.9, 1.5, 0.65, '#c29332', { b: 'metal' });
    b.block(0.22, 2.2, 0.3, s * 1.9, 1.5, -0.7, red);
    for (let k = 0; k < 4; k++) b.box(0.16, 1.55 - k * 0.12, 0.05, s * (1.7 - k * 0.14), 2.65, 0.68 - (k % 2) * 0.06, k % 2 ? '#c2321f' : '#a82716', { b: 'cloth', sway: 0.012 });
  }
  b.box(3.6, 1.9, 0.08, 0, 2.6, -0.7, '#35213f', { b: 'window', seed: 0.04 });
  for (let i = 0; i < 26; i++) b.sphere(0.04, rng.range(-1.7, 1.7), rng.range(1.9, 3.4), -0.62, '#e8c24a', { b: 'glow', ws: 5, hs: 3 });
  b.box(4.2, 0.5, 0.2, 0, 3.75, 0.68, '#c29332', { b: 'metal' });
  if (signs) b.sign(signs.text('掌中乾坤', { style: 'black', size: 48 }), 1.9, 0.44, 0, 3.75, 0.8);
  gableRoof(b, { w: 4, d: 1.9, y: 4, rise: 0.9, over: 0.45, sideOver: 0.45, lift: 0.5, color: '#c96337' });
  lantern(b, -2.35, 3.1, 0.8, 0.5);
  lantern(b, 2.35, 3.1, 0.8, 0.5);
  b.light(0, 2, 1.8, 5, '#ffc07a', 1.2);
  return b.world(0, 1.5, 0.45);
}

/** 南音 stage: a low platform under the sky with carved screen */
export function nanyinStage(b, signs) {
  b.block(5.4, 0.45, 3.2, 0, 0, 0, '#c4bdae', { b: 'stone' });
  b.block(5, 0.06, 2.9, 0, 0.45, 0, '#9b4a30', { b: 'brick' });
  for (let i = -2; i <= 2; i++) {
    b.box(0.96, 2.1, 0.09, i * 1, 1.55, -1.35, '#6d2a18', { b: 'gloss' });
    b.box(0.74, 1.2, 0.05, i * 1, 1.75, -1.29, '#d9c49a');
    b.torus(0.25, 0.028, i * 1, 1.75, -1.25, '#7a2a18');
    b.box(0.03, 1.2, 0.02, i * 1, 1.75, -1.25, '#7a2a18');
    b.box(0.74, 0.03, 0.02, i * 1, 1.75, -1.25, '#7a2a18');
  }
  if (signs) b.sign(signs.text('御前清音', { style: 'gold', size: 48 }), 2.3, 0.52, 0, 2.9, -1.33);
  for (const s of [-1, 1]) lantern(b, s * 2.75, 2.2, -1.1, 0.65);
  b.light(0, 1, 0.5, 5.5, '#ffcf8a', 1);
}

export function bicycle(b, x, y, z, ry = 0, color = '#2f6f8f') {
  b.push(x, y, z, ry);
  for (const s of [-0.42, 0.42]) {
    b.torus(0.28, 0.03, s, 0.3, 0, '#22201e', { ts: 16 });
    b.cyl(0.04, 0.04, 0.1, 5, s, 0.3, 0, '#9a9a9a', { rx: Math.PI / 2 });
  }
  const P = [[-0.42, 0.3, 0], [-0.08, 0.62, 0], [0.3, 0.62, 0], [0.02, 0.3, 0], [0.42, 0.3, 0]];
  for (const [i, j] of [[0, 1], [1, 2], [2, 3], [3, 1], [0, 3], [2, 4]]) b.rod(P[i], P[j], 0.025, color, { b: 'metal' });
  b.box(0.18, 0.05, 0.09, -0.1, 0.72, 0, '#2a1a10');
  b.rod([0.3, 0.6, 0], [0.34, 0.8, 0], 0.02, color);
  b.box(0.05, 0.04, 0.34, 0.34, 0.81, 0, '#22201e');
  b.pop();
}

export function well(b, x, y, z) {
  b.cyl(0.6, 0.65, 0.55, 8, x, y + 0.27, z, '#b5ae9f', { b: 'stone', open: true });
  b.torus(0.6, 0.09, x, y + 0.55, z, '#c7c0b1', { rx: Math.PI / 2, b: 'stone', ts: 8 });
  b.cyl(0.52, 0.52, 0.05, 8, x, y + 0.28, z, '#27444a', { b: 'gloss' });
}

export function laundry(b, x0, z0, x1, z1, y = 1.7) {
  b.block(0.09, y, 0.09, x0, 0, z0, '#7a5a3a');
  b.block(0.09, y, 0.09, x1, 0, z1, '#7a5a3a');
  b.rod([x0, y, z0], [x1, y, z1], 0.016, '#d8d0bc', { seg: 3 });
  const len = Math.hypot(x1 - x0, z1 - z0);
  const ry = -Math.atan2(z1 - z0, x1 - x0);
  for (let s = 0.5; s < len - 0.4; s += rng.range(0.55, 0.85)) {
    const t = s / len;
    const h = rng.range(0.35, 0.75);
    b.box(rng.range(0.3, 0.5), h, 0.03, x0 + (x1 - x0) * t, y - h / 2 - 0.02, z0 + (z1 - z0) * t, rng.pick(['#eef0f2', '#e0604a', '#3f74a8', '#efc458', '#5f9a72', '#d88aa8']), { ry, b: 'cloth', sway: 0.07 });
  }
}

/** street sign on two posts */
export function signPost(b, signs, x, y, z, text, sub, ry = 0) {
  b.push(x, y, z, ry);
  for (const s of [-0.7, 0.7]) b.cyl(0.05, 0.06, 1.7, 6, s, 0.85, 0, '#4a3522', { b: 'metal' });
  const r = signs.text(text, { style: 'blue', size: 56, sub });
  b.box(1.64, 1.6 / r.aspect + 0.06, 0.08, 0, 1.55, 0, '#1a2c44');
  b.sign(r, 1.6, 1.6 / r.aspect, 0, 1.55, 0.05);
  b.sign(r, 1.6, 1.6 / r.aspect, 0, 1.55, -0.05, { ry: Math.PI });
  b.pop();
}

export function basket(b, x, y, z, fill = '#d8d2c4', s = 1) {
  b.cyl(0.34 * s, 0.24 * s, 0.28 * s, 9, x, y + 0.14 * s, z, '#b08a4f');
  for (let i = 0; i < 11; i++)
    b.sphere(0.09 * s, x + rng.range(-0.2, 0.2) * s, y + (0.28 + rng() * 0.07) * s, z + rng.range(-0.2, 0.2) * s, fill, { sy: 0.55, ws: 6, hs: 4, j: 0.15 });
}

/** granite embankment blocks along a polyline, following the water's edge */
export function embankment(b, pts, y = 0.02, spacing = 1.1) {
  for (let i = 1; i < pts.length; i++) {
    const [ax, az] = pts[i - 1], [cx, cz] = pts[i];
    const len = Math.hypot(cx - ax, cz - az);
    const n = Math.max(1, Math.round(len / spacing));
    const ry = -Math.atan2(cz - az, cx - ax);
    for (let k = 0; k < n; k++) {
      const t = (k + 0.5) / n;
      b.box(len / n - 0.04, 0.85, 0.5, ax + (cx - ax) * t, y - 0.3, az + (cz - az) * t, rng.pick(['#b4ad9e', '#a8a193', '#bcb5a6']), { ry, b: 'stone' });
    }
  }
}
