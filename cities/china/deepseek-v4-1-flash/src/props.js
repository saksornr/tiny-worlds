/* ------------------------------------------------------------------ */
/*  Street furniture & small everyday details                          */
/*  lamps, market stalls, benches, staircase gate, garlands, buoys,    */
/*  floating river lanterns and plaza planters                         */
/* ------------------------------------------------------------------ */
import * as THREE from 'three';
import { SITES } from './layout.js';
import { WORLD, SHOP_SIGNS } from './config.js';
import { FACADE_INDEX, FACADE_DEFS } from './buildings.js';
import {
  makeCanvas, makeTexture, mergeAll, box, cyl, sphere, cone, makeRoofGeometry, polyZExtentAtX,
  TAU, lerp, clamp, mulberry32,
} from './utils.js';

function std(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.75, metalness: 0.05, ...extra });
}

function makeStripeTexture(a, b, stripes = 8) {
  const { canvas, ctx, w, h } = makeCanvas(128, 64);
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? a : b;
    ctx.fillRect((i / stripes) * w, 0, w / stripes + 1, h);
  }
  // scalloped bottom edge
  ctx.fillStyle = 'rgba(0,0,0,0.16)';
  ctx.fillRect(0, h - 6, w, 6);
  return makeTexture(canvas, { aniso: 4 });
}

