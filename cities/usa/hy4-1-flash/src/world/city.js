import * as THREE from 'three';
import { StaticBatcher } from './batcher.js';
import {
  createMaterials, makeSignTexture, makeStripeTexture, makeFleurTexture, mulberry32, PALETTE,
} from './materials.js';
import {
  fp, fbox, buildWindow, buildDoor, buildBalcony, buildAwning, buildSign,
  buildStreetLamp, buildBench, buildPlanter, buildHydrant, makeTree,
} from './details.js';

const WATER_VERT = /* glsl */`
  uniform float uTime;
  varying vec2 vUv;
  varying vec3 vWorld;
  varying float vWave;
  void main() {
    vUv = uv;
    vec3 p = position;
    float w1 = sin(p.x * 0.55 + uTime * 1.25) * 0.065;
    float w2 = sin(p.y * 0.85 - uTime * 1.6 + p.x * 0.2) * 0.045;
    float w3 = sin((p.x + p.y) * 1.6 + uTime * 2.1) * 0.02;
    p.z += w1 + w2 + w3;
    vWave = w1 + w2 + w3;
    vec4 wp = modelMatrix * vec4(p, 1.0);
    vWorld = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const WATER_FRAG = /* glsl */`
  uniform float uTime;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform float uNight;
  varying vec2 vUv;
  varying vec3 vWorld;
  varying float vWave;

  float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  float noise(vec2 p){
    vec2 i=floor(p), f=fract(p);
    f=f*f*(3.0-2.0*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
               mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
  }

  void main() {
    vec2 p = vWorld.xz;
    float n1 = noise(p * 0.7 + vec2(uTime * 0.22, -uTime * 0.42));
    float n2 = noise(p * 1.8 + vec2(-uTime * 0.38, uTime * 0.28));
    float ripple = sin(p.y * 3.2 - uTime * 2.1 + n1 * 6.0 + p.x * 0.7) * 0.5 + 0.5;
    float swirl = n1 * 0.65 + n2 * 0.35;

    vec3 deep = mix(vec3(0.055, 0.125, 0.105), vec3(0.018, 0.045, 0.085), uNight);
    vec3 shallow = mix(vec3(0.13, 0.215, 0.165), vec3(0.045, 0.095, 0.13), uNight);
    vec3 col = mix(deep, shallow, swirl * 0.85 + vWave * 0.9);

    // warm sun glitter path
    vec3 viewDir = normalize(cameraPosition - vWorld);
    vec3 nrm = normalize(vec3(
      sin(p.x * 1.4 + uTime * 1.5) * 0.1,
      1.0,
      cos(p.y * 1.3 - uTime * 1.2) * 0.12
    ));
    vec3 h = normalize(uSunDir + viewDir);
    float spec = pow(max(dot(nrm, h), 0.0), 34.0) * (0.35 + 0.65 * ripple);
    col += uSunColor * spec * 0.62 * (1.0 - uNight * 0.72);

    // levee foam line near x=12
    float shore = 1.0 - smoothstep(0.0, 1.1, vWorld.x - 12.0);
    float foam = smoothstep(0.55, 0.85, sin(p.y * 6.0 + uTime * 2.0 + n2 * 4.0) * 0.5 + 0.5);
    col = mix(col, mix(vec3(0.78, 0.76, 0.66), vec3(0.35, 0.45, 0.5), uNight), shore * foam * 0.45);

    // subtle highlights
    col += vec3(0.045, 0.055, 0.04) * ripple * (1.0 - uNight);
    gl_FragColor = vec4(col, 0.97);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

function addBrassNameplate(b, mats, text, sub) {
  const tex = makeSignTexture(text, {
    bg: '#2d2419', fg: '#f2d28a', border: '#caa04e', sub,
    w: 768, h: 192, font: 'bold 74px Georgia, serif',
  });
  const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.45, metalness: 0.35 });
  b.box(mat, -8.5, -1.65, 22.68, 11.5, 2.1, 0.12);
  b.box(mats.brass, -8.5, -1.65, 22.62, 11.85, 2.38, 0.08);
  for (const s of [-1, 1]) {
    b.sphere(mats.brass, -8.5 + s * 5.75, -1.65, 22.76, 0.11);
  }
}

