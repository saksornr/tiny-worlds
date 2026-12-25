import * as THREE from 'three';
import { TAU, lerp, mulberry32 } from './utils.js';
import {
  makeRoofTexture, makeWindowTexture, makePlaqueTexture, makeStoneTexture, makeGlowTexture,
  makeWoodTexture, makePlasterTexture, makeGravelTexture,
} from './textures.js';

/* ================================================================== */
/*  Materials                                                          */
/* ================================================================== */

export function createArchMaterials() {
  const plasterTex = makePlasterTexture();
  const tealTex = makeRoofTexture({ base: '#1c5d59', dark: '#0b2e33', light: '#3b9486', accent: '#e3b45f', seed: 2 });
  const jadeTex = makeRoofTexture({ base: '#1f6652', dark: '#0c332a', light: '#45a17c', accent: '#ecc56f', seed: 5 });
  const slateTex = makeRoofTexture({ base: '#34435e', dark: '#151d30', light: '#66799e', accent: '#e3c17a', seed: 9 });
  const plumbTex = makeRoofTexture({ base: '#7c2c2c', dark: '#3c1217', light: '#b35442', accent: '#f0c36f', seed: 14 });
  const deckTex = makeStoneTexture({ base: '#c8bca5', line: '#7a705f', seed: 77 });
  const slabTex = makeStoneTexture({ base: '#b9b4a6', line: '#6d6a62', seed: 78 });
  const woodTex = makeWoodTexture({ base: '#7c4b2b', dark: '#3f2313', seed: 6, planks: 5 });
  const windowTex = makeWindowTexture('lattice');
  const doorTex = makeWindowTexture('door');
  const gravelTex = makeGravelTexture();
  const glowTex = makeGlowTexture();

  const roofMat = (map) => new THREE.MeshStandardMaterial({
    map, bumpMap: map, bumpScale: 0.035, roughness: 0.42, metalness: 0.16, side: THREE.DoubleSide,
  });

  const windowMat = new THREE.MeshStandardMaterial({
    map: windowTex, emissiveMap: windowTex, emissive: new THREE.Color('#ffd68b'), emissiveIntensity: 0.6,
    roughness: 0.68, metalness: 0.0, side: THREE.DoubleSide,
  });
  const doorMat = new THREE.MeshStandardMaterial({
    map: doorTex, emissiveMap: doorTex, emissive: new THREE.Color('#ffc06a'), emissiveIntensity: 0.6,
    roughness: 0.7, metalness: 0.0, side: THREE.DoubleSide,
  });
  const lanternRed = new THREE.MeshStandardMaterial({
    color: '#ff5b37', emissive: '#ff4b1e', emissiveIntensity: 1.4, roughness: 0.5, metalness: 0.0,
  });
  const lanternWarm = new THREE.MeshStandardMaterial({
    color: '#ffe2a8', emissive: '#ffb24f', emissiveIntensity: 1.2, roughness: 0.6, metalness: 0.0,
  });
  const haloMat = new THREE.SpriteMaterial({
    map: glowTex, color: '#ffb763', transparent: true, opacity: 0.25, depthWrite: false,
    blending: THREE.AdditiveBlending, fog: false,
  });

  return {
    red: new THREE.MeshStandardMaterial({ color: '#a52f26', roughness: 0.48, metalness: 0.05 }),
    redDark: new THREE.MeshStandardMaterial({ color: '#6f201b', roughness: 0.56, metalness: 0.04 }),
    cinnabar: new THREE.MeshStandardMaterial({ color: '#c2402d', roughness: 0.44, metalness: 0.04 }),
    wood: new THREE.MeshStandardMaterial({ map: woodTex, color: '#c49368', roughness: 0.72, metalness: 0.02 }),
    woodDark: new THREE.MeshStandardMaterial({ color: '#3e291d', roughness: 0.78, metalness: 0.02 }),
    plaster: new THREE.MeshStandardMaterial({ map: plasterTex, color: '#f4eee2', roughness: 0.92, metalness: 0.0, side: THREE.DoubleSide }),
    marble: new THREE.MeshStandardMaterial({ color: '#dcd5c4', roughness: 0.82, metalness: 0.02 }),
    stone: new THREE.MeshStandardMaterial({ color: '#a19a8b', roughness: 0.9, metalness: 0.0 }),
    stoneDark: new THREE.MeshStandardMaterial({ color: '#6e6b63', roughness: 0.92, metalness: 0.0 }),
    stoneWarm: new THREE.MeshStandardMaterial({ color: '#c3b7a0', roughness: 0.88, metalness: 0.0 }),
    gold: new THREE.MeshStandardMaterial({ color: '#d6a649', roughness: 0.3, metalness: 0.82 }),
    bronze: new THREE.MeshStandardMaterial({ color: '#8e6c3d', roughness: 0.42, metalness: 0.68 }),
    jade: new THREE.MeshStandardMaterial({ color: '#4c8e80', roughness: 0.36, metalness: 0.08 }),
    black: new THREE.MeshStandardMaterial({ color: '#16181c', roughness: 0.7, metalness: 0.05 }),
    roofTeal: roofMat(tealTex),
    roofJade: roofMat(jadeTex),
    roofSlate: roofMat(slateTex),
    roofPlum: roofMat(plumbTex),
    deck: new THREE.MeshStandardMaterial({ map: deckTex, roughness: 0.86, metalness: 0.02, side: THREE.DoubleSide }),
    slab: new THREE.MeshStandardMaterial({ map: slabTex, roughness: 0.9, metalness: 0.0, side: THREE.DoubleSide }),
    gravel: new THREE.MeshStandardMaterial({ map: gravelTex, roughness: 0.95, metalness: 0.0 }),
    window: windowMat,
    door: doorMat,
    lanternRed,
    lanternWarm,
    halo: haloMat,
    glowTex,
    glow: { window: windowMat, door: doorMat, lanternRed, lanternWarm, halo: haloMat },
  };
}

