import * as THREE from 'three';
import {
  rng, rand, pick, chance, VX, HZ, bankX, BASE, TEX, MATS, GEO, std,
  box, sph, ico, cyl, cone, plane, hipRoof, gableRoof, railingMat, signMat, signTexture,
  makeLabel, sagTube, V3, taperedCylGeo,
} from './core.js';

export const FQ_COLORS = [0xe8a598, 0x7fb5ad, 0xe9c46a, 0xb49ad8, 0x93c48d, 0xe78fb3, 0xf2e3c1, 0xd97b54, 0x86a8c8, 0xe5d3a1, 0xd9e6dd, 0xc96f5a];
const GARDEN_COLORS = [0xf3ead8, 0xe3ecdf, 0xead9c6, 0xdbe5ee, 0xf2e2e0, 0xe9e4cf];
const TREME_COLORS = [0xe4572e, 0x2a9d8f, 0xe9c46a, 0xef476f, 0x5b8e7d, 0xf2a65a, 0x4d96ff];
const SHOP_NAMES = ['ANTIQUES', 'JAZZ RECORDS', 'CAFE', 'BOOKS', 'PRALINES', 'MARDI GRAS', 'GALLERY', 'VOODOO', 'COFFEE', 'FLORIST', 'HOTEL', 'BAR', 'BAKERY', 'MASKS', 'MUSIC'];

const _repMats = new Map();
function tiledMat(baseTex, color, repX, repY, rough = .95) {
  const key = baseTex.uuid + color + repX.toFixed(1) + repY.toFixed(1);
  if (_repMats.has(key)) return _repMats.get(key);
  const t = baseTex.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(Math.max(1, repX), Math.max(1, repY));
  const m = new THREE.MeshStandardMaterial({ map: t, color, roughness: rough });
  _repMats.set(key, m);
  return m;
}

