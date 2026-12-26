import * as THREE from 'three';
import { PALETTE } from '../core/config.js';
import { shade, Rng, clamp } from '../core/utils.js';
import {
  addWindow, addDoor, addGallery, addDormer, addChimney, hipRoof, gableRoof, semiCircle,
  addBladeSign, addBoardSign, makeSignMesh, placeInFrame, pickGlass, hangBasket,
} from './buildings.js';

/** Emissive globe + halo registration. */
export function lampGlow(b, world, x, y, z, { size = 0.07, color = '#ffd9a0', halo = 1, mul = 2.3, light = 0, dist = 4.5 } = {}) {
  b.ball('glow', new THREE.Color(color).multiplyScalar(mul), size, x, y, z, 1, 1.15, 1, 8, 6);
  world.lamps.push({ x, y, z, size, color, halo });
  if (light > 0) world.lightSpots.push({ x, y, z, color, intensity: light, distance: dist });
}

export function addPerpBoard(world, b, { x, y, z, text, w = 0.52, h = 0.19, bg = '#1f2c25', fg = '#f2dca8' }) {
  const mesh = makeSignMesh(world, text, { w, h, bg, fg, border: fg, kind: 'board', font: '700 62px Georgia, serif' });
  placeInFrame(mesh, b, x, y, z + w / 2 + 0.05, 0, Math.PI / 2, 0);
  world.scene.add(mesh);
  b.box('iron', '#1b191c', 0.024, 0.024, w + 0.09, x, y + h / 2 + 0.03, z + (w + 0.09) / 2);
  b.box('iron', '#1b191c', 0.016, 0.028, 0.016, x, y + h / 2 - 0.04, z + w + 0.04);
}

