// Egrets (the city's neighbours across the water), temple pigeons, cats, dogs, ducks,
// jumping fish, butterflies and one patient water buffalo.
import * as THREE from 'three';
import { rng, clamp } from '../util/rng.js';
import { Builder } from '../util/geo.js';
import { WATER_Y, POND, heightAt, waterSDF } from '../world/layout.js';
import { Path } from './paths.js';

function built(materials, fn, cast = true) {
  const b = new Builder();
  b.jitter = 0.03;
  fn(b);
  return b.build(materials, { cast, receive: false });
}

function birdModel(materials, { body, wing, beak, neck = 0.5, s = 1 }) {
  const root = new THREE.Group();
  root.add(
    built(materials, (b) => {
      b.sphere(0.26, 0, 0, 0, body, { sz: 1.75, sy: 0.85 });
      b.rod([0, 0.08, 0.35], [0, 0.08 + neck * 0.35, 0.35 + neck * 0.75], 0.07, body);
      b.sphere(0.11, 0, 0.1 + neck * 0.37, 0.38 + neck * 0.77, body, { ws: 8, hs: 6 });
      b.cone(0.035, 0.3, 0, 0.09 + neck * 0.36, 0.58 + neck * 0.8, beak, { rx: Math.PI / 2, seg: 5 });
      for (const k of [-1, 1]) {
        b.rod([k * 0.07, -0.12, -0.25], [k * 0.08, -0.16, -0.85 - neck * 0.2], 0.018, beak);
        b.sphere(0.018, k * 0.075, 0.14 + neck * 0.37, 0.45 + neck * 0.77, '#111', { ws: 4, hs: 3 });
      }
      b.tris([[-0.14, 0, -0.35], [0.14, 0, -0.35], [0, 0.02, -0.75]], body);
      b.tris([[0.14, -0.01, -0.35], [-0.14, -0.01, -0.35], [0, 0.01, -0.75]], body);
    }),
  );
  const wings = [-1, 1].map((k) => {
    const g = built(materials, (b) => {
      const P = [[0, 0.02, 0.22], [k * 0.75, 0.04, 0.16], [k * 1.35, 0, -0.18], [k * 0.7, 0.01, -0.2], [0, 0.02, -0.18]];
      for (const [i, j, m] of [[0, 1, 3], [1, 2, 3], [0, 3, 4]]) {
        b.tris([P[i], P[j], P[m]], wing);
        b.tris([P[i], P[m], P[j]], wing);
      }
    });
    g.position.set(k * 0.12, 0.08, 0);
    root.add(g);
    return g;
  });
  root.scale.setScalar(s);
  root.userData.wings = wings;
  return root;
}

