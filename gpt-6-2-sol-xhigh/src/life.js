import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { T, TAU, vec, mix, clamp, rand, pick, geo, curve, group, mesh, material } from './craft.js';

const packedMaterial = new T.MeshStandardMaterial({vertexColors: true, roughness: 0.85});
const packedDoubleSided = new T.MeshStandardMaterial({vertexColors: true, roughness: 0.85, side: T.DoubleSide});

// Keep moving joints independent, while batching the colored pieces attached to each joint.
function packParts(parent) {
  for (const child of parent.children) if (child.isGroup) packParts(child);
  const parts = parent.children.filter((child) => child.isMesh && !child.isInstancedMesh &&
    child.material.isMeshStandardMaterial && !child.material.vertexColors && child.material.emissive.getHex() === 0);
  if (parts.length < 2) return;
  const geometries = parts.map((part) => {
    part.updateMatrix();
    const geometry = part.geometry.index ? part.geometry.toNonIndexed() : part.geometry.clone();
    geometry.applyMatrix4(part.matrix);
    for (const name of Object.keys(geometry.attributes)) {
      if (name !== 'position' && name !== 'normal') geometry.deleteAttribute(name);
    }
    const colors = new Float32Array(geometry.attributes.position.count * 3);
    const {r,g,b} = part.material.color;
    for (let i = 0; i < colors.length; i += 3) {
      colors[i] = r;
      colors[i + 1] = g;
      colors[i + 2] = b;
    }
    geometry.setAttribute('color', new T.BufferAttribute(colors, 3));
    return geometry;
  });
  const merged = mergeGeometries(geometries);
  const surface = parts.some((part) => part.material.side === T.DoubleSide) ? packedDoubleSided : packedMaterial;
  mesh(parent, merged, surface, 0, 0, 0, parts.some((part) => part.castShadow));
  parent.remove(...parts);
  for (const geometry of geometries) geometry.dispose();
}

function part(parent, shape, color, x, y, z, sx, sy, sz, shadow = true) {
  const object = mesh(parent, geo[shape], color, x, y, z, shadow);
  object.scale.set(sx, sy, sz);
  return object;
}

function join(parent, a, b, size, color, shape = 'rod') {
  const v = b.clone().sub(a);
  const middle = a.clone().lerp(b, 0.5);
  const object = part(parent, shape, color, ...middle.toArray(), size, v.length(), size);
  object.quaternion.setFromUnitVectors(vec(0, 1, 0), v.normalize());
  return object;
}

const fabrics = [
  [0xa75345,0xe2b179], [0x3e7e76,0xdba66f], [0xd49859,0x966045], [0x697b9b,0xd4c19a],
  [0x879960,0xe2c67e], [0xab7b90,0xeccaa5], [0x577483,0xdec098], [0xcf8362,0xeccb9a]
];

