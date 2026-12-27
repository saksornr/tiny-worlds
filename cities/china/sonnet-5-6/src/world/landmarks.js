// The places that make Quanzhou unmistakable.
import { lerp, rng } from '../util/rng.js';
import { gableRoof, hipRoof, octRoof, lantern, railing, archedWall, dougong, dragons } from './arch.js';

const STONE = '#a9a292';
const STONE_D = '#8b8476';
const GRANITE = '#cfc8ba';
const RED = '#a6301f';

export function stoneLion(b, x, y, z, ry = 0, s = 1) {
  b.push(x, y, z, ry, s);
  const c = '#bfb8a9';
  b.block(0.6, 0.4, 0.7, 0, 0, 0, '#a59e8f', { b: 'stone' });
  b.sphere(0.27, 0, 0.62, -0.06, c, { sz: 1.15 });
  b.sphere(0.2, 0, 0.98, 0.14, c);
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    b.sphere(0.085, Math.cos(a) * 0.17, 0.98 + Math.sin(a) * 0.17, 0.08, '#aea797', { ws: 6, hs: 4 });
  }
  b.box(0.16, 0.1, 0.12, 0, 0.92, 0.33, c);
  for (const k of [-1, 1]) {
    b.cyl(0.07, 0.08, 0.42, 6, k * 0.15, 0.6, 0.18, c);
    b.sphere(0.035, k * 0.07, 1.04, 0.32, '#2b2620', { ws: 5, hs: 3 });
    b.sphere(0.06, k * 0.14, 1.16, 0.12, c, { ws: 5, hs: 4 });
  }
  b.sphere(0.1, 0.17, 0.48, 0.33, '#a59e8f', { ws: 6, hs: 4 });
  b.pop();
}

/** bronze tripod incense burner; returns world position for smoke */
export function censer(b, x, y, z, s = 1) {
  b.push(x, y, z, 0, s);
  const c = '#8a6a32';
  b.block(1.9, 0.25, 1.4, 0, 0, 0, '#b9b2a4', { b: 'stone' });
  for (const [lx, lz] of [[-0.55, 0.3], [0.55, 0.3], [0, -0.42]]) b.cyl(0.13, 0.09, 0.55, 6, lx, 0.5, lz, c, { b: 'metal' });
  b.cyl(0.82, 0.55, 0.62, 12, 0, 1.05, 0, c, { b: 'metal' });
  b.torus(0.82, 0.09, 0, 1.36, 0, '#a9853f', { rx: Math.PI / 2, b: 'metal' });
  for (const k of [-1, 1]) b.torus(0.2, 0.05, k * 0.82, 1.5, 0, c, { b: 'metal' });
  b.cyl(0.7, 0.7, 0.04, 12, 0, 1.34, 0, '#b9ad9a');
  for (let i = 0; i < 26; i++) {
    const a = rng() * 6.3, r = Math.sqrt(rng()) * 0.55;
    const h = rng.range(0.4, 0.75);
    b.cyl(0.012, 0.012, h, 3, Math.cos(a) * r, 1.34 + h / 2, Math.sin(a) * r, '#b4452a');
    b.sphere(0.022, Math.cos(a) * r, 1.34 + h, Math.sin(a) * r, '#ff8a2a', { b: 'glow', ws: 4, hs: 3 });
  }
  const p = b.world(0, 2.1, 0);
  b.light(0, 1.2, 0, 3.2, '#ff9a4a', 0.7);
  b.pop();
  return p;
}

