// Little white old-town shuttle buses (小白), e-scooters, pedicabs, cars and boats.
import * as THREE from 'three';
import { rng, clamp, lerp } from '../util/rng.js';
import { Builder } from '../util/geo.js';
import { softDot } from '../util/textures.js';
import { WATER_Y } from '../world/layout.js';
import { lantern } from '../world/arch.js';
import { Path } from './paths.js';

const SKIN = ['#e8b48c', '#d99c72', '#f0c4a0'];
const SHIRT = ['#d84a38', '#2f6f9f', '#e8b83a', '#3f8a68', '#eee8da', '#7a4a8a', '#48506a'];

function rider(b, x, y, z, shirt = rng.pick(SHIRT), { helmet = null, sit = true, hat = false } = {}) {
  const skin = rng.pick(SKIN);
  b.cyl(0.13, 0.16, 0.4, 7, x, y + 0.2, z, shirt);
  b.sphere(0.17, x, y + 0.55, z, skin);
  b.sphere(0.024, x - 0.06, y + 0.56, z + 0.16, '#1a100c', { ws: 5, hs: 4 });
  b.sphere(0.024, x + 0.06, y + 0.56, z + 0.16, '#1a100c', { ws: 5, hs: 4 });
  if (helmet) b.dome(0.2, x, y + 0.57, z, helmet, { b: 'gloss' });
  else if (hat) b.cone(0.32, 0.16, x, y + 0.76, z, '#d8b872', { seg: 12 });
  else b.dome(0.185, x, y + 0.565, z - 0.015, '#1a1310', { rx: -0.3 });
  if (sit)
    for (const s of [-1, 1]) {
      b.rod([x + s * 0.08, y + 0.02, z], [x + s * 0.11, y + 0.02, z + 0.3], 0.07, '#2d3448');
      b.rod([x + s * 0.11, y + 0.02, z + 0.3], [x + s * 0.11, y - 0.3, z + 0.34], 0.055, '#2d3448');
    }
}

function makeWheel(materials, r, width, x, y, z) {
  const b = new Builder();
  b.cyl(r, r, width, 14, 0, 0, 0, '#1d1b19', { rz: Math.PI / 2 });
  b.cyl(r * 0.55, r * 0.55, width + 0.02, 10, 0, 0, 0, '#c9c9c4', { rz: Math.PI / 2, b: 'metal' });
  b.box(width + 0.035, r * 0.9, r * 0.14, 0, 0, 0, '#55534f');
  b.box(width + 0.035, r * 0.14, r * 0.9, 0, 0, 0, '#55534f');
  const g = b.build(materials, { receive: false });
  g.position.set(x, y, z);
  g.userData.r = r;
  return g;
}

/* vehicles face +z */
function busModel(materials, signs) {
  const b = new Builder();
  b.block(1.62, 0.55, 3.5, 0, 0.32, 0, '#f6f4ec', { b: 'gloss' });
  b.block(1.66, 0.13, 3.54, 0, 0.55, 0, '#2f8a6e', { b: 'gloss' });
  b.block(1.62, 0.3, 0.3, 0, 0.87, 1.55, '#f6f4ec', { b: 'gloss' });
  b.block(1.62, 0.3, 0.2, 0, 0.87, -1.62, '#f6f4ec', { b: 'gloss' });
  for (const x of [-0.76, 0.76]) for (const z of [-1.66, -0.75, 0.15, 1.05, 1.66]) b.block(0.08, 1.05, 0.08, x, 0.87, z, '#eeece4', { b: 'gloss' });
  b.block(1.76, 0.14, 3.64, 0, 1.92, 0, '#f8f6ef', { b: 'gloss' });
  b.block(1.5, 0.08, 3.1, 0, 2.06, 0, '#2f8a6e', { b: 'gloss' });
  b.box(1.45, 0.8, 0.04, 0, 1.45, 1.7, '#9fc6d4', { b: 'window', seed: 0.3 });
  for (let k = 0; k < 3; k++) {
    rider(b, -0.38, 0.9, -1.15 + k * 0.82);
    if (k !== 1) rider(b, 0.38, 0.9, -1.15 + k * 0.82);
  }
  rider(b, -0.34, 0.9, 1.15, '#2f5a6a');
  for (const x of [-0.55, 0.55]) {
    b.sphere(0.11, x, 0.66, 1.76, '#fff2c8', { b: 'glow', sz: 0.4 });
    b.box(0.18, 0.1, 0.04, x, 0.66, -1.76, '#ff3a2a', { b: 'glow' });
  }
  if (signs) {
    const s = signs.text('古城小白', { style: 'green', size: 48 });
    b.sign(s, 1.1, 1.1 / s.aspect, 0, 1.84, 1.84);
    for (const sx of [-1, 1]) b.sign(s, 1.3, 1.3 / s.aspect, sx * 0.835, 0.6, -0.1, { ry: (sx * Math.PI) / 2 });
  }
  const g = b.build(materials, { receive: false });
  g.userData.wheels = [];
  for (const x of [-0.76, 0.76]) for (const z of [-1.12, 1.12]) {
    const w = makeWheel(materials, 0.34, 0.2, x, 0.34, z);
    g.add(w);
    g.userData.wheels.push(w);
  }
  g.userData.length = 3.8;
  g.userData.light = 2.2;
  return g;
}

