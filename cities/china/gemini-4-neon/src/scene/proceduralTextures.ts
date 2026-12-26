import * as THREE from 'three';
import { hasSystemCjkFont } from './cjkSupport';

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function finalizeTexture(
  canvas: HTMLCanvasElement,
  repeatX = 1,
  repeatY = 1,
  srgb = true
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface FacadeTexturePair {
  map: THREE.CanvasTexture;
  emissiveMap: THREE.CanvasTexture;
}

/**
 * Generates crisp high-detail paired diffuse + emissive architectural facades
 * with fine mullions, balconies, weathering patina, and organically lit rooms.
 */
export function createFacadeTextures(options: {
  seed: number;
  baseColor: string;
  trimColor: string;
  windowBg: string;
  litColors: string[];
  cols: number;
  rows: number;
  litRatio: number;
  style?: 'residential' | 'glass' | 'bayu' | 'commercial';
}): FacadeTexturePair {
  const w = 512;
  const h = 512;
  const [diffCanvas, dCtx] = makeCanvas(w, h);
  const [emCanvas, eCtx] = makeCanvas(w, h);
  const rand = mulberry32(options.seed);

  dCtx.fillStyle = options.baseColor;
  dCtx.fillRect(0, 0, w, h);
  eCtx.fillStyle = '#000000';
  eCtx.fillRect(0, 0, w, h);

  // Subtle vertical humidity streaks & architectural plaster patina
  for (let i = 0; i < 800; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const rw = 3 + rand() * 20;
    const rh = 2 + rand() * 12;
    dCtx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.035)' : 'rgba(18,22,28,0.045)';
    dCtx.fillRect(x, y, rw, rh);
  }

  const cellW = w / options.cols;
  const cellH = h / options.rows;

  // Floor slab bands & subtle shadow lips
  for (let r = 0; r < options.rows; r++) {
    const y = r * cellH;
    dCtx.fillStyle = options.trimColor;
    dCtx.fillRect(0, y, w, options.style === 'glass' ? 3 : 4);
    dCtx.fillStyle = 'rgba(0,0,0,0.16)';
    dCtx.fillRect(0, y + (options.style === 'glass' ? 3 : 4), w, 2);

    if (options.style === 'bayu') {
      dCtx.fillStyle = '#26140c';
      dCtx.fillRect(0, y + cellH * 0.74, w, 4);
    }
  }

  if (options.style === 'glass' || options.style === 'bayu') {
    dCtx.fillStyle = options.trimColor;
    for (let c = 0; c < options.cols; c++) {
      dCtx.fillRect(c * cellW, 0, options.style === 'glass' ? 3 : 5, h);
    }
  }

  // Detailed recessed windows with multi-pane mullions
  for (let r = 0; r < options.rows; r++) {
    for (let c = 0; c < options.cols; c++) {
      const padX = options.style === 'glass' ? 3 : cellW * 0.17;
      const padY = options.style === 'glass' ? 4 : cellH * 0.2;
      const wx = c * cellW + padX;
      const wy = r * cellH + padY;
      const ww = cellW - padX * 2;
      const wh = cellH - padY * (options.style === 'bayu' ? 2.1 : 1.75);

      // Recessed window frame
      dCtx.fillStyle = options.windowBg;
      dCtx.fillRect(wx, wy, ww, wh);

      // Subtle architectural sky reflection gradient
      const grad = dCtx.createLinearGradient(wx, wy, wx, wy + wh);
      grad.addColorStop(0, 'rgba(185,220,245,0.24)');
      grad.addColorStop(0.55, 'rgba(70,100,130,0.10)');
      grad.addColorStop(1, 'rgba(14,22,34,0.22)');
      dCtx.fillStyle = grad;
      dCtx.fillRect(wx + 1, wy + 1, ww - 2, wh - 2);

      // Window cross-mullions for scale realism
      dCtx.strokeStyle = options.style === 'bayu' ? '#331b11' : 'rgba(20,28,36,0.55)';
      dCtx.lineWidth = options.style === 'bayu' ? 2.2 : 1.5;
      dCtx.beginPath();
      dCtx.moveTo(wx + ww * 0.5, wy);
      dCtx.lineTo(wx + ww * 0.5, wy + wh);
      if (options.style === 'bayu' || options.style === 'residential') {
        dCtx.moveTo(wx, wy + wh * 0.52);
        dCtx.lineTo(wx + ww, wy + wh * 0.52);
      }
      dCtx.stroke();

      // Organic lit room warmth (with subtle curtain/blind variation)
      if (rand() < options.litRatio) {
        const col = options.litColors[Math.floor(rand() * options.litColors.length)];
        const partial = rand() < 0.28 ? 0.55 : 1.0;
        eCtx.fillStyle = col;
        eCtx.fillRect(wx + 2, wy + 2, ww - 4, (wh - 4) * partial);

        // Draw crisp dark mullions over the lit emissive panes too!
        eCtx.strokeStyle = options.style === 'bayu' ? '#241008' : '#121820';
        eCtx.lineWidth = options.style === 'bayu' ? 2.6 : 1.8;
        eCtx.beginPath();
        eCtx.moveTo(wx + ww * 0.5, wy);
        eCtx.lineTo(wx + ww * 0.5, wy + wh);
        eCtx.moveTo(wx, wy + wh * 0.52);
        eCtx.lineTo(wx + ww, wy + wh * 0.52);
        eCtx.stroke();

        dCtx.fillStyle = col;
        dCtx.globalAlpha = 0.24;
        dCtx.fillRect(wx + 2, wy + 2, ww - 4, (wh - 4) * partial);
        dCtx.globalAlpha = 1;
      }

      // Tiny Chongqing AC outdoor unit & balcony sill on residential towers
      if (options.style === 'residential') {
        dCtx.fillStyle = 'rgba(235,232,224,0.65)';
        dCtx.fillRect(wx - 2, wy + wh, ww + 4, 3);
        if (rand() < 0.34) {
          dCtx.fillStyle = '#cfd4cf';
          dCtx.fillRect(wx + ww + 2, wy + wh * 0.44, Math.max(4, padX * 0.62), wh * 0.42);
        }
      }
    }
  }

  return {
    map: finalizeTexture(diffCanvas, 1, 1, true),
    emissiveMap: finalizeTexture(emCanvas, 1, 1, true),
  };
}

