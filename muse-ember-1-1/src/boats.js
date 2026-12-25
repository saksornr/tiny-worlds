import * as THREE from 'three';
import { M, std, MAT, rr, pick, rand, V3, WATER_Y, canalCurve, canalWidthAt, glowSprite, makeRock } from './util.js';

function makeKoi(color, patchColor) {
  const g = new THREE.Group();
  const bodyMat = std(color, { rough: .35 });
  const body = M(new THREE.SphereGeometry(.5, 10, 8), bodyMat, g, 0, 0, 0, false);
  body.scale.set(.34, .22, .95); body.castShadow = false;
  // patches
  for (let i = 0; i < 3; i++) {
    const p = M(new THREE.SphereGeometry(.16, 7, 5), std(patchColor, { rough: .4 }), g, rr(-.06, .06), .08, rr(-.3, .3), false);
    p.scale.set(.8, .35, 1.2);
  }
  const tailPivot = new THREE.Group(); tailPivot.position.set(0, 0, -.42); g.add(tailPivot);
  const tail = M(new THREE.ConeGeometry(.2, .42, 6), std(color, { rough: .4, transparent: true, opacity: .85, side: THREE.DoubleSide }), tailPivot, 0, 0, -.2, false);
  tail.scale.set(1.4, 1, .3); tail.rotation.x = -Math.PI / 2;
  for (const s of [-1, 1]) {
    const fin = M(new THREE.ConeGeometry(.09, .26, 5), std(color, { rough: .4, transparent: true, opacity: .8 }), g, s * .17, -.02, .18, false);
    fin.scale.set(1, 1, .3); fin.rotation.set(0, 0, s * 1.9);
  }
  M(new THREE.SphereGeometry(.045, 6, 5), MAT.black, g, -.08, .05, .42, false);
  M(new THREE.SphereGeometry(.045, 6, 5), MAT.black, g, .08, .05, .42, false);
  g.userData.tailPivot = tailPivot;
  return g;
}

function seatedFigureSimple(parent, robe, hatColor) {
  const g = new THREE.Group(); parent.add(g);
  M(new THREE.CylinderGeometry(.15, .24, .5, 9), std(robe, { rough: .75 }), g, 0, .25, 0, false);
  M(new THREE.SphereGeometry(.14, 10, 8), std(0xf2c89b, { rough: .65 }), g, 0, .62, 0, false);
  const hat = M(new THREE.ConeGeometry(.3, .14, 10), std(hatColor, { rough: .9 }), g, 0, .76, 0, false);
  hat.rotation.z = .07;
  return g;
}

