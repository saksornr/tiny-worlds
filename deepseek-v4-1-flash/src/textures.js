import * as THREE from 'three';
import { mulberry32 } from './utils.js';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function finish(canvas, { repeatX = 1, repeatY = 1, srgb = true, anisotropy = 8, wrap = true } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  if (wrap) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
  }
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
  return tex;
}

function hexToRgb(hex) {
  const c = new THREE.Color(hex);
  return [Math.round(c.r * 255), Math.round(c.g * 255), Math.round(c.b * 255)];
}
function rgba([r, g, b], a = 1) {
  return `rgba(${r},${g},${b},${a})`;
}
function mixRgb(a, b, t) {
  return [Math.round(a[0] + (b[0] - a[0]) * t), Math.round(a[1] + (b[1] - a[1]) * t), Math.round(a[2] + (b[2] - a[2]) * t)];
}

/** Subtle neutral detail map multiplied with terrain vertex colours */
export function makeTerrainDetail() {
  const size = 256;
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  const rnd = mulberry32(781);
  const img = ctx.createImageData(size, size);
  // tileable multi-octave-ish speckle
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const u = (x / size) * Math.PI * 2;
      const v = (y / size) * Math.PI * 2;
      let n =
        0.5 +
        0.18 * Math.sin(u * 3 + Math.sin(v * 2) * 1.4) +
        0.12 * Math.sin(v * 5 + Math.cos(u * 4) * 1.2) +
        0.08 * Math.sin((u + v) * 9) +
        0.06 * Math.sin(u * 13 - v * 11);
      n = Math.max(0.3, Math.min(0.98, n));
      const g = Math.round(225 * n + 28);
      img.data[i] = g;
      img.data[i + 1] = g;
      img.data[i + 2] = g;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  // fine grass strokes / pebbles
  for (let i = 0; i < 1300; i++) {
    const x = rnd() * size;
    const y = rnd() * size;
    const light = rnd() > 0.5;
    ctx.strokeStyle = light ? 'rgba(255,255,255,0.16)' : 'rgba(20,30,20,0.18)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rnd() - 0.5) * 4, y - 1 - rnd() * 4);
    ctx.stroke();
  }
  return finish(c, { anisotropy: 4 });
}

