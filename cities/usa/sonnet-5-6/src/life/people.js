import * as THREE from 'three';
import { GROUND, creekX } from '../world/layout.js';
import { Path, makeRand } from '../core/util.js';

/*
 * The inhabitants. Every body part is one InstancedMesh, so a hundred people
 * cost about ten draw calls; each frame we pose them limb by limb.
 */
const MAX = 400;
const JACKETS = ['#c8432f', '#2f6f9e', '#d99b25', '#3c7a52', '#6c4c8f', '#1f3b57', '#e06c48', '#2c8c8c', '#8b3a4f', '#e3d5b8'];
const PANTS = ['#2f3c4f', '#4a4038', '#566a7a', '#2b2b2e', '#6e6250'];
const SKINS = ['#f0c7a0', '#d9a577', '#b9825a', '#8a5a3c', '#f5d5b8'];
const HAIRS = ['#2a1d14', '#5a3a22', '#c9a35a', '#8e8e8e', '#b4502e', '#161616'];
const UMBRELLAS = ['#e0453a', '#f4c430', '#2f7fbf', '#f06ba8', '#4aa862', '#ffffff', '#7b52ab'];
const XTRATUF = '#6e4a2b'; // the brown boots every local owns

function part(geo, mat, group, shadows = true) {
  const m = new THREE.InstancedMesh(geo, mat, MAX);
  m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  m.castShadow = shadows;
  m.frustumCulled = false;
  m.count = 0;
  const c = new THREE.Color('#ffffff');
  for (let i = 0; i < MAX; i++) m.setColorAt(i, c);
  group.add(m);
  return m;
}

export class People {
  constructor(ctx, fx) {
    this.group = new THREE.Group();
    this.fx = fx;
    this.list = [];
    this.rand = makeRand(2024);
    this.crossers = [];

    const std = new THREE.MeshStandardMaterial({ roughness: 0.8, flatShading: true });
    const shift = (g, x, y, z) => (g.translate(x, y, z), g);
    this.parts = {
      leg: part(shift(new THREE.BoxGeometry(0.2, 0.52, 0.22), 0, -0.26, 0), std, this.group),
      boot: part(shift(new THREE.BoxGeometry(0.24, 0.26, 0.34), 0, -0.64, 0.05), std, this.group),
      torso: part(shift(new THREE.CylinderGeometry(0.24, 0.32, 0.68, 7), 0, 0.34, 0), std, this.group),
      head: part(new THREE.IcosahedronGeometry(0.24, 1), std, this.group),
      hat: part(new THREE.SphereGeometry(0.265, 8, 4, 0, Math.PI * 2, 0, Math.PI * 0.55), std, this.group),
      arm: part(shift(new THREE.BoxGeometry(0.14, 0.56, 0.15), 0, -0.27, 0), std, this.group),
      hand: part(shift(new THREE.IcosahedronGeometry(0.09, 0), 0, -0.6, 0), std, this.group, false),
      canopy: part(shift(new THREE.ConeGeometry(0.82, 0.34, 8, 1, true), 0, 1.1, 0), new THREE.MeshStandardMaterial({ roughness: 0.6, flatShading: true, side: THREE.DoubleSide }), this.group),
      stick: part(shift(new THREE.BoxGeometry(0.035, 1.2, 0.035), 0, 0.55, 0), std, this.group, false),
      prop: part(new THREE.BoxGeometry(1, 1, 1), std, this.group),
    };
    this.base = new THREE.Matrix4();
    this.tmp = new THREE.Matrix4();
    this.loc = new THREE.Matrix4();
    this.q = new THREE.Quaternion();
    this.e = new THREE.Euler();
    this.v = new THREE.Vector3();
    this.s = new THREE.Vector3();

    this.populate(ctx);
  }

