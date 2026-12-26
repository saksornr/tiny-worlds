import * as THREE from 'three';

function createSeededRandom(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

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
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 8;
  if (srgb) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.needsUpdate = true;
  return tex;
}

class ProceduralTextureBank {
  private cache = new Map<string, THREE.CanvasTexture>();

  private cached(key: string, builder: () => THREE.CanvasTexture): THREE.CanvasTexture {
    const existing = this.cache.get(key);
    if (existing) return existing;
    const built = builder();
    this.cache.set(key, built);
    return built;
  }

  getStucco(hexColor: string, seed = 1): THREE.CanvasTexture {
    return this.cached(`stucco_${hexColor}_${seed}`, () => {
      const [canvas, ctx] = makeCanvas(256, 256);
      const rand = createSeededRandom(seed * 911);
      const base = new THREE.Color(hexColor);
      const r0 = Math.round(base.r * 255);
      const g0 = Math.round(base.g * 255);
      const b0 = Math.round(base.b * 255);

      ctx.fillStyle = hexColor;
      ctx.fillRect(0, 0, 256, 256);

      // Warm subtle stucco mottling
      for (let i = 0; i < 650; i++) {
        const x = rand() * 256;
        const y = rand() * 256;
        const rad = 4 + rand() * 22;
        const delta = (rand() - 0.5) * 26;
        const r = Math.min(255, Math.max(0, r0 + delta));
        const g = Math.min(255, Math.max(0, g0 + delta * 0.9));
        const b = Math.min(255, Math.max(0, b0 + delta * 0.8));
        ctx.fillStyle = `rgba(${r | 0},${g | 0},${b | 0},0.13)`;
        ctx.beginPath();
        ctx.arc(x, y, rad, 0, Math.PI * 2);
        ctx.fill();
      }

      // Fine plaster grain
      for (let i = 0; i < 2400; i++) {
        const x = rand() * 256;
        const y = rand() * 256;
        const dark = rand() > 0.5;
        ctx.fillStyle = dark ? 'rgba(55,35,20,0.06)' : 'rgba(255,250,238,0.07)';
        ctx.fillRect(x, y, 2, 2);
      }

      // Subtle humidity weathering near bottom edge
      const grad = ctx.createLinearGradient(0, 190, 0, 256);
      grad.addColorStop(0, 'rgba(60, 42, 28, 0)');
      grad.addColorStop(1, 'rgba(52, 36, 24, 0.22)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 190, 256, 66);

      return finalizeTexture(canvas, 1, 1, true);
    });
  }

  getBrick(baseHex = '#9e4737', mortarHex = '#cfc2b0', repeatX = 2, repeatY = 2): THREE.CanvasTexture {
    return this.cached(`brick_${baseHex}_${mortarHex}_${repeatX}_${repeatY}`, () => {
      const [canvas, ctx] = makeCanvas(256, 256);
      const rand = createSeededRandom(4207);
      const base = new THREE.Color(baseHex);
      const r0 = base.r * 255;
      const g0 = base.g * 255;
      const b0 = base.b * 255;

      ctx.fillStyle = mortarHex;
      ctx.fillRect(0, 0, 256, 256);

      const rows = 16;
      const cols = 8;
      const rowH = 256 / rows;
      const colW = 256 / cols;

      for (let row = 0; row < rows; row++) {
        const offset = (row % 2) * (colW * 0.5);
        for (let col = -1; col <= cols; col++) {
          const x = col * colW + offset;
          const y = row * rowH;
          const v = (rand() - 0.5) * 34;
          const warm = (rand() - 0.5) * 16;
          const r = Math.min(255, Math.max(0, r0 + v + warm));
          const g = Math.min(255, Math.max(0, g0 + v * 0.7));
          const b = Math.min(255, Math.max(0, b0 + v * 0.6));
          ctx.fillStyle = `rgb(${r | 0},${g | 0},${b | 0})`;
          ctx.fillRect(x + 1.5, y + 1.5, colW - 3, rowH - 3);
        }
      }

      // Subtle patina
      const grad = ctx.createLinearGradient(0, 200, 0, 256);
      grad.addColorStop(0, 'rgba(30,20,15,0)');
      grad.addColorStop(1, 'rgba(30,20,15,0.2)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 200, 256, 56);

      return finalizeTexture(canvas, repeatX, repeatY, true);
    });
  }

  getCobblestone(repeatX = 10, repeatY = 3): THREE.CanvasTexture {
    return this.cached(`cobble_${repeatX}_${repeatY}`, () => {
      const [canvas, ctx] = makeCanvas(256, 256);
      const rand = createSeededRandom(1337);

      ctx.fillStyle = '#5c544b';
      ctx.fillRect(0, 0, 256, 256);

      const rows = 12;
      const cols = 10;
      const rh = 256 / rows;
      const cw = 256 / cols;

      for (let r = 0; r < rows; r++) {
        const off = (r % 2) * (cw * 0.5);
        for (let c = -1; c <= cols; c++) {
          const x = c * cw + off;
          const y = r * rh;
          const tone = 104 + (rand() - 0.5) * 36;
          const warmth = (rand() - 0.4) * 18;
          ctx.fillStyle = `rgb(${(tone + warmth) | 0}, ${(tone + warmth * 0.4) | 0}, ${(tone - warmth * 0.35) | 0})`;
          ctx.beginPath();
          ctx.roundRect(x + 2, y + 2, cw - 4, rh - 4, 4);
          ctx.fill();

          // Subtle top highlight
          ctx.fillStyle = 'rgba(255,248,236,0.12)';
          ctx.fillRect(x + 4, y + 3, cw - 8, 2);
        }
      }

      return finalizeTexture(canvas, repeatX, repeatY, true);
    });
  }

  getFlagstone(repeatX = 8, repeatY = 8): THREE.CanvasTexture {
    return this.cached(`flagstone_${repeatX}_${repeatY}`, () => {
      const [canvas, ctx] = makeCanvas(256, 256);
      const rand = createSeededRandom(8842);
      ctx.fillStyle = '#797165';
      ctx.fillRect(0, 0, 256, 256);

      const n = 4;
      const step = 256 / n;
      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          const x = c * step;
          const y = r * step;
          const base = 178 + (rand() - 0.5) * 24;
          ctx.fillStyle = `rgb(${(base + 8) | 0}, ${(base + 3) | 0}, ${(base - 9) | 0})`;
          ctx.fillRect(x + 2, y + 2, step - 4, step - 4);
          for (let s = 0; s < 30; s++) {
            ctx.fillStyle = rand() > 0.5 ? 'rgba(85,75,60,0.08)' : 'rgba(255,250,235,0.09)';
            ctx.fillRect(x + 3 + rand() * (step - 6), y + 3 + rand() * (step - 6), 3, 3);
          }
        }
      }

      return finalizeTexture(canvas, repeatX, repeatY, true);
    });
  }

