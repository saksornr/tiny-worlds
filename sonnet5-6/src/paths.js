// Walking graph built from the layout: neighbours, edge polylines and a fast
// "how far is this point from any path" query used when placing scenery.
import { NODES, EDGES, EDGE_VIA } from './layout.js';

export const graph = {};
for (const k of Object.keys(NODES)) graph[k] = [];
export const segments = [];
for (const [a, b] of EDGES) {
  if (!graph[a] || !graph[b]) { console.warn('bad edge', a, b); continue; }
  graph[a].push(b); graph[b].push(a);
  const pts = edgePoints(a, b);
  for (let i = 0; i < pts.length - 1; i++) segments.push([pts[i], pts[i + 1], a, b]);
}

export function edgePoints(a, b) {
  const via = EDGE_VIA[`${a}|${b}`];
  if (via) return [NODES[a], ...via, NODES[b]];
  const rev = EDGE_VIA[`${b}|${a}`];
  if (rev) return [NODES[a], ...rev.slice().reverse(), NODES[b]];
  return [NODES[a], NODES[b]];
}

export function distToPaths(x, z) {
  let best = Infinity;
  for (const [p, q] of segments) {
    const dx = q[0] - p[0], dz = q[1] - p[1];
    const l2 = dx * dx + dz * dz;
    let t = ((x - p[0]) * dx + (z - p[1]) * dz) / l2;
    t = Math.max(0, Math.min(1, t));
    const d = Math.hypot(x - (p[0] + dx * t), z - (p[1] + dz * t));
    if (d < best) best = d;
  }
  return best;
}

// Footprints of buildings and props, so trees and rocks keep their distance.
export const occupied = [];
export function occupy(x, z, r) { occupied.push([x, z, r]); }
export function isFree(x, z, r = 0) {
  for (const [ox, oz, or] of occupied) if (Math.hypot(x - ox, z - oz) < or + r) return false;
  return true;
}
