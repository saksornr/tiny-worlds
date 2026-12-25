// Terrain: a sculpted height function (karst peaks, river, lake, paddies),
// the glazed penjing tray that holds it, and the rosewood desk beneath.
import * as THREE from 'three';
import { clamp, lerp, smoothstep, fbm, noise2, polyDist, rng, GeoBag, mat } from './util.js';
import {
  TRAY, PEAKS, RIVER, riverHalfWidth, TOWN_T, POOL, LAKE, ISLAND, POND, GARDEN, HERO, PLAZA,
  PAGODA, TERRACES, GO_SPOT, WATERFALL,
} from './layout.js';
import { MAT } from './materials.js';

export const TABLE_Y = -3.2;

function rectDist(x, z, cx, cz, hx, hz) {
  const dx = Math.max(Math.abs(x - cx) - hx, 0), dz = Math.max(Math.abs(z - cz) - hz, 0);
  return Math.hypot(dx, dz);
}
function flatten(h, level, d, fall) { return lerp(h, level, 1 - smoothstep(0, fall, d)); }

// Extra info computed alongside the height (wet paddies, terrace mask).
const info = { wet: 0, terrace: 0, river: 99, quay: 0, riser: 0 };
export const terraceLevels = [];

export function heightRaw(x, z) {
  info.wet = 0; info.terrace = 0; info.quay = 0; info.riser = 0;
  let h = 0.9 + 0.22 * fbm(x * 0.09 + 10, z * 0.09) + 0.12 * fbm(x * 0.33, z * 0.33, 2);
  // Rolling ridge behind everything.
  h += 1.5 * smoothstep(-9, -21, z) * (0.6 + 0.4 * fbm(x * 0.12 + 3, 1.7, 2));
  // Karst towers.
  let m = 0;
  for (let i = 0; i < PEAKS.length; i++) {
    const [px, pz, r, H] = PEAKS[i];
    let d = Math.hypot(x - px, z - pz);
    if (d > r * 2.2) continue;
    d *= 1 + 0.17 * noise2(x * 0.28 + i * 3.1, z * 0.28 - i);
    m += H * Math.exp(-Math.pow(d / (r * 0.8), 3.0));
  }
  h += m * (1 + 0.07 * fbm(x * 0.75, z * 0.75, 3)) + (m > 1 ? 0.25 * Math.abs(noise2(x * 0.5, z * 0.5)) * Math.min(1, m / 4) : 0);

  // Pagoda hill with a flat crown.
  {
    const d = Math.hypot(x - PAGODA.x, z - PAGODA.z);
    const s = smoothstep(PAGODA.hillR, 2.2, d);
    h = lerp(h, PAGODA.top, s);
  }
  // Rice terraces: a smooth hill here; the stepped paddies are real geometry on top.
  {
    const d = Math.hypot(x - TERRACES.x, z - TERRACES.z);
    if (d < TERRACES.r) {
      const hill = TERRACES.h * smoothstep(TERRACES.r, 1.2, d);
      h = Math.max(h, 0.95 + hill - 0.35);
      info.terrace = 1;
    }
  }
  // Flat building pads.
  h = flatten(h, 0.95, rectDist(x, z, PLAZA.x, PLAZA.z, PLAZA.hx, PLAZA.hz), 2.0);
  h = flatten(h, 0.95, rectDist(x, z, HERO.x, HERO.z, HERO.hx + 0.6, HERO.hz + 0.6), 2.0);
  h = flatten(h, 0.92, rectDist(x, z, (GARDEN.x0 + GARDEN.x1) / 2, (GARDEN.z0 + GARDEN.z1) / 2, (GARDEN.x1 - GARDEN.x0) / 2 + 0.4, (GARDEN.z1 - GARDEN.z0) / 2 + 0.4), 1.8);
  h = flatten(h, 0.95, Math.hypot(x - GO_SPOT.x, z - GO_SPOT.z) - 1.5, 1.5);

  // River.
  const rd = polyDist(x, z, RIVER);
  info.river = rd.d;
  const hw = riverHalfWidth(rd.t);
  const town = smoothstep(TOWN_T[0] - 0.03, TOWN_T[0] + 0.02, rd.t) * (1 - smoothstep(TOWN_T[1] - 0.02, TOWN_T[1] + 0.03, rd.t));
  if (town > 0) h = lerp(h, 0.82, town * (1 - smoothstep(5.5, 7.5, rd.d)));
  if (rd.d < hw * 5) {
    const bed = -0.6;
    const soft = lerp(bed, 0.8, smoothstep(hw * 0.45, hw * 1.3, rd.d)) + Math.max(0, rd.d - hw * 1.3) * 2.0;
    const quay = lerp(bed, 0.82, smoothstep(hw * 0.88, hw * 0.97, rd.d)) + Math.max(0, rd.d - hw * 0.97) * 3.0;
    const bedH = lerp(soft, quay, town);
    if (town > 0.5 && rd.d < hw * 1.1) info.quay = 1;
    h = Math.min(h, bedH);
  }
  // Waterfall pool, with a groove cut into the cliff above it.
  {
    const d = Math.hypot(x - POOL.x, z - POOL.z) * (1 + 0.08 * noise2(x * 0.7, z * 0.7));
    const bedH = lerp(-0.95, 0.8, smoothstep(POOL.r * 0.4, POOL.r * 1.15, d)) + Math.max(0, d - POOL.r * 1.15) * 5;
    h = Math.min(h, bedH);
    const gx = Math.abs(x - WATERFALL.top[0]);
    if (z < POOL.z - POOL.r * 0.6 && z > -20.5 && gx < 1.4) h -= 0.55 * (1 - smoothstep(0.25, 1.3, gx)) * smoothstep(-20.5, -18.5, z);
  }
  // Lake.
  {
    const ang = Math.atan2(z - LAKE.z, x - LAKE.x);
    const q = Math.hypot((x - LAKE.x) / LAKE.rx, (z - LAKE.z) / LAKE.rz) * (1 + 0.06 * noise2(Math.cos(ang) * 1.5 + 5, Math.sin(ang) * 1.5));
    const bedH = lerp(-1.05, 0.8, smoothstep(0.6, 1.12, q)) + Math.max(0, q - 1.12) * 9;
    h = Math.min(h, bedH);
  }
  // Island in the lake.
  {
    const d = Math.hypot(x - ISLAND.x, z - ISLAND.z);
    if (d < ISLAND.r * 1.6) h = Math.max(h, lerp(0.85, -1.0, smoothstep(ISLAND.r * 0.78, ISLAND.r * 1.4, d)));
  }
  // Koi pond in the walled garden.
  {
    const ang = Math.atan2(z - POND.z, x - POND.x);
    const d = Math.hypot(x - POND.x, z - POND.z) / (POND.r * (1 + 0.1 * Math.sin(ang * 3 + 1) + 0.05 * Math.sin(ang * 5)));
    const bedH = lerp(-0.62, 0.9, smoothstep(0.55, 1.08, d)) + Math.max(0, d - 1.08) * 6;
    h = Math.min(h, bedH);
  }
  // Settle the edge into the tray.
  const e = Math.hypot(x / TRAY.rx, z / TRAY.rz);
  h = lerp(h, 0.9, smoothstep(0.9, 0.995, e));
  return h;
}
export function terrainInfo() { return info; }

