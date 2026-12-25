import * as THREE from 'three';
import {
  BASIN_RADIUS,
  LANDMARKS,
  WATER_LEVEL,
  createRng,
  getTerrainHeight,
  getWaterSDF,
  isClearForNature,
} from '../worldLayout';
import type { WorldMaterials } from '../materials';

export interface NatureResult {
  group: THREE.Group;
  update(elapsed: number): void;
}

/**
 * Generates twisted organic bonsai-like tree trunk & branching limbs via tapered spline tubes.
 */
function buildTwistedTrunk(
  parent: THREE.Object3D,
  points: THREE.Vector3[],
  rStart: number,
  rEnd: number,
  mat: THREE.Material,
  segs = 14
): THREE.Vector3 {
  const curve = new THREE.CatmullRomCurve3(points);
  const geo = new THREE.TubeGeometry(curve, segs, 1, 7, false);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const center = new THREE.Vector3();

  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const rad = rStart + (rEnd - rStart) * Math.pow(t, 0.85);
    curve.getPointAt(t, center);
    for (let j = 0; j <= 7; j++) {
      const idx = i * 8 + j;
      if (idx >= pos.count) break;
      const vx = pos.getX(idx) - center.x;
      const vy = pos.getY(idx) - center.y;
      const vz = pos.getZ(idx) - center.z;
      pos.setXYZ(idx, center.x + vx * rad, center.y + vy * rad, center.z + vz * rad);
    }
  }
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return points[points.length - 1].clone();
}

/** Builds a sculpted layered blossom tree (Peach/Plum Blossom 桃花 or Crimson Maple 红枫) */
function buildBonsaiTree(
  x: number,
  z: number,
  scale: number,
  paletteHexes: string[],
  mats: WorldMaterials,
  rng: () => number,
  swayList: Array<{ obj: THREE.Object3D; phase: number; amp: number }>,
  style: 'blossom' | 'maple' | 'pine'
): THREE.Group {
  const y = getTerrainHeight(x, z);
  const tree = new THREE.Group();
  tree.position.set(x, y - 0.08, z);

  const leanX = (rng() - 0.5) * 0.9 * scale;
  const leanZ = (rng() - 0.5) * 0.9 * scale;
  const h = (style === 'pine' ? 2.5 : 2.35) * scale;

  const trunkPts = [
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(leanX * 0.4, h * 0.38, leanZ * 0.35),
    new THREE.Vector3(-leanX * 0.25, h * 0.72, leanZ * 0.68),
    new THREE.Vector3(leanX * 0.35, h, leanZ * 0.2),
  ];
  buildTwistedTrunk(tree, trunkPts, 0.24 * scale, 0.09 * scale, mats.barkDark);

  const canopyPivot = new THREE.Group();
  canopyPivot.position.set(leanX * 0.25, h * 0.75, leanZ * 0.35);
  tree.add(canopyPivot);
  swayList.push({ obj: canopyPivot, phase: rng() * Math.PI * 2, amp: 0.025 });

  const branchCount = style === 'pine' ? 5 : 4 + Math.floor(rng() * 2);
  for (let b = 0; b < branchCount; b++) {
    const ba = (b / branchCount) * Math.PI * 2 + rng() * 0.5;
    const reach = (style === 'pine' ? 1.45 : 1.05) * scale * (0.75 + rng() * 0.5);
    const by = (0.1 + (b / branchCount) * 0.65) * scale;
    const bPts = [
      new THREE.Vector3(0, by * 0.45, 0),
      new THREE.Vector3(Math.cos(ba) * reach * 0.55, by + 0.16 * scale, Math.sin(ba) * reach * 0.55),
      new THREE.Vector3(Math.cos(ba) * reach, by + (style === 'pine' ? 0.08 : 0.35) * scale, Math.sin(ba) * reach),
    ];
    buildTwistedTrunk(canopyPivot, bPts, 0.09 * scale, 0.03 * scale, mats.barkDark, 8);

    const tip = bPts[bPts.length - 1];
    // Layered cloud-like bonsai foliage/blossom pads
    const puffs = style === 'pine' ? 3 : 4;
    for (let p = 0; p < puffs; p++) {
      const col = new THREE.Color(paletteHexes[Math.floor(rng() * paletteHexes.length)]);
      col.offsetHSL((rng() - 0.5) * 0.02, 0, (rng() - 0.5) * 0.06);
      const puffMat = new THREE.MeshStandardMaterial({
        color: col,
        roughness: style === 'blossom' ? 0.68 : 0.78,
        metalness: 0.0,
      });
      const r = (style === 'pine' ? 0.52 : 0.44) * scale * (0.75 + rng() * 0.42);
      const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), puffMat);
      puff.scale.set(1.25 + rng() * 0.35, style === 'pine' ? 0.46 : 0.72 + rng() * 0.2, 1.2 + rng() * 0.3);
      puff.position.set(
        tip.x + (rng() - 0.5) * 0.62 * scale,
        tip.y + (style === 'pine' ? 0.12 : 0.2) * scale + rng() * 0.2 * scale,
        tip.z + (rng() - 0.5) * 0.62 * scale
      );
      puff.castShadow = true;
      puff.receiveShadow = true;
      canopyPivot.add(puff);
    }
  }

  // Crown apex pad
  const crownMat = new THREE.MeshStandardMaterial({ color: paletteHexes[0], roughness: 0.72 });
  const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(0.62 * scale, 1), crownMat);
  crown.scale.set(1.3, style === 'pine' ? 0.48 : 0.78, 1.2);
  crown.position.set(0, h * 0.38, 0);
  crown.castShadow = true;
  canopyPivot.add(crown);

  return tree;
}

