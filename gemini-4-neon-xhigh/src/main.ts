import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

import { createProceduralTextures } from './world/textures';
import { buildTerrainAndPlinth } from './world/plinthAndTerrain';
import { buildWaterSystem } from './world/water';
import { buildArchitecture } from './world/architecture';
import { buildNatureSystem } from './world/nature';
import { buildLivingWorld } from './world/livingWorld';
import { buildAtmosphere, WeatherMode } from './world/atmosphere';
import { ChineseSoundscape } from './world/soundscape';
import { getWaterSDF, LANDMARKS } from './world/terrainMath';

type CameraViewId = 'overview' | 'north' | 'south' | 'bridge' | 'courtyard' | 'boat';

interface CameraPreset {
  position: THREE.Vector3;
  target: THREE.Vector3;
}

const CAMERA_PRESETS: Record<Exclude<CameraViewId, 'boat'>, CameraPreset> = {
  overview: {
    position: new THREE.Vector3(21.5, 16.5, 25.5),
    target: new THREE.Vector3(-0.3, 1.2, 0.2),
  },
  north: {
    position: new THREE.Vector3(8.2, 9.2, 4.4),
    target: new THREE.Vector3(LANDMARKS.northPavilion.x, LANDMARKS.northPavilion.y + 2.6, LANDMARKS.northPavilion.z),
  },
  south: {
    position: new THREE.Vector3(8.8, 6.2, 12.6),
    target: new THREE.Vector3(LANDMARKS.southPavilion.x + 0.8, LANDMARKS.southPavilion.y + 1.5, LANDMARKS.southPavilion.z),
  },
  bridge: {
    position: new THREE.Vector3(7.6, 5.2, 4.8),
    target: new THREE.Vector3(-0.6, 1.4, -0.9),
  },
  courtyard: {
    position: new THREE.Vector3(2.8, 8.2, 1.6),
    target: new THREE.Vector3(LANDMARKS.zenCourtyard.x - 0.1, LANDMARKS.zenCourtyard.y + 0.85, LANDMARKS.zenCourtyard.z + 0.3),
  },
};

