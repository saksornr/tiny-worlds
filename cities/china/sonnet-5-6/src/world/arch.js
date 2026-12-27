// Shared carpentry of southern-Fujian architecture: concave tiled roofs, swallowtail ridges,
// brackets, railings, arches and red lanterns.
import * as THREE from 'three';
import { rng } from '../util/rng.js';
import { trs } from '../util/geo.js';

const lerp = (a, b, t) => a + (b - a) * t;

/** generic curved roof patch from a point function p(s,v): s∈[-1,1] along eave, v∈[0,1] eave->ridge */
function patchSurface(b, p, ns, nv, color, under, bkt, thick = 0.14) {
  const top = [], bot = [];
  const grid = [];
  for (let j = 0; j <= nv; j++) {
    const row = [];
    for (let i = 0; i <= ns; i++) row.push(p(-1 + (2 * i) / ns, j / nv));
    grid.push(row);
  }
  const down = (q) => [q[0], q[1] - thick, q[2]];
  // orientation: make the top surface face upward
  const tri = (A, B, C, arr) => {
    const ux = B[0] - A[0], uz = B[2] - A[2], vx = C[0] - A[0], vz = C[2] - A[2];
    const ny = uz * vx - ux * vz;
    const up = arr === top;
    if (ny >= 0 === up) arr.push(A, B, C);
    else arr.push(A, C, B);
  };
  for (let j = 0; j < nv; j++) {
    for (let i = 0; i < ns; i++) {
      const A = grid[j][i], B = grid[j][i + 1], C = grid[j + 1][i + 1], D = grid[j + 1][i];
      tri(A, B, C, top);
      tri(A, C, D, top);
      tri(down(A), down(B), down(C), bot);
      tri(down(A), down(C), down(D), bot);
    }
  }
  b.tris(top, color, { b: bkt });
  b.tris(bot, under, { b: 'matte' });
  // eave fascia
  for (let i = 0; i < ns; i++) {
    const A = grid[0][i], B = grid[0][i + 1];
    b.tris([A, B, down(B), A, down(B), down(A), A, down(B), B, A, down(A), down(B)], under, { b: 'matte' });
  }
}

const rodO = { seg: 5, open: true, j: 0.12 };

