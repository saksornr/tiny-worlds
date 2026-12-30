import * as THREE from 'three';
import { rand, pick, addBox, addCyl, addSphere, shoreZ, groundAt, TIER_HEIGHTS } from './utils.js';

const SKIN = ['#f0c8a0', '#e5b58c', '#d9a47b', '#f4d3b0'];
const SHIRTS = ['#d94c3d', '#3f73a8', '#e8b544', '#4a8e64', '#e8e6df', '#7d5b9c', '#cc6f3c', '#385264', '#d76b8e', '#2f3d4e'];
const PANTS = ['#2a3040', '#3b3a42', '#4b4239', '#263446', '#5c4d42'];

// -----------------------------------------------------------------------------
// Vehicles
// -----------------------------------------------------------------------------
function makeCarMesh(ctx, type) {
  const { M } = ctx;
  const g = new THREE.Group();
  const isBus = type === 'bus', isTaxi = type === 'taxi', isVan = type === 'van';
  const bodyMat = isTaxi ? M.taxiYellow : isBus ? pick([M.busOrange, M.busGreen]) :
    isVan ? M.carWhite : pick([M.carWhite, M.carSilver, M.carBlue, M.carRed, M.carBlack]);
  const L = isBus ? 3.0 : isVan ? 2.0 : 1.7;
  const W = isBus ? 1.05 : 0.9;
  const H = isBus ? 1.35 : isVan ? 1.0 : 0.66;

  addBox(g, L, H * 0.68, W, bodyMat, 0, H * 0.44, 0);
  const cabL = isBus ? L * 0.92 : isVan ? L * 0.42 : L * 0.54;
  const cabH = isBus ? H * 0.44 : isVan ? H * 0.42 : H * 0.48;
  addBox(g, cabL, cabH, W * 0.88, isBus ? bodyMat : M.glass, isBus ? 0 : -L * 0.06, H * 0.68 + cabH * 0.42, 0);
  if (isBus) {
    addBox(g, L * 0.88, H * 0.3, W * 0.92, M.glass, 0, H * 0.76, 0, { cast: false });
    addBox(g, L * 0.92, 0.08, W * 0.96, M.neonGold, 0, H * 0.98, 0, { cast: false });
  }
  if (isTaxi) {
    addBox(g, 0.42, 0.16, 0.32, M.taxiSign, -0.1, H + cabH + 0.06, 0, { cast: false });
    addBox(g, L + 0.02, 0.1, W + 0.03, M.carBlack, 0, H * 0.42, 0, { cast: false });
  }
  // wheels
  for (const wx of [-L * 0.32, L * 0.32]) for (const wz of [-W * 0.52, W * 0.52]) {
    addCyl(g, 0.19, 0.19, 0.12, M.darkMetal, wx, 0.19, wz, 8, { rot: [Math.PI / 2, 0, 0], cast: false });
  }
  // headlights & taillights
  for (const wz of [-W * 0.32, W * 0.32]) {
    addBox(g, 0.07, 0.11, 0.16, M.headlight, L / 2 + 0.02, H * 0.42, wz, { cast: false });
    addBox(g, 0.06, 0.1, 0.16, M.taillight, -L / 2 - 0.02, H * 0.42, wz, { cast: false });
  }
  return g;
}

function makeMonorailCar(ctx) {
  const { M } = ctx;
  const g = new THREE.Group();
  addBox(g, 3.1, 1.42, 1.52, M.monorailBody, 0, 0.82, 0);
  addBox(g, 3.14, 0.3, 1.56, M.monorailStripe, 0, 0.6, 0, { cast: false });
  addBox(g, 2.7, 0.5, 1.56, M.glass, 0, 1.15, 0, { cast: false });
  addBox(g, 2.85, 0.1, 1.58, M.monorailStripe, 0, 1.52, 0, { cast: false });
  addBox(g, 0.5, 0.18, 1.0, M.steelLight, -0.6, 1.62, 0, { cast: false });
  addBox(g, 0.5, 0.18, 1.0, M.steelLight, 0.6, 1.62, 0, { cast: false });
  addBox(g, 0.06, 0.16, 0.25, M.headlight, 1.57, 0.72, -0.45, { cast: false });
  addBox(g, 0.06, 0.16, 0.25, M.headlight, 1.57, 0.72, 0.45, { cast: false });
  addBox(g, 0.06, 0.14, 0.25, M.taillight, -1.57, 0.72, 0, { cast: false });
  // skirt straddling the beam
  for (const s of [-1, 1]) addBox(g, 3.0, 0.4, 0.12, M.darkMetal, 0, 0.12, s * 0.78, { cast: false });
  return g;
}

