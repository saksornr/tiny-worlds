import * as THREE from 'three';
import {
  LANDMARKS,
  WATER_LEVEL,
  getTerrainHeight,
  getWaterSDF,
} from './terrainMath';

export interface NatureSystem {
  group: THREE.Group;
  blossomOrigins: THREE.Vector3[];
  update: (time: number, dt: number) => void;
}

interface SwayItem {
  obj: THREE.Object3D;
  baseRotX: number;
  baseRotZ: number;
  speed: number;
  amp: number;
  phase: number;
}

interface BobbingLotus {
  obj: THREE.Object3D;
  baseY: number;
  phase: number;
}

/**
 * Deterministic seeded pseudo-random helper so the handcrafted miniature layout
 * stays compositionally balanced on every reload.
 */
function createRng(seedInit: number) {
  let s = seedInit >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * Creates a weathered, fluted Taihu limestone scholar rock geometry.
 */
function createScholarRockGeometry(
  radius: number,
  seed: number,
  stretchY = 1.35
): THREE.BufferGeometry {
  const geom = new THREE.IcosahedronGeometry(radius, 2);
  const pos = geom.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const n1 = Math.sin(v.x * 3.8 + seed) * Math.cos(v.y * 2.9 - seed * 0.7) * Math.sin(v.z * 3.5 + seed * 1.3);
    const n2 = Math.sin(v.x * 7.2 - v.z * 6.5 + seed * 2.1) * 0.5;
    const strata = Math.sin(v.y * 9.0 + seed) * 0.12;
    const scale = 1 + n1 * 0.28 + n2 * 0.14 + strata;
    v.multiplyScalar(scale);
    v.y *= stretchY;
    // Slight organic waist pinch for sculptural Taihu silhouette
    const waist = 1 - 0.18 * Math.exp(-v.y * v.y * 3.5);
    v.x *= waist;
    v.z *= waist;
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geom.computeVertexNormals();
  return geom;
}

/**
 * Creates a circular lily pad with an authentic V-notch cutout.
 */
function createLilyPadGeometry(radius = 0.28): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  const notch = 0.36;
  shape.moveTo(0, 0);
  shape.absarc(0, 0, radius, notch, Math.PI * 2 - notch, false);
  shape.lineTo(0, 0);
  const geom = new THREE.ShapeGeometry(shape, 18);
  geom.rotateX(-Math.PI / 2);
  return geom;
}