function scooterModel(materials, signs, delivery) {
  const b = new Builder();
  const col = delivery ? '#f2b712' : rng.pick(['#d8402c', '#2f6f9f', '#e9e4da', '#2f2f33', '#3f8a68', '#e88aa8']);
  b.box(0.3, 0.16, 0.85, 0, 0.38, -0.05, col, { b: 'gloss' });
  b.box(0.34, 0.3, 0.45, 0, 0.55, -0.32, col, { b: 'gloss' });
  b.box(0.3, 0.07, 0.5, 0, 0.73, -0.28, '#23201e');
  b.rod([0, 0.4, 0.38], [0, 0.98, 0.52], 0.07, col, { b: 'gloss' });
  b.box(0.3, 0.45, 0.07, 0, 0.66, 0.46, col, { b: 'gloss', rx: 0.22 });
  b.rod([-0.3, 1.0, 0.52], [0.3, 1.0, 0.52], 0.025, '#33302c', { b: 'metal' });
  b.sphere(0.09, 0, 0.9, 0.6, '#fff2c8', { b: 'glow', sz: 0.5 });
  b.box(0.14, 0.08, 0.04, 0, 0.62, -0.57, '#ff3a2a', { b: 'glow' });
  rider(b, 0, 0.76, -0.2, delivery ? '#f2b712' : undefined, { helmet: delivery ? '#f2b712' : rng.pick(['#d8402c', '#ffffff', '#2f6f9f', '#f2b712']) });
  for (const s of [-1, 1]) b.rod([s * 0.15, 1.15, -0.15], [s * 0.26, 1.02, 0.48], 0.05, delivery ? '#f2b712' : '#3a3a48');
  if (delivery) {
    b.box(0.58, 0.55, 0.52, 0, 1.08, -0.62, '#1f6fc4', { b: 'gloss' });
    if (signs) {
      const r = signs.text('外卖', { style: 'blue', size: 56 });
      b.sign(r, 0.5, 0.5 / r.aspect, 0, 1.1, -0.89, { ry: Math.PI });
    }
  } else if (rng() < 0.45) rider(b, 0, 0.78, -0.52, undefined, { sit: false });
  const g = b.build(materials, { receive: false });
  g.userData.wheels = [];
  for (const z of [-0.45, 0.55]) {
    const w = makeWheel(materials, 0.23, 0.13, 0, 0.23, z);
    g.add(w);
    g.userData.wheels.push(w);
  }
  g.userData.length = 1.6;
  g.userData.light = 1.2;
  return g;
}

function pedicabModel(materials) {
  const b = new Builder();
  b.block(1.1, 0.1, 1.0, 0, 0.42, -0.55, '#7a2a1c', { b: 'gloss' });
  b.block(1.05, 0.55, 0.14, 0, 0.5, -1.04, '#a8321f', { b: 'gloss' });
  b.block(0.95, 0.18, 0.45, 0, 0.5, -0.76, '#c9a24a');
  for (const s of [-1, 1]) {
    b.rod([s * 0.52, 0.5, -1.05], [s * 0.52, 1.95, -1.05], 0.028, '#3a2a18');
    b.rod([s * 0.52, 0.5, -0.1], [s * 0.52, 1.95, -0.1], 0.028, '#3a2a18');
  }
  for (let i = 0; i < 7; i++) b.box(0.17, 0.05, 1.2, -0.51 + i * 0.17, 1.99 - Math.abs(i - 3) * 0.02, -0.57, i % 2 ? '#f4ead2' : '#c9361f');
  for (let i = 0; i < 7; i++) b.box(0.17, 0.14, 0.03, -0.51 + i * 0.17, 1.9, 0.03, i % 2 ? '#c9361f' : '#f4ead2', { b: 'cloth', sway: 0.02 });
  rider(b, -0.22, 0.72, -0.72, '#e8b83a');
  rider(b, 0.24, 0.72, -0.72, '#7a4a8a');
  b.rod([0, 0.45, -0.1], [0, 0.55, 0.8], 0.04, '#2a2620', { b: 'metal' });
  b.rod([0, 0.3, 0.95], [0, 1.0, 0.72], 0.035, '#2a2620', { b: 'metal' });
  b.rod([-0.25, 1.02, 0.7], [0.25, 1.02, 0.7], 0.025, '#2a2620', { b: 'metal' });
  rider(b, 0, 0.82, 0.28, '#48506a', { sit: false, hat: true });
  for (const s of [-1, 1]) b.rod([s * 0.14, 1.2, 0.3], [s * 0.2, 1.03, 0.68], 0.045, '#48506a');
  const g = b.build(materials, { receive: false });
  g.userData.wheels = [];
  for (const [x, z] of [[-0.62, -0.6], [0.62, -0.6], [0, 0.95]]) {
    const w = makeWheel(materials, 0.3, 0.09, x, 0.3, z);
    g.add(w);
    g.userData.wheels.push(w);
  }
  // pedalling legs
  const legs = [];
  for (const s of [-1, 1]) {
    const lb = new Builder();
    lb.rod([0, 0, 0], [0, -0.28, 0.16], 0.065, '#2d3448');
    lb.rod([0, -0.28, 0.16], [0, -0.55, 0.12], 0.05, '#2d3448');
    const leg = lb.build(materials, { receive: false });
    leg.position.set(s * 0.12, 0.86, 0.28);
    g.add(leg);
    legs.push(leg);
  }
  g.userData.legs = legs;
  g.userData.length = 2.6;
  return g;
}

