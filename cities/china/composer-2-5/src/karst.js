import * as THREE from 'three';
import { fbm } from './noise.js';

export function createKarstPeak(height, radius, seed, colorBase) {
  const segments = 32;
  const geo = new THREE.ConeGeometry(radius, height, segments, 8, false);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const t = v.y / height + 0.5;
    const n =
      fbm(v.x * 0.08 + seed, v.z * 0.08 + seed * 2, 5) * 0.35 +
      fbm(v.x * 0.15 + seed * 3, v.z * 0.12, 3) * 0.2;
    const squeeze = 1 + n * (1 - t * 0.7);
    v.x *= squeeze;
    v.z *= squeeze;
    if (v.y > -height * 0.35) {
      v.y += (n - 0.4) * height * 0.12 * t;
    }
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();

  const mat = new THREE.MeshStandardMaterial({
    color: colorBase,
    roughness: 0.92,
    metalness: 0.02,
    flatShading: false,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/** Elephant Trunk Hill–inspired arch rock */
export function createElephantRock() {
  const group = new THREE.Group();
  const bodyGeo = new THREE.CylinderGeometry(3.2, 4.5, 5, 16, 1, false);
  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0x6b7d6a,
    roughness: 0.95,
  });
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  body.position.y = 2.5;
  body.castShadow = true;
  group.add(body);

  const trunkGeo = new THREE.CylinderGeometry(1.1, 1.8, 4.5, 12);
  const trunk = new THREE.Mesh(trunkGeo, bodyMat);
  trunk.position.set(2.8, 1.2, 0);
  trunk.rotation.z = -Math.PI / 3.2;
  trunk.castShadow = true;
  group.add(trunk);

  const archGeo = new THREE.TorusGeometry(1.4, 0.55, 8, 16, Math.PI);
  const arch = new THREE.Mesh(archGeo, bodyMat);
  arch.position.set(3.6, 0.5, 0);
  arch.rotation.y = Math.PI / 2;
  arch.rotation.z = Math.PI / 2;
  group.add(arch);

  return group;
}