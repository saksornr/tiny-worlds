import * as THREE from 'three';
import {
  makeCanvas, makeTexture, mulberry32, mergeAll, box, cyl, sphere, facadeBox, makeRoofGeometry,
  clamp, lerp, randRange, pick, chance, makeTextCanvas,
} from './utils.js';
import { SHOP_SIGNS, NEON_SIGNS } from './config.js';
import { isExcluded } from './layout.js';

/* ------------------------------------------------------------------ */
/*  Colour helpers                                                     */
/* ------------------------------------------------------------------ */

function hexToRgb(hex) {
  const h = hex.replace('#', '');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}
function shade(hex, amt) {
  const [r, g, b] = hexToRgb(hex);
  const f = (v) => clamp(Math.round(v + amt), 0, 255).toString(16).padStart(2, '0');
  return `#${f(r)}${f(g)}${f(b)}`;
}
function rgbStr(rgb, amt = 0, a = 1) {
  const [r, g, b] = rgb.map((v) => clamp(Math.round(v + amt), 0, 255));
  return `rgba(${r},${g},${b},${a})`;
}
const WARMS = ['#ffd995', '#ffcf85', '#ffe1ad', '#ffc27a', '#ffe8c2'];
const COOLS = ['#d8ecff', '#c2e0ff', '#e8f2ff', '#b9d8f5', '#fff3dd'];
const pickOne = (rng, arr) => arr[Math.floor(rng() * arr.length) % arr.length];

/* ------------------------------------------------------------------ */
/*  Facade texture synthesis                                           */
/* ------------------------------------------------------------------ */

export const FACADE_DEFS = [
  { name: 'penWarm', style: 'residential', wall: '#d7c3a2', wallDark: '#b7a080', trim: '#f0e8d8', frame: '#6f6252', litProb: 0.44, seed: 101, tileU: 1.15, tileV: 1.05, warmProb: 0.8, roughness: 0.86 },
  { name: 'penTan', style: 'residential', wall: '#c7a67f', wallDark: '#a5855f', trim: '#efe2ca', frame: '#63513f', litProb: 0.42, seed: 102, tileU: 1.12, tileV: 1.02, warmProb: 0.8, roughness: 0.86, balconyProb: 0.5 },
  { name: 'penGrey', style: 'residential', wall: '#bfc1bd', wallDark: '#9a9d9b', trim: '#ececec', frame: '#5b6166', litProb: 0.38, seed: 103, tileU: 1.15, tileV: 1.05, warmProb: 0.55, roughness: 0.82 },
  { name: 'oldTown', style: 'old', wall: '#e2d2b3', wallDark: '#c4ad88', frame: '#4b3120', litProb: 0.52, seed: 104, tileU: 1.0, tileV: 0.95, warmProb: 0.96, roughness: 0.88 },
  { name: 'glassBlue', style: 'glass', wall: '#93a7b8', wallDark: '#6d8497', litProb: 0.3, seed: 105, tileU: 1.25, tileV: 1.2, glass: [213, 232, 246], warmProb: 0.35, roughness: 0.32, metalness: 0.4 },
  { name: 'glassTeal', style: 'glass', wall: '#7fa3a6', wallDark: '#5c8287', litProb: 0.34, seed: 106, tileU: 1.25, tileV: 1.2, glass: [190, 225, 220], warmProb: 0.5, roughness: 0.3, metalness: 0.45 },
  { name: 'modern', style: 'modern', wall: '#e3ded2', wallDark: '#c2bcae', trim: '#ffffff', litProb: 0.4, seed: 107, tileU: 1.2, tileV: 1.05, warmProb: 0.65, roughness: 0.8 },
  { name: 'brick', style: 'brick', wall: '#a9644c', wallDark: '#844b38', trim: '#e8d8c4', frame: '#4c2c22', litProb: 0.44, seed: 108, tileU: 1.05, tileV: 1.0, warmProb: 0.82, roughness: 0.9 },
  { name: 'officeDark', style: 'glass', wall: '#6f7f93', wallDark: '#526173', litProb: 0.42, seed: 109, tileU: 1.3, tileV: 1.25, glass: [180, 200, 220], warmProb: 0.25, roughness: 0.28, metalness: 0.5 },
  { name: 'northLight', style: 'modern', wall: '#d7dce0', wallDark: '#b1b9c0', trim: '#f6f8fa', litProb: 0.36, seed: 110, tileU: 1.2, tileV: 1.05, warmProb: 0.45, roughness: 0.78 },
];
export const FACADE_INDEX = Object.fromEntries(FACADE_DEFS.map((d, i) => [d.name, i]));

function drawGlassPane(ctx, eg, x, y, w, h, lit, rng, def) {
  const warm = rng() < (def.warmProb ?? 0.75);
  const lc = pickOne(rng, warm ? WARMS : COOLS);
  if (def.frame) {
    ctx.fillStyle = def.frame;
    ctx.fillRect(x - 1.6, y - 1.6, w + 3.2, h + 3.2);
  }
  if (lit) {
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, shade(lc, 16));
    g.addColorStop(1, lc);
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);
    const ge = eg.createLinearGradient(0, y, 0, y + h);
    ge.addColorStop(0, shade(lc, 10));
    ge.addColorStop(1, shade(lc, -18));
    eg.fillStyle = ge;
    eg.fillRect(x, y, w, h);
    const curtain = rng();
    if (curtain < 0.4) {
      ctx.fillStyle = 'rgba(80,42,12,0.3)';
      ctx.fillRect(x, y, w * 0.22, h);
      ctx.fillRect(x + w * 0.78, y, w * 0.22, h);
      eg.fillStyle = 'rgba(0,0,0,0.3)';
      eg.fillRect(x, y, w * 0.22, h);
      eg.fillRect(x + w * 0.78, y, w * 0.22, h);
    } else if (curtain < 0.7) {
      ctx.fillStyle = 'rgba(255,255,255,0.3)';
      ctx.fillRect(x, y, w, h * 0.34);
      eg.fillStyle = 'rgba(255,245,220,0.28)';
      eg.fillRect(x, y, w, h * 0.34);
    }
  } else {
    const g = ctx.createLinearGradient(x, y, x + w, y + h);
    const base = def.glass || [96, 122, 142];
    g.addColorStop(0, rgbStr(base, 26));
    g.addColorStop(0.5, rgbStr(base, -34));
    g.addColorStop(1, rgbStr(base, -58));
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = 'rgba(255,255,255,0.10)';
    ctx.beginPath();
    ctx.moveTo(x + w * 0.15, y);
    ctx.lineTo(x + w * 0.45, y);
    ctx.lineTo(x + w * 0.1, y + h);
    ctx.lineTo(x, y + h);
    ctx.closePath();
    ctx.fill();
  }
  // mullions
  ctx.strokeStyle = def.mullion || 'rgba(28,32,38,0.6)';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y);
  ctx.lineTo(x + w / 2, y + h);
  ctx.moveTo(x, y + h * 0.5);
  ctx.lineTo(x + w, y + h * 0.5);
  ctx.stroke();
  if (lit) {
    eg.strokeStyle = 'rgba(0,0,0,0.4)';
    eg.lineWidth = 1.4;
    eg.beginPath();
    eg.moveTo(x + w / 2, y);
    eg.lineTo(x + w / 2, y + h);
    eg.stroke();
  }
}

