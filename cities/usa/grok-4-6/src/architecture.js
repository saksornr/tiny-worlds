import * as THREE from 'three';
import { GEO, box, mesh, cyl, cone, group, hash, shareMat } from './utils.js';

function windowMat(mats, seed) {
  const lit = (seed * 13) % 7 !== 2;
  const mat = shareMat(lit ? 0xffd18a : 0x2a3644, {
    roughness: 0.35,
    metalness: 0.1,
    emissive: lit ? 0xffc978 : 0x101820,
    emissiveIntensity: 0
  });
  mats.windows.push(mat);
  return mat;
}

function lacePanel(mats, w, h, x, y, z, rotY = 0) {
  const p = mesh(GEO.plane, mats.ironLace, x, y, z, w, h, 1);
  p.rotation.y = rotY;
  p.castShadow = false;
  return p;
}

function beads(mats, x, y, z) {
  const g = group(x, y, z);
  const cols = [mats.beadP, mats.beadG, mats.beadY];
  const n = 6 + Math.floor(hash(x, z) * 4);
  for (let i = 0; i < n; i++) {
    const c = cols[i % 3];
    const b = mesh(GEO.sphereLo, c, Math.sin(i) * 0.04, -i * 0.09, 0, 0.045, 0.045, 0.045);
    b.castShadow = false;
    g.add(b);
  }
  g.userData.sway = 1;
  return g;
}

function fernBasket(mats, x, y, z) {
  const g = group(x, y, z);
  g.add(cyl(mats.woodDark, 0.12, 0.16, 0.12, 0, 0, 0));
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    const leaf = mesh(GEO.sphereLo, mats.fern, Math.cos(a) * 0.12, 0.08, Math.sin(a) * 0.12, 0.1, 0.16, 0.06);
    leaf.castShadow = false;
    g.add(leaf);
  }
  g.add(mesh(GEO.sphereLo, mats.leaf, 0, 0.12, 0, 0.16, 0.1, 0.16));
  g.userData.sway = 0.6;
  return g;
}

export function createTownhouse(mats, spec) {
  const {
    width = 3.4,
    depth = 4.4,
    floors = 3,
    seed = 1,
    gallery = true,
    pitched = false
  } = spec;
  const g = group();
  const floorH = 1.28;
  const bodyH = floors * floorH + 0.25;
  const facade = mats.town[Math.floor(hash(seed, 1) * mats.town.length)];
  const shut = mats.shutter[Math.floor(hash(seed, 2) * mats.shutter.length)];

  g.add(box(facade, width, bodyH, depth, 0, bodyH / 2, 0));

  if (pitched) {
    const roof = mesh(GEO.box, mats.roofTile, 0, bodyH + 0.45, 0, width + 0.15, 0.18, depth + 0.2);
    roof.rotation.z = 0;
    g.add(roof);
    const pitch = mesh(GEO.box, mats.roofTile, 0, bodyH + 0.7, 0, width * 0.7, 0.5, depth + 0.05);
    pitch.rotation.z = 0.35;
    g.add(pitch);
    const pitch2 = mesh(GEO.box, mats.roofTile, 0, bodyH + 0.7, 0, width * 0.7, 0.5, depth + 0.05);
    pitch2.rotation.z = -0.35;
    g.add(pitch2);
  } else {
    g.add(box(mats.stone, width + 0.12, 0.22, depth + 0.12, 0, bodyH + 0.08, 0));
    g.add(box(mats.roofTile, width - 0.2, 0.08, depth - 0.2, 0, bodyH + 0.22, 0));
  }

  if (hash(seed, 9) > 0.35) {
    g.add(box(mats.brick, 0.28, 0.7, 0.28, width * 0.28, bodyH + 0.55, -depth * 0.2));
  }

  const bays = Math.max(2, Math.round(width / 1.15));
  const bayW = width / bays;
  for (let f = 0; f < floors; f++) {
    for (let b = 0; b < bays; b++) {
      const wx = -width / 2 + bayW * (b + 0.5);
      const wy = 0.55 + f * floorH;
      const wz = depth / 2 + 0.02;
      if (f === 0 && b === Math.floor(bays / 2)) {
        g.add(box(mats.woodDark, 0.55, 1.05, 0.08, wx, 0.62, wz));
        g.add(box(mats.brass, 0.06, 0.06, 0.06, wx + 0.18, 0.62, wz + 0.06));
        g.add(box(mats.stone, 0.9, 0.12, 0.5, wx, 0.06, wz + 0.15));
      } else {
        const wm = windowMat(mats, seed + f * 10 + b);
        g.add(box(wm, 0.42, 0.62, 0.06, wx, wy, wz));
        g.add(box(shut, 0.1, 0.64, 0.05, wx - 0.28, wy, wz + 0.01));
        g.add(box(shut, 0.1, 0.64, 0.05, wx + 0.28, wy, wz + 0.01));
        g.add(box(mats.white, 0.48, 0.05, 0.07, wx, wy + 0.36, wz + 0.01));
      }
    }
  }

  if (gallery) {
    for (let f = 1; f < floors; f++) {
      const gy = f * floorH + 0.05;
      g.add(box(mats.wood, width + 0.15, 0.07, 0.7, 0, gy, depth / 2 + 0.28));
      g.add(lacePanel(mats, width * 0.96, 0.55, 0, gy + 0.32, depth / 2 + 0.62, 0));
      const posts = bays + 1;
      for (let i = 0; i < posts; i++) {
        const px = -width / 2 + (i * width) / (posts - 1);
        g.add(cyl(mats.iron, 0.035, 0.035, floorH * 0.95, px, gy - floorH * 0.42, depth / 2 + 0.55));
      }
      if (hash(seed, f) > 0.4) {
        g.add(fernBasket(mats, -width * 0.28, gy + 0.1, depth / 2 + 0.45));
      }
      if (hash(seed, f + 4) > 0.5) {
        g.add(beads(mats, width * 0.3, gy + 0.55, depth / 2 + 0.62));
      }
    }
  }

  const lamp = group(width * 0.42, 1.55, depth / 2 + 0.2);
  lamp.add(cyl(mats.iron, 0.03, 0.03, 0.35, 0, 0, 0));
  lamp.add(mesh(GEO.sphereLo, mats.lampGlow, 0, 0.22, 0, 0.08, 0.1, 0.08));
  g.add(lamp);

  return g;
}