export function buildNatureSystem(): NatureSystem {
  const group = new THREE.Group();
  group.name = 'NatureAndGardens';

  const rand = createRng(202608);
  const swayItems: SwayItem[] = [];
  const bobbingLotuses: BobbingLotus[] = [];
  const blossomOrigins: THREE.Vector3[] = [];

  // Shared handcrafted materials
  const barkMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#4a352a'),
    roughness: 0.9,
    metalness: 0.03,
  });

  const darkBarkMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#3a2722'),
    roughness: 0.88,
    metalness: 0.04,
  });

  const rockMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#7f847f'),
    roughness: 0.88,
    metalness: 0.05,
    flatShading: true,
  });

  const mossyRockMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#6a7a68'),
    roughness: 0.86,
    metalness: 0.04,
    flatShading: true,
  });

  const taihuPaleMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#9ea29a'),
    roughness: 0.8,
    metalness: 0.06,
    flatShading: true,
  });

  const pineMats = [
    new THREE.MeshStandardMaterial({ color: '#244a34', roughness: 0.85, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: '#316140', roughness: 0.82, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: '#42774c', roughness: 0.8, flatShading: true }),
  ];

  const blossomMats = [
    new THREE.MeshStandardMaterial({ color: '#f7b2c4', roughness: 0.78, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: '#ee88a4', roughness: 0.76, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: '#ffe0ea', roughness: 0.78, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: '#db6588', roughness: 0.78, flatShading: true }),
  ];

  const willowLeafMat = new THREE.MeshStandardMaterial({
    color: '#6b9a52',
    roughness: 0.8,
    side: THREE.DoubleSide,
  });

  const willowCrownMat = new THREE.MeshStandardMaterial({
    color: '#5a8b48',
    roughness: 0.84,
    flatShading: true,
  });

  const bambooCulmMat = new THREE.MeshStandardMaterial({
    color: '#5b8a42',
    roughness: 0.48,
    metalness: 0.06,
  });

  const bambooNodeMat = new THREE.MeshStandardMaterial({
    color: '#8aa862',
    roughness: 0.55,
  });

  const bambooLeafMat = new THREE.MeshStandardMaterial({
    color: '#4c8241',
    roughness: 0.72,
    side: THREE.DoubleSide,
  });

  const lilyPadMat = new THREE.MeshStandardMaterial({
    color: '#3c7a49',
    roughness: 0.58,
    side: THREE.DoubleSide,
  });

  const lotusPinkMat = new THREE.MeshStandardMaterial({
    color: '#f79ab6',
    emissive: '#38121e',
    emissiveIntensity: 0.25,
    roughness: 0.52,
    side: THREE.DoubleSide,
  });

  const lotusWhiteMat = new THREE.MeshStandardMaterial({
    color: '#fff2f4',
    emissive: '#302422',
    emissiveIntensity: 0.2,
    roughness: 0.5,
    side: THREE.DoubleSide,
  });

  const lotusGoldMat = new THREE.MeshStandardMaterial({
    color: '#f5c84c',
    roughness: 0.45,
  });

  const ceramicMat = new THREE.MeshStandardMaterial({
    color: '#4f7a7c',
    roughness: 0.28,
    metalness: 0.14,
  });

  const stoneFurnitureMat = new THREE.MeshStandardMaterial({
    color: '#bbb5a8',
    roughness: 0.78,
  });

  // ============================================================================
  // 1. SCULPTED CHINESE BONSAI & ANCIENT PINE TREES (迎客松 / 盆景松)
  // ============================================================================
  const buildBonsaiPine = (
    x: number,
    z: number,
    scale = 1.0,
    leanDirX = 0.45,
    leanDirZ = 0.3,
    fixedY?: number
  ) => {
    const y = fixedY ?? getTerrainHeight(x, z);
    const tree = new THREE.Group();
    tree.position.set(x, y - 0.06, z);

    // Gnarled curving main trunk
    const trunkPts = [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(leanDirX * 0.35 * scale, 0.75 * scale, leanDirZ * 0.25 * scale),
      new THREE.Vector3(-leanDirX * 0.15 * scale, 1.55 * scale, leanDirZ * 0.45 * scale),
      new THREE.Vector3(leanDirX * 0.55 * scale, 2.3 * scale, leanDirZ * 0.65 * scale),
    ];
    const trunkCurve = new THREE.CatmullRomCurve3(trunkPts);
    const trunkMesh = new THREE.Mesh(
      new THREE.TubeGeometry(trunkCurve, 14, 0.12 * scale, 7, false),
      barkMat
    );
    trunkMesh.castShadow = true;
    trunkMesh.receiveShadow = true;
    tree.add(trunkMesh);

    // Sculpted horizontal bonsai cloud-pad helper (云片)
    const addCloudPad = (cx: number, cy: number, cz: number, rad: number, matIdx: number) => {
      const padGroup = new THREE.Group();
      padGroup.position.set(cx, cy, cz);
      const puffs = 4 + Math.floor(rand() * 3);
      for (let i = 0; i < puffs; i++) {
        const a = (i / puffs) * Math.PI * 2 + rand() * 0.6;
        const r = i === 0 ? 0 : rad * (0.45 + rand() * 0.35);
        const puff = new THREE.Mesh(
          new THREE.DodecahedronGeometry(rad * (0.58 + rand() * 0.24), 1),
          pineMats[(matIdx + i) % pineMats.length]
        );
        puff.scale.set(1.25, 0.42, 1.15);
        puff.position.set(Math.cos(a) * r, (rand() - 0.3) * rad * 0.22, Math.sin(a) * r);
        puff.castShadow = true;
        puff.receiveShadow = true;
        padGroup.add(puff);
      }
      tree.add(padGroup);
      swayItems.push({
        obj: padGroup,
        baseRotX: 0,
        baseRotZ: 0,
        speed: 0.9 + rand() * 0.4,
        amp: 0.025,
        phase: rand() * 6.28,
      });
    };

    // Add 3–4 sweeping horizontal limbs with tiered bonsai needle pads
    const limbSpecs: [number, number, number, number, number][] = [
      [0.45, leanDirX * 1.15, 1.32, leanDirZ * 0.95, 0.68],
      [0.65, -leanDirX * 0.85, 1.78, -leanDirZ * 0.4, 0.62],
      [0.85, leanDirX * 1.05, 2.15, leanDirZ * 0.35, 0.56],
      [1.0, leanDirX * 0.55, 2.52, leanDirZ * 0.65, 0.76],
    ];

    limbSpecs.forEach(([t, ex, ey, ez, padR], idx) => {
      const start = trunkCurve.getPoint(t);
      const mid = new THREE.Vector3(
        (start.x + ex * scale) * 0.5,
        start.y + 0.16 * scale,
        (start.z + ez * scale) * 0.5
      );
      const end = new THREE.Vector3(ex * scale, ey * scale, ez * scale);
      const bCurve = new THREE.CatmullRomCurve3([start, mid, end]);
      const branch = new THREE.Mesh(
        new THREE.TubeGeometry(bCurve, 8, 0.055 * scale, 6, false),
        barkMat
      );
      branch.castShadow = true;
      tree.add(branch);
      addCloudPad(end.x, end.y + 0.08 * scale, end.z, padR * scale, idx);
    });

    group.add(tree);
  };

  // Hero Welcoming Pine (迎客松) leaning dramatically over the NW waterfall cliff!
  buildBonsaiPine(-8.2, -8.35, 1.15, 0.95, 0.85);
  buildBonsaiPine(-11.4, -8.6, 1.05, 0.5, 0.4);
  buildBonsaiPine(-4.5, -9.8, 1.12, -0.4, 0.55);
  buildBonsaiPine(4.1, -10.1, 1.08, 0.35, 0.45);
  buildBonsaiPine(-2.4, -11.4, 1.2, 0.25, 0.5);
  // Miniature Bonsai Pine on the Lotus Islet!
  buildBonsaiPine(LANDMARKS.lotusIslet.x + 0.45, LANDMARKS.lotusIslet.z + 0.4, 0.62, -0.7, -0.4);
  // Framing pines near edges
  buildBonsaiPine(-11.8, -2.5, 0.96, 0.65, 0.35);
  buildBonsaiPine(12.2, 11.4, 0.92, -0.55, -0.45);
  buildBonsaiPine(-5.4, 12.2, 0.85, 0.45, -0.35);

  // ============================================================================
  // 2. BLOSSOMING PEACH & PLUM TREES (桃花 / 梅花)
  // ============================================================================
  const buildBlossomTree = (x: number, z: number, scale = 1.0) => {
    const y = getTerrainHeight(x, z);
    const tree = new THREE.Group();
    tree.position.set(x, y - 0.05, z);

    const leanX = (rand() - 0.5) * 0.6;
    const leanZ = (rand() - 0.5) * 0.6;
    const tCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(leanX * 0.4 * scale, 0.72 * scale, leanZ * 0.4 * scale),
      new THREE.Vector3(leanX * 0.7 * scale, 1.48 * scale, leanZ * 0.7 * scale),
    ]);
    const trunk = new THREE.Mesh(
      new THREE.TubeGeometry(tCurve, 10, 0.1 * scale, 7, false),
      darkBarkMat
    );
    trunk.castShadow = true;
    tree.add(trunk);

    const canopyGroup = new THREE.Group();
    const branchCount = 5;
    for (let i = 0; i < branchCount; i++) {
      const a = (i / branchCount) * Math.PI * 2 + rand() * 0.5;
      const dist = (0.75 + rand() * 0.45) * scale;
      const start = tCurve.getPoint(0.65 + rand() * 0.35);
      const end = new THREE.Vector3(
        start.x + Math.cos(a) * dist,
        start.y + (0.45 + rand() * 0.45) * scale,
        start.z + Math.sin(a) * dist
      );
      const bCurve = new THREE.CatmullRomCurve3([
        start,
        start.clone().lerp(end, 0.5).add(new THREE.Vector3(0, 0.18 * scale, 0)),
        end,
      ]);
      const branch = new THREE.Mesh(
        new THREE.TubeGeometry(bCurve, 7, 0.045 * scale, 5, false),
        darkBarkMat
      );
      branch.castShadow = true;
      canopyGroup.add(branch);

      // Intricate airy multi-layered cherry/peach blossom spray clusters (instead of large smooth blobs!)
      const clusters = 9;
      for (let c = 0; c < clusters; c++) {
        const rad = (0.14 + rand() * 0.14) * scale;
        const puff = new THREE.Mesh(
          new THREE.DodecahedronGeometry(rad, 0),
          blossomMats[Math.floor(rand() * blossomMats.length)]
        );
        puff.position.set(
          end.x + (rand() - 0.5) * 0.78 * scale,
          end.y + (rand() - 0.35) * 0.44 * scale,
          end.z + (rand() - 0.5) * 0.78 * scale
        );
        puff.rotation.set(rand() * 3, rand() * 3, rand() * 3);
        puff.scale.set(1.25, 0.72, 1.15);
        puff.castShadow = true;
        puff.receiveShadow = true;
        canopyGroup.add(puff);
      }
    }

    // Airy layered top blossom sprays
    const topPos = tCurve.getPoint(1);
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2 + rand() * 0.5;
      const r = (0.18 + rand() * 0.45) * scale;
      const crown = new THREE.Mesh(
        new THREE.DodecahedronGeometry((0.18 + rand() * 0.12) * scale, 0),
        blossomMats[k % blossomMats.length]
      );
      crown.position.set(
        topPos.x + Math.cos(a) * r,
        topPos.y + (0.45 + rand() * 0.34) * scale,
        topPos.z + Math.sin(a) * r
      );
      crown.scale.set(1.2, 0.68, 1.2);
      crown.rotation.set(rand() * 3, rand() * 3, 0);
      crown.castShadow = true;
      canopyGroup.add(crown);
    }

    tree.add(canopyGroup);
    swayItems.push({
      obj: canopyGroup,
      baseRotX: 0,
      baseRotZ: 0,
      speed: 1.1 + rand() * 0.4,
      amp: 0.032,
      phase: rand() * 6.28,
    });

    blossomOrigins.push(new THREE.Vector3(x, y + 1.9 * scale, z));
    group.add(tree);
  };

  // Blossoming Peach & Plum Trees in scenic focal spots
  buildBlossomTree(-11.2, 10.6, 1.12); // SW Peach Orchard centerpiece
  buildBlossomTree(-9.6, 12.1, 0.94);
  buildBlossomTree(-12.3, 8.3, 0.88);
  buildBlossomTree(6.8, -10.5, 1.05);  // Plum tree inside NE Zen Courtyard!
  buildBlossomTree(-4.2, 3.6, 0.92);   // Blossoming peach beside South Pavilion
  buildBlossomTree(-3.4, -5.8, 0.95);  // Framing the North Pavilion west stairs
  buildBlossomTree(3.1, -5.5, 0.88);   // Framing the North Pavilion east stairs
  buildBlossomTree(3.5, 12.2, 0.9);    // Framing Southern Plaza

  // ============================================================================
  // 3. WEEPING WILLOWS (垂柳) ALONG THE CANAL & LOTUS POND BANKS
  // ============================================================================
  const buildWeepingWillow = (x: number, z: number, leanTowardX: number, leanTowardZ: number, scale = 1.0) => {
    const y = getTerrainHeight(x, z);
    const willow = new THREE.Group();
    willow.position.set(x, y - 0.06, z);

    const dx = leanTowardX - x;
    const dz = leanTowardZ - z;
    const dLen = Math.hypot(dx, dz) || 1;
    const nx = dx / dLen;
    const nz = dz / dLen;

    const tCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(nx * 0.35 * scale, 0.95 * scale, nz * 0.35 * scale),
      new THREE.Vector3(nx * 0.82 * scale, 1.95 * scale, nz * 0.82 * scale),
    ]);
    const trunk = new THREE.Mesh(
      new THREE.TubeGeometry(tCurve, 10, 0.11 * scale, 7, false),
      barkMat
    );
    trunk.castShadow = true;
    willow.add(trunk);

    const top = tCurve.getPoint(1);

    // Feathery layered willow upper foliage clusters (delicate faceted tufts)
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + rand() * 0.3;
      const rad = (0.28 + rand() * 0.55) * scale;
      const puff = new THREE.Mesh(
        new THREE.DodecahedronGeometry((0.26 + rand() * 0.14) * scale, 0),
        i % 3 === 0 ? pineMats[2] : willowCrownMat
      );
      puff.position.set(
        top.x + Math.cos(a) * rad,
        top.y + 0.16 * scale + (rand() - 0.4) * 0.32 * scale,
        top.z + Math.sin(a) * rad
      );
      puff.rotation.set(rand() * 3, rand() * 3, 0);
      puff.scale.set(1.3, 0.62, 1.25);
      puff.castShadow = true;
      willow.add(puff);
    }

    // Fuller hanging curtains of slender swaying willow vines (柳条)
    const strandGeom = new THREE.ConeGeometry(0.052 * scale, 1.65 * scale, 4);
    strandGeom.rotateX(Math.PI);
    strandGeom.translate(0, -0.82 * scale, 0);

    for (let i = 0; i < 32; i++) {
      const a = (i / 32) * Math.PI * 2 + rand() * 0.25;
      const r = (0.32 + rand() * 0.78) * scale;
      const strand = new THREE.Mesh(strandGeom, willowLeafMat);
      strand.position.set(
        top.x + Math.cos(a) * r,
        top.y + 0.12 * scale,
        top.z + Math.sin(a) * r
      );
      strand.scale.set(1, 0.72 + rand() * 0.56, 1);
      willow.add(strand);

      swayItems.push({
        obj: strand,
        baseRotX: 0,
        baseRotZ: 0,
        speed: 1.35 + rand() * 0.6,
        amp: 0.12 + rand() * 0.06,
        phase: rand() * 6.28,
      });
    }

    group.add(willow);
  };

  buildWeepingWillow(2.85, -2.55, 2.2, -0.5, 1.02); // Leaning over North Canal!
  buildWeepingWillow(-4.2, 6.45, -5.8, 7.6, 0.96);  // Leaning over SW island bank
  buildWeepingWillow(11.9, 6.2, 9.6, 5.2, 1.04);    // Leaning over East Lotus Pond
  buildWeepingWillow(-11.4, 6.65, -8.8, 5.2, 0.94); // Leaning over West Canal
  buildWeepingWillow(7.6, 11.6, 6.2, 8.8, 0.92);    // Leaning over South-East bank

  // ============================================================================
  // 4. EMERALD BAMBOO GROVES (翠竹林) — Segmented Culms + Swaying Leaf Fans
  // ============================================================================
  const leafPlaneGeom = new THREE.PlaneGeometry(0.32, 0.09);

  const buildBambooGrove = (centerX: number, centerZ: number, stalks: number, spread: number) => {
    const grove = new THREE.Group();
    for (let i = 0; i < stalks; i++) {
      const a = rand() * Math.PI * 2;
      const r = Math.sqrt(rand()) * spread;
      const bx = centerX + Math.cos(a) * r;
      const bz = centerZ + Math.sin(a) * r;
      if (getWaterSDF(bx, bz) < 0.35) continue;
      const by = getTerrainHeight(bx, bz);

      const stalkGroup = new THREE.Group();
      stalkGroup.position.set(bx, by - 0.05, bz);

      const height = 2.1 + rand() * 1.65;
      const radius = 0.036 + rand() * 0.016;
      const segs = 5;
      const segH = height / segs;
      const leanX = (rand() - 0.5) * 0.14;
      const leanZ = (rand() - 0.5) * 0.14;

      for (let s = 0; s < segs; s++) {
        const y0 = s * segH;
        const culm = new THREE.Mesh(
          new THREE.CylinderGeometry(radius * (1 - s * 0.08), radius * (1.06 - s * 0.08), segH - 0.02, 6),
          bambooCulmMat
        );
        culm.position.set(leanX * s * 0.35, y0 + segH * 0.5, leanZ * s * 0.35);
        culm.castShadow = true;
        stalkGroup.add(culm);

        // Raised pale bamboo internode ring (竹节)
        if (s > 0) {
          const node = new THREE.Mesh(
            new THREE.TorusGeometry(radius * (1.08 - s * 0.07), 0.011, 5, 8),
            bambooNodeMat
          );
          node.rotation.x = Math.PI / 2;
          node.position.set(leanX * s * 0.35, y0, leanZ * s * 0.35);
          stalkGroup.add(node);
        }

        // Delicate lance-shaped leaf fans on upper bamboo nodes
        if (s >= 2) {
          const fanCount = 3 + Math.floor(rand() * 3);
          for (let f = 0; f < fanCount; f++) {
            const leaf = new THREE.Mesh(leafPlaneGeom, bambooLeafMat);
            const fa = rand() * Math.PI * 2;
            leaf.position.set(
              leanX * s * 0.35 + Math.cos(fa) * 0.14,
              y0 + segH * 0.75 + (rand() - 0.5) * 0.12,
              leanZ * s * 0.35 + Math.sin(fa) * 0.14
            );
            leaf.rotation.set(
              (rand() - 0.5) * 0.6,
              fa,
              -0.35 - rand() * 0.4
            );
            stalkGroup.add(leaf);
          }
        }
      }

      grove.add(stalkGroup);
      swayItems.push({
        obj: stalkGroup,
        baseRotX: leanZ * 0.2,
        baseRotZ: -leanX * 0.2,
        speed: 1.2 + rand() * 0.5,
        amp: 0.055 + rand() * 0.03,
        phase: bx * 0.4 + bz * 0.4 + rand() * 1.5,
      });
    }
    group.add(grove);
  };

  // Lush bamboo groves inside & behind the Northeast Zen Courtyard, and near the Waterwheel!
  buildBambooGrove(11.1, -10.4, 24, 1.85);
  buildBambooGrove(11.4, -5.8, 16, 1.35);
  buildBambooGrove(5.8, -11.0, 14, 1.25);
  buildBambooGrove(-11.8, 0.8, 16, 1.45);
  buildBambooGrove(12.2, -1.8, 12, 1.15);

  // ============================================================================
  // 5. TAIHU SCHOLAR ROCKS (太湖石) & CLIFF BOULDERS
  // ============================================================================
  const addScholarRock = (
    x: number,
    z: number,
    radius: number,
    stretchY = 1.2,
    mat: THREE.Material = rockMat,
    yOffset = 0
  ) => {
    const y = getTerrainHeight(x, z);
    const mesh = new THREE.Mesh(
      createScholarRockGeometry(radius, rand() * 50, stretchY),
      mat
    );
    mesh.position.set(x, y + radius * stretchY * 0.32 + yOffset, z);
    mesh.rotation.y = rand() * Math.PI * 2;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  };

  // Sculptural Taihu Centerpiece Rock on a stone plinth in the NE Zen Courtyard!
  const zenRockBase = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.54, 0.22, 8), stoneFurnitureMat);
  zenRockBase.position.set(9.8, LANDMARKS.zenCourtyard.y + 0.08, -8.4);
  zenRockBase.castShadow = true;
  group.add(zenRockBase);
  addScholarRock(9.8, -8.4, 0.52, 1.95, taihuPaleMat, 0.14);
  addScholarRock(10.35, -8.15, 0.28, 1.25, mossyRockMat, 0.0);

  // Dramatic craggy Taihu boulders framing the two-stage NW Waterfall crest & Plunge Pool!
  const waterfallRocks: [number, number, number, number][] = [
    [-7.95, -8.05, 0.78, 1.15], // Waterfall upper cleft left rock
    [-6.85, -8.0, 0.74, 1.12],  // Waterfall upper cleft right rock
    [-8.45, -7.2, 0.85, 1.35],
    [-6.15, -7.4, 0.78, 1.28],
    [-8.1, -5.65, 0.72, 1.15],
    [-5.8, -5.4, 0.68, 1.22],
    [-7.35, -6.1, 0.56, 0.65], // Mid waterfall splash ledge rock!
    [-5.1, -3.5, 0.54, 0.95],
    [-8.55, -3.4, 0.62, 1.1],
    [-10.9, -11.2, 1.05, 1.35],
    [-7.8, -11.4, 0.92, 1.25],
    [-4.8, -11.6, 0.86, 1.15],
  ];
  waterfallRocks.forEach(([rx, rz, rad, sy], i) => {
    addScholarRock(rx, rz, rad, sy, i % 2 === 0 ? rockMat : mossyRockMat, -0.15);
  });

  // Shoreline & Lotus Islet decorative garden rocks
  const gardenRocks: [number, number, number, number][] = [
    [LANDMARKS.lotusIslet.x - 0.82, LANDMARKS.lotusIslet.z - 0.5, 0.44, 0.85],
    [LANDMARKS.lotusIslet.x + 0.78, LANDMARKS.lotusIslet.z - 0.68, 0.36, 0.92],
    [LANDMARKS.lotusIslet.x - 0.4, LANDMARKS.lotusIslet.z + 0.95, 0.38, 0.75],
    [3.85, 1.45, 0.42, 0.82],
    [4.45, 7.65, 0.46, 0.88],
    [-5.35, 2.25, 0.48, 0.92],
    [-5.2, 6.9, 0.45, 0.85],
    [2.6, -2.15, 0.4, 0.85],
    [-3.1, -2.35, 0.44, 0.9],
    [11.9, 3.2, 0.55, 1.05],
    [-11.8, 5.6, 0.52, 0.95],
    [7.2, 9.6, 0.48, 0.9],
  ];
  gardenRocks.forEach(([rx, rz, rad, sy], i) => {
    addScholarRock(rx, rz, rad, sy, i % 3 === 0 ? taihuPaleMat : mossyRockMat, -0.08);
  });

  // ============================================================================
  // 6. BLOOMING LOTUS & LILY PAD POND (荷塘莲韵)
  // ============================================================================
  const lilyGeom = createLilyPadGeometry(0.28);
  const petalGeom = new THREE.SphereGeometry(0.11, 6, 5);
  petalGeom.scale(0.55, 1.35, 0.32);

  const createLotusFlower = (isPink: boolean, scale: number): THREE.Group => {
    const fl = new THREE.Group();
    const mat = isPink ? lotusPinkMat : lotusWhiteMat;
    // Outer ring of 7 gently opened petals
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      const p = new THREE.Mesh(petalGeom, mat);
      p.position.set(Math.cos(a) * 0.1 * scale, 0.06 * scale, Math.sin(a) * 0.1 * scale);
      p.rotation.y = -a + Math.PI / 2;
      p.rotation.x = 0.72;
      p.scale.setScalar(scale);
      fl.add(p);
    }
    // Inner cupped ring of 5 petals
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 + 0.35;
      const p = new THREE.Mesh(petalGeom, mat);
      p.position.set(Math.cos(a) * 0.055 * scale, 0.095 * scale, Math.sin(a) * 0.055 * scale);
      p.rotation.y = -a + Math.PI / 2;
      p.rotation.x = 0.35;
      p.scale.setScalar(scale * 0.78);
      fl.add(p);
    }
    // Golden lotus seed pod heart
    const heart = new THREE.Mesh(new THREE.SphereGeometry(0.05 * scale, 7, 6), lotusGoldMat);
    heart.position.y = 0.085 * scale;
    fl.add(heart);
    return fl;
  };

  // Place lotus clusters organically in the Eastern Koi Pond & sheltered bays (avoiding boat lane center!)
  const lotusZones: [number, number, number, number][] = [
    [7.5, 1.3, 1.6, 12],
    [7.4, 6.9, 1.5, 11],
    [10.8, 3.6, 1.2, 9],
    [9.8, 7.6, 1.2, 8],
    [3.8, 4.4, 1.1, 7],
    [-6.6, -2.5, 1.1, 6],
    [-7.0, 6.8, 1.0, 5],
  ];

  for (const [cx, cz, rad, count] of lotusZones) {
    for (let i = 0; i < count; i++) {
      const a = rand() * Math.PI * 2;
      const r = Math.sqrt(rand()) * rad;
      const lx = cx + Math.cos(a) * r;
      const lz = cz + Math.sin(a) * r;
      // Only place on calm water with sufficient depth
      if (getWaterSDF(lx, lz) > -0.28) continue;

      const padHolder = new THREE.Group();
      padHolder.position.set(lx, WATER_LEVEL + 0.025, lz);

      const pad = new THREE.Mesh(lilyGeom, lilyPadMat);
      const s = 0.7 + rand() * 0.72;
      pad.scale.setScalar(s);
      pad.rotation.y = rand() * Math.PI * 2;
      pad.receiveShadow = true;
      padHolder.add(pad);

      // ~42% of lily pads carry a blooming pink or ivory lotus!
      if (rand() < 0.42) {
        const flower = createLotusFlower(rand() > 0.28, 0.78 + rand() * 0.42);
        flower.position.set((rand() - 0.5) * 0.06, 0.01, (rand() - 0.5) * 0.06);
        padHolder.add(flower);
      }

      group.add(padHolder);
      bobbingLotuses.push({
        obj: padHolder,
        baseY: WATER_LEVEL + 0.025,
        phase: lx * 0.8 + lz * 0.6 + rand() * 3.14,
      });
    }
  }

  // ============================================================================
  // 7. GARDEN MICRO-DETAILS: STONE TEA TABLE, STOOLS, CERAMIC JARS & BUSHES
  // ============================================================================
  // Cozy round stone table & 3 stone stools under the Southwest Peach Blossoms!
  const swTableX = -10.1;
  const swTableZ = 10.75;
  const swY = getTerrainHeight(swTableX, swTableZ);
  const stoneTableTop = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.38, 0.09, 12), stoneFurnitureMat);
  stoneTableTop.position.set(swTableX, swY + 0.42, swTableZ);
  stoneTableTop.castShadow = true;
  group.add(stoneTableTop);
  const stoneTableBase = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.42, 8), stoneFurnitureMat);
  stoneTableBase.position.set(swTableX, swY + 0.21, swTableZ);
  group.add(stoneTableBase);

  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.4;
    const stool = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.14, 0.28, 10), stoneFurnitureMat);
    stool.position.set(swTableX + Math.cos(a) * 0.68, swY + 0.14, swTableZ + Math.sin(a) * 0.68);
    stool.castShadow = true;
    group.add(stool);
  }

  // Glazed Celadon Ceramic Lotus Jars (荷花缸) flanking the Moon Gate & South Pavilion steps
  const jarCoords: [number, number][] = [
    [3.85, -3.85],
    [6.5, -4.6],
    [-3.15, 2.85],
    [0.95, 6.25],
  ];
  for (const [jx, jz] of jarCoords) {
    const jy = getTerrainHeight(jx, jz);
    const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.17, 0.34, 12), ceramicMat);
    jar.position.set(jx, jy + 0.16, jz);
    jar.castShadow = true;
    group.add(jar);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.032, 6, 14), ceramicMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(jx, jy + 0.33, jz);
    group.add(rim);
    const miniLotus = createLotusFlower(true, 0.62);
    miniLotus.position.set(jx, jy + 0.32, jz);
    group.add(miniLotus);
  }

  // Soft manicured mossy garden shrubs tucked along walls, terraces & paths
  const shrubCoords: [number, number, number][] = [
    [-3.1, -6.9, 0.42],
    [3.1, -6.9, 0.42],
    [-3.5, -4.2, 0.38],
    [3.4, -3.5, 0.36],
    [5.4, -7.2, 0.4],
    [11.8, -8.2, 0.45],
    [-4.3, 4.9, 0.38],
    [-3.4, 6.1, 0.34],
    [-3.2, 12.6, 0.42],
    [0.9, 12.6, 0.42],
    [-8.6, 11.4, 0.46],
    [9.4, 11.4, 0.44],
    [12.3, 8.6, 0.42],
    [-11.6, -4.8, 0.48],
  ];
  for (const [sx, sz, rad] of shrubCoords) {
    if (getWaterSDF(sx, sz) < 0.25) continue;
    const sy = getTerrainHeight(sx, sz);
    const bush = new THREE.Mesh(
      new THREE.DodecahedronGeometry(rad, 1),
      pineMats[Math.floor(rand() * pineMats.length)]
    );
    bush.position.set(sx, sy + rad * 0.45, sz);
    bush.scale.set(1.25, 0.72, 1.15);
    bush.castShadow = true;
    bush.receiveShadow = true;
    group.add(bush);
  }

  return {
    group,
    blossomOrigins,
    update(time, _dt) {
      // Gentle coordinated breeze swaying bamboo, weeping willow strands, pines & blossoms
      for (const s of swayItems) {
        s.obj.rotation.z = s.baseRotZ + Math.sin(time * s.speed + s.phase) * s.amp;
        s.obj.rotation.x = s.baseRotX + Math.cos(time * s.speed * 0.78 + s.phase) * (s.amp * 0.65);
      }
      // Subtle floating bob & ripple tilt on lotus pads and blossoms
      for (const l of bobbingLotuses) {
        l.obj.position.y = l.baseY + Math.sin(time * 1.65 + l.phase) * 0.015;
        l.obj.rotation.z = Math.sin(time * 1.3 + l.phase) * 0.035;
        l.obj.rotation.x = Math.cos(time * 1.1 + l.phase) * 0.035;
      }
    },
  };
}