function person(parent, colorIndex, {size = 1, hat = false, seated = false} = {}) {
  const root = group(parent);
  root.scale.setScalar(size);
  const body = group(root);
  const [silk, trim] = fabrics[colorIndex % fabrics.length];
  const skin = pick([0xdda679, 0xe6b98c, 0xc69067, 0xe0aa83]);
  const hair = pick([0x352922, 0x3b2c26, 0x4a352b]);
  const boot = 0x514135;

  part(body, 'taper', silk, 0, 0.35, 0, 0.33, 0.31, 0.285);
  part(body, 'round', silk, 0, 0.52, 0, 0.147, 0.185, 0.105);
  part(body, 'rod', trim, 0, 0.423, 0, 0.275, 0.044, 0.227);
  const collar = part(body, 'box', trim, 0.023, 0.584, 0.096, 0.13, 0.031, 0.012);
  collar.rotation.z = 0.59;
  part(body, 'round', skin, 0, 0.725, 0.012, 0.109, 0.128, 0.104);
  part(body, 'round', skin, 0, 0.717, 0.108, 0.025, 0.032, 0.031);
  part(body, 'round', hair, 0, 0.766, -0.021, 0.116, 0.106, 0.103);
  for (const s of [-1, 1]) {
    part(body, 'round', hair, 0.041 * s, 0.735, 0.1, 0.011, 0.012, 0.009);
  }
  if (hat) {
    part(body, 'rod', 0x866142, 0, 0.833, 0.02, 0.39, 0.026, 0.39);
    part(body, 'cone', 0xd3ab6e, 0, 0.895, 0.02, 0.41, 0.122, 0.41);
    part(body, 'round', 0xa8784e, 0, 0.955, 0.02, 0.029, 0.038, 0.029);
  } else {
    part(body, 'round', hair, 0, 0.845, -0.061, 0.07, 0.075, 0.062);
    part(body, 'rod', trim, 0, 0.821, -0.064, 0.13, 0.021, 0.118);
  }

  const arms = [], legs = [];
  for (const side of [-1, 1]) {
    const arm = group(body, side * 0.132, 0.546, 0.0);
    arm.rotation.z = side * 0.24;
    part(arm, 'taper', silk, side * 0.017, -0.086, 0, 0.107, 0.22, 0.105);
    part(arm, 'round', skin, side * 0.019, -0.208, 0.007, 0.040, 0.055, 0.037);
    arms.push(arm);

    const leg = group(root, side * 0.068, 0.268, 0);
    part(leg, 'rod', trim, 0, -0.114, 0, 0.079, 0.22, 0.084);
    part(leg, 'round', boot, 0, -0.227, 0.031, 0.052, 0.040, 0.089);
    legs.push(leg);
  }
  if (seated) {
    body.position.y = -0.15;
    for (const leg of legs) {
      leg.rotation.x = -1.25;
      leg.position.y = 0.14;
      leg.position.z = 0.085;
    }
  }
  return {root, body, arms, legs};
}

function stride(actor, time, phase = 0, energy = 1) {
  const step = time * 7.5 + phase;
  actor.body.position.y = Math.abs(Math.sin(step)) * 0.035 * energy;
  actor.body.rotation.z = Math.sin(step) * 0.055 * energy;
  for (let i = 0; i < 2; i++) {
    const sign = i === 0 ? -1 : 1;
    actor.legs[i].rotation.x = Math.sin(step) * 0.46 * sign * energy;
    actor.arms[i].rotation.x = Math.sin(step) * -0.36 * sign * energy;
  }
}