// ---------- shared miniature builders ----------
export function makeLiveOak(parent, x, z, s = 1, R = null, mature = true) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rand(0, 6.28); parent.add(g);
  const trunkM = new THREE.Mesh(taperedCylGeo(0.2 * s, 0.42 * s, 8), MATS.trunk);
  trunkM.scale.y = 2.1 * s; trunkM.position.y = 1.05 * s; trunkM.castShadow = true; trunkM.receiveShadow = true; g.add(trunkM);
  for (let i = 0; i < 3; i++) {
    const br = new THREE.Mesh(taperedCylGeo(0.07 * s, 0.16 * s, 7), MATS.trunk);
    br.scale.y = 1.7 * s;
    const a = (i / 3) * Math.PI * 2 + rand(-.3, .3);
    br.position.set(Math.cos(a) * 0.55 * s, 2.3 * s, Math.sin(a) * 0.55 * s);
    br.rotation.set(Math.sin(a) * 0.75, 0, -Math.cos(a) * 0.75);
    br.castShadow = true; g.add(br);
  }
  const crown = new THREE.Group(); crown.position.y = 3.1 * s; g.add(crown);
  const leaves = [MATS.leafA, MATS.leafB, MATS.leafC];
  ico(crown, pick(leaves), 0, 0.5 * s, 0, 3.1 * s, { sy: .62 });
  ico(crown, pick(leaves), 1.5 * s, 0.15 * s, 0.4 * s, 2.2 * s, { sy: .6 });
  ico(crown, pick(leaves), -1.4 * s, 0.2 * s, -0.5 * s, 2.3 * s, { sy: .6 });
  ico(crown, pick(leaves), 0.2 * s, 0.1 * s, 1.5 * s, 2.0 * s, { sy: .58 });
  if (mature) {
    for (let i = 0; i < 6; i++) {
      const a = rand(0, 6.28), rr = rand(1.2, 2.3) * s;
      const moss = cone(crown, MATS.moss, Math.cos(a) * rr, -0.75 * s, Math.sin(a) * rr, 0.16 * s, rand(1.1, 1.9) * s, { rz: Math.PI, cast: false });
      moss.scale.z = moss.scale.x * 0.5;
    }
  }
  if (R) R.swans.push({ obj: crown, phase: rand(0, 6.28), amp: 0.012 * s, speed: rand(.6, 1.1) });
  return g;
}
export function makePalm(parent, x, z, s = 1, R = null, lean = null) {
  const g = new THREE.Group(); g.position.set(x, 0, z); parent.add(g);
  const dir = lean ?? rand(0, 6.28);
  const up = new THREE.Vector3(0, 1, 0);
  let joint = new THREE.Vector3(0, 0, 0);
  const segLen = 1.12 * s;
  for (let i = 0; i < 4; i++) {
    const tilt = 0.06 + i * 0.13; // increasingly leaning segments
    const d = new THREE.Vector3(Math.cos(dir) * Math.sin(tilt), Math.cos(tilt), Math.sin(dir) * Math.sin(tilt));
    const next = joint.clone().addScaledVector(d, segLen);
    const seg = new THREE.Mesh(taperedCylGeo(Math.max(.07, 0.17 * s - i * 0.02), Math.max(.09, 0.21 * s - i * 0.02), 8), std(0x8a6f4d, { rough: 1 }));
    seg.scale.y = segLen * 1.02;
    seg.position.copy(joint).add(next).multiplyScalar(0.5);
    seg.quaternion.setFromUnitVectors(up, d);
    seg.castShadow = true; seg.receiveShadow = true; g.add(seg);
    joint = next;
  }
  const crown = new THREE.Group(); crown.position.copy(joint); g.add(crown);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + rand(-.2, .2);
    sph(crown, MATS.leafB, Math.cos(a) * 1.15 * s, 0.22 * s, Math.sin(a) * 1.15 * s, 2.4 * s, 0.15 * s, 0.52 * s, { ry: -a, rz: -0.34, cast: false });
  }
  sph(crown, std(0x7a5c33, { rough: 1 }), 0.25 * s, -0.2 * s, 0.1 * s, 0.42 * s, 0.42 * s, 0.42 * s, { cast: false });
  sph(crown, std(0x7a5c33, { rough: 1 }), -0.2 * s, -0.15 * s, -0.2 * s, 0.36 * s, 0.36 * s, 0.36 * s, { cast: false });
  if (R) R.swans.push({ obj: crown, phase: rand(0, 6.28), amp: 0.035, speed: rand(.8, 1.3), axis: 'z' });
  return g;
}
export function makeLamp(parent, x, z, R = null, { light = false, h = 3.6 } = {}) {
  const g = new THREE.Group(); g.position.set(x, 0, z); parent.add(g);
  cyl(g, MATS.ironDark, 0, h / 2, 0, 0.09, h, { cast: false });
  cyl(g, MATS.ironDark, 0, 0.35, 0, 0.2, 0.7, { cast: false });
  sph(g, MATS.lampGlobe, 0, h + 0.32, 0, 0.52, 0.62, 0.52, { cast: false });
  cone(g, MATS.ironDark, 0, h + 0.78, 0, 0.42, 0.4, { cast: false });
  sph(g, MATS.ironDark, 0, h + 1.02, 0, 0.16, 0.16, 0.16, { cast: false });
  if (light && R) {
    const pl = new THREE.PointLight(0xffc47e, 0, 17, 1.8);
    pl.position.set(0, h + 0.3, 0); g.add(pl); R.lampLights.push(pl);
  }
  return g;
}
const BEAD_MATS = [std(0x7b2d8e, { rough: .35, emissive: 0x3a1050, emissiveIntensity: .5 }), std(0x2e9e5b, { rough: .35, emissive: 0x0d3a20, emissiveIntensity: .5 }), std(0xe9b93c, { rough: .35, metal: .3, emissive: 0x4a3205, emissiveIntensity: .5 })];
export function makeGarland(parent, a, b, sag = 0.9) {
  const curve = sagTube(parent, MATS.ironDark, a, b, sag, 0.03);
  const pts = curve.getPoints(16);
  pts.forEach((p, i) => sph(parent, BEAD_MATS[i % 3], p.x, p.y - 0.08, p.z, 0.22, 0.22, 0.22, { cast: false }));
  return curve;
}
export function makeStreetSign(parent, x, z, ry, text, sub = null) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; parent.add(g);
  cyl(g, MATS.ironDark, 0, 1.7, 0, 0.06, 3.4, { cast: false });
  const m = signMat(text, { bg: '#173d2a', fg: '#f2ecd8', font: 46, sub });
  const p1 = plane(g, m, 0, 3.2, 0.04, 2.7, sub ? 0.85 : 0.55);
  const p2 = plane(g, m, 0, 3.2, -0.04, 2.7, sub ? 0.85 : 0.55, { ry: Math.PI });
  p1.castShadow = p2.castShadow = false;
  return g;
}

