// 红砖古厝 red-brick Minnan houses, courtyard compounds, shop houses and Xunpu oyster-shell walls.
import { rng } from '../util/rng.js';
import { gableRoof, lantern } from './arch.js';

const BRICK = ['#b5472f', '#a93f2a', '#bd5236', '#9f3b29', '#b84d33'];
const ROOF = ['#c2603c', '#b5523a', '#c96b43', '#ad4a35'];
const GRANITE = '#cfc8ba';

/** 出砖入石: the salvaged stone-and-brick patchwork on side walls */
function stoneInBrick(b, x, d, h) {
  for (let y = 0.55; y < h - 0.25; y += 0.34) {
    let z = -d / 2 + 0.15 + rng() * 0.3;
    while (z < d / 2 - 0.4) {
      const l = rng.range(0.22, 0.6);
      if (rng() < 0.55) b.box(0.07, rng.range(0.18, 0.3), l, x, y, z + l / 2, rng.pick(['#cbc3b4', '#bab3a6', '#d6cfbf', '#a8a195']), { b: 'stone' });
      z += l + rng.range(0.1, 0.4);
    }
  }
}

function stoneWindow(b, x, y, z, w = 0.8, h = 0.85) {
  b.box(w + 0.22, h + 0.22, 0.1, x, y, z, GRANITE);
  b.box(w, h, 0.06, x, y, z + 0.04, '#2a211b', { b: 'window' });
  const n = 5;
  for (let i = 0; i < n; i++) b.box(0.055, h, 0.06, x - w / 2 + ((i + 0.5) * w) / n, y, z + 0.09, '#b9b2a4');
  b.box(w + 0.36, 0.1, 0.22, x, y - h / 2 - 0.14, z + 0.04, GRANITE);
}

/** Door recess with red couplets. front faces +z at depth z */
export function door(b, signs, z, { w = 1.3, h = 1.9, pair = 0, lanterns = true } = {}) {
  const couplets = [
    ['春风及第', '紫气盈门'],
    ['海滨邹鲁', '泉南佛国'],
    ['花开富贵', '竹报平安'],
    ['一帆风顺', '万事如意'],
  ];
  const tops = ['紫气东来', '五福临门', '吉庆有余', '迎春接福'];
  b.box(w + 0.62, h + 0.55, 0.14, 0, (h + 0.55) / 2 + 0.3, z, GRANITE, { b: 'stone' });
  b.box(w, h, 0.06, 0, h / 2 + 0.32, z + 0.06, '#1d120c');
  for (const s of [-1, 1]) {
    b.box(w / 2 - 0.04, h - 0.06, 0.06, (s * w) / 4, h / 2 + 0.3, z + 0.085, '#7c2415', { b: 'gloss' });
    b.sphere(0.055, s * 0.11, h * 0.55 + 0.3, z + 0.13, '#e8b93c', { ws: 6, hs: 4, b: 'metal' });
  }
  if (signs) {
    const c = couplets[pair % 4];
    [-1, 1].forEach((s, i) => {
      const r = signs.text(c[i], { vertical: true, style: 'couplet', size: 48, border: false });
      b.sign(r, 0.24, h * 0.9, s * (w / 2 + 0.16), h / 2 + 0.34, z + 0.1);
    });
    const t = signs.text(tops[pair % 4], { style: 'couplet', size: 48, border: false });
    b.sign(t, w * 0.95, 0.26, 0, h + 0.54, z + 0.1);
  }
  b.box(w + 0.8, 0.16, 0.5, 0, 0.38, z + 0.2, GRANITE, { b: 'stone' });
  b.box(w + 1.1, 0.14, 0.75, 0, 0.23, z + 0.3, '#bdb6a8', { b: 'stone' });
  if (lanterns) for (const s of [-1, 1]) lantern(b, s * (w / 2 + 0.52), h + 0.05, z + 0.42, 0.55, { sway: 0.07 });
}