function makePeople(scene, garden) {
  const walkers = [];
  const trips = [[0,0.07,0.95,0],[0,0.2,0.91,1],[1,0.13,0.96,3],[2,0.08,0.94,4],[2,0.15,0.80,5],[3,0.1,0.9,2],[4,0.12,0.97,6],[5,0.05,0.92,7]];
  for (const [path, start, stop, tone] of trips) {
    walkers.push({
      actor: person(scene, tone, {size: rand(0.88, 1.15), hat: tone % 3 === 0}),
      path: garden.paths[path], start, stop,
      speed: rand(0.37, 0.56), phase: rand(0, 15), offset: rand(-0.18, 0.18)
    });
  }
  const crossing = person(scene, 2, {size: 1.02, hat: true});
  const friends = [
    { actor: person(scene, 5, {size: 1.06}), x: -7.03, y: garden.mainFloor, z: -3.79, angle: -0.91, act: 'talk' },
    { actor: person(scene, 6, {size: 0.97}), x: -7.81, y: garden.mainFloor, z: -3.48, angle: 1.95, act: 'talk' },
    { actor: person(scene, 1, {size: 0.89, seated: true}), x: -5.35, y: 0.44, z: 7.01, angle: -0.64, act: 'fish' },
    { actor: person(scene, 3, {size: 0.83, seated: true}), x: 7.94, y: garden.teaFloor + 0.23, z: 6.11, angle: 3.06, act: 'tea' },
    { actor: person(scene, 7, {size: 0.87}), x: 8.46, y: garden.teaFloor, z: 5.44, angle: -1.36, act: 'serve' },
    { actor: person(scene, 4, {size: 0.95, hat: true}), x: -11.23, y: 0.37, z: 3.19, angle: 1.54, act: 'tend' },
    { actor: person(scene, 0, {size: 0.99}), x: 4.31, y: 0.36, z: 5.38, angle: -1.57, act: 'wave' }
  ];

  for (const {actor, x, y, z, angle, act} of friends) {
    actor.root.position.set(x, y, z);
    actor.root.rotation.y = angle;
    if (act === 'fish') {
      join(actor.root, vec(-0.13, 0.24, 0.20), vec(-0.15, 0.50, 1.44), 0.039, 0x9c794c, 'taper');
      join(actor.root, vec(-0.15, 0.50, 1.44), vec(-0.15, -0.44, 1.44), 0.012, 0xd5b891);
      part(actor.root, 'round', 0xe7734a, -0.15, -0.41, 1.44, 0.046, 0.044, 0.046);
      actor.arms[0].rotation.x = -1.21;
    }
    if (act === 'tend') {
      const handle = part(actor.arms[0], 'rod', 0x97704d, 0.01, -0.30, 0.06, 0.034, 0.56, 0.034);
      handle.rotation.x = 0.48;
      part(actor.arms[0], 'box', 0x795b49, 0.01, -0.53, -0.04, 0.13, 0.061, 0.095);
    }
    if (act === 'tea' || act === 'serve') {
      part(actor.arms[1], 'fineRod', 0x83a795, 0.02, -0.23, 0.053, 0.105, 0.059, 0.105);
    }
  }

  return (time) => {
    for (const {actor, path, start, stop, phase, speed, offset} of walkers) {
      const span = (stop - start) * path.getLength();
      const progress = (time * speed / span + phase) % 2;
      const forward = progress < 1;
      const t = mix(start, stop, forward ? progress : 2 - progress);
      const q = path.getPointAt(t), heading = path.getTangentAt(t);
      actor.root.position.set(q.x + offset * heading.z, q.y + 0.035, q.z - offset * heading.x);
      actor.root.rotation.y = Math.atan2(heading.x, heading.z) + (forward ? 0 : Math.PI);
      stride(actor, time, phase);
    }

    const progress = (time * 0.064 + 0.32) % 2;
    const direction = progress < 1 ? 1 : -1;
    const t = 0.06 + (direction > 0 ? progress : 2 - progress) * 0.88;
    const q = garden.moonBridge(t);
    crossing.root.position.copy(q);
    crossing.root.position.z -= 0.14;
    crossing.root.rotation.y = direction * Math.PI / 2;
    stride(crossing, time, 0.5);

    for (const [i, {actor, act}] of friends.entries()) {
      const sway = Math.sin(time * (act === 'tend' ? 2.4 : 1.45) + i * 2.1);
      actor.body.rotation.z = sway * 0.048;
      if (act === 'wave') {
        actor.arms[1].rotation.z = -1.48 + sway * 0.39;
        actor.arms[1].rotation.x = -0.55;
      } else if (act === 'tend') {
        actor.body.rotation.x = 0.27 + sway * 0.13;
        actor.arms[0].rotation.x = -0.51 + sway * 0.44;
      } else if (act !== 'fish') {
        actor.arms[1].rotation.x = -0.41 + sway * 0.43;
        actor.arms[0].rotation.x = -0.18 + sway * 0.17;
      } else {
        actor.body.rotation.x = -0.12 + sway * 0.034;
      }
    }
  };
}