// ---------- cached height lookup ----------
const RES = 0.2;
const GX = Math.ceil((TRAY.rx * 2) / RES) + 1, GZ = Math.ceil((TRAY.rz * 2) / RES) + 1;
let grid = null;
export function buildHeightGrid() {
  grid = new Float32Array(GX * GZ);
  for (let j = 0; j < GZ; j++) for (let i = 0; i < GX; i++) {
    const x = -TRAY.rx + i * RES, z = -TRAY.rz + j * RES;
    grid[j * GX + i] = heightRaw(x, z);
  }
}
export function getH(x, z) {
  const fx = clamp((x + TRAY.rx) / RES, 0, GX - 1.001), fz = clamp((z + TRAY.rz) / RES, 0, GZ - 1.001);
  const i = Math.floor(fx), j = Math.floor(fz), tx = fx - i, tz = fz - j;
  const a = grid[j * GX + i], b = grid[j * GX + i + 1], c = grid[(j + 1) * GX + i], d = grid[(j + 1) * GX + i + 1];
  return lerp(lerp(a, b, tx), lerp(c, d, tx), tz);
}
export function inTray(x, z, margin = 0) {
  return (x / (TRAY.rx - margin)) ** 2 + (z / (TRAY.rz - margin)) ** 2 < 1;
}