/** Gable roof, ridge along local X. Returns ridge height. */
export function gableRoof(b, o) {
  const {
    w, d, y, rise = 1.3, over = 0.55, sideOver = 0.32, lift = 0.2, swallow = true,
    color = '#b4523a', ridge = '#8e3426', trim = '#e8ddc6', under = '#5a3626', row = 0.42, gable = null, bkt = 'tile',
  } = o;
  const hw = w / 2 + sideOver, hd = d / 2 + over, y0 = y - 0.06;
  const yAt = (u, v) => y0 + rise * Math.pow(1 - v, 1.3) + lift * Math.pow(Math.min(1, Math.abs(u) / hw), 4) * (1 - v * 0.35);
  for (const sz of [-1, 1]) {
    patchSurface(b, (s, t) => [s * hw, yAt(s * hw, 1 - t), sz * hd * (1 - t)], 10, 5, color, under, bkt);
    for (let u = -hw + row * 0.6; u <= hw - row * 0.4; u += row) {
      for (let k = 0; k < 4; k++) {
        const v0 = k / 4, v1 = (k + 1) / 4;
        b.rod([u, yAt(u, v0) + 0.03, sz * hd * v0], [u, yAt(u, v1) + 0.03, sz * hd * v1], 0.082, color, { ...rodO, b: bkt });
      }
      b.box(0.17, 0.15, 0.1, u, yAt(u, 1) - 0.02, sz * (hd + 0.01), '#d8c3a0', { b: bkt });
    }
    // descending ridges on the gable edges
    for (const su of [-1, 1]) {
      const u = su * (hw - 0.04);
      for (let k = 0; k < 4; k++) {
        const v0 = k / 4, v1 = (k + 1) / 4;
        b.rod([u, yAt(u, v0) + 0.1, sz * hd * v0], [u, yAt(u, v1) + 0.1, sz * hd * v1], 0.12, ridge, { ...rodO, b: bkt });
        b.rod([u + su * 0.06, yAt(u, v0) - 0.02, sz * hd * v0], [u + su * 0.06, yAt(u, v1) - 0.02, sz * hd * v1], 0.06, trim, rodO);
      }
    }
  }
  // main ridge, sweeping up into swallowtails
  const ext = swallow ? 0.42 : 0;
  const ridgeY = (u) => {
    const q = Math.max(0, (Math.abs(u) / (hw + ext) - 0.5) / 0.5);
    return yAt(u, 0) + 0.12 + (swallow ? 0.62 * q * q : 0);
  };
  const n = 14;
  const L = hw + ext;
  for (let i = 0; i < n; i++) {
    const u0 = -L + (2 * L * i) / n, u1 = -L + (2 * L * (i + 1)) / n;
    b.rod([u0, ridgeY(u0), 0], [u1, ridgeY(u1), 0], 0.17, ridge, { ...rodO, seg: 6, b: bkt });
    b.rod([u0, ridgeY(u0) - 0.17, 0], [u1, ridgeY(u1) - 0.17, 0], 0.09, trim, rodO);
  }
  if (swallow) {
    for (const s of [-1, 1]) {
      const u = s * L, yy = ridgeY(u);
      b.rod([u, yy, 0], [u + s * 0.55, yy + 0.55, 0], 0.11, ridge, { rt: 0.015, seg: 5, b: bkt });
      b.rod([u - s * 0.2, yy, 0], [u + s * 0.22, yy + 0.66, 0], 0.085, ridge, { rt: 0.012, seg: 5, b: bkt });
    }
  }
  // gable walls
  if (gable) {
    for (const su of [-1, 1]) {
      const x = (su * w) / 2;
      const pts = [];
      const N = 8;
      for (let i = 0; i <= N; i++) {
        const z = -d / 2 + (d * i) / N;
        pts.push([x, Math.max(y, yAt(x, Math.abs(z) / hd) - 0.14), z]);
      }
      const tris = [];
      for (let i = 0; i < N; i++) {
        const A = [x, y - 0.01, pts[i][2]], B = [x, y - 0.01, pts[i + 1][2]];
        // wind the faces so that they point outward along x
        if (su > 0) tris.push(A, pts[i + 1], B, A, pts[i], pts[i + 1]);
        else tris.push(A, B, pts[i + 1], A, pts[i + 1], pts[i]);
      }
      b.tris(tris, gable, { b: 'brick' });
    }
  }
  return ridgeY(0);
}

