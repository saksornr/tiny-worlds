import * as THREE from 'three';

// Handcrafted simplified Chinese calligraphic glyph strokes (normalized [0..1, 0..1])
// Guarantees crisp, tofu-free Chinese signage on EVERY OS/browser with ZERO external fonts!
const GLYPHS = {
  重: [
    [[0.74, 0.09], [0.26, 0.17]],
    [[0.12, 0.27], [0.88, 0.27]],
    [[0.22, 0.37], [0.78, 0.37], [0.78, 0.61], [0.22, 0.61], [0.22, 0.37]],
    [[0.22, 0.49], [0.78, 0.49]],
    [[0.50, 0.14], [0.50, 0.89]],
    [[0.22, 0.74], [0.78, 0.74]],
    [[0.13, 0.89], [0.87, 0.89]],
  ],
  庆: [
    [[0.50, 0.07], [0.53, 0.18]],
    [[0.20, 0.21], [0.84, 0.21]],
    [[0.22, 0.21], [0.19, 0.60], [0.10, 0.90]],
    [[0.29, 0.49], [0.84, 0.49]],
    [[0.56, 0.28], [0.51, 0.58], [0.24, 0.89]],
    [[0.52, 0.56], [0.86, 0.89]],
  ],
  洪: [
    [[0.13, 0.19], [0.24, 0.28]],
    [[0.09, 0.46], [0.21, 0.54]],
    [[0.12, 0.87], [0.24, 0.66]],
    [[0.33, 0.33], [0.88, 0.33]],
    [[0.46, 0.12], [0.46, 0.62]],
    [[0.74, 0.12], [0.74, 0.62]],
    [[0.28, 0.62], [0.92, 0.62]],
    [[0.48, 0.72], [0.31, 0.90]],
    [[0.72, 0.72], [0.89, 0.90]],
  ],
  崖: [
    [[0.50, 0.07], [0.50, 0.24]],
    [[0.24, 0.14], [0.24, 0.25], [0.76, 0.25]],
    [[0.76, 0.14], [0.76, 0.26]],
    [[0.18, 0.35], [0.85, 0.35]],
    [[0.21, 0.35], [0.19, 0.65], [0.11, 0.90]],
    [[0.36, 0.49], [0.77, 0.49]],
    [[0.56, 0.39], [0.56, 0.62]],
    [[0.32, 0.62], [0.82, 0.62]],
    [[0.36, 0.75], [0.78, 0.75]],
    [[0.56, 0.66], [0.56, 0.89]],
    [[0.28, 0.89], [0.87, 0.89]],
  ],
  洞: [
    [[0.13, 0.19], [0.24, 0.28]],
    [[0.09, 0.46], [0.21, 0.54]],
    [[0.12, 0.87], [0.24, 0.66]],
    [[0.33, 0.89], [0.33, 0.15], [0.86, 0.15], [0.86, 0.87], [0.75, 0.82]],
    [[0.43, 0.33], [0.76, 0.33]],
    [[0.45, 0.47], [0.74, 0.47], [0.74, 0.71], [0.45, 0.71], [0.45, 0.47]],
  ],
  火: [
    [[0.21, 0.37], [0.29, 0.52]],
    [[0.79, 0.31], [0.68, 0.52]],
    [[0.50, 0.10], [0.48, 0.48], [0.15, 0.89]],
    [[0.48, 0.48], [0.85, 0.89]],
  ],
  锅: [
    [[0.26, 0.12], [0.12, 0.39]],
    [[0.21, 0.26], [0.38, 0.26]],
    [[0.15, 0.42], [0.36, 0.42]],
    [[0.12, 0.58], [0.38, 0.58]],
    [[0.25, 0.42], [0.25, 0.83], [0.38, 0.72]],
    [[0.49, 0.15], [0.84, 0.15], [0.84, 0.41], [0.49, 0.41], [0.49, 0.15]],
    [[0.66, 0.15], [0.66, 0.39]],
    [[0.44, 0.49], [0.89, 0.49], [0.89, 0.88], [0.78, 0.82]],
    [[0.44, 0.49], [0.44, 0.89]],
    [[0.57, 0.62], [0.76, 0.62], [0.76, 0.78], [0.57, 0.78], [0.57, 0.62]],
  ],
  山: [
    [[0.50, 0.10], [0.50, 0.86]],
    [[0.18, 0.38], [0.18, 0.86], [0.82, 0.86]],
    [[0.82, 0.34], [0.82, 0.90]],
  ],
  城: [
    [[0.09, 0.38], [0.32, 0.38]],
    [[0.21, 0.16], [0.21, 0.74]],
    [[0.08, 0.80], [0.34, 0.68]],
    [[0.38, 0.26], [0.85, 0.26]],
    [[0.38, 0.26], [0.38, 0.62], [0.28, 0.88]],
    [[0.38, 0.49], [0.58, 0.49], [0.54, 0.78], [0.46, 0.76]],
    [[0.64, 0.10], [0.72, 0.72], [0.86, 0.89], [0.91, 0.74]],
    [[0.81, 0.44], [0.58, 0.82]],
    [[0.77, 0.10], [0.86, 0.20]],
  ],
  小: [
    [[0.50, 0.10], [0.50, 0.85], [0.41, 0.79]],
    [[0.26, 0.36], [0.13, 0.70]],
    [[0.74, 0.36], [0.87, 0.70]],
  ],
  面: [
    [[0.13, 0.16], [0.87, 0.16]],
    [[0.50, 0.16], [0.43, 0.32]],
    [[0.16, 0.32], [0.84, 0.32], [0.84, 0.87], [0.16, 0.87], [0.16, 0.32]],
    [[0.37, 0.32], [0.37, 0.87]],
    [[0.63, 0.32], [0.63, 0.87]],
    [[0.37, 0.50], [0.63, 0.50]],
    [[0.37, 0.68], [0.63, 0.68]],
  ],
  茶: [
    [[0.15, 0.21], [0.85, 0.21]],
    [[0.35, 0.09], [0.35, 0.31]],
    [[0.65, 0.09], [0.65, 0.31]],
    [[0.50, 0.33], [0.13, 0.62]],
    [[0.50, 0.33], [0.87, 0.62]],
    [[0.28, 0.62], [0.72, 0.62]],
    [[0.50, 0.48], [0.50, 0.90]],
    [[0.33, 0.72], [0.19, 0.86]],
    [[0.67, 0.72], [0.81, 0.86]],
  ],
  江: [
    [[0.13, 0.19], [0.26, 0.29]],
    [[0.09, 0.46], [0.23, 0.54]],
    [[0.12, 0.87], [0.25, 0.66]],
    [[0.36, 0.27], [0.86, 0.27]],
    [[0.61, 0.27], [0.61, 0.85]],
    [[0.29, 0.85], [0.92, 0.85]],
  ],
  李: [
    [[0.20, 0.24], [0.80, 0.24]],
    [[0.50, 0.07], [0.50, 0.49]],
    [[0.50, 0.24], [0.16, 0.49]],
    [[0.50, 0.24], [0.84, 0.49]],
    [[0.30, 0.52], [0.70, 0.52], [0.50, 0.64]],
    [[0.50, 0.64], [0.50, 0.90], [0.40, 0.85]],
    [[0.17, 0.72], [0.83, 0.72]],
  ],
  子: [
    [[0.19, 0.18], [0.79, 0.18], [0.51, 0.41]],
    [[0.51, 0.41], [0.53, 0.83], [0.38, 0.89]],
    [[0.11, 0.52], [0.89, 0.52]],
  ],
  坝: [
    [[0.11, 0.38], [0.36, 0.38]],
    [[0.24, 0.16], [0.24, 0.74]],
    [[0.09, 0.80], [0.39, 0.68]],
    [[0.46, 0.17], [0.85, 0.17], [0.85, 0.64], [0.46, 0.64], [0.46, 0.17]],
    [[0.65, 0.32], [0.62, 0.66], [0.39, 0.90]],
    [[0.70, 0.71], [0.89, 0.90]],
  ],
  索: [
    [[0.20, 0.19], [0.80, 0.19]],
    [[0.50, 0.08], [0.50, 0.32]],
    [[0.15, 0.34], [0.85, 0.34]],
    [[0.15, 0.34], [0.13, 0.46]],
    [[0.85, 0.34], [0.82, 0.46]],
    [[0.48, 0.38], [0.30, 0.49], [0.55, 0.49]],
    [[0.64, 0.42], [0.28, 0.64], [0.70, 0.62]],
    [[0.64, 0.55], [0.77, 0.68]],
    [[0.50, 0.64], [0.50, 0.90], [0.41, 0.85]],
    [[0.31, 0.74], [0.17, 0.88]],
    [[0.69, 0.74], [0.83, 0.88]],
  ],
  道: [
    [[0.39, 0.09], [0.46, 0.19]],
    [[0.69, 0.08], [0.60, 0.19]],
    [[0.34, 0.24], [0.86, 0.24]],
    [[0.42, 0.34], [0.78, 0.34], [0.78, 0.74], [0.42, 0.74], [0.42, 0.34]],
    [[0.42, 0.47], [0.78, 0.47]],
    [[0.42, 0.60], [0.78, 0.60]],
    [[0.13, 0.15], [0.24, 0.25]],
    [[0.11, 0.47], [0.23, 0.47], [0.17, 0.67], [0.27, 0.76], [0.11, 0.88]],
    [[0.23, 0.78], [0.44, 0.88], [0.90, 0.88]],
  ],
  夜: [
    [[0.48, 0.07], [0.52, 0.17]],
    [[0.14, 0.21], [0.86, 0.21]],
    [[0.35, 0.26], [0.26, 0.50], [0.12, 0.72]],
    [[0.27, 0.48], [0.27, 0.90]],
    [[0.60, 0.28], [0.50, 0.50], [0.39, 0.66]],
    [[0.55, 0.40], [0.82, 0.40], [0.64, 0.70], [0.39, 0.89]],
    [[0.50, 0.54], [0.86, 0.89]],
  ],
  游: [
    [[0.12, 0.19], [0.21, 0.27]],
    [[0.08, 0.46], [0.18, 0.54]],
    [[0.11, 0.86], [0.20, 0.66]],
    [[0.38, 0.10], [0.42, 0.22]],
    [[0.27, 0.26], [0.54, 0.26]],
    [[0.37, 0.26], [0.34, 0.60], [0.24, 0.88]],
    [[0.36, 0.44], [0.49, 0.44], [0.45, 0.84], [0.38, 0.80]],
    [[0.66, 0.10], [0.57, 0.34]],
    [[0.62, 0.26], [0.90, 0.26]],
    [[0.60, 0.40], [0.86, 0.40], [0.72, 0.52]],
    [[0.72, 0.52], [0.74, 0.85], [0.62, 0.89]],
    [[0.55, 0.64], [0.91, 0.64]],
  ],
  长: [
    [[0.72, 0.12], [0.28, 0.44]],
    [[0.10, 0.48], [0.90, 0.48]],
    [[0.32, 0.12], [0.32, 0.86], [0.54, 0.72]],
    [[0.44, 0.48], [0.86, 0.88]],
  ],
  两: [
    [[0.12, 0.16], [0.88, 0.16]],
    [[0.14, 0.34], [0.86, 0.34], [0.86, 0.88], [0.74, 0.82]],
    [[0.14, 0.34], [0.14, 0.88]],
    [[0.38, 0.16], [0.34, 0.62], [0.22, 0.78]],
    [[0.34, 0.50], [0.46, 0.72]],
    [[0.64, 0.16], [0.60, 0.62], [0.50, 0.78]],
    [[0.60, 0.50], [0.74, 0.72]],
  ],
  老: [
    [[0.22, 0.26], [0.72, 0.26]],
    [[0.46, 0.08], [0.46, 0.46]],
    [[0.12, 0.46], [0.88, 0.46]],
    [[0.78, 0.12], [0.14, 0.72]],
    [[0.78, 0.56], [0.44, 0.70]],
    [[0.42, 0.54], [0.42, 0.85], [0.84, 0.85], [0.88, 0.72]],
  ],
};

