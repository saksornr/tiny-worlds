import * as THREE from 'three';
import { kit, hull } from './kit.js';
import { canvasTexture, SERIF, SANS } from '../core/textures.js';
import { GROUND } from '../world/layout.js';
import { FRONT_Z, MISSION_Z, STEDMAN_Z } from '../world/town.js';
import { roundedLoop, Path, makeRand, clamp, damp } from '../core/util.js';

const rand = makeRand(777);

function label(text, w, h, { bg = 'rgba(0,0,0,0)', fg = '#111', font = SERIF } = {}) {
  const tex = canvasTexture(512, Math.round((512 * h) / w), (g, cw, ch) => {
    g.fillStyle = bg;
    g.fillRect(0, 0, cw, ch);
    g.fillStyle = fg;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    let px = ch * 0.72;
    g.font = `700 ${px}px ${font}`;
    const tw = g.measureText(text).width;
    if (tw > cw * 0.94) px *= (cw * 0.94) / tw;
    g.font = `700 ${px}px ${font}`;
    g.fillText(text, cw / 2, ch / 2);
  });
  return new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: 0.3, roughness: 0.6 })
  );
}
function sides(group, text, w, h, x, y, z, opts) {
  for (const s of [1, -1]) {
    const m = label(text, w, h, opts);
    m.position.set(x * s, y, z);
    m.rotation.y = (s * Math.PI) / 2;
    group.add(m);
  }
}

/* ---------------- road vehicles ---------------- */
function wheels(b, hx, zf, zr, r = 0.34) {
  for (const x of [-hx, hx]) {
    for (const z of [zf, zr]) {
      b.cyl(x, r - 0.14, z, r, r, 0.28, '#1b1b1d', 10, 0, 0, Math.PI / 2);
      b.cube(x + Math.sign(x) * 0.16, r, z, 0.06, r * 0.8, r * 0.8, '#c9cdd1', 0, Math.PI / 4);
    }
  }
}
function lights(l, hx, y, front, back) {
  for (const x of [-hx, hx]) {
    l.extra = 0.02;
    l.cube(x, y, front, 0.24, 0.16, 0.08, '#fff6d0');
    l.extra = 0.3;
    l.cube(x, y, back, 0.22, 0.14, 0.08, '#e63a2a');
  }
}

