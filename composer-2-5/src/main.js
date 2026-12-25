import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { waterVertexShader, waterFragmentShader } from "./shaders/water.js";
import { createPavilion, createMoonBridge } from "./world/pavilion.js";
import {
  createBambooCluster,
  createBonsaiTree,
  createRockGarden,
  animateVegetation,
} from "./world/vegetation.js";
import {
  createPaperLantern,
  createStoneLantern,
  createStonePath,
  createTorii,
  animateLanterns,
} from "./world/decor.js";
import {
  createInhabitant,
  createWalker,
  updateWalker,
  createSitter,
} from "./world/characters.js";
import { createBoat, createBoatAgent, updateBoat } from "./world/boats.js";
import { createKoi, createKoiAgent, updateKoi } from "./world/koi.js";
import {
  createCherryTree,
  createMoonGate,
  createDock,
  createKite,
  animateKite,
} from "./world/extras.js";

const container = document.getElementById("canvas-container");
const loadingEl = document.getElementById("loading");
const moodBtn = document.getElementById("mood-toggle");

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
container.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xc9b896);
scene.fog = new THREE.FogExp2(0xc9b896, 0.028);

const camera = new THREE.PerspectiveCamera(
  45,
  window.innerWidth / window.innerHeight,
  0.1,
  120
);
camera.position.set(14, 9, 14);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.maxPolarAngle = Math.PI / 2.1;
controls.minDistance = 5;
controls.maxDistance = 35;
controls.target.set(0, 1.2, 0);

let moodBlend = 0;
let targetMood = 0;

moodBtn.addEventListener("click", () => {
  targetMood = targetMood < 0.5 ? 1 : 0;
  moodBtn.textContent = targetMood > 0.5 ? "晨曦 / 暮光" : "暮光 / 晨曦";
});

const hemi = new THREE.HemisphereLight(0xfff5e8, 0x4a6741, 0.55);
scene.add(hemi);

const sun = new THREE.DirectionalLight(0xffe4bc, 1.35);
sun.position.set(12, 18, 8);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.near = 1;
sun.shadow.camera.far = 50;
sun.shadow.camera.left = -20;
sun.shadow.camera.right = 20;
sun.shadow.camera.top = 20;
sun.shadow.camera.bottom = -20;
sun.shadow.bias = -0.0002;
scene.add(sun);

const fill = new THREE.DirectionalLight(0xa8c8ff, 0.25);
fill.position.set(-8, 6, -10);
scene.add(fill);

const ground = new THREE.Mesh(
  new THREE.CircleGeometry(22, 64),
  new THREE.MeshStandardMaterial({ color: 0x5a7a48, roughness: 0.95 })
);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

const table = new THREE.Mesh(
  new THREE.CylinderGeometry(19, 19.5, 0.8, 64),
  new THREE.MeshStandardMaterial({ color: 0x4a3020, roughness: 0.85 })
);
table.position.y = -0.45;
table.receiveShadow = true;
scene.add(table);

const rim = new THREE.Mesh(
  new THREE.TorusGeometry(19.2, 0.15, 8, 80),
  new THREE.MeshStandardMaterial({ color: 0x2a1810, metalness: 0.3, roughness: 0.6 })
);
rim.rotation.x = Math.PI / 2;
rim.position.y = -0.05;
scene.add(rim);

