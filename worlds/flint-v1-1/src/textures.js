import * as THREE from 'three';

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}
function toTexture(c) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}
function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// Warm wooden table top with plank grooves
export function makeTableTexture() {
  const c = canvas(512, 512);
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#8a5a2b'); g.addColorStop(1, '#6d4420');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = 'rgba(40,22,8,0.55)';
  ctx.lineWidth = 3;
  for (let i = 0; i <= 16; i++) { const y = (i * 512) / 16; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y); ctx.stroke(); }
  // knots
  let s = 7;
  for (let i = 0; i < 26; i++) {
    s = (s * 16807) % 2147483647;
    const x = (s % 512), y = ((s / 2147483647) * 512) | 0;
    ctx.fillStyle = 'rgba(30,16,4,0.18)';
    for (let k = 0; k < 5; k++) {
      ctx.beginPath();
      ctx.ellipse(x + ((k % 3) - 1) * 14, y + ((k / 3) | 0) * 14 - 14, 8 + k * 3, 5 + k * 2, k * 1.3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  return toTexture(c);
}

// Stone tiles (paths, platforms)
export function makeStoneTexture() {
  const c = canvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#8b9199'; ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = `rgba(${120 + (Math.random() * 100) | 0},${120 + (Math.random() * 100) | 0},${130 + (Math.random() * 100) | 0},${Math.random() * 0.35})`;
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
  }
  ctx.strokeStyle = 'rgba(40,44,50,0.5)'; ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) { ctx.beginPath(); ctx.moveTo((i * 64) + 0.5, 0); ctx.lineTo((i * 64) + 0.5, 256); ctx.stroke(); }
  return toTexture(c);
}

// Red roof tiles with gold ridge
export function makeRoofTexture() {
  const c = canvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#a83226'; ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 700; i++) {
    ctx.fillStyle = `rgba(${Math.random() > 0.5 ? 150 : 190},0,0,0.15)`;
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 3, 3);
  }
  ctx.strokeStyle = 'rgba(120,60,0,0.6)'; ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(0, (i * 42) + 10); ctx.lineTo(256, (i * 42) + 10); ctx.stroke(); }
  return toTexture(c);
}

// Light wooden floor (pavilion interiors)
export function makeFloorTexture() {
  const c = canvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#e6d3a8'; ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = 'rgba(120,90,50,0.5)'; ctx.lineWidth = 2;
  for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.moveTo(0, (i * 32) + 2); ctx.lineTo(256, (i * 32) + 2); ctx.stroke(); }
  for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.moveTo(2, (i * 32)); ctx.lineTo(2, (i * 32) + 32); ctx.stroke(); }
  return toTexture(c);
}

// Sail pattern for boats
export function makeSailTexture() {
  const c = canvas(128, 128);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#c0392b'; ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = '#f5f0e1';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(128, 0); ctx.lineTo(64, 64); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8c468';
  ctx.beginPath(); ctx.arc(64, 96, 14, 0, Math.PI * 2); ctx.fill();
  return toTexture(c);
}

// Paper lantern pattern (for lantern bodies)
export function makeLanternTexture() {
  const c = canvas(64, 64);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#d64541'; ctx.fillRect(0, 0, 64, 64);
  ctx.strokeStyle = '#f2d47c'; ctx.lineWidth = 3;
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(0, (i * 16) + 4); ctx.lineTo(64, (i * 16) + 4); ctx.stroke(); }
  ctx.fillStyle = '#f2d47c';
  for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(Math.random() * 64, Math.random() * 64, 2, 0, Math.PI * 2); ctx.fill(); }
  return toTexture(c);
}

export const tableTexture = makeTableTexture();
export const stoneTexture = makeStoneTexture();
export const roofTexture = makeRoofTexture();
export const floorTexture = makeFloorTexture();
export const sailTexture = makeSailTexture();
export const lanternPaperTexture = makeLanternTexture();

export function emissiveMaterial(color, intensity) {
  return new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: intensity, roughness: 0.4, metalness: 0.1 });
}
