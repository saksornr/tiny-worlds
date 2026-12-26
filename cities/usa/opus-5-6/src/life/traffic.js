import * as THREE from 'three';
import { Geo, Path, S } from '../core/geo.js';
import { cityMaterial, G } from '../core/materials.js';
import { nodes, edges, LANE, bridgeEdge, I35, LIFT, NODE_R } from '../city/roads.js';
import { H } from '../core/layout.js';
import { C } from '../city/kit.js';
import { clamp, mulberry } from '../core/rng.js';

const r = mulberry(4242);
const TIRE = S(0x1c1d1f, { r: 0.9 }), GLASS = S(0x26323b, { r: 0.12, m: 0.35, ns: 1 }), PAINT = S(0xffffff, { r: 0.32, m: 0.2, tint: 1 });
const HEAD = S(0xf7f3e4, { r: 0.3, g: 0xfff0cc, t: 0.12, ns: 1 }), TAIL = S(0x8f1a16, { r: 0.4, g: 0xff2a1a, t: 0.12, ns: 1 }), DARK = S(0x34383c);

// All vehicles face +z, origin on the road.
function wheels(g, w, zs, R = 0.11) { for (const z of zs) for (const s of [-1, 1]) g.pushM(new THREE.Matrix4().makeRotationZ(Math.PI / 2).setPosition(s * w / 2 + 0.035, R, z)).cyl(0, 0, 0, R, R, 0.07, 9, TIRE).pop(); }
function lights(g, w, y, zf, zb) { for (const s of [-1, 1]) { g.box(s * w * 0.36, y, zf, 0.11, 0.07, 0.03, HEAD); g.box(s * w * 0.38, y, zb, 0.09, 0.07, 0.03, TAIL); } }
const MODELS = {
  sedan: { len: 1.25, n: 30, make(g) { g.box(0, 0.09, 0, 0.56, 0.19, 1.24, PAINT); g.prism([[-0.25, -0.44], [0.25, -0.44], [0.25, 0.28], [-0.25, 0.28]], 0.28, 0.19, GLASS, PAINT, 0.2); wheels(g, 0.5, [-0.38, 0.38]); lights(g, 0.56, 0.16, 0.62, -0.62); } },
  wagon: { len: 1.3, n: 22, make(g) { g.box(0, 0.11, 0, 0.58, 0.21, 1.3, PAINT); g.prism([[-0.26, -0.6], [0.26, -0.6], [0.26, 0.26], [-0.26, 0.26]], 0.32, 0.22, GLASS, PAINT, 0.12); for (const s of [-0.2, 0.2]) g.box(s, 0.55, -0.16, 0.025, 0.025, 0.66, DARK); wheels(g, 0.52, [-0.4, 0.4], 0.12); lights(g, 0.58, 0.2, 0.65, -0.65); } },
  canoe: { len: 1.4, n: 9, make(g) { MODELS.wagon.make(g); const W = S(0xb04a2c, { r: 0.5 }), n = 10; for (let i = 0; i < n; i++) { const f = (k) => { const t = (k / n) * 2 - 1; return [t * 0.85 - 0.14, 0.16 * (1 - t * t), 0.62 + 0.13 * (1 - Math.pow(Math.abs(t), 5))]; }; const [a, w0, h0] = f(i), [b, w1, h1] = f(i + 1); for (const s of [1, -1]) g.quad([s * w0, 0.6, a], [s * w1, 0.6, b], [0, h1 + 0.04, b], [0, h0 + 0.04, a], W); } } },
  pickup: { len: 1.4, n: 14, make(g) { g.box(0, 0.12, 0, 0.6, 0.16, 1.4, PAINT); g.box(0, 0.28, 0.42, 0.58, 0.08, 0.54, PAINT); g.prism([[-0.27, -0.12], [0.27, -0.12], [0.27, 0.28], [-0.27, 0.28]], 0.34, 0.22, GLASS, PAINT, 0.12); for (const s of [-1, 1]) g.box(s * 0.28, 0.28, -0.42, 0.04, 0.11, 0.56, PAINT); g.box(0, 0.28, -0.69, 0.58, 0.11, 0.04, PAINT); g.box(0, 0.285, -0.42, 0.52, 0.02, 0.52, DARK); wheels(g, 0.54, [-0.43, 0.43], 0.13); lights(g, 0.6, 0.2, 0.7, -0.72); } },
  bus: { len: 2.9, n: 5, make(g) { const W = S(0xf1efe8, { r: 0.4 }), B = S(0x1f5fa8, { r: 0.4 }); g.box(0, 0.12, 0, 0.74, 0.28, 2.9, B); g.box(0, 0.4, 0, 0.74, 0.1, 2.9, S(0x3fa06b, { r: 0.4 })); g.box(0, 0.5, 0, 0.7, 0.26, 2.84, S(0x2a3842, { r: 0.12, m: 0.3, g: 0xffe7bd, t: 0.14, ns: 1 })); for (let i = 0; i < 9; i++) g.box(0, 0.5, -1.36 + i * 0.34, 0.73, 0.26, 0.04, W); g.box(0, 0.76, 0, 0.74, 0.1, 2.9, W); g.box(0, 0.86, -0.5, 0.5, 0.08, 0.9, S(0xcfd2d0)); g.box(0, 0.77, 1.46, 0.5, 0.08, 0.02, S(0x1b1b1b, { g: 0xffa530, t: 0.05, ns: 1 })); wheels(g, 0.66, [-0.95, 0.95], 0.14); lights(g, 0.74, 0.2, 1.46, -1.46); } },
  trolley: { len: 2.3, n: 2, make(g) { const R = S(0xa32f2a, { r: 0.45 }), Y = S(0xe9c767), N = S(0x1f4d3c, { r: 0.45 }); g.box(0, 0.12, 0, 0.7, 0.3, 2.3, R); g.box(0, 0.42, 0, 0.72, 0.04, 2.32, Y); g.box(0, 0.46, 0, 0.64, 0.3, 2.1, S(0x2a3842, { r: 0.12, m: 0.3, g: 0xffd79a, t: 0.1, ns: 1 })); for (let i = 0; i < 8; i++) g.box(0, 0.46, -1.02 + i * 0.292, 0.68, 0.3, 0.035, S(0x8a5a30)); g.box(0, 0.76, 0, 0.74, 0.08, 2.4, N); g.box(0, 0.84, 0, 0.42, 0.12, 1.8, R); g.box(0, 0.96, 0, 0.48, 0.03, 1.9, N); g.ball(0, 0.66, 1.18, 0.06, 0.06, 0.04, C.gold, 0); wheels(g, 0.62, [-0.72, 0.72], 0.13); lights(g, 0.7, 0.24, 1.16, -1.16); } },
  plow: { len: 2.1, n: 3, winter: true, make(g) { const O = S(0xe9791f, { r: 0.45 }); g.box(0, 0.16, 0, 0.66, 0.16, 1.9, DARK); g.box(0, 0.3, 0.5, 0.64, 0.24, 0.6, O); g.prism([[-0.3, 0.24], [0.3, 0.24], [0.3, 0.7], [-0.3, 0.7]], 0.54, 0.24, GLASS, O, 0.1); g.prism([[-0.34, -0.95], [0.34, -0.95], [0.34, 0.15], [-0.34, 0.15]], 0.32, 0.42, O, S(0xc9b99a), 0); g.quad([-0.5, 0.03, 0.95], [0.5, 0.03, 1.15], [0.5, 0.36, 1.05], [-0.5, 0.36, 0.85], S(0xf0a030)); g.quad([0.5, 0.03, 1.14], [-0.5, 0.03, 0.94], [-0.5, 0.36, 0.84], [0.5, 0.36, 1.04], S(0xb8761e)); g.box(0, 0.8, 0.46, 0.4, 0.07, 0.08, S(0xffb020, { g: 0xffa000, t: 0.02, ns: 1 })); wheels(g, 0.62, [-0.6, -0.32, 0.58], 0.15); lights(g, 0.62, 0.4, 0.82, -0.98); } },
};
const COLORS = [0x8f2e2a, 0x2f4d6e, 0xd8d6cf, 0x3a3d42, 0x7c8a90, 0x54693f, 0xc79a3c, 0xf0efe9, 0x22364a, 0x9c4a2f, 0x4f7f86, 0xb9bec0];