function makeFacadeMaps(def) {
  const S = 256;
  const A = makeCanvas(S, S);
  const E = makeCanvas(S, S);
  const ctx = A.ctx;
  const eg = E.ctx;
  const rng = mulberry32(def.seed || 1);
  eg.fillStyle = '#000';
  eg.fillRect(0, 0, S, S);
  ctx.fillStyle = def.wall;
  ctx.fillRect(0, 0, S, S);

  // soft wall shading & weathering
  const wg = ctx.createLinearGradient(0, 0, 0, S);
  wg.addColorStop(0, 'rgba(255,255,255,0.07)');
  wg.addColorStop(1, 'rgba(0,0,0,0.12)');
  ctx.fillStyle = wg;
  ctx.fillRect(0, 0, S, S);
  for (let i = 0; i < 500; i++) {
    ctx.fillStyle = rng() > 0.5 ? 'rgba(255,255,255,0.045)' : 'rgba(0,0,0,0.055)';
    ctx.fillRect(rng() * S, rng() * S, 1 + rng() * 3, 1 + rng() * 2);
  }
  // rain streaks on wall
  for (let i = 0; i < 26; i++) {
    const x = rng() * S;
    const g = ctx.createLinearGradient(0, 0, 0, S);
    g.addColorStop(0, 'rgba(0,0,0,0.0)');
    g.addColorStop(0.5, 'rgba(0,0,0,0.07)');
    g.addColorStop(1, 'rgba(0,0,0,0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(x, rng() * S * 0.4, 2 + rng() * 5, S * (0.3 + rng() * 0.5));
  }

  const cols = 4, rows = 4;
  const cw = S / cols, ch = S / rows;
  const style = def.style;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x0 = c * cw, y0 = r * ch;
      const lit = rng() < def.litProb;

      if (style === 'glass') {
        // spandrel
        ctx.fillStyle = def.wallDark;
        ctx.fillRect(x0, y0 + ch * 0.78, cw, ch * 0.22);
        ctx.fillStyle = 'rgba(255,255,255,0.10)';
        ctx.fillRect(x0, y0 + ch * 0.78, cw, 2);
        const gx = x0 + 2.2, gy = y0 + 2.2, gw = cw - 4.4, gh = ch * 0.74;
        drawGlassPane(ctx, eg, gx, gy, gw, gh, lit, rng, { ...def, frame: null, mullion: 'rgba(20,32,42,0.55)' });
        // vertical fin
        ctx.fillStyle = def.wall;
        ctx.fillRect(x0, y0, 2.6, ch);
        ctx.fillStyle = 'rgba(255,255,255,0.12)';
        ctx.fillRect(x0, y0, 1.2, ch);
      } else if (style === 'old') {
        // timber frame + plaster
        ctx.fillStyle = def.frame;
        ctx.fillRect(x0, y0, 4.5, ch);
        ctx.fillRect(x0, y0, cw, 5);
        ctx.fillRect(x0, y0 + ch - 5, cw, 5);
        ctx.fillStyle = 'rgba(255,255,255,0.08)';
        ctx.fillRect(x0 + 4.5, y0 + 5, 1.5, ch - 10);
        const wx = x0 + cw * 0.22, wy = y0 + ch * 0.2, ww = cw * 0.56, wh = ch * 0.46;
        drawGlassPane(ctx, eg, wx, wy, ww, wh, lit, rng, { ...def, frame: '#3d2818', mullion: 'rgba(58,36,20,0.9)' });
        // lattice
        ctx.strokeStyle = '#4a2f1c';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        for (let k = 1; k < 3; k++) {
          ctx.moveTo(wx + (ww * k) / 3, wy);
          ctx.lineTo(wx + (ww * k) / 3, wy + wh);
        }
        if (lit) {
          eg.strokeStyle = 'rgba(60,30,10,0.55)';
          eg.lineWidth = 1.2;
          eg.beginPath();
          for (let k = 1; k < 3; k++) {
            eg.moveTo(wx + (ww * k) / 3, wy);
            eg.lineTo(wx + (ww * k) / 3, wy + wh);
          }
          eg.stroke();
        }
        // small wooden balcony under window sometimes
        if (rng() < 0.5) {
          ctx.fillStyle = def.frame;
          ctx.fillRect(x0 + 5, y0 + ch * 0.74, cw - 9, 3);
          for (let k = 0; k < 5; k++) ctx.fillRect(x0 + 7 + ((cw - 14) * k) / 4, y0 + ch * 0.64, 1.6, ch * 0.12);
        }
      } else if (style === 'modern') {
        // horizontal ribbon windows
        const wy = y0 + ch * 0.28, wh = ch * 0.4;
        ctx.fillStyle = def.wallDark;
        ctx.fillRect(x0, wy - 3, cw, 3);
        ctx.fillRect(x0, wy + wh, cw, 2.5);
        drawGlassPane(ctx, eg, x0 + 3, wy, cw - 6, wh, lit, rng, { ...def, frame: def.frame || '#5b646b', mullion: 'rgba(40,50,60,0.55)' });
        if (rng() < 0.35) {
          ctx.fillStyle = 'rgba(0,0,0,0.22)';
          ctx.fillRect(x0 + cw * 0.62, y0 + ch * 0.78, cw * 0.26, ch * 0.13);
          ctx.fillStyle = 'rgba(255,255,255,0.25)';
          ctx.fillRect(x0 + cw * 0.62, y0 + ch * 0.78, cw * 0.26, 1.5);
        }
      } else {
        // residential / brick
        if (style === 'brick') {
          ctx.strokeStyle = 'rgba(0,0,0,0.12)';
          ctx.lineWidth = 1;
          for (let by = y0 + 4; by < y0 + ch; by += 7) {
            ctx.beginPath();
            ctx.moveTo(x0, by);
            ctx.lineTo(x0 + cw, by);
            ctx.stroke();
          }
        }
        // floor slab shadow
        ctx.fillStyle = 'rgba(0,0,0,0.18)';
        ctx.fillRect(x0, y0 + ch - 3, cw, 3);
        ctx.fillStyle = 'rgba(255,255,255,0.10)';
        ctx.fillRect(x0, y0, cw, 2);
        const balcony = rng() < (def.balconyProb ?? 0.3);
        if (balcony) {
          // balcony recess
          ctx.fillStyle = def.wallDark;
          ctx.fillRect(x0 + 3, y0 + ch * 0.62, cw - 6, ch * 0.26);
          ctx.fillStyle = 'rgba(0,0,0,0.22)';
          ctx.fillRect(x0 + 3, y0 + ch * 0.62, cw - 6, 3);
          // railing
          ctx.fillStyle = def.trim;
          ctx.fillRect(x0 + 3, y0 + ch * 0.68, cw - 6, 2);
          ctx.fillRect(x0 + 3, y0 + ch * 0.84, cw - 6, 2);
          for (let k = 0; k < 6; k++) ctx.fillRect(x0 + 6 + ((cw - 12) * k) / 5, y0 + ch * 0.68, 1.4, ch * 0.16);
          // hanging laundry occasionally
          if (rng() < 0.35) {
            const colsL = ['#e8e2d4', '#b6d0e2', '#d9786a', '#e7c46a', '#8fb08f'];
            for (let k = 0; k < 3; k++) {
              ctx.fillStyle = pickOne(rng, colsL);
              ctx.globalAlpha = 0.8;
              ctx.fillRect(x0 + 9 + k * 10, y0 + ch * 0.785, 6, 9 + rng() * 5);
              ctx.globalAlpha = 1;
            }
          }
          const wx = x0 + cw * 0.2, wy = y0 + ch * 0.13, ww = cw * 0.6, wh = ch * 0.46;
          drawGlassPane(ctx, eg, wx, wy, ww, wh, lit, rng, def);
        } else {
          const two = rng() < 0.28;
          if (two) {
            const ww = cw * 0.3;
            drawGlassPane(ctx, eg, x0 + cw * 0.1, y0 + ch * 0.2, ww, ch * 0.42, lit, rng, def);
            drawGlassPane(ctx, eg, x0 + cw * 0.6, y0 + ch * 0.2, ww, ch * 0.42, rng() < def.litProb, rng, def);
          } else {
            const wx = x0 + cw * 0.22, wy = y0 + ch * 0.16, ww = cw * 0.56, wh = ch * 0.46;
            drawGlassPane(ctx, eg, wx, wy, ww, wh, lit, rng, def);
          }
        }
        // air conditioner unit
        if (rng() < 0.42) {
          const ax = x0 + cw * (0.68 + rng() * 0.12), ay = y0 + ch * (0.56 + rng() * 0.08);
          ctx.fillStyle = '#b9bdc0';
          ctx.fillRect(ax, ay, cw * 0.19, ch * 0.13);
          ctx.fillStyle = '#7e8488';
          ctx.fillRect(ax + 2, ay + 2, cw * 0.11, ch * 0.09);
          ctx.fillStyle = 'rgba(0,0,0,0.3)';
          ctx.fillRect(ax, ay + ch * 0.13, cw * 0.19, 1.4);
        }
      }
    }
  }

  // overall subtle grime at the bottom
  const gr = ctx.createLinearGradient(0, S * 0.8, 0, S);
  gr.addColorStop(0, 'rgba(0,0,0,0)');
  gr.addColorStop(1, 'rgba(0,0,0,0.12)');
  ctx.fillStyle = gr;
  ctx.fillRect(0, S * 0.8, S, S * 0.2);

  return { map: makeTexture(A.canvas, { repeat: true, aniso: 8 }), emissive: makeTexture(E.canvas, { repeat: true, aniso: 8 }) };
}