/* ================================================================== */
/*  Roof geometry builders                                             */
/* ================================================================== */

/** Polygonal (4/6/8-sided) Chinese roof with concave slopes and upturned corners */
export function createPolyRoofGeometry({ sides = 4, radius = 2.5, rise = 1.0, upturn = 0.5, rotation = 0, topScale = 0.026, segU = 10, segV = 12, uvScale = 0.58 }) {
  const pos = [], uv = [], idx = [];
  const corners = [];
  for (let k = 0; k < sides; k++) {
    const a = rotation + (k * TAU) / sides;
    corners.push(new THREE.Vector2(Math.cos(a) * radius, Math.sin(a) * radius));
  }
  for (let s = 0; s < sides; s++) {
    const A = corners[s];
    const B = corners[(s + 1) % sides];
    const sideLen = A.distanceTo(B);
    const slopeLen = Math.hypot(radius * (1 - topScale), rise);
    const base = pos.length / 3;
    for (let j = 0; j <= segV; j++) {
      const v = j / segV;
      const shrink = lerp(1, topScale, v);
      for (let i = 0; i <= segU; i++) {
        const u = i / segU;
        const x = lerp(A.x, B.x, u) * shrink;
        const z = lerp(A.y, B.y, u) * shrink;
        const yU = Math.abs(u * 2 - 1);
        const y = rise * Math.pow(v, 1.62) + upturn * Math.pow(1 - v, 2.5) * Math.pow(yU, 3.0) - 0.02 * Math.sin(Math.PI * u) * (1 - v);
        pos.push(x, y, z);
        uv.push(u * (sideLen / (uvScale * 0.56)), v * (slopeLen / uvScale));
      }
    }
    for (let j = 0; j < segV; j++) {
      for (let i = 0; i < segU; i++) {
        const a = base + j * (segU + 1) + i;
        const b = a + (segU + 1);
        const c = a + 1;
        const d = b + 1;
        idx.push(a, b, c, c, b, d);
      }
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

/** Adds a polygonal roof (mesh + eave tube + corner ridges + upturned horn tips + optional lanterns) */
export function addPolyRoof(ctx, parent, opts) {
  const {
    sides = 4, radius = 2.5, rise = 1.0, upturn = 0.5, rotation = 0, y = 0,
    material, trimMaterial, trimRadius = 0.055, ridgeRadius = 0.042, curl = 0.26,
    lanterns = null, lanternScale = 0.72, lanternColor = 'red', name = '',
  } = opts;
  const mats = ctx.mats;
  const group = new THREE.Group();
  group.name = name || 'roof';
  group.position.y = y;
  const geo = createPolyRoofGeometry({ sides, radius, rise, upturn, rotation });
  const roof = new THREE.Mesh(geo, material || mats.roofTeal);
  roof.castShadow = true;
  roof.receiveShadow = true;
  group.add(roof);

  // eave trim following the lifted polygon at v = 0
  const eavePts = [];
  const eaveSteps = 7;
  for (let s = 0; s < sides; s++) {
    const a0 = rotation + (s * TAU) / sides;
    const a1 = rotation + ((s + 1) * TAU) / sides;
    const A = new THREE.Vector2(Math.cos(a0) * radius, Math.sin(a0) * radius);
    const B = new THREE.Vector2(Math.cos(a1) * radius, Math.sin(a1) * radius);
    for (let i = 0; i < eaveSteps; i++) {
      const u = i / eaveSteps;
      const yU = Math.abs(u * 2 - 1);
      eavePts.push(new THREE.Vector3(
        lerp(A.x, B.x, u), upturn * Math.pow(yU, 3.0), lerp(A.y, B.y, u)
      ));
    }
  }
  const eaveCurve = new THREE.CatmullRomCurve3(eavePts, true, 'centripetal', 0.5);
  const eaveTube = new THREE.Mesh(new THREE.TubeGeometry(eaveCurve, Math.max(48, sides * 12), trimRadius, 6, true), trimMaterial || mats.gold);
  eaveTube.castShadow = true;
  group.add(eaveTube);

  // ridges + horn-like corner tips
  for (let k = 0; k < sides; k++) {
    const a = rotation + (k * TAU) / sides;
    const dx = Math.cos(a), dz = Math.sin(a);
    const ridgePts = [];
    for (const v of [0, 0.14, 0.32, 0.54, 0.76, 0.92, 1]) {
      const shrink = lerp(1, 0.026, v);
      ridgePts.push(new THREE.Vector3(
        dx * radius * shrink,
        rise * Math.pow(v, 1.62) + upturn * Math.pow(1 - v, 2.5) - 0.008,
        dz * radius * shrink
      ));
    }
    const ridge = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ridgePts, false, 'centripetal', 0.5), 14, ridgeRadius, 5, false),
      trimMaterial || mats.gold
    );
    ridge.castShadow = true;
    group.add(ridge);
    if (curl > 0) {
      const c = curl;
      const cp = [
        new THREE.Vector3(dx * radius, upturn, dz * radius),
        new THREE.Vector3(dx * (radius + 0.2 * c), upturn + 0.11 * c, dz * (radius + 0.2 * c)),
        new THREE.Vector3(dx * (radius + 0.33 * c), upturn + 0.34 * c, dz * (radius + 0.33 * c)),
      ];
      const cTube = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cp, false, 'centripetal', 0.5), 8, ridgeRadius * 0.82, 5, false),
        trimMaterial || mats.gold
      );
      group.add(cTube);
    }
  }
  parent.add(group);

  if (lanterns) {
    for (const k of lanterns) {
      const a = rotation + (k * TAU) / sides;
      ctx.addLantern?.(group, {
        x: Math.cos(a) * radius * 0.985, y: upturn - 0.035, z: Math.sin(a) * radius * 0.985,
        scale: lanternScale, color: lanternColor, phase: k * 1.37 + rotation,
      });
    }
  }
  group.userData.apexY = rise;
  return group;
}

