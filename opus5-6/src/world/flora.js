// Trees grown from curved limbs, with every leaf, needle tuft and petal instanced.
import * as THREE from 'three';
import { mix } from '../core/builder.js';
import { leafMaterial, leafDepth, KIND } from '../core/materials.js';
import { TAU, lerp, clamp, rng, noise2, distPoly } from '../core/util.js';
import { height, clear, shore, POND, PEAKS, R, ZIGZAG } from './layout.js';
import { scatter } from './nature.js';

const V3 = THREE.Vector3;

// Leaf shapes: [vertices, triangles]
const shapes = {
  tuft: () => { const p = [], i = []; for (let k = 0; k < 6; k++) { const a = (k / 6) * TAU, b = a + 0.32, l = k & 1 ? 1 : 0.8; p.push(0, 0, 0, Math.cos(a) * l, 0.38, Math.sin(a) * l, Math.cos(b) * l * 0.92, 0.3, Math.sin(b) * l * 0.92); i.push(k * 3, k * 3 + 1, k * 3 + 2); } return [p, i]; },
  flower: () => { const p = [], i = []; for (let k = 0; k < 5; k++) { const a = (k / 5) * TAU, w = 0.5; p.push(0, 0, 0, Math.cos(a - w) * 1.08, 0.26, Math.sin(a - w) * 1.08, Math.cos(a + w) * 1.08, 0.26, Math.sin(a + w) * 1.08); const q = k * 3; i.push(q, q + 1, q + 2); } return [p, i]; },
  leaf: () => [[0, 0, -1, 0.42, 0.12, 0, 0, 0.02, 1, -0.42, 0.12, 0], [0, 1, 2, 0, 2, 3]],
  star: () => { const p = [], i = []; for (let k = 0; k < 5; k++) { const a = (k / 5) * TAU; p.push(Math.cos(a - 1.25) * 0.36, 0.08, Math.sin(a - 1.25) * 0.36, Math.cos(a) * 1.05, 0.02, Math.sin(a) * 1.05, Math.cos(a + 1.25) * 0.36, 0.08, Math.sin(a + 1.25) * 0.36); i.push(k * 3, k * 3 + 1, k * 3 + 2); } return [p, i]; },
  pad: () => { const p = [0, 0, 0], i = [], n = 14; for (let k = 0; k <= n; k++) { const a = 0.22 + (k / n) * (TAU - 0.44); p.push(Math.cos(a), 0.1 + 0.03 * Math.sin(a * 3), Math.sin(a)); if (k) i.push(0, k + 1, k); } return [p, i]; },
  lotus: () => { const p = [], i = []; for (const [n, l, h, w, o] of [[8, 1, 0.42, 0.3, 0], [7, 0.72, 0.85, 0.26, 0.4], [5, 0.36, 1.05, 0.2, 0.2]]) for (let k = 0; k < n; k++) { const a = (k / n) * TAU + o, c = Math.cos(a), s = Math.sin(a), q = p.length / 3; p.push(c * 0.1, 0, s * 0.1, c * l * 0.75 - s * w, h * 0.55, s * l * 0.75 + c * w, c * l, h, s * l, c * l * 0.75 + s * w, h * 0.55, s * l * 0.75 - c * w); i.push(q, q + 1, q + 2, q, q + 2, q + 3); } return [p, i]; },
  blade: () => [[-0.3, 0, 0, 0.3, 0, 0, 0.2, 0.7, 0.12, -0.2, 0.7, 0.12, 0, 1.35, 0.46], [0, 1, 2, 0, 2, 3, 3, 2, 4]],
};
const sprout = {};
for (const k in shapes) sprout[k] = [];
const q = new THREE.Quaternion(), up = new V3(0, 1, 0), e = new THREE.Euler();
// Add one leaf. n is the direction the whole clump faces, used for soft shading.
function leaf(shape, kind, x, y, z, size, n, rnd, shade, sway, rot) { sprout[shape].push({ kind, x, y, z, size, n, rnd, shade, sway, rot }); }

