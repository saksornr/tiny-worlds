import * as THREE from 'three';
import { C, Rng, RIVER_HALF, box, cyl, sph, shadow, mat, vary } from './lib.js';
import { bannerTexture, plaqueTexture } from './textures.js';

export function createTown(materials) {
  const { mats, glowSpriteMat } = materials;
  const rng = new Rng(7);
  const group = new THREE.Group();
  group.name = 'town';

  const lanternAnchors = [];
  const windows = [];
  const laundry = [];

  const hongqiao = createHongqiao(mats, glowSpriteMat, lanternAnchors);
  group.add(hongqiao);

  const stoneBridge = createStoneBridge(mats);
  stoneBridge.position.set(18.5, 0, 0);
  group.add(stoneBridge);

  const gate = createGate(mats, lanternAnchors);
  gate.position.set(-32.5, 0, -7.2);
  group.add(gate);

  const pagoda = createPagoda(mats, lanternAnchors, windows);
  pagoda.position.set(24.5, 1.6, 16.4);
  group.add(pagoda);

  const temple = createTemple(mats, lanternAnchors);
  temple.position.set(-20, 0.3, 14.5);
  group.add(temple);

  const pavilion = createPavilion(mats);
  pavilion.position.set(-16, 1.4, -16.5);
  group.add(pavilion);

  placeHouses(group, mats, rng, lanternAnchors, windows, laundry);
  group.add(createWalkRailings(mats));
  group.add(createStreetLanterns(mats, glowSpriteMat, lanternAnchors, rng));
  group.add(createStalls(mats, rng, lanternAnchors));
  group.add(createDocks(mats, rng));
  group.add(createSteps(mats));
  group.add(createSquare(mats));
  group.add(createLions(mats));
  group.add(createDecor(mats, rng));
  group.add(createLanternStrings(mats, lanternAnchors, rng));

  return { group, lanternAnchors, windows, laundry };
}

function roofMesh(w, d, h, mats, colorHex) {
  const g = new THREE.Group();
  const shape = new THREE.Shape();
  const hw = w / 2 + 0.22;
  shape.moveTo(-hw, 0);
  shape.quadraticCurveTo(-hw * 0.25, h * 0.62, 0, h);
  shape.quadraticCurveTo(hw * 0.25, h * 0.62, hw, 0);
  shape.lineTo(hw - 0.08, -0.05);
  shape.quadraticCurveTo(0, h - 0.12, -hw + 0.08, -0.05);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: d + 0.35, bevelEnabled: false, steps: 1 });
  geo.translate(0, 0, -(d + 0.35) / 2);
  const roof = shadow(new THREE.Mesh(
    geo,
    mats.roof.clone(),
  ));
  roof.material.color = new THREE.Color(colorHex || 0x9aa0aa);
  g.add(roof);

  const ridge = box(0.1, 0.08, d + 0.3, mats.gold);
  ridge.position.y = h + 0.02;
  g.add(ridge);

  for (const sx of [-1, 1]) {
    const upturn = box(0.28, 0.08, 0.18, mats.roof);
    upturn.position.set(sx * (hw - 0.05), 0.12, d / 2 + 0.05);
    upturn.rotation.z = sx * -0.7;
    g.add(upturn);
    const upturn2 = upturn.clone();
    upturn2.position.z = -d / 2 - 0.05;
    g.add(upturn2);
  }
  return g;
}

function makeLantern(mats, glowSpriteMat, scale = 1) {
  const g = new THREE.Group();
  const body = sph(0.11 * scale, 8, mats.lantern);
  body.scale.set(1, 1.25, 1);
  g.add(body);
  const cap = cyl(0.05 * scale, 0.08 * scale, 0.05 * scale, 8, mats.gold);
  cap.position.y = 0.14 * scale;
  g.add(cap);
  const tassel = box(0.015, 0.12 * scale, 0.015, mats.gold);
  tassel.position.y = -0.16 * scale;
  g.add(tassel);
  if (glowSpriteMat) {
    const spr = new THREE.Sprite(glowSpriteMat);
    spr.scale.set(0.55 * scale, 0.55 * scale, 1);
    g.add(spr);
  }
  g.userData.isLantern = true;
  return g;
}

