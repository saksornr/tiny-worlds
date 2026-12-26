import * as THREE from 'three';

function canvas(size = 256) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  return { c, ctx: c.getContext('2d') };
}

function toTexture(c, repeatX = 1, repeatY = 1) {
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

function noise(ctx, size, alpha = 18) {
  const img = ctx.getImageData(0, 0, size, size);
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (Math.random() - 0.5) * alpha;
    img.data[i] = Math.max(0, Math.min(255, img.data[i] + n));
    img.data[i + 1] = Math.max(0, Math.min(255, img.data[i + 1] + n));
    img.data[i + 2] = Math.max(0, Math.min(255, img.data[i + 2] + n));
  }
  ctx.putImageData(img, 0, 0);
}

export function makeBrickTexture() {
  const size = 256;
  const { c, ctx } = canvas(size);
  ctx.fillStyle = '#5a2c24';
  ctx.fillRect(0, 0, size, size);
  const bh = 18;
  const bw = 36;
  for (let y = 0, row = 0; y < size; y += bh, row++) {
    const offset = row % 2 === 0 ? 0 : bw / 2;
    for (let x = -bw; x < size + bw; x += bw) {
      const r = 118 + Math.random() * 42;
      const g = 52 + Math.random() * 22;
      const b = 38 + Math.random() * 16;
      ctx.fillStyle = `rgb(${r | 0},${g | 0},${b | 0})`;
      ctx.fillRect(x + offset + 1.2, y + 1.2, bw - 2.4, bh - 2.4);
    }
  }
  noise(ctx, size, 16);
  return toTexture(c, 2, 2);
}

export function makePlasterTexture(base = '#d9cbb0') {
  const size = 256;
  const { c, ctx } = canvas(size);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);
  noise(ctx, size, 22);
  ctx.globalAlpha = 0.08;
  for (let i = 0; i < 40; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? '#fff8ea' : '#b7a48a';
    ctx.beginPath();
    ctx.ellipse(Math.random() * size, Math.random() * size, 18, 8, Math.random(), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  return toTexture(c, 1.5, 1.5);
}

export function makeCobbleTexture() {
  const size = 256;
  const { c, ctx } = canvas(size);
  ctx.fillStyle = '#8a8174';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 220; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const w = 10 + Math.random() * 16;
    const h = 8 + Math.random() * 12;
    const shade = 118 + Math.random() * 48;
    ctx.fillStyle = `rgb(${shade + 10},${shade + 2},${shade - 8})`;
    ctx.beginPath();
    ctx.ellipse(x, y, w / 2, h / 2, Math.random() * 0.6, 0, Math.PI * 2);
    ctx.fill();
  }
  noise(ctx, size, 14);
  return toTexture(c, 10, 10);
}

export function makeBrickWalkTexture() {
  const size = 256;
  const { c, ctx } = canvas(size);
  ctx.fillStyle = '#7a4334';
  ctx.fillRect(0, 0, size, size);
  const s = 16;
  for (let y = 0; y < size; y += s) {
    for (let x = 0; x < size; x += s) {
      const r = 132 + Math.random() * 30;
      ctx.fillStyle = `rgb(${r | 0},${(70 + Math.random() * 18) | 0},${(52 + Math.random() * 12) | 0})`;
      ctx.fillRect(x + 1, y + 1, s - 2, s - 2);
    }
  }
  noise(ctx, size, 12);
  return toTexture(c, 8, 8);
}

export function makeGrassTexture() {
  const size = 256;
  const { c, ctx } = canvas(size);
  ctx.fillStyle = '#4f7d3c';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 1800; i++) {
    const g = 110 + Math.random() * 70;
    ctx.strokeStyle = `rgba(${50 + Math.random() * 30},${g},${40 + Math.random() * 20},0.55)`;
    ctx.beginPath();
    const x = Math.random() * size;
    const y = Math.random() * size;
    ctx.moveTo(x, y);
    ctx.lineTo(x + (Math.random() - 0.5) * 4, y - 4 - Math.random() * 5);
    ctx.stroke();
  }
  return toTexture(c, 6, 6);
}

export function makeWoodTexture() {
  const size = 512;
  const { c, ctx } = canvas(size);
  ctx.fillStyle = '#6a4328';
  ctx.fillRect(0, 0, size, size);
  for (let y = 0; y < size; y++) {
    const wave = Math.sin(y * 0.08) * 8 + Math.sin(y * 0.021) * 18;
    const shade = 90 + Math.sin(y * 0.15) * 12 + (y % 17);
    ctx.strokeStyle = `rgb(${shade + 30},${shade - 8},${shade - 28})`;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(size * 0.3, y + wave * 0.2, size * 0.7, y - wave * 0.15, size, y);
    ctx.stroke();
  }
  noise(ctx, size, 10);
  return toTexture(c, 2, 2);
}

export function makeRoofTexture() {
  const size = 256;
  const { c, ctx } = canvas(size);
  ctx.fillStyle = '#4a3a34';
  ctx.fillRect(0, 0, size, size);
  const h = 14;
  const w = 22;
  for (let y = 0, row = 0; y < size; y += h, row++) {
    const offset = row % 2 ? w / 2 : 0;
    for (let x = -w; x < size; x += w) {
      const s = 62 + Math.random() * 28;
      ctx.fillStyle = `rgb(${s + 18},${s},${s - 6})`;
      ctx.fillRect(x + offset + 1, y + 1, w - 2, h - 2);
    }
  }
  noise(ctx, size, 12);
  return toTexture(c, 2, 2);
}

export function makeWaterNormalish() {
  const size = 256;
  const { c, ctx } = canvas(size);
  ctx.fillStyle = '#2d4a40';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 80; i++) {
    ctx.strokeStyle = `rgba(180,210,190,${0.04 + Math.random() * 0.08})`;
    ctx.beginPath();
    ctx.ellipse(Math.random() * size, Math.random() * size, 20 + Math.random() * 40, 4, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  return toTexture(c, 4, 2);
}
