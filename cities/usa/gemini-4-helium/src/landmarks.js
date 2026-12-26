import * as THREE from 'three';
import { DIORAMA, PALETTE } from './constants.js';

// Shared glowing window registry so mood transitions gently ignite warm interiors!
function makeWindowMat(registerWarmMat, color = 0xffd27c) {
  const mat = new THREE.MeshStandardMaterial({
    color: 0x2d343d,
    emissive: new THREE.Color(color),
    emissiveIntensity: 0.32,
    roughness: 0.28,
    metalness: 0.2,
  });
  registerWarmMat(mat, 0.78);
  return mat;
}

// Helper to build St. Louis Cathedral — the unmistakable triple-spired crown of New Orleans
function buildStLouisCathedral(tex, registerWarmMat) {
  const g = new THREE.Group();
  const baseY = DIORAMA.sidewalkY;

  const creamMat = new THREE.MeshStandardMaterial({
    color: PALETTE.cathedralCream,
    map: tex.stucco,
    bumpMap: tex.stuccoBump,
    bumpScale: 0.04,
    roughness: 0.8,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: PALETTE.cathedralTrim,
    roughness: 0.72,
  });
  const slateMat = new THREE.MeshStandardMaterial({
    color: PALETTE.slateBlue,
    map: tex.slateRoof,
    roughness: 0.62,
    metalness: 0.15,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: PALETTE.brassGold,
    roughness: 0.26,
    metalness: 0.88,
  });
  const copperMat = new THREE.MeshStandardMaterial({
    color: PALETTE.copperPatina,
    roughness: 0.45,
    metalness: 0.42,
  });
  const doorMat = new THREE.MeshStandardMaterial({ color: 0x4b3120, roughness: 0.72 });
  const winMat = makeWindowMat(registerWarmMat, 0xffcc70);

  // Broad raised limestone plaza apron & grand steps
  const apron = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.28, 7.2), trimMat);
  apron.position.set(0, baseY + 0.14, 0.0);
  apron.receiveShadow = true;
  apron.castShadow = true;
  g.add(apron);
  const step = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.16, 0.55), trimMat);
  step.position.set(0, baseY + 0.08, 3.72);
  step.receiveShadow = true;
  g.add(step);

  // Main Nave Body
  const naveH = 5.4;
  const nave = new THREE.Mesh(new THREE.BoxGeometry(8.6, naveH, 6.2), creamMat);
  nave.position.set(0, baseY + 0.28 + naveH * 0.5, -0.2);
  nave.castShadow = true;
  nave.receiveShadow = true;
  g.add(nave);

  // Side aisles pitched slate roofs
  const roofBody = new THREE.Mesh(new THREE.BoxGeometry(8.75, 0.35, 6.45), trimMat);
  roofBody.position.set(0, baseY + 0.28 + naveH + 0.14, -0.2);
  roofBody.castShadow = true;
  g.add(roofBody);

  // Gabled nave roof behind towers
  const gableGeo = new THREE.ConeGeometry(4.5, 2.4, 4);
  gableGeo.rotateY(Math.PI / 4);
  const gable = new THREE.Mesh(gableGeo, slateMat);
  gable.scale.set(1.3, 1.0, 0.96);
  gable.position.set(0, baseY + 0.28 + naveH + 1.45, -1.0);
  gable.castShadow = true;
  g.add(gable);

  // Classical Rear Apse (so orbiting behind the cathedral looks equally exquisite!)
  const apse = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 2.25, 4.9, 12, 1, false, Math.PI * 0.5, Math.PI), creamMat);
  apse.position.set(0, baseY + 0.28 + 2.45, -3.28);
  apse.rotation.y = Math.PI * 0.5;
  apse.castShadow = true;
  apse.receiveShadow = true;
  g.add(apse);
  const apseRoof = new THREE.Mesh(new THREE.ConeGeometry(2.25, 1.5, 12), slateMat);
  apseRoof.position.set(0, baseY + 0.28 + 5.65, -3.28);
  g.add(apseRoof);

  // Front Portico: projecting pilasters & paired Doric columns
  const frontZ = 2.95;
  const colPositions = [-3.65, -2.15, -1.05, 1.05, 2.15, 3.65];
  for (const cx of colPositions) {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.21, 5.1, 10), trimMat);
    col.position.set(cx, baseY + 0.28 + 2.55, frontZ + 0.22);
    col.castShadow = true;
    g.add(col);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.2, 0.5), trimMat);
    cap.position.set(cx, baseY + 0.28 + 5.18, frontZ + 0.22);
    g.add(cap);
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.4, 0.52), trimMat);
    plinth.position.set(cx, baseY + 0.48, frontZ + 0.22);
    g.add(plinth);
  }

  // Three iconic arched front entry portals
  for (const [dx, w, h] of [
    [0, 1.35, 2.35],
    [-2.85, 0.85, 1.85],
    [2.85, 0.85, 1.85],
  ]) {
    const dFrame = new THREE.Mesh(new THREE.BoxGeometry(w + 0.22, h, 0.16), trimMat);
    dFrame.position.set(dx, baseY + 0.28 + h * 0.5, frontZ - 0.02);
    const door = new THREE.Mesh(new THREE.BoxGeometry(w, h - 0.12, 0.14), doorMat);
    door.position.set(dx, baseY + 0.28 + (h - 0.12) * 0.5, frontZ + 0.06);
    const arch = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.5, w * 0.5, 0.16, 12, 1, false, 0, Math.PI), winMat);
    arch.rotation.z = Math.PI / 2;
    arch.rotation.y = Math.PI / 2;
    arch.position.set(dx, baseY + 0.28 + h - 0.06, frontZ + 0.06);
    g.add(dFrame, door, arch);
  }

  // Upper glowing stained-glass windows along sides & front
  for (const sx of [-4.32, 4.32]) {
    for (const wz of [-2.2, -0.4, 1.4]) {
      const wMesh = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.9, 0.72), winMat);
      wMesh.position.set(sx, baseY + 3.4, wz);
      g.add(wMesh);
      const wTop = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.08, 10, 1, false, 0, Math.PI), winMat);
      wTop.rotation.z = Math.PI / 2;
      wTop.position.set(sx, baseY + 4.35, wz);
      g.add(wTop);
    }
  }

  // Iconic central arched triangular pediment
  const pedShape = new THREE.Shape();
  pedShape.moveTo(-2.35, 0);
  pedShape.lineTo(0, 1.35);
  pedShape.lineTo(2.35, 0);
  pedShape.closePath();
  const pedGeo = new THREE.ExtrudeGeometry(pedShape, { depth: 0.45, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05 });
  const pediment = new THREE.Mesh(pedGeo, trimMat);
  pediment.position.set(0, baseY + 0.28 + naveH + 0.28, frontZ - 0.08);
  pediment.castShadow = true;
  g.add(pediment);

  // Glowing Rose Window centered above main doorway!
  const roseMat = new THREE.MeshStandardMaterial({
    map: tex.roseWindow,
    emissiveMap: tex.roseWindow,
    emissive: new THREE.Color(0xffc978),
    emissiveIntensity: 0.45,
    roughness: 0.28,
  });
  registerWarmMat(roseMat, 0.68);
  const roseFrame = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.09, 8, 24), trimMat);
  roseFrame.position.set(0, baseY + 4.1, frontZ + 0.08);
  const rose = new THREE.Mesh(new THREE.CircleGeometry(0.66, 24), roseMat);
  rose.position.set(0, baseY + 4.1, frontZ + 0.1);
  g.add(roseFrame, rose);

  // --- Central Iconic Clock Tower & Tall Hexagonal Spire ---
  const towerY = baseY + 0.28 + naveH + 0.2;
  const cBase = new THREE.Mesh(new THREE.BoxGeometry(2.9, 3.6, 2.7), creamMat);
  cBase.position.set(0, towerY + 1.8, 1.9);
  cBase.castShadow = true;
  g.add(cBase);
  const cCornice = new THREE.Mesh(new THREE.BoxGeometry(3.25, 0.28, 3.05), trimMat);
  cCornice.position.set(0, towerY + 3.68, 1.9);
  g.add(cCornice);

  // Clock Face with live rotating hands! (Low emissive so Roman numerals stay razor-sharp!)
  const clockFace = new THREE.Mesh(
    new THREE.CircleGeometry(0.84, 24),
    new THREE.MeshStandardMaterial({
      map: tex.clockFace,
      emissiveMap: tex.clockFace,
      emissive: new THREE.Color(0xfff0c8),
      emissiveIntensity: 0.14,
      roughness: 0.55,
    })
  );
  registerWarmMat(clockFace.material, 0.34);
  clockFace.position.set(0, towerY + 1.95, 3.28);
  const clockRing = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.08, 8, 24), goldMat);
  clockRing.position.set(0, towerY + 1.95, 3.28);
  g.add(clockFace, clockRing);

  const handMat = new THREE.MeshBasicMaterial({ color: 0x1e1912 });
  const hourHandPivot = new THREE.Group();
  hourHandPivot.position.set(0, towerY + 1.95, 3.31);
  const hBar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.45, 0.02), handMat);
  hBar.position.y = 0.18;
  hourHandPivot.add(hBar);
  const minHandPivot = new THREE.Group();
  minHandPivot.position.set(0, towerY + 1.95, 3.32);
  const mBar = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.65, 0.02), handMat);
  mBar.position.y = 0.26;
  minHandPivot.add(mBar);
  g.add(hourHandPivot, minHandPivot);

  // Central octagonal belfry drum + copper cupola + soaring slate spire + gilded cross!
  const belfry = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.28, 2.1, 8), creamMat);
  belfry.position.set(0, towerY + 4.85, 1.9);
  belfry.castShadow = true;
  g.add(belfry);
  // Belfry glowing arched openings
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const archWin = new THREE.Mesh(new THREE.BoxGeometry(0.38, 1.05, 0.12), winMat);
    archWin.position.set(Math.sin(a) * 1.15, towerY + 4.85, 1.9 + Math.cos(a) * 1.15);
    archWin.rotation.y = a;
    g.add(archWin);
  }
  const bTrim = new THREE.Mesh(new THREE.CylinderGeometry(1.38, 1.28, 0.26, 8), copperMat);
  bTrim.position.set(0, towerY + 5.95, 1.9);
  g.add(bTrim);
  const centralSpire = new THREE.Mesh(new THREE.ConeGeometry(1.18, 6.2, 8), slateMat);
  centralSpire.position.set(0, towerY + 9.15, 1.9);
  centralSpire.castShadow = true;
  g.add(centralSpire);
  // Gilded spire band & cross
  const orb = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), goldMat);
  orb.position.set(0, towerY + 12.25, 1.9);
  const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.85, 0.08), goldMat);
  crossV.position.set(0, towerY + 12.75, 1.9);
  const crossH = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.08, 0.08), goldMat);
  crossH.position.set(0, towerY + 12.88, 1.9);
  g.add(orb, crossV, crossH);

  // --- Twin Flanking Hexagonal Bell Towers & Spires ---
  for (const sx of [-1, 1]) {
    const tx = sx * 3.15;
    const tz = 1.95;
    const fBase = new THREE.Mesh(new THREE.BoxGeometry(2.05, 2.35, 2.05), creamMat);
    fBase.position.set(tx, towerY + 1.18, tz);
    fBase.castShadow = true;
    const fCap = new THREE.Mesh(new THREE.BoxGeometry(2.28, 0.22, 2.28), trimMat);
    fCap.position.set(tx, towerY + 2.42, tz);
    const fDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.92, 1.7, 6), creamMat);
    fDrum.position.set(tx, towerY + 3.38, tz);
    fDrum.castShadow = true;
    const fCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.98, 0.9, 0.22, 6), copperMat);
    fCollar.position.set(tx, towerY + 4.26, tz);
    const fSpire = new THREE.Mesh(new THREE.ConeGeometry(0.85, 4.4, 6), slateMat);
    fSpire.position.set(tx, towerY + 6.52, tz);
    fSpire.castShadow = true;
    const fOrb = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), goldMat);
    fOrb.position.set(tx, towerY + 8.78, tz);
    const fCross = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.56, 0.06), goldMat);
    fCross.position.set(tx, towerY + 9.1, tz);
    const fCrossH = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.06, 0.06), goldMat);
    fCrossH.position.set(tx, towerY + 9.18, tz);
    g.add(fBase, fCap, fDrum, fCollar, fSpire, fOrb, fCross, fCrossH);

    // Side glowing louvered openings
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const w = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.78, 0.1), winMat);
      w.position.set(tx + Math.sin(a) * 0.82, towerY + 3.38, tz + Math.cos(a) * 0.82);
      w.rotation.y = a;
      g.add(w);
    }
  }

  // Subtle decorative warm bronze uplight fixtures on front apron
  const lampFixture = new THREE.MeshStandardMaterial({ color: 0x26292d, roughness: 0.4, metalness: 0.8 });
  const lampBulb = new THREE.MeshBasicMaterial({ color: 0xffe6a6 });
  for (const ux of [-3.15, 0, 3.15]) {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.22, 8), lampFixture);
    f.position.set(ux, baseY + 0.36, 3.4);
    const b = new THREE.Mesh(new THREE.CircleGeometry(0.1, 8), lampBulb);
    b.rotation.x = -Math.PI / 2;
    b.position.set(ux, baseY + 0.48, 3.4);
    g.add(f, b);
  }

  g.position.set(0, 0, -14.7);
  return { group: g, hourHandPivot, minHandPivot };
}

