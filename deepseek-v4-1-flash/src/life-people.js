import * as THREE from 'three';
import { clamp, lerp, TAU } from './utils.js';

/* ------------------------------------------------------------------ */
/*  Shared materials & tiny mesh helpers                               */
/* ------------------------------------------------------------------ */

const matCache = new Map();

/** Tiny standard-material cache keyed by colour/options to keep shaders shared */
export function stdMat(color, opts = {}) {
  const key = [
    color, opts.rough ?? 0.82, opts.metal ?? 0, opts.emissive ?? '', opts.ei ?? 0,
    opts.ds ? 'ds' : '', opts.flat ? 'f' : '',
  ].join('|');
  let m = matCache.get(key);
  if (!m) {
    m = new THREE.MeshStandardMaterial({
      color,
      roughness: opts.rough ?? 0.82,
      metalness: opts.metal ?? 0,
      emissive: opts.emissive ?? '#000000',
      emissiveIntensity: opts.ei ?? 0,
      side: opts.ds ? THREE.DoubleSide : THREE.FrontSide,
      flatShading: !!opts.flat,
    });
    matCache.set(key, m);
  }
  return m;
}

export function boxMesh(w, h, d, mat, x = 0, y = 0, z = 0, cast = true) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.castShadow = cast;
  return m;
}

export function cylMesh(rt, rb, h, mat, x = 0, y = 0, z = 0, seg = 8, open = false, cast = true) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg, 1, open), mat);
  m.position.set(x, y, z);
  m.castShadow = cast;
  return m;
}

export function sphMesh(r, mat, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, cast = false, seg = 10) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.max(6, seg - 2)), mat);
  m.position.set(x, y, z);
  m.scale.set(sx, sy, sz);
  m.castShadow = cast;
  return m;
}

/* ------------------------------------------------------------------ */
/*  Person rig (built in "rig units" of about 1.72 tall, then scaled)  */
/*  Origin at the feet, forward is +Z.                                 */
/* ------------------------------------------------------------------ */

const SKIN = '#f0c8a4';
const SKIN_ALT = '#e4b48d';
const HAIR = '#1c1613';

function makeArm(side, male, o) {
  const g = new THREE.Group();
  g.position.set(side * 0.185, 1.265, 0);
  const sleeve = cylMesh(0.048, 0.088, 0.5, o.sleeveMat, 0, -0.24, 0, 8, true, true);
  sleeve.material.side = THREE.DoubleSide;
  g.add(sleeve);
  // cuff band
  g.add(cylMesh(0.09, 0.09, 0.045, o.trimMat, 0, -0.47, 0, 8, false, false));
  g.add(sphMesh(0.047, o.skinMat, 0, -0.525, 0.01, 1, 1, 1, false, 8));
  g.rotation.z = side < 0 ? -0.1 : 0.1;
  return g;
}

function makeLeg(side, o) {
  const leg = new THREE.Group();
  leg.position.set(side * 0.088, 0.86, 0);
  const thigh = cylMesh(0.064, 0.055, 0.42, o.pantsMat, 0, -0.21, 0, 7, false, true);
  leg.add(thigh);
  const shin = new THREE.Group();
  shin.position.y = -0.42;
  shin.add(cylMesh(0.052, 0.044, 0.4, o.pantsMat, 0, -0.2, 0, 7, false, true));
  const shoe = boxMesh(0.088, 0.062, 0.2, o.shoeMat, 0, -0.405, 0.045, false);
  shin.add(shoe);
  leg.add(shin);
  return { leg, shin };
}

/**
 * Build a stylised little inhabitant in Chinese robe.
 * opts: height, robe, trim, accent, pants, sleeve, skin, hair, hat ('bun'|'straw'|'fisher'|'scholar'|'topknot'|'cap'|'none'),
 *       female, beard, sleeves ('long'|'tight')
 */
