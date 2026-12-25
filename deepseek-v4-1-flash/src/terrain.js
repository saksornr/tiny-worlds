import * as THREE from 'three';
import {
  WORLD_RADIUS, WATER_LEVEL, TRAY_TOP, OUTLET_ANGLE, waterSDF, terrainHeight, terrainNormal, onLand,
} from './layout.js';
import {
  clamp, lerp, smoothstep, mulberry32, fbm, valueNoise, TAU, mergeGeometries,
} from './utils.js';
import {
  makeTerrainDetail, makeStoneTexture, makeRimTexture, makeRockDetail,
} from './textures.js';

const UP = new THREE.Vector3(0, 1, 0);

/* ------------------------------------------------------------------ */
/*  Paths through the garden                                           */
/* ------------------------------------------------------------------ */

export const PATHS = [
  {
    name: 'front-promenade',
    width: 0.95,
    pts: [
      [2.55, 16.35], [1.8, 15.85], [1.4, 15.5], [0.5, 15.55], [-1.6, 15.62], [-4.4, 15.28],
      [-7.0, 14.4], [-9.1, 13.15], [-10.9, 12.05], [-12.55, 10.2],
    ],
    seed: 11,
  },
  {
    name: 'west-shore',
    width: 0.84,
    pts: [
      [-12.45, 9.55], [-12.95, 7.6], [-12.75, 5.2], [-12.35, 2.8], [-11.25, 0.65], [-9.6, -0.95],
      [-7.6, -1.82], [-5.3, -1.95], [-3.1, -2.0], [-1.0, -2.45], [0.9, -1.62], [2.8, -0.85], [4.4, 0.05], [5.2, 1.2],
    ],
    seed: 12,
  },
  {
    name: 'bridge-to-courtyard',
    width: 0.82,
    pts: [[5.2, 1.2], [5.6, -0.1], [6.4, -1.18], [7.55, -1.72], [8.52, -1.42], [8.78, -0.9]],
    seed: 13,
  },
  {
    name: 'courtyard-to-stairs',
    width: 0.84,
    pts: [[6.95, -1.65], [5.55, -2.35], [4.4, -2.88], [3.35, -2.95], [2.4, -2.92], [1.3, -3.15]],
    seed: 14,
  },
  {
    name: 'pagoda-stairs',
    width: 1.02,
    pts: [[1.3, -3.15], [0.55, -3.55], [-0.15, -3.85], [-0.85, -4.02], [-1.35, -4.1], [-1.7, -4.17]],
    seed: 15,
  },
  {
    name: 'island-west',
    width: 0.72,
    pts: [[5.3, 5.04], [4.86, 6.15], [4.62, 7.7], [4.74, 9.15], [5.04, 10.25], [5.3, 10.46]],
    seed: 16,
  },
  {
    name: 'island-tea-walk',
    width: 0.64,
    pts: [[4.78, 8.95], [5.85, 9.72], [7.0, 9.62], [8.15, 9.2], [9.2, 8.9], [10.2, 8.45]],
    seed: 17,
  },
  {
    name: 'courtyard-entry',
    width: 0.66,
    pts: [[8.8, -0.82], [8.86, -1.85], [8.8, -3.05]],
    seed: 18,
  },
];

/** Build a soft-edged ribbon mesh that hugs the terrain */
export function createRibbonGeometry(points2D, width, { yOffset = 0.045, segmentsPerUnit = 9, uvScale = 1.7, taper = 0.035, closed = false } = {}) {
  const curve = new THREE.CatmullRomCurve3(points2D.map((p) => new THREE.Vector3(p[0], 0, p[1])), closed, 'catmullrom', 0.35);
  const len = curve.getLength();
  const n = Math.max(12, Math.ceil(len * segmentsPerUnit));
  const pos = [];
  const uv = [];
  const uv2 = [];
  const indices = [];
  let dist = 0;
  let prev = null;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const p = curve.getPointAt(t);
    const tan = curve.getTangentAt(t);
    const lx = -tan.z;
    const lz = tan.x;
    if (prev) dist += Math.hypot(p.x - prev.x, p.z - prev.z);
    prev = p;
    const w = width * (0.5 - taper * (1 - Math.sin(Math.PI * clamp(t, 0, 1))));
    const lxp = p.x + lx * w;
    const lzp = p.z + lz * w;
    const rxp = p.x - lx * w;
    const rzp = p.z - lz * w;
    const yl = terrainHeight(lxp, lzp) + yOffset;
    const yr = terrainHeight(rxp, rzp) + yOffset;
    pos.push(lxp, yl, lzp, rxp, yr, rzp);
    const v = dist / uvScale;
    uv.push(0, v, 1, v);
    uv2.push(t, 0, t, 1);
    if (i < n) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, c, b, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return { geometry: geo, curve, length: len };
}

