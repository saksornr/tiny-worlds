/* ------------------------------------------------------------------ */
/*  Vehicles — bridge traffic, riverside road loop and cruise boats    */
/* ------------------------------------------------------------------ */
import * as THREE from 'three';
import { SITES } from './layout.js';
import { WORLD } from './config.js';
import { std } from './landmark-kit.js';
import { TAU, lerp, clamp, mulberry32, mergeAll, box, cyl } from './utils.js';

/* ------------------------------------------------------------------ */
/*  River helpers                                                      */
/* ------------------------------------------------------------------ */

function isWater(T, x, z, margin = 0.22) {
  if (Math.hypot(x, z) > WORLD.waterRadius - 0.32) return false;
  if (T.infoAt(x, z).inside) return false;
  for (const [dx, dz] of [
    [margin, 0], [-margin, 0], [0, margin], [0, -margin],
    [margin * 0.7, margin * 0.7], [-margin * 0.7, margin * 0.7],
    [margin * 0.7, -margin * 0.7], [-margin * 0.7, -margin * 0.7],
  ]) {
    if (T.infoAt(x + dx, z + dz).inside) return false;
    if (Math.hypot(x + dx, z + dz) > WORLD.waterRadius - 0.15) return false;
  }
  return true;
}

/** longest contiguous water run along a vertical line x, scanning z0→z1 */
function waterSpan(T, x, z0, z1) {
  let best = null, start = null;
  const step = 0.05;
  const lo = Math.min(z0, z1), hi = Math.max(z0, z1);
  for (let z = lo; z <= hi + 1e-6; z += step) {
    const w = !T.infoAt(x, z).inside;
    if (w && start === null) start = z;
    if ((!w || z + step > hi) && start !== null) {
      const end = w ? z : z - step;
      if (!best || end - start > best[1] - best[0]) best = [start, end];
      start = null;
    }
  }
  if (!best) return null;
  const mid = (best[0] + best[1]) / 2;
  return { a: best[0], b: best[1], mid, half: (best[1] - best[0]) / 2 };
}

function snapWater(T, x, z, zRange = 2.4, xRange = 0) {
  if (isWater(T, x, z)) return [x, z];
  for (let d = 0.1; d <= zRange + 1e-6; d += 0.1) {
    if (isWater(T, x, z + d)) return [x, z + d];
    if (isWater(T, x, z - d)) return [x, z - d];
  }
  for (let d = 0.1; d <= xRange + 1e-6; d += 0.1) {
    if (isWater(T, x + d, z)) return [x + d, z];
    if (isWater(T, x - d, z)) return [x - d, z];
  }
  return null;
}

function pushDistinct(list, pt, minDist = 0.34) {
  if (!pt) return;
  if (list.length) {
    const last = list[list.length - 1];
    if (Math.hypot(last[0] - pt[0], last[1] - pt[1]) < minDist) return;
  }
  list.push(pt);
}

/** big two-river loop: east along the Jialing, around the tip, west along the Yangtze, around the west end */
function buildGrandLoop(T) {
  const pts = [];
  // Jialing eastbound (between peninsula north shore and north bank), lane nearer the peninsula
  for (let x = -8.4; x <= 3.0; x += 0.75) {
    const sp = waterSpan(T, x, -6.4, -2.5);
    if (!sp || sp.half < 0.42) continue;
    pushDistinct(pts, [x, sp.mid + Math.min(0.27, sp.half * 0.36)]);
  }
  // around the east tip (open water east of Raffles / peninsula prow)
  for (const [x, z] of [[4.3, -3.3], [5.3, -2.4], [6.2, -1.1], [6.5, 0.4], [6.2, 2.0], [5.4, 3.4], [4.4, 4.4]]) {
    pushDistinct(pts, snapWater(T, x, z, 2.4, 1.6));
  }
  // Yangtze westbound (between peninsula south shore and south bank), lane nearer the peninsula
  for (let x = 3.5; x >= -8.0; x -= 0.75) {
    const sp = waterSpan(T, x, 2.4, 8.2);
    if (!sp || sp.half < 0.42) continue;
    pushDistinct(pts, [x, sp.a + Math.min(0.27, sp.half * 0.36)]);
  }
  // around the west end
  for (const [x, z] of [[-8.9, 3.0], [-9.5, 1.4], [-9.7, -0.4], [-9.3, -2.2], [-8.8, -3.3]]) {
    pushDistinct(pts, snapWater(T, x, z, 1.8, 2.6));
  }
  if (pts.length < 14) return null;
  const curve = new THREE.CatmullRomCurve3(
    pts.map(([x, z]) => new THREE.Vector3(x, WORLD.waterY + 0.02, z)), true, 'centripetal', 0.5
  );
  // validate: most sampled points should sit safely in water
  let ok = 0;
  const N = 160;
  for (let i = 0; i < N; i++) {
    const p = curve.getPointAt(i / N);
    if (isWater(T, p.x, p.z, 0.12)) ok++;
  }
  return ok / N >= 0.9 ? curve : null;
}

