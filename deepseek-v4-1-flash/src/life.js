import * as THREE from 'three';
import {
  WATER_LEVEL, PLACES, BRIDGES, BRIDGE_Y, waterSDF, terrainHeight,
} from './layout.js';
import { clamp, lerp, smoothstep, mulberry32, TAU, damp, angleLerp } from './utils.js';
import {
  createPerson, sitPose, walkPose, resetPose, stdMat, boxMesh, cylMesh, sphMesh,
  makeParasol, makeFan, makeScroll, makeStaff, makeBroom, makeBasket, makeCat,
  makeStool, makeDesk, makeCanvasPainting, makeKite,
} from './life-people.js';
import { createBoats } from './life-boats.js';
import { createAmbient } from './life-ambient.js';

const V3 = THREE.Vector3;
const _v = new V3();
const _w = new V3();

/* ================================================================== */
/*  Ripple ring pool                                                   */
/* ================================================================== */

function createRipplePool(scene) {
  const N = 46;
  const geo = new THREE.RingGeometry(0.8, 1.0, 30);
  geo.rotateX(-Math.PI / 2);
  const root = new THREE.Group();
  root.name = 'ripples';
  scene.add(root);
  const pool = [];
  for (let i = 0; i < N; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: '#fff2dc', transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.visible = false;
    mesh.renderOrder = 5;
    mesh.frustumCulled = false;
    root.add(mesh);
    pool.push({ mesh, mat, active: false, age: 0, life: 1, r0: 0.08, r1: 0.4, alpha: 0.4, wob: 0 });
  }
  let cursor = 0;
  function spawn(x, z, r = 0.45, life = 2.2, alpha = 0.42, y = WATER_LEVEL + 0.014) {
    const p = pool[cursor];
    cursor = (cursor + 1) % N;
    p.active = true;
    p.age = 0;
    p.life = life;
    p.r0 = Math.max(0.04, r * 0.14);
    p.r1 = r;
    p.alpha = alpha;
    p.wob = Math.random() * TAU;
    p.mesh.position.set(x, y, z);
    p.mesh.scale.set(p.r0, 1, p.r0);
    p.mesh.visible = true;
    p.mat.opacity = alpha;
    return p;
  }
  function update(dt, state) {
    const tint = 1 - clamp(state.night, 0, 1) * 0.3;
    for (const p of pool) {
      if (!p.active) continue;
      p.age += dt;
      const t = p.age / p.life;
      if (t >= 1) { p.active = false; p.mesh.visible = false; continue; }
      const e = 1 - Math.pow(1 - t, 2.3);
      const r = lerp(p.r0, p.r1, e);
      p.mesh.scale.set(r, 1, r);
      p.mat.opacity = p.alpha * Math.pow(1 - t, 1.5) * (0.72 + 0.28 * Math.sin(t * 14 + p.wob));
      p.mat.color.setRGB(tint, tint * 0.96, tint * 0.9);
    }
  }
  return { spawn, update };
}

/* ================================================================== */
/*  Fish food pellets                                                  */
/* ================================================================== */

function createPellets(scene, ripple) {
  const MAX = 30;
  const geo = new THREE.SphereGeometry(0.036, 6, 5);
  const mat = new THREE.MeshStandardMaterial({
    color: '#f2c35a', roughness: 0.55, metalness: 0.05, emissive: '#b8781c', emissiveIntensity: 0.5,
  });
  const root = new THREE.Group();
  root.name = 'pellets';
  scene.add(root);
  const items = [];
  for (let i = 0; i < MAX; i++) {
    const mesh = new THREE.Mesh(geo, mat);
    mesh.visible = false;
    mesh.castShadow = false;
    root.add(mesh);
    items.push({ mesh, active: false, x: 0, z: 0, age: 0, life: 30, phase: Math.random() * TAU, sc: 0.85 + Math.random() * 0.35 });
  }
  let cursor = 0;

  function spawn(x, z, count = 7, spread = 0.42) {
    let placed = 0;
    for (let k = 0; k < count; k++) {
      const a = Math.random() * TAU, r = Math.sqrt(Math.random()) * spread;
      const px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r;
      if (waterSDF(px, pz) < 0.25) continue;
      const it = items[cursor];
      cursor = (cursor + 1) % MAX;
      it.active = true; it.x = px; it.z = pz; it.age = 0; it.life = 26 + Math.random() * 8;
      it.phase = Math.random() * TAU;
      it.mesh.visible = true;
      it.mesh.position.set(px, WATER_LEVEL + 0.02, pz);
      placed++;
    }
    return placed;
  }

  function nearest(x, z, maxDist) {
    let best = null, bestD = maxDist * maxDist;
    for (const it of items) {
      if (!it.active) continue;
      const dx = it.x - x, dz = it.z - z;
      const d2 = dx * dx + dz * dz;
      if (d2 < bestD) { bestD = d2; best = it; }
    }
    return best;
  }

  function eat(it, rippleFn) {
    if (!it.active) return;
    it.active = false;
    it.mesh.visible = false;
    rippleFn?.(it.x, it.z, 0.34, 1.5, 0.46);
  }

  function update(time, dt) {
    for (const it of items) {
      if (!it.active) continue;
      it.age += dt;
      if (it.age >= it.life) { it.active = false; it.mesh.visible = false; continue; }
      const fade = clamp((it.life - it.age) / 2.5, 0, 1);
      const s = it.sc * fade * (1 + 0.08 * Math.sin(time * 5 + it.phase));
      it.mesh.scale.setScalar(s);
      it.mesh.position.set(it.x, WATER_LEVEL + 0.018 + Math.sin(time * 2.2 + it.phase) * 0.008, it.z);
      it.mesh.rotation.y = time * 0.6 + it.phase;
    }
  }

  return { items, spawn, nearest, eat, update };
}

/* ================================================================== */
/*  Koi pond                                                           */
/* ================================================================== */

const KOI_PALETTES = [
  { a: '#f7f1e6', b: '#e2492f', kind: 'kohaku' },
  { a: '#f7f1e6', b: '#e2492f', kind: 'tancho' },
  { a: '#f7f1e6', b: '#f0783c', kind: 'sanke' },
  { a: '#f1c04a', b: '#ffe39a', kind: 'ogon' },
  { a: '#2b2f36', b: '#f0783c', kind: 'showa' },
  { a: '#e9583a', b: '#ffd7a6', kind: 'benigoi' },
  { a: '#f7f1e6', b: '#2b2f36', kind: 'shiro' },
  { a: '#f3b23c', b: '#fbe3a2', kind: 'yamabuki' },
];

