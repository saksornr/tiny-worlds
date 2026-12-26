import * as THREE from 'three';
import { SQUARE, PALETTE } from '../core/config.js';
import { Rng, shade, mat4, signTexture } from '../core/utils.js';
import { addGroundQuad } from './environment.js';
import { lampGlow } from './landmarks.js';

const Y = 0.08; // pad top

// ─────────────────────────── street furniture helpers ───────────────────────────

export function addLampPost(b, world, x, z, { yBase = Y, h = 0.98, globes = 1, light = 0, dist = 4.4, glowSize = 0.058, color = '#ffd69a', armAngle = 0 } = {}) {
  const IRON = '#20231f';
  b.cylB('iron', IRON, 0.028, 0.055, 0.07, x, yBase, z, 8);
  b.cylB('iron', IRON, 0.045, 0.055, 0.09, x, yBase + 0.06, z, 8);
  b.cylB('iron', IRON, 0.036, 0.048, 0.05, x, yBase + 0.15, z, 8);
  b.cylB('iron', IRON, 0.022, 0.03, h - 0.24, x, yBase + 0.2, z, 8);
  b.cylB('iron', IRON, 0.04, 0.026, 0.055, x, yBase + h - 0.045, z, 8);
  if (globes === 1) {
    b.cyl('iron', IRON, 0.032, 0.05, 0.05, x, yBase + h + 0.02, z, 8);
    lampGlow(b, world, x, yBase + h + 0.115, z, { size: glowSize, color, halo: 1, light, dist });
  } else {
    // three-globe New Orleans lamppost
    const dx = Math.cos(armAngle), dz = Math.sin(armAngle);
    b.add('iron', new THREE.BoxGeometry(0.5, 0.028, 0.032), IRON, x, yBase + h + 0.03, z, 0, -armAngle, 0);
    b.ball('iron', '#232622', 0.045, x, yBase + h + 0.07, z);
    lampGlow(b, world, x, yBase + h + 0.16, z, { size: glowSize * 1.05, color, halo: 1.05, light, dist });
    for (const s of [-1, 1]) {
      const gx = x + s * dx * 0.25, gz = z + s * dz * 0.25;
      b.cyl('iron', IRON, 0.045, 0.03, 0.045, gx, yBase + h + 0.03, gz, 8);
      lampGlow(b, world, gx, yBase + h + 0.108, gz, { size: glowSize * 0.85, color, halo: 0.9 });
    }
  }
}

export function addBench(b, world, x, z, ry = 0, { yBase = Y, color = '#2f4a3c', len = 0.66 } = {}) {
  const iron = '#1f2220';
  b.push(x, yBase, z, ry);
  // seat slats
  for (let k = 0; k < 3; k++) b.box('satin', color, len, 0.026, 0.062, 0, 0.205, -0.065 + k * 0.07);
  // back slats (leaning slightly)
  for (let k = 0; k < 3; k++) b.add('satin', new THREE.BoxGeometry(len, 0.052, 0.024), color, 0, 0.28 + k * 0.072, -0.125 - k * 0.014, -0.16, 0, 0);
  // iron ends
  for (const s of [-1, 1]) {
    const ex = s * (len / 2 - 0.055);
    b.box('iron', iron, 0.035, 0.21, 0.035, ex, 0.105, 0.075);
    b.box('iron', iron, 0.035, 0.21, 0.035, ex, 0.105, -0.085);
    b.add('iron', new THREE.BoxGeometry(0.035, 0.46, 0.035), iron, ex, 0.3, -0.135, -0.16, 0, 0);
    b.box('iron', iron, 0.035, 0.035, 0.3, ex, 0.205, -0.01);
    // armrest scroll
    b.box('iron', iron, 0.04, 0.03, 0.24, ex, 0.36, 0.0);
    b.box('iron', iron, 0.03, 0.15, 0.03, ex, 0.29, 0.1);
  }
  b.pop();
}