function buildTownhouse(b, o, mats, rand, lamps) {
  const {
    x, z, w, d, facing, floors = 3, color, roof = 'flat',
    shop = false, sign = '', awning = null, balconyFloors = [1, 2],
    seed = 0,
  } = o;
  const fh = 2.55;
  const gh = shop ? 3.05 : 2.75;
  const totalH = gh + (floors - 1) * fh;
  const alongX = facing === '+z' || facing === '-z';
  const bw = alongX ? w : d;
  const bd = alongX ? d : w;
  const wallMat = color || mats.stucco[Math.floor(rand() * mats.stucco.length)];
  const baseY = 0.12;

  // main mass
  fbox(b, facing, x, baseY, z, 0, totalH / 2, -bd / 2, bw, totalH, bd, wallMat);
  // foundation plinth
  fbox(b, facing, x, baseY, z, 0, 0.22, 0.03, bw + 0.06, 0.44, 0.12, mats.cream);
  // corner quoins
  for (const s of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      fbox(b, facing, x, baseY, z, s * (bw / 2 - 0.12), 0.6 + i * ((totalH - 0.8) / 6), 0.03, 0.24, 0.3, 0.09, mats.cream);
    }
  }
  // floor cornices
  for (let f = 1; f < floors; f++) {
    const y = gh + (f - 1) * fh;
    fbox(b, facing, x, baseY, z, 0, y, 0.08, bw + 0.16, 0.16, 0.2, mats.cream);
    fbox(b, facing, x, baseY, z, 0, y - 0.12, 0.05, bw + 0.08, 0.07, 0.12, mats.iron);
  }
  // top cornice
  fbox(b, facing, x, baseY, z, 0, totalH + 0.1, 0.14, bw + 0.32, 0.28, 0.32, mats.cream);
  fbox(b, facing, x, baseY, z, 0, totalH + 0.28, 0.12, bw + 0.16, 0.1, 0.22, mats.iron);

  // ground floor
  const bays = Math.max(2, Math.floor(bw / 2.4));
  const bayW = bw / bays;
  for (let i = 0; i < bays; i++) {
    const u = -bw / 2 + (i + 0.5) * bayW;
    if (shop && i === Math.floor(bays / 2)) {
      buildDoor(b, facing, x, baseY, z, u, 1.28, mats, mats.ironGreen);
    } else if (shop) {
      fbox(b, facing, x, baseY, z, u, 1.45, 0.05, bayW - 0.42, 2.05, 0.1, mats.ironGreen);
      fbox(b, facing, x, baseY, z, u, 1.45, 0.1, bayW - 0.58, 1.9, 0.05, mats.glass);
      fbox(b, facing, x, baseY, z, u, 1.45, 0.14, 0.05, 1.9, 0.05, mats.cream);
    } else {
      if (i === Math.floor(bays / 2)) buildDoor(b, facing, x, baseY, z, u, 1.28, mats);
      else buildWindow(b, facing, x, baseY, z, u, 1.5, 0.95, 1.55, mats, { shutters: false });
      // iron security grille
      fbox(b, facing, x, baseY, z, u, 1.45, 0.18, 1.25, 1.8, 0.05, mats.iron);
    }
  }

  if (shop) {
    const stripeMat = awning || mats.awnings[Math.floor(rand() * mats.awnings.length)];
    buildAwning(b, facing, x, baseY, z, 0, 2.95, bw - 0.3, 1.35, stripeMat, mats);
    if (sign) {
      buildSign(b, facing, x, baseY, z, 0, 3.62, sign, {
        w: Math.min(bw - 0.4, 5.4), h: 0.78, n: 0.14,
        sign: { bg: ['#254036', '#5b2a2b', '#2b3347'][seed % 3], fg: '#f7e7bd' },
      });
    }
  }

  // upper floors
  for (let f = 1; f < floors; f++) {
    const floorY = baseY + gh + (f - 1) * fh;
    const lit = rand() < 0.42;
    for (let i = 0; i < bays; i++) {
      const u = -bw / 2 + (i + 0.5) * bayW;
      const winH = 1.78;
      const winY = floorY + fh * 0.52;
      buildWindow(b, facing, x, baseY, z, u, winY, Math.min(1.05, bayW * 0.45), winH, mats, {
        shutters: rand() < 0.55,
        lit: lit && rand() < 0.75,
      });
      // french door to balcony
      if (balconyFloors.includes(f)) {
        fbox(b, facing, x, baseY, z, u, winY - 0.02, 0.08, Math.min(1.15, bayW * 0.48), 1.95, 0.06, lit ? mats.litWindow : mats.glass);
      }
    }
    if (balconyFloors.includes(f)) {
      buildBalcony(b, facing, x, floorY, z, bw - 0.18, 0.92, mats);
      // hanging flower basket & Mardi Gras beads occasionally
      if (rand() < 0.65) {
        const u = (rand() - 0.5) * (bw - 1.2);
        const [px, py, pz] = fp(facing, x, floorY, z, u, 0.15, 0.86);
        b.box(mats.iron, px, py + 0.22, pz, 0.03, 0.44, 0.03);
        b.sphere(mats.terracottaPot, px, py - 0.04, pz, 0.2, 0.12, 0.2);
        b.sphere(rand() < 0.5 ? mats.pink : mats.leafMid, px, py - 0.16, pz, 0.22, 0.14, 0.22);
      }
      if (rand() < 0.35) {
        for (let k = 0; k < 3; k++) {
          const c = mats.mardiGras[k];
          const u = -bw / 2 + 0.6 + k * 0.13;
          for (let s = 0; s < 6; s++) {
            const [px, py, pz] = fp(facing, x, floorY, z, u + s * 0.06, 0.82 - Math.sin((s / 5) * Math.PI) * 0.3, 0.96);
            b.sphere(c, px, py, pz, 0.055);
          }
        }
      }
    }
  }

  // roof
  const roofY = baseY + totalH + 0.3;
  if (roof === 'mansard') {
    fbox(b, facing, x, 0, z, 0, roofY + 0.55, -bd / 2, bw - 0.15, 1.1, bd - 0.15, mats.slate);
    fbox(b, facing, x, 0, z, 0, roofY + 1.12, -bd / 2, bw - 0.5, 0.08, bd - 0.5, mats.tin);
    for (let i = 0; i < bays; i++) {
      const u = -bw / 2 + (i + 0.5) * bayW;
      fbox(b, facing, x, 0, z, u, roofY + 0.55, 0.06, 0.62, 0.78, 0.12, mats.cream);
      fbox(b, facing, x, 0, z, u, roofY + 0.55, 0.14, 0.42, 0.56, 0.06, mats.litWindow);
      fbox(b, facing, x, 0, z, u, roofY + 1.0, 0.12, 0.72, 0.14, 0.24, mats.tin);
    }
  } else if (roof === 'gable') {
    // sloped roof using rotated boxes
    fbox(b, facing, x, 0, z, 0, roofY + 0.65, -bd * 0.28, bw + 0.15, 0.14, bd * 0.62, mats.slate, 0.42);
    fbox(b, facing, x, 0, z, 0, roofY + 0.65, -bd * 0.72, bw + 0.15, 0.14, bd * 0.62, mats.slate, -0.42);
  } else {
    // parapet with crenellated center & tar roof
    fbox(b, facing, x, 0, z, 0, roofY + 0.02, -bd / 2, bw - 0.2, 0.08, bd - 0.2, mats.slate);
    fbox(b, facing, x, 0, z, 0, roofY + 0.28, 0, bw + 0.14, 0.6, 0.22, wallMat);
    fbox(b, facing, x, 0, z, 0, roofY + 0.6, 0, bw + 0.2, 0.1, 0.28, mats.cream);
  }
  // rear facade detail so every angle of the diorama looks lived-in
  const backFacing = { '+z': '-z', '-z': '+z', '+x': '-x', '-x': '+x' }[facing];
  const [bx, , bz] = fp(facing, x, 0, z, 0, 0, -bd);
  fbox(b, backFacing, bx, baseY, bz, 0, totalH + 0.1, 0.08, bw + 0.2, 0.2, 0.2, mats.cream);
  for (let f = 0; f < floors; f++) {
    const floorY = baseY + (f === 0 ? 0 : gh + (f - 1) * fh);
    const yCenter = floorY + (f === 0 ? 1.45 : fh * 0.52);
    for (let i = 0; i < bays; i++) {
      const u = -bw / 2 + (i + 0.5) * bayW;
      buildWindow(b, backFacing, bx, 0, bz, u, yCenter, Math.min(0.9, bayW * 0.4), f === 0 ? 1.45 : 1.65, mats, {
        shutters: f > 0 && rand() < 0.35,
        lit: rand() < 0.3,
      });
    }
    if (f > 0) fbox(b, backFacing, bx, baseY, bz, 0, floorY, 0.06, bw + 0.08, 0.12, 0.14, mats.cream);
  }
  // chimney
  const [cx, , cz] = fp(facing, x, 0, z, (rand() - 0.5) * (bw - 1), roofY + 0.85, -bd * 0.55);
  b.box(mats.brick2, cx, roofY + 0.85, cz, 0.58, 1.7, 0.58);
  b.box(mats.cream, cx, roofY + 1.72, cz, 0.72, 0.12, 0.72);
}

