import './styles.css';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

import { createAllTextures } from './core/textures.js';
import { MOODS, MOOD_ORDER } from './core/moods.js';
import { ChongqingAudio } from './core/audio.js';
import { buildDioramaBaseAndTerrain } from './core/terrain.js';

import { buildHongyadong } from './builders/hongyadong.js';
import { buildQiansimenBridge } from './builders/bridge.js';
import { buildLizibaMonorail } from './builders/liziba.js';
import { buildYangtzeRopeway } from './builders/ropeway.js';
import { buildRiverAndFleet } from './builders/river.js';
import { buildCityAndLandmarks } from './builders/city.js';
import { buildNature } from './builders/nature.js';
import { buildStreetProps } from './builders/props.js';
import { buildLivingWorld } from './builders/life.js';

// Camera Viewpoints — Hero framed cleanly from front-left so Hongyadong, Liziba, Qiansimen, Ropeway & brass plaque all shine!
const VIEWS = {
  hero: {
    pos: new THREE.Vector3(-15, 29.0, 80),
    target: new THREE.Vector3(1.2, 8.8, -1.5),
    badge: 'Overview · Hongyadong, Qiansimen & Liziba',
  },
  hongyadong: {
    pos: new THREE.Vector3(5.2, 8.2, 13.8),
    target: new THREE.Vector3(1.5, 7.2, -4.5),
    badge: 'Hongyadong · Cliffside Diaojiaolou',
  },
  liziba: {
    pos: new THREE.Vector3(-6.8, 10.6, 8.2),
    target: new THREE.Vector3(-18.8, 8.5, -6.9),
    badge: 'Liziba · Monorail Through Apartment',
  },
  bridge: {
    pos: new THREE.Vector3(27.5, 19.5, 24.5),
    target: new THREE.Vector3(13.2, 13.5, 2.5),
    badge: 'Qiansimen Bridge · Vermilion Shuttle Pylon',
  },
  hotpot: {
    pos: new THREE.Vector3(-7.4, 4.9, 4.2),
    target: new THREE.Vector3(-10.1, 2.8, -4.8),
    badge: 'Hotpot Lane · Yuanyang Pots & Shancheng Stairs',
  },
  ropeway: {
    pos: new THREE.Vector3(26, 18, 12),
    target: new THREE.Vector3(1.5, 6.5, -2.5),
    badge: 'Yangtze Ropeway · Aerial Cable Car Ride',
    follow: 'ropeway',
  },
};

