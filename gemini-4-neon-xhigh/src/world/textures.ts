import * as THREE from 'three';

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

export interface ProceduralTextures {
  roofTile: THREE.CanvasTexture;
  roofTileBump: THREE.CanvasTexture;
  plasterWall: THREE.CanvasTexture;
  stonePaving: THREE.CanvasTexture;
  rosewood: THREE.CanvasTexture;
  latticeWindow: THREE.CanvasTexture;
  latticeEmissive: THREE.CanvasTexture;
  plaqueNorth: THREE.CanvasTexture;
  plaqueSouth: THREE.CanvasTexture;
  plaqueBase: THREE.CanvasTexture;
  plaquePaifang: THREE.CanvasTexture;
  glowSprite: THREE.CanvasTexture;
  petalSprite: THREE.CanvasTexture;
  mistSprite: THREE.CanvasTexture;
}

/**
 * Generates dark jade/slate glazed Chinese barrel roof tiles (筒瓦).
 */
function createRoofTileTextures(): [THREE.CanvasTexture, THREE.CanvasTexture] {
  const [c, ctx] = makeCanvas(512, 512);
  const [b, bctx] = makeCanvas(512, 512);

  // Base deep blue-charcoal glazed ceramic
  ctx.fillStyle = '#243038';
  ctx.fillRect(0, 0, 512, 512);
  bctx.fillStyle = '#505050';
  bctx.fillRect(0, 0, 512, 512);

  const cols = 16;
  const rows = 14;
  const colW = 512 / cols;
  const rowH = 512 / rows;

  for (let i = 0; i < cols; i++) {
    const x = i * colW;
    // Vertical barrel flute gradient
    const g = ctx.createLinearGradient(x, 0, x + colW, 0);
    g.addColorStop(0.0, '#182229');
    g.addColorStop(0.28, '#32444f');
    g.addColorStop(0.55, '#3e535f');
    g.addColorStop(0.82, '#24333d');
    g.addColorStop(1.0, '#141c22');
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, colW, 512);

    const bg = bctx.createLinearGradient(x, 0, x + colW, 0);
    bg.addColorStop(0.0, '#202020');
    bg.addColorStop(0.5, '#e8e8e8');
    bg.addColorStop(1.0, '#202020');
    bctx.fillStyle = bg;
    bctx.fillRect(x, 0, colW, 512);
  }

  // Horizontal overlapping tile lip shadows & subtle jade patina
  for (let r = 0; r < rows; r++) {
    const y = r * rowH;
    ctx.fillStyle = 'rgba(10, 14, 18, 0.55)';
    ctx.fillRect(0, y, 512, 4);
    ctx.fillStyle = 'rgba(130, 170, 175, 0.14)';
    ctx.fillRect(0, y + 4, 512, 3);

    bctx.fillStyle = 'rgba(0,0,0,0.6)';
    bctx.fillRect(0, y, 512, 4);
  }

  // Subtle moss & ceramic speckle
  for (let i = 0; i < 650; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const rad = 1 + Math.random() * 2.5;
    ctx.fillStyle =
      Math.random() > 0.72
        ? 'rgba(72, 112, 86, 0.12)'
        : 'rgba(200, 220, 230, 0.06)';
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  const colorTex = new THREE.CanvasTexture(c);
  colorTex.colorSpace = THREE.SRGBColorSpace;
  colorTex.wrapS = colorTex.wrapT = THREE.RepeatWrapping;
  colorTex.repeat.set(2, 2);

  const bumpTex = new THREE.CanvasTexture(b);
  bumpTex.wrapS = bumpTex.wrapT = THREE.RepeatWrapping;
  bumpTex.repeat.set(2, 2);

  return [colorTex, bumpTex];
}

/**
 * Generates Suzhou whitewashed garden wall plaster (粉墙) with subtle ink-wash patina.
 */
function createPlasterWallTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 512);
  ctx.fillStyle = '#ece6d8';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle vertical rainwater & age staining near top and bottom
  const topGrad = ctx.createLinearGradient(0, 0, 0, 110);
  topGrad.addColorStop(0, 'rgba(78, 76, 68, 0.25)');
  topGrad.addColorStop(1, 'rgba(78, 76, 68, 0)');
  ctx.fillStyle = topGrad;
  ctx.fillRect(0, 0, 512, 110);

  const botGrad = ctx.createLinearGradient(0, 380, 0, 512);
  botGrad.addColorStop(0, 'rgba(74, 84, 68, 0)');
  botGrad.addColorStop(1, 'rgba(68, 78, 60, 0.34)');
  ctx.fillStyle = botGrad;
  ctx.fillRect(0, 380, 512, 132);

  // Soft painterly mottled brush noise
  for (let i = 0; i < 1200; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = 3 + Math.random() * 14;
    ctx.fillStyle =
      Math.random() > 0.5
        ? 'rgba(210, 202, 186, 0.14)'
        : 'rgba(130, 125, 115, 0.06)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/**
 * Generates Jiangnan stone courtyard & flagstone paving texture.
 */
function createStonePavingTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 512);
  ctx.fillStyle = '#8b8a82';
  ctx.fillRect(0, 0, 512, 512);

  const rows = 8;
  const rowH = 512 / rows;
  for (let r = 0; r < rows; r++) {
    const y = r * rowH;
    const cols = 6;
    const colW = 512 / cols;
    const offset = (r % 2) * (colW * 0.5);
    for (let i = -1; i <= cols; i++) {
      const x = i * colW + offset;
      const shade = 148 + Math.floor((Math.random() - 0.5) * 32);
      const warm = Math.floor((Math.random() - 0.5) * 14);
      ctx.fillStyle = `rgb(${shade + warm}, ${shade + Math.floor(warm * 0.5)}, ${shade - 4})`;
      ctx.fillRect(x + 3, y + 3, colW - 6, rowH - 6);

      // Subtle bevel highlight
      ctx.strokeStyle = 'rgba(255,250,240,0.14)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x + 4, y + 4, colW - 8, rowH - 8);
    }
  }
  // Tiny moss specks in joints
  for (let i = 0; i < 400; i++) {
    ctx.fillStyle = 'rgba(78, 108, 66, 0.18)';
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 3, 3);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

/**
 * Generates dark carved rosewood grain for the tabletop diorama plinth.
 */
function createRosewoodTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 512);
  ctx.fillStyle = '#2d1610';
  ctx.fillRect(0, 0, 512, 512);

  for (let y = 0; y < 512; y += 2) {
    const wave = Math.sin(y * 0.045) * 14;
    const alpha = 0.08 + Math.random() * 0.14;
    ctx.strokeStyle =
      Math.random() > 0.35
        ? `rgba(68, 30, 18, ${alpha})`
        : `rgba(18, 7, 4, ${alpha * 1.2})`;
    ctx.lineWidth = 1.5 + Math.random() * 2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(170, y + wave, 340, y - wave, 512, y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 1);
  return tex;
}

/**
 * Generates traditional Chinese wooden lattice window (花窗) + glowing paper emissive map.
 */
function createLatticeWindowTextures(): [THREE.CanvasTexture, THREE.CanvasTexture] {
  const [c, ctx] = makeCanvas(256, 256);
  const [e, ectx] = makeCanvas(256, 256);

  // Warm rice paper background
  const paperGrad = ctx.createRadialGradient(128, 128, 12, 128, 128, 150);
  paperGrad.addColorStop(0, '#fff3d4');
  paperGrad.addColorStop(0.7, '#f2d091');
  paperGrad.addColorStop(1, '#d2a25c');
  ctx.fillStyle = paperGrad;
  ctx.fillRect(0, 0, 256, 256);

  // Emissive map (paper glows brightly, wood bars stay dark)
  const emGrad = ectx.createRadialGradient(128, 128, 10, 128, 128, 145);
  emGrad.addColorStop(0, '#ffdfa0');
  emGrad.addColorStop(0.65, '#ffae4a');
  emGrad.addColorStop(1, '#c86a1e');
  ectx.fillStyle = emGrad;
  ectx.fillRect(0, 0, 256, 256);

  const drawFretwork = (context: CanvasRenderingContext2D, color: string) => {
    context.strokeStyle = color;
    context.lineWidth = 10;
    context.strokeRect(5, 5, 246, 246);

    context.lineWidth = 6;
    // Inner traditional Chinese double-frame + geometric fretwork
    context.strokeRect(24, 24, 208, 208);
    // Cross dividers
    context.beginPath();
    context.moveTo(128, 24);
    context.lineTo(128, 232);
    context.moveTo(24, 128);
    context.lineTo(232, 128);
    context.stroke();

    // Central diamond & corner key-frets (回字纹)
    context.lineWidth = 5;
    context.beginPath();
    context.moveTo(128, 56);
    context.lineTo(200, 128);
    context.lineTo(128, 200);
    context.lineTo(56, 128);
    context.closePath();
    context.stroke();

    context.strokeRect(86, 86, 84, 84);
    // Corner accents
    const corners: [number, number][] = [
      [24, 24],
      [184, 24],
      [24, 184],
      [184, 184],
    ];
    for (const [cx, cy] of corners) {
      context.strokeRect(cx + 8, cy + 8, 32, 32);
    }
  };

  drawFretwork(ctx, '#4f1e14');
  drawFretwork(ectx, '#050201');

  const colorTex = new THREE.CanvasTexture(c);
  colorTex.colorSpace = THREE.SRGBColorSpace;
  const emissiveTex = new THREE.CanvasTexture(e);
  emissiveTex.colorSpace = THREE.SRGBColorSpace;
  return [colorTex, emissiveTex];
}