export function createPerson(opts = {}) {
  const o = {
    height: 0.56, robe: '#e9e2d0', trim: '#3f6b78', accent: '#b8432f', pants: '#3a3f4a',
    sleeve: null, skin: SKIN, hair: HAIR, hat: 'bun', female: false, beard: false,
    ...opts,
  };
  const s = o.height / 1.72;
  const g = new THREE.Group();
  const body = new THREE.Group();
  g.add(body);

  const mats = {
    robe: stdMat(o.robe, { rough: 0.88 }),
    trim: stdMat(o.trim, { rough: 0.8 }),
    accent: stdMat(o.accent, { rough: 0.76 }),
    pants: stdMat(o.pants, { rough: 0.9 }),
    sleeve: stdMat(o.sleeve ?? o.robe, { rough: 0.88, ds: true }),
    skin: stdMat(o.skin, { rough: 0.72 }),
    hair: stdMat(o.hair, { rough: 0.64 }),
    shoe: stdMat('#241c18', { rough: 0.8 }),
  };
  const armOpts = { sleeveMat: mats.sleeve, trimMat: mats.trim, skinMat: mats.skin };
  const legOpts = { pantsMat: mats.pants, shoeMat: mats.shoe };

  // ---- legs ----
  const L = makeLeg(-1, legOpts);
  const R = makeLeg(1, legOpts);
  body.add(L.leg, R.leg);

  // ---- robe skirt + torso ----
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.158, 0.27, 0.72, 12, 1, false), mats.robe);
  skirt.position.y = 0.56;
  skirt.castShadow = true;
  body.add(skirt);
  const hem = cylMesh(0.272, 0.275, 0.055, mats.trim, 0, 0.22, 0, 12, false, false);
  body.add(hem);
  // front robe panel (lapel)
  const panel = boxMesh(0.09, 0.64, 0.03, mats.trim, 0, 0.56, 0.215, false);
  panel.rotation.x = -0.13;
  body.add(panel);
  // torso
  const torso = cylMesh(0.142, 0.168, 0.46, mats.robe, 0, 1.08, 0, 10, false, true);
  body.add(torso);
  // sash and collar
  body.add(cylMesh(0.166, 0.176, 0.075, mats.trim, 0, 0.9, 0, 10, false, false));
  body.add(new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.032, 6, 12), mats.accent));
  body.children[body.children.length - 1].rotation.x = Math.PI / 2;
  body.children[body.children.length - 1].position.set(0, 1.3, 0.01);
  // sash knot / tassel
  body.add(cylMesh(0.02, 0.026, 0.24, mats.accent, 0.075, 0.78, 0.155, 6, false, false));
  body.add(sphMesh(0.042, mats.accent, 0.075, 0.9, 0.16, 1, 1, 1, false, 8));

  // ---- arms ----
  const armL = makeArm(-1, false, armOpts);
  const armR = makeArm(1, false, armOpts);
  body.add(armL, armR);

  // ---- neck & head ----
  body.add(cylMesh(0.052, 0.062, 0.12, mats.skin, 0, 1.335, 0.005, 8, false, false));
  const head = new THREE.Group();
  head.position.set(0, 1.51, 0.01);
  body.add(head);
  head.add(sphMesh(0.128, mats.skin, 0, 0, 0, 0.94, 1.04, 0.96, true, 12));
  // ears
  head.add(sphMesh(0.028, mats.skin, -0.118, -0.01, 0, 0.7, 1, 0.9, false, 6));
  head.add(sphMesh(0.028, mats.skin, 0.118, -0.01, 0, 0.7, 1, 0.9, false, 6));
  // hair cap
  const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.136, 12, 8, 0, TAU, 0, Math.PI * 0.6), mats.hair);
  hairCap.position.set(0, 0.012, -0.014);
  hairCap.castShadow = true;
  head.add(hairCap);
  // back hair
  const backHair = sphMesh(0.13, mats.hair, 0, -0.03, -0.035, 0.95, 0.95, 0.86, false, 10);
  head.add(backHair);
  // eyes (tiny ink dots) — only on the front so faces read at small scale
  const eyeMat = stdMat('#1d1512', { rough: 0.5 });
  for (const sx of [-1, 1]) {
    const eye = sphMesh(0.016, eyeMat, sx * 0.046, 0.012, 0.118, 1, 0.7, 0.6, false, 6);
    head.add(eye);
  }
  if (o.female) {
    head.add(sphMesh(0.02, stdMat('#c94b45', { rough: 0.6 }), 0, -0.03, 0.125, 1.2, 0.4, 0.5, false, 6));
  }
  if (o.beard) {
    const beard = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.24, 7), stdMat('#d8d2c6', { rough: 0.9 }));
    beard.position.set(0, -0.14, 0.075);
    beard.rotation.x = 0.22;
    head.add(beard);
    // brows / moustache
    head.add(boxMesh(0.09, 0.02, 0.03, stdMat('#d8d2c6', { rough: 0.9 }), 0, -0.035, 0.115, false));
  }

  // ---- headwear ----
  if (o.hat === 'straw' || o.hat === 'fisher') {
    const r = o.hat === 'fisher' ? 0.3 : 0.35;
    const straw = new THREE.Mesh(new THREE.ConeGeometry(r, 0.17, 14, 1, true), stdMat('#d8b276', { rough: 0.86, ds: true }));
    straw.position.y = 0.185;
    straw.castShadow = true;
    head.add(straw);
    const band = cylMesh(0.147, 0.153, 0.03, mats.trim, 0, 0.095, 0, 12, false, false);
    head.add(band);
    head.add(sphMesh(0.03, stdMat('#d8b276', { rough: 0.86 }), 0, 0.275, 0, 1, 1, 1, false, 6));
  } else if (o.hat === 'scholar') {
    const cap = cylMesh(0.12, 0.138, 0.15, stdMat('#1f2228', { rough: 0.7 }), 0, 0.16, -0.005, 8, false, true);
    head.add(cap);
    head.add(boxMesh(0.24, 0.035, 0.05, mats.trim, 0, 0.1, -0.14, false));
    for (const sx of [-1, 1]) head.add(boxMesh(0.035, 0.26, 0.04, matBlack(), sx * 0.11, 0.0, -0.16, false));
  } else if (o.hat === 'topknot') {
    head.add(sphMesh(0.066, mats.hair, 0, 0.152, -0.02, 1, 0.95, 1, false, 8));
    const hairpin = cylMesh(0.022, 0.022, 0.19, stdMat('#d6a649', { rough: 0.35, metal: 0.7 }), 0, 0.165, -0.02, 6, false, false);
    hairpin.rotation.z = Math.PI / 2;
    head.add(hairpin);
  } else if (o.hat === 'bun') {
    if (o.female) {
      // twin loops / buns
      head.add(sphMesh(0.072, mats.hair, 0, 0.145, -0.04, 1.1, 0.95, 0.95, false, 8));
      for (const sx of [-1, 1]) head.add(sphMesh(0.04, mats.hair, sx * 0.105, 0.1, -0.03, 0.85, 1.1, 0.9, false, 7));
      // hairpin with tiny dangling bead
      const pin = cylMesh(0.012, 0.012, 0.34, stdMat('#e6bc62', { rough: 0.35, metal: 0.65 }), 0.04, 0.2, -0.02, 6, false, false);
      pin.rotation.z = 1.12;
      head.add(pin);
      head.add(sphMesh(0.026, stdMat('#e8665a', { rough: 0.5 }), 0.2, 0.24, -0.01, 1, 1, 1, false, 6));
    } else {
      head.add(sphMesh(0.062, mats.hair, 0.0, 0.155, -0.03, 1, 0.9, 1, false, 8));
    }
  } else if (o.hat === 'cap') {
    const cap = cylMesh(0.128, 0.138, 0.11, stdMat('#2a2f3a', { rough: 0.8 }), 0, 0.145, -0.01, 10, false, false);
    head.add(cap);
    head.add(sphMesh(0.036, stdMat('#b8432f', { rough: 0.6 }), 0, 0.21, 0, 1, 1, 1, false, 6));
  }

  g.scale.setScalar(s);
  g.traverse((m) => { if (m.isMesh && m.castShadow === undefined) m.castShadow = true; });

  return {
    group: g, body, head, torso, skirt,
    legL: L.leg, legR: R.leg, shinL: L.shin, shinR: R.shin,
    armL, armR, s, height: o.height, opts: o,
  };
}

