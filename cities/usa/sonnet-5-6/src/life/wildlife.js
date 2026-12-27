import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { kit } from './kit.js';
import { Builder } from '../core/builder.js';
import { heightAt, creekPath, FALLS } from '../world/layout.js';
import { makeRand, clamp, damp } from '../core/util.js';

const rand = makeRand(31337);
const TAU = Math.PI * 2;

/** Creatures below the surface carry a little of their own light so they read through the glass. */
const deepMat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
deepMat.onBeforeCompile = (s) => {
  s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>',
    '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * 0.22;');
};
function deep(fn) {
  const b = new Builder();
  fn(b);
  return new THREE.Mesh(b.geometry(), deepMat);
}

/* ------------------------------------------------------------------ */
/** Slim swept wings, so a gull never reads as a little aeroplane. */
function gullKit() {
  const group = kit((b) => {
    b.ball(0, 0, 0, 0.2, '#f6f7f7', 1, 0.85, 2.3);
    b.ball(0, 0.1, 0.46, 0.14, '#ffffff', 1);
    b.cone(0, 0.04, 0.62, 0.05, 0.001, '#e6a52a', 5);
    b.beam([0, 0.08, 0.56], [0, 0.04, 0.76], 0.06, '#f2b431', 0.05);
    b.tri([0, 0, -0.35], [-0.2, 0, -0.78], [0.2, 0, -0.78], '#eef0f1');
    b.tri([-0.2, 0, -0.78], [0, 0, -0.35], [0.2, 0, -0.78], '#eef0f1');
  }, { cast: false });
  const wings = [-1, 1].map((s) => {
    const w = kit((b) => {
      const both = (a, c, d, color) => {
        b.tri(a, c, d, color);
        b.tri(c, a, d, color);
      };
      both([0, 0, 0.22], [s * 0.85, 0.12, 0.2], [0, 0, -0.2], '#dfe5e9');
      both([0, 0, -0.2], [s * 0.85, 0.12, 0.2], [s * 0.85, 0.12, -0.08], '#dfe5e9');
      both([s * 0.85, 0.12, 0.2], [s * 1.55, 0.02, -0.24], [s * 0.85, 0.12, -0.08], '#b9c3ca');
      both([s * 1.3, 0.052, -0.06], [s * 1.75, -0.01, -0.4], [s * 1.34, 0.045, -0.2], '#22262a');
    }, { cast: false });
    w.position.set(s * 0.1, 0.05, 0.05);
    group.add(w);
    return w;
  });
  group.userData.wings = wings;
  return group;
}

function birdKit(body, head, tail, span, wingColor, tipColor) {
  const group = kit((b) => {
    b.ball(0, 0, 0, 0.36, body, 1, 0.75, 1.9);
    b.ball(0, 0.16, 0.72, 0.23, head, 1);
    b.cone(0, 0.08, 0.98, 0.07, 0.01, '#e6a52a', 5);
    b.beam([0, 0.13, 0.9], [0, 0.07, 1.14], 0.11, '#e6a52a', 0.09);
    b.tri([-0.12, 0, -0.55], [-0.34, 0, -1.15], [0.34, 0, -1.15], tail);
    b.tri([-0.12, 0, -0.55], [0.34, 0, -1.15], [0.12, 0, -0.55], tail);
    b.tri([-0.34, 0, -1.15], [-0.12, 0, -0.55], [0.34, 0, -1.15], tail);
    b.tri([0.34, 0, -1.15], [-0.12, 0, -0.55], [0.12, 0, -0.55], tail);
  }, { cast: false });
  const wings = [-1, 1].map((s) => {
    const w = kit((b) => {
      b.box(s * span * 0.28, -0.03, 0, span * 0.56, 0.06, 0.62, wingColor);
      b.box(s * span * 0.72, -0.025, -0.06, span * 0.36, 0.05, 0.46, wingColor);
      for (let i = 0; i < 4; i++) b.box(s * span * 0.98, -0.02, 0.1 - i * 0.14, span * 0.18, 0.035, 0.09, tipColor);
    }, { cast: true });
    w.position.set(s * 0.18, 0.08, 0.1);
    group.add(w);
    return w;
  });
  group.userData.wings = wings;
  return group;
}
function flap(bird, a) {
  const [l, r] = bird.userData.wings;
  l.rotation.z = -a;
  r.rotation.z = a;
}

function bearModel() {
  const fur = '#1f1b1a';
  const body = kit((b) => {
    b.ball(0, 0.95, -0.15, 0.82, fur, 1, 0.82, 1.3);
    b.ball(0, 1.05, 0.55, 0.62, fur, 1);
    for (const [x, z] of [[-0.45, -0.7], [0.45, -0.7], [-0.42, 0.55]]) b.cyl(x, 0, z, 0.2, 0.24, 0.85, fur, 7);
  });
  const head = kit((b) => {
    b.ball(0, 0, 0.3, 0.46, fur, 1);
    b.ball(0, -0.1, 0.7, 0.24, '#8a6a4c', 1, 0.8, 1.2);
    b.ball(0, -0.05, 0.98, 0.09, '#0c0b0b');
    for (const s of [-1, 1]) {
      b.ball(s * 0.3, 0.4, 0.22, 0.15, fur, 0);
      b.ball(s * 0.19, 0.12, 0.69, 0.05, '#e8e0d0');
    }
  });
  head.position.set(0, 1.35, 0.85);
  const paw = kit((b) => {
    b.cyl(0, -0.85, 0, 0.19, 0.24, 0.85, fur, 7);
    b.ball(0, -0.85, 0.12, 0.23, fur, 0, 0.6, 1.3);
  });
  paw.position.set(0.42, 0.95, 0.6);
  body.add(head, paw);
  body.userData = { head, paw };
  return body;
}

