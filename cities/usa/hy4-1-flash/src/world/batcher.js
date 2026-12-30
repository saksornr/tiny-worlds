import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const BOX = new THREE.BoxGeometry(1, 1, 1);
const CYL = new THREE.CylinderGeometry(0.5, 0.5, 1, 10);
const CONE = new THREE.ConeGeometry(0.5, 1, 10);
const SPHERE = new THREE.SphereGeometry(0.5, 10, 8);

/** Merges static geometry by material to keep draw calls low. */
export class StaticBatcher {
  constructor() {
    this.groups = new Map();
    this._m = new THREE.Matrix4();
    this._q = new THREE.Quaternion();
    this._e = new THREE.Euler();
    this._v = new THREE.Vector3();
    this._s = new THREE.Vector3();
  }

  add(geo, material, x, y, z, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) {
    let g = geo.clone();
    this._e.set(rx, ry, rz);
    this._q.setFromEuler(this._e);
    this._m.compose(this._v.set(x, y, z), this._q, this._s.set(sx, sy, sz));
    g.applyMatrix4(this._m);
    if (g.index) g = g.toNonIndexed();
    for (const key of Object.keys(g.attributes)) {
      if (!['position', 'normal', 'uv'].includes(key)) g.deleteAttribute(key);
    }
    if (!g.attributes.uv) {
      g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    }
    let list = this.groups.get(material);
    if (!list) {
      list = [];
      this.groups.set(material, list);
    }
    list.push(g);
  }

  box(mat, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0) {
    this.add(BOX, mat, x, y, z, w, h, d, rx, ry, rz);
  }

  cyl(mat, x, y, z, rTop, rBot, h, rx = 0, ry = 0, rz = 0, seg = 10) {
    const geo = seg === 10 ? CYL : new THREE.CylinderGeometry(0.5, 0.5, 1, seg);
    if (rTop !== rBot) {
      const g = new THREE.CylinderGeometry(rTop, rBot, h, seg);
      this.add(g, mat, x, y, z, 1, 1, 1, rx, ry, rz);
    } else {
      this.add(geo, mat, x, y, z, rTop * 2, h, rBot * 2, rx, ry, rz);
    }
  }

  cone(mat, x, y, z, r, h, rx = 0, ry = 0, rz = 0) {
    this.add(CONE, mat, x, y, z, r * 2, h, r * 2, rx, ry, rz);
  }

  sphere(mat, x, y, z, rx, ry = rx, rz = rx) {
    this.add(SPHERE, mat, x, y, z, rx * 2, ry * 2, rz * 2);
  }

  flush(parent, { cast = true, receive = true } = {}) {
    for (const [material, list] of this.groups) {
      const merged = mergeGeometries(list, false);
      for (const g of list) g.dispose();
      if (!merged) continue;
      const mesh = new THREE.Mesh(merged, material);
      mesh.castShadow = cast;
      mesh.receiveShadow = receive;
      parent.add(mesh);
    }
    this.groups.clear();
  }
}