/* ------------------------------------------------------------------ 东西塔 */
export function pagoda(b, { east = true } = {}) {
  const S = east ? 1.06 : 0.99;
  b.push(0, 0, 0, 0, S);
  // double plinth with stairs
  b.cyl(5.6, 5.9, 0.5, 8, 0, 0.25, 0, '#bdb6a6', { b: 'stone', ry: Math.PI / 8 });
  b.cyl(4.9, 5.1, 0.6, 8, 0, 0.8, 0, '#aaa393', { b: 'flood', ry: Math.PI / 8 });
  for (let k = 0; k < 4; k++) {
    b.push(0, 0, 0, (k * Math.PI) / 2);
    for (let i = 0; i < 4; i++) b.box(1.5, 0.26, 0.34, 0, 0.13 + i * 0.26, 5.95 - i * 0.3, '#c7c0b0', { b: 'stone' });
    b.pop();
  }
  const railPts = [];
  for (let i = 0; i <= 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    railPts.push([Math.cos(a) * 4.65, 1.1, Math.sin(a) * 4.65]);
  }
  railing(b, railPts, 0.62, '#c9c2b2', { step: 1.15, bkt: 'flood', post: 0.14 });

  let y = 1.1;
  for (let lv = 0; lv < 5; lv++) {
    const R = 3.35 - lv * 0.26; // circum-radius of the octagonal body
    const H = 3.25 - lv * 0.17;
    const face = R * Math.cos(Math.PI / 8);
    b.cyl(R, R * 1.02, H, 8, 0, y + H / 2, 0, STONE, { b: 'flood', ry: Math.PI / 8 });
    b.cyl(R * 1.05, R * 1.05, 0.22, 8, 0, y + 0.11, 0, STONE_D, { b: 'flood', ry: Math.PI / 8 });
    b.cyl(R * 1.04, R * 1.04, 0.16, 8, 0, y + H - 0.55, 0, '#b9b2a2', { b: 'flood', ry: Math.PI / 8 });
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      b.cyl(0.14, 0.16, H - 0.1, 6, Math.cos(a) * R, y + H / 2, Math.sin(a) * R, '#bcb5a5', { b: 'flood' });
    }
    for (let i = 0; i < 8; i++) {
      // ry turns local +z to face outward
      const ang = (i / 8) * Math.PI * 2;
      b.push(0, y, 0, ang);
      const isDoor = i % 2 === lv % 2;
      if (isDoor) {
        const dw = R * 0.34, dh = H * 0.55;
        b.box(dw + 0.22, dh, 0.14, 0, 0.22 + dh / 2, face + 0.02, '#c1baaa', { b: 'flood' });
        b.box(dw, dh - 0.08, 0.06, 0, 0.22 + dh / 2 - 0.03, face + 0.1, '#2b2019', { b: 'window', seed: 0.05 + (i % 3) * 0.1 });
        b.dome(dw / 2 + 0.11, 0, 0.22 + dh, face + 0.03, '#c1baaa', { sz: 0.18, b: 'flood' });
        b.dome(dw / 2, 0, 0.22 + dh - 0.02, face + 0.11, '#2b2019', { sz: 0.04, b: 'window', seed: 0.05 });
      } else {
        // carved guardian in an arched niche
        const nh = H * 0.55;
        b.box(R * 0.44, nh, 0.08, 0, 0.3 + nh / 2, face + 0.02, '#8d8475', { b: 'flood' });
        b.dome(R * 0.22, 0, 0.3 + nh, face + 0.03, '#8d8475', { sz: 0.18, b: 'flood' });
        for (const k of [-1, 1]) b.box(0.07, nh, 0.13, k * R * 0.23, 0.3 + nh / 2, face + 0.05, '#c6bfae', { b: 'flood' });
        b.torus(R * 0.23, 0.04, 0, 0.3 + nh, face + 0.06, '#c6bfae', { arc: Math.PI, b: 'flood' });
        b.cyl(0.1, 0.25, nh * 0.55, 7, 0, 0.36 + nh * 0.3, face + 0.12, '#cfc7b5', { b: 'flood', sz: 0.6 });
        b.sphere(0.21, 0, 0.3 + nh * 0.6, face + 0.11, '#cfc7b5', { b: 'flood', sy: 0.55, sz: 0.55, ws: 7, hs: 5 });
        b.sphere(0.11, 0, 0.3 + nh * 0.8, face + 0.14, '#d9d2c0', { b: 'flood', ws: 7, hs: 5 });
        b.box(R * 0.42, 0.12, 0.2, 0, 0.28, face + 0.1, '#b9b2a2', { b: 'flood' });
      }
      // stone brackets carrying the eave
      for (const bx of [-R * 0.24, 0, R * 0.24]) {
        b.box(0.14, 0.14, 0.34, bx, H - 0.34, face + 0.12, '#bcb5a4', { b: 'flood' });
        b.box(0.34, 0.11, 0.2, bx, H - 0.19, face + 0.24, '#aaa393', { b: 'flood' });
        b.box(0.16, 0.11, 0.6, bx, H - 0.06, face + 0.2, '#bcb5a4', { b: 'flood' });
      }
      b.pop();
    }
    y += H;
    const nextR = lv < 4 ? 3.35 - (lv + 1) * 0.26 : 0.6;
    octRoof(b, { ro: R + 1.25, ri: nextR * 0.96, y: y - 0.04, rise: lv < 4 ? 0.55 : 1.7, lift: 0.42, color: '#8f887a' });
    if (lv < 4) {
      // gallery railing on the next floor
      const g = [];
      for (let i = 0; i <= 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        g.push([Math.cos(a) * (nextR + 0.42), y + 0.55, Math.sin(a) * (nextR + 0.42)]);
      }
      railing(b, g, 0.36, '#c6bfae', { step: 0.85, bkt: 'flood', post: 0.08 });
      b.cyl(nextR + 0.5, nextR + 0.4, 0.16, 8, 0, y + 0.52, 0, '#a59e8e', { b: 'flood', ry: Math.PI / 8 });
      y += 0.55;
    } else y += 1.7;
  }
  // 塔刹: the gilded finial, held by eight iron chains
  const base = y - 0.1;
  b.cyl(0.55, 0.85, 0.55, 8, 0, base + 0.2, 0, STONE_D, { b: 'flood' });
  b.cyl(0.09, 0.14, 4.2, 6, 0, base + 2.4, 0, '#6b5325', { b: 'metal' });
  for (let i = 0; i < 7; i++) b.torus(0.56 - i * 0.045, 0.1, 0, base + 0.8 + i * 0.34, 0, '#b98f34', { rx: Math.PI / 2, b: 'metal' });
  b.sphere(0.38, 0, base + 3.45, 0, '#d8ab3f', { b: 'metal', sy: 0.85 });
  b.sphere(0.24, 0, base + 3.95, 0, '#e8bc48', { b: 'metal' });
  b.cone(0.11, 0.8, 0, base + 4.6, 0, '#e8bc48', { b: 'metal' });
  const eaveR = 3.35 - 4 * 0.26 + 1.25;
  const topY = y - 1.7 - 0.04 + 0.42;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const A = [0, base + 3.3, 0];
    const B = [Math.cos(a) * eaveR * 0.97, topY + 0.1, Math.sin(a) * eaveR * 0.97];
    let prev = A;
    for (let k = 1; k <= 6; k++) {
      const t = k / 6;
      const p = [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t - Math.sin(t * Math.PI) * 0.45, A[2] + (B[2] - A[2]) * t];
      b.rod(prev, p, 0.022, '#3b3020', { seg: 3, open: true, b: 'metal' });
      prev = p;
    }
  }
  b.light(0, 0.5, 0, 11, '#ffc37a', 0.85);
  const top = b.world(0, base + 5, 0);
  b.pop();
  return top;
}

