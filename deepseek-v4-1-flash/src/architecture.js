import * as THREE from 'three';
import { TAU, lerp, clamp, mulberry32 } from './utils.js';
import {
  createPlaque, addPolyRoof, addHipRoof, addLantern, addPostLantern,
} from './arch-core.js';
import {
  BRIDGES, BRIDGE_Y, PLACES, SPOTS, WATER_LEVEL, WORLD_RADIUS,
} from './layout.js';
import { PATHS } from './terrain.js';

function M(parent, geo, mat, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0, cast = true, receive = true) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  m.castShadow = cast;
  m.receiveShadow = receive;
  parent.add(m);
  return m;
}

const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (rt, rb, h, seg = 8) => new THREE.CylinderGeometry(rt, rb, h, seg);

/* ================================================================== */
/*  Octagonal balustrade                                               */
/* ================================================================== */

function addPolyRailing(ctx, parent, { sides, radius, y, rotation, skipSide = -1, height = 0.52, accent = null }) {
  const mats = ctx.mats;
  const topMat = accent || mats.redDark;
  const railPostR = 0.04;
  for (let k = 0; k < sides; k++) {
    const a0 = rotation + (k * TAU) / sides;
    const a1 = rotation + ((k + 1) * TAU) / sides;
    const A = new THREE.Vector3(Math.cos(a0) * radius, y, Math.sin(a0) * radius);
    const B = new THREE.Vector3(Math.cos(a1) * radius, y, Math.sin(a1) * radius);
    const mid = A.clone().add(B).multiplyScalar(0.5);
    // corner posts (kept also at the opening)
    if (k === 0) {
      // nothing special here; posts are added at side starts below
    }
    const post = M(parent, new THREE.CylinderGeometry(railPostR, railPostR * 1.15, height + 0.08, 6), mats.red, A.x, y + (height + 0.08) / 2, A.z);
    post.castShadow = true;
    M(parent, new THREE.SphereGeometry(0.055, 8, 6), mats.gold, A.x, y + height + 0.1, A.z);
    if (k === skipSide) continue;
    // top rail (gently lifted at its middle)
    const topPts = [
      A.clone().setY(y + height - 0.02),
      mid.clone().setY(y + height + 0.035),
      B.clone().setY(y + height - 0.02),
    ];
    M(parent, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(topPts, false, 'centripetal', 0.5), 8, 0.034, 5, false), topMat);
    // lower rail
    const lowPts = [A.clone().setY(y + height * 0.42), B.clone().setY(y + height * 0.42)];
    M(parent, new THREE.TubeGeometry(new THREE.LineCurve3(lowPts[0], lowPts[1]), 2, 0.022, 5, false), topMat);
    // two balusters
    for (const f of [0.3, 0.7]) {
      const p = A.clone().lerp(B, f);
      M(parent, new THREE.CylinderGeometry(0.02, 0.022, height * 0.82, 5), mats.red, p.x, y + height * 0.44, p.z);
    }
  }
}

/* ================================================================== */
/*  栖云阁 — the three-tier octagonal tower                            */
/* ================================================================== */