export function createCathedral(mats, tex) {
  const g = group(0, 0, -16.5);
  const plaster = mats.stuccoCream;
  const trim = mats.white;
  const slate = mats.slate;

  g.add(box(plaster, 9.4, 6.2, 7.2, 0, 3.1, 0));
  g.add(box(plaster, 10, 0.35, 7.6, 0, 6.35, 0));

  g.add(box(plaster, 3.4, 5.4, 3.4, 0, 8.9, 0.2));
  g.add(cone(slate, 1.7, 5.2, 0, 14.2, 0.2));
  g.add(box(trim, 0.08, 0.7, 0.08, 0, 16.95, 0.2));
  g.add(box(trim, 0.32, 0.08, 0.08, 0, 17.2, 0.2));

  g.add(box(plaster, 2.5, 7.2, 2.5, -3.55, 6.8, 0.15));
  g.add(box(plaster, 2.5, 7.2, 2.5, 3.55, 6.8, 0.15));
  g.add(cone(slate, 1.2, 3.1, -3.55, 11.55, 0.15));
  g.add(cone(slate, 1.2, 3.1, 3.55, 11.55, 0.15));
  g.add(box(trim, 0.06, 0.5, 0.06, -3.55, 13.2, 0.15));
  g.add(box(trim, 0.22, 0.06, 0.06, -3.55, 13.4, 0.15));
  g.add(box(trim, 0.06, 0.5, 0.06, 3.55, 13.2, 0.15));
  g.add(box(trim, 0.22, 0.06, 0.06, 3.55, 13.4, 0.15));

  [-2.4, 0, 2.4].forEach((x, i) => {
    g.add(box(mats.woodDark, 1.15, 2.1, 0.2, x, 1.2, 3.7));
    const arch = mesh(GEO.cyl, mats.woodDark, x, 2.25, 3.7, 0.58, 0.2, 0.58);
    arch.rotation.x = Math.PI / 2;
    g.add(arch);
    g.add(box(plaster, 1.35, 0.18, 0.25, x, 2.85, 3.72));
    if (i === 1) {
      g.add(box(mats.gold, 0.18, 0.18, 0.08, x, 1.5, 3.82));
    }
  });

  g.add(box(mats.stone, 11.2, 0.28, 3.2, 0, 0.14, 4.6));
  g.add(box(mats.stone, 10.2, 0.22, 1.6, 0, 0.34, 5.4));
  g.add(box(mats.stone, 8.6, 0.18, 1.1, 0, 0.5, 6.0));

  const clock = mesh(GEO.plane, mats.clock, 0, 9.3, 1.95, 1.15, 1.15, 1);
  clock.castShadow = false;
  g.add(clock);

  [-3.55, 3.55, 0].forEach((x, i) => {
    const y = i === 2 ? 10.4 : 8.6;
    const z = 1.42;
    const w = windowMat(mats, 40 + i);
    g.add(box(w, 0.55, 1.15, 0.08, x, y, z));
    g.add(box(trim, 0.7, 0.08, 0.1, x, y + 0.7, z));
  });

  for (let i = 0; i < 5; i++) {
    g.add(cyl(plaster, 0.16, 0.16, 6.2, -4.4 + i * 2.2, 3.1, 3.55));
  }

  g.add(box(mats.gold, 0.7, 0.08, 0.08, 0, 7.4, 3.7));
  const fleur = mesh(GEO.plane, mats.fleur, 0, 5.55, 3.78, 0.85, 0.85, 1);
  fleur.castShadow = false;
  g.add(fleur);
  g.userData.landmark = 'cathedral';
  return g;
}

