import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

import { MOODS, type MoodConfig, type MoodKey } from './moods';
import { createWorldMaterials } from './materials';
import { buildPlinthAndTerrain } from './scene/plinthAndTerrain';
import { buildWaterSystem } from './scene/waterSystem';
import { buildArchitecture } from './scene/architecture';
import { buildNature } from './scene/nature';
import { buildLivingWorld } from './scene/livingWorld';
import { GardenAudio } from './audio';
import { getWaterSDF, LANDMARKS } from './worldLayout';

interface CameraPreset {
  pos: [number, number, number];
  target: [number, number, number];
}

const CAMERA_PRESETS: Record<string, CameraPreset> = {
  overview: { pos: [15.5, 16.5, 35.5], target: [0.0, 0.85, -0.2] },
  north: { pos: [9.2, 8.8, 5.6], target: [0.3, 5.05, -7.6] },
  south: { pos: [-3.1, 4.15, 10.6], target: [1.15, 2.05, 4.8] },
  bridge: { pos: [-6.8, 2.35, 1.8], target: [0.4, 1.45, -0.2] },
  garden: { pos: [14.2, 3.35, 8.4], target: [9.8, 1.75, 2.0] },
  scroll: { pos: [0.0, 50.0, 14.5], target: [0.0, 0.2, -0.3] },
};

