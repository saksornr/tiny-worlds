import * as THREE from 'three';
import { M, std, MAT, rr, pick, V3, GROUND_Y, ISLAND_Y, WATER_Y, canalCurve } from './util.js';
import { makePerson, makeSeatedPerson, makeUmbrella } from './figures.js';

const ROBES = [0x7a4a8f, 0x2f6f6a, 0xb23a2a, 0x3a5a8f, 0xc9a227, 0x5d8a44, 0xe07a8f, 0x8a5a7a, 0x35586c, 0xa85a2c];
const PHRASES = {
  walker: ['“Morning! The canal boats are early today.”', '“I walked the whole loop before breakfast.”', '“Mind the moon bridge — it creaks politely.”'],
  fisher: ['“Shh… the big koi is thinking.”', '“Three bites today. The fish are winning.”'],
  taiChi: ['“Breathe in… the island smells of pine.”', '“Tai chi at dawn keeps the spirit round.”'],
  tea: ['“Tea tastes better under the pavilion roof.”', '“One more cup, then the market.”'],
  vendor: ['“Oranges! Fresh this morning — from the boat!”', '“Try a persimmon, traveller.”'],
  customer: ['“Two jin of plums, please — and gossip.”'],
  monk: ['“Peace, peace.” · the monk sweeps on, unbothered.'],
  child: ['“Catch me if you can!”'],
  umbrella: ['“Rain-watching is a hobby too.”'],
  porter: ['“Careful — the baskets are heavier than they look.”'],
  bride: ['“We crossed the moon bridge at sunrise.”'],
};

export function tagInteractive(g, label, phrase) {
  g.userData.action = 'person';
  g.userData.label = label;
  g.userData.phrase = phrase;
  g.userData.waveUntil = 0;
}

