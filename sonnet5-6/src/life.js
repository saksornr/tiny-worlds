// Everything that moves: villagers (instanced, posed every frame), sampans and
// a dragon boat, koi that come when you feed them, cranes, ducks and a few
// creatures hidden around the world.
import * as THREE from 'three';
import { GeoBag, rng, lerp, clamp, mat, blob, TAU, smoothstep, noise2 } from './util.js';
import { groundY, getH } from './terrain.js';
import { graph, edgePoints } from './paths.js';
import {
  NODES, RIVER, riverOffset, POOL, LAKE, POND, ISLAND, DOCK, TERRACES, BAMBOO, GO_SPOT, TEA_TABLE, KITE_SPOT,
  CHILD_SPOT, HERO, PAGODA, PLAZA, GARDEN,
} from './layout.js';
import { MAT } from './materials.js';
import { addRipple } from './water.js';

const _m = new THREE.Matrix4(), _b = new THREE.Matrix4(), _body = new THREE.Matrix4(), _t = new THREE.Matrix4(), _h = new THREE.Matrix4();
const _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3(), _s = new THREE.Vector3(), _v2 = new THREE.Vector3();
const ZERO = new THREE.Matrix4().makeScale(0, 0, 0);
const UP = new THREE.Vector3(0, 1, 0);
function comp(m, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) {
  _e.set(rx, ry, rz, 'YXZ'); _q.setFromEuler(_e); _v.set(x, y, z); _s.set(sx, sy, sz); return m.compose(_v, _q, _s);
}
// Moving instanced meshes: one generous bounding sphere so raycasts never miss.
export function bigBounds(m) { m.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 4, 0), 70); m.boundingBox = new THREE.Box3(new THREE.Vector3(-70, -10, -70), new THREE.Vector3(70, 40, 70)); }
const angLerp = (a, b, t) => { let d = ((b - a + Math.PI) % TAU + TAU) % TAU - Math.PI; return a + d * t; };
const bagGeo = (fn) => { const b = new GeoBag(); fn(b); return b.build(); };

// ================================================================ villagers
const NAMES = [
  ['王伯', 'Wáng Bó'], ['李婶', 'Lǐ Shěn'], ['小明', 'Xiǎo Míng'], ['陈先生', 'Chén Xiānsheng'], ['阿香', 'Ā Xiāng'],
  ['老张', 'Lǎo Zhāng'], ['刘奶奶', 'Liú Nǎinai'], ['赵师傅', 'Zhào Shīfu'], ['孙小妹', 'Sūn Xiǎomèi'], ['周公子', 'Zhōu Gōngzǐ'],
  ['吴阿姨', 'Wú Āyí'], ['郑大哥', 'Zhèng Dàgē'], ['林姑娘', 'Lín Gūniang'], ['何老师', 'Hé Lǎoshī'], ['马叔', 'Mǎ Shū'],
  ['胡掌柜', 'Hú Zhǎngguì'], ['钱大爷', 'Qián Dàye'], ['杨柳', 'Yáng Liǔ'], ['梅儿', 'Méi\'er'], ['兰兰', 'Lánlan'],
  ['竹生', 'Zhúshēng'], ['菊婆婆', 'Jú Pópo'], ['黄老板', 'Huáng Lǎobǎn'], ['宋书生', 'Sòng Shūshēng'], ['唐姐', 'Táng Jiě'],
  ['冯伯伯', 'Féng Bóbo'], ['韩小弟', 'Hán Xiǎodì'], ['曹大娘', 'Cáo Dàniáng'], ['邓师父', 'Dèng Shīfu'], ['许小姐', 'Xǔ Xiǎojiě'],
  ['苏东', 'Sū Dōng'], ['罗婶婶', 'Luó Shěnshen'], ['谢秀才', 'Xiè Xiùcai'], ['于阿婆', 'Yú Āpó'], ['范船家', 'Fàn Chuánjiā'],
  ['彭渔翁', 'Péng Yúwēng'], ['蒋大夫', 'Jiǎng Dàifu'], ['沈画师', 'Shěn Huàshī'], ['韦小宝', 'Wéi Xiǎobǎo'], ['方丈', 'Fāngzhàng'],
];
const ROBES = [0x2f4f86, 0x9a2b22, 0x3f7a52, 0xc99a3a, 0x6b4a8a, 0xe8e0d0, 0x2a6a72, 0xb85a3a, 0x8a3a5a, 0x4a5a6a, 0xd8c8a8, 0x5a7a2a];
const PANTS = [0x1e2230, 0x2a2420, 0x34302a, 0x1a2a3a];
const SKIN = [0xf0c8a0, 0xe8b890, 0xdcae88, 0xf2d0ac];

function personGeos() {
  const leg = bagGeo((b) => b.add(new THREE.BoxGeometry(0.06, 0.2, 0.065).translate(0, -0.1, 0), 0xffffff));
  const arm = bagGeo((b) => b.add(new THREE.BoxGeometry(0.045, 0.19, 0.045).translate(0, -0.095, 0), 0xffffff));
  const robePts = [[0.0, -0.12], [0.108, -0.12], [0.1, -0.02], [0.078, 0.08], [0.088, 0.17], [0.075, 0.24], [0.04, 0.27], [0.0, 0.275]].map(([r, y]) => new THREE.Vector2(r, y));
  const body = bagGeo((b) => {
    b.add(new THREE.LatheGeometry(robePts, 9), 0xffffff);
    b.add(new THREE.CylinderGeometry(0.081, 0.081, 0.025, 9).translate(0, 0.08, 0), 0x2a2018);
  });
  const head = bagGeo((b) => b.add(new THREE.SphereGeometry(0.068, 8, 6), 0xffffff));
  const hat = bagGeo((b) => {
    b.add(new THREE.ConeGeometry(0.15, 0.075, 12).translate(0, 0.072, 0), 0xc9a457);
    b.add(new THREE.CylinderGeometry(0.15, 0.15, 0.008, 12).translate(0, 0.035, 0), 0xb08a40);
  });
  const hair = bagGeo((b) => {
    b.add(new THREE.SphereGeometry(0.072, 8, 4, 0, TAU, 0, Math.PI * 0.55), 0x16120e, { matrix: mat(0, 0.002, -0.006) });
    b.add(new THREE.SphereGeometry(0.034, 8, 6), 0x16120e, { matrix: mat(0, 0.07, -0.025) });
    b.add(new THREE.CylinderGeometry(0.004, 0.004, 0.09, 3), 0xd9a63c, { matrix: mat(0, 0.075, -0.025, 0, 0, Math.PI / 2) });
  });
  const cap = bagGeo((b) => {
    b.add(new THREE.SphereGeometry(0.072, 10, 6, 0, TAU, 0, Math.PI * 0.5), 0x111111);
    b.add(new THREE.BoxGeometry(0.1, 0.06, 0.04).translate(0, 0.07, -0.02), 0x111111);
    b.add(new THREE.BoxGeometry(0.2, 0.012, 0.03).translate(0, 0.07, -0.05), 0x111111);
  });
  const lant = bagGeo((b) => {
    b.add(new THREE.SphereGeometry(0.05, 8, 6).scale(1, 1.2, 1), 0xff6a2a, { glow: 1 });
    b.add(new THREE.CylinderGeometry(0.003, 0.003, 0.12, 3).translate(0, 0.1, 0), 0x3a2116);
  });
  const stick = bagGeo((b) => b.add(new THREE.CylinderGeometry(0.009, 0.009, 1, 4).translate(0, 0.5, 0), 0xffffff));
  return { leg, arm, body, head, hat, hair, cap, lant, stick };
}

