import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const TAU = Math.PI * 2;
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smoothstep = (a, b, v) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
export const damp = (a, b, lambda, dt) => lerp(a, b, 1 - Math.exp(-lambda * dt));
export const pick = (rng, arr) => arr[Math.floor(rng() * arr.length) % arr.length];

/** Small deterministic PRNG so the miniature is the same charming city on every visit. */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class Rng {
  constructor(seed = 1718) { this.next = mulberry32(seed); }
  f() { return this.next(); }
  range(a, b) { return a + (b - a) * this.next(); }
  int(a, b) { return Math.floor(this.range(a, b + 1)); }
  pick(arr) { return arr[Math.floor(this.next() * arr.length) % arr.length]; }
  chance(p) { return this.next() < p; }
  sign() { return this.next() < 0.5 ? -1 : 1; }
}

const _v = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _s = new THREE.Vector3();
const _e = new THREE.Euler();
const _m = new THREE.Matrix4();
const RAW_ANISO = 8;

export function mat4(x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  _e.set(rx, ry, rz, 'XYZ');
  _q.setFromEuler(_e);
  return new THREE.Matrix4().compose(_v.set(x, y, z), _q, _s.set(sx, sy, sz));
}

/** Strip a geometry down to position/normal/color, non-indexed, so everything can be merged. */
export function cleanGeom(geom) {
  let g = geom.index ? geom.toNonIndexed() : geom;
  for (const k of Object.keys(g.attributes)) {
    if (k !== 'position' && k !== 'normal' && k !== 'color') g.deleteAttribute(k);
  }
  if (!g.attributes.normal) g.computeVertexNormals();
  g.morphAttributes = {};
  return g;
}

/** Per-vertex paint. `mul` > 1 produces HDR colors that bloom. */
export function paint(geom, color, mul = 1) {
  const c = color && color.isColor ? color : new THREE.Color(color);
  const r = c.r * mul, g = c.g * mul, b = c.b * mul;
  const n = geom.attributes.position.count;
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { arr[i * 3] = r; arr[i * 3 + 1] = g; arr[i * 3 + 2] = b; }
  geom.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return geom;
}

/** Tint existing color attribute by a multiplier. */
export function tintGeom(geom, mul = 1) {
  const col = geom.attributes.color;
  if (!col) return geom;
  for (let i = 0; i < col.array.length; i++) col.array[i] *= mul;
  return geom;
}

/**
 * Collects geometry into material buckets and merges each bucket into one draw call.
 * Every primitive is painted with vertex colours.
 */
export class Builder {
  constructor() {
    this.buckets = new Map();
    this.stack = [];
    this.matrix = new THREE.Matrix4();
    this.count = 0;
  }

  push(x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0) {
    this.stack.push(this.matrix);
    const local = mat4(x, y, z, rx, ry, rz);
    this.matrix = this.matrix.clone().multiply(local);
    return this;
  }

  pop() {
    this.matrix = this.stack.pop();
    return this;
  }

  add(key, geom, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
    if (x || y || z || rx || ry || rz || sx !== 1 || sy !== 1 || sz !== 1) {
      _e.set(rx, ry, rz, 'XYZ');
      _q.setFromEuler(_e);
      _m.compose(_v.set(x, y, z), _q, _s.set(sx, sy, sz));
      _m.premultiply(this.matrix);
      geom.applyMatrix4(_m);
    } else {
      geom.applyMatrix4(this.matrix);
    }
    const g = cleanGeom(geom);
    if (color !== null && color !== undefined) paint(g, color);
    let arr = this.buckets.get(key);
    if (!arr) { arr = []; this.buckets.set(key, arr); }
    arr.push(g);
    this.count++;
    return this;
  }

  /** Box by centre. */
  box(key, color, w, h, d, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0) {
    return this.add(key, new THREE.BoxGeometry(w, h, d), color, x, y, z, rx, ry, rz);
  }

  /** Box resting on y (y is its bottom). */
  boxB(key, color, w, h, d, x = 0, y = 0, z = 0, ry = 0) {
    return this.add(key, new THREE.BoxGeometry(w, h, d), color, x, y + h / 2, z, 0, ry, 0);
  }

