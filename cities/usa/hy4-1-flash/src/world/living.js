import * as THREE from 'three';
import { StaticBatcher } from './batcher.js';
import { makeSignTexture, mulberry32 } from './materials.js';

/** Build a closed rounded-rectangle path and sample it smoothly. */
function makeLoop(x0, x1, z0, z1, r) {
  const pts = [];
  const push = (x, z) => pts.push(new THREE.Vector2(x, z));
  const arc = (cx, cz, a0, a1) => {
    for (let i = 0; i <= 10; i++) {
      const a = a0 + ((a1 - a0) * i) / 10;
      push(cx + Math.cos(a) * r, cz + Math.sin(a) * r);
    }
  };
  push(x0, z0 + r);
  push(x0, z1 - r);
  arc(x0 + r, z1 - r, Math.PI, Math.PI / 2);
  push(x1 - r, z1);
  arc(x1 - r, z1 - r, Math.PI / 2, 0);
  push(x1, z0 + r);
  arc(x1 - r, z0 + r, 0, -Math.PI / 2);
  push(x0 + r, z0);
  arc(x0 + r, z0 + r, -Math.PI / 2, -Math.PI);
  pts.push(pts[0].clone());

  const cum = [0];
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + pts[i].distanceTo(pts[i - 1]));
  const total = cum[cum.length - 1];
  return {
    total,
    sample(s, out) {
      let d = ((s % total) + total) % total;
      let lo = 0, hi = cum.length - 1;
      while (lo + 1 < hi) {
        const mid = (lo + hi) >> 1;
        if (cum[mid] <= d) lo = mid; else hi = mid;
      }
      const seg = cum[lo + 1] - cum[lo] || 1;
      const t = (d - cum[lo]) / seg;
      const a = pts[lo], b = pts[lo + 1];
      out.x = a.x + (b.x - a.x) * t;
      out.z = a.y + (b.y - a.y) * t;
      out.angle = Math.atan2(b.x - a.x, b.y - a.y);
      return out;
    },
  };
}

const UNIT = {
  box: new THREE.BoxGeometry(1, 1, 1),
  cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 10),
  sphere: new THREE.SphereGeometry(0.5, 10, 8),
  cone: new THREE.ConeGeometry(0.5, 1, 10),
};

function mesh(geo, mat, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.scale.set(sx, sy, sz);
  m.rotation.set(rx, ry, rz);
  m.castShadow = true;
  return m;
}

function buildStreetcar(mats, paletteColor) {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: paletteColor, roughness: 0.45, metalness: 0.2 });
  const cream = mats.cream;
  const roofMat = new THREE.MeshStandardMaterial({ color: 0xe3d8c3, roughness: 0.85 });
  // chassis
  g.add(mesh(UNIT.box, mats.iron, 0, 0.34, 0, 1.72, 0.36, 4.9));
  // lower body
  g.add(mesh(UNIT.box, bodyMat, 0, 0.9, 0, 1.78, 0.86, 5.0));
  g.add(mesh(UNIT.box, cream, 0, 1.36, 0, 1.82, 0.14, 5.06));
  // window band
  const winMat = new THREE.MeshStandardMaterial({
    color: 0x2b4149, roughness: 0.2, metalness: 0.1,
    emissive: 0xffc47a, emissiveIntensity: 0.15,
  });
  g.add(mesh(UNIT.box, winMat, 0, 1.82, 0, 1.66, 0.76, 4.72));
  // window pillars
  for (let i = -2; i <= 2; i++) {
    const z = i * 0.88;
    for (const s of [-1, 1]) g.add(mesh(UNIT.box, cream, s * 0.85, 1.82, z, 0.1, 0.82, 0.1));
  }
  for (const s of [-1, 1]) {
    g.add(mesh(UNIT.box, cream, s * 0.85, 1.82, 0, 0.1, 0.82, 0.14));
    g.add(mesh(UNIT.box, bodyMat, s * 0.9, 0.9, 0, 0.05, 0.8, 4.9));
  }
  // roof + clerestory
  g.add(mesh(UNIT.box, roofMat, 0, 2.28, 0, 1.92, 0.16, 5.15));
  g.add(mesh(UNIT.box, bodyMat, 0, 2.45, 0, 1.15, 0.22, 3.5));
  g.add(mesh(UNIT.box, roofMat, 0, 2.58, 0, 1.28, 0.08, 3.65));
  for (let i = -1; i <= 1; i++) {
    g.add(mesh(UNIT.box, winMat, 0.59, 2.45, i * 1.05, 0.04, 0.14, 0.7));
  }
  // headlights & number board
  g.add(mesh(UNIT.sphere, mats.lampGlow, 0, 0.85, 2.53, 0.22));
  g.add(mesh(UNIT.sphere, mats.lampGlow, 0, 0.85, -2.53, 0.22));
  const numTex = makeSignTexture('28', { bg: '#24332c', fg: '#ffdf98', border: '#d3a454', w: 128, h: 64, font: 'bold 44px Georgia, serif' });
  const numMat = new THREE.MeshBasicMaterial({ map: numTex });
  g.add(mesh(UNIT.box, numMat, 0, 2.24, 2.58, 0.6, 0.2, 0.03));
  // trolley pole to overhead wire
  g.add(mesh(UNIT.cyl, mats.iron, 0, 3.05, -0.3, 0.045, 3.0, 0.045, 0.28, 0, 0));
  g.add(mesh(UNIT.sphere, mats.brass, 0, 4.55, 0.12, 0.1));
  // wheels
  for (const z of [-1.5, 1.5]) {
    for (const s of [-1, 1]) {
      g.add(mesh(UNIT.cyl, mats.iron, s * 0.78, 0.28, z, 0.16, 0.52, 0.52, 0, 0, Math.PI / 2));
    }
  }
  return g;
}