function createSkyDome() {
  const skyUniforms = {
    uTopColor: { value: new THREE.Color(MOODS.golden.skyTop) },
    uMidColor: { value: new THREE.Color(MOODS.golden.skyMid) },
    uHorizonColor: { value: new THREE.Color(MOODS.golden.skyHorizon) },
  };
  const skyMat = new THREE.ShaderMaterial({
    uniforms: skyUniforms,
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
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uHorizonColor;
      varying vec3 vDir;
      void main() {
        float h = clamp(vDir.y, -0.35, 1.0);
        float t1 = smoothstep(-0.22, 0.22, h);
        float t2 = smoothstep(0.18, 0.85, h);
        vec3 col = mix(uHorizonColor, uMidColor, t1);
        col = mix(col, uTopColor, t2);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(185, 32, 20), skyMat);
  mesh.name = 'sky-dome';
  return { mesh, uniforms: skyUniforms };
}

function createStarfield() {
  const count = 420;
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(0.18 + Math.random() * 0.82); // upper hemisphere
    const r = 155;
    pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    pos[i * 3 + 1] = r * Math.cos(phi);
    pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({
    color: 0xfff0d4,
    size: 0.72,
    transparent: true,
    opacity: 0.12,
    depthWrite: false,
  });
  return new THREE.Points(geo, mat);
}

function init() {
  const canvas = document.getElementById('scene-canvas');
  const fallbackEl = document.getElementById('webgl-fallback');

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  } catch (err) {
    fallbackEl.classList.remove('hidden');
    console.error('WebGL initialization failed:', err);
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = MOODS.golden.exposure;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(MOODS.golden.bgHex);
  scene.fog = new THREE.FogExp2(MOODS.golden.fogColor, MOODS.golden.fogDensity);

  // Subtle procedural environment reflections (zero external HDR assets!)
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(36, window.innerWidth / window.innerHeight, 0.5, 420);
  camera.position.copy(VIEWS.hero.pos);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.copy(VIEWS.hero.target);
  controls.enableDamping = true;
  controls.dampingFactor = 0.065;
  controls.minDistance = 8.0;
  controls.maxDistance = 112.0;
  controls.maxPolarAngle = Math.PI * 0.49; // Never dip awkwardly below the tabletop plinth
  controls.minPolarAngle = 0.12;
  controls.update();

  // Sky & subtle night stars
  const sky = createSkyDome();
  scene.add(sky.mesh);
  const stars = createStarfield();
  scene.add(stars);

  // Lighting rig
  const hemiLight = new THREE.HemisphereLight(MOODS.golden.hemiSky, MOODS.golden.hemiGround, MOODS.golden.hemiIntensity);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(MOODS.golden.sunColor, MOODS.golden.sunIntensity);
  sunLight.position.set(...MOODS.golden.sunPos);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 6;
  sunLight.shadow.camera.far = 140;
  const sd = 38;
  sunLight.shadow.camera.left = -sd;
  sunLight.shadow.camera.right = sd;
  sunLight.shadow.camera.top = sd;
  sunLight.shadow.camera.bottom = -sd;
  sunLight.shadow.bias = -0.00045;
  sunLight.shadow.normalBias = 0.03;
  scene.add(sunLight);

  const fillLight = new THREE.DirectionalLight(MOODS.golden.fillColor, MOODS.golden.fillIntensity);
  fillLight.position.set(-22, 12, 26);
  scene.add(fillLight);

  // Subtle soft tabletop ground-shadow disc beneath plinth
  const tableShadowGeo = new THREE.PlaneGeometry(140, 120);
  const tableShadowCanvas = document.createElement('canvas');
  tableShadowCanvas.width = 256;
  tableShadowCanvas.height = 256;
  const tsCtx = tableShadowCanvas.getContext('2d');
  const tsGrad = tsCtx.createRadialGradient(128, 128, 20, 128, 128, 126);
  tsGrad.addColorStop(0, 'rgba(0,0,0,0.48)');
  tsGrad.addColorStop(0.55, 'rgba(0,0,0,0.18)');
  tsGrad.addColorStop(1, 'rgba(0,0,0,0)');
  tsCtx.fillStyle = tsGrad;
  tsCtx.fillRect(0, 0, 256, 256);
  const tableShadowTex = new THREE.CanvasTexture(tableShadowCanvas);
  const tableShadow = new THREE.Mesh(
    tableShadowGeo,
    new THREE.MeshBasicMaterial({ map: tableShadowTex, transparent: true, depthWrite: false })
  );
  tableShadow.rotation.x = -Math.PI * 0.5;
  tableShadow.position.y = -5.24;
  scene.add(tableShadow);

  // === Build Procedural Textures & Every Chongqing Module ===
  const textures = createAllTextures();
  const terrain = buildDioramaBaseAndTerrain(textures);
  scene.add(terrain.group);

  const hongyadong = buildHongyadong(textures);
  scene.add(hongyadong.group);

  const bridge = buildQiansimenBridge(textures);
  scene.add(bridge.group);

  const liziba = buildLizibaMonorail(textures);
  scene.add(liziba.group);

  const ropeway = buildYangtzeRopeway(textures);
  scene.add(ropeway.group);

  const river = buildRiverAndFleet(textures);
  scene.add(river.group);

  const city = buildCityAndLandmarks(textures);
  scene.add(city.group);

  const nature = buildNature();
  scene.add(nature.group);

  const props = buildStreetProps(textures);
  scene.add(props.group);

  const life = buildLivingWorld({
    textures,
    hotpotPositions: hongyadong.hotpotPositions,
    hotpotTableCenters: hongyadong.hotpotTableCenters,
    stairWaypoints: city.stairWaypoints,
    pavilionPos: city.pavilionPos,
    jiefangbeiPos: city.jiefangbeiPos,
    lizibaStandPos: liziba.platformStandPos,
    ropewayStandPos: ropeway.northStationStandPos,
    noodleCartSteamPos: props.noodleCartSteamPos,
  });
  scene.add(life.group);

  // Aggregate emissive materials & halos for smooth mood transitions
  const allEmissive = [
    ...hongyadong.emissiveMaterials,
    ...bridge.emissiveMaterials,
    ...liziba.emissiveMaterials,
    ...ropeway.emissiveMaterials,
    ...river.emissiveMaterials,
    ...city.emissiveMaterials,
    ...props.emissiveMaterials,
    ...life.emissiveMaterials,
  ];
  const allHalos = [...hongyadong.glowHalos, ...props.lampHalos];

  // === Live Mood State Interpolation ===
  let activeMoodId = 'golden';
  let targetMood = MOODS.golden;
  const moodState = {
    bg: new THREE.Color(MOODS.golden.bgHex),
    skyTop: new THREE.Color(MOODS.golden.skyTop),
    skyMid: new THREE.Color(MOODS.golden.skyMid),
    skyHorizon: new THREE.Color(MOODS.golden.skyHorizon),
    fogColor: new THREE.Color(MOODS.golden.fogColor),
    fogDensity: MOODS.golden.fogDensity,
    sunColor: new THREE.Color(MOODS.golden.sunColor),
    sunIntensity: MOODS.golden.sunIntensity,
    sunPos: new THREE.Vector3(...MOODS.golden.sunPos),
    hemiSky: new THREE.Color(MOODS.golden.hemiSky),
    hemiGround: new THREE.Color(MOODS.golden.hemiGround),
    hemiIntensity: MOODS.golden.hemiIntensity,
    fillColor: new THREE.Color(MOODS.golden.fillColor),
    fillIntensity: MOODS.golden.fillIntensity,
    riverDeep: new THREE.Color(MOODS.golden.riverDeep),
    riverShallow: new THREE.Color(MOODS.golden.riverShallow),
    riverGlint: new THREE.Color(MOODS.golden.riverGlint),
    sunDir: new THREE.Vector3(...MOODS.golden.sunPos).normalize(),
    exposure: MOODS.golden.exposure,
    emissiveBoost: MOODS.golden.emissiveBoost,
    windowBoost: MOODS.golden.windowBoost,
    mistOpacity: MOODS.golden.mistOpacity,
    rainFactor: MOODS.golden.rainFactor,
    umbrellaFactor: MOODS.golden.umbrellaFactor,
    wetness: MOODS.golden.wetness,
    starOpacity: MOODS.golden.starOpacity,
    nightFactor: 0.42,
  };

  function applyMoodState(blendRate) {
    const k = blendRate;
    const t = targetMood;
    moodState.bg.lerp(new THREE.Color(t.bgHex), k);
    moodState.skyTop.lerp(new THREE.Color(t.skyTop), k);
    moodState.skyMid.lerp(new THREE.Color(t.skyMid), k);
    moodState.skyHorizon.lerp(new THREE.Color(t.skyHorizon), k);
    moodState.fogColor.lerp(new THREE.Color(t.fogColor), k);
    moodState.fogDensity += (t.fogDensity - moodState.fogDensity) * k;
    moodState.sunColor.lerp(new THREE.Color(t.sunColor), k);
    moodState.sunIntensity += (t.sunIntensity - moodState.sunIntensity) * k;
    moodState.sunPos.lerp(new THREE.Vector3(...t.sunPos), k);
    moodState.hemiSky.lerp(new THREE.Color(t.hemiSky), k);
    moodState.hemiGround.lerp(new THREE.Color(t.hemiGround), k);
    moodState.hemiIntensity += (t.hemiIntensity - moodState.hemiIntensity) * k;
    moodState.fillColor.lerp(new THREE.Color(t.fillColor), k);
    moodState.fillIntensity += (t.fillIntensity - moodState.fillIntensity) * k;
    moodState.riverDeep.lerp(new THREE.Color(t.riverDeep), k);
    moodState.riverShallow.lerp(new THREE.Color(t.riverShallow), k);
    moodState.riverGlint.lerp(new THREE.Color(t.riverGlint), k);
    moodState.exposure += (t.exposure - moodState.exposure) * k;
    moodState.emissiveBoost += (t.emissiveBoost - moodState.emissiveBoost) * k;
    moodState.windowBoost += (t.windowBoost - moodState.windowBoost) * k;
    moodState.mistOpacity += (t.mistOpacity - moodState.mistOpacity) * k;
    moodState.rainFactor += (t.rainFactor - moodState.rainFactor) * k;
    moodState.umbrellaFactor += (t.umbrellaFactor - moodState.umbrellaFactor) * k;
    moodState.wetness += (t.wetness - moodState.wetness) * k;
    moodState.starOpacity += (t.starOpacity - moodState.starOpacity) * k;
    const targetNight = t.id === 'night' ? 1.0 : t.id === 'golden' ? 0.48 : t.id === 'mist' ? 0.25 : 0.0;
    moodState.nightFactor += (targetNight - moodState.nightFactor) * k;

    scene.background.copy(moodState.bg);
    scene.fog.color.copy(moodState.fogColor);
    scene.fog.density = moodState.fogDensity;
    sky.uniforms.uTopColor.value.copy(moodState.skyTop);
    sky.uniforms.uMidColor.value.copy(moodState.skyMid);
    sky.uniforms.uHorizonColor.value.copy(moodState.skyHorizon);
    stars.material.opacity = moodState.starOpacity;

    sunLight.color.copy(moodState.sunColor);
    sunLight.intensity = moodState.sunIntensity;
    sunLight.position.copy(moodState.sunPos);
    moodState.sunDir.copy(moodState.sunPos).normalize();
    hemiLight.color.copy(moodState.hemiSky);
    hemiLight.groundColor.copy(moodState.hemiGround);
    hemiLight.intensity = moodState.hemiIntensity;
    fillLight.color.copy(moodState.fillColor);
    fillLight.intensity = moodState.fillIntensity;
    renderer.toneMappingExposure = moodState.exposure;

    // Wet specular sheen on roads & plaza during Misty Rain!
    terrain.asphaltMat.roughness = 0.72 - moodState.wetness * 0.48;
    terrain.stonePlazaMat.roughness = 0.82 - moodState.wetness * 0.34;
    terrain.resinMat.color.copy(moodState.riverDeep).lerp(new THREE.Color('#1a6b67'), 0.45);

    // Update emissives smoothly
    for (const item of allEmissive) {
      const mult = item.kind === 'window' ? moodState.windowBoost : moodState.emissiveBoost;
      item.mat.emissiveIntensity = item.base * mult;
    }
    for (const wl of hongyadong.warmLights) {
      wl.light.intensity = wl.base * moodState.emissiveBoost;
    }
  }

  // === Camera Transitions & Follow Modes ===
  let activeViewId = 'hero';
  let camAnim = null;
  let followMode = null;

  const badgeTextEl = document.getElementById('landmark-badge-text');
  const moodBtns = Array.from(document.querySelectorAll('#mood-buttons .pill'));
  const viewBtns = Array.from(document.querySelectorAll('#view-buttons .pill'));

  function setMood(moodId, instant = false) {
    if (!MOODS[moodId]) return;
    activeMoodId = moodId;
    targetMood = MOODS[moodId];
    moodBtns.forEach((b) => b.classList.toggle('active', b.dataset.mood === moodId));
    badgeTextEl.textContent = `${targetMood.badge}  ·  ${VIEWS[activeViewId].badge}`;
    audio.setRainLevel(targetMood.rainFactor);
    if (instant) applyMoodState(1.0);
  }

  function setView(viewId, instant = false) {
    const v = VIEWS[viewId];
    if (!v) return;
    activeViewId = viewId;
    viewBtns.forEach((b) => b.classList.toggle('active', b.dataset.view === viewId));
    badgeTextEl.textContent = `${targetMood.badge}  ·  ${v.badge}`;

    if (v.follow) {
      followMode = v.follow;
      camAnim = null;
    } else {
      followMode = null;
      if (instant) {
        camera.position.copy(v.pos);
        controls.target.copy(v.target);
        controls.update();
        camAnim = null;
      } else {
        camAnim = {
          fromPos: camera.position.clone(),
          toPos: v.pos.clone(),
          fromTarget: controls.target.clone(),
          toTarget: v.target.clone(),
          t: 0,
        };
      }
    }
  }

  // Cancel scripted camera motion if user grabs orbit controls
  controls.addEventListener('start', () => {
    camAnim = null;
    if (followMode) {
      followMode = null;
    }
  });

  // === Procedural Audio ===
  const audio = new ChongqingAudio();
  const btnAudio = document.getElementById('btn-audio');
  const btnAudioLabel = document.getElementById('btn-audio-label');
  btnAudio.addEventListener('click', () => {
    const on = audio.toggle();
    audio.setRainLevel(targetMood.rainFactor);
    btnAudio.classList.toggle('active', on);
    btnAudioLabel.textContent = on ? 'Sound On' : 'Sound Off';
  });

  // === Pause / Resume ===
  let paused = false;
  const btnPlay = document.getElementById('btn-play');
  const btnPlayLabel = document.getElementById('btn-play-label');
  function togglePause() {
    paused = !paused;
    btnPlay.classList.toggle('active', paused);
    btnPlayLabel.textContent = paused ? 'Resume' : 'Pause';
  }
  btnPlay.addEventListener('click', togglePause);

  // Reset
  document.getElementById('btn-reset').addEventListener('click', () => setView('hero'));

  // Collapsible HUD
  const hudToggle = document.getElementById('hud-toggle');
  const hudToggleLabel = document.getElementById('hud-toggle-label');
  const hudDock = document.getElementById('hud-dock');
  hudToggle.addEventListener('click', () => {
    const collapsed = hudDock.classList.toggle('collapsed');
    hudToggle.setAttribute('aria-expanded', String(!collapsed));
    hudToggleLabel.textContent = collapsed ? 'Controls' : 'Hide';
  });

  // Mood & View button handlers
  moodBtns.forEach((b) => b.addEventListener('click', () => setMood(b.dataset.mood)));
  viewBtns.forEach((b) => b.addEventListener('click', () => setView(b.dataset.view)));

  // Keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    if (e.key >= '1' && e.key <= '4') setMood(MOOD_ORDER[parseInt(e.key, 10) - 1]);
    else if (e.key === 'r' || e.key === 'R') setView('hero');
    else if (e.key === ' ') {
      e.preventDefault();
      togglePause();
    }
  });

  // Clean resize handling
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // Apply initial hero mood instantly so opening frame shines
  setMood('golden', true);
  setView('hero', true);

  // Lightweight inspection API for testing & keyboard automation
  window.__CHONGQING__ = {
    setMood: (m) => setMood(m, true),
    setView: (v) => setView(v, true),
    setCamera: (pos, target) => {
      followMode = null;
      camAnim = null;
      camera.position.set(pos[0], pos[1], pos[2]);
      controls.target.set(target[0], target[1], target[2]);
      controls.update();
    },
    renderOnce: () => {
      renderer.render(scene, camera);
    },
    getState: () => ({ mood: activeMoodId, view: activeViewId, paused }),
  };

  // === Animation Loop ===
  const clock = new THREE.Clock();
  let elapsed = 0;
  const _tmpFollowPos = new THREE.Vector3();
  const _tmpLook = new THREE.Vector3();

  function animate() {
    requestAnimationFrame(animate);
    const rawDt = Math.min(clock.getDelta(), 0.05);
    const dt = paused ? 0 : rawDt;
    elapsed += dt;

    // Smooth mood blending
    applyMoodState(Math.min(1, rawDt * 2.8));

    // Gentle living breeze & warm lantern sway
    for (const l of hongyadong.lanterns) {
      l.pivot.rotation.z = Math.sin(elapsed * 1.45 + l.phase) * l.amp;
      l.pivot.rotation.x = Math.cos(elapsed * 1.1 + l.phase) * l.amp * 0.55;
    }
    const haloScale = Math.min(1.3, 0.2 + moodState.emissiveBoost * 0.72);
    for (const h of allHalos) {
      const flicker = h.phase !== undefined ? 0.88 + 0.12 * Math.sin(elapsed * 2.6 + h.phase) : 1.0;
      h.mat.opacity = h.base * haloScale * flicker;
    }

    // Update all dynamic subsystems
    bridge.update(dt, elapsed);
    liziba.update(dt, elapsed);
    ropeway.update(dt, elapsed);
    river.update(dt, elapsed, moodState);
    nature.update(elapsed);
    life.update(dt, elapsed, moodState);

    // Smooth camera preset easing
    if (camAnim) {
      camAnim.t = Math.min(1, camAnim.t + rawDt * 1.35);
      const ease = 1 - Math.pow(1 - camAnim.t, 3);
      camera.position.lerpVectors(camAnim.fromPos, camAnim.toPos, ease);
      controls.target.lerpVectors(camAnim.fromTarget, camAnim.toTarget, ease);
      if (camAnim.t >= 1) camAnim = null;
    } else if (followMode === 'ropeway') {
      const pose = ropeway.getCabinPose();
      _tmpFollowPos.set(pose.pos.x + 8.5, pose.pos.y + 3.6, pose.pos.z + 9.2);
      _tmpLook.set(pose.pos.x - 16.0, pose.pos.y - 2.5, pose.pos.z - 12.0);
      camera.position.lerp(_tmpFollowPos, Math.min(1, rawDt * 3.0));
      controls.target.lerp(_tmpLook, Math.min(1, rawDt * 3.5));
    }

    controls.update();
    renderer.render(scene, camera);
  }

  animate();
}

init();
