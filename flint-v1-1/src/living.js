import * as THREE from 'three';
import { rand, clamp, hash2 } from './util.js';
import { sailTexture } from './textures.js';

export function group() { return new THREE.Group(); }

const skinMat = new THREE.MeshStandardMaterial({ color: 0xe0a868, roughness: 0.7 });
const clothMat = new THREE.MeshStandardMaterial({ color: 0xc0392b, roughness: 0.8 });
const clothAltMat = new THREE.MeshStandardMaterial({ color: 0x2c4f7c, roughness: 0.8 });
const hairMat = new THREE.MeshStandardMaterial({ color: 0x4a2f18, roughness: 0.9 });
const woodDark = new THREE.MeshStandardMaterial({ color: 0x6b4a2a, roughness: 0.9 });
const leafMat = new THREE.MeshStandardMaterial({ color: 0x3e7d3e, roughness: 0.9 });
const leafAltMat = new THREE.MeshStandardMaterial({ color: 0x558b2f, roughness: 0.9 });

// ---------------------------------------------------------------- tiny people
export function buildFigure(cfg) {
  const g = group();
  g.position.set(cfg.x, 0, cfg.z);
  g.rotation.y = cfg.yaw || 0;
  const phase = rand(0, 6.28);
  // leg pivots
  const hipL = new THREE.Group(); hipL.position.set(-0.18, 0.55, 0);
  const hipR = new THREE.Group(); hipR.position.set(0.18, 0.55, 0);
  const legL = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.5, 6), skinMat);
  legL.position.set(0, 0.25, 0);
  const legR = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.5, 6), skinMat);
  legR.position.set(0, 0.25, 0);
  hipL.add(legL); hipR.add(legR);
  // torso
  const torso = new THREE.Group(); torso.position.set(0, 1.0, 0);
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.5, 8), cfg.behavior === 'sit' ? clothMat : clothAltMat);
  body.position.set(0, 0.25, 0);
  torso.add(body);
  // head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 12), skinMat);
  head.position.set(0, 0.67, 0);
  head.castShadow = true;
  torso.add(head);
  // arm pivots
  const shL = new THREE.Group(); shL.position.set(-0.17, 1.0, 0);
  const shR = new THREE.Group(); shR.position.set(0.17, 1.0, 0);
  const armL = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.45, 6), skinMat);
  armL.position.set(0, 0.22, 0);
  const armR = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.45, 6), skinMat);
  armR.position.set(0, 0.22, 0);
  shL.add(armL); shR.add(armR);
  g.add(hipL, hipR, torso, shL, shR);
  // accessories per behavior
  if (cfg.behavior === 'gather') {
    const basket = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.22, 0.3), new THREE.MeshStandardMaterial({ color: 0xb08968, roughness: 0.9 }));
    basket.position.set(0.1, 1.35, -0.1);
    g.add(basket);
  }
  if (cfg.behavior === 'lantern') {
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.22), new THREE.MeshStandardMaterial({ color: 0xc0392b, emissive: 0xff5500, emissiveIntensity: 1.5 }));
    lamp.position.set(0.05, 1.6, -0.05);
    g.add(lamp);
  }
  g.userData = { hipL, hipR, torso, shL, shR, phase, cfg };
  return g;
}

export function figureUpdate(f, t) {
  const u = f.userData;
  const b = u.cfg.behavior;
  const ph = u.phase;
  if (b === 'walk') {
    const s = Math.sin(t * 2.0 + ph);
    u.hipL.rotation.x = s * 0.55;
    u.hipR.rotation.x = -s * 0.55;
    u.shL.rotation.x = s * 0.35;
    u.shR.rotation.x = -s * 0.35;
    u.torso.rotation.z = Math.sin(t * 2.0 + ph) * 0.06;
  } else if (b === 'sit') {
    u.hipL.rotation.x = 0; u.hipR.rotation.x = 0;
    u.torso.rotation.x = 0.5;
    u.shL.rotation.x = 1.1; u.shR.rotation.x = 1.1;
  } else if (b === 'gather') {
    u.hipL.rotation.x = 0; u.hipR.rotation.x = 0;
    u.torso.rotation.z = Math.sin(t * 1.4 + ph) * 0.08;
    u.shL.rotation.x = -1.3; u.shR.rotation.x = -1.3;
  } else if (b === 'taichi') {
    u.torso.rotation.z = Math.sin(t * 0.7 + ph) * 0.14;
  } else if (b === 'lantern') {
    u.hipL.rotation.x = Math.sin(t * 1.2 + ph) * 0.2;
    u.hipR.rotation.x = -Math.sin(t * 1.2 + ph) * 0.2;
    u.shL.rotation.x = -1.2; u.shR.rotation.x = -1.2;
  }
}

