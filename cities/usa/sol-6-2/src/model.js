import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export function seededRandom(seed) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

export function standard(color, options = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.86, ...options });
}

export function makeModel(root) {
  const geometries = {
    box: new THREE.BoxGeometry(1, 1, 1),
    ball: new THREE.SphereGeometry(0.5, 12, 8),
    cylinder: new THREE.CylinderGeometry(0.5, 0.5, 1, 12),
    cone: new THREE.ConeGeometry(0.5, 1, 9),
    oct: new THREE.IcosahedronGeometry(0.54, 0),
    gable: new THREE.ExtrudeGeometry(
      new THREE.Shape([new THREE.Vector2(-0.5, -0.5), new THREE.Vector2(0.5, -0.5), new THREE.Vector2(0, 0.5)]),
      { depth: 1, bevelEnabled: false },
    ).translate(0, 0, -0.5),
  };
  const materials = new Map();
  const batches = new Map();
  const surfaces = new Map();
  const transform = new THREE.Object3D();
  const vector = new THREE.Vector3();
  const direction = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);

  function mat(color) {
    if (color?.isMaterial) return color;
    if (!materials.has(color)) materials.set(color, standard(color));
    return materials.get(color);
  }

  function stamp(shape, color, x, y, z, width, height, depth, rx = 0, ry = 0, rz = 0, shadow = true) {
    const material = mat(color);
    const key = shape + ':' + material.id + ':' + shadow;
    if (!batches.has(key)) batches.set(key, { geometry: geometries[shape], material, matrices: [], shadow });
    transform.position.set(x, y, z);
    transform.scale.set(width, height, depth);
    transform.rotation.set(rx, ry, rz);
    transform.updateMatrix();
    batches.get(key).matrices.push(transform.matrix.clone());
  }

  function mesh(geometry, color, shadow = true) {
    const object = new THREE.Mesh(geometry, mat(color));
    object.castShadow = shadow;
    object.receiveShadow = true;
    root.add(object);
    return object;
  }

  function beam(start, end, width, color, shape = 'box', depth = width) {
    vector.set(...start);
    direction.set(...end).sub(vector);
    const length = direction.length();
    vector.addScaledVector(direction, 0.5);
    const rotation = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(up, direction.normalize()));
    stamp(shape, color, ...vector, width, length, depth, ...rotation.toArray().slice(0, 3));
  }

  function surface(geometry, color) {
    const material = mat(color);
    if (!surfaces.has(material)) surfaces.set(material, []);
    surfaces.get(material).push(geometry);
  }

  function finish() {
    for (const [material, geometries] of surfaces) {
      mesh(mergeGeometries(geometries), material, false);
      for (const geometry of geometries) geometry.dispose();
    }
    surfaces.clear();
    for (const { geometry, material, matrices, shadow } of batches.values()) {
      const object = new THREE.InstancedMesh(geometry, material, matrices.length);
      matrices.forEach((matrix, index) => object.setMatrixAt(index, matrix));
      object.castShadow = shadow;
      object.receiveShadow = true;
      object.computeBoundingSphere();
      root.add(object);
    }
    batches.clear();
  }

  return { stamp, beam, mesh, surface, mat, finish };
}

export function tube(points, radius, segments = 36) {
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(point => new THREE.Vector3(...point))), segments, radius, 6, false);
}

export function sign(text, width, height, { background = '#163d41', foreground = '#fff0cf', size = 54, border = false } = {}) {
  const canvas = document.createElement('canvas');
  canvas.height = 128;
  canvas.width = Math.max(128, Math.round(128 * width / height));
  const context = canvas.getContext('2d');
  context.fillStyle = background;
  context.fillRect(0, 0, canvas.width, 128);
  if (border) {
    context.strokeStyle = foreground;
    context.lineWidth = 2;
    context.strokeRect(8, 8, canvas.width - 16, 112);
  }
  context.fillStyle = foreground;
  context.font = 'bold ' + size + 'px Georgia, serif';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText(text, canvas.width / 2, 65, canvas.width - 35);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return new THREE.Mesh(new THREE.PlaneGeometry(width, height), new THREE.MeshBasicMaterial({ map: texture }));
}

export function roundedRectangle(width, depth, radius) {
  const shape = new THREE.Shape();
  const x = width / 2;
  const z = depth / 2;
  shape.moveTo(-x + radius, -z);
  shape.lineTo(x - radius, -z);
  shape.quadraticCurveTo(x, -z, x, -z + radius);
  shape.lineTo(x, z - radius);
  shape.quadraticCurveTo(x, z, x - radius, z);
  shape.lineTo(-x + radius, z);
  shape.quadraticCurveTo(-x, z, -x, z - radius);
  shape.lineTo(-x, -z + radius);
  shape.quadraticCurveTo(-x, -z, -x + radius, -z);
  return shape;
}