  add(o) {
    if (this.list.length >= MAX / 2) {
      console.warn('town is full');
      return null;
    }
    const r = this.rand;
    const tourist = o.tourist ?? r.chance(0.45);
    const p = {
      x: 0, y: GROUND, z: 0, ry: 0, s: r.range(0.92, 1.08),
      phase: r() * 10, speed: r.range(0.9, 1.45), dir: r.chance(0.5) ? 1 : -1,
      kind: 'stand', tourist,
      jacket: o.jacket ?? r.pick(JACKETS), pants: r.pick(PANTS), skin: r.pick(SKINS),
      hat: tourist ? r.pick(HAIRS) : r.pick([...JACKETS, ...HAIRS]),
      boot: tourist ? r.pick(['#e8e8e8', '#333333', '#7a6a58']) : XTRATUF,
      umbrella: tourist && r.chance(0.8) ? r.pick(UMBRELLAS) : null,
      pose: { lL: 0, lR: 0, aL: 0, aR: 0, sL: 0.08, sR: 0.08, lean: 0, bob: 0, yaw: 0 },
      props: [],
      ...o,
    };
    if (p.child) p.s *= 0.68;
    this.list.push(p);
    return p;
  }

  walker(points, o = {}) {
    const path = new Path(points, o.closed);
    const p = this.add({ kind: 'walk', path, ...o });
    if (p) p.d = o.d ?? this.rand() * path.length;
    return p;
  }

  at(x, y, z, ry, kind, o = {}) {
    return this.add({ x, y, z, ry, kind, ...o });
  }