/** Rectangular hip roof with curved slopes, used by halls, gates and moon-gate walls */
export function addHipRoof(ctx, parent, opts) {
  const {
    width = 4, depth = 2.6, rise = 1.0, upturn = 0.42, y = 0,
    material, trimMaterial, trimRadius = 0.055, ridgeRadius = 0.055, curl = 0.3,
    lanterns = null, lanternScale = 0.72, lanternColor = 'red', name = '',
  } = opts;
  const mats = ctx.mats;
  const W = width, D = depth;
  const ridgeLen = Math.max(0.12, W - D * 0.72);
  const group = new THREE.Group();
  group.name = name || 'hip-roof';
  group.position.y = y;

  const pos = [], uv = [], idx = [];
  const uvScale = 0.58;
  function pushQuadGrid(pointFn, segU, segV, uScale, vScale) {
    const base = pos.length / 3;
    for (let j = 0; j <= segV; j++) {
      const v = j / segV;
      for (let i = 0; i <= segU; i++) {
        const u = i / segU;
        const p = pointFn(u, v);
        pos.push(p.x, p.y, p.z);
        uv.push(u * uScale, v * vScale);
      }
    }
    for (let j = 0; j < segV; j++) {
      for (let i = 0; i < segU; i++) {
        const a = base + j * (segU + 1) + i;
        const b = a + (segU + 1);
        const c = a + 1;
        const d = b + 1;
        idx.push(a, b, c, c, b, d);
      }
    }
  }
  const slopeY = (v, u) => rise * Math.pow(v, 1.62) + upturn * Math.pow(1 - v, 2.4) * Math.pow(Math.abs(u * 2 - 1), 3.0) - 0.04 * Math.sin(Math.PI * u) * (1 - v) * (D / 3);
  const slopeLenF = Math.hypot(D / 2, rise);
  const slopeLenS = Math.hypot(W / 2 - ridgeLen / 2, rise);
  // front & back
  for (const sz of [1, -1]) {
    pushQuadGrid((u, v) => {
      const xe = lerp(-W / 2, W / 2, u);
      const xr = lerp(-ridgeLen / 2, ridgeLen / 2, u);
      return { x: lerp(xe, xr, v), y: slopeY(v, u), z: sz * (D / 2) * (1 - v) };
    }, 14, 10, W / (uvScale * 0.56), slopeLenF / uvScale);
  }
  // left & right hip ends
  for (const sx of [-1, 1]) {
    pushQuadGrid((u, v) => {
      const ze = lerp(-D / 2, D / 2, u);
      return {
        x: sx * lerp(W / 2, ridgeLen / 2, v),
        y: slopeY(v, u),
        z: ze * (1 - v),
      };
    }, 8, 10, D / (uvScale * 0.56), slopeLenS / uvScale);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const roof = new THREE.Mesh(geo, material || mats.roofSlate);
  roof.castShadow = true;
  roof.receiveShadow = true;
  group.add(roof);

  // eave trim loop
  const eavePts = [];
  const edge = (xa, za, xb, zb, steps = 7) => {
    for (let i = 0; i < steps; i++) {
      const u = i / steps;
      const yU = Math.abs(u * 2 - 1);
      eavePts.push(new THREE.Vector3(lerp(xa, xb, u), upturn * Math.pow(yU, 3.0), lerp(za, zb, u)));
    }
  };
  edge(-W / 2, D / 2, W / 2, D / 2);
  edge(W / 2, D / 2, W / 2, -D / 2);
  edge(W / 2, -D / 2, -W / 2, -D / 2);
  edge(-W / 2, -D / 2, -W / 2, D / 2);
  const eaveCurve = new THREE.CatmullRomCurve3(eavePts, true, 'centripetal', 0.5);
  const eaveTube = new THREE.Mesh(new THREE.TubeGeometry(eaveCurve, 84, trimRadius, 6, true), trimMaterial || mats.gold);
  eaveTube.castShadow = true;
  group.add(eaveTube);

  // four corner ridges
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pts = [];
      for (const v of [0, 0.16, 0.36, 0.58, 0.8, 1]) {
        pts.push(new THREE.Vector3(
          sx * lerp(W / 2, ridgeLen / 2, v),
          rise * Math.pow(v, 1.62) + upturn * Math.pow(1 - v, 2.4) - 0.01,
          sz * (D / 2) * (1 - v)
        ));
      }
      const tube = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'centripetal', 0.5), 12, ridgeRadius, 5, false),
        trimMaterial || mats.gold
      );
      tube.castShadow = true;
      group.add(tube);
    }
  }
  // main ridge and upturned finials
  const rl = ridgeLen / 2;
  const ridgePts = [new THREE.Vector3(-rl, rise, 0), new THREE.Vector3(0, rise + 0.015, 0), new THREE.Vector3(rl, rise, 0)];
  const mainRidge = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ridgePts, false, 'centripetal', 0.5), 16, ridgeRadius * 1.15, 6, false),
    trimMaterial || mats.gold
  );
  mainRidge.castShadow = true;
  group.add(mainRidge);
  if (curl > 0) {
    for (const sx of [-1, 1]) {
      const cp = [
        new THREE.Vector3(sx * rl, rise, 0),
        new THREE.Vector3(sx * (rl + 0.15 * curl), rise + 0.09 * curl, 0),
        new THREE.Vector3(sx * (rl + 0.25 * curl), rise + 0.3 * curl, 0),
      ];
      const tail = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cp, false, 'centripetal', 0.5), 9, ridgeRadius * 1.05, 6, false),
        trimMaterial || mats.gold
      );
      tail.castShadow = true;
      group.add(tail);
      const bead = new THREE.Mesh(new THREE.SphereGeometry(ridgeRadius * 1.5, 8, 6), trimMaterial || mats.gold);
      bead.position.copy(cp[0]);
      group.add(bead);
    }
  }
  parent.add(group);

  if (lanterns) {
    for (const l of lanterns) {
      ctx.addLantern?.(group, { x: l.x, y: upturn - 0.03, z: l.z, scale: l.scale ?? lanternScale, color: lanternColor, phase: l.x * 1.7 + l.z });
    }
  }
  group.userData.apexY = rise;
  return group;
}

