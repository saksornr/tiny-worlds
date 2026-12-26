import * as THREE from 'three';
import { getTerrainHeight, getYuzhongBounds } from '../terrainData';
import { createFacadeTextures, createRoadTexture } from '../proceduralTextures';

export interface MountainRoadsHandle {
  group: THREE.Group;
  spiralRoadCurve: THREE.CatmullRomCurve3;
  northBinjiangCurve: THREE.CatmullRomCurve3;
  southBinjiangCurve: THREE.CatmullRomCurve3;
  bridgeRoadCurve: THREE.CatmullRomCurve3;
  update: (nightFactor: number) => void;
}

/**
 * Helper to create a crisp extruded concrete roadway ribbon with raised curbs
 * along any 3D CatmullRomCurve3!
 */
function buildRoadRibbon(
  curve: THREE.CatmullRomCurve3,
  width: number,
  segments: number,
  roadMat: THREE.Material,
  concreteMat: THREE.Material
): THREE.Group {
  const ribbonGroup = new THREE.Group();
  const halfW = width * 0.5;

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const curbLPos: number[] = [];
  const curbRPos: number[] = [];

  const up = new THREE.Vector3(0, 1, 0);
  const pt = new THREE.Vector3();
  const tan = new THREE.Vector3();
  const right = new THREE.Vector3();

  const totalLen = curve.getLength();

  for (let i = 0; i <= segments; i++) {
    const u = i / segments;
    curve.getPointAt(u, pt);
    curve.getTangentAt(u, tan).normalize();
    right.crossVectors(tan, up).normalize();
    if (right.lengthSq() < 0.001) right.set(1, 0, 0);

    const pL = pt.clone().addScaledVector(right, -halfW);
    const pR = pt.clone().addScaledVector(right, halfW);

    positions.push(pL.x, pL.y + 0.04, pL.z);
    positions.push(pR.x, pR.y + 0.04, pR.z);

    const vCoord = (u * totalLen) / 3.2;
    uvs.push(0, vCoord, 1, vCoord);

    curbLPos.push(pL.x, pL.y + 0.14, pL.z);
    curbRPos.push(pR.x, pR.y + 0.14, pR.z);

    if (i < segments) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, c, b, b, c, d);
    }
  }

  const roadGeo = new THREE.BufferGeometry();
  roadGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  roadGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  roadGeo.setIndex(indices);
  roadGeo.computeVertexNormals();

  const roadMesh = new THREE.Mesh(roadGeo, roadMat);
  roadMesh.receiveShadow = true;
  roadMesh.castShadow = true;
  ribbonGroup.add(roadMesh);

  // Raised concrete edge barriers (curbs) via slim tubes
  const makeCurb = (arr: number[]) => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < arr.length; i += 3) {
      pts.push(new THREE.Vector3(arr[i], arr[i + 1], arr[i + 2]));
    }
    const c = new THREE.CatmullRomCurve3(pts);
    const m = new THREE.Mesh(new THREE.TubeGeometry(c, segments, 0.11, 5, false), concreteMat);
    m.castShadow = true;
    ribbonGroup.add(m);
  };
  makeCurb(curbLPos);
  makeCurb(curbRPos);

  return ribbonGroup;
}

/**
 * Builds Chongqing's famous 8D vertical road network, hillside residential clusters & Jiangbei North Bank:
 * 1. Dramatic Spiral Mountain Overpass (螺旋立交) on West-South hillside rising on tall piers from Y=1.45 to Y=7.1!
 * 2. Jialing Binjiang North Waterfront Road & Yangtze Binjiang South Waterfront Road
 * 3. West Hillside Terraced Residential Apartments (warm cream/terracotta/mint Chongqing towers anchored into rock)
 * 4. North Bank (Jiangbei) Contemporary Urban Backdrop Towers & Approach Road
 * 5. Glowing City Streetlamps along waterfronts & spiral overpass
 */
