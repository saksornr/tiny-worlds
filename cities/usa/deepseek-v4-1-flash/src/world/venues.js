import * as THREE from 'three';
import { zEdge, LAND } from '../core/config.js';
import { Rng, shade, makeCanvas } from '../core/utils.js';
import { addGroundQuad } from './environment.js';
import { lampGlow } from './landmarks.js';
import { addLampPost, addBench, fenceRun, gatePier } from './square.js';
import { addBoardSign, addWindow, addDoor, gableRoof, hipRoof, addChimney } from './buildings.js';

const PY = 0.034; // promenade deck top

// ─────────────────────────── interactive proxies ───────────────────────────
/** Invisible-ish sphere you can click; `main.js` dispatches actions by `info.id`. */
export function addInteractiveProxy(world, info) {
  const r = info.radius ?? 0.6;
  const mat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), mat);
  mesh.position.set(info.x ?? 0, info.y ?? 0, info.z ?? 0);
  mesh.name = 'proxy:' + info.id;
  mesh.renderOrder = -1;
  mesh.userData.proxy = info;
  world.proxyGroup.add(mesh);
  world.proxies.push({ mesh, info });
  return mesh;
}

/** Striped fabric awning sloping down toward +z. */
export function stripedAwning(b, { x, y, z, w, d = 0.46, drop = 0.17, stripes = 8, c1 = '#1f6b4a', c2 = '#f6efdd', valance = 0.09, valanceC = null, ry = 0 }) {
  b.push(x, y, z, ry);
  const len = Math.hypot(d, drop);
  const ang = Math.atan2(drop, d);
  const sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    const col = i % 2 ? c2 : c1;
    const px = -w / 2 + (i + 0.5) * sw;
    b.add('satin', new THREE.BoxGeometry(sw + 0.004, 0.028, len), col, px, -drop / 2, 0, ang, 0, 0);
    if (valance > 0) {
      // little scalloped edge
      b.add('satin', new THREE.BoxGeometry(sw + 0.004, valance, 0.024), valanceC || col, px, -drop - valance / 2 + 0.005, d / 2, 0, 0, 0);
      b.add('satin', new THREE.CylinderGeometry(sw * 0.33, sw * 0.33, 0.024, 8, 1, false, 0, Math.PI), valanceC || col, px, -drop - valance + 0.01, d / 2, 0, 0, Math.PI / 2);
    }
  }
  b.pop();
}

function roundTable(b, world, x, z, y, { top = '#efe6d2', rim = '#c9a25c', r = 0.185, h = 0.29 } = {}) {
  b.cylB('iron', '#24211f', 0.022, 0.03, h - 0.03, x, y, z, 8);
  b.cylB('iron', '#24211f', 0.1, 0.12, 0.028, x, y, z, 12);
  b.cyl('satin', rim, r, r, 0.026, x, y + h, z, 20);
  b.cyl('satin', top, r - 0.022, r - 0.022, 0.03, x, y + h + 0.006, z, 20);
}

function bistroChair(b, world, x, z, ry, y, color = '#2c6a4f') {
  b.push(x, y, z, ry);
  b.box('satin', color, 0.17, 0.02, 0.17, 0, 0.165, 0);
  for (const [lx, lz] of [[-0.07, -0.07], [0.07, -0.07], [-0.07, 0.07], [0.07, 0.07]]) {
    b.box('iron', '#211f1d', 0.016, 0.16, 0.016, lx, 0.085, lz);
  }
  // back (on -z side, chair faces +z)
  b.box('iron', '#211f1d', 0.016, 0.24, 0.016, -0.07, 0.28, -0.075);
  b.box('iron', '#211f1d', 0.016, 0.24, 0.016, 0.07, 0.28, -0.075);
  b.box('satin', color, 0.16, 0.07, 0.018, 0, 0.345, -0.075);
  b.box('satin', color, 0.16, 0.04, 0.018, 0, 0.255, -0.075);
  b.pop();
}