  populate(ctx) {
    const r = this.rand;
    const line = (x0, z0, x1, z1, y = GROUND + 0.13) => [[x0, y, z0], [x1, y, z1]];
    const many = (n, pts, o = {}) => {
      for (let i = 0; i < n; i++) {
        const jx = r.range(-0.4, 0.4), jz = r.range(-0.4, 0.4);
        this.walker(pts.map(([x, y, z]) => [x + jx, y, z + jz]), { ...o });
      }
    };
    // promenade, shop sidewalks, Mission Street
    many(5, line(-46, 17.2, -12, 17.2, GROUND + 0.16));
    many(4, line(-2, 17.3, 16, 17.3, GROUND + 0.16));
    many(4, line(-46, 9.6, -10, 9.6, GROUND + 0.12));
    many(3, line(-2, 9.8, 10, 9.8, GROUND + 0.12));
    many(3, line(-44, -6.2, -10, -6.2, GROUND + 0.12));
    many(2, line(-2, -6.2, 8, -6.2, GROUND + 0.12));
    // crossing under the arch: cars stop for these
    for (let i = 0; i < 2; i++) {
      const p = this.walker([[-10.2, GROUND + 0.07, 18], [-10.2, GROUND + 0.07, 9.4]], { speed: 1.1 });
      if (p) this.crossers.push(p);
    }
    const c2 = this.walker([[9.6, GROUND + 0.07, 17.5], [9.6, GROUND + 0.07, 9.5]], { speed: 1 });
    if (c2) this.crossers.push(c2);

    // cruise passengers on the pier
    many(9, line(-101, 27.8, -59, 27.8, 2.1), { tourist: true });
    many(3, line(-96, 29.4, -63, 29.4, 2.1), { tourist: true });
    // up and down Creek Street
    for (let i = 0; i < 9; i++) {
      const pts = ctx.creekWalk.map(([x, y, z]) => [x + r.range(-0.5, 0.7), y, z]);
      this.walker(pts, { speed: r.range(0.6, 1) });
    }
    // Stedman Street, totem park, east end, the hill
    many(3, line(17, -1.6, 31, -1.6, GROUND + 0.07));
    many(3, line(41, 3.8, 68, 3.8, GROUND + 0.02), { speed: 1.1 });
    many(2, line(84, 3.6, 104, 3.6, GROUND + 0.02));
    many(2, line(-92, 24.4, -60, 24.4, GROUND + 0.06));
    // hauling fish totes along the harbour
    for (let i = 0; i < 2; i++) {
      this.walker([[21, GROUND, 4.6], [21, GROUND, 9.5], [19, GROUND + 0.16, 16]], { speed: 0.8, carry: '#3b79a8', tourist: false, hat: '#d9a12a' });
    }
    // harbour docks
    this.walker([[28, 0.42, 7], [28, 0.42, 18]], { tourist: false, speed: 0.7 });
    this.walker([[46, 0.42, 18], [46, 0.42, 7]], { tourist: false, speed: 0.6 });
    // the dog walker
    this.walker([[62, GROUND, 4.4], [104, GROUND, 4.4]], { dog: true, speed: 1, tourist: false });

    // people on benches
    const seats = ctx.seats.filter(() => r.chance(0.62));
    for (const s of seats) {
      const c = Math.cos(s.ry), sn = Math.sin(s.ry);
      const off = r.range(-0.45, 0.45);
      this.at(s.x + c * off + sn * 0.05, s.y - 0.12, s.z - sn * off + c * 0.05, s.ry, 'sit');
    }
    for (const s of ctx.sitters) this.at(s.x, s.y, s.z, s.ry, 'audience');

    // fishing off the docks and the bridge
    const fishers = [[29, 0.42, 17.5, Math.PI / 2], [45.2, 0.42, 13.2, -Math.PI / 2], [34.4, GROUND + 0.05, 3, 0],
      [38, GROUND + 0.05, -0.9, Math.PI], [-58, 2.1, 30.4, 0], [91, 0.42, 31, 0], [-88, 2.1, 30.4, 0]];
    for (const [x, y, z, ry] of fishers) this.at(x, y, z, ry, 'fish', { tourist: false, umbrella: null });

    // knots of neighbours talking
    const chats = [[-30, GROUND + 0.16, 18], [-44, GROUND + 0.12, -5], [3.5, GROUND + 0.12, -4.9], [17.5, GROUND, -3], [54, GROUND, 6], [-72, GROUND, 23.8], [13, 12.55, -43.6]];
    for (const [x, y, z] of chats) {
      const n = r.int(2, 4);
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        this.at(x + Math.cos(a) * 0.8, y, z + Math.sin(a) * 0.8, Math.atan2(-Math.cos(a), -Math.sin(a)), 'chat');
      }
    }
    // the fiddler by the arch, and the small crowd she always draws
    this.fiddler = this.at(-14.6, GROUND + 0.16, 17.2, Math.PI * 0.55, 'fiddle', { tourist: false, jacket: '#7b2d5f', umbrella: null });
    [[-12.4, 16.6, -1.8], [-12.2, 17.8, -1.45], [-12.9, 18.9, -1.0], [-13, 16, -2.3]].forEach(([x, z, ry], i) => {
      this.at(x, GROUND + 0.16, z, ry, 'audience', { child: i === 2 });
    });
    // photographers
    this.at(-8, GROUND + 0.16, 17.6, Math.PI + 0.1, 'photo', { tourist: true });
    this.at(-3, GROUND + 0.16, 18.5, Math.PI - 0.15, 'photo', { tourist: true });
    this.at(17.4, GROUND + 0.1, -2.6, 2.6, 'photo', { tourist: true });
    this.at(creekX(-16.5) - 3, 3.3, -16.5, Math.PI / 2, 'photo', { tourist: true });
    // waving at the planes
    this.at(81, 0.42, 30.6, 0.2, 'wave');
    this.at(-78, 2.1, 30.6, 0.1, 'wave', { tourist: true });
    this.at(17, 12.55, -43.2, 0.3, 'wave');
    // kids who love puddles
    for (const [x, z] of [[-19, 18.2], [-17.6, 19], [51, 4.8]]) {
      this.at(x, GROUND + (x < 0 ? 0.16 : 0.02), z, r.range(0, 6), 'jump', { child: true, umbrella: null });
    }
    // the totem carver at work in Whale Park
    this.carver = this.at(23.8, GROUND, -9.3, -2.2, 'carve', { tourist: false, jacket: '#8a5a38', umbrella: null });
    // waiting for the ferry
    for (let i = 0; i < 4; i++) this.at(2.8 + i * 1, 0.9, 21.6 + (i % 2) * 0.7, 0.1 * i, 'stand', { carry: i % 2 ? '#444444' : null });
    // net mender and dock hands
    this.at(52.6, GROUND, 6.4, Math.PI, 'carve', { tourist: false, umbrella: null });
  }

  write(name, i, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
    this.q.setFromEuler(this.e.set(rx, ry, rz));
    this.loc.compose(this.v.set(x, y, z), this.q, this.s.set(sx, sy, sz));
    this.tmp.multiplyMatrices(this.base, this.loc);
    this.parts[name].setMatrixAt(i, this.tmp);
  }

  behave(p, t, dt, env) {
    const q = p.pose;
    const ph = t * 1.0 + p.phase;
    q.lL = q.lR = q.aL = q.aR = q.lean = q.bob = q.yaw = 0;
    q.sL = q.sR = 0.08;
    switch (p.kind) {
      case 'walk': {
        const rainHurry = env.rain > 0.7 ? 1.35 : 1;
        const sp = p.speed * rainHurry;
        p.d += dt * sp * p.dir;
        if (p.path.closed) p.d = (p.d + p.path.length) % p.path.length;
        else if (p.d > p.path.length) { p.d = p.path.length; p.dir = -1; }
        else if (p.d < 0) { p.d = 0; p.dir = 1; }
        p.path.at(p.d, this.v);
        p.x = this.v.x; p.y = this.v.y; p.z = this.v.z;
        p.path.tangent(p.d, this.v);
        const target = Math.atan2(this.v.x * p.dir, this.v.z * p.dir);
        let diff = target - p.ry;
        diff = Math.atan2(Math.sin(diff), Math.cos(diff));
        p.ry += diff * Math.min(1, dt * 8);
        p.gait = (p.gait ?? p.phase) + dt * sp * 5.2 / (p.child ? 0.7 : 1);
        const sw = Math.sin(p.gait) * 0.62;
        q.lL = sw; q.lR = -sw; q.aL = -sw * 0.75; q.aR = sw * 0.75;
        q.bob = Math.abs(Math.cos(p.gait)) * 0.07;
        q.lean = 0.05;
        if (p.carry) { q.aL = q.aR = -1.15; }
        break;
      }
      case 'sit':
        q.lL = q.lR = -1.45; q.aL = q.aR = -0.5; q.bob = -0.1;
        q.yaw = Math.sin(ph * 0.35) * 0.7;
        if (Math.sin(ph * 0.21) > 0.93) q.aR = -1.7; // sip of coffee
        break;
      case 'audience':
        q.yaw = Math.sin(ph * 0.5) * 0.3;
        if (p.y > GROUND + 0.3) { q.lL = q.lR = -1.45; q.bob = -0.1; }
        if (Math.sin(ph * 0.45) > 0.55) { // applause
          const clap = Math.sin(t * 13 + p.phase) * 0.18;
          q.aL = q.aR = -1.25; q.sL = -0.28 + clap; q.sR = -0.28 + clap;
          q.bob += Math.abs(Math.sin(t * 6.5)) * 0.04;
        } else {
          q.bob += Math.sin(ph * 2.4) * 0.025;
        }
        break;
      case 'chat': {
        const talking = Math.sin(ph * 0.7) > 0.35;
        q.aR = talking ? -0.9 + Math.sin(t * 5 + p.phase) * 0.4 : Math.sin(ph) * 0.06;
        q.sR = talking ? 0.35 : 0.08;
        q.yaw = Math.sin(ph * 0.9) * 0.28;
        q.bob = Math.sin(ph * 1.6) * 0.022;
        q.lean = Math.sin(ph * 0.5) * 0.05;
        break;
      }
      case 'fish': {
        const c = (t * 0.11 + p.phase * 0.3) % 1;
        let a = -1.15 + Math.sin(ph * 1.2) * 0.04;
        if (c < 0.07) a = -1.15 - Math.sin((c / 0.07) * Math.PI) * 1.5;     // cast
        else if (c > 0.82) a = -1.5 + Math.sin(t * 16) * 0.22;              // fish on!
        q.aL = q.aR = a; q.sL = q.sR = -0.18;
        p.catch = c > 0.93 ? (c - 0.93) / 0.07 : 0;
        break;
      }
      case 'fiddle':
        q.aL = -1.4; q.sL = -0.4;
        q.aR = -1.15; q.sR = 0.1 + Math.sin(t * 7.5) * 0.3;
        q.lean = Math.sin(t * 1.9) * 0.07;
        q.lR = Math.max(0, Math.sin(t * 6.4)) * -0.25; // tapping foot
        q.yaw = -0.35;
        break;
      case 'photo': {
        const up = Math.sin(ph * 0.42) > -0.2;
        q.aL = q.aR = up ? -1.75 : -0.25; q.sL = q.sR = up ? -0.22 : 0.08;
        q.yaw = up ? 0 : Math.sin(ph) * 0.5;
        const c = (t * 0.17 + p.phase) % 1;
        p.flash = up && c < 0.025;
        if (p.flash && !p.flashed) this.fx.flash(p.x + Math.sin(p.ry) * 0.6, p.y + 1.6, p.z + Math.cos(p.ry) * 0.6);
        p.flashed = p.flash;
        break;
      }
      case 'wave':
        q.aR = -0.1; q.sR = 2.45 + Math.sin(t * 7 + p.phase) * 0.35;
        q.bob = Math.abs(Math.sin(t * 3.5)) * 0.03;
        break;
      case 'jump': {
        const c = (t * 0.75 + p.phase) % 1;
        const h = c < 0.6 ? Math.sin((c / 0.6) * Math.PI) : 0;
        q.bob = h * 0.75;
        q.sL = q.sR = 0.2 + h * 1.5;
        q.lL = -h * 0.5; q.lR = h * 0.3;
        if (c >= 0.6 && p.air) this.fx.splash(p.x, p.y + 0.05, p.z, 0.45, env.rain > 0.1 ? 7 : 3);
        p.air = c < 0.6;
        p.ry += dt * 0.5;
        break;
      }
      case 'carve': {
        const c = Math.abs(Math.sin(t * 3.4 + p.phase));
        q.lean = 0.3; q.aL = -0.9; q.aR = -0.5 - c * 1.3; q.lL = -0.1; q.lR = 0.2;
        break;
      }
      default:
        q.yaw = Math.sin(ph * 0.4) * 0.6;
        q.bob = Math.sin(ph * 1.3) * 0.015;
    }
  }

  update(t, dt, env) {
    const P = this.parts;
    let i = 0, arm = 0, um = 0, prop = 0;
    const col = (this.colorTmp ??= new THREE.Color());
    const addProp = (color, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0) => {
      if (prop >= MAX) return;
      this.write('prop', prop, x, y, z, rx, ry, rz, sx, sy, sz);
      P.prop.setColorAt(prop, col.set(color));
      prop++;
    };
    for (const p of this.list) {
      this.behave(p, t, dt, env);
      const q = p.pose;
      this.q.setFromEuler(this.e.set(0, p.ry, 0));
      this.base.compose(this.v.set(p.x, p.y + (0.77 + q.bob) * p.s, p.z), this.q, this.s.set(p.s, p.s, p.s));
      // hips are the origin of the body frame
      this.write('leg', i * 2, -0.13, 0, 0, q.lL);
      this.write('leg', i * 2 + 1, 0.13, 0, 0, q.lR);
      this.write('boot', i * 2, -0.13, 0, 0, q.lL);
      this.write('boot', i * 2 + 1, 0.13, 0, 0, q.lR);
      this.write('torso', i, 0, -0.04, 0, q.lean);
      const hz = Math.sin(q.lean) * 0.66;
      this.write('head', i, 0, 0.86, hz, 0, q.yaw, 0);
      this.write('hat', i, -Math.sin(q.yaw) * 0.04, 0.9, hz - 0.04, -0.3, q.yaw, 0);
      this.write('arm', arm, -0.33, 0.58, hz * 0.8, q.aL, 0, -q.sL);
      this.write('hand', arm, -0.33, 0.58, hz * 0.8, q.aL, 0, -q.sL);
      arm++;
      this.write('arm', arm, 0.33, 0.58, hz * 0.8, q.aR, 0, q.sR);
      this.write('hand', arm, 0.33, 0.58, hz * 0.8, q.aR, 0, q.sR);
      arm++;

      const umbrellaOpen = p.umbrella && env.rain > 0.15 && (p.kind === 'walk' || p.kind === 'stand' || p.kind === 'chat') && !p.carry;
      if (umbrellaOpen) {
        this.write('canopy', um, 0.3, 0.45, 0.15, 0, 0, 0.1);
        this.write('stick', um, 0.3, 0.3, 0.15, 0, 0, 0.1);
        P.canopy.setColorAt(um, col.set(p.umbrella));
        P.stick.setColorAt(um, col.set('#333333'));
        um++;
      }
      P.leg.setColorAt(i * 2, col.set(p.pants));
      P.leg.setColorAt(i * 2 + 1, col);
      P.boot.setColorAt(i * 2, col.set(p.boot));
      P.boot.setColorAt(i * 2 + 1, col);
      P.torso.setColorAt(i, col.set(p.jacket));
      P.arm.setColorAt(arm - 2, col);
      P.arm.setColorAt(arm - 1, col);
      P.head.setColorAt(i, col.set(p.skin));
      P.hand.setColorAt(arm - 2, col);
      P.hand.setColorAt(arm - 1, col);
      P.hat.setColorAt(i, col.set(p.hat));

      if (p.kind === 'fish') {
        const a = q.aR;
        // rod pivots from the hands
        const hy = 0.58 - Math.cos(a) * 0.55, hz2 = -Math.sin(a) * 0.55;
        const tilt = 0.62 + (a + 1.15) * 0.7;
        const len = 2.2;
        addProp('#3a2a1c', 0, hy + Math.sin(tilt) * len / 2, hz2 + Math.cos(tilt) * len / 2, 0.045, 0.045, len, -tilt);
        const ty = hy + Math.sin(tilt) * len, tz = hz2 + Math.cos(tilt) * len;
        const drop = Math.min(3.2, ty + 0.7);
        addProp('#dfe8ec', 0, ty - drop / 2, tz, 0.012, drop, 0.012);
        if (p.catch > 0) {
          const fy = ty - drop + p.catch * (drop - 0.3);
          addProp('#c9d4d8', 0, fy, tz, 0.14, 0.55, 0.22, 0, 0, Math.sin(t * 20) * 0.5);
        } else {
          addProp('#e0453a', 0, ty - drop, tz, 0.11, 0.11, 0.11);
        }
      } else if (p.kind === 'fiddle') {
        addProp('#a9561f', -0.14, 0.6, 0.4, 0.22, 0.09, 0.46, 0.1, -0.5, 0.25);
        addProp('#1c1c1c', -0.28, 0.66, 0.62, 0.07, 0.05, 0.26, 0.1, -0.5, 0.25);
        addProp('#e8e0c8', 0.05 + Math.sin(t * 7.5) * 0.22, 0.66, 0.46, 0.7, 0.025, 0.025, 0, -0.2, 0.2);
        addProp('#5a3a22', 0.9, -0.68, 0.45, 0.8, 0.14, 0.45, 0, 0.3);
      } else if (p.kind === 'photo') {
        if (q.aR < -1) addProp('#222222', 0, 0.82, 0.55, 0.3, 0.2, 0.12);
      } else if (p.kind === 'carve') {
        addProp('#8a5a38', 0, -0.35, 0.85, 1.9, 0.5, 0.55);
        addProp('#b23a2e', 0.55, -0.08, 0.85, 0.32, 0.04, 0.4);
        addProp('#2e8b83', -0.5, -0.08, 0.85, 0.36, 0.04, 0.4);
        const c = Math.abs(Math.sin(t * 3.4 + p.phase));
        addProp('#6b4a30', 0.3, 0.05 + c * 0.45, 0.62 - c * 0.2, 0.16, 0.16, 0.34);
      }
      if (p.carry) addProp(p.carry, 0, 0.14, 0.52, 0.66, 0.34, 0.42);
      if (p.dog) {
        const wag = Math.sin(t * 9) * 0.5, step = Math.sin((p.gait ?? 0) * 1.6) * 0.5;
        const fur = '#2a2624';
        addProp(fur, 0.8, -0.33, 0.9, 0.34, 0.32, 0.72);
        addProp(fur, 0.8, -0.08, 1.33, 0.3, 0.3, 0.3);
        addProp('#4a3a2c', 0.8, -0.14, 1.54, 0.16, 0.14, 0.18);
        addProp('#c8432f', 0.8, -0.14, 1.17, 0.36, 0.1, 0.08);
        for (const [dx, dz, k] of [[-0.12, 0.62, 1], [0.12, 0.62, -1], [-0.12, 1.18, -1], [0.12, 1.18, 1]]) {
          addProp(fur, 0.8 + dx, -0.6, dz + step * k * 0.14, 0.09, 0.34, 0.09, step * k);
        }
        addProp(fur, 0.8 + wag * 0.2, -0.13, 0.45, 0.08, 0.08, 0.38, 0.6, wag * 0.6);
        addProp('#c8432f', 0.55, -0.02, 0.6, 0.02, 0.02, 1.15, 0.12, 0.45);
      }
      i++;
    }
    P.leg.count = P.boot.count = i * 2;
    P.torso.count = P.head.count = P.hat.count = i;
    P.arm.count = P.hand.count = arm;
    P.canopy.count = P.stick.count = um;
    P.prop.count = prop;
    for (const m of Object.values(P)) {
      m.instanceMatrix.needsUpdate = true;
      m.instanceColor.needsUpdate = true;
    }
  }
}
