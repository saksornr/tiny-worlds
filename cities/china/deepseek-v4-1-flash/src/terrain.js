import * as THREE from 'three';
import {
  makeCanvas, makeTexture, mulberry32, TAU, pointInPoly, mergeAll, box, cyl, sphere,
  beamGeo, clamp, lerp, roundRect,
} from './utils.js';
import { WORLD } from './config.js';

/* ------------------------------------------------------------------ */
/*  Procedural textures for the handcrafted terrain                    */
/* ------------------------------------------------------------------ */

function makeWoodTexture({ base = '#3a2417', light = '#5a3a24', dark = '#21140d', seed = 3, vertical = false } = {}) {
  const { canvas, ctx, w, h } = makeCanvas(512, 512);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);
  const rng = mulberry32(seed);
  for (let i = 0; i < 90; i++) {
    const y0 = rng() * h;
    const amp = 4 + rng() * 14;
    const freq = 0.006 + rng() * 0.012;
    const phase = rng() * TAU;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 8) {
      const y = y0 + Math.sin(x * freq + phase) * amp + Math.sin(x * freq * 2.7 + phase * 2) * amp * 0.25;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = rng() > 0.45 ? dark : light;
    ctx.globalAlpha = 0.08 + rng() * 0.22;
    ctx.lineWidth = 0.6 + rng() * 2.4;
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // knots
  for (let k = 0; k < 4; k++) {
    const kx = rng() * w, ky = rng() * h;
    for (let r = 2; r < 26; r += 3) {
      ctx.beginPath();
      ctx.ellipse(kx, ky, r * 1.9, r * 0.65, rng() * 0.4, 0, TAU);
      ctx.strokeStyle = `rgba(15,8,5,${0.25 - r * 0.007})`;
      ctx.lineWidth = 1.3;
      ctx.stroke();
    }
  }
  return makeTexture(canvas, { repeat: true, aniso: 8 });
}

function makeRockTexture({ base, dark, light, moss, seed = 1, mossAmount = 0.28 }) {
  const { canvas, ctx, w, h } = makeCanvas(512, 512);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);
  const rng = mulberry32(seed);
  // horizontal strata bands
  let y = 0;
  while (y < h) {
    const bh = 14 + rng() * 34;
    ctx.fillStyle = rng() > 0.5 ? dark : light;
    ctx.globalAlpha = 0.1 + rng() * 0.2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= w; x += 16) {
      ctx.lineTo(x, y + Math.sin(x * 0.025 + rng() * 2) * 2.2);
    }
    ctx.lineTo(w, y + bh);
    for (let x = w; x >= 0; x -= 16) {
      ctx.lineTo(x, y + bh + Math.sin(x * 0.03 + rng() * 2) * 2.4);
    }
    ctx.closePath();
    ctx.fill();
    // thin dark seam
    ctx.globalAlpha = 0.22;
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y + (rng() - 0.5) * 4);
    ctx.stroke();
    y += bh;
  }
  ctx.globalAlpha = 1;
  // cracks
  for (let i = 0; i < 26; i++) {
    let cx = rng() * w, cy = rng() * h;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    const len = 20 + rng() * 80;
    for (let j = 0; j < len; j += 8) {
      cx += (rng() - 0.5) * 6;
      cy += 6 + rng() * 3;
      ctx.lineTo(cx, cy);
    }
    ctx.strokeStyle = dark;
    ctx.globalAlpha = 0.2 + rng() * 0.2;
    ctx.lineWidth = 0.8 + rng() * 1.2;
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // grain speckles
  for (let i = 0; i < 1800; i++) {
    const px = rng() * w, py = rng() * h;
    ctx.fillStyle = rng() > 0.5 ? light : dark;
    ctx.globalAlpha = 0.05 + rng() * 0.14;
    ctx.fillRect(px, py, 1 + rng() * 2, 1 + rng() * 2);
  }
  ctx.globalAlpha = 1;
  // moss / lichen blotches
  if (moss && mossAmount > 0) {
    const count = Math.floor(46 * mossAmount);
    for (let i = 0; i < count; i++) {
      const px = rng() * w, py = rng() * h;
      const r = 12 + rng() * 44;
      const g = ctx.createRadialGradient(px, py, 0, px, py, r);
      g.addColorStop(0, moss);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = 0.22 + rng() * 0.25;
      ctx.fillStyle = g;
      ctx.fillRect(px - r, py - r, r * 2, r * 2);
    }
    ctx.globalAlpha = 1;
  }
  return makeTexture(canvas, { repeat: true, aniso: 8 });
}