function buildCar(mats, kind, color) {
  const g = new THREE.Group();
  const paint = new THREE.MeshStandardMaterial({ color, roughness: 0.35, metalness: 0.35 });
  const chrome = mats.tin;
  const dark = new THREE.MeshStandardMaterial({ color: 0x222831, roughness: 0.4 });
  const glass = new THREE.MeshStandardMaterial({ color: 0x3c5460, roughness: 0.16, metalness: 0.2 });
  if (kind === 'truck') {
    g.add(mesh(UNIT.box, paint, 0, 0.62, -0.35, 1.35, 0.75, 1.8));
    g.add(mesh(UNIT.box, mats.woodLight, 0, 1.28, -0.35, 1.42, 0.7, 1.82));
    g.add(mesh(UNIT.box, paint, 0, 0.85, 1.0, 1.35, 0.95, 1.2));
    g.add(mesh(UNIT.box, glass, 0, 1.18, 1.38, 1.15, 0.42, 0.5));
  } else {
    const len = kind === 'taxi' ? 3.1 : 3.0;
    g.add(mesh(UNIT.box, paint, 0, 0.52, 0, 1.36, 0.56, len));
    g.add(mesh(UNIT.box, chrome, 0, 0.36, 0, 1.42, 0.1, len + 0.06));
    g.add(mesh(UNIT.box, paint, 0, 1.02, -0.15, 1.22, 0.58, 1.55));
    g.add(mesh(UNIT.box, glass, 0, 1.05, -0.15, 1.24, 0.4, 1.42));
    g.add(mesh(UNIT.box, paint, 0, 1.32, -0.15, 1.22, 0.08, 1.5));
    // whitewall tires + chrome bumpers
    for (const z of [-1.0, 1.0]) {
      for (const s of [-1, 1]) {
        g.add(mesh(UNIT.cyl, dark, s * 0.68, 0.26, z, 0.14, 0.52, 0.52, 0, 0, Math.PI / 2));
        g.add(mesh(UNIT.cyl, mats.cream, s * 0.75, 0.26, z, 0.1, 0.3, 0.3, 0, 0, Math.PI / 2));
      }
    }
    g.add(mesh(UNIT.box, chrome, 0, 0.36, len / 2 + 0.04, 1.4, 0.12, 0.12));
    g.add(mesh(UNIT.box, chrome, 0, 0.36, -len / 2 - 0.04, 1.4, 0.12, 0.12));
    g.add(mesh(UNIT.sphere, mats.lampGlow, 0.48, 0.58, len / 2 + 0.02, 0.14));
    g.add(mesh(UNIT.sphere, mats.lampGlow, -0.48, 0.58, len / 2 + 0.02, 0.14));
    g.add(mesh(UNIT.box, mats.brickSolid, 0.48, 0.58, -len / 2 - 0.02, 0.14, 0.1, 0.05));
    g.add(mesh(UNIT.box, mats.brickSolid, -0.48, 0.58, -len / 2 - 0.02, 0.14, 0.1, 0.05));
    if (kind === 'taxi') {
      const t = makeSignTexture('TAXI', { bg: '#e8b93b', fg: '#222', border: '#222', w: 128, h: 48, font: 'bold 32px sans-serif' });
      g.add(mesh(UNIT.box, new THREE.MeshBasicMaterial({ map: t }), 0, 1.47, -0.1, 0.62, 0.18, 0.2));
    }
  }
  if (kind === 'truck') {
    for (const z of [-1.0, 0.9]) for (const s of [-1, 1]) {
      g.add(mesh(UNIT.cyl, dark, s * 0.68, 0.26, z, 0.14, 0.52, 0.52, 0, 0, Math.PI / 2));
    }
  }
  return g;
}