function buildCathedral(b, mats) {
  const cx = -6, cz = -13.3, base = 0.12;
  const white = mats.cream;
  // main nave
  b.box(white, cx, base + 3.4, cz, 9.2, 6.8, 6.4);
  b.box(mats.slate, cx, base + 7.05, cz, 9.6, 0.42, 6.8);
  // side aisle roofs
  for (const s of [-1, 1]) {
    b.box(white, cx + s * 5.1, base + 2.4, cz + 0.4, 1.7, 4.8, 5.4);
    b.box(mats.slate, cx + s * 5.1, base + 4.95, cz + 0.4, 1.9, 0.3, 5.6);
    // arched side windows
    for (let i = -1; i <= 1; i++) {
      b.box(mats.glass, cx + s * 5.96, base + 2.75, cz + 0.4 + i * 1.55, 0.08, 2.0, 0.85);
      b.box(white, cx + s * 6.0, base + 2.75, cz + 0.4 + i * 1.55, 0.06, 0.06, 0.95);
      b.box(white, cx + s * 6.0, base + 1.72, cz + 0.4 + i * 1.55, 0.14, 0.12, 1.05);
    }
  }
  // facade projection
  const fz = cz + 3.2;
  b.box(white, cx, base + 4.2, fz - 0.25, 6.4, 8.4, 0.9);
  // pilasters
  for (const u of [-3.05, -1.95, 1.95, 3.05]) {
    b.box(white, cx + u, base + 4.2, fz + 0.26, 0.42, 8.4, 0.28);
    b.box(white, cx + u, base + 8.3, fz + 0.3, 0.58, 0.28, 0.4);
  }
  // three arched portals
  for (const u of [-1.95, 0, 1.95]) {
    b.box(mats.wood, cx + u, base + 1.35, fz + 0.24, 1.25, 2.7, 0.12);
    b.box(mats.brass, cx + u + 0.42, base + 1.2, fz + 0.32, 0.09, 0.09, 0.08);
    b.box(white, cx + u, base + 2.82, fz + 0.28, 1.5, 0.22, 0.2);
    // arch crown
    b.cyl(white, cx + u, base + 2.82, fz + 0.28, 0.75, 0.75, 0.16, Math.PI / 2, 0, 0, 12);
  }
  // facade rose/clock window
  b.cyl(mats.glass, cx, base + 5.35, fz + 0.25, 0.92, 0.92, 0.1, Math.PI / 2, 0, 0, 16);
  b.cyl(white, cx, base + 5.35, fz + 0.31, 1.05, 1.05, 0.08, Math.PI / 2, 0, 0, 16);
  b.cyl(mats.cream, cx, base + 5.35, fz + 0.36, 0.82, 0.82, 0.06, Math.PI / 2, 0, 0, 16);
  b.box(mats.iron, cx, base + 5.35, fz + 0.4, 0.06, 0.52, 0.05);
  b.box(mats.iron, cx + 0.2, base + 5.4, fz + 0.4, 0.38, 0.06, 0.05);
  for (const u of [-1.85, 1.85]) {
    b.box(mats.litWindow, cx + u, base + 5.4, fz + 0.25, 0.85, 1.65, 0.08);
    b.box(white, cx + u, base + 5.4, fz + 0.3, 0.06, 1.65, 0.07);
  }
  // triangular pediment
  b.box(white, cx, base + 8.6, fz + 0.1, 7.0, 0.32, 0.9);
  for (let i = 0; i < 6; i++) {
    const w = 6.4 - i * 1.02;
    b.box(white, cx, base + 8.85 + i * 0.32, fz + 0.1, w, 0.34, 0.82);
  }
  // balustrade along facade roof
  for (let i = -8; i <= 8; i++) {
    b.box(white, cx + i * 0.38, base + 8.8, fz + 0.45, 0.1, 0.55, 0.1);
  }
  b.box(white, cx, base + 9.1, fz + 0.45, 6.6, 0.12, 0.16);

  // central spire with clock
  const scy = base + 9.0;
  b.box(white, cx, scy + 1.3, cz + 1.1, 2.5, 2.6, 2.5);
  b.box(white, cx, scy + 2.65, cz + 1.1, 2.85, 0.24, 2.85);
  for (const s of [-1, 1]) {
    b.box(mats.glass, cx + s * 1.27, scy + 1.35, cz + 1.1, 0.08, 1.25, 0.8);
  }
  b.cyl(mats.cream, cx, scy + 1.55, cz + 2.37, 0.55, 0.55, 0.08, Math.PI / 2, 0, 0, 16);
  b.cyl(mats.iron, cx, scy + 1.55, cz + 2.42, 0.42, 0.42, 0.04, Math.PI / 2, 0, 0, 16);
  b.box(mats.cream, cx, scy + 1.65, cz + 2.45, 0.05, 0.32, 0.04);
  b.box(mats.cream, cx + 0.14, scy + 1.62, cz + 2.45, 0.28, 0.05, 0.04);
  b.cyl(white, cx, scy + 4.35, cz + 1.1, 0.08, 1.42, 3.4, 0, 0, 0, 8);
  b.cyl(mats.tin, cx, scy + 6.1, cz + 1.1, 0.03, 0.34, 0.7, 0, 0, 0, 8);
  b.cyl(mats.brass, cx, scy + 6.55, cz + 1.1, 0.035, 0.035, 0.45, 0, 0, 0, 8);
  b.box(mats.brass, cx, scy + 6.65, cz + 1.1, 0.42, 0.05, 0.05);

  // two flanking spires
  for (const s of [-1, 1]) {
    const sx = cx + s * 3.65;
    b.box(white, sx, base + 5.2, fz - 0.1, 1.55, 2.4, 1.55);
    b.box(white, sx, base + 6.45, fz - 0.1, 1.8, 0.2, 1.8);
    b.cyl(white, sx, base + 7.9, fz - 0.1, 0.05, 0.92, 2.8, 0, 0, 0, 8);
    b.cyl(mats.brass, sx, base + 9.5, fz - 0.1, 0.025, 0.025, 0.55, 0, 0, 0, 8);
    b.box(mats.brass, sx, base + 9.6, fz - 0.1, 0.32, 0.04, 0.04);
  }
  // steps
  for (let i = 0; i < 3; i++) {
    b.box(mats.flagstone, cx, base - 0.04 + i * 0.07, fz + 0.65 + (2 - i) * 0.32, 7.2 + i * 0.4, 0.12, 0.36);
  }
}

function buildPontalba(b, mats, side, rand) {
  // side = -1 (west, facing +x) or +1 (east, facing -x)
  const facing = side < 0 ? '+x' : '-x';
  const frontX = side < 0 ? -13.3 : 1.3;
  const x = frontX;
  const z0 = -9, z1 = 5, len = z1 - z0, zc = (z0 + z1) / 2;
  const bw = len, bd = 2.2;
  const base = 0.12, gh = 3.0, fh = 2.5, floors = 3;
  const totalH = gh + (floors - 1) * fh;
  const red = mats.brick;

  fbox(b, facing, x, base, zc, 0, totalH / 2, -bd / 2, bw, totalH, bd, red);
  // cream string courses
  for (let f = 1; f < floors; f++) {
    const y = gh + (f - 1) * fh;
    fbox(b, facing, x, base, zc, 0, y, 0.06, bw + 0.1, 0.16, 0.2, mats.cream);
  }
  fbox(b, facing, x, base, zc, 0, totalH + 0.1, 0.1, bw + 0.22, 0.24, 0.26, mats.cream);
  // ground floor arched doorways + shops
  const bays = 7;
  const bayW = bw / bays;
  for (let i = 0; i < bays; i++) {
    const u = -bw / 2 + (i + 0.5) * bayW;
    if (i % 2 === 0) {
      buildDoor(b, facing, x, base, zc, u, 1.3, mats, i % 4 === 0 ? mats.ironGreen : mats.wood);
    } else {
      fbox(b, facing, x, base, zc, u, 1.45, 0.05, bayW - 0.5, 2.0, 0.1, mats.ironGreen);
      fbox(b, facing, x, base, zc, u, 1.45, 0.1, bayW - 0.65, 1.85, 0.05, mats.glass);
    }
    // upper floors
    for (let f = 1; f < floors; f++) {
      const fy = base + gh + (f - 1) * fh;
      const lit = rand() < 0.4;
      buildWindow(b, facing, x, 0, zc, u, fy + fh * 0.5, 1.0, 1.72, mats, { shutters: false, lit });
      fbox(b, facing, x, 0, zc, u, fy + fh * 0.46, 0.07, 1.15, 1.9, 0.06, lit ? mats.litWindow : mats.glass);
    }
  }
  // continuous ornate iron balconies on 2nd & 3rd floors
  for (const f of [1, 2]) {
    buildBalcony(b, facing, x, base + gh + (f - 1) * fh, zc, bw - 0.2, 1.05, mats, { color: mats.iron });
  }
  // mansard roof with dormers
  const ry = base + totalH + 0.25;
  fbox(b, facing, x, 0, zc, 0, ry + 0.6, -bd / 2, bw - 0.15, 1.2, bd - 0.15, mats.slate);
  fbox(b, facing, x, 0, zc, 0, ry + 1.24, -bd / 2, bw - 0.5, 0.08, bd - 0.5, mats.tin);
  for (let i = 0; i < bays; i++) {
    const u = -bw / 2 + (i + 0.5) * bayW;
    fbox(b, facing, x, 0, zc, u, ry + 0.6, 0.1, 0.7, 0.85, 0.14, mats.cream);
    fbox(b, facing, x, 0, zc, u, ry + 0.6, 0.18, 0.48, 0.62, 0.06, mats.litWindow);
    fbox(b, facing, x, 0, zc, u, ry + 1.06, 0.12, 0.85, 0.14, 0.28, mats.tin);
  }
  // end pilasters
  for (const s of [-1, 1]) {
    fbox(b, facing, x, base, zc, s * (bw / 2 - 0.2), totalH / 2, 0.05, 0.4, totalH, 0.14, mats.cream);
  }
  // rear facade detail
  const backFacing = side < 0 ? '-x' : '+x';
  const bx = frontX + side * bd;
  fbox(b, backFacing, bx, base, zc, 0, totalH + 0.22, 0.08, bw + 0.2, 0.2, 0.2, mats.cream);
  for (let i = 0; i < bays; i++) {
    const u = -bw / 2 + (i + 0.5) * bayW;
    for (let f = 0; f < floors; f++) {
      const fy = base + (f === 0 ? 0 : gh + (f - 1) * fh);
      buildWindow(b, backFacing, bx, 0, zc, u, fy + (f === 0 ? 1.45 : fh * 0.52), 0.9, f === 0 ? 1.5 : 1.65, mats, {
        shutters: false, lit: rand() < 0.35,
      });
    }
  }
  for (let f = 1; f < floors; f++) {
    fbox(b, backFacing, bx, base, zc, 0, gh + (f - 1) * fh, 0.06, bw + 0.1, 0.14, 0.14, mats.cream);
  }
}

