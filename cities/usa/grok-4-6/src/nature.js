import * as THREE from 'three';
import { GEO, box, mesh, cyl, group, hash } from './utils.js';

export function createPlinth(mats, tex) {
  const g = group();
  g.add(box(mats.woodDark, 78, 2.2, 68, 0, -1.15, 2));
  g.add(box(mats.wood, 79.2, 0.22, 69.2, 0, -0.02, 2));
  g.add(box(mats.brass, 78.4, 0.06, 68.4, 0, 0.1, 2));
  const plate = mesh(GEO.plane, mats.plaque, 0, -0.55, 36.15, 7.2, 4.6, 1);
  plate.castShadow = false;
  g.add(plate);
  g.add(box(mats.gold, 0.08, 0.7, 0.08, 0, 0.55, -30.6));
  g.add(box(mats.gold, 0.28, 0.08, 0.08, 0, 0.95, -30.6));
  g.add(box(mats.gold, 0.08, 0.28, 0.08, 0, 0.85, -30.6));
  const rim = box(mats.gold, 7.5, 4.9, 0.08, 0, -0.55, 36.12);
  rim.castShadow = false;
  g.add(rim);
  return g;
}

export function createGround(mats) {
  const g = group();
  g.add(box(mats.cobble, 72, 0.08, 44, 0, -0.02, -4));
  g.add(box(mats.dirt, 72, 0.2, 8, 0, -0.18, 22.5));
  g.add(box(mats.stone, 70, 0.18, 2.2, 0, 0.02, 19.2));
  g.add(box(mats.wood, 48, 0.12, 2.6, 2, 0.08, 20.6));

  const canal = box(mats.cobble, 7.5, 0.09, 52, -24.2, 0.0, -2);
  g.add(canal);
  for (let z = -24; z < 22; z += 2.4) {
    g.add(box(mats.iron, 0.08, 0.04, 2.2, -25.1, 0.08, z));
    g.add(box(mats.iron, 0.08, 0.04, 2.2, -23.3, 0.08, z));
    g.add(box(mats.iron, 1.85, 0.03, 0.08, -24.2, 0.07, z));
  }

  g.add(box(mats.dirt, 72, 0.4, 1.2, 0, -0.2, -29.5));
  g.add(box(mats.grass, 20, 0.1, 4, -8, 0.02, -26));
  return g;
}

export function createRiver(mats) {
  const g = group();
  const water = mesh(GEO.box, mats.water, 2, -0.35, 27.5, 74, 0.5, 14);
  water.receiveShadow = true;
  water.castShadow = false;
  water.userData.river = true;
  g.add(water);

  for (let i = 0; i < 9; i++) {
    const x = -28 + i * 7.2;
    g.add(cyl(mats.woodDark, 0.12, 0.14, 1.4, x, 0.2, 21.4));
    g.add(mesh(GEO.torus, mats.woodDark, x, 0.55, 21.4, 0.16, 0.16, 0.16));
  }

  const shader = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uDeep: { value: new THREE.Color(0x4a5334) },
      uShallow: { value: new THREE.Color(0x8a8a55) },
      uSun: { value: new THREE.Color(0xffd4a0) },
      uNight: { value: 0 }
    },
    vertexShader: `
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vPos;
      void main() {
        vUv = uv;
        vec3 p = position;
        p.y += sin(p.x * 0.35 + uTime * 0.8) * 0.05 + sin(p.z * 0.5 + uTime * 1.1) * 0.04;
        vPos = p;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uDeep;
      uniform vec3 uShallow;
      uniform vec3 uSun;
      uniform float uTime;
      uniform float uNight;
      varying vec2 vUv;
      varying vec3 vPos;
      void main() {
        float w = 0.5 + 0.5 * sin(vPos.x * 0.45 + uTime * 0.7) * sin(vPos.z * 0.32 + uTime * 0.9);
        vec3 col = mix(uDeep, uShallow, w);
        float spark = pow(max(0.0, sin(vPos.x * 2.4 + uTime) * sin(vPos.z * 1.8 - uTime * 0.6)), 12.0);
        col += uSun * spark * (0.35 - uNight * 0.25);
        col = mix(col, vec3(0.08, 0.1, 0.16), uNight * 0.55);
        gl_FragColor = vec4(col, 0.94);
      }
    `,
    transparent: true,
    toneMapped: true
  });
  water.material = shader;
  g.userData.waterMat = shader;

  return g;
}

