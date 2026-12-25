import * as THREE from 'three';
import {
  createPavilion,
  createMoonGate,
  createGardenWall,
  createArchBridge,
  createZigzagBridge,
  createCoveredCorridor,
  createPath,
  createStoneLantern,
  createHangingLantern,
  createIncenseBurner,
  createPagoda,
  createWaterPavilion,
  mesh
} from './architecture.js';
import { createMaterials } from './materials.js';
import { createTextures } from './textures.js';
import { createTerrain, createTable, scatterGarden } from './nature.js';
import { createWaterWorld, updateWater } from './water.js';
import { createLife, updateLife } from './life.js';
import { groundHeight, WORLD } from './layout.js';

const SKY_VERT = `
varying vec3 vWorld;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`;

const SKY_FRAG = `
uniform vec3 uTop;
uniform vec3 uHorizon;
uniform vec3 uBottom;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uNight;
varying vec3 vWorld;
void main() {
  vec3 dir = normalize(vWorld);
  float h = dir.y * 0.5 + 0.5;
  vec3 col = mix(uHorizon, uTop, smoothstep(0.45, 0.95, h));
  col = mix(uBottom, col, smoothstep(0.0, 0.5, h));
  float sun = pow(max(dot(dir, normalize(uSunDir)), 0.0), 180.0);
  col += uSunColor * sun * 1.4;
  float glow = pow(max(dot(dir, normalize(uSunDir)), 0.0), 8.0);
  col += uSunColor * glow * 0.18;
  if (uNight > 0.2) {
    float stars = step(0.995, fract(sin(dot(dir.xz, vec2(12.9898, 78.233))) * 43758.5453));
    col += vec3(stars) * uNight * smoothstep(0.1, 0.6, dir.y);
    vec3 moonDir = normalize(vec3(-0.35, 0.72, -0.4));
    float moon = pow(max(dot(dir, moonDir), 0.0), 420.0);
    float moonGlow = pow(max(dot(dir, moonDir), 0.0), 12.0);
    col += vec3(0.92, 0.9, 0.78) * moon * uNight * 1.6;
    col += vec3(0.45, 0.5, 0.7) * moonGlow * uNight * 0.18;
  }
  gl_FragColor = vec4(col, 1.0);
}
`;

