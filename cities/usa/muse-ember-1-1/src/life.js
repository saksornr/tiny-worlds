import * as THREE from 'three';
import {
  rand, pick, chance, lerp, clamp, VX, HZ, bankX, TEX, MATS, std, box, sph, ico, cyl, cone,
  plane, hipRoof, makeLabel, signMat, V3, taperedCylGeo,
} from './core.js';
import { LANDMARK_INFO } from './landmarks.js';
import { makeLiveOak, makeLamp } from './city.js';

const SKINS = [0xf2c9a0, 0xe8b98a, 0xd9a066, 0xb97a4e, 0x8d5524, 0x6b4226, 0xffdbac];
const SHIRTS = [0xe4572e, 0xf2e3c1, 0x2a9d8f, 0xe9c46a, 0xef476f, 0x7fb5ad, 0xf7f0df, 0x5b8e7d, 0xd96f8a, 0x86a8c8, 0xe8a598, 0x9ab87c];
const PANTS = [0x2e4057, 0x5a4a38, 0xe8e0cc, 0x3d4a3a, 0x7d3a3a, 0x24425c, 0xc9bfa5];
const VX_HALF = [3.6, 3.1, 3.1, 3.1, 3.1, 3.6];
const HZ_HALF = [4.6, 3.1, 3.1, 3.1, 3.1, 3.1];
const tailMat = new THREE.MeshStandardMaterial({ color: 0x7d1f1f, emissive: 0xff2a2a, emissiveIntensity: .35, roughness: .4 });
MATS.neonMats.push(tailMat);

function angleLerp(a, b, t) {
  let d = (b - a) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * t;
}
function rectLoopPoints(x1, z1, x2, z2, step = 4) {
  const pts = [];
  const edge = (ax, az, bx, bz) => {
    const len = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(len / step));
    for (let i = 0; i < n; i++) pts.push(V3(lerp(ax, bx, i / n), 0, lerp(az, bz, i / n)));
  };
  edge(x1, z1, x2, z1); edge(x2, z1, x2, z2); edge(x2, z2, x1, z2); edge(x1, z2, x1, z1);
  return pts;
}
function blockSidewalkRect(c, r) {
  return {
    x1: VX[c] + VX_HALF[c] + 1.0, x2: VX[c + 1] - VX_HALF[c + 1] - 1.0,
    z1: HZ[r] + HZ_HALF[r] + 1.0, z2: HZ[r + 1] - HZ_HALF[r + 1] - 1.0,
  };
}

// ---------- tiny people ----------
export function makePerson(o = {}) {
  const skin = std(o.skin ?? pick(SKINS), { rough: .75 });
  const shirtCol = o.shirt ?? pick(SHIRTS);
  const shirt = std(shirtCol, { rough: .9 });
  const pants = std(o.pants ?? pick(PANTS), { rough: .95 });
  const dress = !!o.dress;
  const g = new THREE.Group();
  const mkLeg = (side) => {
    const hip = new THREE.Group(); hip.position.set(side * 0.13, 0.92, 0); g.add(hip);
    const thighMat = dress ? skin : pants;
    box(hip, thighMat, 0, -0.24, 0, .17, .48, .19, { cast: false });
    const knee = new THREE.Group(); knee.position.set(0, -0.48, 0); hip.add(knee);
    box(knee, dress ? skin : pants, 0, -0.21, 0, .15, .42, .17, { cast: false });
    box(knee, std(0x2b2118), 0, -0.44, 0.05, .17, .1, .3, { cast: false });
    return { hip, knee };
  };
  const legL = mkLeg(-1), legR = mkLeg(1);
  // torso
  const torso = new THREE.Mesh(taperedCylGeo(.185, .245, 10), shirt);
  torso.scale.y = .64; torso.position.y = 1.24; torso.castShadow = true; g.add(torso);
  if (dress) {
    const skirt = cone(g, shirt, 0, .58, 0, .5, .85, { cast: false });
    skirt.scale.z = .5 * 2 * .82;
  }
  const mkArm = (side) => {
    const sh = new THREE.Group(); sh.position.set(side * 0.27, 1.46, 0); g.add(sh);
    box(sh, shirt, 0, -0.14, 0, .13, .3, .15, { cast: false });
    box(sh, skin, 0, -0.42, 0, .11, .3, .13, { cast: false });
    sph(sh, skin, 0, -0.6, 0, .11, .12, .11, { cast: false });
    sh.rotation.z = side * 0.1;
    return sh;
  };
  const armL = mkArm(-1), armR = mkArm(1);
  // head
  const headG = new THREE.Group(); headG.position.set(0, 1.58, 0); g.add(headG);
  cyl(headG, skin, 0, -.02, 0, .1, .14, { cast: false });
  sph(headG, skin, 0, .16, 0, .43, .5, .45, { cast: false }).castShadow = true;
  const hat = o.hat ?? (chance(.45) ? 'hair' : pick(['cap', 'boater', 'hair', 'scarf']));
  const hairM = std(pick([0x2b2118, 0x4a3220, 0x6b4a2a, 0x8a8a8a, 0x1d1d1d]), { rough: 1 });
  if (hat === 'hair') {
    sph(headG, hairM, 0, .24, -0.04, .47, .38, .49, { cast: false });
    if (chance(.4)) sph(headG, hairM, 0, .02, -0.2, .44, .4, .2, { cast: false }); // bun/back hair
  } else if (hat === 'cap') {
    const capM = std(pick([0xc73e2e, 0x2a5a8f, 0x2e7d4f, 0xe9c46a]));
    sph(headG, capM, 0, .26, 0, .48, .3, .48, { cast: false });
    box(headG, capM, 0, .2, .3, .36, .05, .3, { cast: false });
  } else if (hat === 'boater') {
    const straw = std(0xe3c98a, { rough: 1 });
    cyl(headG, straw, 0, .38, 0, .27, .2, { cast: false });
    cyl(headG, straw, 0, .29, 0, .4, .05, { cast: false });
  } else if (hat === 'scarf') {
    sph(headG, std(pick([0xc73e2e, 0xe9c46a, 0x7b2d8e, 0x2a9d8f])), 0, .26, -0.03, .5, .36, .5, { cast: false });
  } else if (hat === 'feather') {
    sph(headG, std(pick([0x7b2d8e, 0x2e9e5b, 0xe9b93c])), 0, .3, 0, .44, .3, .44, { cast: false });
    cone(headG, std(0xe9b93c), .18, .62, 0, .13, .7, { rz: -0.35, cast: false });
    cone(headG, std(0x7b2d8e), -.1, .66, -.1, .11, .8, { rx: 0.25, cast: false });
  }
  return { group: g, legL: legL.hip, legR: legR.hip, kneeL: legL.knee, kneeR: legR.knee, armL, armR, head: headG, dress };
}
function poseWalk(p, phase, amp = 1) {
  const s = Math.sin(phase);
  p.legL.rotation.x = -s * .55 * amp;
  p.legR.rotation.x = s * .55 * amp;
  p.kneeL.rotation.x = Math.max(0, Math.sin(phase + 2.2)) * .65 * amp;
  p.kneeR.rotation.x = Math.max(0, Math.sin(phase + Math.PI + 2.2)) * .65 * amp;
  p.armL.rotation.x = s * .45 * amp;
  p.armR.rotation.x = -s * .45 * amp;
}
function poseSeated(p, armPose = 'lap') {
  p.legL.rotation.x = p.legR.rotation.x = -1.45;
  p.kneeL.rotation.x = p.kneeR.rotation.x = 1.35;
  if (armPose === 'table') { p.armL.rotation.x = -0.95; p.armR.rotation.x = -0.85; }
  else if (armPose === 'cup') { p.armL.rotation.x = -0.5; p.armR.rotation.x = -1.15; }
  else { p.armL.rotation.x = -0.25; p.armR.rotation.x = -0.35; }
}
function attachInstrument(p, kind) {
  const g = p.group;
  const gold = std(0xd9a441, { rough: .3, metal: .8 });
  if (kind === 'trumpet') {
    const bell = cone(g, gold, 0, 1.62, .62, .2, .5, { rx: -Math.PI / 2, cast: false });
    bell.scale.y = .5;
    cyl(g, gold, 0, 1.6, .32, .045, .55, { rx: Math.PI / 2, cast: false });
    p.armL.rotation.x = -1.25; p.armR.rotation.x = -1.1;
  } else if (kind === 'trombone') {
    cyl(g, gold, 0, 1.6, .6, .04, 1.2, { rx: Math.PI / 2, cast: false });
    cone(g, gold, 0, 1.6, 1.28, .26, .45, { rx: -Math.PI / 2, cast: false });
    p.armL.rotation.x = -1.2; p.armR.rotation.x = -0.7;
  } else if (kind === 'tuba') {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.48, .085, 8, 24), gold);
    ring.position.set(0, 1.3, .14); ring.castShadow = false; g.add(ring);
    const bell = new THREE.Mesh(taperedCylGeo(.44, .1, 14), gold);
    bell.position.set(.1, 2.15, .2); bell.castShadow = false; g.add(bell);
    p.armL.rotation.x = -0.9; p.armR.rotation.x = -0.85;
  } else if (kind === 'sax') {
    const body = cone(g, gold, .22, 1.2, .34, .2, .75, { rx: 0.45, cast: false });
    body.scale.y = .75;
    p.armL.rotation.x = -0.85; p.armR.rotation.x = -0.65;
  } else if (kind === 'drum') {
    cyl(g, std(0xa83232), 0, 1.0, .42, .34, .3, { cast: false });
    cyl(g, MATS.white, 0, 1.16, .42, .34, .05, { cast: false });
    p.armL.rotation.x = -0.8; p.armR.rotation.x = -0.8;
  } else if (kind === 'clarinet') {
    const cl = cyl(g, MATS.ironDark, .12, 1.25, .34, .04, .8, { cast: false }); cl.rotation.x = 0.7;
    p.armL.rotation.x = -1.0; p.armR.rotation.x = -0.8;
  }
}
function makeParasol(parent, color) {
  const g = new THREE.Group(); g.position.set(.48, .95, .22); g.rotation.z = -0.22; parent.add(g);
  cyl(g, MATS.trunk, 0, 1.0, 0, .035, 2.1, { cast: false });
  const top = new THREE.Group(); top.position.y = 2.15; g.add(top);
  cone(top, std(color, { rough: .8 }), 0, .18, 0, 1.25, .6, { cast: false });
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    sph(top, std(color), Math.cos(a) * 1.2, -.08, Math.sin(a) * 1.2, .22, .16, .22, { cast: false });
  }
  return g;
}