function buildCabildo(b, mats, x, z, rand) {
  const base = 0.12;
  b.box(mats.cream, x, base + 3.0, z, 5.2, 6.0, 5.0);
  b.box(mats.slate, x, base + 6.2, z, 5.5, 0.45, 5.3);
  b.box(mats.cream, x, base + 6.65, z, 4.6, 0.5, 4.4);
  b.box(mats.tin, x, base + 6.95, z, 4.9, 0.16, 4.7);
  // arcade facing square (+z)
  const fz = z + 2.5;
  for (let i = -1; i <= 1; i++) {
    const u = x + i * 1.55;
    b.box(mats.glass, u, base + 1.45, fz + 0.02, 1.1, 2.15, 0.08);
    b.box(mats.iron, u, base + 1.45, fz + 0.08, 1.3, 2.35, 0.06);
    b.cyl(mats.cream, u, base + 1.45, fz + 0.1, 0.7, 0.7, 0.14, Math.PI / 2, 0, 0, 10);
  }
  for (const s of [-2, -1, 0, 1, 2]) {
    b.box(mats.cream, x + s * 1.3, base + 1.45, fz + 0.14, 0.24, 2.9, 0.24);
  }
  b.box(mats.cream, x, base + 2.95, fz + 0.15, 5.3, 0.22, 0.3);
  // upper windows + balcony
  for (const u of [-1.55, 0, 1.55]) {
    buildWindow(b, '+z', x, 0, fz, u, 4.55, 1.0, 1.7, mats, { shutters: false });
    fbox(b, '+z', x, 0, fz, u, 4.5, 0.07, 1.12, 1.9, 0.05, mats.glass);
  }
  buildBalcony(b, '+z', x, base + 3.1, fz, 5.0, 1.0, mats);
  // rear & side facade windows
  const bz = z - 2.5;
  for (const u of [-1.55, 0, 1.55]) {
    for (const fy of [1.55, 4.55]) {
      buildWindow(b, '-z', x, 0, bz, u, fy, 0.9, 1.65, mats, { shutters: false, lit: rand() < 0.3 });
    }
  }
  fbox(b, '-z', x, base, bz, 0, 3.05, 0.08, 5.3, 0.18, 0.18, mats.cream);
  for (const s of [-1, 1]) {
    const sx = x + s * 2.6;
    for (const fy of [1.55, 4.55]) {
      buildWindow(b, s < 0 ? '-x' : '+x', sx, 0, z, 0, fy, 0.9, 1.6, mats, { shutters: false });
    }
  }
}

