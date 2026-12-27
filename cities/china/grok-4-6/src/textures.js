import * as THREE from 'three';
import { paintVerticalBanner, paintPlaque } from './glyphs.js';

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')];
}

function noise2(x, y) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

function fbm(x, y) {
  let v = 0;
  let a = 0.5;
  let f = 1;
  for (let i = 0; i < 5; i++) {
    v += a * noise2(x * f, y * f);
    a *= 0.5;
    f *= 2.03;
  }
  return v;
}

export function woodTexture() {
  const [c, ctx] = canvas(256, 256);
  const img = ctx.createImageData(256, 256);
  for (let y = 0; y < 256; y++) {
    for (let x = 0; x < 256; x++) {
      const n = fbm(x * 0.035, y * 0.09);
      const ring = 0.5 + 0.5 * Math.sin(x * 0.12 + n * 10.0);
      const r = 92 + ring * 48 + n * 20;
      const g = 52 + ring * 28 + n * 10;
      const b = 28 + ring * 12;
      const i = (y * 256 + x) * 4;
      img.data[i] = r;
      img.data[i + 1] = g;
      img.data[i + 2] = b;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

export function stoneTexture() {
  const [c, ctx] = canvas(256, 256);
  const img = ctx.createImageData(256, 256);
  for (let y = 0; y < 256; y++) {
    for (let x = 0; x < 256; x++) {
      const n = fbm(x * 0.07, y * 0.07);
      const crack = Math.pow(noise2(x * 0.2, y * 0.2), 8);
      const v = 90 + n * 50 - crack * 40;
      const i = (y * 256 + x) * 4;
      img.data[i] = v;
      img.data[i + 1] = v - 4;
      img.data[i + 2] = v - 10;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

export function cobbleTexture() {
  const [c, ctx] = canvas(256, 256);
  ctx.fillStyle = '#6a655c';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const ox = (y % 2) * 8;
      const n = noise2(x, y);
      const s = 14 + n * 3;
      ctx.fillStyle = `rgb(${110 + n * 40},${104 + n * 30},${92 + n * 20})`;
      roundRect(ctx, x * 16 + ox + 1, y * 16 + 1, s, 12, 3);
      ctx.fill();
    }
  }
  return c;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
}

export function roofTexture() {
  const [c, ctx] = canvas(128, 128);
  ctx.fillStyle = '#2a2d34';
  ctx.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 10; x++) {
      const ox = (y % 2) * 6;
      ctx.fillStyle = y % 5 === 0 ? '#3a4238' : '#32363e';
      ctx.beginPath();
      ctx.ellipse(x * 14 + ox + 4, y * 8 + 4, 7, 3.4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#1c1e24';
      ctx.lineWidth = 0.6;
      ctx.stroke();
    }
  }
  return c;
}

export function glowSprite(inner = '#fff2c8', outer = 'rgba(255,140,40,0)') {
  const [c, ctx] = canvas(128, 128);
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  g.addColorStop(0, inner);
  g.addColorStop(0.25, 'rgba(255,170,70,0.7)');
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return c;
}

function texFromCanvas(c, repeatX = 1, repeatY = 1) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeatX, repeatY);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  t.needsUpdate = true;
  return t;
}

export function createMaterials() {
  const woodMap = texFromCanvas(woodTexture(), 2, 2);
  const stoneMap = texFromCanvas(stoneTexture(), 3, 3);
  const cobbleMap = texFromCanvas(cobbleTexture(), 8, 4);
  const roofMap = texFromCanvas(roofTexture(), 4, 3);
  const glowMap = texFromCanvas(glowSprite());
  glowMap.wrapS = glowMap.wrapT = THREE.ClampToEdgeWrapping;

  const mats = {
    wood: new THREE.MeshStandardMaterial({ map: woodMap, roughness: 0.72, metalness: 0.04 }),
    woodDark: new THREE.MeshStandardMaterial({ color: 0x3a2416, map: woodMap, roughness: 0.78 }),
    lacquer: new THREE.MeshStandardMaterial({ color: 0x8a2420, roughness: 0.35, metalness: 0.08 }),
    vermillion: new THREE.MeshStandardMaterial({ color: 0xa32a24, roughness: 0.42 }),
    plaster: new THREE.MeshStandardMaterial({ color: 0xe6d5bc, roughness: 0.86 }),
    stone: new THREE.MeshStandardMaterial({ map: stoneMap, roughness: 0.9, color: 0xc4c0b6 }),
    cobble: new THREE.MeshStandardMaterial({ map: cobbleMap, roughness: 0.92 }),
    roof: new THREE.MeshStandardMaterial({ map: roofMap, roughness: 0.7, color: 0x9aa0aa }),
    gold: new THREE.MeshStandardMaterial({ color: 0xd4a054, roughness: 0.35, metalness: 0.55 }),
    moss: new THREE.MeshStandardMaterial({ color: 0x4a5a38, roughness: 0.95 }),
    sand: new THREE.MeshStandardMaterial({ color: 0x8a7a60, roughness: 0.95 }),
    leaf: new THREE.MeshStandardMaterial({ color: 0x3d5a32, roughness: 0.85 }),
    willow: new THREE.MeshStandardMaterial({ color: 0x6a8a44, roughness: 0.8 }),
    peach: new THREE.MeshStandardMaterial({ color: 0xf0a3b8, roughness: 0.7, emissive: 0x4a2030, emissiveIntensity: 0.15 }),
    lantern: new THREE.MeshStandardMaterial({
      color: 0xc41e30,
      emissive: 0xff6a2a,
      emissiveIntensity: 0.85,
      roughness: 0.4,
    }),
    glow: new THREE.MeshStandardMaterial({
      color: 0xffc070,
      emissive: 0xff9a40,
      emissiveIntensity: 1.2,
      roughness: 0.3,
    }),
    paper: new THREE.MeshStandardMaterial({
      color: 0xffd9a0,
      emissive: 0xffb060,
      emissiveIntensity: 0.7,
      roughness: 0.6,
    }),
    waterFoam: new THREE.MeshStandardMaterial({ color: 0xd0ddd4, roughness: 1 }),
    black: new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.8 }),
    silver: new THREE.MeshStandardMaterial({ color: 0xc9d0d8, roughness: 0.3, metalness: 0.7 }),
    indigo: new THREE.MeshStandardMaterial({ color: 0x1b2744, roughness: 0.75 }),
    tray: new THREE.MeshStandardMaterial({
      color: 0x5a3a24,
      map: woodMap,
      roughness: 0.55,
      metalness: 0.05,
    }),
    celadon: new THREE.MeshStandardMaterial({
      color: 0x7f9a86,
      roughness: 0.28,
      metalness: 0.12,
    }),
    brass: new THREE.MeshStandardMaterial({ color: 0xb08a3a, roughness: 0.4, metalness: 0.65 }),
  };

  const glowSpriteMat = new THREE.SpriteMaterial({
    map: glowMap,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    opacity: 0.85,
  });

  return { mats, glowSpriteMat, maps: { woodMap, stoneMap, cobbleMap, roofMap, glowMap } };
}

export function bannerTexture(chars, bg) {
  const c = paintVerticalBanner(chars, { bg });
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.needsUpdate = true;
  return t;
}

export function englishNameTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#3a2416';
  ctx.fillRect(0, 0, 1024, 256);
  ctx.strokeStyle = '#d4a054';
  ctx.lineWidth = 10;
  ctx.strokeRect(18, 18, 988, 220);
  ctx.strokeStyle = 'rgba(212,160,84,0.35)';
  ctx.lineWidth = 3;
  ctx.strokeRect(32, 32, 960, 192);
  ctx.fillStyle = '#f3e6c8';
  ctx.textAlign = 'center';
  ctx.font = '700 78px Palatino, Georgia, serif';
  ctx.fillText('FENGHUANG', 512, 118);
  ctx.font = '28px Palatino, Georgia, serif';
  ctx.fillStyle = '#d4a054';
  ctx.fillText('Phoenix Ancient Town  ·  Tuojiang River  ·  Hunan', 512, 175);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.needsUpdate = true;
  return t;
}

export function plaqueTexture(chars) {
  const c = paintPlaque(chars);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.needsUpdate = true;
  return t;
}