/** Builds a graceful Weeping Willow (垂柳) drooping over the canal bend */
function buildWeepingWillow(
  x: number,
  z: number,
  mats: WorldMaterials,
  rng: () => number,
  swayList: Array<{ obj: THREE.Object3D; phase: number; amp: number }>
): THREE.Group {
  const y = getTerrainHeight(x, z);
  const g = new THREE.Group();
  g.position.set(x, y - 0.1, z);

  // Trunk gracefully arches toward the water (+X direction)
  const tip = buildTwistedTrunk(
    g,
    [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.42, 1.25, 0.12),
      new THREE.Vector3(0.95, 2.38, -0.05),
      new THREE.Vector3(1.25, 2.95, 0.18),
    ],
    0.26,
    0.09,
    mats.barkDark,
    16
  );

  const crown = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.88, 1),
    new THREE.MeshStandardMaterial({ color: '#648b48', roughness: 0.8 })
  );
  crown.scale.set(1.25, 0.65, 1.15);
  crown.position.copy(tip).add(new THREE.Vector3(0, 0.15, 0));
  crown.castShadow = true;
  g.add(crown);

  const curtainMat = new THREE.MeshStandardMaterial({
    color: '#7aa256',
    roughness: 0.76,
    side: THREE.DoubleSide,
  });
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2 + rng() * 0.25;
    const r = 0.45 + rng() * 0.88;
    const strandLen = 1.65 + rng() * 1.15;
    const strandPivot = new THREE.Group();
    strandPivot.position.set(tip.x + Math.cos(a) * r, tip.y + 0.1 + rng() * 0.25, tip.z + Math.sin(a) * r);
    const strand = new THREE.Mesh(new THREE.PlaneGeometry(0.14, strandLen), curtainMat);
    strand.position.y = -strandLen * 0.5;
    strand.rotation.y = a;
    strandPivot.add(strand);
    g.add(strandPivot);
    swayList.push({ obj: strandPivot, phase: rng() * Math.PI * 2, amp: 0.09 + rng() * 0.05 });
  }
  return g;
}

