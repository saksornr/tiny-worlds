import * as THREE from 'three';

export function mesh(geo, mat, x = 0, y = 0, z = 0, cast = true) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = cast;
  m.receiveShadow = true;
  return m;
}

export function box(w, h, d, mat, x = 0, y = 0, z = 0) {
  return mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z);
}

export function cyl(rt, rb, h, mat, x = 0, y = 0, z = 0, seg = 10) {
  return mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat, x, y, z);
}

export function sph(r, mat, x = 0, y = 0, z = 0, seg = 10) {
  return mesh(new THREE.SphereGeometry(r, seg, seg), mat, x, y, z);
}

export function add(parent, child) {
  parent.add(child);
  return child;
}

export function shadowAll(root) {
  root.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = o.castShadow !== false;
      o.receiveShadow = true;
    }
  });
}