/* ------------------------------------------------------------- 开元寺大雄宝殿 */
export function mainHall(b, signs) {
  // two-tier granite terrace
  b.block(21, 0.55, 13.6, 0, 0, 0, '#bfb8a8', { b: 'stone' });
  b.block(19, 0.55, 11.8, 0, 0.55, -0.2, '#cac3b3', { b: 'stone' });
  for (let i = 0; i < 5; i++) b.box(5, 0.22, 0.34, 0, 0.11 + i * 0.22, 7.65 - i * 0.36, '#d3ccbc', { b: 'stone' });
  railing(b, [[-10.2, 0.55, 2], [-10.2, 0.55, 6.5], [-2.8, 0.55, 6.5]], 0.65, '#d6cfbf');
  railing(b, [[10.2, 0.55, 2], [10.2, 0.55, 6.5], [2.8, 0.55, 6.5]], 0.65, '#d6cfbf');
  const y0 = 1.1;
  // walls
  b.block(15.4, 4.2, 6.8, 0, y0, -1, RED, { b: 'brick' });
  // lattice doors and round windows across the facade
  for (let i = -3; i <= 3; i++) {
    const x = i * 2.05;
    b.box(1.62, 3.1, 0.1, x, y0 + 1.55, 2.44, '#6d2313', { b: 'gloss' });
    b.box(1.3, 1.6, 0.06, x, y0 + 2.05, 2.51, '#3a1a0e', { b: 'window', seed: 0.1 + Math.abs(i) * 0.08 });
    for (let k = -2; k <= 2; k++) b.box(0.05, 1.6, 0.03, x + k * 0.26, y0 + 2.05, 2.56, '#c8912f', { b: 'metal' });
    for (let k = -2; k <= 2; k++) b.box(1.3, 0.04, 0.03, x, y0 + 2.05 + k * 0.33, 2.57, '#c8912f', { b: 'metal' });
    b.box(0.04, 3.1, 0.05, x, y0 + 1.55, 2.53, '#2a0f08');
  }
  // colonnade of stone columns with red brackets
  for (let i = 0; i < 8; i++) {
    const x = -7.6 + (15.2 / 7) * i;
    b.cyl(0.38, 0.45, 0.3, 10, x, y0 + 0.15, 4.3, '#9d968a', { b: 'stone' });
    b.cyl(0.24, 0.27, 3.7, 10, x, y0 + 2.1, 4.3, '#d2ccc0', { b: 'stone' });
    dougong(b, x, y0 + 3.85, 4.3, 0, 1.15);
    b.box(0.2, 0.25, 2.1, x, y0 + 4.05, 3.2, RED);
  }
  b.box(15.8, 0.36, 0.3, 0, y0 + 4.02, 4.3, '#7e2416');
  for (let i = 0; i < 14; i++) b.box(0.55, 0.22, 0.34, -7.1 + i * 1.09, y0 + 4.02, 4.34, i % 2 ? '#2e6b5a' : '#c99a35', { b: 'gloss' });
  // lower eaves
  hipRoof(b, { w: 16.2, d: 9.4, y: y0 + 4.5, rise: 1.7, over: 1.2, lift: 0.85, ridgeLen: 14, color: '#c05a34', swallow: false });
  // upper storey
  b.block(12.6, 2.2, 5.6, 0, y0 + 5.6, -0.2, RED, { b: 'brick' });
  for (let i = -4; i <= 4; i++) {
    b.box(0.82, 0.7, 0.08, i * 1.32, y0 + 6.9, 2.64, '#3a1a0e', { b: 'window', seed: 0.2 + (i & 1) * 0.3 });
    b.box(0.04, 0.7, 0.04, i * 1.32, y0 + 6.9, 2.7, '#d6a640', { b: 'metal' });
    dougong(b, i * 1.32 + 0.66, y0 + 7.3, 2.65, 0, 1);
  }
  hipRoof(b, { w: 13.2, d: 6.8, y: y0 + 7.85, rise: 3.1, over: 1.55, lift: 1.05, ridgeLen: 9.4, color: '#c96337', ornament: true });
  if (signs) {
    b.box(4.3, 1.25, 0.16, 0, y0 + 6.55, 3.05, '#c9962f', { b: 'metal', rx: 0.12 });
    b.sign(signs.text('桑莲法界', { style: 'black', size: 96 }), 4.0, 1.02, 0, y0 + 6.55, 3.16, { rx: 0.12 });
  }
  for (const s of [-1, 1]) {
    lantern(b, s * 5.45, y0 + 2.95, 4.75, 0.9);
    lantern(b, s * 1.1, y0 + 2.95, 4.75, 0.9);
    stoneLion(b, s * 3.2, 0.55, 6.2, 0, 1.15);
  }
  b.light(0, 2, 5.5, 9, '#ff9a50', 1);
}

