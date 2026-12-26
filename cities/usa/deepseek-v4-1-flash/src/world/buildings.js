import * as THREE from 'three';
import { PALETTE, SQUARE } from '../core/config.js';
import { signTexture, shade, mat4, clamp } from '../core/utils.js';

// ─────────────────────────── shared geometry helpers ───────────────────────────

export function semiCircle(r, seg = 12) {
  return new THREE.CircleGeometry(r, seg, 0, Math.PI);
}

/** Triangular prism: span across X, length along Z, apex height h, centred at origin (base at y=0). */
function prismGeo(spanAcross, length, h) {
  const s = new THREE.Shape();
  s.moveTo(-spanAcross / 2, 0); s.lineTo(spanAcross / 2, 0); s.lineTo(0, h); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: length, bevelEnabled: false });
  g.translate(0, 0, -length / 2);
  return g;
}

/** Gabled roof. alongX=true → ridge runs along X (parallel to the facade). */
export function gableRoof(b, color, w, d, h, y, alongX = true, overhang = 0.12) {
  if (alongX) {
    const g = prismGeo(d + overhang * 2, w + 0.08, h);
    g.rotateY(Math.PI / 2);
    b.add('roof', g, color, 0, y, 0);
  } else {
    const g = prismGeo(w + overhang * 2, d + 0.08, h);
    b.add('roof', g, color, 0, y, 0);
  }
}

/** Hipped / mansard / pyramid roof with flat facets. topRatio near 0 = pyramid. */
export function hipRoof(b, color, w, d, h, y, topRatio = 0.02, overhang = 0.08) {
  const hw = w / 2 + overhang, hd = d / 2 + overhang;
  let g = new THREE.CylinderGeometry(Math.max(topRatio, 0.004), 1, h, 4, 1, false);
  g.rotateY(Math.PI / 4);
  g.scale(hw * Math.SQRT2, 1, hd * Math.SQRT2);
  g.translate(0, y + h / 2, 0);
  g = g.toNonIndexed();
  g.computeVertexNormals();
  b.add('roof', g, color);
}

export function addDormer(b, { x, y, z, wall = '#f3e7cf', trim = '#f8efdd', roof = '#4f4a4a', glass = 'winLit', w = 0.26, h = 0.28 }) {
  b.box('matte', wall, w, h, 0.24, x, y + h / 2, z);
  // front face slightly proud
  b.box('satin', trim, w + 0.05, 0.035, 0.05, x, y + h + 0.01, z + 0.115);
  b.box(glass, '#ffe9c4', w * 0.55, h * 0.62, 0.03, x, y + h * 0.52, z + 0.125);
  b.box('satin', trim, 0.03, h * 0.62, 0.035, x, y + h * 0.52, z + 0.135);
  // tiny gable
  const g = prismGeo(w + 0.1, 0.32, 0.13);
  b.add('roof', g, roof, x, y + h, z + 0.02);
}

export function addChimney(b, x, yBase, z, h = 0.5, color = '#9c5340') {
  b.box('matte', color, 0.17, h, 0.17, x, yBase + h / 2, z);
  b.box('satin', '#d9c7ab', 0.23, 0.045, 0.23, x, yBase + h + 0.02, z);
  b.cyl('roof', '#7a4a3a', 0.035, 0.045, 0.11, x - 0.045, yBase + h + 0.1, z);
  b.cyl('roof', '#7a4a3a', 0.035, 0.045, 0.11, x + 0.045, yBase + h + 0.1, z);
}

const GLASS_LIT = ['#fff0d2', '#ffe4bc', '#ffe9c8', '#ffdca6'];
const GLASS_DIM = ['#f0b586', '#e8a678', '#dba27c'];
const GLASS_DARK = ['#b6c6e0', '#9fb4d6', '#c8d5ea', '#8ba4c8'];

export function pickGlass(rng, litP = 0.42, dimP = 0.3) {
  const r = rng.f();
  if (r < litP) return ['winLit', rng.pick(GLASS_LIT)];
  if (r < litP + dimP) return ['winDim', rng.pick(GLASS_DIM)];
  return ['winDark', rng.pick(GLASS_DARK)];
}

/** Window on a facade lying in the local XY plane at z = F, facing +z. */
export function addWindow(b, { x, y, w = 0.25, h = 0.34, F, frame = '#f6ecd8', shutter = null, glass = 'winLit', tint = '#fff0d2', arch = false, shutters = false, ironGrille = false, mullion = true }) {
  if (arch) {
    const r = w / 2;
    b.box(glass, tint, w, h, 0.03, x, y, F + 0.016);
    b.add('satin', semiCircle(r + 0.035), frame, x, y + h / 2, F + 0.028);
    b.add(glass, semiCircle(r), tint, x, y + h / 2, F + 0.04);
    if (mullion) {
      b.box('satin', frame, 0.028, h + r * 0.5, 0.035, x, y + r * 0.24, F + 0.05);
      b.box('satin', frame, w, 0.03, 0.035, x, y, F + 0.05);
    }
    // sill & imposts
    b.box('satin', frame, w + 0.13, 0.045, 0.1, x, y - h / 2 - 0.022, F + 0.045);
    b.box('satin', frame, 0.055, h + 0.02, 0.07, x - w / 2 - 0.025, y, F + 0.035);
    b.box('satin', frame, 0.055, h + 0.02, 0.07, x + w / 2 + 0.025, y, F + 0.035);
  } else {
    b.box(glass, tint, w, h, 0.03, x, y, F + 0.016);
    // frame
    b.box('satin', frame, w + 0.09, 0.04, 0.06, x, y + h / 2 + 0.02, F + 0.03);
    b.box('satin', frame, w + 0.12, 0.045, 0.1, x, y - h / 2 - 0.022, F + 0.04);
    b.box('satin', frame, 0.042, h, 0.055, x - w / 2 - 0.02, y, F + 0.03);
    b.box('satin', frame, 0.042, h, 0.055, x + w / 2 + 0.02, y, F + 0.03);
    if (mullion) {
      b.box('satin', frame, 0.024, h, 0.035, x, y, F + 0.034);
      b.box('satin', frame, w, 0.024, 0.035, x, y + h * 0.12, F + 0.034);
    }
  }
  if (shutters && shutter) {
    const sw = w * 0.44;
    for (const s of [-1, 1]) {
      const sx = x + s * (w / 2 + sw / 2 + 0.045);
      b.box('satin', shutter, sw, h + (arch ? 0.05 : 0), 0.035, sx, y, F + 0.018);
      // louvers
      for (let k = -2; k <= 2; k++) b.box('matte', shade(shutter, -0.18), sw * 0.72, 0.018, 0.025, sx, y + k * h * 0.16, F + 0.038);
    }
  }
  if (ironGrille) {
    // little wrought-iron window guard
    const gy = y - h / 2 + 0.1;
    for (let k = -2; k <= 2; k++) b.box('iron', '#1f1c20', 0.016, 0.17, 0.016, x + k * w * 0.2, gy, F + 0.07);
    b.box('iron', '#1f1c20', w + 0.02, 0.02, 0.02, x, gy + 0.09, F + 0.07);
  }
}

