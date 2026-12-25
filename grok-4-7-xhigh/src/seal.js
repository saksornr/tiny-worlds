export function drawNanbeige(ctx, x, y, w, h, color = '#f6e6c4') {
  ctx.save();
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `600 ${Math.floor(h * 0.42)}px "Noto Serif SC", serif`;
  const chars = ['南', '北', '阁'];
  chars.forEach((ch, i) => {
    ctx.fillText(ch, x + ((i + 0.5) * w) / 3, y + h * 0.52);
  });
  ctx.restore();
}

export function makeSealCanvas(size = 256) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#b4332a';
  ctx.fillRect(0, 0, size, size);
  ctx.strokeStyle = '#f0d9a0';
  ctx.lineWidth = size * 0.03;
  ctx.strokeRect(size * 0.07, size * 0.07, size * 0.86, size * 0.86);
  drawNanbeige(ctx, size * 0.1, size * 0.18, size * 0.8, size * 0.64, '#f7e7c4');
  return c;
}

export async function paintSealElements() {
  try {
    await document.fonts.load('600 64px "Noto Serif SC"');
  } catch {
    // Keep going with the fallback face if the webfont is still warming up.
  }
  document.querySelectorAll('[data-seal]').forEach((el) => {
    const canvas = makeSealCanvas(256);
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    el.replaceChildren(canvas);
  });
}