  /** Cylinder by centre, axis Y. */
  cyl(key, color, rt, rb, h, x = 0, y = 0, z = 0, seg = 12, ry = 0, rx = 0, rz = 0) {
    return this.add(key, new THREE.CylinderGeometry(rt, rb, h, seg), color, x, y, z, rx, ry, rz);
  }

  cylB(key, color, rt, rb, h, x = 0, y = 0, z = 0, seg = 12, ry = 0) {
    return this.add(key, new THREE.CylinderGeometry(rt, rb, h, seg), color, x, y + h / 2, z, 0, ry, 0);
  }

  cone(key, color, r, h, x = 0, y = 0, z = 0, seg = 12, ry = 0, rx = 0, rz = 0) {
    return this.add(key, new THREE.ConeGeometry(r, h, seg), color, x, y, z, rx, ry, rz);
  }

  ball(key, color, r, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, seg = 12, ws = 10) {
    return this.add(key, new THREE.SphereGeometry(r, seg, ws), color, x, y, z, 0, 0, 0, sx, sy, sz);
  }

  /** Merge every bucket into one mesh per material and attach to parent. */
  merge(materials, parent, opts = {}) {
    const out = {};
    for (const [key, geoms] of this.buckets) {
      if (!geoms.length) continue;
      const mat = materials[key];
      if (!mat) { console.warn('Builder: no material for bucket', key); continue; }
      const merged = geoms.length === 1 ? geoms[0] : mergeGeometries(geoms, false);
      if (!merged) { console.warn('Builder: merge failed for', key); continue; }
      merged.computeBoundingSphere();
      merged.computeBoundingBox();
      const mesh = new THREE.Mesh(merged, mat);
      mesh.name = 'batch:' + key;
      const cast = opts.castShadow !== undefined ? opts.castShadow : key !== 'glow';
      const receive = opts.receiveShadow !== undefined ? opts.receiveShadow : true;
      mesh.castShadow = cast && key !== 'glow';
      mesh.receiveShadow = receive && key !== 'glow';
      parent.add(mesh);
      out[key] = mesh;
    }
    this.buckets.clear();
    return out;
  }
}

/** Build one merged vertex-coloured mesh from [geom, color, matrix?] parts. */
export function coloredMesh(parts, material, name = 'colored') {
  const geoms = [];
  for (const part of parts) {
    let [g, color, matrix] = part;
    if (matrix) g.applyMatrix4(matrix);
    g = cleanGeom(g);
    if (color !== null && color !== undefined) paint(g, color);
    geoms.push(g);
  }
  const merged = geoms.length === 1 ? geoms[0] : mergeGeometries(geoms, false);
  const mesh = new THREE.Mesh(merged, material);
  mesh.name = name;
  return mesh;
}

// ───────────────────────── Canvas / texture helpers ─────────────────────────

export function makeCanvas(w, h) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return { canvas, ctx: canvas.getContext('2d') };
}

export function canvasTexture(canvas, { repeat = null, srgb = true, filter = true } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = RAW_ANISO;
  if (repeat) {
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeat[0], repeat[1]);
  }
  if (!filter) { tex.magFilter = THREE.NearestFilter; }
  tex.needsUpdate = true;
  return tex;
}

/**
 * Draw a sign / plaque texture.
 * opts: { w, h, bg, fg, border, font, fontSize, radius, lines:[{text,font,size,color,dy}], glow, glowColor, transparent, padding }
 */