  getAsphalt(repeatX = 16, repeatY = 2): THREE.CanvasTexture {
    return this.cached(`asphalt_${repeatX}_${repeatY}`, () => {
      const [canvas, ctx] = makeCanvas(256, 256);
      const rand = createSeededRandom(909);
      ctx.fillStyle = '#474548';
      ctx.fillRect(0, 0, 256, 256);

      for (let i = 0; i < 4200; i++) {
        const x = rand() * 256;
        const y = rand() * 256;
        const v = 56 + rand() * 44;
        ctx.fillStyle = `rgba(${v | 0},${v | 0},${(v + 3) | 0},0.35)`;
        ctx.fillRect(x, y, 2, 2);
      }

      // Faint longitudinal tire polish bands
      ctx.fillStyle = 'rgba(30,29,33,0.18)';
      ctx.fillRect(0, 44, 256, 36);
      ctx.fillRect(0, 176, 256, 36);

      return finalizeTexture(canvas, repeatX, repeatY, true);
    });
  }

  getWoodPlanks(baseHex = '#7c573c', grainHex = '#523622', repeatX = 12, repeatY = 2): THREE.CanvasTexture {
    return this.cached(`wood_${baseHex}_${grainHex}_${repeatX}_${repeatY}`, () => {
      const [canvas, ctx] = makeCanvas(256, 256);
      const rand = createSeededRandom(3141);
      ctx.fillStyle = baseHex;
      ctx.fillRect(0, 0, 256, 256);

      const planks = 8;
      const ph = 256 / planks;
      const base = new THREE.Color(baseHex);
      const r0 = base.r * 255;
      const g0 = base.g * 255;
      const b0 = base.b * 255;

      for (let p = 0; p < planks; p++) {
        const y = p * ph;
        const v = (rand() - 0.5) * 26;
        ctx.fillStyle = `rgb(${Math.min(255, Math.max(0, r0 + v)) | 0}, ${Math.min(255, Math.max(0, g0 + v * 0.85)) | 0}, ${Math.min(255, Math.max(0, b0 + v * 0.7)) | 0})`;
        ctx.fillRect(0, y + 1, 256, ph - 2);

        ctx.strokeStyle = grainHex;
        ctx.globalAlpha = 0.25;
        for (let g = 0; g < 6; g++) {
          ctx.beginPath();
          const gy = y + 3 + rand() * (ph - 6);
          ctx.moveTo(0, gy);
          ctx.bezierCurveTo(85, gy + (rand() - 0.5) * 4, 170, gy + (rand() - 0.5) * 4, 256, gy);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;

        // Plank seam
        ctx.fillStyle = 'rgba(20,12,8,0.55)';
        ctx.fillRect(0, y, 256, 1.5);
      }

      return finalizeTexture(canvas, repeatX, repeatY, true);
    });
  }

  getSlateRoof(baseHex = '#495868', repeatX = 4, repeatY = 3): THREE.CanvasTexture {
    return this.cached(`slate_${baseHex}_${repeatX}_${repeatY}`, () => {
      const [canvas, ctx] = makeCanvas(256, 256);
      const rand = createSeededRandom(7331);
      const base = new THREE.Color(baseHex);
      const r0 = base.r * 255;
      const g0 = base.g * 255;
      const b0 = base.b * 255;

      ctx.fillStyle = baseHex;
      ctx.fillRect(0, 0, 256, 256);

      const rows = 12;
      const cols = 8;
      const rh = 256 / rows;
      const cw = 256 / cols;

      for (let r = 0; r < rows; r++) {
        const off = (r % 2) * (cw * 0.5);
        for (let c = -1; c <= cols; c++) {
          const x = c * cw + off;
          const y = r * rh;
          const d = (rand() - 0.5) * 24;
          ctx.fillStyle = `rgb(${Math.min(255, Math.max(0, r0 + d)) | 0}, ${Math.min(255, Math.max(0, g0 + d)) | 0}, ${Math.min(255, Math.max(0, b0 + d * 1.1)) | 0})`;
          ctx.fillRect(x + 1, y + 1, cw - 2, rh - 2);
          ctx.fillStyle = 'rgba(18,22,28,0.38)';
          ctx.fillRect(x, y + rh - 2, cw, 2);
        }
      }

      return finalizeTexture(canvas, repeatX, repeatY, true);
    });
  }

  getWroughtIronFiligree(): THREE.CanvasTexture {
    return this.cached('iron_filigree', () => {
      const [canvas, ctx] = makeCanvas(256, 128);
      ctx.clearRect(0, 0, 256, 128);

      const iron = '#191d22';
      ctx.strokeStyle = iron;
      ctx.fillStyle = iron;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Top and bottom solid iron bars
      ctx.fillRect(0, 4, 256, 9);
      ctx.fillRect(0, 114, 256, 10);
      ctx.fillRect(0, 22, 256, 4);
      ctx.fillRect(0, 102, 256, 4);

      // Ornate French Quarter repeating scroll panels (4 bays)
      const bays = 4;
      const bw = 256 / bays;
      for (let i = 0; i < bays; i++) {
        const x0 = i * bw;
        const cx = x0 + bw * 0.5;
        const cy = 64;

        // Vertical framing bars
        ctx.fillRect(x0 - 2.5, 6, 5, 114);

        // Top little rings between top bars
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(x0 + bw * 0.25, 15, 4.5, 0, Math.PI * 2);
        ctx.arc(x0 + bw * 0.75, 15, 4.5, 0, Math.PI * 2);
        ctx.stroke();

        // Central diamond + C-scrolls
        ctx.lineWidth = 4.2;
        ctx.beginPath();
        ctx.moveTo(cx, 27);
        ctx.lineTo(x0 + bw - 9, cy);
        ctx.lineTo(cx, 100);
        ctx.lineTo(x0 + 9, cy);
        ctx.closePath();
        ctx.stroke();

        // Inner oval rosette
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.ellipse(cx, cy, 11, 18, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Corner S-scrolls
        ctx.lineWidth = 3.4;
        const corners: [number, number][] = [
          [x0 + 11, 35],
          [x0 + bw - 11, 35],
          [x0 + 11, 92],
          [x0 + bw - 11, 92],
        ];
        for (const [sx, sy] of corners) {
          ctx.beginPath();
          ctx.arc(sx, sy, 7.5, 0, Math.PI * 1.65);
          ctx.stroke();
        }

        // Center fleur dot
        ctx.beginPath();
        ctx.arc(cx, cy, 4.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillRect(253.5, 6, 5, 114);

      const tex = finalizeTexture(canvas, 1, 1, true);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      return tex;
    });
  }

  getAwningStripes(colorA: string, colorB: string, stripeCount = 12): THREE.CanvasTexture {
    return this.cached(`awning_${colorA}_${colorB}_${stripeCount}`, () => {
      const [canvas, ctx] = makeCanvas(256, 128);
      const sw = 256 / stripeCount;
      for (let i = 0; i < stripeCount; i++) {
        ctx.fillStyle = i % 2 === 0 ? colorA : colorB;
        ctx.fillRect(i * sw, 0, sw + 0.5, 128);
      }

      // Subtle canvas weave & soft bottom shadow
      ctx.fillStyle = 'rgba(0,0,0,0.06)';
      for (let y = 0; y < 128; y += 4) {
        ctx.fillRect(0, y, 256, 1);
      }
      const grad = ctx.createLinearGradient(0, 96, 0, 128);
      grad.addColorStop(0, 'rgba(0,0,0,0)');
      grad.addColorStop(1, 'rgba(0,0,0,0.18)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 96, 256, 32);

      const tex = finalizeTexture(canvas, 1, 1, true);
      tex.wrapT = THREE.ClampToEdgeWrapping;
      return tex;
    });
  }

  getWindowGlass(warmTone = '#ffd285', seed = 1): { map: THREE.CanvasTexture; emissive: THREE.CanvasTexture } {
    const key = `win_${warmTone}_${seed}`;
    const map = this.cached(`${key}_map`, () => {
      const [canvas, ctx] = makeCanvas(128, 192);
      const rand = createSeededRandom(seed * 733);

      // Dark reflective glass base
      const grad = ctx.createLinearGradient(0, 0, 0, 192);
      grad.addColorStop(0, '#2a3c4d');
      grad.addColorStop(0.55, '#1d2935');
      grad.addColorStop(1, '#312b28');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 128, 192);

      // Subtle interior curtain hint
      ctx.fillStyle = 'rgba(248, 236, 214, 0.17)';
      ctx.beginPath();
      ctx.moveTo(6, 6);
      ctx.quadraticCurveTo(36, 75, 16, 186);
      ctx.lineTo(6, 186);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(122, 6);
      ctx.quadraticCurveTo(92, 75, 112, 186);
      ctx.lineTo(122, 186);
      ctx.closePath();
      ctx.fill();

      // Subtle glass sheen diagonal
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.beginPath();
      ctx.moveTo(14, 14);
      ctx.lineTo(54, 14);
      ctx.lineTo(14, 96);
      ctx.closePath();
      ctx.fill();

      // Cream wooden mullions (French panes)
      ctx.fillStyle = '#efe5d2';
      ctx.fillRect(0, 0, 128, 9);
      ctx.fillRect(0, 183, 128, 9);
      ctx.fillRect(0, 0, 9, 192);
      ctx.fillRect(119, 0, 9, 192);
      ctx.fillRect(61, 0, 6, 192);
      ctx.fillRect(0, 62, 128, 5);
      ctx.fillRect(0, 124, 128, 5);

      if (rand() > 0.6) {
        // Arched transom accent line
        ctx.fillRect(0, 32, 128, 4);
      }

      const tex = finalizeTexture(canvas, 1, 1, true);
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      return tex;
    });

    const emissive = this.cached(`${key}_emissive`, () => {
      const [canvas, ctx] = makeCanvas(128, 192);
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, 128, 192);

      // Warm cozy lamp glow concentrated in lower-middle interior
      const rad = ctx.createRadialGradient(64, 118, 8, 64, 108, 88);
      rad.addColorStop(0, '#fff4cf');
      rad.addColorStop(0.45, warmTone);
      rad.addColorStop(1, '#4a2407');
      ctx.fillStyle = rad;
      ctx.fillRect(9, 9, 110, 174);

      // Mask mullions dark so frame silhouettes cleanly against glow
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, 128, 9);
      ctx.fillRect(0, 183, 128, 9);
      ctx.fillRect(0, 0, 9, 192);
      ctx.fillRect(119, 0, 9, 192);
      ctx.fillRect(61, 0, 6, 192);
      ctx.fillRect(0, 62, 128, 5);
      ctx.fillRect(0, 124, 128, 5);

      const tex = finalizeTexture(canvas, 1, 1, true);
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      return tex;
    });

    return { map, emissive };
  }

  getClockFace(): THREE.CanvasTexture {
    return this.cached('cathedral_clock', () => {
      const [canvas, ctx] = makeCanvas(256, 256);
      ctx.clearRect(0, 0, 256, 256);

      ctx.fillStyle = '#f8f0dc';
      ctx.beginPath();
      ctx.arc(128, 128, 120, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#c89b3c';
      ctx.lineWidth = 10;
      ctx.stroke();

      ctx.strokeStyle = '#23201c';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(128, 128, 104, 0, Math.PI * 2);
      ctx.stroke();

      // 12 hour ticks
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ctx.save();
        ctx.translate(128, 128);
        ctx.rotate(a);
        ctx.fillStyle = '#1e1b18';
        ctx.fillRect(-3.5, -98, 7, i % 3 === 0 ? 22 : 14);
        ctx.restore();
      }

      // Hands (classic golden-hour 5:10!)
      ctx.strokeStyle = '#1b1714';
      ctx.lineCap = 'round';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(128, 128);
      ctx.lineTo(128 + Math.cos(Math.PI * 0.36) * 56, 128 + Math.sin(Math.PI * 0.36) * 56);
      ctx.stroke();

      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(128, 128);
      ctx.lineTo(128 + Math.cos(-Math.PI * 0.17) * 82, 128 + Math.sin(-Math.PI * 0.17) * 82);
      ctx.stroke();

      ctx.fillStyle = '#c89b3c';
      ctx.beginPath();
      ctx.arc(128, 128, 9, 0, Math.PI * 2);
      ctx.fill();

      const tex = finalizeTexture(canvas, 1, 1, true);
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      return tex;
    });
  }

  getSign(
    key: string,
    title: string,
    subtitle: string | null,
    bgColor: string,
    fgColor: string,
    accentColor: string,
    w = 512,
    h = 160
  ): THREE.CanvasTexture {
    return this.cached(`sign_${key}`, () => {
      const [canvas, ctx] = makeCanvas(w, h);
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, w, h);

      // Ornate border
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 8;
      ctx.strokeRect(8, 8, w - 16, h - 16);
      ctx.lineWidth = 2.5;
      ctx.strokeRect(18, 18, w - 36, h - 36);

      ctx.fillStyle = fgColor;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      if (subtitle) {
        ctx.font = `700 ${Math.round(h * 0.34)}px Georgia, "Times New Roman", serif`;
        ctx.fillText(title, w / 2, h * 0.41);
        ctx.fillStyle = accentColor;
        ctx.font = `600 ${Math.round(h * 0.17)}px -apple-system, BlinkMacSystemFont, sans-serif`;
        ctx.fillText(subtitle, w / 2, h * 0.74);
      } else {
        ctx.font = `800 ${Math.round(h * 0.46)}px Georgia, "Times New Roman", serif`;
        ctx.fillText(title, w / 2, h * 0.52);
      }

      const tex = finalizeTexture(canvas, 1, 1, true);
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      return tex;
    });
  }

  getNeonSign(text: string, glowHex: string, bgHex = '#140e1a'): THREE.CanvasTexture {
    return this.cached(`neon_${text}_${glowHex}`, () => {
      const [canvas, ctx] = makeCanvas(256, 112);
      ctx.fillStyle = bgHex;
      ctx.fillRect(0, 0, 256, 112);

      // Neon outer frame
      ctx.shadowColor = glowHex;
      ctx.shadowBlur = 18;
      ctx.strokeStyle = glowHex;
      ctx.lineWidth = 5;
      ctx.strokeRect(10, 10, 236, 92);

      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `800 ${text.length > 7 ? 34 : 46}px "Trebuchet MS", system-ui, sans-serif`;
      ctx.fillText(text, 128, 59);

      // Double stroke glow
      ctx.strokeStyle = glowHex;
      ctx.lineWidth = 2;
      ctx.strokeText(text, 128, 59);

      const tex = finalizeTexture(canvas, 1, 1, true);
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      return tex;
    });
  }

  getBrassPlaque(): THREE.CanvasTexture {
    return this.cached('brass_plaque', () => {
      const [canvas, ctx] = makeCanvas(1024, 224);

      const grad = ctx.createLinearGradient(0, 0, 1024, 224);
      grad.addColorStop(0, '#9c7834');
      grad.addColorStop(0.28, '#dfc06e');
      grad.addColorStop(0.55, '#b68d3e');
      grad.addColorStop(0.82, '#e4c778');
      grad.addColorStop(1, '#8c692a');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1024, 224);

      // Brushed horizontal grain
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      for (let y = 0; y < 224; y += 3) {
        ctx.fillRect(0, y, 1024, 1);
      }

      // Recessed dark border + corner brass rivets
      ctx.strokeStyle = '#3c2a0d';
      ctx.lineWidth = 7;
      ctx.strokeRect(14, 14, 996, 196);
      ctx.lineWidth = 2.5;
      ctx.strokeRect(26, 26, 972, 172);

      const rivets: [number, number][] = [
        [44, 44],
        [980, 44],
        [44, 180],
        [980, 180],
      ];
      for (const [rx, ry] of rivets) {
        ctx.fillStyle = '#4f3812';
        ctx.beginPath();
        ctx.arc(rx, ry, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f2d98e';
        ctx.beginPath();
        ctx.arc(rx - 2, ry - 2, 3, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#241806';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '700 66px Georgia, "Times New Roman", serif';
      ctx.fillText('NEW ORLEANS · LOUISIANA', 512, 92);

      ctx.fillStyle = '#3b280b';
      ctx.font = '600 32px Georgia, "Times New Roman", serif';
      ctx.fillText('THE FRENCH QUARTER & MISSISSIPPI RIVERFRONT', 512, 158);

      const tex = finalizeTexture(canvas, 1, 1, true);
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      return tex;
    });
  }

  getMiniPainting(variant: number): THREE.CanvasTexture {
    return this.cached(`painting_${variant % 8}`, () => {
      const [canvas, ctx] = makeCanvas(128, 160);
      const v = variant % 8;

      if (v === 0) {
        // Bayou sunset + cypress
        const g = ctx.createLinearGradient(0, 0, 0, 160);
        g.addColorStop(0, '#f59c42');
        g.addColorStop(0.55, '#e85d56');
        g.addColorStop(1, '#312548');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 128, 160);
        ctx.fillStyle = '#fff0b3';
        ctx.beginPath();
        ctx.arc(64, 72, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1d1428';
        ctx.fillRect(0, 108, 128, 52);
        ctx.fillRect(28, 36, 8, 76);
        ctx.beginPath();
        ctx.arc(32, 38, 22, 0, Math.PI * 2);
        ctx.fill();
      } else if (v === 1) {
        // Golden trumpet on indigo jazz background
        ctx.fillStyle = '#1b264f';
        ctx.fillRect(0, 0, 128, 160);
        ctx.fillStyle = '#f2b830';
        ctx.beginPath();
        ctx.moveTo(22, 118);
        ctx.lineTo(86, 52);
        ctx.lineTo(106, 30);
        ctx.lineTo(116, 62);
        ctx.lineTo(92, 62);
        ctx.lineTo(30, 128);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#ff6f61';
        ctx.beginPath();
        ctx.arc(42, 46, 12, 0, Math.PI * 2);
        ctx.fill();
      } else if (v === 2) {
        // St. Louis Cathedral silhouette
        const g = ctx.createLinearGradient(0, 0, 0, 160);
        g.addColorStop(0, '#78b4d8');
        g.addColorStop(1, '#f4d9a6');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 128, 160);
        ctx.fillStyle = '#f6eedc';
        ctx.fillRect(24, 76, 80, 74);
        ctx.fillStyle = '#40566e';
        const spires = [
          [38, 36, 20],
          [64, 16, 26],
          [90, 36, 20],
        ];
        for (const [cx, top, baseW] of spires) {
          ctx.beginPath();
          ctx.moveTo(cx, top);
          ctx.lineTo(cx - baseW / 2, 78);
          ctx.lineTo(cx + baseW / 2, 78);
          ctx.closePath();
          ctx.fill();
        }
      } else if (v === 3) {
        // Magnolia blossom
        ctx.fillStyle = '#294c3e';
        ctx.fillRect(0, 0, 128, 160);
        ctx.fillStyle = '#fff9ee';
        for (let i = 0; i < 6; i++) {
          ctx.save();
          ctx.translate(64, 80);
          ctx.rotate((i * Math.PI) / 3);
          ctx.beginPath();
          ctx.ellipse(0, -24, 14, 28, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        ctx.fillStyle = '#e8b948';
        ctx.beginPath();
        ctx.arc(64, 80, 11, 0, Math.PI * 2);
        ctx.fill();
      } else if (v === 4) {
        // Red streetcar
        ctx.fillStyle = '#ead8b8';
        ctx.fillRect(0, 0, 128, 160);
        ctx.fillStyle = '#3d6e4c';
        ctx.fillRect(0, 0, 128, 48);
        ctx.fillStyle = '#b42b2b';
        ctx.fillRect(16, 62, 96, 56);
        ctx.fillStyle = '#f8e6b8';
        for (let i = 0; i < 4; i++) ctx.fillRect(24 + i * 21, 72, 15, 22);
        ctx.fillStyle = '#2d2926';
        ctx.fillRect(0, 118, 128, 42);
      } else if (v === 5) {
        // Fleur-de-lis on Creole gold
        ctx.fillStyle = '#48285c';
        ctx.fillRect(0, 0, 128, 160);
        ctx.fillStyle = '#ebc046';
        ctx.beginPath();
        ctx.ellipse(64, 58, 13, 36, 0, 0, Math.PI * 2);
        ctx.ellipse(36, 78, 12, 26, -0.5, 0, Math.PI * 2);
        ctx.ellipse(92, 78, 12, 26, 0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(36, 98, 56, 10);
        ctx.fillRect(57, 94, 14, 34);
      } else if (v === 6) {
        // Blue dog homage on warm coral
        ctx.fillStyle = '#e5886c';
        ctx.fillRect(0, 0, 128, 160);
        ctx.fillStyle = '#2c66a8';
        ctx.beginPath();
        ctx.arc(64, 86, 32, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(36, 68);
        ctx.lineTo(30, 26);
        ctx.lineTo(54, 58);
        ctx.moveTo(92, 68);
        ctx.lineTo(98, 26);
        ctx.lineTo(74, 58);
        ctx.fill();
        ctx.fillStyle = '#ffd94a';
        ctx.beginPath();
        ctx.arc(52, 80, 6, 0, Math.PI * 2);
        ctx.arc(76, 80, 6, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Paddlewheel steamboat
        ctx.fillStyle = '#5f94a8';
        ctx.fillRect(0, 0, 128, 100);
        ctx.fillStyle = '#2f5d6b';
        ctx.fillRect(0, 100, 128, 60);
        ctx.fillStyle = '#fcf8f0';
        ctx.fillRect(22, 68, 76, 32);
        ctx.fillStyle = '#cf372e';
        ctx.beginPath();
        ctx.arc(102, 88, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1e1c1b';
        ctx.fillRect(36, 30, 8, 40);
        ctx.fillRect(50, 30, 8, 40);
      }

      const tex = finalizeTexture(canvas, 1, 1, true);
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      return tex;
    });
  }

  getSoftGlow(): THREE.CanvasTexture {
    return this.cached('soft_glow', () => {
      const [canvas, ctx] = makeCanvas(128, 128);
      const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(0.28, 'rgba(255,245,220,0.75)');
      grad.addColorStop(0.65, 'rgba(255,220,160,0.2)');
      grad.addColorStop(1, 'rgba(255,200,120,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 128, 128);
      const tex = finalizeTexture(canvas, 1, 1, true);
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      return tex;
    });
  }

  getMusicNote(symbol: '♪' | '♫'): THREE.CanvasTexture {
    return this.cached(`note_${symbol}`, () => {
      const [canvas, ctx] = makeCanvas(96, 96);
      ctx.clearRect(0, 0, 96, 96);
      ctx.shadowColor = '#ffd56a';
      ctx.shadowBlur = 12;
      ctx.fillStyle = '#fff3c4';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = 'bold 64px Georgia, serif';
      ctx.fillText(symbol, 48, 52);
      const tex = finalizeTexture(canvas, 1, 1, true);
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      return tex;
    });
  }
}

export const textures = new ProceduralTextureBank();