function carModel(materials, color) {
  const b = new Builder();
  b.block(1.45, 0.45, 2.7, 0, 0.28, 0, color, { b: 'gloss' });
  b.block(1.34, 0.45, 1.5, 0, 0.73, -0.18, '#8fb6c6', { b: 'window', seed: 0.5 });
  b.block(1.4, 0.1, 1.55, 0, 1.18, -0.18, color, { b: 'gloss' });
  for (const x of [-0.67, 0.67]) for (const z of [-0.9, -0.15, 0.55]) b.block(0.07, 0.46, 0.08, x, 0.73, z, color, { b: 'gloss' });
  for (const x of [-0.48, 0.48]) {
    b.sphere(0.1, x, 0.52, 1.36, '#fff2c8', { b: 'glow', sz: 0.4 });
    b.box(0.2, 0.09, 0.04, x, 0.52, -1.36, '#ff3a2a', { b: 'glow' });
  }
  const g = b.build(materials, { receive: false });
  g.userData.wheels = [];
  for (const x of [-0.68, 0.68]) for (const z of [-0.85, 0.85]) {
    const w = makeWheel(materials, 0.3, 0.2, x, 0.3, z);
    g.add(w);
    g.userData.wheels.push(w);
  }
  g.userData.length = 2.9;
  g.userData.light = 1.9;
  return g;
}