/** Builds an iconic swaying Moso Bamboo grove (竹林) with segmented culms & leafy twigs */
function buildBambooGrove(
  mats: WorldMaterials,
  rng: () => number,
  swayList: Array<{ obj: THREE.Object3D; phase: number; amp: number }>
): THREE.Group {
  const grove = new THREE.Group();
  grove.name = 'BambooGrove';

  const culmMatA = new THREE.MeshStandardMaterial({ color: '#587f44', roughness: 0.42, metalness: 0.05 });
  const culmMatB = new THREE.MeshStandardMaterial({ color: '#6b9450', roughness: 0.44, metalness: 0.04 });
  const nodeMat = new THREE.MeshStandardMaterial({ color: '#3f5c30', roughness: 0.65 });
  const leafMat = new THREE.MeshStandardMaterial({ color: '#4d7a3b', roughness: 0.68, side: THREE.DoubleSide });

  const clusters: Array<[number, number, number]> = [
    [9.2, -9.8, 12],
    [11.4, -7.8, 11],
    [12.2, -4.6, 10],
    [12.2, -1.8, 8],
    [8.4, -10.8, 8],
    [12.8, 0.8, 6],
    [-11.8, -1.8, 7],
    [-10.4, -9.6, 6],
  ];

  for (const [cx, cz, count] of clusters) {
    for (let i = 0; i < count; i++) {
      const bx = cx + (rng() - 0.5) * 2.4;
      const bz = cz + (rng() - 0.5) * 2.4;
      if (Math.hypot(bx, bz) > BASIN_RADIUS - 1.0 || getWaterSDF(bx, bz) < 0.45) continue;
      if (Math.hypot(bx - LANDMARKS.taiChiCenter.x, bz - LANDMARKS.taiChiCenter.z) < 2.2) continue;
      if (Math.hypot(bx - LANDMARKS.moonGate.x, bz - LANDMARKS.moonGate.z) < 1.8) continue;

      const by = getTerrainHeight(bx, bz);
      const height = 3.2 + rng() * 2.45;
      const pivot = new THREE.Group();
      pivot.position.set(bx, by - 0.08, bz);

      const culm = new THREE.Mesh(
        new THREE.CylinderGeometry(0.036, 0.068, height, 6),
        i % 2 === 0 ? culmMatA : culmMatB
      );
      culm.position.y = height * 0.5;
      culm.rotation.z = (rng() - 0.5) * 0.09;
      culm.rotation.x = (rng() - 0.5) * 0.09;
      culm.castShadow = true;
      pivot.add(culm);

      // Nodal rings
      const nodes = 5;
      for (let n = 1; n <= nodes; n++) {
        const ny = (n / (nodes + 0.5)) * height;
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.062 - n * 0.005, 0.012, 4, 8), nodeMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.y = ny;
        pivot.add(ring);
      }

      // Feathery leaf tufts near the upper culm
      const tufts = 3 + Math.floor(rng() * 2);
      for (let t = 0; t < tufts; t++) {
        const ty = height * (0.58 + (t / tufts) * 0.42);
        const ta = rng() * Math.PI * 2;
        const tuft = new THREE.Mesh(new THREE.IcosahedronGeometry(0.28 + rng() * 0.16, 0), leafMat);
        tuft.scale.set(1.65, 0.34, 0.85);
        tuft.position.set(Math.cos(ta) * 0.24, ty, Math.sin(ta) * 0.24);
        tuft.rotation.y = -ta;
        tuft.rotation.z = -0.35;
        tuft.castShadow = true;
        pivot.add(tuft);
      }

      grove.add(pivot);
      swayList.push({ obj: pivot, phase: rng() * Math.PI * 2, amp: 0.032 + rng() * 0.022 });
    }
  }
  return grove;
}

/** Builds sculpted Taihu Garden Rocks (太湖石) with porous organic silhouettes */
function buildTaihuRocks(rng: () => number): THREE.Group {
  const g = new THREE.Group();
  const rockMatA = new THREE.MeshStandardMaterial({ color: '#7e8382', roughness: 0.85, metalness: 0.03 });
  const rockMatB = new THREE.MeshStandardMaterial({ color: '#6b706d', roughness: 0.88, metalness: 0.02 });
  const mossMat = new THREE.MeshStandardMaterial({ color: '#4c6d42', roughness: 0.92 });

  const spots: Array<[number, number, number]> = [
    [-4.1, -3.1, 1.3],
    [-6.9, -4.6, 1.65],
    [-7.1, -2.5, 1.25],
    [3.8, -5.8, 1.25],
    [8.2, 3.8, 1.15],
    [12.8, 7.6, 1.25],
    [-3.1, 6.6, 1.1],
    [-12.6, 2.2, 1.4],
    [3.8, 12.2, 1.25],
    [-5.8, 12.6, 1.45],
    [-1.4, 13.5, 1.15],
    [9.2, 10.6, 1.2],
  ];

  for (const [x, z, sc] of spots) {
    const y = getTerrainHeight(x, z);
    const cluster = new THREE.Group();
    cluster.position.set(x, y - 0.12, z);

    // Tall eccentric vertical scholar stone peak + flanking lobes
    const main = new THREE.Mesh(new THREE.DodecahedronGeometry(0.45 * sc, 1), rockMatA);
    main.scale.set(0.75 + rng() * 0.4, 1.35 + rng() * 0.65, 0.7 + rng() * 0.35);
    main.position.y = 0.42 * sc;
    main.rotation.set((rng() - 0.5) * 0.3, rng() * Math.PI * 2, (rng() - 0.5) * 0.3);
    main.castShadow = true;
    main.receiveShadow = true;
    cluster.add(main);

    const lobe = new THREE.Mesh(new THREE.DodecahedronGeometry(0.32 * sc, 1), rockMatB);
    lobe.scale.set(1.2, 0.85, 0.9);
    lobe.position.set(0.32 * sc, 0.25 * sc, 0.15 * sc);
    lobe.castShadow = true;
    cluster.add(lobe);

    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.24 * sc, 8, 6), mossMat);
    cap.scale.set(1.2, 0.45, 1.0);
    cap.position.set(-0.18 * sc, 0.18 * sc, -0.1 * sc);
    cluster.add(cap);

    g.add(cluster);
  }
  return g;
}