function makeRoofTexture() {
  const S = 256;
  const { canvas, ctx } = makeCanvas(S, S);
  const rng = mulberry32(77);
  ctx.fillStyle = '#2c343e';
  ctx.fillRect(0, 0, S, S);
  const rows = 12, cols = 12;
  const rh = S / rows, cw = S / cols;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c * cw + (r % 2 ? cw / 2 : 0);
      const y = r * rh;
      const l = 0.82 + rng() * 0.3;
      ctx.fillStyle = `rgb(${Math.round(50 * l)}, ${Math.round(60 * l)}, ${Math.round(72 * l)})`;
      ctx.fillRect(x + 1, y + 1, cw - 2, rh - 2);
      ctx.fillStyle = 'rgba(255,255,255,0.10)';
      ctx.fillRect(x + 1, y + 1, cw - 2, 2);
      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      ctx.fillRect(x, y + rh - 2, cw, 2);
      // tile curve
      ctx.strokeStyle = 'rgba(255,255,255,0.10)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(x + cw / 2, y + rh + 1, cw / 2 - 2, Math.PI * 1.12, Math.PI * 1.88);
      ctx.stroke();
    }
  }
  // moss tints
  for (let i = 0; i < 30; i++) {
    const x = rng() * S, y = rng() * S, r = 8 + rng() * 22;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(86,110,72,0.22)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // warm ridge highlights
  ctx.fillStyle = 'rgba(210,180,130,0.12)';
  ctx.fillRect(0, 0, S, 3);
  return makeTexture(canvas, { repeat: true, aniso: 8 });
}