/* ================================================================== */
/*  Plaque                                                             */
/* ================================================================== */

export function createPlaque(ctx, text, width, height, opts = {}) {
  const tex = makePlaqueTexture(text, opts);
  const mat = new THREE.MeshStandardMaterial({
    map: tex, emissiveMap: tex, emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.25,
    roughness: 0.55, metalness: 0.15,
  });
  ctx.plaqueMats.push(mat);
  const g = new THREE.Group();
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(width, height), mat);
  g.add(plane);
  const back = new THREE.Mesh(new THREE.BoxGeometry(width + 0.08, height + 0.08, 0.06), ctx.mats.woodDark);
  back.position.z = -0.035;
  back.castShadow = true;
  g.add(back);
  return g;
}

/* ================================================================== */
/*  Lanterns                                                           */
/* ================================================================== */

let lanternGeoCache = null;
let lanternRigCache = null;

function makeLanternRig(mats) {
  const bodyRed = new THREE.Group();
  const bodyWarm = new THREE.Group();
  const geos = {
    cord: new THREE.CylinderGeometry(0.011, 0.011, 0.14, 5),
    top: new THREE.CylinderGeometry(0.075, 0.098, 0.05, 10),
    body: new THREE.SphereGeometry(0.135, 12, 9),
    bottom: new THREE.CylinderGeometry(0.085, 0.06, 0.045, 10),
    tassel: new THREE.CylinderGeometry(0.018, 0.026, 0.2, 5),
    bead: new THREE.SphereGeometry(0.035, 8, 6),
  };
  geos.body.scale(1, 1.12, 1);
  lanternGeoCache = geos;
  const build = (bodyMat) => {
    const g = new THREE.Group();
    const add = (geo, mat, y) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.y = y;
      m.castShadow = true;
      g.add(m);
      return m;
    };
    add(geos.cord, mats.woodDark, -0.07);
    add(geos.top, mats.gold, -0.165);
    add(geos.body, bodyMat, -0.3);
    add(geos.bottom, mats.gold, -0.438);
    add(geos.tassel, mats.gold, -0.565);
    add(geos.bead, mats.gold, -0.47);
    return g;
  };
  lanternRigCache = { red: build(mats.lanternRed), warm: build(mats.lanternWarm) };
}

