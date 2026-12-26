import { T, TAU, vec, mix, rand, pick, clamp, batch, beam, curve, solid, roundedRect, mesh, palette as p } from './craft.js';
import { pavilion, pagoda, bridge, lampPost, dock, smallShrine } from './architecture.js';

const LAND = 0.35;
const WATER_X = 32.1;
const WATER_Z = 23.15;
const bank = [
  [[-15.72,-9.8],[-14.9,-10.9],[-10.4,-11.2],[-6.8,-10.95],[-3.4,-11.12],[0.10,-10.5],[0.30,-8.6],[-1.62,-6.2],[-1.67,-3.35],[-2.88,-1.46],[-3.15,0.45],[-4.5,1.45],[-7.12,1.36],[-9.18,1.88],[-10.58,3.25],[-10.47,5.65],[-9.11,7.33],[-6.55,8.16],[-4.18,7.56],[-3.51,8.46],[-3.96,10.16],[-6.07,11.02],[-10.85,11.02],[-14.65,10.77],[-15.52,9.40],[-15.69,4.7],[-15.72,0.3],[-15.65,-4.8]],
  [[3.32,-10.05],[5.1,-11.16],[9.15,-11.2],[14.12,-10.94],[15.5,-9.59],[15.7,-6.48],[15.6,-2.0],[14.12,-0.05],[11.91,0.6],[9.49,-0.36],[7.25,-0.76],[5.24,-0.55],[3.07,0.37],[1.78,0.07],[0.97,-1.75],[0.94,-4.6],[1.44,-6.97]],
  [[5.86,2.36],[8.67,3.27],[11.18,2.8],[13.7,2.18],[15.43,3.38],[15.58,6.75],[15.1,9.61],[13.25,10.94],[9.45,11.11],[5.85,10.86],[2.99,10.04],[1.50,8.56],[1.40,6.16],[2.67,4.14],[4.03,2.7]]
].map((outline) => curve(outline, true).getPoints(outline.length * 5).slice(0, -1).map(({x, z}) => [x, z]));

const paths = [
  { width: 1.35, trail: [[-3.35,-0.97],[-4.19,-0.13],[-5.85,0.14],[-7.55,0.08],[-9.18,0.65],[-11.85,2.02],[-12.13,4.6],[-11.58,7.27],[-9.4,9.28],[-6.89,9.0],[-5.43,8.95]] },
  { width: 0.84, trail: [[-12.0,2.13],[-13.25,0.88],[-13.34,-1.25],[-12.96,-3.82],[-11.51,-5.35],[-11.78,-7.93],[-10.27,-8.78],[-7.29,-8.65],[-5.44,-8.52],[-3.38,-8.0]] },
  { width: 1.28, trail: [[2.17,-0.91],[3.56,-1.44],[5.4,-2.32],[7.41,-2.27],[8.39,-2.77],[10.14,-2.3],[11.48,-1.75],[12.64,-1.00]] },
  { width: 0.86, trail: [[8.35,-2.74],[10.55,-3.73],[11.83,-5.68],[11.62,-7.68],[10.02,-9.12],[7.3,-9.4],[5.38,-8.73],[4.83,-7.2]] },
  { width: 1.13, trail: [[9.54,3.67],[9.11,4.91],[8.29,6.0],[7.38,7.0],[5.7,7.59],[3.98,7.17],[2.85,6.12]] },
  { width: 0.93, trail: [[7.31,7.11],[8.44,8.05],[10.28,8.83],[12.06,8.36],[13.21,7.54]] }
].map(({width, trail}) => ({width, line: curve(trail, false, LAND + 0.026)}));

const colors = {
  grass: [0x71814e, 0x839457, 0x646f45, 0x9c9f61, 0x778854, 0x93a265],
  gravel: [0xb4a478, 0xae9e6d, 0xbaad83, 0x9da17b, 0xcdbd95],
  rock: [0x777e6b, 0x9b9d7e, 0x8a907a, 0xa6a588, 0x6c786e],
  leaves: [0x2d5545, 0x3a684d, 0x4d7753, 0x5e8b5d, 0x6f9a65],
  moss: [0x526a48, 0x5f7950, 0x758955, 0x829360],
  plum: [0xc96f72, 0xde8987, 0xeaa19c, 0xedb3a6, 0xf2c6b3, 0xe19a91]
};