// Raised walkable surfaces (bridges, terraces, docks) register here.
const decks = [];
export function addDeck(fn) { decks.push(fn); }
export function groundY(x, z) {
  let y = getH(x, z);
  for (const f of decks) { const d = f(x, z); if (d !== null && d > y) y = d; }
  return y;
}

// ---------- terrain mesh ----------
export function buildTerrainMesh(N = 220) {
  const verts = (N + 1) * (N + 1);
  const pos = new Float32Array(verts * 3), col = new Float32Array(verts * 3), wet = new Float32Array(verts);
  const hs = new Float32Array(verts);
  for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) {
    const u = (i / N) * 2 - 1, v = (j / N) * 2 - 1;
    // Square → disc (Fong's squircle mapping), then scale to the tray ellipse.
    const dx = u * Math.sqrt(1 - (v * v) / 2), dz = v * Math.sqrt(1 - (u * u) / 2);
    const x = dx * TRAY.rx, z = dz * TRAY.rz;
    const k = j * (N + 1) + i;
    const h = heightRaw(x, z);
    hs[k] = h; wet[k] = info.wet;
    pos[k * 3] = x; pos[k * 3 + 1] = h; pos[k * 3 + 2] = z;
    col[k * 3] = info.terrace + info.riser * 2; col[k * 3 + 1] = info.quay; // temp flags
  }
  const idx = [];
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const a = j * (N + 1) + i, b = a + 1, c = a + N + 1, d = c + 1;
    if ((i + j) % 2) idx.push(a, c, b, b, c, d); else idx.push(a, c, d, a, d, b);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  const nrm = g.attributes.normal.array;
  const C = (r, gg, b) => [r, gg, b];
  const grass1 = C(0.3, 0.44, 0.18), grass2 = C(0.45, 0.53, 0.24), moss = C(0.15, 0.27, 0.13);
  const rock = C(0.46, 0.47, 0.43), sand = C(0.56, 0.5, 0.37), bed = C(0.26, 0.3, 0.24), paddy = C(0.24, 0.34, 0.3);
  const gravel = C(0.62, 0.58, 0.5);
  const tmp = [0, 0, 0];
  const mix = (a, b, t) => { tmp[0] = lerp(a[0], b[0], t); tmp[1] = lerp(a[1], b[1], t); tmp[2] = lerp(a[2], b[2], t); return tmp; };
  for (let k = 0; k < verts; k++) {
    const x = pos[k * 3], h = pos[k * 3 + 1], z = pos[k * 3 + 2];
    const terrace = col[k * 3] % 2, riser = col[k * 3] >= 2 ? 1 : 0, quay = col[k * 3 + 1];
    const slope = 1 - nrm[k * 3 + 1];
    const n1 = fbm(x * 0.15, z * 0.15, 3) * 0.5 + 0.5;
    let c = mix(grass1, grass2, clamp(n1 * 1.3 - 0.15, 0, 1)).slice();
    // Higher ground turns to dark forest moss.
    c = mix(c, moss, smoothstep(1.8, 4.0, h) * 0.9).slice();
    // Steep limestone cliffs with vertical streaks; ledges stay green.
    const rk = smoothstep(0.38, 0.62, slope) * smoothstep(1.4, 2.6, h);
    if (rk > 0) {
      const streak = 0.72 + 0.28 * noise2(x * 0.9 + z * 0.3, h * 2.2);
      const greenish = 0.5 + 0.5 * noise2(x * 0.35 + 7, h * 0.5 + z * 0.35);
      const rc = [rock[0] * streak * (1 - 0.18 * greenish), rock[1] * streak, rock[2] * streak * (1 - 0.12 * greenish)];
      c = mix(c, rc, rk).slice();
    }
    if (terrace > 0.5 && wet[k] > 0.5) c = paddy.slice();
    if (riser) c = C(0.33, 0.4, 0.2);
    if (Math.hypot(x - PAGODA.x, z - PAGODA.z) < 2.4) c = mix(c, gravel, 0.8).slice();
    // Shores and beds.
    if (h < 0.35) c = mix(c, quay ? C(0.5, 0.49, 0.45) : sand, smoothstep(0.35, 0.05, h)).slice();
    if (h < 0) c = mix(sand, bed, smoothstep(0, -0.9, h)).slice();
    col[k * 3] = c[0]; col[k * 3 + 1] = c[1]; col[k * 3 + 2] = c[2];
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setAttribute('sway', new THREE.BufferAttribute(wet, 1));
  g.setAttribute('glow', new THREE.BufferAttribute(new Float32Array(verts), 1));
  const mesh = new THREE.Mesh(g, MAT.terrain);
  mesh.receiveShadow = true; mesh.castShadow = true;
  mesh.name = 'terrain';
  return mesh;
}

