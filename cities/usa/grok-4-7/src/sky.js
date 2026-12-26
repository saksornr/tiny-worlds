import * as THREE from 'three';
import { sph, add } from './geo.js';

export function createSky() {
  const uniforms = {
    topColor: { value: new THREE.Color(0x6ea0c8) },
    midColor: { value: new THREE.Color(0xf0c48a) },
    bottomColor: { value: new THREE.Color(0xf3d7b0) },
    offset: { value: 8 },
    exponent: { value: 0.7 },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.BackSide,
    depthWrite: false,
    vertexShader: `
      varying vec3 vWorld;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        vWorld = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,
    fragmentShader: `
      uniform vec3 topColor;
      uniform vec3 midColor;
      uniform vec3 bottomColor;
      uniform float offset;
      uniform float exponent;
      varying vec3 vWorld;
      void main() {
        float h = normalize(vWorld + vec3(0.0, offset, 0.0)).y;
        vec3 col = mix(bottomColor, midColor, smoothstep(-0.05, 0.25, h));
        col = mix(col, topColor, smoothstep(0.18, 0.85, pow(max(h, 0.0), exponent)));
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(180, 24, 16), mat);
  sky.userData.uniforms = uniforms;
  return sky;
}

export function createSun() {
  const g = new THREE.Group();
  const sun = sph(2.4, new THREE.MeshBasicMaterial({ color: 0xffe2a8 }), 0, 0, 0, 16);
  sun.castShadow = false;
  const glow = sph(4.2, new THREE.MeshBasicMaterial({ color: 0xffc878, transparent: true, opacity: 0.22, depthWrite: false }), 0, 0, 0, 16);
  glow.castShadow = false;
  add(g, sun);
  add(g, glow);
  g.userData.sun = sun;
  g.userData.glow = glow;
  return g;
}

export function createMoon() {
  const moon = sph(1.5, new THREE.MeshBasicMaterial({ color: 0xe8eef8 }), 0, 0, 0, 14);
  moon.castShadow = false;
  moon.visible = false;
  return moon;
}

export function createStars() {
  const count = 700;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = 140;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.random() * Math.PI * 0.48;
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = 20 + r * Math.cos(phi);
    positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({ color: 0xf4f0e4, size: 0.55, transparent: true, opacity: 0, depthWrite: false });
  const stars = new THREE.Points(geo, mat);
  stars.userData.mat = mat;
  return stars;
}

export function createClouds(mats) {
  const group = new THREE.Group();
  group.userData.clouds = [];
  for (let i = 0; i < 9; i++) {
    const cloud = new THREE.Group();
    const n = 3 + Math.floor(Math.random() * 3);
    for (let j = 0; j < n; j++) {
      const puff = sph(1.4 + Math.random() * 1.3, mats.cloud, (j - 1) * 1.3, Math.random() * 0.3, (Math.random() - 0.5) * 0.8, 8);
      puff.castShadow = false;
      puff.scale.y = 0.55;
      add(cloud, puff);
    }
    cloud.position.set(-50 + Math.random() * 100, 18 + Math.random() * 8, -40 + Math.random() * 70);
    cloud.userData.speed = 0.35 + Math.random() * 0.4;
    group.add(cloud);
    group.userData.clouds.push(cloud);
  }
  return group;
}

export function createBirds(mats) {
  const group = new THREE.Group();
  group.userData.birds = [];
  for (let i = 0; i < 7; i++) {
    const bird = new THREE.Group();
    const wingL = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.02, 0.08), mats.bird);
    const wingR = wingL.clone();
    wingL.position.x = -0.14;
    wingR.position.x = 0.14;
    bird.add(wingL, wingR);
    bird.userData.wingL = wingL;
    bird.userData.wingR = wingR;
    bird.userData.radius = 10 + Math.random() * 16;
    bird.userData.speed = 0.25 + Math.random() * 0.2;
    bird.userData.phase = Math.random() * Math.PI * 2;
    bird.userData.height = 8 + Math.random() * 5;
    bird.userData.cx = (Math.random() - 0.5) * 10;
    bird.userData.cz = (Math.random() - 0.5) * 10;
    group.add(bird);
    group.userData.birds.push(bird);
  }
  return group;
}

