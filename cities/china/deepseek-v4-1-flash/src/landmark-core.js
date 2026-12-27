/* ------------------------------------------------------------------ */
/*  Raffles City, Liberation Monument, Nanshan, teahouse & stilts      */
/* ------------------------------------------------------------------ */
import * as THREE from 'three';
import { SITES } from './layout.js';
import { FACADE_INDEX } from './buildings.js';
import { addPick, std, makeLatticeTexture, makeClockFaceTexture } from './landmark-kit.js';
import {
  mergeAll, box, cyl, sphere, cone, beamGeo, makeRoofGeometry, facadeBox, TAU, lerp, clamp, smoothstep,
} from './utils.js';

/* ================================================================== */
/*  来福士 Raffles City · Chaotianmen                                  */
/* ================================================================== */

export function createRaffles(ctx) {
  const { rng, terrain: T, signs } = ctx;
  const group = new THREE.Group();
  group.name = 'raffles';
  const info0 = T.infoAt(3.4, 0);
  const baseY = info0.inside ? info0.y : 0.62;

  const facadeMats = ctx.buildings.facadeMats;
  const crystalMat = new THREE.MeshStandardMaterial({
    color: '#d4ecf4', roughness: 0.12, metalness: 0.55, envMapIntensity: 1.7,
    emissive: new THREE.Color('#79dcff'), emissiveIntensity: 0.15,
  });
  ctx.mood.registerEmissive(crystalMat, { day: 0.2, night: 1.0, curve: 1.15 });
  const cyanMat = new THREE.MeshBasicMaterial({ color: '#9fe9ff', toneMapped: false });
  ctx.mood.registerSign(cyanMat, { day: 0.86, night: 1.55 });
  const stone = std('#cbbca4', { roughness: 0.78 });
  const gold = std('#d8a748', { roughness: 0.28, metalness: 0.85, envMapIntensity: 1.4 });

  /* podium */
  const podGeo = new THREE.CylinderGeometry(1.22, 1.36, 0.56, 44);
  podGeo.scale(1.22, 1, 0.98);
  const podium = new THREE.Mesh(podGeo, stone);
  podium.position.set(3.32, baseY + 0.28, 0);
  podium.castShadow = true;
  podium.receiveShadow = true;
  group.add(podium);
  // glass shopfront band around the podium
  const bandGeos = [];
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * TAU;
    if (Math.cos(a) < -0.55) continue; // skip the back side
    const px = 3.32 + Math.cos(a) * 1.27 * 1.22, pz = Math.sin(a) * 1.27 * 0.98;
    const g = box(0.1, 0.15, 0.27, 0, 0, 0);
    g.rotateY(-a);
    g.translate(px, baseY + 0.3, pz);
    bandGeos.push(g);
  }
  const band = new THREE.Mesh(mergeAll(bandGeos), crystalMat);
  group.add(band);

  const podTop = baseY + 0.56;
  const towers = [
    { x: 2.74, z: -1.42, w: 0.54, d: 0.46, h: 4.7, lean: 0.30, mat: 'glassBlue' },
    { x: 3.40, z: -0.86, w: 0.52, d: 0.44, h: 5.5, lean: 0.5, mat: 'glassTeal' },
    { x: 3.80, z: -0.29, w: 0.5, d: 0.44, h: 5.8, lean: 0.62, mat: 'glassTeal' },
    { x: 3.80, z: 0.29, w: 0.5, d: 0.44, h: 5.8, lean: 0.62, mat: 'glassTeal' },
    { x: 3.40, z: 0.86, w: 0.52, d: 0.44, h: 5.5, lean: 0.5, mat: 'glassTeal' },
    { x: 2.74, z: 1.42, w: 0.54, d: 0.46, h: 4.7, lean: 0.3, mat: 'glassBlue' },
  ];
  const towerBatches = new Map();
  const trimGeoms = [];
  const crownGeoms = [];
  for (const tw of towers) {
    const mat = facadeMats[FACADE_INDEX[tw.mat]];
    const g = facadeBox(tw.w, tw.h, tw.d, 1.2, 1.14);
    // gentle lean: shear local +Y toward +X
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const y = Math.max(0, pos.getY(i) + tw.h / 2);
      pos.setX(i, pos.getX(i) + tw.lean * Math.pow(y / tw.h, 1.25));
    }
    g.computeVertexNormals();
    g.translate(tw.x, podTop + tw.h / 2, tw.z);
    if (!towerBatches.has(mat)) towerBatches.set(mat, []);
    towerBatches.get(mat).push(g);
    // pale vertical fins on the corners
    for (const sx of [-1, 1]) {
      const fx = tw.x + sx * (tw.w / 2 - 0.012);
      const zFront = tw.z + tw.d / 2 + 0.018;
      trimGeoms.push(beamGeo([fx, podTop, zFront], [fx + tw.lean, podTop + tw.h, zFront], 0.03, 0.035));
      const zBack = tw.z - tw.d / 2 - 0.018;
      trimGeoms.push(beamGeo([fx, podTop, zBack], [fx + tw.lean, podTop + tw.h, zBack], 0.03, 0.035));
    }
    // glowing crown cap
    const topX = tw.x + tw.lean, topY = podTop + tw.h;
    crownGeoms.push(box(tw.w * 0.92, 0.03, tw.d * 0.92, topX, topY + 0.012, tw.z));
    // golden mast
    trimGeoms.push(cyl(0.008, 0.026, 0.28, 6, topX - 0.02, topY + 0.14, tw.z));
    ctx.glows.push({ x: topX, y: topY + 0.3, z: tw.z, color: [0.55, 0.86, 1.0], size: 0.62, phase: rng() * 10, mode: 'lamp' });
  }
  for (const [mat, geoms] of towerBatches) {
    const mesh = new THREE.Mesh(mergeAll(geoms), mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  }
  if (trimGeoms.length) {
    const m = new THREE.Mesh(mergeAll(trimGeoms), gold);
    m.castShadow = true;
    group.add(m);
  }
  const crowns = new THREE.Mesh(mergeAll(crownGeoms), cyanMat);
  group.add(crowns);

  /* the horizontal Crystal skybridge */
  const crystalGeo = new THREE.CapsuleGeometry(0.2, 2.7, 6, 18);
  crystalGeo.rotateX(Math.PI / 2);
  crystalGeo.scale(1.3, 0.85, 1);
  const crystal = new THREE.Mesh(crystalGeo, crystalMat);
  crystal.position.set(3.36, podTop + 5.62, 0);
  crystal.castShadow = true;
  group.add(crystal);
  // white ribbed bands across the crystal
  const ribGeoms = [];
  for (let i = -3; i <= 3; i++) {
    const z = i * 0.42;
    const rib = new THREE.TorusGeometry(0.2, 0.024, 6, 18);
    rib.scale(1.3, 0.85, 1);
    rib.translate(3.36, podTop + 5.62, z);
    ribGeoms.push(rib);
  }
  const ribs = new THREE.Mesh(mergeAll(ribGeoms), std('#f2f6f8', { roughness: 0.3, metalness: 0.5, envMapIntensity: 1.2 }));
  group.add(ribs);
  for (const gz of [-1.15, -0.55, 0.0, 0.55, 1.15]) {
    ctx.glows.push({ x: 3.36, y: podTop + 5.62, z: gz, color: [0.42, 0.75, 1.0], size: 0.5, phase: gz * 2.0, mode: 'lamp' });
  }

  /* signs */
  signs.addNeon('来福士', 0.246, 0.92, 2.74, podTop + 4.1, 1.68, 0);
  ctx.glows.push({ x: 2.74, y: podTop + 4.1, z: 1.76, color: [0.46, 0.84, 1.0], size: 0.75, phase: 4.2, mode: 'lamp' });
  signs.addShop('朝天门', 0.66, 0.22, 3.42, baseY + 0.42, 1.365, 0);
  signs.addShop('两江游', 0.5, 0.167, 2.45, baseY + 0.42, 1.25, -0.55);

  ctx.scene.add(group);
  addPick(ctx, new THREE.BoxGeometry(2.75, 6.9, 3.3), 3.42, 3.72, 0, 'raffles');
  return { group, update() {} };
}