/* ------------------------------------------------------------------ */
/*  Terrain surface                                                    */
/* ------------------------------------------------------------------ */

function terrainColor(x, z, h, s, steep, out) {
  const cGrassDark = terrainColor.cGrassDark || (terrainColor.cGrassDark = new THREE.Color('#3d673c'));
  const cGrassLight = terrainColor.cGrassLight || (terrainColor.cGrassLight = new THREE.Color('#89a356'));
  const cGrassOlive = terrainColor.cGrassOlive || (terrainColor.cGrassOlive = new THREE.Color('#6f8846'));
  const cEarth = terrainColor.cEarth || (terrainColor.cEarth = new THREE.Color('#876b47'));
  const cRock = terrainColor.cRock || (terrainColor.cRock = new THREE.Color('#7c7f76'));
  const cRockDark = terrainColor.cRockDark || (terrainColor.cRockDark = new THREE.Color('#555b58'));
  const cBank = terrainColor.cBank || (terrainColor.cBank = new THREE.Color('#9b927e'));
  const cBedShallow = terrainColor.cBedShallow || (terrainColor.cBedShallow = new THREE.Color('#5e7a6e'));
  const cBedDeep = terrainColor.cBedDeep || (terrainColor.cBedDeep = new THREE.Color('#1d4544'));
  const cMoss = terrainColor.cMoss || (terrainColor.cMoss = new THREE.Color('#577a3f'));

  const n1 = fbm(x * 0.33 + 2.4, z * 0.33 - 1.1, 4) * 0.5 + 0.5;
  const n2 = fbm(x * 1.35 - 3.0, z * 1.35 + 8.2, 3) * 0.5 + 0.5;
  const n3 = fbm(x * 2.9 + 9.2, z * 2.9 - 4.4, 2) * 0.5 + 0.5;

  out.copy(cGrassDark).lerp(cGrassLight, clamp(n1 * 1.15, 0, 1));
  out.lerp(cGrassOlive, clamp((n2 - 0.35) * 1.0, 0, 0.55));
  // sun-baked earth patches
  const earthMask = smoothstep(0.56, 0.82, n2 * 0.6 + n3 * 0.45) * 0.5;
  out.lerp(cEarth, earthMask * (1 - smoothstep(5.2, 7.0, h) * 0.6));
  // higher slopes get rockier
  const high = smoothstep(4.2, 7.2, h);
  out.lerp(cRock, clamp(high * (0.42 + 0.35 * n3), 0, 0.8));
  // steep faces become grey stone
  const rockMix = clamp(smoothstep(0.28, 0.62, steep) + smoothstep(0.75, 1.0, steep) * 0.2, 0, 1);
  out.lerp(cRock, rockMix * 0.82);
  out.lerp(cRockDark, clamp(smoothstep(0.55, 0.92, steep) * 0.5 + rockMix * 0.15 * n2, 0, 1));
  // moss streaks on rock
  out.lerp(cMoss, clamp(rockMix * smoothstep(0.62, 0.84, n2) * 0.5, 0, 0.45));

  // shore and river bed
  if (s > -0.72) {
    const bank = smoothstep(-0.72, -0.08, s);
    out.lerp(cBank, bank * 0.74);
  }
  if (s > 0.02) {
    const depth = smoothstep(0.02, 1.25, s);
    out.lerp(cBedShallow, smoothstep(0.02, 0.2, s) * 0.92);
    out.lerp(cBedDeep, depth * 0.85);
    // pebbly speckle on the bed
    out.multiplyScalar(0.86 + n3 * 0.24);
  }
  // subtle rim darkening
  const r = Math.hypot(x, z);
  out.multiplyScalar(1.0 - smoothstep(15.9, 17.3, r) * 0.08);
  return out;
}