function makePavingTexture({ base, joint, light, seed = 4, tile = 64, tileH = 34, grass = null }) {
  const { canvas, ctx, w, h } = makeCanvas(512, 512);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);
  const rng = mulberry32(seed);
  // stone slabs in offset rows
  for (let row = 0; row * tileH < h; row++) {
    const offset = (row % 2) * tile * 0.5;
    for (let x = -tile; x < w + tile; x += tile) {
      const px = x + offset + (rng() - 0.5) * 4;
      const py = row * tileH;
      ctx.fillStyle = rng() > 0.5 ? light : base;
      ctx.globalAlpha = 0.12 + rng() * 0.2;
      ctx.fillRect(px + 1.5, py + 1.5, tile - 3, tileH - 3);
      ctx.globalAlpha = 0.4;
      ctx.strokeStyle = joint;
      ctx.lineWidth = 1.4;
      ctx.strokeRect(px, py, tile, tileH);
    }
  }
  ctx.globalAlpha = 1;
  for (let i = 0; i < 1600; i++) {
    ctx.fillStyle = rng() > 0.5 ? light : joint;
    ctx.globalAlpha = 0.04 + rng() * 0.1;
    ctx.fillRect(rng() * w, rng() * h, 1 + rng() * 2, 1 + rng() * 2);
  }
  ctx.globalAlpha = 1;
  if (grass) {
    // grass creeping between slabs
    for (let i = 0; i < 70; i++) {
      const px = rng() * w, py = rng() * h;
      const r = 10 + rng() * 34;
      const g = ctx.createRadialGradient(px, py, 0, px, py, r);
      g.addColorStop(0, grass);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = 0.25 + rng() * 0.35;
      ctx.fillStyle = g;
      ctx.fillRect(px - r, py - r, r * 2, r * 2);
    }
    ctx.globalAlpha = 1;
  }
  return makeTexture(canvas, { repeat: true, aniso: 8 });
}

function makeGrassTexture(seed = 6) {
  const { canvas, ctx, w, h } = makeCanvas(512, 512);
  const rng = mulberry32(seed);
  ctx.fillStyle = '#4e6b3c';
  ctx.fillRect(0, 0, w, h);
  const cols = ['#5f7d45', '#64894d', '#3f5b33', '#77955a', '#567442', '#486636', '#87a067'];
  for (let i = 0; i < 4800; i++) {
    const px = rng() * w, py = rng() * h;
    const r = 3 + rng() * 20;
    const g = ctx.createRadialGradient(px, py, 0, px, py, r);
    g.addColorStop(0, cols[Math.floor(rng() * cols.length)]);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = 0.16 + rng() * 0.22;
    ctx.fillStyle = g;
    ctx.fillRect(px - r, py - r, r * 2, r * 2);
  }
  // tiny blades & blossoms
  for (let i = 0; i < 600; i++) {
    ctx.strokeStyle = rng() > 0.5 ? '#8fae6b' : '#2f4a29';
    ctx.globalAlpha = 0.35;
    ctx.lineWidth = 1;
    const x = rng() * w, y = rng() * h;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rng() - 0.5) * 4, y - 4 - rng() * 5);
    ctx.stroke();
  }
  for (let i = 0; i < 26; i++) {
    ctx.fillStyle = rng() > 0.45 ? '#f3c7d0' : '#f6e7a8';
    ctx.globalAlpha = 0.7;
    ctx.beginPath();
    ctx.arc(rng() * w, rng() * h, 1 + rng() * 1.4, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  return makeTexture(canvas, { repeat: true, aniso: 8 });
}

function makeCompassTexture() {
  const { canvas, ctx, w, h } = makeCanvas(1024, 1024);
  ctx.clearRect(0, 0, w, h);
  const cx = w / 2, cy = h / 2;
  const R = w / 2;
  const brass = '#d9b271';
  // outer thin rings
  ctx.strokeStyle = brass;
  ctx.globalAlpha = 0.55;
  ctx.lineWidth = 2;
  for (const rr of [0.945, 0.988]) {
    ctx.beginPath();
    ctx.arc(cx, cy, R * rr, 0, TAU);
    ctx.stroke();
  }
  // ticks
  for (let i = 0; i < 180; i++) {
    const a = (i / 180) * TAU;
    const major = i % 15 === 0;
    const mid = i % 5 === 0;
    const r0 = R * (major ? 0.948 : mid ? 0.955 : 0.965);
    const r1 = R * 0.982;
    ctx.globalAlpha = major ? 0.95 : mid ? 0.68 : 0.38;
    ctx.lineWidth = major ? 4 : mid ? 2.2 : 1.2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    ctx.stroke();
  }
  // cardinal glyphs (north = up = -Z)
  const dirs = [
    ['北', 0, -1],
    ['东', 1, 0],
    ['南', 0, 1],
    ['西', -1, 0],
  ];
  ctx.fillStyle = brass;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 34px "Noto Serif SC", serif';
  for (const [ch, dx, dy] of dirs) {
    ctx.globalAlpha = 0.95;
    ctx.fillText(ch, cx + dx * R * 0.918, cy + dy * R * 0.918);
    // small diamond mark
    ctx.globalAlpha = 0.8;
    ctx.beginPath();
    ctx.arc(cx + dx * R * 0.892, cy + dy * R * 0.892, 3, 0, TAU);
    ctx.fill();
  }
  // intercardinal diamonds
  for (let i = 0; i < 4; i++) {
    const a = Math.PI / 4 + (i * Math.PI) / 2;
    ctx.save();
    ctx.translate(cx + Math.cos(a) * R * 0.92, cy + Math.sin(a) * R * 0.92);
    ctx.rotate(a + Math.PI / 4);
    ctx.globalAlpha = 0.7;
    ctx.fillRect(-4, -4, 8, 8);
    ctx.restore();
  }
  const tex = makeTexture(canvas, { aniso: 8 });
  return tex;
}

function makePlaqueTexture() {
  const { canvas, ctx, w, h } = makeCanvas(1536, 300);
  // brass plate
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#e2c07c');
  g.addColorStop(0.35, '#c79f5d');
  g.addColorStop(0.72, '#a87f43');
  g.addColorStop(1, '#8b6733');
  ctx.fillStyle = g;
  roundRect(ctx, 0, 0, w, h, 26);
  ctx.fill();
  // brushed horizontal grain
  const rng = mulberry32(11);
  for (let i = 0; i < 160; i++) {
    ctx.strokeStyle = rng() > 0.5 ? 'rgba(255,240,200,0.16)' : 'rgba(70,40,10,0.14)';
    ctx.lineWidth = 1;
    const y = rng() * h;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y + (rng() - 0.5) * 3);
    ctx.stroke();
  }
  // engraved border
  ctx.strokeStyle = 'rgba(52,30,8,0.72)';
  ctx.lineWidth = 5;
  roundRect(ctx, 16, 16, w - 32, h - 32, 16);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,236,190,0.35)';
  ctx.lineWidth = 2;
  roundRect(ctx, 25, 25, w - 50, h - 50, 11);
  ctx.stroke();
  // rivets
  for (const [rx, ry] of [[48, 48], [w - 48, 48], [48, h - 48], [w - 48, h - 48]]) {
    const rg = ctx.createRadialGradient(rx - 4, ry - 4, 1, rx, ry, 14);
    rg.addColorStop(0, '#fff0c2');
    rg.addColorStop(0.5, '#b88f52');
    rg.addColorStop(1, '#5f431f');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.arc(rx, ry, 13, 0, TAU);
    ctx.fill();
  }
  ctx.fillStyle = '#2e1c0c';
  ctx.textBaseline = 'middle';
  // brush title
  ctx.textAlign = 'left';
  ctx.font = '400 178px "Ma Shan Zheng", "Noto Serif SC", serif';
  ctx.fillText('山城 · 重庆', 118, h * 0.47);
  // right-hand block
  ctx.strokeStyle = 'rgba(46,28,12,0.55)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(1000, 70);
  ctx.lineTo(1000, h - 70);
  ctx.stroke();
  ctx.textAlign = 'left';
  ctx.font = '700 46px "Noto Serif SC", Georgia, serif';
  ctx.fillText('CHONGQING', 1040, 108);
  ctx.font = '600 24px Georgia, serif';
  ctx.fillStyle = 'rgba(46,28,12,0.85)';
  ctx.fillText('T H E   M I N I A T U R E   M O U N T A I N   C I T Y', 1042, 152);
  ctx.font = '600 44px "Noto Serif SC", serif';
  ctx.fillStyle = '#3a2410';
  ctx.fillText('两江交汇 · 雾都烟火', 1038, 218);
  const tex = makeTexture(canvas, { aniso: 8 });
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/* ------------------------------------------------------------------ */
/*  Shape generation                                                   */
/* ------------------------------------------------------------------ */