export class People {
  constructor(max = 110) {
    this.max = max; this.list = [];
    const g = personGeos();
    const mk = (geo, n, mat = MAT.world) => {
      const m = new THREE.InstancedMesh(geo, mat, n);
      m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      m.castShadow = true; m.receiveShadow = false; m.frustumCulled = false;
      for (let i = 0; i < n; i++) m.setMatrixAt(i, ZERO);
      bigBounds(m);
      return m;
    };
    this.legs = mk(g.leg, max * 2); this.arms = mk(g.arm, max * 2); this.bodies = mk(g.body, max);
    this.heads = mk(g.head, max); this.hats = mk(g.hat, max); this.hairs = mk(g.hair, max); this.caps = mk(g.cap, max);
    this.lants = mk(g.lant, max); this.sticks = mk(g.stick, max * 2);
    this.lants.castShadow = false;
    this.meshes = [this.legs, this.arms, this.bodies, this.heads, this.hats, this.hairs, this.caps, this.lants, this.sticks];
    this.bodies.userData.people = this; this.heads.userData.people = this;
  }
  add(opts) {
    const i = this.list.length;
    if (i >= this.max) return null;
    const r = rng(i * 31 + 7);
    const p = {
      i, x: 0, y: 0, z: 0, heading: 0, scale: opts.scale ?? 1,
      robe: opts.robe ?? r.pick(ROBES), pants: r.pick(PANTS), skin: r.pick(SKIN),
      hat: opts.hat ?? r.pick(['hat', 'hair', 'hair', 'cap', 'hat', 'hair']),
      name: opts.name ?? NAMES[i % NAMES.length], activity: opts.activity, phase: r() * 10,
      pose: {}, props: [], lantern: false, lanternCarrier: opts.lanternCarrier ?? r() < 0.45,
    };
    const c = new THREE.Color();
    this.bodies.setColorAt(i, c.set(p.robe));
    this.arms.setColorAt(i * 2, c.set(p.robe)); this.arms.setColorAt(i * 2 + 1, c.set(p.robe));
    this.legs.setColorAt(i * 2, c.set(p.pants)); this.legs.setColorAt(i * 2 + 1, c.set(p.pants));
    this.heads.setColorAt(i, c.set(p.skin));
    for (const m of [this.hats, this.hairs, this.caps, this.lants]) m.setColorAt(i, c.set(0xffffff));
    this.sticks.setColorAt(i * 2, c.set(0x6a4a2a)); this.sticks.setColorAt(i * 2 + 1, c.set(0x6a4a2a));
    this.list.push(p);
    p.activity?.init?.(p);
    return p;
  }
  update(dt, t, world) {
    for (const p of this.list) {
      const P = p.pose;
      P.legL = 0; P.legR = 0; P.armL = 0.08; P.armR = 0.08; P.spreadL = 0.12; P.spreadR = 0.12;
      P.lean = 0; P.twist = 0; P.headYaw = 0; P.headPitch = 0; P.bob = 0; P.elbow = 0;
      p.props.length = 0; p.lantern = false;
      p.activity.update(p, dt, t, world);
      this.write(p, world);
    }
    for (const m of this.meshes) { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }
  }
  write(p, world) {
    const P = p.pose, i = p.i, s = p.scale;
    comp(_b, p.x, p.y + P.bob * s, p.z, 0, p.heading, 0, s);
    // body
    _body.copy(_b).multiply(comp(_t, 0, 0.2, 0, P.lean, P.twist, 0));
    this.bodies.setMatrixAt(i, _body);
    // legs (attached to hips, not the leaning torso)
    this.legs.setMatrixAt(i * 2, _m.copy(_b).multiply(comp(_t, -0.045, 0.2, 0, P.legL, 0, 0)));
    this.legs.setMatrixAt(i * 2 + 1, _m.copy(_b).multiply(comp(_t, 0.045, 0.2, 0, P.legR, 0, 0)));
    // arms
    const armL = _m.copy(_body).multiply(comp(_t, -0.098, 0.235, 0, P.armL, 0, -P.spreadL));
    this.arms.setMatrixAt(i * 2, armL);
    const handL = _v2.set(0, -0.19, 0).applyMatrix4(armL).clone();
    const armR = _m.copy(_body).multiply(comp(_t, 0.098, 0.235, 0, P.armR, 0, P.spreadR));
    this.arms.setMatrixAt(i * 2 + 1, armR);
    const handR = _v2.set(0, -0.19, 0).applyMatrix4(armR).clone();
    p.handL = handL; p.handR = handR;
    // head + headwear
    _h.copy(_body).multiply(comp(_t, 0, 0.345, 0, P.headPitch, P.headYaw, 0));
    this.heads.setMatrixAt(i, _h);
    this.hats.setMatrixAt(i, p.hat === 'hat' ? _h : ZERO);
    this.hairs.setMatrixAt(i, p.hat === 'hair' ? _h : ZERO);
    this.caps.setMatrixAt(i, p.hat === 'cap' ? _h : ZERO);
    // carried lantern at night
    if (p.lanternCarrier && world.night > 0.45 && p.activity.walking) p.lantern = true;
    if (p.lantern) {
      const hx = handR.x + Math.sin(p.heading) * 0.05, hz = handR.z + Math.cos(p.heading) * 0.05;
      this.lants.setMatrixAt(i, comp(_m, hx, handR.y - 0.09 * s, hz, 0, 0, 0, s));
    } else this.lants.setMatrixAt(i, ZERO);
    // props: sticks defined as world-space segments
    for (let k = 0; k < 2; k++) {
      const pr = p.props[k];
      if (!pr) { this.sticks.setMatrixAt(i * 2 + k, ZERO); continue; }
      const d = _v.subVectors(pr.b, pr.a);
      const len = d.length();
      _q.setFromUnitVectors(UP, d.normalize());
      _s.set(pr.w || 1, len, pr.w || 1);
      this.sticks.setMatrixAt(i * 2 + k, _m.compose(pr.a, _q, _s));
      if (pr.c !== undefined && pr.c !== p['stickc' + k]) { this.sticks.setColorAt(i * 2 + k, new THREE.Color(pr.c)); p['stickc' + k] = pr.c; }
    }
  }
  pick(instanceId) { return this.list[instanceId]; }
  // Draw only the slots that are in use.
  finalize() {
    const n = this.list.length;
    for (const m of [this.bodies, this.heads, this.hats, this.hairs, this.caps, this.lants]) m.count = n;
    for (const m of [this.legs, this.arms, this.sticks]) m.count = n * 2;
  }
}

// ---------------------------------------------------------------- activities
const walkPose = (P, ph, amp = 1) => {
  const s = Math.sin(ph);
  P.legL = s * 0.55 * amp; P.legR = -s * 0.55 * amp;
  P.armL = -s * 0.45 * amp; P.armR = s * 0.45 * amp;
  P.bob = Math.abs(Math.cos(ph)) * 0.014 * amp;
};
const sitPose = (P) => { P.legL = -1.45; P.legR = -1.45; };
const INTEREST = new Set(['dock', 'heroTop', 'island', 'pW', 'falls', 'pagoda', 'bamboo1', 'meadow', 'lakeS', 'zigShore']);
const BRIDGE_EDGES = new Set(['bridgeN|bridgeS', 'bridgeS|bridgeN', 'tE2|tW2', 'tW2|tE2']);
const WALK_TEXT = [
  'strolling to the market', 'on the way to visit a friend', 'carrying fresh tea leaves home', 'taking the long way round the lake',
  'looking for the best view of the pagoda', 'humming an old folk song', 'late for a game of Go', 'off to buy plum blossoms',
  'counting carp from the bridges', 'delivering a letter', 'walking off a big lunch', 'searching for a lost kite',
];

export class Walker {
  constructor(start, seed) {
    this.r = rng(seed); this.walking = true;
    this.node = start; this.speed = this.r.range(0.36, 0.52); this.lane = this.r.range(0.08, 0.22);
    this.pause = this.r.range(0, 3); this.dist = this.r() * 10;
    this.text = this.r.pick(WALK_TEXT);
    this.pickNext(null);
    // Start somewhere along the first stretch so nobody begins in a crowd.
    const [a, b] = [this.pts[0], this.pts[1]];
    this.s = this.r() * Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.9;
    this.pause = this.r() < 0.3 ? this.pause : 0;
  }
  pickNext(prev) {
    const nb = graph[this.node];
    let opts = nb.filter((n) => n !== prev);
    if (!opts.length) opts = nb;
    this.next = this.r.pick(opts);
    this.pts = edgePoints(this.node, this.next);
    this.seg = 0; this.s = 0; this.bridgePaused = false;
    this.edgeKey = `${this.node}|${this.next}`;
  }
  init(p) {
    const a = this.pts[0], b = this.pts[1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const x = a[0] + ((b[0] - a[0]) / l) * this.s, z = a[1] + ((b[1] - a[1]) / l) * this.s;
    p.x = x; p.z = z; p.y = groundY(x, z); p.heading = Math.atan2(b[0] - a[0], b[1] - a[1]);
  }
  describe() { return this.text; }
  update(p, dt, t) {
    const P = p.pose;
    if (this.pause > 0) {
      this.pause -= dt;
      P.headYaw = Math.sin(t * 0.6 + p.phase) * (this.lookSide ? 0.3 : 0.7) + (this.lookSide || 0);
      P.armL = 0.05; P.armR = 0.05;
      return;
    }
    this.lookSide = 0;
    const a = this.pts[this.seg], b = this.pts[this.seg + 1];
    const dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz) || 1e-3;
    const fx = dx / len, fz = dz / len;
    this.s += this.speed * dt; this.dist += this.speed * dt;
    // Pause at the top of bridges to look at the water.
    if (BRIDGE_EDGES.has(this.edgeKey) && !this.bridgePaused && this.s > len * 0.5) {
      this.bridgePaused = true;
      if (this.r() < 0.55) { this.pause = this.r.range(2.5, 6); this.lookSide = this.r.sign() * 1.3; }
    }
    if (this.s >= len) {
      this.s -= len; this.seg++;
      if (this.seg >= this.pts.length - 1) {
        const prev = this.node; this.node = this.next;
        this.pickNext(prev);
        if (this.r() < (INTEREST.has(this.node) ? 0.7 : 0.18)) this.pause = this.r.range(1.5, INTEREST.has(this.node) ? 7 : 3);
      }
      return;
    }
    const x = a[0] + fx * this.s - fz * this.lane, z = a[1] + fz * this.s + fx * this.lane;
    p.x = x; p.z = z;
    p.y = lerp(p.y, groundY(x, z), Math.min(1, dt * 12));
    p.heading = angLerp(p.heading, Math.atan2(fx, fz), Math.min(1, dt * 6));
    walkPose(P, this.dist * 11);
  }
}