export function drawChineseText(ctx, text, cx, cy, size, color, { vertical = false, gap = 0.08, lineWidth = 0.095, glow = null } = {}) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1.6, size * lineWidth);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (glow) {
    ctx.shadowColor = glow;
    ctx.shadowBlur = size * 0.28;
  }

  const chars = [...text];
  const step = size * (1 + gap);
  chars.forEach((ch, idx) => {
    const strokes = GLYPHS[ch];
    if (!strokes) return;
    const ox = vertical ? cx - size * 0.5 : cx - (chars.length * step - size * gap) * 0.5 + idx * step;
    const oy = vertical ? cy - (chars.length * step - size * gap) * 0.5 + idx * step : cy - size * 0.5;
    for (const s of strokes) {
      ctx.beginPath();
      s.forEach(([px, py], i) => {
        const x = ox + px * size;
        const y = oy + py * size;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
    }
  });
  ctx.restore();
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function texFromCanvas(c, { repeatX = 1, repeatY = 1, srgb = true } = {}) {
  const tex = new THREE.CanvasTexture(c);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

// Create a crisp sign texture (vertical or horizontal) with vector Chinese glyphs + optional border & subtitle
export function createSignTexture({
  text,
  latin = '',
  bg = '#240b0a',
  fg = '#ffe09a',
  border = '#d49a42',
  glow = '#ff6a28',
  vertical = true,
  width = 160,
  height = 440,
}) {
  const c = makeCanvas(width, height);
  const ctx = c.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, vertical ? 0 : width, vertical ? height : 0);
  grad.addColorStop(0, bg);
  grad.addColorStop(0.5, shadeHex(bg, 16));
  grad.addColorStop(1, bg);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Ornamental border
  ctx.strokeStyle = border;
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, width - 16, height - 16);
  ctx.lineWidth = 2;
  ctx.strokeRect(16, 16, width - 32, height - 32);

  if (vertical) {
    const availH = latin ? height - 92 : height - 56;
    const maxSize = Math.min(width * 0.62, availH / ([...text].length * 1.1));
    drawChineseText(ctx, text, width * 0.5, (latin ? height * 0.44 : height * 0.5), maxSize, fg, {
      vertical: true,
      gap: 0.12,
      lineWidth: 0.105,
      glow,
    });
    if (latin) {
      ctx.fillStyle = fg;
      ctx.font = 'bold 20px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(latin, width * 0.5, height - 42);
    }
  } else {
    const maxSize = Math.min(height * 0.56, (width - 60) / ([...text].length * 1.16));
    drawChineseText(ctx, text, width * 0.5, latin ? height * 0.40 : height * 0.5, maxSize, fg, {
      vertical: false,
      gap: 0.16,
      lineWidth: 0.105,
      glow,
    });
    if (latin) {
      ctx.fillStyle = fg;
      ctx.font = `bold ${Math.round(height * 0.16)}px Georgia, serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(latin, width * 0.5, height * 0.80);
    }
  }

  return texFromCanvas(c, { srgb: true });
}

function shadeHex(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.max(0, ((n >> 16) & 255) + amt));
  const g = Math.min(255, Math.max(0, ((n >> 8) & 255) + amt));
  const b = Math.min(255, Math.max(0, (n & 255) + amt));
  return `rgb(${r},${g},${b})`;
}

// Building window facade texture pair (diffuse + emissive)
export function createFacadeTextures({
  baseColor = '#283340',
  mullion = '#1a212b',
  cols = 8,
  rows = 16,
  litRatio = 0.52,
  warmPalette = ['#ffd796', '#ffbc6b', '#fff0cf', '#ffe1a8', '#bcd8f2'],
  seed = 11,
  isOldApartment = false,
}) {
  const w = 256;
  const h = 512;
  const diffC = makeCanvas(w, h);
  const emisC = makeCanvas(w, h);
  const dctx = diffC.getContext('2d');
  const ectx = emisC.getContext('2d');

  dctx.fillStyle = baseColor;
  dctx.fillRect(0, 0, w, h);
  ectx.fillStyle = '#000000';
  ectx.fillRect(0, 0, w, h);

  // Subtle tile or concrete banding
  let rngState = seed * 9301 + 49297;
  const rand = () => {
    rngState = (rngState * 9301 + 49297) % 233280;
    return rngState / 233280;
  };

  if (isOldApartment) {
    // 1990s Chongqing weathered ceramic-tile wall streaks
    for (let y = 0; y < h; y += 6) {
      dctx.fillStyle = y % 24 === 0 ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.04)';
      dctx.fillRect(0, y, w, 2);
    }
    for (let s = 0; s < 30; s++) {
      const sx = rand() * w;
      dctx.fillStyle = 'rgba(38, 30, 22, 0.08)';
      dctx.fillRect(sx, 0, 3 + rand() * 8, h * (0.2 + rand() * 0.8));
    }
  } else {
    // Architectural curtain-wall horizontal bands
    for (let r = 0; r < rows; r++) {
      const ry = (r / rows) * h;
      dctx.fillStyle = mullion;
      dctx.fillRect(0, ry, w, 3);
    }
  }

  const cw = w / cols;
  const ch = h / rows;
  const padX = isOldApartment ? cw * 0.2 : cw * 0.12;
  const padY = isOldApartment ? ch * 0.22 : ch * 0.18;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const wx = c * cw + padX;
      const wy = r * ch + padY;
      const ww = cw - padX * 2;
      const wh = ch - padY * 2;
      const isLit = rand() < litRatio;
      const shade = 0.72 + rand() * 0.35;

      if (isLit) {
        const col = warmPalette[Math.floor(rand() * warmPalette.length)];
        dctx.fillStyle = isOldApartment ? '#5f5242' : '#3a4b5c';
        dctx.fillRect(wx, wy, ww, wh);
        // Interior tint
        const gr = ectx.createLinearGradient(wx, wy, wx, wy + wh);
        gr.addColorStop(0, col);
        gr.addColorStop(1, '#d89c4f');
        ectx.globalAlpha = isOldApartment ? 0.68 + rand() * 0.32 : 0.45 + rand() * 0.52;
        ectx.fillStyle = gr;
        ectx.fillRect(wx, wy, ww, wh);
        // Tiny curtain/frame silhouette
        if (rand() < 0.35) {
          ectx.fillStyle = 'rgba(0,0,0,0.42)';
          ectx.fillRect(wx, wy, ww * (0.25 + rand() * 0.25), wh);
        }
        ectx.globalAlpha = 1;
      } else {
        dctx.fillStyle = isOldApartment
          ? `rgb(${Math.round(32 * shade)},${Math.round(36 * shade)},${Math.round(40 * shade)})`
          : `rgb(${Math.round(28 * shade)},${Math.round(42 * shade)},${Math.round(56 * shade)})`;
        dctx.fillRect(wx, wy, ww, wh);
        // Slight sky reflection streak
        dctx.fillStyle = 'rgba(180,210,235,0.09)';
        dctx.fillRect(wx + 1, wy + 1, ww * 0.38, wh * 0.65);
      }

      if (isOldApartment) {
        // Window frame edge
        dctx.strokeStyle = 'rgba(20,16,14,0.45)';
        dctx.lineWidth = 1.5;
        dctx.strokeRect(wx, wy, ww, wh);
      }
    }
  }

  return {
    map: texFromCanvas(diffC, { srgb: true }),
    emissiveMap: texFromCanvas(emisC, { srgb: true }),
  };
}

// Create traditional glowing wooden Bayu lattice window texture
function createLatticeTexture() {
  const c = makeCanvas(128, 128);
  const e = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  const ectx = e.getContext('2d');

  // Warm paper backing
  const g = ctx.createRadialGradient(64, 64, 8, 64, 64, 78);
  g.addColorStop(0, '#ffd480');
  g.addColorStop(1, '#c97228');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);

  ectx.fillStyle = '#ffbe55';
  ectx.fillRect(0, 0, 128, 128);

  // Dark carved wood lattice bars
  for (const t of [ctx, ectx]) {
    t.strokeStyle = t === ctx ? '#3b1c12' : '#090300';
    t.lineWidth = 10;
    t.strokeRect(4, 4, 120, 120);
    t.lineWidth = 6;
    for (let i = 1; i < 4; i++) {
      const p = i * 32;
      t.beginPath();
      t.moveTo(p, 0);
      t.lineTo(p, 128);
      t.moveTo(0, p);
      t.lineTo(128, p);
      t.stroke();
    }
    // Classic diamond center motif
    t.lineWidth = 4;
    t.beginPath();
    t.moveTo(64, 18);
    t.lineTo(110, 64);
    t.lineTo(64, 110);
    t.lineTo(18, 64);
    t.closePath();
    t.stroke();
  }

  return {
    map: texFromCanvas(c, { repeatX: 1, repeatY: 1 }),
    emissiveMap: texFromCanvas(e, { repeatX: 1, repeatY: 1 }),
  };
}

// Create all shared procedural textures once
export function createAllTextures() {
  // 1. Dark walnut wood grain for plinth
  const walnutC = makeCanvas(512, 256);
  const wctx = walnutC.getContext('2d');
  wctx.fillStyle = '#312018';
  wctx.fillRect(0, 0, 512, 256);
  for (let y = 0; y < 256; y++) {
    const wave = Math.sin(y * 0.09) * 8 + Math.sin(y * 0.34) * 4;
    const tone = Math.round(38 + (Math.sin(y * 0.14 + wave * 0.05) * 0.5 + 0.5) * 20);
    wctx.fillStyle = `rgb(${tone + 16},${tone + 2},${tone - 6})`;
    wctx.fillRect(0, y, 512, 1.5);
  }
  const walnut = texFromCanvas(walnutC, { repeatX: 3, repeatY: 1 });

  // 2. Engraved brass diorama nameplate
  const plaqueC = makeCanvas(1024, 144);
  const pctx = plaqueC.getContext('2d');
  const pg = pctx.createLinearGradient(0, 0, 1024, 144);
  pg.addColorStop(0, '#1e1610');
  pg.addColorStop(0.5, '#2b2016');
  pg.addColorStop(1, '#1a130e');
  pctx.fillStyle = pg;
  pctx.fillRect(0, 0, 1024, 144);
  pctx.strokeStyle = '#dfb56a';
  pctx.lineWidth = 4;
  pctx.strokeRect(10, 10, 1004, 124);
  pctx.lineWidth = 1.5;
  pctx.strokeRect(18, 18, 988, 108);

  // Corner brass rivets
  for (const [rx, ry] of [[34, 34], [990, 34], [34, 110], [990, 110]]) {
    pctx.fillStyle = '#e5c177';
    pctx.beginPath();
    pctx.arc(rx, ry, 5, 0, Math.PI * 2);
    pctx.fill();
  }
  // Vector-rendered "重庆" left of title
  drawChineseText(pctx, '重庆', 238, 60, 56, '#f1cd82', { gap: 0.24, lineWidth: 0.095 });
  // Crisp Latin label
  pctx.fillStyle = '#f2d089';
  pctx.font = 'bold 42px Georgia, serif';
  pctx.textAlign = 'left';
  pctx.textBaseline = 'middle';
  pctx.fillText('·  CHONGQING', 330, 62);
  pctx.fillStyle = 'rgba(229, 193, 119, 0.78)';
  pctx.font = '600 18px Georgia, serif';
  pctx.textAlign = 'center';
  pctx.fillText("THE 8D MOUNTAIN CITY  ·  HONGYADONG & JIALING RIVER  ·  29°33'N 106°33'E", 512, 106);
  const plaque = texFromCanvas(plaqueC);

  // 3. Stratified sedimentary cliff cross-section
  const strataC = makeCanvas(512, 256);
  const sctx = strataC.getContext('2d');
  const strataBands = [
    [0.0, '#6c6860'],
    [0.14, '#7d7567'],
    [0.26, '#56524b'],
    [0.39, '#867b69'],
    [0.54, '#59554e'],
    [0.68, '#464542'],
    [0.82, '#3a3b3b'],
    [1.0, '#2a2d2f'],
  ];
  for (let y = 0; y < 256; y++) {
    const t = y / 256;
    let col = strataBands[0][1];
    for (let i = 1; i < strataBands.length; i++) {
      if (t >= strataBands[i - 1][0]) col = strataBands[i][1];
    }
    sctx.fillStyle = col;
    sctx.fillRect(0, y, 512, 1.5);
    // Subtle dark fissure lines
    if (y % 13 === 0 || y % 29 === 0) {
      sctx.fillStyle = 'rgba(18,14,12,0.34)';
      sctx.fillRect(0, y + Math.sin(y) * 1.5, 512, 2);
    }
  }
  for (let i = 0; i < 650; i++) {
    const x = (i * 73) % 512;
    const y = (i * 41) % 256;
    sctx.fillStyle = i % 2 === 0 ? 'rgba(255,240,210,0.06)' : 'rgba(10,8,8,0.14)';
    sctx.fillRect(x, y, 10 + (i % 18), 3);
  }
  const strata = texFromCanvas(strataC, { repeatX: 2, repeatY: 1 });

  // 4. Sandstone cliff top/face rock
  const rockC = makeCanvas(256, 256);
  const rctx = rockC.getContext('2d');
  rctx.fillStyle = '#8b7b6a';
  rctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1200; i++) {
    const x = (i * 97) % 256;
    const y = (i * 53) % 256;
    const sz = 4 + (i % 14);
    rctx.fillStyle = i % 3 === 0 ? 'rgba(65,55,44,0.22)' : i % 3 === 1 ? 'rgba(155,140,120,0.16)' : 'rgba(72,95,62,0.14)';
    rctx.fillRect(x, y, sz, sz * 0.7);
  }
  const sandstone = texFromCanvas(rockC, { repeatX: 4, repeatY: 4 });

  // 5. Lush subtropical moss & grass
  const mossC = makeCanvas(256, 256);
  const mctx = mossC.getContext('2d');
  mctx.fillStyle = '#48683e';
  mctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1600; i++) {
    const x = (i * 113) % 256;
    const y = (i * 67) % 256;
    mctx.fillStyle = i % 3 === 0 ? 'rgba(110,145,78,0.25)' : i % 3 === 1 ? 'rgba(42,68,36,0.28)' : 'rgba(130,130,72,0.12)';
    mctx.fillRect(x, y, 5 + (i % 7), 4 + (i % 6));
  }
  const moss = texFromCanvas(mossC, { repeatX: 5, repeatY: 5 });

  // 6. Stone Masonry (seawalls, stair parapets)
  const masonC = makeCanvas(256, 256);
  const ms = masonC.getContext('2d');
  ms.fillStyle = '#8b8175';
  ms.fillRect(0, 0, 256, 256);
  for (let row = 0; row < 12; row++) {
    const y = row * 21.3;
    const off = (row % 2) * 21;
    for (let col = -1; col < 7; col++) {
      const x = col * 42 + off;
      const v = 128 + ((row * 17 + col * 31) % 34) - 17;
      ms.fillStyle = `rgb(${v},${v - 5},${v - 13})`;
      ms.fillRect(x + 2, y + 2, 38, 17.5);
    }
  }
  const masonry = texFromCanvas(masonC, { repeatX: 3, repeatY: 2 });

  // 7. Plaza stone paving
  const plazaC = makeCanvas(256, 256);
  const plc = plazaC.getContext('2d');
  plc.fillStyle = '#736d66';
  plc.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 32) {
    for (let x = 0; x < 256; x += 32) {
      const d = ((x * 3 + y * 5) % 24) - 12;
      plc.fillStyle = `rgb(${124 + d},${116 + d},${108 + d})`;
      plc.fillRect(x + 1.5, y + 1.5, 29, 29);
    }
  }
  const plazaStone = texFromCanvas(plazaC, { repeatX: 8, repeatY: 4 });

  // 8. Asphalt road with crisp Chinese double yellow median & white lane edge markings
  const roadC = makeCanvas(256, 256);
  const rdc = roadC.getContext('2d');
  rdc.fillStyle = '#33363b';
  rdc.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1400; i++) {
    rdc.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.08)';
    rdc.fillRect((i * 89) % 256, (i * 59) % 256, 3, 2);
  }
  // White shoulder stripes
  rdc.fillStyle = 'rgba(235,235,230,0.78)';
  rdc.fillRect(0, 12, 256, 6);
  rdc.fillRect(0, 238, 256, 6);
  // Iconic double yellow center line
  rdc.fillStyle = '#eab644';
  rdc.fillRect(0, 118, 256, 6);
  rdc.fillRect(0, 132, 256, 6);
  // Faint dashed crosswalk/lane divider hints
  rdc.fillStyle = 'rgba(255,255,255,0.34)';
  for (let x = 8; x < 256; x += 64) {
    rdc.fillRect(x, 66, 28, 4);
    rdc.fillRect(x, 186, 28, 4);
  }
  const road = texFromCanvas(roadC, { repeatX: 1, repeatY: 1 });

  // 9. Dark curved Bayu roof tiles
  const roofC = makeCanvas(256, 256);
  const rfc = roofC.getContext('2d');
  rfc.fillStyle = '#252930';
  rfc.fillRect(0, 0, 256, 256);
  for (let x = 0; x < 256; x += 16) {
    const g = rfc.createLinearGradient(x, 0, x + 16, 0);
    g.addColorStop(0, '#181b21');
    g.addColorStop(0.5, '#3b4048');
    g.addColorStop(1, '#181b21');
    rfc.fillStyle = g;
    rfc.fillRect(x, 0, 16, 256);
  }
  for (let y = 0; y < 256; y += 22) {
    rfc.fillStyle = 'rgba(0,0,0,0.32)';
    rfc.fillRect(0, y, 256, 3);
  }
  const roofTiles = texFromCanvas(roofC, { repeatX: 4, repeatY: 2 });

  // 10. Glowing radial halo sprite texture (for warm lantern & headlight bloom)
  const glowC = makeCanvas(128, 128);
  const glc = glowC.getContext('2d');
  const gg = glc.createRadialGradient(64, 64, 2, 64, 64, 62);
  gg.addColorStop(0, 'rgba(255, 244, 214, 1)');
  gg.addColorStop(0.25, 'rgba(255, 196, 108, 0.65)');
  gg.addColorStop(0.6, 'rgba(255, 118, 42, 0.18)');
  gg.addColorStop(1, 'rgba(255, 80, 20, 0)');
  glc.fillStyle = gg;
  glc.fillRect(0, 0, 128, 128);
  const glowSprite = texFromCanvas(glowC);

  // 11. Soft cloud / steam / canyon mist puff texture
  const puffC = makeCanvas(128, 128);
  const pfc = puffC.getContext('2d');
  const pg2 = pfc.createRadialGradient(64, 64, 6, 64, 64, 60);
  pg2.addColorStop(0, 'rgba(255,255,255,0.68)');
  pg2.addColorStop(0.45, 'rgba(240,245,248,0.28)');
  pg2.addColorStop(1, 'rgba(235,240,245,0)');
  pfc.fillStyle = pg2;
  pfc.fillRect(0, 0, 128, 128);
  const mistPuff = texFromCanvas(puffC);

  // 12. Jiefangbei illuminated clock face
  const clkC = makeCanvas(256, 256);
  const cc = clkC.getContext('2d');
  cc.fillStyle = '#fff3d4';
  cc.beginPath();
  cc.arc(128, 128, 120, 0, Math.PI * 2);
  cc.fill();
  cc.strokeStyle = '#6c4923';
  cc.lineWidth = 10;
  cc.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    cc.strokeStyle = '#2d1c10';
    cc.lineWidth = i % 3 === 0 ? 8 : 4;
    cc.beginPath();
    cc.moveTo(128 + Math.cos(a) * 84, 128 + Math.sin(a) * 84);
    cc.lineTo(128 + Math.cos(a) * 106, 128 + Math.sin(a) * 106);
    cc.stroke();
  }
  // Hands pointing to 18:18 (classic dusk chime!)
  cc.strokeStyle = '#20130a';
  cc.lineWidth = 9;
  cc.lineCap = 'round';
  cc.beginPath();
  cc.moveTo(128, 128);
  cc.lineTo(128, 66);
  cc.stroke();
  cc.lineWidth = 6;
  cc.beginPath();
  cc.moveTo(128, 128);
  cc.lineTo(128 + 56, 128 + 26);
  cc.stroke();
  const clockFace = texFromCanvas(clkC);

  // 13. Lattice & Sign library
  const lattice = createLatticeTexture();
  const signs = {
    hongyadongMain: createSignTexture({ text: '洪崖洞', latin: 'HONGYADONG', vertical: false, width: 420, height: 150, bg: '#2c0a08', fg: '#ffd980', border: '#e3a645', glow: '#ff6e1f' }),
    hotpot: createSignTexture({ text: '重庆火锅', latin: 'HOTPOT', vertical: true, width: 150, height: 420, bg: '#300909', fg: '#ffe090', border: '#d9452d', glow: '#ff3c1f' }),
    hotpotHoriz: createSignTexture({ text: '老火锅', latin: 'CHONGQING HOTPOT', vertical: false, width: 420, height: 140, bg: '#3a0a08', fg: '#ffe39c', border: '#e39e3f', glow: '#ff421e' }),
    noodles: createSignTexture({ text: '山城小面', latin: 'NOODLES', vertical: true, width: 150, height: 420, bg: '#161b26', fg: '#fff1b8', border: '#e39836', glow: '#ff962e' }),
    teahouse: createSignTexture({ text: '山城茶', latin: 'TEA HOUSE', vertical: true, width: 150, height: 360, bg: '#15251f', fg: '#f4dfab', border: '#b89652', glow: '#65cf99' }),
    riverView: createSignTexture({ text: '两江夜游', latin: 'RIVER CRUISE', vertical: false, width: 420, height: 140, bg: '#12182b', fg: '#ffd87a', border: '#e0a448', glow: '#ff9138' }),
    liziba: createSignTexture({ text: '李子坝', latin: 'LIZIBA  LINE 2', vertical: false, width: 380, height: 140, bg: '#133128', fg: '#e9fff4', border: '#d7bd58', glow: '#4ce09a' }),
    ropeway: createSignTexture({ text: '长江索道', latin: 'YANGTZE ROPEWAY', vertical: false, width: 440, height: 136, bg: '#6a1813', fg: '#fff0d1', border: '#ebbf66', glow: '#ff6830' }),
    streetSign: createSignTexture({ text: '洪崖', latin: 'GATE', vertical: true, width: 130, height: 280, bg: '#2c0b09', fg: '#ffe29c', border: '#cf953e', glow: '#ff7b28' }),
  };

  return {
    walnut,
    plaque,
    strata,
    sandstone,
    moss,
    masonry,
    plazaStone,
    road,
    roofTiles,
    glowSprite,
    mistPuff,
    clockFace,
    lattice,
    signs,
  };
}