function ellipseLoop(cx, cz, rx, rz, n = 18) {
  const v = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU;
    v.push(new THREE.Vector3(cx + Math.cos(a) * rx, WORLD.waterY + 0.02, cz + Math.sin(a) * rz));
  }
  return new THREE.CatmullRomCurve3(v, true, 'centripetal', 0.5);
}

function curveWaterFraction(T, curve) {
  let ok = 0;
  const N = 80;
  for (let i = 0; i < N; i++) {
    const p = curve.getPointAt(i / N);
    if (isWater(T, p.x, p.z, 0.14)) ok++;
  }
  return ok / N;
}

/* ------------------------------------------------------------------ */
/*  Boat meshes                                                        */
/* ------------------------------------------------------------------ */

const BOAT_SCHEMES = [
  { hull: '#f1ece0', deck: '#e7e0d0', roof: '#2c7f86', win: '#ffd98a', neon: '#4be1ff', flag: '#e2483a' },
  { hull: '#a5271f', deck: '#f0e3c8', roof: '#d9a243', win: '#ffe1a0', neon: '#ffb347', flag: '#ffd166' },
  { hull: '#f3efe6', deck: '#dcd6c8', roof: '#274b78', win: '#ffe6b0', neon: '#58c8ff', flag: '#3b82c4' },
  { hull: '#1f5f54', deck: '#ece4d0', roof: '#e8ddc4', win: '#ffe0a0', neon: '#61ffd0', flag: '#ff8a4c' },
];