function hangLantern(parent, mats, glow, lanternAnchors, x, y, z, scale = 1) {
  const L = makeLantern(mats, glow, scale);
  L.position.set(x, y, z);
  parent.add(L);
  lanternAnchors.push(L);
  return L;
}

function windowPane(w, h, mats) {
  const m = shadow(new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    mats.paper.clone(),
  ), false, false);
  m.material.emissiveIntensity = 0.55 + Math.random() * 0.5;
  return m;
}

function createStiltHouse(opts, mats, rng, lanternAnchors, windows, laundry) {
  const {
    w = 2.05, d = 1.85, floors = 3, stilt = 1.15, side = 1, shop = null,
  } = opts;
  const g = new THREE.Group();
  const wood = mat({
    color: vary(C.wood, rng, 0.08),
    roughness: 0.74,
  });
  const woodDark = mat({ color: vary(C.woodDark, rng, 0.05), roughness: 0.8 });
  const wallKind = rng.chance(0.28) ? mats.plaster : wood;

  const posts = [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, -1], [0, 1]];
  for (const [px, pz] of posts) {
    const p = cyl(0.05, 0.06, stilt + 0.1, 6, woodDark);
    p.position.set(px * (w / 2 - 0.12), stilt / 2 - 0.05, pz * (d / 2 - 0.1));
    g.add(p);
  }
  const beam = box(w - 0.1, 0.07, 0.07, woodDark);
  beam.position.set(0, stilt * 0.55, 0);
  g.add(beam);

  const floorH = 0.7;
  for (let f = 0; f < floors; f++) {
    const y = stilt + f * floorH;
    const plat = box(w + 0.08, 0.06, d + 0.12, woodDark);
    plat.position.y = y;
    g.add(plat);

    const walls = box(w - 0.08, floorH - 0.08, d - 0.12, wallKind);
    walls.position.y = y + floorH / 2;
    g.add(walls);

    for (const wz of [-1, 1]) {
      const pane = windowPane(0.28, 0.28, mats);
      pane.position.set(rng.range(-w * 0.25, w * 0.25), y + floorH * 0.52, wz * (d / 2 - 0.04));
      if (wz < 0) pane.rotation.y = Math.PI;
      g.add(pane);
      windows.push(pane);
    }
    const riverPane = windowPane(0.32, 0.26, mats);
    riverPane.position.set(0, y + floorH * 0.5, -side * (d / 2 + 0.01));
    riverPane.rotation.y = side < 0 ? 0 : Math.PI;
    g.add(riverPane);
    windows.push(riverPane);

    if (f === floors - 1 || rng.chance(0.5)) {
      const bal = box(w + 0.15, 0.04, 0.28, woodDark);
      bal.position.set(0, y + 0.08, -side * (d / 2 + 0.18));
      g.add(bal);
      const rail = box(w + 0.15, 0.14, 0.03, wood);
      rail.position.set(0, y + 0.18, -side * (d / 2 + 0.3));
      g.add(rail);
    }
  }

  const roof = roofMesh(w, d, 0.72, mats, rng.chance(0.15) ? 0x7a8a70 : 0x8a9098);
  roof.position.y = stilt + floors * floorH + 0.02;
  g.add(roof);

  hangLantern(g, mats, null, lanternAnchors, -w / 2 + 0.15, stilt + 0.55, -side * (d / 2 + 0.12), 0.85);
  hangLantern(g, mats, null, lanternAnchors, w / 2 - 0.15, stilt + 0.55, -side * (d / 2 + 0.12), 0.85);

  if (shop) {
    const sign = shadow(new THREE.Mesh(
      new THREE.PlaneGeometry(0.38, 1.05),
      new THREE.MeshStandardMaterial({ map: bannerTexture(shop, rng.pick(['#8e1d22', '#6b1a1c', '#4a2a10'])), roughness: 0.6 }),
    ));
    sign.position.set(rng.pick([-w / 2 - 0.05, w / 2 + 0.05]), stilt + 1.15, 0);
    sign.rotation.y = Math.PI / 2 * (sign.position.x > 0 ? -1 : 1);
    g.add(sign);
  }

  if (rng.chance(0.4)) {
    const line = cyl(0.01, 0.01, 1.1, 4, mats.black);
    line.rotation.z = Math.PI / 2;
    line.position.set(0, stilt + floors * floorH - 0.15, -side * (d / 2 + 0.22));
    g.add(line);
    const clothColors = [0x1b2744, 0xf2ebe0, 0xa02828, 0x3d6a6a, 0xd4a054];
    for (let i = 0; i < 3; i++) {
      const cloth = box(0.22, 0.28, 0.02, mat({ color: rng.pick(clothColors), roughness: 0.85, side: THREE.DoubleSide }));
      cloth.position.set(-0.35 + i * 0.35, stilt + floors * floorH - 0.32, -side * (d / 2 + 0.22));
      cloth.userData.phase = rng.range(0, 6);
      g.add(cloth);
      laundry.push(cloth);
    }
  }

  if (rng.chance(0.25)) {
    const pot = cyl(0.08, 0.1, 0.12, 6, mats.celadon);
    pot.position.set(rng.range(-0.4, 0.4), stilt + 0.12, -side * (d / 2 + 0.2));
    g.add(pot);
  }

  return g;
}

