// Everything on wheels: red-canopied pedicabs, a tide of e-scooters, green-and-white buses, taxis, cargo trikes, porcelain trucks.
import * as THREE from 'three';
import { Builder, K } from '../core/builder.js';
import { vehicleMaterial } from '../core/materials.js';
import { ANIM as A } from './people.js';
import { RING, NB, roadY, eastX } from '../world/roads.js';
import { ST_X } from '../world/street.js';
import { CITY } from '../world/layout.js';
import { Path, mulberry, TAU, lerp } from '../core/util.js';
import { glowTex } from '../world/sky.js';

const wheel = (b, x, y, z, r, w = 0.09, spokes = false) => {
  b.setExt(1, y, z, r); b.s('#1c1a19', K.PLAIN); b.push(); b.m.multiply(new THREE.Matrix4().makeTranslation(x, y, z)); b.rot(0, 0, Math.PI / 2);
  if (spokes) { b.tube(Array.from({ length: 15 }, (_, i) => { const a = (i / 14) * TAU; return [Math.cos(a) * r, 0, Math.sin(a) * r]; }), 0.022, 4, false); b.s('#b9bdbf', K.GOLD); for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI; b.beam([Math.cos(a) * r, 0, Math.sin(a) * r], [-Math.cos(a) * r, 0, -Math.sin(a) * r], 0.012, 0.012); } }
  else { b.cyl(r, r, w, 11, 0, -w / 2, 0, 'yY'); b.s('#c9cdd0', K.GLAZE); b.cyl(r * 0.55, r * 0.55, w * 1.08, 5, 0, -w * 0.54, 0, 'yY'); }
  b.pop(); b.setExt(0, 0, 0, 1);
};
const paint = (b, k = K.GLAZE) => { b.setExt(-1, 0, 0, 1); b.s('#ffffff', k); };
const fix = (b, c, k = K.PLAIN, r = 0) => { b.setExt(0, 0, 0, 1); b.s(c, k, r); };