// ═══════════════════════════════════════════════════════════════════════════
//  CAFÉ DU MONDE (riverfront, right of centre)
// ═══════════════════════════════════════════════════════════════════════════
export function buildCafeDuMonde(world) {
  const b = world.builder;
  const cx = 6.0, cz = 5.3, base = PY;

  // brick terrace
  addGroundQuad(world, 'brick', 6.0, 5.72, 2.72, 1.56, base + 0.006, 0, 1.5);

  b.push(cx, base, cz, 0);

  // ── kiosk pavilion, facade toward +z (the river) ──
  const W = 2.16, D = 0.6, H = 0.86;
  b.box('matte', '#f4eddc', W, H, D, 0, H / 2, 0);
  b.box('matte', '#1f6b4a', W + 0.05, 0.13, D + 0.05, 0, 0.065, 0);
  // dark green wainscot band
  b.box('satin', '#1c5a40', W + 0.012, 0.3, 0.02, 0, 0.3, D / 2 + 0.004);
  for (let i = 0; i < 13; i++) b.box('satin', '#164a35', 0.024, 0.3, 0.024, -W / 2 + 0.1 + i * ((W - 0.2) / 12), 0.3, D / 2 + 0.018);
  // corner posts & top beam
  for (const sx of [-1, 1]) {
    b.box('satin', '#f7f0e0', 0.07, H, 0.07, sx * (W / 2 - 0.02), H / 2, D / 2 + 0.01);
    b.box('satin', '#f7f0e0', 0.07, H, 0.07, sx * (W / 2 - 0.02), H / 2, -D / 2 + 0.0);
  }
  b.box('satin', '#f7f0e0', W + 0.08, 0.06, D + 0.1, 0, H + 0.02, 0);
  // serving opening (dark recess) with counter
  b.box('matte', '#2a211c', 1.2, 0.36, 0.03, 0, 0.66, D / 2 + 0.006);
  b.box('satin', '#efe6d2', 1.34, 0.045, 0.19, 0, 0.47, D / 2 + 0.1);
  b.box('iron', '#26231f', 1.24, 0.04, 0.03, 0, 0.445, D / 2 + 0.02);
  // shelves & urns inside the recess
  for (let i = 0; i < 2; i++) {
    b.box('satin', '#8a6a44', 1.12, 0.02, 0.03, 0, 0.63 + i * 0.15, D / 2 + 0.03);
    for (let k = 0; k < 8; k++) b.cyl('satin', k % 2 ? '#f8f2e4' : '#d7c7a6', 0.028, 0.024, 0.075, -0.48 + k * 0.137, 0.678 + i * 0.15, D / 2 + 0.045, 8);
  }
  // big copper coffee urns on the counter
  for (const ux of [-0.42, 0.42]) {
    b.cyl('gold', '#b97a3e', 0.07, 0.085, 0.19, ux, 0.59, D / 2 + 0.09, 14);
    b.cyl('gold', '#d59a55', 0.055, 0.07, 0.03, ux, 0.7, D / 2 + 0.09, 14);
    b.ball('iron', '#2a221c', 0.022, ux, 0.725, D / 2 + 0.09, 1, 1, 1, 8, 6);
    b.cyl('satin', '#5b3a20', 0.012, 0.012, 0.06, ux + 0.075, 0.6, D / 2 + 0.09, 6);
  }
  // tray of beignets on the counter
  b.box('satin', '#d9cfb8', 0.3, 0.012, 0.14, 0.02, 0.5, D / 2 + 0.1);
  for (let i = 0; i < 9; i++) {
    b.ball('satin', i % 3 === 0 ? '#f6dda6' : '#e9bf7c', 0.03, -0.09 + (i % 3) * 0.08, 0.522, D / 2 + 0.07 + Math.floor(i / 3) * 0.045, 1, 0.7, 1, 8, 6);
    b.ball('satin', '#fff8ea', 0.018, -0.09 + (i % 3) * 0.08, 0.536, D / 2 + 0.07 + Math.floor(i / 3) * 0.045, 1, 0.45, 1, 6, 4);
  }

  // ── green-and-white striped awning wrapping the kiosk ──
  stripedAwning(b, { x: 0, y: H + 0.03, z: D / 2 + 0.26, w: W + 0.24, d: 0.52, drop: 0.2, stripes: 12, c1: '#1c6447', c2: '#f7f1e2', valance: 0.1 });
  stripedAwning(b, { x: 0, y: H + 0.03, z: -D / 2 - 0.1, w: W + 0.1, d: 0.2, drop: 0.08, stripes: 12, c1: '#1c6447', c2: '#f7f1e2', valance: 0, ry: Math.PI });

  // ── rooftop sign on iron posts ──
  for (const sx of [-0.72, 0.72]) {
    b.box('iron', '#1e2a24', 0.03, 0.44, 0.03, sx, H + 0.3, -D / 2 + 0.05);
    b.box('iron', '#1e2a24', 0.03, 0.03, 0.06, sx, H + 0.5, -D / 2 + 0.08);
  }
  const sign = addBoardSign(world, b, { x: 0, y: H + 0.5, z: -D / 2 + 0.11, text: 'CAFÉ DU MONDE', w: 1.72, h: 0.34, bg: '#17553d', fg: '#f6e9c8', border: '#e3c88c', font: '700 78px Georgia, serif' });
  sign.userData.label = 'Café du Monde';
  // little copper/plaster fleur-de-lis finial above the sign
  b.cyl('satin', '#e7cf9a', 0.04, 0.05, 0.06, 0, H + 0.72, -D / 2 + 0.06, 8);
  b.ball('gold', '#e7c47c', 0.035, 0, H + 0.77, -D / 2 + 0.06);

  // hanging lanterns under the awning
  for (const lx of [-0.85, -0.28, 0.28, 0.85]) {
    b.box('iron', '#1c2622', 0.012, 0.12, 0.012, lx, H - 0.03, D / 2 + 0.4);
    b.cyl('iron', '#1c2622', 0.05, 0.035, 0.03, lx, H - 0.1, D / 2 + 0.4, 8);
    lampGlow(b, world, lx, H - 0.125, D / 2 + 0.4, { size: 0.032, color: '#ffd692', halo: 0.75 });
  }
  b.pop();

  // ── tables & chairs spilling toward the river ──
  const tables = [
    { x: 5.15, z: 5.98 }, { x: 5.92, z: 6.22 }, { x: 6.7, z: 6.0 }, { x: 6.14, z: 5.65 },
    { x: 4.86, z: 6.38 }, { x: 7.06, z: 6.34 },
  ];
  const seats = [];
  tables.forEach((t, ti) => {
    roundTable(b, world, t.x, t.z, base, {});
    // sugar / napkin caddy + café au lait cups
    b.cyl('satin', '#e9e2d2', 0.03, 0.03, 0.06, t.x - 0.05, base + 0.35, t.z + 0.03, 8);
    b.cyl('satin', '#fbf7ee', 0.032, 0.026, 0.05, t.x + 0.06, base + 0.345, t.z - 0.04, 10);
    b.cyl('satin', '#7a5a3a', 0.028, 0.024, 0.018, t.x + 0.06, base + 0.362, t.z - 0.04, 10);
    const n = ti < 4 ? 3 : 2;
    const off = (ti % 2) * 0.5;
    for (let k = 0; k < n; k++) {
      const a = off + (k / n) * Math.PI * 2 + 0.35;
      const sx = t.x + Math.cos(a) * 0.3, sz = t.z + Math.sin(a) * 0.3;
      // keep chairs inside the terrace
      if (sz > 6.62 || sz < 5.36 || sx < 4.6 || sx > 7.3) continue;
      // chair faces the table: default chair faces +z, so ry = atan2(dx, dz) toward table
      const ry = Math.atan2(t.x - sx, t.z - sz);
      bistroChair(b, world, sx, sz, ry, base);
      seats.push({ x: sx, z: sz, ry, table: ti, y: base });
    }
  });

  world.cafe = {
    cx, cz, tables, seats, y: base,
    steam: [{ x: 6.42, y: base + 0.75, z: 5.44 }, { x: 5.58, y: base + 0.75, z: 5.44 }],
    post: () => {},
  };
  addInteractiveProxy(world, { id: 'cafe', label: 'Café du Monde', hint: 'Café au lait, beignets & a little steam', x: 6.0, y: 0.72, z: 5.68, radius: 0.66 });
}