class Fixed {
  // Base for activities that stay in one place.
  constructor(x, z, heading, text, y = null) { this.x = x; this.z = z; this.h = heading; this.text = text; this.yy = y; }
  init(p) { p.x = this.x; p.z = this.z; p.y = this.yy ?? groundY(this.x, this.z); p.heading = this.h; }
  describe() { return this.text; }
}
class TaiChi extends Fixed {
  update(p, dt, t) {
    const P = p.pose, ph = t * 0.55;
    const k = 0.5 + 0.5 * Math.sin(ph);
    P.armL = -0.3 - 1.1 * k; P.armR = -0.3 - 1.1 * (0.5 + 0.5 * Math.sin(ph + 0.6));
    P.spreadL = 0.2 + 0.4 * (0.5 + 0.5 * Math.cos(ph * 0.5)); P.spreadR = P.spreadL;
    P.twist = Math.sin(ph * 0.5) * 0.45; P.headYaw = P.twist * 0.6;
    P.bob = -0.025 * k; P.legL = Math.sin(ph * 0.5) * 0.25; P.legR = -0.12;
  }
}
class SitTea extends Fixed {
  constructor(x, z, h, text, seatY) { super(x, z, h, text, seatY); }
  update(p, dt, t) {
    const P = p.pose; sitPose(P);
    const cyc = (t + p.phase * 3) % 9;
    if (cyc < 1.6) { const k = Math.sin((cyc / 1.6) * Math.PI); P.armR = -1.2 - 0.9 * k; P.spreadR = 0.3 * k; P.headPitch = -0.25 * k; }
    else { P.armR = -0.6; P.armL = -0.5; P.headYaw = Math.sin(t * 0.8 + p.phase) * 0.4; P.headPitch = Math.sin(t * 2.3 + p.phase) * 0.06; }
    P.armL = -0.55;
  }
}
class GoPlayer extends Fixed {
  constructor(x, z, h, text, seatY, thinker) { super(x, z, h, text, seatY); this.thinker = thinker; }
  update(p, dt, t) {
    const P = p.pose; sitPose(P); P.lean = 0.2;
    const cyc = (t * 0.5 + (this.thinker ? 3 : 0)) % 8;
    if (cyc < 1.2) { const k = Math.sin((cyc / 1.2) * Math.PI); P.armR = -0.6 - 0.8 * k; P.lean = 0.2 + 0.25 * k; }
    else if (this.thinker) { P.armR = -2.3; P.spreadR = 0.5; P.headPitch = 0.25; P.headYaw = Math.sin(t * 0.3) * 0.2; P.armL = -0.5; }
    else { P.armR = -0.5; P.armL = -0.5; P.headPitch = 0.3; }
  }
}
class Spectator extends Fixed {
  update(p, dt, t) { const P = p.pose; P.armL = 0.5; P.armR = 0.5; P.spreadL = -0.05; P.spreadR = -0.05; P.lean = 0.25; P.headPitch = 0.3; P.headYaw = Math.sin(t * 0.4) * 0.3; }
}
class Sweeper extends Fixed {
  constructor(x, z, h, text, range = 1.2) { super(x, z, h, text); this.range = range; }
  update(p, dt, t) {
    const P = p.pose;
    const u = Math.sin(t * 0.25 + p.phase);
    p.x = this.x + Math.sin(this.h + Math.PI / 2) * u * this.range;
    p.z = this.z + Math.cos(this.h + Math.PI / 2) * u * this.range;
    p.y = groundY(p.x, p.z);
    const sw = Math.sin(t * 3.2 + p.phase);
    P.twist = sw * 0.45; P.armL = -0.7; P.armR = -0.5; P.spreadL = -0.2; P.spreadR = -0.1; P.lean = 0.2;
    P.legL = sw * 0.12; P.legR = -sw * 0.12;
    // broom
    const hand = p.handR || new THREE.Vector3(p.x, p.y + 0.3, p.z);
    const fx = Math.sin(p.heading + P.twist), fz = Math.cos(p.heading + P.twist);
    const tip = new THREE.Vector3(p.x + fx * 0.35, p.y + 0.02, p.z + fz * 0.35);
    p.props.push({ a: tip, b: hand.clone().add(new THREE.Vector3(0, 0.12, 0)), c: 0x8a6a3a });
    p.props.push({ a: tip.clone().add(new THREE.Vector3(0, -0.01, 0)), b: tip.clone().add(new THREE.Vector3(fx * 0.04, 0.09, fz * 0.04)), w: 5, c: 0xc9a457 });
  }
}
class Farmer extends Fixed {
  update(p, dt, t) {
    const P = p.pose;
    const u = ((t * 0.06 + p.phase) % 2);
    const back = u > 1 ? 2 - u : u;
    p.x = this.x + Math.sin(this.h) * (back - 0.5) * 2.2;
    p.z = this.z + Math.cos(this.h) * (back - 0.5) * 2.2;
    p.y = groundY(p.x, p.z) - 0.04;
    p.heading = this.h + (u > 1 ? Math.PI : 0);
    P.lean = 1.0;
    const pl = Math.sin(t * 2.2 + p.phase);
    P.armL = -1.0 + pl * 0.4; P.armR = -1.0 - pl * 0.4; P.legL = -0.4; P.legR = 0.2; P.headPitch = -0.6;
  }
}
class Washer extends Fixed {
  update(p, dt, t) {
    const P = p.pose; P.legL = -1.6; P.legR = -1.6; P.bob = -0.11; P.lean = 0.6;
    const s = Math.sin(t * 3 + p.phase);
    P.armL = -1.1 + s * 0.3; P.armR = -1.1 - s * 0.3; P.headPitch = -0.3;
  }
}
class Musician extends Fixed {
  update(p, dt, t) {
    const P = p.pose; sitPose(P); P.legL = -1.5; P.legR = -1.5;
    P.armL = -0.9 + Math.sin(t * 5 + p.phase) * 0.08; P.armR = -0.9 + Math.sin(t * 6.3) * 0.1;
    P.spreadL = 0.05; P.spreadR = 0.05; P.headPitch = 0.15 + Math.sin(t * 0.7) * 0.08; P.headYaw = Math.sin(t * 0.4) * 0.15;
  }
}
class Calligrapher extends Fixed {
  update(p, dt, t) {
    const P = p.pose; P.lean = 0.25;
    const st = (t * 0.9 + p.phase) % 5;
    P.armR = -0.9 + (st < 3.5 ? Math.sin(st * 6) * 0.12 : 0.3); P.spreadR = 0.1 + (st < 3.5 ? Math.cos(st * 4.3) * 0.1 : 0);
    P.armL = 0.3; P.spreadL = -0.05; P.headPitch = 0.4;
    if (p.handR) p.props.push({ a: p.handR.clone(), b: p.handR.clone().add(new THREE.Vector3(0, -0.1, 0.02)), c: 0x222222 });
  }
}
class Vendor extends Fixed {
  update(p, dt, t) {
    const P = p.pose;
    const cyc = (t + p.phase * 4) % 7;
    P.armL = -0.4; P.armR = -0.4;
    if (cyc < 1.4) { const k = Math.sin((cyc / 1.4) * Math.PI); P.armR = -0.4 - 1.8 * k; P.spreadR = 0.4 * k; P.headPitch = -0.2 * k; }
    P.headYaw = Math.sin(t * 0.5 + p.phase) * 0.6;
  }
}
class KiteFlyer extends Fixed {
  update(p, dt, t, world) {
    const P = p.pose; P.armL = -2.0; P.armR = -1.7; P.spreadL = 0.15; P.spreadR = -0.05; P.headPitch = -0.5;
    p.x = this.x + Math.sin(t * 0.13) * 0.4; p.z = this.z; p.y = groundY(p.x, p.z);
    const k = world.kite;
    if (k && p.handR) { k.anchor.copy(p.handR); }
    P.legL = Math.sin(t * 0.8) * 0.08;
  }
}
class Child extends Fixed {
  constructor(cx, cz, r, phase, text) { super(cx, cz, 0, text); this.r0 = r; this.ph = phase; }
  update(p, dt, t) {
    const P = p.pose;
    const a = t * 0.9 + this.ph;
    const r = this.r0 * (1 + 0.15 * Math.sin(t * 0.7 + this.ph));
    p.x = this.x + Math.cos(a) * r; p.z = this.z + Math.sin(a) * r; p.y = groundY(p.x, p.z);
    p.heading = Math.atan2(-Math.sin(a), Math.cos(a));
    walkPose(P, t * 13 + this.ph, 1.4);
    P.armL = -1.0 + Math.sin(t * 13) * 0.4; P.bob += Math.abs(Math.sin(t * 6.5 + this.ph)) * 0.02;
  }
}
class Fisher extends Fixed {
  constructor(x, z, h, text, y) { super(x, z, h, text, y); this.catchT = -100; }
  update(p, dt, t, world) {
    const P = p.pose; sitPose(P); P.legL = -1.1; P.legR = -1.2;
    const fx = Math.sin(p.heading), fz = Math.cos(p.heading);
    const since = t - this.catchT;
    let lift = 0;
    if (since > 18 + (p.phase % 5)) { this.catchT = t; world.events.push({ type: 'catch', x: p.x + fx * 1.6, z: p.z + fz * 1.6 }); }
    if (since < 4) lift = Math.sin(Math.min(1, since / 0.6) * Math.PI * 0.5) * (since < 3 ? 1 : 1 - (since - 3));
    P.armL = -1.0 - lift * 0.5; P.armR = -1.0 - lift * 0.5; P.spreadL = -0.25; P.spreadR = -0.25; P.lean = -0.1 * lift;
    const hand = p.handR ? p.handR.clone().lerp(p.handL, 0.5) : new THREE.Vector3(p.x, p.y + 0.25, p.z);
    const tip = new THREE.Vector3(p.x + fx * 1.3, p.y + 0.55 + lift * 0.5, p.z + fz * 1.3);
    p.props.push({ a: hand, b: tip, c: 0x8a6a3a, w: 0.8 });
    world.fishLine = { tip, lift, catching: since < 3.2, x: p.x + fx * 1.35, z: p.z + fz * 1.35 };
  }
}
class Crew {
  // Stands or sits on a boat at a local offset.
  constructor(boat, lx, lz, lh, kind, side = 0, text = '') { this.boat = boat; this.lx = lx; this.lz = lz; this.lh = lh; this.kind = kind; this.side = side; this.text = text; }
  init() {}
  describe() { return this.text; }
  update(p, dt, t) {
    const b = this.boat, P = p.pose;
    const c = Math.cos(b.heading), s = Math.sin(b.heading);
    p.x = b.x + this.lx * c + this.lz * s; p.z = b.z - this.lx * s + this.lz * c;
    p.heading = b.heading + this.lh;
    const deckY = b.y + (b.deck || 0.08);
    if (this.kind === 'scull') {
      p.y = deckY;
      const k = Math.sin(t * 1.6 + b.phase);
      P.twist = k * 0.35; P.armL = -1.0 + k * 0.25; P.armR = -1.0 - k * 0.25; P.lean = 0.15; P.legL = -0.2; P.legR = 0.25;
      const hand = p.handR ? p.handR.clone().lerp(p.handL, 0.5) : new THREE.Vector3(p.x, p.y + 0.3, p.z);
      const bx = b.x - s * 1.85 + c * k * 0.35, bz = b.z - c * 1.85 - s * k * 0.35;
      p.props.push({ a: new THREE.Vector3(bx, b.y - 0.15, bz), b: hand, c: 0x7a5a3a, w: 1.2 });
    } else if (this.kind === 'paddle') {
      p.y = deckY - 0.12; sitPose(P); P.legL = -1.2; P.legR = -1.2;
      const ph = b.stroke;
      const k = Math.sin(ph);
      P.lean = 0.25 + k * 0.25; P.armL = -1.3 - k * 0.6; P.armR = -1.3 - k * 0.6;
      P.spreadL = this.side < 0 ? 0.5 : -0.1; P.spreadR = this.side > 0 ? 0.5 : -0.1;
      const out = this.side * 0.32;
      const fwd = -k * 0.35;
      const hand = p.handR ? (this.side > 0 ? p.handR : p.handL).clone() : new THREE.Vector3(p.x, p.y + 0.3, p.z);
      const bx = p.x + out * c + fwd * s, bz = p.z - out * s + fwd * c;
      p.props.push({ a: new THREE.Vector3(bx, b.y - 0.12 + Math.max(0, Math.cos(ph)) * 0.15, bz), b: hand, c: 0xb8362a, w: 1.5 });
    } else if (this.kind === 'drum') {
      p.y = deckY - 0.08; sitPose(P);
      const k = Math.sin(b.stroke * 2);
      P.armL = -1.6 - Math.max(0, k) * 0.9; P.armR = -1.6 - Math.max(0, -k) * 0.9; P.headPitch = 0.1;
    } else if (this.kind === 'steer') {
      p.y = deckY; P.armL = -0.6; P.armR = -0.4; P.lean = 0.1; P.headYaw = Math.sin(t * 0.3) * 0.3;
      const hand = p.handR ? p.handR.clone() : new THREE.Vector3(p.x, p.y + 0.3, p.z);
      p.props.push({ a: new THREE.Vector3(b.x - s * 3.4, b.y - 0.1, b.z - c * 3.4), b: hand, c: 0x7a5a3a, w: 1.2 });
    } else if (this.kind === 'passenger') {
      p.y = deckY - 0.1; sitPose(P); P.headYaw = Math.sin(t * 0.25 + p.phase) * 0.9; P.armL = -0.4; P.armR = -0.4;
    }
  }
}

