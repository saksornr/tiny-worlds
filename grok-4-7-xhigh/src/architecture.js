import * as THREE from 'three';

export function mesh(geo, mat, cast = true, receive = true) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast;
  m.receiveShadow = receive;
  return m;
}

export function createColumn(mats, height = 1.6, radius = 0.085) {
  const g = new THREE.Group();
  const base = mesh(new THREE.CylinderGeometry(radius * 1.45, radius * 1.65, 0.1, 12), mats.stone);
  base.position.y = 0.05;
  const shaft = mesh(new THREE.CylinderGeometry(radius * 0.92, radius, height, 14), mats.vermillion);
  shaft.position.y = height * 0.5 + 0.1;
  const ring = mesh(new THREE.TorusGeometry(radius * 1.05, 0.016, 8, 16), mats.gold);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = height + 0.06;
  const cap = mesh(new THREE.CylinderGeometry(radius * 1.28, radius * 1.12, 0.08, 12), mats.gold);
  cap.position.y = height + 0.13;
  g.add(base, shaft, ring, cap);
  return g;
}

function hipRoofHeight(x, z, halfW, halfD, height) {
  const ridgeHalf = Math.max(0.04, halfW - halfD * 0.92);
  const ax = Math.abs(x);
  const az = Math.abs(z);
  let t;
  if (ax <= ridgeHalf) t = az / halfD;
  else t = Math.max((ax - ridgeHalf) / (halfW - ridgeHalf + 1e-5), az / halfD);
  t = THREE.MathUtils.clamp(t, 0, 1);
  const concave = Math.pow(t, 0.82);
  let y = (1 - concave) * height;
  y -= Math.sin(t * Math.PI) * height * 0.04;
  const edge = THREE.MathUtils.smoothstep(t, 0.64, 1.0);
  y += edge * edge * 0.14;
  const corner = Math.pow(Math.min(1, ax / halfW), 1.7) * Math.pow(Math.min(1, az / halfD), 1.7);
  y += corner * (0.10 + edge * 0.24);
  return y;
}