/** Doorway with optional arched fanlight, on facade z = F facing +z. */
export function addDoor(b, { x, yBottom, w = 0.26, h = 0.5, F, color = '#2e4a3c', frame = '#f4ead6', arch = true, glassFan = true, tint = '#ffe1ad', knob = true, transomOnly = false }) {
  const yc = yBottom + h / 2;
  if (transomOnly) {
    b.box(color === 'glass' ? 'winLit' : 'matte', color === 'glass' ? tint : color, w, h, 0.04, x, yc, F + 0.016);
  } else {
    b.box('matte', color, w, h, 0.04, x, yc, F + 0.02);
    // door panels
    b.box('satin', shade(color, 0.14), w * 0.66, h * 0.32, 0.02, x, yc + h * 0.24, F + 0.045);
    b.box('satin', shade(color, 0.14), w * 0.66, h * 0.34, 0.02, x, yc - h * 0.22, F + 0.045);
    if (knob) b.ball('gold', '#d9b26a', 0.022, x + w * 0.3, yc - 0.02, F + 0.07);
  }
  // jambs
  b.box('satin', frame, 0.05, h, 0.07, x - w / 2 - 0.024, yc, F + 0.03);
  b.box('satin', frame, 0.05, h, 0.07, x + w / 2 + 0.024, yc, F + 0.03);
  if (arch) {
    const r = w / 2 + 0.02;
    b.add('satin', semiCircle(r + 0.04), frame, x, yBottom + h, F + 0.03);
    b.add(glassFan ? 'winLit' : 'winDark', semiCircle(r - 0.01), glassFan ? tint : '#9db2d4', x, yBottom + h, F + 0.045);
    // fan spokes
    for (const a of [-0.6, 0, 0.6]) b.box('satin', frame, 0.02, r * 0.95, 0.03, x + Math.sin(a) * r * 0.48, yBottom + h + Math.cos(a) * r * 0.46, F + 0.055, 0, 0, -a);
    b.box('satin', frame, w + 0.14, 0.04, 0.075, x, yBottom + h, F + 0.04);
  } else {
    b.box('satin', frame, w + 0.12, 0.05, 0.08, x, yBottom + h + 0.025, F + 0.035);
  }
}

/**
 * Wrought-iron balcony / covered gallery.
 * y = floor level, F = facade plane, depth = how far it reaches toward the street.
 * topY = if set, adds a roof slab at that height with slender posts.
 */
export function addGallery(b, world, { W, y, F, depth = 0.4, floor = '#d9c8aa', iron = '#1e1c20', topY = null, postColor = null, basket = false, slabThick = 0.055 }) {
  const zc = F + depth / 2;
  b.box('satin', floor, W + 0.04, slabThick, depth, 0, y + slabThick / 2, zc);
  b.box('satin', shade(floor, -0.18), W + 0.04, 0.03, 0.035, 0, y - 0.015, F + depth - 0.01);
  // decorative brackets under the slab
  const nBr = Math.max(2, Math.round(W / 0.62));
  for (let i = 0; i <= nBr; i++) {
    const x = -W / 2 + 0.06 + (W - 0.12) * (i / nBr);
    b.box('iron', iron, 0.028, 0.03, depth * 0.72, x, y - 0.02, F + depth * 0.38);
    b.box('iron', iron, 0.028, 0.15, 0.028, x, y - 0.085, F + depth * 0.74);
  }
  const railY = y + slabThick;
  const zFront = F + depth - 0.022;
  const railH = 0.33;
  // front railing
  b.box('iron', iron, W + 0.04, 0.032, 0.032, 0, railY + railH, zFront);
  b.box('iron', iron, W + 0.04, 0.024, 0.024, 0, railY + 0.075, zFront);
  const nb = Math.max(3, Math.round(W / 0.092));
  for (let i = 0; i <= nb; i++) {
    const x = -W / 2 + (W * i) / nb;
    b.box('iron', iron, 0.017, railH, 0.017, x, railY + railH / 2, zFront);
    if (i % 4 === 2) b.box('iron', iron, 0.035, 0.035, 0.03, x, railY + railH * 0.5, zFront);
  }
  // side railings
  for (const s of [-1, 1]) {
    const x = s * (W / 2 - 0.012);
    b.box('iron', iron, 0.03, 0.03, depth, x, railY + railH, zc);
    b.box('iron', iron, 0.024, 0.024, depth, x, railY + 0.075, zc);
    for (let i = 0; i <= 4; i++) b.box('iron', iron, 0.017, railH, 0.017, x, railY + railH / 2, F + 0.04 + (depth - 0.08) * (i / 4));
  }
  const posts = Math.max(2, Math.round(W / 0.8) + 1);
  if (topY !== null) {
    if (postColor !== null) b.box('satin', postColor, W + 0.1, 0.055, depth + 0.08, 0, topY, F + depth / 2 + 0.01);
    for (let i = 0; i < posts; i++) {
      const x = -W / 2 + 0.05 + (W - 0.1) * (i / (posts - 1));
      b.box('satin', postColor || iron, 0.032, topY - y - 0.03, 0.032, x, (topY + y) / 2 + 0.02, zFront);
      // capital & bracket
      b.box('iron', iron, 0.07, 0.03, 0.07, x, topY - 0.06, zFront);
      b.box('iron', iron, 0.022, 0.2, 0.022, x, topY - 0.16, zFront - 0.1, 0, 0.7, 0);
    }
    if (basket) hangBasket(b, world, -W / 2 + 0.35, topY - 0.06, zFront);
    if (basket) hangBasket(b, world, W / 2 - 0.35, topY - 0.06, zFront);
  } else {
    // a couple of iron posts at the ends
    for (const s of [-1, 1]) {
      const x = s * (W / 2 - 0.06);
      b.box('iron', iron, 0.03, railH, 0.03, x, railY + railH / 2, zFront);
    }
    if (basket) hangBasket(b, world, 0.1 * (world.rng.f() - 0.5), railY - 0.01, zFront - 0.02, false);
  }
}