/** Wrought-iron fence along a straight run between two XZ points. */
export function fenceRun(b, world, x0, z0, x1, z1, { yBase = Y, h = 0.3, spacing = 0.105, stoneH = 0.09, stoneW = 0.1, iron = '#1f1f1d', tip = '#8c7a4c' } = {}) {
  const dx = x1 - x0, dz = z1 - z0;
  const len = Math.hypot(dx, dz);
  if (len < 0.05) return;
  const ry = Math.atan2(-dz, dx);
  b.push((x0 + x1) / 2, yBase, (z0 + z1) / 2, ry);
  b.box('matte', '#b3a794', len + 0.04, stoneH, stoneW, 0, stoneH / 2, 0);
  const n = Math.max(1, Math.floor(len / spacing));
  for (let i = 0; i < n; i++) {
    const px = -len / 2 + (i + 0.5) * (len / n);
    b.box('iron', iron, 0.02, h, 0.02, px, stoneH + h / 2, 0);
    b.add('gold', new THREE.OctahedronGeometry(0.028, 0), tip, px, stoneH + h + 0.025, 0, 0, 0, 0, 0.8, 1.4, 0.8);
  }
  b.box('iron', iron, len, 0.026, 0.028, 0, stoneH + h * 0.78, 0);
  b.box('iron', iron, len, 0.026, 0.028, 0, stoneH + h * 0.16, 0);
  b.pop();
}

export function gatePier(b, world, x, z, { yBase = Y, h = 0.46, s = 0.17, lamp = true, size = 0.05 } = {}) {
  b.box('matte', '#c7baa4', s, h, s, x, yBase + h / 2, z);
  b.box('satin', '#e8dfcc', s + 0.05, 0.05, s + 0.05, x, yBase + h + 0.02, z);
  b.box('matte', '#b8ab96', s + 0.07, 0.07, s + 0.07, x, yBase + 0.035, z);
  if (lamp) {
    b.cyl('iron', '#20231f', 0.05, 0.035, 0.045, x, yBase + h + 0.065, z, 8);
    lampGlow(b, world, x, yBase + h + 0.15, z, { size, color: '#ffd69a', halo: 0.95 });
  } else {
    b.ball('matte', '#d4c8b3', 0.055, x, yBase + h + 0.07, z, 1, 1.1, 1, 8, 6);
  }
}

// ─────────────────────────── Jackson statue ───────────────────────────

function limb(b, key, color, a, c, r) {
  const A = new THREE.Vector3(...a), C = new THREE.Vector3(...c);
  const dir = new THREE.Vector3().subVectors(C, A);
  const len = dir.length();
  const g = new THREE.CapsuleGeometry(r, Math.max(0.01, len - r * 1.4), 3, 8);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
  const e = new THREE.Euler().setFromQuaternion(q, 'XYZ');
  const mid = A.clone().add(C).multiplyScalar(0.5);
  b.add(key, g, color, mid.x, mid.y, mid.z, e.x, e.y, e.z);
}