// ═══════════════════════════════════════════════════════════════════════════
//  FRENCH MARKET (riverfront, left of centre)
// ═══════════════════════════════════════════════════════════════════════════
export function buildFrenchMarket(world) {
  const b = world.builder;
  const base = PY, cz = 5.3;
  addGroundQuad(world, 'brick', -7.35, 5.66, 4.7, 1.36, base + 0.006, 0, 1.5);

  const stalls = [
    { x: -9.1, roof: ['#5a2b7a', '#f3e6c8'], sign: 'PRODUCE', bg: '#1f3a2c' },
    { x: -8.02, roof: ['#1c6447', '#f7f1e2'], sign: 'OYSTERS', bg: '#153b4d' },
    { x: -6.94, roof: ['#7a2a3a', '#f7ecd8'], sign: 'PRALINES', bg: '#4a2a1c' },
    { x: -5.86, roof: ['#b07a1e', '#3d2a5e'], sign: 'PEPPERS', bg: '#1f3a2c' },
  ];
  const goods = ['produce', 'oysters', 'pralines', 'peppers'];
  stalls.forEach((s, si) => {
    b.push(s.x, base, cz + 0.04, 0);
    const W = 0.94, D = 0.5, H = 0.74;
    // back wall (creamy clapboard)
    b.box('matte', '#efe4cd', W, H, 0.05, 0, H / 2, -D / 2);
    for (let k = 0; k < 5; k++) b.box('satin', '#e0d2b6', W + 0.01, 0.018, 0.062, 0, 0.16 + k * 0.12, -D / 2 + 0.006);
    // side panels
    for (const sx of [-1, 1]) b.box('matte', '#e7dcc4', 0.045, H, D, sx * (W / 2 - 0.024), H / 2, 0);
    // corner posts & front posts
    for (const sx of [-1, 1]) {
      b.box('satin', '#f8f2e3', 0.055, H + 0.05, 0.055, sx * (W / 2 - 0.03), (H + 0.05) / 2, D / 2 - 0.025);
    }
    // counter with striped skirt
    b.box('satin', '#e9dfc9', W - 0.06, 0.04, 0.3, 0, 0.34, 0.04);
    for (let i = 0; i < 6; i++) b.box('satin', i % 2 ? '#f4ecd9' : s.roof[0], (W - 0.08) / 6, 0.3, 0.02, -W / 2 + 0.06 + (i + 0.5) * ((W - 0.1) / 6), 0.18, D / 2 + 0.005);
    // back shelves
    for (let k = 0; k < 2; k++) b.box('satin', '#8a6a44', W - 0.14, 0.022, 0.11, 0, 0.5 + k * 0.16, -D / 2 + 0.08);
    // goods on the counter
    if (goods[si] === 'produce') {
      const cols = ['#e98a2e', '#d94f3a', '#f2c94c', '#6fb35a', '#9b59b6', '#e8d44d', '#e06c3c', '#7ec850'];
      for (let k = 0; k < 24; k++) {
        const gx = -W / 2 + 0.12 + (k % 8) * 0.1 + ((k / 8) | 0) * 0.02, gz = -0.02 + Math.floor(k / 8) * 0.075;
        b.ball('satin', cols[k % cols.length], 0.036 + (k % 3) * 0.006, gx, 0.385 + (k % 2) * 0.012, gz, 1, 0.95, 1, 8, 6);
      }
      // crates at the side
      for (let k = 0; k < 2; k++) {
        b.box('satin', '#9a7648', 0.22, 0.15, 0.2, -W / 2 - 0.12, 0.075 + k * 0.15, 0.1);
        for (let j = 0; j < 5; j++) b.ball('satin', cols[(k * 3 + j) % cols.length], 0.04, -W / 2 - 0.2 + (j % 3) * 0.08, 0.17 + k * 0.15, 0.06 + Math.floor(j / 3) * 0.08, 1, 1, 1, 6, 5);
      }
    } else if (goods[si] === 'oysters') {
      // shaved-ice / oyster counter: icy mound + lemon halves + hot sauce
      b.ball('satin', '#e9f2f5', 0.15, -0.2, 0.4, 0.02, 1.2, 0.42, 1.0, 10, 6);
      for (let k = 0; k < 7; k++) b.ball('satin', k % 2 ? '#d8d2c4' : '#b9b3a4', 0.04, -0.3 + (k % 4) * 0.075, 0.455 + (k > 3 ? 0.02 : 0), -0.02 + ((k / 4) | 0) * 0.06, 1.2, 0.45, 1, 8, 5);
      for (let k = 0; k < 4; k++) b.ball('satin', '#f6d84a', 0.035, 0.12 + k * 0.07, 0.39, 0.0 + (k % 2) * 0.06, 1, 1, 1, 8, 5);
      for (let k = 0; k < 3; k++) b.cyl('satin', '#c0392b', 0.022, 0.024, 0.075, 0.14 + k * 0.075, 0.42, -0.06, 8);
      // hanging bulb
      lampGlow(b, world, 0.02, 0.66, 0.02, { size: 0.03, color: '#ffd692', halo: 0.7 });
    } else if (goods[si] === 'pralines') {
      for (let k = 0; k < 18; k++) {
        const gx = -W / 2 + 0.15 + (k % 6) * 0.12, gz = -0.04 + Math.floor(k / 6) * 0.07;
        b.ball('satin', k % 3 === 0 ? '#c98a4b' : '#d9a25e', 0.038, gx, 0.385, gz, 1, 0.55, 1, 8, 5);
      }
      for (let k = 0; k < 6; k++) b.ball('satin', k % 2 ? '#d9a25e' : '#c98a4b', 0.04, -W / 2 + 0.16 + k * 0.1, 0.56, -D / 2 + 0.08, 1, 0.6, 1, 8, 5);
    } else {
      // strings of peppers & garlic hanging from the front beam
      const pc = ['#d63a2f', '#e8642a', '#f0b13a', '#b02a4a'];
      for (let k = 0; k < 12; k++) {
        const hx = -W / 2 + 0.08 + (k % 6) * 0.155, hz = D / 2 + 0.01;
        b.ball('satin', pc[k % 4], 0.032, hx, 0.7 - Math.floor(k / 6) * 0.07, hz, 1, 1.25, 1, 7, 5);
        b.ball('satin', '#f2ead6', 0.03, hx, 0.55, hz, 1, 1.1, 1, 7, 5);
      }
      for (let k = 0; k < 10; k++) b.ball('satin', k % 3 === 0 ? '#e8b13a' : '#d63a2f', 0.042, -W / 2 + 0.16 + (k % 5) * 0.15, 0.385, 0.0 + Math.floor(k / 5) * 0.08, 1, 0.8, 1, 8, 5);
    }
    // sign board under the awning
    addBoardSign(world, b, { x: 0, y: 0.6, z: D / 2 + 0.035, text: s.sign, w: 0.62, h: 0.15, bg: s.bg, fg: '#f4e4bd', border: '#d8b877', font: '700 64px Georgia, serif' });
    // awning
    stripedAwning(b, { x: 0, y: H + 0.05, z: D / 2 + 0.2, w: W + 0.1, d: 0.48, drop: 0.15, stripes: 6, c1: s.roof[0], c2: s.roof[1], valance: 0.085 });
    // root sign on the back wall
    addBoardSign(world, b, { x: 0, y: H + 0.29, z: -D / 2 + 0.05, text: si === 0 || si === 3 ? 'FRENCH MARKET' : 'MARCHÉ FRANÇAIS', w: 0.86, h: 0.2, bg: '#1c3b30', fg: '#f3e2ba', border: '#dbbf85', font: '700 58px Georgia, serif' });
    for (const sx of [-0.36, 0.36]) b.box('iron', '#21302a', 0.026, 0.22, 0.026, sx, H + 0.13, -D / 2 + 0.04);
    b.pop();
  });

  // string of warm bulbs across the market front
  for (let i = 0; i < 13; i++) {
    const t = i / 12;
    const gx = -9.6 + t * 4.8;
    const gy = 0.9 - Math.sin(t * Math.PI) * 0.09;
    lampGlow(b, world, gx, gy, cz + 0.42, { size: 0.022, color: '#ffdca0', halo: 0.55, mul: 2.0 });
  }
  world.market = { stalls, x0: -9.6, x1: -5.4, z: cz };
  addInteractiveProxy(world, { id: 'market', label: 'French Market', hint: 'Oysters, pralines & a Mardi Gras song', x: -7.5, y: 0.66, z: 5.62, radius: 0.66 });
}

