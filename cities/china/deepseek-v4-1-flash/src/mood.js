import * as THREE from 'three';
import { MOODS, MOOD_NUMERIC_KEYS, MOOD_COLOR_KEYS } from './config.js';
import { damp } from './utils.js';

/**
 * Owns the interpolated lighting / atmosphere state and applies it to
 * the renderer, lights, fog, bloom, sky, water and registered materials.
 */
export class MoodManager {
  constructor({ renderer, scene, camera, bloomPass, sunLight, sky, water, onEnvChange }) {
    this.renderer = renderer;
    this.scene = scene;
    this.camera = camera;
    this.bloomPass = bloomPass;
    this.sunLight = sunLight;
    this.sky = sky;
    this.water = water;
    this.onEnvChange = onEnvChange;

    this.mode = 'dusk';
    this.transitioning = false;
    this.listeners = new Set();

    // mutable current values
    this.n = {};
    this.c = {};
    this.targetN = {};
    this.targetC = {};

    for (const key of MOOD_NUMERIC_KEYS) {
      this.n[key] = MOODS[this.mode][key];
      this.targetN[key] = MOODS[this.mode][key];
    }
    for (const key of MOOD_COLOR_KEYS) {
      this.c[key] = new THREE.Color(MOODS[this.mode][key]);
      this.targetC[key] = new THREE.Color(MOODS[this.mode][key]);
    }

    this.sunDir = new THREE.Vector3(...MOODS[this.mode].lightDir).normalize();
    this.targetLightDir = new THREE.Vector3(...MOODS[this.mode].lightDir).normalize();
    this.skySunDir = new THREE.Vector3(...MOODS[this.mode].skySunDir).normalize();
    this.targetSkySunDir = new THREE.Vector3(...MOODS[this.mode].skySunDir).normalize();
    this.moonDir = new THREE.Vector3(...MOODS[this.mode].moonDir).normalize();
    this.targetMoonDir = new THREE.Vector3(...MOODS[this.mode].moonDir).normalize();

    this.emissives = []; // { mat, day, night, curve }
    this.signMaterials = []; // basic textured materials { mat, day, night }
    this.pointLights = []; // { light, day, night }
    this.envDirty = false;
    this.envTimer = 0;
    this.envRT = null;
    this.lastFogColor = new THREE.Color();

    this.applyToScene();
  }

  /** create THREE.Color target state for env generation from palette */
  paletteColors(key) {
    const p = MOODS[key];
    const out = {};
    for (const k of ['envTop', 'envHorizon', 'envGround', 'skyTop', 'skyHorizon', 'fogColor']) {
      out[k] = new THREE.Color(p[k]);
    }
    return out;
  }

  setMode(key, { instant = false } = {}) {
    if (!MOODS[key] || key === this.mode) return;
    this.mode = key;
    const p = MOODS[key];
    for (const k of MOOD_NUMERIC_KEYS) this.targetN[k] = p[k];
    for (const k of MOOD_COLOR_KEYS) this.targetC[k].set(p[k]);
    this.targetLightDir.set(...p.lightDir).normalize();
    this.targetSkySunDir.set(...p.skySunDir).normalize();
    this.targetMoonDir.set(...p.moonDir).normalize();

    if (instant) {
      for (const k of MOOD_NUMERIC_KEYS) this.n[k] = p[k];
      for (const k of MOOD_COLOR_KEYS) this.c[k].set(p[k]);
      this.sunDir.copy(this.targetLightDir);
      this.skySunDir.copy(this.targetSkySunDir);
      this.moonDir.copy(this.targetMoonDir);
      this.envDirty = true;
    } else {
      this.transitioning = true;
      this.envDirty = true;
    }
    this.applyToScene();
    for (const fn of this.listeners) fn(key, MOODS[key]);
  }

  onChange(fn) {
    this.listeners.add(fn);
  }

  /** register emissive standard material that should light up at night */
  registerEmissive(mat, { day = 0.2, night = 1.4, curve = 1.25 } = {}) {
    mat.emissiveIntensity = day;
    this.emissives.push({ mat, day, night, curve });
  }

