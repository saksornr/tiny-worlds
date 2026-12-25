import * as THREE from 'three';
import { fbm2, hash2 } from './noise.js';
import { drawNanbeige } from './seal.js';

function canvas(size = 512) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  return [c, c.getContext('2d')];
}

function toTexture(c, repeatX = 1, repeatY = 1, srgb = true) {
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 8;
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function fillNoise(ctx, size, painter) {
  const img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const [r, g, b, a = 255] = painter(x, y, size);
      img.data[i] = r;
      img.data[i + 1] = g;
      img.data[i + 2] = b;
      img.data[i + 3] = a;
    }
  }
  ctx.putImageData(img, 0, 0);
}

export function createTextures() {
  const [woodC, wood] = canvas(512);
  fillNoise(wood, 512, (x, y) => {
    const n = fbm2(x * 0.035, y * 0.012, 5);
    const grain = Math.sin((x + n * 28) * 0.18) * 0.5 + 0.5;
    const ring = fbm2(x * 0.01, y * 0.08, 3);
    const r = 92 + grain * 48 + ring * 18;
    const g = 52 + grain * 28 + ring * 10;
    const b = 28 + grain * 12;
    return [r, g, b];
  });

  const [darkWoodC, darkWood] = canvas(512);
  fillNoise(darkWood, 512, (x, y) => {
    const n = fbm2(x * 0.04, y * 0.015, 4);
    const grain = Math.sin((x + n * 22) * 0.22) * 0.5 + 0.5;
    return [48 + grain * 28, 28 + grain * 16, 16 + grain * 8];
  });

  const [stoneC, stone] = canvas(512);
  fillNoise(stone, 512, (x, y) => {
    const n = fbm2(x * 0.03, y * 0.03, 5);
    const crack = Math.abs(fbm2(x * 0.08, y * 0.08, 3) - 0.5);
    const v = 118 + n * 46 - (crack < 0.04 ? 28 : 0);
    return [v, v - 4, v - 10];
  });

  const [mossStoneC, mossStone] = canvas(512);
  fillNoise(mossStone, 512, (x, y) => {
    const n = fbm2(x * 0.028, y * 0.028, 5);
    const moss = fbm2(x * 0.05 + 8, y * 0.05, 4);
    const v = 108 + n * 40;
    if (moss > 0.58) {
      return [62 + n * 20, 92 + n * 30, 48 + n * 12];
    }
    return [v, v - 6, v - 12];
  });

  const [plasterC, plaster] = canvas(512);
  fillNoise(plaster, 512, (x, y) => {
    const n = fbm2(x * 0.04, y * 0.04, 4);
    const stain = fbm2(x * 0.01, y * 0.012, 3);
    return [232 + n * 12, 224 + n * 10 - stain * 8, 204 + n * 8 - stain * 10];
  });

  const [roofC, roof] = canvas(512);
  fillNoise(roof, 512, (x, y, size) => {
    const rowH = 18;
    const colW = 14;
    const row = Math.floor(y / rowH);
    const offset = (row % 2) * (colW * 0.5);
    const localX = (x + offset) % colW;
    const localY = y % rowH;
    const ridge = localX < 1.4 || localY < 1.6;
    const n = fbm2(x * 0.05, y * 0.05, 3);
    const moss = fbm2(x * 0.02, y * 0.02 + 3, 3);
    let r = 46 + n * 18;
    let g = 62 + n * 20;
    let b = 58 + n * 16;
    if (ridge) {
      r += 28;
      g += 30;
      b += 26;
    }
    if (localY > rowH - 3) {
      r *= 0.72;
      g *= 0.72;
      b *= 0.72;
    }
    if (moss > 0.66) {
      r = r * 0.7 + 40;
      g = g * 0.7 + 70;
      b = b * 0.7 + 36;
    }
    return [r, g, b];
  });

  const [goldRoofC, goldRoof] = canvas(512);
  fillNoise(goldRoof, 512, (x, y) => {
    const rowH = 16;
    const colW = 13;
    const row = Math.floor(y / rowH);
    const offset = (row % 2) * (colW * 0.5);
    const localX = (x + offset) % colW;
    const localY = y % rowH;
    const ridge = localX < 1.3 || localY < 1.4;
    const n = hash2(x * 0.2, y * 0.2);
    let r = 168 + n * 30;
    let g = 122 + n * 22;
    let b = 48 + n * 12;
    if (ridge) {
      r += 36;
      g += 28;
      b += 16;
    }
    return [r, g, b];
  });

  const [grassC, grass] = canvas(512);
  fillNoise(grass, 512, (x, y) => {
    const n = fbm2(x * 0.04, y * 0.04, 5);
    const blade = fbm2(x * 0.2, y * 0.08, 3);
    return [78 + n * 28 + blade * 12, 128 + n * 36 + blade * 18, 58 + n * 16];
  });

  const [dirtC, dirt] = canvas(512);
  fillNoise(dirt, 512, (x, y) => {
    const n = fbm2(x * 0.05, y * 0.05, 4);
    return [112 + n * 30, 86 + n * 22, 54 + n * 14];
  });

  const [latticeC, lattice] = canvas(256);
  lattice.fillStyle = '#2a1810';
  lattice.fillRect(0, 0, 256, 256);
  lattice.strokeStyle = '#c9a15b';
  lattice.lineWidth = 3;
  for (let i = 0; i <= 8; i++) {
    const p = 16 + i * 28;
    lattice.beginPath();
    lattice.moveTo(p, 12);
    lattice.lineTo(p, 244);
    lattice.stroke();
    lattice.beginPath();
    lattice.moveTo(12, p);
    lattice.lineTo(244, p);
    lattice.stroke();
  }
  lattice.strokeStyle = '#8c2d24';
  lattice.lineWidth = 10;
  lattice.strokeRect(8, 8, 240, 240);
  lattice.fillStyle = 'rgba(255, 214, 140, 0.18)';
  lattice.fillRect(18, 18, 220, 220);

  const [lanternC, lantern] = canvas(256);
  const grd = lantern.createLinearGradient(0, 0, 0, 256);
  grd.addColorStop(0, '#f0b35a');
  grd.addColorStop(0.5, '#e24b32');
  grd.addColorStop(1, '#b4332a');
  lantern.fillStyle = grd;
  lantern.fillRect(0, 0, 256, 256);
  lantern.strokeStyle = 'rgba(255, 220, 140, 0.55)';
  lantern.lineWidth = 4;
  for (let i = 1; i < 6; i++) {
    lantern.beginPath();
    lantern.moveTo(0, i * 42);
    lantern.lineTo(256, i * 42);
    lantern.stroke();
  }
  lantern.fillStyle = '#f6d48a';
  lantern.font = 'bold 92px serif';
  lantern.textAlign = 'center';
  lantern.fillText('福', 128, 158);

  const [silkC, silk] = canvas(256);
  fillNoise(silk, 256, (x, y) => {
    const n = fbm2(x * 0.08, y * 0.03, 3);
    return [168 + n * 20, 36 + n * 10, 32 + n * 8];
  });

  const [waterNrmC, waterNrm] = canvas(256);
  fillNoise(waterNrm, 256, (x, y) => {
    const n1 = fbm2(x * 0.06, y * 0.06, 4);
    const n2 = fbm2(x * 0.06 + 20, y * 0.06, 4);
    return [n1 * 255, n2 * 255, 255];
  });

  const [petalC, petal] = canvas(64);
  petal.clearRect(0, 0, 64, 64);
  petal.fillStyle = '#f4b6c2';
  petal.beginPath();
  petal.ellipse(32, 34, 14, 22, 0.4, 0, Math.PI * 2);
  petal.fill();
  petal.fillStyle = '#f8d0d6';
  petal.beginPath();
  petal.ellipse(30, 30, 7, 12, 0.4, 0, Math.PI * 2);
  petal.fill();

  const [cloudC, cloud] = canvas(256);
  cloud.clearRect(0, 0, 256, 256);
  for (let i = 0; i < 18; i++) {
    const x = 40 + hash2(i, 2) * 176;
    const y = 70 + hash2(i, 5) * 90;
    const r = 28 + hash2(i, 9) * 36;
    const g = cloud.createRadialGradient(x, y, 4, x, y, r);
    g.addColorStop(0, 'rgba(255,255,255,0.55)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    cloud.fillStyle = g;
    cloud.beginPath();
    cloud.arc(x, y, r, 0, Math.PI * 2);
    cloud.fill();
  }

  const [plaqueC, plaque] = canvas(512);
  plaque.fillStyle = '#3a2416';
  plaque.fillRect(0, 0, 512, 512);
  plaque.strokeStyle = '#c9a15b';
  plaque.lineWidth = 18;
  plaque.strokeRect(18, 18, 476, 476);
  plaque.fillStyle = '#f0d9a0';
  plaque.textAlign = 'center';
  plaque.font = '600 78px "Noto Serif SC", serif';
  plaque.fillText('南北阁', 256, 210);
  plaque.font = '32px "Noto Serif SC", serif';
  plaque.fillText('Miniature Chinese World', 256, 310);

  return {
    wood: toTexture(woodC, 2, 2),
    darkWood: toTexture(darkWoodC, 2, 2),
    stone: toTexture(stoneC, 3, 3),
    mossStone: toTexture(mossStoneC, 2, 2),
    plaster: toTexture(plasterC, 2, 2),
    roof: toTexture(roofC, 4, 3),
    goldRoof: toTexture(goldRoofC, 3, 2),
    grass: toTexture(grassC, 10, 10),
    dirt: toTexture(dirtC, 6, 6),
    lattice: toTexture(latticeC, 1, 1),
    lantern: toTexture(lanternC, 1, 1),
    silk: toTexture(silkC, 1, 1),
    waterNormal: toTexture(waterNrmC, 4, 4, false),
    petal: toTexture(petalC, 1, 1),
    cloud: toTexture(cloudC, 1, 1),
    plaque: toTexture(plaqueC, 1, 1)
  };
}
