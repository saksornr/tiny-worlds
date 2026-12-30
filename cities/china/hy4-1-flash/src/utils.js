import * as THREE from 'three';

// -----------------------------------------------------------------------------
// Deterministic randomness
// -----------------------------------------------------------------------------
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const rng = mulberry32(20260808);
export const rand = (min = 0, max = 1) => min + (max - min) * rng();
export const randInt = (min, max) => Math.floor(rand(min, max + 1));
export const pick = (arr) => arr[Math.floor(rng() * arr.length)];
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smoothstep = (e0, e1, x) => {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
};

// -----------------------------------------------------------------------------
// CJK availability check (so neon signage still looks great on machines without
// Chinese fonts: falls back to stylized pinyin / Latin neon lettering)
// -----------------------------------------------------------------------------
let cjkCached = null;
export function hasCJKFont() {
  if (cjkCached !== null) return cjkCached;
  try {
    const c = document.createElement('canvas');
    c.width = c.height = 56;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    const font = '40px "PingFang SC","Noto Sans CJK SC","Microsoft YaHei","Heiti SC","Songti SC",sans-serif';
    const sample = (ch) => {
      ctx.clearRect(0, 0, 56, 56);
      ctx.font = font;
      ctx.fillStyle = '#fff';
      ctx.fillText(ch, 4, 44);
      return ctx.getImageData(0, 0, 56, 56).data;
    };
    const a = sample('重');
    const b = sample('餐');
    let diff = 0;
    for (let i = 0; i < a.length; i += 4) diff += Math.abs(a[i] - b[i]);
    cjkCached = diff > 18000;
  } catch {
    cjkCached = false;
  }
  return cjkCached;
}