// ================================================================ boats
function sampanGeo() {
  return bagGeo((b) => {
    const L = 1.15, segZ = 16, segU = 10;
    const pos = [], idx = [];
    for (let i = 0; i <= segZ; i++) {
      const z = -L + (2 * L * i) / segZ, k = Math.abs(z) / L;
      const w = 0.36 * Math.pow(1 - k * k, 0.55) + 0.01, top = 0.17 + 0.16 * k * k, keel = -0.07 + 0.06 * k;
      for (let j = 0; j <= segU; j++) {
        const a = (j / segU) * Math.PI;
        pos.push(-Math.cos(a) * w, lerp(top, keel, Math.sin(a)), z);
      }
    }
    for (let i = 0; i < segZ; i++) for (let j = 0; j < segU; j++) { const a = i * (segU + 1) + j, c = a + segU + 1; idx.push(a, a + 1, c, a + 1, c + 1, c); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    b.add(g, 0x2a1d14);
    const inner = g.clone(); inner.scale(0.92, 0.9, 0.96); inner.translate(0, 0.02, 0);
    const ii = inner.index.array; for (let k = 0; k < ii.length; k += 3) { const tt = ii[k]; ii[k] = ii[k + 1]; ii[k + 1] = tt; }
    inner.computeVertexNormals();
    b.add(inner, 0x5a3a22);
    b.add(new THREE.BoxGeometry(0.5, 0.02, 1.6), 0x6a4a2c, { matrix: mat(0, 0.06, 0) });
    // Woven bamboo canopies (wupeng).
    for (const [z0, len, col] of [[-0.35, 0.55, 0x2c2620], [0.18, 0.42, 0x3a3128]]) {
      const cg = new THREE.CylinderGeometry(0.33, 0.33, len, 12, 4, true, -Math.PI / 2, Math.PI);
      cg.rotateX(Math.PI / 2); cg.rotateZ(0);
      b.add(cg, col, { matrix: mat(0, 0.16, z0, 0, 0, 0) });
      for (let k = 0; k <= 4; k++) b.add(new THREE.TorusGeometry(0.335, 0.012, 3, 12, Math.PI), 0x1a1612, { matrix: mat(0, 0.16, z0 - len / 2 + (len * k) / 4) });
    }
    b.add(new THREE.BoxGeometry(0.3, 0.02, 0.35), 0x6a4a2c, { matrix: mat(0, 0.2, -0.95) });
  });
}
function dragonGeo() {
  return bagGeo((b) => {
    const L = 2.7, segZ = 30, segU = 8;
    const pos = [], idx = [], cols = [];
    const red = new THREE.Color(0xb02218), gold = new THREE.Color(0xe0a830), green = new THREE.Color(0x2a6a4a);
    for (let i = 0; i <= segZ; i++) {
      const z = -L + (2 * L * i) / segZ, k = Math.abs(z) / L;
      const w = 0.3 * Math.pow(1 - k * k, 0.4) + 0.02, top = 0.12 + 0.1 * k * k, keel = -0.06;
      for (let j = 0; j <= segU; j++) {
        const a = (j / segU) * Math.PI;
        pos.push(-Math.cos(a) * w, lerp(top, keel, Math.sin(a)), z);
        const scale = (i + (j % 2)) % 2 === 0;
        const c = Math.sin(a) > 0.85 ? red : scale ? gold : green;
        cols.push(c.r, c.g, c.b);
      }
    }
    for (let i = 0; i < segZ; i++) for (let j = 0; j < segU; j++) { const a = i * (segU + 1) + j, c = a + segU + 1; idx.push(a, a + 1, c, a + 1, c + 1, c); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    const ng = g.toNonIndexed();
    const n = ng.attributes.position.count;
    const ci = new Float32Array(n * 3); const ix = g.index.array; for (let k = 0; k < ix.length; k++) { ci[k * 3] = cols[ix[k] * 3]; ci[k * 3 + 1] = cols[ix[k] * 3 + 1]; ci[k * 3 + 2] = cols[ix[k] * 3 + 2]; }
    ng.setAttribute('color', new THREE.BufferAttribute(ci, 3));
    b.addRaw(ng);
    b.add(new THREE.BoxGeometry(0.42, 0.02, 4.6), 0x7a4a2a, { matrix: mat(0, 0.05, 0) });
    // Dragon head: neck, snout, jaw, horns, whiskers, pearl eyes.
    const H = (x, y, z, rx = 0, ry = 0, rz = 0) => mat(x, y, z + L, rx, ry, rz);
    b.add(new THREE.CylinderGeometry(0.09, 0.13, 0.55, 8), 0xc0301e, { matrix: H(0, 0.38, 0.08, -0.45) });
    b.add(new THREE.BoxGeometry(0.2, 0.17, 0.32), 0xd0402a, { matrix: H(0, 0.66, 0.26) });
    b.add(new THREE.BoxGeometry(0.16, 0.06, 0.26), 0xe0a830, { matrix: H(0, 0.55, 0.32, 0.25) });
    b.add(new THREE.BoxGeometry(0.22, 0.04, 0.1), 0xf0f0e0, { matrix: H(0, 0.6, 0.42) });
    for (const s of [-1, 1]) {
      b.add(new THREE.ConeGeometry(0.025, 0.28, 5), 0xe0a830, { matrix: H(s * 0.07, 0.86, 0.14, -0.7, 0, s * 0.3) });
      b.add(new THREE.SphereGeometry(0.035, 6, 5), 0xf6e27a, { matrix: H(s * 0.1, 0.72, 0.3) });
      b.add(new THREE.CylinderGeometry(0.006, 0.006, 0.35, 3), 0xe0a830, { matrix: H(s * 0.16, 0.6, 0.45, Math.PI / 2 - 0.3, 0, s * 0.8) });
    }
    b.add(new THREE.BoxGeometry(0.03, 0.12, 0.35), 0x2a6a4a, { matrix: H(0, 0.78, 0.05) });
    // Tail.
    b.add(new THREE.ConeGeometry(0.08, 0.6, 6), 0xc0301e, { matrix: mat(0, 0.32, -L - 0.12, -0.9) });
    b.add(new THREE.BoxGeometry(0.02, 0.32, 0.25), 0xe0a830, { matrix: mat(0, 0.56, -L - 0.32, 0.4) });
    // Drum.
    b.add(new THREE.CylinderGeometry(0.12, 0.12, 0.16, 12), 0xb02218, { matrix: mat(0, 0.18, 1.55) });
    b.add(new THREE.CylinderGeometry(0.11, 0.11, 0.17, 12), 0xe8d8b0, { matrix: mat(0, 0.18, 1.55) });
    // Little flags.
    for (const z of [-1.9, 2.1]) {
      b.add(new THREE.CylinderGeometry(0.008, 0.008, 0.7, 3).translate(0, 0.35, 0), 0x3a2116, { matrix: mat(0.25, 0.1, z) });
      b.add(new THREE.PlaneGeometry(0.22, 0.14).translate(0.11, 0, 0), 0xf0c040, { matrix: mat(0.25, 0.72, z), sway: 0.06 });
    }
  });
}

function buildRoute(points, closed = true, samples = 600) {
  const curve = new THREE.CatmullRomCurve3(points.map(([x, z]) => new THREE.Vector3(x, 0, z)), closed, 'centripetal');
  const pts = curve.getSpacedPoints(samples);
  const len = curve.getLength();
  return { pts, len, samples };
}
function routeAt(route, s) {
  const u = (((s / route.len) % 1) + 1) % 1;
  const f = u * route.samples, i = Math.floor(f), k = f - i;
  const a = route.pts[i], b = route.pts[Math.min(route.samples, i + 1)];
  return { x: lerp(a.x, b.x, k), z: lerp(a.z, b.z, k), dx: b.x - a.x, dz: b.z - a.z };
}

export function sampanRoute() {
  const down = riverOffset(RIVER, 0.6).slice(1);
  const up = riverOffset(RIVER, -0.6).slice(1).reverse();
  const lakeLoop = [[6.2, 11.3], [7.3, 10.6], [6.9, 9.6], [5.6, 9.3]];
  const end = up[up.length - 1], start = down[0];
  const a0 = Math.atan2(end[1] - POOL.z, end[0] - POOL.x), a1 = Math.atan2(start[1] - POOL.z, start[0] - POOL.x);
  // Sweep around the pool passing under the waterfall (north side).
  const pool = [];
  let da = a1 - a0; while (da > 0) da -= TAU; // go clockwise (negative), passing -PI/2
  for (let k = 1; k < 6; k++) { const a = a0 + (da * k) / 6; pool.push([POOL.x + Math.cos(a) * 1.25, POOL.z + Math.sin(a) * 1.25]); }
  return buildRoute([...down, ...lakeLoop, ...up, ...pool], true, 900);
}

export class Boat {
  constructor(mesh, route, s0, speed, { deck = 0.08, kind = 'sampan', phase = 0 } = {}) {
    this.mesh = mesh; this.route = route; this.s = s0; this.speed = speed; this.deck = deck; this.kind = kind; this.phase = phase;
    this.x = 0; this.y = 0; this.z = 0; this.heading = 0; this.stroke = 0; this.lastRipple = 0; this.strokeCount = 0;
  }
  update(dt, t, world) {
    this.s += this.speed * dt * (this.kind === 'dragon' ? 0.85 + 0.25 * Math.max(0, Math.sin(this.stroke)) : 1);
    const r = routeAt(this.route, this.s);
    this.x = r.x; this.z = r.z;
    const target = Math.atan2(r.dx, r.dz);
    this.heading = this.heading === 0 && t < 0.1 ? target : angLerp(this.heading, target, Math.min(1, dt * 3));
    this.y = Math.sin(t * 1.7 + this.phase) * 0.015;
    const roll = Math.sin(t * 1.3 + this.phase) * 0.035, pitch = Math.sin(t * 0.9 + this.phase) * 0.02;
    this.mesh.position.set(this.x, this.y, this.z);
    this.mesh.rotation.set(pitch, this.heading, roll, 'YXZ');
    if (this.kind === 'dragon') {
      const prev = this.stroke;
      this.stroke += dt * 5.2;
      if (Math.floor(prev / TAU) !== Math.floor(this.stroke / TAU)) {
        world.events.push({ type: 'drum', x: this.x, z: this.z });
        this.strokeCount++;
        const s = Math.sin(this.heading), c = Math.cos(this.heading);
        if (this.strokeCount % 2 === 0) for (const side of [-1, 1]) addRipple(this.x + side * 0.4 * c, this.z - side * 0.4 * s, 0.35);
      }
    }
    if (t - this.lastRipple > (this.kind === 'dragon' ? 0.9 : 1.1)) {
      this.lastRipple = t;
      const back = this.kind === 'dragon' ? 2.6 : 1.1;
      addRipple(this.x - Math.sin(this.heading) * back, this.z - Math.cos(this.heading) * back, this.kind === 'dragon' ? 0.55 : 0.4);
    }
  }
}

// ================================================================ koi
function koiGeos() {
  const body = new THREE.SphereGeometry(1, 12, 8);
  body.scale(0.045, 0.032, 0.15);
  const pg = new GeoBag(); pg.add(body, 0xffffff);
  const g = pg.build();
  const p = g.attributes.position.array, c = g.attributes.color.array;
  for (let i = 0; i < c.length / 3; i++) {
    const n = noise2(p[i * 3] * 40 + 3, p[i * 3 + 2] * 30);
    if (n > 0.15) { c[i * 3] = 0.95; c[i * 3 + 1] = 0.25; c[i * 3 + 2] = 0.08; }
  }
  const tail = bagGeo((b) => {
    const t = new THREE.BufferGeometry();
    t.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, -0.06, 0.0, -0.11, 0.06, 0.0, -0.11, 0, 0, 0, 0.06, 0, -0.11, -0.06, 0, -0.11], 3));
    t.computeVertexNormals();
    b.add(t, 0xffffff);
    b.add(new THREE.SphereGeometry(0.02, 5, 4).scale(1, 0.4, 1.6).translate(0, 0, -0.02), 0xffffff);
  });
  return { body: g, tail };
}
export class KoiSchool {
  constructor(cx, cz, rad, count, seed, colors) {
    this.cx = cx; this.cz = cz; this.rad = rad; this.fish = [];
    const g = koiGeos();
    this.bodyMesh = new THREE.InstancedMesh(g.body, MAT.world, count);
    this.tailMesh = new THREE.InstancedMesh(g.tail, MAT.worldDS, count);
    for (const m of [this.bodyMesh, this.tailMesh]) { m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); }
    const r = rng(seed);
    for (let i = 0; i < count; i++) {
      const a = r() * TAU, d = r() * rad * 0.7;
      const f = { x: cx + Math.cos(a) * d, z: cz + Math.sin(a) * d, ang: r() * TAU, speed: r.range(0.18, 0.32), ph: r() * 10, tx: cx, tz: cz, retarget: 0, s: r.range(0.8, 1.3), depth: r.range(0.1, 0.22) };
      this.fish.push(f);
      const col = new THREE.Color(r.pick(colors));
      this.bodyMesh.setColorAt(i, col); this.tailMesh.setColorAt(i, col);
    }
  }
  update(dt, t, food) {
    const feeding = food && t - food.t0 < 9 && Math.hypot(food.x - this.cx, food.z - this.cz) < this.rad + 1;
    this.fish.forEach((f, i) => {
      f.retarget -= dt;
      if (feeding) { f.tx = food.x + Math.cos(f.ph * 7) * 0.12; f.tz = food.z + Math.sin(f.ph * 7) * 0.12; }
      else if (f.retarget <= 0) {
        f.retarget = 2 + (f.ph * 13) % 4;
        const a = Math.random() * TAU, d = Math.random() * this.rad * 0.85;
        f.tx = this.cx + Math.cos(a) * d; f.tz = this.cz + Math.sin(a) * d;
      }
      const want = Math.atan2(f.tx - f.x, f.tz - f.z);
      const dist = Math.hypot(f.tx - f.x, f.tz - f.z);
      f.ang = angLerp(f.ang, want, Math.min(1, dt * (feeding ? 3 : 1.2)));
      const sp = (feeding ? 0.55 : f.speed) * clamp(dist * 2, 0.15, 1);
      const nx = f.x + Math.sin(f.ang) * sp * dt, nz = f.z + Math.cos(f.ang) * sp * dt;
      if (getH(nx, nz) < -0.22) { f.x = nx; f.z = nz; } else { f.ang += Math.PI * 0.6; f.retarget = 0; }
      if (feeding && dist < 0.2 && Math.random() < dt * 0.8) addRipple(f.x, f.z, 0.25, t);
      const wig = Math.sin(t * (6 + sp * 20) + f.ph) * 0.5;
      const y = -f.depth + Math.sin(t * 0.8 + f.ph) * 0.03 + (feeding && dist < 0.4 ? f.depth * 0.8 : 0);
      comp(_m, f.x, y, f.z, 0, f.ang + wig * 0.15, 0, f.s);
      this.bodyMesh.setMatrixAt(i, _m);
      _b.copy(_m).multiply(comp(_t, 0, 0, -0.13, 0, wig, 0));
      this.tailMesh.setMatrixAt(i, _b);
    });
    this.bodyMesh.instanceMatrix.needsUpdate = true; this.tailMesh.instanceMatrix.needsUpdate = true;
  }
}