function buildSteamboat(mats) {
  const g = new THREE.Group();
  const white = mats.cream;
  const red = new THREE.MeshStandardMaterial({ color: 0xa3463b, roughness: 0.6 });
  // hull
  g.add(mesh(UNIT.box, mats.wood, 0, 0.35, 0, 3.1, 0.9, 8.2));
  g.add(mesh(UNIT.cone, mats.wood, 0, 0.35, 4.55, 1.55, 1.4, 2.2, Math.PI / 2, 0, 0));
  g.add(mesh(UNIT.box, mats.brass, 0, 0.8, 0, 3.2, 0.12, 8.2));
  // lower deck
  g.add(mesh(UNIT.box, white, 0, 1.25, 0, 2.9, 0.8, 6.4));
  for (let i = -2; i <= 2; i++) {
    g.add(mesh(UNIT.box, mats.litWindow, 1.47, 1.25, i * 1.1, 0.05, 0.42, 0.55));
    g.add(mesh(UNIT.box, mats.litWindow, -1.47, 1.25, i * 1.1, 0.05, 0.42, 0.55));
  }
  g.add(mesh(UNIT.box, red, 0, 1.72, 0, 3.05, 0.12, 6.6));
  // upper deck / pilothouse
  g.add(mesh(UNIT.box, white, 0, 2.2, -0.5, 2.3, 0.85, 4.3));
  for (let i = -1; i <= 1; i++) {
    g.add(mesh(UNIT.box, mats.litWindow, 1.17, 2.2, -0.5 + i * 1.15, 0.05, 0.42, 0.7));
    g.add(mesh(UNIT.box, mats.litWindow, -1.17, 2.2, -0.5 + i * 1.15, 0.05, 0.42, 0.7));
  }
  g.add(mesh(UNIT.box, red, 0, 2.68, -0.5, 2.45, 0.12, 4.5));
  g.add(mesh(UNIT.box, white, 0, 3.25, 1.3, 1.5, 1.0, 1.4));
  g.add(mesh(UNIT.box, mats.litWindow, 0, 3.32, 2.02, 1.15, 0.45, 0.05));
  g.add(mesh(UNIT.box, red, 0, 3.82, 1.3, 1.65, 0.12, 1.55));
  // smokestacks
  for (const z of [-1.5, -2.6]) {
    g.add(mesh(UNIT.cyl, red, 0, 3.7, z, 0.42, 2.1, 0.42));
    g.add(mesh(UNIT.cyl, mats.iron, 0, 4.8, z, 0.46, 0.2, 0.46));
    g.add(mesh(UNIT.cyl, mats.gold, 0, 4.0, z, 0.44, 0.15, 0.44));
  }
  // stern paddlewheel
  const wheel = new THREE.Group();
  wheel.position.set(0, 1.1, -4.45);
  const axle = mesh(UNIT.cyl, mats.wood, 0, 0, 0, 0.16, 2.7, 0.16, 0, 0, Math.PI / 2);
  wheel.add(axle);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const paddle = mesh(UNIT.box, mats.woodLight, 0, Math.sin(a) * 0.85, Math.cos(a) * 0.85, 2.5, 0.12, 0.34, -a, 0, 0);
    wheel.add(paddle);
  }
  g.add(wheel);
  // roof sign
  const t = makeSignTexture('DELTA QUEEN', { bg: '#1f5c43', fg: '#f9e9bf', border: '#d6ae5c', w: 512, h: 96, font: 'bold 48px Georgia, serif' });
  g.add(mesh(UNIT.box, new THREE.MeshBasicMaterial({ map: t }), 0, 2.82, -0.5, 2.4, 0.36, 0.05));
  return { group: g, wheel };
}

function buildHorseCarriage(mats) {
  const g = new THREE.Group();
  const horse = new THREE.MeshStandardMaterial({ color: 0x5b3b28, roughness: 0.9 });
  const dark = mats.iron;
  // carriage body
  g.add(mesh(UNIT.box, mats.wood, 0, 0.92, -0.7, 1.25, 0.95, 1.75));
  g.add(mesh(UNIT.box, mats.glass, 0, 1.28, -0.7, 1.28, 0.24, 1.5));
  g.add(mesh(UNIT.box, mats.black, 0, 1.68, -0.7, 1.35, 0.1, 1.85));
  for (const s of [-1, 1]) {
    g.add(mesh(UNIT.cyl, dark, s * 0.72, 0.4, -0.7, 0.08, 0.9, 0.9, 0, 0, Math.PI / 2));
    g.add(mesh(UNIT.cyl, dark, s * 0.72, 0.4, -1.35, 0.06, 0.72, 0.72, 0, 0, Math.PI / 2));
    g.add(mesh(UNIT.cyl, mats.wood, s * 0.42, 0.78, 0.15, 0.05, 0.05, 1.4, Math.PI / 2, 0, 0));
  }
  // driver seat
  g.add(mesh(UNIT.box, mats.woodLight, 0, 1.45, 0.12, 1.05, 0.1, 0.35));
  // horse
  g.add(mesh(UNIT.sphere, horse, 0, 1.0, 1.65, 0.48, 0.5, 1.05));
  g.add(mesh(UNIT.cyl, horse, 0, 1.35, 2.2, 0.22, 0.55, 0.22, -0.4, 0, 0));
  g.add(mesh(UNIT.sphere, horse, 0, 1.5, 2.42, 0.24, 0.22, 0.36));
  for (const dx of [-0.3, 0.3]) for (const dz of [1.25, 2.0]) {
    g.add(mesh(UNIT.cyl, horse, dx, 0.5, dz, 0.1, 0.9, 0.1));
  }
  g.add(mesh(UNIT.box, mats.cream, 0, 1.25, 1.15, 0.7, 0.12, 0.14));
  return g;
}