// ═══════════════════════════════════════════════════════════════════════════
//  GAZEBO PARK (outer-right front block: x 10.95..13.6, z -1.55..3.2)
// ═══════════════════════════════════════════════════════════════════════════
export function buildGazeboPark(world) {
  const b = world.builder;
  const gx = 12.3, gz = 0.9, gy = 0.088;

  // lawn + paths
  addGroundQuad(world, 'grass', 12.27, 0.82, 2.42, 4.5, gy, 0, 2.0);
  addGroundQuad(world, 'gravel', 12.27, 0.82, 2.42, 0.46, gy + 0.004, 0, 1.1);
  addGroundQuad(world, 'gravel', 12.27, 1.9, 0.4, 2.1, gy + 0.004, 0, 1.1);
  // central circular plaza under the gazebo
  {
    const g = new THREE.CircleGeometry(1.06, 32);
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 1.3, uv.getY(i) * 1.3);
    g.rotateX(-Math.PI / 2); g.translate(gx, gy + 0.006, gz);
    world.groundQuads.gravel.push(g);
    b.add('matte', new THREE.TorusGeometry(1.06, 0.04, 6, 40), '#b3a690', gx, gy + 0.012, gz, Math.PI / 2, 0, 0);
  }

  // ── the bandstand / gazebo ──
  b.push(gx, gy, gz, Math.PI / 8);
  const R = 0.82, baseH = 0.16;
  // octagonal plinth + steps toward -x (the city side)
  b.cyl('matte', '#d9d0be', R + 0.14, R + 0.2, baseH, 0, baseH / 2, 0, 8);
  b.cyl('matte', '#c6bba6', R + 0.02, R + 0.06, 0.035, 0, baseH + 0.017, 0, 8);
  b.box('matte', '#cdc2ae', 0.62, 0.11, 0.5, -R - 0.3, 0.055, 0);
  b.box('matte', '#d8cfbc', 0.6, 0.11, 0.36, -R - 0.19, 0.11, 0);
  b.box('matte', '#c6bba6', 0.14, 0.035, 0.66, -R - 0.42, 0.132, 0);
  // inner floor
  b.cyl('satin', '#e6dcc8', R - 0.04, R - 0.04, 0.02, 0, baseH + 0.045, 0, 16);
  // posts
  const posts = 8, colH = 0.82;
  for (let i = 0; i < posts; i++) {
    const a = (i / posts) * Math.PI * 2;
    const px = Math.cos(a) * R, pz = Math.sin(a) * R;
    b.box('satin', '#f7f2e6', 0.06, colH, 0.06, px, baseH + 0.04 + colH / 2, pz);
    b.box('satin', '#e5dcc8', 0.09, 0.05, 0.09, px, baseH + 0.065, pz);
    // delicate arched brackets to the roof
    for (const s of [-1, 1]) {
      const a2 = a + s * 0.16;
      b.add('satin', new THREE.BoxGeometry(0.03, 0.22, 0.03), '#f3ecdc', px + Math.cos(a2) * 0.08, baseH + 0.04 + colH - 0.02, pz + Math.sin(a2) * 0.08, 0, 0, 0);
    }
    // railing between this post and the next (skip the entrance toward -x, i=4)
    const next = (i + 1) % posts;
    if (i !== 4) {
      const a1 = (next / posts) * Math.PI * 2;
      const nx = Math.cos(a1) * R, nz = Math.sin(a1) * R;
      const mx = (px + nx) / 2, mz = (pz + nz) / 2;
      const len = Math.hypot(nx - px, nz - pz);
      const ry = Math.atan2(-(nz - pz), nx - px);
      b.push(mx, 0, mz, ry);
      b.box('satin', '#f7f2e6', len, 0.035, 0.04, 0, baseH + 0.33, 0);
      b.box('satin', '#f7f2e6', len, 0.028, 0.035, 0, baseH + 0.215, 0);
      for (let k = 1; k < 5; k++) b.box('satin', '#f3ecdc', 0.018, 0.12, 0.018, -len / 2 + (k / 5) * len, baseH + 0.27, 0);
      b.pop();
    }
  }
  // frieze ring & cornice
  b.cyl('satin', '#f5efe1', R + 0.13, R + 0.13, 0.07, 0, baseH + 0.04 + colH + 0.03, 0, 16);
  b.cyl('satin', '#e6dcc8', R + 0.2, R + 0.15, 0.045, 0, baseH + 0.04 + colH + 0.085, 0, 16);
  // little pierced frieze brackets
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    b.box('satin', '#f0e8d7', 0.04, 0.07, 0.04, Math.cos(a) * (R + 0.13), baseH + 0.04 + colH + 0.03, Math.sin(a) * (R + 0.13), -a, 0, 0);
  }
  // roof: two-tier verdigris octagonal cone
  const roofY = baseH + 0.04 + colH + 0.1;
  b.cyl('roof', '#5f8a7a', R + 0.34, R + 0.42, 0.16, 0, roofY + 0.08, 0, 8);
  b.cone('roof', '#4f7f70', R + 0.42, 0.36, 0, roofY + 0.16 + 0.18, 0, 8);
  b.cyl('satin', '#f4eedf', 0.14, 0.16, 0.1, 0, roofY + 0.56, 0, 8);
  b.cone('roof', '#3f6c5f', 0.3, 0.3, 0, roofY + 0.76, 0, 8);
  b.ball('gold', '#e6c078', 0.045, 0, roofY + 0.93, 0, 1, 1.2, 1, 10, 8);
  b.box('gold', '#e6c078', 0.022, 0.2, 0.022, 0, roofY + 1.06, 0);
  // flag
  b.box('satin', '#7b3fa0', 0.16, 0.085, 0.012, 0.09, roofY + 1.13, 0);
  b.box('satin', '#3fae7a', 0.05, 0.085, 0.013, 0.09, roofY + 1.13, 0);
  // hanging lantern inside
  b.cyl('iron', '#1f2a24', 0.012, 0.012, 0.26, 0, roofY - 0.12, 0, 6);
  b.cyl('iron', '#1f2a24', 0.12, 0.06, 0.05, 0, roofY - 0.25, 0, 10);
  lampGlow(b, world, 0, roofY - 0.315, 0, { size: 0.07, color: '#ffd596', halo: 1.15, light: 1.8, dist: 4.2, mul: 2.2 });
  // ring of little round lanterns under the eaves
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    b.box('iron', '#1f2a24', 0.012, 0.06, 0.012, Math.cos(a) * (R + 0.02), roofY - 0.03, Math.sin(a) * (R + 0.02));
    lampGlow(b, world, Math.cos(a) * (R + 0.02), roofY - 0.07, Math.sin(a) * (R + 0.02), { size: 0.026, color: '#ffd692', halo: 0.55 });
  }
  b.pop();

  // benches facing the gazebo
  addLampPost(b, world, 11.25, 2.95, { yBase: gy, h: 0.94, globes: 3, glowSize: 0.05, light: 1.5, dist: 4.0 });
  addLampPost(b, world, 13.2, -1.15, { yBase: gy, h: 0.94, globes: 3, glowSize: 0.05 });
  addBench(b, world, 11.42, 1.25, Math.PI / 2, { yBase: gy, color: '#2f4a3c' });
  addBench(b, world, 13.2, 0.45, -Math.PI / 2, { yBase: gy, color: '#5b3a2f' });
  addBench(b, world, 11.42, -0.15, Math.PI / 2, { yBase: gy, color: '#2f4a3c' });

  // plantings
  const pl = world.plantings;
  pl.push({ type: 'oak', x: 12.1, z: 2.55, s: 0.82, moss: true });
  pl.push({ type: 'magnolia', x: 11.5, z: -0.95, s: 0.66 });
  pl.push({ type: 'palm', x: 13.22, z: 2.42, s: 0.7 });
  pl.push({ type: 'palm', x: 11.42, z: 0.55, s: 0.62 });
  pl.push({ type: 'myrtle', x: 13.25, z: 1.85, s: 0.62 });
  pl.push({ type: 'flowerBed', x: 12.75, z: 3.0, w: 0.8, d: 0.24, seed: 311 });
  pl.push({ type: 'flowerBed', x: 11.55, z: 2.05, w: 0.5, d: 0.26, seed: 422 });
  pl.push({ type: 'flowerBed', x: 13.25, z: 0.85, w: 0.3, d: 0.5, seed: 733 });
  for (const [bx, bz] of [[11.6, 2.72], [13.15, 2.7], [13.3, -0.45], [11.45, -1.2]]) pl.push({ type: 'bush', x: bx, z: bz, s: 0.34, color: '#3f6f45' });

  // low iron fence along the Decatur side, with a gate gap at the path
  fenceRun(b, world, 10.99, -1.42, 10.99, 0.5, { yBase: gy, h: 0.3 });
  fenceRun(b, world, 10.99, 1.3, 10.99, 3.08, { yBase: gy, h: 0.3 });
  gatePier(b, world, 10.99, 0.5, { yBase: gy, h: 0.35, s: 0.13, lamp: false });
  gatePier(b, world, 10.99, 1.3, { yBase: gy, h: 0.35, s: 0.13, lamp: false });
  b.box('matte', '#c7bba6', 0.1, 0.02, 0.8, 11.1, gy + 0.01, 0.9); // gate sill

  world.gazebo = { x: gx, z: gz, y: gy };
  addInteractiveProxy(world, { id: 'gazebo', label: 'The Gazebo', hint: 'Sunday afternoon brass in the park', x: gx, y: 0.7, z: gz, radius: 0.62 });
}