export function signTexture(text, opts = {}) {
  const w = opts.w || 512, h = opts.h || 128;
  const { canvas, ctx } = makeCanvas(w, h);
  const radius = opts.radius ?? 16;
  if (!opts.transparent) {
    ctx.clearRect(0, 0, w, h);
    const r = Math.min(radius, h / 2);
    ctx.beginPath();
    ctx.moveTo(r, 0); ctx.lineTo(w - r, 0); ctx.quadraticCurveTo(w, 0, w, r);
    ctx.lineTo(w, h - r); ctx.quadraticCurveTo(w, h, w - r, h);
    ctx.lineTo(r, h); ctx.quadraticCurveTo(0, h, 0, h - r);
    ctx.lineTo(0, r); ctx.quadraticCurveTo(0, 0, r, 0); ctx.closePath();
    const bg = opts.bg || '#16352a';
    if (opts.bgGradient) {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, opts.bgGradient[0]); g.addColorStop(1, opts.bgGradient[1]);
      ctx.fillStyle = g;
    } else ctx.fillStyle = bg;
    ctx.fill();
    if (opts.border) {
      ctx.lineWidth = opts.borderWidth || Math.max(3, h * 0.045);
      ctx.strokeStyle = opts.border;
      const inset = ctx.lineWidth * 0.9 + 2;
      ctx.beginPath();
      ctx.moveTo(inset + r, inset); ctx.lineTo(w - inset - r, inset);
      ctx.quadraticCurveTo(w - inset, inset, w - inset, inset + r);
      ctx.lineTo(w - inset, h - inset - r); ctx.quadraticCurveTo(w - inset, h - inset, w - inset - r, h - inset);
      ctx.lineTo(inset + r, h - inset); ctx.quadraticCurveTo(inset, h - inset, inset, h - inset - r);
      ctx.lineTo(inset, inset + r); ctx.quadraticCurveTo(inset, inset, inset + r, inset);
      ctx.closePath(); ctx.stroke();
    }
  }
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const lines = opts.lines || [{ text, font: opts.font || `700 ${opts.fontSize || Math.floor(h * 0.52)}px Georgia, serif`, color: opts.fg || '#f8ecd4', dy: 0 }];
  for (const line of lines) {
    ctx.font = line.font;
    const size = line.size || parseFloat(line.font.match(/(\d+(\.\d+)?)px/)?.[1] || h * 0.4);
    ctx.fillStyle = line.color || opts.fg || '#f8ecd4';
    if (opts.glow || line.glow) {
      ctx.shadowColor = line.glowColor || opts.glowColor || line.color || opts.fg || '#ffd890';
      ctx.shadowBlur = line.glowBlur || opts.glowBlur || size * 0.45;
    } else {
      ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0;
    }
    const spacing = line.spacing ?? opts.spacing ?? 0;
    const textStr = line.text ?? '';
    const y = h / 2 + (line.dy || 0) + (opts.dy || 0);
    if (spacing) {
      // letter-spaced text
      ctx.font = line.font;
      let total = 0;
      const widths = [];
      for (const ch of textStr) { const cw = ctx.measureText(ch).width; widths.push(cw); total += cw + spacing; }
      total -= spacing;
      let cx = (w - total) / 2;
      ctx.textAlign = 'left';
      let i = 0;
      for (const ch of textStr) { ctx.fillText(ch, cx, y); cx += widths[i++] + spacing; }
      ctx.textAlign = 'center';
    } else {
      ctx.fillText(textStr, w / 2 + (line.dx || 0), y);
    }
    ctx.shadowBlur = 0;
    ctx.shadowColor = 'transparent';
  }
  return canvasTexture(canvas);
}

let _glowTex = null;
export function glowTexture() {
  if (_glowTex) return _glowTex;
  const { canvas, ctx } = makeCanvas(128, 128);
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.18, 'rgba(255,255,255,0.72)');
  g.addColorStop(0.42, 'rgba(255,255,255,0.26)');
  g.addColorStop(0.72, 'rgba(255,255,255,0.06)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  _glowTex = canvasTexture(canvas, { srgb: false });
  return _glowTex;
}

