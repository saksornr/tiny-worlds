import * as THREE from 'three';
import { zEdge, LAND, SQUARE } from '../core/config.js';
import { Rng, mat4, coloredMesh, LoopPath, clamp, lerp, TAU } from '../core/utils.js';
import { roundedRectLoop } from './environment.js';
import { addInteractiveProxy } from './venues.js';

// ─────────────────────────── wardrobe ───────────────────────────
const COATS = ['#c0392b', '#2471a3', '#1e8449', '#8e44ad', '#d68910', '#e67e22', '#2c3e50', '#ad1457', '#117a65', '#d35400', '#5b2c6f', '#f0e6d2', '#e8b4b8', '#3d6e8f', '#9fbf7e', '#f2c14e', '#7b3fa0', '#2f8f6b'];
const PANTS = ['#2c3e50', '#34495e', '#5d4037', '#1b2631', '#4e342e', '#8a7a66', '#1f3a5f', '#d9d2c4', '#23272e', '#6b5a48'];
const SKINS = ['#f1c7a1', '#e3b08a', '#c98f66', '#a36f48', '#80543a', '#f6d7bd', '#d8a37c'];
const HAIRS = ['#221a16', '#3b2a1e', '#6b4a2a', '#b9b3a8', '#d8d2c6', '#15110f', '#8a3b1e', '#5a3b26'];
const HATS = ['none', 'none', 'brim', 'cap', 'beret', 'sunhat', 'tophat', 'bandana'];
const HAT_COLS = ['#f4ecda', '#2f2a28', '#7b3fa0', '#2f8f6b', '#d8a54a', '#c0392b', '#1f3a5a', '#f3e6c0'];

const P = (geom, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) =>
  [geom, color, (x || y || z || rx || ry || rz || sx !== 1 || sy !== 1 || sz !== 1) ? mat4(x, y, z, rx, ry, rz, sx, sy, sz) : null];

const _c = (col) => new THREE.Color(col);

// ─────────────────────────── figure builder ───────────────────────────

function buildPerson(rng, M, o = {}) {
  const scale = o.scale ?? rng.range(1.06, 1.24);
  const coat = o.coat ?? rng.pick(COATS);
  const pants = o.pants ?? rng.pick(PANTS);
  const skin = o.skin ?? rng.pick(SKINS);
  const hair = o.hair ?? rng.pick(HAIRS);
  const hat = o.hat ?? rng.pick(HATS);
  const hatCol = o.hatColor ?? rng.pick(HAT_COLS);
  const dress = o.dress ?? false;
  const g = new THREE.Group();
  g.name = 'person';
  g.scale.setScalar(scale);

  // ── legs (pivot at hips) ──
  const legCol = dress ? skin : pants;
  const shoeCol = o.shoeColor ?? rng.pick(['#2a2320', '#efe8dc', '#6b4a2f', '#3a2a40']);
  const makeLeg = () => {
    const m = coloredMesh([
      P(new THREE.CapsuleGeometry(0.027, 0.1, 3, 6), legCol, 0, -0.07, 0),
      P(new THREE.BoxGeometry(0.052, 0.032, 0.088), shoeCol, 0, -0.142, 0.018),
    ], M.fabric, 'leg');
    return m;
  };
  const legL = new THREE.Group(), legR = new THREE.Group();
  legL.position.set(-0.034, 0.155, 0); legR.position.set(0.034, 0.155, 0);
  legL.add(makeLeg()); legR.add(makeLeg());
  const legSkirt = dress
    ? coloredMesh([
        P(new THREE.CylinderGeometry(0.062, 0.1, 0.15, 10), coat, 0, 0.155, 0),
        P(new THREE.CylinderGeometry(0.102, 0.108, 0.018, 10), _c(coat).multiplyScalar(0.8), 0, 0.085, 0),
      ], M.fabric, 'skirt')
    : coloredMesh([
        P(new THREE.CylinderGeometry(0.064, 0.075, 0.07, 8), coat, 0, 0.15, 0),
      ], M.fabric, 'coatTail');
  g.add(legL, legR, legSkirt);

  // ── torso ──
  const parts = [
    P(new THREE.CapsuleGeometry(0.056, 0.1, 4, 8), coat, 0, 0.235, 0, 0, 0, 0, 1.08, 1, 0.82),
    P(new THREE.CylinderGeometry(0.06, 0.062, 0.022, 8), _c(coat).multiplyScalar(0.72), 0, 0.2, 0, 0, 0, 0, 1.08, 1, 0.86),
  ];
  if (!o.noBeads && !dress && rng.chance(0.55)) {
    const bc = rng.pick(['#7b3fa0', '#3fae7a', '#f2c14e']);
    parts.push(P(new THREE.TorusGeometry(0.047, 0.013, 5, 12), bc, 0, 0.305, 0.006, Math.PI / 2.1, 0, 0, 1.08, 1, 1));
  }
  if (dress) parts.push(P(new THREE.TorusGeometry(0.048, 0.011, 5, 12), '#f4ecd8', 0, 0.31, 0.008, Math.PI / 2.1, 0, 0, 1.08, 1, 1));
  // buttons / scarf accent
  const torso = coloredMesh(parts, M.fabric, 'torso');
  g.add(torso);

  // ── arms (pivot at shoulders) ──
  const sleeve = o.sleeve ?? coat;
  const makeArm = () => coloredMesh([
    P(new THREE.CapsuleGeometry(0.021, 0.085, 3, 6), sleeve, 0, -0.058, 0),
    P(new THREE.SphereGeometry(0.024, 7, 5), skin, 0, -0.123, 0),
  ], M.fabric, 'arm');
  const armL = new THREE.Group(), armR = new THREE.Group();
  armL.position.set(-0.072, 0.3, 0); armR.position.set(0.072, 0.3, 0);
  armL.add(makeArm()); armR.add(makeArm());
  g.add(armL, armR);

  // ── head ──
  const head = new THREE.Group();
  head.position.set(0, 0.335, 0);
  const hp = [
    P(new THREE.CylinderGeometry(0.022, 0.026, 0.045, 7), _c(skin).multiplyScalar(0.92), 0, -0.01, 0),
    P(new THREE.SphereGeometry(0.056, 10, 8), skin, 0, 0.048, 0, 0, 0, 0, 0.95, 1.04, 0.96),
    P(new THREE.SphereGeometry(0.014, 5, 4), _c(skin).multiplyScalar(0.88), 0, 0.045, 0.052),
  ];
  // hair cap (skip for bandana)
  if (hat !== 'bandana') {
    hp.push(P(new THREE.SphereGeometry(0.059, 9, 7), hair, 0, 0.062, -0.01, 0, 0, 0, 1.0, 0.82, 1.02));
    if (rng.chance(0.35) && !o.noLongHair) hp.push(P(new THREE.CapsuleGeometry(0.03, 0.06, 2, 6), hair, 0, 0.02, -0.045));
  }
  // sunglasses on some
  if (rng.chance(0.22)) hp.push(P(new THREE.BoxGeometry(0.075, 0.018, 0.02), '#1a1a22', 0, 0.055, 0.045));
  // hats
  if (hat === 'brim') {
    hp.push(P(new THREE.CylinderGeometry(0.085, 0.088, 0.012, 12), hatCol, 0, 0.092, 0));
    hp.push(P(new THREE.CylinderGeometry(0.046, 0.052, 0.055, 10), hatCol, 0, 0.12, 0));
    hp.push(P(new THREE.CylinderGeometry(0.053, 0.053, 0.014, 10), _c(hatCol).multiplyScalar(0.6), 0, 0.1, 0));
  } else if (hat === 'cap') {
    hp.push(P(new THREE.SphereGeometry(0.059, 9, 6, 0, TAU, 0, Math.PI / 2), hatCol, 0, 0.07, 0));
    hp.push(P(new THREE.BoxGeometry(0.08, 0.012, 0.06), hatCol, 0, 0.075, 0.065));
  } else if (hat === 'beret') {
    hp.push(P(new THREE.SphereGeometry(0.062, 9, 6), hatCol, 0, 0.098, -0.004, 0.15, 0, 0.15, 1.12, 0.42, 1.12));
    hp.push(P(new THREE.SphereGeometry(0.012, 5, 4), hatCol, 0, 0.128, 0));
  } else if (hat === 'sunhat') {
    hp.push(P(new THREE.CylinderGeometry(0.115, 0.12, 0.01, 14), hatCol, 0, 0.088, 0));
    hp.push(P(new THREE.CylinderGeometry(0.05, 0.06, 0.05, 10), hatCol, 0, 0.112, 0));
    hp.push(P(new THREE.CylinderGeometry(0.0605, 0.0605, 0.016, 10), '#c0392b', 0, 0.098, 0));
  } else if (hat === 'tophat') {
    hp.push(P(new THREE.CylinderGeometry(0.085, 0.085, 0.012, 12), hatCol, 0, 0.09, 0));
    hp.push(P(new THREE.CylinderGeometry(0.046, 0.052, 0.11, 10), hatCol, 0, 0.15, 0));
    hp.push(P(new THREE.CylinderGeometry(0.053, 0.053, 0.02, 10), '#c9a25c', 0, 0.1, 0));
  } else if (hat === 'bandana') {
    hp.push(P(new THREE.SphereGeometry(0.0605, 9, 6), hatCol, 0, 0.06, -0.012, 0, 0, 0, 1.0, 0.86, 1.02));
    hp.push(P(new THREE.ConeGeometry(0.03, 0.07, 5), hatCol, 0, 0.02, -0.07, -0.6, 0, 0));
  }
  const headMesh = coloredMesh(hp, M.skin, 'head');
  head.add(headMesh);
  g.add(head);

  return { g, scale, legL, legR, armL, armR, torso, head, coat, pants, skin, hair, hat, partCount: 7 };
}