function makeBoat(ctx, scheme, scale = 1.15) {
  const g = new THREE.Group();
  const hullMat = std(scheme.hull, { roughness: 0.42, metalness: 0.25, envMapIntensity: 0.9 });
  const deckMat = std(scheme.deck, { roughness: 0.6 });
  const roofMat = std(scheme.roof, { roughness: 0.45, metalness: 0.2 });
  const winMat = new THREE.MeshBasicMaterial({ color: scheme.win, toneMapped: false });
  ctx.mood.registerSign(winMat, { day: 0.82, night: 1.95 });
  const neonMat = new THREE.MeshBasicMaterial({ color: scheme.neon, toneMapped: false });
  ctx.mood.registerSign(neonMat, { day: 0.8, night: 2.3 });
  const flagMat = std(scheme.flag, { roughness: 0.7, side: THREE.DoubleSide });

  // bow wedge
  const bow = new THREE.ConeGeometry(0.15, 0.3, 4, 1);
  bow.rotateY(Math.PI / 4);
  bow.rotateX(Math.PI / 2);
  bow.scale(0.13 / 0.106, 0.056 / 0.106, 1);
  bow.translate(0, 0.02, 0.31);
  const hullGeos = [
    box(0.26, 0.11, 0.62, 0, 0.02, 0),
    bow,
    box(0.24, 0.022, 0.6, 0, 0.078, 0),
  ];
  const deckGeos = [
    box(0.22, 0.09, 0.46, 0, 0.133, -0.04),
    box(0.17, 0.075, 0.3, 0, 0.231, -0.055),
    box(0.155, 0.03, 0.36, 0, 0.284, 0.0), // open top deck rail-ish block
  ];
  const roofGeos = [
    box(0.25, 0.016, 0.5, 0, 0.186, -0.04),
    box(0.195, 0.014, 0.34, 0, 0.276, -0.055),
    box(0.04, 0.18, 0.04, 0, 0.33, -0.13), // funnel
    box(0.05, 0.02, 0.05, 0, 0.425, -0.13),
  ];
  const winGeos = [
    box(0.226, 0.036, 0.42, 0, 0.14, -0.04),
    box(0.176, 0.03, 0.26, 0, 0.235, -0.055),
    box(0.2, 0.03, 0.012, 0, 0.14, 0.194), // bridge front window
  ];
  const neonGeos = [
    box(0.012, 0.014, 0.6, 0.131, 0.052, 0),
    box(0.012, 0.014, 0.6, -0.131, 0.052, 0),
    box(0.01, 0.012, 0.48, 0.121, 0.188, -0.04),
    box(0.01, 0.012, 0.48, -0.121, 0.188, -0.04),
    box(0.3, 0.02, 0.012, 0, 0.08, -0.312), // stern neon bar
  ];
  const addMesh = (geoms, mat, cast = true) => {
    const m = new THREE.Mesh(mergeAll(geoms), mat);
    m.castShadow = cast;
    m.receiveShadow = false;
    g.add(m);
    return m;
  };
  addMesh(hullGeos, hullMat, true);
  addMesh(deckGeos, deckMat, true);
  addMesh(roofGeos, roofMat, true);
  addMesh(winGeos, winMat, false);
  addMesh(neonGeos, neonMat, false);
  // mast + flag
  const mast = new THREE.Mesh(mergeAll([cyl(0.007, 0.009, 0.2, 5, 0, 0.4, 0.05)]), roofMat);
  g.add(mast);
  const flag = new THREE.Mesh(box(0.07, 0.036, 0.006, 0.036, 0.47, 0.05), flagMat);
  g.add(flag);
  g.scale.setScalar(scale);
  g.userData.flag = flag;
  return g;
}

/* ------------------------------------------------------------------ */
/*  Main                                                               */
/* ------------------------------------------------------------------ */