/* ------------------------------------------------------------------ */
/*  Sign system (batched per text material)                            */
/* ------------------------------------------------------------------ */

export class Signs {
  constructor(ctx) {
    this.ctx = ctx;
    this.shopCache = new Map();
    this.neonCache = new Map();
    this.batches = new Map();
    this.meshes = [];
    this.shopDefs = Object.fromEntries(SHOP_SIGNS.map((s) => [s.text, s]));
    this.neonDefs = Object.fromEntries(NEON_SIGNS.map((s) => [s.text, s]));
  }

  shopMaterial(text) {
    if (this.shopCache.has(text)) return this.shopCache.get(text);
    const def = this.shopDefs[text] || { bg: '#b3261e', color: '#ffe9b0' };
    const canvas = makeTextCanvas(text, {
      width: 384, height: 128, bg: def.bg, color: def.color, border: def.border || null,
      borderWidth: 6, radius: 14, padding: 18, weight: 700, family: '"Noto Serif SC", serif',
      insetLine: 'rgba(255,255,255,0.16)',
    });
    const tex = makeTexture(canvas, { aniso: 8 });
    const mat = new THREE.MeshBasicMaterial({ map: tex, color: '#ffffff', toneMapped: false, fog: true });
    this.ctx.mood.registerSign(mat, { day: 0.86, night: 1.42 });
    this.shopCache.set(text, mat);
    return mat;
  }

  neonMaterial(text) {
    if (this.neonCache.has(text)) return this.neonCache.get(text);
    const def = this.neonDefs[text] || { color: '#ffe0a0', glow: '#ff8a3a', bg: '#2a0f0a' };
    const canvas = makeTextCanvas(text, {
      width: 144, height: 540, bg: def.bg, transparent: false, color: def.color,
      glow: 18, glowColor: def.glow, doubleGlow: true, vertical: true, padding: 26,
      radius: 8, border: def.glow, borderWidth: 4, weight: 700, family: '"Noto Serif SC", serif',
    });
    const tex = makeTexture(canvas, { aniso: 8 });
    const mat = new THREE.MeshBasicMaterial({ map: tex, color: '#ffffff', toneMapped: false, fog: true });
    this.ctx.mood.registerSign(mat, { day: 0.92, night: 1.95 });
    this.neonCache.set(text, mat);
    return mat;
  }

  _add(kind, mat, w, h, x, y, z, rotY = 0, rotX = 0, rotZ = 0) {
    const g = new THREE.PlaneGeometry(w, h);
    if (rotZ) g.rotateZ(rotZ);
    if (rotX) g.rotateX(rotX);
    if (rotY) g.rotateY(rotY);
    g.translate(x, y, z);
    if (!this.batches.has(mat)) this.batches.set(mat, []);
    this.batches.get(mat).push(g);
  }

  addShop(text, w, h, x, y, z, rotY = 0, rotX = 0) {
    this._add('shop', this.shopMaterial(text), w, h, x, y, z, rotY, rotX);
  }

  addNeon(text, w, h, x, y, z, rotY = 0, rotX = 0) {
    this._add('neon', this.neonMaterial(text), w, h, x, y, z, rotY, rotX);
  }

  build() {
    for (const [mat, geoms] of this.batches) {
      const merged = mergeAll(geoms);
      const mesh = new THREE.Mesh(merged, mat);
      mesh.castShadow = false;
      mesh.receiveShadow = false;
      mesh.renderOrder = 2;
      this.ctx.scene.add(mesh);
      this.meshes.push(mesh);
    }
    this.batches.clear();
  }
}

/* ------------------------------------------------------------------ */
/*  Main building system                                               */
/* ------------------------------------------------------------------ */