/* ================================================================== */
/*  解放碑 Liberation Monument                                         */
/* ================================================================== */

export function createMonument(ctx) {
  const { rng, terrain: T } = ctx;
  const M = SITES.monument;
  const baseY = T.tops.pen[6] + 0.09; // plaza disc top
  const group = new THREE.Group();
  group.name = 'monument';
  group.position.set(M.x, baseY, M.z);

  const stone = std('#ddd0bb', { roughness: 0.78 });
  const stoneDark = std('#b9a98f', { roughness: 0.82 });
  const granite = std('#8d2d26', { roughness: 0.45, metalness: 0.08, envMapIntensity: 0.7 });
  const graniteDark = std('#6c221e', { roughness: 0.5, metalness: 0.08 });
  const gold = std('#d8a748', { roughness: 0.28, metalness: 0.86, envMapIntensity: 1.4 });
  const faceMat = new THREE.MeshBasicMaterial({
    map: makeClockFaceTexture(), color: '#ffffff', toneMapped: false, fog: true,
  });
  ctx.mood.registerSign(faceMat, { day: 0.88, night: 1.58 });
  const handMat = new THREE.MeshBasicMaterial({ color: '#2c1c10', toneMapped: false });
  ctx.mood.registerSign(handMat, { day: 0.95, night: 1.25 });
  const redCore = new THREE.MeshBasicMaterial({ color: '#ff5230', toneMapped: false });
  ctx.mood.registerSign(redCore, { day: 0.85, night: 2.2 });

  /* stepped octagonal base */
  const baseGeoms = [];
  const steps = [[0.5, 0.07, 0.035], [0.41, 0.07, 0.105], [0.33, 0.08, 0.18]];
  for (const [r, h, y] of steps) baseGeoms.push(cyl(r, r + 0.02, h, 8, 0, y, 0));
  baseGeoms.push(cyl(0.255, 0.275, 0.26, 8, 0, 0.22 + 0.13, 0)); // plinth
  const baseMesh = new THREE.Mesh(mergeAll(baseGeoms), stone);
  baseMesh.castShadow = true;
  baseMesh.receiveShadow = true;
  group.add(baseMesh);

  /* red granite shaft */
  const shaftY0 = 0.48, shaftH = 1.26;
  const shaft = new THREE.Mesh(cyl(0.155, 0.2, shaftH, 8, 0, shaftY0 + shaftH / 2, 0).rotateY(Math.PI / 8), granite);
  shaft.castShadow = true;
  group.add(shaft);
  // vertical pilaster ribs
  const ribGeoms = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU + Math.PI / 8;
    const rr = 0.185;
    const g = box(0.035, shaftH - 0.08, 0.035, 0, 0, 0);
    g.translate(0, shaftY0 + shaftH / 2, rr);
    g.rotateY(a - Math.PI / 2 + Math.PI / 8);
    ribGeoms.push(g);
  }
  const ribMesh = new THREE.Mesh(mergeAll(ribGeoms), graniteDark);
  group.add(ribMesh);
  // gold bands at shaft top & bottom
  const bandTop = new THREE.Mesh(cyl(0.18, 0.185, 0.055, 8, 0, shaftY0 + shaftH - 0.01, 0).rotateY(Math.PI / 8), gold);
  const bandBot = new THREE.Mesh(cyl(0.226, 0.236, 0.06, 8, 0, shaftY0 + 0.025, 0).rotateY(Math.PI / 8), gold);
  group.add(bandTop, bandBot);

  /* inscribed stone tablet on the front */
  const tablet = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.62), new THREE.MeshStandardMaterial({
    color: '#2a1712', roughness: 0.4, metalness: 0.2, emissive: new THREE.Color('#c99a4a'), emissiveIntensity: 0.12,
  }));
  ctx.mood.registerEmissive(tablet.material, { day: 0.1, night: 0.55, curve: 1.2 });
  tablet.position.set(0, shaftY0 + 0.68, 0.195);
  tablet.rotation.x = -0.045;
  group.add(tablet);

  /* clock drum + faces + live hands */
  const drumY = shaftY0 + shaftH + 0.19;
  const drum = new THREE.Mesh(cyl(0.255, 0.25, 0.38, 8, 0, drumY, 0).rotateY(Math.PI / 8), graniteDark);
  drum.castShadow = true;
  group.add(drum);
  const rimTop = new THREE.Mesh(cyl(0.285, 0.275, 0.05, 8, 0, drumY + 0.2, 0).rotateY(Math.PI / 8), gold);
  const rimBot = new THREE.Mesh(cyl(0.275, 0.27, 0.045, 8, 0, drumY - 0.2, 0).rotateY(Math.PI / 8), gold);
  group.add(rimTop, rimBot);

  const hands = [];
  const faceR = 0.255 * Math.cos(Math.PI / 8) + 0.006;
  const faceGeo = new THREE.PlaneGeometry(0.3, 0.3);
  const faces = [
    { rotY: 0, nx: 0, nz: 1 },
    { rotY: Math.PI / 2, nx: 1, nz: 0 },
    { rotY: Math.PI, nx: 0, nz: -1 },
    { rotY: -Math.PI / 2, nx: -1, nz: 0 },
  ];
  for (const f of faces) {
    const holder = new THREE.Group();
    holder.position.set(f.nx * faceR, drumY, f.nz * faceR);
    holder.rotation.y = f.rotY;
    const face = new THREE.Mesh(faceGeo, faceMat);
    holder.add(face);
    // clock hands as separate meshes in the holder's local XY plane
    const hourPivot = new THREE.Group();
    hourPivot.position.z = 0.008;
    const hourHand = new THREE.Mesh(new THREE.BoxGeometry(0.017, 0.085, 0.006).translate(0, 0.032, 0), handMat);
    hourPivot.add(hourHand);
    const minPivot = new THREE.Group();
    minPivot.position.z = 0.014;
    const minHand = new THREE.Mesh(new THREE.BoxGeometry(0.011, 0.122, 0.006).translate(0, 0.048, 0), handMat);
    minPivot.add(minHand);
    const hub = new THREE.Mesh(cyl(0.017, 0.017, 0.012, 10, 0, 0, 0).rotateX(Math.PI / 2), gold);
    hub.position.z = 0.018;
    holder.add(hourPivot, minPivot, hub);
    hands.push({ hourPivot, minPivot });
    group.add(holder);
  }

  /* spire + red star */
  const roof = new THREE.Mesh(cyl(0.035, 0.27, 0.26, 8, 0, drumY + 0.2 + 0.13, 0).rotateY(Math.PI / 8), granite);
  roof.castShadow = true;
  group.add(roof);
  const spire = new THREE.Mesh(cyl(0.012, 0.035, 0.42, 8, 0, drumY + 0.2 + 0.26 + 0.21, 0), gold);
  group.add(spire);
  const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.062, 0), redCore);
  star.position.set(0, drumY + 0.2 + 0.26 + 0.44, 0);
  group.add(star);
  const starRing = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.012, 6, 20), gold);
  starRing.position.copy(star.position);
  starRing.rotation.x = Math.PI / 2;
  group.add(starRing);

  /* warm glows around the clock */
  for (let i = 0; i < 8; i++) {
    if (i % 2 === 1) continue;
    const a = (i / 8) * TAU + Math.PI / 8;
    ctx.glows.push({
      x: M.x + Math.cos(a) * 0.3, y: baseY + drumY, z: M.z + Math.sin(a) * 0.3,
      color: [1.0, 0.72, 0.36], size: 0.62, phase: rng() * 10, mode: 'lamp',
    });
  }
  ctx.glows.push({ x: M.x, y: baseY + drumY + 0.72, z: M.z, color: [1.0, 0.3, 0.18], size: 0.62, phase: 2.0, mode: 'blink' });

  ctx.scene.add(group);
  addPick(ctx, new THREE.CylinderGeometry(0.5, 0.56, 3.4, 10), M.x, baseY + 1.65, M.z, 'monument');

  return {
    group,
    update() {
      const now = new Date();
      const sec = now.getSeconds() + now.getMilliseconds() / 1000;
      const min = now.getMinutes() + sec / 60;
      const hr = (now.getHours() % 12) + min / 60;
      const hourA = (hr / 12) * TAU;
      const minA = (min / 60) * TAU;
      for (const { hourPivot, minPivot } of hands) {
        hourPivot.rotation.z = -hourA;
        minPivot.rotation.z = -minA;
      }
      star.rotation.y += 0.012;
    },
  };
}