const TYPES = {
  scooter: { len: 0.95, make(b) { paint(b); b.box(0.2, 0.1, 0.42, 0, 0.17, 0, ''); b.box(0.24, 0.44, 0.07, 0, 0.17, 0.27, ''); b.box(0.2, 0.2, 0.36, 0, 0.2, -0.22, ''); fix(b, '#1c1a19'); b.box(0.18, 0.07, 0.42, 0, 0.4, -0.18, ''); b.box(0.46, 0.03, 0.03, 0, 0.68, 0.24, ''); b.box(0.04, 0.3, 0.04, 0, 0.42, 0.26, ''); fix(b, '#fff2cc', K.LAMP); b.sphere(0.045, 6, 0, 0.56, 0.32); fix(b, '#ff3a2a', K.LAMP); b.box(0.1, 0.04, 0.02, 0, 0.36, -0.41, ''); wheel(b, 0, 0.13, 0.36, 0.13, 0.07); wheel(b, 0, 0.13, -0.34, 0.13, 0.07); }, riders: [[0, 0.12, -0.08, A.RIDE]], colors: ['#c8371f', '#e8e4da', '#2f6b8c', '#e0a93c', '#3a3a3a', '#6fb09a', '#e58aa0'], v: 3.1 },
  pedicab: { len: 2.1, make(b) {
    paint(b); b.box(0.82, 0.12, 0.75, 0, 0.36, -0.45, ''); b.box(0.82, 0.46, 0.08, 0, 0.46, -0.84, ''); for (const s of [-1, 1]) b.box(0.05, 0.24, 0.62, s * 0.4, 0.46, -0.5, '');
    fix(b, '#7a2018', K.FABRIC); b.box(0.7, 0.08, 0.44, 0, 0.47, -0.55, '');
    for (const s of [1, -1]) { paint(b, K.FABRIC); b.grid((u, v) => { const a = lerp(-0.25, 2.2, v); return [lerp(-0.45, 0.45, u), 0.95 + Math.sin(a) * 0.52, -0.55 + Math.cos(a) * 0.55 * 1.05]; }, 4, 7, { flip: s > 0 }); }
    fix(b, '#e0a93c', K.FABRIC); for (let i = 0; i < 8; i++) b.box(0.09, 0.09, 0.015, -0.4 + i * 0.114, 0.74, 0.02, ''); fix(b, '#5a5f60', K.GOLD); for (const s of [-1, 1]) { b.beam([s * 0.42, 0.5, -0.1], [s * 0.43, 0.84, 0.0], 0.025, 0.025); b.beam([s * 0.42, 0.5, -0.85], [s * 0.44, 1.3, -0.85], 0.025, 0.025); }
    fix(b, '#2c3a38'); b.tube([[0, 0.4, -0.1], [0, 0.34, 0.4], [0, 0.72, 0.85], [0, 0.3, 1.02]], 0.03, 5); b.beam([0, 0.34, 0.4], [0, 0.62, 0.3], 0.035, 0.035); b.box(0.16, 0.05, 0.22, 0, 0.62, 0.28, ''); b.box(0.5, 0.03, 0.03, 0, 0.8, 0.84, '');
    fix(b, '#e2321c', K.LANTERN); b.sphere(0.07, 6, 0.38, 0.66, 0.05); b.sphere(0.07, 6, -0.38, 0.66, 0.05); fix(b, '#fff2cc', K.LAMP); b.sphere(0.04, 5, 0, 0.7, 0.92);
    wheel(b, 0, 0.28, 1.02, 0.28, 0.04, true); wheel(b, 0.46, 0.3, -0.45, 0.3, 0.04, true); wheel(b, -0.46, 0.3, -0.45, 0.3, 0.04, true); },
    riders: [[0, 0.22, 0.24, A.PEDAL, 'farmer'], [-0.18, 0.33, -0.52, A.SIT], [0.18, 0.33, -0.52, A.SIT, 'photo']], colors: ['#c8371f', '#b32a1c', '#d8502e'], v: 1.65 },
  taxi: { len: 2.7, make(b) { paint(b); b.extrude([[-1.25, 0.22], [1.25, 0.22], [1.3, 0.55], [1.18, 0.68], [0.62, 0.74], [-1.12, 0.74], [-1.27, 0.6]], 1.05); fix(b, '#23323a', K.GLAZE); b.extrude([[-1.0, 0.74], [0.66, 0.74], [0.28, 1.1], [-0.68, 1.12]], 0.94); paint(b); b.box(0.98, 0.05, 0.96, 0, 1.09, 0, ''); }, rot: true, extra(b) { fix(b, '#fff2cc', K.LAMP); for (const s of [-1, 1]) b.box(0.2, 0.09, 0.04, s * 0.36, 0.5, 1.29, ''); fix(b, '#ff3a2a', K.LAMP); for (const s of [-1, 1]) b.box(0.2, 0.08, 0.04, s * 0.38, 0.52, -1.27, ''); fix(b, '#fff0c0', K.LAMP); b.box(0.34, 0.1, 0.14, 0, 1.14, -0.15, ''); for (const [x, z] of [[0.48, 0.78], [-0.48, 0.78], [0.48, -0.78], [-0.48, -0.78]]) wheel(b, x, 0.21, z, 0.21, 0.13); }, riders: [], colors: ['#3fa07a', '#e8e4da', '#2f6b8c', '#d8dcdc', '#8a2a20', '#e0a93c'], v: 3.6 },
  bus: { len: 5.2, make(b) {
    paint(b); b.box(1.22, 0.62, 4.8, 0, 0.28, 0, ''); fix(b, '#f0ede4', K.GLAZE); b.box(1.22, 0.32, 4.8, 0, 1.52, 0, ''); b.box(1.0, 0.12, 3.6, 0, 1.84, -0.2, '');
    fix(b, '#e8e4da', K.WINDOW, 0.93); for (const s of [-1, 1]) b.quad(...(s > 0 ? [[0.6, 0.9, 2.3], [0.6, 0.9, -2.3], [0.6, 1.52, -2.3], [0.6, 1.52, 2.3]] : [[-0.6, 0.9, -2.3], [-0.6, 0.9, 2.3], [-0.6, 1.52, 2.3], [-0.6, 1.52, -2.3]]), [[0, 0], [7, 0], [7, 1], [0, 1]]);
    b.quad([-0.6, 0.9, 2.38], [0.6, 0.9, 2.38], [0.6, 1.52, 2.38], [-0.6, 1.52, 2.38], [[0, 0], [2, 0], [2, 1], [0, 1]]); b.quad([0.6, 0.9, -2.38], [-0.6, 0.9, -2.38], [-0.6, 1.52, -2.38], [0.6, 1.52, -2.38], [[0, 0], [2, 0], [2, 1], [0, 1]]);
    fix(b, '#ffb84a', K.LAMP); b.box(0.8, 0.16, 0.04, 0, 1.6, 2.4, ''); fix(b, '#fff2cc', K.LAMP); for (const s of [-1, 1]) b.box(0.2, 0.1, 0.04, s * 0.42, 0.5, 2.4, ''); fix(b, '#ff3a2a', K.LAMP); for (const s of [-1, 1]) b.box(0.16, 0.14, 0.04, s * 0.45, 0.55, -2.4, '');
    for (const [x, z] of [[0.55, 1.5], [-0.55, 1.5], [0.55, -1.4], [-0.55, -1.4]]) wheel(b, x, 0.28, z, 0.28, 0.16); }, riders: [], colors: ['#3f9a6a', '#3f9a6a', '#2f7fa8'], v: 2.7 },
  trike: { len: 2.0, make(b) { paint(b); b.box(0.86, 0.1, 1.05, 0, 0.32, -0.4, ''); for (const s of [-1, 1]) b.box(0.04, 0.24, 1.05, s * 0.42, 0.4, -0.4, ''); b.box(0.86, 0.24, 0.04, 0, 0.4, -0.92, ''); b.box(0.34, 0.5, 0.08, 0, 0.3, 0.66, ''); fix(b, '#1c1a19'); b.box(0.3, 0.08, 0.3, 0, 0.5, 0.26, ''); b.box(0.5, 0.03, 0.03, 0, 0.86, 0.62, '');
    const cc = ['#e2892e', '#8fb04a', '#c9a368', '#e8e4da', '#5f8a3c', '#d8557e']; for (let i = 0; i < 16; i++) { fix(b, cc[i % 6], K.EARTH); b.sphere(0.13, 6, -0.28 + (i % 4) * 0.19, 0.5 + (i > 11 ? 0.12 : 0), -0.8 + Math.floor((i % 12) / 4) * 0.26, 0.85); }
    fix(b, '#fff2cc', K.LAMP); b.sphere(0.05, 6, 0, 0.7, 0.71); wheel(b, 0, 0.18, 0.72, 0.18, 0.08); wheel(b, 0.42, 0.18, -0.5, 0.18, 0.08); wheel(b, -0.42, 0.18, -0.5, 0.18, 0.08); }, riders: [[0, 0.24, 0.2, A.RIDE, 'farmer']], colors: ['#2f6b8c', '#c8371f', '#3f8a6a'], v: 2.0 },
  truck: { len: 3.8, make(b) { paint(b); b.box(1.12, 0.9, 0.95, 0, 0.3, 1.2, ''); fix(b, '#23323a', K.GLAZE); b.box(1.0, 0.36, 0.05, 0, 0.78, 1.67, ''); for (const s of [-1, 1]) b.box(0.03, 0.32, 0.55, s * 0.565, 0.78, 1.25, ''); fix(b, '#6b675e'); b.box(1.12, 0.12, 2.5, 0, 0.36, -0.55, ''); fix(b, '#b98a4a', K.WOOD, 0.4); for (const s of [-1, 1]) b.box(0.05, 0.36, 2.5, s * 0.54, 0.48, -0.55, ''); b.box(1.1, 0.36, 0.05, 0, 0.48, -1.78, '');
    const cc = ['#e9efe9', '#6f8fb0', '#9fc0ae', '#b4532e', '#f0ece2']; for (let i = 0; i < 24; i++) { fix(b, cc[i % 5], K.GLAZE); b.lathe([[0.07, 0], [0.13, 0.12], [0.14, 0.24], [0.06, 0.36], [0.09, 0.42]], 7, -0.36 + (i % 4) * 0.24, 0.48, -1.55 + Math.floor(i / 4) * 0.38); }
    fix(b, '#fff2cc', K.LAMP); for (const s of [-1, 1]) b.box(0.18, 0.1, 0.04, s * 0.38, 0.5, 1.69, ''); fix(b, '#ff3a2a', K.LAMP); for (const s of [-1, 1]) b.box(0.14, 0.08, 0.04, s * 0.42, 0.38, -1.82, ''); for (const [x, z] of [[0.5, 1.15], [-0.5, 1.15], [0.5, -1.1], [-0.5, -1.1]]) wheel(b, x, 0.25, z, 0.25, 0.15); }, riders: [], colors: ['#2f6b8c', '#c8371f', '#e8e4da'], v: 2.5 },
};
const NAMES = { scooter: 'E-scooter', pedicab: 'Red-canopy pedicab', taxi: 'Taxi', bus: 'City bus', trike: 'Fruit trike', truck: 'Truck of porcelain' };