function makeCruiseBoat(ctx, scale = 1) {
  const { M } = ctx;
  const g = new THREE.Group();
  const L = 5.4 * scale, W = 1.7 * scale;
  // tapered hull
  const hull = new THREE.Mesh(new THREE.BoxGeometry(L, 0.65, W), M.boatHull);
  hull.position.y = 0.3; hull.castShadow = true;
  g.add(hull);
  const bow = new THREE.Mesh(new THREE.ConeGeometry(W * 0.52, 1.2 * scale, 4), M.boatHull);
  bow.rotation.z = -Math.PI / 2; bow.rotation.y = Math.PI / 4;
  bow.position.set(L / 2 + 0.45 * scale, 0.3, 0);
  g.add(bow);
  // glowing decks
  addBox(g, L * 0.86, 0.55, W * 0.92, M.plasterWarm, -0.1, 0.9, 0);
  addBox(g, L * 0.82, 0.32, W * 0.94, M.windowAmber, -0.1, 0.98, 0, { cast: false });
  addBox(g, L * 0.94, 0.08, W * 1.02, M.boatGold, 0, 1.26, 0, { cast: false });
  addBox(g, L * 0.62, 0.62, W * 0.72, M.chineseRed, -0.3, 1.58, 0);
  addBox(g, L * 0.58, 0.3, W * 0.75, M.windowWarm, -0.3, 1.62, 0, { cast: false });
  // traditional golden roof on top deck
  addBox(g, L * 0.68, 0.1, W * 0.86, M.boatGold, -0.3, 1.95, 0, { cast: false });
  addBox(g, L * 0.42, 0.4, W * 0.5, M.plasterWarm, -0.4, 2.18, 0);
  addBox(g, L * 0.48, 0.08, W * 0.58, M.roofGold, -0.4, 2.42, 0, { cast: false });
  for (let i = -2; i <= 2; i++) addSphere(g, 0.1, M.lantern, i * 1.0 * scale, 1.3, W * 0.52, 6);
  return g;
}

function makeSampan(ctx) {
  const { M } = ctx;
  const g = new THREE.Group();
  addBox(g, 2.6, 0.28, 0.8, M.timberDark, 0, 0.22, 0);
  addBox(g, 1.5, 0.55, 0.72, M.awningBlue, -0.3, 0.6, 0, { rot: [0, 0, 0] });
  addCyl(g, 0.025, 0.025, 2.2, M.bamboo, 0.7, 1.0, 0, 5, { rot: [0, 0, -0.25] });
  addSphere(g, 0.12, M.lanternGold, -1.1, 0.55, 0, 7);
  return g;
}

function makeCableCar(ctx) {
  const { M } = ctx;
  const g = new THREE.Group();
  addBox(g, 0.09, 0.7, 0.09, M.steel, 0, 0.35, 0, { cast: false });
  addCyl(g, 0.18, 0.18, 0.18, M.darkMetal, 0, 0.72, 0, 8, { rot: [Math.PI / 2, 0, 0] });
  addBox(g, 1.5, 1.2, 1.25, M.chineseRed, 0, -0.65, 0);
  addBox(g, 1.32, 0.62, 1.28, M.windowWarm, 0, -0.55, 0, { cast: false });
  addBox(g, 1.62, 0.12, 1.38, M.plasterWarm, 0, -0.02, 0, { cast: false });
  addSphere(g, 0.1, M.lampGlow, 0, -1.3, 0, 6);
  return g;
}