function buildJacksonSquare(b, mats, rand, lamps) {
  const base = 0.12;
  // plaza paving
  b.box(mats.cobble, -6, base / 2, -2, 15.4, base, 14.4);
  // diagonal cream paths in X pattern
  b.box(mats.flagstone, -6, base + 0.012, -2, 14.6, 0.03, 1.2, 0, Math.PI / 4, 0);
  b.box(mats.flagstone, -6, base + 0.012, -2, 14.6, 0.03, 1.2, 0, -Math.PI / 4, 0);
  b.box(mats.flagstone, -6, base + 0.015, -2, 1.4, 0.03, 13.6);
  b.box(mats.flagstone, -6, base + 0.015, -2, 13.6, 0.03, 1.4);

  // four quadrant garden beds
  const quads = [
    [-9.2, -5.2], [-2.8, -5.2], [-9.2, 1.2], [-2.8, 1.2],
  ];
  for (const [qx, qz] of quads) {
    b.box(mats.cream, qx, base + 0.12, qz, 4.3, 0.24, 4.3);
    b.box(mats.grass, qx, base + 0.25, qz, 3.85, 0.06, 3.85);
    // boxwood hedge border
    for (const s of [-1, 1]) {
      b.box(mats.leafDark, qx + s * 1.85, base + 0.42, qz, 0.28, 0.34, 3.7);
      b.box(mats.leafDark, qx, base + 0.42, qz + s * 1.85, 3.7, 0.34, 0.28);
    }
    // flowers
    for (let i = 0; i < 10; i++) {
      const fx = qx + (rand() - 0.5) * 3.0;
      const fz = qz + (rand() - 0.5) * 3.0;
      b.sphere(i % 3 === 0 ? mats.pink : (i % 3 === 1 ? mats.gold : mats.purple), fx, base + 0.35, fz, 0.13, 0.1, 0.13);
    }
    // garden benches
    buildBench(b, qx, qz + 1.0, 0, mats);
  }

  // Andrew Jackson equestrian statue
  const sx = -6, sz = -2;
  b.box(mats.cream, sx, base + 0.55, sz, 2.35, 1.1, 2.35);
  b.box(mats.cream, sx, base + 1.2, sz, 2.0, 0.22, 2.0);
  b.box(mats.brass, sx, base + 1.05, sz + 1.18, 1.3, 0.34, 0.05);
  const fleurMat = new THREE.MeshBasicMaterial({
    map: makeFleurTexture(), color: 0xe0b35c, transparent: true,
    alphaTest: 0.4, side: THREE.DoubleSide, depthWrite: false,
  });
  const fleurGeo = new THREE.PlaneGeometry(1, 1);
  b.add(fleurGeo, fleurMat, sx, base + 0.56, sz + 1.19, 0.62, 0.62, 1);
  for (const [fx, fz] of [[-9.5, -2], [-2.5, -2], [-6, -5.4], [-6, 1.4]]) {
    b.add(fleurGeo, fleurMat, fx, base + 0.035, fz, 0.95, 0.95, 1, -Math.PI / 2, 0, 0);
  }
  const bronze = new THREE.MeshStandardMaterial({ color: 0x4f5340, roughness: 0.42, metalness: 0.65 });
  // horse body
  b.sphere(bronze, sx, base + 2.25, sz, 0.52, 0.42, 1.0);
  b.cyl(bronze, sx, base + 2.85, sz - 0.72, 0.2, 0.28, 0.85, -0.35, 0, 0, 8);
  b.sphere(bronze, sx, base + 3.18, sz - 0.95, 0.22, 0.2, 0.34);
  for (const dx of [-0.3, 0.3]) {
    for (const dz of [-0.65, 0.65]) {
      b.cyl(bronze, sx + dx, base + 1.72, sz + dz, 0.09, 0.11, 1.1, dz > 0 ? -0.18 : 0.18, 0, 0, 6);
    }
  }
  b.cyl(bronze, sx, base + 2.25, sz + 1.02, 0.08, 0.12, 0.9, 0.5, 0, 0, 6);
  // rider
  b.cyl(bronze, sx, base + 3.25, sz + 0.12, 0.22, 0.3, 0.85, 0.12, 0, 0, 8);
  b.sphere(bronze, sx, base + 3.82, sz + 0.02, 0.2);
  b.cyl(bronze, sx, base + 4.04, sz + 0.02, 0.2, 0.24, 0.16, 0, 0, 0, 8); // hat brim
  b.cyl(bronze, sx, base + 4.16, sz + 0.02, 0.13, 0.15, 0.2, 0, 0, 0, 8);
  b.cyl(bronze, sx + 0.34, base + 3.35, sz - 0.15, 0.055, 0.06, 0.72, 0, 0, -0.6, 6); // raised arm

  // iron fence with fleur-de-lis finials around square
  const fx0 = -13.25, fx1 = 1.25, fz0 = -8.9, fz1 = 4.9;
  const fence = (x1, z1, x2, z2) => {
    const len = Math.hypot(x2 - x1, z2 - z1);
    const n = Math.round(len / 0.55);
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const x = x1 + (x2 - x1) * t, z = z1 + (z2 - z1) * t;
      b.cyl(mats.iron, x, 0.78, z, 0.025, 0.025, 1.32, 0, 0, 0, 6);
      if (i % 3 === 0) b.sphere(mats.brass, x, 1.5, z, 0.055, 0.09, 0.055);
    }
    const ang = Math.atan2(x2 - x1, z2 - z1);
    b.box(mats.iron, (x1 + x2) / 2, 1.35, (z1 + z2) / 2, 0.06, 0.06, len, 0, ang, 0);
    b.box(mats.iron, (x1 + x2) / 2, 0.28, (z1 + z2) / 2, 0.06, 0.06, len, 0, ang, 0);
  };
  // fence with openings at gates
  fence(fx0, fz0, -7.2, fz0); fence(-4.8, fz0, fx1, fz0);
  fence(fx0, fz1, -7.2, fz1); fence(-4.8, fz1, fx1, fz1);
  fence(fx0, fz0, fx0, -3.2); fence(fx0, -0.8, fx0, fz1);
  fence(fx1, fz0, fx1, -3.2); fence(fx1, -0.8, fx1, fz1);
  // gate posts
  for (const [gx, gz] of [[-7.2, fz0], [-4.8, fz0], [-7.2, fz1], [-4.8, fz1], [fx0, -3.2], [fx0, -0.8], [fx1, -3.2], [fx1, -0.8]]) {
    b.box(mats.iron, gx, 0.92, gz, 0.2, 1.7, 0.2);
    b.sphere(mats.brass, gx, 1.85, gz, 0.12, 0.16, 0.12);
  }

  // perimeter lamps
  for (const [lx, lz] of [[-13.55, -8.9], [1.55, -8.9], [-13.55, 4.9], [1.55, 4.9]]) {
    buildStreetLamp(b, lx, lz, mats, lamps, 4.0, false);
  }
}

function buildCafeDuMonde(b, mats, rand, seats) {
  // Café du Monde: iconic green-and-white striped pavilion by the river
  const cx = 5.1, cz = 7.4;
  b.box(mats.flagstone, 5.1, 0.08, 7.4, 2.9, 0.16, 4.6);
  // kiosk
  b.box(mats.cream, 4.3, 1.45, 7.4, 1.3, 2.7, 2.8);
  b.box(mats.cafeStripe, 4.98, 2.65, 7.4, 1.0, 0.12, 2.9, 0, 0, -0.16);
  // big open pavilion roof over patio
  b.box(mats.cafeStripe, 5.55, 3.05, 7.4, 2.2, 0.12, 4.8, 0, 0, -0.14);
  for (const dz of [-2.15, 2.15]) {
    for (const dx of [4.6, 6.45]) {
      b.cyl(mats.ironGreen, dx, 1.5, 7.4 + dz, 0.06, 0.06, 3.0, 0, 0, 0, 8);
    }
  }
  // sign
  buildSign(b, '+x', 4.95, 0.16, 7.4, 0, 3.5, 'CAFÉ DU MONDE', {
    w: 3.9, h: 0.72, n: 0.18,
    sign: { bg: '#1f5c43', fg: '#faf2d8', border: '#e7cf8b', font: 'bold 40px Georgia, serif', sub: 'COFFEE & BEIGNETS' },
  });
  // counter + coffee urns
  b.box(mats.wood, 4.95, 0.65, 7.4, 0.55, 1.0, 2.4);
  for (const dz of [-0.7, 0.7]) b.cyl(mats.brass, 4.98, 1.32, 7.4 + dz, 0.14, 0.14, 0.36, 0, 0, 0, 8);
  // outdoor round tables with checkered cloths & chairs
  for (const dz of [-1.5, 0, 1.5]) {
    const tx = 5.75, tz = 7.4 + dz;
    b.cyl(mats.white, tx, 0.78, tz, 0.42, 0.42, 0.07, 0, 0, 0, 10);
    b.cyl(mats.iron, tx, 0.4, tz, 0.05, 0.05, 0.75, 0, 0, 0, 8);
    b.cyl(mats.iron, tx, 0.07, tz, 0.28, 0.28, 0.05, 0, 0, 0, 8);
    for (const s of [-1, 1]) {
      b.box(mats.ironGreen, tx + s * 0.62, 0.46, tz, 0.38, 0.07, 0.38);
      b.box(mats.ironGreen, tx + s * 0.62, 0.72, tz - s * 0.16, 0.38, 0.48, 0.06);
      b.box(mats.ironGreen, tx + s * 0.76, 0.24, tz, 0.04, 0.46, 0.04);
    }
    seats.push({ x: tx - 0.62, z: tz, ry: -Math.PI / 2, type: 'cafe' });
    seats.push({ x: tx + 0.62, z: tz, ry: Math.PI / 2, type: 'cafe' });
    // beignets & coffee cups
    b.cyl(mats.white, tx + 0.12, 0.86, tz + 0.08, 0.07, 0.06, 0.1, 0, 0, 0, 8);
    b.box(mats.gold, tx - 0.1, 0.85, tz - 0.06, 0.16, 0.07, 0.16);
  }
}

function buildLeveeAndRiver(b, mats, waterUniforms, rand, lamps, seats) {
  // River channel cross-section & animated water
  const waterGeo = new THREE.PlaneGeometry(18.6, 44.3, 40, 60);
  const waterMat = new THREE.ShaderMaterial({
    uniforms: waterUniforms,
    vertexShader: WATER_VERT,
    fragmentShader: WATER_FRAG,
    side: THREE.DoubleSide,
  });
  const water = new THREE.Mesh(waterGeo, waterMat);
  water.rotation.x = -Math.PI / 2;
  water.position.set(21.1, -0.38, 0);
  return water;
}