function roofGeometry(width, depth, height, overhang, segsX, segsZ) {
  const halfW = width * 0.5 + overhang;
  const halfD = depth * 0.5 + overhang;
  const positions = [];
  const uvs = [];
  const indices = [];
  for (let iz = 0; iz <= segsZ; iz++) {
    const v = iz / segsZ;
    const z = (v - 0.5) * halfD * 2;
    for (let ix = 0; ix <= segsX; ix++) {
      const u = ix / segsX;
      const x = (u - 0.5) * halfW * 2;
      positions.push(x, hipRoofHeight(x, z, halfW, halfD, height), z);
      uvs.push(u * 4.0, v * 3.0);
    }
  }
  for (let iz = 0; iz < segsZ; iz++) {
    for (let ix = 0; ix < segsX; ix++) {
      const a = iz * (segsX + 1) + ix;
      const b = a + 1;
      const c = a + (segsX + 1);
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return { geo, halfW, halfD };
}

export function createHipRoof(mats, width, depth, height, opts = {}) {
  const overhang = opts.overhang ?? 0.72;
  const segsX = opts.segsX ?? 32;
  const segsZ = opts.segsZ ?? 24;
  const { geo, halfW, halfD } = roofGeometry(width, depth, height, overhang, segsX, segsZ);
  const group = new THREE.Group();
  group.add(mesh(geo, mats.roof));

  const underside = mesh(geo.clone(), mats.vermillionDark, false, false);
  underside.position.y = -0.035;
  underside.scale.set(0.992, 0.96, 0.992);
  group.add(underside);

  const ridgeLen = Math.max(0.35, width - depth * 0.55);
  const ridge = mesh(new THREE.BoxGeometry(ridgeLen, 0.1, 0.13), mats.darkWood);
  ridge.position.y = height + 0.05;
  group.add(ridge);
  const ridgeGold = mesh(new THREE.BoxGeometry(ridgeLen * 0.98, 0.035, 0.05), mats.gold);
  ridgeGold.position.y = height + 0.12;
  group.add(ridgeGold);

  for (const side of [-1, 1]) {
    const chiwen = mesh(new THREE.ConeGeometry(0.08, 0.32, 5), mats.gold);
    chiwen.position.set(side * ridgeLen * 0.5, height + 0.2, 0);
    chiwen.rotation.z = side * -0.65;
    group.add(chiwen);
    const horn = mesh(new THREE.BoxGeometry(0.05, 0.16, 0.05), mats.gold);
    horn.position.set(side * ridgeLen * 0.5, height + 0.28, 0);
    group.add(horn);
  }

  const eaveY = 0.04;
  const eaveF = mesh(new THREE.BoxGeometry(halfW * 2, 0.045, 0.06), mats.vermillion);
  eaveF.position.set(0, eaveY, halfD - 0.02);
  const eaveB = eaveF.clone();
  eaveB.position.z *= -1;
  const eaveL = mesh(new THREE.BoxGeometry(0.06, 0.045, halfD * 2), mats.vermillion);
  eaveL.position.set(-halfW + 0.02, eaveY, 0);
  const eaveR = eaveL.clone();
  eaveR.position.x *= -1;
  group.add(eaveF, eaveB, eaveL, eaveR);
  return group;
}

export function createRadialRoof(mats, radius, height, sides = 6, lift = 1) {
  const rings = 14;
  const segs = sides * 10;
  const positions = [];
  const uvs = [];
  const indices = [];
  const eaveR = radius * 1.32;

  positions.push(0, height, 0);
  uvs.push(0.5, 0.5);

  for (let r = 1; r <= rings; r++) {
    const t = r / rings;
    for (let s = 0; s <= segs; s++) {
      const a = (s / segs) * Math.PI * 2;
      const cornerWave = Math.pow(Math.abs(Math.cos(a * sides * 0.5)), 10);
      const rad = t * eaveR * (1 + cornerWave * 0.05 * t);
      let y = height * (1 - Math.pow(t, 0.86));
      y -= Math.sin(t * Math.PI) * height * 0.03;
      y += THREE.MathUtils.smoothstep(t, 0.64, 1) * (0.10 + cornerWave * 0.22) * lift;
      positions.push(Math.cos(a) * rad, y, Math.sin(a) * rad);
      uvs.push(s / segs, t);
    }
  }

  for (let s = 0; s < segs; s++) indices.push(0, 1 + s, 1 + s + 1);
  for (let r = 1; r < rings; r++) {
    for (let s = 0; s < segs; s++) {
      const a = 1 + (r - 1) * (segs + 1) + s;
      const b = a + 1;
      const c = a + (segs + 1);
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();

  const group = new THREE.Group();
  group.add(mesh(geo, mats.roof));
  const pearl = mesh(new THREE.SphereGeometry(0.09, 12, 10), mats.gold);
  pearl.position.y = height + 0.14;
  const finial = mesh(new THREE.CylinderGeometry(0.025, 0.045, 0.24, 8), mats.gold);
  finial.position.y = height + 0.02;
  group.add(pearl, finial);
  return group;
}

export function createRailing(mats, length, posts = 6) {
  const g = new THREE.Group();
  const rail = mesh(new THREE.BoxGeometry(length, 0.035, 0.035), mats.vermillion);
  rail.position.y = 0.36;
  const mid = mesh(new THREE.BoxGeometry(length, 0.025, 0.025), mats.vermillionDark);
  mid.position.y = 0.2;
  g.add(rail, mid);
  for (let i = 0; i <= posts; i++) {
    const x = -length * 0.5 + (i / posts) * length;
    const p = mesh(new THREE.BoxGeometry(0.04, 0.4, 0.04), mats.vermillion);
    p.position.set(x, 0.2, 0);
    g.add(p);
  }
  return g;
}

export function createHangingLantern(mats, scale = 1) {
  const g = new THREE.Group();
  g.userData.lantern = true;
  const cord = mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.22, 6), mats.gold, false, false);
  cord.position.y = 0.18;
  const cap = mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.04, 10), mats.gold);
  cap.position.y = 0.06;
  const body = mesh(new THREE.SphereGeometry(0.13, 14, 12), mats.lanternPaper, false, false);
  body.scale.set(1, 1.18, 1);
  const bot = mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.035, 10), mats.gold);
  bot.position.y = -0.14;
  const tassel = mesh(new THREE.CylinderGeometry(0.012, 0.02, 0.12, 6), mats.vermillion, false, false);
  tassel.position.y = -0.22;
  g.add(cord, cap, body, bot, tassel);
  g.scale.setScalar(scale);
  const light = new THREE.PointLight(0xff9a4a, 0.0, 5.2, 2);
  light.position.y = -0.02;
  g.add(light);
  g.userData.light = light;
  g.userData.body = body;
  return g;
}

