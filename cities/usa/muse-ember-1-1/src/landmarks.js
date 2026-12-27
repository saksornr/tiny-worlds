import * as THREE from 'three';
import {
  rng, rand, pick, chance, bankX, TEX, MATS, std, box, sph, ico, cyl, cone, plane,
  hipRoof, gableRoof, railingMat, signMat, neonMat, makeLabel, V3, taperedCylGeo,
} from './core.js';
import { makeLiveOak, makePalm, makeLamp, makeGarland, tiledMat } from './city.js';

export const LANDMARK_INFO = {
  cathedral: { title: 'St. Louis Cathedral', sub: 'Jackson Square • est. 1794', desc: 'The triple-spired heart of the French Quarter — modeled on the 1850s basilica with its white stucco, stained glass and flanking Cabildo and Presbytere wings.', view: { pos: [-4, 15, 1], tgt: [25, 8, -14] } },
  jackson: { title: 'Jackson Square', sub: 'The living room of New Orleans', desc: 'Oaks draped in Spanish moss, artists at their easels, buskers by the statue and the Pontalba balconies watching over it all. Andrew Jackson rides at the centre.', view: { pos: [-6, 16, 4], tgt: [20, 6, -14] } },
  pontalba: { title: 'The Pontalba Buildings', sub: 'St Ann & St Peter • 1850s', desc: 'Red-brick landmarks with their famous cast-iron galleries — among the oldest apartment buildings in America, wrapping the square on the north and south.', view: { pos: [4, 10, -8], tgt: [19, 7, -26] } },
  cafe: { title: 'Café du Monde', sub: 'Coffee • Beignets • Café au lait', desc: 'Open since 1862. White umbrellas, powdered sugar, strong coffee — and a queue that never really goes away. Look for the beignet baskets on the tables.', view: { pos: [16, 7, -8], tgt: [29, 2.5, -29] } },
  market: { title: 'The French Market', sub: 'Decatur St • est. 1791', desc: 'One of the oldest public markets in America. Creole tomatoes, oranges, pralines and flowers under the long tiled shed along Decatur.', view: { pos: [10, 12, 18], tgt: [29, 2.5, 3] } },
  bourbon: { title: 'Bourbon Street', sub: 'The French Quarter’s party heart', desc: 'Cobbled, balconied and strung with purple, green and gold. Jazz pours out of the bars day and night — especially during Mardi Gras.', view: { pos: [-34, 9, 27], tgt: [-28, 3, -4] } },
  congo: { title: 'Congo Square', sub: 'Tremé • sacred ground of rhythm', desc: 'Where enslaved Africans gathered on Sundays to drum, dance and keep their traditions alive — the birthplace of jazz, honoured here under the oaks.', view: { pos: [-38, 10, -8], tgt: [-50, 2, -31] } },
  steamboat: { title: 'Steamboat Natchez', sub: 'Mississippi River • sternwheeler', desc: 'A white wedding-cake of decks with a turning red paddlewheel and twin stacks. She still steams the river today — puff, puff, tootle-toot.', view: { pos: [30, 14, 26], tgt: [56, 3, -6] } },
  streetcar: { title: 'St. Charles Streetcar', sub: 'The oldest streetcar in America', desc: 'Green-and-cream cars have rolled the St. Charles line since 1835. Ride along Canal Street and down to the river — watch for the spark at the trolley pole.', view: { pos: [-52, 10, -16], tgt: [-20, 3, -38] } },
  bridge: { title: 'Crescent City Connection', sub: 'Mississippi River Bridge', desc: 'The twin green truss spans that carry US-90 over the Mississippi into Algiers. Even in miniature, the river is wide down here.', view: { pos: [18, 16, 58], tgt: [62, 6, 36] } },
  cemetery: { title: 'St. Louis Cemetery No. 1', sub: 'Above-ground tombs • est. 1789', desc: 'Because New Orleans sits below sea level, the dead rest in marble “cities” above ground. Look for oven vaults, obelisks and family tombs with ironwork.', view: { pos: [-44, 11, 32], tgt: [-72, 2, 20] } },
  garden: { title: 'The Garden District', sub: 'Live oaks & columned mansions', desc: 'Grand Greek Revival and Victorian mansions behind lawns and fences, all shaded by a canopy of live oaks. Magnolias, jasmine and very slow afternoons.', view: { pos: [-64, 16, 36], tgt: [-32, 2, 16] } },
};

const brickRep = (rx, ry) => tiledMat(TEX.brick, 0xd8c2ae, rx, ry);

function archMat(len) {
  const t = TEX.arch.clone(); t.needsUpdate = true; t.wrapS = THREE.RepeatWrapping; t.repeat.set(Math.max(1, Math.round(len / 7)), 1);
  return new THREE.MeshStandardMaterial({ map: t, roughness: .9 });
}