/* ================================================================== */
/*  南山 Nanshan pagoda                                                */
/* ================================================================== */

export function createNanshan(ctx) {
  const { rng, terrain: T } = ctx;
  const P = SITES.pagoda;
  const group = new THREE.Group();
  group.name = 'nanshan';
  group.position.set(P.x, P.y, P.z);

  const plaster = std('#eadfc9', { roughness: 0.82 });
  const plasterWarm = std('#d8c29c', { roughness: 0.84 });
  const woodRed = std('#9c3123', { roughness: 0.62 });
  const eaveMat = std('#2e4a46', { roughness: 0.5, metalness: 0.22, side: THREE.DoubleSide, envMapIntensity: 0.6 });
  const eaveMat2 = std('#3c5d57', { roughness: 0.5, metalness: 0.2, side: THREE.DoubleSide });
  const gold = std('#d8a748', { roughness: 0.3, metalness: 0.85, envMapIntensity: 1.4 });
  const windowMat = new THREE.MeshBasicMaterial({ map: makeLatticeTexture(), color: '#ffdca0', toneMapped: false });
  ctx.mood.registerSign(windowMat, { day: 0.84, night: 1.7 });
  const lampMat = std('#e0442a', { emissive: '#ff4a22', emissiveIntensity: 0.5 });
  ctx.mood.registerEmissive(lampMat, { day: 0.4, night: 2.2, curve: 1.1 });

  const stoneGeoms = [];
  const bodyGeoms = [];
  const redGeoms = [];
  const eaveGeoms = [];
  const eaveGeoms2 = [];
  const goldGeoms = [];
  const windowGeoms = [];
  const lampGeoms = [];
  const glowGeoms = [];

  // stone platform + steps facing the camera (+Z)
  stoneGeoms.push(cyl(0.55, 0.6, 0.14, 8, 0, 0.07, 0).rotateY(Math.PI / 8));
  for (let i = 0; i < 3; i++) {
    stoneGeoms.push(box(0.42, 0.05, 0.14, 0, 0.025 + i * 0.05, 0.56 - i * 0.02));
  }

  const tiers = 7;
  let y = 0.14;
  const tierInfo = [];
  for (let i = 0; i < tiers; i++) {
    const r = 0.315 * (1 - i * 0.075);
    const h = i === 0 ? 0.3 : 0.25 - i * 0.008;
    // body
    bodyGeoms.push(cyl(r * 0.97, r, h, 8, 0, y + h / 2, 0).rotateY(Math.PI / 8));
    // corner posts
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * TAU;
      redGeoms.push(box(0.03, h, 0.03, Math.cos(a) * r * 0.985, y + h / 2, Math.sin(a) * r * 0.985));
    }
    // glowing windows on the 4 cardinal faces (front, back, sides)
    const wr = r * Math.cos(Math.PI / 8) * 0.985 + 0.006;
    const wh = h * 0.5, ww = r * 0.42;
    const wGeos = [
      [0, wr, 0], [0, -wr, Math.PI], [wr, 0, Math.PI / 2], [-wr, 0, -Math.PI / 2],
    ];
    for (const [wx, wz, ry] of wGeos) {
      const g = new THREE.PlaneGeometry(ww, wh);
      g.rotateY(ry);
      g.translate(wx, y + h * 0.52, wz);
      windowGeoms.push(g);
    }
    // flared octagonal eave roof
    const eaveR = r + 0.2 - i * 0.008;
    const eave = new THREE.CylinderGeometry(r * 0.42, eaveR, 0.12, 8, 1, false);
    eave.rotateY(Math.PI / 8);
    eave.translate(0, y + h + 0.045, 0);
    (i % 2 === 0 ? eaveGeoms : eaveGeoms2).push(eave);
    // upturned corner tips
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * TAU;
      const tip = cone(0.024, 0.1, 5, 0, 0, 0);
      tip.rotateX(-0.95);
      tip.translate(Math.cos(a) * (eaveR - 0.02), y + h + 0.075, Math.sin(a) * (eaveR - 0.02));
      // rotate tip so it points outward radially
      const tg = tip;
      const ang = -a + Math.PI / 2;
      tg.rotateY(-ang + Math.PI / 2);
      goldGeoms.push(tg);
    }
    // tiny lanterns at the cardinal eave tips
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * TAU + Math.PI / 4;
      const lx = Math.cos(a) * (eaveR * 0.86), lz = Math.sin(a) * (eaveR * 0.86);
      lampGeoms.push(sphere(0.026, 6, 5, 0, 0, 0).scale(1, 1.2, 1).translate(lx, y + h - 0.035, lz));
      if (k % 2 === 0) {
        ctx.glows.push({
          x: P.x + lx, y: P.y + y + h - 0.035, z: P.z + lz, color: [1.0, 0.5, 0.22], size: 0.5, phase: rng() * 10, mode: 'lamp',
        });
      }
    }
    tierInfo.push({ y, h, r, eaveR });
    y += h + 0.05;
  }
  // top cap + golden finial
  const topR = tierInfo[tiers - 1].r;
  eaveGeoms.push(cyl(0.025, topR + 0.1, 0.12, 8, 0, y + 0.05, 0).rotateY(Math.PI / 8));
  goldGeoms.push(cyl(0.012, 0.04, 0.18, 8, 0, y + 0.18, 0));
  goldGeoms.push(sphere(0.04, 10, 8, 0, y + 0.2, 0));
  goldGeoms.push(sphere(0.026, 8, 6, 0, y + 0.28, 0));
  goldGeoms.push(cone(0.02, 0.1, 8, 0, y + 0.37, 0));
  ctx.glows.push({ x: P.x, y: P.y + y + 0.24, z: P.z, color: [1.0, 0.8, 0.42], size: 1.0, phase: 0.7, mode: 'lamp' });
  ctx.glows.push({ x: P.x, y: P.y + y + 0.7, z: P.z, color: [1.0, 0.28, 0.16], size: 0.5, phase: 3.1, mode: 'blink' });

  /* viewing terrace railing around the pagoda (top of Nanshan) */
  const railGeoms = [];
  const RR = 0.7;
  const segs = 20;
  for (let i = 0; i < segs; i++) {
    const a0 = (i / segs) * TAU, a1 = ((i + 1) / segs) * TAU;
    if (Math.abs(a0 + 0.12 - Math.PI * 0.5) < 0.28) continue; // leave a gap for the stairs (+Z)
    railGeoms.push(beamGeo([Math.cos(a0) * RR, 0.16, Math.sin(a0) * RR], [Math.cos(a1) * RR, 0.16, Math.sin(a1) * RR], 0.035, 0.035));
    railGeoms.push(box(0.04, 0.17, 0.04, Math.cos(a0) * RR, 0.085, Math.sin(a0) * RR));
  }

  const batches = [
    [stoneGeoms, std('#cfc3ae', { roughness: 0.85 }), true],
    [bodyGeoms, plaster, true], [redGeoms, woodRed, false], [eaveGeoms, eaveMat, true], [eaveGeoms2, eaveMat2, true],
    [goldGeoms, gold, false], [windowGeoms, windowMat, false], [lampGeoms, lampMat, false],
    [railGeoms, std('#5a4632', { roughness: 0.62, metalness: 0.18 }), false],
  ];
  for (const [geoms, mat, cast] of batches) {
    if (!geoms.length) continue;
    const mesh = new THREE.Mesh(mergeAll(geoms), mat);
    mesh.castShadow = cast;
    mesh.receiveShadow = mat.isMeshStandardMaterial;
    group.add(mesh);
  }
  // two lantern posts flanking the pagoda stairs
  const postGlowGeoms = [];
  for (const px of [-0.28, 0.28]) {
    group.add(new THREE.Mesh(mergeAll([cyl(0.022, 0.032, 0.5, 6, px, 0.25, 0.72), box(0.12, 0.025, 0.12, px, 0.5, 0.72)]), std('#4a3a2c')));
    postGlowGeoms.push(sphere(0.05, 8, 6, px, 0.57, 0.72));
    ctx.glows.push({ x: P.x + px, y: P.y + 0.57, z: P.z + 0.72, color: [1.0, 0.6, 0.28], size: 0.7, phase: rng() * 10, mode: 'lamp' });
  }
  group.add(new THREE.Mesh(mergeAll(postGlowGeoms), lampMat));

  ctx.scene.add(group);
  addPick(ctx, new THREE.CylinderGeometry(0.62, 0.66, 2.35, 10), P.x, P.y + 1.2, P.z, 'nanshan');
  return { group, update() {} };
}

