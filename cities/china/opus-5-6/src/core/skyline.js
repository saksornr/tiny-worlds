// A coarse map of how high the city stands at every spot, so the camera can find a clear line of sight to whoever it follows.
import { A, B } from '../world/layout.js';

const CELL = 0.7;

export class Skyline {
  constructor(scene, trees = []) {
    this.w = Math.ceil((2 * A) / CELL); this.h = Math.ceil((2 * B) / CELL);
    const H = (this.data = new Float32Array(this.w * this.h).fill(-3));
    const put = (x, y, z) => { const i = Math.floor((x + A) / CELL), j = Math.floor((z + B) / CELL); if (i < 0 || j < 0 || i >= this.w || j >= this.h) return; const o = j * this.w + i; if (y > H[o]) H[o] = y; };
    scene.traverse((m) => {
      if (!m.isMesh || m.isInstancedMesh || m.matrixAutoUpdate || !m.geometry.attributes.aCol) return;
      const p = m.geometry.attributes.position.array, I = m.geometry.index.array;
      for (let t = 0; t < I.length; t += 3) {
        const a = I[t] * 3, b = I[t + 1] * 3, c = I[t + 2] * 3, ax = p[a], ay = p[a + 1], az = p[a + 2], ux = p[b] - ax, uy = p[b + 1] - ay, uz = p[b + 2] - az, vx = p[c] - ax, vy = p[c + 1] - ay, vz = p[c + 2] - az;
        const n = Math.min(60, Math.ceil(Math.max(Math.abs(ux), Math.abs(uz), Math.abs(vx), Math.abs(vz)) / CELL));
        if (n <= 1) { put(ax, ay, az); put(ax + ux, ay + uy, az + uz); put(ax + vx, ay + vy, az + vz); continue; }
        for (let i = 0; i <= n; i++) for (let j = 0; j <= n - i; j++) { const u = i / n, v = j / n; put(ax + ux * u + vx * v, ay + uy * u + vy * v, az + uz * u + vz * v); }
      }
    });
    for (const [x, y, z, r, h] of trees) for (let i = -r; i <= r; i += CELL) for (let j = -r; j <= r; j += CELL) { const d = (i * i + j * j) / (r * r); if (d < 1) put(x + i, y + h * (0.75 + 0.25 * Math.sqrt(1 - d)), z + j); }
  }
  at(x, z) { const i = Math.floor((x + A) / CELL), j = Math.floor((z + B) / CELL); return i < 0 || j < 0 || i >= this.w || j >= this.h ? -20 : this.data[j * this.w + i]; }
  // How much of the line from a point p, along unit direction d, passes through buildings or crowns (0 = clear)
  blocked(p, d, dist) {
    let k = 0; const step = 0.5;
    for (let s = 1.1; s <= dist; s += step) if (this.at(p.x + d.x * s, p.z + d.z * s) > p.y + d.y * s + 0.1) k++;
    return (k * step) / dist;
  }
  // The clearest direction to look from, staying close to the present one when possible
  view(p, now, dist) {
    const a0 = Math.atan2(now.x, now.z); let best = null, bc = 1e9;
    for (let i = 0; i < 24; i++) for (const el of [0.34, 0.52, 0.72, 0.95, 1.2]) {
      const da = ((i % 2 ? -1 : 1) * Math.ceil(i / 2) * Math.PI) / 12, d = { x: Math.sin(a0 + da) * Math.cos(el), y: Math.sin(el), z: Math.cos(a0 + da) * Math.cos(el) };
      const c = this.blocked(p, d, dist) * 6 + Math.abs(da) * 0.16 + Math.abs(el - 0.5) * 0.7 + (this.at(p.x + d.x * dist, p.z + d.z * dist) > p.y + d.y * dist - 1 ? 3 : 0);
      if (c < bc) { bc = c; best = d; }
    }
    return best;
  }
}