/* ---------------------------------------------------------------- road traffic */
export class Traffic {
  constructor(scene, materials, signs) {
    // Right-hand traffic. Each loop is a hand-drawn lane, so vehicles circle the clock tower correctly.
    const east = new Path([
      [-74.7, 1.3], [14.6, 1.3], [16.8, 3.2], [18.5, 6.4], [18.5, 31.6], [-74.7, 31.6],
    ]);
    const west = new Path([
      [-77.3, 34.3], [21.5, 34.3], [21.5, 6], [23.6, 2.4], [23.5, -2.4], [21, -3.9], [17, -3.6], [14.4, -1.3], [-77.3, -1.3],
    ]);
    const north = new Path([
      [18.5, -33.6], [18.5, -6], [15.8, -3], [15.8, 3], [18.5, 6], [18.5, 23.1], [63.1, 23.1], [63.1, -36], [18.5, -36],
    ]);
    const eastSt = new Path([
      [25.5, 1.3], [59.6, 1.3], [59.6, -1.3], [25.5, -1.3], [23, -3.5], [17.8, -4], [15.8, 0], [17.8, 4], [23, 3.6],
    ], { radius: 1.6 });
    this.paths = [east, west, north, eastSt];
    this.list = [];
    this.group = new THREE.Group();
    this.group.name = 'traffic';
    scene.add(this.group);
    const glowTex = softDot('rgba(255,226,160,0.9)', 'rgba(255,200,120,0)');
    this.glowMat = new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    const add = (model, path, frac, speed, kind) => {
      this.group.add(model);
      const v = { model, path, s: frac * path.length, speed, v: speed, kind, blocked: 0, p: { x: 0, z: 0, tx: 0, tz: 1 } };
      if (model.userData.light) {
        const q = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 4.2), this.glowMat);
        q.rotation.x = -Math.PI / 2;
        q.position.set(0, 0.07, model.userData.length / 2 + 1.6);
        model.add(q);
      }
      this.list.push(v);
      return v;
    };
    this.buses = [
      add(busModel(materials, signs), east, 0.08, 3.4, 'bus'),
      add(busModel(materials, signs), west, 0.52, 3.2, 'bus'),
      add(busModel(materials, signs), north, 0.3, 3.3, 'bus'),
      add(busModel(materials, signs), east, 0.58, 3.4, 'bus'),
    ];
    const sc = (path, frac, speed, delivery = false) => add(scooterModel(materials, signs, delivery), path, frac, speed, 'scooter');
    sc(east, 0.2, 4.6); sc(east, 0.34, 5.1, true); sc(east, 0.74, 4.4); sc(east, 0.9, 4.8);
    sc(west, 0.1, 4.7); sc(west, 0.3, 4.3, true); sc(west, 0.78, 5);
    sc(north, 0.05, 4.9); sc(north, 0.55, 4.5, true); sc(north, 0.8, 4.2);
    sc(eastSt, 0.2, 3.8); sc(eastSt, 0.7, 4.0, true);
    add(pedicabModel(materials), west, 0.65, 1.9, 'pedicab');
    add(pedicabModel(materials), eastSt, 0.45, 1.8, 'pedicab');
    add(pedicabModel(materials), east, 0.45, 2.1, 'pedicab');
    add(carModel(materials, '#c8402e'), north, 0.42, 4.2, 'car');
    add(carModel(materials, '#eae7df'), north, 0.93, 4.0, 'car');
    add(carModel(materials, '#35577a'), eastSt, 0.95, 3.6, 'car');
  }

  update(t, dt, night) {
    this.glowMat.opacity = night * 0.55;
    const L = this.list;
    for (const v of L) v.path.at(v.s, v.p);
    for (let i = 0; i < L.length; i++) {
      const a = L[i];
      let want = a.speed;
      // ease off behind slower traffic
      const reach = a.model.userData.length / 2 + 1.6;
      for (let j = 0; j < L.length; j++) {
        if (i === j) continue;
        const b = L[j];
        const dx = b.p.x - a.p.x, dz = b.p.z - a.p.z;
        const ahead = dx * a.p.tx + dz * a.p.tz;
        if (ahead <= 0 || ahead > reach + b.model.userData.length / 2) continue;
        const side = Math.abs(dx * a.p.tz - dz * a.p.tx);
        if (side > 1.05) continue;
        const heading = a.p.tx * b.p.tx + a.p.tz * b.p.tz;
        if (heading < -0.3) continue;
        const mutual = -dx * b.p.tx - dz * b.p.tz > 0;
        if (mutual && i < j) continue;
        want = Math.min(want, clamp((ahead - reach) * 1.6, 0, b.v));
      }
      if (want < 0.3) a.blocked += dt;
      else a.blocked = 0;
      if (a.blocked > 5) want = a.speed * 0.6; // never gridlock a toy town
      // slow down for corners
      const fut = a.path.at(a.s + 2.2);
      const bend = 1 - (fut.tx * a.p.tx + fut.tz * a.p.tz);
      want *= 1 - clamp(bend, 0, 1) * 0.5;
      a.v = lerp(a.v, want, Math.min(1, dt * 3.5));
      a.s += a.v * dt;
    }
    for (const v of L) {
      v.path.at(v.s, v.p);
      const m = v.model;
      const bob = v.v > 0.2 ? Math.abs(Math.sin(t * 9 + v.path.length + v.speed * 13)) * 0.018 : 0;
      m.position.set(v.p.x, 0.04 + bob, v.p.z);
      const fut = v.path.at(v.s + 0.9);
      const th = Math.atan2(fut.x - v.p.x, fut.z - v.p.z);
      let d = th - m.rotation.y;
      d = Math.atan2(Math.sin(d), Math.cos(d));
      m.rotation.y += d * Math.min(1, dt * 9);
      if (v.kind === 'scooter') m.rotation.z = -clamp(d, -0.6, 0.6) * 0.3;
      for (const w of m.userData.wheels) w.rotation.x += (v.v * dt) / w.userData.r;
      if (m.userData.legs) {
        v.pedal = (v.pedal || 0) + v.v * dt * 3.4;
        m.userData.legs.forEach((leg, i) => (leg.rotation.x = Math.sin(v.pedal + i * Math.PI) * 0.45 - 0.2));
      }
    }
  }
}