/** Hip (or hip-and-gable looking) roof centred on the origin, long axis X */
export function hipRoof(b, o) {
  const {
    w, d, y, rise = 2, over = 0.9, lift = 0.7, ridgeLen = Math.max(0.2, w - d * 0.8), color = '#bc5a36',
    ridge = '#8a3322', trim = '#e9dcc0', under = '#6b3a28', row = 0.46, bkt = 'tile', swallow = true, ornament = false,
  } = o;
  const W = w / 2 + over, D = d / 2 + over, L = ridgeLen / 2;
  const k = Math.max(0.45, Math.min(1, w / 9)); // ridge heft follows the size of the roof
  const hy = (s, v) => y + rise * Math.pow(v, 1.45) + lift * Math.pow(Math.abs(s), 5) * (1 - v) * (1 - v);
  const front = (sz) => (s, v) => [s * lerp(W, L, v), hy(s, v), sz * lerp(D, 0, v)];
  const side = (sx) => (s, v) => [sx * lerp(W, L, v), hy(s, v), s * lerp(D, 0, v)];
  for (const k of [-1, 1]) {
    patchSurface(b, front(k), 14, 6, color, under, bkt, 0.18);
    patchSurface(b, side(k), 10, 6, color, under, bkt, 0.18);
    // tile rows
    for (let x = -W + row * 0.7; x <= W - row * 0.5; x += row) {
      const vmax = Math.min(1, (W - Math.abs(x)) / (W - L));
      const f = front(k);
      let prev = null;
      for (let i = 0; i <= 4; i++) {
        const v = (vmax * i) / 4;
        const q = f(x / lerp(W, L, v), v);
        q[1] += 0.04;
        if (prev) b.rod(prev, q, 0.09, color, { ...rodO, b: bkt });
        prev = q;
        if (i === 0) b.box(0.18, 0.16, 0.12, q[0], q[1] - 0.06, q[2] + k * 0.02, '#d9c39c', { b: bkt });
      }
    }
    for (let z = -D + row * 0.7; z <= D - row * 0.5; z += row) {
      const vmax = 1 - Math.abs(z) / D;
      const f = side(k);
      let prev = null;
      for (let i = 0; i <= 3; i++) {
        const v = (vmax * i) / 3;
        const q = f(z / Math.max(1e-3, lerp(D, 0, v)), v);
        q[1] += 0.04;
        if (prev) b.rod(prev, q, 0.09, color, { ...rodO, b: bkt });
        prev = q;
        if (i === 0) b.box(0.12, 0.16, 0.18, q[0] + k * 0.02, q[1] - 0.06, q[2], '#d9c39c', { b: bkt });
      }
    }
  }
  // corner ridges with upturned flourishes
  for (const sx of [-1, 1])
    for (const sz of [-1, 1]) {
      let prev = null;
      for (let i = 0; i <= 6; i++) {
        const v = i / 6;
        const q = [sx * lerp(W, L, v), hy(1, v) + 0.12, sz * lerp(D, 0, v)];
        if (prev) b.rod(prev, q, 0.14 * k, ridge, { ...rodO, seg: 6, b: bkt });
        prev = q;
      }
      const c = [sx * W, hy(1, 0) + 0.12, sz * D];
      b.rod(c, [sx * (W + 0.35), c[1] + 0.3, sz * (D + 0.35)], 0.12 * k, ridge, { rt: 0.07 * k, seg: 6, b: bkt });
      b.rod([sx * (W + 0.35), c[1] + 0.3, sz * (D + 0.35)], [sx * (W + 0.42), c[1] + 0.3 + 0.52 * k, sz * (D + 0.42)], 0.07 * k, ridge, { rt: 0.01, seg: 5, b: bkt });
    }
  // main ridge
  const ry = y + rise;
  const ext = swallow ? L + 0.5 : L;
  const ridgeY = (x) => ry + 0.2 + (swallow ? 0.75 * Math.pow(Math.max(0, (Math.abs(x) / ext - 0.45) / 0.55), 2) : 0);
  for (let i = 0; i < 16; i++) {
    const x0 = -ext + (2 * ext * i) / 16, x1 = -ext + (2 * ext * (i + 1)) / 16;
    b.rod([x0, ridgeY(x0), 0], [x1, ridgeY(x1), 0], 0.24 * k, ridge, { seg: 6, open: true, b: bkt });
    b.rod([x0, ridgeY(x0) - 0.24 * k, 0], [x1, ridgeY(x1) - 0.24 * k, 0], 0.13 * k, trim, { seg: 5, open: true });
  }
  if (swallow)
    for (const s of [-1, 1]) {
      const x = s * ext, yy = ridgeY(x);
      b.rod([x, yy, 0], [x + s * 0.7 * k, yy + 0.75 * k, 0], 0.16 * k, ridge, { rt: 0.02, seg: 5, b: bkt });
      b.rod([x - s * 0.3 * k, yy, 0], [x + s * 0.25 * k, yy + 0.9 * k, 0], 0.11 * k, ridge, { rt: 0.015, seg: 5, b: bkt });
    }
  if (ornament) dragons(b, ry + 0.42, L * 0.95);
  return ry;
}

