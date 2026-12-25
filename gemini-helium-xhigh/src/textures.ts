import * as THREE from 'three';
import { createRng } from './worldLayout';

export interface RoofTileMaps {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function configureTexture(canvas: HTMLCanvasElement, repeatX = 1, repeatY = 1, srgb = true): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 4;
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** Glazed traditional Chinese cylindrical roof tiles (琉璃筒瓦) */
export function createRoofTileTextures(
  baseHex: string,
  highlightHex: string,
  shadowHex: string,
  repeatX = 6,
  repeatY = 3
): RoofTileMaps {
  const w = 512;
  const h = 512;
  const [cCol, col] = makeCanvas(w, h);
  const [cBmp, bmp] = makeCanvas(w, h);
  const [cRgh, rgh] = makeCanvas(w, h);
  const rng = createRng(1042);

  col.fillStyle = shadowHex;
  col.fillRect(0, 0, w, h);
  bmp.fillStyle = '#303030';
  bmp.fillRect(0, 0, w, h);
  rgh.fillStyle = '#555555';
  rgh.fillRect(0, 0, w, h);

  const cols = 16;
  const rows = 10;
  const tileW = w / cols;
  const tileH = h / rows;

  const baseColor = new THREE.Color(baseHex);
  const hiColor = new THREE.Color(highlightHex);
  const shColor = new THREE.Color(shadowHex);

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c * tileW;
      const y = r * tileH;
      const jitter = (rng() - 0.5) * 0.1;

      const tCol = baseColor.clone().offsetHSL(jitter * 0.06, jitter * 0.12, jitter * 0.16);
      const tHi = hiColor.clone().offsetHSL(jitter * 0.04, 0, jitter * 0.12);
      const tSh = shColor.clone().offsetHSL(0, 0, jitter * 0.08);

      // Curved pan channel between bamboo-shaped cap ridges
      const grad = col.createLinearGradient(x, y, x + tileW, y);
      grad.addColorStop(0.0, `#${tSh.getHexString()}`);
      grad.addColorStop(0.24, `#${tCol.getHexString()}`);
      grad.addColorStop(0.5, `#${tHi.getHexString()}`);
      grad.addColorStop(0.76, `#${tCol.getHexString()}`);
      grad.addColorStop(1.0, `#${tSh.getHexString()}`);
      col.fillStyle = grad;
      col.fillRect(x, y, tileW + 0.5, tileH + 0.5);

      // Overlap shadow lip across bottom edge of each row
      const lipGrad = col.createLinearGradient(x, y + tileH * 0.72, x, y + tileH);
      lipGrad.addColorStop(0, 'rgba(0,0,0,0)');
      lipGrad.addColorStop(0.68, 'rgba(0,0,0,0.28)');
      lipGrad.addColorStop(1, 'rgba(0,0,0,0.48)');
      col.fillStyle = lipGrad;
      col.fillRect(x, y + tileH * 0.72, tileW, tileH * 0.28);

      // Subtle glossy highlight along cap ridge center
      col.fillStyle = 'rgba(255,255,245,0.08)';
      col.fillRect(x + tileW * 0.42, y + 2, tileW * 0.14, tileH * 0.85);

      // Subtle moss/age speckle near seam
      if (rng() > 0.65) {
        col.fillStyle = `rgba(92,108,64,${0.08 + rng() * 0.12})`;
        col.fillRect(x + rng() * 4, y + tileH - 12, tileW * (0.2 + rng() * 0.4), 10);
      }

      // Bump ridge
      const bGrad = bmp.createLinearGradient(x, y, x + tileW, y);
      bGrad.addColorStop(0.0, '#181818');
      bGrad.addColorStop(0.28, '#888888');
      bGrad.addColorStop(0.5, '#f4f4f4');
      bGrad.addColorStop(0.72, '#888888');
      bGrad.addColorStop(1.0, '#181818');
      bmp.fillStyle = bGrad;
      bmp.fillRect(x, y, tileW + 0.5, tileH - 3);
      bmp.fillStyle = '#0c0c0c';
      bmp.fillRect(x, y + tileH - 3, tileW + 0.5, 3);

      // Roughness variation (glazed ceramic = fairly glossy in middle, rougher at seams)
      const rVal = Math.floor(68 + rng() * 45);
      const rGrad = rgh.createLinearGradient(x, y, x + tileW, y);
      rGrad.addColorStop(0.0, '#969696');
      rGrad.addColorStop(0.5, `rgb(${rVal},${rVal},${rVal})`);
      rGrad.addColorStop(1.0, '#969696');
      rgh.fillStyle = rGrad;
      rgh.fillRect(x, y, tileW + 0.5, tileH);
    }
  }

  return {
    map: configureTexture(cCol, repeatX, repeatY, true),
    bumpMap: configureTexture(cBmp, repeatX, repeatY, false),
    roughnessMap: configureTexture(cRgh, repeatX, repeatY, false),
  };
}