/**
 * Generates crisp illuminated signboards — uses real Chinese calligraphy when the OS has
 * CJK fonts, and automatically falls back to ornate Art-Deco English/Pinyin + geometric
 * traditional Chinese lattice emblems when CJK fonts are absent (ZERO tofu boxes ever!).
 */
export function createSignTexture(options: {
  text: string;
  fallbackText?: string;
  subtext?: string;
  bg: string;
  border: string;
  textColor: string;
  vertical?: boolean;
  width?: number;
  height?: number;
}): THREE.CanvasTexture {
  const cjk = hasSystemCjkFont();
  const displayPrimary = cjk
    ? options.text
    : options.fallbackText ?? deriveLatinFallback(options.text);

  const w = options.width ?? (options.vertical ? 128 : 512);
  const h = options.height ?? (options.vertical ? 384 : 160);
  const [canvas, ctx] = makeCanvas(w, h);

  ctx.fillStyle = options.bg;
  ctx.fillRect(0, 0, w, h);

  const grad = ctx.createRadialGradient(
    w * 0.5,
    h * 0.5,
    10,
    w * 0.5,
    h * 0.5,
    Math.max(w, h) * 0.65
  );
  grad.addColorStop(0, 'rgba(255,240,200,0.18)');
  grad.addColorStop(1, 'rgba(0,0,0,0.28)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Traditional Chinese plaque double-frame with decorative corner fretwork (回纹)
  ctx.strokeStyle = options.border;
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, w - 16, h - 16);
  ctx.lineWidth = 2;
  ctx.strokeRect(16, 16, w - 32, h - 32);

  // Corner fretwork accents
  const cs = 14;
  ctx.lineWidth = 3;
  const corners = [
    [16, 16, 1, 1],
    [w - 16, 16, -1, 1],
    [16, h - 16, 1, -1],
    [w - 16, h - 16, -1, -1],
  ];
  for (const [cx, cy, dx, dy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx + dx * cs, cy);
    ctx.lineTo(cx + dx * cs, cy + dy * cs);
    ctx.lineTo(cx, cy + dy * cs);
    ctx.stroke();
  }

  ctx.fillStyle = options.textColor;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = options.textColor;
  ctx.shadowBlur = 9;

  if (options.vertical) {
    if (cjk) {
      const chars = Array.from(displayPrimary);
      const fontSize = Math.min(70, Math.floor((h - 60) / Math.max(chars.length, 1)));
      ctx.font = `700 ${fontSize}px "Songti SC", "Noto Serif SC", "PingFang SC", serif`;
      const step = (h - 56) / Math.max(chars.length, 1);
      chars.forEach((ch, idx) => {
        ctx.fillText(ch, w * 0.5, 28 + step * (idx + 0.5));
      });
    } else {
      // Crisp rotated vertical neon lettering on non-CJK systems
      ctx.save();
      ctx.translate(w * 0.5, h * 0.5);
      ctx.rotate(-Math.PI / 2);
      const fontSize = Math.min(44, Math.floor((h - 64) / Math.max(displayPrimary.length * 0.62, 1)));
      ctx.font = `700 ${fontSize}px Georgia, "Times New Roman", serif`;
      ctx.fillText(displayPrimary, 0, 0);
      ctx.restore();
    }
  } else {
    const hasSub = Boolean(options.subtext);
    const maxLen = Math.max(displayPrimary.length, 4);
    const fontSize = cjk
      ? hasSub
        ? Math.floor(h * 0.4)
        : Math.floor(h * 0.48)
      : Math.min(Math.floor(h * 0.34), Math.floor((w - 76) / (maxLen * 0.64)));

    ctx.font = cjk
      ? `700 ${fontSize}px "Songti SC", "Noto Serif SC", "PingFang SC", serif`
      : `700 ${fontSize}px Georgia, "Times New Roman", serif`;
    ctx.fillText(displayPrimary, w * 0.5, hasSub ? h * 0.42 : h * 0.52);

    if (options.subtext) {
      ctx.shadowBlur = 3;
      ctx.font = `600 ${Math.floor(h * 0.165)}px Inter, Arial, sans-serif`;
      ctx.fillStyle = options.border;
      ctx.fillText(options.subtext, w * 0.5, h * 0.78);
    }
  }

  return finalizeTexture(canvas, 1, 1, true);
}