// ═══════════════════════════════════════════════════════════════════════════
//  ST. MARY'S LITTLE CHAPEL & GARDEN (outer-right back block)
// ═══════════════════════════════════════════════════════════════════════════
export function buildChapelGarden(world, buildChapel) {
  const b = world.builder;
  const gy = 0.088;
  const cx = 12.55, cz = -7.55;

  addGroundQuad(world, 'grass', 12.27, -7.55, 2.42, 2.92, gy, 0, 2.0);
  addGroundQuad(world, 'gravel', 11.36, -7.55, 0.62, 2.94, gy + 0.004, 0, 1.1);
  addGroundQuad(world, 'gravel', 11.7, -7.55, 0.7, 0.44, gy + 0.004, 0, 1.1);

  buildChapel(world, cx, cz, -Math.PI / 2);

  // ── headstones & little tombs in the front strip (x 11.05..11.7) ──
  const stones = [
    [-8.72, '#cfc5b2'], [-8.34, '#bdb4a2'], [-8.02, '#d6ccb9'], [-7.02, '#c2b8a5'], [-6.66, '#d2c8b5'], [-6.3, '#b9b09d'],
  ];
  stones.forEach(([sz, col], i) => {
    const sx = 11.3 + (i % 2) * 0.12 + (i === 2 ? 0.17 : 0), ry = Math.PI / 2;
    b.push(sx, gy, sz, ry);
    const h = 0.24 + (i % 3) * 0.05, w = 0.15 + (i % 2) * 0.03;
    b.box('matte', '#b3a894', w + 0.04, 0.05, 0.16, 0, 0.025, 0);
    b.box('matte', col, w, h, 0.055, 0, 0.05 + h / 2, 0);
    b.cyl('matte', col, w / 2, w / 2, 0.055, 0, 0.05 + h, 0, 12, 0, Math.PI / 2, 0);
    // engraved cross / lines
    b.box('satin', shade(col, -0.35), 0.022, 0.035, 0.008, 0, 0.045, 0.03);
    b.box('satin', shade(col, -0.35), 0.022, 0.032, 0.008, 0, 0.06, 0.03);
    b.box('satin', shade(col, -0.3), 0.045, 0.012, 0.008, 0, 0.065, 0.031);
    b.pop();
  });
  // a weathered above-ground tomb tucked behind the chapel
  b.box('matte', '#cfc6b4', 0.56, 0.4, 0.36, 12.1, gy + 0.2, -8.62);
  b.box('satin', '#b8ae9b', 0.62, 0.06, 0.42, 12.1, gy + 0.43, -8.62);
  b.box('roof', '#59606a', 0.6, 0.09, 0.4, 12.1, gy + 0.5, -8.62);
  b.box('iron', '#2a2a2a', 0.2, 0.14, 0.03, 12.1, gy + 0.22, -8.43);

  // ── low iron fence along the street edge (x = 11.0) with a gate gap at the gravel path ──
  fenceRun(b, world, 11.0, -9.0, 11.0, -7.86, { yBase: gy, h: 0.28, spacing: 0.14 });
  fenceRun(b, world, 11.0, -7.24, 11.0, -6.1, { yBase: gy, h: 0.28, spacing: 0.14 });
  gatePier(b, world, 11.0, -7.86, { yBase: gy, h: 0.33, s: 0.13, lamp: true, size: 0.04 });
  gatePier(b, world, 11.0, -7.24, { yBase: gy, h: 0.33, s: 0.13, lamp: true, size: 0.04 });
  // stone wall at the back edge with iron crest
  b.box('matte', '#bfb5a2', 2.5, 0.28, 0.1, 12.27, gy + 0.14, -9.02);
  for (let i = 0; i < 22; i++) b.box('iron', '#232421', 0.018, 0.14, 0.018, 11.08 + i * 0.113, gy + 0.35, -9.02);

  // gas lantern post by the gate
  addLampPost(b, world, 11.14, -6.38, { yBase: gy, h: 0.88, globes: 1, glowSize: 0.048 });

  // plantings
  const pl = world.plantings;
  pl.push({ type: 'cypress', x: 13.38, z: -8.7, s: 0.92 });
  pl.push({ type: 'cypress', x: 13.36, z: -6.35, s: 0.8 });
  pl.push({ type: 'magnolia', x: 12.72, z: -8.64, s: 0.64 });
  pl.push({ type: 'myrtle', x: 11.42, z: -8.9, s: 0.62 });
  pl.push({ type: 'myrtle', x: 11.55, z: -6.4, s: 0.55 });
  pl.push({ type: 'flowerBed', x: 12.85, z: -6.42, w: 0.62, d: 0.26, seed: 808 });
  pl.push({ type: 'flowerBed', x: 11.26, z: -7.02, w: 0.24, d: 0.4, seed: 909 });
  pl.push({ type: 'flowerBed', x: 11.26, z: -8.12, w: 0.24, d: 0.4, seed: 101 });
  for (const [bx, bz] of [[13.25, -8.05], [12.95, -6.6], [11.22, -8.95], [12.35, -9.0]]) pl.push({ type: 'bush', x: bx, z: bz, s: 0.3, color: '#3c6a4c' });

  world.chapel = { x: cx, z: cz, gateZ: -7.55 };
  addInteractiveProxy(world, { id: 'chapel', label: "St. Mary's Little Chapel", hint: 'Ring the little bell for a blessing', x: 12.05, y: 0.72, z: cz, radius: 0.55 });
}