// ----- St. Louis Cathedral (local: front faces +Z, origin at facade centre) -----
function buildCathedral(parent) {
  const g = new THREE.Group(); parent.add(g);
  const white = std(0xf7f0df, { rough: .8 });
  const white2 = std(0xefe4cd, { rough: .85 });
  box(g, std(0xb9ac94), 0, .25, -3.4, 10.5, .5, 8.6, { cast: false }); // stone platform
  box(g, white, 0, .5 + 3.75, -4, 6.4, 7.5, 7.4); // nave
  box(g, white2, -3.9, .5 + 2.5, -3.6, 1.9, 5, 6.6);
  box(g, white2, 3.9, .5 + 2.5, -3.6, 1.9, 5, 6.6);
  // flanking Cabildo / Presbytere wings
  [-5.9, 5.9].forEach((x) => {
    box(g, std(x < 0 ? 0xe6d3ae : 0xe3c8b4), x, .5 + 4, -2.6, 2.2, 8, 5.4);
    box(g, MATS.slateDark, x, 8.8, -2.6, 2.7, .5, 5.9, { cast: false });
    gableRoof(g, MATS.slate, x, 9.0, -2.6, 2.9, 1.5, 5.9);
    plane(g, archMat(5), x, 2.2, 0.18, 5.2, 3.4, { cast: false });
    plane(g, MATS.winDarkTex, x, 6.4, 0.16, 1.2, 2.4, { cast: false });
  });
  gableRoof(g, MATS.slate, 0, 8.0, -4, 8.6, 3.0, 7.8); // nave roof
  // facade
  box(g, white, 0, .5 + 4.1, .15, 9.2, 8.2, .9);
  gableRoof(g, white, 0, 8.7, .15, 9.4, 2.1, .95);
  [-4.3, -1.9, 1.9, 4.3].forEach((x) => cyl(g, white2, x, 4.6, .68, .3, 8.2, { cast: false }));
  // main door + rose window
  plane(g, new THREE.MeshStandardMaterial({ map: TEX.door, roughness: .7 }), 0, 2.3, .63, 2.4, 3.6, { cast: false });
  const rose = new THREE.Mesh(new THREE.CircleGeometry(1.25, 24), MATS.stained);
  rose.position.set(0, 7.0, .64); g.add(rose);
  const roseRing = new THREE.Mesh(new THREE.TorusGeometry(1.3, .13, 8, 28), white2);
  roseRing.position.set(0, 7.0, .66); roseRing.castShadow = false; g.add(roseRing);
  [-2.9, 2.9].forEach((x) => plane(g, MATS.stained, x, 4.6, .62, 1.15, 2.9, { cast: false }));
  // nave + aisle side windows
  [-4.6, -2.2, 0.2].forEach((z) => {
    plane(g, MATS.stained, 3.22, 5.2, z - 1.4, 1.15, 2.6, { ry: Math.PI / 2, cast: false });
    plane(g, MATS.stained, -3.22, 5.2, z - 1.4, 1.15, 2.6, { ry: -Math.PI / 2, cast: false });
    plane(g, MATS.stained, 4.87, 3.4, z - 1.2, 1.0, 2.0, { ry: Math.PI / 2, cast: false });
    plane(g, MATS.stained, -4.87, 3.4, z - 1.2, 1.0, 2.0, { ry: -Math.PI / 2, cast: false });
  });
  // central tower + spire
  box(g, white, 0, .5 + 7.2, .55, 2.7, 14.4, 2.0);
  box(g, white2, 0, 10.2, .55, 3.1, .45, 2.4, { cast: false });
  box(g, white2, 0, 13.1, .55, 3.2, .5, 2.5, { cast: false });
  plane(g, MATS.ironDark, 0, 14.1, 1.57, 1.3, 2.1, { cast: false });
  cone(g, MATS.gold, 0, 14.15, 1.62, .42, .8, { rx: Math.PI / 2, cast: false });
  plane(g, MATS.ironDark, 1.37, 14.1, .55, 1.1, 1.9, { ry: Math.PI / 2, cast: false });
  plane(g, MATS.ironDark, -1.37, 14.1, .55, 1.1, 1.9, { ry: -Math.PI / 2, cast: false });
  cone(g, MATS.slateDark, 0, 17.1, .55, 2.0, 4.6, { seg: 8 });
  box(g, MATS.gold, 0, 19.9, .55, .14, 1.7, .14, { cast: false });
  box(g, MATS.gold, 0, 20.2, .55, 1.05, .14, .14, { cast: false });
  // side towers
  [-3.55, 3.55].forEach((x) => {
    box(g, white, x, .5 + 5, .45, 1.9, 10, 1.9);
    box(g, white2, x, 10.8, .45, 2.25, .4, 2.25, { cast: false });
    plane(g, MATS.ironDark, x, 9.6, 1.42, .85, 1.5, { cast: false });
    cone(g, MATS.slateDark, x, 12.6, .45, 1.4, 3.2, { seg: 8 });
    box(g, MATS.gold, x, 14.5, .45, .1, 1.1, .1, { cast: false });
    box(g, MATS.gold, x, 14.7, .45, .7, .1, .1, { cast: false });
  });
  return g;
}