export function createSpanishPair(mats, x, name) {
  const g = group(x, 0, -16.2);
  g.add(box(mats.stuccoWarm, 5.6, 5.4, 6.2, 0, 2.7, 0));
  g.add(box(mats.slate, 6.0, 0.3, 6.6, 0, 5.55, 0));
  g.add(cyl(mats.stuccoCream, 0.9, 0.9, 1.4, 0, 6.5, -0.4));
  g.add(cone(mats.slate, 1.05, 1.6, 0, 7.55, -0.4));
  g.add(box(mats.woodDark, 1.2, 2.0, 0.16, 0, 1.1, 3.18));
  [-1.5, 1.5].forEach((wx, i) => {
    g.add(box(windowMat(mats, 70 + Math.abs(x) + i), 0.7, 1.1, 0.08, wx, 3.4, 3.16));
  });
  g.add(box(mats.stone, 6.2, 0.2, 1.4, 0, 0.1, 3.6));
  g.userData.label = name;
  return g;
}

export function createPontalba(mats, x, facing) {
  const g = group(x, 0, -1);
  const len = 22;
  const depth = 4.8;
  const floors = 4;
  const h = floors * 1.22;
  g.add(box(mats.brick, depth, h, len, 0, h / 2, 0));
  g.add(box(mats.slate, depth + 0.2, 0.2, len + 0.2, 0, h + 0.08, 0));

  const face = facing;
  const zFace = 0;
  const xFace = (depth / 2 + 0.02) * face;

  for (let f = 0; f < floors; f++) {
    for (let i = 0; i < 9; i++) {
      const z = -len / 2 + 1.2 + i * 2.35;
      const y = 0.55 + f * 1.22;
      if (f === 0 && i % 3 === 1) {
        g.add(box(mats.woodDark, 0.08, 1.05, 0.5, xFace, 0.62, z));
      } else {
        g.add(box(windowMat(mats, 90 + i + f * 9), 0.08, 0.55, 0.38, xFace, y, z));
      }
    }
    if (f >= 1) {
      g.add(box(mats.iron, 0.7, 0.06, len + 0.1, xFace + 0.3 * face, f * 1.22, 0));
      g.add(lacePanel(mats, len * 0.98, 0.5, xFace + 0.55 * face, f * 1.22 + 0.28, 0, Math.PI / 2));
      for (let p = 0; p < 10; p++) {
        const z = -len / 2 + p * (len / 9);
        g.add(cyl(mats.iron, 0.03, 0.03, 1.15, xFace + 0.45 * face, f * 1.22 - 0.55, z));
      }
    }
  }

  [-8, 0, 8].forEach((z) => g.add(fernBasket(mats, xFace + 0.4 * face, 2.55, z)));
  [-6, 4].forEach((z) => g.add(beads(mats, xFace + 0.58 * face, 3.9, z)));
  return g;
}