export function createTerrain(scene) {
  const R = WORLD_RADIUS;
  const segs = 176;
  const detail = makeTerrainDetail();
  detail.wrapS = detail.wrapT = THREE.RepeatWrapping;
  const geo = new THREE.PlaneGeometry(R * 2, R * 2, segs, segs);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  const colors = new Float32Array(pos.count * 3);
  const col = new THREE.Color();
  const nrm = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let z = pos.getZ(i);
    const r = Math.hypot(x, z);
    if (r > R) {
      const k = R / r;
      x *= k;
      z *= k;
    }
    const h = terrainHeight(x, z);
    pos.setXYZ(i, x, h, z);
    uv.setXY(i, x * 0.21, z * 0.21);
    const s = waterSDF(x, z);
    terrainNormal(x, z, 0.14, nrm);
    const steep = 1 - nrm.y;
    terrainColor(x, z, h, s, steep, col);
    colors[i * 3] = col.r;
    colors[i * 3 + 1] = col.g;
    colors[i * 3 + 2] = col.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    map: detail,
    bumpMap: detail,
    bumpScale: 0.12,
    roughness: 0.95,
    metalness: 0.0,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'terrain';
  mesh.receiveShadow = true;
  mesh.castShadow = true;
  scene.add(mesh);
  return { mesh, mat, detail };
}

/* ------------------------------------------------------------------ */
/*  Floating island underside + lacquer tray rim                       */
/* ------------------------------------------------------------------ */