let _puffTex = null;
export function puffTexture() {
  if (_puffTex) return _puffTex;
  const { canvas, ctx } = makeCanvas(128, 128);
  const rng = new Rng(77);
  for (let i = 0; i < 26; i++) {
    const x = 64 + rng.range(-26, 26), y = 64 + rng.range(-26, 26), r = rng.range(16, 34);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(255,255,255,0.16)');
    g.addColorStop(0.6, 'rgba(255,255,255,0.06)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
  }
  _puffTex = canvasTexture(canvas, { srgb: false });
  return _puffTex;
}

/** Lighten (amt>0) or darken (amt<0) a colour, returning a THREE.Color. */
export function shade(color, amt) {
  const c = new THREE.Color(color);
  return amt >= 0 ? c.lerp(new THREE.Color('#ffffff'), amt) : c.lerp(new THREE.Color('#000000'), -amt);
}

export function hexMix(a, b, t) {
  return new THREE.Color(a).lerp(new THREE.Color(b), t);
}

/** shortest-path lerp for angles */
export function lerpAngle(a, b, t) {
  let d = ((b - a + Math.PI) % TAU + TAU) % TAU - Math.PI;
  return a + d * t;
}

/** A rounded rect Shape in XZ (converted to shape-space (x, -z)). */
export function roundedRectShape(xMin, xMax, zMin, zMax, r = 0.2) {
  const s = new THREE.Shape();
  const x0 = xMin, x1 = xMax, y0 = -zMax, y1 = -zMin; // shape y = -z
  s.moveTo(x0 + r, y0);
  s.lineTo(x1 - r, y0); s.quadraticCurveTo(x1, y0, x1, y0 + r);
  s.lineTo(x1, y1 - r); s.quadraticCurveTo(x1, y1, x1 - r, y1);
  s.lineTo(x0 + r, y1); s.quadraticCurveTo(x0, y1, x0, y1 - r);
  s.lineTo(x0, y0 + r); s.quadraticCurveTo(x0, y0, x0 + r, y0);
  return s;
}

/** A closed (or open) polyline path with arc-length parameterisation. */
export class LoopPath {
  constructor(points, closed = true) {
    this.pts = points.map((p) => (p.isVector3 ? p.clone() : new THREE.Vector3(p[0], p[1] || 0, p[2] || 0)));
    if (closed) this.pts.push(this.pts[0].clone());
    this.cum = [0];
    for (let i = 1; i < this.pts.length; i++) this.cum.push(this.cum[i - 1] + this.pts[i].distanceTo(this.pts[i - 1]));
    this.length = this.cum[this.cum.length - 1];
    this.closed = closed;
  }
  /** Sample at distance d (wraps when closed). Writes position & tangent into out objects. */
  sample(d, outPos, outDir, outTangent) {
    const L = this.length;
    if (this.closed) { d = ((d % L) + L) % L; } else d = clamp(d, 0, L - 1e-4);
    let lo = 0, hi = this.cum.length - 1;
    while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (this.cum[mid] <= d) lo = mid; else hi = mid; }
    const t = (d - this.cum[lo]) / Math.max(1e-6, this.cum[hi] - this.cum[lo]);
    const a = this.pts[lo], b = this.pts[hi];
    outPos.lerpVectors(a, b, t);
    if (outDir) outDir.subVectors(b, a).normalize();
    if (outTangent) outTangent.subVectors(b, a).normalize();
  }
  /** Uniformly resampled points along the path. */
  resample(step) {
    const n = Math.max(2, Math.round(this.length / step));
    const out = [];
    for (let i = 0; i < n; i++) {
      const p = new THREE.Vector3();
      this.sample((i / n) * this.length, p, null);
      out.push(p);
    }
    return out;
  }
}

/** Flat ribbon along a path (for track beds, carpets, wakes…). */
export function ribbonGeometry(points, width, y = 0, closed = false) {
  const pts = points.map((p) => (p.isVector3 ? p : new THREE.Vector3(p[0], 0, p[1])));
  if (closed) pts.push(pts[0].clone());
  const n = pts.length;
  const positions = new Float32Array(n * 2 * 3);
  const uvs = new Float32Array(n * 2 * 2);
  const indices = [];
  const dir = new THREE.Vector3(), side = new THREE.Vector3();
  let dist = 0;
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    dir.subVectors(b, a).setY(0).normalize();
    side.set(-dir.z, 0, dir.x);
    if (i > 0) dist += pts[i].distanceTo(pts[i - 1]);
    const p = pts[i];
    positions.set([p.x - side.x * width / 2, y, p.z - side.z * width / 2, p.x + side.x * width / 2, y, p.z + side.z * width / 2], i * 6);
    uvs.set([0, dist, 1, dist], i * 4);
    if (i < n - 1) {
      const k = i * 2;
      indices.push(k, k + 2, k + 1, k + 1, k + 2, k + 3);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/** Dispose a list of geometries recursively in a group (used for transient effects). */
export function disposeObject(obj) {
  obj.traverse?.((o) => {
    if (o.geometry) o.geometry.dispose();
  });
}