// ═══════════════════════════════════════════════════════════════════════════
//  PRIVATE COURTYARDS between the Decatur & Chartres rows
// ═══════════════════════════════════════════════════════════════════════════
export function buildCourtyards(world) {
  const b = world.builder;
  const gy = 0.09;
  world.courtyards.forEach((c, ci) => {
    const { cx, cz, w, d } = c;
    const rng = new Rng(500 + ci * 17);
    // lawn
    addGroundQuad(world, 'grass', cx, cz, w - 0.04, d - 0.14, gy, 0, 1.9);
    // brick path: cross layout + ring around the fountain
    addGroundQuad(world, 'brick', cx, cz, 0.44, d - 0.1, gy + 0.004, 0, 1.3);
    addGroundQuad(world, 'brick', cx, cz, w - 0.1, 0.44, gy + 0.004, 0, 1.3);
    // fountain plaza
    const fx = cx - 0.82, fz = cz - 0.62;
    {
      const g = new THREE.CircleGeometry(0.52, 24);
      const uv = g.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 0.9, uv.getY(i) * 0.9);
      g.rotateX(-Math.PI / 2); g.translate(fx, gy + 0.009, fz);
      world.groundQuads.brick.push(g);
    }
    addGroundQuad(world, 'brick', fx + 0.42, fz, 0.86, 0.36, gy + 0.006, 0, 1.3);

    // ── tiered fountain ──
    b.push(fx, gy + 0.01, fz, 0);
    b.cyl('matte', '#c8bda8', 0.46, 0.5, 0.05, 0, 0.025, 0, 16);
    b.cyl('matte', '#d6ccb8', 0.42, 0.45, 0.12, 0, 0.08, 0, 16);
    b.cyl('satin', '#e9e0cd', 0.38, 0.38, 0.035, 0, 0.15, 0, 16);
    b.cyl('satin', '#3f7f97', 0.35, 0.35, 0.02, 0, 0.165, 0, 16);
    b.cyl('matte', '#cfc5b1', 0.07, 0.1, 0.26, 0, 0.28, 0, 10);
    b.cyl('matte', '#ddd3c0', 0.25, 0.1, 0.075, 0, 0.42, 0, 16);
    b.cyl('satin', '#4f93aa', 0.22, 0.22, 0.018, 0, 0.455, 0, 16);
    b.cyl('matte', '#d6ccb8', 0.035, 0.05, 0.16, 0, 0.53, 0, 8);
    b.ball('satin', '#8fc3d1', 0.055, 0, 0.63, 0, 1, 1.15, 1, 10, 8);
    // arcing water jets (thin light-blue arcs) — a few tilted beads
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      for (let j = 0; j < 4; j++) {
        const t = (j + 1) / 5;
        const rr = 0.06 + t * 0.24;
        const yy = 0.66 + Math.sin(t * Math.PI) * 0.13 - t * 0.22;
        b.ball('satin', '#bfe3ee', 0.017, Math.cos(a) * rr, yy, Math.sin(a) * rr, 1, 1.4, 1, 6, 4);
      }
    }
    b.pop();

    // ── string lights zig-zagging overhead between the buildings ──
    for (let s = 0; s < 2; s++) {
      const z0 = cz - 0.72 + s * 1.25, z1 = cz + 0.3 - s * 1.25;
      const xA = cx - w / 2 + 0.26, xB = cx + w / 2 - 0.26;
      const yA = 1.26 + s * 0.08, yB = 1.2;
      const n = 7;
      for (let i = 0; i <= n; i++) {
        const t = i / n;
        const px = xA + (xB - xA) * t, pz = z0 + (z1 - z0) * t;
        const py = yA + (yB - yA) * t - Math.sin(t * Math.PI) * 0.16;
        if (i === 0) b.ball('iron', '#22201f', 0.03, px, py, pz);
        lampGlow(b, world, px, py - 0.02, pz, { size: 0.024, color: i % 2 ? '#ffd692' : '#ffe0b0', halo: 0.6, mul: 2.1 });
        if (i < n) {
          const t2 = (i + 0.5) / n;
          const mx = xA + (xB - xA) * t2, mz = z0 + (z1 - z0) * t2;
          const my = yA + (yB - yA) * t2 - Math.sin(t2 * Math.PI) * 0.16 - 0.02;
          b.ball('iron', '#22201f', 0.012, mx, my, mz, 1, 1, 1, 5, 4);
        }
      }
    }

    // ── benches, table and lanterns ──
    addBench(b, world, cx + 0.62, cz + 0.82, Math.PI * 0.82, { yBase: gy + 0.006, color: '#35574a', len: 0.6 });
    addBench(b, world, cx - 0.6, cz + 0.98, Math.PI, { yBase: gy + 0.006, color: '#6a4634', len: 0.56 });

    // lemonade table
    const tx = cx + 0.66, tz = cz - 0.2;
    roundTable(b, world, tx, tz, gy + 0.004, { top: '#f1e8d4', rim: '#2f5d53', r: 0.16, h: 0.27 });
    b.cyl('satin', '#9fd0dc', 0.045, 0.035, 0.12, tx + 0.04, gy + 0.33, tz - 0.02, 10);
    bistroChair(b, world, tx - 0.26, tz + 0.06, Math.PI / 2 - 0.2, gy + 0.004, '#7b3fa0');
    b.cyl('satin', '#d8c7a6', 0.1, 0.12, 0.03, cx + 0.66, gy + 0.015, tz - 0.34, 12); // straw hat on the ground? parasol base
    b.cylB('satin', '#e8dcc2', 0.018, 0.022, 0.8, cx + 0.66, gy + 0.03, tz - 0.34, 8);
    b.cone('satin', '#8a5a9e', 0.5, 0.22, cx + 0.66, gy + 0.93, tz - 0.34, 10);
    b.cone('satin', '#f3e6c8', 0.5, 0.225, cx + 0.66, gy + 0.925, tz - 0.34, 10, 0, Math.PI, 0);

    // plantings
    const pl = world.plantings;
    pl.push({ type: 'banana', x: cx + w / 2 - 0.45, z: cz - 0.95, s: 0.9 });
    pl.push({ type: 'palm', x: cx - w / 2 + 0.5, z: cz + 0.9, s: 0.68 });
    pl.push({ type: 'myrtle', x: cx + 0.15, z: cz - 0.95, s: 0.7 });
    pl.push({ type: 'flowerBed', x: cx - 0.9, z: cz + 0.62, w: 0.8, d: 0.26, seed: 1200 + ci * 7 });
    pl.push({ type: 'flowerBed', x: cx + 1.1, z: cz + 0.5, w: 0.44, d: 0.3, seed: 1300 + ci * 7 });
    for (const [bx, bz] of [[cx - 1.3, cz - 0.98], [cx - 0.42, cz + 0.3], [cx + 1.32, cz + 1.0], [cx - 1.45, cz + 0.02]]) {
      pl.push({ type: 'bush', x: bx, z: bz, s: rng.range(0.3, 0.4), color: rng.pick(['#3f6f45', '#4a7a4a', '#355f44']) });
    }
    // tiny garden lantern by the back door
    lampGlow(b, world, cx - 0.18, gy + 0.78, cz - 1.18, { size: 0.034, color: '#ffd696', halo: 0.7 });
    b.box('iron', '#26221f', 0.022, 0.02, 0.1, cx - 0.18, gy + 0.83, cz - 1.12);
    b.box('iron', '#26221f', 0.03, 0.1, 0.03, cx - 0.18, gy + 0.9, cz - 1.24);
  });
}