export function createIslandBody(scene) {
  const group = new THREE.Group();
  group.name = 'island-body';
  const R = 17.28;
  const TH = 144;
  const LV = 26;
  const a0 = OUTLET_ANGLE + 0.165;
  const a1 = OUTLET_ANGLE + TAU - 0.165;

  // --- craggy floating rock underneath --------------------------------
  const rockPos = [];
  const rockCol = [];
  const rockUv = [];
  const rockIdx = [];
  const cTop = new THREE.Color('#6c5c4a');
  const cMid = new THREE.Color('#4b403a');
  const cDeep = new THREE.Color('#2c2b30');
  const cWarm = new THREE.Color('#7d6546');
  const cMoss = new THREE.Color('#4d6a40');
  const cGold = new THREE.Color('#a1814f');
  const c = new THREE.Color();
  for (let j = 0; j <= LV; j++) {
    const u = j / LV;
    for (let i = 0; i <= TH; i++) {
      // seam duplication, wrap angle at the end
      const ii = i % TH;
      const ang = (ii / TH) * TAU;
      const dirx = Math.cos(ang);
      const dirz = Math.sin(ang);
      const lump =
        0.055 * Math.sin(ang * 3 + u * 2.6 + 0.8) +
        0.04 * Math.sin(ang * 7 - u * 5.2 + 1.3) +
        0.03 * Math.sin(ang * 11 + u * 3.1) +
        0.05 * (valueNoise(ang * 2.3 + 11.0, u * 4.0 + 3.0) * 2 - 1);
      let rad = R * (1 - 0.86 * Math.pow(u, 1.58)) * (1 + lump * Math.sin(Math.min(u * 3.0, 1) * Math.PI * 0.5 + 0.2));
      // fluted columns and stratified ledges
      rad += Math.sin(u * 14 + ang * 2) * 0.14 * u;
      let y = TRAY_TOP - 0.95 - 7.15 * Math.pow(u, 1.12);
      y += Math.sin(ang * 4.0 + u * 7.0) * 0.26 * u * (1 - u * 0.3);
      y += Math.sin(u * 18 + ang * 3.0) * 0.1 * u;
      if (j === LV) {
        rad = 0.02;
        y = -8.85;
      }
      const x = dirx * rad;
      const z = dirz * rad;
      rockPos.push(x, y, z);
      rockUv.push((ii / TH) * 9, u * 5.2);

      const band = 0.5 + 0.5 * Math.sin(u * 26 + Math.sin(ang * 3.0) * 1.8 + u * 3.0);
      const grain = valueNoise(ang * 3.7 + 5, u * 18.0);
      c.copy(cTop).lerp(cMid, smoothstep(0.0, 0.32, u));
      c.lerp(cDeep, smoothstep(0.28, 0.95, u));
      c.lerp(cWarm, clamp(smoothstep(0.35, 0.95, band) * 0.32 * (1 - smoothstep(0.6, 1.0, u) * 0.5), 0, 1));
      c.lerp(cGold, clamp(smoothstep(0.8, 0.97, band) * 0.2 * (1 - u * 0.4), 0, 0.3));
      c.lerp(cMoss, clamp((1 - smoothstep(0.0, 0.2, u)) * 0.52, 0, 0.65));
      c.multiplyScalar(0.86 + grain * 0.26);
      rockCol.push(c.r, c.g, c.b);
    }
  }
  for (let j = 0; j < LV; j++) {
    for (let i = 0; i < TH; i++) {
      const a = j * (TH + 1) + i;
      const b = a + 1;
      const cIdx = a + (TH + 1);
      const d = cIdx + 1;
      rockIdx.push(a, b, cIdx, b, d, cIdx);
    }
  }
  const rockGeo = new THREE.BufferGeometry();
  rockGeo.setAttribute('position', new THREE.Float32BufferAttribute(rockPos, 3));
  rockGeo.setAttribute('color', new THREE.Float32BufferAttribute(rockCol, 3));
  rockGeo.setAttribute('uv', new THREE.Float32BufferAttribute(rockUv, 2));
  rockGeo.setIndex(rockIdx);
  rockGeo.computeVertexNormals();
  const rockMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    map: makeRockDetail(),
    roughness: 0.96,
    metalness: 0.02,
    flatShading: true,
  });
  const rock = new THREE.Mesh(rockGeo, rockMat);
  rock.name = 'island-underside';
  rock.castShadow = false;
  rock.receiveShadow = true;
  group.add(rock);

  // --- lacquer tray wall ------------------------------------------------
  const rimTex = makeRimTexture();
  rimTex.wrapS = THREE.RepeatWrapping;
  rimTex.wrapT = THREE.ClampToEdgeWrapping;
  const rimMat = new THREE.MeshStandardMaterial({
    map: rimTex,
    roughness: 0.42,
    metalness: 0.28,
    side: THREE.FrontSide,
  });
  const wallTopR = 17.86;
  const wallBotR = 17.56;
  const wallTopY = TRAY_TOP + 0.01;
  const wallBotY = 0.52;
  {
    const segs = 180;
    const p = [], uvA = [], idx = [];
    for (let i = 0; i <= segs; i++) {
      const a = a0 + (a1 - a0) * (i / segs);
      const dx = Math.cos(a), dz = Math.sin(a);
      p.push(dx * wallBotR, wallBotY, dz * wallBotR, dx * wallTopR, wallTopY, dz * wallTopR);
      const uu = (i / segs) * 10.0;
      uvA.push(uu, 0, uu, 1);
      if (i < segs) {
        const aI = i * 2, bI = aI + 1, cI = aI + 2, dI = aI + 3;
        idx.push(aI, bI, cI, cI, bI, dI);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uvA, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    const wall = new THREE.Mesh(g, rimMat);
    wall.receiveShadow = true;
    group.add(wall);
  }

  // helper: ring strip with upward normal
  function addRing(innerR, outerR, y, mat, uRepeat = 1, v0 = 0, v1 = 1) {
    const segs = 180;
    const p = [], uvA = [], idx = [];
    for (let i = 0; i <= segs; i++) {
      const a = a0 + (a1 - a0) * (i / segs);
      const dx = Math.cos(a), dz = Math.sin(a);
      p.push(dx * innerR, y, dz * innerR, dx * outerR, y, dz * outerR);
      const uu = (i / segs) * uRepeat;
      uvA.push(uu, v0, uu, v1);
      if (i < segs) {
        const aI = i * 2, bI = aI + 2, cI = aI + 1, dI = aI + 3;
        idx.push(aI, bI, cI, bI, dI, cI);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uvA, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, mat);
    m.receiveShadow = true;
    group.add(m);
    return m;
  }
  const goldMat = new THREE.MeshStandardMaterial({ color: '#c99a43', metalness: 0.82, roughness: 0.32 });
  addRing(17.18, 17.86, TRAY_TOP + 0.012, rimMat, 10, 0, 1);
  addRing(17.16, 17.32, TRAY_TOP + 0.02, goldMat, 1, 0, 1);
  addRing(17.3, 17.38, TRAY_TOP + 0.022, new THREE.MeshStandardMaterial({ color: '#16100f', roughness: 0.36, metalness: 0.2 }), 1, 0, 1);
  addRing(17.8, 17.92, TRAY_TOP + 0.02, goldMat, 1, 0, 1);

  // partial gold tube rails along inner & outer rim
  function arcTube(radius, y, tubeR, mat, samples = 110) {
    const pts = [];
    for (let i = 0; i <= samples; i++) {
      const a = a0 + (a1 - a0) * (i / samples);
      pts.push(new THREE.Vector3(Math.cos(a) * radius, y, Math.sin(a) * radius));
    }
    const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.5);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, samples * 2, tubeR, 6, false), mat);
    group.add(tube);
    return tube;
  }
  arcTube(17.87, TRAY_TOP + 0.03, 0.065, goldMat);
  arcTube(17.4, TRAY_TOP + 0.035, 0.045, goldMat);
  arcTube(17.6, 0.52, 0.07, goldMat);

  // end caps of the gap: little golden finials on each side of the waterfall
  for (const ang of [a0, a1]) {
    const dx = Math.cos(ang), dz = Math.sin(ang);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 1.08, 8), goldMat);
    cap.position.set(dx * 17.78, 1.0, dz * 17.78);
    cap.castShadow = true;
    group.add(cap);
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), goldMat);
    orb.position.set(dx * 17.78, 1.6, dz * 17.78);
    orb.castShadow = true;
    group.add(orb);
  }

  scene.add(group);
  return { group, rock };
}

