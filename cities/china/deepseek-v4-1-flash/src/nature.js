/* ------------------------------------------------------------------ */
/*  Nature — instanced, wind-swayed trees, bamboo, bushes & blossoms   */
/* ------------------------------------------------------------------ */
import * as THREE from 'three';
import { EXCLUDE_CIRCLES, isExcluded } from './layout.js';
import { TAU, lerp, mulberry32, mergeAll, cyl, sphere } from './utils.js';

const swayUniforms = { uTime: { value: 0 } };

function std(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0.0, ...extra });
}

/** inject gentle wind sway into a standard material's vertex stage */
function windSway(mat, amp = 0.05, power = 1.5) {
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = swayUniforms.uTime;
    shader.uniforms.uAmp = { value: amp };
    shader.uniforms.uPow = { value: power };
    shader.vertexShader =
      'uniform float uTime;\nuniform float uAmp;\nuniform float uPow;\n' + shader.vertexShader.replace(
        '#include <begin_vertex>',
        /* glsl */ `#include <begin_vertex>
        #ifdef USE_INSTANCING
          float swPh = instanceMatrix[3].x * 1.93 + instanceMatrix[3].z * 2.41;
          float swW = pow(max(position.y, 0.0), uPow) * uAmp;
          float swS = sin(uTime * 1.15 + swPh) + 0.45 * sin(uTime * 2.55 + swPh * 1.7);
          transformed.x += swS * swW;
          transformed.z += cos(uTime * 1.02 + swPh * 1.37) * swW * 0.72;
        #endif`
      );
  };
  mat.customProgramCacheKey = () => `nature-sway-${amp}-${power}`;
  return mat;
}

function blob(r, x, y, z, sx = 1, sy = 1, sz = 1, detail = 1) {
  const g = new THREE.IcosahedronGeometry(r, detail);
  g.scale(sx, sy, sz);
  g.translate(x, y, z);
  return g;
}

/* ---------------- geometries ---------------- */

function roundCanopyGeo() {
  return mergeAll([
    blob(0.36, 0, 1.2, 0, 1, 0.86, 1),
    blob(0.27, 0.21, 1.02, 0.12, 1, 0.84, 1),
    blob(0.28, -0.2, 1.04, -0.09, 1, 0.84, 1),
    blob(0.25, 0.02, 1.47, -0.03, 1, 0.82, 1),
    blob(0.22, -0.05, 1.0, 0.23, 1, 0.8, 1),
    blob(0.2, 0.1, 1.12, -0.25, 1, 0.8, 1),
  ]);
}
function roundTrunkGeo() {
  return mergeAll([
    cyl(0.042, 0.075, 0.98, 6, 0, 0.49, 0),
    cyl(0.03, 0.04, 0.34, 5, 0.1, 0.95, 0.06),
    cyl(0.026, 0.038, 0.3, 5, -0.09, 0.93, -0.05),
  ]);
}
function pineCanopyGeo() {
  const geoms = [];
  const tiers = [[0.34, 0.52, 0.84], [0.27, 0.46, 1.16], [0.2, 0.4, 1.44], [0.12, 0.32, 1.68]];
  for (const [r, h, y] of tiers) {
    const c = new THREE.ConeGeometry(r, h, 7);
    c.translate(0, y, 0);
    geoms.push(c);
  }
  return mergeAll(geoms);
}
function pineTrunkGeo() {
  return mergeAll([cyl(0.045, 0.07, 0.8, 6, 0, 0.4, 0)]);
}
function bambooStalkGeo() {
  return mergeAll([
    cyl(0.013, 0.02, 2.05, 5, 0, 1.025, 0),
    cyl(0.016, 0.016, 0.02, 5, 0, 0.62, 0),
    cyl(0.014, 0.014, 0.02, 5, 0, 1.2, 0),
    cyl(0.012, 0.012, 0.02, 5, 0, 1.72, 0),
  ]);
}
function bambooLeafGeo() {
  return mergeAll([
    blob(0.17, 0.12, 1.86, 0.02, 1.25, 0.36, 0.8),
    blob(0.15, -0.13, 1.72, -0.05, 1.25, 0.34, 0.8),
    blob(0.16, 0.02, 2.06, 0.05, 0.85, 0.34, 1.2),
    blob(0.14, 0.05, 1.6, -0.14, 0.9, 0.32, 1.15),
    blob(0.14, -0.06, 1.52, 0.14, 1.05, 0.3, 0.85),
    blob(0.12, 0.16, 1.46, 0.06, 1.0, 0.3, 0.8),
  ]);
}
function bushGeo() {
  return mergeAll([
    blob(0.2, 0, 0.11, 0, 1.15, 0.72, 1.05),
    blob(0.15, 0.17, 0.08, 0.06, 1.1, 0.7, 1.0),
    blob(0.14, -0.15, 0.08, -0.07, 1.05, 0.68, 1.0),
    blob(0.12, 0.02, 0.13, 0.14, 1.0, 0.7, 1.0),
  ]);
}
function flowerGeo() {
  const geoms = [];
  const c = new THREE.CylinderGeometry(0.005, 0.007, 0.15, 4);
  c.translate(0, 0.075, 0);
  geoms.push(c);
  for (let k = 0; k < 5; k++) {
    const a = (k / 5) * TAU;
    geoms.push(sphere(0.024, 5, 4, Math.cos(a) * 0.03, 0.165, Math.sin(a) * 0.03));
  }
  geoms.push(sphere(0.02, 5, 4, 0, 0.175, 0));
  return mergeAll(geoms);
}

