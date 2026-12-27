// Every image in the city is painted here with Canvas 2D at runtime: no downloaded textures.
import * as THREE from 'three';
import { makeRng, fbm, clamp } from './rng.js';
import { HW, HD, ROADS, PLAZAS, waterSDF, PADDIES } from '../world/layout.js';

export const FONT = `"Kaiti SC","STKaiti","KaiTi","Noto Serif CJK SC","Noto Serif SC","Songti SC","SimSun",serif`;
export const SANS = `"PingFang SC","Microsoft YaHei","Noto Sans CJK SC","Noto Sans SC",sans-serif`;

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')];
}
export function tex(c, { srgb = true, repeat = false, aniso = 8 } = {}) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = aniso;
  return t;
}

/* ------------------------------------------------------------------ sign atlas */
export class SignAtlas {
  constructor(width = 2048, height = 4096) {
    this.W = width;
    this.H = height;
    [this.c, this.g] = canvas(width, height);
    this.g.fillStyle = '#7a1f16';
    this.g.fillRect(0, 0, width, height);
    this.x = 4;
    this.y = 4;
    this.row = 0;
    this.cache = new Map();
    this.texture = tex(this.c, { aniso: 8 });
  }
  alloc(w, h) {
    if (this.x + w + 4 > this.W) {
      this.x = 4;
      this.y += this.row + 8;
      this.row = 0;
    }
    if (this.y + h + 4 > this.H) throw new Error('sign atlas is full');
    const r = { x: this.x, y: this.y, w, h };
    this.x += w + 8;
    this.row = Math.max(this.row, h);
    return r;
  }
  rect(r) {
    return { u0: r.x / this.W, u1: (r.x + r.w) / this.W, v0: 1 - (r.y + r.h) / this.H, v1: 1 - r.y / this.H, aspect: r.w / r.h };
  }
  /** text board. style: red | black | gold | green | white | blue | paper | couplet */
  text(str, { vertical = false, style = 'red', size = 72, border = true, sub = '' } = {}) {
    const key = [str, vertical, style, size, border, sub].join('|');
    if (this.cache.has(key)) return this.cache.get(key);
    const chars = [...str];
    const g = this.g;
    g.font = `bold ${size}px ${FONT}`;
    const pad = size * 0.28;
    let w, h;
    if (vertical) {
      w = size + pad * 2;
      h = size * 1.08 * chars.length + pad * 2;
    } else {
      w = g.measureText(str).width + pad * 2.4;
      h = size + pad * 2 + (sub ? size * 0.42 : 0);
    }
    w = Math.ceil(w);
    h = Math.ceil(h);
    const r = this.alloc(w, h);
    const styles = {
      red: ['#a8231a', '#ffd66b', '#e9b24a'],
      black: ['#1d1712', '#f0c566', '#b98d38'],
      gold: ['#c9962f', '#5a1208', '#6e2a10'],
      green: ['#1f5c4a', '#f3ead2', '#d9c590'],
      white: ['#efe8da', '#7b1b12', '#8d6a4a'],
      blue: ['#1f4a7a', '#ffffff', '#cfe0f5'],
      paper: ['#c4281c', '#141006', '#e2a93a'],
      couplet: ['#cc2a1e', '#1a1206', '#cc2a1e'],
      stone: ['#8b8579', '#2b2118', '#a9a294'],
    };
    const [bg, fg, edge] = styles[style] || styles.red;
    g.save();
    g.translate(r.x, r.y);
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    if (border) {
      g.strokeStyle = edge;
      g.lineWidth = Math.max(3, size * 0.07);
      g.strokeRect(g.lineWidth, g.lineWidth, w - 2 * g.lineWidth, h - 2 * g.lineWidth);
    }
    g.fillStyle = fg;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = `bold ${size}px ${FONT}`;
    if (vertical) chars.forEach((ch, i) => g.fillText(ch, w / 2, pad + size * 1.08 * (i + 0.5)));
    else {
      g.fillText(str, w / 2, pad + size * 0.54);
      if (sub) {
        g.font = `${size * 0.34}px ${SANS}`;
        g.fillText(sub, w / 2, pad + size * 1.24, w - pad);
      }
    }
    g.restore();
    const out = this.rect(r);
    this.cache.set(key, out);
    this.texture.needsUpdate = true;
    return out;
  }
  /** arbitrary drawing into an atlas cell */
  draw(key, w, h, fn) {
    if (this.cache.has(key)) return this.cache.get(key);
    const r = this.alloc(w, h);
    this.g.save();
    this.g.translate(r.x, r.y);
    this.g.beginPath();
    this.g.rect(0, 0, w, h);
    this.g.clip();
    fn(this.g, w, h);
    this.g.restore();
    const out = this.rect(r);
    this.cache.set(key, out);
    this.texture.needsUpdate = true;
    return out;
  }
}