export function createStoneLantern(mats) {
  const g = new THREE.Group();
  const foot = mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.1, 8), mats.mossStone);
  foot.position.y = 0.05;
  const stem = mesh(new THREE.CylinderGeometry(0.055, 0.075, 0.4, 8), mats.stone);
  stem.position.y = 0.29;
  const chamber = mesh(new THREE.BoxGeometry(0.2, 0.2, 0.2), mats.lanternPaper, false, false);
  chamber.position.y = 0.58;
  const roof = createHipRoof(mats, 0.26, 0.26, 0.14, { overhang: 0.1, segsX: 10, segsZ: 10 });
  roof.position.y = 0.7;
  g.add(foot, stem, chamber, roof);
  const light = new THREE.PointLight(0xffb060, 0, 3.4, 2);
  light.position.y = 0.58;
  g.add(light);
  g.userData.light = light;
  g.userData.lantern = true;
  g.userData.body = chamber;
  return g;
}

function addDougong(g, mats, x, y, z) {
  const block = mesh(new THREE.BoxGeometry(0.22, 0.06, 0.22), mats.vermillionDark);
  block.position.set(x, y, z);
  const arm = mesh(new THREE.BoxGeometry(0.34, 0.045, 0.08), mats.gold);
  arm.position.set(x, y + 0.06, z);
  g.add(block, arm);
}

