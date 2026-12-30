// The Miniature Chinese City - procedural world ("Zhujiajiao", a water town in Zhejiang)
import * as THREE from 'three';

// ---------------------------------------------------------------- materials
const matCache = new Map();
function makeMat(key, opts) {
  if (!matCache.has(key)) matCache.set(key, new THREE.MeshStandardMaterial(Object.assign({ roughness: 0.9, metalness: 0 }, opts || {})));
  return matCache.get(key);
}
const M = {
  ground: makeMat('ground', { color: 0x6aa84f, roughness: 1 }),
  street: makeMat('street', { color: 0x4a4a55, roughness: 0.95 }),
  stone: makeMat('stone', { color: 0xcfc4b0, roughness: 0.9 }),
  wood: makeMat('wood', { color: 0x9c6b3c, roughness: 0.9 }),
  roof: makeMat('roof', { color: 0xb8b2a4, roughness: 0.8 }),
  redWall: makeMat('redWall', { color: 0xc0392b, roughness: 0.85 }),
  paperWall: makeMat('paperWall', { color: 0xe8dcc8, roughness: 0.95 }),
  tileRed: makeMat('tileRed', { color: 0xc0392b, roughness: 0.8 }),
  trunk: makeMat('trunk', { color: 0x7a5230, roughness: 1 }),
  leaf1: makeMat('leaf1', { color: 0x4e9a4e, roughness: 0.9 }),
  leaf2: makeMat('leaf2', { color: 0x79c25a, roughness: 0.9 }),
  boat: makeMat('boat', { color: 0xded2c0, roughness: 0.8 }),
  canopy: makeMat('canopy', { color: 0x3a3a44, roughness: 0.8 }),
  frame: makeMat('frame', { color: 0x3a3a44, roughness: 0.8 }),
  wheel: makeMat('wheel', { color: 0x222222, roughness: 0.6 }),
  lantern: makeMat('lantern', { color: 0x8e1f1f, emissive: 0xff3333, emissiveIntensity: 0.6 }),
  skin: makeMat('skin', { color: 0xf2c9a0, roughness: 0.6 }),
  clothA: makeMat('clothA', { color: 0xe74c3c, roughness: 0.8 }),
  clothB: makeMat('clothB', { color: 0x3d5a99, roughness: 0.8 }),
  clothC: makeMat('clothC', { color: 0xf1c40f, roughness: 0.8 }),
  clothD: makeMat('clothD', { color: 0x16a085, roughness: 0.8 }),
  clothE: makeMat('clothE', { color: 0x9b59b6, roughness: 0.8 }),
  clothF: makeMat('clothF', { color: 0x34495e, roughness: 0.8 }),
};

// emissive window materials (glowing windows at night)
const windowMats = new Set();
export function setWindowGlow(night, el) {
  const level = night ? 1.9 : (el > 0 ? 0.5 : 1.0);
  for (const m of windowMats) m.emissiveIntensity = level;
}

// ---------------------------------------------------------------- helpers
function box(w, d, h, mat, x, y, z, rot) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, d, h), mat);
  m.position.set(x, y, z);
  if (rot) m.rotation.set(rot[0], rot[1], rot[2]);
  return m;
}
function cyl(r, h, mat, x, y, z, rot) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 16), mat);
  m.position.set(x, y, z);
  if (rot) m.rotation.set(rot[0], rot[1], rot[2]);
  return m;
}
function sph(r, mat, x, y, z) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), mat);
  m.position.set(x, y, z);
  return m;
}
function mod(a, n) { return a - Math.floor(a / n) * n; }
function lerp(a, b, t) { return a + (b - a) * t; }

function makeTextSprite(text, x, y, z, opts) {
  opts = opts || {};
  const canvas = document.createElement('canvas');
  canvas.width = 256; canvas.height = 64;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 256, 64);
  ctx.fillStyle = opts.color || '#ffffff';
  ctx.font = 'bold 36px sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, 128, 32);
  const tex = new THREE.CanvasTexture(canvas);
  const sm = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, opacity: opts.opacity === undefined ? 0.95 : opts.opacity });
  const sp = new THREE.Sprite(sm);
  sp.scale.set(opts.scale === undefined ? 6 : opts.scale, opts.scale === undefined ? 1.5 : opts.scale * 0.25, 1);
  sp.position.set(x, y, z);
  return sp;
}