export function hangBasket(b, world, x, y, z, trailing = true) {
  // chain + basket + fern
  b.box('iron', '#1c1a1c', 0.012, 0.1, 0.012, x, y - 0.05, z);
  b.cyl('satin', '#5a3a24', 0.095, 0.06, 0.09, x, y - 0.135, z, 8);
  const g = ['#3f7a3e', '#4c8a45', '#356b39', '#5a9a4a'];
  b.ball('matte', world.rng.pick(g), 0.12, x, y - 0.095, z, 1.1, 0.65, 1.1, 7, 5);
  b.ball('matte', world.rng.pick(g), 0.085, x + 0.07, y - 0.085, z + 0.04, 1, 0.75, 1, 6, 4);
  b.ball('matte', world.rng.pick(g), 0.08, x - 0.07, y - 0.09, z - 0.02, 1, 0.7, 1, 6, 4);
  if (trailing) {
    for (let i = 0; i < 4; i++) {
      const gx = x + (world.rng.f() - 0.5) * 0.2, gz = z + (world.rng.f() - 0.5) * 0.12;
      for (let k = 0; k < 3; k++) b.ball('matte', world.rng.pick(g), 0.03, gx + (world.rng.f() - 0.5) * 0.02, y - 0.2 - k * 0.075, gz, 0.8, 1.3, 0.8, 5, 3);
    }
  }
}

/** Striped fabric awning projecting from a facade at z=F, sloping down toward +z. */
export function addAwning(b, { x = 0, y, F, width, depth = 0.42, c1 = '#1f5e47', c2 = '#f5efe0', stripes = 8, drop = 0.2 }) {
  const sw = width / stripes;
  const slope = Math.atan2(drop, depth);
  const len = Math.hypot(depth, drop);
  for (let i = 0; i < stripes; i++) {
    const sx = x - width / 2 + (i + 0.5) * sw;
    b.add('satin', new THREE.BoxGeometry(sw + 0.004, 0.028, len), i % 2 === 0 ? c1 : c2, sx, y - drop / 2 + 0.02, F + depth / 2, slope, 0, 0);
  }
  // scalloped valance hanging from the front edge
  const ns = Math.max(4, Math.round(width / 0.13));
  for (let i = 0; i < ns; i++) {
    const sx = x - width / 2 + (i + 0.5) * (width / ns);
    b.add('satin', new THREE.BoxGeometry(width / ns + 0.004, 0.085, 0.02), i % 2 === 0 ? c1 : c2, sx, y - drop - 0.03, F + depth - 0.01);
    b.ball('satin', i % 2 === 0 ? c1 : c2, 0.04, sx, y - drop - 0.075, F + depth - 0.01, 1, 1.15, 0.35, 6, 4);
  }
  // side arms
  for (const s of [-1, 1]) b.box('iron', '#1c1a1c', 0.02, 0.02, len, x + s * (width / 2 - 0.01), y - drop / 2, F + depth / 2, 0, slope, 0);
}

// ─────────────────────────── sign helpers ───────────────────────────

export const SIGN_LIBRARY = {
  decatur: [['PO-BOYS', '#7a2a25', '#f8e2b0'], ['SEAFOOD', '#1c3e5a', '#f3d79a'], ['FRENCH MARKET', '#2e5b3e', '#f7e8c2'], ['CIGARS', '#3a2314', '#e8c27a'], ['CAFÉ', '#231a33', '#f0cc8c'], ['OYSTER HOUSE', '#1d3b37', '#f5e3b5']],
  royal: [['GALLERY', '#1c1b22', '#e2c27f'], ['ANTIQUES', '#2a1d17', '#e6c88c'], ['FINE ART', '#18262c', '#f0d79c'], ['BOUTIQUE', '#3b1d30', '#f2d9a6'], ['JEWELRY', '#2b1d12', '#f0cf88'], ['MASK MARKET', '#14342a', '#f3ddb0']],
  chartres: [['BOOKS', '#2a1c26', '#f0d49a'], ['TAROT', '#2a1b3d', '#f4d489'], ['CAFÉ', '#1f352b', '#f2dfb2'], ['POSTCARDS', '#3a2018', '#f4d28c']],
  bourbon: [['JAZZ', '#ff5fa2'], ['BLUES', '#58d8ff'], ['GUMBO', '#ffc857'], ['BIG EASY', '#ff7a59'], ['OYSTER BAR', '#7dffb0'], ['COCKTAILS', '#ff6ad5'], ['VOODOO', '#b48bff'], ['PRESERVATION', '#ffd166'], ['LA FLEUR', '#ff8fb3'], ['MAISON', '#6fe3ff']],
  esplanade: [['LAUNDRY', '#243b32', '#f0dfbf'], ['GROCERY', '#5a2b22', '#f4dfae']],
  general: [['CAFÉ', '#1f3a2f', '#f2debb'], ['BOOKS', '#2c2438', '#efd59c'], ['FLOWERS', '#274232', '#f6dcc0'], ['BAKERY', '#43281c', '#f5dda6'], ['DELI', '#22354a', '#f1d79f'], ['ART', '#2b2a35', '#ecd092'], ['RECORDS', '#34203a', '#f3dca8']],
};

/** Put an object into the builder's current local frame. */
export function placeInFrame(obj, b, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const local = mat4(x, y, z, rx, ry, rz);
  obj.applyMatrix4(local.premultiply(b.matrix));
  return obj;
}