function boatHull(parent, tint) {
  const frames = [[-1.28,0.028],[-1.02,0.27],[-0.64,0.39],[0,0.43],[0.64,0.39],[1.04,0.25],[1.32,0.031]];
  const positions = [], indices = [];
  for (const [z, w] of frames) {
    const upsweep = 0.15 * Math.abs(z / 1.34) ** 3;
    positions.push(-w, 0.105 + upsweep, z, -w * 0.55, -0.12 + upsweep, z, w * 0.55, -0.12 + upsweep, z, w, 0.105 + upsweep, z);
  }
  for (let i = 1; i < frames.length; i++) {
    for (let j = 0; j < 3; j++) {
      const a = (i - 1) * 4 + j, b = i * 4 + j;
      indices.push(a, b, a+1, a+1, b, b+1);
    }
  }
  const hull = new T.BufferGeometry();
  hull.setIndex(indices);
  hull.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  hull.computeVertexNormals();
  const hullMaterial = new T.MeshStandardMaterial({color: tint, roughness: 0.85, side: T.DoubleSide});
  mesh(parent, hull, hullMaterial);
  for (const side of [-1, 1]) {
    for (let i = 1; i < frames.length; i++) {
      const a = frames[i - 1], b = frames[i];
      const point = ([z,w]) => vec(side * w, 0.11 + 0.15 * Math.abs(z / 1.34) ** 3, z);
      join(parent, point(a), point(b), 0.065, 0xd4a36b, 'box');
    }
  }
  for (let i = -6; i <= 6; i++) {
    const z = i * 0.171;
    part(parent, 'box', i % 3 ? 0x946645 : 0xab7c51, 0, 0.055 + 0.12 * Math.abs(z / 1.34) ** 3, z, 0.82 * Math.pow(1 - Math.abs(z / 1.4) ** 2, 0.8), 0.059, 0.16);
  }
}

function line(parent, count, color, opacity) {
  const positions = new Float32Array(count * 3);
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.BufferAttribute(positions, 3).setUsage(T.DynamicDrawUsage));
  const object = new T.Line(geometry, new T.LineBasicMaterial({color, transparent: true, opacity, depthWrite: false}));
  object.frustumCulled = false;
  parent.add(object);
  return object;
}

function boat(scene, roof, scale) {
  const root = group(scene);
  const body = group(root);
  body.scale.setScalar(scale);
  boatHull(body, roof ? 0x7e4b33 : 0x94513b);
  if (roof) {
    for (const s of [-1, 1]) for (const z of [-0.61, 0.43]) {
      join(body, vec(s * 0.30, 0.07, z), vec(s * 0.31, 0.55, z), 0.042, 0x825437, 'box');
    }
    for (let i = 0; i < 16; i++) {
      const z = -0.68 + i * 0.077;
      for (let j = 1; j <= 10; j++) {
        const point = (index) => {
          const x = (index / 5 - 1) * 0.43;
          return vec(x, 0.53 + Math.cos(x * 3.4) * 0.26, z);
        };
        join(body, point(j - 1), point(j), 0.088, i % 3 ? 0xc19760 : 0xac804e, 'box');
      }
    }
    for (const x of [-0.39, 0.39]) join(body, vec(x, 0.60, -0.75), vec(x, 0.60, 0.56), 0.071, 0x8a6448);
  } else {
    part(body, 'box', 0xb18556, 0, 0.12, 0.28, 0.48, 0.104, 0.29);
    part(body, 'fineRod', 0x98835b, 0.13, 0.21, 0.56, 0.21, 0.17, 0.23);
    for (let i = 0; i < 5; i++) {
      part(body, 'round', i % 2 ? 0xbb8051 : 0xd6a958, 0.13 + rand(-0.075,0.075), 0.31, 0.56 + rand(-0.075,0.075), 0.054, 0.048, 0.052);
    }
  }
  const pilot = person(body, roof ? 4 : 0, {size: roof ? 0.67 : 0.69, hat: true, seated: !roof});
  pilot.root.position.set(0, roof ? 0.084 : 0.174, roof ? -0.88 : 0.12);
  pilot.root.rotation.y = roof ? -0.2 : Math.PI;
  const oar = group(body, roof ? 0.22 : -0.28, 0.44, roof ? -0.84 : 0.11);
  join(oar, vec(-0.2, 0.08, 0.26), vec(0.51, -0.49, -0.88), 0.046, 0xb88a59);
  const paddle = part(oar, 'taper', 0xb38a5e, 0.51, -0.49, -0.88, 0.17, 0.32, 0.05);
  paddle.rotation.x = 1.14;
  paddle.rotation.z = -0.16;
  const wake = [-1, 1, -1, 1].map((side, index) => ({
    side, index, object: line(root, 22, 0xb7e2ce, index < 2 ? 0.37 : 0.17)
  }));
  return {root, body, pilot, oar, wake};
}