function sedan(color) {
  return kit((b, g, l) => {
    b.box(0, 0.32, 0, 1.6, 0.55, 3.2, color);
    b.box(0, 0.87, -0.18, 1.5, 0.12, 1.7, color);
    g.box(0, 0.87, -0.18, 1.46, 0.55, 1.62, '#2d4356');
    b.box(0, 1.42, -0.25, 1.48, 0.1, 1.4, color);
    b.box(0, 0.3, 1.62, 1.62, 0.2, 0.12, '#9aa1a6');
    b.box(0, 0.3, -1.62, 1.62, 0.2, 0.12, '#9aa1a6');
    wheels(b, 0.8, 1.05, -1.05);
    lights(l, 0.55, 0.64, 1.62, -1.62);
  });
}
function pickup(color) {
  return kit((b, g, l) => {
    b.box(0, 0.4, 0, 1.7, 0.55, 3.8, color);
    b.box(0, 0.95, 0.55, 1.62, 0.12, 1.5, color);
    g.box(0, 0.95, 0.55, 1.58, 0.65, 1.35, '#2d4356');
    b.box(0, 1.6, 0.5, 1.66, 0.12, 1.4, color);
    b.box(-0.8, 0.95, -1.05, 0.12, 0.35, 1.65, color);
    b.box(0.8, 0.95, -1.05, 0.12, 0.35, 1.65, color);
    b.box(0, 0.95, -1.85, 1.7, 0.35, 0.12, color);
    // a bed full of fish totes and a dog-eared skiff motor
    b.box(-0.35, 0.95, -0.8, 0.65, 0.4, 0.8, '#3b79a8');
    b.box(0.38, 0.95, -1.25, 0.65, 0.4, 0.7, '#dcdcd4');
    b.ball(-0.35, 1.38, -0.8, 0.28, '#c8d2d8', 0, 0.45);
    wheels(b, 0.86, 1.25, -1.25, 0.42);
    lights(l, 0.6, 0.72, 1.92, -1.92);
  });
}
function bus() {
  const g0 = kit((b, g, l) => {
    b.box(0, 0.45, 0, 2.1, 1.0, 6, '#1f6f78');
    b.box(0, 1.45, 0, 2.06, 0.12, 5.9, '#f3eee0');
    for (let i = 0; i < 6; i++) {
      g.extra = i % 2 ? 0.3 : 0.6;
      g.box(0, 1.57, -2.4 + i * 0.95, 2.04, 0.78, 0.8, '#2d4356');
      b.box(0, 1.57, -1.925 + i * 0.95, 2.06, 0.78, 0.14, '#f3eee0');
    }
    g.extra = 0.5;
    g.box(0, 1.25, 2.96, 1.9, 1.05, 0.12, '#2d4356');
    b.box(0, 2.35, 0, 2.12, 0.28, 6.05, '#f3eee0');
    b.box(0, 2.63, -1.2, 1.2, 0.18, 1.5, '#9fb0b6');
    b.box(0, 2.63, 1.4, 0.9, 0.1, 0.9, '#c8cfd2');
    for (const x of [-0.85, 0.85]) b.box(x, 2.63, 0.1, 0.07, 0.14, 4.6, '#1f6f78');
    wheels(b, 1.04, 2.0, -2.0, 0.5);
    lights(l, 0.75, 0.75, 3.02, -3.02);
  });
  sides(g0, 'KETCHIKAN TRANSIT', 4.6, 0.55, 1.07, 0.95, 0, { fg: '#fdf6e0', font: SANS });
  return g0;
}
function seafoodTruck() {
  const g0 = kit((b, g, l) => {
    b.box(0, 0.45, -0.6, 2.0, 1.9, 3.4, '#f1f3f2');
    b.box(0, 2.35, -0.6, 1.8, 0.35, 1.2, '#aab4b8');
    b.box(0, 0.45, 1.85, 1.9, 0.85, 1.4, '#c8432f');
    g.box(0, 1.3, 1.75, 1.82, 0.65, 1.1, '#2d4356');
    b.box(0, 1.95, 1.7, 1.9, 0.12, 1.2, '#c8432f');
    wheels(b, 0.98, 1.75, -1.6, 0.46);
    lights(l, 0.7, 0.75, 2.57, -2.33);
  });
  sides(g0, 'WILD SALMON CO.', 3.1, 0.6, 1.02, 1.5, -0.6, { fg: '#9c2f20' });
  return g0;
}
function horseTrolley() {
  const group = kit((b, g, l) => {
    // wagon
    b.box(0, 0.55, -1.4, 1.9, 0.2, 3.6, '#7a2f2a');
    for (const x of [-0.9, 0.9]) for (const z of [-3.05, -1.4, 0.25]) b.box(x, 0.75, z, 0.1, 1.65, 0.1, '#e8c468');
    b.box(-0.92, 0.75, -1.4, 0.08, 0.45, 3.5, '#2f5d50');
    b.box(0.92, 0.75, -1.4, 0.08, 0.45, 3.5, '#2f5d50');
    b.box(0, 2.4, -1.4, 2.2, 0.14, 3.9, '#f3eee0');
    b.box(0, 2.54, -1.4, 1.7, 0.14, 3.4, '#7a2f2a');
    // riders
    for (const [x, z, c] of [[-0.45, -2.4, '#2f6f9e'], [0.45, -2.4, '#d99b25'], [-0.45, -1.4, '#3c7a52'], [0.45, -0.5, '#c8432f'], [0, 0.1, '#1f3b57']]) {
      b.box(x, 0.75, z, 0.42, 0.65, 0.3, c);
      b.ball(x, 1.6, z, 0.2, '#e8bd95', 1);
      b.ball(x, 1.75, z, 0.19, '#4a3428', 0, 0.6);
    }
    for (const z of [-2.6, -0.3]) for (const x of [-1.05, 1.05]) {
      b.cyl(x, 0.45, z, 0.55, 0.55, 0.12, '#3b2a1c', 12, 0, 0, Math.PI / 2);
      b.cube(x, 0.51, z, 0.16, 0.95, 0.09, '#e8c468');
      b.cube(x, 0.51, z, 0.16, 0.09, 0.95, '#e8c468');
    }
    // shafts
    for (const x of [-0.55, 0.55]) b.beam([x, 0.8, 0.4], [x, 1.05, 2.6], 0.09, '#3b2a1c');
    l.extra = 0.02;
    l.ball(-0.9, 2.0, 0.35, 0.16, '#ffe2a0');
    l.ball(0.9, 2.0, 0.35, 0.16, '#ffe2a0');
  });
  // the draught horse, legs on pivots so it can plod
  const horse = kit((b) => {
    b.box(0, 1.0, 0, 0.75, 0.8, 1.6, '#8a5530');
    b.beam([0, 1.65, 0.65], [0, 2.35, 1.15], 0.42, '#8a5530', 0.5);
    b.box(0, 2.15, 1.3, 0.36, 0.42, 0.72, '#8a5530');
    b.box(0, 2.13, 1.66, 0.3, 0.3, 0.16, '#d8c3a5');
    b.cone(-0.12, 2.55, 1.05, 0.09, 0.25, '#5a3418', 5);
    b.cone(0.12, 2.55, 1.05, 0.09, 0.25, '#5a3418', 5);
    b.beam([0, 2.55, 0.98], [0, 1.75, 0.5], 0.16, '#2b1a0e', 0.3);
    b.beam([0, 1.7, -0.8], [0, 0.9, -1.15], 0.18, '#2b1a0e');
    b.box(0, 1.4, 0.55, 0.8, 0.1, 0.12, '#c8432f');
  });
  const legs = [];
  for (const [x, z] of [[-0.25, 0.6], [0.25, 0.6], [-0.25, -0.6], [0.25, -0.6]]) {
    const leg = kit((b) => {
      b.box(0, -0.95, 0, 0.2, 0.95, 0.22, '#8a5530');
      b.box(0, -1.05, 0.02, 0.24, 0.18, 0.28, '#e8ddc8');
    });
    leg.position.set(x, 1.05, z);
    horse.add(leg);
    legs.push(leg);
  }
  horse.position.z = 2.4;
  group.add(horse);
  group.userData.legs = legs;
  return group;
}

