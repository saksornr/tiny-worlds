/* ------------------------------------------------------------------ */
/*  李子坝 Liziba — the monorail that slides straight through a tower  */
/* ------------------------------------------------------------------ */
import * as THREE from 'three';
import { SITES } from './layout.js';
import { FACADE_INDEX } from './buildings.js';
import { addPick, std } from './landmark-kit.js';
import {
  makeTextCanvas, makeTexture, mergeAll, box, cyl, sphere, facadeBox, TAU, lerp, clamp, smoothstep,
} from './utils.js';

export function createLiziba(ctx) {
  const { rng, terrain: T, signs } = ctx;
  const L = SITES.liziba;
  const TY = L.trackY; // top of the straddle beam
  const TZ = L.trackZ;
  const group = new THREE.Group();
  group.name = 'liziba';

  /* ---------------- materials ---------------- */
  const concrete = std('#a9abae', { roughness: 0.82 });
  const concreteLight = std('#d3cec4', { roughness: 0.8 });
  const darkMat = std('#2b221c', { roughness: 0.85 });
  const whitePaint = std('#eef1f4', { roughness: 0.5, metalness: 0.1 });
  const tealMetal = std('#2f6c74', { roughness: 0.38, metalness: 0.45, envMapIntensity: 0.8 });
  const glassCanopy = std('#3f7f88', {
    roughness: 0.25, metalness: 0.5, envMapIntensity: 1.0, transparent: true, opacity: 0.72,
    emissive: new THREE.Color('#2aa6b0'), emissiveIntensity: 0.1,
  });
  ctx.mood.registerEmissive(glassCanopy, { day: 0.14, night: 0.95, curve: 1.2 });
  const portalMat = new THREE.MeshBasicMaterial({ color: '#86e8ff', toneMapped: false });
  ctx.mood.registerSign(portalMat, { day: 0.86, night: 1.9 });
  const yellowMat = std('#f2c14e', { roughness: 0.6, emissive: '#c98a10', emissiveIntensity: 0.15 });
  ctx.mood.registerEmissive(yellowMat, { day: 0.15, night: 0.5, curve: 1.1 });

  /* ---------------- buildings ---------------- */
  const facadeMats = ctx.buildings.facadeMats;
  const matsPenWarm = facadeMats[FACADE_INDEX.penWarm];
  const matsPenGrey = facadeMats[FACADE_INDEX.penGrey];
  const matsGlass = facadeMats[FACADE_INDEX.glassBlue];

  const darkGeoms = [];
  const concreteGeoms = [];
  const lightGeoms = [];
  const tealGeoms = [];
  const trimGeoms = [];
  const portalGeoms = [];
  const yellowGeoms = [];
  const facadeBatches = new Map(); // mat -> geoms

  const pushFacade = (mat, geo) => {
    if (!facadeBatches.has(mat)) facadeBatches.set(mat, []);
    facadeBatches.get(mat).push(geo);
  };

  /** A residential tower with a monorail tunnel gap at y 3.92 – 4.66. */
  function addThroughTower({ bx, bz, w, d, y0, upperH, mat }) {
    const gapB = 3.92, gapT = 4.66;
    const lowerH = gapB - (y0 - 0.2);
    pushFacade(mat, facadeBox(w, lowerH, d, 1.12, 1.02).translate(bx, y0 - 0.2 + lowerH / 2, bz));
    pushFacade(mat, facadeBox(w, upperH, d, 1.12, 1.02).translate(bx, gapT + upperH / 2, bz));
    // dark tunnel box: side fillers, top lintel, floor sill
    const halfW = w / 2 - 0.015;
    const zTunnel = 0.2; // half width free for train (local to track z)
    const frontFillW = bz + d / 2 - (TZ + zTunnel);
    const backFillW = (TZ - zTunnel) - (bz - d / 2);
    if (frontFillW > 0.01) darkGeoms.push(box(w - 0.03, 0.68, frontFillW, bx, gapB + 0.33, TZ + zTunnel + frontFillW / 2));
    if (backFillW > 0.01) darkGeoms.push(box(w - 0.03, 0.68, backFillW, bx, gapB + 0.33, TZ - zTunnel - backFillW / 2));
    darkGeoms.push(box(w - 0.03, 0.08, d - 0.03, bx, gapT - 0.04, bz)); // lintel
    darkGeoms.push(box(w - 0.03, 0.14, d - 0.03, bx, gapB + 0.07, bz)); // sill
    // glowing portal outlines front & back
    for (const zz of [bz + d / 2 + 0.006, bz - d / 2 - 0.006]) {
      portalGeoms.push(box(w - 0.14, 0.022, 0.012, bx, gapT - 0.075, zz));
      portalGeoms.push(box(w - 0.14, 0.022, 0.012, bx, gapB + 0.13, zz));
      portalGeoms.push(box(0.022, gapT - gapB - 0.2, 0.012, bx - halfW + 0.07, (gapB + gapT) / 2 + 0.03, zz));
      portalGeoms.push(box(0.022, gapT - gapB - 0.2, 0.012, bx + halfW - 0.07, (gapB + gapT) / 2 + 0.03, zz));
    }
    // balconies on the upper block (front + back)
    const topY = gapT + upperH;
    const floors = 3;
    for (let f = 0; f < floors; f++) {
      const by = gapT + 0.36 + f * ((upperH - 0.55) / floors);
      for (const s of [1, -1]) {
        const zz = bz + s * (d / 2 + 0.055);
        whitePaint && trimGeoms.push(box(w + 0.1, 0.035, 0.13, bx, by, zz));
        trimGeoms.push(box(w + 0.1, 0.028, 0.022, bx, by + 0.11, bz + s * (d / 2 + 0.115)));
        for (let k = 0; k < 6; k++) {
          trimGeoms.push(box(0.022, 0.11, 0.022, bx - w / 2 + 0.05 + (k / 5) * (w - 0.1), by + 0.055, bz + s * (d / 2 + 0.115)));
        }
      }
    }
    // roof slab + parapet + water tank + antenna
    lightGeoms.push(box(w + 0.08, 0.055, d + 0.08, bx, topY + 0.01, bz));
    lightGeoms.push(box(w + 0.05, 0.08, 0.05, bx, topY + 0.07, bz + d / 2 + 0.01));
    lightGeoms.push(box(w + 0.05, 0.08, 0.05, bx, topY + 0.07, bz - d / 2 - 0.01));
    concreteGeoms.push(cyl(0.1, 0.11, 0.16, 12, bx - w * 0.22, topY + 0.12, bz - d * 0.22));
    for (const [lx, lz] of [[-0.09, -0.09], [0.09, -0.09], [-0.09, 0.09], [0.09, 0.09]]) {
      concreteGeoms.push(box(0.025, 0.1, 0.025, bx - w * 0.22 + lx, topY + 0.05, bz - d * 0.22 + lz));
    }
    trimGeoms.push(cyl(0.012, 0.02, 0.55, 6, bx + w * 0.24, topY + 0.3, bz + d * 0.15));
    ctx.glows.push({
      x: bx + w * 0.24, y: topY + 0.6, z: bz + d * 0.15, color: [1.0, 0.24, 0.16], size: 0.45, phase: rng() * 10, mode: 'blink',
    });
    // a few AC units
    for (let i = 0; i < 4; i++) {
      trimGeoms.push(box(0.15, 0.1, 0.08,
        bx - w * 0.3 + rng() * w * 0.6, gapT + 0.8 + rng() * (upperH - 1.4), bz + d / 2 + 0.06));
    }
    return topY;
  }

  const mainX = -3.58, mainZ = 2.12, mainW = 0.98, mainD = 1.3;
  const y0Main = T.infoAt(mainX, mainZ).inside ? T.infoAt(mainX, mainZ).y : 0.62;
  const mainTop = addThroughTower({ bx: mainX, bz: mainZ, w: mainW, d: mainD, y0: y0Main, upperH: 2.38, mat: matsPenWarm });

  const recvX = -0.62, recvZ = 2.05, recvW = 0.82, recvD = 1.14;
  const y0Recv = T.infoAt(recvX, recvZ).inside ? T.infoAt(recvX, recvZ).y : 0.62;
  const recvTop = addThroughTower({ bx: recvX, bz: recvZ, w: recvW, d: recvD, y0: y0Recv, upperH: 1.62, mat: matsPenGrey });

  // main tower: vertical teal accent strips + shop signs + neon
  for (const sx of [-1, 1]) {
    tealGeoms.push(box(0.07, 2.2, 0.04, mainX + sx * (mainW / 2 - 0.07), 4.66 + 1.1, mainZ + mainD / 2 + 0.02));
  }
  signs.addNeon('李子坝', 0.246, 0.92, mainX + 0.3, 6.18, mainZ + mainD / 2 + 0.085, 0);
  ctx.glows.push({ x: mainX + 0.3, y: 6.18, z: mainZ + mainD / 2 + 0.14, color: [0.45, 0.85, 1.0], size: 1.15, phase: 2.1, mode: 'lamp' });
  signs.addShop('重庆小面', 0.56, 0.186, mainX - 0.14, y0Main + 1.28, mainZ + mainD / 2 + 0.035, 0);
  signs.addShop('雾都', 0.42, 0.14, recvX, 2.55, recvZ + recvD / 2 + 0.035, 0);
  signs.addShop('冰粉', 0.42, 0.14, recvX, 1.35, recvZ + recvD / 2 + 0.035, 0);

  /* ---------------- guideway beam + piers ---------------- */
  const trackLen = L.xMax - L.xMin;
  const trackCx = (L.xMax + L.xMin) / 2;
  concreteGeoms.push(box(trackLen, 0.16, 0.26, trackCx, TY - 0.08, TZ));
  // pale fascia bands along both sides of the beam
  lightGeoms.push(box(trackLen, 0.045, 0.275, trackCx, TY - 0.09, TZ));
  // cable trough strip on the side
  tealGeoms.push(box(trackLen, 0.022, 0.02, trackCx, TY - 0.035, TZ + 0.136));
  const pierXs = [-8.62, -7.25, -6.5, -2.55, -1.72, -7.95];
  for (const px of pierXs) {
    const info = T.infoAt(px, TZ);
    const bottom = info.inside ? info.y - 0.3 : -0.34;
    const top = TY - 0.16;
    concreteGeoms.push(box(0.2, top - bottom, 0.24, px, (top + bottom) / 2, TZ));
    concreteGeoms.push(box(0.52, 0.09, 0.42, px, top - 0.04, TZ));
  }

  /* ---------------- elevated Liziba station ---------------- */
  const stX = -5.52;
  const deckY = 3.98;
  const stL = 1.74, stW = 0.94;
  concreteGeoms.push(box(stL, 0.1, stW, stX, deckY - 0.05, TZ));
  lightGeoms.push(box(stL - 0.04, 0.018, stW - 0.04, stX, deckY + 0.006, TZ));
  yellowGeoms.push(box(stL - 0.2, 0.014, 0.055, stX, deckY + 0.02, TZ + stW / 2 - 0.085));
  yellowGeoms.push(box(stL - 0.2, 0.014, 0.055, stX, deckY + 0.02, TZ - stW / 2 + 0.085));
  // stilts + platform edge beams
  for (const px of [-6.25, -5.52, -4.78]) {
    for (const pz of [TZ - 0.33, TZ + 0.33]) {
      const info = T.infoAt(px, pz);
      const bottom = info.inside ? info.y - 0.3 : -0.34;
      concreteGeoms.push(box(0.13, deckY - 0.1 - bottom, 0.13, px, (deckY - 0.1 + bottom) / 2, pz));
    }
    concreteGeoms.push(box(0.08, 0.12, stW - 0.2, px, deckY - 0.16, TZ));
  }
  // canopy columns
  for (const cx of [stX - 0.8, stX + 0.8]) {
    for (const cz of [TZ - 0.36, TZ + 0.36]) {
      tealGeoms.push(box(0.055, 0.95, 0.055, cx, deckY + 0.475, cz));
    }
  }
  // butterfly glass canopy roof (translucent sheets)
  const sheetL = box(stL + 0.16, 0.024, 0.6, 0, 0, 0);
  sheetL.rotateX(-0.24);
  sheetL.translate(stX, deckY + 1.0, TZ - 0.28);
  const sheetR = box(stL + 0.16, 0.024, 0.6, 0, 0, 0);
  sheetR.rotateX(0.24);
  sheetR.translate(stX, deckY + 1.0, TZ + 0.28);
  const canopyGeoms = [sheetL, sheetR];
  tealGeoms.push(box(stL + 0.24, 0.055, 0.07, stX, deckY + 1.078, TZ));
  for (const cx of [stX - 0.8, stX + 0.8]) {
    tealGeoms.push(box(0.045, 0.045, 0.86, cx, deckY + 0.99, TZ));
  }
  // glass side windscreens (back side)
  trimGeoms.push(box(stL - 0.2, 0.26, 0.025, stX, deckY + 0.16, TZ - stW / 2 + 0.03));
  // station name board over the front eave
  const boardCanvas = makeTextCanvas('李子坝站', {
    width: 640, height: 160, bg: '#0e3944', color: '#eaffff', border: '#7fdcec', borderWidth: 8,
    radius: 14, padding: 18, sub: 'LIZIBA  ·  LINE 2', subColor: '#8fe6f2', glow: 8, glowColor: '#5ad0e6',
  });
  const boardMat = new THREE.MeshBasicMaterial({ map: makeTexture(boardCanvas), toneMapped: false });
  ctx.mood.registerSign(boardMat, { day: 0.9, night: 1.6 });
  const board = new THREE.Mesh(new THREE.PlaneGeometry(0.98, 0.245), boardMat);
  board.position.set(stX, deckY + 0.9, TZ + 0.5);
  board.rotation.x = -0.12;
  group.add(board);
  // stair / lift tower at the west end of the platform
  const stairX = -6.22, stairZ = 2.82;
  const sy0 = T.infoAt(stairX, stairZ).inside ? T.infoAt(stairX, stairZ).y : 0.5;
  concreteGeoms.push(box(0.24, deckY - sy0, 0.26, stairX, (deckY + sy0) / 2 - 0.03, stairZ));
  portalGeoms.push(box(0.03, deckY - sy0 - 0.5, 0.04, stairX + 0.125, (deckY + sy0) / 2 + 0.1, stairZ + 0.09));
  tealGeoms.push(box(0.34, 0.05, 0.4, stairX, deckY + 0.02, stairZ));
  tealGeoms.push(box(0.32, 0.04, 0.36, stairX, sy0 + 0.12, stairZ));
  // warm light glows along the platform
  for (const gx of [stX - 0.6, stX, stX + 0.6]) {
    ctx.glows.push({ x: gx, y: deckY + 0.95, z: TZ + 0.2, color: [0.72, 0.95, 1.0], size: 0.62, phase: rng() * 10, mode: 'lamp' });
  }

  /* ---------------- the train ---------------- */
  const trainGeoms = { white: [], glass: [], blue: [], red: [], dark: [], head: [], tail: [], grey: [] };
  const carStep = 0.5;
  const carLen = 0.46;
  for (let c = 0; c < 4; c++) {
    const ox = (c - 1.5) * carStep;
    // skirt that wraps the beam + body + roof
    trainGeoms.white.push(box(carLen, 0.15, 0.33, ox, -0.045, 0));
    trainGeoms.white.push(box(carLen, 0.27, 0.25, ox, 0.165, 0));
    trainGeoms.grey.push(box(carLen - 0.03, 0.03, 0.2, ox, 0.315, 0));
    trainGeoms.dark.push(box(carLen, 0.05, 0.37, ox, -0.1, 0));
    // body stripes
    trainGeoms.blue.push(box(carLen + 0.006, 0.048, 0.256, ox, 0.085, 0));
    trainGeoms.red.push(box(carLen + 0.006, 0.022, 0.257, ox, 0.045, 0));
    // windows both sides
    for (const dz of [-0.128, 0.128]) {
      for (let w = 0; w < 4; w++) {
        trainGeoms.glass.push(box(0.072, 0.085, 0.012, ox - 0.165 + w * 0.11, 0.19, dz));
      }
    }
    // door gap lines
    trainGeoms.dark.push(box(0.008, 0.23, 0.254, ox - 0.085, 0.165, 0));
    trainGeoms.dark.push(box(0.008, 0.23, 0.254, ox + 0.085, 0.165, 0));
    // roof AC pod
    trainGeoms.grey.push(box(0.16, 0.035, 0.11, ox, 0.345, 0));
  }
  // streamlined nose + tail
  for (const s of [-1, 1]) {
    const nx = s * (1.5 * carStep + 0.25);
    const nose = sphere(0.125, 12, 8, nx, 0.165, 0).scale(1.35, 1.06, 1.0);
    trainGeoms.white.push(nose);
    const skirt = box(0.2, 0.15, 0.28, nx - s * 0.05, -0.045, 0);
    trainGeoms.white.push(skirt);
    // windshield
    trainGeoms.glass.push(box(0.016, 0.1, 0.17, nx + s * 0.075, 0.2, 0));
    // head / tail lights
    for (const dz of [-0.07, 0.07]) {
      const lamp = sphere(0.022, 8, 6, nx + s * 0.16, 0.0, dz);
      trainGeoms[s === 1 ? 'head' : 'tail'].push(lamp);
    }
  }
  const train = new THREE.Group();
  train.name = 'liziba-train';
  const trainMats = {
    white: std('#f2f4f6', { roughness: 0.34, metalness: 0.28, envMapIntensity: 0.95 }),
    grey: std('#aeb6bd', { roughness: 0.5, metalness: 0.3 }),
    dark: std('#24272c', { roughness: 0.7, metalness: 0.2 }),
    blue: std('#1d74be', { roughness: 0.4, metalness: 0.25 }),
    red: std('#d63a2b', { roughness: 0.45, metalness: 0.15 }),
    glass: std('#162433', { roughness: 0.18, metalness: 0.4, emissive: new THREE.Color('#ffd890'), emissiveIntensity: 0.4 }),
    head: new THREE.MeshBasicMaterial({ color: '#fff6da', toneMapped: false }),
    tail: new THREE.MeshBasicMaterial({ color: '#ff3d26', toneMapped: false }),
  };
  ctx.mood.registerEmissive(trainMats.glass, { day: 0.3, night: 2.0, curve: 1.1 });
  ctx.mood.registerSign(trainMats.head, { day: 0.85, night: 2.2 });
  ctx.mood.registerSign(trainMats.tail, { day: 0.8, night: 2.0 });
  for (const [key, geoms] of Object.entries(trainGeoms)) {
    if (!geoms.length) continue;
    const mesh = new THREE.Mesh(mergeAll(geoms), trainMats[key]);
    mesh.castShadow = key !== 'head' && key !== 'tail';
    train.add(mesh);
  }
  train.position.set(-8.55, TY, TZ);
  group.add(train);

  // timetable: [duration, xFrom, xTo]
  const timetable = [
    [1.2, -8.55, -8.55],
    [1.1, -8.55, -5.52],
    [3.0, -5.52, -5.52],
    [4.4, -5.52, -0.42],
    [1.0, -0.42, -0.42],
    [4.4, -0.42, -5.52],
    [2.4, -5.52, -5.52],
    [3.1, -5.52, -8.55],
  ];
  const cycle = timetable.reduce((a, s) => a + s[0], 0);

  /* ---------------- merge static ---------------- */
  const staticBatches = [
    [darkGeoms, darkMat, false],
    [concreteGeoms, concrete, true],
    [lightGeoms, concreteLight, false],
    [tealGeoms, tealMetal, false],
    [trimGeoms, whitePaint, false],
    [portalGeoms, portalMat, false],
    [yellowGeoms, yellowMat, false],
  ];
  for (const [geoms, mat, cast] of staticBatches) {
    if (!geoms.length) continue;
    const mesh = new THREE.Mesh(mergeAll(geoms), mat);
    mesh.castShadow = cast;
    mesh.receiveShadow = mat.isMeshStandardMaterial;
    group.add(mesh);
  }
  const sheets = new THREE.Mesh(mergeAll(canopyGeoms), glassCanopy);
  sheets.castShadow = true;
  group.add(sheets);
  for (const [mat, geoms] of facadeBatches) {
    const mesh = new THREE.Mesh(mergeAll(geoms), mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  }

  ctx.scene.add(group);
  addPick(ctx, new THREE.BoxGeometry(8.55, 5.2, 1.65), -4.72, 4.3, 2.3, 'liziba');

  let trainX = -8.55;
  function positionTrain(t) {
    let u = ((t % cycle) + cycle) % cycle;
    let x = -8.55;
    for (const [dur, x0, x1] of timetable) {
      if (u <= dur) {
        const k = smoothstep(0, 1, u / dur);
        x = lerp(x0, x1, k);
        break;
      }
      u -= dur;
      x = x1;
    }
    return x;
  }

  return {
    group,
    train,
    update(t, dt) {
      const nx = positionTrain(t + 1.0);
      const v = (nx - trainX) / Math.max(dt, 1e-4);
      trainX = nx;
      train.position.x = nx;
      train.rotation.z = clamp(-v * 0.0025, -0.012, 0.012) + Math.sin(t * 7.0) * Math.min(0.0018, Math.abs(v) * 0.0005);
      train.rotation.x = Math.sin(t * 5.3) * Math.min(0.004, Math.abs(v) * 0.0012);
    },
  };
}
