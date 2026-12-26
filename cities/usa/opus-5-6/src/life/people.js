import * as THREE from 'three';
import { Geo, Path, S } from '../core/geo.js';
import { cityMaterial, depthFor } from '../core/materials.js';
import { nodes, edges, HALF, LIFT, NODE_R } from '../city/roads.js';
import { H, zOf, CANAL, LAKE_X, ppRight, ENGER } from '../core/layout.js';
import { mulberry, clamp, TAU } from '../core/rng.js';

const r = mulberry(909);
export const ACT = { walk: 0, stand: 1, sit: 2, wave: 3, run: 4, dance: 5, cheer: 6, guitar: 7, fish: 8, binoc: 9, lounge: 10, bow: 11, photo: 12, cycle: 13, surf: 14, paddle: 15 };

// limb: [id, pivotY, pivotZ, tint]; ids 1/2 thighs, 3/4 shins, 5/6 arms, 7 head, 8 torso, 21/22 dog legs, 23 tail
const LIMB = /* glsl */`
attribute vec4 aLimb; attribute vec4 aAct; attribute vec4 aTints;
vec3 upk(float f){ return vec3(floor(f / 65536.), mod(floor(f / 256.), 256.), mod(f, 256.)) / 255.; }
vec3 rx(vec3 p, float a){ float c = cos(a), s = sin(a); return vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z); }
vec3 rz(vec3 p, float a){ float c = cos(a), s = sin(a); return vec3(c * p.x - s * p.y, s * p.x + c * p.y, p.z); }
vec3 ry(vec3 p, float a){ float c = cos(a), s = sin(a); return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z); }
void figure(inout vec3 p, float w){
  float id = aLimb.x, act = floor(aAct.y + .5), ph = aAct.x, sd = aAct.w, t = uTime;
  float side = (id == 1. || id == 3. || id == 5. || id == 21.) ? 1. : -1.;
  float th = 0., kn = 0., ar = 0., out_ = .08, lean = 0., drop = 0., yaw = 0., nod = 0., roll = 0.;
  float idle = sin(t * 1.3 + sd * 40.);
  if (act < .5) { float s = sin(ph) * side; th = s * .55; kn = max(0., -cos(ph) * side) * .7; ar = -s * .5; drop = abs(cos(ph)) * .008 - .004; lean = .04; }
  else if (act < 1.5) { ar = idle * .06; yaw = sin(t * .5 + sd * 20.) * .25; roll = idle * .02; if (sd > .6) ar -= .9 * (.5 + .5 * sin(t * .7 + sd * 9.)) * step(id, 5.5); }
  else if (act < 2.5) { th = -1.45; kn = 1.4; ar = -.55 + idle * .05; drop = -.075; yaw = sin(t * .4 + sd * 20.) * .2; nod = .05 * idle; }
  else if (act < 3.5) { ar = id == 6. ? -2.75 : idle * .1; out_ = id == 6. ? .25 + sin(t * 9. + sd * 9.) * .38 : .1; drop = abs(sin(t * 4.5 + sd * 9.)) * .012; }
  else if (act < 4.5) { float s = sin(ph) * side; th = s * .95 - .15; kn = .25 + max(0., -cos(ph) * side) * 1.5; ar = -s * .95 - .35; drop = abs(cos(ph)) * .03 - .006; lean = .16; }
  else if (act < 5.5) { float b = t * 5.2 + sd * 6.; th = sin(b) * side * .28; kn = .2 + .2 * sin(b); ar = -1.3 - 1.1 * sin(b * .5 + sd * 9.) * side; out_ = .5 + .3 * sin(b); drop = abs(sin(b)) * .022; yaw = sin(b * .5) * .5; roll = sin(b) * .1; }
  else if (act < 6.5) { ar = -2.7 + sin(t * 7. + sd * 30.) * .25; out_ = .3; drop = abs(sin(t * 6. + sd * 30.)) * .035; }
  else if (act < 7.5) { ar = id == 6. ? -.75 + sin(t * 9. + sd * 5.) * .16 : -1.05; out_ = id == 6. ? -.25 : .35; roll = sin(t * 2.2 + sd * 9.) * .05; nod = .1 * sin(t * 4.5); kn = .08; }
  else if (act < 8.5) { ar = -1.0 + .12 * sin(t * .8 + sd * 12.); out_ = -.12; }
  else if (act < 9.5) { ar = -2.05; out_ = -.3; nod = -.35 + .06 * idle; yaw = sin(t * .35 + sd * 20.) * .5; }
  else if (act < 10.5) { th = -1.35; kn = .55; ar = .75; lean = -.55; drop = -.17; }
  else if (act < 11.5) { ar = id == 5. ? -1.5 : -1.15 + sin(t * 5.) * .3; out_ = id == 5. ? .7 : -.2 + sin(t * 5.) * .35; roll = .08 * sin(t * 2.5); }
  else if (act < 12.5) { ar = -1.7; out_ = -.22; nod = -.05; }
  else if (act < 13.5) { float s = sin(ph) * side; th = -1.05 + s * .42; kn = 1.1 - s * .45; ar = -1.0; lean = .3; drop = .02; }
  else if (act < 14.5) { th = -.35 * side; kn = .5; ar = -.2; out_ = 1.25 + .15 * idle; yaw = 1.2; drop = -.02; lean = .1; }
  else { th = -1.5; kn = .1; float s = sin(ph); ar = -1.0 + s * .5 * side; out_ = .15; yaw = s * .25; drop = -.16; }
  if (id > 20.) { // dogs
    if (id < 22.5) { p -= vec3(0., aLimb.y, aLimb.z) * w; p = rx(p, sin(ph * 1.7) * side * .7 * step(act, .5)); p += vec3(0., aLimb.y, aLimb.z) * w; }
    else { p -= vec3(0., aLimb.y, aLimb.z) * w; p = ry(p, sin(t * 14. + sd * 20.) * .6); p += vec3(0., aLimb.y, aLimb.z) * w; }
    p.y += w * abs(sin(ph * 1.7)) * .008; return;
  }
  if (id == 3. || id == 4.) { vec3 k = vec3(0., .1, 0.); p = rx(p - k * w, kn) + k * w; }
  if (id >= 1. && id <= 4.) { vec3 h = vec3(0., .2, 0.); p = rx(p - h * w, th) + h * w; }
  else {
    if (id == 5. || id == 6.) { vec3 s = vec3(.062 * side, .335, 0.); p -= s * w; p = rz(p, out_ * side); p = rx(p, ar); p += s * w; }
    if (id == 7.) { vec3 n = vec3(0., .35, 0.); p -= n * w; p = rx(p, nod); p = ry(p, yaw); p += n * w; }
    vec3 h = vec3(0., .2, 0.); p -= h * w; p = rx(p, lean); p = rz(p, roll); p += h * w;
  }
  p.y += drop * w;
}`;
const TINT = `{ int k = int(aLimb.w + .5); vec3 tn = k == 1 ? upk(aTints.x) : k == 2 ? upk(aTints.y) : k == 3 ? upk(aTints.z) : k == 4 ? upk(aTints.w) : vec3(1.); vColor.rgb *= tn * tn; }`;
export const figureMaterial = () => cityMaterial({ key: 'figure', snow: 0.18, vpars: LIMB, vnormal: 'figure(objectNormal, 0.);', vert: 'figure(transformed, 1.);', vpost: TINT, glowK: 2 });

