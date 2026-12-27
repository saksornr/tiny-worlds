// Banyans, coral trees (刺桐, the city's old name), bamboo, pines, mangroves, lotus…
import { rng } from '../util/rng.js';

const LEAF = ['#3f6b31', '#4c7d37', '#355e2e', '#578a3a', '#2f5530'];

/** a soft clump of foliage: a core blob plus a shell of small leaves */
export function clump(b, x, y, z, r, colors = LEAF, { leaves = 26, sway = 0.07, flat = 0.7, leafR = 0.22 } = {}) {
  const base = rng.pick(colors);
  b.ico(r * 0.62, x, y, z, base, { b: 'foliage', sy: flat, sway: sway * 0.6, d: 1, j: 0.12 });
  const n = Math.round(leaves * 1.7);
  for (let i = 0; i < n; i++) {
    const u = rng() * 2 - 1, a = rng() * 6.283, k = Math.sqrt(1 - u * u);
    const out = rng.range(0.72, 1.12);
    b.tet(leafR * rng.range(0.7, 1.3), x + Math.cos(a) * k * r * out, y + u * r * flat * out, z + Math.sin(a) * k * r * out, rng.pick(colors), {
      b: 'foliage', sway: sway * rng.range(0.8, 1.4), sy: 0.5, j: 0.18,
    });
  }
}

export function banyan(b, x, y, z, s = 1) {
  b.push(x, y, z, rng() * 6.3, s);
  const bark = '#6f5d49';
  // braided trunk
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * 6.283;
    const bx = Math.cos(a) * 0.55, bz = Math.sin(a) * 0.55;
    b.rod([bx * 2.1, 0, bz * 2.1], [bx * 0.7, 0.9, bz * 0.7], 0.3, bark, { rt: 0.24, seg: 6 });
    b.rod([bx * 0.7, 0.9, bz * 0.7], [bx * 0.55 - bz * 0.5, 2.7, bz * 0.55 + bx * 0.5], 0.3, bark, { rt: 0.2, seg: 6 });
  }
  b.cyl(0.45, 0.7, 2.4, 8, 0, 1.2, 0, '#64523f');
  const crowns = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * 6.283 + rng() * 0.6;
    const len = rng.range(2, 3.4);
    const end = [Math.cos(a) * len, rng.range(3.6, 4.6), Math.sin(a) * len];
    b.rod([0, 2.3, 0], end, 0.22, bark, { rt: 0.08, seg: 6 });
    crowns.push(end);
  }
  crowns.push([0, 5.2, 0]);
  for (const c of crowns) {
    clump(b, c[0], c[1] + 0.3, c[2], rng.range(1.5, 2), LEAF, { leaves: 38 });
    clump(b, c[0] * 0.6 + rng.range(-0.8, 0.8), c[1] + rng.range(0.4, 1.2), c[2] * 0.6 + rng.range(-0.8, 0.8), rng.range(0.9, 1.4), LEAF, { leaves: 18 });
    // aerial roots
    for (let k = 0; k < 4; k++) {
      const rx = c[0] * rng.range(0.55, 1) + rng.range(-0.4, 0.4), rz = c[2] * rng.range(0.55, 1) + rng.range(-0.4, 0.4);
      const low = rng() < 0.25 ? 0 : rng.range(1.2, 2.6);
      b.rod([rx, c[1] - 0.5, rz], [rx + rng.range(-0.15, 0.15), low, rz + rng.range(-0.15, 0.15)], 0.028, '#8a7558', { seg: 3, open: true, b: 'foliage', sway: low ? 0.06 : 0 });
    }
  }
  b.pop();
}

/** Erythrina: pale trunk, sparse leaves, blazing red flower spikes */
export function coralTree(b, x, y, z, s = 1) {
  const origin = b.world(x, y, z);
  b.push(x, y, z, rng() * 6.3, s);
  const bark = '#8d8274';
  b.rod([0, 0, 0], [rng.range(-0.2, 0.2), 1.9, rng.range(-0.2, 0.2)], 0.28, bark, { rt: 0.2, seg: 7 });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * 6.283 + rng() * 0.8;
    const l = rng.range(0.9, 1.9);
    const mid = [Math.cos(a) * l * 0.6, rng.range(2.6, 3.1), Math.sin(a) * l * 0.6];
    const end = [Math.cos(a) * l, rng.range(3.3, 4.3), Math.sin(a) * l];
    b.rod([0, 1.8, 0], mid, 0.14, bark, { rt: 0.09 });
    b.rod(mid, end, 0.09, bark, { rt: 0.04 });
    clump(b, mid[0], mid[1] + 0.25, mid[2], 0.62, ['#4f8638', '#64983f', '#477a33'], { leaves: 12 });
    // flower spikes like little red claws
    for (let f = 0; f < 4; f++) {
      const fx = end[0] + rng.range(-0.55, 0.55), fy = end[1] + rng.range(-0.2, 0.5), fz = end[2] + rng.range(-0.55, 0.55);
      for (let p = 0; p < 7; p++) {
        const pa = (p / 7) * 6.283;
        b.cone(0.07, 0.42, fx + Math.cos(pa) * 0.14, fy + (p % 3) * 0.09, fz + Math.sin(pa) * 0.14, rng.pick(['#e8341f', '#ff4a22', '#d62218']), {
          b: 'foliage', sway: 0.06, seg: 4, rz: -Math.cos(pa) * 1.0, rx: Math.sin(pa) * 1.0,
        });
      }
    }
  }
  b.pop();
  return { x: origin.x, y: origin.y + 3.8 * s, z: origin.z, r: 2.2 * s };
}

