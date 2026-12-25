import * as THREE from 'three';
import { groundHeight, WATER_Y } from './terrain.js';
import { mulberry32, fbm, organicTube, setShadow, instanced, lerp } from './utils.js';
import { stoneTexture } from './textures.js';

export function createNature() {
  const group = new THREE.Group();
  const rng = mulberry32(2026);
  const swaying = [];
  const lotus = [];
  const landmarks = [];

  // ---- Materials --------------------------------------------------------
  const barkMat = new THREE.MeshStandardMaterial({ color: 0x5a4434, roughness: 0.94, flatShading: true });
  const darkBark = new THREE.MeshStandardMaterial({ color: 0x3e3028, roughness: 0.95, flatShading: true });
  const pineDark = new THREE.MeshStandardMaterial({ color: 0x2e513e, roughness: 0.9, flatShading: true });
  const pineMid = new THREE.MeshStandardMaterial({ color: 0x3e6b4d, roughness: 0.88, flatShading: true });
  const pineLight = new THREE.MeshStandardMaterial({ color: 0x5d8760, roughness: 0.88, flatShading: true });
  const willowLeaf = new THREE.MeshStandardMaterial({ color: 0x7fa45c, roughness: 0.85, side: THREE.DoubleSide });
  const bambooMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.72 });
  const bambooNode = new THREE.MeshStandardMaterial({ color: 0x4f763c, roughness: 0.8 });
  const bambooLeaf = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8, side: THREE.DoubleSide });
  const blossomPink = new THREE.MeshStandardMaterial({ color: 0xf4b9c4, roughness: 0.7, emissive: 0x3a101c, emissiveIntensity: 0.12 });
  const blossomWhite = new THREE.MeshStandardMaterial({ color: 0xfff0ec, roughness: 0.7 });
  const rockMat = new THREE.MeshStandardMaterial({
    map: stoneTexture('#9b9b8f', '#5c5c55'), color: 0xc8c7bb, roughness: 0.96, flatShading: true,
  });
  const mossRockMat = new THREE.MeshStandardMaterial({ color: 0x687d5c, roughness: 0.98, flatShading: true });
  const lilyMat = new THREE.MeshStandardMaterial({ color: 0x4d8b5c, roughness: 0.72, side: THREE.DoubleSide });
  const lotusPink = new THREE.MeshStandardMaterial({ color: 0xf3a4bb, roughness: 0.6, side: THREE.DoubleSide });
  const lotusWhite = new THREE.MeshStandardMaterial({ color: 0xfff3ec, roughness: 0.6, side: THREE.DoubleSide });
  const seedMat = new THREE.MeshStandardMaterial({ color: 0xc7b45c, roughness: 0.8 });
  const reedMat = new THREE.MeshStandardMaterial({ color: 0x7b9461, roughness: 0.9 });
  const cattailMat = new THREE.MeshStandardMaterial({ color: 0x6f4731, roughness: 0.9 });

  // ---- Bonsai pine (迎客松) ---------------------------------------------
  function makePine(x, z, scale = 1) {
    const y = groundHeight(x, z);
    const g = new THREE.Group();
    g.position.set(x, y - 0.05, z);
    const trunkH = (0.85 + rng() * 0.55) * scale;
    const leanX = (rng() - 0.5) * 0.45 * scale;
    const leanZ = (rng() - 0.5) * 0.45 * scale;
    const trunkPts = [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(leanX * 0.3, trunkH * 0.35, leanZ * 0.2),
      new THREE.Vector3(leanX * 0.8, trunkH * 0.7, leanZ * 0.7),
      new THREE.Vector3(leanX, trunkH, leanZ),
    ];
    const trunk = organicTube(trunkPts, 0.105 * scale, 0.045 * scale, 6, 0x5a4434);
    trunk.material = barkMat;
    g.add(trunk);

    const crown = new THREE.Group();
    crown.position.set(leanX, trunkH, leanZ);
    const padGeo = new THREE.IcosahedronGeometry(1, 1);
    const nPads = 4 + Math.floor(rng() * 3);
    for (let i = 0; i < nPads; i++) {
      const a = (i / nPads) * Math.PI * 2 + rng() * 0.5;
      const dist = (0.32 + rng() * 0.42) * scale;
      const py = (0.02 + rng() * 0.34) * scale;
      const bx = Math.cos(a) * dist, bz = Math.sin(a) * dist;
      const branch = organicTube([
        new THREE.Vector3(0, -0.12 * scale, 0),
        new THREE.Vector3(bx * 0.55, py * 0.5, bz * 0.55),
        new THREE.Vector3(bx, py, bz),
      ], 0.042 * scale, 0.018 * scale, 5, 0x5a4434);
      branch.material = barkMat;
      crown.add(branch);
      // Layered flattened "cloud" needle pads
      for (let k = 0; k < 2; k++) {
        const pad = new THREE.Mesh(padGeo, k ? pineLight : (i % 2 ? pineMid : pineDark));
        const r = (0.28 + rng() * 0.16) * scale * (k ? 0.78 : 1);
        pad.scale.set(r * 1.45, r * 0.34, r * 1.2);
        pad.position.set(bx + (rng() - 0.5) * 0.12, py + k * 0.07 * scale, bz + (rng() - 0.5) * 0.12);
        pad.rotation.y = rng() * 6.28;
        crown.add(pad);
      }
    }
    // Top crown pad
    const top = new THREE.Mesh(padGeo, pineDark);
    top.scale.set(0.36 * scale, 0.13 * scale, 0.32 * scale);
    top.position.y = 0.24 * scale;
    crown.add(top);
    g.add(crown);
    setShadow(g);
    group.add(g);
    swaying.push({ obj: crown, phase: rng() * 6.28, amp: 0.022, axis: 'z' });
    return g;
  }

  // ---- Weeping willow (垂柳) --------------------------------------------
  function makeWillow(x, z, scale = 1) {
    const y = groundHeight(x, z);
    const g = new THREE.Group();
    g.position.set(x, y - 0.04, z);
    const trunk = organicTube([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.08 * scale, 0.45 * scale, -0.04 * scale),
      new THREE.Vector3(-0.05 * scale, 0.9 * scale, 0.06 * scale),
      new THREE.Vector3(0.04 * scale, 1.3 * scale, 0),
    ], 0.095 * scale, 0.045 * scale, 6, 0x6b5541);
    trunk.material = barkMat;
    g.add(trunk);
    const crown = new THREE.Group();
    crown.position.set(0.04 * scale, 1.25 * scale, 0);
    const padGeo = new THREE.IcosahedronGeometry(1, 1);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 + rng() * 0.4;
      const r = (0.28 + rng() * 0.14) * scale;
      const pad = new THREE.Mesh(padGeo, pineLight);
      pad.scale.set(r * 1.3, r * 0.55, r * 1.3);
      pad.position.set(Math.cos(a) * 0.34 * scale, rng() * 0.15 * scale, Math.sin(a) * 0.34 * scale);
      crown.add(pad);
    }
    // Hanging fronds
    const frondGeo = new THREE.PlaneGeometry(0.075 * scale, 0.8 * scale, 1, 4);
    const frondMat = new THREE.MeshStandardMaterial({
      color: 0x8bb165, roughness: 0.85, side: THREE.DoubleSide, transparent: true, opacity: 0.95,
    });
    for (let i = 0; i < 26; i++) {
      const a = rng() * Math.PI * 2;
      const rr = (0.2 + rng() * 0.52) * scale;
      const frond = new THREE.Mesh(frondGeo, frondMat);
      frond.position.set(Math.cos(a) * rr, -0.3 * scale - rng() * 0.2 * scale, Math.sin(a) * rr);
      frond.rotation.y = a;
      frond.rotation.z = (rng() - 0.5) * 0.22;
      crown.add(frond);
    }
    g.add(crown);
    setShadow(g);
    group.add(g);
    swaying.push({ obj: crown, phase: rng() * 6.28, amp: 0.035, axis: 'x' });
    return g;
  }

  // ---- Plum blossom tree (梅花) -----------------------------------------
  function makePlumTree(x, z, scale = 1) {
    const y = groundHeight(x, z);
    const g = new THREE.Group();
    g.position.set(x, y - 0.04, z);
    const trunk = organicTube([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.12 * scale, 0.35 * scale, 0.04 * scale),
      new THREE.Vector3(-0.08 * scale, 0.72 * scale, -0.06 * scale),
      new THREE.Vector3(0.1 * scale, 1.02 * scale, 0.02 * scale),
    ], 0.08 * scale, 0.028 * scale, 5, 0x3e3028);
    trunk.material = darkBark;
    g.add(trunk);
    const crown = new THREE.Group();
    crown.position.y = 0.85 * scale;
    const blossomGeo = new THREE.IcosahedronGeometry(0.055 * scale, 0);
    for (let b = 0; b < 6; b++) {
      const a = (b / 6) * Math.PI * 2 + rng() * 0.4;
      const len = (0.35 + rng() * 0.3) * scale;
      const bx = Math.cos(a) * len, by = (rng() - 0.2) * 0.35 * scale, bz = Math.sin(a) * len;
      const branch = organicTube([
        new THREE.Vector3(0, -0.1 * scale, 0),
        new THREE.Vector3(bx * 0.5, by * 0.5, bz * 0.5),
        new THREE.Vector3(bx, by, bz),
      ], 0.028 * scale, 0.01 * scale, 4, 0x3e3028);
      branch.material = darkBark;
      crown.add(branch);
      for (let k = 0; k < 7; k++) {
        const fl = new THREE.Mesh(blossomGeo, rng() > 0.28 ? blossomPink : blossomWhite);
        fl.position.set(
          bx * (0.55 + rng() * 0.55) + (rng() - 0.5) * 0.14 * scale,
          by + (rng() - 0.5) * 0.14 * scale,
          bz * (0.55 + rng() * 0.55) + (rng() - 0.5) * 0.14 * scale
        );
        fl.scale.setScalar(0.7 + rng() * 0.8);
        crown.add(fl);
      }
    }
    g.add(crown);
    setShadow(g);
    group.add(g);
    swaying.push({ obj: crown, phase: rng() * 6.28, amp: 0.028, axis: 'z' });
    return g;
  }

  // ---- Bamboo grove (竹林) ----------------------------------------------
  const culmGeo = new THREE.CylinderGeometry(0.024, 0.032, 1, 6);
  const nodeGeo = new THREE.CylinderGeometry(0.034, 0.034, 0.018, 6);
  const leafGeo = new THREE.PlaneGeometry(0.055, 0.22);
  leafGeo.translate(0, 0.11, 0);
  const bambooLeaves = [];

  function makeBambooGrove(cx, cz, count = 14, radius = 1.1) {
    const g = new THREE.Group();
    const culmTr = [], nodeTr = [];
    for (let i = 0; i < count; i++) {
      const a = rng() * Math.PI * 2;
      const r = Math.sqrt(rng()) * radius;
      const x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r;
      const h = groundHeight(x, z);
      if (h < WATER_Y + 0.08) continue;
      const height = 1.35 + rng() * 1.15;
      const tiltX = (rng() - 0.5) * 0.12, tiltZ = (rng() - 0.5) * 0.12;
      culmTr.push({
        x, y: h + height / 2, z,
        rx: tiltX, rz: tiltZ,
        sy: height,
        color: rng() > 0.4 ? 0x72a154 : 0x5d8a46,
      });
      for (let s = 1; s <= 5; s++) {
        const yy = h + (s / 6) * height;
        nodeTr.push({ x: x - tiltZ * yy * 0.04, y: yy, z: z + tiltX * yy * 0.04 });
      }
      // Leaf sprays near top
      for (let k = 0; k < 7; k++) {
        const la = rng() * Math.PI * 2;
        const ly = h + height * (0.55 + rng() * 0.45);
        bambooLeaves.push({
          x: x + Math.cos(la) * 0.08, y: ly, z: z + Math.sin(la) * 0.08,
          rx: 0.5 + rng() * 0.7, ry: la, rz: (rng() - 0.5) * 1.0,
          sx: 0.8 + rng() * 0.6, sy: 0.8 + rng() * 0.6,
          color: rng() > 0.5 ? 0x5d9247 : 0x74a456,
        });
      }
    }
    g.add(instanced(culmGeo, bambooMat, culmTr, { castShadow: true }));
    g.add(instanced(nodeGeo, bambooNode, nodeTr));
    group.add(g);
    swaying.push({ obj: g, phase: rng() * 6.28, amp: 0.014, axis: 'z' });
    return g;
  }

  // ---- Scholar rocks (太湖石) -------------------------------------------
  function makeScholarRock(x, z, scale = 1) {
    const y = groundHeight(x, z);
    const g = new THREE.Group();
    g.position.set(x, y - 0.08, z);
    const lobes = 2 + Math.floor(rng() * 3);
    for (let i = 0; i < lobes; i++) {
      const geo = new THREE.IcosahedronGeometry(0.3 * scale * (0.7 + rng() * 0.6), 2);
      const pos = geo.attributes.position;
      for (let v = 0; v < pos.count; v++) {
        const vx = pos.getX(v), vy = pos.getY(v), vz = pos.getZ(v);
        const n = fbm(vx * 4.5 + i * 3.1, vz * 4.5 + vy * 3.2, 3);
        const f = 0.62 + n * 0.95;
        pos.setXYZ(v, vx * f, vy * f * 1.35, vz * f);
      }
      geo.computeVertexNormals();
      const m = new THREE.Mesh(geo, i % 3 === 0 ? mossRockMat : rockMat);
      m.position.set((rng() - 0.5) * 0.35 * scale, 0.2 * scale + i * 0.14 * scale, (rng() - 0.5) * 0.35 * scale);
      m.rotation.set(rng(), rng() * 6.28, rng());
      g.add(m);
    }
    setShadow(g);
    group.add(g);
    return g;
  }

  // ---- Lotus pads & flowers ---------------------------------------------
  function makeLotusPad(x, z, scale = 1) {
    const shape = new THREE.Shape();
    const R = 0.26 * scale;
    shape.absarc(0, 0, R, 0.22, Math.PI * 2 - 0.22, false);
    shape.lineTo(0, 0);
    const geo = new THREE.ShapeGeometry(shape, 18);
    geo.rotateX(-Math.PI / 2);
    const pad = new THREE.Mesh(geo, lilyMat);
    pad.position.set(x, WATER_Y + 0.012, z);
    pad.rotation.y = rng() * 6.28;
    group.add(pad);
    lotus.push({ obj: pad, baseY: pad.position.y, phase: rng() * 6.28, amp: 0.01 });
    return pad;
  }

  function makeLotusFlower(x, z, scale = 1) {
    const g = new THREE.Group();
    g.position.set(x, WATER_Y + 0.03, z);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.012, 0.14 * scale, 5), reedMat);
    stem.position.y = 0.07 * scale;
    g.add(stem);
    const petalGeo = new THREE.SphereGeometry(0.085 * scale, 6, 6);
    const mat = rng() > 0.4 ? lotusPink : lotusWhite;
    for (let ring = 0; ring < 2; ring++) {
      const n = ring === 0 ? 7 : 5;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + ring * 0.4;
        const p = new THREE.Mesh(petalGeo, mat);
        p.scale.set(0.55, 0.28, 1.35 - ring * 0.25);
        p.position.set(Math.cos(a) * (0.07 + ring * 0.025) * scale, (0.15 + ring * 0.02) * scale, Math.sin(a) * (0.07 + ring * 0.025) * scale);
        p.rotation.y = -a + Math.PI / 2;
        p.rotation.x = -0.45 + ring * 0.25;
        g.add(p);
      }
    }
    const seed = new THREE.Mesh(new THREE.ConeGeometry(0.045 * scale, 0.07 * scale, 7), seedMat);
    seed.position.y = 0.18 * scale;
    g.add(seed);
    group.add(g);
    lotus.push({ obj: g, baseY: g.position.y, phase: rng() * 6.28, amp: 0.014 });
    return g;
  }

  // ---- Ground grass & shoreline stones (instanced) ----------------------
  const grassTr = [], pebbleTr = [], reedTr = [], cattailTr = [];
  const bladeGeo = new THREE.ConeGeometry(0.019, 0.10, 4);
  bladeGeo.translate(0, 0.05, 0);
  const grassMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92, side: THREE.DoubleSide });
  const pebbleGeo = new THREE.DodecahedronGeometry(0.08, 0);
  const pebbleMat = new THREE.MeshStandardMaterial({ map: stoneTexture('#e6e2d8', '#b3afa4'), roughness: 0.96, flatShading: true });
  const reedGeo = new THREE.CylinderGeometry(0.006, 0.012, 0.42, 4);
  reedGeo.translate(0, 0.21, 0);
  const cattailGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.12, 6);

  // ---- Placement --------------------------------------------------------
  // Pines on prominent hilltops and rocky overlooks
  const pines = [
    [-8.4, -3.8, 1.05], [-3.2, -7.8, 0.95], [1.6, -6.5, 0.85],
    [8.5, -3.4, 1.0], [8.9, 3.0, 0.9], [-9.2, 2.8, 0.95],
    [-3.0, 7.2, 0.85], [3.0, 7.5, 0.95],
  ];
  for (const [px, pz, sc] of pines) {
    if (groundHeight(px, pz) > WATER_Y + 0.15) makePine(px, pz, sc);
  }

  // Willows leaning over the water
  const willows = [
    [-2.5, -1.5, 1.05], [2.6, 2.4, 1.0], [-8.4, -1.4, 0.9], [9.3, 0.0, 0.95],
  ];
  for (const [wx, wz, sc] of willows) {
    if (groundHeight(wx, wz) > WATER_Y + 0.05) makeWillow(wx, wz, sc);
  }

  // Plum trees near halls & courtyard
  const plums = [
    [-3.0, -5.2, 0.95], [-8.2, 6.6, 0.9], [7.8, 6.5, 0.85], [3.0, -5.7, 0.8],
  ];
  for (const [px, pz, sc] of plums) {
    if (groundHeight(px, pz) > WATER_Y + 0.15) makePlumTree(px, pz, sc);
  }

  // Bamboo groves
  const groves = [
    [-9.4, 5.6, 18, 1.2], [-9.0, 7.6, 14, 1.0],
    [9.7, -6.5, 16, 1.1], [-1.8, -8.6, 12, 0.9],
    [9.7, 4.4, 12, 0.9],
  ];
  for (const [gx, gz, cnt, rad] of groves) makeBambooGrove(gx, gz, cnt, rad);
  landmarks.push({
    name: 'Bamboo Grove', cn: '翠竹径',
    poem: 'Bend with the wind, and the wind will pass gently.',
    position: new THREE.Vector3(-9.4, groundHeight(-9.4, 5.6) + 1.8, 5.6),
    focus: new THREE.Vector3(-9.0, 0.8, 6.0), dist: 7.5,
  });
  // Add instanced bamboo leaves once
  group.add(instanced(leafGeo, bambooLeaf, bambooLeaves, { castShadow: false }));

  // Scholar rocks & garden stones
  const rocks = [
    [-3.6, -3.5, 0.9], [-7.6, -2.5, 1.05], [2.8, -2.6, 0.8],
    [7.2, -2.3, 0.95], [7.6, 2.8, 0.75], [3.8, 6.2, 1.0],
    [-2.0, 6.4, 0.85], [-8.0, 3.4, 0.7], [-0.6, -6.2, 0.8],
    [8.2, -5.8, 0.7], [-4.3, 7.8, 0.75],
  ];
  for (const [rx, rz, sc] of rocks) {
    if (groundHeight(rx, rz) > WATER_Y + 0.08) makeScholarRock(rx, rz, sc);
  }
  // Shoreline pebbles
  for (let i = 0; i < 260; i++) {
    const x = (rng() * 2 - 1) * 11.2, z = (rng() * 2 - 1) * 9.2;
    const h = groundHeight(x, z);
    if (h > WATER_Y - 0.12 && h < WATER_Y + 0.28) {
      pebbleTr.push({
        x, y: h + 0.02, z,
        rx: rng() * 3, ry: rng() * 6.28, rz: rng() * 3,
        sx: 0.5 + rng() * 1.4, sy: 0.35 + rng() * 0.6, sz: 0.5 + rng() * 1.3,
        color: rng() > 0.5 ? 0xf4f2ec : 0xd8d8d0,
      });
    }
  }
  group.add(instanced(pebbleGeo, pebbleMat, pebbleTr, { receiveShadow: true }));

  // Grass tufts across dry land (clustered for a soft, mossy look)
  for (let i = 0; i < 1600; i++) {
    const x = (rng() * 2 - 1) * 11.3, z = (rng() * 2 - 1) * 9.3;
    const h = groundHeight(x, z);
    if (h > WATER_Y + 0.16 && h < 1.5) {
      grassTr.push({
        x, y: h - 0.01, z,
        ry: rng() * 6.28, rx: (rng() - 0.5) * 0.35, rz: (rng() - 0.5) * 0.35,
        sx: 0.6 + rng() * 0.8, sy: 0.45 + rng() * 0.95, sz: 0.6 + rng() * 0.8,
        color: rng() > 0.5 ? 0x7ca062 : 0x5f8450,
      });
    }
  }
  group.add(instanced(bladeGeo, grassMat, grassTr));

  // Reeds & cattails along the water edge
  for (let i = 0; i < 240; i++) {
    const x = (rng() * 2 - 1) * 11.2, z = (rng() * 2 - 1) * 9.2;
    const h = groundHeight(x, z);
    if (h > WATER_Y - 0.22 && h < WATER_Y + 0.08) {
      reedTr.push({ x, y: h - 0.04, z, ry: rng() * 6.28, rx: (rng() - 0.5) * 0.35, rz: (rng() - 0.5) * 0.35, sy: 0.6 + rng() * 1.1 });
      if (rng() > 0.82) {
        cattailTr.push({ x, y: h + 0.3 * (0.6 + 1.1), z });
      }
    }
  }
  group.add(instanced(reedGeo, reedMat, reedTr));
  if (cattailTr.length) group.add(instanced(cattailGeo, cattailMat, cattailTr));

  // Lotus pond
  for (let i = 0; i < 34; i++) {
    const a = rng() * Math.PI * 2;
    const r = Math.sqrt(rng()) * 2.8;
    const x = -0.6 + Math.cos(a) * r, z = 0.45 + Math.sin(a) * r * 0.8;
    if (groundHeight(x, z) < WATER_Y - 0.4) makeLotusPad(x, z, 0.75 + rng() * 0.65);
  }
  for (let i = 0; i < 12; i++) {
    const a = rng() * Math.PI * 2;
    const r = Math.sqrt(rng()) * 2.3;
    const x = -0.6 + Math.cos(a) * r, z = 0.45 + Math.sin(a) * r * 0.75;
    if (groundHeight(x, z) < WATER_Y - 0.5) makeLotusFlower(x, z, 0.8 + rng() * 0.45);
  }
  landmarks.push({
    name: 'Lotus Breeze Pond', cn: '荷风池',
    poem: 'Koi weave beneath the pads; the lotus opens only for the quiet.',
    position: new THREE.Vector3(-0.7, 0.55, 0.45),
    focus: new THREE.Vector3(-0.7, 0.0, 0.45), dist: 7.5,
  });

  return { group, swaying, lotus, landmarks };
}