function buildJacksonStatue(b, world) {
  const STONE = '#d3c7b1', STONE_D = '#b8ab95';
  const B = '#5c6b55'; // weathered bronze-green
  const BD = '#4a5946';
  const cx = 0, cz = SQUARE.cz, base = Y;
  // stepped pedestal
  b.box('matte', STONE_D, 0.86, 0.12, 0.86, cx, base + 0.06, cz);
  b.box('matte', STONE, 0.72, 0.1, 0.72, cx, base + 0.17, cz);
  b.box('matte', STONE, 0.52, 0.4, 0.52, cx, base + 0.42, cz);
  b.box('satin', '#e6dcc8', 0.6, 0.07, 0.6, cx, base + 0.65, cz);
  b.box('matte', '#c7bba5', 0.46, 0.05, 0.46, cx, base + 0.71, cz);
  // bronze relief plaques on the pedestal
  b.box('gold', '#7c6a45', 0.3, 0.19, 0.02, cx, base + 0.43, cz + 0.265);
  b.box('satin', '#9a8555', 0.34, 0.025, 0.03, cx, base + 0.54, cz + 0.27);
  b.box('satin', '#9a8555', 0.34, 0.025, 0.03, cx, base + 0.32, cz + 0.27);
  // engrave plaque via canvas
  const tex = signTexture('', { w: 384, h: 200, radius: 8, bgGradient: ['#a58a52', '#6e5a34'], border: '#d8bd7a', borderWidth: 6, lines: [
    { text: 'ANDREW', font: '700 54px Georgia, serif', color: '#2b1e0c', dy: -34, spacing: 6 },
    { text: 'JACKSON', font: '700 62px Georgia, serif', color: '#2b1e0c', dy: 30, spacing: 5 },
    { text: '1815', font: '600 26px Georgia, serif', color: '#3a2a14', dy: 76, spacing: 6 },
  ] });
  const plaque = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.145), new THREE.MeshBasicMaterial({ map: tex, toneMapped: true }));
  plaque.position.set(cx, base + 0.43, cz + 0.278);
  world.scene.add(plaque);

  const top = base + 0.735;
  // ── rearing horse (stylised, facing +z toward the river) ──
  // hind legs planted on the pedestal
  limb(b, 'gold', BD, [-0.1, top + 0.02, -0.2], [-0.12, top + 0.34, -0.2], 0.05);
  limb(b, 'gold', BD, [0.1, top + 0.02, -0.24], [0.12, top + 0.34, -0.24], 0.05);
  // hooves / base
  b.box('gold', '#3f4a3b', 0.11, 0.035, 0.13, -0.12, top + 0.02, -0.18);
  b.box('gold', '#3f4a3b', 0.11, 0.035, 0.13, 0.12, top + 0.02, -0.22);
  // haunches & barrel
  b.ball('gold', B, 0.19, 0, top + 0.4, -0.2, 1.0, 0.95, 1.05, 10, 8);
  limb(b, 'gold', B, [0, top + 0.42, -0.16], [0, top + 0.74, 0.14], 0.165);
  b.ball('gold', B, 0.17, 0, top + 0.76, 0.13, 1, 1.05, 1, 10, 8);
  // raised forelegs (bent, pawing the air)
  limb(b, 'gold', BD, [-0.11, top + 0.82, 0.22], [-0.12, top + 0.78, 0.44], 0.048);
  limb(b, 'gold', BD, [-0.12, top + 0.78, 0.44], [-0.12, top + 0.6, 0.5], 0.04);
  limb(b, 'gold', B, [0.11, top + 0.84, 0.22], [0.13, top + 0.92, 0.42], 0.048);
  limb(b, 'gold', B, [0.13, top + 0.92, 0.42], [0.13, top + 0.76, 0.52], 0.04);
  b.box('gold', '#3f4a3b', 0.085, 0.075, 0.09, -0.12, top + 0.58, 0.51);
  b.box('gold', '#3f4a3b', 0.085, 0.075, 0.09, 0.13, top + 0.73, 0.53);
  // neck + head
  limb(b, 'gold', B, [0, top + 0.82, 0.2], [0, top + 1.07, 0.34], 0.095);
  limb(b, 'gold', B, [0, top + 1.07, 0.35], [0, top + 1.0, 0.55], 0.072);
  b.ball('gold', BD, 0.062, 0, top + 0.99, 0.6, 1, 0.9, 1.15, 8, 6);
  // ears
  b.cone('gold', B, 0.028, 0.085, -0.05, top + 1.15, 0.33, 5);
  b.cone('gold', B, 0.028, 0.085, 0.05, top + 1.15, 0.33, 5);
  // mane: a row of little dark tufts down the neck
  for (let k = 0; k < 6; k++) {
    const t = k / 5;
    b.box('gold', BD, 0.045, 0.07, 0.06, 0, top + 0.86 + t * 0.26, 0.17 + t * 0.14, 0.6, 0, 0);
  }
  // tail
  limb(b, 'gold', BD, [0, top + 0.46, -0.34], [-0.02, top + 0.3, -0.5], 0.045);
  limb(b, 'gold', BD, [-0.02, top + 0.3, -0.5], [0.02, top + 0.08, -0.52], 0.04);

  // ── Andrew Jackson on horseback ──
  // saddle blanket
  b.box('gold', '#4e5a45', 0.36, 0.05, 0.34, 0, top + 0.9, -0.02, 0, 0, 0.22);
  // torso leaning slightly forward
  limb(b, 'gold', B, [0, top + 0.94, -0.06], [0, top + 1.26, 0.05], 0.095);
  b.box('gold', BD, 0.22, 0.09, 0.26, 0, top + 1.05, -0.03);
  // head + tricorn hat
  b.ball('gold', BD, 0.068, 0, top + 1.35, 0.08, 1, 1.05, 1, 10, 8);
  b.cyl('gold', BD, 0.105, 0.105, 0.03, 0, top + 1.41, 0.08, 10);
  b.cyl('gold', B, 0.052, 0.062, 0.07, 0, top + 1.455, 0.08, 8);
  // legs straddling the horse
  limb(b, 'gold', BD, [-0.11, top + 0.92, -0.02], [-0.2, top + 0.68, 0.08], 0.045);
  limb(b, 'gold', BD, [-0.2, top + 0.68, 0.08], [-0.18, top + 0.44, 0.06], 0.04);
  limb(b, 'gold', BD, [0.11, top + 0.92, -0.02], [0.2, top + 0.68, 0.08], 0.045);
  limb(b, 'gold', BD, [0.2, top + 0.68, 0.08], [0.18, top + 0.44, 0.06], 0.04);
  // boots
  b.box('gold', '#3f4a3b', 0.07, 0.06, 0.13, -0.18, top + 0.42, 0.1);
  b.box('gold', '#3f4a3b', 0.07, 0.06, 0.13, 0.18, top + 0.42, 0.1);
  // left arm holding reins
  limb(b, 'gold', B, [-0.2, top + 1.2, 0.02], [-0.2, top + 1.02, 0.18], 0.04);
  limb(b, 'gold', B, [-0.2, top + 1.02, 0.18], [-0.08, top + 0.98, 0.28], 0.035);
  // right arm raised, sweeping forward
  limb(b, 'gold', B, [0.2, top + 1.22, 0.02], [0.32, top + 1.34, 0.14], 0.04);
  limb(b, 'gold', B, [0.32, top + 1.34, 0.14], [0.36, top + 1.5, 0.2], 0.035);
  b.ball('gold', BD, 0.04, 0.36, top + 1.53, 0.21);
}

