import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import {
  createDioramaBase,
  createPavilion,
  createPond,
  createCurvedBridge,
  createStonePathWithPoints,
  createRockCluster,
  createBambooClump,
  createBonsai,
  createTree,
  createLantern,
  createWaterfall,
  createSteppingStones,
  createCloud,
  createMountainRange,
  createLeafGeometry,
  waterUniforms,
  createBoats
} from './procedural.js';
import { createInhabitants } from './characters.js';
import { createAtmosphere } from './atmosphere.js';

/* -------------------------------------------------------------------------
   The Miniature Chinese World — scene assembly & animation state
------------------------------------------------------------------------- */

const GOLDEN_COLOR = new THREE.Color(0xffd79a);
const NIGHT_COLOR = new THREE.Color(0x6f9cff);
const WATER_DEEP_COLOR = new THREE.Color(0x0b3539);
const WATER_SHALLOW_COLOR = new THREE.Color(0x3e8f86);

function damp(current, target, lambda, dt) {
  return THREE.MathUtils.lerp(current, target, 1 - Math.exp(-lambda * dt));
}

export function createWorld(scene, camera, renderer) {
  // Local scene-wide references used by the animation loop.
  // NOTE: sunLight/hemiLight/ambientLight are hoisted once so the update loop below
  // can reference them without redeclaring (previous duplicate declaration bug).
  const sunLight = new THREE.DirectionalLight(0xffe0ad, 1.8);
  const hemiLight = new THREE.HemisphereLight(0xbcd8e8, 0x6d7d48, 0.72);
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.12);
  const atmosphere = createAtmosphere(scene);
  const koi = [];
  const lanternGroups = [];
  const waterfallParticles = null;

  const world = {
    scene,
    camera,
    renderer,
    controls: null,
    landmarkMeshes: [],
    landmarkPulse: [],
    state: {
      mood: 0,
      targetMood: 0,
      breeze: 1,
      time: 0,
      autoRotate: true
    },
    update(dt, state = world.state) {
      world.time += dt;
      state.mood = damp(state.mood, state.targetMood, 0.48, dt);

      // ---- lighting & atmosphere mood interpolation ----
      const mood = state.mood;
      const dayFactor = 1 - mood;

      const sunColor = GOLDEN_COLOR.clone().lerp(NIGHT_COLOR, mood);
      const hemiSky = new THREE.Color(0xbcd8e8).clone().lerp(new THREE.Color(0x0b1a2d), mood);
      const hemiGround = new THREE.Color(0x6d7d48).clone().lerp(new THREE.Color(0x1b2725), mood);

      sunLight.color.copy(sunColor);
      sunLight.intensity = THREE.MathUtils.lerp(1.75, 0.34, mood);
      hemiLight.color.copy(hemiSky);
      hemiLight.groundColor.copy(hemiGround);
      hemiLight.intensity = THREE.MathUtils.lerp(0.72, 0.22, mood);

      // scene fog
      scene.fog.color.copy(new THREE.Color(0xa9c7bb)).lerp(new THREE.Color(0x07131c), mood);
      scene.fog.density = THREE.MathUtils.lerp(0.0068, 0.0115, mood);

      // water palette
      waterUniforms.uDeep.value.lerpColors(WATER_DEEP_COLOR, WATER_SHALLOW_COLOR, dayFactor);
      waterUniforms.uShallow.value.copy(WATER_DEEP_COLOR).lerp(WATER_SHALLOW_COLOR, dayFactor);
      waterUniforms.uSunColor.value.copy(sunColor);

      // sky / clouds / stars / particles
      atmosphere.sky.update(dt, state.breeze, world.time, mood);
      atmosphere.clouds.update(dt, state.breeze, world.time);
      atmosphere.pollen.update(dt, state.breeze, world.time);
      atmosphere.petals.update(dt, state.breeze, world.time);
      atmosphere.fireflies.update(dt, state.breeze, world.time);

      // animated garden life
      animatedSway.forEach((item) => item.update(dt, state.breeze, world.time));
      koi.forEach((koi) => koi.update(dt, state.breeze, world.time));
      world.inhabitants.update(dt, state.breeze, world.time);
      waterfallParticles.update(dt, world.time);
      lanternGroups.forEach((group) => group.update(dt, state.breeze, world.time));
      world.boats.update(dt, state.breeze, world.time);

      // gentle breathing / shimmer on pond edge highlights
      waterUniforms.uTime.value = world.time;

      // decay click pulses
      world.landmarkPulse.forEach((pulse, index) => {
        pulse *= Math.exp(-dt * 2.4);
      });

      controls.update(dt);
      return world;
    },
    setMood(mood) {
      state.targetMood = mood === 'night' ? 1 : 0;
    },
    setBreeze(enabled) {
      state.breeze = enabled ? 1 : 0;
    },
    setAutoRotate(value) {
      state.autoRotate = value;
      controls.autoRotate = value;
    },
    getLandmarks() {
      return landmarkMeshes.map((mesh) => ({
        object: mesh,
        title: mesh.userData.landmarkTitle,
        text: mesh.userData.landmarkText
      }));
    },
    pick(camera, pointer) {
      const rect = renderer.domElement.getBoundingClientRect();
      const x = ((pointer.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((pointer.clientY - rect.top) / rect.height) * 2 + 1;
      const raycaster = new THREE.Raycaster();
      raycaster.setFromCamera({ x, y, z: 0 }, camera);
      const hits = raycaster.intersectObjects(landmarkMeshes, false);
      if (!hits.length) return null;
      return landmarkMeshes[hits[0].object.userData.landmarkIndex] || null;
    },
    triggerLandmark(index) {
      const landmark = landmarkMeshes[index];
      if (!landmark) return;
      landmarkPulse.push({ object: landmark, start: world.time });
      // brief soft expanding ring around the landmark
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(1.4, 1.5, 48),
        new THREE.MeshBasicMaterial({
          color: 0xffd79a,
          transparent: true,
          opacity: 0.55,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.copy(landmark.getWorldPosition(new THREE.Vector3()));
      scene.add(ring);
      ring.userData.ring = true;
      world.landmarkPulseRing = ring;
    },
    updateLandmarkPulse(dt) {
      // Remove any lingering pulse rings left behind
      if (!world.landmarkPulseRing) return;
      const ring = world.landmarkPulseRing;
      ring.scale = 1 + world.time * 0.9;
      ring.material.opacity = Math.max(0, 0.55 * (1 - world.time * 0.9));
      if (ring.scale > 9) {
        scene.remove(ring);
        ring.geometry.dispose();
        ring.material.dispose();
        world.landmarkPulseRing = null;
      }
    }
  };

  /* ---------------- Scene foundation ---------------- */
  sunLight.position.set(-26, 34, 18);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 8;
  sunLight.shadow.camera.far = 90;
  sunLight.shadow.camera.left = -42;
  sunLight.shadow.camera.right = 42;
  sunLight.shadow.camera.top = 42;
  sunLight.shadow.camera.bottom = -42;
  sunLight.shadow.bias = -0.0004;
  scene.add(sunLight);

  const hemiLight = new THREE.HemisphereLight(0xbcd8e8, 0x6d7d48, 0.72);
  scene.add(hemiLight);

  const ambientLight = new THREE.AmbientLight(0xffffff, 0.12);
  scene.add(ambientLight);

  scene.fog = new THREE.FogExp2(0xa9c7bb, 0.0068);

  /* ---------------- Sky & atmosphere ---------------- */
  const atmosphere = createAtmosphere(scene);
  atmosphere.sky.update(0, 1, 0, 0);
  atmosphere.clouds.update(0, 1, 0);

  /* ---------------- Diorama base & garden layout ---------------- */
  const garden = createDioramaBase();
  scene.add(garden);

  // winding stone paths leading through the garden
  const pathMain = createStonePathWithPoints([
    [20.5, 0, 11.5], [14.5, 0, 9.8], [8.2, 0, 9.6],
    [0, 0, 8.8], [-7.5, 0, 9.4], [-13.8, 0, 8.8], [-18.2, 0, 10.2]
  ], 1.55);
  scene.add(pathMain);
  scene.add(createStonePathWithPoints([
    [17.5, 0, 7.2], [12.5, 0, 6.2], [6.5, 0, 5.8], [0, 0, 5.4], [-6, 0, 5.2], [-12, 0, 4.4]
  ], 1.25));

  // stepping stones along the main path
  scene.add(createSteppingStones(
    [[16.8, 0, 10.4], [12.8, 0, 9.9], [9.4, 0, 9.3], [3.8, 0, 8.6], [-4.8, 0, 8.8]],
    5
  ));

  /* Central koi pond */
  const pond = createPond(9.2, 0, -5.0, 8);
  scene.add(pond);
  pond.userData.landmarkIndex = 0;
  pond.userData.landmarkTitle = '锦池 · Koi Pond';
  pond.userData.landmarkText = '碧波映日，锦鲤穿梭莲香之间，仿佛时间在此被温柔收藏。';
  world.landmarkMeshes.push(pond);

  /* Moving boats gliding through the koi pond */
  const boats = createBoats(4, 9.2);
  scene.add(boatGroups(boats));
  world.boats = boats;

  /* Curved bridge spanning the pond */
  const bridge = createCurvedBridge([-11.5, 0, -6.4], [11.5, 0, -6.4], 2.55, 2.5);
  scene.add(bridge);
  bridge.userData.landmarkIndex = 1;
  bridge.userData.landmarkTitle = '弧桥 · Curved Bridge';
  bridge.userData.landmarkText = '桥卧碧波之上，一桥烟雨，人行其上，皆是清梦。';
  world.landmarkMeshes.push(bridge);

  /* Central pavilions */
  const mainPavilion = createPavilion(1.08, 'main-pavilion');
  mainPavilion.position.set(-12.5, 0, 7.2);
  scene.add(mainPavilion);
  mainPavilion.userData.landmarkIndex = 2;
  mainPavilion.userData.landmarkTitle = '南北阁 · Main Pavilion';
  mainPavilion.userData.landmarkText = '阁身层叠，檐角轻翘；北阁静听风过，南阁照见云影。';
  world.landmarkMeshes.push(mainPavilion);

  const companionPavilion = createPavilion(0.68, 'companion-pavilion');
  companionPavilion.position.set(12.8, 0, 7.0);
  scene.add(companionPavilion);
  companionPavilion.userData.landmarkIndex = 3;
  companionPavilion.userData.landmarkTitle = '小阁 · Companion Pavilion';
  companionPavilion.userData.landmarkText = '小小孤阁，亭中一灯，与远山共守一段安宁。';
  world.landmarkMeshes.push(companionPavilion);

  /* Rock garden + waterfall feeding the pond */
  const rockGarden = createRockCluster(3.8, 7);
  rockGarden.position.set(16.0, -0.35, -1.2);
  scene.add(rockGarden);

  const waterfall = createWaterfall(13.4, -2.2, 2.1);
  scene.add(waterfall);

  /* Bamboo groves */
  const bambooClumps = [];
  [
    [-17.5, 0, 2.8, 1.0],
    [-19.5, 0, -7.8, 0.86],
    [17.0, 0, 8.6, 0.94],
    [18.8, 0, -6.4, 0.78],
    [-16.0, 0, -8.8, 0.76]
  ].forEach(([x, z, scale]) => {
    const clump = createBambooClump(scale);
    clump.group.position.set(x, 0, z);
    scene.add(clump.group);
    bambooClumps.push(clump);
  });

  /* Bonsai & garden trees */
  const bonsaiTrees = [];
  const bonsaiSpecs = [
    [-7.2, 0, 10.8, 1.0],
    [7.6, 0, 11.4, 0.82],
    [-11.8, 0, -8.8, 0.8],
    [11.2, 0, 2.2, 0.7]
  ];
  bonsaiSpecs.forEach(([x, z, scale]) => {
    const bonsai = createBonsai(scale);
    bonsai.group.position.set(x, 0, z);
    scene.add(bonsai.group);
    bonsaiTrees.push(bonsai);
  });

  const treeSpecs = [
    [-8.8, 0, 13.0, 1.15, true],
    [8.2, 0, 13.2, 1.05, true],
    [17.2, 0, 9.8, 1.25, false],
    [-18.4, 0, 9.6, 1.15, true],
    [2.0, 0, -11.2, 1.05, false]
  ];
  treeSpecs.forEach(([x, z, scale, blossom]) => {
    const tree = createTree(scale, blossom);
    tree.group.position.set(x, 0, z);
    scene.add(tree.group);
  });

  /* Decorative blossoms & flower beds around the pond */
  const flowerBedGroup = new THREE.Group();
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2;
    const r = 10.6 + Math.random() * 1.2;
    const flower = new THREE.Group();
    const petalMat = i % 3 === 0
      ? new THREE.MeshStandardMaterial({ color: 0xffc7d8, roughness: 0.6 })
      : new THREE.MeshStandardMaterial({ color: 0xffd9a4, roughness: 0.65 });
    const petal = new THREE.Mesh(new THREE.SphereGeometry(0.11 + Math.random() * 0.07, 6, 5), petalMat);
    petal.position.set(Math.cos(a) * r, 0.25, Math.sin(a) * r);
    petal.scale.set(1, 0.8, 1);
    flower.add(petals: petal);
    flower.position.copy(pond.position);
    flower.position.x += Math.cos(a) * r;
    flower.position.z += Math.sin(a) * r;
    flower.userData.phase = Math.random() * Math.PI * 2;
    flower.userData.baseY = 0.25;
    flowerBedGroup.add(flower);
  }
  scene.add(flowerBedGroup);

  /* Stone guardian lions near the pavilion */
  const lionMat = new THREE.MeshStandardMaterial({ color: 0x8f8a78, roughness: 0.9 });
  [-10.6, 10.8].forEach((x, idx) => {
    const lion = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.55, 0.6), lionMat);
    body.position.y = 0.3;
    lion.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 6), lionMat);
    head.position.set(0, 0.68, -0.12);
    lion.add(head);
    const ant = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.3, 0.4), lionMat);
    ant.position.set(0, 0.25, 0.38);
    lion.add(ant);
    lion.position.set(x, 0, 7.2);
    scene.add(lion);
  });

  /* Lanterns — glowing accents throughout the garden */
  const lanternGroups = [];
  const lanternSpots = [
    [-4.8, 1.4, 5.2], [4.8, 1.4, 5.4], [-16.2, 1.5, 2.2], [16.8, 1.5, 5.4],
    [-8.5, 1.8, -2.4], [8.2, 1.8, -2.6], [-1.4, 2.4, 1.8], [3.2, 2.5, 1.8],
    [12.0, 1.5, 10.4], [-13.2, 1.5, 10.4], [-3.0, 2.2, -7.0], [3.4, 2.2, -7.0]
  ];
  lanternSpots.forEach(([x, y, z]) => {
    const lantern = createLantern(x, y, z, 0.9, 0.85);
    scene.add(lantern.group);
    lanternGroups.push(lantern);
  });

  /* Distant mountains & drifting clouds */
  const mountains = createMountainRange();
  scene.add(mountains);

  /* ---------------- Camera, controls & post-processing ---------------- */
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 2.0, 0);
  controls.enableDamping = true;
  controls.dampingFactor = 0.055;
  controls.minDistance = 13;
  controls.maxDistance = 82;
  controls.maxPolarAngle = Math.PI * 0.495;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.32;
  controls.update();
  world.controls = controls;

  // Bloom makes lantern light and magical particles feel luminous.
  const composer = new EffectComposer(renderer);
  const renderPass = new RenderPass(scene, camera);
  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    0.72,
    0.55,
    0.16
  );
  const outputPass = new OutputPass();
  composer.addPass(renderPass);
  composer.addPass(bloomPass);
  composer.addPass(outputPass);
  world.composer = composer;

  /* ---------------- Pulse effects & helpers ---------------- */
  world.koi = pond.userData.koi;
  world.waterfallParticles = waterfall.userData.particles;
  world.inhabitants = null;
  world.animatedSway = [...bambooClumps, ...bonsaiTrees];
  world.landmarkPulseRing = null;

  // populate inhabitants with routes through the garden
  const palette = [0xb84b3e, 0x3d7f66, 0x6f6c9e, 0xd9a06a];
  world.inhabitants = createInhabitants(scene, palette);
  // give flower beds a gentle bob
  scene.userData.flowerBeds = flowerBedGroup;

  return world;
}

