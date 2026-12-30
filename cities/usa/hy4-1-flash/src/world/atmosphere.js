import * as THREE from 'three';

const SKY_VERT = /* glsl */`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SKY_FRAG = /* glsl */`
  uniform vec3 uTop;
  uniform vec3 uHorizon;
  uniform vec3 uBottom;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform float uSunGlow;
  uniform float uNight;
  varying vec3 vDir;

  float hash(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }

  void main() {
    vec3 d = normalize(vDir);
    float h = d.y;
    float t = clamp((h + 0.95) / 1.0, 0.0, 1.0);
    vec3 col = mix(uBottom, uHorizon, smoothstep(0.0, 0.62, t));
    col = mix(col, uTop, smoothstep(0.55, 1.0, t));

    float sunDot = max(dot(d, normalize(uSunDir)), 0.0);
    col += uSunColor * pow(sunDot, 12.0) * 0.32 * uSunGlow;
    col += uSunColor * pow(sunDot, 180.0) * 1.1 * uSunGlow;

    // stars at night
    if (uNight > 0.01 && t > 0.35) {
      vec3 cell = floor(d * 220.0);
      float s = hash(cell);
      float star = smoothstep(0.996, 0.9995, s);
      float twinkle = 0.7 + 0.3 * sin(s * 90.0 + uNight * 10.0);
      col += vec3(0.85, 0.9, 1.0) * star * twinkle * uNight * smoothstep(0.35, 0.7, t);
    }
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export const MOODS = {
  golden: {
    label: 'Golden Hour',
    skyTop: 0x5282b5, skyHorizon: 0xf5b788, skyBottom: 0x3b5666,
    sun: 0xffb46b, sunIntensity: 2.45, sunDir: [34, 20, 18],
    hemiSky: 0xbcd8f0, hemiGround: 0x8a6c50, hemiIntensity: 0.95,
    ambient: 0xffd6ad, ambientIntensity: 0.28,
    fog: 0xd9a98a, fogDensity: 0.0036,
    sunGlow: 1.0, night: 0.0, lamp: 0.12, window: 0.1,
    waterSun: 0xffc07c,
  },
  day: {
    label: 'High Noon',
    skyTop: 0x4e8fc8, skyHorizon: 0xcfe6f2, skyBottom: 0x6d92a5,
    sun: 0xfff2d8, sunIntensity: 2.7, sunDir: [24, 38, 16],
    hemiSky: 0xdcefff, hemiGround: 0x8a9478, hemiIntensity: 1.2,
    ambient: 0xffffff, ambientIntensity: 0.32,
    fog: 0xcfe1e8, fogDensity: 0.0024,
    sunGlow: 0.45, night: 0.0, lamp: 0.0, window: 0.0,
    waterSun: 0xfff0cc,
  },
  blue: {
    label: 'Blue Hour',
    skyTop: 0x16274d, skyHorizon: 0xd98775, skyBottom: 0x18233a,
    sun: 0xff9c6e, sunIntensity: 0.95, sunDir: [-30, 6, -12],
    hemiSky: 0x5d7aa8, hemiGround: 0x3b3740, hemiIntensity: 0.62,
    ambient: 0x8fa4cc, ambientIntensity: 0.26,
    fog: 0x4d5878, fogDensity: 0.0042,
    sunGlow: 0.9, night: 0.5, lamp: 1.05, window: 1.0,
    waterSun: 0xffab7a,
  },
  night: {
    label: 'French Quarter Night',
    skyTop: 0x050b1c, skyHorizon: 0x1c2947, skyBottom: 0x070e1c,
    sun: 0x9fb8e8, sunIntensity: 0.22, sunDir: [-26, 30, -14],
    hemiSky: 0x3a5690, hemiGround: 0x221e2c, hemiIntensity: 0.42,
    ambient: 0x526ca4, ambientIntensity: 0.22,
    fog: 0x10192e, fogDensity: 0.0048,
    sunGlow: 0.0, night: 1.0, lamp: 1.8, window: 1.5,
    waterSun: 0x96b4e8,
  },
};

function c(hex) { return new THREE.Color(hex); }
function lerpColor(a, b, t) { return a.clone().lerp(b, t); }

export function createAtmosphere(scene, city, renderer) {
  const skyUniforms = {
    uTop: { value: c(MOODS.golden.skyTop) },
    uHorizon: { value: c(MOODS.golden.skyHorizon) },
    uBottom: { value: c(MOODS.golden.skyBottom) },
    uSunDir: { value: new THREE.Vector3(...MOODS.golden.sunDir).normalize() },
    uSunColor: { value: c(MOODS.golden.sun) },
    uSunGlow: { value: MOODS.golden.sunGlow },
    uNight: { value: 0 },
  };
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(160, 32, 20),
    new THREE.ShaderMaterial({ uniforms: skyUniforms, vertexShader: SKY_VERT, fragmentShader: SKY_FRAG, side: THREE.BackSide, depthWrite: false }),
  );
  scene.add(sky);
  scene.fog = new THREE.FogExp2(MOODS.golden.fog, MOODS.golden.fogDensity);

  const sun = new THREE.DirectionalLight(MOODS.golden.sun, MOODS.golden.sunIntensity);
  sun.position.set(...MOODS.golden.sunDir);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 130;
  sun.shadow.camera.left = -38;
  sun.shadow.camera.right = 38;
  sun.shadow.camera.top = 38;
  sun.shadow.camera.bottom = -38;
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.035;
  scene.add(sun);
  scene.add(sun.target);
  sun.target.position.set(-6, 0, 0);

  const hemi = new THREE.HemisphereLight(MOODS.golden.hemiSky, MOODS.golden.hemiGround, MOODS.golden.hemiIntensity);
  scene.add(hemi);
  const ambient = new THREE.AmbientLight(MOODS.golden.ambient, MOODS.golden.ambientIntensity);
  scene.add(ambient);

  // Warm practical lights around the Quarter (limited count for performance)
  const glowSpots = [
    [-6, 4, -2], [-12, 4, -6], [1, 4, 2], [5.6, 3.5, 7.4],
    [10.5, 3.5, -8], [10.5, 3.5, 8], [-17.5, 4, -4], [-9, 4, 13],
    [0, 4, 13], [-6, 3.2, -12],
  ];
  const pointLights = glowSpots.map(([x, y, z], i) => {
    const pl = new THREE.PointLight(0xffb45c, 0, i < 4 ? 15 : 11, 1.7);
    pl.position.set(x, y, z);
    scene.add(pl);
    return pl;
  });

  // Moon disc at night
  const moon = new THREE.Mesh(
    new THREE.SphereGeometry(2.1, 16, 12),
    new THREE.MeshBasicMaterial({ color: 0xf4f1dc, transparent: true, opacity: 0 }),
  );
  moon.position.set(-60, 46, -60);
  scene.add(moon);

  // Reference facade materials whose emissive is driven by mood
  const emissiveMats = [city.mats.glass, city.mats.litWindow];
  const lampMat = city.mats.lampGlow;
  const lampLightBase = city.lamps;
  // Add halo sprites to lamps for a warm glow
  const haloCanvas = document.createElement('canvas');
  haloCanvas.width = haloCanvas.height = 64;
  const hctx = haloCanvas.getContext('2d');
  const grad = hctx.createRadialGradient(32, 32, 1, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255,224,150,1)');
  grad.addColorStop(0.35, 'rgba(255,185,95,0.45)');
  grad.addColorStop(1, 'rgba(255,160,70,0)');
  hctx.fillStyle = grad;
  hctx.fillRect(0, 0, 64, 64);
  const haloTex = new THREE.CanvasTexture(haloCanvas);
  const haloMat = new THREE.SpriteMaterial({ map: haloTex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
  for (const p of lampLightBase) {
    const sp = new THREE.Sprite(haloMat);
    sp.position.copy(p);
    sp.scale.setScalar(1.6);
    scene.add(sp);
  }

  let current = MOODS.golden;
  let target = MOODS.golden;
  let blend = 1;
  let from = MOODS.golden;
  const state = {};
  const vA = new THREE.Vector3();
  const vB = new THREE.Vector3();

  function applyMood(m) {
    state.skyTop = c(m.skyTop);
    state.skyHorizon = c(m.skyHorizon);
    state.skyBottom = c(m.skyBottom);
    state.sunColor = c(m.sun);
    state.sunDir = new THREE.Vector3(...m.sunDir).normalize();
    state.hemiSky = c(m.hemiSky);
    state.hemiGround = c(m.hemiGround);
    state.ambient = c(m.ambient);
    state.fog = c(m.fog);
    state.waterSun = c(m.waterSun);
    state.sunIntensity = m.sunIntensity;
    state.hemiIntensity = m.hemiIntensity;
    state.ambientIntensity = m.ambientIntensity;
    state.fogDensity = m.fogDensity;
    state.sunGlow = m.sunGlow;
    state.night = m.night;
    state.lamp = m.lamp;
    state.window = m.window;
  }
  applyMood(current);

  function setMood(name, instant = false) {
    const next = MOODS[name] || MOODS.golden;
    if (instant) {
      current = next; target = next; from = next; blend = 1;
      applyMood(next);
    } else {
      from = current;
      target = next;
      blend = 0;
    }
    return next.label;
  }

  function update(t, dt) {
    if (blend < 1) {
      blend = Math.min(1, blend + dt * 0.55);
      const e = blend * blend * (3 - 2 * blend);
      const lerp = (a, b) => a + (b - a) * e;
      state.skyTop = lerpColor(c(from.skyTop), c(target.skyTop), e);
      state.skyHorizon = lerpColor(c(from.skyHorizon), c(target.skyHorizon), e);
      state.skyBottom = lerpColor(c(from.skyBottom), c(target.skyBottom), e);
      state.sunColor = lerpColor(c(from.sun), c(target.sun), e);
      vA.set(...from.sunDir).normalize();
      vB.set(...target.sunDir).normalize();
      state.sunDir = vA.lerp(vB, e).clone();
      state.hemiSky = lerpColor(c(from.hemiSky), c(target.hemiSky), e);
      state.hemiGround = lerpColor(c(from.hemiGround), c(target.hemiGround), e);
      state.ambient = lerpColor(c(from.ambient), c(target.ambient), e);
      state.fog = lerpColor(c(from.fog), c(target.fog), e);
      state.waterSun = lerpColor(c(from.waterSun), c(target.waterSun), e);
      state.sunIntensity = lerp(from.sunIntensity, target.sunIntensity);
      state.hemiIntensity = lerp(from.hemiIntensity, target.hemiIntensity);
      state.ambientIntensity = lerp(from.ambientIntensity, target.ambientIntensity);
      state.fogDensity = lerp(from.fogDensity, target.fogDensity);
      state.sunGlow = lerp(from.sunGlow, target.sunGlow);
      state.night = lerp(from.night, target.night);
      state.lamp = lerp(from.lamp, target.lamp);
      state.window = lerp(from.window, target.window);
      if (blend >= 1) current = target;
    }

    skyUniforms.uTop.value.copy(state.skyTop);
    skyUniforms.uHorizon.value.copy(state.skyHorizon);
    skyUniforms.uBottom.value.copy(state.skyBottom);
    skyUniforms.uSunDir.value.copy(state.sunDir);
    skyUniforms.uSunColor.value.copy(state.sunColor);
    skyUniforms.uSunGlow.value = state.sunGlow;
    skyUniforms.uNight.value = state.night;

    sun.color.copy(state.sunColor);
    sun.intensity = state.sunIntensity;
    sun.position.copy(state.sunDir).multiplyScalar(48).add(new THREE.Vector3(-6, 0, 0));
    hemi.color.copy(state.hemiSky);
    hemi.groundColor.copy(state.hemiGround);
    hemi.intensity = state.hemiIntensity;
    ambient.color.copy(state.ambient);
    ambient.intensity = state.ambientIntensity;
    scene.fog.color.copy(state.fog);
    scene.fog.density = state.fogDensity;

    for (let i = 0; i < pointLights.length; i++) {
      pointLights[i].intensity = state.lamp * (i < 4 ? 9 : 6) * (0.96 + 0.04 * Math.sin(t * 3 + i));
    }
    const flicker = 0.96 + 0.04 * Math.sin(t * 5);
    lampMat.color.setRGB(1, 0.88 - state.night * 0.05, 0.62 - state.night * 0.12);
    haloMat.opacity = Math.min(0.85, state.lamp * 0.55) * flicker;
    for (const m of emissiveMats) {
      m.emissiveIntensity = state.window * (m === city.mats.litWindow ? 1.35 : 0.22);
    }
    moon.material.opacity = state.night * 0.92;

    city.waterUniforms.uTime.value = t;
    city.waterUniforms.uSunDir.value.copy(state.sunDir);
    city.waterUniforms.uSunColor.value.copy(state.waterSun);
    city.waterUniforms.uNight.value = state.night;

    renderer.toneMappingExposure = 1.06 + state.night * 0.14;
    return state.night;
  }

  return { setMood, update, getLabel: () => (blend < 1 ? target.label : current.label) };
}
