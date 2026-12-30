import * as THREE from 'three';

export const PALETTE = {
  stucco: [
    0xf1e3c8, 0xe9b96b, 0xdd7f66, 0xd99b92, 0xf2d693,
    0x92b9b1, 0xaecbb4, 0xc3abc7, 0xe3a977, 0xcfd9c8,
    0xdf8f7b, 0xf4e7d2,
  ],
  brick: 0xa95743,
  brickDark: 0x8e4436,
  iron: 0x242730,
  ironLight: 0x3a3e48,
  slate: 0x4b4a52,
  tin: 0x6e777b,
  cream: 0xf6ecd9,
  wood: 0x7a543b,
  woodLight: 0xa67a54,
  brass: 0xd9a84b,
  gold: 0xe5b84b,
  mardiGras: [0x7b3fa0, 0xe8b93b, 0x2f9e5b],
  asphalt: 0x44464d,
  sidewalk: 0xc8beb0,
  grass: 0x5d8a4e,
  ironGreen: 0x2d5547,
};

function canvasTexture(w, h, draw, repeat = [1, 1]) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  draw(ctx, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat[0], repeat[1]);
  t.anisotropy = 4;
  return t;
}

export function makeBrickTexture(base = '#ab5a46', mortar = '#d6c5ae') {
  return canvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = mortar;
    ctx.fillRect(0, 0, w, h);
    const rows = 12, cols = 6;
    const bh = h / rows, bw = w / cols;
    const rand = mulberry32(17);
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * bw * 0.5;
      for (let c = -1; c <= cols; c++) {
        const v = (rand() - 0.5) * 26;
        const b = new THREE.Color(base);
        b.offsetHSL(0, (rand() - 0.5) * 0.04, v / 255);
        ctx.fillStyle = '#' + b.getHexString();
        ctx.fillRect(c * bw + off + 1.5, r * bh + 1.5, bw - 3, bh - 3);
        ctx.fillStyle = 'rgba(255,245,225,0.08)';
        ctx.fillRect(c * bw + off + 1.5, r * bh + 1.5, bw - 3, 2);
      }
    }
  }, [2, 2]);
}

export function makeCobbleTexture() {
  return canvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#6d645c';
    ctx.fillRect(0, 0, w, h);
    const rand = mulberry32(41);
    const rows = 10, cols = 8;
    const rh = h / rows, cw = w / cols;
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * cw * 0.5;
      for (let c = -1; c <= cols; c++) {
        const g = 145 + Math.floor(rand() * 45);
        ctx.fillStyle = `rgb(${g},${g - 9},${g - 22})`;
        ctx.beginPath();
        ctx.roundRect(c * cw + off + 1.5, r * rh + 1.5, cw - 3, rh - 3, 3);
        ctx.fill();
      }
    }
  }, [6, 6]);
}

export function makeFlagstoneTexture() {
  return canvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#9d9488';
    ctx.fillRect(0, 0, w, h);
    const rand = mulberry32(93);
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        const x = c * 64 + (r % 2 ? 12 : 0);
        const y = r * 64;
        const g = 185 + Math.floor(rand() * 28);
        ctx.fillStyle = `rgb(${g},${g - 8},${g - 21})`;
        ctx.fillRect(x + 2, y + 2, 60, 60);
        ctx.fillStyle = 'rgba(255,250,235,0.12)';
        ctx.fillRect(x + 2, y + 2, 60, 3);
      }
    }
  }, [4, 4]);
}

export function makeStripeTexture(a = '#2b6b4f', b = '#f8f2e4', stripes = 10) {
  return canvasTexture(256, 64, (ctx, w, h) => {
    const sw = w / stripes;
    for (let i = 0; i < stripes; i++) {
      ctx.fillStyle = i % 2 ? a : b;
      ctx.fillRect(i * sw, 0, sw, h);
    }
    ctx.fillStyle = 'rgba(0,0,0,0.08)';
    ctx.fillRect(0, h - 6, w, 6);
  });
}

export function makeSignTexture(text, {
  bg = '#23342c',
  fg = '#f6e6bc',
  border = '#d6ae5c',
  sub = '',
  w = 512,
  h = 128,
  font = 'bold 48px Georgia, serif',
} = {}) {
  return canvasTexture(w, h, (ctx) => {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = border;
    ctx.lineWidth = 6;
    ctx.strokeRect(9, 9, w - 18, h - 18);
    ctx.lineWidth = 2;
    ctx.strokeRect(17, 17, w - 34, h - 34);
    ctx.fillStyle = fg;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = font;
    ctx.fillText(text, w / 2, sub ? h * 0.42 : h / 2);
    if (sub) {
      ctx.font = '22px Georgia, serif';
      ctx.fillText(sub, w / 2, h * 0.74);
    }
  });
}

