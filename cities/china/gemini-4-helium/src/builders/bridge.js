import * as THREE from 'three';
import { BRIDGE_X, BRIDGE_DECK_Y, BRIDGE_RAIL_Y, BED_Y, DIORAMA_HALF_D } from '../core/terrain.js';

// Subtle graceful arch camber along bridge span
export function bridgeDeckYAt(z) {
  const t = Math.max(0, Math.min(1, (z + 8) / 30));
  return BRIDGE_DECK_Y + Math.sin(t * Math.PI) * 0.42;
}

export function buildQiansimenBridge(textures) {
  const group = new THREE.Group();
  group.name = 'qiansimen-bridge';

  const emissiveMaterials = [];
  const pylonZ = 6.2; // Seated cleanly inside Jialing River north channel
  const zStart = -18.5;
  const zEnd = DIORAMA_HALF_D - 0.15;
  const spanLen = zEnd - zStart;
  const deckW = 4.65;

  // Signature Qiansimen Vermilion-Crimson painted steel!
  const crimsonMat = new THREE.MeshStandardMaterial({
    color: 0xc23120,
    roughness: 0.42,
    metalness: 0.38,
  });
  const crimsonDarkMat = new THREE.MeshStandardMaterial({
    color: 0x8d2116,
    roughness: 0.5,
    metalness: 0.35,
  });
  const concreteMat = new THREE.MeshStandardMaterial({
    map: textures.masonry,
    color: 0xb6b0a5,
    roughness: 0.85,
  });
  const asphaltMat = new THREE.MeshStandardMaterial({
    map: textures.road,
    roughness: 0.68,
    metalness: 0.08,
  });
  const cableMat = new THREE.MeshStandardMaterial({
    color: 0xe6e6e4,
    roughness: 0.35,
    metalness: 0.62,
  });
  const pylonGlowMat = new THREE.MeshStandardMaterial({
    color: 0xffd2a8,
    emissive: 0xff5a28,
    emissiveIntensity: 0.9,
    roughness: 0.35,
  });
  emissiveMaterials.push({ mat: pylonGlowMat, base: 1.0, kind: 'sign' });

  // === 1. Massive Streamlined Water Pier with Cutwater ===
  const pierGroup = new THREE.Group();
  pierGroup.position.set(BRIDGE_X, 0, pylonZ);
  const pierBase = new THREE.Mesh(new THREE.BoxGeometry(7.2, 2.8, 3.2), concreteMat);
  pierBase.position.y = BED_Y * 0.5 + 0.1;
  pierBase.receiveShadow = true;
  pierBase.castShadow = true;
  pierGroup.add(pierBase);
  // Pointed cutwater prows upstream/downstream
  for (const sx of [-1, 1]) {
    const prow = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 1.6, 2.6, 4), concreteMat);
    prow.rotation.y = Math.PI * 0.25;
    prow.position.set(sx * 3.8, -0.5, 0);
    pierGroup.add(prow);
  }
  const pierCap = new THREE.Mesh(new THREE.BoxGeometry(6.6, 1.15, 2.7), concreteMat);
  pierCap.position.y = 1.0;
  pierCap.castShadow = true;
  pierGroup.add(pierCap);
  group.add(pierGroup);

  // Secondary Concrete Support Piers on North cliff & South Bank abutment
  for (const pz of [-11.5, -1.5, 21.8]) {
    const topY = bridgeDeckYAt(pz) - 1.95;
    const baseY = pz < 0 ? 1.8 : 0.4;
    const h = topY - baseY;
    const legGeo = new THREE.BoxGeometry(0.85, h, 1.05);
    for (const sx of [-1.7, 1.7]) {
      const leg = new THREE.Mesh(legGeo, concreteMat);
      leg.position.set(BRIDGE_X + sx, baseY + h * 0.5, pz);
      leg.castShadow = true;
      leg.receiveShadow = true;
      group.add(leg);
    }
    const cross = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.55, 1.25), concreteMat);
    cross.position.set(BRIDGE_X, topY - 0.1, pz);
    group.add(cross);
  }

  // === 2. Double-Deck Warren Truss Steel Box Girder ===
  const segs = 28;
  for (let i = 0; i < segs; i++) {
    const z0 = zStart + (i / segs) * spanLen;
    const z1 = zStart + ((i + 1) / segs) * spanLen;
    const zm = (z0 + z1) * 0.5;
    const y0 = bridgeDeckYAt(z0);
    const y1 = bridgeDeckYAt(z1);
    const ym = (y0 + y1) * 0.5;
    const dz = z1 - z0;
    const slopeAngle = -Math.atan2(y1 - y0, dz);

    const seg = new THREE.Group();
    seg.position.set(BRIDGE_X, ym, zm);
    seg.rotation.x = slopeAngle;

    // Upper asphalt roadway deck (rotated so road stripes run along Z!)
    const upper = new THREE.Mesh(new THREE.BoxGeometry(deckW, 0.34, dz + 0.06), asphaltMat.clone());
    // Rotate UVs by creating simple thin slab with road material oriented along Z
    upper.material.map = textures.road.clone();
    upper.material.map.needsUpdate = true;
    upper.material.map.center.set(0.5, 0.5);
    upper.material.map.rotation = Math.PI * 0.5;
    upper.receiveShadow = true;
    upper.castShadow = true;
    seg.add(upper);

    // Vermilion deck fascia edge beams
    for (const sx of [-1, 1]) {
      const fascia = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.48, dz + 0.08), crimsonMat);
      fascia.position.set(sx * (deckW * 0.5), 0.04, 0);
      seg.add(fascia);
      // Guardrail bar
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.28, dz + 0.06), crimsonDarkMat);
      rail.position.set(sx * (deckW * 0.5 - 0.04), 0.4, 0);
      seg.add(rail);
    }

    // Lower Metro Rail Deck (Line 6) suspended 1.8m beneath upper deck
    const lower = new THREE.Mesh(new THREE.BoxGeometry(deckW - 0.4, 0.28, dz + 0.08), crimsonDarkMat);
    lower.position.y = -1.85;
    lower.receiveShadow = true;
    lower.castShadow = true;
    seg.add(lower);

    // Dual steel rail tracks inside truss
    const trackMat = new THREE.MeshStandardMaterial({ color: 0xc2c8ce, roughness: 0.3, metalness: 0.85 });
    for (const tx of [-0.65, 0.65]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, dz + 0.06), trackMat);
      rail.position.set(tx, -1.68, 0);
      seg.add(rail);
    }

    // Diagonal Warren truss steel struts along both sides
    for (const sx of [-1, 1]) {
      const diag = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.25, 0.16), crimsonMat);
      diag.position.set(sx * (deckW * 0.47), -0.92, 0);
      diag.rotation.x = i % 2 === 0 ? 0.62 : -0.62;
      diag.castShadow = true;
      seg.add(diag);
      const vert = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.9, 0.14), crimsonDarkMat);
      vert.position.set(sx * (deckW * 0.47), -0.92, -dz * 0.48);
      seg.add(vert);
    }

    // Sleek bridge streetlamps every 4th segment
    if (i % 4 === 2 && zm > -14 && zm < 21) {
      for (const sx of [-1, 1]) {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 1.55, 6), crimsonDarkMat);
        pole.position.set(sx * (deckW * 0.5 - 0.08), 0.9, 0);
        seg.add(pole);
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 6), pylonGlowMat);
        bulb.position.set(sx * (deckW * 0.5 - 0.34), 1.66, 0);
        seg.add(bulb);
      }
    }

    group.add(seg);
  }

  // === 3. Iconic Vermilion Shuttle-Shaped (梭形) Single Pylon ===
  const pylonBaseY = 1.3;
  const pylonTopY = 30.8;
  const pylonLegs = [];

  for (const sx of [-1, 1]) {
    const legCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(BRIDGE_X + sx * 2.55, pylonBaseY, pylonZ),
      new THREE.Vector3(BRIDGE_X + sx * 3.05, 9.2, pylonZ),
      new THREE.Vector3(BRIDGE_X + sx * 2.75, 16.0, pylonZ),
      new THREE.Vector3(BRIDGE_X + sx * 1.48, 24.4, pylonZ),
      new THREE.Vector3(BRIDGE_X + sx * 0.42, pylonTopY - 1.2, pylonZ),
      new THREE.Vector3(BRIDGE_X + sx * 0.16, pylonTopY, pylonZ),
    ]);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(legCurve, 36, 0.52, 8, false), crimsonMat);
    tube.castShadow = true;
    tube.receiveShadow = true;
    group.add(tube);
    pylonLegs.push(legCurve);

    // Subtle crisp vertical LED accent strip racing up the inner pylon edge at night!
    const ledStrip = new THREE.Mesh(new THREE.TubeGeometry(legCurve, 28, 0.085, 6, false), pylonGlowMat);
    ledStrip.position.z = 0.46;
    group.add(ledStrip);
    const ledBack = ledStrip.clone();
    ledBack.position.z = -0.46;
    group.add(ledBack);
  }

  // Horizontal structural crossbeams binding the shuttle pylon (high clear of roadway traffic!)
  const crossHeights = [
    { y: 8.8, w: 6.0, h: 0.72 },
    { y: 14.55, w: 5.5, h: 0.62 },
    { y: 21.8, w: 3.9, h: 0.56 },
    { y: 26.8, w: 2.0, h: 0.5 },
    { y: 30.2, w: 1.0, h: 1.15 },
  ];
  for (const ch of crossHeights) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(ch.w, ch.h, 0.92), crimsonDarkMat);
    beam.position.set(BRIDGE_X, ch.y, pylonZ);
    beam.castShadow = true;
    group.add(beam);
  }

  // Glowing aviation warning beacon at tip of shuttle pylon!
  const beaconMat = new THREE.MeshBasicMaterial({ color: 0xff3b28 });
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), beaconMat);
  beacon.position.set(BRIDGE_X, pylonTopY + 0.45, pylonZ);
  group.add(beacon);

  // === 4. Semi-Fan Stay Cables Anchored on Upper Shuttle ===
  const cablePairs = 9;
  for (let i = 0; i < cablePairs; i++) {
    const t = i / (cablePairs - 1);
    const anchorY = 19.2 + t * 9.6;
    // Slight inward taper matching leg curve
    const anchorXOff = 2.4 - t * 1.68;

    const zOffsets = [-12.5 - t * 1.5, 11.2 + t * 1.5]; // North & South symmetric cable fans
    for (const dir of [-1, 1]) {
      const zTarget = pylonZ + dir * (3.2 + t * 12.8);
      if (zTarget < zStart + 0.5 || zTarget > zEnd - 0.5) continue;
      const yTarget = bridgeDeckYAt(zTarget) + 0.12;

      for (const sx of [-1, 1]) {
        const start = new THREE.Vector3(BRIDGE_X + sx * anchorXOff, anchorY, pylonZ);
        const end = new THREE.Vector3(BRIDGE_X + sx * (deckW * 0.47), yTarget, zTarget);
        const dist = start.distanceTo(end);
        const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, dist, 5), cableMat);
        cable.position.copy(start).add(end).multiplyScalar(0.5);
        cable.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), end.clone().sub(start).normalize());
        group.add(cable);
      }
    }
    void zOffsets;
  }

  // === 5. Animated Line 6 Metro Train on Lower Deck ===
  const metroTrain = new THREE.Group();
  const carCount = 4;
  const carLen = 2.25;
  const carGap = 0.12;
  const metroBodyMat = new THREE.MeshStandardMaterial({ color: 0xe6e8eb, roughness: 0.32, metalness: 0.45 });
  const metroPinkMat = new THREE.MeshStandardMaterial({ color: 0xe8487a, roughness: 0.36 });
  const metroWinMat = new THREE.MeshStandardMaterial({
    color: 0xffdf9a,
    emissive: 0xffc668,
    emissiveIntensity: 1.4,
    roughness: 0.25,
  });
  emissiveMaterials.push({ mat: metroWinMat, base: 1.35, kind: 'lantern' });

  for (let i = 0; i < carCount; i++) {
    const car = new THREE.Group();
    const cz = (i - (carCount - 1) * 0.5) * (carLen + carGap);
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.92, carLen), metroBodyMat);
    body.position.y = 0.58;
    body.castShadow = true;
    car.add(body);
    // Signature Chongqing Line 6 pink stripe!
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.16, carLen + 0.01), metroPinkMat);
    stripe.position.y = 0.38;
    car.add(stripe);
    // Glowing passenger windows
    const wins = new THREE.Mesh(new THREE.BoxGeometry(1.21, 0.32, carLen - 0.32), metroWinMat);
    wins.position.y = 0.68;
    car.add(wins);
    // Roof unit
    const roof = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.1, carLen - 0.4), metroBodyMat);
    roof.position.y = 1.06;
    car.add(roof);
    car.position.z = cz;
    metroTrain.add(car);
  }
  metroTrain.position.set(BRIDGE_X - 0.65, BRIDGE_RAIL_Y, 0);
  group.add(metroTrain);

  // Grounded sleek South Bank concrete abutment pier framing the deck edge cleanly!
  const abutTopY = bridgeDeckYAt(zEnd);
  const abutPier = new THREE.Mesh(new THREE.BoxGeometry(5.6, abutTopY + 1.4, 1.35), concreteMat);
  abutPier.position.set(BRIDGE_X, (abutTopY - 1.4) * 0.5, zEnd - 0.65);
  abutPier.castShadow = true;
  abutPier.receiveShadow = true;
  group.add(abutPier);
  // Subtle crimson bridge-end wing curb barriers (open sky above — never blocking vehicles!)
  for (const sx of [-1, 1]) {
    const endPost = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.15, 0.9), crimsonMat);
    endPost.position.set(BRIDGE_X + sx * 2.45, abutTopY + 0.58, zEnd - 0.45);
    group.add(endPost);
  }

  let metroProgress = 0.18;
  let metroDir = 1;

  function update(dt, elapsed) {
    // Subtle aviation beacon pulse
    const pulse = 0.45 + 0.55 * (Math.sin(elapsed * 3.1) > 0.2 ? 1 : 0.2);
    beaconMat.color.setRGB(1.0 * pulse, 0.18 * pulse, 0.12 * pulse);

    // Smooth Line 6 metro transit along lower deck
    metroProgress += dt * 0.11 * metroDir;
    if (metroProgress > 1.0) {
      metroProgress = 1.0;
      metroDir = -1;
    } else if (metroProgress < 0.0) {
      metroProgress = 0.0;
      metroDir = 1;
    }
    const z = zStart + 4.5 + metroProgress * (spanLen - 9.0);
    const y = bridgeDeckYAt(z) - 1.66;
    const zNext = z + 0.25;
    const slope = -Math.atan2(bridgeDeckYAt(zNext) - bridgeDeckYAt(z), 0.25);
    metroTrain.position.set(BRIDGE_X + (metroDir > 0 ? 0.65 : -0.65), y, z);
    metroTrain.rotation.x = slope;
  }

  return { group, emissiveMaterials, update };
}
