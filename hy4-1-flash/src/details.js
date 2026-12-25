import * as THREE from 'three';
import { groundHeight, WATER_Y, riverCurve } from './terrain.js';
import { setShadow, glowSprite, makeCanvas, canvasTexture, mulberry32 } from './utils.js';
import { glowTexture } from './utils.js';

/** Small tabletop details that make the world feel lived-in. */
export function createDetails({ makeLantern }) {
  const group = new THREE.Group();
  const rng = mulberry32(4242);
  const animated = [];
  const lanternMaterials = [];
  const glowSprites = [];

  const wood = new THREE.MeshStandardMaterial({ color: 0x6b432b, roughness: 0.78 });
  const darkWood = new THREE.MeshStandardMaterial({ color: 0x3d2418, roughness: 0.8 });
  const bamboo = new THREE.MeshStandardMaterial({ color: 0x9ab268, roughness: 0.76 });
  const stone = new THREE.MeshStandardMaterial({ color: 0xb6b2a5, roughness: 0.92 });
  const ceramic = new THREE.MeshStandardMaterial({ color: 0x3c6b72, roughness: 0.35, metalness: 0.1 });
  const whiteFeather = new THREE.MeshStandardMaterial({ color: 0xf8f5ec, roughness: 0.86 });
  const blackFeather = new THREE.MeshStandardMaterial({ color: 0x26262a, roughness: 0.85 });
  const redCrown = new THREE.MeshStandardMaterial({ color: 0xc94032, roughness: 0.7 });
  const beakMat = new THREE.MeshStandardMaterial({ color: 0xd0a95d, roughness: 0.7 });

  // ---- Turning wooden waterwheel ---------------------------------------
  function makeWaterwheel(x, z) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    // Stone millhouse base & support posts
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.24, 0.7), stone);
    base.position.set(0, 0.12, -0.75);
    g.add(base);
    for (const sx of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.0, 0.08), darkWood);
      post.position.set(sx * 0.36, 0.52, -0.55);
      g.add(post);
    }
    const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.0, 8), darkWood);
    axle.rotation.z = Math.PI / 2;
    axle.position.set(0, 0.42, -0.2);
    g.add(axle);

    const wheel = new THREE.Group();
    wheel.position.set(0, 0.42, -0.05);
    const R = 0.48;
    for (const sx of [-0.16, 0.16]) {
      const rim = new THREE.Mesh(new THREE.TorusGeometry(R, 0.028, 6, 20), wood);
      rim.rotation.y = Math.PI / 2;
      rim.position.x = sx;
      wheel.add(rim);
    }
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, R * 2, 5), wood);
      spoke.rotation.x = a;
      wheel.add(spoke);
      const paddle = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.11, 0.02), wood);
      paddle.position.set(0, Math.cos(a) * R, Math.sin(a) * R);
      paddle.rotation.x = a;
      wheel.add(paddle);
    }
    g.add(wheel);
    setShadow(g);
    group.add(g);
    animated.push({ type: 'wheel', obj: wheel });
    return g;
  }
  makeWaterwheel(8.4, 0.55);

  // ---- Red-crowned cranes (丹顶鹤) --------------------------------------
  function makeCrane(x, z, scale = 1, angle = 0, headUp = false) {
    const y = groundHeight(x, z);
    const g = new THREE.Group();
    g.position.set(x, Math.max(y, WATER_Y - 0.06), z);
    g.rotation.y = angle;
    g.scale.setScalar(scale);
    for (const sx of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.009, 0.36, 5), beakMat);
      leg.position.set(sx * 0.035, 0.18, 0);
      g.add(leg);
    }
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.1, 9, 7), whiteFeather);
    body.scale.set(0.8, 0.72, 1.45);
    body.position.y = 0.42;
    g.add(body);
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.14, 6), blackFeather);
    tail.rotation.x = -Math.PI / 2;
    tail.position.set(0, 0.42, -0.17);
    g.add(tail);
    for (const sx of [-1, 1]) {
      const wing = new THREE.Mesh(new THREE.SphereGeometry(0.075, 7, 6), whiteFeather);
      wing.scale.set(0.45, 0.55, 1.15);
      wing.position.set(sx * 0.075, 0.44, -0.02);
      g.add(wing);
      const tip = new THREE.Mesh(new THREE.SphereGeometry(0.048, 6, 5), blackFeather);
      tip.scale.set(0.4, 0.4, 0.9);
      tip.position.set(sx * 0.08, 0.43, -0.12);
      g.add(tip);
    }
    const neck = new THREE.Group();
    neck.position.set(0, 0.47, 0.1);
    neck.rotation.x = headUp ? -0.45 : -0.12;
    const neckMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.03, 0.28, 7), whiteFeather);
    neckMesh.position.y = 0.14;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.032, 7, 6), whiteFeather);
    head.position.y = 0.28;
    const crown = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 5, 0, Math.PI * 2, 0, Math.PI * 0.5), redCrown);
    crown.position.y = 0.3;
    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.01, 0.075, 5), beakMat);
    beak.rotation.x = Math.PI / 2;
    beak.position.set(0, 0.275, 0.05);
    neck.add(neckMesh, head, crown, beak);
    g.add(neck);
    setShadow(g);
    group.add(g);
    animated.push({ type: 'crane', obj: neck, phase: rng() * 6.28, base: neck.rotation.x });
    return g;
  }
  makeCrane(-2.15, 1.35, 0.95, 0.8, false);
  makeCrane(2.4, -0.55, 0.9, -1.1, true);

  // ---- Floating paper lotus lanterns ------------------------------------
  const lotusLanternMat = new THREE.MeshStandardMaterial({
    color: 0xffcf98, emissive: 0xff7a30, emissiveIntensity: 1.2,
    roughness: 0.75, side: THREE.DoubleSide,
  });
  lanternMaterials.push(lotusLanternMat);
  const petalMat = new THREE.MeshStandardMaterial({ color: 0xf7b8a8, roughness: 0.7, side: THREE.DoubleSide });
  const floaters = [];
  for (let i = 0; i < 18; i++) {
    const g = new THREE.Group();
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.08, 0.045, 8), lotusLanternMat);
    g.add(base);
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      const p = new THREE.Mesh(new THREE.ConeGeometry(0.038, 0.075, 4), petalMat);
      p.position.set(Math.cos(a) * 0.065, 0.02, Math.sin(a) * 0.065);
      p.rotation.z = -Math.cos(a) * 0.55;
      p.rotation.x = Math.sin(a) * 0.55;
      g.add(p);
    }
    const flame = new THREE.Mesh(new THREE.SphereGeometry(0.025, 6, 5), new THREE.MeshBasicMaterial({ color: 0xffe6a0 }));
    flame.position.y = 0.06;
    g.add(flame);
    const glow = glowSprite(0.52, 0xffa04a, 0.4);
    glow.position.y = 0.07;
    glow.userData.baseScale = 0.52;
    glowSprites.push(glow);
    g.add(glow);
    const u = (i / 18 + rng() * 0.02) % 1;
    const p = riverCurve.getPointAt(u);
    g.position.set(p.x + (rng() - 0.5) * 1.2, WATER_Y + 0.02, p.z + (rng() - 0.5) * 0.9);
    g.scale.setScalar(0.8 + rng() * 0.4);
    group.add(g);
    floaters.push({ obj: g, u, offsetX: (rng() - 0.5) * 0.9, offsetZ: (rng() - 0.5) * 0.7, speed: 0.004 + rng() * 0.004, phase: rng() * 6.28 });
  }

  // ---- Small tea stall with striped awning ------------------------------
  function makeTeaStall(x, z, angle = 0) {
    const y = groundHeight(x, z);
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = angle;
    const counter = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.34, 0.42), wood);
    counter.position.y = 0.17;
    g.add(counter);
    const top = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.04, 0.5), darkWood);
    top.position.y = 0.36;
    g.add(top);
    for (const sx of [-0.5, 0.5]) for (const sz of [-0.18, 0.18]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.025, 0.95, 6), darkWood);
      post.position.set(sx, 0.48, sz);
      g.add(post);
    }
    // Striped silk awning
    const c = makeCanvas(128, 64);
    const ctx = c.getContext('2d');
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = i % 2 ? '#b84937' : '#ede1c6';
      ctx.fillRect(i * 16, 0, 16, 64);
    }
    const awning = new THREE.Mesh(
      new THREE.PlaneGeometry(1.3, 0.68),
      new THREE.MeshStandardMaterial({ map: canvasTexture(c), roughness: 0.85, side: THREE.DoubleSide })
    );
    awning.rotation.x = -Math.PI / 2 + 0.18;
    awning.position.set(0, 0.96, 0);
    g.add(awning);
    // Ceramic tea jars & cups
    for (let i = -1; i <= 1; i++) {
      const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.13, 8), ceramic);
      jar.position.set(i * 0.29, 0.44, -0.05);
      g.add(jar);
      const lid = new THREE.Mesh(new THREE.SphereGeometry(0.052, 7, 5, 0, Math.PI * 2, 0, Math.PI / 2), darkWood);
      lid.position.set(i * 0.29, 0.505, -0.05);
      g.add(lid);
    }
    const lan = makeLantern ? makeLantern(0.55) : null;
    if (lan) {
      lan.position.set(0.52, 0.82, 0.22);
      g.add(lan);
    }
    setShadow(g);
    group.add(g);
    return g;
  }
  makeTeaStall(-3.35, -3.0, 0.55);

  // ---- Bamboo fence & potted plants ------------------------------------
  function makeBambooFence(x0, z0, x1, z1, segments = 6) {
    const g = new THREE.Group();
    const len = Math.hypot(x1 - x0, z1 - z0);
    const ang = Math.atan2(x1 - x0, z1 - z0);
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t;
      const h = groundHeight(x, z);
      if (h < WATER_Y + 0.05) continue;
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.02, 0.42, 5), bamboo);
      post.position.set(x, h + 0.2, z);
      g.add(post);
    }
    for (const yy of [0.14, 0.32]) {
      const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, len, 5), bamboo);
      rail.rotation.z = Math.PI / 2;
      rail.rotation.y = ang - Math.PI / 2;
      rail.position.set((x0 + x1) / 2, groundHeight((x0 + x1) / 2, (z0 + z1) / 2) + yy, (z0 + z1) / 2);
      g.add(rail);
    }
    setShadow(g);
    group.add(g);
  }
  makeBambooFence(-8.9, 6.4, -6.6, 6.9, 6);
  makeBambooFence(4.6, 3.8, 6.0, 3.4, 4);

  function makePottedPlant(x, z, scale = 1) {
    const y = groundHeight(x, z);
    if (y < WATER_Y + 0.08) return;
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.scale.setScalar(scale);
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.075, 0.16, 9), ceramic);
    pot.position.y = 0.08;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.108, 0.014, 5, 10), ceramic);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.16;
    const shrub = new THREE.Mesh(new THREE.IcosahedronGeometry(0.11, 1), new THREE.MeshStandardMaterial({ color: 0x4a7a4e, roughness: 0.9, flatShading: true }));
    shrub.scale.set(1.1, 0.85, 1.0);
    shrub.position.y = 0.23;
    g.add(pot, rim, shrub);
    setShadow(g);
    group.add(g);
  }
  [[-4.2, -3.0, 1], [-4.6, -2.7, 0.8], [5.6, 3.8, 0.9], [-7.6, 4.5, 1], [-7.2, 4.4, 0.85]].forEach(p => makePottedPlant(...p));

  // ---- Update -----------------------------------------------------------
  function update(t, dt, nightFactor = 0) {
    for (const a of animated) {
      if (a.type === 'wheel') a.obj.rotation.x -= dt * 0.55;
      else if (a.type === 'crane') a.obj.rotation.x = a.base + Math.sin(t * 0.7 + a.phase) * 0.08;
    }
    for (const f of floaters) {
      f.u = (f.u + f.speed * dt) % 1;
      const p = riverCurve.getPointAt(f.u);
      f.obj.position.x = p.x + f.offsetX;
      f.obj.position.z = p.z + f.offsetZ;
      f.obj.position.y = WATER_Y + 0.015 + Math.sin(t * 1.6 + f.phase) * 0.008;
      f.obj.rotation.y = Math.sin(t * 0.4 + f.phase) * 0.3;
    }
    for (const m of lanternMaterials) m.emissiveIntensity = 0.45 + nightFactor * 1.7;
    for (const g of glowSprites) g.material.opacity = g.userData.baseOpacity * (0.25 + nightFactor * 1.1);
  }

  return { group, update };
}
