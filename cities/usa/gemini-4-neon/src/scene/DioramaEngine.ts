import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

import {
  CAMERA_PRESETS,
  CameraPresetId,
  DioramaStateSnapshot,
  LANDMARKS,
  LandmarkId,
  LandmarkInfo,
  LightingMood,
  UpdateContext,
  WeatherMode,
} from '../types';
import { EnvironmentSetup } from './EnvironmentSetup';
import { BaseAndTerrain } from './BaseAndTerrain';
import { WaterSystem } from './WaterSystem';
import { Landmarks } from './Landmarks';
import { CreoleQuarter } from './CreoleQuarter';
import { NatureAndProps } from './NatureAndProps';
import { Vehicles } from './Vehicles';
import { Inhabitants } from './Inhabitants';
import { EffectsAndSurprises } from './EffectsAndSurprises';
import { AmbientAudio } from './AmbientAudio';

export class DioramaEngine {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private controls: OrbitControls;
  private composer: EffectComposer;
  private bloomPass: UnrealBloomPass;

  // Lighting rig
  private sunLight: THREE.DirectionalLight;
  private fillLight: THREE.DirectionalLight;
  private hemiLight: THREE.HemisphereLight;
  private fog: THREE.FogExp2;

  // World subsystems
  private env: EnvironmentSetup;
  private terrain: BaseAndTerrain;
  private water: WaterSystem;
  private landmarks: Landmarks;
  private creoleQuarter: CreoleQuarter;
  private nature: NatureAndProps;
  private vehicles: Vehicles;
  private inhabitants: Inhabitants;
  private effects: EffectsAndSurprises;
  private audio: AmbientAudio;

  // Interactive & state
  private mood: LightingMood = 'golden';
  private weather: WeatherMode = 'clear';
  private activePreset: CameraPresetId | null = 'overview';
  private paused = false;
  private speedMultiplier = 1.0;
  private selectedLandmark: LandmarkInfo | null = null;

  // Smooth interpolated atmospheric factors
  private morningFactor = 0.0;
  private goldenFactor = 1.0;
  private nightFactor = 0.0;
  private rainFactor = 0.0;
  private simTime = 0;

  // Smooth camera glide state
  private cameraFlight: {
    startPos: THREE.Vector3;
    endPos: THREE.Vector3;
    startTarget: THREE.Vector3;
    endTarget: THREE.Vector3;
    elapsed: number;
    duration: number;
  } | null = null;

  // Pointer click vs orbit drag detection
  private pointerDownPos = new THREE.Vector2();
  private raycaster = new THREE.Raycaster();
  private pointerNdc = new THREE.Vector2();

  private rafId = 0;
  private lastFrameMs = 0;
  private listeners = new Set<(state: DioramaStateSnapshot) => void>();

  constructor(container: HTMLElement) {
    this.container = container;

    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;

    // 1. Renderer with filmic tone mapping & crisp shadows
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(w, h);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(this.renderer.domElement);

    // 2. Scene & subtle warm Louisiana atmospheric fog
    this.scene = new THREE.Scene();
    this.fog = new THREE.FogExp2('#d8a87e', 0.0042);
    this.scene.fog = this.fog;

    // 3. Camera & OrbitControls tailored for tabletop miniature inspection
    this.camera = new THREE.PerspectiveCamera(36, w / h, 0.25, 360);
    const overview = CAMERA_PRESETS[0];
    this.camera.position.set(...overview.position);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.target.set(...overview.target);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.065;
    this.controls.minDistance = 8.5;
    this.controls.maxDistance = 86;
    this.controls.maxPolarAngle = Math.PI * 0.47; // never clip beneath the wooden diorama table!
    this.controls.minPolarAngle = 0.14;
    this.controls.panSpeed = 0.85;
    this.controls.rotateSpeed = 0.72;
    this.controls.update();

    // Cancel camera glide immediately when the user orbits/pans/zooms manually
    this.controls.addEventListener('start', () => {
      if (this.cameraFlight) {
        this.cameraFlight = null;
      }
      if (this.activePreset !== null) {
        this.activePreset = null;
        this.emitState();
      }
    });

    // 4. Lighting rig (tight shadow frustum fitted cleanly to the 62x52 tabletop footprint!)
    this.hemiLight = new THREE.HemisphereLight('#ffdcb0', '#4a3d4e', 0.85);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight('#ffc982', 2.4);
    this.sunLight.position.set(-34, 24, 22);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    this.sunLight.shadow.camera.near = 6;
    this.sunLight.shadow.camera.far = 125;
    this.sunLight.shadow.camera.left = -38;
    this.sunLight.shadow.camera.right = 38;
    this.sunLight.shadow.camera.top = 34;
    this.sunLight.shadow.camera.bottom = -34;
    this.sunLight.shadow.bias = -0.00045;
    this.sunLight.shadow.normalBias = 0.035;
    this.scene.add(this.sunLight);

    this.fillLight = new THREE.DirectionalLight('#7ea6e0', 0.6);
    this.fillLight.position.set(32, 18, -26);
    this.scene.add(this.fillLight);

    // 5. Selective bloom post-processing (high threshold so daylight stays crisp while jazz neon & gas lamps glow!)
    const renderTarget = new THREE.WebGLRenderTarget(w, h, {
      samples: 4,
      type: THREE.HalfFloatType,
    });
    this.composer = new EffectComposer(this.renderer, renderTarget);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(w, h), 0.24, 0.45, 0.86);
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(new OutputPass());