function createVehicles(ctx, paths) {
  const { M } = ctx;
  const upd = ctx.updatables;

  // Monorail: 4 articulated cars looping through Liziba tower
  const train = [];
  for (let i = 0; i < 4; i++) {
    const car = makeMonorailCar(ctx);
    car.userData.dynamic = true;
    ctx.scene.add(car);
    train.push(car);
  }
  const trainLen = paths.monorail.getLength();
  let trainT = 0.08;

  // Road vehicles
  const roads = [
    { curve: paths.overpass, closed: true, count: 9, speed: 4.6 },
    { curve: paths.bridge, closed: false, count: 9, speed: 5.5 },
    { curve: paths.binjiang, closed: false, count: 7, speed: 3.8 },
    { curve: paths.tier2, closed: false, count: 6, speed: 3.4 },
    { curve: paths.tier4, closed: false, count: 5, speed: 3.0 },
  ];
  const vehicles = [];
  for (const road of roads) {
    const len = road.curve.getLength();
    for (let i = 0; i < road.count; i++) {
      const r = rand();
      const type = r < 0.36 ? 'taxi' : r < 0.48 ? 'bus' : r < 0.56 ? 'van' : 'car';
      const mesh = makeCarMesh(ctx, type);
      mesh.userData.dynamic = true;
      ctx.scene.add(mesh);
      vehicles.push({
        mesh, curve: road.curve, closed: road.closed, len,
        t: (i + rand(0.1, 0.8)) / road.count,
        dir: i % 2 ? 1 : -1,
        speed: road.speed * rand(0.75, 1.15) / len,
        lane: (i % 2 ? 1 : -1) * 0.5,
      });
    }
  }

  // Boats
  const boats = [
    { mesh: makeCruiseBoat(ctx, 1.0), curve: paths.riverMain, t: 0.12, speed: 1.55, dir: 1, len: paths.riverMain.getLength() },
    { mesh: makeCruiseBoat(ctx, 0.75), curve: paths.riverInner, t: 0.58, speed: 1.25, dir: -1, len: paths.riverInner.getLength() },
    { mesh: makeSampan(ctx), curve: paths.riverInner, t: 0.25, speed: 1.0, dir: 1, len: paths.riverInner.getLength() },
    { mesh: makeSampan(ctx), curve: paths.riverMain, t: 0.72, speed: 0.9, dir: -1, len: paths.riverMain.getLength() },
  ];
  for (const b of boats) { b.mesh.userData.dynamic = true; ctx.scene.add(b.mesh); }
  // wake sprites
  const wakeMat = new THREE.SpriteMaterial({ map: M.softDisc.map, color: '#c9dbe8', transparent: true, opacity: 0.28, depthWrite: false });
  const wakes = [];
  for (let i = 0; i < 20; i++) {
    const s = new THREE.Sprite(wakeMat.clone());
    s.scale.set(1.4, 0.5, 1);
    s.userData.dynamic = true;
    ctx.scene.add(s);
    wakes.push({ s, boat: boats[Math.floor(i / 5)], lag: (i % 5) * 0.14 });
  }

  // Cable cars (two gondolas moving opposite directions)
  const cars = [makeCableCar(ctx), makeCableCar(ctx)];
  for (const c of cars) { c.userData.dynamic = true; ctx.scene.add(c); }

  const tmpP = new THREE.Vector3(), tmpT = new THREE.Vector3();
  upd.push((dt, t, night) => {
    // Monorail
    trainT = (trainT + dt * 8.5 / trainLen) % 1;
    for (let i = 0; i < train.length; i++) {
      const u = (trainT - i * 3.4 / trainLen + 1) % 1;
      paths.monorail.getPointAt(u, tmpP);
      paths.monorail.getTangentAt(u, tmpT);
      const car = train[i];
      car.position.set(tmpP.x, tmpP.y + 0.42, tmpP.z);
      car.rotation.y = Math.atan2(-tmpT.z, tmpT.x);
      car.rotation.z = Math.sin(t * 1.2 + i * 0.4) * 0.012;
    }
    // Road vehicles
    for (const v of vehicles) {
      v.t += v.dir * v.speed * dt;
      if (v.t > 1) v.t -= 1;
      if (v.t < 0) v.t += 1;
      const u = Math.max(0.0005, Math.min(0.9995, v.t));
      v.curve.getPointAt(u, tmpP);
      v.curve.getTangentAt(u, tmpT);
      const side = new THREE.Vector3(-tmpT.z, 0, tmpT.x).normalize();
      v.mesh.position.set(tmpP.x + side.x * v.lane, tmpP.y + 0.02, tmpP.z + side.z * v.lane);
      v.mesh.rotation.y = Math.atan2(-tmpT.z * v.dir, tmpT.x * v.dir);
      v.mesh.rotation.z = Math.sin(t * 6 + v.t * 40) * 0.008;
    }
    // Boats with gentle rocking
    for (const b of boats) {
      b.t = (b.t + b.dir * b.speed * dt / b.len + 1) % 1;
      b.curve.getPointAt(b.t, tmpP);
      b.curve.getTangentAt(b.t, tmpT);
      b.mesh.position.set(tmpP.x, 0.9 + Math.sin(t * 1.6 + b.t * 20) * 0.04, tmpP.z);
      b.mesh.rotation.y = Math.atan2(-tmpT.z * b.dir, tmpT.x * b.dir);
      b.mesh.rotation.z = Math.sin(t * 1.9 + b.t * 40) * 0.025;
    }
    for (const w of wakes) {
      const u = (w.boat.t - w.boat.dir * w.lag / w.boat.len + 1) % 1;
      w.boat.curve.getPointAt(u, tmpP);
      w.boat.curve.getTangentAt(u, tmpT);
      w.s.position.set(tmpP.x - tmpT.x * w.boat.dir * 1.5, 0.92, tmpP.z - tmpT.z * w.boat.dir * 1.5);
      w.s.material.opacity = (0.22 - w.lag * 0.6) * (0.8 + Math.sin(t * 3 + w.lag * 30) * 0.2);
    }
    // Cable cars
    const A = paths.cablewayA, B = paths.cablewayB;
    const cycle = (t * 0.045) % 2;
    const u1 = cycle <= 1 ? cycle : 2 - cycle;
    const u2 = 1 - u1;
    [u1, u2].forEach((u, idx) => {
      const p = A.clone().lerp(B, u);
      p.y -= Math.sin(u * Math.PI) * 0.55;
      cars[idx].position.copy(p);
      const dirv = B.clone().sub(A).normalize();
      cars[idx].rotation.y = Math.atan2(-dirv.z, dirv.x);
      cars[idx].rotation.z = Math.sin(t * 1.8 + idx * 2) * 0.035;
    });
  });
}

