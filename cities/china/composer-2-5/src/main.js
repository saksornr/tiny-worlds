import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { createKarstPeak, createElephantRock } from './karst.js';
import { createRiver } from './water.js';
import {
  createPagoda,
  createTownBuilding,
  createStreetLantern,
  createBambooGrove,
} from './buildings.js';
import { createInhabitants, updatePeople } from './people.js';
import { createVehicles, updateVehicles } from './vehicles.js';
import { createRaftFleet, updateRafts } from './rafts.js';

const canvas = document.querySelector('#c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xc9a882);
scene.fog = new THREE.FogExp2(0xd4b896, 0.012);

const camera = new THREE.PerspectiveCamera(
  42,
  window.innerWidth / window.innerHeight,
  0.1,
  280
);
camera.position.set(28, 18, 32);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.target.set(0, 2, 2);
controls.maxPolarAngle = Math.PI / 2.05;
controls.minDistance = 12;
controls.maxDistance = 65;

const hemi = new THREE.HemisphereLight(0xffe8c8, 0x4a6a58, 0.55);
scene.add(hemi);

const sun = new THREE.DirectionalLight(0xffb366, 1.15);
sun.position.set(-25, 35, 15);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.near = 1;
sun.shadow.camera.far = 120;
sun.shadow.camera.left = -40;
sun.shadow.camera.right = 40;
sun.shadow.camera.top = 40;
sun.shadow.camera.bottom = -40;
scene.add(sun);

const fill = new THREE.DirectionalLight(0x88aacc, 0.25);
fill.position.set(20, 10, -10);
scene.add(fill);

const world = new THREE.Group();
scene.add(world);

const diorama = new THREE.Group();
world.add(diorama);

const baseGeo = new THREE.CylinderGeometry(42, 43, 1.2, 64);
const baseMat = new THREE.MeshStandardMaterial({
  color: 0x5c4033,
  roughness: 0.95,
});
const base = new THREE.Mesh(baseGeo, baseMat);
base.position.y = -0.6;
base.receiveShadow = true;
diorama.add(base);

const rim = new THREE.Mesh(
  new THREE.TorusGeometry(41.5, 0.35, 8, 64),
  new THREE.MeshStandardMaterial({ color: 0x3d2818, roughness: 0.9 })
);
rim.rotation.x = Math.PI / 2;
rim.position.y = 0.05;
diorama.add(rim);

const grass = new THREE.Mesh(
  new THREE.CircleGeometry(40, 48),
  new THREE.MeshStandardMaterial({ color: 0x5a8a4a, roughness: 1 })
);
grass.rotation.x = -Math.PI / 2;
grass.position.y = 0.01;
grass.receiveShadow = true;
diorama.add(grass);

const terraceGroup = new THREE.Group();
terraceGroup.position.set(16, 0, 12);
terraceGroup.rotation.y = -0.5;
const terraceColors = [0x4a7a3a, 0x5a8a42, 0x6a9a48, 0x7aaa52];
for (let level = 0; level < 6; level++) {
  const w = 10 - level * 1.2;
  const terrace = new THREE.Mesh(
    new THREE.BoxGeometry(w, 0.35, 6 - level * 0.4),
    new THREE.MeshStandardMaterial({
      color: terraceColors[level % terraceColors.length],
      roughness: 0.95,
    })
  );
  terrace.position.set(0, level * 0.4 + 0.2, level * 0.35);
  terrace.castShadow = true;
  terrace.receiveShadow = true;
  terraceGroup.add(terrace);
  if (level % 2 === 0) {
    const waterStrip = new THREE.Mesh(
      new THREE.BoxGeometry(w * 0.85, 0.05, 0.4),
      new THREE.MeshStandardMaterial({
        color: 0x3a7a8a,
        transparent: true,
        opacity: 0.8,
      })
    );
    waterStrip.position.set(0, level * 0.4 + 0.38, level * 0.35 + 2.2);
    terraceGroup.add(waterStrip);
  }
}
diorama.add(terraceGroup);

const { mesh: riverMesh, mat: waterMat } = createRiver(8, 52);
riverMesh.position.y = 0.08;
diorama.add(riverMesh);

const sandBanks = [
  [-10, 5],
  [8, -4],
  [-6, -8],
  [12, 6],
];
for (const [x, z] of sandBanks) {
  const bank = new THREE.Mesh(
    new THREE.CircleGeometry(3 + Math.random() * 2, 16),
    new THREE.MeshStandardMaterial({ color: 0xc9b88a, roughness: 1 })
  );
  bank.rotation.x = -Math.PI / 2;
  bank.position.set(x, 0.03, z);
  diorama.add(bank);
}

const peakSpecs = [
  [-22, -14, 16, 5.5, 0x6d7d62, 1],
  [-18, 12, 14, 5, 0x748068, 2],
  [-8, -18, 11, 4.2, 0x657560, 3],
  [10, -16, 13, 4.8, 0x6a7a65, 4],
  [20, -10, 15, 5.2, 0x707e6c, 5],
  [24, 8, 12, 4.5, 0x788878, 6],
  [-24, 4, 10, 3.8, 0x6b7b66, 7],
  [6, 18, 9, 3.5, 0x728272, 8],
  [-14, 20, 11, 4, 0x6e7e68, 9],
];

for (const [x, z, h, r, col, seed] of peakSpecs) {
  const peak = createKarstPeak(h, r, seed, col);
  peak.position.set(x, h / 2 - 0.2, z);
  diorama.add(peak);
  const mistRing = new THREE.Mesh(
    new THREE.RingGeometry(r * 0.3, r * 0.65, 24),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.12,
      side: THREE.DoubleSide,
    })
  );
  mistRing.rotation.x = -Math.PI / 2;
  mistRing.position.set(x, h * 0.55, z);
  diorama.add(mistRing);
}