export function buildMountainRoadsAndNeighborhoods(): MountainRoadsHandle {
  const group = new THREE.Group();
  group.name = 'MountainRoadsAndNeighborhoods';

  const concreteMat = new THREE.MeshStandardMaterial({ color: '#9ca09c', roughness: 0.82 });
  const darkConcreteMat = new THREE.MeshStandardMaterial({ color: '#6b7070', roughness: 0.88 });
  const roadTex = createRoadTexture();
  roadTex.repeat.set(1, 1);
  const roadMat = new THREE.MeshStandardMaterial({
    map: roadTex,
    roughness: 0.82,
    metalness: 0.05,
    side: THREE.DoubleSide,
  });

  const lampBulbMat = new THREE.MeshStandardMaterial({
    color: '#fff4d6',
    emissive: new THREE.Color('#ffbe5c'),
    emissiveIntensity: 1.6,
  });
  const poleMat = new THREE.MeshStandardMaterial({ color: '#394048', metalness: 0.5, roughness: 0.45 });

  const nightEmissives: { mat: THREE.MeshStandardMaterial; base: number; night: number }[] = [
    { mat: lampBulbMat, base: 0.25, night: 1.85 },
  ];

  // =========================================================================
  // 1. DRAMATIC 8D SPIRAL MOUNTAIN VIADUCT (苏家坝 / 黄桷湾螺旋立交灵感)
  // =========================================================================
  const spiralPts: THREE.Vector3[] = [];
  const cx = -15.6;
  const cz = 5.9;
  const radius = 3.25;
  // Approach from south waterfront road -> spiral 330° climbing upward -> exit east onto hillside!
  spiralPts.push(new THREE.Vector3(-23.5, 1.48, 9.45));
  spiralPts.push(new THREE.Vector3(-18.6, 1.68, 9.25));
  const helixSteps = 14;
  for (let i = 0; i <= helixSteps; i++) {
    const t = i / helixSteps;
    const angle = Math.PI * 0.55 - t * Math.PI * 1.85;
    const r = radius - t * 0.15;
    const x = cx + Math.cos(angle) * r;
    const z = cz + Math.sin(angle) * r;
    const y = 1.95 + t * 5.05;
    spiralPts.push(new THREE.Vector3(x, y, z));
  }
  spiralPts.push(new THREE.Vector3(-10.2, 7.15, 2.9));
  spiralPts.push(new THREE.Vector3(-5.8, 7.9, 2.2));
  spiralPts.push(new THREE.Vector3(-3.6, 8.85, 1.6));

  const spiralRoadCurve = new THREE.CatmullRomCurve3(spiralPts, false, 'catmullrom', 0.4);
  const spiralRibbon = buildRoadRibbon(spiralRoadCurve, 1.38, 96, roadMat, concreteMat);
  group.add(spiralRibbon);

  // Under-deck box girder spine for sculptural thickness
  const girderPts = spiralPts.map((p) => new THREE.Vector3(p.x, p.y - 0.16, p.z));
  const girderMesh = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(girderPts), 84, 0.24, 6, false),
    darkConcreteMat
  );
  girderMesh.scale.set(1, 0.65, 1);
  // Keep vertical alignment exact by positioning curve without scaling Y globally:
  // Actually let's use unscaled TubeGeometry with radius 0.18 so Y never shifts!
  girderMesh.geometry.dispose();
  const cleanGirder = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(girderPts), 84, 0.2, 6, false),
    darkConcreteMat
  );
  cleanGirder.castShadow = true;
  group.add(cleanGirder);

  // Tall slender Chongqing viaduct piers planted deeply into terrain beneath the spiral!
  const upVec = new THREE.Vector3(0, 1, 0);
  for (let i = 2; i <= 15; i++) {
    const u = i / 17;
    const pt = spiralRoadCurve.getPointAt(u);
    const tan = spiralRoadCurve.getTangentAt(u).normalize();
    const outer = new THREE.Vector3().crossVectors(tan, upVec).normalize();
    const groundY = getTerrainHeight(pt.x, pt.z) - 0.5;
    const h = pt.y - 0.22 - groundY;
    if (h > 0.35) {
      const pier = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.3, h, 8), concreteMat);
      pier.position.set(pt.x, groundY + h * 0.5, pt.z);
      pier.castShadow = true;
      pier.receiveShadow = true;
      group.add(pier);
    }
    // Streetlamps mounted cleanly on the outer concrete curb rail!
    if (i % 2 === 0) {
      const lx = pt.x + outer.x * 0.72;
      const lz = pt.z + outer.z * 0.72;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, 0.84, 5), poleMat);
      pole.position.set(lx, pt.y + 0.45, lz);
      group.add(pole);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 6), lampBulbMat);
      bulb.position.set(lx - outer.x * 0.14, pt.y + 0.88, lz - outer.z * 0.14);
      group.add(bulb);
    }
  }

  // =========================================================================
  // 2. NORTH (JIALING) & SOUTH (YANGTZE) BINJIANG RIVERSIDE ROADS
  // =========================================================================
  const northPts: THREE.Vector3[] = [];
  for (let x = -25.2; x <= 10.6; x += 2.2) {
    const { zNorth } = getYuzhongBounds(x);
    northPts.push(new THREE.Vector3(x, 1.12, zNorth + 1.05));
  }
  const northBinjiangCurve = new THREE.CatmullRomCurve3(northPts);
  group.add(buildRoadRibbon(northBinjiangCurve, 1.32, 64, roadMat, concreteMat));

  const southPts: THREE.Vector3[] = [];
  for (let x = -25.2; x <= 10.4; x += 2.2) {
    const { zSouth } = getYuzhongBounds(x);
    southPts.push(new THREE.Vector3(x, 1.42, zSouth - 1.0));
  }
  const southBinjiangCurve = new THREE.CatmullRomCurve3(southPts);
  group.add(buildRoadRibbon(southBinjiangCurve, 1.32, 64, roadMat, concreteMat));

  // Qiansimen Bridge Roadway Spline (used by yellow taxis & city bus!)
  const bridgeRoadCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-24.0, 5.95, -17.6),
    new THREE.Vector3(-8.0, 6.02, -17.4),
    new THREE.Vector3(6.2, 6.18, -17.3),
    new THREE.Vector3(8.6, 6.26, -15.6),
    new THREE.Vector3(8.6, 6.26, -10.0),
    new THREE.Vector3(8.6, 6.26, -2.1),
  ]);

  // North Bank Coastal Approach Road along Jiangbei (Z = -17.4)
  const northBankRoad = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-25.2, 5.95, -17.5),
    new THREE.Vector3(-12.0, 5.98, -17.4),
    new THREE.Vector3(2.0, 6.05, -17.3),
    new THREE.Vector3(8.6, 6.18, -17.0),
    new THREE.Vector3(12.2, 5.95, -17.6),
  ]);
  group.add(buildRoadRibbon(northBankRoad, 1.45, 48, roadMat, concreteMat));

  // Waterfront streetlamps lining Jialing & Yangtze Binjiang promenades
  const placePromenadeLamps = (curve: THREE.CatmullRomCurve3, count: number, zShift: number) => {
    for (let i = 1; i < count; i++) {
      const p = curve.getPointAt(i / count);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.03, 0.92, 5), poleMat);
      pole.position.set(p.x, p.y + 0.46, p.z + zShift);
      group.add(pole);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.065, 6, 6), lampBulbMat);
      bulb.position.set(p.x, p.y + 0.94, p.z + zShift);
      group.add(bulb);
    }
  };
  placePromenadeLamps(northBinjiangCurve, 14, -0.72);
  placePromenadeLamps(southBinjiangCurve, 13, 0.72);

  // =========================================================================
  // 3. WEST HILLSIDE CHONGQING TERRACED APARTMENTS (Residential Fabric!)
  // =========================================================================
  const resPalette = [
    { seed: 101, base: '#d9cbb6', trim: '#b8a287', lit: ['#ffd58c', '#fff0cf', '#ffad5e'] },
    { seed: 202, base: '#c48f74', trim: '#9c6850', lit: ['#ffe0a3', '#ffb96a', '#fff5dc'] },
    { seed: 303, base: '#cfd6ce', trim: '#92a397', lit: ['#ffdc99', '#cde8ff', '#ffc478'] },
    { seed: 404, base: '#dfd5c3', trim: '#a89f8e', lit: ['#ffd282', '#ffaa55', '#fff2d8'] },
  ];

  const resMats = resPalette.map((p) => {
    const pair = createFacadeTextures({
      seed: p.seed,
      baseColor: p.base,
      trimColor: p.trim,
      windowBg: '#27323b',
      litColors: p.lit,
      cols: 6,
      rows: 9,
      litRatio: 0.58,
      style: 'residential',
    });
    const m = new THREE.MeshStandardMaterial({
      map: pair.map,
      emissiveMap: pair.emissiveMap,
      emissive: new THREE.Color('#ffbe6b'),
      emissiveIntensity: 0.75,
      roughness: 0.8,
    });
    nightEmissives.push({ mat: m, base: 0.08, night: 0.95 });
    return m;
  });

  const roofTrimMat = new THREE.MeshStandardMaterial({ color: '#4c5259', roughness: 0.78 });

  // Carefully curated hillside residential cluster avoiding Liziba tower (-14,-2.2),
  // Monorail beamway (Z=-3.5..-2.0), and Spiral Viaduct center (-15.6, 5.9, r=3.3)!
  const westBuildings: { x: number; z: number; w: number; h: number; d: number; matIdx: number; rot?: number }[] = [
    { x: -22.2, z: -2.2, w: 2.3, h: 6.8, d: 2.0, matIdx: 0 },
    { x: -22.6, z: 1.6, w: 2.5, h: 8.2, d: 2.3, matIdx: 1 },
    { x: -19.2, z: 1.2, w: 2.2, h: 7.4, d: 2.1, matIdx: 2 },
    { x: -10.5, z: 0.9, w: 2.4, h: 7.6, d: 2.2, matIdx: 3 },
    { x: -7.6, z: 0.4, w: 2.3, h: 6.2, d: 2.0, matIdx: 0 },
    { x: -8.6, z: 4.5, w: 2.2, h: 5.5, d: 2.0, matIdx: 1 },
    { x: -11.4, z: 7.8, w: 2.1, h: 4.9, d: 1.8, matIdx: 2 },
    { x: -22.4, z: 5.8, w: 2.4, h: 6.4, d: 2.2, matIdx: 3 },
    { x: -7.8, z: 7.9, w: 1.9, h: 4.3, d: 1.7, matIdx: 0 },
  ];

  for (const b of westBuildings) {
    // Deep foundation extends 2.5 units below local terrain height so no hillside building ever floats!
    const groundY = getTerrainHeight(b.x, b.z);
    const totalH = b.h + 2.4;
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(b.w, totalH, b.d), resMats[b.matIdx]);
    mesh.position.set(b.x, groundY - 2.4 + totalH * 0.5, b.z);
    if (b.rot) mesh.rotation.y = b.rot;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);

    const roofCap = new THREE.Mesh(
      new THREE.BoxGeometry(b.w + 0.14, 0.24, b.d + 0.14),
      roofTrimMat
    );
    roofCap.position.set(b.x, groundY + b.h + 0.1, b.z);
    group.add(roofCap);

    // Classic Chongqing rooftop water tank / mechanical room
    const mech = new THREE.Mesh(new THREE.BoxGeometry(b.w * 0.42, 0.55, b.d * 0.42), concreteMat);
    mech.position.set(b.x - b.w * 0.15, groundY + b.h + 0.45, b.z);
    group.add(mech);
  }

  // =========================================================================
  // 4. NORTH BANK (JIANGBEI) CONTEMPORARY FINANCIAL SKYLINE BACKDROP
  // =========================================================================
  const jiangbeiGlass = createFacadeTextures({
    seed: 7105,
    baseColor: '#4b5f73',
    trimColor: '#7f95ab',
    windowBg: '#1c2a38',
    litColors: ['#cfe6ff', '#ffe2a6', '#9cd4ff', '#ffffff'],
    cols: 7,
    rows: 10,
    litRatio: 0.54,
    style: 'glass',
  });
  const jiangbeiMat = new THREE.MeshStandardMaterial({
    map: jiangbeiGlass.map,
    emissiveMap: jiangbeiGlass.emissiveMap,
    emissive: new THREE.Color('#c2e0ff'),
    emissiveIntensity: 0.72,
    roughness: 0.28,
    metalness: 0.62,
  });
  nightEmissives.push({ mat: jiangbeiMat, base: 0.08, night: 0.92 });

  // Restrained varied contemporary Jiangbei skyline towers along northern rim (Z = -18.8)
  const crownLineMat = new THREE.MeshStandardMaterial({
    color: '#9fc5e8',
    emissive: new THREE.Color('#7cb8f0'),
    emissiveIntensity: 0.65,
    roughness: 0.3,
  });
  nightEmissives.push({ mat: crownLineMat, base: 0.1, night: 0.75 });

  const northTowers = [
    { x: -22.5, z: -18.7, w: 2.5, h: 4.8, d: 1.95, spire: false },
    { x: -18.8, z: -18.8, w: 2.1, h: 6.4, d: 1.85, spire: true },
    { x: -14.8, z: -18.9, w: 2.4, h: 5.0, d: 1.8, spire: false },
    { x: -10.5, z: -18.8, w: 2.2, h: 4.5, d: 1.85, spire: false },
    { x: -5.4, z: -18.8, w: 2.3, h: 6.1, d: 1.85, spire: true },
    { x: -1.2, z: -18.9, w: 2.5, h: 7.0, d: 1.85, spire: true },
    { x: 3.4, z: -18.8, w: 2.3, h: 5.5, d: 1.85, spire: false },
    { x: 11.8, z: -18.8, w: 2.2, h: 6.5, d: 1.8, spire: true },
  ];

  for (const nt of northTowers) {
    const gy = getTerrainHeight(nt.x, nt.z);
    const totalH = nt.h + 1.8;
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(nt.w, totalH, nt.d), jiangbeiMat);
    mesh.position.set(nt.x, gy - 1.8 + totalH * 0.5, nt.z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);

    // Architectural stepped setback penthouse cap + slim sky-blue rim accent
    const setback = new THREE.Mesh(
      new THREE.BoxGeometry(nt.w * 0.72, 0.55, nt.d * 0.72),
      roofTrimMat
    );
    setback.position.set(nt.x, gy + nt.h + 0.25, nt.z);
    group.add(setback);

    const rimLine = new THREE.Mesh(
      new THREE.BoxGeometry(nt.w + 0.06, 0.08, nt.d + 0.06),
      crownLineMat
    );
    rimLine.position.set(nt.x, gy + nt.h - 0.05, nt.z);
    group.add(rimLine);

    if (nt.spire) {
      const spire = new THREE.Mesh(
        new THREE.CylinderGeometry(0.025, 0.06, 1.35, 6),
        poleMat
      );
      spire.position.set(nt.x, gy + nt.h + 1.15, nt.z);
      group.add(spire);
    }
  }

  return {
    group,
    spiralRoadCurve,
    northBinjiangCurve,
    southBinjiangCurve,
    bridgeRoadCurve,
    update(nightFactor) {
      for (const item of nightEmissives) {
        item.mat.emissiveIntensity = item.base + nightFactor * item.night;
      }
    },
  };
}