export function createPagoda(ctx) {
  const mats = ctx.mats;
  const g = new THREE.Group();
  g.name = 'qiyun-tower';
  const N = 8;
  const rot = Math.PI / 2 - Math.PI / N; // flat side faces +Z
  const platRot = Math.PI / 2 - rot;

  // stepped stone terrace
  M(g, cyl(3.12, 3.45, 0.42, 8), mats.marble, 0, 0.21, 0, platRot);
  M(g, cyl(2.82, 3.08, 0.15, 8), mats.marble, 0, 0.495, 0, platRot);
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.48, 0.1, 8), mats.stoneDark);
  plinth.position.y = 0.05;
  plinth.rotation.y = platRot;
  g.add(plinth);
  // entrance steps (facing +Z)
  const stepMat = mats.marble;
  const steps = [
    { y: 0.385, z: 3.06 },
    { y: 0.275, z: 3.34 },
    { y: 0.165, z: 3.62 },
    { y: 0.06, z: 3.9 },
  ];
  steps.forEach((s, i) => {
    const w = 1.34 + i * 0.08;
    const st = M(g, box(w, 0.14, 0.32), stepMat, 0, s.y, s.z);
    st.receiveShadow = true;
  });
  // low cheek stones beside the steps
  for (const sx of [-1, 1]) {
    const cheek = M(g, box(0.18, 0.34, 1.3), mats.stone, sx * 0.82, 0.42, 3.52, 0, 0.34, 0);
    cheek.castShadow = true;
  }

  // stone posts & little finials around the terrace, leaving entrance clear
  for (let k = 0; k < N; k++) {
    const a = rot + (k * TAU) / N;
    const x = Math.cos(a) * 3.02, z = Math.sin(a) * 3.022;
    const isFront = Math.abs(x) < 1.4 && z > 0;
    const h = isFront ? 0.34 : 0.46;
    M(g, box(0.15, h, 0.15), mats.marble, x, 0.57 + h / 2, z, -a);
    M(g, new THREE.SphereGeometry(0.075, 8, 6), mats.gold, x, 0.58 + h + 0.045, z);
  }

  const tiers = [
    { base: 0.57, bodyH: 2.3, R: 1.95, colR: 0.1, roofR: 2.92, roofRise: 1.08, upturn: 0.64, lanterns: [0, 1, 2, 3, 4, 5, 6, 7], lanternScale: 0.8, kind: 0, eaveDrop: 0.28 },
    { base: 3.13, bodyH: 1.92, R: 1.44, colR: 0.08, roofR: 2.28, roofRise: 1.0, upturn: 0.57, lanterns: [0, 2, 4, 6], lanternScale: 0.64, kind: 1, eaveDrop: 0.25 },
    { base: 5.28, bodyH: 1.64, R: 0.97, colR: 0.064, roofR: 1.78, roofRise: 1.28, upturn: 0.57, lanterns: [], lanternScale: 0.6, kind: 2, eaveDrop: 0.24 },
  ];

  let topApex = 0;
  tiers.forEach((tier, ti) => {
    const { base, bodyH, R, colR, kind } = tier;
    const top = base + bodyH;
    const sideW = 2 * R * Math.sin(Math.PI / N);
    const apothem = R * Math.cos(Math.PI / N);
    // columns
    for (let k = 0; k < N; k++) {
      const a = rot + (k * TAU) / N;
      const x = Math.cos(a) * R, z = Math.sin(a) * R;
      M(g, cyl(colR, colR * 1.08, bodyH, 8), mats.red, x, base + bodyH / 2, z);
      M(g, cyl(colR * 1.34, colR * 1.34, 0.085, 8), mats.gold, x, base + 0.075, z);
      M(g, cyl(colR * 1.28, colR * 1.28, 0.06, 8), mats.gold, x, top - 0.12, z);
    }
    // panels, beams and bracket blocks
    for (let k = 0; k < N; k++) {
      const th = rot + ((k + 0.5) * TAU) / N;
      const cx = Math.cos(th), cz = Math.sin(th);
      const tangentRot = th + Math.PI / 2;
      const faceRot = Math.PI / 2 - th;
      const panelW = sideW - colR * 3.0;
      const panelY = base + 0.2 + (bodyH - 0.56) / 2;
      const panelH = bodyH - 0.56;
      let mat;
      if (kind === 0) {
        mat = k === 0 || k === 4 ? mats.door : k % 2 === 1 ? mats.window : mats.plaster;
      } else if (kind === 1) {
        mat = k % 2 === 0 ? mats.window : mats.plaster;
      } else {
        mat = mats.window;
      }
      M(g, new THREE.PlaneGeometry(panelW, panelH), mat, cx * (apothem - 0.012), panelY, cz * (apothem - 0.012), faceRot, 0, 0, false, true);
      // sill and lintel
      M(g, box(sideW * 0.98, 0.11, 0.14), mats.redDark, cx * (apothem - 0.02), base + 0.16, cz * (apothem - 0.02), tangentRot);
      M(g, box(sideW * 0.96, 0.17, 0.17), mats.redDark, cx * (apothem - 0.01), top - 0.28, cz * (apothem - 0.01), tangentRot);
      M(g, box(sideW * 0.9, 0.05, 0.19), mats.gold, cx * (apothem - 0.01), top - 0.2, cz * (apothem - 0.01), tangentRot);
      // dougong-style stepped brackets
      M(g, box(sideW * 0.7, 0.09, 0.26), mats.red, cx * (apothem + 0.1), top - 0.09, cz * (apothem + 0.1), tangentRot);
      M(g, box(sideW * 0.5, 0.08, 0.36), mats.jade, cx * (apothem + 0.19), top - 0.03, cz * (apothem + 0.19), tangentRot);
      // gold bracket blocks at the two ends
      for (const s of [-1, 1]) {
        const a2 = rot + (k + (s > 0 ? 1 : 0)) * TAU / N;
        const bx = Math.cos(a2) * (R + 0.12), bz = Math.sin(a2) * (R + 0.12);
        M(g, box(0.16, 0.13, 0.32), mats.gold, bx, top - 0.03, bz, -a2);
      }
    }
    // gallery balustrade at the base of each tier
    const railR = R + 0.4;
    addPolyRailing(ctx, g, {
      sides: N, radius: railR * Math.cos(Math.PI / N) / Math.cos(Math.PI / N), y: base + 0.01, rotation: rot, skipSide: 0, height: ti === 0 ? 0.52 : 0.46,
    });
    // roof
    const eaveY = top - tier.eaveDrop;
    addPolyRoof(ctx, g, {
      sides: N, radius: tier.roofR, rise: tier.roofRise, upturn: tier.upturn, rotation: rot, y: eaveY,
      material: mats.roofTeal, trimMaterial: mats.gold, trimRadius: 0.058 - ti * 0.006, ridgeRadius: 0.043 - ti * 0.003,
      curl: 0.27, lanterns: tier.lanterns, lanternScale: tier.lanternScale, name: 'tower-roof-' + ti,
    });
    topApex = eaveY + tier.roofRise;
  });

  // name plaque above the main doorway
  const plaque = createPlaque(ctx, '栖云阁', 1.34, 0.46, { bg: '#0f1b2b', bg2: '#223a58', fg: '#f8d78d' });
  plaque.position.set(0, 2.25, 1.93);
  plaque.rotation.x = -0.055;
  g.add(plaque);

  // roof-top golden finial (宝顶)
  const fin = new THREE.Group();
  fin.position.y = topApex - 0.02;
  M(fin, cyl(0.17, 0.24, 0.2, 10), mats.gold, 0, 0.1, 0);
  M(fin, new THREE.TorusGeometry(0.2, 0.038, 6, 18), mats.gold, 0, 0.24, 0, 0, Math.PI / 2);
  M(fin, new THREE.SphereGeometry(0.19, 12, 9), mats.gold, 0, 0.38, 0);
  M(fin, new THREE.SphereGeometry(0.12, 10, 8), mats.gold, 0, 0.59, 0);
  M(fin, cyl(0.035, 0.08, 0.52, 8), mats.gold, 0, 0.88, 0);
  M(fin, new THREE.SphereGeometry(0.065, 8, 6), mats.gold, 0, 1.16, 0);
  M(fin, new THREE.ConeGeometry(0.045, 0.22, 6), mats.gold, 0, 1.3, 0);
  g.add(fin);

  g.userData.height = topApex + 1.4;
  return g;
}

/* ================================================================== */
/*  Hexagonal garden pavilion 听泉亭                                    */
/* ================================================================== */