// ================================================================ birds & creatures
function craneGeos() {
  const body = bagGeo((b) => {
    b.add(new THREE.SphereGeometry(1, 10, 8).scale(0.12, 0.1, 0.3), 0xf6f4ee);
    b.add(new THREE.CylinderGeometry(0.02, 0.03, 0.42, 5).rotateX(Math.PI / 2 - 0.2).translate(0, 0.05, 0.42), 0x1a1a1a);
    b.add(new THREE.SphereGeometry(0.045, 8, 6), 0xf6f4ee, { matrix: mat(0, 0.1, 0.64) });
    b.add(new THREE.SphereGeometry(0.02, 6, 4), 0xd42a1a, { matrix: mat(0, 0.14, 0.64) });
    b.add(new THREE.ConeGeometry(0.012, 0.14, 4).rotateX(Math.PI / 2).translate(0, 0.09, 0.73), 0xc8b070);
    for (const s of [-1, 1]) b.add(new THREE.CylinderGeometry(0.008, 0.008, 0.45, 3).rotateX(Math.PI / 2 + 0.1).translate(s * 0.04, -0.04, -0.45), 0x1a1a1a);
    b.add(new THREE.ConeGeometry(0.08, 0.2, 5).rotateX(-Math.PI / 2).translate(0, 0.01, -0.33), 0x1a1a1a);
  });
  const wing = bagGeo((b) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0.14, 0.55, 0, 0.06, 0, 0, -0.14, 0.55, 0, 0.06, 0.62, 0, -0.18, 0, 0, -0.14], 3));
    g.computeVertexNormals(); b.add(g, 0xf6f4ee);
    const t = new THREE.BufferGeometry();
    t.setAttribute('position', new THREE.Float32BufferAttribute([0.55, 0.002, 0.06, 0.95, 0.002, -0.08, 0.62, 0.002, -0.18], 3));
    t.computeVertexNormals(); b.add(t, 0x1a1a1a);
  });
  return { body, wing };
}