/** Sit a person on a seat facing `ry`. */
function poseSit(Pp, x, z, ry, seatY, { legRot = -1.25, armL = -0.7, armR = -0.7, yaw = 0, lean = 0 } = {}) {
  const s = Pp.scale;
  Pp.g.position.set(x, seatY - 0.155 * s + 0.022, z);
  Pp.g.rotation.set(lean, ry, 0);
  Pp.legL.rotation.set(legRot, 0, 0.06);
  Pp.legR.rotation.set(legRot - 0.06, 0, -0.06);
  Pp.armL.rotation.set(armL, 0, 0.16);
  Pp.armR.rotation.set(armR, 0, -0.16);
  Pp.head.rotation.set(0, yaw, 0);
}

function poseStand(Pp, x, z, ry, y, { armL = 0, armR = 0, armLz = 0.08, armRz = -0.08 } = {}) {
  Pp.g.position.set(x, y, z);
  Pp.g.rotation.set(0, ry, 0);
  Pp.armL.rotation.set(armL, 0, armLz);
  Pp.armR.rotation.set(armR, 0, armRz);
}

/** Prop mesh builder (paint material, vertex colours). */
function prop(M, parts, name = 'prop') { return coloredMesh(parts, M.paint, name); }

const BRASS = '#e6b95f', BRASS_L = '#f7dd9a', BRASS_D = '#a87a2e', SILVER = '#d7dde2';

// ─────────────────────────── instrument meshes ───────────────────────────

function trumpetProp(M) {
  return prop(M, [
    P(new THREE.CylinderGeometry(0.011, 0.014, 0.2, 8), BRASS, 0, 0, 0.02, Math.PI / 2),
    P(new THREE.ConeGeometry(0.05, 0.11, 10, 1, true), BRASS_L, 0, 0.012, 0.19, Math.PI / 2 + 0.12),
    P(new THREE.TorusGeometry(0.03, 0.008, 5, 10), BRASS_D, 0, 0.035, 0.02, 0, 0, 0),
    P(new THREE.CylinderGeometry(0.008, 0.008, 0.08, 6), BRASS_D, 0, -0.035, 0.02, Math.PI / 2),
    P(new THREE.ConeGeometry(0.04, 0.06, 8, 1, true), BRASS_L, 0, -0.02, 0.0, Math.PI / 2 + 0.1),
  ], 'trumpet');
}

function tromboneProp(M) {
  return prop(M, [
    P(new THREE.CylinderGeometry(0.012, 0.014, 0.26, 7), BRASS, 0, 0, 0.05, Math.PI / 2),
    P(new THREE.ConeGeometry(0.052, 0.12, 10, 1, true), BRASS_L, 0, 0.015, 0.24, Math.PI / 2 + 0.15),
    P(new THREE.TorusGeometry(0.048, 0.011, 5, 10), BRASS_D, 0, 0.0, 0.0, 0, 0, 0),
    P(new THREE.CylinderGeometry(0.007, 0.007, 0.3, 5), SILVER, 0, -0.055, 0.16, Math.PI / 2 + 0.08),
    P(new THREE.CylinderGeometry(0.007, 0.007, 0.3, 5), SILVER, 0, -0.075, 0.16, Math.PI / 2 + 0.08),
  ], 'trombone');
}

function sousaphoneProp(M) {
  return prop(M, [
    P(new THREE.TorusGeometry(0.105, 0.033, 7, 16), BRASS, 0, 0.275, 0.0, Math.PI / 2, 0, 0.1, 1, 1, 0.92),
    P(new THREE.CylinderGeometry(0.026, 0.026, 0.24, 7), BRASS, 0.115, 0.36, 0.02, 0, 0, -0.35),
    P(new THREE.ConeGeometry(0.095, 0.16, 12, 1, true), BRASS_L, 0.17, 0.5, 0.02, 0, 0, -0.42),
    P(new THREE.ConeGeometry(0.036, 0.08, 8, 1, true), BRASS_L, 0.05, 0.19, 0.1, Math.PI / 2 + 0.2),
    P(new THREE.CylinderGeometry(0.01, 0.012, 0.16, 6), BRASS_D, 0, 0.29, 0.09, Math.PI / 2 - 0.5),
  ], 'sousaphone');
}

function saxProp(M) {
  return prop(M, [
    P(new THREE.CylinderGeometry(0.014, 0.02, 0.2, 7), BRASS, 0.02, 0.02, 0.0, 0.75, 0, 0.2),
    P(new THREE.TorusGeometry(0.05, 0.02, 6, 10, Math.PI * 1.1), BRASS_D, 0.055, -0.085, 0.065, Math.PI / 2, 0, Math.PI * 0.55, 1, 1, 1.4),
    P(new THREE.ConeGeometry(0.062, 0.13, 10, 1, true), BRASS_L, 0.02, -0.075, 0.17, Math.PI / 2 - 0.45),
    P(new THREE.CylinderGeometry(0.01, 0.013, 0.1, 6), '#2b2b30', 0.02, 0.14, -0.02, 0.6, 0, 0.2),
  ], 'sax');
}

function snareProp(M) {
  return prop(M, [
    P(new THREE.CylinderGeometry(0.082, 0.082, 0.095, 14), '#b23a48', 0, 0, 0),
    P(new THREE.CylinderGeometry(0.085, 0.085, 0.012, 14), '#f5eedf', 0, 0.048, 0),
    P(new THREE.CylinderGeometry(0.085, 0.085, 0.012, 14), '#f5eedf', 0, -0.048, 0),
    P(new THREE.TorusGeometry(0.086, 0.008, 5, 16), BRASS, 0, 0.05, 0, Math.PI / 2),
    P(new THREE.TorusGeometry(0.086, 0.008, 5, 16), BRASS, 0, -0.05, 0, Math.PI / 2),
    P(new THREE.CylinderGeometry(0.007, 0.007, 0.19, 5), '#e8dcc0', -0.06, 0.095, 0.03, 0, 0, 0.55),
    P(new THREE.CylinderGeometry(0.007, 0.007, 0.19, 5), '#e8dcc0', 0.06, 0.095, 0.03, 0, 0, -0.55),
  ], 'snare');
}