function oakCanopy(mats, seed, sway) {
  const g = group();
  const n = 28;
  for (let i = 0; i < n; i++) {
    const a = hash(seed, i) * Math.PI * 2;
    const r = 0.6 + hash(seed, i + 3) * 1.8;
    const y = 0.2 + hash(seed, i + 7) * 1.4;
    const s = 0.55 + hash(seed, i + 11) * 0.7;
    const leaf = mesh(
      GEO.sphereLo,
      hash(seed, i) > 0.5 ? mats.leaf : mats.leafDark,
      Math.cos(a) * r,
      y,
      Math.sin(a) * r * 0.85,
      s * 1.2,
      s * 0.75,
      s * 1.1
    );
    g.add(leaf);
  }
  for (let i = 0; i < 9; i++) {
    const a = hash(seed, i + 40) * Math.PI * 2;
    const moss = mesh(
      GEO.sphereLo,
      mats.moss,
      Math.cos(a) * 1.1,
      -0.4 - hash(seed, i) * 0.9,
      Math.sin(a) * 1.1,
      0.08,
      0.7 + hash(seed, i) * 0.5,
      0.08
    );
    moss.castShadow = false;
    g.add(moss);
    sway.push(moss);
  }
  return g;
}

export function createLiveOak(mats, x, z, seed, sway) {
  const g = group(x, 0, z);
  g.add(cyl(mats.trunk, 0.28, 0.38, 1.6, 0, 0.8, 0));
  g.add(cyl(mats.trunk, 0.16, 0.22, 1.4, 0.35, 1.9, 0.1, 0, 0.6));
  g.add(cyl(mats.trunk, 0.14, 0.18, 1.2, -0.4, 1.85, -0.15, 0, -0.5));
  g.add(cyl(mats.trunk, 0.12, 0.14, 1.1, 0.1, 2.2, 0.45, 0.5, 0));
  const canopy = oakCanopy(mats, seed, sway);
  canopy.position.y = 2.8;
  g.add(canopy);
  sway.push(canopy);
  return g;
}

export function createPalm(mats, x, z, sway) {
  const g = group(x, 0, z);
  g.add(cyl(mats.palm, 0.12, 0.18, 3.2, 0, 1.6, 0));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const frond = mesh(GEO.sphereLo, mats.leaf, Math.cos(a) * 0.7, 3.25, Math.sin(a) * 0.7, 0.7, 0.08, 0.22);
    frond.rotation.y = -a;
    frond.rotation.z = 0.35;
    g.add(frond);
    sway.push(frond);
  }
  g.add(mesh(GEO.sphereLo, mats.leafDark, 0, 3.3, 0, 0.28, 0.2, 0.28));
  return g;
}

export function createBanana(mats, x, z, sway) {
  const g = group(x, 0, z);
  g.add(cyl(mats.palm, 0.1, 0.14, 1.1, 0, 0.55, 0));
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const leaf = mesh(GEO.box, mats.leaf, Math.cos(a) * 0.3, 1.15, Math.sin(a) * 0.3, 0.08, 1.1, 0.35);
    leaf.rotation.z = Math.cos(a) * 0.5;
    leaf.rotation.x = Math.sin(a) * 0.3;
    g.add(leaf);
    sway.push(leaf);
  }
  return g;
}