function inside(x, z, polygon) {
  let result = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [ax, az] = polygon[i], [bx, bz] = polygon[j];
    if ((az > z) !== (bz > z) && x < ((bx - ax) * (z - az)) / (bz - az) + ax) result = !result;
  }
  return result;
}

function shorelineDistance(x, z, polygon) {
  let distance = Infinity;
  for (let i = 0; i < polygon.length; i++) {
    const [ax, az] = polygon[i], [bx, bz] = polygon[(i + 1) % polygon.length];
    const dx = bx - ax, dz = bz - az;
    const t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz), 0, 1);
    distance = Math.min(distance, (x - ax - t * dx) ** 2 + (z - az - t * dz) ** 2);
  }
  return Math.sqrt(distance);
}

function makeShoreTexture() {
  const w = 160, h = 116;
  const data = new Uint8Array(w * h * 4);
  for (let row = 0; row < h; row++) {
    for (let col = 0; col < w; col++) {
      const x = ((col + 0.5) / w - 0.5) * WATER_X;
      const z = ((row + 0.5) / h - 0.5) * WATER_Z;
      const edge = Math.min(WATER_X / 2 - Math.abs(x), WATER_Z / 2 - Math.abs(z));
      const depth = Math.min(edge * 1.2, ...bank.map((polygon) => inside(x, z, polygon) ? 0 : shorelineDistance(x, z, polygon)));
      const i = (row * w + col) * 4;
      data[i] = Math.round(clamp(depth / 2.8, 0, 1) * 255);
      data[i + 3] = 255;
    }
  }
  const texture = new T.DataTexture(data, w, h);
  texture.minFilter = texture.magFilter = T.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

function water(scene) {
  const uniforms = {
    time: {value: 0},
    shoreMap: {value: makeShoreTexture()},
    extent: {value: new T.Vector2(WATER_X, WATER_Z)},
    shallow: {value: new T.Color(0x5ba58e)},
    deep: {value: new T.Color(0x236d6b)},
    bounce: {value: new T.Color(0xb8d9ac)},
    glint: {value: new T.Color(0xd3f3dd)},
    luminosity: {value: 1}
  };
  const surface = new T.ShaderMaterial({
    uniforms,
    vertexShader: [
      'varying vec3 world;',
      'void main() {',
      '  world = (modelMatrix * vec4(position, 1.0)).xyz;',
      '  gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);',
      '}'
    ].join('\n'),
    fragmentShader: [
      'varying vec3 world;',
      'uniform sampler2D shoreMap;',
      'uniform vec2 extent;',
      'uniform vec3 shallow, deep, bounce, glint;',
      'uniform float time, luminosity;',
      'void main() {',
      '  vec2 p = world.xz;',
      '  float depth = texture2D(shoreMap, p / extent + 0.5).r;',
      '  float a = sin(p.x * 1.23 + p.y * 2.1 + time * 1.28);',
      '  float b = sin(p.y * 3.73 - p.x * 0.73 - time * 0.92);',
      '  float c = sin(p.x * 3.6 + p.y * 1.48 + time * 0.75 + b * 0.6);',
      '  vec2 light = vec2(p.x * 1.72 + p.y * 0.94, p.y * 2.99 - p.x * 0.51);',
      '  float g = sin(light.x + b * 0.82 + time * 0.47) + sin(light.y + c * 0.45 - time * 0.61);',
      '  float caustic = pow(1.0 - clamp(abs(g) * 0.53, 0.0, 1.0), 8.0);',
      '  float sparkle = smoothstep(0.78, 0.98, (0.60 * a + 0.26 * b + 0.14 * c));',
      '  float ripples = smoothstep(0.84, 1.0, sin(p.y * 5.1 - p.x * 0.65 + time * 0.72 + a * 1.3));',
      '  vec3 view = normalize(cameraPosition - world);',
      '  vec3 N = normalize(vec3((0.09 * a + 0.073 * c), 1.0, (0.099 * b + 0.058 * a)));',
      '  float fresnel = pow(1.0 - max(0.0, dot(view, N)), 2.65);',
      '  vec3 col = mix(shallow, deep, smoothstep(0.04, 0.98, depth));',
      '  col *= 0.90 + 0.12 * a + 0.052 * b + 0.035 * c;',
      '  col += bounce * (caustic * (0.078 - 0.054 * depth) + ripples * 0.024 + fresnel * 0.24);',
      '  col += glint * sparkle * (0.20 + fresnel * 0.31);',
      '  float edge = (1.0 - smoothstep(0.03, 0.09, depth)) * smoothstep(0.15, 0.89, a * 0.5 + 0.5);',
      '  col += glint * edge * 0.13;',
      '  gl_FragColor = vec4(col * luminosity, 1.0);',
      '  #include <tonemapping_fragment>',
      '  #include <colorspace_fragment>',
      '}'
    ].join('\n')
  });
  const geometry = new T.ShapeGeometry(new T.Shape(roundedRect(WATER_X, WATER_Z, 0.82).map(([x,z]) => new T.Vector2(x, -z))));
  geometry.rotateX(-Math.PI / 2);
  mesh(scene, geometry, surface, 0, 0.036, 0, false);
  return uniforms;
}

function route(scene, { width, line }) {
  const detail = Math.ceil(line.getLength() * 7);
  const points = line.getSpacedPoints(detail);
  const indexes = [], vertices = [], colors = [];
  const tint = new T.Color();
  for (let i = 0; i <= detail; i++) {
    const a = points[Math.max(0, i - 1)];
    const b = points[Math.min(detail, i + 1)];
    const tangent = b.clone().sub(a).normalize();
    const center = points[i];
    for (const side of [-1, 1]) {
      const w = width * (0.46 + 0.06 * Math.sin(i * 0.41 + side));
      vertices.push(center.x - tangent.z * w * side, center.y, center.z + tangent.x * w * side);
      tint.setHex(pick([0xb5a170, 0xb2a16f, 0xad9c69, 0xbda979]));
      colors.push(tint.r, tint.g, tint.b);
    }
    if (i) indexes.push(i*2-2, i*2, i*2-1, i*2-1, i*2, i*2+1);
  }
  const geometry = new T.BufferGeometry();
  geometry.setIndex(indexes);
  geometry.setAttribute('position', new T.Float32BufferAttribute(vertices, 3));
  geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  mesh(scene, geometry, new T.MeshStandardMaterial({vertexColors: true, roughness: 0.97, side: T.DoubleSide}));
  const stones = Math.ceil(line.getLength() / 0.44);
  for (let i = 0; i < stones; i++) {
    const t = i / stones;
    const q = line.getPointAt(t);
    const heading = line.getTangentAt(t);
    const angle = Math.atan2(heading.x, heading.z);
    const shift = rand(-0.09, 0.1);
    batch('rock', pick([0xcbb688, 0xc0b080, 0xb8ae87, 0xc1b28b, 0xabaa80]), q.x + heading.z * shift, q.y + 0.032, q.z - heading.x * shift, width * rand(0.30, 0.42), rand(0.038, 0.066), rand(0.18, 0.24), 0, angle + rand(-0.18, 0.18));
  }
  return points;
}

function willowOrPine(x, z, scale = 1, plum = false, y = LAND, bend = rand(-0.45, 0.45)) {
  const s = scale;
  const tone = plum ? 0x765347 : 0x765841;
  const stem = [
    vec(x, y - 0.02, z), vec(x - bend * s * 0.6, y + 0.65 * s, z + 0.1 * s),
    vec(x + bend * s * 0.5, y + 1.4 * s, z - 0.1 * s),
    vec(x + bend * s * 1.3, y + 2.25 * s, z - 0.31 * s),
    vec(x + bend * s * 1.6, y + 2.83 * s, z - 0.3 * s)
  ];
  for (let i = 1; i < stem.length; i++) beam(stem[i - 1], stem[i], (0.33 - i * 0.048) * s, tone, 'taper');
  for (let i = 0; i < 6; i++) {
    const a = i * TAU / 6 + rand(-0.25, 0.25);
    beam(stem[0].clone().add(vec(Math.cos(a) * 0.47 * s, 0.025, Math.sin(a) * 0.47 * s)), stem[1].clone().lerp(stem[0], 0.67), 0.14 * s, tone, 'taper');
  }

  const count = plum ? 9 : 7;
  for (let i = 0; i < count; i++) {
    const angle = i * 2.36 + rand(-0.38, 0.38);
    const first = stem[i < 3 ? 2 : 3].clone();
    if (i === count - 1) first.copy(stem[4]);
    const reach = (i < 3 ? 1.30 : i === count - 1 ? 0.42 : 0.94) * s;
    const end = first.clone().add(vec(Math.cos(angle) * reach, (plum ? rand(0.31, 0.84) : rand(0.22, 0.43)) * s, Math.sin(angle) * reach));
    const joint = first.clone().lerp(end, 0.57).add(vec(0, -0.13 * s, 0));
    beam(first, joint, 0.14 * s, tone, 'taper');
    beam(joint, end, 0.105 * s, tone, 'taper');

    if (plum) {
      for (let j = 0; j < 12; j++) {
        const a = j * 2.4;
        const r = Math.sqrt(j / 12) * s * rand(0.28, 0.75);
        const q = end.clone().add(vec(Math.cos(a) * r, rand(-0.25, 0.37) * s, Math.sin(a) * r));
        const canopy = rand(0.21, 0.40) * s;
        if (j % 3 === 0) beam(joint, q, 0.037 * s, 0x8a6356, 'taper');
        batch('leaf', pick(colors.plum), q.x, q.y, q.z, canopy * 1.19, canopy * 0.83, canopy, rand(0, 1), rand(0, TAU));
        for (let k = 0; k < 3; k++) {
          batch('pebble', pick([0xf8ceb5, 0xf0b3a1, 0xf6c3ae, 0xdd8681]), q.x + rand(-0.24, 0.24) * s, q.y + rand(0.02, 0.25) * s, q.z + rand(-0.24, 0.24) * s, 0.085 * s, 0.057 * s, 0.093 * s, 0, rand(0, TAU), rand(-0.7, 0.7), 'detail');
        }
      }
    } else {
      for (let j = 0; j < 9; j++) {
        const a = j * 2.4;
        const r = Math.sqrt(j / 9) * s * rand(0.44, 0.78);
        const q = end.clone().add(vec(Math.cos(a) * r, rand(-0.12, 0.18) * s, Math.sin(a) * r));
        const canopy = rand(0.24, 0.52) * s;
        batch('leaf', pick(colors.leaves), q.x, q.y, q.z, canopy * 1.35, canopy * 0.52, canopy, rand(-0.2, 0.2), rand(0, TAU));
        batch('pebble', pick(colors.moss), q.x, q.y + canopy * 0.27, q.z, canopy * 0.81, canopy * 0.36, canopy * 0.72, 0, rand(0, TAU));
      }
    }
  }
}

function bamboo(x, z, scale, density = 8) {
  for (let i = 0; i < density; i++) {
    const s = scale * rand(0.71, 1.15);
    const origin = vec(x + rand(-0.52, 0.52) * scale, LAND, z + rand(-0.55, 0.55) * scale);
    const drift = vec(rand(-0.73, 0.73) * s, 2.8 * s, rand(-0.53, 0.53) * s);
    const tone = pick([0x6f8b41, 0x94a156, 0x80984c, 0x535f38]);
    beam(origin, origin.clone().add(drift), 0.060 * s, tone, 'taper');
    for (let j = 1; j <= 7; j++) {
      const q = origin.clone().addScaledVector(drift, j / 8);
      batch('fineRod', 0xabb875, q.x, q.y, q.z, 0.068 * s, 0.037 * s, 0.068 * s);
      if (j < 4) continue;
      const d = j % 2 ? -1 : 1;
      const end = q.clone().add(vec(rand(0.35, 0.63) * s * d, 0.23 * s, rand(-0.32, 0.32) * s));
      beam(q, end, 0.023 * s, tone, 'taper');
      for (let k = 0; k < 4; k++) {
        const at = q.clone().lerp(end, (k + 1) / 4).add(vec(0, rand(-0.06, 0.11) * s, 0));
        batch('pebble', pick(colors.leaves), at.x, at.y, at.z, 0.23 * s, 0.041 * s, 0.066 * s, rand(-0.5, 0.5), rand(-0.7, 0.7), d * rand(-0.4, 0.54));
      }
    }
  }
}

function rock(x, y, z, sx, sy, sz, moss = true) {
  const angle = rand(0, TAU);
  batch('rock', pick(colors.rock), x, y, z, sx, sy, sz, rand(-0.4, 0.4), angle, rand(-0.4, 0.4));
  if (moss) {
    batch('rock', pick(colors.moss), x + 0.09 * sx, y + sy * 0.58, z - 0.14 * sz, sx * 0.79, sy * 0.50, sz * 0.73, rand(-0.3, 0.3), angle + 0.1);
  }
}

function rockery(x, z, scale) {
  for (let i = 0; i < 20; i++) {
    const a = rand(0, TAU);
    const r = Math.sqrt(rand()) * scale * 1.58;
    const size = rand(0.23, 0.6) * scale;
    rock(x + Math.cos(a) * r, LAND + size * 0.15, z + Math.sin(a) * r * 0.65, size * rand(0.86, 1.42), size * rand(0.62, 1.18), size * rand(0.82, 1.25));
  }
  for (let i = -1; i <= 1; i++) {
    const length = (i === 0 ? 1.15 : 0.78) * scale;
    rock(x + i * 0.66 * scale, LAND + length * 0.46, z - i * 0.23, 0.55 * scale, length, 0.62 * scale);
  }
}

function reeds(x, z, scale) {
  for (let i = 0; i < 8; i++) {
    const at = vec(x + rand(-0.27, 0.27), 0.13, z + rand(-0.27, 0.27));
    const h = rand(0.27, 0.66) * scale;
    const end = at.clone().add(vec(rand(-0.25, 0.25) * h, h, rand(-0.31, 0.31) * h));
    beam(at, end, h * 0.086, pick(colors.grass), 'taper');
    if (i % 3 === 0) batch('round', 0x8b6148, end.x, end.y, end.z, 0.041 * scale, 0.099 * scale, 0.041 * scale);
  }
}

function lotus(x, z, scale, inBloom = false) {
  const y = 0.075 + rand(0, 0.025);
  batch('pad', pick([0x548b61, 0x73995d, 0x40794f, 0x87a363]), x, y, z, scale, 0.037, scale * rand(0.87, 1.13), rand(-0.14, 0.14), rand(0, TAU));
  if (inBloom) {
    for (let i = 0; i < 9; i++) {
      const a = i * TAU / 9;
      const r = scale * 0.16;
      batch('round', pick(colors.plum), x + Math.cos(a) * r, y + 0.1, z + Math.sin(a) * r, scale * 0.097, scale * 0.14, scale * 0.082, Math.sin(a) * 0.47, 0, -Math.cos(a) * 0.47);
    }
    batch('round', 0xf4c374, x, y + scale * 0.22, z, scale * 0.082, scale * 0.078, scale * 0.082);
  }
}

function stoneLantern(x, z, size = 1) {
  const s = size;
  const c = 0xb1a689;
  batch('box', c, x, LAND + 0.05 * s, z, 0.53 * s, 0.10 * s, 0.53 * s);
  batch('rod', c, x, LAND + 0.29 * s, z, 0.22 * s, 0.50 * s, 0.22 * s);
  batch('box', c, x, LAND + 0.53 * s, z, 0.43 * s, 0.12 * s, 0.43 * s);
  batch('box', 0xefa064, x, LAND + 0.66 * s, z, 0.26 * s, 0.17 * s, 0.26 * s, 0, 0, 0, 'glow');
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) batch('box', c, x + sx * 0.16 * s, LAND + 0.67 * s, z + sz * 0.16 * s, 0.081 * s, 0.24 * s, 0.081 * s);
  batch('cone', c, x, LAND + 0.85 * s, z, 0.67 * s, 0.24 * s, 0.67 * s, 0, Math.PI / 8);
  batch('round', c, x, LAND + 1.00 * s, z, 0.085 * s, 0.102 * s, 0.085 * s);
}