/** Offset a loop to the right-hand lane of travel. */
function lane(path, off) {
  const pts = [];
  const t = new THREE.Vector3();
  const n = Math.ceil(path.length / 0.7);
  for (let i = 0; i < n; i++) {
    const s = (i / n) * path.length;
    const p = path.at(s);
    path.tangent(s, t, 0.8);
    pts.push(new THREE.Vector3(p.x - t.z * off, p.y, p.z + t.x * off));
  }
  return new Path(pts, true);
}

export class Traffic {
  constructor(people) {
    this.group = new THREE.Group();
    this.people = people;
    this.cars = [];
    const Y = GROUND + 0.07;
    const F = FRONT_Z, M = MISSION_Z;
    const downtown = lane(roundedLoop([[-50, F], [-6, F], [-6, M], [-50, M]], 3.2, Y), 1.15);
    const arch = lane(roundedLoop([[-50, F], [14, F], [14, M], [-50, M]], 3.2, Y), -1.15);
    const tunnel = roundedLoop([[-54.5, F], [-98, F], [-98, 22.8], [-54.5, 22.8]], 3.6, Y);
    const east = roundedLoop([[18, STEDMAN_Z + 1.15], [103, STEDMAN_Z + 1.15], [103, STEDMAN_Z - 1.15], [18, STEDMAN_Z - 1.15]], 1.1, Y);

    const add = (obj, path, speed, frac, name) => {
      this.group.add(obj);
      const c = { obj, path, speed, s: path.length * frac, v: speed, wait: 0, pos: new THREE.Vector3(), tan: new THREE.Vector3(), name };
      this.cars.push(c);
      return c;
    };
    add(seafoodTruck(), downtown, 5.2, 0.05, 'truck');
    add(sedan('#d9a441'), downtown, 6, 0.55, 'sedan');
    add(horseTrolley(), arch, 2.3, 0.3, 'trolley');
    add(pickup('#2f5d8c'), arch, 6.2, 0.82, 'pickup');
    add(pickup('#8a3b30'), tunnel, 6.5, 0.12, 'pickup');
    add(bus(), tunnel, 5.5, 0.55, 'bus');
    add(sedan('#5f8a5a'), tunnel, 7, 0.8, 'sedan');
    add(sedan('#c8432f'), east, 6, 0.1, 'sedan');
    add(pickup('#e8e4d8'), east, 5.6, 0.45, 'pickup');
    add(sedan('#4a7fa8'), east, 6.3, 0.75, 'sedan');
  }

  update(t, dt) {
    for (const c of this.cars) {
      c.path.at(c.s, c.pos);
      c.path.tangent(c.s, c.tan, 1.4);
    }
    for (const c of this.cars) {
      let block = 1;
      const check = (x, z, reach, halfWidth) => {
        const dx = x - c.pos.x, dz = z - c.pos.z;
        const ahead = dx * c.tan.x + dz * c.tan.z;
        const side = Math.abs(dx * c.tan.z - dz * c.tan.x);
        if (ahead > 0.3 && ahead < reach && side < halfWidth) block = Math.min(block, clamp((ahead - reach * 0.55) / (reach * 0.45)));
      };
      for (const o of this.cars) {
        if (o === c || o.tan.dot(c.tan) < 0.25) continue;
        check(o.pos.x, o.pos.z, c.name === 'bus' || o.name === 'bus' ? 9 : 7.5, 1.7);
      }
      for (const p of this.people.crossers) check(p.x, p.z, 6, 1.6);
      // never stay gridlocked
      c.wait = block < 0.15 ? c.wait + dt : Math.max(0, c.wait - dt * 2);
      if (c.wait > 7) block = 0.6;
      // ease off for corners
      const next = c.path.tangent(c.s + 3.5, this._n ?? (this._n = new THREE.Vector3()), 1);
      const corner = 0.45 + 0.55 * clamp((next.dot(c.tan) - 0.2) / 0.8);
      c.v = damp(c.v, c.speed * corner * block, block < 1 ? 5 : 1.6, dt);
      c.s = (c.s + c.v * dt) % c.path.length;
      c.obj.position.copy(c.pos);
      c.obj.position.y += Math.sin(c.s * 2.4) * 0.012;
      c.obj.rotation.y = Math.atan2(c.tan.x, c.tan.z);
      const legs = c.obj.userData.legs;
      if (legs) {
        const k = Math.min(1, c.v / c.speed) * 0.55;
        legs.forEach((leg, i) => (leg.rotation.x = Math.sin(c.s * 3.2 + [0, Math.PI, Math.PI, 0][i]) * k));
      }
    }
  }
}

