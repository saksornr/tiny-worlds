// Boats steer along two loops that share the central canal. Each keeps its distance,
// leans into turns, rides the swell and leaves a wake.
import * as THREE from 'three';
import { Builder, mix } from '../core/builder.js';
import { craft } from '../core/materials.js';
import { TAU, lerp, damp } from '../core/util.js';
import { LOOPS } from '../world/layout.js';
import { gableRoof, C } from '../world/architecture.js';

const LACQ = { r: 0.42 }, GOLD = { r: 0.35, m: 0.8 };
function hull(b, L, W, H, colour, lip, sheer = 0.16) {
  // z is forward
  const half = (v) => W * 0.5 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(v * 2 - 1), 3.2)), 0.62) + 0.03, Y = (v) => H + sheer * Math.pow(Math.abs(v * 2 - 1), 2.6) * 2;
  b.surface(12, 18, (u, v) => { const a = (u - 0.5) * Math.PI, w = half(v), y = Y(v); return [Math.sin(a) * w, lerp(-0.1, y, 1 - Math.pow(Math.cos(a), 0.8)), (v - 0.5) * L]; }, colour, { r: 0.6 });
  b.surface(8, 16, (u, v) => { const w = half(v) * 0.94; return [(u - 0.5) * 2 * w, 0.06 + (Y(v) - H) * 0.8, (v - 0.5) * L * 0.97]; }, mix(colour, '#d9a86a', 0.45), { r: 0.85, flip: true });
  for (const s of [-1, 1]) b.tube(Array.from({ length: 17 }, (_, i) => new THREE.Vector3(s * half(i / 16), Y(i / 16), (i / 16 - 0.5) * L)), 0.022, 5, lip, LACQ);
}
const designs = {
  sampan(b) { hull(b, 2.1, 0.62, 0.14, '#3a2a22', '#6a4a2c'); // black-awning boat
    b.surface(10, 6, (u, v) => { const a = u * Math.PI; return [Math.cos(a) * 0.27, 0.12 + Math.sin(a) * 0.42, lerp(-0.42, 0.42, v)]; }, '#2b2825', { r: 0.85, flip: true }); b.surface(10, 6, (u, v) => { const a = u * Math.PI; return [Math.cos(a) * 0.255, 0.12 + Math.sin(a) * 0.405, lerp(-0.42, 0.42, v)]; }, '#7a5a36', { r: 0.9 });
    for (let i = 0; i < 5; i++) b.torus(0, 0.12, -0.42 + i * 0.21, 0.275, 0.012, '#6a4a2c', { arc: Math.PI, seg: 12 }); return { crew: [{ x: 0.0, z: -0.78, y: 0.09, face: 0, act: 'row', prop: 'oar', hat: 'straw' }, { x: 0, z: 0.66, y: 0.06, face: 0, act: 'sit-talk', prop: 'fan' }], lamps: [[0, 0.5, 0.47]], clear: 1.7 }; },
  cargo(b) { hull(b, 2.2, 0.72, 0.15, '#6a4128', '#93643a'); const cols = ['#c98f3a', '#8a5a30', '#b6423a', '#6f8f5a']; for (let i = 0; i < 7; i++) { const x = ((i % 2) - 0.5) * 0.24, z = -0.18 + ((i / 2) | 0) * 0.23; if (i & 1) b.cyl(x, 0.08, z, 0.09, 0.1, 0.2, 9, cols[i % 4]); else b.box(x, 0.18, z, 0.2, 0.19, 0.2, cols[i % 4]); } for (let i = 0; i < 9; i++) b.ball(-0.12 + (i % 3) * 0.11, 0.3 + (i > 5) * 0.06, 0.02 + ((i / 3) | 0) * 0.1, 0.05, 0.045, 0.05, i % 2 ? '#f0812a' : '#e8a13a', { seg: 7 });
    return { crew: [{ x: 0.02, z: -0.8, y: 0.09, face: 0, act: 'punt', prop: 'punt', hat: 'straw' }], lamps: [[0, 0.42, 0.95]], clear: 1.8 }; },
  painted(b) { hull(b, 3.3, 0.98, 0.17, '#8a1d15', C.gold, 0.2); // pleasure barge with a tiled cabin
    b.box(0, 0.12, -0.05, 0.8, 0.05, 2.0, C.timber); for (const z of [-0.85, -0.3, 0.25, 0.8]) for (const s of [-1, 1]) b.cyl(s * 0.33, 0.12, z - 0.02, 0.024, 0.028, 0.68, 6, C.vermilion, LACQ);
    for (const s of [-1, 1]) { b.box(s * 0.34, 0.22, -0.02, 0.03, 0.17, 1.68, C.beam, { r: 0.55 }); b.box(s * 0.34, 0.33, -0.02, 0.045, 0.03, 1.72, C.gold, GOLD); b.box(s * 0.33, 0.55, -0.6, 0.016, 0.38, 0.46, C.paper, { g: 1.1, ph: 0.2 }); for (let i = 0; i < 4; i++) b.box(s * 0.335, 0.55, -0.8 + i * 0.133, 0.02, 0.38, 0.016, C.vermilion); b.box(s * 0.33, 0.77, -0.02, 0.04, 0.07, 1.72, C.beam); }
    b.push(0, 0, 0, Math.PI / 2); gableRoof(b, 1.72, 0.6, { oEave: 0.18, y: 0.84, rise: 0.32, lift: 0.13, ext: 0.08, waist: 0.5, tile: '#2a6f6a', ridge: C.gold, gap: 0.12, fat: 0.55, tip: 0.1, trimSize: 0.36 }); b.pop();
    b.cyl(0, 0.12, 0.25, 0.05, 0.08, 0.13, 8, C.dark); b.cyl(0, 0.25, 0.25, 0.15, 0.15, 0.025, 12, C.dark, LACQ); for (let i = 0; i < 3; i++) b.ball(0, 0.28 + i * 0.13, 1.64, 0.035, 0.035, 0.035, C.gold, { ...GOLD, seg: 6 });
    return { crew: [{ x: 0, z: -1.28, y: 0.14, face: 0, act: 'row', prop: 'oar', hat: 'straw', robe: '#2f4a78' }, { x: 0, z: 0.62, y: 0.15, face: Math.PI, act: 'sit-tea', prop: 'cup', robe: '#d98a9a' }, { x: 0, z: -0.12, y: 0.15, face: 0, act: 'sit-talk', prop: 'fan', robe: '#e0ddd0', hat: 'cap', hatC: '#23262b' }, { x: 0, z: 1.2, y: 0.14, face: 0, act: 'watch', robe: '#d8b25a' }], lamps: [[-0.36, 0.8, 0.88], [0.36, 0.8, 0.88], [-0.36, 0.8, -0.93], [0.36, 0.8, -0.93]], clear: 2.4 }; },
  raft(b) { for (let i = 0; i < 7; i++) b.tube([new THREE.Vector3((i - 3) * 0.085, 0.13, 0.95), new THREE.Vector3((i - 3) * 0.085, 0.05, 0.7), new THREE.Vector3((i - 3) * 0.085, 0.03, 0), new THREE.Vector3((i - 3) * 0.085, 0.03, -0.85)], 0.043, 7, mix('#a7a04e', '#7f7a3a', i % 2), { r: 0.55 }); for (const z of [-0.6, 0, 0.55]) b.box(0, 0.085, z, 0.6, 0.03, 0.05, '#6a4a2c');
    b.lathe([[0.0, 0.08], [0.1, 0.08], [0.13, 0.2], [0.09, 0.28], [0.1, 0.3]], 10, '#a9803f'); for (const [x, z, r] of [[0.16, 0.42, 0.3], [-0.15, 0.62, -0.5]]) { b.push(x, 0.08, z, r); b.ball(0, 0.13, 0, 0.055, 0.1, 0.075, '#1b1f24', { seg: 8 }); b.tube([new THREE.Vector3(0, 0.18, 0.03), new THREE.Vector3(0, 0.26, 0.05), new THREE.Vector3(0, 0.3, 0.09)], 0.02, 6, '#1b1f24'); b.cone(0, 0.3, 0.1, 0.014, 0.08, 5, '#e8a13a', { rx: 1.7 }); b.box(0, 0.12, -0.08, 0.05, 0.02, 0.1, '#1b1f24'); b.pop(); }
    return { crew: [{ x: 0, z: -0.45, y: 0.08, face: 0, act: 'punt', prop: 'punt', hat: 'straw', robe: '#5a6a58' }], lamps: [[0.2, 0.62, -0.05]], clear: 1.4 }; },
};

