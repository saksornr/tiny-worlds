import * as THREE from 'three';

// ---------- deterministic RNG ----------
let _s = 1718;
export function rng() { _s |= 0; _s = (_s + 0x6D2B79F5) | 0; let t = Math.imul(_s ^ (_s >>> 15), 1 | _s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
export const rand = (a, b) => a + rng() * (b - a);
export const pick = (arr) => arr[Math.floor(rng() * arr.length) % arr.length];
export const chance = (p) => rng() < p;
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;

// ---------- layout of the miniature (units ~ metres at model scale) ----------
export const VX = [-62, -45, -28, -11, 6, 36];           // Rampart, Dauphine, Bourbon, Royal, Chartres, Decatur
export const HZ = [-40, -23, -6, 11, 28, 45];            // Canal, St Ann, St Peter, Toulouse, Conti, Bienville
export const bankX = (z) => 48 + 4 * Math.sin(z * 0.05 + 0.8) + Math.max(0, z - 20) * 0.1;
export const BASE = { w: 172, d: 112 };

// ---------- canvas textures (all procedural, generated in code) ----------
function canvasTex(w, h, draw, { repeat = false, srgb = true } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  t.anisotropy = 4;
  return t;
}
function speckle(ctx, w, h, n, colors, sMin = 1, sMax = 3) {
  for (let i = 0; i < n; i++) {
    ctx.fillStyle = colors[Math.floor(rng() * colors.length)];
    const s = rand(sMin, sMax);
    ctx.fillRect(rng() * w, rng() * h, s, s);
  }
}

export const TEX = {
  grass: canvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#5d8a3c'; ctx.fillRect(0, 0, w, h);
    speckle(ctx, w, h, 2600, ['#6da344', '#4f7c33', '#7ab254', '#86bd5f', '#557f36'], 1, 4);
    ctx.strokeStyle = 'rgba(120,180,90,.5)'; ctx.lineWidth = 1;
    for (let i = 0; i < 500; i++) { const x = rng() * w, y = rng() * h; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + rand(-2, 2), y - rand(2, 5)); ctx.stroke(); }
  }, { repeat: true }),
  asphalt: canvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#4d545e'; ctx.fillRect(0, 0, w, h);
    speckle(ctx, w, h, 1800, ['#454b52', '#31363c', '#4d535a', '#2c3036'], 1, 3);
  }, { repeat: true }),
  sidewalk: canvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#b5aa97'; ctx.fillRect(0, 0, w, h);
    speckle(ctx, w, h, 1200, ['#c0b5a1', '#a89d88', '#bcb09c'], 1, 3);
    ctx.strokeStyle = 'rgba(90,82,68,.65)'; ctx.lineWidth = 3;
    for (let i = 0; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(i * 64, 0); ctx.lineTo(i * 64, h); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, i * 64); ctx.lineTo(w, i * 64); ctx.stroke(); }
  }, { repeat: true }),
  cobble: canvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#6e6a63'; ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      const g = 120 + Math.floor(rng() * 50);
      ctx.fillStyle = `rgb(${g},${g - 4},${g - 14})`;
      ctx.beginPath(); ctx.roundRect(x * 32 + 2, y * 32 + 2, 28, 28, 9); ctx.fill();
    }
    speckle(ctx, w, h, 400, ['rgba(0,0,0,.15)'], 1, 3);
  }, { repeat: true }),
  brick: canvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#c9b8a4'; ctx.fillRect(0, 0, w, h);
    const bh = 16, bw = 52;
    for (let row = 0; row < h / bh; row++) {
      const off = (row % 2) * bw / 2;
      for (let x = -1; x < w / bw + 1; x++) {
        const tones = ['#9e4a38', '#a8553f', '#93402f', '#ad5b45', '#8f4636'];
        ctx.fillStyle = tones[Math.floor(rng() * tones.length)];
        ctx.fillRect(x * bw + off + 2, row * bh + 2, bw - 4, bh - 4);
      }
    }
    speckle(ctx, w, h, 500, ['rgba(0,0,0,.12)', 'rgba(255,255,255,.06)'], 1, 3);
  }, { repeat: true }),
  wood: canvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#6b4630'; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 46; i++) {
      ctx.strokeStyle = `rgba(${40 + rng() * 40},${24 + rng() * 22},12,${rand(.15, .45)})`;
      ctx.lineWidth = rand(1, 3); const y = rng() * h;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.bezierCurveTo(w * .3, y + rand(-4, 4), w * .7, y + rand(-4, 4), w, y); ctx.stroke();
    }
    ctx.fillStyle = 'rgba(0,0,0,.35)';
    for (let i = 0; i <= 4; i++) ctx.fillRect(0, i * 64 - 1, w, 2);
  }, { repeat: true }),
  roofTile: canvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#a34a32'; ctx.fillRect(0, 0, w, h);
    for (let row = 0; row < 8; row++) for (let x = 0; x < 8; x++) {
      ctx.fillStyle = ['#b2543a', '#9c4430', '#ad5138', '#a04a34'][Math.floor(rng() * 4)];
      ctx.beginPath(); ctx.arc(x * 32 + 16 + (row % 2) * 8, row * 32 + 30, 17, Math.PI, 0); ctx.fill();
      ctx.strokeStyle = 'rgba(60,20,10,.4)'; ctx.stroke();
    }
  }, { repeat: true }),
  water: canvasTex(256, 256, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#6393a8'); grad.addColorStop(.5, '#4d7d99'); grad.addColorStop(1, '#6393a8');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) {
      ctx.strokeStyle = `rgba(${170 + rng() * 60},${200 + rng() * 40},190,${rand(.06, .22)})`;
      ctx.lineWidth = rand(1, 2.5);
      const y = rng() * h, len = rand(18, 70), x = rng() * w;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + len / 2, y + rand(-3, 3), x + len, y); ctx.stroke();
    }
    for (let i = 0; i < 40; i++) { ctx.fillStyle = `rgba(190,170,120,${rand(.05, .16)})`; ctx.fillRect(rng() * w, rng() * h, rand(6, 26), 1.5); }
  }, { repeat: true }),
  railing: canvasTex(128, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#191c1e';
    ctx.fillRect(0, 0, w, 7); ctx.fillRect(0, h - 7, w, 7);
    for (let x = 4; x < w; x += 10) ctx.fillRect(x, 0, 3, h);
    ctx.fillRect(0, h / 2 - 2, w, 4);
  }, { repeat: true }),
  arch: canvasTex(256, 128, (ctx, w, h) => {
    ctx.fillStyle = '#cbb59b'; ctx.fillRect(0, 0, w, h);
    speckle(ctx, w, h, 300, ['rgba(0,0,0,.1)'], 1, 3);
    for (let i = 0; i < 4; i++) {
      const x = i * 64;
      ctx.fillStyle = '#2b2320';
      ctx.beginPath();
      ctx.moveTo(x + 8, h); ctx.lineTo(x + 8, 42); ctx.arc(x + 32, 42, 24, Math.PI, 0); ctx.lineTo(x + 56, h);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,180,90,.28)'; ctx.fillRect(x + 14, 60, 36, h - 60);
    }
  }),
  stained: canvasTex(128, 256, (ctx, w, h) => {
    const cols = ['#b03a3a', '#3050a8', '#d9a441', '#3a7d4f', '#7d3a9e', '#2b7d9e', '#d96f3a'];
    ctx.fillStyle = '#222'; ctx.fillRect(0, 0, w, h);
    const cw = 32, ch = 42;
    for (let y = 0; y < h / ch; y++) for (let x = 0; x < w / cw; x++) {
      ctx.fillStyle = cols[Math.floor(rng() * cols.length)];
      ctx.beginPath();
      if ((x + y) % 2) ctx.rect(x * cw + 2, y * ch + 2, cw - 4, ch - 4);
      else { ctx.moveTo(x * cw + cw / 2, y * ch + 2); ctx.lineTo(x * cw + cw - 2, y * ch + ch - 2); ctx.lineTo(x * cw + 2, y * ch + ch - 2); ctx.closePath(); }
      ctx.fill();
    }
  }),
  winDark: canvasTex(128, 192, (ctx, w, h) => {
    ctx.fillStyle = '#2e4a3a'; ctx.fillRect(0, 0, w, h); // shutters
    ctx.fillStyle = 'rgba(0,0,0,.25)';
    for (let i = 0; i < 6; i++) { ctx.fillRect(4, 12 + i * 30, 26, 4); ctx.fillRect(98, 12 + i * 30, 26, 4); }
    ctx.fillStyle = '#e8dcc2'; ctx.fillRect(30, 2, 68, h - 4);
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#3d6070'); g.addColorStop(.5, '#24414f'); g.addColorStop(1, '#182e3c');
    ctx.fillStyle = g; ctx.fillRect(36, 8, 56, h - 16);
    ctx.fillStyle = 'rgba(200,230,240,.35)'; ctx.beginPath(); ctx.moveTo(40, h - 20); ctx.lineTo(66, 12); ctx.lineTo(80, 12); ctx.lineTo(54, h - 20); ctx.fill();
    ctx.fillStyle = '#e8dcc2'; ctx.fillRect(62, 8, 4, h - 16); ctx.fillRect(36, h / 2 - 2, 56, 4);
  }),
  winLit: canvasTex(128, 192, (ctx, w, h) => {
    ctx.fillStyle = '#241a12'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(0,0,0,.4)';
    for (let i = 0; i < 6; i++) { ctx.fillRect(4, 12 + i * 30, 26, 4); ctx.fillRect(98, 12 + i * 30, 26, 4); }
    ctx.fillStyle = '#4a3820'; ctx.fillRect(30, 2, 68, h - 4);
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#ffd98c'); g.addColorStop(.6, '#ffb85e'); g.addColorStop(1, '#e08a3e');
    ctx.fillStyle = g; ctx.fillRect(36, 8, 56, h - 16);
    ctx.fillStyle = 'rgba(120,60,20,.55)'; ctx.fillRect(36, h * .62, 56, 5); // curtain / sill shadow
    ctx.fillStyle = 'rgba(255,240,200,.8)'; ctx.fillRect(40, 14, 14, 30);
    ctx.fillStyle = '#4a3820'; ctx.fillRect(62, 8, 4, h - 16); ctx.fillRect(36, h / 2 - 2, 56, 4);
  }),
  door: canvasTex(96, 192, (ctx, w, h) => {
    ctx.fillStyle = '#e8dcc2'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#33241d'; ctx.fillRect(10, 26, w - 20, h - 26);
    ctx.fillStyle = '#10181d'; ctx.fillRect(16, 32, w - 32, 44);
    ctx.fillStyle = 'rgba(255,190,100,.35)'; ctx.fillRect(18, 34, 22, 40);
    ctx.strokeStyle = 'rgba(232,220,194,.5)'; ctx.lineWidth = 3;
    ctx.strokeRect(20, 92, w - 40, 42); ctx.strokeRect(20, 142, w - 40, 42);
    ctx.fillStyle = '#c9a24d'; ctx.beginPath(); ctx.arc(w - 22, 104, 5, 0, 7); ctx.fill();
  }),
  shopfront: canvasTex(256, 128, (ctx, w, h) => {
    ctx.fillStyle = '#241c16'; ctx.fillRect(0, 0, w, h);
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#ffcf8a'); g.addColorStop(1, '#c97e3e');
    ctx.fillStyle = g; ctx.fillRect(8, 12, w - 16, h - 24);
    ctx.fillStyle = 'rgba(60,32,12,.8)';
    for (let i = 0; i < 5; i++) ctx.fillRect(18 + i * 48, 22, 5, h - 44);
    ctx.fillStyle = 'rgba(255,244,214,.65)'; ctx.fillRect(14, 16, 60, 26);
    ctx.fillStyle = 'rgba(90,40,14,.85)';
    ctx.beginPath(); ctx.arc(150, 84, 16, 0, 7); ctx.arc(196, 90, 12, 0, 7); ctx.fill();
  }),
  softDot: canvasTex(64, 64, (ctx, w, h) => {
    const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.5, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  }),
  note: canvasTex(64, 64, (ctx) => {
    ctx.fillStyle = '#ffe9a8'; ctx.font = '44px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(255,190,80,.9)'; ctx.shadowBlur = 8;
    ctx.fillText('♪', 32, 34);
  }),
};