function placeHouses(group, mats, rng, lanternAnchors, windows, laundry) {
  const shops = [
    ['姜', '糖'], ['茶'], ['酒'], ['客', '栈'], ['苗', '家'], ['沱', '江'], ['家'],
  ];
  let shopIdx = 0;
  for (const side of [-1, 1]) {
    let x = -30.5;
    while (x < 32) {
      if (Math.abs(x) < 4.6 || Math.abs(x - 18.5) < 2.6) {
        x += 2.2;
        continue;
      }
      const w = rng.range(1.75, 2.35);
      const floors = rng.pick([2, 3, 3, 4]);
      const house = createStiltHouse({
        w,
        d: rng.range(1.65, 2.05),
        floors,
        stilt: 0.95 + rng.range(0, 0.35),
        side,
        shop: rng.chance(0.38) ? shops[shopIdx++ % shops.length] : null,
      }, mats, rng, lanternAnchors, windows, laundry);
      const zHang = side * (RIVER_HALF + 0.15);
      house.position.set(x, 0.02, zHang);
      group.add(house);

      if (rng.chance(0.7)) {
        const back = createStiltHouse({
          w: rng.range(1.7, 2.2),
          d: rng.range(1.5, 1.9),
          floors: rng.pick([2, 2, 3]),
          stilt: 0.2,
          side,
          shop: null,
        }, mats, rng, lanternAnchors, windows, laundry);
        back.position.set(x + rng.range(-0.3, 0.3), 0.2, side * 9.3);
        group.add(back);
      }
      x += w + rng.range(0.12, 0.45);
    }
  }
}

