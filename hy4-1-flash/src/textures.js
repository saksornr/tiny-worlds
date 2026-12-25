import * as THREE from 'three';
import { makeCanvas, canvasTexture, mulberry32 } from './utils.js';

export function roofTileTexture(colorA = '#2e5c5a', colorB = '#1e4243', rib = '#79a098') {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = colorB;
  ctx.fillRect(0, 0, 256, 256);
  const rnd = mulberry32(17);
  // Semicircular glazed tile rows
  const cols = 16, rows = 12;
  const cw = 256 / cols, ch = 256 / rows;
  for (let r = 0; r < rows; r++) {
    for (let i = 0; i < cols; i++) {
      const x = i * cw, y = r * ch;
      const g = ctx.createLinearGradient(x, y, x + cw, y);
      g.addColorStop(0, colorB);
      g.addColorStop(0.35, colorA);
      g.addColorStop(0.62, rib);
      g.addColorStop(0.85, colorA);
      g.addColorStop(1, colorB);
      ctx.fillStyle = g;
      ctx.fillRect(x, y, cw, ch - 1);
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.fillRect(x, y + ch - 3, cw, 3);
    }
  }
  for (let i = 0; i < 1600; i++) {
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.045)';
    ctx.fillRect(rnd() * 256, rnd() * 256, 1, 1);
  }
  return canvasTexture(c, { repeat: [1, 1] });
}

export function woodTexture(base = '#5b3625', grain = '#3c2218') {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 256, 256);
  const rnd = mulberry32(43);
  for (let i = 0; i < 120; i++) {
    const y = rnd() * 256;
    ctx.strokeStyle = rnd() > 0.4 ? grain : '#7d4e35';
    ctx.globalAlpha = 0.12 + rnd() * 0.22;
    ctx.lineWidth = 0.6 + rnd() * 2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(85, y + (rnd() - 0.5) * 8, 170, y + (rnd() - 0.5) * 8, 256, y + (rnd() - 0.5) * 5);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  return canvasTexture(c);
}

export function stoneTexture(base = '#c9c3b4', speck = '#8e897d') {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 256, 256);
  const rnd = mulberry32(7);
  for (let i = 0; i < 3200; i++) {
    const v = rnd();
    ctx.fillStyle = v > 0.55 ? 'rgba(255,255,248,0.12)' : (v > 0.2 ? 'rgba(70,68,60,0.11)' : speck + '55');
    const s = 0.7 + rnd() * 2.4;
    ctx.fillRect(rnd() * 256, rnd() * 256, s, s);
  }
  for (let i = 0; i < 12; i++) {
    ctx.strokeStyle = 'rgba(80,78,70,0.08)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(rnd() * 256, rnd() * 256);
    ctx.lineTo(rnd() * 256, rnd() * 256);
    ctx.stroke();
  }
  return canvasTexture(c);
}

export function groundTexture() {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 512, 512);
  const rnd = mulberry32(1234);
  for (let i = 0; i < 14000; i++) {
    const x = rnd() * 512, y = rnd() * 512;
    const v = rnd();
    ctx.fillStyle = v > 0.55 ? 'rgba(255,255,240,0.10)' : 'rgba(55,68,48,0.10)';
    ctx.fillRect(x, y, 1 + rnd() * 2.2, 1 + rnd() * 2.2);
  }
  return canvasTexture(c, { repeat: [5, 4] });
}

export function lanternTexture() {
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 128);
  g.addColorStop(0, '#a92b22');
  g.addColorStop(0.3, '#df4a2d');
  g.addColorStop(0.6, '#e85a34');
  g.addColorStop(1, '#9a251d');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i <= 12; i++) {
    ctx.fillStyle = i % 2 ? 'rgba(255,205,120,0.12)' : 'rgba(90,10,8,0.18)';
    ctx.fillRect(i * (128 / 12), 0, 2.2, 128);
  }
  ctx.fillStyle = 'rgba(255,215,130,0.75)';
  ctx.fillRect(0, 6, 128, 3);
  ctx.fillRect(0, 119, 128, 3);
  // Subtle gold medallion
  ctx.strokeStyle = 'rgba(255,220,140,0.65)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(64, 64, 22, 0, Math.PI * 2); ctx.stroke();
  return canvasTexture(c);
}

export function plaqueTexture(label = 'NANBEIGE', cn = '南北阁') {
  const c = makeCanvas(512, 160);
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 160);
  g.addColorStop(0, '#3b1e17');
  g.addColorStop(0.5, '#26130f');
  g.addColorStop(1, '#3b1e17');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 160);
  ctx.strokeStyle = '#d8b46a';
  ctx.lineWidth = 6;
  ctx.strokeRect(10, 10, 492, 140);
  ctx.lineWidth = 2;
  ctx.strokeRect(20, 20, 472, 120);
  ctx.fillStyle = '#e9c67f';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 62px Georgia, serif';
  ctx.fillText(label, 256, 82);
  return canvasTexture(c);
}

export function nameplateTexture() {
  const c = makeCanvas(1024, 192);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#2a1812';
  ctx.fillRect(0, 0, 1024, 192);
  ctx.strokeStyle = '#c39a56';
  ctx.lineWidth = 5;
  ctx.strokeRect(12, 12, 1000, 168);
  ctx.fillStyle = '#d9b46d';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'italic 54px Georgia, serif';
  ctx.fillText('N A N B E I G E   ·   T H E   M I N I A T U R E   C H I N E S E   W O R L D', 512, 96);
  return canvasTexture(c);
}

export function silkTexture() {
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 128, 128);
  const rnd = mulberry32(55);
  for (let i = 0; i < 60; i++) {
    ctx.strokeStyle = 'rgba(0,0,0,0.045)';
    ctx.lineWidth = 0.8;
    const x = rnd() * 128;
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + (rnd() - 0.5) * 4, 128); ctx.stroke();
  }
  return canvasTexture(c);
}
