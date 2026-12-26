import * as THREE from 'three';
import { DIORAMA } from './config';
import { fbm, getLandSignedDistance, getTerrainHeight, smoothstep } from './terrainData';
import {
  createBrassPlaqueTexture,
  createStoneWallTexture,
  createWalnutWoodTexture,
} from './proceduralTextures';

/**
 * Builds:
 * 1. The sculpted vertex-colored Chongqing peninsula, north bank, south bank & riverbed terrain mesh
 * 2. Geological limestone cliff cutaway skirts along the 4 edges of the diorama slab
 * 3. Handcrafted museum dark-walnut plinth with brushed brass inlay & engraved Chongqing nameplate
 * 4. Architectural stone riverside seawalls/embankment rims
 */
export function buildDioramaBase(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'DioramaBase';

  const segX = 160;
  const segZ = 128;
  const geo = new THREE.PlaneGeometry(DIORAMA.WIDTH, DIORAMA.DEPTH, segX, segZ);
  geo.rotateX(-Math.PI / 2);

  const pos = geo.attributes.position as THREE.BufferAttribute;
  const colors = new Float32Array(pos.count * 3);

  const cRiverbedJade = new THREE.Color('#133332');
  const cRiverbedAmber = new THREE.Color('#3d2f1e');
  const cSeawall = new THREE.Color('#6a6c68');
  const cLimestone = new THREE.Color('#5a5d59');
  const cMossyCliff = new THREE.Color('#3c593c');
  const cLushHill = new THREE.Color('#345d38');
  const cPlazaStone = new THREE.Color('#8e8a80');
  const cOldTownPave = new THREE.Color('#7a746a');
  const cUpperPave = new THREE.Color('#95928a');
  const tmpColor = new THREE.Color();

  // First pass: set heights
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const y = getTerrainHeight(x, z);
    pos.setY(i, y);
  }

  geo.computeVertexNormals();
  const norm = geo.attributes.normal as THREE.BufferAttribute;

  // Second pass: rich artistic vertex coloring based on slope, elevation, and urban pads
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const ny = norm.getY(i);
    const { dist, zone } = getLandSignedDistance(x, z);
    const n = fbm(x * 0.35 + 11.2, z * 0.35 - 4.7);

    if (y < 0.05) {
      // Riverbed tinted by Jialing vs Yangtze silt
      const mix = smoothstep(-2, 4, z);
      tmpColor.copy(cRiverbedJade).lerp(cRiverbedAmber, mix);
      tmpColor.multiplyScalar(0.85 + n * 0.3);
    } else if (dist < 1.15) {
      // Concrete & limestone embankment wall / riverside steps
      tmpColor.copy(cSeawall).lerp(cPlazaStone, smoothstep(0.3, 1.1, dist));
    } else if (ny < 0.72) {
      // Steep Chongqing cliff face: striated dark grey limestone with lush green moss streaks
      tmpColor.copy(cLimestone).lerp(cMossyCliff, smoothstep(0.38, 0.72, n));
      const strata = 0.92 + 0.14 * Math.sin(y * 3.8 + n * 4.0);
      tmpColor.multiplyScalar(strata);
    } else {
      // Flat terraces vs natural green hillsides
      tmpColor.copy(cLushHill).lerp(cMossyCliff, n * 0.55);

      // Upper Jiefangbei / Cangbai plateau stone paving
      if (zone === 'yuzhong' && y > 8.4 && x > -5.5 && x < 9.2 && z > -1.8 && z < 4.4) {
        tmpColor.copy(cUpperPave).multiplyScalar(0.94 + n * 0.1);
      }
      // Old Quarter mid-terrace warm stone paving
      else if (zone === 'yuzhong' && y > 4.2 && y < 5.6 && x > -6.8 && x < 6.2 && z > 4.8 && z < 8.8) {
        tmpColor.copy(cOldTownPave).multiplyScalar(0.92 + n * 0.14);
      }
      // Raffles City & Chaotianmen prow architectural granite plaza
      else if (zone === 'yuzhong' && x > 10.2 && z > -4.6 && z < 6.4) {
        tmpColor.copy(cPlazaStone).multiplyScalar(0.95 + n * 0.1);
      }
      // Liziba viewing deck & Binjiang riverside promenade
      else if (zone === 'yuzhong' && y < 1.75 && (z < -4.2 || z > 8.5)) {
        tmpColor.copy(cPlazaStone).multiplyScalar(0.88 + n * 0.1);
      }
      // North Bank urban terrace
      else if (zone === 'north' && y > 5.2) {
        tmpColor.copy(cOldTownPave).multiplyScalar(0.9 + n * 0.12);
      }
    }

    colors[i * 3] = tmpColor.r;
    colors[i * 3 + 1] = tmpColor.g;
    colors[i * 3 + 2] = tmpColor.b;
  }

  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const terrainMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.88,
    metalness: 0.04,
  });

  const terrainMesh = new THREE.Mesh(geo, terrainMat);
  terrainMesh.receiveShadow = true;
  terrainMesh.castShadow = true;
  terrainMesh.name = 'ChongqingTerrain';
  group.add(terrainMesh);

  // Build geological cutaway rock walls sealing all 4 perimeter edges from terrain height down to plinth top
  const stoneTex = createStoneWallTexture();
  const cutawayMat = new THREE.MeshStandardMaterial({
    color: '#3c4045',
    map: stoneTex,
    roughness: 0.92,
    metalness: 0.05,
  });

  const skirts = buildPerimeterSkirts(segX, segZ, cutawayMat);
  group.add(skirts);

  // Handcrafted Museum Walnut & Brass Tabletop Plinth
  const plinth = buildWalnutBrassPlinth();
  group.add(plinth);

  return group;
}