// ─────────────────────────── Jackson Square ───────────────────────────

export function buildJacksonSquare(world) {
  const b = world.builder, rng = world.rng;
  const { x0, x1, z0, z1, cx, cz } = SQUARE;

  // lawn
  addGroundQuad(world, 'grass', cx, cz, x1 - x0 - 0.04, z1 - z0 - 0.04, 0.086, 0, 2.2);

  // gravel paths: cross + circle + diagonals
  const pathY = 0.092;
  addGroundQuad(world, 'gravel', cx, cz, 0.6, z1 - z0 - 0.06, pathY, 0, 1.1);
  addGroundQuad(world, 'gravel', cx, cz, x1 - x0 - 0.06, 0.56, pathY, 0, 1.1);
  // circular plaza
  {
    const g = new THREE.CircleGeometry(0.8, 28);
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 1.45, uv.getY(i) * 1.45);
    g.rotateX(-Math.PI / 2); g.translate(cx, pathY + 0.002, cz);
    world.groundQuads.gravel.push(g);
    b.add('matte', new THREE.TorusGeometry(0.82, 0.038, 6, 36), '#b8ab95', cx, pathY + 0.02, cz, Math.PI / 2, 0, 0);
  }
  // diagonal paths from the circle to the four corners
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const px = cx + sx * 2.2, pz = cz + sz * 1.0;
    const qx = cx + sx * 0.52, qz = cz + sz * 0.5;
    const dx = px - qx, dz = pz - qz;
    const len = Math.hypot(dx, dz) + 0.12;
    const ry = Math.atan2(-dz, dx);
    addGroundQuad(world, 'gravel', (px + qx) / 2, (pz + qz) / 2, len, 0.34, pathY, ry, 1.1);
  }

  // ── fence & gates ──
  const fy = 0.086;
  const gate = 0.48;
  // front (z1) & back (z0)
  for (const zz of [z1, z0]) {
    fenceRun(b, world, x0, zz, cx - gate, zz, { yBase: fy });
    fenceRun(b, world, cx + gate, zz, x1, zz, { yBase: fy });
    // corner posts & gate piers
    for (const sx of [-1, 1]) {
      gatePier(b, world, cx + sx * gate, zz, { yBase: fy, h: 0.44, s: 0.15, lamp: zz === z1, size: 0.05 });
      // corner pier
      b.box('matte', '#bfb39d', 0.17, 0.42, 0.17, sx > 0 ? x1 : x0, fy + 0.21, zz);
      b.box('satin', '#e2d8c4', 0.21, 0.05, 0.21, sx > 0 ? x1 : x0, fy + 0.44, zz);
      b.ball('matte', '#d3c6af', 0.065, sx > 0 ? x1 : x0, fy + 0.53, zz, 1, 1.15, 1, 8, 6);
    }
  }
  // sides
  for (const xx of [x0, x1]) {
    fenceRun(b, world, xx, z0, xx, cz - gate, { yBase: fy });
    fenceRun(b, world, xx, cz + gate, xx, z1, { yBase: fy });
    for (const sz of [-1, 1]) {
      gatePier(b, world, xx, cz + sz * gate, { yBase: fy, h: 0.44, s: 0.15, lamp: sz > 0, size: 0.05 });
    }
  }

  // welcome sign over the front gate
  const signTex = signTexture('', { w: 640, h: 128, radius: 14, bgGradient: ['#1e5741', '#153c2e'], border: '#e6cf9a', borderWidth: 5, lines: [{ text: 'JACKSON SQUARE', font: '700 58px Georgia, serif', color: '#f6e5bd', dy: -8, spacing: 5 }, { text: 'EST. 1721', font: '600 22px "Helvetica Neue", Arial, sans-serif', color: '#d9c08a', dy: 40, spacing: 6 }] });
  const signMat = new THREE.MeshBasicMaterial({ map: signTex, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide, toneMapped: true });
  signMat.color.setScalar(0.92);
  world.signMats.push(signMat);
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.02, 0.204), signMat);
  sign.position.set(cx, 0.56, z1 + 0.02);
  world.scene.add(sign);

  // ── the equestrian statue of Andrew Jackson ──
  buildJacksonStatue(b, world);

  // ── lamp posts inside the square ──
  addLampPost(b, world, cx - 0.72, cz + 0.62, { yBase: 0.086, h: 0.92, globes: 3, glowSize: 0.05, light: 3.2, dist: 4.6 });
  addLampPost(b, world, cx + 0.72, cz - 0.62, { yBase: 0.086, h: 0.92, globes: 3, glowSize: 0.05, light: 3.2, dist: 4.6 });
  addLampPost(b, world, cx - 2.1, cz, { yBase: 0.086, h: 0.85, globes: 1, glowSize: 0.05 });
  addLampPost(b, world, cx + 2.1, cz, { yBase: 0.086, h: 0.85, globes: 1, glowSize: 0.05 });

  // ── benches along the paths ──
  addBench(b, world, -1.25, 2.25, Math.PI, { yBase: pathY });
  addBench(b, world, 1.25, 2.25, Math.PI, { yBase: pathY });
  addBench(b, world, -1.25, 1.35, 0, { yBase: pathY });
  addBench(b, world, 1.25, 1.35, 0, { yBase: pathY });
  addBench(b, world, -2.28, 2.45, Math.PI / 2, { yBase: 0.09 });
  addBench(b, world, 2.28, 1.15, -Math.PI / 2, { yBase: 0.09 });

  // ── garden plantings (rendered by nature.js) ──
  // magnolias & palms in the four quadrants
  world.plantings.push({ type: 'magnolia', x: -1.75, z: 2.62, s: 0.72 });
  world.plantings.push({ type: 'magnolia', x: 1.75, z: 0.98, s: 0.74 });
  world.plantings.push({ type: 'palm', x: -1.7, z: 0.96, s: 0.78 });
  world.plantings.push({ type: 'palm', x: 1.7, z: 2.62, s: 0.8 });
  // flower beds
  for (const [fx, fz] of [[-1.3, 0.95], [1.3, 0.95], [-1.3, 2.65], [1.3, 2.65]]) {
    world.plantings.push({ type: 'flowerBed', x: fx, z: fz, w: 0.86, d: 0.34, seed: Math.floor(rng.f() * 9999) });
  }
  // low boxwood hedges hugging the circle
  for (let k = 0; k < 4; k++) {
    const a = Math.PI / 4 + k * Math.PI / 2;
    for (let j = -1; j <= 1; j++) {
      const aa = a + j * 0.26;
      world.plantings.push({ type: 'bush', x: cx + Math.cos(aa) * 1.06, z: cz + Math.sin(aa) * 1.06, s: 0.36, color: '#3f6f45' });
    }
  }

  // ── artists' easels ──
  world.artistSpots.push({ x: -1.12, z: 2.02, ry: 0.12 });
  world.artistSpots.push({ x: 1.18, z: 1.58, ry: Math.PI + 0.08 });
  world.artistSpots.push({ x: 1.65, z: 5.72, ry: 2.5, y: 0.03 });
  for (const s of world.artistSpots) buildEasel(b, world, s);

  // a fortune-teller's little table near the front gate (people sit here)
  world.fortuneSpot = { x: -0.95, z: 2.78 };
  const fx = -0.95, fz = 2.78;
  b.cyl('satin', '#3f2c55', 0.2, 0.2, 0.025, fx, pathY + 0.26, fz, 12);
  b.cyl('satin', '#7b3fa0', 0.21, 0.2, 0.035, fx, pathY + 0.24, fz, 12);
  b.cylB('iron', '#221f24', 0.02, 0.03, 0.23, fx, pathY, fz, 6);
  b.cylB('iron', '#221f24', 0.1, 0.12, 0.025, fx, pathY, fz, 10);
  // crystal ball & cards
  b.ball('satin', '#9fd8e0', 0.075, fx + 0.03, pathY + 0.325, fz, 1, 1, 1, 10, 8);
  b.box('satin', '#f3e6c8', 0.09, 0.008, 0.13, fx - 0.09, pathY + 0.278, fz + 0.04, 0, 0.4, 0);
  b.box('satin', '#7b3fa0', 0.07, 0.009, 0.11, fx - 0.09, pathY + 0.28, fz + 0.04, 0, 0.4, 0);
  b.box('satin', '#f3e6c8', 0.08, 0.008, 0.12, fx - 0.12, pathY + 0.284, fz - 0.01, 0, -0.3, 0);
}