let _blackMat = null;
function matBlack() {
  if (!_blackMat) _blackMat = stdMat('#14161a', { rough: 0.72 });
  return _blackMat;
}

/* ------------------------------------------------------------------ */
/*  Poses & animation helpers                                          */
/* ------------------------------------------------------------------ */

const ARM_Z_L = -0.1;
const ARM_Z_R = 0.1;

export function resetPose(rig) {
  rig.legL.rotation.set(0, 0, 0);
  rig.legR.rotation.set(0, 0, 0);
  rig.shinL.rotation.x = 0;
  rig.shinR.rotation.x = 0;
  rig.armL.rotation.set(0, 0, ARM_Z_L);
  rig.armR.rotation.set(0, 0, ARM_Z_R);
  rig.body.position.y = 0;
  rig.body.rotation.set(0, 0, 0);
  rig.head.rotation.set(0, 0, 0);
}

/** Natural walk cycle; k scales stride (0 = standing) */
export function walkPose(rig, phase, k = 1) {
  const a = Math.sin(phase) * 0.6 * k;
  rig.legL.rotation.x = a;
  rig.legR.rotation.x = -a;
  rig.shinL.rotation.x = Math.max(0, Math.sin(phase - 0.55)) * 0.78 * k;
  rig.shinR.rotation.x = Math.max(0, Math.sin(phase + Math.PI - 0.55)) * 0.78 * k;
  rig.armL.rotation.x = -a * 0.58;
  rig.armR.rotation.x = a * 0.58;
  rig.armL.rotation.z = ARM_Z_L;
  rig.armR.rotation.z = ARM_Z_R;
  rig.body.position.y = Math.abs(Math.cos(phase)) * 0.032 * k;
  rig.body.rotation.x = 0.035 * k;
  rig.body.rotation.z = Math.sin(phase) * 0.024 * k;
  rig.head.rotation.x = -0.02 * k;
  rig.head.rotation.z = -Math.sin(phase) * 0.02 * k;
}