/* ================================================================== */
/*  山城茶馆 Teahouse + riverside stilt houses                         */
/* ================================================================== */

export function createTeahouse(ctx) {
  const { rng, terrain: T, signs } = ctx;
  const H = SITES.teahouse;
  const group = new THREE.Group();
  group.name = 'teahouse';
  group.position.set(H.x, H.y, H.z);

  const woodDark = std('#3d2719', { roughness: 0.82 });
  const woodRed = std('#9c3123', { roughness: 0.62 });
  const roof = ctx.buildings.roofMat.clone();
  roof.color.set('#5e7a66');
  roof.emissive = new THREE.Color('#ffb45a');
  roof.emissiveIntensity = 0.05;
  ctx.mood.registerEmissive(roof, { day: 0.04, night: 0.4, curve: 1.4 });
  const windowMat = new THREE.MeshBasicMaterial({ map: makeLatticeTexture(), color: '#ffe0a8', toneMapped: false });
  ctx.mood.registerSign(windowMat, { day: 0.84, night: 1.6 });
  const lanternMat = std('#e0442a', { emissive: '#ff4a22', emissiveIntensity: 0.5 });
  ctx.mood.registerEmissive(lanternMat, { day: 0.4, night: 2.2, curve: 1.1 });

  const dark = [], red = [], roofG = [], winG = [], lampG = [], stoneG = [];
  const deckY = 0.34;
  // stilts
  for (const sx of [-0.34, -0.12, 0.12, 0.34]) {
    for (const sz of [-0.24, 0.24]) {
      dark.push(box(0.055, deckY + 0.34, 0.055, sx, (deckY - 0.34) / 2, sz));
    }
  }
  // platform, floor, railing
  dark.push(box(0.82, 0.06, 0.6, 0, deckY, 0));
  dark.push(box(0.84, 0.03, 0.62, 0, deckY + 0.035, 0));
  for (const sx of [-0.38, 0.38]) {
    for (let k = 0; k < 5; k++) {
      const z = -0.27 + k * 0.135;
      dark.push(box(0.03, 0.16, 0.03, sx, deckY + 0.12, z));
    }
    dark.push(box(0.035, 0.035, 0.58, sx, deckY + 0.2, 0));
  }
  dark.push(box(0.8, 0.035, 0.035, 0, deckY + 0.2, -0.27));
  // columns + back wall
  for (const sx of [-0.34, -0.11, 0.11, 0.34]) {
    red.push(box(0.055, 0.5, 0.055, sx, deckY + 0.3, 0.24));
    red.push(box(0.055, 0.5, 0.055, sx, deckY + 0.3, 0.1));
  }
  dark.push(box(0.7, 0.44, 0.04, 0, deckY + 0.27, 0.0));
  for (const sx of [-0.34, 0.34]) dark.push(box(0.04, 0.48, 0.28, sx, deckY + 0.29, 0.12));
  // glowing screens on the back wall
  for (const sx of [-0.23, 0, 0.23]) {
    const g = new THREE.PlaneGeometry(0.18, 0.24);
    g.translate(sx, deckY + 0.32, 0.025);
    winG.push(g);
  }
  // big sweeping roof
  const rg = makeRoofGeometry(1.06, 0.84, 0.3, { lift: 0.17, curve: 1.8, ridgeInset: 0.9 });
  rg.translate(0, deckY + 0.52, 0.11);
  roofG.push(rg);
  dark.push(box(0.5, 0.045, 0.05, 0, deckY + 0.52 + 0.28, 0.11));
  // table + teapot + cups
  dark.push(box(0.34, 0.035, 0.2, 0, deckY + 0.2, 0.14));
  stoneG.push(cyl(0.05, 0.065, 0.075, 10, 0.02, deckY + 0.255, 0.14));
  stoneG.push(cyl(0.018, 0.03, 0.03, 8, 0.08, deckY + 0.275, 0.14));
  for (const [cx, cz] of [[-0.09, 0.1], [-0.04, 0.19], [0.11, 0.1], [0.07, 0.2]]) {
    stoneG.push(cyl(0.018, 0.013, 0.022, 8, cx, deckY + 0.228, cz));
  }
  // hanging lanterns
  for (const sx of [-0.42, 0.42]) {
    lampG.push(sphere(0.048, 8, 6, 0, 0, 0).scale(1, 1.18, 1).translate(sx, deckY + 0.38, 0.46));
    ctx.glows.push({ x: H.x + sx, y: H.y + deckY + 0.38, z: H.z + 0.46, color: [1.0, 0.44, 0.2], size: 0.62, phase: rng() * 10, mode: 'lamp' });
  }
  ctx.glows.push({ x: H.x, y: H.y + deckY + 0.34, z: H.z + 0.2, color: [1.0, 0.62, 0.3], size: 0.8, phase: 1.1, mode: 'lamp' });

  const batches = [[dark, woodDark, true], [red, woodRed, false], [roofG, roof, true], [winG, windowMat, false], [lampG, lanternMat, false], [stoneG, std('#d9d2c4', { roughness: 0.5 }), false]];
  for (const [geoms, mat, cast] of batches) {
    if (!geoms.length) continue;
    const mesh = new THREE.Mesh(mergeAll(geoms), mat);
    mesh.castShadow = cast;
    mesh.receiveShadow = mat.isMeshStandardMaterial;
    group.add(mesh);
  }
  signs.addShop('山城茶馆', 0.52, 0.173, H.x, H.y + deckY + 0.5, H.z + 0.56, 0);

  ctx.scene.add(group);
  addPick(ctx, new THREE.BoxGeometry(1.0, 1.05, 0.95), H.x, H.y + 0.62, H.z + 0.06, 'hotel');

  return { group, update() {} };
}

