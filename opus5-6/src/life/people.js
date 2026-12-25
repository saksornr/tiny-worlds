// Tiny residents. Each is assembled every frame from instanced parts, so the whole
// town costs a dozen draw calls while everyone still moves in their own way.
import * as THREE from 'three';
import { Builder } from '../core/builder.js';
import { craft } from '../core/materials.js';
import { TAU, lerp, clamp, rng, damp, smooth } from '../core/util.js';
import { footing, PATHS, ZIGZAG, BRIDGE, SLAB, SOUTH, NORTH, TEA, DOCK } from '../world/layout.js';

const V3 = THREE.Vector3, UP = new V3(0, 1, 0);
const make = (fn) => { const b = new Builder(); fn(b); return b.build(); };
const W = '#ffffff';

const parts = {
  robe: () => make((b) => b.lathe([[0.0, 0.03], [0.155, 0.03], [0.15, 0.08], [0.118, 0.22], [0.088, 0.33], [0.098, 0.42], [0.1, 0.475], [0.06, 0.525], [0.03, 0.545], [0, 0.545]], 14, W, { r: 0.85 })),
  skirt: () => make((b) => b.lathe([[0.0, 0.0], [0.2, 0.0], [0.205, 0.05], [0.17, 0.13], [0.1, 0.19], [0.0, 0.2]], 14, W, { r: 0.85 })),
  sash: () => make((b) => { b.lathe([[0.09, 0.3], [0.101, 0.31], [0.101, 0.355], [0.092, 0.365]], 14, W, { r: 0.7 }); b.box(0.02, 0.23, 0.108, 0.035, 0.17, 0.012, W, { rx: -0.18 }); b.beam(-0.055, 0.5, 0.062, 0.02, 0.37, 0.1, 0.022, 0.012, W); b.beam(0.055, 0.5, 0.062, 0.0, 0.4, 0.097, 0.022, 0.012, W); }),
  head: () => make((b) => { b.ball(0, 0, 0, 0.098, 0.105, 0.096, W, { seg: 14, r: 0.7 }); for (const s of [-1, 1]) { b.ball(s * 0.036, 0.004, 0.09, 0.011, 0.016, 0.008, '#1a1210', { seg: 6, r: 0.3 }); b.ball(s * 0.058, -0.028, 0.078, 0.017, 0.011, 0.008, '#ff9d86', { seg: 6 }); b.ball(s * 0.097, -0.005, 0, 0.016, 0.024, 0.014, W, { seg: 6 }); } b.ball(0, -0.036, 0.092, 0.012, 0.004, 0.006, '#b0463a', { seg: 6 }); }),
  hair: () => make((b) => { const g = new THREE.SphereGeometry(0.106, 14, 8, 0, TAU, 0, 1.75); g.rotateX(-0.42); b.geo(g, W, { r: 0.45 }); }),
  bun: () => make((b) => { b.ball(0, 0.115, -0.03, 0.046, 0.042, 0.046, W, { seg: 8, r: 0.45 }); b.beam(-0.075, 0.12, -0.03, 0.075, 0.12, -0.03, 0.011, 0.011, '#e0a53a', { r: 0.3, m: 0.8 }); }),
  straw: () => make((b) => { b.lathe([[0.0, 0.17], [0.03, 0.15], [0.11, 0.085], [0.205, 0.03], [0.2, 0.022], [0.1, 0.07], [0, 0.1]], 14, W, { r: 0.95 }); }),
  cap: () => make((b) => { b.cyl(0, 0.055, -0.01, 0.08, 0.092, 0.085, 10, W, { r: 0.7 }); b.box(0, 0.13, -0.035, 0.12, 0.09, 0.05, W, { r: 0.7 }); }),
  sleeve: () => make((b) => { b.tube([new V3(0, 0, 0), new V3(0, -0.09, 0), new V3(0, -0.2, 0.005)], (t) => lerp(0.036, 0.064, t), 9, W, { r: 0.85 }); b.ball(0, 0, 0, 0.037, 0.034, 0.037, W, { seg: 7 }); }),
  hand: () => make((b) => b.ball(0, -0.225, 0.008, 0.024, 0.028, 0.024, W, { seg: 7, r: 0.7 })),
  foot: () => make((b) => b.ball(0, 0.025, 0.02, 0.034, 0.028, 0.06, W, { seg: 7, r: 0.8 })),
  // Things they carry, all modelled around the grip
  parasol: () => make((b) => { b.cyl(0, -0.1, 0, 0.007, 0.007, 0.66, 5, '#6a3f24'); b.lathe([[0.0, 0.585], [0.1, 0.565], [0.235, 0.5], [0.34, 0.405], [0.335, 0.4], [0.2, 0.49], [0, 0.55]], 16, W, { r: 0.7 }); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; b.beam(0, 0.59, 0, Math.cos(a) * 0.34, 0.41, Math.sin(a) * 0.34, 0.007, 0.007, '#7a2a1e'); } b.ball(0, 0.6, 0, 0.014, 0.02, 0.014, '#6a3f24', { seg: 6 }); }),
  broom: () => make((b) => { b.beam(0, 0.32, -0.05, 0, -0.28, 0.16, 0.014, 0.014, '#8a6236'); b.tube([new V3(0, -0.24, 0.145), new V3(0, -0.32, 0.18), new V3(0, -0.42, 0.24)], (t) => 0.018 + t * 0.06, 7, '#cfa95c', { flat: 0.45 }); }),
  lamp: () => make((b) => { b.beam(0, 0, 0, 0, 0.05, 0.2, 0.01, 0.01, '#4a2c1a'); b.ball(0, -0.1, 0.2, 0.05, 0.062, 0.05, '#ff7a32', { seg: 9, g: 5, ph: 0 }); b.cyl(0, -0.045, 0.2, 0.024, 0.028, 0.014, 7, '#e0a53a'); }),
  pole: () => make((b) => { b.tube([new V3(0, -0.05, -0.52), new V3(0, 0.01, -0.25), new V3(0, 0.03, 0), new V3(0, 0.01, 0.25), new V3(0, -0.05, 0.52)], 0.012, 5, '#a9803f'); for (const s of [-1, 1]) { for (const k of [-1, 1]) b.beam(0, -0.05, s * 0.5, k * 0.075, -0.3, s * 0.5, 0.005, 0.005, '#d8c08a'); b.cyl(0, -0.4, s * 0.5, 0.115, 0.08, 0.11, 10, '#b98a48'); for (let i = 0; i < 6; i++) { const a = i * 1.05; b.ball(Math.cos(a) * 0.055, -0.285, s * 0.5 + Math.sin(a) * 0.055, 0.036, 0.034, 0.036, s > 0 ? '#f0812a' : '#7fae3e', { seg: 6 }); } } }),
  rod: () => make((b) => { b.tube([new V3(0, -0.04, -0.1), new V3(0, 0.2, 0.3), new V3(0, 0.36, 0.75), new V3(0, 0.34, 1.05)], (t) => lerp(0.011, 0.003, t), 5, '#a9803f'); b.beam(0, 0.34, 1.05, 0, -0.62, 1.08, 0.003, 0.003, '#efe9da'); b.ball(0, -0.62, 1.08, 0.018, 0.024, 0.018, '#d0301f', { seg: 6 }); }),
  fan: () => make((b) => { b.cyl(0, 0, 0, 0.006, 0.006, 0.09, 5, '#4a2c1a'); b.cyl(0, 0.135, 0, 0.062, 0.062, 0.006, 14, '#f6ead0', { rx: Math.PI / 2 }); b.ball(0.012, 0.14, 0.007, 0.018, 0.022, 0.003, '#d2506a', { seg: 6 }); }),
  cup: () => make((b) => b.cyl(0, -0.01, 0.02, 0.026, 0.016, 0.03, 8, '#e9f2ea', { r: 0.15 })),
  oar: () => make((b) => { b.beam(0, 0.12, -0.1, 0, -0.62, 0.62, 0.018, 0.018, '#8a5a30'); b.beam(0, -0.5, 0.5, 0, -0.78, 0.78, 0.07, 0.014, '#8a5a30'); }),
  punt: () => make((b) => b.cyl(0, -0.95, 0, 0.012, 0.014, 1.85, 6, '#b9924c')),
  drum: () => make((b) => { b.cyl(0, 0, 0, 0.09, 0.09, 0.1, 12, '#b0261a'); b.cyl(0, 0.1, 0, 0.085, 0.085, 0.006, 12, '#f2e3bf'); }),
};