function makeKoi(kind, palette, seed) {
  const rnd = mulberry32(seed);
  const g = new THREE.Group();
  const matA = stdMat(palette.a, { rough: 0.55 });
  const matB = stdMat(palette.b, { rough: 0.55 });
  const matInk = stdMat('#23262b', { rough: 0.6 });
  const bodyGeo = new THREE.SphereGeometry(1, 10, 8);
  const body = new THREE.Mesh(bodyGeo, matA);
  body.scale.set(0.062, 0.05, 0.2);
  body.castShadow = false;
  g.add(body);

  // patches
  const patch = (mat, x, y, z, sx, sy, sz) => {
    const p = new THREE.Mesh(bodyGeo, mat);
    p.position.set(x, y, z);
    p.scale.set(sx, sy, sz);
    g.add(p);
  };
  if (kind === 'kohaku' || kind === 'sanke') {
    patch(matB, 0.012, 0.03, 0.07, 0.05, 0.04, 0.075);
    patch(matB, -0.008, 0.026, -0.07, 0.048, 0.038, 0.06);
  } else if (kind === 'tancho') {
    patch(matB, 0, 0.036, 0.105, 0.042, 0.032, 0.05);
    patch(matInk, 0.02, 0.02, -0.08, 0.03, 0.034, 0.05);
  } else if (kind === 'showa') {
    patch(matB, 0.015, 0.028, 0.06, 0.052, 0.042, 0.08);
    patch(matA, -0.02, 0.024, -0.06, 0.042, 0.036, 0.07);
  } else if (kind === 'shiro') {
    patch(matB, 0.018, 0.03, 0.05, 0.052, 0.04, 0.085);
    patch(matB, -0.02, 0.024, -0.09, 0.04, 0.036, 0.055);
  } else if (kind === 'benigoi') {
    patch(matB, 0, -0.02, 0.0, 0.05, 0.04, 0.14);
  } else if (kind === 'yamabuki') {
    patch(matB, 0.01, 0.034, 0.03, 0.044, 0.034, 0.1);
  }

  // eyes
  for (const sx of [-1, 1]) {
    const eye = new THREE.Mesh(bodyGeo, matInk);
    eye.position.set(sx * 0.042, 0.014, 0.155);
    eye.scale.set(0.011, 0.011, 0.011);
    g.add(eye);
  }

  // tail fin (pivot at peduncle)
  const tail = new THREE.Group();
  tail.position.set(0, 0, -0.165);
  g.add(tail);
  const finGeo = new THREE.ConeGeometry(0.088, 0.2, 4, 1, false);
  finGeo.rotateX(-Math.PI / 2); // apex -> -Z? rotateX(-90): +Y -> -Z
  const fin = new THREE.Mesh(finGeo, matB);
  fin.position.z = -0.085;
  fin.scale.set(0.72, 0.16, 1); // flat horizontally-ish, wide fan
  tail.add(fin);
  // second lobe for a flowing veil tail
  const fin2 = new THREE.Mesh(finGeo, matB);
  fin2.position.set(0, -0.01, -0.13);
  fin2.rotation.x = 0.35;
  fin2.scale.set(0.55, 0.12, 1.15);
  tail.add(fin2);

  // dorsal fin
  const dorsGeo = new THREE.ConeGeometry(0.04, 0.085, 4, 1);
  dorsGeo.rotateX(-0.5);
  const dorsal = new THREE.Mesh(dorsGeo, matB);
  dorsal.position.set(0, 0.055, -0.01);
  dorsal.scale.set(0.35, 1, 1.7);
  g.add(dorsal);

  // pectoral fins
  const pecGeo = new THREE.ConeGeometry(0.05, 0.13, 4, 1);
  pecGeo.rotateZ(-Math.PI / 2); // apex -> +X
  const pecL = new THREE.Mesh(pecGeo, matB);
  pecL.position.set(-0.05, -0.02, 0.05);
  pecL.scale.set(0.95, 0.22, 0.8);
  g.add(pecL);
  const pecR = new THREE.Mesh(pecGeo, matB);
  pecR.position.set(0.05, -0.02, 0.05);
  pecR.scale.set(-0.95, 0.22, 0.8);
  g.add(pecR);

  g.scale.setScalar(1.28 + rnd() * 0.36);
  g.userData = { tail, pecL, pecR };
  return g;
}