/** Create a flat sign plane with a generated canvas texture. kind: 'board' | 'neon' | 'paint' */
export function makeSignMesh(world, text, { w = 0.9, h = 0.2, bg = '#1e1a2a', fg = '#f2dca8', border = fg, font = '700 64px Georgia, serif', kind = 'board', neonColor = null, transparent = true, vertical = false, sub = null, glow = false, spacing = 0 } = {}) {
  let tex;
  const W = vertical ? 192 : Math.max(256, Math.round((w / h) * 160));
  const H = vertical ? Math.max(256, Math.round((h / w) * 160)) : 160;
  if (vertical) {
    const chars = [...text];
    const lines = chars.map((ch, i) => ({ text: ch, font: `700 ${Math.floor(120 / Math.max(1, chars.length * 0.78))}px Georgia, serif`, color: fg, dy: (i - (chars.length - 1) / 2) * Math.min(96, 520 / chars.length), glow: kind === 'neon', glowColor: fg, glowBlur: 22 }));
    tex = signTexture('', { w: W, h: H, transparent, bg, fg, border: kind === 'neon' ? fg : border, lines, radius: 18, glow: kind === 'neon', glowColor: fg });
  } else {
    const lines = [{ text, font, color: fg, dy: sub ? -12 : 0, glow: kind === 'neon' || glow, glowColor: neonColor || fg, glowBlur: 26 }];
    if (sub) lines.push({ text: sub, font: '600 26px "Helvetica Neue", Arial, sans-serif', color: fg, dy: 34, spacing: 4 });
    tex = signTexture('', { w: W, h: H, transparent: transparent || kind === 'neon', bg, fg, border, lines, radius: 16, borderWidth: kind === 'neon' ? 5 : 6, glow: kind === 'neon' || glow, glowColor: neonColor || fg, glowBlur: 26, spacing });
  }
  let mat;
  if (kind === 'neon') {
    mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide, alphaTest: 0.01 });
    mat.userData.neonBase = 1.05;
    world.neonMats.push(mat);
  } else {
    mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide, toneMapped: true });
    mat.color.setScalar(0.94);
    mat.userData.signBase = 0.94;
    world.signMats.push(mat);
  }
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  mesh.renderOrder = 3;
  return mesh;
}

/** Hanging perpendicular blade sign (projects from a facade). */
export function addBladeSign(world, b, { x, y, z, text, w = 0.2, h = 0.7, kind = 'neon', fg = '#ff5fa2', bg = '#1a0f24', bracket = 0.16, vertical = true }) {
  const mesh = makeSignMesh(world, text, { w, h, kind, fg, bg, border: fg, vertical, font: '700 58px Georgia, serif' });
  placeInFrame(mesh, b, x, y, z + bracket + w / 2 + 0.02, 0, Math.PI / 2, 0);
  world.scene.add(mesh);
  // bracket arm
  b.box('iron', '#1b191c', 0.026, 0.026, bracket + w + 0.06, x, y + h / 2 + 0.03, z + (bracket + w) / 2);
  b.box('iron', '#1b191c', 0.02, 0.03, 0.02, x, y + h / 2 - 0.05, z + bracket + w * 0.5);
}

export function addBoardSign(world, b, { x, y, z, text, w = 0.95, h = 0.2, bg = '#1f2c25', fg = '#f2dca8', kind = 'board', border = null, font = '700 68px Georgia, serif', sub = null }) {
  const mesh = makeSignMesh(world, text, { w, h, bg, fg, border: border || fg, kind, font, sub, transparent: true, glow: false });
  placeInFrame(mesh, b, x, y, z + 0.015);
  world.scene.add(mesh);
  return mesh;
}

/** Street-name blade signs mounted on a post at a corner (world coordinates). */
export function addStreetSign(world, x, z, names, y = 1.28) {
  const b = world.builder;
  const postH = y + 0.1;
  b.cylB('iron', '#233029', 0.03, 0.036, postH, x, 0.08, z, 8);
  b.ball('gold', '#c9a25c', 0.05, x, 0.08 + postH + 0.04, z);
  names.forEach((name, i) => {
    const tex = signTexture('', { w: 512, h: 112, radius: 8, bg: '#17503f', border: '#e9dfbf', borderWidth: 5, lines: [{ text: name, font: '700 54px "Helvetica Neue", Arial, sans-serif', color: '#f4ecd6', dy: 2, spacing: 3 }] });
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide, toneMapped: true });
    mat.color.setScalar(0.9);
    world.signMats.push(mat);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.16), mat);
    m.position.set(x, 0.08 + postH - 0.08 - i * 0.17, z);
    m.rotation.y = i === 0 ? 0 : Math.PI / 2;
    m.rotation.z = i === 0 ? 0.03 : -0.03;
    m.renderOrder = 2;
    world.scene.add(m);
  });
}

// ─────────────────────────── townhouse generator ───────────────────────────

/**
 * Creole townhouse. Local frame: origin at footprint centre (ground), facade faces +z.
 * opts: W, D, floors, wall, trim, shutter, roofColor, roofType, gallery, shop, awning, sign, neon, back, ...
 */