// Build The Cabildo / The Presbytère flanking Spanish Colonial landmarks
function buildFlankingColonial(tex, registerWarmMat, colorHex) {
  const g = new THREE.Group();
  const baseY = DIORAMA.sidewalkY;
  const W = 5.4;
  const D = 5.0;
  const H = 4.2;

  const wallMat = new THREE.MeshStandardMaterial({
    color: colorHex,
    map: tex.stucco,
    bumpMap: tex.stuccoBump,
    bumpScale: 0.03,
    roughness: 0.82,
  });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0xede2cb, roughness: 0.72 });
  const roofMat = new THREE.MeshStandardMaterial({
    color: PALETTE.slateRoof,
    map: tex.slateRoof,
    roughness: 0.65,
  });
  const ironMat = new THREE.MeshStandardMaterial({
    map: tex.ironLace,
    alphaTest: 0.35,
    side: THREE.DoubleSide,
    roughness: 0.5,
    metalness: 0.7,
  });
  const winMat = makeWindowMat(registerWarmMat, 0xffd584);
  const shutterMat = new THREE.MeshStandardMaterial({
    color: PALETTE.shutterGreen,
    map: tex.shutter,
    roughness: 0.72,
  });

  // Main masonry volume
  const body = new THREE.Mesh(new THREE.BoxGeometry(W, H, D), wallMat);
  body.position.y = baseY + H * 0.5;
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(body);

  // Ground-floor dark shadowed Spanish arcades on front & rear
  const darkArch = new THREE.MeshStandardMaterial({ color: 0x26211e, roughness: 0.9 });
  for (const sz of [1, -1]) {
    const zFace = sz * (D * 0.5 + 0.02);
    for (let i = -2; i <= 2; i++) {
      const ax = i * 0.98;
      const archRect = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.32, 0.08), darkArch);
      archRect.position.set(ax, baseY + 0.7, zFace);
      const archTop = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.31, 0.08, 10, 1, false, 0, Math.PI), darkArch);
      archTop.rotation.z = Math.PI / 2;
      archTop.rotation.y = Math.PI / 2;
      archTop.position.set(ax, baseY + 1.36, zFace);
      g.add(archRect, archTop);

      // Upper French window + green louvered shutters
      const win = new THREE.Mesh(new THREE.BoxGeometry(0.56, 1.25, 0.08), winMat);
      win.position.set(ax, baseY + 2.85, zFace);
      g.add(win);
      for (const sgn of [-1, 1]) {
        const sh = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.22, 0.05), shutterMat);
        sh.position.set(ax + sgn * 0.38, baseY + 2.85, zFace + sz * 0.03);
        g.add(sh);
      }
    }
    // Signature cast-iron second-floor balcony ledge & lace railing
    const ledge = new THREE.Mesh(new THREE.BoxGeometry(W + 0.16, 0.12, 0.58), trimMat);
    ledge.position.set(0, baseY + 1.98, sz * (D * 0.5 + 0.25));
    ledge.castShadow = true;
    const lace = new THREE.Mesh(new THREE.PlaneGeometry(W + 0.14, 0.68), ironMat);
    lace.position.set(0, baseY + 2.38, sz * (D * 0.5 + 0.52));
    g.add(ledge, lace);
  }

  // Cornice & French Mansard slate roof with dormers
  const cornice = new THREE.Mesh(new THREE.BoxGeometry(W + 0.36, 0.24, D + 0.36), trimMat);
  cornice.position.y = baseY + H + 0.1;
  g.add(cornice);

  const mansard = new THREE.Mesh(new THREE.CylinderGeometry(3.0, 3.85, 1.7, 4), roofMat);
  mansard.rotation.y = Math.PI / 4;
  mansard.scale.set(1.06, 1, 0.98);
  mansard.position.y = baseY + H + 1.02;
  mansard.castShadow = true;
  g.add(mansard);

  // Dormer windows front & rear
  for (const sz of [1, -1]) {
    for (const dx of [-1.6, 0, 1.6]) {
      const dm = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.85, 0.7), trimMat);
      dm.position.set(dx, baseY + H + 0.95, sz * 2.15);
      const dw = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.52, 0.06), winMat);
      dw.position.set(dx, baseY + H + 0.92, sz * 2.52);
      const dr = new THREE.Mesh(new THREE.ConeGeometry(0.56, 0.38, 4), roofMat);
      dr.rotation.y = Math.PI / 4;
      dr.position.set(dx, baseY + H + 1.54, sz * 2.15);
      g.add(dm, dw, dr);
    }
  }

  // Ornate central cupola / lantern
  const cupBase = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.9, 1.1), trimMat);
  cupBase.position.y = baseY + H + 2.15;
  const cupRoof = new THREE.Mesh(new THREE.ConeGeometry(0.85, 1.0, 8), roofMat);
  cupRoof.position.y = baseY + H + 3.05;
  const fin = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 8, 6),
    new THREE.MeshStandardMaterial({ color: PALETTE.brassGold, metalness: 0.85, roughness: 0.3 })
  );
  fin.position.y = baseY + H + 3.6;
  g.add(cupBase, cupRoof, fin);

  return g;
}