function buildKoi(scene, ripple, pellets, rnd) {
  const group = new THREE.Group();
  group.name = 'koi';
  scene.add(group);
  const orbits = [
    { cx: -7.35, cz: 4.35, r0: 0.45, r1: 1.85, n: 7 },
    { cx: -4.85, cz: 5.35, r0: 0.5, r1: 2.0, n: 7 },
    { cx: -2.55, cz: 5.55, r0: 0.35, r1: 1.15, n: 5 },
    { cx: -7.8, cz: 3.2, r0: 0.35, r1: 1.25, n: 4 },
    { cx: -5.6, cz: 3.3, r0: 0.35, r1: 1.1, n: 3 },
  ];
  const fish = [];
  let idx = 0;
  for (const o of orbits) {
    for (let k = 0; k < o.n; k++) {
      const pal = KOI_PALETTES[idx % KOI_PALETTES.length];
      const g = makeKoi(pal.kind, pal, 300 + idx * 13);
      group.add(g);
      // starting position inside the orbit ring
      let sx = o.cx, sz = o.cz;
      if (waterSDF(o.cx, o.cz) < 0.5) {
        for (let tries = 0; tries < 12; tries++) {
          const tx = -4.8 + (rnd() - 0.5) * 7, tz = 4.8 + (rnd() - 0.5) * 4.5;
          if (waterSDF(tx, tz) > 0.6) { sx = tx; sz = tz; break; }
        }
      }
      const ang = rnd() * TAU;
      const speed = 0.24 + rnd() * 0.24;
      fish.push({
        group: g, ...g.userData, kind: pal.kind,
        x: sx, z: sz, vx: Math.cos(ang) * speed, vz: Math.sin(ang) * speed,
        tx: sx, tz: sz, ox: o.cx, oz: o.cz, or0: o.r0, or1: o.r1,
        speed, timer: rnd() * 2.5, phase: rnd() * TAU, ph0: rnd() * TAU,
        depth: 0.025 + rnd() * 0.1, yaw: rnd() * TAU, wag: 0.6 + rnd() * 0.5,
        retarget() {
          for (let tries = 0; tries < 10; tries++) {
            const a = rnd() * TAU, r = lerp(this.or0, this.or1, Math.sqrt(rnd()));
            const tx = this.ox + Math.cos(a) * r, tz = this.oz + Math.sin(a) * r;
            if (waterSDF(tx, tz) > 0.62) { this.tx = tx; this.tz = tz; return; }
          }
          this.tx = -4.9 + (rnd() - 0.5) * 5.5;
          this.tz = 5.0 + (rnd() - 0.5) * 3.2;
          if (waterSDF(this.tx, this.tz) < 0.55) { this.tx = -4.85; this.tz = 5.35; }
        },
      });
      idx++;
    }
  }
  for (const f of fish) f.retarget();

  function update(time, dt, state) {
    for (const f of fish) {
      f.timer -= dt;
      let targetX = f.tx, targetZ = f.tz;
      let burst = 1;
      const pellet = pellets.nearest(f.x, f.z, 3.2);
      if (pellet) {
        targetX = pellet.x; targetZ = pellet.z;
        burst = 1.55;
        const dx = pellet.x - f.x, dz = pellet.z - f.z;
        if (dx * dx + dz * dz < 0.06) {
          pellets.eat(pellet, ripple.spawn);
          f.timer = 0.9 + Math.random() * 0.6;
          burst = 0.7;
          // after nibbling, wander again
          f.tx = f.x; f.tz = f.z;
        }
      } else if (f.timer <= 0) {
        f.retarget();
        f.timer = 1.4 + Math.random() * 3.2;
      }
      let dx = targetX - f.x, dz = targetZ - f.z;
      const d = Math.hypot(dx, dz);
      let want = f.speed * burst;
      if (d < 0.25) want *= 0.3;
      const dvx = d > 0.001 ? (dx / d) * want : 0;
      const dvz = d > 0.001 ? (dz / d) * want : 0;
      const k = 1 - Math.exp(-2.0 * dt);
      f.vx += (dvx - f.vx) * k;
      f.vz += (dvz - f.vz) * k;
      // gentle wiggle
      const sp = Math.hypot(f.vx, f.vz) || 0.001;
      const wig = Math.sin(f.phase * 0.5) * 0.06;
      let nx = f.x + (f.vx + (-f.vz / sp) * wig) * dt;
      let nz = f.z + (f.vz + (f.vx / sp) * wig) * dt;
      if (waterSDF(nx, nz) < 0.42) {
        // bump into the shore: turn around and pick a fresh target
        f.vx *= -0.6; f.vz *= -0.6;
        f.timer = 0;
        f.tx = f.x - dx * 0.5 + (rnd() - 0.5);
        f.tz = f.z - dz * 0.5 + (rnd() - 0.5);
        if (waterSDF(f.tx, f.tz) < 0.6) f.retarget();
        nx = f.x; nz = f.z;
      }
      f.x = nx; f.z = nz;
      const yaw = Math.atan2(f.vx, f.vz);
      f.yaw = angleLerp(f.yaw, yaw, 1 - Math.exp(-5.5 * dt));
      const spd = Math.hypot(f.vx, f.vz);
      f.phase += dt * (4.2 + spd * 8.5);
      const bob = Math.sin(time * 1.2 + f.ph0) * 0.012;
      f.group.position.set(f.x, WATER_LEVEL - 0.03 - f.depth * 0.72 + bob + (spd > f.speed * 1.2 ? 0.03 : 0), f.z);
      f.group.rotation.y = f.yaw + Math.sin(f.phase * 0.5) * 0.08;
      f.group.rotation.z = Math.sin(f.phase * 0.5 + 0.6) * 0.1;
      f.tail.rotation.y = Math.sin(f.phase) * f.wag;
      f.pecL.rotation.y = Math.sin(f.phase * 0.6) * 0.35;
      f.pecR.rotation.y = -Math.sin(f.phase * 0.6 + 0.5) * 0.35;
    }
  }

  return { group, fish, update };
}

/* ================================================================== */
/*  Routes & walking actors                                            */
/* ================================================================== */

export const HALL_YAW = 2.38;

function vLand(x, z, lift = 0.032) {
  return new V3(x, terrainHeight(x, z) + lift, z);
}

function routeFromPoints(points, closed = false) {
  const curve = new THREE.CatmullRomCurve3(points, closed, 'centripetal', 0.5);
  curve.arcLengthDivisions = 700;
  return { curve, length: curve.getLength(), closed };
}

function buildGrandLoop() {
  const pts = [];
  const L = (x, z) => pts.push(vLand(x, z));
  const red = (z) => pts.push(new V3(BRIDGES.red.x, BRIDGE_Y.red(z) + 0.022, z));
  const slab = (z) => pts.push(new V3(BRIDGES.slab.x, BRIDGE_Y.slab(z) + 0.022, z));
  L(5.2, 1.2);
  for (const z of [1.25, 2.2, 3.15, 4.1, 5.06]) red(z);
  for (const [x, z] of [[4.86, 6.15], [4.62, 7.7], [4.74, 9.15], [5.04, 10.25]]) L(x, z);
  for (const z of [10.45, 11.2, 11.95, 12.75, 13.55, 14.3, 14.66]) slab(z);
  for (const [x, z] of [
    [5.3, 14.85], [4.5, 15.35], [3.6, 15.9], [2.55, 16.3], [1.8, 15.85], [1.4, 15.55], [0.5, 15.55],
    [-1.6, 15.62], [-4.4, 15.28], [-7.0, 14.4], [-9.1, 13.15], [-10.9, 12.05], [-12.55, 10.2],
    [-12.45, 9.55], [-12.95, 7.6], [-12.75, 5.2], [-12.35, 2.8], [-11.25, 0.65], [-9.6, -0.95],
    [-7.6, -1.82], [-5.3, -1.95], [-3.1, -2.0], [-1.0, -2.45], [0.9, -1.62], [2.8, -0.85], [4.4, 0.05],
  ]) L(x, z);
  return routeFromPoints(pts, true);
}

function buildRoutes() {
  return {
    grand: buildGrandLoop(),
    courtyard: routeFromPoints([[5.2, 1.2], [5.6, -0.1], [6.4, -1.18], [7.55, -1.72], [8.52, -1.42], [8.8, -0.95], [8.8, -1.45]].map(([x, z]) => vLand(x, z))),
    garden: routeFromPoints([[4.78, 8.95], [5.85, 9.72], [7.0, 9.62], [8.15, 9.2], [9.2, 8.9], [9.62, 8.6], [10.22, 8.45]].map(([x, z]) => vLand(x, z))),
    promenade: routeFromPoints([[0.5, 15.55], [-1.6, 15.62], [-4.4, 15.28], [-7.0, 14.4], [-8.7, 13.45]].map(([x, z]) => vLand(x, z))),
    stairs: routeFromPoints([[1.3, -3.15], [0.55, -3.55], [-0.15, -3.85], [-0.85, -4.02], [-1.35, -4.1], [-1.7, -4.15]].map(([x, z]) => vLand(x, z, 0.035))),
  };
}