export function createVegetation(mats) {
  const g = group();
  const sway = [];
  const oaks = [
    [-6.5, -4.2, 1],
    [6.8, -3.8, 2],
    [-7.2, 3.6, 3],
    [6.5, 4.1, 4],
    [-14.5, -20, 5],
    [16, -21, 6],
    [24, 10, 7],
    [-31, -8, 8]
  ];
  oaks.forEach(([x, z, s]) => g.add(createLiveOak(mats, x, z, s, sway)));

  [
    [-5.2, -7.6], [5.4, -7.5], [-5.4, 5.8], [5.5, 5.9],
    [-2.2, 18.4], [3.4, 18.5], [10.5, 18.2], [-12, 18],
    [0.2, -12.5]
  ].forEach(([x, z]) => g.add(createPalm(mats, x, z, sway)));

  [
    [21.2, -6.5], [22.8, -4.2], [20.4, -3.4],
    [-16.5, -26], [26, -8]
  ].forEach(([x, z]) => g.add(createBanana(mats, x, z, sway)));

  for (let i = 0; i < 18; i++) {
    const x = -32 + hash(i, 1) * 64;
    const z = -26 + hash(i, 2) * 20;
    if (Math.abs(x) < 12 && Math.abs(z + 2) < 10) continue;
    const bush = mesh(GEO.sphereLo, mats.leafDark, x, 0.35, z, 0.5 + hash(i) * 0.4, 0.4, 0.5 + hash(i, 3) * 0.3);
    g.add(bush);
  }

  return { group: g, sway };
}

export function createSky() {
  const uniforms = {
    uTop: { value: new THREE.Color(0x4a6ea8) },
    uHorizon: { value: new THREE.Color(0xf3b36a) },
    uBottom: { value: new THREE.Color(0xc9895a) },
    uTime: { value: 0 }
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.BackSide,
    depthWrite: false,
    vertexShader: `
      varying vec3 vPos;
      void main() {
        vPos = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uTop;
      uniform vec3 uHorizon;
      uniform vec3 uBottom;
      varying vec3 vPos;
      void main() {
        float h = normalize(vPos).y;
        vec3 col = mix(uHorizon, uTop, smoothstep(0.0, 0.85, h));
        col = mix(uBottom, col, smoothstep(-0.2, 0.15, h));
        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(180, 24, 16), mat);
  sky.userData.uniforms = uniforms;
  return sky;
}

export function createClouds(mats) {
  const g = group();
  g.position.y = 38;
  for (let i = 0; i < 10; i++) {
    const c = group(-40 + i * 9, hash(i, 2) * 6, -30 + hash(i, 4) * 50);
    const puffs = 3 + (i % 3);
    for (let j = 0; j < puffs; j++) {
      const p = mesh(
        GEO.sphereLo,
        shareCloud(),
        j * 1.6 - 1,
        hash(i, j) * 0.8,
        (hash(i, j + 2) - 0.5) * 1.4,
        2.2 + hash(j, i) * 1.8,
        1.1 + hash(j, 3) * 0.6,
        1.6
      );
      p.castShadow = false;
      p.receiveShadow = false;
      c.add(p);
    }
    c.userData.drift = 0.15 + hash(i) * 0.2;
    g.add(c);
  }
  return g;
}

function shareCloud() {
  if (!shareCloud.m) {
    shareCloud.m = new THREE.MeshStandardMaterial({
      color: 0xfff2dc,
      roughness: 1,
      transparent: true,
      opacity: 0.55,
      depthWrite: false
    });
  }
  return shareCloud.m;
}

export function createParticles(tex) {
  const glow = tex.glow;
  const fireflies = makePoints(40, glow, 0xffe08a, 1.8);
  const pollen = makePoints(80, glow, 0xf4ead6, 0.9);
  const steam = makePoints(24, glow, 0xf6f1e6, 1.2);
  const notes = makePoints(12, glow, 0x111111, 1.4);
  fireflies.userData.kind = 'fireflies';
  pollen.userData.kind = 'pollen';
  steam.userData.kind = 'steam';
  notes.userData.kind = 'notes';
  return { fireflies, pollen, steam, notes };
}

function makePoints(count, map, color, size) {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(count * 3);
  const ph = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (hash(i, 1) - 0.5) * 50;
    pos[i * 3 + 1] = hash(i, 2) * 8;
    pos[i * 3 + 2] = (hash(i, 3) - 0.5) * 40;
    ph[i] = hash(i, 4) * Math.PI * 2;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('phase', new THREE.BufferAttribute(ph, 1));
  const mat = new THREE.PointsMaterial({
    map,
    color,
    size,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    opacity: 0.7
  });
  return new THREE.Points(geo, mat);
}