/** Small stilted diaojiaolou houses perched over the riverbank. */
export function createStiltHouses(ctx) {
  const { rng, terrain: T, signs } = ctx;
  const group = new THREE.Group();
  group.name = 'stilts';
  const woodDark = std('#3f2819', { roughness: 0.84 });
  const woodWarm = std('#7a4a2a', { roughness: 0.75 });
  const plasterMat = std('#e6d6b8', { roughness: 0.86 });
  const roofMat = ctx.buildings.roofMat.clone();
  roofMat.color.set('#6b7078');
  const windowMat = new THREE.MeshBasicMaterial({ map: makeLatticeTexture(), color: '#ffdca0', toneMapped: false });
  ctx.mood.registerSign(windowMat, { day: 0.82, night: 1.55 });
  const lanternMat = std('#dc4028', { emissive: '#ff4a22', emissiveIntensity: 0.5 });
  ctx.mood.registerEmissive(lanternMat, { day: 0.4, night: 2.1, curve: 1.1 });

  const houses = [
    { x: 8.95, z: 6.12, rot: -0.42, w: 0.62, d: 0.46, h: 0.46, sign: '江景民宿', yOff: 0.34 },
    { x: 9.62, z: 6.62, rot: -0.62, w: 0.56, d: 0.44, h: 0.42, sign: '雾都', yOff: 0.34 },
    { x: -8.72, z: -6.5, rot: 0.32, w: 0.6, d: 0.44, h: 0.44, sign: '山城茶馆', yOff: 0.4 },
  ];
  const dark = [], warm = [], plaster = [], roofG = [], winG = [], lampG = [];
  for (const h of houses) {
    const info = T.infoAt(h.x, h.z);
    const gy = info.inside ? info.y : 0.12;
    const c = Math.cos(h.rot), s = Math.sin(h.rot);
    const W = (lx, lz) => [h.x + lx * c + lz * s, h.z - lx * s + lz * c];
    const deckY = gy + h.yOff;
    // stilts down to ground/water
    for (const lx of [-1, -0.33, 0.33, 1]) {
      for (const lz of [-1, 1]) {
        const [px, pz] = W(lx * h.w * 0.44, lz * h.d * 0.44);
        warm.push(box(0.05, deckY + 0.35, 0.05, px, (deckY - 0.35) / 2, pz, h.rot));
      }
    }
    // deck + body
    warm.push(box(h.w + 0.1, 0.055, h.d + 0.16, h.x + 0.05 * s, deckY, h.z + 0.05 * c, h.rot));
    plaster.push(box(h.w - 0.06, h.h, h.d - 0.06, h.x, deckY + 0.03 + h.h / 2, h.z, h.rot));
    // timber corner posts
    for (const lx of [-1, 1]) {
      for (const lz of [-1, 1]) {
        const [px, pz] = W(lx * (h.w / 2 - 0.04), lz * (h.d / 2 - 0.04));
        dark.push(box(0.05, h.h, 0.05, px, deckY + 0.03 + h.h / 2, pz, h.rot));
      }
    }
    // roof
    const rg = makeRoofGeometry(h.w + 0.32, h.d + 0.3, 0.26, { lift: 0.14, curve: 1.85 });
    rg.rotateY(h.rot);
    rg.translate(h.x, deckY + 0.02 + h.h, h.z);
    roofG.push(rg);
    // glowing windows on the river-facing side
    for (const lx of [-0.26, 0, 0.26]) {
      const [px, pz] = W(lx * h.w, h.d / 2 - 0.012);
      const g = new THREE.PlaneGeometry(h.w * 0.2, h.h * 0.46);
      g.rotateY(h.rot);
      g.translate(px, deckY + 0.03 + h.h * 0.55, pz);
      winG.push(g);
    }
    // balcony rail
    dark.push(box(h.w + 0.1, 0.028, 0.028, h.x + (h.d / 2 + 0.1) * s, deckY + 0.17, h.z + (h.d / 2 + 0.1) * c, h.rot));
    // lantern
    const [lx, lz] = W(h.w / 2 - 0.06, h.d / 2 + 0.1);
    lampG.push(sphere(0.046, 8, 6, 0, 0, 0).scale(1, 1.2, 1).translate(lx, deckY + 0.02 + h.h - 0.1, lz));
    ctx.glows.push({ x: lx, y: deckY + 0.02 + h.h - 0.1, z: lz, color: [1.0, 0.44, 0.2], size: 0.58, phase: rng() * 10, mode: 'lamp' });
    // sign
    const [sx, sz] = W(0, h.d / 2 + 0.045);
    signs.addShop(h.sign, 0.44, 0.147, sx, deckY + 0.1, sz, h.rot);
  }
  for (const [geoms, mat, cast] of [[dark, woodDark, false], [warm, woodWarm, true], [plaster, plasterMat, true], [roofG, roofMat, true], [winG, windowMat, false], [lampG, lanternMat, false]]) {
    if (!geoms.length) continue;
    const mesh = new THREE.Mesh(mergeAll(geoms), mat);
    mesh.castShadow = cast;
    mesh.receiveShadow = mat.isMeshStandardMaterial;
    group.add(mesh);
  }
  ctx.scene.add(group);
  return { group, update() {} };
}