export function buildVehicles(W, T) {
  const r = mulberry(5), P = T.P, V = { list: [], paths: {} };
  // The grand tour: ring road -> north bridge -> east bank -> pagoda roundabout -> back again
  const { x0, x1, z0, z1 } = RING, c = W.cross;
  const out = c.offset(-1.05).p, back = c.offset(1.05).p.slice().reverse();
  const ringPts = Path.rounded([[x1 - 0.4, NB.z - 1.05], [x1 - 3, z0], [x0, z0], [x0, z1], [x1, z1], [x1, NB.z + 5], [x1 + 1.2, NB.z + 1.05]], 4).p;
  const ex = eastX(56), arc = []; for (let i = 1; i < 10; i++) { const a = Math.PI - (i / 10) * Math.PI; arc.push([ex + Math.cos(a) * 2.2, 56 + Math.sin(a) * 2.2]); }
  const tour = new Path([...ringPts, ...out.slice(2), ...arc, ...back.slice(0, -2)], true);
  const inner = Path.rounded([[x1 - 1.15, z1 - 1.1], [x1 - 1.15, z0 + 1.15], [x0 + 1.15, z0 + 1.15], [x0 + 1.15, z1 - 1.15]], 3, true);
  const outer = Path.rounded([[x1 + 1.2, z1 + 1.2], [x1 + 1.2, z0 - 1.2], [x0 - 1.2, z0 - 1.2], [x0 - 1.2, z1 + 1.2]], 4, true);
  const arcade = Path.rounded([[ST_X + 0.62, 57], [ST_X + 0.62, -57], [ST_X - 0.62, -57], [ST_X - 0.62, 57]], 0.6, true);
  const lanes = [
    { path: tour, y: roadY, mix: ['bus', 'taxi', 'taxi', 'truck', 'taxi', 'bus', 'trike', 'taxi', 'truck', 'taxi', 'taxi', 'bus', 'trike', 'taxi', 'taxi', 'truck', 'taxi', 'scooter', 'scooter', 'taxi', 'scooter', 'bus', 'scooter', 'scooter', 'taxi', 'trike', 'scooter', 'scooter'], q: [] },
    { path: inner, y: roadY, mix: ['scooter', 'pedicab', 'scooter', 'scooter', 'scooter', 'pedicab', 'scooter', 'trike', 'scooter', 'scooter', 'pedicab', 'scooter', 'scooter', 'scooter'], q: [] },
    { path: outer, y: roadY, mix: ['scooter', 'scooter', 'scooter', 'pedicab', 'scooter', 'scooter', 'scooter', 'scooter', 'pedicab', 'scooter', 'scooter', 'scooter'], q: [] },
    { path: arcade, y: () => CITY + 0.05, mix: ['pedicab', 'scooter', 'pedicab', 'pedicab', 'scooter', 'pedicab', 'pedicab', 'scooter', 'pedicab', 'pedicab'], q: [], slow: 0.8 },
  ];
  const by = Object.fromEntries(Object.keys(TYPES).map((k) => [k, []]));
  for (const L of lanes) {
    const n = L.mix.length; L.mix.forEach((type, i) => { const T0 = TYPES[type], v = { type, L, s: (i / n) * L.path.len + r.range(-1.5, 1.5), v: 0, vmax: T0.v * r.range(0.88, 1.12) * (L.slow || 1), len: T0.len, roll: 0, color: r.pick(T0.colors), i: by[type].length, name: NAMES[type], x: 0, y: 0, z: 0, ry: 0, pitch: 0 }; by[type].push(v); L.q.push(v); V.list.push(v); });
    L.q.sort((a, b) => a.s - b.s);
  }
  const mat = vehicleMaterial(), col = new THREE.Color();
  V.mesh = {};
  for (const [type, list] of Object.entries(by)) {
    if (!list.length) continue;
    const b = new Builder(5000).withExt(); b.setExt(0, 0, 0, 1);
    const t = TYPES[type]; if (t.rot) { b.push(); b.rot(0, -Math.PI / 2, 0); t.make(b); b.pop(); } else t.make(b); t.extra?.(b);
    const g = b.geometry(), im = new THREE.InstancedMesh(g, mat, list.length), ic = new Float32Array(list.length * 3);
    list.forEach((v, i) => { col.set(v.color); ic.set([col.r, col.g, col.b], i * 3); });
    g.setAttribute('iCol', new THREE.InstancedBufferAttribute(ic, 3)); const roll = new THREE.InstancedBufferAttribute(new Float32Array(list.length), 1); g.setAttribute('iRoll', roll); im.userData.roll = roll;
    im.castShadow = im.receiveShadow = true; im.frustumCulled = false; im.layers.enable(1); W.scene.add(im); V.mesh[type] = im;
    for (const v of list) { v.obj = { matrixWorld: new THREE.Matrix4() }; v.riders = []; t.riders.forEach((q, k) => { if (k === 2 && r.chance(0.35)) return; v.riders.push({ look: q[4] || r.pick(['rider', 'rider', 'rider', 'capman', 'woman']), a: q[3], p: q }); }); if (type === 'scooter' && r.chance(0.35)) v.riders.push({ look: r.pick(['woman', 'girl', 'rider']), a: A.RIDE, p: [0, 0.14, -0.34] }); }
  }
  // riders join the crowd renderer
  V.seat = () => { for (const v of V.list) for (const q of v.riders) q.h = P.add(q.look, q.a, q.p[0], q.p[1], q.p[2], 0, { parent: v.obj, speed: q.a === A.PEDAL ? 5 : 1, s: 0.92, name: null, out: v.type !== 'pedicab' || q.a === A.PEDAL }); };
  // headlight pools
  const hl = new THREE.InstancedMesh(new THREE.PlaneGeometry(1.5, 3.4).rotateX(-Math.PI / 2).translate(0, 0, 2.6), new THREE.MeshBasicMaterial({ map: glowTex(), color: '#ffdf9a', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 }), V.list.length); hl.frustumCulled = false; W.scene.add(hl);
  const q = {}, q2 = {}, M = new THREE.Matrix4(), E = new THREE.Euler(0, 0, 0, 'YXZ'), Qn = new THREE.Quaternion(), pos = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);
  V.update = (t, dt, S) => {
    const night = S.night; hl.visible = night > 0.05; hl.material.opacity = night * 0.34; let n = 0;
    for (const L of lanes) {
      const Q = L.q, N = Q.length, len = L.path.len;
      for (let i = 0; i < N; i++) {
        const v = Q[i], a = Q[(i + 1) % N]; let gap = a.s - v.s; if (gap < 0) gap += len; gap -= (a.len + v.len) / 2 + 0.5;
        // look ahead to slow for bends
        L.path.at(v.s, q); L.path.at(v.s + 2.2 + v.len * 0.4, q2); let bend = Math.abs(Math.atan2(Math.sin(q2.h - q.h), Math.cos(q2.h - q.h)));
        const want = Math.min(v.vmax * (1 - Math.min(0.55, bend * 0.75)) * (S.rain > 0.3 ? 0.82 : 1), Math.max(0, gap * 1.15)); v.v += (want - v.v) * Math.min(1, dt * (want < v.v ? 5 : 1.3)); v.s = (v.s + v.v * dt) % len; v.roll += v.v * dt;
      }
      for (const v of Q) {
        const w = v.len * 0.32; L.path.at(v.s + w, q); L.path.at(v.s - w, q2);
        const x = (q.x + q2.x) / 2, z = (q.z + q2.z) / 2, ya = L.y(q.x, q.z), yb = L.y(q2.x, q2.z), dx = q.x - q2.x, dz = q.z - q2.z, dl = Math.hypot(dx, dz) || 1;
        v.x = x; v.z = z; v.y = (ya + yb) / 2; v.ry = Math.atan2(dx, dz); E.set(-Math.atan2(ya - yb, dl), v.ry, 0); Qn.setFromEuler(E); M.compose(pos.set(x, v.y + Math.sin(t * 13 + v.i) * 0.004 * v.v, z), Qn, one);
        const im = V.mesh[v.type]; im.setMatrixAt(v.i, M); im.userData.roll.array[v.i] = v.roll; v.obj.matrixWorld.copy(M); for (const h of v.riders) P.place(h.h); if (hl.visible) { M.elements[13] += 0.05; hl.setMatrixAt(n++, M); }
      }
    }
    for (const im of Object.values(V.mesh)) { im.instanceMatrix.needsUpdate = true; im.userData.roll.needsUpdate = true; } hl.instanceMatrix.needsUpdate = true;
  };
  return V;
}