function cloud(b, shape, kind, c, rx, ry, rz, count, size, r, sway, core) {
  // A rounded pad of foliage over a dark core that hides the gaps
  if (core) b.ball(c.x, c.y, c.z, rx * 0.74, ry * 0.7, rz * 0.74, core, { seg: 8, r: 0.95 });
  for (let i = 0; i < count; i++) {
    const u = r() * 2 - 1, a = r() * TAU, s = Math.sqrt(1 - u * u), n = new V3(Math.cos(a) * s, u, Math.sin(a) * s), k = 0.8 + 0.28 * r();
    if (u < -0.55 && r() < 0.7) continue;
    const x = c.x + n.x * rx * k, y = c.y + n.y * ry * k, z = c.z + n.z * rz * k, pad = new V3(n.x / rx, n.y / ry, n.z / rz).normalize().lerp(up, 0.25).normalize();
    const rot = new THREE.Quaternion().setFromUnitVectors(up, pad).multiply(q.setFromEuler(e.set((r() - 0.5) * 1.1, r() * TAU, (r() - 0.5) * 1.1)));
    leaf(shape, kind, x, y, z, size * r.range(0.75, 1.25), pad, r(), clamp(0.5 + 0.5 * n.y + 0.1 * (r() - 0.5)), sway, rot.clone());
  }
}
const limb = (b, pts, r0, r1, colour) => b.tube(new THREE.CatmullRomCurve3(pts).getPoints(pts.length * 4), (t) => lerp(r0, r1, Math.pow(t, 0.8)), 7, colour, { r: 0.95 });

