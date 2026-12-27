import * as THREE from 'three';

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function makeRand(seed) {
  const r = mulberry32(seed);
  const f = () => r();
  f.range = (a, b) => a + (b - a) * r();
  f.int = (a, b) => Math.floor(a + (b - a + 1) * r());
  f.pick = (arr) => arr[Math.floor(r() * arr.length)];
  f.chance = (p) => r() < p;
  return f;
}

export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, v) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const damp = (cur, target, lambda, dt) => lerp(cur, target, 1 - Math.exp(-lambda * dt));

function hash2(x, y) {
  let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

export function noise2(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  return lerp(
    lerp(hash2(xi, yi), hash2(xi + 1, yi), u),
    lerp(hash2(xi, yi + 1), hash2(xi + 1, yi + 1), u),
    v
  );
}

export function fbm(x, y, oct = 4) {
  let s = 0, a = 0.5, f = 1;
  for (let i = 0; i < oct; i++) {
    s += a * noise2(x * f, y * f);
    f *= 2.03;
    a *= 0.5;
  }
  return s;
}

/** Piecewise-linear lookup in a sorted [[x, y], ...] table. */
export function table(pts, x) {
  if (x <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    if (x <= pts[i][0]) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
      return lerp(y0, y1, (x - x0) / (x1 - x0));
    }
  }
  return pts[pts.length - 1][1];
}

/** Arc-length parameterised polyline in 3D. */
export class Path {
  constructor(points, closed = false) {
    this.pts = points.map((p) => (p.isVector3 ? p.clone() : new THREE.Vector3(...p)));
    if (closed) this.pts.push(this.pts[0].clone());
    this.closed = closed;
    this.cum = [0];
    for (let i = 1; i < this.pts.length; i++) {
      this.cum.push(this.cum[i - 1] + this.pts[i].distanceTo(this.pts[i - 1]));
    }
    this.length = this.cum[this.cum.length - 1];
  }
  segment(s) {
    if (this.closed) s = ((s % this.length) + this.length) % this.length;
    else s = clamp(s, 0, this.length);
    let lo = 0, hi = this.cum.length - 1;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (this.cum[mid] <= s) lo = mid;
      else hi = mid;
    }
    const len = this.cum[hi] - this.cum[lo] || 1;
    return [lo, (s - this.cum[lo]) / len];
  }
  at(s, out = new THREE.Vector3()) {
    const [i, t] = this.segment(s);
    return out.lerpVectors(this.pts[i], this.pts[i + 1], t);
  }
  tangent(s, out = new THREE.Vector3(), eps = 0.6) {
    const a = this.at(s - eps, _ta);
    const b = this.at(s + eps, out);
    return b.sub(a).normalize();
  }
}
const _ta = new THREE.Vector3();

/** Round the corners of a flat (x,z) loop or line so vehicles turn smoothly. */
export function roundedLoop(corners, radius, y = 0, closed = true) {
  const out = [];
  const n = corners.length;
  for (let i = 0; i < n; i++) {
    const cur = new THREE.Vector2(...corners[i]);
    if (!closed && (i === 0 || i === n - 1)) {
      out.push(new THREE.Vector3(cur.x, y, cur.y));
      continue;
    }
    const prev = new THREE.Vector2(...corners[(i - 1 + n) % n]);
    const next = new THREE.Vector2(...corners[(i + 1) % n]);
    const r = Math.min(radius, prev.distanceTo(cur) * 0.48, next.distanceTo(cur) * 0.48);
    const a = prev.clone().sub(cur).normalize().multiplyScalar(r).add(cur);
    const b = next.clone().sub(cur).normalize().multiplyScalar(r).add(cur);
    for (let k = 0; k <= 8; k++) {
      const t = k / 8, u = 1 - t;
      out.push(new THREE.Vector3(
        u * u * a.x + 2 * u * t * cur.x + t * t * b.x,
        y,
        u * u * a.y + 2 * u * t * cur.y + t * t * b.y
      ));
    }
  }
  return new Path(out, closed);
}
