import * as THREE from 'three';
import { WATER_LEVEL, BOAT_LOOP } from './layout.js';
import { clamp, lerp, TAU, mulberry32 } from './utils.js';
import { makeWeaveTexture, makeWakeTexture } from './textures.js';
import { addPolyRoof } from './arch-core.js';
import {
  createPerson, sitPose, boxMesh, cylMesh, sphMesh, stdMat, makeUmbrellaCanopy, makeBasket,
} from './life-people.js';

const V3 = THREE.Vector3;

/* ------------------------------------------------------------------ */
/*  Hull builder — parametric U-shaped hull with upturned ends          */
/* ------------------------------------------------------------------ */

function hullProfile(L, W, depth, rise) {
  const halfW = (t) => {
    const s = Math.sin(Math.PI * clamp(t, 0.0001, 0.9999));
    return (W / 2) * Math.pow(s, 0.44) * (0.78 + 0.22 * s);
  };
  const sheer = (t) => 0.075 + rise * Math.pow(Math.abs(2 * t - 1), 2.15);
  return { halfW, sheer, L, W, depth };
}

function buildHull({ L, W, depth, color, gunwale, rise = 0.19, radial = 9, stations = 22 }) {
  const g = new THREE.Group();
  const prof = hullProfile(L, W, depth, rise);
  const { halfW, sheer } = prof;
  const pos = [], uv = [], idx = [];
  for (let i = 0; i <= stations; i++) {
    const t = i / stations;
    const z = (t - 0.5) * L;
    const hw = Math.max(0.014, halfW(t));
    const sy = sheer(t);
    for (let j = 0; j <= radial; j++) {
      const th = -Math.PI / 2 + (Math.PI * j) / radial; // -π/2 (left rim) .. +π/2 (right rim) via -Y? see below
      // x = hw * sin(th), y = sy - (sy + depth) * cos(th): bottom at th=0
      const x = hw * Math.sin(th);
      const y = sy - (sy + depth) * Math.cos(th);
      pos.push(x, y, z);
      uv.push(j / radial, t * 3.0);
    }
  }
  for (let i = 0; i < stations; i++) {
    for (let j = 0; j < radial; j++) {
      const a = i * (radial + 1) + j;
      const b = a + radial + 1;
      idx.push(a, a + 1, b, a + 1, b + 1, b);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const hull = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, roughness: 0.72, metalness: 0.04, side: THREE.DoubleSide }));
  hull.castShadow = true;
  hull.receiveShadow = true;
  g.add(hull);

  // inner bulwark tint: slightly larger inner shell? keep single shell + deck strip
  // deck strip (dark planked floor) sitting just below the sheer line
  const dpos = [], duv = [], didx = [];
  const dSt = 16;
  for (let i = 0; i <= dSt; i++) {
    const t = 0.035 + (i / dSt) * 0.93;
    const z = (t - 0.5) * L;
    const hw = halfW(t) * 0.9;
    const y = Math.min(sheer(t) - 0.02, 0.068) + 0.003 * Math.sin(t * 20);
    dpos.push(-hw, y, z, hw, y, z);
    duv.push(0, t * 4, 1, t * 4);
    if (i < dSt) {
      const a = i * 2;
      didx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
  }
  const dgeo = new THREE.BufferGeometry();
  dgeo.setAttribute('position', new THREE.Float32BufferAttribute(dpos, 3));
  dgeo.setAttribute('uv', new THREE.Float32BufferAttribute(duv, 2));
  dgeo.setIndex(didx);
  dgeo.computeVertexNormals();
  const deck = new THREE.Mesh(dgeo, new THREE.MeshStandardMaterial({ color: '#3a2a1e', roughness: 0.85, side: THREE.DoubleSide }));
  deck.receiveShadow = true;
  g.add(deck);

  // gunwales (tubes hugging both rims) + painted stripe
  const gMat = stdMat(gunwale ?? '#33261b', { rough: 0.62 });
  for (const side of [-1, 1]) {
    const pts = [];
    for (let k = 0; k <= 8; k++) {
      const t = 0.02 + (k / 8) * 0.96;
      pts.push(new V3(side * halfW(t) * 1.0, sheer(t) + 0.012, (t - 0.5) * L));
    }
    const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal', 0.5);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 28, 0.034, 6, false), gMat);
    tube.castShadow = true;
    g.add(tube);
    // painted stripe under the gunwale
    const spts = [];
    for (let k = 0; k <= 6; k++) {
      const t = 0.08 + (k / 6) * 0.84;
      spts.push(new V3(side * (halfW(t) + 0.008), sheer(t) - 0.085, (t - 0.5) * L));
    }
    const sCurve = new THREE.CatmullRomCurve3(spts, false, 'centripetal', 0.5);
    const stripe = new THREE.Mesh(new THREE.TubeGeometry(sCurve, 20, 0.019, 5, false), stdMat(gunwale ?? '#bf5140', { rough: 0.6 }));
    g.add(stripe);
  }
  // stern and bow cap posts
  const postMat = stdMat('#2f231b', { rough: 0.7 });
  for (const [t, sgn] of [[0.03, -1], [0.97, 1]]) {
    const p = cylMesh(0.03, 0.045, 0.22, postMat, 0, sheer(t) + 0.1, (t - 0.5) * L, 6, false, true);
    g.add(p);
  }
  g.userData.prof = prof;
  return g;
}