function createHongqiao(mats, glowSpriteMat, lanternAnchors) {
  const g = new THREE.Group();
  g.name = 'hongqiao';

  for (const z of [-3.2, 0, 3.2]) {
    const pier = new THREE.Mesh(
      new THREE.BoxGeometry(2.4, 1.7, 1.1),
      mats.stone,
    );
    pier.position.set(0, 0.35, z);
    shadow(pier);
    g.add(pier);
    const cap = box(2.7, 0.18, 1.3, mats.stone);
    cap.position.set(0, 1.2, z);
    g.add(cap);
  }

  const deck = box(4.2, 0.14, 13.6, mats.wood);
  deck.position.y = 1.55;
  g.add(deck);

  for (const z of [-6.2, 6.2]) {
    const step = box(3.6, 0.5, 1.4, mats.stone);
    step.position.set(0, 0.9, z);
    g.add(step);
  }

  for (let i = 0; i < 14; i++) {
    const z = -6.2 + i * 0.95;
    for (const x of [-1.7, 1.7]) {
      const col = cyl(0.08, 0.09, 2.05, 8, mats.vermillion);
      col.position.set(x, 2.6, z);
      g.add(col);
    }
  }

  const beam = box(3.6, 0.12, 13.2, mats.woodDark);
  beam.position.y = 3.55;
  g.add(beam);

  const galleryRoof = roofMesh(4.4, 13.4, 1.05, mats, 0x8a9098);
  galleryRoof.position.y = 3.62;
  g.add(galleryRoof);

  const hall = box(3.8, 1.35, 4.4, mats.lacquer);
  hall.position.y = 4.35;
  g.add(hall);
  const hallRoof = roofMesh(4.6, 4.8, 1.25, mats);
  hallRoof.position.y = 5.05;
  g.add(hallRoof);

  const paneColors = [0xff6b4a, 0xffd56a, 0x6ad4a8, 0xff8fab, 0xffc070];
  for (let i = 0; i < 8; i++) {
    const z = -5 + i * 1.4;
    for (const x of [-1.85, 1.85]) {
      const pane = shadow(new THREE.Mesh(
        new THREE.PlaneGeometry(0.42, 0.55),
        mat({
          color: paneColors[i % paneColors.length],
          emissive: paneColors[i % paneColors.length],
          emissiveIntensity: 0.55,
          transparent: true,
          opacity: 0.72,
          side: THREE.DoubleSide,
        }),
      ), false, false);
      pane.position.set(x, 2.45, z);
      pane.rotation.y = Math.PI / 2;
      g.add(pane);
    }
  }

  for (let i = 0; i < 10; i++) {
    hangLantern(g, mats, glowSpriteMat, lanternAnchors, -1.55, 3.35, -5.5 + i * 1.2, 1);
    hangLantern(g, mats, glowSpriteMat, lanternAnchors, 1.55, 3.35, -5.5 + i * 1.2, 1);
  }

  const plaque = shadow(new THREE.Mesh(
    new THREE.PlaneGeometry(2.4, 0.55),
    new THREE.MeshStandardMaterial({ map: plaqueTexture(['虹', '桥']), roughness: 0.45 }),
  ));
  plaque.position.set(0, 4.4, 2.28);
  g.add(plaque);
  const plaque2 = plaque.clone();
  plaque2.position.z = -2.28;
  plaque2.rotation.y = Math.PI;
  g.add(plaque2);

  const rail = box(0.06, 0.28, 12.5, mats.wood);
  rail.position.set(-1.9, 1.8, 0);
  g.add(rail);
  g.add(rail.clone().translateX(3.8));

  return g;
}

function createStoneBridge(mats) {
  const g = new THREE.Group();
  const arch = new THREE.Mesh(
    new THREE.TorusGeometry(2.1, 0.38, 8, 16, Math.PI),
    mats.stone,
  );
  arch.rotation.z = Math.PI;
  arch.rotation.y = Math.PI / 2;
  arch.position.y = 0.15;
  shadow(arch);
  g.add(arch);
  const deck = box(1.6, 0.16, 9.2, mats.stone);
  deck.position.y = 2.15;
  g.add(deck);
  for (const z of [-4.4, 4.4]) {
    const s = box(1.8, 1.1, 1.1, mats.stone);
    s.position.set(0, 0.55, z);
    g.add(s);
  }
  const railL = box(0.1, 0.28, 9, mats.stone);
  railL.position.set(-0.7, 2.4, 0);
  g.add(railL);
  g.add(railL.clone().translateX(1.4));
  return g;
}