// ═══════════════════════════════════════════════════════════════════════════
//  BAYOU BOARDWALK & PIER (left-back pond, water at y ≈ -0.36)
// ═══════════════════════════════════════════════════════════════════════════
export function buildBayou(world) {
  const b = world.builder;
  const wy = LAND.waterY + 0.06;
  const wood = '#7b5a3c', woodD = '#5f452e', woodL = '#93704c';

  // boardwalk running along the back of the pond (z ≈ -9.55), from x=-13.45..-11.05 on the strip between pond & esplanade
  // plus a pier jutting into the pond from the right edge (x ≈ -11.2 → -12.2 at z ≈ -6.5)
  const deckY = 0.1;
  // back walkway across the top of the pond
  for (let x = -13.42; x < -11.0; x += 0.12) {
    b.box('matte', (Math.round((x + 13.42) / 0.12) % 3 === 0) ? woodD : wood, 0.105, 0.035, 0.36, x + 0.05, deckY, -8.98);
  }
  // pier reaching over the water toward the pond centre from the east bank
  for (let z = -6.85; z < -6.1; z += 0.12) {
    b.box('matte', (Math.round((z + 6.85) / 0.12) % 3 === 0) ? woodD : woodL, 0.62, 0.035, 0.105, -11.36, deckY, z + 0.05);
  }
  // pier posts
  for (const px of [-11.62, -11.1]) for (const pz of [-6.3, -6.72]) {
    b.cylB('matte', woodD, 0.032, 0.038, 0.5, px, -0.4, pz, 8);
    b.cyl('satin', '#2a2622', 0.042, 0.042, 0.03, px, 0.14, pz, 8);
  }
  // rail along the pier (river side)
  b.box('matte', woodL, 0.04, 0.04, 0.62, -11.65, 0.24, -6.5);
  for (const pz of [-6.2, -6.5, -6.8]) b.box('matte', woodD, 0.04, 0.2, 0.04, -11.65, 0.14, pz);
  // boardwalk rails at the back
  for (const pz of [-9.17, -8.79]) b.box('matte', woodL, 2.46, 0.04, 0.04, -12.24, 0.25, pz);
  for (const px of [-13.4, -12.24, -11.08]) for (const pz of [-9.17, -8.79]) b.box('matte', woodD, 0.045, 0.26, 0.045, px, 0.12, pz);

  // viewing bench on the pier root + lantern
  addLampPost(b, world, -11.12, -6.02, { yBase: 0.1, h: 0.86, globes: 1, glowSize: 0.046, light: 1.3, dist: 3.4 });
  addBench(b, world, -11.08, -7.25, Math.PI / 2, { yBase: 0.09, color: '#6a4634', len: 0.54 });

  // a mossy cypress right on the bank near the boardwalk
  world.plantings.push({ type: 'cypress', x: -13.25, z: -9.02, s: 0.86, knees: true });
  world.plantings.push({ type: 'cypress', x: -11.05, z: -9.0, s: 0.72, knees: true });

  world.bayou = { cx: -12.22, cz: -7.42, y: wy, rx: 0.62, rz: 1.3 };
  addInteractiveProxy(world, { id: 'gator', label: 'Nibbles the Bayou Gator', hint: 'He only bites tourists (gently)', x: -12.1, y: wy + 0.12, z: -7.3, radius: 0.5 });
}

