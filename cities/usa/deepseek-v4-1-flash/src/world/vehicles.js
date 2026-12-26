import * as THREE from 'three';
import { LAND, STREETS } from '../core/config.js';
import { mat4, coloredMesh, LoopPath, signTexture, glowTexture, puffTexture, clamp, TAU } from '../core/utils.js';
import { addInteractiveProxy } from './venues.js';

const P = (geom, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) =>
  [geom, color, (x || y || z || rx || ry || rz || sx !== 1 || sy !== 1 || sz !== 1) ? mat4(x, y, z, rx, ry, rz, sx, sy, sz) : null];

const GOLD = '#e6bd6a', GOLD_D = '#a87a2e', CREAM = '#f4ecd9', RED = '#c8342c', MAROON = '#7a2a28', DARK = '#242120', STEEL = '#b9bcc0';

// ═══════════════════════════════════════════════════════════════════════════
//  STREETCAR (St. Charles line)
// ═══════════════════════════════════════════════════════════════════════════
function makeStreetcar(world, M) {
  const g = new THREE.Group();
  g.name = 'streetcar';
  // body (glossy painted parts)
  const body = coloredMesh([
    // trucks & wheels (local y=0 at wheel centre; root sits at 0.148)
    P(new THREE.BoxGeometry(0.4, 0.07, 1.5), '#2b2623', 0, 0.085, 0),
    P(new THREE.BoxGeometry(0.04, 0.075, 0.62), '#332d2a', -0.2, 0.045, 0.42),
    P(new THREE.BoxGeometry(0.04, 0.075, 0.62), '#332d2a', 0.2, 0.045, 0.42),
    P(new THREE.BoxGeometry(0.04, 0.075, 0.62), '#332d2a', -0.2, 0.045, -0.42),
    P(new THREE.BoxGeometry(0.04, 0.075, 0.62), '#332d2a', 0.2, 0.045, -0.42),
    ...[0.46, -0.46].flatMap((z) => [-0.225, 0.225].map((x) => P(new THREE.CylinderGeometry(0.075, 0.075, 0.05, 12), '#1f1c1b', x, 0.0, z, 0, 0, Math.PI / 2))),
    ...[0.46, -0.46].flatMap((z) => [-0.252, 0.252].map((x) => P(new THREE.CylinderGeometry(0.04, 0.04, 0.012, 10), '#8a8378', x, 0.0, z, 0, 0, Math.PI / 2))),
    // red lower body with skirt
    P(new THREE.BoxGeometry(0.52, 0.23, 1.62), RED, 0, 0.295, 0),
    P(new THREE.BoxGeometry(0.49, 0.07, 1.7), '#a82a25', 0, 0.185, 0),
    // cream waist band and letterboard
    P(new THREE.BoxGeometry(0.53, 0.034, 1.64), CREAM, 0, 0.415, 0),
    // cream window band
    P(new THREE.BoxGeometry(0.5, 0.17, 1.6), CREAM, 0, 0.5, 0),
    // window pillars (painted cream so the gaps between glass read as frames)
    // roof: rounded cream roof + clerestory + cap
    P(new THREE.BoxGeometry(0.46, 0.05, 1.36), '#e9dfc9', 0, 0.605, 0),
    ...[-0.71, 0.71].map((z) => P(new THREE.CylinderGeometry(0.225, 0.225, 0.45, 12), '#e9dfc9', 0, 0.605, z, 0, 0, Math.PI / 2, 1, 1, 0.5)),
    P(new THREE.BoxGeometry(0.28, 0.06, 1.12), '#f2e8d3', 0, 0.652, 0),
    ...[-0.57, 0.57].map((z) => P(new THREE.CylinderGeometry(0.14, 0.14, 0.275, 10), '#f2e8d3', 0, 0.652, z, 0, 0, Math.PI / 2, 1, 1, 0.55)),
    P(new THREE.BoxGeometry(0.3, 0.028, 1.2), '#b7332c', 0, 0.693, 0),
    // roof vents
    ...[-0.3, 0, 0.3].map((z) => P(new THREE.CylinderGeometry(0.04, 0.05, 0.035, 8), '#8a7c68', 0, 0.725, z)),
    // dash ends / bumpers
    P(new THREE.BoxGeometry(0.5, 0.1, 0.06), '#a82a25', 0, 0.3, 0.825),
    P(new THREE.BoxGeometry(0.5, 0.09, 0.06), '#a82a25', 0, 0.3, -0.825),
    P(new THREE.BoxGeometry(0.44, 0.035, 0.05), STEEL, 0, 0.185, 0.875),
    P(new THREE.BoxGeometry(0.44, 0.035, 0.05), STEEL, 0, 0.185, -0.875),
    P(new THREE.BoxGeometry(0.3, 0.045, 0.03), '#b9a37e', 0, 0.14, 0.86),
    P(new THREE.BoxGeometry(0.3, 0.045, 0.03), '#b9a37e', 0, 0.14, -0.86),
    // trolley pole base & pole (reaches the wire)
    P(new THREE.BoxGeometry(0.035, 0.045, 0.05), '#2b2623', 0, 0.72, -0.22),
    P(new THREE.CylinderGeometry(0.011, 0.016, 1.09, 6), '#3a332e', 0, 1.12, -0.47, -0.52, 0, 0),
    P(new THREE.SphereGeometry(0.022, 6, 5), '#2b2623', 0, 1.6, -0.74),
    P(new THREE.CylinderGeometry(0.005, 0.005, 0.62, 4), '#d9c9a8', 0, 0.82, -0.56, -0.95, 0, 0),
    // side step / running boards
    P(new THREE.BoxGeometry(0.04, 0.022, 0.7), '#3a332e', -0.28, 0.16, 0.1),
    P(new THREE.BoxGeometry(0.04, 0.022, 0.7), '#3a332e', 0.28, 0.16, 0.1),
  ], M.gloss, 'streetcarBody');
  g.add(body);

  // illuminated windows & lamps
  const gl = [];
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const z = -0.55 + i * 0.22;
      gl.push(P(new THREE.BoxGeometry(0.016, 0.12, 0.165), i % 3 === 1 ? '#ffe2b4' : '#ffd28c', sx * 0.253, 0.502, z));
    }
    for (let i = 0; i < 4; i++) gl.push(P(new THREE.BoxGeometry(0.014, 0.036, 0.17), '#ffdfa8', sx * 0.143, 0.655, -0.36 + i * 0.24));
  }
  for (const sz of [-1, 1]) {
    gl.push(P(new THREE.BoxGeometry(0.36, 0.11, 0.016), '#ffd898', 0, 0.503, sz * 0.803));
    gl.push(P(new THREE.SphereGeometry(0.036, 8, 6), '#fff0c0', 0, 0.353, sz * 0.85, 0, 0, 0, 1, 1, 0.5));
    for (const sx of [-1, 1]) {
      gl.push(P(new THREE.SphereGeometry(0.042, 8, 6), '#fff3c8', sx * 0.16, 0.36, sz * 0.852, 0, 0, 0, 1, 1, 0.6));
      gl.push(P(new THREE.SphereGeometry(0.028, 6, 5), '#ff4a3a', sx * 0.16, 0.27, sz * 0.853, 0, 0, 0, 1, 1, 0.6));
    }
  }
  const glass = coloredMesh(gl, M.glass, 'streetcarGlass');
  g.add(glass);

  // route boards
  for (const sx of [-1, 1]) {
    const tex = signTexture('', {
      w: 512, h: 96, radius: 6, bg: '#f1e5cd', border: '#7a2a28', borderWidth: 4,
      lines: [{ text: 'ST. CHARLES', font: '700 54px "Arial Narrow", Arial, sans-serif', color: '#5a1f1c', spacing: 3 }],
    });
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide, toneMapped: true });
    mat.color.setScalar(0.94); mat.userData.signBase = 0.94; world.signMats.push(mat);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.075), mat);
    m.position.set(sx * 0.264, 0.42, 0.0);
    m.rotation.y = sx * Math.PI / 2;
    g.add(m);
    // front number board
    const nm = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.07), mat);
    if (sx > 0) { nm.position.set(0, 0.63, 0.745); nm.rotation.y = 0; g.add(nm); }
  }

  // soft glow halo sprites front & rear
  const halos = [];
  for (const sz of [1, -1]) {
    const sm = new THREE.SpriteMaterial({ map: glowTexture(), color: sz > 0 ? 0xffd9a0 : 0xff6a4a, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending });
    const sp = new THREE.Sprite(sm);
    sp.position.set(0, 0.36, sz * 0.88);
    sp.scale.setScalar(sz > 0 ? 0.5 : 0.3);
    g.add(sp); halos.push(sm);
  }

  g.position.y = 0.148;
  return { g, halos };
}