/* ---------------- aircraft ---------------- */
function floatplane(body, stripe, tail) {
  const group = kit((b, g, l) => {
    b.box(0, 0.95, 0.2, 1.15, 1.2, 3.0, body);
    b.box(0, 1.1, 2.15, 0.95, 0.85, 0.95, stripe);
    b.box(0, 1.25, 2.72, 0.65, 0.6, 0.25, '#4b4f54');
    // tail boom
    b.beam([0, 1.65, -1.2], [0, 1.75, -3.5], 0.8, body, 0.8);
    b.beam([0, 1.3, -1.2], [0, 1.65, -3.4], 0.35, body);
    b.box(0, 1.8, -3.5, 0.14, 1.35, 0.9, tail);
    b.box(0, 1.85, -3.35, 3.1, 0.1, 0.75, body);
    g.extra = 0.2;
    g.box(0, 1.75, 0.95, 1.18, 0.45, 1.25, '#2d4356');
    g.box(0, 1.75, -0.35, 1.18, 0.38, 0.6, '#2d4356');
    // the high wing
    b.box(0, 2.18, 0.55, 9.2, 0.14, 1.45, body);
    b.box(-4.2, 2.19, 0.55, 0.85, 0.15, 1.47, stripe);
    b.box(4.2, 2.19, 0.55, 0.85, 0.15, 1.47, stripe);
    b.box(0, 1.35, 0.3, 1.18, 0.16, 3.1, stripe);
    for (const s of [-1, 1]) {
      b.beam([s * 0.55, 0.98, 0.6], [s * 2.7, 2.2, 0.55], 0.09, '#d5d8da');
      b.beam([s * 0.45, 1.0, 1.2], [s * 1.25, 0.25, 1.3], 0.1, '#8d9396');
      b.beam([s * 0.45, 1.0, -0.6], [s * 1.25, 0.25, -0.7], 0.1, '#8d9396');
      b.box(s * 1.28, -0.12, 0.25, 0.52, 0.42, 4.0, '#d5d8da');
      b.tri([s * 1.02, 0.3, 2.25], [s * 1.54, 0.3, 2.25], [s * 1.28, 0.15, 2.95], '#d5d8da');
      b.tri([s * 1.02, -0.12, 2.25], [s * 1.28, 0.15, 2.95], [s * 1.02, 0.3, 2.25], '#aab0b3');
      b.tri([s * 1.54, 0.3, 2.25], [s * 1.28, 0.15, 2.95], [s * 1.54, -0.12, 2.25], '#aab0b3');
      b.box(s * 1.28, -0.16, 0.25, 0.54, 0.08, 4.02, stripe);
    }
    l.extra = 0.01;
    l.ball(-4.6, 2.25, 0.55, 0.13, '#ff4030');
    l.ball(4.6, 2.25, 0.55, 0.13, '#40ff70');
  });
  const prop = new THREE.Group();
  const blade = kit((b) => {
    b.cube(0, 0, 0, 0.18, 2.3, 0.06, '#2a2a2c');
    b.cube(0, 0, 0, 2.3, 0.18, 0.06, '#2a2a2c');
    b.ball(0, 0, 0.08, 0.18, '#c9cdd1', 0);
  }, { cast: false });
  const disc = new THREE.Mesh(
    new THREE.CircleGeometry(1.2, 24),
    new THREE.MeshBasicMaterial({ color: '#dfe6ea', transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false })
  );
  prop.add(blade, disc);
  prop.position.set(0, 1.55, 2.95);
  group.add(prop);
  group.userData = { prop, blade, disc };
  group.scale.setScalar(1.05);
  return group;
}

class Flight {
  constructor(obj, points, dwell, offset) {
    this.obj = obj;
    this.pts = points.map(([x, y, z]) => new THREE.Vector3(x, y, z));
    this.speeds = points.map((p) => p[3]);
    this.curve = new THREE.CatmullRomCurve3(this.pts, true, 'centripetal');
    const n = this.pts.length;
    this.segLen = this.pts.map((_, i) => {
      let len = 0, prev = this.curve.getPoint(i / n);
      for (let k = 1; k <= 8; k++) {
        const p = this.curve.getPoint((i + k / 8) / n);
        len += p.distanceTo(prev);
        prev = p;
      }
      return Math.max(len, 0.1);
    });
    this.u = 0;
    this.dwell = dwell;
    this.wait = offset;
    this.bank = 0;
    this.rpm = 0;
    this.speed = 0;
    this.pos = obj.position;
    this.fwd = new THREE.Vector3(-1, 0, 0);
    this.tmp = new THREE.Vector3();
    this.place(0);
  }
  place(dt) {
    const n = this.pts.length;
    const u = this.u / n;
    this.curve.getPoint(u % 1, this.pos);
    this.curve.getTangent(u % 1, this.fwd);
    const ahead = this.curve.getTangent((u + 0.6 / n) % 1, this.tmp);
    let turn = Math.atan2(ahead.x, ahead.z) - Math.atan2(this.fwd.x, this.fwd.z);
    turn = Math.atan2(Math.sin(turn), Math.cos(turn));
    const airborne = this.pos.y > 1.2;
    this.bank = damp(this.bank, airborne ? clamp(-turn * 0.85, -0.6, 0.6) : 0, 2, dt || 1);
    const flat = this.tmp.copy(this.fwd);
    if (!airborne) flat.y = 0;
    this.obj.lookAt(flat.add(this.pos));
    this.obj.rotateZ(this.bank);
  }
  update(t, dt, fx) {
    const n = this.pts.length;
    const i = Math.floor(this.u) % n, f = this.u % 1;
    if (this.wait > 0) {
      this.wait -= dt;
      this.speed = 0;
    } else {
      const target = this.speeds[i] + (this.speeds[(i + 1) % n] - this.speeds[i]) * f;
      this.speed = damp(this.speed, target, 1.2, dt);
      const before = this.u;
      this.u += (Math.max(this.speed, 0.8) * dt) / this.segLen[i];
      if (this.u >= n) this.u -= n;
      if (this.u < before) { // back at the dock
        this.u = 0;
        this.wait = this.dwell;
      }
    }
    this.place(dt);
    const y = this.pos.y;
    if (this.wait > 0) this.pos.y = Math.sin(t * 1.7 + this.dwell) * 0.05;
    this.rpm = damp(this.rpm, this.wait > 3 ? 0 : 6 + this.speed * 2.4, 1.5, dt);
    const d = this.obj.userData;
    d.prop.rotation.z += this.rpm * dt;
    d.disc.material.opacity = clamp((this.rpm - 8) / 30, 0, 0.3);
    d.blade.visible = this.rpm < 34;
    // spray while the floats are on the water
    if (y < 0.5 && this.speed > 3) {
      const k = Math.min(1, this.speed / 18);
      for (const s of [-1.3, 1.3]) {
        this.tmp.set(s, 0, -1.6).applyQuaternion(this.obj.quaternion).add(this.pos);
        fx.wake(this.tmp.x, this.tmp.z, 0.5 + k, dt * (6 + k * 12));
        if (k > 0.35 && Math.random() < dt * 22 * k) fx.splash(this.tmp.x, 0.1, this.tmp.z, 0.7 * k, 2);
      }
    }
  }
}

