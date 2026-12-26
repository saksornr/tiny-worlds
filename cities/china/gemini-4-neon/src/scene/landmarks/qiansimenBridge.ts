import * as THREE from 'three';
import { DIORAMA } from '../config';
import { createRoadTexture } from '../proceduralTextures';

export interface QiansimenBridgeHandle {
  group: THREE.Group;
  clickableRoots: THREE.Object3D[];
  update: (time: number, nightFactor: number) => void;
  pulseBridgeLights: () => void;
}

/**
 * Builds Qiansimen Jialing River Bridge (千厮门嘉陵江大桥):
 * - Single soaring shuttle / spindle-shaped concrete pylon rising from the Jialing River
 * - Double-deck vermilion-red steel truss span (roadway on top, pedestrian/rail truss below)
 * - Symmetric fan of taut stay cables
 * - Warm illuminated bridge streetlamps + architectural pylon floodlights
 * - Carved hillside tunnel portal entering the Yuzhong upper cliff beneath Jiefangbei
 */
export function buildQiansimenBridge(): QiansimenBridgeHandle {
  const group = new THREE.Group();
  group.name = 'QiansimenBridge';
  group.userData.landmarkId = 'qiansimen';

  const bridgeX = 8.6;
  const deckY = 6.2;
  const zNorth = -16.8;
  const zSouth = -1.75; // Enters cliffside tunnel under Y=9.0 plateau
  const spanLen = zSouth - zNorth;
  const midZ = (zNorth + zSouth) * 0.5;
  const pylonZ = -10.2;

  const concreteMat = new THREE.MeshStandardMaterial({
    color: '#b7b9b5',
    roughness: 0.78,
    metalness: 0.08,
  });

  const darkSteelMat = new THREE.MeshStandardMaterial({
    color: '#323842',
    roughness: 0.5,
    metalness: 0.55,
  });

  // Iconic Chongqing vermilion-terracotta bridge steel truss color!
  const trussRedMat = new THREE.MeshStandardMaterial({
    color: '#a83628',
    roughness: 0.48,
    metalness: 0.42,
  });

  const roadTex = createRoadTexture();
  roadTex.repeat.set(1, 6);
  const roadMat = new THREE.MeshStandardMaterial({
    map: roadTex,
    roughness: 0.82,
    metalness: 0.06,
  });

  const cableMat = new THREE.MeshStandardMaterial({
    color: '#e6e8ec',
    emissive: new THREE.Color('#ffb970'),
    emissiveIntensity: 0.25,
    roughness: 0.35,
    metalness: 0.75,
  });

  const pylonAccentMat = new THREE.MeshStandardMaterial({
    color: '#ffe2ad',
    emissive: new THREE.Color('#ffaa48'),
    emissiveIntensity: 1.2,
    roughness: 0.3,
  });

  const lampGlowMat = new THREE.MeshStandardMaterial({
    color: '#fff3d4',
    emissive: new THREE.Color('#ffcb70'),
    emissiveIntensity: 1.6,
  });

  // --- 1. Upper Roadway Deck + Lower Steel Truss Deck ---
  const deckW = 2.35;
  const upperDeck = new THREE.Mesh(new THREE.BoxGeometry(deckW, 0.22, spanLen), roadMat);
  upperDeck.position.set(bridgeX, deckY, midZ);
  upperDeck.castShadow = true;
  upperDeck.receiveShadow = true;
  group.add(upperDeck);

  // Sidewalk curbs / steel guardrails along both edges
  const curbGeo = new THREE.BoxGeometry(0.14, 0.28, spanLen);
  const curbL = new THREE.Mesh(curbGeo, concreteMat);
  curbL.position.set(bridgeX - deckW * 0.5 + 0.07, deckY + 0.16, midZ);
  const curbR = curbL.clone();
  curbR.position.x = bridgeX + deckW * 0.5 - 0.07;
  group.add(curbL, curbR);

  // Lower double-deck steel slab
  const lowerDeck = new THREE.Mesh(new THREE.BoxGeometry(deckW - 0.16, 0.16, spanLen - 1.2), darkSteelMat);
  lowerDeck.position.set(bridgeX, deckY - 0.88, midZ);
  lowerDeck.castShadow = true;
  group.add(lowerDeck);

  // Vermilion steel truss chords & X-bracing along both sides of the bridge
  const chordGeo = new THREE.BoxGeometry(0.14, 0.14, spanLen - 0.8);
  for (const side of [-1, 1]) {
    const sx = bridgeX + side * (deckW * 0.5 - 0.08);
    const topChord = new THREE.Mesh(chordGeo, trussRedMat);
    topChord.position.set(sx, deckY - 0.12, midZ);
    const botChord = new THREE.Mesh(chordGeo, trussRedMat);
    botChord.position.set(sx, deckY - 0.84, midZ);
    group.add(topChord, botChord);

    const bayCount = 14;
    const bayLen = (spanLen - 1.2) / bayCount;
    for (let b = 0; b <= bayCount; b++) {
      const bz = zNorth + 0.6 + b * bayLen;
      const vert = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.82, 0.1), trussRedMat);
      vert.position.set(sx, deckY - 0.48, bz);
      group.add(vert);

      if (b < bayCount) {
        const diag = new THREE.Mesh(
          new THREE.BoxGeometry(0.08, 0.08, Math.hypot(bayLen, 0.72)),
          trussRedMat
        );
        diag.position.set(sx, deckY - 0.48, bz + bayLen * 0.5);
        diag.rotation.x = (b % 2 === 0 ? 1 : -1) * Math.atan2(0.72, bayLen);
        group.add(diag);
      }
    }
  }

  // --- 2. Iconic Shuttle / Spindle-Shaped Single Pylon (天梭形主塔) ---
  const pylonGroup = new THREE.Group();
  pylonGroup.position.set(bridgeX, 0, pylonZ);

  // Submerged & water-level concrete caisson pier base
  const caisson = new THREE.Mesh(
    new THREE.CylinderGeometry(1.55, 1.9, 2.35, 12),
    concreteMat
  );
  caisson.position.y = DIORAMA.RIVERBED_Y + 1.15;
  caisson.castShadow = true;
  caisson.receiveShadow = true;
  pylonGroup.add(caisson);

  // Two symmetric curving legs forming the signature Chongqing shuttle/teardrop spindle!
  const pylonTopY = 17.6;
  const makePylonLeg = (side: number) => {
    const pts = [
      new THREE.Vector3(side * 1.15, 0.5, 0),
      new THREE.Vector3(side * 1.48, 3.8, 0),
      new THREE.Vector3(side * 1.56, 6.2, 0), // Widest right around the deck
      new THREE.Vector3(side * 1.32, 9.8, 0),
      new THREE.Vector3(side * 0.82, 13.6, 0),
      new THREE.Vector3(side * 0.24, 16.4, 0),
      new THREE.Vector3(0, pylonTopY, 0),
    ];
    const legCurve = new THREE.CatmullRomCurve3(pts);
    const tubeGeo = new THREE.TubeGeometry(legCurve, 36, 0.34, 8, false);
    // Slightly flatten along Z for crisp architectural concrete profile
    tubeGeo.scale(1, 1, 1.35);
    const legMesh = new THREE.Mesh(tubeGeo, concreteMat);
    legMesh.castShadow = true;
    legMesh.receiveShadow = true;
    pylonGroup.add(legMesh);

    // Subtle warm vertical architectural light trace along the inner edge of the spindle
    const lightCurve = new THREE.CatmullRomCurve3(
      pts.map((p) => new THREE.Vector3(p.x * 0.84, p.y, 0))
    );
    const lightStrip = new THREE.Mesh(
      new THREE.TubeGeometry(lightCurve, 28, 0.055, 6, false),
      pylonAccentMat
    );
    pylonGroup.add(lightStrip);
  };
  makePylonLeg(-1);
  makePylonLeg(1);

  // Horizontal cross-beams uniting the spindle legs below the deck & near the upper anchor zone
  const beamLower = new THREE.Mesh(new THREE.BoxGeometry(3.15, 0.52, 0.85), concreteMat);
  beamLower.position.y = deckY - 1.15;
  pylonGroup.add(beamLower);

  const beamUpper = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.42, 0.72), concreteMat);
  beamUpper.position.y = 13.2;
  pylonGroup.add(beamUpper);

  // Top spire finial & tiny aviation warning red light
  const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.14, 1.15, 8), darkSteelMat);
  spire.position.y = pylonTopY + 0.55;
  pylonGroup.add(spire);

  const beaconMat = new THREE.MeshStandardMaterial({
    color: '#ff2b1c',
    emissive: '#ff1e10',
    emissiveIntensity: 2.2,
  });
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), beaconMat);
  beacon.position.y = pylonTopY + 1.16;
  pylonGroup.add(beacon);

  group.add(pylonGroup);

  // --- 3. Symmetric Fan of Stay Cables radiating from the Spindle Pylon ---
  const cableOffsetsNorth = [-1.4, -2.4, -3.4, -4.4, -5.4];
  const cableOffsetsSouth = [1.4, 2.5, 3.6, 4.7, 5.8, 6.9];

  const addCable = (pA: THREE.Vector3, pB: THREE.Vector3) => {
    const dir = new THREE.Vector3().subVectors(pB, pA);
    const len = dir.length();
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, len, 5), cableMat);
    cyl.position.copy(pA).addScaledVector(dir, 0.5);
    cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    group.add(cyl);
  };

  for (const side of [-1, 1]) {
    cableOffsetsNorth.forEach((dz, idx) => {
      const anchorY = 12.6 + idx * 0.85;
      const anchorX = bridgeX + side * (0.95 - idx * 0.15);
      const pTop = new THREE.Vector3(anchorX, anchorY, pylonZ - 0.15);
      const pDeck = new THREE.Vector3(bridgeX + side * (deckW * 0.5 - 0.08), deckY + 0.08, pylonZ + dz);
      addCable(pTop, pDeck);
    });
    cableOffsetsSouth.forEach((dz, idx) => {
      const anchorY = 12.2 + idx * 0.78;
      const anchorX = bridgeX + side * (1.0 - idx * 0.14);
      const pTop = new THREE.Vector3(anchorX, anchorY, pylonZ + 0.15);
      const pDeck = new THREE.Vector3(bridgeX + side * (deckW * 0.5 - 0.08), deckY + 0.08, pylonZ + dz);
      addCable(pTop, pDeck);
    });
  }

  // Secondary support piers on North Bank and Yuzhong edge
  const northPier = new THREE.Mesh(new THREE.BoxGeometry(2.1, 4.5, 1.1), concreteMat);
  northPier.position.set(bridgeX, 3.3, -15.9);
  northPier.castShadow = true;
  group.add(northPier);

  const southPier = new THREE.Mesh(new THREE.BoxGeometry(2.1, 4.8, 1.0), concreteMat);
  southPier.position.set(bridgeX, 3.1, -5.6);
  southPier.castShadow = true;
  group.add(southPier);

  // --- 4. Bridge Streetlamps lining the upper deck ---
  for (let i = 0; i < 6; i++) {
    const lz = zNorth + 1.4 + i * 2.45;
    for (const side of [-1, 1]) {
      const sx = bridgeX + side * (deckW * 0.5 - 0.12);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.032, 0.95, 5), darkSteelMat);
      pole.position.set(sx, deckY + 0.58, lz);
      group.add(pole);

      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.075, 6, 6), lampGlowMat);
      bulb.position.set(sx - side * 0.14, deckY + 1.04, lz);
      group.add(bulb);
    }
  }

  // --- 5. Yuzhong Mountain Tunnel Portal (where bridge enters cliff beneath Jiefangbei!) ---
  const portal = new THREE.Group();
  portal.position.set(bridgeX, deckY, zSouth + 0.15);

  const portalFrame = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.3, 0.9), concreteMat);
  portalFrame.position.y = 0.95;
  portalFrame.castShadow = true;
  portal.add(portalFrame);

  const portalHole = new THREE.Mesh(
    new THREE.BoxGeometry(2.25, 1.55, 0.98),
    new THREE.MeshBasicMaterial({ color: '#090c12' })
  );
  portalHole.position.set(0, 0.72, -0.02);
  portal.add(portalHole);

  const portalStrip = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, 0.1, 0.1),
    new THREE.MeshStandardMaterial({
      color: '#ffdf9e',
      emissive: '#ffaa44',
      emissiveIntensity: 1.5,
    })
  );
  portalStrip.position.set(0, 1.58, -0.46);
  portal.add(portalStrip);
  group.add(portal);

  // Pylon architectural night uplight
  const pylonLight = new THREE.PointLight('#ff9d42', 0, 16, 1.6);
  pylonLight.position.set(bridgeX, 10.5, pylonZ - 1.2);
  group.add(pylonLight);

  let pulse = 0;

  return {
    group,
    clickableRoots: [pylonGroup, upperDeck],
    pulseBridgeLights() {
      pulse = 1.0;
    },
    update(time, nightFactor) {
      if (pulse > 0.001) pulse = Math.max(0, pulse - 0.018);

      pylonAccentMat.emissiveIntensity = 0.25 + nightFactor * 1.45 + pulse * 1.6;
      cableMat.emissiveIntensity = 0.04 + nightFactor * 0.45 + pulse * 0.75;
      lampGlowMat.emissiveIntensity = 0.25 + nightFactor * 1.8;
      pylonLight.intensity = nightFactor * 7.0 + pulse * 6.5;

      // Subtle aviation beacon blink at spindle tip
      beaconMat.emissiveIntensity = 0.7 + (Math.sin(time * 3.4) > 0.25 ? 2.4 : 0.2);
    },
  };
}