/** Seated legs, hands resting. Caller positions group so hips meet seat. */
export function sitPose(rig) {
  rig.legL.rotation.set(-1.45, 0, -0.07);
  rig.legR.rotation.set(-1.45, 0, 0.07);
  rig.shinL.rotation.x = 1.34;
  rig.shinR.rotation.x = 1.34;
  rig.armL.rotation.set(-0.85, 0, ARM_Z_L - 0.1);
  rig.armR.rotation.set(-0.85, 0, ARM_Z_R + 0.1);
}

/* ------------------------------------------------------------------ */
/*  Props                                                              */
/* ------------------------------------------------------------------ */

/** Oil-paper parasol; origin at the grip point (pole bottom), canopy above */
export function makeParasol({ radius = 0.58, pole = 1.25, color = '#e9c27a', trim = '#c4573f', seg = 16, ribs = 12 } = {}) {
  const g = new THREE.Group();
  const matCloth = stdMat(color, { rough: 0.74, ds: true });
  const matTrim = stdMat(trim, { rough: 0.7, ds: true });
  const matWood = stdMat('#5a3a24', { rough: 0.8 });
  g.add(cylMesh(0.016, 0.016, pole + 0.28, matWood, 0, (pole + 0.28) / 2, 0, 6, false, false));
  // canopy: shallow cone, cloth + a scalloped trim ring
  const cone = new THREE.Mesh(new THREE.ConeGeometry(radius, radius * 0.42, seg, 1, true), matCloth);
  cone.position.y = pole + 0.16 + radius * 0.21 - 0.1;
  cone.castShadow = true;
  g.add(cone);
  const under = new THREE.Mesh(new THREE.ConeGeometry(radius * 0.96, radius * 0.36, seg, 1, true), matTrim);
  under.material = matCloth;
  under.position.y = cone.position.y - 0.022;
  g.add(under);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.99, 0.018, 5, seg * 2), matTrim);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = cone.position.y - radius * 0.21;
  g.add(rim);
  // ribs
  for (let i = 0; i < ribs; i++) {
    const a = (i / ribs) * TAU;
    const rib = cylMesh(0.008, 0.008, radius * 1.02, matWood, Math.cos(a) * radius * 0.5, rim.position.y - 0.01, Math.sin(a) * radius * 0.5, 4, false, false);
    rib.rotation.z = Math.PI / 2;
    rib.rotation.y = -a;
    rib.rotation.x = 0.24;
    rib.position.y += 0.065;
    g.add(rib);
  }
  g.add(sphMesh(0.04, stdMat('#d6a649', { rough: 0.4, metal: 0.6 }), 0, cone.position.y + radius * 0.21 + 0.03, 0, 1, 1, 1, false, 6));
  return g;
}