const W = S(0xffffff, { r: 0.9 });
function personGeo() {
  const g = new Geo(900), L = (id, tint) => { g.limb = [id, 0, 0, tint]; };
  for (const [id, x] of [[1, 0.03], [2, -0.03]]) { L(id, 2); g.box(x, 0.1, 0, 0.05, 0.11, 0.06, W, W, true); L(id + 2, 2); g.box(x, 0.02, 0, 0.045, 0.09, 0.05, W, W, true); g.limb[3] = 0; g.box(x, 0, 0.012, 0.047, 0.03, 0.082, S(0x2f2a28), undefined, true); }
  L(8, 1); g.prism([[-0.055, -0.035], [0.055, -0.035], [0.055, 0.035], [-0.055, 0.035]], 0.19, 0.03, W, null, -0.05); g.cyl(0, 0.2, 0, 0.056, 0.068, 0.12, 7, W, null); g.cyl(0, 0.32, 0, 0.068, 0.025, 0.03, 7, W, null);
  for (const [id, x] of [[5, 0.075], [6, -0.075]]) { L(id, 1); g.box(x, 0.24, 0, 0.032, 0.1, 0.038, W, W, true); L(id, 3); g.box(x, 0.185, 0, 0.027, 0.055, 0.032, W, W, true); }
  L(7, 3); g.ball(0, 0.395, 0, 0.044, 0.05, 0.046, W, 1); L(7, 4); g.ball(0, 0.412, -0.008, 0.049, 0.043, 0.05, W, 1, (x, y, z) => (z > 0.35 && y < 0.3 ? 0.72 : 1));
  return g.build();
}
function hatGeo(kind) {
  const g = new Geo(300); g.limb = [7, 0, 0, 1];
  if (kind === 'beanie') { g.cyl(0, 0.41, 0, 0.053, 0.044, 0.035, 8, W, W); g.ball(0, 0.452, 0, 0.016, 0.016, 0.016, W, 0); } else if (kind === 'cap') { g.cyl(0, 0.418, 0, 0.052, 0.036, 0.034, 8, W, W); g.box(0, 0.418, 0.06, 0.06, 0.008, 0.06, W, W, true); } else if (kind === 'pack') { g.limb = [8, 0, 0, 1]; g.box(0, 0.22, -0.075, 0.1, 0.11, 0.06, W, W, true); } else if (kind === 'guitar') { const B = S(0xb06a2c, { r: 0.4 }); g.limb = [8, 0, 0, 0]; g.ball(-0.03, 0.235, 0.085, 0.06, 0.05, 0.018, B, 1); g.ball(0.025, 0.255, 0.085, 0.045, 0.04, 0.017, B, 1); g.beam([0.05, 0.265, 0.09], [0.2, 0.33, 0.09], 0.016, S(0x4a2c18)); } else if (kind === 'rod') { g.limb = [6, 0, 0, 0]; g.beam([-0.075, 0.2, 0.0], [-0.075, -0.05, 0.62], 0.01, S(0x3a2c20)); g.beam([-0.075, -0.05, 0.62], [-0.075, -0.5, 0.36], 0.004, S(0xe6e6e6)); } else if (kind === 'binoc') { g.limb = [7, 0, 0, 0]; g.box(-0.018, 0.39, 0.07, 0.022, 0.024, 0.06, S(0x222222)); g.box(0.018, 0.39, 0.07, 0.022, 0.024, 0.06, S(0x222222)); }
  return g.build();
}
function dogGeo() {
  const g = new Geo(600); g.limb = [20, 0, 0, 1]; const at = (id, y, z) => { g.limb = [id, y, z, 1]; };
  g.limb = [24, 0, 0, 1]; g.box(0, 0.075, 0, 0.055, 0.06, 0.17, W, W, true); g.box(0, 0.11, 0.1, 0.045, 0.055, 0.06, W, W, true); g.box(0, 0.115, 0.145, 0.028, 0.028, 0.04, W, W, true); for (const s of [-1, 1]) g.box(s * 0.018, 0.16, 0.09, 0.014, 0.025, 0.012, W);
  for (const [id, x, z] of [[21, 0.018, 0.065], [22, -0.018, 0.065], [22, 0.018, -0.065], [21, -0.018, -0.065]]) { at(id, 0.08, z); g.box(x, 0, z, 0.016, 0.085, 0.018, W); }
  at(23, 0.12, -0.085); g.beam([0, 0.12, -0.085], [0, 0.17, -0.15], 0.014, W); return g.build();
}
const pk = (h) => { const c = new THREE.Color(h).convertLinearToSRGB(); return Math.round(c.r * 255) * 65536 + Math.round(c.g * 255) * 256 + Math.round(c.b * 255); };
const SHIRT = [0xc8423a, 0x2f6fae, 0xe7b53a, 0x3f8a72, 0xf1ece1, 0x7b3f61, 0xd9772f, 0x34495e, 0x8f9e5a, 0xb0c4cf, 0x9c2f3f, 0x4a7c94, 0x5b4a8a, 0xe8a0a0, 0x2c3a2e].map(pk), PANT = [0x2f3b4f, 0x3c3f45, 0x5a4a3a, 0x24303c, 0x6d7a88, 0x8a7a5c, 0x23262a].map(pk);
const SKIN = [0xf0c8a4, 0xe0ac82, 0xc98d62, 0x9a6540, 0x6f4529, 0xf4d6b8].map(pk), HAIR = [0x2b1d14, 0x5a3a20, 0x8a6236, 0xc9a35e, 0x1a1614, 0x8a8580, 0x9c4a24, 0xe4d9c0].map(pk);
const HATS = [0x2f3b4f, 0xb7312b, 0x2f6b4d, 0xe7b53a, 0xf1ece1, 0x7b3f61].map(pk);

