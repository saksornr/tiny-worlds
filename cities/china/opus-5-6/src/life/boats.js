// River traffic: racing dragon boats, a painted pleasure boat, sand barge, fishing sampans, the tugs that work the bridge, and river lanterns.
import * as THREE from 'three';
import { Builder, K, cityMesh, patch, U } from '../world/deps.js';
import { roof, column, lantern, rail, PAL } from '../world/kit.js';
import { shoreE, shoreW, height, inRiver, ISLET } from '../world/layout.js';
import { FLOAT0, FLOAT1 } from '../world/bridge.js';
import { ANIM as A } from './people.js';
import { Path, mulberry, TAU, lerp, smooth, clamp } from '../core/util.js';

function hull(b, { L, w, h, sheer = 0.5, color, deck = '#7a5436', stripe = '#c8371f', pow = 2.6, y0 = -0.25 }) {
  const sec = (t) => { const u = t * 2 - 1, k = Math.pow(1 - Math.pow(Math.abs(u), pow), 0.7); return { z: (u * L) / 2, hw: (w / 2) * Math.max(k, 0.04), y1: h + Math.pow(Math.abs(u), 2.4) * sheer }; };
  b.s(color, K.WOOD, 0.3);
  for (const s of [-1, 1]) b.grid((u, v) => { const q = sec(u); return [s * lerp(q.hw * 0.55, q.hw, Math.sqrt(v)), lerp(y0, q.y1, v), q.z]; }, 16, 3, { flip: s > 0, uv: (u, v, P) => [P[1] * 2, P[2]] });
  b.s(deck, K.WOOD, 0.7); b.grid((u, v) => { const q = sec(u); return [lerp(-q.hw, q.hw, v) * 0.96, q.y1 - h * 0.38, q.z]; }, 16, 1);
  b.s(stripe, K.WOOD, 0.1); for (const s of [-1, 1]) b.tube(Array.from({ length: 13 }, (_, i) => { const q = sec(i / 12); return [s * q.hw, q.y1, q.z]; }), 0.035, 4);
}

const wakeMat = () => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...U, k: { value: 1 }, uLit: { value: new THREE.Color(1, 1, 1) } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `varying vec2 u;uniform float uTime,k;uniform vec3 uLit;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){float d=1.-u.y;float x=abs(u.x-.5)*2.;float arm=smoothstep(.16,.0,abs(x-(.12+d*.82)))*(1.-d);float mid=smoothstep(.3,.0,x)*smoothstep(1.,.1,d)*.6;float f=n(vec2(u.x*26.,u.y*34.+uTime*3.))*.7+.3;float a=(arm*.85+mid*f)*f*k*smoothstep(0.,.08,d);gl_FragColor=vec4(uLit,a*.62);}` });