const _signCache = new Map();
export function signTexture(text, { bg = '#1d3b2e', fg = '#f7ead0', font = 34, sub = null, border = '#caa15a' } = {}) {
  const key = text + bg + fg + font + (sub || '');
  if (_signCache.has(key)) return _signCache.get(key);
  const t = canvasTex(512, sub ? 160 : 110, (ctx, w, h) => {
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = border; ctx.lineWidth = 5; ctx.strokeRect(7, 7, w - 14, h - 14);
    ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = `bold ${font}px Georgia, serif`;
    ctx.fillText(text, w / 2, sub ? h / 2 - 22 : h / 2 + 2);
    if (sub) { ctx.font = `${Math.round(font * .52)}px Georgia, serif`; ctx.fillStyle = border; ctx.fillText(sub, w / 2, h / 2 + 34); }
  });
  _signCache.set(key, t);
  return t;
}
export function neonTexture(text, color = '#ff5fa2') {
  const key = 'neon' + text + color;
  if (_signCache.has(key)) return _signCache.get(key);
  const t = canvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#14101c'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = color; ctx.lineWidth = 4;
    ctx.shadowColor = color; ctx.shadowBlur = 16;
    ctx.strokeRect(14, 14, w - 28, h - 28); ctx.strokeRect(22, 22, w - 44, h - 44);
    ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.font = 'bold 40px Georgia, serif';
    const words = text.split(' ');
    words.forEach((word, i) => ctx.fillText(word, w / 2, h / 2 + (i - (words.length - 1) / 2) * 48 + 14));
    ctx.font = '30px Georgia, serif'; ctx.fillStyle = '#ffd166'; ctx.shadowColor = '#ffd166';
    ctx.fillText('★ ★ ★', w / 2, 52);
  });
  _signCache.set(key, t);
  return t;
}
export function awningTexture(c1, c2) {
  const key = 'awn' + c1 + c2;
  if (_signCache.has(key)) return _signCache.get(key);
  const t = canvasTex(128, 64, (ctx, w, h) => {
    for (let i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? c1 : c2; ctx.fillRect(i * 16, 0, 16, h); }
    ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(0, h - 6, w, 6);
  }, { repeat: true });
  _signCache.set(key, t);
  return t;
}

