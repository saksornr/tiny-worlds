import * as THREE from 'three';

// Shared diorama coordinate constants & deterministic layout helpers
export const DIORAMA_HALF_W = 30; // X: -30 .. +30 (width 60)
export const DIORAMA_HALF_D = 24; // Z: -24 .. +24 (depth 48)
export const WATER_Y = 0.0;
export const BED_Y = -2.2;
export const PLINTH_TOP_Y = -2.2;
export const PLINTH_BOT_Y = -5.2;

export const PROMENADE_Y = 1.02;
export const ROAD_Y = 1.82;
export const ROAD_WIDTH = 3.0;
export const PLATEAU_Y = 11.5;

export const BRIDGE_X = 14.8;
export const BRIDGE_DECK_Y = 11.5;
export const BRIDGE_RAIL_Y = 9.75;

// Deterministic PRNG (Mulberry32)
export function createRng(seed = 20260401) {
  let a = seed >>> 0;
  return function rng() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Smooth 2D value noise for rock sculpting & strata
function hash2(ix, iz) {
  const n = Math.sin(ix * 127.1 + iz * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

export function noise2D(x, z) {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uz = fz * fz * (3 - 2 * fz);
  const a = hash2(ix, iz);
  const b = hash2(ix + 1, iz);
  const c = hash2(ix, iz + 1);
  const d = hash2(ix + 1, iz + 1);
  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
}

export function fbm2D(x, z, octaves = 3) {
  let val = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    val += amp * noise2D(x * freq, z * freq);
    freq *= 2.02;
    amp *= 0.5;
  }
  return val;
}

// Iconic gently sweeping Jialing River curves
export function riverNorthZ(x) {
  return 1.6 + 1.8 * Math.sin(x * 0.085 + 0.5) - 0.04 * x;
}

export function riverWidth(x) {
  return 13.5 + 1.0 * Math.cos(x * 0.07);
}

export function riverSouthZ(x) {
  return riverNorthZ(x) + riverWidth(x);
}

export function roadCenterZ(x) {
  return riverNorthZ(x) - 3.35;
}

export function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

// South bank (Nan'an) heightfield — kept low centrally for clean hero sightline
export function southBankHeight(x, z) {
  const sz = riverSouthZ(x);
  const d = z - sz; // distance inland from water edge
  if (d <= 0) return -0.9;
  const leveeRise = smoothstep(0.0, 0.35, d) * 1.08;
  // Scenic knoll on the West (Yikeshu Pavilion)
  const westDist = Math.hypot((x + 21.0) / 11.5, (z - 21.0) / 7.5);
  const westKnoll = Math.pow(Math.max(0, 1.0 - westDist), 1.45) * 3.45;
  // Ropeway terrace plateau on the East
  const eastDist = Math.hypot((x - 25.0) / 8.5, (z - 20.6) / 6.2);
  const eastTerrace = smoothstep(1.0, 0.42, eastDist) * 3.25;
  const micro = (fbm2D(x * 0.25 + 11.0, z * 0.25 - 4.0, 2) - 0.5) * 0.22 * smoothstep(2.0, 5.0, d);
  // Subtle lower riverside walk
  const inlandScale = smoothstep(1.8, 3.6, d);
  return leveeRise + (westKnoll + eastTerrace + micro) * inlandScale;
}

// Build a watertight heightfield slab with side skirts down to BED_Y
function buildTerrainSlab({ xMin, xMax, zFuncMin, zFuncMax, segX, segZ, heightFn, topMat, sideMat }) {
  const group = new THREE.Group();
  const cols = segX + 1;
  const rows = segZ + 1;

  const positions = [];
  const uvs = [];
  const indices = [];
  const grid = [];

  for (let iz = 0; iz <= segZ; iz++) {
    const vz = iz / segZ;
    const row = [];
    for (let ix = 0; ix <= segX; ix++) {
      const vx = ix / segX;
      const x = xMin + (xMax - xMin) * vx;
      const z0 = zFuncMin(x);
      const z1 = zFuncMax(x);
      const z = z0 + (z1 - z0) * vz;
      const y = heightFn(x, z, vx, vz);
      positions.push(x, y, z);
      uvs.push(x * 0.08, z * 0.08);
      row.push([x, y, z]);
    }
    grid.push(row);
  }

  for (let iz = 0; iz < segZ; iz++) {
    for (let ix = 0; ix < segX; ix++) {
      const a = iz * cols + ix;
      const b = a + 1;
      const c = a + cols;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  const topGeo = new THREE.BufferGeometry();
  topGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  topGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  topGeo.setIndex(indices);
  topGeo.computeVertexNormals();
  const topMesh = new THREE.Mesh(topGeo, topMat);
  topMesh.receiveShadow = true;
  topMesh.castShadow = true;
  group.add(topMesh);

  // Helper to build vertical skirt wall along an ordered polyline of [x, y, z]
  function addSkirt(pts, flip = false) {
    const sp = [];
    const suv = [];
    const si = [];
    let dist = 0;
    for (let i = 0; i < pts.length; i++) {
      const [px, py, pz] = pts[i];
      if (i > 0) {
        dist += Math.hypot(px - pts[i - 1][0], pz - pts[i - 1][2]);
      }
      sp.push(px, py, pz);
      suv.push(dist * 0.08, (py - BED_Y) * 0.09);
      sp.push(px, BED_Y, pz);
      suv.push(dist * 0.08, 0);
    }
    for (let i = 0; i < pts.length - 1; i++) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      if (flip) si.push(a, c, b, b, c, d);
      else si.push(a, b, c, b, d, c);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(suv, 2));
    geo.setIndex(si);
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, sideMat);
    mesh.receiveShadow = true;
    mesh.castShadow = true;
    group.add(mesh);
  }

  addSkirt(grid[0], true); // min Z
  addSkirt(grid[segZ], false); // max Z
  addSkirt(grid.map((r) => r[0]), false); // min X
  addSkirt(grid.map((r) => r[segX]), true); // max X

  return group;
}

// Ribbon strip mesh following river curve for promenade / road / levee
export function buildCurvedRibbon({ xMin, xMax, segs, zStartFn, zEndFn, y, thickness, mat, uvScaleX = 0.14, uvScaleZ = 1.0 }) {
  const geo = new THREE.BufferGeometry();
  const pos = [];
  const uv = [];
  const idx = [];

  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const x = xMin + (xMax - xMin) * t;
    const z0 = zStartFn(x);
    const z1 = zEndFn(x);
    pos.push(x, y, z0, x, y, z1);
    uv.push(x * uvScaleX, 0, x * uvScaleX, uvScaleZ);
  }
  for (let i = 0; i < segs; i++) {
    const a = i * 2;
    const b = a + 1;
    const c = a + 2;
    const d = a + 3;
    idx.push(a, b, c, b, d, c);
  }
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();

  const top = new THREE.Mesh(geo, mat);
  top.receiveShadow = true;
  top.castShadow = false;

  if (!thickness || thickness <= 0) return top;

  const grp = new THREE.Group();
  grp.add(top);

  const sideMat = mat.clone();
  function skirt(zFn, flip) {
    const sp = [];
    const suv = [];
    const si = [];
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const x = xMin + (xMax - xMin) * t;
      const z = zFn(x);
      sp.push(x, y, z, x, y - thickness, z);
      suv.push(x * 0.1, 1, x * 0.1, 0);
    }
    for (let i = 0; i < segs; i++) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      if (flip) si.push(a, c, b, b, c, d);
      else si.push(a, b, c, b, d, c);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(suv, 2));
    g.setIndex(si);
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, sideMat);
    m.receiveShadow = true;
    m.castShadow = true;
    grp.add(m);
  }
  skirt(zStartFn, true);
  skirt(zEndFn, false);
  return grp;
}

