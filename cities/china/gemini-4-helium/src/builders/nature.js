import * as THREE from 'three';
import { createRng, southBankHeight, PLATEAU_Y, ROAD_Y, riverSouthZ, riverNorthZ } from '../core/terrain.js';

export function buildNature() {
  const group = new THREE.Group();
  group.name = 'subtropical-flora';
  const rng = createRng(55219);

  const barkMat = new THREE.MeshStandardMaterial({ color: 0x4d3a2c, roughness: 0.92 });
  const rootMat = new THREE.MeshStandardMaterial({ color: 0x624c38, roughness: 0.95 });
  const foliageMats = [
    new THREE.MeshStandardMaterial({ color: 0x3b6335, roughness: 0.88 }),
    new THREE.MeshStandardMaterial({ color: 0x4c783f, roughness: 0.86 }),
    new THREE.MeshStandardMaterial({ color: 0x2e522e, roughness: 0.9 }),
  ];
  const flowerMat = new THREE.MeshStandardMaterial({ color: 0xd94c6a, roughness: 0.72 });
  const bambooMat = new THREE.MeshStandardMaterial({ color: 0x5c8c42, roughness: 0.68 });

  const swayTargets = [];

  // Iconic Chongqing Huangjue Banyan Tree (黄葛树) with gnarled trunk, spreading canopy & optional aerial roots!
  function addBanyan(x, y, z, scale = 1.0, withAerialRoots = false) {
    const tree = new THREE.Group();
    tree.position.set(x, y, z);

    const trunkH = 1.85 * scale;
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16 * scale, 0.34 * scale, trunkH, 7),
      barkMat
    );
    trunk.position.y = trunkH * 0.45;
    trunk.rotation.z = (rng() - 0.5) * 0.14;
    trunk.castShadow = true;
    tree.add(trunk);

    // Twisted hanging aerial roots clinging to cliffs!
    if (withAerialRoots) {
      for (let r = 0; r < 4; r++) {
        const root = new THREE.Mesh(
          new THREE.CylinderGeometry(0.03 * scale, 0.045 * scale, 2.6 * scale, 5),
          rootMat
        );
        root.position.set(
          (rng() - 0.5) * 0.8 * scale,
          -0.65 * scale,
          0.32 * scale + rng() * 0.25
        );
        root.rotation.x = 0.22;
        root.rotation.z = (rng() - 0.5) * 0.28;
        tree.add(root);
      }
    }

    const crown = new THREE.Group();
    crown.position.y = trunkH * 0.92;
    const clusters = 5 + Math.floor(rng() * 3);
    for (let i = 0; i < clusters; i++) {
      const mat = foliageMats[Math.floor(rng() * foliageMats.length)];
      const rad = (0.72 + rng() * 0.46) * scale;
      const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(rad, 1), mat);
      puff.scale.set(1.25, 0.68, 1.15);
      const a = (i / clusters) * Math.PI * 2 + rng() * 0.4;
      const dist = i === 0 ? 0 : (0.58 + rng() * 0.45) * scale;
      puff.position.set(
        Math.cos(a) * dist,
        (i === 0 ? 0.52 : 0.18 + rng() * 0.35) * scale,
        Math.sin(a) * dist
      );
      puff.castShadow = true;
      puff.receiveShadow = true;
      crown.add(puff);
    }
    tree.add(crown);
    group.add(tree);
    swayTargets.push({ obj: crown, phase: rng() * Math.PI * 2, amp: 0.025 + rng() * 0.02 });
  }

  // Subtle graceful weeping willow with airy drooping boughs (no mushroom cones!)
  function addWillow(x, y, z, scale = 1.0) {
    const w = new THREE.Group();
    w.position.set(x, y, z);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.09 * scale, 0.2 * scale, 2.0 * scale, 7), barkMat);
    trunk.position.y = 0.95 * scale;
    trunk.rotation.x = 0.16;
    trunk.castShadow = true;
    w.add(trunk);

    const crown = new THREE.Group();
    crown.position.set(0, 2.05 * scale, 0.26 * scale);
    const willowMat = new THREE.MeshStandardMaterial({ color: 0x5c8c48, roughness: 0.85, side: THREE.DoubleSide });
    const willowDarkMat = new THREE.MeshStandardMaterial({ color: 0x457038, roughness: 0.88, side: THREE.DoubleSide });
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.3;
      const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(0.58 * scale, 1), i % 2 === 0 ? willowMat : willowDarkMat);
      puff.scale.set(1.25, 0.62, 1.15);
      puff.position.set(Math.cos(a) * 0.42 * scale, 0.15 * scale, Math.sin(a) * 0.42 * scale);
      puff.castShadow = true;
      crown.add(puff);
    }
    // Airy thin drooping willow curtains around perimeter
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const len = (1.15 + rng() * 0.55) * scale;
      const strand = new THREE.Mesh(new THREE.PlaneGeometry(0.16 * scale, len), willowMat);
      strand.position.set(Math.cos(a) * 0.82 * scale, -len * 0.35 + 0.1 * scale, Math.sin(a) * 0.82 * scale);
      strand.rotation.y = a + Math.PI * 0.5;
      strand.rotation.x = 0.12;
      crown.add(strand);
    }
    w.add(crown);
    group.add(w);
    swayTargets.push({ obj: crown, phase: rng() * Math.PI * 2, amp: 0.048 });
  }

  // Slender bamboo grove clump
  function addBambooClump(x, y, z) {
    const clump = new THREE.Group();
    clump.position.set(x, y, z);
    const stalks = 6;
    for (let i = 0; i < stalks; i++) {
      const h = 2.4 + rng() * 1.4;
      const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.055, h, 5), bambooMat);
      stalk.position.set((rng() - 0.5) * 0.9, h * 0.5, (rng() - 0.5) * 0.9);
      stalk.rotation.z = (rng() - 0.5) * 0.12;
      stalk.rotation.x = (rng() - 0.5) * 0.12;
      clump.add(stalk);

      const leaf = new THREE.Mesh(new THREE.DodecahedronGeometry(0.32, 0), foliageMats[1]);
      leaf.scale.set(1.4, 0.45, 0.9);
      leaf.position.set(stalk.position.x, h - 0.15, stalk.position.z);
      clump.add(leaf);
    }
    group.add(clump);
    swayTargets.push({ obj: clump, phase: rng() * Math.PI * 2, amp: 0.032 });
  }

  // === Place Huangjue Banyans along Yuzhong Plateau & Cliff Pockets (grounded firmly!) ===
  const cliffTrees = [
    [-27.5, PLATEAU_Y, -10.4, 1.12, false],
    [-25.2, PLATEAU_Y, -10.6, 0.9, false],
    [-13.4, PLATEAU_Y, -11.0, 1.05, false],
    [-7.1, 11.45, -8.8, 0.92, false],  // Grounded on Hongyadong rooftop edge
    [9.8, 11.45, -8.6, 0.98, false],   // Grounded on Hongyadong East corner
    [11.8, PLATEAU_Y, -10.4, 1.15, false],
    [19.0, PLATEAU_Y, -9.8, 1.05, false],
    [26.2, PLATEAU_Y, -10.2, 1.18, false],
    // Street-level banyans along Binjiang Road edges (kept clear of road & bridge!)
    [-14.6, ROAD_Y, riverNorthZ(-14.6) - 5.4, 0.78, false],
    [11.2, ROAD_Y, riverNorthZ(11.2) - 5.6, 0.85, false],
    [20.2, ROAD_Y, riverNorthZ(20.2) - 5.5, 0.82, false],
    [27.2, ROAD_Y, riverNorthZ(27.2) - 5.6, 0.9, false],
    // Jiefangbei plaza framing trees
    [-5.4, PLATEAU_Y, -13.6, 0.85, false],
    [4.6, PLATEAU_Y, -14.2, 0.88, false],
    [-5.0, PLATEAU_Y, -17.0, 0.78, false],
    [4.4, PLATEAU_Y, -17.4, 0.82, false],
  ];
  for (const [x, y, z, s, roots] of cliffTrees) {
    addBanyan(x, y, z, s, roots);
  }

  // === Place South Bank (Nan'an) Trees & Bamboo — keeping Center Front open for Hero View! ===
  const southTrees = [
    [-26.5, 20.4, 1.15],
    [-24.2, 18.2, 0.9],
    [-17.2, 22.0, 0.95],
    [-14.5, 19.8, 0.88],
    [20.8, 22.2, 0.95],
    [28.2, 18.6, 1.05],
    [28.4, 21.8, 0.9],
  ];
  for (const [x, z, s] of southTrees) {
    const y = Math.max(1.05, southBankHeight(x, z));
    addBanyan(x, y, z, s, false);
  }

  // Willows gently framing the wooden river dock
  addWillow(-6.6, Math.max(1.08, southBankHeight(-6.6, riverSouthZ(-6.6) + 1.4)), riverSouthZ(-6.6) + 1.4, 1.08);
  addWillow(6.5, Math.max(1.08, southBankHeight(6.5, riverSouthZ(6.5) + 1.5)), riverSouthZ(6.5) + 1.5, 0.96);

  // Bamboo clumps around Yikeshu knoll & East slope
  addBambooClump(-18.6, southBankHeight(-18.6, 18.6), 18.6);
  addBambooClump(-23.8, southBankHeight(-23.8, 22.6), 22.6);
  addBambooClump(21.4, southBankHeight(21.4, 18.0), 18.0);
  addBambooClump(-14.2, PLATEAU_Y, -10.9);

  // Crimson Bougainvillea / Camellia flowering shrub beds along South Plaza & Hongyadong rooftop!
  const shrubCoords = [
    [-5.8, 11.55, -4.1], [8.8, 11.55, -4.1],
    [-8.6, 1.25, 19.4], [-4.5, 1.25, 20.6], [2.4, 1.25, 20.4], [5.8, 1.25, 19.6],
    [-19.2, 4.55, 22.5], [-22.8, 4.55, 19.0],
    [22.4, 4.25, 21.5], [27.0, 4.25, 21.4],
  ];
  for (const [bx, by, bz] of shrubCoords) {
    const base = new THREE.Mesh(new THREE.DodecahedronGeometry(0.45, 0), foliageMats[0]);
    base.scale.set(1.3, 0.65, 1.1);
    base.position.set(bx, by + 0.16, bz);
    base.castShadow = true;
    group.add(base);
    for (let k = 0; k < 3; k++) {
      const bloom = new THREE.Mesh(new THREE.SphereGeometry(0.14, 6, 6), flowerMat);
      bloom.position.set(bx + (rng() - 0.5) * 0.6, by + 0.36 + rng() * 0.12, bz + (rng() - 0.5) * 0.45);
      group.add(bloom);
    }
  }

  function update(elapsed) {
    for (const st of swayTargets) {
      st.obj.rotation.z = Math.sin(elapsed * 1.15 + st.phase) * st.amp;
      st.obj.rotation.x = Math.cos(elapsed * 0.85 + st.phase * 1.3) * st.amp * 0.6;
    }
  }

  return { group, update };
}