function createGate(mats, lanternAnchors) {
  const g = new THREE.Group();
  const wall = box(2.2, 3.4, 8.5, mats.stone);
  wall.position.y = 1.7;
  g.add(wall);
  const hole = box(1.6, 2.2, 2.2, mats.black);
  hole.position.set(0, 1.15, 0);
  hole.castShadow = false;
  g.add(hole);

  const upper = box(2.6, 1.6, 4.2, mats.vermillion);
  upper.position.y = 4.15;
  g.add(upper);
  const roof = roofMesh(3.4, 4.8, 1.1, mats);
  roof.position.y = 4.95;
  g.add(roof);
  const roof2 = roofMesh(3.0, 4.2, 0.7, mats);
  roof2.position.y = 5.85;
  g.add(roof2);

  const plaque = shadow(new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 0.72),
    new THREE.MeshStandardMaterial({ map: plaqueTexture(['凤', '凰', '古', '城']), roughness: 0.4 }),
  ));
  plaque.position.set(1.12, 3.55, 0);
  plaque.rotation.y = Math.PI / 2;
  g.add(plaque);

  hangLantern(g, mats, null, lanternAnchors, 1.2, 2.6, -1.4, 1.15);
  hangLantern(g, mats, null, lanternAnchors, 1.2, 2.6, 1.4, 1.15);

  const flagPole = cyl(0.03, 0.03, 2.4, 6, mats.woodDark);
  flagPole.position.set(0.2, 6.8, 1.6);
  g.add(flagPole);
  const flag = box(0.02, 0.45, 0.7, mats.lacquer);
  flag.position.set(0.2, 7.4, 1.95);
  flag.userData.flag = true;
  g.add(flag);

  return g;
}

function createPagoda(mats, lanternAnchors, windows) {
  const g = new THREE.Group();
  const stories = 6;
  for (let i = 0; i < stories; i++) {
    const t = i / stories;
    const w = 2.3 * (1 - t * 0.13);
    const y = i * 1.15;
    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(w * 0.38, w * 0.42, 0.85, 8),
      mats.vermillion,
    );
    body.position.y = y + 0.55;
    shadow(body);
    g.add(body);
    const roof = roofMesh(w * 1.15, w * 1.15, 0.42, mats);
    roof.position.y = y + 0.95;
    roof.rotation.y = Math.PI / 8;
    g.add(roof);
    const pane = windowPane(0.18, 0.22, mats);
    pane.position.set(0, y + 0.55, w * 0.42);
    g.add(pane);
    windows.push(pane);
  }
  const spire = cyl(0.02, 0.08, 1.1, 6, mats.gold);
  spire.position.y = stories * 1.15 + 0.4;
  g.add(spire);
  const orb = sph(0.12, 8, mats.gold);
  orb.position.y = stories * 1.15 + 1.0;
  g.add(orb);
  hangLantern(g, mats, null, lanternAnchors, 0, 1.2, 1.1, 1);
  return g;
}

function createTemple(mats, lanternAnchors) {
  const g = new THREE.Group();
  const base = box(6.2, 0.45, 4.4, mats.stone);
  base.position.y = 0.35;
  g.add(base);
  const stair = box(1.6, 0.22, 1.4, mats.stone);
  stair.position.set(0, 0.18, 2.6);
  g.add(stair);
  for (const x of [-2.2, -0.75, 0.75, 2.2]) {
    const col = cyl(0.12, 0.13, 2.2, 10, mats.vermillion);
    col.position.set(x, 1.55, 1.5);
    g.add(col);
    const col2 = col.clone();
    col2.position.z = -1.5;
    g.add(col2);
  }
  const hall = box(5.4, 1.6, 3.4, mats.lacquer);
  hall.position.y = 1.7;
  g.add(hall);
  const roof = roofMesh(6.4, 4.2, 1.35, mats);
  roof.position.y = 2.55;
  g.add(roof);
  const roof2 = roofMesh(4.6, 3.0, 0.8, mats);
  roof2.position.y = 3.55;
  g.add(roof2);
  hangLantern(g, mats, null, lanternAnchors, -1.6, 2.3, 1.7, 1.1);
  hangLantern(g, mats, null, lanternAnchors, 1.6, 2.3, 1.7, 1.1);

  const burner = cyl(0.22, 0.28, 0.35, 10, mats.brass);
  burner.position.set(0, 0.75, 2.5);
  g.add(burner);
  return g;
}

