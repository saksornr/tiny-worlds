import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const TAU = Math.PI * 2;

/* ------------------------------------------------------------------ */
/*  Random + math                                                      */
/* ------------------------------------------------------------------ */

export function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const damp = (cur, target, lambda, dt) => lerp(cur, target, 1 - Math.exp(-lambda * dt));
export const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
export const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const randRange = (rng, a, b) => a + (b - a) * rng();
export const pick = (rng, arr) => arr[Math.floor(rng() * arr.length) % arr.length];
export const chance = (rng, p) => rng() < p;

/* ------------------------------------------------------------------ */
/*  Canvas helpers                                                     */
/* ------------------------------------------------------------------ */

export function makeCanvas(w, h) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  return { canvas, ctx, w, h };
}

export function makeTexture(canvas, { srgb = true, repeat = false, aniso = 8 } = {}) {
  const t = new THREE.CanvasTexture(canvas);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
  }
  t.anisotropy = aniso;
  t.needsUpdate = true;
  return t;
}

export function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

/** Estimate width of text in em units (CJK ~1, latin ~0.56). */
function textEmWidth(str) {
  let w = 0;
  for (const ch of [...str]) {
    if (/[\u2e80-\u9fff\uff00-\uffef]/.test(ch)) w += 1;
    else if (ch === ' ') w += 0.3;
    else if (/[A-Z]/.test(ch)) w += 0.68;
    else if (/[ilI1.,:;'!|]/.test(ch)) w += 0.3;
    else w += 0.56;
  }
  return w;
}

/**
 * Draw a text texture (horizontal or vertical) onto a canvas.
 * Returns the canvas so callers can wrap it as texture.
 */
export function makeTextCanvas(text, opts = {}) {
  const {
    width = 512,
    height = 160,
    bg = '#a3261d',
    bgGrad = null,
    transparent = false,
    color = '#ffe9b0',
    border = null,
    borderWidth = 8,
    radius = 14,
    padding = 20,
    weight = 700,
    family = '"Noto Serif SC", serif',
    vertical = false,
    glow = 0,
    glowColor = null,
    doubleGlow = false,
    insetLine = null,
    sub = null,
    subColor = '#f4d9a0',
    letterSpacing = 0,
  } = opts;

  const { canvas, ctx, w, h } = makeCanvas(width, height);
  ctx.clearRect(0, 0, w, h);

  if (!transparent) {
    if (bgGrad) {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, bgGrad[0]);
      g.addColorStop(1, bgGrad[1] || bgGrad[0]);
      ctx.fillStyle = g;
    } else {
      ctx.fillStyle = bg;
    }
    roundRect(ctx, 0, 0, w, h, radius);
    ctx.fill();
  }
  if (border) {
    ctx.strokeStyle = border;
    ctx.lineWidth = borderWidth;
    roundRect(ctx, borderWidth / 2, borderWidth / 2, w - borderWidth, h - borderWidth, Math.max(2, radius - borderWidth / 2));
    ctx.stroke();
  }
  if (insetLine) {
    ctx.strokeStyle = insetLine;
    ctx.lineWidth = 2;
    roundRect(ctx, 12, 12, w - 24, h - 24, Math.max(2, radius - 6));
    ctx.stroke();
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const drawGlowText = (fn) => {
    ctx.save();
    if (glow > 0) {
      ctx.shadowColor = glowColor || color;
      ctx.shadowBlur = glow;
      if (doubleGlow) {
        fn();
        ctx.shadowBlur = glow * 0.45;
      }
    }
    fn();
    ctx.restore();
  };

  if (vertical) {
    const chars = [...text];
    const topPad = padding * 0.7;
    const bottomPad = padding * 0.7;
    const availH = h - topPad - bottomPad;
    const lineH = availH / chars.length;
    let size = Math.min(w - padding * 1.2, lineH * 0.94);
    const cw = textEmWidth(chars[0]) || 1;
    size = Math.min(size, (w - padding) / cw);
    ctx.fillStyle = color;
    ctx.font = `${weight} ${Math.floor(size)}px ${family}`;
    chars.forEach((ch, i) => {
      const cy = topPad + lineH * (i + 0.5);
      drawGlowText(() => ctx.fillText(ch, w / 2 + 1, cy + 2));
    });
  } else {
    const subH = sub ? h * 0.26 : 0;
    const mainH = h - subH;
    const padX = padding;
    const maxW = w - padX * 2;
    const maxH = mainH - padding * 0.9;
    let size = maxH * 0.82;
    const em = textEmWidth(text) + letterSpacing * Math.max(0, [...text].length - 1);
    if (em * size > maxW) size = maxW / em;
    size = Math.floor(Math.max(12, size));
    ctx.font = `${weight} ${size}px ${family}`;
    ctx.fillStyle = color;
    const cy = sub ? mainH * 0.54 : h * 0.52;

    if (letterSpacing) {
      // manual spacing
      const chars = [...text];
      const totalW = em * size;
      let x = w / 2 - totalW / 2;
      ctx.textAlign = 'left';
      drawGlowText(() => {
        for (const ch of chars) {
          const cw = textEmWidth(ch) * size;
          ctx.fillText(ch, x + cw / 2 - 1, cy + 2);
          x += cw + letterSpacing * size;
        }
      });
      ctx.textAlign = 'center';
    } else {
      drawGlowText(() => ctx.fillText(text, w / 2 + 1, cy + 2));
    }

    if (sub) {
      const subSize = Math.max(11, Math.floor(subH * 0.56));
      ctx.font = `600 ${subSize}px "Noto Serif SC", Georgia, serif`;
      ctx.fillStyle = subColor;
      ctx.fillText(sub, w / 2, h - subH * 0.5 + 1);
    }
  }
  return canvas;
}

export function makeTextTexture(text, opts = {}) {
  const canvas = makeTextCanvas(text, opts);
  return makeTexture(canvas, { aniso: 8 });
}

/* ------------------------------------------------------------------ */
/*  Polygon helpers                                                    */
/* ------------------------------------------------------------------ */

/** poly is array of [x, z] */
export function pointInPoly(x, z, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], zi = poly[i][1];
    const xj = poly[j][0], zj = poly[j][1];
    if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}

export function polyCentroid(poly) {
  let x = 0, z = 0;
  for (const p of poly) { x += p[0]; z += p[1]; }
  return [x / poly.length, z / poly.length];
}

/* ------------------------------------------------------------------ */
/*  Geometry helpers                                                   */
/* ------------------------------------------------------------------ */

/** Merge an array of BufferGeometries into a single non-indexed geometry. */
export function mergeAll(geoms) {
  const list = [];
  for (const g of geoms) {
    if (!g) continue;
    const c = g.index ? g.toNonIndexed() : g;
    // keep only position/normal/uv to guarantee compatibility
    const keep = new THREE.BufferGeometry();
    keep.setAttribute('position', c.getAttribute('position').clone());
    if (c.getAttribute('normal')) keep.setAttribute('normal', c.getAttribute('normal').clone());
    if (c.getAttribute('uv')) keep.setAttribute('uv', c.getAttribute('uv').clone());
    else {
      const n = keep.getAttribute('position').count;
      keep.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
    }
    if (!keep.getAttribute('normal')) keep.computeVertexNormals();
    list.push(keep);
    if (c !== g) c.dispose();
    g.dispose();
  }
  if (!list.length) return new THREE.BufferGeometry();
  const merged = mergeGeometries(list, false);
  list.forEach((g) => g.dispose());
  return merged;
}

export function box(w, h, d, x = 0, y = 0, z = 0, rotY = 0) {
  const g = new THREE.BoxGeometry(w, h, d);
  if (rotY) g.rotateY(rotY);
  g.translate(x, y, z);
  return g;
}

export function cyl(rt, rb, h, seg, x = 0, y = 0, z = 0, open = false) {
  const g = new THREE.CylinderGeometry(rt, rb, h, seg, 1, open);
  g.translate(x, y, z);
  return g;
}

export function sphere(r, ws = 10, hs = 8, x = 0, y = 0, z = 0) {
  const g = new THREE.SphereGeometry(r, ws, hs);
  g.translate(x, y, z);
  return g;
}

export function cone(r, h, seg, x = 0, y = 0, z = 0) {
  const g = new THREE.ConeGeometry(r, h, seg);
  g.translate(x, y, z);
  return g;
}

/**
 * Box geometry with facade UVs scaled so a texture tile covers tileU x tileV units.
 * Face order in THREE.BoxGeometry: +x, -x, +y, -y, +z, -z.
 */
export function facadeBox(w, h, d, tileU = 1.1, tileV = 1.1, roofTile = 0.8) {
  const g = new THREE.BoxGeometry(w, h, d);
  const uv = g.attributes.uv;
  const setFace = (f, su, sv) => {
    for (let i = 0; i < 4; i++) {
      const k = f * 4 + i;
      uv.setXY(k, uv.getX(k) * su, uv.getY(k) * sv);
    }
  };
  setFace(0, d / tileU, h / tileV);
  setFace(1, d / tileU, h / tileV);
  setFace(4, w / tileU, h / tileV);
  setFace(5, w / tileU, h / tileV);
  setFace(2, w / roofTile, d / roofTile);
  setFace(3, w / roofTile, d / roofTile);
  uv.needsUpdate = true;
  return g;
}

/**
 * Stylised Chinese hip roof with concave slopes and upturned corners.
 * Footprint w (x) by d (z); ridge along x, base at y=0, apex at y=h.
 */
export function makeRoofGeometry(w, d, h, { ridgeInset = 0.86, lift = 0.16, curve = 1.5, segU = 8, segV = 4 } = {}) {
  const hw = w / 2;
  const hd = d / 2;
  const rl = Math.max(0.001, hw - hd * ridgeInset);
  const pos = [];
  const uvs = [];
  const idx = [];
  const widthUnits = Math.max(0.5, Math.round(w * 1.8));
  const addSurface = (fn) => {
    const base = pos.length / 3;
    for (let j = 0; j <= segV; j++) {
      const v = j / segV;
      for (let i = 0; i <= segU; i++) {
        const u = -1 + (2 * i) / segU;
        const p = fn(u, v);
        pos.push(p[0], p[1], p[2]);
        uvs.push((u * 0.5 + 0.5) * widthUnits, v * 2);
      }
    }
    for (let j = 0; j < segV; j++) {
      for (let i = 0; i < segU; i++) {
        const a = base + j * (segU + 1) + i;
        const b = a + 1;
        const c = a + (segU + 1);
        const dd = c + 1;
        idx.push(a, c, b, b, c, dd);
      }
    }
  };
  const yAt = (v, corner) => h * Math.pow(1 - v, curve) + lift * Math.pow(Math.abs(corner), 3) * v * v;
  const flare = 0.05;
  // front (+z)
  addSurface((u, v) => [
    u * lerp(rl, hw, v),
    yAt(v, u),
    lerp(0, hd * (1 + flare * u * u), v),
  ]);
  // back (-z)
  addSurface((u, v) => [
    -u * lerp(rl, hw, v),
    yAt(v, u),
    -lerp(0, hd * (1 + flare * u * u), v),
  ]);
  // +x hip end
  addSurface((u, v) => [
    lerp(rl, hw * (1 + flare * u * u), v),
    yAt(v, u),
    u * lerp(0, hd, v),
  ]);
  // -x hip end
  addSurface((u, v) => [
    -lerp(rl, hw * (1 + flare * u * u), v),
    yAt(v, u),
    -u * lerp(0, hd, v),
  ]);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

/** A box beam stretched between two Vector3-like arrays [x,y,z]. */
export function beamGeo(a, b, width = 0.06, height = width) {
  const va = new THREE.Vector3(a[0], a[1], a[2]);
  const vb = new THREE.Vector3(b[0], b[1], b[2]);
  const dir = vb.clone().sub(va);
  const len = dir.length();
  const g = new THREE.BoxGeometry(width, height, len);
  const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir.clone().normalize());
  const mid = va.clone().add(vb).multiplyScalar(0.5);
  const m = new THREE.Matrix4().compose(mid, quat, new THREE.Vector3(1, 1, 1));
  g.applyMatrix4(m);
  return g;
}

/** Soft radial glow sprite texture. */
export function makeGlowTexture(size = 128, inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)') {
  const { canvas, ctx } = makeCanvas(size, size);
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, inner);
  g.addColorStop(0.25, 'rgba(255,255,255,0.65)');
  g.addColorStop(0.55, 'rgba(255,255,255,0.18)');
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return makeTexture(canvas, { srgb: false, aniso: 1 });
}

