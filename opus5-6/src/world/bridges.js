// The moon bridge, the zigzag bridge, a stream slab and the boat landing.
import * as THREE from 'three';
import { mix } from '../core/builder.js';
import { TAU, lerp } from '../core/util.js';
import { C } from './architecture.js';
import { BRIDGE, SLAB, ZIGZAG, ZIG_Y, DOCK, GROUND, archY, height } from './layout.js';

const STONE = { r: 0.9 }, LACQ = { r: 0.42 };

function arch(b, B, hole, opts) {
  const dx = B.bx - B.ax, dz = B.bz - B.az, L = Math.hypot(dx, dz), hw = B.w / 2;
  b.push((B.ax + B.bx) / 2, 0, (B.az + B.bz) / 2, Math.atan2(-dz, dx)); // local x runs along the deck
  const Y = (x) => archY(B, x / L + 0.5);
  const sh = new THREE.Shape(); sh.moveTo(-L / 2, -0.7);
  if (hole) { sh.lineTo(-hole, -0.7); sh.lineTo(-hole, -0.12); sh.absarc(0, -0.12, hole, Math.PI, 0, true); sh.lineTo(hole, -0.7); }
  sh.lineTo(L / 2, -0.7);
  for (let i = 0; i <= 40; i++) { const x = lerp(L / 2, -L / 2, i / 40); sh.lineTo(x, Y(x)); }
  b.geo(new THREE.ExtrudeGeometry(sh, { depth: B.w - 0.12, bevelEnabled: false, curveSegments: 30 }).translate(0, 0, -(B.w - 0.12) / 2), mix(C.stone, C.marble, 0.35), STONE);
  const n = Math.round(L / 0.24); // steps
  for (let i = 0; i < n; i++) { const x = lerp(-L / 2, L / 2, (i + 0.5) / n); b.box(x, Y(x), 0, L / n + 0.015, 0.09, B.w, i & 1 ? C.marble : mix(C.marble, C.stone, 0.5), STONE); }
  if (hole) for (const f of [-1, 1]) for (let i = 0; i < 19; i++) { // voussoirs
    const a = ((i + 0.5) / 19) * Math.PI; b.box(Math.cos(a) * (hole + 0.1), -0.12 + Math.sin(a) * (hole + 0.1), f * (hw - 0.05), 0.22, (Math.PI * (hole + 0.1)) / 19 - 0.02, 0.06, i === 9 ? C.crimson : i & 1 ? C.marble : C.stone, { ...STONE, rz: a });
  }
  if (opts.rail) {
    const m = Math.round(L / 0.62), h = opts.rail;
    for (const f of [-1, 1]) for (let i = 0; i <= m; i++) {
      const x = lerp(-L / 2 + 0.1, L / 2 - 0.1, i / m), y = Y(x), z = f * (hw - 0.05);
      b.box(x, y + h * 0.55, z, 0.09, h * 1.15, 0.09, C.marble, STONE); b.ball(x, y + h * 1.22, z, 0.055, 0.07, 0.055, C.marble, { ...STONE, seg: 7 });
      if (i < m) { const x1 = lerp(-L / 2 + 0.1, L / 2 - 0.1, (i + 1) / m), y1 = Y(x1);
        b.beam(x, y + h * 0.9, z, x1, y1 + h * 0.9, z, 0.07, 0.06, C.marble, STONE); b.beam(x, y + h * 0.42, z, x1, y1 + h * 0.42, z, 0.045, h * 0.5, mix(C.marble, C.stone, 0.25), STONE); }
    }
  }
  b.pop();
}