export function createCafeDuMonde(mats, tex) {
  const g = group(6.5, 0, 13.2);
  g.add(box(mats.white, 9.2, 3.6, 5.2, 0, 1.8, 0));
  g.add(box(mats.greenPaint, 9.5, 0.18, 5.4, 0, 3.7, 0));
  const awning = mesh(GEO.box, mats.awning, 0, 2.85, 2.7, 9.0, 0.12, 2.2);
  awning.rotation.x = -0.35;
  g.add(awning);
  g.add(box(mats.cafeSign, 3.6, 1.15, 0.08, 0, 3.45, 2.85));

  for (let i = 0; i < 5; i++) {
    g.add(box(windowMat(mats, 120 + i), 0.7, 0.9, 0.08, -3.2 + i * 1.6, 1.7, 2.65));
  }
  g.add(box(mats.woodDark, 1.1, 1.5, 0.1, -3.6, 0.85, 2.66));

  const patio = group(0, 0, 4.2);
  for (let i = 0; i < 6; i++) {
    const tx = -3.4 + (i % 3) * 3.2;
    const tz = Math.floor(i / 3) * 2.1;
    patio.add(cyl(mats.white, 0.55, 0.55, 0.06, tx, 0.72, tz));
    patio.add(cyl(mats.iron, 0.05, 0.05, 0.72, tx, 0.36, tz));
    [-0.45, 0.45].forEach((dx) => {
      const chair = group(tx + dx, 0, tz);
      chair.add(box(mats.iron, 0.32, 0.05, 0.32, 0, 0.42, 0));
      chair.add(box(mats.iron, 0.32, 0.28, 0.04, 0, 0.62, -0.14));
      patio.add(chair);
    });
    patio.add(cyl(mats.white, 0.08, 0.07, 0.1, tx, 0.8, tz));
    patio.add(cyl(mats.gold, 0.05, 0.05, 0.07, tx + 0.16, 0.78, tz + 0.1));
  }
  g.add(patio);
  g.userData.steam = patio.position.clone().add(new THREE.Vector3(6.5, 1.2, 17.4));
  return g;
}

export function createJazzClub(mats) {
  const g = group(-21.5, 0, 2);
  g.add(box(mats.town[9], 4.4, 5.2, 6.8, 0, 2.6, 0));
  g.add(box(mats.slate, 4.6, 0.2, 7, 0, 5.3, 0));
  g.add(box(mats.jazz, 2.4, 1.6, 0.08, 0, 3.6, 3.45));
  g.add(box(mats.woodDark, 1.2, 1.6, 0.1, 0, 0.9, 3.45));
  g.add(lacePanel(mats, 4.2, 0.7, 0, 2.4, 3.5));
  g.add(box(mats.iron, 4.3, 0.08, 0.7, 0, 2.05, 3.35));
  [-1.2, 1.2].forEach((x) => g.add(box(windowMat(mats, 200 + x), 0.7, 0.9, 0.08, x, 1.7, 3.44)));
  const neon = mesh(GEO.sphereLo, mats.lampGlow, 0, 4.6, 3.5, 0.12, 0.12, 0.12);
  neon.castShadow = false;
  g.add(neon);
  return g;
}

export function createCourtyardHouse(mats) {
  const g = group(22, 0, -6);
  g.add(box(mats.town[6], 7.5, 4.6, 1.6, 0, 2.3, -3.4));
  g.add(box(mats.town[0], 1.6, 4.6, 7.5, -3.0, 2.3, 0.4));
  g.add(box(mats.town[4], 1.6, 4.6, 7.5, 3.0, 2.3, 0.4));
  g.add(box(mats.stone, 5.2, 0.08, 5.2, 0, 0.04, 0.2));
  g.add(cyl(mats.stone, 0.7, 0.7, 0.18, 0, 0.2, 0.2));
  g.add(cyl(mats.stone, 0.18, 0.18, 0.7, 0, 0.55, 0.2));
  const water = mesh(GEO.disc, mats.water, 0, 0.32, 0.2, 0.55, 0.55, 0.55);
  water.rotation.x = -Math.PI / 2;
  water.userData.fountain = true;
  g.add(water);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    g.add(mesh(GEO.sphereLo, mats.leaf, Math.cos(a) * 1.6, 0.7, Math.sin(a) * 1.6, 0.5, 0.7, 0.35));
  }
  g.add(box(mats.woodDark, 1.1, 1.8, 0.1, 0, 0.95, -2.55));
  const wash = group(-1.6, 2.2, -2.6);
  for (let i = 0; i < 4; i++) {
    wash.add(box(mats.cloth[i], 0.5, 0.7, 0.04, i * 0.55, 0, 0));
  }
  wash.userData.sway = 0.8;
  g.add(wash);
  return g;
}