/** Builds floating lotus pads & blooming pink/cream lotus flowers across calm water coves */
function buildLotusesAndReeds(mats: WorldMaterials, rng: () => number): THREE.Group {
  const g = new THREE.Group();
  const lotusSpots: Array<[number, number, boolean]> = [
    // Northeast Koi Cove near Nine-Turn Zigzag Bridge
    [4.4, -1.8, true], [4.9, -2.4, false], [5.8, -2.0, true], [6.4, -3.1, true],
    [7.8, -3.1, false], [8.5, -1.5, true], [8.9, -0.3, true], [9.2, -2.8, false],
    // East Koi Pond margins
    [3.8, -1.9, true], [7.9, 1.2, true], [8.4, 0.4, false], [7.6, 2.0, true],
    [4.4, 1.9, true], [3.1, 1.8, false],
    // West Pool near willow & waterfall
    [-4.2, -1.2, true], [-6.8, -0.9, true], [-7.5, -1.6, false],
    // South moat edges (leaving boat center clear!)
    [-2.4, 8.2, true], [1.8, 8.2, true], [3.2, 8.4, false], [-3.8, 10.6, true],
    [2.8, 10.8, true], [7.8, 7.6, true],
  ];

  const padGeo = new THREE.CircleGeometry(0.38, 18);
  padGeo.rotateX(-Math.PI / 2);

  const petalMatPink = new THREE.MeshStandardMaterial({ color: '#f3adc2', roughness: 0.55, side: THREE.DoubleSide });
  const petalMatCream = new THREE.MeshStandardMaterial({ color: '#faf0e4', roughness: 0.52, side: THREE.DoubleSide });
  const heartMat = new THREE.MeshStandardMaterial({ color: '#f0cb54', roughness: 0.6 });

  for (const [cx, cz, hasFlower] of lotusSpots) {
    if (getWaterSDF(cx, cz) > -0.22) continue;
    const count = 2 + Math.floor(rng() * 3);
    for (let i = 0; i < count; i++) {
      const px = cx + (rng() - 0.5) * 0.9;
      const pz = cz + (rng() - 0.5) * 0.9;
      if (getWaterSDF(px, pz) > -0.18) continue;
      const pad = new THREE.Mesh(padGeo, mats.lotusLeaf);
      const s = 0.65 + rng() * 0.7;
      pad.position.set(px, WATER_LEVEL + 0.025 + i * 0.004, pz);
      pad.scale.setScalar(s);
      pad.rotation.y = rng() * Math.PI * 2;
      pad.receiveShadow = true;
      g.add(pad);
    }

    if (hasFlower) {
      const flower = new THREE.Group();
      flower.position.set(cx, WATER_LEVEL + 0.08, cz);
      const pMat = rng() > 0.35 ? petalMatPink : petalMatCream;
      for (let p = 0; p < 8; p++) {
        const a = (p / 8) * Math.PI * 2;
        const pet = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.22, 5), pMat);
        pet.position.set(Math.cos(a) * 0.09, 0.07, Math.sin(a) * 0.09);
        pet.rotation.z = -Math.cos(a) * 0.72;
        pet.rotation.x = Math.sin(a) * 0.72;
        flower.add(pet);
      }
      const heart = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), heartMat);
      heart.position.y = 0.08;
      flower.add(heart);
      g.add(flower);
    }
  }

  // Shoreline water reeds & cattails
  const reedMat = new THREE.MeshStandardMaterial({ color: '#587842', roughness: 0.85 });
  const catMat = new THREE.MeshStandardMaterial({ color: '#543522', roughness: 0.9 });
  for (let i = 0; i < 65; i++) {
    const rx = (rng() - 0.5) * 28;
    const rz = (rng() - 0.5) * 28;
    if (Math.hypot(rx, rz) > BASIN_RADIUS - 1.1) continue;
    const sdf = getWaterSDF(rx, rz);
    if (sdf < -0.25 || sdf > 0.28) continue;
    if (Math.abs(rx - LANDMARKS.moonBridge.x) < 1.5 && Math.abs(rz) < 3.0) continue;

    const clump = new THREE.Group();
    clump.position.set(rx, Math.max(-0.02, getTerrainHeight(rx, rz)), rz);
    for (let s = 0; s < 3; s++) {
      const h = 0.5 + rng() * 0.45;
      const blade = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.024, h, 4), reedMat);
      blade.position.set((rng() - 0.5) * 0.18, h * 0.45, (rng() - 0.5) * 0.18);
      blade.rotation.z = (rng() - 0.5) * 0.25;
      clump.add(blade);
      if (s === 0 && rng() > 0.55) {
        const cattail = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.14, 6), catMat);
        cattail.position.set(blade.position.x, h * 0.82, blade.position.z);
        clump.add(cattail);
      }
    }
    g.add(clump);
  }
  return g;
}

