// Trees, tea bushes, lotus, reeds. Crowns are fluffy balls of leaf cards with rounded normals, swayed in the vertex shader.
import * as THREE from 'three';
import { Builder, K, patch, U } from './deps.js';
import { height, blocked, ellipse, inRiver, shoreE, shoreW, CITY, EAST, ISLET, teaZone, TEMPLE, WALL_X } from './layout.js';
import { mulberry, TAU, lerp, noise2, smooth } from '../core/util.js';

const vertPars = `attribute vec4 aCol; attribute vec2 aUv; attribute vec2 aKR; attribute vec3 iTint; varying vec3 vC; varying vec2 vU; varying float vLf; varying float vR;`;
const vert = `vC=pow(aCol.rgb,vec3(2.2)); vLf=aKR.x; vU=aUv; vR=aKR.y; vC*=mix(vec3(1.),iTint,vLf);
  { vec3 ip=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz; float hh=max(position.y,0.); float a=uTime*(1.2+vR*.7)+ip.x*.35+ip.z*.27;
    float k=uWind*hh*.012*(1.+vLf); transformed.x+=(sin(a)+.45*sin(a*2.3+vR*6.))*k; transformed.z+=(cos(a*.83)+.4*sin(a*1.9+vR*9.))*k*.8;
    transformed+=vLf*uWind*.018*vec3(sin(uTime*4.+vR*40.),cos(uTime*3.3+vR*50.),sin(uTime*3.7+vR*30.)); }`;
const color = `diffuseColor.rgb=vC*(.86+.28*vn(vWp.xz*1.4+vWp.y)); gRough=.86;
  if(vLf>.5){vec2 q=vU-.5; float far=smoothstep(.05,.14,fwidth(vU.x)); if(dot(q,q)>mix(.25,.17,far))discard;
    if(far<.9){ float hit=0.; vec2 g=vU*3.2+vR*7.; vec2 id=floor(g);
      for(int a=-1;a<=1;a++)for(int c=-1;c<=1;c++){vec2 o=id+vec2(a,c);float h=h21(o+vR*13.);vec2 p=g-o-.5-(vec2(h,h21(o+5.))-.5)*.7;float t=h*6.28;p=mat2(cos(t),-sin(t),sin(t),cos(t))*p;float e=length(p*vec2(1.,2.1))+abs(p.x)*.12; if(e<.56){hit=max(hit,.72+.5*h);} }
      if(hit<.1){ if(far<.3||h21(vU*90.)>far)discard; } diffuseColor.rgb*=mix(hit,1.,far); } }`;

let mat, dmat;
function mats() {
  if (!mat) {
    mat = patch(new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.85 }), { key: 'leaf', vertPars, vert, color, fragPars: 'varying vec3 vC; varying vec2 vU; varying float vLf; varying float vR;',
      emissive: `if(vLf>.5){float back=pow(clamp(dot(normalize(vViewPosition),-directionalLights[0].direction),0.,1.),2.); totalEmissiveRadiance+=vC*directionalLights[0].color*(.05+.1*back);}` });
    dmat = patch(new THREE.MeshDepthMaterial(), { key: 'leafd', vertPars, vert });
  }
  return [mat, dmat];
}

