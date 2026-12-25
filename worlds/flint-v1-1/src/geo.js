import * as THREE from 'three';
import { hash2, rand } from './util.js';
import { tableTexture, stoneTexture, roofTexture, floorTexture } from './textures.js';

export function box(w, h, d, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  return m;
}
export function cyl(r, h, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, seg = 10) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  return m;
}
export function sph(r, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 14), mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  return m;
}
export function beamBetween(a, b, width, thickness, mat) {
  const va = new THREE.Vector3().fromArray(a);
  const vb = new THREE.Vector3().fromArray(b);
  const dir = new THREE.Vector3().subVectors(vb, va);
  const len = dir.length();
  if (len < 1e-6) return null;
  const mid = new THREE.Vector3().addVectors(va, vb).multiplyScalar(0.5);
  const m = new THREE.Mesh(new THREE.BoxGeometry(width, thickness, len), mat);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir.normalize());
  m.quaternion.copy(q);
  m.position.copy(mid);
  return m;
}
export function group() { return new THREE.Group(); }
export function addTo(g, ...objs) { for (const o of objs) g.add(o); return g; }

export const woodDark = new THREE.MeshStandardMaterial({ color: 0x6b4a2a, roughness: 0.9 });
export const woodMid = new THREE.MeshStandardMaterial({ map: floorTexture, roughness: 0.85 });
export const stoneMat = new THREE.MeshStandardMaterial({ map: stoneTexture, roughness: 0.95 });
export const roofMat = new THREE.MeshStandardMaterial({ map: roofTexture, roughness: 0.8 });
export const goldMat = new THREE.MeshStandardMaterial({ color: 0xe8c468, roughness: 0.35, metalness: 0.6 });

// ---------------------------------------------------------------- pavilions
export function buildPavilion(x, z, w, d) {
  const g = group();
  g.add(box(w, 0.5, d, stoneMat, 0, 0.25, 0));
  g.add(box(w - 2, 0.12, d - 2, woodMid, 0, 0.56, 0));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    g.add(box(0.55, 1.7, 0.55, woodDark, sx * (w / 2 - 0.7), 0.6 + 0.85, sz * (d / 2 - 0.7)));
  }
  for (const sz of [-1, 1]) {
    g.add(beamBetween([-w / 2 + 0.6, 0, sz * (d / 2 - 0.5)], [w / 2 - 0.6, 0, sz * (d / 2 - 0.5)], w - 1.2, 0.4, woodDark));
  }
  const h = 2.4;
  g.add(beamBetween([-w / 2, 0.6, -d / 2], [0, 0.6 + h, 0], w, 0.18, roofMat));
  g.add(beamBetween([-w / 2, 0.6, d / 2], [0, 0.6 + h, 0], w, 0.18, roofMat));
  g.add(beamBetween([-w / 2, 0.6 + h, 0], [w / 2, 0.6 + h, 0], 0.5, 0.18, roofMat));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    g.add(box(0.55, 0.5, 0.55, roofMat, sx * (w / 2), 0.9, sz * (d / 2)));
  }
  g.add(sph(0.2, goldMat, -w / 2, 0.6 + h, 0));
  g.add(sph(0.2, goldMat, w / 2, 0.6 + h, 0));
  g.add(box(1.4, 1.6, 0.1, new THREE.MeshStandardMaterial({ color: 0x8e2f2b }), -w / 2 + 1.5, 0.9, -d / 2));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    g.add(box(0.5, 0.6, 0.1, new THREE.MeshStandardMaterial({ color: 0x2c4f7c, emissive: 0x2c4f7c, emissiveIntensity: 0.6 }), sx * (w / 2 - 1.2), 1.1, sz * (d / 2)));
  }
  g.position.set(x, 0, z);
  return g;
}

// ---------------------------------------------------------------- paths (rectangular ribbons on the ground)
export function buildPathRect(a, b, width) {
  const va = new THREE.Vector2(a[0], a[1]);
  const vb = new THREE.Vector2(b[0], b[1]);
  const dx = vb.x - va.x, dz = vb.y - va.y;
  const len = Math.hypot(dx, dz) || 1;
  const nx = -dz / len, nz = dx / len;
  const pts = [
    [va.x + nx * width / 2, va.y + nz * width / 2],
    [vb.x + nx * width / 2, vb.y + nz * width / 2],
    [vb.x - nx * width / 2, vb.y - nz * width / 2],
    [va.x - nx * width / 2, va.y - nz * width / 2],
  ];
  const s = new THREE.Shape();
  s.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < 4; i++) s.lineTo(pts[i][0], pts[i][1]);
  s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.25, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.02, bevelSegments: 2 });
  geo.rotateX(-Math.PI / 2);
  return new THREE.Mesh(geo, stoneMat);
}

// ---------------------------------------------------------------- arch bridge (beam segments over a canal)
export function buildArchBridge(x0, x1, z, peakY) {
  const pts = [
    [x0, 0.4, z],
    [x0 + (x1 - x0) * 0.25, peakY * 0.8, z],
    [x0 + (x1 - x0) * 0.5, peakY, z],
    [x0 + (x1 - x0) * 0.75, peakY * 0.8, z],
    [x1, 0.4, z],
  ];
  const g = group();
  for (let i = 0; i < pts.length - 1; i++) {
    g.add(beamBetween(pts[i], pts[i + 1], 0.55, 0.16, stoneMat));
  }
  // vertical posts at the ends
  for (const sx of [-1, 1]) {
    const x = x0 + (x1 - x0) * (sx > 0 ? 0.72 : 0.28);
    g.add(cyl(0.2, peakY * 0.7, stoneMat, x, peakY * 0.35, z));
  }
  return g;
}

// ---------------------------------------------------------------- rocks (displaced icosahedra)
export function buildRock(x, z, scale = 1, seed = 1) {
  const g = group();
  const ico = new THREE.IcosahedronGeometry(1, 0);
  ico.computeVertexNormals();
  const pos = ico.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x0 = pos.getX(i), y0 = pos.getY(i), z0 = pos.getZ(i);
    const n = hash2(x0 * 3.1 + seed, y0 * 2.7 + seed * 1.3 + z0);
    const d = (n - 0.5) * 0.4 * scale;
    const nrm = ico.attributes.normal;
    const nx = nrm.getX(i), ny = nrm.getY(i), nz = nrm.getZ(i);
    pos.setXYZ(i, x0 + d * nx, y0 + d * ny, z0 + d * nz);
  }
  const mat = new THREE.MeshStandardMaterial({ color: 0x7d7d7d, roughness: 0.95, flatShading: true });
  g.add(new THREE.Mesh(ico, mat));
  for (let i = 0; i < 5; i++) {
    const r = rand(0.08, 0.22) * scale;
    const p = new THREE.Mesh(new THREE.SphereGeometry(r, 8, 8), new THREE.MeshStandardMaterial({ color: 0x6e6e6e, roughness: 1 }));
    p.position.set(rand(-1.5, 1.5) * scale, r * 0.5, rand(-1.5, 1.5) * scale);
    g.add(p);
  }
  g.position.set(x, 0, z);
  return g;
}