const PEN_C = [-2.0, -0.15];
const SOUTH_C = [7.6, 9.1];
const NORTH_C = [-2.3, -9.15];

export const PEN_SCALES = [1, 0.875, 0.75, 0.625, 0.5, 0.375, 0.28];
export const PEN_TOPS = [0.62, 1.16, 1.7, 2.24, 2.78, 3.32, 3.86];
export const SOUTH_RADII = [[6.0, 4.6], [2.6, 2.15], [2.0, 1.55], [1.45, 1.0]];
export const SOUTH_SCALES = SOUTH_RADII.map(([rx]) => rx / 5.15);
export const SOUTH_TOPS = [0.5, 1.08, 1.68, 2.28];
export const NORTH_SCALES = [1, 0.78];
export const NORTH_TOPS = [0.45, 0.95];
const R_CLAMP = 12.34;

function clampRim(x, z, R = R_CLAMP) {
  const r = Math.hypot(x, z);
  if (r > R) {
    const f = R / r;
    return [x * f, z * f];
  }
  return [x, z];
}

function makePenPoly(s, wobble = 0) {
  const pts = [];
  const n = 112;
  for (let i = 0; i < n; i++) {
    const theta = (i / n) * TAU;
    const cx = Math.cos(theta), sz = Math.sin(theta);
    const xr = cx >= 0 ? 6.85 : 10.4;
    let bx = PEN_C[0] + xr * cx;
    let bz = PEN_C[1] + 3.15 * sz * (1 - 0.3 * Math.max(0, cx) ** 2);
    const w = 1 + 0.035 * Math.sin(3 * theta + 0.8) + 0.02 * Math.sin(5 * theta + 2.1) + 0.01 * Math.sin(8 * theta + 0.3);
    bx = PEN_C[0] + (bx - PEN_C[0]) * w;
    bz = PEN_C[1] + (bz - PEN_C[1]) * w;
    let x = PEN_C[0] + (bx - PEN_C[0]) * s;
    let z = PEN_C[1] + (bz - PEN_C[1]) * s;
    if (wobble) {
      const k = 1 + wobble * Math.sin(4 * theta + s * 5.0) + wobble * 0.6 * Math.sin(7 * theta + 1.7);
      x = PEN_C[0] + (x - PEN_C[0]) * k;
      z = PEN_C[1] + (z - PEN_C[1]) * k;
    }
    if (s === 1) [x, z] = clampRim(x, z);
    if (s < 1) [x, z] = clampRim(x, z);
    pts.push([x, z]);
  }
  return pts;
}

function makeSouthPoly(rx, rz, wobble = 0.03) {
  const pts = [];
  const n = 96;
  for (let i = 0; i < n; i++) {
    const theta = (i / n) * TAU;
    const cx = Math.cos(theta), sz = Math.sin(theta);
    const w = 1 + 0.032 * Math.sin(3 * theta + 1.2) + 0.022 * Math.sin(5 * theta + 0.4) + wobble * Math.sin(7 * theta + rx * 6);
    let x = SOUTH_C[0] + rx * cx * w;
    let z = SOUTH_C[1] + rz * sz * w;
    [x, z] = clampRim(x, z);
    pts.push([x, z]);
  }
  return pts;
}