    // 6. Build all New Orleans French Quarter miniature world subsystems
    this.env = new EnvironmentSetup(this.scene, this.renderer);
    this.terrain = new BaseAndTerrain(this.scene);
    this.water = new WaterSystem(this.scene);
    this.landmarks = new Landmarks(this.scene);
    this.creoleQuarter = new CreoleQuarter(this.scene);
    this.nature = new NatureAndProps(this.scene);
    this.vehicles = new Vehicles(this.scene);
    this.inhabitants = new Inhabitants(this.scene);
    this.effects = new EffectsAndSurprises(this.scene);
    this.audio = new AmbientAudio();

    // Events
    window.addEventListener('resize', this.handleResize);
    this.renderer.domElement.addEventListener('pointerdown', this.handlePointerDown);
    this.renderer.domElement.addEventListener('pointerup', this.handlePointerUp);
    this.renderer.domElement.addEventListener('pointermove', this.handlePointerMove);

    // Expose tiny test hook for automated verification without cluttering globals
    (window as unknown as Record<string, unknown>).__DIORAMA__ = this;

    // Kick off render loop
    this.lastFrameMs = performance.now();
    this.animate(this.lastFrameMs);
  }

  subscribe(listener: (state: DioramaStateSnapshot) => void): () => void {
    this.listeners.add(listener);
    listener(this.getStateSnapshot());
    return () => this.listeners.delete(listener);
  }

  getStateSnapshot(): DioramaStateSnapshot {
    return {
      mood: this.mood,
      weather: this.weather,
      activePreset: this.activePreset,
      paused: this.paused,
      speedMultiplier: this.speedMultiplier,
      audioEnabled: this.audio.isEnabled(),
      selectedLandmark: this.selectedLandmark,
    };
  }

  private emitState(): void {
    const snap = this.getStateSnapshot();
    for (const l of this.listeners) l(snap);
  }

  setMood(mood: LightingMood, instant = false): void {
    this.mood = mood;
    if (instant) {
      this.morningFactor = mood === 'morning' ? 1 : 0;
      this.goldenFactor = mood === 'golden' ? 1 : 0;
      this.nightFactor = mood === 'night' ? 1 : 0;
    }
    this.emitState();
  }

  setWeather(weather: WeatherMode, instant = false): void {
    this.weather = weather;
    if (instant) {
      this.rainFactor = weather === 'rain' ? 1 : 0;
    }
    this.emitState();
  }

  togglePause(): void {
    this.paused = !this.paused;
    this.emitState();
  }

  toggleAudio(): void {
    this.audio.toggle();
    this.emitState();
  }

  selectCameraPreset(presetId: CameraPresetId, instant = false): void {
    const preset = CAMERA_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    this.activePreset = presetId;
    if (instant) {
      this.cameraFlight = null;
      this.camera.position.set(...preset.position);
      this.controls.target.set(...preset.target);
      this.controls.update();
    } else {
      this.flyTo(new THREE.Vector3(...preset.position), new THREE.Vector3(...preset.target), 1.15);
    }
    this.emitState();
  }

  clearLandmarkSelection(): void {
    this.selectedLandmark = null;
    this.emitState();
  }

  focusLandmark(id: LandmarkId, triggerSurprise = true, instant = false): void {
    const info = LANDMARKS[id];
    if (!info) return;
    this.selectedLandmark = info;
    this.activePreset = null;

    // For moving landmarks (steamboat, streetcar, second line), track their live X cleanly!
    const camPos = new THREE.Vector3(...info.cameraPos);
    const target = new THREE.Vector3(...info.cameraTarget);
    if (id === 'steamboat') {
      const bx = THREE.MathUtils.clamp(this.vehicles.steamboatX, -18, 18);
      target.set(bx, 1.4, 21.65);
      camPos.set(bx - 10, 8.6, 33.2);
    } else if (id === 'streetcar') {
      const sx = THREE.MathUtils.clamp(this.vehicles.streetcarX, -20, 20);
      target.set(sx, 1.2, 16.7);
      camPos.set(sx + 8.5, 6.8, 25.0);
    } else if (id === 'second-line') {
      const sl = this.inhabitants.getSecondLineCenter();
      target.copy(sl).add(new THREE.Vector3(0, 0.9, 0));
      camPos.copy(sl).add(new THREE.Vector3(-8.5, 6.8, 9.2));
    }

    if (instant) {
      this.cameraFlight = null;
      this.camera.position.copy(camPos);
      this.controls.target.copy(target);
      this.controls.update();
    } else {
      this.flyTo(camPos, target, 1.05);
    }
    if (triggerSurprise) {
      this.triggerLandmarkSurprise(id);
    }
    this.emitState();
  }

  triggerLandmarkSurprise(id: LandmarkId): void {
    switch (id) {
      case 'cathedral':
        this.effects.releaseCathedralDoves();
        this.audio.playJazzFlourish();
        break;
      case 'steamboat':
        this.effects.triggerSteamWhistleBurst(this.vehicles.getSteamboatStackWorldPositions());
        this.audio.playSteamWhistle();
        break;
      case 'streetcar':
        this.vehicles.pulseStreetcarBell();
        this.audio.playStreetcarBell();
        break;
      case 'second-line':
        this.inhabitants.boostSecondLine();
        this.effects.burstSecondLineConfetti(this.inhabitants.getSecondLineCenter());
        this.audio.playJazzFlourish();
        break;
      case 'pontalba':
        this.effects.tossMardiGrasBeads(new THREE.Vector3(-11.2, 3.3, 2.5));
        this.audio.playJazzFlourish();
        break;
      case 'royal-jazz':
        this.effects.tossMardiGrasBeads(new THREE.Vector3(-4.0, 3.4, -18.0));
        this.effects.spawnMusicNote(new THREE.Vector3(-10.3, 2.2, -18.0));
        this.audio.playJazzFlourish();
        break;
      case 'cafe-du-monde':
        this.effects.triggerCafeSteamBurst();
        this.audio.playStreetcarBell();
        break;
      case 'jackson-square':
        for (let i = 0; i < 6; i++) {
          this.effects.spawnMusicNote(new THREE.Vector3((Math.random() - 0.5) * 2.0, 0.5, -4.45));
        }
        this.audio.playJazzFlourish();
        break;
    }
  }

  private flyTo(endPos: THREE.Vector3, endTarget: THREE.Vector3, duration = 1.1): void {
    this.cameraFlight = {
      startPos: this.camera.position.clone(),
      endPos,
      startTarget: this.controls.target.clone(),
      endTarget,
      elapsed: 0,
      duration,
    };
  }

  private pickLandmarkAt(clientX: number, clientY: number): LandmarkId | null {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);

    const targets = [
      this.landmarks.group,
      this.creoleQuarter.group,
      this.vehicles.group,
      this.inhabitants.group,
    ];
    const hits = this.raycaster.intersectObjects(targets, true);
    for (const hit of hits) {
      const id = hit.object.userData?.landmarkId as LandmarkId | undefined;
      if (id) return id;
    }
    return null;
  }

  private handlePointerDown = (e: PointerEvent): void => {
    this.pointerDownPos.set(e.clientX, e.clientY);
  };

  private handlePointerUp = (e: PointerEvent): void => {
    const dist = Math.hypot(e.clientX - this.pointerDownPos.x, e.clientY - this.pointerDownPos.y);
    if (dist > 6) return; // user was orbiting/panning

    const hitId = this.pickLandmarkAt(e.clientX, e.clientY);
    if (hitId) {
      this.focusLandmark(hitId, true);
    }
  };

  private handlePointerMove = (e: PointerEvent): void => {
    if (e.buttons !== 0) {
      this.renderer.domElement.style.cursor = 'grabbing';
      return;
    }
    const hitId = this.pickLandmarkAt(e.clientX, e.clientY);
    this.renderer.domElement.style.cursor = hitId ? 'pointer' : 'grab';
  };

  private handleResize = (): void => {
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    this.composer.setSize(w, h);
    this.bloomPass.setSize(w, h);
  };

  private updateLighting(dt: number): void {
    const targetMorning = this.mood === 'morning' ? 1 : 0;
    const targetGolden = this.mood === 'golden' ? 1 : 0;
    const targetNight = this.mood === 'night' ? 1 : 0;
    const targetRain = this.weather === 'rain' ? 1 : 0;

    const k = Math.min(1, dt * 2.4);
    this.morningFactor = THREE.MathUtils.lerp(this.morningFactor, targetMorning, k);
    this.goldenFactor = THREE.MathUtils.lerp(this.goldenFactor, targetGolden, k);
    this.nightFactor = THREE.MathUtils.lerp(this.nightFactor, targetNight, k);
    this.rainFactor = THREE.MathUtils.lerp(this.rainFactor, targetRain, k);

    // Renormalize mood weights for clean triplet mixing
    const sum = this.morningFactor + this.goldenFactor + this.nightFactor || 1;
    const mW = this.morningFactor / sum;
    const gW = this.goldenFactor / sum;
    const nW = this.nightFactor / sum;

    // Sun/Moon directional light position & color
    const sunPosM = new THREE.Vector3(36, 30, 18); // crisp east morning sun
    const sunPosG = new THREE.Vector3(-36, 17, 24); // low honey-amber southwest golden hour sun
    const sunPosN = new THREE.Vector3(24, 34, -22); // high cool silver-blue moonlight

    this.sunLight.position
      .set(0, 0, 0)
      .addScaledVector(sunPosM, mW)
      .addScaledVector(sunPosG, gW)
      .addScaledVector(sunPosN, nW);

    const sunColM = new THREE.Color('#fff4df');
    const sunColG = new THREE.Color('#ffbd6e');
    const sunColN = new THREE.Color('#7fa3e6');
    this.sunLight.color.setRGB(
      sunColM.r * mW + sunColG.r * gW + sunColN.r * nW,
      sunColM.g * mW + sunColG.g * gW + sunColN.g * nW,
      sunColM.b * mW + sunColG.b * gW + sunColN.b * nW
    );
    const rainDim = 1 - this.rainFactor * 0.42;
    this.sunLight.intensity = (2.65 * mW + 2.55 * gW + 0.52 * nW) * rainDim;

    // Hemisphere ambient sky/ground bounce
    const hemiSkyM = new THREE.Color('#b8daf2');
    const hemiSkyG = new THREE.Color('#ffd3a8');
    const hemiSkyN = new THREE.Color('#283c6b');
    this.hemiLight.color.setRGB(
      hemiSkyM.r * mW + hemiSkyG.r * gW + hemiSkyN.r * nW,
      hemiSkyM.g * mW + hemiSkyG.g * gW + hemiSkyN.g * nW,
      hemiSkyM.b * mW + hemiSkyG.b * gW + hemiSkyN.b * nW
    );
    const hemiGndM = new THREE.Color('#6b5f52');
    const hemiGndG = new THREE.Color('#4f3c4a');
    const hemiGndN = new THREE.Color('#1a1628');
    this.hemiLight.groundColor.setRGB(
      hemiGndM.r * mW + hemiGndG.r * gW + hemiGndN.r * nW,
      hemiGndM.g * mW + hemiGndG.g * gW + hemiGndN.g * nW,
      hemiGndM.b * mW + hemiGndG.b * gW + hemiGndN.b * nW
    );
    this.hemiLight.intensity = (1.15 * mW + 0.88 * gW + 0.45 * nW) * (1 - this.rainFactor * 0.15);

    // Subtle cool sky-side fill light so shadow sides stay luminous & sculptural
    this.fillLight.intensity = 0.65 * mW + 0.58 * gW + 0.25 * nW;

    // Atmospheric Louisiana haze/fog color & density
    const fogM = new THREE.Color('#dfdedc');
    const fogG = new THREE.Color('#e0a578');
    const fogN = new THREE.Color('#151a30');
    this.fog.color.setRGB(
      fogM.r * mW + fogG.r * gW + fogN.r * nW,
      fogM.g * mW + fogG.g * gW + fogN.g * nW,
      fogM.b * mW + fogG.b * gW + fogN.b * nW
    );
    if (this.rainFactor > 0.01) {
      const rainFog = new THREE.Color(nW > 0.5 ? '#121828' : '#7b8794');
      this.fog.color.lerp(rainFog, this.rainFactor * 0.55);
    }
    this.fog.density = 0.0036 + mW * 0.001 + nW * 0.0014 + this.rainFactor * 0.0046;

    // Selective bloom: subtle warmth in day, lush radiant neon/gas-lamp glow at Jazz Night!
    this.bloomPass.strength = 0.12 * mW + 0.24 * gW + 0.54 * nW;
    this.bloomPass.threshold = 0.92 * mW + 0.86 * gW + 0.72 * nW;
    this.renderer.toneMappingExposure = 1.06 * mW + 1.09 * gW + 1.04 * nW;
  }

  private animate = (nowMs: number): void => {
    this.rafId = requestAnimationFrame(this.animate);

    const rawDt = Math.min((nowMs - this.lastFrameMs) / 1000, 0.08);
    this.lastFrameMs = nowMs;

    // Update smooth camera flight if active
    if (this.cameraFlight) {
      this.cameraFlight.elapsed += rawDt;
      const t = Math.min(1, this.cameraFlight.elapsed / this.cameraFlight.duration);
      // Smooth cubic ease-in-out
      const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      this.camera.position.lerpVectors(this.cameraFlight.startPos, this.cameraFlight.endPos, ease);
      this.controls.target.lerpVectors(this.cameraFlight.startTarget, this.cameraFlight.endTarget, ease);
      if (t >= 1) {
        this.cameraFlight = null;
      }
    }

    this.controls.update();
    this.updateLighting(rawDt);

    const simDt = this.paused ? 0 : rawDt * this.speedMultiplier;
    this.simTime += simDt;

    const ctx: UpdateContext = {
      time: this.simTime,
      dt: simDt,
      mood: this.mood,
      morningFactor: this.morningFactor,
      goldenFactor: this.goldenFactor,
      nightFactor: this.nightFactor,
      rainFactor: this.rainFactor,
      sunDirection: this.sunLight.position.clone().normalize(),
      steamboatX: this.vehicles.steamboatX,
      tugX: this.vehicles.tugX,
      streetcarX: this.vehicles.streetcarX,
    };

    // Update every living subsystem
    this.env.update(ctx);
    this.terrain.update(ctx);
    this.water.update(ctx);
    this.landmarks.update(ctx);
    this.creoleQuarter.update(ctx);
    this.nature.update(ctx);
    this.vehicles.update(ctx);
    this.inhabitants.update(ctx);
    this.effects.update(
      ctx,
      this.vehicles.getSteamboatStackWorldPositions(),
      this.inhabitants.getSecondLineCenter()
    );
    this.audio.update(ctx);

    this.composer.render();
  };

  dispose(): void {
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.handleResize);
    this.renderer.domElement.removeEventListener('pointerdown', this.handlePointerDown);
    this.renderer.domElement.removeEventListener('pointerup', this.handlePointerUp);
    this.renderer.domElement.removeEventListener('pointermove', this.handlePointerMove);
    this.controls.dispose();
    this.audio.dispose();
    this.renderer.dispose();
  }
}