export function mountainGate(b, signs) {
  // 山门 of Kaiyuan temple
  b.block(9.4, 0.3, 4, 0, 0, 0, GRANITE, { b: 'stone' });
  for (const s of [-1, 1]) {
    b.block(2.9, 3, 0.9, s * 3, 0.3, 0, RED, { b: 'brick' });
    b.box(1.4, 1.4, 0.12, s * 3, 1.9, 0.48, GRANITE, { b: 'stone' });
    b.torus(0.48, 0.07, s * 3, 1.9, 0.56, '#2f7b6e', { b: 'gloss' });
  }
  for (const x of [-1.55, 1.55, -4.45, 4.45]) {
    b.cyl(0.21, 0.23, 3.3, 10, x, 1.95, 1.1, '#d2ccc0', { b: 'stone' });
    dougong(b, x, 3.55, 1.1, 0, 1);
  }
  b.box(9.4, 0.5, 1.1, 0, 3.55, 0, '#7e2416');
  if (signs) b.sign(signs.text('开元寺', { style: 'gold', size: 96 }), 2.9, 1.05, 0, 3.5, 1.2);
  hipRoof(b, { w: 9.2, d: 2.8, y: 4.15, rise: 1.6, over: 0.9, lift: 0.75, ridgeLen: 6.4, color: '#c05a34' });
  for (const s of [-1, 1]) {
    lantern(b, s * 2.1, 2.75, 1.45, 0.75);
    stoneLion(b, s * 2.6, 0, 2.3, 0, 1);
  }
}

/** yellow-ochre temple precinct wall with a little tile cap */
export function templeWall(b, x0, z0, x1, z1) {
  const len = Math.hypot(x1 - x0, z1 - z0);
  const ang = -Math.atan2(z1 - z0, x1 - x0);
  b.push((x0 + x1) / 2, 0, (z0 + z1) / 2, ang);
  b.block(len, 0.3, 0.55, 0, 0, 0, GRANITE, { b: 'stone' });
  b.block(len, 1.55, 0.4, 0, 0.3, 0, '#c4683f', { b: 'matte' });
  b.box(len + 0.1, 0.13, 0.62, 0, 1.91, 0, '#57443a', { b: 'tile' });
  b.rod([-len / 2, 2.04, 0], [len / 2, 2.04, 0], 0.12, '#6b5348', { seg: 6 });
  for (let x = -len / 2 + 0.2; x < len / 2; x += 0.45) {
    b.box(0.17, 0.09, 0.72, x, 1.97, 0, '#7a5c4c', { b: 'tile' });
  }
  b.pop();
}