function buildPerimeterSkirts(
  segX: number,
  segZ: number,
  mat: THREE.Material
): THREE.Group {
  const skirtGroup = new THREE.Group();
  const baseY = DIORAMA.PLINTH_TOP_Y - 0.04;

  const makeEdgeWall = (
    samples: number,
    getPoint: (t: number) => [number, number],
    flip: boolean
  ) => {
    const positions: number[] = [];
    const uvs: number[] = [];
    const indices: number[] = [];

    for (let i = 0; i <= samples; i++) {
      const t = i / samples;
      const [x, z] = getPoint(t);
      const topY = Math.max(baseY + 0.02, getTerrainHeight(x, z));

      positions.push(x, topY, z);
      uvs.push(t * 6, (topY - baseY) * 0.35);

      positions.push(x, baseY, z);
      uvs.push(t * 6, 0);

      if (i < samples) {
        const a = i * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        if (flip) {
          indices.push(a, c, b, b, c, d);
        } else {
          indices.push(a, b, c, b, d, c);
        }
      }
    }

    const wallGeo = new THREE.BufferGeometry();
    wallGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    wallGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    wallGeo.setIndex(indices);
    wallGeo.computeVertexNormals();

    const mesh = new THREE.Mesh(wallGeo, mat);
    mesh.receiveShadow = true;
    mesh.castShadow = true;
    return mesh;
  };

  // South edge (+Z)
  skirtGroup.add(
    makeEdgeWall(
      segX,
      (t) => [-DIORAMA.HALF_W + t * DIORAMA.WIDTH, DIORAMA.HALF_D],
      false
    )
  );
  // North edge (-Z)
  skirtGroup.add(
    makeEdgeWall(
      segX,
      (t) => [-DIORAMA.HALF_W + t * DIORAMA.WIDTH, -DIORAMA.HALF_D],
      true
    )
  );
  // West edge (-X)
  skirtGroup.add(
    makeEdgeWall(
      segZ,
      (t) => [-DIORAMA.HALF_W, -DIORAMA.HALF_D + t * DIORAMA.DEPTH],
      false
    )
  );
  // East edge (+X)
  skirtGroup.add(
    makeEdgeWall(
      segZ,
      (t) => [DIORAMA.HALF_W, -DIORAMA.HALF_D + t * DIORAMA.DEPTH],
      true
    )
  );

  return skirtGroup;
}

