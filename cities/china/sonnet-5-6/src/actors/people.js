// The inhabitants. ~250 tiny people, each posed every frame, drawn with instanced body parts.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { rng, clamp, lerp } from '../util/rng.js';
import { patch } from '../gfx/materials.js';
import { heightAt } from '../world/layout.js';

const SKIN = ['#e8b48c', '#d99c72', '#f0c4a0', '#c98a62', '#e2a883'];
const SHIRT = ['#d84a38', '#2f6f9f', '#e8b83a', '#3f8a68', '#eee8da', '#7a4a8a', '#e07a3a', '#48506a', '#c4607a', '#5a9ab0', '#8a3a2a'];
const PANTS = ['#2d3448', '#40362c', '#56606a', '#27435a', '#6a5a48', '#222222'];
const HAIR = ['#14100e', '#1d1612', '#2a1c14'];
const PHRASES = [
  ['汝好！', 'Lí-hó — hello!'],
  ['食饱未？', 'Have you eaten yet?'],
  ['来食茶！', 'Come, have some tea!'],
  ['爱拼才会赢', 'Strive, and you will win'],
  ['真水！', 'So pretty!'],
  ['慢慢行～', 'Take your time'],
  ['刺桐花开啦', 'The coral trees are blooming'],
  ['面线糊真好食', 'The noodle soup is so good'],
  ['来听南音', 'Come and hear the nanyin'],
  ['多谢！', 'Thank you!'],
];

/* ------------------------------------------------------------------ geometry */
function paintGeo(g, color) {
  const c = new THREE.Color(color);
  const n = g.attributes.position.count;
  const a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  return g;
}
function joined(list) {
  const prepared = list.map(([g, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0]) => {
    let gg = g.index ? g.toNonIndexed() : g.clone();
    gg.deleteAttribute('uv');
    const m = new THREE.Matrix4().compose(
      new THREE.Vector3(x, y, z),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)),
      new THREE.Vector3(1, 1, 1),
    );
    gg.applyMatrix4(m);
    return paintGeo(gg, color);
  });
  return mergeGeometries(prepared);
}
const cyl = (rt, rb, h, seg = 7) => new THREE.CylinderGeometry(rt, rb, h, seg);
const sph = (r, ws = 9, hs = 7) => new THREE.SphereGeometry(r, ws, hs);
const bx = (w, h, d) => new THREE.BoxGeometry(w, h, d);