export function roundTree(b, x, y, z, s = 1, colors = LEAF) {
  b.push(x, y, z, rng() * 6.3, s);
  b.cyl(0.1, 0.17, 1.3, 6, 0, 0.65, 0, '#6a543e');
  clump(b, 0, 1.9, 0, 0.95, colors, { leaves: 22, flat: 0.85 });
  clump(b, 0.3, 2.5, 0.15, 0.6, colors, { leaves: 10 });
  b.pop();
}

export function pine(b, x, y, z, s = 1) {
  b.push(x, y, z, rng() * 6.3, s);
  const lean = rng.range(-0.25, 0.25);
  b.rod([0, -0.3, 0], [lean, 2.6, 0], 0.16, '#5e4636', { rt: 0.07, seg: 6 });
  const cols = ['#2f5b3a', '#386843', '#274d33', '#416f45'];
  for (let i = 0; i < 4; i++) {
    const r = 1.15 - i * 0.22;
    const yy = 1.1 + i * 0.55;
    b.cone(r, 0.62, lean * (yy / 2.6) + rng.range(-0.12, 0.12), yy + 0.1, rng.range(-0.12, 0.12), rng.pick(cols), { b: 'foliage', sway: 0.035, seg: 7, j: 0.14 });
  }
  b.pop();
}

export function bamboo(b, x, y, z, n = 9, s = 1) {
  b.push(x, y, z, 0, s);
  for (let i = 0; i < n; i++) {
    const bx = rng.range(-0.9, 0.9), bz = rng.range(-0.9, 0.9);
    const h = rng.range(2.8, 4.6);
    const tx = bx + rng.range(-0.5, 0.5), tz = bz + rng.range(-0.5, 0.5);
    b.rod([bx, 0, bz], [tx, h, tz], 0.055, rng.pick(['#8aab45', '#769c3c', '#a0b653']), { rt: 0.028, seg: 5, b: 'foliage' });
    for (let k = 1; k < 5; k++) {
      const t = k / 5;
      b.cyl(0.075, 0.075, 0.03, 5, bx + (tx - bx) * t, h * t, bz + (tz - bz) * t, '#5d7a2e');
    }
    for (let k = 0; k < 16; k++) {
      const t = rng.range(0.5, 1.05);
      b.tet(rng.range(0.22, 0.36), bx + (tx - bx) * t + rng.range(-0.4, 0.4), h * t + rng.range(-0.2, 0.25), bz + (tz - bz) * t + rng.range(-0.4, 0.4), rng.pick(['#6f9a3a', '#8cb148', '#557f30']), {
        b: 'foliage', sway: 0.13, sy: 0.16, sz: 0.4,
      });
    }
  }
  b.pop();
}

export function palm(b, x, y, z, s = 1) {
  b.push(x, y, z, rng() * 6.3, s);
  const lean = rng.range(0.3, 0.8);
  let prev = [0, 0, 0];
  for (let i = 1; i <= 7; i++) {
    const t = i / 7;
    const p = [lean * t * t, 4.6 * t, 0];
    b.rod(prev, p, 0.2 - 0.09 * t, i % 2 ? '#8a7256' : '#7a6249', { seg: 7 });
    prev = p;
  }
  const [tx, ty] = prev;
  for (let f = 0; f < 9; f++) {
    const a = (f / 9) * 6.283 + rng() * 0.3;
    let last = [tx, ty, 0];
    let lastW = 0.04;
    for (let k = 1; k <= 6; k++) {
      const t = k / 6;
      const p = [tx + Math.cos(a) * t * 2.2, ty + 0.9 * Math.sin(t * 2.2) - t * t * 1.25, Math.sin(a) * t * 2.2];
      const w = 0.42 * Math.sin(Math.min(1, t * 0.92) * Math.PI) + 0.02;
      const nx = -Math.sin(a), nz = Math.cos(a);
      b.quad(
        [last[0] + nx * lastW, last[1] - lastW * 0.3, last[2] + nz * lastW],
        [p[0] + nx * w, p[1] - w * 0.3, p[2] + nz * w],
        p, last, '#4f8538', { b: 'foliage', sway: 0.09 * t, j: 0.12 },
      );
      b.quad(
        last, p,
        [p[0] - nx * w, p[1] - w * 0.3, p[2] - nz * w],
        [last[0] - nx * lastW, last[1] - lastW * 0.3, last[2] - nz * lastW],
        '#457832', { b: 'foliage', sway: 0.09 * t, j: 0.12 },
      );
      last = p;
      lastW = w;
    }
  }
  b.sphere(0.2, tx, ty - 0.1, 0, '#b08a3c');
  b.pop();
}