function addWake(g, L, W, tex) {
  const geo = new THREE.PlaneGeometry(W * 2.35, L * 1.55);
  geo.rotateX(-Math.PI / 2);
  geo.rotateY(Math.PI);
  const mat = new THREE.MeshBasicMaterial({
    map: tex.clone(), color: '#f4efe2', transparent: true, opacity: 0.42, depthWrite: false,
    blending: THREE.NormalBlending, side: THREE.DoubleSide,
  });
  mat.map.needsUpdate = true;
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(0, -0.035, -L / 2 - L * 1.55 * 0.5 + 0.16);
  mesh.renderOrder = 5;
  mesh.name = 'wake';
  g.add(mesh);
  return mesh;
}

/* ------------------------------------------------------------------ */
/*  Boats                                                              */
/* ------------------------------------------------------------------ */

function makeSampan(ctx, weaveMat, wakeTex) {
  const g = new THREE.Group();
  g.name = 'boat-sampan';
  const L = 1.98, W = 0.7, deckY = 0.06;
  g.add(buildHull({ L, W, depth: 0.17, color: '#5d452f', gunwale: '#33261b', rise: 0.19 }));
  // woven awning
  const cMat = weaveMat;
  const canopy = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.29, 0.84, 16, 1, true, Math.PI / 2, Math.PI), cMat);
  canopy.geometry.rotateX(Math.PI / 2);
  canopy.position.set(0, 0.05, -0.28);
  canopy.castShadow = true;
  g.add(canopy);
  const ribMat = stdMat('#4a3524', { rough: 0.8 });
  for (const z of [-0.67, -0.46, -0.28, -0.1, 0.1]) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(0.296, 0.018, 5, 16, Math.PI), ribMat);
    rib.position.set(0, 0.05, z);
    g.add(rib);
  }
  // little stern shelf / basket
  g.add(boxMesh(0.34, 0.05, 0.26, stdMat('#6b4a2e', { rough: 0.82 }), 0, deckY + 0.02, -0.86, true));
  const fishBasket = makeBasket({ r: 0.1, h: 0.14, color: '#b98e52' });
  fishBasket.position.set(0.22, deckY + 0.01, -0.8);
  g.add(fishBasket);

  // fisher (seated, facing bow)
  const rig = createPerson({ height: 0.54, robe: '#6e7b6a', trim: '#3c4b46', accent: '#8a5a33', pants: '#463d35', hat: 'fisher', beard: true, sleeve: '#7c8977' });
  sitPose(rig);
  const s = rig.s;
  rig.group.position.set(0.02, deckY + 0.045 - 0.86 * s, 0.5);
  rig.group.rotation.y = 0.12;
  rig.armR.rotation.set(-0.95, 0, 0.22);
  rig.armL.rotation.set(-0.72, 0, -0.22);
  rig.head.rotation.x = 0.08;
  // fishing rod
  const rod = new THREE.Group();
  rod.position.set(0, -0.5, 0.04);
  rod.rotation.x = 1.86;
  const bamboo = stdMat('#8c6a3a', { rough: 0.7 });
  rod.add(cylMesh(0.011, 0.02, 2.55, bamboo, 0, 1.27, 0, 5, false, false));
  const line = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([new V3(0, 2.54, 0), new V3(0, 0.2, 0.22)]),
    new THREE.LineBasicMaterial({ color: '#efe8d6', transparent: true, opacity: 0.8 }),
  );
  rod.add(line);
  rig.armR.add(rod);
  g.add(rig.group);
  // bobber + tiny floats
  const bob = sphMesh(0.032, stdMat('#d9483c', { rough: 0.5, emissive: '#a02a1c', ei: 0.25 }), 0.24, 0.012, 1.08, 1, 1, 1, false, 7);
  bob.material.side = THREE.FrontSide;
  g.add(bob);

  // bow lamp on a short post
  g.add(cylMesh(0.022, 0.028, 0.42, stdMat('#33261b', { rough: 0.75 }), 0, 0.3, 0.84, 6, false, true));
  ctx.addLantern(g, { x: 0, y: 0.62, z: 0.84, scale: 0.3, color: 'warm', phase: 2.1, amp: 0.13 });
  const wake = addWake(g, L, W, wakeTex);
  return { group: g, L, W, wake, rigs: [rig], kind: 'sampan' };
}