function makeBoats(scene) {
  const route = curve([[1.80,-10.12], [0.39,-7.58],[-0.40,-5.48],[-0.32,-2.36],[-1.20,0.06],
    [-2.49,2.13],[-5.92,3.00],[-8.55,3.67],[-8.68,5.29],[-7.39,6.43],[-4.59,6.28],
    [-1.72,6.69],[-0.84,8.77],[-1.67,10.54]], false, 0.12);
  const fromLanding = curve([[13.83,1.51], [11.27,1.57], [8.74,1.68], [5.94,1.05], [3.70,1.58],
    [1.09,2.15],[-0.31,3.55],[-0.26,5.44],[-0.76,7.32],[-0.01,9.31]], false, 0.119);
  const boats = [
    { ship: boat(scene, true, 0.77), route, offset: 0.39, speed: 0.0076 },
    { ship: boat(scene, false, 0.75), route: fromLanding, offset: 0.19, speed: 0.0093 }
  ];
  return (time) => {
    for (const {ship, route: track, offset, speed} of boats) {
      const phase = (time * speed + offset) % 2;
      const direction = phase < 1 ? 1 : -1;
      const u = direction > 0 ? phase : 2 - phase;
      const q = track.getPointAt(mix(0.025, 0.975, u));
      const heading = track.getTangentAt(u);
      const turn = T.MathUtils.smoothstep(phase, 0.954, 1.046) + T.MathUtils.smoothstep(phase, 1.953, 2);
      const startingTurn = phase < 0.046 ? -0.5 * (1 - T.MathUtils.smoothstep(phase, 0, 0.046)) : 0;
      ship.root.position.copy(q);
      ship.root.position.y = 0.126;
      ship.root.rotation.y = Math.atan2(heading.x, heading.z) + Math.PI * (turn + startingTurn);
      ship.body.position.y = Math.sin(time * 3.0 + offset) * 0.024;
      ship.body.rotation.z = Math.sin(time * 2.15 + offset * 8) * 0.046;
      ship.body.rotation.x = Math.sin(time * 1.92) * 0.033;
      ship.oar.rotation.y = Math.sin(time * 2.4 + offset * 12) * 0.39;
      ship.oar.rotation.z = Math.cos(time * 2.4 + offset * 12) * 0.17;
      ship.pilot.arms[1].rotation.x = -0.81 + Math.cos(time * 2.4 + offset * 12) * 0.28;
      ship.pilot.arms[0].rotation.x = -0.51 + Math.sin(time * 2.4 + offset * 12) * 0.23;
      for (const {side, index, object} of ship.wake) {
        const attribute = object.geometry.attributes.position;
        for (let i = 0; i < attribute.count; i++) {
          const t = i / (attribute.count - 1);
          const wiggle = Math.sin(time * 4.2 - t * 8.0 + index) * 0.096 * t;
          attribute.setXYZ(i, side * (0.16 + t * (index < 2 ? 0.64 : 0.91) + wiggle), -0.082, -0.63 - t * 1.72 - (index >= 2 ? 0.34 : 0));
        }
        attribute.needsUpdate = true;
      }
    }
  };
}

function koiBody(variation) {
  const geometry = new T.SphereGeometry(1, 28, 18);
  const position = geometry.attributes.position;
  const colors = new Float32Array(position.count * 3);
  const shades = [
    [0xffe6cb,0xf27c43,0xbd4137], [0xf7d99d,0xde6136,0x993e36], [0xf3e3c3,0xc85136,0x383d34],
    [0xe8bb65,0xf2d48c,0xc57c43], [0xf0dfc8,0xe18b54,0x6c4034]
  ][variation];
  const tint = new T.Color();
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), y = position.getY(i), z = position.getZ(i);
    const patches = Math.sin(x * 5.21 + z * 6.1 + variation) * 0.63 + Math.sin(z * 13.2 - x * 4.2) * 0.29 + Math.cos(y * 6.7 + x * 8) * 0.2;
    const index = y > -0.21 && patches > 0.63 ? 2 : y > -0.4 && patches > -0.10 ? 1 : 0;
    tint.setHex(shades[index]);
    colors.set([tint.r, tint.g, tint.b], i * 3);
  }
  geometry.setAttribute('color', new T.BufferAttribute(colors, 3));
  return geometry;
}

