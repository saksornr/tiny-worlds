import * as THREE from 'three';
import {
  DIORAMA_HALF_W,
  DIORAMA_HALF_D,
  ROAD_Y,
  PROMENADE_Y,
  BRIDGE_X,
  PLATEAU_Y,
  createRng,
  riverNorthZ,
  riverSouthZ,
  roadCenterZ,
} from '../core/terrain.js';
import { bridgeDeckYAt } from './bridge.js';

export function buildLivingWorld({
  textures,
  hotpotPositions,
  hotpotTableCenters,
  stairWaypoints,
  pavilionPos,
  jiefangbeiPos,
  lizibaStandPos,
  ropewayStandPos,
  noodleCartSteamPos,
}) {
  const group = new THREE.Group();
  group.name = 'living-chongqing-life';
  const rng = createRng(771122);

  const emissiveMaterials = [];
  const umbrellaMeshes = [];

  // Shared materials
  const yellowTaxiMat = new THREE.MeshStandardMaterial({ color: 0xf2bf24, roughness: 0.34, metalness: 0.2 });
  const taxiStripeMat = new THREE.MeshStandardMaterial({ color: 0x1c2026, roughness: 0.5 });
  const busGreenMat = new THREE.MeshStandardMaterial({ color: 0x2a8858, roughness: 0.42 });
  const busCreamMat = new THREE.MeshStandardMaterial({ color: 0xe6e6dc, roughness: 0.4 });
  const glassDarkMat = new THREE.MeshStandardMaterial({ color: 0x222c38, roughness: 0.22, metalness: 0.45 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x191b1f, roughness: 0.85 });
  const headLightMat = new THREE.MeshBasicMaterial({ color: 0xfff5d4 });
  const tailLightMat = new THREE.MeshBasicMaterial({ color: 0xff3b28 });

  // Build iconic bright yellow Chongqing taxi ("黄法拉利")
  function makeTaxi() {
    const car = new THREE.Group();
    const lower = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.26, 0.58), yellowTaxiMat);
    lower.position.y = 0.2;
    lower.castShadow = true;
    car.add(lower);
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.24, 0.52), yellowTaxiMat);
    cabin.position.set(-0.04, 0.42, 0);
    cabin.castShadow = true;
    car.add(cabin);
    const win = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.16, 0.54), glassDarkMat);
    win.position.set(-0.04, 0.41, 0);
    car.add(win);
    const taxiSign = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.09, 0.14), new THREE.MeshBasicMaterial({ color: 0xfff0a8 }));
    taxiSign.position.set(-0.02, 0.57, 0);
    car.add(taxiSign);
    const belt = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.05, 0.6), taxiStripeMat);
    belt.position.y = 0.24;
    car.add(belt);
    for (const wx of [-0.34, 0.34]) {
      for (const wz of [-0.29, 0.29]) {
        const w = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.08, 8), tireMat);
        w.rotation.x = Math.PI * 0.5;
        w.position.set(wx, 0.1, wz);
        car.add(w);
      }
    }
    for (const lz of [-0.18, 0.18]) {
      const hl = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 6), headLightMat);
      hl.position.set(0.6, 0.2, lz);
      car.add(hl);
      const tl = new THREE.Mesh(new THREE.SphereGeometry(0.04, 6, 6), tailLightMat);
      tl.position.set(-0.6, 0.2, lz);
      car.add(tl);
    }
    // Soft front headlight cone sprite
    const hGlow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: textures.glowSprite,
      color: 0xfff0ba,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }));
    hGlow.scale.set(0.95, 0.65, 1);
    hGlow.position.set(0.85, 0.22, 0);
    car.add(hGlow);
    return { mesh: car, hGlow };
  }

  // Build Chongqing green-and-cream city bus
  function makeBus() {
    const bus = new THREE.Group();
    const low = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.42, 0.72), busGreenMat);
    low.position.y = 0.3;
    low.castShadow = true;
    bus.add(low);
    const up = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.36, 0.72), busCreamMat);
    up.position.y = 0.68;
    up.castShadow = true;
    bus.add(up);
    const win = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.24, 0.74), glassDarkMat);
    win.position.y = 0.65;
    bus.add(win);
    for (const wx of [-0.78, 0.78]) {
      for (const wz of [-0.36, 0.36]) {
        const w = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.09, 8), tireMat);
        w.rotation.x = Math.PI * 0.5;
        w.position.set(wx, 0.13, wz);
        bus.add(w);
      }
    }
    const hGlow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: textures.glowSprite,
      color: 0xfff0ba,
      transparent: true,
      opacity: 0.36,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }));
    hGlow.scale.set(1.2, 0.75, 1);
    hGlow.position.set(1.45, 0.25, 0);
    bus.add(hGlow);
    return { mesh: bus, hGlow };
  }

  // Build delivery courier e-scooter (yellow Meituan-inspired box!)
  function makeScooter(boxColor = 0xf5b822) {
    const sc = new THREE.Group();
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.18, 0.18), new THREE.MeshStandardMaterial({ color: 0x2e353d, roughness: 0.6 }));
    frame.position.y = 0.16;
    sc.add(frame);
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.26, 0.26), new THREE.MeshStandardMaterial({ color: boxColor, roughness: 0.5 }));
    box.position.set(-0.22, 0.38, 0);
    sc.add(box);
    const rider = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.38, 6), new THREE.MeshStandardMaterial({ color: boxColor, roughness: 0.7 }));
    rider.position.set(0.04, 0.42, 0);
    sc.add(rider);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.08, 6, 6), new THREE.MeshStandardMaterial({ color: 0xe6d4b8 }));
    head.position.set(0.06, 0.68, 0);
    sc.add(head);
    return { mesh: sc, hGlow: null };
  }

  // === 1. Binjiang Road Vehicles (Two Lanes!) ===
  const roadVehicles = [];
  const laneSpecs = [
    { type: 'taxi', dir: 1, laneOff: 0.68, speed: 4.1, x: -20 },
    { type: 'taxi', dir: 1, laneOff: 0.68, speed: 3.8, x: -2 },
    { type: 'bus', dir: 1, laneOff: 0.72, speed: 2.8, x: 16 },
    { type: 'taxi', dir: -1, laneOff: -0.68, speed: 4.4, x: 24 },
    { type: 'taxi', dir: -1, laneOff: -0.68, speed: 3.6, x: 4 },
    { type: 'scooter', dir: -1, laneOff: -1.12, speed: 2.9, x: -10, box: 0xf5b822 },
    { type: 'scooter', dir: 1, laneOff: 1.15, speed: 3.1, x: 8, box: 0x3b9be0 },
  ];
  for (const sp of laneSpecs) {
    const v = sp.type === 'taxi' ? makeTaxi() : sp.type === 'bus' ? makeBus() : makeScooter(sp.box);
    group.add(v.mesh);
    roadVehicles.push({ ...sp, obj: v.mesh, hGlow: v.hGlow });
  }

  // === 2. Qiansimen Bridge Upper Roadway Vehicles ===
  const bridgeVehicles = [];
  const bridgeSpecs = [
    { type: 'taxi', dir: 1, laneOff: -1.05, speed: 4.5, z: -12 },
    { type: 'taxi', dir: 1, laneOff: -1.05, speed: 4.2, z: 6 },
    { type: 'bus', dir: 1, laneOff: -1.05, speed: 3.0, z: 18 },
    { type: 'taxi', dir: -1, laneOff: 1.05, speed: 4.7, z: 15 },
    { type: 'taxi', dir: -1, laneOff: 1.05, speed: 4.1, z: -3 },
    { type: 'taxi', dir: -1, laneOff: 1.05, speed: 4.4, z: -15 },
  ];
  for (const sp of bridgeSpecs) {
    const v = sp.type === 'taxi' ? makeTaxi() : makeBus();
    group.add(v.mesh);
    bridgeVehicles.push({ ...sp, obj: v.mesh, hGlow: v.hGlow });
  }

  // === 3. Articulated Tiny Animated Inhabitants ===
  const coatPalette = [0xc94238, 0x3f6f99, 0xe8b948, 0x458062, 0xe8e0d0, 0x8d4f78, 0x2c3642, 0xd47642];
  const umbPalette = [0xd4382c, 0x3b85b8, 0xf2c23e, 0x52a88a, 0xe87a8c];
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xedd1b5, roughness: 0.72 });

  function makePerson(withUmbrella = false) {
    const p = new THREE.Group();
    const coatColor = coatPalette[Math.floor(rng() * coatPalette.length)];
    const coatMat = new THREE.MeshStandardMaterial({ color: coatColor, roughness: 0.78 });
    const legMat = new THREE.MeshStandardMaterial({ color: 0x2c313a, roughness: 0.85 });

    const legL = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.22, 0.065), legMat);
    legL.position.set(-0.045, 0.11, 0);
    p.add(legL);
    const legR = legL.clone();
    legR.position.x = 0.045;
    p.add(legR);

    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.105, 0.28, 7), coatMat);
    torso.position.y = 0.34;
    torso.castShadow = true;
    p.add(torso);

    const armL = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.22, 0.048), coatMat);
    armL.position.set(-0.12, 0.34, 0);
    p.add(armL);
    const armR = armL.clone();
    armR.position.x = 0.12;
    p.add(armR);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), skinMat);
    head.position.y = 0.56;
    p.add(head);

    if (withUmbrella) {
      const umb = new THREE.Group();
      umb.position.set(0.08, 0.68, 0.02);
      const uPole = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.36, 4), new THREE.MeshStandardMaterial({ color: 0x222222 }));
      uPole.position.y = -0.08;
      umb.add(uPole);
      const uCap = new THREE.Mesh(
        new THREE.ConeGeometry(0.28, 0.12, 8),
        new THREE.MeshStandardMaterial({
          color: umbPalette[Math.floor(rng() * umbPalette.length)],
          roughness: 0.45,
          transparent: true,
          opacity: 0.92,
          side: THREE.DoubleSide,
        })
      );
      uCap.position.y = 0.12;
      umb.add(uCap);
      umb.scale.setScalar(0.001); // Pops open during Misty Rain mood!
      p.add(umb);
      umbrellaMeshes.push(umb);
    }

    group.add(p);
    return { p, legL, legR, armL, armR, phase: rng() * Math.PI * 2 };
  }

  const walkers = [];

  // North promenade strollers
  for (let i = 0; i < 11; i++) {
    const per = makePerson(true);
    walkers.push({
      ...per,
      kind: 'curveX',
      zFn: (x) => riverNorthZ(x) - 0.8 + (i % 2 === 0 ? -0.25 : 0.25),
      y: PROMENADE_Y,
      x: -22 + i * 4.4,
      xMin: -26,
      xMax: 26,
      speed: 0.55 + rng() * 0.45,
      dir: i % 2 === 0 ? 1 : -1,
    });
  }

  // South Bank riverside strollers
  for (let i = 0; i < 9; i++) {
    const per = makePerson(true);
    walkers.push({
      ...per,
      kind: 'curveX',
      zFn: (x) => riverSouthZ(x) + 0.9 + (i % 2 === 0 ? -0.3 : 0.35),
      y: PROMENADE_Y + 0.08,
      x: -20 + i * 5.0,
      xMin: -25,
      xMax: 20,
      speed: 0.48 + rng() * 0.42,
      dir: i % 3 === 0 ? 1 : -1,
    });
  }

  // Hongyadong rooftop plaza visitors admiring Qiansimen Bridge
  for (let i = 0; i < 6; i++) {
    const per = makePerson(true);
    walkers.push({
      ...per,
      kind: 'lineX',
      z: -4.25 + (i % 2) * 0.38,
      y: 11.55,
      x: -4.5 + i * 2.2,
      xMin: -5.4,
      xMax: 7.4,
      speed: 0.38 + rng() * 0.28,
      dir: i % 2 === 0 ? 1 : -1,
    });
  }

  // Jiefangbei plaza circular strollers
  for (let i = 0; i < 6; i++) {
    const per = makePerson(true);
    walkers.push({
      ...per,
      kind: 'circle',
      center: jiefangbeiPos,
      radius: 3.1 + (i % 2) * 0.55,
      angle: (i / 6) * Math.PI * 2,
      speed: (0.28 + rng() * 0.16) * (i % 2 === 0 ? 1 : -1),
    });
  }

  // Shancheng Alleyway staircase climbers!
  for (let i = 0; i < 5; i++) {
    const per = makePerson(true);
    walkers.push({
      ...per,
      kind: 'stairs',
      t: i / 5,
      speed: 0.065 + rng() * 0.03,
      dir: i % 2 === 0 ? 1 : -1,
    });
  }

  // Seated Hotpot Diners raised cleanly on red stools so torsos & bobbing arms show above tables!
  const idleFolks = [];
  for (const tc of hotpotTableCenters) {
    const offsets = [[0, 0.62, Math.PI], [0, -0.62, 0], [0.62, 0, -Math.PI / 2]];
    for (let k = 0; k < 2; k++) {
      const [ox, oz, ry] = offsets[(k + Math.floor(rng() * 2)) % offsets.length];
      const per = makePerson(false);
      per.p.position.set(tc.x + ox, tc.y + 0.16, tc.z + oz);
      per.p.rotation.y = ry;
      per.legL.rotation.x = -1.25;
      per.legR.rotation.x = -1.25;
      idleFolks.push({ ...per, kind: 'dine' });
    }
  }

  // Commuters waiting on Liziba Monorail observation platform & Ropeway station
  for (let i = 0; i < 3; i++) {
    const per = makePerson(false);
    per.p.position.set(lizibaStandPos.x - 0.9 + i * 0.85, lizibaStandPos.y, lizibaStandPos.z + 0.1);
    per.p.rotation.y = -0.3;
    idleFolks.push({ ...per, kind: 'wait' });
  }
  for (let i = 0; i < 3; i++) {
    const per = makePerson(false);
    per.p.position.set(ropewayStandPos.x - 0.8 + i * 0.8, ropewayStandPos.y, ropewayStandPos.z + 0.25);
    per.p.rotation.y = 0.2;
    idleFolks.push({ ...per, kind: 'wait' });
  }
  // Mahjong / tea players inside Yikeshu Pavilion
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const per = makePerson(false);
    per.p.position.set(pavilionPos.x + Math.cos(a) * 0.95, pavilionPos.y - 0.08, pavilionPos.z + Math.sin(a) * 0.95);
    per.p.rotation.y = Math.atan2(-Math.cos(a), -Math.sin(a));
    per.legL.rotation.x = -1.1;
    per.legR.rotation.x = -1.1;
    idleFolks.push({ ...per, kind: 'dine' });
  }

  // === 4. Circling White River Egrets / Swifts around Qiansimen Pylon ===
  const birds = [];
  const birdMat = new THREE.MeshStandardMaterial({ color: 0xf9f6ef, roughness: 0.6, side: THREE.DoubleSide });
  for (let i = 0; i < 7; i++) {
    const b = new THREE.Group();
    const wingL = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.14), birdMat);
    wingL.rotation.x = -Math.PI * 0.5;
    wingL.position.x = -0.21;
    const wingLPivot = new THREE.Group();
    wingLPivot.add(wingL);
    b.add(wingLPivot);
    const wingR = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.14), birdMat);
    wingR.rotation.x = -Math.PI * 0.5;
    wingR.position.x = 0.21;
    const wingRPivot = new THREE.Group();
    wingRPivot.add(wingR);
    b.add(wingRPivot);
    group.add(b);
    birds.push({
      grp: b,
      wingL: wingLPivot,
      wingR: wingRPivot,
      angle: (i / 7) * Math.PI * 2,
      radiusX: 7.5 + rng() * 5.0,
      radiusZ: 5.5 + rng() * 4.0,
      baseY: 20.5 + rng() * 7.5,
      speed: 0.34 + rng() * 0.14,
      flapSpeed: 5.5 + rng() * 2.2,
    });
  }

  // === 5. Rising Hotpot & Noodle Cart Steam Wisps ===
  const steamOrigins = [...hotpotPositions, noodleCartSteamPos];
  const steamParticles = [];
  for (const origin of steamOrigins) {
    for (let i = 0; i < 4; i++) {
      const mat = new THREE.SpriteMaterial({
        map: textures.mistPuff,
        color: 0xfff0df,
        transparent: true,
        opacity: 0.0,
        depthWrite: false,
      });
      const sp = new THREE.Sprite(mat);
      sp.position.copy(origin);
      group.add(sp);
      steamParticles.push({
        sp,
        mat,
        origin,
        life: i / 4,
        speed: 0.36 + rng() * 0.14,
        driftX: (rng() - 0.5) * 0.35,
      });
    }
  }

  // === 6. Drifting Canyon Mist Layers ===
  const mistSprites = [];
  for (let i = 0; i < 16; i++) {
    const mat = new THREE.SpriteMaterial({
      map: textures.mistPuff,
      color: 0xe6e4de,
      transparent: true,
      opacity: 0.18,
      depthWrite: false,
    });
    const sp = new THREE.Sprite(mat);
    const sx = -28 + (i / 15) * 56;
    const sz = riverNorthZ(sx) + 2.5 + rng() * 9.0;
    const sy = 1.6 + rng() * 7.5;
    sp.position.set(sx, sy, sz);
    sp.scale.set(10 + rng() * 8, 3.2 + rng() * 2.6, 1);
    group.add(sp);
    mistSprites.push({
      sp,
      mat,
      baseY: sy,
      speed: 0.55 + rng() * 0.65,
      phase: rng() * Math.PI * 2,
      weight: 0.45 + rng() * 0.55,
    });
  }

  // === 7. Dynamic Falling Drizzle Rain Streaks (Misty Rain Mood!) ===
  const rainCount = 420;
  const rainPos = new Float32Array(rainCount * 6); // 2 vertices per streak
  const rainVelocities = [];
  for (let i = 0; i < rainCount; i++) {
    const rx = (rng() - 0.5) * 62;
    const ry = rng() * 34;
    const rz = (rng() - 0.5) * 50;
    const len = 1.05 + rng() * 0.55;
    rainVelocities.push({ x: rx, y: ry, z: rz, len, speed: 16 + rng() * 8 });
  }
  const rainGeo = new THREE.BufferGeometry();
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
  const rainMat = new THREE.LineBasicMaterial({
    color: 0xd9e8eb,
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
  });
  const rainLines = new THREE.LineSegments(rainGeo, rainMat);
  rainLines.visible = false;
  group.add(rainLines);

  function sampleStairPath(t) {
    const segCount = stairWaypoints.length - 1;
    const f = Math.max(0, Math.min(0.999, t)) * segCount;
    const idx = Math.floor(f);
    const local = f - idx;
    return new THREE.Vector3().lerpVectors(stairWaypoints[idx], stairWaypoints[idx + 1], local);
  }

  function update(dt, elapsed, moodState) {
    const headOpacity = 0.08 + moodState.nightFactor * 0.52;

    // Binjiang Road traffic
    for (const v of roadVehicles) {
      v.x += dt * v.speed * v.dir;
      if (v.x > DIORAMA_HALF_W - 0.2) v.x = -DIORAMA_HALF_W + 0.2;
      if (v.x < -DIORAMA_HALF_W + 0.2) v.x = DIORAMA_HALF_W - 0.2;
      const cz = roadCenterZ(v.x) + v.laneOff;
      const czNext = roadCenterZ(v.x + 0.4 * v.dir) + v.laneOff;
      v.obj.position.set(v.x, ROAD_Y, cz);
      v.obj.rotation.y = Math.atan2(-(czNext - cz), 0.4 * v.dir);
      if (v.hGlow) v.hGlow.material.opacity = headOpacity;
    }

    // Qiansimen Bridge upper roadway traffic
    for (const v of bridgeVehicles) {
      v.z += dt * v.speed * v.dir;
      if (v.z > DIORAMA_HALF_D - 0.5) v.z = -17.8;
      if (v.z < -17.8) v.z = DIORAMA_HALF_D - 0.5;
      const y = bridgeDeckYAt(v.z) + 0.17;
      const yNext = bridgeDeckYAt(v.z + 0.4 * v.dir) + 0.17;
      v.obj.position.set(BRIDGE_X + v.laneOff, y, v.z);
      v.obj.rotation.y = v.dir > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      v.obj.rotation.z = Math.atan2(yNext - y, 0.4) * v.dir;
      if (v.hGlow) v.hGlow.material.opacity = headOpacity;
    }

    // Walkers animation
    for (const w of walkers) {
      const stride = Math.sin(elapsed * 6.5 + w.phase);
      w.legL.rotation.x = stride * 0.45;
      w.legR.rotation.x = -stride * 0.45;
      w.armL.rotation.x = -stride * 0.35;
      w.armR.rotation.x = stride * 0.35;

      if (w.kind === 'curveX') {
        w.x += dt * w.speed * w.dir;
        if (w.x > w.xMax) w.dir = -1;
        if (w.x < w.xMin) w.dir = 1;
        const z = w.zFn(w.x);
        const zNext = w.zFn(w.x + 0.3 * w.dir);
        w.p.position.set(w.x, w.y + Math.abs(stride) * 0.02, z);
        w.p.rotation.y = Math.atan2(0.3 * w.dir, zNext - z);
      } else if (w.kind === 'lineX') {
        w.x += dt * w.speed * w.dir;
        if (w.x > w.xMax) w.dir = -1;
        if (w.x < w.xMin) w.dir = 1;
        w.p.position.set(w.x, w.y + Math.abs(stride) * 0.015, w.z);
        w.p.rotation.y = w.dir > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      } else if (w.kind === 'circle') {
        w.angle += dt * w.speed;
        const nx = w.center.x + Math.cos(w.angle) * w.radius;
        const nz = w.center.z + Math.sin(w.angle) * w.radius;
        w.p.position.set(nx, w.center.y, nz);
        w.p.rotation.y = -w.angle + (w.speed > 0 ? Math.PI : 0);
      } else if (w.kind === 'stairs') {
        w.t += dt * w.speed * w.dir;
        if (w.t >= 0.99) w.dir = -1;
        if (w.t <= 0.01) w.dir = 1;
        const cur = sampleStairPath(w.t);
        const nxt = sampleStairPath(w.t + 0.02 * w.dir);
        w.p.position.copy(cur);
        w.p.rotation.y = Math.atan2(nxt.x - cur.x, nxt.z - cur.z);
      }
    }

    // Hotpot diners & commuters subtle living idle motion
    for (const f of idleFolks) {
      if (f.kind === 'dine') {
        f.armR.rotation.x = -0.75 + Math.sin(elapsed * 2.6 + f.phase) * 0.32;
        f.p.rotation.x = 0.06 + Math.sin(elapsed * 1.4 + f.phase) * 0.04;
      } else {
        f.armL.rotation.z = Math.sin(elapsed * 1.5 + f.phase) * 0.08;
      }
    }

    // Umbrellas smoothly pop open during Misty Rain mood!
    const targetUmb = Math.max(0.001, moodState.umbrellaFactor);
    for (const umb of umbrellaMeshes) {
      const cur = umb.scale.x;
      const nxt = cur + (targetUmb - cur) * Math.min(1, dt * 4.5);
      umb.scale.setScalar(nxt);
      umb.visible = nxt > 0.03;
    }

    // Circling white egrets
    for (const b of birds) {
      b.angle += dt * b.speed;
      const bx = 12.0 + Math.cos(b.angle) * b.radiusX;
      const bz = 6.2 + Math.sin(b.angle * 1.0) * b.radiusZ;
      const by = b.baseY + Math.sin(b.angle * 2.0) * 1.2;
      const tx = -Math.sin(b.angle) * b.radiusX;
      const tz = Math.cos(b.angle) * b.radiusZ;
      b.grp.position.set(bx, by, bz);
      b.grp.rotation.y = Math.atan2(tx, tz);
      const flap = Math.sin(elapsed * b.flapSpeed + b.angle) * 0.48;
      b.wingL.rotation.z = flap;
      b.wingR.rotation.z = -flap;
    }

    // Hotpot & noodle cart steam wisps
    for (const s of steamParticles) {
      s.life += dt * s.speed;
      if (s.life > 1.0) s.life -= 1.0;
      const l = s.life;
      s.sp.position.set(
        s.origin.x + s.driftX * l + Math.sin(elapsed * 1.8 + l * 6) * 0.08,
        s.origin.y + l * 1.55,
        s.origin.z + Math.cos(elapsed * 1.3 + l * 5) * 0.08
      );
      const sc = 0.25 + l * 0.95;
      s.sp.scale.setScalar(sc);
      s.mat.opacity = Math.sin(l * Math.PI) * (0.28 + moodState.nightFactor * 0.16);
    }

    // Drifting canyon mist sprites
    for (const m of mistSprites) {
      m.sp.position.x += dt * m.speed;
      if (m.sp.position.x > 33) m.sp.position.x = -33;
      m.sp.position.y = m.baseY + Math.sin(elapsed * 0.45 + m.phase) * 0.35;
      m.mat.color.copy(moodState.fogColor);
      m.mat.opacity = moodState.mistOpacity * m.weight;
    }

    // Falling drizzle rain streaks
    if (moodState.rainFactor > 0.02) {
      rainLines.visible = true;
      rainMat.opacity = moodState.rainFactor * 0.38;
      const arr = rainGeo.attributes.position.array;
      for (let i = 0; i < rainCount; i++) {
        const r = rainVelocities[i];
        r.y -= dt * r.speed;
        r.x -= dt * 2.2;
        if (r.y < 0.0) {
          r.y = 30 + (i % 7);
          r.x = ((i * 37) % 62) - 31;
        }
        const idx = i * 6;
        arr[idx] = r.x;
        arr[idx + 1] = r.y;
        arr[idx + 2] = r.z;
        arr[idx + 3] = r.x + 0.14;
        arr[idx + 4] = r.y + r.len;
        arr[idx + 5] = r.z;
      }
      rainGeo.attributes.position.needsUpdate = true;
    } else {
      rainLines.visible = false;
    }
  }

  return { group, emissiveMaterials, update };
}