function makeHuafang(ctx, wakeTex) {
  const g = new THREE.Group();
  g.name = 'boat-huafang';
  const L = 2.68, W = 0.9, deckY = 0.06;
  g.add(buildHull({ L, W, depth: 0.2, color: '#7c2f25', gunwale: '#3a1714', rise: 0.22 }));
  // gold sheer accent at the bow/stern posts
  const gold = stdMat('#d6a649', { rough: 0.35, metal: 0.65 });
  for (const z of [-L / 2 + 0.06, L / 2 - 0.06]) g.add(sphMesh(0.05, gold, 0, 0.34, z, 1, 1, 1, false, 8));

  // cabin: low walls, carpet, four lacquer columns
  const red = stdMat('#8f3128', { rough: 0.5 });
  const darkRed = stdMat('#5e231d', { rough: 0.62 });
  g.add(boxMesh(0.62, 0.03, 0.94, stdMat('#b0463a', { rough: 0.86 }), 0, deckY + 0.02, -0.08, false));
  for (const sx of [-1, 1]) {
    g.add(boxMesh(0.035, 0.2, 0.9, darkRed, sx * 0.32, deckY + 0.115, -0.08, true));
    g.add(boxMesh(0.44, 0.026, 0.045, stdMat('#e8d6ae', { rough: 0.7 }), sx * 0.135, deckY + 0.21, -0.535, false));
    g.add(boxMesh(0.44, 0.026, 0.045, stdMat('#e8d6ae', { rough: 0.7 }), sx * 0.135, deckY + 0.21, 0.375, false));
  }
  g.add(boxMesh(0.66, 0.2, 0.035, darkRed, 0, deckY + 0.115, -0.54, true));
  // rear lattice window panel
  g.add(boxMesh(0.56, 0.3, 0.03, stdMat('#3a1c17', { rough: 0.7 }), 0, deckY + 0.5, -0.54, false));
  for (let i = -2; i <= 2; i++) g.add(boxMesh(0.03, 0.3, 0.04, stdMat('#d6a649', { rough: 0.45, metal: 0.5 }), i * 0.1, deckY + 0.5, -0.545, false));
  for (let i = -1; i <= 1; i++) g.add(boxMesh(0.56, 0.028, 0.04, stdMat('#d6a649', { rough: 0.45, metal: 0.5 }), 0, deckY + 0.5 + i * 0.1, -0.545, false));

  // columns
  const postH = 0.74;
  for (const sx of [-1, 1]) for (const z of [-0.52, 0.36]) {
    g.add(cylMesh(0.028, 0.034, postH, red, sx * 0.31, deckY + postH / 2, z, 7, false, true));
    g.add(cylMesh(0.04, 0.04, 0.04, gold, sx * 0.31, deckY + postH - 0.02, z, 7, false, false));
  }
  // eave beams
  for (const sx of [-1, 1]) g.add(boxMesh(0.05, 0.065, 1.16, red, sx * 0.31, deckY + postH, -0.08, true));
  for (const z of [-0.52, 0.36]) g.add(boxMesh(0.7, 0.07, 0.055, red, 0, deckY + postH, z, true));

  // roof (4-sided, purple-gold tiles), rotated 45° so flats face bow/stern/sides
  const roofY = deckY + postH + 0.02;
  addPolyRoof(ctx, g, {
    sides: 4, radius: 0.7, rise: 0.33, upturn: 0.2, rotation: Math.PI / 4, y: roofY,
    material: ctx.mats.roofPlum, trimMaterial: gold, trimRadius: 0.03, ridgeRadius: 0.028, curl: 0.15,
    name: 'huafang-roof',
  });

  // two little swinging lanterns at the front eave
  ctx.addLantern(g, { x: -0.43, y: roofY + 0.02, z: 0.35, scale: 0.3, color: 'red', phase: 0.4, amp: 0.14 });
  ctx.addLantern(g, { x: 0.43, y: roofY + 0.02, z: 0.35, scale: 0.3, color: 'red', phase: 2.2, amp: 0.14 });

  // passengers: a pipa player and a listener with a fan
  const rigs = [];
  const sA = 0.5 / 1.72;
  const lady = createPerson({ height: 0.5, robe: '#e8c07c', trim: '#8c3f46', accent: '#b8432f', female: true, hat: 'bun', sleeve: '#f2d49c', pants: '#b88a62' });
  sitPose(lady);
  lady.group.position.set(0.06, deckY + 0.06 - 0.86 * sA, 0.1);
  lady.armL.rotation.set(-1.15, 0, 0.15);
  lady.armR.rotation.set(-1.0, 0, -0.3);
  lady.head.rotation.z = 0.08;
  // pipa
  const pipa = new THREE.Group();
  pipa.position.set(-0.1, 1.02, 0.22);
  pipa.rotation.set(-0.42, 0.25, 0.55);
  const wood = stdMat('#8a5a34', { rough: 0.55 });
  pipa.add(sphMesh(0.115, wood, 0, 0, 0, 0.95, 1.35, 0.34, false, 9));
  pipa.add(boxMesh(0.05, 0.42, 0.03, wood, 0, 0.36, 0, false));
  pipa.add(boxMesh(0.085, 0.075, 0.035, wood, 0, 0.6, -0.01, false));
  for (const sx of [-0.018, 0, 0.018]) pipa.add(boxMesh(0.006, 0.66, 0.006, stdMat('#f2ead9', { rough: 0.6 }), sx, 0.2, 0.045, false));
  for (const yy of [-0.08, 0.26, 0.34, 0.42]) pipa.add(boxMesh(0.06, 0.012, 0.03, stdMat('#3a2a1e', { rough: 0.7 }), 0, yy, 0.05, false));
  lady.body.add(pipa);
  rigs.push(lady);

  const gent = createPerson({ height: 0.52, robe: '#4c708c', trim: '#e4d6b6', accent: '#d6a649', hat: 'scholar', sleeve: '#5d84a3', pants: '#39434d' });
  sitPose(gent);
  gent.group.position.set(0.1, deckY + 0.06 - 0.86 * (0.52 / 1.72), -0.3);
  gent.armR.rotation.set(-1.2, 0, 0.3);
  gent.armL.rotation.set(-0.85, 0, -0.2);
  // folding fan in hand
  const fanGroup = new THREE.Group();
  fanGroup.position.set(0, -0.5, 0.05);
  fanGroup.rotation.x = 1.25;
  const fanMat = stdMat('#f6edd6', { rough: 0.72, ds: true });
  const fanLeaf = new THREE.Mesh(new THREE.CircleGeometry(0.2, 12, Math.PI * 0.15, Math.PI * 0.7), fanMat);
  fanLeaf.position.set(0, 0.02, 0);
  fanGroup.add(fanLeaf);
  gent.armR.add(fanGroup);
  rigs.push(gent);

  // boatman with yuloh oar
  const man = createPerson({ height: 0.56, robe: '#5c6a5c', trim: '#2e3a36', accent: '#c9a25c', hat: 'straw', sleeve: '#6b7a6b', pants: '#3f4038' });
  man.group.position.set(0.0, deckY + 0.005, -0.98);
  man.legL.rotation.z = -0.09; man.legR.rotation.z = 0.09;
  g.add(man.group);
  rigs.push(man);

  // yuloh oar pivoting on the stern
  const oar = new THREE.Group();
  oar.position.set(0.3, 0.55, -1.16);
  oar.rotation.x = -0.5;
  oar.add(cylMesh(0.02, 0.028, 1.35, stdMat('#6e4c2c', { rough: 0.8 }), 0, -0.62, 0, 6, false, true));
  oar.add(boxMesh(0.1, 0.36, 0.022, stdMat('#7a5732', { rough: 0.78 }), 0, -1.36, 0, true));
  g.add(oar);

  const wake = addWake(g, L, W, wakeTex);
  return { group: g, L, W, wake, rigs, kind: 'huafang', oar, man };
}