// ═══════════════════════════════════════════════════════════════════════════
//  VINTAGE CAR
// ═══════════════════════════════════════════════════════════════════════════
function makeCar(world, M, { color = '#8ecfb8', convertible = false, taxi = false }) {
  const g = new THREE.Group();
  g.name = 'car';
  const dark = new THREE.Color(color).multiplyScalar(0.72);
  const parts = [
    // chassis + wheels
    P(new THREE.BoxGeometry(0.3, 0.045, 0.78), '#211f1e', 0, 0.075, 0),
    ...[0.25, -0.25].flatMap((z) => [-0.165, 0.165].map((x) => P(new THREE.CylinderGeometry(0.052, 0.052, 0.042, 12), '#1c1a19', x, 0.055, z, 0, 0, Math.PI / 2))),
    ...[0.25, -0.25].flatMap((z) => [-0.19, 0.19].map((x) => P(new THREE.CylinderGeometry(0.03, 0.03, 0.01, 10), '#e6dfd0', x, 0.055, z, 0, 0, Math.PI / 2))),
    // body
    P(new THREE.BoxGeometry(0.335, 0.1, 0.8), color, 0, 0.135, 0),
    P(new THREE.BoxGeometry(0.335, 0.035, 0.82), dark, 0, 0.09, 0),
    // hood & trunk
    P(new THREE.BoxGeometry(0.3, 0.055, 0.26), color, 0, 0.2, 0.255),
    P(new THREE.BoxGeometry(0.31, 0.022, 0.24), dark, 0, 0.232, 0.25),
    P(new THREE.BoxGeometry(0.3, 0.06, 0.2), color, 0, 0.2, -0.285),
    // front fenders & rear fenders
    ...[-1, 1].flatMap((sx) => [0.25, -0.25].map((z) => P(new THREE.BoxGeometry(0.055, 0.04, 0.2), dark, sx * 0.172, 0.115, z))),
    // grille, bumpers, lights trim
    P(new THREE.BoxGeometry(0.17, 0.06, 0.03), '#d6d0c4', 0, 0.155, 0.395),
    P(new THREE.BoxGeometry(0.14, 0.04, 0.032), '#2a2624', 0, 0.155, 0.397),
    P(new THREE.BoxGeometry(0.34, 0.032, 0.035), STEEL, 0, 0.095, 0.41),
    P(new THREE.BoxGeometry(0.34, 0.032, 0.035), STEEL, 0, 0.095, -0.41),
    // tail fins
    ...[-1, 1].map((sx) => P(new THREE.BoxGeometry(0.035, 0.045, 0.16), dark, sx * 0.15, 0.215, -0.32)),
  ];
  if (!convertible) {
    parts.push(
      P(new THREE.BoxGeometry(0.27, 0.09, 0.3), color, 0, 0.235, -0.05),
      P(new THREE.BoxGeometry(0.295, 0.03, 0.27), color, 0, 0.298, -0.055),
      // pillars
      ...[-1, 1].flatMap((sx) => [0.1, -0.2].map((z) => P(new THREE.BoxGeometry(0.028, 0.085, 0.028), color, sx * 0.135, 0.245, z))),
      // side chrome trim
      P(new THREE.BoxGeometry(0.012, 0.018, 0.78), '#e9e2d2', 0.172, 0.165, 0),
      P(new THREE.BoxGeometry(0.012, 0.018, 0.78), '#e9e2d2', -0.172, 0.165, 0),
    );
  } else {
    // seats & two passengers
    parts.push(
      P(new THREE.BoxGeometry(0.25, 0.06, 0.08), '#b23a48', 0, 0.22, -0.02),
      P(new THREE.BoxGeometry(0.25, 0.07, 0.06), '#b23a48', 0, 0.225, -0.19),
      P(new THREE.BoxGeometry(0.26, 0.02, 0.2), '#2a2320', 0, 0.2, -0.1),
    );
  }
  if (taxi) {
    parts.push(
      P(new THREE.BoxGeometry(0.3, 0.035, 0.28), '#2b2b30', 0, 0.315, -0.055),
      P(new THREE.BoxGeometry(0.34, 0.02, 0.66), '#2b2b30', 0, 0.19, 0, 0, 0, 0),
    );
  }
  const body = coloredMesh(parts, M.gloss, 'carBody');
  g.add(body);

  // glass & lights
  const gl = [
    ...[-1, 1].flatMap((sx) => (convertible
      ? [P(new THREE.BoxGeometry(0.014, 0.075, 0.26), '#cfe6ea', sx * 0.138, 0.263, 0.075, -0.35, 0, 0)]
      : [P(new THREE.BoxGeometry(0.014, 0.075, 0.12), '#cfe6ea', sx * 0.137, 0.243, 0.035), P(new THREE.BoxGeometry(0.014, 0.075, 0.12), '#cfe6ea', sx * 0.137, 0.243, -0.135)])),
    P(new THREE.BoxGeometry(0.24, 0.075, 0.014), '#cfe6ea', 0, 0.243, 0.1, -0.25, 0, 0),
    P(new THREE.BoxGeometry(0.24, 0.07, 0.014), '#cfe6ea', 0, 0.243, -0.2, 0.2, 0, 0),
    // headlights & tail lights
    ...[-1, 1].flatMap((sx) => [
      P(new THREE.SphereGeometry(0.036, 8, 6), '#fff0c4', sx * 0.12, 0.178, 0.398, 0, 0, 0, 1, 1, 0.55),
      P(new THREE.SphereGeometry(0.022, 6, 5), '#ff4a3a', sx * 0.13, 0.19, -0.49, 0, 0, 0, 1, 1, 0.6),
    ]),
  ];
  if (taxi) gl.push(P(new THREE.BoxGeometry(0.14, 0.045, 0.07), '#ffe7a2', 0, 0.348, -0.055));
  if (convertible) {
    gl.push(P(new THREE.SphereGeometry(0.045, 7, 6), '#f1c7a1', 0.06, 0.315, -0.075), P(new THREE.SphereGeometry(0.045, 7, 6), '#e3b08a', -0.065, 0.315, -0.075));
  }
  const glass = coloredMesh(gl, M.glass, 'carGlass');
  g.add(glass);
  if (convertible) {
    const hats = coloredMesh([
      P(new THREE.CylinderGeometry(0.075, 0.078, 0.012, 10), '#f4ecd8', 0.06, 0.36, -0.075),
      P(new THREE.CylinderGeometry(0.042, 0.048, 0.045, 8), '#f4ecd8', 0.06, 0.38, -0.075),
      P(new THREE.SphereGeometry(0.05, 8, 5), '#7b3fa0', -0.065, 0.36, -0.075, 0, 0, 0, 1, 0.55, 1.15),
    ], M.gloss, 'carHats');
    g.add(hats);
  }

  // headlight halo sprites
  const haloMats = [];
  for (const sx of [-1, 1]) {
    const sm = new THREE.SpriteMaterial({ map: glowTexture(), color: 0xffdf9e, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending });
    const sp = new THREE.Sprite(sm);
    sp.position.set(sx * 0.12, 0.178, 0.41);
    sp.scale.setScalar(0.22);
    g.add(sp); haloMats.push(sm);
  }
  g.position.y = 0.02;
  return { g, haloMats };
}