export function createWorld(scene) {
  const tex = createTextures();
  const mats = createMaterials(tex);
  mats.petalMap = tex.petal;
  mats.cloudMap = tex.cloud;

  const root = new THREE.Group();
  scene.add(root);

  root.add(createTable(mats));
  root.add(createTerrain(mats));

  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTop: { value: new THREE.Color('#7ea4c9') },
      uHorizon: { value: new THREE.Color('#f0c089') },
      uBottom: { value: new THREE.Color('#d9b48a') },
      uSunDir: { value: new THREE.Vector3(0.4, 0.5, 0.3) },
      uSunColor: { value: new THREE.Color('#ffd2a0') },
      uNight: { value: 0 }
    },
    vertexShader: SKY_VERT,
    fragmentShader: SKY_FRAG
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(80, 32, 20), skyMat);
  scene.add(sky);

  const hemi = new THREE.HemisphereLight(0xffe6c4, 0x5a7044, 0.85);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffd2a1, 1.35);
  sun.position.set(12, 16, 8);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 50;
  sun.shadow.camera.left = -22;
  sun.shadow.camera.right = 22;
  sun.shadow.camera.top = 22;
  sun.shadow.camera.bottom = -22;
  sun.shadow.bias = -0.0008;
  scene.add(sun);
  const fill = new THREE.DirectionalLight(0x9bb7d4, 0.25);
  fill.position.set(-10, 8, -6);
  scene.add(fill);
  const moonLight = new THREE.DirectionalLight(0xc9d6ff, 0);
  moonLight.position.set(-10, 16, -8);
  scene.add(moonLight);

  const lanterns = [];

  const mainHall = createPavilion(mats, { width: 4.2, depth: 3.6, twoStory: true, plaque: true });
  mainHall.position.set(0, groundHeight(0, -1.1), -1.1);
  root.add(mainHall);
  lanterns.push(...mainHall.userData.lanterns);

  const hexPavilion = createPavilion(mats, { width: 2.6, depth: 2.6, hexagonal: true });
  hexPavilion.position.set(-7.1, groundHeight(-7.1, -2.0), -2.0);
  root.add(hexPavilion);
  lanterns.push(...hexPavilion.userData.lanterns);

  const teaHouse = createPavilion(mats, { width: 3.0, depth: 2.6, open: true, plaque: true });
  teaHouse.position.set(6.6, groundHeight(6.6, 0.6), 0.6);
  teaHouse.rotation.y = 0.15;
  root.add(teaHouse);
  lanterns.push(...teaHouse.userData.lanterns);

  const northStudio = createPavilion(mats, { width: 2.8, depth: 2.4, open: true, plaque: true });
  northStudio.position.set(-3.4, groundHeight(-3.4, -6.5), -6.5);
  northStudio.rotation.y = 0.3;
  root.add(northStudio);
  lanterns.push(...northStudio.userData.lanterns);

  const waterPavilion = createWaterPavilion(mats);
  waterPavilion.position.set(-3.6, WORLD.waterY + 0.22, 6.4);
  waterPavilion.rotation.y = 0.7;
  root.add(waterPavilion);
  lanterns.push(...waterPavilion.userData.lanterns);

  const moon = createMoonGate(mats, 1.02);
  moon.position.set(-5.6, groundHeight(-5.6, 0.4), 0.4);
  moon.rotation.y = 0.08;
  root.add(moon);

  const wallA = createGardenWall(mats, 4.4);
  wallA.position.set(-8.8, groundHeight(-8.8, -0.8), -0.8);
  wallA.rotation.y = 1.2;
  root.add(wallA);
  const wallB = createGardenWall(mats, 3.6);
  wallB.position.set(-2.4, groundHeight(-2.4, 2.4), 2.4);
  wallB.rotation.y = 0.15;
  root.add(wallB);

  const pagoda = createPagoda(mats);
  pagoda.position.set(1.8, groundHeight(1.8, -8.6), -8.6);
  root.add(pagoda);
  lanterns.push(...pagoda.userData.lanterns);

  const bridge = createArchBridge(mats, 4.4, 1.2);
  bridge.position.set(1.6, WORLD.waterY + 0.1, 6.15);
  bridge.rotation.y = 0.08;
  root.add(bridge);

  const zig = createZigzagBridge(mats);
  zig.position.set(-2.4, WORLD.waterY + 0.02, 3.55);
  zig.rotation.y = 1.05;
  root.add(zig);

  const corridor = createCoveredCorridor(mats, [
    new THREE.Vector3(-5.6, groundHeight(-5.6, -2.2), -2.2),
    new THREE.Vector3(-3.4, groundHeight(-3.4, -2.6), -2.6),
    new THREE.Vector3(-1.8, groundHeight(-1.8, -2.0), -2.0)
  ]);
  root.add(corridor);
  if (corridor.userData.lanterns) lanterns.push(...corridor.userData.lanterns);

  const paths = [
    [new THREE.Vector3(0, 0.02, 1.4), new THREE.Vector3(-1.6, 0.02, 2.6), new THREE.Vector3(-3.4, 0.02, 2.2), new THREE.Vector3(-4.6, 0.02, 1.7)],
    [new THREE.Vector3(1.6, 0.02, 0.4), new THREE.Vector3(3.4, 0.02, 0.8), new THREE.Vector3(5.2, 0.02, 0.7)],
    [new THREE.Vector3(-0.4, 0.02, -3.0), new THREE.Vector3(-1.8, 0.02, -4.6), new THREE.Vector3(-3.0, 0.02, -5.8)],
    [new THREE.Vector3(2.2, 0.02, -2.6), new THREE.Vector3(4.4, 0.02, -3.8), new THREE.Vector3(5.8, 0.02, -5.2)],
    [new THREE.Vector3(-7.4, 0.02, 2.4), new THREE.Vector3(-8.6, 0.02, 3.6), new THREE.Vector3(-8.2, 0.02, 4.8)]
  ];
  for (const pts of paths) {
    pts.forEach((p) => {
      p.y = groundHeight(p.x, p.z);
    });
    root.add(createPath(mats, pts, 0.72));
  }

  const stoneLanternSpots = [
    [-2.2, 2.8],
    [2.4, 2.6],
    [-5.6, -0.4],
    [4.8, -1.6],
    [1.2, -4.4],
    [-8.0, -3.2],
    [8.4, 2.8],
    [-0.8, 9.4]
  ];
  for (const [x, z] of stoneLanternSpots) {
    const lan = createStoneLantern(mats);
    lan.position.set(x, groundHeight(x, z), z);
    root.add(lan);
    lanterns.push(lan);
  }

  const incense = createIncenseBurner(mats);
  incense.position.set(0.15, groundHeight(0.15, -1.0) + 0.28, -1.0);
  root.add(incense);

  const weiqi = mesh(new THREE.BoxGeometry(0.42, 0.03, 0.42), mats.wood);
  weiqi.position.set(6.6, groundHeight(6.6, 0.6) + 0.62, 0.6);
  root.add(weiqi);

  const sway = scatterGarden(mats, root);
  const water = createWaterWorld(mats);
  root.add(water.group);
  const life = createLife(mats, root);

  const extraLantern = createHangingLantern(mats, 1.1);
  extraLantern.position.set(-4.8, 2.55, 1.72);
  extraLantern.rotation.y = 0.7;
  root.add(extraLantern);
  lanterns.push(extraLantern);

  const pathLanterns = [
    [-1.8, 2.5],
    [3.6, 1.0],
    [-6.4, -1.2],
    [2.6, -3.4],
    [-4.2, 7.6],
    [5.2, 6.8],
    [0.2, 9.6],
    [-8.8, 4.4]
  ];
  for (const [x, z] of pathLanterns) {
    const lan = createHangingLantern(mats, 0.82);
    lan.position.set(x, groundHeight(x, z) + 2.15, z);
    const post = mesh(new THREE.CylinderGeometry(0.035, 0.045, 2.05, 7), mats.vermillion);
    post.position.set(x, groundHeight(x, z) + 1.02, z);
    root.add(post, lan);
    lanterns.push(lan);
  }

  const clickables = [];
  root.traverse((obj) => {
    if (obj.userData.lantern) clickables.push(obj);
  });

  return {
    root,
    mats,
    skyMat,
    hemi,
    sun,
    fill,
    moon: moonLight,
    lanterns,
    sway,
    water,
    life,
    clickables
  };
}