function makeLotusSkiff(ctx, wakeTex) {
  const g = new THREE.Group();
  g.name = 'boat-skiff';
  const L = 1.82, W = 0.64, deckY = 0.06;
  g.add(buildHull({ L, W, depth: 0.16, color: '#8a6b48', gunwale: '#5a422a', rise: 0.165 }));
  // ornamental red ribbon on the bow
  g.add(new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.016, 5, 10), stdMat('#c9483a', { rough: 0.6 })));
  g.children[g.children.length - 1].position.set(0, 0.3, L / 2 - 0.04);
  g.children[g.children.length - 1].rotation.y = Math.PI / 2;

  // lotus basket at the bow
  const basket = makeBasket({ r: 0.13, h: 0.17, color: '#c9a25c' });
  basket.position.set(0.02, deckY + 0.01, 0.56);
  g.add(basket);
  const lotusMat = stdMat('#ffb3c8', { rough: 0.6, emissive: '#ff7fa4', ei: 0.12 });
  const leafMat = stdMat('#4f8f48', { rough: 0.72 });
  const rnd = mulberry32(71);
  for (let i = 0; i < 5; i++) {
    const a = rnd() * TAU, rr = rnd() * 0.07;
    const px = 0.02 + Math.cos(a) * rr, pz = 0.56 + Math.sin(a) * rr, py = deckY + 0.13 + rnd() * 0.05;
    const flower = new THREE.Group();
    flower.position.set(px, py, pz);
    for (let k = 0; k < 5; k++) {
      const petal = sphMesh(0.034, lotusMat, 0, 0, 0, 0.6, 1.5, 0.5, false, 6);
      petal.position.set(Math.cos((k / 5) * TAU) * 0.035, 0.02, Math.sin((k / 5) * TAU) * 0.035);
      petal.rotation.z = -Math.cos((k / 5) * TAU) * 0.7;
      petal.rotation.x = Math.sin((k / 5) * TAU) * 0.7;
      flower.add(petal);
    }
    flower.add(sphMesh(0.022, stdMat('#ffd857', { rough: 0.6 }), 0, 0.025, 0, 1, 0.8, 1, false, 6));
    g.add(flower);
    if (i < 2) {
      const pad = new THREE.Mesh(new THREE.CircleGeometry(0.085, 12, 0.3, TAU - 0.5), leafMat);
      pad.rotation.x = -Math.PI / 2;
      pad.position.set(0.0 + (i ? 0.1 : -0.1), deckY + 0.115, 0.5 + i * 0.08);
      g.add(pad);
    }
  }

  // boatgirl under an oil-paper umbrella
  const s = 0.52 / 1.72;
  const lady = createPerson({ height: 0.52, robe: '#f2c3cd', trim: '#b4536b', accent: '#8c3f55', female: true, hat: 'bun', sleeve: '#ffe3ea', pants: '#c98592' });
  sitPose(lady);
  lady.group.position.set(0.03, deckY + 0.045 - 0.86 * s, 0.02);
  lady.armR.rotation.set(-2.45, 0, 0.28);
  lady.armL.rotation.set(-0.95, 0, -0.25);
  lady.head.rotation.x = -0.06;
  g.add(lady.group);

  const umbrella = makeUmbrellaCanopy({ radius: 0.43, height: 0.2, color: '#e9a25d', trim: '#bf4a3a' });
  umbrella.position.set(0.17, 0.65, 0.11);
  umbrella.rotation.set(0.08, 0, -0.12);
  g.add(umbrella);

  // punter standing at the stern
  const man = createPerson({ height: 0.57, robe: '#4f7b86', trim: '#eadbb8', accent: '#d6a649', hat: 'straw', sleeve: '#5f8d98', pants: '#3f4748' });
  man.group.position.set(-0.02, deckY + 0.005, -0.66);
  man.legL.rotation.z = -0.1; man.legR.rotation.z = 0.1;
  g.add(man.group);

  const oar = new THREE.Group();
  oar.position.set(-0.26, 0.56, -0.78);
  oar.rotation.x = -0.46;
  oar.add(cylMesh(0.018, 0.024, 1.4, stdMat('#6e4c2c', { rough: 0.8 }), 0, -0.68, 0, 6, false, true));
  oar.add(boxMesh(0.085, 0.34, 0.02, stdMat('#7a5732', { rough: 0.78 }), 0, -1.42, 0, true));
  g.add(oar);

  // little stern lantern
  g.add(cylMesh(0.02, 0.025, 0.4, stdMat('#33261b', { rough: 0.75 }), 0.2, 0.28, -0.78, 6, false, true));
  ctx.addLantern(g, { x: 0.2, y: 0.6, z: -0.78, scale: 0.26, color: 'warm', phase: 4.4, amp: 0.13 });

  const wake = addWake(g, L, W, wakeTex);
  return { group: g, L, W, wake, rigs: [lady, man], kind: 'skiff', oar, man, umbrella, lady };
}