// ═══════════════════════════════════════════════════════════════════════════
//  ST. LOUIS CATHEDRAL
//  Local frame: facade plane at z = 0, body extends toward -z, ground at y = 0.
// ═══════════════════════════════════════════════════════════════════════════
export function buildCathedral(world) {
  const b = world.builder, rng = world.rng;
  const WALL = '#f4ead6';
  const WALL2 = '#eee1ca';
  const TRIM = '#f8f0df';
  const STONE = '#e3d5bb';
  const SLATE = '#566070';
  const SLATE_D = '#49525f';
  const GOLD = '#e8c16c';
  const IRON = '#232024';

  b.push(0, 0.08, 0.30, 0);

  // ── Facade wall, pilasters, cornices ──
  b.box('matte', WALL, 2.46, 1.72, 0.2, 0, 0.86, -0.1);
  // plinth
  b.box('matte', '#c9bca6', 2.56, 0.14, 0.28, 0, 0.07, -0.06);
  // pilasters
  for (const x of [-1.17, -0.58, 0.58, 1.17]) {
    b.box('satin', TRIM, 0.075, 1.58, 0.06, x, 0.92, 0.035);
    b.box('satin', TRIM, 0.11, 0.07, 0.09, x, 0.18, 0.04);
    b.box('satin', TRIM, 0.11, 0.07, 0.09, x, 0.99, 0.04);
    b.box('satin', TRIM, 0.12, 0.06, 0.1, x, 1.68, 0.04);
  }
  // horizontal entablature bands
  b.box('satin', TRIM, 2.56, 0.06, 0.1, 0, 1.03, 0.03);
  b.box('satin', TRIM, 2.62, 0.09, 0.16, 0, 1.71, 0.02);
  // dentils under the cornice
  for (let i = 0; i < 34; i++) b.box('satin', TRIM, 0.045, 0.055, 0.07, -1.23 + i * (2.46 / 33), 1.635, 0.075);

  // ── Steps & doors ──
  b.box('matte', STONE, 2.34, 0.06, 0.5, 0, 0.03, 0.27);
  b.box('matte', '#d6c8ae', 2.14, 0.06, 0.38, 0, 0.09, 0.22);
  addDoor(b, { x: 0, yBottom: 0.12, w: 0.46, h: 0.58, F: 0.015, color: '#3c261b', frame: TRIM, arch: true, glassFan: true, tint: '#ffd99c' });
  for (const s of [-1, 1]) {
    addDoor(b, { x: s * 0.88, yBottom: 0.12, w: 0.29, h: 0.46, F: 0.015, color: '#3c261b', frame: TRIM, arch: true, glassFan: true, tint: '#ffd99c' });
  }
  // lanterns beside the main portal
  for (const s of [-1, 1]) {
    b.box('iron', IRON, 0.03, 0.03, 0.16, s * 0.36, 0.92, 0.09);
    b.box('iron', IRON, 0.016, 0.1, 0.016, s * 0.36, 0.86, 0.16);
    b.box('iron', IRON, 0.085, 0.025, 0.085, s * 0.36, 0.80, 0.16);
    lampGlow(b, world, s * 0.36, 0.745, 0.16, { size: 0.05, color: '#ffd08a', halo: 0.85 });
  }

  // ── Rose window ──
  const roseY = 1.33, roseZ = 0.02;
  b.add('winLit', new THREE.CircleGeometry(0.19, 24), '#ffe2ab', 0, roseY, roseZ + 0.012);
  b.add('satin', new THREE.TorusGeometry(0.215, 0.036, 8, 28), TRIM, 0, roseY, roseZ + 0.03);
  b.add('satin', new THREE.TorusGeometry(0.13, 0.016, 6, 22), TRIM, 0, roseY, roseZ + 0.03);
  b.add('gold', new THREE.CircleGeometry(0.048, 12), GOLD, 0, roseY, roseZ + 0.042);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI;
    b.add('satin', new THREE.BoxGeometry(0.022, 0.38, 0.024), TRIM, 0, roseY, roseZ + 0.032, 0, 0, a);
  }
  // tinted glass petals (behind the spokes)
  const petals = ['#ffd27a', '#ffb46b', '#ffe0a6', '#f7c47e'];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU;
    b.add('winLit', new THREE.CircleGeometry(0.062, 8), petals[i % 4], Math.cos(a) * 0.085, roseY + Math.sin(a) * 0.085, roseZ + 0.04);
  }
  // arched niches / stained windows either side
  for (const s of [-1, 1]) {
    addWindow(b, { x: s * 0.88, y: 1.31, w: 0.17, h: 0.28, F: 0.03, frame: TRIM, glass: 'winLit', tint: s < 0 ? '#ffd690' : '#ffe2b0', arch: true, mullion: true });
    // little stone canopy
    b.box('satin', TRIM, 0.26, 0.04, 0.08, s * 0.88, 1.56, 0.05);
  }

  // ── Pediment / gable above the cornice ──
  {
    const shape = new THREE.Shape();
    shape.moveTo(-1.26, 0); shape.lineTo(1.26, 0); shape.lineTo(0, 0.56); shape.closePath();
    const g = new THREE.ExtrudeGeometry(shape, { depth: 0.22, bevelEnabled: false });
    g.translate(0, 1.74, -0.16);
    b.add('matte', g, WALL);
    // raking cornices
    const len = Math.hypot(1.3, 0.56);
    const ang = Math.atan2(0.56, 1.3);
    for (const s of [-1, 1]) {
      b.add('satin', new THREE.BoxGeometry(len, 0.075, 0.27), TRIM, s * 0.63, 2.02 + 0.02, -0.05, 0, 0, s * ang);
    }
    // gold sunburst in the pediment
    b.cyl('gold', GOLD, 0.065, 0.065, 0.04, 0, 2.03, 0.071, 12, 0, Math.PI / 2, 0);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU;
      b.add('gold', new THREE.BoxGeometry(0.02, i % 2 ? 0.1 : 0.16, 0.025), GOLD, Math.sin(a) * 0.12, 2.03 + Math.cos(a) * 0.12, 0.06, 0, 0, -a);
    }
  }

  // ── Nave, side aisles, roofs ──
  b.box('matte', WALL2, 1.24, 1.4, 1.7, 0, 0.7, -1.0);
  b.push(0, 0, -1.0);
  gableRoof(b, SLATE, 1.24, 1.66, 0.48, 1.4, false, 0.12);
  b.pop();
  // clerestory windows & pilasters along the nave sides (above the aisle roofs)
  for (const s of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const z = -0.42 - i * 0.4;
      b.push(s * 0.62, 0, z, s * Math.PI / 2);
      addWindow(b, { x: 0, y: 1.28, w: 0.16, h: 0.24, F: 0, frame: TRIM, glass: 'winLit', tint: i % 2 ? '#ffd48c' : '#ffe4b5', arch: true, mullion: false });
      b.pop();
    }
  }
  // side aisles
  for (const s of [-1, 1]) {
    const cx = s * 0.93;
    b.box('matte', WALL2, 0.64, 0.98, 1.5, cx, 0.49, -0.95);
    b.box('matte', '#c5b8a2', 0.68, 0.1, 1.56, cx, 0.05, -0.95);
    // lean-to slate roof
    const ang = s * -Math.atan2(0.2, 0.7);
    b.add('roof', new THREE.BoxGeometry(0.78, 0.05, 1.68), SLATE_D, s * 0.95, 1.09, -0.95, 0, 0, ang);
    // outer buttress piers
    for (let i = 0; i < 4; i++) {
      const z = -0.3 - i * 0.44;
      b.box('matte', '#e7dbc5', 0.09, 1.02, 0.13, s * 1.28, 0.51, z);
      b.add('roof', new THREE.BoxGeometry(0.12, 0.07, 0.16), STONE, s * 1.28, 1.05, z, 0, 0, s * 0.35);
    }
    // stained-glass windows on the aisle walls
    const tints = [['#ffd27a', '#ffb86e'], ['#7fe0d0', '#94e8dc'], ['#d6a0ff', '#f0b4ff'], ['#ff9fb0', '#ffc0a8']];
    for (let i = 0; i < 3; i++) {
      const z = -0.48 - i * 0.45;
      b.push(s * 1.255, 0, z, s * Math.PI / 2);
      addWindow(b, { x: 0, y: 0.56, w: 0.23, h: 0.44, F: 0, frame: TRIM, glass: 'winLit', tint: tints[(i + (s > 0 ? 1 : 0)) % 4][0], arch: true, mullion: true });
      b.pop();
    }
  }
  // rear apse
  b.cyl('matte', WALL2, 0.56, 0.56, 1.05, 0, 0.525, -1.86, 12);
  b.cone('roof', SLATE_D, 0.64, 0.48, 0, 1.3, -1.86, 12);
  // sacristy block at the back
  b.box('matte', WALL2, 0.7, 0.72, 0.45, 0, 0.36, -2.2);
  b.push(0, 0, -2.2);
  gableRoof(b, SLATE_D, 0.7, 0.42, 0.26, 0.72, true, 0.06);
  b.pop();

  // ── Spires ──
  const buildSpire = (x, zFront, baseY, shaftW, shaftH, shaftD, drumR, drumH, spireR, spireH, crossScale, hasClock) => {
    const zc = zFront - shaftD / 2;
    // shaft
    b.box('matte', WALL, shaftW, shaftH, shaftD, x, baseY + shaftH / 2, zc);
    // corner pilasters
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      b.box('satin', TRIM, 0.055, shaftH, 0.055, x + sx * (shaftW / 2 - 0.02), baseY + shaftH / 2, zFront + (sz < 0 ? 0.0 : 0.025));
    }
    // shaft cornice
    b.box('satin', TRIM, shaftW + 0.1, 0.07, shaftD + 0.12, x, baseY + shaftH + 0.02, zc + 0.02);
    b.box('satin', TRIM, shaftW + 0.04, 0.045, shaftD + 0.05, x, baseY + shaftH * 0.55, zc + 0.01);
    if (hasClock) {
      const cy = baseY + shaftH * 0.52;
      b.add('winLit', new THREE.CircleGeometry(0.155, 22), '#fff1d2', x, cy, zFront + 0.036);
      b.add('satin', new THREE.TorusGeometry(0.165, 0.028, 8, 24), '#d9b46a', x, cy, zFront + 0.05);
      // hands at ~ 7:25 (eternal golden hour)
      b.add('iron', new THREE.BoxGeometry(0.022, 0.11, 0.022), '#2a211c', x + 0.025, cy - 0.035, zFront + 0.065, 0, 0, -0.75);
      b.add('iron', new THREE.BoxGeometry(0.018, 0.135, 0.022), '#2a211c', x - 0.035, cy + 0.01, zFront + 0.068, 0, 0, 1.15);
      b.add('gold', new THREE.CircleGeometry(0.022, 8), GOLD, x, cy, zFront + 0.075);
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * TAU;
        b.add('iron', new THREE.BoxGeometry(0.012, 0.026, 0.012), '#6d5b42', x + Math.sin(a) * 0.125, cy + Math.cos(a) * 0.125, zFront + 0.055, 0, 0, -a);
      }
    }
    // octagonal lantern / belfry
    const ly = baseY + shaftH + 0.05;
    b.cyl('matte', WALL, drumR * 0.95, drumR, drumH, x, ly + drumH / 2, zc, 8);
    // arched belfry openings on 4 faces
    for (let k = 0; k < 4; k++) {
      const ry = k * Math.PI / 2;
      b.push(x, 0, zc, ry);
      const rFace = drumR * 0.93;
      // louvered arch opening
      b.add('winDim', semiCircle(0.075, 8), '#ffd79c', 0, ly + drumH * 0.62, rFace + 0.012);
      b.box('winDim', '#ffd79c', 0.15, drumH * 0.36, 0.03, 0, ly + drumH * 0.42, rFace + 0.014);
      for (const yy of [0.34, 0.46, 0.58]) b.box('satin', '#3f3a36', 0.16, 0.022, 0.035, 0, ly + drumH * yy, rFace + 0.03);
      b.add('satin', new THREE.TorusGeometry(0.085, 0.022, 6, 12, Math.PI), TRIM, 0, ly + drumH * 0.62, rFace + 0.02);
      b.pop();
    }
    // lantern cornice ring + spire
    b.cyl('satin', TRIM, drumR * 1.13, drumR * 1.1, 0.065, x, ly + drumH + 0.035, zc, 8);
    const spY = ly + drumH + 0.07;
    b.cone('roof', SLATE, spireR, spireH, x, spY + spireH / 2, zc, 8);
    // ridges on spire (8 ribs)
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * TAU;
      const len = Math.hypot(spireR * 0.94, spireH);
      const tilt = Math.atan2(spireR * 0.94, spireH);
      b.add('roof', new THREE.BoxGeometry(0.026, len, 0.026), SLATE_D, x + Math.sin(a) * spireR * 0.47, spY + spireH / 2, zc + Math.cos(a) * spireR * 0.47, 0, a, Math.PI - tilt - 0.02);
    }
    // gold orb + cross
    const topY = spY + spireH;
    b.ball('gold', GOLD, 0.055 * crossScale, x, topY + 0.035, zc, 1, 1, 1, 10, 8);
    b.box('gold', GOLD, 0.032 * crossScale, 0.32 * crossScale, 0.032 * crossScale, x, topY + 0.05 + 0.16 * crossScale, zc);
    b.box('gold', GOLD, 0.17 * crossScale, 0.032 * crossScale, 0.032 * crossScale, x, topY + 0.05 + 0.205 * crossScale, zc);
    // corner pinnacles on shaft
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const px = x + sx * (shaftW / 2 - 0.045), pz = zc + sz * (shaftD / 2 - 0.045);
      b.cylB('satin', TRIM, 0.04, 0.055, 0.17, px, baseY + shaftH + 0.04, pz, 6);
      b.cone('roof', SLATE, 0.058, 0.24, px, baseY + shaftH + 0.09 + 0.17 + 0.12, pz, 6);
      b.ball('gold', GOLD, 0.022, px, baseY + shaftH + 0.09 + 0.17 + 0.25, pz, 1, 1, 1, 6, 4);
    }
  };

  // central tower (tallest)
  buildSpire(0, 0.10, 1.76, 0.94, 0.86, 0.74, 0.45, 0.34, 0.52, 1.38, 1.0, true);
  // side towers
  buildSpire(-0.93, 0.12, 1.74, 0.64, 0.72, 0.56, 0.29, 0.28, 0.35, 0.98, 0.72, false);
  buildSpire(0.93, 0.12, 1.74, 0.64, 0.72, 0.56, 0.29, 0.28, 0.35, 0.98, 0.72, false);

  // engraved name plate on the frieze
  addBoardSign(world, b, { x: 0, y: 1.615, z: 0.10, text: 'ST. LOUIS CATHEDRAL', w: 0.96, h: 0.11, bg: '#5a4632', fg: '#f6dfa8', border: '#c9a25f', kind: 'board', font: '700 44px Georgia, serif' });

  b.pop();

  // warm uplights on the facade (lights come on with the lamps)
  world.lightSpots.push({ x: -1.3, y: 0.4, z: 1.15, color: '#ffb56a', intensity: 4.2, distance: 5.5 });
  world.lightSpots.push({ x: 1.3, y: 0.4, z: 1.15, color: '#ffb56a', intensity: 4.2, distance: 5.5 });
  // flying doves swirling around the spires
  world.birdFlocks.push({ cx: 0, cy: 3.6, cz: -0.35, rx: 1.9, rz: 1.5, count: 14, speed: 0.34, size: 0.085, seed: 3 });
}