// ---------- water data texture: height + flow ----------
export function buildWaterData(W = 256, H = 192) {
  const data = new Uint8Array(W * H * 4);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const x = -TRAY.rx + (i + 0.5) / W * TRAY.rx * 2, z = -TRAY.rz + (j + 0.5) / H * TRAY.rz * 2;
    const h = getH(x, z);
    let fx = 0, fz = 0;
    const rd = polyDist(x, z, RIVER);
    const hw = riverHalfWidth(rd.t);
    if (rd.d < hw * 1.3) {
      const s = 0.85 * (1 - 0.6 * (rd.d / hw) ** 2);
      fx += rd.tx * s; fz += rd.tz * s;
    }
    const lq = Math.hypot((x - LAKE.x) / LAKE.rx, (z - LAKE.z) / LAKE.rz);
    if (lq < 1.15) {
      const ax = (x - LAKE.x), az = (z - LAKE.z), l = Math.hypot(ax, az) + 1e-3;
      fx += (-az / l) * 0.18; fz += (ax / l) * 0.18;
    }
    const pd = Math.hypot(x - POOL.x, z - POOL.z);
    if (pd < POOL.r * 1.2) { fx += ((x - POOL.x) / (pd + 0.01)) * 0.4; fz += ((z - POOL.z) / (pd + 0.01)) * 0.4; }
    data[(j * W + i) * 4] = clamp(Math.round(((h + 1.5) / 3) * 255), 0, 255);
    data[(j * W + i) * 4 + 1] = clamp(Math.round((fx * 0.5 + 0.5) * 255), 0, 255);
    data[(j * W + i) * 4 + 2] = clamp(Math.round((fz * 0.5 + 0.5) * 255), 0, 255);
    data[(j * W + i) * 4 + 3] = 255;
  }
  const t = new THREE.DataTexture(data, W, H, THREE.RGBAFormat);
  t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  return t;
}

