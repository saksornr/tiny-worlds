import * as THREE from 'three';

export const GEO = {
  box: new THREE.BoxGeometry(1, 1, 1),
  sphere: new THREE.SphereGeometry(1, 14, 10),
  sphereLo: new THREE.SphereGeometry(1, 8, 6),
  cyl: new THREE.CylinderGeometry(1, 1, 1, 12),
  cylLo: new THREE.CylinderGeometry(1, 1, 1, 8),
  cone: new THREE.ConeGeometry(1, 1, 10),
  coneLo: new THREE.ConeGeometry(1, 1, 7),
  plane: new THREE.PlaneGeometry(1, 1),
  disc: new THREE.CircleGeometry(1, 16),
  torus: new THREE.TorusGeometry(1, 0.18, 8, 16)
};

export function hash(i, j = 0) {
  const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function clamp(v, a, b) {
  return Math.max(a, Math.min(b, v));
}

export function smoothstep(e0, e1, x) {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
}

export function color(hex) {
  return new THREE.Color(hex);
}

export function mesh(geo, mat, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.scale.set(sx, sy, sz);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

export function box(mat, w, h, d, x, y, z) {
  return mesh(GEO.box, mat, x, y, z, w, h, d);
}

export function sphere(mat, r, x, y, z, sx = 1, sy = 1, sz = 1) {
  return mesh(GEO.sphere, mat, x, y, z, r * sx, r * sy, r * sz);
}

export function cyl(mat, rTop, rBot, h, x, y, z, rx = 0, rz = 0) {
  const bot = rBot || rTop;
  const geo =
    Math.abs(rTop - bot) < 1e-6 ? GEO.cyl : new THREE.CylinderGeometry(1, bot / Math.max(rTop, 0.001), 1, 10);
  const m = mesh(geo, mat, x, y, z, rTop, h, rTop);
  m.rotation.x = rx;
  m.rotation.z = rz;
  return m;
}

export function cone(mat, r, h, x, y, z) {
  return mesh(GEO.cone, mat, x, y, z, r, h, r);
}

export function group(x = 0, y = 0, z = 0) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  return g;
}

export function shareMat(colorHex, opts = {}) {
  const params = {
    color: colorHex,
    roughness: opts.roughness ?? 0.72,
    metalness: opts.metalness ?? 0.05,
    emissive: opts.emissive ?? 0x000000,
    emissiveIntensity: opts.emissiveIntensity ?? 0,
    transparent: opts.transparent ?? false,
    opacity: opts.opacity ?? 1,
    side: opts.side ?? THREE.FrontSide,
    flatShading: opts.flatShading ?? false,
    envMapIntensity: opts.envMapIntensity ?? 0.6
  };
  if (opts.map) params.map = opts.map;
  if (opts.alphaMap) params.alphaMap = opts.alphaMap;
  return new THREE.MeshStandardMaterial(params);
}

export function disposeLater() {}

export class PathWalker {
  constructor(points, speed = 1, loop = true) {
    this.curve = new THREE.CatmullRomCurve3(points, loop, 'catmullrom', 0.15);
    this.speed = speed;
    this.u = hash(points[0].x, points[0].z);
    this.loop = loop;
  }

  sample(dt) {
    this.u = ((this.u + dt * this.speed * 0.1) % 1 + 1) % 1;
    const p = this.curve.getPointAt(this.u);
    const t = this.curve.getTangentAt(this.u);
    return { p, t, yaw: Math.atan2(t.x, t.z) };
  }
}