// ═══════════════════════════════════════════════════════════════════════════
//  THE CABILDO & THE PRESBYTERE
// ═══════════════════════════════════════════════════════════════════════════
export function buildCabildo(world, { x, z, W = 3.0, D = 1.7, wall = '#ead7b2', roofColor = '#474b57', name = 'THE CABILDO', bays = 5, shutter = '#2d5a4c' }) {
  const b = world.builder, rng = world.rng;
  const TRIM = '#f6eedb', STONE = '#cdbfa6', GOLD = '#dcb56a', IRON = '#1f2a25';
  const gh = 0.6, uh = 0.58, H = gh + uh;
  const F = D / 2;

  b.push(x, 0.08, z, 0);

  // body
  b.box('matte', wall, W, H, D, 0, H / 2, 0);
  b.box('matte', STONE, W + 0.06, 0.14, D + 0.06, 0, 0.07, 0);
  // corner quoins / pilasters
  for (const sx of [-1, 1]) {
    b.box('satin', TRIM, 0.09, H, 0.07, sx * (W / 2 - 0.02), H / 2, F + 0.025);
    for (const sz of [-1, 1]) b.box('satin', TRIM, 0.09, H, 0.07, sx * (W / 2 - 0.02), H / 2, sz * (D / 2 - 0.02) + (sz > 0 ? 0 : 0));
  }
  // string courses / entablature
  b.box('satin', TRIM, W + 0.05, 0.055, 0.07, 0, gh, F + 0.02);
  b.box('satin', TRIM, W + 0.1, 0.085, 0.14, 0, H + 0.025, F + 0.03);
  b.box('satin', TRIM, W + 0.06, 0.04, 0.06, 0, H - 0.035, F + 0.025);
  for (let i = 0; i < Math.floor(W / 0.12); i++) b.box('satin', TRIM, 0.05, 0.055, 0.07, -W / 2 + 0.08 + i * 0.12, H - 0.075, F + 0.085);

  const bayW = W / bays;
  for (let i = 0; i < bays; i++) {
    const cx = -W / 2 + (i + 0.5) * bayW;
    // ── ground-floor arcade arch ──
    const aw = Math.min(0.42, bayW * 0.56), r = aw / 2;
    const springY = 0.09 + 0.32;
    const lit = rng.chance(0.55);
    // arched opening (rect + semicircle)
    b.box(lit ? 'winDim' : 'winDark', lit ? '#ffdca4' : '#aebfd8', aw, 0.34, 0.03, cx, 0.09 + 0.17, F + 0.015);
    b.add(lit ? 'winDim' : 'winDark', semiCircle(r, 12), lit ? '#ffdca4' : '#aebfd8', cx, springY, F + 0.016);
    // stone trim: jambs + arch ring + keystone + sill
    b.box('satin', TRIM, 0.055, 0.36, 0.07, cx - r - 0.028, 0.09 + 0.18, F + 0.035);
    b.box('satin', TRIM, 0.055, 0.36, 0.07, cx + r + 0.028, 0.09 + 0.18, F + 0.035);
    b.add('satin', new THREE.TorusGeometry(r + 0.03, 0.032, 6, 16, Math.PI), TRIM, cx, springY, F + 0.04);
    b.box('satin', '#fbf5e8', 0.075, 0.09, 0.09, cx, springY + r + 0.035, F + 0.05);
    b.box('matte', STONE, aw + 0.16, 0.05, 0.1, cx, 0.085, F + 0.045);
    // iron grille bars over lower half of arch
    for (let k = 0; k < 4; k++) b.box('iron', IRON, 0.016, 0.32, 0.018, cx - aw * 0.33 + k * aw * 0.22, 0.25, F + 0.055);
    b.box('iron', IRON, aw, 0.022, 0.022, cx, 0.41, F + 0.055);
    b.box('iron', IRON, aw, 0.022, 0.022, cx, 0.22, F + 0.055);

    // ── upper-floor French window / door ──
    const wW = Math.min(0.25, bayW * 0.36), wH = 0.4;
    const wy = gh + 0.5 * uh + 0.0;
    const [gkey, tint] = pickGlass(rng, 0.48, 0.3);
    addWindow(b, { x: cx, y: wy, w: wW, h: wH, F, frame: TRIM, glass: gkey, tint, shutter, shutters: true, arch: false, mullion: true });
    // small iron window guard rail
    for (let k = -2; k <= 2; k++) b.box('iron', IRON, 0.015, 0.14, 0.015, cx + k * wW * 0.2, wy - wH * 0.34, F + 0.075);
    b.box('iron', IRON, wW + 0.02, 0.02, 0.02, cx, wy - wH * 0.34 + 0.075, F + 0.075);
  }

  // ── Continuous iron balcony with slender posts ──
  const balY = gh + 0.045, balD = 0.46;
  addGallery(b, world, { W, y: balY, F, depth: balD, floor: '#d9c7a8', iron: IRON, topY: null, basket: false });
  // posts from ground up to the balcony
  const nP = bays + 1;
  for (let i = 0; i < nP; i++) {
    const px = -W / 2 + 0.08 + (W - 0.16) * (i / (nP - 1));
    b.cyl('iron', '#2a4038', 0.024, 0.03, balY - 0.08, px, 0.08 + (balY - 0.08) / 2, F + balD - 0.05, 8);
    b.box('iron', '#2a4038', 0.075, 0.03, 0.075, px, balY - 0.035, F + balD - 0.05);
    b.box('iron', '#2a4038', 0.065, 0.028, 0.065, px, 0.10, F + balD - 0.05);
    // curved brackets
    b.add('iron', new THREE.BoxGeometry(0.022, 0.2, 0.022), IRON, px, balY - 0.12, F + balD - 0.14, 0.65, 0, 0);
  }
  // hanging baskets & lanterns along the balcony
  hangBasket(b, world, -W * 0.32, balY + 0.32, F + balD - 0.02);
  hangBasket(b, world, W * 0.05, balY + 0.32, F + balD - 0.02);
  hangBasket(b, world, W * 0.36, balY + 0.32, F + balD - 0.02);
  // lanterns on facade
  for (const lx of [-W * 0.42, 0, W * 0.42]) {
    b.box('iron', IRON, 0.02, 0.11, 0.02, lx, balY + 0.32, F + 0.13);
    b.box('iron', IRON, 0.07, 0.028, 0.07, lx, balY + 0.43, F + 0.13);
    lampGlow(b, world, lx, balY + 0.385, F + 0.13, { size: 0.045, color: '#ffd28c', halo: 0.7 });
  }

  // ── Mansard roof with dormers and chimneys ──
  const roofH = 0.42;
  hipRoof(b, roofColor, W, D, roofH, H + 0.04, 0.64, 0.07);
  // iron cresting on the roof ridge
  b.box('iron', IRON, W * 0.74, 0.025, 0.025, 0, H + roofH + 0.09, 0);
  for (let i = 0; i < Math.round(W * 0.74 / 0.13); i++) b.box('iron', IRON, 0.02, 0.09, 0.02, -W * 0.37 + i * 0.13, H + roofH + 0.11, 0);
  const dormX = [-W * 0.33, 0, W * 0.33];
  for (const dx of dormX) {
    addDormer(b, { x: dx, y: H + 0.155, z: F - 0.135, wall: TRIM, trim: TRIM, roof: roofColor, w: 0.34, h: 0.3, glass: pickGlass(rng, 0.55, 0.25)[0] });
  }
  addChimney(b, -W / 2 + 0.35, H + roofH * 0.35, -D * 0.12, clamp(H + roofH - 0.3, 0.35, 0.6) + 0.12, '#9c5340');
  addChimney(b, W / 2 - 0.35, H + roofH * 0.35, -D * 0.12, clamp(H + roofH - 0.3, 0.35, 0.6) + 0.12, '#9c5340');

  // engraved building name on the frieze
  addBoardSign(world, b, { x: 0, y: H + 0.018, z: F + 0.10, text: name, w: 0.9, h: 0.095, bg: '#5a4632', fg: '#f6dfa8', border: '#c9a25f', kind: 'board', font: '700 44px Georgia, serif' });

  b.pop();

  world.lightSpots.push({ x, y: 0.5, z: z + F + 0.9, color: '#ffb872', intensity: 3.2, distance: 4.6 });
}