// ---------- materials (cached) ----------
const _matCache = new Map();
export function std(color, { rough = 0.88, metal = 0.0, map = null, alphaTest = 0, transparent = false, emissive = 0x000000, emissiveIntensity = 1, side = THREE.FrontSide, flat = false } = {}) {
  const key = [color, rough, metal, map ? map.uuid : '', alphaTest, transparent, emissive, emissiveIntensity, side, flat].join('|');
  if (_matCache.has(key)) return _matCache.get(key);
  const m = new THREE.MeshStandardMaterial({
    color, roughness: rough, metalness: metal, map, alphaTest, transparent, side,
    emissive, emissiveIntensity, flatShading: flat,
  });
  _matCache.set(key, m);
  return m;
}
export const MATS = {
  grass: new THREE.MeshStandardMaterial({ map: TEX.grass, color: 0x9dbb7e, roughness: 1 }),
  asphalt: new THREE.MeshStandardMaterial({ map: TEX.asphalt, color: 0x8f959c, roughness: .95 }),
  sidewalk: new THREE.MeshStandardMaterial({ map: TEX.sidewalk, color: 0xcfc4ae, roughness: .95 }),
  cobble: new THREE.MeshStandardMaterial({ map: TEX.cobble, color: 0xa9a49b, roughness: .9 }),
  brick: new THREE.MeshStandardMaterial({ map: TEX.brick, color: 0xd8c2ae, roughness: .92 }),
  water: new THREE.MeshStandardMaterial({ map: TEX.water, color: 0xcfe4ee, roughness: .12, metalness: .1 }),
  wood: new THREE.MeshStandardMaterial({ map: TEX.wood, color: 0xa87c5c, roughness: .8 }),
  white: std(0xf5efe2, { rough: .82 }),
  cream: std(0xefe3cb, { rough: .85 }),
  ironDark: std(0x232729, { rough: .55, metal: .55 }),
  slate: std(0x647b8f, { rough: .8 }),
  slateDark: std(0x4b5f73, { rough: .85 }),
  gold: std(0xc9a24d, { rough: .32, metal: .85 }),
  bronze: std(0x6e5636, { rough: .42, metal: .8 }),
  trunk: std(0x6b4f36, { rough: 1 }),
  leafA: std(0x4d7a35, { rough: 1, flat: true }),
  leafB: std(0x5f8c3e, { rough: 1, flat: true }),
  leafC: std(0x3d6b2e, { rough: 1, flat: true }),
  moss: std(0x8fa07e, { rough: 1, transparent: true }),
  lampGlobe: new THREE.MeshStandardMaterial({ color: 0xfff2cf, emissive: 0xffc46b, emissiveIntensity: 0, roughness: .4 }),
  windowLit: new THREE.MeshStandardMaterial({ color: 0x6b4a22, emissive: 0xffb84d, emissiveIntensity: 0, roughness: .35 }),
  windowDark: std(0x27404e, { rough: .25, metal: .35 }),
  shopGlow: new THREE.MeshStandardMaterial({ color: 0x7d5a2c, emissive: 0xffc06b, emissiveIntensity: 0, roughness: .4 }),
  headlight: new THREE.MeshStandardMaterial({ color: 0xfff6da, emissive: 0xffe9a8, emissiveIntensity: 0, roughness: .3 }),
  winDarkTex: new THREE.MeshStandardMaterial({ map: TEX.winDark, roughness: .55 }),
  winLitTex: new THREE.MeshStandardMaterial({ map: TEX.winLit, emissive: 0xffffff, emissiveMap: TEX.winLit, emissiveIntensity: .25, roughness: .5 }),
  shopTex: new THREE.MeshStandardMaterial({ map: TEX.shopfront, emissive: 0xffffff, emissiveMap: TEX.shopfront, emissiveIntensity: .18, roughness: .5 }),
  stained: new THREE.MeshStandardMaterial({ map: TEX.stained, emissive: 0xffffff, emissiveMap: TEX.stained, emissiveIntensity: .25, roughness: .4 }),
  neonMats: [],
};
export function neonMat(text, color) {
  const tex = neonTexture(text, color);
  const m = new THREE.MeshStandardMaterial({ map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: .7, color: 0x554e5e, roughness: .6 });
  MATS.neonMats.push(m);
  return m;
}
export function signMat(text, opts) {
  const tex = signTexture(text, opts);
  return new THREE.MeshStandardMaterial({ map: tex, roughness: .7, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: .07 });
}

