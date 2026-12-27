/**
 * Hand-drawn calligraphic strokes for the few characters this town needs.
 * Coordinates live in a 0–100 box, y down, so they work on canvas and SVG
 * without bundling a CJK font.
 */
export const GLYPHS = {
  凤: [
    'M 32 10 Q 18 24 12 48',
    'M 24 26 L 84 26 L 86 68 Q 80 90 52 88',
    'M 42 44 L 74 44',
    'M 56 44 Q 40 58 34 78',
    'M 56 44 Q 74 58 82 72',
  ],
  凰: [
    'M 30 12 Q 18 22 12 40',
    'M 24 24 L 84 24 L 86 78 Q 76 92 50 90',
    'M 42 34 L 70 34 L 70 52 L 42 52 Z',
    'M 42 43 L 70 43',
    'M 40 58 L 72 58',
    'M 40 70 L 72 70',
    'M 40 82 L 72 82',
    'M 56 58 L 56 82',
  ],
  古: [
    'M 50 8 L 50 44',
    'M 18 28 L 82 28',
    'M 30 52 L 70 52 L 70 90 L 30 90 Z',
  ],
  城: [
    'M 8 36 L 38 36',
    'M 23 18 L 23 78',
    'M 8 78 L 38 78',
    'M 48 18 L 92 18',
    'M 78 18 L 80 76 Q 72 90 50 86',
    'M 52 40 L 88 40',
    'M 64 40 L 64 74',
    'M 52 56 L 80 56',
    'M 56 26 Q 46 54 42 84',
  ],
  虹: [
    'M 14 18 L 14 86',
    'M 8 40 L 28 40 L 28 82 L 8 82 Z',
    'M 18 28 L 32 22',
    'M 48 28 L 88 28',
    'M 68 14 L 68 86',
    'M 48 86 L 88 86',
  ],
  桥: [
    'M 20 8 L 20 90',
    'M 8 38 L 34 38',
    'M 10 18 L 32 32',
    'M 10 18 L 8 34',
    'M 46 16 L 90 16',
    'M 68 8 L 68 34',
    'M 50 34 L 86 34 L 86 50 L 50 50 Z',
    'M 52 62 L 88 50',
    'M 52 62 L 56 88',
    'M 70 50 L 70 90',
    'M 70 62 L 90 78',
  ],
  沱: [
    'M 10 22 L 18 30',
    'M 8 48 L 20 48',
    'M 8 74 L 22 68',
    'M 46 18 Q 36 22 40 48 L 86 48',
    'M 62 18 L 62 48',
    'M 40 62 Q 38 88 62 86 Q 86 84 82 62',
    'M 54 62 L 48 86',
  ],
  江: [
    'M 10 22 L 18 30',
    'M 8 48 L 20 48',
    'M 8 74 L 22 68',
    'M 42 22 L 90 22',
    'M 66 22 L 66 86',
    'M 42 86 L 90 86',
  ],
  茶: [
    'M 18 10 L 30 28',
    'M 50 6 L 50 28',
    'M 82 10 L 70 28',
    'M 8 30 L 92 30',
    'M 50 30 L 28 58',
    'M 50 30 L 76 58',
    'M 50 48 L 50 92',
    'M 28 62 L 72 62',
    'M 24 48 L 18 78',
    'M 24 48 L 40 70',
    'M 76 48 L 82 78',
    'M 76 48 L 60 70',
  ],
  酒: [
    'M 10 22 L 18 30',
    'M 8 48 L 20 48',
    'M 8 74 L 22 68',
    'M 40 14 L 88 14 L 88 86 L 40 86 Z',
    'M 40 36 L 88 36',
    'M 52 36 L 52 60',
    'M 76 36 L 76 60',
    'M 48 60 L 80 60',
    'M 48 72 L 80 72',
    'M 64 60 L 64 86',
  ],
  客: [
    'M 50 6 L 18 28 L 82 28 Z',
    'M 50 16 L 50 30',
    'M 28 40 L 78 40',
    'M 52 40 L 36 62',
    'M 52 40 L 78 62',
    'M 34 68 L 74 68 L 74 92 L 34 92 Z',
  ],
  栈: [
    'M 18 8 L 18 90',
    'M 6 40 L 32 40',
    'M 8 18 L 30 32',
    'M 8 18 L 6 32',
    'M 42 20 L 92 20',
    'M 42 42 L 92 42',
    'M 42 64 L 92 64',
    'M 56 20 L 48 88',
    'M 78 20 L 86 88',
    'M 50 52 L 88 78',
  ],
  姜: [
    'M 18 10 L 30 26',
    'M 82 10 L 70 26',
    'M 22 20 L 78 20',
    'M 50 8 L 50 34',
    'M 28 34 L 72 34',
    'M 34 46 L 66 46',
    'M 22 58 L 78 58',
    'M 50 46 L 28 90',
    'M 42 64 L 78 86',
    'M 58 64 Q 80 62 74 78',
  ],
  糖: [
    'M 10 18 L 34 18',
    'M 10 40 L 34 40',
    'M 22 18 L 22 86',
    'M 10 86 L 34 86',
    'M 8 58 L 18 52',
    'M 28 52 L 36 60',
    'M 50 10 L 50 28 L 90 28 L 90 10',
    'M 50 28 L 50 90',
    'M 70 14 L 70 28',
    'M 50 48 L 90 48 L 90 90 L 50 90',
    'M 50 62 L 78 62',
    'M 64 48 L 64 90',
    'M 50 76 L 78 76',
  ],
  苗: [
    'M 18 8 L 32 28',
    'M 50 6 L 50 28',
    'M 82 8 L 68 28',
    'M 8 30 L 92 30',
    'M 28 42 L 72 42 L 72 90 L 28 90 Z',
    'M 50 42 L 50 90',
    'M 28 66 L 72 66',
  ],
  家: [
    'M 50 6 L 14 28 L 86 28 Z',
    'M 50 16 L 50 30',
    'M 50 36 L 50 90',
    'M 28 44 L 78 44',
    'M 24 60 L 80 60',
    'M 22 78 L 82 78',
    'M 34 44 L 22 88',
    'M 68 44 L 84 88',
    'M 42 60 L 32 86',
    'M 60 60 L 72 86',
  ],
  镇: [
    'M 16 8 L 16 90',
    'M 6 40 L 30 40',
    'M 8 18 L 28 30',
    'M 42 12 L 90 12',
    'M 42 28 L 90 28 L 90 52 L 42 52 Z',
    'M 66 12 L 66 52',
    'M 42 40 L 90 40',
    'M 42 64 L 90 64',
    'M 42 78 L 90 78',
    'M 54 64 L 50 90',
    'M 78 64 L 84 90',
  ],
};