function createPavilion(mats) {
  const g = new THREE.Group();
  const floor = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.6, 0.16, 8), mats.wood);
  floor.position.y = 0.2;
  shadow(floor);
  g.add(floor);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const col = cyl(0.06, 0.07, 1.6, 6, mats.vermillion);
    col.position.set(Math.cos(a) * 1.2, 1.0, Math.sin(a) * 1.2);
    g.add(col);
  }
  const roof = roofMesh(3.2, 3.2, 1.1, mats);
  roof.position.y = 1.75;
  g.add(roof);
  return g;
}

function createWalkRailings(mats) {
  const g = new THREE.Group();
  for (const side of [-1, 1]) {
    const rail = box(68, 0.12, 0.06, mats.woodDark);
    rail.position.set(0, 0.52, side * 4.85);
    g.add(rail);
    for (let x = -33; x <= 33; x += 1.4) {
      if (Math.abs(x) < 4.4) continue;
      const post = cyl(0.035, 0.035, 0.42, 5, mats.woodDark);
      post.position.set(x, 0.38, side * 4.85);
      g.add(post);
    }
  }
  return g;
}

function createStreetLanterns(mats, glowSpriteMat, lanternAnchors, rng) {
  const g = new THREE.Group();
  for (const side of [-1, 1]) {
    for (let x = -30; x <= 30; x += 4.2) {
      if (Math.abs(x) < 5) continue;
      const pole = cyl(0.04, 0.05, 1.6, 6, mats.woodDark);
      pole.position.set(x + rng.range(-0.2, 0.2), 0.95, side * 6.35);
      g.add(pole);
      hangLantern(g, mats, glowSpriteMat, lanternAnchors, pole.position.x, 1.7, pole.position.z, 1.05);
    }
  }
  return g;
}

function createStalls(mats, rng, lanternAnchors) {
  const g = new THREE.Group();
  const spots = [[-10.5, 8.2], [-8.4, 8.3], [8.5, -8.1], [10.6, -8.2], [-6, -8.0]];
  for (const [x, z] of spots) {
    const stall = new THREE.Group();
    const table = box(1.3, 0.08, 0.8, mats.wood);
    table.position.y = 0.55;
    stall.add(table);
    const cloth = box(1.35, 0.02, 0.85, mat({ color: rng.pick([0xa02828, 0x1b2744, 0xd4a054]), roughness: 0.8 }));
    cloth.position.y = 0.6;
    stall.add(cloth);
    const poleL = cyl(0.03, 0.03, 1.1, 5, mats.woodDark);
    poleL.position.set(-0.55, 1.05, 0);
    stall.add(poleL);
    stall.add(poleL.clone().translateX(1.1));
    const awning = box(1.5, 0.04, 1.0, mats.lacquer);
    awning.position.y = 1.6;
    awning.rotation.x = -0.15;
    stall.add(awning);
    for (let i = 0; i < 5; i++) {
      const jar = cyl(0.08, 0.1, 0.16, 6, rng.chance(0.5) ? mats.celadon : mats.gold);
      jar.position.set(-0.45 + i * 0.22, 0.72, rng.range(-0.15, 0.15));
      stall.add(jar);
    }
    hangLantern(stall, mats, null, lanternAnchors, 0, 1.45, 0.4, 0.8);
    stall.position.set(x, 0.22, z);
    g.add(stall);
  }
  return g;
}

function createDocks(mats, rng) {
  const g = new THREE.Group();
  for (const x of [-14, 11, 26]) {
    const dock = box(2.4, 0.1, 1.6, mats.wood);
    dock.position.set(x, 0.18, rng.sign() * 3.2);
    g.add(dock);
    for (const dx of [-0.9, 0.9]) {
      const post = cyl(0.06, 0.07, 0.9, 6, mats.woodDark);
      post.position.set(x + dx, 0.2, dock.position.z + 0.7 * Math.sign(dock.position.z));
      g.add(post);
    }
  }
  return g;
}

function createSteps(mats) {
  const g = new THREE.Group();
  for (const x of [-22, -6, 6, 22]) {
    for (const side of [-1, 1]) {
      for (let i = 0; i < 4; i++) {
        const s = box(1.3, 0.1, 0.4, mats.stone);
        s.position.set(x, 0.08 + i * 0.08, side * (4.3 - i * 0.28));
        g.add(s);
      }
    }
  }
  return g;
}

