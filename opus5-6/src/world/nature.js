// Ground, blue-and-green mountains, scholar's rocks, the waterfall and the stones underfoot.
import * as THREE from 'three';
import { Builder, col, mix } from '../core/builder.js';
import { craft, U, NOISE } from '../core/materials.js';
import { TAU, lerp, clamp, smooth, rng, fbm2, noise2, noise3 } from '../core/util.js';
import { R, GROUND, PEAKS, PATHS, FALL, SLAB, height, shore, pathDist, clear } from './layout.js';

const P = {
  grassA: col('#6f8f3f'), grassB: col('#93a84f'), grassC: col('#4d7443'), sand: col('#cdb588'), earth: col('#a98f62'), silt: col('#5e8078'), deep: col('#28575a'),
  ochre: col('#a9743f'), malachite: col('#2f8f6b'), azure: col('#1b5f97'), peak: col('#6fa7c4'), gold: col('#d8ab55'), ink: col('#1c2b33'),
};

export function buildGround() {
  // A disc mesh, denser than the paths need, coloured from the map
  const N = 176, W = R * 2, pos = [], idx = [], id = new Int32Array((N + 1) * (N + 1)).fill(-1), cols = [], c = new THREE.Color();
  const put = (i, j) => {
    const k = j * (N + 1) + i; if (id[k] >= 0) return id[k];
    let x = (i / N - 0.5) * W, z = (j / N - 0.5) * W; const r = Math.hypot(x, z); if (r > R - 0.02) { x *= (R - 0.02) / r; z *= (R - 0.02) / r; }
    const y = height(x, z), d = shore(x, z); pos.push(x, y, z);
    const n = fbm2(x * 0.6 + 40, z * 0.6, 3);
    if (d > 0) c.copy(P.silt).lerp(P.deep, smooth(0.1, 1.6, d));
    else {
      c.copy(P.grassA).lerp(P.grassB, smooth(0.35, 0.65, n)).lerp(P.grassC, smooth(0.62, 0.8, noise2(x * 1.7, z * 1.7 + 9)) * 0.6);
      c.lerp(P.sand, 1 - smooth(-0.12, -0.42, d)); c.lerp(P.earth, (1 - smooth(0.3, 0.66, pathDist(x, z) + (n - 0.5) * 0.3)) * 0.8);
      for (const [px, pz, , pr] of PEAKS) { const q = Math.hypot(x - px, z - pz) / (pr * 1.35); if (q < 1) c.lerp(P.ochre, (1 - q) * 0.9); }
    }
    cols.push(c.r, c.g, c.b); return (id[k] = pos.length / 3 - 1);
  };
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    if (Math.hypot(((i + 0.5) / N - 0.5) * W, ((j + 0.5) / N - 0.5) * W) > R + 0.1) continue;
    const a = put(i, j), b = put(i + 1, j), e = put(i, j + 1), f = put(i + 1, j + 1); if ((i + j) & 1) idx.push(a, e, b, b, e, f); else idx.push(a, e, f, a, f, b);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); g.setIndex(idx); g.computeVertexNormals();
  const m = craft({
    key: 'ground', plain: '.95,0.,0.,0.',
    colour: `float gr = n3(vec3(vWP.xz*7.,3.)); diffuseColor.rgb *= mix(1., .72+.5*gr, smoothstep(.1,.4,vWP.y));
      float dw = clamp(-vWP.y,0.,1.); if(vWP.y<0.) { float ca = pow(1.-abs(n3(vec3(vWP.xz*1.7+uTime*.12,uTime*.25))*2.-1.),6.); diffuseColor.rgb *= 1.+ca*1.5*(1.-dw*.6); }`,
  });
  const mesh = new THREE.Mesh(g, m); mesh.receiveShadow = true; return mesh;
}