// -----------------------------------------------------------------------------
// Canvas texture helpers
// -----------------------------------------------------------------------------
export function canvasTexture(canvas, { repeatX = 1, repeatY = 1, srgb = true } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

const facadeCache = new Map();
export function makeFacadeTextures(variant = 0) {
  if (facadeCache.has(variant)) return facadeCache.get(variant);
  const r = mulberry32(9137 + variant * 7717);
  const W = 256, H = 512;
  const color = document.createElement('canvas'); color.width = W; color.height = H;
  const emis = document.createElement('canvas'); emis.width = W; emis.height = H;
  const c = color.getContext('2d'), e = emis.getContext('2d');

  const styles = [
    { wall: '#cfc7b8', slab: '#b9ae9e', frame: '#5c626d', glass: '#2c3e52', lit: 0.42, balconies: true },
    { wall: '#b7bfc4', slab: '#9fa9b0', frame: '#4b5560', glass: '#26384c', lit: 0.36, balconies: true },
    { wall: '#d8c6ad', slab: '#c0aa8d', frame: '#6b5d4d', glass: '#334354', lit: 0.48, balconies: false },
    { wall: '#9fa5a8', slab: '#878e92', frame: '#3e454b', glass: '#1e3042', lit: 0.32, balconies: true },
    { wall: '#c4a99a', slab: '#ab8f80', frame: '#5e4a42', glass: '#2e3c4d', lit: 0.40, balconies: true },
    { wall: '#d3d2c9', slab: '#b5b5ac', frame: '#56606a', glass: '#273c50', lit: 0.38, balconies: false },
  ];
  const st = styles[variant % styles.length];
  c.fillStyle = st.wall; c.fillRect(0, 0, W, H);
  e.fillStyle = '#000'; e.fillRect(0, 0, W, H);

  const cols = 4, rows = 10;
  const cw = W / cols, rh = H / rows;
  // subtle wall mottling / tile grid
  for (let i = 0; i < 800; i++) {
    c.fillStyle = `rgba(${r() > 0.5 ? '255,255,255' : '40,35,30'},${(r() * 0.055).toFixed(3)})`;
    c.fillRect(r() * W, r() * H, 2 + r() * 6, 1 + r() * 3);
  }
  if (variant % 3 === 1) {
    c.strokeStyle = 'rgba(60,70,80,0.16)'; c.lineWidth = 1;
    for (let y = 0; y < H; y += 16) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  }

  for (let row = 0; row < rows; row++) {
    const y0 = row * rh;
    // floor slab band
    c.fillStyle = st.slab; c.fillRect(0, y0 + rh - 7, W, 7);
    c.fillStyle = 'rgba(0,0,0,0.14)'; c.fillRect(0, y0 + rh - 2, W, 2);
    for (let col = 0; col < cols; col++) {
      const x0 = col * cw;
      const padX = cw * 0.16, padY = rh * 0.14;
      const wx = x0 + padX, wy = y0 + padY;
      const ww = cw - padX * 2, wh = rh - padY * 2 - 7;

      // window recess
      c.fillStyle = st.frame; c.fillRect(wx - 2, wy - 2, ww + 4, wh + 4);
      const grad = c.createLinearGradient(wx, wy, wx, wy + wh);
      grad.addColorStop(0, '#141e2b'); grad.addColorStop(0.55, st.glass); grad.addColorStop(1, '#1b2836');
      c.fillStyle = grad; c.fillRect(wx, wy, ww, wh);
      // mullions
      c.fillStyle = st.frame;
      c.fillRect(wx + ww * 0.5 - 1, wy, 2, wh);
      c.fillRect(wx, wy + wh * 0.55, ww, 2);
      // glass glint
      c.fillStyle = 'rgba(190,220,245,0.16)';
      c.beginPath(); c.moveTo(wx, wy); c.lineTo(wx + ww * 0.45, wy); c.lineTo(wx, wy + wh * 0.7); c.fill();

      // lit interior on emissive map
      if (r() < st.lit) {
        const warm = r();
        const colr = warm < 0.68 ? [255, 205, 132] : warm < 0.88 ? [255, 231, 183] : [168, 210, 255];
        const egrad = e.createLinearGradient(wx, wy, wx, wy + wh);
        const alpha = 0.65 + r() * 0.35;
        egrad.addColorStop(0, `rgba(${colr[0]},${colr[1]},${colr[2]},${alpha})`);
        egrad.addColorStop(1, `rgba(${colr[0] * 0.75 | 0},${colr[1] * 0.72 | 0},${colr[2] * 0.7 | 0},${alpha * 0.8})`);
        e.fillStyle = egrad;
        e.fillRect(wx + 1, wy + 1, ww - 2, wh - 2);
        // curtain / furniture silhouette
        if (r() < 0.35) {
          e.fillStyle = 'rgba(0,0,0,0.65)';
          e.fillRect(wx + 1, wy + 1, ww * (0.2 + r() * 0.35), wh - 2);
        }
        e.fillStyle = st.frame;
        e.fillRect(wx + ww * 0.5 - 1, wy, 2, wh);
        e.fillRect(wx, wy + wh * 0.55, ww, 2);
      }

      if (st.balconies && r() < 0.62) {
        // small balcony rail in front of window
        const by = wy + wh - 1;
        c.fillStyle = '#6a7078'; c.fillRect(wx - 5, by, ww + 10, 3);
        c.strokeStyle = 'rgba(70,75,82,0.8)'; c.lineWidth = 1.5;
        c.strokeRect(wx - 5, by - 9, ww + 10, 9);
        for (let k = 0; k <= 5; k++) {
          const bx = wx - 5 + (ww + 10) * k / 5;
          c.beginPath(); c.moveTo(bx, by - 9); c.lineTo(bx, by); c.stroke();
        }
      }
    }
  }
  const result = { map: canvasTexture(color), emissiveMap: canvasTexture(emis) };
  facadeCache.set(variant, result);
  return result;
}

export function makeStoneTexture(kind = 'cliff') {
  const r = mulberry32(kind === 'cliff' ? 4411 : 8821);
  const W = 256, H = 256;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d');
  const base = kind === 'cliff' ? '#6b6257' : '#8e8577';
  x.fillStyle = base; x.fillRect(0, 0, W, H);
  // horizontal rock strata
  for (let i = 0; i < 34; i++) {
    const y = r() * H;
    x.fillStyle = r() > 0.5 ? `rgba(40,34,28,${0.08 + r() * 0.16})` : `rgba(210,198,175,${0.06 + r() * 0.12})`;
    x.fillRect(0, y, W, 1 + r() * 6);
  }
  if (kind === 'wall') {
    x.strokeStyle = 'rgba(48,43,38,0.35)'; x.lineWidth = 1;
    for (let row = 0; row < 8; row++) {
      const y = row * 32;
      x.beginPath(); x.moveTo(0, y); x.lineTo(W, y); x.stroke();
      for (let col = 0; col < 4; col++) {
        const px = col * 64 + (row % 2) * 32;
        x.beginPath(); x.moveTo(px, y); x.lineTo(px, y + 32); x.stroke();
      }
    }
  }
  for (let i = 0; i < 1400; i++) {
    const g = r() > 0.5 ? 255 : 20;
    x.fillStyle = `rgba(${g},${g - 5},${g - 12},${(r() * 0.08).toFixed(3)})`;
    x.fillRect(r() * W, r() * H, 1 + r() * 4, 1 + r() * 3);
  }
  // moss crevices
  for (let i = 0; i < 28; i++) {
    x.fillStyle = `rgba(72,98,58,${(0.06 + r() * 0.14).toFixed(3)})`;
    x.beginPath(); x.ellipse(r() * W, r() * H, 3 + r() * 14, 2 + r() * 7, r() * 3, 0, Math.PI * 2); x.fill();
  }
  return canvasTexture(c);
}

export function makeRoofTileTexture() {
  const W = 128, H = 128;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d');
  x.fillStyle = '#2d3540'; x.fillRect(0, 0, W, H);
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const px = col * 16, py = row * 16;
      const g = x.createLinearGradient(px, py, px + 16, py);
      g.addColorStop(0, '#1e252e'); g.addColorStop(0.5, '#4a5563'); g.addColorStop(1, '#252d37');
      x.fillStyle = g; x.fillRect(px + 1, py, 14, 15);
      x.fillStyle = 'rgba(0,0,0,0.35)'; x.fillRect(px, py + 14, 16, 2);
    }
  }
  return canvasTexture(c, { repeatX: 2, repeatY: 2 });
}