export function createGardenPavilion(ctx) {
  const mats = ctx.mats;
  const g = new THREE.Group();
  g.name = 'tingquan-pavilion';
  const N = 6;
  const facing = -Math.PI / 2; // entrance towards the bridge (south)
  const rot = facing - Math.PI / N;
  const platRot = Math.PI / 2 - rot;

  // platform + steps
  M(g, cyl(1.98, 2.16, 0.3, N), mats.marble, 0, 0.15, 0, platRot);
  M(g, cyl(2.2, 2.3, 0.07, N), mats.stoneDark, 0, 0.035, 0, platRot);
  M(g, box(1.16, 0.15, 0.28), mats.marble, 0, 0.21, -1.98);
  M(g, box(1.24, 0.13, 0.28), mats.marble, 0, 0.085, -2.22);

  const base = 0.3;
  const R = 1.4;
  const bodyH = 2.05;
  const apothem = R * Math.cos(Math.PI / N);
  const sideW = 2 * R * Math.sin(Math.PI / N);

  // columns
  for (let k = 0; k < N; k++) {
    const a = rot + (k * TAU) / N;
    const x = Math.cos(a) * R, z = Math.sin(a) * R;
    M(g, cyl(0.072, 0.082, bodyH, 8), mats.cinnabar, x, base + bodyH / 2, z);
    M(g, cyl(0.105, 0.105, 0.07, 8), mats.stone, x, base + 0.035, z);
    M(g, cyl(0.098, 0.098, 0.055, 8), mats.gold, x, base + bodyH - 0.16, z);
  }

  // beams, benches and back rails
  for (let k = 0; k < N; k++) {
    const th = rot + ((k + 0.5) * TAU) / N;
    const cx = Math.cos(th), cz = Math.sin(th);
    const tangentRot = th + Math.PI / 2;
    M(g, box(sideW * 0.94, 0.16, 0.14), mats.redDark, cx * (apothem - 0.01), base + bodyH - 0.15, cz * (apothem - 0.01), tangentRot);
    M(g, box(sideW * 0.9, 0.055, 0.17), mats.gold, cx * (apothem + 0.0), base + bodyH - 0.055, cz * (apothem + 0.0), tangentRot);
    M(g, box(sideW * 0.68, 0.09, 0.24), mats.jade, cx * (apothem + 0.1), base + bodyH - 0.01, cz * (apothem + 0.1), tangentRot);
    // bracket blocks at corners
    for (const s of [0, 1]) {
      const a2 = rot + (k + s) * TAU / N;
      M(g, box(0.14, 0.11, 0.28), mats.red, Math.cos(a2) * (R + 0.1), base + bodyH, Math.sin(a2) * (R + 0.1), -a2);
    }
    // benches on sides 1,2,4,5 (entrance 0 and rear 3 stay open)
    if (k === 1 || k === 2 || k === 4 || k === 5) {
      const bx = Math.cos(th) * (apothem - 0.12), bz = Math.sin(th) * (apothem - 0.12);
      M(g, box(sideW * 0.82, 0.07, 0.3), mats.wood, bx, base + 0.42, bz, tangentRot);
      // curved back rail (three points slightly bowed outwards)
      const A = new THREE.Vector3(Math.cos(rot + k * TAU / N) * R * 0.985, base + 0.74, Math.sin(rot + k * TAU / N) * R * 0.985);
      const B = new THREE.Vector3(Math.cos(rot + (k + 1) * TAU / N) * R * 0.985, base + 0.74, Math.sin(rot + (k + 1) * TAU / N) * R * 0.985);
      const Mpt = A.clone().lerp(B, 0.5).multiplyScalar(1.035);
      M(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([A, Mpt, B], false, 'centripetal', 0.5), 8, 0.035, 5, false), mats.redDark);
      for (const f of [0.3, 0.7]) {
        const p = A.clone().lerp(B, f);
        M(g, new THREE.CylinderGeometry(0.022, 0.026, 0.36, 5), mats.red, p.x, base + 0.58, p.z);
      }
      // bench legs
      for (const f of [0.25, 0.75]) {
        const p = A.clone().lerp(B, f).multiplyScalar(0.94);
        M(g, box(0.06, 0.4, 0.24), mats.redDark, p.x, base + 0.2, p.z, tangentRot);
      }
    }
  }

  // roof
  const eaveY = base + bodyH - 0.24;
  addPolyRoof(ctx, g, {
    sides: N, radius: 2.46, rise: 1.26, upturn: 0.62, rotation: rot, y: eaveY,
    material: mats.roofJade, trimMaterial: mats.gold, trimRadius: 0.055, ridgeRadius: 0.043, curl: 0.33,
    lanterns: [0, 1, 3, 4], lanternScale: 0.66, name: 'tingquan-roof',
  });
  // finial
  const apex = eaveY + 1.26;
  const fin = new THREE.Group();
  fin.position.y = apex;
  M(fin, cyl(0.12, 0.17, 0.14, 8), mats.gold, 0, 0.05, 0);
  M(fin, new THREE.SphereGeometry(0.14, 10, 8), mats.gold, 0, 0.2, 0);
  M(fin, new THREE.TorusGeometry(0.14, 0.03, 6, 16), mats.gold, 0, 0.31, 0, 0, Math.PI / 2);
  M(fin, new THREE.SphereGeometry(0.085, 8, 6), mats.gold, 0, 0.4, 0);
  M(fin, cyl(0.024, 0.055, 0.38, 6), mats.gold, 0, 0.62, 0);
  M(fin, new THREE.ConeGeometry(0.035, 0.16, 6), mats.gold, 0, 0.88, 0);
  g.add(fin);

  // plaque on the entrance side (faces -Z)
  const plaque = createPlaque(ctx, '听泉亭', 1.06, 0.4, { bg: '#102018', bg2: '#1e3b2d', fg: '#f5d488' });
  plaque.position.set(0, base + bodyH - 0.57, -(apothem + 0.11));
  plaque.rotation.y = Math.PI;
  g.add(plaque);

  g.userData = { base, R, bodyH, apex, floorY: base };
  return g;
}