function fishGeometry(body, belly, fin) {
  const b = new Builder();
  b.ball(0, 0, 0, 0.5, body, 1, 0.34, 0.26);
  b.ball(0.02, -0.035, 0, 0.44, belly, 1, 0.3, 0.29);
  for (const s of [1, -1]) {
    const t = [[-0.44, 0, 0], [-0.72, 0.2, 0], [-0.6, 0, 0], [-0.72, -0.2, 0]];
    if (s > 0) { b.tri(t[0], t[1], t[2], fin); b.tri(t[0], t[2], t[3], fin); }
    else { b.tri(t[1], t[0], t[2], fin); b.tri(t[2], t[0], t[3], fin); }
  }
  b.tri([-0.05, 0.15, 0], [0.15, 0.15, 0], [-0.12, 0.3, 0], fin);
  b.tri([0.15, 0.15, 0], [-0.05, 0.15, 0], [-0.12, 0.3, 0], fin);
  b.ball(0.34, 0.05, 0.1, 0.035, '#0a0a0a');
  b.ball(0.34, 0.05, -0.1, 0.035, '#0a0a0a');
  return b.geometry();
}

function humpback() {
  const skin = '#2b3a45', pale = '#d9e0e2';
  const g = new THREE.Group();
  const main = kit((b) => {
    b.ball(0, 0, 0, 1.35, skin, 2, 1, 2.9);
    b.ball(0, -0.34, 0.5, 1.18, pale, 2, 0.82, 2.55);
    for (let i = -3; i <= 3; i++) b.beam([i * 0.27, -1.28 + i * i * 0.035, 3.0], [i * 0.3, -1.4 + i * i * 0.04, 0.2], 0.04, '#97a3a8');
    b.ball(0, 0.05, -3.9, 0.62, skin, 1, 0.8, 2.2);
    b.beam([0, 1.15, -1.3], [0, 1.75, -1.9], 0.3, skin, 0.7);
    for (const s of [-1, 1]) {
      b.ball(s * 1.05, 0.1, 2.55, 0.11, '#0a0a0a');
      // those enormous pale flippers
      b.beam([s * 1.1, -0.5, 1.3], [s * 2.8, -1.3, 0.2], 0.16, pale, 0.85);
      b.beam([s * 2.8, -1.3, 0.2], [s * 3.6, -1.55, -0.7], 0.12, pale, 0.55);
      // fluke
      const a = [0, 0, -5.0], c = [s * 2.2, 0.05, -6.3], d = [s * 0.2, 0, -5.9];
      b.tri(a, c, d, skin);
      b.tri(c, a, d, skin);
    }
    for (let i = 0; i < 14; i++) b.ball(rand.range(-0.6, 0.6), 0.75 - rand() * 0.3, 2.4 + rand.range(0, 1.2), 0.09, '#4a5b66');
  });
  g.add(main);
  return g;
}

function orcaModel() {
  return kit((b) => {
    b.ball(0, 0, 0, 0.8, '#15181b', 1, 0.85, 3);
    b.ball(0, -0.25, 0.3, 0.7, '#eef1f2', 1, 0.7, 2.6);
    b.ball(0.55, 0.15, 1.4, 0.24, '#eef1f2', 0, 0.6, 1.8);
    b.ball(-0.55, 0.15, 1.4, 0.24, '#eef1f2', 0, 0.6, 1.8);
    b.ball(0, 0.62, -0.7, 0.3, '#8a9296', 0, 0.35, 1.6);
    const a = [0, 0.55, 0.3], c = [0, 2.1, -0.55], d = [0, 0.55, -0.6];
    b.tri(a, c, d, '#15181b');
    b.tri(c, a, d, '#15181b');
    for (const s of [-1, 1]) {
      b.tri([0, 0, -2.2], [s * 1.0, 0, -3.1], [s * 0.1, 0, -2.8], '#15181b');
      b.tri([s * 1.0, 0, -3.1], [0, 0, -2.2], [s * 0.1, 0, -2.8], '#15181b');
    }
  });
}

function seaLion(color) {
  const g = kit((b) => {
    b.ball(0, 0.35, -0.2, 0.42, color, 1, 0.8, 2);
    b.beam([0, 0.4, 0.35], [0, 1.05, 0.65], 0.4, color, 0.45);
    b.beam([0, 0.2, 0.3], [-0.55, 0.02, 0.6], 0.2, color, 0.1);
    b.beam([0, 0.2, 0.3], [0.55, 0.02, 0.6], 0.2, color, 0.1);
    b.beam([0, 0.2, -0.95], [-0.35, 0.05, -1.35], 0.18, color, 0.08);
    b.beam([0, 0.2, -0.95], [0.35, 0.05, -1.35], 0.18, color, 0.08);
  });
  const head = kit((b) => {
    b.ball(0, 0.05, 0.05, 0.27, color, 1);
    b.ball(0, -0.02, 0.3, 0.14, '#6a4a34', 0, 0.8, 1.3);
    b.ball(0, 0.02, 0.48, 0.05, '#111111');
    b.ball(-0.14, 0.13, 0.22, 0.035, '#111111');
    b.ball(0.14, 0.13, 0.22, 0.035, '#111111');
  });
  head.position.set(0, 1.12, 0.68);
  g.add(head);
  g.userData.head = head;
  return g;
}

