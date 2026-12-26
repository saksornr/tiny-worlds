// The street grid as a graph. Geometry, traffic, sidewalks and streetlights all
// read from the same nodes and edges.
import { AVES, STREET_V, zOf, vOf, hillY, H, SKYLINE, LAKE_X } from '../core/layout.js';
import { S, Path, spline } from '../core/geo.js';
import { lerp, smooth } from '../core/rng.js';

export const HALF = 1.08, WALK = 0.62, LANE = 0.52, NODE_R = 1.75, LIFT = 0.055;
export const nodes = {}, edges = [];

const node = (id, x, z, o = {}) => (nodes[id] = { id, x, z, edges: [], r: NODE_R, y: o.y ?? hillY(x, z), ...o });
function edge(a, b, o = {}) {
  const A = nodes[a], B = nodes[b];
  let pts = o.pts;
  if (!pts) {
    const n = Math.max(2, Math.ceil(Math.hypot(B.x - A.x, B.z - A.z) / 0.5));
    pts = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, x = lerp(A.x, B.x, t);
      pts.push(o.v !== undefined ? [x, zOf(x, o.v)] : [x, lerp(A.z, B.z, t)]);
    }
  }
  const e = { a: A, b: B, path: new Path(pts), y: o.y || ((x, z) => hillY(x, z)), walk: o.walk ?? true, kind: o.kind || 'street', name: o.name, lamps: o.lamps ?? true };
  edges.push(e); A.edges.push(e); B.edges.push(e);
  return e;
}

export const overpassY = (x, z) => { const v = vOf(x, z); return v > 10 ? hillY(x, z) : v > 1.6 ? 2.6 : lerp(2.6, 1, smooth(1.6, -5.2, v) * 0.5 + 0.5 * Math.min(1, Math.max(0, (1.6 - v) / 6.8))); };
export const bridgeY = (x, z) => (z < 19 ? lerp(1, 2, smooth(8.6, 12.6, z)) : lerp(2, 1, smooth(25.4, 29.6, z)));
const flat1 = () => 1;

STREET_V.forEach((v, i) => AVES.forEach((x) => node(`${i}:${x}`, x, zOf(x, v))));
const NAMES = ['Superior St', 'First St', 'Third St'];
STREET_V.forEach((v, i) => { for (let k = 0; k < AVES.length - 1; k++) edge(`${i}:${AVES[k]}`, `${i}:${AVES[k + 1]}`, { v, name: NAMES[i] }); });
AVES.forEach((x) => { edge(`0:${x}`, `1:${x}`, { kind: 'avenue' }); if (x !== 5) edge(`1:${x}`, `2:${x}`, { kind: 'avenue' }); });
edge('2:-50', '2:38', { pts: SKYLINE, kind: 'skyline', walk: false, lamps: false, name: 'Skyline Pkwy' });

// Canal Park, over the freeway and the tracks
node('cpA', LAKE_X, -4, { y: 1 }); node('cpB', 4, -4, { y: 1 }); node('cpC', 4, 8, { y: 1 }); node('cpD', LAKE_X, 8, { y: 1 });
edge('0:-6', 'cpA', { y: overpassY, kind: 'overpass', walk: true, lamps: true, name: 'Lake Ave' });
edge('cpA', 'cpB', { y: flat1 }); edge('cpB', 'cpC', { y: flat1, name: 'Canal Park Dr' }); edge('cpC', 'cpD', { y: flat1 }); edge('cpA', 'cpD', { y: flat1, name: 'Lake Ave' });
// Across the ship canal to Park Point
node('pp0', LAKE_X, 30.4, { y: 1 }); node('pp1', -3.6, 38.5, { y: 1 }); node('pp2', -1.4, 50.2, { y: 1, dead: true }); node('ppb', 4.4, 39.6, { y: 1, dead: true });
export const bridgeEdge = edge('cpD', 'pp0', { y: bridgeY, kind: 'bridge', walk: false, lamps: false });
edge('pp0', 'pp1', { pts: spline([[LAKE_X, 30.4], [-5.7, 33.6], [-4.5, 36], [-3.6, 38.5]], false, 8).pts, y: flat1, name: 'Minnesota Ave' });
edge('pp1', 'pp2', { pts: spline([[-3.6, 38.5], [-2.5, 42.6], [-1.6, 46.4], [-1.4, 50.2]], false, 8).pts, y: flat1, name: 'Minnesota Ave' });
edge('pp1', 'ppb', { y: flat1 });
// Harbor side
node('dA', -39, -4.5, { y: 1 }); node('dB', -24.6, -4.5, { y: 1, dead: true });
edge('0:-39', 'dA', { kind: 'avenue' }); edge('dA', 'dB', { y: flat1, name: 'Harbor Dr' });
node('wA', -50, -3.4, { y: 1, dead: true }); edge('0:-50', 'wA', { kind: 'avenue' });

export const I35 = [
  { pts: [[-23, zOf(-23, 5.5)], [26, zOf(26, 5.5)]], dir: 1, v: 3.9 },
  { pts: [[-23, zOf(-23, 4.1)], [26, zOf(26, 4.1)]], dir: -1, v: 5.4 },
];

