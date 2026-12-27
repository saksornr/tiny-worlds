import * as THREE from 'three';
import { GROUND, heightAt, creekX, reserve, isReserved, ISLET } from './layout.js';
import { SERIF, SANS } from '../core/textures.js';
import { noise2 } from '../core/util.js';

export const FRONT_Z = 13.5;
export const MISSION_Z = -3;
export const STEDMAN_Z = 1;

const PAINT = ['#b5473a', '#3f8f8a', '#d9a441', '#4a7fa8', '#8fa878', '#ece6d8', '#e07a5f',
  '#35506b', '#5f8a5a', '#9a88b5', '#c8553d', '#2f7d6d', '#e8c468', '#7a9cc6', '#a94f5f'];
const ROOFS = ['#41474e', '#5b3a33', '#2f4f4a', '#6b6f73', '#8a3b30', '#37495c'];
const TRIM = '#f3eee0';

/* ------------------------------------------------------------------ */
/* building blocks                                                     */
/* ------------------------------------------------------------------ */

function litValue(rand, p = 0.7) {
  return rand.chance(p) ? rand.range(0.12, 0.95) : 0;
}

/** A framed window on the +z face of the current transform. */
function windowAt(ctx, x, y, z, w = 0.72, h = 1.0, trim = TRIM, p = 0.7) {
  const { solid: S, glass: G, rand } = ctx;
  S.box(x, y - 0.09, z + 0.03, w + 0.2, h + 0.18, 0.06, trim);
  G.extra = litValue(rand, p);
  G.box(x, y, z + 0.075, w, h, 0.05, '#2d4356');
  S.box(x, y, z + 0.11, 0.06, h, 0.02, trim);
  S.box(x, y + h * 0.5, z + 0.11, w, 0.06, 0.02, trim);
  S.box(x, y - 0.14, z + 0.1, w + 0.3, 0.09, 0.18, trim);
}

/** Windows on one of the four faces of a w×d box. face: 0 front, 1 right, 2 back, 3 left */
function faceWindows(ctx, face, w, d, y, cols, opts = {}) {
  const ry = face * Math.PI / 2;
  const span = face % 2 ? d : w;
  const out = face % 2 ? w / 2 : d / 2;
  ctx.push(0, 0, 0, ry);
  for (let c = 0; c < cols; c++) {
    const x = -span / 2 + ((c + 0.5) * span) / cols;
    if (opts.skip === c) continue;
    windowAt(ctx, x, y, out, opts.w, opts.h, opts.trim, opts.p);
  }
  ctx.pop();
}

function door(ctx, x, z, color, trim = TRIM) {
  const { solid: S, lamp: L, rand } = ctx;
  S.box(x, 0, z + 0.04, 1.12, 1.95, 0.08, trim);
  S.box(x, 0, z + 0.1, 0.88, 1.8, 0.06, color);
  S.ball(x + 0.27, 0.9, z + 0.16, 0.06, '#e2b95a');
  L.extra = rand.range(0.05, 0.3);
  L.ball(x, 2.18, z + 0.18, 0.11, '#fff1cf');
  L.extra = 0;
}

/** Posts from the floor down to whatever ground or water lies beneath. */
export function stilts(ctx, x, y, z, w, d, ry = 0, color = '#4c3b2e', base = heightAt) {
  const S = ctx.solid;
  const c = Math.cos(ry), s = Math.sin(ry);
  const nx = Math.max(2, Math.round(w / 1.8) + 1), nz = Math.max(2, Math.round(d / 2) + 1);
  const foot = (lx, lz) => {
    const wx = x + lx * c + lz * s, wz = z - lx * s + lz * c;
    return [wx, Math.min(base(wx, wz), y - 0.1) - 0.3, wz];
  };
  for (let i = 0; i < nx; i++) {
    for (let j = 0; j < nz; j++) {
      if (i > 0 && i < nx - 1 && j > 0 && j < nz - 1) continue;
      const lx = -w / 2 + 0.15 + (i * (w - 0.3)) / (nx - 1);
      const lz = -d / 2 + 0.15 + (j * (d - 0.3)) / (nz - 1);
      const f = foot(lx, lz);
      if (y - f[1] < 0.5) continue;
      S.beam(f, [f[0], y, f[2]], 0.2, color);
      if (j === nz - 1 && i < nx - 1 && y - f[1] > 1.4) {
        const g = foot(lx + (w - 0.3) / (nx - 1), lz);
        S.beam([f[0], Math.max(f[1], g[1]) + 0.35, f[2]], [g[0], y - 0.2, g[2]], 0.09, color);
      }
    }
  }
}

/** The all-purpose clapboard house or shop. Front faces +z of its own frame. */
export function house(ctx, o) {
  const { solid: S, rand, signs } = ctx;
  const {
    x, z, w = 4.4, d = 5, ry = 0, stories = 2, storyH = 2.35,
    wall = rand.pick(PAINT), roof = rand.pick(ROOFS), trim = TRIM,
    style = 'gable', sign = null, awning = null, chimney = rand.chance(0.45),
  } = o;
  const y = o.y ?? GROUND;
  const h = stories * storyH;
  ctx.push(x, y, z, ry);
  S.box(0, 0, 0, w, h, d, wall);
  S.box(0, -0.05, 0, w + 0.14, 0.3, d + 0.14, '#564a40');
  // clapboard shadow lines
  const shade = '#' + new THREE.Color(wall).multiplyScalar(0.82).getHexString();
  for (let k = 0.55; k < h - 0.2; k += 0.55) {
    S.box(0, k, d / 2, w - 0.1, 0.035, 0.035, shade);
  }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    S.box((sx * w) / 2, 0, (sz * d) / 2, 0.16, h, 0.16, trim);
  }

  const cols = Math.max(1, Math.floor(w / 1.5));
  const doorCol = rand.int(0, cols - 1);
  const shop = !!sign;
  for (let s = 0; s < stories; s++) {
    const wy = s * storyH + 0.75;
    if (s === 0 && shop) {
      // wide shop windows either side of a central door
      const gw = (w - 1.7) / 2;
      for (const side of [-1, 1]) {
        const cx = side * (0.7 + gw / 2);
        if (gw > 0.5) windowAt(ctx, cx, 0.55, d / 2, gw - 0.15, 1.25, trim, 0.95);
      }
      door(ctx, 0, d / 2, rand.pick(['#2f5d50', '#7a2f2a', '#2b3f5c', '#6b4a30']), trim);
    } else {
      faceWindows(ctx, 0, w, d, wy, cols, { skip: s === 0 ? doorCol : -1, trim });
      if (s === 0) door(ctx, -w / 2 + ((doorCol + 0.5) * w) / cols, d / 2, rand.pick(['#2f5d50', '#7a2f2a', '#2b3f5c']), trim);
    }
    faceWindows(ctx, 2, w, d, wy, cols, { trim });
    faceWindows(ctx, 1, w, d, wy, Math.max(1, Math.floor(d / 2.2)), { trim });
    faceWindows(ctx, 3, w, d, wy, Math.max(1, Math.floor(d / 2.2)), { trim });
  }

  if (awning) {
    const n = Math.max(4, Math.round(w / 0.55));
    for (let i = 0; i < n; i++) {
      const ax = -w / 2 + ((i + 0.5) * w) / n;
      S.cube(ax, 2.2, d / 2 + 0.55, w / n + 0.005, 0.08, 1.2, i % 2 ? '#f4efe2' : awning, 0, 0.38);
    }
  }

  if (style === 'false') {
    const ph = 1.55;
    S.box(0, h, d / 2 - 0.12, w, ph, 0.28, wall);
    S.box(0, h + ph, d / 2 - 0.12, w + 0.28, 0.2, 0.42, trim);
    S.box(0, h - 0.06, d / 2 + 0.02, w + 0.2, 0.14, 0.2, trim);
    S.box(0, h + ph + 0.2, d / 2 - 0.12, w * 0.4, 0.35, 0.3, trim);
    S.gable(0, h, -0.25, w, w * 0.22, d - 0.5, roof);
  } else if (style === 'flat') {
    S.box(0, h, 0, w + 0.3, 0.25, d + 0.3, trim);
    S.box(0, h + 0.25, 0, w - 0.3, 0.06, d - 0.3, roof);
    S.box(rand.range(-w / 4, w / 4), h + 0.25, rand.range(-d / 4, d / 4), 0.9, 0.45, 0.9, '#8d9396');
  } else {
    const rh = w * 0.42;
    S.gable(0, h, 0, w + 0.55, rh, d + 0.5, roof);
    // gable ends painted like the walls, with white bargeboards
    for (const sz of [-1, 1]) {
      const zz = sz * (d / 2 + 0.27);
      const a = [-w / 2 + 0.05, h + 0.02, zz], b = [w / 2 - 0.05, h + 0.02, zz], c = [0, h + rh * 0.86, zz];
      if (sz > 0) S.tri(a, b, c, wall);
      else S.tri(b, a, c, wall);
      S.beam([-(w + 0.55) / 2, h, zz], [0, h + rh, zz], 0.14, trim);
      S.beam([(w + 0.55) / 2, h, zz], [0, h + rh, zz], 0.14, trim);
    }
    if (rh > 1.4) windowAt(ctx, 0, h + 0.3, d / 2 + 0.28, 0.55, 0.6, trim, 0.6);
  }

  if (chimney) {
    const cx = w * 0.26, cz = -d * 0.2;
    const top = h + w * 0.42 + 0.35;
    S.box(cx, h, cz, 0.45, top - h, 0.45, '#7a4638');
    S.box(cx, top, cz, 0.6, 0.14, 0.6, '#3c3c3c');
    const p = new THREE.Vector3(cx, top + 0.3, cz).applyMatrix4(S.matrix);
    ctx.chimneys.push(p);
  }

  if (sign) {
    const sw = Math.min(w * 0.92, 4.6), sh = style === 'false' ? 1.1 : 0.75;
    const colors = rand.pick([
      ['#f4ead2', '#7a2f2a'], ['#1f3a46', '#f3e6bd'], ['#7a2f2a', '#f7ecd0'],
      ['#2f5d50', '#f4ead2'], ['#e8c468', '#27343b'], ['#f7f4ec', '#22556e'],
    ]);
    const reg = signs.board(sign, { bg: colors[0], fg: colors[1], w: 384, h: Math.round((384 * sh) / sw) });
    const sy = style === 'false' ? h + 0.78 : storyH + 0.12;
    const sz = style === 'false' ? d / 2 + 0.05 : d / 2 + (awning ? 0.16 : 0.2);
    signs.quad(reg, 0, sy, sz, sw, sh, 0, S.matrix);
  }
  ctx.pop();
  if (o.reserve !== false) {
    const c = Math.abs(Math.cos(ry)), s = Math.abs(Math.sin(ry));
    reserve(x, z, w * c + d * s + 0.6, w * s + d * c + 0.6);
  }
}