/* ------------------------------------------------------------------ */
/*  Fleet on the boat loop                                             */
/* ------------------------------------------------------------------ */

export function createBoats(ctx, { onRipple } = {}) {
  const group = new THREE.Group();
  group.name = 'boats';

  const loopPts = BOAT_LOOP.map(([x, z]) => new V3(x, 0, z));
  const loop = new THREE.CatmullRomCurve3(loopPts, true, 'centripetal', 0.5);
  loop.arcLengthDivisions = 900;
  const loopLen = loop.getLength();

  const weaveMat = new THREE.MeshStandardMaterial({
    map: makeWeaveTexture({ base: '#c99c5c', dark: '#7c5628', light: '#eed096' }),
    roughness: 0.86, metalness: 0, side: THREE.DoubleSide,
  });
  weaveMat.map.wrapS = weaveMat.map.wrapT = THREE.RepeatWrapping;
  weaveMat.map.repeat.set(2.2, 1.4);
  const wakeTex = makeWakeTexture();

  const defs = [
    { make: () => makeSampan(ctx, weaveMat, wakeTex), offset: 0.015, speed: 0.5, phase: 0.3 },
    { make: () => makeHuafang(ctx, wakeTex), offset: 0.37, speed: 0.44, phase: 2.1 },
    { make: () => makeLotusSkiff(ctx, wakeTex), offset: 0.69, speed: 0.54, phase: 4.0 },
  ];

  const boats = [];
  for (const d of defs) {
    const built = d.make();
    built.group.rotation.order = 'YXZ';
    group.add(built.group);
    boats.push({
      ...built, dist: d.offset * loopLen, speed: d.speed, phase: d.phase,
      rippleTimer: 0.2 + d.phase * 0.1, s: 0.5,
    });
  }

  const _p = new V3(), _t = new V3(), _stern = new V3();

  function update(time, dt, state) {
    for (const b of boats) {
      b.dist += b.speed * dt;
      const u = ((b.dist / loopLen) % 1 + 1) % 1;
      loop.getPointAt(u, _p);
      loop.getTangentAt(u, _t);
      const yaw = Math.atan2(_t.x, _t.z);
      const bob = Math.sin(time * 1.3 + b.phase) * 0.015;
      b.group.position.set(_p.x, WATER_LEVEL + bob, _p.z);
      b.group.rotation.y = yaw;
      b.group.rotation.x = Math.sin(time * 1.05 + b.phase * 1.6) * 0.028;
      b.group.rotation.z = Math.sin(time * 0.9 + b.phase * 2.1 + 0.4) * 0.04;

      // wake flicker
      if (b.wake) {
        b.wake.material.opacity = 0.34 + 0.1 * Math.sin(time * 2.2 + b.phase * 3.0);
        b.wake.material.color.setRGB(1.0, 0.96, 0.9);
      }

      // passengers & crew animation
      if (b.kind === 'huafang') {
        const sw = Math.sin(time * 1.4 + b.phase);
        if (b.oar) {
          b.oar.rotation.z = sw * 0.16;
          b.oar.rotation.x = -0.5 + Math.sin(time * 2.8 + b.phase) * 0.035;
        }
        if (b.man) {
          b.man.armR.rotation.set(-0.9 + sw * 0.24, 0, 0.34);
          b.man.armL.rotation.set(-1.05 - sw * 0.2, 0, -0.28);
          b.man.body.rotation.x = 0.08 + sw * 0.05;
          b.man.body.rotation.z = sw * 0.04;
        }
      } else if (b.kind === 'skiff') {
        const sw = Math.sin(time * 1.5 + b.phase + 0.6);
        if (b.oar) {
          b.oar.rotation.z = sw * 0.18;
          b.oar.rotation.x = -0.46 + Math.sin(time * 3.0 + b.phase) * 0.04;
        }
        if (b.man) {
          b.man.armR.rotation.set(-0.85 + sw * 0.24, 0, 0.3);
          b.man.armL.rotation.set(-1.0 - sw * 0.2, 0, -0.26);
          b.man.body.rotation.x = 0.07 + sw * 0.05;
          b.man.body.rotation.z = sw * 0.045;
        }
        if (b.umbrella) {
          b.umbrella.rotation.y = Math.sin(time * 0.55 + 0.4) * 0.35;
          b.umbrella.rotation.z = -0.12 + Math.sin(time * 0.9) * 0.035;
        }
        if (b.lady) {
          b.lady.head.rotation.y = Math.sin(time * 0.5 + 1.1) * 0.35;
          b.lady.head.rotation.z = Math.sin(time * 0.7) * 0.05;
        }
      } else if (b.kind === 'sampan' && b.rigs[0]) {
        const f = b.rigs[0];
        f.head.rotation.y = Math.sin(time * 0.45 + b.phase) * 0.16;
        f.armR.rotation.x = -0.95 + Math.sin(time * 0.8 + b.phase) * 0.035;
      }

      // gentle expanding stern ripples
      b.rippleTimer -= dt;
      if (b.rippleTimer <= 0) {
        b.rippleTimer = 0.62 + (b.phase % 0.3);
        if (onRipple) {
          _stern.copy(_p).addScaledVector(_t, -b.L * 0.42);
          onRipple(_stern.x, _stern.z, 0.3 + b.W * 0.35, 2.4, 0.32);
        }
      }
    }
  }

  return { group, boats, loop, loopLen, update };
}