/* ------------------------------------------------------------------ */
/*  Paths, stairs, grass, flowers, reeds                               */
/* ------------------------------------------------------------------ */

export function createPathsAndDetails(scene, windUniform) {
  const group = new THREE.Group();
  group.name = 'paths-and-details';
  scene.add(group);

  const pathTextures = [
    makeStoneTexture({ base: '#c8bda5', line: '#7e7462', seed: 31 }),
    makeStoneTexture({ base: '#bdb49e', line: '#766d5d', seed: 37 }),
    makeStoneTexture({ base: '#cfc3a8', line: '#857965', seed: 41, moss: false }),
  ];
  const pathMats = pathTextures.map((t) => new THREE.MeshStandardMaterial({
    map: t, roughness: 0.9, metalness: 0.0, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1,
  }));

  const pathMeshes = [];
  const curbSamples = [];
  PATHS.forEach((p, idx) => {
    const { geometry, curve, length } = createRibbonGeometry(p.pts, p.width, {
      yOffset: 0.05 + (idx % 3) * 0.006, uvScale: 1.55,
    });
    const mesh = new THREE.Mesh(geometry, pathMats[p.seed % pathMats.length]);
    mesh.receiveShadow = true;
    mesh.name = 'path-' + p.name;
    group.add(mesh);
    pathMeshes.push({ mesh, def: p, curve, length });
    // sample points for curbs
    const step = 0.46;
    const count = Math.floor(length / step);
    if (p.width >= 0.8) {
      for (let i = 1; i < count; i++) {
        const t = i / count;
        const pt = curve.getPointAt(t);
        const tan = curve.getTangentAt(t);
        const lx = -tan.z, lz = tan.x;
        const nx = lz, nz = -lx; // side sign handled below
        for (const side of [-1, 1]) {
          const off = p.width * 0.52 + 0.03;
          curbSamples.push({
            x: pt.x + lx * off * side, z: pt.z + lz * off * side,
            yaw: Math.atan2(tan.x, tan.z) + (Math.random() - 0.5) * 0.25,
            s: side,
          });
        }
      }
    }
  });

  // Pagoda stone steps
  const stairPath = PATHS.find((p) => p.name === 'pagoda-stairs');
  {
    const curve = new THREE.CatmullRomCurve3(stairPath.pts.map((p) => new THREE.Vector3(p[0], 0, p[1])), false, 'catmullrom', 0.35);
    const steps = 17;
    const stairMat = new THREE.MeshStandardMaterial({ map: pathTextures[2], roughness: 0.88, color: '#ddd3be' });
    const len = curve.getLength();
    for (let i = 0; i < steps; i++) {
      const t = (i + 0.5) / steps;
      const p = curve.getPointAt(t);
      const tan = curve.getTangentAt(t);
      const g = terrainHeight(p.x, p.z);
      const step = new THREE.Mesh(new THREE.BoxGeometry(stairPath.width * 1.04, 0.16, (len / steps) * 1.28), stairMat);
      step.position.set(p.x, g + 0.055, p.z);
      step.rotation.y = Math.atan2(tan.x, tan.z);
      step.rotation.x = -0.08;
      step.castShadow = true;
      step.receiveShadow = true;
      group.add(step);
    }
  }

  // Curb stones
  const rnd = mulberry32(9001);
  {
    const geo = new THREE.DodecahedronGeometry(0.11, 0);
    geo.scale(1.4, 0.7, 1.0);
    const mat = new THREE.MeshStandardMaterial({ color: '#a9a18f', roughness: 0.95, flatShading: true });
    const filtered = curbSamples.filter(() => rnd() > 0.22);
    const inst = new THREE.InstancedMesh(geo, mat, filtered.length);
    const dummy = new THREE.Object3D();
    const col = new THREE.Color();
    filtered.forEach((c, i) => {
      const y = terrainHeight(c.x, c.z) + 0.035;
      dummy.position.set(c.x, y, c.z);
      dummy.rotation.set((rnd() - 0.5) * 0.25, c.yaw + (rnd() - 0.5) * 0.2, (rnd() - 0.5) * 0.18);
      const sc = 0.72 + rnd() * 0.65;
      dummy.scale.set(sc, 0.75 + rnd() * 0.5, 0.8 + rnd() * 0.5);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
      const tint = 0.82 + rnd() * 0.3;
      col.setRGB(tint, tint * 0.97, tint * 0.88);
      inst.setColorAt(i, col);
    });
    inst.instanceMatrix.needsUpdate = true;
    inst.receiveShadow = true;
    inst.castShadow = false;
    group.add(inst);
  }

  // ---------------- Grass tufts (instanced, wind-swayed) ----------------
  const windMaterial = (mat, { amp = 0.1, freq = 1.3 } = {}) => {
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = windUniform;
      shader.uniforms.uWindAmp = { value: amp };
      shader.uniforms.uWindFreq = { value: freq };
      shader.vertexShader = 'uniform float uTime;\nuniform float uWindAmp;\nuniform float uWindFreq;\n' + shader.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        #ifdef USE_INSTANCING
          float wPhase = instanceMatrix[3].x * 0.72 + instanceMatrix[3].z * 0.94;
          float wH = max(position.y, 0.0);
          transformed.x += sin(uTime * uWindFreq + wPhase) * uWindAmp * wH * wH;
          transformed.z += cos(uTime * uWindFreq * 0.83 + wPhase * 1.31) * uWindAmp * 0.55 * wH * wH;
        #endif`
      );
    };
    mat.customProgramCacheKey = () => 'wind' + amp + freq;
    return mat;
  };

  {
    // tuft geometry: several tapered blades radiating outwards
    const blades = [];
    const bladeRnd = mulberry32(51);
    for (let i = 0; i < 5; i++) {
      const h = 0.26 + bladeRnd() * 0.16;
      const g = new THREE.ConeGeometry(0.035, h, 3, 1);
      g.translate(0, h / 2, 0);
      const ang = (i / 5) * TAU + bladeRnd() * 0.8;
      g.rotateZ(0.28 + bladeRnd() * 0.25);
      g.rotateY(ang);
      g.translate(Math.cos(ang + 1.5) * 0.055, 0, Math.sin(ang + 1.5) * 0.055);
      blades.push(g);
    }
    const geo = mergeGeometries(blades);
    const mat = windMaterial(new THREE.MeshStandardMaterial({
      color: 0xffffff, roughness: 1.0, metalness: 0, side: THREE.DoubleSide,
    }), { amp: 0.22, freq: 1.4 });
    const count = 1050;
    const inst = new THREE.InstancedMesh(geo, mat, count);
    const dummy = new THREE.Object3D();
    const palette = ['#4f7c43', '#638b4b', '#7b9a52', '#456f3f', '#8aa05a', '#6d8d47'];
    const col = new THREE.Color();
    const avoideSpots = [
      [-1.7, -8.1, 3.2], [5.9, 7.1, 2.15], [8.8, -2.5, 3.0], [-10.2, 10.7, 2.2], [1.4, 15.45, 1.7],
    ];
    let placed = 0;
    let guard = 0;
    while (placed < count && guard++ < 20000) {
      const a = rnd() * TAU;
      const r = Math.sqrt(rnd()) * 16.7;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      if (waterSDF(x, z) > -0.72) continue;
      const nrm = terrainNormal(x, z, 0.18);
      if (1 - nrm.y > 0.62) continue;
      const h = terrainHeight(x, z);
      let blocked = false;
      for (const [ax, az, ar] of avoideSpots) {
        if (Math.hypot(x - ax, z - az) < ar) { blocked = true; break; }
      }
      if (blocked) continue;
      // sparse on rock
      if (h > 6.2 && rnd() > 0.4) continue;
      const y = h;
      dummy.position.set(x, y - 0.015, z);
      dummy.rotation.set(0, rnd() * TAU, 0);
      const sc = 0.75 + rnd() * 0.95;
      dummy.scale.set(sc, sc * (0.8 + rnd() * 0.55), sc);
      dummy.updateMatrix();
      inst.setMatrixAt(placed, dummy.matrix);
      col.set(palette[Math.floor(rnd() * palette.length)]);
      col.multiplyScalar(0.84 + rnd() * 0.3);
      inst.setColorAt(placed, col);
      placed++;
    }
    inst.count = placed;
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    inst.receiveShadow = true;
    inst.castShadow = false;
    inst.frustumCulled = false;
    group.add(inst);
  }

  // ---------------- Tiny wildflowers ----------------
  {
    const geo = new THREE.IcosahedronGeometry(0.06, 0);
    geo.scale(1.7, 0.62, 1.7);
    const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.75, metalness: 0 });
    const count = 240;
    const inst = new THREE.InstancedMesh(geo, mat, count);
    const dummy = new THREE.Object3D();
    const col = new THREE.Color();
    const colors = ['#ffd3de', '#ffe9ef', '#ffd77a', '#fff4e2', '#f6a9c0', '#f7c1d4'];
    const spots = [
      [-3.6, 13.2, 2.6], [4.9, 12.9, 1.2], [7.3, 8.7, 1.6], [-8.9, 12.8, 1.8], [-10.6, 3.3, 1.5],
      [3.2, -2.2, 1.8], [-5.3, -2.6, 1.6], [11.0, 6.4, 1.0], [1.8, -5.7, 1.5], [-9.4, 1.6, 1.3],
    ];
    let placed = 0;
    let guard = 0;
    while (placed < count && guard++ < 8000) {
      const sp = spots[Math.floor(rnd() * spots.length)];
      const a = rnd() * TAU;
      const r = Math.sqrt(rnd()) * sp[2];
      const x = sp[0] + Math.cos(a) * r;
      const z = sp[1] + Math.sin(a) * r;
      if (waterSDF(x, z) > -0.65 || Math.hypot(x, z) > 16.9) continue;
      const h = terrainHeight(x, z);
      dummy.position.set(x, h + 0.2 + rnd() * 0.12, z);
      dummy.rotation.set((rnd() - 0.5) * 0.4, rnd() * TAU, (rnd() - 0.5) * 0.4);
      const sc = 0.65 + rnd() * 0.8;
      dummy.scale.setScalar(sc);
      dummy.updateMatrix();
      inst.setMatrixAt(placed, dummy.matrix);
      col.set(colors[Math.floor(rnd() * colors.length)]);
      inst.setColorAt(placed, col);
      placed++;
    }
    inst.count = placed;
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    inst.frustumCulled = false;
    group.add(inst);
  }

  // ---------------- Reeds & cattails along the water ----------------
  {
    const stemMat = windMaterial(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95 }), { amp: 0.07, freq: 1.15 });
    const topMat = windMaterial(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 }), { amp: 0.07, freq: 1.15 });
    const stemGeo = new THREE.CylinderGeometry(0.012, 0.022, 0.95, 4, 3);
    stemGeo.translate(0, 0.475, 0);
    const topGeo = new THREE.CapsuleGeometry(0.045, 0.18, 3, 6);
    topGeo.translate(0, 0.83, 0);
    // lean each reed slightly
    stemGeo.rotateZ(0.07);
    topGeo.rotateZ(0.07);
    const clusters = 46;
    const perCluster = 5;
    const maxCount = clusters * perCluster;
    const stems = new THREE.InstancedMesh(stemGeo, stemMat, maxCount);
    const tops = new THREE.InstancedMesh(topGeo, topMat, maxCount);
    const dummy = new THREE.Object3D();
    const col = new THREE.Color();
    let placed = 0;
    let tries = 0;
    const centers = [];
    while (centers.length < clusters && tries++ < 5000) {
      const a = rnd() * TAU;
      const r = 3 + rnd() * 13.3;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      if (Math.hypot(x, z) > 16.7) continue;
      const s = waterSDF(x, z);
      if (s < -0.48 || s > 0.3) continue; // along the waterline incl. shallow edge
      // avoid bridges and the waterfall lip
      if (x > 4.1 && x < 6.4 && z > 0.6 && z < 5.6) continue;
      if (x > 4.0 && x < 6.5 && z > 10.2 && z < 15.2) continue;
      if (Math.hypot(x - 11.5, z - 12.9) < 3.2) continue;
      let near = false;
      for (const c of centers) if (Math.hypot(c[0] - x, c[1] - z) < 1.1) { near = true; break; }
      if (near) continue;
      centers.push([x, z]);
    }
    for (const [cx, cz] of centers) {
      for (let k = 0; k < perCluster; k++) {
        const x = cx + (rnd() - 0.5) * 0.42;
        const z = cz + (rnd() - 0.5) * 0.42;
        const ground = Math.max(terrainHeight(x, z), WATER_LEVEL - 0.12);
        const h = 0.75 + rnd() * 0.65;
        dummy.position.set(x, ground - 0.04, z);
        dummy.rotation.set((rnd() - 0.5) * 0.22, rnd() * TAU, (rnd() - 0.5) * 0.2);
        dummy.scale.set(0.9 + rnd() * 0.4, h, 0.9 + rnd() * 0.4);
        dummy.updateMatrix();
        stems.setMatrixAt(placed, dummy.matrix);
        tops.setMatrixAt(placed, dummy.matrix);
        const g = 0.72 + rnd() * 0.4;
        col.setRGB(0.34 * g, 0.48 * g, 0.21 * g);
        stems.setColorAt(placed, col);
        col.setRGB(0.42 + rnd() * 0.12, 0.25 + rnd() * 0.08, 0.13);
        tops.setColorAt(placed, col);
        placed++;
      }
    }
    stems.count = tops.count = placed;
    stems.instanceMatrix.needsUpdate = true;
    tops.instanceMatrix.needsUpdate = true;
    if (stems.instanceColor) stems.instanceColor.needsUpdate = true;
    if (tops.instanceColor) tops.instanceColor.needsUpdate = true;
    stems.frustumCulled = tops.frustumCulled = false;
    stems.castShadow = true;
    tops.castShadow = true;
    group.add(stems, tops);
  }

  return { group, pathMeshes };
}
