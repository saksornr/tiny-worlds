/* ------------------------------------------------------------------ */
/*  九宫格火锅 — the giant bubbling nine-grid hotpot on the south bank  */
/* ------------------------------------------------------------------ */
import * as THREE from 'three';
import { SITES } from './layout.js';
import { addPick, std } from './landmark-kit.js';
import { makeTextCanvas, makeTexture, mergeAll, box, cyl, sphere, TAU, lerp, clamp, mulberry32 } from './utils.js';

const BROTH_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const BROTH_FRAG = /* glsl */ `
precision highp float;
uniform float uTime;
uniform float uSplash;
uniform float uNight;
varying vec2 vUv;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i), b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0)), d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.55;
  for (int i = 0; i < 4; i++) { v += a * vnoise(p); p = p * 2.07 + vec2(3.1, 7.7); a *= 0.5; }
  return v;
}

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  float t = uTime;
  float sp = uSplash;

  // slow convection swirl + ripples
  vec2 flow = vec2(sin(p.y * 3.4 + t * 0.55), cos(p.x * 3.1 - t * 0.45)) * 0.16;
  flow += vec2(sin(p.y * 7.0 - t * 0.8), sin(p.x * 6.4 + t * 0.7)) * 0.05 * (1.0 + sp * 2.0);
  float n = fbm(p * 3.3 + flow + vec2(t * 0.07, -t * 0.05) + sp * 1.3);
  float m = fbm(p * 5.6 - flow * 1.5 + vec2(-t * 0.06, t * 0.04) + 5.2);

  vec3 deep = vec3(0.34, 0.035, 0.018);
  vec3 mid = vec3(0.80, 0.15, 0.03);
  vec3 hot = vec3(1.0, 0.36, 0.06);
  vec3 oil = vec3(1.0, 0.66, 0.2);

  vec3 col = mix(deep, mid, smoothstep(0.22, 0.66, n));
  col = mix(col, hot, smoothstep(0.52, 0.92, m) * 0.72);

  // glossy oil pools catching the lantern light
  float pool = smoothstep(0.6, 0.95, n * 0.55 + m * 0.6);
  col += oil * pool * (0.24 + 0.34 * uNight);

  // rolling ripples
  float ripple = sin(r * 34.0 - t * 3.2 + n * 7.0 + sp * 5.0);
  col += oil * smoothstep(0.55, 1.0, ripple) * smoothstep(0.45, 0.85, m) * 0.32;

  // simmering bubbles
  vec2 bq = p * 6.5 + vec2(t * 0.17, -t * 0.13);
  float bcell = vnoise(bq) * (1.0 + sp * 0.7);
  float bub = smoothstep(0.64, 0.86, bcell + 0.14 * sin(t * 5.0 + bq.x * 2.0 + bq.y * 3.0));
  float ring = smoothstep(0.38, 0.5, abs(vnoise(bq * 2.0 + 3.0) - 0.5));
  col = mix(col, vec3(1.0, 0.62, 0.28), bub * (0.32 + 0.3 * sp));
  col += vec3(1.0, 0.8, 0.5) * ring * bub * 0.25;

  // chilli flakes & peppercorn speckles
  vec2 gu = vUv * 68.0;
  vec2 gi = floor(gu);
  vec2 gf = fract(gu) - 0.5;
  float rnd = hash21(gi);
  float flake = step(0.9, rnd) * smoothstep(0.44, 0.12, length(gf + (vec2(hash21(gi + 3.1), hash21(gi + 7.7)) - 0.5) * 0.35));
  vec3 flakeCol = mix(vec3(0.52, 0.05, 0.02), vec3(1.0, 0.42, 0.08), hash21(gi + 1.3));
  col = mix(col, flakeCol, flake * 0.85);

  // splash shockwave rings from the centre
  if (sp > 0.001) {
    float front = (1.0 - sp) * 1.05;
    float wave = smoothstep(0.11, 0.0, abs(r - front)) * sp;
    col += vec3(1.0, 0.72, 0.36) * wave * 0.9;
    col += vec3(1.0, 0.5, 0.2) * sp * 0.18 * smoothstep(0.0, 0.9, r);
  }

  // warm interior glow so the pot reads at night
  col *= 1.02 + 0.22 * uNight;
  // soft inner shadow near the rim
  col *= 1.0 - 0.32 * smoothstep(0.86, 1.0, r);
  gl_FragColor = vec4(col, 1.0);
}
`;

