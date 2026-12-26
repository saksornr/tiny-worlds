import * as T from 'three';

export { T };
export const vec = (x, y, z) => new T.Vector3(x, y, z);

export function randomGenerator(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

const random = randomGenerator(332629);
export const between = (min, max) => min + random() * (max - min);
export const pick = (array) => array[Math.floor(random() * array.length)];

export const palette = {
  scoria: '#aa6b4c',
  cliff: '#bb9367',
  sandstone: '#dcb789',
  cream: '#f1d9aa',
  plaster: '#f1d7ab',
  concrete: '#c3bca4',
  darkTeal: '#263a3a',
  ink: '#303834',
  asphalt: '#677270',
  pavement: '#cebda0',
  stripe: '#f8dfab',
  white: '#f7edcf',
  glass: '#526f72',
  metal: '#9eb4ae',
  red: '#b44832',
  vermilion: '#d45f3c',
  wood: '#633e30',
  amber: '#df9d58',
  brass: '#ebbf6f',
  grass: ['#7d9568', '#9eaa70', '#a9ad73'],
  leaves: ['#476c57', '#638557', '#779452', '#8aa25d', '#c09e55', '#b87948'],
};

const materials = new Map();
const boxGeometry = new T.BoxGeometry();
const cylinderGeometry = new T.CylinderGeometry(1, 1, 1, 8);
const leafGeometry = new T.IcosahedronGeometry(1, 1);
const sphereGeometry = new T.SphereGeometry(1, 10, 7);
const emitterMaterials = new Set();
const paintedMaterial = new T.MeshStandardMaterial({ color: '#ffffff', roughness: .85 });

export const windowGlass = new T.MeshStandardMaterial({
  color: '#876c57', roughness: .45, emissive: '#ffb252', emissiveIntensity: .12,
});
export const warmGlass = new T.MeshStandardMaterial({
  color: '#e1a961', roughness: .52, emissive: '#ffac46', emissiveIntensity: .34,
});
export const lanternLight = new T.MeshStandardMaterial({
  color: '#df6638', roughness: .53, emissive: '#ff4d1d', emissiveIntensity: .5,
});
export const headlight = new T.MeshStandardMaterial({
  color: '#fff3c7', roughness: .45, emissive: '#ffd895', emissiveIntensity: .45,
});
for (const [surface, strength] of [[windowGlass, .86], [warmGlass, 1.26], [lanternLight, 1.6], [headlight, .9]]) {
  emitterMaterials.add({ surface, strength });
}

export function glow(amount) {
  for (const { surface, strength } of emitterMaterials) {
    surface.emissiveIntensity = .09 + strength * amount;
  }
}

export function material(tint) {
  if (typeof tint !== 'string') return tint;
  if (!materials.has(tint)) materials.set(tint, new T.MeshStandardMaterial({ color: tint, roughness: .85 }));
  return materials.get(tint);
}

export function createKit(scene) {
  const batches = new Map();
  const movingBatches = new Map();
  const matrix = new T.Matrix4();
  const position = new T.Vector3();
  const rotation = new T.Quaternion();
  const scale = new T.Vector3();
  const upright = vec(0, 1, 0);
  const direction = new T.Vector3();

  function shape(geometry, tint, x, y, z, sx, sy, sz, parent, turn = 0, spin = null) {
    const painted = typeof tint === 'string';
    const surface = painted ? paintedMaterial : tint;
    const color = painted ? material(tint).color : null;
    const key = geometry.id + ':' + surface.id;
    const collection = parent ? movingBatches : batches;
    if (!collection.has(key)) collection.set(key, { geometry, surface, parts: [] });
    const batch = collection.get(key);
    if (parent) {
      const part = new T.Object3D();
      part.position.set(x, y, z);
      part.scale.set(sx, sy, sz);
      if (spin) part.quaternion.copy(spin);
      else part.rotation.y = turn;
      parent.add(part);
      batch.parts.push({ part, color });
      return part;
    }
    position.set(x, y, z);
    scale.set(sx, sy, sz);
    if (!spin) rotation.setFromAxisAngle(upright, turn);
    matrix.compose(position, spin ?? rotation, scale);
    batch.parts.push({ matrix: matrix.clone(), color });
    return null;
  }

  function box(x, y, z, width, height, depth, tint, parent = null, turn = 0) {
    return shape(boxGeometry, tint, x, y, z, width, height, depth, parent, turn);
  }

  function cylinder(x, y, z, radius, height, tint, parent = null) {
    return shape(cylinderGeometry, tint, x, y, z, radius, height, radius, parent);
  }

  function leaf(x, y, z, sx, sy, sz, tint, parent = null, turn = 0) {
    return shape(leafGeometry, tint, x, y, z, sx, sy, sz, parent, turn);
  }

  function ball(x, y, z, sx, sy, sz, tint, parent = null) {
    return shape(sphereGeometry, tint, x, y, z, sx, sy, sz, parent);
  }

  function beam(a, b, radius, tint, parent = null) {
    direction.subVectors(b, a);
    const length = direction.length();
    if (length < .001) return;
    const spin = new T.Quaternion().setFromUnitVectors(upright, direction.normalize());
    return shape(cylinderGeometry, tint, (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2,
      radius, length, radius, parent, 0, spin);
  }

  function mesh(geometry, tint, parent = scene) {
    const object = new T.Mesh(geometry, material(tint));
    object.castShadow = true;
    object.receiveShadow = true;
    parent.add(object);
    return object;
  }

  function flush() {
    for (const [collection, moving] of [[batches, false], [movingBatches, true]]) {
      for (const batch of collection.values()) {
        const { geometry, surface, parts } = batch;
        const instances = new T.InstancedMesh(geometry, surface, parts.length);
        for (const [index, { matrix, color }] of parts.entries()) {
          if (matrix) instances.setMatrixAt(index, matrix);
          if (color) instances.setColorAt(index, color);
        }
        instances.castShadow = true;
        instances.receiveShadow = true;
        if (moving) {
          instances.frustumCulled = false;
          instances.instanceMatrix.setUsage(T.DynamicDrawUsage);
          batch.instances = instances;
        } else {
          instances.computeBoundingSphere();
        }
        scene.add(instances);
      }
    }
    batches.clear();
  }

  function updateMovingInstances() {
    scene.updateMatrixWorld();
    for (const { parts, instances } of movingBatches.values()) {
      for (const [index, { part }] of parts.entries()) instances.setMatrixAt(index, part.matrixWorld);
      instances.instanceMatrix.needsUpdate = true;
    }
  }

  return { box, cylinder, leaf, ball, beam, mesh, flush, updateMovingInstances };
}

export function polygon(points) {
  const shape = new T.Shape();
  points.forEach(([x, z], index) => {
    if (index === 0) shape.moveTo(x, -z);
    else shape.lineTo(x, -z);
  });
  shape.closePath();
  return shape;
}

export function solid(kit, points, bottom, top, side, cap, bevel = 0) {
  const geometry = new T.ExtrudeGeometry(points instanceof T.Shape ? points : polygon(points), {
    depth: top - bottom, bevelEnabled: bevel > 0, bevelSegments: 2,
    bevelThickness: bevel * .64, bevelSize: bevel, steps: 1, curveSegments: 10,
  });
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(0, bottom, 0);
  const object = new T.Mesh(geometry, [material(cap), material(side)]);
  object.castShadow = true;
  object.receiveShadow = true;
  kit.add(object);
  return object;
}

export function curve(points, loop = false) {
  return new T.CatmullRomCurve3(points.map(([x, y, z]) => vec(x, y, z)), loop, 'centripetal');
}

export function across(path, t, distance, up = 0) {
  const point = path.getPointAt(t);
  const tangent = path.getTangentAt(t);
  const length = Math.hypot(tangent.x, tangent.z) || 1;
  point.x -= tangent.z * distance / length;
  point.z += tangent.x * distance / length;
  point.y += up;
  return point;
}

export function ribbon(kit, path, width, tint, offset = 0, height = 0, steps = 120) {
  const vertices = [];
  const indices = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    for (const edge of [-width / 2, width / 2]) {
      const p = across(path, t, offset + edge, height);
      vertices.push(p.x, p.y, p.z);
    }
    if (i < steps) {
      const j = i * 2;
      indices.push(j, j + 1, j + 2, j + 1, j + 3, j + 2);
    }
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.Float32BufferAttribute(vertices, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return kit.mesh(geometry, tint);
}

const textures = new Map();

export function textPanel(kit, value, width, height, {
  x = 0, y = 0, z = 0, color = '#fff0bf', background = '', font = 'DM Sans',
  fontRatio = .57, rotation = null, glowStrength = 0, parent,
} = {}) {
  const key = JSON.stringify([value, width / height, color, background, font, fontRatio]);
  if (!textures.has(key)) {
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(128, Math.min(1024, Math.ceil(192 * width / height)));
    canvas.height = 192;
    const ctx = canvas.getContext('2d');
    if (background) {
      ctx.fillStyle = background;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `700 ${Math.round(fontRatio * canvas.height)}px "${font}"`;
    ctx.fillText(value, canvas.width / 2, canvas.height / 2, canvas.width * .92);
    const map = new T.CanvasTexture(canvas);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = 8;
    textures.set(key, map);
  }
  const texture = textures.get(key);
  const surface = glowStrength > 0
    ? new T.MeshStandardMaterial({ map: texture, emissive: '#fff0be', emissiveMap: texture, emissiveIntensity: glowStrength })
    : new T.MeshBasicMaterial({ map: texture, transparent: !background, alphaTest: background ? 0 : .035, depthWrite: Boolean(background) });
  if (glowStrength > 0) emitterMaterials.add({ surface, strength: glowStrength });
  const label = kit.mesh(new T.PlaneGeometry(width, height), surface, parent);
  label.castShadow = false;
  label.position.set(x, y, z);
  if (rotation) label.rotation.set(...rotation);
  return label;
}
