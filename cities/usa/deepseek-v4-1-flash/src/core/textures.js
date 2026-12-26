import * as THREE from 'three';
import { makeCanvas, canvasTexture, Rng } from './utils.js';

/** Warm grey-brown French Quarter cobblestones, tiled. */
export function cobbleTexture() {
  const S = 512;
  const { canvas, ctx } = makeCanvas(S, S);
  const rng = new Rng(4201);
  ctx.fillStyle = '#4b443d';
  ctx.fillRect(0, 0, S, S);
  const rows = 16;
  const rowH = S / rows;
  for (let r = 0; r < rows; r++) {
    const y = r * rowH;
    let x = r % 2 === 0 ? 0 : -rowH * 0.6;
    while (x < S) {
      const w = rowH * rng.range(1.05, 1.55);
      const h = rowH - 2.4;
      const base = 104 + rng.range(-22, 24);
      const warm = rng.range(0.72, 0.9);
      const cr = Math.round(base * 0.98), cg = Math.round(base * warm), cb = Math.round(base * warm * 0.82);
      const rad = 5;
      // wrap horizontally for seamless tiling
      for (const ox of [0, -S, S]) {
        const px = x + ox + 1.2;
        if (px > S + 2 || px + w < -2) continue;
        ctx.beginPath();
        ctx.roundRect(px, y + 1.2, w - 2.4, h, rad);
        const g = ctx.createLinearGradient(px, y, px, y + h);
        g.addColorStop(0, `rgb(${cr + 14},${cg + 12},${cb + 10})`);
        g.addColorStop(0.55, `rgb(${cr},${cg},${cb})`);
        g.addColorStop(1, `rgb(${cr - 16},${cg - 14},${cb - 12})`);
        ctx.fillStyle = g;
        ctx.fill();
        // subtle top highlight
        ctx.strokeStyle = `rgba(255,235,210,${rng.range(0.05, 0.12)})`;
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.roundRect(px + 1.5, y + 2.4, w - 5.4, h - 4.4, rad - 1); ctx.stroke();
      }
      x += w;
    }
  }
  // speckle / wear
  for (let i = 0; i < 5000; i++) {
    const g = rng.range(20, 220) | 0;
    ctx.fillStyle = `rgba(${g},${g - 6},${g - 12},${rng.range(0.025, 0.075)})`;
    ctx.fillRect(rng.range(0, S), rng.range(0, S), rng.range(1, 3), rng.range(1, 3));
  }
  return canvasTexture(canvas, { repeat: [1, 1] });
}

/** Flagstone promenade along the river. */
export function flagstoneTexture() {
  const S = 512;
  const { canvas, ctx } = makeCanvas(S, S);
  const rng = new Rng(933);
  ctx.fillStyle = '#5b554d';
  ctx.fillRect(0, 0, S, S);
  const cells = 4;
  const cs = S / cells;
  for (let i = 0; i < cells; i++) for (let j = 0; j < cells; j++) {
    const pad = 3;
    const base = 142 + rng.range(-16, 16);
    ctx.beginPath();
    ctx.roundRect(i * cs + pad, j * cs + pad, cs - pad * 2, cs - pad * 2, 7);
    const g = ctx.createLinearGradient(i * cs, j * cs, i * cs + cs, j * cs + cs);
    g.addColorStop(0, `rgb(${base + 12},${base + 4},${base - 10})`);
    g.addColorStop(1, `rgb(${base - 12},${base - 15},${base - 22})`);
    ctx.fillStyle = g; ctx.fill();
    ctx.strokeStyle = 'rgba(40,34,30,0.25)'; ctx.lineWidth = 2; ctx.stroke();
  }
  for (let i = 0; i < 2600; i++) {
    const g = rng.range(30, 230) | 0;
    ctx.fillStyle = `rgba(${g},${g - 8},${g - 16},${rng.range(0.02, 0.06)})`;
    ctx.fillRect(rng.range(0, S), rng.range(0, S), rng.range(1, 4), rng.range(1, 3));
  }
  return canvasTexture(canvas, { repeat: [1, 1] });
}