// A single painted peak: vertical folds, ochre feet, malachite shoulders, azurite crown.
// cut < 1 leaves a level summit for something to stand on.
export const peakTop = (p) => GROUND - 0.5 + (p[5] || 1) * (p[2] + 0.5);
function peak(b, x, z, h, r, seed, cut = 1) {
  const nu = 88, nv = Math.round(20 + h * 3.4), y0 = GROUND - 0.5; const at = (u, v) => {
    const a = u * TAU, cx = Math.cos(a), cz = Math.sin(a), wob = noise3(cx * 1.3 + seed, v * 2.2, cz * 1.3) - 0.5;
    const fold = Math.abs(noise3(cx * 2.5 + seed + wob, v * 1.3, cz * 2.5) * 2 - 1), rib = Math.abs(noise3(cx * 6.2 + seed + wob * 2, v * 2.4, cz * 6.2) * 2 - 1), fine = noise3(cx * 13 + seed, v * 9 + fold * 2, cz * 13);
    // ledges: the slope steps back in uneven shelves
    const k = v * (h * 0.95) + fold * 1.3 + wob * 1.5, ledge = (k - Math.floor(k)), shelf = smooth(0, 0.3, ledge) * (1 - smooth(0.55, 1, ledge));
    const vv = v * cut, prof = Math.pow(1 - vv, 0.74) * (1 - 0.25 * Math.sin(vv * Math.PI)) + 0.02;
    const rr = r * prof * (0.66 + 0.52 * fold + 0.3 * (rib - 0.4) + 0.13 * (fine - 0.5) + 0.13 * shelf);
    const lean = (noise2(seed, vv * 2) - 0.5) * r * 0.5 * vv, top = cut < 1 ? smooth(0.86, 1, v) : 0;
    return { p: [x + cx * rr + lean, y0 + vv * (h + 0.5) * lerp(0.94 + 0.12 * fold, 1, top), z + cz * rr + lean * 0.6], fold, rib, fine, shelf };
  };
  const pos = [], c = [], idx = [], t = new THREE.Color(), S = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) S.push(at((i % nu) / nu, j / nv));
  for (const s of S) {
    pos.push(...s.p); const hh = clamp(s.p[1] / 8 + (s.fine - 0.5) * 0.22 + (s.shelf - 0.5) * 0.07);
    t.copy(P.ochre).lerp(P.malachite, smooth(0.1, 0.27, hh)).lerp(P.azure, smooth(0.36, 0.62, hh)).lerp(P.peak, smooth(0.74, 1.0, hh));
    t.lerp(P.ink, (1 - smooth(0.02, 0.3, s.fold)) * 0.62 + (1 - smooth(0.0, 0.22, s.rib)) * 0.4); t.lerp(P.peak, s.shelf * 0.16); t.lerp(P.gold, smooth(0.66, 0.9, s.rib) * smooth(0.25, 0.6, s.fold) * 0.6); c.push(t.r, t.g, t.b);
  }
  if (cut < 1) { const k = S.length; pos.push(S[nv * (nu + 1)].p[0] - r * 0.1, y0 + cut * (h + 0.5), z); c.push(P.malachite.r, P.malachite.g, P.malachite.b); let mx = 0, mz = 0; for (let i = 0; i < nu; i++) { const q = S[nv * (nu + 1) + i].p; mx += q[0] / nu; mz += q[2] / nu; } pos[k * 3] = mx; pos[k * 3 + 2] = mz; for (let i = 0; i < nu; i++) idx.push(nv * (nu + 1) + i, k, nv * (nu + 1) + i + 1); }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, q = a + nu + 1; idx.push(a, q, a + 1, a + 1, q, q + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const n = g.attributes.normal; for (let j = 0; j <= nv; j++) { const a = j * (nu + 1), q = a + nu; n.setXYZ(q, n.getX(a), n.getY(a), n.getZ(a)); }
  let k = 0; const tc = new THREE.Color(); b.geo(g, () => tc.fromArray(c, (k++) * 3), { r: 0.86 });
}