export function createHotpot(ctx) {
  const { rng } = ctx;
  const H = SITES.hotpot;
  const baseY = H.y;
  const group = new THREE.Group();
  group.name = 'hotpot';
  group.position.set(H.x, baseY, H.z);
  const HS = H.scale || 0.9;
  group.scale.setScalar(HS);

  /* ---------------- materials ---------------- */
  const stoneMat = std('#4d4038', { roughness: 0.86 });
  const woodMat = std('#7c4a26', { roughness: 0.66, metalness: 0.05 });
  const copperMat = std('#6b3a22', { roughness: 0.36, metalness: 0.72, envMapIntensity: 1.0 });
  const brassMat = std('#cf9842', { roughness: 0.26, metalness: 0.88, envMapIntensity: 1.3 });
  const woodDark = std('#3a2416', { roughness: 0.8 });

  const brothUniforms = {
    uTime: { value: 0 },
    uSplash: { value: 0 },
    uNight: { value: 0.6 },
  };
  const brothMat = new THREE.ShaderMaterial({
    uniforms: brothUniforms,
    vertexShader: BROTH_VERT,
    fragmentShader: BROTH_FRAG,
    toneMapped: true,
  });

  /* ---------------- table + pot ---------------- */
  const tableGeoms = [
    cyl(1.2, 1.28, 0.16, 56, 0, 0.08, 0),
  ];
  // table apron / carved skirt
  tableGeoms.push(cyl(1.02, 1.1, 0.1, 56, 0, 0.21, 0));
  const tableMesh = new THREE.Mesh(mergeAll(tableGeoms), stoneMat);
  tableMesh.castShadow = true;
  tableMesh.receiveShadow = true;
  group.add(tableMesh);

  const woodTop = new THREE.Mesh(mergeAll([
    cyl(1.18, 1.18, 0.04, 56, 0, 0.68, 0),
    cyl(1.08, 1.08, 0.03, 56, 0, 0.715, 0),
  ]), woodMat);
  woodTop.castShadow = true;
  woodTop.receiveShadow = true;
  group.add(woodTop);

  // pot body: outer copper shell + inner dark wall + rim + handles
  const potWallOut = new THREE.CylinderGeometry(0.91, 0.82, 0.31, 64, 1, true);
  potWallOut.translate(0, 0.85, 0);
  const potWallIn = new THREE.CylinderGeometry(0.885, 0.8, 0.3, 64, 1, true);
  potWallIn.scale(-1, 1, 1); // flip normals to face inward
  potWallIn.translate(0, 0.862, 0);
  const potMesh = new THREE.Mesh(mergeAll([potWallOut, potWallIn]), copperMat);
  potMesh.castShadow = true;
  group.add(potMesh);
  // dark inner pot floor
  const potBottom = new THREE.Mesh(new THREE.CircleGeometry(0.9, 56).rotateX(-Math.PI / 2).translate(0, 0.72, 0), std('#2c1810', { roughness: 0.8 }));
  group.add(potBottom);

  const brassGeoms = [];
  // rim torus
  brassGeoms.push(new THREE.TorusGeometry(0.905, 0.042, 10, 72).rotateX(Math.PI / 2).translate(0, 1.0, 0));
  // decorative bands around the pot
  brassGeoms.push(new THREE.TorusGeometry(0.862, 0.014, 6, 64).rotateX(Math.PI / 2).translate(0, 0.83, 0));
  brassGeoms.push(new THREE.TorusGeometry(0.888, 0.012, 6, 64).rotateX(Math.PI / 2).translate(0, 0.92, 0));
  // embossed medallions around the belly
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * TAU;
    const d = cyl(0.038, 0.038, 0.018, 8, 0, 0, 0);
    d.rotateX(Math.PI / 2);
    d.rotateY(-a + Math.PI / 2);
    d.translate(Math.cos(a) * 0.868, 0.87, Math.sin(a) * 0.868);
    brassGeoms.push(d);
  }
  // handles
  for (const s of [-1, 1]) {
    const hd = new THREE.TorusGeometry(0.095, 0.026, 8, 22, Math.PI);
    hd.rotateZ(s > 0 ? -Math.PI / 2 : Math.PI / 2);
    hd.translate(s * 0.93, 0.99, 0);
    brassGeoms.push(hd);
  }
  // nine-grid divider bars (clipped to the circular pot)
  const halfChord = Math.sqrt(0.885 * 0.885 - 0.3 * 0.3);
  for (const o of [-0.3, 0.3]) {
    brassGeoms.push(box(halfChord * 2, 0.2, 0.032, 0, 0.955, o));
    brassGeoms.push(box(0.032, 0.2, halfChord * 2, o, 0.955, 0));
  }
  // outer ring frame of the grid
  brassGeoms.push(new THREE.TorusGeometry(0.878, 0.018, 6, 64).rotateX(Math.PI / 2).translate(0, 0.99, 0));
  const brassMesh = new THREE.Mesh(mergeAll(brassGeoms), brassMat);
  brassMesh.castShadow = true;
  group.add(brassMesh);

  /* ---------------- glowing broth ---------------- */
  const broth = new THREE.Mesh(new THREE.CircleGeometry(0.88, 72).rotateX(-Math.PI / 2), brothMat);
  broth.position.y = 1.025;
  broth.renderOrder = 1;
  group.add(broth);
  // warm glow ring spilling around the pot
  const glowRing = new THREE.Mesh(
    new THREE.RingGeometry(0.92, 1.5, 64).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({
      color: '#ff7a2a', transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false,
    }),
  );
  glowRing.position.y = 0.725;
  glowRing.renderOrder = 2;
  group.add(glowRing);

  /* ---------------- ingredients in the nine cells ---------------- */
  const ingMats = {
    red: std('#d3260f', { roughness: 0.32, metalness: 0.05, emissive: '#7a1404', emissiveIntensity: 0.25 }),
    green: std('#63b03a', { roughness: 0.55 }),
    greenDark: std('#2f6e35', { roughness: 0.6 }),
    tofu: std('#f2e4c0', { roughness: 0.65 }),
    meat: std('#b98262', { roughness: 0.6 }),
    lotus: std('#ecd9a8', { roughness: 0.6 }),
    corn: std('#f4c63c', { roughness: 0.5 }),
    mushroom: std('#7c5a3b', { roughness: 0.75 }),
    shrimp: std('#f28c5c', { roughness: 0.45, emissive: '#7a2a0c', emissiveIntensity: 0.15 }),
    pepper: std('#3c1d12', { roughness: 0.7 }),
    chili: std('#b0141a', { roughness: 0.35, emissive: '#5a0808', emissiveIntensity: 0.2 }),
    oil: std('#f5a623', { roughness: 0.25, emissive: '#b56a00', emissiveIntensity: 0.2 }),
  };
  ctx.mood.registerEmissive(ingMats.red, { day: 0.25, night: 0.75, curve: 1.2 });
  ctx.mood.registerEmissive(ingMats.chili, { day: 0.2, night: 0.7, curve: 1.2 });
  ctx.mood.registerEmissive(ingMats.oil, { day: 0.2, night: 0.6, curve: 1.2 });

  const ing = {};
  for (const k of Object.keys(ingMats)) ing[k] = [];
  const oy = 1.035;
  const add = (key, geo) => ing[key].push(geo);

  // helper: chilli pepper = two small tapered segments
  const chilli = (x, z, rot = 0, s = 1) => {
    const g = cyl(0.012 * s, 0.03 * s, 0.13 * s, 6, 0, 0, 0);
    g.rotateZ(1.35);
    g.rotateY(rot);
    g.translate(x, oy + 0.02, z);
    add('red', g);
    const stem = cyl(0.006 * s, 0.008 * s, 0.035 * s, 5, 0, 0, 0);
    stem.rotateZ(1.35);
    stem.rotateY(rot);
    stem.translate(x - Math.cos(rot) * 0.07 * s, oy + 0.02, z + Math.sin(rot) * 0.07 * s);
    add('greenDark', stem);
  };
  const scallion = (x, z, n = 6, spread = 0.1) => {
    for (let i = 0; i < n; i++) {
      const a = rng() * TAU, rr = rng() * spread;
      const g = new THREE.TorusGeometry(0.018, 0.007, 4, 8).rotateX(Math.PI / 2);
      g.translate(x + Math.cos(a) * rr, oy + 0.004, z + Math.sin(a) * rr);
      add('green', g);
    }
  };
  const tofuCube = (x, z, s = 0.075) => {
    add('tofu', box(s, s * 0.7, s, x, oy + s * 0.25, z, rng() * 1.5));
  };
  const meatball = (x, z, s = 0.045) => add('meat', sphere(s, 8, 6, x, oy + s * 0.5, z));
  const lotus = (x, z, s = 0.07) => {
    add('lotus', cyl(s, s, 0.022, 10, x, oy + 0.012, z));
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * TAU;
      add('pepper', cyl(0.008, 0.008, 0.026, 5, x + Math.cos(a) * s * 0.42, oy + 0.014, z + Math.sin(a) * s * 0.42));
    }
  };
  const corn = (x, z) => {
    for (const [dx, dz, r] of [[0, 0, 0.3], [0.075, 0.03, 1.2], [-0.02, -0.07, 2.2]]) {
      const g = cyl(0.03, 0.034, 0.085, 8, 0, 0, 0);
      g.rotateZ(1.5);
      g.rotateY(r);
      g.translate(x + dx, oy + 0.03, z + dz);
      add('corn', g);
    }
  };
  const mushroom = (x, z) => {
    add('mushroom', cyl(0.018, 0.022, 0.04, 6, x, oy + 0.025, z));
    const cap = sphere(0.055, 10, 6, x, oy + 0.055, z);
    cap.scale(1, 0.5, 1);
    add('mushroom', cap);
    add('tofu', cyl(0.022, 0.022, 0.006, 6, x, oy + 0.083, z));
  };
  const shrimp = (x, z, rot = 0) => {
    const body = new THREE.TorusGeometry(0.05, 0.02, 5, 10, Math.PI * 1.25);
    body.rotateX(Math.PI / 2);
    body.rotateY(rot);
    body.translate(x - 0.03, oy + 0.025, z);
    add('shrimp', body);
    add('red', sphere(0.024, 6, 5, x + 0.022, oy + 0.028, z + 0.01));
    const tail = new THREE.ConeGeometry(0.03, 0.055, 5);
    tail.rotateZ(-1.2);
    tail.translate(x - 0.095, oy + 0.03, z);
    add('shrimp', tail);
  };
  const greens = (x, z) => {
    for (let i = 0; i < 3; i++) {
      const g = box(0.095, 0.012, 0.06, x + (rng() - 0.5) * 0.1, oy + 0.02 + i * 0.012, z + (rng() - 0.5) * 0.1, rng() * TAU);
      add('greenDark', g);
      add('green', box(0.05, 0.014, 0.04, x + (rng() - 0.5) * 0.14, oy + 0.03 + i * 0.012, z + (rng() - 0.5) * 0.14, rng() * TAU));
    }
  };
  const oilDollop = (x, z, s = 0.05) => add('oil', sphere(s, 8, 6, x, oy + 0.006, z).scale(1, 0.22, 1));

  // cell centres: (-0.6,0,0.6) in x & z
  const C = [-0.6, 0, 0.6];
  // [-0.6,-0.6] chillies + peppercorns
  chilli(-0.66, -0.62, 0.3, 1.1); chilli(-0.55, -0.56, -0.8, 1.0); chilli(-0.64, -0.5, 1.7, 0.9);
  scallion(-0.6, -0.6, 5, 0.11); oilDollop(-0.56, -0.64);
  // [0,-0.6] meatballs + peppercorns
  meatball(-0.05, -0.62, 0.048); meatball(0.05, -0.57, 0.042); meatball(-0.01, -0.53, 0.036);
  for (let i = 0; i < 8; i++) add('pepper', sphere(0.012, 5, 4, -0.05 + rng() * 0.12, oy + 0.01, -0.66 + rng() * 0.12));
  scallion(-0.02, -0.63, 4, 0.08);
  // [0.6,-0.6] tofu
  tofuCube(0.56, -0.64, 0.08); tofuCube(0.65, -0.58, 0.075); tofuCube(0.58, -0.53, 0.07); tofuCube(0.67, -0.66, 0.065);
  scallion(0.6, -0.6, 5, 0.1);
  // [-0.6,0] mushrooms
  mushroom(-0.63, -0.05); mushroom(-0.55, 0.04); mushroom(-0.67, 0.06);
  scallion(-0.58, 0.0, 4, 0.08);
  // [0,0] centre: chilli oil pool + scallions + a big ladling chilli
  oilDollop(0.0, 0.0, 0.075); oilDollop(0.06, 0.05, 0.05); oilDollop(-0.07, 0.03, 0.045);
  chilli(-0.02, -0.02, 0.8, 1.15); chilli(0.05, -0.04, -1.3, 1.0);
  scallion(0.0, 0.0, 8, 0.13);
  // [0.6,0] greens
  greens(0.6, 0.0);
  // [-0.6,0.6] lotus root + corn
  lotus(-0.63, 0.6, 0.075); lotus(-0.54, 0.66, 0.062); corn(-0.64, 0.52); scallion(-0.58, 0.62, 4, 0.1);
  // [0,0.6] shrimp
  shrimp(0.02, 0.58, 0.4); shrimp(-0.04, 0.66, 2.2); oilDollop(0.03, 0.63);
  scallion(0.0, 0.6, 4, 0.1);
  // [0.6,0.6] lotus + chilli + corn
  lotus(0.62, 0.6, 0.07); chilli(0.56, 0.66, 2.4, 1.0); corn(0.66, 0.52); scallion(0.6, 0.6, 4, 0.09);
  // floating peppercorns & sesame across the pot
  for (let i = 0; i < 40; i++) {
    const a = rng() * TAU, rr = Math.sqrt(rng()) * 0.8;
    add(rng() > 0.5 ? 'pepper' : 'tofu', sphere(0.008 + rng() * 0.004, 4, 3, Math.cos(a) * rr, oy + 0.008, Math.sin(a) * rr));
  }

  const ingGroup = new THREE.Group();
  for (const [key, geoms] of Object.entries(ing)) {
    if (!geoms.length) continue;
    const mesh = new THREE.Mesh(mergeAll(geoms), ingMats[key]);
    ingGroup.add(mesh);
  }
  group.add(ingGroup);

  // ladle resting on the rim
  const ladle = new THREE.Group();
  const ladleBowl = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 8, 0, TAU, Math.PI / 2, Math.PI / 2), brassMat);
  ladleBowl.scale.y = 0.8;
  ladle.add(ladleBowl);
  const ladleHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.014, 0.62, 8), woodDark);
  ladleHandle.rotation.z = 0.95;
  ladleHandle.position.set(0.24, 0.13, 0);
  ladle.add(ladleHandle);
  ladle.position.set(0.62, 1.06, -0.72);
  ladle.rotation.y = -0.8;
  group.add(ladle);

  // chopsticks resting across one cell corner
  const stickGeoms = [];
  for (const [dx, dz] of [[0, 0.012], [0, -0.012]]) {
    const g = box(0.72, 0.014, 0.014, 0, 0, 0);
    g.rotateY(0.42);
    g.rotateZ(-0.05);
    g.translate(0.42 + dx, 1.095, 0.62 + dz);
    stickGeoms.push(g);
  }
  group.add(new THREE.Mesh(mergeAll(stickGeoms), woodDark));

  /* ---------------- plates & bowls on the rim ---------------- */
  const plateGeoms = [];
  const foodGeoms = { /* per material key */ };
  for (const k of ['red', 'green', 'tofu', 'meat', 'lotus', 'mushroom']) foodGeoms[k] = [];
  const plateAngles = [0.35, 1.15, 1.95, 2.75, 3.55, 4.35, 5.15, 5.95];
  plateAngles.forEach((a, idx) => {
    const px = Math.cos(a) * 1.02, pz = Math.sin(a) * 1.02;
    plateGeoms.push(cyl(0.11, 0.085, 0.016, 16, px, 0.702, pz));
    plateGeoms.push(cyl(0.092, 0.092, 0.008, 16, px, 0.711, pz));
    // contents
    const kind = idx % 6;
    for (let k = 0; k < 7; k++) {
      const aa = rng() * TAU, rr = rng() * 0.055;
      const fx = px + Math.cos(aa) * rr, fz = pz + Math.sin(aa) * rr;
      if (kind === 0) foodGeoms.red.push(box(0.07, 0.012, 0.04, fx, 0.73, fz, rng() * TAU));
      else if (kind === 1) foodGeoms.tofu.push(box(0.035, 0.03, 0.035, fx, 0.73, fz, rng() * TAU));
      else if (kind === 2) foodGeoms.meat.push(sphere(0.022, 6, 5, fx, 0.73, fz));
      else if (kind === 3) foodGeoms.lotus.push(cyl(0.05, 0.05, 0.012, 8, fx, 0.722, fz));
      else if (kind === 4) foodGeoms.green.push(cyl(0.03, 0.035, 0.02, 6, fx, 0.728, fz));
      else foodGeoms.mushroom.push(sphere(0.02, 6, 5, fx, 0.728, fz));
    }
  });
  const plateMesh = new THREE.Mesh(mergeAll(plateGeoms), std('#ece3d2', { roughness: 0.35, metalness: 0.05 }));
  plateMesh.castShadow = true;
  group.add(plateMesh);
  for (const [key, geoms] of Object.entries(foodGeoms)) {
    if (!geoms.length) continue;
    group.add(new THREE.Mesh(mergeAll(geoms), ingMats[key]));
  }

  /* ---------------- stools + diners ---------------- */
  const stoolGeoms = [];
  const dinerColors = ['#d9483b', '#2f6f9e', '#3d8a5c', '#e0a03a', '#7a4e9e', '#e6e0d2', '#c24a7a', '#3a6c74'];
  const skinMat = std('#f0c49a', { roughness: 0.7 });
  const hairMat = std('#1e1714', { roughness: 0.8 });
  const pantsMat = std('#2a2f3a', { roughness: 0.8 });
  const chopMat = std('#d9b98a', { roughness: 0.6 });
  const seatR = 1.46;
  const seatAngles = [0.1, 0.65, 2.2, 2.85, 3.5, 4.15, 4.8, 5.45];
  const diners = [];
  const torsoGeo = new THREE.CapsuleGeometry(0.048, 0.085, 4, 10);
  const headGeo = new THREE.SphereGeometry(0.047, 12, 10);
  const hairGeo = new THREE.SphereGeometry(0.05, 12, 8, 0, TAU, 0, Math.PI * 0.58);
  const armGeo = new THREE.BoxGeometry(0.022, 0.13, 0.022);
  const legGeo = new THREE.BoxGeometry(0.036, 0.03, 0.17);
  const footGeo = new THREE.BoxGeometry(0.04, 0.06, 0.04);
  seatAngles.forEach((a, idx) => {
    const sx = Math.cos(a) * seatR, sz = Math.sin(a) * seatR;
    stoolGeoms.push(cyl(0.085, 0.095, 0.035, 12, sx, 0.185, sz));
    for (let k = 0; k < 3; k++) {
      const ka = (k / 3) * TAU + 0.4;
      stoolGeoms.push(box(0.022, 0.18, 0.022, sx + Math.cos(ka) * 0.065, 0.09, sz + Math.sin(ka) * 0.065));
    }
    // diner
    const d = new THREE.Group();
    d.position.set(sx, 0, sz);
    d.rotation.y = Math.atan2(-Math.cos(a), -Math.sin(a));
    const shirt = std(dinerColors[idx % dinerColors.length], { roughness: 0.82 });
    const torso = new THREE.Mesh(torsoGeo, shirt);
    torso.position.set(0, 0.31, -0.005);
    torso.rotation.x = 0.12;
    torso.castShadow = true;
    const head = new THREE.Mesh(headGeo, skinMat);
    head.position.set(0, 0.425, 0.02);
    const hair = new THREE.Mesh(hairGeo, hairMat);
    hair.position.set(0, 0.432, 0.012);
    hair.rotation.x = -0.25;
    // lap + legs (seated, pointing toward the pot)
    const lap = new THREE.Mesh(legGeo, pantsMat);
    lap.position.set(0, 0.2, 0.075);
    const shinL = new THREE.Mesh(footGeo, pantsMat);
    shinL.position.set(-0.045, 0.12, 0.16);
    const shinR = new THREE.Mesh(footGeo, pantsMat);
    shinR.position.set(0.045, 0.12, 0.16);
    // left arm resting on the table edge
    const armL = new THREE.Mesh(armGeo, shirt);
    armL.position.set(-0.075, 0.285, 0.075);
    armL.rotation.set(1.05, 0, 0.28);
    // right arm with chopsticks — pivots at the shoulder
    const armPivot = new THREE.Group();
    armPivot.position.set(0.072, 0.36, 0.015);
    const armR = new THREE.Mesh(armGeo, shirt);
    armR.position.set(0.02, -0.06, 0);
    armR.rotation.z = -0.3;
    armPivot.add(armR);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 6), skinMat);
    hand.position.set(0.04, -0.12, 0.0);
    armPivot.add(hand);
    const stickA = new THREE.Mesh(new THREE.BoxGeometry(0.007, 0.007, 0.2), chopMat);
    stickA.position.set(0.04, -0.125, 0.09);
    stickA.rotation.x = 0.38;
    armPivot.add(stickA);
    const stickB = stickA.clone();
    stickB.position.x = 0.052;
    stickB.rotation.x = 0.46;
    armPivot.add(stickB);
    d.add(torso, head, hair, lap, shinL, shinR, armL, armPivot);
    group.add(d);
    diners.push({ armPivot, head, torso, phase: rng() * TAU, seat: a });
  });
  const stoolMesh = new THREE.Mesh(mergeAll(stoolGeoms), woodDark);
  stoolMesh.castShadow = true;
  group.add(stoolMesh);

  /* ---------------- neon sign frame ---------------- */
  const frameGeoms = [];
  for (const px of [-0.36, 0.36]) frameGeoms.push(box(0.055, 2.15, 0.055, px, 1.075, 1.32));
  frameGeoms.push(box(0.86, 0.06, 0.07, 0, 2.13, 1.32));
  frameGeoms.push(box(0.86, 0.05, 0.06, 0, 1.18, 1.34));
  frameGeoms.push(box(0.36, 0.05, 0.05, -0.18, 1.9, 1.3));
  frameGeoms.push(box(0.36, 0.05, 0.05, 0.18, 1.9, 1.3));
  const frameMesh = new THREE.Mesh(mergeAll(frameGeoms), woodDark);
  frameMesh.castShadow = true;
  group.add(frameMesh);
  ctx.signs.addNeon('九宫格', 0.3 * HS, 1.13 * HS, H.x, baseY + 1.7 * HS, H.z + 1.36 * HS, 0);

  /* ---------------- lights / glows ---------------- */
  const glowSpots = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU + 0.2;
    const gx = Math.cos(a) * 1.1 * HS, gz = Math.sin(a) * 1.1 * HS;
    ctx.glows.push({
      x: H.x + gx, y: baseY + 0.5 * HS, z: H.z + gz, color: [1.0, 0.42, 0.16], size: 0.62 * HS, phase: rng() * 10, mode: 'lamp',
    });
    glowSpots.push([gx, gz]);
  }
  ctx.glows.push({ x: H.x, y: baseY + 1.42 * HS, z: H.z, color: [1.0, 0.5, 0.2], size: 1.5 * HS, phase: 0.4, mode: 'lamp' });
  ctx.glows.push({ x: H.x, y: baseY + 1.75 * HS, z: H.z + 1.46 * HS, color: [1.0, 0.42, 0.2], size: 1.25 * HS, phase: 2.0, mode: 'lamp' });

  // real point light for the pot (registered so the mood system can fade it)
  const potLight = new THREE.PointLight('#ff7a33', 0.0, 6.5, 1.8);
  potLight.position.set(H.x, baseY + 1.5, H.z + 0.2);
  ctx.scene.add(potLight);
  ctx.mood.registerPointLight(potLight, { day: 0.5, night: 2.1 });

  ctx.scene.add(group);
  addPick(ctx, new THREE.CylinderGeometry(1.26 * HS, 1.3 * HS, 1.15 * HS, 20), H.x, baseY + 0.8 * HS, H.z, 'hotpot');

  let splash = 0;
  const api = {
    group,
    center: new THREE.Vector3(H.x, baseY + 1.05 * HS, H.z),
    onSplash: null,
    /** make the broth roll & jump — called when the diner clicks the pot */
    trigger() {
      splash = 1;
      if (api.onSplash) api.onSplash(H.x, baseY + 1.1, H.z);
    },
    update(t, dt) {
      brothUniforms.uTime.value = t;
      brothUniforms.uNight.value = ctx.mood.n.night;
      splash = Math.max(0, splash - dt * 0.75);
      brothUniforms.uSplash.value = splash;
      ingGroup.rotation.y = Math.sin(t * 0.5) * 0.025;
      ingGroup.position.y = Math.sin(t * 2.2) * 0.0025;
      // diners dip their chopsticks in turn
      for (const d of diners) {
        const cyclePos = ((t * 0.42 + d.phase) % TAU);
        const dip = Math.max(0, Math.sin(cyclePos));
        d.armPivot.rotation.x = lerp(-0.75, 0.22, Math.pow(dip, 0.7));
        d.armPivot.rotation.z = lerp(0.12, -0.08, dip);
        d.head.position.y = 0.425 + Math.sin(t * 1.3 + d.phase) * 0.006;
        d.head.rotation.x = 0.1 + dip * 0.18;
        d.torso.rotation.x = 0.12 + dip * 0.06;
      }
    },
  };
  return api;
}
