// The gongfu tea setting that holds the city: lacquered tray, clay pot, three cups, charcoal stove and kettle.
import * as THREE from 'three';
import { Builder, K, cityMesh, MAT, patch, U } from './deps.js';
import { A, B, ellipseZ } from './layout.js';
import { mulberry, TAU, lerp, smooth } from '../core/util.js';

export const TABLE_Y = -11;
export const SPOUT = { x: 6, half: 4.2 };

export function buildTable(scene) {
  const out = {};
  // --- table top ---
  const wood = patch(new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.42 }), {
    key: 'table', vertPars: 'varying vec2 vU;', vert: 'vU=position.xz;', fragPars: 'varying vec2 vU; uniform vec3 uBack;',
    color: /* glsl */ `
      vec2 p=vU; float plank=floor(p.y/46.+.5); p.x+=plank*137.;
      float w=fbm2(vec2(p.x*.012,p.y*.075))*7.; float r=fbm2(vec2(p.x*.02+w*.18,p.y*.42+w));
      float fine=vn(vec2(p.x*.16,p.y*3.1)); float gap=smoothstep(.35,.0,abs(fract(p.y/46.+.5)-.0)*46.)+smoothstep(.35,.0,abs(fract(p.y/46.+.5)-1.)*46.);
      vec3 c=mix(vec3(.03,.018,.012),vec3(.1,.058,.034),r); c*=.72+.42*fine; c*=1.-.75*gap;
      float rr=length(vU*vec2(.9,1.1)); 
      diffuseColor.rgb=c; gRough=.34+.25*fine; gMetal=0.;`,
    emissive: '', lamps: true, uniforms: { uBack: (out.back = { value: new THREE.Color() }) },
  });
  const ob = wood.onBeforeCompile;
  wood.onBeforeCompile = (sh) => { ob(sh); sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight=mix(outgoingLight,uBack,smoothstep(170.,440.,length(vU))); outgoingLight+=vec3(1.,.55,.24)*uNight*.05*exp(-dot(vU-vec2(60.,60.),vU-vec2(60.,60.))*.00006)*diffuseColor.rgb*22.;\n#include <opaque_fragment>'); };
  const top = new THREE.Mesh(new THREE.CircleGeometry(560, 72).rotateX(-Math.PI / 2), wood);
  top.position.y = TABLE_Y;
  top.receiveShadow = true;
  scene.add(top);

  // --- tray ---
  const b = new Builder(60000);
  const N = 220, spA0 = Math.PI / 2 - (SPOUT.x + SPOUT.half) / A, spA1 = Math.PI / 2 - (SPOUT.x - SPOUT.half) / A;
  const prof = [[-5, -10.4], [2.6, -10.4], [4.6, -9.2], [5.2, -6.4], [4.4, -3.2], [4.9, -1.2], [5.1, 0.5], [4.6, 1.2], [1.1, 1.25], [0.25, 0.9], [0.02, 0.4], [0.02, -3.6]];
  const cols = ['#160d0b', '#1b0f0c', '#1b0f0c', '#1d100d', '#1d100d', '#1d100d', '#241310', '#7d1f17', '#7d1f17', '#7d1f17', '#4a1712', '#33120f'];
  for (let i = 0; i < N; i++) {
    const a0 = (i / N) * TAU, a1 = ((i + 1) / N) * TAU, mid = (a0 + a1) / 2;
    const inSp = mid > spA0 && mid < spA1;
    const P = (a, p) => { const c = Math.cos(a), s = Math.sin(a), n = Math.hypot(c / A, s / B); return [c * A + ((c / A) / n) * p[0], p[1], s * B + ((s / B) / n) * p[0]]; };
    for (let j = 0; j < prof.length - 1; j++) {
      const pj = [...prof[j]], pk = [...prof[j + 1]];
      if (inSp) { pj[1] = Math.min(pj[1], -0.35); pk[1] = Math.min(pk[1], -0.35); }
      b.s(cols[j + 1], K.GLAZE, 0);
      b.quad(P(a1, pj), P(a0, pj), P(a0, pk), P(a1, pk));
    }
  }
  // Gilded wood-carving band, a Chaozhou speciality: repeating panels with scrolls, fish and blossom
  const per = 104;
  for (let i = 0; i < per; i++) {
    const a = (i / per) * TAU, c = Math.cos(a), s = Math.sin(a), n = Math.hypot(c / A, s / B), nx = c / A / n, nz = s / B / n;
    const x = c * A + nx * 4.92, z = s * B + nz * 4.92, ry = Math.atan2(nx, nz);
    b.at(x, -6.6, z, ry); b.rot(-0.03, 0, 0);
    b.s('#d9a441', K.GOLD); b.box(5.3, 0.16, 0.3, 0, -2.1, -0.15); b.box(5.3, 0.16, 0.3, 0, 2.55, -0.25);
    const t = i % 4;
    if (t === 0) { // fish
      b.push(); b.m.scale(new THREE.Vector3(1, 1, 0.45)); b._upd(); b.sphere(0.95, 10, 0, 0.3, 0, 0.55); b.pop();
      b.extrude([[0.8, 0.3], [1.75, 0.95], [1.5, 0.3], [1.75, -0.35]], 0.25);
      for (let k = 0; k < 3; k++) b.tube(Array.from({ length: 7 }, (_, q) => [-1.9 + q * 0.62, -1.2 - k * 0.24 + Math.sin(q * 1.6 + k) * 0.14, 0.02]), 0.07, 4);
    } else if (t === 2) { // blossom
      for (let k = 0; k < 6; k++) { const q = (k / 6) * TAU; b.push(); b.m.multiply(new THREE.Matrix4().makeTranslation(Math.cos(q) * 0.62, 0.25 + Math.sin(q) * 0.62, 0)); b.m.scale(new THREE.Vector3(1, 1, 0.4)); b._upd(); b.sphere(0.42, 7, 0, 0, 0); b.pop(); }
      b.sphere(0.3, 7, 0, 0.25, 0.12);
      for (const sx of [-1, 1]) b.tube(Array.from({ length: 9 }, (_, q) => { const u = q / 8; return [sx * (1.1 + u * 1.1), 0.25 + Math.sin(u * 5.5) * 0.9, 0.02]; }), (u) => 0.15 * (1 - u * 0.6), 4);
    } else { // cloud scroll
      for (const sx of [-1, 1]) b.tube(Array.from({ length: 15 }, (_, q) => { const u = q / 14, r = 1.05 * (1 - u * 0.8), g = u * 8.5; return [sx * (1.08 - Math.cos(g) * r), 0.2 + Math.sin(g) * r * 0.95, 0.03]; }), (u) => 0.17 * (1 - u * 0.4), 4);
      b.sphere(0.24, 6, 0, 1.6, 0.05); b.sphere(0.24, 6, 0, -1.15, 0.05);
    }
    b.pop();
    if (i % 13 === 0) { b.at(c * A + nx * 1.5, TABLE_Y, s * B + nz * 1.5, ry); b.s('#1a0e0b', K.GLAZE); b.cyl(2.2, 3.2, 1.2, 12); b.pop(); }
  }
  // Drain lip: the river leaves the tray here
  {
    const z0 = ellipseZ(SPOUT.x);
    b.at(SPOUT.x, 0, z0);
    b.s('#7d1f17', K.GLAZE);
    b.grid((u, v) => { const w = lerp(4.6, 3.1, v), x = (u * 2 - 1) * w; return [x, -0.55 - v * v * 0.7 + Math.pow(Math.abs(u * 2 - 1), 4) * 1.5, -1 + v * 11]; }, 16, 10, { flip: true });
    b.s('#2a1310', K.GLAZE);
    b.grid((u, v) => { const w = lerp(5.0, 3.5, v), x = (u * 2 - 1) * w; return [x, -1.1 - v * v * 0.9 + Math.pow(Math.abs(u * 2 - 1), 4) * 1.9, -1 + v * 11.1]; }, 16, 10);
    b.pop();
  }
  // --- tea bowl catching the spill ---
  const bowlZ = ellipseZ(SPOUT.x) + 20, bowl = { x: SPOUT.x, z: bowlZ };
  out.bowl = bowl;
  const cupAt = (x, z, r, h, tea = '#a4501a', full = 0.8) => {
    b.at(x, TABLE_Y, z);
    b.s('#f3efe4', K.GLAZE);
    b.lathe([[r * 0.42, 0], [r * 0.44, h * 0.1], [r * 0.5, h * 0.14], [r * 0.8, h * 0.45], [r * 0.95, h * 0.8], [r, h], [r * 0.965, h * 1.005], [r * 0.9, h * 0.8], [r * 0.74, h * 0.45], [r * 0.4, h * 0.2], [0.01, h * 0.17]], 40);
    // cobalt band and brushed fish
    b.s('#2c4f86', K.GLAZE); b.lathe([[r * 0.992, h * 0.9], [r * 1.004, h * 0.93], [r * 1.0, h * 0.95]], 40);
    for (let q = 0; q < 5; q++) { const a = (q / 5) * TAU; const rr = r * 0.9; b.tube(Array.from({ length: 6 }, (_, i) => { const aa = a + i * 0.075; return [Math.cos(aa) * rr * (1 + (i % 2) * 0.004), h * (0.55 + 0.06 * Math.sin(i * 1.3)), Math.sin(aa) * rr]; }), (t) => 0.42 * Math.sin(t * 2.6 + 0.4) * (r / 14), 4); }
    b.pop();
    const y = TABLE_Y + h * full, rr = r * (0.9 - (0.8 - full) * 0.35);
    const m = new THREE.Mesh(new THREE.CircleGeometry(rr, 48).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: tea, roughness: 0.06, metalness: 0, envMapIntensity: 1.4 }));
    m.position.set(x, y, z);
    m.receiveShadow = true;
    scene.add(m);
    return m;
  };
  out.bowlTea = cupAt(bowl.x, bowl.z, 15, 9.5, '#4f7566', 0.62);

  // three small cups arranged as 品, the way tea is always served here
  out.cups = [];
  const cupC = [[104, 86], [129, 74], [122, 99]];
  for (const [x, z] of cupC) out.cups.push({ x, z, tea: cupAt(x, z, 11.5, 11.5, '#b2591c', 0.78) });
  // boxwood saucer under them
  b.at(118.5, TABLE_Y, 86.5); b.s('#6e4425', K.WOOD, 0.3); b.lathe([[0.01, 0], [26.5, 0], [28, 0.6], [28, 1.2], [27, 1.5], [26, 0.75], [0.01, 0.7]], 56); b.pop();
  for (const c of out.cups) c.tea.position.y += 0;

  // --- tea leaves, paper wrapper with a red seal ---
  const rnd = mulberry(88);
  b.s('#e9dfc6', K.FABRIC);
  b.at(-52, TABLE_Y + 0.12, 122, 0.35);
  b.quad([-22, 0, 16], [22, 0, 16], [22, 0, -16], [-22, 0, -16]);
  b.s('#ded2b4', K.FABRIC); b.quad([-22, 0.12, 16], [-4, 1.2, 16], [-4, 1.2, -16], [-22, 0.12, -16]);
  b.s('#b3271e', K.PLAIN); for (const [x, z, w, d] of [[13, 7, 8, 1], [13, -1, 8, 1], [9.5, 3, 1, 8], [16.5, 3, 1, 8], [13, 3, 4, 0.9], [13, 3, 0.9, 5]]) b.box(w, 0.06, d, x, 0.02, z);
  b.pop();
  for (let i = 0; i < 420; i++) {
    const near = i < 330, a = rnd() * TAU, r = Math.sqrt(rnd()) * (near ? 15 : 34), x = -46 + Math.cos(a) * r * 1.15, z = 121 + Math.sin(a) * r * 0.7, L = rnd.range(1.6, 3.2), ry = rnd() * TAU, cu = rnd.range(0.3, 1.1);
    b.s(rnd.pick(['#2b2116', '#3a2b1a', '#1f1c14', '#4a3a20', '#33331e']), K.FABRIC);
    b.at(x, TABLE_Y + 0.3 + (near ? (1 - r / 15) * 2.4 * rnd() : 0), z, ry);
    b.tube(Array.from({ length: 5 }, (_, q) => { const u = q / 4 - 0.5; return [u * L, Math.sin(u * 3 + 1.5) * cu * 0.5, Math.sin(u * 5) * cu * 0.4]; }), (u) => 0.26 * Math.sin(u * Math.PI) + 0.05, 4, false);
    b.pop();
  }

  // --- charcoal stove and kettle, north-east corner ---
  const st = (out.stove = { x: 150, z: -74 });
  b.at(st.x, TABLE_Y, st.z, -0.5);
  b.s('#a8432a', K.CLAY);
  b.lathe([[12, 0], [15, 1], [16, 5], [13.5, 16], [14.5, 24], [17, 27], [17, 29], [14, 29], [12, 24], [0.01, 22]], 40);
  b.s('#7c2e1c', K.CLAY); b.box(11, 9, 3, 0, 4, 14.4, 'z');
  b.s('#ff7a2a', K.LAMP); b.box(8, 6, 0.5, 0, 5.4, 15.9, 'z');
  b.s('#ff6a1c', K.LAMP); b.cyl(11.5, 11.5, 0.4, 20, 0, 23.2, 0);
  b.s('#d9a441', K.GOLD); b.tube(Array.from({ length: 41 }, (_, q) => { const a = (q / 40) * TAU; return [Math.cos(a) * 14.2, 20, Math.sin(a) * 14.2]; }), 0.35, 5, false);
  // kettle
  b.s('#cfc6b6', K.GLAZE);
  b.lathe([[9, 29], [13.5, 31], [15, 36], [13, 42], [8, 45.5], [6.8, 46.4], [6.9, 47.2], [3, 48.6], [0.01, 48.9]], 36);
  b.sphere(1.4, 10, 0, 50, 0);
  b.s('#c3b9a6', K.GLAZE);
  b.tube([[-13, 37, 0], [-17, 39.5, 0], [-19.5, 43.5, 0], [-22.5, 46, 0]], (t) => lerp(2.6, 1.15, t), 10);
  b.s('#5a3820', K.WOOD); b.tube([[13.5, 38, 0], [20, 39.5, 0], [29, 41, 0]], (t) => 1.7 + t * 0.4, 10);
  b.pop();
  out.kettleSpout = new THREE.Vector3(st.x + Math.cos(0.5) * -22.5, TABLE_Y + 46, st.z - Math.sin(0.5) * 22.5 * -1 * -1);

  const mesh = cityMesh(b, { reflect: false, moving: true });
  scene.add(mesh);

  // --- the pot: Chaozhou hand-pulled red clay, on its own so that it can pour ---
  const p = new Builder(9000);
  p.s('#93452c', K.CLAY);
  p.lathe([[9, 0], [10.5, 0.4], [11, 1.4], [15.5, 5], [18, 10.5], [18.2, 15], [16.4, 20.4], [12.4, 24], [9.6, 25], [9.4, 25.8]], 56);
  p.s('#84391f', K.CLAY);
  p.lathe([[9.9, 25.4], [9.9, 26.2], [8.4, 27.4], [5, 28.9], [2, 29.5], [1.5, 30], [1.6, 30.8], [2.6, 32], [2.5, 33.6], [1.5, 34.7], [0.01, 35]], 40);
  p.s('#93452c', K.CLAY);
  p.tube([[16, 9.5, 0], [21, 12.5, 0], [24.4, 17.5, 0], [27.6, 23.6, 0], [30.2, 26.4, 0]], (t) => lerp(3.6, 1.5, Math.pow(t, 0.7)), 18, false);
  p.s('#2b100a', K.PLAIN); p.push(); p.m.multiply(new THREE.Matrix4().makeTranslation(30.0, 26.3, 0)); p.rot(0, 0, -0.85); p.disc(1.25, 14, 0, 0, 0, 1); p.pop();
  p.s('#93452c', K.CLAY);
  p.tube(Array.from({ length: 17 }, (_, i) => { const a = lerp(1.12, -1.18, i / 16); return [-16.6 - Math.cos(a) * 9.4 + 1.5, 14 + Math.sin(a) * 9.2, 0]; }), (t) => 1.5 + 0.7 * Math.sin(t * Math.PI) , 12);
  // incised seal
  p.s('#6b2010', K.CLAY); p.at(0, 13, 18.05, 0); for (const [x, y, w, h] of [[0, 2.2, 5, 0.35], [0, -2.4, 5, 0.35], [-2.4, 0, 0.35, 4.9], [2.4, 0, 0.35, 4.9], [0, 0, 3, 0.32], [0, 0, 0.32, 3.6]]) p.box(w, h, 0.35, x, y - h / 2, 0, 'z'); p.pop();
  const pot = cityMesh(p, { moving: true });
  const holder = new THREE.Group();
  holder.add(pot);
  out.potHome = new THREE.Vector3(-128, TABLE_Y + 1.6, -58);
  holder.position.copy(out.potHome);
  holder.rotation.y = -0.6;
  scene.add(holder);
  out.pot = holder;
  // coaster beneath the pot
  const cb = new Builder(1200);
  cb.at(out.potHome.x, TABLE_Y, out.potHome.z); cb.s('#c9a368', K.FABRIC); cb.lathe([[0.01, 0], [22, 0], [22.6, 0.7], [22, 1.4], [0.01, 1.5]], 44); cb.pop();
  scene.add(cityMesh(cb, { moving: true }));
  return out;
}
