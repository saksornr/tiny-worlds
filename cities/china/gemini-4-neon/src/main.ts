import './style.css';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

import {
  CAMERA_PRESETS,
  LANDMARKS,
  LandmarkInfo,
  MOOD_PRESETS,
  MoodId,
  WeatherId,
} from './scene/config';
import { buildDioramaBase } from './scene/dioramaBase';
import { buildWaterSystem } from './scene/waterSystem';
import { buildSkyAndLighting } from './scene/skyAndLighting';
import { buildHongyadong } from './scene/landmarks/hongyadong';
import { buildLizibaMonorail } from './scene/landmarks/lizibaMonorail';
import { buildQiansimenBridge } from './scene/landmarks/qiansimenBridge';
import { buildRafflesCity } from './scene/landmarks/rafflesCity';
import { buildOldQuarter } from './scene/landmarks/oldQuarter';
import { buildYangtzeCableway } from './scene/landmarks/yangtzeCableway';
import { buildMountainRoadsAndNeighborhoods } from './scene/landmarks/mountainRoads';
import { buildVegetation } from './scene/environment/vegetation';
import { buildAtmosphere } from './scene/environment/atmosphere';
import { buildVehicles } from './scene/life/vehicles';
import { buildInhabitants } from './scene/life/inhabitants';
import { ChongqingSoundscape } from './audio/soundscape';
import { createHud } from './ui/hud';

// =========================================================================
// 1. RENDERER, SCENE, CAMERA & POST-PROCESSING COMPOSER
// =========================================================================
const rootEl = document.getElementById('canvas-root')!;
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  40,
  window.innerWidth / window.innerHeight,
  0.25,
  400
);
const initialPreset = CAMERA_PRESETS[0];
camera.position.set(...initialPreset.position);