export function buildDioramaBaseAndTerrain(textures) {
  const root = new THREE.Group();
  root.name = 'diorama-terrain-base';

  const W = DIORAMA_HALF_W * 2;
  const D = DIORAMA_HALF_D * 2;

  // === 1. Museum-Grade Dark Walnut Plinth ===
  const walnutMat = new THREE.MeshStandardMaterial({
    map: textures.walnut,
    roughness: 0.42,
    metalness: 0.08,
  });
  const walnutDarkMat = new THREE.MeshStandardMaterial({
    color: 0x241712,
    roughness: 0.55,
    metalness: 0.1,
  });
  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xc99c57,
    roughness: 0.28,
    metalness: 0.85,
  });

  // Main stepped bevel plinth
  const plinthMain = new THREE.Mesh(new THREE.BoxGeometry(W + 1.2, 2.35, D + 1.2), walnutMat);
  plinthMain.position.set(0, -3.52, 0);
  plinthMain.receiveShadow = true;
  plinthMain.castShadow = true;
  root.add(plinthMain);

  // Subtle recessed waist molding
  const plinthFoot = new THREE.Mesh(new THREE.BoxGeometry(W + 2.1, 0.72, D + 2.1), walnutDarkMat);
  plinthFoot.position.set(0, -4.84, 0);
  plinthFoot.receiveShadow = true;
  plinthFoot.castShadow = true;
  root.add(plinthFoot);

  // Brushed brass trim band framing top of plinth
  const brassBand = new THREE.Mesh(new THREE.BoxGeometry(W + 1.38, 0.16, D + 1.38), brassMat);
  brassBand.position.set(0, -2.28, 0);
  root.add(brassBand);

  // Thin brass lower accent fillet
  const brassFootBand = new THREE.Mesh(new THREE.BoxGeometry(W + 2.22, 0.08, D + 2.22), brassMat);
  brassFootBand.position.set(0, -4.46, 0);
  root.add(brassFootBand);

  // Engraved Brass Nameplate on front (+Z) face
  const plaqueGeo = new THREE.BoxGeometry(15.6, 1.32, 0.16);
  const plaqueFrame = new THREE.Mesh(plaqueGeo, brassMat);
  plaqueFrame.position.set(0, -3.56, DIORAMA_HALF_D + 0.64);
  root.add(plaqueFrame);

  const plaqueFaceMat = new THREE.MeshStandardMaterial({
    map: textures.plaque,
    roughness: 0.34,
    metalness: 0.72,
  });
  const plaqueFace = new THREE.Mesh(new THREE.PlaneGeometry(15.1, 1.06), plaqueFaceMat);
  plaqueFace.position.set(0, -3.56, DIORAMA_HALF_D + 0.73);
  root.add(plaqueFace);

  // === 2. Riverbed Floor (cutaway basin) ===
  const riverbedMat = new THREE.MeshStandardMaterial({
    color: 0x1d2b2a,
    map: textures.sandstone,
    roughness: 0.96,
    metalness: 0.0,
  });
  const bedMesh = new THREE.Mesh(new THREE.BoxGeometry(W - 0.04, 0.35, D - 0.04), riverbedMat);
  bedMesh.position.set(0, BED_Y - 0.16, 0);
  bedMesh.receiveShadow = true;
  root.add(bedMesh);

  // === 3. Stratified Sandstone Side Walls & Cliff Material ===
  const strataMat = new THREE.MeshStandardMaterial({
    map: textures.strata,
    bumpMap: textures.strata,
    bumpScale: 0.18,
    roughness: 0.9,
    metalness: 0.02,
  });
  const cliffMat = new THREE.MeshStandardMaterial({
    map: textures.sandstone,
    bumpMap: textures.sandstone,
    bumpScale: 0.2,
    roughness: 0.9,
    metalness: 0.02,
    color: 0x7d766b,
  });
  const grassMossMat = new THREE.MeshStandardMaterial({
    color: 0x4b6944,
    map: textures.moss,
    roughness: 0.95,
    metalness: 0.0,
  });
  const stonePlazaMat = new THREE.MeshStandardMaterial({
    map: textures.plazaStone,
    bumpMap: textures.plazaStone,
    bumpScale: 0.05,
    roughness: 0.82,
    metalness: 0.05,
  });
  const asphaltMat = new THREE.MeshStandardMaterial({
    map: textures.road,
    roughness: 0.72,
    metalness: 0.06,
  });
  const leveeMat = new THREE.MeshStandardMaterial({
    map: textures.masonry,
    bumpMap: textures.masonry,
    bumpScale: 0.12,
    roughness: 0.86,
    color: 0xb7aa98,
  });

  // === 4. Yuzhong Peninsula Upper Cliff & Plateau (North Bank) ===
  // From Z = -24 to riverNorthZ(x) - 4.8
  // Steep Chongqing rock escarpment rising from ROAD_Y (1.82) up to PLATEAU_Y (11.5) between Z ≈ -4.8 and -9.8!
  const northTerrain = buildTerrainSlab({
    xMin: -DIORAMA_HALF_W,
    xMax: DIORAMA_HALF_W,
    zFuncMin: () => -DIORAMA_HALF_D,
    zFuncMax: (x) => riverNorthZ(x) - 4.6,
    segX: 72,
    segZ: 44,
    heightFn: (x, z) => {
      const roadEdgeZ = riverNorthZ(x) - 4.6;
      const distIn = roadEdgeZ - z; // 0 at back of Binjiang Road, increases going north (-Z)
      // Base shelf for Binjiang buildings/hotpot terrace/Liziba road edge
      // Create distinct carved cliff profile: flatter pocket at Hotpot (-13..-6.8), steeper behind Hongyadong (-6.5..+9.5)
      const isHotpotPocket = smoothstep(-14.5, -12.0, x) * (1 - smoothstep(-7.5, -5.8, x));
      const isLiziba = smoothstep(-25.8, -24.2, x) * (1 - smoothstep(-15.2, -13.8, x));
      const cliffStart = 0.6 + isHotpotPocket * 3.0 + isLiziba * 3.6;
      const cliffEnd = cliffStart + 5.2 + (isHotpotPocket ? 1.4 : 0);
      const t = smoothstep(cliffStart, cliffEnd, distIn);
      let h = ROAD_Y + t * (PLATEAU_Y - ROAD_Y);
      // Slight plateau rise behind Jiefangbei skyline
      const backRise = smoothstep(-18.5, -24.0, z) * 0.9;
      h += backRise;
      // Organic rock crags on steep slope only
      const slopeWeight = 4 * t * (1 - t);
      const crag = (fbm2D(x * 0.32 + 4.2, z * 0.38 - 1.7, 3) - 0.45) * 1.15 * slopeWeight;
      // Flatten nicely inside Liziba pad so building sits flush
      const lizibaFlat = isLiziba * (1 - smoothstep(0.0, 5.5, distIn));
      h = h * (1 - lizibaFlat) + ROAD_Y * lizibaFlat;
      return h + crag;
    },
    topMat: cliffMat,
    sideMat: strataMat,
  });
  root.add(northTerrain);

  // Upper Plateau crisp stone deck layer (Z: -24 .. -9.2) at Y = PLATEAU_Y + 0.04 for Jiefangbei & skyline
  const plateauDeck = new THREE.Mesh(
    new THREE.BoxGeometry(W - 0.08, 1.35, 14.5),
    stonePlazaMat
  );
  plateauDeck.position.set(0, PLATEAU_Y - 0.62, -16.72);
  plateauDeck.receiveShadow = true;
  root.add(plateauDeck);

  // Slight raised lush rock ridge edge framing north-west and north-east
  // Add sharp angular faceted sandstone cliff ledges (no smooth oval spheres!)
  const rockMat = new THREE.MeshStandardMaterial({
    color: 0x6f6960,
    bumpMap: textures.sandstone,
    bumpScale: 0.14,
    roughness: 0.92,
    metalness: 0.02,
    flatShading: true,
  });
  const strataLedgeGeo = new THREE.CylinderGeometry(1.0, 1.18, 0.95, 7, 1);
  const rPos = strataLedgeGeo.attributes.position;
  const rockRng = createRng(99412);
  for (let i = 0; i < rPos.count; i++) {
    rPos.setX(i, rPos.getX(i) * (0.86 + rockRng() * 0.28));
    rPos.setZ(i, rPos.getZ(i) * (0.86 + rockRng() * 0.28));
  }
  strataLedgeGeo.computeVertexNormals();

  const cliffRocks = new THREE.InstancedMesh(strataLedgeGeo, rockMat, 46);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 46; i++) {
    let rx, ry, rz, sx, sy, sz;
    if (i < 10) {
      // West cliff stepped sandstone slabs flanking Liziba rock portal
      rx = -28.6 + rockRng() * 3.8;
      rz = -8.4 + rockRng() * 3.0;
      ry = 2.1 + rockRng() * 7.2;
      if (rz > -8.6 && rz < -5.2 && ry > 5.0 && ry < 9.8) ry = 10.6;
      sx = 1.4 + rockRng() * 1.4;
      sy = 0.8 + rockRng() * 1.4;
      sz = 1.2 + rockRng() * 1.2;
    } else if (i < 24) {
      // East cliff stepped sandstone ledges flanking Qiansimen Bridge & Ropeway
      rx = 16.5 + rockRng() * 12.2;
      rz = riverNorthZ(rx) - 9.0 + rockRng() * 3.4;
      ry = 2.4 + rockRng() * 6.8;
      sx = 1.6 + rockRng() * 1.7;
      sy = 0.7 + rockRng() * 1.2;
      sz = 1.2 + rockRng() * 1.4;
    } else {
      // Low shoreline crag boulders tucked along South Bank & water edge
      rx = -28.0 + rockRng() * 56.0;
      rz = riverSouthZ(rx) - 0.1 + rockRng() * 0.55;
      ry = -0.15 + rockRng() * 0.3;
      sx = 0.7 + rockRng() * 1.1;
      sy = 0.38 + rockRng() * 0.45;
      sz = 0.6 + rockRng() * 0.9;
    }
    dummy.position.set(rx, ry, rz);
    dummy.scale.set(sx, sy, sz);
    dummy.rotation.set((rockRng() - 0.5) * 0.18, rockRng() * Math.PI * 2, (rockRng() - 0.5) * 0.18);
    dummy.updateMatrix();
    cliffRocks.setMatrixAt(i, dummy.matrix);
  }
  cliffRocks.instanceMatrix.needsUpdate = true;
  cliffRocks.castShadow = true;
  cliffRocks.receiveShadow = true;
  root.add(cliffRocks);

  // === 5. Binjiang Road (嘉滨路) & Riverfront Promenade ===
  const roadRibbon = buildCurvedRibbon({
    xMin: -DIORAMA_HALF_W,
    xMax: DIORAMA_HALF_W,
    segs: 64,
    zStartFn: (x) => riverNorthZ(x) - 4.85,
    zEndFn: (x) => riverNorthZ(x) - 1.85,
    y: ROAD_Y,
    thickness: 0.88,
    mat: asphaltMat,
    uvScaleX: 0.25,
    uvScaleZ: 1.0,
  });
  roadRibbon.name = 'binjiang-road';
  root.add(roadRibbon);

  // Concrete sidewalk curb on south edge of Binjiang Road
  const curbRibbon = buildCurvedRibbon({
    xMin: -DIORAMA_HALF_W,
    xMax: DIORAMA_HALF_W,
    segs: 64,
    zStartFn: (x) => riverNorthZ(x) - 1.92,
    zEndFn: (x) => riverNorthZ(x) - 1.62,
    y: ROAD_Y + 0.08,
    thickness: 0.88,
    mat: stonePlazaMat,
    uvScaleX: 0.2,
    uvScaleZ: 0.3,
  });
  root.add(curbRibbon);

  // Lower stone levee promenade (Y = 1.02) hugging the water
  const northPromenade = buildCurvedRibbon({
    xMin: -DIORAMA_HALF_W,
    xMax: DIORAMA_HALF_W,
    segs: 64,
    zStartFn: (x) => riverNorthZ(x) - 1.75,
    zEndFn: (x) => riverNorthZ(x) + 0.15,
    y: PROMENADE_Y,
    thickness: BED_Y * -1 + PROMENADE_Y,
    mat: leveeMat,
    uvScaleX: 0.18,
    uvScaleZ: 0.65,
  });
  northPromenade.name = 'north-promenade';
  root.add(northPromenade);

  // Decorative dark stone drainage arches along north seawall (classic Chongqing flood-mark detail!)
  const archMat = new THREE.MeshStandardMaterial({ color: 0x161717, roughness: 0.95 });
  for (let x = -22; x <= 24; x += 9.5) {
    if (Math.abs(x - BRIDGE_X) < 3.0) continue;
    const az = riverNorthZ(x) + 0.18;
    const arch = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.32, 12, 1, false, 0, Math.PI), archMat);
    arch.rotation.set(Math.PI / 2, 0, 0);
    arch.position.set(x, 0.18, az);
    root.add(arch);
  }

  // Hotpot terrace wider paving slab beside Hongyadong West flank
  const hotpotPad = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.6, 5.4), stonePlazaMat);
  hotpotPad.position.set(-10.1, ROAD_Y - 0.27, riverNorthZ(-10.1) - 6.8);
  hotpotPad.receiveShadow = true;
  root.add(hotpotPad);

  // Authentic crisp pedestrian zebra crosswalk across Binjiang Road at Hongyadong entrance!
  const stripeMat = new THREE.MeshStandardMaterial({ color: 0xe8e5dc, roughness: 0.72 });
  const cwX = 1.5;
  const cwZ = roadCenterZ(cwX);
  for (let i = -3; i <= 3; i++) {
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.025, 0.22), stripeMat);
    stripe.position.set(cwX, ROAD_Y + 0.016, cwZ + i * 0.42);
    root.add(stripe);
  }

  // Subtle rock cliff retaining wall under Hongyadong
  const backWallMat = new THREE.MeshStandardMaterial({
    map: textures.strata,
    roughness: 0.9,
    color: 0x7e6d5d,
  });
  const eastCutWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, PLATEAU_Y - BED_Y, 15.0), strataMat);
  eastCutWall.position.set(DIORAMA_HALF_W - 0.15, (PLATEAU_Y + BED_Y) * 0.5, -16.5);
  root.add(eastCutWall);
  void backWallMat;

  // === 6. Nan'an South Bank (Front-side terraced park, pavilion knoll & ropeway terrace) ===
  const southTerrain = buildTerrainSlab({
    xMin: -DIORAMA_HALF_W,
    xMax: DIORAMA_HALF_W,
    zFuncMin: (x) => riverSouthZ(x),
    zFuncMax: () => DIORAMA_HALF_D,
    segX: 68,
    segZ: 28,
    heightFn: (x, z) => southBankHeight(x, z),
    topMat: grassMossMat,
    sideMat: strataMat,
  });
  southTerrain.name = 'south-bank-terrain';
  root.add(southTerrain);

  // Paved South Bank riverfront walkway
  const southPromenade = buildCurvedRibbon({
    xMin: -DIORAMA_HALF_W,
    xMax: DIORAMA_HALF_W,
    segs: 64,
    zStartFn: (x) => riverSouthZ(x) - 0.12,
    zEndFn: (x) => riverSouthZ(x) + 2.15,
    y: PROMENADE_Y + 0.08,
    thickness: 3.3,
    mat: leveeMat,
    uvScaleX: 0.16,
    uvScaleZ: 0.65,
  });
  southPromenade.name = 'south-promenade';
  root.add(southPromenade);

  // Scenic paved plaza pad at East South-Bank Ropeway terminal
  const ropewayPad = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.7, 1.3, 12), stonePlazaMat);
  ropewayPad.position.set(25.0, 3.65, 20.0);
  ropewayPad.receiveShadow = true;
  ropewayPad.castShadow = true;
  root.add(ropewayPad);

  // Scenic paved lookout terrace around West South-Bank Yikeshu Pavilion
  const pavPad = new THREE.Mesh(new THREE.CylinderGeometry(4.1, 4.6, 0.9, 8), stonePlazaMat);
  pavPad.position.set(-21.0, 4.1, 20.8);
  pavPad.receiveShadow = true;
  pavPad.castShadow = true;
  root.add(pavPad);

  // Low center South Bank stone plaza & steps down to river dock
  const southPlaza = new THREE.Mesh(new THREE.BoxGeometry(14.5, 0.18, 4.0), stonePlazaMat);
  southPlaza.position.set(-1.5, 1.15, 19.6);
  southPlaza.receiveShadow = true;
  root.add(southPlaza);

  // Small wooden river dock jutting out from South Bank for sampan mood
  const dockWoodMat = new THREE.MeshStandardMaterial({ color: 0x5d432e, roughness: 0.85 });
  const dockZ = riverSouthZ(-3.2) - 1.1;
  const dock = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.2, 2.5), dockWoodMat);
  dock.position.set(-3.2, 0.42, dockZ);
  dock.castShadow = true;
  dock.receiveShadow = true;
  root.add(dock);
  for (const dx of [-1.3, 0, 1.3]) {
    for (const dz of [-1.0, 0.8]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 1.75, 8), dockWoodMat);
      post.position.set(-3.2 + dx, 0.05, dockZ + dz);
      root.add(post);
    }
  }

  // === 7. Resin-Pour Translucent River Side Walls (Fast Glossy Diorama Cutaway!) ===
  const resinMat = new THREE.MeshPhysicalMaterial({
    color: 0x186161,
    transparent: true,
    opacity: 0.62,
    roughness: 0.08,
    metalness: 0.05,
    clearcoat: 0.85,
    clearcoatRoughness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  // West river cutaway plane (X = -30)
  const westW = riverSouthZ(-DIORAMA_HALF_W) - riverNorthZ(-DIORAMA_HALF_W) + 0.4;
  const westResin = new THREE.Mesh(new THREE.PlaneGeometry(westW, WATER_Y - BED_Y), resinMat);
  westResin.rotation.y = -Math.PI / 2;
  westResin.position.set(
    -DIORAMA_HALF_W,
    (WATER_Y + BED_Y) * 0.5,
    (riverNorthZ(-DIORAMA_HALF_W) + riverSouthZ(-DIORAMA_HALF_W)) * 0.5
  );
  root.add(westResin);

  // East river cutaway plane (X = +30)
  const eastW = riverSouthZ(DIORAMA_HALF_W) - riverNorthZ(DIORAMA_HALF_W) + 0.4;
  const eastResin = new THREE.Mesh(new THREE.PlaneGeometry(eastW, WATER_Y - BED_Y), resinMat);
  eastResin.rotation.y = Math.PI / 2;
  eastResin.position.set(
    DIORAMA_HALF_W,
    (WATER_Y + BED_Y) * 0.5,
    (riverNorthZ(DIORAMA_HALF_W) + riverSouthZ(DIORAMA_HALF_W)) * 0.5
  );
  root.add(eastResin);

  // Add subtle tunnel mouth end-caps for Binjiang Road at X = ±30 so cars emerge naturally
  const tunnelCapMat = new THREE.MeshStandardMaterial({ color: 0x121316, roughness: 0.95 });
  const portalStoneMat = new THREE.MeshStandardMaterial({ map: textures.masonry, roughness: 0.88, color: 0x8d8274 });
  for (const side of [-1, 1]) {
    const px = side * (DIORAMA_HALF_W - 0.1);
    const pz = roadCenterZ(px);
    const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.6, 2.2, 3.2), tunnelCapMat);
    mouth.position.set(px + side * 0.12, ROAD_Y + 1.0, pz);
    root.add(mouth);

    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.55, 4.1), portalStoneMat);
    frame.position.set(px - side * 0.35, ROAD_Y + 2.25, pz);
    root.add(frame);

    const sidePierL = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.2, 0.52), portalStoneMat);
    sidePierL.position.set(px - side * 0.35, ROAD_Y + 1.1, pz - 1.78);
    root.add(sidePierL);
    const sidePierR = sidePierL.clone();
    sidePierR.position.z = pz + 1.78;
    root.add(sidePierR);
  }

  return { group: root, resinMat, cliffMat, stonePlazaMat, asphaltMat, grassMossMat, leveeMat };
}
