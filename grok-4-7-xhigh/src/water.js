import * as THREE from 'three';
import { mesh } from './architecture.js';
import { CANAL, POND, WEST_POND, WORLD } from './layout.js';
import { createLotus } from './nature.js';
import { fbm2, mulberry32 } from './noise.js';

const WATER_VERT = `
uniform float uTime;
varying vec3 vWorld;
varying vec3 vNormalW;
varying vec2 vUv;
varying float vWave;
varying float vEdge;

float wave(vec2 p, float t) {
  return
    sin(p.x * 1.55 + t * 1.15) * 0.022 +
    cos(p.y * 1.35 + t * 0.92) * 0.018 +
    sin((p.x * 0.7 + p.y) * 2.6 + t * 1.55) * 0.01 +
    sin(p.x * 4.2 - p.y * 3.1 + t * 2.1) * 0.006;
}

void main() {
  vUv = uv;
  vec3 p = position;
  float w = wave(p.xz, uTime);
  p.y += w;
  vWave = w;
  vEdge = min(uv.x, min(uv.y, min(1.0 - uv.x, 1.0 - uv.y)));
  float dx = wave(p.xz + vec2(0.08, 0.0), uTime) - w;
  float dz = wave(p.xz + vec2(0.0, 0.08), uTime) - w;
  vec3 n = normalize(vec3(-dx * 7.5, 1.0, -dz * 7.5));
  vec4 world = modelMatrix * vec4(p, 1.0);
  vWorld = world.xyz;
  vNormalW = normalize(mat3(modelMatrix) * n);
  gl_Position = projectionMatrix * viewMatrix * world;
}
`;

const WATER_FRAG = `
uniform vec3 uDeep;
uniform vec3 uShallow;
uniform vec3 uSky;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uNight;
uniform float uTime;
uniform float uFoamMode;
varying vec3 vWorld;
varying vec3 vNormalW;
varying vec2 vUv;
varying float vWave;
varying float vEdge;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

void main() {
  vec3 N = normalize(vNormalW);
  float n1 = noise(vWorld.xz * 2.4 + vec2(uTime * 0.18, -uTime * 0.12));
  float n2 = noise(vWorld.xz * 5.6 - vec2(uTime * 0.22, uTime * 0.16));
  N = normalize(N + vec3((n1 - 0.5) * 0.18, 0.0, (n2 - 0.5) * 0.18));

  vec3 V = normalize(cameraPosition - vWorld);
  float ndotv = max(dot(N, V), 0.0);
  float fres = pow(1.0 - ndotv, 3.2);

  float depthMix = 0.28 + n1 * 0.22 + vWave * 3.0;
  vec3 col = mix(uDeep, uShallow, clamp(depthMix, 0.0, 1.0));
  vec3 sky = mix(uSky, uSunColor, 0.18);
  col = mix(col, sky, fres * 0.4);

  vec3 H = normalize(normalize(uSunDir) + V);
  float spec = pow(max(dot(N, H), 0.0), 140.0);
  col += uSunColor * spec * (1.15 - uNight * 0.55);

  float glitter = pow(max(0.0, noise(vWorld.xz * 18.0 + uTime * 0.7) - 0.72), 2.0);
  col += vec3(0.85, 0.92, 0.88) * glitter * 0.22 * (1.0 - uNight * 0.7);

  float radial = length(vUv - 0.5) * 2.0;
  float ribbon = 1.0 - smoothstep(0.0, 0.18, vEdge);
  float edge = mix(smoothstep(0.78, 0.98, radial), ribbon, uFoamMode);
  float foamNoise = noise(vWorld.xz * 7.0 + uTime * 0.25);
  col = mix(col, vec3(0.78, 0.86, 0.8), edge * foamNoise * 0.35);

  float lanternKiss = uNight * (0.08 + 0.06 * sin(uTime * 1.4 + vWorld.x));
  col += vec3(0.55, 0.28, 0.1) * lanternKiss;
  col *= mix(1.0, 0.42, uNight);

  gl_FragColor = vec4(col, 0.88);
}
`;

export function createWaterMaterial(foamMode = 0) {
  return new THREE.ShaderMaterial({
    transparent: true,
    uniforms: {
      uTime: { value: 0 },
      uDeep: { value: new THREE.Color('#0a3334') },
      uShallow: { value: new THREE.Color('#1a635c') },
      uSky: { value: new THREE.Color('#c9d7d4') },
      uSunDir: { value: new THREE.Vector3(0.4, 0.8, 0.3) },
      uSunColor: { value: new THREE.Color('#ffd2a0') },
      uNight: { value: 0 },
      uFoamMode: { value: foamMode }
    },
    vertexShader: WATER_VERT,
    fragmentShader: WATER_FRAG
  });
}