export function createPavilion(mats, options = {}) {
  const width = options.width ?? 3.4;
  const depth = options.depth ?? 3.4;
  const twoStory = options.twoStory ?? false;
  const hexagonal = options.hexagonal ?? false;
  const open = options.open ?? hexagonal;
  const g = new THREE.Group();
  g.userData.lanterns = [];

  const platH = 0.3;
  if (hexagonal) {
    const plat = mesh(new THREE.CylinderGeometry(width * 0.74, width * 0.8, platH, 6), mats.stone);
    plat.position.y = platH * 0.5;
    plat.rotation.y = Math.PI / 6;
    g.add(plat);
  } else {
    const plat = mesh(new THREE.BoxGeometry(width + 0.75, platH, depth + 0.75), mats.stone);
    plat.position.y = platH * 0.5;
    g.add(plat);
    for (let i = 0; i < 3; i++) {
      const step = mesh(new THREE.BoxGeometry(1.15 - i * 0.08, 0.08, 0.28), mats.mossStone);
      step.position.set(0, 0.05 + i * 0.08, depth * 0.5 + 0.52 - i * 0.12);
      g.add(step);
    }
  }

  const colH = twoStory ? 1.62 : 1.78;
  const positions = [];
  if (hexagonal) {
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
      positions.push([Math.cos(a) * width * 0.52, Math.sin(a) * width * 0.52]);
    }
  } else {
    const x = width * 0.42;
    const z = depth * 0.42;
    positions.push([-x, -z], [x, -z], [-x, z], [x, z]);
    if (width > 3.2) positions.push([0, -z], [0, z]);
  }

  for (const [x, z] of positions) {
    const col = createColumn(mats, colH, hexagonal ? 0.075 : 0.09);
    col.position.set(x, platH, z);
    g.add(col);
    addDougong(g, mats, x, platH + colH + 0.16, z);
  }

  if (!hexagonal) {
    const wallH = colH * 0.9;
    const back = mesh(new THREE.BoxGeometry(width * 0.86, wallH, 0.08), mats.plaster);
    back.position.set(0, platH + wallH * 0.5, -depth * 0.42);
    g.add(back);
    const win = mesh(new THREE.PlaneGeometry(0.78, 0.92), mats.lattice, false, false);
    win.position.set(0, platH + wallH * 0.55, -depth * 0.37);
    g.add(win);
    if (!open) {
      const left = mesh(new THREE.BoxGeometry(0.08, wallH, depth * 0.72), mats.plaster);
      left.position.set(-width * 0.42, platH + wallH * 0.5, -0.04);
      const right = left.clone();
      right.position.x *= -1;
      g.add(left, right);
      const sideWinL = mesh(new THREE.PlaneGeometry(0.7, 0.8), mats.lattice, false, false);
      sideWinL.position.set(-width * 0.37, platH + wallH * 0.55, -0.04);
      sideWinL.rotation.y = Math.PI / 2;
      const sideWinR = sideWinL.clone();
      sideWinR.position.x *= -1;
      sideWinR.rotation.y = -Math.PI / 2;
      g.add(sideWinL, sideWinR);
    } else {
      const screenL = mesh(new THREE.PlaneGeometry(depth * 0.42, wallH * 0.72), mats.lattice, false, false);
      screenL.position.set(-width * 0.4, platH + wallH * 0.48, -depth * 0.08);
      screenL.rotation.y = Math.PI / 2;
      const screenR = screenL.clone();
      screenR.position.x *= -1;
      screenR.rotation.y = -Math.PI / 2;
      g.add(screenL, screenR);
    }

    const beamY = platH + colH + 0.2;
    const beamF = mesh(new THREE.BoxGeometry(width * 0.98, 0.1, 0.12), mats.vermillionDark);
    beamF.position.set(0, beamY, depth * 0.42);
    const beamB = beamF.clone();
    beamB.position.z *= -1;
    const beamL = mesh(new THREE.BoxGeometry(0.12, 0.1, depth * 0.9), mats.vermillionDark);
    beamL.position.set(-width * 0.42, beamY, 0);
    const beamR = beamL.clone();
    beamR.position.x *= -1;
    g.add(beamF, beamB, beamL, beamR);

    const railA = createRailing(mats, width * 0.72, 6);
    railA.position.set(0, platH, depth * 0.5);
    g.add(railA);
    if (open) {
      const railL = createRailing(mats, depth * 0.62, 5);
      railL.position.set(-width * 0.46, platH, 0.04);
      railL.rotation.y = Math.PI / 2;
      const railR = railL.clone();
      railR.position.x *= -1;
      g.add(railL, railR);
    }

    if (options.plaque) {
      const plaque = mesh(new THREE.BoxGeometry(0.72, 0.22, 0.04), mats.plaque);
      plaque.position.set(0, beamY - 0.02, depth * 0.5);
      g.add(plaque);
    }
  } else {
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
      if (i === 0) continue;
      const rail = createRailing(mats, width * 0.52, 4);
      rail.position.set(Math.cos(a) * width * 0.5, platH, Math.sin(a) * width * 0.5);
      rail.rotation.y = -a + Math.PI / 2;
      g.add(rail);
    }
  }

  const roofY = platH + colH + 0.24;
  const roof = hexagonal
    ? createRadialRoof(mats, width * 0.72, 1.15, 6)
    : createHipRoof(mats, width, depth, twoStory ? 0.92 : 1.28, { overhang: 0.74 });
  roof.position.y = roofY;
  g.add(roof);

  if (twoStory && !hexagonal) {
    const upperPlat = mesh(new THREE.BoxGeometry(width * 0.62, 0.1, depth * 0.62), mats.darkWood);
    upperPlat.position.y = roofY + 0.92;
    g.add(upperPlat);
    const wallH = 1.05;
    const upperWall = mesh(new THREE.BoxGeometry(width * 0.5, wallH, depth * 0.5), mats.plaster);
    upperWall.position.y = roofY + 0.98 + wallH * 0.5;
    g.add(upperWall);
    const ux = width * 0.26;
    const uz = depth * 0.26;
    for (const [x, z] of [[-ux, -uz], [ux, -uz], [-ux, uz], [ux, uz]]) {
      const col = createColumn(mats, 1.12, 0.065);
      col.position.set(x, roofY + 0.96, z);
      g.add(col);
    }
    const balcony = createRailing(mats, width * 0.56, 5);
    balcony.position.set(0, roofY + 0.98, depth * 0.3);
    g.add(balcony);
    const upperWin = mesh(new THREE.PlaneGeometry(0.55, 0.62), mats.lattice, false, false);
    upperWin.position.set(0, roofY + 1.5, depth * 0.26);
    g.add(upperWin);
    const upperRoof = createHipRoof(mats, width * 0.64, depth * 0.64, 1.05, { overhang: 0.55 });
    upperRoof.position.y = roofY + 2.22;
    g.add(upperRoof);
  }

  const lanternOffsets = hexagonal
    ? [[0.72, 0.18], [-0.72, 0.18], [0, 0.78]]
    : [[-width * 0.32, depth * 0.5], [width * 0.32, depth * 0.5]];
  for (const [x, z] of lanternOffsets) {
    const lan = createHangingLantern(mats, 0.95);
    lan.position.set(x, roofY - 0.02, z);
    g.add(lan);
    g.userData.lanterns.push(lan);
  }

  const table = mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.07, 12), mats.darkWood);
  table.position.set(0, platH + 0.34, 0);
  const leg = mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.3, 8), mats.darkWood);
  leg.position.set(0, platH + 0.15, 0);
  const pot = mesh(new THREE.SphereGeometry(0.07, 8, 6), mats.cream);
  pot.position.set(0.08, platH + 0.42, 0.02);
  const cup = mesh(new THREE.CylinderGeometry(0.03, 0.024, 0.045, 8), mats.cream);
  cup.position.set(-0.1, platH + 0.4, 0.06);
  g.add(table, leg, pot, cup);
  return g;
}