function createSkyDome(): {
  mesh: THREE.Mesh;
  stars: THREE.Points;
  moon: THREE.Group;
  applyMood(mood: MoodConfig): void;
  update(elapsed: number): void;
} {
  const uniforms = {
    uTop: { value: new THREE.Color(MOODS.golden.skyTop) },
    uHorizon: { value: new THREE.Color(MOODS.golden.skyHorizon) },
    uBottom: { value: new THREE.Color(MOODS.golden.skyBottom) },
    uSunDir: { value: new THREE.Vector3(...MOODS.golden.sunPos).normalize() },
    uSunCol: { value: new THREE.Color(MOODS.golden.sunColor) },
    uSunGlow: { value: 0.65 },
  };
  const skyGeo = new THREE.SphereGeometry(120, 40, 24);
  const skyMat = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.BackSide,
    depthWrite: false,
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vDir;
      uniform vec3 uTop;
      uniform vec3 uHorizon;
      uniform vec3 uBottom;
      uniform vec3 uSunDir;
      uniform vec3 uSunCol;
      uniform float uSunGlow;

      void main() {
        float h = vDir.y;
        vec3 col = h >= 0.0
          ? mix(uHorizon, uTop, pow(clamp(h, 0.0, 1.0), 0.58))
          : mix(uHorizon, uBottom, pow(clamp(-h, 0.0, 1.0), 0.45));

        float sunDot = max(dot(normalize(vDir), uSunDir), 0.0);
        float halo = pow(sunDot, 12.0) * 0.42 * uSunGlow;
        float disc = smoothstep(0.996, 0.999, sunDot) * 1.1 * uSunGlow;
        col += uSunCol * (halo + disc);

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const mesh = new THREE.Mesh(skyGeo, skyMat);

  // Subtle twinkling starfield for dusk/night
  const starCount = 420;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(0.12 + Math.random() * 0.88); // upper hemisphere
    const r = 98;
    starPos[i * 3] = Math.sin(phi) * Math.cos(theta) * r;
    starPos[i * 3 + 1] = Math.cos(phi) * r;
    starPos[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * r;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({
    color: '#fff6de',
    size: 0.72,
    transparent: true,
    opacity: 0.15,
    depthWrite: false,
  });
  const stars = new THREE.Points(starGeo, starMat);

  // Luminous Jade Moon hanging gracefully above the mountains in dusk/night
  const moon = new THREE.Group();
  moon.position.set(-28, 29, -56);
  const moonCore = new THREE.Mesh(
    new THREE.SphereGeometry(4.2, 24, 20),
    new THREE.MeshBasicMaterial({ color: '#fff3d4' })
  );
  const moonHaloTex = new THREE.CanvasTexture(
    (() => {
      const c = document.createElement('canvas');
      c.width = 128;
      c.height = 128;
      const ctx = c.getContext('2d')!;
      const g = ctx.createRadialGradient(64, 64, 14, 64, 64, 64);
      g.addColorStop(0, 'rgba(255,244,210,0.68)');
      g.addColorStop(0.42, 'rgba(182,212,248,0.22)');
      g.addColorStop(1, 'rgba(182,212,248,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 128, 128);
      return c;
    })()
  );
  const moonHalo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: moonHaloTex,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  moonHalo.scale.set(22, 22, 1);
  moon.add(moonCore, moonHalo);

  return {
    mesh,
    stars,
    moon,
    applyMood(mood: MoodConfig): void {
      uniforms.uTop.value.set(mood.skyTop);
      uniforms.uHorizon.value.set(mood.skyHorizon);
      uniforms.uBottom.value.set(mood.skyBottom);
      uniforms.uSunDir.value.set(...mood.sunPos).normalize();
      uniforms.uSunCol.value.set(mood.sunColor);
      uniforms.uSunGlow.value = mood.key === 'night' ? 0.16 : mood.key === 'golden' ? 0.92 : 0.55;
      starMat.opacity = mood.starsVisibility * 0.9;
      moon.visible = mood.moonVisibility > 0.04;
      const op = mood.moonVisibility;
      (moonCore.material as THREE.MeshBasicMaterial).opacity = op;
      (moonCore.material as THREE.MeshBasicMaterial).transparent = op < 0.99;
      (moonHalo.material as THREE.SpriteMaterial).opacity = op * 0.85;
    },
    update(elapsed: number): void {
      if (starMat.opacity > 0.05) {
        starMat.size = 0.68 + Math.sin(elapsed * 2.1) * 0.06;
      }
    },
  };
}

function init(): void {
  const container = document.getElementById('canvas-root')!;
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = MOODS.golden.exposure;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(MOODS.golden.fogColor, MOODS.golden.fogDensity);

  // Subtle neutral environment reflections for glazed roofs, porcelain & antique brass
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.42;

  const camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, 0.25, 240);
  camera.position.set(...CAMERA_PRESETS.overview.pos);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.055;
  controls.maxPolarAngle = Math.PI * 0.485;
  controls.minPolarAngle = 0.14;
  controls.minDistance = 5.5;
  controls.maxDistance = 58.0;
  controls.target.set(...CAMERA_PRESETS.overview.target);
  controls.autoRotate = false;
  controls.autoRotateSpeed = 0.42;
  controls.update();

  // --- Post-Processing Bloom Pipeline ---
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    MOODS.golden.bloomStrength,
    0.55,
    MOODS.golden.bloomThreshold
  );
  composer.addPass(bloomPass);
  composer.addPass(new OutputPass());

  // --- Sky & Lighting ---
  const sky = createSkyDome();
  scene.add(sky.mesh, sky.stars, sky.moon);

  const sunLight = new THREE.DirectionalLight(MOODS.golden.sunColor, MOODS.golden.sunIntensity);
  sunLight.position.set(...MOODS.golden.sunPos);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 2;
  sunLight.shadow.camera.far = 90;
  sunLight.shadow.camera.left = -21;
  sunLight.shadow.camera.right = 21;
  sunLight.shadow.camera.top = 21;
  sunLight.shadow.camera.bottom = -21;
  sunLight.shadow.bias = -0.0005;
  sunLight.shadow.normalBias = 0.025;
  scene.add(sunLight);

  const hemiLight = new THREE.HemisphereLight(
    MOODS.golden.hemiSky,
    MOODS.golden.hemiGround,
    MOODS.golden.hemiIntensity
  );
  scene.add(hemiLight);

  const fillLight = new THREE.DirectionalLight(MOODS.golden.fillColor, MOODS.golden.fillIntensity);
  fillLight.position.set(22, 14, -20);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(MOODS.golden.rimColor, MOODS.golden.rimIntensity);
  rimLight.position.set(-14, 16, -24);
  scene.add(rimLight);

  const ambientLight = new THREE.AmbientLight(MOODS.golden.ambientColor, MOODS.golden.ambientIntensity);
  scene.add(ambientLight);

  // --- Assemble the Miniature Chinese World ---
  const mats = createWorldMaterials();
  const plinthTerrain = buildPlinthAndTerrain(mats);
  scene.add(plinthTerrain.group);

  const waterSystem = buildWaterSystem(mats);
  scene.add(waterSystem.group);

  const architecture = buildArchitecture(mats);
  scene.add(architecture.group);

  const nature = buildNature(mats);
  scene.add(nature.group);

  const living = buildLivingWorld(mats, waterSystem, architecture.teaSpoutWorldPos, architecture.incenseWorldPos);
  scene.add(living.group);

  const audio = new GardenAudio();

  // --- Mood Management (Smooth Cross-fade) ---
  let activeMoodKey: MoodKey = 'golden';
  let currentLanternGlow = MOODS.golden.lanternGlow;
  let currentWindowGlow = MOODS.golden.windowGlow;
  let targetMood: MoodConfig = MOODS.golden;

  const toastEl = document.getElementById('toast')!;
  let toastTimer = 0;
  const showToast = (msg: string) => {
    toastEl.textContent = msg;
    toastEl.classList.add('visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.remove('visible'), 2300);
  };

  const applyMood = (key: MoodKey, instant = false) => {
    const mood = MOODS[key];
    activeMoodKey = key;
    targetMood = mood;
    document.body.dataset.mood = key;

    const caption = document.getElementById('mood-caption');
    if (caption) caption.textContent = mood.caption;

    document.querySelectorAll('.mood-btn').forEach((btn) => {
      btn.classList.toggle('active', (btn as HTMLElement).dataset.mood === key);
    });

    if (instant) {
      sky.applyMood(mood);
      waterSystem.applyMood(mood, mood.lanternGlow);
      living.applyMood(mood);
      sunLight.color.set(mood.sunColor);
      sunLight.intensity = mood.sunIntensity;
      sunLight.position.set(...mood.sunPos);
      hemiLight.color.set(mood.hemiSky);
      hemiLight.groundColor.set(mood.hemiGround);
      hemiLight.intensity = mood.hemiIntensity;
      fillLight.color.set(mood.fillColor);
      fillLight.intensity = mood.fillIntensity;
      rimLight.color.set(mood.rimColor);
      rimLight.intensity = mood.rimIntensity;
      ambientLight.color.set(mood.ambientColor);
      ambientLight.intensity = mood.ambientIntensity;
      (scene.fog as THREE.FogExp2).color.set(mood.fogColor);
      (scene.fog as THREE.FogExp2).density = mood.fogDensity;
      (plinthTerrain.tableMesh.material as THREE.MeshStandardMaterial).color.set(mood.tableColor);
      (plinthTerrain.tableMesh.material as THREE.MeshStandardMaterial).roughness = mood.tableRoughness;
      renderer.toneMappingExposure = mood.exposure;
      bloomPass.strength = mood.bloomStrength;
      bloomPass.threshold = mood.bloomThreshold;
      currentLanternGlow = mood.lanternGlow;
      currentWindowGlow = mood.windowGlow;
      scene.environmentIntensity = key === 'night' ? 0.16 : key === 'golden' ? 0.34 : 0.48;
    } else {
      sky.applyMood(mood);
      waterSystem.applyMood(mood, mood.lanternGlow);
      living.applyMood(mood);
    }
  };
  applyMood('golden', true);

  // --- Camera Flight Transitions ---
  let flight: {
    startPos: THREE.Vector3;
    endPos: THREE.Vector3;
    startTarget: THREE.Vector3;
    endTarget: THREE.Vector3;
    t: number;
    duration: number;
  } | null = null;

  const flyToPreset = (key: string, instant = false) => {
    const p = CAMERA_PRESETS[key];
    if (!p) return;
    document.querySelectorAll('.cam-btn').forEach((btn) => {
      btn.classList.toggle('active', (btn as HTMLElement).dataset.cam === key);
    });
    if (instant) {
      flight = null;
      camera.position.set(...p.pos);
      controls.target.set(...p.target);
      controls.update();
      return;
    }
    flight = {
      startPos: camera.position.clone(),
      endPos: new THREE.Vector3(...p.pos),
      startTarget: controls.target.clone(),
      endTarget: new THREE.Vector3(...p.target),
      t: 0,
      duration: 1.05,
    };
  };

  // Stop automated camera flight if user starts manually interacting
  controls.addEventListener('start', () => {
    flight = null;
  });

  // --- Interactive Click Raycasting (Water ripples + koi attraction, lanterns, boat bells) ---
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let downPos = { x: 0, y: 0 };
  let elapsed = 0;

  renderer.domElement.addEventListener('pointerdown', (e) => {
    downPos = { x: e.clientX, y: e.clientY };
  });

  renderer.domElement.addEventListener('pointerup', (e) => {
    const moved = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
    if (moved > 6) return; // drag, not click

    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);

    // 1. Check pavilions & pagoda -> release wish sky lantern!
    const landmarkHits = raycaster.intersectObjects(
      [architecture.northPavilionHitbox, architecture.southPavilionHitbox, architecture.pagodaHitbox],
      false
    );
    if (landmarkHits.length > 0) {
      const hitObj = landmarkHits[0].object;
      const origin = hitObj === architecture.northPavilionHitbox
        ? new THREE.Vector3(LANDMARKS.northPavilion.x, 7.6, LANDMARKS.northPavilion.z)
        : hitObj === architecture.southPavilionHitbox
          ? new THREE.Vector3(LANDMARKS.southPavilion.x, 4.9, LANDMARKS.southPavilion.z)
          : new THREE.Vector3(LANDMARKS.pagoda.x, 8.8, LANDMARKS.pagoda.z);
      living.spawnSkyLantern(origin, 2);
      mats.lanternPulseBoost = 0.72;
      audio.playLanternChime();
      showToast('放灯 · Wish lantern released into the sky');
      return;
    }

    // 2. Check moving boats -> ripple wake pulse + boat bell!
    const boatHits = raycaster.intersectObjects(living.boatHitboxes, false);
    if (boatHits.length > 0) {
      const pt = boatHits[0].point;
      waterSystem.addRipple(pt.x, pt.z, elapsed, 1.35);
      mats.lanternPulseBoost = 0.55;
      audio.playBoatBell();
      showToast('画舫 · Soft bell echoes across the canal');
      return;
    }

    // 3. Check water surface -> ripple ring + koi attraction!
    const waterHits = raycaster.intersectObject(waterSystem.waterMesh, false);
    if (waterHits.length > 0) {
      const pt = waterHits[0].point;
      if (getWaterSDF(pt.x, pt.z) < -0.1) {
        waterSystem.addRipple(pt.x, pt.z, elapsed, 1.25);
        living.attractKoiTo(pt.x, pt.z, elapsed);
        audio.playRippleChime();
        showToast('涟漪 · Nearby koi glide toward your ripple');
      }
    }
  });

  // --- Wire UI Controls ---
  document.querySelectorAll('.mood-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = (btn as HTMLElement).dataset.mood as MoodKey;
      applyMood(k, false);
      showToast(`${MOODS[k].chineseLabel} · ${MOODS[k].label}`);
    });
  });

  document.querySelectorAll('.cam-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = (btn as HTMLElement).dataset.cam!;
      flyToPreset(k, false);
    });
  });

  const btnLantern = document.getElementById('btn-lantern')!;
  btnLantern.addEventListener('click', () => {
    living.spawnSkyLantern(new THREE.Vector3(0.3, 6.2, -1.8), 3);
    mats.lanternPulseBoost = 0.78;
    audio.playLanternChime();
    showToast('放灯 · Three wishing lanterns rise above 南北阁');
  });

  const btnOrbit = document.getElementById('btn-orbit')!;
  btnOrbit.addEventListener('click', () => {
    controls.autoRotate = !controls.autoRotate;
    btnOrbit.setAttribute('aria-pressed', String(controls.autoRotate));
    showToast(controls.autoRotate ? 'Gentle turntable orbit on' : 'Turntable orbit paused');
  });

  const btnSound = document.getElementById('btn-sound')!;
  btnSound.addEventListener('click', () => {
    const on = audio.toggle();
    btnSound.setAttribute('aria-pressed', String(on));
    showToast(on ? '音律 · Garden brook & pentatonic chimes on' : 'Sound muted');
  });

  const btnHideUi = document.getElementById('btn-hide-ui')!;
  const btnShowUi = document.getElementById('btn-show-ui')!;
  const setUiHidden = (hidden: boolean) => {
    document.body.classList.toggle('ui-hidden', hidden);
    btnShowUi.hidden = !hidden;
  };
  btnHideUi.addEventListener('click', () => setUiHidden(true));
  btnShowUi.addEventListener('click', () => setUiHidden(false));

  window.addEventListener('keydown', (e) => {
    if (e.key === '1') applyMood('morning', false);
    if (e.key === '2') applyMood('day', false);
    if (e.key === '3') applyMood('golden', false);
    if (e.key === '4') applyMood('night', false);
    if (e.key.toLowerCase() === 'h') setUiHidden(!document.body.classList.contains('ui-hidden'));
    if (e.key.toLowerCase() === 'l') {
      living.spawnSkyLantern(new THREE.Vector3(0.3, 6.0, -1.8), 3);
      mats.lanternPulseBoost = 0.72;
      audio.playLanternChime();
    }
    if (e.key === ' ') {
      e.preventDefault();
      controls.autoRotate = !controls.autoRotate;
      btnOrbit.setAttribute('aria-pressed', String(controls.autoRotate));
    }
  });

  window.addEventListener('resize', () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    composer.setSize(w, h);
  });

  // Expose safe verification handle for headless inspection
  (window as unknown as Record<string, unknown>).__NANBEIGE__ = {
    setMood: (k: MoodKey, instant = true) => applyMood(k, instant),
    setCameraPreset: (k: string, instant = true) => flyToPreset(k, instant),
    setCamera: (pos: [number, number, number], target: [number, number, number]) => {
      flight = null;
      camera.position.set(...pos);
      controls.target.set(...target);
      controls.update();
    },
    releaseLantern: (n = 4) => living.spawnSkyLantern(new THREE.Vector3(0.3, 5.8, -1.5), n),
    hideUi: (hidden: boolean) => setUiHidden(hidden),
    getActiveMood: () => activeMoodKey,
    getSceneStats: () => ({
      triangles: renderer.info.render.triangles,
      calls: renderer.info.render.calls,
    }),
  };

  // --- Smooth Main Animation Loop ---
  const clock = new THREE.Clock();
  const tmpColor = new THREE.Color();
  const tmpVec = new THREE.Vector3();

  let revealed = false;
  const veil = document.getElementById('loading-veil')!;

  function animate(): void {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    elapsed += dt;

    // Smooth camera preset flight
    if (flight) {
      flight.t += dt / flight.duration;
      const u = Math.min(1, flight.t);
      const ease = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
      camera.position.lerpVectors(flight.startPos, flight.endPos, ease);
      controls.target.lerpVectors(flight.startTarget, flight.endTarget, ease);
      if (u >= 1) flight = null;
    }

    controls.update();

    // Smooth mood transitions
    const s = 1 - Math.exp(-dt * 2.8);
    sunLight.color.lerp(tmpColor.set(targetMood.sunColor), s);
    sunLight.intensity += (targetMood.sunIntensity - sunLight.intensity) * s;
    tmpVec.set(...targetMood.sunPos);
    sunLight.position.lerp(tmpVec, s);
    hemiLight.color.lerp(tmpColor.set(targetMood.hemiSky), s);
    hemiLight.groundColor.lerp(tmpColor.set(targetMood.hemiGround), s);
    hemiLight.intensity += (targetMood.hemiIntensity - hemiLight.intensity) * s;
    fillLight.color.lerp(tmpColor.set(targetMood.fillColor), s);
    fillLight.intensity += (targetMood.fillIntensity - fillLight.intensity) * s;
    rimLight.color.lerp(tmpColor.set(targetMood.rimColor), s);
    rimLight.intensity += (targetMood.rimIntensity - rimLight.intensity) * s;
    ambientLight.color.lerp(tmpColor.set(targetMood.ambientColor), s);
    ambientLight.intensity += (targetMood.ambientIntensity - ambientLight.intensity) * s;
    const fog = scene.fog as THREE.FogExp2;
    fog.color.lerp(tmpColor.set(targetMood.fogColor), s);
    fog.density += (targetMood.fogDensity - fog.density) * s;
    const tMat = plinthTerrain.tableMesh.material as THREE.MeshStandardMaterial;
    tMat.color.lerp(tmpColor.set(targetMood.tableColor), s);
    tMat.roughness += (targetMood.tableRoughness - tMat.roughness) * s;
    renderer.toneMappingExposure += (targetMood.exposure - renderer.toneMappingExposure) * s;
    bloomPass.strength += (targetMood.bloomStrength - bloomPass.strength) * s;
    bloomPass.threshold += (targetMood.bloomThreshold - bloomPass.threshold) * s;
    const envTarget = targetMood.key === 'night' ? 0.16 : targetMood.key === 'golden' ? 0.34 : 0.48;
    scene.environmentIntensity += (envTarget - scene.environmentIntensity) * s;
    currentLanternGlow += (targetMood.lanternGlow - currentLanternGlow) * s;
    currentWindowGlow += (targetMood.windowGlow - currentWindowGlow) * s;

    // Decay interactive lantern click boost
    mats.lanternPulseBoost *= Math.exp(-dt * 2.2);
    if (mats.lanternPulseBoost < 0.005) mats.lanternPulseBoost = 0;

    // Update animated subsystems
    sky.update(elapsed);
    mats.updateGlow(currentLanternGlow, currentWindowGlow, elapsed);
    waterSystem.update(elapsed, dt);
    nature.update(elapsed);
    living.update(elapsed, dt);

    composer.render();

    if (!revealed) {
      revealed = true;
      window.setTimeout(() => veil.classList.add('hidden'), 180);
    }
  }

  animate();
}

init();