export function hokkienHouse(b, signs, o = {}) {
  const { w = 6, d = 4, h = 2.7, front = true, pair = Math.floor(rng() * 4), lanterns = true, roof = rng.pick(ROOF), stonework = true, windows = true } = o;
  const brick = rng.pick(BRICK);
  b.block(w + 0.34, 0.34, d + 0.34, 0, 0, 0, GRANITE, { b: 'stone' });
  b.block(w, h - 0.3, d, 0, 0.3, 0, brick, { b: 'brick' });
  // granite dado and painted 水车堵 frieze under the eaves
  b.box(w + 0.05, 0.5, d + 0.05, 0, 0.62, 0, '#c4bdae', { b: 'stone' });
  b.box(w + 0.06, 0.12, d + 0.06, 0, h - 0.3, 0, '#e9dfc6');
  b.box(w + 0.08, 0.07, d + 0.08, 0, h - 0.19, 0, '#2f7b6e');
  for (const s of [-1, 1]) {
    if (stonework) stoneInBrick(b, (s * w) / 2 + s * 0.01, d, h - 0.35);
  }
  if (front) {
    door(b, signs, d / 2 + 0.02, { h: Math.min(1.75, h - 0.85), w: 1.15, pair, lanterns: lanterns && w > 4.2 });
    if (windows && w >= 4.6) for (const s of [-1, 1]) stoneWindow(b, s * (w / 2 - 0.85), 1.55, d / 2 + 0.01, 0.65, 0.72);
  }
  if (windows) {
    // back and side windows that glow at night
    b.box(0.62, 0.6, 0.06, -w / 4, 1.5, -d / 2 - 0.02, '#2a211b', { b: 'window' });
    b.box(0.62, 0.6, 0.06, w / 4, 1.5, -d / 2 - 0.02, '#2a211b', { b: 'window' });
    for (const s of [-1, 1]) b.box(0.08, 0.55, 0.55, s * (w / 2 + 0.04), 1.55, rng.range(-0.4, 0.4), '#2a211b', { b: 'window' });
  }
  const ridge = gableRoof(b, {
    w, d, y: h, rise: d * 0.3 + 0.2, color: roof, gable: brick, over: 0.55,
    sideOver: 0.25, lift: 0.28, swallow: true, ridge: rng.pick(['#8e3426', '#7d2b22', '#8a4a32']),
  });
  return ridge;
}

/** 三合院: main hall at the back, two wings, a front wall with a gate. front = +z, footprint w x d */
export function compound(b, signs, o = {}) {
  const { w = 11.5, d = 9, variant = 0 } = o;
  const mw = w * 0.82, md = d * 0.4;
  b.at([0, 0, -d / 2 + md / 2 + 0.2, 0], () => hokkienHouse(b, signs, { w: mw, d: md, h: 3, pair: variant }));
  const wingL = d * 0.5, wingW = w * 0.23;
  for (const s of [-1, 1])
    b.at([s * (w / 2 - wingW / 2 - 0.1), 0, -d / 2 + md + 0.55 + wingL / 2, s * -Math.PI / 2], () =>
      hokkienHouse(b, signs, { w: wingL, d: wingW, h: 2.35, front: true, lanterns: false, windows: false, stonework: rng() < 0.6 }),
    );
  // courtyard paving
  b.block(w - wingW * 2 - 0.4, 0.08, d * 0.48, 0, 0, d * 0.16, '#b26a4c', { b: 'brick' });
  // front wall with a small gatehouse
  const gz = d / 2 - 0.25;
  const side = (w - 2.4) / 2;
  for (const s of [-1, 1]) {
    b.block(side, 0.25, 0.42, s * (1.2 + side / 2), 0, gz, GRANITE, { b: 'stone' });
    b.block(side, 1.05, 0.28, s * (1.2 + side / 2), 0.25, gz, rng.pick(BRICK), { b: 'brick' });
    b.box(side + 0.1, 0.16, 0.46, s * (1.2 + side / 2), 1.37, gz, '#8e3426', { b: 'tile' });
    for (let k = 0; k < 3; k++) b.box(0.34, 0.34, 0.06, s * (1.7 + k * (side - 0.9) / 2), 0.82, gz + 0.16, '#2f7b6e', { b: 'gloss' });
  }
  for (const s of [-1, 1]) b.block(0.42, 2, 0.5, s * 0.98, 0, gz, rng.pick(BRICK), { b: 'brick' });
  b.at([0, 0, gz, 0], () => gableRoof(b, { w: 2.3, d: 0.8, y: 2.05, rise: 0.5, over: 0.3, sideOver: 0.22, row: 0.34, color: rng.pick(ROOF) }));
  if (signs) {
    const names = ['陇西衍派', '九牧传芳', '清河衍派', '颍川衍派', '延陵衍派', '紫云衍派'];
    b.sign(signs.text(names[variant % names.length], { style: 'black', size: 48 }), 1.35, 0.36, 0, 1.84, gz + 0.27);
  }
  lantern(b, -0.75, 1.55, gz + 0.45, 0.45);
  lantern(b, 0.75, 1.55, gz + 0.45, 0.45);
}