export function makeWoodTexture() {
  const r = mulberry32(776);
  const W = 128, H = 256;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d');
  x.fillStyle = '#5b3a29'; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 90; i++) {
    x.fillStyle = `rgba(${r() > 0.5 ? '30,16,10' : '140,94,62'},${(0.08 + r() * 0.15).toFixed(3)})`;
    x.fillRect(r() * W, 0, 1 + r() * 5, H);
  }
  for (let i = 0; i < 12; i++) {
    x.strokeStyle = 'rgba(25,14,9,0.35)'; x.lineWidth = 1 + r() * 2;
    x.beginPath(); const px = r() * W;
    x.moveTo(px, 0); x.bezierCurveTo(px + r() * 12 - 6, H * 0.3, px + r() * 12 - 6, H * 0.7, px, H); x.stroke();
  }
  return canvasTexture(c);
}

export function makeAwningTexture(colorA = '#c8382c', colorB = '#f6ead3') {
  const W = 128, H = 128;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d');
  for (let i = 0; i < 8; i++) {
    x.fillStyle = i % 2 ? colorB : colorA;
    x.fillRect(i * 16, 0, 16, H);
  }
  return canvasTexture(c, { repeatX: 2, repeatY: 1 });
}

export const SIGN_FALLBACK = {
  '洪崖洞': 'HONGYADONG', '李子坝': 'LIZIBA', '重庆': 'CHONGQING', '火锅': 'HOT POT',
  '小面': 'NOODLES', '山城': 'MOUNTAIN CITY', '茶': 'TEA', '索道': 'CABLEWAY',
  '麻辣烫': 'SPICY POT', '江湖菜': 'LOCAL DISH', '夜市': 'NIGHT MARKET',
  '解放碑': 'JIEFANGBEI', '十八梯': 'SHIBATI', '老火锅': 'OLD HOTPOT',
  '串串香': 'SKEWERS', '巴渝': 'BAYU', '两江': 'TWO RIVERS', '小吃': 'SNACKS',
  '冰粉': 'SWEET ICE', '豆花': 'TOFU', '酒馆': 'TAVERN', '客栈': 'INN',
};