/* ------------------------------------------------------------------ */
/* street furniture                                                    */
/* ------------------------------------------------------------------ */

export function lampPost(ctx, x, z, y = GROUND, color = '#24383a') {
  const { solid: S, lamp: L, rand } = ctx;
  S.cyl(x, y, z, 0.16, 0.2, 0.25, color, 8);
  S.cyl(x, y, z, 0.06, 0.09, 2.7, color, 6);
  S.cyl(x, y + 2.95, z, 0.04, 0.3, 0.22, color, 8);
  L.extra = rand.range(0.02, 0.18);
  L.ball(x, y + 2.8, z, 0.2, '#fff0c4', 1);
  L.extra = 0;
  // hanging flower basket, a downtown Ketchikan summer habit
  S.beam([x, y + 2.15, z], [x + 0.42, y + 2.15, z], 0.05, color);
  S.ball(x + 0.45, y + 1.92, z, 0.22, '#4f7a38', 0, 0.8);
  S.ball(x + 0.45, y + 2.03, z + 0.08, 0.11, rand.pick(['#e0457b', '#f2b233', '#b34bd0']));
  ctx.pools.push([x, y + 0.14, z, 2.6]);
}

export function bench(ctx, x, z, ry = 0, y = GROUND) {
  const S = ctx.solid;
  ctx.push(x, y, z, ry);
  S.box(-0.7, 0, 0, 0.1, 0.45, 0.5, '#2b3336');
  S.box(0.7, 0, 0, 0.1, 0.45, 0.5, '#2b3336');
  for (let i = 0; i < 3; i++) S.box(0, 0.45, -0.16 + i * 0.17, 1.7, 0.07, 0.13, '#a9713e');
  S.box(0, 0.7, -0.27, 1.7, 0.13, 0.07, '#a9713e');
  S.box(0, 0.92, -0.3, 1.7, 0.13, 0.07, '#a9713e');
  ctx.pop();
  ctx.seats.push({ x, y, z, ry });
}

function planter(ctx, x, z, y = GROUND) {
  const { solid: S, rand } = ctx;
  S.box(x, y, z, 1.0, 0.45, 0.6, '#77543a');
  for (let i = 0; i < 7; i++) {
    S.ball(x + rand.range(-0.4, 0.4), y + 0.55 + rand.range(0, 0.15), z + rand.range(-0.2, 0.2),
      0.14, rand.pick(['#d6458a', '#f2b233', '#5b8c3a', '#5b8c3a', '#e9e4ff']));
  }
}

function barrel(ctx, x, z, y = GROUND) {
  const S = ctx.solid;
  S.cyl(x, y, z, 0.3, 0.3, 0.75, '#8a5b35', 9);
  S.cyl(x, y + 0.12, z, 0.32, 0.32, 0.07, '#3a3a3a', 9);
  S.cyl(x, y + 0.56, z, 0.32, 0.32, 0.07, '#3a3a3a', 9);
}

function crate(ctx, x, z, y = GROUND, color = '#b98a52') {
  ctx.solid.box(x, y, z, 0.7, 0.5, 0.6, color, ctx.rand.range(-0.3, 0.3));
  ctx.solid.box(x, y + 0.5, z, 0.74, 0.06, 0.64, '#8c6134', ctx.rand.range(-0.3, 0.3));
}

function crabPot(ctx, x, y, z) {
  const S = ctx.solid;
  S.cyl(x, y, z, 0.45, 0.55, 0.06, '#4a4d4f', 10);
  S.cyl(x, y + 0.42, z, 0.45, 0.45, 0.06, '#4a4d4f', 10);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    S.beam([x + Math.cos(a) * 0.52, y, z + Math.sin(a) * 0.52], [x + Math.cos(a) * 0.44, y + 0.45, z + Math.sin(a) * 0.44], 0.05, '#4a4d4f');
  }
  S.ball(x, y + 0.55, z, 0.18, '#e2562e', 0, 0.6);
}

/** String of bulbs that sags between two points. */
export function stringLights(ctx, a, b, sag = 0.55, n = 11) {
  const { solid: S, lamp: L, rand } = ctx;
  let prev = a;
  for (let i = 1; i <= n; i++) {
    const t = i / n;
    const p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * sag, a[2] + (b[2] - a[2]) * t];
    S.beam(prev, p, 0.03, '#2a2a2a');
    if (i < n) {
      L.extra = rand.range(0.03, 0.2);
      L.ball(p[0], p[1] - 0.12, p[2], 0.09, rand.pick(['#ffe9b0', '#ffd08a', '#fff4d8']));
      L.extra = 0;
    }
    prev = p;
  }
}

export function stairs(ctx, from, to, width = 1.1, color = '#8b6b4a', rail = true, base = heightAt) {
  const S = ctx.solid;
  const [ax, ay, az] = from, [bx, by, bz] = to;
  const n = Math.max(2, Math.round(Math.abs(by - ay) / 0.3));
  const ry = Math.atan2(bx - ax, bz - az);
  const run = Math.hypot(bx - ax, bz - az);
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    S.box(ax + (bx - ax) * t, ay + (by - ay) * ((i + 1) / n) - 0.1, az + (bz - az) * t, width, 0.1, run / n + 0.08, color, ry);
  }
  const px = Math.cos(ry) * width * 0.5, pz = -Math.sin(ry) * width * 0.5;
  for (const s of [-1, 1]) {
    S.beam([ax + s * px, ay - 0.1, az + s * pz], [bx + s * px, by - 0.1, bz + s * pz], 0.1, '#5a4230');
    if (rail) {
      S.beam([ax + s * px, ay + 0.85, az + s * pz], [bx + s * px, by + 0.85, bz + s * pz], 0.07, '#e9e1cd');
      for (let k = 0; k <= 4; k++) {
        const t = k / 4;
        const x = ax + (bx - ax) * t + s * px, z = az + (bz - az) * t + s * pz, y = ay + (by - ay) * t;
        S.beam([x, y - 0.1, z], [x, y + 0.85, z], 0.07, '#e9e1cd');
        const g = base(x, z);
        if (y - g > 0.6) S.beam([x, g - 0.2, z], [x, y - 0.1, z], 0.1, '#4c3b2e');
      }
    }
  }
}

/** Wooden decking built plank by plank between two points. */
export function deck(ctx, x0, z0, x1, z1, y, piles = true, tone = ['#9a7551', '#8a6644', '#a8825c']) {
  const { solid: S, rand } = ctx;
  const w = x1 - x0, d = z1 - z0;
  const alongX = w >= d;
  const n = Math.max(1, Math.round((alongX ? w : d) / 0.6));
  for (let i = 0; i < n; i++) {
    const c = rand.pick(tone);
    if (alongX) S.box(x0 + ((i + 0.5) * w) / n, y - 0.18, (z0 + z1) / 2, w / n - 0.05, 0.18, d, c);
    else S.box((x0 + x1) / 2, y - 0.18, z0 + ((i + 0.5) * d) / n, w, 0.18, d / n - 0.05, c);
  }
  if (piles) {
    const nx = Math.max(1, Math.round(w / 3)), nz = Math.max(1, Math.round(d / 3));
    for (let i = 0; i <= nx; i++) {
      for (let j = 0; j <= nz; j++) {
        if (i > 0 && i < nx && j > 0 && j < nz) continue;
        const x = x0 + (i * w) / nx, z = z0 + (j * d) / nz;
        const g = heightAt(x, z);
        if (y - g > 0.4) S.cyl(x, Math.max(g - 0.5, -8), z, 0.17, 0.2, y - Math.max(g - 0.5, -8) - 0.05, '#46362a', 7);
      }
    }
  }
}