class Lane {
  constructor(path, y, node, o = {}) { this.path = path; this.len = path.length; this.y = y; this.node = node; this.next = []; this.cars = []; Object.assign(this, o); }
}

export class Traffic {
  constructor(ctx, bridge) {
    this.ctx = ctx; this.bridge = bridge; this.lanes = []; this.time = 0;
    // two lanes per edge, keeping right
    for (const e of edges) {
      const L = e.path.length, trim = (p, a, b) => { const pts = []; const n = Math.max(2, Math.ceil((b - a) / 0.5)); for (let i = 0; i <= n; i++) { const q = p.at(a + ((b - a) * i) / n); pts.push([q.x, q.z]); } return new Path(pts); };
      const ra = e.a.dead ? 1.9 : NODE_R + 0.12, rb = e.b.dead ? 1.9 : NODE_R + 0.12, mid = trim(e.path, ra, L - rb);
      const speed = e.kind === 'skyline' ? 2.0 : e.kind === 'avenue' ? 2.0 : 2.5;
      const f = new Lane(mid.offset(LANE), e.y, e.b, { edge: e, from: e.a, speed }), rev = new Path(mid.pts.slice().reverse()), b = new Lane(rev.offset(LANE), e.y, e.a, { edge: e, from: e.b, speed });
      f.south = b.south = Math.max(e.a.z, e.b.z) > 26; e.fwd = f; e.back = b; this.lanes.push(f, b);
      if (e === bridgeEdge) { f.stopAt = 11.5 - 8 - ra; b.stopAt = 30.4 - 26.5 - rb; f.bridge = b.bridge = true; }
    }
    for (const n of Object.values(nodes)) {
      n.in = this.lanes.filter((l) => l.node === n && l.edge); n.out = this.lanes.filter((l) => l.from === n && l.edge); n.holder = null; n.inside = 0; n.held = 0;
      for (const a of n.in) for (const b of n.out) {
        if (a.edge === b.edge && !n.dead) continue;
        const p = a.path.at(a.len), q = b.path.at(0), y = () => n.y; let pts = [];
        if (n.dead) { const a0 = Math.atan2(p.z - n.z, p.x - n.x), R = 1.32; let a1 = Math.atan2(q.z - n.z, q.x - n.x); while (a1 > a0 - 0.2) a1 -= Math.PI * 2; if (a0 - a1 > Math.PI * 2) a1 += Math.PI * 2; pts.push([p.x, p.z]); for (let i = 0; i <= 18; i++) { const w = a0 + ((a1 - a0) * i) / 18, m = Math.sin((i / 18) * Math.PI); const k = R * (0.55 + 0.45 * Math.min(1, m * 3)) + (1 - Math.min(1, m * 3)) * 0.8; pts.push([n.x + Math.cos(w) * k, n.z + Math.sin(w) * k]); } pts.push([q.x, q.z]); } else {
          const dot = p.dx * q.dx + p.dz * q.dz; let c;
          if (dot > 0.9) c = [(p.x + q.x) / 2, (p.z + q.z) / 2]; else { const den = p.dx * q.dz - p.dz * q.dx, t = ((q.x - p.x) * q.dz - (q.z - p.z) * q.dx) / (den || 1e-6); c = [p.x + p.dx * t, p.z + p.dz * t]; }
          for (let i = 0; i <= 8; i++) { const t = i / 8, u = 1 - t; pts.push([u * u * p.x + 2 * u * t * c[0] + t * t * q.x, u * u * p.z + 2 * u * t * c[1] + t * t * q.z]); }
        }
        const turn = p.dx * q.dz - p.dz * q.dx, w = n.dead ? 1 : Math.abs(turn) < 0.4 ? 3 : 1;
        const cn = new Lane(new Path(pts), y, n, { conn: true, to: b, speed: n.dead ? 1.0 : Math.abs(turn) < 0.4 ? 2.2 : 1.35, w }); a.next.push(cn);
      }
    }
    this.build(ctx);
    bridge.clear = () => { const F = bridgeEdge.fwd, B = bridgeEdge.back; for (const [l, o] of [[F, B], [B, F]]) for (const c of l.cars) if (c.s + c.len / 2 > l.stopAt + 0.2 && c.s - c.len / 2 < l.len - o.stopAt + 0.2) return false; return true; };
  }
  build(ctx) {
    this.cars = []; this.meshes = {};
    const mat = cityMaterial({ key: 'car', snow: 0.35, vpars: 'attribute vec3 aTint;', vpost: 'vColor.rgb *= mix(vec3(1.), aTint, aMat.w);', glowK: 3.2 });
    const free = this.lanes.filter((l) => l.len > 3 && !l.bridge), busy = free.filter((l) => l.edge.kind !== 'skyline' && !(l.edge.a.z < -34 && r() < 0.35));
    const beamG = new THREE.PlaneGeometry(1, 1); beamG.rotateX(-Math.PI / 2); beamG.translate(0, 0, 0.5);
    for (const [k, m] of Object.entries(MODELS)) {
      const g = new Geo(4000); m.make(g); const geo = g.build(), tint = new Float32Array(m.n * 3), c = new THREE.Color();
      for (let i = 0; i < m.n; i++) { c.set(r.pick(COLORS)); tint.set([c.r, c.g, c.b], i * 3); }
      geo.setAttribute('aTint', new THREE.InstancedBufferAttribute(tint, 3));
      const mesh = new THREE.InstancedMesh(geo, mat, m.n); mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false; mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); ctx.scene.add(mesh); mesh.visible = !m.winter; this.meshes[k] = mesh;
      for (let i = 0; i < m.n; i++) {
        const car = { type: k, i, mesh, len: m.len, v: 0, s: 0, f: r.range(0.85, 1.15), hx: 0, hz: 1, winter: m.winter };
        for (let tries = 0; tries < 60; tries++) { const l = r.pick(busy), s = r.range(m.len, l.len); if (l.south && busy.reduce((q, b) => q + (b.south ? b.cars.length : 0), 0) >= 6) continue; if (l.cars.every((o) => Math.abs(o.s - s) > 2.4 + o.len / 2 + m.len / 2)) { car.lane = l; car.s = s; l.cars.push(car); break; } }
        if (car.lane) { this.cars.push(car); if (m.winter) { car.lane.cars.splice(car.lane.cars.indexOf(car), 1); car.parked = true; } }
      }
    }
    // Interstate traffic: in one tunnel, out the other
    this.hwy = []; const kinds = ['sedan', 'wagon', 'pickup', 'canoe'];
    this.hm = {}; for (const k of kinds) { const g = new Geo(3000); MODELS[k].make(g); const geo = g.build(), n = k === 'canoe' ? 3 : 7, tint = new Float32Array(n * 3), c = new THREE.Color(); for (let i = 0; i < n; i++) { c.set(r.pick(COLORS)); tint.set([c.r, c.g, c.b], i * 3); } geo.setAttribute('aTint', new THREE.InstancedBufferAttribute(tint, 3)); const m = new THREE.InstancedMesh(geo, mat, n); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; ctx.scene.add(m); this.hm[k] = m; for (let i = 0; i < n; i++) this.hwy.push({ m, i, side: r.chance(0.5) ? 0 : 1, s: 0 }); }
    for (const side of [0, 1]) { const list = this.hwy.filter((h) => h.side === side), span = 74; list.forEach((h, i) => { h.s = (i / list.length) * span + r() * 1.5; }); }
    this.hp = I35.map((l) => new Path(l.dir > 0 ? l.pts : l.pts.slice().reverse()));
    // signal heads that follow who actually has the right of way
    this.sig = []; const heads = [];
    for (const n of Object.values(nodes)) { if (n.dead || n.in.length < 3 || !/^[01]:/.test(n.id)) continue; for (const l of n.in) { const p = l.path.at(l.len), rx = -p.dz, rz = p.dx; const x = p.x + p.dx * 0.1 + rx * 0.95, z = p.z + p.dz * 0.1 + rz * 0.95, y = n.y + 0.13; ctx.g.furniture.box(x, y, z, 0.05, 1.25, 0.05, C.iron); ctx.g.furniture.beam([x, y + 1.25, z], [x - rx * 0.75, y + 1.32, z - rz * 0.75], 0.035, C.iron); ctx.g.furniture.box(x - rx * 0.62, y + 1.0, z - rz * 0.62, 0.13, 0.34, 0.13, S(0x2c2a22)); heads.push({ n, l, x: x - rx * 0.62 - p.dx * 0.075, y: y + 1.17, z: z - rz * 0.62 - p.dz * 0.075 }); } }
    this.heads = heads; this.lm = new THREE.InstancedMesh(new THREE.SphereGeometry(0.052, 8, 6), new THREE.MeshBasicMaterial(), heads.length * 2); const M = new THREE.Matrix4(); heads.forEach((h, i) => { this.lm.setMatrixAt(i * 2, M.makeTranslation(h.x, h.y + 0.09, h.z)); this.lm.setMatrixAt(i * 2 + 1, M.makeTranslation(h.x, h.y - 0.09, h.z)); this.lm.setColorAt(i * 2, new THREE.Color(1, 0, 0)); this.lm.setColorAt(i * 2 + 1, new THREE.Color(0, 1, 0)); }); this.lm.frustumCulled = false; ctx.scene.add(this.lm);
    // headlight pools on the road
    const N = this.cars.length + this.hwy.length;
    this.beams = new THREE.InstancedMesh(beamG, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uNight: G.uNight }, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
      vertexShader: 'varying vec2 vP; void main(){ vP = vec2(position.x, position.z); gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }',
      fragmentShader: 'varying vec2 vP; uniform float uNight; void main(){ float w = .22 + vP.y * .28; float a = smoothstep(w, 0., abs(vP.x)) * smoothstep(1., .1, vP.y) * smoothstep(0., .08, vP.y); gl_FragColor = vec4(vec3(1., .86, .62) * a * uNight * .2, 1.); }' }), N);
    this.beams.frustumCulled = false; this.beams.renderOrder = 4; this.beams.layers.set(1); ctx.scene.add(this.beams);
  }
  setWinter(on) { this.meshes.plow.visible = on; for (const c of this.cars) if (c.winter) { if (on && c.parked) { if (c.lane.cars.every((o) => Math.abs(o.s - c.s) > 3)) { c.lane.cars.push(c); c.parked = false; } } else if (!on && !c.parked) { const l = c.lane; l.cars.splice(l.cars.indexOf(c), 1); if (c.conn) c.lane.node.inside--; c.parked = true; if (l.conn) c.lane = l.to; } } }
  update(dt, t) {
    this.time = t; const winter = this.meshes.plow.visible;
    // who may enter each intersection
    for (const n of Object.values(nodes)) {
      n.held += dt; if (n.dead) { continue; }
      const wait = n.in.filter((l) => l.cars.length && l.len - Math.max(...l.cars.map((c) => c.s)) < 3.2);
      if (n.inside <= 0) { n.inside = 0; const others = wait.filter((l) => l !== n.holder); if (!n.holder || !wait.includes(n.holder) ? others.length : others.length && n.held > 4.2) { const i = n.in.indexOf(n.holder); let best = others[0]; for (let k = 1; k <= n.in.length; k++) { const l = n.in[(i + k) % n.in.length]; if (others.includes(l)) { best = l; break; } } n.holder = best; n.held = 0; } }
      n.closing = n.held > 4.2 && wait.some((l) => l !== n.holder);
    }
    const blocked = this.bridge.closed; let south = 0; for (const l of this.lanes) if (l.south) south += l.cars.length; this.full = south >= 11; // Park Point is one long cul-de-sac: never send it more cars than it can turn around
    for (const l of this.lanes) this.lane(l, dt, blocked);
    for (const l of this.lanes) for (const c of l.next) this.lane(c, dt, blocked);
    this.pose(dt, winter);
    // signals
    const R1 = [3.2, 0.12, 0.06], R0 = [0.12, 0.01, 0.01], G1 = [0.1, 2.6, 0.7], G0 = [0.01, 0.09, 0.03], a = this.lm.instanceColor.array; this.heads.forEach((h, i) => { const go = h.n.holder === h.l && !h.n.closing; a.set(go ? R0 : R1, i * 6); a.set(go ? G1 : G0, i * 6 + 3); }); this.lm.instanceColor.needsUpdate = true;
  }
  lane(l, dt, blocked) {
    const cs = l.cars; if (!cs.length) return; cs.sort((a, b) => b.s - a.s);
    for (let i = 0; i < cs.length; i++) {
      const c = cs[i]; let gap = 1e9, vmax = l.speed * c.f;
      if (i > 0) gap = cs[i - 1].s - cs[i - 1].len / 2 - c.s - c.len / 2;
      else {
        const rest = l.len - c.s;
        if (l.conn) { const nx = l.to.cars.reduce((m, o) => (!m || o.s < m.s ? o : m), null); if (nx) gap = rest + nx.s - nx.len / 2 - c.len / 2; } else if (rest < 6) {
          if (!c.plan || !l.next.includes(c.plan)) { const W = (n) => (n.to.south && !l.south && (this.full || blocked) ? 0 : n.w * (n.to.cars.length > n.to.len / 1.9 ? 0.05 : 1)), tot = l.next.reduce((s, n) => s + W(n), 0); let k = r() * tot; c.plan = l.next.find((n) => W(n) > 0) || l.next[0]; for (const n of l.next) { k -= W(n); if (k <= 0 && W(n) > 0) { c.plan = n; break; } } }
          const n = l.node, T = c.plan.to, inside = c.plan.cars.reduce((m, o) => m + o.len + 0.6, 0),
            // Never enter a junction without a guaranteed place to stand on the far side, even if the gates drop a second later.
            // The bridge approach is short: one vehicle at the gate, everybody else waits back at the corner.
            tail = T.cars.reduce((m, o) => Math.min(m, o.s - o.len / 2), T.len),
            room = T.bridge ? !c.plan.cars.length && T.cars.every((o) => o.s + o.len / 2 > T.stopAt + 0.25 && o.s - o.len / 2 > c.len / 2 + 0.6) : tail > c.len + 0.7 + inside && c.plan.cars.length < 2, flush = l.bridge && this.bridge.state === 'closing' && this.bridge.timer > 14 && n.inside <= 0, ok = n.dead ? n.inside === 0 : flush || (n.holder === l && !n.closing && room && !l.peds && !(c.plan.to.outPeds > 0));
          if (!ok) { gap = Math.min(gap, rest - c.len / 2 + 0.15); if (T.bridge && !l.south && blocked && r() < dt * 0.12) c.plan = null; /* gives up and turns off */ } else { const q = c.plan.cars.reduce((m, o) => (!m || o.s < m.s ? o : m), null); if (q) gap = rest + q.s - q.len / 2 - c.len / 2; if (rest < 2.5) vmax = Math.min(vmax, c.plan.speed * 1.25); }
        }
      }
      if (l.bridge && blocked && c.s + c.len / 2 < l.stopAt + 0.2) gap = Math.min(gap, l.stopAt - c.s - c.len / 2 + 0.3);
      const want = Math.min(vmax, Math.max(0, gap - 0.42) * 1.7);
      c.v += clamp(want - c.v, -9 * dt, 1.5 * dt); if (c.v < 0) c.v = 0; if (gap < 0.12) c.v = 0;
      c.s += c.v * dt;
      if (c.s >= l.len) { cs.splice(i--, 1); const rest = c.s - l.len; if (l.conn) { l.node.inside--; c.lane = l.to; c.plan = null; } else { l.node.inside++; c.lane = c.plan || l.next[0]; } c.s = rest; c.lane.cars.push(c); }
    }
  }
  pose(dt, winter) {
    const M = new THREE.Matrix4(), X = new THREE.Vector3(), Y = new THREE.Vector3(), Z = new THREE.Vector3(), p = {}, touched = new Set(); let bi = 0;
    const put = (c, mesh, i, x, y0, y1, z, hx, hz, len) => { Z.set(hx * len, y1 - y0, hz * len).normalize(); X.set(hz, 0, -hx).normalize(); Y.crossVectors(Z, X); const y = (y0 + y1) / 2 + LIFT + 0.01; M.makeBasis(X, Y, Z).setPosition(x, y, z); mesh.setMatrixAt(i, M); touched.add(mesh); X.multiplyScalar(2.2); Z.multiplyScalar(3.4); M.makeBasis(X, Y, Z).setPosition(x + hx * len * 0.42, y + 0.02 + (y1 - y0) * 0.4, z + hz * len * 0.42); this.beams.setMatrixAt(bi++, M); };
    for (const c of this.cars) {
      if (c.parked) continue; const l = c.lane; l.path.at(c.s, p);
      const k = Math.min(1, dt * 9); c.hx += (p.dx - c.hx) * k; c.hz += (p.dz - c.hz) * k; const h = Math.hypot(c.hx, c.hz) || 1, hx = c.hx / h, hz = c.hz / h; c.x = p.x; c.z = p.z;
      const e = c.len * 0.36, yf = l.y(p.x + hx * e, p.z + hz * e), yb = l.y(p.x - hx * e, p.z - hz * e); c.y = (yf + yb) / 2;
      put(c, c.mesh, c.i, p.x, yb, yf, p.z, hx, hz, e * 2);
    }
    for (const h of this.hwy) { const P = this.hp[h.side]; h.s = (h.s + dt * (h.side ? 4.7 : 4.5)) % 74; if (h.s > P.length + 1.2) { M.makeScale(0, 0, 0); h.m.setMatrixAt(h.i, M); touched.add(h.m); continue; } P.at(Math.min(h.s, P.length), p); put(h, h.m, h.i, p.x + p.dx * Math.max(0, h.s - P.length), 1, 1, p.z, p.dx, p.dz, 1); }
    this.beams.count = bi; this.beams.instanceMatrix.needsUpdate = true; for (const m of touched) m.instanceMatrix.needsUpdate = true;
  }
}