/** Rosewood grain texture for the diorama plinth */
export function createRosewoodTexture(): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const [cCol, col] = makeCanvas(512, 512);
  const [cBmp, bmp] = makeCanvas(512, 512);
  const rng = createRng(7719);

  col.fillStyle = '#3b2116';
  col.fillRect(0, 0, 512, 512);
  bmp.fillStyle = '#808080';
  bmp.fillRect(0, 0, 512, 512);

  for (let y = 0; y < 512; y++) {
    const wave = Math.sin(y * 0.045) * 0.5 + Math.sin(y * 0.13 + 1.2) * 0.25;
    const tone = Math.floor(42 + wave * 18 + (rng() - 0.5) * 10);
    col.fillStyle = `rgb(${tone + 18}, ${Math.max(12, tone - 6)}, ${Math.max(8, tone - 15)})`;
    col.fillRect(0, y, 512, 1);

    const b = Math.floor(124 + wave * 28 + (rng() - 0.5) * 14);
    bmp.fillStyle = `rgb(${b},${b},${b})`;
    bmp.fillRect(0, y, 512, 1);
  }
  // Subtle dark cathedral grain veins
  for (let i = 0; i < 65; i++) {
    col.strokeStyle = `rgba(22, 9, 5, ${0.15 + rng() * 0.25})`;
    col.lineWidth = 1 + rng() * 2.5;
    col.beginPath();
    const y0 = rng() * 512;
    col.moveTo(0, y0);
    col.bezierCurveTo(170, y0 + (rng() - 0.5) * 28, 340, y0 + (rng() - 0.5) * 28, 512, y0);
    col.stroke();
  }

  return {
    map: configureTexture(cCol, 2, 1, true),
    bumpMap: configureTexture(cBmp, 2, 1, false),
  };
}

/** Traditional Huiwen (回纹) antique brass fretwork band around the plinth */
export function createHuiwenBrassTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 64);
  ctx.fillStyle = '#2d1a11';
  ctx.fillRect(0, 0, 512, 64);

  // Brass top & bottom borders
  ctx.fillStyle = '#c89b4d';
  ctx.fillRect(0, 4, 512, 4);
  ctx.fillRect(0, 56, 512, 4);

  ctx.strokeStyle = '#d3a858';
  ctx.lineWidth = 4;
  const step = 64;
  for (let x = 0; x < 512; x += step) {
    ctx.beginPath();
    // Classic interlocking key fretwork
    ctx.moveTo(x + 2, 50);
    ctx.lineTo(x + 2, 14);
    ctx.lineTo(x + 48, 14);
    ctx.lineTo(x + 48, 42);
    ctx.lineTo(x + 18, 42);
    ctx.lineTo(x + 18, 24);
    ctx.lineTo(x + 36, 24);
    ctx.lineTo(x + 36, 32);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x + 56, 14);
    ctx.lineTo(x + 56, 50);
    ctx.lineTo(x + step + 2, 50);
    ctx.stroke();
  }
  return configureTexture(canvas, 12, 1, true);
}