function makeWater(width, depth, x, z, uniformRef) {
  const geo = new THREE.PlaneGeometry(width, depth, 64, 64);
  const mat = new THREE.ShaderMaterial({
    vertexShader: waterVertexShader,
    fragmentShader: waterFragmentShader,
    uniforms: {
      uTime: uniformRef,
      uDeep: { value: new THREE.Color(0x1a4a5c) },
      uShallow: { value: new THREE.Color(0x4a9aaa) },
      uSunDir: { value: new THREE.Vector3(0.5, 1, 0.3).normalize() },
      uNight: { value: 0 },
    },
    transparent: true,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(x, 0.02, z);
  mesh.receiveShadow = true;
  return mesh;
}

const timeUniform = { value: 0 };
const waterMeshes = [];

const mainPond = makeWater(10, 8, 2, 1, timeUniform);
waterMeshes.push(mainPond);
scene.add(mainPond);

const canal = makeWater(18, 2.2, -4, -3, timeUniform);
canal.rotation.z = 0.05;
waterMeshes.push(canal);
scene.add(canal);

const sidePool = makeWater(4, 4, -7, 4, timeUniform);
waterMeshes.push(sidePool);
scene.add(sidePool);

const mainPavilion = createPavilion(1.15, { tiers: 2 });
mainPavilion.position.set(2, 0, -1);
scene.add(mainPavilion);

const pavilion2 = createPavilion(0.65, { tiers: 1, withBalcony: false });
pavilion2.position.set(-6, 0, 5);
pavilion2.rotation.y = 0.6;
scene.add(pavilion2);

const bridge = createMoonBridge(5, 1.1);
bridge.position.set(-1, 0.35, -2.5);
bridge.rotation.y = Math.PI / 2;
scene.add(bridge);

const rocks = createRockGarden(10, 3.5);
rocks.position.set(-8, 0, 0);
scene.add(rocks);

const bamboo = createBambooCluster(18, 2.5);
bamboo.position.set(-9, 0, -6);
scene.add(bamboo);

const bamboo2 = createBambooCluster(10, 1.5);
bamboo2.position.set(8, 0, 6);
scene.add(bamboo2);

const bonsaiList = [];
for (let i = 0; i < 6; i++) {
  const bonsai = createBonsaiTree(i);
  const angle = (i / 6) * Math.PI * 2;
  bonsai.position.set(Math.cos(angle) * 11, 0, Math.sin(angle) * 11);
  bonsai.rotation.y = -angle + Math.PI;
  scene.add(bonsai);
  bonsaiList.push(bonsai);
}

const pathPoints = [
  new THREE.Vector3(6, 0, 8),
  new THREE.Vector3(4, 0, 5),
  new THREE.Vector3(2, 0, 2),
  new THREE.Vector3(0, 0, -1),
  new THREE.Vector3(-3, 0, -2),
];
scene.add(createStonePath(pathPoints, 0.55));

const torii = createTorii(0.9);
torii.position.set(5.5, 0, 7);
torii.rotation.y = -0.5;
scene.add(torii);

const moonGate = createMoonGate(1);
moonGate.position.set(-4, 0, 6.5);
moonGate.rotation.y = Math.PI / 2;
scene.add(moonGate);

const cherry1 = createCherryTree();
cherry1.position.set(6, 0, 6);
scene.add(cherry1);
const cherry2 = createCherryTree();
cherry2.position.set(7.5, 0, 5);
cherry2.scale.setScalar(0.85);
scene.add(cherry2);

const dock = createDock(4);
dock.position.set(-10, 0.02, -3.3);
dock.rotation.y = 0.1;
scene.add(dock);

const kite = createKite();
scene.add(kite);

const lanternPositions = [
  [3, 0, 3],
  [-2, 0, 4],
  [7, 0, -2],
  [-5, 0, -5],
  [0, 0, 6],
];
lanternPositions.forEach(([x, y, z], i) => {
  const post = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.05, 2.2, 6),
    new THREE.MeshStandardMaterial({ color: 0x3a2818 })
  );
  post.position.set(x, 1.1, z);
  scene.add(post);
  const lantern = i % 2 === 0 ? createPaperLantern() : createStoneLantern();
  lantern.position.set(x, 2.3, z);
  if (i % 2 === 0) {
    lantern.scale.setScalar(1.2);
  } else {
    lantern.scale.setScalar(0.7);
  }
  scene.add(lantern);
});

const lanternString = new THREE.Group();
for (let i = 0; i < 5; i++) {
  const l = createPaperLantern();
  l.scale.setScalar(0.85);
  l.position.set(-4 + i * 1.1, 2.8, 5.5);
  lanternString.add(l);
}
scene.add(lanternString);

const walkers = [];
const walkPaths = [
  [
    new THREE.Vector3(5, 0, 7),
    new THREE.Vector3(3, 0, 4),
    new THREE.Vector3(1, 0, 1),
    new THREE.Vector3(-2, 0, 0),
  ],
  [
    new THREE.Vector3(-6, 0, 6),
    new THREE.Vector3(-4, 0, 3),
    new THREE.Vector3(-1, 0, 2),
    new THREE.Vector3(2, 0, 3),
  ],
  [
    new THREE.Vector3(8, 0, 2),
    new THREE.Vector3(5, 0, 0),
    new THREE.Vector3(3, 0, -2),
  ],
  [
    new THREE.Vector3(-8, 0, -2),
    new THREE.Vector3(-5, 0, 0),
    new THREE.Vector3(-2, 0, 2),
  ],
];