// ---------- generic row-house builder (local: front faces +Z) ----------
const SHUTTER_TRIM = [0x2f4f3e, 0xe8dcc2, 0x27404e, 0x5a2d20];
function makeBuilding(district, corner = false) {
  const g = new THREE.Group();
  let w, d, floors, bodyMat, raised = 0, floorH = 2.9, groundH = 3.1, roofH = 1.7;
  const mansion = district === 'garden' && chance(.55);
  if (district === 'garden') {
    w = mansion ? rand(8.5, 11) : rand(6.5, 8.5); d = mansion ? rand(6.5, 8) : rand(5.5, 7);
    floors = mansion ? 2 : (chance(.6) ? 2 : 1); raised = mansion ? 1.0 : 0.6;
    bodyMat = chance(.25) ? MATS.brick : std(pick(GARDEN_COLORS));
  } else if (district === 'tremé' || district === 'shotgun') {
    w = rand(4.4, 5.6); d = rand(5.2, 6.2); floors = 1; raised = 0.85; groundH = 2.9;
    bodyMat = std(pick(TREME_COLORS));
  } else if (district === 'canal') {
    w = rand(7.5, 10); d = rand(5.5, 6.5); floors = 4 + Math.floor(rand(0, 2)); groundH = 3.4; floorH = 3.0;
    bodyMat = chance(.4) ? MATS.brick : std(pick([0xcbb59b, 0xb8a88e, 0x9c8b74, 0xc4b49a]));
  } else if (district === 'marigny') {
    w = rand(5, 7); d = rand(5, 6); floors = chance(.55) ? 1 : 2; raised = 0.6;
    bodyMat = std(pick(FQ_COLORS));
  } else { // french quarter
    w = rand(6.2, 8.6); d = rand(4.6, 5.8); floors = chance(.3) ? 3 : 2;
    bodyMat = chance(.18) ? MATS.brick : std(pick(FQ_COLORS));
  }
  const trim = std(pick(SHUTTER_TRIM));
  const wallH = groundH + (floors - 1) * floorH;
  const topY = raised + wallH;
  // raised plinth / piers
  if (raised > 0.3) box(g, std(0x8d8375), 0, raised / 2, 0, w * .96, raised, d * .96, { cast: false });
  const body = box(g, bodyMat, 0, raised + wallH / 2, 0, w, wallH, d);
  body.castShadow = true;
  // cornice bands
  box(g, MATS.cream, 0, topY - 0.12, 0, w + .28, .3, d + .28, { cast: false });
  if (floors > 1) box(g, MATS.cream, 0, raised + groundH - 0.08, 0, w + .16, .22, d + .16, { cast: false });
  const fz = d / 2;
  // ---- ground floor ----
  const bays = district === 'tremé' || district === 'shotgun' ? 2 : (mansion ? 3 : (w > 7.5 ? 3 : 2));
  const bayX = [];
  for (let i = 0; i < bays; i++) bayX.push(bays === 1 ? 0 : -w / 2 + (w / (bays)) * (i + .5) + (bays > 1 ? (w / bays) * 0 : 0));
  if (bays === 2) { bayX[0] = -w * .28; bayX[1] = w * .28; }
  if (bays === 3) { bayX[0] = -w * .33; bayX[1] = 0; bayX[2] = w * .33; }
  const commercial = (district === 'fq' || district === 'canal') && chance(.4);
  const doorBay = Math.floor(rand(0, bays));
  bayX.forEach((bx, i) => {
    if (i === doorBay && district !== 'canal') {
      plane(g, new THREE.MeshStandardMaterial({ map: TEX.door, roughness: .7 }), bx, raised + 1.45, fz + .03, 1.25, 2.9, { cast: false });
      box(g, MATS.sidewalk, bx, raised + .12, fz + .55, 1.6, .24, 1.0, { cast: false });
    } else if (commercial && i === 1 % bays) {
      plane(g, MATS.shopTex, bx, raised + 1.5, fz + .03, Math.min(3.4, (w / bays) * 1.8), 2.4, { cast: false });
    } else {
      plane(g, chance(.35) ? MATS.winLitTex : MATS.winDarkTex, bx, raised + 1.65, fz + .03, 1.15, 2.2, { cast: false });
    }
  });
  if (commercial) {
    const awnMat = new THREE.MeshStandardMaterial({ map: (() => { const t = TEX.cobble; return t; })(), color: 0xffffff, roughness: .9 });
    void awnMat;
    const stripes = pick([['#7d2e3a', '#f0e6d2'], ['#1d4e4a', '#f0e6d2'], ['#27436e', '#e8dcc2'], ['#8a5a1e', '#f5ecd8']]);
    const at = new THREE.MeshStandardMaterial({ map: (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 32; const x = c.getContext('2d'); for (let s = 0; s < 8; s++) { x.fillStyle = s % 2 ? stripes[0] : stripes[1]; x.fillRect(s * 16, 0, 16, 32); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.repeat.set(3, 1); return t; })(), roughness: .9, side: THREE.DoubleSide });
    const awn = plane(g, at, 0, raised + 3.0, fz + .85, w * .88, 1.7, { rx: -0.62, cast: false });
    awn.castShadow = false;
    const sign = plane(g, signMat(pick(SHOP_NAMES), { bg: pick(['#2b2118', '#173d2a', '#3a1d2e', '#1d2c46']), font: 40 }), 0, raised + 3.55, fz + .05, Math.min(4.6, w * .7), .8, { cast: false });
    sign.castShadow = false;
  }
  // ---- upper floors ----
  for (let f = 1; f < floors; f++) {
    const cy = raised + groundH + (f - 1) * floorH + floorH * .55;
    bayX.forEach((bx) => {
      plane(g, chance(.38) ? MATS.winLitTex : MATS.winDarkTex, bx, cy, fz + .03, 1.1, 2.1, { cast: false });
    });
    // cast-iron balcony (French Quarter galleries)
    if ((district === 'fq' || district === 'marigny' || district === 'canal') && (f === 1 || chance(.6))) {
      const bw = Math.min(w - .5, bays * 2.1);
      const by = raised + groundH + (f - 1) * floorH;
      box(g, trim, 0, by + .02, fz + .68, bw, .16, 1.35, { cast: false });
      plane(g, railingMat, 0, by + .58, fz + 1.32, bw, .95, { cast: false });
      plane(g, railingMat, -bw / 2, by + .58, fz + .68, 1.3, .95, { ry: Math.PI / 2, cast: false });
      plane(g, railingMat, bw / 2, by + .58, fz + .68, 1.3, .95, { ry: Math.PI / 2, cast: false });
      if (f === 1) {
        cyl(g, trim, -bw / 2 + .15, by / 2 + raised * .0, fz + 1.2, .06, by, { cast: false });
        cyl(g, trim, bw / 2 - .15, by / 2, fz + 1.2, .06, by, { cast: false });
      }
      // planters
      for (let p = 0; p < 3; p++) sph(g, MATS.leafB, -bw / 2 + (p + .5) * (bw / 3), by + .28, fz + 1.28, .55, .4, .4, { cast: false });
    }
  }
  // rear windows so backs of houses are not blank from the next street
  plane(g, chance(.4) ? MATS.winLitTex : MATS.winDarkTex, -w * .22, raised + 1.65, -fz - .03, 1.1, 2.0, { ry: Math.PI, cast: false });
  if (floors > 1) plane(g, MATS.winDarkTex, w * .22, raised + groundH + 1.5, -fz - .03, 1.1, 2.0, { ry: Math.PI, cast: false });
  // side windows on both party walls (read well from crossing streets)
  const sideLevels = [raised + groundH * .55];
  for (let f = 1; f < floors; f++) sideLevels.push(raised + groundH + (f - 1) * floorH + floorH * .55);
  sideLevels.forEach((cy) => {
    plane(g, chance(.35) ? MATS.winLitTex : MATS.winDarkTex, w / 2 + .03, cy, 0, 1.05, 1.9, { ry: Math.PI / 2, cast: false });
    plane(g, chance(.35) ? MATS.winLitTex : MATS.winDarkTex, -w / 2 - .03, cy, 0, 1.05, 1.9, { ry: -Math.PI / 2, cast: false });
  });
  // ---- porches ----
  if (district === 'tremé' || district === 'shotgun') {
    box(g, std(0x8a6f4d), 0, raised, fz + .95, w + .3, .18, 1.9, { cast: false });
    cyl(g, MATS.cream, -w / 2 + .2, raised + 1.25, fz + 1.75, .09, 2.5, { cast: false });
    cyl(g, MATS.cream, w / 2 - .2, raised + 1.25, fz + 1.75, .09, 2.5, { cast: false });
    box(g, bodyMat, 0, raised + 2.65, fz + .95, w + .55, .14, 2.2, { rx: 0.2, cast: false });
    plane(g, railingMat, -w * .2, raised + .55, fz + 1.82, w * .5, .8, { cast: false });
    box(g, MATS.sidewalk, 0, raised / 2, fz + 1.5, 1.7, raised, 1.1, { cast: false });
    // gingerbread gable dot
    cyl(g, MATS.cream, 0, raised + groundH - .45, fz + .06, .3, .1, { rx: Math.PI / 2, cast: false });
  }
  if (district === 'garden' && mansion) {
    box(g, MATS.sidewalk, 0, raised + .05, fz + 1.4, w * .92, .2, 2.8, { cast: false });
    for (let i = 0; i < 4; i++) cyl(g, MATS.cream, -w * .42 + i * (w * .28), raised + 1.75, fz + 2.55, .17, 3.5, { cast: false });
    box(g, MATS.cream, 0, raised + 3.6, fz + 1.4, w * .96, .4, 3.1, { cast: false });
    gableRoof(g, MATS.cream, 0, raised + 3.8, fz + 2.55, w * .9, 1.0, .45);
  }
  // ---- roofs ----
  const roofMat = district === 'fq' && chance(.35) ? new THREE.MeshStandardMaterial({ map: TEX.roofTile, color: 0xcbb29a, roughness: .9 }) : pick([MATS.slate, MATS.slateDark, std(0x6b4a3a)]);
  if (district === 'tremé' || district === 'shotgun' || district === 'marigny') {
    roofH = rand(1.5, 2.1);
    gableRoof(g, roofMat, 0, topY, 0, w + .7, roofH, d + .7);
  } else if (district === 'canal') {
    box(g, MATS.slateDark, 0, topY + .18, 0, w + .3, .36, d + .3, { cast: false });
    box(g, std(0x9a938a), rand(-w / 4, w / 4), topY + .7, rand(-d / 4, d / 4), 1.6, .8, 1.4, { cast: false });
    cyl(g, std(0x8a4a38), w * .3, topY + .8, 0, .3, 1.2, { cast: false });
  } else {
    roofH = mansion ? rand(2.2, 2.9) : rand(1.5, 2.2);
    hipRoof(g, roofMat, 0, topY + roofH / 2, 0, w + .8, roofH, d + .8);
    if (mansion && chance(.7)) { // dormer on front slope
      box(g, MATS.cream, 0, topY + roofH * .32, fz + .15, 1.0, 1.1, .8, { cast: false });
      gableRoof(g, roofMat, 0, topY + roofH * .32 + .55, fz + .15, 1.3, .6, 1.0);
    }
  }
  if (chance(.5)) box(g, std(0xa05a44), rand(-w / 3, w / 3), topY + roofH * .55, rand(-d / 4, d / 4), .55, 1.3, .55, { cast: false });
  // (side windows already added on both walls above)
  return { group: g, w, d, topY };
}