// Weathered stone: a sphere pushed about by noise, optionally hollowed like a Taihu rock
const rockForms = {};
function weld(g) { // share corners so stone shades smoothly
  const p = g.attributes.position, seen = new Map(), pos = [], idx = []; for (let i = 0; i < p.count; i++) { const k = `${p.getX(i).toFixed(4)},${p.getY(i).toFixed(4)},${p.getZ(i).toFixed(4)}`; let j = seen.get(k); if (j === undefined) { seen.set(k, (j = pos.length / 3)); pos.push(p.getX(i), p.getY(i), p.getZ(i)); } idx.push(j); }
  const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); o.setIndex(idx); return o;
}
function rockForm(k, detail) {
  const key = k * 10 + detail; if (!rockForms[key]) {
    const g = weld(new THREE.IcosahedronGeometry(1, detail)), p = g.attributes.position, s = k * 13.7;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const f = 0.72 + 0.62 * noise3(x * 1.5 + s, y * 1.5, z * 1.5) - 0.42 * Math.pow(1 - Math.abs(noise3(x * 2.6 + s, y * 2.2, z * 2.6) * 2 - 1), 5); p.setXYZ(i, x * f, y * f, z * f); }
    g.computeVertexNormals(); rockForms[key] = g;
  }
  return rockForms[key];
}
export function rock(b, x, y, z, sx, sy, sz, ry, k, a = '#8d8f88', c = '#5b625f') {
  const ca = col(a), cc = col(c); b.push(x, y, z, ry, [sx, sy, sz]); b.geo(rockForm(k % 6, Math.max(sx, sy) > 0.62 ? 5 : Math.max(sx, sy) > 0.3 ? 3 : 1), (px, py, pz, t) => t.copy(cc).lerp(ca, clamp(py * 0.6 + 0.55)), { r: 0.92 }); b.pop();
}
export function scholarRock(b, x, z, h, seed) {
  const r = rng(seed), y = height(x, z); let px = x, pz = z;
  for (let i = 0; i < 6; i++) { const t = i / 5, w = h * lerp(0.3, 0.19, t) * r.range(0.8, 1.25); rock(b, px, y + t * h * 0.86 + 0.05, pz, w, h * 0.24, w * 0.8, r() * 6, (r() * 6) | 0, '#c9cbc4', '#6d7674'); px += r.range(-0.16, 0.16) * h; pz += r.range(-0.12, 0.12) * h; }
}

const summits = []; // centre of each peak's top, for anything built up there
export const summit = (i) => summits[i];
export function buildRocks(b) {
  PEAKS.forEach((p, i) => { const v = p[5] || 1, lean = (noise2(p[4], v * 2) - 0.5) * p[3] * 0.5 * v; summits[i] = new THREE.Vector3(p[0] + lean, peakTop(p), p[1] + lean * 0.6); peak(b, ...p); });
  const r = rng(5);
  for (const [side, y, s] of [[-0.42, -0.1, 0.3], [0.43, -0.02, 0.27], [-0.4, -0.75, 0.24], [0.42, -1.1, 0.26]]) rock(b, FALL.x + side * 0.87 - 0.08, FALL.top + y, FALL.z - side * 0.5 - 0.14, s, s * 1.3, s, side * 5, 2, '#3f9c8e', '#1f5563');
  // Boulders at the mountain's feet and round the pool
  for (let i = 0; i < 46; i++) { const p = r.pick(PEAKS), a = r() * TAU, d = p[3] * r.range(0.85, 1.25), x = p[0] + Math.cos(a) * d, z = p[1] + Math.sin(a) * d; if (Math.hypot(x, z) > R - 1.4 || Math.hypot(x - FALL.x, z - FALL.z) < 0.75) continue; const s = r.range(0.18, 0.55); rock(b, x, height(x, z) + s * 0.2, z, s, s * r.range(0.7, 1.4), s, r() * 6, i, r() < 0.5 ? '#6f9d83' : '#a68a63', '#4b5f5b'); }
  // Shoreline stones wherever the water meets land
  let n = 0; for (let i = 0; i < 9000 && n < 330; i++) { const x = r.range(-R, R), z = r.range(-R, R), d = shore(x, z); if (Math.abs(d) > 0.13 || Math.hypot(x, z) > R - 1 || pathDist(x, z) < 0.62) continue; const s = r.range(0.09, 0.3) * (r() < 0.12 ? 1.8 : 1); rock(b, x, -0.02 + s * 0.12, z, s * 1.2, s * r.range(0.6, 1), s, r() * 6, i, r() < 0.3 ? '#7f9484' : '#a5a498', '#5a6462'); n++; }
  // Rockeries
  scholarRock(b, -0.75, 9.5, 1.9, 4); scholarRock(b, 4.15, 9.1, 1.25, 9); scholarRock(b, 8.9, -9.7, 2.2, 14); scholarRock(b, -12.9, 7.4, 1.7, 21); scholarRock(b, 15.2, 4.6, 1.5, 33); scholarRock(b, 8.3, -4.7, 1.1, 41);
  for (const [x, z] of [[-0.3, 11.6], [3.9, 11.6], [0.4, 8.9], [9.4, -9.1], [-12.2, 8.1], [15.5, 5.2]]) { const s = r.range(0.25, 0.42); rock(b, x, height(x, z) + 0.05, z, s, s, s, r() * 6, (r() * 6) | 0, '#c2c4bc', '#6d7674'); }
  // Stepping stones along every path
  for (const key in PATHS) { const pts = PATHS[key]; let acc = 0;
    for (let i = 0; i < pts.length - 1; i++) { const [ax, az] = pts[i], [bx, bz] = pts[i + 1], L = Math.hypot(bx - ax, bz - az), wide = key === 'spine' || key === 'tower' ? 3 : 2;
      for (; acc < L; acc += 0.33) { const t = acc / L, nx = -(bz - az) / L, nz = (bx - ax) / L; for (let k = 0; k < wide; k++) { const o = (k - (wide - 1) / 2) * 0.36 + r.range(-0.05, 0.05), x = lerp(ax, bx, t) + nx * o, z = lerp(az, bz, t) + nz * o; if (shore(x, z) > -0.1) continue; b.cyl(x, height(x, z) - 0.06, z, r.range(0.14, 0.18), 0.18, 0.09, 5 + ((r() * 3) | 0), mix('#b8b09c', '#8f8b7e', r()), { ry: r() * 6, r: 0.95 }); } }
      acc -= L; } }
}

