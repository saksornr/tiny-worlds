import * as THREE from 'three';
import { box, cyl, sph, mesh, add } from './geo.js';

function lancet(mats, x, y, z, rotY = 0) {
  const g = new THREE.Group();
  add(g, box(0.28, 0.7, 0.05, mats.windowDark, 0, 0, 0));
  const arch = mesh(new THREE.CircleGeometry(0.14, 10, 0, Math.PI), mats.windowDark, 0, 0.35, 0.01, false);
  add(g, arch);
  g.position.set(x, y, z);
  g.rotation.y = rotY;
  return g;
}

export function createCathedral(mats) {
  const g = new THREE.Group();
  g.name = 'Cathedral of St. John the Baptist';

  add(g, box(5.4, 3.6, 3.6, mats.cream, 0, 1.8, 0));
  add(g, box(3.2, 2.8, 4.4, mats.cream, 0, 1.4, 0.2));
  add(g, box(5.6, 0.18, 3.8, mats.trim, 0, 3.65, 0));

  const roofShape = new THREE.Shape();
  roofShape.moveTo(-1.9, 0);
  roofShape.lineTo(0, 1.15);
  roofShape.lineTo(1.9, 0);
  roofShape.closePath();
  const naveRoof = mesh(new THREE.ExtrudeGeometry(roofShape, { depth: 4.6, bevelEnabled: false }), mats.slate, 0, 3.55, -2.3);
  add(g, naveRoof);

  for (const x of [-2.15, 2.15]) {
    add(g, box(1.2, 6.4, 1.2, mats.cream, x, 3.2, 1.55));
    add(g, box(1.36, 0.18, 1.36, mats.trim, x, 6.45, 1.55));
    add(g, box(1.05, 0.7, 1.05, mats.cream, x, 6.85, 1.55));
    const spire = mesh(new THREE.ConeGeometry(0.78, 3.1, 8), mats.whitePaint, x, 8.7, 1.55);
    add(g, spire);
    add(g, box(0.07, 0.7, 0.07, mats.gold, x, 10.45, 1.55));
    add(g, box(0.34, 0.07, 0.07, mats.gold, x, 10.55, 1.55));
    add(g, lancet(mats, x, 3.6, 2.16));
    add(g, lancet(mats, x, 5.1, 2.16));
  }

  const rose = mesh(new THREE.CircleGeometry(0.55, 20), mats.window, 0, 2.7, 1.82, false);
  add(g, rose);
  add(g, mesh(new THREE.RingGeometry(0.55, 0.66, 20), mats.trim, 0, 2.7, 1.83, false));
  add(g, box(0.7, 1.3, 0.08, mats.door, 0, 0.7, 1.82));
  add(g, box(2.4, 0.12, 0.7, mats.stone, 0, 0.06, 2.15));
  add(g, box(2.0, 0.12, 0.5, mats.stone, 0, 0.18, 2.0));

  for (let i = -2; i <= 2; i++) {
    if (i === 0) continue;
    add(g, lancet(mats, i * 0.85, 1.7, 1.82));
  }

  g.userData.label = 'Cathedral of St. John the Baptist';
  return g;
}

export function createCityHall(mats) {
  const g = new THREE.Group();
  g.name = 'City Hall';
  add(g, box(6.4, 2.6, 3.4, mats.cream, 0, 1.3, 0));
  add(g, box(6.6, 0.16, 3.6, mats.trim, 0, 2.68, 0));
  add(g, box(2.6, 1.5, 2.6, mats.cream, 0, 3.4, 0));

  const dome = mesh(new THREE.SphereGeometry(1.45, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2), mats.gold, 0, 4.15, 0);
  add(g, dome);
  add(g, cyl(0.22, 0.28, 0.55, mats.gold, 0, 5.7, 0, 10));
  add(g, sph(0.16, mats.gold, 0, 6.05, 0, 8));

  for (let i = -2; i <= 2; i++) {
    add(g, cyl(0.1, 0.12, 1.7, mats.trim, i * 0.7, 0.9, 1.9, 8));
  }
  add(g, box(3.6, 0.12, 0.9, mats.trim, 0, 1.8, 1.85));
  add(g, box(3.8, 0.1, 1.1, mats.stone, 0, 0.06, 1.95));

  for (let f = 0; f < 2; f++) {
    for (let i = -3; i <= 3; i++) {
      if (Math.abs(i) < 2 && f === 0) continue;
      add(g, box(0.32, 0.5, 0.05, mats.window, i * 0.85, 0.85 + f * 1.05, 1.72));
    }
  }
  add(g, box(0.5, 0.95, 0.08, mats.door, 0, 0.52, 1.72));
  g.userData.label = 'Savannah City Hall';
  return g;
}

export function createIndependentPresbyterian(mats) {
  const g = new THREE.Group();
  g.name = 'Independent Presbyterian Church';
  add(g, box(3.4, 2.5, 4.6, mats.whitePaint, 0, 1.25, 0));
  add(g, box(2.2, 3.6, 2.2, mats.whitePaint, 0, 1.8, 2.3));
  const steeple = mesh(new THREE.ConeGeometry(0.85, 2.4, 8), mats.whitePaint, 0, 4.8, 2.3);
  add(g, steeple);
  add(g, box(0.05, 0.5, 0.05, mats.gold, 0, 6.15, 2.3));
  add(g, box(0.26, 0.05, 0.05, mats.gold, 0, 6.22, 2.3));

  for (let i = -2; i <= 2; i++) {
    add(g, cyl(0.09, 0.1, 1.8, mats.trim, i * 0.42, 0.95, 3.45, 8));
  }
  const pediment = mesh(new THREE.ConeGeometry(1.5, 0.55, 3), mats.trim, 0, 2.15, 3.4);
  pediment.rotation.x = Math.PI / 2;
  pediment.rotation.z = Math.PI;
  add(g, pediment);
  add(g, box(0.42, 0.9, 0.07, mats.door, 0, 0.5, 3.42));
  for (let i = -1; i <= 1; i += 2) {
    add(g, box(0.28, 0.7, 0.05, mats.windowDark, i * 0.9, 1.5, 2.32));
  }
  g.userData.label = 'Independent Presbyterian Church';
  return g;
}