const VX_HALF = [3.6, 3.1, 3.1, 3.1, 3.1, 3.6];
const HZ_HALF = [4.6, 3.1, 3.1, 3.1, 3.1, 3.1];

function buildBlock(parent, R, col, row, x1, x2, z1, z2, district, skip = {}) {
  const W = x2 - x1, D = z2 - z1;
  const cx = (x1 + x2) / 2, cz = (z1 + z2) / 2;
  const g = new THREE.Group(); parent.add(g);
  // courtyard grass is the base top; add a path cross + shrubs/fountain
  plane(g, MATS.sidewalk, cx, 0.045, cz, Math.max(1.2, W - 9), 1.6, { rx: -Math.PI / 2, cast: false, recv: true });
  plane(g, MATS.sidewalk, cx, 0.05, cz, 1.6, Math.max(1.2, D - 9), { rx: -Math.PI / 2, cast: false });
  if (district === 'fq' && chance(.5)) {
    cyl(g, std(0xb9ac94), cx, .35, cz, 1.5, .7, { cast: false });
    const wt = cyl(g, MATS.water, cx, .68, cz, 1.25, .08, { cast: false });
    R.updaters.push((dt, t) => { wt.position.y = .68 + Math.sin(t * 2 + cx) * .02; });
    sph(g, MATS.leafB, cx + 2.6, .5, cz + 1.8, 1.1, .8, 1.1, { cast: false });
    sph(g, MATS.leafA, cx - 2.4, .45, cz - 2, 1, .75, 1, { cast: false });
  } else {
    sph(g, MATS.leafB, cx + rand(-2, 2), .5, cz + rand(-2, 2), 1.2, .85, 1.2, { cast: false });
    if (chance(district === 'garden' ? 1 : .6)) makeLiveOak(g, cx + rand(-2.5, 2.5), cz + rand(-2.5, 2.5), rand(.7, 1), R, false);
    if (district === 'garden') sph(g, MATS.leafA, cx + rand(-3, 3), .55, cz + rand(-3, 3), 1.5, 1, 1.5, { cast: false });
  }

  const place = (b, x, z, ry, setback) => {
    b.group.position.set(x, 0, z); b.group.rotation.y = ry; g.add(b.group);
    if (district === 'garden') {
      // front lawn path + low hedge
      const dir = V3(Math.sin(ry), 0, Math.cos(ry));
      const px = x + dir.x * (b.d / 2 + setback / 2), pz = z + dir.z * (b.d / 2 + setback / 2);
      plane(g, MATS.sidewalk, px, 0.055, pz, 1.6, setback, { rx: -Math.PI / 2, ry: -ry, cast: false });
      sph(g, MATS.leafC, x + dir.x * (b.d / 2 + .5) - Math.cos(ry) * (b.w / 2 - .6), .4, z + dir.z * (b.d / 2 + .5) + Math.sin(ry) * (b.w / 2 - .6), 1.1, .7, 1.1, { cast: false });
      sph(g, MATS.leafC, x + dir.x * (b.d / 2 + .5) + Math.cos(ry) * (b.w / 2 - .6), .4, z + dir.z * (b.d / 2 + .5) - Math.sin(ry) * (b.w / 2 - .6), 1.1, .7, 1.1, { cast: false });
    }
  };
  const setback = district === 'garden' ? rand(1.6, 2.6) : 0.15;
  const edges = [
    { name: 'north', from: x1, to: x2, fixed: z1, horiz: true, ry: Math.PI, inward: 1 },
    { name: 'south', from: x1, to: x2, fixed: z2, horiz: true, ry: 0, inward: -1 },
    { name: 'west', from: z1, to: z2, fixed: x1, horiz: false, ry: -Math.PI / 2, inward: 1 },
    { name: 'east', from: z1, to: z2, fixed: x2, horiz: false, ry: Math.PI / 2, inward: -1 },
  ];
  for (const e of edges) {
    if (skip[e.name]) continue;
    let cursor = e.from + 0.3;
    const end = e.to - 0.4;
    // side edges stop short of corners already occupied by north/south rows
    const s0 = e.horiz ? cursor : e.from + 5.2;
    const s1 = e.horiz ? end : e.to - 5.2;
    cursor = s0;
    let guard = 0;
    while (cursor < s1 - 3.4 && guard++ < 8) {
      const b = makeBuilding(district, cursor < s0 + 1 || cursor > s1 - 8);
      const mid = cursor + b.w / 2;
      if (mid > s1 - b.w / 2 + .6) break;
      if (e.horiz) place(b, mid, e.fixed + e.inward * (b.d / 2 + setback) * (e.name === 'north' ? 1 : 1) * (e.name === 'north' ? 1 : -1) * -1 * (e.name === 'north' ? -1 : 1), e.ry, setback);
      // NOTE: position corrected below for clarity
      if (e.horiz) {
        const zz = e.name === 'north' ? e.fixed + b.d / 2 + setback : e.fixed - b.d / 2 - setback;
        b.group.position.set(mid, 0, zz);
      } else {
        const xx = e.name === 'west' ? e.fixed + b.d / 2 + setback : e.fixed - b.d / 2 - setback;
        b.group.position.set(xx, 0, mid);
      }
      if (district === 'garden' && chance(.85)) {
        const tx = e.horiz ? mid + b.w / 2 + .8 : b.group.position.x;
        const tz = e.horiz ? b.group.position.z : mid + b.w / 2 + .8;
        ico(g, MATS.leafA, tx, 2.2, tz, 1.9, { sy: .7, cast: false });
        cyl(g, MATS.trunk, tx, 1, tz, .16, 2, { cast: false });
      }
      cursor += b.w + rand(.1, .5);
    }
  }
  return g;
}