function makeGround(scene) {
  const tray = roundedRect(33.6, 24.65, 1.47);
  solid(scene, tray, -1.50, 0.20, 0x53372c, 0x412f28, 0.12);
  solid(scene, roundedRect(33.30, 24.35, 1.26), -1.27, 0.07, 0xb6804e, 0xb6804e, 0.028);
  solid(scene, roundedRect(33.18, 24.23, 1.24), -1.18, 0.91, 0x69513c, 0x5a4235, 0.14);
  solid(scene, roundedRect(33.09, 24.11, 1.17), -0.27, 0.09, 0xc18c59, 0xc08c59, 0.035);
  solid(scene, roundedRect(33.10, 24.10, 1.19), -0.18, 0.14, 0x7f7150, 0x765941, 0.07);

  for (let x = -14.6; x < 15; x += 0.83) {
    const shade = pick([0x604336, 0x70503d, 0x78553d]);
    for (const side of [-1, 1]) {
      batch('box', shade, x, -0.77, side * 12.151, 0.75, 0.42, 0.028);
    }
  }
  for (let z = -10.50; z <= 10.5; z += 0.78) {
    const shade = pick([0x674638, 0x73503c, 0x7c5a41]);
    for (const side of [-1, 1]) batch('box', shade, side * 16.621, -0.77, z, 0.028, 0.42, 0.72);
  }

  for (const [i, polygon] of bank.entries()) {
    solid(scene, polygon, -0.038, 0.18, 0x9b9162, 0x8c7852, 0.087);
    const top = [0x84955c, 0x8b995f, 0x89965d][i];
    solid(scene, polygon, 0.151, 0.16, top, 0x777b50, 0.041);
    for (let j = 0; j < polygon.length; j += 2) {
      const [x,z] = polygon[j];
      if (rand() > 0.69) continue;
      const size = rand(0.15, 0.41);
      rock(x, rand(0.15, 0.24), z, size, size * rand(0.45, 0.77), size * rand(0.7, 1.1), rand() > 0.48);
      if (j % 6 === 0 && rand() > 0.70) reeds(x, z, rand(0.59, 0.96));
    }
  }
}