export function createWaterPavilion(mats) {
  const g = createPavilion(mats, { width: 2.5, depth: 2.3, open: true, plaque: true });
  const deck = mesh(new THREE.BoxGeometry(3.4, 0.1, 3.2), mats.wood);
  deck.position.y = 0.08;
  g.add(deck);
  for (const [x, z] of [[-1.4, -1.3], [1.4, -1.3], [-1.4, 1.3], [1.4, 1.3]]) {
    const pile = mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.7, 8), mats.darkWood);
    pile.position.set(x, -0.28, z);
    g.add(pile);
  }
  return g;
}

export function createPagoda(mats) {
  const g = new THREE.Group();
  g.userData.lanterns = [];
  const base = mesh(new THREE.CylinderGeometry(1.35, 1.5, 0.28, 8), mats.stone);
  base.position.y = 0.14;
  g.add(base);
  let y = 0.28;
  const tiers = [
    { r: 1.05, h: 1.15, roof: 1.45 },
    { r: 0.86, h: 1.0, roof: 1.22 },
    { r: 0.68, h: 0.9, roof: 1.02 }
  ];
  tiers.forEach((tier, i) => {
    const body = mesh(new THREE.CylinderGeometry(tier.r * 0.92, tier.r, tier.h, 8), mats.plaster);
    body.position.y = y + tier.h * 0.5;
    g.add(body);
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      const col = createColumn(mats, tier.h * 0.92, 0.045);
      col.position.set(Math.cos(a) * tier.r * 0.92, y, Math.sin(a) * tier.r * 0.92);
      g.add(col);
    }
    const win = mesh(new THREE.PlaneGeometry(0.28, 0.38), mats.lattice, false, false);
    win.position.set(0, y + tier.h * 0.55, tier.r * 0.93);
    g.add(win);
    const roof = createRadialRoof(mats, tier.roof, 0.48, 8, 0.55);
    roof.position.y = y + tier.h + 0.02;
    g.add(roof);
    if (i < 2) {
      const lan = createHangingLantern(mats, 0.7);
      lan.position.set(0.55, y + tier.h - 0.05, 0.55);
      g.add(lan);
      g.userData.lanterns.push(lan);
    }
    y += tier.h + 0.42;
  });
  const spire = mesh(new THREE.CylinderGeometry(0.03, 0.05, 0.55, 8), mats.gold);
  spire.position.y = y + 0.2;
  const jewel = mesh(new THREE.SphereGeometry(0.08, 10, 8), mats.gold);
  jewel.position.y = y + 0.5;
  g.add(spire, jewel);
  return g;
}