/* ------------------------------------------------------------------ ground map */
const W2 = HW * 2, D2 = HD * 2;

export function paintGround(ppu = 18) {
  const [c, g] = canvas(W2 * ppu, D2 * ppu);
  const r = makeRng(77);
  g.save();
  g.scale(ppu, ppu);
  g.translate(HW, HD);

  // base meadow
  g.fillStyle = '#7e9a52';
  g.fillRect(-HW, -HD, W2, D2);
  for (let i = 0; i < 26000; i++) {
    const x = r.range(-HW, HW), z = r.range(-HD, HD);
    g.fillStyle = r.pick(['#6f8c46', '#8aa85a', '#94a95c', '#668243', '#a1ae66', '#74944e']);
    g.beginPath();
    g.ellipse(x, z, r.range(0.12, 0.7), r.range(0.1, 0.45), r.range(0, 3.14), 0, 6.3);
    g.fill();
  }

  const rectFill = (x0, z0, x1, z1, col) => {
    g.fillStyle = col;
    g.fillRect(x0, z0, x1 - x0, z1 - z0);
  };

  // sandy, muddy shoreline
  for (let z = -HD; z < HD; z += 0.6) {
    for (let x = -HW; x < HW; x += 0.6) {
      const d = waterSDF(x, z);
      if (d < 1.9 && d > -3) {
        g.fillStyle = d < 0 ? r.pick(['#6d6a52', '#77725a', '#66654f']) : r.pick(['#c6ae82', '#bca477', '#cfb98e', '#b39c70']);
        g.globalAlpha = d > 1.2 ? 0.55 : 1;
        g.beginPath();
        g.arc(x + r.range(-0.25, 0.25), z + r.range(-0.25, 0.25), 0.52, 0, 6.3);
        g.fill();
      }
    }
  }
  g.globalAlpha = 1;

  const tiles = (x0, z0, x1, z1, tw, th, colors, mortar, stagger = true) => {
    g.save();
    g.beginPath();
    g.rect(x0, z0, x1 - x0, z1 - z0);
    g.clip();
    rectFill(x0, z0, x1, z1, mortar);
    let row = 0;
    for (let z = z0; z < z1; z += th, row++) {
      for (let x = x0 - (stagger && row % 2 ? tw / 2 : 0); x < x1; x += tw) {
        g.fillStyle = r.pick(colors);
        g.fillRect(x + 0.04, z + 0.04, tw - 0.08, th - 0.08);
      }
    }
    g.restore();
  };

  for (const [x0, z0, x1, z1, style] of PLAZAS) {
    if (style === 'templeBrick') tiles(x0, z0, x1, z1, 0.95, 0.95, ['#b5694c', '#aa5f44', '#be7254', '#a7674f', '#b77a5c'], '#8a6c58', false);
    else if (style === 'slab') tiles(x0, z0, x1, z1, 1.6, 0.8, ['#b3aa9a', '#a9a193', '#bcb4a2', '#a39c8e'], '#857d70');
    else if (style === 'walk') tiles(x0, z0, x1, z1, 0.8, 0.8, ['#c3b39b', '#baa990', '#c9baa2', '#b4a48d'], '#968771', false);
    else if (style === 'earth') {
      for (let i = 0; i < ((x1 - x0) * (z1 - z0)) * 2.4; i++) {
        g.fillStyle = r.pick(['#b29a76', '#a8906c', '#bba583', '#9e8a66', '#b7a27c']);
        g.beginPath();
        g.ellipse(r.range(x0, x1), r.range(z0, z1), r.range(0.3, 1.1), r.range(0.25, 0.8), r.range(0, 3), 0, 6.3);
        g.fill();
      }
    } else if (style === 'round') {
      const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
      for (let k = 7.4; k > 0; k -= 0.7) {
        g.fillStyle = k % 1.4 < 0.7 ? '#b9ae9a' : '#9f968a';
        g.beginPath();
        g.arc(cx, cz, k, 0, 6.3);
        g.fill();
      }
    }
  }

  // Kaiyuan temple forecourt: the central granite axis and lotus roundels
  tiles(-31.6, -36, -28.4, -8.4, 1.05, 0.7, ['#cdc6b6', '#c4bdae', '#d4cdbd'], '#938b7d');
  for (let z = -33; z < -9; z += 5) {
    g.strokeStyle = '#8d8373';
    g.lineWidth = 0.12;
    g.beginPath();
    g.arc(-30, z, 0.9, 0, 6.3);
    g.stroke();
    for (let k = 0; k < 8; k++) {
      g.beginPath();
      g.ellipse(-30 + Math.cos((k * Math.PI) / 4) * 0.48, z + Math.sin((k * Math.PI) / 4) * 0.48, 0.38, 0.17, (k * Math.PI) / 4, 0, 6.3);
      g.stroke();
    }
  }

  // roads
  const stroke = (pts, w, col) => {
    g.strokeStyle = col;
    g.lineWidth = w;
    g.lineCap = 'butt';
    g.lineJoin = 'round';
    g.beginPath();
    pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])));
    g.stroke();
  };
  for (const road of ROADS) {
    const { pts, w, style } = road;
    if (style === 'asphalt') {
      stroke(pts, w + 0.7, '#a89c88');
      stroke(pts, w, '#5d5955');
      g.save();
      g.setLineDash([1.4, 1.2]);
      stroke(pts, 0.14, '#e9dfb9');
      g.restore();
    } else if (style === 'slab') {
      stroke(pts, w + 0.6, '#7d7567');
      stroke(pts, w, '#a9a091');
      for (let i = 1; i < pts.length; i++) {
        const [ax, az] = pts[i - 1], [bx, bz] = pts[i];
        const len = Math.hypot(bx - ax, bz - az), dx = (bx - ax) / len, dz = (bz - az) / len;
        for (let s = 0; s < len; s += 0.72) {
          for (let o = -w / 2 + 0.05; o < w / 2 - 0.1; ) {
            const ww = r.range(0.7, 1.5);
            const oo = Math.min(ww, w / 2 - o);
            const cx = ax + dx * (s + 0.36) - dz * (o + oo / 2), cz = az + dz * (s + 0.36) + dx * (o + oo / 2);
            g.fillStyle = r.pick(['#bab2a2', '#aea697', '#c4bcab', '#a59f93', '#b6ab98', '#b9a893']);
            g.save();
            g.translate(cx, cz);
            g.rotate(Math.atan2(dz, dx));
            g.fillRect(-0.32, -oo / 2 + 0.04, 0.66, oo - 0.08);
            g.restore();
            o += ww;
          }
        }
      }
    } else if (style === 'path' || style === 'stair') {
      stroke(pts, w + 0.3, '#9c8c6e');
      stroke(pts, w, style === 'stair' ? '#b9b2a2' : '#c8b490');
      if (style === 'stair') {
        g.save();
        g.setLineDash([0.12, 0.45]);
        stroke(pts, w, '#7d776b');
        g.restore();
      }
    }
  }
  // crosswalks near the clock tower
  g.fillStyle = '#ece6d6';
  for (let k = -2.4; k <= 2.4; k += 0.9) {
    g.fillRect(11, k - 0.22, 2.3, 0.44);
    g.fillRect(26.7, k - 0.22, 2.3, 0.44);
    g.fillRect(20 + k - 0.22, -10.3, 0.44, 2.3);
    g.fillRect(20 + k - 0.22, 8, 0.44, 2.3);
  }

  // paddy fields
  for (let z = PADDIES.z0; z < PADDIES.z1; z += 7.2) {
    rectFill(PADDIES.x0, z, PADDIES.x1, z + 7.2, '#8c7a55');
    rectFill(PADDIES.x0 + 0.5, z + 0.5, PADDIES.x1 - 0.5, z + 6.7, r.pick(['#5f7c5e', '#6a8660', '#567669']));
    for (let zz = z + 0.9; zz < z + 6.5; zz += 0.55) {
      for (let x = PADDIES.x0 + 0.8; x < PADDIES.x1 - 0.7; x += 0.5) {
        g.fillStyle = r.pick(['#9cc25c', '#8db350', '#a8cc66']);
        g.fillRect(x, zz, 0.14, 0.24);
      }
    }
  }

  // contact shadows / weathering speckle everywhere
  for (let i = 0; i < 60000; i++) {
    g.fillStyle = r.chance(0.5) ? 'rgba(60,45,30,0.14)' : 'rgba(255,250,230,0.12)';
    g.fillRect(r.range(-HW, HW), r.range(-HD, HD), r.range(0.06, 0.2), r.range(0.06, 0.2));
  }
  g.restore();
  const t = tex(c, { aniso: 16 });
  return t;
}