function buildRiverfront(b, mats, lamps, seats) {
  // MoonWalk promenade raised above street
  b.box(mats.flagstone, 10.8, 0.24, 0, 2.4, 0.48, 44);
  // clay/brick levee wall facing river
  b.box(mats.brick2, 11.98, -0.5, 0, 0.35, 1.6, 44);
  b.box(mats.cream, 11.98, 0.44, 0, 0.45, 0.14, 44);
  // steps down to the river at two points
  for (const sz of [-8, 8]) {
    for (let i = 0; i < 4; i++) {
      b.box(mats.flagstone, 12.15 + i * 0.28, 0.24 - i * 0.16, sz, 0.3, 0.16, 2.2);
    }
  }
  // wrought iron railing along river edge
  for (let z = -21.5; z <= 21.5; z += 0.75) {
    b.cyl(mats.iron, 11.95, 1.0, z, 0.025, 0.025, 1.1, 0, 0, 0, 6);
  }
  b.box(mats.iron, 11.95, 1.5, 0, 0.06, 0.06, 44);
  b.box(mats.iron, 11.95, 0.6, 0, 0.06, 0.06, 44);
  // promenade lamps & benches
  for (const z of [-18, -11, -4, 3, 10, 17]) {
    buildStreetLamp(b, 10.35, z, mats, lamps, 4.0, false);
    buildBench(b, 11.1, z + 2.2, Math.PI / 2, mats);
    seats.push({ x: 11.1, z: z + 2.2, ry: Math.PI / 2, type: 'bench' });
  }
  // mooring bollards & a small wooden landing
  for (const z of [-14, -12, 12, 14]) {
    b.cyl(mats.iron, 12.1, 0.0, z, 0.12, 0.14, 0.6, 0, 0, 0, 8);
  }
  b.box(mats.wood, 12.9, -0.28, -6, 2.0, 0.18, 3.0);
  for (const dz of [-1.2, 1.2]) {
    for (const dx of [12.1, 13.7]) b.cyl(mats.wood, dx, -0.65, -6 + dz, 0.09, 0.09, 0.8, 0, 0, 0, 6);
  }
  // string lights from levee poles over the promenade
  for (const z of [-12, -4, 4, 12]) {
    b.cyl(mats.iron, 9.7, 2.6, z, 0.05, 0.06, 5.2, 0, 0, 0, 6);
  }
  for (const z of [-12, -4, 4]) {
    for (let i = 0; i <= 8; i++) {
      const t = i / 8;
      const lz = z + t * 8;
      const ly = 5.0 - Math.sin(t * Math.PI) * 0.55;
      b.sphere(mats.lampGlow, 9.7, ly, lz, 0.075);
    }
  }
}

function buildStreetcarTracks(b, mats) {
  // Loop rectangle: X [-20, 8], Z [-18, 13], corner radius 2.2
  const x0 = -20, x1 = 8, z0 = -18, z1 = 13;
  const trackMat = mats.tin;
  const gauge = 0.62;
  const addRail = (xa, za, xb, zb) => {
    const len = Math.hypot(xb - xa, zb - za);
    const ang = Math.atan2(xb - xa, zb - za);
    const nx = -(zb - za) / len, nz = (xb - xa) / len;
    for (const s of [-1, 1]) {
      b.box(trackMat, (xa + xb) / 2 + nx * gauge * s / 2, 0.075, (za + zb) / 2 + nz * gauge * s / 2, 0.05, 0.04, len, 0, ang, 0);
    }
    // cross ties
    const ties = Math.round(len / 0.8);
    for (let i = 0; i < ties; i++) {
      const t = (i + 0.5) / ties;
      b.box(mats.wood, xa + (xb - xa) * t, 0.045, za + (zb - za) * t, 0.92, 0.04, 0.11, 0, ang, 0);
    }
  };
  addRail(x0, z0 + 2.2, x0, z1 - 2.2);
  addRail(x1, z0 + 2.2, x1, z1 - 2.2);
  addRail(x0 + 2.2, z0, x1 - 2.2, z0);
  addRail(x0 + 2.2, z1, x1 - 2.2, z1);
  // quarter-circle corner rails + overhead wire support poles
  for (const [cx, cz, a0] of [
    [x0 + 2.2, z0 + 2.2, Math.PI],
    [x1 - 2.2, z0 + 2.2, Math.PI * 1.5],
    [x1 - 2.2, z1 - 2.2, 0],
    [x0 + 2.2, z1 - 2.2, Math.PI * 0.5],
  ]) {
    for (let i = 0; i < 8; i++) {
      const a = a0 + (i / 8) * (Math.PI / 2);
      for (const s of [-1, 1]) {
        const r = 2.2 + s * gauge / 2;
        b.box(trackMat, cx + Math.cos(a) * r, 0.075, cz + Math.sin(a) * r, 0.05, 0.04, 0.56, 0, -a, 0);
      }
    }
  }
  // overhead trolley wire (thin loops of dark wire) + poles
  const wireY = 4.7;
  const wmat = mats.iron;
  const wRail = (xa, za, xb, zb) => {
    const len = Math.hypot(xb - xa, zb - za);
    b.box(wmat, (xa + xb) / 2, wireY, (za + zb) / 2, 0.025, 0.025, len, 0, Math.atan2(xb - xa, zb - za), 0);
  };
  wRail(x0, z0 + 2.2, x0, z1 - 2.2);
  wRail(x1, z0 + 2.2, x1, z1 - 2.2);
  wRail(x0 + 2.2, z0, x1 - 2.2, z0);
  wRail(x0 + 2.2, z1, x1 - 2.2, z1);
  for (let z = -14; z <= 10; z += 6) {
    for (const x of [x0 - 0.8, x1 + 0.85]) {
      b.cyl(mats.iron, x, wireY / 2, z, 0.05, 0.07, wireY, 0, 0, 0, 6);
      b.box(mats.iron, x + (x < 0 ? 0.4 : -0.4), wireY, z, 0.85, 0.05, 0.05);
    }
  }
  for (let x = -16; x <= 4; x += 6) {
    for (const z of [z0 - 0.8, z1 + 0.85]) {
      b.cyl(mats.iron, x, wireY / 2, z, 0.05, 0.07, wireY, 0, 0, 0, 6);
      b.box(mats.iron, x, wireY, z + (z < 0 ? 0.4 : -0.4), 0.05, 0.05, 0.85);
    }
  }
  // streetcar stop shelters
  for (const [sx, sz, ry] of [[9.9, 2.5, Math.PI / 2], [-21.9, 4.0, -Math.PI / 2], [0, 14.8, 0]]) {
    b.box(mats.ironGreen, sx, 2.55, sz, 2.5, 0.12, 1.15, 0, ry, 0);
    b.box(mats.glass, sx, 1.25, sz, 2.3, 2.1, 0.06, 0, ry, 0);
    for (const s of [-1, 1]) {
      const px = sx + Math.cos(ry) * s * 1.15;
      const pz = sz - Math.sin(ry) * s * 1.15;
      b.cyl(mats.iron, px, 1.3, pz, 0.05, 0.05, 2.6, 0, 0, 0, 6);
    }
    b.box(mats.wood, sx + Math.sin(ry) * 0.35, 0.48, sz + Math.cos(ry) * 0.35, 1.8, 0.09, 0.42, 0, ry, 0);
  }
}