// ---------------------------------------------------------------- building builders
function createTower(x, z, w, d, tiers, tierH, wallMat, roofMat) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  let y = 0;
  for (let i = 0; i < tiers; i++) {
    const s = Math.pow(0.72, i);
    const bw = w * s, bd = d * s;
    const h = tierH;
    g.add(box(bw, bd, h, wallMat, 0, y + h / 2, 0));
    for (const side of [-1, 1]) {
      const strip = box(bw * 1.15, 0.16, 0.55, roofMat, 0, y + h + 0.1, side * (bd / 2 + 0.1));
      strip.rotation.x = -side * 0.25;
    }
    g.add(box(bw * 1.1, 0.24, bd * 1.1, roofMat, 0, y + h + 0.12, 0));
    y += h;
  }
  return g;
}

// add a grid of glowing windows to a building group (front side, -z)
function addWindows(g, w, d, h, nx, nz) {
  for (let i = 0; i < nx; i++) {
    for (let j = 0; j < nz; j++) {
      const mat = makeMat('win' + windowMats.size, { color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.5, roughness: 0.4 });
      windowMats.add(mat);
      const win = box(0.42, 0.55, 0.12, mat, -w / 2 + 0.7 + i * (w / nx), h / 2 + 0.1, -d / 2 - 0.01);
      g.add(win);
    }
  }
}