/* ------------------------------------------------------------ night glow map */
export function paintGlow(lights) {
  const ppu = 6;
  const [c, g] = canvas(W2 * ppu, D2 * ppu);
  g.fillStyle = '#000';
  g.fillRect(0, 0, c.width, c.height);
  g.globalCompositeOperation = 'lighter';
  for (const l of lights) {
    const x = (l.x + HW) * ppu, y = (l.z + HD) * ppu, r = l.r * ppu;
    const col = new THREE.Color(l.color);
    const [R, G, B] = [col.r, col.g, col.b].map((v) => Math.round(Math.pow(v, 1 / 2.2) * 255));
    const grd = g.createRadialGradient(x, y, 0, x, y, r);
    const a = clamp(0.34 * l.i, 0, 1);
    grd.addColorStop(0, `rgba(${R},${G},${B},${a})`);
    grd.addColorStop(0.35, `rgba(${R},${G},${B},${a * 0.5})`);
    grd.addColorStop(1, `rgba(${R},${G},${B},0)`);
    g.fillStyle = grd;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  return tex(c, { srgb: false });
}

/* -------------------------------------------------------- shore distance map */
export function shoreTexture() {
  const w = 360, h = 280;
  const data = new Uint8Array(w * h * 4);
  for (let j = 0; j < h; j++) {
    for (let i = 0; i < w; i++) {
      const x = -HW + ((i + 0.5) / w) * W2;
      const z = -HD + ((j + 0.5) / h) * D2;
      const d = waterSDF(x, z);
      const v = Math.round(clamp(-d / 8, 0, 1) * 255);
      const k = (j * w + i) * 4;
      data[k] = v;
      data[k + 1] = Math.round(clamp((d + 2) / 4, 0, 1) * 255);
      data[k + 2] = 0;
      data[k + 3] = 255;
    }
  }
  const t = new THREE.DataTexture(data, w, h);
  t.magFilter = t.minFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  return t;
}

/* ------------------------------------------------------------------ the table */
export function woodTexture() {
  const [c, g] = canvas(1024, 1024);
  const r = makeRng(5);
  const planks = 6, pw = 1024 / planks;
  for (let p = 0; p < planks; p++) {
    const base = r.pick([[152, 100, 58], [162, 108, 64], [142, 92, 52], [168, 116, 70]]);
    g.fillStyle = `rgb(${base})`;
    g.fillRect(p * pw, 0, pw, 1024);
    for (let i = 0; i < 90; i++) {
      const x = p * pw + r() * pw;
      const amp = r.range(2, 9), ph = r.range(0, 6);
      g.strokeStyle = r.chance(0.6) ? `rgba(45,22,8,${r.range(0.08, 0.3)})` : `rgba(190,128,74,${r.range(0.06, 0.2)})`;
      g.lineWidth = r.range(0.6, 2.6);
      g.beginPath();
      for (let y = 0; y <= 1024; y += 16) {
        const xx = clamp(x + Math.sin(y * 0.006 + ph) * amp + (fbm(y * 0.02, i) - 0.5) * 8, p * pw, (p + 1) * pw);
        y ? g.lineTo(xx, y) : g.moveTo(xx, y);
      }
      g.stroke();
    }
    g.fillStyle = 'rgba(25,10,4,0.65)';
    g.fillRect(p * pw, 0, 2.5, 1024);
  }
  return tex(c, { repeat: true, aniso: 8 });
}

export function plaqueTexture() {
  const [c, g] = canvas(1600, 300);
  const grd = g.createLinearGradient(0, 0, 1600, 300);
  grd.addColorStop(0, '#8d6a2c');
  grd.addColorStop(0.3, '#e7c772');
  grd.addColorStop(0.55, '#b58f41');
  grd.addColorStop(0.8, '#f0d68a');
  grd.addColorStop(1, '#94702f');
  g.fillStyle = grd;
  g.fillRect(0, 0, 1600, 300);
  g.strokeStyle = '#5c4214';
  g.lineWidth = 8;
  g.strokeRect(18, 18, 1564, 264);
  g.lineWidth = 3;
  g.strokeRect(34, 34, 1532, 232);
  g.fillStyle = '#3a2708';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = `bold 130px ${FONT}`;
  g.fillText('泉 州 · 刺 桐 城', 800, 118);
  g.font = `italic 46px Georgia, "Times New Roman", serif`;
  g.fillText('QUANZHOU  —  Zayton, City of the Coral Trees', 800, 228);
  for (const x of [70, 1530]) {
    g.fillStyle = '#5c4214';
    g.beginPath();
    g.arc(x, 150, 14, 0, 6.3);
    g.fill();
  }
  return tex(c, { aniso: 16 });
}

export function clockFaceTexture() {
  const [c, g] = canvas(256, 256);
  g.fillStyle = '#f6efdc';
  g.beginPath();
  g.arc(128, 128, 126, 0, 6.3);
  g.fill();
  g.strokeStyle = '#4a3520';
  g.lineWidth = 9;
  g.beginPath();
  g.arc(128, 128, 120, 0, 6.3);
  g.stroke();
  g.fillStyle = '#2b1d10';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = `bold 30px Georgia, serif`;
  const R = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  R.forEach((s, i) => {
    const a = (i / 12) * Math.PI * 2;
    g.fillText(s, 128 + Math.sin(a) * 92, 128 - Math.cos(a) * 92);
  });
  return tex(c);
}

export function fanTexture() {
  const [c, g] = canvas(1024, 512);
  g.fillStyle = '#efe3c4';
  g.fillRect(0, 0, 1024, 512);
  // ink mountains
  for (let k = 0; k < 3; k++) {
    g.fillStyle = `rgba(40,55,60,${0.18 + k * 0.17})`;
    g.beginPath();
    g.moveTo(0, 512);
    for (let x = 0; x <= 1024; x += 8) g.lineTo(x, 190 + k * 70 - fbm(x * 0.008 + k * 4, k) * 220 + 90);
    g.lineTo(1024, 512);
    g.fill();
  }
  g.fillStyle = '#c33a22';
  const r = makeRng(3);
  for (let i = 0; i < 90; i++) {
    const x = r.range(620, 960), y = r.range(30, 200) + (x - 700) * 0.15;
    g.beginPath();
    g.arc(x, y, r.range(3, 9), 0, 6.3);
    g.fill();
  }
  g.strokeStyle = '#3b2a1c';
  g.lineWidth = 8;
  g.beginPath();
  g.moveTo(1024, 40);
  g.quadraticCurveTo(760, 140, 620, 110);
  g.stroke();
  g.fillStyle = '#1c1710';
  g.font = `64px ${FONT}`;
  g.textAlign = 'center';
  ['刺', '桐', '花', '开'].forEach((ch, i) => g.fillText(ch, 130, 90 + i * 70));
  g.fillStyle = '#b3261a';
  g.fillRect(108, 355, 46, 46);
  return tex(c);
}

export function softDot(inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)') {
  const [c, g] = canvas(64, 64);
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, inner);
  grd.addColorStop(1, outer);
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  return tex(c);
}