function geometries() {
  const W = '#ffffff';
  const thigh = joined([[cyl(0.082, 0.07, 0.25), W, 0, -0.12, 0]]);
  const shin = joined([
    [cyl(0.066, 0.055, 0.22), W, 0, -0.11, 0],
    [bx(0.11, 0.07, 0.17), '#3a2e28', 0, -0.225, 0.03],
  ]);
  const torso = joined([
    [cyl(0.135, 0.165, 0.4, 8), W, 0, 0.21, 0],
    [sph(0.135, 8, 5), W, 0, 0.39, 0],
  ]);
  const skirt = joined([[cyl(0.15, 0.25, 0.3, 9), W, 0, -0.11, 0]]);
  const arm = joined([[cyl(0.062, 0.048, 0.32, 6), W, 0, -0.14, 0]]);
  const hand = joined([[sph(0.055, 6, 5), W, 0, -0.335, 0]]);
  const head = joined([[sph(0.18, 10, 7), W, 0, 0.14, 0]]);
  const eyes = joined([
    [sph(0.024, 5, 4), '#1a100c', -0.065, 0.15, 0.17],
    [sph(0.024, 5, 4), '#1a100c', 0.065, 0.15, 0.17],
    [sph(0.03, 5, 3), '#e8776a', -0.11, 0.09, 0.14],
    [sph(0.03, 5, 3), '#e8776a', 0.11, 0.09, 0.14],
  ]);
  const hair = joined([[new THREE.SphereGeometry(0.19, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.55), W, 0, 0.155, -0.018, -0.35, 0, 0]]);
  const bun = joined([[sph(0.1, 8, 6), W, 0, 0.29, -0.11]]);
  const hat = joined([
    [new THREE.ConeGeometry(0.34, 0.17, 14), '#d8b872', 0, 0.36, 0],
    [cyl(0.34, 0.34, 0.015, 14), '#b8975a', 0, 0.275, 0],
  ]);
  // 簪花围: rings of blossoms around a bun
  const fl = [];
  const cols = ['#e8352a', '#f7a3b8', '#ffd23a', '#ffffff', '#ff6a9a', '#f57a1f', '#c43a8a'];
  for (let ring = 0; ring < 2; ring++)
    for (let i = 0; i < 11; i++) {
      const a = (i / 11) * Math.PI * 2 + ring * 0.3;
      const r = ring ? 0.15 : 0.205;
      fl.push([sph(ring ? 0.058 : 0.065, 5, 4), cols[(i * 3 + ring * 2) % cols.length], Math.cos(a) * r, 0.27 + ring * 0.085 + Math.sin(a) * 0.035, Math.sin(a) * r - 0.06]);
    }
  fl.push([sph(0.1, 7, 5), '#1a120e', 0, 0.3, -0.08]);
  fl.push([cyl(0.01, 0.01, 0.42, 4), '#f0d27a', 0, 0.36, -0.08, 0, 0, 1.2]);
  const crown = joined(fl);
  const headband = joined([[new THREE.TorusGeometry(0.175, 0.03, 5, 14), '#d8321e', 0, 0.22, 0, Math.PI / 2, 0, 0], [sph(0.04, 5, 4), '#f0c23a', 0, 0.23, 0.18]]);

  const props = {
    pipa: joined([
      [new THREE.SphereGeometry(0.16, 10, 8).scale(0.85, 1.15, 0.35), '#a8682e', 0, 0, 0],
      [bx(0.05, 0.34, 0.03), '#4a2c14', 0, 0.3, 0.01],
      [sph(0.035, 6, 5), '#e8c25a', 0, 0.49, 0.01],
      [bx(0.012, 0.42, 0.012), '#f4ead0', 0, 0.1, 0.065],
    ]),
    xiao: joined([[cyl(0.022, 0.026, 0.55, 6), '#b89a4a', 0, 0, 0]]),
    paiban: joined([
      [bx(0.06, 0.22, 0.025), '#7a2c18', -0.03, 0, 0, 0, 0, 0.15],
      [bx(0.06, 0.22, 0.025), '#8a3420', 0.03, 0, 0, 0, 0, -0.15],
    ]),
    erxian: joined([
      [cyl(0.085, 0.085, 0.12, 8), '#6a3a1c', 0, -0.05, 0, Math.PI / 2, 0, 0],
      [cyl(0.016, 0.016, 0.55, 5), '#3a2010', 0, 0.2, 0],
    ]),
    sanxian: joined([
      [bx(0.16, 0.18, 0.07), '#6a2c18', 0, 0, 0],
      [cyl(0.018, 0.018, 0.55, 5), '#3a2010', 0, 0.32, 0],
    ]),
    broom: joined([
      [cyl(0.014, 0.014, 0.85, 5), '#8a6a3a', 0, -0.15, 0],
      [new THREE.ConeGeometry(0.12, 0.3, 7), '#c8a85a', 0, -0.66, 0],
    ]),
    umbrella: joined([
      [cyl(0.012, 0.012, 0.75, 4), '#4a3a2a', 0, 0.26, 0],
      [new THREE.ConeGeometry(0.5, 0.17, 12), '#d8402c', 0, 0.66, 0],
      [new THREE.ConeGeometry(0.2, 0.1, 12), '#f2e2c0', 0, 0.71, 0],
    ]),
    phone: joined([[bx(0.16, 0.095, 0.02), '#151515'], [bx(0.13, 0.072, 0.005), '#8fd0ff', 0, 0, -0.012]]),
    incense: joined([
      [cyl(0.008, 0.008, 0.36, 3), '#b4452a', 0, 0.12, 0],
      [cyl(0.008, 0.008, 0.34, 3), '#b4452a', 0.03, 0.11, 0],
      [sph(0.018, 4, 3), '#ffa040', 0, 0.3, 0],
    ]),
    rod: joined([
      [cyl(0.008, 0.016, 1.7, 4), '#6a5020', 0, 0.34, 0.72, 1.15, 0, 0],
      [cyl(0.003, 0.003, 1.1, 3), '#eeeeee', 0, 0.1, 1.5],
    ]),
    basket: joined([
      [cyl(0.19, 0.13, 0.23, 9), '#a98245', 0, 0, 0],
      [sph(0.15, 7, 4).scale(1, 0.4, 1), '#cfc8b8', 0, 0.12, 0],
    ]),
    back: joined([
      [cyl(0.15, 0.11, 0.28, 8), '#a98245', 0, 0, 0],
      [sph(0.13, 7, 4).scale(1, 0.45, 1), '#5a9a3a', 0, 0.14, 0],
    ]),
    sticks: joined([
      [cyl(0.016, 0.016, 0.3, 4), '#d8b880', 0, 0, 0],
      [sph(0.035, 5, 4), '#c0301c', 0, 0.16, 0],
    ]),
  };
  return { thigh, shin, torso, skirt, arm, hand, head, eyes, hair, bun, hat, crown, headband, props };
}