const ASPH = S(0x4b4d52, { r: 0.92, ns: 0.8 }), ASPH2 = S(0x46484d, { r: 0.92, ns: 0.8 }), CURB = S(0xb9b3a6, { r: 0.9 }), WALKC = S(0xa9a296, { r: 0.95, ns: 0.4 });
const YEL = S(0xe0ad2f, { r: 0.8, ns: 0.75 }), WHT = S(0xe4e2da, { r: 0.8, ns: 0.75 }), BRICK = S(0x8f5344, { r: 0.95, ns: 0.75 });

export function strip(g, path, y, s0, s1, off0, off1, s, step = 0.5, lift = LIFT) {
  const n = Math.max(1, Math.ceil((s1 - s0) / step));
  let p, pl, pr;
  for (let i = 0; i <= n; i++) {
    p = path.at(lerp(s0, s1, i / n), {});
    const nx = -p.dz, nz = p.dx;                 // right-hand side of travel
    const l = [p.x + nx * off0, 0, p.z + nz * off0], r = [p.x + nx * off1, 0, p.z + nz * off1];
    l[1] = r[1] = y(p.x, p.z) + lift;
    if (i) g.quad(pl, pr, r, l, s);
    pl = l; pr = r;
  }
}
function wall(g, path, y, s0, s1, off, lo, hi, s, step = 0.5) {
  const n = Math.max(1, Math.ceil((s1 - s0) / step));
  let a0, a1;
  for (let i = 0; i <= n; i++) {
    const p = path.at(lerp(s0, s1, i / n), {}), x = p.x - p.dz * off, z = p.z + p.dx * off, Y = y(p.x, p.z);
    const b0 = [x, Y + lo, z], b1 = [x, Y + hi, z];
    if (i) g.quad(a0, b0, b1, a1, s);
    a0 = b0; a1 = b1;
  }
}