/* ---------------- scatter ---------------- */

export function createNature(ctx) {
  const T = ctx.terrain;
  const group = new THREE.Group();
  group.name = 'nature';
  const buildings = ctx.buildings.buildings;
  const rng = mulberry32(77123);

  // stair corridors to keep clear
  const corridors = [];
  for (const key of ['pen', 'liziba', 'south']) {
    const st = T.stairs[key];
    let zMin = Infinity, zMax = -Infinity;
    for (const p of st.path) { zMin = Math.min(zMin, p[2]); zMax = Math.max(zMax, p[2]); }
    corridors.push({ region: key === 'south' ? 'south' : 'pen', x: st.x, zMin: zMin - 0.2, zMax: zMax + 0.22, half: st.width / 2 + 0.26 });
  }
  // landmark / prop keep-outs not covered by EXCLUDE lists
  const keepOut = [
    [-1.35, 0.05, 0.88], // monument plaza disc
    ...EXCLUDE_CIRCLES.filter((c) => c[2] > 0).map((c) => [c[1], c[2], c[3] + 0.08]),
  ];
  // planters on the plaza should stay open
  keepOut.push([-2.58, 0.08, 0.2], [-0.1, 0.12, 0.2], [-1.95, -0.78, 0.2], [-0.75, -0.78, 0.2]);

  const placed = [];
  function spotOk(x, z, region, levels, minDist, pad) {
    if (Math.hypot(x, z) > 11.45) return null;
    const info = T.infoAt(x, z);
    if (!info.inside || info.region !== region) return null;
    if (!levels.includes(info.layer)) return null;
    if (isExcluded(region, x, z, pad)) return null;
    for (const c of corridors) {
      if (c.region === region && Math.abs(x - c.x) < c.half && z > c.zMin && z < c.zMax) return null;
    }
    for (const k of keepOut) if (Math.hypot(x - k[0], z - k[1]) < k[2]) return null;
    const flat = T.flatAt(x, z, 0.085);
    if (!flat || flat.layer !== info.layer || flat.region !== region) return null;
    for (const b of buildings) {
      if (Math.hypot(x - b.x, z - b.z) < b.r + 0.12) return null;
    }
    for (const p of placed) {
      if (Math.hypot(x - p.x, z - p.z) < minDist) return null;
    }
    return info;
  }

  /* ---------------- scatter records ---------------- */
  const round = [], pine = [], bamboo = [], bush = [], flower = [];

  const greens = ['#5d8a3c', '#4c7a39', '#6b9a45', '#7ba24c', '#44703a', '#86a44a', '#57854a', '#6f9640'];
  const accents = ['#c97a2c', '#d69538', '#b8612a', '#d9a23c'];
  const pineGreens = ['#3a5f3d', '#2f5638', '#456b41', '#52774a', '#35553b'];
  const bambooGreens = ['#6fa347', '#82b252', '#5f9442', '#93bd5a', '#4f823c'];
  const blossom = ['#ff8fa8', '#ffc857', '#fff1d6', '#ff6b6b', '#c79bff', '#ff9e5e', '#ffd1dc', '#f7e08a'];
  const autumnChance = 0.14;

  function scatter(region, levels, count, minDist, pad, make, { accept = null, bbox = null } = {}) {
    const b = bbox || (region === 'south' ? [1.8, 12.2, 4.6, 11.9] : region === 'north' ? [-11.8, 7.8, -11.9, -5.2] : [-11.8, 6.2, -3.9, 4.2]);
    let made = 0, tries = 0;
    const maxTries = count * 900 + 2000;
    while (made < count && tries < maxTries) {
      tries++;
      const x = lerp(b[0], b[1], rng());
      const z = lerp(b[2], b[3], rng());
      const info = spotOk(x, z, region, levels, minDist, pad);
      if (!info) continue;
      if (accept && !accept(x, z, info)) continue;
      const item = make(x, z, info);
      if (!item) continue;
      placed.push({ x, z, region, kind: item.kind || 'tree' });
      made++;
    }
    return made;
  }

  // ---- round broadleaf trees
  const roundCounts = [['pen', [0, 1, 2, 5, 6], 50], ['south', [0, 1, 2], 26], ['north', [0, 1], 32]];
  for (const [region, levels, count] of roundCounts) {
    scatter(region, levels, count, 0.5, 0.14, (x, z, info) => {
      const tint = rng() < autumnChance ? accents[Math.floor(rng() * accents.length)] : greens[Math.floor(rng() * greens.length)];
      const s = 0.8 + rng() * 0.5;
      round.push({ x, y: info.y - 0.02, z, s, rot: rng() * TAU, tint, kind: 'round' });
      return { kind: 'round' };
    });
  }
  // ---- pines (Nanshan hill & cliff edges)
  const pineCounts = [['south', [1, 2, 3], 48], ['pen', [5, 6], 9], ['north', [1], 8]];
  for (const [region, levels, count] of pineCounts) {
    scatter(region, levels, count, 0.48, 0.14, (x, z, info) => {
      const tint = pineGreens[Math.floor(rng() * pineGreens.length)];
      const s = 0.8 + rng() * 0.55;
      pine.push({ x, y: info.y - 0.02, z, s, rot: rng() * TAU, tint, kind: 'pine' });
      return { kind: 'pine' };
    });
  }
  // ---- bamboo groves (clumped)
  const bambooCounts = [['south', [0, 1, 2], 96], ['north', [0, 1], 28], ['pen', [0, 1, 2], 24]];
  const totalBamboo = 160;
  for (const [region, levels, count] of bambooCounts) {
    scatter(region, levels, count, 0.075, 0.08, (x, z, info) => {
      const near = placed.some((p) => p.kind === 'bamboo' && Math.abs(p.x - x) < 0.42 && Math.abs(p.z - z) < 0.42);
      if (rng() > (near ? 0.94 : 0.035)) return null;
      if (bamboo.length >= totalBamboo) return null;
      const tint = bambooGreens[Math.floor(rng() * bambooGreens.length)];
      const s = 0.85 + rng() * 0.5;
      bamboo.push({ x: x + (rng() - 0.5) * 0.08, y: info.y - 0.02, z: z + (rng() - 0.5) * 0.08, s, rot: rng() * TAU, tint, kind: 'bamboo' });
      return { kind: 'bamboo' };
    }, {});
  }
  // ---- bushes
  const bushCounts = [['pen', [0, 1, 2, 5, 6], 44], ['south', [0, 1, 2], 30], ['north', [0, 1], 28]];
  for (const [region, levels, count] of bushCounts) {
    scatter(region, levels, count, 0.26, 0.06, (x, z, info) => {
      const tint = greens[Math.floor(rng() * greens.length)];
      const s = 0.8 + rng() * 0.75;
      bush.push({ x, y: info.y - 0.01, z, s, rot: rng() * TAU, tint, kind: 'bush' });
      return { kind: 'bush' };
    });
  }
  // ---- flower patches
  const flowerCounts = [['pen', [0, 1, 5, 6], 86], ['south', [0, 1, 2], 40], ['north', [0, 1], 64]];
  const totalFlowers = 200;
  for (const [region, levels, count] of flowerCounts) {
    scatter(region, levels, count, 0.085, 0.02, (x, z, info) => {
      if (flowers.length >= totalFlowers) return null;
      // patch bias: flowers prefer to sit near another flower
      if (rng() > 0.5) {
        const near = placed.some((p) => p.kind === 'flower' && Math.abs(p.x - x) < 0.3 && Math.abs(p.z - z) < 0.3);
        if (!near) return null;
      }
      const tint = blossom[Math.floor(rng() * blossom.length)];
      const s = 0.8 + rng() * 0.65;
      flowers.push({ x, y: info.y, z, s, rot: rng() * TAU, tint, kind: 'flower' });
      return { kind: 'flower' };
    }, {});
  }

  /* ---------------- build instanced meshes ---------------- */
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  function makeInstanced(geo, mat, items, { cast = false, tintOf = (it) => it.tint, scaleOf = (it) => it.s, bobY = 0 } = {}) {
    if (!items.length) return null;
    const mesh = new THREE.InstancedMesh(geo, mat, items.length);
    items.forEach((it, i) => {
      dummy.position.set(it.x, it.y + bobY, it.z);
      dummy.rotation.set(0, it.rot || 0, 0);
      const s = scaleOf(it);
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, color.set(tintOf(it)));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.castShadow = cast;
    mesh.receiveShadow = false;
    mesh.frustumCulled = false;
    group.add(mesh);
    return mesh;
  }

  const trunkMat = std('#5d442b', { roughness: 0.92 });
  const leafMat = windSway(std('#ffffff', { roughness: 0.88 }), 0.052, 1.5);
  const pineMat = windSway(std('#ffffff', { roughness: 0.9 }), 0.034, 1.45);
  const pineTrunkMat = std('#4d3722', { roughness: 0.92 });
  const bambooStalkMat = windSway(std('#ffffff', { roughness: 0.62 }), 0.075, 1.35);
  const bambooLeafMat = windSway(std('#ffffff', { roughness: 0.82 }), 0.085, 1.3);
  const bushMat = windSway(std('#ffffff', { roughness: 0.9 }), 0.022, 1.2);
  const flowerMat = windSway(std('#ffffff', { roughness: 0.7, emissive: '#221408', emissiveIntensity: 0.08 }), 0.05, 1.3);

  makeInstanced(roundTrunkGeo(), trunkMat, round, { cast: true, tintOf: () => '#ffffff' });
  makeInstanced(roundCanopyGeo(), leafMat, round, { cast: true });
  makeInstanced(pineTrunkGeo(), pineTrunkMat, pine, { cast: true, tintOf: () => '#ffffff' });
  makeInstanced(pineCanopyGeo(), pineMat, pine, { cast: true });
  makeInstanced(bambooStalkGeo(), bambooStalkMat, bamboo, { cast: false, tintOf: (it) => it.tint });
  makeInstanced(bambooLeafGeo(), bambooLeafMat, bamboo, { cast: false });
  makeInstanced(bushGeo(), bushMat, bush, { cast: true });
  makeInstanced(flowerGeo(), flowerMat, flowers, { cast: false });

  ctx.scene.add(group);

  return {
    group,
    counts: { round: round.length, pine: pine.length, bamboo: bamboo.length, bush: bush.length, flower: flowers.length },
    update(t) {
      swayUniforms.uTime.value = t;
    },
  };
}