/* ================================================================== */
/*  Generic timber hall (open front, hip roof)                         */
/* ================================================================== */

export function createHall(ctx, opts) {
  const mats = ctx.mats;
  const {
    width = 3.4, depth = 2.4, bodyH = 2.0, roofRise = 1.05, roofMat = mats.roofSlate,
    plaqueText = '', plaqueOpts = {}, lanternScale = 0.76, lanternColor = 'warm', name = 'hall',
    backWindow = true, columnMat = mats.cinnabar, stepSide = 1,
  } = opts;
  const g = new THREE.Group();
  g.name = name;
  // stone platform with front steps
  const pw = width + 1.0, pd = depth + 1.0, ph = 0.28;
  M(g, box(pw, ph, pd), mats.stoneWarm, 0, ph / 2, 0);
  M(g, box(pw + 0.24, 0.09, pd + 0.24), mats.stoneDark, 0, 0.045, 0);
  M(g, box(1.22, 0.14, 0.3), mats.stoneWarm, 0, 0.19, pd / 2 + 0.15);
  M(g, box(1.3, 0.13, 0.3), mats.stoneWarm, 0, 0.07, pd / 2 + 0.42);

  const base = ph;
  const zF = depth / 2 - 0.08;
  const zB = -depth / 2 + 0.08;
  const xs = [-(width / 2 - 0.08), -(width / 2) * 0.36, (width / 2) * 0.36, width / 2 - 0.08];
  // columns
  for (const x of xs) {
    for (const z of [zF, zB]) {
      M(g, cyl(0.075, 0.085, bodyH, 8), columnMat, x, base + bodyH / 2, z);
      M(g, cyl(0.108, 0.108, 0.075, 8), mats.stone, x, base + 0.037, z);
      M(g, cyl(0.1, 0.1, 0.055, 8), mats.gold, x, base + bodyH - 0.16, z);
    }
  }
  // walls: back and rear halves of the sides
  M(g, box(width - 0.12, bodyH - 0.08, 0.11), mats.plaster, 0, base + (bodyH - 0.08) / 2, -depth / 2 + 0.035);
  const sideWallDepth = depth * 0.46;
  const sideWallZ = -depth / 2 + 0.04 + sideWallDepth / 2;
  for (const sx of [-1, 1]) {
    M(g, box(0.11, bodyH - 0.08, sideWallDepth), mats.plaster, sx * (width / 2 - 0.02), base + (bodyH - 0.08) / 2, sideWallZ);
    // little round lattice window on each side wall
    const win = M(g, new THREE.CircleGeometry(0.3, 24), mats.window, sx * (width / 2 + 0.045), base + bodyH * 0.62, sideWallZ, sx * Math.PI / 2, 0, 0, false, true);
    win.castShadow = false;
  }
  if (backWindow) {
    M(g, new THREE.PlaneGeometry(width * 0.4, bodyH * 0.46), mats.window, 0, base + bodyH * 0.58, -depth / 2 + 0.1);
    // dark timber frame
    M(g, box(width * 0.44, 0.06, 0.08), mats.woodDark, 0, base + bodyH * 0.58 + bodyH * 0.24, -depth / 2 + 0.11);
    M(g, box(width * 0.44, 0.06, 0.08), mats.woodDark, 0, base + bodyH * 0.58 - bodyH * 0.24, -depth / 2 + 0.11);
  }
  // top beams
  M(g, box(width + 0.02, 0.16, 0.16), mats.redDark, 0, base + bodyH - 0.13, zF);
  M(g, box(width + 0.02, 0.16, 0.16), mats.redDark, 0, base + bodyH - 0.13, zB);
  M(g, box(0.16, 0.16, depth), mats.redDark, xs[0], base + bodyH - 0.13, 0);
  M(g, box(0.16, 0.16, depth), mats.redDark, xs[3], base + bodyH - 0.13, 0);
  // lower tie beams across the side bays
  for (const sx of [-1, 1]) {
    const x0 = sx * (xs[0] * -1 - 0.08 + 0.08);
    const xa = sx * (width / 2 - 0.08), xb = sx * ((width / 2) * 0.36);
    M(g, box(Math.abs(xa - xb), 0.1, 0.1), mats.redDark, (xa + xb) / 2, base + 0.48, zF);
  }
  // bracket blocks stepping outwards under the eaves
  for (const x of xs) {
    M(g, box(0.22, 0.11, 0.3), mats.red, x, base + bodyH + 0.0, zF + 0.1);
    M(g, box(0.15, 0.1, 0.46), mats.jade, x, base + bodyH + 0.065, zF + 0.19);
    M(g, box(0.22, 0.11, 0.3), mats.red, x, base + bodyH + 0.0, zB - 0.1);
    M(g, box(0.15, 0.1, 0.46), mats.jade, x, base + bodyH + 0.065, zB - 0.19);
  }
  // warm timber floor
  M(g, box(width - 0.16, 0.04, depth - 0.16), mats.wood, 0, base + 0.02, 0, 0, 0, 0, false, true);

  // roof
  const roofW = width + 1.15, roofD = depth + 1.15;
  const eaveY = base + bodyH - 0.2;
  const lx = width / 2 + 0.42, lz = depth / 2 + 0.42;
  addHipRoof(ctx, g, {
    width: roofW, depth: roofD, rise: roofRise, upturn: 0.5, y: eaveY, material: roofMat,
    trimMaterial: mats.gold, trimRadius: 0.055, ridgeRadius: 0.058, curl: 0.3,
    lanterns: [
      { x: -lx, z: lz, scale: lanternScale }, { x: lx, z: lz, scale: lanternScale },
      { x: -lx, z: -lz, scale: lanternScale * 0.85 }, { x: lx, z: -lz, scale: lanternScale * 0.85 },
    ],
    lanternColor, name: name + '-roof',
  });
  // plaque above the entrance
  if (plaqueText) {
    const plq = createPlaque(ctx, plaqueText, Math.min(width * 0.42, 1.42), 0.42, plaqueOpts);
    plq.position.set(0, base + bodyH - 0.52, depth / 2 + 0.04);
    g.add(plq);
  }
  g.userData = {
    base, width, depth, bodyH, xs, zF, zB, eaveY, apexY: eaveY + roofRise, roofW, roofD, floorY: base + 0.045,
  };
  return g;
}