// ---------------------------------------------------------------- the world
export function buildWorld() {
  const group = new THREE.Group();
  const entities = [];
  const updates = [];

  // ground
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(500, 500), M.ground);
  ground.name = 'ground';
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = 0;
  group.add(ground);

  // streets
  function street(x, z, w, d) { group.add(box(w, 0.5, d, M.street, x, 0.25, z)); }
  street(0, -20, 104, 2.2);
  street(0, 20, 104, 2.2);
  street(-26, -20, 2.2, 28);
  street(-26, 20, 2.2, 28);
  street(26, -20, 2.2, 28);
  street(26, 20, 2.2, 28);

  // canal water (vertex-animated plane) + stone banks
  const waterGeo = new THREE.PlaneGeometry(80, 8, 48, 8);
  waterGeo.rotateX(-Math.PI / 2);
  const water = new THREE.Mesh(waterGeo, makeMat('water', { color: 0x4a90c0, roughness: 0.15, metalness: 0.25 }));
  water.name = 'water';
  water.position.set(0, 0.5, 4);
  group.add(water);
  group.add(box(80, 0.5, 0.9, M.stone, 0, 0.25, -4.45));
  group.add(box(80, 0.5, 0.9, M.stone, 0, 0.25, 4.45));

  // bridges at x = +-26 (stone arch over the canal)
  function createBridge(x) {
    // arch cross-section in the z-y plane (spanning the canal width), extruded along x
    const shape = new THREE.Shape();
    shape.moveTo(-4.3, 0);
    shape.lineTo(4.3, 0);
    for (let i = 1; i <= 8; i++) {
      const t = (i / 8) * Math.PI;
      const z = 4.3 - 8.6 * (i / 8);
      const y = 8.0 * (1 - Math.cos(t));
      shape.lineTo(z, y);
    }
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 2.6, bevelEnabled: false });
    geo.rotateY(Math.PI / 2);
    const arch = new THREE.Mesh(geo, M.stone);
    arch.name = 'bridgeArch';
    arch.position.set(x, 0, 0);
    group.add(arch);
    group.add(box(2.6, 8.6, 0.8, M.stone, x, 4.3, -4.3));
    group.add(box(2.6, 8.6, 0.8, M.stone, x, 4.3, 4.3));
    group.add(box(2.6, 0.8, 11, M.stone, x, 8.9, 0));
  }
  createBridge(-26);
  createBridge(26);

  // ---------------- landmarks ----------------
  function platform(x, z, s) { group.add(box(s, 0.4, s, M.stone, x, 0.2, z)); }

  // pagoda
  platform(-34, -16, 9);
  const pagoda = createTower(-34, -16, 6, 6, 5, 1.15, M.paperWall, M.roof);
  pagoda.name = 'pagoda';
  group.add(pagoda);
  addWindows(pagoda, 6, 6, 5 * 1.15, 5, 3);

  // temple (red walls)
  platform(34, -16, 9);
  group.add(box(8, 4.5, 7, M.redWall, 34, 2.25, -16));
  const templeTower = createTower(34, -16, 7, 6, 2, 1.2, M.redWall, M.roof);
  templeTower.name = 'temple';
  group.add(templeTower);
  addWindows(templeTower, 7, 6, 2 * 1.2, 4, 2);

  // teahouse
  platform(0, -16, 6);
  const teahouse = createTower(0, -16, 4, 4, 4, 1.0, M.paperWall, M.roof);
  teahouse.name = 'teahouse';
  group.add(teahouse);
  addWindows(teahouse, 4, 4, 4 * 1.0, 3, 2);

  // market stalls along z=-20
  function createStall(x) {
    const g = new THREE.Group();
    g.name = 'stall';
    g.position.set(x, 0, -20);
    g.add(box(1.8, 0.08, 1.0, M.wood, 0, 0.54, 0));
    g.add(box(1.4, 0.5, 0.08, M.tileRed, 0, 0.5, -0.5));
    g.add(cyl(0.035, 1.1, M.trunk, 0.55, 0.55, 0.3));
    const um = new THREE.Mesh(new THREE.ConeGeometry(0.75, 1.0, 8), M.tileRed);
    um.position.set(0, 0.55, 0);
    g.add(um);
    const lantern = sph(0.16, M.lantern, 0.6, 0.2, -0.85);
    g.add(lantern);
    group.add(g);
    const ent = { obj: lantern, phase: Math.random() * 6 };
    ent.update = function (t) { lantern.material.emissiveIntensity = 0.5 + 0.5 * (0.5 + 0.5 * Math.sin(t * 2.5 + ent.phase)); };
    entities.push(ent);
  }
  createStall(-18); createStall(-6); createStall(6); createStall(18);

  // benches
  function createBench(x, z) {
    const g = new THREE.Group();
    g.name = 'bench';
    g.position.set(x, 0, z);
    g.add(box(1.6, 0.12, 0.5, M.wood, 0, 0.45, 0));
    for (const s of [-1, 1]) g.add(box(0.12, 0.45, 0.12, M.wood, s * 0.7, 0.225, 0));
    g.add(box(1.6, 0.5, 0.12, M.wood, 0, 0.7, 0.2));
    group.add(g);
  }
  createBench(-8, -16);
  createBench(8, -16);
  createBench(0, 16);

  // signs (text sprites)
  group.add(makeTextSprite('茶楼', 0, 0.5, -19.8, { scale: 5 }));
  group.add(makeTextSprite('寺', 34, 0.5, -20.5, { scale: 5 }));
  group.add(makeTextSprite('朱家角', -34, 0.5, -20.5, { scale: 4 }));

  // reeds / lotus in the canal
  function createReed(x, z) {
    const s = cyl(0.03, 1.2, M.trunk, x, 0.6, z);
    const f = sph(0.2, makeMat('pink' + (windowMats.size), { color: 0xff9ec3, roughness: 0.6, emissive: 0xff9ec3, emissiveIntensity: 0.4 }), x, 1.35, z);
    group.add(s); group.add(f);
  }
  [-5, 0, 5].forEach((x) => { createReed(x, -3.7); createReed(x, 3.7); });

  // trees along the canal banks and plaza
  function createTree(x, z, phase) {
    const g = new THREE.Group();
    g.name = 'tree';
    g.position.set(x, 0, z);
    g.add(cyl(0.16, 1.4, M.trunk, 0, 0.7, 0));
    const foliage = new THREE.Group();
    foliage.position.set(0, 1.5, 0);
    const leafGeo = new THREE.IcosahedronGeometry(0.7, 0);
    for (let i = 0; i < 3; i++) {
      const m = new THREE.Mesh(leafGeo, i % 2 ? M.leaf2 : M.leaf1);
      const a = (i / 3) * Math.PI * 2;
      m.position.set(Math.cos(a) * 0.7, 0, Math.sin(a) * 0.7);
      foliage.add(m);
    }
    g.add(foliage);
    group.add(g);
    const ent = { foliage: foliage, phase: phase };
    ent.update = function (t) {
      foliage.rotation.y = Math.sin(t + phase) * 0.12;
      foliage.rotation.x = Math.cos(t + phase) * 0.06;
    };
    entities.push(ent);
  }
  [[-36, 7], [-20, 7], [0, 7], [20, 7], [36, 7], [-36, -7], [-20, -7], [0, -7], [20, -7], [36, -7], [-30, -24], [30, -24]].forEach(([x, z], i) => createTree(x, z, i));

  // ---------------- people ----------------
  function createPerson(cfg) {
    const g = new THREE.Group();
    g.name = 'person';
    g.position.set(cfg.x, cfg.y || 0, cfg.z);
    const s = cfg.scale || 1;
    const legL = box(0.14 * s, 0.5 * s, 0.14 * s, cfg.cloth || M.clothA, -0.12 * s, 0.25 * s, 0);
    const legR = box(0.14 * s, 0.5 * s, 0.14 * s, cfg.cloth || M.clothA, 0.12 * s, 0.25 * s, 0);
    const body = box(0.36 * s, 0.45 * s, 0.28 * s, cfg.cloth || M.clothA, 0, 0.775 * s, 0);
    const head = sph(0.17 * s, M.skin, 0, 1.15 * s, 0);
    const armL = box(0.1 * s, 0.38 * s, 0.1 * s, cfg.cloth || M.clothA, -0.28 * s, 0.85 * s, 0);
    const armR = box(0.1 * s, 0.38 * s, 0.1 * s, cfg.cloth || M.clothA, 0.28 * s, 0.85 * s, 0);
    g.add(legL); g.add(legR); g.add(body); g.add(head); g.add(armL); g.add(armR);
    const person = {
      g, legL, legR, body, head, armL, armR,
      update: function (t) {
        if (cfg.action === 'sit') {
          body.position.y = 0.55;
          head.position.y = 0.95;
          head.position.z = 0.12;
          legL.rotation.x = 0.5; legR.rotation.x = 0.5;
          armL.rotation.x = 0.4; armR.rotation.x = 0.4;
        } else if (cfg.action === 'serve') {
          armL.rotation.x = -1.3; armR.rotation.x = 1.3;
        } else {
          body.rotation.z = Math.sin(t * 0.9) * 0.05;
          armL.rotation.x = Math.sin(t * 0.9 + 1) * 0.08;
          armR.rotation.x = Math.sin(t * 0.9 + 2) * 0.08;
        }
      }
    };
    person.update = person.update.bind(person);
    return person;
  }

  // walkers
  function createWalker(x0, z0, x1, z1, speed, cfg) {
    const span = Math.hypot(x1 - x0, z1 - z0);
    const person = createPerson(Object.assign({ x: x0, z: z0 }, cfg || {}));
    group.add(person.g);
    const ent = { person: person, start: { x: x0, z: z0 }, end: { x: x1, z: z1 }, speed: speed, span: span };
    ent.update = function (t) {
      const u = mod(t * ent.speed, 1);
      person.g.position.set(lerp(ent.start.x, ent.end.x, u), 0, lerp(ent.start.z, ent.end.z, u));
      const ph = t * 4;
      person.legL.rotation.x = Math.sin(ph) * 0.55;
      person.legR.rotation.x = -Math.sin(ph) * 0.55;
      person.body.position.y = 0.025 * Math.abs(Math.sin(ph));
      person.armL.rotation.x = Math.cos(ph) * 0.3;
      person.armR.rotation.x = -Math.cos(ph) * 0.3;
    };
    entities.push(ent);
  }
  createWalker(-38, -20, 8, -20, 1.4, { scale: 0.95 });
  createWalker(38, -20, -38, -20, 1.3, { scale: 0.95 });
  createWalker(-38, 20, 8, 20, 1.4, { scale: 0.95 });
  createWalker(-26, -30, -26, -8, 1.1, { scale: 0.9 });
  createWalker(26, 8, 26, 30, 1.3, { scale: 0.9 });

  // sitters on benches
  function createSitter(x, z, y, cfg) {
    const person = createPerson(Object.assign({ x: x, z: z, y: y, action: 'sit' }, cfg || {}));
    group.add(person.g);
    const ent = { person: person };
    ent.update = function (t) { person.update(t); };
    entities.push(ent);
  }
  createSitter(-8, -16, 0.5, { scale: 0.95, cloth: M.clothB });
  createSitter(8, -16, 0.5, { scale: 0.95, cloth: M.clothC });
  createSitter(0, 16, 0.5, { scale: 0.9, cloth: M.clothD });

  // a person serving at the teahouse
  const server = createPerson({ x: 0, z: -16, action: 'serve', scale: 1.0, cloth: M.clothE });
  group.add(server.g);
  entities.push({ person: server, update: function (t) { server.update(t); } });

  // toddler playing with a spinning top near the pagoda
  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.1, 10), M.wheel);
  top.position.set(-34, 0.1, -21);
  const topCone = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.5, 8), M.tileRed);
  topCone.position.set(-34, 0.45, -21);
  group.add(top); group.add(topCone);
  const toddler = createPerson({ x: -34, z: -21.5, y: 0.5, action: 'sit', scale: 0.95, cloth: M.clothF });
  group.add(toddler.g);
  entities.push({ person: toddler, update: function (t) { toddler.update(t); } });
  const topEnt = { obj: top, obj2: topCone };
  topEnt.update = function (t) { top.rotation.z = t * 3; topCone.rotation.z = t * 3; };
  entities.push(topEnt);

  // an idle person at the temple
  const templeGuy = createPerson({ x: 34, z: -16, action: 'idle', scale: 1.0, cloth: M.clothB });
  group.add(templeGuy.g);
  entities.push({ person: templeGuy, update: function (t) { templeGuy.update(t); } });

  // ---------------- boats ----------------
  function createBoat(x0, x1, speed) {
    const hull = box(2.6, 0.5, 1.6, M.boat, 0, 0.25, 0);
    const cabin = box(1.2, 0.5, 1.4, M.boat, -0.3, 0.6, 0);
    const canopy = box(0.9, 0.1, 1.2, M.canopy, 0, 1.0, 0);
    const g = new THREE.Group();
    g.add(hull); g.add(cabin); g.add(canopy);
    group.add(g);
    const p = createPerson({ x: 0, z: 0, action: 'idle', scale: 0.8, cloth: M.clothA });
    p.g.position.y = 0.5;
    g.add(p.g);
    const ent = { g: g, x0: x0, x1: x1, speed: speed };
    ent.update = function (t) {
      const u = mod(t * ent.speed, 1);
      g.position.set(lerp(ent.x0, ent.x1, u), 0, 0);
    };
    entities.push(ent);
  }
  createBoat(-14, -2, 0.8);
  createBoat(2, 14, 0.6);

  // ---------------- bicycles ----------------
  function createBike(x0, z0, x1, z1, speed) {
    const g = new THREE.Group();
    const wheelGeo = new THREE.TorusGeometry(0.3, 0.08, 8, 20);
    for (const zz of [-0.45, 0.45]) {
      const w = new THREE.Mesh(wheelGeo, M.wheel);
      w.position.set(0, 0.3, zz);
      g.add(w);
    }
    g.add(box(0.12, 0.12, 0.95, M.frame, 0, 0.72, 0));
    g.add(box(0.12, 0.12, 0.25, M.frame, 0, 0.95, 0));
    group.add(g);
    const span = Math.hypot(x1 - x0, z1 - z0);
    const ent = { g: g, x0: x0, z0: z0, x1: x1, z1: z1, speed: speed, span: span };
    ent.update = function (t) {
      const u = mod(t * ent.speed, 1);
      g.position.set(lerp(ent.x0, ent.x1, u), 0, lerp(ent.z0, ent.z1, u));
    };
    entities.push(ent);
  }
  createBike(-38, -20, 38, -20, 1.9);
  createBike(38, -20, -38, -20, 1.6);
  createBike(-26, -30, -26, -8, 1.2);
  createBike(26, 8, 26, 30, 1.4);

  // ---------------- effects: clouds, particles, stars, moon, lanterns ----------------
  function glowTexture(inner, outer) {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const ctx = c.getContext('2d');
    const gr = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, inner); gr.addColorStop(1, outer);
    ctx.fillStyle = gr; ctx.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }
  const glowTex = glowTexture('rgba(255,255,255,1)', 'rgba(255,255,255,0)');
  function cloud(x0, z0, scale) {
    const g = new THREE.Group();
    g.position.set(x0, 9, z0);
    for (let i = 0; i < 6; i++) {
      const r = (16 - i * 2.5) * scale;
      const sm = new THREE.SpriteMaterial({ map: glowTex, transparent: true, opacity: 0.85, depthWrite: false });
      const sp = new THREE.Sprite(sm);
      sp.scale.set(r * 2, r * 2, 1);
      const a = (i / 6) * Math.PI * 2;
      sp.position.set(Math.cos(a) * 14 * scale, 2 + (i % 3) * 3 * scale, Math.sin(a) * 14 * scale);
      g.add(sp);
    }
    group.add(g);
    const ent = { g: g, x0: x0, z0: z0, scale: scale };
    ent.update = function (t) {
      g.position.set(mod(x0 + t * 0.6 * scale, 160) - 80, 9 + Math.sin(t + x0) * 1.5, z0);
    };
    entities.push(ent);
  }
  cloud(0, -30, 1); cloud(0, 30, 0.8); cloud(40, 0, 0.7);

  // fireflies / drifting particles
  const N = 70;
  const pGeo = new THREE.BufferGeometry();
  const pPos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 90;
    pPos[i * 3 + 1] = 1 + Math.random() * 12;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 60;
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const pMat = new THREE.PointsMaterial({ color: 0xffd9a0, size: 0.6, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending });
  const particles = new THREE.Points(pGeo, pMat);
  group.add(particles);
  const pEnt = { obj: particles };
  pEnt.update = function (t) {
    for (let i = 0; i < N; i++) {
      pPos[i * 3] += Math.sin(t * 0.5 + i) * 0.4;
      pPos[i * 3] = mod(pPos[i * 3], 100) - 50;
      pPos[i * 3 + 1] += Math.cos(t * 0.7 + i) * 0.3;
      pPos[i * 3 + 2] += Math.sin(t * 0.4 + i * 2) * 0.4;
    }
    pGeo.attributes.position.needsUpdate = true;
  };

  // stars (visible at night)
  const starCount = 200;
  const sGeo = new THREE.BufferGeometry();
  const sPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const v = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize();
    const r = 95 + Math.random() * 70;
    sPos[i * 3] = v.x * r; sPos[i * 3 + 1] = v.y * r; sPos[i * 3 + 2] = v.z * r;
  }
  sGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
  const sMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.8, sizeAttenuation: true, transparent: true, opacity: 0.9 });
  const stars = new THREE.Points(sGeo, sMat);
  stars.visible = false;
  group.add(stars);
  const sEnt = { obj: stars };

  // moon
  const moonTex = glowTexture('rgba(255,240,200,1)', 'rgba(255,240,200,0)');
  const moon = new THREE.Sprite(new THREE.SpriteMaterial({ map: moonTex, transparent: true, opacity: 0.95 }));
  moon.position.set(45, 28, -70);
  moon.scale.set(14, 14, 1);
  group.add(moon);
  const mEnt = { obj: moon };

  // lantern posts on the bridges
  function bridgeLantern(x) {
    const l = sph(0.2, M.lantern, x, 9.6, 0);
    group.add(l);
    const ent = { obj: l };
    ent.update = function (t) { l.material.emissiveIntensity = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * 2 + x)); };
    entities.push(ent);
  }
  bridgeLantern(-26); bridgeLantern(26);

  // dispatch update
  for (const ent of entities) if (ent.update) updates.push(ent.update.bind(ent));
  updates.push(function (t) {
    const pos = waterGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      pos.setY(i, 0.12 * Math.sin(x * 0.5 + t * 2.0) + 0.12 * Math.cos(z * 0.6 - t * 1.3));
    }
    pos.needsUpdate = true;
    waterGeo.computeVertexNormals();
  });

  // cast shadows on all meshes except the water surface and the ground
  ground.receiveShadow = true;
  group.traverse(function (o) {
    if (o.isMesh && o !== water && o !== ground) o.castShadow = true;
  });

  return {
    group: group,
    updates: updates,
    setNight: function (night) { stars.visible = night; moon.visible = night; },
  };
}