function buildWalnutBrassPlinth(): THREE.Group {
  const plinth = new THREE.Group();
  plinth.name = 'MuseumPlinth';

  const walnutTex = createWalnutWoodTexture();
  const walnutMat = new THREE.MeshStandardMaterial({
    map: walnutTex,
    roughness: 0.42,
    metalness: 0.08,
  });

  const darkWalnutMat = new THREE.MeshStandardMaterial({
    color: '#1e120c',
    roughness: 0.5,
    metalness: 0.06,
  });

  const brassMat = new THREE.MeshStandardMaterial({
    color: '#d4af63',
    roughness: 0.28,
    metalness: 0.86,
  });

  // Upper wooden collar framing the diorama rock/water slab
  const upperH = 0.95;
  const upperBox = new THREE.Mesh(
    new THREE.BoxGeometry(DIORAMA.WIDTH + 0.85, upperH, DIORAMA.DEPTH + 0.85),
    walnutMat
  );
  upperBox.position.y = DIORAMA.PLINTH_TOP_Y - upperH * 0.5 + 0.04;
  upperBox.receiveShadow = true;
  upperBox.castShadow = true;
  plinth.add(upperBox);

  // Sleek recessed brushed-brass mid-band
  const brassBand = new THREE.Mesh(
    new THREE.BoxGeometry(DIORAMA.WIDTH + 1.05, 0.16, DIORAMA.DEPTH + 1.05),
    brassMat
  );
  brassBand.position.y = DIORAMA.PLINTH_TOP_Y - upperH - 0.04;
  plinth.add(brassBand);

  // Stepped wider lower museum pedestal base
  const lowerH = 0.95;
  const lowerBox = new THREE.Mesh(
    new THREE.BoxGeometry(DIORAMA.WIDTH + 1.7, lowerH, DIORAMA.DEPTH + 1.7),
    darkWalnutMat
  );
  lowerBox.position.y = DIORAMA.PLINTH_TOP_Y - upperH - 0.12 - lowerH * 0.5;
  lowerBox.receiveShadow = true;
  plinth.add(lowerBox);

  // Subtle brass top lip around perimeter
  const rimThickness = 0.18;
  const rimH = 0.14;
  const rimY = DIORAMA.PLINTH_TOP_Y + 0.04;
  const rimNorth = new THREE.Mesh(
    new THREE.BoxGeometry(DIORAMA.WIDTH + 0.9, rimH, rimThickness),
    brassMat
  );
  rimNorth.position.set(0, rimY, -(DIORAMA.HALF_D + 0.36));
  const rimSouth = rimNorth.clone();
  rimSouth.position.z = DIORAMA.HALF_D + 0.36;

  const rimWest = new THREE.Mesh(
    new THREE.BoxGeometry(rimThickness, rimH, DIORAMA.DEPTH + 0.9),
    brassMat
  );
  rimWest.position.set(-(DIORAMA.HALF_W + 0.36), rimY, 0);
  const rimEast = rimWest.clone();
  rimEast.position.x = DIORAMA.HALF_W + 0.36;
  plinth.add(rimNorth, rimSouth, rimWest, rimEast);

  // Engraved Chongqing Brass Nameplate mounted on the front (+Z) face AND east (+X) face
  const plaqueTex = createBrassPlaqueTexture();
  const plaqueMat = new THREE.MeshStandardMaterial({
    map: plaqueTex,
    roughness: 0.32,
    metalness: 0.78,
  });

  const frontPlaque = new THREE.Mesh(new THREE.BoxGeometry(10.8, 1.38, 0.14), plaqueMat);
  frontPlaque.position.set(0, DIORAMA.PLINTH_TOP_Y - 1.05, DIORAMA.HALF_D + 0.88);
  frontPlaque.rotation.x = -0.08;
  plinth.add(frontPlaque);

  // Subtle brass bevel frame behind plaque
  const frontBevel = new THREE.Mesh(new THREE.BoxGeometry(11.08, 1.56, 0.1), brassMat);
  frontBevel.position.set(0, DIORAMA.PLINTH_TOP_Y - 1.05, DIORAMA.HALF_D + 0.82);
  frontBevel.rotation.x = -0.08;
  plinth.add(frontBevel);

  return plinth;
}