/** Attach a world-scale prop under a rig (compensating for the rig's scale) */
function propHolder(parent, obj, rig, { pos = [0, 0, 0], rot = [0, 0, 0], scale = 1 } = {}) {
  const h = new THREE.Group();
  h.position.set(pos[0], pos[1], pos[2]);
  h.rotation.set(rot[0], rot[1], rot[2]);
  h.scale.setScalar(scale / rig.s);
  h.add(obj);
  parent.add(h);
  return h;
}

function addRig(scene, rig) {
  scene.add(rig.group);
  return rig;
}

function makeWalker(scene, rig, route, opts) {
  scene.add(rig.group);
  return {
    rig, route, s: opts.s ?? 0, dir: opts.dir ?? 1, mode: opts.mode ?? 'pingpong',
    speed: opts.speed ?? 0.3, pose: opts.pose ?? null, extra: opts.extra ?? null, stride: opts.stride ?? 1,
    phase: opts.phase ?? Math.random() * TAU, yaw: 0, turn: 0, init: false,
  };
}

function updateWalker(w, time, dt) {
  const r = w.route;
  const u0 = clamp(w.s / r.length, 0, 1);
  const tan0 = r.curve.getTangentAt(u0);
  const ty0 = Math.atan2(tan0.x * w.dir, tan0.z * w.dir);
  if (!w.init) { w.yaw = ty0; w.init = true; }
  const diff = Math.abs((((ty0 - w.yaw + Math.PI) % TAU) + TAU) % TAU - Math.PI);
  w.turn = damp(w.turn, clamp(diff / 1.3, 0, 1), 6, dt);
  const slow = 1 - 0.78 * w.turn;
  w.s += w.dir * w.speed * slow * dt;
  if (w.mode === 'loop') {
    w.s = ((w.s % r.length) + r.length) % r.length;
  } else if (w.s >= r.length) { w.s = r.length; w.dir = -1; }
  else if (w.s <= 0) { w.s = 0; w.dir = 1; }
  const u = w.mode === 'loop' ? w.s / r.length : clamp(w.s / r.length, 0, 1);
  const p = r.curve.getPointAt(u);
  const tan = r.curve.getTangentAt(u);
  const tyaw = Math.atan2(tan.x * w.dir, tan.z * w.dir);
  w.yaw = angleLerp(w.yaw, tyaw, 1 - Math.exp(-7.0 * dt));
  w.phase += dt * w.speed * 12.5 * slow;
  const rig = w.rig;
  rig.group.position.copy(p);
  rig.group.rotation.y = w.yaw;
  walkPose(rig, w.phase, (0.86 + 0.14 * slow) * w.stride);
  w.pose?.(rig, time, w.phase, slow);
  w.extra?.(w, time, dt);
}

/* ------------------------------------------------------------------ */
/*  Kites                                                              */
/* ------------------------------------------------------------------ */

const KITE_PTS = 14;

function makeKiteRig(scene, { a, b, tail = 1.05, base, hand, yaw = 0, phase = 0 }) {
  const kite = makeKite({ a, b, tailLen: tail });
  kite.scale.setScalar(1.25);
  scene.add(kite);
  const arr = new Float32Array(KITE_PTS * 3);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
  const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: '#f6eedb', transparent: true, opacity: 0.8 }));
  line.frustumCulled = false;
  scene.add(line);
  return { kite, line, arr, geo, base: new V3(...base), hand: new V3(...hand), yaw, phase };
}

function updateKite(k, time) {
  const sx = Math.sin(time * 0.72 + k.phase) * 0.42 + Math.sin(time * 1.9 + 0.5) * 0.09;
  const sy = Math.sin(time * 1.05 + k.phase * 1.4) * 0.26;
  const sz = Math.cos(time * 0.58 + k.phase) * 0.32;
  const kx = k.base.x + sx, ky = k.base.y + sy, kz = k.base.z + sz;
  k.kite.position.set(kx, ky, kz);
  k.kite.rotation.set(
    Math.sin(time * 1.25 + k.phase) * 0.14,
    k.yaw + Math.sin(time * 0.45) * 0.32,
    0.22 + Math.cos(time * 1.2 + k.phase) * 0.2,
  );
  const bows = k.kite.userData?.bows || [];
  for (let i = 0; i < bows.length; i++) {
    bows[i].mesh.rotation.z = Math.sin(time * 3.4 + bows[i].phase) * 0.5 + (i % 2 ? 0.35 : -0.35);
  }
  const hx = k.hand.x, hy = k.hand.y, hz = k.hand.z;
  const ex = kx, ey = ky - 0.42 * 1.25, ez = kz;
  for (let i = 0; i < KITE_PTS; i++) {
    const t = i / (KITE_PTS - 1);
    const sag = Math.sin(t * Math.PI);
    k.arr[i * 3] = lerp(hx, ex, t) - sag * 0.22 + Math.sin(t * 5.0 + time * 1.6) * 0.05 * sag;
    k.arr[i * 3 + 1] = lerp(hy, ey, t) - sag * 0.42 * (1 - t * 0.3) + Math.sin(t * 6.0 + time * 2.1) * 0.035 * sag;
    k.arr[i * 3 + 2] = lerp(hz, ez, t) + sag * 0.16 + Math.cos(t * 4.0 + time * 1.8) * 0.045 * sag;
  }
  k.geo.attributes.position.needsUpdate = true;
}

/* ================================================================== */
/*  The living world                                                   */
/* ================================================================== */