// ═══════════════════════════════════════════════════════════════════════════
//  MULE-DRAWN CARRIAGE
// ═══════════════════════════════════════════════════════════════════════════
function makeCarriage(world, M, rng) {
  const g = new THREE.Group();
  g.name = 'carriage';
  // Local +z forward. Mule ahead at z ≈ +0.55..1.05, carriage behind z ≈ -0.5..0.25.
  const mule = coloredMesh([
    // body
    P(new THREE.CapsuleGeometry(0.1, 0.3, 4, 8), '#6b4e3a', 0, 0.36, 0.72, Math.PI / 2, 0, 0),
    P(new THREE.SphereGeometry(0.105, 8, 6), '#5e4433', 0, 0.36, 0.55, 0, 0, 0, 0.95, 1.05, 1),
    // neck
    P(new THREE.CylinderGeometry(0.05, 0.07, 0.24, 7), '#6b4e3a', 0, 0.48, 0.93, 0.5, 0, 0),
    // head
    P(new THREE.BoxGeometry(0.1, 0.11, 0.2), '#6b4e3a', 0, 0.585, 1.04, 0.35, 0, 0),
    P(new THREE.BoxGeometry(0.075, 0.07, 0.1), '#d8c7b0', 0, 0.545, 1.12, 0.35, 0, 0),
    // ears
    P(new THREE.ConeGeometry(0.024, 0.11, 5), '#5e4433', -0.04, 0.68, 0.97, -0.3, 0, -0.2),
    P(new THREE.ConeGeometry(0.024, 0.11, 5), '#5e4433', 0.04, 0.68, 0.97, -0.3, 0, 0.2),
    // legs
    ...[[-0.055, 0.85], [0.055, 0.85], [-0.055, 0.6], [0.055, 0.6]].map(([x, z]) => P(new THREE.CylinderGeometry(0.022, 0.018, 0.3, 6), '#5a4131', x, 0.15, z)),
    // hooves
    ...[[-0.055, 0.85], [0.055, 0.85], [-0.055, 0.6], [0.055, 0.6]].map(([x, z]) => P(new THREE.CylinderGeometry(0.026, 0.03, 0.035, 6), '#2a2420', x, 0.018, z)),
    // tail
    P(new THREE.CylinderGeometry(0.014, 0.02, 0.24, 5), '#3a2a20', 0, 0.34, 0.42, -0.35, 0, 0),
    // harness collar & shaft
    P(new THREE.TorusGeometry(0.075, 0.018, 5, 10), '#c0392b', 0, 0.46, 0.9, 0.5, 0, 0),
    P(new THREE.BoxGeometry(0.02, 0.02, 0.62), '#3a2a20', -0.085, 0.26, 0.44, -0.12, 0, 0),
    P(new THREE.BoxGeometry(0.02, 0.02, 0.62), '#3a2a20', 0.085, 0.26, 0.44, -0.12, 0, 0),
    P(new THREE.BoxGeometry(0.24, 0.018, 0.018), '#c0392b', 0, 0.41, 0.55), // saddle girth
    // carriage body
    P(new THREE.BoxGeometry(0.36, 0.1, 0.56), '#1f3b33', 0, 0.36, -0.18),
    P(new THREE.BoxGeometry(0.34, 0.05, 0.5), '#942f2b', 0, 0.44, -0.18),
    P(new THREE.BoxGeometry(0.36, 0.07, 0.055), '#1f3b33', 0, 0.46, 0.1),
    // passenger bench back
    P(new THREE.BoxGeometry(0.33, 0.2, 0.05), '#942f2b', 0, 0.56, -0.46, -0.14, 0, 0),
    // driver bench
    P(new THREE.BoxGeometry(0.32, 0.07, 0.12), '#2a2320', 0, 0.55, 0.13),
    P(new THREE.BoxGeometry(0.33, 0.18, 0.045), '#2a2320', 0, 0.63, 0.065, -0.12, 0, 0),
    // folding hood (folded back)
    P(new THREE.CylinderGeometry(0.18, 0.18, 0.34, 10, 1, false, 0, Math.PI), '#2a2320', 0, 0.32, -0.46, 0, 0, Math.PI / 2, 1, 1, 0.45),
    // wheels: rear big, front small
    ...[-0.2, 0.2].flatMap((x) => [
      P(new THREE.CylinderGeometry(0.2, 0.2, 0.035, 16), '#2a2320', x, 0.2, -0.28, 0, 0, Math.PI / 2),
      P(new THREE.CylinderGeometry(0.15, 0.15, 0.037, 14), '#c9a25c', x, 0.2, -0.28, 0, 0, Math.PI / 2, 1, 1, 1),
      P(new THREE.CylinderGeometry(0.16, 0.16, 0.04, 14), '#5a3a2a', x, 0.16, -0.02, 0, 0, Math.PI / 2),
      P(new THREE.CylinderGeometry(0.04, 0.04, 0.05, 8), '#c9a25c', x, 0.16, -0.02, 0, 0, Math.PI / 2),
      P(new THREE.BoxGeometry(0.022, 0.022, 0.62), '#2a2320', x, 0.25, -0.2, 0.05, 0, 0),
    ]),
    // lantern posts
    ...[-0.19, 0.19].map((x) => P(new THREE.CylinderGeometry(0.012, 0.014, 0.2, 5), '#2a2320', x, 0.62, 0.14)),
    // driver
    P(new THREE.CylinderGeometry(0.06, 0.075, 0.18, 8), '#7b3fa0', 0, 0.67, 0.13),
    P(new THREE.SphereGeometry(0.05, 8, 6), '#c98f66', 0, 0.82, 0.13),
    P(new THREE.CylinderGeometry(0.085, 0.09, 0.012, 10), '#f2c14e', 0, 0.845, 0.13),
    P(new THREE.CylinderGeometry(0.045, 0.05, 0.045, 8), '#f2c14e', 0, 0.868, 0.13),
    P(new THREE.CylinderGeometry(0.018, 0.022, 0.14, 5), '#7b3fa0', -0.075, 0.66, 0.16, -0.7, 0, 0.2),
    P(new THREE.CylinderGeometry(0.018, 0.022, 0.14, 5), '#7b3fa0', 0.075, 0.66, 0.16, -0.7, 0, -0.2),
    // passengers (two silhouettes)
    P(new THREE.CylinderGeometry(0.055, 0.07, 0.15, 8), '#e9a23b', -0.075, 0.55, -0.2),
    P(new THREE.SphereGeometry(0.045, 7, 6), '#e3b08a', -0.075, 0.67, -0.2),
    P(new THREE.CylinderGeometry(0.048, 0.048, 0.04, 8), '#f4ecd8', -0.075, 0.7, -0.2),
    P(new THREE.SphereGeometry(0.06, 8, 6), '#e3b08a', 0.075, 0.69, -0.2),
    P(new THREE.CylinderGeometry(0.088, 0.092, 0.012, 10), '#f4ecd8', 0.075, 0.705, -0.2),
    P(new THREE.CylinderGeometry(0.055, 0.07, 0.14, 8), '#3d6e8f', 0.075, 0.55, -0.2),
  ], M.gloss, 'carriageBody');
  g.add(mule);
  const gl = coloredMesh([
    P(new THREE.SphereGeometry(0.032, 8, 6), '#ffe1a0', -0.19, 0.745, 0.14),
    P(new THREE.SphereGeometry(0.032, 8, 6), '#ffe1a0', 0.19, 0.745, 0.14),
  ], M.glass, 'carriageGlass');
  g.add(gl);
  const haloMats = [];
  for (const sx of [-0.19, 0.19]) {
    const sm = new THREE.SpriteMaterial({ map: glowTexture(), color: 0xffcf8a, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending });
    const sp = new THREE.Sprite(sm); sp.position.set(sx, 0.745, 0.15); sp.scale.setScalar(0.34); g.add(sp); haloMats.push(sm);
  }
  g.position.y = 0.018;
  return { g, haloMats };
}