export function makeFleurTexture() {
  return canvasTexture(128, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(64, 18);
    ctx.bezierCurveTo(80, 36, 76, 56, 64, 66);
    ctx.bezierCurveTo(52, 56, 48, 36, 64, 18);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(42, 52, 11, 21, -0.42, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(86, 52, 11, 21, 0.42, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(58, 64, 12, 38);
    ctx.fillRect(38, 74, 52, 9);
    ctx.beginPath();
    ctx.moveTo(64, 102);
    ctx.lineTo(50, 112);
    ctx.lineTo(78, 112);
    ctx.closePath();
    ctx.fill();
  });
}

export function mulberry32(seed) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createMaterials() {
  const brickTex = makeBrickTexture();
  const brickTex2 = makeBrickTexture('#96503f', '#cfbea8');
  const cobbleTex = makeCobbleTexture();
  const flagTex = makeFlagstoneTexture();
  const cafeStripe = makeStripeTexture('#1f6b4e', '#faf4e6', 12);
  const awningRed = makeStripeTexture('#a9433c', '#f5e9d3', 10);
  const awningBlue = makeStripeTexture('#356b83', '#f5e9d3', 10);
  const awningGold = makeStripeTexture('#c58e3a', '#f8eedc', 10);

  const std = (color, opts = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0.02, ...opts });

  return {
    stucco: PALETTE.stucco.map((c) => std(c, { roughness: 0.92 })),
    cream: std(PALETTE.cream, { roughness: 0.88 }),
    brick: std(0xffffff, { map: brickTex, roughness: 0.9 }),
    brick2: std(0xffffff, { map: brickTex2, roughness: 0.9 }),
    brickSolid: std(PALETTE.brick, { roughness: 0.9 }),
    iron: std(PALETTE.iron, { roughness: 0.55, metalness: 0.5 }),
    ironGreen: std(PALETTE.ironGreen, { roughness: 0.5, metalness: 0.45 }),
    slate: std(PALETTE.slate, { roughness: 0.8 }),
    tin: std(PALETTE.tin, { roughness: 0.5, metalness: 0.35 }),
    wood: std(PALETTE.wood, { roughness: 0.85 }),
    woodLight: std(PALETTE.woodLight, { roughness: 0.8 }),
    brass: std(PALETTE.brass, { roughness: 0.32, metalness: 0.8 }),
    gold: std(PALETTE.gold, { roughness: 0.4, metalness: 0.55 }),
    asphalt: std(PALETTE.asphalt, { roughness: 0.95 }),
    cobble: std(0xffffff, { map: cobbleTex, roughness: 0.92 }),
    flagstone: std(0xffffff, { map: flagTex, roughness: 0.92 }),
    grass: std(PALETTE.grass, { roughness: 0.95 }),
    grassLight: std(0x77a058, { roughness: 0.95 }),
    soil: std(0x5c4634, { roughness: 1 }),
    earthDark: std(0x3f3228, { roughness: 1 }),
    waterEdge: std(0x38645b, { roughness: 0.6 }),
    cafeStripe: std(0xffffff, { map: cafeStripe, roughness: 0.85, side: THREE.DoubleSide }),
    awnings: [awningRed, awningBlue, awningGold].map((t) => std(0xffffff, { map: t, roughness: 0.85, side: THREE.DoubleSide })),
    glass: new THREE.MeshStandardMaterial({
      color: 0x2a3c44, roughness: 0.18, metalness: 0.15,
      emissive: 0xffc26b, emissiveIntensity: 0.0,
    }),
    litWindow: new THREE.MeshStandardMaterial({
      color: 0xffd18a, roughness: 0.4,
      emissive: 0xffb95e, emissiveIntensity: 0.0,
    }),
    lampGlow: new THREE.MeshBasicMaterial({ color: 0xffe0a0 }),
    white: std(0xf7f2e7, { roughness: 0.8 }),
    black: std(0x20232a, { roughness: 0.8 }),
    terracottaPot: std(0xb86c4a, { roughness: 0.9 }),
    leafDark: std(0x3f6b44, { roughness: 0.9, side: THREE.DoubleSide }),
    leafMid: std(0x5a8a4e, { roughness: 0.9, side: THREE.DoubleSide }),
    leafLight: std(0x7ca65c, { roughness: 0.9, side: THREE.DoubleSide }),
    moss: std(0xa9a991, { roughness: 1, transparent: true, opacity: 0.85 }),
    pink: std(0xe591a9, { roughness: 0.85 }),
    purple: std(0x8d52a8, { roughness: 0.8 }),
    mardiGras: PALETTE.mardiGras.map((c) => std(c, { roughness: 0.6 })),
  };
}