/* ================================================================== */
/*  Front ceremonial gate 南北阁牌坊                                     */
/* ================================================================== */

export function createPaifang(ctx) {
  const mats = ctx.mats;
  const g = new THREE.Group();
  g.name = 'nanbei-gate';
  const pillars = [
    { x: -1.62, h: 2.46 }, { x: -0.5, h: 3.12 }, { x: 0.5, h: 3.12 }, { x: 1.62, h: 2.46 },
  ];
  for (const p of pillars) {
    M(g, box(0.44, 0.3, 0.56), mats.stone, p.x, 0.15, 0);
    M(g, box(0.36, 0.12, 0.46), mats.stoneDark, p.x, 0.33, 0);
    M(g, cyl(0.1, 0.115, p.h, 10), mats.cinnabar, p.x, p.h / 2, 0);
    M(g, cyl(0.135, 0.135, 0.075, 10), mats.gold, p.x, 0.44, 0);
    M(g, cyl(0.13, 0.13, 0.065, 10), mats.gold, p.x, p.h - 0.035, 0);
    // stone drum supports
    M(g, new THREE.CylinderGeometry(0.16, 0.16, 0.12, 12), mats.marble, p.x, 0.56, 0.22, 0, Math.PI / 2, 0);
    M(g, new THREE.CylinderGeometry(0.16, 0.16, 0.12, 12), mats.marble, p.x, 0.56, -0.22, 0, Math.PI / 2, 0);
  }
  // lintels
  M(g, box(3.62, 0.2, 0.2), mats.redDark, 0, 2.61, 0);
  M(g, box(3.62, 0.045, 0.23), mats.gold, 0, 2.73, 0);
  M(g, box(3.62, 0.045, 0.23), mats.gold, 0, 2.5, 0);
  M(g, box(1.28, 0.17, 0.22), mats.red, 0, 2.02, 0);
  M(g, box(1.28, 0.035, 0.24), mats.gold, 0, 2.115, 0);
  for (const sx of [-1, 1]) {
    M(g, box(1.45, 0.17, 0.2), mats.red, sx * 1.07, 2.12, 0);
    M(g, box(1.45, 0.035, 0.22), mats.gold, sx * 1.07, 2.22, 0);
    M(g, box(1.45, 0.035, 0.22), mats.gold, sx * 1.07, 2.02, 0);
    // little lattice medallions in side bays
    M(g, box(0.56, 0.34, 0.06), mats.window, sx * 1.08, 1.68, 0, 0, 0, 0, false, true);
    M(g, box(0.62, 0.04, 0.09), mats.woodDark, sx * 1.08, 1.87, 0);
    M(g, box(0.62, 0.04, 0.09), mats.woodDark, sx * 1.08, 1.49, 0);
  }
  M(g, box(0.56, 0.68, 0.06), mats.window, 0, 1.66, 0, 0, 0, 0, false, true);
  M(g, box(0.66, 0.05, 0.1), mats.woodDark, 0, 2.02, 0);
  // bracket layers for the roofs
  M(g, box(2.32, 0.11, 0.34), mats.red, 0, 2.83, 0);
  M(g, box(1.95, 0.09, 0.46), mats.jade, 0, 2.885, 0);
  for (const sx of [-1, 1]) {
    const sub = new THREE.Group();
    sub.position.x = sx * 1.18;
    g.add(sub);
    M(sub, box(1.42, 0.1, 0.32), mats.red, 0, 2.56, 0);
    M(sub, box(1.15, 0.085, 0.42), mats.jade, 0, 2.61, 0);
    addHipRoof(ctx, sub, {
      width: 1.48, depth: 0.9, rise: 0.32, upturn: 0.28, y: 2.66, material: mats.roofTeal,
      trimMaterial: mats.gold, trimRadius: 0.038, ridgeRadius: 0.042, curl: 0.26, name: 'gate-side-roof',
    });
  }
  addHipRoof(ctx, g, {
    width: 2.5, depth: 0.96, rise: 0.4, upturn: 0.32, y: 2.93, material: mats.roofTeal,
    trimMaterial: mats.gold, trimRadius: 0.044, ridgeRadius: 0.048, curl: 0.28, name: 'gate-roof',
  });
  // lanterns under outer roofs
  for (const sx of [-1, 1]) {
    ctx.addLantern(g, { x: sx * 1.82, y: 2.63, z: 0.38, scale: 0.66, color: 'red', phase: sx * 0.9 });
  }
  // front and rear name plaques
  const front = createPlaque(ctx, '南北阁', 1.2, 0.42, { bg: '#101b2c', bg2: '#223b5c', fg: '#f9d98f' });
  front.position.set(0, 2.29, 0.14);
  g.add(front);
  const back = createPlaque(ctx, '一匣山河', 1.12, 0.36, { bg: '#1a1110', bg2: '#37201d', fg: '#f4cf83' });
  back.position.set(0, 2.29, -0.14);
  back.rotation.y = Math.PI;
  g.add(back);
  return g;
}

/* ================================================================== */
/*  Moon gate wall on the garden island                                */
/* ================================================================== */