// ----- Andrew Jackson equestrian statue (local forward = +X) -----
function buildStatue(parent, x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = Math.PI - 0.45; parent.add(g);
  box(g, std(0xa89c86), 0, 1.1, 0, 2.4, 2.2, 2.4);
  box(g, std(0xbdb098), 0, 2.35, 0, 3.0, .35, 3.0, { cast: false });
  plane(g, signMat('ANDREW JACKSON', { bg: '#4a4234', fg: '#e8d9b0', font: 40 }), -1.52, 1.3, 0, 2.0, .55, { ry: -Math.PI / 2, cast: false });
  const horse = new THREE.Group(); horse.position.set(-.4, 2.5, 0); g.add(horse);
  const bronze = MATS.bronze;
  const body = sph(horse, bronze, 0, 2.0, 0, 3.4, 1.6, 1.35); body.rotation.z = 0.42;
  // hind legs planted
  [[-.95, -.32], [-.95, .32]].forEach(([lx, lz]) => {
    cyl(horse, bronze, lx, .8, lz, .17, 1.7, { cast: false });
    box(horse, bronze, lx + .12, .08, lz, .5, .16, .3, { cast: false });
  });
  // raised forelegs
  [[.95, -.3], [1.15, .3]].forEach(([lx, lz]) => {
    const upper = cyl(horse, bronze, lx, 1.85, lz, .16, 1.15, { cast: false }); upper.rotation.z = -0.9;
    const lower = cyl(horse, bronze, lx + .62, 1.45, lz, .12, 1.0, { cast: false }); lower.rotation.z = 0.5;
  });
  // neck + head
  const neck = box(horse, bronze, 1.55, 3.0, 0, 1.9, .95, .85); neck.rotation.z = 0.75;
  const head = box(horse, bronze, 2.45, 3.75, 0, 1.25, .62, .6); head.rotation.z = 0.5;
  box(horse, bronze, 3.05, 3.45, 0, .8, .4, .42, { cast: false }).rotation.z = 0.5;
  const mane = box(horse, bronze, 1.15, 3.35, 0, 1.7, .5, .3, { cast: false }); mane.rotation.z = 0.75;
  const tail = cone(horse, bronze, -1.85, 1.5, 0, .34, 1.9, { cast: false }); tail.rotation.z = 2.55;
  // rider
  const rider = new THREE.Group(); rider.position.set(.25, 2.85, 0); horse.add(rider);
  const torso = cyl(rider, bronze, 0, .75, 0, .34, 1.35, { cast: false }); torso.rotation.z = -0.18;
  sph(rider, bronze, .12, 1.62, 0, .46, .5, .46, { cast: false });
  cyl(rider, bronze, .15, 1.9, 0, .34, .3, { cast: false });
  cyl(rider, bronze, .15, 1.78, 0, .52, .08, { cast: false });
  const armUp = cyl(rider, bronze, .55, 1.45, -.28, .11, 1.15, { cast: false }); armUp.rotation.z = -0.65;
  box(rider, bronze, 1.05, 2.15, -.28, .08, 1.15, .08, { cast: false }).rotation.z = -0.25;
  const armDn = cyl(rider, bronze, .3, .95, .36, .11, 1.0, { cast: false }); armDn.rotation.z = -0.35; armDn.rotation.x = 0.35;
  const legL = cyl(rider, bronze, .35, .15, -.42, .13, 1.15, { cast: false }); legL.rotation.z = -0.8;
  const legR = cyl(rider, bronze, .35, .15, .42, .13, 1.15, { cast: false }); legR.rotation.z = -0.8;
  const skirt = cone(rider, bronze, -.35, .1, 0, .5, .95, { cast: false }); skirt.rotation.z = Math.PI + 0.5;
  return g;
}

// ----- Pontalba building (local: front +Z) -----
function buildPontalba(parent, len = 17) {
  const g = new THREE.Group(); parent.add(g);
  const body = box(g, brickRep(len / 3.2, 2), 0, 5.25, 0, len, 10.5, 4.6);
  plane(g, archMat(len), 0, 1.7, 2.32, len, 3.4, { cast: false });
  const trim = MATS.cream;
  box(g, trim, 0, 3.45, 0, len + .2, .3, 4.8, { cast: false });
  for (let f = 0; f < 3; f++) {
    const baseY = 3.6 + f * 2.9;
    box(g, MATS.ironDark, 0, baseY, 2.98, len + .3, .16, 1.55, { cast: false });
    plane(g, railingMat, 0, baseY + .55, 3.72, len, 1.0, { cast: false });
    for (let x = -len / 2 + 1.3; x < len / 2; x += 2.6) {
      plane(g, chance(.45) ? MATS.winLitTex : MATS.winDarkTex, x, baseY + 1.35, 2.33, 1.05, 1.95, { cast: false });
      if (f === 0) cyl(g, MATS.ironDark, x, 1.7, 3.65, .06, 3.4, { cast: false });
    }
  }
  // mansard roof with dormers
  gableRoof(g, MATS.slateDark, 0, 10.5, 0, 6.2, 2.0, len + .8, { ry: Math.PI / 2 });
  for (let x = -len / 2 + 2; x < len / 2 - 1; x += 3.4) {
    box(g, trim, x, 10.9, 2.35, .95, 1.25, .7, { cast: false });
    plane(g, MATS.winDarkTex, x, 10.95, 2.72, .6, .9, { cast: false });
    gableRoof(g, MATS.slate, x, 11.5, 2.35, 1.15, .55, .85);
  }
  box(g, std(0xa05a44), -len / 4, 12.3, 0, .7, 1.8, .7, { cast: false });
  box(g, std(0xa05a44), len / 4, 12.3, 0, .7, 1.8, .7, { cast: false });
  return g;
}