export class Cranes {
  constructor(n = 6) {
    const g = craneGeos();
    this.n = n;
    this.body = new THREE.InstancedMesh(g.body, MAT.worldDS, n);
    this.wings = new THREE.InstancedMesh(g.wing, MAT.worldDS, n * 2);
    for (const m of [this.body, this.wings]) { m.frustumCulled = false; m.castShadow = true; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); }
    this.theta = 0.6;
  }
  update(dt, t) {
    this.theta += dt * 0.045;
    for (let i = 0; i < this.n; i++) {
      const rank = Math.ceil(i / 2), side = i === 0 ? 0 : (i % 2 ? -1 : 1);
      const th = this.theta - rank * 0.035;
      const cx = 1, cz = -5, rx = 25, rz = 15.5;
      let x = cx + Math.cos(th) * rx, z = cz + Math.sin(th) * rz;
      const tx = -Math.sin(th) * rx, tz = Math.cos(th) * rz, tl = Math.hypot(tx, tz);
      const hx = tx / tl, hz = tz / tl;
      x += -hz * side * rank * 0.75; z += hx * side * rank * 0.75;
      const y = 15.5 + Math.sin(th * 2) * 2.2 - rank * 0.15 + Math.sin(t * 0.7 + i) * 0.15;
      const heading = Math.atan2(hx, hz);
      const glide = Math.sin(t * 0.25 + i * 0.3) > 0.4;
      const flap = glide ? 0.12 + Math.sin(t * 1.2 + i) * 0.05 : Math.sin(t * 3.4 + i * 0.8) * 0.65;
      comp(_b, x, y, z, 0, heading, Math.sin(th * 2) * -0.15, 1.15);
      this.body.setMatrixAt(i, _b);
      this.wings.setMatrixAt(i * 2, _m.copy(_b).multiply(comp(_t, 0.08, 0.03, 0.02, 0, 0, flap)));
      this.wings.setMatrixAt(i * 2 + 1, _m.copy(_b).multiply(comp(_t, -0.08, 0.03, 0.02, 0, Math.PI, -flap, 1, 1, -1)));
    }
    this.body.instanceMatrix.needsUpdate = true; this.wings.instanceMatrix.needsUpdate = true;
  }
}

export class Ducks {
  constructor() {
    const mother = bagGeo((b) => {
      b.add(new THREE.SphereGeometry(1, 10, 8).scale(0.07, 0.05, 0.11), 0x8a6a4a, { matrix: mat(0, 0.03, 0) });
      b.add(new THREE.SphereGeometry(0.04, 8, 6), 0x2a6a3a, { matrix: mat(0, 0.1, 0.08) });
      b.add(new THREE.ConeGeometry(0.014, 0.05, 4).rotateX(Math.PI / 2), 0xe0a030, { matrix: mat(0, 0.095, 0.13) });
      b.add(new THREE.SphereGeometry(1, 8, 6).scale(0.05, 0.025, 0.07), 0xf0f0e8, { matrix: mat(0, 0.06, -0.02) });
    });
    const chick = bagGeo((b) => {
      b.add(new THREE.SphereGeometry(0.035, 8, 6).scale(1, 0.8, 1.3), 0xe8c860, { matrix: mat(0, 0.02, 0) });
      b.add(new THREE.SphereGeometry(0.022, 6, 5), 0xe8c860, { matrix: mat(0, 0.05, 0.035) });
      b.add(new THREE.ConeGeometry(0.008, 0.02, 4).rotateX(Math.PI / 2), 0xe08a20, { matrix: mat(0, 0.05, 0.06) });
    });
    this.mother = new THREE.Mesh(mother, MAT.world); this.mother.castShadow = true;
    this.chicks = new THREE.InstancedMesh(chick, MAT.world, 4); this.chicks.frustumCulled = false; this.chicks.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.trail = Array.from({ length: 5 }, () => ({ x: 10.5, z: 8 }));
    this.pos = { x: 10.5, z: 8, ang: 0, tx: 10, tz: 8, re: 0 };
    this.lastRipple = 0;
    // A pair of mandarin ducks elsewhere on the lake.
    const mandarin = bagGeo((b) => {
      b.add(new THREE.SphereGeometry(1, 10, 8).scale(0.07, 0.05, 0.11), 0xb8642a, { matrix: mat(0, 0.03, 0) });
      b.add(new THREE.SphereGeometry(0.042, 8, 6), 0x3a5a7a, { matrix: mat(0, 0.1, 0.08) });
      b.add(new THREE.SphereGeometry(0.03, 6, 5).scale(1.4, 1, 1), 0xf0f0f0, { matrix: mat(0, 0.11, 0.075) });
      b.add(new THREE.BoxGeometry(0.02, 0.05, 0.05), 0xe07a2a, { matrix: mat(0.05, 0.08, -0.02) });
      b.add(new THREE.BoxGeometry(0.02, 0.05, 0.05), 0xe07a2a, { matrix: mat(-0.05, 0.08, -0.02) });
      b.add(new THREE.ConeGeometry(0.012, 0.045, 4).rotateX(Math.PI / 2), 0xd03020, { matrix: mat(0, 0.095, 0.13) });
    });
    this.pair = new THREE.InstancedMesh(mandarin, MAT.world, 2); this.pair.frustumCulled = false; this.pair.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.meshes = [this.mother, this.chicks, this.pair];
  }
  update(dt, t) {
    const p = this.pos;
    p.re -= dt;
    if (p.re <= 0) { p.re = 5 + Math.random() * 5; p.tx = 8.9 + Math.random() * 3.3; p.tz = 6.6 + Math.random() * 3.0; }
    const want = Math.atan2(p.tx - p.x, p.tz - p.z);
    p.ang = angLerp(p.ang, want, dt * 0.8);
    const d = Math.hypot(p.tx - p.x, p.tz - p.z);
    const sp = 0.16 * clamp(d, 0, 1);
    const nx = p.x + Math.sin(p.ang) * sp * dt, nz = p.z + Math.cos(p.ang) * sp * dt;
    if (getH(nx, nz) < -0.15) { p.x = nx; p.z = nz; } else p.re = 0;
    this.mother.position.set(p.x, Math.sin(t * 2) * 0.006, p.z); this.mother.rotation.y = p.ang;
    // ducklings follow in a line
    let lead = { x: p.x, z: p.z };
    for (let i = 0; i < 4; i++) {
      const c = this.trail[i];
      const dx = lead.x - c.x, dz = lead.z - c.z, dl = Math.hypot(dx, dz);
      if (dl > 0.16) { c.x += (dx / dl) * (dl - 0.16); c.z += (dz / dl) * (dl - 0.16); }
      comp(_m, c.x, Math.sin(t * 3 + i) * 0.006, c.z, 0, Math.atan2(dx, dz), 0);
      this.chicks.setMatrixAt(i, _m);
      lead = c;
    }
    if (sp > 0.05 && t - this.lastRipple > 2.2) { this.lastRipple = t; addRipple(p.x, p.z, 0.25, t); }
    // mandarin pair circles near the lotus
    for (let i = 0; i < 2; i++) {
      const a = t * 0.09 + i * 0.5;
      const x = 18.0 + Math.cos(a) * 1.0, z = 11.6 + Math.sin(a) * 0.7;
      comp(_m, x, Math.sin(t * 2 + i) * 0.006, z, 0, Math.atan2(-Math.sin(a) * 1.0, Math.cos(a) * 0.7), 0, i ? 0.95 : 1.05);
      this.pair.setMatrixAt(i, _m);
    }
    this.chicks.instanceMatrix.needsUpdate = true; this.pair.instanceMatrix.needsUpdate = true;
  }
}

function meshOf(fn, material = MAT.world) { const m = new THREE.Mesh(bagGeo(fn), material); m.castShadow = true; m.receiveShadow = true; return m; }