export function bush(b, x, y, z, s = 1, flower = null) {
  b.ico(0.42 * s, x, y + 0.26 * s, z, rng.pick(LEAF), { b: 'foliage', sy: 0.75, sway: 0.02, d: 0, j: 0.15 });
  for (let i = 0; i < 9; i++) {
    const a = rng() * 6.3, r = rng() * 0.42 * s;
    b.tet(0.13 * s, x + Math.cos(a) * r, y + rng.range(0.25, 0.62) * s, z + Math.sin(a) * r, flower && i < 6 ? flower : rng.pick(LEAF), { b: 'foliage', sway: 0.04, j: 0.15 });
  }
}

/** 三角梅 cascading over a wall */
export function bougainvillea(b, x, y, z, w = 2, s = 1) {
  const pink = ['#e0257f', '#d01c6e', '#f04596', '#b9267a'];
  for (let i = 0; i < 70 * s; i++) {
    const u = rng() - 0.5;
    const drop = Math.pow(rng(), 2) * 1.2 * (1 - Math.abs(u));
    b.tet(rng.range(0.1, 0.19), x + u * w, y - drop + rng.range(-0.05, 0.25), z + rng.range(-0.18, 0.28), rng() < 0.22 ? rng.pick(LEAF) : rng.pick(pink), {
      b: 'foliage', sway: 0.035 + drop * 0.02, j: 0.12,
    });
  }
}

export function mangrove(b, x, y, z, s = 1) {
  b.push(x, y, z, rng() * 6.3, s);
  for (let i = 0; i < 6; i++) {
    const a = rng() * 6.3, r = rng.range(0.3, 0.9);
    b.rod([Math.cos(a) * r, -0.5, Math.sin(a) * r], [Math.cos(a) * 0.15, 0.55, Math.sin(a) * 0.15], 0.045, '#6b5138');
  }
  clump(b, 0, 0.95, 0, 0.85, ['#33592c', '#41702f', '#2b4d2b', '#4b7a34'], { leaves: 18, flat: 0.62, sway: 0.04 });
  b.pop();
}

export function lotusPad(b, x, y, z, r, flower = false) {
  b.geo_disc(r, x, y, z, rng.pick(['#3f7d3c', '#4d8f43', '#357036', '#5a9a46']));
  if (flower) lotusBloom(b, x + rng.range(-0.2, 0.2), y + 0.35, z + rng.range(-0.2, 0.2), rng.range(0.7, 1.1), '#f49ac1');
}

export function lotusBloom(b, x, y, z, s, color, bkt = 'foliage', stem = true) {
  if (stem) b.cyl(0.02, 0.025, 0.42, 4, x, y - 0.21, z, '#4f7a34');
  for (let ring = 0; ring < 2; ring++)
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * 6.283 + ring * 0.45;
      const tilt = ring ? 0.45 : 0.95;
      b.sphere(0.14 * s, x + Math.cos(a) * 0.13 * s * (ring ? 0.7 : 1.2), y + 0.07 * s * (ring + 0.4), z + Math.sin(a) * 0.13 * s * (ring ? 0.7 : 1.2), color, {
        b: bkt, sx: 0.55, sy: 1.15, sz: 0.3, ry: -a + Math.PI / 2, rx: tilt, ws: 6, hs: 5, sway: 0.01,
      });
    }
  b.sphere(0.07 * s, x, y + 0.12 * s, z, '#f4cc3c', { ws: 6, hs: 4, b: bkt });
}

export function grassTuft(b, x, y, z, s = 1) {
  for (let i = 0; i < 4; i++)
    b.cone(0.045 * s, rng.range(0.22, 0.45) * s, x + rng.range(-0.18, 0.18), y + 0.12 * s, z + rng.range(-0.18, 0.18), rng.pick(['#87a84a', '#709038', '#9fb957']), {
      b: 'foliage', seg: 3, sway: 0.05, rx: rng.range(-0.3, 0.3), rz: rng.range(-0.3, 0.3),
    });
}