export function buildPeople(scene, R, refs) {
  const group = new THREE.Group(); scene.add(group);
  const walkers = [];

  function addWalker(person, curve, { speed = .02, t = rr(0, 1), pingpong = false, armAmp = 1, bobAmp = 1, label, phrase } = {}) {
    tagInteractive(person, label || 'A villager', phrase || pick(PHRASES.walker));
    group.add(person);
    walkers.push({ person, curve, speed, t, dir: Math.random() < .5 ? 1 : -1, pingpong, armAmp, bobAmp, phase: rr(0, 6.3) });
    return person;
  }

  // outer-loop strollers
  for (let i = 0; i < 5; i++) {
    const p = makePerson(null, { robe: pick(ROBES), hat: pick(['bun', 'cone', 'cap', 'bun', 'cone']), scale: rr(.92, 1.05) });
    addWalker(p, refs.outerLoop, { speed: rr(.016, .024), t: i / 5 + rr(0, .04), label: pick(['A morning stroller', 'A villager on her rounds', 'Uncle Chen, out for air']) });
  }
  // inner island loop walkers
  for (let i = 0; i < 3; i++) {
    const p = makePerson(null, { robe: pick(ROBES), hat: pick(['bun', 'cap', 'cone']) });
    addWalker(p, refs.innerLoop, { speed: rr(.015, .02), t: i / 3 + .1, label: 'An island neighbour' });
  }
  // monk: slow outer loop with staff
  const monk = makePerson(null, { robe: 0x9a7a4a, hat: 'monk', scale: .98 });
  {
    const staff = M(new THREE.CylinderGeometry(.02, .025, 1.5, 6), MAT.woodDark, monk, .3, .55, .12, false);
    staff.rotation.x = .25;
    const parts = monk.userData.parts;
    parts.armR.rotation.x = -.7;
  }
  addWalker(monk, refs.outerLoop, { speed: .011, t: .42, armAmp: .25, label: 'The temple monk', phrase: pick(PHRASES.monk) });
  // child running around peach tree (small loop)
  const childLoop = new THREE.CatmullRomCurve3(
    [[-6.2, .4], [-4.6, 1.6], [-5.2, 3], [-7.2, 2.4], [-7.8, .8]].map(([x, z]) => V3(x, ISLAND_Y, z)), true, 'catmullrom', .7);
  const child = makePerson(null, { robe: 0xe86a5e, hat: 'bun', scale: .62 });
  addWalker(child, childLoop, { speed: .075, armAmp: 1.5, bobAmp: 1.7, label: 'Little Mei, chasing butterflies', phrase: pick(PHRASES.child) });
  // umbrella lady on outer loop
  const umbLady = makePerson(null, { robe: 0xe07a8f, hat: 'bun' });
  {
    const umb = makeUmbrella(umbLady, .32, 1.55, .08, 0xe88ca0);
    umb.rotation.z = -.12;
    umbLady.userData.parts.armR.rotation.x = -2.4; // raised holding umbrella shaft
  }
  addWalker(umbLady, refs.outerLoop, { speed: .018, t: .78, armAmp: .35, label: 'The umbrella lady', phrase: pick(PHRASES.umbrella) });
  // porter with shoulder pole + baskets on outer loop
  const porter = makePerson(null, { robe: 0x6b7a4a, hat: 'cone', scale: 1.02 });
  const baskets = [];
  {
    const pole = M(new THREE.CylinderGeometry(.022, .022, 1.5, 6), MAT.woodDark, porter, 0, 1.0, -.05, false);
    pole.rotation.z = Math.PI / 2;
    for (const s of [-1, 1]) {
      const bg = new THREE.Group(); bg.position.set(s * .7, 1.0, -.05); porter.add(bg);
      M(new THREE.CylinderGeometry(.02, .02, .3, 5), MAT.woodDark, bg, 0, -.15, 0, false);
      M(new THREE.CylinderGeometry(.2, .13, .24, 9), std(0xc9a06b, { rough: .95 }), bg, 0, -.42, 0);
      M(new THREE.SphereGeometry(.13, 7, 5), std(0x9cc46e, { rough: .8 }), bg, 0, -.28, 0, false);
      baskets.push(bg);
    }
  }
  addWalker(porter, refs.outerLoop, { speed: .019, t: .63, armAmp: .9, label: 'The porter', phrase: pick(PHRASES.porter) });
  // bridge crossers (pingpong over south moon bridge)
  const bridgePath = new THREE.CatmullRomCurve3([
    V3(.2, ISLAND_Y, 3.4), V3(.2, 2.2, 5.2), V3(.2, 3.35, 7.1), V3(.2, 2.2, 9.0), V3(.4, GROUND_Y, 10.4),
  ]);
  for (let i = 0; i < 2; i++) {
    const p = makePerson(null, { robe: pick(ROBES), hat: pick(['bun', 'cone']) });
    addWalker(p, bridgePath, { speed: .045, t: .2 + i * .45, pingpong: true, label: i ? 'Crossing to the market' : 'Crossing home for lunch' });
  }

  // ---- stationary cast ----
  const statics = [];
  function addStatic(person, x, y, z, ry, { label, phrase, kind }) {
    person.position.set(x, y, z); person.rotation.y = ry;
    tagInteractive(person, label, phrase);
    group.add(person);
    statics.push({ person, kind, phase: rr(0, 6.3) });
    return person;
  }
  // tai chi group on central plaza
  const taiChiSpots = [[-.5, 2.8], [.8, 3.4], [-.2, 4.0], [-1.4, 3.4]];
  taiChiSpots.forEach(([x, z], i) => {
    const p = makePerson(null, { robe: i % 2 ? 0xf3e6cb : 0xe8e0d0, trim: 0xb23a2a, hat: 'bun', scale: .97 });
    addStatic(p, x, ISLAND_Y, z, Math.PI + rr(-.3, .3), { label: 'Tai chi practice', phrase: pick(PHRASES.taiChi), kind: 'taiChi' });
  });
  // fisherman on east pond inner bank
  const fisher = makeSeatedPerson(null, { robe: 0x2f6f6a, hat: 'cone' });
  addStatic(fisher, 8.1, ISLAND_Y + .12, -1.6, 2.2, { label: 'Old fisher Tao', phrase: pick(PHRASES.fisher), kind: 'fisher' });
  {
    const rock = M(new THREE.IcosahedronGeometry(.5, 0), MAT.stone, group, 8.1, ISLAND_Y + .02, -1.6);
    rock.scale.set(1.1, .5, 1);
    const rodPivot = new THREE.Group(); rodPivot.position.set(.12, .72, .3); fisher.add(rodPivot);
    const rod = M(new THREE.CylinderGeometry(.012, .02, 2.6, 5), MAT.woodDark, rodPivot, 0, 0, 1.1, false);
    rod.rotation.x = Math.PI / 2 - .28;
    const linePts = [V3(.12, .95, 1.55), V3(.2, .8, 2.6), V3(.25, .45, 3.3)];
    const lineCurve = new THREE.CatmullRomCurve3(linePts);
    const line = M(new THREE.TubeGeometry(lineCurve, 10, .006, 4), std(0xf7f2e6, { rough: .5 }), fisher, 0, 0, 0, false);
    line.castShadow = false;
    const bobber = M(new THREE.SphereGeometry(.05, 7, 6), std(0xd94f3d, { rough: .4 }), fisher, .25, .42, 3.3, false);
    fisher.userData.rodPivot = rodPivot; fisher.userData.bobber = bobber;
  }
  // tea drinkers in gazebo (gazebo at 10.4,-7.6 rot -.5; place local-ish world coords approx)
  const tea1 = makeSeatedPerson(null, { robe: 0x7a4a8f, hat: 'bun', scale: .95 });
  addStatic(tea1, 10.0, GROUND_Y + .52, -7.1, 2.6, { label: 'Tea under the pavilion', phrase: pick(PHRASES.tea), kind: 'tea' });
  const tea2 = makeSeatedPerson(null, { robe: 0x35586c, hat: 'cap', scale: .95 });
  addStatic(tea2, 11.1, GROUND_Y + .52, -8.3, -0.6, { label: 'Tea under the pavilion', phrase: pick(PHRASES.tea), kind: 'tea' });
  // vendor + customer at market stall (10.2, 8.6)
  const vendor = makePerson(null, { robe: 0xa85a2c, hat: 'bun' });
  addStatic(vendor, 10.55, GROUND_Y, 8.95, 2.8, { label: 'Market vendor Auntie Wu', phrase: pick(PHRASES.vendor), kind: 'vendor' });
  const customer = makePerson(null, { robe: 0x3a5a8f, hat: 'cone' });
  addStatic(customer, 9.7, GROUND_Y, 8.15, .8, { label: 'A customer', phrase: pick(PHRASES.customer), kind: 'vendor' });
  // couple on south bridge (standing near rail, arm-in-arm lean)
  const bride = makePerson(null, { robe: 0xe85e7a, hat: 'bun', scale: .95 });
  addStatic(bride, -.35, 3.05, 7.0, Math.PI / 2 + .4, { label: 'Bridge newlyweds', phrase: pick(PHRASES.bride), kind: 'gaze' });
  const groom = makePerson(null, { robe: 0x35586c, hat: 'cap', scale: 1.0 });
  addStatic(groom, .55, 3.1, 7.25, Math.PI / 2 + .2, { label: 'Bridge newlyweds', phrase: pick(PHRASES.bride), kind: 'gaze' });
  // grandmother sweeping zen garden edge
  const sweeper = makePerson(null, { robe: 0x8a7a5c, hat: 'bun', scale: .94 });
  addStatic(sweeper, 6.75, ISLAND_Y, 2.6, -1.45, { label: 'Grandma sweeping the sand', phrase: '“A raked garden, a quiet mind.”', kind: 'sweep' });
  {
    const broom = new THREE.Group(); broom.position.set(.18, .75, .28); sweeper.add(broom);
    const handle = M(new THREE.CylinderGeometry(.018, .018, 1.1, 5), MAT.woodDark, broom, 0, -.2, .15, false);
    handle.rotation.x = .5;
    const head = M(new THREE.ConeGeometry(.11, .3, 7), std(0xc9a06b, { rough: 1 }), broom, 0, -.62, .42, false);
    head.rotation.x = Math.PI + .5;
    sweeper.userData.broom = broom;
  }
  // child feeding ducks? second seated child by south pond bank
  const kidFish = makeSeatedPerson(null, { robe: 0xe8a33d, hat: 'bun', scale: .7 });
  addStatic(kidFish, -4.8, ISLAND_Y - .08, 4.95, .25, { label: 'A child watching the koi', phrase: '“The orange one is the king!”', kind: 'watch' });

  // ---- animation for people ----
  R.updaters.push((t, dt) => {
    const now = t;
    for (const w of walkers) {
      w.t += dt * w.speed * w.dir * (w.person.userData.waveUntil > now ? .15 : 1);
      if (w.pingpong) {
        if (w.t > 1) { w.t = 1; w.dir = -1; } if (w.t < 0) { w.t = 0; w.dir = 1; }
      } else {
        w.t = ((w.t % 1) + 1) % 1;
      }
      const p = w.curve.getPointAt(THREE.MathUtils.clamp(w.t, 0, 1));
      const tan = w.curve.getTangentAt(THREE.MathUtils.clamp(w.t, 0, 1));
      const stepPhase = t * (5.5 * w.speed * 60 * .16 + 2) + w.phase;
      w.person.position.set(p.x, p.y + Math.abs(Math.sin(stepPhase * 2)) * .045 * w.bobAmp, p.z);
      const target = V3(p.x + tan.x * w.dir, p.y, p.z + tan.z * w.dir);
      w.person.lookAt(target.x, w.person.position.y, target.z);
      const parts = w.person.userData.parts;
      const swing = Math.sin(stepPhase * 2) * .55 * w.armAmp;
      const waving = w.person.userData.waveUntil > now;
      if (waving) {
        parts.armR.rotation.x = -2.6 + Math.sin(t * 9) * .4;
        parts.armR.rotation.z = .5;
        parts.headG.rotation.x = Math.sin(t * 3) * .12;
      } else {
        parts.armR.rotation.x = w.person === umbLady ? -2.4 + Math.sin(stepPhase * 2) * .12 : swing;
        parts.armR.rotation.z = .18;
        parts.armL.rotation.x = -swing;
        parts.headG.rotation.x = 0;
      }
      parts.shoeL.position.z = .05 + Math.sin(stepPhase * 2) * .09 * w.armAmp;
      parts.shoeR.position.z = .05 - Math.sin(stepPhase * 2) * .09 * w.armAmp;
      parts.shoeL.position.y = .03 + Math.max(0, Math.sin(stepPhase * 2)) * .05 * w.armAmp;
      parts.shoeR.position.y = .03 + Math.max(0, -Math.sin(stepPhase * 2)) * .05 * w.armAmp;
      w.person.rotation.z = Math.sin(stepPhase * 2) * .03 * w.bobAmp;
    }
    // porter baskets counter-sway
    porter.rotation.z = Math.sin(t * 3.4) * .02;
    baskets.forEach((b, i) => { b.rotation.z = Math.sin(t * 3.4 + i * Math.PI) * .22; b.rotation.x = Math.cos(t * 3.4 + i * Math.PI) * .12; });

    for (const s of statics) {
      const parts = s.person.userData.parts;
      const waving = s.person.userData.waveUntil > now;
      if (s.kind === 'taiChi') {
        const ph = t * .55 + s.phase;
        parts.armL.rotation.x = -1.1 + Math.sin(ph) * .75;
        parts.armR.rotation.x = -1.1 + Math.sin(ph + Math.PI) * .75;
        parts.armL.rotation.z = .3 + Math.cos(ph) * .3;
        parts.armR.rotation.z = -.3 - Math.cos(ph + Math.PI) * .3;
        s.person.position.y = ISLAND_Y + Math.sin(ph * 2) * .03 - .02;
        s.person.rotation.y += Math.sin(ph) * .0006;
        parts.headG.rotation.y = Math.sin(ph * .5) * .3;
      } else if (s.kind === 'fisher') {
        const lift = (Math.sin(t * .45) + 1) / 2;
        if (s.person.userData.rodPivot) s.person.userData.rodPivot.rotation.x = -lift * .14;
        if (s.person.userData.bobber) s.person.userData.bobber.position.y = .42 + Math.sin(t * 2.2) * .035;
        parts.armR.rotation.x = -.55 - lift * .3;
        parts.headG.rotation.x = .18 + Math.sin(t * .8) * .05;
      } else if (s.kind === 'tea') {
        const sip = Math.max(0, Math.sin(t * .4 + s.phase * 2));
        parts.armR.rotation.x = -.4 - sip * .85;
        parts.armL.rotation.x = -.25;
        parts.headG.rotation.x = -sip * .18 + (waving ? Math.sin(t * 3) * .1 : 0);
      } else if (s.kind === 'vendor') {
        parts.armR.rotation.x = -1.2 + Math.sin(t * 2.2 + s.phase) * .5;
        parts.armR.rotation.z = -.4 + Math.cos(t * 2.2 + s.phase) * .25;
        parts.headG.rotation.y = Math.sin(t * .7 + s.phase) * .35;
      } else if (s.kind === 'sweep') {
        const sw = Math.sin(t * 1.6);
        s.person.rotation.y = -1.45 + sw * .22;
        parts.armR.rotation.x = -.75 + sw * .3;
        parts.armL.rotation.x = -.6 + sw * .25;
        if (s.person.userData.broom) s.person.userData.broom.rotation.y = sw * .3;
      } else if (s.kind === 'gaze') {
        parts.armL.rotation.x = -.35; parts.armR.rotation.x = -.35;
        parts.headG.rotation.y = Math.sin(t * .5 + s.phase) * .25;
        s.person.position.y += Math.sin(t * 1.1 + s.phase) * .0004;
      } else if (s.kind === 'watch') {
        parts.armR.rotation.x = -1.4 + Math.sin(t * 2.6) * .3; // pointing at koi
        parts.headG.rotation.x = .3;
      }
      if (waving && s.kind !== 'tea') {
        parts.armR.rotation.x = -2.5 + Math.sin(t * 9) * .45;
        parts.armR.rotation.z = .45;
        parts.headG.rotation.x = Math.sin(t * 3) * .1;
      }
    }
  });

  // ---- animals ----
  // crane standing in east pond shallows
  const crane = new THREE.Group(); crane.position.set(9.6, WATER_Y - .05, 2.4); crane.rotation.y = -2.2; group.add(crane);
  crane.userData = { action: 'landmark', label: '🕊 The pond crane' };
  {
    const white = std(0xf7f2e6, { rough: .7 });
    for (const s of [-1, 1]) {
      M(new THREE.CylinderGeometry(.016, .02, .62, 5), std(0x5d4a3a, { rough: .8 }), crane, s * .07, .3, 0, false);
    }
    const body = M(new THREE.SphereGeometry(.3, 10, 8), white, crane, 0, .68, 0);
    body.scale.set(.8, .75, 1.25);
    const wing = M(new THREE.SphereGeometry(.24, 8, 6), std(0xe8e0cc, { rough: .8 }), crane, .1, .74, -.08, false);
    wing.scale.set(.7, .5, 1.2);
    const neckPts = [V3(0, .8, .3), V3(0, 1.05, .48), V3(0, 1.28, .42), V3(0, 1.38, .55)];
    M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(neckPts), 12, .045, 6), white, crane);
    const headG = new THREE.Group(); headG.position.set(0, 1.38, .55); crane.add(headG);
    M(new THREE.SphereGeometry(.11, 9, 7), white, headG, 0, .02, .02, false);
    const beak = M(new THREE.ConeGeometry(.035, .3, 6), std(0xe88a2e, { rough: .5 }), headG, 0, 0, .2, false);
    beak.rotation.x = Math.PI / 2;
    M(new THREE.SphereGeometry(.05, 6, 5), std(0xd94f3d, { rough: .5 }), headG, 0, .13, -.02, false); // red crown
    crane.userData.headG = headG;
  }
  R.updaters.push((t) => {
    const dip = Math.max(0, Math.sin(t * .4));
    crane.userData.headG.rotation.x = dip * .65;
    crane.userData.headG.position.y = 1.38 - dip * .18;
    crane.rotation.y = -2.2 + Math.sin(t * .13) * .25;
  });
  // rabbit hopping near bamboo
  const rabbit = new THREE.Group(); group.add(rabbit);
  {
    const white = std(0xf7f2e6, { rough: .9 });
    const body = M(new THREE.SphereGeometry(.16, 9, 7), white, rabbit, 0, .18, 0, false);
    body.scale.set(1, .85, 1.25);
    M(new THREE.SphereGeometry(.11, 8, 6), white, rabbit, 0, .3, .16, false);
    for (const s of [-1, 1]) {
      const ear = M(new THREE.SphereGeometry(.05, 6, 5), white, rabbit, s * .055, .46, .14, false);
      ear.scale.set(.7, 2.1, .4); ear.rotation.z = s * -.15;
      M(new THREE.SphereGeometry(.035, 5, 4), std(0xf2b8c6, { rough: .7 }), rabbit, s * .055, .47, .17, false).scale.set(.5, 1.6, .3);
      M(new THREE.SphereGeometry(.02, 5, 4), std(0xe8a0b4, { rough: .6 }), rabbit, 0, .28, .26, false);
    }
    M(new THREE.SphereGeometry(.055, 6, 5), white, rabbit, 0, .2, -.2, false);
  }
  R.updaters.push((t) => {
    const a = t * .25;
    const cx = -12.4, cz = -7.6;
    rabbit.position.set(cx + Math.cos(a) * 1.3, GROUND_Y + Math.abs(Math.sin(t * 5)) * .16, cz + Math.sin(a) * 1.1);
    rabbit.rotation.y = -a + Math.PI / 2 + Math.PI;
    rabbit.rotation.x = -Math.abs(Math.sin(t * 5)) * .18;
  });
  // tiny deer grazing by east trees
  const deer = new THREE.Group(); deer.position.set(14.2, GROUND_Y, 5.9); deer.rotation.y = -1.1; group.add(deer);
  let deerHead;
  {
    const brown = std(0xa87a4e, { rough: .9 });
    const body = M(new THREE.SphereGeometry(.3, 10, 8), brown, deer, 0, .55, 0);
    body.scale.set(.75, .8, 1.3);
    for (const [lx, lz] of [[-.13, .22], [.13, .22], [-.13, -.24], [.13, -.24]])
      M(new THREE.CylinderGeometry(.035, .028, .55, 6), brown, deer, lx, .27, lz, false);
    M(new THREE.SphereGeometry(.09, 7, 6), std(0xf7f2e6, { rough: .9 }), deer, 0, .62, -.38, false);
    const neck = new THREE.Group(); neck.position.set(0, .72, .3); deer.add(neck);
    const nk = M(new THREE.CylinderGeometry(.07, .1, .42, 7), brown, neck, 0, .16, .08, false);
    nk.rotation.x = -.6;
    const hd = new THREE.Group(); hd.position.set(0, .34, .2); neck.add(hd);
    M(new THREE.SphereGeometry(.13, 9, 7), brown, hd, 0, .02, .03, false).scale.set(.85, .9, 1.25);
    M(new THREE.SphereGeometry(.05, 6, 5), std(0x3a2c20, { rough: .6 }), hd, 0, 0, .19, false);
    for (const s of [-1, 1]) {
      const ear = M(new THREE.SphereGeometry(.06, 6, 5), brown, hd, s * .12, .1, -.02, false);
      ear.scale.set(1.3, .6, .7); ear.rotation.z = s * .5;
      const ant = M(new THREE.CylinderGeometry(.014, .02, .3, 5), std(0x8a6a44, { rough: .9 }), hd, s * .07, .24, -.03, false);
      ant.rotation.set(-.3, 0, s * -.35);
    }
    deerHead = neck;
  }
  R.updaters.push((t) => {
    const graze = (Math.sin(t * .3 + 1) + 1) / 2;
    deerHead.rotation.x = graze * .85;
    deer.rotation.y = -1.1 + Math.sin(t * .07) * .3;
  });

  return { walkers, statics };
}