export class Fauna {
  constructor(scene, materials, info) {
    this.group = new THREE.Group();
    this.group.name = 'fauna';
    scene.add(this.group);
    const add = (o) => (this.group.add(o), o);

    /* egrets */
    this.egrets = [];
    const orbits = [
      [46, 46, 20, 12, 9], [34, 52, 26, 10, 7], [-40, 50, 30, 14, 8], [-10, 44, 40, 20, 14], [60, 20, 18, 16, 10], [-58, -30, 16, 14, 18], [70, 50, 14, 16, 8], [0, 10, 62, 36, 30],
    ];
    orbits.forEach(([cx, cz, rx, rz, h], i) => {
      const n = i === 3 || i === 0 ? 3 : 1;
      for (let k = 0; k < n; k++) {
        const m = add(birdModel(materials, { body: '#f8f7f2', wing: '#fdfcf8', beak: '#e0a32a', neck: 0.55, s: 0.95 }));
        this.egrets.push({ m, cx, cz, rx, rz, h: h + k * 0.6, a: i * 1.7 - k * 0.12, sp: rng.range(3.2, 4.4) / Math.max(rx, rz), off: k, ph: rng() * 6 });
      }
    });
    this.waders = [];
    for (const [x, z] of [[33, 41], [29.5, 42], [59, 44], [57, 47], [63, 36], [66, 28], [-60, 40.8], [-4, 41.6], [45.5, -18.5]]) {
      const m = add(birdModel(materials, { body: '#f8f7f2', wing: '#f1efe8', beak: '#e0a32a', neck: 0.75, s: 0.85 }));
      m.userData.wings.forEach((w, i) => {
        w.scale.set(0.2, 1, 0.9);
        w.rotation.z = i ? -0.1 : 0.1;
      });
      const legs = built(materials, (b) => {
        for (const k of [-1, 1]) b.rod([x + k * 0.08, WATER_Y - 0.1, z], [x + k * 0.06, WATER_Y + 0.55, z], 0.02, '#2a2620');
      });
      add(legs);
      const heading = rng() * 6.3;
      m.position.set(x, WATER_Y + 0.72, z);
      m.rotation.y = heading;
      this.waders.push({ m, ph: rng() * 6.3, heading });
    }

    /* temple pigeons */
    this.pigeons = [];
    for (let i = 0; i < 18; i++) {
      const col = rng.pick(['#8c929c', '#a9aeb6', '#6f747e', '#e8e8e6', '#9a8f86']);
      const m = add(birdModel(materials, { body: col, wing: col, beak: '#d0743a', neck: 0.18, s: 0.55 }));
      const home = { x: -30 + rng.range(-6.5, 6.5), z: -12 + rng.range(-2.6, 2.2) };
      this.pigeons.push({ m, home, x: home.x, z: home.z, tx: home.x, tz: home.z, ph: rng() * 6.3, heading: rng() * 6.3, delay: 0 });
    }
    this.flight = -1;
    this.nextFlight = 25;

    /* cats */
    this.cats = info.cats.map((c, i) => {
      const fur = ['#e39238', '#3a3532', '#e8e2d8', '#a8896a', '#d8a860'][i % 5];
      const g = add(new THREE.Group());
      const body = built(materials, (b) => {
        b.sphere(0.3, 0, 0.2, 0, fur, { sx: 1, sy: 0.72, sz: 1.35 });
        for (let k = -1; k <= 1; k++) b.torus(0.25, 0.022, 0, 0.22, k * 0.17, '#5a3a20', { arc: Math.PI, sy: 0.8 });
      });
      const head = built(materials, (b) => {
        b.sphere(0.19, 0, 0, 0, fur, { sy: 0.9 });
        for (const k of [-1, 1]) {
          b.cone(0.075, 0.15, k * 0.11, 0.18, 0, fur, { seg: 4 });
          b.sphere(0.025, k * 0.07, 0.02, 0.175, '#2a2418', { ws: 5, hs: 4, sy: c.sleep ? 0.25 : 1 });
        }
        b.sphere(0.022, 0, -0.04, 0.19, '#e8847a', { ws: 5, hs: 4 });
        b.sphere(0.07, 0, -0.07, 0.14, '#f4eee2', { ws: 7, hs: 5, sy: 0.7 });
      });
      head.position.set(0, 0.3, 0.36);
      const tail = built(materials, (b) => {
        let p = [0, 0, 0];
        for (let k = 1; k <= 6; k++) {
          const q = [Math.sin(k * 0.45) * 0.28, k * 0.02, -k * 0.09 + Math.pow(k / 6, 2) * 0.22];
          b.rod(p, q, 0.055, k > 4 ? '#5a3a20' : fur);
          p = q;
        }
      });
      tail.position.set(0, 0.15, -0.36);
      g.add(body, head, tail);
      g.position.set(c.x, c.y, c.z);
      g.rotation.y = rng.range(-1, 1);
      g.scale.setScalar(1.05);
      g.userData = { cat: i };
      return { g, head, tail, base: c.y, sleep: c.sleep, wake: 0 };
    });

    /* dogs */
    const dogPaths = [
      new Path([[-38.2, 12.6], [-33, 13.4], [-33, 20.4], [-39.6, 17.5]], { radius: 2 }),
      new Path([[-66, 35.8], [-30, 36.2], [-30, 35.4], [-66, 35]], { radius: 0.5 }),
      new Path([[30, -10.5], [36, -10.5], [36.4, -16], [31, -13]], { radius: 2 }),
    ];
    this.dogs = dogPaths.map((path, i) => {
      const fur = ['#d8a050', '#f0e6d4', '#4a3a30'][i];
      const g = add(new THREE.Group());
      g.add(
        built(materials, (b) => {
          b.sphere(0.24, 0, 0.42, 0, fur, { sz: 1.6, sy: 0.9 });
          b.sphere(0.17, 0, 0.66, 0.4, fur);
          b.box(0.13, 0.11, 0.18, 0, 0.6, 0.56, fur);
          b.sphere(0.035, 0, 0.64, 0.66, '#1a1410', { ws: 5, hs: 4 });
          for (const k of [-1, 1]) {
            b.sphere(0.025, k * 0.07, 0.71, 0.54, '#1a1410', { ws: 4, hs: 3 });
            b.cone(0.07, 0.17, k * 0.11, 0.83, 0.36, fur, { seg: 4 });
          }
          b.torus(0.12, 0.04, 0, 0.66, -0.42, fur, { ry: Math.PI / 2, arc: Math.PI * 1.3 });
          b.torus(0.13, 0.025, 0, 0.56, 0.3, '#c9361f', { rx: 1.2 });
        }),
      );
      const legs = [[-0.12, 0.24], [0.12, 0.24], [-0.12, -0.26], [0.12, -0.26]].map(([x, z]) => {
        const l = built(materials, (b) => b.rod([0, 0, 0], [0, -0.34, 0], 0.052, fur));
        l.position.set(x, 0.36, z);
        g.add(l);
        return l;
      });
      return { g, path, legs, s: i * 7, speed: 1.3 + i * 0.25 };
    });

    /* ducks */
    this.ducks = [];
    const duck = (x, z, rx, rz) => {
      const white = rng() < 0.5;
      const m = add(
        built(materials, (b) => {
          b.sphere(0.24, 0, 0.1, 0, white ? '#f6f3ea' : '#8a6a46', { sz: 1.5, sy: 0.75 });
          b.sphere(0.12, 0, 0.34, 0.25, white ? '#f6f3ea' : '#2f6a4a', { ws: 8, hs: 6 });
          b.box(0.09, 0.035, 0.13, 0, 0.31, 0.39, '#f0a020');
          for (const k of [-1, 1]) b.sphere(0.02, k * 0.07, 0.37, 0.33, '#111', { ws: 4, hs: 3 });
          b.cone(0.09, 0.2, 0, 0.17, -0.34, white ? '#f6f3ea' : '#6a4a30', { rx: -2.1, seg: 5 });
        }, false),
      );
      this.ducks.push({ m, x, z, rx, rz, a: rng() * 6.3, sp: rng.range(0.15, 0.3) * (rng() < 0.5 ? -1 : 1), acc: 0 });
    };
    for (let i = 0; i < 4; i++) duck(POND.x - 4.5 + rng.range(-0.4, 0.4), POND.z + 0.5, 2 + i * 0.25, 3 + i * 0.3);
    for (let i = 0; i < 4; i++) duck(-67.3, -16 - i * 1.3, 0.8, 4);
    for (let i = 0; i < 3; i++) duck(-68.5 + i * 0.2, 21 + i * 1.6, 0.7, 2.6);

    /* leaping fish */
    this.fish = Array.from({ length: 3 }, () => {
      const m = add(
        built(materials, (b) => {
          b.sphere(0.2, 0, 0, 0, '#e8763a', { sz: 2, sx: 0.55, b: 'gloss' });
          b.tris([[0, 0, -0.34], [0, 0.22, -0.62], [0, -0.22, -0.62]], '#f09a50', { b: 'gloss' });
          b.tris([[0, 0, -0.34], [0, -0.22, -0.62], [0, 0.22, -0.62]], '#f09a50', { b: 'gloss' });
        }, false),
      );
      m.visible = false;
      return { m, t: -1, wait: rng.range(1, 8) };
    });

    /* butterflies */
    const bg = new THREE.PlaneGeometry(0.16, 0.2);
    bg.translate(0.09, 0, 0);
    bg.rotateX(-Math.PI / 2);
    this.wingsMesh = new THREE.InstancedMesh(bg, new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.6 }), 60);
    this.wingsMesh.frustumCulled = false;
    const spots = [[-60, 24], [-46, -10], [34, -12], [55, -31], [-20, 22], [70, -16], [-35, 14], [20, -38]];
    this.flies = Array.from({ length: 30 }, (_, i) => {
      const [x, z] = spots[i % spots.length];
      const c = new THREE.Color(rng.pick(['#ffd23a', '#ff7ab0', '#ffffff', '#7ac8ff', '#ff9a3a']));
      this.wingsMesh.setColorAt(i * 2, c);
      this.wingsMesh.setColorAt(i * 2 + 1, c);
      return { x: x + rng.range(-3, 3), z: z + rng.range(-3, 3), ph: rng() * 30 };
    });
    this.group.add(this.wingsMesh);
    this.d = new THREE.Object3D();

    /* water buffalo */
    const buf = info.buffalo;
    const bg2 = add(new THREE.Group());
    bg2.add(
      built(materials, (b) => {
        b.sphere(0.7, 0, 0.85, 0, '#4a4440', { sz: 1.6, sy: 0.9 });
        for (const x of [-0.38, 0.38]) for (const z of [-0.65, 0.65]) b.cyl(0.13, 0.1, 0.8, 7, x, 0.35, z, '#3c3734');
        b.rod([0, 1.1, -1.05], [0.1, 0.4, -1.3], 0.045, '#2c2825');
      }),
    );
    const bh = built(materials, (b) => {
      b.sphere(0.36, 0, 0, 0.3, '#4a4440', { sz: 1.3, sy: 0.85 });
      b.box(0.34, 0.24, 0.24, 0, -0.1, 0.74, '#5c534c');
      for (const k of [-1, 1]) {
        b.torus(0.42, 0.07, k * 0.45, 0.3, 0.2, '#cdbf9e', { rx: Math.PI / 2, arc: Math.PI * 0.8, rz: k > 0 ? -0.4 : 1.2 });
        b.sphere(0.04, k * 0.2, 0.08, 0.68, '#110e0c', { ws: 5, hs: 4 });
        b.sphere(0.14, k * 0.42, 0.05, 0.14, '#4a4440', { sy: 0.45 });
      }
    });
    bh.position.set(0, 1.15, 0.85);
    bg2.add(bh);
    bg2.position.set(buf.x, -0.1, buf.z);
    bg2.rotation.y = 0.9;
    this.buffalo = bh;
  }

  scatter() {
    if (this.flight >= 0) return false;
    this.flight = 0;
    for (const p of this.pigeons) p.delay = rng() * 0.7;
    return true;
  }

  pokeCat(i) {
    const c = this.cats[i];
    if (c) c.wake = 4;
    return !!c;
  }

  update(t, dt, night, ripples, wind) {
    for (const e of this.egrets) {
      e.a += e.sp * dt;
      const x = e.cx + Math.cos(e.a) * e.rx, z = e.cz + Math.sin(e.a) * e.rz;
      const y = e.h + Math.sin(e.a * 2.3 + e.ph) * 1.6 + 1;
      const dx = -Math.sin(e.a) * e.rx, dz = Math.cos(e.a) * e.rz;
      e.m.position.set(x + e.off * 1.1, y, z + e.off * 0.9);
      e.m.rotation.set(-Math.cos(e.a * 2.3 + e.ph) * 0.1, Math.atan2(dx, dz), -0.12, 'YXZ');
      const glide = Math.sin(t * 0.5 + e.ph) > 0.55;
      const f = glide ? 0.12 : Math.sin(t * 7 + e.ph) * 0.65;
      e.m.userData.wings[0].rotation.z = -f;
      e.m.userData.wings[1].rotation.z = f;
    }
    for (const w of this.waders) {
      const dip = Math.max(0, Math.sin(t * 0.6 + w.ph) - 0.6) * 2.5;
      w.m.rotation.set(dip * 0.6, w.heading + Math.sin(t * 0.13 + w.ph) * 0.8, 0, 'YXZ');
      if (dip > 0.95 && rng() < dt * 1.5) ripples.spawn(w.m.position.x + Math.sin(w.m.rotation.y), WATER_Y + 0.02, w.m.position.z + Math.cos(w.m.rotation.y), 0.4);
    }

    // pigeons
    this.nextFlight -= dt;
    if (this.nextFlight <= 0) {
      this.scatter();
      this.nextFlight = rng.range(30, 55);
    }
    if (this.flight >= 0) this.flight += dt;
    let airborne = false;
    this.pigeons.forEach((p, i) => {
      const m = p.m;
      const T = 8;
      const u = this.flight >= 0 ? clamp((this.flight - p.delay) / T, 0, 1) : 0;
      if (u > 0 && u < 1) {
        airborne = true;
        const lift = Math.sin(u * Math.PI);
        const a = u * Math.PI * 4 + i * 0.16;
        const k = Math.min(1, lift * 2.2);
        const cx = -30 + Math.cos(a) * (10 + (i % 5)), cz = -20 + Math.sin(a) * (8 + (i % 3));
        const x = p.home.x * (1 - k) + cx * k, z = p.home.z * (1 - k) + cz * k;
        m.rotation.set(0, Math.atan2(x - m.position.x, z - m.position.z), 0);
        m.position.set(x, 0.2 + lift * (11 + (i % 4)), z);
        const f = Math.sin(t * 19 + i) * 0.9;
        m.userData.wings[0].rotation.z = -f;
        m.userData.wings[1].rotation.z = f;
        m.userData.wings.forEach((w) => w.scale.set(1, 1, 1));
      } else {
        const dx = p.tx - p.x, dz = p.tz - p.z, d = Math.hypot(dx, dz);
        if (d < 0.1) {
          if (rng() < dt * 0.4) {
            p.tx = p.home.x + rng.range(-1.4, 1.4);
            p.tz = p.home.z + rng.range(-1.4, 1.4);
          }
        } else {
          p.x += (dx / d) * dt * 0.7;
          p.z += (dz / d) * dt * 0.7;
          p.heading = Math.atan2(dx, dz);
        }
        const peck = d < 0.1 ? Math.max(0, Math.sin(t * 6 + p.ph)) * 0.6 : 0;
        m.position.set(p.x, 0.22, p.z);
        m.rotation.set(peck, p.heading, 0, 'YXZ');
        m.userData.wings.forEach((w, k) => {
          w.scale.set(0.2, 1, 0.9);
          w.rotation.z = k ? -0.1 : 0.1;
        });
      }
    });
    if (this.flight > 9 && !airborne) this.flight = -1;

    for (const c of this.cats) {
      c.wake = Math.max(0, c.wake - dt);
      const awake = c.wake > 0 || !c.sleep;
      c.head.position.y += ((awake ? 0.52 : 0.24) - c.head.position.y) * Math.min(1, dt * 6);
      c.head.rotation.y = awake ? Math.sin(t * 1.7) * 0.6 : 0.3;
      c.head.rotation.z = awake ? 0 : 0.28;
      c.tail.rotation.y = Math.sin(t * (awake ? 5 : 1.1) + c.base) * (awake ? 0.7 : 0.18);
      const jump = c.wake > 3.2 ? Math.sin(((4 - c.wake) / 0.8) * Math.PI) * 1.1 : 0;
      c.g.position.y = c.base + jump;
      c.g.children[0].scale.y = 1 + (awake ? 0 : Math.sin(t * 2.2 + c.base) * 0.05);
    }

    for (const d of this.dogs) {
      d.s += d.speed * dt;
      const p = d.path.at(d.s);
      d.g.position.set(p.x, Math.max(0, heightAt(p.x, p.z)) + Math.abs(Math.sin(d.s * 6)) * 0.04, p.z);
      d.g.rotation.y = Math.atan2(p.tx, p.tz);
      d.legs.forEach((l, i) => (l.rotation.x = Math.sin(d.s * 6 + (i % 3 ? Math.PI : 0)) * 0.55));
    }

    for (const d of this.ducks) {
      d.a += d.sp * dt;
      const x = d.x + Math.cos(d.a) * d.rx, z = d.z + Math.sin(d.a) * d.rz;
      const dx = -Math.sin(d.a) * d.rx * d.sp, dz = Math.cos(d.a) * d.rz * d.sp;
      const wet = waterSDF(x, z) < 0;
      if (wet) d.m.position.set(x, WATER_Y + Math.sin(t * 3 + d.a * 9) * 0.025, z);
      d.m.visible = wet || d.m.position.x !== 0;
      d.m.rotation.y = Math.atan2(dx, dz);
      d.acc += dt;
      if (d.acc > 0.6 && wet) {
        d.acc = 0;
        ripples.spawn(x - dx, WATER_Y + 0.02, z - dz, 0.28);
      }
    }

    for (const f of this.fish) {
      if (f.t < 0) {
        f.wait -= dt;
        if (f.wait <= 0) {
          for (let k = 0; k < 20; k++) {
            const x = rng() < 0.2 ? POND.x + rng.range(-7, -3) : rng.range(-78, 50), z = x > 38 && x < 45 ? POND.z + rng.range(-4, 4) : rng.range(45, 66);
            if (waterSDF(x, z) < -1) {
              Object.assign(f, { t: 0, x, z, a: rng() * 6.3 });
              ripples.spawn(x, WATER_Y + 0.02, z, 0.6);
              break;
            }
          }
          f.wait = rng.range(3, 10);
        }
        continue;
      }
      f.t += dt / 0.9;
      const u = f.t;
      f.m.visible = u < 1;
      f.m.position.set(f.x + Math.sin(f.a) * u * 2.2, WATER_Y + Math.sin(u * Math.PI) * 1.5 - 0.15, f.z + Math.cos(f.a) * u * 2.2);
      f.m.rotation.set(-Math.cos(u * Math.PI) * 1.1, f.a, Math.sin(u * 9) * 0.3, 'YXZ');
      if (u >= 1) {
        ripples.spawn(f.m.position.x, WATER_Y + 0.02, f.m.position.z, 0.7);
        f.t = -1;
      }
    }

    const day = night < 0.45;
    this.wingsMesh.visible = day;
    if (day) {
      const d = this.d;
      this.flies.forEach((f, i) => {
        const x = f.x + Math.sin(t * 0.5 + f.ph) * 2 * wind + Math.sin(t * 1.3 + f.ph * 2) * 0.5;
        const z = f.z + Math.cos(t * 0.37 + f.ph) * 2;
        const y = 1.1 + Math.sin(t * 2.3 + f.ph) * 0.4 + Math.abs(Math.sin(t * 9 + f.ph)) * 0.08;
        const flap = Math.sin(t * 16 + f.ph) * 1.0;
        const yaw = t * 0.4 + f.ph;
        for (let k = 0; k < 2; k++) {
          d.position.set(x, y, z);
          d.rotation.set(0, yaw + k * Math.PI, flap, 'YXZ');
          d.updateMatrix();
          this.wingsMesh.setMatrixAt(i * 2 + k, d.matrix);
        }
      });
      this.wingsMesh.instanceMatrix.needsUpdate = true;
    }

    this.buffalo.rotation.x = 0.25 + Math.max(-0.1, Math.sin(t * 0.4)) * 0.45;
    this.buffalo.rotation.y = Math.sin(t * 0.17) * 0.3;
  }
}