// Penjing pine: an S-curved trunk with flat clouds of needles held out on level arms
export function pine(b, x, z, h, seed, lean = 1, y = height(x, z)) {
  const r = rng(seed), dir = r() * TAU, dx = Math.cos(dir), dz = Math.sin(dir), P = [];
  for (let i = 0; i <= 5; i++) { const t = i / 5, s = Math.sin(t * 5.2) * 0.26 * h * lean * (0.5 + t * 0.6); P.push(new V3(x + dx * s + r.range(-0.04, 0.04), y - 0.1 + t * h, z + dz * s + r.range(-0.04, 0.04))); }
  limb(b, P, h * 0.075, h * 0.022, mix('#6b4a35', '#4a332a', r()));
  for (let i = 0; i < 4; i++) { const a = r() * TAU; b.tube([new V3(x, y + 0.12, z), new V3(x + Math.cos(a) * h * 0.09, y + 0.03, z + Math.sin(a) * h * 0.09), new V3(x + Math.cos(a) * h * 0.18, y - 0.06, z + Math.sin(a) * h * 0.18)], (t) => h * 0.035 * (1 - t * 0.7), 5, '#5a3f2f', { r: 0.95 }); }
  const curve = new THREE.CatmullRomCurve3(P); let a = r() * TAU;
  const n = 7; for (let i = 0; i < n; i++) {
    const t = lerp(0.36, 0.97, i / (n - 1)), p = curve.getPoint(t), L = h * lerp(0.46, 0.05, Math.pow(i / (n - 1), 1.3)); a += 2.4 + r.range(-0.3, 0.3);
    const end = new V3(p.x + Math.cos(a) * L, p.y + h * 0.03, p.z + Math.sin(a) * L);
    if (L > 0.1) limb(b, [p, new V3(lerp(p.x, end.x, 0.5), p.y - h * 0.035, lerp(p.z, end.z, 0.5)), end], h * 0.026, h * 0.012, '#5a3f2f');
    const w = h * lerp(0.27, 0.2, i / n) * r.range(0.9, 1.15); cloud(b, 'tuft', KIND.pine, new V3(end.x, end.y + h * 0.05, end.z), w, h * 0.075, w * 0.85, Math.round(95 * clamp(h / 2.4, 0.5, 1.2)), h * 0.052 + 0.018, r, 0.25, '#1f3b2b');
  }
}
// Broad trees: plum, peach, maple, ginkgo
export function tree(b, x, z, h, seed, kind, shape, opt = {}) {
  const r = rng(seed), y = height(x, z), bark = opt.bark || '#4d372f', trunk = [], bend = r() * TAU;
  for (let i = 0; i <= 3; i++) { const t = i / 3, s = Math.sin(t * 2.6) * 0.13 * h; trunk.push(new V3(x + Math.cos(bend) * s, y - 0.1 + t * h * 0.5, z + Math.sin(bend) * s)); }
  limb(b, trunk, h * 0.05, h * 0.03, bark); const top = trunk[3], tips = [];
  const n = opt.arms || 5; for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + r.range(-0.4, 0.4), L = h * r.range(0.26, 0.42), rise = h * r.range(0.16, 0.38), m = new V3(top.x + Math.cos(a) * L * 0.5, top.y + rise * 0.4 + r.range(0, 0.1), top.z + Math.sin(a) * L * 0.5), en = new V3(top.x + Math.cos(a) * L, top.y + rise, top.z + Math.sin(a) * L);
    limb(b, [top, m, en], h * 0.026, h * 0.008, bark); tips.push(en, m.clone().lerp(en, 0.35).add(new V3(r.range(-0.2, 0.2), h * 0.1, r.range(-0.2, 0.2))));
    const a2 = a + r.sign() * 0.8, sub = new V3(m.x + Math.cos(a2) * L * 0.55, m.y + rise * 0.5, m.z + Math.sin(a2) * L * 0.55); limb(b, [m, m.clone().lerp(sub, 0.5).add(new V3(0, 0.03, 0)), sub], h * 0.014, h * 0.006, bark); tips.push(sub);
  }
  tips.push(new V3(top.x, top.y + h * 0.36, top.z));
  for (const t of tips) { const w = h * r.range(0.13, 0.19); cloud(b, shape, kind, t, w, w * 0.72, w, opt.per || 105, opt.size || 0.062, r, 0.45, null); }
}
export function willow(b, x, z, h, seed) {
  const r = rng(seed), y = height(x, z), bark = '#5b4a38', P = [new V3(x, y - 0.1, z), new V3(x + 0.08 * h, y + h * 0.25, z), new V3(x - 0.02 * h, y + h * 0.5, z + 0.05 * h)]; limb(b, P, h * 0.06, h * 0.035, bark);
  const top = P[2]; for (let i = 0; i < 9; i++) {
    const a = (i / 9) * TAU + r.range(-0.2, 0.2), L = h * r.range(0.24, 0.4), crest = new V3(top.x + Math.cos(a) * L, top.y + h * r.range(0.18, 0.34), top.z + Math.sin(a) * L); limb(b, [top, top.clone().lerp(crest, 0.5).add(new V3(0, h * 0.08, 0)), crest], h * 0.022, h * 0.007, bark);
    for (let k = 0; k < 11; k++) {
      const t = r.range(0.3, 1.08), sx = lerp(top.x, crest.x, t) + r.range(-0.14, 0.14) * h * 0.6, sz = lerp(top.z, crest.z, t) + r.range(-0.14, 0.14) * h * 0.6, sy = lerp(top.y, crest.y, t) + h * 0.05, drop = Math.min(h * r.range(0.42, 0.78), sy - Math.max(0.12, y + 0.1)), m = Math.round(drop / 0.074), out = new V3(sx - top.x, 0, sz - top.z).normalize();
      for (let j = 0; j < m; j++) { const v = j / m, f = Math.sin(v * 1.5) * 0.2, n = out.clone().multiplyScalar(0.8).add(up).normalize(); const rot = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2 - 0.35 + r.range(-0.25, 0.25), r() * TAU, 0, 'YXZ')); leaf('leaf', KIND.green, sx + out.x * f + r.range(-0.02, 0.02), sy - v * drop, sz + out.z * f + r.range(-0.02, 0.02), 0.092, n, r(), lerp(1, 0.55, v), 0.3 + v * 1.7, rot); }
    }
  }
}
export function bamboo(b, x, z, h, r) {
  const y = height(x, z), lx = r.range(-0.12, 0.12) * h, lz = r.range(-0.12, 0.12) * h, green = mix('#5f8f3c', '#a7a748', r() * 0.6), at = (t) => new V3(x + lx * t * t, y - 0.05 + h * t, z + lz * t * t), N = 9;
  b.tube(Array.from({ length: N + 1 }, (_, i) => at(i / N)), (t) => lerp(0.042, 0.014, t), 6, green, { r: 0.45 });
  for (let i = 1; i < N; i++) { const p = at(i / N); b.cyl(p.x, p.y - 0.012, p.z, 0.046 * (1 - i / N * 0.6), 0.046 * (1 - i / N * 0.6), 0.024, 6, mix(green, '#e8e2b0', 0.45), { r: 0.6 }); }
  for (let i = 0; i < 34; i++) { const t = r.range(0.42, 1.02), p = at(t), a = r() * TAU, d = r.range(0.04, 0.26); const n = new V3(Math.cos(a), 1.2, Math.sin(a)).normalize(); const rot = new THREE.Quaternion().setFromEuler(new THREE.Euler(r.range(0.2, 0.75), -a + Math.PI / 2, r.range(-0.3, 0.3), 'YXZ')); leaf('leaf', KIND.bamboo, p.x + Math.cos(a) * d, p.y - d * 0.35, p.z + Math.sin(a) * d, r.range(0.1, 0.15), n, r(), clamp(t), 0.8, rot); }
}