export class Boats {
  constructor(scene, town, ctx, water) {
    this.water = water; this.list = []; this.t = 0; const mat = craft({ key: 'craft' });
    this.loops = {}; for (const k in LOOPS) { const c = new THREE.CatmullRomCurve3(LOOPS[k].map(([x, z]) => new THREE.Vector3(x, 0, z)), true, 'centripetal'); c.arcLengthDivisions = 400; this.loops[k] = { c, L: c.getLength() }; }
    const lines = {
      sampan: [['Boatman Ah Fu', 'steers with one oar and strong opinions.'], ['A happy passenger', 'was told the ride takes one song. This is the third song.']], cargo: [['Orange Seller Qiu', 'has never once capsized. Do not ask about the melons.']], raft: [['Fisherman Huang', 'lets the cormorants do the diving.']],
      painted: [['Helmsman Bo', 'ducks at the moon bridge, though he has never needed to.'], ['Lady Su', 'is composing a poem about this exact moment.'], ['Lord Lin', 'thinks the poem is about him.'], ['The lookout', 'is looking out.']],
    };
    const add = (kind, loop, at, speed, robe) => {
      const b = new Builder(), d = designs[kind](b), g = new THREE.Group(), m = new THREE.Mesh(b.build(), mat); m.castShadow = m.receiveShadow = true; g.add(m); scene.add(g);
      const o = { kind, g, loop, s: 0, speed, v: speed, yaw: 0, roll: 0, ph: this.list.length * 1.7, d, name: { painted: 'The painted barge', sampan: 'A black-awning boat', cargo: 'The orange boat', raft: 'The bamboo raft' }[kind] }; if (loop) o.s = at * this.loops[loop].L; else o.c = at;
      d.crew.forEach((c, i) => { const [name, does] = lines[kind][i]; town.add({ ...c, name, does, parent: g, ...(robe && !i ? { robe } : {}) }); }); d.lamps.forEach(([x, y, z]) => ctx.boatLamps.push({ g, x, y, z })); this.list.push(o); return o;
    };
    add('painted', 'south', 0.0, 0.62); add('sampan', 'north', 0.93, 0.7, '#4b7a4a'); add('sampan', 'south', 0.34, 0.72, '#8c6a4a'); add('cargo', 'north', 0.42, 0.6, '#c96f4a'); add('sampan', 'south', 0.68, 0.66, '#2f6f86'); add('raft', null, [5.7, 4.75], 0.22);
    this.p = new THREE.Vector3(); this.q = new THREE.Vector3(); for (const o of this.list) this.place(o, 1);
  }
  place(o, dt) {
    const p = this.p, q = this.q;
    if (o.loop) { const { c, L } = this.loops[o.loop]; c.getPointAt((((o.s % L) + L) % L) / L, p); c.getPointAt((((o.s + 0.5) % L) + L) % L / L, q); q.sub(p); }
    else { const a = this.t * 0.16; p.set(o.c[0] + Math.cos(a) * 0.95, 0, o.c[1] + Math.sin(a) * 0.55); q.set(-Math.sin(a) * 0.95, 0, Math.cos(a) * 0.55); }
    const want = Math.atan2(q.x, q.z); let d = ((want - o.yaw + Math.PI) % TAU + TAU) % TAU - Math.PI; if (dt >= 1) d = want - o.yaw; o.yaw += dt >= 1 ? d : d * (1 - Math.exp(-dt * 3)); o.roll = damp(o.roll, -d * 0.35, 2, dt);
    const t = this.t, b = Math.sin(t * 1.1 + o.ph) * 0.016 + Math.sin(t * 1.9 + o.ph * 2) * 0.008; o.g.position.set(p.x, b + 0.02, p.z); o.g.rotation.set(Math.sin(t * 0.9 + o.ph) * 0.018, o.yaw, o.roll + Math.sin(t * 1.25 + o.ph) * 0.028, 'YXZ'); o.g.updateMatrixWorld();
  }
  update(dt) {
    this.t += dt;
    this.list.forEach((o, i) => {
      if (o.loop) { // give way to anyone ahead
        let want = o.speed; const hx = Math.sin(o.yaw), hz = Math.cos(o.yaw);
        for (const p of this.list) { if (p === o) continue; const dx = p.g.position.x - o.g.position.x, dz = p.g.position.z - o.g.position.z, dist = Math.hypot(dx, dz), ahead = (dx * hx + dz * hz) / (dist || 1), gap = o.d.clear + p.d.clear * 0.6; if (dist < gap + 1.6 && ahead > 0.45) want = Math.min(want, p.v * Math.max(0, (dist - gap * 0.72) / 1.6)); }
        o.v = damp(o.v, want, 1.4, dt); o.s += o.v * dt; }
      this.place(o, dt); if (i < 6) this.water.wake(i, o.g.position.x, o.g.position.z, Math.sin(o.yaw) * (o.v / 0.7), Math.cos(o.yaw) * (o.v / 0.7));
    });
  }
}
