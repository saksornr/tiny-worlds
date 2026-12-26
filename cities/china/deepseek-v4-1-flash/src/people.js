/* ------------------------------------------------------------------ */
/*  People — tiny inhabitants who climb stairways, stroll, dance,      */
/*  photograph, line up for hotpot and linger by the pagoda            */
/* ------------------------------------------------------------------ */
import * as THREE from 'three';
import { SITES } from './layout.js';
import { polyZExtentAtX, TAU, clamp, lerp, mulberry32, easeInOutCubic } from './utils.js';

const DEG = Math.PI / 180;

/* ---------------- small geometry helpers ---------------- */

function boxGeo(w, h, d, x = 0, y = 0, z = 0) {
  const g = new THREE.BoxGeometry(w, h, d);
  g.translate(x, y, z);
  return g;
}
function sphereGeo(r, x, y, z, ws = 8, hs = 6) {
  const g = new THREE.SphereGeometry(r, ws, hs);
  g.translate(x, y, z);
  return g;
}

/* ---------------- modes ---------------- */

function stairMode(path, speed, offset, s) {
  const pts = path.map((p) => new THREE.Vector3(p[0], p[1], p[2]));
  const lens = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const l = pts[i].distanceTo(pts[i + 1]);
    lens.push(l);
    total += l;
  }
  return { kind: 'stair', pts, lens, total, speed, offset, s, period: (2 * total) / speed };
}

function sampleStair(m, t, pose) {
  const cycle = ((t * m.speed + m.offset) % (2 * m.total) + 2 * m.total) % (2 * m.total);
  const back = cycle > m.total;
  let d = back ? 2 * m.total - cycle : cycle;
  let i = 0;
  while (i < m.lens.length - 1 && d > m.lens[i]) { d -= m.lens[i]; i++; }
  const a = m.pts[i], b = m.pts[i + 1];
  const u = m.lens[i] > 1e-6 ? clamp(d / m.lens[i], 0, 1) : 0;
  pose.x = lerp(a.x, b.x, u);
  pose.y = lerp(a.y, b.y, u) + 0.004;
  pose.z = lerp(a.z, b.z, u);
  const dir = back ? -1 : 1;
  pose.rot = Math.atan2((b.x - a.x) * dir, (b.z - a.z) * dir);
  const ph = cycle * 13.5;
  pose.legL = Math.sin(ph) * 0.62;
  pose.legR = -Math.sin(ph) * 0.62;
  pose.armL = -Math.sin(ph) * 0.4;
  pose.armR = Math.sin(ph) * 0.4;
  pose.bobY = Math.abs(Math.cos(ph)) * 0.004;
  pose.tiltZ = Math.sin(ph) * 0.025;
}

function promenadeWalker(x0, x1, zOff, speed, dir, offset, s) {
  const range = x1 - x0;
  return { kind: 'prom', x0, x1, range, zOff, speed, dir, offset, s, period: (2 * range) / speed };
}

function sampleProm(m, t, pose, T) {
  const cyc = ((t * m.speed + m.offset) % (2 * m.range) + 2 * m.range) % (2 * m.range);
  const fwd = cyc < m.range;
  const d = fwd ? cyc : 2 * m.range - cyc;
  const x = m.x0 + d;
  const ext = polyZExtentAtX(T.polys.north[0], x);
  const z = (ext ? ext[1] : -6.3) - 0.1 + m.zOff;
  const sign = (fwd ? 1 : -1) * m.dir;
  pose.x = x;
  pose.y = 0.45 + 0.004;
  pose.z = z;
  pose.rot = sign > 0 ? Math.PI / 2 : -Math.PI / 2;
  const ph = cyc * 42;
  const sw = Math.sin(ph);
  pose.legL = sw * 0.66;
  pose.legR = -sw * 0.66;
  pose.armL = -sw * 0.46;
  pose.armR = sw * 0.46;
  pose.bobY = Math.abs(Math.cos(ph)) * 0.005;
  pose.tiltZ = Math.sin(ph) * 0.02;
}

function plazaOrbit(r, a0, speed, s, offset = 0) {
  return { kind: 'orbit', cx: -1.35, cz: 0.05, y: 3.95, r, a0, speed, s, offset };
}

