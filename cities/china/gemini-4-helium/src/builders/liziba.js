import * as THREE from 'three';
import { ROAD_Y, createRng } from '../core/terrain.js';
import { createFacadeTextures } from '../core/textures.js';

export function buildLizibaMonorail(textures) {
  const group = new THREE.Group();
  group.name = 'liziba-monorail';
  const rng = createRng(20202);

  const emissiveMaterials = [];

  // === 1. Iconic 1990s Chongqing Hillside Apartment Tower with REAL Hollow Tunnel ===
  // Spans X: -24.2 .. -16.2 (width 8.0), Z: -9.4 .. -4.45 (depth 4.95, center Z = -6.925)
  const bX = -20.2;
  const bW = 8.0;
  const bZ = -6.9;
  const bD = 5.0;
  const baseY = ROAD_Y; // 1.82
  const tunnelBotY = 6.35;
  const tunnelTopY = 9.45;
  const roofY = 16.8;

  const aptTex = createFacadeTextures({
    baseColor: '#d2c2ab',
    cols: 6,
    rows: 12,
    litRatio: 0.56,
    seed: 204,
    isOldApartment: true,
    warmPalette: ['#ffda94', '#ffc06b', '#fff0cf', '#ffe1a8'],
  });
  const aptMat = new THREE.MeshStandardMaterial({
    map: aptTex.map,
    emissiveMap: aptTex.emissiveMap,
    emissive: 0xffc668,
    emissiveIntensity: 0.72,
    roughness: 0.85,
  });
  emissiveMaterials.push({ mat: aptMat, base: 0.78, kind: 'window' });

  const terracottaMat = new THREE.MeshStandardMaterial({ color: 0xb9755a, roughness: 0.82 });
  const concreteMat = new THREE.MeshStandardMaterial({ color: 0x9b968d, roughness: 0.86 });
  const darkInnerMat = new THREE.MeshStandardMaterial({ color: 0x2a2a2f, roughness: 0.92 });
  const shopGlowMat = new THREE.MeshStandardMaterial({
    color: 0xffd28a,
    emissive: 0xff9e38,
    emissiveIntensity: 1.15,
    roughness: 0.4,
  });
  emissiveMaterials.push({ mat: shopGlowMat, base: 1.15, kind: 'sign' });

  // Lower commercial/residential block (Y: 1.82 .. 6.35)
  const lowerH = tunnelBotY - baseY;
  const lowerBox = new THREE.Mesh(new THREE.BoxGeometry(bW, lowerH, bD), aptMat);
  lowerBox.position.set(bX, baseY + lowerH * 0.5, bZ);
  lowerBox.castShadow = true;
  lowerBox.receiveShadow = true;
  group.add(lowerBox);

  // Ground-floor shopfront arcade glowing along Binjiang side!
  for (let i = 0; i < 4; i++) {
    const sx = bX - 2.9 + i * 1.94;
    const win = new THREE.Mesh(new THREE.BoxGeometry(1.45, 1.38, 0.16), shopGlowMat);
    win.position.set(sx, baseY + 0.85, bZ + bD * 0.5 + 0.04);
    group.add(win);
    const awning = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.16, 0.58), i % 2 === 0 ? terracottaMat : new THREE.MeshStandardMaterial({ color: 0x2b6e56, roughness: 0.72 }));
    awning.position.set(sx, baseY + 1.72, bZ + bD * 0.5 + 0.25);
    awning.rotation.x = 0.22;
    group.add(awning);
  }

  // Side walls framing the REAL PASS-THROUGH TUNNEL (front +Z and back -Z structural cores!)
  const midH = tunnelTopY - tunnelBotY;
  // Front (+Z) wall slice: depth 1.15, Back (-Z) wall slice: depth 1.25 -> leaves 2.60 HOLLOW OPENING along Z!
  // Use solid weathered cream concrete plaster so windows never stretch across narrow side faces!
  const pierStuccoMat = new THREE.MeshStandardMaterial({ color: 0xd0c0a8, roughness: 0.84 });
  const frontPier = new THREE.Mesh(new THREE.BoxGeometry(bW, midH, 1.18), pierStuccoMat);
  frontPier.position.set(bX, tunnelBotY + midH * 0.5, bZ + bD * 0.5 - 0.59);
  frontPier.castShadow = true;
  frontPier.receiveShadow = true;
  group.add(frontPier);

  const backPier = new THREE.Mesh(new THREE.BoxGeometry(bW, midH, 1.22), pierStuccoMat);
  backPier.position.set(bX, tunnelBotY + midH * 0.5, bZ - bD * 0.5 + 0.61);
  backPier.castShadow = true;
  backPier.receiveShadow = true;
  group.add(backPier);

  // Subtle recessed dark window slots across the front pier wall for architectural rhythm
  const slitMat = new THREE.MeshStandardMaterial({ color: 0x3b4048, roughness: 0.5 });
  for (let i = -3; i <= 3; i += 2) {
    const win = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.45, 0.08), slitMat);
    win.position.set(bX + i, tunnelBotY + midH * 0.5, bZ + bD * 0.5 + 0.02);
    group.add(win);
  }

  // Dark acoustic tunnel ceiling & side liners + warm interior strip lights!
  const ceilingSlab = new THREE.Mesh(new THREE.BoxGeometry(bW + 0.04, 0.2, 2.7), darkInnerMat);
  ceilingSlab.position.set(bX, tunnelTopY - 0.08, bZ);
  group.add(ceilingSlab);
  const stripMat = new THREE.MeshBasicMaterial({ color: 0xffe4ad });
  for (let i = -3; i <= 3; i += 2) {
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.06, 0.22), stripMat);
    lamp.position.set(bX + i, tunnelTopY - 0.21, bZ);
    group.add(lamp);
  }

  // Upper residential tower bridging seamlessly over the monorail tunnel (Y: 9.45 .. 16.8)!
  const upperH = roofY - tunnelTopY;
  const upperBox = new THREE.Mesh(new THREE.BoxGeometry(bW, upperH, bD), aptMat);
  upperBox.position.set(bX, tunnelTopY + upperH * 0.5, bZ);
  upperBox.castShadow = true;
  upperBox.receiveShadow = true;
  group.add(upperBox);

  // Terracotta architectural framing stripes above & below tunnel (unmistakable Liziba character!)
  const bandBot = new THREE.Mesh(new THREE.BoxGeometry(bW + 0.18, 0.34, bD + 0.16), terracottaMat);
  bandBot.position.set(bX, tunnelBotY - 0.12, bZ);
  group.add(bandBot);
  const bandTop = new THREE.Mesh(new THREE.BoxGeometry(bW + 0.18, 0.38, bD + 0.16), terracottaMat);
  bandTop.position.set(bX, tunnelTopY + 0.16, bZ);
  group.add(bandTop);
  const parapet = new THREE.Mesh(new THREE.BoxGeometry(bW + 0.26, 0.42, bD + 0.26), terracottaMat);
  parapet.position.set(bX, roofY + 0.16, bZ);
  group.add(parapet);

  // Iconic green/cream station sign mounted right over East (+X) tunnel mouth!
  const lizSignMat = new THREE.MeshStandardMaterial({
    map: textures.signs.liziba,
    emissiveMap: textures.signs.liziba,
    emissive: 0x62f0a8,
    emissiveIntensity: 0.95,
    roughness: 0.35,
  });
  emissiveMaterials.push({ mat: lizSignMat, base: 1.05, kind: 'sign' });
  const eastSign = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.96, 2.55), lizSignMat);
  eastSign.position.set(bX + bW * 0.5 + 0.14, tunnelTopY + 0.72, bZ);
  group.add(eastSign);
  const frontSign = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.95, 0.14), lizSignMat);
  frontSign.position.set(bX + 1.8, tunnelTopY + 0.76, bZ + bD * 0.5 + 0.62);
  group.add(frontSign);

  // Authentic exterior AC compressor boxes & tiny laundry hanging balconies!
  const acMat = new THREE.MeshStandardMaterial({ color: 0xe6e6e2, roughness: 0.7 });
  const clothColors = [0x4c88b8, 0xe86c5a, 0xf2e4c4, 0x6ca878, 0xdec25a];
  for (let row = 0; row < 4; row++) {
    const ry = tunnelTopY + 1.35 + row * 1.45;
    for (let col = 0; col < 3; col++) {
      const rx = bX - 2.6 + col * 2.55;
      // Balcony recess lip on front (+Z)
      const bal = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.12, 0.45), concreteMat);
      bal.position.set(rx, ry - 0.38, bZ + bD * 0.5 + 0.22);
      group.add(bal);
      const rail = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.34, 0.06), darkInnerMat);
      rail.position.set(rx, ry - 0.18, bZ + bD * 0.5 + 0.42);
      group.add(rail);
      // AC unit beside window
      if (rng() < 0.75) {
        const ac = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.32, 0.24), acMat);
        ac.position.set(rx + 0.92, ry - 0.1, bZ + bD * 0.5 + 0.12);
        group.add(ac);
      }
      // Tiny colorful laundry hanging from balcony!
      if (rng() < 0.6) {
        const clothMat = new THREE.MeshStandardMaterial({
          color: clothColors[Math.floor(rng() * clothColors.length)],
          roughness: 0.9,
          side: THREE.DoubleSide,
        });
        const cloth = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.42), clothMat);
        cloth.position.set(rx + (rng() - 0.5) * 0.55, ry + 0.02, bZ + bD * 0.5 + 0.39);
        group.add(cloth);
      }
    }
  }

  // Rooftop water tank, elevator bulkhead & antenna mast
  const bulkhead = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.5, 2.2), concreteMat);
  bulkhead.position.set(bX - 1.5, roofY + 0.95, bZ - 0.5);
  bulkhead.castShadow = true;
  group.add(bulkhead);
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 1.15, 10), new THREE.MeshStandardMaterial({ color: 0x3f6b88, roughness: 0.5 }));
  tank.position.set(bX + 1.8, roofY + 0.85, bZ - 0.8);
  group.add(tank);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.06, 3.2, 6), concreteMat);
  mast.position.set(bX - 1.5, roofY + 3.0, bZ - 0.5);
  group.add(mast);

  // === 2. Curved Elevated Straddle-Beam Monorail Viaduct ===
  const beamY = 6.95;
  const trackCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-29.9, beamY, -6.9),
    new THREE.Vector3(-24.6, beamY, -6.9),
    new THREE.Vector3(-15.8, beamY, -6.9),
    new THREE.Vector3(-12.2, beamY, -5.85),
    new THREE.Vector3(-9.1, beamY, -6.75),
    new THREE.Vector3(-6.15, beamY, -8.35),
  ]);

  // Build narrow concrete straddle beam ribbon along curve
  const beamSamples = 48;
  const beamMat = new THREE.MeshStandardMaterial({ color: 0xc2bcb2, roughness: 0.78 });
  for (let i = 0; i < beamSamples; i++) {
    const t0 = i / beamSamples;
    const t1 = (i + 1) / beamSamples;
    const p0 = trackCurve.getPoint(t0);
    const p1 = trackCurve.getPoint(t1);
    const mid = p0.clone().add(p1).multiplyScalar(0.5);
    const len = p0.distanceTo(p1);
    const dir = p1.clone().sub(p0).normalize();
    const seg = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.62, len + 0.05), beamMat);
    seg.position.copy(mid);
    seg.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir);
    seg.castShadow = true;
    seg.receiveShadow = true;
    group.add(seg);
  }

  // Slender T-shaped concrete viaduct piers flanking the hotpot terrace cleanly (no columns inside umbrellas!)
  for (const t of [0.1, 0.56, 0.88]) {
    const p = trackCurve.getPoint(t);
    const ph = p.y - ROAD_Y - 0.1;
    const pier = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.36, ph, 10), concreteMat);
    pier.position.set(p.x, ROAD_Y + ph * 0.5, p.z);
    pier.castShadow = true;
    pier.receiveShadow = true;
    group.add(pier);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.34, 1.05), concreteMat);
    cap.position.set(p.x, p.y - 0.35, p.z);
    group.add(cap);
  }

  // Cantilevered Glass-Canopied Side Viewing Platform just East of Liziba (supported from rear wall pier!)
  const platX = -12.6;
  const platZ = -4.95;
  const platformDeck = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.24, 1.3), concreteMat);
  platformDeck.position.set(platX, beamY + 0.22, platZ);
  platformDeck.rotation.y = 0.24;
  platformDeck.receiveShadow = true;
  platformDeck.castShadow = true;
  group.add(platformDeck);
  const platPillar = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.25, beamY - ROAD_Y + 0.2, 8), concreteMat);
  platPillar.position.set(platX - 1.55, (beamY + ROAD_Y) * 0.5, platZ - 0.35);
  platPillar.castShadow = true;
  group.add(platPillar);
  const canopyMat = new THREE.MeshPhysicalMaterial({
    color: 0x99d0ce,
    transparent: true,
    opacity: 0.55,
    roughness: 0.15,
    metalness: 0.1,
  });
  const canopy = new THREE.Mesh(new THREE.BoxGeometry(3.7, 0.08, 1.48), canopyMat);
  canopy.position.set(platX, beamY + 1.55, platZ);
  canopy.rotation.y = 0.24;
  group.add(canopy);
  for (const dx of [-1.45, 0, 1.45]) {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.25, 5), darkInnerMat);
    col.position.set(platX + dx * 0.96, beamY + 0.9, platZ + dx * 0.22);
    group.add(col);
  }

  // Rock Tunnel Portals at West Diorama Edge (-29.8) and East Cliff Flank (-6.15)
  const portalStoneMat = new THREE.MeshStandardMaterial({ map: textures.masonry, color: 0x7b7166, roughness: 0.9 });
  for (const [px, pz, rotY] of [[-29.65, -6.9, 0], [-6.15, -8.35, -0.45]]) {
    const pGrp = new THREE.Group();
    pGrp.position.set(px, beamY + 0.72, pz);
    pGrp.rotation.y = rotY;
    const arch = new THREE.Mesh(new THREE.BoxGeometry(0.8, 3.0, 2.8), portalStoneMat);
    arch.castShadow = true;
    pGrp.add(arch);
    const hole = new THREE.Mesh(new THREE.BoxGeometry(0.86, 2.2, 1.75), new THREE.MeshStandardMaterial({ color: 0x0b0c10 }));
    hole.position.y = -0.35;
    pGrp.add(hole);
    group.add(pGrp);
  }

  // === 3. Articulated 4-Car Line 2 Straddle-Beam Monorail Train ===
  const cars = [];
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf4f4f0, roughness: 0.28, metalness: 0.35 });
  const greenStripeMat = new THREE.MeshStandardMaterial({ color: 0x227c54, roughness: 0.32 });
  const yellowAccentMat = new THREE.MeshStandardMaterial({ color: 0xecb935, roughness: 0.35 });
  const winGlowMat = new THREE.MeshStandardMaterial({
    color: 0xffeba8,
    emissive: 0xffc864,
    emissiveIntensity: 1.45,
    roughness: 0.2,
  });
  emissiveMaterials.push({ mat: winGlowMat, base: 1.38, kind: 'lantern' });
  const headMat = new THREE.MeshBasicMaterial({ color: 0xfff4cf });
  const tailMat = new THREE.MeshBasicMaterial({ color: 0xff3b28 });

  const carLen = 1.92;
  const numCars = 4;
  for (let i = 0; i < numCars; i++) {
    const car = new THREE.Group();
    // Straddle skirt wrapping around guideway beam
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.44, carLen), greenStripeMat);
    skirt.position.y = 0.24;
    car.add(skirt);
    // Upper crisp cream cabin
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.72, carLen), bodyMat);
    body.position.y = 0.78;
    body.castShadow = true;
    car.add(body);
    // Classic Chongqing Line 2 green + golden stripe
    const band = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.14, carLen + 0.01), yellowAccentMat);
    band.position.y = 0.48;
    car.add(band);
    // Warm lit panoramic side windows
    const sideWin = new THREE.Mesh(new THREE.BoxGeometry(1.07, 0.32, carLen - 0.24), winGlowMat);
    sideWin.position.y = 0.84;
    car.add(sideWin);
    // Roof AC pods
    const pod = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.11, carLen * 0.62), bodyMat);
    pod.position.y = 1.18;
    car.add(pod);

    // Rounded nose headlights & taillights on front/rear cars
    if (i === 0) {
      const nose = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.66, 0.25), greenStripeMat);
      nose.position.set(0, 0.78, carLen * 0.5 + 0.08);
      car.add(nose);
      for (const lx of [-0.28, 0.28]) {
        const hl = new THREE.Mesh(new THREE.SphereGeometry(0.08, 6, 6), headMat);
        hl.position.set(lx, 0.62, carLen * 0.5 + 0.2);
        car.add(hl);
      }
    } else if (i === numCars - 1) {
      const rear = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.66, 0.25), greenStripeMat);
      rear.position.set(0, 0.78, -carLen * 0.5 - 0.08);
      car.add(rear);
      for (const lx of [-0.28, 0.28]) {
        const tl = new THREE.Mesh(new THREE.SphereGeometry(0.075, 6, 6), tailMat);
        tl.position.set(lx, 0.62, -carLen * 0.5 - 0.2);
        car.add(tl);
      }
    }
    group.add(car);
    cars.push(car);
  }

  // Smooth loop progress with realistic station pause RIGHT as train emerges from Liziba!
  let phase = 0.42; // Open hero view with the train emerging right out of the building!!
  const totalLen = trackCurve.getLength();
  const carArcStep = (carLen + 0.14) / totalLen;

  function placeCars(centerT) {
    for (let i = 0; i < numCars; i++) {
      // Car 0 leads at highest T
      let ct = centerT + (1.5 - i) * carArcStep;
      ct = Math.max(0.005, Math.min(0.995, ct));
      const p = trackCurve.getPointAt(ct);
      const tang = trackCurve.getTangentAt(ct);
      const car = cars[i];
      car.position.set(p.x, p.y + 0.08, p.z);
      car.lookAt(p.x + tang.x, p.y + 0.08 + tang.y, p.z + tang.z);
    }
  }
  placeCars(0.55);

  let dir = 1;
  let pauseTimer = 0;

  function update(dt) {
    if (pauseTimer > 0) {
      pauseTimer -= dt;
      return;
    }
    phase += dt * 0.14 * dir;
    if (phase >= 0.96) {
      phase = 0.96;
      dir = -1;
      pauseTimer = 0.65;
    } else if (phase <= 0.06) {
      phase = 0.06;
      dir = 1;
      pauseTimer = 0.65;
    }
    // Brief gentle station stop near emerging side (t ~ 0.66)
    placeCars(phase);
  }

  return {
    group,
    emissiveMaterials,
    update,
    platformStandPos: { x: platX, y: beamY + 0.34, z: platZ },
    getLeadCarPose: () => ({
      pos: cars[0].position.clone(),
      quat: cars[0].quaternion.clone(),
    }),
  };
}