export function railing(ctx, a, b, color = '#e9e1cd', h = 0.85) {
  const S = ctx.solid;
  const len = Math.hypot(b[0] - a[0], b[2] - a[2]);
  const n = Math.max(1, Math.round(len / 1.3));
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t, z = a[2] + (b[2] - a[2]) * t;
    S.box(x, y, z, 0.1, h, 0.1, color);
  }
  S.beam([a[0], a[1] + h, a[2]], [b[0], b[1] + h, b[2]], 0.09, color);
  S.beam([a[0], a[1] + h * 0.55, a[2]], [b[0], b[1] + h * 0.55, b[2]], 0.05, color);
}

/* ------------------------------------------------------------------ */
/* streets                                                             */
/* ------------------------------------------------------------------ */

function road(ctx, x0, z0, x1, z1, y = GROUND) {
  const G = ctx.ground;
  const w = x1 - x0, d = z1 - z0;
  G.box((x0 + x1) / 2, y - 0.5, (z0 + z1) / 2, w, 0.56, d, '#4a4d52');
  const alongX = w > d;
  const len = alongX ? w : d;
  for (let s = 1; s < len - 1; s += 2.4) {
    if (alongX) G.box(x0 + s + 0.6, y + 0.062, (z0 + z1) / 2, 1.2, 0.012, 0.14, '#e7c34a');
    else G.box((x0 + x1) / 2, y + 0.062, z0 + s + 0.6, 0.14, 0.012, 1.2, '#e7c34a');
  }
}

function crosswalk(ctx, x, z, alongX) {
  for (let i = -2; i <= 2; i++) {
    if (alongX) ctx.ground.box(x, GROUND + 0.066, z + i * 0.85, 2.2, 0.012, 0.45, '#e9e7df');
    else ctx.ground.box(x + i * 0.85, GROUND + 0.066, z, 0.45, 0.012, 2.2, '#e9e7df');
  }
}

function sidewalk(ctx, x0, z0, x1, z1) {
  const G = ctx.ground;
  G.box((x0 + x1) / 2, GROUND - 0.4, (z0 + z1) / 2, x1 - x0, 0.52, z1 - z0, '#b9b3a6');
  for (let x = x0 + 1.5; x < x1; x += 1.5) G.box(x, GROUND + 0.122, (z0 + z1) / 2, 0.04, 0.006, z1 - z0, '#98928a');
}

function buildStreets(ctx) {
  const F = FRONT_Z, M = MISSION_Z;
  road(ctx, -101, F - 2.5, 16.5, F + 2.5);           // Front Street
  road(ctx, -52.5, M - 2.5, 16.5, M + 2.5);          // Mission Street
  for (const x of [-50, -6, 14]) road(ctx, x - 2.5, M + 2.5, x + 2.5, F - 2.5);
  road(ctx, 16.5, STEDMAN_Z - 2.3, 33, STEDMAN_Z + 2.3);  // Stedman
  road(ctx, 39.5, STEDMAN_Z - 2.3, 105, STEDMAN_Z + 2.3);
  // the way round the tunnel rock
  road(ctx, -94, 20.6, -57, 25);
  road(ctx, -101, F - 2.5, -94, 25);
  road(ctx, -57, F + 2.5, -52, 25);
  crosswalk(ctx, -10.2, F, true);
  crosswalk(ctx, -1.8, F, true);
  crosswalk(ctx, -6, M + 4, false);
  crosswalk(ctx, 9.6, F, true);
  crosswalk(ctx, -46, F, true);

  sidewalk(ctx, -47.3, 8.8, -8.7, F - 2.5);
  sidewalk(ctx, -3.3, 8.8, 11.3, F - 2.5);
  sidewalk(ctx, -47.3, -7, -8.7, M - 2.5);
  sidewalk(ctx, -3.3, -7, 11.3, M - 2.5);
  sidewalk(ctx, -47.3, M + 2.5, -8.7, 1.5);
  sidewalk(ctx, -3.3, M + 2.5, 11.3, 1.5);

  // waterfront promenade + sea wall
  deck(ctx, -54, F + 2.5, 18, 20.2, GROUND + 0.16, false, ['#a07c58', '#93704e', '#ad8a65']);
  ctx.solid.box(-18.5, -3, 20.2, 77, 5.1, 0.7, '#7d776d');
  ctx.solid.box(-18.5, 2.02, 20.3, 77.4, 0.18, 0.95, '#aaa398');
  for (let x = -56; x <= 18; x += 2.1) {
    if (noise2(x, 1) > 0.3) ctx.solid.cyl(x, -3, 20.75, 0.22, 0.25, 4.6 + noise2(x * 3, 2) * 0.6, '#45362b', 7);
  }
  railing(ctx, [-54, 2.16, 19.9], [-32, 2.16, 19.9]);
  railing(ctx, [-27, 2.16, 19.9], [1.5, 2.16, 19.9]);
  railing(ctx, [6.5, 2.16, 19.9], [18, 2.16, 19.9]);

  for (let x = -46; x <= 14; x += 8.6) lampPost(ctx, x, F + 3.1, GROUND + 0.14);
  for (const x of [-42, -30, -20, 2.5, 9.5]) lampPost(ctx, x, F - 3.1, GROUND + 0.12);
  for (const x of [-40, -24, -13, 4]) lampPost(ctx, x, M - 3.1, GROUND + 0.12);
  for (const x of [22, 46, 58, 70, 90]) lampPost(ctx, x, STEDMAN_Z - 2.7);
  for (const x of [-92, -80, -68]) lampPost(ctx, x, 25.2, GROUND);

  for (const x of [-38, -21.5, -15, 0, 9]) bench(ctx, x, 18.4, 0, GROUND + 0.16);
  for (const x of [-34, -24, -4, 12]) planter(ctx, x, 19.2, GROUND + 0.16);
  for (const x of [-44, -18, 7]) bench(ctx, x, 9.5, 0, GROUND + 0.12);

  // fire hydrants, mailbox, news box, bins
  const S = ctx.solid;
  for (const [x, z] of [[-45, 10.5], [-11, 10.5], [8, -5.5], [-30, -5.5]]) {
    S.cyl(x, GROUND, z, 0.16, 0.2, 0.6, '#d9432f', 8);
    S.dome(x, GROUND + 0.6, z, 0.18, '#d9432f');
    S.cube(x, GROUND + 0.42, z, 0.55, 0.14, 0.14, '#d9432f');
  }
  S.box(-28, GROUND + 0.1, 10.2, 0.8, 1.0, 0.6, '#1f4e9b');
  S.cyl(-28, GROUND + 1.1, 10.2, 0.4, 0.4, 0.001, '#1f4e9b', 10);
  S.ball(-28, GROUND + 1.08, 10.2, 0.42, '#1f4e9b', 1, 0.5, 0.72);
  for (const x of [-26, -1, 10]) {
    S.cyl(x, GROUND + 0.1, 18.9, 0.3, 0.26, 0.85, '#2f5d46', 9);
    S.cyl(x, GROUND + 0.95, 18.9, 0.34, 0.34, 0.1, '#1d3a2c', 9);
  }

  // bridge over the creek
  S.box(36.3, GROUND - 0.55, STEDMAN_Z, 7.4, 0.58, 4.8, '#8c877d');
  road(ctx, 33, STEDMAN_Z - 2, 39.6, STEDMAN_Z + 2, GROUND + 0.04);
  railing(ctx, [32.6, GROUND + 0.05, STEDMAN_Z - 2.3], [40, GROUND + 0.05, STEDMAN_Z - 2.3], '#3d6b62', 1);
  railing(ctx, [32.6, GROUND + 0.05, STEDMAN_Z + 2.3], [40, GROUND + 0.05, STEDMAN_Z + 2.3], '#3d6b62', 1);
  for (let i = 0; i <= 10; i++) {
    const t = i / 10, x = 33 + t * 6.6;
    S.box(x, GROUND - 0.55 - (1 - Math.sin(t * Math.PI)) * 1.3, STEDMAN_Z, 0.75, (1 - Math.sin(t * Math.PI)) * 1.3, 4.6, '#7d776d');
  }
}

/* ------------------------------------------------------------------ */
/* downtown                                                            */
/* ------------------------------------------------------------------ */