// ---------- shared geometry + builders ----------
export const GEO = {
  box: new THREE.BoxGeometry(1, 1, 1),
  sphere: new THREE.SphereGeometry(0.5, 18, 13),
  ico: new THREE.IcosahedronGeometry(0.62, 1),
  cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 14),
  cone: new THREE.ConeGeometry(0.5, 1, 14),
  plane: new THREE.PlaneGeometry(1, 1),
  torus: new THREE.TorusGeometry(0.5, 0.09, 8, 22),
  hip: new THREE.CylinderGeometry(0.16, 0.78, 1, 4, 1),
  prism: (() => {
    // triangular prism: profile in XY (base -1..1, apex y=1), extruded along Z -0.5..0.5
    const g = new THREE.BufferGeometry();
    const v = [
      -1, 0, -0.5, 1, 0, -0.5, 0, 1, -0.5,
      -1, 0, 0.5, 0, 1, 0.5, 1, 0, 0.5,
      -1, 0, -0.5, 0, 1, -0.5, 0, 1, 0.5,
      -1, 0, -0.5, 0, 1, 0.5, -1, 0, 0.5,
      1, 0, -0.5, 1, 0, 0.5, 0, 1, 0.5,
      1, 0, -0.5, 0, 1, 0.5, 0, 1, -0.5,
      -1, 0, -0.5, -1, 0, 0.5, 1, 0, 0.5,
      -1, 0, -0.5, 1, 0, 0.5, 1, 0, -0.5,
    ];
    g.setAttribute('position', new THREE.Float32BufferAttribute(v.flat(), 3));
    g.computeVertexNormals();
    return g;
  })(),
};
const _taperCache = new Map();
export function taperedCylGeo(rTop, rBot, seg = 10) {
  const key = rTop + '|' + rBot + '|' + seg;
  if (!_taperCache.has(key)) _taperCache.set(key, new THREE.CylinderGeometry(rTop, rBot, 1, seg));
  return _taperCache.get(key);
}