// ---------- tray & desk ----------
export function buildTray() {
  const group = new THREE.Group();
  // Profile: (outward offset, height) around the ellipse.
  const prof = [
    [0, 0.2, 0.42, 0.56, 0.5], [0, 1.55, 0.46, 0.6, 0.54], [0.1, 1.78, 0.6, 0.72, 0.65], [0.55, 1.9, 0.66, 0.78, 0.7],
    [1.0, 1.8, 0.6, 0.72, 0.65], [1.14, 1.55, 0.47, 0.62, 0.55], [1.1, 1.1, 0.43, 0.58, 0.51], [1.28, 0.82, 0.32, 0.46, 0.42],
    [1.28, 0.45, 0.32, 0.46, 0.42], [1.1, 0.2, 0.42, 0.57, 0.5], [0.98, -2.0, 0.36, 0.5, 0.44], [0.86, -2.45, 0.3, 0.42, 0.37],
    [0.6, -2.6, 0.25, 0.35, 0.31],
  ];
  const S = 256, P = prof.length;
  const pos = [], col = [], idx = [];
  for (let s = 0; s <= S; s++) {
    const th = (s / S) * Math.PI * 2;
    const ex = Math.cos(th) * TRAY.rx, ez = Math.sin(th) * TRAY.rz;
    let nx = Math.cos(th) / TRAY.rx, nz = Math.sin(th) / TRAY.rz; const nl = Math.hypot(nx, nz); nx /= nl; nz /= nl;
    for (let p = 0; p < P; p++) {
      const [d, y, r, g, b] = prof[p];
      // A faint cloud-scroll relief on the decorative band.
      const band = p >= 7 && p <= 8 ? 0.06 * Math.sin(th * 48) : 0;
      pos.push(ex + nx * (d + band), y, ez + nz * (d + band));
      const crackle = 0.96 + 0.04 * noise2(th * 30, y * 3);
      col.push(r * crackle, g * crackle, b * crackle);
    }
  }
  for (let s = 0; s < S; s++) for (let p = 0; p < P - 1; p++) {
    const a = s * P + p, b = a + 1, c = a + P, d = c + 1;
    idx.push(a, c, b, b, c, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx); g.computeVertexNormals();
  const n = pos.length / 3;
  g.setAttribute('sway', new THREE.BufferAttribute(new Float32Array(n), 1));
  g.setAttribute('glow', new THREE.BufferAttribute(new Float32Array(n), 1));
  const tray = new THREE.Mesh(g, MAT.glossy);
  tray.castShadow = true; tray.receiveShadow = true;
  group.add(tray);
  // Six carved feet.
  const feet = new GeoBag();
  const footG = new THREE.SphereGeometry(1, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2);
  for (let i = 0; i < 6; i++) {
    const th = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const fx = Math.cos(th) * (TRAY.rx - 1.5), fz = Math.sin(th) * (TRAY.rz - 1.5);
    feet.add(footG, 0x4b695c, { matrix: mat(fx, TABLE_Y, fz, 0, -th, 0, 1.6, 0.7, 1.1) });
  }
  const fm = new THREE.Mesh(feet.build(), MAT.glossy);
  fm.castShadow = true;
  group.add(fm);
  return group;
}

export function buildDesk() {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.42, metalness: 0 });
  m.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;')
      .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvW = (modelMatrix * vec4(transformed,1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vW;
      float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
      float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
        return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
      float fb(vec2 p){ float s=0.0,a=0.5; for(int i=0;i<4;i++){ s+=a*vn(p); p*=2.03; a*=0.5;} return s; }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      {
        vec2 p = vW.xz;
        float warp = fb(vec2(p.x*0.02, p.y*0.25)) * 6.0;
        float ring = sin((p.y*0.55 + warp) * 3.14159);
        float fine = fb(vec2(p.x*0.6, p.y*7.0));
        float g = smoothstep(-0.2, 1.0, ring) * 0.55 + fine * 0.45;
        vec3 dark = vec3(0.085, 0.032, 0.018), light = vec3(0.21, 0.085, 0.045);
        diffuseColor.rgb = mix(dark, light, g);
      }`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        roughnessFactor = 0.32 + 0.2 * fb(vW.xz * vec2(0.4, 4.0));`);
  };
  const g = new THREE.CircleGeometry(420, 64);
  g.rotateX(-Math.PI / 2);
  const desk = new THREE.Mesh(g, m);
  desk.position.y = TABLE_Y;
  desk.receiveShadow = true;
  desk.name = 'desk';
  return desk;
}

// ---------- placement helpers ----------
export function slopeAt(x, z) {
  const e = 0.3;
  const hx = getH(x + e, z) - getH(x - e, z), hz = getH(x, z + e) - getH(x, z - e);
  return Math.hypot(hx, hz) / (2 * e);
}
export function scatter(count, seed, test, tries = 40) {
  const r = rng(seed); const out = [];
  for (let i = 0; i < count * tries && out.length < count; i++) {
    const x = r.range(-TRAY.rx, TRAY.rx), z = r.range(-TRAY.rz, TRAY.rz);
    if (!inTray(x, z, 1.2)) continue;
    const p = test(x, z, r);
    if (p) out.push(p === true ? { x, z } : p);
  }
  return out;
}