const SKIN = ['#f3c9a2', '#eebb91', '#e6ae82', '#f6d3b1'], HAIR = ['#1b1614', '#241b17', '#1b1614', '#8f8a84'];
const ROBES = ['#2f6f86', '#b23a2e', '#d8b25a', '#4b7a4a', '#7b4f86', '#e0ddd0', '#c96f4a', '#2f4a78', '#d98a9a', '#5b8f8a', '#8c3b46', '#e8c7a0'];

export class People {
  constructor(scene) {
    this.list = []; this.scene = scene; this.r = rng(1234); this.meshes = null; this._p = new V3();
  }
  add(o) {
    const r = this.r, p = { x: 0, z: 0, y: null, face: 0, size: 1, robe: r.pick(ROBES), sash: r.pick(ROBES), skin: r.pick(SKIN), hair: r.pick(HAIR.slice(0, 3)), hat: 'bun', act: 'idle', speed: r.range(0.32, 0.46), ph: r() * 20, prop: null, propC: W, hatC: '#d9b66a', pos: new V3(), wait: 0, ...o };
    if (p.route) { // measure the walking route once
      const pts = p.route; p.len = [0]; for (let i = 1; i < pts.length; i++) p.len.push(p.len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); p.total = p.len[p.len.length - 1]; p.s = (p.start ?? r()) * p.total; p.dir = r.sign(); p.off = p.off ?? r.range(-0.24, 0.24); p.cur = p.s; }
    this.list.push(p); return p;
  }
  finish() {
    const count = {}, mat = craft({ steady: true }), c = new THREE.Color(); const use = (k) => (count[k] = (count[k] || 0) + 1) - 1;
    for (const p of this.list) {
      p.ids = { robe: use('robe'), sash: use('sash'), head: use('head'), hair: use('hair'), sl: use('sleeve'), sr: use('sleeve'), hl: use('hand'), hr: use('hand') };
      if (p.act.startsWith('sit')) p.ids.skirt = use('skirt'); else { p.ids.fl = use('foot'); p.ids.fr = use('foot'); }
      if (p.hat) p.ids.hat = use(p.hat); if (p.prop) p.ids.prop = use(p.prop);
    }
    this.meshes = {}; for (const k in count) { const m = (this.meshes[k] = new THREE.InstancedMesh(parts[k](), mat, count[k])); m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.name = 'people-' + k; this.scene.add(m); }
    const paint = (k, id, col) => this.meshes[k].setColorAt(id, c.set(col));
    for (const p of this.list) { const i = p.ids; paint('robe', i.robe, p.robe); paint('sash', i.sash, p.sash); paint('head', i.head, p.skin); paint('hair', i.hair, p.hair); for (const k of [i.sl, i.sr]) paint('sleeve', k, p.robe); for (const k of [i.hl, i.hr]) paint('hand', k, p.skin); if (i.skirt != null) paint('skirt', i.skirt, p.robe); else for (const k of [i.fl, i.fr]) paint('foot', k, '#2a211d'); if (p.hat) paint(p.hat, i.hat, p.hat === 'bun' ? p.hair : p.hatC); if (p.prop) paint(p.prop, i.prop, p.propC); }
    this.B = new THREE.Matrix4(); this.L = new THREE.Matrix4(); this.X = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.e = new THREE.Euler(); this.s = new V3(1, 1, 1);
  }
  _put(k, id, base, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) {
    this.L.compose(this._p.set(x, y, z), this.q.setFromEuler(this.e.set(rx, ry, rz, 'YXZ')), this.s.set(sx, sy, sz)); this.X.multiplyMatrices(base, this.L); this.X.toArray(this.meshes[k].instanceMatrix.array, id * 16);
  }
  at(p, s) { let i = 1; while (i < p.len.length - 1 && p.len[i] < s) i++; const t = clamp((s - p.len[i - 1]) / (p.len[i] - p.len[i - 1] || 1)), a = p.route[i - 1], b = p.route[i]; return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), b[0] - a[0], b[1] - a[1]]; }
  update(t, dt, night) {
    for (const p of this.list) {
      let moving = 0;
      if (p.route) {
        if (p.wait > 0) p.wait -= dt; else {
          p.s += p.dir * p.speed * dt; moving = 1;
          if (p.s >= p.total) { p.s = p.total; p.dir = -1; p.wait = 1.5 + this.r() * 5; } else if (p.s <= 0) { p.s = 0; p.dir = 1; p.wait = 1.5 + this.r() * 5; } else if (this.r() < dt * 0.03 && !p.brisk) p.wait = 1 + this.r() * 3; }
        const [x, z, dx, dz] = this.at(p, p.s), L = Math.hypot(dx, dz) || 1, sd = p.off * p.dir, tx = x - (dz / L) * sd, tz = z + (dx / L) * sd, k = dt ? 1 - Math.exp(-dt * 6) : 1; p.x = lerp(p.x || tx, tx, k); p.z = lerp(p.z || tz, tz, k);
        const want = Math.atan2(dx * p.dir, dz * p.dir); let d = ((want - p.face + Math.PI) % TAU + TAU) % TAU - Math.PI; p.face += d * (dt ? 1 - Math.exp(-dt * 5) : 1);
        const y = footing(p.x, p.z); p.y = p.y == null || !dt ? y : damp(p.y, y, 14, dt);
      } else if (p.orbit) { const a = p.ph + t * p.orbit.w, o = p.orbit; p.x = o.x + Math.cos(a) * o.r; p.z = o.z + Math.sin(a) * o.r * (o.k || 1); p.face = Math.atan2(-Math.sin(a) * Math.sign(o.w), Math.cos(a) * Math.sign(o.w) * (o.k || 1)); p.y = footing(p.x, p.z); moving = 1.8; }
      else if (p.y == null && !p.parent) p.y = footing(p.x, p.z);
      p.move = damp(p.move ?? moving, moving, 8, dt || 1);
      this.pose(p, t + p.ph, night);
    }
    for (const k in this.meshes) this.meshes[k].instanceMatrix.needsUpdate = true;
  }
  pose(p, t, night) {
    const w = p.move, step = t * (p.speed || 0.4) * 17 * (w > 1 ? 1.5 : 1), sw = Math.sin(step), S = p.size, B = this.B, br = Math.sin(t * 1.7) * 0.004;
    let y = p.y + Math.abs(sw) * 0.018 * w * S + (p.lift || 0), lean = 0.05 * w, roll = sw * 0.035 * w, turn = 0, nod = 0, look = Math.sin(t * 0.43) * 0.35 * (1 - Math.min(1, w)), al = [-sw * 0.55 * w - 0.08, 0, 0.16], ar = [sw * 0.55 * w - 0.08, 0, -0.16], sit = p.act.startsWith('sit'), prop = null;
    // Arms are [forward swing, twist, spread]; negative swing reaches forward
    switch (p.act) {
      case 'sweep': { const k = Math.sin(t * 2.6); al = [-0.95 + k * 0.2, 0.5, 0.1]; ar = [-0.75 - k * 0.2, -0.5, -0.1]; turn = k * 0.35; lean = 0.16; nod = 0.35; prop = [0, 0.33, 0.16, 0, k * 0.3, 0]; break; }
      case 'taichi': { const a = t * 0.55, k = Math.sin(a), c = Math.cos(a); al = [-1.35 + k * 0.45, 0, 0.35 + c * 0.55]; ar = [-1.35 - k * 0.45, 0, -0.35 + c * 0.55]; turn = k * 0.55; roll = c * 0.07; y -= 0.035 + 0.02 * c; look = k * 0.3; break; }
      case 'sit-tea': { const k = smooth(0.55, 0.95, Math.sin(t * 0.6)); ar = [-0.95 - k * 1.05, 0.3, -0.1 - k * 0.2]; al = [-0.75, 0, 0.12]; nod = 0.1 - k * 0.22; prop = 'cup'; break; }
      case 'sit-talk': { const k = Math.max(0, Math.sin(t * 0.8)); ar = [-0.6 - k * 0.7, Math.sin(t * 3.1) * 0.3 * k, -0.2 - k * 0.4]; al = [-0.7, 0, 0.1]; nod = Math.sin(t * 1.9) * 0.08; if (p.prop === 'fan') prop = 'handR'; break; }
      case 'sit-think': { ar = [-1.9 + 0.35 * smooth(0.8, 1, Math.sin(t * 0.37)), 0.5, -0.05]; al = [-0.7, 0, 0.1]; nod = 0.32; look = Math.sin(t * 0.3) * 0.1; break; }
      case 'sit-zither': { ar = [-1.12 + Math.sin(t * 4.3) * 0.1, Math.sin(t * 1.1) * 0.35, -0.1 + Math.sin(t * 1.1) * 0.15]; al = [-1.12 + Math.sin(t * 3.7 + 1) * 0.1, Math.sin(t * 0.9 + 2) * 0.35, 0.1]; nod = 0.22 + Math.sin(t * 1.1) * 0.06; roll = Math.sin(t * 0.9) * 0.05; break; }
      case 'sit-fish': { ar = [-1.1 + Math.sin(t * 0.7) * 0.03, 0.2, 0]; al = [-1.0, -0.2, 0]; const tug = Math.pow(Math.max(0, Math.sin(t * 0.41)), 40); prop = [0.02, 0.2, 0.2, -tug * 0.35, 0, 0]; break; }
      case 'paint': { ar = [-1.25 + Math.sin(t * 2.3) * 0.16, Math.sin(t * 1.3) * 0.4, -0.1]; al = [-0.5, 0.2, 0.1]; nod = 0.38; lean = 0.14; look = Math.sin(t * 0.5) > 0.7 ? 0.7 : 0; break; }
      case 'sell': { const k = Math.max(0, Math.sin(t * 0.9)); ar = [-1.0 - k * 1.1, 0, -0.25 - k * 0.3 + Math.sin(t * 7) * 0.2 * k]; al = [-0.85, 0, 0.15]; nod = 0.05; break; }
      case 'watch': { al = [-0.95, 0.75, 0.06]; ar = [-0.95, -0.75, -0.06]; look = Math.sin(t * 0.36) * 0.6; nod = 0.12; break; }
      case 'pray': { al = [-1.25, 0.62, 0]; ar = [-1.25, -0.62, 0]; const k = smooth(0.4, 0.95, Math.sin(t * 0.7)); lean = k * 0.5; nod = k * 0.25; break; }
      case 'row': { const k = Math.sin(t * 1.5), c = Math.cos(t * 1.5); al = [-1.05 + k * 0.35, 0.3, 0]; ar = [-1.0 + k * 0.35, -0.2, 0]; lean = 0.1 + k * 0.13; prop = [0.1, 0.36, 0.14 - k * 0.07, c * 0.14, 1.35 + k * 0.28, 0]; break; }
      case 'punt': { const k = Math.sin(t * 0.95); al = [-1.5 + k * 0.5, 0, 0]; ar = [-1.05 + k * 0.5, 0, 0]; lean = 0.08 + k * 0.12; prop = [0.17, 0.42 - k * 0.12, 0.12, -0.25 - k * 0.16, 0, 0]; break; }
      case 'drum': { al = [-1.25 + Math.max(0, Math.sin(t * 7)) * 0.7, 0.3, 0]; ar = [-1.25 + Math.max(0, -Math.sin(t * 7)) * 0.7, -0.3, 0]; nod = Math.abs(Math.sin(t * 7)) * 0.12; break; }
      case 'kite': { ar = [-2.0 + Math.sin(t * 1.7) * 0.14, 0, -0.1]; al = [-1.4, 0, 0.1]; nod = -0.4; look = Math.sin(t * 0.7) * 0.2; break; }
      case 'wave': { const k = smooth(0.1, 0.5, Math.sin(t * 0.7)); ar = [-0.1 - k * 2.6, 0, -0.2 + Math.sin(t * 9) * 0.32 * k]; break; }
      case 'feed': { const k = Math.pow(Math.max(0, Math.sin(t * 1.0)), 3); ar = [-0.7 - k * 0.9, 0, -0.15]; al = [-0.9, 0.4, 0]; nod = 0.32; lean = 0.08; p.toss = k > 0.97; break; }
      case 'carry': ar = [-1.75, 0, -0.1]; prop = [0.075, 0.55, 0, Math.sin(step * 2) * 0.02, 0, 0]; break;
      case 'parasol': ar = [-1.3, 0.1, -0.05]; prop = [0.11, 0.42, 0.12, 0.05, 0, -0.1 + roll]; break;
      case 'lamp': ar = [-0.95, 0, -0.08]; prop = [0.12, 0.34, 0.14, Math.sin(step) * 0.05, 0, 0]; break;
      default: if (!w) { al = [-0.85, 0.7, 0.05]; ar = [-0.85, -0.7, -0.05]; }
    }
    // Root matrix, carried along by a boat when there is one
    this.e.set(0, p.face, 0); B.compose(this._p.set(p.x, y + (sit ? 0.0 : 0), p.z), this.q.setFromEuler(this.e), this.s.set(S, S, S)); if (p.parent) B.premultiply(p.parent.matrixWorld); p.pos.setFromMatrixPosition(B); p.pos.y += 0.6 * S;
    const id = p.ids, dy = sit ? -0.12 : 0, tb = (p.TB = p.TB || new THREE.Matrix4()); this.L.compose(this._p.set(0, sit ? 0.12 + dy : 0, 0), this.q.setFromEuler(this.e.set(lean, turn, roll, 'YXZ')), this.s.set(1, 1, 1)); tb.multiplyMatrices(B, this.L);
    if (sit) { this._put('skirt', id.skirt, B, 0, 0.0, 0.05, 0, 0, 0, 1, 1, 1.15); this._put('robe', id.robe, tb, 0, 0, 0, 0, 0, 0, 0.98, 1, 0.98); } else {
      this._put('robe', id.robe, tb, 0, 0, 0, 0, 0, 0, 1, 1 + br * 2, 1); const l = Math.max(0, sw) * w, r2 = Math.max(0, -sw) * w; this._put('foot', id.fl, B, 0.05, l * 0.03, sw * 0.085 * w + 0.03); this._put('foot', id.fr, B, -0.05, r2 * 0.03, -sw * 0.085 * w + 0.03); }
    this._put('sash', id.sash, tb, 0, 0, 0); const hy = 0.64 + br; this._put('head', id.head, tb, 0, hy, 0.008, nod, look); this._put('hair', id.hair, tb, 0, hy, 0.008, nod, look); if (p.hat) this._put(p.hat, id.hat, tb, 0, hy, 0.008, nod, look);
    this._put('sleeve', id.sl, tb, 0.098, 0.475, 0, al[0], al[1], al[2]); this._put('hand', id.hl, tb, 0.098, 0.475, 0, al[0], al[1], al[2]); this._put('sleeve', id.sr, tb, -0.098, 0.475, 0, ar[0], ar[1], ar[2]); this._put('hand', id.hr, tb, -0.098, 0.475, 0, ar[0], ar[1], ar[2]);
    if (p.prop) {
      if (Array.isArray(prop)) this._put(p.prop, id.prop, tb, -prop[0], prop[1], prop[2], prop[3], prop[4], prop[5]);
      else { // held in the right hand
        const c = Math.cos(ar[0]), s = Math.sin(ar[0]); this._put(p.prop, id.prop, tb, -0.098 + Math.sin(ar[2]) * 0.22, 0.475 - 0.225 * c, -0.225 * s, p.prop === 'fan' ? Math.sin(t * 3.4) * 0.35 : 0); }
    }
  }
}