const elephant = createElephantRock();
elephant.position.set(14, 0, -2);
elephant.rotation.y = -0.4;
elephant.scale.setScalar(0.9);
diorama.add(elephant);

const pagodaSun = createPagoda(7);
pagodaSun.position.set(-11, 0, -6);
pagodaSun.scale.setScalar(1.1);
diorama.add(pagodaSun);

const pagodaMoon = createPagoda(5);
pagodaMoon.position.set(-9.2, 0, -4.8);
pagodaMoon.scale.setScalar(0.75);
diorama.add(pagodaMoon);

const townLayout = [
  { x: -4, z: 7, w: 2.2, d: 2.5, h: 2.8, style: 'teahouse' },
  { x: -1, z: 6.5, w: 1.8, d: 2, h: 2.4, style: 'guilin' },
  { x: 2, z: 7.2, w: 2.5, d: 2.2, h: 3, style: 'guilin' },
  { x: 5, z: 6, w: 2, d: 1.8, h: 2.2, style: 'teahouse' },
  { x: -3, z: 10, w: 1.6, d: 1.6, h: 2, style: 'guilin' },
  { x: 1, z: 9.5, w: 2.2, d: 2, h: 2.6, style: 'guilin' },
];

const windowMeshes = [];
for (const b of townLayout) {
  const house = createTownBuilding(b.w, b.d, b.h, b.style);
  house.position.set(b.x, 0, b.z);
  house.rotation.y = (Math.random() - 0.5) * 0.3;
  diorama.add(house);
  if (house.userData.windows) windowMeshes.push(...house.userData.windows);
}

for (let i = 0; i < 8; i++) {
  const lantern = createStreetLantern();
  lantern.position.set(-6 + i * 1.8, 0, 8.5 + (i % 2) * 0.4);
  diorama.add(lantern);
}

const bamboo = createBambooGrove(14, 28);
diorama.add(bamboo);

const pathMat = new THREE.MeshStandardMaterial({ color: 0x8a7a68, roughness: 0.95 });
const path = new THREE.Mesh(new THREE.PlaneGeometry(4, 22), pathMat);
path.rotation.x = -Math.PI / 2;
path.position.set(-5, 0.02, 8);
diorama.add(path);

const signPost = new THREE.Group();
const post = new THREE.Mesh(
  new THREE.CylinderGeometry(0.08, 0.1, 2.5, 6),
  new THREE.MeshStandardMaterial({ color: 0x4a3a30 })
);
post.position.y = 1.25;
signPost.add(post);
const board = new THREE.Mesh(
  new THREE.BoxGeometry(1.8, 0.6, 0.1),
  new THREE.MeshStandardMaterial({ color: 0x2a4a3a })
);
board.position.y = 2.2;
signPost.add(board);
signPost.position.set(-7, 0, 9);
diorama.add(signPost);