class Crowd {
  constructor(scene, geo, mat, dm, n) {
    this.n = 0; this.max = n; const G = geo; this.act = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); this.tint = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); this.act.setUsage(THREE.DynamicDrawUsage);
    G.setAttribute('aAct', this.act); G.setAttribute('aTints', this.tint); this.mesh = new THREE.InstancedMesh(G, mat, n); this.mesh.customDepthMaterial = dm; this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.frustumCulled = false; this.mesh.layers.set(1); this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(this.mesh);
  }
  add(tints) { const i = this.n++; this.tint.array.set(tints, i * 4); return i; }
  set(i, x, y, z, hx, hz, k, ph, act, seed) { const a = this.mesh.instanceMatrix.array, o = i * 16; a[o] = hz * k; a[o + 1] = 0; a[o + 2] = -hx * k; a[o + 3] = 0; a[o + 4] = 0; a[o + 5] = k; a[o + 6] = 0; a[o + 7] = 0; a[o + 8] = hx * k; a[o + 9] = 0; a[o + 10] = hz * k; a[o + 11] = 0; a[o + 12] = x; a[o + 13] = y; a[o + 14] = z; a[o + 15] = 1; const b = this.act.array, q = i * 4; b[q] = ph; b[q + 1] = act; b[q + 2] = 0; b[q + 3] = seed; }
  flush() { this.mesh.count = this.n; this.mesh.instanceMatrix.needsUpdate = true; this.act.needsUpdate = true; this.tint.needsUpdate = true; }
}