/* ---------------------------------------------------------------------- boats */
/** lofted wooden hull, bow toward +z */
function hull(b, len, beam, depth, color, trim, { sheer = 0.5, stern = 0.9 } = {}) {
  const N = 16;
  const sec = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N; // 0 stern, 1 bow
    const z = -len / 2 + len * t;
    const w = (beam / 2) * Math.pow(Math.sin(Math.PI * clamp(t * 0.82 + 0.16, 0, 1)), 0.55) * (t > 0.96 ? 0.35 : 1);
    const top = depth + sheer * Math.pow(Math.max(0, t - 0.55) / 0.45, 2) + stern * Math.pow(Math.max(0, 0.3 - t) / 0.3, 2);
    const keel = Math.pow(Math.max(0, t - 0.75) / 0.25, 2) * depth * 0.7;
    sec.push({ z, w, top, keel });
  }
  for (let i = 0; i < N; i++) {
    const a = sec[i], c = sec[i + 1];
    for (const s of [-1, 1]) {
      const P = (q, f, y) => [s * q.w * f, y, q.z];
      const rows = [[0.15, (q) => q.keel], [0.82, (q) => q.keel + (q.top - q.keel) * 0.4], [1, (q) => q.top]];
      for (let r = 0; r < 2; r++) {
        const A = P(a, rows[r][0], rows[r][1](a)), B = P(c, rows[r][0], rows[r][1](c));
        const C = P(c, rows[r + 1][0], rows[r + 1][1](c)), D = P(a, rows[r + 1][0], rows[r + 1][1](a));
        if (s > 0) b.tris([A, B, C, A, C, D], color, { b: 'matte' });
        else b.tris([A, C, B, A, D, C], color, { b: 'matte' });
        // inner skin so the open hull is solid from above
        if (s > 0) b.tris([A, C, B, A, D, C], '#8a5f3a');
        else b.tris([A, B, C, A, C, D], '#8a5f3a');
      }
      b.rod(P(a, 1.02, a.top), P(c, 1.02, c.top), beam * 0.035, trim, { b: 'gloss' });
      b.rod(P(a, 0.88, a.keel + (a.top - a.keel) * 0.6), P(c, 0.88, c.keel + (c.top - c.keel) * 0.6), beam * 0.025, '#e8dcc0');
    }
    // deck
    const dy = depth * 0.72;
    b.quad([-a.w * 0.9, dy, a.z], [-c.w * 0.9, dy, c.z], [c.w * 0.9, dy, c.z], [a.w * 0.9, dy, a.z], i % 2 ? '#a9793f' : '#9c6d38');
  }
  const s0 = sec[0];
  b.quad([-s0.w * 0.15, s0.keel, s0.z], [s0.w * 0.15, s0.keel, s0.z], [s0.w, s0.top, s0.z], [-s0.w, s0.top, s0.z], color);
  b.quad([-s0.w * 0.15, s0.keel, s0.z], [-s0.w, s0.top, s0.z], [s0.w, s0.top, s0.z], [s0.w * 0.15, s0.keel, s0.z], color);
  return sec;
}

function eyes(b, len, beam, depth, sheer) {
  for (const s of [-1, 1]) {
    const x = s * beam * 0.33, y = depth * 0.95 + sheer * 0.2, z = len * 0.36;
    b.sphere(beam * 0.11, x, y, z, '#fbf6e8', { sx: 0.45, b: 'gloss' });
    b.sphere(beam * 0.052, x + s * beam * 0.035, y, z + 0.02, '#151008', { sx: 0.5, b: 'gloss' });
  }
}

function fishingBoat(materials, signs, color = '#2f6f7f') {
  const b = new Builder();
  hull(b, 6, 2.1, 0.85, color, '#c9361f', { sheer: 0.6, stern: 0.45 });
  eyes(b, 6, 2.1, 0.85, 0.6);
  b.block(1.15, 0.85, 1.25, 0, 0.6, -1.3, '#d8c8a4');
  b.block(1.4, 0.12, 1.5, 0, 1.45, -1.3, '#8e3426');
  for (const s of [-1, 1]) b.box(0.05, 0.34, 0.5, s * 0.59, 1.12, -1.3, '#3a2a1c', { b: 'window', seed: 0.08 });
  b.cyl(0.05, 0.07, 3.2, 6, 0, 2.2, 0.3, '#6a4424');
  b.box(0.04, 0.45, 0.85, 0, 3.55, -0.12, '#d42a1a', { b: 'cloth', sway: 0.14 });
  b.rod([0, 3.6, 0.3], [0, 1.2, 2.8], 0.012, '#3a2a18');
  rider(b, 0.2, 0.72, 1.3, '#3a5a78', { sit: false, hat: true });
  b.sphere(0.5, -0.3, 0.75, 0.9, '#4a6a5a', { sy: 0.35 });
  for (let i = 0; i < 4; i++) b.torus(0.16, 0.06, rng.range(-0.55, 0.55), 0.72, 1.8 + rng.range(-0.3, 0.3), '#d8b056', { rx: Math.PI / 2 });
  lantern(b, 0, 1.95, -0.45, 0.45, { light: false });
  void signs;
  return b.build(materials, { receive: false });
}