function buildNeighborhoods(b, mats, rand, lamps, seats) {
  // West block: facades at x=-22.5 facing +x toward Rampart
  const westSpecs = [
    { z: -14.6, w: 4.4, floors: 3, shop: true, sign: 'ROYAL ANTIQUES', awning: mats.awnings[0] },
    { z: -9.9, w: 4.4, floors: 3, shop: false },
    { z: -5.2, w: 4.4, floors: 2, shop: true, sign: 'PRALINES', awning: mats.awnings[2] },
    { z: -0.5, w: 4.4, floors: 3, shop: true, sign: 'FRENCH MARKET', awning: mats.awnings[1] },
    { z: 4.2, w: 4.4, floors: 3, shop: false },
    { z: 8.9, w: 4.4, floors: 2, shop: true, sign: 'JAZZ CLUB', awning: mats.awnings[0] },
  ];
  westSpecs.forEach((s, i) => {
    buildTownhouse(b, {
      x: -24.8, z: s.z, w: 5.0, d: s.w, facing: '+x', floors: s.floors,
      shop: s.shop, sign: s.sign, awning: s.awning, seed: i,
    }, mats, rand, lamps);
  });
  // Jazz club neon sign on the corner
  const neonTex = makeSignTexture('JAZZ', { bg: '#1a1224', fg: '#ff9ad5', border: '#73d3e8', w: 320, h: 160, font: 'bold 84px Georgia, serif' });
  const neonMat = new THREE.MeshStandardMaterial({ map: neonTex, emissive: 0xff66bb, emissiveIntensity: 0.7, roughness: 0.4 });
  b.box(neonMat, -22.2, 6.9, 8.9, 0.12, 1.2, 2.4);

  // South block along Canal St (z=18.2 facing -z toward Canal)
  const southSpecs = [
    { x: -17.5, w: 5.2, floors: 3, shop: true, sign: 'HOTEL MONTELEONE', awning: mats.awnings[2] },
    { x: -11.9, w: 5.2, floors: 3, shop: true, sign: 'BOURBON ST.', awning: mats.awnings[0] },
    { x: -6.3, w: 5.2, floors: 2, shop: true, sign: 'GALLERY', awning: mats.awnings[1] },
    { x: -0.7, w: 5.2, floors: 3, shop: true, sign: 'MARDI GRAS SHOP', awning: mats.awnings[2] },
    { x: 4.9, w: 4.8, floors: 2, shop: true, sign: 'GROCERY', awning: mats.awnings[0] },
  ];
  southSpecs.forEach((s, i) => {
    buildTownhouse(b, {
      x: s.x, z: 18.4, w: s.w, d: 3.6, facing: '-z', floors: s.floors,
      shop: s.shop, sign: s.sign, awning: s.awning, roof: i % 2 ? 'mansard' : 'flat', seed: i + 20,
    }, mats, rand, lamps);
  });

  // North row along Orleans St (z=-20.6 facing +z)
  for (let i = 0; i < 5; i++) {
    buildTownhouse(b, {
      x: -16.8 + i * 5.4, z: -20.6, w: 5.0, d: 1.6, facing: '+z',
      floors: i % 2 ? 3 : 2, shop: i === 2, sign: i === 2 ? 'BAKERY' : '',
      roof: i % 3 === 0 ? 'gable' : 'flat', seed: i + 30,
    }, mats, rand, lamps);
  }
  // NW corner building
  buildTownhouse(b, {
    x: -27.2, z: -20.6, w: 5.2, d: 1.6, facing: '+z', floors: 3, shop: true,
    sign: 'CAFÉ ORLEANS', roof: 'mansard', seed: 39,
  }, mats, rand, lamps);

  // Small courtyard between Rampart and Pontalba
  b.box(mats.grass, -16.1, 0.15, -2, 2.0, 0.06, 13.0);
  for (const z of [-7, -2, 3]) {
    buildPlanter(b, -16.1, 0.16, z, 1.2, 1.2, mats);
  }
  b.box(mats.iron, -17.15, 0.65, -2, 0.06, 1.0, 13.0);
  for (let z = -8.4; z <= 4.4; z += 0.7) b.cyl(mats.iron, -17.15, 0.7, z, 0.022, 0.022, 1.2, 0, 0, 0, 6);
}

function buildStreetFurniture(b, mats, lamps, seats) {
  // Street lamps along Decatur, Rampart, Canal, Orleans
  for (const z of [-15, -8, -1, 6, 14]) buildStreetLamp(b, 9.55, z, mats, lamps, 4.2, true);
  for (const z of [-13, -6, 1, 8]) buildStreetLamp(b, -17.6, z, mats, lamps, 4.2, true);
  for (const x of [-16, -8, 0, 7]) buildStreetLamp(b, x, 14.9, mats, lamps, 4.2, true);
  for (const x of [-16, -7, 2]) buildStreetLamp(b, x, -16.3, mats, lamps, 4.2, true);
  // benches along Decatur & Canal
  for (const z of [-12, 4, 11]) {
    buildBench(b, 6.5, z, Math.PI / 2, mats);
    seats.push({ x: 6.5, z, ry: Math.PI / 2, type: 'bench' });
  }
  for (const x of [-13, -3, 4]) {
    buildBench(b, x, 15.1, 0, mats);
    seats.push({ x, z: 15.1, ry: 0, type: 'bench' });
  }
  // hydrants
  for (const [x, z] of [[6.3, -10.2], [-18.0, 6.2], [-11.2, 14.7], [2.2, -16.3]]) buildHydrant(b, x, z, mats);
  // street name blades on corners
  const streetBlades = [
    ['DECATUR ST', 9.4, 10.6, '+x'],
    ['CANAL ST', -9.0, 14.8, '-z'],
    ['RAMPART ST', -22.1, -2.4, '+x'],
    ['ORLEANS ST', -4.0, -16.5, '+z'],
  ];
  for (const [text, x, z, facing] of streetBlades) {
    buildSign(b, facing, x, 3.2, z, 0, 0, text, {
      w: 2.6, h: 0.5, n: 0.1,
      sign: { bg: '#1f5c43', fg: '#f8f0d8', border: '#dfd3b0', font: 'bold 34px Georgia, serif' },
    });
    b.cyl(mats.iron, x, 1.6, z, 0.05, 0.06, 3.2, 0, 0, 0, 6);
  }
  // mailbox, newspaper boxes, trash cans, potted plants
  for (const [x, z] of [[6.35, 2.0], [-17.8, -8.0], [-6.0, 14.8]]) {
    b.box(mats.ironGreen, x, 0.65, z, 0.44, 1.05, 0.42);
    b.box(mats.cream, x, 0.9, z, 0.36, 0.12, 0.04);
  }
  for (const [x, z] of [[6.4, 8.6], [-17.8, 2.2], [-2.0, 14.8], [8.9, -3.5]]) {
    b.cyl(mats.iron, x, 0.42, z, 0.2, 0.17, 0.84, 0, 0, 0, 10);
    b.cyl(mats.iron, x, 0.86, z, 0.23, 0.23, 0.06, 0, 0, 0, 10);
  }
  for (const [x, z] of [[-13.6, -9.4], [1.6, -9.4], [-13.6, 5.4], [1.6, 5.4], [6.2, 5.9], [-17.6, 10.5]]) {
    buildPlanter(b, x, 0.14, z, 0.85, 0.85, mats);
  }
  // a vintage street piano / organ & a Mardi Gras bead tree
  b.box(mats.wood, -11.5, 0.65, 3.2, 1.15, 0.9, 0.62);
  b.box(mats.cream, -11.5, 0.9, 2.88, 1.0, 0.14, 0.05);
  // bead garlands on lampposts near square
  for (const [x, z] of [[-13.55, 4.9], [1.55, 4.9]]) {
    for (let k = 0; k < 3; k++) {
      const c = mats.mardiGras[k];
      for (let i = 0; i < 7; i++) {
        const a = (i / 6) * Math.PI;
        b.sphere(c, x + Math.cos(a) * (0.35 + k * 0.08), 3.6 - Math.sin(a) * 0.55, z, 0.055);
      }
    }
  }
  // Mardi Gras bunting strung along Canal Street
  b.box(mats.iron, -4.5, 4.15, 13.0, 23.0, 0.022, 0.022);
  let fi = 0;
  for (let x = -16; x <= 7; x += 0.72) {
    const sag = Math.sin(((x + 16) / 23) * Math.PI * 5) * 0.18;
    b.box(mats.mardiGras[fi % 3], x, 3.96 - sag, 13.0, 0.19, 0.28, 0.02, 0, 0, (fi % 2 ? 0.18 : -0.18));
    fi++;
  }
}

