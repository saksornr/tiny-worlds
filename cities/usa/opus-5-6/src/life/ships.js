import * as THREE from 'three';
import { Geo, Path, S } from '../core/geo.js';
import { CANAL, LAKE_X } from '../core/layout.js';
import { cityMaterial } from '../core/materials.js';
import { clamp, lerp, smooth } from '../core/rng.js';
import { hullGeo, SHIPS } from './hulls.js';

// One closed track, shaped like a dog bone: a turning basin in the harbor, the
// canal in the middle, a wide swing on the open lake. Three vessels share it.
function bone() {
  const z = CANAL.z, pts = [], R = 13.2, lx = 55.2, lz = 21, hx = -51.5, hz = 32.5;
  const bez = (a, b, c, d, n) => { for (let i = 0; i < n; i++) { const t = i / n, u = 1 - t; pts.push([0, 1].map((k) => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k])); } };
  const arc = (cx, cz, a0, a1, n) => { for (let i = 0; i < n; i++) { const a = lerp(a0, a1, i / n); pts.push([cx + Math.cos(a) * R, cz + Math.sin(a) * R]); } };
  const P = (cx, cz, a) => [cx + Math.cos(a) * R, cz + Math.sin(a) * R], T = (a, k) => [-Math.sin(a) * k, Math.cos(a) * k];
  // outbound, straight through
  for (let x = -20; x < 30; x += 1) pts.push([x, z]);
  const a0 = -2.0, a1 = 2.35, p = P(lx, lz, a0), t = T(a0, 7); bez([30, z], [38, z], [p[0] - t[0], p[1] - t[1]], p, 26); arc(lx, lz, a0, a1, 70);
  const q = P(lx, lz, a1), u = T(a1, 8); bez(q, [q[0] + u[0], q[1] + u[1]], [38, z], [30, z], 26);
  for (let x = 30; x > -20; x -= 1) pts.push([x, z]);
  const b0 = -1.25, b1 = -Math.PI * 2 + 0.72, e = P(hx, hz, b0), f = T(b0, -8); bez([-20, z], [-29, z], [e[0] - f[0], e[1] - f[1]], e, 26); arc(hx, hz, b0, b1, 74);
  const m = P(hx, hz, b1), v = T(b1, -10); bez(m, [m[0] + v[0], m[1] + v[1]], [-32, z], [-20, z], 28);
  return new Path(pts, true);
}