/** low shop-house along West Street; front faces +z */
export function shopHouse(b, signs, o) {
  const { w = 4, d = 3.4, h = 2.9, name = '茶', style = 'black', awning = null } = o;
  const wall = rng.pick(['#b5472f', '#a94a34', '#d9cdb4', '#b85a3b', '#cdb692', '#a8422c']);
  b.block(w, 0.2, d, 0, 0, 0, GRANITE, { b: 'stone' });
  // hollow front: back wall + sides + lintel
  b.block(w, h, 0.25, 0, 0.2, -d / 2 + 0.12, wall, { b: 'brick' });
  for (const s of [-1, 1]) b.block(0.26, h, d, s * (w / 2 - 0.13), 0.2, 0, wall, { b: 'brick' });
  b.box(w, 0.75, 0.3, 0, h - 0.12, d / 2 - 0.15, wall, { b: 'brick' });
  b.box(w - 0.5, 0.07, d - 0.5, 0, h - 0.5, 0, '#5a3a24');
  // warm interior
  b.box(w - 0.55, 1.75, 0.05, 0, 1.15, -d / 2 + 0.3, '#7b5233', { b: 'window', seed: 0.2 });
  b.block(w - 1.3, 0.7, 0.5, -0.25, 0.2, d / 2 - 0.75, '#74452a');
  for (let i = 0; i < 9; i++)
    b.box(rng.range(0.14, 0.3), rng.range(0.14, 0.32), 0.22, -w / 2 + 0.7 + rng() * (w - 1.8), 1.02, d / 2 - 0.72, rng.pick(['#e0b04a', '#c84a2e', '#3f7f6a', '#efe3c4', '#8c5a36']));
  for (let k = 0; k < 2; k++) {
    b.box(w - 0.9, 0.06, 0.3, 0, 1.25 + k * 0.48, -d / 2 + 0.46, '#5a3a24');
    for (let x = -w / 2 + 0.65; x < w / 2 - 0.55; x += 0.33)
      b.cyl(0.09, 0.11, 0.26, 6, x, 1.41 + k * 0.48, -d / 2 + 0.46, rng.pick(['#6f8f5a', '#a8552f', '#d8c8a0', '#425e7a', '#8a2f25']), { b: 'gloss' });
  }
  // shutters folded at the sides
  for (const s of [-1, 1])
    for (let k = 0; k < 3; k++) b.box(0.1, 1.9, 0.09, s * (w / 2 - 0.34 - k * 0.12), 1.15, d / 2 - 0.02, k % 2 ? '#6b2f1d' : '#7d3822');
  if (signs) {
    const r = signs.text(name, { style, size: 72 });
    const bw = Math.min(w - 0.7, 0.62 * r.aspect);
    b.sign(r, bw, bw / r.aspect, 0, h - 0.1, d / 2 + 0.03);
    if (rng() < 0.75) {
      const v = signs.text(name.slice(0, 4), { vertical: true, style: rng.pick(['red', 'black', 'green', 'white']), size: 64 });
      const vh = Math.min(1.7, 0.42 / v.aspect);
      const sx = (rng() < 0.5 ? -1 : 1) * (w / 2 - 0.1);
      b.box(0.05, 0.05, 0.55, sx, h - 0.35, d / 2 + 0.28, '#3a2a18', { b: 'metal' });
      b.sign(v, vh * v.aspect, vh, sx, h - 0.4 - vh / 2, d / 2 + 0.45, { ry: Math.PI / 2, sway: 0.015 });
    }
  }
  if (awning) {
    for (let i = 0; i < 9; i++)
      b.box((w - 0.4) / 9, 0.05, 1.0, -(w - 0.4) / 2 + ((i + 0.5) * (w - 0.4)) / 9, h - 0.62, d / 2 + 0.45, i % 2 ? '#f3ead4' : awning, { rx: 0.32, b: 'cloth', sway: 0.008 });
  }
  b.light(0, 1.2, d / 2 + 0.9, 3.6, '#ffb062', 1);
  gableRoof(b, { w: w - 0.1, d, y: h + 0.2, rise: 1.05, over: 0.5, sideOver: 0.1, lift: 0.12, row: 0.38, color: rng.pick(ROOF), gable: wall, swallow: rng() < 0.5 });
}