export function drawGlyph(ctx, key, x, y, size, strokeStyle, lineWidth = 7.2) {
  const paths = GLYPHS[key];
  if (!paths) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 100, size / 100);
  ctx.strokeStyle = strokeStyle;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.miterLimit = 2;
  for (const d of paths) ctx.stroke(new Path2D(d));
  ctx.restore();
}

export function paintVerticalBanner(chars, opts = {}) {
  const w = opts.w || 96;
  const h = opts.h || 280;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const bg = opts.bg || '#8e1d22';
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = opts.edge || '#d4a054';
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, w - 16, h - 16);
  ctx.strokeStyle = 'rgba(255,220,140,0.25)';
  ctx.lineWidth = 2;
  ctx.strokeRect(14, 14, w - 28, h - 28);
  const n = chars.length;
  const cell = (h - 36) / n;
  chars.forEach((ch, i) => {
    drawGlyph(ctx, ch, 10, 20 + i * cell, Math.min(w - 20, cell - 4), opts.ink || '#f4e2a8', 8);
  });
  return canvas;
}

export function paintPlaque(chars, opts = {}) {
  const w = opts.w || 512;
  const h = opts.h || 120;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = opts.bg || '#4a2a16';
  ctx.fillRect(0, 0, w, h);
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, 'rgba(212,160,84,0.55)');
  g.addColorStop(0.12, 'rgba(212,160,84,0)');
  g.addColorStop(0.88, 'rgba(212,160,84,0)');
  g.addColorStop(1, 'rgba(212,160,84,0.4)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#d4a054';
  ctx.lineWidth = 5;
  ctx.strokeRect(8, 8, w - 16, h - 16);
  const n = chars.length;
  const cell = (w - 32) / n;
  chars.forEach((ch, i) => {
    drawGlyph(ctx, ch, 20 + i * cell, 10, Math.min(cell - 6, h - 24), opts.ink || '#f0d48a', 7.4);
  });
  return canvas;
}

export function paintSeal(size = 160) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.translate(size / 2, size / 2);
  ctx.fillStyle = '#b4232a';
  ctx.beginPath();
  rounded(ctx, -size * 0.42, -size * 0.42, size * 0.84, size * 0.84, size * 0.08);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 220, 180, 0.35)';
  ctx.lineWidth = size * 0.018;
  ctx.beginPath();
  rounded(ctx, -size * 0.36, -size * 0.36, size * 0.72, size * 0.72, size * 0.06);
  ctx.stroke();
  ctx.translate(-size * 0.32, -size * 0.34);
  drawGlyph(ctx, '凤', 0, 0, size * 0.64, '#f6e2c0', 8.5);
  return canvas;
}

function rounded(ctx, x, y, w, h, r) {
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

export function paintTitleColumn() {
  const canvas = document.createElement('canvas');
  canvas.width = 140;
  canvas.height = 520;
  const ctx = canvas.getContext('2d');
  const chars = ['凤', '凰', '古', '城'];
  chars.forEach((ch, i) => {
    drawGlyph(ctx, ch, 8, 8 + i * 128, 124, '#f3e6c8', 7.6);
  });
  return canvas;
}

export function paintBrassCaption() {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 120;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = 'rgba(0,0,0,0)';
  ctx.fillRect(0, 0, 640, 120);
  ctx.font = '600 22px Palatino, Georgia, serif';
  ctx.fillStyle = 'rgba(212,176,114,0.92)';
  ctx.textAlign = 'center';
  try { ctx.letterSpacing = '8px'; } catch (_) { /* older canvases */ }
  ctx.fillText('A LIVING PENJING OF FENGHUANG', 320, 48);
  ctx.font = '16px Palatino, Georgia, serif';
  ctx.fillStyle = 'rgba(243,230,200,0.55)';
  try { ctx.letterSpacing = '4px'; } catch (_) { /* older canvases */ }
  ctx.fillText('Phoenix Ancient Town  ·  Hunan', 320, 82);
  return canvas;
}

export function blitCanvas(src, dest) {
  dest.width = src.width;
  dest.height = src.height;
  dest.getContext('2d').drawImage(src, 0, 0);
}