export function createLife(scene, ctx, nature) {
  const ripple = createRipplePool(scene);
  const pellets = createPellets(scene, ripple);
  const rnd = mulberry32(20260425);
  const koi = buildKoi(scene, ripple, pellets, rnd);
  const boats = createBoats(ctx, { onRipple: ripple.spawn });
  scene.add(boats.group);
  const ambient = createAmbient(scene, nature?.anchors);
  const routes = buildRoutes();
  const walkers = [];
  const tickers = [];
  const mats = ctx.mats;

  /* ---------- 1. Parasol stroller on the grand loop ---------- */
  {
    const rig = addRig(scene, createPerson({
      height: 0.57, robe: '#f4ebe0', trim: '#c26a7a', accent: '#a83a2e', female: true, hat: 'bun',
      sleeve: '#fbf4ec', pants: '#b58a7e',
    }));
    propHolder(rig.body, makeParasol({ radius: 0.36, pole: 0.3, color: '#f1c375', trim: '#c4573f', ribs: 9 }), rig,
      { pos: [0.28, 1.5, 0.22], rot: [-0.07, 0, -0.12] });
    walkers.push(makeWalker(scene, rig, routes.grand, {
      mode: 'loop', s: routes.grand.length * 0.06, speed: 0.36, phase: 0.4, stride: 0.92,
      pose: (r) => {
        r.armR.rotation.set(-2.38, 0, 0.34);
        r.armL.rotation.x *= 0.5;
        r.head.rotation.y = Math.sin(r.head.rotation.y * 0.0 + 0.2);
      },
    }));
  }

  /* ---------- 2. Lantern bearer on the grand loop ---------- */
  {
    const rig = addRig(scene, createPerson({
      height: 0.58, robe: '#476879', trim: '#efe2c4', accent: '#d6a649', hat: 'cap',
      sleeve: '#557a8c', pants: '#3d434c',
    }));
    const pole = new THREE.Group();
    pole.add(cylMesh(0.011, 0.015, 0.62, stdMat('#4a3524', { rough: 0.8 }), 0, 0.31, 0, 6, false, false));
    pole.add(sphMesh(0.024, stdMat('#d6a649', { rough: 0.4, metal: 0.6 }), 0, 0.638, 0, 1, 1, 1, false, 6));
    // short cross-arm at the tip from which the lantern hangs
    const arm = cylMesh(0.01, 0.01, 0.14, stdMat('#4a3524', { rough: 0.8 }), 0, 0.6, 0.07, 5, false, false);
    arm.rotation.x = Math.PI / 2;
    pole.add(arm);
    propHolder(rig.body, pole, rig, { pos: [0.29, 1.1, 0.2], rot: [0.2, 0, -0.06] });
    ctx.addLantern(rig.group, { x: 0.28, y: 2.86, z: 0.62, scale: 1.02 / rig.s, color: 'red', phase: 0.7, amp: 0.13 });
    walkers.push(makeWalker(scene, rig, routes.grand, {
      mode: 'loop', s: routes.grand.length * 0.58, speed: 0.4, phase: 1.9, stride: 0.98,
      pose: (r) => { r.armR.rotation.set(-2.3, 0, 0.26); r.armL.rotation.x *= 0.6; },
    }));
  }

  /* ---------- 3. Scholar strolling to 墨香斋 ---------- */
  {
    const rig = addRig(scene, createPerson({
      height: 0.57, robe: '#5d7ea0', trim: '#f1e7d0', accent: '#c9a25c', hat: 'scholar',
      sleeve: '#6c8eb0', pants: '#3f4b5a',
    }));
    propHolder(rig.body, makeScroll({ w: 0.24, h: 0.11 }), rig, { pos: [0.02, 1.1, 0.24], rot: [-0.45, 0, 0.08] });
    walkers.push(makeWalker(scene, rig, routes.courtyard, {
      s: routes.courtyard.length * 0.32, dir: 1, speed: 0.29, phase: 1.3, stride: 0.94,
      pose: (r, time) => {
        r.armL.rotation.set(-1.05 + Math.sin(time * 0.7) * 0.03, 0, -0.32);
        r.head.rotation.y = Math.sin(time * 0.5) * 0.18;
      },
    }));
  }

  /* ---------- 4. Fan lady in the garden ---------- */
  {
    const rig = addRig(scene, createPerson({
      height: 0.55, robe: '#cfe2cf', trim: '#4c8e80', accent: '#c95a54', female: true, hat: 'bun',
      sleeve: '#e2efe2', pants: '#9ab3a2',
    }));
    const fanHolder = propHolder(rig.armR, makeFan({ color: '#f6e7c8', frame: '#8a5a33', r: 0.105 }), rig,
      { pos: [0, -0.48, 0.08], rot: [1.3, 0, 0] });
    walkers.push(makeWalker(scene, rig, routes.garden, {
      s: routes.garden.length * 0.58, dir: -1, speed: 0.26, phase: 2.2, stride: 0.85,
      pose: (r, time) => {
        r.armR.rotation.set(-1.2 + Math.sin(time * 0.9) * 0.08, 0, 0.36);
        fanHolder.rotation.z = Math.sin(time * 2.2) * 0.38;
        r.head.rotation.y = Math.sin(time * 0.6) * 0.32;
      },
    }));
  }

  /* ---------- 5. Elder with a staff on the promenade ---------- */
  {
    const rig = addRig(scene, createPerson({
      height: 0.55, robe: '#8a7a68', trim: '#4a3b2c', accent: '#a24a32', hat: 'cap', hair: '#cfc8ba',
      beard: true, sleeve: '#9a8a76', pants: '#4a4138', skin: '#e8bd98',
    }));
    propHolder(rig.body, makeStaff({ height: 0.6 }), rig, { pos: [0.27, 0, 0.16], rot: [-0.05, 0, 0.03] });
    walkers.push(makeWalker(scene, rig, routes.promenade, {
      s: 0.4, dir: 1, speed: 0.2, phase: 0.8, stride: 0.78,
      pose: (r) => {
        r.armR.rotation.set(-0.62, 0, 0.26);
        r.armL.rotation.x *= 0.45;
        r.body.rotation.x += 0.14;
        r.head.rotation.x += 0.06;
      },
    }));
  }

  /* ---------- 6. Pilgrim climbing to 栖云阁 ---------- */
  {
    const rig = addRig(scene, createPerson({
      height: 0.56, robe: '#c98a3a', trim: '#8c4a26', accent: '#7a3b20', hat: 'none',
      sleeve: '#d69a4e', pants: '#6d5a45',
    }));
    propHolder(rig.body, makeStaff({ height: 0.62, color: '#6f4a2a' }), rig, { pos: [0.27, 0, 0.14], rot: [-0.05, 0, 0.03] });
    walkers.push(makeWalker(scene, rig, routes.stairs, {
      s: 0.12, dir: 1, speed: 0.2, phase: 3.0, stride: 0.74,
      pose: (r) => {
        r.armR.rotation.set(-0.8, 0, 0.22);
        r.armL.rotation.x *= 0.5;
        r.body.rotation.x += 0.11;
      },
    }));
  }

  /* ---------- 7. Sweeper by the front promenade ---------- */
  {
    const rig = addRig(scene, createPerson({
      height: 0.56, robe: '#7d8a84', trim: '#3f4a46', accent: '#b0703c', hat: 'straw',
      pants: '#464b48', sleeve: '#8d9b95', skin: '#e8bd98',
    }));
    const bx = -2.05, bz = 14.68;
    rig.group.position.set(bx, terrainHeight(bx, bz) + 0.02, bz);
    rig.group.rotation.y = 0.2;
    const broom = propHolder(rig.body, makeBroom(), rig, { pos: [0.14, 0, 0.36], rot: [0.18, 0.1, 0.04], scale: 0.46 });
    rig.legL.rotation.z = -0.07; rig.legR.rotation.z = 0.07;
    tickers.push((time) => {
      const s = Math.sin(time * 1.45);
      broom.rotation.x = 0.18 + s * 0.13;
      broom.rotation.z = 0.04 + Math.sin(time * 1.45 + 0.5) * 0.045;
      rig.body.rotation.set(0.12 + s * 0.02, 0, s * 0.06);
      rig.armL.rotation.set(-1.1 + s * 0.16, 0, -0.34);
      rig.armR.rotation.set(-1.22 + s * 0.18, 0, 0.4);
    });
  }

  /* ---------- 8. Tea under the blossom tree ---------- */
  {
    const floorY = PLACES.teaTable.y;
    const tx = PLACES.teaTable.x, tz = PLACES.teaTable.z;
    const tableG = new THREE.Group();
    tableG.position.set(tx, floorY, tz);
    tableG.name = 'tea-table';
    tableG.add(cylMesh(0.3, 0.34, 0.05, mats.stoneDark, 0, 0.025, 0, 12, false, true));
    tableG.add(cylMesh(0.13, 0.2, 0.38, mats.stone, 0, 0.23, 0, 10, false, true));
    tableG.add(cylMesh(0.36, 0.33, 0.06, mats.marble, 0, 0.45, 0, 24, false, true));
    const topY = 0.48;
    // celadon teapot
    const porcelain = stdMat('#eef1ec', { rough: 0.28 });
    const celadon = stdMat('#9fc3b6', { rough: 0.32 });
    tableG.add(sphMesh(0.075, celadon, 0.02, topY + 0.085, -0.03, 1, 0.92, 1, true, 12));
    tableG.add(cylMesh(0.036, 0.05, 0.03, celadon, 0.02, topY + 0.155, -0.03, 10, false, false));
    tableG.add(sphMesh(0.022, celadon, 0.02, topY + 0.182, -0.03, 1, 1, 1, false, 8));
    const spout = cylMesh(0.012, 0.028, 0.11, celadon, 0.115, topY + 0.095, -0.03, 7, false, false);
    spout.rotation.z = -0.95;
    tableG.add(spout);
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.013, 6, 14), celadon);
    handle.position.set(-0.065, topY + 0.085, -0.03);
    tableG.add(handle);
    // cups
    for (const [cx, cz] of [[0.18, 0.1], [-0.12, 0.16], [0.06, -0.19], [-0.16, -0.1]]) {
      tableG.add(cylMesh(0.034, 0.024, 0.042, porcelain, cx, topY + 0.024, cz, 12, false, false));
      const tea = new THREE.Mesh(new THREE.CircleGeometry(0.028, 12), stdMat('#b9853f', { rough: 0.3 }));
      tea.rotation.x = -Math.PI / 2;
      tea.position.set(cx, topY + 0.043, cz);
      tableG.add(tea);
    }
    // plate of pastries
    tableG.add(cylMesh(0.085, 0.07, 0.018, porcelain, 0.1, topY + 0.012, -0.2, 16, false, false));
    for (const [px, pz, c] of [[0.07, -0.22, '#e2a85c'], [0.12, -0.19, '#f0c987'], [0.1, -0.145, '#d98c8c']]) {
      tableG.add(sphMesh(0.033, stdMat(c, { rough: 0.7 }), px, topY + 0.045, pz, 1, 0.72, 1, false, 8));
    }
    scene.add(tableG);

    const seatH = 0.25;
    const stoolA = makeStool(seatH, 0.115, '#7a5636');
    stoolA.position.set(7.53, floorY + 0.012, 9.69);
    scene.add(stoolA);
    const stoolB = makeStool(seatH, 0.115, '#7a5636');
    stoolB.position.set(7.98, floorY + 0.012, 8.87);
    scene.add(stoolB);

    const makeDrinker = (x, z, yaw, opts, ph) => {
      const rig = addRig(scene, createPerson(opts));
      sitPose(rig);
      rig.group.position.set(x, floorY + seatH - 0.86 * rig.s, z);
      rig.group.rotation.y = yaw;
      propHolder(rig.armR, cylMesh(0.02, 0.014, 0.028, porcelain, 0, 0, 0, 10, false, false), rig,
        { pos: [0, -0.5, 0.055], rot: [0.15, 0, 0] });
      tickers.push((time) => {
        const sip = Math.pow(Math.max(0, Math.sin(time * 0.62 + ph)), 5);
        rig.armR.rotation.set(-1.25 - sip * 1.02, 0, 0.3 + sip * 0.28);
        rig.armL.rotation.set(-0.95 + Math.sin(time * 0.5 + ph) * 0.04, 0, -0.2);
        rig.head.rotation.set(-0.04 + sip * 0.12, Math.sin(time * 0.35 + ph * 2.1) * 0.24 * (1 - sip), 0);
        rig.body.rotation.z = Math.sin(time * 0.45 + ph) * 0.016;
      });
    };
    makeDrinker(7.53, 9.69, Math.atan2(7.75 - 7.53, 9.26 - 9.69), {
      height: 0.53, robe: '#cfe0d6', trim: '#5c8a7a', accent: '#c95a54', female: true, hat: 'bun',
      sleeve: '#e3efe6', pants: '#9ab3a2',
    }, 0.6);
    makeDrinker(7.98, 8.87, Math.atan2(7.75 - 7.98, 9.26 - 8.87), {
      height: 0.55, robe: '#7c96b0', trim: '#f0e5cc', accent: '#b04a36', hat: 'scholar',
      sleeve: '#8ea8c2', pants: '#3f4a58',
    }, 2.4);
  }

  /* ---------- 9. Young scholar writing in 墨香斋 ---------- */
  {
    const floorY = PLACES.courtyard.y + 0.06;
    const deskX = 8.25, deskZ = -1.98;
    const desk = makeDesk({ w: 0.96, d: 0.42, h: 0.36, color: '#5f3a24' });
    desk.position.set(deskX, floorY, deskZ);
    scene.add(desk);
    desk.add(boxMesh(0.36, 0.012, 0.25, stdMat('#f4ead4', { rough: 0.9 }), -0.02, 0.367, 0.02, false));
    for (let i = 0; i < 4; i++) {
      desk.add(boxMesh(0.012, 0.005, 0.15 - i * 0.022, stdMat('#2a2420', { rough: 0.8 }), -0.13 + i * 0.055, 0.377, 0.02 + (i % 2) * 0.018, false));
    }
    desk.add(boxMesh(0.085, 0.022, 0.12, stdMat('#1e2024', { rough: 0.5 }), 0.27, 0.375, 0.02, false));
    desk.add(cylMesh(0.032, 0.036, 0.11, stdMat('#7f9c8f', { rough: 0.4 }), -0.34, 0.415, -0.08, 10, false, true));
    for (let i = 0; i < 3; i++) {
      const b = cylMesh(0.008, 0.008, 0.19, stdMat(i ? '#6b4a2e' : '#d8c7a4', { rough: 0.6 }), -0.34 + (i - 1) * 0.018, 0.49, -0.08 + (i % 2) * 0.012, 5, false, false);
      b.rotation.z = (i - 1) * 0.18;
      desk.add(b);
    }
    const bookCols = ['#3e5f8a', '#8a3e36', '#d6b36a'];
    for (let i = 0; i < 3; i++) {
      const bk = boxMesh(0.26 - i * 0.02, 0.035, 0.19, stdMat(bookCols[i], { rough: 0.8 }), 0.31, 0.378 + i * 0.037, -0.08, false);
      bk.rotation.y = 0.15 * (i - 1);
      desk.add(bk);
    }
    desk.add(cylMesh(0.045, 0.06, 0.05, mats.bronze, -0.38, 0.385, 0.13, 8, false, false));
    desk.add(cylMesh(0.022, 0.026, 0.13, stdMat('#f4ead4', { rough: 0.7 }), -0.38, 0.47, 0.13, 8, false, false));
    const flame = sphMesh(0.03, stdMat('#ffd27a', { rough: 0.5, emissive: '#ffb347', ei: 2.4 }), -0.38, 0.555, 0.13, 0.7, 1.35, 0.7, false, 7);
    desk.add(flame);

    const stool = makeStool(0.24, 0.11, '#4f3524');
    stool.position.set(deskX, floorY, -1.5);
    scene.add(stool);

    const rig = addRig(scene, createPerson({
      height: 0.57, robe: '#d6e3ea', trim: '#3f6b8c', accent: '#b8432f', hat: 'scholar',
      sleeve: '#e3edf2', pants: '#4a5560',
    }));
    sitPose(rig);
    rig.group.position.set(deskX, floorY + 0.24 - 0.86 * rig.s, -1.5);
    rig.group.rotation.y = Math.PI;
    const brush = new THREE.Group();
    brush.add(cylMesh(0.008, 0.011, 0.17, stdMat('#6b4a2e', { rough: 0.6 }), 0, 0.085, 0, 5, false, false));
    brush.add(cylMesh(0.002, 0.012, 0.045, stdMat('#1d1b1a', { rough: 0.7 }), 0, -0.022, 0, 5, false, false));
    propHolder(rig.armR, brush, rig, { pos: [0, -0.5, 0.05], rot: [1.25, 0, 0] });
    tickers.push((time) => {
      rig.armR.rotation.set(-1.08 + Math.sin(time * 3.1) * 0.055, 0, 0.3 + Math.sin(time * 3.1 + 1) * 0.075);
      rig.armL.rotation.set(-1.02, 0, -0.3);
      rig.head.rotation.set(0.2 + Math.sin(time * 0.9) * 0.025, Math.sin(time * 0.45) * 0.08, 0);
      rig.body.rotation.z = Math.sin(time * 0.7) * 0.018;
      flame.scale.y = 1.35 + Math.sin(time * 9.0) * 0.16;
      flame.scale.x = 0.7 + Math.sin(time * 7.3) * 0.06;
    });
  }

  /* ---------- 10. Painter on the terrace of 听澜轩 ---------- */
  {
    const hx = PLACES.hall.x, hz = PLACES.hall.z;
    const cy = Math.cos(HALL_YAW), sy = Math.sin(HALL_YAW);
    const toWorld = (lx, lz) => [hx + cy * lx + sy * lz, hz - sy * lx + cy * lz];
    const [px, pz] = toWorld(1.42, 1.14);
    const floorY = PLACES.hall.y + 0.28;
    const yaw = 2.2;
    const dx = px + Math.sin(yaw) * 0.44, dz = pz + Math.cos(yaw) * 0.44;

    const stool = makeStool(0.2, 0.1, '#5a3b26');
    stool.position.set(px, floorY, pz);
    scene.add(stool);

    const desk = makeDesk({ w: 0.8, d: 0.36, h: 0.3, color: '#5f3a24' });
    desk.position.set(dx, floorY, dz);
    desk.rotation.y = yaw;
    scene.add(desk);
    // propped painting
    const painting = makeCanvasPainting();
    const canvas = new THREE.Mesh(new THREE.PlaneGeometry(0.38, 0.297), new THREE.MeshStandardMaterial({
      map: painting, roughness: 0.88, metalness: 0, side: THREE.DoubleSide,
    }));
    canvas.position.set(0, 0.45, 0.0);
    canvas.rotation.set(0.42, Math.PI, 0);
    canvas.castShadow = false;
    desk.add(canvas);
    desk.add(boxMesh(0.4, 0.022, 0.045, stdMat('#4a3220', { rough: 0.7 }), 0, 0.307, 0.07, false));
    desk.add(boxMesh(0.03, 0.36, 0.03, stdMat('#4a3220', { rough: 0.7 }), 0, 0.42, -0.13, false));
    // painting kit
    desk.add(cylMesh(0.055, 0.04, 0.03, stdMat('#e9e3d2', { rough: 0.5 }), -0.3, 0.317, 0.06, 12, false, false));
    desk.add(cylMesh(0.035, 0.04, 0.09, stdMat('#7f9c8f', { rough: 0.4 }), -0.33, 0.345, -0.1, 8, false, true));
    for (let i = 0; i < 2; i++) {
      const br = cylMesh(0.007, 0.007, 0.17, stdMat('#6b4a2e', { rough: 0.6 }), -0.33 + i * 0.022, 0.41, -0.1, 5, false, false);
      br.rotation.z = (i - 0.5) * 0.3;
      desk.add(br);
    }
    desk.add(boxMesh(0.2, 0.03, 0.075, stdMat('#3e5f8a', { rough: 0.8 }), 0.28, 0.317, -0.07, false));

    const rig = addRig(scene, createPerson({
      height: 0.56, robe: '#e9e0cf', trim: '#7a8a6e', accent: '#3f6a7a', hat: 'scholar',
      sleeve: '#f1e9da', pants: '#4a4f48', beard: false,
    }));
    sitPose(rig);
    rig.group.position.set(px, floorY + 0.2 - 0.86 * rig.s, pz);
    rig.group.rotation.y = yaw;
    const brush = new THREE.Group();
    brush.add(cylMesh(0.008, 0.011, 0.16, stdMat('#6b4a2e', { rough: 0.6 }), 0, 0.08, 0, 5, false, false));
    brush.add(cylMesh(0.002, 0.012, 0.045, stdMat('#1d1b1a', { rough: 0.7 }), 0, -0.022, 0, 5, false, false));
    propHolder(rig.armR, brush, rig, { pos: [0, -0.5, 0.055], rot: [1.3, 0, 0] });
    tickers.push((time) => {
      rig.armR.rotation.set(-1.28 + Math.sin(time * 2.05) * 0.13, 0, 0.26 + Math.sin(time * 1.3) * 0.15);
      rig.armL.rotation.set(-1.0 + Math.sin(time * 0.7) * 0.03, 0, -0.3);
      rig.head.rotation.set(0.08 + Math.sin(time * 2.05 + 0.4) * 0.045, Math.sin(time * 0.4) * 0.22, 0.05 + Math.sin(time * 1.3) * 0.04);
      rig.body.rotation.z = Math.sin(time * 1.3 + 0.4) * 0.022;
    });
  }

  /* ---------- 11. Kite-flying children ---------- */
  {
    const ks = [];
    // kid 1 on the front lawn
    {
      const kx = -0.4, kz = 13.6;
      const gy = terrainHeight(kx, kz) + 0.01;
      const yaw = -2.78;
      const kid = addRig(scene, createPerson({
        height: 0.43, robe: '#d9533f', trim: '#f6e6c4', accent: '#e2b24a', hat: 'topknot',
        sleeve: '#e46652', pants: '#4d5562',
      }));
      kid.group.position.set(kx, gy, kz);
      kid.group.rotation.y = yaw;
      const hand = [kx + Math.sin(yaw) * 0.07 + Math.cos(yaw) * 0.11, gy + 0.36, kz + Math.cos(yaw) * 0.07 - Math.sin(yaw) * 0.11];
      const k = makeKiteRig(scene, { a: '#e2553f', b: '#f4c84e', tail: 1.05, base: [-1.9, gy + 3.55, 9.7], hand, yaw: 0.5, phase: 0.3 });
      ks.push(k);
      tickers.push((time) => {
        const hop = Math.abs(Math.sin(time * 2.3));
        kid.body.position.y = hop * 0.02;
        kid.legL.rotation.x = Math.sin(time * 2.3) * 0.14;
        kid.legR.rotation.x = -Math.sin(time * 2.3) * 0.14;
        kid.armR.rotation.set(-2.5 + Math.sin(time * 2.8) * 0.12, 0, 0.28);
        kid.armL.rotation.set(-0.95 + Math.sin(time * 1.1) * 0.08, 0, -0.32);
        kid.body.rotation.z = Math.sin(time * 1.15) * 0.06;
        kid.head.rotation.x = -0.24;
        updateKite(k, time);
      });
    }
    // kid 2 on the eastern hill
    {
      const kx = 11.9, kz = 0.6;
      const gy = terrainHeight(kx, kz) + 0.01;
      const yaw = 0.68;
      const kid = addRig(scene, createPerson({
        height: 0.41, robe: '#e7c15a', trim: '#3f7d7a', accent: '#c8553d', hat: 'bun', female: true,
        sleeve: '#f0d27a', pants: '#7d6a52',
      }));
      kid.group.position.set(kx, gy, kz);
      kid.group.rotation.y = yaw;
      const hand = [kx + Math.sin(yaw) * 0.07 + Math.cos(yaw) * 0.11, gy + 0.35, kz + Math.cos(yaw) * 0.07 - Math.sin(yaw) * 0.11];
      const k = makeKiteRig(scene, { a: '#3f98a8', b: '#f6d36a', tail: 1.0, base: [13.1, gy + 3.3, 3.1], hand, yaw: 2.3, phase: 1.9 });
      ks.push(k);
      tickers.push((time) => {
        const hop = Math.abs(Math.sin(time * 2.0 + 1.0));
        kid.body.position.y = hop * 0.018;
        kid.legL.rotation.x = Math.sin(time * 2.0 + 1.0) * 0.12;
        kid.legR.rotation.x = -Math.sin(time * 2.0 + 1.0) * 0.12;
        kid.armR.rotation.set(-2.45 + Math.sin(time * 2.4 + 0.6) * 0.12, 0, 0.3);
        kid.armL.rotation.set(-0.9 + Math.sin(time * 1.0) * 0.08, 0, -0.3);
        kid.body.rotation.z = Math.sin(time * 1.05 + 0.8) * 0.06;
        kid.head.rotation.x = -0.2;
        updateKite(k, time);
      });
    }
  }

  /* ---------- 12. A cat dozing on the courtyard wall ---------- */
  {
    const cat = makeCat();
    cat.position.set(10.32, 4.075, -0.89);
    cat.rotation.y = 0.12;
    cat.scale.setScalar(1.12);
    scene.add(cat);
    const tail = cat.userData.tail;
    tickers.push((time) => {
      tail.rotation.y = Math.sin(time * 0.9) * 0.4;
      tail.rotation.x = Math.sin(time * 0.62 + 1.0) * 0.14;
    });
  }

  /* ---------- Feeding & frame update ---------- */
  function feedAt(x, z) {
    if (waterSDF(x, z) < 0.32) return { ok: false, reason: 'Not water' };
    const n = pellets.spawn(x, z, 7, 0.46);
    if (!n) return { ok: false, reason: 'Not water' };
    ripple.spawn(x, z, 0.58, 2.3, 0.52);
    ripple.spawn(x + 0.12, z - 0.07, 0.34, 1.7, 0.4);
    ripple.spawn(x - 0.09, z + 0.1, 0.28, 1.5, 0.34);
    return { ok: true, count: n };
  }

  function update(time, dt, state) {
    ripple.update(dt, state);
    pellets.update(time, dt);
    koi.update(time, dt, state);
    boats.update(time, dt, state);
    ambient.update(time, dt, state);
    for (const w of walkers) updateWalker(w, time, dt);
    for (const fn of tickers) fn(time, dt, state);
  }

  return {
    ripple, pellets, koi, boats, ambient, walkers, feedAt, update,
    stats: { koi: koi.fish.length, walkers: walkers.length, tickers: tickers.length, boats: boats.boats.length },
  };
}