function deriveLatinFallback(cn: string): string {
  const clean = cn.replace(/\s+/g, '');
  const map: Record<string, string> = {
    洪崖洞: 'HONGYADONG',
    巴渝吊脚楼: 'BAYU STILTS',
    李子坝站: 'LIZIBA',
    朝天门: 'CHAOTIANMEN',
    长江索道: 'CABLEWAY',
    解放碑: 'JIEFANGBEI',
    山城夜市: 'NIGHT MARKET',
    重百大楼: 'CHONGQING',
    雾都印象: 'MIST CITY',
    山城茶馆: 'TEAHOUSE',
    '老火锅·九宫格': 'OLD HOTPOT',
    重庆火锅: 'HOTPOT',
    重庆小面: 'XIAOMIAN',
  };
  return map[clean] ?? 'CHONGQING';
}

/**
 * Dark Chinese clay roof tiles (青瓦) procedural texture
 */
export function createRoofTileTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#222831';
  ctx.fillRect(0, 0, 256, 256);

  const cols = 12;
  const rows = 10;
  const cw = 256 / cols;
  const rh = 256 / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c * cw;
      const y = r * rh;
      const g = ctx.createLinearGradient(x, y, x + cw, y);
      g.addColorStop(0, '#181c23');
      g.addColorStop(0.45, '#3b4452');
      g.addColorStop(1, '#171b22');
      ctx.fillStyle = g;
      ctx.fillRect(x, y, cw - 1, rh - 1);

      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.fillRect(x, y + rh - 3, cw, 3);
    }
  }
  return finalizeTexture(canvas, 2, 2, true);
}

/**
 * Warm weathered mossy Chongqing limestone wall texture
 */
export function createStoneWallTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 512);
  const rand = mulberry32(4201);
  ctx.fillStyle = '#6c6f69';
  ctx.fillRect(0, 0, 512, 512);

  const rows = 16;
  const rh = 512 / rows;
  for (let r = 0; r < rows; r++) {
    let x = -(rand() * 32);
    while (x < 512) {
      const bw = 38 + rand() * 54;
      const shade = 114 + Math.floor(rand() * 44);
      const warm = Math.floor(rand() * 14);
      ctx.fillStyle = `rgb(${shade + warm}, ${shade + 6}, ${shade - 2})`;
      ctx.fillRect(x + 2, r * rh + 2, bw - 3, rh - 3);

      // Subtropical Chongqing moss in stone joints
      if (rand() < 0.36) {
        ctx.fillStyle = `rgba(62, 114, 66, ${0.32 + rand() * 0.38})`;
        ctx.fillRect(x, r * rh + rh - 5, bw * (0.42 + rand() * 0.48), 5);
      }
      x += bw;
    }
  }
  return finalizeTexture(canvas, 3, 2, true);
}

export function createRoadTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#2d3138';
  ctx.fillRect(0, 0, 256, 256);

  const rand = mulberry32(991);
  for (let i = 0; i < 900; i++) {
    const v = 38 + Math.floor(rand() * 24);
    ctx.fillStyle = `rgb(${v},${v + 1},${v + 4})`;
    ctx.fillRect(rand() * 256, rand() * 256, 2, 2);
  }

  ctx.fillStyle = 'rgba(235,235,230,0.65)';
  ctx.fillRect(14, 0, 5, 256);
  ctx.fillRect(237, 0, 5, 256);

  ctx.fillStyle = '#ebb93b';
  for (let y = 12; y < 256; y += 52) {
    ctx.fillRect(125, y, 6, 28);
  }
  return finalizeTexture(canvas, 1, 8, true);
}