function treasureShip(materials, signs) {
  const b = new Builder();
  hull(b, 13, 4.2, 1.7, '#6a3420', '#d09a32', { sheer: 1.1, stern: 2.2 });
  eyes(b, 13, 4.2, 1.7, 1.1);
  // stern castle
  b.block(2.6, 1.2, 2.6, 0, 1.2, -4.2, '#8a4428', { b: 'brick' });
  for (let k = -1; k <= 1; k++) b.box(0.4, 0.45, 0.06, k * 0.75, 1.85, -5.52, '#3a2416', { b: 'window', seed: 0.1 + (k + 1) * 0.2 });
  b.box(3.0, 0.16, 3.0, 0, 2.48, -4.2, '#c9962f', { b: 'gloss' });
  b.block(2.0, 0.8, 1.8, 0, 2.55, -4.5, '#a8321f');
  b.box(2.6, 0.14, 2.4, 0, 3.42, -4.5, '#3f6a58', { b: 'tile' });
  for (let i = 0; i < 26; i++) {
    const z = -3 + (i % 13) * 0.6, s = i < 13 ? -1 : 1;
    b.block(0.08, 0.45, 0.08, s * 1.85, 1.6, z, '#8e2a18');
  }
  const masts = [[2.9, 6.8, 1], [-0.6, 9.2, 1.35], [-3.9, 6.4, 0.85]];
  masts.forEach(([z, h, sw], m) => {
    b.cyl(0.09, 0.15, h, 7, 0, 1.2 + h / 2, z, '#5a3a1e');
    // battened junk sail, slightly bellied
    const panels = 7;
    const sh = h * 0.72, base = 1.2 + h * 0.2, wMax = 3.2 * sw;
    for (let i = 0; i < panels; i++) {
      const y0 = base + (i / panels) * sh, y1 = base + ((i + 1) / panels) * sh;
      const wi = (k) => wMax * (1 - 0.35 * Math.pow(k / panels, 2));
      const belly = (k) => 0.55 * Math.sin((k / panels) * Math.PI * 0.85 + 0.25);
      const w0 = wi(i), w1 = wi(i + 1);
      const col = i % 2 ? '#c8703a' : '#b96130';
      for (let j = 0; j < 5; j++) {
        const u0 = j / 5, u1 = (j + 1) / 5;
        const P = (u, y, w, k) => [(u - 0.45) * w, y, z + 0.16 + belly(k) * Math.sin(u * Math.PI)];
        const A = P(u0, y0, w0, i), B = P(u1, y0, w0, i), C = P(u1, y1, w1, i + 1), D = P(u0, y1, w1, i + 1);
        b.tris([A, B, C, A, C, D], col, { b: 'cloth', sway: 0.018 });
        b.rod(A, B, 0.035, '#5a3218', { seg: 3, b: 'cloth', sway: 0.018 });
      }
    }
    b.box(0.03, 0.4, 0.9, 0, 1.2 + h + 0.1, z - 0.5, m === 1 ? '#e0a91f' : '#d42a1a', { b: 'cloth', sway: 0.16 });
    lantern(b, 0.3, 2.9, z - 0.3, 0.45, { light: false });
  });
  for (const [x, z] of [[0.8, 1.4], [-0.9, -2], [0.3, 4.2]]) rider(b, x, 1.45, z, rng.pick(SHIRT), { sit: false, hat: true });
  for (const z of [-5.3, -3.1]) for (const s of [-1, 1]) lantern(b, s * 1.45, 2.1, z, 0.55, { light: false });
  if (signs) {
    const r = signs.text('刺桐号', { style: 'gold', size: 56 });
    for (const s of [-1, 1]) b.sign(r, 2.1, 2.1 / r.aspect, s * 2.14, 1.35, -1.2, { ry: (s * Math.PI) / 2 });
  }
  return b.build(materials, { receive: false });
}

function sampan(materials) {
  const b = new Builder();
  hull(b, 3.3, 1.25, 0.45, '#7a4a28', '#a8743c', { sheer: 0.3, stern: 0.3 });
  b.push(0, 0.42, -0.35);
  for (let i = 0; i < 7; i++) {
    const a = (i / 6) * Math.PI;
    b.box(0.3, 0.05, 1.1, Math.cos(a) * 0.52, Math.sin(a) * 0.55, 0, '#b0904c', { rz: a + Math.PI / 2 });
  }
  b.pop();
  rider(b, 0, 0.55, -1.15, '#3f5a78', { sit: false, hat: true });
  b.rod([0.25, 1.1, -1.05], [0.95, -0.4, -1.8], 0.028, '#8a6a3a');
  lantern(b, 0, 1.05, 1.1, 0.35, { light: false });
  b.rod([0, 0.4, 1.1], [0, 1.25, 1.1], 0.022, '#5a3a22');
  return b.build(materials, { receive: false });
}