function sampleOrbit(m, t, pose) {
  const a = m.a0 + m.speed * t;
  pose.x = m.cx + Math.cos(a) * m.r;
  pose.y = m.y + 0.003;
  pose.z = m.cz + Math.sin(a) * m.r;
  const dir = Math.sign(m.speed) || 1;
  pose.rot = Math.atan2(-Math.sin(a) * dir, Math.cos(a) * dir);
  const ph = t * 7.2 * Math.abs(m.speed) / 0.26 + m.offset;
  const sw = Math.sin(ph);
  pose.legL = sw * 0.55;
  pose.legR = -sw * 0.55;
  pose.armL = -sw * 0.36;
  pose.armR = sw * 0.36;
  pose.bobY = Math.abs(Math.cos(ph)) * 0.004;
  pose.tiltZ = Math.sin(ph) * 0.02;
}

/** photographer standing at the plaza edge, camera raised toward the monument */
function photoMode(x, y, z, cx, cz, s) {
  const rot = Math.atan2(cx - x, cz - z);
  return { kind: 'photo', x, y, z, rot, s, ph: Math.random() * 0 };
}

function samplePhoto(m, t, pose) {
  pose.x = m.x; pose.y = m.y + 0.002; pose.z = m.z;
  pose.rot = m.rot + Math.sin(t * 0.35 + m.ph) * 0.12;
  pose.armR = -2.28 + Math.sin(t * 1.3 + m.ph) * 0.1;
  pose.armL = -2.02 + Math.sin(t * 1.3 + m.ph + 0.7) * 0.08;
  pose.legL = 0.03; pose.legR = -0.03;
  pose.bobY = Math.abs(Math.sin(t * 0.6 + m.ph)) * 0.002;
  pose.tiltZ = Math.sin(t * 0.5 + m.ph) * 0.03;
  pose.headX = -0.12 + Math.sin(t * 0.8 + m.ph) * 0.05;
}

/** walks a gentle arc back and forth around the giant nine-grid hotpot */
function hotpotArcMode(r, a0, a1, angular, offset, s) {
  const span = a1 - a0;
  const period = (2 * span) / angular;
  return { kind: 'hpArc', cx: SITES.hotpot.x, cz: SITES.hotpot.z, y: SITES.hotpot.y, r, a0, a1, span, angular, offset, s, period };
}

function sampleHotpotArc(m, t, pose) {
  const cyc = ((t * m.angular + m.offset) % (2 * m.span) + 2 * m.span) % (2 * m.span);
  const fwd = cyc < m.span;
  const a = m.a0 + (fwd ? cyc : 2 * m.span - cyc);
  // slow down smoothly at either end of the arc
  const edge = Math.min(cyc, 2 * m.span - cyc) / 0.5;
  const pace = smooth01(clamp(edge, 0, 1));
  pose.x = m.cx + Math.cos(a) * m.r;
  pose.y = m.y + 0.004;
  pose.z = m.cz + Math.sin(a) * m.r;
  const dir = fwd ? 1 : -1;
  pose.rot = Math.atan2(Math.sin(a) * dir, -Math.cos(a) * dir);
  const ph = t * 7.8 + m.offset * 10;
  const sw = Math.sin(ph) * (0.25 + 0.75 * pace);
  pose.legL = sw * 0.52;
  pose.legR = -sw * 0.52;
  pose.armL = -sw * 0.34;
  pose.armR = sw * 0.34;
  pose.bobY = Math.abs(Math.cos(ph)) * 0.004 * pace;
}

function smooth01(x) { return x * x * (3 - 2 * x); }

/** standing admirer: gestures or points, subtly shifting weight */
function standMode(x, y, z, cx, cz, s, style) {
  return { kind: 'stand', x, y, z, rot: Math.atan2(cx - x, cz - z), s, style };
}