// Falling water: a ribbon whose streaks slide downward, with a little mist at the foot
export function buildWaterfall() {
  const g = new Builder(), w = 0.62;
  g.surface(8, 26, (u, v) => { const a = (u - 0.5) * w * (1 + v * 0.35), y = lerp(FALL.top, -0.15, v), out = v < 0.12 ? lerp(-0.9, 0, v / 0.12) : Math.sqrt((v - 0.12) / 0.88) * 0.62; const yy = v < 0.12 ? FALL.top - v * 0.5 : y; return [FALL.x + a * 0.87 + out * 0.5, yy, FALL.z - a * 0.5 + out * 0.87]; }, '#ffffff', { flip: true });
  const geo = g.build(), uv = new Float32Array(geo.attributes.position.count * 2); for (let j = 0, k = 0; j <= 26; j++) for (let i = 0; i <= 8; i++) { uv[k++] = i / 8; uv[k++] = j / 26; } geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  const mat = new THREE.ShaderMaterial({
    transparent: true, side: THREE.DoubleSide, depthWrite: false, uniforms: { uTime: U.uTime, uSunCol: U.uSunCol, uAmb: { value: new THREE.Color() } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec2 vUv; uniform float uTime; uniform vec3 uSunCol,uAmb; ${NOISE}
      void main(){ float s = n3(vec3(vUv.x*13., vUv.y*4.-uTime*2.6, 1.)), t=n3(vec3(vUv.x*30., vUv.y*9.-uTime*4.2, 5.));
      float foam = smoothstep(.35,.85,s*.65+t*.45); float edge = smoothstep(0.,.18,vUv.x)*smoothstep(1.,.82,vUv.x);
      vec3 c = mix(vec3(.25,.55,.6), vec3(1.), foam)*(uAmb+uSunCol*.28); float lip = smoothstep(0.,.16,vUv.y - .05*n3(vec3(vUv.x*9.,2.,2.))); gl_FragColor = vec4(c, edge*mix(.42,.95,foam)*lip); }`,
  });
  return new THREE.Mesh(geo, mat);
}

// Scatter helper used by planting code
export function scatter(seed, count, tries, pad, test, fn) { const r = rng(seed); let n = 0; for (let i = 0; i < tries && n < count; i++) { const a = r() * TAU, d = Math.sqrt(r()) * (R - 1), x = Math.cos(a) * d, z = Math.sin(a) * d; if (clear(x, z, pad) && (!test || test(x, z))) { fn(x, z, height(x, z), r); n++; } } }