export class Aircraft {
  constructor() {
    this.group = new THREE.Group();
    const a = floatplane('#f2f0e8', '#c8432f', '#c8432f');
    const b = floatplane('#f0c23c', '#23456b', '#23456b');
    const parked = floatplane('#e9eef0', '#2f8f8a', '#2f8f8a');
    parked.position.set(72.5, 0, 24);
    parked.rotation.y = -0.15;
    this.parked = parked;
    this.group.add(a, b, parked);
    this.flights = [
      new Flight(a, [
        [77, 0, 34.5, 2], [66, 0, 44, 5], [52, 0, 58, 7], [30, 0, 63, 14], [2, 0, 66, 22],
        [-30, 2.5, 66, 24], [-68, 13, 52, 20], [-92, 27, 18, 18], [-78, 40, -34, 18], [-30, 48, -66, 18],
        [20, 61, -76, 17], [68, 49, -56, 18], [100, 32, -8, 18], [108, 16, 36, 17], [94, 4, 62, 15],
        [70, 0, 65, 11], [58, 0, 56, 6], [72, 0, 40, 3],
      ], 9, 3),
      new Flight(b, [
        [88, 0, 34.5, 2], [86, 0, 46, 5], [72, 0, 58, 7], [44, 0, 68, 15], [16, 0, 72, 22],
        [-14, 3, 72, 22], [-52, 18, 58, 19], [-64, 32, 10, 17], [-40, 36, -36, 17], [6, 43, -48, 16],
        [44, 47, -66, 16], [84, 40, -44, 17], [108, 28, 4, 17], [106, 13, 54, 16], [70, 3, 76, 14],
        [46, 0, 74, 10], [60, 0, 62, 6], [84, 0, 46, 3],
      ], 14, 26),
    ];
  }
  update(t, dt, fx) {
    for (const f of this.flights) f.update(t, dt, fx);
    this.parked.position.y = Math.sin(t * 1.4) * 0.05;
    this.parked.rotation.z = Math.sin(t * 1.1) * 0.015;
  }
}