function makeBoat(R, { scale = 1, canopyColor = 0xc9a06b, robe = 0x2f6f6a, withPassenger = true, label = 'Sampan' } = {}) {
  const g = new THREE.Group();
  g.userData = { action: 'boat', label: `🚣 ${label} — click to cheer it on!` };
  // hull: flattened elongated sphere + deck ellipse
  const hull = M(new THREE.SphereGeometry(1, 14, 10), std(0x7a4a26, { map: MAT.woodMid.map, rough: .8 }), g, 0, .3, 0);
  hull.scale.set(.55, .3, 1.55);
  const deck = M(new THREE.CylinderGeometry(1, 1, .09, 18), std(0xa67c44, { rough: .85 }), g, 0, .5, 0);
  deck.scale.set(.46, 1, 1.3);
  // raised bow & stern tips
  const bow = M(new THREE.ConeGeometry(.16, .6, 6), std(0x8a5a34, { rough: .8 }), g, 0, .62, 1.5);
  bow.rotation.x = -.8;
  const stern = M(new THREE.ConeGeometry(.18, .7, 6), std(0x8a5a34, { rough: .8 }), g, 0, .66, -1.5);
  stern.rotation.x = .85;
  M(new THREE.SphereGeometry(.07, 7, 6), MAT.gold, g, 0, .88, 1.72, false);
  // side rail tube (ellipse)
  const railPts = [];
  for (let i = 0; i < 20; i++) { const a = (i / 20) * Math.PI * 2; railPts.push(V3(Math.cos(a) * .5, .6, Math.sin(a) * 1.36)); }
  const rail = M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(railPts, true), 40, .035, 6, true), MAT.vermilionDark, g, 0, 0, 0, false);
  // canopy: half-cylinder shell + hoops + slats
  const canopyMat = std(canopyColor, { rough: .85, side: THREE.DoubleSide });
  const shell = M(new THREE.CylinderGeometry(.56, .56, 1.15, 12, 1, true, 0, Math.PI), canopyMat, g, 0, .62, -.18);
  shell.rotation.x = -Math.PI / 2;
  for (let i = 0; i < 4; i++) {
    const hoop = M(new THREE.TorusGeometry(.57, .022, 5, 14, Math.PI), MAT.woodDark, g, 0, .62, -.68 + i * .34, false);
  }
  for (let i = 0; i < 5; i++) {
    const a = (i / 4) * Math.PI;
    const slat = M(new THREE.CylinderGeometry(.018, .018, 1.18, 5), MAT.woodDark, g, Math.cos(a) * .57, .62 + Math.sin(a) * .57, -.18, false);
    slat.rotation.x = Math.PI / 2;
  }
  // passenger under canopy
  let passenger = null;
  if (withPassenger) {
    passenger = seatedFigureSimple(g, robe, 0xd9bd7a);
    passenger.position.set(0, .52, -.15);
  } else {
    // cargo baskets + crates
    for (let i = 0; i < 3; i++)
      M(new THREE.CylinderGeometry(.2, .15, .22, 8), std(0xc9a06b, { rough: .9 }), g, rr(-.15, .15), .66, -.45 + i * .3, false);
    M(new THREE.BoxGeometry(.4, .3, .4), MAT.woodMid, g, .1, .68, .45, false);
  }
  // rower at stern with animated oar
  const rower = seatedFigureSimple(g, 0x8a4a3a, 0x3a3a3a);
  rower.position.set(0, .5, -1.05); rower.rotation.y = Math.PI; // faces stern, sculls backwards-facing like real sampan? faces aft
  const oarPivot = new THREE.Group(); oarPivot.position.set(.32, .85, -1.0); g.add(oarPivot);
  const oar = M(new THREE.CylinderGeometry(.025, .035, 1.9, 6), MAT.woodDark, oarPivot, .18, -.5, -.45, false);
  oar.rotation.set(.7, 0, .5);
  const blade = M(new THREE.BoxGeometry(.16, .5, .04), MAT.woodMid, oarPivot, .42, -.95, -.95, false);
  blade.rotation.set(.7, 0, .5);
  // rower arms reaching to oar (simple cylinders, sway with oar)
  const armPivot = new THREE.Group(); armPivot.position.set(.12, .82, -1.02); g.add(armPivot);
  const rArm = M(new THREE.CylinderGeometry(.04, .055, .5, 6), std(0x8a4a3a, { rough: .8 }), armPivot, .12, -.08, -.18, false);
  rArm.rotation.set(.9, 0, -.7);
  // stern lantern on pole
  const pole = M(new THREE.CylinderGeometry(.02, .025, .85, 6), MAT.woodDark, g, -.3, .95, -1.35, false);
  pole.rotation.x = .25;
  const lanternMat = std(0xd94f3d, { emissive: 0xff7a4e, ei: .8, rough: .5 });
  const lg = new THREE.Group(); lg.position.set(-.3, 1.5, -1.55); g.add(lg);
  const lb = M(new THREE.SphereGeometry(.14, 10, 8), lanternMat, lg, 0, 0, 0, false);
  lb.scale.set(1, .82, 1);
  M(new THREE.CylinderGeometry(.05, .05, .05, 6), MAT.gold, lg, 0, .12, 0, false);
  const glow = glowSprite(lg, 0, 0, 0, 1.1, 0xff8a5e, .55);
  g.userData.lantern = { mats: [lanternMat], glows: [glow], group: lg };
  // bow flag
  const flagPivot = new THREE.Group(); flagPivot.position.set(0, 1.0, 1.55); g.add(flagPivot);
  M(new THREE.CylinderGeometry(.015, .015, .55, 5), MAT.woodDark, flagPivot, 0, -.1, 0, false);
  const flagShape = new THREE.Shape(); flagShape.moveTo(0, 0); flagShape.lineTo(.42, -.09); flagShape.lineTo(0, -.2); flagShape.closePath();
  const flag = M(new THREE.ShapeGeometry(flagShape), std(0xd94f3d, { side: THREE.DoubleSide, rough: .7 }), flagPivot, 0, .18, 0, false);
  // foam wake ellipse
  const wake = M(new THREE.CircleGeometry(.55, 14), new THREE.MeshBasicMaterial({ color: 0xeafcff, transparent: true, opacity: .3, depthWrite: false }), g, 0, .04, -1.3, false);
  wake.rotation.x = -Math.PI / 2; wake.scale.set(1, 1.8, 1); wake.castShadow = false; wake.receiveShadow = false;

  g.scale.setScalar(scale);
  g.userData.parts = { oarPivot, armPivot, flagPivot, lg, wake, rower };
  return g;
}