walkPaths.forEach((pts, i) => {
  const person = createInhabitant(i);
  scene.add(person);
  walkers.push({
    person,
    agent: createWalker(pts, 0.06 + i * 0.01, Math.random()),
  });
});

scene.add(createSitter(new THREE.Vector3(1.8, 0, 0.5), new THREE.Vector3(2, 0, -1)));
scene.add(
  createSitter(new THREE.Vector3(-3.5, 0, 3.2), new THREE.Vector3(-6, 0, 5))
);

const boatCurve1 = new THREE.CatmullRomCurve3(
  [
    new THREE.Vector3(-12, 0.02, -3.2),
    new THREE.Vector3(-8, 0.02, -3.1),
    new THREE.Vector3(-2, 0.02, -2.8),
    new THREE.Vector3(4, 0.02, -2.5),
  ],
  false,
  "catmullrom",
  0.3
);
const boatCurve2 = new THREE.CatmullRomCurve3(
  [
    new THREE.Vector3(5, 0.02, -2.4),
    new THREE.Vector3(0, 0.02, -1.5),
    new THREE.Vector3(-5, 0.02, -3.5),
    new THREE.Vector3(-10, 0.02, -3.8),
  ],
  false,
  "catmullrom",
  0.3
);

const boats = [];
[[boatCurve1, 0, 0], [boatCurve2, 1, 0.35], [boatCurve1, 0, 0.7]].forEach(
  ([curve, style, off]) => {
    const b = createBoat(style);
    scene.add(b);
    boats.push({ boat: b, agent: createBoatAgent(curve, 0.035 + off * 0.01, off) });
  }
);

const koiAgents = [];
for (let i = 0; i < 12; i++) {
  const koi = createKoi(i);
  scene.add(koi);
  koiAgents.push({
    fish: koi,
    agent: createKoiAgent({ center: { x: 2, z: 1 }, radius: 3.5 }, 0.4 + Math.random() * 0.2),
  });
}
for (let i = 0; i < 5; i++) {
  const koi = createKoi(i + 3);
  scene.add(koi);
  koiAgents.push({
    fish: koi,
    agent: createKoiAgent({ center: { x: -7, z: 4 }, radius: 1.5 }, 0.25),
  });
}

const petalCount = 400;
const petalGeo = new THREE.BufferGeometry();
const petalPositions = new Float32Array(petalCount * 3);
const petalSpeeds = new Float32Array(petalCount);
for (let i = 0; i < petalCount; i++) {
  petalPositions[i * 3] = (Math.random() - 0.5) * 24;
  petalPositions[i * 3 + 1] = Math.random() * 8 + 2;
  petalPositions[i * 3 + 2] = (Math.random() - 0.5) * 24;
  petalSpeeds[i] = 0.3 + Math.random() * 0.5;
}
petalGeo.setAttribute("position", new THREE.BufferAttribute(petalPositions, 3));
const petals = new THREE.Points(
  petalGeo,
  new THREE.PointsMaterial({
    color: 0xffb7c5,
    size: 0.12,
    transparent: true,
    opacity: 0.75,
    depthWrite: false,
  })
);
scene.add(petals);

const fireflyCount = 80;
const ffGeo = new THREE.BufferGeometry();
const ffPos = new Float32Array(fireflyCount * 3);
for (let i = 0; i < fireflyCount; i++) {
  ffPos[i * 3] = (Math.random() - 0.5) * 16;
  ffPos[i * 3 + 1] = 0.5 + Math.random() * 3;
  ffPos[i * 3 + 2] = (Math.random() - 0.5) * 16;
}
ffGeo.setAttribute("position", new THREE.BufferAttribute(ffPos, 3));
const fireflies = new THREE.Points(
  ffGeo,
  new THREE.PointsMaterial({
    color: 0xffffaa,
    size: 0.15,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  })
);
scene.add(fireflies);