/* ---------------- vessels ---------------- */
function troller(color, stripe) {
  return kit((b, g, l) => {
    hull(b, 6.4, 2.3, 0.9, color, { y: -0.2, stripe });
    b.box(0, 0.7, 0.55, 1.45, 1.15, 1.9, '#f3eee0');
    g.extra = 0.45;
    g.box(0, 1.28, 1.52, 1.25, 0.4, 0.06, '#2d4356');
    g.box(0, 1.28, 0.55, 1.47, 0.4, 1.2, '#2d4356');
    b.box(0, 1.85, 0.5, 1.65, 0.12, 2.15, stripe);
    b.cyl(0, 0.7, -0.75, 0.07, 0.1, 4.2, '#5a4230', 6);
    // trolling poles
    for (const s of [-1, 1]) {
      b.beam([s * 0.9, 1.0, -0.4], [s * 2.3, 4.9, -1.1], 0.08, '#c9b48d');
      b.beam([0, 4.8, -0.75], [s * 2.3, 4.9, -1.1], 0.02, '#444444');
      b.ball(s * 1.22, 0.45, -1.4, 0.26, '#ef6a2a', 1);
    }
    b.box(0, 0.7, -2.2, 1.3, 0.35, 0.9, '#3b79a8');
    b.cyl(0, 1.95, 0.9, 0.12, 0.12, 0.5, '#333333', 6);
    l.extra = 0.01;
    l.ball(0, 4.95, -0.75, 0.13, '#fff4d0');
  });
}
function skiff(color) {
  return kit((b) => {
    hull(b, 3.4, 1.5, 0.55, color, { y: -0.1, deck: '#8d8a80', stripe: '#f3eee0' });
    b.box(0, 0.45, -0.2, 1.1, 0.14, 0.35, '#a07c58');
    b.box(0, 0.35, -1.75, 0.35, 0.55, 0.35, '#2b2f33');
  });
}
function sailboat(color) {
  return kit((b, g, l) => {
    hull(b, 4.8, 1.8, 0.7, color, { y: -0.15, stripe: '#23456b' });
    b.box(0, 0.55, -0.2, 1.0, 0.45, 1.6, '#f3eee0');
    g.extra = 0.3;
    g.box(0, 0.68, -0.2, 1.02, 0.18, 1.1, '#2d4356');
    b.cyl(0, 0.55, 0.45, 0.05, 0.08, 5.6, '#dcdcd4', 6);
    b.beam([0, 1.55, 0.45], [0, 1.55, -1.9], 0.09, '#dcdcd4');
    b.beam([0, 1.68, 0.3], [0, 1.68, -1.75], 0.22, '#2f5d8c');
    b.beam([0, 6.1, 0.45], [0, 0.65, 2.35], 0.025, '#555555');
    l.extra = 0.0;
    l.ball(0, 6.2, 0.45, 0.09, '#fff4d0');
  });
}

function ferry() {
  const group = kit((b, g, l) => {
    hull(b, 12, 5, 1.3, '#23456b', { y: -0.25, deck: '#8b8f92', stripe: '#f7d25a' });
    b.box(1.6, 1.05, -0.5, 1.4, 2.4, 3.4, '#f1f3f2');
    g.extra = 0.4;
    g.box(1.6, 2.65, -0.5, 1.46, 0.55, 3.0, '#2d4356');
    b.box(1.6, 3.45, -0.5, 1.7, 0.18, 3.8, '#23456b');
    b.cyl(1.6, 3.6, -1.2, 0.3, 0.34, 0.9, '#f7d25a', 8);
    // cars waiting on deck
    for (const [x, z, c] of [[-1.2, 2.2, '#c8432f'], [-1.2, -1.0, '#e8e4d8'], [0, -3.4, '#5f8a5a']]) {
      b.box(x, 1.1, z, 1.3, 0.45, 2.4, c);
      b.box(x, 1.55, z - 0.15, 1.15, 0.45, 1.2, c);
      g.box(x, 1.62, z - 0.15, 1.18, 0.3, 1.0, '#2d4356');
    }
    for (const x of [-2.25, 2.25]) b.box(x, 1.05, 0, 0.14, 0.6, 7.5, '#f1f3f2');
    l.extra = 0.02;
    l.ball(1.6, 3.8, 0.8, 0.18, '#fff4d0');
    l.ball(-2.25, 1.8, 3.6, 0.13, '#ff4030');
    l.ball(2.25, 1.8, 3.6, 0.13, '#40ff70');
  });
  sides(group, 'AIRPORT FERRY', 4.4, 0.6, 2.56, 0.6, 0, { fg: '#fdf6e0', font: SANS });
  return group;
}