/** Upturned oil-paper umbrella for the lotus skiff (canopy only, no long pole) */
export function makeUmbrellaCanopy({ radius = 0.42, height = 0.2, color = '#e8a25c', trim = '#c14d3a' } = {}) {
  const g = new THREE.Group();
  const canopy = new THREE.Mesh(new THREE.ConeGeometry(radius, height, 16, 1, true), stdMat(color, { rough: 0.72, ds: true }));
  canopy.position.y = height * 0.5;
  canopy.castShadow = true;
  g.add(canopy);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.99, 0.016, 5, 24), stdMat(trim, { rough: 0.7 }));
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.0;
  g.add(rim);
  g.add(cylMesh(0.012, 0.012, 0.62, stdMat('#4a2f1f', { rough: 0.8 }), 0, -0.28, 0, 5, false, false));
  g.add(sphMesh(0.03, stdMat('#d6a649', { rough: 0.4, metal: 0.6 }), 0, height + 0.025, 0, 1, 1, 1, false, 6));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU;
    const rib = cylMesh(0.006, 0.006, radius * 0.94, stdMat('#5a3a24', { rough: 0.8 }), Math.cos(a) * radius * 0.46, height * 0.46, Math.sin(a) * radius * 0.46, 4, false, false);
    rib.rotation.z = Math.PI / 2 + 0.4;
    rib.rotation.y = -a;
    g.add(rib);
  }
  return g;
}

/** Round silk fan; origin at handle grip, fan extends +Y */
export function makeFan({ color = '#f3e2c0', frame = '#8a5a33', r = 0.115 } = {}) {
  const g = new THREE.Group();
  g.add(cylMesh(0.011, 0.014, 0.14, stdMat(frame, { rough: 0.75 }), 0, 0.02, 0, 6, false, false));
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.014, 18), stdMat(color, { rough: 0.7, ds: true }));
  disc.rotation.x = Math.PI / 2;
  disc.position.y = 0.15;
  g.add(disc);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.016, 5, 20), stdMat(frame, { rough: 0.75 }));
  ring.position.y = 0.15;
  g.add(ring);
  // tiny painted plum blossom
  const dot = sphMesh(0.032, stdMat('#d2554a', { rough: 0.6 }), 0.025, 0.17, 0.014, 1, 1, 0.3, false, 6);
  g.add(dot);
  g.add(sphMesh(0.02, stdMat('#e7b84f', { rough: 0.6 }), -0.03, 0.12, 0.014, 1, 1, 0.3, false, 6));
  return g;
}

/** Hand scroll (held horizontal) */
export function makeScroll({ w = 0.24, h = 0.11, color = '#f1e4c6', rollers = '#5f3d25' } = {}) {
  const g = new THREE.Group();
  g.add(boxMesh(w, h, 0.02, stdMat(color, { rough: 0.85 }), 0, 0, 0, false));
  for (const sx of [-1, 1]) g.add(cylMesh(0.02, 0.02, h * 1.25, stdMat(rollers, { rough: 0.7 }), sx * (w / 2 + 0.012), 0, 0, 6, false, false));
  // ink scribble hints
  g.add(boxMesh(w * 0.24, h * 0.62, 0.004, stdMat('#3a302a', { rough: 0.8 }), w * 0.2, 0, 0.012, false));
  g.add(boxMesh(w * 0.2, h * 0.55, 0.004, stdMat('#7a5b4a', { rough: 0.8 }), -w * 0.02, 0, 0.012, false));
  return g;
}