export function buildRoads(g) {
  for (const e of edges) {
    const L = e.path.length, r0 = e.a.dead ? 1.2 : NODE_R, r1 = e.b.dead ? 1.2 : NODE_R, s0 = r0, s1 = L - r1;
    if (e.kind === 'bridge') { // approaches only; the lift span carries its own deck
      const cut0 = 13.35 - e.a.z, cut1 = 24.65 - e.a.z;
      for (const [a, b] of [[s0, cut0], [cut1, s1]]) {
        strip(g, e.path, e.y, a, b, -HALF, HALF, ASPH, 0.4);
        strip(g, e.path, e.y, a, b, -0.05, 0.05, YEL, 0.4, LIFT + 0.012);
        for (const k of [-1, 1]) {
          strip(g, e.path, e.y, a, b, k * HALF, k * (HALF + 0.5), WALKC, 0.4, LIFT + 0.07);
          wall(g, e.path, e.y, a, b, k * (HALF + 0.5), -1.6, LIFT + 0.07, S(0xa8a294), 0.4);
          wall(g, e.path, e.y, a, b, k * HALF, 0, LIFT + 0.07, CURB, 0.4);
        }
      }
      continue;
    }
    strip(g, e.path, e.y, s0, s1, -HALF, HALF, e.kind === 'skyline' ? ASPH2 : ASPH);
    if (e.kind !== 'skyline') for (let s = s0 + 0.5; s < s1 - 0.6; s += 1.1) strip(g, e.path, e.y, s, s + 0.55, -0.035, 0.035, YEL, 0.3, LIFT + 0.012);
    else for (const k of [-1, 1]) strip(g, e.path, e.y, s0, s1, k * 0.96, k * 0.9, WHT, 0.5, LIFT + 0.012);
    for (const k of [-1, 1]) {
      if (e.walk) {
        strip(g, e.path, e.y, s0, s1, k * HALF, k * (HALF + 0.09), CURB, 0.5, LIFT + 0.075);
        strip(g, e.path, e.y, s0, s1, k * (HALF + 0.09), k * (HALF + WALK), WALKC, 0.5, LIFT + 0.075);
        wall(g, e.path, e.y, s0, s1, k * HALF, 0, LIFT + 0.075, CURB);
        wall(g, e.path, e.y, s0, s1, k * (HALF + WALK), -0.75, LIFT + 0.075, S(0x8f897d));
      } else wall(g, e.path, e.y, s0, s1, k * HALF, -0.6, LIFT, ASPH2);
    }
    if (e.kind === 'overpass') {
      // concrete deck, parapets and piers over I-35 and the tracks
      const zA = zOf(LAKE_X, 9.7), zB = zOf(LAKE_X, -4.4), s = (z) => z - e.a.z;
      for (const k of [-1, 1]) {
        wall(g, e.path, e.y, s(zA), s(zB), k * (HALF + WALK), -0.42, 0.42, S(0xbdb7a9));
        wall(g, e.path, e.y, s(zA), s(zB), k * (HALF + WALK + 0.12), -0.42, 0.42, S(0xc7c1b3));
        strip(g, e.path, e.y, s(zA), s(zB), k * (HALF + WALK), k * (HALF + WALK + 0.12), S(0xcfc9bb), 0.5, 0.42);
        wall(g, e.path, e.y, s(zOf(0, 1.6)), s(zB), k * (HALF + WALK + 0.06), -2, 0, S(0xa39d90)); // embankment
      }
      strip(g, e.path, e.y, s(zA), s(zOf(0, 1.6)), -(HALF + WALK), HALF + WALK, S(0x9d978a), 0.5, -0.42);
      for (const v of [6.9, 3.35, 1.6]) for (const dx of [-1.2, 0, 1.2]) g.box(LAKE_X + dx, 0.9, zOf(0, v), 0.24, 1.35, 0.24, S(0xb1ab9e));
    }
  }
  for (const n of Object.values(nodes)) {
    const y = n.y + LIFT;
    if (n.dead) {
      g.cyl(n.x, n.y - 0.5, n.z, 2.0, 2.0, 0.5 + LIFT - 0.002, 28, ASPH);
      g.cyl(n.x, n.y, n.z, 0.62, 0.56, 0.17, 18, CURB, S(0x6f7a3c));
      continue;
    }
    const R = NODE_R;
    const e2 = n.id.startsWith('cp') && n.id !== 'cpA' ? BRICK : ASPH; // Canal Park's brick crossings
    g.box(n.x, n.y - 0.6, n.z, R * 2, 0.6 + LIFT - 0.004, R * 2, e2);
    const sky = n.edges.some((e) => e.kind === 'skyline');
    // corner sidewalks and crosswalk stripes on the legs that exist
    const legs = n.edges.map((e) => { const o = e.a === n ? e.path.at(1.5) : e.path.at(e.path.length - 1.5); const dx = o.x - n.x, dz = o.z - n.z; return Math.abs(dx) > Math.abs(dz) ? [Math.sign(dx), 0] : [0, Math.sign(dz)]; });
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.box(n.x + sx * (HALF + 0.335), n.y - 0.7, n.z + sz * (HALF + 0.335), 0.67, 0.7 + LIFT + 0.075, 0.67, WALKC);
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const has = legs.some((l) => l[0] === dx && l[1] === dz);
      const c = HALF + 0.33;
      if (!has) { g.box(n.x + dx * c, n.y - 0.7, n.z + dz * c, dx ? 0.67 : HALF * 2, 0.7 + LIFT + 0.075, dz ? 0.67 : HALF * 2, WALKC); continue; }
      if (sky) continue;
      for (let k = -3; k <= 3; k++) {
        const o = k * 0.28;
        if (dx) flatQuad(g, n.x + dx * c, y + 0.008, n.z + o, 0.42, 0.13, WHT); else flatQuad(g, n.x + o, y + 0.008, n.z + dz * c, 0.13, 0.42, WHT);
      }
    }
  }
  // Interstate 35 slips past downtown and dives into its tunnel
  for (const l of I35) {
    const p = new Path(l.pts), y = flat1;
    strip(g, p, y, 0, p.length, -0.62, 0.62, S(0x5d5c5b), 2);
    strip(g, p, y, 0, p.length, -0.6, -0.54, l.dir > 0 ? YEL : WHT, 2, LIFT + 0.012);
    strip(g, p, y, 0, p.length, 0.54, 0.6, l.dir > 0 ? WHT : YEL, 2, LIFT + 0.012);
  }
  const med = new Path([[-23, zOf(0, 4.8)], [26, zOf(26, 4.8)]]);
  wall(g, med, flat1, 0, med.length, -0.05, 0, 0.24, S(0xc9c3b5), 2); wall(g, med, flat1, 0, med.length, 0.05, 0, 0.24, S(0xc9c3b5), 2);
  strip(g, med, flat1, 0, med.length, -0.05, 0.05, S(0xd5cfc1), 2, 0.24);
}
export function flatQuad(g, x, y, z, w, d, s) { g.quad([x - w / 2, y, z + d / 2], [x + w / 2, y, z + d / 2], [x + w / 2, y, z - d / 2], [x - w / 2, y, z - d / 2], s); }

/** Is this point on (or too near) a road, rail line or freeway? */
export function roadDistance(x, z) {
  let best = 1e9;
  for (const e of edges) {
    const P = e.path.pts;
    if (!e.bb) { e.bb = [1e9, -1e9, 1e9, -1e9]; for (const [a, b] of P) { e.bb[0] = Math.min(e.bb[0], a); e.bb[1] = Math.max(e.bb[1], a); e.bb[2] = Math.min(e.bb[2], b); e.bb[3] = Math.max(e.bb[3], b); } }
    if (x < e.bb[0] - 4 || x > e.bb[1] + 4 || z < e.bb[2] - 4 || z > e.bb[3] + 4) continue;
    for (let i = 0; i < P.length - 1; i++) {
      const dx = P[i + 1][0] - P[i][0], dz = P[i + 1][1] - P[i][1], l2 = dx * dx + dz * dz || 1e-9;
      const t = Math.min(1, Math.max(0, ((x - P[i][0]) * dx + (z - P[i][1]) * dz) / l2));
      best = Math.min(best, Math.hypot(x - P[i][0] - dx * t, z - P[i][1] - dz * t));
    }
  }
  return best;
}