function makeNorthPoly(s, wobble = 0.025) {
  const pts = [];
  const n = 104;
  for (let i = 0; i < n; i++) {
    const theta = (i / n) * TAU;
    const cx = Math.cos(theta), sz = Math.sin(theta);
    const w = 1 + 0.03 * Math.sin(3 * theta + 2.2) + 0.02 * Math.sin(5 * theta + 0.9) + wobble * Math.sin(7 * theta + s * 5);
    let x = NORTH_C[0] + 9.55 * s * cx * w;
    let z = NORTH_C[1] + 3.15 * s * sz * w;
    [x, z] = clampRim(x, z);
    pts.push([x, z]);
  }
  return pts;
}

/** [zmin, zmax] where vertical line x cuts polygon, or null. */
export function polyZExtentAtX(poly, x) {
  let zmin = Infinity, zmax = -Infinity;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, zi] = poly[i];
    const [xj, zj] = poly[j];
    if ((xi - x) * (xj - x) <= 0 && xi !== xj) {
      const t = (x - xi) / (xj - xi);
      if (t >= 0 && t <= 1) {
        const z = zi + (zj - zi) * t;
        if (z < zmin) zmin = z;
        if (z > zmax) zmax = z;
      }
    }
  }
  return zmin === Infinity ? null : [zmin, zmax];
}

/* ------------------------------------------------------------------ */
/*  Terrain system                                                     */
/* ------------------------------------------------------------------ */