// Who lives here -------------------------------------------------------------------
const join = (...r) => r.flat();
const rev = (a) => [...a].reverse();
const B0 = [BRIDGE.ax, BRIDGE.az], B1 = [BRIDGE.bx, BRIDGE.bz];
export function settle(town, ctx) {
  const long = join(PATHS.spine, [B0, B1], PATHS.tower.slice(0, 4)), toTea = join(PATHS.pond, ZIGZAG, [[10.6, 6.55]]), toCourt = PATHS.court, toWest = join(PATHS.stream, [[SLAB.ax, SLAB.az], [SLAB.bx, SLAB.bz]], PATHS.west);
  const A = (o) => town.add(o);
  // On the long walk between the two pavilions
  A({ route: long, start: 0.62, off: 0.28, act: 'parasol', prop: 'parasol', propC: '#c8372a', robe: '#e7dfcf', sash: '#c8372a', name: 'Madam Bai', does: 'crosses the moon bridge under a red oiled-paper umbrella. It has not rained in weeks.' });
  A({ route: long, start: 0.58, off: -0.2, hat: 'cap', hatC: '#23262b', robe: '#2f4a78', sash: '#e7dfcf', name: 'Scholar Xu', does: 'keeps finding reasons to cross the moon bridge at the same time as Madam Bai.' });
  A({ route: long, start: 0.12, off: 0.3, act: 'carry', prop: 'pole', hat: 'straw', robe: '#7d6a4a', sash: '#a3452e', speed: 0.5, name: 'Old Zhao', does: 'carries oranges to the north and pears to the south, and swears it is worth the trip.' });
  A({ route: long, start: 0.86, off: -0.3, robe: '#5b8f8a', hat: 'bun', name: 'Lan', does: 'is walking off a very large lunch.' });
  A({ route: long, start: 0.3, off: 0.05, act: 'lamp', prop: 'lamp', robe: '#4b3a5c', sash: '#d8b25a', hat: 'cap', hatC: '#4b3a5c', name: 'The lamplighter', does: 'walks the spine of the garden so that no lantern is late.' });
  A({ route: long, start: 0.42, off: -0.05, size: 0.72, robe: '#e8a13a', sash: '#c8372a', speed: 0.7, brisk: true, name: 'Little Dou', does: 'is delivering a secret message, at speed.' });
  A({ route: toTea, start: 0.7, off: 0.12, robe: '#d98a9a', sash: '#f3e7cf', act: 'parasol', prop: 'parasol', propC: '#e9c46a', name: 'Miss Yun', does: 'takes the zigzag bridge because spirits can only walk in straight lines.' });
  A({ route: toTea, start: 0.25, off: -0.14, robe: '#4b7a4a', hat: 'straw', name: 'Gardener Lu', does: 'has counted every lotus in the pond. Twice.' });
  A({ route: toCourt, start: 0.35, robe: '#8c3b46', name: 'Auntie Fang', does: 'is late for a chat behind the moon gate.' });
  A({ route: toCourt, start: 0.9, off: -0.2, robe: '#d8b25a', hat: 'cap', hatC: '#6a2a1e', name: 'Uncle Fang', does: 'knows the chat behind the moon gate will take all afternoon.' });
  A({ route: toWest, start: 0.2, robe: '#2f6f86', hat: 'straw', name: 'The herb picker', does: 'heads for the mountain with an empty bag and high hopes.' });
  A({ route: toWest, start: 0.75, robe: '#b9b0a0', sash: '#7d6a4a', hat: null, hair: '#e8c49c', name: 'Monk Jingkong', does: 'is counting his steps. He has reached four thousand and something.' });
  A({ route: join(PATHS.hall, []), start: 0.5, robe: '#7b4f86', name: 'Mei', does: 'has forgotten why she walked over here.' });
  A({ route: PATHS.hallN, start: 0.4, robe: '#c96f4a', hat: 'cap', hatC: '#23262b', name: 'Clerk Ma', does: 'is rehearsing a poem under his breath.' });
  // Settled in one place
  A({ x: -1.2, z: 12.9, face: 2.2, act: 'sweep', prop: 'broom', hat: 'straw', robe: '#6d7f86', name: 'Old Wen', does: 'sweeps the same ten stones every morning. They have never been cleaner.' });
  A({ x: 4.0, z: -4.5, face: -0.8, act: 'sweep', prop: 'broom', robe: '#8c6a4a', hat: 'cap', hatC: '#8c6a4a', name: 'The gatekeeper', does: 'sweeps petals off the tower steps, then waits for more petals.' });
  const Z = ctx.marks.zither; A({ x: Z.x - 0.27, z: Z.z - 0.22, face: 0.9, act: 'sit-zither', robe: '#d9e4e4', sash: '#5b8f8a', name: 'Lady Qin', does: 'plays the zither for the koi. Turn the sound on to listen.' });
  A({ x: Z.x + 0.75, z: Z.z + 0.55, face: -2.3, act: 'sit-talk', prop: 'fan', robe: '#d98a9a', name: 'Xiao Yu', does: 'came for the music and stayed for the breeze.' }); A({ x: Z.x + 0.15, z: Z.z + 0.95, face: -2.75, act: 'sit-talk', robe: '#4b7a4a', hat: 'cap', hatC: '#23262b', name: 'Tutor Gao', does: 'nods along half a beat behind.' });
  const G = ctx.marks.go; A({ x: G.x - 0.72, z: G.z, y: G.y + 0.25, face: Math.PI / 2, act: 'sit-think', robe: '#e0ddd0', hair: '#c9c5be', name: 'Grandpa Song', does: 'has been considering this move since the plum trees flowered.' }); A({ x: G.x + 0.72, z: G.z, y: G.y + 0.25, face: -Math.PI / 2, act: 'sit-talk', prop: 'fan', robe: '#2f4a78', hair: '#8f8a84', name: 'Grandpa Tang', does: 'is not saying anything. Loudly.' }); A({ x: G.x + 0.1, z: G.z - 0.85, face: 0, act: 'watch', robe: '#4b7a4a', name: 'A passer-by', does: 'can see the winning move and has promised not to help.' });
  const E = ctx.marks.easel; A({ x: E.x - 0.36, z: E.z + 0.27, face: 2.2, act: 'paint', robe: '#e7dfcf', sash: '#2f4a78', hat: 'cap', hatC: '#23262b', name: 'Painter Wang', does: 'is painting a tiny world on a table. He finds the idea far-fetched.' });
  const T = ctx.marks.stall; A({ x: T.x + 0.28, z: T.z - 0.5, face: -0.55, act: 'sell', robe: '#b23a2e', sash: '#f3e7cf', hat: 'cap', hatC: '#f3e7cf', name: 'Bun Seller Liu', does: 'has three steamers of buns and one very loyal queue.' }); A({ x: T.x - 0.62, z: T.z + 0.72, face: 2.5, act: 'wave', size: 0.7, robe: '#e8a13a', name: 'Pang Pang', does: 'would like one more sugared hawthorn stick, please.' }); A({ x: T.x - 0.98, z: T.z + 0.98, face: 2.4, act: 'idle', robe: '#7b4f86', name: 'Pang Pang’s mother', does: 'has already said no twice.' });
  // Tea on the little island
  for (const [a, o] of [[0.6, { robe: '#5b8f8a', name: 'Tea Master Lu', does: 'warms the pot, rinses the leaf, and waits exactly eleven breaths.', prop: 'cup', act: 'sit-tea' }], [2.7, { robe: '#d8b25a', name: 'Merchant Shen', does: 'has come to talk business and forgotten all of it.', prop: 'cup', act: 'sit-tea', hat: 'cap', hatC: '#6a2a1e' }], [4.7, { robe: '#d98a9a', name: 'Cousin Ning', does: 'is telling the story about the goose again.', act: 'sit-talk' }]]) A({ x: TEA.x + Math.cos(a) * 0.82, z: TEA.z + Math.sin(a) * 0.82, y: 0.52 + 0.36, face: Math.atan2(-Math.cos(a), -Math.sin(a)), ...o });
  // Morning exercise west of the hall
  for (let i = 0; i < 4; i++) A({ x: -10.6 + (i % 2) * 0.75, z: 12.0 + (i > 1) * 0.75, face: 0.4, act: 'taichi', ph: 3 + i * 0.06, robe: '#efe9da', sash: '#23262b', hair: i & 1 ? '#8f8a84' : '#1b1614', name: ['Master Chen', 'Second Aunt', 'Mr. Hu', 'Granny He'][i], does: ['leads the slowest dance in the garden.', 'has perfect balance and wants you to notice.', 'is one move behind, serenely.', 'is ninety-one and could win this.'][i] });
  // On the bridge, by the ponds, at the doors
  A({ x: -1.62, z: 0.02, face: -1.2, act: 'watch', robe: '#8c3b46', name: 'Bridge Keeper Luo', does: 'waves the boats through and pretends he is in charge of the tide.' }); A({ x: 4.55, z: 10.6, face: -1.7, act: 'feed', robe: '#e8c7a0', size: 0.74, name: 'Tong Tong', does: 'has named every koi General.' }); A({ x: 4.75, z: 10.15, face: -1.5, act: 'idle', robe: '#2f6f86', name: 'Tong Tong’s grandfather', does: 'is in charge of the crumbs.' });
  A({ x: -12.9, z: -4.3, face: 0.35, act: 'sit-fish', prop: 'rod', hat: 'straw', robe: '#5a6a58', name: 'The quiet angler', does: 'has no hook on his line. He says the fish know.' });
  A({ x: NORTH.x - 1.1, z: NORTH.z + 3.35, y: 0.52 + 0.45, face: 0, act: 'watch', robe: '#23446b', hat: 'cap', hatC: '#23262b', name: 'North door guard', does: 'guards the tower that answers to water.' }); A({ x: SOUTH.x + 0.9, z: SOUTH.z + 2.4, y: 1.02, face: 0, act: 'watch', robe: '#8a1d15', hat: 'cap', hatC: '#23262b', name: 'South door guard', does: 'guards the hall that answers to fire.' });
  A({ x: SOUTH.x - 0.2, z: SOUTH.z - 2.75, y: 1.02, face: Math.PI, act: 'pray', robe: '#d8b25a', name: 'A grateful traveller', does: 'made it across the water and is thanking everyone.' }); A({ x: 12.1, z: -7.5, face: -2.4, act: 'idle', robe: '#5b8f8a', name: 'Auntie Hong', does: 'has news. So much news.' });
  // Children: a chase round the plum tree, and a kite
  for (let i = 0; i < 3; i++) A({ orbit: { x: 0.9, z: 13.9 - 0.45, r: 0.62, w: 1.25, k: 0.7 }, ph: i * 0.75, act: 'run', size: 0.68, speed: 0.62, robe: ['#c8372a', '#4b7a4a', '#e8a13a'][i], name: ['Hu Zi', 'Xiao Man', 'A Bao'][i], does: ['is it.', 'was it, and is over it.', 'will be it any moment now.'][i] });
  ctx.kiter = A({ x: -11.6, z: 5.2, face: -2.3, act: 'kite', size: 0.74, robe: '#3b7fb0', name: 'Feng', does: 'is flying a swallow. It is doing most of the work.' });
}