export function createWalnutWoodTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 256);
  ctx.fillStyle = '#2b1b12';
  ctx.fillRect(0, 0, 512, 256);

  const rand = mulberry32(7731);
  for (let y = 0; y < 256; y++) {
    const wave = Math.sin(y * 0.09) * 0.5 + Math.sin(y * 0.27 + 1.3) * 0.3;
    const base = 40 + Math.floor(wave * 11 + rand() * 6);
    ctx.fillStyle = `rgb(${base + 16}, ${Math.floor(base * 0.74)}, ${Math.floor(base * 0.46)})`;
    ctx.fillRect(0, y, 512, 1);
  }
  for (let i = 0; i < 360; i++) {
    ctx.fillStyle = 'rgba(18, 9, 4, 0.26)';
    ctx.fillRect(rand() * 512, rand() * 256, 24 + rand() * 80, 1.5);
  }
  return finalizeTexture(canvas, 2, 1, true);
}

/**
 * Engraved brushed-brass museum diorama nameplate (zero tofu on every OS!)
 */
export function createBrassPlaqueTexture(): THREE.CanvasTexture {
  const cjk = hasSystemCjkFont();
  const [canvas, ctx] = makeCanvas(1024, 192);
  const grad = ctx.createLinearGradient(0, 0, 1024, 192);
  grad.addColorStop(0, '#9e7c3e');
  grad.addColorStop(0.28, '#e3c378');
  grad.addColorStop(0.55, '#c29d52');
  grad.addColorStop(0.82, '#e8cb86');
  grad.addColorStop(1, '#8d6c32');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 192);

  for (let y = 0; y < 192; y += 2) {
    ctx.fillStyle = y % 4 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(40,25,8,0.06)';
    ctx.fillRect(0, y, 1024, 1);
  }

  ctx.strokeStyle = '#3b2910';
  ctx.lineWidth = 4;
  ctx.strokeRect(14, 14, 996, 164);
  ctx.lineWidth = 1.5;
  ctx.strokeRect(22, 22, 980, 148);

  const rivets = [
    [38, 38],
    [986, 38],
    [38, 154],
    [986, 154],
  ];
  for (const [rx, ry] of rivets) {
    ctx.beginPath();
    ctx.arc(rx, ry, 7, 0, Math.PI * 2);
    ctx.fillStyle = '#5c4119';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(rx - 1.5, ry - 1.5, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#ebd396';
    ctx.fill();
  }

  ctx.fillStyle = '#2a1c09';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if (cjk) {
    ctx.font = '700 56px "Songti SC", "Noto Serif SC", Georgia, serif';
    ctx.fillText('重  庆  ·  C H O N G Q I N G', 512, 78);
    ctx.font = '600 24px Inter, -apple-system, sans-serif';
    ctx.fillStyle = '#3d2a0f';
    ctx.fillText('THE 8D MOUNTAIN CITY  —  山 城 微 缩  ·  29°33′N 106°33′E', 512, 136);
  } else {
    ctx.font = '700 60px Georgia, "Times New Roman", serif';
    ctx.fillText('C H O N G Q I N G', 512, 76);
    ctx.font = '600 24px Inter, Arial, sans-serif';
    ctx.fillStyle = '#3d2a0f';
    ctx.fillText('THE 8D MOUNTAIN CITY  ·  TWO RIVERS DIORAMA  ·  29°33′N 106°33′E', 512, 136);
  }

  return finalizeTexture(canvas, 1, 1, true);
}

export function createClockFaceTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#f8f2e2';
  ctx.beginPath();
  ctx.arc(128, 128, 120, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#302b24';
  ctx.lineWidth = 8;
  ctx.stroke();

  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.strokeStyle = '#24201a';
    ctx.lineWidth = i % 3 === 0 ? 6 : 3;
    ctx.beginPath();
    ctx.moveTo(128 + Math.cos(a) * 86, 128 + Math.sin(a) * 86);
    ctx.lineTo(128 + Math.cos(a) * 106, 128 + Math.sin(a) * 106);
    ctx.stroke();
  }

  ctx.strokeStyle = '#181612';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(128, 128);
  ctx.lineTo(128 - 44, 128 + 38);
  ctx.stroke();

  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(128, 128);
  ctx.lineTo(128 - 72, 128 - 22);
  ctx.stroke();

  ctx.fillStyle = '#b93626';
  ctx.beginPath();
  ctx.arc(128, 128, 8, 0, Math.PI * 2);
  ctx.fill();

  return finalizeTexture(canvas, 1, 1, true);
}