export function plant(b, ctx) {
  // Pines: the grand old one leans over the water by the moon bridge
  pine(b, -12.9, -5.4, 2.9, 3, 1.25); pine(b, 9.6, -10.5, 2.5, 8); pine(b, -0.9, -12.2, 3.1, 17); pine(b, -11.6, 9.6, 2.7, 26); pine(b, 5.4, 12.3, 2.0, 35, 1.3); pine(b, 14.9, 7.7, 2.1, 52, 1.2); pine(b, 8.2, -13.0, 2.2, 61); pine(b, 15.5, 3.9, 1.5, 66, 1.4);
  const crest = (i, h, s, dx, dz, k) => { const p = PEAKS[i]; pine(b, p[0] + dx, p[1] + dz, h, s, 1.4, p[2] * k); };
  crest(0, 1.25, 71, 1.15, 0.75, 0.52); crest(1, 1.1, 73, 1.05, 0.6, 0.46); crest(3, 1.0, 79, 0.45, 0.6, 0.6); crest(5, 0.9, 83, 0.35, 0.3, 0.6); crest(0, 0.95, 91, -0.6, 1.2, 0.42);
  // Blossom
  for (const [x, z, h, s] of [[-0.5, -5.9, 2.7, 101], [-3.4, 9.9, 0, 0], [3.6, 12.9, 2.6, 113], [-4.1, 14.4, 2.9, 127], [-12.4, 5.6, 2.8, 131], [1.0, -7.4, 2.5, 139], [13.4, 9.3, 2.2, 149], [8.6, -7.6, 2.4, 151], [-0.2, 14.4, 2.4, 157], [-1.0, 7.2, 2.3, 163], [-9.6, -6.9, 2.3, 167], [4.4, 7.3, 2.3, 173]]) if (h) tree(b, x, z, h, s, KIND.blossom, 'flower', { bark: '#46312c', size: 0.058, per: 118 });
  // Maple and ginkgo
  tree(b, -9.6, 13.2, 3.1, 201, KIND.maple, 'star', { size: 0.075, per: 100 }); tree(b, 11.9, -10.5, 2.9, 211, KIND.maple, 'star', { size: 0.075, per: 100 }); tree(b, 0.2, -14.4, 3.0, 223, KIND.maple, 'star', { size: 0.075, per: 100 }); tree(b, 5.0, -15.0, 3.2, 227, KIND.green, 'star', { size: 0.075, per: 100 }); tree(b, 13.6, -6.6, 2.4, 229, KIND.maple, 'star', { size: 0.07, per: 90 });
  // Willows lean over the canal
  willow(b, 3.4, -3.1, 3.0, 301); willow(b, -0.6, 5.7, 2.7, 307); willow(b, -5.6, 14.9, 2.9, 311); willow(b, 11.2, 4.0, 2.4, 317); willow(b, -8.9, -4.2, 2.6, 331);
  // Bamboo behind the moon gate, and a smaller stand beside the southern hall
  const r = rng(77); let n = 0; for (let i = 0; i < 900 && n < 52; i++) { const x = r.range(10.8, 14.2), z = r.range(-10.6, -6.2); if (!clear(x, z, -0.1) || (x - 10.7) * 0.8 - (z + 6.8) * 0.6 < 0.5) continue; bamboo(b, x, z, r.range(2.0, 3.3), r); n++; }
  n = 0; for (let i = 0; i < 700 && n < 26; i++) { const x = r.range(-14.6, -11.8), z = r.range(6.0, 11.0); if (!clear(x, z, -0.1)) continue; bamboo(b, x, z, r.range(1.6, 2.6), r); n++; }
  // Shrubs, grass and flowers
  scatter(401, 70, 2600, 0.15, null, (x, z, y, k) => { const s = k.range(0.14, 0.3); cloud(b, 'leaf', KIND.green, new V3(x, y + s * 0.45, z), s, s * 0.72, s, 46, 0.055, k, 0.12, '#24402a'); });
  scatter(409, 4200, 26000, -0.18, null, (x, z, y, k) => { leaf('blade', KIND.grass, x, y - 0.01, z, k.range(0.07, 0.15), up, k(), k.range(0.55, 1), 1.0, new THREE.Quaternion().setFromEuler(new THREE.Euler(k.range(-0.2, 0.2), k() * TAU, k.range(-0.2, 0.2)))); });
  scatter(419, 620, 6000, -0.05, null, (x, z, y, k) => { leaf('flower', KIND.flower, x, y + k.range(0.06, 0.14), z, k.range(0.028, 0.05), up, k(), 1, 0.8, new THREE.Quaternion().setFromEuler(new THREE.Euler(k.range(-0.4, 0.4), k() * TAU, k.range(-0.4, 0.4)))); });
  // Reeds at the water's edge
  const rr = rng(431); n = 0; for (let i = 0; i < 12000 && n < 420; i++) { const x = rr.range(-R, R), z = rr.range(-R, R), d = shore(x, z); if (d < 0.02 || d > 0.32 || Math.hypot(x, z) > R - 1 || Math.sin(x * 0.9 + 2) * Math.cos(z * 0.8) < 0.45) continue; for (let k = 0; k < 4; k++) leaf('blade', KIND.grass, x + rr.range(-0.1, 0.1), -0.15, z + rr.range(-0.1, 0.1), rr.range(0.28, 0.52), up, rr(), 0.9, 2.2, new THREE.Quaternion().setFromEuler(new THREE.Euler(rr.range(-0.2, 0.2), rr() * TAU, rr.range(-0.2, 0.2)))); n++; }
}