/** Glazed roof tile texture. Tiles seamlessly in both directions. */
export function makeRoofTexture({ base = '#1c5b57', dark = '#0b2d31', light = '#3c9485', accent = '#e3b45f', seed = 1 } = {}) {
  const W = 256;
  const H = 256;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  const rnd = mulberry32(seed);
  const b = hexToRgb(base);
  const d = hexToRgb(dark);
  const l = hexToRgb(light);
  const cols = 12;
  const rows = 8;
  const cw = W / cols;
  const rh = H / rows;
  ctx.fillStyle = rgba(d);
  ctx.fillRect(0, 0, W, H);
  for (let col = 0; col < cols; col++) {
    const x = col * cw;
    // barrel tile shading
    const g = ctx.createLinearGradient(x, 0, x + cw, 0);
    g.addColorStop(0, rgba(mixRgb(d, b, 0.25)));
    g.addColorStop(0.28, rgba(l));
    g.addColorStop(0.55, rgba(b));
    g.addColorStop(0.86, rgba(mixRgb(b, d, 0.6)));
    g.addColorStop(1, rgba(d));
    ctx.fillStyle = g;
    ctx.fillRect(x + 0.5, 0, cw - 1, H);
    // shingle rows
    for (let row = -1; row <= rows; row++) {
      const y = row * rh;
      ctx.strokeStyle = rgba(d, 0.82);
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(x + cw / 2, y + rh * 0.32, cw * 0.48, 0.12 * Math.PI, 0.88 * Math.PI);
      ctx.stroke();
      ctx.strokeStyle = rgba(l, 0.35);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(x + cw / 2, y + rh * 0.32 - 2, cw * 0.43, 0.16 * Math.PI, 0.84 * Math.PI);
      ctx.stroke();
      // little highlight on tile crown
      ctx.fillStyle = rgba(accent, 0.1 + rnd() * 0.1);
      ctx.beginPath();
      ctx.ellipse(x + cw * 0.32, y + rh * 0.52, cw * 0.12, rh * 0.22, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    // dark gap between barrels
    ctx.fillStyle = rgba(d, 0.9);
    ctx.fillRect(x - 1, 0, 2, H);
  }
  // weathering
  for (let i = 0; i < 500; i++) {
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(255,255,255,0.045)' : 'rgba(0,0,0,0.07)';
    ctx.fillRect(rnd() * W, rnd() * H, 1 + rnd() * 2, 1 + rnd() * 2);
  }
  return finish(c, { anisotropy: 8 });
}

/** Stone block paving, tileable */
export function makeStoneTexture({ base = '#b7ad98', line = '#756d60', seed = 3, moss = true } = {}) {
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const rnd = mulberry32(seed);
  const b = hexToRgb(base);
  const ln = hexToRgb(line);
  ctx.fillStyle = rgba(ln);
  ctx.fillRect(0, 0, S, S);
  const rows = 8;
  const rh = S / rows;
  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * 36 + (rnd() * 10 - 5);
    const y = r * rh;
    let x = offset - 80;
    while (x < S + 80) {
      const w = 48 + rnd() * 28;
      const tint = 0.82 + rnd() * 0.3;
      const col = b.map((v) => Math.min(255, Math.round(v * tint)));
      ctx.fillStyle = rgba(col);
      const x0 = x + 2.5;
      const w0 = w - 5;
      roundRect(ctx, x0, y + 2.2, w0, rh - 4.4, 4);
      ctx.fill();
      // bevel highlight
      ctx.strokeStyle = 'rgba(255,255,255,0.16)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x0 + 4, y + 4);
      ctx.lineTo(x0 + w0 - 4, y + 4);
      ctx.stroke();
      // speckles
      for (let k = 0; k < 9; k++) {
        ctx.fillStyle = rnd() > 0.5 ? 'rgba(255,255,255,0.10)' : 'rgba(20,16,10,0.10)';
        ctx.fillRect(x0 + rnd() * w0, y + 3 + rnd() * (rh - 6), 1 + rnd() * 2.5, 1 + rnd() * 2);
      }
      x += w;
    }
  }
  if (moss) {
    for (let i = 0; i < 28; i++) {
      const x = rnd() * S;
      const y = rnd() * S;
      const g = ctx.createRadialGradient(x, y, 0, x, y, 8 + rnd() * 14);
      g.addColorStop(0, 'rgba(78,104,62,0.24)');
      g.addColorStop(1, 'rgba(78,104,62,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - 25, y - 25, 50, 50);
    }
  }
  return finish(c, { anisotropy: 8 });
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** Wooden planks */
export function makeWoodTexture({ base = '#6e4327', dark = '#3d2313', seed = 5, planks = 6 } = {}) {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  const rnd = mulberry32(seed);
  const b = hexToRgb(base);
  const d = hexToRgb(dark);
  ctx.fillStyle = rgba(b);
  ctx.fillRect(0, 0, 256, 256);
  const pw = 256 / planks;
  for (let i = 0; i < planks; i++) {
    const x = i * pw;
    const tint = 0.84 + rnd() * 0.28;
    ctx.fillStyle = rgba(b.map((v) => Math.min(255, v * tint)));
    ctx.fillRect(x + 1, 0, pw - 2, 256);
    for (let k = 0; k < 14; k++) {
      const gx = x + 3 + rnd() * (pw - 6);
      ctx.strokeStyle = rnd() > 0.4 ? rgba(d, 0.22) : 'rgba(255,230,190,0.1)';
      ctx.lineWidth = 0.8 + rnd();
      ctx.beginPath();
      ctx.moveTo(gx, rnd() * 256);
      ctx.bezierCurveTo(gx + (rnd() - 0.5) * 5, 80 + rnd() * 80, gx + (rnd() - 0.5) * 5, 160 + rnd() * 80, gx + (rnd() - 0.5) * 3, 256);
      ctx.stroke();
    }
    ctx.fillStyle = rgba(d, 0.85);
    ctx.fillRect(x - 1, 0, 2, 256);
  }
  // knots
  for (let i = 0; i < 4; i++) {
    const x = rnd() * 256;
    const y = rnd() * 256;
    ctx.strokeStyle = rgba(d, 0.45);
    ctx.lineWidth = 1.5;
    for (let r = 2; r < 8; r += 2) {
      ctx.beginPath();
      ctx.ellipse(x, y, r * 1.7, r, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  return finish(c, { anisotropy: 8 });
}

/** Warm glazed lattice window texture (also used as emissive map) */
export function makeWindowTexture(mode = 'lattice') {
  const W = 256;
  const H = 320;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  // warm paper glow
  const g = ctx.createRadialGradient(W / 2, H * 0.52, 10, W / 2, H * 0.5, H * 0.72);
  if (mode === 'door') {
    g.addColorStop(0, '#ffd58a');
    g.addColorStop(0.45, '#e59a44');
    g.addColorStop(1, '#7b3f1e');
  } else {
    g.addColorStop(0, '#fff0c0');
    g.addColorStop(0.5, '#f4bd65');
    g.addColorStop(1, '#b36c30');
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // paper fibres
  const rnd = mulberry32(mode === 'door' ? 21 : 23);
  for (let i = 0; i < 180; i++) {
    ctx.strokeStyle = rnd() > 0.5 ? 'rgba(255,255,255,0.10)' : 'rgba(70,30,10,0.08)';
    ctx.beginPath();
    const x = rnd() * W;
    const y = rnd() * H;
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rnd() - 0.5) * 18, y + (rnd() - 0.5) * 18);
    ctx.stroke();
  }

  const wood = '#4b1d13';
  const woodHi = '#7c3822';
  ctx.lineCap = 'square';
  if (mode === 'door') {
    // dark doorway with warm interior and double doors folded open
    ctx.fillStyle = '#1a0e0a';
    ctx.fillRect(W * 0.08, H * 0.04, W * 0.84, H * 0.94);
    const dg = ctx.createLinearGradient(0, H * 0.04, 0, H);
    dg.addColorStop(0, '#ffcf7c');
    dg.addColorStop(0.45, '#e99742');
    dg.addColorStop(1, '#6e3518');
    ctx.fillStyle = dg;
    ctx.fillRect(W * 0.2, H * 0.1, W * 0.6, H * 0.86);
    // interior suggestion: screen / table silhouette
    ctx.fillStyle = 'rgba(48,22,10,0.55)';
    ctx.fillRect(W * 0.2, H * 0.62, W * 0.6, H * 0.08);
    ctx.beginPath();
    ctx.ellipse(W * 0.5, H * 0.86, W * 0.18, H * 0.06, 0, 0, Math.PI * 2);
    ctx.fill();
    // open door leaves
    ctx.fillStyle = wood;
    ctx.fillRect(W * 0.08, H * 0.04, W * 0.13, H * 0.94);
    ctx.fillRect(W * 0.79, H * 0.04, W * 0.13, H * 0.94);
    ctx.strokeStyle = woodHi;
    ctx.lineWidth = 4;
    ctx.strokeRect(W * 0.105, H * 0.1, W * 0.085, H * 0.8);
    ctx.strokeRect(W * 0.81, H * 0.1, W * 0.085, H * 0.8);
    // border
    ctx.strokeStyle = wood;
    ctx.lineWidth = 22;
    ctx.strokeRect(11, 11, W - 22, H - 22);
    ctx.strokeStyle = '#a05a28';
    ctx.lineWidth = 3;
    ctx.strokeRect(25, 25, W - 50, H - 50);
    // threshold
    ctx.fillStyle = '#3a1b12';
    ctx.fillRect(0, H - 14, W, 14);
    return finish(c, { wrap: false, anisotropy: 8 });
  }

  // lattice border & grid
  ctx.strokeStyle = wood;
  ctx.lineWidth = 22;
  ctx.strokeRect(11, 11, W - 22, H - 22);
  ctx.strokeStyle = woodHi;
  ctx.lineWidth = 4;
  ctx.strokeRect(23, 23, W - 46, H - 46);

  // inner field bounds
  const x0 = 28, y0 = 28, x1 = W - 28, y1 = H - 28;
  const iw = x1 - x0, ih = y1 - y0;
  ctx.strokeStyle = wood;
  // vertical bars
  const cols = 4;
  for (let i = 1; i < cols; i++) {
    ctx.lineWidth = i === 2 ? 8 : 5;
    ctx.beginPath();
    ctx.moveTo(x0 + (iw * i) / cols, y0);
    ctx.lineTo(x0 + (iw * i) / cols, y1);
    ctx.stroke();
  }
  // horizontal bars
  const rows = 6;
  for (let j = 1; j < rows; j++) {
    ctx.lineWidth = j === 3 ? 8 : 5;
    ctx.beginPath();
    ctx.moveTo(x0, y0 + (ih * j) / rows);
    ctx.lineTo(x1, y0 + (ih * j) / rows);
    ctx.stroke();
  }
  // ice-crack / geometric diagonals inside alternate cells
  ctx.lineWidth = 4;
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      if ((i + j) % 2 === 0) {
        const cx = x0 + (iw * (i + 0.5)) / cols;
        const cy = y0 + (ih * (j + 0.5)) / rows;
        const rw = iw / cols / 2;
        const rh = ih / rows / 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rh);
        ctx.lineTo(cx + rw, cy);
        ctx.lineTo(cx, cy + rh);
        ctx.lineTo(cx - rw, cy);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = 'rgba(80,32,18,0.16)';
        ctx.fill();
      }
    }
  }
  // tiny brass studs at major intersections
  ctx.fillStyle = '#f2c56c';
  for (let i = 0; i <= cols; i++) {
    for (let j = 0; j <= rows; j++) {
      if (i === 0 || i === cols || j === 0 || j === rows || (i === 2 && j === 3)) {
        ctx.beginPath();
        ctx.arc(x0 + (iw * i) / cols, y0 + (ih * j) / rows, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  return finish(c, { wrap: false, anisotropy: 8 });
}

/** Soft, luminous plaster texture for walls (subtle mottling) */
export function makePlasterTexture() {
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  const rnd = mulberry32(97);
  ctx.fillStyle = '#f1eadb';
  ctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 320; i++) {
    const x = rnd() * 128;
    const y = rnd() * 128;
    const r = 4 + rnd() * 14;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const c = rnd() > 0.5 ? '255,255,250' : '160,145,120';
    g.addColorStop(0, `rgba(${c},0.08)`);
    g.addColorStop(1, `rgba(${c},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  return finish(c, { anisotropy: 4 });
}

/** Woven reed / bamboo mat texture for boat canopies */
export function makeWeaveTexture({ base = '#c69a5a', dark = '#7a5526', light = '#e8c88c' } = {}) {
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  const b = hexToRgb(base);
  const d = hexToRgb(dark);
  const l = hexToRgb(light);
  ctx.fillStyle = rgba(b);
  ctx.fillRect(0, 0, 128, 128);
  const n = 8;
  const s = 128 / n;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const x = i * s;
      const y = j * s;
      const horiz = (i + j) % 2 === 0;
      const g = horiz ? ctx.createLinearGradient(0, y, 0, y + s) : ctx.createLinearGradient(x, 0, x + s, 0);
      g.addColorStop(0, rgba(d, 0.5));
      g.addColorStop(0.25, rgba(l, 0.55));
      g.addColorStop(0.6, rgba(b, 0.1));
      g.addColorStop(1, rgba(d, 0.55));
      ctx.fillStyle = g;
      ctx.fillRect(x, y, s, s);
      ctx.strokeStyle = rgba(d, 0.55);
      ctx.lineWidth = 1;
      ctx.strokeRect(x, y, s, s);
    }
  }
  return finish(c, { anisotropy: 4 });
}

/** Chinese calligraphy plaque with gilded border */
export function makePlaqueTexture(text, { bg = '#101a26', bg2 = '#1e3044', fg = '#f6d489', vertical = false, width = 512, height = 192 } = {}) {
  const c = makeCanvas(width, height);
  const ctx = c.getContext('2d');
  const w = width, h = height;
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, bg2);
  g.addColorStop(0.5, bg);
  g.addColorStop(1, '#0a0f18');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  // inner subtle lacquer sheen
  const sheen = ctx.createLinearGradient(0, 0, 0, h);
  sheen.addColorStop(0, 'rgba(255,255,255,0.12)');
  sheen.addColorStop(0.4, 'rgba(255,255,255,0)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, w, h);
  // gold borders
  ctx.strokeStyle = '#d7a64a';
  ctx.lineWidth = Math.max(4, Math.round(h * 0.035));
  ctx.strokeRect(ctx.lineWidth, ctx.lineWidth, w - ctx.lineWidth * 2, h - ctx.lineWidth * 2);
  ctx.strokeStyle = 'rgba(255,225,160,0.7)';
  ctx.lineWidth = 2;
  ctx.strokeRect(h * 0.07, h * 0.07, w - h * 0.14, h - h * 0.14);
  // corner fret ornaments
  const m = h * 0.075;
  ctx.strokeStyle = '#e8bd68';
  ctx.lineWidth = Math.max(2, h * 0.015);
  const corners = [
    [m, m, 1, 1],
    [w - m, m, -1, 1],
    [m, h - m, 1, -1],
    [w - m, h - m, -1, -1],
  ];
  for (const [cx, cy, sx, sy] of corners) {
    const s = h * 0.09;
    ctx.beginPath();
    ctx.moveTo(cx + sx * s, cy);
    ctx.lineTo(cx + sx * s, cy + sy * s);
    ctx.lineTo(cx, cy + sy * s);
    ctx.moveTo(cx + sx * s * 0.55, cy + sy * s * 0.1);
    ctx.lineTo(cx + sx * s * 0.55, cy + sy * s * 0.55);
    ctx.lineTo(cx + sx * s * 0.1, cy + sy * s * 0.55);
    ctx.stroke();
  }
  // characters
  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const chars = [...text];
  ctx.shadowColor = 'rgba(255,190,80,0.55)';
  ctx.shadowBlur = h * 0.05;
  if (vertical) {
    const fs = Math.min(w * 0.68, (h * 0.8) / chars.length);
    ctx.font = `${fs}px "Ma Shan Zheng", "ZCOOL XiaoWei", serif`;
    chars.forEach((ch, i) => {
      const cy = (h / (chars.length + 1)) * (i + 1) + h * 0.02;
      ctx.fillText(ch, w / 2, cy);
    });
  } else {
    const fs = Math.min(h * 0.62, (w * 0.82) / chars.length);
    ctx.font = `${fs}px "Ma Shan Zheng", "ZCOOL XiaoWei", serif`;
    const spacing = chars.length > 1 ? (w * 0.74) / (chars.length - 1) : 0;
    chars.forEach((ch, i) => {
      const cx = chars.length > 1 ? w * 0.13 + spacing * i : w / 2;
      ctx.fillText(ch, cx, h * 0.53);
    });
  }
  return finish(c, { wrap: false, anisotropy: 8 });
}

/** Soft billowy cloud / mist sprite */
export function makeCloudTexture(seed = 1, { tint = [255, 255, 255] } = {}) {
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const rnd = mulberry32(seed);
  ctx.clearRect(0, 0, S, S);
  // build cloud from soft blobs along a horizontal lens
  const blobs = 18;
  for (let i = 0; i < blobs; i++) {
    const t = i / (blobs - 1);
    const cx = 48 + t * 160 + (rnd() - 0.5) * 20;
    const bulge = Math.sin(Math.PI * t);
    const cy = 138 - bulge * (18 + rnd() * 26) + (rnd() - 0.5) * 10;
    const rad = (26 + rnd() * 34) * (0.55 + bulge * 0.55);
    // light from top-left
    const g = ctx.createRadialGradient(cx - rad * 0.25, cy - rad * 0.35, rad * 0.05, cx, cy, rad);
    g.addColorStop(0, `rgba(${tint[0]},${tint[1]},${tint[2]},0.82)`);
    g.addColorStop(0.45, `rgba(${tint[0]},${tint[1]},${tint[2]},0.46)`);
    g.addColorStop(0.8, `rgba(${tint[0]},${tint[1]},${tint[2]},0.11)`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx.fill();
  }
  // flat-ish misty base
  const base = ctx.createLinearGradient(0, 150, 0, 230);
  base.addColorStop(0, 'rgba(255,255,255,0)');
  base.addColorStop(0.45, 'rgba(255,255,255,0.18)');
  base.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = base;
  ctx.fillRect(30, 140, 196, 100);
  return finish(c, { wrap: false, anisotropy: 4 });
}

/** Soft radial glow for sprites / additive points */
export function makeGlowTexture(inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)') {
  const S = 128;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, inner);
  g.addColorStop(0.25, 'rgba(255,255,255,0.65)');
  g.addColorStop(0.55, 'rgba(255,255,255,0.2)');
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  return finish(c, { wrap: false, anisotropy: 2 });
}

/** Water wake texture: soft oval foam with streaky edges */
export function makeWakeTexture() {
  const W = 128, H = 256;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, W, H);
  // V-shaped wake lines widening toward the tail (toward H)
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(255,255,255,0)');
  g.addColorStop(0.2, 'rgba(255,255,255,0.5)');
  g.addColorStop(0.6, 'rgba(255,255,255,0.28)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(W / 2, 0);
    ctx.rotate(side * 0.24);
    const lg = ctx.createLinearGradient(-14, 0, 14, 0);
    lg.addColorStop(0, 'rgba(255,255,255,0)');
    lg.addColorStop(0.5, 'rgba(255,255,255,0.55)');
    lg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.moveTo(-4, 0);
    ctx.quadraticCurveTo(-16, H * 0.5, -30, H);
    ctx.lineTo(-16, H);
    ctx.quadraticCurveTo(-2, H * 0.5, 6, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  // foam near the stern
  const rg = ctx.createRadialGradient(W / 2, 30, 2, W / 2, 30, 44);
  rg.addColorStop(0, 'rgba(255,255,255,0.6)');
  rg.addColorStop(0.5, 'rgba(255,255,255,0.22)');
  rg.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = rg;
  ctx.fillRect(10, 0, W - 20, 90);
  return finish(c, { wrap: false, anisotropy: 4 });
}

/** Raked sand / gravel for the scholar's courtyard */
export function makeGravelTexture() {
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const rnd = mulberry32(303);
  ctx.fillStyle = '#cfc6b2';
  ctx.fillRect(0, 0, S, S);
  for (let i = 0; i < 3200; i++) {
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(255,255,250,0.25)' : 'rgba(90,82,66,0.22)';
    ctx.fillRect(rnd() * S, rnd() * S, 1 + rnd() * 1.6, 1 + rnd() * 1.6);
  }
  // ripples
  for (let r = 18; r < 150; r += 12) {
    ctx.strokeStyle = 'rgba(92,82,64,0.28)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(S / 2, S / 2, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,246,0.4)';
    ctx.beginPath();
    ctx.arc(S / 2, S / 2, r + 2, 0, Math.PI * 2);
    ctx.stroke();
  }
  return finish(c, { anisotropy: 4 });
}

/** Subtle ink-wash detail for the lacquer tray / underside rock */
export function makeRockDetail() {
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const rnd = mulberry32(522);
  ctx.fillStyle = '#f0f0f0';
  ctx.fillRect(0, 0, S, S);
  // horizontal strata
  for (let y = 0; y < S; y += 2) {
    const n = 0.8 + 0.12 * Math.sin(y * 0.21) + 0.08 * Math.sin(y * 0.53 + 1.2);
    ctx.fillStyle = `rgba(${Math.round(210 * n)},${Math.round(200 * n)},${Math.round(185 * n)},0.6)`;
    ctx.fillRect(0, y, S, 2);
  }
  for (let i = 0; i < 150; i++) {
    ctx.strokeStyle = rnd() > 0.5 ? 'rgba(255,255,255,0.18)' : 'rgba(30,24,18,0.18)';
    ctx.lineWidth = 0.6 + rnd() * 1.8;
    const y = rnd() * S;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= S; x += 16) {
      ctx.lineTo(x, y + Math.sin(x * 0.05 + i) * 3 + (rnd() - 0.5) * 3);
    }
    ctx.stroke();
  }
  return finish(c, { anisotropy: 4 });
}

/** Gilded fretwork band for the lacquer tray rim */
export function makeRimTexture({ base = '#1c1211', gold = '#d7a753', accent = '#7c2f24' } = {}) {
  const W = 512, H = 64;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2a1815');
  g.addColorStop(0.5, base);
  g.addColorStop(1, '#120b0a');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // horizontal gold bands
  const band = (y, h, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(0, y, W, h);
  };
  band(4, 3, gold);
  band(9, 1.5, 'rgba(255,224,150,0.55)');
  band(H - 8, 3, gold);
  band(H - 11, 1.5, 'rgba(255,224,150,0.5)');
  // Chinese fret (回纹) repeating unit, 64px wide
  ctx.strokeStyle = gold;
  ctx.lineWidth = 3.2;
  ctx.lineJoin = 'miter';
  ctx.lineCap = 'square';
  const unit = 64;
  for (let i = 0; i < W / unit; i++) {
    const x = i * unit;
    const y0 = 17;
    const y1 = H - 17;
    ctx.beginPath();
    ctx.moveTo(x + 4, y1);
    ctx.lineTo(x + 4, y0);
    ctx.lineTo(x + 40, y0);
    ctx.lineTo(x + 40, y1 - 8);
    ctx.lineTo(x + 18, y1 - 8);
    ctx.lineTo(x + 18, y0 + 11);
    ctx.lineTo(x + 29, y0 + 11);
    ctx.lineTo(x + 29, y1 - 18);
    ctx.stroke();
    // connecting tail
    ctx.beginPath();
    ctx.moveTo(x + 40, y1);
    ctx.lineTo(x + 58, y1);
    ctx.stroke();
    // tiny accent knot
    ctx.fillStyle = accent;
    ctx.fillRect(x + 52, 40, 7, 7);
    ctx.fillStyle = gold;
    ctx.fillRect(x + 54, 42, 3, 3);
  }
  const tex = finish(c, { anisotropy: 8 });
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}