function puff(b, r, cx, cy, cz, R, n, cols, sy = 0.8, size = 0.42) {
  for (let i = 0; i < n; i++) {
    const t = i / n, ph = Math.acos(1 - 2 * (t + 0.5 / n)), th = i * 2.39996 + r() * 0.6, k = R * (0.72 + 0.32 * r());
    const nx = Math.sin(ph) * Math.cos(th), ny = Math.cos(ph), nz = Math.sin(ph) * Math.sin(th);
    if (ny < -0.75) continue;
    const x = cx + nx * k, y = cy + ny * k * sy, z = cz + nz * k, s = size * (0.75 + 0.6 * r());
    // card orientation: roughly tangent, with jitter
    const a = r() * TAU, tilt = 0.5;
    const n0 = new THREE.Vector3(nx + (r() - 0.5) * tilt * 2, ny + 0.25 + (r() - 0.5) * tilt, nz + (r() - 0.5) * tilt * 2).normalize();
    const u = new THREE.Vector3(Math.cos(a), 0.2, Math.sin(a)).cross(n0).normalize().multiplyScalar(s), v = n0.clone().cross(u);
    const c = cols[Math.floor(r() * cols.length)], sh = 0.62 + 0.42 * smooth(-0.8, 0.9, ny) + (r() - 0.5) * 0.12;
    b.s(c, 1, r());
    const N = [nx, ny * 0.9 + 0.35, nz];
    const o = b.v(x - u.x - v.x, y - u.y - v.y, z - u.z - v.z, ...N, 0, 0, sh); b.v(x + u.x - v.x, y + u.y - v.y, z + u.z - v.z, ...N, 1, 0, sh); b.v(x + u.x + v.x, y + u.y + v.y, z + u.z + v.z, ...N, 1, 1, sh); b.v(x - u.x + v.x, y - u.y + v.y, z - u.z + v.z, ...N, 0, 1, sh);
    b.f(o, o + 1, o + 2); b.f(o, o + 2, o + 3);
  }
}
function trunk(b, pts, r0, r1, c = '#6a5644') { b.s(c, 0, 0.3); b.tube(pts, (t) => lerp(r0, r1, t), 6, false); }