export function createProps(ctx) {
  const { rng, terrain: T, signs } = ctx;
  const group = new THREE.Group();
  group.name = 'props';
  const polys = T.polys;

  /* ---------------- materials ---------------- */
  const ironMat = std('#2a2a2c', { roughness: 0.55, metalness: 0.55 });
  const goldMetal = std('#c99a45', { roughness: 0.32, metalness: 0.85, envMapIntensity: 1.2 });
  const woodDark = std('#3c2517', { roughness: 0.82 });
  const woodWarm = std('#8a5530', { roughness: 0.72 });
  const stoneMat = std('#b9ae9c', { roughness: 0.85 });
  const lampHeadMat = new THREE.MeshBasicMaterial({ color: '#ffe0a6', toneMapped: false });
  ctx.mood.registerSign(lampHeadMat, { day: 0.94, night: 2.1 });
  const lanternRedMat = std('#d23a25', { emissive: '#ff431c', emissiveIntensity: 0.5, roughness: 0.5 });
  ctx.mood.registerEmissive(lanternRedMat, { day: 0.38, night: 2.2, curve: 1.1 });

  const poleGeoms = [], headGeoms = [], woodDarkGeoms = [], woodWarmGeoms = [], goldGeoms = [], lanternGeoms = [], stoneGeoms = [], lampGeoms = [];
  const awnMats = new Map();
  const stripeMats = {
    red: makeStripeTexture('#c8392b', '#f3e4c6'),
    teal: makeStripeTexture('#2f7a78', '#f1e6cf'),
    gold: makeStripeTexture('#d9a13a', '#8a2c22'),
    indigo: makeStripeTexture('#2c4a7c', '#efe3cc'),
  };
  for (const [k, tex] of Object.entries(stripeMats)) {
    const m = std('#ffffff', { map: tex, roughness: 0.8, side: THREE.DoubleSide });
    awnMats.set(k, m);
  }
  const awnGeoms = { red: [], teal: [], gold: [], indigo: [] };
  const stallGoodGeoms = { red: [], green: [], gold: [], pale: [] };
  const stallGoodMats = {
    red: std('#c63a26', { roughness: 0.6 }), green: std('#5b9a3e', { roughness: 0.65 }),
    gold: std('#e0a83c', { roughness: 0.6 }), pale: std('#eadfc6', { roughness: 0.7 }),
  };

  function shadowAll(mesh, cast = true) {
    mesh.castShadow = cast;
    mesh.receiveShadow = true;
    return mesh;
  }

  /* ---------------- street lamps ---------------- */
  function addLamp(x, z, { y = null, h = 0.36, arm = 1, s = 1, color = [1.0, 0.72, 0.38], glowSize = 0.7 } = {}) {
    const info = T.infoAt(x, z);
    if (y === null) {
      if (!info.inside) return;
      y = info.y;
    }
    if (info.inside && Math.abs(info.y - y) > 0.25) y = info.y;
    poleGeoms.push(cyl(0.014 * s, 0.024 * s, h * s, 6, x, y + (h * s) / 2, z));
    poleGeoms.push(cyl(0.035 * s, 0.045 * s, 0.035 * s, 8, x, y + 0.017 * s, z));
    // curved arm toward +Z (or +X when arm === 2 flips)
    const ax = arm === 2 ? 1 : 0, az = arm === 2 ? 0 : 1;
    poleGeoms.push(box(0.12 * s, 0.016 * s, 0.016 * s, x + ax * 0.055 * s, y + h * s, z + az * 0.055 * s, arm === 2 ? Math.PI / 2 : 0));
    const hx = x + ax * 0.1 * s, hz = z + az * 0.1 * s;
    poleGeoms.push(box(0.02 * s, 0.05 * s, 0.02 * s, hx, y + h * s - 0.02 * s, hz));
    lampGeoms.push(cyl(0.04 * s, 0.062 * s, 0.03 * s, 8, hx, y + h * s - 0.045 * s, hz));
    ctx.glows.push({ x: hx, y: y + h * s - 0.085 * s, z: hz, color, size: glowSize, phase: rng() * 10, mode: 'lamp' });
  }

  // north bank promenade (hand-spaced along the shore lane, clear of stalls & the dance square)
  for (const x of [-6.3, -4.72, -3.52, -2.32, -1.28, -0.18, 0.46, 1.62, 2.74, 3.72]) {
    const ext = polyZExtentAtX(polys.north[0], x);
    if (!ext) continue;
    addLamp(x, ext[1] - 0.26, { y: 0.45, h: 0.4 });
  }
  // Liberation Plaza (top terrace)
  for (const [x, z] of [[-2.42, -0.6], [-0.28, -0.6], [-2.42, 0.58], [-0.26, 0.58]]) {
    const info = T.infoAt(x, z);
    if (info.inside && info.layer === 6) addLamp(x, z, { y: info.y, h: 0.42, arm: 2, s: 1.05, glowSize: 0.78 });
  }
  // south bank around the hotpot terrace
  for (const [x, z] of [[2.95, 6.42], [5.72, 8.02], [3.02, 8.12], [5.05, 9.2], [2.5, 7.35]]) {
    const info = T.infoAt(x, z);
    if (info.inside && info.region === 'south') addLamp(x, z, { y: info.y, h: 0.38, arm: 2, s: 0.95, glowSize: 0.72 });
  }
  // Nanshan lookout
  for (const [x, z] of [[7.5 - 0.9, 8.95], [7.5 + 0.78, 8.95]]) {
    const info = T.infoAt(x, z);
    if (info.inside && info.layer === 3) addLamp(x, z, { y: info.y, h: 0.36, s: 0.9, glowSize: 0.66 });
  }
  // peninsula shore west & east lamps
  for (const [x, z] of [[-7.5, 1.2], [4.1, 2.35], [2.3, -2.9], [-4.6, 1.6]]) {
    const info = T.infoAt(x, z);
    if (info.inside) addLamp(x, z, { y: info.y, h: 0.36, s: 0.95 });
  }

  /* ---------------- market stalls on the north promenade ---------------- */
  const stallTexts = ['串串香', '冰粉', '陈麻花', '酸辣粉', '抄手'];
  const stallAwnings = ['red', 'teal', 'gold', 'indigo', 'red'];
  const stallXs = [-4.2, -2.95, -0.75, 0.82, 2.42];
  stallXs.forEach((x, i) => {
    const e0 = polyZExtentAtX(polys.north[0], x);
    const e1 = polyZExtentAtX(polys.north[1], x);
    if (!e0 || !e1) return;
    const zFront = e1[1], zBack = e0[1];
    const zc = zFront + 0.1; // tucked against the terrace riser so the shore lane stays open
    const y = 0.45;
    const w = 0.5, d = 0.24, h = 0.3;
    // counter + legs
    woodWarmGeoms.push(box(w, 0.03, d, x, y + h, zc));
    woodWarmGeoms.push(box(w, 0.16, 0.025, x, y + h - 0.09, zc + d / 2 - 0.012));
    woodDarkGeoms.push(box(0.03, h, 0.03, x - w / 2 + 0.02, y + h / 2, zc + d / 2 - 0.02));
    woodDarkGeoms.push(box(0.03, h, 0.03, x + w / 2 - 0.02, y + h / 2, zc + d / 2 - 0.02));
    woodDarkGeoms.push(box(w - 0.04, 0.025, d - 0.03, x, y + h * 0.55, zc));
    // awning poles
    for (const sx of [-1, 1]) {
      woodDarkGeoms.push(cyl(0.012, 0.014, 0.56, 5, x + sx * (w / 2 - 0.01), y + h + 0.24, zc + d / 2 - 0.01));
      woodDarkGeoms.push(cyl(0.012, 0.014, 0.44, 5, x + sx * (w / 2 - 0.01), y + h + 0.19, zc - d / 2 + 0.01));
    }
    // sloped striped awning
    const awn = box(w + 0.14, 0.018, d + 0.26, 0, 0, 0);
    awn.rotateX(0.3);
    awn.translate(x, y + h + 0.45, zc + 0.04);
    awnGeoms[stallAwnings[i]].push(awn);
    // front valance
    const val = new THREE.PlaneGeometry(w + 0.14, 0.07);
    val.rotateX(0.3);
    val.translate(x, y + h + 0.39, zc + d / 2 + 0.17);
    awnGeoms[stallAwnings[i]].push(val);
    // goods on the counter
    for (let k = 0; k < 9; k++) {
      const gx = x - w / 2 + 0.06 + rng() * (w - 0.12);
      const gz = zc - 0.05 + rng() * 0.08;
      const kind = (i + k) % 4;
      const key = ['red', 'green', 'gold', 'pale'][kind];
      const g = kind === 0 ? sphere(0.024, 6, 5, gx, y + h + 0.04, gz)
        : kind === 1 ? sphere(0.022, 6, 5, gx, y + h + 0.038, gz)
        : kind === 2 ? cyl(0.026, 0.026, 0.035, 7, gx, y + h + 0.035, gz)
        : box(0.046, 0.03, 0.036, gx, y + h + 0.033, gz, rng() * 1.2);
      stallGoodGeoms[key].push(g);
    }
    // steaming pot / tray glow
    ctx.glows.push({ x, y: y + 0.63, z: zc + 0.1, color: [1.0, 0.58, 0.26], size: 0.62, phase: rng() * 10, mode: 'lamp' });
    // hanging little lanterns at both awning corners
    for (const sx of [-1, 1]) {
      lanternGeoms.push(sphere(0.036, 7, 5, 0, 0, 0).scale(1, 1.2, 1).translate(x + sx * (w / 2 + 0.02), y + h + 0.34, zc + d / 2 + 0.1));
      ctx.glows.push({ x: x + sx * (w / 2 + 0.02), y: y + h + 0.34, z: zc + d / 2 + 0.12, color: [1.0, 0.4, 0.18], size: 0.45, phase: rng() * 10, mode: 'lamp' });
    }
    // shop sign above the counter front
    signs.addShop(stallTexts[i], 0.4, 0.133, x, y + h + 0.19, zc + d / 2 + 0.05, 0);
  });

  /* ---------------- benches ---------------- */
  function addBench(x, z, y, rotY = 0) {
    const c = Math.cos(rotY), s = Math.sin(rotY);
    const local = (lx, ly, lz) => [x + lx * c + lz * s, y + ly, z - lx * s + lz * c];
    const seat = box(0.36, 0.028, 0.12, 0, 0, 0); seat.rotateY(rotY);
    const [sx, sy, sz] = local(0, 0.14, 0); seat.translate(sx, sy, sz);
    woodWarmGeoms.push(seat);
    const back = box(0.36, 0.1, 0.024, 0, 0, 0); back.rotateY(rotY);
    const [bx, by, bz] = local(0, 0.235, -0.065); back.translate(bx, by, bz);
    woodWarmGeoms.push(back);
    for (const sd of [-1, 1]) {
      const leg = box(0.026, 0.14, 0.11, 0, 0, 0); leg.rotateY(rotY);
      const [lx, ly, lz] = local(sd * 0.14, 0.07, 0); leg.translate(lx, ly, lz);
      ironMat && woodDarkGeoms.push(leg);
    }
  }
  {
    const b1 = T.infoAt(-2.25, 0.38);
    if (b1.inside) addBench(-2.25, 0.38, b1.y, 0.5);
    const b2 = T.infoAt(-0.45, 0.32);
    if (b2.inside) addBench(-0.45, 0.32, b2.y, -0.5);
    const b3 = T.infoAt(-5.6, -8.25);
    if (b3.inside) addBench(-5.6, -8.25, b3.y, Math.PI);
  }

  /* ---------------- staircase gate (山城步道) ---------------- */
  {
    const gx = -0.78;
    const e0 = polyZExtentAtX(polys.pen[0], gx);
    const zGate = e0[1] + 0.34;
    const y0 = 0.62;
    for (const sx of [-0.42, 0.42]) {
      woodDarkGeoms.push(box(0.06, 0.72, 0.06, gx + sx, y0 + 0.36, zGate));
      woodDarkGeoms.push(box(0.1, 0.04, 0.1, gx + sx, y0 + 0.02, zGate));
      stoneGeoms.push(box(0.11, 0.05, 0.11, gx + sx, y0 + 0.025, zGate));
    }
    woodDarkGeoms.push(box(1.02, 0.055, 0.07, gx, y0 + 0.74, zGate));
    // little tiled rooflet
    const roof = makeRoofGeometry(1.16, 0.26, 0.1, { lift: 0.08, curve: 1.6 });
    roof.translate(gx, y0 + 0.77, zGate);
    roofGeoms.push(roof);
    signs.addShop('山城步道', 0.5, 0.167, gx, y0 + 0.64, zGate + 0.046, 0);
    for (const sx of [-0.5, 0.5]) {
      lanternGeoms.push(sphere(0.045, 8, 6, 0, 0, 0).scale(1, 1.18, 1).translate(gx + sx, y0 + 0.63, zGate + 0.09));
      ctx.glows.push({ x: gx + sx, y: y0 + 0.63, z: zGate + 0.11, color: [1.0, 0.42, 0.18], size: 0.6, phase: rng() * 10, mode: 'lamp' });
    }
  }

  /* ---------------- lantern garlands on the north promenade ---------------- */
  const roofGeoms = [];
  function addGarland(x0, x1, z, y, n = 7, sag = 0.16) {
    for (const px of [x0 - 0.06, x1 + 0.06]) {
      woodDarkGeoms.push(cyl(0.018, 0.024, 0.76, 6, px, y + 0.38, z));
      woodDarkGeoms.push(sphere(0.03, 6, 5, px, y + 0.78, z));
    }
    const pts = [];
    for (let i = 0; i <= 8; i++) {
      const s = i / 8;
      pts.push([lerp(x0, x1, s), y + 0.76 - sag * 4 * s * (1 - s), z]);
    }
    for (let i = 0; i < 8; i++) {
      const g = new THREE.CylinderGeometry(0.007, 0.007, pts[i + 1][0] - pts[i][0] + 0.01, 4);
      g.rotateZ(Math.PI / 2);
      g.rotateZ(-Math.atan2(pts[i + 1][1] - pts[i][1], pts[i + 1][0] - pts[i][0]));
      g.translate((pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2, z);
      woodDarkGeoms.push(g);
    }
    for (let k = 0; k < n; k++) {
      const s = (k + 0.5) / n;
      const lx = lerp(x0, x1, s), ly = y + 0.76 - sag * 4 * s * (1 - s) - 0.07;
      lanternGeoms.push(sphere(0.048, 8, 6, 0, 0, 0).scale(1, 1.2, 1).translate(lx, ly, z));
      goldGeoms.push(cyl(0.016, 0.022, 0.02, 6, lx, ly + 0.066, z));
      goldGeoms.push(cyl(0.02, 0.008, 0.05, 5, lx, ly - 0.085, z));
      ctx.glows.push({ x: lx, y: ly, z: z + 0.02, color: [1.0, 0.42, 0.18], size: 0.58, phase: rng() * 10, mode: 'lamp' });
    }
  }
  {
    const y = 0.45;
    for (const [x0, x1] of [[1.3, 2.0], [-5.02, -4.62]]) {
      const e1 = polyZExtentAtX(polys.north[1], (x0 + x1) / 2);
      const e0 = polyZExtentAtX(polys.north[0], (x0 + x1) / 2);
      if (e1 && e0) addGarland(x0, x1, (e1[1] + e0[1]) / 2 - 0.12, y, 5, 0.13);
    }
  }

  /* ---------------- plaza planters ---------------- */
  {
    const spots = [[-2.58, 0.08], [-0.1, 0.12], [-1.95, -0.78], [-0.75, -0.78]];
    for (const [px, pz] of spots) {
      const info = T.infoAt(px, pz);
      if (!info.inside || info.layer !== 6) continue;
      stoneGeoms.push(cyl(0.1, 0.085, 0.09, 10, px, info.y + 0.045, pz));
      stallGoodGeoms.green.push(sphere(0.085, 8, 6, px, info.y + 0.12, pz));
      for (let k = 0; k < 6; k++) {
        const a = rng() * TAU, rr = rng() * 0.07;
        stallGoodGeoms[['red', 'gold', 'pale'][k % 3]].push(sphere(0.022, 6, 5, px + Math.cos(a) * rr, info.y + 0.17 + rng() * 0.03, pz + Math.sin(a) * rr));
      }
    }
  }

  /* ---------------- buoys in the river ---------------- */
  const buoyData = [
    [6.2, 2.6, 'g'], [8.4, 4.0, 'r'], [-4.4, -4.6, 'g'], [-5.9, -5.8, 'r'], [0.6, 6.3, 'r'], [1.9, 7.5, 'g'],
    [8.3, -3.8, 'r'], [9.7, -2.2, 'g'], [-9.9, -0.9, 'r'], [-10.4, 1.9, 'g'], [10.7, 2.4, 'r'], [11.3, 5.4, 'g'],
    [6.8, 0.2, 'r'], [-2.2, 5.2, 'g'], [-11.0, -3.6, 'r'], [-10.6, 4.4, 'g'],
  ];
  for (const [bx, bz, kind] of buoyData) {
    const info = T.infoAt(bx, bz);
    if (info.inside || Math.hypot(bx, bz) > 12.15) continue;
    stoneGeoms.push(cyl(0.05, 0.07, 0.07, 8, bx, WORLD.waterY + 0.035, bz));
    stoneGeoms.push(cyl(0.018, 0.018, 0.1, 5, bx, WORLD.waterY + 0.12, bz));
    ctx.glows.push({
      x: bx, y: WORLD.waterY + 0.19, z: bz,
      color: kind === 'g' ? [0.22, 1.0, 0.48] : [1.0, 0.26, 0.16], size: 0.5, phase: rng() * 10, mode: 'blink',
    });
  }

  /* ---------------- merge static prop batches ---------------- */
  const batches = [
    [poleGeoms, ironMat, true], [lampGeoms, lampHeadMat, false], [woodDarkGeoms, woodDark, true],
    [woodWarmGeoms, woodWarm, true], [goldGeoms, goldMetal, false], [lanternGeoms, lanternRedMat, false],
    [stoneGeoms, stoneMat, true], [roofGeoms, ctx.buildings.roofMat, true],
    [stallGoodGeoms.red, stallGoodMats.red, false], [stallGoodGeoms.green, stallGoodMats.green, false],
    [stallGoodGeoms.gold, stallGoodMats.gold, false], [stallGoodGeoms.pale, stallGoodMats.pale, false],
  ];
  for (const [k, mat] of Object.entries(awnMats)) batches.push([awnGeoms[k], mat, true]);
  for (const [geoms, mat, cast] of batches) {
    if (!geoms || !geoms.length) continue;
    const mesh = new THREE.Mesh(mergeAll(geoms), mat);
    shadowAll(mesh, cast);
    group.add(mesh);
  }

  /* ---------------- floating lotus river lanterns ---------------- */
  const LOTUS_N = 30;
  const lotusPink = std('#ffd7e2', { roughness: 0.55, emissive: new THREE.Color('#ff7a9c'), emissiveIntensity: 0.15 });
  ctx.mood.registerEmissive(lotusPink, { day: 0.12, night: 1.6, curve: 1.25 });
  const lotusCoreMat = new THREE.MeshBasicMaterial({ color: '#ffd889', toneMapped: false });
  ctx.mood.registerSign(lotusCoreMat, { day: 0.8, night: 1.9 });

  // merged petal geometry: 8 petals (cones laid outward) + base
  const petalGeos = [];
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * TAU;
    const petal = new THREE.ConeGeometry(0.026, 0.085, 5);
    petal.scale(1, 1, 0.45);
    petal.rotateX(1.05);
    petal.rotateY(a);
    petal.translate(Math.sin(a) * 0.042, 0.035, Math.cos(a) * 0.042);
    petalGeos.push(petal);
  }
  petalGeos.push(cyl(0.05, 0.03, 0.025, 8, 0, 0.012, 0));
  const petalGeo = mergeAll(petalGeos);
  const coreGeo = sphere(0.028, 8, 6, 0, 0.045, 0);
  const petalsInst = new THREE.InstancedMesh(petalGeo, lotusPink, LOTUS_N);
  const coresInst = new THREE.InstancedMesh(coreGeo, lotusCoreMat, LOTUS_N);
  petalsInst.frustumCulled = false;
  coresInst.frustumCulled = false;
  const lotuses = [];
  const lrng = mulberry32(4242);
  let lotusTries = 0;
  while (lotuses.length < LOTUS_N && lotusTries < 4000) {
    lotusTries++;
    // clusters: mix of shore-hugging rings and open river
    const a = lrng() * TAU;
    const r = 3.6 + Math.pow(lrng(), 0.7) * 8.1;
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (Math.hypot(x, z) > 12.0) continue;
    if (T.infoAt(x, z).inside) continue;
    // keep clear of cableway / bridges / stilt houses roughly
    if (Math.hypot(x + 1.45, z + 4.72) < 0.7 || Math.hypot(x + 8.3, z + 4.47) < 0.7) continue;
    let ok = true;
    for (const l of lotuses) if (Math.hypot(l.x - x, l.z - z) < 0.42) { ok = false; break; }
    if (!ok) continue;
    lotuses.push({
      x, z, phase: lrng() * TAU, rot: lrng() * TAU, speed: 0.04 + lrng() * 0.05, amp: 0.1 + lrng() * 0.22,
      scale: 0.85 + lrng() * 0.5, drift: (lrng() - 0.5) * 0.2,
    });
    ctx.glows.push({ x, y: WORLD.waterY + 0.1, z, color: [1.0, 0.6, 0.36], size: 0.52, phase: lrng() * 10, mode: 'lotus' });
  }
  const lotusDummy = new THREE.Object3D();
  function updateLotuses(t) {
    for (let i = 0; i < lotuses.length; i++) {
      const l = lotuses[i];
      lotusDummy.position.set(
        l.x + Math.cos(t * l.speed + l.phase) * l.amp,
        WORLD.waterY + 0.018 + Math.sin(t * 1.4 + l.phase) * 0.012,
        l.z + Math.sin(t * l.speed * 0.8 + l.phase * 1.7) * l.amp + Math.sin(t * 0.05 + l.phase) * l.drift,
      );
      lotusDummy.rotation.set(Math.sin(t * 1.1 + l.phase) * 0.06, l.rot + t * 0.12, Math.cos(t * 1.3 + l.phase) * 0.06);
      lotusDummy.scale.setScalar(l.scale);
      lotusDummy.updateMatrix();
      petalsInst.setMatrixAt(i, lotusDummy.matrix);
      coresInst.setMatrixAt(i, lotusDummy.matrix);
    }
    petalsInst.instanceMatrix.needsUpdate = true;
    coresInst.instanceMatrix.needsUpdate = true;
  }
  group.add(petalsInst, coresInst);
  updateLotuses(0);

  ctx.scene.add(group);

  return {
    group,
    update(t) {
      updateLotuses(t);
    },
  };
}