export function createVehicles(ctx) {
  const { scene, terrain: T } = ctx;
  const group = new THREE.Group();
  group.name = 'vehicles';
  scene.add(group);
  const rng = mulberry32(5150);
  const BR = SITES.bridges;

  /* ================= road routes ================= */
  const routes = [];

  function addBridgeRoute(def, laneOff, vehicles) {
    const a = def.start, b = def.end;
    const dx = b[0] - a[0], dz = b[2] - a[2];
    const len = Math.hypot(dx, dz);
    const rot = Math.atan2(dx, dz);
    const route = {
      type: 'line', a, b, len, rot,
      rx: Math.cos(rot), rz: -Math.sin(rot), laneOff,
      vehicles: [],
    };
    for (const v of vehicles) {
      v.route = route; v.lane = v.dir > 0 ? laneOff : -laneOff;
      route.vehicles.push(v);
    }
    routes.push(route);
  }

  function vehicle(kind, dir, s, speed, color, taxi = false) {
    return { kind, dir, s, speed, color, taxi, lane: 0, x: 0, y: 0, z: 0, rot: 0, bob: rng() * TAU };
  }
  const CAR_COLORS = ['#f5f1e6', '#e9e5db', '#c7372b', '#2e5f9c', '#2e7d5a', '#3c4149', '#9aa3ac', '#d88a2d', '#6d4b8e'];
  const TAXI = '#f4b90f';
  const BUS_COLORS = ['#2b8a8f', '#c5452f', '#3a6ea8', '#e0dcd0'];
  const randCar = (dir, s, speed) => {
    const taxi = rng() < 0.45;
    return vehicle('car', dir, s, speed, taxi ? TAXI : CAR_COLORS[Math.floor(rng() * CAR_COLORS.length)], taxi);
  };
  const randBus = (dir, s, speed) => vehicle('bus', dir, s, speed, BUS_COLORS[Math.floor(rng() * BUS_COLORS.length)]);

  // Qiansimen bridge: 5 vehicles
  addBridgeRoute(BR.qiansimen, 0.07, [
    randCar(1, rng(), 0.72 + rng() * 0.2), randCar(-1, rng(), 0.68 + rng() * 0.2),
    randBus(1, rng(), 0.6), randCar(-1, rng(), 0.7 + rng() * 0.15), randCar(1, rng(), 0.75),
  ]);
  // Dongshuimen bridge: 6 vehicles
  addBridgeRoute(BR.dongshuimen, 0.07, [
    randCar(1, rng(), 0.82), randCar(-1, rng(), 0.78), randBus(-1, rng(), 0.66),
    randCar(1, rng() * 0.5, 0.85), randCar(-1, rng(), 0.8), randBus(1, rng(), 0.68),
  ]);
  // Red arch bridge: 5 vehicles
  addBridgeRoute(BR.redarch, 0.07, [
    randCar(1, rng(), 0.76), randBus(-1, rng(), 0.62), randCar(-1, rng(), 0.8),
    randCar(1, rng(), 0.7), randCar(-1, rng(), 0.74),
  ]);

  /* ---- north bank plateau road loop ---- */
  function northCorridorZ(x) {
    let best = null, start = null;
    for (let z = -11.4; z <= -6.2; z += 0.04) {
      const i = T.infoAt(x, z);
      const ok = i.inside && i.region === 'north' && i.layer === 1;
      if (ok && start === null) start = z;
      if ((!ok || z + 0.04 > -6.2) && start !== null) {
        const end = ok ? z : z - 0.04;
        if (!best || end - start > best[1] - best[0]) best = [start, end];
        start = null;
      }
    }
    if (!best || best[1] - best[0] < 0.42) return null;
    const width = best[1] - best[0];
    return { z: best[1] - Math.min(0.52, width * 0.34), lo: best[0], hi: best[1], width };
  }
  {
    const lane = 0.085;
    const samples = [];
    for (let x = -8.0; x <= 2.81; x += 0.36) {
      const c = northCorridorZ(x);
      if (c) samples.push({ x, z: c.z });
    }
    if (samples.length >= 8) {
      const east = [], west = [];
      for (const s of samples) {
        east.push(new THREE.Vector3(s.x, 0.95, s.z + lane));
        west.push(new THREE.Vector3(s.x, 0.95, s.z - lane));
      }
      // U-turns at both ends
      const e0 = samples[0], e1 = samples[samples.length - 1];
      const bul = 0.17;
      const turnE = [];
      for (const dz of [lane, 0, -lane]) {
        const c = northCorridorZ(e1.x + bul);
        turnE.push(new THREE.Vector3(e1.x + bul * 0.8, 0.95, c ? c.z + dz : e1.z + dz));
      }
      const turnW = [];
      for (const dz of [-lane, 0, lane]) {
        const c = northCorridorZ(e0.x - bul);
        turnW.push(new THREE.Vector3(e0.x - bul * 0.8, 0.95, c ? c.z + dz : e0.z + dz));
      }
      const pts = [...east, ...turnE, ...west.slice().reverse(), ...turnW];
      const curve = new THREE.CatmullRomCurve3(pts, true, 'centripetal', 0.5);
      const len = curve.getLength();
      const route = { type: 'curve', curve, len, vehicles: [] };
      const addToRoute = (v, s) => { v.route = route; v.s = s; v.lane = 0; route.vehicles.push(v); };
      addToRoute(randCar(1, 0.0, 0.62), 0.0);
      addToRoute(randCar(1, 0.3, 0.58), 0.24);
      addToRoute(randBus(1, 0.4, 0.5), 0.52);
      addToRoute(randCar(1, 0.6, 0.6), 0.75);
      addToRoute(randCar(1, 0.65, 0.55), 0.9);
      routes.push(route);
    }
  }

  /* ================= split vehicle records ================= */
  const cars = [], buses = [];
  for (const r of routes) {
    for (const v of r.vehicles) (v.kind === 'bus' ? buses : cars).push(v);
  }
  const allRoad = [...cars, ...buses];

  /* ================= geometries & materials ================= */
  const glassMat = std('#141c28', { roughness: 0.14, metalness: 0.65, envMapIntensity: 1.4 });
  const tyreMat = std('#141518', { roughness: 0.88, metalness: 0.05 });
  const bodyMat = std('#ffffff', { roughness: 0.32, metalness: 0.45, envMapIntensity: 1.15 });
  const headMat = new THREE.MeshBasicMaterial({ color: '#fff0c4', toneMapped: false });
  ctx.mood.registerSign(headMat, { day: 0.62, night: 2.3 });
  const tailMat = new THREE.MeshBasicMaterial({ color: '#ff3a22', toneMapped: false });
  ctx.mood.registerSign(tailMat, { day: 0.7, night: 2.2 });
  const taxiTopMat = new THREE.MeshBasicMaterial({ color: '#ffe38c', toneMapped: false });
  ctx.mood.registerSign(taxiTopMat, { day: 0.85, night: 2.1 });

  // ---- car parts
  const carBodyGeo = mergeAll([
    box(0.086, 0.036, 0.188, 0, 0.045, 0),
    box(0.08, 0.012, 0.104, 0, 0.099, -0.012),
    box(0.09, 0.018, 0.014, 0, 0.034, 0.096),
    box(0.09, 0.018, 0.014, 0, 0.034, -0.096),
    // side pillars
    box(0.006, 0.03, 0.014, 0.038, 0.078, 0.036),
    box(0.006, 0.03, 0.014, -0.038, 0.078, 0.036),
    box(0.006, 0.03, 0.014, 0.038, 0.078, -0.058),
    box(0.006, 0.03, 0.014, -0.038, 0.078, -0.058),
  ]);
  const carGlassGeo = mergeAll([
    box(0.078, 0.03, 0.102, 0, 0.078, -0.012),
  ]);
  const wheelPos = [[-0.043, 0.02, 0.056], [0.043, 0.02, 0.056], [-0.043, 0.02, -0.056], [0.043, 0.02, -0.056]];
  const carWheelGeo = mergeAll(wheelPos.map(([x, y, z]) => cyl(0.02, 0.02, 0.014, 8, 0, 0, 0).rotateZ(Math.PI / 2).translate(x, y, z)));
  const carHeadGeo = mergeAll([box(0.016, 0.011, 0.01, 0.028, 0.05, 0.097), box(0.016, 0.011, 0.01, -0.028, 0.05, 0.097)]);
  const carTailGeo = mergeAll([box(0.016, 0.01, 0.01, 0.028, 0.052, -0.097), box(0.016, 0.01, 0.01, -0.028, 0.052, -0.097)]);
  const taxiTopGeo = box(0.032, 0.014, 0.016, 0, 0.112, -0.004);

  // ---- bus parts
  const busBodyGeo = mergeAll([
    box(0.098, 0.086, 0.27, 0, 0.088, 0),
    box(0.07, 0.014, 0.12, 0, 0.138, -0.02),
    box(0.1, 0.018, 0.012, 0, 0.046, 0.138),
    box(0.1, 0.018, 0.012, 0, 0.046, -0.138),
  ]);
  const busGlassGeo = mergeAll([
    box(0.1006, 0.032, 0.232, 0, 0.1, 0),
    box(0.088, 0.036, 0.008, 0, 0.102, 0.135),
    box(0.088, 0.03, 0.008, 0, 0.102, -0.135),
  ]);
  const busWheelGeo = mergeAll(
    [[-0.048, 0.026, 0.084], [0.048, 0.026, 0.084], [-0.048, 0.026, -0.084], [0.048, 0.026, -0.084]]
      .map(([x, y, z]) => cyl(0.026, 0.026, 0.018, 8, 0, 0, 0).rotateZ(Math.PI / 2).translate(x, y, z))
  );
  const busHeadGeo = mergeAll([box(0.02, 0.014, 0.01, 0.034, 0.058, 0.137), box(0.02, 0.014, 0.01, -0.034, 0.058, 0.137)]);
  const busTailGeo = mergeAll([box(0.02, 0.014, 0.01, 0.034, 0.06, -0.137), box(0.02, 0.014, 0.01, -0.034, 0.06, -0.137)]);

  const taxiCars = cars.filter((c) => c.taxi);

  function makeInst(geo, mat, count, { cast = false, receive = false, colored = false } = {}) {
    const mesh = new THREE.InstancedMesh(geo, mat, count);
    mesh.frustumCulled = false;
    mesh.castShadow = cast;
    mesh.receiveShadow = receive;
    if (colored) mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(count * 3), 3);
    group.add(mesh);
    return mesh;
  }
  const carBody = makeInst(carBodyGeo, bodyMat, cars.length, { cast: true, colored: true });
  const carGlass = makeInst(carGlassGeo, glassMat, cars.length, { cast: true });
  const carWheels = makeInst(carWheelGeo, tyreMat, cars.length, {});
  const carHead = makeInst(carHeadGeo, headMat, cars.length, {});
  const carTail = makeInst(carTailGeo, tailMat, cars.length, {});
  const taxiTop = makeInst(taxiTopGeo, taxiTopMat, taxiCars.length, {});
  const busBody = makeInst(busBodyGeo, bodyMat, buses.length, { cast: true, colored: true });
  const busGlass = makeInst(busGlassGeo, glassMat, buses.length, { cast: true });
  const busWheels = makeInst(busWheelGeo, tyreMat, buses.length, {});
  const busHead = makeInst(busHeadGeo, headMat, buses.length, {});
  const busTail = makeInst(busTailGeo, tailMat, buses.length, {});

  const c3 = new THREE.Color();
  cars.forEach((v, i) => { carBody.setColorAt(i, c3.set(v.color)); });
  buses.forEach((v, i) => { busBody.setColorAt(i, c3.set(v.color)); });
  if (carBody.instanceColor) carBody.instanceColor.needsUpdate = true;
  if (busBody.instanceColor) busBody.instanceColor.needsUpdate = true;

  /* ================= boats ================= */
  const boats = [];
  const tmpP = new THREE.Vector3();
  const boatRoutes = [];
  {
    const grand = buildGrandLoop(T);
    const eastBasin = ellipseLoop(8.35, 0.55, 1.35, 2.65, 18);
    const southLoop = ellipseLoop(1.6, 4.92, 2.9, 0.58, 16);
    const report = {
      grand: grand ? +curveWaterFraction(T, grand).toFixed(2) : 0,
      east: +curveWaterFraction(T, eastBasin).toFixed(2),
      south: +curveWaterFraction(T, southLoop).toFixed(2),
    };
    ctx.boatReport = report;
    if (grand) {
      boatRoutes.push({ curve: grand, len: grand.getLength(), speed: 0.36 });
      // second boat opposite direction on the same grand loop
      boatRoutes.push({ curve: grand, len: grand.getLength(), speed: -0.3 });
    } else {
      const outer = ellipseLoop(8.75, 0.4, 1.7, 3.3, 18);
      boatRoutes.push({ curve: outer, len: outer.getLength(), speed: 0.34 });
      boatRoutes.push({ curve: eastBasin, len: eastBasin.getLength(), speed: -0.3 });
    }
    if (curveWaterFraction(T, eastBasin) >= 0.95) boatRoutes.push({ curve: eastBasin, len: eastBasin.getLength(), speed: -0.28 });
    if (curveWaterFraction(T, southLoop) >= 0.95) boatRoutes.push({ curve: southLoop, len: southLoop.getLength(), speed: 0.3 });
    if (curveWaterFraction(T, southLoop) >= 0.95) boatRoutes.push({ curve: southLoop, len: southLoop.getLength(), speed: -0.25 });
  }
  boatRoutes.forEach((r, i) => {
    const mesh = makeBoat(ctx, BOAT_SCHEMES[i % BOAT_SCHEMES.length], 1.12 + (i % 2) * 0.1);
    group.add(mesh);
    boats.push({ mesh, route: r, u: (i * 0.37) % 1, phase: rng() * TAU });
  });

  /* ================= per-frame update ================= */
  const dummy = new THREE.Object3D();

  function updateRoad(dt) {
    for (const v of allRoad) {
      const r = v.route;
      if (r.type === 'line') {
        // constant speed along the straight span
        v.s += v.dir * v.speed * dt / r.len;
        v.s -= Math.floor(v.s);
        v.x = lerp(r.a[0], r.b[0], v.s) + r.rx * v.lane;
        v.y = r.a[1];
        v.z = lerp(r.a[2], r.b[2], v.s) + r.rz * v.lane;
        v.rot = r.rot + (v.dir < 0 ? Math.PI : 0);
      } else {
        v.s += v.speed * dt / r.len;
        v.s -= Math.floor(v.s);
        r.curve.getPointAt(v.s, tmpP);
        r.curve.getTangentAt(v.s, tmpT);
        v.x = tmpP.x; v.y = tmpP.y; v.z = tmpP.z;
        v.rot = Math.atan2(tmpT.x, tmpT.z);
      }
    }
    const applyCar = (v, i) => {
      dummy.position.set(v.x, v.y + 0.002, v.z);
      dummy.rotation.set(0, v.rot, 0);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      carBody.setMatrixAt(i, dummy.matrix);
      carGlass.setMatrixAt(i, dummy.matrix);
      carWheels.setMatrixAt(i, dummy.matrix);
      carHead.setMatrixAt(i, dummy.matrix);
      carTail.setMatrixAt(i, dummy.matrix);
    };
    cars.forEach(applyCar);
    let ti = 0;
    for (let i = 0; i < cars.length; i++) {
      if (cars[i].taxi) {
        dummy.position.set(cars[i].x, cars[i].y + 0.002, cars[i].z);
        dummy.rotation.set(0, cars[i].rot, 0);
        dummy.updateMatrix();
        taxiTop.setMatrixAt(ti++, dummy.matrix);
      }
    }
    buses.forEach((v, i) => {
      dummy.position.set(v.x, v.y + 0.002, v.z);
      dummy.rotation.set(0, v.rot, 0);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      busBody.setMatrixAt(i, dummy.matrix);
      busGlass.setMatrixAt(i, dummy.matrix);
      busWheels.setMatrixAt(i, dummy.matrix);
      busHead.setMatrixAt(i, dummy.matrix);
      busTail.setMatrixAt(i, dummy.matrix);
    });
    for (const m of [carBody, carGlass, carWheels, carHead, carTail, taxiTop, busBody, busGlass, busWheels, busHead, busTail]) {
      m.instanceMatrix.needsUpdate = true;
    }
  }
  const tmpT = new THREE.Vector3();

  function updateBoats(dt, t) {
    for (const b of boats) {
      const r = b.route;
      b.u += r.speed * dt / r.len;
      b.u -= Math.floor(b.u);
      r.curve.getPointAt(b.u, tmpP);
      r.curve.getTangentAt(b.u, tmpT);
      const m = b.mesh;
      // tangent flips when travelling backwards
      const dirSign = r.speed >= 0 ? 1 : -1;
      m.position.set(tmpP.x, WORLD.waterY + 0.02 + Math.sin(t * 1.25 + b.phase) * 0.008, tmpP.z);
      m.rotation.set(Math.sin(t * 1.6 + b.phase) * 0.014, Math.atan2(tmpT.x * dirSign, tmpT.z * dirSign), Math.sin(t * 1.05 + b.phase) * 0.028);
      if (m.userData.flag) m.userData.flag.rotation.y = Math.sin(t * 3.2 + b.phase) * 0.35;
    }
  }

  updateRoad(0);
  updateBoats(0, 0);

  return {
    group,
    cars,
    buses,
    boats,
    routes,
    update(t, dt) {
      updateRoad(dt);
      updateBoats(dt, t);
    },
  };
}