export function createShotgunRow(mats) {
  const g = group(-8, 0, -28);
  const colors = [0, 2, 5, 7, 1];
  colors.forEach((ci, i) => {
    const house = group(i * 4.1, 0, 0);
    house.add(box(mats.town[ci], 3.2, 2.6, 7.5, 0, 1.3, 0));
    house.add(box(mats.roofTile, 3.5, 0.18, 7.8, 0, 2.75, 0));
    house.add(box(mats.woodDark, 0.7, 1.3, 0.08, 0, 0.75, 3.8));
    house.add(box(windowMat(mats, 300 + i), 0.5, 0.7, 0.08, -1.0, 1.5, 3.8));
    house.add(box(windowMat(mats, 310 + i), 0.5, 0.7, 0.08, 1.0, 1.5, 3.8));
    house.add(box(mats.wood, 3.3, 0.08, 1.2, 0, 1.7, 4.2));
    house.add(lacePanel(mats, 3.1, 0.45, 0, 1.95, 4.7));
    house.add(cyl(mats.white, 0.07, 0.07, 1.7, -1.4, 0.85, 4.5));
    house.add(cyl(mats.white, 0.07, 0.07, 1.7, 1.4, 0.85, 4.5));
    g.add(house);
  });
  return g;
}

export function createJacksonSquare(mats) {
  const g = group(0, 0, -1.2);
  g.add(box(mats.grass, 16.4, 0.06, 14.6, 0, 0.03, 0));
  g.add(box(mats.stone, 2.2, 0.08, 14.6, 0, 0.05, 0));
  g.add(box(mats.stone, 16.4, 0.08, 2.0, 0, 0.05, 0));

  const statue = group(0, 0, 0.2);
  statue.add(box(mats.stone, 1.6, 0.35, 1.6, 0, 0.22, 0));
  statue.add(box(mats.stone, 1.1, 0.7, 1.1, 0, 0.75, 0));
  statue.add(box(mats.gold, 0.9, 0.08, 0.04, 0, 0.7, 0.56));
  const horse = group(0, 1.15, 0);
  horse.add(box(mats.iron, 0.28, 0.45, 0.9, 0, 0.55, 0));
  horse.add(mesh(GEO.sphereLo, mats.iron, 0, 0.7, 0.5, 0.16, 0.16, 0.18));
  horse.add(box(mats.iron, 0.08, 0.45, 0.08, -0.12, 0.2, 0.28));
  horse.add(box(mats.iron, 0.08, 0.45, 0.08, 0.12, 0.2, 0.28));
  horse.add(box(mats.iron, 0.08, 0.4, 0.08, -0.12, 0.22, -0.32));
  horse.add(box(mats.iron, 0.08, 0.5, 0.08, 0.12, 0.28, -0.32));
  horse.add(box(mats.iron, 0.06, 0.08, 0.35, 0, 0.5, -0.55));
  const rider = group(0, 0.95, -0.05);
  rider.add(box(mats.iron, 0.22, 0.35, 0.16, 0, 0, 0));
  rider.add(mesh(GEO.sphereLo, mats.iron, 0, 0.28, 0.02, 0.1, 0.1, 0.1));
  rider.add(box(mats.iron, 0.22, 0.12, 0.22, 0, 0.42, 0));
  horse.add(rider);
  statue.add(horse);
  g.add(statue);

  const fenceH = 0.7;
  const makeFence = (len, x, z, rot) => {
    const f = group(x, 0, z);
    f.rotation.y = rot;
    const posts = Math.round(len / 0.55);
    for (let i = 0; i <= posts; i++) {
      const px = -len / 2 + i * (len / posts);
      f.add(box(mats.iron, 0.05, fenceH, 0.05, px, fenceH / 2, 0));
      f.add(cone(mats.iron, 0.035, 0.12, px, fenceH + 0.06, 0));
    }
    f.add(box(mats.iron, len, 0.03, 0.03, 0, 0.22, 0));
    f.add(box(mats.iron, len, 0.03, 0.03, 0, 0.48, 0));
    return f;
  };
  g.add(makeFence(15.6, 0, -7.3, 0));
  g.add(makeFence(15.6, 0, 7.3, 0));
  g.add(makeFence(13.6, -8.2, 0, Math.PI / 2));
  g.add(makeFence(13.6, 8.2, 0, Math.PI / 2));

  [[0, -7.3], [0, 7.3], [-8.2, 0], [8.2, 0]].forEach(([x, z], i) => {
    const gate = group(x, 0, z);
    gate.add(box(mats.iron, i < 2 ? 1.6 : 0.08, 1.15, i < 2 ? 0.08 : 1.6, 0, 0.58, 0));
    gate.add(box(mats.gold, i < 2 ? 0.3 : 0.08, 0.08, i < 2 ? 0.08 : 0.3, 0, 1.1, 0));
    g.add(gate);
  });

  return g;
}

