import * as THREE from 'three';
import { BOARD, GROUND, heightAt, slopeAt, inTown, isReserved, creekDistance, creekX, shoreZ } from './layout.js';
import { makeRand, fbm, noise2, smooth } from '../core/util.js';
import { swayMaterial } from '../core/materials.js';
import { Builder } from '../core/builder.js';

function spruceGeometry() {
  const b = new Builder();
  b.cyl(0, -0.3, 0, 0.14, 0.24, 1.5, '#5a3d2a', 5);
  const tiers = 5;
  for (let i = 0; i < tiers; i++) {
    const t = i / (tiers - 1);
    const r = 1.35 * (1 - t * 0.72);
    const y = 0.75 + i * 0.78;
    const shade = new THREE.Color('#ffffff').multiplyScalar(0.72 + t * 0.34);
    b.cone(0, y, 0, r, 1.5 - t * 0.3, '#' + shade.getHexString(), 7, i * 0.7);
  }
  return b.geometry();
}

function broadleafGeometry() {
  const b = new Builder();
  b.cyl(0, -0.2, 0, 0.12, 0.18, 1.5, '#a9a496', 5);
  b.ball(0, 1.9, 0, 1.0, '#ffffff', 0, 1.05);
  b.ball(0.55, 1.45, 0.25, 0.65, '#e4e4e4', 0);
  b.ball(-0.5, 1.6, -0.3, 0.7, '#cfcfcf', 0);
  b.ball(0.05, 2.65, 0.05, 0.6, '#ffffff', 0);
  return b.geometry();
}

function fireweedGeometry() {
  const b = new Builder();
  for (const [x, z, h] of [[0, 0, 1], [0.22, 0.12, 0.78], [-0.18, 0.16, 0.86], [0.08, -0.2, 0.7]]) {
    b.beam([x, 0, z], [x * 1.3, h * 0.6, z * 1.3], 0.04, '#6f8c44');
    for (let i = 0; i < 4; i++) {
      const s = 0.11 - i * 0.02;
      b.ball(x * 1.3, h * 0.62 + i * 0.13, z * 1.3, s, i % 2 ? '#c73d8d' : '#e25aa6', 0);
    }
  }
  return b.geometry();
}

function grassGeometry() {
  const b = new Builder();
  for (let i = 0; i < 6; i++) {
    const a = i * 1.1;
    b.beam([Math.cos(a) * 0.1, 0, Math.sin(a) * 0.1], [Math.cos(a) * 0.32, 0.55 + (i % 3) * 0.1, Math.sin(a) * 0.32], 0.06, '#ffffff', 0.02);
  }
  return b.geometry();
}

function instanced(geo, mat, items, colorFn, shadows = true) {
  const mesh = new THREE.InstancedMesh(geo, mat, items.length);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
  const e = new THREE.Euler();
  items.forEach((it, i) => {
    q.setFromEuler(e.set(0, it.ry, 0));
    m.compose(p.set(it.x, it.y, it.z), q, s.set(it.s, it.s * it.sy, it.s));
    mesh.setMatrixAt(i, m);
    if (colorFn) mesh.setColorAt(i, colorFn(it, i));
  });
  mesh.castShadow = shadows;
  mesh.receiveShadow = shadows;
  mesh.computeBoundingSphere();
  return mesh;
}