// ----- Café du Monde (local: front +T south, terrace extends +Z) -----
function buildCafe(parent) {
  const g = new THREE.Group(); parent.add(g);
  const creamM = std(0xf0e6cc);
  box(g, std(0x2e4a3a), 0, .3, 0, 7.4, .6, 4.8, { cast: false });
  box(g, creamM, 0, 2.2, 0, 7.2, 3.2, 4.6);
  hipRoof(g, std(0x7a4a36), 0, 4.6, 0, 8.2, 1.7, 5.6);
  plane(g, MATS.shopTex, 0, 1.7, 2.33, 6.4, 2.2, { cast: false });
  const sign = plane(g, signMat('CAFÉ DU MONDE', { bg: '#173d2a', fg: '#ffeec2', font: 44, sub: 'COFFEE • BEIGNETS • CAFÉ AU LAIT' }), 0, 4.15, 2.36, 7.0, 1.35, { cast: false });
  sign.castShadow = false;
  // awning + terrace canopy
  const awnTexC = (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 32; const x = c.getContext('2d'); for (let s = 0; s < 8; s++) { x.fillStyle = s % 2 ? '#f2ead6' : '#1d5c3a'; x.fillRect(s * 16, 0, 16, 32); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.repeat.set(4, 1); return t; })();
  const awnMat = new THREE.MeshStandardMaterial({ map: awnTexC, roughness: .9, side: THREE.DoubleSide });
  const awn = plane(g, awnMat, 0, 3.45, 2.9, 7.4, 1.6, { rx: -0.55, cast: false });
  box(g, std(0x1d5c3a), 0, 3.35, 4.1, 7.4, .14, 3.4, { cast: false });
  [-3.4, -1.15, 1.15, 3.4].forEach((x) => cyl(g, std(0x1d5c3a), x, 1.65, 5.55, .08, 3.3, { cast: false }));
  // tables with umbrellas + beignet baskets
  const tablePositions = [];
  for (let ix = -2.7; ix <= 2.8; ix += 1.85) {
    for (const tz of [3.4, 5.1]) {
      cyl(g, MATS.white, ix, .92, tz, .58, .09, { cast: false });
      cyl(g, MATS.ironDark, ix, .45, tz, .07, .9, { cast: false });
      cone(g, MATS.white, ix, 2.25, tz, 1.4, .75, { cast: false });
      cyl(g, MATS.ironDark, ix, 1.55, tz, .04, 1.5, { cast: false });
      const basket = new THREE.Mesh(new THREE.TorusGeometry(.22, .09, 8, 18), std(0xc9a06a));
      basket.rotation.x = Math.PI / 2; basket.position.set(ix + .25, 1.02, tz + .15); basket.castShadow = false; g.add(basket);
      sph(g, std(0xe8d3a8), ix + .25, 1.05, tz + .15, .34, .18, .34, { cast: false });
      tablePositions.push([ix, tz]);
    }
  }
  g.userData.tables = tablePositions;
  return g;
}

// ----- French Market shed (local: long axis along Z, open sides E/W) -----
function buildMarket(parent) {
  const g = new THREE.Group(); parent.add(g);
  const L = 9.5, W = 5.4;
  box(g, std(0xa89a80), 0, .12, 0, W + .8, .24, L + .8, { cast: false });
  for (let z = -L / 2 + .6; z < L / 2; z += 2.35) {
    cyl(g, std(0x37523e), -W / 2, 1.9, z, .13, 3.8, { cast: false });
    cyl(g, std(0x37523e), W / 2, 1.9, z, .13, 3.8, { cast: false });
  }
  box(g, std(0x37523e), -W / 2, 3.85, 0, .22, .3, L, { cast: false });
  box(g, std(0x37523e), W / 2, 3.85, 0, .22, .3, L, { cast: false });
  const tileMat = new THREE.MeshStandardMaterial({ map: TEX.roofTile, color: 0xd8b89a, roughness: .9 });
  gableRoof(g, tileMat, 0, 4.0, 0, W + 1.4, 1.7, L + 1.2);
  // stalls with produce
  const produce = [0xe8881e, 0xc73e2e, 0x7ab54e, 0xe9c46a, 0xd96f3a, 0x9e4a7d];
  [-1.5, 1.5].forEach((sx) => {
    for (let z = -L / 2 + 1.1; z < L / 2 - .6; z += 2.3) {
      box(g, std(0x8a6f4d), sx, .95, z, 1.9, .14, 2.0, { cast: false });
      box(g, std(0x77603f), sx, .45, z, 1.7, .9, 1.8, { cast: false });
      const cm = std(pick(produce), { rough: .6 });
      for (let p = 0; p < 8; p++) sph(g, cm, sx + rand(-.7, .7), 1.13, z + rand(-.8, .8), .3, .26, .3, { cast: false });
    }
  });
  // hanging baskets
  for (let z = -L / 2 + 1.5; z < L / 2; z += 3) {
    cyl(g, MATS.ironDark, 0, 3.4, z, .03, .8, { cast: false });
    sph(g, MATS.leafA, 0, 2.95, z, .75, .55, .75, { cast: false });
  }
  plane(g, signMat('FRENCH MARKET', { bg: '#5d2e1e', fg: '#ffe9bd', font: 46, sub: 'EST. 1791' }), -W / 2 - .06, 3.3, 0, 4.6, 1.05, { ry: -Math.PI / 2, cast: false });
  return g;
}

