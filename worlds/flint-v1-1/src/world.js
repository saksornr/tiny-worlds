import * as THREE from 'three';
import * as geo from './geo.js';
import * as living from './living.js';
import * as fx from './fx.js';
import { createWaterMaterial, RippleField } from './water.js';
import { tableTexture } from './textures.js';
import { rand } from './util.js';

function setCastShadow(obj) {
  obj.traverse(o => { if (o.isMesh) o.castShadow = true; });
}
function collectEmissive(obj, out) {
  obj.traverse(o => {
    if (o.isMesh && o.material && o.material.emissive) out.push(o.material);
  });
}

export function buildWorld(scene, camera, controls) {
  // ---------------------------------------------------------- mood system
  const moodRefs = { lanterns: [], windows: [] };
  const MOODS = {
    day: { bg: '#a9c6de', fog: '#cfe0ee', hemi: 0.95, hemiC: '#cfe0ff', hemiG: '#8a6a4a', sun: 1.15, sunC: '#fff1dd', lantern: 0.5, window: 0.7 },
    golden: { bg: '#e8bd7a', fog: '#f0d5a8', hemi: 0.65, hemiC: '#ffe0b0', hemiG: '#8a6a4a', sun: 1.0, sunC: '#ffd9a0', lantern: 1.0, window: 1.0 },
    night: { bg: '#05070d', fog: '#0b1020', hemi: 0.3, hemiC: '#3a4a6a', hemiG: '#2a1a12', sun: 0.02, sunC: '#ffffff', lantern: 5.0, window: 2.5 },
  };
  let currentMood = 'day';
  function applyMood(name) {
    const c = MOODS[name];
    scene.background = new THREE.Color(c.bg);
    scene.fog = new THREE.Fog(c.fog, 6, 120);
    hemi.intensity = c.hemi;
    hemi.color.set(c.hemiC);
    hemi.groundColor.set(c.hemiG);
    sun.intensity = c.sun;
    sun.color.set(c.sunC);
    for (const l of moodRefs.lanterns) l.intensity = c.lantern;
    for (const m of moodRefs.windows) m.emissiveIntensity = c.window;
    if (moodRefs.stars) moodRefs.stars.mat.opacity = (name === 'night') ? 0.9 : 0;
    currentMood = name;
  }

  // ---------------------------------------------------------- lights
  const hemi = new THREE.HemisphereLight(0xcfe0ff, 0x8a6a4a, 0.95);
  const sun = new THREE.DirectionalLight(0xfff1dd, 1.15);
  sun.position.set(18, 30, 12);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -40; sun.shadow.camera.right = 40;
  sun.shadow.camera.top = 40; sun.shadow.camera.bottom = -40;
  sun.shadow.camera.far = 120;
  sun.shadow.bias = -0.0004;
  scene.add(hemi, sun);

  // ---------------------------------------------------------- scene setup
  scene.background = new THREE.Color(MOODS.day.bg);
  scene.fog = new THREE.Fog(MOODS.day.fog, 6, 120);

  // table
  const tableMat = new THREE.MeshStandardMaterial({ map: tableTexture, roughness: 0.85 });
  const table = new THREE.Mesh(new THREE.PlaneGeometry(80, 64), tableMat);
  table.rotation.x = -Math.PI / 2;
  table.receiveShadow = true;
  scene.add(table);

  // ---------------------------------------------------------- shared water
  const waterMat = createWaterMaterial();
  function makeWater(w, d, cx, cz) {
    const g = new THREE.PlaneGeometry(w, d, 20, 20);
    const m = new THREE.Mesh(g, waterMat);
    m.rotation.x = -Math.PI / 2;
    m.position.set(cx, 0.1, cz);
    m.userData = { cx, cz };
    m.name = 'water-' + cx + '-' + cz;
    scene.add(m);
    return m;
  }

  // ---------------------------------------------------------- paths
  scene.add(geo.buildPathRect([-2.5, -30], [2.5, 4], 5));
  scene.add(geo.buildPathRect([-2.5, -14], [-14, -14], 4));
  scene.add(geo.buildPathRect([2.5, -14], [14, -14], 4));
  scene.add(geo.buildPathRect([-2.5, 4], [2.5, 14], 5));

  // ---------------------------------------------------------- pavilions
  const pavMain = geo.buildPavilion(0, 8, 18, 12);
  pavMain.name = 'pavMain';
  const pavWest = geo.buildPavilion(-20, 8, 12, 8);
  pavWest.name = 'pavWest';
  const pavEast = geo.buildPavilion(20, 8, 12, 8);
  pavEast.name = 'pavEast';
  scene.add(pavMain, pavWest, pavEast);
  setCastShadow(pavMain); setCastShadow(pavWest); setCastShadow(pavEast);
  collectEmissive(pavMain, moodRefs.windows);
  collectEmissive(pavWest, moodRefs.windows);
  collectEmissive(pavEast, moodRefs.windows);

  // ---------------------------------------------------------- ponds
  makeWater(14, 12, -21, -6);
  makeWater(14, 12, 21, -6);
  makeWater(12, 10, 0, 19); // canal

  // rock islands in the ponds
  const rockW = geo.buildRock(-21, -6, 0.9, 11);
  const rockE = geo.buildRock(21, -6, 0.9, 12);
  const rockIslandN = geo.buildRock(-18, 26, 0.8, 30);
  scene.add(rockW, rockE, rockIslandN);
  setCastShadow(rockW); setCastShadow(rockE); setCastShadow(rockIslandN);

  // stepping stones in the ponds
  for (let i = 0; i < 3; i++) {
    const x = -21 + rand(-5, 5), z = -6 + rand(-4, 4);
    scene.add(geo.box(0.9, 0.16, 0.9, geo.stoneMat, x, 0.08, z));
  }
  for (let i = 0; i < 3; i++) {
    const x = 21 + rand(-5, 5), z = -6 + rand(-4, 4);
    scene.add(geo.box(0.9, 0.16, 0.9, geo.stoneMat, x, 0.08, z));
  }

  // ---------------------------------------------------------- canal bridge
  scene.add(geo.buildArchBridge(-6, 6, 14, 3.4));

  // ---------------------------------------------------------- koi
  const koiDefs = [
    [-21 + rand(-4, 4), -6 + rand(-3, 3), 0xc0392b],
    [-21 + rand(-4, 4), -6 + rand(-3, 3), 0xf5f0e1],
    [-21 + rand(-4, 4), -6 + rand(-3, 3), 0xb9770e],
    [-21 + rand(-4, 4), -6 + rand(-3, 3), 0xc0392b],
    [21 + rand(-4, 4), -6 + rand(-3, 3), 0xc0392b],
    [21 + rand(-4, 4), -6 + rand(-3, 3), 0xf5f0e1],
    [21 + rand(-4, 4), -6 + rand(-3, 3), 0xb9770e],
  ];
  const koi = koiDefs.map(([x, z, c]) => { const k = living.buildKoi(x, z, c); k.name = 'koi'; return k; });
  koi.forEach(k => scene.add(k));

  // ---------------------------------------------------------- boats
  const boats = [];
  function catmullRom(pts, cyclic) {
    return new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(p[0], p[1], p[2])), cyclic);
  }
  // west pond loop (2 boats)
  const loopW = catmullRom([[-25, 0.4, -9], [-25, 0.4, -3], [-17, 0.4, -3], [-17, 0.4, -9]], true);
  for (let i = 0; i < 2; i++) {
    const b = living.buildBoat();
    b.name = 'boat-west-' + i;
    b.userData = { curve: loopW, phase: i * 0.5, speed: 0.35 + i * 0.2, bobPhase: rand(0, 6) };
    scene.add(b);
    boats.push(b);
  }
  // canal boat
  const canalPath = catmullRom([[0, 0.4, 14], [0, 0.4, 19], [0, 0.4, 24]]);
  {
    const b = living.buildBoat();
    b.name = 'boat-canal';
    b.userData = { curve: canalPath, phase: 0, speed: 0.25, bobPhase: rand(0, 6) };
    scene.add(b);
    boats.push(b);
  }
  // east pond loop (1 boat)
  const loopE = catmullRom([[17, 0.4, -9], [17, 0.4, -3], [25, 0.4, -3], [25, 0.4, -9]], true);
  {
    const b = living.buildBoat();
    b.name = 'boat-east';
    b.userData = { curve: loopE, phase: 0.3, speed: 0.3, bobPhase: rand(0, 6) };
    scene.add(b);
    boats.push(b);
  }
  setCastShadow(...boats);

  // ---------------------------------------------------------- lanterns
  const lanternSpots = [[-9, 8], [9, 8], [0, -20], [0, -24], [0, 26], [-20, 8], [20, 8]];
  for (const [x, z] of lanternSpots) {
    const l = fx.buildLantern(x, z, 0);
    l.name = 'lantern';
    scene.add(l);
    moodRefs.lanterns.push(l.userData.light);
    setCastShadow(l);
  }

  // ---------------------------------------------------------- figures
  const figDefs = [
    { x: -1, z: -28, yaw: 0, behavior: 'walk', tag: 'w1' },
    { x: 1, z: -28, yaw: Math.PI, behavior: 'walk', tag: 'w2' },
    { x: 0, z: 26, yaw: 0, behavior: 'gather', tag: 'g1' },
    { x: 6, z: 8, yaw: 0, behavior: 'taichi', tag: 't1' },
    { x: 0, z: -20, yaw: 0, behavior: 'lantern', tag: 'l1' },
  ];
  const figures = figDefs.map(f => { const g = living.buildFigure(f); g.name = 'fig-' + f.tag; return g; });
  figures.forEach(f => scene.add(f));
  setCastShadow(...figures);

  // ---------------------------------------------------------- north garden
  for (let i = 0; i < 4; i++) {
    const a = i * 1.57;
    const r = geo.buildRock(-18 + Math.cos(a) * 2.2, 26 + Math.sin(a) * 2.2, 0.8 + i * 0.2, 20 + i);
    scene.add(r);
  }
  const bambooRoot = living.buildBamboo(0, 27, 4.2);
  scene.add(bambooRoot);
  const trees = [
    living.buildTree(12, 26, 2.6, 1, 'round'),
    living.buildTree(-6, 29, 3.2, 1.1, 'pine'),
    living.buildTree(6, 30, 2.2, 0.9, 'round'),
    living.buildTree(-26, 26, 2.4, 1, 'round'),
  ];
  trees.forEach(t => scene.add(t));
  setCastShadow(...trees);
  const sitter = living.buildFigure({ x: -18, z: 26, yaw: 0, behavior: 'sit' });
  scene.add(sitter);
  setCastShadow(sitter);

  // ---------------------------------------------------------- weather & effects
  const birds = [
    fx.buildBird(0, 5, 18, rand(0, 6)),
    fx.buildBird(0, 15, 24, rand(0, 6)),
    fx.buildBird(0, 27, 29, rand(0, 6)),
  ];
  const clouds = [
    fx.buildCloud(0, 0, 20, 1),
    fx.buildCloud(0, 10, 26, 1.2),
    fx.buildCloud(0, -5, 31, 0.9),
  ];
  const particles = fx.buildParticles(150);
  const incenses = [[0, 8], [-20, 8], [20, 8]].map(([x, z]) => fx.buildIncense(x, z, 3.0));
  birds.forEach(b => scene.add(b));
  clouds.forEach(c => scene.add(c));
  scene.add(particles);
  incenses.forEach(c => scene.add(c));

  // ---------------------------------------------------------- stars (visible in night mood)
  {
    const n = 260;
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n * 3; i++) {
      const r = Math.cbrt(Math.random());
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i] = r * Math.sin(phi) * Math.cos(theta);
      pos[i + 1] = r * Math.cos(phi) * 0.6;
      pos[i + 2] = r * Math.sin(phi) * Math.sin(theta) * 0.6;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.9, transparent: true, opacity: 0, depthWrite: false });
    const stars = new THREE.Points(starGeo, starMat);
    stars.frustumCulled = false;
    scene.add(stars);
    moodRefs.stars = { mesh: stars, mat: starMat };
  }

  // ---------------------------------------------------------- ripples
  const ripples = {
    west: new RippleField(scene),
    east: new RippleField(scene),
    canal: new RippleField(scene),
  };

  // ---------------------------------------------------------- update
  function walkerZ(which, t) {
    if (which === 0) return -28 + ((t * 0.1) % 32);
    return 4 - ((t * 0.1) % 32);
  }
  let lastRippleSpawn = -10;
  function update(dt, t) {
    // boats
    for (const b of boats) {
      const u = b.userData;
      u.phase = (u.phase + dt * u.speed) % 1;
      const f = u.curve.getPointAt(u.phase);
      const prev = u.curve.getPointAt(Math.max(0, u.phase - 0.02));
      const tan = new THREE.Vector3().subVectors(f, prev);
      b.position.set(f.x, 0.35 + Math.sin(t * 2 + u.bobPhase) * 0.04, f.z);
      b.rotation.y = Math.atan2(tan.x, tan.z);
    }
    // koi
    for (const k of koi) living.koiUpdate(k, t);
    // figures
    for (const f of figures) {
      if (f.userData.cfg.tag === 'w1') f.position.set(-1, 0, walkerZ(0, t));
      if (f.userData.cfg.tag === 'w2') f.position.set(1, 0, walkerZ(1, t));
      living.figureUpdate(f, t);
    }
    // trees & bamboo
    for (const tr of trees) living.treeUpdate(tr, t);
    living.bambooUpdate(bambooRoot, t);
    // birds, clouds, incense, particles
    for (const b of birds) fx.birdUpdate(b, t);
    for (const c of clouds) fx.cloudUpdate(c, t);
    for (const c of incenses) fx.incenseUpdate(c, t);
    fx.particleUpdate(particles, t);
    // ripples
    if (t - lastRippleSpawn > 1.3) {
      lastRippleSpawn = t;
      ripples.west.spawn(rand(-20, -22), rand(-10, -2));
      ripples.east.spawn(rand(22, 24), rand(-10, -2));
      ripples.canal.spawn(rand(-4, 4), rand(16, 23));
    }
    ripples.west.update(dt); ripples.east.update(dt); ripples.canal.update(dt);
    if (waterMat.uniforms.uTime) waterMat.uniforms.uTime.value = t;
  }

  // ---------------------------------------------------------- API
  function setMood(name) {
    if (MOODS[name]) applyMood(name);
  }
  applyMood('day');
  return {
    scene, camera, controls,
    update(dt, t) { update(dt, t); },
    setMood,
  };
}