// ═══════════════════════════════════════════════════════════════════════════
//  PROMENADE: lamps, benches, bollards & the steamboat landing
// ═══════════════════════════════════════════════════════════════════════════
export function buildPromenade(world) {
  const b = world.builder;
  const base = 0.03;
  const benches = [];

  // benches facing the river
  for (const x of [-12.15, -4.05, -1.75, 1.75, 8.45, 11.25, 12.45]) {
    const z = zEdge(x) - 0.8;
    addBench(b, world, x, z, 0.03 * Math.sin(x * 1.7), { yBase: base, color: x % 2 < 1 ? '#2f4a3c' : '#5a3a2c', len: 0.68 });
    benches.push({ x, z, ry: 0.03 * Math.sin(x * 1.7), y: base });
  }
  // lamp posts tracing the curve of the river
  const lampX = [-12.9, -10.4, -8.1, -5.1, -3.05, -0.9, 2.6, 3.9, 8.5, 10.7, 12.6];
  for (const x of lampX) {
    const z = zEdge(x) - 0.42;
    const withLight = (x === -0.9 || x === 8.5 || x === -10.4) ? 1.7 : 0;
    addLampPost(b, world, x, z, { yBase: base, h: 0.98, globes: 3, glowSize: 0.055, light: withLight, dist: 4.6 });
  }

  // ── steamboat landing: small wooden dock jutting out at x ≈ 0 + bollards & rail ──
  const z0 = zEdge(0) - 0.1; // 7.1
  const wood = '#7a5a3e', woodD = '#5d4530', woodL = '#8f6c4a';
  for (let z = z0; z < z0 + 1.5; z += 0.11) {
    b.box('matte', Math.round((z - z0) / 0.11) % 3 === 0 ? woodD : wood, 1.5, 0.035, 0.1, 0, base + 0.005, z + 0.05);
  }
  for (const px of [-0.66, 0.66]) for (const pz of [z0 + 0.25, z0 + 0.85, z0 + 1.42]) {
    b.cylB('matte', woodD, 0.04, 0.046, 0.9, px, -0.5, pz, 8);
    b.cyl('satin', '#26231f', 0.05, 0.05, 0.035, px, base + 0.13, pz, 8);
  }
  for (const px of [-0.66, 0.66]) {
    b.box('matte', woodL, 0.04, 0.04, 1.24, px, base + 0.2, z0 + 0.84);
    for (const pz of [z0 + 0.25, z0 + 0.85, z0 + 1.42]) b.box('matte', woodD, 0.045, 0.16, 0.045, px, base + 0.125, pz);
  }
  // steps down to the promenade at the dock root
  b.box('matte', '#c9bea9', 1.36, 0.035, 0.18, 0, base + 0.02, z0 - 0.1);
  // tiny ticket kiosk by the dock
  b.box('matte', '#f1e7d2', 0.4, 0.44, 0.3, 1.15, base + 0.22, z0 - 0.14);
  b.push(1.15, base + 0.47, z0 - 0.14);
  b.box('roof', '#4d5560', 0.5, 0.05, 0.4, 0, 0, 0);
  b.cone('roof', '#4d5560', 0.33, 0.18, 0, 0.11, 0, 4, Math.PI / 4);
  b.pop();
  addBoardSign(world, b, { x: 0, y: 0.1, z: z0 + 0.03, text: 'STEAMBOAT LANDING', w: 0.96, h: 0.15, bg: '#2a3a4c', fg: '#f2dfb4', border: '#d9bb80', font: '700 52px Georgia, serif' });
  // two posts holding the landing sign
  for (const sx of [-0.46, 0.46]) b.box('iron', '#222e28', 0.03, 0.42, 0.03, sx, base + 0.24, z0 + 0.0);
  // dock lanterns
  for (const px of [-0.68, 0.68]) {
    b.cylB('iron', '#1e2421', 0.022, 0.03, 0.56, px, base + 0.04, z0 + 1.4, 8);
    lampGlow(b, world, px, base + 0.66, z0 + 1.4, { size: 0.042, color: '#ffd692', halo: 0.85 });
  }

  // ── river-edge bollards with a low chain, leaving gaps at the dock ──
  const railH = 0.17, postH = 0.26;
  let prev = null;
  for (let x = -13.1; x <= 13.1; x += 1.18) {
    if (Math.abs(x) < 0.85) { prev = null; continue; }
    const z = zEdge(x) - 0.13;
    b.cylB('iron', '#262b28', 0.028, 0.038, postH, x, base, z, 8);
    b.ball('iron', '#2f3531', 0.042, x, base + postH + 0.015, z, 1, 0.8, 1, 8, 6);
    if (prev) {
      const dx = x - prev.x, dz = z - prev.z;
      const len = Math.hypot(dx, dz);
      if (len < 1.5) {
        b.push((x + prev.x) / 2, base + railH, (z + prev.z) / 2, Math.atan2(-dz, dx));
        b.box('iron', '#2b302d', len, 0.018, 0.018, 0, 0, 0);
        b.box('iron', '#2b302d', len, 0.014, 0.014, 0, 0.07, 0);
        b.pop();
      }
    }
    prev = { x, z };
  }
  // scattered mooring bollards on the quay edge (short chunky ones)
  for (const x of [-11.2, -6.9, 3.6, 9.4, 12.2]) {
    const z = zEdge(x) - 0.32;
    b.cyl('iron', '#232825', 0.055, 0.07, 0.11, x, base + 0.055, z, 10);
    b.cyl('iron', '#2c322e', 0.08, 0.08, 0.028, x, base + 0.12, z, 10);
  }

  world.promenade = { benches, lampX };
}

/** Build every venue/furniture piece that is not part of the quarter itself. */
export function buildVenues(world, buildChapel) {
  buildCafeDuMonde(world);
  buildFrenchMarket(world);
  buildGazeboPark(world);
  buildChapelGarden(world, buildChapel);
  buildCourtyards(world);
  buildBayou(world);
  buildPromenade(world);
}