function finish(mesh, parent, x, y, z, o) {
  mesh.position.set(x, y, z);
  if (o.rx) mesh.rotation.x = o.rx;
  if (o.ry) mesh.rotation.y = o.ry;
  if (o.rz) mesh.rotation.z = o.rz;
  mesh.castShadow = o.cast !== false;
  mesh.receiveShadow = o.recv !== false;
  if (parent) parent.add(mesh);
  return mesh;
}
export function box(parent, mat, x, y, z, sx, sy, sz, o = {}) {
  const m = new THREE.Mesh(GEO.box, mat); m.scale.set(sx, sy, sz);
  return finish(m, parent, x, y, z, o);
}
export function sph(parent, mat, x, y, z, sx, sy, sz, o = {}) {
  const m = new THREE.Mesh(GEO.sphere, mat); m.scale.set(sx, sy, sz);
  return finish(m, parent, x, y, z, o);
}
export function ico(parent, mat, x, y, z, s, o = {}) {
  const m = new THREE.Mesh(GEO.ico, mat);
  m.scale.set(s * (o.sx || 1), s * (o.sy || 1), s * (o.sz || 1));
  if (o.ry) m.rotation.y = o.ry; if (o.rx) m.rotation.x = o.rx;
  m.position.set(x, y, z);
  m.castShadow = o.cast !== false; m.receiveShadow = o.recv !== false;
  if (parent) parent.add(m);
  return m;
}
export function cyl(parent, mat, x, y, z, r, h, o = {}) {
  const m = new THREE.Mesh(GEO.cyl, mat); m.scale.set(r * 2, h, r * 2);
  return finish(m, parent, x, y, z, o);
}
export function cone(parent, mat, x, y, z, r, h, o = {}) {
  const m = new THREE.Mesh(GEO.cone, mat); m.scale.set(r * 2, h, r * 2);
  return finish(m, parent, x, y, z, o);
}
export function plane(parent, mat, x, y, z, w, h, o = {}) {
  const m = new THREE.Mesh(GEO.plane, mat); m.scale.set(w, h, 1);
  return finish(m, parent, x, y, z, { cast: false, ...o });
}
export function hipRoof(parent, mat, x, y, z, w, h, d, o = {}) {
  const m = new THREE.Mesh(GEO.hip, mat);
  m.scale.set(w * 0.91, h, d * 0.91);
  m.rotation.y = Math.PI / 4 + (o.ry || 0);
  m.position.set(x, y, z);
  m.castShadow = o.cast !== false; m.receiveShadow = true;
  if (parent) parent.add(m);
  return m;
}
export function gableRoof(parent, mat, x, y, z, w, h, d, o = {}) {
  const m = new THREE.Mesh(GEO.prism, mat);
  m.scale.set(w / 2, h, d);
  if (o.ry) m.rotation.y = o.ry;
  m.position.set(x, y, z);
  m.castShadow = o.cast !== false; m.receiveShadow = true;
  if (parent) parent.add(m);
  return m;
}