export function buildBoats(W, T) {
  const r = mulberry(31), P = T.P, B = { list: [], fishers: [] };
  const mk = (build, o) => {
    const b = new Builder(6000); build(b);
    const g = new THREE.Group(), m = cityMesh(b, { moving: true, reflect: true }); g.add(m); W.scene.add(g);
    const wake = new THREE.Mesh(new THREE.PlaneGeometry(o.ww || 3, o.wl || 7).rotateX(-Math.PI / 2), wakeMat()); wake.position.set(0, 0.05, -(o.wl || 7) / 2 + (o.L || 4) * 0.42); wake.rotation.y = Math.PI; wake.renderOrder = 3; g.add(wake);
    const boat = { g, wake, v: 0, s: 0, ph: r() * 9, x: 0, z: 0, ...o }; B.list.push(boat); W.pick(m, 'boat:' + (o.id || 'boat')); m.userData.boat = boat; return boat;
  };
  const crew = (boat, look, anim, x, y, z, ry, o = {}) => P.add(look, anim, x, y, z, ry, { parent: boat.g, ...o });

  // --- two dragon boats racing round the lower river ---------------------------------
  const course = Path.rounded([[-19, 34], [15, 33], [16, 66], [-16, 67]], 12, true, 14);
  [['#1f7a5a', '#e0a93c', 0], ['#c8261a', '#f0d060', 2.4]].forEach(([c, c2, off], bi) => {
    const L = 9.6, d = mk((b) => {
      hull(b, { L, w: 0.92, h: 0.36, sheer: 0.35, color: c, stripe: c2, pow: 5 });
      for (let i = 0; i < 14; i++) { b.s(i % 2 ? c2 : '#f2ece0', K.PLAIN); for (const s of [-1, 1]) b.box(0.03, 0.16, 0.22, s * 0.45, 0.1, -3.4 + i * 0.52, ''); }
      // dragon head
      b.s(c, K.GLAZE); b.tube([[0, 0.5, L / 2 - 0.5], [0, 0.95, L / 2 + 0.05], [0, 1.25, L / 2 + 0.3], [0, 1.28, L / 2 + 0.65]], (t) => 0.2 - t * 0.03, 7); b.s(c2, K.GOLD); b.box(0.22, 0.07, 0.42, 0, 1.12, L / 2 + 0.82, ''); b.box(0.24, 0.1, 0.5, 0, 1.27, L / 2 + 0.8, ''); b.s('#f6f1e6'); for (const s of [-1, 1]) { b.sphere(0.07, 6, s * 0.13, 1.42, L / 2 + 0.55); b.s(c2, K.GOLD); b.tube([[s * 0.1, 1.42, L / 2 + 0.4], [s * 0.2, 1.7, L / 2 + 0.2], [s * 0.3, 1.78, L / 2 - 0.05]], 0.035, 4); b.s('#f6f1e6'); } b.s('#1a1614'); for (const s of [-1, 1]) b.sphere(0.035, 5, s * 0.17, 1.44, L / 2 + 0.6);
      b.s('#e2553c', K.FABRIC); for (let i = 0; i < 6; i++) b.sphere(0.13, 5, 0, 0.75 + i * 0.12, L / 2 - 0.3 + i * 0.06, 0.8);
      b.s(c, K.GLAZE); b.tube([[0, 0.5, -L / 2 + 0.4], [0, 1.0, -L / 2], [0.05, 1.5, -L / 2 - 0.05], [0, 1.7, -L / 2 + 0.35]], (t) => 0.15 * (1 - t * 0.7), 6);
      b.s('#c8261a', K.WOOD); b.cyl(0.24, 0.24, 0.34, 10, 0, 0.42, 3.5); b.s('#efe3c8', K.FABRIC); b.disc(0.23, 10, 0, 0.77, 3.5, 1); b.s('#d8402c', K.FABRIC); b.quad([0, 0.8, -3.7], [0, 0.9, -4.7], [0, 1.6, -4.6], [0, 1.7, -3.7]); b.quad([0, 0.9, -4.7], [0, 0.8, -3.7], [0, 1.7, -3.7], [0, 1.6, -4.6]);
    }, { id: 'dragon', L, ww: 4.4, wl: 11, path: course.offset(bi ? 1.9 : -1.9), name: bi ? 'Red dragon boat' : 'Green dragon boat', vmax: 3.5, race: bi });
    d.s = off;
    const shirt = bi ? '#f0d060' : '#f2ece0', ph = 0;
    for (let i = 0; i < 8; i++) for (const s of [-1, 1]) crew(d, 'rower', A.ROW, s * 0.22, 0.36, 2.35 - i * 0.68, 0, { speed: 5.6, phase: ph, shirt, pants: c, name: 'Dragon boat paddler', s: 0.95, out: false });
    crew(d, 'drummer', A.DRUM, 0, 0.32, 3.98, Math.PI, { speed: 5.6, phase: 0, shirt: c, pants: c2, name: 'Dragon boat drummer', out: false }); crew(d, 'capman', A.SWEEP, 0, 0.42, -3.9, 0, { speed: 1, shirt, name: 'Steersman', out: false });
  });

  // --- boats that need the bridge to open ---------------------------------------------
  const pass = Path.rounded([[12, -37], [13.2, -14], [13.6, 0], [13, 14], [6, 25], [-12, 27.5], [-21, 20], [-14, 11.5], [6, 13], [13.6, 9], [13.6, 0], [11.5, -14], [-6, -26], [-6, -38], [4, -41]], 5, true, 8);
  // Waiting marks on both sides, and the stretch after each one where a boat is committed to the gap
  const holds = [], runs = [];
  { const h = {}; let pz = null, px = 0; for (let s = 0; s < pass.len; s += 0.25) { pass.at(s, h); if (pz != null && ((pz < -20 && h.z >= -20 && h.x > 6) || (px < 1.5 && h.x >= 1.5 && h.z > 9 && h.z < 18))) holds.push(s); pz = h.z; px = h.x; }
    for (const a of holds) { pass.at(a, h); const side = Math.sign(h.z); let k = 0; while (k < pass.len) { k += 0.25; pass.at(a + k, h); if (h.z * side < -9.5) break; } runs.push([a, k]); } }
  const inside = (b) => runs.some(([a, k]) => { const d = (b.s - a + pass.len) % pass.len; return d > 0 && d < k; });
  const tour = mk((b) => {
    hull(b, { L: 8.2, w: 2.1, h: 0.55, sheer: 0.4, color: '#7a2018', stripe: '#d9a441' });
    b.s('#8a5a38', K.WOOD); b.box(1.7, 0.08, 5.4, 0, 0.42, -0.2, '');
    for (let i = 0; i < 4; i++) for (const s of [-1, 1]) column(b, s * 0.72, -2.3 + i * 1.45, 0.45, 1.5, 0.05); for (const s of [-1, 1]) rail(b, s * 0.8, -2.6, s * 0.8, 2.3, 0.48, 0.42);
    b.push(); b.rot(0, Math.PI / 2, 0); roof(b, { w: 4.9, d: 1.7, y: 1.95, h: 0.75, over: 0.32, lift: 0.28, led: true, color: '#b98a35', x: 0.15, ridge: 0.2, nu: 8 }); b.pop();
    for (let i = 0; i < 6; i++) for (const s of [-1, 1]) lantern(b, s * 0.92, 1.68, -2.4 + i * 0.95, 0.12); b.s('#7a4a2e', K.WOOD); for (let i = 0; i < 4; i++) b.box(0.9, 0.05, 0.3, 0, 0.72, -1.9 + i * 1.1, '');
  }, { id: 'tour', L: 8.2, ww: 5, wl: 11, path: pass, holds, vmax: 1.9, name: 'Painted pleasure boat' }); tour.s = 8;
  for (let i = 0; i < 8; i++) crew(tour, r.pick(['man', 'woman', 'photo', 'girl', 'elder']), i % 3 ? A.SIT : A.PHOTO, (i % 2 ? 0.34 : -0.34), i % 3 ? 0.55 : 0.46, -1.9 + Math.floor(i / 2) * 1.1, i % 2 ? Math.PI / 2 : -Math.PI / 2, { name: 'Sightseer', out: false });
  crew(tour, 'capman', A.IDLE, 0, 0.5, 2.75, 0, { shirt: '#2f3f52', name: 'Boatman', out: false });

  const barge = mk((b) => {
    hull(b, { L: 11, w: 2.7, h: 0.6, sheer: 0.35, color: '#3a5560', stripe: '#c9b89a', pow: 6, y0: -0.4 });
    for (let i = 0; i < 3; i++) { b.s('#cdb588', K.EARTH); b.grid((u, v) => { const x = (u - 0.5) * 2.2, z = (v - 0.5) * 2.2, d = Math.max(0, 1 - Math.hypot(x, z) / 1.12); return [x, 0.4 + d * 0.95, 2.9 - i * 2.05 + z]; }, 8, 8, { flip: true }); }
    b.s('#e8e2d2', K.PLASTER, 0.2); b.box(1.7, 1.25, 1.7, 0, 0.4, -3.6); b.s('#e6e0d2', K.WINDOW, 0.7); b.quad([-0.7, 0.95, -2.74], [0.7, 0.95, -2.74], [0.7, 1.5, -2.74], [-0.7, 1.5, -2.74], [[0, 0], [2, 0], [2, 1], [0, 1]]); b.s('#2f6b8c'); b.box(1.95, 0.1, 2.0, 0, 1.65, -3.6, ''); b.s('#c8371f'); b.box(0.02, 0.4, 0.6, 0, 2.05, -4.2, ''); b.s('#5a5f60'); b.cyl(0.03, 0.03, 0.8, 4, 0, 1.7, -3.9); b.s('#ffcf90', K.LAMP); b.sphere(0.08, 6, 0, 2.55, -3.9);
    b.s('#1c1a19'); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { b.push(); b.m.multiply(new THREE.Matrix4().makeTranslation(s * 1.36, 0.35, -3.5 + i * 1.5)); b.rot(0, 0, Math.PI / 2); b.cyl(0.18, 0.18, 0.1, 9, 0, -0.05, 0, 'yY'); b.pop(); }
  }, { id: 'barge', L: 11, ww: 6, wl: 13, path: pass, holds, vmax: 1.3, name: 'Sand barge' }); barge.s = pass.len * 0.52;
  crew(barge, 'capman', A.IDLE, 0.6, 0.42, 4.4, 0, { name: 'Bargeman', out: false }); crew(barge, 'farmer', A.SIT, -0.9, 0.5, -2.3, 1, { name: 'Bargeman', out: false });

  // --- fishing sampans ------------------------------------------------------------------
  [[-14, -24, 0.6], [26, -26, 2.2], [46, 24, 1.1], [40, 66, 4.1], [-21, 48, 2.8], [44, -9.5, 0.2]].forEach(([x, z, ry], i) => {
    const s = mk((b) => { hull(b, { L: 4.2, w: 0.95, h: 0.32, sheer: 0.42, color: '#6b4a30', stripe: '#8a6242' }); if (i % 2 === 0) { b.s('#b98f55', K.FABRIC); for (const f of [true, false]) b.grid((u, v) => { const a = Math.PI * u; return [Math.cos(a) * 0.42, 0.36 + Math.sin(a) * 0.55, -1.0 + v * 1.25]; }, 10, 1, { flip: f }); } b.s('#c69a55', K.FABRIC); b.cyl(0.13, 0.18, 0.2, 8, 0.1, 0.24, 1.0); b.s('#ffb54a', K.LAMP); b.sphere(0.08, 6, 0, 0.75, -1.75); b.s('#4a3020'); b.cyl(0.02, 0.02, 0.55, 4, 0, 0.25, -1.75); }, { id: 'sampan', L: 4.2, x, z, ry, still: true, name: 'Fishing sampan' });
    s.wake.visible = false; const net = i % 2 === 1;
    s.fisher = crew(s, net ? 'farmer' : 'angler', net ? A.NET : A.FISH, 0, net ? 0.28 : 0.34, net ? 1.35 : 0.9, net ? 0 : Math.PI / 2, { speed: 1, phase: 0, name: net ? 'Casting the net' : 'River fisherman', out: false });
    if (net) { const nm = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 1, 0.5, 18, 1, true), new THREE.MeshStandardMaterial({ color: '#cfe0d8', wireframe: true, transparent: true, opacity: 0.55 })); s.g.add(nm); s.net = nm; }
    if (i % 3 === 0) crew(s, 'farmer', A.SIT, 0, 0.36, -0.2, 0, { name: 'Fisherman', out: false });
  });
  // --- tugs that nudge the pontoon rafts --------------------------------------------------
  B.tugs = [2, 3].map((ri, i) => { const t = mk((b) => { hull(b, { L: 2.8, w: 1.2, h: 0.4, sheer: 0.3, color: '#b3331f', stripe: '#f0ece2' }); b.s('#f0ece2', K.PLASTER, 0.4); b.box(0.7, 0.62, 0.8, 0, 0.32, -0.2); b.s('#23323a', K.GLAZE); b.box(0.62, 0.24, 0.82, 0, 0.6, -0.2, ''); b.s('#2f6b8c'); b.box(0.86, 0.07, 1.0, 0, 0.94, -0.2, ''); b.s('#ffcf90', K.LAMP); b.sphere(0.07, 6, 0, 1.12, -0.2); }, { id: 'tug', L: 2.8, still: true, ri, side: i ? 1 : -1, name: 'Bridge tug' }); crew(t, 'capman', A.IDLE, 0, 0.36, 0.7, 0, { shirt: '#e57a3c', name: 'Bridge keeper', out: false }); return t; });

  // --- floating lotus lanterns --------------------------------------------------------------
  const LN = 150, lb = new Builder(800); lb.s('#ffb0a0', K.LANTERN); for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; lb.push(); lb.rot(0, a, 0); lb.grid((u, v) => [(u - 0.5) * 0.24 * Math.sin((v * 0.85 + 0.15) * Math.PI) * 1.3, 0.04 + v * v * 0.22, 0.05 + v * 0.2], 2, 3, { flip: true }); lb.grid((u, v) => [(u - 0.5) * 0.24 * Math.sin((v * 0.85 + 0.15) * Math.PI) * 1.3, 0.04 + v * v * 0.22, 0.05 + v * 0.2], 2, 3); lb.pop(); } lb.s('#ffd890', K.LAMP); lb.sphere(0.06, 6, 0, 0.12, 0, 1.4); lb.s('#4f7f4b'); lb.disc(0.22, 9, 0, 0.03, 0, 1);
  const lm = new THREE.InstancedMesh(lb.geometry(), patch(new THREE.MeshStandardMaterial({ roughness: 0.8, side: THREE.DoubleSide }), { key: 'lotuslamp', vertPars: 'attribute vec4 aCol; attribute vec2 aKR; varying vec3 vC; varying float k0;', vert: 'vC=pow(aCol.rgb,vec3(2.2)); k0=aKR.x;', fragPars: 'varying vec3 vC; varying float k0;', color: 'diffuseColor.rgb=vC;', emissive: 'totalEmissiveRadiance+=vC*(k0>19.?6.:k0>7.?1.7:0.)*(.25+uNight);' }), LN);
  lm.frustumCulled = false; lm.layers.enable(1); W.scene.add(lm); lm.count = LN;
  B.lamps = Array.from({ length: LN }, () => ({ on: false, x: 0, z: 0, k: 0, ph: r() * 9, v: r.range(0.5, 0.85) })); B.releasing = 0;
  B.release = () => { B.releasing = 11; };

  const q = {}, q2 = {}, M = new THREE.Matrix4(), Qn = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), p3 = new THREE.Vector3(), s3 = new THREE.Vector3();
  B.update = (t, dt, S) => {
    const open = W.bridge.isOpen() && !W.bridge.closing;
    // one vessel at a time through the gap
    const busy = [tour, barge].find(inside);
    B.inGap = !!busy;
    for (const b of B.list) {
      if (b.path) {
        let want = b.vmax;
        if (b.race != null) { const o = B.list[1 - b.race]; let d = (o.s / o.path.len - b.s / b.path.len) * b.path.len; if (d > b.path.len / 2) d -= b.path.len; if (d < -b.path.len / 2) d += b.path.len; want *= 1 + clamp(d * 0.05, -0.18, 0.22) + 0.1 * Math.sin(t * 0.21 + b.race * 2.6); want *= 0.92 + 0.12 * Math.max(0, Math.sin(t * 5.6)); }
        if (b.holds) { for (const h of b.holds) { let d = h - b.s; if (d < 0) d += b.path.len; if (d < 7 && (!open || (busy && busy !== b))) want = Math.min(want, Math.max(0, d - b.L * 0.3) * 0.5); } const o = b === tour ? barge : tour; let g = o.s - b.s; if (g < 0) g += b.path.len; if (g < 13) want = Math.min(want, Math.max(0, g - 11) * 0.6); }
        b.v += (want - b.v) * Math.min(1, dt * 0.8); b.s = (b.s + b.v * dt) % b.path.len; const l = b.L * 0.3; b.path.at(b.s + l, q); b.path.at(b.s - l + b.path.len, q2); b.x = (q.x + q2.x) / 2; b.z = (q.z + q2.z) / 2; b.ry = Math.atan2(q.x - q2.x, q.z - q2.z); b.wake.material.uniforms.k.value = clamp(b.v / 2.4);
      }
      if (b.id === 'tug') { const ra = W.bridge.rafts[b.ri === 2 ? 1 : 4], act = W.bridge.open > 0.01 && W.bridge.open < 0.99, tx = act ? ra.g.position.x : b.side < 0 ? -9.5 : 38.5, tz = act ? ra.g.position.z + 5.3 : 13.2; b.x = b.x || tx; b.z = b.z || tz; const dx = tx - b.x, dz = tz - b.z, d = Math.hypot(dx, dz), sp = Math.min(d * 1.6, 5); if (d > 0.05) { b.x += (dx / d) * sp * dt; b.z += (dz / d) * sp * dt; } b.ry = lerp(b.ry ?? Math.PI, act ? Math.PI : Math.PI * (1 + 0.12 * b.side), Math.min(1, dt * 2)); b.wake.visible = act; }
      b.g.position.set(b.x, Math.sin(t * 1.15 + b.ph) * 0.05 + 0.02, b.z); b.g.rotation.set(Math.sin(t * 0.9 + b.ph) * 0.018 + (b.race != null ? Math.sin(t * 5.6) * 0.008 : 0), b.ry + (b.still && b.id !== 'tug' ? Math.sin(t * 0.13 + b.ph) * 0.18 : 0), Math.sin(t * 1.02 + b.ph * 2) * 0.03); b.g.updateMatrixWorld(true);
      b.wake.material.uniforms.uLit.value.copy(S.lit);
      if (b.net) { const g = Math.sin(t * 0.45), k = smooth(0.15, 0.95, g), f = smooth(-0.1, 0.2, Math.cos(t * 0.45) * (g > 0 ? 1 : 0)); b.net.visible = g > 0.12; b.net.position.set(0, 1.0 + k * 0.25 - (Math.cos(t * 0.45) < 0 ? (1 - k) * 1.0 : 0), 2.0 + k * 1.3); b.net.scale.set(0.2 + k * 1.2, 1 - k * 0.4, 0.2 + k * 1.2); }
    }
    for (const h of P.all) if (h.parent && h.parent.isGroup) P.place(h);
    // lanterns
    if (B.releasing > 0) { B.releasing -= dt; for (const l of B.lamps) if (!l.on && Math.random() < dt * 1.6) { l.on = true; l.k = 0; const u = Math.random(); if (u < 0.55) { l.x = shoreW(18) + 3.6 + Math.random() * 2.5; l.z = [-22, 18, 40][Math.floor(Math.random() * 3)] + (Math.random() - 0.5) * 5; } else { l.z = 4 + Math.random() * 5; l.x = lerp(-24, 58, Math.random()); } } }
    let any = false;
    B.lamps.forEach((l, i) => {
      if (l.on) { any = true; l.k = Math.min(1, l.k + dt * 0.8); l.z += l.v * dt; l.x += Math.sin(t * 0.3 + l.ph) * 0.14 * dt + (l.x < 0 ? 0.09 : -0.03) * dt; const ix = (l.x - ISLET.x) / (ISLET.rx + 1.5), iz = (l.z - ISLET.z) / (ISLET.rz + 1.5); if (ix * ix + iz * iz < 1) l.x += Math.sign(ix || 1) * dt * 1.1; if (l.z > 76 || !inRiver(l.x, l.z, 0.4)) { l.k -= dt * 2.4; if (l.k <= 0) l.on = false; } }
      const k = l.on ? Math.max(0.001, l.k) : 0.0001; Qn.setFromAxisAngle(up, l.ph + t * 0.1); M.compose(p3.set(l.x, l.on ? 0.03 + Math.sin(t * 1.3 + l.ph) * 0.03 : -9, l.z), Qn, s3.setScalar(k * 1.25)); lm.setMatrixAt(i, M);
    });
    lm.visible = any; lm.instanceMatrix.needsUpdate = true;
  };
  B.tour = tour; B.barge = barge;
  return B;
}
