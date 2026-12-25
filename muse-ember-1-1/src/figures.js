import * as THREE from 'three';
import { M, std, rr, pick, V3 } from './util.js';

const SKINS = [0xf2c89b, 0xeab98d, 0xf7d7b0, 0xdb9f6e];

/** Tiny villager. Forward = +Z. userData holds arm/head refs for animation. */
export function makePerson(parent, {
  robe = 0x7a4a8f, trim = 0xf3e6cb, hat = 'bun', scale = 1, skin = null, quiet = false,
} = {}) {
  const g = new THREE.Group();
  if (parent) parent.add(g);
  const robeMat = std(robe, { rough: .75 });
  const trimMat = std(trim, { rough: .8 });
  // robe (tapered cylinder) + shoulders
  M(new THREE.CylinderGeometry(.17, .31, .8, 10), robeMat, g, 0, .46, 0);
  const sh = M(new THREE.SphereGeometry(.19, 10, 8), robeMat, g, 0, .84, 0);
  sh.scale.set(1.15, .62, .85);
  // collar + belt
  const col = M(new THREE.TorusGeometry(.11, .035, 6, 12), trimMat, g, 0, .9, .02);
  col.rotation.x = Math.PI / 2.4;
  M(new THREE.CylinderGeometry(.2, .215, .1, 10), trimMat, g, 0, .56, 0);
  // head
  const headG = new THREE.Group(); headG.position.set(0, .99, 0); g.add(headG);
  M(new THREE.SphereGeometry(.165, 12, 10), std(skin ?? pick(SKINS), { rough: .65 }), headG, 0, .06, 0);
  const hairMat = std(0x2a211c, { rough: .9 });
  if (hat === 'bun') {
    const cap = M(new THREE.SphereGeometry(.17, 10, 8), hairMat, headG, 0, .115, -.035);
    cap.scale.set(1, .72, 1);
    M(new THREE.SphereGeometry(.085, 8, 6), hairMat, headG, 0, .24, -.1);
    M(new THREE.SphereGeometry(.035, 6, 5), std(0xd9a72e, { rough: .4, metal: .5 }), headG, 0, .28, -.1, false);
  } else if (hat === 'cone') {
    const c = M(new THREE.ConeGeometry(.36, .17, 12), std(0xd9bd7a, { rough: .9 }), headG, 0, .22, 0);
    c.rotation.z = .06;
    M(new THREE.CylinderGeometry(.05, .05, .1, 6), hairMat, headG, 0, .13, 0, false);
  } else if (hat === 'cap') {
    M(new THREE.CylinderGeometry(.15, .17, .13, 10), std(0x333f4a, { rough: .85 }), headG, 0, .2, 0);
    M(new THREE.SphereGeometry(.1, 8, 6), std(0x333f4a, { rough: .85 }), headG, 0, .28, 0);
  } else if (hat === 'monk') {
    M(new THREE.SphereGeometry(.09, 8, 6), hairMat, headG, 0, .2, -.05).scale.set(1, .6, 1);
  }
  // arms: shoulder pivots, sleeve + hand
  function arm(side) {
    const pivot = new THREE.Group(); pivot.position.set(side * .21, .82, 0); g.add(pivot);
    const sleeve = M(new THREE.CylinderGeometry(.055, .095, .42, 8), robeMat, pivot, side * .03, -.2, 0);
    sleeve.rotation.z = side * .12;
    M(new THREE.SphereGeometry(.055, 8, 6), std(skin ?? 0xf2c89b, { rough: .65 }), pivot, side * .06, -.42, 0, false);
    pivot.rotation.z = side * .18;
    return pivot;
  }
  const armL = arm(-1), armR = arm(1);
  // shoes peeking under robe
  const shoeL = M(new THREE.BoxGeometry(.1, .06, .22), std(0x3a2c20, { rough: .9 }), g, -.11, .03, .05, false);
  const shoeR = M(new THREE.BoxGeometry(.1, .06, .22), std(0x3a2c20, { rough: .9 }), g, .11, .03, .05, false);
  g.scale.setScalar(scale);
  g.userData.parts = { armL, armR, headG, shoeL, shoeR, robeMat };
  return g;
}

/** Seated figure (on rock / stool): torso upright, legs folded forward. */
export function makeSeatedPerson(parent, { robe = 0x2f6f6a, hat = 'cone', scale = 1 } = {}) {
  const g = new THREE.Group(); if (parent) parent.add(g);
  const robeMat = std(robe, { rough: .75 });
  const seat = M(new THREE.CylinderGeometry(.2, .34, .42, 10), robeMat, g, 0, .22, 0);
  seat.scale.z = .85;
  const torso = M(new THREE.CylinderGeometry(.16, .2, .38, 10), robeMat, g, 0, .58, -.02);
  torso.rotation.x = .1;
  M(new THREE.CylinderGeometry(.195, .2, .09, 10), std(0xf3e6cb, { rough: .8 }), g, 0, .48, 0);
  const headG = new THREE.Group(); headG.position.set(0, .82, .02); g.add(headG);
  M(new THREE.SphereGeometry(.16, 12, 10), std(pick(SKINS), { rough: .65 }), headG, 0, .05, 0);
  if (hat === 'cone') {
    const c = M(new THREE.ConeGeometry(.34, .16, 12), std(0xd9bd7a, { rough: .9 }), headG, 0, .2, 0);
    c.rotation.z = -.05;
  } else {
    M(new THREE.SphereGeometry(.165, 10, 8), std(0x2a211c, { rough: .9 }), headG, 0, .1, -.03).scale.set(1, .7, 1);
    M(new THREE.SphereGeometry(.08, 8, 6), std(0x2a211c, { rough: .9 }), headG, 0, .22, -.09);
  }
  function arm(side) {
    const pivot = new THREE.Group(); pivot.position.set(side * .2, .68, .02); g.add(pivot);
    const sleeve = M(new THREE.CylinderGeometry(.05, .085, .36, 8), robeMat, pivot, side * .02, -.16, .02);
    sleeve.rotation.z = side * .15;
    M(new THREE.SphereGeometry(.05, 8, 6), std(0xf2c89b, { rough: .65 }), pivot, side * .05, -.35, .04, false);
    pivot.rotation.z = side * .2;
    return pivot;
  }
  const armL = arm(-1), armR = arm(1);
  // crossed legs hint: two angled cylinders + shoe tips at front
  for (const s of [-1, 1]) {
    const leg = M(new THREE.CylinderGeometry(.055, .07, .4, 7), std(0x4a4038, { rough: .9 }), g, s * .13, .1, .22, false);
    leg.rotation.set(1.25, 0, s * .7);
    M(new THREE.BoxGeometry(.09, .05, .16), std(0x3a2c20, { rough: .9 }), g, s * .17, .06, .36, false);
  }
  g.scale.setScalar(scale);
  g.userData.parts = { armL, armR, headG };
  return g;
}

/** Simple paper umbrella held above a person (attach at person's hand side). */
export function makeUmbrella(parent, x, y, z, color = 0xe88ca0) {
  const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g);
  const pole = M(new THREE.CylinderGeometry(.018, .018, .85, 6), std(0x6b4a2e, { rough: .7 }), g, 0, -.3, 0, false);
  pole.rotation.z = .18;
  const top = M(new THREE.ConeGeometry(.62, .22, 12), std(color, { rough: .65, side: THREE.DoubleSide }), g, .08, .12, 0);
  top.rotation.z = .18;
  M(new THREE.SphereGeometry(.04, 6, 5), std(0xd9a72e, { rough: .4, metal: .5 }), g, .15, .26, 0, false);
  return g;
}