function formatTime(hours: number): string {
  const norm = ((hours % 24) + 24) % 24;
  const h = Math.floor(norm);
  const m = Math.floor((norm - h) * 60);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

async function initApp() {
  // Wait briefly for Noto Serif SC webfont so 3D calligraphy plaques render authentic strokes!
  if (document.fonts && document.fonts.ready) {
    await Promise.race([
      document.fonts.ready,
      new Promise((resolve) => window.setTimeout(resolve, 1600)),
    ]);
  }
  const container = document.getElementById('canvas-container')!;

  // ------------------------------------------------------------
  // 1. Renderer, Scene & Camera
  // ------------------------------------------------------------
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    38,
    window.innerWidth / window.innerHeight,
    0.2,
    240
  );
  camera.position.copy(CAMERA_PRESETS.overview.position);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.065;
  controls.target.copy(CAMERA_PRESETS.overview.target);
  controls.minDistance = 6.5;
  controls.maxDistance = 54;
  controls.minPolarAngle = 0.14;
  controls.maxPolarAngle = Math.PI * 0.48;
  controls.autoRotate = false;
  controls.autoRotateSpeed = 0.42;

  // ------------------------------------------------------------
  // 2. Post-Processing (Selective Cinematic Bloom for Lanterns & Glints)
  // ------------------------------------------------------------
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));

  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    0.38,
    0.55,
    0.84
  );
  composer.addPass(bloomPass);
  composer.addPass(new OutputPass());

  // ------------------------------------------------------------
  // 3. Build The Miniature Chinese World (南北阁)
  // ------------------------------------------------------------
  const textures = createProceduralTextures();
  const terrainPlinth = buildTerrainAndPlinth(textures);
  const waterSystem = buildWaterSystem(textures);
  const architecture = buildArchitecture(textures);
  const nature = buildNatureSystem();
  const livingWorld = buildLivingWorld();
  const atmosphere = buildAtmosphere(scene, textures, nature.blossomOrigins);
  const soundscape = new ChineseSoundscape();

  scene.add(
    terrainPlinth.group,
    waterSystem.group,
    architecture.group,
    nature.group,
    livingWorld.group,
    atmosphere.group
  );

  // ------------------------------------------------------------
  // 4. Camera Transitions & Boat-Follow POV
  // ------------------------------------------------------------
  let activeView: CameraViewId = 'overview';
  let transitionActive = false;
  const desiredCamPos = CAMERA_PRESETS.overview.position.clone();
  const desiredTarget = CAMERA_PRESETS.overview.target.clone();

  const setView = (view: CameraViewId, instant = false) => {
    activeView = view;
    document.querySelectorAll('#view-buttons .dock-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-view') === view);
    });
    if (view === 'boat') {
      transitionActive = false;
      controls.autoRotate = false;
      updateOrbitButton();
      if (instant) {
        const pose = livingWorld.getLeadBoatPose();
        camera.position
          .copy(pose.position)
          .addScaledVector(pose.tangent, -5.2)
          .add(new THREE.Vector3(0, 4.3, 0));
        controls.target
          .copy(pose.position)
          .addScaledVector(pose.tangent, 1.9)
          .add(new THREE.Vector3(0, 0.45, 0));
        controls.update();
      }
    } else {
      const preset = CAMERA_PRESETS[view];
      desiredCamPos.copy(preset.position);
      desiredTarget.copy(preset.target);
      if (instant) {
        camera.position.copy(preset.position);
        controls.target.copy(preset.target);
        controls.update();
        transitionActive = false;
      } else {
        transitionActive = true;
      }
    }
  };

  // Stop automated transition when user manually grabs camera
  controls.addEventListener('start', () => {
    transitionActive = false;
    if (activeView === 'boat') {
      activeView = 'overview';
      document.querySelectorAll('#view-buttons .dock-btn').forEach((btn) => {
        btn.classList.toggle('active', false);
      });
    }
  });

  // ------------------------------------------------------------
  // 5. Raycasting Interactions (Click Water -> Ripples & Koi, Click Landmark -> Poetic Toast)
  // ------------------------------------------------------------
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let pointerDownPos = { x: 0, y: 0 };

  const toastEl = document.getElementById('landmark-toast')!;
  const toastCn = document.getElementById('landmark-cn')!;
  const toastEn = document.getElementById('landmark-en')!;
  const toastPoem = document.getElementById('landmark-poem')!;
  const toastDesc = document.getElementById('landmark-desc')!;
  let toastTimeout: number | null = null;

  const showLandmarkToast = (id: string) => {
    const info = architecture.landmarks.get(id);
    if (!info) return;
    toastCn.textContent = info.nameCn;
    toastEn.textContent = info.nameEn;
    toastPoem.textContent = info.poem;
    toastDesc.textContent = info.description;
    toastEl.classList.remove('hidden');
    if (toastTimeout !== null) window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => {
      toastEl.classList.add('hidden');
    }, 9000);
  };

  document.getElementById('landmark-close')!.addEventListener('click', () => {
    toastEl.classList.add('hidden');
  });

  renderer.domElement.addEventListener('pointerdown', (e) => {
    pointerDownPos = { x: e.clientX, y: e.clientY };
  });

  renderer.domElement.addEventListener('pointerup', (e) => {
    // Only treat as click if user didn't drag-orbit
    if (Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y) > 6) {
      return;
    }
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);

    // 1. Check landmark structures first
    const archHits = raycaster.intersectObjects(architecture.interactables, true);
    if (archHits.length > 0) {
      const lmId = archHits[0].object.userData.landmarkId as string | undefined;
      if (lmId) {
        showLandmarkToast(lmId);
        soundscape.playTempleChime();
        // Delightful extra micro-surprise: release a warm sky lantern near the clicked pavilion at dusk/night!
        const info = architecture.landmarks.get(lmId);
        if (info && (lmId === 'northPavilion' || lmId === 'southPavilion' || lmId === 'zenCourtyard')) {
          atmosphere.spawnSkyLantern(
            info.position.clone().add(new THREE.Vector3((Math.random() - 0.5) * 1.2, 0.8, (Math.random() - 0.5) * 1.2))
          );
        }
        return;
      }
    }

    // 2. Check Jade Water Surface for ripple rings & Koi attraction!
    const waterHits = raycaster.intersectObject(waterSystem.waterMesh, false);
    if (waterHits.length > 0) {
      const pt = waterHits[0].point;
      if (getWaterSDF(pt.x, pt.z) < -0.06) {
        waterSystem.addRipple(pt.x, pt.z, 1.15);
        livingWorld.attractKoiTo(pt.x, pt.z);
        soundscape.playWaterDrop();
      }
    }
  });

  // ------------------------------------------------------------
  // 6. Wire Up UI Controls
  // ------------------------------------------------------------
  const timeSlider = document.getElementById('time-slider') as HTMLInputElement;
  const timeReadout = document.getElementById('time-readout')!;
  const moodButtons = document.querySelectorAll('#mood-buttons .dock-btn');

  const applyTime = (hours: number, activeMoodBtn?: Element | null, instant = false) => {
    atmosphere.setTimeOfDay(hours, instant);
    timeSlider.value = String(hours);
    timeReadout.textContent = formatTime(hours);
    moodButtons.forEach((b) => {
      b.classList.toggle('active', b === activeMoodBtn);
    });
  };

  moodButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const hrs = parseFloat(btn.getAttribute('data-time') || '17.2');
      applyTime(hrs, btn);
    });
  });

  timeSlider.addEventListener('input', () => {
    const hrs = parseFloat(timeSlider.value);
    applyTime(hrs, null);
  });

  document.querySelectorAll('#view-buttons .dock-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const v = btn.getAttribute('data-view') as CameraViewId;
      if (v) setView(v);
    });
  });

  const weatherButtons = document.querySelectorAll('[data-weather]');
  const setWeatherUI = (mode: WeatherMode) => {
    atmosphere.setWeather(mode);
    weatherButtons.forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-weather') === mode);
    });
  };
  weatherButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      setWeatherUI(btn.getAttribute('data-weather') as WeatherMode);
    });
  });

  // Interactive Sky Lantern & Water Lotus Lantern Launchers
  document.getElementById('btn-sky-lantern')!.addEventListener('click', () => {
    atmosphere.spawnSkyLantern(new THREE.Vector3(0 + (Math.random() - 0.5) * 4, 2.8, -4.5 + (Math.random() - 0.5) * 3));
    atmosphere.spawnSkyLantern(new THREE.Vector3(7.5 + (Math.random() - 0.5) * 2.5, 2.2, -7.2 + (Math.random() - 0.5) * 2.5));
    soundscape.playTempleChime();
  });

  document.getElementById('btn-water-lantern')!.addEventListener('click', () => {
    atmosphere.spawnWaterLantern(0.0 + Math.random() * 0.12);
    atmosphere.spawnWaterLantern(0.18 + Math.random() * 0.14);
    soundscape.playWaterDrop();
  });

  // Sound toggle
  const btnSound = document.getElementById('btn-sound')!;
  btnSound.addEventListener('click', () => {
    const on = soundscape.toggle();
    btnSound.classList.toggle('active', on);
    btnSound.querySelector('.pill-label')!.textContent = on ? 'Sound: On' : 'Sound: Off';
  });

  // Auto-orbit toggle
  const btnOrbit = document.getElementById('btn-orbit')!;
  const updateOrbitButton = () => {
    btnOrbit.classList.toggle('active', controls.autoRotate);
  };
  btnOrbit.addEventListener('click', () => {
    if (activeView === 'boat') setView('overview');
    controls.autoRotate = !controls.autoRotate;
    updateOrbitButton();
  });

  // Hide / Restore HUD showcase toggle
  const btnHud = document.getElementById('btn-hud')!;
  const btnRestoreHud = document.getElementById('btn-restore-hud')!;
  const toggleHud = () => {
    const hidden = document.body.classList.toggle('hud-hidden');
    btnRestoreHud.classList.toggle('hidden', !hidden);
  };
  btnHud.addEventListener('click', toggleHud);
  btnRestoreHud.addEventListener('click', toggleHud);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'h' || e.key === 'H') toggleHud();
  });

  // Responsive Resize
  window.addEventListener('resize', () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    composer.setSize(w, h);
  });

  // Expose light inspection API for local testing / showcase verification
  (window as unknown as Record<string, unknown>).__NANBEIGE__ = {
    setTime: (hours: number, instant = false) => applyTime(hours, null, instant),
    setView: (view: CameraViewId, instant = false) => setView(view, instant),
    setWeather: (mode: WeatherMode) => setWeatherUI(mode),
    spawnLanterns: () => {
      const spots = [
        new THREE.Vector3(-4.2, 7.6, -6.2),
        new THREE.Vector3(4.5, 8.8, -5.0),
        new THREE.Vector3(8.2, 6.2, -7.2),
        new THREE.Vector3(-6.8, 6.8, 1.5),
        new THREE.Vector3(3.4, 9.6, -2.5),
        new THREE.Vector3(-1.2, 10.2, -6.8),
      ];
      for (const s of spots) atmosphere.spawnSkyLantern(s);
      for (let i = 0; i < 4; i++) atmosphere.spawnWaterLantern(i * 0.25 + 0.05);
    },
    showLandmark: (id: string) => showLandmarkToast(id),
    toggleHud,
    getStats: () => ({
      triangles: renderer.info.render.triangles,
      calls: renderer.info.render.calls,
      view: activeView,
    }),
  };

  // ------------------------------------------------------------
  // 7. Main Animation Loop
  // ------------------------------------------------------------
  const clock = new THREE.Clock();
  const boatCamDesiredPos = new THREE.Vector3();
  const boatCamDesiredLook = new THREE.Vector3();

  // Gently fade out loading veil after first frame renders
  let firstFrameDone = false;

  const animate = () => {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.elapsedTime;

    const env = atmosphere.update(elapsed, dt);

    // Sync water cutaway glass opacity & color smoothly with time of day
    for (const mat of terrainPlinth.waterCutawayMats) {
      mat.color.set('#277d75').lerp(new THREE.Color('#0c2e38'), env.nightFactor);
      mat.emissiveIntensity = THREE.MathUtils.lerp(0.22, 0.55, env.nightFactor);
    }

    waterSystem.update(elapsed, dt, env);
    architecture.update(elapsed, dt, env.nightFactor);
    nature.update(elapsed, dt);
    livingWorld.update(elapsed, dt, env.nightFactor, waterSystem.addRipple);
    soundscape.setRainLevel(env.rainIntensity);

    // Dynamically tune bloom strength (subtle crisp sparkle in day, dreamy warm glow at night)
    bloomPass.strength = THREE.MathUtils.lerp(0.24, 0.58, env.nightFactor);
    bloomPass.threshold = THREE.MathUtils.lerp(0.92, 0.72, env.nightFactor);

    // Camera transitions & live Boat POV tracking (elevated cleanly over bridge arches!)
    if (activeView === 'boat') {
      const pose = livingWorld.getLeadBoatPose();
      boatCamDesiredPos
        .copy(pose.position)
        .addScaledVector(pose.tangent, -5.2)
        .add(new THREE.Vector3(0, 4.3, 0));
      boatCamDesiredLook
        .copy(pose.position)
        .addScaledVector(pose.tangent, 1.9)
        .add(new THREE.Vector3(0, 0.45, 0));

      camera.position.lerp(boatCamDesiredPos, Math.min(1, dt * 2.8));
      controls.target.lerp(boatCamDesiredLook, Math.min(1, dt * 3.6));
    } else if (transitionActive) {
      camera.position.lerp(desiredCamPos, Math.min(1, dt * 3.6));
      controls.target.lerp(desiredTarget, Math.min(1, dt * 4.0));
      if (
        camera.position.distanceTo(desiredCamPos) < 0.08 &&
        controls.target.distanceTo(desiredTarget) < 0.08
      ) {
        transitionActive = false;
      }
    }

    controls.update();
    composer.render();

    if (!firstFrameDone) {
      firstFrameDone = true;
      const overlay = document.getElementById('loading-overlay');
      if (overlay) {
        window.setTimeout(() => overlay.classList.add('fade-out'), 260);
      }
    }
  };

  animate();
}

void initApp();