// ---------------------------------------------------------------- boats
export function buildBoat() {
  const g = group();
  // hull via extruded shape
  const s = new THREE.Shape();
  s.moveTo(-1.15, -0.3); s.lineTo(1.15, -0.3); s.lineTo(0.95, 0.5); s.lineTo(-0.95, 0.5);
  s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.03, bevelSegments: 2 });
  const hull = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x8a5a2b, roughness: 0.8 }));
  g.add(hull);
  // deck
  g.add(new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.12, 0.7), new THREE.MeshStandardMaterial({ color: 0x6b4a2a, roughness: 0.85 })));
  // mast
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.5, 6), woodDark);
  mast.position.set(0, 0.62 + 0.75, 0);
  g.add(mast);
  // sails
  for (const z of [-0.12, 0.12]) {
    const sail = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.7), new THREE.MeshBasicMaterial({ map: sailTexture }));
    sail.position.set(0, 0.62 + 1.15, z);
    sail.rotation.z = z > 0 ? -0.55 : 0.55;
    g.add(sail);
  }
  g.userData = { bobPhase: rand(0, 6) };
  return g;
}

// ---------------------------------------------------------------- koi
export function buildKoi(x, z, color) {
  const g = group();
  g.position.set(x, 0.12, z);
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 10), new THREE.MeshStandardMaterial({ color, roughness: 0.3, metalness: 0.2 }));
  body.scale.set(1.5, 0.55, 1.0);
  body.position.y = 0.05;
  g.add(body);
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.4, 4), new THREE.MeshStandardMaterial({ color, roughness: 0.3 }));
  tail.rotation.z = Math.PI / 2;
  tail.position.set(-0.28, 0.05, 0);
  g.add(tail);
  for (const sx of [-1, 1]) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.04, 0.1), new THREE.MeshStandardMaterial({ color, roughness: 0.3 }));
    fin.position.set(sx * 0.2, 0.08, 0);
    fin.rotation.y = sx * 0.5;
    g.add(fin);
  }
  g.userData = { phase: rand(0, 6.28), speed: rand(0.6, 1.4), baseX: x, baseZ: z, amp: rand(0.8, 1.6) };
  return g;
}
export function koiUpdate(k, t) {
  const u = k.userData;
  const a = Math.sin(t * u.speed + u.phase);
  k.position.set(u.baseX + a * u.amp, 0.12, u.baseZ + Math.cos(t * u.speed * 0.9 + u.phase) * u.amp * 0.6);
  k.rotation.y = Math.atan2(Math.cos(t * u.speed + u.phase), Math.sin(t * u.speed + u.phase));
}

// ---------------------------------------------------------------- trees & bamboo
export function buildTree(x, z, h, scale, kind = 'pine') {
  const g = group();
  g.position.set(x, 0, z);
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16 * scale, 0.12 * scale, h, 5), woodDark);
  trunk.position.y = h / 2;
  g.add(trunk);
  const sway = new THREE.Group(); sway.position.y = h;
  g.add(sway);
  const blobs = [];
  if (kind === 'pine') {
    const sizes = [1, 0.72, 0.5, 0.34];
    for (let i = 0; i < sizes.length; i++) {
      const b = new THREE.Mesh(new THREE.IcosahedronGeometry(sizes[i], 0), i % 2 ? leafAltMat : leafMat);
      b.position.y = h * (0.45 + 0.22 * i) + 0.1;
      b.scale.setScalar(scale);
      sway.add(b);
      blobs.push(b);
    }
  } else {
    for (let i = 0; i < 3; i++) {
      const b = new THREE.Mesh(new THREE.IcosahedronGeometry(0.6 + i * 0.2, 0), leafMat);
      b.position.set((i - 1) * 0.25, h * 0.7, 0);
      b.scale.setScalar(scale * (1 - i * 0.15));
      sway.add(b);
      blobs.push(b);
    }
  }
  g.userData = { sway, phase: rand(0, 6) };
  return g;
}
export function treeUpdate(g, t) {
  const u = g.userData;
  u.sway.rotation.z = Math.sin(t * 0.6 + u.phase) * 0.05;
  u.sway.rotation.y = Math.cos(t * 0.5 + u.phase) * 0.04;
}

export function buildBamboo(x, z, h) {
  const g = group();
  g.position.set(x, 0, z);
  const culms = [];
  for (let i = 0; i < 6; i++) {
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, h * rand(0.5, 0.9), 4), new THREE.MeshStandardMaterial({ color: 0x9c7a4a, roughness: 0.8 }));
    c.position.set(rand(-0.25, 0.25), h * 0.45, rand(-0.25, 0.25));
    c.rotation.z = rand(-0.12, 0.12);
    c.rotation.x = rand(-0.12, 0.12);
    g.add(c); culms.push(c);
    for (let j = 0; j < 3; j++) {
      const l = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.05, 0.1), leafMat);
      l.position.set(rand(-0.3, 0.3), h * rand(0.6, 0.95), rand(-0.3, 0.3));
      l.rotation.z = rand(0, 6.28); l.rotation.y = rand(0, 6.28);
      g.add(l);
    }
  }
  g.userData = { culms, phase: rand(0, 6) };
  return g;
}
export function bambooUpdate(g, t) {
  const u = g.userData;
  for (const c of u.culms) { c.rotation.z = Math.sin(t * 0.4 + u.phase) * 0.04; c.rotation.x = Math.cos(t * 0.5 + u.phase) * 0.03; }
}