const { group: raftGroup, rafts } = createRaftFleet();
diorama.add(raftGroup);

const { group: peopleGroup, people } = createInhabitants(28);
diorama.add(peopleGroup);

const { group: vehicleGroup, list: vehicles } = createVehicles();
diorama.add(vehicleGroup);

const mistCount = 1200;
const mistGeo = new THREE.BufferGeometry();
const mistPos = new Float32Array(mistCount * 3);
for (let i = 0; i < mistCount; i++) {
  mistPos[i * 3] = (Math.random() - 0.5) * 70;
  mistPos[i * 3 + 1] = 2 + Math.random() * 12;
  mistPos[i * 3 + 2] = (Math.random() - 0.5) * 50;
}
mistGeo.setAttribute('position', new THREE.BufferAttribute(mistPos, 3));
const mistMat = new THREE.PointsMaterial({
  color: 0xfff5e8,
  size: 0.35,
  transparent: true,
  opacity: 0.35,
  depthWrite: false,
});
const mist = new THREE.Points(mistGeo, mistMat);
diorama.add(mist);

const clouds = [];
const cloudGroup = new THREE.Group();
for (let c = 0; c < 5; c++) {
  const cloud = new THREE.Group();
  const puffMat = new THREE.MeshStandardMaterial({
    color: 0xfff8f0,
    transparent: true,
    opacity: 0.85,
    roughness: 1,
  });
  for (let p = 0; p < 6; p++) {
    const puff = new THREE.Mesh(
      new THREE.SphereGeometry(1.2 + Math.random(), 10, 8),
      puffMat
    );
    puff.position.set((Math.random() - 0.5) * 4, (Math.random() - 0.5) * 0.6, (Math.random() - 0.5) * 2);
    cloud.add(puff);
  }
  cloud.position.set(-20 + c * 10, 22 + c * 0.5, -5 + c * 3);
  cloud.userData.speed = 0.003 + c * 0.001;
  cloudGroup.add(cloud);
  clouds.push(cloud);
}
scene.add(cloudGroup);

const label3d = document.createElement('div');
label3d.id = 'city-plaque';
label3d.textContent = '桂林 Guilin';
label3d.style.cssText = `
  position: fixed; bottom: 3.5rem; right: 2rem; pointer-events: none;
  font-family: 'Songti SC', serif; font-size: 1.1rem; color: rgba(245,230,200,0.85);
  letter-spacing: 0.2em; padding: 0.5rem 1rem; border: 1px solid rgba(255,200,120,0.25);
  background: rgba(20,18,28,0.4); border-radius: 4px;
`;
document.body.appendChild(label3d);

const clock = new THREE.Clock();
let elapsed = 0;

function animate() {
  const dt = Math.min(clock.getDelta(), 0.05);
  elapsed += dt;

  waterMat.uniforms.uTime.value = elapsed;
  controls.update();

  updatePeople(people, elapsed);
  updateVehicles(vehicles, dt);
  updateRafts(rafts, elapsed);

  for (const c of bamboo.children) {
    for (const s of c.userData.swayables || []) {
      s.rotation.z = Math.sin(elapsed * 1.2 + s.userData.swayPhase) * 0.06;
    }
  }

  for (const w of windowMeshes) {
    if (w.material.emissiveIntensity !== undefined) {
      w.material.emissiveIntensity =
        0.25 + Math.sin(elapsed * 2 + w.position.x) * 0.15 + 0.25;
    }
  }

  const mistAttr = mistGeo.attributes.position;
  for (let i = 0; i < mistCount; i++) {
    let y = mistAttr.getY(i);
    y += dt * 0.4;
    if (y > 16) y = 2;
    mistAttr.setY(i, y);
    mistAttr.setX(i, mistAttr.getX(i) + Math.sin(elapsed + i) * dt * 0.15);
  }
  mistAttr.needsUpdate = true;

  for (const cloud of clouds) {
    cloud.position.x += cloud.userData.speed * dt * 60;
    if (cloud.position.x > 30) cloud.position.x = -35;
  }

  sun.position.x = -25 + Math.sin(elapsed * 0.05) * 3;
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

animate();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});