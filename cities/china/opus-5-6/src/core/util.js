// Small maths helpers and a seeded random generator, so the city is identical on every visit.
export function mulberry(seed) {
  let a = seed >>> 0;
  const f = () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  f.range = (lo, hi) => lo + (hi - lo) * f();
  f.int = (lo, hi) => Math.floor(lo + (hi - lo + 1) * f());
  f.pick = (arr) => arr[Math.floor(f() * arr.length)];
  f.chance = (p) => f() < p;
  return f;
}
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const TAU = Math.PI * 2;

function h2(x, y) {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}
export function noise2(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  return lerp(lerp(h2(xi, yi), h2(xi + 1, yi), u), lerp(h2(xi, yi + 1), h2(xi + 1, yi + 1), u), v);
}
export function fbm(x, y, o = 4) {
  let s = 0, a = 0.5, n = 0;
  for (let i = 0; i < o; i++) {
    s += a * noise2(x, y);
    n += a;
    a *= 0.5;
    x = x * 2.03 + 17.1;
    y = y * 2.03 + 9.7;
  }
  return s / n;
}

// Smooth interpolation through sorted [x, y] keys (Catmull-Rom, clamped at the ends).
export function spline(keys) {
  return (x) => {
    const n = keys.length;
    if (x <= keys[0][0]) return keys[0][1];
    if (x >= keys[n - 1][0]) return keys[n - 1][1];
    let i = 0;
    while (x > keys[i + 1][0]) i++;
    const [x1, y1] = keys[i], [x2, y2] = keys[i + 1];
    const [x0, y0] = keys[Math.max(0, i - 1)], [x3, y3] = keys[Math.min(n - 1, i + 2)];
    const h = x2 - x1, t = (x - x1) / h;
    const m1 = i === 0 ? (y2 - y1) / h : (y2 - y0) / (x2 - x0);
    const m2 = i === n - 2 ? (y2 - y1) / h : (y3 - y1) / (x3 - x1);
    const t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * y1 + (t3 - 2 * t2 + t) * h * m1 + (-2 * t3 + 3 * t2) * y2 + (t3 - t2) * h * m2;
  };
}

// Arc-length parameterised polyline. Vehicles, boats and walkers all travel on these.
export class Path {
  constructor(pts, closed = false) {
    this.p = closed ? [...pts, pts[0]] : pts;
    this.closed = closed;
    this.d = [0];
    for (let i = 1; i < this.p.length; i++) {
      const a = this.p[i - 1], b = this.p[i];
      this.d.push(this.d[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1]));
    }
    this.len = this.d[this.d.length - 1];
  }
  static rounded(corners, r = 3, closed = false, seg = 6) {
    const out = [], n = corners.length;
    for (let i = 0; i < n; i++) {
      const c = corners[i];
      if (!closed && (i === 0 || i === n - 1)) { out.push([c[0], c[1]]); continue; }
      const a = corners[(i - 1 + n) % n], b = corners[(i + 1) % n];
      const la = Math.hypot(a[0] - c[0], a[1] - c[1]), lb = Math.hypot(b[0] - c[0], b[1] - c[1]);
      const rr = Math.min(c[2] ?? r, la * 0.49, lb * 0.49);
      const p0 = [c[0] + ((a[0] - c[0]) / la) * rr, c[1] + ((a[1] - c[1]) / la) * rr];
      const p1 = [c[0] + ((b[0] - c[0]) / lb) * rr, c[1] + ((b[1] - c[1]) / lb) * rr];
      for (let k = 0; k <= seg; k++) {
        const t = k / seg, m = 1 - t;
        out.push([m * m * p0[0] + 2 * m * t * c[0] + t * t * p1[0], m * m * p0[1] + 2 * m * t * c[1] + t * t * p1[1]]);
      }
    }
    return new Path(out, closed);
  }
  // Writes x, z and heading (rotation about Y so that +Z faces travel) into o.
  at(s, o = {}) {
    if (this.closed) s = ((s % this.len) + this.len) % this.len;
    else s = clamp(s, 0, this.len);
    let lo = 0, hi = this.d.length - 1;
    while (hi - lo > 1) {
      const m = (lo + hi) >> 1;
      if (this.d[m] <= s) lo = m; else hi = m;
    }
    const a = this.p[lo], b = this.p[hi], seg = this.d[hi] - this.d[lo] || 1, t = (s - this.d[lo]) / seg;
    o.x = lerp(a[0], b[0], t);
    o.z = lerp(a[1], b[1], t);
    o.dx = (b[0] - a[0]) / seg;
    o.dz = (b[1] - a[1]) / seg;
    o.h = Math.atan2(o.dx, o.dz);
    return o;
  }
  offset(k) {
    const out = [], q = {};
    const n = Math.max(2, Math.round(this.len / 1.2));
    for (let i = 0; i < (this.closed ? n : n + 1); i++) {
      this.at((i / n) * this.len, q);
      out.push([q.x + q.dz * k, q.z - q.dx * k]);
    }
    return new Path(out, this.closed);
  }
}