export function buildBoatsAndKoi(scene, R) {
  const group = new THREE.Group(); scene.add(group);
  const refs = {};

  // lily pads + lotus
  const lilies = [];
  const lilySpots = [[10.2, -2.6], [12.8, 2.2], [11.2, 3.4], [-11.2, 1.8], [-8.5, 5.2], [4.5, 6.4], [-3.5, -7.6], [13.2, -.8]];
  for (const [lx, lz] of lilySpots) {
    const pad = new THREE.Group(); pad.position.set(lx + rr(-.3, .3), WATER_Y + .03, lz + rr(-.3, .3)); group.add(pad);
    const disc = M(new THREE.CylinderGeometry(rr(.38, .55), rr(.42, .58), .035, 12, 1, false, .4, Math.PI * 1.78), std(0x4c8a4a, { rough: .6, side: THREE.DoubleSide }), pad, 0, 0, 0, false);
    disc.rotation.y = rr(0, 3);
    if (rand() < .65) {
      const lotus = new THREE.Group(); lotus.position.set(rr(-.15, .15), .06, rr(-.15, .15)); pad.add(lotus);
      M(new THREE.SphereGeometry(.07, 8, 6), std(0xf2d492, { rough: .5 }), lotus, 0, .04, 0, false);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const petal = M(new THREE.SphereGeometry(.11, 7, 5), std(0xf2a0bc, { rough: .55 }), lotus, Math.cos(a) * .12, .02, Math.sin(a) * .12, false);
        petal.scale.set(1, .55, .6); petal.rotation.set(Math.sin(a) * -.5, -a, Math.cos(a) * .5);
      }
    }
    lilies.push({ pad, phase: rr(0, 6), y: WATER_Y + .03 });
  }
  R.updaters.push((t) => lilies.forEach(({ pad, phase, y }) => {
    pad.position.y = y + Math.sin(t * 1.4 + phase) * .02;
    pad.rotation.x = Math.sin(t * .9 + phase) * .03; pad.rotation.z = Math.cos(t * 1.1 + phase) * .03;
  }));

  // floating lanterns drifting on canal
  const floaters = [];
  for (let i = 0; i < 6; i++) {
    const g = new THREE.Group(); group.add(g);
    const mat = std(0xffc98a, { emissive: 0xff9a3c, ei: .7, transparent: true, opacity: .92, rough: .5 });
    M(new THREE.BoxGeometry(.3, .22, .3), mat, g, 0, .12, 0, false);
    M(new THREE.BoxGeometry(.36, .04, .36), MAT.woodDark, g, 0, .03, 0, false);
    M(new THREE.BoxGeometry(.36, .03, .36), MAT.vermilionDark, g, 0, .25, 0, false);
    const glow = glowSprite(g, 0, .15, 0, .9, 0xffb45e, .5);
    floaters.push({ g, t: (i / 6 + rr(0, .02)) % 1, speed: .006, mat, glow });
  }
  R.updaters.push((t, dt) => {
    for (const f of floaters) {
      f.t = ((f.t + dt * f.speed) % 1 + 1) % 1;
      const p = canalCurve.getPointAt(f.t);
      const tan = canalCurve.getTangentAt(f.t);
      const off = Math.sin(t * .4 + f.t * 40) * .7;
      f.g.position.set(p.x - tan.z * off, WATER_Y + Math.sin(t * 2 + f.t * 30) * .025, p.z + tan.x * off);
      f.g.rotation.y = Math.atan2(tan.x, tan.z);
      f.g.rotation.z = Math.sin(t * 1.6 + f.t * 20) * .05;
      f.mat.emissiveIntensity = .5 + (R.lanternGlow ?? .8) * .8;
      f.glow.material.opacity = f.glow.userData.baseOpacity * (R.lanternGlow ?? .8);
    }
  });

  // koi
  const kois = [];
  const koiCols = [[0xf28c3c, 0xffffff], [0xffffff, 0xf28c3c], [0xe85e3c, 0xf7d492], [0xf7d492, 0xe85e3c], [0xf28c3c, 0xe85e3c]];
  for (let i = 0; i < 15; i++) {
    const [c1, c2] = pick(koiCols);
    const k = makeKoi(c1, c2);
    group.add(k);
    kois.push({
      g: k, t: rand(), dir: rand() < .75 ? 1 : -1,
      speed: rr(.008, .016), off: rr(-1.1, 1.1), phase: rr(0, 6.3),
      tail: k.userData.tailPivot,
      pondBias: i < 8,
    });
  }
  refs.kois = kois;
  R.updaters.push((t, dt) => {
    const boost = 1 + (R.koiBoost || 0) * 2.2;
    for (const k of kois) {
      k.t = ((k.t + dt * k.speed * k.dir * boost) % 1 + 1) % 1;
      let tt = k.t;
      // pond fish linger near east pond: warp param toward pond region
      const p = canalCurve.getPointAt(tt);
      const tan = canalCurve.getTangentAt(tt);
      const tangentDir = V3(tan.x * k.dir, 0, tan.z * k.dir);
      const off = k.off + Math.sin(t * .35 + k.phase) * .35 * (1 + (R.koiBoost || 0));
      const target = V3(p.x - tan.z * off, WATER_Y - .06 + Math.sin(t * 1.8 + k.phase) * .03, p.z + tan.x * off);
      k.g.position.lerp(target, Math.min(1, dt * 6));
      const ahead = target.clone().add(tangentDir);
      k.g.lookAt(ahead.x, k.g.position.y, ahead.z);
      k.tail.rotation.y = Math.sin(t * 9 * boost + k.phase) * .55;
      k.g.rotation.z = Math.sin(t * 9 * boost + k.phase) * .06;
    }
    R.koiBoost = Math.max(0, (R.koiBoost || 0) - dt * .3);
  });

  // turtle on a log in the east pond
  const logG = new THREE.Group(); logG.position.set(10.6, WATER_Y - .05, -3.1); logG.rotation.y = .8; group.add(logG);
  const log = M(new THREE.CylinderGeometry(.16, .19, 1.7, 8), MAT.woodDark, logG, 0, .08, 0);
  log.rotation.z = Math.PI / 2;
  const turtle = new THREE.Group(); turtle.position.set(-.2, .28, 0); logG.add(turtle);
  const shell = M(new THREE.SphereGeometry(.26, 10, 8), std(0x5d7a44, { rough: .6, flat: true }), turtle, 0, .05, 0, false);
  shell.scale.set(1, .55, 1.25);
  const shellTop = M(new THREE.SphereGeometry(.17, 8, 6), std(0x8a6a3e, { rough: .6 }), turtle, 0, .12, 0, false);
  shellTop.scale.set(1, .5, 1.3);
  const tHead = new THREE.Group(); tHead.position.set(0, .1, .3); turtle.add(tHead);
  M(new THREE.SphereGeometry(.09, 8, 6), std(0x7a9a58, { rough: .7 }), tHead, 0, 0, .06, false);
  for (const s of [-1, 1]) M(new THREE.SphereGeometry(.07, 6, 5), std(0x7a9a58, { rough: .7 }), turtle, s * .22, -.02, .18, false);
  R.updaters.push((t) => {
    const cycle = (Math.sin(t * .35) + 1) / 2; // slow in/out
    tHead.position.z = .3 + cycle * .12;
    tHead.rotation.x = cycle * .25 - .1;
    turtle.rotation.y = Math.sin(t * .12) * .3;
  });

  // ---------- boats ----------
  const boat1 = makeBoat(R, { scale: 1, canopyColor: 0xc9a06b, robe: 0x2f6f6a, label: 'the water taxi sampan' });
  group.add(boat1);
  const boat2 = makeBoat(R, { scale: .78, canopyColor: 0x7fae8a, robe: 0xb23a2a, withPassenger: false, label: 'the market boat' });
  group.add(boat2);
  refs.boats = [
    { g: boat1, t: .08, dir: 1, speed: .021 },
    { g: boat2, t: .55, dir: -1, speed: .016 },
  ];
  R.updaters.push((t, dt) => {
    for (const b of refs.boats) {
      const boost = 1 + (R.boatBoost || 0) * 1.6;
      b.t = ((b.t + dt * b.speed * b.dir * boost) % 1 + 1) % 1;
      const p = canalCurve.getPointAt(b.t);
      const tan = canalCurve.getTangentAt(b.t);
      const travel = V3(tan.x * b.dir, 0, tan.z * b.dir);
      const bobY = Math.sin(t * 1.7 + b.t * 40) * .035;
      b.g.position.set(p.x, WATER_Y - .18 + bobY, p.z);
      const ahead = p.clone().add(travel).setY(b.g.position.y);
      b.g.lookAt(ahead.x, ahead.y, ahead.z);
      b.g.rotation.z += Math.sin(t * 1.3 + b.t * 31) * .045;
      b.g.rotation.x += Math.sin(t * 1.9 + b.t * 47) * .02;
      const parts = b.g.userData.parts;
      const row = Math.sin(t * 2.4 + b.t * 60);
      parts.oarPivot.rotation.x = row * .3;
      parts.oarPivot.rotation.z = Math.cos(t * 2.4 + b.t * 60) * .16;
      parts.armPivot.rotation.x = row * .22;
      parts.lg.rotation.x = Math.sin(t * 1.8 + 2) * .16;
      parts.lg.rotation.z = Math.cos(t * 1.5) * .12;
      parts.flagPivot.rotation.y = Math.sin(t * 6 + b.t * 80) * .35;
      parts.wake.material.opacity = .22 + Math.sin(t * 3 + b.t * 50) * .08 + (R.boatBoost || 0) * .25;
      parts.wake.scale.set(1 + (R.boatBoost || 0) * .6, 1.8 + (R.boatBoost || 0), 1);
      const L = b.g.userData.lantern;
      const glowAmt = R.lanternGlow ?? .8;
      L.mats[0].emissiveIntensity = .35 + glowAmt * .9;
      L.glows[0].material.opacity = L.glows[0].userData.baseOpacity * glowAmt;
    }
    R.boatBoost = Math.max(0, (R.boatBoost || 0) - dt * .3);
  });

  // a parked tiny boat by the west bank
  const parked = makeBoat(R, { scale: .62, canopyColor: 0xa67c44, withPassenger: false, label: 'old fishing boat' });
  parked.position.set(-12.6, WATER_Y - .14, 1.2); parked.rotation.y = 2.4;
  group.add(parked);
  R.updaters.push((t) => { parked.position.y = WATER_Y - .14 + Math.sin(t * 1.2) * .02; parked.rotation.z = Math.sin(t * .9 + 2) * .03; });

  return refs;
}
