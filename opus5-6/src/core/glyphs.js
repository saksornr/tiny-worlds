// Four characters, written stroke by stroke in a 100 x 100 square (y points down).
// They become gold relief on the name boards and the red seal in the corner.
export const GLYPHS = {
  南: [[[28, 20], [74, 17]], [[51, 5], [49, 34]], [[18, 38], [17, 95]], [[18, 38], [83, 35], [82, 91], [73, 85]], [[37, 46], [43, 56]], [[63, 44], [56, 56]], [[31, 62], [69, 60]], [[28, 75], [72, 73]], [[50, 60], [50, 94]]],
  北: [[[37, 12], [37, 90]], [[13, 37], [37, 34]], [[10, 78], [37, 65]], [[87, 24], [62, 44]], [[60, 10], [60, 76], [66, 86], [90, 85], [92, 70]]],
  阁: [[[16, 7], [23, 17]], [[15, 22], [15, 95]], [[34, 14], [86, 13], [86, 91], [77, 85]], [[49, 24], [41, 36], [30, 46]], [[44, 34], [65, 32], [52, 51], [28, 66]], [[42, 41], [56, 55], [75, 64]], [[39, 68], [40, 88]], [[39, 68], [64, 67], [62, 87]], [[40, 85], [62, 84]]],
  茶: [[[14, 20], [86, 18]], [[35, 7], [37, 28]], [[64, 6], [62, 28]], [[50, 27], [34, 44], [10, 56]], [[50, 28], [68, 44], [92, 54]], [[28, 58], [72, 56]], [[50, 46], [50, 93], [42, 87]], [[36, 68], [24, 82]], [[64, 68], [77, 82]]],
};

// Relief on the face of a board: local +z faces the reader, (0,0) is the centre.
export function writeGlyph(b, ch, cx, cy, z, size, colour, o) {
  const k = size / 100, w = size * 0.105;
  for (const line of GLYPHS[ch]) for (let i = 0; i < line.length - 1; i++) {
    const [ax, ay] = line[i], [bx, by] = line[i + 1];
    const x0 = cx + (ax - 50) * k, y0 = cy - (ay - 50) * k, x1 = cx + (bx - 50) * k, y1 = cy - (by - 50) * k;
    const L = Math.hypot(x1 - x0, y1 - y0) + w * 0.7, a = Math.atan2(y1 - y0, x1 - x0);
    b.box((x0 + x1) / 2, (y0 + y1) / 2, z, L, w, 0.02, colour, { ...o, rz: a });
  }
}
export const glyphSVG = (ch, x, y, s) => GLYPHS[ch].map((l) =>
  `<polyline points="${l.map(([a, b]) => `${(x + a * s).toFixed(1)},${(y + b * s).toFixed(1)}`).join(' ')}"/>`).join('');
