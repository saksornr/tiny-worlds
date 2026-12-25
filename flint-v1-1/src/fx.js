import * as THREE from 'three';
import { rand } from './util.js';
import { lanternPaperTexture } from './textures.js';

export function group() { return new THREE.Group(); }

// ---------------------------------------------------------------- lanterns
export function buildLantern(x, z, yBase, flip = false) {
  const g = group();
  g.position.set(x, yBase, z);
  const h = 1.15;
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, h, 6), new THREE.MeshStandardMaterial({ color: 0x4a4a4a, roughness: 0.6 }));
  pole.position.y = h / 2;
  g.add(pole);
  // lantern body
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.5), new THREE.MeshStandardMaterial({ map: lanternPaperTexture, roughness: 0.4 }));
  body.position.y = h + 0.25;
  g.add(body);
  // light inside
  const light = new THREE.PointLight(0xffaa55, 0, 6, 2);
  light.position.set(0, h + 0.25, 0);
  const glow = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), new THREE.MeshBasicMaterial({ color: 0xffcc66 }));
  glow.position.y = h + 0.25;
  g.add(light, glow);
  g.userData = { light };
  return g;
}

// ---------------------------------------------------------------- birds
export function buildBird(x, z, y, phase) {
  const g = group();
  g.position.set(x, y, z);
  const wingGeo = new THREE.BoxGeometry(0.55, 0.1, 0.06);
  const wingMat = new THREE.MeshBasicMaterial({ color: 0x222222 });
  const w1 = new THREE.Mesh(wingGeo, wingMat); w1.position.set(-0.28, 0, -0.05); w1.rotation.z = 0.9;
  const w2 = new THREE.Mesh(wingGeo, wingMat); w2.position.set(0.28, 0, -0.05); w2.rotation.z = -0.9;
  g.add(w1, w2);
  g.userData = { phase, speed: 0.5 + Math.random() * 0.4, yBase: y, zBase: z };
  return g;
}
export function birdUpdate(b, t) {
  const u = b.userData;
  const x = (t * u.speed) % 1;
  b.position.set(x * 60 - 30, u.yBase + Math.sin(t * 1.5 + u.phase) * 1.5, u.zBase + Math.sin(t * 1.1 + u.phase * 2) * 4);
  b.rotation.y = x * Math.PI * 2;
}

// ---------------------------------------------------------------- clouds
export function buildCloud(x, z, y, scale) {
  const g = group();
  g.position.set(x, y, z);
  for (let i = 0; i < 4; i++) {
    const s = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85, depthWrite: false }));
    s.scale.set(2.2 + i * 0.5, 0.9, 0.5);
    s.position.set((i - 1.5) * 1.6 * scale, 0, 0);
    g.add(s);
  }
  g.userData = { speed: rand(0.4, 0.9) };
  return g;
}
export function cloudUpdate(c, t) {
  c.position.x += t * 0.4 * c.userData.speed;
  if (c.position.x > 45) c.position.x = -45;
}

// ---------------------------------------------------------------- incense smoke
export function buildIncense(x, z, y) {
  const g = group();
  g.position.set(x, y, z);
  const tops = [];
  for (let i = 0; i < 3; i++) {
    const col = new THREE.Mesh(
      new THREE.ConeGeometry(0.12, 0.8, 6),
      new THREE.MeshBasicMaterial({ color: 0xcfd8dd, transparent: true, opacity: 0, depthWrite: false })
    );
    col.position.y = -0.1;
    g.add(col);
    tops.push(col);
  }
  g.userData = { phase: rand(0, 6) };
  return g;
}
export function incenseUpdate(g, t) {
  const u = g.userData;
  for (let i = 0; i < 3; i++) {
    const c = g.children[i];
    const ph = (t * 0.5 + u.phase + i * 1.7) % 1;
    c.position.y = -0.1 - ph * 1.2;
    c.scale.setScalar(0.6 + ph * 1.6);
    c.material.opacity = (1 - ph) * 0.5;
  }
}

// ---------------------------------------------------------------- fireflies / drifting particles
export function buildParticles(n = 140) {
  const g = group();
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n * 3; i++) pos[i] = (Math.random() - 0.5) * 70;
  for (let i = 0; i < n; i++) pos[i * 3 + 1] = 2 + Math.random() * 32;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const colors = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    colors[i * 3] = 0.6; colors[i * 3 + 1] = 0.9; colors[i * 3 + 2] = 1.0;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const mat = new THREE.PointsMaterial({ size: 0.35, vertexColors: true, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending });
  const points = new THREE.Points(geo, mat);
  g.add(points);
  g.userData = { n, phase: rand(0, 6) };
  return g;
}
export function particleUpdate(g, t) {
  const u = g.userData;
  const pos = g.children[0].geometry.attributes.position.array;
  for (let i = 0; i < u.n; i++) {
    pos[i * 3] += Math.sin(t * 0.5 + u.phase + i) * 0.02;
    pos[i * 3 + 1] += Math.cos(t * 0.4 + u.phase * 2 + i) * 0.02;
    pos[i * 3 + 2] += Math.sin(t * 0.3 + i) * 0.015;
    pos[i * 3] = Math.max(-38, Math.min(38, pos[i * 3]));
    pos[i * 3 + 1] = Math.max(0, Math.min(36, pos[i * 3 + 1]));
    pos[i * 3 + 2] = Math.max(-32, Math.min(32, pos[i * 3 + 2]));
  }
  g.children[0].geometry.attributes.position.needsUpdate = true;
}