export function createMoonGate(ctx) {
  const mats = ctx.mats;
  const g = new THREE.Group();
  g.name = 'moon-gate';
  const W = 2.62, H = 1.48, holeR = 0.58, holeCY = 0.79;
  // extruded wall with circular opening
  const shape = new THREE.Shape();
  shape.moveTo(-W / 2, 0.12);
  shape.lineTo(W / 2, 0.12);
  shape.lineTo(W / 2, H);
  shape.lineTo(-W / 2, H);
  shape.closePath();
  const hole = new THREE.Path();
  hole.absarc(0, holeCY, holeR, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.2, bevelEnabled: false, curveSegments: 40 });
  geo.translate(0, 0, -0.1);
  const wall = M(g, geo, mats.plaster, 0, 0, 0);
  wall.castShadow = true;
  wall.receiveShadow = true;
  // base course
  M(g, box(W + 0.12, 0.16, 0.3), mats.stoneDark, 0, 0.06, 0);
  M(g, box(W + 0.06, 0.07, 0.26), mats.stone, 0, 0.17, 0);
  // grey stone circular frame both sides
  for (const z of [0.112, -0.112]) {
    M(g, new THREE.TorusGeometry(holeR + 0.012, 0.06, 8, 48), mats.stoneDark, 0, holeCY, z);
  }
  // tiled cap
  addHipRoof(ctx, g, {
    width: W + 0.42, depth: 0.62, rise: 0.22, upturn: 0.21, y: H, material: mats.roofSlate,
    trimMaterial: mats.gold, trimRadius: 0.036, ridgeRadius: 0.04, curl: 0.24, name: 'moongate-roof',
  });
  // step stone at the opening
  M(g, box(0.92, 0.06, 0.46), mats.stoneWarm, 0, 0.1, 0);
  // tiny hanging paper lanterns on either side of the opening (front face +Z)
  for (const sx of [-1, 1]) {
    M(g, box(0.07, 0.07, 0.28), mats.woodDark, sx * 0.92, 1.14, 0.2);
    ctx.addLantern(g, { x: sx * 0.92, y: 1.12, z: 0.34, scale: 0.42, color: 'warm', phase: sx * 0.7, amp: 0.05 });
  }
  return g;
}

/* ================================================================== */
/*  Scholar's courtyard 墨香斋                                          */
/* ================================================================== */

function wallSegment(g, mats, { x, z, w, d, h = 1.15, y = 0 }) {
  const wall = M(g, box(w, h, d), mats.plaster, x, y + h / 2, z);
  const cap = M(g, box(w + 0.09, 0.075, d + 0.09), mats.roofSlate, x, y + h + 0.037, z);
  if (d > w) {
    M(g, box(0.07, 0.06, d + 0.03), mats.roofSlate, x, y + h + 0.095, z);
  } else {
    M(g, box(w + 0.03, 0.06, 0.07), mats.roofSlate, x, y + h + 0.095, z);
  }
  M(g, box(w + 0.04, 0.14, d + 0.04), mats.stoneDark, x, y + 0.07, z);
  return wall;
}

export function createCourtyard(ctx) {
  const mats = ctx.mats;
  const g = new THREE.Group();
  g.name = 'moxiang-courtyard';
  const H = 1.16;
  // perimeter walls with a gate gap in front
  wallSegment(g, mats, { x: 0, z: -1.6, w: 4.2, d: 0.16, h: H });
  wallSegment(g, mats, { x: -2.1, z: 0, w: 0.16, d: 3.2, h: H });
  wallSegment(g, mats, { x: 2.1, z: 0, w: 0.16, d: 3.2, h: H });
  wallSegment(g, mats, { x: -1.35, z: 1.6, w: 1.5, d: 0.16, h: H });
  wallSegment(g, mats, { x: 1.35, z: 1.6, w: 1.5, d: 0.16, h: H });

  // courtyard paving
  M(g, box(3.98, 0.06, 2.98), mats.stoneWarm, 0, 0.03, 0, 0, 0, 0, false, true);
  // decorative gravel circle with stone border
  const gr = M(g, new THREE.CircleGeometry(0.62, 40), mats.gravel, -0.85, 0.066, 0.76, 0, -Math.PI / 2, 0, false, true);
  M(g, new THREE.TorusGeometry(0.65, 0.04, 6, 40), mats.stoneDark, -0.85, 0.068, 0.76, 0, Math.PI / 2, 0, false, true);

  // gate pillars, lintel, small tiled roof and plaque
  for (const sx of [-1, 1]) {
    M(g, box(0.24, 1.64, 0.34), mats.plaster, sx * 0.62, 0.82, 1.6);
    M(g, box(0.3, 0.18, 0.4), mats.stoneDark, sx * 0.62, 0.09, 1.6);
    M(g, box(0.28, 0.07, 0.38), mats.gold, sx * 0.62, 1.65, 1.6);
  }
  M(g, box(1.5, 0.16, 0.22), mats.redDark, 0, 1.46, 1.6);
  M(g, box(1.5, 0.04, 0.24), mats.gold, 0, 1.55, 1.6);
  addHipRoof(ctx, g, {
    width: 1.86, depth: 0.7, rise: 0.26, upturn: 0.23, y: 1.68, material: mats.roofSlate,
    trimMaterial: mats.gold, trimRadius: 0.038, ridgeRadius: 0.04, curl: 0.24, name: 'courtyard-gate-roof',
  });
  const gatePlaque = createPlaque(ctx, '墨香斋', 0.86, 0.29, { bg: '#1a1310', bg2: '#33241a', fg: '#f5d48b' });
  gatePlaque.position.set(0, 1.33, 1.78);
  g.add(gatePlaque);

  // gate lanterns
  for (const sx of [-1, 1]) {
    ctx.addLantern(g, { x: sx * 0.52, y: 1.5, z: 1.86, scale: 0.46, color: 'warm', phase: sx * 0.8, amp: 0.055 });
  }

  // inner hall
  const hall = createHall(ctx, {
    width: 2.42, depth: 1.08, bodyH: 1.58, roofRise: 0.72, roofMat: mats.roofSlate,
    plaqueText: '耕读传家', plaqueOpts: { bg: '#1c1410', bg2: '#392619', fg: '#f2cf85' },
    lanternScale: 0.56, lanternColor: 'warm', name: 'moxiang-hall',
  });
  hall.position.set(0, 0, -0.8);
  g.add(hall);

  // two small standing lanterns by the gravel garden
  addPostLantern(ctx, g, { x: -1.78, y: 0.05, z: 1.25, height: 1.38, scale: 0.5, color: 'warm', arm: 0.24, phase: 0.2 });
  addPostLantern(ctx, g, { x: 1.75, y: 0.05, z: 1.2, height: 1.5, scale: 0.52, color: 'warm', arm: 0.25, phase: 1.1 });

  g.userData = { hall, base: 0.05 };
  return g;
}