function sampleStand(m, t, pose) {
  pose.x = m.x; pose.y = m.y + 0.002; pose.z = m.z;
  const ph = m.ph || 0;
  pose.rot = m.rot;
  pose.legL = 0.02; pose.legR = -0.02;
  pose.bobY = Math.abs(Math.sin(t * 0.8 + ph)) * 0.002;
  pose.tiltZ = Math.sin(t * 0.55 + ph) * 0.035;
  if (m.style === 'hotpot') {
    // occasional pointing / waving at the pot
    const g = 0.5 + 0.5 * Math.sin(t * 0.55 + ph);
    pose.armR = -0.25 - g * 1.25 + Math.sin(t * 1.7 + ph) * 0.14;
    pose.armL = 0.08 + Math.sin(t * 0.8 + ph) * 0.12;
    pose.headX = -0.08 + Math.sin(t * 0.7 + ph) * 0.08;
  } else if (m.style === 'pagoda') {
    // one hand shielding the eyes while appreciating the view
    pose.armL = -1.9 + Math.sin(t * 0.6 + ph) * 0.12;
    pose.armR = -0.2 + Math.sin(t * 0.5 + ph) * 0.1;
    pose.headX = -0.16 + Math.sin(t * 0.4 + ph) * 0.06;
  } else if (m.style === 'tea') {
    // sipping from a tiny teacup
    const sip = Math.max(0, Math.sin(t * 0.5 + ph));
    pose.armR = -0.75 - sip * 1.15;
    pose.armL = -0.15;
    pose.headX = -0.05 - sip * 0.12;
  } else {
    pose.armL = 0.05; pose.armR = 0.05;
  }
  pose.armR = pose.armR ?? 0.05;
  pose.armL = pose.armL ?? 0.05;
  pose.headX = pose.headX ?? 0;
}

/** square dancers: hopping, clapping, twirling on the beat */
function sampleDance(m, t, pose) {
  const B = t * 2.05;
  const b = B + m.ph;
  const beat = 0.5 + 0.5 * Math.sin(b);
  const sway = Math.sin(b * 0.5 + m.x * 2.1);
  const hop = Math.pow(Math.abs(Math.sin(b)), 1.5) * 0.034;
  const spinCyc = ((t * 0.072 + m.ph * 0.083) % 1 + 1) % 1;
  const spin = TAU * easeInOutCubic(clamp((spinCyc - 0.76) / 0.24, 0, 1));
  pose.x = m.x + Math.cos(m.baseRot) * 0 + sway * 0.022;
  pose.y = m.y + 0.003 + hop;
  pose.z = m.z + Math.cos(b) * 0.018;
  pose.rot = m.baseRot + spin + sway * 0.32;
  pose.tiltZ = Math.sin(b * 0.5) * 0.11;
  // arms: alternate waving / clapping above the head
  const wave = Math.sin(b * 0.5 + 0.6);
  pose.armL = -2.15 - wave * 0.55 - beat * 0.15;
  pose.armR = -2.15 + wave * 0.55 - beat * 0.15;
  pose.legL = (0.5 + 0.5 * Math.sin(b)) * 0.45 * (Math.sin(b) > 0 ? 1 : 0.2);
  pose.legR = (0.5 + 0.5 * Math.sin(b + Math.PI)) * 0.45 * (Math.sin(b + Math.PI) > 0 ? 1 : 0.2);
  pose.bobY = 0;
}

function sampleWatch(m, t, pose) {
  pose.x = m.x; pose.y = m.y + 0.002; pose.z = m.z;
  const b = t * 2.05 + m.ph;
  pose.rot = m.rot;
  pose.tiltZ = Math.sin(b * 0.5) * 0.055;
  pose.bobY = Math.abs(Math.sin(b)) * 0.004;
  const clap = 0.5 + 0.5 * Math.sin(b * 2);
  pose.armL = -1.35 - clap * 0.4;
  pose.armR = -1.35 - clap * 0.4;
  pose.legL = 0.03; pose.legR = -0.03;
}

/* ------------------------------------------------------------------ */
/*  createPeople                                                       */
/* ------------------------------------------------------------------ */