function finGeometry() {
  const outline = new T.Shape();
  outline.moveTo(0, 0);
  outline.quadraticCurveTo(0.13, -0.14, 0.16, -0.31);
  outline.quadraticCurveTo(0.05, -0.28, 0, -0.21);
  outline.quadraticCurveTo(-0.10, -0.29, -0.145, -0.29);
  outline.quadraticCurveTo(-0.12, -0.12, 0, 0);
  const mesh = new T.ShapeGeometry(outline, 8);
  mesh.rotateX(Math.PI / 2);
  return mesh;
}

function ring(parent, radius, color, opacity) {
  const object = line(parent, 49, color, opacity);
  const attribute = object.geometry.attributes.position;
  for (let i = 0; i < attribute.count; i++) {
    const theta = TAU * i / (attribute.count - 1);
    attribute.setXYZ(i, Math.cos(theta) * radius, 0, Math.sin(theta) * radius);
  }
  return object;
}

function fishPond(scene) {
  const tracks = [
    curve([[-8.19,3.01],[-5.34,2.86],[-3.91,3.89],[-4.24,6.13],[-6.07,7.13],[-8.35,6.13],[-9.42,4.78]], true),
    curve([[-7.61,2.53],[-5.13,3.44],[-4.15,5.2],[-5.62,6.4],[-7.53,6.49],[-9.47,5.36],[-9.18,3.47]], true),
    curve([[-8.9,4.77],[-7.82,5.36],[-6.41,6.36],[-5.08,5.93],[-4.89,4.25],[-6.31,3.16],[-8.25,3.59]], true)
  ];
  const skins = Array.from({length: 5}, (_, i) => koiBody(i));
  const skin = new T.MeshStandardMaterial({vertexColors: true, roughness: 0.73, emissive: 0x93836a, emissiveIntensity: 0.12});
  const fin = finGeometry();
  const finColor = new T.MeshStandardMaterial({color: 0xeeb78a, side: T.DoubleSide, roughness: 0.7, emissive: 0x806943, emissiveIntensity: 0.13});
  const school = [];
  for (let i = 0; i < 14; i++) {
    const root = group(scene);
    root.scale.setScalar(rand(0.70, 1.24));
    const body = mesh(root, skins[i % skins.length], skin, 0, 0, 0, false);
    body.scale.set(0.143, 0.085, 0.37);
    const tail = group(root, 0, 0.014, -0.28);
    mesh(tail, fin, finColor, 0, 0, 0, false);
    for (const side of [-1, 1]) {
      const f = mesh(root, fin, finColor, side * 0.081, 0.014, 0.09, false);
      f.scale.setScalar(0.63);
      f.rotation.y = side * -0.72;
      part(root, 'round', 0x3c4034, side * 0.079, 0.049, 0.232, 0.019, 0.016, 0.016, false);
    }
    school.push({root, tail, track: tracks[i % tracks.length], offset: i / 14 + rand(-0.037,0.037), speed: rand(0.021, 0.037), angle: rand(0, TAU)});
  }

  const ripples = Array.from({length: 7}, (_, i) => ({object: ring(scene, 1, 0xdde4ac, 0), delay: i * 0.27}));
  const morsels = new T.InstancedMesh(geo.pebble, material(0xddaa6e), 26);
  const dummy = new T.Object3D();
  morsels.frustumCulled = false;
  morsels.visible = false;
  scene.add(morsels);
  const seeds = Array.from({length: 26}, () => [rand(0, TAU), rand(0.07, 1.14), rand(0.3, 1)]);
  let fedAt = -100;
  return {
    feed(time) { fedAt = time; },
    update(time) {
      const age = time - fedAt;
      const gathering = T.MathUtils.smoothstep(age, 0.15, 2.35) * (1 - T.MathUtils.smoothstep(age, 6, 11));
      for (const {root, tail, track, offset, angle, speed} of school) {
        const getPosition = (t) => {
          const blendAngle = angle + t * 1.45;
          const point = track.getPointAt(T.MathUtils.euclideanModulo(t * speed + offset, 1));
          const radius = 0.62 + offset * 0.99;
          point.x = mix(point.x, -6.72 + Math.cos(blendAngle) * radius, gathering);
          point.z = mix(point.z, 4.67 + Math.sin(blendAngle) * radius, gathering);
          return point;
        };
        const q = getPosition(time);
        const tangent = getPosition(time + 0.04).sub(q);
        root.position.set(q.x, 0.073 + Math.sin(time * 3.7 + angle) * 0.017, q.z);
        root.rotation.y = Math.atan2(tangent.x, tangent.z) + Math.sin(time * 6.1 + angle) * 0.10;
        tail.rotation.y = Math.sin(time * 7.3 + angle) * 0.56;
      }
      for (const {object, delay} of ripples) {
        const t = (age - delay) / 2.55;
        object.visible = t >= 0 && t <= 1;
        if (object.visible) {
          object.position.set(-6.72 + delay / 3, 0.048, 4.67 - delay / 4);
          object.scale.setScalar(0.055 + t * 1.45);
          object.material.opacity = (1 - t) * 0.60;
        }
      }
      morsels.visible = age >= 0 && age <= 4.9;
      if (morsels.visible) {
        for (const [i, [ang, dist, scale]] of seeds.entries()) {
          const t = clamp(age / (0.65 + dist * 0.24), 0, 1);
          const spread = dist * t;
          dummy.position.set(-6.72 + Math.cos(ang) * spread, 0.064 + Math.sin(t * Math.PI) * (0.88 + scale * 0.36), 4.67 + Math.sin(ang) * spread);
          dummy.scale.setScalar(0.05 * scale * (1 - T.MathUtils.smoothstep(age, 3.0 + dist, 4.9)));
          dummy.updateMatrix();
          morsels.setMatrixAt(i, dummy.matrix);
        }
        morsels.instanceMatrix.needsUpdate = true;
      }
    }
  };
}