function buildEasel(b, world, s) {
  const y = s.y ?? 0.086;
  b.push(s.x, y, s.z, s.ry);
  const wood = '#8a623c';
  // three legs
  b.add('satin', new THREE.BoxGeometry(0.026, 0.62, 0.026), wood, 0, 0.3, 0.08, -0.2, 0, 0);
  b.add('satin', new THREE.BoxGeometry(0.026, 0.62, 0.026), wood, -0.11, 0.3, -0.04, 0.2, 0, 0.12);
  b.add('satin', new THREE.BoxGeometry(0.026, 0.62, 0.026), wood, 0.11, 0.3, -0.04, 0.2, 0, -0.12);
  // canvas tray + canvas
  b.box('satin', wood, 0.5, 0.03, 0.05, 0, 0.33, 0.09);
  b.add('satin', new THREE.BoxGeometry(0.44, 0.52, 0.03), '#f6eedc', 0, 0.52, 0.08, -0.16, 0, 0);
  // tiny painting: sky, water, a spire — all cheeky blobs of colour
  b.add('satin', new THREE.BoxGeometry(0.36, 0.16, 0.01), '#f2b374', 0, 0.66, 0.108, -0.16, 0, 0);
  b.add('satin', new THREE.BoxGeometry(0.36, 0.13, 0.01), '#7e8fb8', 0, 0.52, 0.118, -0.16, 0, 0);
  b.add('satin', new THREE.BoxGeometry(0.36, 0.11, 0.01), '#5c7a5f', 0, 0.38, 0.128, -0.16, 0, 0);
  b.add('satin', new THREE.BoxGeometry(0.055, 0.17, 0.012), '#f7eedb', 0.02, 0.55, 0.132, -0.16, 0, 0);
  b.add('satin', new THREE.ConeGeometry(0.045, 0.13, 4), '#4d5568', 0.02, 0.68, 0.122, -0.16, 0, 0);
  b.add('satin', new THREE.CircleGeometry(0.035, 8), '#ffd27a', -0.08, 0.66, 0.12, -0.16, 0, 0);
  // paint box & stool
  b.box('satin', '#5d452c', 0.2, 0.05, 0.14, 0.28, 0.29, 0.02);
  const cols = ['#d94f4f', '#f2c14e', '#3fae7a', '#4a7fd9', '#9b5fd0'];
  for (let i = 0; i < 5; i++) b.cyl('matte', cols[i], 0.02, 0.02, 0.05, 0.21 + i * 0.035, 0.335, 0.02, 6);
  b.cyl('satin', '#7a5634', 0.1, 0.1, 0.025, 0.24, 0.25, -0.26, 10);
  for (const [lx, lz] of [[-0.06, -0.06], [0.06, -0.06], [-0.06, 0.06], [0.06, 0.06]]) b.box('satin', '#6b4a2c', 0.022, 0.24, 0.022, 0.24 + lx, 0.12, -0.26 + lz);
  b.pop();
}