function lerpColor(a, b, t) {
  return a.clone().lerp(b, t);
}

export function moodFromTime(t) {
  const cycle = ((t % 1) + 1) % 1;
  const keys = [
    { t: 0.0, name: 'Dawn', night: 0.15, sunY: 0.18, sunA: -0.9, top: '#6f8fb8', hor: '#f0b48a', bot: '#c9a07a', sunC: '#ffd0a0', sunI: 0.7, hemi: 0.45 },
    { t: 0.22, name: 'Morning', night: 0.0, sunY: 0.72, sunA: -0.3, top: '#7eafd4', hor: '#dce7ef', bot: '#cbb892', sunC: '#fff1d0', sunI: 1.25, hemi: 0.75 },
    { t: 0.42, name: 'Noon', night: 0.0, sunY: 0.95, sunA: 0.2, top: '#6aa0cc', hor: '#e7eef2', bot: '#d2c09a', sunC: '#fff6e0', sunI: 1.4, hemi: 0.8 },
    { t: 0.58, name: 'Golden hour', night: 0.05, sunY: 0.28, sunA: 0.85, top: '#6d89b5', hor: '#f0b06a', bot: '#c99262', sunC: '#ffbf78', sunI: 1.35, hemi: 0.62 },
    { t: 0.72, name: 'Dusk', night: 0.45, sunY: 0.08, sunA: 1.2, top: '#2c3d68', hor: '#d46a4a', bot: '#6a3e38', sunC: '#ff8a55', sunI: 0.55, hemi: 0.35 },
    { t: 0.86, name: 'Night', night: 1.0, sunY: 0.35, sunA: 2.4, top: '#070b18', hor: '#152038', bot: '#0c1018', sunC: '#c9d6ff', sunI: 0.18, hemi: 0.18 },
    { t: 1.0, name: 'Dawn', night: 0.15, sunY: 0.18, sunA: -0.9, top: '#6f8fb8', hor: '#f0b48a', bot: '#c9a07a', sunC: '#ffd0a0', sunI: 0.7, hemi: 0.45 }
  ];
  let i = 0;
  while (i < keys.length - 2 && cycle > keys[i + 1].t) i++;
  const a = keys[i];
  const b = keys[i + 1];
  const u = THREE.MathUtils.clamp((cycle - a.t) / (b.t - a.t), 0, 1);
  const sunDir = new THREE.Vector3(Math.cos(THREE.MathUtils.lerp(a.sunA, b.sunA, u)), THREE.MathUtils.lerp(a.sunY, b.sunY, u), 0.45).normalize();
  return {
    name: u < 0.5 ? a.name : b.name,
    night: THREE.MathUtils.lerp(a.night, b.night, u),
    sunDir,
    sunColor: lerpColor(new THREE.Color(a.sunC), new THREE.Color(b.sunC), u),
    top: lerpColor(new THREE.Color(a.top), new THREE.Color(b.top), u),
    horizon: lerpColor(new THREE.Color(a.hor), new THREE.Color(b.hor), u),
    bottom: lerpColor(new THREE.Color(a.bot), new THREE.Color(b.bot), u),
    sunIntensity: THREE.MathUtils.lerp(a.sunI, b.sunI, u),
    hemi: THREE.MathUtils.lerp(a.hemi, b.hemi, u),
    cycle
  };
}

