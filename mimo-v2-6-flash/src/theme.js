// ============================================================================
//  theme.js — 南北阁 · palette, procedural canvas textures, shared materials
//  Everything here is generated in code: no external assets, no image files.
// ============================================================================
import * as THREE from 'three';

/* ------------------------------------------------------------------ random */
export function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const rng = mulberry32(20261225);
export const rr = (a, b) => a + (b - a) * rng();
export const ri = (a, b) => Math.floor(rr(a, b + 1));
export const pick = (arr) => arr[Math.floor(rng() * arr.length) % arr.length];
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smoothstep = (e0, e1, x) => {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
};

/* ----------------------------------------------------------------- palette */
export const PAL = {
  lacquer: 0x241a13, lacquerHi: 0x42301f, lacquerEdge: 0x6b4a28,
  vermilion: 0xb23a2c, vermilionDark: 0x7d251b, vermilionDeep: 0x5e1a13,
  gold: 0xd8b46a, goldBright: 0xf2dda4, brass: 0xb98f45,
  jade: 0x2f6b5b, jadeDark: 0x1d473d,
  indigo: 0x2b3a55, indigoDeep: 0x1b2739,
  cream: 0xece3d0, wallWhite: 0xe6dece,
  stone: 0x9b958a, stoneDark: 0x6f6a61, stoneLight: 0xbdb6a8,
  wood: 0x6f4a2c, woodDark: 0x4a3020, woodPale: 0x9a7248,
  roofGrey: 0x4a545e, roofDark: 0x333b43, roofJade: 0x2c5a52,
  ink: 0x1b1815, inkSoft: 0x2e2a25,
  leaf: 0x4d7d3b, leafDark: 0x2f5228, leafLight: 0x78a84c, leafYellow: 0x93a84a,
  pine: 0x37623c, bamboo: 0x86ad4f, bambooDark: 0x5d7f36,
  paper: 0xf5e9cc, silk: 0xe7d9bd,
  waterDeep: 0x0f3540, waterShallow: 0x49968c,
  skin: 0xe9c49b, hair: 0x191512,
  lotus: 0xefa9bd, lotusWhite: 0xf6efe6, reed: 0x6f9146,
  nightGlow: 0xffcf7a,
};