function ducks(scene) {
  const track = curve([[-9.78,4.32],[-8.87,3.57],[-7.45,3.78],[-6.77,4.81],[-7.63,5.92],[-9.12,5.75]], true);
  const flock = Array.from({length: 3}, (_, i) => {
    const root = group(scene);
    root.scale.setScalar(i ? 0.54 : 0.92);
    part(root, 'round', 0xf0dfb7, 0, 0.104, 0, 0.16, 0.096, 0.228);
    part(root, 'round', i ? 0xe9c477 : 0xf3e6c4, 0, 0.206, 0.147, 0.082, 0.083, 0.082);
    part(root, 'round', 0xd88844, 0, 0.186, 0.231, 0.063, 0.029, 0.06);
    for (const s of [-1, 1]) {
      part(root, 'round', 0x584232, 0.059 * s, 0.224, 0.205, 0.013, 0.015, 0.012, false);
      part(root, 'round', 0xd3b991, 0.115 * s, 0.113, -0.041, 0.062, 0.055, 0.139, false);
    }
    const ripple = ring(root, 0.34, 0xc4dcc0, 0.35);
    ripple.position.z = -0.09;
    ripple.scale.x = 0.72;
    return root;
  });
  return (time) => {
    for (const [i, root] of flock.entries()) {
      const t = T.MathUtils.euclideanModulo(time * 0.022 + 0.25 - i * 0.032, 1);
      const q = track.getPointAt(t), d = track.getTangentAt(t);
      root.position.set(q.x, 0.052 + Math.sin(time * 3 + i) * 0.01, q.z);
      root.rotation.y = Math.atan2(d.x, d.z) + Math.sin(time * 3.5 + i) * 0.13;
    }
  };
}