function dragonBoat(materials, color, trim) {
  const b = new Builder();
  hull(b, 9, 1.35, 0.42, color, trim, { sheer: 0.35, stern: 0.45 });
  // head
  b.rod([0, 0.6, 4.3], [0, 1.45, 4.95], 0.2, color, { rt: 0.16, b: 'gloss' });
  b.box(0.44, 0.38, 0.62, 0, 1.55, 5.15, color, { b: 'gloss' });
  b.box(0.34, 0.1, 0.55, 0, 1.28, 5.28, '#c9361f', { b: 'gloss', rx: 0.25 });
  for (const s of [-1, 1]) {
    b.sphere(0.09, s * 0.18, 1.72, 5.35, '#fff6d8', { b: 'gloss' });
    b.sphere(0.045, s * 0.19, 1.73, 5.43, '#14100a');
    b.rod([s * 0.12, 1.72, 5.0], [s * 0.34, 2.2, 4.6], 0.05, trim, { rt: 0.012, b: 'metal' });
    b.rod([s * 0.18, 1.4, 5.4], [s * 0.55, 1.55, 5.0], 0.018, '#fff0c0', { rt: 0.006 });
  }
  for (let i = 0; i < 5; i++) b.cone(0.09, 0.34, 0, 1.7 - i * 0.2, 4.85 - i * 0.14, trim, { b: 'metal', seg: 4 });
  for (let i = 0; i < 6; i++) b.cone(0.16, 0.6, (i - 2.5) * 0.08, 0.9 + Math.sin(i) * 0.2, -4.5 - (i % 2) * 0.2, i % 2 ? trim : color, { rx: -1.0, seg: 4, b: 'gloss' });
  // drummer
  b.cyl(0.3, 0.3, 0.3, 12, 0, 0.68, 2.9, '#b8281a', { b: 'gloss' });
  b.cyl(0.27, 0.27, 0.31, 12, 0, 0.69, 2.9, '#eadcb8');
  rider(b, 0, 0.62, 3.55, '#e8b83a', { sit: false });
  b.rod([0, 0.4, -3.4], [0, 2.3, -3.4], 0.025, '#6a4a28');
  b.box(0.04, 0.55, 0.75, 0, 2.0, -3.82, trim, { b: 'cloth', sway: 0.14 });
  const g = b.build(materials, { receive: false });
  const paddles = [];
  for (let i = 0; i < 7; i++) {
    for (const s of [-1, 1]) {
      const rb = new Builder();
      rider(rb, 0, 0, 0, color === '#1f6a4a' ? '#e8e0c8' : '#f2c32a', { sit: false });
      rb.sphere(0.19, 0, 0.62, 0, trim, { sy: 0.35, ws: 8, hs: 5 });
      rb.rod([s * 0.08, 0.3, 0.2], [s * 0.62, -0.52, 0.34], 0.03, '#c9974e');
      rb.box(0.06, 0.34, 0.2, s * 0.66, -0.58, 0.35, '#c9974e', { rz: s * 0.5 });
      const r = rb.build(materials, { receive: false });
      r.position.set(s * 0.32, 0.36, -2.8 + i * 0.75);
      g.add(r);
      paddles.push(r);
    }
  }
  g.userData.paddles = paddles;
  return g;
}