/** 剪瓷雕: porcelain-shard dragons chasing a flaming pearl along the ridge */
export function dragons(b, y, half) {
  const scale = ['#1d9a78', '#27b08a', '#2a7fb8', '#e9b62f', '#d94f2b'];
  for (const s of [-1, 1]) {
    const body = scale[s < 0 ? 0 : 2];
    const n = 22;
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      const x = s * (0.75 + t * (half - 1.1));
      const yy = y + 0.24 + Math.sin(t * Math.PI * 3.2) * 0.26 - t * 0.06;
      const r = 0.2 * (1 - t * 0.6);
      b.ico(r, x, yy, 0, body, { b: 'gloss', d: 0 });
      if (i % 3 === 1) b.cone(r * 0.55, r * 1.5, x, yy + r, 0, '#e9b62f', { b: 'gloss', seg: 4 });
      if (i % 6 === 3) for (const z of [-1, 1]) b.rod([x, yy, 0], [x - s * 0.1, yy - 0.34, z * 0.24], 0.045, '#d94f2b', { b: 'gloss' });
    }
    // head turned back toward the pearl
    const hx = s * 0.72, hyy = y + 0.34;
    b.box(0.42, 0.28, 0.3, hx, hyy, 0, body, { b: 'gloss' });
    b.box(0.3, 0.09, 0.24, hx - s * 0.25, hyy - 0.2, 0, '#d94f2b', { b: 'gloss', rz: s * 0.25 });
    for (const z of [-1, 1]) {
      b.sphere(0.07, hx - s * 0.06, hyy + 0.12, z * 0.16, '#fff3d0', { b: 'gloss', ws: 6, hs: 4 });
      b.rod([hx + s * 0.1, hyy + 0.12, z * 0.08], [hx + s * 0.42, hyy + 0.55, z * 0.18], 0.04, '#e9b62f', { b: 'gloss', rt: 0.01 });
      b.rod([hx - s * 0.2, hyy - 0.02, z * 0.1], [hx - s * 0.5, hyy + 0.18, z * 0.32], 0.02, '#f2e4c0', { b: 'gloss', rt: 0.006 });
    }
  }
  b.sphere(0.27, 0, y + 0.45, 0, '#f3a21d', { b: 'glow', ws: 10, hs: 8 });
  for (let k = 0; k < 7; k++) {
    const a = -1.2 + k * 0.4;
    b.cone(0.07, 0.38, Math.sin(a) * 0.34, y + 0.45 + Math.cos(a) * 0.36, 0, '#e4461f', { b: 'gloss', rz: -a, seg: 4 });
  }
}

/** octagonal stone eave for the twin pagodas */
export function octRoof(b, { ro, ri, y, rise = 0.6, lift = 0.35, color = '#8d8578', under = '#6e665a' }) {
  const P = (i, r) => {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    return [Math.cos(a) * r, Math.sin(a) * r];
  };
  const hy = (s, v) => y + rise * Math.pow(v, 1.4) + lift * Math.pow(Math.abs(s), 4) * (1 - v) * (1 - v);
  for (let i = 0; i < 8; i++) {
    const pt = (s, v) => {
      const t = (s + 1) / 2, r = lerp(ro, ri, v);
      const A = P(i, r), B = P(i + 1, r);
      return [lerp(A[0], B[0], t), hy(s, v), lerp(A[1], B[1], t)];
    };
    patchSurface(b, pt, 6, 3, color, under, 'flood', 0.2);
    const rows = Math.max(3, Math.round((ro * 0.76) / 0.34));
    for (let k = 0; k < rows; k++) {
      const s = -1 + (2 * (k + 0.5)) / rows;
      let prev = null;
      for (let j = 0; j <= 2; j++) {
        const q = pt(s, (j / 2) * 0.96);
        q[1] += 0.03;
        if (prev) b.rod(prev, q, 0.07, color, { seg: 4, open: true, b: 'flood' });
        prev = q;
      }
      const e = pt(s, 0);
      b.box(0.14, 0.14, 0.14, e[0], e[1] - 0.03, e[2], '#a59d8d', { b: 'flood', ry: -((i + 0.5) / 8) * Math.PI * 2 });
    }
    // hip ridge + wind bell at each corner
    const A = pt(-1, 0), M = pt(-1, 0.5), Z = pt(-1, 1);
    for (const q of [A, M, Z]) q[1] += 0.1;
    b.rod(A, M, 0.11, color, { seg: 5, b: 'flood' });
    b.rod(M, Z, 0.11, color, { seg: 5, b: 'flood' });
    b.rod(A, [A[0] * 1.07, A[1] + 0.34, A[2] * 1.07], 0.09, color, { rt: 0.02, seg: 5, b: 'flood' });
    b.cyl(0.05, 0.11, 0.2, 6, A[0], A[1] - 0.45, A[2], '#8a6a2a', { b: 'metal' });
    b.box(0.015, 0.25, 0.015, A[0], A[1] - 0.25, A[2], '#3a2d18', { b: 'metal' });
  }
}

