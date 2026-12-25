import * as THREE from 'three';
import {
  BASIN_RADIUS,
  PLINTH_INNER_RADIUS,
  PLINTH_OUTER_RADIUS,
  LANDMARKS,
  createRng,
  fbm2D,
  getTerrainHeight,
  getWaterSDF,
  lerp,
  smoothstep,
} from '../worldLayout';
import type { WorldMaterials } from '../materials';

export interface PlinthAndTerrainResult {
  group: THREE.Group;
  tableMesh: THREE.Mesh;
  terrainMesh: THREE.Mesh;
}

/**
 * Builds:
 * 1) Carved circular rosewood diorama plinth with brass inlays, Huiwen key-fretwork band,
 *    scroll feet, and engraved front nameplate ("南北阁 · NANBEIGE").
 * 2) Subtle studio table plane beneath the plinth.
 * 3) High-resolution sculpted terrain + submerged riverbed + karst cliffs with blended vertex colors.
 * 4) Instanced stone quay coping blocks lining the canal banks and cracked-ice courtyard stepping stones.
 */
export function buildPlinthAndTerrain(mats: WorldMaterials): PlinthAndTerrainResult {
  const group = new THREE.Group();
  group.name = 'PlinthAndTerrain';

  // --- 1. Studio Table Plane ---
  const tableGeo = new THREE.CircleGeometry(140, 64);
  tableGeo.rotateX(-Math.PI / 2);
  const tableMat = new THREE.MeshStandardMaterial({
    color: '#211915',
    roughness: 0.56,
    metalness: 0.06,
  });
  const tableMesh = new THREE.Mesh(tableGeo, tableMat);
  tableMesh.position.y = -2.75;
  tableMesh.receiveShadow = true;
  tableMesh.name = 'StudyTable';
  group.add(tableMesh);

  // --- 2. Carved Circular Rosewood Diorama Plinth ---
  const profile: THREE.Vector2[] = [
    new THREE.Vector2(0.0, -2.05),
    new THREE.Vector2(16.6, -2.05),
    new THREE.Vector2(17.1, -1.9),
    new THREE.Vector2(17.28, -1.55),
    new THREE.Vector2(16.95, -1.25),
    new THREE.Vector2(16.95, -0.35),
    new THREE.Vector2(17.35, -0.05),
    new THREE.Vector2(PLINTH_OUTER_RADIUS, 0.35),
    new THREE.Vector2(PLINTH_OUTER_RADIUS - 0.12, 0.68),
    new THREE.Vector2(PLINTH_OUTER_RADIUS - 0.45, 0.92),
    new THREE.Vector2(PLINTH_INNER_RADIUS + 0.35, 0.96),
    new THREE.Vector2(PLINTH_INNER_RADIUS + 0.05, 0.78),
    new THREE.Vector2(PLINTH_INNER_RADIUS - 0.1, -1.65),
    new THREE.Vector2(0.0, -1.65),
  ];
  const plinthGeo = new THREE.LatheGeometry(profile, 96);
  const plinthMesh = new THREE.Mesh(plinthGeo, mats.rosewood);
  plinthMesh.castShadow = true;
  plinthMesh.receiveShadow = true;
  plinthMesh.name = 'RosewoodPlinth';
  group.add(plinthMesh);

  // Inner brass rim inlay ring
  const innerRingGeo = new THREE.TorusGeometry(PLINTH_INNER_RADIUS + 0.36, 0.07, 14, 96);
  innerRingGeo.rotateX(Math.PI / 2);
  const innerRing = new THREE.Mesh(innerRingGeo, mats.gold);
  innerRing.position.y = 0.96;
  group.add(innerRing);

  // Outer upper brass bevel ring
  const outerRingGeo = new THREE.TorusGeometry(PLINTH_OUTER_RADIUS - 0.12, 0.065, 14, 96);
  outerRingGeo.rotateX(Math.PI / 2);
  const outerRing = new THREE.Mesh(outerRingGeo, mats.gold);
  outerRing.position.y = 0.68;
  group.add(outerRing);

  // Lower brass trim ring
  const lowerRingGeo = new THREE.TorusGeometry(17.28, 0.055, 12, 96);
  lowerRingGeo.rotateX(Math.PI / 2);
  const lowerRing = new THREE.Mesh(lowerRingGeo, mats.gold);
  lowerRing.position.y = -1.52;
  group.add(lowerRing);

  // Carved Huiwen (回纹) brass fretwork band wrapping the drum
  const bandGeo = new THREE.CylinderGeometry(16.99, 16.99, 0.86, 96, 1, true);
  const bandMesh = new THREE.Mesh(bandGeo, mats.huiwenBrass);
  bandMesh.position.y = -0.8;
  group.add(bandMesh);

  // Four carved wooden scroll feet supporting the plinth on the table
  for (let i = 0; i < 4; i++) {
    const angle = Math.PI * 0.25 + i * (Math.PI * 0.5);
    const footGroup = new THREE.Group();
    const footR = 14.35;
    footGroup.position.set(Math.cos(angle) * footR, -2.02, Math.sin(angle) * footR);
    footGroup.rotation.y = -angle;

    const footUpper = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.48, 3.6), mats.rosewood);
    footUpper.position.set(0.25, -0.18, 0);
    footUpper.castShadow = true;
    footUpper.receiveShadow = true;
    footGroup.add(footUpper);

    const footPad = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.34, 2.75), mats.rosewood);
    footPad.position.set(0.05, -0.56, 0);
    footPad.castShadow = true;
    footPad.receiveShadow = true;
    footGroup.add(footPad);

    const brassToe = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.14, 2.86), mats.gold);
    brassToe.position.set(0.05, -0.68, 0);
    footGroup.add(brassToe);

    group.add(footGroup);
  }

  // Front brass nameplate ("南北阁 · NANBEIGE") mounted at +Z facing the hero camera
  const plateGroup = new THREE.Group();
  const plateBacking = new THREE.Mesh(new THREE.BoxGeometry(5.2, 1.32, 0.24), mats.rosewood);
  plateGroup.add(plateBacking);
  const plateFace = new THREE.Mesh(new THREE.BoxGeometry(4.85, 1.12, 0.08), mats.brassNameplate);
  plateFace.position.z = 0.14;
  plateGroup.add(plateFace);
  plateGroup.position.set(0, -0.68, 17.36);
  plateGroup.rotation.x = -0.12;
  plateGroup.castShadow = true;
  group.add(plateGroup);

  // Subtle decorative brass boss ornaments at East, West, North edges
  for (const ang of [Math.PI * 0.5, Math.PI, Math.PI * 1.5]) {
    const boss = new THREE.Mesh(new THREE.SphereGeometry(0.26, 16, 12), mats.gold);
    boss.scale.set(1.4, 0.85, 0.6);
    boss.position.set(Math.cos(ang) * 17.05, -0.8, Math.sin(ang) * 17.05);
    boss.rotation.y = -ang + Math.PI * 0.5;
    group.add(boss);
  }

  // --- 3. Sculpted Terrain + Submerged Riverbed Mesh ---
  const segs = 152;
  const extent = BASIN_RADIUS * 2.02;
  const terrainGeo = new THREE.PlaneGeometry(extent, extent, segs, segs);
  terrainGeo.rotateX(-Math.PI / 2);

  const posAttr = terrainGeo.attributes.position as THREE.BufferAttribute;
  const vertexCount = posAttr.count;
  const colors = new Float32Array(vertexCount * 3);

  for (let i = 0; i < vertexCount; i++) {
    let x = posAttr.getX(i);
    let z = posAttr.getZ(i);
    const r = Math.hypot(x, z);

    let y: number;
    if (r > BASIN_RADIUS - 0.02) {
      // Clamp cleanly inside basin circular wall & tuck downward into the wooden tray
      const scale = (BASIN_RADIUS - 0.02) / r;
      x *= scale;
      z *= scale;
      const hRim = getTerrainHeight(x, z);
      const tDrop = smoothstep(BASIN_RADIUS - 0.02, BASIN_RADIUS + 0.35, r);
      y = lerp(hRim, -1.55, tDrop);
    } else {
      y = getTerrainHeight(x, z);
    }
    posAttr.setXYZ(i, x, y, z);
  }
  terrainGeo.computeVertexNormals();
  const normAttr = terrainGeo.attributes.normal as THREE.BufferAttribute;

  // Curated Chinese mineral-pigment terrain palette
  const cBedDeep = new THREE.Color('#2c3c3a');
  const cBedShallow = new THREE.Color('#807556');
  const cWetStone = new THREE.Color('#5a5b50');
  const cMossA = new THREE.Color('#47673f');
  const cMossB = new THREE.Color('#5b7a4a');
  const cMossLush = new THREE.Color('#395638');
  const cRockLight = new THREE.Color('#838888');
  const cRockDark = new THREE.Color('#4e5459');
  const cPaveWarm = new THREE.Color('#b6ac99');
  const cCourtyardEarth = new THREE.Color('#9e957c');
  const tmpColor = new THREE.Color();

  for (let i = 0; i < vertexCount; i++) {
    const x = posAttr.getX(i);
    const y = posAttr.getY(i);
    const z = posAttr.getZ(i);
    const ny = normAttr.getY(i);
    const sdf = getWaterSDF(x, z);
    const n1 = fbm2D(x * 0.42 + 2.5, z * 0.42 - 1.3);
    const n2 = fbm2D(x * 0.85 - 4.1, z * 0.85 + 6.7);

    if (y < 0.0) {
      // Riverbed pebbles & silt gradient
      const depthT = smoothstep(-0.1, -1.15, y);
      tmpColor.copy(cBedShallow).lerp(cBedDeep, depthT);
      tmpColor.offsetHSL(0, 0, (n2 - 0.5) * 0.08);
    } else if (sdf < 0.36) {
      // Damp river-bank stone lip
      const bankT = smoothstep(-0.08, 0.36, sdf);
      tmpColor.copy(cWetStone).lerp(cMossA, bankT * 0.72);
    } else {
      // Lush muted celadon-moss ground
      tmpColor.copy(cMossA).lerp(cMossB, smoothstep(0.32, 0.72, n1));
      tmpColor.lerp(cMossLush, smoothstep(0.62, 0.9, n2) * 0.45);

      // Subtle warm granite tone inside Tai Chi court, Go court, North & South plazas
      const northCourt = 1 - smoothstep(2.8, 4.9, Math.hypot((x - 0.3) * 0.78, z + 5.8));
      const southCourt = 1 - smoothstep(1.8, 3.2, Math.hypot((x - 0.3) * 0.82, z - 5.1));
      const tcCourt = 1 - smoothstep(1.5, 2.7, Math.hypot(x - LANDMARKS.taiChiCenter.x, z - LANDMARKS.taiChiCenter.z));
      const goCourt = 1 - smoothstep(1.4, 2.4, Math.hypot(x - LANDMARKS.goTable.x, z - LANDMARKS.goTable.z));
      const courtMask = Math.max(northCourt * 0.48, southCourt * 0.55, tcCourt * 0.65, goCourt * 0.68);
      tmpColor.lerp(cCourtyardEarth, courtMask);
      tmpColor.lerp(cPaveWarm, courtMask * 0.25);

      // Steep slopes & high karst peaks turn into cool ink-wash limestone
      const slopeRock = smoothstep(0.84, 0.56, ny);
      const heightRock = smoothstep(2.1, 4.2, y) * 0.55;
      const rockMask = Math.min(1, Math.max(slopeRock, heightRock));
      if (rockMask > 0.01) {
        const strat = Math.sin(y * 3.8 + n1 * 3.2) * 0.5 + 0.5;
        const rockCol = cRockDark.clone().lerp(cRockLight, strat * 0.65 + n2 * 0.28);
        tmpColor.lerp(rockCol, rockMask);
        // Subtle moss caps on high flatter ledges
        if (ny > 0.78 && y > 1.8) {
          tmpColor.lerp(cMossLush, smoothstep(0.78, 0.92, ny) * 0.52);
        }
      }

      // Slight darkening tucked under the wooden rim
      const rimShade = smoothstep(BASIN_RADIUS - 0.85, BASIN_RADIUS + 0.05, Math.hypot(x, z));
      tmpColor.multiplyScalar(1 - rimShade * 0.26);
    }

    colors[i * 3] = tmpColor.r;
    colors[i * 3 + 1] = tmpColor.g;
    colors[i * 3 + 2] = tmpColor.b;
  }

  terrainGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const terrainMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.9,
    metalness: 0.01,
  });

  const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
  terrainMesh.receiveShadow = true;
  terrainMesh.castShadow = true;
  terrainMesh.name = 'SculptedTerrain';
  group.add(terrainMesh);

  // --- 4. Instanced Shoreline Granite Quay Stones (驳岸石) ---
  const rng = createRng(2026);
  const bankPositions: Array<{ x: number; y: number; z: number; sx: number; sy: number; sz: number; ry: number }> = [];

  for (let i = 0; i < 620; i++) {
    const rx = (rng() - 0.5) * (BASIN_RADIUS * 1.9);
    const rz = (rng() - 0.5) * (BASIN_RADIUS * 1.9);
    if (Math.hypot(rx, rz) > BASIN_RADIUS - 0.95) continue;
    const sdf = getWaterSDF(rx, rz);
    if (sdf < -0.05 || sdf > 0.42) continue;
    // Skip right underneath bridge abutments
    if (Math.abs(rx - LANDMARKS.moonBridge.x) < 1.35 && Math.abs(rz) < 3.1) continue;
    if (Math.abs(rz - LANDMARKS.eastArchBridge.z) < 1.15 && rx > 3.5 && rx < 8.9) continue;
    // Skip right in front of waterfall plunge opening
    if (Math.hypot(rx + 5.6, rz + 3.4) < 1.2) continue;

    // Minimum spacing check
    let tooClose = false;
    for (let j = Math.max(0, bankPositions.length - 40); j < bankPositions.length; j++) {
      const p = bankPositions[j];
      if (Math.hypot(p.x - rx, p.z - rz) < 0.58) {
        tooClose = true;
        break;
      }
    }
    if (tooClose) continue;

    const ty = getTerrainHeight(rx, rz);
    bankPositions.push({
      x: rx,
      y: Math.max(0.05, ty - 0.14),
      z: rz,
      sx: 0.42 + rng() * 0.48,
      sy: 0.28 + rng() * 0.3,
      sz: 0.38 + rng() * 0.42,
      ry: rng() * Math.PI * 2,
    });
  }

  const bankGeo = new THREE.DodecahedronGeometry(0.55, 1);
  // Subtle flattening to feel like hand-dressed garden embankment boulders
  const bp = bankGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < bp.count; i++) {
    const px = bp.getX(i);
    const py = bp.getY(i);
    const pz = bp.getZ(i);
    const squash = py > 0 ? 0.62 : 0.92;
    bp.setXYZ(i, px * (0.94 + Math.sin(pz * 5) * 0.08), py * squash, pz * (0.94 + Math.cos(px * 5) * 0.08));
  }
  bankGeo.computeVertexNormals();

  const bankMat = new THREE.MeshStandardMaterial({
    color: '#88887f',
    roughness: 0.86,
    metalness: 0.02,
  });
  const bankInst = new THREE.InstancedMesh(bankGeo, bankMat, bankPositions.length);
  bankInst.castShadow = true;
  bankInst.receiveShadow = true;
  const dummy = new THREE.Object3D();
  const cBank = new THREE.Color();
  bankPositions.forEach((p, idx) => {
    dummy.position.set(p.x, p.y, p.z);
    dummy.rotation.set((rng() - 0.5) * 0.18, p.ry, (rng() - 0.5) * 0.18);
    dummy.scale.set(p.sx, p.sy, p.sz);
    dummy.updateMatrix();
    bankInst.setMatrixAt(idx, dummy.matrix);
    cBank.setHex(idx % 3 === 0 ? 0x7b7d72 : idx % 3 === 1 ? 0x908c81 : 0x6c7268);
    bankInst.setColorAt(idx, cBank);
  });
  bankInst.instanceMatrix.needsUpdate = true;
  if (bankInst.instanceColor) bankInst.instanceColor.needsUpdate = true;
  group.add(bankInst);

  // --- 5. Cracked-Ice Winding Flagstone Paths (碎拼青石路) ---
  const pathPoints: Array<[number, number, number]> = [];
  const addPolylineStones = (pts: Array<[number, number]>, spacing = 0.66, yOverride?: number) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, z0] = pts[i];
      const [x1, z1] = pts[i + 1];
      const dist = Math.hypot(x1 - x0, z1 - z0);
      const count = Math.max(1, Math.round(dist / spacing));
      for (let k = 0; k < count; k++) {
        const t = k / count;
        const px = lerp(x0, x1, t) + (rng() - 0.5) * 0.14;
        const pz = lerp(z0, z1, t) + (rng() - 0.5) * 0.14;
        if (getWaterSDF(px, pz) < 0.25 && yOverride === undefined) continue;
        const py = yOverride !== undefined ? yOverride : getTerrainHeight(px, pz) + 0.025;
        pathPoints.push([px, py, pz]);
      }
    }
  };

  // North Pavilion plaza -> Moon Bridge
  addPolylineStones([
    [0.3, -5.0],
    [-0.6, -4.05],
    [-1.65, -2.9],
  ]);
  // North terrace east -> Nine-Turn Zigzag Bridge approach
  addPolylineStones([
    [0.9, -4.4],
    [2.6, -4.1],
    [4.2, -3.75],
  ]);
  // South Island loop -> Moon Bridge, South Pavilion, East Arch Bridge
  addPolylineStones(
    [
      [-1.65, 2.95],
      [-1.75, 4.3],
      [-1.6, 5.95],
      [0.3, 6.85],
      [2.4, 6.8],
      [3.75, 6.0],
    ],
    0.64,
    LANDMARKS.southPavilion.y + 0.025
  );
  // East Arch Bridge -> Go Table -> Moon Gate -> Zigzag Bridge east landing
  addPolylineStones([
    [8.75, 6.0],
    [9.9, 5.4],
    [10.75, 4.1],
    [10.5, 2.6],
    [10.65, 0.8],
    [10.15, -1.1],
  ]);
  // Branch from Moon Gate -> Tai Chi courtyard
  addPolylineStones([
    [10.65, 0.8],
    [10.3, -2.1],
    [9.95, -4.4],
  ]);
  // South outer scenic promenade & boat dock approach
  addPolylineStones([
    [-11.4, 3.6],
    [-11.6, 5.8],
    [-10.4, 8.8],
    [-7.5, 11.4],
    [-3.2, 12.7],
    [1.8, 12.6],
    [6.6, 11.3],
    [9.9, 8.4],
    [10.8, 6.2],
  ]);

  const stoneGeo = new THREE.CylinderGeometry(0.32, 0.36, 0.08, 7);
  const stoneMat = new THREE.MeshStandardMaterial({
    color: '#c9c2b2',
    roughness: 0.78,
    metalness: 0.02,
  });
  const pathInst = new THREE.InstancedMesh(stoneGeo, stoneMat, pathPoints.length);
  pathInst.receiveShadow = true;
  pathInst.castShadow = false;
  const cStone = new THREE.Color();
  pathPoints.forEach(([x, y, z], idx) => {
    dummy.position.set(x, y, z);
    dummy.rotation.set(0, rng() * Math.PI * 2, 0);
    dummy.scale.set(0.85 + rng() * 0.55, 1.0, 0.72 + rng() * 0.45);
    dummy.updateMatrix();
    pathInst.setMatrixAt(idx, dummy.matrix);
    cStone.setHex(idx % 4 === 0 ? 0xc2baa7 : idx % 4 === 1 ? 0xd2cbb8 : idx % 4 === 2 ? 0xb4afa0 : 0xc7c2b6);
    pathInst.setColorAt(idx, cStone);
  });
  pathInst.instanceMatrix.needsUpdate = true;
  if (pathInst.instanceColor) pathInst.instanceColor.needsUpdate = true;
  group.add(pathInst);

  return { group, tableMesh, terrainMesh };
}