export class Boats {
  constructor(scene, materials, signs) {
    this.group = new THREE.Group();
    this.group.name = 'boats';
    scene.add(this.group);
    this.list = [];
    const add = (model, path, frac, speed, o = {}) => {
      this.group.add(model);
      const v = { model, path, s: path ? frac * path.length : 0, speed, p: {}, wake: o.wake ?? 1, bob: o.bob ?? 0.06, y: o.y ?? -0.18, ...o };
      this.list.push(v);
      return v;
    };
    const big = new Path([[-78, 57], [-52, 53.5], [-14, 56], [20, 58], [44, 62], [46, 67], [10, 66], [-30, 65], [-72, 66]], { radius: 9 });
    const fish = new Path([[-76, 48], [-52, 45.5], [-40, 49], [-48, 61], [-66, 61]], { radius: 7 });
    const fish2 = new Path([[-8, 46], [14, 46], [32, 50], [46, 58], [30, 62], [0, 52]], { radius: 7 });
    const bay = new Path([[71, 21], [84, 20], [86, 37], [76, 39], [68, 30]], { radius: 6 });
    const canal = new Path([[-69, 14], [-68.6, 19], [-67.7, 27], [-68, 27], [-69.3, 19], [-69.6, 14]], { radius: 0.6 });
    const pond = new Path([[41, -23.5], [44, -24.5], [45.5, -20], [44, -15.5], [40.5, -17]], { radius: 3 });
    this.ship = add(treasureShip(materials, signs), big, 0.12, 2.1, { wake: 2.2, bob: 0.1, y: -0.55 });
    add(fishingBoat(materials, signs, '#2f6f7f'), fish, 0.1, 1.6, { y: -0.5 });
    add(fishingBoat(materials, signs, '#3a5a8a'), fish2, 0.5, 1.4, { y: -0.5 });
    add(fishingBoat(materials, signs, '#3f7a4a'), bay, 0.3, 1.2, { y: -0.5 });
    add(sampan(materials), canal, 0.2, 0.55, { wake: 0.4, bob: 0.03, y: -0.62 });
    add(sampan(materials), pond, 0.4, 0.5, { wake: 0.4, bob: 0.03, y: -0.62 });
    // moored at the jetty
    for (const [x, z, r, c] of [[-31.4, 42.5, 0.1, '#8a3a2a'], [-20.6, 45, -0.15, '#2f5a70']]) {
      const m = fishingBoat(materials, signs, c);
      m.scale.setScalar(0.82);
      m.position.set(x, -0.5, z);
      m.rotation.y = r + Math.PI;
      add(m, null, 0, 0, { wake: 0, y: -0.5 });
    }
    const s = sampan(materials);
    s.position.set(61.5, -0.6, 58.5);
    s.rotation.y = 0.4;
    add(s, null, 0, 0, { wake: 0, y: -0.62 });
    // dragon boats wait for a festival
    this.dragons = [
      add(dragonBoat(materials, '#c0281c', '#f2c32a'), null, 0, 0, { dragon: true, lane: 49.5, x: -72, y: -0.45, wake: 1.4 }),
      add(dragonBoat(materials, '#1f6a4a', '#f2c32a'), null, 0, 0, { dragon: true, lane: 53, x: -76, y: -0.45, wake: 1.4 }),
    ];
    for (const d of this.dragons) d.model.visible = false;
    this.festival = false;
  }

  setFestival(on) {
    this.festival = on;
    for (const d of this.dragons) {
      d.model.visible = on;
      d.x = d.lane > 51 ? -76 : -72;
      d.dir = 1;
    }
  }

  update(t, dt, wakes) {
    let k = 0;
    for (const v of this.list) {
      k++;
      const m = v.model;
      if (v.dragon) {
        if (!this.festival) continue;
        const beat = t * 4.6 + k;
        const sp = 4.2 + Math.sin(t * 0.31 + k * 2.2) * 1.2 + Math.max(0, Math.sin(beat)) * 1.2;
        v.x += sp * dt * v.dir;
        if (v.x > 20) v.dir = -1;
        if (v.x < -76) v.dir = 1;
        const want = v.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
        let d = want - m.rotation.y;
        d = Math.atan2(Math.sin(d), Math.cos(d));
        m.rotation.y += d * Math.min(1, dt * 1.6);
        m.position.set(v.x, v.y + Math.sin(beat) * 0.04, v.lane);
        m.userData.paddles.forEach((p) => {
          p.rotation.x = Math.sin(beat) * 0.55;
          p.position.y = 0.36 + Math.max(0, -Math.cos(beat)) * 0.05;
        });
      } else if (v.path) {
        v.s += v.speed * dt;
        v.path.at(v.s, v.p);
        const f = v.path.at(v.s + 1.5);
        const th = Math.atan2(f.x - v.p.x, f.z - v.p.z);
        let d = th - m.rotation.y;
        d = Math.atan2(Math.sin(d), Math.cos(d));
        m.rotation.y += d * Math.min(1, dt * 2);
        m.position.set(v.p.x, v.y + Math.sin(t * 1.3 + k) * v.bob, v.p.z);
        m.rotation.z = Math.sin(t * 0.9 + k * 2) * 0.025 - d * 0.1;
        m.rotation.x = Math.sin(t * 1.1 + k) * 0.015;
      } else {
        m.position.y = v.y + Math.sin(t * 1.2 + k) * 0.05;
        m.rotation.z = Math.sin(t * 0.8 + k) * 0.035;
      }
      if (v.wake && (v.path || v.dragon)) {
        v.acc = (v.acc || 0) + dt;
        if (v.acc > 0.28) {
          v.acc = 0;
          const dir = m.rotation.y;
          const back = v === this.ship ? 6 : v.dragon ? 4 : 2;
          wakes.spawn(m.position.x - Math.sin(dir) * back, WATER_Y + 0.02, m.position.z - Math.cos(dir) * back, v.wake);
        }
      }
    }
  }
}