// ---------- particle pools ----------
export function makePuffPool(scene, n = 36) {
  const pool = [];
  for (let i = 0; i < n; i++) {
    const m = new THREE.SpriteMaterial({ map: TEX.softDot, color: 0xf5efe6, transparent: true, opacity: 0, depthWrite: false });
    const sp = new THREE.Sprite(m); sp.visible = false; sp.scale.set(1, 1, 1); scene.add(sp);
    pool.push({ sp, life: 0, max: 1, vel: V3(0, 0, 0), grow: 2, startScale: 1, peak: .5 });
  }
  return {
    spawn(pos, { color = 0xf5efe6, scale = 1.4, vel = V3(.4, 1.6, .1), life = 2.6, opacity = .5, grow = 2.4 } = {}) {
      const p = pool.find((x) => x.life <= 0); if (!p) return;
      p.life = p.max = life; p.vel.copy(vel); p.grow = grow; p.startScale = scale; p.peak = opacity;
      p.sp.position.copy(pos); p.sp.material.color.set(color); p.sp.visible = true; p.sp.scale.set(scale, scale, 1);
    },
    update(dt) {
      for (const p of pool) {
        if (p.life <= 0) continue;
        p.life -= dt;
        if (p.life <= 0) { p.sp.visible = false; p.sp.material.opacity = 0; continue; }
        const t = 1 - p.life / p.max;
        p.sp.position.addScaledVector(p.vel, dt);
        p.vel.y += .12 * dt; p.vel.x += .25 * dt;
        const s = p.startScale + p.grow * t;
        p.sp.scale.set(s, s, 1);
        p.sp.material.opacity = p.peak * Math.sin(Math.min(1, t * 1.15) * Math.PI * .82) * (1 - t * .35);
      }
    },
  };
}
export function makeNotePool(scene, n = 22) {
  const pool = [];
  for (let i = 0; i < n; i++) {
    const m = new THREE.SpriteMaterial({ map: TEX.note, transparent: true, opacity: 0, depthWrite: false });
    const sp = new THREE.Sprite(m); sp.visible = false; sp.scale.set(.9, .9, 1); scene.add(sp);
    pool.push({ sp, life: 0, max: 1, phase: rand(0, 6) });
  }
  return {
    spawn(pos) {
      const p = pool.find((x) => x.life <= 0); if (!p) return;
      p.life = p.max = rand(1.8, 2.8);
      p.sp.position.copy(pos).add(V3(rand(-.2, .2), 1.8, rand(-.2, .2)));
      p.sp.material.color.set(pick([0xffe9a8, 0xffb7d5, 0xa8e6ff, 0xc8ffb0]));
      p.sp.visible = true;
    },
    update(dt, t) {
      for (const p of pool) {
        if (p.life <= 0) continue;
        p.life -= dt;
        if (p.life <= 0) { p.sp.visible = false; continue; }
        const k = 1 - p.life / p.max;
        p.sp.position.y += dt * .8;
        p.sp.position.x += Math.sin(t * 2.4 + p.phase) * dt * .5;
        p.sp.material.opacity = Math.sin(k * Math.PI) * .9;
        const s = .7 + k * .5; p.sp.scale.set(s, s, 1);
      }
    },
  };
}