// ---------- stepped rice paddies ----------
function terraceWob(k, th) { return 1 + 0.085 * noise2(Math.cos(th) * 1.3 + k * 0.71, Math.sin(th) * 1.3 + k * 0.37) + 0.03 * Math.sin(th * 5 + k); }
export function buildTerraces() {
  const T = TERRACES;
  const radiusFor = (v) => { let a = 1.2, b = T.r; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (smoothstep(T.r, 1.2, m) * T.h > v) a = m; else b = m; } return (a + b) / 2; };
  const bag = new GeoBag();
  const levels = [];
  for (let k = 1; k * T.step < T.h - 0.15; k++) {
    const R = radiusFor(k * T.step);
    if (R < 0.9) break;
    levels.push({ k, R, top: 0.95 + k * T.step });
  }
  const N = 72;
  const ring = (k, R, scale) => { const pts = []; for (let i = 0; i < N; i++) { const th = (i / N) * Math.PI * 2; const r = R * terraceWob(k, th) * scale; pts.push(new THREE.Vector2(Math.cos(th) * r, -Math.sin(th) * r)); } return pts; };
  for (const L of levels) {
    const depth = T.step + 0.45;
    const shape = new THREE.Shape(ring(L.k, L.R, 1));
    const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 1 });
    g.rotateX(-Math.PI / 2); g.translate(T.x, L.top - depth, T.z);
    bag.add(g, 0xffffff);
    // Low earth bund around each paddy.
    const bund = new THREE.Shape(ring(L.k, L.R, 1.0));
    bund.holes.push(new THREE.Path(ring(L.k, L.R, 0.955).reverse()));
    const bg = new THREE.ExtrudeGeometry(bund, { depth: 0.07, bevelEnabled: false, curveSegments: 1 });
    bg.rotateX(-Math.PI / 2); bg.translate(T.x, L.top, T.z);
    bag.add(bg, 0x5a6a34);
  }
  const g = bag.build();
  // Flat tops become mirror-wet paddies; walls become grassy earth.
  const n = g.attributes.normal.array, c = g.attributes.color.array, sw = g.attributes.sway.array, p = g.attributes.position.array;
  for (let i = 0; i < sw.length; i++) {
    const isBund = c[i * 3] < 0.5;
    if (isBund) { c[i * 3] = 0.36; c[i * 3 + 1] = 0.42; c[i * 3 + 2] = 0.2; continue; }
    if (n[i * 3 + 1] > 0.9) { c[i * 3] = 0.22; c[i * 3 + 1] = 0.33; c[i * 3 + 2] = 0.3; sw[i] = 1; }
    else { const k = 0.85 + 0.15 * noise2(p[i * 3] * 2, p[i * 3 + 1] * 5); c[i * 3] = 0.36 * k; c[i * 3 + 1] = 0.42 * k; c[i * 3 + 2] = 0.2 * k; }
  }
  const mesh = new THREE.Mesh(g, MAT.terrain);
  mesh.castShadow = true; mesh.receiveShadow = true;
  terraceLevels.length = 0; terraceLevels.push(...levels);
  const levelAt = (x, z) => {
    const d = Math.hypot(x - T.x, z - T.z); if (d > T.r) return null;
    const th = Math.atan2(z - T.z, x - T.x);
    let best = null;
    for (const L of levels) if (d < L.R * terraceWob(L.k, th)) best = L; else break;
    return best;
  };
  addDeck((x, z) => { const L = levelAt(x, z); return L ? L.top : null; });
  // Rice seedlings in rows on every paddy.
  const rice = [];
  const r = rng(8);
  for (let x = T.x - T.r; x < T.x + T.r; x += 0.3) for (let z = T.z - T.r; z < T.z + T.r; z += 0.3) {
    const jx = x + r.range(-0.04, 0.04), jz = z + r.range(-0.04, 0.04);
    const L = levelAt(jx, jz); if (!L) continue;
    const d = Math.hypot(jx - T.x, jz - T.z), th = Math.atan2(jz - T.z, jx - T.x);
    if (d > L.R * terraceWob(L.k, th) * 0.93) continue;
    const next = levels[levels.indexOf(L) + 1];
    if (next && d < next.R * terraceWob(next.k, th) * 1.04) continue;
    if (r() < 0.1) continue;
    rice.push({ x: jx, y: L.top - 0.01, z: jz });
  }
  return { mesh, rice, levelAt };
}