/* -------------------------------------------------------------------- 清净寺 */
export function mosque(b, signs) {
  const G = '#a9a89f';
  const GD = '#7e807c';
  // the pointed-arch gate tower of 1310
  b.push(-3.4, 0, 3.2);
  b.block(6.4, 0.3, 4.2, 0, 0, 0, '#bcb6a8', { b: 'stone' });
  archedWall(b, { w: 5.6, h: 7.2, depth: 0.7, openings: [{ x: 0, w: 3.5, h: 5.9, pointed: true }], color: G, bkt: 'stone', z: 1.0, y: 0.3 });
  archedWall(b, { w: 4.2, h: 6.2, depth: 0.55, openings: [{ x: 0, w: 2.6, h: 4.8, pointed: true }], color: '#8f9089', bkt: 'stone', z: 0.3, y: 0.3 });
  archedWall(b, { w: 3.2, h: 5.2, depth: 0.45, openings: [{ x: 0, w: 1.6, h: 3.3, pointed: true }], color: '#9c9c93', bkt: 'stone', z: -0.35, y: 0.3 });
  b.box(1.9, 3.5, 0.1, 0, 2.0, -0.75, '#2c2118', { b: 'window', seed: 0.12 });
  for (const s of [-1, 1]) b.block(0.9, 7.2, 3.1, s * 2.4, 0.3, -0.4, G, { b: 'stone' });
  b.block(5.6, 1.1, 3.1, 0, 6.4, -0.4, G, { b: 'stone' });
  // the honeycomb half-dome ribs
  for (let k = -3; k <= 3; k++) b.rod([k * 0.42, 5.1, 1.0], [0, 5.95, 0.4], 0.05, '#c6c4ba', { seg: 4 });
  for (let r = 0; r < 3; r++)
    for (let k = -2 + r * 0.5; k <= 2 - r * 0.5; k++) b.dome(0.17, k * 0.46, 4.75 + r * 0.34, 0.92 - r * 0.2, '#d6d3c8', { rx: Math.PI });
  // crenellations
  for (let x = -2.65; x <= 2.7; x += 0.66) for (const z of [-1.8, 1.55]) b.block(0.36, 0.55, 0.3, x, 7.5, z, G, { b: 'stone' });
  for (let z = -1.2; z <= 1.1; z += 0.66) for (const x of [-2.65, 2.65]) b.block(0.3, 0.55, 0.36, x, 7.5, z, G, { b: 'stone' });
  // carved band of angular script
  b.box(5.62, 0.62, 0.08, 0, 6.95, 1.72, GD);
  for (let x = -2.6; x < 2.6; x += 0.17) {
    b.box(0.05, rng.range(0.12, 0.42), 0.04, x, 6.95 + rng.range(-0.08, 0.08), 1.77, '#e1dccb');
    if (rng() < 0.45) b.torus(0.08, 0.022, x + 0.07, 6.82, 1.77, '#e1dccb', { arc: Math.PI * 1.4 });
  }
  // 望月台 moon-watching kiosk
  for (const x of [-1, 1]) for (const z of [-1.2, 0.6]) b.block(0.2, 1.3, 0.2, x, 7.5, z, '#8a5a3a');
  b.at([0, 0, -0.3, 0], () => hipRoof(b, { w: 2.4, d: 2.2, y: 8.8, rise: 1.0, over: 0.45, lift: 0.35, ridgeLen: 0.6, color: '#5f7d6e', ridge: '#3f5b50', swallow: false, row: 0.36 }));
  if (signs) b.sign(signs.text('清净寺', { style: 'stone', size: 72 }), 2.0, 0.7, 0, 6.15, 1.76);
  b.light(0, 2, 2.6, 7, '#ffd08a', 1);
  b.pop();
  // 奉天坛: the roofless stone prayer hall, columns long since fallen
  b.push(3.6, 0, -0.6);
  b.block(8, 0.24, 8.6, 0, 0, 0, '#b9b3a4', { b: 'stone' });
  b.block(8, 3.4, 0.5, 0, 0.24, -4.05, G, { b: 'stone' });
  b.block(0.5, 3.4, 8.6, 3.75, 0.24, 0, G, { b: 'stone' });
  archedWall(b, { w: 8, h: 3, depth: 0.45, openings: [{ x: -2.6, w: 1.1, h: 2.1, pointed: true }, { x: 0, w: 1.1, h: 2.1, pointed: true }, { x: 2.6, w: 1.1, h: 2.1, pointed: true }], color: G, bkt: 'stone', y: 0.24, z: 3.85 });
  archedWall(b, { w: 2.1, h: 3.5, depth: 0.3, openings: [{ x: 0, w: 1.25, h: 2.6, pointed: true }], color: '#b7b5aa', bkt: 'stone', y: 0.24, z: -3.78 });
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 4; j++) {
      const x = -2.6 + i * 1.7, z = -2.4 + j * 1.6;
      b.cyl(0.32, 0.4, 0.28, 10, x, 0.38, z, '#cfc9ba', { b: 'stone' });
      if ((i * 3 + j) % 5 === 0) b.cyl(0.2, 0.22, rng.range(0.8, 2), 8, x, 1.2, z, '#c3bdae', { b: 'stone' });
    }
  b.pop();
}

