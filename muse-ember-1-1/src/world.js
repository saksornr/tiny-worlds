import * as THREE from 'three';
import {
  M, std, MAT, rr, pick, V3, rand,
  GROUND_Y, ISLAND_Y, WATER_Y, canalCurve, canalWidthAt,
  woodTex, darkWoodTex, grassTex, sandTex, waterfallTex, rippleTex, plaqueTexture,
  rockGeo, makeRock, hipRoof, curvedRoof, gableRoof, ribbonMesh,
  makeStoneLantern, makePaperLantern, glowSprite,
  makePine, makeGardenTree, makeWillow, makeBamboo, makeShrub, branchBetween, tubeAlong,
} from './util.js';

function sway(R, obj, amp = .03, speed = 1) {
  R.sway.push({ obj, amp, speed, phase: rr(0, 6.3), bx: obj.rotation.x, bz: obj.rotation.z });
}
function plaque(parent, text, w, x, y, z, ry = 0, bg) {
  const p = M(new THREE.BoxGeometry(w, w * .38, .07),
    std(0xffffff, { map: plaqueTexture(text, bg), rough: .6 }), parent, x, y, z, false);
  p.rotation.y = ry;
  return p;
}
function window_(parent, x, y, z, w, h, ry = 0, R) {
  const mat = std(0x3a2c1c, { rough: .4, emissive: 0xffb45e, ei: 0 });
  const m = M(new THREE.PlaneGeometry(w, h), mat, parent, x, y, z, false);
  m.rotation.y = ry;
  if (R) R.windowMats.push(mat);
  const frame = M(new THREE.BoxGeometry(w * 1.15, h * 1.12, .04), MAT.woodDark, parent, x, y, z, false);
  frame.rotation.y = ry;
  frame.position.x -= Math.sin(ry) * .045; frame.position.z -= Math.cos(ry) * .045;
  // lattice
  for (let i = -1; i <= 1; i++) {
    const bar = M(new THREE.BoxGeometry(.025, h, .02), MAT.woodDark, parent, 0, 0, 0, false);
    const local = V3(x + Math.cos(ry) * i * w * .25, y, z - Math.sin(ry) * i * w * .25);
    bar.position.copy(local).add(V3(Math.sin(ry) * .03, 0, Math.cos(ry) * .03));
    bar.rotation.y = ry;
  }
  return m;
}

