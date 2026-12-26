import * as THREE from 'three';
import { DIORAMA, shoreZ, PALETTE, mulberry32 } from './constants.js';

// Build swaying Live Oaks draped in Spanish moss, bald cypress trees with buttress roots,
// pink crape myrtles, creamy magnolias, courtyard fan palms, and neat planter shrubs.
export function buildFoliage(scene) {
  const rng = mulberry32(504); // New Orleans 504 area code!
  const group = new THREE.Group();
  const swayingCanopies = [];
  const swayingMoss = [];

  const barkMat = new THREE.MeshStandardMaterial({ color: 0x4b3b2f, roughness: 0.96 });
  const cypressBarkMat = new THREE.MeshStandardMaterial({ color: 0x57463a, roughness: 0.96 });
  const mossMat = new THREE.MeshStandardMaterial({
    color: PALETTE.mossGreen,
    roughness: 0.95,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.88,
  });
  const oakLeafMats = [
    new THREE.MeshStandardMaterial({ color: 0x3b5930, roughness: 0.88 }),
    new THREE.MeshStandardMaterial({ color: 0x4d703b, roughness: 0.86 }),
    new THREE.MeshStandardMaterial({ color: 0x5e8245, roughness: 0.85 }),
  ];
  const cypressLeafMat = new THREE.MeshStandardMaterial({ color: 0x597344, roughness: 0.88 });
  const crapeMats = [
    new THREE.MeshStandardMaterial({ color: 0xd96b8f, roughness: 0.82 }),
    new THREE.MeshStandardMaterial({ color: 0xe684a4, roughness: 0.8 }),
  ];
  const magnoliaMat = new THREE.MeshStandardMaterial({ color: 0x2c4f31, roughness: 0.72 });
  const bloomMat = new THREE.MeshStandardMaterial({ color: 0xfff4df, roughness: 0.65 });
  const palmMat = new THREE.MeshStandardMaterial({ color: 0x4a7838, roughness: 0.78, side: THREE.DoubleSide });

  // --- Southern Live Oak draped in hanging Spanish Moss ---
  function addLiveOak(x, y, z, scale = 1.0) {
    const oak = new THREE.Group();
    oak.position.set(x, y, z);

    // Gnarled broad trunk
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22 * scale, 0.42 * scale, 1.85 * scale, 8), barkMat);
    trunk.position.y = 0.9 * scale;
    trunk.rotation.z = (rng() - 0.5) * 0.14;
    trunk.castShadow = true;
    oak.add(trunk);

    // Sweeping horizontal live-oak limbs
    for (let b = 0; b < 4; b++) {
      const ang = (b / 4) * Math.PI * 2 + rng() * 0.6;
      const limb = new THREE.Mesh(new THREE.CylinderGeometry(0.08 * scale, 0.16 * scale, 1.65 * scale, 6), barkMat);
      limb.position.set(Math.cos(ang) * 0.65 * scale, 1.8 * scale, Math.sin(ang) * 0.65 * scale);
      limb.rotation.z = -Math.cos(ang) * 0.95;
      limb.rotation.x = Math.sin(ang) * 0.95;
      limb.castShadow = true;
      oak.add(limb);
    }

    // Lush spreading billowy canopy group (sways gently!)
    const canopy = new THREE.Group();
    canopy.position.y = 2.3 * scale;
    const puffs = [
      [0, 0.45, 0, 1.25],
      [0.95, 0.08, 0.3, 0.92],
      [-0.9, 0.05, 0.35, 0.95],
      [0.2, 0.15, -0.95, 0.92],
      [-0.25, 0.12, 0.9, 0.88],
      [0.75, -0.05, -0.65, 0.78],
    ];
    puffs.forEach(([px, py, pz, r], idx) => {
      const blob = new THREE.Mesh(
        new THREE.DodecahedronGeometry(r * scale, 1),
        oakLeafMats[(idx + Math.floor(rng() * 3)) % oakLeafMats.length]
      );
      blob.scale.set(1.15, 0.68, 1.12);
      blob.position.set(px * scale, py * scale, pz * scale);
      blob.rotation.set(rng() * 2, rng() * 2, rng() * 2);
      blob.castShadow = true;
      blob.receiveShadow = true;
      canopy.add(blob);
    });

    // Iconic drapes of hanging Spanish moss swaying in the bayou breeze!
    for (let m = 0; m < 11; m++) {
      const ang = (m / 11) * Math.PI * 2 + rng() * 0.35;
      const rad = (0.72 + rng() * 0.85) * scale;
      const mossLen = (0.85 + rng() * 0.75) * scale;
      const strand = new THREE.Mesh(new THREE.ConeGeometry(0.11 * scale, mossLen, 5), mossMat);
      strand.rotation.x = Math.PI;
      const pivot = new THREE.Group();
      pivot.position.set(Math.cos(ang) * rad, 0.0 * scale, Math.sin(ang) * rad);
      strand.position.y = -mossLen * 0.48;
      pivot.add(strand);
      canopy.add(pivot);
      swayingMoss.push({ pivot, phase: rng() * Math.PI * 2, amp: 0.09 + rng() * 0.08 });
    }

    oak.add(canopy);
    swayingCanopies.push({ obj: canopy, phase: rng() * Math.PI * 2, amp: 0.025 });
    group.add(oak);
  }

  // --- Bald Cypress (flared buttress trunk + tiered flat crown + moss!) for riverfront edges ---
  function addCypress(x, y, z, scale = 1.0) {
    const c = new THREE.Group();
    c.position.set(x, y, z);
    const buttress = new THREE.Mesh(new THREE.CylinderGeometry(0.2 * scale, 0.62 * scale, 2.2 * scale, 8), cypressBarkMat);
    buttress.position.y = 0.9 * scale;
    buttress.castShadow = true;
    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.14 * scale, 0.22 * scale, 3.0 * scale, 7), cypressBarkMat);
    upper.position.y = 3.1 * scale;
    upper.castShadow = true;
    c.add(buttress, upper);

    const canopy = new THREE.Group();
    canopy.position.y = 3.6 * scale;
    // Organic irregular feathered cypress crown clusters (no stacked flat UFO rings!)
    const cypressClusters = [
      [0, 0.45, 0, 1.38, 0.72],
      [0.85, 0.15, 0.42, 0.95, 0.62],
      [-0.82, 0.2, -0.35, 0.98, 0.62],
      [0.25, 0.25, -0.88, 0.85, 0.58],
      [-0.25, 0.18, 0.82, 0.88, 0.58],
      [0.12, 1.25, 0.08, 1.05, 0.65],
      [-0.58, 1.05, 0.32, 0.75, 0.55],
      [0.52, 1.12, -0.36, 0.72, 0.55],
      [0, 1.95, 0, 0.76, 0.62],
    ];
    cypressClusters.forEach(([px, py, pz, r, sy], i) => {
      const m = i % 2 === 0 ? cypressLeafMat : oakLeafMats[0];
      const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(r * scale, 1), m);
      puff.scale.set(1.12, sy, 1.08);
      puff.position.set(px * scale, py * scale, pz * scale);
      puff.rotation.set(rng() * 3, rng() * 3, rng() * 3);
      puff.castShadow = true;
      canopy.add(puff);
    });
    for (let m = 0; m < 12; m++) {
      const a = (m / 12) * Math.PI * 2 + rng() * 0.4;
      const len = (1.2 + rng() * 1.15) * scale;
      const pivot = new THREE.Group();
      pivot.position.set(Math.cos(a) * (0.95 + rng() * 0.55) * scale, 0.25 * scale, Math.sin(a) * (0.95 + rng() * 0.55) * scale);
      const st = new THREE.Mesh(new THREE.ConeGeometry(0.11 * scale, len, 5), mossMat);
      st.rotation.x = Math.PI;
      st.position.y = -len * 0.5;
      pivot.add(st);
      canopy.add(pivot);
      swayingMoss.push({ pivot, phase: rng() * Math.PI * 2, amp: 0.1 + rng() * 0.08 });
    }
    c.add(canopy);
    swayingCanopies.push({ obj: canopy, phase: rng() * Math.PI * 2, amp: 0.032 });
    group.add(c);
  }

  // --- Flowering Pink Crape Myrtle ---
  function addCrapeMyrtle(x, y, z, scale = 1.0) {
    const t = new THREE.Group();
    t.position.set(x, y, z);
    for (let s = 0; s < 3; s++) {
      const a = (s / 3) * Math.PI * 2;
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.05 * scale, 0.08 * scale, 1.4 * scale, 5), barkMat);
      stem.position.set(Math.cos(a) * 0.14 * scale, 0.7 * scale, Math.sin(a) * 0.14 * scale);
      stem.rotation.z = -Math.cos(a) * 0.18;
      stem.rotation.x = Math.sin(a) * 0.18;
      t.add(stem);
    }
    const canopy = new THREE.Group();
    canopy.position.y = 1.65 * scale;
    // Delicate airy cluster of mixed green foliage & soft pink crape myrtle blossoms!
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const matPick = i % 3 === 0 ? oakLeafMats[2] : crapeMats[i % 2];
      const bl = new THREE.Mesh(new THREE.DodecahedronGeometry((0.36 + rng() * 0.18) * scale, 0), matPick);
      bl.scale.set(1.1, 0.72, 1.05);
      bl.position.set(Math.cos(a) * 0.34 * scale, (rng() * 0.38) * scale, Math.sin(a) * 0.34 * scale);
      bl.castShadow = true;
      canopy.add(bl);
    }
    const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(0.42 * scale, 0), crapeMats[0]);
    crown.position.y = 0.36 * scale;
    crown.scale.set(1.15, 0.7, 1.05);
    canopy.add(crown);
    t.add(canopy);
    swayingCanopies.push({ obj: canopy, phase: rng() * Math.PI * 2, amp: 0.04 });
    group.add(t);
  }

  // --- Southern Magnolia with glossy dark canopy & white blossoms ---
  function addMagnolia(x, y, z, scale = 1.0) {
    const t = new THREE.Group();
    t.position.set(x, y, z);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.14 * scale, 0.22 * scale, 1.4 * scale, 7), barkMat);
    trunk.position.y = 0.7 * scale;
    t.add(trunk);
    const canopy = new THREE.Group();
    canopy.position.y = 1.9 * scale;
    const body = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95 * scale, 1), magnoliaMat);
    body.scale.set(1.0, 1.15, 1.0);
    body.castShadow = true;
    canopy.add(body);
    for (let k = 0; k < 6; k++) {
      const a = rng() * Math.PI * 2;
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.12 * scale, 6, 5), bloomMat);
      b.position.set(Math.cos(a) * 0.85 * scale, (rng() - 0.2) * 0.7 * scale, Math.sin(a) * 0.85 * scale);
      canopy.add(b);
    }
    t.add(canopy);
    swayingCanopies.push({ obj: canopy, phase: rng() * Math.PI * 2, amp: 0.028 });
    group.add(t);
  }

  // --- Courtyard Fan / Banana Palm ---
  function addPalm(x, y, z, scale = 1.0) {
    const p = new THREE.Group();
    p.position.set(x, y, z);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.08 * scale, 0.14 * scale, 1.9 * scale, 6), barkMat);
    trunk.position.y = 0.95 * scale;
    trunk.rotation.z = (rng() - 0.5) * 0.12;
    p.add(trunk);
    const crown = new THREE.Group();
    crown.position.y = 1.9 * scale;
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      const frond = new THREE.Mesh(new THREE.PlaneGeometry(0.32 * scale, 1.3 * scale), palmMat);
      frond.geometry.translate(0, 0.58 * scale, 0);
      frond.rotation.x = 1.12;
      frond.rotation.order = 'YXZ';
      frond.rotation.y = a;
      frond.castShadow = true;
      crown.add(frond);
    }
    p.add(crown);
    swayingCanopies.push({ obj: crown, phase: rng() * Math.PI * 2, amp: 0.065 });
    group.add(p);
  }

  // --- Strategic Tree Placement ---
  // Iconic Live Oaks in Jackson Square corners & surrounding Cathedral gardens
  addLiveOak(-4.8, DIORAMA.squareY, -5.8, 0.95);
  addLiveOak(4.8, DIORAMA.squareY, -5.8, 0.92);
  addLiveOak(-4.8, DIORAMA.squareY, 0.2, 0.88);
  addLiveOak(4.8, DIORAMA.squareY, 0.2, 0.92);

  // Lush East pocket courtyard oak & Cathedral backyard oaks
  addLiveOak(15.2, DIORAMA.sidewalkY, -4.6, 1.1);
  addLiveOak(-11.4, DIORAMA.sidewalkY, -16.2, 0.82);
  addLiveOak(11.4, DIORAMA.sidewalkY, -16.2, 0.78);

  // Riverfront outer-edge Live Oaks lining North-West & North-East park corners
  addLiveOak(-24.5, DIORAMA.roadY, 13.0, 0.95);
  addLiveOak(23.8, DIORAMA.roadY, 12.8, 0.95);
  addLiveOak(-22.0, DIORAMA.roadY, -26.0, 0.95);
  addLiveOak(0.0, DIORAMA.roadY, -26.4, 1.05);
  addLiveOak(21.5, DIORAMA.roadY, -26.0, 0.92);

  // Bald Cypress groves softly framing LEFT & RIGHT Mississippi riverfront bends (masks steamboat entry/exit!)
  for (const sx of [-1, 1]) {
    const spots = [
      [sx * 31.2, shoreZ(sx * 31.2) - 0.6, 1.35],
      [sx * 32.3, shoreZ(sx * 32.3) + 1.5, 1.55],
      [sx * 30.0, shoreZ(sx * 30.0) + 1.8, 1.15],
      [sx * 32.4, shoreZ(sx * 32.4) + 10.6, 1.45],
      [sx * 31.4, shoreZ(sx * 31.4) + 11.4, 1.2],
      [sx * 31.8, -10.0, 1.25],
      [sx * 32.0, 1.0, 1.18],
    ];
    for (const [cx, cz, sc] of spots) {
      const baseH = cz > shoreZ(cx) + 0.3 ? DIORAMA.waterY - 0.15 : DIORAMA.roadY;
      addCypress(cx, baseH, cz, sc);
    }
  }

  // Flowering pink Crape Myrtles adding unmistakable Southern color pops!
  addCrapeMyrtle(-2.4, DIORAMA.squareY, -5.2, 0.85);
  addCrapeMyrtle(2.4, DIORAMA.squareY, -0.6, 0.82);
  addCrapeMyrtle(-12.2, DIORAMA.roadY, 12.6, 0.92);
  addCrapeMyrtle(11.8, DIORAMA.roadY, 12.6, 0.92);
  addCrapeMyrtle(-26.8, DIORAMA.roadY, -14.5, 0.85);
  addCrapeMyrtle(27.0, DIORAMA.roadY, -14.0, 0.85);

  // Creamy Magnolias framing Cabildo & Presbytère back gardens & neutral ground
  addMagnolia(-11.4, DIORAMA.sidewalkY, -11.4, 0.78);
  addMagnolia(11.4, DIORAMA.sidewalkY, -11.4, 0.78);
  addMagnolia(-16.0, DIORAMA.roadY, 12.5, 0.82);
  addMagnolia(16.0, DIORAMA.roadY, 12.5, 0.82);
  addMagnolia(-11.0, DIORAMA.roadY, -25.8, 0.9);
  addMagnolia(11.0, DIORAMA.roadY, -25.8, 0.9);

  // Palms tucked into hidden French Quarter courtyards!
  addPalm(-15.5, DIORAMA.sidewalkY, -9.8, 0.92);
  addPalm(-19.8, DIORAMA.sidewalkY, -9.5, 0.85);
  addPalm(17.5, DIORAMA.sidewalkY, -5.8, 0.9);
  addPalm(13.2, DIORAMA.sidewalkY, -3.5, 0.82);
  addPalm(-22.2, DIORAMA.sidewalkY, -11.2, 0.8);

  scene.add(group);

  function update(elapsed) {
    for (const c of swayingCanopies) {
      c.obj.rotation.z = Math.sin(elapsed * 0.9 + c.phase) * c.amp;
      c.obj.rotation.x = Math.cos(elapsed * 0.75 + c.phase) * c.amp * 0.7;
    }
    for (const m of swayingMoss) {
      m.pivot.rotation.z = Math.sin(elapsed * 1.4 + m.phase) * m.amp;
      m.pivot.rotation.x = Math.cos(elapsed * 1.1 + m.phase * 1.3) * m.amp * 0.6;
    }
  }

  return { group, update };
}