/** Attach a hanging lantern to ctx (registers swing animation) */
export function addLantern(ctx, parent, { x = 0, y = 0, z = 0, scale = 1, color = 'red', halo = true, phase = null, amp = 0.075 } = {}) {
  if (!lanternRigCache) makeLanternRig(ctx.mats);
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.scale.setScalar(scale);
  const rig = lanternRigCache[color === 'warm' ? 'warm' : 'red'].clone(true);
  g.add(rig);
  if (halo) {
    const sp = new THREE.Sprite(ctx.mats.halo);
    sp.position.y = -0.3;
    sp.scale.set(1.8, 1.8, 1);
    sp.renderOrder = 6;
    g.add(sp);
  }
  parent.add(g);
  ctx.swingers.push({
    group: g, phase: phase ?? Math.random() * TAU, amp, baseX: 0, baseZ: 0, axis: 'both',
  });
  return g;
}

/** Create a free-standing lantern on a post or stone pedestal (still gently sways its inner lantern) */
export function addPostLantern(ctx, parent, { x = 0, y = 0, z = 0, height = 1.9, scale = 0.75, color = 'red', arm = 0.34, phase = null } = {}) {
  const mats = ctx.mats;
  const g = new THREE.Group();
  g.position.set(x, y, z);
  // stone pedestal
  const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.21, 0.28, 8), mats.stone);
  ped.position.y = 0.14;
  ped.castShadow = true;
  g.add(ped);
  // post
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.055, height, 8), mats.redDark);
  post.position.y = 0.28 + height / 2;
  post.castShadow = true;
  g.add(post);
  // top cap and gold collar
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 6), mats.gold);
  cap.position.y = 0.28 + height + 0.03;
  g.add(cap);
  // curved bracket arm
  const topY = 0.28 + height - 0.12;
  const armPts = [
    new THREE.Vector3(0, topY, 0),
    new THREE.Vector3(arm * 0.45, topY + 0.16, 0),
    new THREE.Vector3(arm, topY + 0.12, 0),
  ];
  const armTube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(armPts, false, 'centripetal', 0.5), 8, 0.028, 5, false), mats.woodDark);
  armTube.castShadow = true;
  g.add(armTube);
  addLantern(ctx, g, { x: arm, y: topY + 0.08, z: 0, scale, color, phase: phase ?? 0.4, amp: 0.085 });
  parent.add(g);
  return g;
}

/* ================================================================== */
/*  Glow update                                                        */
/* ================================================================== */

export function updateArchGlow(ctx, state) {
  const g = ctx.mats.glow;
  const L = state.lantern;
  g.window.emissiveIntensity = 0.14 + L * 0.92;
  g.door.emissiveIntensity = 0.12 + L * 0.86;
  g.lanternRed.emissiveIntensity = 0.62 + L * 2.15;
  g.lanternWarm.emissiveIntensity = 0.45 + L * 1.9;
  g.halo.opacity = 0.02 + Math.min(L, 1.7) * 0.19;
  for (let i = 0; i < ctx.plaqueMats.length; i++) {
    ctx.plaqueMats[i].emissiveIntensity = 0.22 + L * 0.4;
  }
}