export class People {
  constructor(ctx) {
    this.ctx = ctx; const mat = figureMaterial(), dm = depthFor(LIMB, 'figure(transformed, 1.);'), sc = ctx.scene;
    this.body = new Crowd(sc, personGeo(), mat, dm, 900);
    this.hats = {}; for (const k of ['beanie', 'cap', 'pack', 'guitar', 'rod', 'binoc']) this.hats[k] = new Crowd(sc, hatGeo(k), mat, dm, k === 'pack' || k === 'cap' || k === 'beanie' ? 300 : 40);
    this.dogs = new Crowd(sc, dogGeo(), mat, dm, 40);
    this.list = []; this.ships = [];
    this.graph(); this.promenades();
    for (const s of ctx.spots) this.person({ mode: 'spot', ...s, act: ACT[s.act] ?? 1, hx: Math.sin(s.ry), hz: Math.cos(s.ry), kind: s.act });
    // ship-watchers lining both piers
    for (let i = 0; i < 74; i++) { const n = r.chance(0.6), x = r.chance(0.55) ? r.range(-13, 9) : r.range(9, 25); if (Math.abs(x - LAKE_X) < 2.3) continue; const z = n ? CANAL.z0 + r.range(-0.55, 0.28) : CANAL.z1 - r.range(-0.55, 0.28); this.person({ mode: 'watch', x, y: 1.12, z, hx: r() - 0.5, hz: n ? 1 : -1, act: 1, home: r() * TAU }); }
    for (let i = 0; i < 9; i++) this.person({ mode: 'spot', x: -10.8 + r.range(-1.8, 1.8), y: 2.08, z: 11.4 + r.range(-0.25, 0.3), hx: r() - 0.5, hz: r() - 0.2, act: r.pick([1, 2, 6, 1]) });
    this.flush();
  }
  person(o) {
    const child = r.chance(0.14) && o.mode !== 'run' && !['guitar', 'fish', 'sit'].includes(o.kind);
    const p = { seed: r(), k: child ? r.range(0.62, 0.76) : r.range(0.92, 1.12), ph: r() * TAU, child, hx: 0, hz: 1, ...o }; const h = Math.hypot(p.hx, p.hz) || 1; p.hx /= h; p.hz /= h;
    p.i = this.body.add([r.pick(SHIRT), r.pick(PANT), r.pick(SKIN), r.pick(HAIR)]); p.extra = [];
    const ex = (k, t) => { const c = this.hats[k]; if (c.n < c.max) p.extra.push([c, c.add([t, 0, 0, 0])]); };
    if (r.chance(0.34) && p.kind !== 'surf') ex(r.chance(0.5) ? 'beanie' : 'cap', r.pick(HATS)); if ((o.mode === 'walk' || o.mode === 'prom') && r.chance(0.2)) ex('pack', r.pick(HATS)); if (o.kind === 'guitar' || o.kind === 'bow') ex('guitar', 0); if (o.kind === 'fish') ex('rod', 0); if (o.kind === 'binoc') ex('binoc', 0);
    if ((o.mode === 'walk' || o.mode === 'prom') && r.chance(0.16) && this.dogs.n < 34) { p.dog = this.dogs.add([pk(r.pick([0x7a5230, 0x2a2523, 0xd9c29a, 0xf0ece2, 0x9c6b3c, 0x5a5552])), 0, 0, 0]); p.dk = r.range(0.75, 1.25); p.dx = 0; p.dz = 0; }
    this.list.push(p); return p;
  }
  graph() {
    // sidewalk corners, joined along kerbs and across crosswalks
    const cs = {}, off = HALF + 0.36, key = (n, sx, sz) => `${n.id}|${sx}|${sz}`, live = Object.values(nodes).filter((n) => !n.dead);
    for (const n of live) for (const sx of [-1, 1]) for (const sz of [-1, 1]) cs[key(n, sx, sz)] = { n, x: n.x + sx * off, z: n.z + sz * off, links: [] };
    const near = (n, x, z) => { let b = null, bd = 1e9; for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const c = cs[key(n, sx, sz)], d = Math.hypot(c.x - x, c.z - z); if (d < bd) { bd = d; b = c; } } return b; };
    this.kerbs = [];
    for (const e of edges) { if (!e.walk || e.a.dead || e.b.dead) continue; for (const k of [-1, 1]) { const P = e.path.offset(k * off), L = P.length, mid = []; for (let s = NODE_R; s <= L - NODE_R; s += 0.5) { const q = P.at(s); mid.push([q.x, q.z]); } const A = near(e.a, ...mid[0]), B = near(e.b, ...mid[mid.length - 1]), path = new Path([[A.x, A.z], ...mid, [B.x, B.z]]), y = (x, z) => e.y(x, z) + LIFT + 0.075; A.links.push({ path, to: B, y, rev: false }); B.links.push({ path, to: A, y, rev: true }); this.kerbs.push({ A, l: A.links[A.links.length - 1], w: e.kind === 'avenue' || e.a.z < -30 ? 0.35 : e.a.id.startsWith('cp') || e.b.id.startsWith('cp') ? 2.4 : 1 }); } }
    for (const n of live) for (const e of n.edges) { const q = e.a === n ? e.path.at(1.5) : e.path.at(e.path.length - 1.5), ax = Math.abs(q.x - n.x) > Math.abs(q.z - n.z), s = Math.sign(ax ? q.x - n.x : q.z - n.z); const a = cs[ax ? key(n, s, -1) : key(n, -1, s)], b = cs[ax ? key(n, s, 1) : key(n, 1, s)]; if (e.kind === 'skyline' || e.kind === 'bridge') continue; const path = new Path([[a.x, a.z], [b.x, b.z]]), y = () => n.y + LIFT + 0.02, leg = { e, n }; a.links.push({ path, to: b, y, rev: false, leg }); b.links.push({ path, to: a, y, rev: true, leg }); }
    const tot = this.kerbs.reduce((s, k) => s + k.l.path.length * k.w, 0);
    for (let i = 0; i < 210; i++) { let q = r() * tot, k = this.kerbs[0]; for (k of this.kerbs) { q -= k.l.path.length * k.w; if (q <= 0) break; } this.person({ mode: 'walk', link: k.l, s: r() * k.l.path.length, sp: r.range(0.42, 0.7), act: 0, side: r.range(-0.14, 0.14) }); }
  }
  promenades() {
    const lake = [[27, 12.95], [18, 12.95], [11.4, 12.9], [10.95, 11.8], [10.95, 2], [10.95, -7.6], [11.6, -9.6], [13.2, zOf(13.2, 0.85)]]; for (let x = 15; x <= 57; x += 1.5) lake.push([x, zOf(x, 0.85)]);
    this.lakewalk = new Path(lake); const pier = new Path([[-14.5, 25.35], [27, 25.35]]), harbor = new Path([[-41.5, 5.75], [-21.2, 5.75]]), slip = new Path([[-14.0, 5.9], [-14.0, -8.6]]), beach = [], ridge = []; for (let z = 27.5; z < 54; z += 1) beach.push([ppRight(z) - 0.75 - Math.sin(z) * 0.2, z]); for (let i = 0; i <= 14; i++) { const a = (i / 14) * 5.6; ridge.push([ENGER.x + Math.cos(a) * 1.75, ENGER.z + Math.sin(a) * 1.75]); }
    const npier = new Path([[-14, 12.95], [-8.6, 12.95]]), P = [[this.lakewalk, 62, () => 1.07, 0.32], [pier, 20, () => 1.13, 0.4], [new Path(beach), 24, (x, z) => H(x, z), 0.5], [harbor, 14, () => 1.05, 0.4], [slip, 8, () => 1.05, 0.2], [npier, 3, () => 1.13, 0.2], [new Path(ridge), 7, (x, z) => Math.max(H(x, z), H(ENGER.x, ENGER.z)) + 0.31, 0.15]];
    for (const [path, n, y, w] of P) for (let i = 0; i < n; i++) this.person({ mode: 'prom', path, y0: y, s: r() * path.length, dir: r.chance(0.5) ? 1 : -1, sp: r.range(0.4, 0.68), act: 0, side: r.range(-w, w) });
    for (let i = 0; i < 26; i++) this.person({ mode: 'run', path: this.lakewalk, y0: () => 1.07, s: 26 + r() * 6, dir: 1, sp: 1.42 + r() * 0.16, act: 4, side: r.range(-0.34, 0.34), hz: 0 });
  }
  /** Bikes, surreys and boats borrow figures through these. */
  rider(act) { return this.person({ mode: 'ext', act, x: 0, y: -50, z: 0, kind: act === ACT.surf ? 'surf' : 'ride' }); }
  update(dt, t, fleet) {
    const user = fleet.canalUser, zone = user && fleet.zone(user.s), show = user && (zone === 'in' || zone === 'out') ? user : null, q = {};
    for (const p of this.list) {
      if (p.mode === 'walk') {
        const l = p.link; if (l.leg && !p.crossing) { // look both ways
          const e = l.leg.e, n = l.leg.n, out = e.a === n ? e.fwd : e.back, inn = e.a === n ? e.back : e.fwd; const busy = n.inside > 0 || out.cars.some((c) => c.s < 1.6) || inn.cars.some((c) => inn.len - c.s < 1.5 && c.v > 0.2); if (busy) { this.body.set(p.i, p.x, p.y, p.z, p.hx, p.hz, p.k, 0, 1, p.seed); this.extras(p, 0, 1); this.dog(p, dt, t, 1); continue; } p.crossing = [out, inn]; out.outPeds = (out.outPeds || 0) + 1; inn.peds = (inn.peds || 0) + 1; }
        p.s += p.sp * dt * (l.leg ? 1.35 : 1);
        if (p.s >= l.path.length) { if (p.crossing) { p.crossing[0].outPeds--; p.crossing[1].peds--; p.crossing = null; } const c = l.to, opts = c.links.filter((k) => k.path !== l.path); p.link = opts.length ? r.pick(opts.filter((k) => !k.leg || r.chance(0.55)).concat(opts.slice(0, 1))) : c.links[0]; p.s = 0; }
        const L = p.link; L.path.at(L.rev ? L.path.length - p.s : p.s, q); const sg = L.rev ? -1 : 1, tx = q.dx * sg, tz = q.dz * sg; this.turn(p, tx, tz, dt); p.x = q.x - q.dz * p.side; p.z = q.z + q.dx * p.side; p.y = L.y(q.x, q.z); p.ph += (p.sp * dt * 13.5) / p.k;
        this.put(p, 0);
      } else if (p.mode === 'prom' || p.mode === 'run') {
        let stop = false; if (show && p.mode === 'prom' && Math.abs(p.z - CANAL.z) < 7.2 && p.x !== undefined && Math.abs(p.x - show.x) < 13) { stop = true; this.turn(p, show.x - p.x, show.z - p.z, dt); }
        if (!stop) { p.s += p.dir * p.sp * dt; if (p.s > p.path.length || p.s < 0) { p.s = clamp(p.s, 0, p.path.length); p.dir *= -1; } p.path.at(p.s, q); this.turn(p, q.dx * p.dir, q.dz * p.dir, dt); const sd = p.side + (p.mode === 'prom' ? 0.12 * p.dir : 0); p.x = q.x - q.dz * sd; p.z = q.z + q.dx * sd; p.y = p.y0(p.x, p.z); p.ph += (p.sp * dt * (p.mode === 'run' ? 9.2 : 13.5)) / p.k; this.put(p, p.act); } else this.put(p, p.seed < 0.55 ? 3 : p.seed < 0.75 ? 12 : 1);
      } else if (p.mode === 'watch') {
        const s = show && Math.abs(show.x - p.x) < 17 ? show : null; if (s) { this.turn(p, s.x - p.x, s.z - p.z, dt * 0.6); this.put(p, p.seed < 0.5 ? 3 : p.seed < 0.72 ? 12 : p.seed < 0.86 ? 6 : 1); } else { const a = p.home + Math.sin(t * 0.15 + p.seed * 30) * 0.7; this.turn(p, Math.sin(a), Math.cos(a), dt * 0.4); this.put(p, 1); }
      } else if (p.mode === 'spot') { if (!p.still) { this.put(p, p.act); p.still = !p.dog; } } else this.put(p, p.act);
    }
    this.flush();
  }
  turn(p, x, z, dt) { const l = Math.hypot(x, z) || 1, k = Math.min(1, dt * 7); p.hx += (x / l - p.hx) * k; p.hz += (z / l - p.hz) * k; if (Math.abs(p.hx) + Math.abs(p.hz) < 0.05) { p.hx = z / l * 0.2; p.hz = -x / l * 0.2; } }
  put(p, act) { const h = Math.hypot(p.hx, p.hz) || 1, hx = p.hx / h, hz = p.hz / h; this.body.set(p.i, p.x, p.y, p.z, hx, hz, p.k, p.ph, act, p.seed); this.extras(p, p.ph, act); this.dog(p, 0.016, 0, act); }
  extras(p, ph, act) { const h = Math.hypot(p.hx, p.hz) || 1; for (const [c, i] of p.extra) c.set(i, p.x, p.y, p.z, p.hx / h, p.hz / h, p.k, ph, act, p.seed); }
  dog(p, dt, t, act) { if (p.dog === undefined) return; const h = Math.hypot(p.hx, p.hz) || 1, hx = p.hx / h, hz = p.hz / h; this.dogs.set(p.dog, p.x + hx * 0.16 - hz * 0.17, p.y, p.z + hz * 0.16 + hx * 0.17, hx, hz, p.dk, p.ph, act < 0.5 ? 0 : 1, p.seed); }
  flush() { this.body.flush(); this.dogs.flush(); for (const c of Object.values(this.hats)) c.flush(); }
}