function buildDowntown(ctx) {
  const rand = ctx.rand;
  const rowA = [
    [-44.4, 5.2, 2, 'false', 'OUTFITTERS', '#b5473a'],
    [-38.6, 5.0, 3, 'gable', 'RAINFOREST BOOKS', null],
    [-32.8, 5.2, 2, 'false', 'SMOKED SALMON', '#2f7d6d'],
    [-27.0, 4.8, 2, 'gable', 'BAIT & TACKLE', null],
    [-21.4, 5.0, 3, 'false', 'THE FISH HOUSE', '#35506b'],
    [-15.8, 4.8, 2, 'false', 'TRADING CO.', '#c8553d'],
    [-11.3, 3.4, 2, 'gable', 'COFFEE', '#6b4a30'],
    [0.2, 4.8, 2, 'false', 'XTRATUF & SLICKERS', '#d9a441'],
    [5.9, 5.0, 3, 'gable', 'THE GOLD PAN', '#2f5d50'],
  ];
  rowA.forEach(([x, w, st, style, sign, awn], i) => {
    house(ctx, {
      x, z: 4.9, w: w - 0.25, d: 7, stories: st, style, sign, awning: awn,
      wall: PAINT[(i * 4 + 1) % PAINT.length], chimney: rand.chance(0.35),
    });
  });
  const rowB = [
    [-44, 5.6, 2, 'gable', 'BUNKHOUSE'], [-37.4, 6.2, 3, 'flat', 'HARBOR HOTEL'],
    [-30.8, 5.6, 2, 'false', 'SOURDOUGH BAR'], [-24.6, 5.4, 2, 'gable', null],
    [-18.6, 5.4, 2, 'false', 'CHOWDER'], [-12.2, 6, 3, 'flat', 'FEDERAL BLDG'],
    [0.3, 5.4, 2, 'gable', null], [6, 4.6, 2, 'false', 'TATTOO & TAFFY'],
  ];
  rowB.forEach(([x, w, st, style, sign], i) => {
    house(ctx, {
      x, z: -11.2, w: w - 0.3, d: 6.6, stories: st, style, sign,
      wall: PAINT[(i * 5 + 3) % PAINT.length],
    });
  });
  // alley clutter
  for (let i = 0; i < 26; i++) {
    const x = rand.range(-45, 8);
    if (Math.abs(x + 6) < 4) continue;
    (rand.chance(0.5) ? barrel : crate)(ctx, x, rand.range(0.4, 1.2), GROUND + 0.1);
  }
  // blade signs hanging over the sidewalk
  [['FUDGE', -35.6], ['PSSST… FUR', -24.2], ['ALES', -8.9], ['GIFTS', 3]].forEach(([t, x]) => {
    const reg = ctx.signs.board(t === 'PSSST… FUR' ? 'FLY SHOP' : t, { bg: '#27343b', fg: '#f3e6bd', w: 160, h: 90 });
    ctx.solid.beam([x, 4.5, 8.4], [x, 4.5, 9.9], 0.08, '#222');
    ctx.signs.quad(reg, x - 0.01, 3.98, 9.25, 1.2, 0.68, -Math.PI / 2);
    ctx.signs.quad(reg, x + 0.01, 3.98, 9.25, 1.2, 0.68, Math.PI / 2);
  });
  // bunting across the cross streets
  for (const [x, z] of [[-50, 6], [14, 6]]) {
    for (let i = 0; i < 9; i++) {
      const t = i / 9;
      const px = x - 3 + t * 6, py = 6.4 - Math.sin(t * Math.PI) * 0.6;
      ctx.solid.tri([px, py, z], [px + 0.55, py, z], [px + 0.28, py - 0.6, z],
        ['#d9432f', '#f2b233', '#2f7d9d', '#f4efe2'][i % 4]);
      ctx.solid.tri([px + 0.55, py, z], [px, py, z], [px + 0.28, py - 0.6, z],
        ['#d9432f', '#f2b233', '#2f7d9d', '#f4efe2'][i % 4]);
    }
  }
}

/* ------------------------------------------------------------------ */
/* landmarks                                                           */
/* ------------------------------------------------------------------ */

function salmonShape(S, x, y, z, len, color, belly, ry = 0) {
  const c = Math.cos(ry), s = Math.sin(ry);
  const at = (l, h) => [x + l * c, y + h, z - l * s];
  S.ball(x, y, z, len * 0.5, color, 1, 0.34, 0.24, ry);
  S.ball(x, y - len * 0.05, z, len * 0.43, belly, 1, 0.28, 0.27, ry);
  const t = at(-len * 0.45, 0);
  S.tri(t, at(-len * 0.72, len * 0.2), at(-len * 0.63, 0), color);
  S.tri(at(-len * 0.72, len * 0.2), t, at(-len * 0.63, 0), color);
  S.tri(t, at(-len * 0.63, 0), at(-len * 0.72, -len * 0.2), color);
  S.tri(at(-len * 0.63, 0), t, at(-len * 0.72, -len * 0.2), color);
  S.tri(at(-len * 0.05, len * 0.15), at(len * 0.15, len * 0.15), at(-len * 0.1, len * 0.3), color);
  S.tri(at(len * 0.15, len * 0.15), at(-len * 0.05, len * 0.15), at(-len * 0.1, len * 0.3), color);
  S.ball(...at(len * 0.34, len * 0.04), len * 0.035, '#111111');
}

function welcomeArch(ctx) {
  const { solid: S, lamp: L, signs, rand } = ctx;
  const z = 9.6, x = -6;
  for (const sx of [-3.6, 3.6]) {
    S.box(x + sx, GROUND, z, 0.95, 0.7, 0.95, '#6c665d');
    S.box(x + sx, GROUND + 0.7, z, 0.55, 5.4, 0.55, '#2f5d50');
    S.box(x + sx, GROUND + 6.1, z, 0.8, 0.25, 0.8, '#e8c468');
    S.beam([x + sx, GROUND + 4.6, z], [x + sx * 0.55, GROUND + 6, z], 0.24, '#2f5d50');
  }
  S.box(x, GROUND + 5.75, z, 8, 0.3, 0.4, '#2f5d50');
  const reg = signs.region('arch', 900, 360, (g, w, h) => {
    g.beginPath();
    g.moveTo(8, h - 6);
    g.lineTo(8, 150);
    g.bezierCurveTo(200, 140, 250, 6, w / 2, 6);
    g.bezierCurveTo(w - 250, 6, w - 200, 140, w - 8, 150);
    g.lineTo(w - 8, h - 6);
    g.closePath();
    g.fillStyle = '#f6ecd0';
    g.fill();
    g.lineWidth = 14;
    g.strokeStyle = '#2f5d50';
    g.stroke();
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = '#7a2f2a';
    g.font = `700 40px ${SERIF}`;
    g.fillText('WELCOME TO', w / 2, 74);
    g.font = `700 50px ${SERIF}`;
    g.fillText('ALASKA’S 1st CITY', w / 2, 128);
    g.fillStyle = '#23505c';
    g.font = `900 108px ${SERIF}`;
    g.fillText('KETCHIKAN', w / 2, 224);
    g.fillStyle = '#7a2f2a';
    g.font = `700 36px ${SERIF}`;
    g.fillText('THE SALMON CAPITAL OF THE WORLD', w / 2, 310);
  });
  const h = 3.7;
  signs.quad(reg, x, GROUND + 6 + h / 2, z + 0.09, 9.2, h, 0);
  signs.quad(reg, x, GROUND + 6 + h / 2, z - 0.09, 9.2, h, Math.PI);
  salmonShape(S, x, GROUND + 10.35, z, 2.6, '#7c97a8', '#d7685a');
  S.cyl(x, GROUND + 9.3, z, 0.05, 0.05, 0.8, '#2f5d50', 6);
  for (let i = 0; i <= 16; i++) {
    const bx = x - 4 + i * 0.5;
    L.extra = rand.range(0.02, 0.1);
    L.ball(bx, GROUND + 5.68, z + 0.2, 0.1, '#fff0c4');
    L.extra = 0;
  }
  reserve(x, z, 9, 2);
}

/** The famous gauge that keeps score of the liquid sunshine. */
function rainGauge(ctx) {
  const { solid: S, signs } = ctx;
  const x = -10.6, z = 19.1, y = GROUND + 0.16;
  S.box(x, y, z - 0.14, 2.2, 0.3, 0.5, '#6c665d');
  S.box(x, y + 0.3, z - 0.12, 2.0, 7.2, 0.16, '#2f5d50');
  const reg = signs.region('gauge', 180, 650, (g, w, h) => {
    g.fillStyle = '#f7f2e2';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#23505c';
    g.textAlign = 'center';
    g.font = `900 25px ${SANS}`;
    g.fillText('KETCHIKAN', w / 2, 34);
    g.fillText('RAIN GAUGE', w / 2, 62);
    g.font = `600 15px ${SANS}`;
    g.fillText('YEARLY TOTAL · FEET', w / 2, 86);
    for (let ft = 0; ft <= 17; ft++) {
      const yy = h - 24 - ft * 30;
      g.fillRect(16, yy, 52, 3);
      g.fillRect(16, yy + 15, 26, 2);
      g.font = `800 21px ${SANS}`;
      g.fillText(String(ft), 92, yy + 8);
    }
  });
  signs.quad(reg, x, y + 3.9, z, 1.8, 6.9, 0);
  S.gable(x, y + 7.5, z - 0.12, 2.3, 0.7, 0.5, '#8a3b30');
  reserve(x, z, 3, 2);
  // The indicator is animated elsewhere: hand back where it lives.
  const h = 6.9, px = 1.8 / 180;
  ctx.gauge = {
    x: x + 0.42, z: z + 0.06,
    y0: y + 3.9 - h / 2 + 24 * (h / 650),
    perFoot: 30 * (h / 650), px,
  };
}

