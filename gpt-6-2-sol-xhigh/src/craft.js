import * as T from 'three';

export { T };
export const TAU = Math.PI * 2;
export const vec = (x, y, z) => new T.Vector3(x, y, z);
export const mix = T.MathUtils.lerp;
export const clamp = T.MathUtils.clamp;

let seed = 84529;
export function rand(low = 0, high = 1) {
  seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
  return mix(low, high, seed / 4294967296);
}
export const pick = (items) => items[Math.floor(rand(0, items.length))];

export const geo = {
  box: new T.BoxGeometry(),
  round: new T.SphereGeometry(1, 10, 6),
  bead: new T.SphereGeometry(1, 6, 4),
  leaf: new T.IcosahedronGeometry(1, 1),
  rock: new T.DodecahedronGeometry(1, 0),
  pebble: new T.IcosahedronGeometry(1, 0),
  tube: new T.CylinderGeometry(0.5, 0.5, 1, 6, 1, true),
  branch: new T.CylinderGeometry(0.31, 0.5, 1, 6, 1, true),
  rod: new T.CylinderGeometry(0.5, 0.5, 1, 8),
  fineRod: new T.CylinderGeometry(0.5, 0.5, 1, 14),
  taper: new T.CylinderGeometry(0.31, 0.5, 1, 8),
  cone: new T.ConeGeometry(0.5, 1, 8),
  pad: new T.CylinderGeometry(0.5, 0.5, 1, 20, 1, false, 0.16, TAU - 0.36)
};

const transform = new T.Object3D();
const yAxis = vec(0, 1, 0);
const tint = new T.Color();
const bins = new Map();
export const glowMaterial = new T.MeshStandardMaterial({
  color: 0xffffff, roughness: 0.65, emissive: 0xf57527, emissiveIntensity: 0.25
});
const matte = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.89 });

export function batch(shape, shade, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0, style = 'matte') {
  const key = shape + style;
  if (!bins.has(key)) bins.set(key, { shape, style, matrices: [], colors: [] });
  const bin = bins.get(key);
  transform.position.set(x, y, z);
  transform.scale.set(sx, sy, sz);
  if (rx?.isQuaternion) transform.quaternion.copy(rx);
  else transform.rotation.set(rx, ry, rz);
  transform.updateMatrix();
  bin.matrices.push(transform.matrix.clone());
  bin.colors.push(tint.set(shade).clone());
}

export function beam(a, b, diameter, shade, shape = 'rod', width = diameter) {
  const direction = b.clone().sub(a);
  const middle = a.clone().lerp(b, 0.5);
  const rotation = new T.Quaternion().setFromUnitVectors(yAxis, direction.clone().normalize());
  const profile = shape === 'rod' ? 'tube' : shape === 'taper' ? 'branch' : shape;
  batch(profile, shade, middle.x, middle.y, middle.z, diameter, direction.length(), width, rotation, diameter < 0.10 ? 'detail' : 'matte');
}

export function finishBatches(scene) {
  for (const { shape, style, matrices, colors } of bins.values()) {
    const object = new T.InstancedMesh(geo[shape], style === 'glow' ? glowMaterial : matte, matrices.length);
    for (let i = 0; i < matrices.length; i++) {
      object.setMatrixAt(i, matrices[i]);
      object.setColorAt(i, colors[i]);
    }
    object.castShadow = style === 'matte';
    object.receiveShadow = style !== 'glow';
    scene.add(object);
  }
  bins.clear();
}

const materials = new Map();
export function material(color, roughness = 0.85) {
  const key = color + '/' + roughness;
  if (!materials.has(key)) materials.set(key, new T.MeshStandardMaterial({ color, roughness }));
  return materials.get(key);
}

export function mesh(parent, geometry, surface, x = 0, y = 0, z = 0, shadow = true) {
  const object = new T.Mesh(geometry, Array.isArray(surface) || surface?.isMaterial ? surface : material(surface));
  object.position.set(x, y, z);
  object.castShadow = shadow;
  object.receiveShadow = shadow;
  parent.add(object);
  return object;
}

export function group(parent, x = 0, y = 0, z = 0) {
  const object = new T.Group();
  object.position.set(x, y, z);
  parent.add(object);
  return object;
}

export function curve(points, closed = false, elevation = 0) {
  return new T.CatmullRomCurve3(
    points.map(([x, z, y = elevation]) => vec(x, y, z)),
    closed,
    'centripetal'
  );
}

export function flatShape(points) {
  const shape = new T.Shape();
  points.forEach(([x, z], i) => i ? shape.lineTo(x, -z) : shape.moveTo(x, -z));
  shape.closePath();
  return shape;
}

export function solid(parent, points, y, depth, color, rim = color, bevel = 0) {
  const geometry = new T.ExtrudeGeometry(flatShape(points), {
    depth, steps: 1, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2
  });
  geometry.rotateX(-Math.PI / 2);
  return mesh(parent, geometry, [material(color), material(rim)], 0, y);
}

export function roundedRect(width, depth, radius, segments = 9) {
  const result = [];
  for (let corner = 0; corner < 4; corner++) {
    const middle = (corner + 0.5) * Math.PI / 2;
    const x = Math.sign(Math.cos(middle)) * (width / 2 - radius);
    const z = Math.sign(Math.sin(middle)) * (depth / 2 - radius);
    for (let i = 0; i <= segments; i++) {
      const theta = (corner + i / segments) * Math.PI / 2;
      result.push([x + radius * Math.cos(theta), z + radius * Math.sin(theta)]);
    }
  }
  return result;
}

export const palette = {
  red: 0xa74230, redLight: 0xbe563e, redDark: 0x6e3329,
  gold: 0xdbad63, goldDark: 0x9d7143, stone: 0xcfb481,
  jade: 0x366456, jadeDark: 0x213e37, jadeLight: 0x76927a,
  wood: 0x795041, cream: 0xe9cc93
};