export function createMoonGate(mats, radius = 1.05) {
  const g = new THREE.Group();
  const wallShape = new THREE.Shape();
  wallShape.moveTo(-1.85, 0);
  wallShape.lineTo(1.85, 0);
  wallShape.lineTo(1.85, 2.35);
  wallShape.lineTo(-1.85, 2.35);
  wallShape.lineTo(-1.85, 0);
  const hole = new THREE.Path();
  hole.absarc(0, 1.08, radius, 0, Math.PI * 2, true);
  wallShape.holes.push(hole);
  const wall = mesh(
    new THREE.ExtrudeGeometry(wallShape, { depth: 0.26, bevelEnabled: false }),
    mats.plaster
  );
  wall.position.z = -0.13;
  g.add(wall);

  const ring = mesh(new THREE.TorusGeometry(radius + 0.035, 0.055, 10, 48), mats.darkWood);
  ring.position.set(0, 1.08, 0.02);
  g.add(ring);

  const cap = createHipRoof(mats, 3.9, 0.42, 0.26, { overhang: 0.16, segsX: 16, segsZ: 8 });
  cap.position.y = 2.36;
  g.add(cap);
  const plaque = mesh(new THREE.BoxGeometry(0.7, 0.2, 0.05), mats.plaque);
  plaque.position.set(0, 2.18, 0.16);
  g.add(plaque);
  return g;
}

export function createGardenWall(mats, length = 6) {
  const g = new THREE.Group();
  const wall = mesh(new THREE.BoxGeometry(length, 1.28, 0.2), mats.plaster);
  wall.position.y = 0.64;
  const base = mesh(new THREE.BoxGeometry(length + 0.08, 0.16, 0.28), mats.stone);
  base.position.y = 0.08;
  const coping = createHipRoof(mats, length, 0.26, 0.14, { overhang: 0.08, segsX: 18, segsZ: 6 });
  coping.position.y = 1.28;
  g.add(wall, base, coping);
  return g;
}

export function createArchBridge(mats, length = 4.2, width = 1.2) {
  const g = new THREE.Group();
  const segs = 20;
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const x = (t - 0.5) * length;
    const y = Math.sin(t * Math.PI) * 0.7;
    const plank = mesh(new THREE.BoxGeometry(length / segs + 0.04, 0.09, width), mats.stone);
    plank.position.set(x, y + 0.1, 0);
    plank.rotation.z = Math.cos(t * Math.PI) * 0.46;
    g.add(plank);
  }

  const archShape = new THREE.Shape();
  archShape.absarc(0, 0, length * 0.38, Math.PI, 0, false);
  archShape.lineTo(length * 0.46, 0);
  archShape.absarc(0, 0, length * 0.46, 0, Math.PI, true);
  const arch = mesh(
    new THREE.ExtrudeGeometry(archShape, { depth: width * 0.92, bevelEnabled: false }),
    mats.stone
  );
  arch.rotation.y = Math.PI / 2;
  arch.position.set(width * 0.46, 0.02, 0);
  g.add(arch);

  for (const side of [-1, 1]) {
    const railPts = [];
    for (let i = 0; i <= 14; i++) {
      const t = i / 14;
      const x = (t - 0.5) * length;
      const y = Math.sin(t * Math.PI) * 0.7;
      railPts.push(new THREE.Vector3(x, y + 0.52, side * width * 0.46));
      if (i % 2 === 0) {
        const post = mesh(new THREE.BoxGeometry(0.055, 0.4, 0.055), mats.stone);
        post.position.set(x, y + 0.32, side * width * 0.46);
        g.add(post);
        const cap = mesh(new THREE.SphereGeometry(0.045, 8, 6), mats.stone);
        cap.position.set(x, y + 0.54, side * width * 0.46);
        g.add(cap);
      }
    }
    const rail = mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(railPts), 28, 0.028, 6, false),
      mats.stone
    );
    g.add(rail);
  }
  return g;
}