export function streetLamp(mats, x, z) {
  const g = group(x, 0, z);
  g.add(cyl(mats.iron, 0.07, 0.12, 0.12, 0, 0.06, 0));
  g.add(cyl(mats.iron, 0.04, 0.045, 2.15, 0, 1.15, 0));
  g.add(cyl(mats.iron, 0.08, 0.08, 0.08, 0, 2.25, 0));
  const glass = mesh(GEO.sphere, mats.lampGlow, 0, 2.48, 0, 0.16, 0.2, 0.16);
  glass.castShadow = false;
  g.add(glass);
  return g;
}

export function streetSign(mats, texMap, x, z, rot = 0) {
  const g = group(x, 0, z);
  g.rotation.y = rot;
  g.add(cyl(mats.iron, 0.04, 0.04, 2.3, 0, 1.15, 0));
  const sign = mesh(GEO.plane, shareMat(0xffffff, { map: texMap, roughness: 0.5, side: THREE.DoubleSide }), 0.55, 2.15, 0, 1.45, 0.7, 1);
  sign.castShadow = false;
  g.add(sign);
  return g;
}

export function hydrant(mats, x, z) {
  const g = group(x, 0, z);
  g.add(cyl(mats.red, 0.1, 0.12, 0.42, 0, 0.22, 0));
  g.add(cyl(mats.red, 0.07, 0.07, 0.16, 0, 0.48, 0));
  g.add(box(mats.red, 0.22, 0.06, 0.06, 0, 0.32, 0));
  return g;
}

export function bench(mats, x, z, rot = 0) {
  const g = group(x, 0, z);
  g.rotation.y = rot;
  g.add(box(mats.wood, 1.15, 0.06, 0.34, 0, 0.38, 0));
  g.add(box(mats.wood, 1.15, 0.28, 0.05, 0, 0.55, -0.16));
  g.add(box(mats.iron, 0.06, 0.38, 0.3, -0.46, 0.19, 0));
  g.add(box(mats.iron, 0.06, 0.38, 0.3, 0.46, 0.19, 0));
  return g;
}

export function easel(mats, which, x, z, rot) {
  const g = group(x, 0, z);
  g.rotation.y = rot;
  g.add(box(mats.wood, 0.06, 1.2, 0.06, -0.22, 0.6, 0));
  g.add(box(mats.wood, 0.06, 1.2, 0.06, 0.22, 0.6, 0));
  g.add(box(mats.wood, 0.06, 0.9, 0.06, 0, 0.5, -0.25));
  g.add(box(which === 0 ? mats.canvasA : mats.canvasB, 0.7, 0.55, 0.04, 0, 0.85, 0.02));
  return g;
}

export function buildStreetFurniture(mats, tex) {
  const g = group();
  const lamps = [];
  const lampSpots = [
    [-10, 8.5], [10, 8.5], [-10, -8.8], [10, -8.8],
    [-18, -1], [18, -1], [-18, 12], [18, 12],
    [-6, 16], [8, 16], [-24, -10], [-24, 8],
    [0, 10.5], [-14, -18], [14, -18], [26, 4],
    [-8, -22], [4, 20]
  ];
  lampSpots.forEach(([x, z], i) => {
    const l = streetLamp(mats, x, z);
    if (i % 3 === 0) {
      const light = new THREE.PointLight(0xffcc77, 0, 8, 2);
      light.position.y = 2.45;
      l.add(light);
      l.userData.lampLight = light;
    }
    g.add(l);
    lamps.push(l);
  });

  g.add(streetSign(mats, tex.street.royal, -11.5, -9.2, 0));
  g.add(streetSign(mats, tex.street.bourbon, -19.2, 8.2, Math.PI / 2));
  g.add(streetSign(mats, tex.street.chartres, 10.8, -9.2, 0));
  g.add(streetSign(mats, tex.street.decatur, 2, 11.2, 0));
  g.add(streetSign(mats, tex.street.canal, -24.5, -1, Math.PI / 2));
  g.add(streetSign(mats, tex.street.stann, 11, 7.4, Math.PI / 2));

  g.add(bench(mats, -4.5, 9.6, 0.1));
  g.add(bench(mats, 4.8, 9.8, -0.1));
  g.add(bench(mats, -3.2, -6.2, 0));
  g.add(bench(mats, 3.4, -6.2, 0));
  g.add(bench(mats, -12, 15.5, Math.PI / 2));

  g.add(hydrant(mats, -9.4, 10.2));
  g.add(hydrant(mats, 12.2, 7.5));
  g.add(hydrant(mats, -20.5, 4.2));

  g.add(easel(mats, 0, -4.6, 3.4, 0.6));
  g.add(easel(mats, 1, 5.1, 4.2, -0.5));
  g.add(easel(mats, 0, 3.2, -5.4, 3.0));

  const banner = group(-21.5, 4.4, 6.5);
  for (let i = 0; i < 10; i++) {
    const col = [mats.beadP, mats.beadG, mats.beadY][i % 3];
    banner.add(box(col, 0.7, 0.9, 0.04, 0, 0, i * 0.85));
  }
  banner.userData.sway = 0.4;
  g.add(banner);

  const motto = mesh(GEO.plane, mats.motto, -19.6, 5.6, 2.2, 6.4, 0.7, 1);
  motto.rotation.y = Math.PI / 2;
  motto.userData.sway = 0.15;
  g.add(motto);

  return { group: g, lamps };
}