/* ------------------------------------------------------------------- the crowd */
export class Crowd {
  constructor(scene, specs, { extraWalkers = [] } = {}) {
    this.people = specs.concat(extraWalkers).map((s, i) => this.init(s, i));
    const n = this.people.length;
    const G = geometries();
    const mat = patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82 }));
    this.group = new THREE.Group();
    this.group.name = 'people';
    const mk = (geo, count, cast = true) => {
      const m = new THREE.InstancedMesh(geo, mat, Math.max(1, count));
      m.castShadow = cast;
      m.receiveShadow = true;
      m.frustumCulled = false;
      m.count = count;
      this.group.add(m);
      return m;
    };
    // accessories are instanced only for their wearers: a hidden instance still costs the GPU its vertices
    const wears = {
      skirt: (p) => p.woman || p.robe,
      hair: (p) => !p.robe,
      bun: (p) => p.woman && p.headwear !== 'crown' && p.headwear !== 'hat',
      hat: (p) => p.headwear === 'hat',
      crown: (p) => p.headwear === 'crown',
      headband: (p) => p.headwear === 'headband',
    };
    const total = {};
    for (const p of this.people) p.slot = {};
    for (const k in wears) {
      total[k] = 0;
      for (const p of this.people) if (wears[k](p)) p.slot[k] = total[k]++;
    }
    this.parts = {
      thighL: mk(G.thigh, n), thighR: mk(G.thigh, n), shinL: mk(G.shin, n), shinR: mk(G.shin, n),
      torso: mk(G.torso, n), skirt: mk(G.skirt, total.skirt), armL: mk(G.arm, n), armR: mk(G.arm, n),
      handL: mk(G.hand, n, false), handR: mk(G.hand, n, false), head: mk(G.head, n), eyes: mk(G.eyes, n, false),
      hair: mk(G.hair, total.hair, false), bun: mk(G.bun, total.bun, false), hat: mk(G.hat, total.hat), crown: mk(G.crown, total.crown), headband: mk(G.headband, total.headband, false),
    };
    // props, one instanced mesh per kind
    this.propMeshes = {};
    const counts = {};
    for (const p of this.people) if (p.prop) counts[p.prop] = (counts[p.prop] || 0) + 1;
    for (const k in counts) this.propMeshes[k] = mk(G.props[k], counts[k]);
    const used = {};
    const zero = new THREE.Matrix4().makeScale(0, 0, 0);
    const col = new THREE.Color();
    this.people.forEach((p, i) => {
      const P = this.parts;
      const set = (mesh, c) => mesh.setColorAt(i, col.set(c));
      const wear = (k, c) => k in p.slot && P[k].setColorAt(p.slot[k], col.set(c));
      set(P.thighL, p.pants); set(P.thighR, p.pants); set(P.shinL, p.pants); set(P.shinR, p.pants);
      set(P.torso, p.shirt); set(P.armL, p.sleeve || p.shirt); set(P.armR, p.sleeve || p.shirt);
      set(P.handL, p.skin); set(P.handR, p.skin); set(P.head, p.skin); set(P.eyes, '#ffffff');
      wear('skirt', p.skirtColor || p.pants); wear('hair', p.hairColor); wear('bun', p.hairColor);
      wear('hat', '#ffffff'); wear('crown', '#ffffff'); wear('headband', '#ffffff');
      if (p.prop) {
        p.propIndex = used[p.prop] = (used[p.prop] ?? -1) + 1;
        this.propMeshes[p.prop].setColorAt(p.propIndex, col.set('#ffffff'));
      }
    });
    scene.add(this.group);

    this.flashes = [];
    this.m = { root: new THREE.Matrix4(), hip: new THREE.Matrix4(), torso: new THREE.Matrix4(), a: new THREE.Matrix4(), b: new THREE.Matrix4() };
    this.q = new THREE.Quaternion();
    this.e = new THREE.Euler();
    this.v = new THREE.Vector3();
    this.s = new THREE.Vector3();
    this.zero = zero;
  }

  init(spec, i) {
    const child = !!spec.child;
    const woman = spec.woman ?? (spec.xunpu || spec.flower || rng() < 0.45);
    const p = {
      ...spec,
      i,
      woman,
      phase: rng() * 6.28,
      tempo: rng.range(0.8, 1.2),
      scale: spec.scale ?? (child ? 0.72 : rng.range(0.95, 1.08)),
      skin: rng.pick(SKIN),
      shirt: spec.shirt ?? rng.pick(SHIRT),
      pants: rng.pick(PANTS),
      hairColor: spec.elder ? rng.pick(['#8d8a86', '#c8c5c0', '#55504c']) : rng.pick(HAIR),
      headwear: null,
      wave: 0,
      x0: spec.x,
      z0: spec.z,
      y0: spec.y,
      heading: spec.heading ?? 0,
      h0: spec.heading ?? 0,
      pause: 0,
      s: spec.offset ?? rng() * 100,
    };
    if (spec.flower) p.headwear = 'crown';
    else if (spec.farmer) p.headwear = 'hat';
    else if (rng() < 0.07) p.headwear = 'hat';
    if (spec.xunpu) {
      p.shirt = rng.pick(['#2f5f9a', '#c0392f', '#3a78b0']);
      p.pants = '#23283a';
    }
    if (spec.monk) {
      p.shirt = rng.pick(['#d9902a', '#8d8478', '#c4761f']);
      p.pants = p.shirt;
      p.skirtColor = p.shirt;
      p.hairColor = p.skin;
      p.woman = false;
      p.robe = true;
    }
    if (spec.behavior === 'dance' || spec.behavior === 'drum') {
      p.woman = false;
      p.shirt = p.skin;
      p.sleeve = p.skin;
      p.pants = spec.lead ? '#b8301f' : '#1f2436';
      p.headwear = 'headband';
    }
    if (spec.musician) p.shirt = rng.pick(['#8a2f4a', '#2f5a6a', '#6a3a7a', '#1f4a3a']);
    const prop = {
      play: spec.instrument, sweep: 'broom', photo: 'phone', pray: 'incense', fish: 'rod', drum: 'sticks',
    }[spec.behavior];
    p.prop = prop || (spec.umbrella ? 'umbrella' : spec.carry || null);
    if (p.prop === 'umbrella') p.headwear = null;
    if (p.path) {
      p.seg = [];
      let L = 0;
      for (let k = 1; k < p.path.length; k++) {
        const d = Math.hypot(p.path[k][0] - p.path[k - 1][0], p.path[k][1] - p.path[k - 1][1]);
        p.seg.push({ a: p.path[k - 1], b: p.path[k], s: L, d });
        L += d;
      }
      p.len = L;
    }
    return p;
  }

  walkStep(p, dt) {
    if (p.pause > 0) {
      p.pause -= dt;
    } else {
      p.s += p.speed * dt;
      if (!p.child && rng() < dt * 0.025) p.pause = rng.range(1.5, 4);
    }
    const L = p.len;
    let s, dir = 1;
    if (p.loop) s = p.s % L;
    else {
      const m = p.s % (L * 2);
      s = m < L ? m : L * 2 - m;
      dir = m < L ? 1 : -1;
    }
    let seg = p.seg[p.seg.length - 1];
    for (const q of p.seg) if (s >= q.s && s <= q.s + q.d) { seg = q; break; }
    const t = clamp((s - seg.s) / (seg.d || 1), 0, 1);
    p.x = lerp(seg.a[0], seg.b[0], t);
    p.z = lerp(seg.a[1], seg.b[1], t);
    const th = Math.atan2((seg.b[0] - seg.a[0]) * dir, (seg.b[1] - seg.a[1]) * dir);
    let d = th - p.heading;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    p.heading += d * Math.min(1, dt * 7);
    if (p.y0 === undefined || p.ground) p.y = Math.max(0.02, heightAt(p.x, p.z));
  }

  poke(i) {
    const p = this.people[i];
    if (!p) return null;
    p.wave = 3.2;
    p.pause = 3.2;
    const phrase = PHRASES[Math.floor(rng() * PHRASES.length)];
    return { person: p, phrase };
  }

  /** world position above someone's head */
  headPos(p, out) {
    return out.set(p.x, (p.cy ?? p.y) + 1.35 * p.scale, p.z);
  }

  update(t, dt, camPos) {
    const P = this.parts;
    this.flashes.length = 0;
    for (const p of this.people) {
      const i = p.i;
      let hipH = p.robe ? 0.46 : 0.47;
      let lean = 0, thL = 0, thR = 0, shL = 0, shR = 0, aLx = 0, aLz = 0.12, aRx = 0, aRz = -0.12, headX = 0, headY = 0, bounce = 0, yaw = 0;
      const ph = t * p.tempo + p.phase;
      let x = p.x, z = p.z, y = p.y;
      let propM = null;

      const sit = () => {
        const seat = p.seat ?? 0.38;
        hipH = seat + 0.06;
        thL = thR = -1.48;
        shL = shR = 1.45;
        aLx = aRx = -0.55;
      };

      switch (p.behavior) {
        case 'walk': {
          this.walkStep(p, dt);
          x = p.x; z = p.z; y = p.y;
          if (p.pause <= 0) {
            const w = (p.s * 5.2) / p.scale;
            thL = Math.sin(w) * 0.55;
            thR = -thL;
            shL = Math.max(0, -Math.cos(w)) * 0.75;
            shR = Math.max(0, Math.cos(w)) * 0.75;
            aLx = -thL * 0.8;
            aRx = -thR * 0.8;
            bounce = Math.abs(Math.cos(w)) * 0.035;
            if (p.child) lean = 0.18;
          } else headY = Math.sin(ph * 1.3) * 0.7;
          break;
        }
        case 'sit':
          sit();
          {
            const sip = Math.max(0, Math.sin(ph * 0.55) - 0.8) * 5;
            aRx = -0.6 - sip * 1.4;
            headX = -sip * 0.2;
            headY = Math.sin(ph * 0.7) * 0.4;
            aLx = -0.6 + Math.sin(ph * 1.7) * 0.08;
          }
          break;
        case 'watch':
          if (!p.stand) sit();
          {
            const clap = Math.sin(t * 0.21 + p.phase * 0.2) > 0.82;
            if (clap) {
              aLx = aRx = -1.25;
              const c = Math.abs(Math.sin(t * 13 + p.phase));
              aLz = -0.35 * c + 0.1;
              aRz = 0.35 * c - 0.1;
            }
            headX = Math.sin(ph * 2) * 0.08;
            bounce = p.child ? Math.max(0, Math.sin(ph * 3)) * 0.03 : 0;
          }
          break;
        case 'play':
          sit();
          headX = 0.1 + Math.sin(ph * 1.6) * 0.1;
          lean = Math.sin(ph * 0.8) * 0.07;
          aLx = -1.2; aRx = -0.95;
          aLz = -0.2; aRz = 0.25;
          if (p.instrument === 'pipa') { aLx = -1.55 + Math.sin(ph * 2.3) * 0.12; aRx = -0.85 + Math.sin(ph * 7) * 0.12; }
          else if (p.instrument === 'xiao') { aLx = -1.35; aRx = -1.0; aLz = -0.3; aRz = 0.3; headX = 0.18; }
          else if (p.instrument === 'paiban') { const c = Math.max(0, Math.sin(ph * 2.2)) ** 6; aLx = aRx = -1.35; aLz = -0.35 - c * 0.15; aRz = 0.35 + c * 0.15; }
          else aRx = -0.9 + Math.sin(ph * 4) * 0.2;
          propM = p.instrument;
          break;
        case 'pray': {
          const cyc = (ph * 0.45) % 3;
          const bow = cyc < 1.4 ? Math.sin((cyc / 1.4) * Math.PI * 2 - Math.PI / 2) * 0.5 + 0.5 : 0;
          lean = bow * 0.75;
          aLx = aRx = -1.3 - bow * 0.2;
          aLz = -0.3; aRz = 0.3;
          headX = bow * 0.2;
          break;
        }
        case 'sweep':
          yaw = Math.sin(ph * 1.8) * 0.38;
          lean = 0.24;
          aLx = -0.95 + Math.sin(ph * 1.8) * 0.2;
          aRx = -0.65 - Math.sin(ph * 1.8) * 0.2;
          aLz = -0.25; aRz = 0.2;
          break;
        case 'sell':
          aRx = -1.0 + Math.sin(ph * 2.2) * 0.5;
          aLx = -0.5 + Math.sin(ph * 1.4 + 2) * 0.3;
          headY = Math.sin(ph * 0.6) * 0.5;
          yaw = Math.sin(ph * 0.4) * 0.15;
          break;
        case 'stand':
          headY = Math.sin(ph * 0.5) * 0.6;
          aRx = Math.max(0, Math.sin(ph * 0.4) - 0.6) * -2.4;
          yaw = Math.sin(ph * 0.23) * 0.2;
          aLx = Math.sin(ph) * 0.04;
          break;
        case 'pick': {
          const up = Math.sin(ph * 0.3) > 0.85;
          lean = up ? 0.05 : 0.6;
          thL = thR = up ? 0 : -0.45;
          shL = shR = up ? 0 : 0.6;
          hipH = up ? 0.47 : 0.4;
          aLx = up ? -0.2 : -1.25 + Math.sin(ph * 4) * 0.35;
          aRx = up ? -2.3 : -1.25 - Math.sin(ph * 4) * 0.35;
          break;
        }
        case 'shuck':
          sit();
          lean = 0.22;
          aLx = -1.05;
          aRx = -1.05 + Math.sin(ph * 6) * 0.22;
          aLz = -0.15; aRz = 0.15;
          headX = 0.2;
          headY = Math.sin(ph * 0.3) > 0.7 ? 0.7 : 0;
          break;
        case 'photo': {
          aLx = aRx = -1.55;
          aLz = -0.38; aRz = 0.38;
          yaw = Math.sin(ph * 0.35) * 0.18;
          bounce = -Math.max(0, Math.sin(ph * 0.5)) * 0.05;
          if ((t + p.phase) % 4.4 < dt * 1.5) this.flashes.push(p);
          break;
        }
        case 'pose': {
          const k = Math.floor((t + p.phase) / 3.2) % 3;
          if (k === 0) { aRx = -2.6; aRz = -0.55; }
          else if (k === 1) { aLx = -0.4; aRx = -0.4; aLz = 0.6; aRz = -0.6; yaw = 0.5; }
          else { aLx = -1.9; aLz = -0.55; headY = 0.35; yaw = -0.35; }
          headX = -0.05;
          break;
        }
        case 'taichi': {
          const k = t * 0.55;
          yaw = Math.sin(k) * 0.65;
          aLx = -1.2 + Math.sin(k * 2) * 0.5;
          aRx = -1.2 - Math.sin(k * 2) * 0.5;
          aLz = 0.35 + Math.cos(k) * 0.35;
          aRz = -0.35 + Math.cos(k) * 0.35;
          thL = -0.3 - Math.sin(k) * 0.18;
          thR = -0.3 + Math.sin(k) * 0.18;
          shL = shR = 0.55;
          hipH = 0.42;
          break;
        }
        case 'fish':
          sit();
          aLx = aRx = -1.05;
          aLz = -0.2; aRz = 0.2;
          headY = Math.sin(ph * 0.3) * 0.3;
          if (Math.sin(t * 0.37 + p.phase * 3) > 0.985) aLx = aRx = -2.0;
          break;
        case 'drum': {
          const beat = t * 4.2;
          aLx = -1.1 - Math.max(0, Math.sin(beat)) * 1.1;
          aRx = -1.1 - Math.max(0, -Math.sin(beat)) * 1.1;
          lean = 0.12;
          bounce = Math.abs(Math.sin(beat)) * 0.03;
          break;
        }
        case 'dance': {
          const beat = t * 4.2 + (p.lead ? 0 : Math.floor(p.angle * 2) * 0.05);
          const a = p.angle + t * 0.22;
          x = p.center[0] + Math.cos(a) * p.radius;
          z = p.center[1] + Math.sin(a) * p.radius;
          p.heading = p.lead ? t * 0.6 : Math.atan2(-Math.sin(a), Math.cos(a)) + Math.sin(t * 2.1) * 0.6 - 0.2;
          p.x = x; p.z = z;
          const sq = 0.5 + 0.5 * Math.sin(beat);
          hipH = 0.47 - sq * 0.09;
          thL = -sq * 0.55; thR = -sq * 0.55;
          shL = shR = sq * 0.95;
          const k = Math.sin(beat * 0.5);
          aLx = k > 0 ? -1.2 : -0.3 - sq * 1.6;
          aRx = k > 0 ? -0.3 - sq * 1.6 : -1.2;
          aLz = k > 0 ? -0.55 : 0.4;
          aRz = k > 0 ? -0.4 : 0.55;
          headY = Math.sin(beat * 0.5) * 0.45;
          headX = Math.sin(beat) * 0.12;
          lean = 0.12 * sq;
          break;
        }
        default:
          break;
      }

      if (p.wave > 0) {
        p.wave -= dt;
        aRx = -0.2;
        aRz = -2.6 + Math.sin(t * 11) * 0.35;
        if (camPos) {
          const th = Math.atan2(camPos.x - x, camPos.z - z);
          let d = th - (p.heading + yaw);
          d = Math.atan2(Math.sin(d), Math.cos(d));
          headY = clamp(d, -1.3, 1.3);
        }
        headX = -0.15;
        bounce += Math.abs(Math.sin(t * 7)) * 0.05;
      }
      p.cy = y;
      this.pose(i, p, x, y + bounce, z, p.heading + yaw, hipH, lean, thL, thR, shL, shR, aLx, aLz, aRx, aRz, headX, headY, propM);
    }
    for (const k in P) P[k].instanceMatrix.needsUpdate = true;
    for (const k in this.propMeshes) this.propMeshes[k].instanceMatrix.needsUpdate = true;
  }

  compose(out, parent, x, y, z, rx, ry, rz, sx = 1, sy = 1, sz = 1) {
    this.e.set(rx, ry, rz, 'YXZ');
    this.q.setFromEuler(this.e);
    out.compose(this.v.set(x, y, z), this.q, this.s.set(sx, sy, sz));
    if (parent) out.premultiply(parent);
    return out;
  }

  pose(i, p, x, y, z, h, hipH, lean, thL, thR, shL, shR, aLx, aLz, aRx, aRz, headX, headY, propM) {
    const P = this.parts;
    const { root, torso, a, b } = this.m;
    const S = p.scale * 1.06;
    this.compose(root, null, x, y, z, 0, h, 0, S, S, S);
    // legs
    const legs = [[P.thighL, P.shinL, -0.08, thL, shL], [P.thighR, P.shinR, 0.08, thR, shR]];
    for (const [th, sh, ox, r1, r2] of legs) {
      this.compose(a, root, ox, hipH, 0, r1, 0, 0);
      th.setMatrixAt(i, a);
      this.compose(b, a, 0, -0.235, 0, r2, 0, 0);
      sh.setMatrixAt(i, b);
    }
    this.compose(torso, root, 0, hipH, 0, lean, 0, 0);
    P.torso.setMatrixAt(i, torso);
    if ('skirt' in p.slot) {
      const sitting = thL < -1;
      this.compose(a, root, 0, hipH, sitting ? 0.08 : 0, sitting ? -1.3 : (thL + thR) * 0.3, 0, 0, 1, p.robe ? 1.25 : sitting ? 0.8 : 1, 1);
      P.skirt.setMatrixAt(p.slot.skirt, a);
    }
    const arms = [[P.armL, P.handL, -0.185, aLx, aLz], [P.armR, P.handR, 0.185, aRx, aRz]];
    for (const [arm, hand, ox, rx, rz] of arms) {
      // aLz>0 means "away from the body" for the left arm, aRz<0 for the right
      this.compose(a, torso, ox, 0.36, 0, rx, 0, -rz);
      arm.setMatrixAt(i, a);
      hand.setMatrixAt(i, a);
    }
    this.compose(b, torso, 0, 0.42, 0, headX, headY, 0);
    P.head.setMatrixAt(i, b);
    P.eyes.setMatrixAt(i, b);
    for (const k of ['hair', 'bun', 'hat', 'crown', 'headband']) if (k in p.slot) P[k].setMatrixAt(p.slot[k], b);

    if (p.prop) {
      const m = this.propMeshes[p.prop];
      let M = null;
      switch (p.prop) {
        case 'pipa': M = this.compose(a, torso, 0.02, 0.14, 0.26, -0.15, 0, 0.35); break;
        case 'xiao': M = this.compose(a, torso, 0, 0.27, 0.31, -0.55, 0, 0); break;
        case 'paiban': M = this.compose(a, torso, 0, 0.17, 0.33, 0, 0, 0); break;
        case 'erxian': M = this.compose(a, torso, -0.08, 0.06, 0.29, -0.12, 0, 0.1); break;
        case 'sanxian': M = this.compose(a, torso, 0.04, 0.12, 0.27, 0, 0, 1.0); break;
        case 'broom': M = this.compose(a, root, 0.02, 0.77, 0.37, -0.45, 0, 0); break;
        case 'phone': M = this.compose(a, torso, 0, 0.45, 0.36, 0, 0, 0); break;
        case 'incense': M = this.compose(a, torso, 0, 0.29, 0.32, -0.15 + lean * 0.3, 0, 0); break;
        case 'rod': M = this.compose(a, torso, 0, 0.17, 0.25, aLx + 1.05, 0, 0); break;
        case 'umbrella': M = this.compose(a, torso, 0.17, 0.2, 0.12, -0.08, 0, -0.14); break;
        case 'basket': M = this.compose(a, torso, 0.27, 0.0, 0.06, 0, 0, 0); break;
        case 'back': M = this.compose(a, torso, 0, 0.2, -0.24, 0, 0, 0); break;
        case 'sticks': M = this.compose(a, torso, 0.15, 0.2, 0.34, aRx + 2.4, 0, 0); break;
        default: M = this.zero;
      }
      m.setMatrixAt(p.propIndex, M);
    }
    void propM;
  }
}