export function buildCreatures() {
  const items = [];
  // --- Panda munching bamboo in the grove.
  {
    const g = new THREE.Group();
    const body = meshOf((b) => {
      b.add(new THREE.SphereGeometry(0.28, 12, 10).scale(1, 1.1, 0.95), 0xf4f2ec, { matrix: mat(0, 0.3, 0) });
      for (const s of [-1, 1]) {
        b.add(new THREE.SphereGeometry(0.11, 8, 6).scale(1, 0.8, 1.5), 0x1a1a1a, { matrix: mat(s * 0.15, 0.08, 0.18) });
        b.add(new THREE.SphereGeometry(0.09, 8, 6).scale(1, 1.6, 1), 0x1a1a1a, { matrix: mat(s * 0.22, 0.38, 0.12, 0.5, 0, s * 0.4) });
      }
      b.add(new THREE.SphereGeometry(0.26, 10, 6, 0, TAU, Math.PI * 0.35, Math.PI * 0.3), 0x1a1a1a, { matrix: mat(0, 0.36, 0) });
    });
    const head = meshOf((b) => {
      b.add(new THREE.SphereGeometry(0.19, 12, 10), 0xf4f2ec);
      for (const s of [-1, 1]) {
        b.add(new THREE.SphereGeometry(0.07, 8, 6), 0x1a1a1a, { matrix: mat(s * 0.14, 0.15, -0.02) });
        b.add(new THREE.SphereGeometry(0.05, 8, 6).scale(1, 1.3, 0.6), 0x1a1a1a, { matrix: mat(s * 0.07, 0.02, 0.16, 0, 0, s * 0.4) });
      }
      b.add(new THREE.SphereGeometry(0.03, 6, 5), 0x1a1a1a, { matrix: mat(0, -0.04, 0.19) });
    });
    head.position.set(0, 0.72, 0.03);
    const stalk = meshOf((b) => {
      b.add(new THREE.CylinderGeometry(0.018, 0.018, 0.7, 5).translate(0, 0.35, 0), 0x6a9a3a);
      for (let i = 0; i < 4; i++) b.add(new THREE.PlaneGeometry(0.05, 0.22).translate(0, -0.11, 0), 0x7aa144, { matrix: mat(0, 0.6 + i * 0.03, 0, 1.0, i * 1.6, 0) });
    }, MAT.worldDS);
    stalk.position.set(0.12, 0.35, 0.28); stalk.rotation.set(-0.3, 0, 0.5);
    g.add(body, head, stalk);
    const x = -25.3, z = -0.4;
    g.position.set(x, getH(x, z) - 0.03, z); g.rotation.y = 0.9;
    for (const m of [body, head, stalk]) m.userData.secret = 'panda';
    items.push({ obj: g, update: (t) => { head.rotation.x = Math.sin(t * 2.4) * 0.12 - 0.1; head.rotation.z = Math.sin(t * 0.5) * 0.15; stalk.rotation.z = 0.5 + Math.sin(t * 2.4) * 0.1; } });
  }
  // --- Cat asleep on the garden wall, tail swishing.
  {
    const g = new THREE.Group();
    const body = meshOf((b) => {
      b.add(new THREE.SphereGeometry(0.13, 10, 8).scale(1.3, 0.65, 1), 0xe0903a);
      b.add(new THREE.SphereGeometry(0.075, 10, 8), 0xe0903a, { matrix: mat(0.14, 0.02, 0.06) });
      for (const s of [-1, 1]) b.add(new THREE.ConeGeometry(0.025, 0.05, 4), 0xc07020, { matrix: mat(0.15 + s * 0.035, 0.085, 0.06, 0, 0, -s * 0.2) });
      b.add(new THREE.BoxGeometry(0.06, 0.004, 0.004), 0x2a1a0a, { matrix: mat(0.19, 0.03, 0.12) });
      for (let k = 0; k < 3; k++) b.add(new THREE.BoxGeometry(0.03, 0.02, 0.2), 0xb86a1a, { matrix: mat(-0.05 + k * 0.05, 0.075, 0, 0, 0, 0) });
    });
    const tail = meshOf((b) => b.add(new THREE.CylinderGeometry(0.018, 0.024, 0.24, 5).translate(0, 0.12, 0), 0xe0903a));
    tail.position.set(-0.14, -0.02, -0.03); tail.rotation.set(Math.PI / 2, 0, -1.2);
    g.add(body, tail);
    g.position.set(GARDEN.x1, 0.75 + 2.25 + 0.36, 10.6); g.rotation.y = Math.PI / 2;
    for (const m of [body, tail]) m.userData.secret = 'cat';
    items.push({ obj: g, update: (t) => { tail.rotation.z = -1.2 + Math.sin(t * 1.3) * 0.35; body.scale.y = 1 + Math.sin(t * 1.6) * 0.03; } });
  }
  // --- Old turtle sunning on a rock in the koi pond.
  {
    const g = new THREE.Group();
    const rock = meshOf((b) => b.add(blob(0.32, 1, 5, 0.25, 1.3, 0.55), 0x8a877c));
    rock.position.y = 0.0;
    const shell = meshOf((b) => {
      b.add(new THREE.SphereGeometry(0.13, 10, 6, 0, TAU, 0, Math.PI / 2).scale(1, 0.6, 1.2), 0x4a5a2a);
      for (let k = 0; k < 5; k++) b.add(new THREE.CylinderGeometry(0.035, 0.035, 0.01, 6), 0x6a7a3a, { matrix: mat(Math.cos(k * 1.26) * 0.06, 0.07, Math.sin(k * 1.26) * 0.08) });
      for (const [x, z] of [[-0.1, 0.1], [0.1, 0.1], [-0.1, -0.1], [0.1, -0.1]]) b.add(new THREE.SphereGeometry(0.03, 6, 4).scale(1, 0.6, 1.4), 0x6a6a3a, { matrix: mat(x, 0.0, z) });
    });
    shell.position.set(0, 0.16, 0);
    const head = meshOf((b) => b.add(new THREE.SphereGeometry(0.04, 8, 6).scale(1, 0.9, 1.4), 0x6a6a3a));
    head.position.set(0, 0.19, 0.17);
    g.add(rock, shell, head);
    g.position.set(POND.x - 1.3, 0.02, POND.z - 0.7);
    for (const m of [rock, shell, head]) m.userData.secret = 'turtle';
    items.push({ obj: g, update: (t) => { const k = Math.sin(t * 0.3); head.position.z = 0.15 + Math.max(0, k) * 0.05; head.rotation.y = Math.sin(t * 0.7) * 0.4; } });
  }
  // --- White crane standing on one leg in the shallows.
  {
    const g = new THREE.Group();
    const body = meshOf((b) => {
      b.add(new THREE.SphereGeometry(1, 10, 8).scale(0.1, 0.11, 0.22), 0xf6f4ee, { matrix: mat(0, 0.6, 0, -0.2) });
      b.add(new THREE.ConeGeometry(0.08, 0.18, 6).rotateX(-Math.PI / 2 - 0.4), 0x1a1a1a, { matrix: mat(0, 0.6, -0.24) });
      b.add(new THREE.CylinderGeometry(0.008, 0.008, 0.55, 3).translate(0, 0.27, 0), 0x2a2a2a, { matrix: mat(0.02, 0.0, 0) });
      b.add(new THREE.CylinderGeometry(0.008, 0.008, 0.25, 3).translate(0, 0.12, 0), 0x2a2a2a, { matrix: mat(-0.03, 0.42, 0.04, 1.4, 0, 0) });
    });
    const neck = meshOf((b) => {
      b.add(new THREE.CylinderGeometry(0.018, 0.025, 0.36, 5).translate(0, 0.18, 0), 0x1a1a1a);
      b.add(new THREE.SphereGeometry(0.04, 8, 6), 0xf6f4ee, { matrix: mat(0, 0.38, 0.02) });
      b.add(new THREE.SphereGeometry(0.02, 6, 4), 0xd42a1a, { matrix: mat(0, 0.415, 0.02) });
      b.add(new THREE.ConeGeometry(0.01, 0.13, 4).rotateX(Math.PI / 2), 0xc8b070, { matrix: mat(0, 0.375, 0.1) });
    });
    neck.position.set(0, 0.66, 0.16);
    g.add(body, neck);
    const x = 3.4, z = 13.9;
    g.position.set(x, Math.max(getH(x, z), -0.05), z); g.rotation.y = -2.2;
    for (const m of [body, neck]) m.userData.secret = 'crane';
    items.push({ obj: g, update: (t) => { const k = (t * 0.2) % 6; neck.rotation.x = k < 1 ? Math.sin(k * Math.PI) * 1.4 : Math.sin(t * 0.5) * 0.06; } });
  }
  // --- Water buffalo in the paddies.
  {
    const g = new THREE.Group();
    const body = meshOf((b) => {
      b.add(new THREE.SphereGeometry(1, 10, 8).scale(0.2, 0.17, 0.36), 0x4a4a4a, { matrix: mat(0, 0.32, 0) });
      for (const [x, z] of [[-0.12, 0.2], [0.12, 0.2], [-0.12, -0.2], [0.12, -0.2]]) b.add(new THREE.CylinderGeometry(0.04, 0.035, 0.24, 5).translate(0, 0.12, 0), 0x3a3a3a, { matrix: mat(x, 0, z) });
    });
    const head = meshOf((b) => {
      b.add(new THREE.BoxGeometry(0.16, 0.14, 0.22), 0x4a4a4a, { matrix: mat(0, 0, 0.08) });
      for (const s of [-1, 1]) b.add(new THREE.TorusGeometry(0.1, 0.018, 4, 8, Math.PI * 0.9), 0xd8ccb0, { matrix: mat(s * 0.1, 0.06, 0, 0, Math.PI / 2, s > 0 ? 0 : Math.PI) });
    });
    head.position.set(0, 0.38, 0.38);
    const tail = meshOf((b) => b.add(new THREE.CylinderGeometry(0.01, 0.01, 0.2, 3).translate(0, -0.1, 0), 0x2a2a2a));
    tail.position.set(0, 0.4, -0.36);
    g.add(body, head, tail);
    const x = 21.2, z = 4.4;
    g.position.set(x, groundY(x, z) - 0.06, z); g.rotation.y = 2.4;
    items.push({ obj: g, update: (t) => { head.rotation.x = 0.3 + Math.sin(t * 0.4) * 0.25; tail.rotation.z = Math.sin(t * 2.1) * 0.5; } });
  }
  return items;
}