function totemPole(ctx, x, z, y = GROUND, scale = 1) {
  const S = ctx.solid;
  const cedar = '#8a5a38', red = '#b23a2e', black = '#1f2224', teal = '#2e8b83', white = '#eee7d5';
  ctx.push(x, y, z, 0, scale);
  S.cyl(0, 0, 0, 1.15, 1.35, 0.4, '#77736b', 9);
  let h = 0.4;
  const eyes = (yy, r, dx, zz) => {
    for (const s of [-1, 1]) {
      S.cube(s * dx, yy, zz, r * 2.2, r * 1.5, 0.08, white);
      S.cube(s * dx, yy, zz + 0.05, r, r, 0.08, black);
      S.cube(s * dx, yy + r * 1.3, zz + 0.02, r * 2.5, r * 0.5, 0.12, black);
    }
  };
  const block = (hh, r, color) => {
    S.cyl(0, h, 0, r * 0.96, r, hh, color, 10);
    S.cyl(0, h + hh - 0.12, 0, r * 1.02, r * 1.02, 0.12, black, 10);
    h += hh;
  };
  // bear holding a salmon
  block(2.6, 0.78, cedar);
  eyes(h - 0.75, 0.15, 0.3, 0.72);
  S.box(0, h - 1.45, 0.72, 0.7, 0.35, 0.3, cedar);
  S.box(0, h - 1.42, 0.86, 0.5, 0.12, 0.08, red);
  S.cube(0, h - 1.95, 0.82, 1.15, 0.36, 0.2, teal);
  S.cube(-0.55, h - 1.95, 0.8, 0.22, 0.62, 0.22, cedar);
  S.cube(0.55, h - 1.95, 0.8, 0.22, 0.62, 0.22, cedar);
  // frog-like figure
  block(1.7, 0.66, teal);
  eyes(h - 0.55, 0.19, 0.3, 0.6);
  S.box(0, h - 1.35, 0.6, 0.95, 0.18, 0.16, red);
  // watchman
  block(2.1, 0.6, cedar);
  eyes(h - 0.6, 0.11, 0.23, 0.56);
  S.box(0, h - 1.15, 0.56, 0.45, 0.12, 0.12, red);
  S.box(-0.38, h - 1.95, 0.5, 0.22, 0.7, 0.2, red);
  S.box(0.38, h - 1.95, 0.5, 0.22, 0.7, 0.2, red);
  // raven with outspread wings
  block(2.0, 0.56, black);
  eyes(h - 0.55, 0.12, 0.22, 0.52);
  S.beam([0, h - 0.95, 0.5], [0, h - 1.55, 1.35], 0.34, '#e7a93a', 0.3);
  for (const s of [-1, 1]) {
    S.cube(s * 1.35, h - 0.85, 0.05, 1.9, 0.55, 0.16, black, 0, 0, s * 0.14);
    S.cube(s * 1.35, h - 1.22, 0.06, 1.7, 0.22, 0.14, red, 0, 0, s * 0.14);
    S.cube(s * 1.6, h - 1.46, 0.06, 1.2, 0.2, 0.14, teal, 0, 0, s * 0.14);
  }
  block(1.2, 0.42, cedar);
  eyes(h - 0.45, 0.1, 0.17, 0.4);
  S.cone(0, h, 0, 0.62, 0.55, red, 10);
  ctx.pop();
  reserve(x, z, 3 * scale, 3 * scale);
}

function church(ctx) {
  const { solid: S, lamp: L } = ctx;
  const x = 10.6, z = -12.6;
  house(ctx, { x, z, w: 4.6, d: 7, stories: 1, storyH: 3.4, wall: '#f1ede2', roof: '#8a3229', chimney: false });
  ctx.push(x - 3.1, GROUND, z + 2.3);
  S.box(0, 0, 0, 2, 6.4, 2, '#f1ede2');
  S.box(0, 6.4, 0, 2.3, 0.2, 2.3, '#d8d2c2');
  for (let f = 0; f < 4; f++) {
    ctx.push(0, 0, 0, (f * Math.PI) / 2);
    S.box(0, 4.8, 1.02, 0.7, 1.1, 0.06, '#3b3f42');
    ctx.pop();
  }
  windowAt(ctx, 0, 2.4, 1, 0.5, 1.2);
  door(ctx, 0, 1, '#8a3229');
  S.pyramid(0, 6.6, 0, 2.3, 3.2, 2.3, '#8a3229');
  S.box(0, 9.7, 0, 0.12, 1.2, 0.12, '#e8c468');
  S.box(0, 10.35, 0, 0.65, 0.12, 0.12, '#e8c468');
  L.extra = 0.04;
  L.ball(0, 5.3, 1.1, 0.14, '#fff0c4');
  L.extra = 0;
  ctx.pop();
  const reg = ctx.signs.board('ST. JOHN’S 1903', { bg: '#f7f4ec', fg: '#5a241e', w: 256, h: 60 });
  ctx.signs.quad(reg, x, GROUND + 3.75, z + 3.6, 2.6, 0.6);
  reserve(x - 3, z + 2, 2.6, 2.6);
}

function creekStreet(ctx) {
  const { solid: S, signs, rand } = ctx;
  const Y = 3.3;
  const walkX = (z) => creekX(z) - 4.3;
  // the boardwalk
  const zs = [];
  for (let z = -1.5; z >= -28; z -= 0.55) zs.push(z);
  for (const z of zs) {
    const x = walkX(z);
    S.box(x, Y - 0.18, z, 2.5, 0.18, 0.5, rand.pick(['#a58057', '#96714b', '#b08d65']));
  }
  for (let z = -1.5; z > -27; z -= 2.6) {
    const a = walkX(z), b = walkX(z - 2.6);
    for (const [px, pz] of [[a - 1.15, z], [a + 1.15, z]]) {
      const g = heightAt(px, pz);
      S.cyl(px, g - 0.3, pz, 0.14, 0.17, Y - g + 0.15, '#46362a', 7);
    }
    S.beam([a - 1.15, heightAt(a - 1.15, z) + 0.2, z], [a + 1.15, Y - 0.3, z], 0.08, '#46362a');
    railing(ctx, [a + 1.22, Y, z], [b + 1.22, Y, z - 2.6], '#e9e1cd', 0.8);
  }
  // steps down from street level
  stairs(ctx, [walkX(-1), GROUND + 0.05, 1.3], [walkX(-2.5), Y, -1.8], 2.2);

  const signQuadPost = (label, x, z) => {
    const reg = signs.board(label, { bg: '#2f5d50', fg: '#f7ecd0', w: 384, h: 80 });
    S.box(x - 1.45, GROUND, z, 0.18, 4.6, 0.18, '#5a4230');
    S.box(x + 1.45, GROUND, z, 0.18, 4.6, 0.18, '#5a4230');
    signs.quad(reg, x, GROUND + 4.2, z + 0.12, 3.1, 0.66);
    signs.quad(reg, x, GROUND + 4.2, z - 0.12, 3.1, 0.66, Math.PI);
  };
  signQuadPost('CREEK STREET', walkX(0.2), -0.6);

  // houses on pilings, west of the walk
  const west = [
    ['#2f8f6f', 'DOLLY’S HOUSE', 2, '#b23a2e'], ['#c8553d', 'STAR LODGE', 2, TRIM],
    ['#e8c468', 'THE FISH LADDER', 2, TRIM], ['#4a7fa8', null, 3, TRIM],
    ['#ece6d8', 'CREEK CURIOS', 2, '#2f5d50'],
  ];
  let z = -5.4;
  west.forEach(([wall, sign, stories, trim]) => {
    const x = walkX(z) - 3.9;
    stilts(ctx, x, Y, z, 4.6, 4.2);
    deck(ctx, x - 2.5, z - 2.2, x + 2.7, z + 2.2, Y, false);
    house(ctx, { x: x - 0.2, y: Y, z, w: 4.2, d: 4.4, ry: Math.PI / 2, stories, wall, trim, sign, style: sign ? 'false' : 'gable', storyH: 2.15 });
    z -= 5.1;
  });
  // and smaller ones across the water
  let ez = -6.8;
  ['#a94f5f', '#7a9cc6', '#d9a441', '#8fa878'].forEach((wall, i) => {
    const x = creekX(ez) + 5.6;
    stilts(ctx, x, Y - 0.2, ez, 4, 4);
    deck(ctx, x - 2.3, ez - 2.1, x + 2.1, ez + 2.1, Y - 0.2, false);
    house(ctx, { x, y: Y - 0.2, z: ez, w: 3.8, d: 3.6, ry: -Math.PI / 2 + (i % 2 ? 0.12 : -0.08), stories: i % 3 === 0 ? 2 : 1, wall, storyH: 2.15 });
    ez -= 5.6;
  });
  // footbridge
  const fz = -16.5;
  const x0 = walkX(fz) + 1.2, x1 = creekX(fz) + 3.6;
  deck(ctx, x0, fz - 0.8, x1, fz + 0.8, Y, false);
  railing(ctx, [x0, Y, fz - 0.8], [x1, Y, fz - 0.8], '#b23a2e', 0.8);
  railing(ctx, [x0, Y, fz + 0.8], [x1, Y, fz + 0.8], '#b23a2e', 0.8);
  S.beam([x0, 0.4, fz], [(x0 + x1) / 2, Y - 0.2, fz], 0.18, '#5a4230');
  S.beam([x1, 0.4, fz], [(x0 + x1) / 2, Y - 0.2, fz], 0.18, '#5a4230');

  for (let k = 0; k < 4; k++) {
    const za = -4 - k * 6.2;
    stringLights(ctx, [walkX(za) - 1.6, 6.9, za], [creekX(za - 2) + 3.8, 6.2, za - 2.5], 0.8, 16);
  }
  for (const zz of [-3, -13.5, -23]) lampPost(ctx, walkX(zz) + 0.95, zz, Y);
  bench(ctx, walkX(-21) - 0.7, -21, Math.PI / 2, Y);
  bench(ctx, walkX(-10) + 0.55, -10.3, Math.PI / 2, Y);
  barrel(ctx, walkX(-8) - 0.9, -8, Y);
  planter(ctx, walkX(-18.5) - 0.7, -18.6, Y);
  ctx.creekWalk = zs.filter((_, i) => i % 6 === 0).map((zz) => [walkX(zz), Y, zz]);
}