const SKIN = [0xf0c49b, 0xd9a176, 0xb87d56, 0x8d5a3c, 0x6e452d, 0xe6b48d, 0xc48c63];
const CLOTHES = [
  0xd85d4a, 0x3f7fa6, 0xead49a, 0x4d8a62, 0x8b5ca8, 0xe89a54,
  0x2e586e, 0xc76888, 0xf2ece0, 0x4a4a58, 0xd2a84c, 0x5c9c9a,
  0x9a453d, 0x6b8ac4,
];

/** Create a tiny articulated inhabitant. */
function makePerson(mats, rand, opts = {}) {
  const g = new THREE.Group();
  const s = opts.scale || (0.82 + rand() * 0.3);
  const skin = new THREE.MeshStandardMaterial({ color: SKIN[Math.floor(rand() * SKIN.length)], roughness: 0.85 });
  const shirt = new THREE.MeshStandardMaterial({ color: opts.shirt ?? CLOTHES[Math.floor(rand() * CLOTHES.length)], roughness: 0.85 });
  const pants = new THREE.MeshStandardMaterial({ color: opts.pants ?? [0x2f3647, 0x5b4a3b, 0x404b45, 0x7c6a5a][Math.floor(rand() * 4)], roughness: 0.9 });
  const hatMat = new THREE.MeshStandardMaterial({ color: CLOTHES[Math.floor(rand() * CLOTHES.length)], roughness: 0.85 });

  const hip = new THREE.Group();
  hip.position.y = 0.52 * s;
  g.add(hip);
  hip.add(mesh(UNIT.box, shirt, 0, 0.18 * s, 0, 0.28 * s, 0.42 * s, 0.18 * s));
  const head = mesh(UNIT.sphere, skin, 0, 0.54 * s, 0, 0.24 * s, 0.26 * s, 0.24 * s);
  hip.add(head);
  // hair / hat
  if (rand() < 0.42) {
    const brim = mesh(UNIT.cyl, hatMat, 0, 0.68 * s, 0, 0.34 * s, 0.04 * s, 0.34 * s);
    const crown = mesh(UNIT.cyl, hatMat, 0, 0.74 * s, 0, 0.22 * s, 0.14 * s, 0.22 * s);
    hip.add(brim, crown);
  } else {
    hip.add(mesh(UNIT.sphere, new THREE.MeshStandardMaterial({ color: 0x2a211b, roughness: 1 }), 0, 0.62 * s, -0.02 * s, 0.25 * s, 0.14 * s, 0.25 * s));
  }
  // arms
  const armL = new THREE.Group(), armR = new THREE.Group();
  armL.position.set(-0.18 * s, 0.34 * s, 0);
  armR.position.set(0.18 * s, 0.34 * s, 0);
  armL.add(mesh(UNIT.box, shirt, 0, -0.15 * s, 0, 0.085 * s, 0.32 * s, 0.085 * s));
  armR.add(mesh(UNIT.box, shirt, 0, -0.15 * s, 0, 0.085 * s, 0.32 * s, 0.085 * s));
  hip.add(armL, armR);
  // legs
  const legL = new THREE.Group(), legR = new THREE.Group();
  legL.position.set(-0.08 * s, 0, 0);
  legR.position.set(0.08 * s, 0, 0);
  legL.add(mesh(UNIT.box, pants, 0, -0.24 * s, 0, 0.11 * s, 0.48 * s, 0.12 * s));
  legR.add(mesh(UNIT.box, pants, 0, -0.24 * s, 0, 0.11 * s, 0.48 * s, 0.12 * s));
  hip.add(legL, legR);

  if (opts.instrument) {
    const brass = mats.brass;
    if (opts.instrument === 'sousaphone') {
      const horn = mesh(UNIT.cyl, brass, 0.1 * s, 0.48 * s, 0.26 * s, 0.42 * s, 0.09 * s, 0.42 * s);
      hip.add(horn);
      hip.add(mesh(UNIT.cyl, brass, 0.26 * s, 0.66 * s, 0.26 * s, 0.08 * s, 0.32 * s, 0.08 * s));
    } else {
      const horn = mesh(UNIT.cyl, brass, 0.12 * s, 0.28 * s, 0.24 * s, 0.08 * s, 0.42 * s, 0.08 * s, Math.PI / 2.4, 0, 0);
      hip.add(horn);
      hip.add(mesh(UNIT.cone, brass, 0.12 * s, 0.4 * s, 0.46 * s, 0.14 * s, 0.16 * s, 0.14 * s, Math.PI / 2.4, 0, 0));
    }
  }
  if (opts.umbrella) {
    const um = new THREE.MeshStandardMaterial({ color: opts.umbrella, roughness: 0.7, side: THREE.DoubleSide });
    armR.add(mesh(UNIT.cyl, mats.wood, 0.04 * s, -0.2 * s, 0.05 * s, 0.03 * s, 0.75 * s, 0.03 * s));
    armR.add(mesh(UNIT.cone, um, 0.04 * s, 0.2 * s, 0.05 * s, 0.62 * s, 0.22 * s, 0.62 * s));
  }

  return { group: g, hip, armL, armR, legL, legR, s, phase: rand() * 10, speed: 0.8 + rand() * 0.5 };
}