/* ================================================================== */
/*  Bridges                                                            */
/* ================================================================== */

function deckGeometry(xc, z0, z1, halfWidth, yFn, { cols = 5, rows = 42, camber = 0.0, yOffset = 0, uvAcross = 1.5, uvAlong = 1.25 } = {}) {
  const pos = [], uv = [], idx = [];
  const len = z1 - z0;
  for (let j = 0; j <= rows; j++) {
    const t = j / rows;
    const z = lerp(z0, z1, t);
    const y = yFn(z) + yOffset;
    for (let i = 0; i <= cols; i++) {
      const u = i / cols;
      const x = xc + (u - 0.5) * 2 * halfWidth;
      const c = camber * Math.pow(Math.abs(u * 2 - 1), 2.0);
      pos.push(x, y - c, z);
      uv.push(u * uvAcross, (t * len) / uvAlong);
    }
  }
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const a = j * (cols + 1) + i;
      const b = a + (cols + 1);
      const c = a + 1;
      const d = b + 1;
      // x increases to the right, z increases along +Z → this winding faces up
      idx.push(a, b, c, c, b, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function sideBandGeometry(x, z0, z1, yFn, { top = 0.02, bottom = -0.2, rows = 40 } = {}) {
  const pos = [], uv = [], idx = [];
  for (let j = 0; j <= rows; j++) {
    const t = j / rows;
    const z = lerp(z0, z1, t);
    const y = yFn(z);
    pos.push(x, y + top, z, x, y + bottom, z);
    uv.push(t * 8, 1, t * 8, 0);
    if (j < rows) {
      const a = j * 2, b = a + 1, c = a + 2, d = a + 3;
      idx.push(a, b, c, c, b, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

export function createRedBridge(ctx) {
  const mats = ctx.mats;
  const b = BRIDGES.red;
  const yFn = BRIDGE_Y.red;
  const g = new THREE.Group();
  g.name = 'wo-bo-red-bridge';
  const hw = b.halfWidth;
  const redDS = mats.cinnabar.clone(); redDS.side = THREE.DoubleSide;
  const goldDS = mats.gold.clone(); goldDS.side = THREE.DoubleSide;
  // deck
  const deck = M(g, deckGeometry(b.x, b.z0, b.z1, hw, yFn, { cols: 6, rows: 46, camber: 0.045 }), mats.deck, 0, 0, 0, 0, 0, 0, true, true);
  deck.receiveShadow = true;
  // red side beams
  for (const sx of [-1, 1]) {
    M(g, sideBandGeometry(b.x + sx * (hw + 0.015), b.z0, b.z1, yFn, { top: 0.02, bottom: -0.21 }), redDS);
    M(g, sideBandGeometry(b.x + sx * (hw + 0.03), b.z0, b.z1, yFn, { top: -0.015, bottom: -0.06 }), goldDS, 0, 0, 0, 0, 0, 0, false, false);
  }
  // rail posts, balusters, handrails
  const postsT = [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875, 1];
  for (const sx of [-1, 1]) {
    for (const t of postsT) {
      const z = lerp(b.z0, b.z1, t);
      const y = yFn(z);
      const end = t === 0 || t === 1;
      const pw = end ? 0.12 : 0.085;
      M(g, box(pw, end ? 0.8 : 0.7, pw), mats.cinnabar, b.x + sx * (hw - 0.06), y + (end ? 0.4 : 0.35), z);
      M(g, new THREE.SphereGeometry(end ? 0.085 : 0.058, 8, 6), mats.gold, b.x + sx * (hw - 0.06), y + (end ? 0.86 : 0.745), z);
      M(g, box(pw + 0.035, 0.045, pw + 0.035), mats.gold, b.x + sx * (hw - 0.06), y + (end ? 0.79 : 0.69), z);
    }
    // handrails: top and mid
    const railPts = [];
    const midPts = [];
    for (let i = 0; i <= 28; i++) {
      const t = i / 28;
      const z = lerp(b.z0, b.z1, t);
      railPts.push(new THREE.Vector3(b.x + sx * (hw - 0.06), yFn(z) + 0.64, z));
      midPts.push(new THREE.Vector3(b.x + sx * (hw - 0.06), yFn(z) + 0.33, z));
    }
    M(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(railPts, false, 'centripetal', 0.5), 40, 0.055, 6, false), mats.cinnabar);
    M(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(midPts, false, 'centripetal', 0.5), 40, 0.032, 5, false), mats.redDark);
    // balusters between posts
    for (let i = 0; i < 8; i++) {
      for (const f of [0.3, 0.7]) {
        const t = (i + f) / 8;
        const z = lerp(b.z0, b.z1, t);
        M(g, new THREE.CylinderGeometry(0.025, 0.03, 0.58, 5), mats.cinnabar, b.x + sx * (hw - 0.06), yFn(z) + 0.33, z);
      }
    }
  }
  // stone abutments at both ends
  for (const [z, side] of [[b.z0 - 0.04, -1], [b.z1 + 0.04, 1]]) {
    M(g, box(hw * 2 + 0.34, 0.22, 0.3), mats.stone, b.x, yFn(z) - 0.13, z, 0, 0, 0, true, true);
  }
  // lanterns hung on outer posts (two on each side, alternating)
  const lanternSpots = [[-1, 0.22], [1, 0.34], [-1, 0.66], [1, 0.78]];
  for (const [sx, t] of lanternSpots) {
    const z = lerp(b.z0, b.z1, t);
    ctx.addLantern(g, { x: b.x + sx * (hw + 0.12), y: yFn(z) + 0.65, z, scale: 0.56, color: 'red', phase: t * 5.0 + sx });
    // tiny bracket from rail to lantern
    M(g, box(0.2, 0.035, 0.035), mats.woodDark, b.x + sx * (hw + 0.02), yFn(z) + 0.65, z);
  }
  return g;
}

export function createSlabBridge(ctx) {
  const mats = ctx.mats;
  const b = BRIDGES.slab;
  const yFn = BRIDGE_Y.slab;
  const g = new THREE.Group();
  g.name = 'stone-slab-bridge';
  const hw = b.halfWidth;
  const stoneDS = mats.stoneWarm.clone(); stoneDS.side = THREE.DoubleSide;
  M(g, deckGeometry(b.x, b.z0 - 0.25, b.z1 + 0.25, hw, yFn, { cols: 4, rows: 40, camber: 0.025, uvAcross: 1, uvAlong: 1.0 }), mats.slab, 0, 0, 0, 0, 0, 0, true, true);
  // stone side bands
  for (const sx of [-1, 1]) {
    M(g, sideBandGeometry(b.x + sx * (hw + 0.01), b.z0 - 0.25, b.z1 + 0.25, yFn, { top: 0.03, bottom: -0.26 }), stoneDS);
  }
  // supports / piers
  for (const z of [b.z0 + 0.25, lerp(b.z0, b.z1, 0.5), b.z1 - 0.25]) {
    const y = yFn(z);
    const pierH = Math.max(0.35, y - 0.26 - (WATER_LEVEL - 0.5));
    for (const sx of [-1, 1]) {
      M(g, box(0.2, pierH + 0.55, 0.46), mats.stone, b.x + sx * (hw - 0.1), y - 0.24 - pierH / 2 + 0.28, z);
    }
  }
  // posts and low stone railings
  const postsT = [0, 0.2, 0.4, 0.6, 0.8, 1];
  for (const sx of [-1, 1]) {
    for (const t of postsT) {
      const z = lerp(b.z0, b.z1, t);
      const y = yFn(z);
      const end = t === 0 || t === 1;
      const s = end ? 1.25 : 0.92;
      M(g, box(0.13 * s, 0.48 * s, 0.13 * s), mats.stoneWarm, b.x + sx * (hw - 0.015), y + 0.24 * s, z);
      M(g, new THREE.SphereGeometry(0.085 * s, 8, 6), mats.stone, b.x + sx * (hw - 0.015), y + 0.48 * s + 0.07, z);
      M(g, box(0.17 * s, 0.035, 0.17 * s), mats.stoneDark, b.x + sx * (hw - 0.015), y + 0.48 * s + 0.005, z);
    }
    const topPts = [], midPts = [];
    for (let i = 0; i <= 26; i++) {
      const t = i / 26;
      const z = lerp(b.z0, b.z1, t);
      topPts.push(new THREE.Vector3(b.x + sx * (hw - 0.015), yFn(z) + 0.52, z));
      midPts.push(new THREE.Vector3(b.x + sx * (hw - 0.015), yFn(z) + 0.29, z));
    }
    M(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(topPts, false, 'centripetal', 0.5), 36, 0.055, 6, false), mats.stoneWarm);
    M(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(midPts, false, 'centripetal', 0.5), 36, 0.036, 5, false), mats.stone);
    for (let i = 0; i < 5; i++) {
      for (const f of [0.33, 0.67]) {
        const t = (i + f) / 5;
        const z = lerp(b.z0, b.z1, t);
        M(g, box(0.065, 0.24, 0.065), mats.stone, b.x + sx * (hw - 0.015), yFn(z) + 0.39, z);
      }
    }
  }
  // end bollards with small warm lanterns
  for (const [sx, t] of [[-1, 0.12], [1, 0.88]]) {
    const z = lerp(b.z0, b.z1, t);
    ctx.addLantern(g, { x: b.x + sx * (hw + 0.14), y: yFn(z) + 0.56, z, scale: 0.5, color: 'warm', phase: t * 4.0, amp: 0.06 });
    M(g, box(0.22, 0.035, 0.035), mats.stoneDark, b.x + sx * (hw + 0.02), yFn(z) + 0.56, z);
  }
  return g;
}

/* ================================================================== */
/*  Stone lantern (decorative, non-swinging)                           */
/* ================================================================== */

export function createStoneLantern(ctx, scale = 1) {
  const mats = ctx.mats;
  const g = new THREE.Group();
  const add = (geo, mat, y, x = 0, z = 0) => M(g, geo, mat, x, y, z);
  add(cyl(0.24, 0.31, 0.14, 6), mats.stoneDark, 0.07);
  add(cyl(0.11, 0.16, 0.58, 6), mats.stone, 0.43);
  add(cyl(0.27, 0.2, 0.09, 6), mats.stone, 0.77);
  add(box(0.36, 0.3, 0.36), mats.stone, 0.97);
  // glowing paper windows
  for (let k = 0; k < 4; k++) {
    const a = k * Math.PI / 2;
    M(g, new THREE.PlaneGeometry(0.21, 0.2), mats.window, Math.sin(a) * 0.186, 0.97, Math.cos(a) * 0.186, a, 0, 0, false, false);
  }
  add(cyl(0.34, 0.26, 0.16, 6), mats.stoneDark, 1.2);
  add(new THREE.ConeGeometry(0.36, 0.26, 6), mats.stoneDark, 1.42);
  add(new THREE.SphereGeometry(0.075, 8, 6), mats.gold, 1.58);
  g.scale.setScalar(scale);
  return g;
}