export function createPeople(ctx) {
  const { scene, terrain: T } = ctx;
  const rng = mulberry32(90210);
  const group = new THREE.Group();
  group.name = 'people';

  const SHIRTS = ['#d94f3d', '#e8b23a', '#2f7f8f', '#f1e6cf', '#6a4c93', '#3d8b5a', '#e07a5f', '#d6456b', '#3a6ea8', '#e9c46a', '#2a9d8f', '#c8553d', '#f2cc8f', '#b56576', '#e76f51', '#f4a261', '#8ab17d', '#264653'];
  const PANTS = ['#2b3240', '#3b3f4a', '#4a4036', '#23324a', '#5a5148', '#1f2329', '#33384d'];
  const SKINS = ['#f2c9a0', '#e8b58a', '#d9a074', '#f6d3b3', '#c98f63', '#eec39a'];
  const HAIRS = ['#1c1614', '#2a1d17', '#141214', '#3a2a1f', '#15110f'];
  const FESTIVE = ['#d62828', '#f7b801', '#e63946', '#ffd166', '#c1121f', '#f4a261'];

  const people = [];
  function addPerson(mode, outfit = {}) {
    const p = { ...mode, shirt: outfit.shirt || SHIRTS[Math.floor(rng() * SHIRTS.length)], pants: outfit.pants || PANTS[Math.floor(rng() * PANTS.length)], skin: SKINS[Math.floor(rng() * SKINS.length)], hair: HAIRS[Math.floor(rng() * HAIRS.length)], ph2: rng() * TAU };
    if (p.kind === 'photo' || p.kind === 'stand') p.ph = rng() * TAU;
    people.push(p);
    return p;
  }

  /* ---- stairway climbers ---- */
  const stairDefs = [['pen', 6, 0.085, 0.72], ['liziba', 3, 0.08, 0.7], ['south', 5, 0.085, 0.7]];
  for (const [key, count, speed, s0] of stairDefs) {
    const path = T.stairs[key].path;
    // total length for offset spacing
    let total = 0;
    for (let i = 0; i < path.length - 1; i++) total += Math.hypot(path[i + 1][0] - path[i][0], path[i + 1][1] - path[i][1], path[i + 1][2] - path[i][2]);
    for (let i = 0; i < count; i++) {
      addPerson(stairMode(path, speed * (0.85 + rng() * 0.3), ((i + rng() * 0.5) / count) * 2 * total, s0 + rng() * 0.08));
    }
  }

  /* ---- Liberation Plaza: strollers around the monument, plus photographers ---- */
  for (let i = 0; i < 5; i++) {
    const r = 0.6 + rng() * 0.075;
    addPerson(plazaOrbit(r, rng() * TAU, (i % 2 === 0 ? 1 : -1) * (0.2 + rng() * 0.12), 0.94 + rng() * 0.12, rng() * TAU));
  }
  for (const d of [152, 190, 232, 268, 318, 344]) {
    const a = d * DEG;
    const x = -1.35 + Math.cos(a) * 0.92, z = 0.05 + Math.sin(a) * 0.92;
    addPerson(photoMode(x, 3.86, z, -1.35, 0.05, 0.98 + rng() * 0.08), { shirt: rng() > 0.5 ? '#40484f' : '#5b6770', pants: '#2f3542' });
  }

  /* ---- north-bank promenade strollers ---- */
  for (let i = 0; i < 18; i++) {
    const dir = i % 2 === 0 ? 1 : -1;
    addPerson(promenadeWalker(-6.15, 3.2, (rng() - 0.5) * 0.05, 0.085 + rng() * 0.06, dir, rng() * 12, 0.92 + rng() * 0.13));
  }

  /* ---- hotpot admirers ---- */
  for (let i = 0; i < 5; i++) {
    addPerson(hotpotArcMode(1.66, 84 * DEG, 346 * DEG, 0.2 + rng() * 0.04, (i / 5) * 2 * (262 * DEG) * 0.95, 0.92 + rng() * 0.1));
  }
  {
    const H = SITES.hotpot;
    for (const [r, deg] of [[1.45, 145], [1.45, 180], [1.45, 216]]) {
      const a = deg * DEG;
      const p = standMode(H.x + Math.cos(a) * r, H.y, H.z + Math.sin(a) * r, H.x, H.z, 0.94 + rng() * 0.08, 'hotpot');
      addPerson(p, { shirt: rng() > 0.5 ? '#d94f3d' : '#e8b23a' });
    }
  }

  /* ---- Nanshan pagoda: visitors taking in the view ---- */
  {
    const P = SITES.pagoda;
    for (const [r, deg] of [[0.6, 15], [0.6, 72], [0.6, 128]]) {
      const a = deg * DEG;
      addPerson(standMode(P.x + Math.cos(a) * r, P.y, P.z + Math.sin(a) * r, P.x, P.z, 0.92 + rng() * 0.08, 'pagoda'));
    }
  }

  /* ---- teahouse patrons ---- */
  {
    const H = SITES.teahouse;
    addPerson(standMode(2.55, 0.5, 8.42, H.x, H.z, 0.95 + rng() * 0.06, 'tea'));
    addPerson(standMode(3.0, 0.5, 8.54, H.x, H.z, 0.93 + rng() * 0.06, 'tea'));
  }

  /* ---- north-bank square dance (广场舞) ---- */
  {
    const D = SITES.dance;
    for (let j = 0; j < 4; j++) {
      for (let i = 0; i < 3; i++) {
        const gx = (i - 1) * 0.25;
        const gz = (j - 1.5) * 0.17;
        const m = { x: D.x + gx, y: D.y, z: D.z + 0.02 + gz, baseRot: 0.15 + Math.sin((i + j) * 1.7) * 0.35 };
        const p = addPerson({ kind: 'dance', ...m, s: 0.92 + rng() * 0.1, ph: (i * 0.35 + j * 0.5) + rng() * 0.12 }, { shirt: FESTIVE[(i + j * 2) % FESTIVE.length], pants: rng() > 0.5 ? '#2b3240' : '#3b3f4a' });
        p.baseRot = m.baseRot;
      }
    }
    // onlookers clapping around the front & side
    for (const [x, z] of [[-4.9, -6.95], [-4.87, -6.72], [-4.9, -6.48], [-6.0, -6.62], [-5.97, -6.84]]) {
      const m = { kind: 'watch', x, y: 0.45, z, rot: Math.atan2(D.x - x, D.z - z), s: 0.92 + rng() * 0.1, ph: rng() * TAU };
      addPerson(m);
    }
  }

  const N = people.length;

  /* ---------------- instanced part meshes ---------------- */
  const legGeo = boxGeo(0.018, 0.062, 0.022, 0, -0.031, 0);
  const armGeo = boxGeo(0.014, 0.06, 0.017, 0, -0.03, 0);
  const torsoGeo = boxGeo(0.05, 0.072, 0.03, 0, 0.092, 0);
  // rounded shoulders: small block above torso
  const shoulderGeo = boxGeo(0.054, 0.02, 0.03, 0, 0.122, 0);
  const torsoMerged = mergeSimple([torsoGeo, shoulderGeo]);
  // head & hair are pivoted at the neck (y = 0.124) so they can tilt naturally
  const neckY = 0.124;
  const headGeo = sphereGeo(0.024, 0, 0.143 - neckY, 0, 8, 6);
  // hair cap: slightly larger sphere top clipped via phi/theta
  const hairGeo = makeHairGeo(neckY);

  const mkMat = () => new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.82, metalness: 0.0 });

  function inst(geo, cast = true) {
    const mesh = new THREE.InstancedMesh(geo, mkMat(), N);
    mesh.castShadow = cast;
    mesh.receiveShadow = false;
    mesh.frustumCulled = false;
    group.add(mesh);
    return mesh;
  }
  const meshes = {
    torso: inst(torsoMerged, true),
    head: inst(headGeo, true),
    hair: inst(hairGeo, false),
    legL: inst(legGeo, true),
    legR: inst(legGeo, true),
    armL: inst(armGeo, true),
    armR: inst(armGeo, true),
  };
  const c = new THREE.Color();
  people.forEach((p, i) => {
    meshes.torso.setColorAt(i, c.set(p.shirt));
    meshes.armL.setColorAt(i, c.set(p.shirt));
    meshes.armR.setColorAt(i, c.set(p.shirt));
    meshes.legL.setColorAt(i, c.set(p.pants));
    meshes.legR.setColorAt(i, c.set(p.pants));
    meshes.head.setColorAt(i, c.set(p.skin));
    meshes.hair.setColorAt(i, c.set(p.hair));
  });
  for (const m of Object.values(meshes)) if (m.instanceColor) m.instanceColor.needsUpdate = true;

  scene.add(group);

  /* ---------------- per-frame pose + matrix composition ---------------- */
  const root = new THREE.Object3D();
  const part = new THREE.Object3D();
  const rootM = new THREE.Matrix4();
  const partM = new THREE.Matrix4();
  const outM = new THREE.Matrix4();
  const pose = { x: 0, y: 0, z: 0, rot: 0, tiltZ: 0, legL: 0, legR: 0, armL: 0, armR: 0, bobY: 0, headX: 0 };

  function sample(p, t) {
    pose.x = 0; pose.y = 0; pose.z = 0; pose.rot = 0; pose.tiltZ = 0; pose.legL = 0; pose.legR = 0; pose.armL = 0; pose.armR = 0; pose.bobY = 0; pose.headX = 0;
    switch (p.kind) {
      case 'stair': sampleStair(p, t, pose); break;
      case 'prom': sampleProm(p, t, pose, T); break;
      case 'orbit': sampleOrbit(p, t, pose); break;
      case 'photo': samplePhoto(p, t, pose); break;
      case 'hpArc': sampleHotpotArc(p, t, pose); break;
      case 'stand': sampleStand(p, t, pose); break;
      case 'dance': sampleDance(p, t, pose); break;
      case 'watch': sampleWatch(p, t, pose); break;
      default: break;
    }
  }

  function writePart(mesh, i, px, py, pz, rx, ry, rz) {
    part.position.set(px, py, pz);
    part.rotation.set(rx, ry, rz);
    part.scale.set(1, 1, 1);
    part.updateMatrix();
    partM.copy(part.matrix);
    outM.multiplyMatrices(rootM, partM);
    mesh.setMatrixAt(i, outM);
  }

  function update(t) {
    for (let i = 0; i < N; i++) {
      const p = people[i];
      sample(p, t);
      const idle = (p.kind === 'photo' || p.kind === 'stand' || p.kind === 'watch');
      root.position.set(pose.x, pose.y + pose.bobY, pose.z);
      root.rotation.set(0, pose.rot, pose.tiltZ || 0);
      // subtle breathing scale
      const sc = p.s;
      root.scale.set(sc, sc, sc);
      root.updateMatrix();
      rootM.copy(root.matrix);

      // static parts
      part.rotation.set(0, 0, 0);
      writePart(meshes.torso, i, 0, 0, 0, 0, 0, 0);
      writePart(meshes.head, i, 0, neckY, 0, pose.headX || 0, 0, 0);
      writePart(meshes.hair, i, 0, neckY, 0, pose.headX || 0, 0, 0);

      // legs
      writePart(meshes.legL, i, -0.013, 0.062, 0, pose.legL, 0, -0.02);
      writePart(meshes.legR, i, 0.013, 0.062, 0, pose.legR, 0, 0.02);
      // arms (slightly splayed)
      writePart(meshes.armL, i, -0.032, 0.12, 0, pose.armL, 0, -0.1);
      writePart(meshes.armR, i, 0.032, 0.12, 0, pose.armR, 0, 0.1);
    }
    for (const m of Object.values(meshes)) m.instanceMatrix.needsUpdate = true;
  }

  update(0);

  return {
    group,
    meshes,
    people,
    count: N,
    update,
  };
}