function lodgeAndTram(ctx) {
  const { solid: S, signs, lamp: L } = ctx;
  const Y = 12.4;
  // lodge
  deck(ctx, 7, -50, 23, -42.4, Y + 0.12, false);
  house(ctx, { x: 13.4, y: Y, z: -47.6, w: 10.4, d: 5.2, stories: 2, wall: '#8a5a38', roof: '#2f4f4a', trim: '#e8d7b0', style: 'flat', chimney: false });
  S.gable(13.4, Y + 4.95, -47.6, 6.4, 2.6, 10.8, '#2f4f4a', Math.PI / 2);
  S.box(13.4, Y, -44.6, 3.2, 3.2, 0.9, '#8a5a38');
  S.gable(13.4, Y + 3.2, -44.6, 3.8, 1.8, 1.4, '#2f4f4a');
  for (const x of [-1.3, 1.3]) S.cyl(13.4 + x, Y, -44, 0.16, 0.18, 3.2, '#6b4a30', 7);
  const reg = signs.board('THE HILLTOP LODGE', { bg: '#3a2a1c', fg: '#f3dfa8', w: 384, h: 64 });
  signs.quad(reg, 13.4, Y + 3.0, -43.9, 3, 0.55);
  railing(ctx, [7, Y + 0.12, -42.5], [19, Y + 0.12, -42.5], '#e8d7b0', 0.8);
  stringLights(ctx, [7, Y + 3.6, -42.8], [13, Y + 3.4, -44], 0.5, 9);
  stringLights(ctx, [13.8, Y + 3.4, -44], [21, Y + 3.6, -42.8], 0.5, 9);
  totemPole(ctx, 7.6, -44, Y, 0.55);

  // the hillside tram: two rails on a trestle
  const bottom = [27.5, 3.2, -26.5], top = [20.5, Y + 0.7, -42.5];
  const dir = [top[0] - bottom[0], top[1] - bottom[1], top[2] - bottom[2]];
  const len = Math.hypot(dir[0], dir[2]);
  const px = -dir[2] / len, pz = dir[0] / len;
  for (const s of [-0.75, 0.75]) {
    S.beam([bottom[0] + px * s, bottom[1], bottom[2] + pz * s], [top[0] + px * s, top[1], top[2] + pz * s], 0.16, '#51585c');
  }
  for (let i = 0; i <= 16; i++) {
    const t = i / 16;
    const x = bottom[0] + dir[0] * t, y = bottom[1] + dir[1] * t, z = bottom[2] + dir[2] * t;
    S.beam([x + px * 1.05, y - 0.15, z + pz * 1.05], [x - px * 1.05, y - 0.15, z - pz * 1.05], 0.14, '#6b4a30');
    if (i % 3 === 0) {
      for (const s of [-0.75, 0.75]) {
        const gx = x + px * s, gz = z + pz * s;
        S.beam([gx, heightAt(gx, gz) - 0.4, gz], [gx, y - 0.2, gz], 0.2, '#4c3b2e');
      }
    }
  }
  // stations
  const station = (p, label, baseY) => {
    S.box(p[0], baseY - 0.3, p[2], 3.4, 0.45, 3.0, '#8a6644');
    for (const sx of [-1.5, 1.5]) for (const sz of [-1.3, 1.3]) {
      S.box(p[0] + sx, baseY, p[2] + sz, 0.18, 3.4, 0.18, '#f3eee0');
    }
    S.gable(p[0], baseY + 3.4, p[2], 3.8, 1.1, 3.4, '#8a3b30');
    const r = signs.board(label, { bg: '#f4ead2', fg: '#7a2f2a', w: 256, h: 64 });
    signs.quad(r, p[0], baseY + 3.1, p[2] + 1.55, 2.6, 0.62);
  };
  station([bottom[0] + 0.8, 0, bottom[2] + 1.8], 'TRAM ↑', 2.8);
  stairs(ctx, [walkEnd(ctx)[0], 3.3, -28], [bottom[0] - 0.6, 2.9, -24.8], 1.4);
  reserve(24, -34.5, 11, 19);
  reserve(14, -46, 20, 12);
  ctx.tram = { bottom: new THREE.Vector3(...bottom), top: new THREE.Vector3(...top) };
  L.extra = 0;
}
function walkEnd(ctx) {
  return ctx.creekWalk[ctx.creekWalk.length - 1];
}

/* --- the tunnel you can go through, around, and over ---------------- */
function subdivide(geo, maxLen) {
  const src = geo.index ? geo.toNonIndexed() : geo;
  const p = src.attributes.position;
  const stack = [];
  for (let i = 0; i < p.count; i += 3) {
    stack.push([0, 1, 2].map((k) => new THREE.Vector3().fromBufferAttribute(p, i + k)));
  }
  const out = [];
  while (stack.length) {
    const [a, b, c] = stack.pop();
    const ab = a.distanceTo(b), bc = b.distanceTo(c), ca = c.distanceTo(a);
    const m = Math.max(ab, bc, ca);
    if (m <= maxLen) {
      out.push(a, b, c);
      continue;
    }
    if (m === ab) {
      const d = a.clone().add(b).multiplyScalar(0.5);
      stack.push([a, d, c], [d, b, c]);
    } else if (m === bc) {
      const d = b.clone().add(c).multiplyScalar(0.5);
      stack.push([a, b, d], [a, d, c]);
    } else {
      const d = c.clone().add(a).multiplyScalar(0.5);
      stack.push([a, b, d], [d, b, c]);
    }
  }
  return out;
}