// Lotus: pads lie on the water, flowers stand a little above it
export function lotuses() {
  const r = rng(601), spots = []; let n = 0; for (let i = 0; i < 9000 && n < 190; i++) {
    const inPond = r() < 0.3, x = inPond ? POND.x + r.range(-2.4, 2.4) : r.range(5.2, 11.5), z = inPond ? POND.z + r.range(-1.9, 1.9) : r.range(5.6, 11.6), d = shore(x, z), s = r.range(0.13, 0.27);
    if (d < s + 0.04 || (inPond && (x - POND.x) * 0.7 + (z - POND.z) < -0.1) || distPoly(x, z, ZIGZAG) < 0.62 + s || Math.hypot(x - 8.6, z - 11.8) < 0.75 || (!inPond && noise2(x * 0.7, z * 0.7 + 3) < 0.4) || spots.some((q) => Math.hypot(q[0] - x, q[1] - z) < (q[2] + s) * 0.86)) continue;
    spots.push([x, z, s]); const n3 = new V3(0, 1, 0); leaf('pad', KIND.lotus, x, 0.012 + r() * 0.012, z, s, n3, r(), r.range(0.7, 1), 0, new THREE.Quaternion().setFromEuler(new THREE.Euler(0, r() * TAU, 0)));
    if (r() < 0.36) { const y = r.range(0.1, 0.3); leaf('lotus', KIND.bloom, x + s * 0.7, y, z, r.range(0.085, 0.13), n3, r(), 1, 0.5, new THREE.Quaternion().setFromEuler(new THREE.Euler(r.range(-0.2, 0.2), r() * TAU, r.range(-0.2, 0.2)))); } n++;
  }
}

export function growLeaves(density = 1) {
  const mat = leafMaterial(), depth = leafDepth(), group = new THREE.Group(), M = new THREE.Matrix4(), s = new V3(), p = new V3();
  for (const k in sprout) {
    let list = sprout[k]; const mix2 = rng(3); for (let i = list.length - 1; i > 0; i--) { const j = (mix2() * (i + 1)) | 0; [list[i], list[j]] = [list[j], list[i]]; } if (density < 1) list = list.filter((_, i) => ((i * 0.618034) % 1) < density);
    const [pos, idx] = shapes[k](), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    // Shade petals from heart to tip
    const c = []; for (let i = 0; i < pos.length; i += 3) { const d = clamp(Math.hypot(pos[i], pos[i + 1], pos[i + 2])); const v = lerp(0.72, 1.12, d); c.push(v, v, v); } g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
    const m = new THREE.InstancedMesh(g, mat, list.length), a = new Float32Array(list.length * 4), pad = new Float32Array(list.length * 3), fat = density < 1 ? 1.14 : 1;
    list.forEach((l, i) => { M.compose(p.set(l.x, l.y, l.z), l.rot, s.setScalar(l.size * fat)); m.setMatrixAt(i, M); a.set([l.kind, l.rnd, l.shade, l.sway], i * 4); pad.set([l.n.x, l.n.y, l.n.z], i * 3); });
    g.setAttribute('aLeaf', new THREE.InstancedBufferAttribute(a, 4)); g.setAttribute('aPad', new THREE.InstancedBufferAttribute(pad, 3));
    m.customDepthMaterial = depth; m.castShadow = k !== 'blade'; m.receiveShadow = true; m.frustumCulled = false; if (k === 'blade' || k === 'pad') m.layers.set(2);
    // Shadows and reflections need only a share of the leaves
    const all = list.length, some = Math.round(all * 0.5); m.onBeforeShadow = () => { m.count = some; }; m.onAfterShadow = () => { m.count = all; }; m.onBeforeRender = (_r, _s, c) => { m.count = c.userData.mirror ? some : all; }; m.onAfterRender = () => { m.count = all; }; m.name = 'leaves-' + k; group.add(m); sprout[k] = [];
  }
  return group;
}