/** strollers who wander the streets of the city */
export function walkers() {
  const out = [];
  const add = (path, n, o = {}) => {
    for (let i = 0; i < n; i++) {
      const child = o.child ?? rng() < 0.1;
      out.push({
        behavior: 'walk',
        path,
        x: path[0][0],
        z: path[0][1],
        y: o.y,
        ground: o.y === undefined,
        offset: rng() * 400,
        speed: child ? rng.range(1.0, 1.5) : rng.range(0.55, 1.0),
        child,
        flower: o.flower ?? rng() < 0.12,
        umbrella: rng() < (o.umbrella ?? 0.05),
        monk: o.monk,
        carry: rng() < 0.1 ? 'basket' : undefined,
        loop: o.loop,
      });
    }
  };
  // West Street: both pavements, the busiest place in town
  add([[-61, -2.75], [12, -2.75]], 13);
  add([[-61, 2.75], [12, 2.75]], 13);
  add([[-60, -2.35], [-30, -2.5], [-30, -9], [-30, -19]], 4);
  // Zhongshan Road arcades
  add([[16.7, -31], [16.7, -8]], 5, { umbrella: 0.2 });
  add([[23.3, -31], [23.3, -8]], 5);
  add([[16.7, 8], [16.7, 30]], 5);
  add([[23.3, 8], [23.3, 30]], 5);
  // temple courtyard
  add([[-42, -19], [-36, -11], [-24, -11], [-18, -19], [-24, -20], [-36, -20], [-42, -19]], 6, { monk: true, child: false, flower: false, loop: true, y: 0.05 });
  add([[-19, -11], [-12, -10.8], [-5.6, -14], [-5.6, -26], [-18, -32], [-22, -20], [-19, -11]], 5, { loop: true, y: 0.05 });
  add([[-41, -11], [-55, -14], [-55, -26], [-44, -26], [-41, -11]], 4, { loop: true, y: 0.05 });
  // waterfront promenade
  add([[-72, 35.4], [-30, 35.4], [26, 35.4]], 12);
  // lanes
  add([[-55, 3], [-55, 31]], 2);
  add([[-42, 3], [-42, 31]], 3);
  add([[-16, 3], [-16, 31]], 3);
  add([[-54, 10.2], [13, 10.2]], 5);
  add([[-66, 3], [-72, 3], [-72, 30]], 2);
  // pond garden
  add([[31, -12], [36, -17], [36.5, -26], [42, -28.6], [50, -28.6], [57, -25], [58, -14], [50, -10], [36, -10], [31, -12]], 7, { loop: true });
  // Tumen Street
  add([[29, 19.7], [61, 19.7]], 6);
  add([[29, 25], [55, 25]], 5);
  // to Laozi
  add([[-30, -35], [-30, -37], [-33, -40], [-42, -41], [-42, -44], [-39, -45]], 4, { flower: false, umbrella: 0 });
  // east quarter and Xunpu
  add([[64.5, -18], [86, -18]], 3, { flower: true });
  add([[64.5, -30], [64.5, -3]], 2);
  add([[66, 54], [75, 54], [76, 49], [84, 55]], 3, { flower: true });
  // children chasing
  add([[-37.6, 13], [-33, 14], [-33.5, 20], [-39, 17], [-37.6, 13]], 3, { child: true, loop: true, flower: false });
  return out;
}