export function buildBridges(b, ctx) {
  arch(b, BRIDGE, 1.72, { rail: 0.36 });
  arch(b, SLAB, 0.62, {});
  const mx = (BRIDGE.ax + BRIDGE.bx) / 2, mz = (BRIDGE.az + BRIDGE.bz) / 2; ctx.marks.bridge = new THREE.Vector3(mx, 2.2, mz);
  const ux = (BRIDGE.bx - BRIDGE.ax) / 8.99, uz = (BRIDGE.bz - BRIDGE.az) / 8.99;
  for (const t of [-1, 1]) for (const s of [-1, 1]) { // lantern poles at the four ends
    const x = mx + ux * 4.35 * t + uz * s * 1.05, z = mz + uz * 4.35 * t - ux * s * 1.05, y = Math.max(0.1, height(x, z));
    b.cyl(x, y - 0.3, z, 0.035, 0.05, 1.95, 7, C.dark, LACQ); b.beam(x, y + 1.6, z, x - uz * s * 0.34, y + 1.6, z + ux * s * 0.34, 0.04, 0.04, C.dark, LACQ); ctx.lanterns.push({ x: x - uz * s * 0.3, y: y + 1.56, z: z + ux * s * 0.3, s: 1.05 });
  }
  // Zigzag bridge: bad spirits only travel in straight lines
  for (let i = 0; i < ZIGZAG.length - 1; i++) {
    const [ax, az] = ZIGZAG[i], [bx, bz] = ZIGZAG[i + 1], L = Math.hypot(bx - ax, bz - az), ry = Math.atan2(-(bz - az), bx - ax);
    b.push((ax + bx) / 2, 0, (az + bz) / 2, ry); const n = Math.round((L + 0.9) / 0.15);
    for (let k = 0; k < n; k++) b.box(lerp(-L / 2 - 0.45, L / 2 + 0.45, (k + 0.5) / n), ZIG_Y, 0, (L + 0.9) / n - 0.02, 0.05, 0.9, mix('#8c5a34', '#5d3a22', (k * 0.37) % 1), { r: 0.8 });
    for (const s of [-1, 1]) b.box(0, ZIG_Y - 0.07, s * 0.34, L + 0.8, 0.09, 0.08, C.dark);
    for (const k of [-1, 1]) for (const s of [-1, 1]) b.cyl(k * (L / 2), -1.1, s * 0.36, 0.05, 0.06, 1.65, 7, C.dark);
    b.pop();
  }
  // Red rails follow the outline on both sides
  for (const side of [-1, 1]) {
    const pts = ZIGZAG.map(([x, z], i) => {
      const p = ZIGZAG[Math.max(0, i - 1)], q = ZIGZAG[Math.min(ZIGZAG.length - 1, i + 1)], n = [0, 0];
      for (const [a, c] of [[p, [x, z]], [[x, z], q]]) { const dx = c[0] - a[0], dz = c[1] - a[1], l = Math.hypot(dx, dz); if (l) { n[0] = n[0] || (-dz / l) * side; n[1] = n[1] || (dx / l) * side; } }
      return [x + n[0] * 0.42, z + n[1] * 0.42];
    });
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, az] = pts[i], [bx, bz] = pts[i + 1], L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(L / 0.5));
      for (let k = 0; k <= n; k++) { const x = lerp(ax, bx, k / n), z = lerp(az, bz, k / n); b.box(x, ZIG_Y + 0.21, z, 0.055, 0.42, 0.055, C.vermilion, LACQ); b.ball(x, ZIG_Y + 0.45, z, 0.04, 0.045, 0.04, C.gold, { r: 0.35, m: 0.8, seg: 6 }); }
      b.beam(ax, ZIG_Y + 0.37, az, bx, ZIG_Y + 0.37, bz, 0.05, 0.045, C.vermilion, LACQ); b.beam(ax, ZIG_Y + 0.2, az, bx, ZIG_Y + 0.2, bz, 0.03, 0.03, C.vermilion, LACQ);
    }
  }
  // Boat landing
  const n = 16; for (let i = 0; i < n; i++) b.box(DOCK.x, 0.36, lerp(DOCK.z0, DOCK.z1, (i + 0.5) / n), 1.5, 0.05, (DOCK.z1 - DOCK.z0) / n - 0.02, mix('#8c5a34', '#54351f', (i * 0.61) % 1));
  for (const s of [-1, 1]) for (const z of [16.6, 17.4, 18.2]) b.cyl(DOCK.x + s * 0.7, -1.1, z, 0.06, 0.07, 1.68, 7, C.dark);
  for (const s of [-1, 1]) { b.cyl(DOCK.x + s * 0.7, 0.36, 18.2, 0.03, 0.035, 1.35, 7, C.dark, LACQ); b.beam(DOCK.x + s * 0.7, 1.68, 18.2, DOCK.x + s * 0.44, 1.68, 18.2, 0.035, 0.035, C.dark); ctx.lanterns.push({ x: DOCK.x + s * 0.47, y: 1.65, z: 18.2, s: 0.95 }); }
}