export class Wildlife {
  constructor(fx) {
    this.group = new THREE.Group();
    this.underwater = new THREE.Group();
    this.group.add(this.underwater);
    this.fx = fx;
    const add = (o) => (this.group.add(o), o);
    this.targets = {};

    /* bald eagles */
    this.eagles = [];
    for (let i = 0; i < 4; i++) {
      const e = add(birdKit('#4a3222', '#f7f5ee', '#f7f5ee', 2.6, '#40291b', '#24160d'));
      e.scale.setScalar(1.05);
      this.eagles.push({ o: e, cx: [-20, 40, 70, -70][i], cz: [-30, -40, 20, 10][i], r: [30, 22, 26, 20][i], y: [27, 33, 21, 24][i], sp: [0.17, -0.2, 0.15, -0.18][i], ph: i * 1.9 });
    }
    this.targets.eagle = this.eagles[0].o;
    const perched = [[48.6, 3.95, 23.4, 0.3], [73.6, 6.9, 12.4, 0.4], [-72, 17.1, 10.3, 0.2]];
    this.perched = perched.map(([x, y, z, ry]) => {
      const e = add(birdKit('#4a3222', '#f7f5ee', '#f7f5ee', 2.2, '#40291b', '#24160d'));
      e.position.set(x, y + 0.2, z);
      e.rotation.set(-0.5, ry, 0, 'YXZ');
      e.userData.wings.forEach((w, i) => {
        w.scale.set(0.4, 1, 1.2);
        w.rotation.set(0.1, (i ? 1 : -1) * 1.25, (i ? -1 : 1) * 0.5);
      });
      return e;
    });

    /* gulls over the harbour and the ship */
    this.gulls = [];
    const gullProto = gullKit();
    gullProto.userData = {};
    for (let i = 0; i < 16; i++) {
      const g = add(gullProto.clone(true));
      g.userData = { wings: [g.children[g.children.length - 2], g.children[g.children.length - 1]] };
      g.scale.setScalar(0.6);
      const home = i < 7 ? [38, 14] : i < 12 ? [-76, 38] : [8, 32];
      this.gulls.push({ o: g, cx: home[0] + rand.range(-6, 6), cz: home[1] + rand.range(-4, 4), r: rand.range(5, 15), y: rand.range(7, 17), sp: rand.range(0.35, 0.65) * (rand.chance(0.5) ? 1 : -1), ph: rand() * 9 });
    }

    /* ravens strutting about */
    this.ravens = [[-37, 2.14, 10.4], [-20, 2.18, 17.4], [57, 2.02, 5.4], [-3.4, 2.16, 19]].map(([x, y, z]) => {
      const r = add(birdKit('#17171c', '#17171c', '#101014', 0.9, '#17171c', '#0c0c10'));
      r.scale.setScalar(0.45);
      r.userData.wings.forEach((w, i) => {
        w.scale.set(0.45, 1, 1);
        w.rotation.set(0, (i ? 1 : -1) * 1.35, 0);
      });
      r.position.set(x, y + 0.2, z);
      return { o: r, x, y: y + 0.2, z, ph: rand() * 9, tx: x, tz: z };
    });

    /* salmon running up the creek */
    const salmonGeo = fishGeometry('#8a9aa0', '#d96a56', '#6e3b36');
    const salmonMat = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.4, metalness: 0.2 });
    this.salmon = new THREE.InstancedMesh(salmonGeo, salmonMat, 80);
    this.salmon.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.salmon.frustumCulled = false;
    add(this.salmon);
    // path runs from the mountains (s = 0) to the sea (s = length)
    let fallS = 0;
    for (let s = 0; s < creekPath.length; s += 0.25) {
      if (creekPath.at(s).z >= FALLS.z + 1.8) { fallS = s; break; }
    }
    this.fallS = fallS;
    this.fish = Array.from({ length: 70 }, () => ({
      s: rand.range(fallS, creekPath.length), off: rand.range(-1.6, 1.6), sp: rand.range(0.7, 1.9), ph: rand() * 9, jump: -rand.range(0, 30), size: rand.range(0.75, 1.15),
    }));
    this.leapers = Array.from({ length: 10 }, (_, i) => ({ t: -i * 0.55 - rand() * 2 }));

    /* the school that patrols the front glass */
    this.school = new THREE.InstancedMesh(fishGeometry('#9fb6bd', '#e8d9cc', '#5f7c86'), deepMat, 90);
    this.school.frustumCulled = false;
    this.school.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.underwater.add(this.school);
    this.schoolFish = Array.from({ length: 90 }, (_, i) => ({
      grp: i % 3, a: rand() * TAU, dr: rand.range(-2.2, 2.2), dy: rand.range(-1.3, 1.3), size: rand.range(0.9, 1.6),
    }));

    /* black bear fishing at the falls */
    this.bear = add(bearModel());
    this.bear.position.set(43.3, 5.45, -44.4);
    this.bear.rotation.y = 1.9;
    this.bear.scale.setScalar(1.15);
    this.bearFish = add(new THREE.Mesh(salmonGeo, salmonMat));
    this.targets.bear = this.bear;

    /* humpback */
    this.whale = add(humpback());
    this.whale.visible = false;
    this.whaleT = 4;
    this.whaleSpot = 0;
    this.whaleSpots = [[34, 76, -1.2], [-6, 74, 1.1], [58, 52, -0.8]];
    this.targets.whale = this.whale;

    /* a young humpback that cruises past the glass */
    this.calf = humpback();
    this.calf.scale.setScalar(0.62);
    this.underwater.add(this.calf);

    /* orcas */
    this.orcas = [0, 1, 2].map((i) => {
      const o = add(orcaModel());
      o.scale.setScalar(i === 2 ? 0.55 : 0.85 - i * 0.1);
      return { o, ph: i * 0.22, up: 0 };
    });

    /* sea lions on a buoy and a float */
    this.buoy = add(kit((b, g, l) => {
      b.cyl(0, -0.4, 0, 2.0, 2.0, 0.9, '#c8432f', 14);
      b.cyl(0, 0.1, 0, 2.06, 2.06, 0.2, '#f3eee0', 14);
      b.cyl(0, 0.5, 0, 0.12, 0.3, 2.6, '#c8432f', 8);
      l.extra = 0.01;
      l.ball(0, 3.3, 0, 0.24, '#7dffb0', 1);
    }));
    this.buoy.position.set(17, 0, 42);
    this.sealions = [[-1.1, 0.5, 0.4, -0.6], [1.0, 0.5, 0.7, 0.8], [0.1, 0.5, -1.2, 3.0]].map(([x, y, z, ry], i) => {
      const s = seaLion(i === 1 ? '#7a5638' : '#5e422c');
      s.position.set(x, y, z);
      s.rotation.y = ry;
      this.buoy.add(s);
      return s;
    });
    this.targets.sealion = this.buoy;

    /* a rubber duck lost among the fishing boats */
    this.duck = add(kit((b) => {
      b.ball(0, 0.28, 0, 0.46, '#ffd21f', 1, 0.72, 1.2);
      b.ball(0, 0.78, 0.3, 0.3, '#ffd21f', 1);
      b.ball(0, 0.73, 0.62, 0.13, '#ef7a1a', 0, 0.55, 1.2);
      b.ball(-0.17, 0.86, 0.52, 0.045, '#111111');
      b.ball(0.17, 0.86, 0.52, 0.045, '#111111');
      b.cone(0, 0.3, -0.55, 0.14, 0.4, '#ffd21f', 5);
    }));
    this.duck.position.set(37, 0, 15);
    this.targets.duck = this.duck;

    /* the thing everyone swears they saw */
    const sx = -24, sz = -55;
    const sy = heightAt(sx, sz);
    this.squatch = add(kit((b) => {
      const fur = '#5a3b25';
      for (const x of [-0.32, 0.32]) b.cyl(x, 0, 0, 0.26, 0.22, 1.1, fur, 7);
      b.ball(0, 1.75, 0, 0.72, fur, 1, 1.15, 0.8);
      b.ball(0, 2.75, 0.1, 0.4, fur, 1, 1.15);
      b.ball(0, 2.7, 0.42, 0.22, '#b98a68', 0);
      b.ball(-0.11, 2.83, 0.55, 0.06, '#140d08');
      b.ball(0.11, 2.83, 0.55, 0.06, '#140d08');
      for (const s of [-1, 1]) b.beam([s * 0.62, 2.2, 0], [s * 0.92, 0.9, 0.15], 0.3, fur);
    }));
    this.squatchHome = new THREE.Vector3(sx, sy - 0.1, sz);
    this.squatch.position.copy(this.squatchHome);
    this.squatch.scale.setScalar(1.1);
    this.targets.sasquatch = this.squatch;

    /* black-tailed deer at the forest edge */
    this.deer = [[96, -27, -0.5], [101, -25, 0.9], [-66, -27, 0.3]].map(([x, z, ry]) => {
      const tan = '#a06b42';
      const d = add(kit((b) => {
        b.ball(0, 1.05, 0, 0.42, tan, 1, 0.9, 1.7);
        for (const [px, pz] of [[-0.22, -0.5], [0.22, -0.5], [-0.22, 0.45], [0.22, 0.45]]) b.box(px, 0, pz, 0.11, 0.95, 0.11, '#7a4e30');
        b.ball(0, 1.2, -0.72, 0.14, '#f0ead8', 0);
      }));
      const neck = kit((b) => {
        b.beam([0, 0, 0], [0, 0.65, 0.35], 0.22, tan);
        b.ball(0, 0.74, 0.5, 0.2, tan, 1, 0.9, 1.4);
        for (const s of [-1, 1]) {
          b.cone(s * 0.14, 0.86, 0.4, 0.09, 0.26, tan, 5);
          b.beam([s * 0.07, 0.9, 0.45], [s * 0.28, 1.28, 0.38], 0.045, '#e3d3b0');
        }
      });
      neck.position.set(0, 1.15, 0.55);
      d.add(neck);
      d.position.set(x, heightAt(x, z), z);
      d.rotation.y = ry;
      return { o: d, neck, ph: rand() * 9 };
    });

    this.buildDeep();
    this.m = new THREE.Matrix4();
    this.q = new THREE.Quaternion();
    this.e = new THREE.Euler();
    this.p = new THREE.Vector3();
    this.s = new THREE.Vector3();
    this.tan = new THREE.Vector3();
  }

  /* ---------------- the seabed, seen through the glass ---------------- */
  buildDeep() {
    const u = this.underwater;
    const floor = (x, z) => heightAt(x, z);
    // rocks, stars, anemones and urchins strewn along the front
    u.add(deep((b) => {
      for (let i = 0; i < 260; i++) {
        const x = rand.range(-108, 108), z = rand.range(72, 89);
        if (Math.abs(x + 38) < 12 && z > 72) continue;
        const y = floor(x, z);
        const k = rand();
        if (k < 0.4) b.ball(x, y + 0.2, z, rand.range(0.4, 1.6), rand.pick(['#5d6b66', '#6f7a70', '#4a5a5a']), 0, rand.range(0.5, 0.9), 1, rand() * 3);
        else if (k < 0.62) {
          const c = rand.pick(['#ff7a3c', '#e5466b', '#a45ad0', '#ffb13c']);
          for (let a = 0; a < 5; a++) {
            const an = (a / 5) * TAU + i;
            b.beam([x, y + 0.45, z], [x + Math.cos(an) * 0.95, y + 0.3, z + Math.sin(an) * 0.95], 0.28, c);
          }
        } else if (k < 0.8) {
          const c = rand.pick(['#f3eee0', '#ff8a9a', '#ffb06a']);
          b.cyl(x, y, z, 0.28, 0.34, 0.9, c, 7);
          for (let a = 0; a < 8; a++) b.ball(x + Math.cos(a) * 0.3, y + 1.05, z + Math.sin(a) * 0.3, 0.17, c);
        } else {
          b.ball(x, y + 0.35, z, 0.35, '#7a3f8f', 0);
          for (let a = 0; a < 9; a++) b.beam([x, y + 0.35, z], [x + Math.cos(a * 2.4) * 0.7, y + 0.5 + (a % 3) * 0.2, z + Math.sin(a * 2.4) * 0.7], 0.05, '#b06ac4');
        }
      }
      // an old anchor and a treasure nobody has reported
      const ax = -18, az = 85, ay = floor(ax, az) + 0.4;
      b.beam([ax, ay, az], [ax + 1.6, ay + 4.2, az], 0.4, '#7a5a42');
      b.beam([ax + 0.7, ay + 3.6, az], [ax + 2.3, ay + 3.0, az], 0.3, '#7a5a42');
      for (let i = 0; i < 8; i++) {
        const a0 = Math.PI + (i / 8) * Math.PI, a1 = Math.PI + ((i + 1) / 8) * Math.PI;
        b.beam([ax + Math.cos(a0) * 2, ay + 1.6 + Math.sin(a0) * 1.6, az], [ax + Math.cos(a1) * 2, ay + 1.6 + Math.sin(a1) * 1.6, az], 0.36, '#8a6648');
      }
      const tx = 74, tz = 86, ty = floor(tx, tz);
      b.box(tx, ty, tz, 2.4, 1.2, 1.4, '#8a5a30');
      b.box(tx, ty + 1.2, tz - 0.6, 2.4, 0.3, 1.0, '#8a5a30', 0, -0.8);
      for (const dx of [-0.8, 0.8]) b.box(tx + dx, ty, tz, 0.2, 1.25, 1.45, '#d9b23f');
      for (let i = 0; i < 30; i++) b.ball(tx + rand.range(-0.9, 0.9), ty + 1.3 + rand() * 0.25, tz + rand.range(-0.4, 0.4), 0.17, '#ffd23f');
    }));

    // bull kelp forest: each stalk sways from its holdfast
    this.kelp = [];
    for (let i = 0; i < 46; i++) {
      const x = rand.pick([rand.range(-105, -70), rand.range(10, 24), rand.range(84, 106), rand.range(-105, 105)]);
      const z = rand.range(78, 88);
      if (Math.abs(x + 38) < 12) continue;
      const y = floor(x, z);
      const len = rand.range(4.5, Math.max(5, -y - 2));
      const stalk = deep((b) => {
        let prev = [0, 0, 0];
        for (let k = 1; k <= 8; k++) {
          const p = [Math.sin(k * 0.9 + i) * 0.4, (k / 8) * len, 0];
          b.beam(prev, p, 0.16, '#6b7a2a');
          b.beam(p, [p[0] + (k % 2 ? 1 : -1) * 0.9, p[1] + 0.6, 0.1], 0.04, '#8a9a34', 0.34);
          prev = p;
        }
        b.ball(prev[0], len + 0.25, 0, 0.36, '#a8922e', 1);
      });
      stalk.position.set(x, y, z);
      u.add(stalk);
      this.kelp.push({ o: stalk, ph: rand() * 9 });
    }

    // the giant Pacific octopus
    const ox = -63, oz = 85, oy = floor(ox, oz) + 1.6;
    this.octo = new THREE.Group();
    this.octo.position.set(ox, oy, oz);
    this.octo.add(deep((b) => {
      b.ball(0, 1.1, -0.2, 1.5, '#e0563c', 1, 1.25);
      for (const s of [-1, 1]) {
        b.ball(s * 0.68, 0.75, 1.1, 0.34, '#f6efe0', 1);
        b.ball(s * 0.68, 0.75, 1.42, 0.15, '#151515', 1);
      }
      for (let i = 0; i < 16; i++) b.ball(rand.range(-0.9, 0.9), 2 + rand.range(-0.4, 0.5), rand.range(0.2, 0.9), 0.14, '#f08a6a');
    }));
    this.arms = [];
    for (let i = 0; i < 8; i++) {
      const root = new THREE.Group();
      root.rotation.y = (i / 8) * TAU + 0.2;
      let parent = root;
      const segs = [];
      for (let k = 0; k < 7; k++) {
        const seg = new THREE.Group();
        seg.position.z = k === 0 ? 0.8 : 0.72;
        const r = 0.46 - k * 0.055;
        seg.add(deep((b) => {
          b.beam([0, 0, 0], [0, 0, 0.8], r, '#d24a34', r);
          b.ball(0, -r * 0.5, 0.45, r * 0.34, '#f6c0ae');
        }));
        parent.add(seg);
        parent = seg;
        segs.push(seg);
      }
      this.octo.add(root);
      this.arms.push(segs);
    }
    u.add(this.octo);
    this.targets.octopus = this.octo;

    // king crabs on patrol
    this.crabs = [[29, 86, 1.5], [-2, 87.4, 1.1], [52, 85, 0.9]].map(([x, z, s]) => {
      const c = new THREE.Group();
      c.add(deep((b) => {
        b.ball(0, 0.9, 0, 0.9, '#d9442c', 1, 0.6);
        for (let i = 0; i < 12; i++) b.cone(Math.cos(i * 2.4) * 0.5, 1.3, Math.sin(i * 2.4) * 0.5, 0.11, 0.35, '#f0805a', 5);
        for (const s2 of [-1, 1]) {
          b.ball(s2 * 0.3, 1.25, 0.75, 0.13, '#151515');
          b.beam([s2 * 0.6, 0.8, 0.6], [s2 * 1.1, 0.9, 1.45], 0.26, '#d9442c');
          b.ball(s2 * 1.15, 0.92, 1.65, 0.36, '#e8603c', 0, 0.7, 1.4);
        }
      }));
      const legs = [];
      for (const s2 of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
          const leg = deep((b) => {
            b.beam([0, 0, 0], [s2 * 1.0, 0.45, 0], 0.18, '#c93a24');
            b.beam([s2 * 1.0, 0.45, 0], [s2 * 1.55, -0.75, 0], 0.13, '#e06040');
          });
          leg.position.set(s2 * 0.6, 0.75, 0.35 - i * 0.45);
          leg.rotation.y = s2 * (i - 1) * 0.35;
          c.add(leg);
          legs.push(leg);
        }
      }
      c.scale.setScalar(s);
      c.position.set(x, floor(x, z), z);
      u.add(c);
      return { o: c, x, z, legs, ph: rand() * 9 };
    });
    this.targets.crab = this.crabs[0].o;

    // halibut lying on the bottom
    this.halibut = [[55, 84], [-84, 86], [12, 83]].map(([x, z]) => {
      const h = deep((b) => {
        b.ball(0, 0, 0, 1.6, '#6a6a4a', 1, 0.22, 1.5);
        b.tri([0, 0, -2.2], [-1.1, 0, -3.3], [1.1, 0, -3.3], '#5a5a3e');
        b.tri([-1.1, 0, -3.3], [0, 0, -2.2], [1.1, 0, -3.3], '#5a5a3e');
        for (let i = 0; i < 14; i++) b.ball(rand.range(-1, 1), 0.3, rand.range(-1.6, 1.6), 0.16, '#8a8660', 0, 0.3);
        b.ball(0.35, 0.42, 1.5, 0.16, '#151515');
        b.ball(-0.2, 0.42, 1.7, 0.16, '#151515');
      });
      h.position.set(x, floor(x, z) + 0.6, z);
      u.add(h);
      return { o: h, x, z, ph: rand() * 9 };
    });

    // lion's mane jellyfish
    const jellyMat = new THREE.MeshLambertMaterial({ color: '#ffb48a', emissive: '#ff8a5a', emissiveIntensity: 0.35, transparent: true, opacity: 0.72, depthWrite: false });
    this.jellyMat = jellyMat;
    const bellGeo = new THREE.SphereGeometry(0.8, 10, 6, 0, TAU, 0, Math.PI / 2);
    const tentacles = mergeGeometries(Array.from({ length: 7 }, (_, k) =>
      new THREE.BoxGeometry(0.05, 2.2, 0.05).translate(Math.cos(k) * 0.45, -1.1, Math.sin(k) * 0.45)));
    this.jellies = Array.from({ length: 14 }, (_, i) => {
      const g = new THREE.Group();
      const bell = new THREE.Mesh(bellGeo, jellyMat);
      g.add(bell, new THREE.Mesh(tentacles, jellyMat));
      let x = rand.range(-105, 105);
      if (Math.abs(x + 38) < 12) x += 40;
      g.position.set(x, rand.range(-9, -4), rand.range(80, 87));
      g.scale.setScalar(rand.range(0.55, 1.05));
      u.add(g);
      return { o: g, bell, y: g.position.y, x, ph: i * 1.3 };
    });
  }

  breach() {
    if (!this.whale.visible) this.whaleT = 0;
  }

  setInstance(mesh, i, x, y, z, rx, ry, rz, s) {
    this.q.setFromEuler(this.e.set(rx, ry, rz, 'YZX'));
    this.m.compose(this.p.set(x, y, z), this.q, this.s.setScalar(s));
    mesh.setMatrixAt(i, this.m);
  }

  update(t, dt, env) {
    /* eagles soar, flapping now and then */
    for (const e of this.eagles) {
      const a = e.ph + t * e.sp;
      const o = e.o;
      o.position.set(e.cx + Math.cos(a) * e.r, e.y + Math.sin(t * 0.3 + e.ph) * 2.5, e.cz + Math.sin(a) * e.r * 0.7);
      o.rotation.set(0, Math.atan2(-Math.sin(a) * e.r * e.sp, Math.cos(a) * e.r * 0.7 * e.sp), -Math.sign(e.sp) * 0.3, 'YXZ');
      const beat = Math.max(0, Math.sin(t * 0.55 + e.ph * 3) - 0.6) * 2.5;
      flap(o, 0.12 + Math.sin(t * 7) * 0.55 * beat);
    }
    this.perched.forEach((e, i) => {
      e.rotation.y = [0.3, 0.4, 0.2][i] + Math.sin(t * 0.23 + i * 2) * 0.7;
    });
    for (const g of this.gulls) {
      const a = g.ph + t * g.sp;
      g.o.position.set(g.cx + Math.cos(a) * g.r, g.y + Math.sin(t * 0.8 + g.ph) * 1.3, g.cz + Math.sin(a) * g.r * 0.65);
      g.o.rotation.set(0, Math.atan2(-Math.sin(a) * g.sp, Math.cos(a) * 0.65 * g.sp), -Math.sign(g.sp) * 0.22, 'YXZ');
      flap(g.o, Math.sin(t * 8 + g.ph * 4) * (Math.sin(t * 0.9 + g.ph) > 0 ? 0.6 : 0.08) + 0.08);
    }
    for (const r of this.ravens) {
      const c = Math.floor(t * 0.45 + r.ph);
      r.tx = r.x + Math.sin(c * 12.9898) * 1.1;
      r.tz = r.z + Math.cos(c * 78.233) * 0.45;
      const dx = r.tx - r.o.position.x, dz = r.tz - r.o.position.z;
      const d = Math.hypot(dx, dz);
      if (d > 0.08) {
        r.o.position.x += (dx / d) * dt * 1.2;
        r.o.position.z += (dz / d) * dt * 1.2;
        r.o.position.y = r.y + Math.abs(Math.sin(t * 11)) * 0.16;
        r.o.rotation.set(0, Math.atan2(dx, dz), 0);
      } else {
        r.o.position.y = r.y;
        r.o.rotation.x = Math.sin(t * 5 + r.ph) > 0.7 ? 0.55 : 0; // peck
      }
    }

    /* salmon fight upstream */
    let n = 0;
    for (const f of this.fish) {
      f.s -= dt * f.sp * (0.6 + 0.4 * Math.sin(t * 1.3 + f.ph));
      if (f.s < this.fallS) f.s = creekPath.length - rand() * 3;
      const p = creekPath.at(f.s, this.p);
      const px = p.x, py = p.y, pz = p.z;
      const tan = creekPath.tangent(f.s, this.tan, 0.8);
      const wig = Math.sin(t * 9 + f.ph) * 0.25;
      const lat = f.off * (f.s > creekPath.length - 8 ? 1.4 : 1);
      f.jump += dt;
      let jy = 0, pitch = 0;
      if (f.jump > 0) {
        const k = f.jump / 0.85;
        if (k >= 1) {
          f.jump = -rand.range(6, 28);
          this.fx.splash(px - tan.z * lat, py + 0.1, pz + tan.x * lat, 0.35, 5);
        } else {
          jy = Math.sin(k * Math.PI) * 1.7;
          pitch = Math.cos(k * Math.PI) * 0.9;
        }
      }
      this.setInstance(this.salmon, n++, px - tan.z * lat, py + 0.12 + jy, pz + tan.x * lat,
        wig * 0.4, Math.atan2(tan.z, -tan.x) + wig, pitch, f.size);
    }
    // the ones hurling themselves at the falls
    for (const l of this.leapers) {
      l.t += dt;
      if (l.t > 1.25) l.t = -rand.range(0.5, 4);
      if (l.t < 0) continue;
      if (l.t - dt <= 0) {
        l.x = FALLS.x + rand.range(-1.1, 1.1);
        this.fx.splash(l.x, FALLS.bottom + 0.1, FALLS.z + 1.7, 0.4, 6);
      }
      const k = l.t / 1.25;
      this.setInstance(this.salmon, n++, l.x, FALLS.bottom + Math.sin(k * Math.PI * 0.82) * 5.2, FALLS.z + 1.8 - k * 2.4,
        0, Math.PI / 2, Math.cos(k * Math.PI * 0.82) * 1.3, 1);
    }
    this.salmon.count = n;
    this.salmon.instanceMatrix.needsUpdate = true;

    const groups = [[-35, -6, 82, 14, 0.22], [42, -8.5, 81, 18, -0.17], [-88, -5, 80, 10, 0.3]];
    this.schoolFish.forEach((f, i) => {
      const [cx, cy, cz, r, sp] = groups[f.grp];
      const a = f.a * 0.35 + t * sp + f.grp;
      const x = cx + Math.cos(a) * (r + f.dr * 2), z = cz + Math.sin(a) * (4 + f.dr);
      const hx = -Math.sin(a) * r * sp, hz = Math.cos(a) * 4 * sp;
      this.setInstance(this.school, i, x, cy + f.dy + Math.sin(t + f.a) * 0.4, z, 0, Math.atan2(-hz, hx) + Math.sin(t * 7 + f.a) * 0.15, 0, f.size);
    });
    this.school.instanceMatrix.needsUpdate = true;

    /* the bear: watch, swipe, chomp */
    const cycle = t % 11;
    const { head, paw } = this.bear.userData;
    head.rotation.set(Math.sin(t * 0.9) * 0.1 + 0.15, Math.sin(t * 0.5) * 0.5, 0);
    paw.rotation.x = 0;
    this.bearFish.visible = false;
    if (cycle > 5 && cycle < 5.8) {
      paw.rotation.x = -Math.sin(((cycle - 5) / 0.8) * Math.PI) * 1.9;
      head.rotation.x = 0.55;
    } else if (cycle >= 5.8 && cycle < 9.5) {
      this.bearFish.visible = true;
      head.rotation.set(-0.25, Math.sin(t * 3) * 0.12, 0);
      this.bear.updateMatrixWorld();
      this.bearFish.position.set(0, -0.2, 1.05).applyMatrix4(head.matrixWorld);
      this.bearFish.rotation.set(0, this.bear.rotation.y, Math.sin(t * 17) * 0.45);
      this.bearFish.scale.setScalar(1.2);
    }

    this.updateWhale(dt);
    const cx = ((t * 3.1 + 62) % 270) - 135;
    this.calf.position.set(cx, -7.2 + Math.sin(t * 0.45) * 1.3, 79);
    this.calf.rotation.set(-Math.cos(t * 0.45) * 0.1, Math.PI / 2, Math.sin(t * 0.3) * 0.12, 'YXZ');
    this.calf.visible = Math.abs(cx) < 104;
    this.orcas.forEach((or) => {
      const a = t * 0.07 + or.ph;
      const x = 70 + Math.cos(a) * 32, z = 75 + Math.sin(a) * 9;
      const surf = Math.sin(t * 0.9 + or.ph * 12);
      or.o.position.set(x, -1.7 + Math.max(0, surf) * 1.25, z);
      or.o.rotation.set(-Math.cos(t * 0.9 + or.ph * 12) * 0.22, Math.atan2(-Math.sin(a) * 32, Math.cos(a) * 9), 0, 'YXZ');
      if (surf > 0.93 && or.up <= 0.93) this.fx.splash(x, 0.4, z, 0.5, 8);
      or.up = surf;
      if (surf > 0.2) this.fx.wake(x, z, 0.8, dt * 2.5);
    });

    this.buoy.position.y = Math.sin(t * 1.3) * 0.15;
    this.buoy.rotation.set(Math.sin(t * 0.9) * 0.05, 0, Math.cos(t * 1.1) * 0.06);
    this.sealions.forEach((s, i) => {
      const bark = Math.max(0, Math.sin(t * 0.6 + i * 2.2) - 0.75) * 4;
      s.userData.head.rotation.x = -bark * (0.5 + Math.sin(t * 13) * 0.2);
      s.userData.head.rotation.y = Math.sin(t * 0.4 + i) * 0.5;
    });
    this.duck.position.set(37 + Math.sin(t * 0.09) * 3.5, Math.sin(t * 2) * 0.06, 14.5 + Math.cos(t * 0.13) * 3);
    this.duck.rotation.set(Math.sin(t * 1.7) * 0.07, t * 0.11, Math.sin(t * 2.3) * 0.07);

    // sasquatch keeps mostly to the shadows, bolder at dusk
    const bold = env.dusk;
    const peek = clamp(Math.sin(t * 0.21) * 1.6 + 0.2 + bold, -1, 1);
    this.squatch.position.x = damp(this.squatch.position.x, this.squatchHome.x + (peek > 0 ? 1.7 : 0.15), 1.6, dt);
    this.squatch.rotation.y = 0.2 + Math.sin(t * 0.5) * 0.35;

    for (const d of this.deer) d.neck.rotation.x = clamp(Math.sin(t * 0.3 + d.ph) * 3, 0, 1.35) + Math.sin(t * 6) * 0.03;

    /* seabed */
    for (const k of this.kelp) k.o.rotation.z = Math.sin(t * 0.7 + k.ph) * 0.1;
    this.arms.forEach((segs, i) => {
      segs.forEach((s, k) => {
        s.rotation.x = Math.sin(t * 1.4 - k * 0.7 + i) * 0.14 + (k === 0 ? 0.42 : -0.02) - (k > 3 ? 0.18 : 0);
        s.rotation.y = Math.sin(t * 0.9 - k * 0.6 + i * 2) * 0.2;
      });
    });
    this.octo.scale.set(1.15, 1.15 + Math.sin(t * 1.4) * 0.05, 1.15);
    for (const c of this.crabs) {
      const x = c.x + Math.sin(t * 0.16 + c.ph) * 6;
      c.o.position.set(x, heightAt(x, c.z), c.z);
      c.o.rotation.y = Math.sin(t * 0.3 + c.ph) * 0.25;
      c.legs.forEach((l, i) => (l.rotation.z = Math.sin(t * 6 + i * 1.7) * 0.18));
    }
    for (const h of this.halibut) {
      h.o.position.x = h.x + Math.sin(t * 0.07 + h.ph) * 4;
      h.o.rotation.y = Math.PI / 2 + Math.sin(t * 0.07 + h.ph + 1.3) * 0.4;
      h.o.rotation.z = Math.sin(t * 2 + h.ph) * 0.04;
    }
    for (const j of this.jellies) {
      const pulse = Math.sin(t * 1.8 + j.ph);
      j.bell.scale.set(1 - pulse * 0.14, 1 + pulse * 0.2, 1 - pulse * 0.14);
      j.o.position.y = j.y + Math.sin(t * 0.35 + j.ph) * 1.6;
      j.o.position.x = j.x + Math.sin(t * 0.08 + j.ph) * 3;
    }
    this.jellyMat.emissiveIntensity = 0.3 + env.night * 0.9;
  }

  updateWhale(dt) {
    this.whaleT += dt;
    const w = this.whale;
    const DUR = 4.6;
    if (this.whaleT > 24) {
      this.whaleT = 0;
    }
    const [x, z, ry] = this.whaleSpots[this.whaleSpot];
    const dir = [Math.sin(ry), Math.cos(ry)];
    const T = this.whaleT;
    if (T < 0 || T > DUR + 0.001) {
      if (w.visible) {
        w.visible = false;
        this.whaleSpot = (this.whaleSpot + 1) % this.whaleSpots.length;
        this.spouted = 0;
      }
      // a blow or two before the next leap
      const [nx, nz] = this.whaleSpots[this.whaleSpot];
      if ((T > 17 && this.spouted < 1) || (T > 20.5 && this.spouted < 2)) {
        this.spouted = (this.spouted ?? 0) + 1;
        this.fx.spout(nx, 0, nz);
      }
      return;
    }
    const k = T / DUR;
    const arc = Math.sin(k * Math.PI);
    w.visible = true;
    w.position.set(x + dir[0] * (k - 0.5) * 13, -5.5 + arc * 10.2, z + dir[1] * (k - 0.5) * 13);
    w.rotation.set(-Math.cos(k * Math.PI) * 1.2, ry, k * k * 2.4, 'YXZ');
    const emerge = k > 0.14 && k - dt / DUR <= 0.14;
    const reentry = k > 0.82 && k - dt / DUR <= 0.82;
    if (emerge) this.fx.splash(w.position.x, 0.2, w.position.z, 2.2, 70);
    if (reentry) {
      this.fx.splash(w.position.x + dir[0] * 2, 0.2, w.position.z + dir[1] * 2, 3.2, 130);
      for (let i = 0; i < 40; i++) {
        const a = (i / 40) * TAU;
        this.fx.wake(w.position.x + Math.cos(a) * 3, w.position.z + Math.sin(a) * 3, 2.4, 1);
      }
    }
  }
}