// ---------- vehicles ----------
function makeWheel(parent, x, y, z, r) {
  const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g);
  const tire = cyl(g, std(0x1d1f22, { rough: .9 }), 0, 0, 0, r, .22, { rx: Math.PI / 2, cast: false });
  void tire;
  cyl(g, std(0xb9bcc0, { rough: .35, metal: .7 }), 0, 0, 0, r * .45, .26, { rx: Math.PI / 2, cast: false });
  return g;
}
function makeCar(color, kind = 'car') {
  const g = new THREE.Group();
  const paint = std(color, { rough: .32, metal: .35 });
  const wheels = [];
  if (kind === 'pickup') {
    box(g, paint, .4, .78, 0, 4.6, .8, 1.85);
    box(g, MATS.windowDark, 1.55, 1.5, 0, 1.5, .75, 1.7, { cast: false });
    box(g, paint, 1.55, 1.92, 0, 1.6, .12, 1.8, { cast: false });
    box(g, std(0x4a4238), -1.35, 1.35, 0, 2.3, .55, 1.8, { cast: false });
    box(g, std(0x77603f), -1.35, 1.75, 0, 1.4, .5, 1.2, { cast: false });
  } else if (kind === 'van') {
    box(g, paint, 0, 1.25, 0, 4.6, 1.9, 1.95);
    box(g, MATS.windowDark, 1.9, 1.55, 0, .9, .8, 1.8, { cast: false });
    plane(g, MATS.windowDark, -.6, 1.6, .99, 2.6, .8, { cast: false });
    plane(g, MATS.windowDark, -.6, 1.6, -.99, 2.6, .8, { ry: Math.PI, cast: false });
  } else {
    box(g, paint, 0, .78, 0, 4.3, .78, 1.82);
    const cabin = box(g, MATS.windowDark, -.25, 1.42, 0, 2.3, .68, 1.66, { cast: false });
    cabin.castShadow = false;
    box(g, paint, -.25, 1.8, 0, 2.45, .13, 1.74, { cast: false });
    sph(g, MATS.headlight, 2.16, .88, .58, .26, .26, .26, { cast: false });
    sph(g, MATS.headlight, 2.16, .88, -.58, .26, .26, .26, { cast: false });
    box(g, tailMat, -2.16, .88, .6, .12, .22, .4, { cast: false });
    box(g, tailMat, -2.16, .88, -.6, .12, .22, .4, { cast: false });
    box(g, std(0x9aa0a6, { metal: .7, rough: .35 }), 2.2, .5, 0, .25, .3, 1.9, { cast: false });
    if (kind === 'taxi') {
      box(g, std(0xf5e9b8), -.25, 2.0, 0, .9, .28, .5, { cast: false });
      plane(g, signMatMake('TAXI'), -.25, 2.0, .26, .8, .22, { cast: false });
    }
  }
  if (kind === 'van' || kind === 'pickup') {
    sph(g, MATS.headlight, 2.32, .9, .6, .26, .26, .26, { cast: false });
    sph(g, MATS.headlight, 2.32, .9, -.6, .26, .26, .26, { cast: false });
  }
  [[-1.5, .95], [1.5, .95], [-1.5, -.95], [1.5, -.95]].forEach(([x, z]) => wheels.push(makeWheel(g, x, .4, z, .4)));
  return { group: g, wheels };
}
function signMatMake(t) {
  const m = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: .6 });
  return m;
}
function makeStreetcar(num) {
  const g = new THREE.Group();
  const green = std(0x1e5940, { rough: .45, metal: .25 });
  const cream = std(0xf0e3c4, { rough: .5 });
  box(g, green, 0, 1.05, 0, 7.6, 1.5, 2.3);
  box(g, cream, 0, 2.32, 0, 7.6, 1.05, 2.28, { cast: false });
  box(g, green, 0, 3.0, 0, 6.9, .5, 1.8, { cast: false }); // clerestory
  const roof = sph(g, std(0xd9d2c0, { rough: .7 }), 0, 3.35, 0, 7.9, .7, 2.4, { cast: false });
  roof.scale.y = .55;
  // side windows with passengers
  for (let i = -3; i <= 3; i++) {
    if (i === 0) continue;
    const x = i * 1.02;
    plane(g, MATS.winDarkTex, x, 2.35, 1.16, .82, .92, { cast: false });
    plane(g, MATS.winDarkTex, x, 2.35, -1.16, .82, .92, { ry: Math.PI, cast: false });
    if (chance(.65)) {
      sph(g, std(pick(SKINS)), x, 2.45, .05 > 0 ? 1.12 : -1.12, .3, .34, .2, { cast: false });
      sph(g, std(pick(SKINS)), x, 2.45, -1.12, .3, .34, .2, { cast: false });
    }
  }
  plane(g, MATS.winDarkTex, 3.82, 2.35, 0, 1.7, .95, { ry: Math.PI / 2, cast: false });
  plane(g, MATS.winDarkTex, -3.82, 2.35, 0, 1.7, .95, { ry: -Math.PI / 2, cast: false });
  sph(g, MATS.headlight, 3.9, 1.75, 0, .42, .42, .42, { cast: false });
  box(g, tailMat, -3.85, 1.7, 0, .15, .4, .6, { cast: false });
  const spot = new THREE.SpotLight(0xffe9b0, 0, 26, .48, .55, 1.2);
  spot.position.set(3.9, 1.8, 0); g.add(spot);
  const tgt = new THREE.Object3D(); tgt.position.set(16, 0, 0); g.add(tgt); spot.target = tgt;
  // bogies + wheels
  [-2.5, 2.5].forEach((x) => {
    box(g, MATS.ironDark, x, .42, 0, 2.2, .5, 2.0, { cast: false });
    [-.8, .8].forEach((dx) => [-1.02, 1.02].forEach((z) => makeWheel(g, x + dx, .4, z, .4)));
  });
  // trolley pole
  const pole = cyl(g, MATS.ironDark, -3.1, 4.6, 0, .06, 2.9, { cast: false }); pole.rotation.z = 0.5;
  const tw = new THREE.Mesh(new THREE.TorusGeometry(.22, .06, 6, 14), MATS.ironDark);
  tw.position.set(-3.85, 5.95, 0); tw.castShadow = false; g.add(tw);
  // spark sprite at the pole
  const spark = new THREE.Sprite(new THREE.SpriteMaterial({ map: TEX.softDot, color: 0xbfe3ff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
  spark.position.set(-3.85, 6.0, 0); spark.scale.set(1.6, 1.6, 1); g.add(spark);
  return { group: g, spot, spark, num };
}
function makeCarriage(R) {
  const g = new THREE.Group();
  // horse (forward +X)
  const horse = new THREE.Group(); g.add(horse);
  const brown = std(0x7a5230, { rough: .9 });
  const darkM = std(0x2b2118, { rough: .95 });
  sph(horse, brown, 0, 1.45, 0, 2.9, 1.25, 1.15);
  const neck = box(horse, brown, 1.5, 1.95, 0, 1.15, .65, .6); neck.rotation.z = 0.65;
  const head = box(horse, brown, 2.25, 2.45, 0, 1.0, .5, .48); head.rotation.z = 0.35;
  box(horse, brown, 2.85, 2.2, 0, .55, .34, .36, { cast: false }).rotation.z = 0.35;
  cone(horse, brown, 1.95, 2.85, -.18, .1, .35, { cast: false });
  cone(horse, brown, 1.95, 2.85, .18, .1, .35, { cast: false });
  box(horse, darkM, 1.35, 2.35, 0, 1.3, .3, .18, { cast: false }).rotation.z = 0.65;
  const tail = cone(horse, darkM, -1.75, 1.35, 0, .26, 1.4, { cast: false }); tail.rotation.z = 2.7;
  const legs = [];
  [[1.0, -.32], [1.0, .32], [-1.05, -.32], [-1.05, .32]].forEach(([x, z], i) => {
    const hip = new THREE.Group(); hip.position.set(x, 1.05, z); horse.add(hip);
    cyl(hip, brown, 0, -.5, 0, .13, 1.0, { cast: false });
    box(hip, darkM, .06, -1.02, 0, .3, .14, .2, { cast: false });
    legs.push({ hip, front: x > 0, left: z < 0 });
  });
  // carriage body behind horse
  const car = new THREE.Group(); car.position.set(-3.4, 0, 0); g.add(car);
  const cBody = std(0x24382c, { rough: .4, metal: .3 });
  box(car, cBody, 0, 1.25, 0, 3.0, 1.15, 1.9);
  box(car, std(0xc9a24d, { rough: .4, metal: .6 }), 0, 1.86, 0, 3.05, .12, 1.95, { cast: false });
  box(car, std(0x5a2e22), -.9, 1.55, 0, 1.5, .9, 1.7, { cast: false }); // bench back
  box(car, std(0x5a2e22), 1.3, 1.98, 0, .85, .16, 1.5, { cast: false }); // driver bench seat
  box(car, std(0x5a2e22), .92, 2.4, 0, .18, 1.0, 1.5, { cast: false }); // driver backrest
  // canopy on posts
  [[1.35, -.85], [1.35, .85], [-1.35, -.85], [-1.35, .85]].forEach(([x, z]) => cyl(car, MATS.ironDark, x, 2.35, z, .05, 1.5, { cast: false }));
  const canopy = sph(car, std(0x3a2e46, { rough: .8 }), 0, 3.25, 0, 3.6, .8, 2.6, { cast: false }); canopy.scale.y = .5;
  box(car, std(0xf0e3c4), 0, 3.05, 0, 3.3, .1, 2.3, { cast: false });
  // shafts
  box(g, MATS.trunk, -1.15, 1.15, -.62, 2.6, .1, .1, { cast: false });
  box(g, MATS.trunk, -1.15, 1.15, .62, 2.6, .1, .1, { cast: false });
  // wheels with spokes
  const wheels = [];
  const spoked = (x, z, r) => {
    const wg = new THREE.Group(); wg.position.set(x, r, z); car.add(wg);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(r, .07, 8, 24), std(0x8a6f4d));
    rim.castShadow = false; wg.add(rim);
    for (let i = 0; i < 4; i++) { const sp = box(wg, std(0x8a6f4d), 0, 0, 0, r * 2 - .1, .07, .07, { cast: false }); sp.rotation.z = i * Math.PI / 4; }
    cyl(wg, MATS.ironDark, 0, 0, 0, .14, .2, { rx: Math.PI / 2, cast: false });
    wheels.push(wg);
  };
  spoked(-.5, 1.02, .88); spoked(-.5, -1.02, .88); spoked(1.35, .98, .55); spoked(1.35, -.98, .55);
  return { group: g, legs, wheels };
}
function flagTexture() {
  const c = document.createElement('canvas'); c.width = 128; c.height = 64;
  const x = c.getContext('2d');
  for (let i = 0; i < 7; i++) { x.fillStyle = i % 2 ? '#f2ead6' : '#b03a3a'; x.fillRect(0, i * 10, 128, 10); }
  x.fillStyle = '#2a3a7d'; x.fillRect(0, 0, 54, 36);
  x.fillStyle = '#fff';
  for (let r = 0; r < 4; r++) for (let ci = 0; ci < 5; ci++) x.fillRect(4 + ci * 10, 4 + r * 8, 3, 3);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function makeSteamboat(R) {
  const g = new THREE.Group();
  const white = std(0xf6f1e4, { rough: .6 });
  const trimRed = std(0x9e2b25, { rough: .55 });
  const hull = box(g, std(0x24382e, { rough: .6, metal: .2 }), 0, .8, 0, 17, 1.6, 5.8);
  hull.castShadow = true;
  const bow = box(g, std(0x24382e, { rough: .6, metal: .2 }), 9.2, .8, 0, 3.4, 1.6, 3.4); bow.rotation.y = Math.PI / 4;
  box(g, white, 0, 1.75, 0, 17.6, .3, 6.1, { cast: false });
  box(g, white, -.4, 3.0, 0, 12.5, 2.2, 4.7);
  for (let x = -5.4; x <= 4.8; x += 1.35) {
    plane(g, chance(.5) ? MATS.winLitTex : MATS.windowDark, x, 3.15, 2.37, .95, 1.15, { cast: false });
    plane(g, MATS.windowDark, x, 3.15, -2.37, .95, 1.15, { ry: Math.PI, cast: false });
  }
  box(g, trimRed, -.4, 4.18, 0, 13.4, .2, 5.5, { cast: false });
  plane(g, std(0x9e2b25), -.4, 4.42, 2.76, 13.2, .55, { cast: false });
  plane(g, std(0x9e2b25), -.4, 4.42, -2.76, 13.2, .55, { ry: Math.PI, cast: false });
  box(g, white, -.9, 5.15, 0, 10.5, 1.9, 4.3);
  for (let x = -5; x <= 3.4; x += 1.4) {
    plane(g, chance(.45) ? MATS.winLitTex : MATS.windowDark, x, 5.3, 2.17, .95, 1.05, { cast: false });
    plane(g, MATS.windowDark, x, 5.3, -2.17, .95, 1.05, { ry: Math.PI, cast: false });
  }
  box(g, trimRed, -.9, 6.18, 0, 11.4, .2, 5.1, { cast: false });
  // texas deck + pilot house
  box(g, white, -1.6, 6.95, 0, 5.2, 1.4, 3.1, { cast: false });
  box(g, MATS.windowDark, 1.4, 7.15, 0, 1.2, 1.0, 2.6, { cast: false });
  box(g, trimRed, -1.6, 7.72, 0, 5.6, .18, 3.5, { cast: false });
  // deck columns + railings
  for (let x = -6; x <= 5.6; x += 1.9) {
    cyl(g, white, x, 2.95, 2.72, .07, 2.3, { cast: false });
    cyl(g, white, x, 2.95, -2.72, .07, 2.3, { cast: false });
    cyl(g, white, x - .5, 5.1, 2.5, .07, 2.0, { cast: false });
    cyl(g, white, x - .5, 5.1, -2.5, .07, 2.0, { cast: false });
  }
  // stacks (Natchez crown stacks!)
  const stackTops = [];
  [-1.15, 1.15].forEach((z) => {
    cyl(g, MATS.ironDark, 3.9, 6.6, z, .55, 3.6, {});
    cyl(g, MATS.gold, 3.9, 8.35, z, .68, .55, { cast: false });
    cone(g, MATS.ironDark, 3.9, 8.85, z, .72, .5, { cast: false });
    stackTops.push(V3(3.9, 9.15, z));
  });
  // paddlewheel at the stern
  const wheel = new THREE.Group(); wheel.position.set(-9.6, 1.35, 0); g.add(wheel);
  for (let i = 0; i < 8; i++) {
    const pivot = new THREE.Group(); pivot.rotation.z = (i / 8) * Math.PI * 2; wheel.add(pivot);
    box(pivot, trimRed, 1.85, 0, 0, .95, .16, 4.4, { cast: false });
  }
  [-2.25, 2.25].forEach((z) => {
    const rim = new THREE.Mesh(new THREE.TorusGeometry(2.15, .13, 8, 28), trimRed);
    rim.position.z = z; rim.castShadow = false; wheel.add(rim);
    const disc = new THREE.Mesh(new THREE.CircleGeometry(2.15, 24), new THREE.MeshStandardMaterial({ color: 0x9e2b25, transparent: true, opacity: .3, side: THREE.DoubleSide }));
    disc.position.z = z; disc.castShadow = false; wheel.add(disc);
  });
  cyl(g, MATS.ironDark, -9.6, 1.35, 0, 2.2, .4, { rx: Math.PI / 2, cast: false }).visible = false;
  // name boards
  const nameMat = signMatBoat('NATCHEZ');
  plane(g, nameMat, -.4, 3.0, 2.39, 5.4, .95, { cast: false });
  plane(g, nameMat, -.4, 3.0, -2.39, 5.4, .95, { ry: Math.PI, cast: false });
  // flag at the bow + stern
  cyl(g, MATS.trunk, 8.2, 3.4, 0, .07, 3.6, { cast: false });
  const flag = plane(g, new THREE.MeshStandardMaterial({ map: flagTexture(), side: THREE.DoubleSide, roughness: .8 }), 8.85, 4.75, 0, 1.7, .9, { cast: false });
  flag.rotation.y = Math.PI / 2;
  // string lights along the deck edge
  for (let x = -6.4; x <= 5.8; x += .8) {
    sph(g, MATS.lampGlobe, x, 4.32, 2.78, .17, .17, .17, { cast: false });
    sph(g, MATS.lampGlobe, x, 4.32, -2.78, .17, .17, .17, { cast: false });
  }
  // passengers on deck
  const deckFolk = [[4.6, 2.2, 0], [1.2, -2.2, Math.PI], [-3.4, 2.2, 0], [-5.2, -2.2, Math.PI]];
  deckFolk.forEach(([x, z, ry]) => {
    const p = makePerson(); p.group.position.set(x, 1.9, z); p.group.rotation.y = ry + (z > 0 ? 0 : Math.PI); g.add(p.group);
  });
  const label = makeLabel('Steamboat Natchez');
  label.position.set(0, 12.5, 0); label.scale.set(12, 2.6, 1); g.add(label);
  return { group: g, wheel, stackTops, label };
}
function signMatBoat(t) {
  return signMat(t, { bg: '#7a1f24', fg: '#ffe9bd', font: 58, border: '#e8c87a' });
}
function makeFerry() {
  const g = new THREE.Group();
  box(g, std(0x7d3a2a, { rough: .7 }), 0, .9, 0, 11, 1.7, 4.8);
  box(g, std(0xf0e3c4), -1.3, 2.6, 0, 5.6, 1.8, 4.2, { cast: false });
  for (let x = -3.5; x <= 1.1; x += 1.5) {
    plane(g, MATS.windowDark, x, 2.75, 2.12, 1.05, 1.0, { cast: false });
    plane(g, MATS.windowDark, x, 2.75, -2.12, 1.05, 1.0, { ry: Math.PI, cast: false });
  }
  box(g, std(0x1e5940), -1.3, 3.6, 0, 6.2, .22, 4.7, { cast: false });
  cyl(g, MATS.ironDark, -3.4, 4.3, -.9, .3, 1.6, { cast: false });
  cyl(g, MATS.ironDark, -3.4, 4.3, .9, .3, 1.6, { cast: false });
  // a couple of cars ride along on the open forward deck
  const c1 = makeCar(0x86a8c8, 'car'); c1.group.position.set(3.3, 1.45, -1.05); c1.group.scale.setScalar(.8); g.add(c1.group);
  const c2 = makeCar(0xe9c46a, 'taxi'); c2.group.position.set(3.3, 1.45, 1.05); c2.group.rotation.y = Math.PI; c2.group.scale.setScalar(.8); g.add(c2.group);
  const folk = makePerson(); folk.group.position.set(-4.7, 1.8, 1.2); folk.group.rotation.y = .6; g.add(folk.group);
  const wake = sph(g, new THREE.MeshStandardMaterial({ color: 0xe8f2ee, transparent: true, opacity: .32, roughness: .2 }), -7.5, -.18, 0, 7, .12, 3.4, { cast: false });
  wake.name = 'wake';
  return { group: g, wake };
}
function makePelican({ fly = false } = {}) {
  const g = new THREE.Group();
  const whiteM = std(0xf6f2e8, { rough: .85 });
  const greyM = std(0xb9bdc2, { rough: .9 });
  sph(g, whiteM, 0, .45, 0, 1.5, .85, .8);
  const neck = cyl(g, whiteM, .72, .78, 0, .14, .8, { cast: false }); neck.rotation.z = -0.5;
  sph(g, whiteM, .98, 1.12, 0, .46, .42, .4, { cast: false });
  const beak = cone(g, std(0xe8912d, { rough: .6 }), 1.55, .95, 0, .15, 1.15, { cast: false });
  beak.rotation.z = Math.PI / 2 + 0.18; beak.scale.set(.3, 1.15, .5);
  const pouch = sph(g, std(0xf0a56a, { rough: .7 }), 1.3, .78, 0, .9, .4, .34, { cast: false });
  pouch.rotation.z = -0.15;
  const tail = cone(g, greyM, -.85, .5, 0, .3, .8, { cast: false }); tail.rotation.z = Math.PI / 2 + .3; tail.scale.z = .4;
  sph(g, greyM, -.18, .62, .36, 1.05, .42, .34, { cast: false });
  sph(g, greyM, -.18, .62, -.36, 1.05, .42, .34, { cast: false });
  let wingL = null, wingR = null;
  if (fly) {
    const mk = (side) => {
      const pivot = new THREE.Group(); pivot.position.set(0, .68, side * .3); g.add(pivot);
      const w = sph(pivot, whiteM, -.1, 0, side * 1.55, 1.15, .13, 2.9, { cast: false });
      sph(pivot, greyM, -.35, .02, side * 2.85, .8, .1, 1.1, { cast: false });
      void w;
      return pivot;
    };
    wingL = mk(1); wingR = mk(-1);
  } else {
    cyl(g, std(0xe8912d), .25, .12, .16, .045, .3, { cast: false });
    cyl(g, std(0xe8912d), .25, .12, -.16, .045, .3, { cast: false });
  }
  return { group: g, wingL, wingR };
}
function makeDuck(color = 0xf2ead6, s = 1) {
  const g = new THREE.Group();
  const m = std(color, { rough: .9 });
  sph(g, m, 0, .3 * s, 0, .85 * s, .6 * s, .62 * s);
  sph(g, m, .42 * s, .62 * s, 0, .42 * s, .4 * s, .4 * s, { cast: false });
  const bill = cone(g, std(0xe8912d), .68 * s, .56 * s, 0, .13 * s, .34 * s, { cast: false });
  bill.rotation.z = -Math.PI / 2; bill.scale.set(.5, 1, 1.4);
  const tail = cone(g, m, -.45 * s, .42 * s, 0, .16 * s, .4 * s, { cast: false }); tail.rotation.z = 2.2;
  sph(g, m, -.05 * s, .4 * s, .24 * s, .5 * s, .3 * s, .18 * s, { cast: false });
  sph(g, m, -.05 * s, .4 * s, -.24 * s, .5 * s, .3 * s, .18 * s, { cast: false });
  return g;
}

export function buildLife(scene, R) {
  const life = new THREE.Group(); scene.add(life);
  const puffs = makePuffPool(scene, 40);
  const notes = makeNotePool(scene, 24);
  R.movingLabels = [];
  const followers = [];
  const addFollower = (p, curve, { u = rand(0, 1), speed = 1.2, mode = 'loop', dir = 1, amp = 1, bounce = .05 } = {}) => {
    const f = { p, curve, u, speed, mode, dir, amp, bounce, phase: rand(0, 6), len: curve.getLength(), pause: 0 };
    followers.push(f);
    return f;
  };
  const loopCurve = (pts) => new THREE.CatmullRomCurve3(pts, true, 'catmullrom', .08);
  const openCurve = (pts) => new THREE.CatmullRomCurve3(pts, false, 'catmullrom', .08);

  // ----- sidewalk strollers around many blocks -----
  const walkBlocks = [[0, 2], [1, 1], [1, 3], [2, 2], [2, 4], [3, 1], [3, 3], [4, 3], [0, 4], [2, 0]];
  walkBlocks.forEach(([c, r], bi) => {
    const rect = blockSidewalkRect(c, r);
    const curve = loopCurve(rectLoopPoints(rect.x1, rect.z1, rect.x2, rect.z2, 4));
    const n = bi % 3 === 0 ? 3 : 2;
    for (let i = 0; i < n; i++) {
      const p = makePerson(chance(.35) ? { dress: true, shirt: pick(SHIRTS) } : {});
      life.add(p.group);
      addFollower(p, curve, { u: rand(0, 1), speed: rand(1.0, 1.7), dir: chance(.5) ? 1 : -1 });
    }
  });
  // Bourbon Street crowd (pedestrianised cobbles)
  {
    const curve = loopCurve(rectLoopPoints(-30.6, -33, -25.4, 27, 3.5));
    for (let i = 0; i < 11; i++) {
      const p = makePerson(chance(.4) ? { dress: true, shirt: pick(SHIRTS) } : {});
      life.add(p.group);
      addFollower(p, curve, { u: rand(0, 1), speed: rand(.9, 1.6), dir: chance(.6) ? 1 : -1 });
    }
    // standing party clusters
    [[-27, -12], [-29, 2], [-26.5, 14]].forEach(([x, z]) => {
      const n = 3;
      for (let i = 0; i < n; i++) {
        const p = makePerson();
        p.group.position.set(x + rand(-1, 1), 0, z + rand(-1, 1));
        p.group.rotation.y = rand(0, 6.28);
        life.add(p.group);
        const ph = rand(0, 6);
        R.updaters.push((dt, t) => {
          p.group.position.y = Math.abs(Math.sin(t * 2.2 + ph)) * .06;
          p.armL.rotation.x = -0.4 + Math.sin(t * 2.2 + ph) * .3;
          p.armR.rotation.x = -0.4 - Math.sin(t * 2.2 + ph) * .3;
          p.head.rotation.y = Math.sin(t * .7 + ph) * .4;
          p.head.rotation.x = -0.12 + Math.sin(t * 1.3 + ph) * .06;
        });
      }
    });
  }
  // riverfront promenade strollers (ping-pong along the levee)
  {
    const pts = [];
    for (let z = -44; z <= 44; z += 8) pts.push(V3(bankX(z) - 6, 0, z));
    const curve = openCurve(pts);
    for (let i = 0; i < 7; i++) {
      const p = makePerson(chance(.4) ? { dress: true, shirt: pick(SHIRTS) } : {});
      life.add(p.group);
      addFollower(p, curve, { u: rand(0, 1), speed: rand(1.1, 1.8), mode: 'pingpong', dir: chance(.5) ? 1 : -1 });
    }
  }
  // Jackson Square wanderers
  const squareWanderers = [];
  for (let i = 0; i < 11; i++) {
    const p = makePerson(chance(.45) ? { dress: true, shirt: pick(SHIRTS) } : {});
    p.group.position.set(rand(12, 22), 0, rand(-18, -11));
    life.add(p.group);
    squareWanderers.push({ p, target: V3(0, 0, 0), pause: rand(0, 3), phase: rand(0, 6) });
  }
  const newSquareTarget = (w) => {
    let x = rand(11.8, 22.8), z = rand(-18.6, -10.4);
    if (Math.hypot(x - 17.2, z + 14.5) < 2.6) { x = 13; }
    w.target.set(x, 0, z);
  };
  squareWanderers.forEach((w) => newSquareTarget(w));
  // seated on square benches
  const benchSitters = [[13.8, -14.5, Math.PI / 2], [17.2, -17.4, 0], [17.2, -11.6, Math.PI], [20.6, -14.5, -Math.PI / 2]];
  benchSitters.forEach(([x, z, ry], i) => {
    if (i === 3) return;
    const p = makePerson(i === 1 ? { dress: true, shirt: 0xe9c46a } : {});
    p.group.position.set(x, -0.36, z); p.group.rotation.y = ry;
    poseSeated(p, i === 1 ? 'cup' : 'lap');
    life.add(p.group);
    const ph = rand(0, 6);
    R.updaters.push((dt, t) => { p.head.rotation.y = Math.sin(t * .5 + ph) * .5; p.head.rotation.x = Math.sin(t * .8 + ph) * .07; });
  });
  // buskers + artists in the square
  const buskerAt = (x, z, ry, kind) => {
    const p = makePerson({ shirt: pick([0xe4572e, 0x2a9d8f, 0xf2e3c1]) });
    p.group.position.set(x, 0, z); p.group.rotation.y = ry; life.add(p.group);
    attachInstrument(p, kind);
    const ph = rand(0, 6);
    R.updaters.push((dt, t) => {
      p.group.position.y = Math.abs(Math.sin(t * 3 + ph)) * .05;
      p.armL.rotation.x += Math.sin(t * 6 + ph) * .0012;
      p.head.rotation.x = -0.12 + Math.sin(t * 3 + ph) * .05;
    });
    return p;
  };
  buskerAt(15.2, -12.2, -0.7, 'trumpet');
  buskerAt(12.2, -15.8, 2.4, 'sax');
  buskerAt(20.8, -16.2, 0.9, 'clarinet');
  // artists at their easels
  [[12.6, -16.4], [12.4, -12.8], [13, -13.9]].forEach(([x, z]) => {
    const p = makePerson();
    p.group.position.set(x - .8, 0, z); p.group.rotation.y = Math.PI / 2 + rand(-.3, .3); life.add(p.group);
    p.armR.rotation.x = -0.8;
    const ph = rand(0, 6);
    R.updaters.push((dt, t) => { p.armR.rotation.x = -0.8 + Math.sin(t * 1.4 + ph) * .18; });
  });
  // ----- Café du Monde terrace life -----
  {
    const cx0 = 28.6, cz0 = -33.1;
    const chair = (x, z, ry) => {
      const c = new THREE.Group(); c.position.set(x, 0, z); c.rotation.y = ry; life.add(c);
      box(c, std(0x37523e), 0, .48, 0, .55, .08, .55, { cast: false });
      box(c, std(0x37523e), 0, .85, -.26, .55, .7, .07, { cast: false });
      [[-.22, -.22], [.22, -.22], [-.22, .22], [.22, .22]].forEach(([lx, lz]) => cyl(c, MATS.ironDark, lx, .24, lz, .03, .48, { cast: false }));
    };
    [[-2.7, 3.4], [-.85, 5.1], [1.0, 3.4], [2.85, 5.1], [-2.7, 5.1], [2.85, 3.4]].forEach(([tx, tz], ti) => {
      const side = ti % 2 ? 1 : -1;
      chair(cx0 + tx + side * .95, cz0 + tz, side > 0 ? -Math.PI / 2 : Math.PI / 2);
      const p = makePerson(ti % 2 ? { dress: true, shirt: pick(SHIRTS) } : {});
      p.group.position.set(cx0 + tx + side * .95, -0.36, cz0 + tz);
      p.group.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2;
      poseSeated(p, ti % 3 === 0 ? 'cup' : 'table');
      life.add(p.group);
      const ph = rand(0, 6);
      R.updaters.push((dt, t) => {
        p.head.rotation.y = Math.sin(t * .6 + ph) * .45;
        if (ti % 3 === 0) p.armR.rotation.x = -1.15 + Math.sin(t * .9 + ph) * .25;
      });
      if (ti % 2 === 0) { // a companion opposite
        chair(cx0 + tx - side * .95, cz0 + tz, side > 0 ? Math.PI / 2 : -Math.PI / 2);
        const p2 = makePerson();
        p2.group.position.set(cx0 + tx - side * .95, -0.36, cz0 + tz);
        p2.group.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2;
        poseSeated(p2, 'table');
        life.add(p2.group);
      }
    });
    // the queue
    for (let i = 0; i < 5; i++) {
      const p = makePerson();
      p.group.position.set(24.6 - i * .15, 0, -29.2 - i * .85);
      p.group.rotation.y = rand(-.3, .3) + Math.PI;
      life.add(p.group);
      const ph = i * 1.3;
      R.updaters.push((dt, t) => { p.group.position.y = Math.abs(Math.sin(t * 1.1 + ph)) * .03; p.head.rotation.y = Math.sin(t * .5 + ph) * .4; });
    }
    // waiter weaving between tables with a tray
    const waiter = makePerson({ shirt: 0xf7f0df, pants: 0x2b2118 });
    waiter.armR.rotation.x = -1.35; waiter.armL.rotation.x = -0.5;
    const tray = cyl(waiter.group, MATS.white, .1, 1.52, .42, .34, .04, { cast: false });
    cyl(waiter.group, MATS.white, .0, 1.62, .38, .07, .16, { cast: false });
    cyl(waiter.group, MATS.white, .22, 1.62, .5, .07, .16, { cast: false });
    void tray;
    life.add(waiter.group);
    const wcurve = loopCurve(rectLoopPoints(25.9, -29.9, 31.3, -27.9, 2));
    addFollower(waiter, wcurve, { speed: 1.15 });
  }
  // ----- Congo Square drummers + dancers -----
  {
    const cx = -51, cz = -30.8;
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 + .4;
      const x = cx + Math.cos(a) * 2.1, z = cz + Math.sin(a) * 2.1;
      const p = makePerson({ shirt: pick([0xe4572e, 0xe9c46a, 0x2a9d8f, 0xef476f, 0xf2e3c1]) });
      p.group.position.set(x, -0.36, z);
      p.group.rotation.y = Math.atan2(cx - x, cz - z);
      poseSeated(p, 'lap');
      p.armL.rotation.x = -0.75; p.armR.rotation.x = -0.75;
      life.add(p.group);
      cyl(life, std(0x8a5a33), cx + Math.cos(a) * 1.35, .55, cz + Math.sin(a) * 1.35, .34, .75, { cast: false });
      cyl(life, std(0xe8dcc2), cx + Math.cos(a) * 1.35, .95, cz + Math.sin(a) * 1.35, .35, .06, { cast: false });
      const ph = i * 1.7;
      R.updaters.push((dt, t) => {
        p.armL.rotation.x = -0.75 + Math.max(0, Math.sin(t * 7 + ph)) * -0.55;
        p.armR.rotation.x = -0.75 + Math.max(0, Math.sin(t * 7 + ph + Math.PI)) * -0.55;
        p.group.position.y = -0.36 + Math.abs(Math.sin(t * 3.5 + ph)) * .04;
      });
    }
    const dancers = [];
    for (let i = 0; i < 4; i++) {
      const p = makePerson({ dress: i % 2 === 0, shirt: pick(SHIRTS) });
      p.armL.rotation.z = 2.5; p.armR.rotation.z = -2.5;
      life.add(p.group);
      dancers.push({ p, off: i * (Math.PI * 2 / 4) });
    }
    R.updaters.push((dt, t) => {
      const a0 = t * .45;
      dancers.forEach((d, i) => {
        const a = a0 + d.off;
        d.p.group.position.set(cx + Math.cos(a) * 3.4, Math.abs(Math.sin(t * 5 + i)) * .14, cz + Math.sin(a) * 3.4);
        d.p.group.rotation.y = Math.atan2(-Math.sin(a), Math.cos(a)) + Math.PI / 2;
        d.p.armL.rotation.x = Math.sin(t * 5 + i) * .4;
        d.p.armR.rotation.x = -Math.sin(t * 5 + i) * .4;
        poseWalk(d.p, t * 5 + i, .5);
        d.p.armL.rotation.z = 2.4 + Math.sin(t * 5 + i) * .3;
        d.p.armR.rotation.z = -2.4 - Math.sin(t * 5 + i) * .3;
      });
    });
  }
  // market shoppers pacing the aisle
  {
    const curve = openCurve([V3(28.7, 0, -0.6), V3(28.7, 0, 7.2)]);
    for (let i = 0; i < 4; i++) {
      const p = makePerson(chance(.5) ? { dress: true, shirt: pick(SHIRTS) } : {});
      life.add(p.group);
      addFollower(p, curve, { u: rand(0, 1), speed: rand(.8, 1.3), mode: 'pingpong', dir: chance(.5) ? 1 : -1 });
    }
  }
  // garden district evening strollers + a couple on a porch bench handled by loops above

  // ----- followers update -----
  const _pt = V3(0, 0, 0), _tn = V3(0, 0, 0);
  R.updaters.push((dt, t) => {
    for (const f of followers) {
      if (f.pause > 0) { f.pause -= dt; }
      else {
        f.u += (f.speed * dt / f.len) * f.dir;
        if (f.mode === 'loop') { f.u = ((f.u % 1) + 1) % 1; }
        else {
          if (f.u > 1) { f.u = 1; f.dir = -1; f.pause = rand(.5, 2.5); }
          if (f.u < 0) { f.u = 0; f.dir = 1; f.pause = rand(.5, 2.5); }
        }
      }
      f.curve.getPointAt(clamp(f.u, 0, 1), _pt);
      f.curve.getTangentAt(clamp(f.u, 0, 1), _tn);
      if (f.dir < 0) _tn.multiplyScalar(-1);
      f.p.group.position.set(_pt.x, 0, _pt.z);
      if (f.pause <= 0) {
        f.p.group.rotation.y = Math.atan2(_tn.x, _tn.z);
        f.phase += dt * f.speed * 3.4;
        poseWalk(f.p, f.phase, f.amp);
        f.p.group.position.y = Math.abs(Math.sin(f.phase)) * f.bounce;
      } else {
        f.p.legL.rotation.x *= .8; f.p.legR.rotation.x *= .8;
        f.p.kneeL.rotation.x *= .8; f.p.kneeR.rotation.x *= .8;
        f.p.armL.rotation.x *= .9; f.p.armR.rotation.x *= .9;
      }
    }
    // square wanderers
    for (const w of squareWanderers) {
      const pos = w.p.group.position;
      if (w.pause > 0) {
        w.pause -= dt;
        w.p.legL.rotation.x *= .85; w.p.legR.rotation.x *= .85;
        w.p.head.rotation.y = Math.sin(t * .6 + w.phase) * .35;
        continue;
      }
      const dx = w.target.x - pos.x, dz = w.target.z - pos.z;
      const dist = Math.hypot(dx, dz);
      if (dist < .4) { w.pause = rand(1, 4.5); newSquareTarget(w); continue; }
      const want = Math.atan2(dx, dz);
      w.p.group.rotation.y = angleLerp(w.p.group.rotation.y, want, dt * 4);
      const sp = 1.15;
      pos.x += Math.sin(w.p.group.rotation.y) * sp * dt;
      pos.z += Math.cos(w.p.group.rotation.y) * sp * dt;
      w.phase += dt * sp * 3.4;
      poseWalk(w.p, w.phase, .9);
      pos.y = Math.abs(Math.sin(w.phase)) * .045;
      w.p.head.rotation.y = Math.sin(t * .5 + w.phase) * .15;
    }
  });

  // ----- second-line parade -----
  {
    const curve = loopCurve(rectLoopPoints(-30.2, -20.5, -12.8, 9.2, 3));
    const len = curve.getLength();
    const parade = [];
    const kinds = ['trumpet', 'trombone', 'tuba', 'drum', 'sax', 'clarinet'];
    for (let i = 0; i < 17; i++) {
      const isMusic = i < 6;
      const isUmbrella = i >= 6 && i < 11;
      const p = makePerson({ shirt: i % 3 === 0 ? 0x7b2d8e : (i % 3 === 1 ? 0x2e9e5b : 0xe9b93c), hat: chance(.5) ? 'feather' : 'hair' });
      if (isMusic) attachInstrument(p, kinds[i]);
      if (isUmbrella) {
        const par = makeParasol(p.group, pick([0xef476f, 0xe9c46a, 0x2a9d8f, 0xe4572e, 0x7b2d8e]));
        const ph = i * 1.1;
        R.updaters.push((dt, t) => { par.rotation.x = Math.sin(t * 3 + ph) * .12; par.rotation.z = -0.22 + Math.cos(t * 3 + ph) * .1; });
        p.armR.rotation.x = -0.5;
      }
      life.add(p.group);
      parade.push({ p, off: i * 1.55, isMusic, kind: kinds[i] });
    }
    let baseU = 0, noteTimer = 0;
    R.updaters.push((dt, t) => {
      baseU = (baseU + dt * 1.25 / len) % 1;
      parade.forEach((m, i) => {
        const u = (((baseU - m.off / len) % 1) + 1) % 1;
        curve.getPointAt(u, _pt); curve.getTangentAt(u, _tn);
        m.p.group.position.set(_pt.x, Math.abs(Math.sin(t * 6.2 + i * .7)) * .11, _pt.z);
        m.p.group.rotation.y = Math.atan2(_tn.x, _tn.z);
        poseWalk(m.p, t * 6.2 + i * .7, .8);
        if (m.isMusic) attachInstrumentPose(m.p, m.kind, t, i);
        else if (i >= 11) { // dancers, arms up
          m.p.armL.rotation.z = 2.45 + Math.sin(t * 6.2 + i) * .3;
          m.p.armR.rotation.z = -2.45 - Math.cos(t * 6.2 + i) * .3;
          m.p.armL.rotation.x = 0; m.p.armR.rotation.x = 0;
        }
      });
      noteTimer -= dt;
      if (noteTimer <= 0) {
        noteTimer = rand(.7, 1.4);
        const lead = parade[2].p.group.position;
        notes.spawn(V3(lead.x, 1.6, lead.z));
      }
    });
  }

  // ----- traffic on loop streets -----
  const vehicleFollowers = [];
  const addVehicle = (built, curve, { u = 0, speed = 5, car = true } = {}) => {
    life.add(built.group);
    const vf = { built, curve, u, speed, len: curve.getLength(), dist: u * curve.getLength() };
    vehicleFollowers.push(vf);
    return vf;
  };
  const laneCurve = (pts) => new THREE.CatmullRomCurve3(pts, true, 'catmullrom', .12);
  const loop1 = laneCurve([V3(-43, 0, -38.3), V3(20, 0, -38.3), V3(34.2, 0, -34), V3(34.2, 0, 6), V3(30, 0, 9.6), V3(-40, 0, 9.6), V3(-43.3, 0, 5), V3(-43.3, 0, -30)]);
  const loop2 = laneCurve([V3(-9.7, 0, 9.4), V3(-9.7, 0, -18), V3(-6, 0, -21.4), V3(30, 0, -21.4), V3(34.3, 0, -17), V3(34.3, 0, -10), V3(29, 0, -7.4), V3(-5, 0, -7.4), V3(-9.7, 0, -4)]);
  const loop3 = laneCurve([V3(-46.7, 0, 12), V3(-46.7, 0, 24), V3(-42, 0, 26.4), V3(-14, 0, 26.4), V3(-9.8, 0, 22), V3(-9.8, 0, 13), V3(-14, 0, 9.6), V3(-42, 0, 9.6)]);
  const carCols = [0xc73e2e, 0x2a5a8f, 0xe9c46a, 0xf2ead6, 0x2e7d4f, 0xe8a598, 0x5a4a68, 0xd96f3a];
  [[loop1, 4], [loop2, 3], [loop3, 3]].forEach(([curve, n], li) => {
    for (let i = 0; i < n; i++) {
      const kind = li === 1 && i === 1 ? 'taxi' : (chance(.22) ? 'pickup' : (chance(.15) ? 'van' : 'car'));
      const built = makeCar(pick(carCols), kind);
      addVehicle(built, curve, { u: (i + .5 + li * .13) / n, speed: rand(4.2, 6.2) * (li === 2 ? .8 : 1) });
    }
  });
  // streetcars on loop1
  const streetcars = [];
  [0.02, 0.52].forEach((u0) => {
    const sc = makeStreetcar(952);
    life.add(sc.group);
    const vf = addVehicle(sc, loop1, { u: u0, speed: 3.4 });
    vf.built.isStreetcar = true;
    streetcars.push(vf);
    R.streetcarLights = R.streetcarLights || [];
    R.streetcarLights.push(sc.spot);
    if (streetcars.length === 1) {
      R.streetcarGroup = sc.group;
      sc.group.traverse((o) => { o.userData.lid = 'streetcar'; });
      const lab = makeLabel('St. Charles Streetcar');
      lab.position.set(0, 7.6, 0); lab.scale.set(11, 2.4, 1); sc.group.add(lab);
      R.movingLabels.push(lab);
      R.landmarks.push({ id: 'streetcar', group: sc.group, info: LANDMARK_INFO.streetcar, anchor: V3(0, 4, -38) });
    }
  });

  R.updaters.push((dt, t) => {
    for (const vf of vehicleFollowers) {
      vf.dist += vf.speed * dt;
      let u = (vf.dist / vf.len) % 1; if (u < 0) u += 1;
      vf.curve.getPointAt(u, _pt); vf.curve.getTangentAt(u, _tn);
      vf.built.group.position.set(_pt.x, 0.08, _pt.z);
      vf.built.group.rotation.y = Math.atan2(-_tn.z, _tn.x);
      if (vf.built.wheels) for (const w of vf.built.wheels) w.rotation.z -= vf.speed * dt / .4;
      if (vf.built.isStreetcar) {
        vf.built.group.position.y = .08 + Math.abs(Math.sin(t * 9 + vf.dist)) * .015;
        vf.built.spark.material.opacity = (Math.sin(t * 31 + vf.dist * 7) > .93) ? .95 : 0;
      }
    }
  });

  // ----- horse carriage around the square -----
  {
    const built = makeCarriage(R);
    life.add(built.group);
    // driver + passengers (seated, facing +X after ry=PI/2)
    const driver = makePerson({ shirt: 0x2b2118, hat: 'boater' });
    driver.group.position.set(-2.05, 1.02, 0); driver.group.rotation.y = Math.PI / 2;
    poseSeated(driver, 'lap'); driver.armL.rotation.x = -0.7; driver.armR.rotation.x = -0.7;
    built.group.add(driver.group);
    const pass1 = makePerson({ dress: true, shirt: 0xef476f });
    pass1.group.position.set(-3.9, 0.98, -.42); pass1.group.rotation.y = Math.PI / 2; poseSeated(pass1, 'cup');
    built.group.add(pass1.group);
    const pass2 = makePerson({ shirt: 0xf2e3c1, hat: 'boater' });
    pass2.group.position.set(-3.9, 0.98, .42); pass2.group.rotation.y = Math.PI / 2; poseSeated(pass2, 'lap');
    built.group.add(pass2.group);
    const curve = laneCurve([V3(7.7, 0, -19), V3(7.7, 0, -21.4), V3(30, 0, -21.4), V3(34.3, 0, -18), V3(34.3, 0, -10), V3(30, 0, -7.5), V3(10, 0, -7.4), V3(7.7, 0, -10)]);
    const len = curve.getLength();
    let dist = 0;
    R.updaters.push((dt, t) => {
      dist += 1.7 * dt;
      const u = (dist / len) % 1;
      curve.getPointAt(u, _pt); curve.getTangentAt(u, _tn);
      built.group.position.set(_pt.x, .08 + Math.sin(t * 7) * .03, _pt.z);
      built.group.rotation.y = Math.atan2(-_tn.z, _tn.x);
      const ph = t * 7.5;
      built.legs.forEach((l) => {
        const s = Math.sin(ph + ((l.front === l.left) ? 0 : Math.PI)) * .5;
        l.hip.rotation.z = -s;
      });
      built.wheels.forEach((w) => { w.rotation.z -= 1.7 * dt / .8; });
      horseHeadBob(built, t);
    });
  }

  // ----- steamboat Natchez -----
  {
    const boat = makeSteamboat(R);
    life.add(boat.group);
    boat.group.traverse((o) => { o.userData.lid = 'steamboat'; });
    R.landmarks.push({ id: 'steamboat', group: boat.group, info: LANDMARK_INFO.steamboat, anchor: V3(55, 6, 0) });
    R.movingLabels.push(boat.label);
    const pts = [
      V3(bankX(-38) + 10, 0, -38), V3(bankX(-16) + 10, 0, -16), V3(bankX(6) + 10, 0, 6), V3(bankX(22) + 10, 0, 22),
      V3(63, 0, 28), V3(71, 0, 16), V3(71, 0, -12), V3(68, 0, -30), V3(60, 0, -40),
    ];
    const curve = new THREE.CatmullRomCurve3(pts, true, 'catmullrom', .12);
    const len = curve.getLength();
    let dist = 0, puffTimer = 0, side = 0;
    R.updaters.push((dt, t) => {
      dist += 2.1 * dt;
      const u = (dist / len) % 1;
      curve.getPointAt(u, _pt); curve.getTangentAt(u, _tn);
      boat.group.position.set(_pt.x, -0.25 + Math.sin(t * .9) * .12, _pt.z);
      boat.group.rotation.y = Math.atan2(-_tn.z, _tn.x);
      boat.group.rotation.x = Math.sin(t * .7) * .012;
      boat.group.rotation.z = Math.sin(t * .55 + 1) * .01;
      boat.wheel.rotation.z -= dt * 1.5;
      puffTimer -= dt;
      if (puffTimer <= 0) {
        puffTimer = rand(.5, .9);
        boat.group.updateMatrixWorld();
        const top = boat.stackTops[side % 2]; side++;
        const wp = boat.group.localToWorld(top.clone());
        puffs.spawn(wp, { color: 0xf3ede2, scale: 1.1, vel: V3(.3, 2.2, .1), life: rand(2.2, 3.2), opacity: .5, grow: 3.2 });
        if (chance(.3)) notes.spawn(wp.clone().add(V3(0, -1, 0)));
      }
    });
  }

  // ----- Algiers ferry crossing -----
  {
    const ferry = makeFerry();
    life.add(ferry.group);
    const curve = openCurve([V3(bankX(14) + 5, 0, 13), V3(64, 0, 16), V3(80, 0, 19)]);
    const len = curve.getLength();
    let u = 0, dir = 1, pause = 0;
    R.updaters.push((dt, t) => {
      if (pause > 0) pause -= dt;
      else {
        u += dir * dt * 1.6 / len;
        if (u >= 1) { u = 1; dir = -1; pause = 3; }
        if (u <= 0) { u = 0; dir = 1; pause = 3; }
      }
      curve.getPointAt(u, _pt); curve.getTangentAt(u, _tn);
      if (dir < 0) _tn.multiplyScalar(-1);
      ferry.group.position.set(_pt.x, -0.3 + Math.sin(t * 1.1) * .08, _pt.z);
      ferry.group.rotation.y = Math.atan2(-_tn.z, _tn.x);
      const wk = ferry.group.getObjectByName('wake');
      if (wk) wk.material.opacity = pause > 0 ? .08 : .3 + Math.sin(t * 2) * .06;
    });
  }

  // ----- pelicans: standing on posts + a flying flock -----
  {
    const posts = [[bankX(-24) + 3, -24], [bankX(8) + 3.5, 8], [bankX(30) + 3, 30]];
    posts.forEach(([x, z], i) => {
      cyl(life, MATS.trunk, x, .3, z, .16, 1.9, {});
      const pel = makePelican();
      pel.group.position.set(x, 1.2, z);
      pel.group.rotation.y = rand(0, 6.28) + (i * 2);
      life.add(pel.group);
      const ph = rand(0, 6);
      R.updaters.push((dt, t) => { pel.group.rotation.y += Math.sin(t * .4 + ph) * dt * .12; });
    });
    const flock = [];
    for (let i = 0; i < 5; i++) {
      const pel = makePelican({ fly: true });
      pel.group.scale.setScalar(.9);
      life.add(pel.group);
      flock.push({ pel, off: i * .16, lane: (i % 2 ? -1 : 1) * (1 + Math.floor(i / 2)) });
    }
    R.updaters.push((dt, t) => {
      const a0 = t * .11;
      flock.forEach((f, i) => {
        const a = a0 - f.off;
        const cx = 58, cz = -8, r = 27;
        const x = cx + Math.cos(a) * r + f.lane * 1.6, z = cz + Math.sin(a) * r;
        const y = 25 + Math.sin(t * .8 + i) * 1.2 + f.lane * .4;
        f.pel.group.position.set(x, y, z);
        const a2 = a + .03 * (i === 0 ? -1 : -1);
        const nx = cx + Math.cos(a2) * r, nz = cz + Math.sin(a2) * r;
        f.pel.group.rotation.y = Math.atan2(-(nz - z), nx - x);
        const flap = Math.sin(t * 5.2 + i * 1.7) * .5;
        if (f.pel.wingL) f.pel.wingL.rotation.x = flap;
        if (f.pel.wingR) f.pel.wingR.rotation.x = -flap;
      });
    });
  }

  // ----- duck family crossing Decatur -----
  {
    const mother = makeDuck(0xf2ead6, 1.15); life.add(mother);
    const ducklings = [];
    for (let i = 0; i < 5; i++) { const d = makeDuck(0xe9d9a8, .55); life.add(d); ducklings.push(d); }
    const curve = openCurve([V3(43, 0, 18), V3(38, 0, 18.6), V3(33, 0, 18.2), V3(30.5, 0, 19)]);
    const len = curve.getLength();
    const hist = [];
    let u = 0, dir = 1, pause = 1.5, phase = 0;
    R.updaters.push((dt, t) => {
      const wasMoving = pause <= 0;
      if (pause > 0) pause -= dt;
      else {
        u += dir * dt * .75 / len;
        phase += dt * 9;
        if (u >= 1) { u = 1; dir = -1; pause = rand(2, 4); }
        if (u <= 0) { u = 0; dir = 1; pause = rand(2, 4); }
      }
      curve.getPointAt(u, _pt); curve.getTangentAt(u, _tn);
      if (dir < 0) _tn.multiplyScalar(-1);
      const yaw = Math.atan2(_tn.z, _tn.x); // ducks face +X locally: use atan2(-tz,tx) convention below
      mother.position.set(_pt.x, .06 + (wasMoving ? Math.abs(Math.sin(phase)) * .05 : 0), _pt.z);
      mother.rotation.y = Math.atan2(-_tn.z, _tn.x);
      mother.rotation.z = wasMoving ? Math.sin(phase) * .07 : Math.sin(t * 1.3) * .1;
      void yaw;
      hist.unshift(mother.position.clone());
      if (hist.length > 70) hist.pop();
      ducklings.forEach((d, i) => {
        const h = hist[Math.min(hist.length - 1, (i + 1) * 9)] || _pt;
        d.position.set(h.x + Math.sin(t * 2 + i * 2) * .12, .06 + (wasMoving ? Math.abs(Math.sin(phase + i)) * .04 : 0), h.z + Math.cos(t * 1.7 + i) * .14);
        d.rotation.y = mother.rotation.y + Math.sin(t * 1.5 + i * 1.3) * .15;
      });
    });
  }

  // ----- pigeons pecking in Jackson Square -----
  {
    const pigeons = [];
    for (let i = 0; i < 7; i++) {
      const g = new THREE.Group();
      const grey = std(pick([0x8f97a3, 0x6e7682, 0xb0b6bf]), { rough: .9 });
      sph(g, grey, 0, .22, 0, .5, .34, .36, { cast: false });
      const headP = new THREE.Group(); headP.position.set(.22, .38, 0); g.add(headP);
      sph(headP, std(0x5a6e7d, { rough: .8 }), .07, .05, 0, .22, .22, .22, { cast: false });
      cone(headP, std(0xe8912d), .22, .02, 0, .05, .16, { cast: false }).rotation.z = -Math.PI / 2;
      const tail = box(g, grey, -.3, .26, 0, .35, .06, .24, { cast: false }); tail.rotation.z = .25;
      g.position.set(rand(12, 22), .18, rand(-18, -11));
      life.add(g);
      pigeons.push({ g, headP, target: V3(rand(12, 22), 0, rand(-18, -11)), pause: rand(0, 2), hop: rand(0, 6) });
    }
    R.updaters.push((dt, t) => {
      for (const pg of pigeons) {
        if (pg.pause > 0) {
          pg.pause -= dt;
          pg.headP.rotation.z = -0.2 + Math.max(0, Math.sin(t * 6 + pg.hop)) * -0.9;
          continue;
        }
        pg.headP.rotation.z = 0;
        const dx = pg.target.x - pg.g.position.x, dz = pg.target.z - pg.g.position.z;
        const d = Math.hypot(dx, dz);
        if (d < .3) { pg.pause = rand(.8, 3); pg.target.set(rand(12, 22), 0, rand(-18, -11)); continue; }
        pg.g.position.x += dx / d * dt * 1.5;
        pg.g.position.z += dz / d * dt * 1.5;
        pg.g.position.y = .18 + Math.abs(Math.sin(t * 16 + pg.hop)) * .05;
        pg.g.rotation.y = Math.atan2(-dz, dx) + (Math.sin(t * 3 + pg.hop) * .2);
      }
    });
  }

  // ----- fireflies + golden dust -----
  const fireflyGeo = new THREE.BufferGeometry();
  {
    const N = 170; const pos = new Float32Array(N * 3); const base = [];
    const zones = [[17, -14, 14, 9], [-51, -31, 12, 6], [-73, 20, 13, 24], [-74, -36, 12, 16], [46, 0, 8, 80], [-28, 0, 8, 60]];
    for (let i = 0; i < N; i++) {
      const zn = pick(zones);
      const x = zn[0] + rand(-zn[2] / 2, zn[2] / 2), z = zn[1] + rand(-zn[3] / 2, zn[3] / 2), y = rand(.5, 5);
      base.push({ x, y, z, ph: rand(0, 6.28), sp: rand(.4, 1.2) });
      pos.set([x, y, z], i * 3);
    }
    fireflyGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const fm = new THREE.PointsMaterial({ map: TEX.softDot, color: 0xffe27a, size: .34, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true });
    const pts = new THREE.Points(fireflyGeo, fm); pts.frustumCulled = false; scene.add(pts);
    R.fireflyMat = fm;
    R.updaters.push((dt, t) => {
      const arr = fireflyGeo.attributes.position.array;
      base.forEach((b, i) => {
        arr[i * 3] = b.x + Math.sin(t * b.sp + b.ph) * .9;
        arr[i * 3 + 1] = b.y + Math.sin(t * b.sp * 1.4 + b.ph * 2) * .5;
        arr[i * 3 + 2] = b.z + Math.cos(t * b.sp * .8 + b.ph) * .9;
      });
      fireflyGeo.attributes.position.needsUpdate = true;
      fm.opacity = (R.mood?.firefly ?? 0) * (0.55 + 0.45 * Math.sin(t * 1.7));
    });
  }
  {
    const N = 130; const pos = new Float32Array(N * 3); const base = [];
    for (let i = 0; i < N; i++) {
      const x = rand(-60, 45), z = rand(-42, 42), y = rand(.5, 9);
      base.push({ x, y, z, ph: rand(0, 6.28) });
      pos.set([x, y, z], i * 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const dm = new THREE.PointsMaterial({ map: TEX.softDot, color: 0xffd9a0, size: .22, transparent: true, opacity: .0, depthWrite: false, blending: THREE.AdditiveBlending });
    const pts = new THREE.Points(geo, dm); pts.frustumCulled = false; scene.add(pts);
    R.dustMat = dm;
    R.updaters.push((dt, t) => {
      const arr = geo.attributes.position.array;
      base.forEach((b, i) => {
        arr[i * 3] = b.x + Math.sin(t * .22 + b.ph) * 1.6;
        arr[i * 3 + 1] = b.y + Math.sin(t * .3 + b.ph * 2) * .7;
        arr[i * 3 + 2] = b.z + Math.cos(t * .18 + b.ph) * 1.6;
      });
      geo.attributes.position.needsUpdate = true;
      dm.opacity = (R.mood?.dust ?? 0) * .5;
    });
  }

  // busker music notes floating over the square
  {
    let timer = 2;
    const spots = [[15.2, -12.2], [12.2, -15.8], [20.8, -16.2]];
    R.updaters.push((dt, t) => {
      timer -= dt;
      if (timer <= 0) {
        timer = rand(1.2, 2.4);
        const s = pick(spots);
        notes.spawn(V3(s[0], 1.4, s[1]));
      }
    });
  }

  R.updaters.push((dt, t) => { puffs.update(dt); notes.update(dt, t); });
}
function attachInstrumentPose(p, kind, t, i) {
  const bob = Math.sin(t * 6.2 + i * .7);
  if (kind === 'trumpet' || kind === 'trombone') { p.armL.rotation.x = -1.2 + bob * .05; p.armR.rotation.x = -0.95; }
  else if (kind === 'tuba') { p.armL.rotation.x = -0.9; p.armR.rotation.x = -0.85; }
  else if (kind === 'sax') { p.armL.rotation.x = -0.85 + bob * .06; p.armR.rotation.x = -0.65; }
  else if (kind === 'clarinet') { p.armL.rotation.x = -1.0; p.armR.rotation.x = -0.8; }
  else if (kind === 'drum') {
    p.armL.rotation.x = -0.8 + Math.max(0, Math.sin(t * 12 + i)) * -0.4;
    p.armR.rotation.x = -0.8 + Math.max(0, Math.sin(t * 12 + i + Math.PI)) * -0.4;
  }
}
function horseHeadBob(built, t) {
  // subtle: carriage group already bobs; nod the whole horse slightly
  built.group.rotation.x = Math.sin(t * 7.5) * .008;
}