// ================================================================ kite
export function buildKite() {
  const g = new THREE.Group();
  const body = meshOf((b) => {
    const s = new THREE.Shape(); s.moveTo(0, 0.45); s.lineTo(0.3, 0); s.lineTo(0, -0.55); s.lineTo(-0.3, 0); s.lineTo(0, 0.45);
    b.add(new THREE.ShapeGeometry(s), 0xd8342a);
    const s2 = new THREE.Shape(); s2.moveTo(0, 0.25); s2.lineTo(0.15, 0); s2.lineTo(0, -0.3); s2.lineTo(-0.15, 0); s2.lineTo(0, 0.25);
    b.add(new THREE.ShapeGeometry(s2), 0xf0c040, { matrix: mat(0, 0, 0.005) });
  }, MAT.worldDS);
  g.add(body);
  const tailGeo = new THREE.BufferGeometry(); tailGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(12 * 3), 3));
  const tail = new THREE.Line(tailGeo, new THREE.LineBasicMaterial({ color: 0xf0c040 }));
  const strGeo = new THREE.BufferGeometry(); strGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(2 * 3), 3));
  const string = new THREE.Line(strGeo, new THREE.LineBasicMaterial({ color: 0xeeeeee, transparent: true, opacity: 0.6 }));
  const kite = { group: g, tail, string, anchor: new THREE.Vector3(KITE_SPOT.x, 1.5, KITE_SPOT.z), pos: new THREE.Vector3() };
  kite.update = (t) => {
    const p = kite.pos.set(KITE_SPOT.x + 3.5 + Math.sin(t * 0.21) * 1.6, 11 + Math.sin(t * 0.37) * 1.2, KITE_SPOT.z - 6 + Math.cos(t * 0.17) * 1.2);
    g.position.copy(p); g.rotation.set(-0.3 + Math.sin(t * 1.1) * 0.08, 0.5, Math.sin(t * 0.8) * 0.25);
    const sp = string.geometry.attributes.position.array;
    sp[0] = kite.anchor.x; sp[1] = kite.anchor.y; sp[2] = kite.anchor.z; sp[3] = p.x; sp[4] = p.y; sp[5] = p.z;
    string.geometry.attributes.position.needsUpdate = true;
    const tp = tail.geometry.attributes.position.array;
    for (let i = 0; i < 12; i++) { tp[i * 3] = p.x + Math.sin(t * 3 + i * 0.6) * 0.08 * i * 0.3; tp[i * 3 + 1] = p.y - 0.5 - i * 0.13; tp[i * 3 + 2] = p.z + i * 0.04; }
    tail.geometry.attributes.position.needsUpdate = true;
  };
  return kite;
}

// ================================================================ population
export function populate(people, { sampans, dragon }) {
  const r = rng(99);
  const nodes = Object.keys(NODES);
  const walkers = [];
  for (let i = 0; i < 30; i++) walkers.push(people.add({ activity: new Walker(r.pick(nodes), 1000 + i) }));
  // Tai chi in the plaza at dawn and all day long.
  for (let i = 0; i < 6; i++) {
    const x = 4.6 + (i % 3) * 0.75, z = 4.7 + Math.floor(i / 3) * 0.7;
    people.add({ activity: new TaiChi(x, z, Math.PI, 'practising tai chi with the morning group'), robe: 0xf0ece0, hat: i === 0 ? 'cap' : 'hair' });
  }
  // Tea on the plaza.
  const tt = TEA_TABLE;
  const sy = groundY(tt.x, tt.z) - 0.08;
  for (let k = 0; k < 3; k++) {
    const a = (k / 4) * TAU + Math.PI / 4;
    people.add({ activity: new SitTea(tt.x + Math.cos(a) * 0.65, tt.z + Math.sin(a) * 0.65, Math.atan2(-Math.cos(a), -Math.sin(a)), ['sipping oolong and gossiping', 'telling the same story again', 'pouring tea for everyone'][k], sy) });
  }
  // Go under the old pine.
  const gy = groundY(GO_SPOT.x, GO_SPOT.z) - 0.08;
  for (let k = 0; k < 2; k++) {
    const a = (k / 4) * TAU * 2 + Math.PI / 4;
    people.add({ activity: new GoPlayer(GO_SPOT.x + Math.cos(a) * 0.65, GO_SPOT.z + Math.sin(a) * 0.65, Math.atan2(-Math.cos(a), -Math.sin(a)), k ? 'thinking very hard about the next move' : 'winning, and trying not to smile', gy, k === 1), hat: 'cap', robe: k ? 0x4a5a6a : 0x6b4a8a });
  }
  people.add({ activity: new Spectator(GO_SPOT.x + 0.2, GO_SPOT.z - 0.95, 0.3, 'offering advice nobody asked for'), hat: 'hair' });
  // Fisherman at the end of the dock.
  people.add({ activity: new Fisher(DOCK.x + 0.1, DOCK.z1 - 0.15, 0, 'waiting for the big one', DOCK.y + 0.06 - 0.06), hat: 'hat', robe: 0x5a6a4a, name: ['彭渔翁', 'Péng Yúwēng'] });
  // Sweepers.
  people.add({ activity: new Sweeper(PAGODA.x - 1.6, PAGODA.z + 1.8, 0.8, 'sweeping leaves at the pagoda', 0.9), hat: 'none', robe: 0xd08a2a, name: ['方丈', 'Fāngzhàng'] });
  people.add({ activity: new Sweeper(PLAZA.x - 3.2, PLAZA.z - 1.6, 0, 'keeping the plaza spotless', 1.4), hat: 'hair' });
  // Farmers in the terraces.
  for (const [x, z, h] of [[22.2, 0.4, 0.5], [25.2, 3.6, -0.6], [23.4, -2.8, 1.8]]) people.add({ activity: new Farmer(x, z, h, 'planting rice seedlings'), hat: 'hat', robe: r.pick([0x3f5a7a, 0x5a6a4a, 0x7a6a4a]) });
  // Musician in the lake pavilion.
  people.add({ activity: new Musician(ISLAND.x - 0.3, ISLAND.z + 0.2, 0.6, 'playing the guqin for the fish', 1.06 - 0.08), hat: 'hair', robe: 0xe8e0d0, name: ['林姑娘', 'Lín Gūniang'] });
  // Calligrapher on the terrace.
  people.add({ activity: new Calligrapher(HERO.x + 3.2, HERO.z + 2.6, Math.PI, 'writing a poem about the pavilion', HERO.top + 0.02), hat: 'cap', robe: 0x2f4f86, name: ['宋书生', 'Sòng Shūshēng'] });
  // Vendors behind the stalls.
  for (const [x, z, ry] of [[-2.6, 1.0, 0.2], [-5.3, 1.9, -0.4], [-5.2, -1.6, 2.4], [-2.9, 3.4, Math.PI - 0.3]]) {
    const bx = x - Math.sin(ry) * 0.55, bz = z - Math.cos(ry) * 0.55;
    people.add({ activity: new Vendor(bx, bz, ry, r.pick(['selling candied hawthorn', 'selling silk fans', 'selling steamed buns', 'selling paper lanterns'])), hat: r.pick(['hair', 'cap', 'hat']) });
  }
  // Kite flyer and children on the meadow.
  people.add({ activity: new KiteFlyer(KITE_SPOT.x, KITE_SPOT.z, 0.6, 'flying a red kite'), hat: 'hair', scale: 0.85, robe: 0xd8342a });
  for (let k = 0; k < 3; k++) people.add({ activity: new Child(CHILD_SPOT.x, CHILD_SPOT.z, CHILD_SPOT.r, k * 2.1, ['playing tag', 'running in circles', 'chasing a butterfly'][k]), hat: 'hair', scale: 0.68 });
  // Washerwomen at the river steps (positions supplied later).
  // Boat crews.
  const names = [['范船家', 'Fàn Chuánjiā'], ['老舟子', 'Lǎo Zhōuzi'], ['船娘', 'Chuánniáng']];
  sampans.forEach((b, k) => {
    people.add({ activity: new Crew(b, 0, -0.85, 0, 'scull', 0, 'sculling a sampan down the canal'), hat: 'hat', name: names[k % 3] });
    if (k !== 1) people.add({ activity: new Crew(b, 0, 0.0, 0, 'passenger', 0, 'enjoying a slow boat ride'), hat: 'hair' });
  });
  if (dragon) {
    for (let row = 0; row < 5; row++) for (const side of [-1, 1]) people.add({ activity: new Crew(dragon, side * 0.13, -1.5 + row * 0.62, 0, 'paddle', side, 'racing in the dragon boat'), robe: 0xd8342a, hat: 'hair' });
    people.add({ activity: new Crew(dragon, 0, 1.75, Math.PI, 'drum', 0, 'beating the dragon drum'), robe: 0xe0a830, hat: 'cap' });
    people.add({ activity: new Crew(dragon, 0, -2.3, 0, 'steer', 0, 'steering the dragon boat'), robe: 0xd8342a, hat: 'hat' });
  }
  return walkers;
}
export { Washer, Fixed, smoothstep, sampanGeo, dragonGeo, buildRoute, koiGeos };