/** Painterly mottled lawn for parks & courtyards. */
export function grassTexture() {
  const S = 512;
  const { canvas, ctx } = makeCanvas(S, S);
  const rng = new Rng(1718);
  ctx.fillStyle = '#4d7a3f';
  ctx.fillRect(0, 0, S, S);
  for (let i = 0; i < 240; i++) {
    const x = rng.range(0, S), y = rng.range(0, S), r = rng.range(18, 70);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const light = rng.chance(0.5);
    g.addColorStop(0, light ? `rgba(122,166,82,${rng.range(0.12, 0.3)})` : `rgba(38,76,46,${rng.range(0.14, 0.32)})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  for (let i = 0; i < 4200; i++) {
    const x = rng.range(0, S), y = rng.range(0, S);
    ctx.strokeStyle = rng.chance(0.5) ? `rgba(150,184,96,${rng.range(0.1, 0.28)})` : `rgba(34,70,42,${rng.range(0.12, 0.3)})`;
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + rng.range(-2, 2), y - rng.range(3, 7)); ctx.stroke();
  }
  return canvasTexture(canvas, { repeat: [1, 1] });
}

/** Gravel / shell paths for the square. */
export function gravelTexture() {
  const S = 256;
  const { canvas, ctx } = makeCanvas(S, S);
  const rng = new Rng(52);
  ctx.fillStyle = '#c9b48f';
  ctx.fillRect(0, 0, S, S);
  for (let i = 0; i < 3600; i++) {
    const g = rng.range(110, 235) | 0;
    ctx.fillStyle = `rgba(${g},${g - 14},${g - 36},${rng.range(0.15, 0.5)})`;
    ctx.beginPath();
    ctx.arc(rng.range(0, S), rng.range(0, S), rng.range(0.6, 2.2), 0, 6.3);
    ctx.fill();
  }
  return canvasTexture(canvas, { repeat: [1, 1] });
}

/** Walnut tabletop with concentric grain rings and a satin sheen. */
export function tableTexture() {
  const S = 1024;
  const { canvas, ctx } = makeCanvas(S, S);
  const rng = new Rng(88);
  const cx = S / 2, cy = S / 2;
  const g = ctx.createRadialGradient(cx, cy, 80, cx, cy, S * 0.52);
  g.addColorStop(0, '#8a5a35');
  g.addColorStop(0.5, '#6b4226');
  g.addColorStop(1, '#3c2315');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  // grain rings
  for (let i = 0; i < 130; i++) {
    const r0 = 26 + i * 3.6 + rng.range(-1.2, 1.2);
    ctx.beginPath();
    for (let a = 0; a <= 6.3; a += 0.08) {
      const wob = Math.sin(a * 3 + i * 0.7) * 2.2 + Math.sin(a * 7 + i) * 1.1;
      const r = r0 + wob;
      const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 0.98;
      if (a === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = rng.chance(0.5) ? `rgba(190,132,80,${rng.range(0.1, 0.26)})` : `rgba(40,22,12,${rng.range(0.12, 0.32)})`;
    ctx.lineWidth = rng.range(0.8, 2.2);
    ctx.stroke();
  }
  // radial rays
  for (let i = 0; i < 90; i++) {
    const a = rng.range(0, 6.3);
    const r1 = rng.range(60, 260), r2 = r1 + rng.range(60, 240);
    ctx.strokeStyle = `rgba(210,150,92,${rng.range(0.03, 0.1)})`;
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2); ctx.stroke();
  }
  return canvasTexture(canvas, { repeat: [1, 1] });
}

/** Soft caustic-ish noise for underwater shadow, used by riverbed. */
export function siltTexture() {
  const S = 256;
  const { canvas, ctx } = makeCanvas(S, S);
  const rng = new Rng(9);
  ctx.fillStyle = '#2a2f36';
  ctx.fillRect(0, 0, S, S);
  for (let i = 0; i < 300; i++) {
    const x = rng.range(0, S), y = rng.range(0, S), r = rng.range(8, 40);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${rng.range(40, 90) | 0},${rng.range(50, 80) | 0},${rng.range(50, 70) | 0},0.25)`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  return canvasTexture(canvas, { repeat: [1, 1] });
}

/** Create a mesh of merged horizontal planes with world-scaled UVs. */
export function uvScalePlane(w, d, tex, uvPerWorld = 1, rx = 0, ry = 0) {
  const geo = new THREE.PlaneGeometry(w, d);
  const uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, (uv.getX(i) * w) / uvPerWorld, (uv.getY(i) * d) / uvPerWorld);
  }
  geo.rotateX(-Math.PI / 2);
  if (rx) geo.rotateX(rx);
  if (ry) geo.rotateY(ry);
  return geo;
}