function cruiseShip() {
  const group = kit((b, g, l) => {
    hull(b, 46, 9.4, 3.6, '#1d3557', { y: -1, deck: '#cfd3d6', stripe: '#c8432f' });
    b.box(0, -1, 0, 6.2, 1.1, 34, '#8c2f28');
    const decks = [[2.6, 34, 8.2], [4.1, 32, 8], [5.6, 30, 7.6], [7.1, 27, 7], [8.6, 22, 6.4]];
    decks.forEach(([y, len, w], i) => {
      b.box(0, y, -2 - i * 0.6, w, 1.35, len, '#f4f5f2');
      b.box(0, y + 1.35, -2 - i * 0.6, w + 0.5, 0.15, len + 0.5, '#dfe2e4');
      for (let z = -len / 2 + 0.8; z < len / 2 - 0.5; z += 0.95) {
        g.extra = rand.chance(0.75) ? rand.range(0.1, 0.9) : 0;
        g.box(0, y + 0.4, -2 - i * 0.6 + z, w + 0.06, 0.6, 0.6, '#2d4356');
      }
    });
    // bridge
    b.box(0, 10.1, 6.6, 7.2, 1.3, 3, '#f4f5f2');
    g.extra = 0.5;
    g.box(0, 10.45, 8.05, 7.3, 0.6, 0.2, '#14222e');
    // funnel
    b.box(0, 10.1, -9, 3.4, 3.4, 4.4, '#1d3557');
    b.box(0, 12.2, -9, 3.5, 0.7, 4.5, '#e8c468');
    b.box(0, 13.5, -9, 2.6, 0.5, 3.4, '#222222');
    // lifeboats
    for (let z = -15; z <= 9; z += 4.8) {
      for (const s of [-1, 1]) {
        b.ball(s * 4.45, 3.35, z, 0.55, '#ef6a2a', 0, 0.75, 3, 0);
        b.box(s * 4.3, 3.8, z, 0.5, 0.1, 2.6, '#f4f5f2');
      }
    }
    // sun deck: pool, loungers and passengers who refuse to mind the weather
    b.box(0, 10.1, -2.4, 3.8, 0.22, 5.4, '#e8e4d8');
    b.box(0, 10.14, -2.4, 3.2, 0.22, 4.8, '#3fb4c8');
    for (let z = -4.6; z <= 0; z += 1.5) {
      for (const s of [-1, 1]) {
        b.box(s * 2.55, 10.1, z, 0.9, 0.2, 0.55, ['#e0453a', '#f4c430', '#2f7fbf'][Math.round(z + 5) % 3]);
        if (rand.chance(0.6)) {
          b.box(s * 2.55, 10.3, z, 0.7, 0.18, 0.3, rand.pick(['#f4c430', '#7b52ab', '#4aa862']));
          b.ball(s * 2.55 + s * 0.42, 10.45, z, 0.17, '#e8bd95', 1);
        }
      }
    }
    for (const z of [-12.6, -14]) b.dome(0, 10.1, z, 0.9, '#f8f8f4', 1);
    b.box(0, 11.4, 6.6, 7.4, 0.14, 3.2, '#dfe2e4');
    b.cyl(0, 11.4, 6, 0.12, 0.18, 4, '#f4f5f2', 6);
    b.box(0, 14.2, 6, 2.6, 0.1, 0.15, '#f4f5f2');
    l.extra = 0.02;
    for (let z = -19; z <= 17; z += 2.2) {
      l.ball(-4.2, 4.0, z, 0.11, '#ffe6b0');
      l.ball(4.2, 4.0, z, 0.11, '#ffe6b0');
    }
    l.ball(0, 15.6, 6, 0.22, '#fff4d0');
  });
  for (const s of [1, -1]) {
    const n = label('NORTHERN AURORA', 13, 1.3, { fg: '#ffffff' });
    n.position.set(s * 4.3, 1.4, 9);
    n.rotation.y = (s * Math.PI) / 2 + s * 0.04;
    group.add(n);
  }
  return group;
}

function kayak(color, jacket) {
  const group = kit((b) => {
    hull(b, 3.4, 0.8, 0.34, color, { y: -0.08, deck: color });
    b.box(0, 0.26, -0.1, 0.42, 0.65, 0.3, jacket);
    b.ball(0, 1.1, -0.1, 0.22, '#e8bd95', 1);
    b.ball(0, 1.24, -0.1, 0.22, '#f4c430', 0, 0.65);
  });
  const paddle = kit((b) => {
    b.cube(0, 0, 0, 2.2, 0.06, 0.06, '#3a3a3a');
    b.cube(-1.2, 0, 0, 0.42, 0.04, 0.24, '#e8e4d8');
    b.cube(1.2, 0, 0, 0.42, 0.04, 0.24, '#e8e4d8');
  }, { cast: false });
  paddle.position.set(0, 0.75, 0.15);
  group.add(paddle);
  group.userData.paddle = paddle;
  return group;
}

export class Vessels {
  constructor() {
    this.group = new THREE.Group();
    const add = (o) => (this.group.add(o), o);

    // boats tied up in Thomas Basin
    this.moored = [];
    const paints = ['#f1ede2', '#2f6f9e', '#b5473a', '#2f7d6d', '#e8c468', '#35506b', '#e9e9e4', '#7a2f2a'];
    for (const dx of [28, 46]) {
      for (let z = 9.3; z < 18; z += 3.6) {
        for (const s of [-1, 1]) {
          if (rand.chance(0.12)) continue;
          const kind = rand();
          const c = rand.pick(paints);
          const boat = kind < 0.42 ? skiff(c) : kind < 0.7 ? sailboat('#f1ede2') : troller(c, rand.pick(['#23456b', '#b23a2e', '#2f5d50']));
          boat.scale.setScalar(kind >= 0.7 ? 0.62 : kind < 0.42 ? 0.9 : 0.72);
          boat.position.set(dx + s * 2.5, 0, z + (z > 15 ? -0.2 : 0));
          boat.rotation.y = (s * Math.PI) / 2 + rand.range(-0.05, 0.05);
          add(boat);
          this.moored.push({ o: boat, ph: rand() * 9 });
        }
      }
    }
    // working boats heading in and out
    const route = new THREE.CatmullRomCurve3(
      [[53.5, 10], [53.5, 22], [62, 38], [50, 50], [22, 52], [4, 44], [12, 33], [34, 31], [47, 33], [52, 28], [56.5, 14], [55, 6]]
        .map(([x, z]) => new THREE.Vector3(x, 0, z)), true, 'centripetal');
    this.route = route;
    this.routeLen = route.getLength();
    this.trollers = [['#f1ede2', '#b23a2e', 0.12], ['#2f6f9e', '#f3eee0', 0.45], ['#b5473a', '#23456b', 0.78]]
      .map(([c, s, u]) => ({ o: add(troller(c, s)), u }));
    this.ferry = { o: add(ferry()), t: 4, a: new THREE.Vector3(4.6, 0, 33), b: new THREE.Vector3(-24, 0, 66) };
    this.ferry.o.rotation.y = Math.atan2(this.ferry.b.x - this.ferry.a.x, this.ferry.b.z - this.ferry.a.z);
    this.cruise = add(cruiseShip());
    this.cruise.position.set(-80, 0, 37);
    this.cruise.rotation.y = Math.PI / 2;

    const kroute = new THREE.CatmullRomCurve3(
      [[93, 24], [106, 30], [105, 43], [96, 44], [92, 36]].map(([x, z]) => new THREE.Vector3(x, 0, z)), true, 'centripetal');
    this.kroute = kroute;
    this.klen = kroute.getLength();
    this.kayaks = [['#e0453a', '#2f6f9e', 0], ['#f4c430', '#c8432f', 0.13]].map(([c, j, u]) => ({ o: add(kayak(c, j)), u }));
    this.tmp = new THREE.Vector3();
  }