// ---------- strip geometry following the river bank ----------
function bankStrip(parent, cols, mat, z0 = -56, z1 = 56, step = 4) {
  // cols: [{dx (from bankX), y}]
  const rows = [];
  for (let z = z0; z <= z1; z += step) rows.push(z);
  const verts = [], uvs = [], idx = [];
  rows.forEach((z, ri) => {
    cols.forEach((c, ci) => {
      verts.push(bankX(z) + c.dx, c.y, z);
      uvs.push(ci / (cols.length - 1) * (c.uRep || 1), z / 6);
    });
    if (ri > 0) {
      const a = (ri - 1) * cols.length, b = ri * cols.length;
      for (let i = 0; i < cols.length - 1; i++) {
        idx.push(a + i, b + i, a + i + 1, b + i, b + i + 1, a + i + 1);
      }
    }
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(idx); geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, mat);
  m.receiveShadow = true; m.castShadow = false;
  parent.add(m);
  return m;
}

export function buildCity(scene, R) {
  const world = new THREE.Group(); scene.add(world);
  R.swans = []; R.lampLights = [];

  // ----- wooden display plinth -----
  const plinth = box(world, new THREE.MeshStandardMaterial({ map: (() => { const t = TEX.wood.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(6, 1); return t; })(), color: 0x8a684c, roughness: .75 }), 0, -3.4, 0, BASE.w + 7, 5.6, BASE.d + 7);
  plinth.castShadow = false;
  box(world, std(0x4a3220, { rough: .7 }), 0, -6.4, 0, BASE.w + 11, 1.0, BASE.d + 11, { cast: false });
  // brass plaque on the south face
  const plaqueTex = signTexture('NEW ORLEANS', { bg: '#7d5f2c', fg: '#ffedb8', font: 52, sub: 'LOUISIANA  •  THE CRESCENT CITY  •  EST. 1718', border: '#e8c87a' });
  const plaque = new THREE.Mesh(new THREE.PlaneGeometry(30, 4.4), new THREE.MeshStandardMaterial({ map: plaqueTex, roughness: .35, metalness: .65 }));
  plaque.position.set(0, -3.3, (BASE.d + 7) / 2 + 0.06); world.add(plaque);
  // grassy model top
  const top = box(world, new THREE.MeshStandardMaterial({ map: (() => { const t = TEX.grass.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(26, 17); return t; })(), color: 0xa9c48c, roughness: 1 }), 0, -0.55, 0, BASE.w, 1.1, BASE.d, { cast: false });
  top.receiveShadow = true;
  // cut river face on the east side of the plinth
  box(world, MATS.water, BASE.w / 2 - .1, -1.2, 0, .5, 2.2, BASE.d, { cast: false });

  // ----- river, levee, promenade -----
  bankStrip(world, [{ dx: -0.5, y: 0.04 }, { dx: 38, y: 0.04, uRep: 6 }], MATS.water);
  const foamMat = new THREE.MeshStandardMaterial({ color: 0xeef4ea, roughness: .4, transparent: true, opacity: .5 });
  bankStrip(world, [{ dx: 0.1, y: 0.09 }, { dx: 2.1, y: 0.09 }], foamMat);
  bankStrip(world, [{ dx: -8.5, y: 0.12 }, { dx: -1.2, y: 0.02 }, { dx: 0.8, y: -0.55 }], new THREE.MeshStandardMaterial({ map: (() => { const t = TEX.grass.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 14); return t; })(), color: 0x9db87e, roughness: 1 }));
  bankStrip(world, [{ dx: -7.6, y: 0.16 }, { dx: -4.4, y: 0.16 }], tiledMat(TEX.sidewalk, 0xd8ccb2, 1, 16));
  // rocks + reeds along the bank
  for (let i = 0; i < 26; i++) {
    const z = rand(-52, 52);
    ico(world, std(0x8f8a80, { rough: 1, flat: true }), bankX(z) + rand(-.6, .8), -0.15, z, rand(.8, 1.7), { sy: .55, ry: rand(0, 3) });
  }
  for (let i = 0; i < 22; i++) {
    const z = rand(-52, 52), x = bankX(z) + rand(.4, 1.4);
    for (let b = 0; b < 4; b++) cone(world, MATS.leafA, x + rand(-.4, .4), .8, z + rand(-.5, .5), .09, rand(1.4, 2.2), { rx: rand(-.25, .25), cast: false });
  }

  // ----- streets -----
  const roadGroup = new THREE.Group(); world.add(roadGroup);
  const vHalf = VX_HALF, hHalf = HZ_HALF;
  VX.forEach((x, i) => {
    const w = vHalf[i] * 2, len = 104;
    box(roadGroup, tiledMat(TEX.sidewalk, 0xcfc2a8, w / 2.4, len / 2.4), x, 0.015, -1, w + 2.6, .07, len, { cast: false });
    box(roadGroup, tiledMat(TEX.asphalt, 0xd6dde3, w / 6, len / 6), x, 0.045, -1, w, .09, len, { cast: false });
  });
  HZ.forEach((z, j) => {
    const w = hHalf[j] * 2, len = 122, cx = -16;
    box(roadGroup, tiledMat(TEX.sidewalk, 0xcfc2a8, len / 2.4, w / 2.4), cx, 0.02, z, len, .07, w + 2.6, { cast: false });
    box(roadGroup, tiledMat(TEX.asphalt, 0xd6dde3, len / 6, w / 6), cx, 0.055, z, len, .09, w, { cast: false });
    if (j === 0) { // Canal St centre dashes + streetcar tracks
      for (let x = -72; x < 40; x += 6) box(roadGroup, MATS.cream, x, .11, z, 2.2, .03, .35, { cast: false });
    }
  });
  // streetcar rails on Canal + Decatur/Toulouse loop streets
  const railMat = std(0x777d82, { rough: .3, metal: .8 });
  [-1.1, 1.1].forEach((dz) => box(roadGroup, railMat, -16, .12, -40 + dz, 118, .04, .16, { cast: false }));
  [-1.1, 1.1].forEach((dx) => box(roadGroup, railMat, 36 + dx, .12, -1, .16, .04, 100, { cast: false }));
  [-1.1, 1.1].forEach((dz) => box(roadGroup, railMat, -16, .12, 11 + dz, 118, .04, .16, { cast: false }));
  [-1.1, 1.1].forEach((dx) => box(roadGroup, railMat, -45 + dx, .12, -1, .16, .04, 70, { cast: false }));
  // cobbled Bourbon St
  box(roadGroup, tiledMat(TEX.cobble, 0xb5aea2, 2, 30), -28, .1, 4, 5.4, .06, 84, { cast: false });
  // crosswalks at major junctions
  const cwMat = std(0xe8e2d2, { rough: .8 });
  const crosswalk = (x, z) => {
    for (let i = -2; i <= 2; i++) {
      box(roadGroup, cwMat, x + i * 1.5, .115, z - 5.6, .8, .03, 2.4, { cast: false });
      box(roadGroup, cwMat, x + i * 1.5, .115, z + 5.6, .8, .03, 2.4, { cast: false });
      box(roadGroup, cwMat, x - 5.6, .115, z + i * 1.5, 2.4, .03, .8, { cast: false });
      box(roadGroup, cwMat, x + 5.6, .115, z + i * 1.5, 2.4, .03, .8, { cast: false });
    }
  };
  crosswalk(-11, -40); crosswalk(6, -23); crosswalk(-28, -40); crosswalk(36, -23); crosswalk(-45, -40);

  // ----- city blocks -----
  const cityGroup = new THREE.Group(); world.add(cityGroup);
  const specials = new Set(['4,1', '0,0']);
  for (let c = 0; c < VX.length - 1; c++) {
    for (let r = 0; r < HZ.length - 1; r++) {
      if (specials.has(c + ',' + r) && !(c === 4 && r === 1)) {
        if (c === 0 && r === 0) continue; // Congo Square built in landmarks
      }
      if (c === 4 && r === 1) continue; // Jackson Square
      const x1 = VX[c] + vHalf[c] + 1.4, x2 = VX[c + 1] - vHalf[c + 1] - 1.4;
      const z1 = HZ[r] + hHalf[r] + 1.4, z2 = HZ[r + 1] - hHalf[r + 1] - 1.4;
      const cx = (x1 + x2) / 2, cz = (z1 + z2) / 2;
      let district = 'fq';
      if (cx < -28 && cz < -23) district = 'tremé';
      else if (cx < -20 && cz > -6) district = 'garden';
      else if (c === 4 && cz > 11) district = 'marigny';
      if (r === 0 && cz < -23) district = district === 'fq' ? 'canal' : district;
      const skip = {};
      if (c === 4 && r === 0) { skip.south = true; skip.east = true; }
      if (c === 4 && r === 2) { skip.north = true; skip.east = true; }
      buildBlock(cityGroup, R, c, r, x1, x2, z1, z2, district, skip);
    }
  }
  // north strip above Canal: downtown/Tremé fronts facing Canal
  for (let x = -72; x < 34; x += rand(7, 9.5)) {
    const b = makeBuilding(x < -28 ? 'tremé' : 'canal', false);
    b.group.position.set(x + b.w / 2, 0, -44.8 - b.d / 2 - .4);
    b.group.rotation.y = Math.PI; // face south to Canal (front +Z rotated to -Z?) -> corrected below
    b.group.rotation.y = 0; // front +Z = south toward Canal
    cityGroup.add(b.group);
  }
  // south strip below Bienville: low cottages facing north
  for (let x = -70; x < 30; x += rand(6.5, 9)) {
    const b = makeBuilding(chance(.5) ? 'marigny' : 'fq', false);
    b.group.position.set(x + b.w / 2, 0, 49.4 - b.d / 2);
    b.group.rotation.y = Math.PI; // face north (-Z)
    cityGroup.add(b.group);
  }

  // ----- street trees (oaks inland, palms toward the river) -----
  VX.forEach((x, i) => {
    for (let z = -48; z < 48; z += rand(9, 14)) {
      if (HZ.some((hz) => Math.abs(hz - z) < 5.2)) continue;
      if (chance(.72)) {
        const side = chance(.5) ? -1 : 1, tx = x + side * (vHalf[i] + 2.1);
        if (i >= 4) makePalm(cityGroup, tx, z + rand(-1, 1), rand(.85, 1.15), R);
        else if (i === 0) makeLiveOak(cityGroup, tx, z, rand(.95, 1.3), R);
        else makeLiveOak(cityGroup, tx, z, rand(.6, .85), R, false);
      }
    }
  });
  // levee promenade palms + oaks
  for (let z = -46; z < 48; z += rand(10, 15)) {
    if (chance(.75)) makePalm(cityGroup, bankX(z) - 7.4, z, rand(.9, 1.25), R);
  }

  // ----- lamps (a few real point lights; the rest glow via material) -----
  const lampSpots = [];
  VX.forEach((x, i) => { for (let z = -42; z < 46; z += 17) { if (!HZ.some((hz) => Math.abs(hz - z) < 4.5)) lampSpots.push([x + (i % 2 ? 3.4 : -3.4), z]); } });
  HZ.forEach((z, j) => { for (let x = -66; x < 38; x += 19) { if (!VX.some((vx) => Math.abs(vx - x) < 4.5)) lampSpots.push([x, z + (j % 2 ? 3.6 : -3.6)]); } });
  lampSpots.forEach(([x, z], idx) => makeLamp(cityGroup, x, z, R, { light: idx % 14 === 0 }));
  // trolley poles + wire along the streetcar loop
  const poleAt = (x, z) => {
    cyl(cityGroup, MATS.ironDark, x, 3.2, z, .09, 6.4, { cast: false });
    box(cityGroup, MATS.ironDark, x, 6.3, z, 2.6, .12, .12, { cast: false });
  };
  for (let x = -68; x < 38; x += 13) poleAt(x, -43.4);
  for (let z = -34; z < 12; z += 13) poleAt(39.4, z);

  // ----- street name signs at key corners -----
  makeStreetSign(cityGroup, -24.4, -36.4, 0, 'BOURBON ST');
  makeStreetSign(cityGroup, -24.4, -36.4, Math.PI / 2, 'CANAL ST');
  makeStreetSign(cityGroup, 2.4, -19.4, 0, 'CHARtres ST'.toUpperCase());
  makeStreetSign(cityGroup, 32.4, -19.4, Math.PI / 2, 'DECATUR ST');
  makeStreetSign(cityGroup, -7.4, -36.4, Math.PI / 2, 'ROYAL ST');
  makeStreetSign(cityGroup, -41.4, -19.4, 0, 'RAMPART ST');
  makeStreetSign(cityGroup, -41.4, -36.4, Math.PI / 2, 'DAUPHINE ST');

  // sun glitter dancing on the river
  {
    const N = 240, pos = new Float32Array(N * 3), base = [];
    for (let i = 0; i < N; i++) {
      const z = rand(-54, 54), x = Math.min(84, bankX(z) + rand(1.5, 30));
      base.push({ x, z, ph: rand(0, 6.28), sp: rand(.6, 1.8) });
      pos.set([x, 0.12, z], i * 3);
    }
    const gg = new THREE.BufferGeometry();
    gg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const gm = new THREE.PointsMaterial({ map: TEX.softDot, color: 0xffd9a0, size: .38, transparent: true, opacity: .3, depthWrite: false, blending: THREE.AdditiveBlending });
    const gp = new THREE.Points(gg, gm); gp.frustumCulled = false; world.add(gp);
    R.updaters.push((dt, t) => {
      const m = R.mood;
      gm.opacity = m ? 0.6 * (1 - m.stars) * (0.35 + 0.65 * m.dust) * (0.7 + 0.3 * Math.sin(t * 1.3)) : .3;
    });
  }

  // sway animation for crowns/moss
  R.updaters.push((dt, t) => {
    for (const s of R.swans) {
      if (s.axis === 'z') s.obj.rotation.z = Math.sin(t * s.speed + s.phase) * s.amp;
      else { s.obj.rotation.z = Math.sin(t * s.speed + s.phase) * s.amp; s.obj.rotation.x = Math.cos(t * s.speed * .8 + s.phase) * s.amp * .7; }
    }
  });
  return world;
}
export { makeBuilding, buildBlock, tiledMat };