export class Fleet {
  constructor(ctx, bridge, water) {
    this.path = bone(); this.bridge = bridge; this.water = water; this.events = () => {};
    const p = this.path, near = (x, z, from, to) => { let b = 1e9, bs = 0; for (let s = from; s < to; s += 0.5) { const q = p.at(s), d = Math.hypot(q.x - x, q.z - z); if (d < b) { b = d; bs = s; } } return bs; };
    const L = p.length;
    this.sOutIn = 0; // x = -20 outbound
    this.sOutOut = 50;
    this.sLake = near(68.4, 21, 50, L);
    this.sInIn = near(30, 19, this.sLake, L); this.sInOut = near(-20, 19, this.sInIn, this.sInIn + 60);
    this.sHarb = near(-64.7, 32.5, this.sInOut, L);
    this.ships = ['classic', 'thousand', 'saltie'].map((kind, i) => {
      const o = SHIPS[kind], g = new Geo(30000); hullGeo(g, kind);
      const m = new THREE.Mesh(g.build(), cityMaterial({ key: 'ship', snow: 0.75 })); m.castShadow = m.receiveShadow = true; ctx.scene.add(m);
      const s = { kind, o, mesh: m, v: 0, heading: 0, roll: 0, wait: 0, granted: false, saluted: false, idx: i, max: kind === 'thousand' ? 1.75 : 1.95 };
      ctx.signsLate(s, m); return s;
    });
    const [a, b, c] = this.ships;
    a.s = this.sHarb + 40; a.v = 1.8;                        // already lining up on the canal as the lid comes off
    b.s = this.sLake; b.wait = 40; c.s = this.sHarb - 6; c.wait = 95;
    for (const s of this.ships) { const q = p.at(s.s); s.heading = Math.atan2(q.dz, q.dx); }
    this.canalUser = null;
    this.update(0.001, 0);
  }
  zone(s) { return s > this.sInOut || s < this.sOutIn + 0.01 ? 'harbor' : s < this.sOutOut ? 'out' : s < this.sInIn ? 'lake' : 'in'; }
  /** Distance still to run before the next canal entrance. */
  toGate(sh) { const L = this.path.length, t = this.zone(sh.s) === 'lake' ? this.sInIn : L; return t - sh.s; }
  callNext() {
    const w = this.ships.filter((s) => s !== this.canalUser && !s.granted).sort((a, b) => this.toGate(a) - this.toGate(b))[0];
    if (w) { w.wait = 0; w.rush = true; } return w;
  }
  update(dt, t) {
    const p = this.path, L = p.length, { bridge } = this;
    let wantBridge = false;
    for (const sh of this.ships) {
      const half = sh.o.L / 2; let vmax = sh.max * (sh.rush && !sh.granted ? 1.7 : 1);
      const zone = this.zone(sh.s), gate = this.toGate(sh) - half - 7.5;
      // anchor points at the far side of each basin
      const anchor = zone === 'lake' ? this.sLake : zone === 'harbor' ? this.sHarb : null;
      if (anchor !== null) { const d = anchor - sh.s; if (d > -0.4 && sh.wait > 0) { vmax = Math.min(vmax, Math.max(0, d) * 0.22); if (d < 0.5) sh.wait -= dt; } }
      // ask for the canal
      if (zone === 'lake' || zone === 'harbor') {
        if (!sh.granted && sh.wait <= 0 && gate < 20) {
          const dest = zone === 'lake' ? 'harbor' : 'lake', n = this.ships.filter((o) => o !== sh && this.zone(o.s) === dest).length;
          if (!this.canalUser && n < 2) { this.canalUser = sh; sh.granted = true; sh.saluted = false; sh.dir = zone === 'lake' ? 'in' : 'out'; }
        }
        if (!sh.granted) vmax = Math.min(vmax, Math.max(0, gate) * 0.25);
        else if (gate < 17 && !sh.saluted) { sh.saluted = true; this.events('salute', sh); }
      }
      if (sh === this.canalUser) {
        const inb = sh.dir === 'in', bs = inb ? this.sInIn + (30 - LAKE_X) : 14, S0 = !inb && zone === 'harbor' ? sh.s - L : sh.s;
        const d = bs - S0, passed = d < -(half + 1.8);           // stern clear of the span
        if (!passed && sh.saluted) wantBridge = true;
        if (!bridge.up && d > half) vmax = Math.min(vmax, Math.max(0, d - half - 3.2) * 0.22);
        const clear = inb ? zone === 'harbor' && sh.s > this.sInOut + half + 2 : zone === 'lake' && sh.s > this.sOutOut + half + 2;
        if (clear && sh.saluted) { this.canalUser = null; sh.granted = false; sh.saluted = false; sh.rush = false; sh.wait = 45 + Math.random() * 45; this.events('clear', sh); }
      }
      // keep station behind the vessel ahead
      for (const o of this.ships) if (o !== sh) { const d = ((o.s - sh.s) % L + L) % L, gap = d - half - o.o.L / 2 - 1.6; if (d < 60) vmax = Math.min(vmax, Math.max(0, gap) * 0.3); }
      sh.v += clamp(vmax - sh.v, -0.55 * dt, 0.32 * dt);
      sh.s = (sh.s + sh.v * dt) % L;
      const q = p.at(sh.s), f = p.at(sh.s + half * 0.55, {}), b = p.at(sh.s - half * 0.55, {});
      const hd = Math.atan2(f.z - b.z, f.x - b.x); let dh = hd - sh.heading; dh = Math.atan2(Math.sin(dh), Math.cos(dh)); sh.heading += dh * Math.min(1, dt * 1.2 + (dt < 0.01 ? 1 : 0));
      sh.x = q.x; sh.z = q.z;
      const lake = smooth(10, 40, q.x); sh.mesh.position.set(q.x, Math.sin(t * 0.7 + sh.idx) * 0.035 * lake, q.z);
      sh.mesh.rotation.set(Math.sin(t * 0.6 + sh.idx * 2) * 0.012 * lake + dh * 0.04, -sh.heading, Math.sin(t * 0.45 + sh.idx) * 0.006 * lake, 'YXZ');
      const w = this.water.wakes[sh.idx]; w.set(q.x, q.z, Math.cos(sh.heading), Math.sin(sh.heading)); this.water.wakeInfo[sh.idx].set(half, sh.o.B / 2, clamp(sh.v / 1.6), 9);
    }
    bridge.want = wantBridge;
  }
  /** Text for the marine-traffic board. */
  status(sh) {
    const z = this.zone(sh.s);
    if (sh === this.canalUser) {
      if (z === 'in' || z === 'out') return ['In the canal', 'go'];
      return z === 'lake' ? (sh.dir === 'in' ? ['Inbound for the bridge', 'go'] : ['Clearing the piers', 'go']) : sh.dir === 'out' ? ['Outbound for the bridge', 'go'] : ['Entering the harbor', 'go'];
    }
    const an = z === 'lake' ? this.sLake : this.sHarb;
    if (sh.wait > 0) return [z === 'lake' ? (sh.v < 0.05 ? 'At anchor, open lake' : 'Out on the lake') : sh.v < 0.05 ? 'At berth, harbor' : 'Turning in the harbor', 'idle'];
    return [z === 'lake' ? 'Waiting to come in' : 'Waiting to head out', 'wait'];
  }
}