export function createLiving(scene, city) {
  const { mats, seats, rand } = city;
  const dynamics = [];

  // ---- Streetcar loop on the actual rails ----
  const trackLoop = makeLoop(-20, 8, -18, 13, 2.2);
  const streetcarColors = [0x2f6b4f, 0xb2483b];
  for (let i = 0; i < 2; i++) {
    const car = buildStreetcar(mats, streetcarColors[i]);
    scene.add(car);
    dynamics.push({
      type: 'path', obj: car, path: trackLoop,
      dist: i * trackLoop.total * 0.5, speed: 2.55 + i * 0.15,
      dir: 1, tilt: 0.01,
    });
  }

  // ---- Car loops (two lanes flanking the streetcar track) ----
  const carLoopOuter = makeLoop(-21.2, 9.4, -18.9, 12.1, 1.4);
  const carLoopInner = makeLoop(-18.8, 6.8, -17.2, 14.0, 1.2);
  const carSpecs = [
    { loop: carLoopOuter, dir: 1, kind: 'sedan', color: 0xc64b3d, dist: 2 },
    { loop: carLoopOuter, dir: 1, kind: 'taxi', color: 0xe5b63d, dist: 46 },
    { loop: carLoopOuter, dir: 1, kind: 'truck', color: 0x4f7c8a, dist: 90 },
    { loop: carLoopInner, dir: -1, kind: 'sedan', color: 0x3f6f9c, dist: 12 },
    { loop: carLoopInner, dir: -1, kind: 'sedan', color: 0xede7d8, dist: 58 },
    { loop: carLoopInner, dir: -1, kind: 'taxi', color: 0xe0a93b, dist: 104 },
  ];
  for (const spec of carSpecs) {
    const car = buildCar(mats, spec.kind, spec.color);
    scene.add(car);
    dynamics.push({
      type: 'path', obj: car, path: spec.loop, dist: spec.dist,
      speed: 3.3 + rand() * 1.2, dir: spec.dir, tilt: 0.02,
    });
  }

  // ---- Horse-drawn carriage circling the Square ----
  const carriageLoop = makeLoop(-18.5, 6.5, -16.9, 10.3, 1.5);
  const carriage = buildHorseCarriage(mats);
  scene.add(carriage);
  dynamics.push({ type: 'path', obj: carriage, path: carriageLoop, dist: 18, speed: 1.55, dir: 1, tilt: 0.01 });

  // ---- Mississippi steamboat ----
  const boat = buildSteamboat(mats);
  boat.group.scale.setScalar(0.92);
  scene.add(boat.group);
  dynamics.push({ type: 'boat', obj: boat.group, wheel: boat.wheel, z: -14, speed: 1.25, x: 23.0 });

  // Second smaller tugboat going the opposite way
  const tug = new THREE.Group();
  tug.add(mesh(UNIT.box, mats.wood, 0, 0.3, 0, 1.5, 0.65, 3.4));
  tug.add(mesh(UNIT.box, mats.cream, 0, 0.85, -0.4, 1.2, 0.65, 1.5));
  tug.add(mesh(UNIT.box, mats.brickSolid, 0, 1.25, -0.4, 1.28, 0.1, 1.6));
  tug.add(mesh(UNIT.cyl, mats.iron, 0, 1.75, -0.8, 0.22, 1.1, 0.22));
  tug.add(mesh(UNIT.sphere, mats.lampGlow, 0, 0.6, 1.75, 0.16));
  scene.add(tug);
  dynamics.push({ type: 'boat', obj: tug, z: 9, speed: -1.05, x: 17.5 });

  // ---- Walking inhabitants on sidewalks / square / MoonWalk ----
  const walkPaths = [
    // Decatur west sidewalk
    { x: 6.0, z0: -19, z1: 19, axis: 'z' },
    // Canal north & south sidewalks
    { z: 10.55, x0: -20, x1: 8.5, axis: 'x' },
    { z: 15.45, x0: -20, x1: 8.5, axis: 'x' },
    // Rampart east sidewalk
    { x: -17.45, z0: -17, z1: 11, axis: 'z' },
    // MoonWalk riverfront
    { x: 10.1, z0: -20, z1: 20, axis: 'z' },
    { x: 11.2, z0: -20, z1: 20, axis: 'z' },
    // Jackson Square central paths
    { x: -6, z0: -8, z1: 4, axis: 'z' },
    { z: -2, x0: -13, x1: 1, axis: 'x' },
    // Cathedral steps
    { z: -9.4, x0: -10.5, x1: -1.5, axis: 'x' },
    // Cafe du Monde porch
    { x: 6.4, z0: 5.6, z1: 9.4, axis: 'z' },
  ];
  const walkers = [];
  for (let i = 0; i < 40; i++) {
    const p = walkPaths[i % walkPaths.length];
    const person = makePerson(mats, rand, { umbrella: i % 17 === 0 ? [0xe8b93b, 0x7b3fa0, 0x2f9e5b, 0xd86055][i % 4] : null });
    scene.add(person.group);
    walkers.push({
      ...person, path: p, t: rand(), dir: rand() < 0.5 ? 1 : -1,
      speed: (0.28 + rand() * 0.32) / Math.max(4, (p.axis === 'z' ? p.z1 - p.z0 : p.x1 - p.x0)),
    });
  }

  // Sitting inhabitants on benches & cafe tables
  for (let i = 0; i < seats.length; i++) {
    const s = seats[i];
    if (rand() < 0.25) continue;
    const p = makePerson(mats, rand);
    p.group.position.set(s.x + (rand() - 0.5) * 0.12, s.type === 'cafe' ? 0.16 : 0.14, s.z + (rand() - 0.5) * 0.12);
    p.group.rotation.y = s.ry;
    p.hip.position.y = 0.36 * p.s;
    p.legL.rotation.x = -Math.PI / 2.2;
    p.legR.rotation.x = -Math.PI / 2.2;
    scene.add(p.group);
    dynamics.push({ type: 'sitter', ...p, phase: rand() * 10 });
  }

  // ---- Brass band in Jackson Square + dancers ----
  const bandCenter = { x: -8.8, z: -2.0 };
  const instruments = ['trumpet', 'trombone', 'sousaphone', 'trumpet', 'snare'];
  for (let i = 0; i < 5; i++) {
    const p = makePerson(mats, rand, { instrument: instruments[i], shirt: i === 2 ? 0x7b3fa0 : 0x2f6b4f, pants: 0x222831 });
    const ang = (i / 5) * Math.PI * 2;
    p.group.position.set(bandCenter.x + Math.cos(ang) * 1.2, 0.16, bandCenter.z + Math.sin(ang) * 1.2);
    p.group.rotation.y = -ang + Math.PI / 2;
    scene.add(p.group);
    dynamics.push({ type: 'musician', ...p, phase: i * 1.1 });
  }
  const dancers = [];
  for (let i = 0; i < 2; i++) {
    const p = makePerson(mats, rand, { umbrella: i === 0 ? 0xe8b93b : 0x7b3fa0 });
    p.group.position.set(-3.3 + i * 0.95, 0.16, -2.0);
    p.group.rotation.y = i ? -Math.PI / 2 : Math.PI / 2;
    scene.add(p.group);
    dancers.push(p);
  }

  // ---- Floating musical notes above the brass band ----
  const noteGeo = new THREE.SphereGeometry(0.075, 8, 6);
  const noteMat = new THREE.MeshBasicMaterial({ color: 0xffe4a3, transparent: true, opacity: 0.85 });
  const notes = [];
  for (let i = 0; i < 14; i++) {
    const n = new THREE.Group();
    const dot = new THREE.Mesh(noteGeo, noteMat);
    const stem = new THREE.Mesh(UNIT.box, noteMat);
    stem.scale.set(0.025, 0.24, 0.025);
    stem.position.set(0.06, 0.12, 0);
    n.add(dot, stem);
    n.position.set(bandCenter.x + (rand() - 0.5) * 2.4, 1.4 + rand() * 2.4, bandCenter.z + (rand() - 0.5) * 2.4);
    n.scale.setScalar(0.7 + rand() * 0.6);
    scene.add(n);
    notes.push({ obj: n, phase: rand() * 10, speed: 0.45 + rand() * 0.3, baseY: 1.4 + rand() * 2.0, bx: n.position.x, bz: n.position.z });
  }

  // ---- Steamboat smoke puffs ----
  const smoke = [];
  const smokeMat = new THREE.MeshBasicMaterial({ color: 0xe8e2d2, transparent: true, opacity: 0.4, depthWrite: false });
  for (let i = 0; i < 18; i++) {
    const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(0.3, 1), smokeMat.clone());
    scene.add(puff);
    smoke.push({ obj: puff, life: rand(), speed: 0.22 + rand() * 0.12 });
  }

  // ---- Fireflies / glowing dust motes ----
  const fireflyCount = 90;
  const ffGeo = new THREE.BufferGeometry();
  const ffPos = new Float32Array(fireflyCount * 3);
  const ffPhase = new Float32Array(fireflyCount);
  for (let i = 0; i < fireflyCount; i++) {
    ffPos[i * 3] = -28 + rand() * 58;
    ffPos[i * 3 + 1] = 0.8 + rand() * 6;
    ffPos[i * 3 + 2] = -21 + rand() * 42;
    ffPhase[i] = rand() * 6.28;
  }
  ffGeo.setAttribute('position', new THREE.BufferAttribute(ffPos, 3));
  const ffMat = new THREE.PointsMaterial({ color: 0xffdf96, size: 0.14, transparent: true, opacity: 0.0, depthWrite: false, blending: THREE.AdditiveBlending });
  const fireflies = new THREE.Points(ffGeo, ffMat);
  scene.add(fireflies);

  // ---- Drifting clouds (soft low-poly puffs) ----
  const clouds = [];
  const cloudMat = new THREE.MeshStandardMaterial({ color: 0xfff4e2, roughness: 1, transparent: true, opacity: 0.55, depthWrite: false });
  for (let i = 0; i < 4; i++) {
    const cg = new THREE.Group();
    const lobes = 3 + Math.floor(rand() * 2);
    for (let j = 0; j < lobes; j++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(1.0 + rand() * 0.5, 12, 8), cloudMat);
      m.position.set((j - lobes / 2) * 1.1, rand() * 0.25, (rand() - 0.5) * 0.5);
      m.scale.set(1.5, 0.4, 0.9);
      cg.add(m);
    }
    cg.position.set(-38 + rand() * 76, 34 + rand() * 8, -34 + rand() * 68);
    cg.scale.setScalar(0.5 + rand() * 0.3);
    scene.add(cg);
    clouds.push({ obj: cg, speed: 0.22 + rand() * 0.18 });
  }

  // ---- Tiny seagulls circling over the Mississippi ----
  const birds = [];
  const birdMat = new THREE.MeshBasicMaterial({ color: 0xf7f2e6, side: THREE.DoubleSide });
  for (let i = 0; i < 6; i++) {
    const bg = new THREE.Group();
    const l = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.02, 0.12), birdMat);
    const r = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.02, 0.12), birdMat);
    l.position.x = -0.16; r.position.x = 0.16;
    bg.add(l, r);
    scene.add(bg);
    birds.push({ obj: bg, l, r, phase: rand() * 6.28, radius: 3 + rand() * 4, cx: 21 + rand() * 5, cz: -8 + rand() * 16, y: 7 + rand() * 4, speed: 0.45 + rand() * 0.25 });
  }

  // ---- A tiny alligator near the levee (surprise!) ----
  const gator = new THREE.Group();
  const gatorMat = new THREE.MeshStandardMaterial({ color: 0x465c3b, roughness: 0.9 });
  gator.add(mesh(UNIT.box, gatorMat, 0, 0.02, 0, 0.45, 0.18, 1.3));
  gator.add(mesh(UNIT.box, gatorMat, 0, 0.02, 0.85, 0.3, 0.14, 0.5));
  gator.add(mesh(UNIT.box, gatorMat, 0, 0.06, 1.2, 0.26, 0.1, 0.32));
  gator.add(mesh(UNIT.box, mats.cream, 0.08, 0.06, 1.24, 0.03, 0.03, 0.03));
  gator.add(mesh(UNIT.box, mats.cream, -0.08, 0.06, 1.24, 0.03, 0.03, 0.03));
  for (const dx of [-0.3, 0.3]) for (const dz of [-0.45, 0.45]) {
    gator.add(mesh(UNIT.box, gatorMat, dx, 0.0, dz, 0.18, 0.1, 0.2));
  }
  gator.position.set(14.8, -0.36, 3.5);
  gator.rotation.y = 0.6;
  scene.add(gator);
  dynamics.push({ type: 'gator', obj: gator, phase: 0 });

  const tmp = { x: 0, z: 0, angle: 0 };

  function update(t, dt, nightFactor) {
    for (const d of dynamics) {
      if (d.type === 'path') {
        d.dist += d.speed * d.dir * dt;
        d.path.sample(d.dist, tmp);
        d.obj.position.set(tmp.x, 0.06, tmp.z);
        d.obj.rotation.y = tmp.angle + (d.dir < 0 ? Math.PI : 0);
        d.obj.rotation.z = Math.sin(t * 4 + d.dist * 0.2) * d.tilt;
      } else if (d.type === 'boat') {
        d.z += d.speed * dt;
        if (d.z > 27) d.z = -27;
        if (d.z < -27) d.z = 27;
        d.obj.position.set(d.x + Math.sin(t * 0.35) * 0.35, -0.36 + Math.sin(t * 1.8) * 0.04, d.z);
        d.obj.rotation.y = d.speed > 0 ? 0 : Math.PI;
        d.obj.rotation.z = Math.sin(t * 1.3) * 0.012;
        if (d.wheel) d.wheel.rotation.x += dt * 2.2;
      } else if (d.type === 'sitter') {
        d.hip.rotation.z = Math.sin(t * 1.2 + d.phase) * 0.04;
        d.armL.rotation.x = -0.35 + Math.sin(t * 1.6 + d.phase) * 0.1;
        d.armR.rotation.x = -0.35 + Math.sin(t * 1.6 + d.phase + 1) * 0.1;
      } else if (d.type === 'musician') {
        const beat = t * 7.5 + d.phase;
        d.hip.position.y = 0.52 * d.s + Math.abs(Math.sin(beat)) * 0.05 * d.s;
        d.hip.rotation.z = Math.sin(beat * 0.5) * 0.08;
        d.armL.rotation.x = -0.9 + Math.sin(beat) * 0.25;
        d.armR.rotation.x = -0.9 + Math.sin(beat + 1.5) * 0.25;
      } else if (d.type === 'gator') {
        d.obj.position.z = 3.5 + Math.sin(t * 0.35) * 2.2;
        d.obj.rotation.y = 0.6 + Math.sin(t * 0.35) * 0.08;
      }
    }

    // Walkers
    for (const w of walkers) {
      w.t += w.dir * w.speed * dt;
      if (w.t > 1) w.t -= 2;
      if (w.t < 0) w.t += 2;
      const p = w.path;
      const span = p.axis === 'z' ? p.z1 - p.z0 : p.x1 - p.x0;
      const val = (p.axis === 'z' ? p.z0 : p.x0) + w.t * span;
      const lateral = Math.sin(w.t * Math.PI * 3 + w.phase) * 0.16;
      if (p.axis === 'z') {
        w.group.position.set(p.x + lateral, 0.14, val);
        w.group.rotation.y = w.dir > 0 ? 0 : Math.PI;
      } else {
        w.group.position.set(val, 0.14, p.z + lateral);
        w.group.rotation.y = w.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
      }
      const stride = t * 7 * w.speed * 9 + w.phase;
      const amp = 0.48;
      w.legL.rotation.x = Math.sin(stride) * amp;
      w.legR.rotation.x = -Math.sin(stride) * amp;
      w.armL.rotation.x = -Math.sin(stride) * amp * 0.8;
      w.armR.rotation.x = Math.sin(stride) * amp * 0.8;
      w.hip.position.y = 0.52 * w.s + Math.abs(Math.sin(stride)) * 0.025;
    }

    // dancers
    for (let i = 0; i < dancers.length; i++) {
      const d = dancers[i];
      const b = t * 4.5 + i * Math.PI;
      d.group.position.y = 0.16 + Math.abs(Math.sin(b)) * 0.08;
      d.group.rotation.z = Math.sin(b) * 0.12;
      d.armL.rotation.x = -1.2 + Math.sin(b) * 0.3;
      d.armR.rotation.x = -1.2 - Math.sin(b) * 0.3;
      d.legL.rotation.x = Math.sin(b) * 0.35;
      d.legR.rotation.x = -Math.sin(b) * 0.35;
    }

    // musical notes
    for (const n of notes) {
      const u = ((t * n.speed + n.phase) % 4) / 4;
      n.obj.position.set(
        n.bx + Math.sin(t * 1.4 + n.phase) * 0.5,
        n.baseY + u * 2.6,
        n.bz + Math.cos(t * 1.1 + n.phase) * 0.4,
      );
      n.obj.rotation.y = t * 1.8 + n.phase;
      n.obj.scale.setScalar((0.5 + u * 0.7) * (1 - u * 0.65));
    }

    // smoke from steamboat
    for (let i = 0; i < smoke.length; i++) {
      const s = smoke[i];
      s.life += s.speed * dt;
      if (s.life > 1) s.life -= 1;
      const u = s.life;
      // two stacks positions relative to boat
      const stackZ = i % 2 ? -14 - 2.6 : -14 - 1.5;
      s.obj.position.set(
        23 + Math.sin(t * 0.35) * 0.35 + u * 2.2 + Math.sin(t + i) * 0.25,
        4.9 + u * 4.5,
        stackZ - u * 2.0,
      );
      s.obj.scale.setScalar(0.4 + u * 2.4);
      s.obj.material.opacity = (1 - u) * 0.34;
    }

    // fireflies glow at night
    ffMat.opacity = nightFactor * (0.55 + 0.25 * Math.sin(t * 3));
    const arr = ffGeo.attributes.position.array;
    for (let i = 0; i < fireflyCount; i++) {
      arr[i * 3 + 1] += Math.sin(t * 1.7 + ffPhase[i]) * 0.0025;
      arr[i * 3] += Math.cos(t * 0.9 + ffPhase[i]) * 0.002;
    }
    ffGeo.attributes.position.needsUpdate = true;

    // clouds
    for (const c of clouds) {
      c.obj.position.x += c.speed * dt;
      if (c.obj.position.x > 46) c.obj.position.x = -46;
    }

    // birds
    for (const b of birds) {
      const a = t * b.speed + b.phase;
      b.obj.position.set(b.cx + Math.cos(a) * b.radius, b.y + Math.sin(a * 2) * 0.5, b.cz + Math.sin(a) * b.radius);
      b.obj.rotation.y = -a;
      const flap = Math.sin(t * 9 + b.phase) * 0.55;
      b.l.rotation.z = flap;
      b.r.rotation.z = -flap;
    }
  }

  return { update };
}