// Build Jackson Square Historic Park (centered at X=0, Z=-2.9)
function buildJacksonSquare(tex) {
  const g = new THREE.Group();
  const baseY = DIORAMA.squareY;
  const W = 13.8; // X: -6.9 .. +6.9
  const D = 9.8; // Z: -7.8 .. +2.0

  // Raised park lawn base
  const lawn = new THREE.Mesh(
    new THREE.BoxGeometry(W, 0.08, D),
    new THREE.MeshStandardMaterial({ map: tex.grass, roughness: 0.94, color: 0x8eb07c })
  );
  lawn.position.set(0, baseY - 0.02, 0);
  lawn.receiveShadow = true;
  g.add(lawn);

  // Diagonal & axial historic flagstone walkways converging on central plaza
  const pathMat = new THREE.MeshStandardMaterial({ map: tex.flagstone, color: 0xd9cfc0, roughness: 0.86 });
  const crossX = new THREE.Mesh(new THREE.BoxGeometry(W, 0.09, 1.25), pathMat);
  crossX.position.set(0, baseY - 0.005, 0);
  crossX.receiveShadow = true;
  const crossZ = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.09, D), pathMat);
  crossZ.position.set(0, baseY - 0.005, 0);
  crossZ.receiveShadow = true;
  const centerCircle = new THREE.Mesh(new THREE.CylinderGeometry(2.55, 2.6, 0.1, 32), pathMat);
  centerCircle.position.set(0, baseY - 0.002, 0);
  centerCircle.receiveShadow = true;
  g.add(crossX, crossZ, centerCircle);

  // Diagonal stone ribbons
  for (const ang of [Math.atan2(D, W), -Math.atan2(D, W)]) {
    const diag = new THREE.Mesh(new THREE.BoxGeometry(14.8, 0.088, 0.72), pathMat);
    diag.position.set(0, baseY - 0.008, 0);
    diag.rotation.y = ang;
    diag.receiveShadow = true;
    g.add(diag);
  }

  // Central Andrew Jackson Equestrian Bronze Statue on tiered granite pedestal
  const graniteMat = new THREE.MeshStandardMaterial({ color: 0x9c9589, roughness: 0.72 });
  const bronzeMat = new THREE.MeshStandardMaterial({ color: 0x3b493f, roughness: 0.36, metalness: 0.78 });
  const pRing = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.38, 0.25, 16), graniteMat);
  pRing.position.set(0, baseY + 0.15, 0);
  const pShaft = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.35, 1.75), graniteMat);
  pShaft.position.set(0, baseY + 0.92, 0);
  pShaft.castShadow = true;
  const pCap = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.2, 1.98), graniteMat);
  pCap.position.set(0, baseY + 1.66, 0);
  g.add(pRing, pShaft, pCap);

  // Sculpted rearing bronze horse & rider silhouette!
  const horse = new THREE.Group();
  horse.position.set(0, baseY + 1.82, 0);
  horse.rotation.y = Math.PI * 0.08;
  const hBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.76, 6, 10), bronzeMat);
  hBody.rotation.x = Math.PI * 0.34;
  hBody.position.set(0, 0.52, 0);
  hBody.castShadow = true;
  const hNeck = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.44, 5, 8), bronzeMat);
  hNeck.rotation.x = -0.35;
  hNeck.position.set(0, 0.98, 0.44);
  const hHead = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.24, 0.42), bronzeMat);
  hHead.rotation.x = 0.52;
  hHead.position.set(0, 1.18, 0.62);
  // Hind legs anchored on plinth
  for (const lx of [-0.14, 0.14]) {
    const hind = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.62, 6), bronzeMat);
    hind.position.set(lx, 0.24, -0.36);
    hind.rotation.x = 0.12;
    const front = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.045, 0.55, 6), bronzeMat);
    front.position.set(lx, 0.72, 0.54);
    front.rotation.x = -0.85;
    horse.add(hind, front);
  }
  const hTail = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.55, 6), bronzeMat);
  hTail.position.set(0, 0.28, -0.62);
  hTail.rotation.x = 0.35;
  // Andrew Jackson rider raising bicorne hat
  const rider = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.42, 5, 8), bronzeMat);
  rider.position.set(0, 1.05, 0.02);
  const rHead = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), bronzeMat);
  rHead.position.set(0, 1.44, 0.04);
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.42, 6), bronzeMat);
  arm.position.set(0.2, 1.38, 0.16);
  arm.rotation.z = -0.8;
  const hat = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 0.09, 8), bronzeMat);
  hat.position.set(0.35, 1.54, 0.18);
  horse.add(hBody, hNeck, hHead, hTail, rider, rHead, arm, hat);
  g.add(horse);

  // Two ornate tiered cast-iron fountains flanking north/south axial parterres
  const fountainPositions = [
    [0, -2.95],
    [0, 2.95],
  ];
  const waterPoolMat = new THREE.MeshPhysicalMaterial({
    color: 0x3b8488,
    roughness: 0.1,
    metalness: 0.1,
    transparent: true,
    opacity: 0.85,
  });
  const ironCast = new THREE.MeshStandardMaterial({ color: 0x263834, roughness: 0.45, metalness: 0.65 });
  const fountainJets = [];
  for (const [fx, fz] of fountainPositions) {
    const fg = new THREE.Group();
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.11, 8, 24), graniteMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.18;
    const pool = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.84, 0.14, 24), waterPoolMat);
    pool.position.y = 0.13;
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.18, 0.88, 10), ironCast);
    stem.position.y = 0.56;
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.12, 0.2, 16), ironCast);
    bowl.position.y = 0.92;
    const spout = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.24, 8), ironCast);
    spout.position.y = 1.12;
    fg.add(rim, pool, stem, bowl, spout);
    fg.position.set(fx, baseY + 0.04, fz);
    g.add(fg);
    fountainJets.push(new THREE.Vector3(fx, baseY + 1.24, fz - 2.9));
  }

  // Colorful landscaped flower parterres (pink azaleas, gold marigolds, purple sage!)
  const flowerCols = [0xd95f86, 0xe8b93c, 0x9b66c4, 0xe37b5b];
  const flowerGeo = new THREE.DodecahedronGeometry(0.19, 0);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bx = sx * 3.1;
      const bz = sz * 2.3;
      const hedge = new THREE.Mesh(
        new THREE.BoxGeometry(2.8, 0.26, 0.26),
        new THREE.MeshStandardMaterial({ color: 0x32582c, roughness: 0.92 })
      );
      hedge.position.set(bx, baseY + 0.14, bz + sz * 1.15);
      hedge.castShadow = true;
      g.add(hedge);
      for (let k = 0; k < 10; k++) {
        const fl = new THREE.Mesh(
          flowerGeo,
          new THREE.MeshStandardMaterial({ color: flowerCols[(k + (sx > 0 ? 1 : 0)) % 4], roughness: 0.85 })
        );
        fl.position.set(bx - 1.1 + k * 0.24, baseY + 0.22, bz + sz * 0.78 + (k % 2) * 0.18);
        g.add(fl);
      }
    }
  }

  // Brick-pier wrought-iron Jackson Square perimeter fence with gilded spear finials!
  const brickMat = new THREE.MeshStandardMaterial({
    color: 0xa26652,
    map: tex.brick,
    roughness: 0.88,
  });
  const fenceMat = new THREE.MeshStandardMaterial({
    map: tex.ironFence,
    alphaTest: 0.4,
    side: THREE.DoubleSide,
    roughness: 0.45,
    metalness: 0.65,
  });
  const pierGeo = new THREE.BoxGeometry(0.42, 1.38, 0.42);
  const pierCapGeo = new THREE.BoxGeometry(0.52, 0.12, 0.52);

  function addFenceLine(x0, z0, x1, z1, panels) {
    for (let i = 0; i <= panels; i++) {
      const t = i / panels;
      const px = THREE.MathUtils.lerp(x0, x1, t);
      const pz = THREE.MathUtils.lerp(z0, z1, t);
      const pier = new THREE.Mesh(pierGeo, brickMat);
      pier.position.set(px, baseY + 0.65, pz);
      pier.castShadow = true;
      const cap = new THREE.Mesh(pierCapGeo, graniteMat);
      cap.position.set(px, baseY + 1.38, pz);
      g.add(pier, cap);
      if (i < panels) {
        const mx = THREE.MathUtils.lerp(x0, x1, (i + 0.5) / panels);
        const mz = THREE.MathUtils.lerp(z0, z1, (i + 0.5) / panels);
        const len = Math.hypot(x1 - x0, z1 - z0) / panels - 0.36;
        const panel = new THREE.Mesh(new THREE.PlaneGeometry(len, 1.24), fenceMat);
        panel.position.set(mx, baseY + 0.64, mz);
        panel.rotation.y = Math.atan2(x1 - x0, z1 - z0) + Math.PI / 2;
        g.add(panel);
      }
    }
  }
  const hx = W * 0.5;
  const hz = D * 0.5;
  // North & South sides (with central open gate gap!)
  addFenceLine(-hx, -hz, -1.2, -hz, 3);
  addFenceLine(1.2, -hz, hx, -hz, 3);
  addFenceLine(-hx, hz, -1.2, hz, 3);
  addFenceLine(1.2, hz, hx, hz, 3);
  // West & East sides (with central open gate gap!)
  addFenceLine(-hx, -hz, -hx, -1.1, 2);
  addFenceLine(-hx, 1.1, -hx, hz, 2);
  addFenceLine(hx, -hz, hx, -1.1, 2);
  addFenceLine(hx, 1.1, hx, hz, 2);

  // Ornamental black park benches inside the square
  const benchWood = new THREE.MeshStandardMaterial({ color: 0x5c3c24, roughness: 0.78 });
  const benchIron = new THREE.MeshStandardMaterial({ color: 0x1e2226, roughness: 0.5, metalness: 0.7 });
  for (const [bx, bz, rot] of [
    [-2.4, -1.5, Math.PI * 0.25],
    [2.4, -1.5, -Math.PI * 0.25],
    [-2.4, 1.5, Math.PI * 0.75],
    [2.4, 1.5, -Math.PI * 0.75],
  ]) {
    const b = new THREE.Group();
    const s = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.06, 0.34), benchWood);
    s.position.y = 0.24;
    const bk = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.24, 0.05), benchWood);
    bk.position.set(0, 0.4, -0.14);
    for (const lx of [-0.45, 0.45]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.24, 0.3), benchIron);
      leg.position.set(lx, 0.12, 0);
      b.add(leg);
    }
    b.add(s, bk);
    b.position.set(bx, baseY + 0.05, bz);
    b.rotation.y = rot;
    b.castShadow = true;
    g.add(b);
  }

  // Street artists' wooden easels tucked neatly right along Jackson Square fence (clear of carriage loop!)
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x865b33, roughness: 0.8 });
  const easelSpecs = [
    [-4.8, -hz - 0.34, Math.PI],
    [-2.6, -hz - 0.34, Math.PI],
    [2.6, -hz - 0.34, Math.PI],
    [4.8, -hz - 0.34, Math.PI],
    [-4.6, hz + 0.34, 0],
    [4.6, hz + 0.34, 0],
  ];
  easelSpecs.forEach(([ex, ez, rot], i) => {
    const e = new THREE.Group();
    const backLeg = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.95, 0.05), woodMat);
    backLeg.position.set(0, 0.44, -0.18);
    backLeg.rotation.x = 0.28;
    for (const lx of [-0.22, 0.22]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.0, 0.05), woodMat);
      leg.position.set(lx, 0.46, 0.06);
      leg.rotation.x = -0.14;
      e.add(leg);
    }
    const canvasMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.56, 0.72),
      new THREE.MeshStandardMaterial({ map: tex.easelPaintings[i % tex.easelPaintings.length], roughness: 0.65 })
    );
    canvasMesh.position.set(0, 0.66, 0.14);
    canvasMesh.rotation.x = -0.14;
    e.add(backLeg, canvasMesh);
    e.position.set(ex, DIORAMA.sidewalkY, ez);
    e.rotation.y = rot;
    g.add(e);
  });

  // Fortune Teller tarot table with purple velvet cloth on Cathedral plaza corner!
  const tGroup = new THREE.Group();
  const tableTop = new THREE.Mesh(
    new THREE.CylinderGeometry(0.46, 0.48, 0.08, 12),
    new THREE.MeshStandardMaterial({ color: 0x5c2e82, roughness: 0.86 })
  );
  tableTop.position.y = 0.48;
  const drape = new THREE.Mesh(
    new THREE.CylinderGeometry(0.46, 0.56, 0.44, 12),
    new THREE.MeshStandardMaterial({ color: 0x4b246b, roughness: 0.92 })
  );
  drape.position.y = 0.24;
  const crystal = new THREE.Mesh(
    new THREE.SphereGeometry(0.085, 10, 8),
    new THREE.MeshBasicMaterial({ color: 0xaef4ff })
  );
  crystal.position.y = 0.6;
  tGroup.add(drape, tableTop, crystal);
  tGroup.position.set(-4.6, DIORAMA.sidewalkY, -7.85);
  g.add(tGroup);

  g.position.set(0, 0, -2.9);
  return { group: g, fountainJets };
}

export function buildLandmarks(scene, tex, registerWarmMat) {
  const cathedral = buildStLouisCathedral(tex, registerWarmMat);
  scene.add(cathedral.group);

  // Flanking Spanish Colonial twins
  const cabildo = buildFlankingColonial(tex, registerWarmMat, 0xe8d9be);
  cabildo.position.set(-7.9, 0, -14.8);
  scene.add(cabildo);

  const presbytere = buildFlankingColonial(tex, registerWarmMat, 0xe4d2b4);
  presbytere.position.set(7.9, 0, -14.8);
  scene.add(presbytere);

  // Jackson Square
  const square = buildJacksonSquare(tex);
  scene.add(square.group);

  function update(elapsed) {
    // Live gently ticking cathedral clock (hands start around golden-hour 5:18!)
    const mins = 18 + elapsed * 0.12;
    cathedral.minHandPivot.rotation.z = -(mins / 60) * Math.PI * 2;
    cathedral.hourHandPivot.rotation.z = -((5 + mins / 60) / 12) * Math.PI * 2;
  }

  return {
    fountainJets: square.fountainJets,
    update,
  };
}
