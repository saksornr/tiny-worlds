import * as THREE from 'three';

export function buildYangtzeRopeway(textures) {
  const group = new THREE.Group();
  group.name = 'yangtze-ropeway';

  const emissiveMaterials = [];

  const creamMat = new THREE.MeshStandardMaterial({ color: 0xddd4c3, roughness: 0.72 });
  const redMat = new THREE.MeshStandardMaterial({ color: 0xb82e20, roughness: 0.45, metalness: 0.25 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x5c646d, roughness: 0.42, metalness: 0.72 });
  const cableMat = new THREE.MeshStandardMaterial({ color: 0x26292e, roughness: 0.5, metalness: 0.65 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xaad4e6,
    transparent: true,
    opacity: 0.48,
    roughness: 0.12,
    metalness: 0.1,
  });
  const cabinLightMat = new THREE.MeshStandardMaterial({
    color: 0xffe4a0,
    emissive: 0xffb84d,
    emissiveIntensity: 1.5,
    roughness: 0.3,
  });
  emissiveMaterials.push({ mat: cabinLightMat, base: 1.5, kind: 'lantern' });

  // Clean collision-free diagonal span EAST of Qiansimen Bridge (X: 22.2..25.0)
  const northPos = new THREE.Vector3(22.2, 11.5, -5.8);
  const southPos = new THREE.Vector3(25.0, 4.1, 20.0);

  const northAnchor = new THREE.Vector3(22.2, 16.05, -4.45);
  const southAnchor = new THREE.Vector3(25.0, 12.65, 18.65);

  // === 1. North (Yuzhong) Retro Terminal Pavilion ===
  const northGrp = new THREE.Group();
  northGrp.position.copy(northPos);
  const nBody = new THREE.Mesh(new THREE.BoxGeometry(4.4, 3.6, 3.8), creamMat);
  nBody.position.y = 1.8;
  nBody.castShadow = true;
  nBody.receiveShadow = true;
  northGrp.add(nBody);
  const nTrim = new THREE.Mesh(new THREE.BoxGeometry(4.65, 0.55, 4.05), redMat);
  nTrim.position.y = 3.8;
  northGrp.add(nTrim);
  const nDeck = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.32, 1.8), steelMat);
  nDeck.position.set(0, 2.3, 2.3);
  nDeck.castShadow = true;
  northGrp.add(nDeck);
  // Roof signage: 长江索道
  const ropeSignMat = new THREE.MeshStandardMaterial({
    map: textures.signs.ropeway,
    emissiveMap: textures.signs.ropeway,
    emissive: 0xff8840,
    emissiveIntensity: 1.15,
    roughness: 0.35,
  });
  emissiveMaterials.push({ mat: ropeSignMat, base: 1.2, kind: 'sign' });
  const nSign = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1.08, 0.16), ropeSignMat);
  nSign.position.set(0, 5.15, 1.9);
  northGrp.add(nSign);
  // Subtle roof observation parapet & windows on North station
  const nWin = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.15, 0.18), glassMat);
  nWin.position.set(0, 2.35, 1.92);
  northGrp.add(nWin);
  // Spinning steel bullwheel!
  const bullwheelN = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.18, 16), steelMat);
  bullwheelN.position.set(0, 4.45, 1.15);
  northGrp.add(bullwheelN);
  group.add(northGrp);

  // === 2. South (Nan'an) Steel Lattice Pylon & Architectural Terminal ===
  const southGrp = new THREE.Group();
  southGrp.position.copy(southPos);
  const sBase = new THREE.Mesh(new THREE.BoxGeometry(4.1, 2.8, 3.5), creamMat);
  sBase.position.y = 1.4;
  sBase.castShadow = true;
  sBase.receiveShadow = true;
  southGrp.add(sBase);
  const sGlass = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1.15, 3.58), glassMat);
  sGlass.position.y = 1.65;
  southGrp.add(sGlass);
  const sRoof = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.36, 3.9), redMat);
  sRoof.position.y = 2.95;
  sRoof.castShadow = true;
  southGrp.add(sRoof);
  const sCap = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.45, 2.2), creamMat);
  sCap.position.y = 3.35;
  southGrp.add(sCap);

  // Tall X-braced steel lattice pylon rising from South terrace
  const pylonH = southAnchor.y - southPos.y + 0.35;
  for (const sx of [-1.05, 1.05]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.24, pylonH, 0.24), steelMat);
    leg.position.set(sx, pylonH * 0.5, -1.25);
    leg.rotation.z = sx * -0.06;
    leg.castShadow = true;
    southGrp.add(leg);
  }
  // Authentic X-brace cross members
  for (const by of [4.2, 6.2]) {
    for (const dir of [-1, 1]) {
      const brace = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.45, 0.1), steelMat);
      brace.position.set(0, by, -1.25);
      brace.rotation.z = dir * 0.72;
      southGrp.add(brace);
    }
  }
  const sCross1 = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.32, 0.36), redMat);
  sCross1.position.set(0, pylonH - 0.15, -1.25);
  southGrp.add(sCross1);
  const sCross2 = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.2, 0.28), steelMat);
  sCross2.position.set(0, pylonH * 0.58, -1.25);
  southGrp.add(sCross2);
  const bullwheelS = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.16, 16), steelMat);
  bullwheelS.position.set(0, pylonH + 0.1, -1.25);
  southGrp.add(bullwheelS);
  group.add(southGrp);

  // === 3. Dual Catenary Tension Cables ===
  function makeCatenary(xOffset) {
    const pA = northAnchor.clone().add(new THREE.Vector3(xOffset, 0, 0));
    const pB = southAnchor.clone().add(new THREE.Vector3(xOffset, 0, 0));
    const pts = [];
    const sag = 1.65;
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      const p = new THREE.Vector3().lerpVectors(pA, pB, t);
      p.y -= 4 * t * (1 - t) * sag;
      pts.push(p);
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 32, 0.045, 6, false), cableMat);
    group.add(tube);
    return curve;
  }

  const cableCurveL = makeCatenary(-0.68);
  const cableCurveR = makeCatenary(0.68);

  // === 4. Iconic Scarlet-and-Cream Yangtze Ropeway Gondola Cabin ===
  function makeCabin() {
    const hanger = new THREE.Group();
    // Overhead carriage wheel bogie
    const bogie = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.85), steelMat);
    bogie.position.y = 0;
    hanger.add(bogie);
    // Suspension arm
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.35, 0.16), steelMat);
    arm.position.y = -0.72;
    hanger.add(arm);

    const cab = new THREE.Group();
    cab.position.y = -1.78;
    // Retro cream roof cap
    const top = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.2, 1.85), creamMat);
    top.position.y = 0.52;
    top.castShadow = true;
    cab.add(top);
    // Signature scarlet lower body
    const bot = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.56, 1.82), redMat);
    bot.position.y = -0.26;
    bot.castShadow = true;
    cab.add(bot);
    // Glowing interior floor block visible through tinted windows
    const innerGlow = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.58, 1.48), cabinLightMat);
    innerGlow.position.y = 0.14;
    cab.add(innerGlow);
    // Glass surround
    const glass = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.56, 1.78), glassMat);
    glass.position.y = 0.18;
    cab.add(glass);
    // Soft golden halo sprite beneath cabin
    const spMat = new THREE.SpriteMaterial({
      map: textures.glowSprite,
      color: 0xffb35a,
      transparent: true,
      opacity: 0.34,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const halo = new THREE.Sprite(spMat);
    halo.scale.setScalar(2.6);
    halo.position.y = 0.08;
    cab.add(halo);

    hanger.add(cab);
    group.add(hanger);
    return { hanger, cab, haloMat: spMat };
  }

  const cabinL = makeCabin();
  const cabinR = makeCabin(); // Twin counter-balanced gondolas passing each other mid-river!

  let t = 0.44;
  let dir = 1;
  let pause = 0;

  function placeCabins(u, swayAngle) {
    const pL = cableCurveL.getPointAt(u);
    const tangL = cableCurveL.getTangentAt(u);
    cabinL.hanger.position.copy(pL);
    cabinL.hanger.rotation.y = Math.atan2(tangL.x, tangL.z);
    cabinL.cab.rotation.x = swayAngle;

    const uR = 1.0 - u;
    const pR = cableCurveR.getPointAt(uR);
    const tangR = cableCurveR.getTangentAt(uR);
    cabinR.hanger.position.copy(pR);
    cabinR.hanger.rotation.y = Math.atan2(tangR.x, tangR.z);
    cabinR.cab.rotation.x = -swayAngle * 0.85;
  }
  placeCabins(t, 0);

  function update(dt, elapsed) {
    bullwheelN.rotation.y += dt * 1.15 * dir;
    bullwheelS.rotation.y -= dt * 1.15 * dir;

    if (pause > 0) {
      pause -= dt;
      placeCabins(t, Math.sin(elapsed * 2.1) * 0.04);
      return;
    }

    // Smooth ease in/out velocity near stations
    const ease = 0.25 + 0.75 * Math.sin(Math.max(0.06, Math.min(0.94, t)) * Math.PI);
    t += dt * 0.095 * ease * dir;
    if (t >= 0.94) {
      t = 0.94;
      dir = -1;
      pause = 1.25;
    } else if (t <= 0.06) {
      t = 0.06;
      dir = 1;
      pause = 1.25;
    }
    const sway = Math.sin(elapsed * 1.7) * 0.032 + dir * (1 - ease) * 0.04;
    placeCabins(t, sway);
  }

  return {
    group,
    emissiveMaterials,
    update,
    northStationStandPos: new THREE.Vector3(22.2, 13.85, -3.55),
    getCabinPose: () => {
      const worldPos = new THREE.Vector3();
      cabinL.cab.getWorldPosition(worldPos);
      return {
        pos: worldPos,
        dir: new THREE.Vector3().subVectors(northAnchor, southAnchor).normalize(),
      };
    },
  };
}