export function buildWorld(scene, R) {
  const world = new THREE.Group(); scene.add(world);
  const refs = {};

  // ---------- wooden plinth / tray ----------
  const plinth = M(new THREE.CylinderGeometry(1, 1.04, .72, 48), std(0x6e4525, { map: woodTex, rough: .75 }), world, 0, .56, 0);
  plinth.scale.set(20.5, 1, 14);
  const rim = M(new THREE.CylinderGeometry(1, 1, .3, 48), std(0x4c2f16, { map: darkWoodTex, rough: .7 }), world, 0, .98, 0);
  rim.scale.set(19.8, 1, 13.4);
  for (const [fx, fz] of [[-14, -8.5], [14, -8.5], [-14, 8.5], [14, 8.5]])
    M(new THREE.BoxGeometry(1.1, .5, 1.1), MAT.woodDark, world, fx, .18, fz);
  // brass corner caps on tray
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    M(new THREE.SphereGeometry(.09, 6, 5), MAT.gold, world, Math.cos(a) * 19.6, 1.16, Math.sin(a) * 13.3, false);
  }
  // island soil + grass top
  const islandSide = std(0x7a5c3e, { rough: 1 });
  const islandTop = std(0xffffff, { map: grassTex, rough: .95 });
  const island = new THREE.Mesh(new THREE.CylinderGeometry(1, .96, .5, 56), [islandSide, islandTop, islandSide]);
  island.scale.set(18.6, 1, 12.6); island.position.y = 1.0;
  island.receiveShadow = true; world.add(island);
  // wooden edge tube
  const edgePts = [];
  for (let i = 0; i < 40; i++) { const a = (i / 40) * Math.PI * 2; edgePts.push(V3(Math.cos(a) * 18.55, 1.22, Math.sin(a) * 12.55)); }
  const edge = M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(edgePts, true), 90, .1, 6, true), MAT.woodDark, world);
  edge.castShadow = false;

  // central island mound
  const mound = new THREE.Mesh(new THREE.CylinderGeometry(.94, 1, .55, 40),
    [std(0x5d8a44, { rough: .95 }), std(0xffffff, { map: grassTex, rough: .95 }), islandSide]);
  mound.scale.set(10, 1, 6.4); mound.position.y = 1.5; mound.receiveShadow = true; world.add(mound);
  // soft outer hills
  for (const [hx, hz, sx, sz, hy] of [[-14.5, -8, 4.2, 2.8, 1.15], [13.5, -8.5, 4.6, 3, 1.25], [14.5, 7.5, 4, 2.6, 1.1], [-15, 6, 3.4, 2.4, 1.0]]) {
    const hill = M(new THREE.SphereGeometry(1, 18, 12), std(0x63934a, { map: grassTex, rough: .95, flat: true }), world, hx, hy - .55, hz);
    hill.scale.set(sx, 1.15, sz); hill.castShadow = false;
  }

  // ---------- canal: bed, sand bank, animated water ----------
  const bed = new THREE.Mesh(ribbonMesh(canalCurve, { segments: 200, widthFn: (p) => canalWidthAt(p) + 1.5, y: GROUND_Y + .015 }),
    std(0x1f4d4a, { rough: 1 }));
  bed.receiveShadow = true; world.add(bed);
  const bank = new THREE.Mesh(ribbonMesh(canalCurve, { segments: 200, widthFn: (p) => canalWidthAt(p) + .7, y: GROUND_Y + .045 }),
    std(0xcbb489, { map: sandTex, rough: 1 }));
  bank.receiveShadow = true; world.add(bank);

  const waterGeo = ribbonMesh(canalCurve, { segments: 220, widthFn: (p) => canalWidthAt(p), y: WATER_Y });
  const waterBase = waterGeo.attributes.position.array.slice();
  const water = new THREE.Mesh(waterGeo, new THREE.MeshStandardMaterial({
    color: 0x2f968c, roughness: .12, metalness: .05, transparent: true, opacity: .82,
    emissive: 0x14524c, emissiveIntensity: .22,
  }));
  water.receiveShadow = true;
  water.userData = { action: 'water', label: 'The jade canal — click to ripple' };
  world.add(water); refs.water = water;
  R.updaters.push((t) => {
    const pos = waterGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = waterBase[i * 3], z = waterBase[i * 3 + 2];
      pos.array[i * 3 + 1] = WATER_Y + Math.sin(x * 1.25 + t * 2.1) * .022 + Math.cos(z * 1.6 + t * 1.6) * .018 + Math.sin((x + z) * .6 + t * .9) * .012;
    }
    pos.needsUpdate = true;
    rippleTex.offset.x = t * .015;
  });
  const flow = new THREE.Mesh(
    ribbonMesh(canalCurve, { segments: 160, widthFn: (p) => canalWidthAt(p) * .96, y: WATER_Y + .02 }),
    new THREE.MeshBasicMaterial({ map: rippleTex, transparent: true, opacity: .07, depthWrite: false }));
  flow.castShadow = false; world.add(flow);

  // ---------- paths ----------
  const innerLoopPts = [[-8, -3.6], [-3, -5.2], [4, -4.8], [8.2, -2.2], [7.4, 2], [2, 4.6], [-4, 4.2], [-8.2, 1]]
    .map(([x, z]) => V3(x, ISLAND_Y, z));
  const innerLoop = new THREE.CatmullRomCurve3(innerLoopPts, true, 'catmullrom', .6);
  refs.innerLoop = innerLoop;
  const innerPath = new THREE.Mesh(ribbonMesh(innerLoop, { segments: 130, widthFn: () => 1.5, y: ISLAND_Y + .02 }),
    std(0xe2cf9f, { map: sandTex, rough: 1 }));
  innerPath.receiveShadow = true; world.add(innerPath);

  const outerLoopPts = [[-14.5, -8], [-6, -10.6], [4, -10.8], [12, -8.2], [15.2, -3], [14, 3.5], [9, 9], [0, 10.6], [-9, 9.8], [-14.8, 3], [-15.4, -3]]
    .map(([x, z]) => V3(x, GROUND_Y, z));
  const outerLoop = new THREE.CatmullRomCurve3(outerLoopPts, true, 'catmullrom', .6);
  refs.outerLoop = outerLoop;
  const outerPath = new THREE.Mesh(ribbonMesh(outerLoop, { segments: 160, widthFn: () => 1.35, y: GROUND_Y + .02 }),
    std(0xe2cf9f, { map: sandTex, rough: 1 }));
  outerPath.receiveShadow = true; world.add(outerPath);

  // stepping stones from gate to south bridge + to houses
  function steppingStones(a, b, n) {
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const x = a[0] + (b[0] - a[0]) * t + Math.sin(t * 9) * .35;
      const z = a[1] + (b[1] - a[1]) * t + Math.cos(t * 7) * .3;
      const s = M(new THREE.CylinderGeometry(rr(.32, .5), rr(.38, .55), .09, 7), pick([MAT.stone, MAT.stoneDark]), world, x, GROUND_Y + .05, z);
      s.rotation.y = rr(0, 3);
    }
  }
  steppingStones([6.5, 9.8], [1.5, 9.3], 7);
  steppingStones([-13.8, 2], [-12, 4.5], 4);
  steppingStones([10.5, -7.4], [8, -8.6], 4);

  // ---------- pagoda (central landmark) ----------
  const pagoda = new THREE.Group(); pagoda.position.set(-3.4, ISLAND_Y, -2.4); pagoda.rotation.y = .35; world.add(pagoda);
  pagoda.userData = { action: 'landmark', label: '🏮 南北阁 Pagoda — ring the bell!' };
  M(new THREE.CylinderGeometry(1.7, 1.95, .5, 6), MAT.stone, pagoda, 0, .25, 0);
  M(new THREE.CylinderGeometry(1.35, 1.5, .22, 6), MAT.stoneDark, pagoda, 0, .6, 0);
  let pw = 2.3, py = .7;
  const tierColors = [MAT.cream, MAT.cream, std(0xe8d9b8, { rough: .9 }), std(0xe8d9b8, { rough: .9 }), MAT.cream];
  for (let tier = 0; tier < 5; tier++) {
    const th = tier === 0 ? 1.25 : .92;
    const body = M(new THREE.BoxGeometry(pw, th, pw), tierColors[tier], pagoda, 0, py + th / 2, 0);
    // timber corner posts
    for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]])
      M(new THREE.BoxGeometry(.11, th, .11), MAT.vermilionDark, pagoda, sx * pw / 2, py + th / 2, sz * pw / 2, false);
    M(new THREE.BoxGeometry(pw * 1.02, .1, pw * 1.02), MAT.woodDark, pagoda, 0, py + .06, 0, false);
    if (tier === 0) {
      const door = M(new THREE.BoxGeometry(.62, .95, .06), MAT.vermilionDark, pagoda, 0, py + .5, pw / 2 + .02, false);
      M(new THREE.SphereGeometry(.045, 6, 5), MAT.gold, pagoda, .18, py + .5, pw / 2 + .07, false);
      plaque(pagoda, '南北阁', 1.05, 0, py + th - .18, pw / 2 + .05);
      window_(pagoda, -pw * .28, py + th * .55, pw / 2 + .03, .4, .45, 0, R);
      window_(pagoda, pw * .28, py + th * .55, pw / 2 + .03, .4, .45, 0, R);
    } else {
      window_(pagoda, 0, py + th * .52, pw / 2 + .03, .42, .4, 0, R);
      window_(pagoda, pw / 2 + .03, py + th * .52, 0, .42, .4, Math.PI / 2, R);
    }
    const roofY = py + th;
    hipRoof(pagoda, pw * 1.38, .78, roofY, MAT.tile, tier === 4);
    // tiny balcony rail on front
    if (tier < 4) {
      for (let i = -2; i <= 2; i++)
        M(new THREE.CylinderGeometry(.02, .02, .26, 5), MAT.vermilionDark, pagoda, i * pw * .18, roofY + .05, pw * .72, false);
      M(new THREE.BoxGeometry(pw * .95, .04, .04), MAT.vermilionDark, pagoda, 0, roofY + .18, pw * .72, false);
    }
    pw *= .8; py = roofY + .42;
  }
  // bell under first eave
  const bellPivot = new THREE.Group(); bellPivot.position.set(0, 2.05, 1.62); pagoda.add(bellPivot);
  const bell = M(new THREE.ConeGeometry(.14, .24, 10), MAT.gold, bellPivot, 0, -.16, 0, false);
  bell.rotation.x = Math.PI;
  M(new THREE.SphereGeometry(.05, 6, 5), MAT.gold, bellPivot, 0, -.3, 0, false);
  refs.bellPivot = bellPivot;
  R.updaters.push((t, dt) => { bellPivot.rotation.x = Math.sin(t * 1.4) * .08 * (1 + (R.bellBoost || 0)); R.bellBoost = Math.max(0, (R.bellBoost || 0) - dt * .35); });
  // incense burner + smoke
  const burner = M(new THREE.CylinderGeometry(.22, .28, .3, 10), MAT.bronze, pagoda, 0, .85, 2.15);
  M(new THREE.TorusGeometry(.2, .03, 6, 14), MAT.bronze, burner, 0, .16, 0, false).rotation.x = Math.PI / 2;
  // pagoda steps
  for (let i = 0; i < 3; i++)
    M(new THREE.BoxGeometry(1.5 - i * .25, .09, .4), MAT.stone, pagoda, 0, .08 + i * .1, 2.3 - i * .22);

  // ---------- hexagonal gazebo (NE) ----------
  const gazebo = new THREE.Group(); gazebo.position.set(10.4, GROUND_Y, -7.6); gazebo.rotation.y = -.5; world.add(gazebo);
  gazebo.userData = { action: 'landmark', label: '水云间 Pavilion — tea by the water' };
  M(new THREE.CylinderGeometry(2.15, 2.35, .4, 6), MAT.stone, gazebo, 0, .2, 0);
  M(new THREE.CylinderGeometry(1.95, 1.95, .12, 6), MAT.woodMid, gazebo, 0, .46, 0);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    M(new THREE.CylinderGeometry(.09, .11, 2.1, 8), MAT.vermilion, gazebo, Math.cos(a) * 1.68, 1.55, Math.sin(a) * 1.68);
    M(new THREE.BoxGeometry(.3, .14, .3), MAT.stoneDark, gazebo, Math.cos(a) * 1.68, .58, Math.sin(a) * 1.68, false);
  }
  // railings (skip front gap i=0..1 sector roughly)
  for (let i = 1; i < 5; i++) {
    const a1 = (i / 6) * Math.PI * 2, a2 = ((i + 1) / 6) * Math.PI * 2;
    const mid = (a1 + a2) / 2;
    const rail = M(new THREE.BoxGeometry(1.72, .06, .06), MAT.vermilionDark, gazebo, Math.cos(mid) * 1.68, 1.15, Math.sin(mid) * 1.68, false);
    rail.rotation.y = -mid + Math.PI / 2;
    for (let b = -1; b <= 1; b++) {
      const ba = mid + b * .32;
      M(new THREE.CylinderGeometry(.025, .025, .6, 5), MAT.vermilionDark, gazebo, Math.cos(ba) * 1.68, .85, Math.sin(ba) * 1.68, false);
    }
  }
  curvedRoof(gazebo, 2.55, 1.15, 2.72, 6);
  curvedRoof(gazebo, 1.35, .8, 3.55, 6, MAT.tileDark);
  plaque(gazebo, '水云间', 1.1, 0, 2.5, 1.78);
  // tea table + stools + cups
  M(new THREE.CylinderGeometry(.5, .42, .08, 12), MAT.woodDark, gazebo, 0, 1.0, 0);
  M(new THREE.CylinderGeometry(.09, .13, .48, 8), MAT.woodDark, gazebo, 0, .74, 0);
  for (const [cx, cz] of [[.24, .12], [-.2, -.18], [.05, -.3]]) {
    M(new THREE.CylinderGeometry(.055, .04, .07, 8), MAT.white, gazebo, cx, 1.08, cz, false);
  }
  M(new THREE.CylinderGeometry(.09, .11, .14, 8), std(0x8a5a34, { rough: .8 }), gazebo, -.05, 1.1, .05, false);
  for (let i = 0; i < 3; i++) {
    const a = i * 2.1 + .6;
    M(new THREE.CylinderGeometry(.26, .3, .3, 8), MAT.woodMid, gazebo, Math.cos(a) * .95, .66, Math.sin(a) * .95);
  }
  for (let i = 0; i < 3; i++) {
    const a = i * 2.1;
    makePaperLantern(gazebo, Math.cos(a) * 1.35, 2.72, Math.sin(a) * 1.35, i % 2 ? 0xe8a33d : 0xd94f3d, .85)
      .userData.swayPhase = rr(0, 6);
  }
  refs.gazebo = gazebo;

  // ---------- houses ----------
  function makeHouse(x, z, ry, w, d, hgt, wallColor, floors = 1) {
    const g = new THREE.Group(); g.position.set(x, GROUND_Y, z); g.rotation.y = ry; world.add(g);
    g.userData = { action: 'landmark', label: 'A villager\'s home' };
    M(new THREE.BoxGeometry(w + .3, .18, d + .3), MAT.stone, g, 0, .09, 0, false);
    const wallMat = std(wallColor, { rough: .9 });
    M(new THREE.BoxGeometry(w, hgt, d), wallMat, g, 0, .18 + hgt / 2, 0);
    for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]])
      M(new THREE.BoxGeometry(.13, hgt, .13), MAT.woodDark, g, sx * w / 2, .18 + hgt / 2, sz * d / 2, false);
    M(new THREE.BoxGeometry(w, .13, d), MAT.woodDark, g, 0, .18 + hgt, 0, false);
    if (floors === 2) M(new THREE.BoxGeometry(w, .12, d), MAT.woodDark, g, 0, .18 + hgt * .55, 0, false);
    gableRoof(g, w * 1.32, d * 1.25, hgt * .62, .18 + hgt);
    M(new THREE.BoxGeometry(.55, 1.05, .06), MAT.vermilionDark, g, -w * .18, .7, d / 2 + .03, false);
    window_(g, w * .24, 1.05, d / 2 + .03, .55, .6, 0, R);
    window_(g, -w * .24, 1.05, -d / 2 - .03, .55, .6, Math.PI, R);
    if (floors === 2) { window_(g, w * .22, 1.05 + hgt * .55, d / 2 + .03, .5, .55, 0, R); window_(g, -w * .22, 1.05 + hgt * .55, d / 2 + .03, .5, .55, 0, R); }
    // chimney
    const chim = M(new THREE.BoxGeometry(.32, .85, .32), MAT.stoneDark, g, w * .26, .18 + hgt + hgt * .5, -.1);
    R.smokeSources.push({ parent: g, x: w * .26, y: .18 + hgt + hgt * .5 + .5, z: -.1, world: true, obj: chim });
    return g;
  }
  makeHouse(-14.2, 1.6, Math.PI / 2.4, 2.7, 2.1, 1.7, 0xf0e2c4);
  makeHouse(14.3, 6.9, -Math.PI / 3.2, 2.9, 2.2, 2.3, 0xeaddbe, 2);
  makeHouse(5.6, -10.2, .5, 2.3, 1.8, 1.5, 0xe9dcc0);

  // paifang gate (south)
  const gate = new THREE.Group(); gate.position.set(6.6, GROUND_Y, 10.9); gate.rotation.y = .12; world.add(gate);
  gate.userData = { action: 'landmark', label: '南北门 · The Gate of the Two Pavilions' };
  for (const [gx, gh] of [[-1.7, 3.3], [1.7, 3.3], [-3.1, 2.5], [3.1, 2.5]]) {
    M(new THREE.CylinderGeometry(.34, .42, .5, 10), MAT.stone, gate, gx, .25, 0);
    M(new THREE.CylinderGeometry(.15, .18, gh, 10), MAT.vermilion, gate, gx, .5 + gh / 2, 0);
  }
  M(new THREE.BoxGeometry(3.9, .26, .3), MAT.woodDark, gate, 0, 3.05, 0);
  M(new THREE.BoxGeometry(6.6, .24, .28), MAT.woodDark, gate, 0, 2.25, 0);
  plaque(gate, '南北阁', 2.2, 0, 3.32, .12, 0, '#7a2b1e');
  plaque(gate, '南北阁', 2.2, 0, 3.32, -.12, Math.PI, '#7a2b1e');
  const gr1 = M(new THREE.BoxGeometry(4.4, .16, .85), MAT.tile, gate, 0, 3.72, 0); gr1.rotation.z = 0;
  hipRoof(gate, 1.5, .5, 3.78, MAT.tile, false).position.x = -2.6;
  hipRoof(gate, 1.5, .5, 3.78, MAT.tile, false).position.x = 2.6;
  M(new THREE.SphereGeometry(.09, 8, 6), MAT.gold, gate, 0, 3.95, 0, false);
  for (let i = 0; i < 3; i++) M(new THREE.BoxGeometry(3.4 - i * .5, .1, .55), MAT.stone, gate, 0, .05 + i * .09, .75 - i * .18, false);

  // drying rack with fluttering cloths (daily life!) near cottage
  const rack = new THREE.Group(); rack.position.set(-12.4, GROUND_Y, 4.2); rack.rotation.y = .7; world.add(rack);
  for (const s of [-1, 1]) M(new THREE.CylinderGeometry(.04, .05, 1.5, 6), MAT.woodMid, rack, s * 1.1, .75, 0);
  M(new THREE.CylinderGeometry(.03, .03, 2.4, 6), MAT.woodMid, rack, 0, 1.48, 0).rotation.z = Math.PI / 2;
  const cloths = [];
  [[-0.75, 0xe88ca0], [-0.25, 0x7fb3c8], [0.3, 0xf2d492], [0.8, 0x9cc46e]].forEach(([cx, col], i) => {
    const pivot = new THREE.Group(); pivot.position.set(cx, 1.46, 0); rack.add(pivot);
    const cloth = M(new THREE.PlaneGeometry(.42, .62, 1, 4), std(col, { rough: .9, side: THREE.DoubleSide }), pivot, 0, -.32, 0, false);
    cloths.push(pivot);
  });
  R.updaters.push((t) => cloths.forEach((c, i) => { c.rotation.x = Math.sin(t * 1.7 + i * 1.3) * .18; c.rotation.z = Math.sin(t * 1.1 + i) * .06; }));

  // woodpile + barrels near cottage
  const pile = new THREE.Group(); pile.position.set(-15.2, GROUND_Y, 4.6); pile.rotation.y = .4; world.add(pile);
  for (let i = 0; i < 7; i++) {
    const log = M(new THREE.CylinderGeometry(.11, .11, 1.1, 7), MAT.woodMid, pile, rr(-.3, .3), .12 + Math.floor(i / 3) * .2, (i % 3 - 1) * .24);
    log.rotation.z = Math.PI / 2;
  }
  for (const [bx, bz] of [[13.9, 6.2], [14.4, 6.7], [-13.4, -.4]]) {
    const barrel = M(new THREE.CylinderGeometry(.3, .26, .62, 10), MAT.woodMid, world, bx, GROUND_Y + .31, bz);
    for (const by of [-.16, .14]) { const hoop = M(new THREE.TorusGeometry(.3, .02, 5, 14), MAT.black, barrel, 0, by, 0, false); hoop.rotation.x = Math.PI / 2; }
  }

  // ---------- moon bridges ----------
  function makeMoonBridge(cx, cz, ry, len, width, height, mat = MAT.vermilion) {
    const g = new THREE.Group(); g.position.set(cx, GROUND_Y, cz); g.rotation.y = ry; world.add(g);
    g.userData = { action: 'landmark', label: '🌕 Moon Bridge — tap the water below!' };
    const deckY = (z) => .12 + height * (1 - Math.pow(z / (len / 2), 2));
    const steps = 15;
    for (let i = 0; i < steps; i++) {
      const z0 = -len / 2 + (i / steps) * len, z1 = -len / 2 + ((i + 1) / steps) * len;
      const zm = (z0 + z1) / 2;
      const plank = M(new THREE.BoxGeometry(width, .11, Math.abs(z1 - z0) + .06), MAT.woodMid, g, 0, deckY(zm), zm);
      plank.rotation.x = -Math.atan2(deckY(z1) - deckY(z0), z1 - z0);
      if (i % 2) plank.material = std(0x9c6c3c, { map: woodTex, rough: .85 });
    }
    for (const s of [-1, 1]) {
      const railPts = [], beamPts = [];
      for (let i = 0; i <= 10; i++) {
        const z = -len / 2 + (i / 10) * len;
        railPts.push(V3(s * (width / 2 - .04), deckY(z) + .62, z));
        beamPts.push(V3(s * width / 2, deckY(z) - .1, z));
      }
      tubeAlong(g, railPts, .05, mat, 20);
      tubeAlong(g, beamPts, .08, mat, 20);
      for (let i = 0; i <= 6; i++) {
        const z = -len / 2 + (i / 6) * len;
        M(new THREE.CylinderGeometry(.035, .045, .62, 6), mat, g, s * (width / 2 - .04), deckY(z) + .31, z, false);
      }
      for (const ez of [-len / 2, len / 2]) {
        M(new THREE.CylinderGeometry(.1, .12, .95, 8), mat, g, s * (width / 2 - .04), deckY(ez) + .45, ez);
        M(new THREE.SphereGeometry(.11, 8, 6), MAT.gold, g, s * (width / 2 - .04), deckY(ez) + .98, ez, false);
      }
    }
    return g;
  }
  refs.bridgeSouth = makeMoonBridge(.2, 7.1, 0, 5.6, 1.7, 1.25);           // spans N-S at south canal
  refs.bridgeEast = makeMoonBridge(12.6, .3, Math.PI / 2, 5.2, 1.35, .95); // spans E-W at east pond
  // small flat zigzag bridge north
  const zig = new THREE.Group(); zig.position.set(-6.2, GROUND_Y, -8.1); world.add(zig);
  zig.userData = { action: 'landmark', label: 'Zigzag bridge' };
  for (let i = 0; i < 5; i++) {
    const seg = M(new THREE.BoxGeometry(1.15, .1, 1.05), MAT.woodDark, zig, (i % 2 ? .34 : -.34), .22 + Math.sin(i * 1.2) * .04, -1.9 + i * .95);
    seg.rotation.y = (i % 2 ? -.5 : .5);
  }

  // ---------- zen rock garden (on the central island, SE lawn) ----------
  const zen = new THREE.Group(); zen.position.set(4.2, ISLAND_Y, 2.9); zen.rotation.y = .25; world.add(zen);
  zen.userData = { action: 'landmark', label: '枯山水 · Zen rock garden' };
  M(new THREE.BoxGeometry(4.4, .16, 2.8), std(0xffffff, { map: sandTex, rough: 1 }), zen, 0, .08, 0);
  for (const [bx, bz, bw, bd] of [[0, -1.4, 4.4, .16], [0, 1.4, 4.4, .16], [-2.2, 0, .16, 2.8], [2.2, 0, .16, 2.8]])
    M(new THREE.BoxGeometry(bw, .24, bd), MAT.woodDark, zen, bx, .14, bz, false);
  const rakeMat = std(0xcbb489, { rough: 1 });
  [[-1.1, -.3, .7], [-1.1, -.3, .48], [-1.1, -.3, .28], [1.0, .45, .58], [1.0, .45, .38], [1.0, .45, .2], [.3, -.7, .4], [.3, -.7, .24]].forEach(([x, z, r]) => {
    const ring = M(new THREE.TorusGeometry(r, .028, 5, 42), rakeMat, zen, x, .17, z, false);
    ring.rotation.x = Math.PI / 2; ring.scale.set(1, .72, 1);
  });
  makeRock(zen, -1.15, .34, -.35, .42); makeRock(zen, -0.8, .26, -.1, .26);
  makeRock(zen, 1.05, .3, .4, .34); makeRock(zen, .3, .24, -.7, .24); makeRock(zen, 1.55, .2, -.8, .2);
  // bonsai on a stand beside zen garden
  const stand = new THREE.Group(); stand.position.set(-6.6, GROUND_Y, 8.6); stand.rotation.y = -.4; world.add(stand);
  M(new THREE.BoxGeometry(2.6, .12, .9), MAT.woodDark, stand, 0, .78, 0);
  for (const [lx, lz] of [[-1.15, -.32], [1.15, -.32], [-1.15, .32], [1.15, .32]])
    M(new THREE.BoxGeometry(.1, .78, .1), MAT.woodDark, stand, lx, .39, lz, false);
  [[-0.85, 0x2f6f6a], [0, 0x8a4a3a], [0.85, 0x3a5a7a]].forEach(([px, col], i) => {
    const pot = M(new THREE.CylinderGeometry(.3, .22, .2, 10), std(col, { rough: .6 }), stand, px, .94, 0);
    const tr = makeGardenTree(stand, px, 1.02, 0, { s: .42, trunkH: 1.5, colors: i === 1 ? [0x6fa355, 0x86b45c] : [0x4c7a38, 0x5d8f46] });
    tr.rotation.y = rr(0, 3);
  });

  // ---------- waterfall (NW rocks) ----------
  const falls = new THREE.Group(); falls.position.set(-13.2, GROUND_Y, -6.4); world.add(falls);
  falls.userData = { action: 'landmark', label: 'Waterfall — listen… splash!' };
  makeRock(falls, 0, 1.0, 0, 1.25); makeRock(falls, -1.1, .7, -.4, 1.0); makeRock(falls, 1, .6, .2, .9); makeRock(falls, -.3, 1.9, -.2, .8);
  makeRock(falls, 1.05, 2.55, 1.45, .5); // ledge rock anchoring the fall's lip
  const fallMat = new THREE.MeshBasicMaterial({ map: waterfallTex, transparent: true, opacity: .8, side: THREE.DoubleSide, depthWrite: false });
  waterfallTex.repeat.set(1, 2.2);
  const fallPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 2.5, 1, 8), fallMat);
  fallPlane.position.set(1.2, 1.12, 1.72); fallPlane.rotation.x = .16; fallPlane.rotation.y = .55; falls.add(fallPlane);
  R.updaters.push((t) => { waterfallTex.offset.y = -t * .9; });
  const splashRings = [];
  for (let i = 0; i < 3; i++) {
    const ring = M(new THREE.TorusGeometry(.3, .022, 5, 24), new THREE.MeshBasicMaterial({ color: 0xdff8ff, transparent: true, opacity: .7 }), falls, 1.4, .16, 2.2, false);
    ring.rotation.x = Math.PI / 2; ring.castShadow = false;
    splashRings.push({ ring, phase: i / 3 });
  }
  R.updaters.push((t) => splashRings.forEach(({ ring, phase }) => {
    const k = ((t * .55 + phase) % 1);
    ring.scale.setScalar(.5 + k * 1.8); ring.material.opacity = .75 * (1 - k);
  }));

  // market stall (SE)
  const stall = new THREE.Group(); stall.position.set(10.2, GROUND_Y, 8.6); stall.rotation.y = -.9; world.add(stall);
  stall.userData = { action: 'landmark', label: 'Morning market' };
  for (const [sx, sz] of [[-1, -.6], [1, -.6], [-1, .6], [1, .6]])
    M(new THREE.CylinderGeometry(.05, .06, 1.9, 6), MAT.woodMid, stall, sx, .95, sz);
  const canopyMat = std(0xffffff, { map: canvasTexStripes(), rough: .9, side: THREE.DoubleSide });
  function canvasTexStripes() {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128;
    const g = c.getContext('2d');
    for (let x = 0; x < 128; x += 32) { g.fillStyle = '#e8dcc0'; g.fillRect(x, 0, 32, 128); g.fillStyle = '#b23a2a'; g.fillRect(x + 16, 0, 16, 128); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
  }
  const canopy = M(new THREE.PlaneGeometry(2.5, 1.9, 6, 1), canopyMat, stall, 0, 2.0, 0);
  canopy.rotation.x = -Math.PI / 2.4;
  M(new THREE.BoxGeometry(2.2, .12, 1.1), MAT.woodMid, stall, 0, .85, 0);
  for (let i = 0; i < 9; i++) {
    const fruit = M(new THREE.SphereGeometry(.11, 8, 6), std(pick([0xf28c3c, 0xe86a7a, 0xf2d492, 0x9cc46e]), { rough: .5 }), stall, -0.9 + (i % 3) * .35 + rr(-.05, .05), 1.0, -0.3 + Math.floor(i / 3) * .28, false);
  }
  for (let i = 0; i < 3; i++)
    M(new THREE.CylinderGeometry(.24, .18, .2, 8), std(0xc9a06b, { rough: .9 }), stall, -0.9 + i * .7, .97, .32, false);
  refs.stall = stall;

  // signpost by the gate
  const sign = new THREE.Group(); sign.position.set(4.4, GROUND_Y, 9.6); sign.rotation.y = -.5; world.add(sign);
  M(new THREE.CylinderGeometry(.05, .07, 1.5, 6), MAT.woodDark, sign, 0, .75, 0);
  plaque(sign, '水云间 →', .95, .3, 1.25, 0, .2);
  plaque(sign, '← 南北阁', .95, -.3, .92, 0, .2 + Math.PI);

  // ---------- trees & planting ----------
  const treeSpots = [
    [makePine, -7.5, ISLAND_Y, -3.2, 1.05], [makePine, 8, ISLAND_Y, -3.4, .9], [makePine, -14.8, GROUND_Y, -4.6, 1.25],
    [makePine, 13.8, GROUND_Y + .5, -8.6, 1.2], [makePine, -16.1, GROUND_Y, 3.6, .95], [makePine, -15, GROUND_Y, -8.8, 1.1],
  ];
  for (const [fn, x, y, z, s] of treeSpots) { const tr = fn(world, x, y, z, s); sway(R, tr, .012, .7); }
  const gardenSpecs = [
    [-6.2, ISLAND_Y, .4, [0xe8a0b4, 0xf2b8c6], 1.15],   // peach central
    [7.2, ISLAND_Y, 1.2, [0xc94f38, 0xe07a3c], 1.05],   // maple island SE
    [-4.5, GROUND_Y, 9.6, [0xe8a0b4, 0xf2c4d0], 1.0],   // peach SW outer
    [16.3, GROUND_Y, 2.6, [0xd9552e, 0xe88ca0], .98],  // maple+blossom east
    [1.5, GROUND_Y, -10.6, [0x6fa355, 0x86b45c], .95],
    [-8.8, GROUND_Y, -9.8, [0x5d8f46, 0x74a84e], 1.0],
    [7.8, ISLAND_Y, -.6, [0x5d8f46, 0x6fa355], .85],
    [-2.6, ISLAND_Y, 5.0, [0xe07a3c, 0xc94f38], .8],
  ];
  for (const [x, y, z, cols, s] of gardenSpecs) {
    const tr = makeGardenTree(world, x, y, z, { s, colors: cols, trunkH: 1.75 });
    sway(R, tr, .015, .8);
  }
  const willow1 = makeWillow(world, 8.6, ISLAND_Y - .15, -3.1, 1.05);
  const willow2 = makeWillow(world, -9.6, GROUND_Y, 3.4, .95);
  for (const w of [willow1, willow2]) for (const s of w.userData.strands) sway(R, s, .07, 1.1);

  // bamboo groves
  const bambooGroups = [];
  function bambooCluster(cx, cz, n, y = GROUND_Y) {
    const cl = new THREE.Group(); cl.position.set(cx, y, cz); world.add(cl);
    for (let i = 0; i < n; i++) {
      const b = makeBamboo(cl, rr(-1.15, 1.15), 0, rr(-.9, .9), rr(2.6, 4.1));
      bambooGroups.push(b);
    }
    return cl;
  }
  bambooCluster(-12.6, -9.2, 13);
  bambooCluster(-11.3, 8.2, 6);
  bambooCluster(15.9, -5.6, 5);
  bambooCluster(-14.6, -1.5, 4);
  for (const b of bambooGroups) sway(R, b, .028, 1.15);
  // mushrooms under bamboo
  for (let i = 0; i < 6; i++) {
    const mg = new THREE.Group(); mg.position.set(-12.6 + rr(-1.6, 1.6), GROUND_Y, -9.2 + rr(-1.2, 1.2)); world.add(mg);
    M(new THREE.CylinderGeometry(.035, .05, .14, 6), MAT.white, mg, 0, .07, 0, false);
    M(new THREE.ConeGeometry(.11, .09, 8), std(0xc94f38, { rough: .6 }), mg, 0, .17, 0, false);
  }

  // shrubs
  const shrubSpots = [[-8.5, ISLAND_Y, -1], [3.5, ISLAND_Y, -3.8], [8.8, ISLAND_Y, 1.5], [-5.5, GROUND_Y, -9.6], [11.5, GROUND_Y, -5],
    [-13.5, GROUND_Y, 8.8], [2, GROUND_Y, 10.2], [-3, GROUND_Y, -10.8], [15, GROUND_Y, -6], [-15.5, GROUND_Y, 5.5], [3.2, ISLAND_Y, 5.3], [-9, ISLAND_Y, 2.8], [-10.2, GROUND_Y, 7.4]];
  for (const [x, y, z] of shrubSpots) { const sh = makeShrub(world, x, y, z, rr(.8, 1.3), pick([0x4c7a38, 0x5d8a44, 0x3f6b30])); sway(R, sh, .01, .9); }

  // rocks along canal banks + clusters
  const canalSamples = canalCurve.getSpacedPoints(140);
  for (let i = 0; i < canalSamples.length; i += 3) {
    if (rand() < .45) continue;
    const p = canalSamples[i], nxt = canalSamples[(i + 1) % 140];
    let tx = nxt.x - p.x, tz = nxt.z - p.z; const tl = Math.hypot(tx, tz) || 1; tx /= tl; tz /= tl;
    const side = rand() < .5 ? -1 : 1;
    const off = (canalWidthAt(p) / 2 + rr(.25, .8)) * side;
    const rx = p.x - tz * off, rz = p.z + tx * off;
    if (Math.abs(rx) > 17.5 || Math.abs(rz) > 11.6) continue;
    const yBase = (Math.abs(rx) < 9.4 && Math.abs(rz) < 6) ? ISLAND_Y - .1 : GROUND_Y;
    makeRock(world, rx, yBase + .08, rz, rr(.22, .55));
  }
  // scholar rocks
  function scholarRock(x, y, z, s) {
    const g = new THREE.Group(); g.position.set(x, y, z); world.add(g);
    makeRock(g, 0, s * .4, 0, s); makeRock(g, s * .5, s * .95, .1, s * .62); makeRock(g, -s * .3, s * 1.35, -.12, s * .4);
    return g;
  }
  scholarRock(7.6, ISLAND_Y, -4.2, .8); scholarRock(-12.8, GROUND_Y, -3.4, 1.0); scholarRock(3.2, ISLAND_Y, 4.4, .55);
  scholarRock(-4.2, GROUND_Y, 10.4, .6);

  // bamboo fence (north)
  const fence = new THREE.Group(); fence.position.set(-4.5, GROUND_Y, -11.2); world.add(fence);
  for (let i = 0; i < 9; i++) M(new THREE.CylinderGeometry(.045, .05, 1.15, 6), MAT.bambooDark, fence, -2 + i * .5, .57, 0, false);
  for (const fy of [.35, .8]) { const r = M(new THREE.CylinderGeometry(.03, .03, 4.2, 6), MAT.bamboo, fence, 0, fy, .07, false); r.rotation.z = Math.PI / 2; }

  // low stone wall (SE garden)
  for (let i = 0; i < 7; i++) {
    const a = -.7 + i * .22;
    const wall = M(new THREE.BoxGeometry(1.15, rr(.5, .68), .34), MAT.stone, world, 13.2 + Math.cos(a) * 2.6, GROUND_Y + .3, 9.4 + Math.sin(a) * 1.4);
    wall.rotation.y = -a + .4;
    M(new THREE.BoxGeometry(1.2, .1, .44), MAT.stoneDark, wall, 0, .33, 0, false);
  }

  // ---------- lanterns along paths ----------
  function lanternLights(g, intensity = 6) {
    const l = new THREE.PointLight(0xffa04e, 0, 9, 2);
    l.position.set(0, 1.05, 0); g.add(l);
    R.lanternLights.push({ light: l, base: intensity, group: g });
    return l;
  }
  refs.lanternGroups = [];
  function stoneLanternAt(x, y, z, withLight = false) {
    const l = makeStoneLantern(world, x, y, z, rr(.9, 1.05));
    if (withLight) lanternLights(l, 7);
    refs.lanternGroups.push(l);
    R.sway.push({ obj: l, amp: 0, speed: 0, phase: 0, bx: 0, bz: 0 }); // placeholder filtered? no: amp0 harmless
    return l;
  }
  for (let i = 0; i < 8; i++) {
    const t = i / 8 + .03;
    const p = innerLoop.getPointAt(t), tan = innerLoop.getTangentAt(t);
    stoneLanternAt(p.x - tan.z * 1.15, ISLAND_Y, p.z + tan.x * 1.15, i === 1);
  }
  for (const t of [.12, .3, .5, .68, .86]) {
    const p = outerLoop.getPointAt(t), tan = outerLoop.getTangentAt(t);
    stoneLanternAt(p.x + tan.z * 1.1, GROUND_Y, p.z - tan.x * 1.1, t === .5);
  }
  stoneLanternAt(5.2, GROUND_Y, 10.2, true);
  stoneLanternAt(-13.2, GROUND_Y, 5.6, false);
  stoneLanternAt(-9.2, GROUND_Y, 5.2, true);
  // lantern glow pulse
  R.updaters.push((t) => {
    for (const g of refs.lanternGroups) {
      const on = g.userData.on !== false;
      const flicker = 1 + Math.sin(t * 7 + g.position.x * 3) * .06 + Math.sin(t * 13.7 + g.position.z) * .04;
      for (const sp of g.userData.glowSprites || []) sp.material.opacity = (on ? sp.userData.baseOpacity : 0) * (R.lanternGlow ?? .8) * flicker;
      for (const m of g.userData.coreMats || []) m.emissiveIntensity = on ? (0.5 + (R.lanternGlow ?? .8) * .7) : .05;
    }
  });
  // key point lights (pagoda, gazebo, gate, bridges)
  function keyLight(parent, x, y, z, base = 14) {
    const l = new THREE.PointLight(0xffa856, 0, 12, 2); l.position.set(x, y, z); parent.add(l);
    R.lanternLights.push({ light: l, base, group: null });
    return l;
  }
  keyLight(pagoda, 0, 1.6, 1.8, 16);
  keyLight(gazebo, 0, 2.2, 0, 14);
  keyLight(gate, 0, 2.4, 0, 12);
  keyLight(world, .2, 3, 7.1, 10);
  keyLight(world, 4.2, ISLAND_Y + 1.2, 2.9, 8);

  // string lanterns across south bridge approach + gate
  const stringLanterns = [];
  function lanternString(a, b, n, sag = .7) {
    const pts = [];
    for (let i = 0; i <= 16; i++) {
      const t = i / 16;
      pts.push(V3(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t - Math.sin(t * Math.PI) * sag, a.z + (b.z - a.z) * t));
    }
    tubeAlong(world, pts, .018, MAT.black, 24).castShadow = false;
    for (let i = 1; i < n; i++) {
      const t = i / n;
      const lg = makePaperLantern(world, a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t - Math.sin(t * Math.PI) * sag + .05, a.z + (b.z - a.z) * t, pick([0xd94f3d, 0xe8a33d, 0xd94f3d]), .8);
      lg.userData.swayPhase = rr(0, 6);
      stringLanterns.push(lg);
      refs.lanternGroups.push(lg);
    }
  }
  lanternString(V3(-2.2, 3.6, 9.4), V3(2.6, 3.4, 9.0), 8, .65);
  lanternString(V3(3.4, 4.1, 10.9), V3(9.8, 4.1, 10.9), 9, .55);
  R.updaters.push((t) => {
    for (const lg of stringLanterns) {
      const ph = lg.userData.swayPhase || 0;
      lg.rotation.x = Math.sin(t * 1.3 + ph) * .14;
      lg.rotation.z = Math.cos(t * 1.07 + ph) * .12;
    }
  });

  // ---------- scatter: grass tufts, flowers, fallen leaves ----------
  const canalPts = canalCurve.getSpacedPoints(160);
  function clearOfWater(x, z, pad = 3.1) {
    for (const p of canalPts) { const dx = p.x - x, dz = p.z - z; if (dx * dx + dz * dz < pad * pad) return false; }
    return true;
  }
  function scatterOK(x, z) {
    if ((x / 17.6) ** 2 + (z / 11.7) ** 2 > 1) return false;
    if (!clearOfWater(x, z)) return false;
    if (Math.abs(x - 4.2) < 2.9 && Math.abs(z - 2.9) < 2.1) return false;      // zen
    if (Math.hypot(x + 3.4, z + 2.4) < 2.6) return false;                        // pagoda
    if (Math.hypot(x - 10.4, z + 7.6) < 2.8) return false;                       // gazebo
    return true;
  }
  const dummy = new THREE.Object3D();
  const tuftGeo = new THREE.ConeGeometry(.05, .3, 4); tuftGeo.translate(0, .15, 0);
  const tufts = new THREE.InstancedMesh(tuftGeo, std(0x6da34c, { rough: 1, flat: true }), 300);
  let placed = 0, guard = 0;
  while (placed < 300 && guard++ < 6000) {
    const x = rr(-17.5, 17.5), z = rr(-11.5, 11.5);
    if (!scatterOK(x, z)) continue;
    const onIsland = Math.abs(x) < 9.6 && Math.abs(z) < 6.1;
    dummy.position.set(x, onIsland ? ISLAND_Y : GROUND_Y, z);
    dummy.rotation.set(rr(-.3, .3), rr(0, 3), rr(-.3, .3));
    dummy.scale.set(rr(.7, 1.1), rr(.6, 1.15), rr(.7, 1.1));
    dummy.updateMatrix();
    tufts.setMatrixAt(placed, dummy.matrix);
    tufts.setColorAt(placed, new THREE.Color(pick([0x6da34c, 0x7fae56, 0x59843e, 0x8fbc62])));
    placed++;
  }
  tufts.count = placed; tufts.receiveShadow = true; world.add(tufts);

  const flowerGeo = new THREE.SphereGeometry(.065, 7, 6); flowerGeo.translate(0, .2, 0);
  const flowers = new THREE.InstancedMesh(flowerGeo, std(0xffffff, { rough: .6 }), 260);
  const flowerCenters = [[-6, 1.2], [6.5, -3], [11, -6], [-12, 5], [3, 9.8], [-2, -9.8], [13, 6], [-14, -3], [8.5, 3.5], [-8, -5.5]];
  placed = 0; guard = 0;
  while (placed < 260 && guard++ < 4000) {
    const c = pick(flowerCenters);
    const x = c[0] + rr(-1.5, 1.5), z = c[1] + rr(-1.2, 1.2);
    if (!scatterOK(x, z)) continue;
    const onIsland = Math.abs(x) < 9.6 && Math.abs(z) < 6.1;
    dummy.position.set(x, onIsland ? ISLAND_Y : GROUND_Y, z);
    dummy.rotation.set(0, rr(0, 3), 0); dummy.scale.set(1, rr(.85, 1.2), 1);
    dummy.updateMatrix(); flowers.setMatrixAt(placed, dummy.matrix);
    flowers.setColorAt(placed, new THREE.Color(pick([0xe86a9a, 0xf2d492, 0xe86a5e, 0xffffff, 0xb47ae8, 0xf28c3c])));
    placed++;
  }
  flowers.count = placed; world.add(flowers);

  // fallen leaves under maple/peach
  const leafGeo = new THREE.CircleGeometry(.11, 6); leafGeo.rotateX(-Math.PI / 2);
  const leaves = new THREE.InstancedMesh(leafGeo, std(0xffffff, { rough: 1, side: THREE.DoubleSide }), 130);
  placed = 0;
  const leafCenters = [[7.2, 1.2, ISLAND_Y, 0xd9552e], [16.3, 2.6, GROUND_Y, 0xe07a3c], [-6.2, .4, ISLAND_Y, 0xe8a0b4], [-4.5, 9.6, GROUND_Y, 0xf2b8c6]];
  for (const [cx, cz, cy, col] of leafCenters) {
    for (let i = 0; i < 32 && placed < 130; i++) {
      dummy.position.set(cx + rr(-1.8, 1.8), cy + .04, cz + rr(-1.8, 1.8));
      dummy.rotation.set(0, rr(0, 3), 0); dummy.scale.setScalar(rr(.7, 1.3));
      dummy.updateMatrix(); leaves.setMatrixAt(placed, dummy.matrix);
      leaves.setColorAt(placed, new THREE.Color(col).offsetHSL(0, 0, rr(-.08, .08)));
      placed++;
    }
  }
  leaves.count = placed; leaves.receiveShadow = true; world.add(leaves);

  // pebble edging along inner path
  const pebGeo = new THREE.DodecahedronGeometry(.09, 0);
  const pebbles = new THREE.InstancedMesh(pebGeo, std(0x9a9a8e, { rough: 1, flat: true }), 160);
  for (let i = 0; i < 160; i++) {
    const t = i / 160;
    const p = innerLoop.getPointAt(t), tan = innerLoop.getTangentAt(t);
    const side = i % 2 ? 1 : -1;
    dummy.position.set(p.x - tan.z * side * .85, ISLAND_Y + .05, p.z + tan.x * side * .85);
    dummy.rotation.set(rr(0, 3), rr(0, 3), 0); dummy.scale.setScalar(rr(.6, 1.2));
    dummy.updateMatrix(); pebbles.setMatrixAt(i, dummy.matrix);
  }
  world.add(pebbles);

  world.traverse((o) => { if (o.isMesh && o.castShadow === undefined) o.castShadow = true; });
  return refs;
}