/* ------------------------------------------------- 关岳庙 / 天后宫 temple halls */
export function minnanTemple(b, signs, { name = '通淮关岳庙', triple = true, w = 12 } = {}) {
  b.block(w + 1.4, 0.5, 8.2, 0, 0, 0, GRANITE, { b: 'stone' });
  for (let i = 0; i < 3; i++) b.box(w * 0.42, 0.17, 0.3, 0, 0.085 + i * 0.165, 4.85 - i * 0.28, '#d5cebe', { b: 'stone' });
  b.block(w, 3.2, 5, 0, 0.5, -1.2, '#b23a22', { b: 'brick' });
  // open front with glowing altar
  b.box(w * 0.34, 2.5, 0.08, 0, 1.85, 1.33, '#8a3a18', { b: 'window', seed: 0.02 });
  b.box(1.1, 1.5, 0.2, 0, 1.6, 1.46, '#c99a2e', { b: 'metal' });
  b.sphere(0.34, 0, 2.62, 1.5, '#e7b64a', { b: 'metal' });
  b.box(2.4, 0.7, 0.8, 0, 0.95, 2.0, '#7a2414', { b: 'gloss' });
  for (let k = -3; k <= 3; k++) b.sphere(0.13, k * 0.3, 1.42, 2.1, rng.pick(['#e8a02f', '#d5412a', '#f0d060']), { ws: 6, hs: 4 });
  for (const s of [-1, 1]) {
    // green-glazed panels and round stone windows
    b.box(w * 0.22, 1.9, 0.12, s * w * 0.33, 1.9, 1.33, '#e0d7c2', { b: 'stone' });
    b.torus(0.62, 0.1, s * w * 0.33, 1.95, 1.46, '#2e7d6c', { b: 'gloss' });
    for (let k = -2; k <= 2; k++) b.box(0.07, 1.1, 0.06, s * w * 0.33 + k * 0.2, 1.95, 1.43, '#3c8a72', { b: 'gloss' });
  }
  // columns: the two central ones wound with stone dragons (蟠龙柱)
  const cols = [-w * 0.46, -w * 0.2, w * 0.2, w * 0.46];
  cols.forEach((x, i) => {
    b.cyl(0.24, 0.27, 3.25, 10, x, 2.1, 2.9, '#cdc6b7', { b: 'stone' });
    b.cyl(0.36, 0.42, 0.28, 10, x, 0.62, 2.9, '#aaa394', { b: 'stone' });
    dougong(b, x, 3.66, 2.9, 0, 1.1);
    if (i === 1 || i === 2)
      for (let t = 0; t < 1; t += 0.022) {
        const a = t * Math.PI * 7;
        b.sphere(0.11 * (1.15 - t * 0.5), x + Math.cos(a) * 0.3, 0.9 + t * 2.5, 2.9 + Math.sin(a) * 0.3, '#8d9a90', { ws: 6, hs: 4 });
      }
  });
  b.box(w + 0.4, 0.45, 0.3, 0, 3.85, 2.9, '#8e2a18');
  for (let i = 0; i < 16; i++) b.box(0.45, 0.28, 0.1, -w * 0.47 + (i * w * 0.94) / 15, 3.85, 3.08, ['#e0ab35', '#2f8170', '#2b6aa0', '#d2502c'][i % 4], { b: 'gloss' });
  if (signs) b.sign(signs.text(name, { style: 'black', size: 72 }), Math.min(4.6, name.length * 0.9), Math.min(4.6, name.length * 0.9) / signs.text(name, { style: 'black', size: 72 }).aspect, 0, 3.35, 3.15);
  if (triple) {
    for (const s of [-1, 1])
      b.at([s * w * 0.34, 0, -0.1, 0], () => {
        gableRoof(b, { w: w * 0.3, d: 5.8, y: 4.05, rise: 1.5, color: '#d0672f', ridge: '#9c3520', lift: 0.55, over: 0.7 });
        smallDragon(b, 5.85, s);
      });
    b.at([0, 0, -0.1, 0], () => {
      b.block(w * 0.38, 1.0, 4.4, 0, 4.0, 0, '#a93420', { b: 'brick' });
      gableRoof(b, { w: w * 0.4, d: 6, y: 5.15, rise: 1.9, color: '#dc7a30', ridge: '#8f2d1c', lift: 0.8, over: 0.8 });
      dragons(b, 7.3, w * 0.22);
    });
  } else {
    hipRoof(b, { w: w + 0.2, d: 6.2, y: 4.15, rise: 2.6, over: 1.1, lift: 1.1, ridgeLen: w * 0.62, color: '#d0672f', ridge: '#8f2d1c', ornament: true });
  }
  for (let i = -3; i <= 3; i++) lantern(b, i * w * 0.14, 3.0, 3.55, 0.6, { light: i % 2 === 0 });
  for (const s of [-1, 1]) stoneLion(b, s * w * 0.33, 0.5, 3.75, 0, 1);
  b.light(0, 1.5, 4.4, 9, '#ff8a3a', 1.1);
}

function smallDragon(b, y, s) {
  for (let i = 0; i < 12; i++) {
    const t = i / 11;
    b.ico(0.16 * (1 - t * 0.6), -s * 1.4 + s * t * 2.2, y + Math.sin(t * 9) * 0.18, 0, '#1f9d7c', { b: 'gloss' });
  }
  b.sphere(0.16, -s * 1.55, y + 0.12, 0, '#e8b52e', { b: 'gloss' });
  for (let k = -1; k <= 1; k++) b.cone(0.07, 0.34, s * 1.0 + k * 0.16, y + 0.2, 0, '#d9461f', { b: 'gloss', rz: -k * 0.6, seg: 4 });
}

/* ------------------------------------------------------------------- 钟楼 */
export function clockTower(b, signs) {
  const cream = '#e9dcc0';
  const red = '#b4492f';
  b.cyl(4.2, 4.4, 0.25, 24, 0, 0.12, 0, '#c5bca8', { b: 'stone' });
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    b.ico(0.26, Math.cos(a) * 3.65, 0.42, Math.sin(a) * 3.65, i % 3 ? '#4f8a3d' : '#d8437c', { b: 'foliage', sway: 0.01 });
  }
  for (let k = 0; k < 4; k++) {
    b.push(0, 0, 0, (k * Math.PI) / 2);
    archedWall(b, { w: 3.4, h: 3.4, depth: 0.4, openings: [{ x: 0, w: 1.9, h: 2.9 }], color: red, bkt: 'brick', y: 0.25, z: 1.3 });
    b.torus(0.98, 0.08, 0, 2.2, 1.73, cream, { arc: Math.PI });
    b.block(0.45, 3.4, 0.45, 1.55, 0.25, 1.55, cream, { b: 'stone' });
    b.pop();
  }
  b.box(3.8, 0.3, 3.8, 0, 3.8, 0, cream);
  b.block(2.7, 3.3, 2.7, 0, 3.9, 0, cream, { b: 'matte' });
  for (let k = 0; k < 4; k++) {
    b.push(0, 0, 0, (k * Math.PI) / 2);
    for (const x of [-1.2, 1.2]) b.block(0.3, 3.3, 0.14, x, 3.9, 1.38, red, { b: 'brick' });
    b.torus(0.92, 0.1, 0, 5.75, 1.39, '#8a6a2e', { b: 'metal' });
    b.box(0.34, 0.9, 0.05, 0, 4.5, 1.37, '#3a2a1c', { b: 'window', seed: 0.2 + k * 0.1 });
    if (signs) b.sign(signs.text(['泉州钟楼', '刺桐古城', '泉南佛国', '海丝起点'][k], { style: 'red', size: 48 }), 1.9, 0.48, 0, 6.95, 1.4);
    b.pop();
  }
  b.box(3.5, 0.3, 3.5, 0, 7.35, 0, red, { b: 'brick' });
  for (const x of [-1, 1]) for (const z of [-1, 1]) b.block(0.22, 1.4, 0.22, x * 1.1, 7.5, z * 1.1, red);
  b.box(1.4, 1.2, 1.4, 0, 8.15, 0, '#5a3a22', { b: 'window', seed: 0.01 });
  hipRoof(b, { w: 2.8, d: 2.8, y: 8.95, rise: 1.5, over: 0.75, lift: 0.6, ridgeLen: 0.3, color: '#c65b33', swallow: false, row: 0.36 });
  b.cyl(0.05, 0.08, 1.4, 5, 0, 11, 0, '#c59a37', { b: 'metal' });
  b.sphere(0.19, 0, 10.9, 0, '#e3b540', { b: 'metal' });
  b.cone(0.14, 0.45, 0.3, 11.6, 0, '#e3b540', { b: 'metal', rz: -Math.PI / 2 });
  for (const x of [-1.6, 1.6]) for (const z of [-1.6, 1.6]) lantern(b, x, 3.05, z, 0.55);
  b.light(0, 1, 0, 10, '#ffd28a', 1.1);
}