function createSquare(mats) {
  const g = new THREE.Group();
  const plat = box(5.5, 0.08, 4.2, mats.stone);
  plat.position.set(-10.5, 0.28, 10.6);
  g.add(plat);
  const drum = cyl(0.45, 0.45, 0.5, 12, mats.lacquer);
  drum.position.set(-10.5, 0.6, 10.6);
  g.add(drum);
  const top = cyl(0.46, 0.46, 0.06, 12, mats.gold);
  top.position.set(-10.5, 0.86, 10.6);
  g.add(top);
  return g;
}

function createLions(mats) {
  const g = new THREE.Group();
  for (const z of [-2.2, 2.2]) {
    const lion = makeLion(mats);
    lion.position.set(-30.8, 0.35, z - 7.2);
    lion.rotation.y = Math.PI / 2;
    g.add(lion);
  }
  return g;
}

function makeLion(mats) {
  const g = new THREE.Group();
  const body = box(0.55, 0.38, 0.28, mats.stone);
  body.position.y = 0.32;
  g.add(body);
  const head = box(0.32, 0.3, 0.3, mats.stone);
  head.position.set(0.28, 0.52, 0);
  g.add(head);
  const paw = box(0.16, 0.14, 0.16, mats.stone);
  paw.position.set(0.22, 0.12, 0.12);
  g.add(paw);
  g.add(paw.clone().translateZ(-0.24));
  const tail = cyl(0.04, 0.03, 0.3, 5, mats.stone);
  tail.position.set(-0.32, 0.4, 0);
  tail.rotation.z = 0.6;
  g.add(tail);
  return g;
}

function createLanternStrings(mats, lanternAnchors, rng) {
  const g = new THREE.Group();
  const up = new THREE.Vector3(0, 1, 0);
  const p1 = new THREE.Vector3();
  const p2 = new THREE.Vector3();
  const dir = new THREE.Vector3();
  for (const x of [-24, -12, 9, 27]) {
    const z0 = -4.7;
    const z1 = 4.7;
    const n = 9;
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const z = z0 + (z1 - z0) * t;
      const sag = 0.85 * (1 - (2 * t - 1) ** 2);
      if (i < n) {
        const nextT = (i + 1) / n;
        const z2 = z0 + (z1 - z0) * nextT;
        const sag2 = 0.85 * (1 - (2 * nextT - 1) ** 2);
        p1.set(x, 1.85 - sag, z);
        p2.set(x, 1.85 - sag2, z2);
        const len = p1.distanceTo(p2);
        const wire = cyl(0.012, 0.012, len, 4, mats.black);
        wire.position.lerpVectors(p1, p2, 0.5);
        dir.subVectors(p2, p1).normalize();
        wire.quaternion.setFromUnitVectors(up, dir);
        g.add(wire);
      }
      hangLantern(g, mats, null, lanternAnchors, x, 1.7 - sag, z, 0.75 + rng.range(0, 0.15));
    }
  }
  return g;
}

function createDecor(mats, rng) {
  const g = new THREE.Group();
  for (let i = 0; i < 16; i++) {
    const pot = cyl(0.12, 0.14, 0.22, 7, rng.chance(0.5) ? mats.celadon : mats.lacquer);
    const side = rng.sign();
    pot.position.set(rng.range(-28, 28), 0.38, side * rng.range(6.6, 8.8));
    g.add(pot);
    const bush = sph(0.22, 6, mats.leaf);
    bush.position.copy(pot.position);
    bush.position.y += 0.28;
    g.add(bush);
  }
  const well = cyl(0.55, 0.6, 0.4, 12, mats.stone);
  well.position.set(14, 0.4, 8.5);
  g.add(well);
  const water = cyl(0.42, 0.42, 0.05, 12, mats.glow);
  water.position.set(14, 0.55, 8.5);
  water.material = mat({ color: 0x1a4a50, roughness: 0.2, metalness: 0.3 });
  g.add(water);
  return g;
}