export function createFireflies() {
  const count = 80;
  const positions = new Float32Array(count * 3);
  const phases = [];
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 50;
    positions[i * 3 + 1] = 0.6 + Math.random() * 2.4;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 46;
    phases.push(Math.random() * Math.PI * 2);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color: 0xdde88a,
    size: 0.12,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const pts = new THREE.Points(geo, mat);
  pts.userData.phases = phases;
  pts.userData.mat = mat;
  return pts;
}

export function updateSky(sky, sun, moon, stars, clouds, birds, fireflies, t, timeOfDay) {
  const dawn = smooth(timeOfDay, 0.0, 0.18);
  const day = smooth(timeOfDay, 0.18, 0.38) * (1 - smooth(timeOfDay, 0.55, 0.7));
  const golden = smooth(timeOfDay, 0.58, 0.74) * (1 - smooth(timeOfDay, 0.8, 0.9));
  const night = smooth(timeOfDay, 0.82, 0.95);

  const u = sky.userData.uniforms;
  if (night > 0.5) {
    u.topColor.value.set(0x070b16);
    u.midColor.value.set(0x152038);
    u.bottomColor.value.set(0x1c2430);
  } else if (golden > 0.35) {
    u.topColor.value.set(0x4d6f98);
    u.midColor.value.set(0xf0b06a);
    u.bottomColor.value.set(0xf6d2a0);
  } else if (dawn < 0.85 && timeOfDay < 0.2) {
    u.topColor.value.set(0x6a88b0);
    u.midColor.value.set(0xf0c8a0);
    u.bottomColor.value.set(0xf6e0c4);
  } else {
    u.topColor.value.set(0x6aa4cc);
    u.midColor.value.set(0xc5d8e4);
    u.bottomColor.value.set(0xe8eef0);
  }

  const sunAngle = THREE.MathUtils.lerp(-0.15, Math.PI + 0.2, timeOfDay);
  const sunY = Math.sin(sunAngle) * 42;
  const sunX = Math.cos(sunAngle) * 48;
  sun.position.set(sunX, Math.max(sunY, -8), 18);
  sun.visible = night < 0.85;
  sun.userData.glow.material.opacity = 0.12 + golden * 0.22;

  moon.position.set(-sunX * 0.7, Math.max(18, -sunY * 0.4 + 16), -22);
  moon.visible = night > 0.35;

  stars.userData.mat.opacity = night * 0.9;
  fireflies.userData.mat.opacity = Math.max(golden * 0.35, night * 0.85);

  const pos = fireflies.geometry.attributes.position;
  for (let i = 0; i < fireflies.userData.phases.length; i++) {
    pos.array[i * 3 + 1] = 0.7 + Math.sin(t * 1.4 + fireflies.userData.phases[i]) * 0.35 + (i % 5) * 0.25;
    pos.array[i * 3] += Math.sin(t * 0.4 + i) * 0.004;
  }
  pos.needsUpdate = true;

  clouds.userData.clouds.forEach((cloud) => {
    cloud.position.x += cloud.userData.speed * 0.016;
    if (cloud.position.x > 60) cloud.position.x = -60;
    cloud.children.forEach((puff) => {
      puff.material.opacity = 0.55 + day * 0.2 - night * 0.25;
    });
  });

  birds.userData.birds.forEach((bird) => {
    const a = t * bird.userData.speed + bird.userData.phase;
    bird.position.set(
      bird.userData.cx + Math.cos(a) * bird.userData.radius,
      bird.userData.height + Math.sin(a * 2.0) * 0.4,
      bird.userData.cz + Math.sin(a) * bird.userData.radius * 0.7,
    );
    bird.rotation.y = -a;
    const flap = Math.sin(t * 10 + bird.userData.phase) * 0.5;
    bird.userData.wingL.rotation.z = flap;
    bird.userData.wingR.rotation.z = -flap;
    bird.visible = night < 0.7;
  });

  return { dawn, day, golden, night, sunAngle };
}

function smooth(x, a, b) {
  const t = THREE.MathUtils.clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
}