export function makeSignTexture(text, {
  vertical = false, color = '#ff9d4a', border = null, bg = 'rgba(14,10,18,0.92)',
  size = 64, glow = 26,
} = {}) {
  const useCJK = hasCJKFont();
  const label = useCJK ? text : (SIGN_FALLBACK[text] || text);
  const chars = vertical ? [...label] : [label];
  const borderCol = border || color;
  const W = vertical ? 128 : 512;
  const H = vertical ? Math.max(256, chars.length * 92 + 44) : 128;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d');

  // backing panel
  x.fillStyle = bg; x.fillRect(0, 0, W, H);
  x.strokeStyle = borderCol; x.lineWidth = 4;
  x.shadowColor = color; x.shadowBlur = 16;
  x.strokeRect(7, 7, W - 14, H - 14);
  x.shadowBlur = 0;
  x.strokeStyle = 'rgba(255,255,255,0.22)'; x.lineWidth = 1;
  x.strokeRect(13, 13, W - 26, H - 26);

  x.textAlign = 'center'; x.textBaseline = 'middle';
  if (vertical) {
    const step = (H - 40) / chars.length;
    chars.forEach((ch, i) => {
      x.font = `bold ${Math.min(74, step * 0.8)}px "PingFang SC","Noto Sans CJK SC","Microsoft YaHei",sans-serif`;
      const cy = 20 + step * (i + 0.5);
      x.shadowColor = color; x.shadowBlur = glow; x.fillStyle = color;
      x.fillText(ch, W / 2, cy);
      x.shadowBlur = 6; x.fillStyle = '#fff8ec';
      x.fillText(ch, W / 2, cy);
    });
  } else {
    const fontSize = label.length > 8 ? 52 : label.length > 5 ? 68 : 84;
    x.font = `bold ${fontSize}px "PingFang SC","Noto Sans CJK SC","Microsoft YaHei",sans-serif`;
    x.shadowColor = color; x.shadowBlur = glow; x.fillStyle = color;
    x.fillText(label, W / 2, H / 2 + 2);
    x.shadowBlur = 4; x.fillStyle = '#fff9ef';
    x.fillText(label, W / 2, H / 2 + 2);
  }
  const tex = canvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

export function makeSoftDiscTexture(inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)') {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d');
  const g = x.createRadialGradient(64, 64, 2, 64, 64, 62);
  g.addColorStop(0, inner); g.addColorStop(0.25, 'rgba(255,255,255,0.45)');
  g.addColorStop(0.62, 'rgba(255,255,255,0.12)'); g.addColorStop(1, outer);
  x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function makePlaqueTexture() {
  const W = 1024, H = 192;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#d3ae6b'); g.addColorStop(0.45, '#a57c3d'); g.addColorStop(1, '#6d4d22');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.strokeStyle = '#f7dfa8'; x.lineWidth = 4; x.strokeRect(10, 10, W - 20, H - 20);
  x.strokeStyle = 'rgba(40,24,8,0.55)'; x.lineWidth = 1; x.strokeRect(18, 18, W - 36, H - 36);
  x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillStyle = '#2d1c09';
  const cjk = hasCJKFont();
  x.font = `bold ${cjk ? 72 : 54}px "Songti SC","STSong","Noto Serif CJK SC",Georgia,serif`;
  x.fillText(cjk ? '重 庆 · 山 城' : 'CHONGQING', W / 2, 68);
  x.font = 'bold 26px Georgia, serif';
  x.fillText(cjk ? 'CHONGQING  ·  THE 8D MOUNTAIN CITY' : 'THE 8D MOUNTAIN CITY · MINIATURE DIORAMA', W / 2, 138);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function makeClockTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d');
  x.fillStyle = '#f5ead2'; x.beginPath(); x.arc(64, 64, 60, 0, Math.PI * 2); x.fill();
  x.strokeStyle = '#3b2d20'; x.lineWidth = 5; x.stroke();
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2;
    x.strokeStyle = '#3b2d20'; x.lineWidth = i % 3 === 0 ? 4 : 2;
    x.beginPath();
    x.moveTo(64 + Math.sin(a) * 44, 64 - Math.cos(a) * 44);
    x.lineTo(64 + Math.sin(a) * 53, 64 - Math.cos(a) * 53);
    x.stroke();
  }
  x.strokeStyle = '#20160e'; x.lineCap = 'round';
  x.lineWidth = 5; x.beginPath(); x.moveTo(64, 64); x.lineTo(90, 48); x.stroke();
  x.lineWidth = 3; x.beginPath(); x.moveTo(64, 64); x.lineTo(40, 34); x.stroke();
  x.fillStyle = '#b33a2c'; x.beginPath(); x.arc(64, 64, 4, 0, Math.PI * 2); x.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// -----------------------------------------------------------------------------
// Geometry helpers
// -----------------------------------------------------------------------------
export function addBox(parent, w, h, d, material, x, y, z, opts = {}) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = opts.cast !== undefined ? opts.cast : true;
  mesh.receiveShadow = opts.receive !== undefined ? opts.receive : true;
  if (opts.rot) mesh.rotation.set(opts.rot[0] || 0, opts.rot[1] || 0, opts.rot[2] || 0);
  parent.add(mesh);
  return mesh;
}

