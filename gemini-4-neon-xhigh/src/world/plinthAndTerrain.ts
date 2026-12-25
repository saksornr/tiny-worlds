import * as THREE from 'three';
import {
  WORLD_HALF,
  WORLD_SIZE,
  WATER_LEVEL,
  PLINTH_TOP,
  LANDMARKS,
  getTerrainHeight,
  getWaterSDF,
  getPathMask,
  fbm2D,
  smoothstep,
} from './terrainMath';
import { ProceduralTextures } from './textures';

export interface TerrainAndPlinthResult {
  group: THREE.Group;
  terrainMesh: THREE.Mesh;
  waterCutawayMats: THREE.MeshPhysicalMaterial[];
}

/**
 * Creates the sculpted miniature landscape mesh, stratified cutaway sides,
 * translucent edge water cutaways, and carved rosewood tabletop plinth.
 */
export function buildTerrainAndPlinth(
  textures: ProceduralTextures
): TerrainAndPlinthResult {
  const group = new THREE.Group();
  group.name = 'TerrainAndPlinth';

  // ------------------------------------------------------------
  // 1. High-resolution sculpted terrain mesh with painterly vertex colors
  // ------------------------------------------------------------
  const segs = 168;
  const geom = new THREE.PlaneGeometry(WORLD_SIZE, WORLD_SIZE, segs, segs);
  geom.rotateX(-Math.PI / 2);

  const pos = geom.attributes.position as THREE.BufferAttribute;
  const count = pos.count;
  const colors = new Float32Array(count * 3);

  // First pass: set terrain elevations
  for (let i = 0; i < count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const y = getTerrainHeight(x, z);
    pos.setY(i, y);
  }
  geom.computeVertexNormals();
  const norm = geom.attributes.normal as THREE.BufferAttribute;

  // Color palette (linear-ready via THREE.Color)
  const cDeepBed = new THREE.Color('#1d3531');
  const cShallowBed = new THREE.Color('#4a5a4e');
  const cWetStone = new THREE.Color('#666b5d');
  const cMossDark = new THREE.Color('#3b5f39');
  const cGrassRich = new THREE.Color('#5a8347');
  const cGrassSun = new THREE.Color('#7a9d54');
  const cPathStone = new THREE.Color('#bfb6a2');
  const cPathGrout = new THREE.Color('#8c8678');
  const cZenSand = new THREE.Color('#ddd6c5');
  const cZenSandShadow = new THREE.Color('#c2baa8');
  const cCliffRock = new THREE.Color('#6f7473');
  const cCliffLight = new THREE.Color('#9fa299');
  const cTerraceMarble = new THREE.Color('#d8d3c8');
  const tmp = new THREE.Color();

  for (let i = 0; i < count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const ny = norm.getY(i);
    const sdf = getWaterSDF(x, z);
    const n1 = fbm2D(x * 0.45, z * 0.45, 3);
    const n2 = fbm2D(x * 1.4, z * 1.4, 2);

    if (sdf < 0.08) {
      // Submerged riverbed & shoreline pebbles
      const depthT = smoothstep(-0.05, -1.15, y);
      tmp.copy(cShallowBed).lerp(cDeepBed, depthT);
      tmp.offsetHSL(0, 0, n2 * 0.04);
    } else {
      // Dry ground: start with lush layered garden turf & moss
      const grassMix = smoothstep(-0.35, 0.45, n1);
      tmp.copy(cMossDark).lerp(cGrassRich, grassMix);
      if (n2 > 0.1) {
        tmp.lerp(cGrassSun, smoothstep(0.1, 0.55, n2) * 0.45);
      }

      // Wet shoreline stone embankment
      if (sdf < 0.72) {
        const bankFactor = 1 - smoothstep(0.08, 0.68, sdf);
        tmp.lerp(cWetStone, bankFactor * 0.82);
      }

      // Steep rocky mountain slopes (NW mountain & cliffs)
      const slopeRock = smoothstep(0.84, 0.52, ny);
      const highRock = smoothstep(2.45, 4.1, y);
      const rockFactor = Math.max(slopeRock, highRock * 0.78);
      if (rockFactor > 0.01) {
        const strata = 0.5 + 0.5 * Math.sin(y * 6.5 + n1 * 3.0);
        const rockCol = cCliffRock.clone().lerp(cCliffLight, strata * 0.65);
        tmp.lerp(rockCol, rockFactor * 0.92);
        // Subtle moss caps on flat ledges of mountain
        if (ny > 0.82 && y > 2.2) {
          tmp.lerp(cMossDark, 0.35);
        }
      }

      // Northeast Zen Courtyard raked white gravel with concentric ripples
      const zenX = smoothstep(5.3, 6.0, x) * (1 - smoothstep(11.6, 12.3, x));
      const zenZ = smoothstep(-11.7, -10.9, z) * (1 - smoothstep(-4.8, -4.2, z));
      const zenArea = zenX * zenZ;
      if (zenArea > 0.01) {
        const r = Math.hypot(x - 8.6, z + 8.0);
        const rake = 0.5 + 0.5 * Math.sin(r * 16.0);
        const sandCol = cZenSandShadow.clone().lerp(cZenSand, rake);
        tmp.lerp(sandCol, zenArea * 0.92);
      }

      // North Pavilion marble terrace deck tint
      const npDist = Math.hypot(
        (x - LANDMARKS.northPavilion.x) / 3.4,
        (z - LANDMARKS.northPavilion.z) / 2.8
      );
      if (npDist < 1.15) {
        const marbleM = 1 - smoothstep(0.82, 1.1, npDist);
        tmp.lerp(cTerraceMarble, marbleM * 0.85);
      }

      // Hand-laid cobblestone & flagstone garden paths
      const pathMask = getPathMask(x, z);
      if (pathMask > 0.01) {
        const cobblePattern =
          Math.sin(x * 7.2 + Math.sin(z * 3.5)) *
          Math.cos(z * 7.2 + Math.cos(x * 3.5));
        const stoneCol = cPathGrout
          .clone()
          .lerp(cPathStone, smoothstep(-0.35, 0.35, cobblePattern));
        stoneCol.offsetHSL(0, 0, n2 * 0.04);
        tmp.lerp(stoneCol, pathMask * 0.94);
      }
    }

    colors[i * 3] = tmp.r;
    colors[i * 3 + 1] = tmp.g;
    colors[i * 3 + 2] = tmp.b;
  }

  geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const terrainMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.86,
    metalness: 0.03,
  });

  const terrainMesh = new THREE.Mesh(geom, terrainMat);
  terrainMesh.name = 'DioramaTerrain';
  terrainMesh.receiveShadow = true;
  terrainMesh.castShadow = true;
  group.add(terrainMesh);

  // ------------------------------------------------------------
  // 2. Stratified Earth & Bedrock Cutaway Skirts on all 4 edges
  // ------------------------------------------------------------
  const skirtMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.92,
    metalness: 0.04,
  });

  const waterCutawayMats: THREE.MeshPhysicalMaterial[] = [];

  type SideDef = {
    name: string;
    sample: (t: number) => [number, number];
    normal: [number, number, number];
  };

  const sides: SideDef[] = [
    {
      name: 'SouthSkirt',
      sample: (t) => [-WORLD_HALF + t * WORLD_SIZE, WORLD_HALF],
      normal: [0, 0, 1],
    },
    {
      name: 'NorthSkirt',
      sample: (t) => [WORLD_HALF - t * WORLD_SIZE, -WORLD_HALF],
      normal: [0, 0, -1],
    },
    {
      name: 'EastSkirt',
      sample: (t) => [WORLD_HALF, WORLD_HALF - t * WORLD_SIZE],
      normal: [1, 0, 0],
    },
    {
      name: 'WestSkirt',
      sample: (t) => [-WORLD_HALF, -WORLD_HALF + t * WORLD_SIZE],
      normal: [-1, 0, 0],
    },
  ];

  const cTurfEdge = new THREE.Color('#3d5736');
  const cRichSoil = new THREE.Color('#4d392a');
  const cBedrockUpper = new THREE.Color('#5a5650');
  const cBedrockDeep = new THREE.Color('#343230');

  const edgeSegs = 140;
  const vertRows = 5;

  for (const side of sides) {
    const positions: number[] = [];
    const vColors: number[] = [];
    const indices: number[] = [];

    for (let i = 0; i <= edgeSegs; i++) {
      const t = i / edgeSegs;
      const [x, z] = side.sample(t);
      const topY = getTerrainHeight(x, z);

      for (let r = 0; r <= vertRows; r++) {
        const frac = r / vertRows; // 0 = top, 1 = PLINTH_TOP
        const y = THREE.MathUtils.lerp(topY, PLINTH_TOP, frac);
        positions.push(x, y, z);

        // Stratified cutaway coloring
        const col = new THREE.Color();
        if (frac < 0.14 && topY > 0.05) {
          col.copy(cTurfEdge).lerp(cRichSoil, frac / 0.14);
        } else if (frac < 0.45) {
          col.copy(cRichSoil).lerp(cBedrockUpper, (frac - 0.14) / 0.31);
        } else {
          col.copy(cBedrockUpper).lerp(cBedrockDeep, (frac - 0.45) / 0.55);
        }
        const streak = Math.sin(t * 28 + frac * 10) * 0.03;
        col.offsetHSL(0, 0, streak);
        vColors.push(col.r, col.g, col.b);
      }
    }

    const stride = vertRows + 1;
    for (let i = 0; i < edgeSegs; i++) {
      for (let r = 0; r < vertRows; r++) {
        const a = i * stride + r;
        const b = (i + 1) * stride + r;
        const c = (i + 1) * stride + (r + 1);
        const d = i * stride + (r + 1);
        indices.push(a, d, b, b, d, c);
      }
    }

    const sGeom = new THREE.BufferGeometry();
    sGeom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    sGeom.setAttribute('color', new THREE.Float32BufferAttribute(vColors, 3));
    sGeom.setIndex(indices);
    sGeom.computeVertexNormals();

    const sMesh = new THREE.Mesh(sGeom, skirtMat);
    sMesh.name = side.name;
    sMesh.castShadow = true;
    sMesh.receiveShadow = true;
    group.add(sMesh);

    // Translucent glass-jade water cutaway wall wherever edge dips below WATER_LEVEL
    const wPos: number[] = [];
    const wIdx: number[] = [];
    let wVertCount = 0;
    let inWaterSpan = false;

    for (let i = 0; i <= edgeSegs; i++) {
      const t = i / edgeSegs;
      const [x, z] = side.sample(t);
      const h = getTerrainHeight(x, z);
      if (h < WATER_LEVEL - 0.02) {
        const pushOut = 0.015;
        const wx = x + side.normal[0] * pushOut;
        const wz = z + side.normal[2] * pushOut;
        wPos.push(wx, WATER_LEVEL, wz);
        wPos.push(wx, h, wz);
        if (inWaterSpan) {
          const base = wVertCount - 2;
          wIdx.push(base, base + 1, base + 2, base + 2, base + 1, base + 3);
        }
        wVertCount += 2;
        inWaterSpan = true;
      } else {
        inWaterSpan = false;
      }
    }

    if (wIdx.length > 0) {
      const wGeom = new THREE.BufferGeometry();
      wGeom.setAttribute('position', new THREE.Float32BufferAttribute(wPos, 3));
      wGeom.setIndex(wIdx);
      wGeom.computeVertexNormals();

      const wMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#277d75'),
        emissive: new THREE.Color('#0c3330'),
        emissiveIntensity: 0.3,
        roughness: 0.08,
        metalness: 0.05,
        transmission: 0.45,
        transparent: true,
        opacity: 0.74,
        side: THREE.DoubleSide,
      });
      waterCutawayMats.push(wMat);
      const wMesh = new THREE.Mesh(wGeom, wMat);
      wMesh.name = `${side.name}_WaterCutaway`;
      group.add(wMesh);
    }
  }

  // ------------------------------------------------------------
  // 3. Handcrafted Carved Rosewood Tabletop Display Plinth (红木底座)
  // ------------------------------------------------------------
  const plinthGroup = new THREE.Group();
  plinthGroup.name = 'RosewoodPlinth';

  const rosewoodMat = new THREE.MeshStandardMaterial({
    map: textures.rosewood,
    color: new THREE.Color('#6a3a2a'),
    roughness: 0.36,
    metalness: 0.1,
  });

  const darkLacquerMat = new THREE.MeshStandardMaterial({
    map: textures.rosewood,
    color: new THREE.Color('#3b1e16'),
    roughness: 0.28,
    metalness: 0.14,
  });

  const brassMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#cfa355'),
    roughness: 0.28,
    metalness: 0.84,
  });

  // Top rosewood lip framing the cutaway
  const topLip = new THREE.Mesh(
    new THREE.BoxGeometry(WORLD_SIZE + 0.56, 0.36, WORLD_SIZE + 0.56),
    rosewoodMat
  );
  topLip.position.y = PLINTH_TOP - 0.14;
  topLip.castShadow = true;
  topLip.receiveShadow = true;
  plinthGroup.add(topLip);

  // Subtle gold inlay trim band right under the top lip
  const goldTrim = new THREE.Mesh(
    new THREE.BoxGeometry(WORLD_SIZE + 0.62, 0.06, WORLD_SIZE + 0.62),
    brassMat
  );
  goldTrim.position.y = PLINTH_TOP - 0.34;
  plinthGroup.add(goldTrim);

  // Recessed waist body
  const waist = new THREE.Mesh(
    new THREE.BoxGeometry(WORLD_SIZE + 0.15, 0.66, WORLD_SIZE + 0.15),
    darkLacquerMat
  );
  waist.position.y = PLINTH_TOP - 0.68;
  waist.castShadow = true;
  waist.receiveShadow = true;
  plinthGroup.add(waist);

  // Lower flared pedestal step
  const baseStep = new THREE.Mesh(
    new THREE.BoxGeometry(WORLD_SIZE + 1.05, 0.36, WORLD_SIZE + 1.05),
    rosewoodMat
  );
  baseStep.position.y = PLINTH_TOP - 1.15;
  baseStep.castShadow = true;
  baseStep.receiveShadow = true;
  plinthGroup.add(baseStep);

  // Four carved Ming-style corner feet (卷云足)
  const footOffsets: [number, number][] = [
    [-WORLD_HALF + 0.4, -WORLD_HALF + 0.4],
    [WORLD_HALF - 0.4, -WORLD_HALF + 0.4],
    [-WORLD_HALF + 0.4, WORLD_HALF - 0.4],
    [WORLD_HALF - 0.4, WORLD_HALF - 0.4],
  ];
  for (const [fx, fz] of footOffsets) {
    const foot = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.34, 2.4), darkLacquerMat);
    foot.position.set(fx, PLINTH_TOP - 1.46, fz);
    foot.castShadow = true;
    foot.receiveShadow = true;
    plinthGroup.add(foot);
  }

  // Ornate brass corner brackets (包角) wrapping the upper corners
  const bracketOffset = WORLD_HALF + 0.24;
  const cornerSigns: [number, number][] = [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ];
  for (const [sx, sz] of cornerSigns) {
    const b1 = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.42, 0.14), brassMat);
    b1.position.set(sx * (bracketOffset - 0.68), PLINTH_TOP - 0.16, sz * (bracketOffset + 0.04));
    plinthGroup.add(b1);

    const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.42, 1.5), brassMat);
    b2.position.set(sx * (bracketOffset + 0.04), PLINTH_TOP - 0.16, sz * (bracketOffset - 0.68));
    plinthGroup.add(b2);
  }

  // Front Engraved Brass Nameplate (南北阁 · 微缩中华)
  const plaqueFrame = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.12, 0.16), brassMat);
  plaqueFrame.position.set(0, PLINTH_TOP - 0.68, WORLD_HALF + 0.14);
  plaqueFrame.rotation.x = -0.14;
  plinthGroup.add(plaqueFrame);

  const plaqueFace = new THREE.Mesh(
    new THREE.PlaneGeometry(5.38, 0.94),
    new THREE.MeshStandardMaterial({
      map: textures.plaqueBase,
      roughness: 0.32,
      metalness: 0.55,
    })
  );
  plaqueFace.position.set(0, PLINTH_TOP - 0.68, WORLD_HALF + 0.23);
  plaqueFace.rotation.x = -0.14;
  plinthGroup.add(plaqueFace);

  // Subtle dark display-table surface shadow receiver below the feet
  const tableShadow = new THREE.Mesh(
    new THREE.CircleGeometry(28, 64),
    new THREE.ShadowMaterial({ opacity: 0.34 })
  );
  tableShadow.rotation.x = -Math.PI / 2;
  tableShadow.position.y = PLINTH_TOP - 1.63;
  tableShadow.receiveShadow = true;
  plinthGroup.add(tableShadow);

  group.add(plinthGroup);

  return { group, terrainMesh, waterCutawayMats };
}