const KIND = {
  camphor(b, r) { trunk(b, [[0, -0.3, 0], [0.05, 0.9, 0], [0.1, 1.9, 0.05]], 0.22, 0.13); trunk(b, [[0.08, 1.4, 0], [0.6, 2.2, 0.3]], 0.1, 0.05); trunk(b, [[0.08, 1.3, 0], [-0.5, 2.1, -0.3]], 0.1, 0.05); const c = ['#5f8a3c', '#4d7833', '#719a45', '#446b30']; puff(b, r, 0.1, 2.9, 0, 1.25, 96, c); puff(b, r, 0.85, 2.4, 0.4, 0.8, 46, c); puff(b, r, -0.75, 2.35, -0.4, 0.85, 46, c); },
  banyan(b, r) {
    const bark = '#77675a';
    for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; trunk(b, [[Math.cos(a) * 0.75, -0.4, Math.sin(a) * 0.75], [Math.cos(a) * 0.34, 0.5, Math.sin(a) * 0.34], [Math.cos(a) * 0.2, 1.7, Math.sin(a) * 0.2]], 0.26, 0.24, bark); }
    const c = ['#3f6b30', '#4f7c38', '#2f5828', '#5b8a40'];
    for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU + 0.3, R = 1.9 + r() * 0.7, yy = 2.7 + r() * 0.6; trunk(b, [[0, 1.5, 0], [Math.cos(a) * R * 0.5, 2.3, Math.sin(a) * R * 0.5], [Math.cos(a) * R, yy, Math.sin(a) * R]], 0.18, 0.06, bark); puff(b, r, Math.cos(a) * R, yy + 0.5, Math.sin(a) * R, 1.25, 72, c, 0.66, 0.42); for (let k = 0; k < 4; k++) { const x = Math.cos(a) * R * (0.5 + r() * 0.5), z = Math.sin(a) * R * (0.5 + r() * 0.5); trunk(b, [[x, yy, z], [x + 0.03, yy - 1.2 - r(), z]], 0.03, 0.012, '#8c7a68'); } }
    puff(b, r, 0, 3.7, 0, 1.7, 110, c, 0.7, 0.44);
  },
  kapok(b, r) { trunk(b, [[0, -0.3, 0], [0, 2, 0], [0.05, 4.4, 0]], 0.2, 0.07, '#8a7f72'); for (let l = 0; l < 4; l++) for (let i = 0; i < 4; i++) { const a = (i / 4) * TAU + l * 0.6, R = 1.25 - l * 0.2, y = 1.9 + l * 0.68; trunk(b, [[0, y, 0], [Math.cos(a) * R, y + 0.35, Math.sin(a) * R]], 0.06, 0.02, '#8a7f72'); puff(b, r, Math.cos(a) * R, y + 0.45, Math.sin(a) * R, 0.38, 12, ['#d6452a', '#e2612f', '#c43522'], 0.7, 0.2); } },
  bauhinia(b, r) { trunk(b, [[0, -0.3, 0], [0.1, 0.8, 0], [0, 1.6, 0.1]], 0.14, 0.08); const c = ['#d889ab', '#c96a96', '#e6a9c2', '#6f9a4a', '#5c8a3e']; puff(b, r, 0, 2.2, 0, 1.0, 60, c, 0.8, 0.32); puff(b, r, 0.6, 1.9, 0.2, 0.62, 28, c, 0.8, 0.3); },
  pine(b, r) { trunk(b, [[0, -0.3, 0], [0.12, 1.3, 0.05], [0.05, 2.9, 0]], 0.15, 0.05, '#6b4a38'); const c = ['#35583a', '#2c4c32', '#426a43']; for (let l = 0; l < 4; l++) { const a = l * 2.1, y = 1.5 + l * 0.52, R = 0.75 - l * 0.12; puff(b, r, Math.cos(a) * 0.5 * (1 - l * 0.2), y, Math.sin(a) * 0.5 * (1 - l * 0.2), R, 26, c, 0.36, 0.3); } },
  palm(b, r) { trunk(b, [[0, -0.3, 0], [0.06, 1.8, 0], [0.12, 3.8, 0.04]], 0.15, 0.1, '#a59c8c'); for (let i = 0; i < 11; i++) { const a = (i / 11) * TAU, L = 1.6; let p = null; for (let k = 0; k <= 5; k++) { const t = k / 5, d = t * L, y = 3.9 + Math.sin(t * 2.2) * 0.62 - t * t * 0.75, x = 0.12 + Math.cos(a) * d, z = Math.sin(a) * d, w = 0.24 * Math.sin((t * 0.9 + 0.1) * Math.PI), wx = -Math.sin(a) * w, wz = Math.cos(a) * w; if (p) { b.s(k % 2 ? '#5b8a40' : '#4b7a38', 0, r()); const n = [Math.cos(a) * 0.3, 1, Math.sin(a) * 0.3]; const o = b.v(p[0] - p[3], p[1] - 0.05, p[2] - p[4], ...n); b.v(p[0] + p[3], p[1] - 0.05, p[2] + p[4], ...n); b.v(x + wx, y - 0.05, z + wz, ...n); b.v(x - wx, y - 0.05, z - wz, ...n); b.f(o, o + 1, o + 2); b.f(o, o + 2, o + 3); } p = [x, y, z, wx, wz]; } } },
  bamboo(b, r) { for (let i = 0; i < 9; i++) { const a = r() * TAU, d = r() * 0.55, x = Math.cos(a) * d, z = Math.sin(a) * d, lx = Math.cos(a) * 0.7, lz = Math.sin(a) * 0.7, h = 2.6 + r() * 1.3; trunk(b, [[x, -0.2, z], [x + lx * 0.3, h * 0.6, z + lz * 0.3], [x + lx, h, z + lz]], 0.045, 0.015, '#8aa050'); puff(b, r, x + lx * 0.7, h * 0.86, z + lz * 0.7, 0.55, 14, ['#86a84c', '#749a42', '#9aba5c'], 0.9, 0.26); } },
  bush(b, r) { puff(b, r, 0, 0.28, 0, 0.5, 26, ['#5f8a3c', '#4d7833', '#719a45'], 0.75, 0.24); },
  flower(b, r) { puff(b, r, 0, 0.28, 0, 0.45, 26, ['#c23a72', '#d8557e', '#e07aa0', '#5f8a3c', '#4d7833'], 0.75, 0.2); },
  tea(b, r) { b.s('#5a8432', 0, 0.5); const top = b.n; b.lathe([[0.42, 0.0], [0.45, 0.18], [0.36, 0.34], [0.18, 0.41], [0.01, 0.42]], 8); puff(b, r, 0, 0.2, 0, 0.46, 26, ['#5a8432', '#6b963a', '#4d7430', '#8db04a'], 0.62, 0.17); for (let i = 0; i < 7; i++) { const a = r() * TAU, d = r() * 0.36; puff(b, r, Math.cos(a) * d, 0.42, Math.sin(a) * d, 0.06, 1, ['#9cbf50', '#b2cf62'], 1, 0.1); } },
  reed(b, r) { for (let i = 0; i < 14; i++) { const a = r() * TAU, d = r() * 0.5, x = Math.cos(a) * d, z = Math.sin(a) * d, h = 0.8 + r() * 0.8, lx = (r() - 0.5) * 0.4, lz = (r() - 0.5) * 0.4; b.s(r() < 0.6 ? '#9aa25a' : '#b8ad72', 0, r()); b.tri([x - 0.035, 0, z], [x + 0.035, 0, z], [x + lx, h, z + lz]); if (r() < 0.5) { b.s('#d9ccaa', 0, r()); b.tube([[x + lx * 0.8, h * 0.85, z + lz * 0.8], [x + lx * 1.2, h * 1.15, z + lz * 1.2]], (t) => 0.05 * (1 - t * 0.92), 4, false); } } },
  lotus(b, r) { for (let i = 0; i < 6; i++) { const a = r() * TAU, d = r() * 0.8, x = Math.cos(a) * d, z = Math.sin(a) * d, h = 0.12 + r() * 0.4, R = 0.2 + r() * 0.18; b.s(r() < 0.5 ? '#5f8f55' : '#4f7f4b', 0, r()); b.lathe([[0.02, h - 0.05], [R * 0.7, h], [R, h + 0.05]], 9, x, 0, z); if (r() < 0.4) { b.s('#e8a0b8', 0, r()); b.lathe([[0.02, h + 0.14], [0.11, h + 0.2], [0.13, h + 0.34], [0.03, h + 0.44]], 6, x + 0.1, 0, z); } } },
};

