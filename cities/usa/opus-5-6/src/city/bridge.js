import * as THREE from 'three';
import { Geo, S } from '../core/geo.js';
import { cityMaterial, G } from '../core/materials.js';
import { LAKE_X } from '../core/layout.js';
import { C, win, BULB } from './kit.js';
import { clamp, smooth } from '../core/rng.js';

const ST = S(0xc9d1d4, { r: 0.42, m: 0.45 }), ST2 = S(0xaeb8bd, { r: 0.45, m: 0.45 }), DECK = S(0x5a5e63, { r: 0.75, m: 0.2 });
const Z0 = 13.45, Z1 = 24.55, LEG = 1.82, TOP = 14.6, OH = 12.5;
export const LIFT_H = 8.2;

/** The Aerial Lift Bridge: fixed towers, a rising span, honest counterweights. */
export class Bridge {
  constructor(ctx) {
    this.t = 0; this.lift = 0; this.want = false; this.state = 'down'; this.timer = 0; this.clear = () => true;
    this.gate = 0; this.onEvent = () => {};
    this.hold = 0;
    const mat = this.mat = cityMaterial({
      key: 'bridge', snow: 0.6, fpars: 'uniform vec3 uBridge;',
      frag: `totalEmissiveRadiance += diffuseColor.rgb * uBridge * uNight * (.30 + .9 * exp(-abs(vW.y - 13.5) * .32) + .5 * exp(-max(vW.y - 1.5, 0.) * .4)) * step(.05, vMat.y);`,
    });
    const g = new Geo(60000);
    this.fixed(g);
    this.tower = new THREE.Mesh(g.build(), mat); this.tower.castShadow = this.tower.receiveShadow = true;
    const s = new Geo(40000); this.span(s);
    this.spanM = new THREE.Mesh(s.build(), mat); this.spanM.castShadow = this.spanM.receiveShadow = true;
    const w = new Geo(200);
    for (const z of [12.75, 25.25]) { w.box(LAKE_X, 0, z, 2.7, 2.1, 0.72, S(0xb3aea2)); w.box(LAKE_X, 2.1, z, 2.8, 0.1, 0.8, ST2); }
    this.weights = new THREE.Mesh(w.build(), mat); this.weights.castShadow = this.weights.receiveShadow = true;
    const c = new Geo(400);
    for (const x of [-1, 1]) for (const z of [Z0 + 0.12, Z1 - 0.12]) for (const k of [-0.09, 0.09]) c.beam([LAKE_X + x * 1.62 + k, 0, z], [LAKE_X + x * 1.62 + k, 1, z], 0.035, C.iron);
    this.cables = new THREE.Mesh(c.build(), mat);
    // sheaves
    const sh = new Geo(3000);
    for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; sh.beam([0, 0, 0], [0, Math.cos(a) * 0.5, Math.sin(a) * 0.5], 0.07, ST2); }
    for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2, b = ((i + 1) / 18) * Math.PI * 2; sh.beam([0, Math.cos(a) * 0.52, Math.sin(a) * 0.52], [0, Math.cos(b) * 0.52, Math.sin(b) * 0.52], 0.16, ST2, 0.09); }
    const sg = sh.build(); this.sheaves = [];
    for (const x of [-1.62, 1.62]) for (const z of [13.0, 25.0]) { const m = new THREE.Mesh(sg, mat); m.position.set(LAKE_X + x, TOP + 0.35, z); this.sheaves.push(m); }
    // road gates
    this.gates = [];
    const ga = new Geo(300);
    for (let i = 0; i < 7; i++) ga.box(0.17 + i * 0.33, -0.03, 0, 0.33, 0.07, 0.04, S(i % 2 ? 0xf4f0e6 : 0xc62f28, { r: 0.6 }), undefined, true);
    const gg = ga.build();
    for (const [x, z, f] of [[-1.35, 11.75, 0], [1.35, 26.25, Math.PI]]) { const m = new THREE.Mesh(gg, mat); m.position.set(LAKE_X + x, 1.62 + (z > 20 ? 0.2 : 0.1), z); m.rotation.y = f; m.castShadow = true; this.gates.push(m); }
    this.warn = [];
    const wm = new THREE.MeshBasicMaterial({ color: 0xff2a18 });
    for (const [x, z] of [[-1.36, 11.75], [1.36, 11.75], [-1.36, 26.25], [1.36, 26.25]]) for (const k of [-0.09, 0.09]) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), wm.clone()); m.position.set(LAKE_X + x + k, 2.12, z); m.userData.k = k > 0 ? 1 : 0; this.warn.push(m); }
    this.group = new THREE.Group();
    this.group.add(this.tower, this.spanM, this.weights, this.cables, ...this.sheaves, ...this.gates, ...this.warn);
    ctx.scene.add(this.group);
    for (const z of [12.7, 25.3]) { ctx.lamps.pool(LAKE_X, z, 5.5, [150, 190, 255], 0.55); }
    ctx.lamps.pool(LAKE_X, 19, 7, [130, 180, 255], 0.35);
  }

  fixed(g) {
    const legs = [[12.05, 13.45], [24.55, 25.95]];
    for (const [a, b] of legs) {
      const mid = (a + b) / 2;
      for (const sx of [-1, 1]) {
        const X = LAKE_X + sx * LEG;
        g.box(X, -2.5, mid, 0.95, 3.85, 2.1, S(0xb1aa9c)); // footings
        for (const z of [a, b]) { g.beam([X, 1.3, z], [X, TOP, z], 0.2, ST); }
        const n = 9, dy = (TOP - 1.35) / n;
        for (let i = 0; i < n; i++) { const y = 1.35 + i * dy; g.beam([X, y, a], [X, y + dy, b], 0.06, ST2); g.beam([X, y, b], [X, y + dy, a], 0.06, ST2); g.beam([X, y + dy, a], [X, y + dy, b], 0.08, ST); }
      }
      // portal bracing above the roadway
      const n = 6, y0 = 4.5, dy = (TOP - y0) / n;
      for (const z of [a, b]) for (let i = 0; i < n; i++) {
        const y = y0 + i * dy, L = LAKE_X - LEG, R = LAKE_X + LEG;
        g.beam([L, y, z], [R, y, z], 0.1, ST); g.beam([L, y, z], [LAKE_X, y + dy, z], 0.055, ST2); g.beam([R, y, z], [LAKE_X, y + dy, z], 0.055, ST2);
      }
      g.beam([LAKE_X - LEG, TOP, a], [LAKE_X + LEG, TOP, a], 0.14, ST); g.beam([LAKE_X - LEG, TOP, b], [LAKE_X + LEG, TOP, b], 0.14, ST);
      // little pinnacles
      for (const sx of [-1, 1]) for (const z of [a, b]) g.cyl(LAKE_X + sx * LEG, TOP, z, 0.13, 0.0, 0.5, 4, ST, null, false);
      for (const sx of [-1, 1]) { g.box(LAKE_X + sx * LEG, TOP + 0.5, mid, 0.05, 0.6, 0.05, ST); g.ball(LAKE_X + sx * LEG, TOP + 1.14, mid, 0.08, 0.08, 0.08, S(0xff5040, { g: 0xff3322, t: 0.12, ns: 1 }), 0); }
    }
    // the 1905 overhead truss, still up there
    const n = 10, a = 13.45, b = 24.55, dz = (b - a) / n;
    for (const sx of [-1, 1]) {
      const X = LAKE_X + sx * LEG;
      g.beam([X, OH, a], [X, OH, b], 0.16, ST); g.beam([X, TOP, a], [X, TOP, b], 0.16, ST);
      for (let i = 0; i < n; i++) {
        const z = a + i * dz; g.beam([X, OH, z], [X, TOP, z], 0.08, ST);
        if (i < n / 2) g.beam([X, TOP, z], [X, OH, z + dz], 0.065, ST2); else g.beam([X, OH, z], [X, TOP, z + dz], 0.065, ST2);
      }
    }
    for (let i = 0; i <= n; i++) { const z = a + i * dz; for (const y of [OH, TOP]) g.beam([LAKE_X - LEG, y, z], [LAKE_X + LEG, y, z], 0.07, ST); if (i < n) { g.beam([LAKE_X - LEG, TOP, z], [LAKE_X + LEG, TOP, z + dz], 0.045, ST2); g.beam([LAKE_X + LEG, TOP, z], [LAKE_X - LEG, TOP, z + dz], 0.045, ST2); } }
    for (let i = 0; i < 22; i++) for (const sx of [-1, 1]) g.box(LAKE_X + sx * (LEG + 0.1), TOP + 0.05, 13 + i * 0.571, 0.05, 0.05, 0.05, S(0xffffff, { g: 0xbfd8ff, t: 0.1, ns: 1 }));
    for (const [x, z] of [[-1.36, 11.75], [1.36, 11.75], [-1.36, 26.25], [1.36, 26.25]]) { g.box(LAKE_X + x, 1, z, 0.09, 1.25, 0.09, C.iron); g.box(LAKE_X + x, 1.0, z, 0.22, 0.62, 0.22, S(0xd8d4c8)); }
  }

  span(g) {
    const n = 12, a = Z0, b = Z1, dz = (b - a) / n, X = 1.62, hgt = (i) => 1.62 + 0.72 * Math.sin((i / n) * Math.PI);
    g.box(LAKE_X, 1.86, 19, 2.3, 0.18, b - a, DECK, DECK, true);
    for (const k of [-0.05, 0.05]) g.box(LAKE_X + k, 2.04, 19, 0.035, 0.012, b - a, S(0xe0ad2f));
    for (const sx of [-1, 1]) {
      const x = LAKE_X + sx * X;
      g.box(LAKE_X + sx * 1.32, 1.9, 19, 0.42, 0.2, b - a, S(0x9aa0a2, { r: 0.7 }), undefined, true); // sidewalks
      g.beam([x, 1.92, a], [x, 1.92, b], 0.17, ST, 0.22);
      for (let i = 0; i < n; i++) {
        const z = a + i * dz, h0 = 1.92 + hgt(i), h1 = 1.92 + hgt(i + 1);
        g.beam([x, h0, z], [x, h1, z + dz], 0.14, ST);
        g.beam([x, 1.92, z], [x, h0, z], 0.075, ST);
        if (i < n / 2) g.beam([x, h0, z], [x, 1.92, z + dz], 0.06, ST2); else g.beam([x, 1.92, z], [x, h1, z + dz], 0.06, ST2);
        g.beam([x - sx * 0.12, 2.42, z], [x - sx * 0.12, 2.42, z + dz], 0.035, ST2); // handrail
      }
      g.beam([x, 1.92, b], [x, 1.92 + hgt(n), b], 0.09, ST);
    }
    for (let i = 0; i <= n; i++) { const z = a + i * dz, y = 1.92 + hgt(i); g.beam([LAKE_X - X, y, z], [LAKE_X + X, y, z], 0.07, ST); g.beam([LAKE_X - X, 1.84, z], [LAKE_X + X, 1.84, z], 0.1, ST2); if (i < n) g.beam([LAKE_X - X, y, z], [LAKE_X + X, 1.92 + hgt(i + 1), z + dz], 0.04, ST2); }
    // operators' house, dead centre on top of the span
    const y = 1.92 + hgt(6);
    g.box(LAKE_X, y, 19, 2.6, 0.08, 1.7, ST2, ST2, true); g.box(LAKE_X, y + 0.08, 19, 1.7, 0.78, 1.25, S(0xd9d6cb), C.steel);
    for (const [ux, uz, ox, oz, l] of [[1, 0, -0.85, 0.625, 1.7], [-1, 0, 0.85, -0.625, 1.7], [0, -1, 0.85, 0.625, 1.25], [0, 1, -0.85, -0.625, 1.25]]) {
      const k = Math.round(l / 0.42), s = l / k; for (let i = 0; i < k; i++) { const p = (i + 0.12) * s, q = (i + 0.88) * s, nx = -uz * 0.015, nz = ux * 0.015, P = (t, Y) => [LAKE_X + ox + ux * t + nx, Y, 19 + oz + uz * t + nz]; g.quad(P(p, y + 0.34), P(q, y + 0.34), P(q, y + 0.72), P(p, y + 0.72), S(0x2d3d48, { r: 0.12, m: 0.03, g: 0xffd79a, t: 0.12, ns: 1 })); }
    }
    g.hip(LAKE_X, y + 0.86, 19, 1.7, 0.3, 1.25, S(0x6d8288, { r: 0.5, m: 0.3 }), 0.8, 0.3, 0.14); g.box(LAKE_X + 0.4, y + 1.1, 19, 0.03, 0.9, 0.03, ST);
    for (let i = 0; i < 9; i++) for (const sx of [-1, 1]) g.box(LAKE_X + sx * 1.74, 1.78, a + 0.8 + i * 1.19, 0.06, 0.06, 0.06, S(0xffffff, { g: 0xcfe2ff, t: 0.1, ns: 1 }));
  }

  request(sec = 0) { this.want = true; this.hold = Math.max(this.hold, sec); }
  get up() { return this.lift > 0.97; }
  get closed() { return this.state !== 'down'; }
  update(dt, t) {
    this.hold = Math.max(0, this.hold - dt);
    const want = this.want || this.hold > 0;
    switch (this.state) {
      case 'down': if (want) { this.state = 'closing'; this.timer = 0; this.onEvent('bell'); } break;
      case 'closing': this.timer += dt; this.gate = clamp(this.gate + dt / 1.4); if (this.gate >= 1 && this.timer > 1.8 && this.clear()) { this.state = 'raising'; this.onEvent('raise'); } break;
      case 'raising': this.t = clamp(this.t + dt / 7.5); if (this.t >= 1) this.state = 'up'; break;
      case 'up': if (!want) { this.state = 'lowering'; this.onEvent('lower'); } break;
      case 'lowering': if (want) { this.state = 'raising'; break; } this.t = clamp(this.t - dt / 7.5); if (this.t <= 0) { this.state = 'opening'; } break;
      case 'opening': this.gate = clamp(this.gate - dt / 1.2); if (this.gate <= 0) { this.state = 'down'; this.onEvent('open'); } break;
    }
    this.lift = smooth(0, 1, this.t);
    const y = this.lift * LIFT_H;
    this.spanM.position.y = y; this.weights.position.y = 10.0 - y * 0.92;
    this.cables.position.y = 2 + y + 1.6; this.cables.scale.y = Math.max(0.01, TOP + 0.6 - (3.6 + y));
    this.sheaves.forEach((m) => { m.rotation.x = y * 1.9; });
    this.gates[0].rotation.z = (1 - this.gate) * 1.45; this.gates[1].rotation.z = (1 - this.gate) * 1.45;
    const on = this.closed; this.warn.forEach((m) => { const k = on && Math.floor(t * 2.4) % 2 === m.userData.k; m.material.color.setRGB(k ? 5 : 0.16, k ? 0.35 : 0.02, k ? 0.2 : 0.02); });
  }
}