export function buildNature(ctx) {
  const rand = makeRand(4242);
  const group = new THREE.Group();
  const spruces = [], alders = [], weeds = [], grasses = [];

  const item = (x, y, z, s, sy = 1) => ({ x, y, z, s, sy, ry: rand.range(0, 6.3) });

  // forest: jittered grid over everything that is wild and not too steep
  const step = 2.05;
  for (let z = BOARD.z0 + 1; z < 40; z += step) {
    for (let x = BOARD.x0 + 1.2; x < BOARD.x1 - 1; x += step) {
      const px = x + rand.range(-0.8, 0.8), pz = z + rand.range(-0.8, 0.8);
      const y = heightAt(px, pz);
      if (y < 2.3 || y > 34 + noise2(px * 0.1, pz * 0.1) * 8) continue;
      if (inTown(px, pz) && !(px < -58 && pz < -5)) continue;
      if (isReserved(px, pz, 1.2)) continue;
      const c = creekDistance(px, pz);
      if (c.d < 3.6 && pz < 6) continue;
      if (slopeAt(px, pz) > 2.3) continue;
      const density = fbm(px * 0.055 + 9, pz * 0.055);
      if (density < 0.34 && rand() < 0.75) continue;
      const alt = smooth(18, 38, y);
      const s = rand.range(0.7, 1.35) * (1 - alt * 0.45);
      if (rand.chance(0.09) && y < 16) alders.push(item(px, y - 0.1, pz, s * 0.85));
      else spruces.push(item(px, y - 0.15, pz, s, rand.range(0.9, 1.35)));
    }
  }
  for (const [x, y, z, s] of ctx.extraTrees) spruces.push(item(x, y - 0.1, z, s, 1.1));

  // street trees and a few shrubs in town
  for (const [x, z] of [[-47, 7], [12, 9.8], [-46, -16], [16, -12], [24, -13], [52, -2], [55, 5.5], [61, -16], [88, -3.5], [100, 14.5], [108, 6]]) {
    if (heightAt(x, z) > 1) alders.push(item(x, Math.max(GROUND, heightAt(x, z)) - 0.05, z, rand.range(0.55, 0.8)));
  }

  // fireweed and grass along the wild edges
  for (let i = 0; i < 2600 && weeds.length < 420; i++) {
    const x = rand.range(BOARD.x0 + 2, BOARD.x1 - 2), z = rand.range(-50, 18);
    const y = heightAt(x, z);
    if (y < 1.9 || y > 20) continue;
    if (isReserved(x, z, 0.2)) continue;
    const c = creekDistance(x, z);
    if (c.d < 3 && z < 6) continue;
    const patch = fbm(x * 0.13, z * 0.13 + 5);
    if (patch < 0.52) continue;
    for (let k = 0; k < 4; k++) {
      const px = x + rand.range(-1.2, 1.2), pz = z + rand.range(-1.2, 1.2);
      if (!isReserved(px, pz, 0.1) && heightAt(px, pz) > 1.9) weeds.push(item(px, heightAt(px, pz) - 0.05, pz, rand.range(0.7, 1.2)));
    }
  }
  // grass tufts on creek banks and the waterline
  for (let i = 0; i < 900; i++) {
    let x, z;
    if (i % 2) {
      z = rand.range(-42, 4);
      x = creekX(z) + (rand.chance(0.5) ? -1 : 1) * rand.range(2.7, 3.8);
    } else {
      x = rand.range(62, 108);
      z = shoreZ(x) - rand.range(0.6, 3.5);
    }
    if (isReserved(x, z)) continue;
    const y = heightAt(x, z);
    if (y > -0.1 && y < 14) grasses.push(item(x, y - 0.05, z, rand.range(0.7, 1.3)));
  }

  const spruceTint = ['#2e5436', '#3a6340', '#274a35', '#45693a', '#315a44'].map((c) => new THREE.Color(c));
  const alderTint = ['#76994a', '#8aa655', '#668c46', '#97a84e'].map((c) => new THREE.Color(c));
  group.add(instanced(spruceGeometry(), swayMaterial({ vertexColors: true, flatShading: true }, 1), spruces, () => rand.pick(spruceTint)));
  group.add(instanced(broadleafGeometry(), swayMaterial({ vertexColors: true, flatShading: true }, 2.2), alders, () => rand.pick(alderTint)));
  group.add(instanced(fireweedGeometry(), swayMaterial({ vertexColors: true, flatShading: true }, 14), weeds, null, false));
  const gtint = new THREE.Color('#7d9a4c');
  group.add(instanced(grassGeometry(), swayMaterial({ vertexColors: true, flatShading: true }, 22), grasses, () => gtint, false));

  // boulders: creek bed, falls and shoreline
  const rocks = [];
  for (let z = -44; z < 4; z += 0.7) {
    for (const side of [-1, 1]) {
      if (rand.chance(0.45)) {
        const x = creekX(z) + side * rand.range(1.6, 3.1);
        rocks.push(item(x, heightAt(x, z) + 0.15, z, rand.range(0.25, 0.75), rand.range(0.55, 0.85)));
      }
    }
  }
  for (let i = 0; i < 60; i++) {
    const x = 45.6 + rand.range(-5.5, 5.5), z = -46.6 + rand.range(-1.5, 2.6);
    if (Math.abs(x - 45.4) < 2) continue;
    rocks.push(item(x, heightAt(x, z) + 0.2, z, rand.range(0.5, 1.7), rand.range(0.7, 1.1)));
  }
  for (let x = 62; x < 110; x += 0.8) {
    const z = shoreZ(x) + rand.range(-0.6, 1.2);
    rocks.push(item(x, heightAt(x, z) + 0.1, z, rand.range(0.3, 1.0), rand.range(0.5, 0.8)));
  }
  for (let x = -108; x < -58; x += 1.4) {
    const z = shoreZ(x) + rand.range(-0.3, 0.6);
    rocks.push(item(x, heightAt(x, z) + 0.1, z, rand.range(0.4, 0.9), 0.65));
  }
  // flat rock the bear stands on
  rocks.push({ x: 43.4, y: 4.6, z: -44.6, s: 1.7, sy: 0.6, ry: 0.4 });
  const rockGeo = new THREE.IcosahedronGeometry(1, 0);
  const rockTint = ['#7c7871', '#6a6761', '#8b867c', '#5d6153'].map((c) => new THREE.Color(c));
  const rockMat = new THREE.MeshStandardMaterial({ roughness: 0.9, flatShading: true });
  group.add(instanced(rockGeo, rockMat, rocks, () => rand.pick(rockTint)));

  return group;
}