function ellipseWater(rx, rz, mat, seed = 1) {
  const geo = new THREE.CircleGeometry(1, 96);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const r = Math.hypot(x, z);
    if (r < 0.001) continue;
    const n = fbm2(x * 1.6 + seed, z * 1.6 - seed, 3);
    const k = 0.9 + n * 0.16;
    pos.setXYZ(i, x * k, 0, z * k);
  }
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, mat);
  m.scale.set(rx, 1, rz);
  m.receiveShadow = true;
  return m;
}

function canalRibbon(mat) {
  const curve = new THREE.CatmullRomCurve3(CANAL.map((p) => new THREE.Vector3(p.x, 0, p.z)));
  const samples = 96;
  const positions = [];
  const uvs = [];
  const indices = [];
  const width = 1.32;
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const p = curve.getPointAt(t);
    const tan = curve.getTangentAt(t);
    const nx = -tan.z;
    const nz = tan.x;
    positions.push(p.x + nx * width, 0, p.z + nz * width);
    positions.push(p.x - nx * width, 0, p.z - nz * width);
    uvs.push(0, t, 1, t);
    if (i < samples) {
      const a = i * 2;
      indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return new THREE.Mesh(geo, mat);
}

export function createKoi(colorA, colorB) {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({
    color: colorA,
    roughness: 0.28,
    metalness: 0.12
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: colorB,
    roughness: 0.32,
    metalness: 0.08
  });
  const body = mesh(new THREE.SphereGeometry(0.12, 12, 10), bodyMat, false, false);
  body.scale.set(1.85, 0.62, 0.78);
  const belly = mesh(new THREE.SphereGeometry(0.08, 10, 8), accentMat, false, false);
  belly.scale.set(1.4, 0.45, 0.7);
  belly.position.y = -0.03;
  const head = mesh(new THREE.SphereGeometry(0.075, 10, 8), accentMat, false, false);
  head.position.x = 0.16;
  head.scale.set(1.1, 0.85, 0.9);
  const tail = mesh(new THREE.ConeGeometry(0.09, 0.2, 7), bodyMat, false, false);
  tail.rotation.z = Math.PI / 2;
  tail.position.x = -0.24;
  tail.scale.set(1, 0.28, 1.45);
  const finL = mesh(new THREE.CircleGeometry(0.06, 8), accentMat, false, false);
  finL.position.set(0.02, 0.0, 0.08);
  finL.rotation.set(0.8, 0.4, 0.2);
  const finR = finL.clone();
  finR.position.z *= -1;
  finR.rotation.x *= -1;
  const eyeL = mesh(new THREE.SphereGeometry(0.012, 6, 4), new THREE.MeshStandardMaterial({ color: 0x1a1410 }), false, false);
  eyeL.position.set(0.2, 0.03, 0.04);
  const eyeR = eyeL.clone();
  eyeR.position.z *= -1;
  g.add(body, belly, head, tail, finL, finR, eyeL, eyeR);
  g.userData.tail = tail;
  g.scale.setScalar(1.15);
  return g;
}

function createDuck(color = 0xf4efe4) {
  const g = new THREE.Group();
  const body = mesh(new THREE.SphereGeometry(0.11, 10, 8), new THREE.MeshStandardMaterial({ color, roughness: 0.55 }), false, false);
  body.scale.set(1.35, 0.85, 0.9);
  const head = mesh(new THREE.SphereGeometry(0.06, 8, 6), new THREE.MeshStandardMaterial({ color: 0x2f6b45, roughness: 0.5 }), false, false);
  head.position.set(0.12, 0.08, 0);
  const beak = mesh(new THREE.ConeGeometry(0.02, 0.06, 6), new THREE.MeshStandardMaterial({ color: 0xd4892a }), false, false);
  beak.rotation.z = -Math.PI / 2;
  beak.position.set(0.18, 0.07, 0);
  g.add(body, head, beak);
  return g;
}

export function createWaterWorld(mats) {
  const group = new THREE.Group();
  const pondMat = createWaterMaterial(0);
  const canalMat = createWaterMaterial(1);
  const pond = ellipseWater(POND.rx, POND.rz, pondMat, 1.7);
  pond.position.set(POND.x, WORLD.waterY, POND.z);
  const west = ellipseWater(WEST_POND.rx, WEST_POND.rz, pondMat, 4.2);
  west.position.set(WEST_POND.x, WORLD.waterY, WEST_POND.z);
  const canal = canalRibbon(canalMat);
  canal.position.y = WORLD.waterY;
  group.add(pond, west, canal);

  const lotuses = [];
  const rand = mulberry32(21);
  for (let i = 0; i < 22; i++) {
    const a = rand() * Math.PI * 2;
    const r = 0.22 + rand() * 0.68;
    const lotus = createLotus(mats, rand() > 0.32);
    lotus.position.set(
      POND.x + Math.cos(a) * POND.rx * r,
      WORLD.waterY + 0.02,
      POND.z + Math.sin(a) * POND.rz * r
    );
    lotus.scale.setScalar(0.7 + rand() * 0.45);
    group.add(lotus);
    lotuses.push(lotus);
  }
  for (let i = 0; i < 8; i++) {
    const a = rand() * Math.PI * 2;
    const r = 0.2 + rand() * 0.55;
    const lotus = createLotus(mats, rand() > 0.4);
    lotus.position.set(
      WEST_POND.x + Math.cos(a) * WEST_POND.rx * r,
      WORLD.waterY + 0.02,
      WEST_POND.z + Math.sin(a) * WEST_POND.rz * r
    );
    lotus.scale.setScalar(0.65 + rand() * 0.3);
    group.add(lotus);
    lotuses.push(lotus);
  }

  const koi = [];
  const palette = [
    [0xf08a2a, 0xf4efe4],
    [0xf4efe4, 0xe24b32],
    [0xe2b13a, 0xf08a2a],
    [0xf2d2a2, 0xc4452d],
    [0xffffff, 0xf08a2a],
    [0x2c2a28, 0xf4efe4]
  ];
  for (let i = 0; i < 22; i++) {
    const [a, b] = palette[i % palette.length];
    const fish = createKoi(a, b);
    fish.userData.angle = rand() * Math.PI * 2;
    fish.userData.radius = 0.22 + rand() * 0.62;
    fish.userData.speed = 0.22 + rand() * 0.38;
    fish.userData.phase = rand() * 10;
    fish.userData.pond = i < 16 ? POND : WEST_POND;
    group.add(fish);
    koi.push(fish);
  }

  const ducks = [];
  for (let i = 0; i < 4; i++) {
    const duck = createDuck(i % 2 ? 0xf4efe4 : 0xd8c4a0);
    duck.userData.angle = rand() * Math.PI * 2;
    duck.userData.radius = 0.45 + rand() * 0.25;
    duck.userData.speed = 0.08 + rand() * 0.06;
    duck.userData.phase = rand() * 8;
    duck.userData.pond = POND;
    group.add(duck);
    ducks.push(duck);
  }

  return { group, mat: pondMat, canalMat, lotuses, koi, ducks };
}

export function updateWater(water, time, mood) {
  for (const mat of [water.mat, water.canalMat]) {
    mat.uniforms.uTime.value = time;
    mat.uniforms.uNight.value = mood.night;
    mat.uniforms.uSunDir.value.copy(mood.sunDir);
    mat.uniforms.uSunColor.value.copy(mood.sunColor);
    mat.uniforms.uSky.value.copy(mood.horizon);
  }

  for (const lotus of water.lotuses) {
    lotus.position.y = WORLD.waterY + 0.02 + Math.sin(time * 1.4 + lotus.position.x) * 0.018;
    lotus.rotation.y += 0.0012;
  }

  for (const fish of water.koi) {
    const pond = fish.userData.pond;
    fish.userData.angle += fish.userData.speed * 0.016;
    const a = fish.userData.angle;
    const wobble = Math.sin(time * 1.7 + fish.userData.phase) * 0.08;
    const r = fish.userData.radius + wobble;
    const x = pond.x + Math.cos(a) * pond.rx * r;
    const z = pond.z + Math.sin(a * 1.05) * pond.rz * r;
    const y = WORLD.waterY - 0.05 + Math.sin(time * 2.2 + fish.userData.phase) * 0.025;
    const jump = Math.sin(time * 0.35 + fish.userData.phase * 3.0);
    const leaping = jump > 0.985;
    fish.position.set(x, leaping ? y + (jump - 0.985) * 18 : y, z);
    fish.rotation.y = -a + Math.PI / 2;
    fish.rotation.z = leaping ? -0.6 : Math.sin(time * 6 + fish.userData.phase) * 0.08;
    fish.userData.tail.rotation.y = Math.sin(time * 10 + fish.userData.phase) * 0.55;
  }

  for (const duck of water.ducks) {
    const pond = duck.userData.pond;
    duck.userData.angle += duck.userData.speed * 0.016;
    const a = duck.userData.angle;
    duck.position.set(
      pond.x + Math.cos(a) * pond.rx * duck.userData.radius,
      WORLD.waterY + 0.04 + Math.sin(time * 1.6 + duck.userData.phase) * 0.015,
      pond.z + Math.sin(a) * pond.rz * duck.userData.radius
    );
    duck.rotation.y = -a + Math.PI / 2;
  }
}