/* ------------------------------------------------------------- 老君岩 Laozi */
export function laozi(b) {
  const c = '#b0a48c';
  const c2 = '#9c917b';
  const beard = '#cfc6b0';
  const s = (r, x, y, z, col, o = {}) => b.sphere(r, x, y, z, col, { ws: 16, hs: 11, j: 0.05, b: 'flood', ...o });
  b.cyl(5.4, 6, 0.5, 14, 0, 0.25, 0, '#b8b1a0', { b: 'stone' });
  // folded legs and robe
  s(1, 0, 1.45, 0.2, c2, { sx: 3.5, sy: 1.25, sz: 2.4 });
  for (const k of [-1, 1]) s(1.05, k * 2.45, 1.35, 1.1, c, { sy: 0.8, sz: 1.15, ry: k * 0.5 });
  s(1, 0, 3.1, -0.35, c, { sx: 2.25, sy: 2.2, sz: 1.65 });
  s(1, 0, 4.25, -0.45, c, { sx: 2.3, sy: 1.0, sz: 1.35 });
  // robe folds: shallow carved lines that follow the curve of chest and lap
  const skin = (x, y) => {
    let z = -9;
    for (const [cy, cz, rx, ry, rz] of [[1.45, 0.2, 3.5, 1.25, 2.4], [3.1, -0.35, 2.25, 2.2, 1.65], [4.25, -0.45, 2.3, 1.0, 1.35]]) {
      const q = 1 - (x / rx) ** 2 - ((y - cy) / ry) ** 2;
      if (q > 0) z = Math.max(z, cz + rz * Math.sqrt(q));
    }
    return z;
  };
  const crease = (from, to, sag, w = 0.03) => {
    let prev = null;
    for (let i = 0; i <= 9; i++) {
      const u = i / 9;
      const x = lerp(from[0], to[0], u) + Math.sin(u * Math.PI) * sag;
      const y = lerp(from[1], to[1], u);
      const p = [x, y, skin(x, y) - 0.012]; // half sunk into the stone
      if (prev) b.rod(prev, p, w, '#aca189', { seg: 5, j: 0, b: 'flood' });
      prev = p;
    }
  };
  for (const k of [-1, 1]) {
    crease([k * 1.45, 4.55], [k * 0.12, 2.75], k * 0.25, 0.055); // crossed collar
    crease([k * 1.3, 3.1], [k * 1.95, 1.5], k * 0.3);
    crease([k * 0.45, 2.5], [k * 0.85, 1.15], -k * 0.2);
    crease([k * 2.5, 2.0], [k * 0.3, 1.0], 0);
  }
  // head
  s(1.12, 0, 5.75, -0.15, c, { sy: 1.08 });
  s(0.6, 0, 6.85, -0.45, c2, { sy: 0.8 });
  b.torus(0.46, 0.08, 0, 6.65, -0.42, c2, { rx: Math.PI / 2, b: 'flood' });
  for (const k of [-1, 1]) {
    s(0.27, k * 1.16, 5.55, -0.2, c, { sy: 2.1, sz: 0.55 }); // long ears
    b.box(0.42, 0.07, 0.1, k * 0.42, 5.9, 0.92, '#51483a', { rz: -k * 0.12 }); // eyes
    b.rod([k * 0.12, 6.15, 0.96], [k * 0.95, 6.02, 0.6], 0.11, beard, { rt: 0.04, b: 'flood' }); // brows
    b.rod([k * 0.14, 5.25, 1.02], [k * 0.95, 4.35, 0.95], 0.17, beard, { rt: 0.03, b: 'flood' }); // moustache
    // arms resting
    b.rod([k * 1.9, 4.2, -0.3], [k * 2.35, 2.85, 0.6], 0.62, c, { rt: 0.5, seg: 9, b: 'flood' });
    b.rod([k * 2.35, 2.85, 0.6], [k * 0.95 + (k < 0 ? -0.7 : 0), 2.55, 2.0], 0.48, c, { rt: 0.34, seg: 9, b: 'flood' });
    s(0.34, k * 0.95 + (k < 0 ? -0.7 : 0), 2.55, 2.1, '#bbae94', { sy: 0.6 });
  }
  s(0.22, 0, 5.62, 1.0, c, { sy: 1.2 });
  b.box(0.5, 0.09, 0.12, 0, 5.12, 0.93, '#6a5a48');
  for (let k = -2; k <= 2; k++)
    b.rod([k * 0.2, 5.05, 0.9], [k * 0.34, 3.05 + Math.abs(k) * 0.35, 1.55], 0.19, beard, { rt: 0.04, seg: 6, b: 'flood' });
  // the carved armrest (凭几)
  b.box(1.5, 0.22, 0.6, -1.65, 2.35, 2.15, c2, { b: 'flood' });
  b.cyl(0.14, 0.2, 0.9, 6, -1.65, 1.8, 2.2, c2, { b: 'flood' });
  b.light(0, 0.5, 4, 9, '#ffe0a8', 1);
}