/** Whitewashed Jiangnan lime plaster with subtle weathering */
export function createPlasterTexture(): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const [cCol, col] = makeCanvas(512, 512);
  const [cBmp, bmp] = makeCanvas(512, 512);
  const rng = createRng(3311);

  col.fillStyle = '#ece6d9';
  col.fillRect(0, 0, 512, 512);
  bmp.fillStyle = '#808080';
  bmp.fillRect(0, 0, 512, 512);

  // Soft cloudy mottling
  for (let i = 0; i < 240; i++) {
    const x = rng() * 512;
    const y = rng() * 512;
    const r = 18 + rng() * 68;
    const g = col.createRadialGradient(x, y, 0, x, y, r);
    const warm = rng() > 0.5;
    g.addColorStop(0, warm ? 'rgba(218,208,190,0.14)' : 'rgba(255,252,245,0.18)');
    g.addColorStop(1, 'rgba(236,230,217,0)');
    col.fillStyle = g;
    col.fillRect(x - r, y - r, r * 2, r * 2);

    const bg = bmp.createRadialGradient(x, y, 0, x, y, r * 0.7);
    const bright = rng() > 0.5 ? 160 : 95;
    bg.addColorStop(0, `rgba(${bright},${bright},${bright},0.16)`);
    bg.addColorStop(1, 'rgba(128,128,128,0)');
    bmp.fillStyle = bg;
    bmp.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Subtle damp aging gradient near bottom of walls
  const damp = col.createLinearGradient(0, 340, 0, 512);
  damp.addColorStop(0, 'rgba(92,98,84,0)');
  damp.addColorStop(1, 'rgba(84,90,74,0.28)');
  col.fillStyle = damp;
  col.fillRect(0, 340, 512, 172);

  return {
    map: configureTexture(cCol, 2, 1, true),
    bumpMap: configureTexture(cBmp, 2, 1, false),
  };
}

/** Carved stone block quay / masonry / marble paver texture */
export function createStoneBlockTexture(
  baseHex = '#cdc7ba',
  mortarHex = '#8c8679',
  repeatX = 3,
  repeatY = 2
): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const [cCol, col] = makeCanvas(512, 512);
  const [cBmp, bmp] = makeCanvas(512, 512);
  const rng = createRng(5521);

  col.fillStyle = mortarHex;
  col.fillRect(0, 0, 512, 512);
  bmp.fillStyle = '#383838';
  bmp.fillRect(0, 0, 512, 512);

  const base = new THREE.Color(baseHex);
  const rows = 8;
  const rowH = 512 / rows;
  for (let r = 0; r < rows; r++) {
    const cols = 4;
    const colW = 512 / cols;
    const offset = (r % 2) * (colW * 0.5);
    for (let c = -1; c <= cols; c++) {
      const x = c * colW + offset;
      const y = r * rowH;
      const tone = base.clone().offsetHSL(0, (rng() - 0.5) * 0.04, (rng() - 0.5) * 0.1);
      col.fillStyle = `#${tone.getHexString()}`;
      col.fillRect(x + 3, y + 3, colW - 6, rowH - 6);

      // Subtle inner bevel highlight
      col.fillStyle = 'rgba(255,255,255,0.08)';
      col.fillRect(x + 3, y + 3, colW - 6, 4);

      // Mineral speckles
      for (let s = 0; s < 18; s++) {
        col.fillStyle = rng() > 0.5 ? 'rgba(60,55,48,0.09)' : 'rgba(255,252,245,0.09)';
        col.fillRect(x + 4 + rng() * (colW - 10), y + 4 + rng() * (rowH - 10), 2 + rng() * 3, 2 + rng() * 2);
      }

      const bVal = Math.floor(175 + rng() * 48);
      bmp.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
      bmp.fillRect(x + 4, y + 4, colW - 8, rowH - 8);
    }
  }

  return {
    map: configureTexture(cCol, repeatX, repeatY, true),
    bumpMap: configureTexture(cBmp, repeatX, repeatY, false),
  };
}

