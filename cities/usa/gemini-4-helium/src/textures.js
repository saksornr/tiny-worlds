import * as THREE from 'three';
import { mulberry32 } from './constants.js';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return { canvas: c, ctx: c.getContext('2d') };
}

function finalizeTexture(canvas, { repeatX = 1, repeatY = 1, srgb = true, clamp = false, mipmaps = true } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  tex.wrapT = clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = 8;
  tex.generateMipmaps = mipmaps;
  tex.needsUpdate = true;
  return tex;
}

// Create a rich library of cached procedural CanvasTextures
export function createTextureLibrary() {
  const rng = mulberry32(1718); // Founding year of New Orleans!
  const lib = {};

  // 1. Cast-iron lace balcony filigree (alpha cutout!)
  {
    const { canvas, ctx } = makeCanvas(512, 256);
    ctx.clearRect(0, 0, 512, 256);
    const stroke = '#1b1f24';
    ctx.strokeStyle = stroke;
    ctx.fillStyle = stroke;

    // Top & bottom rails
    ctx.fillRect(0, 8, 512, 14);
    ctx.fillRect(0, 32, 512, 6);
    ctx.fillRect(0, 224, 512, 10);
    ctx.fillRect(0, 240, 512, 14);

    // Repeating oak-leaf & fleur-de-lis iron panels
    const cols = 4;
    const cw = 512 / cols;
    for (let i = 0; i < cols; i++) {
      const cx = i * cw + cw * 0.5;
      // Vertical divider posts
      ctx.fillRect(i * cw - 4, 10, 8, 240);
      ctx.fillRect(i * cw + cw - 4, 10, 8, 240);

      // Outer S-scroll arches
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(i * cw + 14, 226);
      ctx.bezierCurveTo(i * cw + 10, 120, cx - 10, 62, cx, 42);
      ctx.bezierCurveTo(cx + 10, 62, i * cw + cw - 10, 120, i * cw + cw - 14, 226);
      ctx.stroke();

      // Inner opposing heart scrolls
      ctx.lineWidth = 5;
      for (const sgn of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(cx, 220);
        ctx.bezierCurveTo(cx + sgn * 42, 200, cx + sgn * 46, 132, cx + sgn * 16, 114);
        ctx.bezierCurveTo(cx + sgn * 4, 106, cx + sgn * 22, 74, cx + sgn * 38, 86);
        ctx.stroke();

        // Curled volutes near corners
        ctx.beginPath();
        ctx.arc(cx + sgn * 38, 194, 16, 0, Math.PI * 1.6);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx + sgn * 36, 62, 12, 0, Math.PI * 1.7);
        ctx.stroke();
      }

      // Central medallion + fleur-de-lis motif
      ctx.beginPath();
      ctx.arc(cx, 138, 20, 0, Math.PI * 2);
      ctx.lineWidth = 6;
      ctx.stroke();
      // Fleur petals
      ctx.beginPath();
      ctx.moveTo(cx, 104);
      ctx.quadraticCurveTo(cx - 10, 126, cx, 158);
      ctx.quadraticCurveTo(cx + 10, 126, cx, 104);
      ctx.fill();
      for (const sgn of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(cx, 146);
        ctx.quadraticCurveTo(cx + sgn * 24, 140, cx + sgn * 18, 118);
        ctx.quadraticCurveTo(cx + sgn * 8, 132, cx, 140);
        ctx.fill();
      }

      // Small upper filigree rings between top rails
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(cx, 24, 8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx - 32, 24, 7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + 32, 24, 7, 0, Math.PI * 2);
      ctx.stroke();
    }

    lib.ironLace = finalizeTexture(canvas, { repeatX: 2, repeatY: 1 });
  }

  // 2. Jackson Square iron picket fence with spear finials
  {
    const { canvas, ctx } = makeCanvas(256, 256);
    ctx.clearRect(0, 0, 256, 256);
    ctx.fillStyle = '#1b1f24';
    ctx.fillRect(0, 224, 256, 12);
    ctx.fillRect(0, 186, 256, 8);
    ctx.fillRect(0, 62, 256, 9);
    const pickets = 8;
    const step = 256 / pickets;
    for (let i = 0; i < pickets; i++) {
      const x = i * step + step * 0.5;
      ctx.fillRect(x - 3, 38, 6, 200);
      // Gilded spear finial!
      ctx.fillStyle = '#d4ae62';
      ctx.beginPath();
      ctx.moveTo(x, 12);
      ctx.lineTo(x + 6.5, 36);
      ctx.lineTo(x, 46);
      ctx.lineTo(x - 6.5, 36);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#1b1f24';
      // Decorative ring between top & bottom bar
      ctx.strokeStyle = '#1b1f24';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(x + step * 0.5, 48, 7, 0, Math.PI * 2);
      ctx.stroke();
    }
    lib.ironFence = finalizeTexture(canvas, { repeatX: 1, repeatY: 1 });
  }

  // 3. Weathered French Quarter stucco + subtle damp patina
  {
    const { canvas, ctx } = makeCanvas(512, 512);
    ctx.fillStyle = '#e5e0d8';
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 6500; i++) {
      const x = rng() * 512;
      const y = rng() * 512;
      const r = 1 + rng() * 4.5;
      const v = 195 + Math.floor(rng() * 55);
      ctx.fillStyle = `rgba(${v},${v - 2},${v - 6},${0.06 + rng() * 0.08})`;
      ctx.fillRect(x, y, r, r);
    }
    // Subtle plaster mottling
    for (let i = 0; i < 50; i++) {
      const x = rng() * 512;
      const y = rng() * 512;
      const rad = 18 + rng() * 48;
      const grad = ctx.createRadialGradient(x, y, 2, x, y, rad);
      const dark = rng() > 0.5 ? 160 : 245;
      grad.addColorStop(0, `rgba(${dark},${dark - 4},${dark - 8},0.08)`);
      grad.addColorStop(1, 'rgba(220,215,205,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, rad, 0, Math.PI * 2);
      ctx.fill();
    }
    // Subtle bottom weathering gradient
    const bot = ctx.createLinearGradient(0, 340, 0, 512);
    bot.addColorStop(0, 'rgba(85,78,66,0)');
    bot.addColorStop(1, 'rgba(72,66,54,0.22)');
    ctx.fillStyle = bot;
    ctx.fillRect(0, 340, 512, 172);
    lib.stucco = finalizeTexture(canvas, { repeatX: 1, repeatY: 1 });
    lib.stuccoBump = finalizeTexture(canvas, { repeatX: 1, repeatY: 1, srgb: false });
  }

  // 4. Historic red-brown brickwork
  {
    const { canvas, ctx } = makeCanvas(512, 512);
    ctx.fillStyle = '#c8baa8';
    ctx.fillRect(0, 0, 512, 512);
    const rows = 24;
    const cols = 8;
    const bh = 512 / rows;
    const bw = 512 / cols;
    for (let r = 0; r < rows; r++) {
      const off = r % 2 === 0 ? 0 : bw * 0.5;
      for (let c = -1; c <= cols; c++) {
        const tone = rng();
        const rr = Math.floor(148 + (tone - 0.5) * 44);
        const gg = Math.floor(82 + (tone - 0.5) * 28);
        const bb = Math.floor(64 + (tone - 0.5) * 22);
        ctx.fillStyle = `rgb(${rr},${gg},${bb})`;
        ctx.fillRect(c * bw + off + 2, r * bh + 2, bw - 4, bh - 4);
      }
    }
    lib.brick = finalizeTexture(canvas, { repeatX: 2, repeatY: 2 });
  }

  // 5. Cobblestone street texture + bump
  {
    const { canvas, ctx } = makeCanvas(512, 512);
    ctx.fillStyle = '#3b3733';
    ctx.fillRect(0, 0, 512, 512);
    const rows = 20;
    const cols = 12;
    const sh = 512 / rows;
    const sw = 512 / cols;
    for (let r = 0; r < rows; r++) {
      const off = r % 2 === 0 ? 0 : sw * 0.5;
      for (let c = -1; c <= cols; c++) {
        const g = 74 + Math.floor(rng() * 38);
        const warm = Math.floor(rng() * 14);
        ctx.fillStyle = `rgb(${g + warm},${g + Math.floor(warm * 0.5)},${g})`;
        const x = c * sw + off + 2.5;
        const y = r * sh + 2.5;
        ctx.beginPath();
        ctx.roundRect(x, y, sw - 5, sh - 5, 5);
        ctx.fill();
      }
    }
    lib.cobble = finalizeTexture(canvas, { repeatX: 1, repeatY: 1 });
    lib.cobbleBump = finalizeTexture(canvas, { repeatX: 1, repeatY: 1, srgb: false });
  }

  // 6. Sidewalk flagstone (bluestone/slate slabs)
  {
    const { canvas, ctx } = makeCanvas(512, 512);
    ctx.fillStyle = '#8b8378';
    ctx.fillRect(0, 0, 512, 512);
    const n = 4;
    const s = 512 / n;
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        const v = 162 + Math.floor(rng() * 30);
        ctx.fillStyle = `rgb(${v},${v - 5},${v - 14})`;
        ctx.fillRect(c * s + 3, r * s + 3, s - 6, s - 6);
        for (let k = 0; k < 20; k++) {
          ctx.fillStyle = `rgba(90,82,70,${rng() * 0.08})`;
          ctx.fillRect(c * s + rng() * s, r * s + rng() * s, 6 + rng() * 14, 3 + rng() * 8);
        }
      }
    }
    lib.flagstone = finalizeTexture(canvas, { repeatX: 3, repeatY: 3 });
  }

  // 7. Moonwalk timber boardwalk planks
  {
    const { canvas, ctx } = makeCanvas(512, 512);
    ctx.fillStyle = '#5c4330';
    ctx.fillRect(0, 0, 512, 512);
    const planks = 14;
    const ph = 512 / planks;
    for (let i = 0; i < planks; i++) {
      const tone = (rng() - 0.5) * 32;
      ctx.fillStyle = `rgb(${Math.floor(136 + tone)},${Math.floor(104 + tone * 0.78)},${Math.floor(76 + tone * 0.58)})`;
      ctx.fillRect(0, i * ph + 2, 512, ph - 3);
      // Woodgrain streaks
      for (let g = 0; g < 16; g++) {
        ctx.fillStyle = `rgba(55,36,22,${0.06 + rng() * 0.1})`;
        ctx.fillRect(0, i * ph + 3 + rng() * (ph - 5), 512, 1.5);
      }
      // Plank seam
      const seamX = 80 + rng() * 340;
      ctx.fillStyle = 'rgba(42,28,18,0.6)';
      ctx.fillRect(seamX, i * ph + 2, 2, ph - 3);
    }
    lib.boardwalk = finalizeTexture(canvas, { repeatX: 8, repeatY: 1 });
  }

  // 8. Slate roof shingles
  {
    const { canvas, ctx } = makeCanvas(512, 512);
    ctx.fillStyle = '#2d343d';
    ctx.fillRect(0, 0, 512, 512);
    const rows = 18;
    const cols = 12;
    const rh = 512 / rows;
    const cw = 512 / cols;
    for (let r = 0; r < rows; r++) {
      const off = r % 2 === 0 ? 0 : cw * 0.5;
      for (let c = -1; c <= cols; c++) {
        const v = 58 + Math.floor(rng() * 28);
        const blue = Math.floor(rng() * 14);
        ctx.fillStyle = `rgb(${v},${v + 5},${v + 12 + blue})`;
        ctx.fillRect(c * cw + off + 1.5, r * rh + 1.5, cw - 3, rh - 2.5);
      }
    }
    lib.slateRoof = finalizeTexture(canvas, { repeatX: 2, repeatY: 2 });
  }

  // 9. Café du Monde checkered tile floor
  {
    const { canvas, ctx } = makeCanvas(256, 256);
    const n = 8;
    const s = 256 / n;
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        ctx.fillStyle = (r + c) % 2 === 0 ? '#ebe4d2' : '#26332c';
        ctx.fillRect(c * s, r * s, s, s);
      }
    }
    lib.checkerTile = finalizeTexture(canvas, { repeatX: 3, repeatY: 2 });
  }

  // 10. Striped awnings (Café green/white + market variants)
  function makeAwning(colA, colB, scalloped = true) {
    const { canvas, ctx } = makeCanvas(256, 128);
    const stripes = 8;
    const sw = 256 / stripes;
    for (let i = 0; i < stripes; i++) {
      ctx.fillStyle = i % 2 === 0 ? colA : colB;
      ctx.fillRect(i * sw, 0, sw, 118);
      if (scalloped) {
        ctx.beginPath();
        ctx.arc(i * sw + sw * 0.5, 110, sw * 0.5, 0, Math.PI);
        ctx.fill();
      }
    }
    // Subtle fabric fold shade
    const grad = ctx.createLinearGradient(0, 0, 0, 128);
    grad.addColorStop(0, 'rgba(0,0,0,0.12)');
    grad.addColorStop(0.7, 'rgba(255,255,255,0.04)');
    grad.addColorStop(1, 'rgba(0,0,0,0.18)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 128);
    return finalizeTexture(canvas, { repeatX: 1, repeatY: 1 });
  }
  lib.awningCafe = makeAwning('#1d6a45', '#f3ede0');
  lib.awningCoral = makeAwning('#b94e42', '#f4ebd8');
  lib.awningGold = makeAwning('#c9922c', '#f4ebd8');
  lib.awningNavy = makeAwning('#233a54', '#f1e7d5');
  lib.awningBurgundy = makeAwning('#6b2832', '#f1e7d5');

  // 11. Louvered wooden shutter texture (grayscale tintable)
  {
    const { canvas, ctx } = makeCanvas(128, 256);
    ctx.fillStyle = '#cfcfcf';
    ctx.fillRect(0, 0, 128, 256);
    // Frame
    ctx.fillStyle = '#f2f2f2';
    ctx.fillRect(0, 0, 128, 16);
    ctx.fillRect(0, 118, 128, 18);
    ctx.fillRect(0, 240, 128, 16);
    ctx.fillRect(0, 0, 16, 256);
    ctx.fillRect(112, 0, 16, 256);
    // Louvers
    for (let y = 24; y < 114; y += 9) {
      ctx.fillStyle = '#8e8e8e';
      ctx.fillRect(18, y, 92, 4);
      ctx.fillStyle = '#e8e8e8';
      ctx.fillRect(18, y + 4, 92, 3);
    }
    for (let y = 142; y < 236; y += 9) {
      ctx.fillStyle = '#8e8e8e';
      ctx.fillRect(18, y, 92, 4);
      ctx.fillStyle = '#e8e8e8';
      ctx.fillRect(18, y + 4, 92, 3);
    }
    lib.shutter = finalizeTexture(canvas, { clamp: true });
  }

  // 12. Walnut woodgrain for museum plinth
  {
    const { canvas, ctx } = makeCanvas(512, 256);
    ctx.fillStyle = '#382218';
    ctx.fillRect(0, 0, 512, 256);
    for (let y = 0; y < 256; y += 2) {
      const wave = Math.sin(y * 0.08) * 8 + Math.sin(y * 0.21) * 4;
      const dark = Math.floor(14 + wave + rng() * 14);
      ctx.fillStyle = `rgb(${48 + dark},${29 + Math.floor(dark * 0.65)},${19 + Math.floor(dark * 0.45)})`;
      ctx.fillRect(0, y, 512, 2.5);
    }
    for (let i = 0; i < 40; i++) {
      ctx.strokeStyle = `rgba(22,12,8,${0.12 + rng() * 0.16})`;
      ctx.lineWidth = 1 + rng() * 2;
      const base = rng() * 256;
      ctx.beginPath();
      for (let x = 0; x <= 512; x += 24) {
        const y = base + Math.sin(x * 0.015 + i) * 7;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    lib.walnut = finalizeTexture(canvas, { repeatX: 2, repeatY: 1 });
  }

  // 13. Geological cutaway soil / silt / levee strata
  {
    const { canvas, ctx } = makeCanvas(512, 256);
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, '#4f4638');
    grad.addColorStop(0.18, '#66543f');
    grad.addColorStop(0.45, '#594734');
    grad.addColorStop(0.72, '#3d362d');
    grad.addColorStop(1, '#2a2723');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);
    // Undulating sedimentary bands
    for (let b = 0; b < 14; b++) {
      const y0 = 18 + b * 17;
      ctx.fillStyle = b % 2 === 0 ? 'rgba(130,104,76,0.22)' : 'rgba(34,28,22,0.25)';
      ctx.beginPath();
      ctx.moveTo(0, y0);
      for (let x = 0; x <= 512; x += 32) {
        ctx.lineTo(x, y0 + Math.sin(x * 0.02 + b * 1.4) * 5);
      }
      ctx.lineTo(512, y0 + 10);
      ctx.lineTo(0, y0 + 10);
      ctx.closePath();
      ctx.fill();
    }
    // Tiny pebbles & shells
    for (let i = 0; i < 240; i++) {
      ctx.fillStyle = rng() > 0.35 ? 'rgba(155,140,122,0.35)' : 'rgba(215,205,185,0.28)';
      ctx.beginPath();
      ctx.ellipse(rng() * 512, rng() * 256, 2 + rng() * 5, 1.5 + rng() * 3, rng() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }
    lib.strata = finalizeTexture(canvas, { repeatX: 3, repeatY: 1 });
  }

  // 14. Engraved brushed-brass museum nameplate
  {
    const { canvas, ctx } = makeCanvas(1024, 192);
    const grad = ctx.createLinearGradient(0, 0, 1024, 192);
    grad.addColorStop(0, '#c89e52');
    grad.addColorStop(0.25, '#e8cb86');
    grad.addColorStop(0.55, '#c2974b');
    grad.addColorStop(0.85, '#e6c67c');
    grad.addColorStop(1, '#aa803b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 192);
    // Fine horizontal brushing
    for (let y = 0; y < 192; y += 2) {
      ctx.fillStyle = rng() > 0.5 ? 'rgba(255,248,220,0.06)' : 'rgba(40,26,8,0.06)';
      ctx.fillRect(0, y, 1024, 1);
    }
    // Recessed double border
    ctx.strokeStyle = '#3b260d';
    ctx.lineWidth = 6;
    ctx.strokeRect(18, 16, 988, 160);
    ctx.lineWidth = 2;
    ctx.strokeRect(28, 26, 968, 140);
    // Corner rivets
    for (const [rx, ry] of [
      [48, 46],
      [976, 46],
      [48, 146],
      [976, 146],
    ]) {
      ctx.fillStyle = '#4c3214';
      ctx.beginPath();
      ctx.arc(rx, ry, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f2d99d';
      ctx.beginPath();
      ctx.arc(rx - 2, ry - 2, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
    // Engraved title
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#2d1c09';
    ctx.font = 'bold 62px Georgia, serif';
    ctx.fillText('⚜   NEW ORLEANS   ⚜', 512, 82);
    ctx.font = '600 24px "Segoe UI", Helvetica, Arial, sans-serif';
    ctx.fillStyle = '#3e2910';
    ctx.fillText('FRENCH QUARTER  ·  LOUISIANA  ·  EST. 1718', 512, 134);
    lib.brassPlaque = finalizeTexture(canvas, { clamp: true });
  }

  // 15. Cathedral clock face
  {
    const { canvas, ctx } = makeCanvas(256, 256);
    ctx.fillStyle = '#f5eedc';
    ctx.beginPath();
    ctx.arc(128, 128, 124, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#2a241c';
    ctx.lineWidth = 10;
    ctx.stroke();
    ctx.strokeStyle = '#c89e52';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(128, 128, 110, 0, Math.PI * 2);
    ctx.stroke();
    const romans = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    ctx.fillStyle = '#1f1b16';
    ctx.font = 'bold 26px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
      ctx.fillText(romans[i], 128 + Math.cos(a) * 86, 128 + Math.sin(a) * 86);
    }
    lib.clockFace = finalizeTexture(canvas, { clamp: true });
  }

  // 16. St. Louis Cathedral rose stained-glass window
  {
    const { canvas, ctx } = makeCanvas(256, 256);
    const grad = ctx.createRadialGradient(128, 128, 8, 128, 128, 120);
    grad.addColorStop(0, '#ffe89c');
    grad.addColorStop(0.4, '#e07b48');
    grad.addColorStop(0.75, '#476ba8');
    grad.addColorStop(1, '#261f32');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(128, 128, 122, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#1f1b18';
    ctx.lineWidth = 7;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(128, 128);
      ctx.lineTo(128 + Math.cos(a) * 122, 128 + Math.sin(a) * 122);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(128, 128, 48, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(128, 128, 92, 0, Math.PI * 2);
    ctx.stroke();
    lib.roseWindow = finalizeTexture(canvas, { clamp: true });
  }

  // 17. Soft radial glow sprite & steam puff sprite
  {
    const { canvas, ctx } = makeCanvas(128, 128);
    const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, 'rgba(255,244,210,1)');
    grad.addColorStop(0.25, 'rgba(255,205,120,0.65)');
    grad.addColorStop(0.6, 'rgba(255,165,70,0.18)');
    grad.addColorStop(1, 'rgba(255,140,40,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
    lib.glowSprite = finalizeTexture(canvas, { clamp: true });
  }
  {
    const { canvas, ctx } = makeCanvas(128, 128);
    const grad = ctx.createRadialGradient(64, 64, 6, 64, 64, 60);
    grad.addColorStop(0, 'rgba(255,252,246,0.92)');
    grad.addColorStop(0.5, 'rgba(242,238,232,0.52)');
    grad.addColorStop(1, 'rgba(235,232,226,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
    lib.puffSprite = finalizeTexture(canvas, { clamp: true });
  }

  // 18. Vintage painted / neon signs helper
  lib.createSignTexture = function ({
    text,
    subtext = '',
    bg = '#1b1d22',
    fg = '#f6e7c2',
    border = '#d4ae62',
    glow = null,
    w = 384,
    h = 128,
    font = 'bold 52px Georgia, serif',
  }) {
    const { canvas, ctx } = makeCanvas(w, h);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    if (border) {
      ctx.strokeStyle = border;
      ctx.lineWidth = 6;
      ctx.strokeRect(8, 8, w - 16, h - 16);
    }
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (glow) {
      ctx.shadowColor = glow;
      ctx.shadowBlur = 18;
    }
    ctx.fillStyle = fg;
    ctx.font = font;
    ctx.fillText(text, w / 2, subtext ? h * 0.42 : h * 0.52);
    if (subtext) {
      ctx.shadowBlur = glow ? 8 : 0;
      ctx.font = '600 20px "Segoe UI", Arial, sans-serif';
      ctx.fillStyle = border || fg;
      ctx.fillText(subtext, w / 2, h * 0.76);
    }
    return finalizeTexture(canvas, { clamp: true });
  };

  // Pre-bake signature signs
  lib.signCafeDuMonde = lib.createSignTexture({
    text: 'CAFÉ DU MONDE',
    subtext: 'BEIGNETS & CAFÉ AU LAIT · EST. 1862',
    bg: '#1b5f3d',
    fg: '#faf2dc',
    border: '#d6b26e',
    w: 512,
    h: 128,
    font: 'bold 46px Georgia, serif',
  });
  lib.signFrenchMarket = lib.createSignTexture({
    text: 'FRENCH MARKET',
    subtext: 'PUBLIC MARKET · DECATUR ST',
    bg: '#5d2724',
    fg: '#f7e6c0',
    border: '#d6b26e',
    w: 512,
    h: 128,
    font: 'bold 44px Georgia, serif',
  });
  lib.signNatchez = lib.createSignTexture({
    text: 'STEAMBOAT NATCHEZ',
    bg: '#a82228',
    fg: '#fff7e6',
    border: '#e8c77b',
    w: 512,
    h: 96,
    font: 'bold 38px Georgia, serif',
  });
  lib.signNeonJazz = lib.createSignTexture({
    text: 'LIVE JAZZ',
    subtext: 'NIGHTLY',
    bg: '#180d1e',
    fg: '#ff7fb0',
    border: '#5ce6ff',
    glow: '#ff428e',
    w: 320,
    h: 140,
    font: 'bold 54px "Segoe UI", sans-serif',
  });
  lib.signNeonBlues = lib.createSignTexture({
    text: 'BLUES',
    subtext: 'CLUB',
    bg: '#0c1222',
    fg: '#7ce8ff',
    border: '#ffbb55',
    glow: '#2cc8ff',
    w: 256,
    h: 140,
    font: 'bold 60px "Segoe UI", sans-serif',
  });
  lib.signNeonBourbon = lib.createSignTexture({
    text: 'BOURBON ST',
    subtext: 'LOUNGE',
    bg: '#1d1018',
    fg: '#ffd56a',
    border: '#ff5d78',
    glow: '#ffaa22',
    w: 320,
    h: 130,
    font: 'bold 42px Georgia, serif',
  });
  lib.signPreservation = lib.createSignTexture({
    text: 'JAZZ HALL',
    subtext: 'ACOUSTIC NEW ORLEANS',
    bg: '#2b1e16',
    fg: '#f6d88e',
    border: '#c79c52',
    glow: '#d49d3a',
    w: 384,
    h: 128,
    font: 'bold 48px Georgia, serif',
  });
  lib.signRoyal = lib.createSignTexture({
    text: 'ROYAL ST',
    subtext: 'ANTIQUES · ART',
    bg: '#1a2f46',
    fg: '#f5efe1',
    border: '#d6b26e',
    w: 320,
    h: 120,
    font: 'bold 44px Georgia, serif',
  });
  lib.signPoBoys = lib.createSignTexture({
    text: 'PO-BOYS',
    subtext: '& GUMBO',
    bg: '#17382c',
    fg: '#ffe18f',
    border: '#e57b5b',
    glow: '#ffbe55',
    w: 280,
    h: 130,
    font: 'bold 50px Georgia, serif',
  });
  lib.signOysters = lib.createSignTexture({
    text: 'OYSTERS',
    subtext: 'CHARGRILLED',
    bg: '#24151c',
    fg: '#ff966e',
    border: '#5ce6cf',
    glow: '#ff6d3d',
    w: 280,
    h: 130,
    font: 'bold 46px "Segoe UI", sans-serif',
  });

  // 19. Street-corner ceramic blue-and-white tile markers
  lib.createStreetTile = (name) =>
    lib.createSignTexture({
      text: name,
      bg: '#f4f0e6',
      fg: '#1b3e73',
      border: '#1b3e73',
      w: 256,
      h: 72,
      font: 'bold 30px Georgia, serif',
    });

  // 20. Miniature easel paintings for Jackson Square artists!
  lib.easelPaintings = [
    ['#f2b26b', '#4d658a', '#f7e6c4', '#2e4a38'], // Golden cathedral sunset
    ['#294a70', '#6da1b8', '#f0c478', '#b8423e'], // Steamboat on the bend
    ['#362145', '#d99e30', '#41a178', '#f5e4b8'], // Mardi Gras saxophonist
    ['#6c947d', '#c7dbbd', '#d98477', '#f0ece1'], // French Quarter courtyard
  ].map((cols, idx) => {
    const { canvas, ctx } = makeCanvas(128, 160);
    const g = ctx.createLinearGradient(0, 0, 0, 160);
    g.addColorStop(0, cols[0]);
    g.addColorStop(0.55, cols[1]);
    g.addColorStop(1, cols[3]);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 160);
    // Painterly silhouettes
    ctx.fillStyle = cols[2];
    if (idx === 0) {
      ctx.beginPath();
      ctx.arc(64, 54, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#252024';
      ctx.fillRect(36, 76, 56, 84);
      ctx.beginPath();
      ctx.moveTo(64, 22);
      ctx.lineTo(74, 78);
      ctx.lineTo(54, 78);
      ctx.fill();
    } else if (idx === 1) {
      ctx.fillRect(22, 82, 84, 34);
      ctx.fillStyle = '#fff5e0';
      ctx.fillRect(30, 62, 68, 22);
      ctx.fillStyle = cols[3];
      ctx.beginPath();
      ctx.arc(24, 102, 16, 0, Math.PI * 2);
      ctx.fill();
    } else if (idx === 2) {
      ctx.fillStyle = '#f2cc55';
      ctx.fillRect(42, 40, 44, 92);
      ctx.beginPath();
      ctx.arc(64, 36, 18, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = '#f5ebe0';
      ctx.fillRect(24, 42, 80, 96);
      ctx.fillStyle = '#2c593e';
      ctx.beginPath();
      ctx.arc(64, 62, 34, 0, Math.PI * 2);
      ctx.fill();
    }
    // Thin gilded frame border
    ctx.strokeStyle = '#c89e52';
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, 120, 152);
    return finalizeTexture(canvas, { clamp: true });
  });

  // 21. Grass park parterre subtle texture
  {
    const { canvas, ctx } = makeCanvas(256, 256);
    ctx.fillStyle = '#486a3a';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 4000; i++) {
      const x = rng() * 256;
      const y = rng() * 256;
      ctx.fillStyle = rng() > 0.5 ? 'rgba(98,136,68,0.28)' : 'rgba(42,64,34,0.25)';
      ctx.fillRect(x, y, 2, 4);
    }
    lib.grass = finalizeTexture(canvas, { repeatX: 4, repeatY: 4 });
  }

  // 22. Soft cloud puff texture
  {
    const { canvas, ctx } = makeCanvas(256, 128);
    ctx.clearRect(0, 0, 256, 128);
    for (const [cx, cy, rx, ry, a] of [
      [128, 70, 86, 36, 0.72],
      [82, 74, 58, 30, 0.65],
      [174, 76, 56, 28, 0.6],
      [112, 52, 48, 30, 0.58],
      [152, 56, 44, 26, 0.55],
    ]) {
      const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, rx);
      g.addColorStop(0, `rgba(255,250,240,${a})`);
      g.addColorStop(1, 'rgba(255,248,236,0)');
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, ry / rx);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    lib.cloud = finalizeTexture(canvas, { clamp: true });
  }

  // 23. Ground contact shadow / subtle studio radial vignette
  {
    const { canvas, ctx } = makeCanvas(512, 512);
    const g = ctx.createRadialGradient(256, 256, 40, 256, 256, 256);
    g.addColorStop(0, 'rgba(24,20,18,0.0)');
    g.addColorStop(0.58, 'rgba(24,20,18,0.35)');
    g.addColorStop(1, 'rgba(10,9,13,0.92)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);
    lib.studioVignette = finalizeTexture(canvas, { clamp: true });
  }

  return lib;
}