/** Soft cloud / mist puff texture. */
export function makePuffTexture(size = 256, seed = 1) {
  const { canvas, ctx } = makeCanvas(size, size);
  const rng = mulberry32(seed);
  ctx.clearRect(0, 0, size, size);
  for (let i = 0; i < 26; i++) {
    const r = size * (0.12 + rng() * 0.22);
    const a = rng() * TAU;
    const dist = rng() * size * 0.25;
    const x = size / 2 + Math.cos(a) * dist;
    const y = size / 2 + Math.sin(a) * dist * 0.7;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(255,255,255,0.34)');
    g.addColorStop(0.5, 'rgba(255,255,255,0.14)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  return makeTexture(canvas, { srgb: false, aniso: 1 });
}

export function disposeObject(obj) {
  obj.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    if (o.material) {
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of mats) {
        for (const k of Object.keys(m)) {
          const v = m[k];
          if (v && v.isTexture) v.dispose();
        }
        m.dispose();
      }
    }
  });
}

/** [zmin, zmax] of the vertical line x through a closed polygon [[x,z],...] (or null) */
export function polyZExtentAtX(poly, x) {
  let zmin = Infinity, zmax = -Infinity;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, zi] = poly[i];
    const [xj, zj] = poly[j];
    if ((xi - x) * (xj - x) <= 0 && xi !== xj) {
      const t = (x - xi) / (xj - xi);
      if (t >= 0 && t <= 1) {
        const z = zi + (zj - zi) * t;
        if (z < zmin) zmin = z;
        if (z > zmax) zmax = z;
      }
    }
  }
  return zmin === Infinity ? null : [zmin, zmax];
}