export function townhouse(b, world, o) {
  const rng = world.rng;
  const W = o.W, D = o.D;
  const floors = o.floors || 2;
  const gh = o.groundH ?? 0.55, fh = o.floorH ?? 0.46;
  const H = o.H || (gh + (floors - 1) * fh);
  const F = D / 2;
  const wall = o.wall, trim = o.trim || '#f5ead6', shutter = o.shutter || '#2f5d53';
  const iron = o.iron || '#1e1c20';
  const roofColor = o.roofColor || '#514b4b';
  const roofType = o.roofType || 'gableX';
  const gallery = o.gallery || 'none';

  // Main volume
  b.box('matte', wall, W, H, D, 0, H / 2, 0);
  // plinth & corner boards
  b.box('matte', o.plinth || '#9d9282', W + 0.05, 0.16, D + 0.05, 0, 0.08, 0);
  b.box('satin', trim, 0.06, H, 0.06, -W / 2 + 0.025, H / 2, F + 0.005);
  b.box('satin', trim, 0.06, H, 0.06, W / 2 - 0.025, H / 2, F + 0.005);
  // storey bands
  b.box('satin', trim, W + 0.04, 0.045, 0.055, 0, gh, F + 0.012);
  for (let f = 2; f < floors; f++) b.box('satin', trim, W + 0.04, 0.035, 0.05, 0, gh + (f - 1) * fh, F + 0.01);
  // cornice
  b.box('satin', trim, W + 0.12, 0.085, 0.13, 0, H + 0.03, F + 0.025);
  b.box('satin', trim, W + 0.06, 0.04, 0.06, 0, H - 0.03, F + 0.015);
  if (o.dentils) {
    const n = Math.floor(W / 0.11);
    for (let i = 0; i < n; i++) b.box('satin', trim, 0.048, 0.05, 0.055, -W / 2 + (i + 0.5) * (W / n), H - 0.075, F + 0.075);
  }

  // ── Upper floors ──
  const cols = Math.max(2, Math.round(W / 0.52));
  const bayW = W / cols;
  const winW = clamp(bayW * 0.44, 0.2, 0.29);
  const winH = clamp(fh * 0.7, 0.28, 0.36);
  for (let f = 1; f < floors; f++) {
    const floorY = gh + (f - 1) * fh;
    const isGalleryFloor = (gallery === 'balcony' && f === 1) || (gallery === 'gallery2' && f === 1) || (gallery === 'gallery3');
    for (let i = 0; i < cols; i++) {
      const x = -W / 2 + (i + 0.5) * bayW;
      const [gkey, tint] = pickGlass(rng, 0.46, 0.3);
      if (isGalleryFloor && f === 1) {
        // French doors opening onto the gallery
        const dh = fh * 0.78;
        addWindow(b, { x, y: floorY + 0.06 + dh / 2, w: winW + 0.02, h: dh, F, frame: trim, glass: gkey, tint, shutters: rng.chance(0.5), shutter, mullion: true });
      } else {
        addWindow(b, {
          x, y: floorY + fh * 0.53, w: winW, h: winH, F, frame: trim, glass: gkey, tint,
          shutters: rng.chance(o.shutterP ?? 0.78), shutter, arch: o.archWindows && f === 1 && rng.chance(0.5),
          ironGrille: rng.chance(o.grilleP ?? 0.28),
        });
      }
    }
  }

  // ── Ground floor ──
  const shop = o.shop;
  if (shop) {
    const sw = Math.min(W * 0.56, 0.82);
    const sx = o.signX ?? -W * 0.1;
    // big display window
    const [gkey, tint] = pickGlass(rng, 0.72, 0.22);
    const swH = gh * 0.56;
    b.box(gkey, tint, sw, swH, 0.03, sx, 0.28 + swH / 2, F + 0.016);
    // shop frame (dark painted wood)
    const shopTrim = o.shopTrim || shade(wall, -0.45);
    b.box('satin', shopTrim, sw + 0.12, 0.06, 0.075, sx, 0.28 + swH + 0.035, F + 0.035);
    b.box('satin', shopTrim, sw + 0.14, 0.07, 0.1, sx, 0.25, F + 0.045);
    b.box('satin', shopTrim, 0.055, swH + 0.05, 0.075, sx - sw / 2 - 0.03, 0.28 + swH / 2, F + 0.035);
    b.box('satin', shopTrim, 0.055, swH + 0.05, 0.075, sx + sw / 2 + 0.03, 0.28 + swH / 2, F + 0.035);
    // mullions
    b.box('satin', shopTrim, 0.03, swH, 0.035, sx, 0.28 + swH / 2, F + 0.036);
    b.box('satin', shopTrim, sw, 0.03, 0.035, sx, 0.28 + swH * 0.62, F + 0.036);
    // door
    const dx = sx + sw / 2 + 0.085 + Math.min(0.17, W * 0.09);
    addDoor(b, { x: clamp(dx, 0, W / 2 - 0.16), yBottom: 0.2, w: Math.min(0.24, W * 0.13), h: gh - 0.25, F, color: o.doorColor || shade(shutter, -0.05), frame: shopTrim, arch: false, glassFan: false, tint });
    // little step
    b.box('matte', '#a79b88', 0.42, 0.06, 0.2, clamp(dx, 0, W / 2 - 0.16), 0.17, F + 0.1);

    if (o.awning) {
      addAwning(b, { x: sx, y: 0.56, F, width: Math.min(W * 0.82, sw + 0.3), depth: 0.4, c1: o.awningColors?.[0] || '#1f5e47', c2: o.awningColors?.[1] || '#f5efe0', stripes: Math.max(6, Math.round(sw / 0.11)) });
    }
    // sign board above the shopfront
    const sy = gh - 0.105;
    if (o.sign) {
      if (o.neon) {
        addBoardSign(world, b, { x: 0, y: sy, z: F + 0.045, text: o.sign, w: Math.min(W * 0.86, 1.15), h: clamp(W * 0.2, 0.17, 0.24), kind: 'neon', bg: '#140d20', fg: o.neonColor || '#ff5fa2', border: o.neonColor || '#ff5fa2', font: '700 70px Georgia, serif' });
      } else {
        addBoardSign(world, b, { x: 0, y: sy, z: F + 0.045, text: o.sign, w: Math.min(W * 0.86, 1.1), h: clamp(W * 0.2, 0.17, 0.22), bg: o.signBg || '#1f2c25', fg: o.signFg || '#f2dca8', border: o.signFg || '#f2dca8', kind: 'board' });
      }
    }
    // hanging blade sign
    if (o.blade) {
      addBladeSign(world, b, { x: W / 2 - 0.13, y: 0.64, z: F, text: o.blade, w: 0.19, h: clamp(o.blade.length * 0.135, 0.34, 0.68), kind: o.neon ? 'neon' : 'board', fg: o.neonColor || '#ff5fa2', bg: o.neon ? '#160e22' : '#1f2c25', vertical: true });
    }
  } else {
    // residential ground floor: central door + flanking windows
    const doorW = clamp(W * 0.16, 0.22, 0.28);
    const doorH = gh * 0.72;
    addDoor(b, { x: o.doorX ?? 0, yBottom: 0.16, w: doorW, h: doorH, F, color: o.doorColor || rng.pick(['#2e4a3c', '#5a2a2a', '#27405e', '#3d2b47', '#6b3d22', '#1f4a46']), frame: trim, arch: o.archedDoor ?? rng.chance(0.6) });
    b.box('matte', '#a79b88', doorW + 0.22, 0.075, 0.26, o.doorX ?? 0, 0.14, F + 0.11);
    b.box('matte', '#b7ab97', doorW + 0.34, 0.05, 0.34, o.doorX ?? 0, 0.115, F + 0.15);
    if (W > 0.72) {
      for (const s of [-1, 1]) {
        const x = s * Math.min(W * 0.33, W / 2 - winW / 2 - 0.06);
        const [gkey, tint] = pickGlass(rng, 0.5, 0.3);
        addWindow(b, { x, y: 0.25 + winH / 2, w: winW, h: winH, F, frame: trim, shutter, shutters: true, glass: gkey, tint, ironGrille: rng.chance(0.45) });
      }
    }
  }

  // ── Galleries / balconies ──
  if (gallery === 'balcony') {
    addGallery(b, world, { W, y: gh + 0.02, F, depth: 0.34, floor: o.floor || '#d9c8aa', iron, topY: null, basket: rng.chance(0.5) });
  } else if (gallery === 'gallery2' || gallery === 'gallery3') {
    const postC = o.postColor || trim;
    addGallery(b, world, { W, y: gh + 0.02, F, depth: 0.42, floor: o.floor || '#d9c8aa', iron, topY: gh + fh - 0.005, postColor: postC, basket: rng.chance(0.65) });
    if (gallery === 'gallery3' && floors >= 3) {
      addGallery(b, world, { W, y: gh + fh + 0.02, F, depth: 0.42, floor: o.floor || '#d9c8aa', iron, topY: H + 0.02, postColor: postC, basket: rng.chance(0.5) });
    }
  }

  // ── Roof ──
  const roofH = o.roofH || (roofType === 'gableZ' ? clamp(W * 0.34 + 0.1, 0.3, 0.5) : 0.36);
  let ridgeY = H + 0.055;
  if (roofType === 'gableX') {
    gableRoof(b, roofColor, W, D, roofH, H + 0.03, true, 0.13);
    ridgeY = H + roofH + 0.02;
    // eave brackets
    const nb = Math.max(2, Math.round(W / 0.55));
    for (let i = 0; i < nb; i++) b.box('satin', trim, 0.035, 0.05, 0.22, -W / 2 + 0.12 + (W - 0.24) * (i / Math.max(1, nb - 1)), H - 0.03, F + 0.07);
  } else if (roofType === 'gableZ') {
    gableRoof(b, roofColor, W, D, roofH, H + 0.03, false, 0.11);
    ridgeY = H + roofH + 0.02;
    // attic vent / window on the gable
    if (o.gableWindow) addWindow(b, { x: 0, y: H + roofH * 0.38, w: 0.18, h: 0.15, F: F - 0.004, frame: trim, glass: 'winLit', tint: '#ffe6ba', arch: true });
    else {
      b.add('winDark', new THREE.CircleGeometry(0.095, 12), '#c3d2e6', 0, H + roofH * 0.38, F + 0.014);
      b.add('satin', new THREE.TorusGeometry(0.105, 0.022, 6, 16), trim, 0, H + roofH * 0.38, F + 0.03);
    }
  } else if (roofType === 'hip') {
    hipRoof(b, roofColor, W, D, Math.max(0.28, Math.min(W, D) * 0.34), H + 0.03, 0.02, 0.11);
    ridgeY = H + Math.max(0.28, Math.min(W, D) * 0.34);
  } else if (roofType === 'mansard') {
    const mh = o.roofH || 0.36;
    hipRoof(b, roofColor, W, D, mh, H + 0.03, 0.6, 0.07);
    ridgeY = H + mh + 0.02;
    // little iron cresting along the top
    b.box('iron', iron, W * 0.8, 0.028, 0.028, 0, H + mh + 0.05, 0);
    const nd = o.dormers ?? Math.max(1, Math.round(W / 0.8));
    for (let i = 0; i < nd; i++) {
      const x = -W / 2 + (i + 0.5) * (W / nd);
      addDormer(b, { x, y: H + 0.1, z: F - 0.075, wall: o.dormerWall || trim, trim, roof: roofColor, glass: pickGlass(rng)[0] });
    }
  } else { // flat with parapet
    b.box('roof', roofColor, W + 0.04, 0.07, D + 0.04, 0, H + 0.04, 0);
    b.box('satin', trim, W + 0.1, 0.14, 0.1, 0, H + 0.09, F - 0.01);
    ridgeY = H + 0.08;
  }

  // chimney(s)
  if (o.chimney !== false) {
    const nc = o.chimneys ?? (rng.chance(0.55) ? 2 : 1);
    if (nc === 1) addChimney(b, (rng.chance(0.5) ? 1 : -1) * W * 0.26, H + roofH * 0.3, -D * 0.08, clamp(ridgeY - H + 0.15, 0.28, 0.5), o.chimneyColor || '#9c5340');
    else {
      addChimney(b, -W * 0.33, H + roofH * 0.25, -D * 0.1, clamp(ridgeY - H + 0.14, 0.28, 0.48), o.chimneyColor || '#9c5340');
      addChimney(b, W * 0.33, H + roofH * 0.25, -D * 0.1, clamp(ridgeY - H + 0.14, 0.28, 0.48), o.chimneyColor || '#9c5340');
    }
  }

  // ── Rear facade (for buildings whose backs face a street) ──
  if (o.back) {
    b.push(0, 0, -D / 2, Math.PI);
    const backTrim = o.trim || '#f5ead6';
    // rear cornice + bands
    b.box('satin', backTrim, W + 0.08, 0.06, 0.08, 0, H + 0.01, 0.02);
    b.box('satin', backTrim, W + 0.02, 0.04, 0.05, 0, gh, 0.015);
    // rear windows
    const bcols = Math.max(2, Math.round(W / 0.56));
    const bw = clamp((W / bcols) * 0.4, 0.19, 0.27);
    for (let f = 0; f < floors; f++) {
      const fy = f === 0 ? 0.3 + winH / 2 : gh + (f - 1) * fh + fh * 0.53;
      for (let i = 0; i < bcols; i++) {
        const x = -W / 2 + (i + 0.5) * (W / bcols);
        if (f === 0 && i === Math.floor(bcols / 2) && rng.chance(0.6)) {
          addDoor(b, { x, yBottom: 0.16, w: 0.24, h: gh * 0.68, F: 0, color: o.doorColor || shade(shutter, -0.05), frame: backTrim, arch: rng.chance(0.5) });
          continue;
        }
        if (f === 0 && rng.chance(0.25)) continue;
        const [gkey, tint] = pickGlass(rng, 0.4, 0.3);
        addWindow(b, { x, y: fy, w: bw, h: winH, F: 0, frame: backTrim, glass: gkey, tint, shutters: rng.chance(0.5), shutter });
      }
    }
    // rear iron balcony on second floor sometimes
    if (o.backBalcony) addGallery(b, world, { W, y: gh + 0.02, F: 0, depth: 0.3, floor: '#d3c2a6', iron, topY: null, basket: false });
    b.pop();
  }
  return { H, roofH, ridgeY, F };
}