// ═══════════════════════════════════════════════════════════════════════════
//  S.S. NATCHEZ — sternwheeler
// ═══════════════════════════════════════════════════════════════════════════
function makeRiverboat(world, M) {
  const root = new THREE.Group();
  root.name = 'natchez';
  const WHITE = '#f4eee0', WHITE_D = '#d9d0be', HULL = '#7a2a28', HULL_D = '#5b1e1d', TRIM = '#2f6f57', GOLDC = '#e6bd6a';

  // hull shape (sailing +z = bow), extruded from plan shape
  const shape = new THREE.Shape();
  shape.moveTo(-0.52, -2.0); shape.lineTo(0.52, -2.0); shape.lineTo(0.68, -1.1); shape.lineTo(0.66, 1.15);
  shape.quadraticCurveTo(0.52, 2.0, 0, 2.28); shape.quadraticCurveTo(-0.52, 2.0, -0.66, 1.15);
  shape.lineTo(-0.68, -1.1); shape.closePath();
  const hullGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.42, bevelEnabled: false, curveSegments: 10 });
  hullGeo.rotateX(Math.PI / 2); hullGeo.translate(0, 0.42, 0);
  // hull extrude gives walls + caps; shape y -> z, extrusion -> y
  const hullMat = M.gloss;
  const parts = [
    [hullGeo, HULL],
    // waterline dark band & white sheer strake
    P(new THREE.BoxGeometry(1.2, 0.045, 3.3), HULL_D, 0, 0.03, -0.15),
    P(new THREE.BoxGeometry(1.38, 0.055, 3.1), WHITE, 0, 0.4, -0.22),
    // bow bulwark
    P(new THREE.CylinderGeometry(0.03, 0.03, 0.9, 6), '#e6dcc6', 0, 0.47, 2.15, Math.PI / 2, 0, 0, 1, 1, 0.5),
  ];

  // ── decks ──
  // main deck (boiler deck) house
  const d1 = 0.42; // deck floor height
  parts.push(
    P(new THREE.BoxGeometry(1.08, 0.36, 3.05), WHITE, 0, d1 + 0.18, -0.18),
    P(new THREE.BoxGeometry(1.16, 0.045, 3.2), WHITE_D, 0, d1 + 0.02, -0.15),
    P(new THREE.BoxGeometry(1.2, 0.035, 3.3), WHITE, 0, d1 + 0.38, -0.15),
  );
  // railings around deck 1 roof (promenade)
  const rail = (y, hw, z0, z1, h, skipBow = false) => {
    const out = [];
    const post = 0.018;
    const n = Math.max(2, Math.round((z1 - z0) / 0.24));
    for (let i = 0; i <= n; i++) {
      const z = z0 + ((z1 - z0) * i) / n;
      out.push(P(new THREE.BoxGeometry(post, h, post), WHITE, -hw, y + h / 2, z), P(new THREE.BoxGeometry(post, h, post), WHITE, hw, y + h / 2, z));
    }
    const nw = 4;
    for (let i = 1; i < nw; i++) {
      const x = -hw + (2 * hw * i) / nw;
      out.push(P(new THREE.BoxGeometry(post, h, post), WHITE, x, y + h / 2, z0));
      if (!skipBow) out.push(P(new THREE.BoxGeometry(post, h, post), WHITE, x, y + h / 2, z1));
    }
    out.push(
      P(new THREE.BoxGeometry(0.03, 0.028, z1 - z0), WHITE_D, -hw, y + h, (z0 + z1) / 2),
      P(new THREE.BoxGeometry(0.03, 0.028, z1 - z0), WHITE_D, hw, y + h, (z0 + z1) / 2),
      P(new THREE.BoxGeometry(hw * 2, 0.028, 0.03), WHITE_D, 0, y + h, z0),
      P(new THREE.BoxGeometry(hw * 2, 0.028, 0.03), WHITE_D, 0, y + h, z1),
      P(new THREE.BoxGeometry(0.02, 0.02, z1 - z0), TRIM, -hw, y + h * 0.5, (z0 + z1) / 2),
      P(new THREE.BoxGeometry(0.02, 0.02, z1 - z0), TRIM, hw, y + h * 0.5, (z0 + z1) / 2),
    );
    return out;
  };
  const y1 = d1 + 0.4; // promenade deck 1 top (0.82)
  parts.push(...rail(y1, 0.58, -1.86, 1.86, 0.12, true));
  // bow deck cargo (crates & barrels) between house front and bow
  for (let i = 0; i < 4; i++) {
    const bx = [-0.24, 0.16, -0.06, 0.3][i], bz = 1.62 + (i % 2) * 0.22;
    parts.push(P(new THREE.BoxGeometry(0.24, 0.17, 0.24), i % 2 ? '#a67c52' : '#8a623e', bx, d1 + 0.1 + (i === 3 ? 0.16 : 0), bz, 0, i * 0.3, 0));
  }
  parts.push(P(new THREE.CylinderGeometry(0.075, 0.075, 0.18, 10), '#7a5a3c', 0.12, d1 + 0.09, 2.06), P(new THREE.CylinderGeometry(0.075, 0.075, 0.17, 10), '#8a6a48', -0.14, d1 + 0.085, 2.08));

  // deck 2 (cabin deck): house + roof
  const d2 = 0.98;
  parts.push(
    P(new THREE.BoxGeometry(0.98, 0.32, 2.62), WHITE, 0, d2 + 0.16, -0.22),
    P(new THREE.BoxGeometry(1.12, 0.04, 2.86), '#e6dcc8', 0, d2 + 0.335, -0.2),
    P(new THREE.BoxGeometry(1.06, 0.03, 2.76), GOLDC, 0, d2 + 0.0, -0.2),
  );
  const y2 = d2 + 0.355; // 1.335
  parts.push(...rail(y2, 0.53, -1.62, 1.22, 0.11, false));
  // texas deck (deck 3): house + pilothouse
  const d3 = 1.36;
  parts.push(
    P(new THREE.BoxGeometry(0.68, 0.24, 1.5), WHITE, 0, d3 + 0.12, -0.36),
    P(new THREE.BoxGeometry(0.8, 0.04, 1.62), '#e6dcc8', 0, d3 + 0.255, -0.35),
    // pilothouse
    P(new THREE.BoxGeometry(0.42, 0.22, 0.42), WHITE, 0, d3 + 0.38, 0.32),
    P(new THREE.BoxGeometry(0.52, 0.035, 0.54), '#3a4a44', 0, d3 + 0.505, 0.32),
    P(new THREE.CylinderGeometry(0.008, 0.008, 0.26, 5), '#2a2624', 0, d3 + 0.63, 0.32),
    P(new THREE.SphereGeometry(0.022, 6, 5), GOLDC, 0, d3 + 0.75, 0.32),
    // pilothouse roof railing
    P(new THREE.BoxGeometry(0.5, 0.018, 0.018), GOLDC, 0, d3 + 0.55, 0.6),
    P(new THREE.BoxGeometry(0.018, 0.018, 0.52), GOLDC, -0.25, d3 + 0.55, 0.32),
    P(new THREE.BoxGeometry(0.018, 0.018, 0.52), GOLDC, 0.25, d3 + 0.55, 0.32),
  );
  const y3 = d3 + 0.275;
  parts.push(...rail(y3, 0.38, -1.12, 0.42, 0.09, false));
  // texas deck roof supports (slender columns)
  for (const sx of [-0.4, 0.4]) for (const z of [-1.14, -0.35, 0.44]) parts.push(P(new THREE.CylinderGeometry(0.014, 0.014, 0.11, 5), WHITE_D, sx, y3 + 0.055, z));

  // ── twin black smokestacks with gilt crowns ──
  const stackZ = 0.62;
  for (const sx of [-0.24, 0.24]) {
    parts.push(
      P(new THREE.CylinderGeometry(0.062, 0.07, 0.82, 10), '#1f1e24', sx, 1.2 + 0.41, stackZ),
      P(new THREE.CylinderGeometry(0.085, 0.062, 0.11, 10), '#26242c', sx, 2.03, stackZ),
      P(new THREE.TorusGeometry(0.078, 0.014, 5, 12), GOLDC, sx, 2.075, stackZ, Math.PI / 2),
      P(new THREE.CylinderGeometry(0.074, 0.074, 0.035, 10), '#b23a48', sx, 1.62, stackZ),
      P(new THREE.CylinderGeometry(0.074, 0.074, 0.022, 10), GOLDC, sx, 1.86, stackZ),
    );
  }
  // stack stay wires
  for (const sx of [-0.24, 0.24]) {
    parts.push(P(new THREE.CylinderGeometry(0.004, 0.004, 0.5, 4), '#3a3632', sx * 1.5, 1.9, stackZ - 0.2, -0.6, 0, 0));
  }

  // ── life rings, lanterns, Flags ──
  for (const sx of [-1, 1]) for (const z of [-1.2, -0.3, 0.6]) {
    parts.push(P(new THREE.TorusGeometry(0.05, 0.018, 5, 10), '#f4ecd8', sx * 0.548, y1 + 0.08, z, 0, Math.PI / 2, 0));
  }
  // US & Mardi Gras pennant flags at bow & stern staff
  const staffX = 0, staffZ = 2.18;
  parts.push(
    P(new THREE.CylinderGeometry(0.01, 0.012, 0.62, 5), '#2a2624', staffX, d1 + 0.5, staffZ),
    P(new THREE.BoxGeometry(0.26, 0.15, 0.012), '#7b3fa0', staffX + 0.14, d1 + 0.72, staffZ, 0, 0, -0.06),
    P(new THREE.BoxGeometry(0.26, 0.05, 0.014), '#f2c14e', staffX + 0.14, d1 + 0.72, staffZ, 0, 0, -0.06),
    P(new THREE.BoxGeometry(0.26, 0.05, 0.016), '#3fae7a', staffX + 0.14, d1 + 0.72, staffZ, 0, 0, -0.06),
  );

  // merge painted hull & superstructure
  const holder = coloredMesh(parts, M.gloss, 'boatBody');
  root.add(holder);

  // ── glowing windows ──
  const gl = [];
  for (const sx of [-1, 1]) {
    // main deck windows (7 per side)
    for (let i = 0; i < 7; i++) {
      const z = -1.38 + i * 0.4;
      gl.push(P(new THREE.BoxGeometry(0.016, 0.15, 0.25), i % 4 === 2 ? '#ffd898' : '#ffe3b4', sx * 0.543, d1 + 0.2, z));
      gl.push(P(new THREE.BoxGeometry(0.022, 0.018, 0.28), '#fff3d6', sx * 0.546, d1 + 0.29, z));
    }
    // cabin deck windows (6 per side)
    for (let i = 0; i < 6; i++) {
      const z = -1.28 + i * 0.42;
      gl.push(P(new THREE.BoxGeometry(0.016, 0.14, 0.24), i % 3 === 1 ? '#ffe2b4' : '#ffd594', sx * 0.493, d2 + 0.18, z));
    }
    // texas deck windows (3 per side)
    for (let i = 0; i < 3; i++) {
      gl.push(P(new THREE.BoxGeometry(0.014, 0.11, 0.26), '#ffdfae', sx * 0.343, d3 + 0.13, -0.78 + i * 0.42));
    }
    // pilothouse windows
    gl.push(P(new THREE.BoxGeometry(0.012, 0.1, 0.3), '#fff0c8', sx * 0.213, d3 + 0.395, 0.32));
    // bow & stern house windows
    gl.push(P(new THREE.BoxGeometry(0.5, 0.12, 0.014), '#ffdca6', 0, d1 + 0.2, 1.352));
  }
  // front of cabins at bow
  for (let i = 0; i < 3; i++) gl.push(P(new THREE.BoxGeometry(0.2, 0.135, 0.014), '#ffe3b8', -0.3 + i * 0.3, d2 + 0.18, 1.095));
  for (let i = 0; i < 2; i++) gl.push(P(new THREE.BoxGeometry(0.22, 0.1, 0.014), '#ffdca6', -0.16 + i * 0.32, d3 + 0.13, 0.392));
  // pilothouse front & back
  gl.push(P(new THREE.BoxGeometry(0.3, 0.11, 0.012), '#fff0c8', 0, d3 + 0.395, 0.532));
  // lanterns on posts
  for (const sx of [-1, 1]) for (const z of [-1.8, 1.74]) {
    gl.push(P(new THREE.SphereGeometry(0.03, 6, 5), '#ffe1a6', sx * 0.58, y1 + 0.19, z));
  }
  // bunting flags along the top rail (Mardi Gras colours)
  const flagCols = ['#7b3fa0', '#3fae7a', '#f2c14e'];
  for (let i = 0; i < 13; i++) {
    const t = i / 12, z = -1.5 + t * 2.6;
    for (const sx of [-1, 1]) gl.push(P(new THREE.BoxGeometry(0.012, 0.055, 0.085), flagCols[i % 3], sx * 0.545, y2 + 0.08, z, 0.6, 0, 0));
  }
  const glass = coloredMesh(gl, M.glass, 'boatGlass');
  root.add(glass);

  // ── name boards ──
  const nameMatSide = (() => {
    const tex = signTexture('', { w: 640, h: 96, radius: 8, bg: '#6e2422', border: '#e6bd6a', borderWidth: 5, lines: [{ text: 'NATCHEZ', font: '700 62px Georgia, serif', color: '#f7e3b0', spacing: 10 }] });
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide, toneMapped: true });
    mat.color.setScalar(0.94); mat.userData.signBase = 0.94; world.signMats.push(mat);
    return mat;
  })();
  for (const sx of [-1, 1]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.135), nameMatSide);
    m.position.set(sx * 0.552, d1 + 0.36, -0.2);
    m.rotation.y = sx * Math.PI / 2;
    root.add(m);
  }
  const bowSign = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 0.13), nameMatSide);
  bowSign.position.set(0, d1 + 0.03, 2.05); bowSign.rotation.x = 0; bowSign.rotation.y = 0;
  bowSign.visible = false; // bow curve hides a flat sign; side boards carry the name

  // ── stern paddle wheel ──
  const wheel = new THREE.Group();
  wheel.position.set(0, 0.32, -2.16);
  const wp = [];
  for (const x of [-0.17, 0.17]) {
    wp.push(P(new THREE.TorusGeometry(0.4, 0.03, 7, 22), '#b23a48', x, 0, 0, 0, Math.PI / 2, 0));
    wp.push(P(new THREE.TorusGeometry(0.2, 0.022, 6, 16), GOLDC, x, 0, 0, 0, Math.PI / 2, 0));
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * TAU;
      wp.push(P(new THREE.BoxGeometry(0.024, 0.42, 0.026), GOLDC, x, Math.cos(a) * 0.21, Math.sin(a) * 0.21, a, 0, 0));
    }
  }
  for (let k = 0; k < 10; k++) {
    const a = (k / 10) * TAU;
    wp.push(P(new THREE.BoxGeometry(0.36, 0.2, 0.045), k % 2 ? '#f1e6d2' : '#d9a25e', 0, Math.cos(a) * 0.38, Math.sin(a) * 0.38, a, 0, 0));
  }
  wp.push(P(new THREE.CylinderGeometry(0.07, 0.07, 0.42, 10), '#3a332e', 0, 0, 0, 0, 0, Math.PI / 2));
  const wheelMesh = coloredMesh(wp, M.gloss, 'paddleWheel');
  wheel.add(wheelMesh);
  root.add(wheel);
  // paddle box arch (housing) above the wheel
  const archParts = [
    P(new THREE.BoxGeometry(0.04, 0.56, 0.22), WHITE, -0.31, 0.5, -1.94),
    P(new THREE.BoxGeometry(0.04, 0.56, 0.22), WHITE, 0.31, 0.5, -1.94),
    P(new THREE.BoxGeometry(0.7, 0.06, 0.26), '#7a2a28', 0, 0.82, -1.94),
    P(new THREE.CylinderGeometry(0.38, 0.38, 0.055, 20, 1, false, 0, Math.PI), '#b23a48', 0, 0.38, -1.94, 0, 0, Math.PI / 2, 1, 1, 0.5),
  ];
  const arch = coloredMesh(archParts, M.gloss, 'paddleArch');
  root.add(arch);

  // ── smokers & wake ──
  const puffTex = puffTexture(), glowTex = glowTexture();
  const smokeMats = [];
  for (let s = 0; s < 2; s++) {
    for (let i = 0; i < 7; i++) {
      const mat = new THREE.SpriteMaterial({ map: puffTex, color: 0xe3d6cf, transparent: true, opacity: 0, depthWrite: false });
      const sp = new THREE.Sprite(mat);
      root.add(sp);
      smokeMats.push({ sp, mat, stack: s, ph: i / 7, seed: i * 0.37 + s * 1.7 });
    }
  }
  const wakes = [];
  for (let i = 0; i < 9; i++) {
    const mat = new THREE.MeshBasicMaterial({ map: puffTex, color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
    m.rotation.x = -Math.PI / 2;
    root.add(m);
    wakes.push({ m, mat, ph: i / 9, side: i % 2 ? 1 : -1, seed: i * 0.61 });
  }

  // passenger silhouettes at the rails (merged)
  const folks = [];
  const coatCols = ['#c0392b', '#2471a3', '#e9c46a', '#e87a90', '#7b3fa0', '#3fae7a'];
  for (let i = 0; i < 5; i++) {
    const sx = i % 2 ? 1 : -1, z = -1.2 + i * 0.52;
    const x = sx * 0.44;
    folks.push(
      P(new THREE.CylinderGeometry(0.042, 0.05, 0.16, 7), coatCols[i], x, d2 + 0.37, z),
      P(new THREE.SphereGeometry(0.038, 6, 5), i % 2 ? '#f1c7a1' : '#c98f66', x, d2 + 0.48, z),
      P(new THREE.CylinderGeometry(0.05, 0.052, 0.012, 8), i % 2 ? '#f2c14e' : '#f4ecd8', x, d2 + 0.51, z),
    );
  }
  const folksMesh = coloredMesh(folks, M.fabric, 'boatFolks');
  root.add(folksMesh);

  root.position.y = LAND.waterY - 0.06;
  return { root, wheel, smokeMats, wakes };
}

// ═══════════════════════════════════════════════════════════════════════════
//  BUILD & ANIMATE VEHICLES
// ═══════════════════════════════════════════════════════════════════════════

export function buildVehicles(world, trackInfo, utils) {
  const M = world.dynMats;
  const group = new THREE.Group();
  group.name = 'vehicles';
  world.scene.add(group);
  const items = [];

  // ── streetcars ──────────────────────────────────────────────────────────
  {
    const track = trackInfo.trackPath;
    const L = track.length;
    const cars = [];
    for (let i = 0; i < 2; i++) {
      const sc = makeStreetcar(world, M);
      group.add(sc.g);
      const dir = i === 0 ? 1 : -1;
      cars.push({ ...sc, s: i === 0 ? 0 : L * 0.5, dir, speed: i === 0 ? 0.82 : 0.76, proxy: null, bobPh: i * 2.1 });
    }
    addInteractiveProxy(world, { id: 'streetcar', label: 'St. Charles Streetcar', hint: 'Ding-ding! Ring the bell', radius: 0.85, x: 0, y: 0.42, z: 0 }).parent = null;
    const px = world.proxies[world.proxies.length - 1];
    cars.forEach((c, i) => {
      if (i === 0) { c.proxy = px.mesh; c.g.add(px.mesh); px.mesh.position.set(0, 0.42, 0); }
      else {
        const m = addInteractiveProxy(world, { id: 'streetcar', label: 'St. Charles Streetcar', hint: 'Ding-ding! Ring the bell', radius: 0.85, x: 0, y: 0.42, z: 0 });
        c.proxy = m; c.g.add(m); m.position.set(0, 0.42, 0);
      }
    });
    const pos = new THREE.Vector3(), dir = new THREE.Vector3();
    items.push({
      kind: 'streetcar',
      update(dt, time, env) {
        for (const c of cars) {
          c.s += c.dir * c.speed * dt;
          track.sample(c.s, pos, dir);
          c.g.position.set(pos.x, 0.148 + Math.sin(time * 7.5 + c.bobPh) * 0.003, pos.z);
          c.g.rotation.y = Math.atan2(dir.x * c.dir, dir.z * c.dir);
          c.g.rotation.z = Math.sin(time * 3.2 + c.bobPh + pos.x) * 0.012;
          c.g.rotation.x = Math.sin(time * 4.4 + c.bobPh) * 0.006;
          // glass brightness and halos follow the mood
          const lampK = clamp(env.mood.lamp * 0.75, 0.35, 2.2);
          for (const h of c.halos) h.opacity = 0.18 + 0.3 * env.mood.lamp;
        }
      },
    });
    world.streetcars = cars;
  }

  // ── vintage cars on the side streets ────────────────────────────────────
  {
    const defs = [
      { color: '#8ecfb8', convertible: true, axis: 'x', lane: -4.05, dir: 1, speed: 0.42, min: -13.2, max: 13.2, name: 'mint convertible' },
      { color: '#e8846b', convertible: false, axis: 'x', lane: -4.5, dir: -1, speed: 0.4, min: -13.2, max: 13.2, name: 'coral sedan' },
      { color: '#7fb3dd', convertible: false, axis: 'z', lane: 6.0, dir: 1, speed: 0.36, min: -9.1, max: 4.86, name: 'sky-blue coupe' },
      { color: '#f1e6d0', convertible: true, axis: 'z', lane: -5.95, dir: -1, speed: 0.38, min: -9.2, max: 4.86, name: 'cream convertible' },
    ];
    const cars = [];
    let taxiProxyAdded = false;
    for (const d of defs) {
      const c = makeCar(world, M, d);
      group.add(c.g);
      const s0 = d.min + ((d.max - d.min) * ((cars.length * 0.37 + 0.2) % 1));
      cars.push({ ...c, ...d, s: s0 });
    }
    // a yellow taxi on St. Ann St
    {
      const t = makeCar(world, M, { color: '#f2c14e', taxi: true, convertible: false });
      group.add(t.g);
      cars.push({ ...t, axis: 'x', lane: 0, dir: 0, speed: 0, s: 0, color: '#f2c14e', name: 'taxi', isTaxi: true });
      const rx = 5.7;
      // It drives along St. Ann St in ±z, weaving around the square; modelled above with axis z
      const tc = cars[cars.length - 1];
      tc.axis = 'z'; tc.lane = 5.45; tc.dir = -1; tc.speed = 0.34; tc.min = -9.0; tc.max = 4.84; tc.s = 2.2;
      const m = addInteractiveProxy(world, { id: 'taxi', label: 'St. Ann Street Taxi', hint: 'Honk the horn', radius: 0.55, x: 0, y: 0.22, z: 0 });
      tc.g.add(m); m.position.set(0, 0.22, 0);
    }
    items.push({
      kind: 'cars',
      update(dt, time, env) {
        for (const c of cars) {
          c.s += c.dir * c.speed * dt;
          if (c.s > c.max) c.s = c.min;
          if (c.s < c.min) c.s = c.max;
          if (c.axis === 'x') {
            c.g.position.set(c.s, 0.02 + Math.sin(time * 9 + c.s * 2) * 0.0025, c.lane);
            c.g.rotation.y = c.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
          } else {
            c.g.position.set(c.lane, 0.02 + Math.sin(time * 9 + c.s * 2) * 0.0025, c.s);
            c.g.rotation.y = c.dir > 0 ? 0 : Math.PI;
          }
          for (const h of c.haloMats) h.opacity = 0.12 + 0.32 * env.mood.lamp;
        }
      },
    });
    world.cars = cars;
  }

  // ── mule-drawn carriage on Chartres Street ──────────────────────────────
  {
    const car = makeCarriage(world, M, world.rng);
    group.add(car.g);
    const st = { s: -11.0, dir: 1, speed: 0.3, z: -1.86, min: -12.9, max: 12.9 };
    items.push({
      kind: 'carriage',
      update(dt, time, env) {
        st.s += st.dir * st.speed * dt;
        if (st.s > st.max) st.s = st.min;
        car.g.position.set(st.s, 0.02 + Math.abs(Math.sin(time * 3.4)) * 0.006, st.z);
        car.g.rotation.y = Math.PI / 2;
        car.g.rotation.x = Math.sin(time * 3.4) * 0.02;
        car.g.rotation.z = Math.sin(time * 2.1) * 0.012;
        for (const h of car.haloMats) h.opacity = 0.15 + 0.35 * env.mood.lamp;
      },
    });
  }

  // ── S.S. Natchez sternwheeler ──────────────────────────────────────────
  {
    const boat = makeRiverboat(world, M);
    group.add(boat.root);
    // elliptical cruise on the Mississippi
    const cx = 0.5, cz = 15.3, rx = 8.6, rz = 3.6;
    const pts = [];
    for (let i = 0; i < 56; i++) {
      const a = (i / 56) * TAU;
      pts.push(new THREE.Vector3(cx + Math.cos(a) * rx, LAND.waterY, cz + Math.sin(a) * rz));
    }
    const path = new LoopPath(pts, true);
    const boatState = { s: path.length * 0.62, speed: 0.52, path };
    const proxy = addInteractiveProxy(world, { id: 'boat', label: 'S.S. Natchez — Sternwheeler', hint: 'Blow the whistle & churn the paddle wheel', radius: 1.25, x: 0, y: 1.05, z: 0 });
    boat.root.add(proxy); proxy.position.set(0, 1.05, 0.1);
    const pos = new THREE.Vector3(), dir = new THREE.Vector3();
    const smokeColors = [new THREE.Color(0xe8dcd4), new THREE.Color(0xcfc6c6), new THREE.Color(0xbdb6bd)];
    items.push({
      kind: 'boat',
      update(dt, time, env) {
        boatState.s += boatState.speed * dt;
        boatState.path.sample(boatState.s, pos, dir);
        const yaw = Math.atan2(dir.x, dir.z);
        boat.root.position.set(pos.x, LAND.waterY - 0.06 + Math.sin(time * 1.05) * 0.022, pos.z);
        boat.root.rotation.set(Math.sin(time * 0.7) * 0.012, yaw, Math.sin(time * 0.85) * 0.02);
        boat.wheel.rotation.x += dt * (boatState.speed / 0.38) * 1.05;
        // smoke
        for (const sm of boat.smokeMats) {
          const cyc = (time * 0.21 + sm.ph + sm.seed * 0.11) % 1;
          const born = sm.ph;
          const x = (sm.stack === 0 ? -0.24 : 0.24) + Math.sin(cyc * 5 + sm.seed * 9) * 0.07 * cyc;
          const y = 2.08 + cyc * 1.05;
          const z = 0.62 - cyc * cyc * 0.75 - cyc * 0.15;
          sm.sp.position.set(x, y, z);
          const sc = 0.16 + cyc * 0.78;
          sm.sp.scale.set(sc * 1.15, sc, 1);
          sm.mat.opacity = Math.sin(Math.min(1, cyc * 1.12) * Math.PI) * 0.4 * (0.65 + 0.35 * clamp(env.mood.mist + 0.4, 0, 1));
          sm.mat.color.copy(smokeColors[sm.stack + (sm.stack === 0 && cyc > 0.5 ? 1 : 0)]);
        }
        // wake ribbons (flat billboards on the water)
        for (const w of boat.wakes) {
          const cyc = (time * 0.55 + w.ph) % 1;
          const side = w.side;
          w.m.position.set(side * (0.28 + cyc * 0.75), 0.075, -2.25 - cyc * 2.1);
          const sc = 0.45 + cyc * 1.25;
          w.m.scale.set(sc * 0.85, sc * 1.5, 1);
          w.mat.opacity = (1 - cyc) * 0.34 * Math.min(1, cyc * 6);
          w.mat.color.setRGB(1.0, 0.96, 0.9);
        }
      },
    });
    world.boat = { root: boat.root, state: boatState };
  }

  return {
    group,
    items,
    update(dt, time, env) {
      for (const it of items) it.update(dt, time, env);
    },
  };
}