export function buildTownBlocks(mats) {
  const g = group();
  const west = [
    { x: -18.2, z: -8.5, rot: Math.PI / 2, w: 3.2, f: 3, s: 1 },
    { x: -18.2, z: -4.8, rot: Math.PI / 2, w: 3.0, f: 4, s: 2 },
    { x: -18.2, z: -1.2, rot: Math.PI / 2, w: 3.6, f: 3, s: 3 },
    { x: -18.2, z: 2.6, rot: Math.PI / 2, w: 3.1, f: 3, s: 4 },
    { x: -18.2, z: 6.2, rot: Math.PI / 2, w: 3.4, f: 4, s: 5 },
    { x: -18.2, z: 10.2, rot: Math.PI / 2, w: 3.3, f: 3, s: 6 }
  ];
  west.forEach((b) => {
    const h = createTownhouse(mats, { width: b.w, floors: b.f, seed: b.s, depth: 4.0 });
    h.position.set(b.x, 0, b.z);
    h.rotation.y = b.rot;
    g.add(h);
  });

  const east = [
    { z: -8.8, s: 11, f: 3, w: 3.3 },
    { z: -5.0, s: 12, f: 4, w: 3.5 },
    { z: -1.2, s: 13, f: 3, w: 3.0 },
    { z: 2.6, s: 14, f: 3, w: 3.4 },
    { z: 6.4, s: 15, f: 4, w: 3.2 },
    { z: 10.2, s: 16, f: 3, w: 3.6 }
  ];
  east.forEach((b) => {
    const h = createTownhouse(mats, { width: b.w, floors: b.f, seed: b.s, depth: 4.1, pitched: hash(b.s) > 0.7 });
    h.position.set(18.4, 0, b.z);
    h.rotation.y = -Math.PI / 2;
    g.add(h);
  });

  const north = [
    { x: -12.5, s: 21, f: 3 },
    { x: -8.8, s: 22, f: 4 },
    { x: 8.6, s: 23, f: 3 },
    { x: 12.4, s: 24, f: 3 }
  ];
  north.forEach((b) => {
    const h = createTownhouse(mats, { width: 3.4, floors: b.f, seed: b.s, depth: 4.0 });
    h.position.set(b.x, 0, -22.6);
    g.add(h);
  });

  const riverfront = [
    { x: -10, s: 31, f: 2, w: 4.2 },
    { x: -4.5, s: 32, f: 2, w: 3.6 },
    { x: 14.5, s: 33, f: 3, w: 3.8 }
  ];
  riverfront.forEach((b) => {
    const h = createTownhouse(mats, { width: b.w, floors: b.f, seed: b.s, depth: 4.2, gallery: true });
    h.position.set(b.x, 0, 13.4);
    g.add(h);
  });

  const canal = [
    { z: -22, s: 41 },
    { z: -17, s: 42 },
    { z: 14, s: 43 },
    { z: 18.5, s: 44 }
  ];
  canal.forEach((b) => {
    const h = createTownhouse(mats, { width: 3.5, floors: 3, seed: b.s, depth: 4.4 });
    h.position.set(-29.2, 0, b.z);
    h.rotation.y = Math.PI / 2;
    g.add(h);
  });

  const marigny = [
    { x: 26.5, z: -14, s: 51, f: 3 },
    { x: 26.5, z: -10, s: 52, f: 2 },
    { x: 26.5, z: -6, s: 53, f: 3 },
    { x: 26.5, z: 8, s: 54, f: 3 },
    { x: 26.5, z: 12, s: 55, f: 2 }
  ];
  marigny.forEach((b) => {
    const h = createTownhouse(mats, { width: 3.3, floors: b.f, seed: b.s, depth: 4.0, pitched: true });
    h.position.set(b.x, 0, b.z);
    h.rotation.y = -Math.PI / 2;
    g.add(h);
  });

  return g;
}