  /** register MeshBasicMaterial (textured sign) whose brightness follows night */
  registerSign(mat, { day = 0.86, night = 1.5 } = {}) {
    this.signMaterials.push({ mat, day, night, base: mat.color.clone() });
  }

  registerPointLight(light, { day = 0, night = 1 } = {}) {
    this.pointLights.push({ light, day, night });
    light.intensity = day;
  }

  update(dt) {
    const p = MOODS[this.mode];
    let changed = false;
    const lambda = 2.1;
    for (const k of MOOD_NUMERIC_KEYS) {
      const next = damp(this.n[k], this.targetN[k], lambda, dt);
      if (Math.abs(next - this.n[k]) > 1e-5) changed = true;
      this.n[k] = next;
    }
    const tc = 1 - Math.exp(-lambda * dt);
    for (const k of MOOD_COLOR_KEYS) {
      if (this.c[k].getHex() !== this.targetC[k].getHex() || this.c[k].r !== this.targetC[k].r) {
        this.c[k].lerp(this.targetC[k], tc);
        changed = true;
      }
    }
    this.sunDir.lerp(this.targetLightDir, tc);
    this.skySunDir.lerp(this.targetSkySunDir, tc);
    this.moonDir.lerp(this.targetMoonDir, tc);

    if (this.transitioning) {
      let done = true;
      for (const k of MOOD_NUMERIC_KEYS) {
        if (Math.abs(this.n[k] - this.targetN[k]) > 0.002) { done = false; break; }
      }
      if (done) {
        for (const k of MOOD_NUMERIC_KEYS) this.n[k] = this.targetN[k];
        for (const k of MOOD_COLOR_KEYS) this.c[k].copy(this.targetC[k]);
        this.sunDir.copy(this.targetLightDir);
        this.skySunDir.copy(this.targetSkySunDir);
        this.moonDir.copy(this.targetMoonDir);
        this.transitioning = false;
        this.envDirty = true;
      }
    }

    // env map regeneration (throttled during transitions)
    this.envTimer -= dt;
    if (this.envDirty && this.envTimer <= 0) {
      this.regenerateEnv();
      this.envDirty = this.transitioning;
      this.envTimer = 0.45;
    }

    this.applyToScene();
  }

  applyToScene() {
    const n = this.n;
    const c = this.c;
    const p = MOODS[this.mode];

    // renderer
    this.renderer.toneMappingExposure = n.exposure;
    if (this.bloomPass) {
      this.bloomPass.strength = n.bloomStrength;
      this.bloomPass.radius = n.bloomRadius;
      this.bloomPass.threshold = n.bloomThreshold;
    }
    // fog
    if (this.scene.fog) {
      this.scene.fog.color.copy(c.fogColor);
      this.scene.fog.density = n.fogDensity;
    }
    // sun / moon directional light
    const sun = this.sunLight;
    if (sun) {
      sun.color.copy(c.lightColor);
      sun.intensity = n.lightIntensity;
      sun.position.copy(this.sunDir).multiplyScalar(34).add(new THREE.Vector3(0, 1.2, 0));
      sun.target.position.set(0, 1.2, 0);
      sun.target.updateMatrixWorld();
    }
    // emissive materials
    for (const e of this.emissives) {
      const t = Math.pow(THREE.MathUtils.clamp(n.night, 0, 1), e.curve);
      e.mat.emissiveIntensity = e.day + (e.night - e.day) * t;
    }
    // sign brightness
    for (const s of this.signMaterials) {
      const f = s.day + (s.night - s.day) * THREE.MathUtils.clamp(n.night, 0, 1);
      s.mat.color.copy(s.base).multiplyScalar(f);
    }
    // point lights (registered after construction)
    for (const pl of this.pointLights) {
      pl.light.intensity = pl.day + (pl.night - pl.day) * THREE.MathUtils.clamp(n.night, 0, 1);
    }

    // sky + water uniforms
    if (this.sky && this.sky.updateMood) {
      this.sky.updateMood(this);
    }
    if (this.water && this.water.updateMood) {
      this.water.updateMood(this);
    }
  }

  regenerateEnv() {
    if (!this.onEnvChange) return;
    const cols = {};
    for (const k of ['envTop', 'envHorizon', 'envGround']) cols[k] = this.c[k].clone();
    this.onEnvChange(cols);
  }
}