const clouds = new THREE.Group();
for (let c = 0; c < 4; c++) {
  const cloud = new THREE.Group();
  for (let p = 0; p < 5; p++) {
    const puff = new THREE.Mesh(
      new THREE.SphereGeometry(0.8 + Math.random() * 0.6, 8, 8),
      new THREE.MeshStandardMaterial({
        color: 0xfff8f0,
        transparent: true,
        opacity: 0.85,
        roughness: 1,
      })
    );
    puff.position.set((p - 2) * 0.9, Math.random() * 0.3, Math.random() * 0.5);
    cloud.add(puff);
  }
  cloud.position.set(-15 + c * 8, 14 + c * 0.5, -5 + c * 3);
  cloud.userData.drift = 0.15 + c * 0.05;
  clouds.add(cloud);
}
scene.add(clouds);

let lastTime = performance.now();
let elapsed = 0;

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min((now - lastTime) / 1000, 0.05);
  lastTime = now;
  elapsed += dt;

  moodBlend += (targetMood - moodBlend) * dt * 0.4;

  timeUniform.value = elapsed;

  const dusk = moodBlend;
  scene.background.lerpColors(new THREE.Color(0xc9b896), new THREE.Color(0x1a2238), dusk);
  scene.fog.color.copy(scene.background);
  scene.fog.density = THREE.MathUtils.lerp(0.028, 0.045, dusk);

  sun.color.lerpColors(new THREE.Color(0xffe4bc), new THREE.Color(0x8899cc), dusk);
  sun.intensity = THREE.MathUtils.lerp(1.35, 0.15, dusk);
  hemi.intensity = THREE.MathUtils.lerp(0.55, 0.12, dusk);
  renderer.toneMappingExposure = THREE.MathUtils.lerp(1.05, 0.75, dusk);

  waterMeshes.forEach((w) => {
    w.material.uniforms.uNight.value = dusk;
    w.material.uniforms.uDeep.value.lerpColors(
      new THREE.Color(0x1a4a5c),
      new THREE.Color(0x0a1520),
      dusk
    );
    w.material.uniforms.uShallow.value.lerpColors(
      new THREE.Color(0x4a9aaa),
      new THREE.Color(0x1a3040),
      dusk
    );
  });

  [bamboo, bamboo2, ...bonsaiList, cherry1, cherry2].forEach((g) =>
    animateVegetation(g, elapsed)
  );
  animateKite(kite, elapsed);
  animateLanterns(scene, elapsed, dusk);

  walkers.forEach((w) => updateWalker(w.agent, w.person, elapsed, dt));
  boats.forEach((b) => updateBoat(b.agent, b.boat, elapsed, dt));
  koiAgents.forEach((k) => updateKoi(k.agent, k.fish, elapsed, dt));

  const posAttr = petals.geometry.attributes.position;
  for (let i = 0; i < petalCount; i++) {
    let y = posAttr.getY(i) - petalSpeeds[i] * dt;
    let x = posAttr.getX(i) + Math.sin(elapsed + i) * dt * 0.2;
    if (y < 0) y = 10;
    posAttr.setX(i, x);
    posAttr.setY(i, y);
    posAttr.setZ(i, posAttr.getZ(i) + Math.cos(elapsed * 0.5 + i) * dt * 0.15);
  }
  posAttr.needsUpdate = true;

  fireflies.material.opacity = dusk * 0.9;
  const ffAttr = fireflies.geometry.attributes.position;
  for (let i = 0; i < fireflyCount; i++) {
    ffAttr.setY(
      i,
      ffAttr.getY(i) + Math.sin(elapsed * 2 + i * 0.7) * dt * 0.05
    );
    ffAttr.setX(
      i,
      ffAttr.getX(i) + Math.cos(elapsed * 1.3 + i) * dt * 0.08
    );
  }
  ffAttr.needsUpdate = true;

  clouds.children.forEach((cloud, i) => {
    cloud.position.x += cloud.userData.drift * dt * 0.3;
    if (cloud.position.x > 20) cloud.position.x = -22;
    cloud.children.forEach((p) => {
      p.material.opacity = THREE.MathUtils.lerp(0.85, 0.25, dusk);
    });
  });

  controls.update();
  renderer.render(scene, camera);
}

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

requestAnimationFrame(() => {
  loadingEl.classList.add("hidden");
  lastTime = performance.now();
  animate(lastTime);
});