/** Walking staff; origin at ground, extends +Y */
export function makeStaff({ height = 1.42, color = '#5a3a24', top = '#b98a3e' } = {}) {
  const g = new THREE.Group();
  g.add(cylMesh(0.026, 0.034, height, stdMat(color, { rough: 0.82 }), 0, height / 2, 0, 6, false, true));
  g.add(sphMesh(0.048, stdMat(top, { rough: 0.45, metal: 0.45 }), 0, height + 0.02, 0, 1, 1.2, 1, false, 7));
  return g;
}

/** Broom; origin at ground, handle extends +Y */
export function makeBroom() {
  const g = new THREE.Group();
  g.add(cylMesh(0.022, 0.026, 1.32, stdMat('#8a6a3c', { rough: 0.85 }), 0, 0.9, 0, 6, false, true));
  const bundle = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.44, 9, 1), stdMat('#c9a45c', { rough: 0.95 }));
  bundle.position.y = 0.2;
  bundle.rotation.x = Math.PI; // bristles spread down to the ground
  bundle.castShadow = true;
  g.add(bundle);
  g.add(cylMesh(0.062, 0.062, 0.08, stdMat('#6e4a2a', { rough: 0.85 }), 0, 0.4, 0, 8, false, false));
  return g;
}

/** Bamboo carrying basket; origin at bottom */
export function makeBasket({ r = 0.13, h = 0.22, color = '#c69a5a' } = {}) {
  const g = new THREE.Group();
  const mat = stdMat(color, { rough: 0.9, ds: true });
  g.add(new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.78, h, 10, 3, true), mat));
  g.add(cylMesh(r * 0.82, r * 0.8, 0.025, stdMat('#8a6537', { rough: 0.9 }), 0, 0.012, 0, 10, false, false));
  const rim = new THREE.Mesh(new THREE.TorusGeometry(r, 0.02, 5, 14), stdMat('#8a6537', { rough: 0.86 }));
  rim.rotation.x = Math.PI / 2;
  rim.position.y = h;
  g.add(rim);
  return g;
}

/** Cute calico cat loaf (for a sunny wall) */
export function makeCat() {
  const g = new THREE.Group();
  const fur = stdMat('#e8ddd0', { rough: 0.92 });
  const patch = stdMat('#d9823c', { rough: 0.92 });
  const ink = stdMat('#3a2c24', { rough: 0.9 });
  const body = sphMesh(0.13, fur, 0, 0.1, 0, 0.92, 0.72, 1.55, true, 10);
  g.add(body);
  g.add(sphMesh(0.085, patch, -0.03, 0.14, -0.07, 0.9, 0.6, 0.9, false, 8));
  const head = new THREE.Group();
  head.position.set(0, 0.12, 0.17);
  g.add(head);
  head.add(sphMesh(0.085, fur, 0, 0, 0, 1.05, 0.95, 0.95, true, 9));
  head.add(sphMesh(0.06, patch, -0.045, 0.04, -0.01, 0.85, 0.8, 0.85, false, 8));
  for (const sx of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.065, 4), fur);
    ear.position.set(sx * 0.055, 0.085, -0.005);
    ear.rotation.z = -sx * 0.25;
    head.add(ear);
    head.add(sphMesh(0.012, ink, sx * 0.035, 0.012, 0.072, 1, 1.3, 0.6, false, 5));
  }
  head.add(sphMesh(0.012, stdMat('#c76a64', { rough: 0.6 }), 0, -0.012, 0.083, 1.2, 0.8, 0.7, false, 5));
  for (const sx of [-1, 1]) {
    const paw = sphMesh(0.04, fur, sx * 0.065, 0.03, 0.16, 1, 0.8, 1.5, false, 7);
    g.add(paw);
  }
  const tail = new THREE.Group();
  tail.position.set(0.02, 0.06, -0.18);
  g.add(tail);
  const t1 = cylMesh(0.03, 0.026, 0.2, patch, 0.03, -0.01, -0.09, 6, false, true);
  t1.rotation.x = 1.2;
  t1.rotation.z = -0.3;
  tail.add(t1);
  g.userData.tail = tail;
  return g;
}