export function addCyl(parent, rTop, rBot, h, material, x, y, z, seg = 10, opts = {}) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, h, seg), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = opts.cast !== undefined ? opts.cast : true;
  mesh.receiveShadow = opts.receive !== undefined ? opts.receive : true;
  if (opts.rot) mesh.rotation.set(opts.rot[0] || 0, opts.rot[1] || 0, opts.rot[2] || 0);
  parent.add(mesh);
  return mesh;
}

export function addSphere(parent, r, material, x, y, z, seg = 10, opts = {}) {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.max(6, seg - 2)), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = opts.cast !== undefined ? opts.cast : false;
  mesh.receiveShadow = opts.receive !== undefined ? opts.receive : false;
  parent.add(mesh);
  return mesh;
}

// Traditional upturned-eave Chinese roof built procedurally from a parametric grid
export function makeChineseRoofGeometry(w, d, rise = 1.3, cornerLift = 0.65, segX = 10, segZ = 8) {
  const geo = new THREE.BufferGeometry();
  const pos = [], uv = [], idx = [];
  for (let iz = 0; iz <= segZ; iz++) {
    const v = (iz / segZ) * 2 - 1;
    for (let ix = 0; ix <= segX; ix++) {
      const u = (ix / segX) * 2 - 1;
      const slope = rise * (1 - Math.pow(Math.abs(v), 1.45));
      const ridgeArc = rise * 0.16 * (1 - u * u) * (1 - Math.abs(v));
      const lift = cornerLift * Math.pow(Math.abs(u), 3.2) * Math.pow(Math.abs(v), 2.4);
      pos.push(u * w / 2, slope + ridgeArc + lift, v * d / 2);
      uv.push(ix / segX * 2, iz / segZ * 2);
    }
  }
  for (let iz = 0; iz < segZ; iz++) {
    for (let ix = 0; ix < segX; ix++) {
      const a = iz * (segX + 1) + ix;
      const b = a + 1;
      const c = a + segX + 1;
      const d2 = c + 1;
      idx.push(a, c, b, b, c, d2);
    }
  }
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

// Sweep a rectangular cross-section along a 3D Curve
export function makeSweptBeam(curve, width, height, segments = 96, closed = false) {
  const frames = curve.computeFrenetFrames(segments, closed);
  const pos = [], uv = [], idx = [];
  const hw = width / 2, hh = height / 2;
  const corners = [
    [-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh],
  ];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const p = curve.getPointAt(t);
    const N = frames.normals[i], B = frames.binormals[i];
    for (let k = 0; k < 4; k++) {
      const [cx, cy] = corners[k];
      pos.push(p.x + N.x * cx + B.x * cy, p.y + N.y * cx + B.y * cy, p.z + N.z * cx + B.z * cy);
      uv.push(k / 4, t * 16);
    }
  }
  const faces = [[0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];
  for (let i = 0; i < segments; i++) {
    for (const [a, b, c, d2] of faces) {
      const v0 = i * 4 + a, v1 = i * 4 + b, v2 = i * 4 + c, v3 = i * 4 + d2;
      idx.push(v0, v1, v2, v0, v2, v3);
    }
  }
  // caps if not closed
  if (!closed) {
    idx.push(0, 2, 1, 0, 3, 2);
    const s = segments * 4;
    idx.push(s, s + 1, s + 2, s, s + 2, s + 3);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

export function shoreZ(x) {
  let z = 11.4 + 2.2 * Math.sin(x * 0.075 + 0.4) + 1.05 * Math.sin(x * 0.19);
  if (x > 23) z -= Math.pow((x - 23) / 23, 1.35) * 16;
  if (x < -34) z -= Math.pow((-34 - x) / 12, 1.5) * 4;
  return z;
}

export const TIER_HEIGHTS = [2.6, 5.2, 8.0, 11.2, 14.4, 17.6];
export const TIER_OFFSETS = [0, 2.0, 5.2, 10.0, 16.4, 23.2];

// Returns approximate terrace ground height at (x,z)
export function groundAt(x, z) {
  const sz = shoreZ(x);
  if (z > sz) return 0.85;
  for (let k = TIER_OFFSETS.length - 1; k >= 0; k--) {
    if (z < sz - TIER_OFFSETS[k]) return TIER_HEIGHTS[k];
  }
  return TIER_HEIGHTS[0];
}
