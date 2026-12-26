import * as THREE from 'three';
import { getTerrainHeight } from '../terrainData';

export interface VegetationHandle {
  group: THREE.Group;
  update: (time: number) => void;
}

interface SwayItem {
  crown: THREE.Object3D;
  phase: number;
  amp: number;
}

/**
 * Builds lush subtropical Chongqing hillside vegetation:
 * - Iconic gnarled Huangjue Banyan Trees (黄桷树) with exposed cliff-gripping roots
 * - Terraced lush mountain canopies & riverside shade trees
 * - Bamboo clusters & mossy cliff shrubs
 * All swaying gently in the mountain river breeze!
 */
export function buildVegetation(): VegetationHandle {
  const group = new THREE.Group();
  group.name = 'ChongqingVegetation';

  const barkMat = new THREE.MeshStandardMaterial({ color: '#4d3726', roughness: 0.92 });
  const leafMats = [
    new THREE.MeshStandardMaterial({ color: '#2b5e36', roughness: 0.82 }),
    new THREE.MeshStandardMaterial({ color: '#39733f', roughness: 0.8 }),
    new THREE.MeshStandardMaterial({ color: '#498544', roughness: 0.78 }),
    new THREE.MeshStandardMaterial({ color: '#264d32', roughness: 0.84 }),
  ];
  const bambooMat = new THREE.MeshStandardMaterial({ color: '#588c42', roughness: 0.72 });

  const swayItems: SwayItem[] = [];
  const sphereGeo = new THREE.IcosahedronGeometry(1, 1);

  /**
   * Iconic Chongqing Huangjue Banyan Tree (黄桷树) with wide spreading umbrella canopy
   * and dramatic buttress/aerial roots gripping the stone walls!
   */
  const addBanyanTree = (x: number, z: number, scale = 1.0, overrideY?: number) => {
    const y = overrideY ?? getTerrainHeight(x, z);
    const tree = new THREE.Group();
    tree.position.set(x, y - 0.08, z);

    // Gnarled spreading trunk
    const trunkH = 1.35 * scale;
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11 * scale, 0.22 * scale, trunkH, 7),
      barkMat
    );
    trunk.position.y = trunkH * 0.5;
    trunk.rotation.z = 0.06;
    trunk.castShadow = true;
    tree.add(trunk);

    // 4 gnarled gripping buttress/aerial roots draping down onto rocks/retaining walls
    for (let r = 0; r < 4; r++) {
      const a = (r / 4) * Math.PI * 2 + x * 0.3;
      const root = new THREE.Mesh(
        new THREE.CylinderGeometry(0.03 * scale, 0.06 * scale, 0.85 * scale, 5),
        barkMat
      );
      root.position.set(Math.cos(a) * 0.24 * scale, 0.22 * scale, Math.sin(a) * 0.24 * scale);
      root.rotation.z = -Math.cos(a) * 0.65;
      root.rotation.x = Math.sin(a) * 0.65;
      tree.add(root);
    }

    // Lush spreading multi-puff banyan crown that sways gently
    const crown = new THREE.Group();
    crown.position.y = trunkH * 0.92;

    const puffs: [number, number, number, number, number][] = [
      [0, 0.45, 0, 0.95, 0],
      [-0.65, 0.22, 0.25, 0.68, 1],
      [0.68, 0.26, -0.18, 0.72, 2],
      [0.12, 0.2, 0.62, 0.65, 1],
      [-0.25, 0.24, -0.58, 0.62, 3],
      [0.25, 0.72, 0.12, 0.6, 2],
    ];
    for (const [px, py, pz, pr, mIdx] of puffs) {
      const puff = new THREE.Mesh(sphereGeo, leafMats[mIdx]);
      puff.position.set(px * scale, py * scale, pz * scale);
      puff.scale.set(pr * scale * 1.15, pr * scale * 0.72, pr * scale * 1.1);
      puff.castShadow = true;
      puff.receiveShadow = true;
      crown.add(puff);
    }

    tree.add(crown);
    group.add(tree);
    swayItems.push({ crown, phase: x * 0.7 + z * 0.5, amp: 0.025 });
  };

  /**
   * Compact hillside subtropical tree for cliffs, embankments & parks
   */
  const addHillTree = (x: number, z: number, scale = 0.8) => {
    const y = getTerrainHeight(x, z);
    if (y < 0.35) return;
    const tree = new THREE.Group();
    tree.position.set(x, y - 0.08, z);

    const h = 0.85 * scale;
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05 * scale, 0.09 * scale, h, 5),
      barkMat
    );
    trunk.position.y = h * 0.5;
    tree.add(trunk);

    const crown = new THREE.Group();
    crown.position.y = h * 0.9;
    const mIdx = Math.abs(Math.floor(x * 7 + z * 13)) % leafMats.length;
    const c1 = new THREE.Mesh(sphereGeo, leafMats[mIdx]);
    c1.scale.set(0.58 * scale, 0.52 * scale, 0.56 * scale);
    c1.position.y = 0.26 * scale;
    c1.castShadow = true;
    c1.receiveShadow = true;
    crown.add(c1);

    const c2 = new THREE.Mesh(sphereGeo, leafMats[(mIdx + 1) % leafMats.length]);
    c2.scale.set(0.42 * scale, 0.38 * scale, 0.42 * scale);
    c2.position.set(0.24 * scale, 0.44 * scale, -0.14 * scale);
    crown.add(c2);

    tree.add(crown);
    group.add(tree);
    swayItems.push({ crown, phase: x * 1.1 - z * 0.8, amp: 0.032 });
  };

  /**
   * Slender Sichuan/Chongqing bamboo grove tucked along cliff walls
   */
  const addBambooCluster = (x: number, z: number) => {
    const y = getTerrainHeight(x, z);
    if (y < 0.4) return;
    const cluster = new THREE.Group();
    cluster.position.set(x, y - 0.05, z);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const h = 1.2 + (i % 3) * 0.35;
      const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.035, h, 5), bambooMat);
      stalk.position.set(Math.cos(a) * 0.16, h * 0.5, Math.sin(a) * 0.16);
      stalk.rotation.z = (i - 2) * 0.06;
      cluster.add(stalk);

      const tuft = new THREE.Mesh(sphereGeo, leafMats[2]);
      tuft.scale.set(0.22, 0.14, 0.22);
      tuft.position.set(Math.cos(a) * 0.2, h, Math.sin(a) * 0.2);
      cluster.add(tuft);
    }
    group.add(cluster);
    swayItems.push({ crown: cluster, phase: x * 1.4, amp: 0.035 });
  };

  // --- 1. Signature Huangjue Banyan Trees ---
  // Shading the Mahjong & Teahouse Courtyard (iconic Chongqing scene!)
  addBanyanTree(-4.2, 7.8, 1.18, 4.8);
  // Clinging right to the Old Quarter stone wall beside the Shancheng Staircase!
  addBanyanTree(2.9, 5.2, 0.92, 6.2);
  // Framing the bluff between Monorail Tunnel & Hongyadong
  addBanyanTree(-1.8, -3.8, 1.05);
  addBanyanTree(6.3, -4.4, 0.95);
  // Perched atop Nan'an South Bank beside the Cableway & Pavilion!
  addBanyanTree(13.4, 17.6, 1.15);
  addBanyanTree(16.9, 17.8, 0.95);
  addBanyanTree(7.8, 18.2, 0.9);
  // Shading Liziba hillside & spiral viaduct green slopes
  addBanyanTree(-17.8, -4.2, 1.0);
  addBanyanTree(-10.2, -4.4, 0.92);
  addBanyanTree(-15.6, 5.9, 1.1); // Right inside the lush hollow center of the spiral viaduct!

  // --- 2. Lush Subtropical Hillside & Embankment Trees ---
  const hillTreeSpots: [number, number, number][] = [
    // West hillside & cliff pockets
    [-24.2, -4.4, 0.85],
    [-20.8, -4.4, 0.78],
    [-11.8, -4.4, 0.72],
    [-6.6, -4.6, 0.88],
    [-5.2, -3.9, 0.82],
    [-3.2, -4.5, 0.75],
    [-24.0, 4.2, 0.92],
    [-20.5, 3.8, 0.84],
    [-19.6, 7.6, 0.88],
    [-12.2, 9.1, 0.72],
    [-9.8, 8.6, 0.82],
    [-6.2, 9.2, 0.75],
    [-4.2, 9.2, 0.72],
    [0.2, 9.1, 0.78],
    [3.6, 9.0, 0.76],
    [5.2, 8.8, 0.72],
    // Between Qiansimen Bridge & Raffles City bluff + eastern rocky slopes
    [10.2, -3.5, 0.92],
    [10.4, -1.2, 0.85],
    [10.4, 4.2, 0.88],
    [9.4, 6.8, 0.92],
    [8.6, 5.2, 0.95],
    [10.1, 6.1, 0.86],
    [11.4, 6.6, 0.82],
    [12.8, 5.8, 0.78],
    [8.2, 8.0, 0.76],
    [9.6, 8.2, 0.78],
    [11.6, 5.0, 0.72],
    [14.0, 5.6, 0.74],
    [15.4, 4.4, 0.72],
    [12.4, -4.4, 0.76],
    [14.2, -4.0, 0.72],
    // Upper plateau green accents
    [-4.2, -0.6, 0.72],
    [-4.2, 2.2, 0.75],
    [7.8, 2.4, 0.75],
    // North Bank (Jiangbei) riverside park promenade
    [-23.5, -15.8, 0.82],
    [-19.5, -15.7, 0.78],
    [-15.2, -15.6, 0.85],
    [-11.0, -15.8, 0.76],
    [-6.8, -15.8, 0.84],
    [-2.5, -15.6, 0.8],
    [1.8, -15.6, 0.85],
    [5.5, -15.8, 0.78],
    [11.4, -16.2, 0.88],
    [13.8, -17.4, 0.82],
    // Nan'an South Bank rocky slopes
    [6.0, 18.8, 0.76],
    [9.2, 19.0, 0.82],
    [12.4, 19.1, 0.8],
    [14.4, 17.2, 0.72],
    [17.8, 19.0, 0.75],
  ];

  for (const [tx, tz, sc] of hillTreeSpots) {
    addHillTree(tx, tz, sc);
  }

  // --- 3. Bamboo Groves along Old Quarter & Cliff Slopes ---
  const bambooSpots: [number, number][] = [
    [-5.9, 6.8],
    [5.4, 6.2],
    [-2.2, 4.6],
    [4.6, 4.6],
    [14.2, 18.8],
    [-7.2, -2.5],
  ];
  for (const [bx, bz] of bambooSpots) {
    addBambooCluster(bx, bz);
  }

  return {
    group,
    update(time) {
      for (const item of swayItems) {
        item.crown.rotation.z = Math.sin(time * 1.35 + item.phase) * item.amp;
        item.crown.rotation.x = Math.cos(time * 1.05 + item.phase * 0.7) * item.amp * 0.6;
      }
    },
  };
}
