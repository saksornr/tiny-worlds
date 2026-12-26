let cachedCjkSupport: boolean | null = null;

/**
 * Detects at runtime whether the user's browser/OS has a CJK font installed
 * so Chinese typography renders natively when available and gracefully falls back
 * to stylized Latin/emblem calligraphy without ever showing empty tofu boxes (□□□).
 */
export function hasSystemCjkFont(): boolean {
  if (cachedCjkSupport !== null) return cachedCjkSupport;
  if (typeof document === 'undefined') {
    cachedCjkSupport = false;
    return false;
  }

  try {
    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      cachedCjkSupport = false;
      return false;
    }

    const renderGlyphPixels = (ch: string): Uint8ClampedArray => {
      ctx.clearRect(0, 0, 32, 32);
      ctx.fillStyle = '#ffffff';
      ctx.font = '24px "Songti SC", "Noto Serif SC", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif';
      ctx.textBaseline = 'top';
      ctx.fillText(ch, 2, 2);
      return ctx.getImageData(0, 0, 32, 32).data;
    };

    const gA = renderGlyphPixels('重');
    const gB = renderGlyphPixels('庆');
    const gMissing = renderGlyphPixels('\uE999');

    let diffAB = 0;
    let diffAM = 0;
    for (let i = 3; i < gA.length; i += 4) {
      if (Math.abs(gA[i] - gB[i]) > 25) diffAB++;
      if (Math.abs(gA[i] - gMissing[i]) > 25) diffAM++;
    }

    // Two distinct CJK characters must render differently from each other and from a missing-glyph box
    cachedCjkSupport = diffAB > 12 && diffAM > 12;
  } catch {
    cachedCjkSupport = false;
  }
  return cachedCjkSupport;
}