function tunnelRock(ctx) {
  const { solid: S, signs, lamp: L, rand } = ctx;
  const F = FRONT_Z;
  const shape = new THREE.Shape();
  shape.moveTo(3.5, 1.7);
  shape.lineTo(F - 3.2, 1.7);
  shape.lineTo(F - 3.2, 5.6);
  shape.quadraticCurveTo(F - 2.6, 8.1, F, 8.1);
  shape.quadraticCurveTo(F + 2.6, 8.1, F + 3.2, 5.6);
  shape.lineTo(F + 3.2, 1.7);
  shape.lineTo(19.6, 1.7);
  shape.lineTo(19.9, 6);
  shape.lineTo(18, 10.5);
  shape.lineTo(13.5, 12.6);
  shape.lineTo(8.5, 11.8);
  shape.lineTo(5, 8);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 17, bevelEnabled: false, curveSegments: 6 });
  geo.rotateY(-Math.PI / 2);
  geo.translate(-63, 0, 0);
  const tris = subdivide(geo, 1.9);
  const disp = (v) => {
    const q = v.clone();
    const inBore = Math.abs(q.z - F) < 3.35 && q.y < 8.4;
    const amp = inBore ? 0 : 1.5;
    const n1 = noise2(q.x * 0.45 + q.y * 0.2, q.z * 0.45) - 0.5;
    const n2 = noise2(q.z * 0.5 + 11, q.y * 0.5 + q.x * 0.1) - 0.5;
    const n3 = noise2(q.y * 0.55 + 31, q.x * 0.4) - 0.5;
    if (q.y > 2) {
      v.x += n2 * amp * 1.6;
      v.y += n1 * amp;
      v.z += n3 * amp;
      // round off both ends of the rock
      const end = Math.max(0, Math.abs(q.x + 71.5) - 6.5);
      if (!inBore) v.y -= end * end * 0.45 * Math.min(1, (q.y - 2) / 5);
    }
    return v;
  };
  for (let i = 0; i < tris.length; i += 3) {
    const a = disp(tris[i].clone()), b = disp(tris[i + 1].clone()), c = disp(tris[i + 2].clone());
    const n = b.clone().sub(a).cross(c.clone().sub(a)).normalize();
    const mid = a.clone().add(b).add(c).divideScalar(3);
    const inside = Math.abs(mid.z - F) < 3.3 && mid.y < 8.3;
    let color = noise2(mid.x * 0.7, mid.z * 0.7 + mid.y) > 0.5 ? '#77736b' : '#66635d';
    if (n.y > 0.55 && !inside) color = noise2(mid.x * 0.4, mid.z * 0.4) > 0.45 ? '#4f6b34' : '#5d7a3d';
    // the bore goes in the lamp mesh, whose faint self-glow keeps it from reading as a black hole
    if (inside) L.tri(a.toArray(), b.toArray(), c.toArray(), '#6e665a');
    else S.tri(a.toArray(), b.toArray(), c.toArray(), color);
  }
  // concrete portals
  for (const [x, face] of [[-80.2, -1], [-62.8, 1]]) {
    for (const s of [-1, 1]) S.box(x, GROUND, F + s * 3.35, 0.7, 3.8, 0.55, '#b9b4a8');
    const pts = [[-3.35, 3.8], [-2.8, 5.1], [-1.6, 5.9], [0, 6.2], [1.6, 5.9], [2.8, 5.1], [3.35, 3.8]];
    for (let i = 1; i < pts.length; i++) {
      S.beam([x, GROUND + pts[i - 1][1], F + pts[i - 1][0]], [x, GROUND + pts[i][1], F + pts[i][0]], 0.62, '#b9b4a8');
    }
    const reg = signs.board(['FRONT STREET TUNNEL', 'through · around · over'], { bg: '#20563f', fg: '#ffffff', w: 360, h: 100 });
    signs.quad(reg, x + face * 0.55, GROUND + 7.15, F, 4.6, 1.28, face * Math.PI / 2);
  }
  L.extra = 0.02;
  for (let x = -78; x < -64; x += 4) L.box(x, 7.5, F, 0.3, 0.12, 0.3, '#ffd28a');
  // amber bulkhead lights down both walls
  for (let x = -79; x <= -64; x += 2.5) {
    for (const s of [-1, 1]) L.box(x, 4.4, F + s * 3.12, 0.42, 0.2, 0.1, '#ffd28a');
  }
  L.extra = 0;
  // over: a house and a stair on top. Their posts stand on the rock, not in the bore.
  const onRock = (x, z) => (Math.abs(z - F) < 3.8 ? 9.5 : heightAt(x, z));
  stilts(ctx, -72, 13, 10.5, 4.6, 4, 0, undefined, onRock);
  deck(ctx, -74.6, 8.3, -69.4, 13, 13, false);
  house(ctx, { x: -72, y: 13, z: 10.3, w: 3.8, d: 3.4, stories: 1, wall: '#d9a441', roof: '#37495c', storyH: 2.3, chimney: true });
  stairs(ctx, [-66.5, GROUND, 24.8 - 4.6], [-67.5, 7.2, 19.4], 1.2);
  stairs(ctx, [-67.5, 7.2, 19.4], [-72, 13, 13.4], 1.2, undefined, true, onRock);
  reserve(-72, 12, 20, 16);
  const trees = [[-77, 9, 11], [-66, 9, 10.5], [-68, 7, 9], [-76, 17, 9.5], [-70, 17.5, 9.5], [-79, 12, 8.5], [-64.5, 17, 7]];
  for (const [x, z, y] of trees) ctx.extraTrees.push([x, y, z, rand.range(0.7, 1.05)]);
}

function lumberjackArena(ctx) {
  const { solid: S, signs, lamp: L, rand } = ctx;
  const x = 79, z = -8;
  // log-rolling pool
  S.box(x - 3, GROUND, z + 1, 8.4, 0.7, 5.4, '#8a5a38');
  S.box(x - 3, GROUND + 0.5, z + 1, 7.8, 0.22, 4.8, '#3f8fa0');
  // climbing poles
  for (const px of [x + 3.4, x + 5.8]) {
    S.cyl(px, GROUND, z - 0.5, 0.28, 0.4, 11, '#8a5a38', 8);
    S.cyl(px, GROUND + 11, z - 0.5, 0.34, 0.34, 0.25, '#b23a2e', 8);
    S.tri([px, GROUND + 12.2, z - 0.5], [px, GROUND + 11.4, z - 0.5], [px + 1, GROUND + 11.8, z - 0.5], '#e8c468');
    S.tri([px, GROUND + 11.4, z - 0.5], [px, GROUND + 12.2, z - 0.5], [px + 1, GROUND + 11.8, z - 0.5], '#e8c468');
  }
  // bleachers facing the pool
  for (let r = 0; r < 4; r++) {
    S.box(x - 3, GROUND, z - 3.2 - r * 0.9, 10, 0.4 + r * 0.45, 0.85, r % 2 ? '#a07c58' : '#8a6644');
    for (let k = 0; k < 6; k++) {
      if (rand.chance(0.7)) {
        ctx.sitters.push({ x: x - 7 + k * 1.6 + rand.range(-0.3, 0.3), y: GROUND + 0.4 + r * 0.45 - 0.45, z: z - 3.2 - r * 0.9, ry: 0 });
      }
    }
  }
  const reg = signs.board(['LUMBERJACK SHOW', 'log rolling · axe throwing · tree climbing'], { bg: '#8a2f24', fg: '#fbe9bd', w: 480, h: 110 });
  S.box(x - 7.6, GROUND, z - 7, 0.3, 6.4, 0.3, '#5a4230');
  S.box(x + 1.6, GROUND, z - 7, 0.3, 6.4, 0.3, '#5a4230');
  signs.quad(reg, x - 3, GROUND + 5.5, z - 6.85, 9.2, 2.1);
  stringLights(ctx, [x - 7.6, GROUND + 6.4, z - 7], [x + 3.4, GROUND + 9, z - 0.5], 1.2, 18);
  L.extra = 0;
  reserve(x - 1, z - 2, 18, 14);
  ctx.arena = { x, z };
}

/* ------------------------------------------------------------------ */
/* the neighbourhoods up the hill and out east                          */
/* ------------------------------------------------------------------ */

function hillHouse(ctx, x, z, ry, opts = {}) {
  const w = opts.w ?? ctx.rand.range(3.4, 4.4), d = opts.d ?? ctx.rand.range(3.4, 4.2);
  if (isReserved(x, z, Math.max(w, d) / 2)) return false;
  const c = Math.cos(ry), s = Math.sin(ry);
  let top = -1e9;
  for (const [lx, lz] of [[-w / 2, -d / 2], [w / 2, -d / 2], [0, 0], [-w / 2, d / 2], [w / 2, d / 2]]) {
    top = Math.max(top, heightAt(x + lx * c + lz * s, z - lx * s + lz * c) * (lz < 0 ? 0.55 : 1));
  }
  // sit on the middle of the slope, pilings make up the rest
  const y = Math.max(GROUND, heightAt(x, z) + 0.35);
  stilts(ctx, x, y, z, w, d + 0.6, ry);
  ctx.push(x, y, z, ry);
  ctx.solid.box(0, -0.2, 0.5, w + 0.4, 0.2, d + 1.3, '#8a6644');
  ctx.pop();
  house(ctx, { x, y, z, w, d, ry, stories: ctx.rand.chance(0.45) ? 2 : 1, storyH: 2.2, style: 'gable' });
  if (y - GROUND > 1.2 && opts.stairs !== false) {
    const fx = x + s * (d / 2 + 0.9), fz = z + c * (d / 2 + 0.9);
    const run = Math.min(5, (y - GROUND) * 0.9 + 1);
    const tx = fx + c * run, tz = fz - s * run;
    const ty = Math.max(heightAt(tx, tz), heightAt(tx, tz + 0.5), GROUND);
    if (y - ty > 0.6) stairs(ctx, [tx, ty, tz], [fx, y, fz], 0.9);
  }
  return true;
}