export function buildNature(mats: WorldMaterials): NatureResult {
  const group = new THREE.Group();
  group.name = 'Nature';
  const rng = createRng(4049);
  const swayList: Array<{ obj: THREE.Object3D; phase: number; amp: number }> = [];

  // Hero curated bonsai & iconic trees framing North Pavilion, South Pavilion, Waterfall & Bridges!
  const pinkBlossoms = ['#f7c6d4', '#f2a4bc', '#ffe6ec', '#ec8fa9'];
  const whiteBlossoms = ['#fbf4f0', '#f4dde4', '#ecd0da'];
  const crimsonMaple = ['#b83226', '#d14b2e', '#94241b', '#e07138'];
  const pineGreens = ['#2f573a', '#3c6a43', '#254730', '#487648'];

  // Dramatic Guest-Welcoming Pine (迎客松) flanking the waterfall & pagoda cliff!
  group.add(buildBonsaiTree(-4.6, -5.6, 1.15, pineGreens, mats, rng, swayList, 'pine'));
  group.add(buildBonsaiTree(-10.4, -6.2, 1.05, pineGreens, mats, rng, swayList, 'pine'));
  group.add(buildBonsaiTree(-6.2, -10.4, 1.12, pineGreens, mats, rng, swayList, 'pine'));
  group.add(buildBonsaiTree(-10.8, 0.4, 0.92, pineGreens, mats, rng, swayList, 'pine'));

  // Romantic blooming Peach & Plum Blossom trees framing 北阁, 南阁, Moon Gate & foreground!
  group.add(buildBonsaiTree(-3.8, -6.9, 1.08, pinkBlossoms, mats, rng, swayList, 'blossom'));
  group.add(buildBonsaiTree(4.6, -5.2, 0.96, whiteBlossoms, mats, rng, swayList, 'blossom'));
  group.add(buildBonsaiTree(13.3, 4.6, 0.9, pinkBlossoms, mats, rng, swayList, 'blossom'));
  group.add(buildBonsaiTree(13.2, -0.35, 0.95, pinkBlossoms, mats, rng, swayList, 'blossom'));
  group.add(buildBonsaiTree(-3.6, 12.2, 1.02, pinkBlossoms, mats, rng, swayList, 'blossom'));
  group.add(buildBonsaiTree(5.2, 12.1, 0.92, whiteBlossoms, mats, rng, swayList, 'blossom'));

  // Rich Crimson Japanese/Chinese Maples for jewel-toned warm contrast!
  group.add(buildBonsaiTree(-4.4, 4.9, 0.94, crimsonMaple, mats, rng, swayList, 'maple'));
  group.add(buildBonsaiTree(1.8, -11.4, 1.12, crimsonMaple, mats, rng, swayList, 'maple'));
  group.add(buildBonsaiTree(8.4, 7.9, 0.95, crimsonMaple, mats, rng, swayList, 'maple'));
  group.add(buildBonsaiTree(-9.8, 9.6, 0.88, crimsonMaple, mats, rng, swayList, 'maple'));

  // Graceful Weeping Willow overhanging the canal bend near Moon Bridge & Boat Dock!
  group.add(buildWeepingWillow(-6.05, 4.35, mats, rng, swayList));
  group.add(buildWeepingWillow(-11.2, -3.4, mats, rng, swayList));

  // Bamboo Grove behind Moon Gate & Northeast hills
  group.add(buildBambooGrove(mats, rng, swayList));

  // Sculpted Taihu Garden Rocks
  group.add(buildTaihuRocks(rng));

  // Floating lotus pads, blooming lotus flowers & shoreline reeds
  group.add(buildLotusesAndReeds(mats, rng));

  // Instanced lush garden shrubs & flowering peony tufts across clear areas
  const shrubGeo = new THREE.DodecahedronGeometry(0.32, 1);
  const shrubMat = new THREE.MeshStandardMaterial({ color: '#466a3f', roughness: 0.84 });
  const shrubSpots: Array<[number, number, number]> = [];
  for (let i = 0; i < 160; i++) {
    const sx = (rng() - 0.5) * 28;
    const sz = (rng() - 0.5) * 28;
    if (!isClearForNature(sx, sz)) continue;
    shrubSpots.push([sx, getTerrainHeight(sx, sz), sz]);
  }
  const shrubInst = new THREE.InstancedMesh(shrubGeo, shrubMat, shrubSpots.length);
  shrubInst.castShadow = true;
  shrubInst.receiveShadow = true;
  const dummy = new THREE.Object3D();
  const cShrub = new THREE.Color();
  shrubSpots.forEach(([sx, sy, sz], i) => {
    dummy.position.set(sx, sy + 0.14, sz);
    dummy.scale.set(0.85 + rng() * 0.75, 0.55 + rng() * 0.45, 0.85 + rng() * 0.75);
    dummy.rotation.y = rng() * Math.PI * 2;
    dummy.updateMatrix();
    shrubInst.setMatrixAt(i, dummy.matrix);
    cShrub.setHex(i % 4 === 0 ? 0x3b5d36 : i % 4 === 1 ? 0x527545 : i % 4 === 2 ? 0x45693d : 0x5e7d4b);
    shrubInst.setColorAt(i, cShrub);
  });
  shrubInst.instanceMatrix.needsUpdate = true;
  if (shrubInst.instanceColor) shrubInst.instanceColor.needsUpdate = true;
  group.add(shrubInst);

  // Tiny scattered blooming peonies / azaleas near courtyards
  const flowerGeo = new THREE.SphereGeometry(0.085, 6, 5);
  const flowerMat = new THREE.MeshStandardMaterial({ color: '#e67594', roughness: 0.55 });
  const flowerInst = new THREE.InstancedMesh(flowerGeo, flowerMat, Math.min(70, shrubSpots.length));
  const fCol = new THREE.Color();
  for (let i = 0; i < flowerInst.count; i++) {
    const [sx, sy, sz] = shrubSpots[i];
    dummy.position.set(sx + (rng() - 0.5) * 0.25, sy + 0.34, sz + (rng() - 0.5) * 0.25);
    dummy.scale.setScalar(0.85 + rng() * 0.65);
    dummy.updateMatrix();
    flowerInst.setMatrixAt(i, dummy.matrix);
    fCol.setHex(i % 3 === 0 ? 0xeb7896 : i % 3 === 1 ? 0xf6c5b8 : 0xd94e5a);
    flowerInst.setColorAt(i, fCol);
  }
  flowerInst.instanceMatrix.needsUpdate = true;
  if (flowerInst.instanceColor) flowerInst.instanceColor.needsUpdate = true;
  group.add(flowerInst);

  return {
    group,
    update(elapsed: number): void {
      for (let i = 0; i < swayList.length; i++) {
        const s = swayList[i];
        s.obj.rotation.z = Math.sin(elapsed * 1.15 + s.phase) * s.amp;
        s.obj.rotation.x = Math.cos(elapsed * 0.85 + s.phase * 1.3) * (s.amp * 0.55);
      }
    },
  };
}
