// Who is where, doing what: tea tables, stalls, the Yingge troupe, the opera, monks, tea pickers, strollers.
import { Builder, K, cityMesh } from '../world/deps.js';
import { lantern, PAL, column, clump } from '../world/kit.js';
import { CITY, EAST, WALL_X, WALL_H, ISLET, TEMPLE, PAGODA, height, shoreW, shoreE } from '../world/layout.js';
import { deckY, WEST, EASTB, FLOAT0, FLOAT1, DECK } from '../world/bridge.js';
import { ST_X, ARCHES } from '../world/street.js';
import { People, ANIM as A } from './people.js';
import { Path, mulberry, TAU, lerp, clamp, smooth } from '../core/util.js';

export function buildTown(W) {
  const r = mulberry(99), P = new People(W.scene, r), b = new Builder(120000);
  const T = { P, walkers: [], bridge: [], yingge: [], updaters: [] };
  const face = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);

  // --- gongfu tea tables -------------------------------------------------------
  // Low table, slotted tray, clay pot, three cups in a triangle, thermos, bamboo stools
  const teaTable = (x, z, y = CITY, n = 4, ry = 0) => {
    b.at(x, y, z, ry);
    b.s('#7a4a2e', K.WOOD, 0.4); b.box(0.95, 0.06, 0.7, 0, 0.36, 0, ''); for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.box(0.06, 0.36, 0.06, sx * 0.4, 0, sz * 0.28);
    b.s('#4a2c1c', K.WOOD); b.box(0.5, 0.05, 0.34, 0, 0.42, 0, '');
    b.s('#93452c', K.CLAY); b.sphere(0.075, 8, -0.1, 0.54, 0, 0.85); b.tube([[-0.04, 0.53, 0], [0.03, 0.58, 0]], 0.018, 4); b.sphere(0.02, 5, -0.1, 0.62, 0);
    b.s('#f3efe4', K.GLAZE); for (const [cx, cz] of [[0.11, -0.07], [0.11, 0.07], [0.2, 0]]) b.cyl(0.022, 0.036, 0.04, 7, cx, 0.47, cz);
    b.s('#c8371f', K.GLAZE); b.cyl(0.06, 0.055, 0.26, 7, 0.38, 0.42, -0.24); b.s('#d8a441', K.PLAIN); b.sphere(0.05, 5, -0.34, 0.45, 0.2, 0.5); b.sphere(0.045, 5, -0.27, 0.45, 0.24, 0.5);
    b.pop();
    for (let i = 0; i < n; i++) {
      const a = ry + (i / n) * TAU + 0.4, px = x + Math.sin(a) * 0.92, pz = z + Math.cos(a) * 0.82;
      b.s('#c69a55', K.FABRIC); b.cyl(0.15, 0.17, 0.24, 8, px, y, pz);
      P.add(r.pick(['elder', 'elder', 'man', 'woman']), i === 0 ? A.POUR : r.chance(0.75) ? A.DRINK : A.SIT, px, y, pz, face(px, pz, x, z), { hair: r.chance(0.6) ? '#bdb8b0' : null, name: r.pick(['Ah Gong', 'Ah Ma', 'Uncle Tan', 'Auntie Lim', 'Uncle Ng']) });
    }
    W.smoke.push({ x, y: y + 0.65, z, kind: 'tea' });
  };
  W.banyans.forEach(([x, z, s], i) => { if (i === 6) return; const y = height(x, z); const prom = x < -30 && x > -34; teaTable(prom ? x + 0.05 : x + 1.6, z + (prom ? 2.75 : 1.9), y, 4, i); if (i % 2 === 0) teaTable(prom ? x - 0.05 : x - 1.9, z - 2.7, y, 3, i + 1); });
  for (const [x, z] of [[-57.5, -6.6], [-44.2, 11.8], [-55.8, 45], [-81.8, 20.4], [-101.5, 20], [86.4, 11.2], [74.8, 11.5], [-37, -40], [-36, 24]]) teaTable(x, z, x > -38.5 && x < -34 ? CITY + WALL_H + 0.03 : height(x, z), 4, x);

  // --- street food ---------------------------------------------------------------
  const stall = (x, z, ry, color, kind) => {
    const y = height(x, z);
    b.at(x, y, z, ry);
    b.s('#8a5a38', K.WOOD, r()); b.box(1.7, 0.62, 0.75); b.s('#c9cdd0', K.GLAZE); b.box(1.74, 0.05, 0.79, 0, 0.62, 0, '');
    b.s('#5a3a26', K.WOOD); for (const s of [-1, 1]) for (const d of [-1, 1]) b.box(0.05, 1.55, 0.05, s * 0.86, 0, d * 0.42);
    for (let i = 0; i < 6; i++) { b.s(i % 2 ? color : '#efe6d2', K.FABRIC); const x0 = -0.98 + i * 0.327; b.quad([x0, 1.5, 0.75], [x0 + 0.327, 1.5, 0.75], [x0 + 0.327, 1.86, 0], [x0, 1.86, 0]); b.quad([x0 + 0.327, 1.5, -0.65], [x0, 1.5, -0.65], [x0, 1.86, 0], [x0 + 0.327, 1.86, 0]); b.quad([x0 + 0.327, 1.48, 0.75], [x0, 1.48, 0.75], [x0, 1.84, 0], [x0 + 0.327, 1.84, 0]); }
    lantern(b, 0.8, 1.35, 0.6, 0.12); lantern(b, -0.8, 1.35, 0.6, 0.12);
    if (kind === 'beef') { b.s('#a5764a', K.WOOD); b.cyl(0.26, 0.26, 0.14, 10, 0.2, 0.67, 0); b.s('#b8443a', K.EARTH); b.sphere(0.18, 7, 0.2, 0.84, 0, 0.5); b.s('#8a4a3a'); for (let i = 0; i < 12; i++) b.sphere(0.045, 5, -0.6 + (i % 4) * 0.11, 0.72 + (i > 7 ? 0.06 : 0), -0.12 + Math.floor((i % 8) / 4) * 0.12); }
    else if (kind === 'fruit') { for (let i = 0; i < 26; i++) { b.s(r.pick(['#e2892e', '#e0c040', '#8fb04a', '#c8371f', '#d8557e']), K.PLAIN); b.sphere(0.07, 5, -0.7 + (i % 9) * 0.175, 0.72, -0.2 + Math.floor(i / 9) * 0.2); } }
    else if (kind === 'oyster') { b.s('#22201e', K.GLAZE); b.cyl(0.24, 0.32, 0.07, 14, -0.25, 0.68, 0); b.s('#e0b85a', K.PLAIN); b.disc(0.22, 12, -0.25, 0.76, 0, 1); b.s('#efe9dc', K.GLAZE); for (let i = 0; i < 4; i++) b.cyl(0.08, 0.12, 0.03, 9, 0.35 + (i % 2) * 0.28, 0.68, -0.15 + Math.floor(i / 2) * 0.28); }
    else { b.s('#c9a368', K.FABRIC); for (let i = 0; i < 3; i++) b.cyl(0.24, 0.24, 0.13, 10, -0.35, 0.67 + i * 0.14, 0); b.s('#f2a0b0', K.PLAIN); for (let i = 0; i < 8; i++) b.sphere(0.055, 5, 0.2 + (i % 4) * 0.14, 0.71, -0.1 + Math.floor(i / 4) * 0.16, 0.6); }
    b.pop();
    const c = Math.cos(ry), s = Math.sin(ry), at = (lx, lz) => [x + lx * c + lz * s, z - lx * s + lz * c];
    const [vx, vz] = at(kind === 'beef' ? 0.2 : 0, -0.72); P.add(kind === 'beef' ? 'cook' : 'server', kind === 'beef' ? A.POUND : kind === 'oyster' ? A.PICK : A.IDLE, vx, y, vz, ry, { speed: kind === 'beef' ? 7.5 : 1.4, shirt: kind === 'beef' ? '#f2efe6' : null, name: kind === 'beef' ? 'Beef-ball pounder' : 'Stallholder' });
    for (let i = 0; i < 2 + (r() * 2 | 0); i++) { const [qx, qz] = at(-0.7 + i * 0.65, 1.15 + r() * 0.35); P.add(r.pick(['man', 'woman', 'bagger', 'girl', 'photo']), r.pick([A.IDLE, A.IDLE, A.PHOTO]), qx, height(qx, qz), qz, ry + Math.PI + r.range(-0.4, 0.4), { name: 'Hungry customer' }); }
    if (kind !== 'fruit') W.smoke.push({ x: at(-0.25, 0)[0], y: y + 0.85, z: at(-0.25, 0)[1], kind: 'steam' });
    W.lamp(at(0, 0.8)[0], at(0, 0.8)[1], 2.6, [1, 0.62, 0.3], 0.9);
  };
  const KIN = ['beef', 'oyster', 'kueh', 'fruit'], SC = ['#c8371f', '#2f6b62', '#d9a13a', '#3f6f8c'];
  [[-55.2, 7.6, Math.PI], [-52.4, 7.8, Math.PI], [-49.6, 7.6, Math.PI], [-55.4, -7.7, 0], [-52.4, -7.7, 0], [-33.3, -9.4, Math.PI / 2], [-33.3, 21.5, Math.PI / 2], [-33.4, 30, Math.PI / 2], [-33.3, 37, Math.PI / 2], [-33.4, -18.4, Math.PI / 2], [-33.4, -26.5, Math.PI / 2], [-33.4, 57, Math.PI / 2], [-45.2, 31, -Math.PI / 2], [-45.2, 34, -Math.PI / 2], [-91, 19.2, Math.PI], [-95.5, 19.2, Math.PI], [74.4, -3.4, -Math.PI / 2], [74.4, 3.2, -Math.PI / 2], [70, 40.5, Math.PI / 2]].forEach(([x, z, ry], i) => stall(x, z, ry, SC[i % 4], KIN[i % 4]));

  // --- strollers ---------------------------------------------------------------------
  const walk = (path, n, o = {}) => {
    for (let i = 0; i < n; i++) {
      const h = P.add(o.look || r.pick(['man', 'man', 'woman', 'woman', 'girl', 'bagger', 'capman', 'elder', 'photo', 'hawker', 'hanfu', 'farmer']), A.WALK, 0, CITY, 0, 0, { name: o.name, s: r.chance(0.12) ? 0.68 : 1, ...o.style });
      const v = (h.s < 0.8 ? 1.0 : 0.72) * r.range(0.75, 1.25); h.sp = v * 9; h.look === 'hawker' && (h.name = 'Shoulder-pole hawker');
      T.walkers.push({ h, path, s: r() * path.len, v, off: r.range(-1, 1) * (o.spread ?? 0.45), dir: r.chance(0.5) ? 1 : -1, y: o.y, pause: 0 });
    }
  };
  const loop = (pts, rad = 1) => Path.rounded(pts, rad, true);
  walk(loop([[-68.1, -56], [-63.9, -56], [-63.9, 56], [-68.1, 56]], 0.8), 92, { spread: 0.55, y: () => CITY + 0.05 });
  walk(new Path([[-70.1, -55], [-70.1, -5]]), 12, { spread: 0.3, y: () => CITY + 0.08 }); walk(new Path([[-70.1, 6], [-70.1, 55]]), 14, { spread: 0.3, y: () => CITY + 0.08 });
  walk(new Path([[-61.9, -55], [-61.9, -5]]), 12, { spread: 0.3, y: () => CITY + 0.08 }); walk(new Path([[-61.9, 6], [-61.9, 55]]), 14, { spread: 0.3, y: () => CITY + 0.08 });
  walk(new Path([[-63, 2.4], [-57.4, 3.9], [-43, 3.9], [-39.6, 2.2], [-31, 1.2]]), 14, { spread: 0.3, y: () => CITY + 0.06 }); walk(new Path([[-63, -2.6], [-57.4, -3.9], [-43, -3.9], [-39.6, -2.2], [-31, -1.2]]), 12, { spread: 0.3, y: () => CITY + 0.06 });
  walk(Path.rounded([[-31.2, -44], [-30.6, -20], [-31, 0], [-30.6, 22], [-30.6, 48], [-31, 62]], 2), 40, { spread: 0.36, y: () => CITY + 0.06 });
  walk(new Path([[WALL_X, -43], [WALL_X, -8]]), 10, { spread: 0.9, y: () => CITY + WALL_H + 0.03 }); walk(new Path([[WALL_X, 8], [WALL_X, 60]]), 14, { spread: 0.9, y: () => CITY + WALL_H + 0.03 });
  walk(loop([[-43.4, -46], [-43.4, 20], [-43.4, 54]], 0.5), 12, { spread: 0.3 }); walk(new Path([[-75.6, -50], [-75.6, 54]]), 10, { spread: 0.2 });
  walk(loop([[-98, 1], [-88, 1], [-88, 10.5], [-98, 10.5]], 1.5), 12, { spread: 0.5, y: () => CITY + 0.1 }); walk(loop([[-97, 7], [-89, 7], [-89, 2.5], [-97, 2.5]], 1.5), 6, { look: 'monk', spread: 0.3, name: 'Monk of Kaiyuan Temple', y: () => CITY + 0.1, style: { shirt: '#c98a3a', pants: '#8a5a2a', hair: '#d9a47e' } });
  walk(loop([[-91.6, 25], [-84, 21.6], [-76.9, 27], [-76.6, 40], [-84, 44.8], [-91.4, 40]], 2), 12, { spread: 0.2 });
  walk(new Path([[72.8, TEMPLE.z], [80.6, TEMPLE.z], [83, TEMPLE.z + 3]]), 13, { spread: 1.1, y: (x) => (x < 81 ? lerp(EAST, TEMPLE.y, clamp((x - 72.5) / 8.5)) + 0.12 : TEMPLE.y + 0.1), name: 'Pilgrim to Han Yu' });
  walk(loop([[PAGODA.x - 5, PAGODA.z - 5], [PAGODA.x + 5, PAGODA.z - 5], [PAGODA.x + 5, PAGODA.z + 5], [PAGODA.x - 5, PAGODA.z + 5]], 2), 12, { spread: 0.3 });
  { const pts = []; for (let z = -36; z < 50; z += 4) if (true) pts.push([W.eastX(z) + 3.0, z]); walk(new Path(pts), 20, { spread: 0.25 }); }
  walk(new Path([[ISLET.x, ISLET.z - 1.6], [ISLET.x + 0.4, ISLET.z + 5], [ISLET.x, ISLET.z + 10]]), 6, { spread: 0.4 });

  // --- people on the bridge (they must clear the boats before it opens) ---------------
  for (let i = 0; i < 62; i++) {
    const h = P.add(r.pick(['man', 'woman', 'girl', 'bagger', 'capman', 'elder', 'photo', 'hanfu', 'hanfu']), A.WALK, 0, 0, 0, 0, { name: 'Crossing the Guangji Bridge' }), v = r.range(0.55, 1); h.sp = v * 9;
    T.bridge.push({ h, x: r.range(-31, 72), z: r.range(-0.75, 0.75), v, dir: r.chance(0.5) ? 1 : -1, stop: 0 });
  }
  T.bridgeClear = () => T.bridge.every((w) => w.x < FLOAT0 - 0.7 || w.x > FLOAT1 + 0.7);

  // --- Yingge dance: Ming warriors of the Water Margin, in the square behind the gate --
  const cols = [['#c8261a', '#1d1a18', '#e0a93c'], ['#1d1a18', '#c8261a', '#e0a93c'], ['#1f6b5a', '#e0a93c', '#c8261a'], ['#e0a93c', '#c8261a', '#1d1a18']], faces = ['#d8402c', '#2f2a28', '#f2ece0', '#3f7f5a', '#e6b083', '#e0a93c'];
  const YC = { x: -49.6, z: 0 };
  for (let i = 0; i < 24; i++) { const c = cols[i % 4]; T.yingge.push({ i, h: P.add('yingge', A.YINGGE, YC.x, CITY + 0.06, YC.z, 0, { shirt: c[0], pants: c[1], skin: r.pick(faces), speed: 5.2, phase: (i % 2) * 0, s: 1.12, name: 'Yingge dancer', out: false }) }); }
  T.lead = P.add('lead', A.YINGGE, YC.x, CITY + 0.06, YC.z, 0, { shirt: '#1f6b5a', pants: '#e0a93c', skin: '#3f7f5a', speed: 5.2, phase: 0, s: 1.18, name: 'Shi Qian with the green snake, leader of the troupe', out: false });
  for (let i = 0; i < 5; i++) { const x = -53.6 + i * 1.5, z = -5.2; P.add('drummer', A.DRUM, x, CITY + 0.06, z, 0, { shirt: '#c8261a', pants: '#e0a93c', speed: 10.4, phase: i * 0.02, name: 'Yingge drummer', out: false }); b.at(x, CITY + 0.06, z + 0.5); b.s('#c8261a', K.WOOD); b.lathe([[0.26, 0.24], [0.33, 0.42], [0.26, 0.6]], 10); b.s('#efe3c8', K.FABRIC); b.disc(0.26, 10, 0, 0.6, 0, 1); b.s('#5a3420', K.WOOD); for (let k = 0; k < 3; k++) { const a = (k / 3) * TAU; b.beam([Math.cos(a) * 0.3, 0, Math.sin(a) * 0.3], [Math.cos(a) * 0.2, 0.3, Math.sin(a) * 0.2], 0.04, 0.04); } b.pop(); }
  for (const s of [-1, 1]) { b.at(YC.x + s * 6.2, CITY, 4.6); b.s('#5a3420', K.WOOD); b.cyl(0.05, 0.04, 3.6, 5); b.s('#c8261a', K.FABRIC); for (const q of [1, -1]) b.quad(...(q > 0 ? [[0.05, 1.3, 0.01], [1.0, 1.4, 0.01], [1.0, 3.3, 0.01], [0.05, 3.5, 0.01]] : [[1.0, 1.4, -0.01], [0.05, 1.3, -0.01], [0.05, 3.5, -0.01], [1.0, 3.3, -0.01]])); W.signs.put(b, '英歌', { x: 0.52, y: 2.4, z: 0.03, vertical: true, h: 1.5, bg: '#c8261a', fg: '#ffe2a0', both: true, glow: 0.4 }); b.pop(); }
  for (let i = 0; i < 46; i++) { const side = i % 2 ? 1 : -1, x = lerp(-55.2, -44, r()), z = side * (side < 0 ? 5.9 + r() * 0.6 : 4.9 + r() * 1.2); if (side < 0 && x > -54.4 && x < -46.8) continue; P.add(r.pick(['man', 'woman', 'photo', 'girl', 'capman', 'bagger']), r.pick([A.CLAP, A.CLAP, A.PHOTO, A.IDLE]), x, CITY + 0.06, z, face(x, z, YC.x + r.range(-2, 2), 0), { name: 'Yingge fan', s: r.chance(0.2) ? 0.68 : 1 }); }

  // --- Teochew opera -------------------------------------------------------------------
  T.opera = [[-51.4, 24.6, '#c23a66'], [-49.6, 25.2, '#e0b04a'], [-47.8, 24.4, '#3f8fa8']].map(([x, z, c], i) => ({ h: P.add('opera', A.OPERA, x, CITY + 1.31, z, 0, { shirt: c, pants: '#f2ece0', skin: '#f6ddd0', s: 1.15, speed: 1.6, name: ['Teochew opera heroine', 'Scholar of the opera', 'The clever maid'][i], out: false }), x, z, i }));
  for (const [x, a] of [[-53.1, A.DRUM], [-46.1, A.SIT]]) P.add('elder', a, x, CITY + 1.31, 23.2, 0.3, { name: 'Opera musician', out: false });
  for (let j = 0; j < 4; j++) for (const s of [-1, 1]) for (let i = 0; i < 4; i++) if (r.chance(0.86)) P.add(r.pick(['elder', 'man', 'woman', 'elder', 'bagger']), r.pick([A.SIT, A.SIT, A.CLAP * 0 + A.DRINK]), -49.6 + s * 2.1 - 1.2 + i * 0.8, CITY + 0.17, 30.45 + j * 1.7, Math.PI, { name: 'Opera regular', hair: r.chance(0.6) ? '#c2bdb4' : null });

  // --- hillside, riverbank, temples -------------------------------------------------------
  W.teaSpots.filter((_, i) => i % Math.max(1, Math.floor(W.teaSpots.length / 26)) === 0).slice(0, 28).forEach(([x, y, z, ry]) => P.add('picker', A.PICK, x, height(x, z), z, ry, { speed: 3, name: 'Phoenix Dancong tea picker', shirt: r.pick(['#3f6f8c', '#c94f3a', '#e8e2d4', '#5f8a5a']) }));
  for (const z of [-20.4, 16.6, 42, -36, 28.5, 54.5, 9]) { const x = shoreW(z) - 0.42; b.s('#c69a55', K.FABRIC); b.cyl(0.14, 0.16, 0.22, 7, x, CITY + 0.05, z); P.add('angler', A.FISH, x, CITY + 0.07, z, Math.PI / 2, { name: 'Patient angler' }); b.s('#3f6f8c', K.GLAZE); b.cyl(0.1, 0.13, 0.2, 8, x - 0.2, CITY + 0.05, z + 0.45); }
  for (let i = 0; i < 12; i++) P.add(r.pick(['elder', 'man', 'woman']), A.TAICHI, -30.9 + (i % 2) * 1.1, CITY + 0.06, 49.5 + Math.floor(i / 2) * 1.25, Math.PI / 2, { speed: 1.1, phase: 0.1, shirt: '#f0ece2', pants: '#f0ece2', name: 'Riverside tai chi' });
  for (let i = 0; i < 5; i++) { const x = -95 + i * 1.05; P.add(r.pick(['woman', 'elder', 'man']), A.PRAY, x, CITY + 0.1, 7.2, Math.PI, { name: 'Lighting incense' }); }
  for (const [x, z, y] of [[-99, 12, CITY + 0.1], [-46.6, 14.5 + 4.6, CITY], [79, 34, EAST], [86, -8.2, TEMPLE.y + 0.1]]) P.add('sweeper', A.SWEEP, x, y, z, r() * 6, { speed: 2.4, name: 'Sweeping leaves', shirt: '#c98a3a' });
  for (let i = 0; i < 4; i++) P.add('photo', A.PHOTO, TEMPLE.x - 7.4 + (i % 2) * 0.6, TEMPLE.y + 0.1, TEMPLE.z - 1.6 + i * 1.1, Math.PI / 2, { name: 'Visitor' });
  for (let i = 0; i < 6; i++) P.add(r.pick(['photo', 'girl', 'man']), i % 2 ? A.PHOTO : A.IDLE, WALL_X + 1.0, CITY + WALL_H + 0.03, 10 + i * 1.6, Math.PI / 2, { name: 'Watching the river' });
  // potters at the dragon kiln
  for (const [x, z] of [[84.6, 28.6], [85.6, 31.2], [86.8, 24.6]]) P.add('farmer', r.pick([A.PICK, A.IDLE]), x, height(x, z), z, r() * 6, { name: 'Kiln potter', speed: 2 });
  // kite flyers
  T.kites = [[-30.2, 34.2], [ISLET.x + 1.6, ISLET.z + 9.5], [-30.4, -30]].map(([x, z], i) => ({ h: P.add('capman', A.KITE, x, height(x, z), z, 0.8, { s: 0.7, name: 'Kite flyer', out: false }), x, z, i }));

  // --- benches and bikes along the promenade ------------------------------------------------
  for (let z = -40; z < 60; z += 6.6) { if (Math.abs(z) < 5) continue; const x = -29.9; if ([-22, 18, 40].some((q) => Math.abs(q - z) < 3)) continue; b.s('#8a5a38', K.WOOD); b.box(0.36, 0.06, 1.5, x, CITY + 0.32, z, ''); b.s('#6b675e'); for (const s of [-1, 1]) b.box(0.3, 0.32, 0.08, x, CITY, z + s * 0.6); if (r.chance(0.7)) P.add(r.pick(['man', 'woman', 'elder']), A.SIT, x, CITY + 0.12, z - 0.3, Math.PI / 2, { name: 'River watcher' }); if (r.chance(0.6)) P.add(r.pick(['man', 'girl', 'woman']), A.SIT, x, CITY + 0.12, z + 0.35, Math.PI / 2, { name: 'River watcher' }); }
  for (let i = 0; i < 40; i++) { const side = i % 2 ? 1 : -1, z = -55 + i * 2.8; if (Math.abs(z) < 5) continue; const x = ST_X + side * 2.95; b.at(x, CITY + 0.05, z, r.range(-0.3, 0.3)); const c = r.pick(['#c8371f', '#2f6b8c', '#e0a93c', '#dfe3e2', '#3a3a3a', '#6fa08a']); if (r.chance(0.5)) { b.s(c, K.GLAZE); b.box(0.16, 0.2, 0.62, 0, 0.18, 0, ''); b.box(0.2, 0.42, 0.08, 0, 0.18, 0.34, ''); b.s('#222'); b.box(0.18, 0.06, 0.4, 0, 0.4, -0.12, ''); b.box(0.42, 0.03, 0.03, 0, 0.66, 0.32, ''); for (const q of [-0.32, 0.36]) { b.push(); b.m.multiply(b.m.clone().identity().makeTranslation(0, 0.12, q)); b.rot(0, 0, Math.PI / 2); b.cyl(0.12, 0.12, 0.07, 9, 0, -0.035, 0, 'yY'); b.pop(); } } else { b.s('#8a4a2a', K.CLAY); b.cyl(0.14, 0.22, 0.34, 8); clump(b, r, 0, 0.52, 0, 0.29, r.pick(['#5f8a3c', '#c23a66', '#4c7a3a']), 24, 1.05); } b.pop(); }

  const mesh = cityMesh(b); W.scene.add(mesh);


  // --- motion --------------------------------------------------------------------------------
  const q = {};
  let yt = 0, frame = 0;
  T.update = (t, dt, S) => {
    frame++;
    for (const w of T.walkers) {
      if (w.pause > 0) { w.pause -= dt; if (w.pause <= 0) P.setAnim(w.h, A.WALK, w.v * 9); continue; }
      if (Math.random() < dt * 0.012) { w.pause = 2 + Math.random() * 5; P.setAnim(w.h, w.h.look === 'photo' ? A.PHOTO : A.IDLE, 1.2); continue; }
      const hurry = S.rain > 0.3 ? 1.45 : 1;
      w.s += w.v * dt * w.dir * hurry;
      if (!w.path.closed) { if (w.s > w.path.len) { w.s = w.path.len; w.dir = -1; } else if (w.s < 0) { w.s = 0; w.dir = 1; } }
      w.path.at(w.s, q);
      const side = w.off + w.dir * 0.12, x = q.x + q.dz * side, z = q.z - q.dx * side, h = w.h;
      h.x = x; h.z = z; h.y = w.y ? w.y(x, z) : height(x, z) + 0.05;
      let d = (w.dir > 0 ? q.h : q.h + Math.PI) - h.ry; d = Math.atan2(Math.sin(d), Math.cos(d)); h.ry += d * Math.min(1, dt * 7);
      P.place(h);
    }
    // bridge crowd
    const closed = W.bridge.isClosed(), wantOpen = W.bridge.want;
    for (const w of T.bridge) {
      const on = w.x > FLOAT0 - 0.75 && w.x < FLOAT1 + 0.75; let v = w.v;
      if (wantOpen || !closed) {
        if (on) { w.dir = w.x < (FLOAT0 + FLOAT1) / 2 ? -1 : 1; v = 2.6; w.stop = 0; }
        else { const nx = w.x + w.dir * 0.4; if ((w.x <= FLOAT0 - 0.75 && nx > WEST.x1 - 0.9 && w.dir > 0) || (w.x >= FLOAT1 + 0.75 && nx < EASTB.x0 + 0.9 && w.dir < 0)) { if (w.stop <= 0 && Math.random() < 0.5) { w.stop = 4 + Math.random() * 8; P.setAnim(w.h, w.h.look === 'photo' ? A.PHOTO : A.IDLE, 1.2); } w.dir *= -1; } }
      }
      if (w.stop > 0) { w.stop -= dt; if (w.stop <= 0) P.setAnim(w.h, A.WALK, w.v * 9); else continue; }
      w.x += w.dir * v * dt; if (w.x > 73.5) w.dir = -1; if (w.x < -31.5) w.dir = 1;
      const h = w.h; let y = deckY(w.x); if (on) y += Math.sin(t * 1.1 + w.x * 0.4) * 0.04;
      h.x = w.x; h.z = w.z + w.dir * 0.12; h.y = y + 0.03; let d = (w.dir * Math.PI) / 2 - h.ry; d = Math.atan2(Math.sin(d), Math.cos(d)); h.ry += d * Math.min(1, dt * 7);
      P.place(h);
    }
    // Yingge formations: two files, a turning ring, a weaving snake
    yt += dt;
    const ph = (yt / 9) % 3, k = Math.floor(ph), f = smooth(0.8, 1, ph - k);
    const form = (m, i) => {
      if (m === 0) { const c = Math.floor(i / 12), n = i % 12; return [-4.6 + n * 0.84, (c ? 1 : -1) * (1.35 + 0.35 * Math.sin(yt * 1.3 + n * 0.5)), c ? Math.PI : 0]; }
      if (m === 1) { const inner = i % 2, a = (i / 24) * TAU + yt * (inner ? -0.35 : 0.35), R = inner ? 1.7 : 3.0; return [Math.sin(a) * R * 1.35, Math.cos(a) * R * 0.95, a + (inner ? 0 : Math.PI)]; }
      const u = i * 0.42 - yt * 0.9; return [Math.sin(u * 0.55) * 4.8, Math.sin(u * 1.1) * 2.5, Math.atan2(-Math.cos(u * 0.55) * 4.8 * 0.55, -Math.cos(u * 1.1) * 2.5 * 1.1)];
    };
    for (const d of T.yingge) {
      const a = form(k, d.i), c = form((k + 1) % 3, d.i), h = d.h; h.x = YC.x + lerp(a[0], c[0], f); h.z = YC.z + lerp(a[1], c[1], f); let dd = lerp(a[2], c[2], f > 0.5 ? 1 : 0) - h.ry; dd = Math.atan2(Math.sin(dd), Math.cos(dd)); h.ry += dd * Math.min(1, dt * 6); P.place(h);
    }
    T.lead.x = YC.x + Math.sin(yt * 0.45) * 5.0; T.lead.z = YC.z + Math.sin(yt * 0.9) * 0.55; T.lead.ry = yt * 0.8; P.place(T.lead);
    for (const o of T.opera) { o.h.x = o.x + Math.sin(t * 0.35 + o.i * 2.1) * 0.75; o.h.z = o.z + Math.sin(t * 0.5 + o.i * 1.3) * 0.5; o.h.ry = Math.sin(t * 0.4 + o.i * 2) * 0.9; P.place(o.h); }
    P.updateUmbrellas(S.rain, dt);
  };
  return T;
}