// ─────────────────────────── Creole cottage ───────────────────────────

export function creoleCottage(b, world, o) {
  const rng = world.rng;
  const W = o.W, D = o.D;
  const H = o.H || 0.66;
  const F = D / 2;
  const wall = o.wall, trim = o.trim || '#f7efdd', shutter = o.shutter || '#2f5d53';
  const iron = o.iron || '#1e1c20';
  const roofColor = o.roofColor || '#55504c';
  // raised basement
  b.box('matte', '#a29783', W + 0.06, 0.13, D + 0.06, 0, 0.065, 0);
  b.box('matte', wall, W, H, D, 0, 0.13 + H / 2, 0);
  b.box('satin', trim, W + 0.04, 0.05, 0.05, 0, 0.16, F + 0.012);
  // corner boards + cornice
  b.box('satin', trim, 0.055, H, 0.055, -W / 2 + 0.022, 0.13 + H / 2, F + 0.005);
  b.box('satin', trim, 0.055, H, 0.055, W / 2 - 0.022, 0.13 + H / 2, F + 0.005);
  b.box('satin', trim, W + 0.1, 0.075, 0.11, 0, 0.13 + H + 0.02, F + 0.02);
  // hip roof
  const roofH = o.roofH || clamp(W * 0.3, 0.3, 0.44);
  hipRoof(b, roofColor, W, D, roofH, 0.13 + H + 0.02, 0.03, 0.13);
  // gallery (front porch) under a broken-pitch roof extension
  const galD = o.galD ?? 0.36;
  const floorY = 0.145;
  b.box('satin', o.floor || '#d9c8aa', W + 0.08, 0.06, galD + 0.04, 0, floorY, F + galD / 2 + 0.01);
  // steps
  b.box('matte', '#b0a48f', 0.44, 0.09, 0.2, o.doorX ?? 0, 0.045, F + galD + 0.12);
  b.box('matte', '#b8ac97', 0.52, 0.05, 0.26, o.doorX ?? 0, 0.11, F + galD + 0.1);
  // gallery roof: sloped plane from wall (y = 1.12) down to outer edge (y = 0.92)
  const gRoofY = 0.13 + H - 0.02, gOutY = gRoofY - 0.16;
  const slope = Math.atan2(0.16, galD);
  const glen = Math.hypot(galD + 0.05, 0.16);
  b.add('roof', new THREE.BoxGeometry(W + 0.16, 0.05, glen), roofColor, 0, (gRoofY + gOutY) / 2, F + galD / 2 + 0.02, slope, 0, 0);
  b.box('satin', trim, W + 0.18, 0.05, 0.045, 0, gOutY - 0.015, F + galD + 0.04);
  // slender columns
  const nCols = o.cols ?? Math.max(3, Math.round(W / 0.5) + 1);
  for (let i = 0; i < nCols; i++) {
    const x = -W / 2 + 0.06 + (W - 0.12) * (i / (nCols - 1));
    b.box('satin', trim, 0.055, gOutY - floorY - 0.05, 0.055, x, (gOutY + floorY) / 2 - 0.01, F + galD - 0.03);
    b.box('satin', trim, 0.1, 0.035, 0.1, x, gOutY - 0.055, F + galD - 0.03);
    b.box('satin', trim, 0.095, 0.035, 0.095, x, floorY + 0.045, F + galD - 0.03);
  }
  // low iron railing between columns
  b.box('iron', iron, W - 0.06, 0.026, 0.026, 0, floorY + 0.25, F + galD - 0.03);
  for (let i = 0; i < Math.round(W / 0.11); i++) {
    const x = -W / 2 + 0.05 + (W - 0.1) * (i / Math.round(W / 0.11));
    b.box('iron', iron, 0.014, 0.22, 0.014, x, floorY + 0.135, F + galD - 0.03);
  }
  // door + fanlight
  const doorW = clamp(W * 0.17, 0.22, 0.27);
  addDoor(b, { x: o.doorX ?? 0, yBottom: floorY + 0.02, w: doorW, h: 0.42, F, color: o.doorColor || rng.pick(['#3b2a4a', '#5b2b2b', '#1f4a46', '#2e4a3c', '#25405e']), frame: trim, arch: true });
  // flanking windows
  const nWinS = W > 1.35 ? 2 : 1;
  for (const s of [-1, 1]) {
    for (let k = 0; k < nWinS; k++) {
      const off = doorW / 2 + 0.1 + k * 0.38;
      const x = s * Math.min(off, W / 2 - 0.18 - k * 0.38);
      if (Math.abs(x) < doorW) continue;
      const [gkey, tint] = pickGlass(rng, 0.5, 0.28);
      addWindow(b, { x, y: floorY + 0.28, w: 0.21, h: 0.36, F, frame: trim, shutter, shutters: true, glass: gkey, tint, ironGrille: rng.chance(0.3) });
    }
  }
  addChimney(b, (rng.chance(0.5) ? 1 : -1) * W * 0.3, 0.13 + H + roofH * 0.3, -D * 0.08, 0.34, o.chimneyColor || '#9c5340');
  return { H: 0.13 + H, F };
}

