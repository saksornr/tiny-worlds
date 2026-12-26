import * as THREE from 'three';
import { S, Geo } from '../core/geo.js';
import { H, zOf, vOf, hillY } from '../core/layout.js';
import { C, win, wrap, facade, cornice, bench, lampPost, parkedCar, rock, flag, block, BULB } from './kit.js';
import { hullGeo } from '../life/hulls.js';
const { PI, cos, sin } = Math;
export const ORE = { x: -67, y: 6, z0: -33, z1: 14.5 };

export function buildHarbor(ctx) {
  const g = ctx.g.harbor, { r, signs, lamps } = ctx, Y = 1.0;
  // ---- Bulkheads around the hard edges ----
  const SHEET = S(0x7a6a5c), CAP = S(0xbcb4a4);
  const quay = (pts) => { for (let i = 0; i < pts.length - 1; i++) { const [a, b] = pts[i], [c, d] = pts[i + 1], L = Math.hypot(c - a, d - b), ry = Math.atan2(-(d - b), c - a); g.push((a + c) / 2, 0, (b + d) / 2, ry); g.box(0, -4.4, 0, L + 0.5, 5.28, 0.5, SHEET); g.box(0, 0.88, 0, L + 0.56, 0.16, 0.6, CAP); for (let k = -L / 2 + 0.4; k < L / 2; k += 0.8) g.box(k, -0.6, 0.27, 0.12, 1.4, 0.05, S(0x5f5147)); for (let k = -L / 2 + 1; k < L / 2; k += 2.6) g.cyl(k, 1.04, 0.05, 0.07, 0.09, 0.16, 6, C.iron); g.pop(); } };
  quay([[-14.5, 12.6], [-14.5, -10]]); quay([[-14.5, -10], [-20.5, -10]]); quay([[-20.5, -10], [-20.5, 6.6]]); quay([[-20.5, 6.6], [-42.5, 6.6]]); quay([[-42.5, 6.6], [-42.5, -10]]); quay([[-42.5, -10], [-46, -10]]); quay([[-46, -10], [-46, 2.5]]); quay([[-46, 2.5], [-60, 2.5]]); quay([[-60, 2.5], [-60, -10]]); quay([[-60, -10], [-74.9, -10]]);

  // ---- SS William A. Irvin, retired ore boat, in the Minnesota Slip ----
  {
    const s = new Geo(20000); hullGeo(s, 'irvin'); const m = new THREE.Mesh(s.build(), ctx.mats.city); m.position.set(-17.5, 0, -2.6); m.rotation.y = -PI / 2; m.castShadow = m.receiveShadow = true; ctx.scene.add(m); ctx.pick('irvin', -17.5, 1.6, -2.6, 1.6, 2, 6.5);
    signs.add('WILLIAM A. IRVIN', -16.22, 1.2, 1.7, PI / 2, 2.4, 0.3, { fg: '#fff' });
    for (const z of [-7, 1.5]) g.beam([-16.3, 1.6, z], [-14.6, 1.05, z + 0.6], 0.03, C.woodDk); g.beam([-16.3, 1.7, -2], [-14.7, 1.1, -2], 0.4, C.conc, 0.05); // gangway
    for (let i = 0; i < 10; i++) g.ball(-17.5, 3.6 + Math.sin((i / 9) * PI) * -0.6 + (i < 5 ? 0.2 : 0), -8 + i * 1.2, 0.05, 0.05, 0.05, BULB, 0);
    // the little blue drawbridge over the slip
    const BL = S(0x2f6fae, { r: 0.5, m: 0.2 }), z = 5.9; for (const sz of [-0.45, 0.45]) { g.beam([-20.6, 1.15, z + sz], [-14.4, 1.15, z + sz], 0.12, BL); for (let i = 0; i <= 10; i++) { const x = -20.5 + i * 0.61; g.box(x, 1.2, z + sz, 0.05, 0.5, 0.05, BL); } g.beam([-20.6, 1.7, z + sz], [-14.4, 1.7, z + sz], 0.05, BL); g.box(-20.0, 1, z + sz, 0.18, 3.4, 0.18, BL); g.beam([-20, 4.3, z + sz], [-14.6, 1.7, z + sz], 0.05, BL); g.beam([-20, 4.3, z + sz], [-17.2, 1.7, z + sz], 0.05, BL); g.beam([-20, 4.3, z + sz], [-20.9, 1.7, z + sz], 0.08, BL); } g.box(-17.5, 1.12, z, 6.3, 0.07, 0.9, C.wood); g.beam([-20, 4.35, z - 0.5], [-20, 4.35, z + 0.5], 0.14, BL);
  }
  // ---- Amsoil Arena / DECC ----
  {
    const x = -29.4, z = 1.2, w = 7.2, d = 5.6, GL = S(0x5f8ba0, { r: 0.1, m: 0.55, g: 0xffe0a6, t: 0.2, ns: 1 }), n = 18, WH = S(0xdfe1dd, { r: 0.5, m: 0.15 });
    const arc = (i) => { const t = (i / n) * 2 - 1; return [x + t * w / 2, 2.9 + (1 - t * t) * 1.5]; };
    for (let i = 0; i < n; i++) { const [a, h0] = arc(i), [b, h1] = arc(i + 1); g.quad([a, h0, z + d / 2 + 0.3], [b, h1, z + d / 2 + 0.3], [b, h1, z - d / 2], [a, h0, z - d / 2], WH); g.quad([a, h0 - 0.16, z + d / 2 + 0.3], [b, h1 - 0.16, z + d / 2 + 0.3], [b, h1, z + d / 2 + 0.3], [a, h0, z + d / 2 + 0.3], S(0xb9c2c4, { r: 0.4 }));
      g.quad([a + 0.03, Y, z + d / 2], [b - 0.03, Y, z + d / 2], [b - 0.03, h1 - 0.1, z + d / 2], [a + 0.03, h0 - 0.1, z + d / 2], GL); g.box(b, Y, z + d / 2 + 0.03, 0.05, h1 - 1.1, 0.07, WH); g.quad([b, Y, z - d / 2], [a, Y, z - d / 2], [a, h0, z - d / 2], [b, h1, z - d / 2], S(0x8f8578)); }
    for (const y of [1.9, 2.8, 3.6]) g.box(x, y, z + d / 2 + 0.03, w * (y > 3 ? 0.66 : 1), 0.05, 0.06, WH);
    for (const k of [-1, 1]) { g.box(x + k * w / 2, 0.6, z, 0.12, 2.35, d, S(0xa39a8c)); } g.box(x - 0.4, Y, z + 3.3, 2.2, 0.08, 1.0, C.conc); g.box(x - 0.4, 2.0, z + 3.2, 2.4, 0.1, 0.9, WH);
    signs.add('AMSOIL ARENA', x + 1.6, 2.36, z + d / 2 + 0.09, 0, 2.7, 0.36, { fg: '#ffffff', neon: 1 }); lamps.pool(x, z + 4, 5, [190, 215, 255], 0.5); ctx.pick('arena', x, 2.6, z, 3.6, 2, 3);
  }
  // ---- Great Lakes Aquarium ----
  { const x = -23.1, z = 1.6; g.box(x, 0.6, z, 3.6, 2.3, 4.6, S(0x6f93a0), C.tar); g.quad([x - 1.9, 2.8, z + 2.6], [x + 1.9, 2.8, z + 2.6], [x + 1.9, 3.9, z - 2.4], [x - 1.9, 3.9, z - 2.4], S(0xc9d2d1, { r: 0.4, m: 0.3 })); for (const k of [-1, 1]) g.tri([x + k * 1.8, 2.8, z + 2.4], [x + k * 1.8, 2.8, z - 2.4], [x + k * 1.8, 3.85, z - 2.4], S(0x6f93a0)); facade(g, x - 1.8, Y, z + 2.3, 1, 0, 3.6, 2, 0.95, { bay: 0.6, ww: 0.54, wh: 0.7, lit: 1 }); facade(g, x + 1.8, Y, z + 2.3, 0, -1, 4.6, 2, 0.95, { bay: 0.75, ww: 0.5, wh: 0.6, lit: 0.8 }); signs.add('AQUARIUM', x, 2.94, z + 2.62, 0, 2.2, 0.34, { fg: '#eaf6ff', neon: 1 });
    signs.add(null, x - 1.82, 2.1, z, -PI / 2, 3.4, 1.4, { ppu: 90, draw: (c, w, h) => { c.fillStyle = '#7fb0be'; for (let i = 0; i < 3; i++) { const a = w * (0.2 + i * 0.3), b = h * (0.35 + (i % 2) * 0.3), s = h * 0.17; c.beginPath(); c.ellipse(a, b, s * 1.7, s * 0.75, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(a + s * 1.4, b); c.lineTo(a + s * 2.3, b - s * 0.8); c.lineTo(a + s * 2.3, b + s * 0.8); c.fill(); } } }); }
  // ---- Bayfront Festival Park ----
  {
    const x = -38.3, z = 2.2; g.cyl(x, 0.98, z - 0.3, 3.4, 3.4, 0.06, 36, S(0x828c45)); // lawn
    g.box(x - 2.0, Y, z - 2.6, 3.6, 0.35, 1.8, C.wood); for (let i = 0; i < 8; i++) { const a = (i / 8) * PI, b = ((i + 1) / 8) * PI, X = x - 2.0, q = (t, zz, k) => [X - cos(t) * 1.8 * k, 1.35 + sin(t) * 1.9 * k, zz]; g.quad(q(a, z - 1.6, 1), q(b, z - 1.6, 1), q(b, z - 3.5, 0.72), q(a, z - 3.5, 0.72), S(i % 2 ? 0xf1ece1 : 0x2d5c86)); } g.box(x - 2, 1.35, z - 3.45, 2.5, 1.2, 0.06, S(0x26323b)); for (const k of [-0.8, 0.8]) { g.box(x - 2 + k, 1.35, z - 2.2, 0.3, 0.7, 0.3, C.iron); } lamps.pool(x - 2, z - 2.4, 3, [255, 120, 180], 0.7);
    for (let i = 0; i < 26; i++) { const a = PI * 0.15 + r() * 1.5, d = 1.6 + r() * 2.0; ctx.spots.push({ x: x - 2.0 + cos(a) * d, y: 1.04, z: z - 2.2 + sin(a) * d, ry: Math.atan2(-cos(a), -sin(a)), act: r.chance(0.55) ? 'dance' : r.chance(0.5) ? 'cheer' : 'stand' }); }
    for (const [k, a] of [[-0.45, 'guitar'], [0.1, 'guitar'], [0.6, 'dance']]) ctx.spots.push({ x: x - 2 + k, y: 1.35, z: z - 2.35, ry: 0, act: a });
    ctx.bentley = { x: x + 1.6, y: 1.0, z: z + 1.2 };
  }
  for (let i = 0; i < 9; i++) if (r.chance(0.8)) parkedCar(g, r, -36.5 + i * 0.8, Y, -7.4, r.chance(0.5) ? 0 : PI); for (let i = 0; i < 9; i++) if (r.chance(0.7)) parkedCar(g, r, -36.5 + i * 0.8, Y, -8.8, PI);
  for (let x = -41; x < -21; x += 3.2) lampPost(g, lamps, x, 6.0, { rad: 2.6 });

  // ---- Grain elevators on Rice's Point ----
  {
    const CN = S(0xcfc7b7), CN2 = S(0xc0b8a8), silo = (x, z, R, h) => { g.cyl(x, 0.6, z, R, R, h, 16, r.chance(0.5) ? CN : CN2); };
    for (let i = 0; i < 6; i++) for (let k = 0; k < 2; k++) silo(-58.4 + i * 1.36, -4.6 + k * 1.36, 0.68, 6.2); g.box(-55, 6.8, -3.9, 8.6, 0.9, 2.0, CN); g.box(-57.6, 7.7, -3.9, 2.8, 2.6, 2.2, CN2, C.tar); wrap(g, -57.6, 7.9, -3.9, 2.8, 2.2, 3, 0.8, { bay: 0.6, ww: 0.26, wh: 0.36, lit: 0.3 }); wrap(g, -55, 6.85, -3.9, 8.6, 2.0, 1, 0.8, { bay: 0.7, ww: 0.3, wh: 0.34, lit: 0.3 }, 'fb');
    g.beam([-56.2, 9.6, -3.4], [-50.8, 7.8, -1.5], 0.3, S(0x8d9698)); g.box(-55, 0.8, -1.2, 9.0, 1.6, 2.0, S(0x8c8375), C.tar); for (let i = 0; i < 5; i++) g.beam([-58 + i * 1.6, 5.2, -2.4], [-58 + i * 1.6, 1.8, 3.6], 0.12, S(0x9aa3a5)); signs.add('DULUTH ELEVATOR "A"', -53.4, 5.9, -2.36, 0, 5.6, 0.7, { fg: '#6b5748' });
    for (let i = 0; i < 4; i++) silo(-47.4, -8.4 + i * 0.02 + i * 1.5, 0.74, 3.6); for (let i = 0; i < 4; i++) g.cyl(-47.4, 4.2, -8.4 + i * 1.52, 0.76, 0.1, 0.4, 16, C.steel, null); ctx.pick('elevators', -55, 5, -3.6, 4.4, 5, 2);
    for (const [x, z] of [[-58, -8.2], [-55, -8.2], [-52, 0.8], [-48, 1.4]]) lampPost(g, lamps, x, z, { rad: 3, h: 1.8 });
  }
  // ---- Ore docks: a railroad on stilts that pours mountains into ships ----
  {
    const { x, y, z0, z1 } = ORE, RU = S(0x7d5847, { r: 0.8, m: 0.1 }), RU2 = S(0x68493c), CO = S(0xaaa294);
    for (let z = -13.4; z < z1; z += 1.5) { g.box(x, -5, z, 2.9, 5.9, 0.55, CO); for (const k of [-1.25, -0.42, 0.42, 1.25]) g.beam([x + k, 0.8, z], [x + k * 0.94, y - 0.4, z], 0.16, RU); for (const [a, b] of [[0.9, 3.2], [3.2, 5.5]]) { g.beam([x - 1.25, a, z], [x + 1.25, b, z], 0.07, RU2); g.beam([x + 1.25, a, z], [x - 1.25, b, z], 0.07, RU2); } if (z < z1 - 1.5) for (const k of [-1.25, 1.25]) { g.beam([x + k, 3.2, z], [x + k, 3.2, z + 1.5], 0.09, RU2); g.beam([x + k, 1, z], [x + k, 3.2, z + 1.5], 0.06, RU2); } }
    g.box(x, y - 0.45, (z1 - 14) / 2 - 0.1, 3.1, 0.4, z1 + 14, RU); g.box(x, y - 2.3, (z1 - 11) / 2, 2.3, 1.9, z1 + 11, S(0x74513f)); // pockets
    for (let z = -10; z < z1 - 0.6; z += 0.75) for (const k of [-1, 1]) g.beam([x + k * 1.2, y - 1.6, z], [x + k * 1.75, y - 0.7, z], 0.24, C.steel, 0.06); // raised chutes
    for (let z = 0; z < 10; z += 1.5) g.beam([x + 1.2, y - 2.2, z], [x + 2.9, 3.0, z], 0.26, C.steel, 0.08); // lowered, loading
    for (let z = z0 + 2; z < -14; z += 2) { const gy = H(x, z); if (gy < y - 0.7) { for (const k of [-0.6, 0.6]) g.beam([x + k * 1.5, gy - 0.3, z], [x + k, y - 0.3, z], 0.16, RU); g.beam([x - 0.8, gy, z], [x + 0.6, y - 0.4, z], 0.06, RU2); } } g.box(x, y - 0.4, (z0 - 14) / 2, 1.6, 0.35, -14 - z0, RU2);
    for (const k of [-0.28, 0.28]) g.box(x + k, y - 0.05, (z0 + z1) / 2, 0.05, 0.07, z1 - z0 - 0.6, S(0x8f8b86, { r: 0.35, m: 0.6 })); for (let z = z0; z < z1; z += 0.42) g.box(x, y - 0.05, z, 0.9, 0.03, 0.14, C.woodDk);
    for (const k of [-1.5, 1.5]) { g.beam([x + k, y + 0.35, -13.5], [x + k, y + 0.35, z1], 0.035, C.yellow); for (let z = -13.4; z < z1; z += 1.5) g.box(x + k, y, z, 0.03, 0.35, 0.03, C.yellow); }
    for (let z = -12; z < z1; z += 5) { g.box(x + 1.5, y, z, 0.05, 1.5, 0.05, C.steel); g.box(x + 1.35, y + 1.5, z, 0.32, 0.05, 0.12, BULB); lamps.pool(x, z, 3.6, [255, 190, 110], 0.6); }
    // portal in the hillside
    const pz = z0 + 0.3, py = H(x, z0); g.box(x, 3.4, z0 - 0.5, 3.0, Math.max(4.6, py - 2.6), 1.6, S(0x7f7a72)); g.box(x, y, pz + 0.02, 1.5, 1.45, 0.06, S(0x0c0b0b)); g.cyl(0, 0, 0, 0, 0, 0, 3, C.conc); g.box(x, y + 1.45, pz + 0.05, 1.9, 0.2, 0.2, C.conc); for (let i = 0; i < 16; i++) rock(g, r, x + r.range(-3, 3), H(x, z0 - 0.4) + r.range(-0.8, 0.5), z0 - 0.6 + r.range(-0.8, 0.8), r.range(0.5, 0.9)); ctx.pick('oredock', x, 3.4, 2, 2, 3.4, 10);
    // a classic straight-decker taking on taconite
    const s = new Geo(20000); hullGeo(s, 'moored'); const m = new THREE.Mesh(s.build(), ctx.mats.city); m.position.set(-62.9, -0.25, 4.2); m.rotation.y = -PI / 2; m.castShadow = m.receiveShadow = true; ctx.scene.add(m); ctx.pick('moored', -62.9, 1.6, 4.2, 1.6, 2, 8);
    for (const z of [-3, 11]) g.beam([-64.2, 1.9, z], [-65.6, 1.2, z + 0.7], 0.03, C.woodDk);
  }
  // ---- Harbor buoys ----
  for (const [x, z, c] of [[-20, 15.6, 0x2f8a4a], [-20, 22.6, 0xc0362c], [32, 14.4, 0x2f8a4a], [32, 23.6, 0xc0362c]]) ctx.buoys.push({ x, z, c });
}