/** Painted Imperial/Scholar lintel beam pattern (和玺/旋子彩画) */
export function createLintelPaintTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 96);
  // Deep mineral teal-blue ground
  ctx.fillStyle = '#1b504d';
  ctx.fillRect(0, 0, 512, 96);

  // Vermilion frame borders
  ctx.fillStyle = '#a82c22';
  ctx.fillRect(0, 0, 512, 10);
  ctx.fillRect(0, 86, 512, 10);

  // Malachite green end panels
  ctx.fillStyle = '#2d7657';
  ctx.fillRect(10, 14, 96, 68);
  ctx.fillRect(406, 14, 96, 68);

  // Gold lotus/scrollwork trim
  ctx.strokeStyle = '#e5bd67';
  ctx.lineWidth = 3;
  ctx.strokeRect(10, 14, 492, 68);
  ctx.strokeRect(114, 18, 284, 60);

  // Central gilded floral medallion
  const cx = 256;
  const cy = 48;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.fillStyle = i % 2 === 0 ? '#e5bd67' : '#d86648';
    ctx.beginPath();
    ctx.ellipse(cx + Math.cos(a) * 18, cy + Math.sin(a) * 12, 9, 5, a, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#f8dfa0';
  ctx.beginPath();
  ctx.arc(cx, cy, 8, 0, Math.PI * 2);
  ctx.fill();

  // Flowing cloud tendrils flanking center
  ctx.strokeStyle = '#ecd084';
  ctx.lineWidth = 2.5;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(cx + side * 42, cy);
    ctx.bezierCurveTo(cx + side * 72, cy - 18, cx + side * 96, cy + 18, cx + side * 124, cy);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + side * 84, cy, 7, 0, Math.PI * 2);
    ctx.stroke();
  }

  return configureTexture(canvas, 1, 1, true);
}