export function buildFlora(W) {
  const lists = Object.fromEntries(Object.keys(KIND).map((k) => [k, []])), r = mulberry(2024);
  const add = (k, x, z, s = 1, tint = null, y = null) => lists[k].push([x, y ?? height(x, z), z, s, r() * TAU, tint]);
  // riverside banyans, the shade every Chaozhou grandparent sits in
  for (const [x, z, s] of [[-32.6, -38, 1.25], [-32.4, -13, 1.35], [-32.3, 12, 1.4], [-32.5, 26, 1.2], [-32.4, 45, 1.35], [-45.5, -6.4, 1.1], [-45, 39.8, 1.2], [30.5, 52, 1.25], [73, -24.5, 1.3], [66.5, 47, 1.25], [-82.5, 25, 1.25], [-90, 40.5, 1.15]]) { add('banyan', x, z, s); W.banyans.push([x, z, s]); }
  // temple courtyard bodhi and phoenix trees
  for (const [x, z] of [[-99.5, 8.5], [-86.5, 8.5], [-99.5, 1.5], [-86.5, 1.5]]) add('camphor', x, z, 1.25, [0.95, 1.05, 0.8]);
  for (const [x, z, k, s] of [[84.5, -20.5, 'kapok', 1.3], [84.5, -5.4, 'kapok', 1.2], [95, -21.5, 'camphor', 1.3], [97, -4.5, 'camphor', 1.2], [69.5, 34, 'kapok', 1.3], [81, 46, 'kapok', 1.2], [82, 36, 'bauhinia', 1.3], [-31.6, 0 - 6.2, 'bauhinia', 1.1], [-31.6, 6.4, 'bauhinia', 1.1], [-31.5, 34.5, 'kapok', 1.25], [-31.6, -23, 'kapok', 1.25]]) add(k, x, z, s);
  for (let z = -43; z < 60; z += 5.4) if (Math.abs(z) > 9 && ![-22, 18, 40, -30, 33, 50].some((q) => Math.abs(q - z) < 3)) add('bush', -33.4 + r() * 0.3, z, 0.9);
  for (let z = -48; z < 56; z += 6) if (Math.abs(z) > 5 && r() < 0.8) add(r() < 0.6 ? 'palm' : 'bauhinia', -39.6, z + 2.5, 0.85);
  // lotus pond
  for (let i = 0; i < 46; i++) { const a = r() * TAU, d = Math.sqrt(r()) * 0.88; add('lotus', -84 + Math.cos(a) * 7 * d, 33 + Math.sin(a) * 9 * d, 0.9 + r() * 0.5, null, 0.95); }
  for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU; add(r.pick(['bauhinia', 'bamboo', 'bush', 'flower']), -84 + Math.cos(a) * 8.6, 33 + Math.sin(a) * 10.6, 1); }
  // hills and leftover ground
  const open = (x, z) => x > -58 && x < -42 && Math.abs(z) < 8.4; // the dancers need their square
  const forest = (n, x0, x1, z0, z1, f) => { for (let i = 0; i < n; i++) { const x = r.range(x0, x1), z = r.range(z0, z1); if (ellipse(x, z) > 0.975 || blocked(x, z, 1.1) || open(x, z) || inRiver(x, z, -1.2)) continue; const y = height(x, z); if (y < 1.2) continue; f(x, z, y); } };
  const wood = (x, z, y) => {
    const e = 0.8, sl = Math.hypot(height(x + e, z) - height(x - e, z), height(x, z + e) - height(x, z - e)) / (2 * e);
    if (teaZone(x, z) > 0.25 && y > 4) return; if (sl > 1.75) return;
    const n = noise2(x * 0.11, z * 0.11), t = 0.88 + r() * 0.28, tint = [t * (0.92 + r() * 0.2), t, t * 0.95];
    if (y > 15 || n > 0.62) add('pine', x, z, 0.85 + r() * 0.5, tint); else if (n < 0.28) add('bamboo', x, z, 0.8 + r() * 0.4, tint); else if (r() < 0.05) add('kapok', x, z, 0.9); else add('camphor', x, z, 0.72 + r() * 0.5, tint);
  };
  forest(900, 60, 112, -62, 34, wood); forest(1500, -72, 72, -82, -44, wood); forest(260, 56, 100, 34, 72, (x, z, y) => { if (r() < 0.5) wood(x, z, y); else add('bush', x, z, 0.8 + r() * 0.6); });
  forest(420, -108, -38, -62, 74, (x, z, y) => { if (r() < 0.24) add(r.pick(['camphor', 'camphor', 'bamboo', 'palm', 'bauhinia', 'palm']), x, z, 0.62 + r() * 0.35); else if (r() < 0.5) add(r() < 0.6 ? 'bush' : 'flower', x, z, 0.6 + r() * 0.5); });
  // islet
  for (let i = 0; i < 90; i++) { const a = r() * TAU, d = Math.sqrt(r()) * 0.86, x = ISLET.x + Math.cos(a) * ISLET.rx * d, z = ISLET.z + Math.sin(a) * ISLET.rz * d; if (height(x, z) < 0.7 || Math.hypot(x - ISLET.x, z - ISLET.z + 5) < 4.3 || Math.abs(x - ISLET.x) < 0.9) continue; add(r.pick(['camphor', 'bamboo', 'bush', 'bush', 'bauhinia', 'flower']), x, z, 0.6 + r() * 0.35); }
  // reeds along the soft banks
  for (let i = 0; i < 420; i++) { const z = r.range(-62, 78), x = shoreE(z) - r.range(-1.6, 1.4); if (Math.abs(z) < 5 || Math.abs(z + 50) < 5 || ellipse(x, z) > 0.97) continue; add('reed', x, z, 0.8 + r() * 0.6, null, Math.max(-0.1, height(x, z))); }
  for (let i = 0; i < 110; i++) { const a = r() * TAU, x = ISLET.x + Math.cos(a) * ISLET.rx * 1.0, z = ISLET.z + Math.sin(a) * ISLET.rz * 1.0; add('reed', x, z, 0.7 + r() * 0.5, null, Math.max(-0.1, height(x, z))); }
  // tea rows that follow the contour of each terrace
  W.teaSpots = []; const seen = new Set();
  for (let x = 24; x < 79; x += 0.74) for (let z = -80; z < -50; z += 0.42) {
    if (teaZone(x, z) < 0.55 || ellipse(x, z) > 0.965) continue;
    const y = height(x, z); if (y < 4.6 || y > 31) continue;
    const e = 0.22, gx = height(x + e, z) - height(x - e, z), gz = height(x, z + e) - height(x, z - e), sl = Math.hypot(gx, gz) / (2 * e);
    if (sl > 0.42 || r() < 0.05) continue;
    const tk = Math.round(x / 0.74) + ',' + Math.round(z / 0.85); if (seen.has(tk)) continue; seen.add(tk);
    lists.tea.push([x + (r() - 0.5) * 0.2, y - 0.04, z, 0.92 + r() * 0.25, r() * TAU, [0.9 + r() * 0.2, 0.95 + r() * 0.15, 0.85]]);
    if (r() < 0.05 && gz < 0.2) W.teaSpots.push([x, y, z + 0.55, Math.atan2(gx, gz)]);
  }
  const SZ = { banyan: [3.6, 5], camphor: [1.9, 3.9], kapok: [1.4, 5], bauhinia: [1.3, 3], pine: [1.3, 4.5], palm: [1.2, 3.2], bamboo: [1, 3.6] };
  W.trees = Object.entries(SZ).flatMap(([k, [rad, h]]) => lists[k].map((t) => [t[0], t[1], t[2], rad * t[3], h * t[3]]));
  const [m, dm] = mats(), group = new THREE.Group(), M = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
  let tris = 0;
  for (const [k, L] of Object.entries(lists)) {
    if (!L.length) continue;
    // three shape variants per species
    const V = k === 'tea' || k === 'reed' || k === 'lotus' || k === 'banyan' ? 2 : 3;
    for (let v = 0; v < V; v++) {
      const sub = L.filter((_, i) => i % V === v); if (!sub.length) continue;
      const b = new Builder(4000); KIND[k](b, mulberry(77 + v * 13)); const g = b.geometry();
      const im = new THREE.InstancedMesh(g, m, sub.length), tint = new Float32Array(sub.length * 3);
      sub.forEach((t, i) => { q.setFromAxisAngle(up, t[4]); M.compose(new THREE.Vector3(t[0], t[1], t[2]), q, new THREE.Vector3(t[3], t[3] * (0.9 + ((i * 7) % 10) * 0.02), t[3])); im.setMatrixAt(i, M); const c = t[5] || [1, 1, 1]; tint.set(c, i * 3); });
      g.setAttribute('iTint', new THREE.InstancedBufferAttribute(tint, 3));
      im.customDepthMaterial = dm; im.castShadow = k !== 'lotus'; im.receiveShadow = true; im.computeBoundingSphere(); im.layers.enable(1); if (k === 'tea' || k === 'reed') im.layers.disable(1);
      group.add(im); tris += (g.index.count / 3) * sub.length;
    }
  }
  W.scene.add(group);
  W.stats.flora = { tris: Math.round(tris), counts: Object.fromEntries(Object.entries(lists).map(([k, l]) => [k, l.length])) };
  // pond surface
  const pond = new THREE.Mesh(new THREE.CircleGeometry(1, 40).rotateX(-Math.PI / 2).scale(8, 1, 10), new THREE.MeshStandardMaterial({ color: '#35564a', roughness: 0.12, metalness: 0.1 }));
  pond.position.set(-84, 1.0, 33); pond.receiveShadow = true; W.scene.add(pond);
  return group;
}