function parasolProp(M, color = '#f2c14e', r = 0.17, poleL = 0.42) {
  return prop(M, [
    P(new THREE.CylinderGeometry(0.009, 0.009, poleL, 6), '#e8dcc0', 0, poleL / 2, 0),
    P(new THREE.ConeGeometry(r, 0.075, 12), color, 0, poleL, 0),
    P(new THREE.SphereGeometry(0.02, 6, 5), '#f7e2a0', 0, poleL + 0.05, 0),
    P(new THREE.TorusGeometry(r * 0.96, 0.008, 4, 14), _c(color).multiplyScalar(0.72), 0, poleL - 0.035, 0, Math.PI / 2),
  ], 'parasol');
}

// ─────────────────────────── paths ───────────────────────────

function polyPath(pts, y, closed = true) {
  return new LoopPath(pts.map(([x, z]) => new THREE.Vector3(x, y, z)), closed);
}

// ═══════════════════════════════════════════════════════════════════════════
//  BUILD ALL INHABITANTS
// ═══════════════════════════════════════════════════════════════════════════

export function buildPeople(world) {
  const M = world.dynMats;
  const rng = new Rng(20260);
  const group = new THREE.Group();
  group.name = 'people';
  world.scene.add(group);

  const walkers = [];
  const sitters = [];
  const idlers = [];
  const artists = [];
  const band = { members: [], s: 0, speed: 0.165, path: null, proxy: null, excite: 0 };

  // ─────────────────────────── walkers ───────────────────────────
  const zLaneA = (x) => clamp(zEdge(x) - 0.55, 5.35, 6.45);
  const zLaneB = (x) => clamp(zEdge(x) - 0.82, 5.08, 6.2);
  const promPts = [];
  for (let i = 0; i <= 12; i++) { const x = -11.6 + (23.4 * i) / 12; promPts.push([x, zLaneA(x)]); }
  for (let i = 12; i >= 0; i--) { const x = -11.6 + (23.4 * i) / 12; promPts.push([x, Math.min(zLaneB(x), zLaneA(x) - 0.16)]); }
  const promPath = polyPath(promPts, 0.034);
  const decPath = polyPath([[-12.7, 3.36], [12.7, 3.36], [12.7, 3.53], [-12.7, 3.53]], 0.02);
  const bourbonPts = [[-9.7, -5.79], [9.7, -5.79], [9.7, -6.18], [9.7, -7.27], [-9.7, -7.27], [-9.7, -6.18]];
  const bourbonPath = polyPath(bourbonPts, 0.02);
  const squarePath = polyPath([[-2.15, 2.92], [2.15, 2.92], [2.15, 2.74], [-2.15, 2.74]], 0.094);
  const centralParkPath = polyPath([[-13.15, 0.55], [-13.15, -6.1], [-13.3, -6.1], [-13.3, 0.55]], 0.092, true); // side lane by the left outer houses

  const addWalker = (path, { s = rng.range(0, path.length), speed = rng.range(0.34, 0.5), style = {}, stride = 15.5 } = {}) => {
    const Pp = buildPerson(rng, M, style);
    group.add(Pp.g);
    const w = { Pp, path, s, speed, stride, ph: rng.range(0, TAU), y: 0, dir: new THREE.Vector3(), pos: new THREE.Vector3(), style };
    walkers.push(w);
    return w;
  };

  // promenade strollers
  const promStyles = [
    { dress: true, hat: 'sunhat', coat: '#e8a0a8', hatColor: '#f4e3bd', scale: 1.12, noBeads: true },
    { hat: 'brim', coat: '#2c5d8f', pants: '#e5dcc6', scale: 1.2, noBeads: true },
    { dress: true, hat: 'sunhat', coat: '#3f8f7a', hatColor: '#f7eedb', scale: 1.02, noBeads: true },
    { hat: 'cap', coat: '#c0392b', pants: '#34495e', scale: 1.22, noBeads: true },
    { dress: true, hat: 'beret', coat: '#e9a23b', hatColor: '#7b3fa0', scale: 1.16, noBeads: true },
  ];
  for (let i = 0; i < promStyles.length; i++) {
    addWalker(promPath, { s: (i / promStyles.length) * promPath.length + rng.range(-0.6, 0.6), speed: rng.range(0.3, 0.44), style: promStyles[i] });
  }
  // a parent + child holding hands on the Decatur sidewalk
  for (let i = 0; i < 5; i++) {
    addWalker(decPath, { s: (i / 5) * decPath.length + rng.range(-0.8, 0.8), speed: rng.range(0.38, 0.54), style: i === 0 ? { scale: 0.82, hat: 'cap', coat: '#f2c14e', pants: '#34495e', } : {} });
  }
  // Bourbon Street crowds (a little livelier)
  for (let i = 0; i < 7; i++) {
    const styles = [
      { dress: true, hat: 'none', hatColor: '#7b3fa0', scale: 1.15, coat: '#9b2d7a' },
      { hat: 'brim', coat: '#3fae7a', pants: '#2c3e50', hatColor: '#241a2e' },
      { hat: 'none', dress: true, coat: '#f2c14e' },
      { hat: 'cap', coat: '#7b3fa0', pants: '#1f3a5f' },
      { hat: 'beret', coat: '#e76f51', pants: '#2c3e50', hatColor: '#2c3e50' },
      { hat: 'sunhat', dress: true, coat: '#58b6c9', hatColor: '#f8efd9' },
      { hat: 'none', coat: '#e9c46a', pants: '#3d3d55' },
    ];
    addWalker(bourbonPath, { s: (i / 7) * bourbonPath.length + rng.range(-0.5, 0.5), speed: rng.range(0.36, 0.52), style: styles[i] });
  }
  // Jackson Square strollers
  addWalker(squarePath, { s: 0.4, speed: 0.3, style: { dress: true, hat: 'sunhat', coat: '#f4a6b8', hatColor: '#fff3dc', noBeads: true } });
  addWalker(squarePath, { s: squarePath.length * 0.56, speed: 0.33, style: { hat: 'brim', coat: '#3d6e8f', pants: '#e9dfc9', hatColor: '#e8d6b0', noBeads: true } });
  // one stroller exploring the garden lane behind the left townhouses
  addWalker(centralParkPath, { s: 2, speed: 0.3, style: { hat: 'beret', coat: '#6b8f5a', pants: '#4e4238', hatColor: '#2f2a2a' } });

  // shopping bags / parasols for some walkers
  walkers.forEach((w, i) => {
    if (i % 4 === 1) {
      // shopping bag in left hand
      const bag = prop(M, [
        P(new THREE.BoxGeometry(0.06, 0.075, 0.03), rng.pick(['#c0392b', '#2f8f6b', '#d68910', '#7b3fa0', '#f4ecd8']), 0, -0.17, 0.01),
        P(new THREE.TorusGeometry(0.022, 0.005, 4, 8, Math.PI), '#e8dcc0', 0, -0.128, 0.01),
      ], 'bag');
      w.Pp.armL.add(bag);
    }
    if (i === 0 || i === 4 || i === 11) {
      // open parasol attached to the person, held by the right arm
      const ps = parasolProp(M, rng.pick(['#f2c14e', '#e87a90', '#7b3fa0', '#3fae7a', '#f4ecd8']), 0.2, 0.45);
      ps.position.set(0.1, 0.26, 0.02);
      w.Pp.g.add(ps);
      w.parasol = ps;
      w.Pp.armR.rotation.set(-1.9, 0, -0.28);
      w.heldParasol = true;
    }
  });

  // ─────────────────────────── seated folks ───────────────────────────
  const sqBenches = [
    { x: -1.25, z: 2.25, ry: Math.PI }, { x: 1.25, z: 2.25, ry: Math.PI },
    { x: -1.25, z: 1.35, ry: 0 }, { x: 1.25, z: 1.35, ry: 0 },
    { x: -2.28, z: 2.45, ry: Math.PI / 2 }, { x: 2.28, z: 1.15, ry: -Math.PI / 2 },
  ];
  const addSitter = (x, z, ry, seatY, style = {}, opts = {}) => {
    const Pp = buildPerson(rng, M, style);
    poseSit(Pp, x, z, ry, seatY, opts);
    group.add(Pp.g);
    const st = { Pp, ph: rng.range(0, TAU), kind: opts.kind || 'idle', opts };
    sitters.push(st);
    return st;
  };
  // square benches: two pairs + two singles
  addSitter(-1.36, 2.24, Math.PI, 0.295, { hat: 'sunhat', dress: true, coat: '#f4b6c2', hatColor: '#fdf3df', scale: 1.1, noBeads: true }, { legRot: -0.95, kind: 'chat', chat: 0 });
  addSitter(-1.14, 2.24, Math.PI, 0.295, { hat: 'brim', coat: '#3d6e8f', pants: '#e9dfc9', hatColor: '#e8d6b0', scale: 1.18, noBeads: true }, { legRot: -0.95, kind: 'chat', chat: 1 });
  addSitter(1.36, 1.34, 0, 0.295, { dress: true, coat: '#8f6bb0', hat: 'beret', hatColor: '#2f2a32', scale: 1.12, noBeads: true }, { legRot: -0.95, kind: 'read' });
  addSitter(-2.28, 2.45, Math.PI / 2, 0.295, { hat: 'cap', coat: '#5b8a5a', pants: '#4e4238', scale: 1.15 }, { legRot: -0.95, kind: 'idle' });
  addSitter(2.28, 1.15, -Math.PI / 2, 0.295, { dress: true, coat: '#e9a23b', hat: 'sunhat', hatColor: '#fff3dc', scale: 1.08, noBeads: true }, { legRot: -0.95, kind: 'idle' });

  // promenade benches facing the river
  const promBenches = world.promenade.benches;
  const promSitStyles = [
    { hat: 'brim', coat: '#d8a54a', pants: '#34495e', scale: 1.2, hatColor: '#3a2c1e' },
    { dress: true, coat: '#e87a90', hat: 'sunhat', hatColor: '#fdf3df', scale: 1.1, noBeads: true },
    { hat: 'cap', coat: '#2f6f9f', pants: '#d9d2c4', scale: 1.14 },
    { dress: true, coat: '#3fae9a', hat: 'none', scale: 1.1, noBeads: true },
    { hat: 'none', coat: '#c0392b', pants: '#2c3e50', scale: 1.22 },
    { hat: 'brim', coat: '#f0e6d2', pants: '#5d4037', hatColor: '#7b3fa0', scale: 1.16, skin: '#a36f48' },
    { dress: true, coat: '#f2c14e', hat: 'beret', hatColor: '#2f8f6b', scale: 1.08, noBeads: true },
  ];
  promBenches.forEach((b, i) => {
    if (i === 4) return; // leave one bench empty
    const st = addSitter(b.x + rng.range(-0.08, 0.08), b.z - 0.01, b.ry + rng.range(-0.12, 0.12), 0.03 + 0.205, promSitStyles[i], { legRot: -0.92, kind: i % 3 === 0 ? 'chat' : i === 2 ? 'read' : 'idle', chat: i % 2 });
    st.promIdx = i;
    if (i === 3) {
      // feeding the birds: right arm gestures toward the river
      st.kind = 'feed';
    }
  });
  // a child & parent sharing a bench (bench 0)
  if (promBenches[0]) {
    addSitter(promBenches[0].x + 0.15, promBenches[0].z - 0.01, promBenches[0].ry, 0.235, { scale: 0.82, hat: 'cap', coat: '#e76f51', pants: '#3b4a5e', noBeads: true }, { legRot: -0.9, kind: 'idle' });
  }

  // ─────────────────────────── Café du Monde diners ───────────────────────────
  if (world.cafe) {
    const cafe = world.cafe;
    const cStyles = [
      { hat: 'brim', coat: '#f2c14e', pants: '#2c3e50', hatColor: '#2b2b2b', scale: 1.16, noBeads: true },
      { dress: true, coat: '#e87a90', hat: 'sunhat', hatColor: '#fdf3df', scale: 1.06, noBeads: true },
      { hat: 'beret', coat: '#3d6e8f', pants: '#e9dfc9', hatColor: '#c0392b', scale: 1.14, noBeads: true },
      { dress: true, coat: '#7b3fa0', hat: 'none', scale: 1.1, noBeads: true },
      { hat: 'none', coat: '#3fae7a', pants: '#34495e', scale: 1.18, noBeads: true },
      { hat: 'sunhat', dress: true, coat: '#f4ecd8', hatColor: '#f2c14e', scale: 1.02, noBeads: true },
      { hat: 'cap', coat: '#c0392b', pants: '#1f3a5f', scale: 1.2, noBeads: true },
      { hat: 'none', coat: '#e9a23b', pants: '#4e342e', scale: 1.14, noBeads: true, skin: '#80543a' },
      { dress: true, coat: '#58b6c9', hat: 'beret', hatColor: '#2f2a32', scale: 1.05, noBeads: true },
      { hat: 'brim', coat: '#8e44ad', pants: '#d9d2c4', hatColor: '#e8d6b0', scale: 1.18, noBeads: true },
    ];
    const seatY = (cafe.y ?? 0.034) + 0.178;
    cafe.seats.forEach((s, i) => {
      if (cafe.seats.length - i > 9) return; // keep a couple of empty chairs
      const st = addSitter(s.x, s.z, s.ry, seatY, cStyles[i % cStyles.length], { legRot: -1.28, kind: i % 3 === 0 ? 'eat' : 'chatTable', chat: s.table });
      st.cafe = true;
      // a café au lait cup & beignet on the table for colour
    });
    // waiter
    const wp = new LoopPath([new THREE.Vector3(5.7, 0, 5.55), new THREE.Vector3(4.95, 0, 5.75), new THREE.Vector3(4.95, 0, 6.5), new THREE.Vector3(5.9, 0, 6.75), new THREE.Vector3(6.95, 0, 6.55), new THREE.Vector3(7.05, 0, 5.8), new THREE.Vector3(6.4, 0, 5.5)], true);
    const waiterP = buildPerson(rng, M, { coat: '#f6f1e4', pants: '#23262b', hat: 'none', noBeads: true, scale: 1.14, hair: '#221a16' });
    // apron
    const apron = prop(M, [P(new THREE.BoxGeometry(0.095, 0.13, 0.02), '#1f6b4a', 0, 0.19, 0.05)]);
    apron.material = M.fabric;
    waiterP.g.add(apron);
    // tray held high in the right hand
    const tray = prop(M, [
      P(new THREE.CylinderGeometry(0.085, 0.085, 0.012, 12), '#2a2622', 0, 0.07, 0.05),
      P(new THREE.CylinderGeometry(0.03, 0.025, 0.045, 8), '#f6f1e4', -0.03, 0.098, 0.03),
      P(new THREE.SphereGeometry(0.026, 6, 5), '#e2b97e', 0.035, 0.1, 0.06, 0, 0, 0, 1, 0.7, 1),
      P(new THREE.SphereGeometry(0.02, 6, 5), '#f7f1e2', 0.0, 0.09, 0.08),
    ], 'tray');
    waiterP.armR.add(tray);
    waiterP.armR.rotation.set(-2.25, 0, -0.25);
    group.add(waiterP.g);
    const waiter = { Pp: waiterP, path: wp, s: 2.2, speed: 0.3, stride: 14, ph: 0, heldTray: true };
    walkers.push(waiter);
  }

  // ─────────────────────────── French Market ───────────────────────────
  if (world.market) {
    const mk = world.market;
    const vendorStyles = [
      { hat: 'sunhat', dress: true, coat: '#f2c14e', hatColor: '#fdf3df', scale: 1.1, noBeads: true, skin: '#a36f48' },
      { hat: 'cap', coat: '#2f6f4f', pants: '#e9dfc9', scale: 1.16, noBeads: true },
      { hat: 'bandana', hatColor: '#7b3fa0', dress: true, coat: '#e76f51', scale: 1.08, noBeads: true, skin: '#80543a' },
      { hat: 'brim', coat: '#c0392b', pants: '#2c3e50', hatColor: '#2b2b2b', scale: 1.2, noBeads: true },
    ];
    mk.stalls.forEach((s, i) => {
      const Pp = buildPerson(rng, M, vendorStyles[i % 4]);
      poseStand(Pp, s.x + (i % 2 ? 0.12 : -0.1), 5.3, 0, 0.2, {});
      group.add(Pp.g);
      idlers.push({ Pp, ph: rng.range(0, TAU), kind: 'vendor' });
    });
    // shoppers drifting along the stalls
    const shopPath = polyPath([[-9.55, 5.78], [-5.3, 5.78], [-5.3, 5.98], [-9.55, 5.98]], 0.036);
    addWalker(shopPath, { s: 1.2, speed: 0.26, style: { dress: true, coat: '#58b6c9', hat: 'sunhat', hatColor: '#fff3dc', scale: 1.06, noBeads: true } });
    addWalker(shopPath, { s: 5.4, speed: 0.3, style: { hat: 'brim', coat: '#e9c46a', pants: '#5d4037', hatColor: '#3a2c1e', scale: 1.18, noBeads: true } });
  }

  // ─────────────────────────── Jackson Square extras ───────────────────────────
  // fortune teller & her customer
  {
    const f = world.fortuneSpot;
    const Pp = buildPerson(rng, M, { coat: '#5b2c8f', pants: '#3a1f5e', dress: true, hat: 'bandana', hatColor: '#e8c16c', scale: 1.1, noBeads: true, skin: '#80543a', hair: '#15110f' });
    poseSit(Pp, f.x + 0.02, f.z - 0.27, 0, 0.28, { legRot: -1.2, armL: -1.05, armR: -1.15 });
    group.add(Pp.g);
    // shawl
    const shawl = prop(M, [
      P(new THREE.CylinderGeometry(0.05, 0.1, 0.11, 9), '#d4a017', 0, 0.285, -0.005),
      P(new THREE.TorusGeometry(0.1, 0.018, 5, 12), '#7b3fa0', 0, 0.23, -0.005, Math.PI / 2),
      P(new THREE.ConeGeometry(0.045, 0.09, 7), '#e8c16c', 0.0, 0.43, -0.03, -0.25, 0, 0.25),
    ], 'shawl');
    shawl.material = M.fabric;
    Pp.g.add(shawl);
    const ft = { Pp, ph: 1.3, kind: 'fortune' };
    sitters.push(ft);
    // glowing crystal orb above the table ball
    const orbGlow = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), new THREE.MeshBasicMaterial({ color: 0xd9b3ff, transparent: true, opacity: 0.75, toneMapped: false }));
    orbGlow.position.set(f.x + 0.03, 0.47, f.z);
    group.add(orbGlow);
    ft.orb = orbGlow;

    const cust = buildPerson(rng, M, { hat: 'beret', coat: '#3f7f9a', pants: '#3a3430', hatColor: '#c0392b', scale: 1.12, noBeads: true, dress: true });
    poseSit(cust, f.x - 0.4, f.z + 0.04, Math.PI / 2, 0.25, { legRot: -1.15, armL: -0.95, armR: -0.95 });
    group.add(cust.g);
    // little stool
    const stool = prop(M, [P(new THREE.CylinderGeometry(0.085, 0.085, 0.02, 10), '#6b4a2f', 0, 0.27, 0), P(new THREE.CylinderGeometry(0.02, 0.03, 0.25, 6), '#4e342e', 0, 0.135, 0)]);
    stool.position.set(f.x - 0.4, 0.094, f.z + 0.04);
    group.add(stool);
    world.peopleFortune = ft;
    addInteractiveProxy(world, { id: 'fortune', label: 'Madame Laveau, Fortune Teller', hint: 'Cross her palm with a doubloon', x: f.x + 0.02, y: 0.55, z: f.z + 0.02, radius: 0.42 });
  }

  // gazebo listeners
  if (world.gazebo) {
    const gz = world.gazebo;
    const gy = gz.y + 0.215;
    const listeners = [
      { x: gz.x - 0.35, z: gz.z + 0.25, ry: 0.9, style: { dress: true, coat: '#e87a90', hat: 'sunhat', hatColor: '#fdf3df', scale: 1.08, noBeads: true } },
      { x: gz.x + 0.32, z: gz.z + 0.2, ry: -0.8, style: { hat: 'brim', coat: '#2f6f9f', pants: '#e5dcc6', scale: 1.18, hatColor: '#e8d6b0', noBeads: true } },
      { x: gz.x + 0.05, z: gz.z - 0.34, ry: 0.05, style: { dress: true, coat: '#f2c14e', hat: 'beret', hatColor: '#7b3fa0', scale: 1.02, noBeads: true } },
    ];
    for (const l of listeners) {
      const Pp = buildPerson(rng, M, l.style);
      poseStand(Pp, l.x, l.z, l.ry, gy, { armL: 0.05, armR: 0.05 });
      group.add(Pp.g);
      idlers.push({ Pp, ph: rng.range(0, TAU), kind: 'sway' });
    }
    // a busker with a guitar at the gazebo steps
    const busker = buildPerson(rng, M, { hat: 'brim', coat: '#8e3b2f', pants: '#3a3a44', hatColor: '#2b2622', scale: 1.16, noBeads: true });
    poseStand(busker, gz.x - 1.12, gz.z - 0.55, Math.PI / 2 + 0.15, 0.092, { armL: -1.05, armR: -1.15 });
    busker.armL.rotation.z = 0.35; busker.armR.rotation.z = -0.3;
    group.add(busker.g);
    const guitar = prop(M, [
      P(new THREE.SphereGeometry(0.075, 8, 6), '#c98a3e', 0, 0, 0, 0, 0, 0.15, 0.95, 1.15, 0.28),
      P(new THREE.SphereGeometry(0.055, 8, 6), '#c98a3e', 0, 0.095, 0, 0, 0, 0.15, 0.95, 1.1, 0.28),
      P(new THREE.CylinderGeometry(0.018, 0.022, 0.2, 6), '#5b3a20', 0.03, 0.24, 0, 0, 0, 0.15),
      P(new THREE.CylinderGeometry(0.035, 0.035, 0.014, 8), '#2a1410', 0, 0.035, 0, Math.PI / 2, 0, 0.15),
      P(new THREE.BoxGeometry(0.03, 0.055, 0.014), '#3a2414', 0.05, 0.36, 0),
    ], 'guitar');
    guitar.position.set(gz.x - 1.11, 0.4, gz.z - 0.55);
    guitar.rotation.set(0, Math.PI / 2 + 0.15, 0.25);
    group.add(guitar);
    idlers.push({ Pp: busker, ph: 0.4, kind: 'busker', guitar });
  }

  // a mourner / visitor at the chapel garden
  if (world.chapel) {
    const c = world.chapel;
    const Pp = buildPerson(rng, M, { dress: true, coat: '#2f2e3e', hat: 'sunhat', hatColor: '#22212c', scale: 1.1, noBeads: true, hair: '#b9b3a8' });
    poseStand(Pp, 11.55, -8.0, Math.PI, 0.092, { armL: -0.75, armR: -0.75 });
    group.add(Pp.g);
    idlers.push({ Pp, ph: 0.9, kind: 'mourner' });
    const flowers = prop(M, [P(new THREE.ConeGeometry(0.035, 0.1, 6), '#f0d9a8', 0, 0.05, 0)]);
    flowers.material = M.fabric;
    flowers.position.set(11.55, 0.15, -8.02);
    group.add(flowers);
  }

  // ─────────────────────────── plein-air painters ───────────────────────────
  if (world.artistSpots) {
    const aStyles = [
      { hat: 'beret', coat: '#c0392b', pants: '#2c3e50', hatColor: '#1e1a24', scale: 1.14, noBeads: true },
      { hat: 'sunhat', dress: true, coat: '#3f8f9a', hatColor: '#f8ecd2', scale: 1.06, noBeads: true, skin: '#c98f66' },
      { hat: 'brim', coat: '#e9c46a', pants: '#4e342e', hatColor: '#5b3a2a', scale: 1.16, noBeads: true, skin: '#80543a' },
    ];
    world.artistSpots.forEach((s, i) => {
      const Pp = buildPerson(rng, M, aStyles[i % 3]);
      const yr = s.y ?? 0.086;
      // seat/stool in easel local frame: (0.24, 0.25, -0.26) rotated by s.ry
      const lx = 0.24, lz = -0.26;
      const wx = s.x + lx * Math.cos(s.ry) + lz * Math.sin(s.ry);
      const wz = s.z - lx * Math.sin(s.ry) + lz * Math.cos(s.ry);
      const faceRy = s.ry - 0.62; // toward the canvas
      poseSit(Pp, wx, wz, faceRy, yr + 0.262, { legRot: -1.25, armL: -0.95, armR: -1.2 });
      // palette in the left hand: flat board with dabs of paint
      const pal = prop(M, [
        P(new THREE.CylinderGeometry(0.07, 0.07, 0.012, 10), '#b98a56', 0, 0, 0, 0.25, 0, 0),
        P(new THREE.SphereGeometry(0.018, 5, 4), '#e74c3c', 0.03, 0.012, 0.02),
        P(new THREE.SphereGeometry(0.016, 5, 4), '#f1c40f', -0.03, 0.012, 0.03),
        P(new THREE.SphereGeometry(0.016, 5, 4), '#2e86de', 0.0, 0.012, -0.035),
        P(new THREE.SphereGeometry(0.016, 5, 4), '#27ae60', -0.04, 0.012, -0.02),
        P(new THREE.SphereGeometry(0.015, 5, 4), '#f5f0e6', 0.045, 0.012, -0.015),
      ]);
      pal.position.set(-0.1, 0.225, 0.11);
      pal.rotation.set(-0.5, 0.3, 0);
      Pp.g.add(pal);
      // brush in the right hand (child of the right arm at the hand)
      const brush = prop(M, [
        P(new THREE.CylinderGeometry(0.006, 0.008, 0.17, 5), '#8a5a34', 0, -0.05, 0.03, 0.35, 0, 0),
        P(new THREE.ConeGeometry(0.014, 0.04, 6), i === 1 ? '#f2c14e' : '#e74c3c', 0, -0.128, 0.062, 2.65, 0, 0.1),
      ]);
      Pp.armR.add(brush);
      Pp.armR.rotation.set(-1.15, 0, -0.25);
      group.add(Pp.g);
      artists.push({ Pp, ph: rng.range(0, TAU), sp: rng.range(1.5, 2.4) });
    });
    addInteractiveProxy(world, { id: 'artists', label: 'Plein-Air Painters', hint: 'They are painting the cathedral again', x: -1.1, y: 0.42, z: 2.12, radius: 0.5 });
  }

  // ─────────────────────────── second-line jazz band ───────────────────────────
  {
    const bandPts = roundedRectLoop(0, 1.8, 1.5, 0.74, 0.32, 5).map(([x, z]) => new THREE.Vector3(x, 0.094, z));
    band.path = new LoopPath(bandPts, true);
    const defs = [
      { kind: 'marshal', coat: '#6d2f9c', pants: '#f2ead6', hat: 'tophat', hatColor: '#241a33', dress: false, noBeads: true, scale: 1.26, off: 0.0, skin: '#a36f48' },
      { kind: 'trumpet', coat: '#e9b44c', pants: '#2f2f3a', hat: 'brim', hatColor: '#1f1b22', noBeads: true, scale: 1.2, off: 0.66, skin: '#80543a' },
      { kind: 'sax', coat: '#2f8f6b', pants: '#2a2a32', hat: 'cap', hatColor: '#1d1b22', noBeads: true, scale: 1.18, off: 1.3, skin: '#e3b08a' },
      { kind: 'trombone', coat: '#b23a48', pants: '#2a2a32', hat: 'brim', hatColor: '#e8d6b0', noBeads: true, scale: 1.24, off: 1.92, skin: '#c98f66' },
      { kind: 'tuba', coat: '#3d5a99', pants: '#2a2a32', hat: 'none', noBeads: true, scale: 1.3, off: 2.58, skin: '#80543a' },
      { kind: 'snare', coat: '#f2ead6', pants: '#2a2a32', hat: 'cap', hatColor: '#7b3fa0', noBeads: true, scale: 1.14, off: 3.24, skin: '#c98f66' },
      { kind: 'dancer', coat: '#e85d9a', pants: '#e85d9a', dress: true, hat: 'sunhat', hatColor: '#f2c14e', noBeads: true, scale: 1.08, off: 4.15, skin: '#e3b08a' },
      { kind: 'dancer', coat: '#3fae9a', pants: '#1e3b3a', dress: false, hat: 'tophat', hatColor: '#2e8b57', noBeads: true, scale: 1.12, off: 5.0, skin: '#80543a' },
    ];
    for (const d of defs) {
      const Pp = buildPerson(rng, M, d);
      Pp.g.scale.setScalar(d.scale);
      group.add(Pp.g);
      const mem = { ...d, Pp, ph: rng.range(0, TAU) };
      if (d.kind === 'trumpet') {
        const tr = trumpetProp(M);
        tr.position.set(0.035, 0.35, 0.075); tr.rotation.set(0.2, 0.06, 0);
        Pp.g.add(tr); mem.prop = tr;
      } else if (d.kind === 'trombone') {
        const tb = tromboneProp(M);
        tb.position.set(0.06, 0.33, 0.06); tb.rotation.set(-0.1, 0.15, 0);
        Pp.g.add(tb); mem.prop = tb;
      } else if (d.kind === 'sax') {
        const sx = saxProp(M);
        sx.position.set(-0.01, 0.27, 0.075); sx.rotation.set(-0.15, 0.05, 0);
        Pp.g.add(sx); mem.prop = sx;
      } else if (d.kind === 'tuba') {
        const tb = sousaphoneProp(M);
        tb.position.set(0, 0.0, 0.0);
        Pp.g.add(tb); mem.prop = tb;
      } else if (d.kind === 'snare') {
        const sn = snareProp(M);
        sn.position.set(0, 0.2, 0.115); sn.rotation.set(0.25, 0, 0);
        Pp.g.add(sn);
        // strap
        const strap = prop(M, [P(new THREE.BoxGeometry(0.03, 0.34, 0.02), '#f4ecd8', 0, 0.27, 0.05), P(new THREE.BoxGeometry(0.03, 0.2, 0.02), '#f4ecd8', -0.02, 0.31, -0.045, -0.35, 0, 0)]);
        strap.material = M.fabric;
        Pp.g.add(strap);
        // sticks in hands (children of arms)
        for (const arm of [Pp.armL, Pp.armR]) {
          const stick = prop(M, [P(new THREE.CylinderGeometry(0.007, 0.007, 0.18, 5), '#efe2c4', 0, -0.13, 0.045, 0.9, 0, 0), P(new THREE.SphereGeometry(0.016, 5, 4), '#efe2c4', 0, -0.13, 0.118)]);
          arm.add(stick);
        }
        mem.prop = sn;
      } else if (d.kind === 'marshal') {
        // tall twirling parasol
        const ps = parasolProp(M, '#f2c14e', 0.24, 0.62);
        ps.position.set(0.13, 0.24, 0.0);
        Pp.g.add(ps); mem.prop = ps; mem.parasol = ps;
        // sash
        const sash = prop(M, [P(new THREE.BoxGeometry(0.03, 0.36, 0.012), '#f2c14e', 0, 0.24, 0.056, 0, 0, 0.55)]);
        sash.material = M.fabric;
        Pp.g.add(sash);
      } else if (d.kind === 'dancer') {
        // white handkerchief waving hand (small white blob at hand)
        const hk = prop(M, [P(new THREE.BoxGeometry(0.06, 0.05, 0.012), '#f8f4ea', 0, -0.15, 0.01, 0, 0, 0.3)]);
        hk.material = M.fabric;
        Pp.armR.add(hk);
        if (d.dress) {
          const frill = prop(M, [P(new THREE.TorusGeometry(0.09, 0.022, 5, 12), '#f2c14e', 0, 0.085, 0, Math.PI / 2)]);
          frill.material = M.fabric;
          Pp.g.add(frill);
        }
        // beads flying
        for (let k = 0; k < 2; k++) {
          const bd = prop(M, [P(new THREE.TorusGeometry(0.05, 0.012, 5, 12), k ? '#f2c14e' : '#7b3fa0', 0, 0.3 - k * 0.03, 0.01 + k * 0.012, Math.PI / 2.1)]);
          bd.material = M.fabric;
          Pp.g.add(bd);
        }
      }
      band.members.push(mem);
    }
    // floating music notes proxy follows the band
    band.proxy = addInteractiveProxy(world, { id: 'band', label: 'Second-Line Jazz Band', hint: 'Follow them — and wave a handkerchief!', x: 0, y: 0.55, z: 1.8, radius: 0.9 });
  }

  // ─────────────────────────── animation ───────────────────────────
  const tmpP = new THREE.Vector3(), tmpD = new THREE.Vector3();

  function update(dt, time) {
    // walkers
    for (const w of walkers) {
      w.s += w.speed * dt;
      w.path.sample(w.s, tmpP, tmpD);
      w.Pp.g.position.set(tmpP.x, tmpP.y + Math.abs(Math.sin(w.s * w.stride * 0.5)) * 0.012, tmpP.z);
      const target = Math.atan2(tmpD.x, tmpD.z);
      w.Pp.g.rotation.y = target;
      const sw = Math.sin(w.s * w.stride);
      w.Pp.legL.rotation.x = sw * 0.62;
      w.Pp.legR.rotation.x = -sw * 0.62;
      if (w.heldTray) {
        w.Pp.armL.rotation.x = -sw * 0.4;
        w.Pp.armL.rotation.z = 0.08;
      } else if (!w.heldParasol) {
        w.Pp.armL.rotation.x = -sw * 0.5;
        w.Pp.armR.rotation.x = sw * 0.5;
        w.Pp.armL.rotation.z = 0.08; w.Pp.armR.rotation.z = -0.08;
      } else {
        w.Pp.armL.rotation.x = -sw * 0.45;
      }
      w.Pp.head.rotation.y = Math.sin(time * 0.8 + w.s * 0.3) * 0.25;
      w.Pp.g.rotation.z = Math.sin(w.s * w.stride * 0.5) * 0.028;
      if (w.parasol) w.parasol.rotation.z = Math.sin(time * 1.3 + w.s) * 0.05;
    }

    // sitters idle
    for (const st of sitters) {
      const Pp = st.Pp;
      const ph = st.ph;
      if (st.kind === 'eat') {
        Pp.armR.rotation.x = -0.95 + Math.sin(time * 2.0 + ph) * 0.32;
        Pp.armR.rotation.z = -0.2 + Math.sin(time * 2.0 + ph) * 0.14;
        Pp.head.rotation.x = Math.sin(time * 1.4 + ph) * 0.05 - 0.05;
        Pp.g.rotation.x = Math.sin(time * 1.2 + ph) * 0.012;
      } else if (st.kind === 'chat') {
        Pp.head.rotation.y = Math.sin(time * 1.1 + ph) * 0.42 + (st.chat === 1 ? 0.5 : 0);
        Pp.armR.rotation.x = -0.7 + Math.sin(time * 1.7 + ph) * 0.16;
        Pp.g.rotation.x = Math.sin(time * 1.2 + ph) * 0.014;
      } else if (st.kind === 'chatTable') {
        Pp.head.rotation.y = Math.sin(time * 0.9 + ph) * 0.35;
        Pp.armR.rotation.x = -0.78 + Math.sin(time * 1.9 + ph * 2) * 0.12;
        Pp.g.rotation.x = Math.sin(time * 1.1 + ph) * 0.012;
      } else if (st.kind === 'read') {
        Pp.head.rotation.x = 0.3 + Math.sin(time * 0.7 + ph) * 0.05;
        Pp.armL.rotation.x = -1.15; Pp.armR.rotation.x = -1.15;
        Pp.armL.rotation.z = 0.12; Pp.armR.rotation.z = -0.12;
        // newspaper prop
        if (!st.paper) {
          const pp = prop(M, [P(new THREE.BoxGeometry(0.19, 0.15, 0.008), '#f1e8d6', 0, 0.03, 0, -0.4, 0, 0), P(new THREE.BoxGeometry(0.19, 0.15, 0.008), '#e6dcc6', 0.0, 0.26, 0.02, -0.2, 0, 0), P(new THREE.BoxGeometry(0.12, 0.02, 0.01), '#3a3632', 0, 0.06, 0.03, -0.4, 0, 0)]);
          pp.position.set(0, 0.19, 0.095); pp.material = M.fabric; Pp.g.add(pp); st.paper = pp;
        }
      } else if (st.kind === 'feed') {
        Pp.armR.rotation.x = -1.0 + Math.sin(time * 2.2 + ph) * 0.25;
        Pp.armR.rotation.z = -0.35 + Math.sin(time * 1.1 + ph) * 0.18;
        Pp.head.rotation.y = Math.sin(time * 0.8 + ph) * 0.3;
      } else if (st.kind === 'fortune') {
        const t = time * 1.5 + ph;
        Pp.armL.rotation.x = -1.12 + Math.sin(t) * 0.13;
        Pp.armR.rotation.x = -1.2 + Math.cos(t * 1.2) * 0.16;
        Pp.armL.rotation.z = 0.28; Pp.armR.rotation.z = -0.28;
        Pp.head.rotation.x = 0.12 + Math.sin(t * 0.7) * 0.08;
        Pp.head.rotation.z = Math.sin(t * 0.45) * 0.12;
        if (st.orb) { const k = 1 + Math.sin(t * 1.8) * 0.18; st.orb.scale.setScalar(k); st.orb.position.y = 0.47 + Math.sin(t * 1.3) * 0.012; }
      } else {
        Pp.head.rotation.y = Math.sin(time * 0.55 + ph) * 0.32;
        Pp.g.rotation.x = Math.sin(time * 1.1 + ph) * 0.012;
      }
    }

    // idlers
    for (const id of idlers) {
      const Pp = id.Pp, ph = id.ph;
      if (id.kind === 'vendor') {
        const t = time * 2.2 + ph;
        Pp.armR.rotation.z = -2.25 + Math.sin(t) * 0.38;
        Pp.armR.rotation.x = -0.15 + Math.sin(t * 0.7) * 0.2;
        Pp.armL.rotation.x = -0.25 + Math.sin(t * 0.8 + 1) * 0.2;
        Pp.head.rotation.y = Math.sin(t * 0.5) * 0.35;
        Pp.g.rotation.z = Math.sin(t * 0.8) * 0.02;
      } else if (id.kind === 'sway') {
        Pp.g.rotation.z = Math.sin(time * 1.7 + ph) * 0.035;
        Pp.g.position.y = (world.gazebo?.y ?? 0.088) + 0.215 + Math.abs(Math.sin(time * 1.7 + ph)) * 0.012;
        Pp.head.rotation.z = Math.sin(time * 1.7 + ph) * 0.1;
        Pp.armL.rotation.x = -0.1 + Math.sin(time * 1.7 + ph) * 0.15;
        Pp.armR.rotation.x = -0.1 - Math.sin(time * 1.7 + ph) * 0.15;
      } else if (id.kind === 'busker') {
        const t = time * 3.4 + ph;
        Pp.armR.rotation.x = -1.15 + Math.sin(t) * 0.22;
        Pp.head.rotation.x = Math.sin(t * 0.5) * 0.08;
        Pp.g.rotation.z = Math.sin(t * 0.5) * 0.025;
      } else if (id.kind === 'mourner') {
        Pp.head.rotation.x = 0.22 + Math.sin(time * 0.7 + ph) * 0.04;
        Pp.g.scale.y = 1 + Math.sin(time * 1.0 + ph) * 0.004;
      }
    }

    // artists
    for (const a of artists) {
      const t = time * a.sp + a.ph;
      a.Pp.armR.rotation.x = -1.22 + Math.sin(t) * 0.22;
      a.Pp.armR.rotation.z = -0.22 + Math.cos(t * 0.6) * 0.16;
      a.Pp.head.rotation.y = Math.sin(t * 0.23) * 0.12;
      a.Pp.head.rotation.x = 0.1 + Math.sin(t * 0.31) * 0.05;
      a.Pp.g.rotation.x = Math.sin(t * 0.35) * 0.02;
    }

    // ── band ──
    band.s += dt * (band.speed + (band.excite > 0 ? 0.14 : 0));
    if (band.excite > 0) band.excite = Math.max(0, band.excite - dt);
    let cx = 0, cz = 0;
    for (const m of band.members) {
      const d = band.s - m.off;
      band.path.sample(d, tmpP, tmpD);
      const Pp = m.Pp;
      const stride = 13.5;
      const phase = d * stride;
      cx += tmpP.x; cz += tmpP.z;
      let hop = Math.abs(Math.sin(phase * 0.5)) * (m.kind === 'dancer' ? 0.03 : 0.014);
      if (m.kind === 'dancer') hop += Math.abs(Math.sin(time * 4.2 + m.ph)) * 0.02;
      Pp.g.position.set(tmpP.x, tmpP.y + hop, tmpP.z);
      Pp.g.rotation.set(0, Math.atan2(tmpD.x, tmpD.z), 0);

      if (m.kind === 'dancer') {
        const t = time * 4.0 + m.ph;
        Pp.g.rotation.z = Math.sin(t) * 0.12;
        Pp.g.rotation.y += Math.sin(t * 0.5) * 0.5;
        Pp.legL.rotation.x = -Math.abs(Math.sin(t * 1.3)) * 0.7;
        Pp.legR.rotation.x = Math.abs(Math.cos(t * 1.3)) * 0.55 - 0.2;
        Pp.armR.rotation.set(-2.65 + Math.sin(t * 1.5) * 0.35, 0, -0.45 + Math.sin(t * 0.9) * 0.3);
        Pp.armL.rotation.set(-0.3 + Math.sin(t * 1.2) * 0.3, 0, 0.9 + Math.sin(t * 1.1) * 0.2);
        Pp.head.rotation.z = Math.sin(t * 2.0) * 0.12;
      } else if (m.kind === 'marshal') {
        const sw = Math.sin(phase);
        Pp.legL.rotation.x = sw * 0.58;
        Pp.legR.rotation.x = -sw * 0.58;
        Pp.armR.rotation.set(-2.1 + Math.sin(phase * 2) * 0.08, 0, -0.3);
        Pp.armL.rotation.set(sw * 0.35 - 0.5, 0, 0.35);
        Pp.g.rotation.z = Math.sin(phase * 0.5) * 0.03;
        if (m.parasol) m.parasol.rotation.y = time * 2.2;
        Pp.head.rotation.y = Math.sin(time * 1.2) * 0.2;
      } else {
        const sw = Math.sin(phase);
        Pp.legL.rotation.x = sw * 0.55;
        Pp.legR.rotation.x = -sw * 0.55;
        Pp.g.rotation.z = Math.sin(phase * 0.5) * 0.03;
        Pp.head.rotation.z = Math.sin(time * 3.2 + m.ph) * 0.08;
        const t = time * 3.0 + m.ph;
        if (m.kind === 'trumpet') {
          Pp.armL.rotation.set(-1.7 + Math.sin(t * 0.5) * 0.05, 0, 0.5);
          Pp.armR.rotation.set(-2.0 + Math.sin(t * 0.5) * 0.06, 0, -0.45);
          if (m.prop) m.prop.rotation.x = 0.2 + Math.sin(t * 0.25) * 0.12;
        } else if (m.kind === 'sax') {
          Pp.armL.rotation.set(-1.25 + Math.sin(t * 0.7) * 0.12, 0, 0.35);
          Pp.armR.rotation.set(-1.4 + Math.sin(t * 0.7 + 1) * 0.18, 0, -0.4);
          Pp.g.rotation.z += Math.sin(t * 0.5) * 0.05;
        } else if (m.kind === 'trombone') {
          Pp.armL.rotation.set(-1.1 + Math.sin(t * 0.45) * 0.08, 0, 0.4);
          Pp.armR.rotation.set(-1.05 + Math.sin(t * 0.45) * 0.28, 0, -0.25);
          if (m.prop) m.prop.position.z = 0.06 + Math.sin(t * 0.45) * 0.07;
        } else if (m.kind === 'tuba') {
          Pp.armL.rotation.set(-1.15, 0, 0.4);
          Pp.armR.rotation.set(-1.3 + Math.sin(t * 0.5) * 0.08, 0, -0.38);
          Pp.g.rotation.z += Math.sin(phase * 0.5) * 0.04;
        } else if (m.kind === 'snare') {
          Pp.armL.rotation.set(-1.25 + Math.max(0, Math.sin(t * 2)) * 0.45, 0, 0.25);
          Pp.armR.rotation.set(-1.25 + Math.max(0, Math.cos(t * 2)) * 0.45, 0, -0.25);
          Pp.armL.rotation.z = 0.25; Pp.armR.rotation.z = -0.25;
        }
      }
    }
    if (band.proxy) {
      const n = band.members.length;
      band.proxy.position.set(cx / n, 0.58, cz / n);
    }
  }

  world.people = { group, update, walkers, sitters, idlers, artists, band };
  return world.people;
}