// railing material with alpha-tested ironwork pattern
export const railingMat = new THREE.MeshStandardMaterial({
  map: TEX.railing, alphaTest: 0.35, side: THREE.DoubleSide, color: 0xffffff, roughness: .6, metalness: .4,
});
export function railing(len) {
  const tex = TEX.railing.clone(); tex.needsUpdate = true; tex.wrapS = THREE.RepeatWrapping; tex.repeat.set(Math.max(1, Math.round(len / 1.4)), 1);
  const m = new THREE.MeshStandardMaterial({ map: tex, alphaTest: 0.35, side: THREE.DoubleSide, roughness: .6, metalness: .4 });
  return m;
}

// floating pill label sprite
const _labelCache = new Map();
export function makeLabel(text, { bg = 'rgba(24,20,32,.82)', fg = '#ffe9bd' } = {}) {
  const key = text + bg + fg;
  if (!_labelCache.has(key)) {
    const t = canvasTex(512, 112, (ctx, w, h) => {
      ctx.fillStyle = bg;
      ctx.beginPath(); ctx.roundRect(6, 10, w - 12, h - 20, 44); ctx.fill();
      ctx.strokeStyle = 'rgba(255,210,130,.85)'; ctx.lineWidth = 4; ctx.stroke();
      ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      let fs = 46; const label = text.toUpperCase();
      ctx.font = `bold ${fs}px Georgia, serif`;
      while (ctx.measureText(label).width > w - 52 && fs > 18) { fs -= 2; ctx.font = `bold ${fs}px Georgia, serif`; }
      ctx.fillText(label, w / 2, h / 2 + 3);
    });
    _labelCache.set(key, t);
  }
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: _labelCache.get(key), transparent: true, depthTest: false, opacity: .94 }));
  sp.renderOrder = 40;
  return sp;
}

// curved tube between two points (bead garlands, ropes…)
export function sagTube(parent, mat, a, b, sag, radius = 0.05) {
  const mid = a.clone().add(b).multiplyScalar(0.5); mid.y -= sag;
  const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
  const geo = new THREE.TubeGeometry(curve, 14, radius, 5);
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = false;
  parent.add(m);
  return curve;
}
export const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