const renderer = new THREE.WebGLRenderer({
  antialias: true,
  powerPreference: 'high-performance',
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.06;
rootEl.appendChild(renderer.domElement);

// Subtle cinematic bloom so Hongyadong golden eaves, neon signs, headlights & sky lanterns glow richly
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  0.32, // strength (dynamically adjusted with nightFactor!)
  0.55, // radius
  0.86  // threshold
);
composer.addPass(bloomPass);
composer.addPass(new OutputPass());

// Smooth OrbitControls tailored for tabletop miniature inspection
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(...initialPreset.target);
controls.enableDamping = true;
controls.dampingFactor = 0.065;
controls.minDistance = 7.5;
controls.maxDistance = 90;
controls.maxPolarAngle = Math.PI * 0.485; // Prevent dipping beneath the wooden museum plinth
controls.minPolarAngle = 0.16;
controls.panSpeed = 0.85;
controls.rotateSpeed = 0.72;
controls.autoRotate = false;
controls.autoRotateSpeed = 0.48;
controls.update();

// =========================================================================
// 2. ASSEMBLE THE MINIATURE CHONGQING DIORAMA WORLD
// =========================================================================
const skyAndLighting = buildSkyAndLighting(scene);
scene.add(skyAndLighting.group);

const dioramaBase = buildDioramaBase();
scene.add(dioramaBase);

const waterSystem = buildWaterSystem();
scene.add(waterSystem.group);

const hongyadong = buildHongyadong();
scene.add(hongyadong.group);

const liziba = buildLizibaMonorail();
scene.add(liziba.group);

const qiansimen = buildQiansimenBridge();
scene.add(qiansimen.group);

const raffles = buildRafflesCity();
scene.add(raffles.group);

const oldQuarter = buildOldQuarter();
scene.add(oldQuarter.group);

const cableway = buildYangtzeCableway();
scene.add(cableway.group);

const roadsAndNeighborhoods = buildMountainRoadsAndNeighborhoods();
scene.add(roadsAndNeighborhoods.group);

const vegetation = buildVegetation();
scene.add(vegetation.group);

const atmosphere = buildAtmosphere(
  oldQuarter.hotpotEmitterPositions,
  oldQuarter.noodleEmitterPosition
);
scene.add(atmosphere.group);

const vehicles = buildVehicles({
  spiralRoadCurve: roadsAndNeighborhoods.spiralRoadCurve,
  northBinjiangCurve: roadsAndNeighborhoods.northBinjiangCurve,
  southBinjiangCurve: roadsAndNeighborhoods.southBinjiangCurve,
  bridgeRoadCurve: roadsAndNeighborhoods.bridgeRoadCurve,
});
scene.add(vehicles.group);

const inhabitants = buildInhabitants();
scene.add(inhabitants.group);

const soundscape = new ChongqingSoundscape();

// =========================================================================
// 3. INTERACTION STATE: CAMERA GLIDE, FOLLOW MODES, MOODS & RAYCASTING
// =========================================================================
let timeOfDay = MOOD_PRESETS.dusk.time; // Opens in iconic Chongqing Golden Dusk!
let targetTimeOfDay: number | null = null;
let cycleRunning = false;
let currentWeather: WeatherId = 'mist';
let followMode: 'none' | 'cableway' = 'none';

interface CameraTween {
  startPos: THREE.Vector3;
  endPos: THREE.Vector3;
  startTarget: THREE.Vector3;
  endTarget: THREE.Vector3;
  progress: number;
  duration: number;
}
let cameraTween: CameraTween | null = null;

function glideCameraTo(
  pos: [number, number, number],
  target: [number, number, number],
  duration = 1.15
) {
  followMode = 'none';
  cameraTween = {
    startPos: camera.position.clone(),
    endPos: new THREE.Vector3(...pos),
    startTarget: controls.target.clone(),
    endTarget: new THREE.Vector3(...target),
    progress: 0,
    duration,
  };
}

// Cancel camera glide / follow mode immediately when the user orbits or pans manually
controls.addEventListener('start', () => {
  cameraTween = null;
  followMode = 'none';
});

const landmarkById = new Map<string, LandmarkInfo>(LANDMARKS.map((l) => [l.id, l]));

const triggerLandmarkAction = (landmarkId: string) => {
  soundscape.playPentatonicChime(landmarkId.length);
  switch (landmarkId) {
    case 'hongyadong':
      hongyadong.pulseLanterns();
      break;
    case 'liziba':
      liziba.triggerCameraFlashes();
      break;
    case 'raffles':
      atmosphere.launchSkyLanterns(12);
      break;
    case 'qiansimen':
      qiansimen.pulseBridgeLights();
      break;
    case 'hotpot':
      oldQuarter.stokeHotpot();
      atmosphere.burstHotpotSteam();
      break;
    case 'cableway':
      followMode = followMode === 'cableway' ? 'none' : 'cableway';
      break;
    case 'jiefangbei': {
      const lm = landmarkById.get('jiefangbei');
      if (lm) glideCameraTo(lm.cameraPosition, lm.cameraTarget, 1.0);
      break;
    }
  }
};

const hud = createHud({
  onSelectCameraPreset(presetId) {
    const preset = CAMERA_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    hud.setActiveViewpoint(presetId);
    glideCameraTo(preset.position, preset.target);
    soundscape.playPentatonicChime(CAMERA_PRESETS.indexOf(preset));
  },
  onSelectMood(moodId: MoodId) {
    cycleRunning = false;
    targetTimeOfDay = MOOD_PRESETS[moodId].time;
    hud.setActiveMood(moodId);
    soundscape.playPentatonicChime(2);
  },
  onTimeSliderChange(val) {
    cycleRunning = false;
    targetTimeOfDay = null;
    timeOfDay = val;
    hud.setActiveMood(null);
    hud.updateTimeDisplay(timeOfDay);
  },
  onToggleCycle() {
    cycleRunning = !cycleRunning;
    if (cycleRunning) {
      targetTimeOfDay = null;
      hud.setActiveMood(null);
    }
    return cycleRunning;
  },
  onSelectWeather(w: WeatherId) {
    currentWeather = w;
    hud.setActiveWeather(w);
  },
  onReleaseLanterns() {
    atmosphere.launchSkyLanterns(12);
    soundscape.playPentatonicChime(4);
  },
  onToggleAudio() {
    return soundscape.toggle();
  },
  onToggleAutoRotate() {
    controls.autoRotate = !controls.autoRotate;
    return controls.autoRotate;
  },
  onSelectLandmark(lm) {
    hud.showLandmarkCard(lm);
    hud.setActiveViewpoint(null);
    glideCameraTo(lm.cameraPosition, lm.cameraTarget);
    soundscape.playPentatonicChime(LANDMARKS.indexOf(lm));
  },
  onTriggerLandmarkAction(id) {
    triggerLandmarkAction(id);
  },
});

// Direct 3D Raycasting on landmarks (distinguish clean clicks from orbit drags)
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let pointerDownPos = { x: 0, y: 0 };

const clickableObjects: THREE.Object3D[] = [
  ...hongyadong.clickableRoots,
  ...liziba.clickableRoots,
  ...qiansimen.clickableRoots,
  ...raffles.clickableRoots,
  oldQuarter.jiefangbeiRoot,
  oldQuarter.hotpotRoot,
  ...cableway.clickableRoots,
];

renderer.domElement.addEventListener('pointerdown', (e) => {
  pointerDownPos = { x: e.clientX, y: e.clientY };
});

renderer.domElement.addEventListener('pointerup', (e) => {
  const moved = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
  if (moved > 6) return; // User was orbiting or panning

  const rect = renderer.domElement.getBoundingClientRect();
  pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(clickableObjects, true);
  if (hits.length > 0) {
    let curr: THREE.Object3D | null = hits[0].object;
    while (curr) {
      const id = curr.userData?.landmarkId as string | undefined;
      if (id && landmarkById.has(id)) {
        const lm = landmarkById.get(id)!;
        hud.showLandmarkCard(lm);
        triggerLandmarkAction(id);
        return;
      }
      curr = curr.parent;
    }
  }
});

// Resize handling
window.addEventListener('resize', () => {
  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
  composer.setSize(w, h);
});

// Expose clean debug / inspection handle on window for verification
(window as unknown as Record<string, unknown>).__CHONGQING_DIORAMA__ = {
  setMood(m: MoodId) {
    cycleRunning = false;
    targetTimeOfDay = null;
    timeOfDay = MOOD_PRESETS[m].time;
    hud.setActiveMood(m);
    hud.updateTimeDisplay(timeOfDay);
  },
  setWeather(w: WeatherId) {
    currentWeather = w;
    hud.setActiveWeather(w);
  },
  setCameraPreset(id: string) {
    const p = CAMERA_PRESETS.find((c) => c.id === id);
    if (!p) return;
    cameraTween = null;
    followMode = 'none';
    camera.position.set(...p.position);
    controls.target.set(...p.target);
    controls.update();
    hud.setActiveViewpoint(id);
  },
  launchLanterns() {
    atmosphere.launchSkyLanterns(14);
  },
  openLandmark(id: string) {
    const lm = landmarkById.get(id);
    if (lm) hud.showLandmarkCard(lm);
  },
  closeLandmark() {
    hud.hideLandmarkCard();
  },
};

// =========================================================================
// 4. MAIN ANIMATION LOOP
// =========================================================================
const clock = new THREE.Clock();
const cabinTargetPos = new THREE.Vector3();
const cabinCamGoal = new THREE.Vector3();

hud.updateTimeDisplay(timeOfDay);

function animate() {
  requestAnimationFrame(animate);

  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.elapsedTime;

  // Smooth mood / time-of-day interpolation
  if (cycleRunning) {
    timeOfDay = (timeOfDay + dt * 0.42) % 24;
    hud.updateTimeDisplay(timeOfDay);
  } else if (targetTimeOfDay !== null) {
    let diff = targetTimeOfDay - timeOfDay;
    if (diff > 12) diff -= 24;
    if (diff < -12) diff += 24;
    if (Math.abs(diff) < 0.02) {
      timeOfDay = targetTimeOfDay;
      targetTimeOfDay = null;
    } else {
      timeOfDay = (timeOfDay + diff * Math.min(1, dt * 4.5) + 24) % 24;
    }
    hud.updateTimeDisplay(timeOfDay);
  }

  // Camera glide tween
  if (cameraTween) {
    cameraTween.progress += dt / cameraTween.duration;
    const t = Math.min(1, cameraTween.progress);
    const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    camera.position.lerpVectors(cameraTween.startPos, cameraTween.endPos, ease);
    controls.target.lerpVectors(cameraTween.startTarget, cameraTween.endTarget, ease);
    if (t >= 1) cameraTween = null;
  } else if (followMode === 'cableway') {
    cableway.getCabinWorldPos(0, cabinTargetPos);
    cabinCamGoal.copy(cabinTargetPos).add(new THREE.Vector3(-8.5, 4.2, 6.2));
    camera.position.lerp(cabinCamGoal, Math.min(1, dt * 3.0));
    controls.target.lerp(cabinTargetPos, Math.min(1, dt * 4.5));
  }

  controls.update();

  // Update sky, lighting, fog & bloom
  const lightState = skyAndLighting.update(timeOfDay, elapsed, currentWeather);
  const nf = lightState.nightFactor;
  bloomPass.strength = 0.16 + nf * 0.34;
  renderer.toneMappingExposure = 1.02 + nf * 0.14;

  // Update all world systems
  const rainLevel = currentWeather === 'rain' ? 1.0 : 0.0;
  waterSystem.update(
    elapsed,
    lightState.sunDir,
    lightState.skyHorizonColor,
    lightState.sunColor,
    nf,
    rainLevel
  );
  hongyadong.update(elapsed, nf);
  liziba.update(dt, elapsed, nf);
  qiansimen.update(elapsed, nf);
  raffles.update(elapsed, nf);
  oldQuarter.update(elapsed, nf);
  cableway.update(dt, elapsed, nf);
  roadsAndNeighborhoods.update(nf);
  vegetation.update(elapsed);
  atmosphere.update(dt, elapsed, nf, currentWeather);
  vehicles.update(dt, elapsed, nf);
  inhabitants.update(dt, elapsed);
  soundscape.update(dt, currentWeather);

  // Project 3D landmark pins cleanly onto screen
  hud.updatePinsProjection(camera, window.innerWidth, window.innerHeight);

  composer.render();
}

animate();