export function buildLandmarks(scene, R) {
  const world = R.world || scene;
  const root = new THREE.Group(); world.add(root);
  R.labelsGroup = new THREE.Group(); scene.add(R.labelsGroup);
  const reg = (id, group, anchor, labelText = null, labelScale = 11) => {
    group.traverse((o) => { o.userData.lid = id; });
    R.landmarks.push({ id, group, info: LANDMARK_INFO[id], anchor: V3(...anchor) });
    if (labelText) {
      const sp = makeLabel(labelText);
      sp.position.copy(group.position).add(V3(anchor[0] - group.position.x ?? 0, 0, 0));
      sp.position.set(anchor[0], anchor[1], anchor[2]);
      sp.scale.set(labelScale, labelScale * 0.22, 1);
      R.labelsGroup.add(sp);
    }
  };

  // ===== Jackson Square =====
  const sq = new THREE.Group(); root.add(sq);
  const sqGrass = tiledMat(TEX.grass, 0xb5d096, 10, 7);
  box(sq, sqGrass, 17.2, .06, -14.5, 13.4, .14, 9.6, { cast: false });
  plane(sq, MATS.sidewalk, 17.2, .15, -14.5, 13.2, 1.9, { rx: -Math.PI / 2, cast: false });
  plane(sq, MATS.sidewalk, 17.2, .16, -14.5, 1.9, 9.4, { rx: -Math.PI / 2, cast: false });
  // flower beds
  [[13.4, -17.6], [21, -17.6], [13.4, -11.4], [21, -11.4]].forEach(([x, z]) => {
    box(sq, std(0x4a3826), x, .22, z, 3.4, .45, 1.1, { cast: false });
    const cols = [0xef476f, 0xffd166, 0xe4572e, 0xf7f0df];
    for (let i = 0; i < 9; i++) sph(sq, std(pick(cols), { rough: .7 }), x + rand(-1.4, 1.4), .55, z + rand(-.35, .35), .3, .28, .3, { cast: false });
  });
  // iron fence with gates
  const fence = (x, z, len, ry) => { const p = plane(sq, railingMat, x, .68, z, len, 1.15, { ry, cast: false }); return p; };
  fence(13.6, -19.15, 5.2, 0); fence(20.8, -19.15, 5.2, 0);
  fence(13.6, -9.85, 5.2, 0); fence(20.8, -9.85, 5.2, 0);
  fence(10.65, -17.2, 3.9, Math.PI / 2); fence(10.65, -11.8, 3.9, Math.PI / 2);
  fence(10.65, -14.5, .01, Math.PI / 2);
  [[10.65, -19.15], [23.75, -19.15], [10.65, -9.85], [23.75, -9.85], [16.2, -19.15], [18.2, -19.15], [16.2, -9.85], [18.2, -9.85]].forEach(([x, z]) => box(sq, std(0xb9ac94), x, .75, z, .34, 1.5, .34, { cast: false }));
  // benches facing the statue / paths
  const bench = (x, z, ry) => {
    const b = new THREE.Group(); b.position.set(x, 0, z); b.rotation.y = ry; sq.add(b);
    box(b, std(0x6b4f36), 0, .5, 0, 2.2, .12, .55, { cast: false });
    box(b, std(0x6b4f36), 0, .95, -.3, 2.2, .5, .1, { cast: false });
    box(b, MATS.ironDark, -.9, .25, 0, .12, .5, .5, { cast: false });
    box(b, MATS.ironDark, .9, .25, 0, .12, .5, .5, { cast: false });
  };
  bench(13.8, -14.5, Math.PI / 2); bench(20.6, -14.5, -Math.PI / 2);
  bench(17.2, -17.4, 0); bench(17.2, -11.6, Math.PI);
  bench(14.2, -16.8, Math.PI / 4); bench(20.2, -12.2, -Math.PI * .75);
  makeLiveOak(sq, 12.4, -18, 1.15, R);
  makeLiveOak(sq, 12.4, -11, 1.05, R);
  makeLiveOak(sq, 22.2, -18.4, 1.2, R);
  makeLiveOak(sq, 22.2, -10.6, 1.0, R);
  makeLamp(sq, 11.6, -18.2, R, { light: true });
  makeLamp(sq, 11.6, -10.8, R, {});
  makeLamp(sq, 22.9, -18.2, R || null, {});
  makeLamp(sq, 22.9, -17.9, R, { light: true });
  // artist easels along the west path
  [[12.6, -16.4, .4], [12.4, -12.8, -.3], [13, -13.9, .9]].forEach(([x, z, ry]) => {
    const e = new THREE.Group(); e.position.set(x, 0, z); e.rotation.y = ry; sq.add(e);
    box(e, std(0x8a6f4d), -.4, .8, 0, .09, 1.7, .09, { cast: false }).rotation.z = .22;
    box(e, std(0x8a6f4d), .4, .8, 0, .09, 1.7, .09, { cast: false }).rotation.z = -.22;
    box(e, std(0x8a6f4d), 0, .85, -.28, .09, 1.6, .09, { cast: false }).rotation.x = -.3;
    plane(e, pick([MATS.stained, MATS.shopTex, std(0xd96f3a)]), 0, 1.1, .06, 1.05, .85, { rx: -.12, cast: false });
  });
  const statue = buildStatue(sq, 17.2, -14.5);
  reg('jackson', sq, [17.2, 8.5, -14.5], 'Jackson Square', 12);

  const cath = buildCathedral(root);
  cath.position.set(24, 0, -14.5); cath.rotation.y = -Math.PI / 2;
  reg('cathedral', cath, [25, 22.5, -14.5], 'St. Louis Cathedral', 13);

  const pontN = buildPontalba(root, 15.5);
  pontN.position.set(18.2, 0, -29.9);
  const pontS = buildPontalba(root, 15.5);
  pontS.position.set(18.2, 0, 0.9); pontS.rotation.y = Math.PI;
  reg('pontalba', pontN, [18.2, 15.5, -27]);
  reg('pontalba', pontS, [18.2, 15.5, -1]);

  // ===== Café du Monde =====
  const cafe = buildCafe(root);
  cafe.position.set(28.6, 0, -33.1);
  reg('cafe', cafe, [28.6, 8, -30], 'Café du Monde', 11);

  // ===== French Market =====
  const market = buildMarket(root);
  market.position.set(28.7, 0, 3.2);
  reg('market', market, [28.7, 8.5, 3.2], 'French Market', 11);

  // ===== Bourbon Street dressing =====
  const bourbon = new THREE.Group(); root.add(bourbon);
  const neonSpecs = [
    ['JAZZ', '#ff5fa2', -25.3, -18], ['HOTEL', '#38e1ff', -30.7, -9], ['MARDI GRAS', '#b07dff', -25.3, -1],
    ['BALCONY', '#ffa53e', -30.7, 7], ['COCKTAILS', '#52e0a0', -25.3, 15], ['JAZZ', '#ff5fa2', -30.7, 23],
    ['HOTEL', '#38e1ff', -25.3, -27],
  ];
  neonSpecs.forEach(([txt, col, x, z]) => {
    const dir = x < -28 ? 1 : -1;
    box(bourbon, MATS.ironDark, x + dir * 1.1, 6.4, z, 2.2, .14, .14, { cast: false });
    const m = neonMat(txt, col);
    const p = plane(bourbon, m, x, 5.3, z, 2.3, 2.3, { ry: Math.PI / 2, cast: false });
    const p2 = plane(bourbon, m, x, 5.3, z, 2.3, 2.3, { ry: Math.PI, cast: false });
    p.rotation.y = Math.PI / 2; p2.rotation.y = -Math.PI / 2;
    p.castShadow = p2.castShadow = false;
  });
  [-16, -4, 8, 20, 30].forEach((z) => makeGarland(bourbon, V3(-31.2, 6.8, z), V3(-24.8, 6.8, z), .8));
  reg('bourbon', bourbon, [-28, 9.5, -2], 'Bourbon St', 11);

  // French Quarter gateway arch over Decatur
  const arch = new THREE.Group(); root.add(arch);
  cyl(arch, MATS.ironDark, 31.8, 3.4, -33, .18, 6.8, {});
  cyl(arch, MATS.ironDark, 40.2, 3.4, -33, .18, 6.8, {});
  const archSign = signMat('FRENCH QUARTER', { bg: '#2b2118', fg: '#ffe9bd', font: 44, sub: 'VIEUX CARRÉ' });
  plane(arch, archSign, 36, 7.0, -33.06, 8.6, 1.7, { ry: Math.PI, cast: false });
  plane(arch, archSign, 36, 7.0, -32.94, 8.6, 1.7, { cast: false });
  makeGarland(arch, V3(32.2, 6.2, -33), V3(39.8, 6.2, -33), .5);

  // ===== Congo Square =====
  const congo = new THREE.Group(); root.add(congo);
  box(congo, tiledMat(TEX.grass, 0xaac98a, 8, 3), -51, .07, -30.8, 13.2, .14, 6.2, { cast: false });
  plane(congo, MATS.sidewalk, -51, .16, -30.8, 13, 1.7, { rx: -Math.PI / 2, cast: false });
  plane(congo, signMat('CONGO SQUARE', { bg: '#173d2a', fg: '#ffe9bd', font: 40, sub: 'PLACE DES NÈGRES' }), -45.2, 1.7, -27.2, 4.6, 1.25, { cast: false });
  cyl(congo, MATS.ironDark, -46.6, .8, -27.2, .07, 1.6, { cast: false });
  cyl(congo, MATS.ironDark, -43.8, .8, -27.2, .07, 1.6, { cast: false });
  [-56, -52.5, -49, -45.5].forEach((x) => makeLiveOak(congo, x, -33.3, rand(.95, 1.25), R));
  makeLiveOak(congo, -54, -28.4, .9, R, false);
  makePalm(congo, -45, -33.5, 1, R);
  [[-54, -30.8], [-48, -30.8]].forEach(([x, z]) => {
    box(congo, std(0x6b4f36), x, .5, z, 2.2, .12, .55, { cast: false });
    box(congo, std(0x6b4f36), x, .95, z + .3, 2.2, .5, .1, { cast: false });
  });
  makeLamp(congo, -45.8, -29.4, R, { light: true });
  reg('congo', congo, [-51, 8.5, -30.8], 'Congo Square', 11);

  // ===== Crescent City Connection bridge =====
  const bridge = new THREE.Group(); root.add(bridge);
  const steel = std(0x558a76, { rough: .5, metal: .55 });
  const bz = 40;
  const ramp = box(bridge, std(0x5a625f), 42, 1.6, bz, 13, .5, 7.4); ramp.rotation.z = 0.27;
  box(bridge, std(0x565e5c), 67, 3.7, bz, 42, .55, 7.4);
  for (let x = 50; x < 86; x += 4) box(bridge, MATS.cream, x, 4.02, bz, 1.8, .06, .3, { cast: false });
  [55, 67, 79].forEach((x) => {
    cyl(bridge, std(0x7d7668), x, 1.4, bz - 2.4, 1.15, 4.6, {});
    cyl(bridge, std(0x7d7668), x, 1.4, bz + 2.4, 1.15, 4.6, {});
  });
  [-3.6, 3.6].forEach((dz) => {
    let prev = null;
    for (let i = 0; i <= 16; i++) {
      const t = i / 16, x = 47 + t * 39, y = 4.2 + Math.pow(Math.sin(t * Math.PI), .75) * 8.2;
      if (prev) {
        const mx = (x + prev.x) / 2, my = (y + prev.y) / 2;
        const seg = box(bridge, steel, mx, my, bz + dz, Math.hypot(x - prev.x, y - prev.y) + .2, .65, .45, { cast: false });
        seg.rotation.z = Math.atan2(y - prev.y, x - prev.x);
        cyl(bridge, steel, x, (y + 4) / 2, bz + dz, .11, Math.max(.5, y - 4), { cast: false });
      }
      prev = { x, y };
    }
  });
  reg('bridge', bridge, [66, 17, bz], 'Crescent City Bridge', 13);

  // ===== St. Louis Cemetery No. 1 (west strip) =====
  const cem = new THREE.Group(); cem.position.set(-73.5, 0, 20); root.add(cem);
  box(cem, tiledMat(TEX.sidewalk, 0xbfb096, 5, 12), 0, .05, 0, 15, .1, 29, { cast: false });
  const tombM = std(0xe9e2d2, { rough: .9 });
  const tombM2 = std(0xddd2bd, { rough: .9 });
  for (let rz = -12.5; rz <= 12.5; rz += 3.4) {
    for (let cx = -5.4; cx <= 5.5; cx += 3.6) {
      if (chance(.14)) continue;
      const t = new THREE.Group(); t.position.set(cx + rand(-.3, .3), 0, rz); t.rotation.y = rand(-.08, .08); cem.add(t);
      const kind = rng();
      if (kind < .55) { // oven vault: box with half-round-ish top
        box(t, chance(.5) ? tombM : tombM2, 0, .8, 0, 1.9, 1.6, 2.6);
        const cap = cyl(t, tombM, 0, 1.6, 0, 1.0, 2.6, { rx: Math.PI / 2, cast: false }); cap.scale.z = 2.6;
        plane(t, MATS.ironDark, 0, .75, 1.32, .8, 1.3, { cast: false });
      } else if (kind < .85) { // house tomb with pitched top + cross
        box(t, tombM, 0, .9, 0, 2.1, 1.8, 2.4);
        gableRoof(t, tombM2, 0, 1.8, 0, 2.3, .8, 2.6);
        box(t, tombM2, 0, 2.9, 0, .14, .8, .14, { cast: false });
        box(t, tombM2, 0, 3.0, 0, .62, .14, .14, { cast: false });
        plane(t, MATS.ironDark, 0, .8, 1.22, .7, 1.35, { cast: false });
      } else { // wall tomb
        box(t, tombM2, 0, 1.0, 0, 2.6, 2.0, .9);
        gableRoof(t, tombM, 0, 2.0, 0, 2.8, .55, 1.0);
        plane(t, MATS.ironDark, 0, 1.0, .47, 1.1, 1.5, { cast: false });
      }
    }
  }
  // central obelisk
  const ob = new THREE.Group(); ob.position.set(0, 0, 0); cem.add(ob);
  box(ob, tombM, 0, .8, 0, 2.6, 1.6, 2.6);
  const shaft = new THREE.Mesh(taperedCylGeo(.42, .68, 4), tombM);
  shaft.scale.y = 4.6; shaft.position.y = 3.9; shaft.rotation.y = Math.PI / 4; shaft.castShadow = true; ob.add(shaft);
  cone(ob, tombM, 0, 6.6, 0, .62, 1.0, { seg: 4 }).rotation.y = Math.PI / 4;
  // fence + gate + sign (east side)
  const fr = (x, z, len, ry) => plane(cem, railingMat, x, .8, z, len, 1.5, { ry, cast: false });
  fr(7.6, 0, 29, Math.PI / 2); fr(-7.6, 0, 29, Math.PI / 2);
  fr(0, -14.6, 15.4, 0); fr(0, 14.6, 15.4, 0);
  plane(cem, signMat('ST. LOUIS CEMETERY', { bg: '#241f1a', fg: '#e8dcc2', font: 38, sub: 'No. 1 • EST. 1789' }), 8, 2.2, 0, 4.4, 1.25, { ry: Math.PI / 2, cast: false });
  cyl(cem, MATS.ironDark, 7.9, 1.1, -1.6, .07, 2.2, { cast: false });
  cyl(cem, MATS.ironDark, 7.9, 1.1, 1.6, .07, 2.2, { cast: false });
  makeLiveOak(cem, -6.4, -13, 1.1, R);
  makePalm(cem, 6.6, 12.5, 1.05, R);
  reg('cemetery', cem, [-73.5, 10.5, 20], 'St. Louis Cemetery', 12);

  // ===== Bayou corner (northwest strip) =====
  const bayou = new THREE.Group(); root.add(bayou);
  const pond = sph(bayou, MATS.water, -74, .02, -36, 15, .3, 21, { cast: false });
  pond.receiveShadow = true;
  // cypress trees with long moss
  const cypress = (x, z, s) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); bayou.add(g);
    const trunk = new THREE.Mesh(taperedCylGeo(.3 * s, .62 * s, 8), std(0x6e5844, { rough: 1 }));
    trunk.scale.y = 3.6 * s; trunk.position.y = 1.8 * s; trunk.castShadow = true; g.add(trunk);
    cyl(g, std(0x6e5844), 0, .35, .9 * s, .22 * s, .8 * s, { cast: false });
    ico(g, MATS.leafC, 0, 4.3 * s, 0, 3.4 * s, { sy: .55 });
    ico(g, MATS.leafA, 1.4 * s, 3.8 * s, .6 * s, 2.2 * s, { sy: .55 });
    for (let i = 0; i < 7; i++) {
      const a = rand(0, 6.28);
      cone(g, MATS.moss, Math.cos(a) * rand(1.2, 2.2) * s, 2.8 * s, Math.sin(a) * rand(1.2, 2.2) * s, .14 * s, rand(1.6, 2.6) * s, { rz: Math.PI, cast: false });
    }
    for (let i = 0; i < 4; i++) cone(g, std(0x77604a), rand(-1.6, 1.6) * s, .4, rand(-1.6, 1.6) * s, .2, .9, { cast: false });
    return g;
  };
  cypress(-79, -43, 1.15); cypress(-69.5, -44, 1.0); cypress(-80, -28, 1.25); cypress(-68.8, -27.5, .9);
  // lily pads + flowers
  for (let i = 0; i < 12; i++) {
    const x = -74 + rand(-5, 5), z = -36 + rand(-8, 8);
    sph(bayou, MATS.leafB, x, .14, z, rand(.7, 1.2), .1, rand(.7, 1.2), { cast: false });
    if (chance(.5)) cone(bayou, std(0xf2a7c3, { rough: .6 }), x + .2, .32, z, .16, .3, { cast: false });
  }
  // boardwalk along the east bank
  for (let i = 0; i < 12; i++) {
    const z = -47 + i * 2, x = -67.6 + Math.sin(i * .7) * .7;
    box(bayou, MATS.wood, x, .5, z, 2.4, .16, 1.9, { ry: Math.sin(i * .7) * .4, cast: false });
    cyl(bayou, MATS.trunk, x - 1, .1, z, .11, 1.1, { cast: false });
    cyl(bayou, MATS.trunk, x + 1, .1, z, .11, 1.1, { cast: false });
  }
  // fishing shack on stilts
  const shack = new THREE.Group(); shack.position.set(-67.8, 0, -46.5); shack.rotation.y = -0.4; bayou.add(shack);
  [[-1.6, -1.2], [1.6, -1.2], [-1.6, 1.2], [1.6, 1.2]].forEach(([x, z]) => cyl(shack, MATS.trunk, x, .8, z, .16, 1.8, { cast: false }));
  box(shack, std(0x8a7355, { rough: 1 }), 0, 2.7, 0, 4.4, 2.2, 3.4);
  gableRoof(shack, std(0x6e6e6e, { rough: .6, metal: .4 }), 0, 3.8, 0, 5.0, 1.3, 3.9);
  plane(shack, MATS.shopTex, 0, 2.8, 1.72, 1.8, 1.3, { cast: false });
  box(shack, MATS.wood, 0, 1.72, 2.2, 4.2, .16, 1.3, { cast: false });
  // alligator on the mud bank
  const gator = new THREE.Group(); gator.position.set(-68.6, .18, -24.6); gator.rotation.y = 2.4; bayou.add(gator);
  const gatorM = std(0x44543a, { rough: .95 });
  sph(gator, gatorM, 0, .35, 0, 3.6, .75, 1.15);
  box(gator, gatorM, 2.1, .28, 0, 1.4, .45, .8, { cast: false });
  const tail = cone(gator, gatorM, -2.7, .3, 0, .5, 2.6, { rz: Math.PI / 2 - .12, cast: false }); tail.scale.z = .45;
  for (let i = 0; i < 6; i++) cone(gator, gatorM, -1.3 + i * .55, .72, 0, .16, .4, { cast: false });
  R.updaters.push((dt, t) => { gator.rotation.y = 2.4 + Math.sin(t * .18) * .05; });
  // turtles on a log
  const log = cyl(bayou, MATS.trunk, -72.5, .3, -31, .4, 4.4, { rz: Math.PI / 2, ry: .5, cast: false });
  void log;
  [[-73.2, -31.6], [-71.8, -30.2]].forEach(([x, z]) => {
    sph(bayou, std(0x5d6b3a), x, .62, z, .65, .42, .55, { cast: false });
    sph(bayou, std(0x7a8a52), x + .4, .55, z + .15, .3, .26, .3, { cast: false });
  });

  // river plaque label (no click) + Jackson label already done
  const riverLabel = makeLabel('Mississippi River');
  riverLabel.position.set(66, 7, -28); riverLabel.scale.set(14, 3.1, 1);
  R.labelsGroup.add(riverLabel);

  // tree sway registry may be created in city build; ensure exists
  if (R.swans) { /* already appended by city.js updater loop */ }
}