  update(t, dt, fx) {
    for (const m of this.moored) {
      m.o.position.y = Math.sin(t * 1.5 + m.ph) * 0.07;
      m.o.rotation.z = Math.sin(t * 1.1 + m.ph) * 0.035;
    }
    const follow = (item, curve, len, speed, wakeScale, rate) => {
      item.u = (item.u + (speed * dt) / len) % 1;
      curve.getPointAt(item.u, item.o.position);
      const tan = curve.getTangentAt(item.u, this.tmp);
      item.o.rotation.y = Math.atan2(tan.x, tan.z);
      item.o.position.y = Math.sin(t * 1.8 + item.u * 40) * 0.07;
      item.o.rotation.z = Math.sin(t * 1.3 + item.u * 31) * 0.03;
      fx.wake(item.o.position.x - tan.x * 2.6 * wakeScale, item.o.position.z - tan.z * 2.6 * wakeScale, wakeScale, dt * rate);
    };
    for (const b of this.trollers) follow(b, this.route, this.routeLen, 3.1, 1, 6);
    for (const k of this.kayaks) {
      follow(k, this.kroute, this.klen, 1.4, 0.4, 2.5);
      const p = k.o.userData.paddle;
      p.rotation.z = Math.sin(t * 2.6 + k.u * 20) * 0.5;
      p.rotation.y = Math.cos(t * 2.6 + k.u * 20) * 0.35;
    }
    // ferry: load, cross, unload, return
    const f = this.ferry;
    f.t = (f.t + dt) % 56;
    const ease = (x) => x * x * (3 - 2 * x);
    const k = f.t < 8 ? 0 : f.t < 28 ? ease((f.t - 8) / 20) : f.t < 36 ? 1 : 1 - ease((f.t - 36) / 20);
    f.o.position.lerpVectors(f.a, f.b, k);
    f.o.position.y = Math.sin(t * 1.2) * 0.06;
    const moving = (f.t > 9 && f.t < 27) || (f.t > 37 && f.t < 55);
    if (moving) {
      const dir = f.t < 30 ? 1 : -1;
      const s = Math.sin(f.o.rotation.y) * dir, c = Math.cos(f.o.rotation.y) * dir;
      for (const side of [-1.4, 1.4]) {
        fx.wake(f.o.position.x - s * 5.6 + c * side, f.o.position.z - c * 5.6 - s * side, 1.5, dt * 6);
      }
    }
    this.cruise.position.y = Math.sin(t * 0.7) * 0.05;
  }
}

/* ---------------- the hillside tram ---------------- */
export class Tram {
  constructor(track) {
    this.track = track;
    this.group = kit((b, g, l) => {
      b.box(0, 0.1, 0, 2, 0.3, 2.4, '#7a2f2a');
      b.box(0, 0.4, 0, 1.9, 0.7, 2.2, '#b23a2e');
      g.extra = 0.25;
      g.box(0, 1.1, 0, 1.82, 1.0, 2.12, '#4a7080');
      for (const x of [-0.93, 0.93]) for (const z of [-1.08, 0, 1.08]) b.box(x, 1.1, z, 0.1, 1.0, 0.1, '#f3eee0');
      b.box(0, 2.1, 0, 2.15, 0.2, 2.45, '#f3eee0');
      for (const x of [-0.4, 0.4]) {
        b.box(x, 0.4, x, 0.36, 0.95, 0.26, x > 0 ? '#2f6f9e' : '#3c7a52');
        b.ball(x, 1.58, x, 0.19, '#e8bd95', 1);
      }
      l.extra = 0.03;
      l.ball(0, 2.38, 0, 0.15, '#fff0c4');
    });
    const d = track.top.clone().sub(track.bottom);
    this.group.rotation.y = Math.atan2(d.x, d.z);
    this.t = 3;
  }
  update(t, dt) {
    this.t = (this.t + dt) % 30;
    const ease = (x) => x * x * (3 - 2 * x);
    const k = this.t < 4 ? 0 : this.t < 15 ? ease((this.t - 4) / 11) : this.t < 19 ? 1 : 1 - ease((this.t - 19) / 11);
    this.group.position.lerpVectors(this.track.bottom, this.track.top, k);
    this.group.position.y += 0.15;
  }
}