/* ---------------- geometry helpers (after imports) ---------------- */

function mergeSimple(geos) {
  // merge non-indexed positions/normals/uvs manually (keeps only the attributes the standard material needs)
  const nonIndexed = geos.map((g) => (g.index ? g.toNonIndexed() : g));
  let total = 0;
  for (const g of nonIndexed) total += g.attributes.position.count;
  const pos = new Float32Array(total * 3), nor = new Float32Array(total * 3), uv = new Float32Array(total * 2);
  let o = 0;
  for (const g of nonIndexed) {
    const n = g.attributes.position.count;
    pos.set(g.attributes.position.array, o * 3);
    nor.set(g.attributes.normal.array, o * 3);
    if (g.attributes.uv) uv.set(g.attributes.uv.array, o * 2);
    o += n;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return out;
}

function makeHairGeo(neckY) {
  const g = new THREE.SphereGeometry(0.0258, 8, 6, 0, TAU, 0, Math.PI * 0.56);
  g.scale(1, 1.02, 1.04);
  g.translate(0, 0.1445 - neckY, -0.0025);
  // little top-knot for silhouette charm
  const bun = new THREE.SphereGeometry(0.0095, 6, 5);
  bun.translate(0, 0.172 - neckY, -0.012);
  return mergeSimple([g, bun]);
}