function petalsAndFireflies(scene) {
  const transform = new T.Object3D();
  const petals = new T.InstancedMesh(geo.leaf, new T.MeshStandardMaterial({color: 0xf0a69b, roughness: 0.84}), 55);
  const sites = [[-13.27,0.38],[-12.1,-7.1],[-10.17,9.60],[4.62,-1.73],[12.55,-8.68],[13.16,5.98],[6.47,9.07]];
  const seeds = Array.from({length: petals.count}, (_, i) => {
    const [x,z] = sites[i % sites.length];
    return {x, z, seed: rand(0,1), phase: rand(0,TAU), drift: rand(0.3, 1.17), size: rand(0.019, 0.046)};
  });
  petals.frustumCulled = false;
  scene.add(petals);

  const points = new Float32Array(82 * 3);
  const fireflySeeds = Array.from({length: points.length / 3}, (_, i) => {
    const [x,z] = sites[i % sites.length];
    return [x + rand(-1.8, 1.8), rand(0.45, 2.33), z + rand(-1.4, 1.4), rand(0, TAU)];
  });
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.BufferAttribute(points, 3).setUsage(T.DynamicDrawUsage));
  const uniforms = {alpha: {value: 0}, time: {value: 0}, ratio: {value: 1}};
  const material = new T.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    vertexShader: [
      'uniform float ratio;',
      'varying vec3 loc;',
      'void main(){ loc=position; vec4 p=modelViewMatrix*vec4(position,1.0);',
      'gl_PointSize=ratio*(4.5+115.0/-p.z); gl_Position=projectionMatrix*p; }'
    ].join('\n'),
    fragmentShader: [
      'uniform float alpha,time;',
      'varying vec3 loc;',
      'void main(){float r=length(gl_PointCoord-0.5)*2.0;',
      'float pulse=0.55+0.45*sin(time*2.7 + loc.x*3.7+loc.z*2.44);',
      'float light=exp(-r*r*8.0)*(1.0-smoothstep(0.65,1.0,r));',
      'gl_FragColor=vec4(1.0,0.79,0.33,alpha*light*pulse);}'
    ].join('\n')
  });
  const fireflies = new T.Points(geometry, material);
  fireflies.frustumCulled = false;
  scene.add(fireflies);

  return (time, night, ratio) => {
    for (const [i, {x,z,seed,phase,drift,size}] of seeds.entries()) {
      const t = (time * (0.073 + seed * 0.062) + seed) % 1;
      transform.position.set(x + Math.sin(phase) * 0.74 + t * drift + Math.sin(t * 7 + phase) * 0.28, 0.43 + (1 - t) * (2.62 + drift), z + Math.cos(phase) * 0.78 + Math.sin(time * 0.59 + phase) * 0.62);
      transform.rotation.set(time * 1.25 + phase, time * 0.8 + phase, Math.sin(time + phase));
      const s = size * T.MathUtils.smoothstep(t, 0, 0.13) * (1 - T.MathUtils.smoothstep(t, 0.84, 1));
      transform.scale.set(s * 1.48, s * 0.32, s);
      transform.updateMatrix();
      petals.setMatrixAt(i, transform.matrix);
    }
    petals.instanceMatrix.needsUpdate = true;

    fireflies.visible = night > 0.025;
    if (fireflies.visible) {
      for (const [i, [x,y,z,a]] of fireflySeeds.entries()) {
        geometry.attributes.position.setXYZ(i, x + 0.5 * Math.cos(a + time * 0.68), y + 0.34 * Math.sin(time * 0.96 + a), z + 0.48 * Math.sin(a + time * 0.61));
      }
      geometry.attributes.position.needsUpdate = true;
      uniforms.alpha.value = night;
      uniforms.time.value = time;
      uniforms.ratio.value = ratio;
    }
  };
}

export function populate(scene, garden) {
  const firstAnimated = scene.children.length;
  const people = makePeople(scene, garden);
  const boats = makeBoats(scene);
  const pond = fishPond(scene);
  const waterfowl = ducks(scene);
  const particles = petalsAndFireflies(scene);
  for (const child of scene.children.slice(firstAnimated)) if (child.isGroup) packParts(child);
  return {
    feed: pond.feed,
    update(time, night, ratio) {
      people(time);
      boats(time);
      pond.update(time);
      waterfowl(time);
      particles(time, night, ratio);
    }
  };
}