export function createLuckyDogCart(mats) {
  const g = group(-6.8, 0, 11.6);
  g.add(box(mats.red, 0.9, 0.7, 1.6, 0, 0.85, 0));
  g.add(box(mats.white, 0.94, 0.08, 1.64, 0, 1.22, 0));
  g.add(box(mats.beadY, 0.7, 0.28, 0.06, 0, 1.42, 0.82));
  g.add(cyl(mats.iron, 0.16, 0.16, 0.08, 0.35, 0.18, 0.45, 0, Math.PI / 2));
  g.add(cyl(mats.iron, 0.16, 0.16, 0.08, -0.35, 0.18, 0.45, 0, Math.PI / 2));
  g.add(cyl(mats.iron, 0.16, 0.16, 0.08, 0.35, 0.18, -0.45, 0, Math.PI / 2));
  g.add(cyl(mats.iron, 0.16, 0.16, 0.08, -0.35, 0.18, -0.45, 0, Math.PI / 2));
  g.add(box(mats.gold, 0.12, 0.35, 0.12, 0.2, 1.4, 0.2));
  g.add(cone(mats.white, 0.18, 0.12, 0.2, 1.62, 0.2));
  return g;
}

export function createTarotTable(mats) {
  const g = group(-6.2, 0, 1.8);
  g.add(cyl(mats.wood, 0.45, 0.45, 0.06, 0, 0.72, 0));
  g.add(cyl(mats.iron, 0.05, 0.05, 0.72, 0, 0.36, 0));
  g.add(box(mats.beadP, 0.22, 0.02, 0.14, 0.12, 0.78, 0.05));
  g.add(box(mats.beadY, 0.22, 0.02, 0.14, -0.08, 0.78, -0.08));
  g.add(mesh(GEO.sphereLo, mats.gold, 0, 0.86, 0.16, 0.06, 0.06, 0.06));
  return g;
}

export function createCrawfishBoil(mats) {
  const g = group(22.4, 0, -0.6);
  g.add(cyl(mats.iron, 0.38, 0.4, 0.45, 0, 0.4, 0));
  g.add(cyl(mats.red, 0.36, 0.36, 0.08, 0, 0.64, 0));
  g.add(mesh(GEO.sphereLo, mats.red, 0.12, 0.7, 0.05, 0.08, 0.05, 0.12));
  g.add(mesh(GEO.sphereLo, mats.red, -0.1, 0.7, -0.08, 0.07, 0.05, 0.1));
  g.add(mesh(GEO.sphereLo, mats.red, 0.02, 0.72, 0.14, 0.06, 0.04, 0.1));
  g.add(box(mats.wood, 1.4, 0.05, 0.9, 0, 0.16, 0.7));
  return g;
}

export function createCeilingFan(mats, x, y, z) {
  const g = group(x, y, z);
  g.add(cyl(mats.iron, 0.02, 0.02, 0.25, 0, 0.1, 0));
  const blades = group(0, 0, 0);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    blades.add(box(mats.wood, 0.7, 0.03, 0.12, Math.cos(a) * 0.35, 0, Math.sin(a) * 0.35));
  }
  g.add(blades);
  g.userData.blades = blades;
  return g;
}

export function createTrolleyWire(mats) {
  const g = group(-24.2, 4.1, 0);
  g.add(box(mats.iron, 0.04, 0.04, 48, 0, 0, -2));
  for (let z = -22; z <= 20; z += 6) {
    g.add(cyl(mats.iron, 0.05, 0.05, 4.1, 1.6, -2.0, z));
    g.add(box(mats.iron, 1.7, 0.04, 0.04, 0.8, 0, z));
  }
  return g;
}

export function createFlowerCart(mats) {
  const g = group(10.5, 0, 10.8);
  g.add(box(mats.wood, 0.9, 0.5, 1.3, 0, 0.55, 0));
  const cols = [mats.beadP, mats.beadY, mats.red, mats.town[0], mats.town[1]];
  for (let i = 0; i < 12; i++) {
    const x = ((i % 4) - 1.5) * 0.18;
    const z = (Math.floor(i / 4) - 1) * 0.28;
    g.add(mesh(GEO.sphereLo, cols[i % cols.length], x, 0.95, z, 0.12, 0.14, 0.12));
  }
  g.add(cyl(mats.iron, 0.12, 0.12, 0.08, 0.4, 0.16, 0.4, 0, Math.PI / 2));
  g.add(cyl(mats.iron, 0.12, 0.12, 0.08, -0.4, 0.16, 0.4, 0, Math.PI / 2));
  return g;
}