/** 蚵壳厝: Xunpu house armoured in oyster shells */
export function oysterHouse(b, signs, o = {}) {
  const { w = 4.6, d = 3.4, h = 2.4, name = null } = o;
  b.block(w + 0.2, 0.45, d + 0.2, 0, 0, 0, '#bdb5a5', { b: 'stone' });
  b.block(w, h - 0.4, d, 0, 0.4, 0, '#8d7a66', { b: 'matte' });
  const shells = ['#e7e0d2', '#d6cfc2', '#c9c3b9', '#efe9dc', '#b9b4ac'];
  const face = (len, ox, oz, ry) => {
    b.at([ox, 0, oz, ry], () => {
      for (let row = 0, y = 0.62; y < h - 0.2; y += 0.17, row++)
        for (let x = -len / 2 + 0.16 + (row % 2) * 0.1; x < len / 2 - 0.1; x += 0.21)
          b.sphere(0.13, x, y, 0.01, rng.pick(shells), { ws: 5, hs: 3, sy: 0.75, sz: 0.42, rx: -0.55, j: 0.1 });
    });
  };
  face(w, 0, d / 2, 0);
  face(w, 0, -d / 2, Math.PI);
  face(d, w / 2, 0, Math.PI / 2);
  face(d, -w / 2, 0, -Math.PI / 2);
  // red-brick trim around corners, door and windows
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.block(0.34, h - 0.3, 0.34, sx * (w / 2), 0.3, sz * (d / 2), '#b5472f', { b: 'brick' });
  b.box(1.15, 1.75, 0.16, 0, 1.2, d / 2 + 0.08, '#b5472f', { b: 'brick' });
  b.box(0.8, 1.5, 0.1, 0, 1.08, d / 2 + 0.16, '#3d1f14', { b: 'gloss' });
  for (const s of [-1, 1]) {
    b.box(0.82, 0.82, 0.14, s * (w / 2 - 0.9), 1.45, d / 2 + 0.07, '#b5472f', { b: 'brick' });
    b.box(0.55, 0.55, 0.08, s * (w / 2 - 0.9), 1.45, d / 2 + 0.14, '#2a211b', { b: 'window' });
    b.box(0.04, 0.55, 0.04, s * (w / 2 - 0.9), 1.45, d / 2 + 0.2, '#b9b2a4');
    b.box(0.55, 0.04, 0.04, s * (w / 2 - 0.9), 1.45, d / 2 + 0.2, '#b9b2a4');
  }
  if (signs && name) b.sign(signs.text(name, { style: 'white', size: 48 }), 1.3, 0.36, 0, h - 0.05, d / 2 + 0.2);
  gableRoof(b, { w, d, y: h + 0.02, rise: 1.15, color: rng.pick(ROOF), gable: '#8d7a66', lift: 0.25, over: 0.5 });
  lantern(b, 0.75, 1.75, d / 2 + 0.42, 0.45);
  b.light(0, 1, d / 2 + 0.8, 3.2);
}