// ---- Rail -----------------------------------------------------------------------------------
import { zOf } from '../core/layout.js';
import { ORE } from '../city/harbor.js';
export const RAIL_V = 2.45;
export class Rail {
  constructor(ctx) {
    const pts = []; for (let x = -38; x <= 57; x += 0.5) pts.push([x, zOf(x, RAIL_V)]); this.path = new Path(pts);
    const g = ctx.g.roads, RL = S(0x8f8b86, { r: 0.35, m: 0.6 }), y = (x) => (Math.abs(x - 43.6) < 2.2 ? 1.05 : 1.02);
    for (let s = 0; s < this.path.length; s += 0.36) { const p = this.path.at(s); g.push(p.x, y(p.x), p.z, Math.atan2(p.dx, p.dz)); g.box(0, -0.03, 0, 0.92, 0.06, 0.15, C.woodDk); g.pop(); }
    for (let s = 0; s < this.path.length - 1; s += 1) { const a = this.path.at(s, {}), b = this.path.at(s + 1, {}); for (const k of [-0.29, 0.29]) g.beam([a.x - a.dz * k, 1.08, a.z + a.dx * k], [b.x - b.dz * k, 1.08, b.z + b.dx * k], 0.05, RL); if (Math.abs(a.x - 43.6) < 2.4) for (const k of [-0.5, 0.5]) g.beam([a.x - a.dz * k, 0.9, a.z + a.dx * k], [b.x - b.dz * k, 0.9, b.z + b.dx * k], 0.22, S(0x5c4636)); }
    const px = 54; ctx.g.shore.box(px, 1, zOf(px, 3.45), 5, 0.18, 0.7, C.conc); ctx.g.shore.box(px + 1, 1.18, zOf(px, 3.8), 1.6, 0.9, 0.6, S(0x8d4635)); ctx.g.shore.gable(px + 1, 2.08, zOf(px, 3.8), 1.6, 0.45, 0.6, S(0x4d545c), 'x', S(0x8d4635), 0.18); ctx.signs.add('LESTER RIVER', px + 1, 1.92, zOf(px, 3.8) + 0.33, 0, 1.2, 0.18, { bg: '#f3ead2', fg: '#4a2a20' });
    const mat = cityMaterial({ key: 'car2', snow: 0.5, glowK: 2.6 });
    // The scenic: a maroon-and-gold diesel with heavyweight coaches
    const loco = (o) => { const q = new Geo(4000), A = S(o.a, { r: 0.4 }), B = S(o.b, { r: 0.4 }); q.box(0, 0.12, 0, 0.62, 0.14, 2.6, DARK); q.box(0, 0.26, -0.35, 0.5, 0.52, 1.7, A); q.box(0, 0.26, 1.05, 0.44, 0.36, 0.45, A); q.box(0, 0.26, 0.68, 0.62, 0.7, 0.46, A, B); q.box(0, 0.66, 0.68, 0.635, 0.18, 0.36, GLASS); q.box(0, 0.68, 0.7, 0.5, 0.17, 0.47, GLASS); q.box(0, 0.3, -0.35, 0.515, 0.09, 1.71, B); q.box(0, 0.4, 1.06, 0.45, 0.07, 0.46, B); q.cyl(0, 0.78, -0.3, 0.09, 0.07, 0.12, 8, DARK); q.box(0, 0.78, -0.9, 0.34, 0.05, 0.4, DARK); for (const z of [-0.9, -0.62, 0.62, 0.9]) q.box(0, 0.0, z, 0.56, 0.2, 0.2, TIRE); q.box(0, 0.66, 1.29, 0.12, 0.08, 0.03, HEAD); q.box(0, 0.12, 1.36, 0.5, 0.12, 0.12, S(0x9c2f28)); return q.build(); };
    const coach = (a, b) => { const q = new Geo(4000), A = S(a, { r: 0.45 }), B = S(b, { r: 0.45 }); q.box(0, 0.16, 0, 0.62, 0.3, 2.7, A); q.box(0, 0.46, 0, 0.6, 0.24, 2.6, S(0x2a3842, { r: 0.12, m: 0.3, g: 0xffd79a, t: 0.12, ns: 1 })); for (let i = 0; i < 11; i++) q.box(0, 0.46, -1.3 + i * 0.26, 0.62, 0.24, 0.07, A); q.box(0, 0.7, 0, 0.62, 0.08, 2.7, A); q.box(0, 0.44, 0, 0.635, 0.03, 2.71, B); q.box(0, 0.78, 0, 0.56, 0.06, 2.6, S(0x3d4042)); q.box(0, 0.84, 0, 0.3, 0.07, 2.3, S(0x3d4042)); for (const z of [-0.95, -0.7, 0.7, 0.95]) q.box(0, 0.0, z, 0.52, 0.2, 0.2, TIRE); return q.build(); };
    const add = (geo, m = mat) => { const o = new THREE.Mesh(geo, m); o.castShadow = o.receiveShadow = true; ctx.scene.add(o); return o; };
    this.cars = [add(loco({ a: 0x6a1f26, b: 0xe3b23c })), add(coach(0x6a1f26, 0xe3b23c)), add(coach(0x35583f, 0xe3b23c)), add(coach(0x6a1f26, 0xe3b23c))]; this.s = 20; this.dir = 1; this.v = 0; this.stop = 2;
    // The ore train on its trestle
    const ore = () => { const q = new Geo(1500), O = S(0x7a3a2a, { r: 0.8 }); q.prism([[-0.3, -0.52], [0.3, -0.52], [0.3, 0.52], [-0.3, 0.52]], 0.16, 0.48, O, null, 0); q.box(0, 0.5, 0, 0.56, 0.06, 1.0, S(0x5b4138)); q.ball(0, 0.56, 0, 0.24, 0.13, 0.42, S(0x5b4138), 1, null, true); for (const z of [-0.33, 0.33]) q.box(0, 0, z, 0.52, 0.18, 0.24, TIRE); return q.build(); };
    this.ore = [add(loco({ a: 0x2c3a44, b: 0xc9552f }))]; const og = ore(); for (let i = 0; i < 17; i++) this.ore.push(add(og)); this.os = 0; this.ov = 1; this.ow = 0;
  }
  update(dt, t, ev) {
    const L = this.path.length, tail = 9.6;
    if (this.stop > 0) { this.stop -= dt; if (this.stop <= 0) { ev('whistle'); } } else { const end = this.dir > 0 ? L - 1.6 : tail + 1.4, d = Math.abs(end - this.s), vm = Math.min(3.4, 0.25 + d * 0.5); this.v += clamp(vm - this.v, -2 * dt, 0.5 * dt); this.s += this.dir * this.v * dt; if (d < 0.08 || (this.dir > 0 ? this.s > end : this.s < end)) { this.s = end; this.v = 0; this.dir *= -1; this.stop = 9; } }
    this.cars.forEach((m, i) => { const p = this.path.at(this.s - i * 2.86, {}); m.position.set(p.x, 1.12, p.z); m.rotation.y = Math.atan2(p.dx, p.dz); }); this.x = this.cars[0].position.x; this.z = this.cars[0].position.z;
    // ore: creep out, dump, back into the hill
    const span = ORE.z1 - ORE.z0 - 1.6; if (this.ow > 0) this.ow -= dt; else { this.os += this.ov * dt * 1.5; if (this.os > span) { this.os = span; this.ov = -1; this.ow = 16; } if (this.os < -4) { this.os = -4; this.ov = 1; this.ow = 6; } }
    this.dumping = this.ow > 0 && this.ov < 0;
    this.ore.forEach((m, i) => { const z = ORE.z0 + this.os - (i ? 1.92 + (i - 1) * 1.13 : 0); m.position.set(ORE.x, ORE.y + 0.06, z); m.visible = z > ORE.z0 - 0.4; });
  }
}