export function createTerrain(ctx) {
  const { scene, rng } = ctx;
  const group = new THREE.Group();
  group.name = 'terrain';
  scene.add(group);

  /* ---------------- materials ---------------- */
  const woodSideMat = new THREE.MeshStandardMaterial({
    map: makeWoodTexture({ base: '#3b2517', light: '#5c3c25', dark: '#1c110b', seed: 5 }),
    roughness: 0.55,
    metalness: 0.08,
    envMapIntensity: 0.6,
  });
  woodSideMat.map.repeat.set(3, 1);

  const woodTopTex = makeWoodTexture({ base: '#4a2f1e', light: '#6e4a2d', dark: '#25170e', seed: 9 });
  woodTopTex.repeat.set(1, 1);
  const woodTopMat = new THREE.MeshStandardMaterial({
    map: woodTopTex,
    roughness: 0.42,
    metalness: 0.1,
    envMapIntensity: 0.7,
    color: '#d8c2ac',
  });

  const brassMat = new THREE.MeshStandardMaterial({
    color: '#b98a48',
    roughness: 0.28,
    metalness: 0.9,
    envMapIntensity: 1.3,
  });
  const plaqueMat = new THREE.MeshStandardMaterial({
    map: makePlaqueTexture(),
    roughness: 0.4,
    metalness: 0.55,
    envMapIntensity: 1.0,
  });
  // plaque map is sRGB; canvas is "brass"; keep colour neutral
  plaqueMat.color.set('#ffffff');

  const cliffWarmTex = makeRockTexture({
    base: '#8c7a67', dark: '#5a4b3e', light: '#b49d82', moss: '#5a7a44', seed: 3, mossAmount: 0.5,
  });
  cliffWarmTex.repeat.set(0.5, 0.9);
  const cliffWarmMat = new THREE.MeshStandardMaterial({ map: cliffWarmTex, roughness: 0.92, metalness: 0.0, envMapIntensity: 0.35 });

  const cliffGreenTex = makeRockTexture({
    base: '#6f7562', dark: '#3e4438', light: '#98a082', moss: '#4d7a3d', seed: 8, mossAmount: 0.9,
  });
  cliffGreenTex.repeat.set(0.5, 0.9);
  const cliffGreenMat = new THREE.MeshStandardMaterial({ map: cliffGreenTex, roughness: 0.94, metalness: 0.0, envMapIntensity: 0.3 });

  const cliffCoolTex = makeRockTexture({
    base: '#777b80', dark: '#43474e', light: '#a3a8ad', moss: '#527a50', seed: 12, mossAmount: 0.35,
  });
  cliffCoolTex.repeat.set(0.5, 0.9);
  const cliffCoolMat = new THREE.MeshStandardMaterial({ map: cliffCoolTex, roughness: 0.9, metalness: 0.02, envMapIntensity: 0.35 });

  const paveWarmTex = makePavingTexture({ base: '#a79680', joint: '#5d5142', light: '#c6b59c', seed: 4 });
  paveWarmTex.repeat.set(0.85, 0.85);
  const paveWarmMat = new THREE.MeshStandardMaterial({ map: paveWarmTex, roughness: 0.86, metalness: 0.02, envMapIntensity: 0.3 });

  const paveCoolTex = makePavingTexture({ base: '#9b9b98', joint: '#575a5c', light: '#c4c3bd', seed: 14, tile: 84, tileH: 42 });
  paveCoolTex.repeat.set(0.7, 0.7);
  const paveCoolMat = new THREE.MeshStandardMaterial({ map: paveCoolTex, roughness: 0.82, metalness: 0.03, envMapIntensity: 0.35, color: '#e6e7e9' });

  const gardenTex = makePavingTexture({ base: '#8b8a6f', joint: '#4e5140', light: '#b0ad8e', seed: 18, grass: '#5d8244' });
  gardenTex.repeat.set(0.7, 0.7);
  const gardenMat = new THREE.MeshStandardMaterial({ map: gardenTex, roughness: 0.9, metalness: 0.0, envMapIntensity: 0.3 });

  const grassTex = makeGrassTexture(6);
  grassTex.repeat.set(0.62, 0.62);
  const grassMat = new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.95, metalness: 0.0, envMapIntensity: 0.25 });

  const stepTex = makePavingTexture({ base: '#c6b394', joint: '#7e6c52', light: '#e1d2b6', seed: 22, tile: 96, tileH: 32 });
  stepTex.repeat.set(0.9, 0.9);
  const stepMat = new THREE.MeshStandardMaterial({ map: stepTex, roughness: 0.82, metalness: 0.02, envMapIntensity: 0.35 });
  const railMat = new THREE.MeshStandardMaterial({ color: '#5a4632', roughness: 0.62, metalness: 0.18, envMapIntensity: 0.5 });
  const lanternGlowMat = new THREE.MeshStandardMaterial({
    color: '#ffcf7a', emissive: '#ff9d3c', emissiveIntensity: 0.6, roughness: 0.5, metalness: 0.0,
  });
  ctx.mood?.registerEmissive?.(lanternGlowMat, { day: 0.35, night: 2.4, curve: 1.1 });

  /* ---------------- base plinth ---------------- */
  const baseGroup = new THREE.Group();
  baseGroup.name = 'plinth';
  group.add(baseGroup);

  // outer wall
  const wallGeo = new THREE.CylinderGeometry(WORLD.rimRadius, WORLD.rimRadius + 0.16, 1.72, 160, 1, true);
  const wall = new THREE.Mesh(wallGeo, woodSideMat);
  wall.position.y = -0.44;
  wall.receiveShadow = true;
  wall.castShadow = true;
  baseGroup.add(wall);

  // bottom disc
  const bottom = new THREE.Mesh(new THREE.CircleGeometry(WORLD.rimRadius + 0.16, 128), new THREE.MeshStandardMaterial({ color: '#140d08', roughness: 0.8 }));
  bottom.rotation.x = Math.PI / 2;
  bottom.position.y = -1.3;
  baseGroup.add(bottom);

  // top wooden ring
  const topRingGeo = new THREE.RingGeometry(12.44, WORLD.rimRadius, 160, 1);
  topRingGeo.rotateX(-Math.PI / 2);
  const topRing = new THREE.Mesh(topRingGeo, woodTopMat);
  topRing.position.y = WORLD.rimTopY;
  topRing.receiveShadow = true;
  baseGroup.add(topRing);

  // inner lip wall down to the water
  const lipGeo = new THREE.CylinderGeometry(12.44, 12.44, 0.38, 160, 1, true);
  const lipMat = new THREE.MeshStandardMaterial({ color: '#2a1b11', roughness: 0.85, side: THREE.BackSide });
  const lip = new THREE.Mesh(lipGeo, lipMat);
  lip.position.y = 0.23;
  baseGroup.add(lip);

  // brass rim rings
  const torusTop = new THREE.Mesh(new THREE.TorusGeometry(WORLD.rimRadius - 0.015, 0.036, 10, 160), brassMat);
  torusTop.rotation.x = Math.PI / 2;
  torusTop.position.y = WORLD.rimTopY + 0.005;
  baseGroup.add(torusTop);
  const torusBottom = new THREE.Mesh(new THREE.TorusGeometry(WORLD.rimRadius + 0.155, 0.04, 10, 160), brassMat);
  torusBottom.rotation.x = Math.PI / 2;
  torusBottom.position.y = -1.29;
  baseGroup.add(torusBottom);

  // compass inlay ring
  const compassTex = makeCompassTexture();
  const compassGeo = new THREE.RingGeometry(12.52, WORLD.rimRadius - 0.03, 160, 1);
  compassGeo.rotateX(-Math.PI / 2);
  const compassMat = new THREE.MeshBasicMaterial({
    map: compassTex, transparent: true, depthWrite: false, opacity: 0.95,
  });
  const compass = new THREE.Mesh(compassGeo, compassMat);
  compass.position.y = WORLD.rimTopY + 0.004;
  compass.renderOrder = 2;
  baseGroup.add(compass);
  ctx.compassMat = compassMat;

  // plaque mounted on the front of the plinth (visible from the hero camera)
  const plaqueGeo = new THREE.PlaneGeometry(5.0, 0.98);
  const plaque = new THREE.Mesh(plaqueGeo, plaqueMat);
  const plaqueAngle = Math.atan2(0.16, 1.72);
  plaque.position.set(0, -0.42, 13.252);
  plaque.rotation.x = -plaqueAngle;
  baseGroup.add(plaque);
  // tiny brass frame around plaque
  const frameMat = new THREE.MeshStandardMaterial({ color: '#b98a48', roughness: 0.3, metalness: 0.9 });
  const frameTop = new THREE.Mesh(new THREE.BoxGeometry(5.14, 0.055, 0.05), frameMat);
  frameTop.position.set(0, -0.42 + 0.52, 13.262);
  frameTop.rotation.x = -plaqueAngle;
  baseGroup.add(frameTop);
  const frameBottom = frameTop.clone();
  frameBottom.position.y = -0.42 - 0.52;
  baseGroup.add(frameBottom);

  /* ---------------- land layers ---------------- */
  const penPolys = PEN_SCALES.map((s, i) => makePenPoly(s, i === 0 ? 0 : 0.018));
  const southPolys = SOUTH_RADII.map(([rx, rz], i) => makeSouthPoly(rx, rz, i === 0 ? 0.0 : 0.02));
  const northPolys = NORTH_SCALES.map((s, i) => makeNorthPoly(s, i === 0 ? 0 : 0.02));

  const penLayers = PEN_TOPS.map((top, i) => ({ poly: penPolys[i], top, bottom: -0.28, region: 'pen', level: i }));
  const southLayers = SOUTH_TOPS.map((top, i) => ({ poly: southPolys[i], top, bottom: -0.28, region: 'south', level: i }));
  const northLayers = NORTH_TOPS.map((top, i) => ({ poly: northPolys[i], top, bottom: -0.28, region: 'north', level: i }));

  function addExtrudedLayer(layer, topMat, sideMat) {
    const shape = new THREE.Shape(layer.poly.map(([x, z]) => new THREE.Vector2(x, -z)));
    const depth = layer.top - layer.bottom;
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth, bevelEnabled: false, curveSegments: 1, steps: 1,
    });
    geo.rotateX(-Math.PI / 2);
    geo.translate(0, layer.bottom, 0);
    const mesh = new THREE.Mesh(geo, [topMat, sideMat]);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
    return mesh;
  }

  penLayers.forEach((l) => addExtrudedLayer(l, iTopPen(l.level), cliffWarmMat));
  southLayers.forEach((l) => addExtrudedLayer(l, l.level === 0 ? gardenMat : grassMat, cliffGreenMat));
  northLayers.forEach((l) => addExtrudedLayer(l, l.level === 0 ? paveCoolMat : paveWarmMat, cliffCoolMat));

  function iTopPen(level) {
    // low shore terraces are paved; upper ones a mix of paving + planted patches added later
    return level <= 4 ? paveWarmMat : paveWarmMat;
  }

  /* ---------------- queries ---------------- */
  const allLayers = [...penLayers, ...southLayers, ...northLayers];

  function infoAt(x, z) {
    for (let i = allLayers.length - 1; i >= 0; i--) {
      const l = allLayers[i];
      if (pointInPoly(x, z, l.poly)) {
        return { inside: true, region: l.region, layer: l.level, y: l.top, top: l.top };
      }
    }
    return { inside: false, region: null, layer: -1, y: WORLD.waterY, top: WORLD.waterY };
  }

  function heightAt(x, z) {
    return infoAt(x, z).y;
  }

  /** true if a small footprint around (x,z) sits flat on the same terrace */
  function flatAt(x, z, margin = 0.14) {
    const c = infoAt(x, z);
    if (!c.inside) return null;
    for (const [dx, dz] of [[margin, 0], [-margin, 0], [0, margin], [0, -margin], [margin * 0.7, margin * 0.7], [-margin * 0.7, margin * 0.7], [margin * 0.7, -margin * 0.7], [-margin * 0.7, -margin * 0.7]]) {
      const o = infoAt(x + dx, z + dz);
      if (!o.inside || o.region !== c.region || o.layer !== c.layer) return null;
    }
    return c;
  }

  const regionPolys = {
    pen: penLayers.map((l) => l.poly),
    south: southLayers.map((l) => l.poly),
    north: northLayers.map((l) => l.poly),
  };
  const regionTops = {
    pen: PEN_TOPS,
    south: SOUTH_TOPS,
    north: NORTH_TOPS,
  };

  /* ---------------- stairs & railings ---------------- */
  const stepGeoms = [];
  const railGeoms = [];
  const glowBalls = [];
  const stairGlowPositions = [];

  function addLanternPost(x, y, z, scale = 1) {
    railGeoms.push(cyl(0.035, 0.05, 0.34 * scale, 6, x, y + 0.17 * scale, z));
    railGeoms.push(box(0.16 * scale, 0.03, 0.16 * scale, x, y + 0.35 * scale, z));
    glowBalls.push(sphere(0.062 * scale, 8, 6, x, y + 0.43 * scale, z));
    stairGlowPositions.push({ x, y: y + 0.43 * scale, z });
  }

  /**
   * Builds a staircase flight of solid steps from start to end (rising), with sloped railings.
   * Returns nothing; fills merged geometry lists.
   */
  function addFlight(x, zStart, yStart, zEnd, yEnd, width, { rail = true, baseBelow = 0.42, lanternAtEnd = false } = {}) {
    const dy = yEnd - yStart;
    const dz = zEnd - zStart;
    const steps = Math.max(2, Math.round(Math.abs(dy) / 0.062));
    const rise = dy / steps;
    const run = dz / steps;
    const bottom = Math.min(yStart, yEnd) - baseBelow;
    for (let i = 0; i < steps; i++) {
      const topY = yStart + rise * (i + 1);
      const zc = zStart + run * (i + 0.5);
      const h = topY - bottom;
      stepGeoms.push(box(width, h, Math.abs(run) + 0.006, x, bottom + h / 2, zc));
    }
    if (rail) {
      const rw = 0.055;
      const railH = 0.2;
      for (const sx of [x - width / 2 - 0.035, x + width / 2 + 0.035]) {
        railGeoms.push(beamGeo([sx, yStart + railH, zStart], [sx, yEnd + railH, zEnd], rw, 0.05));
        // intermediate posts
        const posts = Math.max(1, Math.round(Math.abs(dz) / 0.24));
        for (let p = 0; p <= posts; p++) {
          const t = p / posts;
          const py = lerp(yStart, yEnd, t);
          const pz = lerp(zStart, zEnd, t);
          railGeoms.push(box(0.05, railH, 0.05, sx, py + railH / 2, pz));
        }
      }
      if (lanternAtEnd) {
        addLanternPost(x - width / 2 - 0.035, yEnd, zEnd);
        addLanternPost(x + width / 2 + 0.035, yEnd, zEnd);
      }
    }
  }

  /* ---- peninsula grand stairway to Liberation Monument ---- */
  const PEN_STAIR_X = -0.78;
  const PEN_STAIR_W = 0.6;
  const penStair = { x: PEN_STAIR_X, width: PEN_STAIR_W, flights: [], path: [], top: PEN_TOPS[6] };
  {
    const bounds = penLayers.map((l) => polyZExtentAtX(l.poly, PEN_STAIR_X)[1]); // zmax (front)
    penStair.path.push([PEN_STAIR_X, PEN_TOPS[0], bounds[0] - 0.14]);
    for (let i = 0; i < penLayers.length - 1; i++) {
      const zEnd = bounds[i + 1];
      const zStart = bounds[i] - 0.045;
      const y0 = PEN_TOPS[i], y1 = PEN_TOPS[i + 1];
      addFlight(PEN_STAIR_X, zStart, y0, zEnd, y1, PEN_STAIR_W, { lanternAtEnd: true });
      penStair.flights.push({ zStart, zEnd, y0, y1 });
      penStair.path.push([PEN_STAIR_X, y0, zStart]);
      penStair.path.push([PEN_STAIR_X, y1, zEnd]);
    }
    // top terrace landing toward plaza
    penStair.path.push([-1.35, PEN_TOPS[6], 0.12]);
    // plaza disc
    const plaza = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.84, 0.12, 40), stepMat);
    plaza.position.set(-1.35, PEN_TOPS[6] + 0.03, 0.05);
    plaza.receiveShadow = true;
    plaza.castShadow = false;
    group.add(plaza);
    // decorative ring inlay on the plaza
    const ringTex = makeCanvas(256, 256);
    const rg = ringTex.ctx.createRadialGradient(128, 128, 40, 128, 128, 124);
    rg.addColorStop(0, 'rgba(0,0,0,0)');
    rg.addColorStop(0.62, 'rgba(60,40,20,0.0)');
    rg.addColorStop(0.72, 'rgba(70,48,25,0.5)');
    rg.addColorStop(0.8, 'rgba(225,205,165,0.35)');
    rg.addColorStop(0.86, 'rgba(70,48,25,0.5)');
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    ringTex.ctx.fillStyle = rg;
    ringTex.ctx.fillRect(0, 0, 256, 256);
    const ringMesh = new THREE.Mesh(
      new THREE.CircleGeometry(0.72, 40),
      new THREE.MeshBasicMaterial({ map: makeTexture(ringTex.canvas), transparent: true, depthWrite: false })
    );
    ringMesh.rotation.x = -Math.PI / 2;
    ringMesh.position.set(-1.35, PEN_TOPS[6] + 0.093, 0.05);
    ringMesh.renderOrder = 1;
    group.add(ringMesh);
  }

  /* ---- Liziba side stairway (west cliff) ---- */
  const LIZ_STAIR_X = -5.72;
  const lizStair = { x: LIZ_STAIR_X, width: 0.42, flights: [], path: [], top: PEN_TOPS[3] };
  {
    const bounds = penLayers.slice(0, 4).map((l) => polyZExtentAtX(l.poly, LIZ_STAIR_X)[1]);
    lizStair.path.push([LIZ_STAIR_X, PEN_TOPS[0], bounds[0] - 0.13]);
    for (let i = 0; i < 3; i++) {
      const zEnd = bounds[i + 1];
      const zStart = bounds[i] - 0.04;
      addFlight(LIZ_STAIR_X, zStart, PEN_TOPS[i], zEnd, PEN_TOPS[i + 1], 0.42, { lanternAtEnd: i === 2 });
      lizStair.flights.push({ zStart, zEnd, y0: PEN_TOPS[i], y1: PEN_TOPS[i + 1] });
      lizStair.path.push([LIZ_STAIR_X, PEN_TOPS[i], zStart]);
      lizStair.path.push([LIZ_STAIR_X, PEN_TOPS[i + 1], zEnd]);
    }
    lizStair.path.push([-4.6, PEN_TOPS[3], 0.6]);
  }

  /* ---- Nanshan hill stairway (south bank) ---- */
  const SOUTH_STAIR_X = 6.62;
  const southStair = { x: SOUTH_STAIR_X, width: 0.46, flights: [], path: [], top: SOUTH_TOPS[3] };
  {
    const bounds = southLayers.map((l) => polyZExtentAtX(l.poly, SOUTH_STAIR_X)[0]); // zmin (front)
    southStair.path.push([SOUTH_STAIR_X, SOUTH_TOPS[0], bounds[0] + 0.16]);
    for (let i = 0; i < southLayers.length - 1; i++) {
      const zStart = bounds[i] + 0.05;
      const zEnd = bounds[i + 1];
      const y0 = SOUTH_TOPS[i], y1 = SOUTH_TOPS[i + 1];
      addFlight(SOUTH_STAIR_X, zStart, y0, zEnd, y1, 0.46, { lanternAtEnd: i === 2 });
      southStair.flights.push({ zStart, zEnd, y0, y1 });
      southStair.path.push([SOUTH_STAIR_X, y0, zStart]);
      southStair.path.push([SOUTH_STAIR_X, y1, zEnd]);
    }
    southStair.path.push([7.1, SOUTH_TOPS[3], 8.72]);
    southStair.path.push([7.48, SOUTH_TOPS[3], 8.86]);
  }

  /* ---- merge stair geometry ---- */
  if (stepGeoms.length) {
    const steps = new THREE.Mesh(mergeAll(stepGeoms), stepMat);
    steps.castShadow = true;
    steps.receiveShadow = true;
    group.add(steps);
  }
  if (railGeoms.length) {
    const rails = new THREE.Mesh(mergeAll(railGeoms), railMat);
    rails.castShadow = true;
    group.add(rails);
  }
  if (glowBalls.length) {
    const balls = new THREE.Mesh(mergeAll(glowBalls), lanternGlowMat);
    group.add(balls);
  }
  for (const p of stairGlowPositions) {
    ctx.glows.push({ x: p.x, y: p.y, z: p.z, color: [1.0, 0.62, 0.28], size: 0.85, phase: rng() * 10, mode: 'lamp' });
  }

  /* ---------------- promenades ---------------- */
  const promGeoms = [];
  // peninsula south shore walk below Hongya west side-ish (in front of stairs)
  // north bank promenade runs along its shore terrace
  const northPromMin = -7.0, northPromMax = 4.4;
  // find average front boundary of north layer0 near the shore; north layer 0 front z ≈ -6.1
  {
    // sample front boundary across x range at layer 0 and layer 1 to create a gentle ribbon
    const segs = 26;
    for (let i = 0; i < segs; i++) {
      const x = lerp(northPromMin, northPromMax, (i + 0.5) / segs);
      const ext0 = polyZExtentAtX(northLayers[0].poly, x);
      const ext1 = polyZExtentAtX(northLayers[1].poly, x);
      if (!ext0 || !ext1) continue;
      // layer 0 flat strip is between ext1[1] (front of raised layer1) and ext0[1] (shore)
      const zFront = ext0[1];
      const zBack = ext1[1];
      const zMid = (zFront + zBack) / 2;
      const depth = Math.max(0.35, Math.abs(zBack - zFront));
      // small dark stone kerb along water
      promGeoms.push(box(0.96, 0.07, 0.1, x, NORTH_TOPS[0] + 0.035, zFront - 0.06));
    }
    // continuous promenade paving ribbon laid over layer 0
    const promTexMat = stepMat;
    const pts = [];
    for (let i = 0; i <= segs; i++) {
      const x = lerp(northPromMin, northPromMax, i / segs);
      const ext0 = polyZExtentAtX(northLayers[0].poly, x);
      const ext1 = polyZExtentAtX(northLayers[1].poly, x);
      if (!ext0 || !ext1) continue;
      pts.push({ x, zFront: ext0[1], zBack: ext1[1] });
    }
    // build slabs between consecutive samples
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b.x - a.x;
      const zcA = (a.zFront + a.zBack) / 2;
      const zcB = (b.zFront + b.zBack) / 2;
      const zlenA = Math.abs(a.zBack - a.zFront);
      const zlenB = Math.abs(b.zBack - b.zFront);
      const len = Math.hypot(dx, zcB - zcA);
      const g = new THREE.PlaneGeometry(len + 0.03, (zlenA + zlenB) / 2 * 0.94);
      g.rotateX(-Math.PI / 2);
      g.rotateY(-Math.atan2(zcB - zcA, dx));
      g.translate((a.x + b.x) / 2, NORTH_TOPS[0] + 0.045, (zcA + zcB) / 2);
      promGeoms.push(g);
    }
  }
  if (promGeoms.length) {
    const prom = new THREE.Mesh(mergeAll(promGeoms), stepMat);
    prom.receiveShadow = true;
    prom.castShadow = false;
    group.add(prom);
  }

  // thin stone balustrade + lamps along north promenade kerb
  const northRailGeoms = [];
  {
    const segs = 20;
    for (let i = 0; i <= segs; i++) {
      const x = lerp(northPromMin + 0.2, northPromMax - 0.2, i / segs);
      const ext0 = polyZExtentAtX(northLayers[0].poly, x);
      if (!ext0) continue;
      const z = ext0[1] - 0.1;
      northRailGeoms.push(box(0.05, 0.28, 0.05, x, NORTH_TOPS[0] + 0.14, z));
    }
    const northRails = new THREE.Mesh(mergeAll(northRailGeoms), railMat);
    northRails.castShadow = true;
    group.add(northRails);
  }

  const terrain = {
    group,
    layers: { pen: penLayers, south: southLayers, north: northLayers },
    polys: regionPolys,
    tops: regionTops,
    infoAt,
    heightAt,
    flatAt,
    polyZExtentAtX,
    stairs: { pen: penStair, liziba: lizStair, south: southStair },
    materials: {
      woodSideMat, woodTopMat, brassMat, plaqueMat,
      cliffWarmMat, cliffGreenMat, cliffCoolMat,
      paveWarmMat, paveCoolMat, gardenMat, grassMat, stepMat, railMat, lanternGlowMat,
    },
  };
  ctx.terrain = terrain;
  return terrain;
}