// ═══════════════════════════════════════════════════════════════════════════
//  PONTALBA APARTMENTS (left & right of Jackson Square)
// ═══════════════════════════════════════════════════════════════════════════
export function buildPontalba(world, { x, z, ry, wall, roofColor = '#4b505c', name = 'PONTALBA', side = 1 }) {
  const b = world.builder, rng = world.rng;
  const TRIM = '#f3e9d5', STONE = '#c9bca5', IRON = '#1d2522', GOLD = '#d8b066';
  const W = 2.68, D = 1.94;
  const gh = 0.58, f2 = 0.45, f3 = 0.42, H = gh + f2 + f3;
  const F = D / 2;
  const bays = 6, bayW = W / bays;

  b.push(x, 0.08, z, ry);

  // brick body
  b.box('matte', wall, W, H, D, 0, H / 2, 0);
  b.box('matte', STONE, W + 0.06, 0.14, D + 0.06, 0, 0.07, 0);
  // subtle brick courses as slightly proud horizontal bands on the front
  for (let k = 1; k < 6; k++) b.box('matte', shade(wall, -0.1), W, 0.018, 0.02, 0, 0.14 + k * 0.075, F + 0.004);
  // corner quoins
  for (const sx of [-1, 1]) {
    b.box('satin', TRIM, 0.085, H, 0.07, sx * (W / 2 - 0.02), H / 2, F + 0.025);
    for (let k = 0; k < 8; k++) b.box('satin', '#f8f1e3', (k % 2 ? 0.09 : 0.13), 0.07, 0.085, sx * (W / 2 - 0.035), 0.16 + k * 0.15, F + 0.035);
  }
  // cornices
  b.box('satin', TRIM, W + 0.05, 0.055, 0.07, 0, gh, F + 0.02);
  b.box('satin', TRIM, W + 0.06, 0.045, 0.07, 0, gh + f2, F + 0.02);
  b.box('satin', TRIM, W + 0.12, 0.09, 0.15, 0, H + 0.025, F + 0.035);

  // ── Ground-floor arcade with shop arches ──
  for (let i = 0; i < bays; i++) {
    const cx = -W / 2 + (i + 0.5) * bayW;
    const aw = Math.min(0.32, bayW * 0.58), r = aw / 2;
    const springY = 0.08 + 0.3;
    const lit = rng.chance(0.68);
    b.box(lit ? 'winDim' : 'winDark', lit ? '#ffd9a2' : '#b4c4dc', aw, 0.32, 0.03, cx, 0.08 + 0.16, F + 0.014);
    b.add(lit ? 'winDim' : 'winDark', semiCircle(r, 12), lit ? '#ffd9a2' : '#b4c4dc', cx, springY, F + 0.015);
    b.box('satin', TRIM, 0.05, 0.33, 0.065, cx - r - 0.026, 0.08 + 0.165, F + 0.035);
    b.box('satin', TRIM, 0.05, 0.33, 0.065, cx + r + 0.026, 0.08 + 0.165, F + 0.035);
    b.add('satin', new THREE.TorusGeometry(r + 0.028, 0.028, 6, 14, Math.PI), TRIM, cx, springY, F + 0.038);
    b.box('satin', '#fbf5e8', 0.06, 0.075, 0.08, cx, springY + r + 0.03, F + 0.045);
    b.box('matte', STONE, aw + 0.13, 0.045, 0.09, cx, 0.08, F + 0.04);
    // arched door with fanlight mullions
    b.box(lit ? 'winLit' : 'winDim', lit ? '#ffe4b5' : '#f0bd88', aw * 0.62, 0.3, 0.03, cx, 0.23, F + 0.02);
    b.box('satin', shade(wall, -0.35), 0.025, 0.3, 0.03, cx, 0.23, F + 0.035);
    b.box('satin', shade(wall, -0.35), 0.025, 0.03, 0.03, cx, 0.3, F + 0.035);
    // door handle
    b.ball('gold', GOLD, 0.016, cx + aw * 0.18, 0.24, F + 0.05);
  }

  // ── Upper floors: French windows opening to galleries ──
  for (let f = 0; f < 2; f++) {
    const floorY = gh + (f === 0 ? 0 : f2);
    const fh = f === 0 ? f2 : f3;
    for (let i = 0; i < bays; i++) {
      const cx = -W / 2 + (i + 0.5) * bayW;
      const ww = 0.22, wh = fh * 0.68;
      const [gkey, tint] = pickGlass(rng, 0.6, 0.27);
      // tall French window with fanlight & dark frames
      b.box(gkey, tint, ww, wh, 0.03, cx, floorY + 0.07 + wh / 2, F + 0.016);
      const fc = '#f6efe0';
      b.box('satin', fc, ww + 0.08, 0.036, 0.06, cx, floorY + 0.07 + wh + 0.02, F + 0.03);
      b.box('satin', fc, 0.04, wh, 0.055, cx - ww / 2 - 0.02, floorY + 0.07 + wh / 2, F + 0.03);
      b.box('satin', fc, 0.04, wh, 0.055, cx + ww / 2 + 0.02, floorY + 0.07 + wh / 2, F + 0.03);
      b.box('satin', fc, 0.026, wh, 0.035, cx, floorY + 0.07 + wh / 2, F + 0.034);
      b.box('iron', IRON, ww, 0.03, 0.03, cx, floorY + 0.07 + wh * 0.5, F + 0.03);
      // green louvered shutters folded open against the wall
      const shC = '#2c5a4c';
      for (const s of [-1, 1]) {
        const sx = cx + s * (ww / 2 + 0.085);
        b.box('satin', shC, 0.115, wh, 0.03, sx, floorY + 0.07 + wh / 2, F + 0.022);
        for (let k = -2; k <= 2; k++) b.box('matte', shade(shC, -0.2), 0.085, 0.014, 0.02, sx, floorY + 0.07 + wh / 2 + k * wh * 0.16, F + 0.04);
      }
    }
    // gallery for this floor
    const galY = floorY + 0.03;
    const topY = f === 0 ? gh + f2 - 0.005 : H + 0.02;
    addGallery(b, world, { W, y: galY, F, depth: 0.42, floor: '#d9c8aa', iron: IRON, topY, postColor: '#2c4a40', basket: false });
    // ground-to-gallery posts for the lower gallery
    if (f === 0) {
      for (let i = 0; i <= bays; i++) {
        const px = -W / 2 + 0.09 + (W - 0.18) * (i / bays);
        b.cyl('iron', '#26453c', 0.026, 0.033, galY - 0.06, px, 0.08 + (galY - 0.06) / 2, F + 0.40, 8);
        b.box('iron', '#26453c', 0.075, 0.03, 0.075, px, galY - 0.035, F + 0.40);
        b.box('iron', '#26453c', 0.065, 0.028, 0.065, px, 0.1, F + 0.40);
        b.add('iron', new THREE.BoxGeometry(0.02, 0.2, 0.02), IRON, px, galY - 0.12, F + 0.32, 0.6, 0, 0);
      }
    }
  }

  // hanging ferns & lanterns on galleries
  hangBasket(b, world, -W * 0.38, gh + f2 - 0.06, F + 0.4);
  hangBasket(b, world, -W * 0.05, gh + f2 - 0.06, F + 0.4);
  hangBasket(b, world, W * 0.28, gh + f2 - 0.06, F + 0.4);
  hangBasket(b, world, -W * 0.22, H - 0.04, F + 0.4);
  hangBasket(b, world, W * 0.34, H - 0.04, F + 0.4);
  for (const lx of [-W * 0.3, 0, W * 0.3]) {
    b.box('iron', IRON, 0.018, 0.09, 0.018, lx, H - 0.06, F + 0.24);
    lampGlow(b, world, lx, H - 0.125, F + 0.24, { size: 0.042, color: '#ffd28c', halo: 0.65 });
  }
  // Mardi Gras beads draped on a railing
  const beadCols = ['#7b3fa0', '#3fae7a', '#f2c14e'];
  for (let k = 0; k < 12; k++) {
    const bx = -W * 0.42 + k * 0.075;
    b.ball('satin', beadCols[k % 3], 0.022, bx, gh + f2 - 0.24 - Math.sin((k / 11) * Math.PI) * 0.09, F + 0.435, 1, 1, 1, 6, 4);
  }
  for (let k = 0; k < 9; k++) {
    const bx = W * 0.18 + k * 0.07;
    b.ball('satin', beadCols[(k + 1) % 3], 0.02, bx, gh + 0.05 - Math.sin((k / 8) * Math.PI) * 0.07, F + 0.435, 1, 1, 1, 6, 4);
  }

  // ── Roof: slate mansard, dormers, chimneys, cresting ──
  const roofH = 0.36;
  hipRoof(b, roofColor, W, D, roofH, H + 0.04, 0.62, 0.07);
  b.box('iron', IRON, W * 0.78, 0.026, 0.026, 0, H + roofH + 0.09, 0);
  for (let i = 0; i < 16; i++) b.box('iron', IRON, 0.018, 0.085, 0.018, -W * 0.39 + i * (W * 0.78 / 15), H + roofH + 0.11, 0);
  for (let i = 0; i < 4; i++) {
    const dx = -W * 0.36 + i * (W * 0.72 / 3);
    addDormer(b, { x: dx, y: H + 0.15, z: F - 0.13, wall: '#f3e9d5', trim: TRIM, roof: roofColor, w: 0.3, h: 0.25, glass: pickGlass(rng, 0.6, 0.25)[0] });
  }
  addChimney(b, -W / 2 + 0.22, H + roofH * 0.4, 0, 0.46, '#96503c');
  addChimney(b, W / 2 - 0.22, H + roofH * 0.4, 0, 0.46, '#96503c');
  addChimney(b, 0.2, H + roofH * 0.4, -D * 0.15, 0.42, '#96503c');

  // hanging shop boards along the arcade
  const boards = side < 0 ? [['GALLERY', '#1f2c25'], ['FRENCH ART', '#2a1d17'], ['CAFÉ', '#223a30']] : [['ANTIQUES', '#2a1d17'], ['BOUTIQUE', '#3b1d30'], ['JEWELRY', '#2b1d12']];
  boards.forEach((bd, i) => {
    addPerpBoard(world, b, { x: -W * 0.32 + i * W * 0.32, y: 0.44, z: F + 0.44, text: bd[0], w: 0.48, h: 0.17, bg: bd[1], fg: '#f2dca8' });
  });

  b.pop();

  world.lightSpots.push({ x: x + (side < 0 ? 1 : -1) * 0.9, y: 0.6, z, color: '#ffb973', intensity: 2.6, distance: 4.2 });
}