/** Gilded calligraphy signboard plaque (北阁 / 南阁) */
export function createPlaqueTexture(text: string, bgHex = '#192a2c'): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(320, 160);
  // Dark lacquered board
  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 320, 160);

  // Double gold frame with corner cloud ticks
  ctx.strokeStyle = '#dca94e';
  ctx.lineWidth = 10;
  ctx.strokeRect(8, 8, 304, 144);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#f2ce7e';
  ctx.strokeRect(20, 20, 280, 120);

  // Subtle gold silk sheen
  const g = ctx.createLinearGradient(0, 0, 320, 160);
  g.addColorStop(0, 'rgba(255,228,160,0.08)');
  g.addColorStop(0.5, 'rgba(255,228,160,0.01)');
  g.addColorStop(1, 'rgba(0,0,0,0.18)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 320, 160);

  // Gilded calligraphy
  ctx.fillStyle = '#f6d482';
  ctx.font = 'bold 84px "Songti SC", "STSong", "Noto Serif SC", "SimSun", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(0,0,0,0.65)';
  ctx.shadowBlur = 6;
  ctx.shadowOffsetY = 3;
  ctx.fillText(text, 160, 84);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Brass front nameplate on the rosewood diorama plinth */
export function createBrassNameplateTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(640, 160);
  const grad = ctx.createLinearGradient(0, 0, 0, 160);
  grad.addColorStop(0, '#d8b467');
  grad.addColorStop(0.45, '#be9344');
  grad.addColorStop(1, '#8c6626');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 640, 160);

  // Subtle brushed metal lines
  ctx.strokeStyle = 'rgba(255,244,210,0.09)';
  ctx.lineWidth = 1;
  for (let y = 0; y < 160; y += 3) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(640, y);
    ctx.stroke();
  }

  // Engraved recessed border
  ctx.strokeStyle = '#3c2910';
  ctx.lineWidth = 5;
  ctx.strokeRect(14, 14, 612, 132);
  ctx.strokeStyle = 'rgba(255,235,175,0.45)';
  ctx.lineWidth = 2;
  ctx.strokeRect(20, 20, 600, 120);

  // Corner mounting rivets
  for (const [rx, ry] of [
    [32, 32],
    [608, 32],
    [32, 128],
    [608, 128],
  ]) {
    ctx.fillStyle = '#473114';
    ctx.beginPath();
    ctx.arc(rx, ry, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#edd18b';
    ctx.beginPath();
    ctx.arc(rx - 1, ry - 1, 2.6, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#2d1c08';
  ctx.font = 'bold 54px "Songti SC", "STSong", "Noto Serif SC", Georgia, serif';
  ctx.fillText('南 北 阁', 320, 66);

  ctx.font = '600 20px "Palatino Linotype", Georgia, serif';
  ctx.fillStyle = '#3e2910';
  ctx.fillText('NANBEIGE  ·  THE MINIATURE CHINESE WORLD', 320, 114);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Traditional ink-wash mountain folding screen (山水画) inside North Pavilion */
export function createInkScreenTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 256);
  const bg = ctx.createLinearGradient(0, 0, 0, 256);
  bg.addColorStop(0, '#efe7d2');
  bg.addColorStop(0.6, '#e7dcbf');
  bg.addColorStop(1, '#d8cba9');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 256);

  // Far misty mountains
  ctx.fillStyle = 'rgba(72,88,88,0.28)';
  ctx.beginPath();
  ctx.moveTo(0, 195);
  ctx.bezierCurveTo(95, 110, 160, 145, 225, 92);
  ctx.bezierCurveTo(285, 42, 345, 125, 420, 88);
  ctx.lineTo(512, 130);
  ctx.lineTo(512, 256);
  ctx.lineTo(0, 256);
  ctx.fill();

  // Mid ink peaks
  ctx.fillStyle = 'rgba(42,52,54,0.48)';
  ctx.beginPath();
  ctx.moveTo(0, 220);
  ctx.bezierCurveTo(60, 150, 120, 185, 185, 138);
  ctx.bezierCurveTo(255, 100, 290, 195, 360, 165);
  ctx.bezierCurveTo(425, 138, 460, 180, 512, 160);
  ctx.lineTo(512, 256);
  ctx.lineTo(0, 256);
  ctx.fill();

  // Soft mist band
  const mist = ctx.createLinearGradient(0, 165, 0, 225);
  mist.addColorStop(0, 'rgba(240,232,210,0)');
  mist.addColorStop(0.5, 'rgba(240,232,210,0.68)');
  mist.addColorStop(1, 'rgba(240,232,210,0)');
  ctx.fillStyle = mist;
  ctx.fillRect(0, 165, 512, 60);

  // Foreground dark rock + pine branch silhouette
  ctx.fillStyle = 'rgba(28,32,30,0.75)';
  ctx.beginPath();
  ctx.moveTo(0, 256);
  ctx.lineTo(0, 200);
  ctx.quadraticCurveTo(85, 192, 155, 256);
  ctx.fill();

  // Tiny red sun stamp
  ctx.fillStyle = '#b93528';
  ctx.fillRect(452, 42, 18, 22);

  // Gold panel seam dividers (4 folding leaves)
  ctx.strokeStyle = '#6c4928';
  ctx.lineWidth = 4;
  for (let i = 1; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 128, 0);
    ctx.lineTo(i * 128, 256);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Ribbed warm glowing silk lantern texture */
export function createLanternSilkTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#a62619');
  g.addColorStop(0.28, '#df4825');
  g.addColorStop(0.52, '#f57636');
  g.addColorStop(0.76, '#df4825');
  g.addColorStop(1, '#962015');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);

  // Delicate dark bamboo ribs
  ctx.strokeStyle = 'rgba(65, 15, 8, 0.35)';
  ctx.lineWidth = 3;
  for (let x = 0; x < 256; x += 24) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 256);
    ctx.stroke();
  }
  // Horizontal hoop bands
  ctx.strokeStyle = 'rgba(248, 204, 118, 0.38)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 56);
  ctx.lineTo(256, 56);
  ctx.moveTo(0, 200);
  ctx.lineTo(256, 200);
  ctx.stroke();

  // Tiny gold calligraphic auspicious motif
  ctx.fillStyle = 'rgba(255, 224, 132, 0.7)';
  ctx.font = 'bold 46px "Songti SC", "STSong", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('福', 64, 128);
  ctx.fillText('安', 192, 128);

  return configureTexture(canvas, 1, 1, true);
}