/**
 * Renders an authentic calligraphic plaque (匾额) with gold border, ink wood grain,
 * gold brushstrokes, and vermilion seal stamp.
 */
function createPlaqueTexture(
  title: string,
  subtitle?: string,
  style: 'dark' | 'gold' = 'dark'
): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 200);

  if (style === 'dark') {
    const grad = ctx.createLinearGradient(0, 0, 0, 200);
    grad.addColorStop(0, '#1e1310');
    grad.addColorStop(0.5, '#2b1914');
    grad.addColorStop(1, '#160d0b');
    ctx.fillStyle = grad;
  } else {
    const grad = ctx.createLinearGradient(0, 0, 512, 200);
    grad.addColorStop(0, '#c89e52');
    grad.addColorStop(0.5, '#e8c982');
    grad.addColorStop(1, '#b68940');
    ctx.fillStyle = grad;
  }
  ctx.fillRect(0, 0, 512, 200);

  // Ornate double border
  ctx.strokeStyle = style === 'dark' ? '#e6c37a' : '#3a1f12';
  ctx.lineWidth = 8;
  ctx.strokeRect(10, 10, 492, 180);
  ctx.lineWidth = 2.5;
  ctx.strokeRect(22, 22, 468, 156);

  // Corner cloud fret accents
  const corners: [number, number][] = [
    [22, 22],
    [462, 22],
    [22, 150],
    [462, 150],
  ];
  for (const [cx, cy] of corners) {
    ctx.strokeRect(cx, cy, 28, 28);
  }

  // Main Calligraphy Title
  ctx.fillStyle = style === 'dark' ? '#f5d98e' : '#24120a';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const fontSize = title.length <= 2 ? 96 : title.length <= 4 ? 74 : 54;
  ctx.font = `700 ${fontSize}px "Noto Serif SC", "Songti SC", "STSong", "SimSun", Georgia, serif`;
  ctx.fillText(title, 266, subtitle ? 86 : 104);

  if (subtitle) {
    ctx.fillStyle = style === 'dark' ? 'rgba(245, 217, 142, 0.78)' : '#4a2816';
    ctx.font = '600 21px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText(subtitle, 266, 152);
  }

  // Vermilion calligraphy chop seal on left side
  ctx.fillStyle = '#c83424';
  ctx.fillRect(40, 68, 34, 64);
  ctx.strokeStyle = '#f8e6c8';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(43, 71, 28, 58);
  ctx.fillStyle = '#fff3de';
  ctx.font = '700 17px "Noto Serif SC", "Songti SC", "SimSun", serif';
  ctx.fillText('南', 57, 90);
  ctx.fillText('北', 57, 113);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createRadialSprite(
  stops: [number, string][],
  size = 128
): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(size, size);
  const half = size / 2;
  const g = ctx.createRadialGradient(half, half, 0, half, half, half);
  for (const [offset, color] of stops) {
    g.addColorStop(offset, color);
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPetalSprite(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(64, 64);
  ctx.translate(32, 32);
  ctx.rotate(-0.3);
  const grad = ctx.createRadialGradient(-4, -4, 2, 0, 0, 26);
  grad.addColorStop(0, '#fff5f7');
  grad.addColorStop(0.55, '#ffb7c8');
  grad.addColorStop(1, '#e87898');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, -24);
  ctx.bezierCurveTo(18, -16, 20, 14, 0, 24);
  ctx.bezierCurveTo(-20, 14, -18, -16, 0, -24);
  ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createProceduralTextures(): ProceduralTextures {
  const [roofTile, roofTileBump] = createRoofTileTextures();
  const [latticeWindow, latticeEmissive] = createLatticeWindowTextures();
  return {
    roofTile,
    roofTileBump,
    plasterWall: createPlasterWallTexture(),
    stonePaving: createStonePavingTexture(),
    rosewood: createRosewoodTexture(),
    latticeWindow,
    latticeEmissive,
    plaqueNorth: createPlaqueTexture('凌云北阁', undefined, 'dark'),
    plaqueSouth: createPlaqueTexture('映月南阁', undefined, 'dark'),
    plaquePaifang: createPlaqueTexture('南北胜境', undefined, 'dark'),
    plaqueBase: createPlaqueTexture('南北阁 · 微缩中华', 'THE MINIATURE CHINESE WORLD', 'gold'),
    glowSprite: createRadialSprite([
      [0, 'rgba(255, 244, 205, 1.0)'],
      [0.3, 'rgba(255, 198, 110, 0.65)'],
      [0.7, 'rgba(255, 130, 50, 0.16)'],
      [1, 'rgba(255, 100, 30, 0.0)'],
    ]),
    petalSprite: createPetalSprite(),
    mistSprite: createRadialSprite([
      [0, 'rgba(245, 250, 252, 0.42)'],
      [0.45, 'rgba(220, 236, 240, 0.18)'],
      [1, 'rgba(210, 228, 235, 0.0)'],
    ]),
  };
}
