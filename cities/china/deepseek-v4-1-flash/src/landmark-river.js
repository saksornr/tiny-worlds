/* ------------------------------------------------------------------ */
/*  Yangtze cableway + the three bridges of the diorama                */
/* ------------------------------------------------------------------ */
import * as THREE from 'three';
import { SITES } from './layout.js';
import { addPick, std } from './landmark-kit.js';
import { mergeAll, box, cyl, sphere, beamGeo, TAU, lerp, clamp, smoothstep } from './utils.js';

/* ================================================================== */
/*  长江索道 Yangtze River Cableway                                    */
/* ================================================================== */

export function createCableway(ctx) {
  const { rng, terrain: T, signs } = ctx;
  const C = SITES.cableway;
  const A = new THREE.Vector3(...C.penAnchor);
  const B = new THREE.Vector3(...C.southAnchor);
  const ab = new THREE.Vector3().subVectors(B, A);
  const lenXZ = Math.hypot(ab.x, ab.z);
  const rot = Math.atan2(ab.x, ab.z);
  const px = -ab.z / lenXZ, pz = ab.x / lenXZ; // horizontal perpendicular

  const group = new THREE.Group();
  group.name = 'cableway';

  const plaster = std('#e7d8bd', { roughness: 0.85 });
  const plasterWarm = std('#d5bf9c', { roughness: 0.86 });
  const roofSlate = std('#3a4046', { roughness: 0.62, metalness: 0.2 });
  const steelRed = std('#b8382a', { roughness: 0.44, metalness: 0.35, envMapIntensity: 0.7 });
  const steelRedDark = std('#8e2a20', { roughness: 0.5, metalness: 0.3 });
  const cableMat = std('#2c2e33', { roughness: 0.5, metalness: 0.6 });
  const wheelMat = std('#d7d9dc', { roughness: 0.35, metalness: 0.7 });
  const windowMat = new THREE.MeshBasicMaterial({ color: '#ffd58c', toneMapped: false });
  ctx.mood.registerSign(windowMat, { day: 0.82, night: 1.65 });
  const cabinRed = std('#c93c2c', { roughness: 0.4, metalness: 0.22, envMapIntensity: 0.75 });
  const cabinWhite = std('#f1ece1', { roughness: 0.45, metalness: 0.15 });
  const cabinGlass = std('#2a3440', { roughness: 0.18, metalness: 0.45, emissive: new THREE.Color('#ffd287'), emissiveIntensity: 0.4 });
  ctx.mood.registerEmissive(cabinGlass, { day: 0.3, night: 2.0, curve: 1.1 });

  const white = [], red = [], dark = [], roofs = [], winG = [], wheelG = [], stone = [];

  /* ---------- peninsula station (upper town) ---------- */
  const penY = T.infoAt(1.72, 0.98).inside ? T.infoAt(1.72, 0.98).y : C.penBase[1];
  // body
  white.push(box(0.64, 0.62, 0.52, 1.68, penY + 0.31, 0.95));
  roofs.push(box(0.76, 0.07, 0.64, 1.68, penY + 0.665, 0.95));
  roofs.push(box(0.12, 0.05, 0.12, 1.68, penY + 0.72, 0.95));
  // timber trim posts on the front
  for (const sx of [-0.31, -0.1, 0.1, 0.31]) {
    red.push(box(0.045, 0.62, 0.045, 1.68 + sx, penY + 0.31, 1.215));
  }
  for (const sx of [-0.2, 0.01, 0.2]) {
    winG.push(planeXZ(0.15, 0.24, 1.68 + sx, penY + 0.36, 1.213));
  }
  // front stairs down toward the plaza
  for (let i = 0; i < 5; i++) {
    stone.push(box(0.34, 0.08, 0.13, 1.68, penY - 0.02 - i * 0.07, 1.24 + i * 0.11));
  }
  // tower legs (red steel) up to the anchor
  for (const [lx, lz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const bx = A.x + lx * 0.16, bz = A.z + lz * 0.16;
    const tx = A.x + lx * 0.05, tz = A.z + lz * 0.05;
    const by = penY + 0.0;
    red.push(beamGeo([bx, by, bz], [tx, A.y - 0.06, tz], 0.055, 0.055));
  }
  for (let lvl = 0; lvl < 4; lvl++) {
    const t0 = 0.14 + lvl * 0.22, t1 = t0 + 0.22;
    const w0 = lerp(0.16, 0.05, t0), w1 = lerp(0.16, 0.05, t1);
    const y0 = lerp(penY, A.y - 0.06, t0), y1 = lerp(penY, A.y - 0.06, t1);
    for (const s of [-1, 1]) {
      red.push(beamGeo([A.x + s * w0, y0, A.z + w0], [A.x - s * w1, y1, A.z + w1], 0.028, 0.028));
      red.push(beamGeo([A.x - s * w0, y0, A.z + w0], [A.x + s * w1, y1, A.z + w1], 0.028, 0.028));
    }
  }
  // head beam + sheave wheel
  red.push(box(0.3, 0.1, 0.3, A.x, A.y - 0.01, A.z));
  wheelG.push(new THREE.TorusGeometry(0.085, 0.02, 6, 16).rotateY(Math.PI / 2).rotateY(rot).translate(A.x, A.y - 0.075, A.z));

  /* ---------- south bank station ---------- */
  const sY = T.infoAt(5.45, 6.9).inside ? T.infoAt(5.45, 6.9).y : C.southBase[1];
  white.push(box(0.7, 0.72, 0.58, 5.42, sY + 0.36, 6.9));
  roofs.push(box(0.82, 0.07, 0.7, 5.42, sY + 0.755, 6.9));
  for (const sx of [-0.33, -0.11, 0.11, 0.33]) {
    red.push(box(0.05, 0.72, 0.05, 5.42 + sx, sY + 0.36, 7.195));
  }
  for (const sx of [-0.22, 0, 0.22]) {
    winG.push(planeXZ(0.17, 0.3, 5.42 + sx, sY + 0.4, 7.193));
  }
  for (let i = 0; i < 4; i++) {
    stone.push(box(0.36, 0.08, 0.13, 5.42, sY - 0.02 - i * 0.07, 7.22 + i * 0.11));
  }
  // pylon behind the station climbing to the anchor
  for (const [lx, lz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const bx = B.x + lx * 0.17, bz = B.z + lz * 0.15;
    const tx = B.x + lx * 0.055, tz = B.z + lz * 0.055;
    red.push(beamGeo([bx, sY, bz], [tx, B.y - 0.06, tz], 0.065, 0.065));
  }
  const pylonH = B.y - 0.06 - sY;
  for (let lvl = 0; lvl < 4; lvl++) {
    const t0 = 0.1 + lvl * 0.225, t1 = t0 + 0.225;
    const w0 = lerp(0.17, 0.055, t0), w1 = lerp(0.17, 0.055, t1);
    const y0 = sY + pylonH * t0, y1 = sY + pylonH * t1;
    for (const s of [-1, 1]) {
      red.push(beamGeo([B.x + s * w0, y0, B.z + w0], [B.x - s * w1, y1, B.z + w1], 0.03, 0.03));
      red.push(beamGeo([B.x - s * w0, y0, B.z + w0], [B.x + s * w1, y1, B.z + w1], 0.03, 0.03));
    }
  }
  red.push(box(0.32, 0.11, 0.3, B.x, B.y - 0.01, B.z));
  wheelG.push(new THREE.TorusGeometry(0.085, 0.02, 6, 16).rotateY(Math.PI / 2).rotateY(rot).translate(B.x, B.y - 0.075, B.z));

  /* ---------- cables ---------- */
  const cableGeoms = [];
  const cableCurves = [];
  for (const side of [-1, 1]) {
    const ox = px * 0.07 * side, oz = pz * 0.07 * side;
    const pts = [];
    for (let i = 0; i <= 14; i++) {
      const s = i / 14;
      const p = new THREE.Vector3().lerpVectors(A, B, s);
      p.x += ox; p.z += oz;
      p.y -= 0.19 * 4 * s * (1 - s);
      pts.push(p);
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const tube = new THREE.TubeGeometry(curve, 36, 0.012, 5, false);
    cableGeoms.push(tube);
    cableCurves.push({ curve, ox, oz });
  }
  // thin haul ropes above the tracks (slight extra sag)
  for (const side of [-1, 1]) {
    const ox = px * 0.07 * side, oz = pz * 0.07 * side;
    const pts = [];
    for (let i = 0; i <= 10; i++) {
      const s = i / 10;
      const p = new THREE.Vector3().lerpVectors(A, B, s);
      p.x += ox * 0.7; p.z += oz * 0.7;
      p.y += 0.07 - 0.3 * 4 * s * (1 - s);
      pts.push(p);
    }
    cableGeoms.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.006, 4, false));
  }

  /* ---------- merge stations ---------- */
  const batches = [
    [white, plaster, true], [red, steelRed, true], [roofs, roofSlate, true], [dark, steelRedDark, false],
    [winG, windowMat, false], [wheelG, wheelMat, false], [stone, std('#c9bea8', { roughness: 0.85 }), false],
    [cableGeoms, cableMat, false],
  ];
  for (const [geoms, mat, cast] of batches) {
    if (!geoms.length) continue;
    const mesh = new THREE.Mesh(mergeAll(geoms), mat);
    mesh.castShadow = cast;
    mesh.receiveShadow = mat.isMeshStandardMaterial;
    group.add(mesh);
  }

  /* ---------- cabins ---------- */
  function buildCabin() {
    const cab = new THREE.Group();
    const bodyGeoms = [
      box(0.12, 0.05, 0.07, 0, 0.0, 0),        // carriage grip
      box(0.035, 0.16, 0.035, 0, -0.095, 0),   // hanger arm
      box(0.31, 0.065, 0.2, 0, -0.335, 0),     // lower skirt
      box(0.33, 0.04, 0.22, 0, -0.155, 0),     // roof
      box(0.02, 0.2, 0.21, -0.155, -0.26, 0),
      box(0.02, 0.2, 0.21, 0.155, -0.26, 0),
    ];
    const whiteGeoms = [box(0.34, 0.022, 0.23, 0, -0.138, 0), box(0.2, 0.03, 0.14, 0, -0.375, 0)];
    const glassGeoms = [
      box(0.27, 0.1, 0.21, 0, -0.24, 0),
    ];
    const wheelGeoms = [
      cyl(0.03, 0.03, 0.03, 8, -0.045, 0.02, 0).rotateX(Math.PI / 2),
      cyl(0.03, 0.03, 0.03, 8, 0.045, 0.02, 0).rotateX(Math.PI / 2),
    ];
    const add = (geoms, mat) => {
      const m = new THREE.Mesh(mergeAll(geoms), mat);
      m.castShadow = true;
      cab.add(m);
    };
    add(bodyGeoms, cabinRed);
    add(whiteGeoms, cabinWhite);
    add(glassGeoms, cabinGlass);
    add(wheelGeoms, wheelMat);
    return cab;
  }
  const cabinA = buildCabin();
  const cabinB = buildCabin();
  group.add(cabinA, cabinB);

  /* ---------- signs & glows ---------- */
  signs.addNeon('长江索道', 0.25, 0.94, 1.67, 5.0, 1.5, 0);
  ctx.glows.push({ x: 1.67, y: 5.0, z: 1.58, color: [1.0, 0.55, 0.25], size: 1.2, phase: 5.1, mode: 'lamp' });
  signs.addShop('长江索道', 0.56, 0.187, 1.68, penY + 0.52, 1.222, 0);
  signs.addShop('两江游', 0.5, 0.167, 5.42, sY + 0.52, 7.202, 0);
  // station glows
  for (const gx of [1.48, 1.86]) {
    ctx.glows.push({ x: gx, y: penY + 0.7, z: 1.14, color: [1.0, 0.66, 0.3], size: 0.6, phase: rng() * 10, mode: 'lamp' });
  }
  ctx.glows.push({ x: A.x, y: A.y + 0.14, z: A.z, color: [1.0, 0.25, 0.16], size: 0.55, phase: 1.0, mode: 'blink' });
  ctx.glows.push({ x: B.x, y: B.y + 0.14, z: B.z, color: [1.0, 0.25, 0.16], size: 0.55, phase: 4.2, mode: 'blink' });
  for (const gx of [5.2, 5.64]) {
    ctx.glows.push({ x: gx, y: sY + 0.78, z: 7.08, color: [1.0, 0.66, 0.3], size: 0.6, phase: rng() * 10, mode: 'lamp' });
  }

  ctx.scene.add(group);

  addPick(ctx, new THREE.BoxGeometry(0.9, 1.3, 0.95), 1.75, 4.0, 0.99, 'cableway');
  addPick(ctx, new THREE.BoxGeometry(1.5, 1.6, 1.5), 3.7, 3.85, 4.04, 'cableway');
  addPick(ctx, new THREE.BoxGeometry(0.9, 3.0, 1.15), 5.45, 2.45, 6.68, 'cableway');

  const CYCLE = 22;
  const tmpA = new THREE.Vector3(), tmpB = new THREE.Vector3();
  function placeCabin(cab, curve, tt, ox, oz, wob) {
    // 0..1.5 dwell A, 1.5..10.5 travel, 10.5..12 dwell B, 12..21 travel, 21..22 dwell A
    let s;
    if (tt < 1.5) s = 0;
    else if (tt < 10.5) s = smoothstep(0, 1, (tt - 1.5) / 9.0);
    else if (tt < 12) s = 1;
    else if (tt < 21) s = 1 - smoothstep(0, 1, (tt - 12) / 9.0);
    else s = 0;
    const sc = clamp(s, 0.002, 0.998);
    curve.getPoint(sc, tmpA);
    curve.getPoint(clamp(sc + 0.01, 0, 1), tmpB);
    let dx = tmpB.x - tmpA.x, dz = tmpB.z - tmpA.z;
    if (tt > 10.5 && tt < 21) { dx = -dx; dz = -dz; } // travelling back -> flip nose
    const dl = Math.hypot(dx, dz) || 1;
    cab.position.set(tmpA.x, tmpA.y, tmpA.z);
    cab.rotation.set(0, 0, 0);
    cab.rotation.y = Math.atan2(-dz, dx);
    // sway: gentle pendulum plus a little acceleration lean
    cab.rotation.z = Math.sin(wob) * 0.035;
    cab.rotation.x = Math.sin(wob * 0.7 + 1.2) * 0.02;
  }

  return {
    group,
    update(t) {
      const tt = ((t + 2.0) % CYCLE + CYCLE) % CYCLE;
      placeCabin(cabinA, cableCurves[0].curve, tt, cableCurves[0].ox, cableCurves[0].oz, t * 1.4);
      const tt2 = ((t + 2.0 + 11.0) % CYCLE + CYCLE) % CYCLE;
      placeCabin(cabinB, cableCurves[1].curve, tt2, cableCurves[1].ox, cableCurves[1].oz, t * 1.4 + 2.0);
    },
  };
}

/** tiny helper: vertical plane facing +Z */
function planeXZ(w, h, x, y, z) {
  const g = new THREE.PlaneGeometry(w, h);
  g.translate(x, y, z);
  return g;
}

/* ================================================================== */
/*  Three bridges                                                      */
/* ================================================================== */

export function createBridges(ctx) {
  const { rng, terrain: T } = ctx;
  const BR = SITES.bridges;
  const group = new THREE.Group();
  group.name = 'bridges';

  const asphalt = std('#43474e', { roughness: 0.9 });
  const walkMat = std('#cfc9bd', { roughness: 0.82 });
  const whiteSteel = std('#ebe8e0', { roughness: 0.48, metalness: 0.3, envMapIntensity: 0.8 });
  const concrete = std('#9da0a2', { roughness: 0.85 });
  const railMat = std('#d6d3cb', { roughness: 0.45, metalness: 0.35 });
  const cableMat = std('#303237', { roughness: 0.5, metalness: 0.6 });
  const redSteel = std('#c33a2b', {
    roughness: 0.42, metalness: 0.35, envMapIntensity: 0.7,
    emissive: new THREE.Color('#ff572a'), emissiveIntensity: 0.08,
  });
  ctx.mood.registerEmissive(redSteel, { day: 0.07, night: 0.85, curve: 1.25 });
  const lampMat = new THREE.MeshBasicMaterial({ color: '#ffe2a8', toneMapped: false });
  ctx.mood.registerSign(lampMat, { day: 0.86, night: 1.9 });
  const beaconMat = new THREE.MeshBasicMaterial({ color: '#ff3b24', toneMapped: false });
  ctx.mood.registerSign(beaconMat, { day: 0.85, night: 2.1 });

  const bAsphalt = [], bWalk = [], bRail = [], bWhite = [], bConcrete = [], bCable = [], bRed = [], bLamp = [], bBeacon = [];

  const bridgeFrame = (def) => {
    const [x0, y, z0] = def.start;
    const [x1, , z1] = def.end;
    const dx = x1 - x0, dz = z1 - z0;
    const len = Math.hypot(dx, dz);
    const rot = Math.atan2(dx, dz);
    const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
    const c = Math.cos(rot), s = Math.sin(rot);
    return {
      x0, z0, y, dx, dz, len, rot, mx, mz,
      side: (lx) => [mx + lx * c, mz - lx * s],
      l2w: (lx, lz) => [mx + lx * c + lz * s, mz - lx * s + lz * c],
      // box geometry in bridge-local coords (lx sideways, lz along)
      localBox: (w, h, d, lx, ly, lz) => {
        const g = box(w, h, d, lx, ly, lz);
        g.rotateY(rot);
        g.translate(mx, 0, mz);
        return g;
      },
    };
  };

  const addDeck = (F, width = 0.46, walk = 0.075) => {
    const roadW = width - walk * 2;
    bAsphalt.push(F.localBox(roadW, 0.06, F.len, 0, F.y - 0.03, 0));
    for (const sd of [-1, 1]) {
      const lx = sd * (roadW / 2 + walk / 2);
      bWalk.push(F.localBox(walk, 0.075, F.len, lx, F.y - 0.0225, 0));
      // kerb
      bRail.push(F.localBox(0.022, 0.035, F.len, sd * (roadW / 2 + 0.011), F.y + 0.017, 0));
      // outer railing
      bRail.push(F.localBox(0.028, 0.035, F.len, sd * (width / 2 + 0.012), F.y + 0.085, 0));
      const n = Math.round(F.len / 0.36);
      for (let i = 0; i <= n; i++) {
        const lz = -F.len / 2 + (i / n) * F.len;
        bRail.push(F.localBox(0.026, 0.09, 0.026, sd * (width / 2 + 0.012), F.y + 0.045, lz));
      }
    }
  };

  const addDeckLamps = (F, offsets, color = [1.0, 0.68, 0.34]) => {
    for (const lz of offsets) {
      for (const sd of [-1, 1]) {
        const lx = sd * (0.46 / 2 - 0.02);
        const head = F.l2w(lx - sd * 0.07, lz);
        bWhite.push(F.localBox(0.022, 0.27, 0.022, lx, F.y + 0.135, lz));
        bWhite.push(F.localBox(0.11, 0.02, 0.03, lx - sd * 0.035, F.y + 0.275, lz));
        bLamp.push(sphere(0.027, 6, 5, head[0], F.y + 0.255, head[1]));
        ctx.glows.push({ x: head[0], y: F.y + 0.25, z: head[1], color, size: 0.55, phase: rng() * 10, mode: 'lamp' });
      }
    }
  };

  const pierBottom = (x, z) => {
    const info = T.infoAt(x, z);
    return info.inside ? info.y - 0.3 : -0.35;
  };

  /* ------------------------------------------------------------- */
  /*  1. 千厮门大桥 Qiansimen Bridge (single sculpted pylon)        */
  /* ------------------------------------------------------------- */
  {
    const F = bridgeFrame(BR.qiansimen);
    addDeck(F, 0.46);
    addDeckLamps(F, [-1.15, -0.62, 0.62, 1.15], [1.0, 0.68, 0.34]);

    // two deck piers
    for (const lz of [-1.34, 1.3]) {
      const [wx, wz] = F.l2w(0, lz);
      const bottom = pierBottom(wx, wz);
      const h = F.y - 0.06 - bottom;
      bConcrete.push(box(0.4, h, 0.26, wx, bottom + h / 2, wz));
      bConcrete.push(box(0.56, 0.07, 0.36, wx, F.y - 0.1, wz));
      bConcrete.push(box(0.26, 0.42, 0.3, wx, bottom + h * 0.35, wz));
    }
    // sculpted curved pylon (two leaning legs meeting at the top)
    const legPts = (sd) => [
      new THREE.Vector3(F.mx + sd * 0.2, F.y - 0.05, F.mz),
      new THREE.Vector3(F.mx + sd * 0.17, F.y + 0.62, F.mz),
      new THREE.Vector3(F.mx + sd * 0.1, F.y + 1.2, F.mz),
      new THREE.Vector3(F.mx + sd * 0.03, F.y + 1.62, F.mz),
      new THREE.Vector3(F.mx, F.y + 1.8, F.mz),
    ];
    for (const sd of [-1, 1]) {
      const curve = new THREE.CatmullRomCurve3(legPts(sd));
      bWhite.push(new THREE.TubeGeometry(curve, 22, 0.05, 7, false));
    }
    bWhite.push(sphere(0.075, 8, 6, F.mx, F.y + 1.8, F.mz));
    bWhite.push(cyl(0.012, 0.035, 0.36, 6, F.mx, F.y + 2.0, F.mz));
    // cross beam between legs
    bWhite.push(box(0.34, 0.05, 0.08, F.mx, F.y + 0.82, F.mz));
    // fan of stay cables from the crown
    const top = new THREE.Vector3(F.mx, F.y + 1.72, F.mz);
    for (const lz of [-1.36, -0.98, -0.6, -0.24, 0.24, 0.6, 0.98, 1.36]) {
      for (const sd of [-1, 1]) {
        const lx = sd * (0.205);
        const [wx, wz] = F.l2w(lx, lz);
        const deckPt = [wx, F.y + 0.02, wz];
        const topX = F.mx + sd * 0.03;
        bCable.push(beamGeo([topX, top.y, F.mz], deckPt, 0.012, 0.012));
      }
    }
    // anchor blocks under the crown
    bWhite.push(box(0.5, 0.08, 0.22, F.mx, F.y - 0.02, F.mz));
    // lamps on the pylon + beacons
    ctx.glows.push({ x: F.mx, y: F.y + 2.22, z: F.mz, color: [1.0, 0.3, 0.18], size: 0.62, phase: 0.5, mode: 'blink' });
    for (const ly of [0.45, 0.95, 1.45]) {
      for (const sd of [-1, 1]) {
        ctx.glows.push({ x: F.mx + sd * lerp(0.2, 0.04, ly / 1.8), y: F.y + ly, z: F.mz + 0.05, color: [0.95, 0.9, 1.0], size: 0.55, phase: rng() * 10, mode: 'lamp' });
      }
    }
    bBeacon.push(sphere(0.035, 8, 6, F.mx, F.y + 2.2, F.mz));
  }

  /* ------------------------------------------------------------- */
  /*  2. 东水门大桥 Dongshuimen Bridge (two inverted-Y towers)      */
  /* ------------------------------------------------------------- */
  {
    const F = bridgeFrame(BR.dongshuimen);
    addDeck(F, 0.46);
    addDeckLamps(F, [-2.2, -1.7, -0.42, 0.42, 1.7, 2.2], [1.0, 0.66, 0.34]);

    // approaching abutments (into the banks)
    for (const lz of [-F.len / 2 - 0.1, F.len / 2 + 0.1]) {
      const [wx, wz] = F.l2w(0, lz);
      const info = T.infoAt(wx, wz);
      const bottom = info.inside ? info.y - 0.35 : -0.35;
      const h = F.y - 0.05 - bottom;
      bConcrete.push(box(0.54, h, 0.34, wx, bottom + h / 2, wz));
    }
    const towerLz = [-F.len * 0.2, F.len * 0.2];
    for (const tlz of towerLz) {
      // pier under each tower
      const [pxw, pzw] = F.l2w(0, tlz);
      const bottom = pierBottom(pxw, pzw);
      bConcrete.push(box(0.46, F.y - 0.06 - bottom, 0.34, pxw, (F.y - 0.06 + bottom) / 2, pzw));
      bConcrete.push(box(0.62, 0.07, 0.44, pxw, F.y - 0.1, pzw));
      // inverted-Y legs
      const topY = F.y + 2.05;
      for (const sd of [-1, 1]) {
        const [bx, bz] = F.l2w(sd * 0.24, tlz);
        const [tx, tz] = F.l2w(0, tlz);
        bWhite.push(beamGeo([bx, F.y - 0.04, bz], [tx, topY, tz], 0.075, 0.085));
      }
      // cross beam at the fork
      bWhite.push(box(0.5, 0.055, 0.1, pxw, F.y + 1.32, pzw, F.rot));
      // mast
      const [mxw, mzw] = F.l2w(0, tlz);
      bWhite.push(cyl(0.022, 0.05, 0.56, 8, mxw, topY + 0.24, mzw));
      // beacon
      bBeacon.push(sphere(0.036, 8, 6, mxw, topY + 0.53, mzw));
      ctx.glows.push({ x: mxw, y: topY + 0.54, z: mzw, color: [1.0, 0.28, 0.16], size: 0.62, phase: rng() * 10 + tlz, mode: 'blink' });
      // stay cables fanning along the deck
      for (const dir of [-1, 1]) {
        for (const off of [0.4, 0.8, 1.2, 1.55]) {
          const clz = tlz + dir * off;
          if (Math.abs(clz) > F.len / 2 - 0.06) continue;
          for (const sd of [-1, 1]) {
            const [dxw, dzw] = F.l2w(sd * 0.2, clz);
            const topPt = [mxw, topY - 0.06, mzw];
            bCable.push(beamGeo(topPt, [dxw, F.y + 0.03, dzw], 0.011, 0.011));
          }
        }
      }
      // lamps on the legs
      for (const sd of [-1, 1]) {
        const [gx, gz] = F.l2w(sd * 0.14, tlz);
        ctx.glows.push({ x: gx, y: F.y + 1.0, z: gz, color: [0.92, 0.94, 1.0], size: 0.55, phase: rng() * 10, mode: 'lamp' });
      }
    }
  }

  /* ------------------------------------------------------------- */
  /*  3. 红色拱桥 Red Arch Bridge (west Jialing crossing)            */
  /* ------------------------------------------------------------- */
  {
    const F = bridgeFrame(BR.redarch);
    addDeck(F, 0.44);
    addDeckLamps(F, [-1.15, -0.4, 0.4, 1.15], [1.0, 0.6, 0.3]);

    const halfSpan = F.len / 2 - 0.06;
    const rise = 1.56;
    const baseY = F.y - 0.14;
    // arch ribs (two planes)
    const ribPts = [];
    for (let i = 0; i <= 26; i++) {
      const a = (i / 26) * Math.PI;
      ribPts.push([F.mz + Math.cos(a) * halfSpan, baseY + Math.sin(a) * rise + 0.36 * Math.pow(Math.sin(a), 8)]);
    }
    const archY = (lz) => baseY + rise * Math.sqrt(Math.max(0, 1 - (lz / halfSpan) ** 2)) + 0.36 * Math.pow(Math.sqrt(Math.max(0, 1 - (lz / halfSpan) ** 2)), 8);
    const ribXs = [];
    for (const sd of [-1, 1]) {
      const lx = sd * 0.165;
      const [rx] = F.l2w(lx, 0);
      ribXs.push(rx);
      const pts3 = ribPts.map(([z, y]) => new THREE.Vector3(rx, y, z));
      const tube = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts3), 40, 0.042, 6, false);
      bRed.push(tube);
      // hangers
      for (const lz of [-1.5, -1.15, -0.8, -0.45, 0.45, 0.8, 1.15, 1.5]) {
        const [wx, wz] = F.l2w(lx, lz);
        const yTop = archY(lz);
        if (yTop - (F.y + 0.03) < 0.08) continue;
        bCable.push(beamGeo([wx, F.y + 0.03, wz], [wx, yTop, wz], 0.009, 0.009));
      }
    }
    // cross braces linking the two ribs
    for (const t of [0.16, 0.3, 0.44, 0.56, 0.7, 0.84]) {
      const a = t * Math.PI;
      const z = F.mz + Math.cos(a) * halfSpan;
      const y = baseY + Math.sin(a) * rise;
      bRed.push(box(0.36, 0.035, 0.045, (ribXs[0] + ribXs[1]) / 2, y, z));
    }
    // stone piers + shore abutments
    for (const lz of [-halfSpan - 0.02, halfSpan + 0.02]) {
      const [wx, wz] = F.l2w(0, lz);
      const bottom = pierBottom(wx, wz);
      const top = baseY - 0.02;
      bConcrete.push(box(0.5, top - bottom, 0.26, wx, (top + bottom) / 2, wz));
      bConcrete.push(box(0.66, 0.08, 0.4, wx, top - 0.03, wz));
    }
    const [ax0, az0] = F.l2w(0, -F.len / 2 - 0.42);
    bConcrete.push(box(0.6, 2.4, 0.62, ax0, F.y - 0.1 - 1.2, az0));
    const [ax1, az1] = F.l2w(0, F.len / 2 + 0.42);
    bConcrete.push(box(0.6, 2.4, 0.62, ax1, F.y - 0.1 - 1.2, az1));

    // glows tracing the arch
    for (const t of [0.1, 0.22, 0.34, 0.5, 0.66, 0.78, 0.9]) {
      const a = t * Math.PI;
      const z = F.mz + Math.cos(a) * halfSpan;
      const y = baseY + Math.sin(a) * rise + 0.03;
      ctx.glows.push({ x: F.mx, y, z, color: [1.0, 0.4, 0.2], size: 0.62, phase: rng() * 10, mode: 'lamp' });
    }
    ctx.glows.push({ x: F.mx, y: baseY + rise + 0.42, z: F.mz, color: [1.0, 0.32, 0.18], size: 0.6, phase: 1.7, mode: 'blink' });
    bBeacon.push(sphere(0.034, 8, 6, F.mx, baseY + rise + 0.36, F.mz));
  }

  /* ---------------- merge ---------------- */
  const batches = [
    [bAsphalt, asphalt, false], [bWalk, walkMat, true], [bRail, railMat, false], [bWhite, whiteSteel, true],
    [bConcrete, concrete, true], [bCable, cableMat, false], [bRed, redSteel, true], [bLamp, lampMat, false], [bBeacon, beaconMat, false],
  ];
  for (const [geoms, mat, cast] of batches) {
    if (!geoms.length) continue;
    const mesh = new THREE.Mesh(mergeAll(geoms), mat);
    mesh.castShadow = cast;
    mesh.receiveShadow = mat.isMeshStandardMaterial;
    group.add(mesh);
  }
  ctx.scene.add(group);

  /* pick volumes */
  addPick(ctx, new THREE.BoxGeometry(1.2, 2.5, 3.0), -1.45, 3.75, -4.72, 'bridges');
  addPick(ctx, new THREE.BoxGeometry(1.2, 3.0, 5.5), 5.4, 3.8, 4.065, 'bridges', 0.846);
  addPick(ctx, new THREE.BoxGeometry(1.0, 3.1, 4.0), -8.3, 2.6, -4.47, 'bridges');

  return { group, update() {} };
}