// ═══════════════════════════════════════════════════════════════════════════
//  ST. MARY'S LITTLE CHAPEL (outer-right back garden)
// ═══════════════════════════════════════════════════════════════════════════
export function buildChapel(world, x, z, ry) {
  const b = world.builder, rng = world.rng;
  const W = 1.26, D = 1.62, H = 0.82, F = D / 2;
  const WALL = '#f4f0e4', TRIM = '#fbf8ef', ROOF = '#4d5560', GOLD = '#e2b866', IRON = '#22252a';
  const roofH = 0.5;

  b.push(x, 0.08, z, ry);
  // body + clapboard hints
  b.box('matte', WALL, W, H, D, 0, H / 2, 0);
  b.box('matte', '#b9ae9b', W + 0.06, 0.14, D + 0.06, 0, 0.07, 0);
  for (let k = 0; k < 5; k++) b.box('satin', '#e6e0d2', W + 0.012, 0.022, 0.03, 0, 0.16 + k * 0.14, F + 0.006);
  // corner boards
  for (const sx of [-1, 1]) b.box('satin', TRIM, 0.06, H, 0.06, sx * (W / 2 - 0.025), H / 2, F + 0.01);
  b.box('satin', TRIM, W + 0.12, 0.07, 0.12, 0, H + 0.03, F + 0.02);

  // front-gabled steep roof
  gableRoof(b, ROOF, W, D, roofH, H + 0.04, false, 0.14);

  // tall arched windows along the sides (glowing amber)
  const tints = ['#ffd285', '#ffe0ab', '#ffc87a'];
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      b.push(s * (W / 2 + 0.002), 0, -0.5 + i * 0.5, s * Math.PI / 2);
      addWindow(b, { x: 0, y: 0.47, w: 0.2, h: 0.36, F: 0, frame: TRIM, glass: 'winLit', tint: tints[i], arch: true, mullion: true });
      b.pop();
    }
  }
  // front door + rose window
  addDoor(b, { x: 0, yBottom: 0.16, w: 0.3, h: 0.42, F, color: '#5a3326', frame: TRIM, arch: true, glassFan: true, tint: '#ffdca4' });
  b.box('matte', '#c1b6a2', 0.6, 0.07, 0.24, 0, 0.115, F + 0.1);
  b.box('matte', '#cec3ae', 0.72, 0.045, 0.34, 0, 0.075, F + 0.14);
  // circular window in the gable
  const gy = H + roofH * 0.3;
  b.add('winLit', new THREE.CircleGeometry(0.095, 16), '#ffe0a8', 0, gy, F + 0.03);
  b.add('satin', new THREE.TorusGeometry(0.105, 0.026, 6, 18), TRIM, 0, gy, F + 0.045);
  b.box('satin', TRIM, 0.02, 0.19, 0.025, 0, gy, F + 0.05);
  b.box('satin', TRIM, 0.19, 0.02, 0.025, 0, gy, F + 0.05);

  // little bell steeple on the ridge near the front
  const sy = H + 0.04 + roofH * 0.55;
  b.box('matte', WALL, 0.34, 0.42, 0.34, 0, sy + 0.1, F - 0.32);
  b.box('satin', TRIM, 0.4, 0.045, 0.4, 0, sy + 0.325, F - 0.32);
  // louvered openings
  for (const [dx, dz, ry2] of [[0, 0.175, 0], [0, -0.175, 0], [0.175, 0, Math.PI / 2], [-0.175, 0, Math.PI / 2]]) {
    b.push(0, 0, F - 0.32, ry2);
    b.box('winDim', '#ffd18a', 0.16, 0.22, 0.02, 0, sy + 0.13, dz * 1.0);
    for (let k = 0; k < 3; k++) b.box('satin', '#3d3a36', 0.17, 0.02, 0.025, 0, sy + 0.06 + k * 0.06, dz);
    b.pop();
  }
  // spire
  b.cone('roof', ROOF, 0.27, 0.6, 0, sy + 0.35 + 0.34, F - 0.32, 4, Math.PI / 4);
  b.ball('gold', GOLD, 0.04, 0, sy + 0.35 + 0.66, F - 0.32);
  b.box('gold', GOLD, 0.024, 0.24, 0.024, 0, sy + 0.35 + 0.66 + 0.14, F - 0.32);
  b.box('gold', GOLD, 0.13, 0.024, 0.024, 0, sy + 0.35 + 0.66 + 0.17, F - 0.32);
  // tiny bell hanging inside
  b.cyl('gold', GOLD, 0.035, 0.055, 0.08, 0, sy + 0.07, F - 0.32, 8);

  // lanterns by the door
  for (const s of [-1, 1]) {
    b.box('iron', IRON, 0.022, 0.02, 0.12, s * 0.3, 0.56, F + 0.06);
    lampGlow(b, world, s * 0.3, 0.51, F + 0.11, { size: 0.04, color: '#ffd28c', halo: 0.75 });
  }
  // rear small sacristy
  b.box('matte', WALL, 0.62, 0.56, 0.48, 0, 0.28, -D / 2 - 0.2);
  b.push(0, 0, -D / 2 - 0.2);
  gableRoof(b, ROOF, 0.62, 0.46, 0.24, 0.56, true, 0.06);
  b.pop();
  // name board above the door
  addBoardSign(world, b, { x: 0, y: 0.66, z: F + 0.075, text: 'ST. MARY', w: 0.62, h: 0.13, bg: '#23332c', fg: '#f2dca8', border: '#d8b066', kind: 'board', font: '700 62px Georgia, serif' });
  b.pop();

  world.lightSpots.push({ x, y: 0.4, z, color: '#ffbf7e', intensity: 2.4, distance: 4.0 });
}

const TAU = Math.PI * 2;
