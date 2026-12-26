import * as THREE from 'three';
import { PLATEAU_Y, ROAD_Y, PROMENADE_Y, createRng, riverNorthZ } from '../core/terrain.js';
import { createFacadeTextures } from '../core/textures.js';

export function buildCityAndLandmarks(textures) {
  const group = new THREE.Group();
  group.name = 'chongqing-skyline-and-old-town';
  const rng = createRng(400021);
  const emissiveMaterials = [];

  const stoneMat = new THREE.MeshStandardMaterial({
    map: textures.masonry,
    color: 0xb4ab9e,
    roughness: 0.85,
  });
  const concreteMat = new THREE.MeshStandardMaterial({ color: 0xa6a29a, roughness: 0.8 });
  const darkSlateMat = new THREE.MeshStandardMaterial({ color: 0x2f3640, roughness: 0.65, metalness: 0.25 });
  const creamMat = new THREE.MeshStandardMaterial({ color: 0xdfd4bf, roughness: 0.72 });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xe3b458,
    emissive: 0x8f5915,
    emissiveIntensity: 0.35,
    roughness: 0.32,
    metalness: 0.7,
  });
  emissiveMaterials.push({ mat: goldMat, base: 0.55, kind: 'sign' });

  const ledWarmMat = new THREE.MeshStandardMaterial({
    color: 0xffe29c,
    emissive: 0xffa83c,
    emissiveIntensity: 1.4,
    roughness: 0.2,
  });
  emissiveMaterials.push({ mat: ledWarmMat, base: 1.45, kind: 'lantern' });

  const ledCyanMat = new THREE.MeshStandardMaterial({
    color: 0xa6ecff,
    emissive: 0x3ec4ff,
    emissiveIntensity: 1.25,
    roughness: 0.2,
  });
  emissiveMaterials.push({ mat: ledCyanMat, base: 1.3, kind: 'lantern' });

  // === 1. Jiefangbei Liberation Monument (解放碑) & Circular Plaza ===
  const jfbX = -0.5;
  const jfbZ = -14.2;
  const jfb = new THREE.Group();
  jfb.position.set(jfbX, PLATEAU_Y, jfbZ);

  // Subtle decorative circular plaza apron inlaid on plateau
  const plazaRing = new THREE.Mesh(new THREE.CylinderGeometry(4.3, 4.5, 0.14, 24), stoneMat);
  plazaRing.position.y = 0.08;
  plazaRing.receiveShadow = true;
  jfb.add(plazaRing);
  const innerDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(2.6, 2.7, 0.18, 24),
    new THREE.MeshStandardMaterial({ color: 0x9b4b38, roughness: 0.75 })
  );
  innerDisc.position.y = 0.1;
  innerDisc.receiveShadow = true;
  jfb.add(innerDisc);

  // Stepped octagonal pedestal
  const p1 = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.85, 0.72, 8), stoneMat);
  p1.position.y = 0.48;
  p1.castShadow = true;
  jfb.add(p1);
  const p2 = new THREE.Mesh(new THREE.CylinderGeometry(1.22, 1.35, 1.15, 8), creamMat);
  p2.position.y = 1.4;
  p2.castShadow = true;
  jfb.add(p2);

  // Slender Art-Deco shaft
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.96, 5.2, 8), creamMat);
  shaft.position.y = 4.55;
  shaft.castShadow = true;
  shaft.receiveShadow = true;
  jfb.add(shaft);
  // Subtle relief ribs around monument
  for (const ry of [3.2, 4.8, 6.2]) {
    const rib = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.88, 0.18, 8), goldMat);
    rib.position.y = ry;
    jfb.add(rib);
  }
  // Clock housing crown
  const clkBox = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.78, 1.35, 8), creamMat);
  clkBox.position.y = 7.72;
  clkBox.castShadow = true;
  jfb.add(clkBox);
  const clkMat = new THREE.MeshStandardMaterial({
    map: textures.clockFace,
    emissiveMap: textures.clockFace,
    emissive: 0xffd790,
    emissiveIntensity: 1.35,
    roughness: 0.3,
  });
  emissiveMaterials.push({ mat: clkMat, base: 1.38, kind: 'lantern' });
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const face = new THREE.Mesh(new THREE.CircleGeometry(0.42, 16), clkMat);
    face.position.set(Math.sin(a) * 0.82, 7.76, Math.cos(a) * 0.82);
    face.rotation.y = a;
    jfb.add(face);
  }
  // Stepped cupola & spire finial
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.98, 1.05, 8), stoneMat);
  cap.position.y = 8.9;
  jfb.add(cap);
  const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.08, 1.65, 8), goldMat);
  spire.position.y = 10.1;
  jfb.add(spire);
  const starTip = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), ledWarmMat);
  starTip.position.y = 10.95;
  jfb.add(starTip);
  group.add(jfb);

  // === 2. Raffles City-Inspired Curved Twin Sail Towers + Glowing Skybridge ===
  // Positioned gracefully at back-right (East Yuzhong tip) without dwarfing Qiansimen pylon!
  const sailGroup = new THREE.Group();
  sailGroup.position.set(22.2, PLATEAU_Y, -17.2);

  const sailTex = createFacadeTextures({
    baseColor: '#4c677c',
    mullion: '#2b3e4f',
    cols: 8,
    rows: 18,
    litRatio: 0.62,
    seed: 912,
    warmPalette: ['#d8f1ff', '#ffe2ab', '#b8e4ff', '#fff4d8'],
  });
  const sailMat = new THREE.MeshStandardMaterial({
    map: sailTex.map,
    emissiveMap: sailTex.emissiveMap,
    emissive: 0xaadfff,
    emissiveIntensity: 0.88,
    roughness: 0.24,
    metalness: 0.55,
  });
  emissiveMaterials.push({ mat: sailMat, base: 0.96, kind: 'window' });

  function buildSailTower(xOff, zOff, h, leanX) {
    const geo = new THREE.BoxGeometry(2.8, h, 3.6, 4, 14, 4);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const t = Math.max(0, Math.min(1, (y + h * 0.5) / h)); // Clamped 0..1 prevents NaN in Math.pow!
      // Gentle billowing sail curve leaning gracefully toward river tip
      const curveX = Math.sin(t * Math.PI * 0.92) * leanX + t * leanX * 0.4;
      const taperZ = 1 - Math.pow(t, 2.2) * 0.16;
      const taperX = 1 - Math.pow(t, 2.6) * 0.14;
      pos.setXYZ(i, x * taperX + curveX, y, pos.getZ(i) * taperZ);
    }
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, sailMat);
    mesh.position.set(xOff, h * 0.5, zOff);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  }

  // Twin curved sails flanking skybridge
  sailGroup.add(buildSailTower(-2.6, -0.5, 14.8, 0.72));
  sailGroup.add(buildSailTower(2.6, 0.2, 13.6, 0.68));
  sailGroup.add(buildSailTower(0.0, -3.2, 15.6, 0.52)); // Rear taller anchor sail

  // Iconic horizontal curved Glass Skybridge ("The Crystal") spanning across the shoulders!
  const crystal = new THREE.Mesh(new THREE.BoxGeometry(8.8, 1.15, 1.65), sailMat);
  crystal.position.set(0.55, 11.4, -0.05);
  crystal.rotation.y = -0.14;
  crystal.castShadow = true;
  sailGroup.add(crystal);
  const crystalGlow = new THREE.Mesh(new THREE.BoxGeometry(8.92, 0.16, 1.72), ledCyanMat);
  crystalGlow.position.set(0.55, 10.8, -0.05);
  crystalGlow.rotation.y = -0.14;
  sailGroup.add(crystalGlow);
  const crystalTop = crystalGlow.clone();
  crystalTop.position.y = 11.98;
  sailGroup.add(crystalTop);

  // Podium base
  const sailPod = new THREE.Mesh(new THREE.BoxGeometry(9.2, 1.8, 8.2), darkSlateMat);
  sailPod.position.set(0, 0.9, -1.2);
  sailPod.receiveShadow = true;
  sailGroup.add(sailPod);
  group.add(sailGroup);

  // === 3. Stepped Chongqing Modern Commercial Towers (Backdrop Skyline) ===
  const towerSpecs = [
    { x: -25.2, z: -18.5, w: 5.4, d: 5.0, h: 14.6, base: '#344052', mullion: '#1d2633', led: ledWarmMat, seed: 31, helipad: true },
    { x: -18.2, z: -19.2, w: 4.8, d: 4.8, h: 16.5, base: '#4a4542', mullion: '#2a2623', led: ledWarmMat, seed: 47, helipad: false },
    { x: -11.4, z: -19.8, w: 5.2, d: 4.6, h: 12.2, base: '#5f686d', mullion: '#2f373c', led: ledCyanMat, seed: 63, helipad: false },
    { x: -4.2, z: -20.8, w: 4.8, d: 4.4, h: 13.8, base: '#363d4a', mullion: '#1c212a', led: ledWarmMat, seed: 79, helipad: false },
    { x: 4.4, z: -20.0, w: 5.6, d: 4.8, h: 15.8, base: '#484f5c', mullion: '#252a33', led: ledCyanMat, seed: 95, helipad: true },
    { x: 10.6, z: -19.0, w: 4.6, d: 4.4, h: 11.4, base: '#786c5e', mullion: '#473e34', led: ledWarmMat, seed: 111, helipad: false },
    // Mid-height flanking urban blocks framing Jiefangbei plaza
    { x: -10.5, z: -14.2, w: 4.4, d: 3.8, h: 7.4, base: '#8c7e6f', mullion: '#544a40', led: ledWarmMat, seed: 129, helipad: false },
    { x: 7.8, z: -13.6, w: 4.2, d: 3.8, h: 8.2, base: '#56606b', mullion: '#2d333a', led: ledWarmMat, seed: 145, helipad: false },
  ];

  for (const t of towerSpecs) {
    const tGroup = new THREE.Group();
    tGroup.position.set(t.x, PLATEAU_Y, t.z);

    const fTex = createFacadeTextures({
      baseColor: t.base,
      mullion: t.mullion,
      cols: 7,
      rows: Math.max(8, Math.round(t.h * 1.1)),
      litRatio: 0.48 + rng() * 0.22,
      seed: t.seed,
    });
    const tMat = new THREE.MeshStandardMaterial({
      map: fTex.map,
      emissiveMap: fTex.emissiveMap,
      emissive: 0xffd088,
      emissiveIntensity: 0.72,
      roughness: 0.34,
      metalness: 0.38,
    });
    emissiveMaterials.push({ mat: tMat, base: 0.85, kind: 'window' });

    // Lower podium
    const pod = new THREE.Mesh(new THREE.BoxGeometry(t.w + 0.7, 1.55, t.d + 0.6), darkSlateMat);
    pod.position.y = 0.78;
    pod.castShadow = true;
    pod.receiveShadow = true;
    tGroup.add(pod);

    // Main shaft
    const mainH = t.h * 0.74;
    const shaftM = new THREE.Mesh(new THREE.BoxGeometry(t.w, mainH, t.d), tMat);
    shaftM.position.y = 1.55 + mainH * 0.5;
    shaftM.castShadow = true;
    shaftM.receiveShadow = true;
    tGroup.add(shaftM);

    // Stepped setback crown
    const topH = t.h - mainH - 1.55;
    const crown = new THREE.Mesh(new THREE.BoxGeometry(t.w * 0.78, topH, t.d * 0.78), tMat);
    crown.position.y = 1.55 + mainH + topH * 0.5;
    crown.castShadow = true;
    tGroup.add(crown);

    // Subtle rooftop architectural LED crown rim
    const rim = new THREE.Mesh(new THREE.BoxGeometry(t.w * 0.82, 0.16, t.d * 0.82), t.led);
    rim.position.y = t.h + 0.08;
    tGroup.add(rim);

    // Mechanical penthouse & tiny spire or helipad circle!
    const roofY = t.h;
    if (t.helipad) {
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.12, 16), new THREE.MeshStandardMaterial({ color: 0x3b4047, roughness: 0.7 }));
      pad.position.y = roofY + 0.18;
      tGroup.add(pad);
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.75, 0.92, 16), ledWarmMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = roofY + 0.26;
      tGroup.add(ring);
    } else {
      const mech = new THREE.Mesh(new THREE.BoxGeometry(t.w * 0.36, 0.9, t.d * 0.36), concreteMat);
      mech.position.y = roofY + 0.45;
      tGroup.add(mech);
      const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.05, 2.2, 5), concreteMat);
      ant.position.set(0.3, roofY + 1.5, 0.2);
      tGroup.add(ant);
    }

    group.add(tGroup);
  }

  // === 4. Old-Town Chongqing Tiled Shophouses Framing Hillside ===
  const tileMat = new THREE.MeshStandardMaterial({ map: textures.roofTiles, color: 0x3c4149, roughness: 0.7 });
  const shophouseWalls = [0xc9b89c, 0xbfa88d, 0xa89b8d, 0xd4c3ab];
  const shopDefs = [
    [-26.2, -11.8, 3.6, 3.2, 3.6],
    [-21.5, -12.6, 4.1, 3.2, 4.2],
    [-16.4, -12.8, 3.8, 3.0, 3.8],
    [11.4, -12.8, 3.2, 2.8, 3.5],
    [18.2, -10.8, 3.2, 2.6, 3.2],
  ];
  for (const [sx, sz, sw, sh, sd] of shopDefs) {
    const sg = new THREE.Group();
    sg.position.set(sx, PLATEAU_Y, sz);
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(sw, sh, sd),
      new THREE.MeshStandardMaterial({ color: shophouseWalls[Math.floor(rng() * shophouseWalls.length)], roughness: 0.88 })
    );
    body.position.y = sh * 0.5;
    body.castShadow = true;
    body.receiveShadow = true;
    sg.add(body);
    const rf = new THREE.Mesh(new THREE.ConeGeometry(Math.max(sw, sd) * 0.76, 1.3, 4), tileMat);
    rf.rotation.y = Math.PI * 0.25;
    rf.position.y = sh + 0.6;
    rf.castShadow = true;
    sg.add(rf);
    const win = new THREE.Mesh(new THREE.BoxGeometry(sw * 0.7, 0.55, sd + 0.08), ledWarmMat);
    win.position.y = sh * 0.55;
    sg.add(win);
    group.add(sg);
  }

  // === 5. Shancheng Alleyway Zig-Zag Stone Staircase (山城步道) ===
  // Hugs the cliff cleanly BEHIND Hotpot Terrace down beside Hongyadong's west flank — zero collisions!
  const stairWaypoints = [
    new THREE.Vector3(-7.4, PLATEAU_Y + 0.04, -10.8),
    new THREE.Vector3(-12.2, 8.25, -10.0),
    new THREE.Vector3(-7.6, 5.15, -8.8),
    new THREE.Vector3(-10.1, ROAD_Y + 0.16, -6.2),
  ];

  const stairLanternMat = new THREE.MeshStandardMaterial({
    color: 0xe63822,
    emissive: 0xff4c1e,
    emissiveIntensity: 1.55,
    roughness: 0.4,
  });
  emissiveMaterials.push({ mat: stairLanternMat, base: 1.55, kind: 'lantern' });

  for (let s = 0; s < stairWaypoints.length - 1; s++) {
    const a = stairWaypoints[s];
    const b = stairWaypoints[s + 1];
    const steps = 10;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const dz = b.z - a.z;
    const yaw = Math.atan2(dx, dz);
    for (let i = 0; i < steps; i++) {
      const t = (i + 0.5) / steps;
      const sx = a.x + dx * t;
      const sy = a.y + dy * t;
      const sz = a.z + dz * t;
      const tread = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.42, 0.52), stoneMat);
      tread.position.set(sx, sy - 0.16, sz);
      tread.rotation.y = yaw;
      tread.castShadow = true;
      tread.receiveShadow = true;
      group.add(tread);
    }
    // Stone landing slab + tiny glowing red lantern post at each switchback!
    const landing = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.45, 1.55), stoneMat);
    landing.position.set(b.x, b.y - 0.2, b.z);
    landing.receiveShadow = true;
    landing.castShadow = true;
    group.add(landing);

    if (s < stairWaypoints.length - 1) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 1.45, 6), darkSlateMat);
      pole.position.set(b.x + 0.62, b.y + 0.72, b.z + 0.52);
      group.add(pole);
      const lnt = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), stairLanternMat);
      lnt.position.set(b.x + 0.62, b.y + 1.48, b.z + 0.52);
      group.add(lnt);
    }
  }

  // === 6. Nan'an South Bank Yikeshu Viewing Pavilion (一棵树观景亭) ===
  const pavGroup = new THREE.Group();
  pavGroup.name = 'yikeshu-pavilion';
  pavGroup.position.set(-21.0, 4.55, 20.8);

  const pavRed = new THREE.MeshStandardMaterial({ color: 0xa6281c, roughness: 0.48 });
  const pavGoldRoof = new THREE.MeshStandardMaterial({
    color: 0xd9a13b,
    emissive: 0x7a480a,
    emissiveIntensity: 0.35,
    roughness: 0.38,
    metalness: 0.45,
  });
  emissiveMaterials.push({ mat: pavGoldRoof, base: 0.42, kind: 'sign' });

  // Stone base floor
  const pFloor = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.8, 0.32, 8), stoneMat);
  pFloor.position.y = 0.16;
  pFloor.receiveShadow = true;
  pavGroup.add(pFloor);

  // 8 vermilion columns
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.1, 2.3, 8), pavRed);
    col.position.set(Math.cos(a) * 1.95, 1.42, Math.sin(a) * 1.95);
    col.castShadow = true;
    pavGroup.add(col);
  }
  // Curved octagonal double roof
  const r1 = new THREE.Mesh(new THREE.ConeGeometry(3.3, 1.35, 8, 2), pavGoldRoof);
  r1.position.y = 3.1;
  r1.castShadow = true;
  pavGroup.add(r1);
  const rMid = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 0.65, 8), pavRed);
  rMid.position.y = 3.9;
  pavGroup.add(rMid);
  const r2 = new THREE.Mesh(new THREE.ConeGeometry(1.9, 1.05, 8), pavGoldRoof);
  r2.position.y = 4.65;
  r2.castShadow = true;
  pavGroup.add(r2);
  const pBulb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), ledWarmMat);
  pBulb.position.y = 2.48;
  pavGroup.add(pBulb);
  // Stone tea / mahjong table inside pavilion
  const mTable = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.62, 0.95), stoneMat);
  mTable.position.y = 0.6;
  pavGroup.add(mTable);
  group.add(pavGroup);

  return {
    group,
    emissiveMaterials,
    stairWaypoints,
    pavilionPos: new THREE.Vector3(-21.0, 4.86, 20.8),
    jiefangbeiPos: new THREE.Vector3(jfbX, PLATEAU_Y + 0.16, jfbZ),
  };
}
