// 骑楼: the Nanyang-style arcade shophouses of Zhongshan Road. Front faces +z.
import { rng } from '../util/rng.js';
import { archedWall, lantern, gableRoof } from './arch.js';

const PAINT = ['#d9a47f', '#e6cfa3', '#b96a4e', '#c9d3c2', '#e2b7a0', '#d7c4a3', '#a95842', '#ecdcbc', '#c78d6b'];
const SHUTTER = ['#3f6f5e', '#57806d', '#35566b', '#7c4a32', '#6b8a74'];
const ROOF = ['#b5523a', '#a8452f', '#c0603e'];

export function qilou(b, signs, o) {
  const { w = 6, d = 4.8, floors = 2, name = '南北干货', style = 'black', idx = 0 } = o;
  const paint = PAINT[idx % PAINT.length];
  const trim = paint === '#ecdcbc' ? '#c79a72' : '#efe5cf';
  const shutter = rng.pick(SHUTTER);
  const gh = 2.55, fh = 1.75;
  const H = gh + floors * fh;
  const fz = d / 2;
  // ground floor: arcade walkway behind a row of arches
  b.block(w, 0.14, d, 0, 0, 0, '#b9ae9a', { b: 'stone' });
  const bays = w > 5 ? 3 : 2;
  const bw = w / bays;
  const openings = [];
  for (let i = 0; i < bays; i++) openings.push({ x: -w / 2 + bw * (i + 0.5), w: bw - 0.5, h: gh - 0.35, pointed: false });
  archedWall(b, { w, h: gh, depth: 0.42, openings, color: paint, z: fz - 0.42 });
  for (let i = 0; i <= bays; i++) {
    const x = -w / 2 + bw * i;
    b.block(0.46, 0.3, 0.55, x, 0, fz - 0.2, '#b7ae9c', { b: 'stone' });
    b.box(0.5, 0.14, 0.56, x, gh - 0.35 - (bw - 0.5) / 2, fz - 0.2, trim);
  }
  for (let i = 0; i < bays; i++) b.box(0.16, 0.26, 0.5, -w / 2 + bw * (i + 0.5), gh - 0.32, fz - 0.18, trim);
  b.block(w, gh, 0.25, 0, 0, fz - 2.1, '#8a5c3e', { b: 'brick' });
  for (const s of [-1, 1]) b.block(0.22, gh, d, s * (w / 2 - 0.11), 0, 0, paint);
  b.block(w, gh, d - 2.3, 0, 0, -1.15, paint);
  // shop front
  b.box(w - 1.1, 1.5, 0.06, 0, 0.9, fz - 1.95, '#9a6a42', { b: 'window', seed: 0.15 });
  for (let x = -w / 2 + 0.9; x < w / 2 - 0.6; x += 0.42) {
    b.block(0.32, rng.range(0.45, 0.8), 0.32, x, 0.14, fz - 1.6, '#74482c');
    b.sphere(0.16, x, 0.98, fz - 1.6, rng.pick(['#e2a33a', '#c5462c', '#88a44c', '#f0e2bd', '#a5603a']), { ws: 6, hs: 4 });
  }
  if (signs) {
    const r = signs.text(name, { style, size: 72 });
    const sw = Math.min(w - 1, 0.55 * r.aspect);
    b.sign(r, sw, sw / r.aspect, 0, gh - 0.02, fz + 0.06);
  }
  for (let i = 1; i < bays; i++) lantern(b, -w / 2 + bw * i, gh - 0.8, fz + 0.28, 0.46, { sway: 0.08 });
  b.light(0, 1.2, fz + 0.4, 4, '#ffb466', 1);
  // cornice
  b.box(w + 0.16, 0.2, d + 0.3, 0, gh + 0.1, 0.05, trim);

  // upper floors
  for (let f = 0; f < floors; f++) {
    const y = gh + 0.2 + f * fh;
    b.block(w, fh - 0.2, d, 0, y, 0, paint);
    b.box(w + 0.14, 0.16, d + 0.26, 0, y + fh - 0.12, 0.04, trim);
    const nw = bays + 1;
    for (let i = 0; i < nw; i++) {
      const x = -w / 2 + (w / nw) * (i + 0.5);
      b.box(0.66, 1.02, 0.08, x, y + 0.72, fz + 0.01, trim);
      b.box(0.5, 0.88, 0.06, x, y + 0.7, fz + 0.05, '#2b2620', { b: 'window' });
      b.box(0.04, 0.88, 0.05, x, y + 0.7, fz + 0.1, shutter);
      const open = rng() < 0.45;
      for (const s of [-1, 1]) b.box(0.25, 0.88, 0.05, x + s * (open ? 0.42 : 0.128), y + 0.7, fz + (open ? 0.16 : 0.09), open || rng() < 0.3 ? shutter : '#2f3f38', open ? { ry: s * 0.5 } : {});
      b.dome(0.34, x, y + 1.24, fz + 0.02, trim, { sy: 0.55, sz: 0.3 });
    }
    // pilasters
    for (let i = 0; i <= bays; i++) b.block(0.2, fh - 0.2, 0.14, -w / 2 + bw * i, y, fz + 0.04, trim);
    // balcony with railing on the first upper floor of some houses
    if (f === 0 && idx % 2 === 0) {
      b.box(w - 0.3, 0.1, 0.55, 0, y + 0.05, fz + 0.3, trim);
      for (let x = -w / 2 + 0.3; x <= w / 2 - 0.25; x += 0.22) b.block(0.05, 0.45, 0.05, x, y + 0.1, fz + 0.54, '#2f4a42');
      b.box(w - 0.3, 0.07, 0.09, 0, y + 0.58, fz + 0.54, '#2f4a42');
      for (let k = 0; k < 4; k++) pottedPlant(b, rng.range(-w / 2 + 0.5, w / 2 - 0.5), y + 0.1, fz + 0.36, 0.55);
    } else if (rng() < 0.55) {
      // laundry pole
      const y1 = y + 0.95;
      b.rod([-w / 2 + 0.4, y1, fz + 0.45], [w / 2 - 0.4, y1, fz + 0.45], 0.022, '#c9b37a', { seg: 4 });
      for (let x = -w / 2 + 0.8; x < w / 2 - 0.7; x += rng.range(0.55, 0.9))
        b.box(rng.range(0.3, 0.45), rng.range(0.3, 0.62), 0.04, x, y1 - 0.28, fz + 0.45, rng.pick(['#e8ecf0', '#d95a46', '#4a78a8', '#e9c65a', '#6aa17a']), { b: 'cloth', sway: 0.04 });
    }
  }
  // parapet and pediment (山花)
  b.box(w + 0.2, 0.22, d + 0.34, 0, H + 0.3, 0.05, trim);
  b.block(w, 0.5, 0.2, 0, H + 0.38, fz - 0.1, paint);
  for (let x = -w / 2 + 0.3; x < w / 2 - 0.1; x += 0.36) b.cyl(0.07, 0.09, 0.32, 6, x, H + 0.6, fz + 0.04, trim);
  b.box(w, 0.12, 0.3, 0, H + 0.94, fz - 0.08, trim);
  for (let i = 0; i <= bays; i++) {
    b.block(0.26, 1.05, 0.3, -w / 2 + bw * i, H + 0.38, fz - 0.08, paint);
    b.sphere(0.14, -w / 2 + bw * i, H + 1.56, fz - 0.08, trim, { ws: 6, hs: 5 });
  }
  b.block(2.2, 0.55, 0.22, 0, H + 0.95, fz - 0.1, paint);
  b.dome(1.1, 0, H + 1.5, fz - 0.1, paint, { sy: 0.6, sz: 0.12 });
  b.torus(1.12, 0.09, 0, H + 1.5, fz - 0.08, trim, { arc: Math.PI, sy: 0.6 });
  if (signs) {
    const years = ['1923', '1928', '1931', '1925', '1934', '1919'];
    b.sign(signs.text(years[idx % years.length], { style: 'white', size: 48 }), 0.9, 0.36, 0, H + 1.28, fz + 0.05);
  }
  // roof: most arcade houses keep a red-tiled roof behind the showy parapet, others a terrace
  const top = H + 0.41;
  if (idx % 3 !== 1) {
    b.at([0, 0, -0.45, 0], () => gableRoof(b, { w: w - 0.5, d: d - 2, y: top + 0.25, rise: 1.05, over: 0.4, sideOver: 0.1, lift: 0.14, row: 0.44, swallow: idx % 2 === 0, color: rng.pick(ROOF), gable: paint }));
    b.block(w - 0.5, 0.3, d - 2, 0, top, -0.45, paint);
  } else {
    b.block(w - 0.2, 0.06, d - 0.2, 0, top - 0.02, -0.05, '#b0705a', { b: 'brick' });
    for (const s of [-1, 1]) b.block(0.18, 0.4, d - 0.1, s * (w / 2 - 0.1), top, 0, paint);
    b.block(w - 0.1, 0.4, 0.18, 0, top, -d / 2 + 0.08, paint);
    if (rng() < 0.7) {
      const x = rng.range(-w / 3, w / 3);
      b.cyl(0.5, 0.5, 0.8, 10, x, top + 0.75, -d / 4, '#b9c2c6', { b: 'metal' });
      for (const s of [-0.3, 0.3]) b.block(0.08, 0.36, 0.08, x + s, top, -d / 4, '#555555');
    }
    b.block(1.3, 0.95, 1.1, -w / 2 + 1, top, 0.4, paint);
    b.box(1.5, 0.12, 1.3, -w / 2 + 1, top + 1, 0.4, '#a8442f', { b: 'tile' });
    for (let k = 0; k < 9; k++) pottedPlant(b, rng.range(-w / 2 + 0.4, w / 2 - 0.4), top, rng.range(-d / 2 + 0.4, d / 2 - 0.8), rng.range(0.7, 1.2));
    const z = d / 2 - 1.1;
    for (const x of [-0.2, w / 2 - 0.5]) b.block(0.06, 0.9, 0.06, x, top, z, '#6a4a2a');
    for (let x = 0.15; x < w / 2 - 0.6; x += 0.5)
      b.box(0.34, rng.range(0.3, 0.55), 0.03, x, top + 0.62, z, rng.pick(['#e8ecf0', '#d95a46', '#4a78a8', '#e9c65a']), { b: 'cloth', sway: 0.05 });
  }
}

export function pottedPlant(b, x, y, z, s = 1) {
  b.cyl(0.16 * s, 0.11 * s, 0.26 * s, 7, x, y + 0.13 * s, z, rng.pick(['#a8552f', '#2f5f7a', '#8c5a3a', '#d8d0bc']), { b: 'gloss' });
  const flower = rng() < 0.3;
  for (let i = 0; i < 5; i++)
    b.ico(rng.range(0.09, 0.16) * s, x + rng.range(-0.1, 0.1) * s, y + (0.34 + rng() * 0.2) * s, z + rng.range(-0.1, 0.1) * s,
      flower && i > 2 ? rng.pick(['#e0368a', '#e8452f', '#f2a5c0']) : rng.pick(['#3f7a3a', '#55913f', '#2f6436']), { b: 'foliage', sway: 0.012 });
}