export function pavilion(b, signs, { r = 2.4, sides = 6, name = null, color = '#c05a34', h = 2.8 } = {}) {
  b.cyl(r + 0.5, r + 0.7, 0.4, sides, 0, 0.2, 0, GRANITE, { b: 'stone' });
  for (let i = 0; i < sides; i++) {
    const a = (i / sides) * Math.PI * 2;
    const x = Math.cos(a) * r * 0.9, z = Math.sin(a) * r * 0.9;
    b.cyl(0.13, 0.15, h, 8, x, 0.4 + h / 2, z, RED, { b: 'gloss' });
    const a2 = ((i + 1) / sides) * Math.PI * 2;
    const x2 = Math.cos(a2) * r * 0.9, z2 = Math.sin(a2) * r * 0.9;
    b.rod([x, h + 0.15, z], [x2, h + 0.15, z2], 0.13, '#2f7b6e', { seg: 4 });
    b.rod([x, h + 0.42, z], [x2, h + 0.42, z2], 0.16, '#8e2a18', { seg: 4 });
    if (Math.sin((a + a2) / 2) < 0.7) {
      b.rod([x, 1.05, z], [x2, 1.05, z2], 0.09, '#8e2a18', { seg: 4 });
      for (let k = 1; k < 5; k++) b.block(0.07, 0.65, 0.07, x + (x2 - x) * (k / 5), 0.4, z + (z2 - z) * (k / 5), '#8e2a18');
    }
    // roof wedge ribs + corner tips
    const E = (aa, rr, y) => [Math.cos(aa) * rr, y, Math.sin(aa) * rr];
    const ro = r + 0.75;
    let prevL = null, prevR = null, prevM = null;
    for (let k = 0; k <= 4; k++) {
      const v = k / 4;
      const rr = ro * (1 - v) + 0.12 * v;
      const y = h + 0.6 + 1.9 * Math.pow(v, 1.5);
      const lift = 0.45 * (1 - v) * (1 - v);
      const L = E(a, rr, y + lift), R = E(a2, rr, y + lift);
      const M = E((a + a2) / 2, rr * Math.cos(Math.PI / sides), y);
      if (prevL) {
        b.quad(prevL, prevM, M, L, color, { b: 'tile' });
        b.quad(prevM, prevR, R, M, color, { b: 'tile' });
        b.quad(prevL, L, M, prevM, '#6b3a28');
        b.quad(prevM, M, R, prevR, '#6b3a28');
        b.rod([prevL[0], prevL[1] + 0.07, prevL[2]], [L[0], L[1] + 0.07, L[2]], 0.11, '#8a3322', { seg: 5, b: 'tile' });
      }
      prevL = L;
      prevR = R;
      prevM = M;
    }
    const tip = E(a, ro, h + 1.05);
    b.rod([tip[0], tip[1] + 0.05, tip[2]], [tip[0] * 1.14, tip[1] + 0.55, tip[2] * 1.14], 0.09, '#8a3322', { rt: 0.015, b: 'tile' });
  }
  b.sphere(0.3, 0, h + 2.75, 0, '#d8a52e', { b: 'metal' });
  b.cone(0.12, 0.6, 0, h + 3.25, 0, '#d8a52e', { b: 'metal' });
  if (signs && name) b.sign(signs.text(name, { style: 'black', size: 48 }), 1.7, 0.5, 0, h + 0.28, r * 0.9 * Math.cos(Math.PI / sides) + 0.2);
  lantern(b, 0, h - 0.1, 0, 0.7);
  b.light(0, 1, 0, 5, '#ffab60', 1);
}

/** 南少林-style drum: a simple prop for festivals */
export function drum(b, x, y, z, s = 1) {
  b.push(x, y, z, 0, s);
  b.cyl(0.55, 0.55, 0.6, 14, 0, 0.75, 0, '#b02a1c', { b: 'gloss' });
  b.cyl(0.5, 0.5, 0.62, 14, 0, 0.75, 0, '#efe0bd');
  for (const k of [-1, 1]) b.rod([k * 0.35, 0, 0.35], [-k * 0.2, 0.55, -0.1], 0.06, '#5a3218');
  b.pop();
}