export function createBuildings(ctx) {
  const { scene, terrain, signs } = ctx;
  const group = new THREE.Group();
  group.name = 'buildings';
  scene.add(group);

  /* ---- facade materials ---- */
  const facadeMats = FACADE_DEFS.map((def) => {
    const maps = makeFacadeMaps(def);
    const mat = new THREE.MeshStandardMaterial({
      map: maps.map,
      emissiveMap: maps.emissive,
      emissive: new THREE.Color('#ffffff'),
      emissiveIntensity: 0.12,
      roughness: def.roughness ?? 0.8,
      metalness: def.metalness ?? 0.05,
      envMapIntensity: def.style === 'glass' ? 0.95 : 0.5,
    });
    ctx.mood.registerEmissive(mat, { day: 0.1, night: def.style === 'glass' ? 1.15 : 1.55, curve: 1.3 });
    return mat;
  });

  /* ---- shared detail materials ---- */
  const roofMat = new THREE.MeshStandardMaterial({
    map: makeRoofTexture(), roughness: 0.62, metalness: 0.12, side: THREE.DoubleSide, envMapIntensity: 0.55,
  });
  const parapetMat = new THREE.MeshStandardMaterial({ color: '#8d8578', roughness: 0.85, metalness: 0.05 });
  const roofDarkMat = new THREE.MeshStandardMaterial({ color: '#4b4e55', roughness: 0.8, metalness: 0.12 });
  const tankMat = new THREE.MeshStandardMaterial({ color: '#c3c8cd', roughness: 0.35, metalness: 0.65, envMapIntensity: 0.8 });
  const tankBlueMat = new THREE.MeshStandardMaterial({ color: '#3f76a0', roughness: 0.45, metalness: 0.4, envMapIntensity: 0.6 });
  const acMat = new THREE.MeshStandardMaterial({ color: '#aeb3b6', roughness: 0.6, metalness: 0.25 });
  const solarMat = new THREE.MeshStandardMaterial({ color: '#1c2f4d', roughness: 0.28, metalness: 0.55, envMapIntensity: 1.0 });
  const antennaMat = new THREE.MeshStandardMaterial({ color: '#8e3b30', roughness: 0.5, metalness: 0.4 });
  const warmTrimMat = new THREE.MeshStandardMaterial({ color: '#b9a98f', roughness: 0.75 });

  const batches = {
    facades: FACADE_DEFS.map(() => []),
    roofs: [],
    parapets: [],
    tanks: [],
    tanksBlue: [],
    acs: [],
    solar: [],
    antennas: [],
    trims: [],
  };

  const buildings = [];
  const rng = ctx.rng;

  function addBuilding(b) {
    // b: {x,y,z,w,d,h,rot,mat,roof?,level,region,spire?}
    const geo = facadeBox(b.w, b.h, b.d, FACADE_DEFS[b.mat].tileU, FACADE_DEFS[b.mat].tileV, 0.8);
    if (b.rot) geo.rotateY(b.rot);
    geo.translate(b.x, b.y + b.h / 2 - 0.01, b.z);
    batches.facades[b.mat].push(geo);
    buildings.push({ ...b, r: Math.max(b.w, b.d) * 0.5 });

    const top = b.y + b.h;
    if (b.roof) {
      const rw = b.w + 0.14, rd = b.d + 0.14;
      const rh = 0.24 + (rw + rd) * 0.09;
      const g = makeRoofGeometry(rd > rw ? rd : rw, rd > rw ? rw : rd, rh, { lift: 0.1, curve: 1.5 });
      // if depth bigger, the "width" axis of roof is the longer side; rotate so ridge fits footprint
      if (rd > rw) g.rotateY(Math.PI / 2);
      if (b.rot) g.rotateY(b.rot);
      g.translate(b.x, top - 0.015, b.z);
      batches.roofs.push(g);
      // small ridge knob
      batches.tanks.push(cyl(0.025, 0.035, 0.08, 6, b.x, top + rh + 0.02, b.z));
    } else {
      // roof slab
      const slab = box(b.w + 0.03, 0.035, b.d + 0.03, 0, 0, 0);
      if (b.rot) slab.rotateY(b.rot);
      slab.translate(b.x, top + 0.015, b.z);
      batches.parapets.push(slab);
      // parapet ring
      const ph = 0.07, pt = 0.045;
      const local = [
        box(b.w + 0.05, ph, pt, 0, 0, b.d / 2),
        box(b.w + 0.05, ph, pt, 0, 0, -b.d / 2),
        box(pt, ph, b.d + 0.05, b.w / 2, 0, 0),
        box(pt, ph, b.d + 0.05, -b.w / 2, 0, 0),
      ];
      for (const g of local) {
        if (b.rot) g.rotateY(b.rot);
        g.translate(b.x, top + 0.04, b.z);
        batches.parapets.push(g);
      }
      // rooftop water tank / solar heater
      const off = (dx, dz) => {
        const c = Math.cos(b.rot || 0), s = Math.sin(b.rot || 0);
        return [b.x + dx * c + dz * s, b.z - dx * s + dz * c];
      };
      if (chance(rng, 0.45)) {
        const [tx, tz] = off(randRange(rng, -b.w * 0.22, b.w * 0.22), randRange(rng, -b.d * 0.2, b.d * 0.2));
        const tr = 0.07 + rng() * 0.035, th = 0.15 + rng() * 0.1;
        const g = cyl(tr, tr, th, 10, tx, top + 0.04 + th / 2, tz);
        (rng() < 0.5 ? batches.tanks : batches.tanksBlue).push(g);
        batches.parapets.push(box(tr * 2.1, 0.025, tr * 2.1, tx, top + 0.05, tz));
      }
      if (chance(rng, 0.32) && b.w > 0.45) {
        const [sx, sz] = off(randRange(rng, -b.w * 0.2, b.w * 0.2), randRange(rng, -b.d * 0.15, b.d * 0.15));
        const g = box(0.22, 0.022, 0.15, 0, 0, 0);
        g.rotateX(-0.55);
        g.rotateY(b.rot || 0);
        g.translate(sx, top + 0.14, sz);
        batches.solar.push(g);
        batches.tanks.push(cyl(0.035, 0.035, 0.24, 8, sx, top + 0.2, sz));
      }
    }

    // AC units on the +Z facade (facing the hero camera)
    if (!b.noAc) {
      const n = 1 + Math.floor(rng() * 3);
      for (let i = 0; i < n; i++) {
        const ax = randRange(rng, -b.w * 0.28, b.w * 0.28);
        const ay = b.y + randRange(rng, b.h * 0.25, Math.max(0.3, b.h * 0.85));
        const sz = b.d / 2 + 0.055;
        const c = Math.cos(b.rot || 0), s = Math.sin(b.rot || 0);
        const wx = b.x + ax * c + sz * s;
        const wz = b.z - ax * s + sz * c;
        batches.acs.push(box(0.12, 0.085, 0.09, wx, ay, wz, b.rot || 0));
      }
    }

    // spire + aviation light for tall buildings
    if (top - 2.2 > 2.8 && chance(rng, 0.45)) {
      const sh = 0.3 + rng() * 0.45;
      batches.antennas.push(cyl(0.012, 0.02, sh, 6, b.x, top + sh / 2, b.z));
      ctx.glows.push({ x: b.x, y: top + sh + 0.03, z: b.z, color: [1.0, 0.22, 0.16], size: 0.55, phase: rng() * 10, mode: 'blink' });
    }
  }

  /* ---------- generic scatter ---------- */
  function scatterPlan({ region, levels, count, minDist = 0.55, footprint = [0.38, 0.7], height = [1, 2], mats, margin = 0.12, roofProb = 0.0, roofMats = null, avoid = null, tries = 55 }) {
    const polys = terrain.polys[region];
    // bounding box from base layer
    let xmin = Infinity, xmax = -Infinity, zmin = Infinity, zmax = -Infinity;
    for (const [x, z] of polys[0]) {
      xmin = Math.min(xmin, x); xmax = Math.max(xmax, x);
      zmin = Math.min(zmin, z); zmax = Math.max(zmax, z);
    }
    let placed = 0;
    for (let attempt = 0; attempt < count * tries && placed < count; attempt++) {
      const level = levels[Math.floor(rng() * levels.length)];
      const x = randRange(rng, xmin, xmax);
      const z = randRange(rng, zmin, zmax);
      const w = randRange(rng, footprint[0], footprint[1]);
      const d = randRange(rng, footprint[0], footprint[1]);
      const rot = chance(rng, 0.4) ? randRange(rng, -0.22, 0.22) : (chance(rng, 0.5) ? 0 : Math.PI / 2) + randRange(rng, -0.08, 0.08);
      const rad = Math.hypot(w, d) * 0.52;
      const info = terrain.infoAt(x, z);
      if (!info.inside || info.region !== region || info.layer !== level) continue;
      if (isExcluded(region, x, z, rad * 0.55)) continue;
      if (avoid && avoid(x, z, w, d)) continue;
      // center must be clearly on this terrace (not teetering on a cliff)
      if (!terrain.flatAt(x, z, margin)) continue;
      // footprint corners must not hang over water or a lower terrace
      let ok = true;
      const cR = Math.cos(rot), sR = Math.sin(rot);
      for (const [lx, lz] of [[-w / 2, -d / 2], [w / 2, -d / 2], [-w / 2, d / 2], [w / 2, d / 2]]) {
        const wx = x + lx * cR + lz * sR;
        const wz = z - lx * sR + lz * cR;
        const ci = terrain.infoAt(wx, wz);
        if (!ci.inside || ci.region !== region || ci.layer < level) { ok = false; break; }
      }
      if (!ok) continue;
      // spacing against existing buildings
      let clash = false;
      for (const b of buildings) {
        if (b.region !== region) continue;
        const dd = Math.hypot(b.x - x, b.z - z);
        if (dd < (b.r + rad) * 0.82) { clash = true; break; }
      }
      if (clash) continue;

      let mat = mats[Math.floor(rng() * mats.length)];
      if (region === 'south' && mat === FACADE_INDEX.oldTown) mat = FACADE_INDEX.oldTown;
      const h = randRange(rng, height[0], height[1]) * (chance(rng, 0.15) ? 1.15 : 1);
      const roof = chance(rng, roofProb) && (!roofMats || roofMats.includes(mat));
      const rec = {
        x, y: info.y, z, w, d, h, rot, mat, roof, level, region: info.region,
        noAc: region === 'south' && chance(rng, 0.5),
      };
      addBuilding(rec);
      placed++;
    }
    return placed;
  }

  /* ---------- peninsula neighbourhoods ---------- */
  const penPlaced = [];
  penPlaced.push(scatterPlan({
    region: 'pen', levels: [0], count: 9, minDist: 0.55, footprint: [0.32, 0.52], height: [0.55, 1.0],
    mats: [FACADE_INDEX.oldTown, FACADE_INDEX.oldTown, FACADE_INDEX.penWarm, FACADE_INDEX.brick, FACADE_INDEX.penTan],
    roofProb: 0.85, roofMats: [FACADE_INDEX.oldTown, FACADE_INDEX.brick, FACADE_INDEX.penWarm, FACADE_INDEX.penTan], margin: 0.1,
  }));
  penPlaced.push(scatterPlan({
    region: 'pen', levels: [1], count: 17, minDist: 0.56, footprint: [0.36, 0.62], height: [0.8, 1.7],
    mats: [FACADE_INDEX.penWarm, FACADE_INDEX.penTan, FACADE_INDEX.oldTown, FACADE_INDEX.brick, FACADE_INDEX.penGrey, FACADE_INDEX.modern],
    roofProb: 0.4, roofMats: [FACADE_INDEX.penWarm, FACADE_INDEX.penTan, FACADE_INDEX.oldTown, FACADE_INDEX.brick, FACADE_INDEX.penGrey], margin: 0.12,
  }));
  penPlaced.push(scatterPlan({
    region: 'pen', levels: [2], count: 22, minDist: 0.56, footprint: [0.36, 0.68], height: [1.05, 2.5],
    mats: [FACADE_INDEX.penWarm, FACADE_INDEX.penTan, FACADE_INDEX.penGrey, FACADE_INDEX.modern, FACADE_INDEX.brick, FACADE_INDEX.oldTown],
    roofProb: 0.28, roofMats: [FACADE_INDEX.penWarm, FACADE_INDEX.penTan, FACADE_INDEX.penGrey, FACADE_INDEX.oldTown, FACADE_INDEX.brick], margin: 0.11,
  }));
  penPlaced.push(scatterPlan({
    region: 'pen', levels: [3], count: 24, minDist: 0.54, footprint: [0.38, 0.72], height: [1.35, 3.3],
    mats: [FACADE_INDEX.penWarm, FACADE_INDEX.penTan, FACADE_INDEX.penGrey, FACADE_INDEX.modern, FACADE_INDEX.glassBlue, FACADE_INDEX.brick, FACADE_INDEX.officeDark],
    roofProb: 0.16, roofMats: [FACADE_INDEX.penWarm, FACADE_INDEX.penTan, FACADE_INDEX.penGrey, FACADE_INDEX.brick], margin: 0.11,
  }));
  penPlaced.push(scatterPlan({
    region: 'pen', levels: [4], count: 22, minDist: 0.56, footprint: [0.4, 0.78], height: [1.7, 3.9],
    mats: [FACADE_INDEX.penWarm, FACADE_INDEX.penGrey, FACADE_INDEX.modern, FACADE_INDEX.glassBlue, FACADE_INDEX.glassTeal, FACADE_INDEX.officeDark, FACADE_INDEX.brick],
    roofProb: 0.1, roofMats: [FACADE_INDEX.penWarm, FACADE_INDEX.penGrey], margin: 0.11,
  }));
  penPlaced.push(scatterPlan({
    region: 'pen', levels: [5], count: 13, minDist: 0.58, footprint: [0.42, 0.82], height: [1.8, 4.3],
    mats: [FACADE_INDEX.penGrey, FACADE_INDEX.modern, FACADE_INDEX.glassBlue, FACADE_INDEX.glassTeal, FACADE_INDEX.officeDark, FACADE_INDEX.penWarm],
    roofProb: 0.08, roofMats: [FACADE_INDEX.penGrey, FACADE_INDEX.penWarm], margin: 0.11,
  }));

  /* ---------- north bank skyline ---------- */
  // hand-placed skyline icons (height values are above terrace already resolved from terrain)
  const northIcons = [
    { x: -5.9, z: -10.35, w: 0.95, d: 0.85, h: 6.4, mat: 'glassTeal', roof: false, crown: true },
    { x: -7.6, z: -9.5, w: 0.72, d: 0.7, h: 4.1, mat: 'glassBlue' },
    { x: -6.75, z: -8.85, w: 0.58, d: 0.56, h: 3.1, mat: 'penGrey' },
    { x: -4.45, z: -9.35, w: 0.78, d: 0.74, h: 4.8, mat: 'glassBlue', crown: true },
    { x: -3.65, z: -10.7, w: 0.82, d: 0.76, h: 5.7, mat: 'glassTeal' },
    { x: -2.35, z: -9.3, w: 0.62, d: 0.62, h: 3.4, mat: 'modern' },
    { x: 0.15, z: -10.35, w: 0.8, d: 0.75, h: 5.0, mat: 'glassBlue' },
    { x: 2.35, z: -10.55, w: 0.9, d: 0.84, h: 6.3, mat: 'glassTeal', crown: true, citySign: true },
    { x: 4.15, z: -9.45, w: 0.7, d: 0.68, h: 4.5, mat: 'glassBlue' },
    { x: 5.45, z: -9.05, w: 0.6, d: 0.58, h: 3.2, mat: 'penGrey' },
    { x: 6.15, z: -10.1, w: 0.55, d: 0.55, h: 2.5, mat: 'modern' },
    { x: -9.35, z: -9.85, w: 0.6, d: 0.58, h: 2.9, mat: 'penWarm' },
    { x: -8.7, z: -10.95, w: 0.64, d: 0.6, h: 3.7, mat: 'glassBlue' },
    { x: -0.95, z: -11.25, w: 0.68, d: 0.64, h: 4.4, mat: 'glassTeal' },
    { x: 1.25, z: -11.3, w: 0.6, d: 0.58, h: 3.8, mat: 'modern' },
    { x: 3.25, z: -11.35, w: 0.6, d: 0.58, h: 4.2, mat: 'officeDark' },
    { x: -5.0, z: -11.45, w: 0.64, d: 0.6, h: 4.0, mat: 'officeDark' },
  ];
  for (const it of northIcons) {
    const info = terrain.infoAt(it.x, it.z);
    if (!info.inside || info.region !== 'north') continue;
    addBuilding({
      x: it.x, y: info.y, z: it.z, w: it.w, d: it.d, h: it.h, rot: it.rot || 0,
      mat: FACADE_INDEX[it.mat], roof: it.roof || false, level: info.layer, region: 'north', noAc: false,
    });
    if (it.crown) {
      // stepped crown / mechanical penthouse
      const g = facadeBox(it.w * 0.55, 0.34, it.d * 0.55, 1.2, 1.05, 0.8);
      g.translate(it.x, info.y + it.h + 0.17, it.z);
      batches.facades[FACADE_INDEX[it.mat]].push(g);
      batches.tanks.push(cyl(0.035, 0.06, 0.5, 8, it.x, info.y + it.h + 0.58, it.z));
      ctx.glows.push({ x: it.x, y: info.y + it.h + 0.86, z: it.z, color: [1.0, 0.24, 0.16], size: 0.5, phase: it.x * 3.1, mode: 'blink' });
    }
    if (it.citySign) {
      // vertical neon city name on the face turned toward the camera
      const topY = info.y + it.h;
      signs.addNeon('重庆', 0.52, 1.95, it.x, topY - 1.35, it.z + it.d / 2 + 0.035, 0);
    }
  }
  scatterPlan({
    region: 'north', levels: [0, 1], count: 20, minDist: 0.66, footprint: [0.46, 0.84], height: [1.3, 4.6],
    mats: [FACADE_INDEX.glassBlue, FACADE_INDEX.glassTeal, FACADE_INDEX.modern, FACADE_INDEX.penGrey, FACADE_INDEX.northLight, FACADE_INDEX.officeDark, FACADE_INDEX.penWarm],
    roofProb: 0.05, roofMats: [FACADE_INDEX.penWarm], margin: 0.14, tries: 70,
  });

  /* ---------- south bank cottages ---------- */
  scatterPlan({
    region: 'south', levels: [0], count: 4, minDist: 0.62, footprint: [0.32, 0.5], height: [0.6, 1.0],
    mats: [FACADE_INDEX.oldTown, FACADE_INDEX.oldTown, FACADE_INDEX.brick],
    roofProb: 1.0, roofMats: [FACADE_INDEX.oldTown, FACADE_INDEX.brick], margin: 0.1, tries: 90,
  });

  /* ---------- Grand Theatre (Jiangbei) ---------- */
  {
    const baseInfo = terrain.infoAt(0.85, -7.5);
    const baseY = baseInfo.inside ? baseInfo.y : 0.95;
    const tg = new THREE.Group();
    tg.position.set(0.85, baseY, -7.5);
    // podium
    const pod = new THREE.Mesh(cyl(1.65, 1.78, 0.16, 40, 0, 0.08, 0), terrain.materials.paveCoolMat);
    pod.scale.z = 0.62;
    pod.receiveShadow = true;
    pod.castShadow = true;
    tg.add(pod);

    const glassMat = new THREE.MeshStandardMaterial({
      color: '#1c4648', roughness: 0.2, metalness: 0.62, envMapIntensity: 1.4,
      emissive: new THREE.Color('#2fb8a8'), emissiveIntensity: 0.2, flatShading: true,
    });
    ctx.mood.registerEmissive(glassMat, { day: 0.16, night: 1.25, curve: 1.2 });

    const bodyA = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 1), glassMat);
    bodyA.scale.set(1.32, 0.52, 0.72);
    bodyA.position.set(-0.52, 0.56, 0.02);
    bodyA.rotation.y = 0.28;
    bodyA.castShadow = true;
    tg.add(bodyA);
    const bodyB = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 1), glassMat);
    bodyB.scale.set(0.86, 0.42, 0.58);
    bodyB.position.set(0.72, 0.47, -0.12);
    bodyB.rotation.y = -0.38;
    bodyB.castShadow = true;
    tg.add(bodyB);
    // glowing edge ribs
    const ribMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.4, 1.5, 1.35), toneMapped: false });
    ctx.mood.registerSign(ribMat, { day: 0.55, night: 1.6 });
    const ribGeoms = [];
    for (let i = 0; i < 3; i++) {
      const arc = new THREE.TorusGeometry(1.02 + i * 0.11, 0.018, 4, 26, Math.PI * 0.92);
      arc.rotateX(Math.PI / 2);
      arc.rotateY(0.28);
      arc.scale(1.32, 1, 0.72);
      arc.translate(-0.52, 0.52 + i * 0.03, 0.02);
      ribGeoms.push(arc);
    }
    const ribs = new THREE.Mesh(mergeAll(ribGeoms), ribMat);
    tg.add(ribs);
    // little sign
    const signMap = makeTextCanvas('重庆大剧院', {
      width: 420, height: 96, bg: '#102a2c', color: '#aef0e4', border: '#2fb8a8', borderWidth: 4, radius: 8, padding: 12,
    });
    const signMat = new THREE.MeshBasicMaterial({ map: makeTexture(signMap), toneMapped: false });
    ctx.mood.registerSign(signMat, { day: 0.9, night: 1.5 });
    const signMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.22), signMat);
    signMesh.position.set(0.05, 0.36, 0.98);
    tg.add(signMesh);
    group.add(tg);
  }

  /* ---------- facade signs on generic buildings ---------- */
  const shopTexts = SHOP_SIGNS.map((s) => s.text);
  const verticalTexts = ['重庆小面', '山城老火锅', '两江游', '雾都'];
  const sortedByHeight = [...buildings].sort((a, b) => b.h - a.h);
  let neonPlaced = 0;
  for (const b of sortedByHeight) {
    const isPen = b.region === 'pen';
    const isNorth = b.region === 'north';
    if (isPen && b.level >= 1 && b.level <= 5 && b.h > 1.1 && chance(rng, 0.42)) {
      const text = pickOne(rng, shopTexts);
      const sw = Math.min(0.72, Math.max(0.36, b.w * 0.72));
      const sh = sw / 3.0;
      const sy = b.y + Math.min(b.h * 0.52, 0.7 + b.h * 0.14);
      const off = b.d / 2 + 0.035;
      const c = Math.cos(b.rot || 0), s = Math.sin(b.rot || 0);
      signs.addShop(text, sw, sh, b.x + off * s, sy, b.z + off * c, b.rot || 0);
    }
    if (isNorth && b.h > 1.6 && chance(rng, 0.28)) {
      const text = pickOne(rng, shopTexts);
      const sw = Math.min(0.85, Math.max(0.45, b.w * 0.75));
      const sh = sw / 3.0;
      const sy = b.y + 0.55 + (chance(rng, 0.4) ? b.h * 0.4 : 0);
      const off = b.d / 2 + 0.035;
      signs.addShop(text, sw, sh, b.x, sy, b.z + off, 0);
    }
    if (b.region === 'south' && chance(rng, 0.7)) {
      const text = pickOne(rng, ['山城茶馆', '冰粉', '陈麻花', '酸辣粉']);
      const sw = 0.42, sh = sw / 3;
      signs.addShop(text, sw, sh, b.x, b.y + 0.46, b.z + b.d / 2 + 0.035, b.rot || 0);
    }
    if (neonPlaced < 11 && b.h > 1.9 && (isPen || isNorth) && chance(rng, 0.4)) {
      const text = pickOne(rng, verticalTexts);
      const off = b.d / 2 + 0.06;
      const c = Math.cos(b.rot || 0), s = Math.sin(b.rot || 0);
      const nx = b.x + (b.w * 0.34) * c + off * s;
      const nz = b.z - (b.w * 0.34) * s + off * c;
      const nh = Math.min(1.05, 0.55 + b.h * 0.16);
      signs.addNeon(text, nh / 3.6, nh, nx, b.y + b.h * 0.66, nz, b.rot || 0);
      neonPlaced++;
    }
  }

  /* ---------- merge batches into meshes ---------- */
  const allBatches = [
    ...batches.facades.map((g, i) => ({ geoms: g, mat: facadeMats[i], cast: true, name: 'facade_' + FACADE_DEFS[i].name })),
    { geoms: batches.roofs, mat: roofMat, cast: true, name: 'roofs' },
    { geoms: batches.parapets, mat: parapetMat, cast: false, name: 'parapets' },
    { geoms: batches.tanks, mat: tankMat, cast: true, name: 'tanks' },
    { geoms: batches.tanksBlue, mat: tankBlueMat, cast: true, name: 'tanksBlue' },
    { geoms: batches.acs, mat: acMat, cast: false, name: 'acs' },
    { geoms: batches.solar, mat: solarMat, cast: false, name: 'solar' },
    { geoms: batches.antennas, mat: antennaMat, cast: false, name: 'antennas' },
  ];
  let triCount = 0;
  for (const b of allBatches) {
    if (!b.geoms.length) continue;
    const merged = mergeAll(b.geoms);
    triCount += (merged.attributes.position ? merged.attributes.position.count / 3 : 0);
    const mesh = new THREE.Mesh(merged, b.mat);
    mesh.name = b.name;
    mesh.castShadow = b.cast;
    mesh.receiveShadow = true;
    group.add(mesh);
  }

  return { group, buildings, facadeMats, roofMat, signs, materialIndex: FACADE_INDEX };
}