/** Weiqi / Go stone board top surface */
export function createGoBoardTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#d4c39e';
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = '#3e3326';
  ctx.lineWidth = 2;
  const pad = 22;
  const n = 9;
  const step = (256 - pad * 2) / (n - 1);
  for (let i = 0; i < n; i++) {
    const p = pad + i * step;
    ctx.beginPath();
    ctx.moveTo(pad, p);
    ctx.lineTo(256 - pad, p);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(p, pad);
    ctx.lineTo(p, 256 - pad);
    ctx.stroke();
  }
  // Scattered black and white game stones
  const stones: Array<[number, number, boolean]> = [
    [2, 2, true], [3, 2, false], [2, 3, false], [3, 3, true], [4, 2, true],
    [5, 4, true], [6, 4, false], [6, 5, true], [5, 5, false], [4, 5, true],
    [2, 6, false], [3, 6, true], [6, 2, false], [7, 3, true], [4, 4, false],
  ];
  for (const [gx, gy, isBlack] of stones) {
    const sx = pad + gx * step;
    const sy = pad + gy * step;
    ctx.fillStyle = isBlack ? '#1d2021' : '#f4f0e4';
    ctx.beginPath();
    ctx.arc(sx, sy, 8.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = isBlack ? 'rgba(255,255,255,0.28)' : 'rgba(0,0,0,0.12)';
    ctx.beginPath();
    ctx.arc(sx - 2.5, sy - 2.5, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Koi fish pattern texture (4 authentic varieties) */
export function createKoiTexture(variant: number): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 128);
  const rng = createRng(900 + variant * 137);

  // Base body color
  const bases = ['#faf4e8', '#f5e4bc', '#f8f2e4', '#e86820'];
  ctx.fillStyle = bases[variant % bases.length];
  ctx.fillRect(0, 0, 256, 128);

  if (variant % 4 === 0) {
    // Kohaku: crisp white & vermilion patches
    ctx.fillStyle = '#e0421e';
    for (const [px, py, rx, ry] of [
      [55, 64, 34, 30],
      [138, 54, 42, 32],
      [198, 72, 28, 22],
    ]) {
      ctx.beginPath();
      ctx.ellipse(px, py, rx, ry, (rng() - 0.5) * 0.4, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (variant % 4 === 1) {
    // Yamabuki / Golden Ogon
    const g = ctx.createLinearGradient(0, 0, 256, 0);
    g.addColorStop(0, '#f4b534');
    g.addColorStop(0.5, '#ffd45e');
    g.addColorStop(1, '#e8931a');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 128);
    ctx.fillStyle = 'rgba(255,248,210,0.4)';
    ctx.fillRect(0, 48, 256, 32);
  } else if (variant % 4 === 2) {
    // Sanke: white, vermilion, sumi ink spots
    ctx.fillStyle = '#d93d1f';
    ctx.beginPath();
    ctx.ellipse(68, 62, 38, 30, 0.2, 0, Math.PI * 2);
    ctx.ellipse(158, 68, 40, 28, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1e2022';
    for (const [px, py, rx, ry] of [
      [108, 52, 16, 14],
      [182, 46, 14, 12],
      [42, 82, 12, 10],
    ]) {
      ctx.beginPath();
      ctx.ellipse(px, py, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Bright tangerine & pearl-white tail
    const g = ctx.createLinearGradient(0, 0, 256, 0);
    g.addColorStop(0, '#d8381c');
    g.addColorStop(0.65, '#f27824');
    g.addColorStop(1, '#fbf3e0');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 128);
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.beginPath();
    ctx.ellipse(122, 64, 24, 18, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Tiny dark eyes near nose (+x end)
  ctx.fillStyle = '#141414';
  ctx.beginPath();
  ctx.arc(28, 36, 4.5, 0, Math.PI * 2);
  ctx.arc(28, 92, 4.5, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Lotus leaf radial veined texture */
export function createLotusLeafTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  ctx.clearRect(0, 0, 256, 256);
  const cx = 128;
  const cy = 128;
  const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, 122);
  g.addColorStop(0, '#729e5a');
  g.addColorStop(0.6, '#487444');
  g.addColorStop(0.95, '#355936');
  g.addColorStop(1, '#587b46');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, 120, 0.14, Math.PI * 2 - 0.14);
  ctx.lineTo(cx, cy);
  ctx.closePath();
  ctx.fill();

  // Radial pale veins
  ctx.strokeStyle = 'rgba(176,204,136,0.34)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 16; i++) {
    const a = 0.25 + (i / 15) * (Math.PI * 2 - 0.5);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * 110, cy + Math.sin(a) * 110);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Soft radial glowing sprite texture for halos, mist, steam, fireflies & blossom sparkles */
export function createSoftGlowTexture(innerRgba = 'rgba(255,240,200,1)', outerRgba = 'rgba(255,180,90,0)'): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(128, 128);
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, innerRgba);
  g.addColorStop(0.32, innerRgba.replace(/,[^,]+\)$/, ',0.55)'));
  g.addColorStop(0.68, outerRgba.replace(/,[^,]+\)$/, ',0.14)'));
  g.addColorStop(1, outerRgba);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Delicate peach/cherry petal alpha texture */
export function createPetalTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(64, 64);
  ctx.clearRect(0, 0, 64, 64);
  const g = ctx.createRadialGradient(32, 34, 4, 32, 32, 28);
  g.addColorStop(0, '#ffeef2');
  g.addColorStop(0.7, '#f7bfd0');
  g.addColorStop(1, '#e893ae');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(32, 54);
  ctx.bezierCurveTo(8, 42, 8, 14, 24, 12);
  ctx.quadraticCurveTo(32, 18, 32, 16);
  ctx.quadraticCurveTo(32, 18, 40, 12);
  ctx.bezierCurveTo(56, 14, 56, 42, 32, 54);
  ctx.fill();
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Warm wooden deck plank texture for bridges, docks, pavilion floors */
export function createWoodPlankTexture(baseHex = '#6c4932', repeatX = 2, repeatY = 2): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  const rng = createRng(8181);
  const base = new THREE.Color(baseHex);
  ctx.fillStyle = '#362115';
  ctx.fillRect(0, 0, 256, 256);

  const planks = 8;
  const pw = 256 / planks;
  for (let i = 0; i < planks; i++) {
    const c = base.clone().offsetHSL(0, (rng() - 0.5) * 0.06, (rng() - 0.5) * 0.1);
    ctx.fillStyle = `#${c.getHexString()}`;
    ctx.fillRect(i * pw + 1.5, 0, pw - 3, 256);
    for (let s = 0; s < 14; s++) {
      ctx.fillStyle = 'rgba(30,14,6,0.12)';
      ctx.fillRect(i * pw + 2 + rng() * (pw - 5), rng() * 256, 1.5, 40 + rng() * 90);
    }
  }
  return configureTexture(canvas, repeatX, repeatY, true);
}