export function makeGarden(scene) {
  makeGround(scene);
  const waterUniforms = water(scene);
  const pathSamples = paths.flatMap((path) => route(scene, path).filter((_, i) => i % 3 === 0));

  for (let i = 0; i < 2650; i++) {
    const x = rand(-15.25, 15.25), z = rand(-10.65, 10.78);
    if (!bank.some((polygon) => inside(x, z, polygon))) continue;
    if (pathSamples.some((q) => (x - q.x) ** 2 + (z - q.z) ** 2 < 0.43)) continue;
    const shade = pick(colors.grass);
    const size = rand(0.023, 0.23);
    batch('pebble', shade, x, LAND + rand(0, 0.015), z, size * rand(1.2, 2.9), size * 0.25, size * rand(0.58, 1.8), 0, rand(0, TAU), 0, 'detail');
    if (i % 3 === 0) {
      for (let j = 0; j < 3; j++) {
        const h = rand(0.09, 0.25);
        batch('cone', shade, x + rand(-0.11, 0.11), LAND + h * 0.45, z + rand(-0.1, 0.1), 0.062, h, 0.045, rand(-0.53, 0.53), rand(0, TAU), rand(-0.55, 0.55), 'detail');
      }
    }
  }

  const mainFloor = pavilion(scene, -7.45, LAND, -4.72, 1.18, true);
  pagoda(scene, 8.52, LAND, -5.45);
  const teaFloor = pavilion(scene, 8.02, LAND, 5.54, 0.68);
  smallShrine(scene, -12.21, LAND, 7.98);
  smallShrine(scene, 4.86, LAND, -8.32);
  const moonBridge = bridge([-3.71,-1.06], [2.07,-0.99], {rise: 1.16, width: 1.54, ends: 0.39});
  bridge([10.08,-0.76], [9.55,4.05], {rise: 0.83, width: 1.11, ends: 0.38, red: false});
  dock(3.12, 0.31, 5.42);
  dock(-5.36, 0.32, 8.02, Math.PI / 2);
  dock(12.51, 0.36, 0.18, Math.PI / 2);

  const trees = [
    [-12.1,-7.1,1.07,true],[-10.0,-9.57,0.71,false],[-4.21,-8.96,0.79,false],[-1.87,-8.63,0.64,true],
    [-13.27,0.38,1.06,true],[-14.01,5.72,0.78,false],[-10.17,9.60,0.69,true],[-6.48,9.83,0.77,false],
    [-14.18,-2.7,0.75,false],[-4.05,-3.39,0.54,true],[-12.94,8.95,0.57,false],
    [5.12,-5.91,0.83,false],[6.23,-9.68,0.69,true],[12.55,-8.68,1.04,true],[13.58,-4.56,0.87,false],
    [12.70,-0.75,0.63,false],[4.62,-1.73,0.57,true],[13.16,5.98,1.04,true],[11.49,9.23,0.80,false],
    [6.47,9.07,0.63,true],[4.34,7.96,0.50,false],[14.12,8.3,0.61,true]
  ];
  for (const [x,z,scale,plum] of trees) willowOrPine(x,z,scale,plum);
  for (const [x,z,scale,density] of [[-14.3,-7.45,1.00,10],[-14.4,3.4,0.79,8],[-5.1,-10.3,0.71,6],[-12.6,9.64,0.70,8],[13.67,-8.1,0.94,11],[5.53,-8.0,0.70,7],[12.1,5.06,0.66,8],[14.02,4.42,0.80,10],[5.9,3.7,0.55,7]]) {
    bamboo(x,z,scale,density);
  }
  for (const [x,z,s] of [[-13.7,-9.3,1.08],[-13.66,-4.6,0.77],[-12.28,5.4,0.70],[-8.24,9.52,0.66],[-3.08,-6.67,0.57],[12.41,-9.04,1.07],[13.47,-4.12,0.73],[4.3,-6.95,0.69],[13.21,8.45,0.88],[5.51,9.2,0.70],[3.72,4.12,0.48]]) {
    rockery(x,z,s);
  }

  for (const [x,z] of [[-4.39,-0.57],[2.72,-0.37],[-10.89,2.06],[-11.44,6.59],[-7.03,8.47],[7.15,-2.12],[11.58,-1.28],[7.03,6.75],[10.26,4.05],[4.17,6.08]]) lampPost(x, LAND, z);
  for (const [x,z,s] of [[-11.03,-3.07,1.3],[-4.1,-7.57,0.76],[-10.52,3.67,0.9],[-8.6,7.93,1.02],[-12.69,7.01,0.95],[4.01,-3.64,0.9],[10.50,-8.21,1.15],[10.88,5.51,0.95],[7.0,8.21,1.15]]) stoneLantern(x,z,s);

  for (const [x,z,n] of [[-9.15,2.6,12],[-7.7,6.7,15],[-5.08,5.78,10],[-9.48,5.31,11],[-2.18,-7.68,9],[2.96,1.67,11],[11.39,1.89,12],[1.0,8.51,9],[-2.1,10.0,10]]) {
    for (let i = 0; i < n; i++) {
      const xx = x + rand(-0.85, 0.85), zz = z + rand(-0.72, 0.72);
      if (!bank.some((polygon) => inside(xx, zz, polygon))) lotus(xx,zz,rand(0.22, 0.66),i % 4 === 0);
    }
  }

  // Karesansui-style raked gravel and viewing stones near the pagoda.
  const gravelX = 12.75, gravelZ = -6.70;
  batch('rock', 0xc8b78c, gravelX, LAND + 0.017, gravelZ, 1.61, 0.072, 1.04, 0, -0.18);
  for (let row = 0; row < 5; row++) {
    const radius = 0.39 + row * 0.16;
    for (let i = 1; i <= 24; i++) {
      const a = (i - 1) * TAU / 24, b = i * TAU / 24;
      const point = (angle) => vec(gravelX + Math.cos(angle) * radius * 1.36, LAND + 0.088, gravelZ + Math.sin(angle) * radius * 0.84);
      beam(point(a), point(b), 0.028, 0xa99d7b);
    }
  }
  rock(gravelX - 0.31, LAND + 0.20, gravelZ - 0.09, 0.43, 0.38, 0.29);
  rock(gravelX + 0.28, LAND + 0.11, gravelZ + 0.18, 0.27, 0.23, 0.23);
  for (let i = 0; i < 45; i++) {
    const x = -13.6 + rand(0, 3.3), z = 7.6 + rand(0, 2.0);
    batch('pebble', pick(colors.gravel), x, LAND + 0.043, z, 0.06, 0.052, 0.047);
  }

  return { waterUniforms, mainFloor, teaFloor, moonBridge, paths: paths.map((path) => path.line) };
}