// ─────────────────────────── Shotgun house ───────────────────────────

export function shotgunHouse(b, world, o) {
  const rng = world.rng;
  const W = o.W, D = o.D;
  const H = o.H || 0.58;
  const F = D / 2;
  const wall = o.wall, trim = o.trim || '#f7efdd', shutter = o.shutter || '#2f5d53';
  const roofColor = o.roofColor || '#5a5b60';
  const porchD = o.porchD ?? 0.3;
  // main box set back behind the porch
  const bodyD = D - porchD;
  const Fb = F - porchD;
  b.box('matte', '#9c917e', W + 0.04, 0.12, D + 0.04, 0, 0.06, 0);
  b.box('matte', wall, W, H, bodyD, 0, 0.12 + H / 2, -porchD / 2 - 0.0);
  // corner boards
  b.box('satin', trim, 0.05, H, 0.05, -W / 2 + 0.022, 0.12 + H / 2, Fb + 0.005);
  b.box('satin', trim, 0.05, H, 0.05, W / 2 - 0.022, 0.12 + H / 2, Fb + 0.005);
  b.box('satin', trim, W + 0.06, 0.055, 0.06, 0, 0.12 + H + 0.01, Fb + 0.01);
  // steep front-gabled roof (ridge along Z)
  const roofH = o.roofH || clamp(W * 0.44 + 0.12, 0.34, 0.52);
  gableRoof(b, roofColor, W, D, roofH, 0.12 + H + 0.03, false, 0.12);
  // little gable vent
  b.add('satin', new THREE.CircleGeometry(0.07, 10), trim, 0, 0.12 + H + roofH * 0.36, F + 0.035);
  b.add('matte', new THREE.CircleGeometry(0.048, 10), '#5c3024', 0, 0.12 + H + roofH * 0.36, F + 0.045);
  // porch deck
  const floorY = 0.13;
  b.box('satin', o.floor || '#cdbb9c', W + 0.06, 0.055, porchD + 0.02, 0, floorY, F - porchD / 2 + 0.01);
  // steps
  b.box('matte', '#b1a591', 0.42, 0.085, 0.16, o.doorX ?? 0, 0.085, F + 0.06);
  b.box('matte', '#bbb09c', 0.46, 0.045, 0.12, o.doorX ?? 0, 0.048, F + 0.12);
  // porch posts + roof (shed roof sloping down to the street)
  const postN = o.posts ?? (W > 1.15 ? 4 : 3);
  const topAtWall = 0.12 + H - 0.03, topAtEdge = topAtWall - 0.1;
  const slope = Math.atan2(0.1, porchD + 0.04);
  const plen = Math.hypot(porchD + 0.06, 0.1);
  b.add('roof', new THREE.BoxGeometry(W + 0.18, 0.05, plen), roofColor, 0, (topAtWall + topAtEdge) / 2, F - porchD / 2 + 0.02, slope, 0, 0);
  b.box('satin', trim, W + 0.18, 0.045, 0.04, 0, topAtEdge - 0.01, F + 0.02);
  for (let i = 0; i < postN; i++) {
    const x = -W / 2 + 0.05 + (W - 0.1) * (i / (postN - 1));
    b.box('satin', o.postColor || trim, 0.045, topAtEdge - floorY - 0.04, 0.045, x, (topAtEdge + floorY) / 2 - 0.015, F - 0.015);
    // decorative scroll brackets
    b.box('satin', o.postColor || trim, 0.11, 0.03, 0.03, x + (i === 0 ? 0.06 : i === postN - 1 ? -0.06 : 0), topAtEdge - 0.075, F - 0.015);
  }
  // front door (double or single) and a window
  addDoor(b, { x: o.doorX ?? -W * 0.18, yBottom: floorY + 0.02, w: 0.2, h: 0.4, F: Fb, color: o.doorColor || rng.pick(['#25405e', '#5b2b2b', '#2f5d53', '#3d2b47', '#7a3a2a']), frame: trim, arch: false, glassFan: false });
  const [gkey, tint] = pickGlass(rng, 0.55, 0.28);
  addWindow(b, { x: o.doorX ?? -W * 0.18 ? W * 0.21 : W * 0.2, y: floorY + 0.3, w: 0.2, h: 0.32, F: Fb, frame: trim, glass: gkey, tint, shutter: o.shutter2 || shutter, shutters: true });
  // porch swing on some
  if (o.swing) {
    const sx = W * 0.18;
    b.box('satin', '#6b4a32', 0.34, 0.028, 0.09, sx, floorY + 0.24, F - 0.08);
    b.box('iron', '#1e1c20', 0.012, 0.22, 0.012, sx - 0.14, floorY + 0.35, F - 0.08);
    b.box('iron', '#1e1c20', 0.012, 0.22, 0.012, sx + 0.14, floorY + 0.35, F - 0.08);
  }
  // camelback option: small raised rear second storey
  if (o.camelback) {
    b.box('matte', wall, W * 0.82, 0.34, bodyD * 0.42, 0, 0.12 + H + 0.16, -D / 2 + bodyD * 0.26);
    b.box('satin', trim, W * 0.86, 0.04, bodyD * 0.46, 0, 0.12 + H + 0.35, -D / 2 + bodyD * 0.26);
    hipRoof(b, roofColor, W * 0.82, bodyD * 0.42, 0.16, 0.12 + H + 0.37, 0.05, 0.05);
    addWindow(b, { x: 0, y: 0.12 + H + 0.2, w: 0.18, h: 0.2, F: -D / 2 + bodyD * 0.26 + bodyD * 0.21 + 0.005, frame: trim, glass: pickGlass(rng, 0.6, 0.2)[0], tint: '#ffe6ba' });
  } else {
    addChimney(b, (rng.chance(0.5) ? 1 : -1) * W * 0.28, 0.12 + H + roofH * 0.25, -D * 0.12, 0.34, o.chimneyColor || '#9c5340');
  }
  return { H: 0.12 + H, F };
}