export function updateWorld(world, time, dt, mood) {
  world.skyMat.uniforms.uTop.value.copy(mood.top);
  world.skyMat.uniforms.uHorizon.value.copy(mood.horizon);
  world.skyMat.uniforms.uBottom.value.copy(mood.bottom);
  world.skyMat.uniforms.uSunDir.value.copy(mood.sunDir);
  world.skyMat.uniforms.uSunColor.value.copy(mood.sunColor);
  world.skyMat.uniforms.uNight.value = mood.night;

  world.sun.color.copy(mood.sunColor);
  world.sun.intensity = mood.sunIntensity;
  world.sun.position.copy(mood.sunDir).multiplyScalar(24);
  world.hemi.intensity = mood.hemi + mood.night * 0.22;
  world.fill.intensity = 0.18 + mood.night * 0.22;
  world.moon.intensity = mood.night * 0.55;

  const glow = 0.35 + mood.night * 2.1;
  for (const lan of world.lanterns) {
    const boost = lan.userData.boost || 0;
    if (lan.userData.light) lan.userData.light.intensity = glow + boost;
    if (lan.userData.body) {
      lan.userData.body.material.emissiveIntensity = 0.55 + mood.night * 1.6 + boost * 0.5;
    }
    lan.rotation.z = Math.sin(time * 1.3 + lan.position.x) * 0.06;
    lan.rotation.x = Math.cos(time * 1.1 + lan.position.z) * 0.04;
  }

  for (const obj of world.sway) {
    obj.rotation.z = Math.sin(time * 0.8 + obj.position.x) * obj.userData.sway;
    obj.rotation.x = Math.cos(time * 0.7 + obj.position.z) * obj.userData.sway * 0.6;
    if (obj.userData.willow) {
      obj.traverse((child) => {
        if (child.userData.phase !== undefined) {
          child.rotation.z = Math.sin(time * 1.4 + child.userData.phase) * 0.12;
        }
      });
    }
  }

  updateWater(world.water, time, mood);
  updateLife(world.life, time, dt, mood);
}