export function lantern(b, x, y, z, s = 1, { light = true, hang = 0.25, color = '#e2301c', sway = 0.06 } = {}) {
  const seed = rng();
  const o = { b: 'lantern', sway: sway * s, seed, j: 0.03 };
  b.sphere(0.32 * s, x, y, z, color, { ...o, sy: 0.84, ws: 10, hs: 7 });
  for (const k of [-1, 1]) b.cyl(0.15 * s, 0.15 * s, 0.08 * s, 8, x, y + k * 0.28 * s, z, '#e3b23c', o);
  b.cyl(0.02 * s, 0.02 * s, hang * s, 3, x, y + (0.3 + hang / 2) * s, z, '#3a2a18', { b: 'cloth', sway: sway * s * 0.5, seed });
  b.cyl(0.035 * s, 0.07 * s, 0.24 * s, 5, x, y - 0.44 * s, z, '#eab23a', o);
  if (light) b.light(x, y, z, 2.6 * s, '#ff8a3c', 0.75);
}

/** a sagging string of lanterns between two points */
export function lanternString(b, a, c, n = 5, s = 0.7, sag = 0.5) {
  let prev = a;
  const steps = (n + 1) * 2;
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const p = [lerp(a[0], c[0], t), lerp(a[1], c[1], t) - Math.sin(t * Math.PI) * sag, lerp(a[2], c[2], t)];
    b.rod(prev, p, 0.018, '#2c1d12', { seg: 3, open: true });
    if (i % 2 === 0 && i < steps) lantern(b, p[0], p[1] - 0.46 * s, p[2], s, { hang: 0.18, sway: 0.11 });
    prev = p;
  }
}

/** posts + two rails along a polyline (y given per point) */
export function railing(b, pts, h, color, { step = 1.1, bkt = 'stone', post = 0.16 } = {}) {
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay, az] = pts[i - 1], [cx, cy, cz] = pts[i];
    const len = Math.hypot(cx - ax, cz - az);
    const n = Math.max(1, Math.round(len / step));
    for (let k = 0; k <= n; k++) {
      const t = k / n;
      const x = lerp(ax, cx, t), y = lerp(ay, cy, t), z = lerp(az, cz, t);
      b.block(post, h, post, x, y, z, color, { b: bkt });
      b.sphere(post * 0.62, x, y + h + post * 0.4, z, color, { ws: 6, hs: 4, b: bkt });
    }
    b.rod([ax, ay + h * 0.85, az], [cx, cy + h * 0.85, cz], post * 0.45, color, { seg: 4, b: bkt });
    b.rod([ax, ay + h * 0.42, az], [cx, cy + h * 0.42, cz], post * 0.32, color, { seg: 4, b: bkt });
  }
}

/** flat wall slab with arched (or pointed) openings, extruded along +z. Centered in x, base at y=0 */
export function archedWall(b, { w, h, depth, openings, color, bkt = 'matte', x = 0, y = 0, z = 0, ry = 0 }) {
  const shape = new THREE.Shape();
  shape.moveTo(-w / 2, 0);
  shape.lineTo(-w / 2, h);
  shape.lineTo(w / 2, h);
  shape.lineTo(w / 2, 0);
  shape.lineTo(-w / 2, 0);
  for (const o of openings) {
    const hole = new THREE.Path();
    const { x: ox, w: ow, h: oh, pointed = false, base = 0.02 } = o;
    const r = ow / 2;
    hole.moveTo(ox - r, base);
    if (pointed) {
      const spring = oh - ow * 0.78;
      hole.lineTo(ox - r, spring);
      hole.quadraticCurveTo(ox - r, spring + ow * 0.5, ox, oh);
      hole.quadraticCurveTo(ox + r, spring + ow * 0.5, ox + r, spring);
    } else {
      const spring = oh - r;
      hole.lineTo(ox - r, spring);
      hole.absarc(ox, spring, r, Math.PI, 0, true);
    }
    hole.lineTo(ox + r, base);
    hole.lineTo(ox - r, base);
    shape.holes.push(hole);
  }
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 7 });
  b.geo(g, trs(x, y, z, 0, ry, 0), color, { b: bkt });
  g.dispose();
}

/** 斗拱 bracket set, projecting toward local +z */
export function dougong(b, x, y, z, ry = 0, s = 1, color = '#9b2f1f') {
  b.push(x, y, z, ry, s);
  b.box(0.16, 0.14, 0.2, 0, 0.07, 0, color);
  b.box(0.46, 0.1, 0.16, 0, 0.19, 0.05, '#2e6b5a');
  b.box(0.18, 0.1, 0.42, 0, 0.29, 0.12, color);
  b.box(0.62, 0.1, 0.16, 0, 0.39, 0.22, '#d5a53a');
  b.pop();
}