// -----------------------------------------------------------------------------
// Tiny animated inhabitants (all rendered with 6 shared InstancedMeshes)
// -----------------------------------------------------------------------------
function createInhabitants(ctx, paths) {
  const N = 148;
  const headGeo = new THREE.SphereGeometry(0.125, 7, 6);
  const hairGeo = new THREE.SphereGeometry(0.132, 7, 5, 0, Math.PI * 2, 0, Math.PI * 0.55);
  const torsoGeo = new THREE.CylinderGeometry(0.115, 0.145, 0.45, 6);
  const armGeo = new THREE.CylinderGeometry(0.038, 0.034, 0.40, 5);
  const legGeo = new THREE.CylinderGeometry(0.048, 0.04, 0.42, 5);
  const mat = () => new THREE.MeshStandardMaterial({ roughness: 0.85 });
  const inst = {
    head: new THREE.InstancedMesh(headGeo, mat(), N),
    hair: new THREE.InstancedMesh(hairGeo, mat(), N),
    torso: new THREE.InstancedMesh(torsoGeo, mat(), N),
    armL: new THREE.InstancedMesh(armGeo, mat(), N),
    armR: new THREE.InstancedMesh(armGeo, mat(), N),
    legL: new THREE.InstancedMesh(legGeo, mat(), N),
    legR: new THREE.InstancedMesh(legGeo, mat(), N),
  };
  for (const k in inst) {
    inst[k].instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    inst[k].frustumCulled = false;
    inst[k].userData.dynamic = true;
    ctx.scene.add(inst[k]);
  }
  const col = new THREE.Color();
  for (let i = 0; i < N; i++) {
    inst.head.setColorAt(i, col.set(pick(SKIN)));
    inst.hair.setColorAt(i, col.set(pick(['#1c1a1d', '#2d2520', '#3a2c22', '#242028'])));
    inst.torso.setColorAt(i, col.set(pick(SHIRTS)));
    inst.armL.setColorAt(i, col.set(pick(SHIRTS)));
    inst.armR.setColorAt(i, col.set(pick(SHIRTS)));
    inst.legL.setColorAt(i, col.set(pick(PANTS)));
    inst.legR.setColorAt(i, col.set(pick(PANTS)));
  }

  const walkCurves = [
    paths.promenadeWalk, paths.promenadeWalk, paths.tier2Walk, paths.tier2Walk,
    paths.tier4Walk, paths.bridgeWalkNorth, paths.bridgeWalkSouth,
    paths.plazaLoop, paths.shibati, paths.hongyadongWalk,
  ];
  const curveLens = walkCurves.map(c => c.getLength());
  const agents = [];
  for (let i = 0; i < N; i++) {
    const r = rand();
    let mode = 'walk', curveIdx = 0, t = rand(), speed = rand(0.7, 1.5), spot = null;
    if (r < 0.62) {
      mode = 'walk';
      curveIdx = Math.floor(rand(0, walkCurves.length));
      const c = walkCurves[curveIdx];
      if (!c.closed && rand() < 0.5) { /* reverse direction handled below */ }
    } else if (r < 0.78 && ctx.seatedSpots.length) {
      mode = 'sit';
      spot = pick(ctx.seatedSpots);
    } else if (r < 0.86) {
      mode = 'taichi';
      const a = rand(0, Math.PI * 2), rad = rand(2.8, 5.2);
      spot = { x: 6 + Math.cos(a) * rad, y: groundAt(6 + Math.cos(a) * rad, -19 + Math.sin(a) * rad), z: -19 + Math.sin(a) * rad };
    } else if (r < 0.93) {
      mode = 'photo';
      if (rand() < 0.5) { spot = { x: -17.5 + rand(-5, 4), y: 14.7, z: -2.6 }; }
      else { const x = rand(-3, 12); spot = { x, y: TIER_HEIGHTS[0] + 0.05, z: shoreZ(x) - 0.6 }; }
    } else {
      mode = 'fish';
      const x = rand(-36, 32);
      spot = { x, y: TIER_HEIGHTS[0] + 0.05, z: shoreZ(x) - 0.55 };
    }
    agents.push({
      mode, curveIdx, t, speed: speed / Math.max(1, curveLens[curveIdx] || 1),
      dir: rand() < 0.5 ? 1 : -1, spot, phase: rand(0, 6.28),
      yaw: rand(0, 6.28), scale: rand(0.88, 1.12),
    });
  }

  const dummy = new THREE.Object3D();
  const setPart = (which, i, x, y, z, rx, ry, rz, sx = 1, sy = 1, sz = 1) => {
    dummy.position.set(x, y, z);
    dummy.rotation.set(rx, ry, rz, 'YXZ');
    dummy.scale.set(sx, sy, sz);
    dummy.updateMatrix();
    inst[which].setMatrixAt(i, dummy.matrix);
  };
  const tmpP = new THREE.Vector3(), tmpT = new THREE.Vector3();

  ctx.updatables.push((dt, t) => {
    for (let i = 0; i < N; i++) {
      const a = agents[i];
      let px = 0, py = 0, pz = 0, yaw = a.yaw;
      let legSwing = 0, armSwing = 0, bob = 0, sit = 0, armRaise = 0, lean = 0;

      if (a.mode === 'walk') {
        const curve = walkCurves[a.curveIdx];
        const pause = Math.sin(t * 0.5 + a.phase) > 0.93 ? 0.05 : 1;
        a.t += a.dir * a.speed * pause * dt;
        if (a.t > 1) a.t -= 1;
        if (a.t < 0) a.t += 1;
        curve.getPointAt(a.t, tmpP);
        curve.getTangentAt(a.t, tmpT);
        px = tmpP.x; py = tmpP.y; pz = tmpP.z;
        yaw = Math.atan2(tmpT.x * a.dir, tmpT.z * a.dir);
        const stride = t * (5.2 * a.speed * Math.max(1, curveLens[a.curveIdx] / 20)) + a.phase;
        legSwing = Math.sin(stride) * 0.55 * pause;
        armSwing = -Math.sin(stride) * 0.42 * pause;
        bob = Math.abs(Math.sin(stride)) * 0.045 * pause;
        lean = a.curveIdx === 8 ? 0.12 : 0.04;
      } else if (a.mode === 'sit') {
        px = a.spot.x + Math.cos(a.spot.angle) * 0.85;
        py = a.spot.y; pz = a.spot.z + Math.sin(a.spot.angle) * 0.85;
        yaw = a.spot.angle + Math.PI;
        sit = 0.34;
        armSwing = -0.75 + Math.sin(t * 2.6 + a.phase) * 0.38; // lifting chopsticks
        bob = Math.sin(t * 1.4 + a.phase) * 0.015;
      } else if (a.mode === 'taichi') {
        px = a.spot.x; py = a.spot.y; pz = a.spot.z;
        yaw = Math.sin(t * 0.3 + a.phase) * 0.6;
        armRaise = Math.sin(t * 0.9 + a.phase) * 0.8;
        legSwing = 0; bob = Math.sin(t * 0.9 + a.phase) * 0.02;
      } else if (a.mode === 'photo') {
        px = a.spot.x; py = a.spot.y; pz = a.spot.z;
        yaw = a.spot.z > 10 ? Math.PI : 0;
        armRaise = 1.15;
        bob = Math.sin(t * 1.2 + a.phase) * 0.01;
      } else {
        px = a.spot.x; py = a.spot.y; pz = a.spot.z;
        yaw = 0; armRaise = 0.95 + Math.sin(t * 0.6 + a.phase) * 0.06;
      }

      const c = Math.cos(yaw), s = Math.sin(yaw);
      const local = (lx, ly, lz) => [px + lx * c + lz * s, py + ly + bob, pz - lx * s + lz * c];
      const sc = a.scale;
      const hipY = 0.44 - sit;

      // torso & head
      const [tx, ty, tz] = local(0, hipY + 0.23, 0);
      setPart('torso', i, tx, ty, tz, lean, yaw, 0, sc, sc, sc);
      const [hx, hy, hz] = local(0, hipY + 0.60, 0);
      setPart('head', i, hx, hy, hz, 0, yaw, 0, sc, sc, sc);
      setPart('hair', i, hx, hy + 0.035, hz, 0, yaw, 0, sc, sc, sc);

      // legs (pivot at hips)
      const [llx, lly, llz] = local(-0.075, hipY - 0.21, 0);
      const [rlx, rly, rlz] = local(0.075, hipY - 0.21, 0);
      const legRot = sit ? -1.25 : legSwing;
      setPart('legL', i, llx, lly, llz + (sit ? 0.12 : 0), legRot, yaw, 0, sc, sc, sc);
      setPart('legR', i, rlx, rly, rlz + (sit ? 0.12 : 0), sit ? -1.25 : -legSwing, yaw, 0, sc, sc, sc);

      // arms (pivot at shoulders)
      const [alx, aly, alz] = local(-0.18, hipY + 0.39, 0);
      const [arx, ary, arz] = local(0.18, hipY + 0.39, 0);
      const aL = armRaise ? -armRaise : armSwing;
      const aR = armRaise ? -armRaise : -armSwing;
      setPart('armL', i, alx, aly, alz, aL, yaw, 0.08, sc, sc, sc);
      setPart('armR', i, arx, ary, arz, aR, yaw, -0.08, sc, sc, sc);
    }
    for (const k in inst) inst[k].instanceMatrix.needsUpdate = true;
  });
}

export function createAgents(ctx, paths) {
  createVehicles(ctx, paths);
  createInhabitants(ctx, paths);
}