/** Diamond kite with tail bows; origin at centre, faces +Z */
export function makeKite({ a = '#e2553f', b = '#f4c84e', tailLen = 1.15 } = {}) {
  const g = new THREE.Group();
  const verts = [
    // top-left
    0, 0.42, 0, -0.27, 0.02, 0, 0, 0, 0.025,
    // top-right
    0, 0.42, 0, 0, 0, 0.025, 0.27, 0.02, 0,
    // right-bottom
    0.27, 0.02, 0, 0, 0, 0.025, 0.18, -0.16, 0,
    0.18, -0.16, 0, 0, 0, 0.025, 0, -0.42, 0,
    // left-bottom
    0, -0.42, 0, 0, 0, 0.025, -0.18, -0.16, 0,
    -0.18, -0.16, 0, 0, 0, 0.025, -0.27, 0.02, 0,
  ];
  const cols = [];
  const ca = new THREE.Color(a), cb = new THREE.Color(b), cc = new THREE.Color('#fff3dc');
  const triCols = [ca, cb, cb, ca, cc, ca, ca, cc, cb, cb, cb, ca];
  // flip? use two materials via groups instead of vertex colors for reliability
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  const idx = [];
  for (let i = 0; i < 12; i++) idx.push(i);
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, stdMat(a, { rough: 0.7, ds: true }));
  g.add(mesh);
  // overlay slightly proud triangles in colour B & C
  const overlay = (tris, color) => {
    const pos = [];
    for (const t of tris) for (const vi of t) pos.push(verts[vi * 3], verts[vi * 3 + 1], verts[vi * 3 + 2] + 0.006);
    const bg = new THREE.BufferGeometry();
    bg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    bg.computeVertexNormals();
    g.add(new THREE.Mesh(bg, stdMat(color, { rough: 0.7, ds: true })));
  };
  overlay([[3, 4, 5], [6, 7, 8], [9, 10, 11]], b);
  overlay([[6, 7, 8], [9, 10, 11]], cc);
  // bamboo cross sticks
  const stick = stdMat('#6e4a2a', { rough: 0.8 });
  const s1 = cylMesh(0.012, 0.012, 0.86, stick, 0, 0, 0.03, 5, false, false);
  g.add(s1);
  const s2 = cylMesh(0.012, 0.012, 0.58, stick, 0, 0, 0.032, 5, false, false);
  s2.rotation.z = Math.PI / 2;
  g.add(s2);
  // tail
  const tail = new THREE.Group();
  tail.position.set(0, -0.42, 0);
  g.add(tail);
  const bows = [];
  for (let i = 0; i < 4; i++) {
    const y = -0.14 - i * (tailLen / 4);
    const bow = boxMesh(0.12, 0.06, 0.012, stdMat(i % 2 ? b : '#f7f0e0', { rough: 0.75, ds: true }), 0, y, 0, false);
    bow.rotation.z = (i % 2 ? 1 : -1) * 0.4;
    tail.add(bow);
    bows.push({ mesh: bow, phase: i * 0.9 });
  }
  const lineGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, -tailLen, 0)]);
  tail.add(new THREE.Line(lineGeo, new THREE.LineBasicMaterial({ color: '#e9dcc0', transparent: true, opacity: 0.75 })));
  g.userData = { tail, bows };
  return g;
}

/* ------------------------------------------------------------------ */
/*  Tiny furniture                                                     */
/* ------------------------------------------------------------------ */