function buildGround(b, mats, waterUniforms) {
  // Diorama plinth (wood tabletop base with soil strata)
  b.box(mats.wood, -9, -1.65, 0, 42.4, 3.3, 44.4);
  b.box(mats.earthDark, -9, -0.28, 0, 42.0, 0.42, 44.0);
  // river bed under water
  b.box(mats.soil, 21, -2.2, 0, 18.6, 2.2, 44.4);
  // decorative trim around base
  b.box(mats.woodLight, 0, -3.25, 0, 61.6, 0.32, 45.6);
  b.box(mats.brass, 0, -3.06, 22.75, 61.6, 0.07, 0.08);
  b.box(mats.brass, 0, -3.06, -22.75, 61.6, 0.07, 0.08);
  addBrassNameplate(b, mats, 'NEW ORLEANS', 'LOUISIANA  •  FRENCH QUARTER');

  // Land surface
  b.box(mats.soil, -9, -0.02, 0, 42, 0.12, 44);
  // Streets (asphalt) + brick paver accents
  b.box(mats.asphalt, -6.5, 0.025, 13.0, 37.0, 0.05, 3.8); // Canal
  b.box(mats.cobble, -6.5, 0.045, 13.0, 37.0, 0.02, 1.1); // Canal neutral ground
  b.box(mats.asphalt, 8.0, 0.025, 0, 3.4, 0.05, 44); // Decatur
  b.box(mats.asphalt, -20.0, 0.025, -2.5, 3.6, 0.05, 39); // Rampart
  b.box(mats.asphalt, -6.0, 0.025, -18.0, 29.0, 0.05, 3.4); // Orleans
  // Sidewalks
  const sw = (x, z, w, d) => b.box(mats.flagstone, x, 0.1, z, w, 0.2, d);
  sw(6.0, 0, 0.9, 44); // Decatur west sidewalk
  sw(-17.5, -2.5, 1.0, 39); // Rampart east sidewalk
  sw(-22.4, -2.5, 1.0, 39); // Rampart west sidewalk
  sw(-6, 15.4, 37, 1.1); // Canal south sidewalk
  sw(-6, 10.6, 37, 1.0); // Canal north sidewalk
  sw(-6, -15.7, 29, 1.1); // Orleans south sidewalk
  sw(-6, -20.4, 29, 0.8); // Orleans north sidewalk
  // Plazas, courtyards & grass strips
  sw(-6.5, 7.5, 31.0, 5.2); // Decatur / Café du Monde plaza apron
  sw(-16.1, -2, 2.0, 13.0);
  sw(4.5, -2, 2.2, 14.2); // paved strip behind east Pontalba
  sw(-14.6, -2, 1.6, 14.2); // paved strip behind west Pontalba
  b.box(mats.flagstone, -27.3, 0.13, -2.0, 4.8, 0.05, 13.0); // inner west courtyard
  b.box(mats.grass, -27.3, 0.16, -2.0, 3.6, 0.04, 11.6);

  // Water cross-section slab on front face of diorama
  const waterSide = new THREE.MeshStandardMaterial({
    color: 0x2f6b64, roughness: 0.25, metalness: 0.1, transparent: true, opacity: 0.88,
  });
  b.box(waterSide, 21.0, -0.98, 22.65, 18.4, 1.32, 0.12);
  b.box(waterSide, 21.0, -0.98, -22.65, 18.4, 1.32, 0.12);
  b.box(waterSide, 30.05, -0.98, 0, 0.12, 1.32, 44.4);
}

export function buildCity(scene) {
  const mats = createMaterials();
  const rand = mulberry32(2026);
  const b = new StaticBatcher();
  const lamps = [];
  const seats = [];
  const swayList = [];

  buildGround(b, mats);
  buildStreetcarTracks(b, mats);
  buildJacksonSquare(b, mats, rand, lamps);
  buildCathedral(b, mats);
  buildCabildo(b, mats, -11.8, -12.6, rand);
  buildCabildo(b, mats, -0.2, -12.6, rand);
  buildPontalba(b, mats, -1, rand);
  buildPontalba(b, mats, 1, rand);
  buildCafeDuMonde(b, mats, rand, seats);
  buildRiverfront(b, mats, lamps, seats);
  buildNeighborhoods(b, mats, rand, lamps, seats);
  buildStreetFurniture(b, mats, lamps, seats);

  // Water uniforms shared with atmosphere
  const waterUniforms = {
    uTime: { value: 0 },
    uSunDir: { value: new THREE.Vector3(0.6, 0.45, 0.4).normalize() },
    uSunColor: { value: new THREE.Color(0xffc98a) },
    uNight: { value: 0 },
  };
  const water = buildLeveeAndRiver(b, mats, waterUniforms, rand, lamps, seats);
  scene.add(water);

  // Animated trees
  const treeSpecs = [
    ['oak', -12.8, 7.2, 1.0], ['oak', 1.0, 7.2, 0.95],
    ['oak', -24.0, -2.0, 1.1], ['oak', -24.0, 6.0, 0.9],
    ['oak', -15.8, 7.8, 0.85], ['oak', 10.6, -16.0, 0.85],
    ['palm', -11.0, -6.8, 0.85], ['palm', -1.0, -6.8, 0.82],
    ['palm', -11.0, 2.8, 0.85], ['palm', -1.0, 2.8, 0.82],
    ['palm', 10.9, -7.0, 0.9], ['palm', 10.9, 11.0, 0.9],
    ['palm', 5.8, -15.0, 0.8], ['palm', -26.5, 11.0, 0.85],
    ['crape', -9.2, -5.2, 0.8], ['crape', -2.8, -5.2, 0.8],
    ['crape', -9.2, 1.2, 0.8], ['crape', -2.8, 1.2, 0.8],
    ['crape', -16.0, -6.5, 0.75], ['crape', -16.0, 2.0, 0.75],
    ['crape', 6.0, 14.9, 0.7], ['crape', -18.0, 14.9, 0.7],
    ['banana', -27.5, -7.0, 0.85], ['banana', -27.5, 3.0, 0.85],
    ['banana', -16.1, -7.0, 0.7], ['banana', 4.6, 11.0, 0.7],
  ];
  for (const [type, x, z, s] of treeSpecs) {
    const t = makeTree(type, x, z, s, mats, rand, swayList);
    t.position.y = type === 'oak' && x === -24 && z === -2 ? 0.14 : 0.14;
    scene.add(t);
  }

  b.flush(scene, { cast: true, receive: true });

  return { mats, lamps, seats, swayList, waterUniforms, rand };
}