export function createForsythFountain(mats) {
  const g = new THREE.Group();
  g.name = 'Forsyth Fountain';
  add(g, cyl(2.3, 2.45, 0.28, mats.fountain, 0, 0.14, 0, 24));
  add(g, cyl(2.05, 2.05, 0.08, mats.fountainWater, 0, 0.28, 0, 24));
  add(g, cyl(0.55, 0.7, 0.7, mats.fountain, 0, 0.55, 0, 16));
  add(g, cyl(1.15, 1.2, 0.12, mats.fountain, 0, 0.95, 0, 20));
  add(g, cyl(0.95, 0.95, 0.06, mats.fountainWater, 0, 1.02, 0, 20));
  add(g, cyl(0.22, 0.28, 0.9, mats.fountain, 0, 1.5, 0, 12));
  add(g, cyl(0.55, 0.58, 0.1, mats.fountain, 0, 1.95, 0, 16));
  add(g, sph(0.16, mats.fountain, 0, 2.15, 0, 10));

  const spray = new THREE.Group();
  spray.name = 'fountainSpray';
  const dropMat = new THREE.MeshStandardMaterial({
    color: 0xcfe4e8,
    transparent: true,
    opacity: 0.55,
    roughness: 0.2,
  });
  for (let i = 0; i < 28; i++) {
    const drop = sph(0.035 + Math.random() * 0.03, dropMat, 0, 2.1, 0, 6);
    drop.castShadow = false;
    drop.userData.angle = (i / 28) * Math.PI * 2;
    drop.userData.speed = 0.7 + Math.random() * 0.6;
    drop.userData.radius = 0.15 + Math.random() * 0.55;
    add(spray, drop);
  }
  add(g, spray);
  g.userData.spray = spray;
  g.userData.label = 'Forsyth Park Fountain';
  return g;
}

export function createTalmadgeBridge(mats) {
  const g = new THREE.Group();
  g.name = 'Talmadge Bridge';
  add(g, box(2.4, 0.22, 18, mats.asphalt, 0, 2.6, 0));
  for (const z of [-3.4, 3.4]) {
    add(g, box(0.42, 7.2, 0.42, mats.cream, -0.8, 4.2, z));
    add(g, box(0.42, 7.2, 0.42, mats.cream, 0.8, 4.2, z));
    add(g, box(2.1, 0.28, 0.5, mats.cream, 0, 7.7, z));
  }
  const cableMat = mats.iron;
  for (let i = 0; i < 8; i++) {
    const t = i / 7;
    const z = -7 + t * 14;
    const h = 2.5 + Math.sin(t * Math.PI) * 3.1;
    add(g, box(0.03, h, 0.03, cableMat, -0.85, 2.4 + h / 2, z));
    add(g, box(0.03, h, 0.03, cableMat, 0.85, 2.4 + h / 2, z));
  }
  g.rotation.y = Math.PI / 2;
  g.userData.label = 'Talmadge Memorial Bridge';
  return g;
}

export function createWavingGirl(mats) {
  const g = new THREE.Group();
  add(g, cyl(0.28, 0.34, 0.35, mats.stone, 0, 0.18, 0, 10));
  add(g, cyl(0.08, 0.1, 0.55, mats.iron, 0, 0.62, 0, 8));
  add(g, sph(0.09, mats.iron, 0, 0.96, 0, 8));
  const arm = box(0.22, 0.04, 0.04, mats.iron, 0.12, 0.78, 0);
  arm.rotation.z = 0.7;
  add(g, arm);
  add(g, box(0.16, 0.02, 0.1, mats.whitePaint, 0.24, 0.9, 0));
  g.userData.label = 'The Waving Girl';
  return g;
}

export function createFactorsWalk(mats) {
  const g = new THREE.Group();
  add(g, box(1.8, 0.08, 0.85, mats.wood, 0, 1.55, 0));
  add(g, box(0.07, 1.5, 0.07, mats.iron, -0.8, 0.8, 0.3));
  add(g, box(0.07, 1.5, 0.07, mats.iron, 0.8, 0.8, 0.3));
  add(g, box(1.8, 0.04, 0.04, mats.iron, 0, 1.15, 0.38));
  return g;
}

export function createStreetSign(label) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#f4efe4';
  ctx.fillRect(0, 0, 256, 96);
  ctx.strokeStyle = '#1c1c1e';
  ctx.lineWidth = 8;
  ctx.strokeRect(6, 6, 244, 84);
  ctx.fillStyle = '#1c1c1e';
  ctx.font = 'bold 36px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 128, 50);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55 });
  const g = new THREE.Group();
  add(g, cyl(0.035, 0.035, 1.15, new THREE.MeshStandardMaterial({ color: 0x1c1c1e, metalness: 0.6, roughness: 0.4 }), 0, 0.58, 0, 6));
  const plate = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.32, 0.04), mat);
  plate.position.set(0, 1.2, 0);
  plate.castShadow = true;
  g.add(plate);
  return g;
}