/* ------------------------------------------------------------- canvas utils */
function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}
const _texCache = new Map();
export function canvasTex(w, h, draw, opts = {}) {
  const { repeat = [1, 1], srgb = true, key = null, aniso = 8, wrap = THREE.RepeatWrapping } = opts;
  if (key && _texCache.has(key)) return _texCache.get(key);
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  draw(ctx, w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = wrap;
  t.repeat.set(repeat[0], repeat[1]);
  t.anisotropy = aniso;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.needsUpdate = true;
  if (key) _texCache.set(key, t);
  return t;
}

function speckle(ctx, w, h, n, colors, minR, maxR, alpha) {
  for (let i = 0; i < n; i++) {
    ctx.globalAlpha = alpha * (0.35 + Math.random() * 0.65);
    ctx.fillStyle = colors[(Math.random() * colors.length) | 0];
    const r = minR + Math.random() * (maxR - minR);
    ctx.beginPath();
    ctx.arc(Math.random() * w, Math.random() * h, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}
function hex(n) { return '#' + n.toString(16).padStart(6, '0'); }
function shade(n, f) {
  const c = new THREE.Color(n);
  if (f > 0) c.lerp(new THREE.Color(0xffffff), f);
  else c.lerp(new THREE.Color(0x000000), -f);
  return '#' + c.getHexString();
}

/* ---------------------------------------------------------- texture library */
export const TEX = {
  /* grey masonry blocks — pavilion platforms, walls, bridges */
  stone: () => canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#9b958a'; g.fillRect(0, 0, w, h);
    speckle(g, w, h, 2600, ['#8d877c', '#a7a196', '#918b80', '#b0aa9e'], 1, 4, 0.5);
    const rows = 7, rh = h / rows;
    g.strokeStyle = 'rgba(70,66,60,.55)'; g.lineWidth = 3;
    for (let r = 0; r <= rows; r++) {
      const y = r * rh + (Math.random() - 0.5) * 3;
      g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
      const cols = 5, cw = w / cols;
      const off = (r % 2) * cw * 0.5;
      for (let c = 0; c <= cols; c++) {
        const x = c * cw + off + (Math.random() - 0.5) * 4;
        g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + rh); g.stroke();
      }
    }
    g.fillStyle = 'rgba(255,255,255,.07)';
    for (let r = 0; r < rows; r++) g.fillRect(0, r * rh, w, 3);
  }, { key: 'stone' }),

  /* pale plaster — garden walls */
  plaster: () => canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#e7dfcd'; g.fillRect(0, 0, w, h);
    speckle(g, w, h, 3000, ['#ddd4c1', '#efe8d8', '#d6cdb9', '#e3daca'], 1, 6, 0.5);
    const grd = g.createLinearGradient(0, 0, 0, h);
    grd.addColorStop(0, 'rgba(255,255,255,.12)');
    grd.addColorStop(0.7, 'rgba(0,0,0,0)');
    grd.addColorStop(1, 'rgba(80,70,55,.22)');
    g.fillStyle = grd; g.fillRect(0, 0, w, h);
  }, { key: 'plaster' }),

  /* wooden planks — decks, boats, corridors */
  planks: () => canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#6f4a2c'; g.fillRect(0, 0, w, h);
    const n = 8, ph = h / n;
    for (let i = 0; i < n; i++) {
      const y = i * ph;
      g.fillStyle = `rgba(${90 + Math.random() * 30 | 0},${60 + Math.random() * 20 | 0},${34 + Math.random() * 14 | 0},1)`;
      g.fillRect(0, y, w, ph - 2);
      for (let k = 0; k < 26; k++) {
        g.globalAlpha = 0.16;
        g.strokeStyle = Math.random() > 0.5 ? '#3d2716' : '#9a7248';
        g.lineWidth = 0.6 + Math.random() * 1.6;
        const yy = y + Math.random() * ph;
        g.beginPath(); g.moveTo(0, yy);
        for (let x = 0; x <= w; x += 32) g.lineTo(x, yy + Math.sin(x * 0.03 + i) * 2.2);
        g.stroke();
      }
      g.globalAlpha = 1;
      g.fillStyle = 'rgba(30,18,10,.55)'; g.fillRect(0, y + ph - 2, w, 2);
    }
  }, { key: 'planks' }),

  /* glazed roof tiles — rows of round tile ends + ridges */
  roof: (base, dark) => canvasTex(512, 512, (g, w, h) => {
    const b = hex(base), d = hex(dark);
    g.fillStyle = b; g.fillRect(0, 0, w, h);
    const cols = 16, cw = w / cols;
    for (let c = 0; c < cols; c++) {
      const x = c * cw;
      const grd = g.createLinearGradient(x, 0, x + cw, 0);
      grd.addColorStop(0, 'rgba(0,0,0,.30)');
      grd.addColorStop(0.42, 'rgba(255,255,255,.16)');
      grd.addColorStop(0.6, 'rgba(255,255,255,.04)');
      grd.addColorStop(1, 'rgba(0,0,0,.34)');
      g.fillStyle = grd; g.fillRect(x, 0, cw, h);
      g.strokeStyle = 'rgba(0,0,0,.42)'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke();
    }
    const rows = 13, rh = h / rows;
    for (let r = 0; r < rows; r++) {
      const y = r * rh;
      g.strokeStyle = 'rgba(0,0,0,.34)'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
      g.strokeStyle = 'rgba(255,255,255,.14)'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(0, y + 3); g.lineTo(w, y + 3); g.stroke();
      // tile ends (瓦当) along each row
      for (let c = 0; c < cols; c++) {
        const cx = c * cw + cw * 0.5;
        g.strokeStyle = 'rgba(0,0,0,.30)'; g.lineWidth = 2;
        g.beginPath(); g.arc(cx, y + rh * 0.62, cw * 0.36, Math.PI, 0); g.stroke();
        g.fillStyle = 'rgba(255,255,255,.10)';
        g.beginPath(); g.arc(cx, y + rh * 0.62 - 1.5, cw * 0.30, Math.PI, 0); g.fill();
      }
    }
    speckle(g, w, h, 900, [b, d, '#ffffff'], 1, 3, 0.25);
  }, { key: 'roof' + base }),

  /* grass / moss ground */
  grass: () => canvasTex(1024, 1024, (g, w, h) => {
    g.fillStyle = '#5d7c3f'; g.fillRect(0, 0, w, h);
    speckle(g, w, h, 5200, ['#54713a', '#688a46', '#4e6b37', '#74964e', '#5f8042'], 3, 22, 0.5);
    speckle(g, w, h, 2400, ['#41592d', '#3b5229'], 2, 9, 0.4);
    speckle(g, w, h, 900, ['#8fa862', '#a3b873'], 1, 5, 0.35);
    for (let i = 0; i < 1500; i++) {
      g.globalAlpha = 0.35;
      g.strokeStyle = Math.random() > 0.5 ? '#7ea154' : '#48612f';
      g.lineWidth = 1;
      const x = Math.random() * w, y = Math.random() * h, l = 4 + Math.random() * 7;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + (Math.random() - .5) * 4, y - l); g.stroke();
    }
    g.globalAlpha = 1;
  }, { key: 'grass' }),

  /* pebble / flagstone path */
  pebble: () => canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#8d8578'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 620; i++) {
      const r = 5 + Math.random() * 13;
      const x = Math.random() * w, y = Math.random() * h;
      const v = 130 + Math.random() * 70;
      g.fillStyle = `rgb(${v | 0},${(v * .97) | 0},${(v * .88) | 0})`;
      g.beginPath();
      g.ellipse(x, y, r, r * (0.7 + Math.random() * 0.5), Math.random() * 3, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = 'rgba(60,55,48,.5)'; g.lineWidth = 1.4; g.stroke();
      g.fillStyle = 'rgba(255,255,255,.18)';
      g.beginPath(); g.ellipse(x - r * .25, y - r * .3, r * .5, r * .34, 0, 0, Math.PI * 2); g.fill();
    }
    speckle(g, w, h, 1500, ['#6d675c', '#a49c8e'], 1, 4, 0.4);
  }, { key: 'pebble' }),

  /* rice-paper lattice — used as map AND emissive map at night */
  lattice: () => canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#f3e7c8'; g.fillRect(0, 0, w, h);
    speckle(g, w, h, 900, ['#efe0be', '#f9f0d8', '#e9dbb8'], 2, 12, 0.5);
    g.strokeStyle = '#5a3d24'; g.lineWidth = 9;
    const n = 6, s = w / n;
    for (let i = 0; i <= n; i++) {
      g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, h); g.stroke();
      g.beginPath(); g.moveTo(0, i * s); g.lineTo(w, i * s); g.stroke();
    }
    g.strokeStyle = 'rgba(90,61,36,.75)'; g.lineWidth = 4;
    for (let i = 0; i <= n; i++) {
      for (let j = 0; j <= n; j++) {
        const x = i * s, y = j * s;
        g.strokeRect(x - s * .24, y - s * .24, s * .48, s * .48);
      }
    }
    g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 3;
    for (let i = 0; i <= n; i++) {
      g.beginPath(); g.moveTo(i * s - 4, 0); g.lineTo(i * s - 4, h); g.stroke();
    }
  }, { key: 'lattice' }),

  /* soft radial glow for sprites */
  glow: () => canvasTex(256, 256, (g, w, h) => {
    const grd = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    grd.addColorStop(0, 'rgba(255,255,255,1)');
    grd.addColorStop(0.18, 'rgba(255,245,220,.72)');
    grd.addColorStop(0.45, 'rgba(255,225,170,.22)');
    grd.addColorStop(1, 'rgba(255,210,150,0)');
    g.fillStyle = grd; g.fillRect(0, 0, w, h);
  }, { key: 'glow', wrap: THREE.ClampToEdgeWrapping }),

  /* fluffy cloud blob */
  cloud: () => canvasTex(512, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    for (let i = 0; i < 34; i++) {
      const cx = w * (0.12 + Math.random() * 0.76);
      const cy = h * (0.42 + (Math.random() - 0.5) * 0.42);
      const r = h * (0.12 + Math.random() * 0.3);
      const grd = g.createRadialGradient(cx, cy, 0, cx, cy, r);
      grd.addColorStop(0, 'rgba(255,255,255,.55)');
      grd.addColorStop(0.6, 'rgba(255,255,255,.22)');
      grd.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = grd;
      g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill();
    }
  }, { key: 'cloud', wrap: THREE.ClampToEdgeWrapping, srgb: true }),

  /* weathered rock */
  rock: () => canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#8b877f'; g.fillRect(0, 0, w, h);
    speckle(g, w, h, 3400, ['#7d7970', '#98948b', '#6f6b63', '#a5a099'], 2, 26, 0.5);
    for (let i = 0; i < 46; i++) {
      g.globalAlpha = 0.3;
      g.strokeStyle = '#5d5a53'; g.lineWidth = 1 + Math.random() * 3;
      g.beginPath();
      let x = Math.random() * w, y = Math.random() * h;
      g.moveTo(x, y);
      for (let k = 0; k < 6; k++) { x += (Math.random() - .5) * 90; y += (Math.random() - .5) * 90; g.lineTo(x, y); }
      g.stroke();
    }
    g.globalAlpha = 1;
    speckle(g, w, h, 700, ['#5f7a4a', '#4f6a3d'], 2, 8, 0.3); // moss
  }, { key: 'rock' }),

  /* silk / cloth for banners and parasols */
  silk: () => canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#e7d9bd'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < h; i += 3) {
      g.globalAlpha = 0.12;
      g.fillStyle = i % 6 ? '#fff' : '#8a7a5e';
      g.fillRect(0, i, w, 1.5);
    }
    g.globalAlpha = 1;
  }, { key: 'silk' }),
};

