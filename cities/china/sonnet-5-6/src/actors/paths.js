// Polylines with rounded corners, sampled by distance.
export class Path {
  constructor(points, { closed = true, radius = 2.4 } = {}) {
    const out = [];
    const n = points.length;
    for (let i = 0; i < n; i++) {
      const cur = points[i];
      const prev = points[(i - 1 + n) % n];
      const next = points[(i + 1) % n];
      if (!closed && (i === 0 || i === n - 1)) {
        out.push(cur);
        continue;
      }
      const d1 = Math.hypot(prev[0] - cur[0], prev[1] - cur[1]);
      const d2 = Math.hypot(next[0] - cur[0], next[1] - cur[1]);
      const r1 = Math.min(radius, d1 * 0.48), r2 = Math.min(radius, d2 * 0.48);
      const A = [cur[0] + ((prev[0] - cur[0]) / d1) * r1, cur[1] + ((prev[1] - cur[1]) / d1) * r1];
      const C = [cur[0] + ((next[0] - cur[0]) / d2) * r2, cur[1] + ((next[1] - cur[1]) / d2) * r2];
      for (let k = 0; k <= 8; k++) {
        const t = k / 8, u = 1 - t;
        out.push([u * u * A[0] + 2 * u * t * cur[0] + t * t * C[0], u * u * A[1] + 2 * u * t * cur[1] + t * t * C[1]]);
      }
    }
    if (closed) out.push(out[0]);
    this.pts = out;
    this.cum = [0];
    for (let i = 1; i < out.length; i++) this.cum.push(this.cum[i - 1] + Math.hypot(out[i][0] - out[i - 1][0], out[i][1] - out[i - 1][1]));
    this.length = this.cum[this.cum.length - 1];
    this.closed = closed;
  }
  at(s, out = {}) {
    const L = this.length;
    s = ((s % L) + L) % L;
    let lo = 0, hi = this.cum.length - 1;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (this.cum[mid] <= s) lo = mid;
      else hi = mid;
    }
    const a = this.pts[lo], b = this.pts[hi];
    const d = this.cum[hi] - this.cum[lo] || 1;
    const t = (s - this.cum[lo]) / d;
    out.x = a[0] + (b[0] - a[0]) * t;
    out.z = a[1] + (b[1] - a[1]) * t;
    out.tx = (b[0] - a[0]) / d;
    out.tz = (b[1] - a[1]) / d;
    return out;
  }
}