export function makeStool(h = 0.25, r = 0.115, color = '#8a5a33') {
  const g = new THREE.Group();
  const wood = stdMat(color, { rough: 0.82 });
  g.add(cylMesh(r, r * 0.92, 0.045, wood, 0, h - 0.022, 0, 12, false, true));
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * TAU + 0.4;
    const leg = cylMesh(0.022, 0.028, h - 0.03, wood, Math.cos(a) * r * 0.62, (h - 0.03) / 2, Math.sin(a) * r * 0.62, 6, false, true);
    leg.rotation.z = -Math.cos(a) * 0.12;
    leg.rotation.x = Math.sin(a) * 0.12;
    g.add(leg);
  }
  const band = new THREE.Mesh(new THREE.TorusGeometry(r * 0.72, 0.014, 5, 14), wood);
  band.rotation.x = Math.PI / 2;
  band.position.y = h * 0.36;
  g.add(band);
  return g;
}

/** Low writing desk; origin at floor centre */
export function makeDesk({ w = 0.95, d = 0.42, h = 0.36, color = '#5f3a24' } = {}) {
  const g = new THREE.Group();
  const wood = stdMat(color, { rough: 0.76 });
  const top = boxMesh(w, 0.055, d, stdMat('#6e4429', { rough: 0.68 }), 0, h - 0.028, 0, true);
  g.add(top);
  g.add(boxMesh(w * 0.92, 0.035, d * 0.8, wood, 0, h - 0.075, 0, false));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    g.add(boxMesh(0.055, h - 0.04, 0.055, wood, sx * (w / 2 - 0.06), (h - 0.04) / 2, sz * (d / 2 - 0.05), true));
  }
  // apron
  g.add(boxMesh(w * 0.86, 0.06, 0.03, wood, 0, h - 0.11, d / 2 - 0.045, false));
  return g;
}

/** Tiny ink landscape on a canvas texture for the painter's easel */
export function makeCanvasPainting() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 200;
  const ctx = c.getContext('2d');
  const grd = ctx.createLinearGradient(0, 0, 0, 200);
  grd.addColorStop(0, '#efe4c8');
  grd.addColorStop(1, '#e2d2ae');
  ctx.fillStyle = grd;
  ctx.fillRect(0, 0, 256, 200);
  // misty layered mountains
  const layers = [
    { y: 120, h: 62, c: 'rgba(70,84,92,0.32)', seed: 3 },
    { y: 140, h: 66, c: 'rgba(48,60,68,0.55)', seed: 11 },
    { y: 166, h: 48, c: 'rgba(28,36,42,0.8)', seed: 23 },
  ];
  for (const L of layers) {
    ctx.fillStyle = L.c;
    ctx.beginPath();
    ctx.moveTo(0, 200);
    let prevY = L.y;
    ctx.lineTo(0, prevY);
    for (let x = 0; x <= 256; x += 8) {
      const n = Math.sin(x * 0.045 + L.seed) * 0.5 + Math.sin(x * 0.11 + L.seed * 2.1) * 0.28 + Math.sin(x * 0.24 + L.seed) * 0.14;
      const y = L.y - Math.abs(n) * L.h - Math.sin(x * 0.02 + L.seed) * 8;
      ctx.lineTo(x, y);
      prevY = y;
    }
    ctx.lineTo(256, 200);
    ctx.closePath();
    ctx.fill();
  }
  // red sun, pagoda silhouette, water strokes
  ctx.fillStyle = 'rgba(196,68,52,0.85)';
  ctx.beginPath(); ctx.arc(196, 52, 15, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(24,28,34,0.85)';
  ctx.fillRect(66, 128, 3, 26);
  for (let k = 0; k < 4; k++) {
    const w = 20 - k * 3.2, y = 132 - k * 9;
    ctx.beginPath();
    ctx.moveTo(67 - w, y + 3); ctx.quadraticCurveTo(67, y - 5, 67 + w, y + 3);
    ctx.quadraticCurveTo(67, y + 1, 67 - w, y + 3); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(40,54,64,0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(20 + i * 12, 178 + i * 4 + (i % 2) * 4);
    ctx.quadraticCurveTo(90 + i * 10, 172 + i * 5, 150 + i * 14, 180 + i * 3);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