export function createZigzagBridge(mats) {
  const g = new THREE.Group();
  const slabs = [
    [0.0, 0.00, 0.00],
    [0.78, 0.01, 0.42],
    [1.56, 0.02, 0.00],
    [2.34, 0.01, 0.42],
    [3.12, 0.00, 0.00]
  ];
  slabs.forEach(([x, y, z], i) => {
    const slab = mesh(new THREE.BoxGeometry(0.86, 0.09, 0.62), mats.stone);
    slab.position.set(x, y + 0.1, z);
    g.add(slab);
    const post = mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.34, 6), mats.stone);
    post.position.set(x, y + 0.3, z + (i % 2 === 0 ? 0.28 : -0.28));
    g.add(post);
  });
  return g;
}

export function createCoveredCorridor(mats, points) {
  const g = new THREE.Group();
  g.userData.lanterns = [];
  const curve = new THREE.CatmullRomCurve3(points);
  const count = Math.max(5, Math.floor(curve.getLength() / 1.05));
  for (let i = 0; i <= count; i++) {
    const t = i / count;
    const p = curve.getPointAt(t);
    const tan = curve.getTangentAt(t);
    const yaw = Math.atan2(tan.x, tan.z);
    for (const side of [-0.4, 0.4]) {
      const col = createColumn(mats, 1.32, 0.055);
      col.position.set(p.x + Math.cos(yaw) * side, p.y, p.z - Math.sin(yaw) * side);
      g.add(col);
    }
    if (i % 2 === 0) {
      const lan = createHangingLantern(mats, 0.68);
      lan.position.set(p.x, p.y + 1.4, p.z);
      g.add(lan);
      g.userData.lanterns.push(lan);
    }
  }

  const samples = 36;
  const half = 0.52;
  const positions = [];
  const uvs = [];
  const indices = [];
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const p = curve.getPointAt(t);
    const tan = curve.getTangentAt(t);
    const nx = -tan.z;
    const nz = tan.x;
    const y = p.y + 1.58;
    positions.push(p.x + nx * half, y + 0.02, p.z + nz * half);
    positions.push(p.x, y + 0.28, p.z);
    positions.push(p.x - nx * half, y + 0.02, p.z - nz * half);
    uvs.push(0, t * 4, 0.5, t * 4, 1, t * 4);
    if (i < samples) {
      const a = i * 3;
      indices.push(a, a + 3, a + 1, a + 1, a + 3, a + 4);
      indices.push(a + 1, a + 4, a + 2, a + 2, a + 4, a + 5);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  g.add(mesh(geo, mats.roof));
  return g;
}

export function createPath(mats, points, width = 0.7) {
  const g = new THREE.Group();
  const curve = new THREE.CatmullRomCurve3(points);
  const n = Math.floor(curve.getLength() / 0.34);
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const p = curve.getPointAt(t);
    const tan = curve.getTangentAt(t);
    const stone = mesh(new THREE.CylinderGeometry(width * 0.4, width * 0.46, 0.055, 7), mats.mossStone);
    stone.position.set(p.x, p.y + 0.03, p.z);
    stone.rotation.y = Math.atan2(tan.x, tan.z) + (i % 3) * 0.2;
    stone.scale.set(1 + (i % 2) * 0.08, 1, 0.88);
    g.add(stone);
  }
  return g;
}

export function createIncenseBurner(mats) {
  const g = new THREE.Group();
  const bowl = mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.14, 12), mats.gold);
  bowl.position.y = 0.2;
  const stem = mesh(new THREE.CylinderGeometry(0.05, 0.08, 0.18, 8), mats.gold);
  stem.position.y = 0.08;
  g.add(bowl, stem);
  return g;
}