function buildNeighbourhoods(ctx) {
  const rand = ctx.rand;
  // terraces above downtown
  const rows = [[-19.6, -56, 2], [-27, -58, -2], [-35, -50, -8], [-43, -40, -12]];
  rows.forEach(([z, x0, x1], r) => {
    for (let x = x0; x < x1; x += rand.range(5.4, 7.4)) {
      const zz = z + rand.range(-1.3, 1.3);
      if (r > 1 && rand.chance(0.3)) continue;
      hillHouse(ctx, x, zz, rand.range(-0.22, 0.22));
    }
  });
  for (const [x, z] of [[2, -23], [8, -31], [-1, -38]]) hillHouse(ctx, x, z, rand.range(-0.2, 0.2));
  // Stedman Street and the east end
  for (let x = 61; x < 70; x += 6) hillHouse(ctx, x + rand.range(-1, 1), -34 - rand.range(0, 3), rand.range(-0.25, 0.25));
  for (let x = 56; x < 68; x += 5.6) hillHouse(ctx, x, -8.5 + rand.range(-1, 1), rand.range(-0.15, 0.15), { stairs: false });
  for (let x = 92; x < 108; x += 6.4) hillHouse(ctx, x, -9 + rand.range(-1.5, 1.5), rand.range(-0.2, 0.2));
  for (let x = 58; x < 104; x += 6.6) {
    if (rand.chance(0.85)) hillHouse(ctx, x + rand.range(-1, 1), -20 - rand.range(0, 4), rand.range(-0.3, 0.3));
  }
  // waterfront houses east of the harbour
  for (const [x, w, wall] of [[65, 4.6, '#b5473a'], [90, 4.4, '#4a7fa8'], [97, 4.8, '#ece6d8'], [104, 4.2, '#5f8a5a']]) {
    house(ctx, { x, z: 8, w, d: 5, stories: 2, wall, style: 'gable' });
    stilts(ctx, x, GROUND, 12, w + 0.6, 3.4);
    deck(ctx, x - w / 2 - 0.3, 10.5, x + w / 2 + 0.3, 13.6, GROUND + 0.1, true);
    railing(ctx, [x - w / 2 - 0.3, GROUND + 0.1, 13.6], [x + w / 2 + 0.3, GROUND + 0.1, 13.6]);
  }
  // houses beyond the tunnel
  for (let x = -106; x < -58; x += 7) {
    hillHouse(ctx, x + rand.range(-1, 1), 0 + rand.range(-2, 1), rand.range(-0.2, 0.2), { stairs: false });
    if (rand.chance(0.6)) hillHouse(ctx, x + 3, -13 - rand.range(0, 4), rand.range(-0.3, 0.3));
  }
  // the salmon cannery out past the tunnel
  house(ctx, { x: -92, z: 6.8, w: 11, d: 6, stories: 2, wall: '#a5432f', roof: '#6b6f73', sign: 'SALMON CANNERY', style: 'false' });
}

/* ------------------------------------------------------------------ */
/* docks, harbour, piers                                               */
/* ------------------------------------------------------------------ */

function buildDocks(ctx) {
  const { solid: S, rand, signs } = ctx;
  // cruise pier
  deck(ctx, -104, 25.6, -57, 31, 2.1, true);
  for (let x = -102; x <= -58; x += 7.3) {
    lampPost(ctx, x, 26.3, 2.1);
    S.cyl(x + 3, 2.1, 30.5, 0.2, 0.26, 0.5, '#e8c468', 8);
  }
  railing(ctx, [-104, 2.1, 25.8], [-86, 2.1, 25.8], '#e9e1cd', 0.7);
  for (let x = -100; x < -60; x += 9) {
    crate(ctx, x + rand.range(-1, 1), 27.2, 2.1, rand.pick(['#2f7d9d', '#d9a441', '#b98a52']));
  }
  const berth = signs.board('BERTH 3', { bg: '#1f3a46', fg: '#f3e6bd', w: 200, h: 70 });
  S.box(-61, 2.1, 29.6, 0.14, 2, 0.14, '#333');
  signs.quad(berth, -61, 4.3, 29.7, 2, 0.7);
  reserve(-80, 28, 48, 6);

  // Thomas Basin floating docks
  const fy = 0.42;
  for (const x of [28, 46]) {
    deck(ctx, x - 0.9, 6, x + 0.9, 19, fy, false, ['#8f8b80', '#817c72', '#9a958a']);
    for (let z = 6.5; z < 19; z += 4) S.cyl(x + 1.05, -4, z, 0.16, 0.16, 5.4, '#46362a', 7);
    for (let z = 7.5; z < 19; z += 3.6) {
      for (const s of [-1, 1]) deck(ctx, x + (s < 0 ? -3.6 : 0.9), z - 0.25, x + (s < 0 ? -0.9 : 3.6), z + 0.25, fy - 0.06, false, ['#8f8b80', '#817c72']);
    }
  }
  stairs(ctx, [28, fy, 6.6], [28, GROUND, 3.3], 1.3);
  stairs(ctx, [46, fy, 6.6], [46, GROUND, 3.3], 1.3);
  for (const [x, z] of [[24, 4.4], [31.5, 4.4], [52, 4.6], [55, 4.6]]) crabPot(ctx, x, GROUND, z);
  crabPot(ctx, 56.4, GROUND, 5.6);
  crabPot(ctx, 53.6, GROUND + 0.5, 4.9);
  const hb = signs.board(['THOMAS BASIN', 'BOAT HARBOR'], { bg: '#f7f4ec', fg: '#22556e', w: 280, h: 100 });
  S.box(19.6, GROUND, 8, 0.14, 2.4, 0.14, '#333');
  signs.quad(hb, 19.6, GROUND + 2.9, 8.1, 3, 1.07);

  // the breakwater
  for (let x = 21; x < 49; x += 0.9) {
    for (let k = 0; k < 3; k++) {
      S.ball(x + rand.range(-0.5, 0.5), rand.range(-1.6, 0.5) - (k ? 0.6 : 0), 23.4 + rand.range(-1, 1) * (k ? 1.6 : 0.6),
        rand.range(0.7, 1.35), rand.pick(['#77736b', '#66635d', '#85817a']), 0, rand.range(0.6, 0.9), 1, rand.range(0, 3));
    }
  }
  S.cyl(48.6, 0, 23.4, 0.18, 0.24, 3.2, '#f4efe2', 8);
  ctx.lamp.extra = 0.01;
  ctx.lamp.ball(48.6, 3.45, 23.4, 0.3, '#ff5540', 1);
  ctx.lamp.extra = 0;

  // floatplane float-dock and office
  deck(ctx, 76, 15.5, 80, 31, fy, false);
  deck(ctx, 70, 28.5, 92, 31.5, fy, false);
  stairs(ctx, [78, fy, 17.6], [78, GROUND, 14.2], 1.6);
  for (let x = 71; x < 92; x += 5) S.cyl(x, -4, 31.8, 0.16, 0.16, 5.3, '#46362a', 7);
  stilts(ctx, 73.6, GROUND, 13, 5.4, 4);
  house(ctx, { x: 73.6, z: 12.4, w: 5, d: 3.8, stories: 1, storyH: 2.6, wall: '#f1ede2', roof: '#b23a2e', sign: 'MISTY AIR TOURS', chimney: false });
  // windsock
  S.cyl(91, fy, 29, 0.06, 0.08, 4, '#cccccc', 6);
  for (let i = 0; i < 4; i++) {
    S.cyl(91.3 + i * 0.45, fy + 3.85 - i * 0.02, 29, 0.28 - i * 0.04, 0.28 - i * 0.04, 0.45, i % 2 ? '#f4efe2' : '#ef6a2a', 8, 0, 0, Math.PI / 2);
  }

  // ferry slip
  deck(ctx, 2, 20.4, 7, 25, 0.9, true);
  stairs(ctx, [4.5, 0.9, 22], [4.5, GROUND + 0.16, 19.6], 2);
  const fs = signs.board(['AIRPORT FERRY', 'every 15 minutes'], { bg: '#1c4f8a', fg: '#f7d25a', w: 300, h: 100 });
  S.box(6.6, 0.9, 24.4, 0.14, 2.6, 0.14, '#333');
  signs.quad(fs, 6.6, 3.9, 24.5, 2.8, 0.93);

  // the little rock across the channel
  const I = ISLET;
  deck(ctx, -37, 70.5, -32, 76.5, 1.0, true);
  house(ctx, { x: I.x + 2.5, y: 1.25, z: I.z + 0.3, w: 3.4, d: 3, stories: 1, wall: '#f1ede2', roof: '#b23a2e', sign: 'GRAVINA', chimney: true });
  for (let i = 0; i < 14; i++) {
    const x = I.x + rand.range(-7.5, 7.5), z = I.z + rand.range(-2.5, 2.5);
    if (x < -39 || x > -31) ctx.extraTrees.push([x, Math.max(0.6, heightAt(x, z)), z, rand.range(0.4, 0.75)]);
  }
}

export function buildTown(ctx) {
  buildStreets(ctx);
  tunnelRock(ctx);
  buildDocks(ctx);
  buildDowntown(ctx);
  welcomeArch(ctx);
  rainGauge(ctx);
  church(ctx);
  // keep clear of the roads and open spaces
  reserve(-42, FRONT_Z, 130, 6);
  reserve(-18, MISSION_Z, 72, 6);
  reserve(62, STEDMAN_Z, 92, 5.5);
  reserve(-6, 4, 6, 16);
  reserve(14, 4, 6, 16);
  reserve(-50, 4, 6, 16);
  creekStreet(ctx);
  lodgeAndTram(ctx);
  totemPole(ctx, 20.5, -6.4, GROUND, 1.12);
  lumberjackArena(ctx);
  buildNeighbourhoods(ctx);
  // Whale Park around the big pole
  const S = ctx.solid;
  S.cyl(20.5, GROUND - 0.1, -6.4, 3.4, 3.4, 0.22, '#6f8c44', 14);
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    S.ball(20.5 + Math.cos(a) * 3, GROUND + 0.25, -6.4 + Math.sin(a) * 3, 0.22, i % 2 ? '#d6458a' : '#5b8c3a');
  }
  bench(ctx, 18.4, -4.2, -0.7, GROUND + 0.1);
}