/* ------------------------------------------------------------ wind sway hook */
export const WIND = { value: 0 };
const _windMats = [];
export function windy(mat, { amp = 0.12, speed = 1, height = 3, phaseFrom = 'world' } = {}) {
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uWind = WIND;
    shader.uniforms.uAmp = { value: amp };
    shader.uniforms.uSpeed = { value: speed };
    shader.uniforms.uH = { value: height };
    shader.vertexShader =
      'uniform float uWind;uniform float uAmp;uniform float uSpeed;uniform float uH;\n' +
      shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      vec3 wOrigin = modelMatrix[3].xyz;
      #ifdef USE_INSTANCING
        wOrigin += instanceMatrix[3].xyz;
      #endif
      float wPh = fract(sin(dot(wOrigin, vec3(12.9898,78.233,37.719))) * 43758.5453);
      float wA = uWind * uSpeed + wPh * 6.2831;
      float wW = clamp(position.y / max(uH, 0.001), 0.0, 1.0);
      wW = wW * wW;
      transformed.x += sin(wA) * uAmp * wW;
      transformed.z += cos(wA * 0.81 + 1.3) * uAmp * 0.72 * wW;
      transformed.y += sin(wA * 1.7) * uAmp * 0.16 * wW;
      `
    );
  };
  mat.customProgramCacheKey = () =>
    `wind|${amp.toFixed(3)}|${speed.toFixed(3)}|${height.toFixed(3)}|${phaseFrom}`;
  _windMats.push(mat);
  return mat;
}

/* --------------------------------------------------------------- materials */
export function std(o = {}) {
  return new THREE.MeshStandardMaterial(Object.assign({ roughness: 0.88, metalness: 0.0 }, o));
}

export const MAT = {};
export function buildSharedMaterials() {
  const T = TEX;
  MAT.vermilion = std({ color: PAL.vermilion, roughness: 0.55 });
  MAT.vermilionDark = std({ color: PAL.vermilionDark, roughness: 0.62 });
  MAT.gold = std({ color: PAL.gold, roughness: 0.32, metalness: 0.75 });
  MAT.goldSoft = std({ color: PAL.goldBright, roughness: 0.45, metalness: 0.5 });
  MAT.brass = std({ color: PAL.brass, roughness: 0.4, metalness: 0.7 });

  MAT.stone = std({ color: 0xffffff, map: T.stone(), roughness: 0.95 });
  MAT.stoneDark = std({ color: 0x8a857c, map: T.stone(), roughness: 0.95 });
  MAT.stoneLight = std({ color: 0xd8d2c4, map: T.stone(), roughness: 0.92 });
  MAT.plaster = std({ color: 0xffffff, map: T.plaster(), roughness: 0.95 });
  MAT.wood = std({ color: 0xffffff, map: T.planks(), roughness: 0.8 });
  MAT.woodDark = std({ color: 0x6b4526, map: T.planks(), roughness: 0.85 });
  MAT.woodPale = std({ color: 0xc79a68, map: T.planks(), roughness: 0.85 });

  MAT.roofGrey = std({ color: 0xffffff, map: T.roof(PAL.roofGrey, PAL.roofDark), roughness: 0.6, metalness: 0.05 });
  MAT.roofJade = std({ color: 0xffffff, map: T.roof(PAL.roofJade, 0x1c4039), roughness: 0.5, metalness: 0.08 });
  MAT.roofDark = std({ color: 0xffffff, map: T.roof(PAL.roofDark, 0x22272c), roughness: 0.62 });
  MAT.roofWarm = std({ color: 0xffffff, map: T.roof(0x6a4b3a, 0x432d21), roughness: 0.7 });

  MAT.paper = std({ color: 0xffffff, map: T.lattice(), roughness: 0.9, emissive: 0x000000 });
  MAT.grass = std({ color: 0xffffff, map: T.grass(), roughness: 1 });
  MAT.pebble = std({ color: 0xffffff, map: T.pebble(), roughness: 1 });
  MAT.rock = std({ color: 0xffffff, map: T.rock(), roughness: 1, flatShading: true });
  MAT.silk = std({ color: 0xffffff, map: T.silk(), roughness: 0.85, side: THREE.DoubleSide });

  MAT.ink = std({ color: PAL.ink, roughness: 0.7 });
  MAT.lacquer = std({ color: PAL.lacquer, roughness: 0.35, metalness: 0.15 });
  MAT.lacquerHi = std({ color: PAL.lacquerHi, roughness: 0.4, metalness: 0.12 });
  return MAT;
}
