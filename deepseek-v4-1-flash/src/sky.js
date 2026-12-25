import * as THREE from 'three';
import { clamp, lerp, mulberry32, TAU } from './utils.js';
import { makeCloudTexture } from './textures.js';

/* ------------------------------------------------------------------ */
/*  Time-of-day keyframes                                              */
/* ------------------------------------------------------------------ */

export const TIME_PRESETS = [
  { id: 'dawn', zh: '朝霞', en: 'Dawn', t: 0.0, hint: '晨雾初开，第一缕金光落在飞檐上' },
  { id: 'day', zh: '晴昼', en: 'Clear Day', t: 0.25, hint: '天青水碧，整座园林都醒着' },
  { id: 'dusk', zh: '暮金', en: 'Golden Hour', t: 0.5, hint: '落日熔金，万家灯火次第亮起' },
  { id: 'night', zh: '月夜', en: 'Moonlit Night', t: 0.75, hint: '月照千山，灯火与流萤同游' },
];

const RAW_KEYS = [
  {
    t: 0.0, ...TIME_PRESETS[0],
    skyTop: '#27356b', skyMid: '#a66a8f', skyHorizon: '#ffc58f', skyBelow: '#b9828f',
    sunDir: [-0.8, 0.17, 0.42], sunColor: '#ffd2a2', sunIntensity: 2.25,
    fillColor: '#ffd6c2', fillIntensity: 0.42,
    hemiSky: '#a3b3e8', hemiGround: '#5d4c47', hemiIntensity: 0.82,
    fogColor: '#dba795', fogDensity: 0.0052,
    exposure: 1.03, bloom: 0.62, lantern: 1.0, night: 0.42, fireflies: 0.45,
    cloudColor: '#ffe1cf', cloudShade: '#8e6f99', cloudOpacity: 0.86,
    waterDeep: '#1b4654', waterShallow: '#66a79b', waterSky: '#f5baa5', waterSpec: 1.25,
  },
  {
    t: 0.25, ...TIME_PRESETS[1],
    skyTop: '#2b7db9', skyMid: '#7ac0de', skyHorizon: '#dcf3e8', skyBelow: '#afd6d9',
    sunDir: [-0.42, 0.8, 0.44], sunColor: '#fff3d6', sunIntensity: 3.05,
    fillColor: '#fff8ea', fillIntensity: 0.34,
    hemiSky: '#d2ebff', hemiGround: '#6e7f5b', hemiIntensity: 0.96,
    fogColor: '#cbe5e3', fogDensity: 0.0032,
    exposure: 1.0, bloom: 0.26, lantern: 0.14, night: 0.0, fireflies: 0.0,
    cloudColor: '#ffffff', cloudShade: '#a5c7e0', cloudOpacity: 0.82,
    waterDeep: '#15586b', waterShallow: '#59b3a4', waterSky: '#c9eef4', waterSpec: 1.1,
  },
  {
    t: 0.5, ...TIME_PRESETS[2],
    skyTop: '#282557', skyMid: '#bb5b7c', skyHorizon: '#ffc36e', skyBelow: '#b37278',
    sunDir: [-0.82, 0.135, 0.43], sunColor: '#ffb65e', sunIntensity: 2.9,
    fillColor: '#ffb98f', fillIntensity: 0.46,
    hemiSky: '#9784cc', hemiGround: '#5f4640', hemiIntensity: 0.76,
    fogColor: '#e8a27e', fogDensity: 0.0056,
    exposure: 1.05, bloom: 0.72, lantern: 1.1, night: 0.55, fireflies: 0.78,
    cloudColor: '#ffd1a5', cloudShade: '#784e84', cloudOpacity: 0.9,
    waterDeep: '#1a3b55', waterShallow: '#4f9a91', waterSky: '#ffc38b', waterSpec: 1.4,
  },
  {
    t: 0.75, ...TIME_PRESETS[3],
    skyTop: '#04081d', skyMid: '#0f1d49', skyHorizon: '#30477c', skyBelow: '#243257',
    sunDir: [-0.52, 0.58, 0.42], sunColor: '#d3e2ff', sunIntensity: 1.45,
    fillColor: '#7f9cff', fillIntensity: 0.2,
    hemiSky: '#546ba9', hemiGround: '#1c2035', hemiIntensity: 0.5,
    fogColor: '#1b2a52', fogDensity: 0.0058,
    exposure: 1.14, bloom: 0.9, lantern: 2.05, night: 1.0, fireflies: 1.0,
    cloudColor: '#6e86bb', cloudShade: '#1c2a58', cloudOpacity: 0.8,
    waterDeep: '#081c37', waterShallow: '#255376', waterSky: '#567bb6', waterSpec: 1.75,
  },
];

const COLOR_FIELDS = [
  'skyTop', 'skyMid', 'skyHorizon', 'skyBelow', 'sunColor', 'fillColor', 'hemiSky', 'hemiGround',
  'fogColor', 'cloudColor', 'cloudShade', 'waterDeep', 'waterShallow', 'waterSky',
];
const NUMBER_FIELDS = [
  'sunIntensity', 'fillIntensity', 'hemiIntensity', 'fogDensity', 'exposure', 'bloom', 'lantern',
  'night', 'fireflies', 'cloudOpacity', 'waterSpec',
];
const VECTOR_FIELDS = ['sunDir'];

function compileKey(k) {
  const out = { ...k };
  for (const f of COLOR_FIELDS) out[f] = new THREE.Color(k[f]);
  for (const f of VECTOR_FIELDS) {
    out[f] = new THREE.Vector3(...k[f]).normalize();
    // keep a non-normalized handle for blending
    out[f + 'Raw'] = new THREE.Vector3(...k[f]);
  }
  return out;
}

export const KEYFRAMES = RAW_KEYS.map(compileKey);

/* ------------------------------------------------------------------ */
/*  Atmosphere: lights, fog, sky uniforms, cloud colors                */
/* ------------------------------------------------------------------ */

export class Atmosphere {
  constructor(scene, renderer) {
    this.scene = scene;
    this.renderer = renderer;
    this.value = 0.492;
    this.target = 0.492;
    this.auto = false;
    this.autoSpeed = 1 / 150;
    this.state = {
      sunDir: new THREE.Vector3(),
    };
    for (const f of COLOR_FIELDS) this.state[f] = new THREE.Color();
    for (const f of NUMBER_FIELDS) this.state[f] = 0;
  }

  setPreset(t) {
    // find nearest cyclic equivalent to current value
    let d = ((t - this.value + 0.5) % 1 + 1) % 1 - 0.5;
    this.target = this.value + d;
    this.auto = false;
  }

  setAuto(on) {
    this.auto = on;
    if (on) this.target = Math.max(this.target, this.value);
    else this.target = this.value;
  }

  /** Jump the whole cycle forward without easing (used while auto-cycling) */
  advanceAuto(dt) {
    if (!this.auto) return;
    this.target += dt * this.autoSpeed;
    this.value = this.target;
  }

  evaluate(t) {
    const m = ((t % 1) + 1) % 1;
    let i = KEYFRAMES.length - 1;
    for (let k = 0; k < KEYFRAMES.length; k++) {
      if (m >= KEYFRAMES[k].t && m < KEYFRAMES[(k + 1) % KEYFRAMES.length].t) {
        i = k;
        break;
      }
    }
    // handle wrap segment from last key (0.75) to first key (1.0)
    const a = KEYFRAMES[i];
    const b = KEYFRAMES[(i + 1) % KEYFRAMES.length];
    const end = i === KEYFRAMES.length - 1 ? 1 : b.t;
    let u = (m - a.t) / (end - a.t);
    u = clamp(u, 0, 1);
    u = u * u * (3 - 2 * u);
    const s = this.state;
    for (const f of COLOR_FIELDS) s[f].copy(a[f]).lerp(b[f], u);
    for (const f of NUMBER_FIELDS) s[f] = lerp(a[f], b[f], u);
    s.sunDir.copy(a.sunDirRaw).lerp(b.sunDirRaw, u).normalize();
    return s;
  }

  getPhase() {
    const m = ((this.value % 1) + 1) % 1;
    let best = 0;
    let bestD = 99;
    for (let i = 0; i < KEYFRAMES.length; i++) {
      let d = Math.abs(m - KEYFRAMES[i].t);
      d = Math.min(d, 1 - d);
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    }
    return TIME_PRESETS[best];
  }

  update(dt) {
    if (this.auto) {
      this.advanceAuto(dt);
    } else {
      this.value += (this.target - this.value) * (1 - Math.exp(-1.9 * dt));
    }
    return this.evaluate(this.value);
  }
}

/* ------------------------------------------------------------------ */
/*  Sky dome shader                                                    */
/* ------------------------------------------------------------------ */

const SKY_VERT = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
  }
`;

const SKY_FRAG = /* glsl */ `
  precision highp float;
  varying vec3 vDir;
  uniform float uTime;
  uniform vec3 uTop;
  uniform vec3 uMid;
  uniform vec3 uHorizon;
  uniform vec3 uBelow;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uCloudColor;
  uniform vec3 uCloudShade;
  uniform float uNight;
  uniform float uCloudAmount;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = rot * p * 2.03 + 11.7;
      a *= 0.5;
    }
    return v;
  }
  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.zxy + 31.32);
    return fract((p.x + p.y) * p.z);
  }

  void main() {
    vec3 d = normalize(vDir);
    float h = d.y;

    // ---- base gradient -------------------------------------------------
    vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.16, h));
    col = mix(col, uTop, smoothstep(0.1, 0.72, h));
    col = mix(col, uBelow, smoothstep(0.0, -0.32, h));

    // ---- sun / moon disc + glow ---------------------------------------
    float sd = max(dot(d, uSunDir), 0.0);
    float disc = smoothstep(0.99955, 0.99988, sd);
    float halo = pow(sd, 48.0) * 0.55 + pow(sd, 260.0) * 1.3 + pow(sd, 7.0) * 0.16;
    col += uSunColor * halo * (1.0 - uNight * 0.35);
    col = mix(col, uSunColor * (1.15 + 0.85 * vec3(1.0)), disc * 1.15);

    // warm/cool scattering on the horizon opposite the sun
    float anti = pow(max(dot(normalize(vec2(d.x, d.z)), normalize(vec2(-uSunDir.x, -uSunDir.z))), 0.0), 3.0);
    col += uMid * 0.16 * anti * (1.0 - smoothstep(0.0, 0.42, abs(h)));

    // ---- stars + faint river of stars ----------------------------------
    if (uNight > 0.01) {
      vec3 sp = d * 170.0;
      vec3 cell = floor(sp);
      float sh = hash31(cell);
      vec3 off = fract(sp) - 0.5;
      float star = smoothstep(0.9968, 1.0, sh) * smoothstep(0.52, 0.05, length(off));
      float tw = 0.55 + 0.45 * sin(uTime * (1.2 + sh * 3.0) + sh * 80.0);
      float bright = smoothstep(0.9968, 1.0, sh) * 1.9 + smoothstep(0.9993, 1.0, sh) * 2.4;
      vec3 starCol = mix(vec3(0.78, 0.86, 1.0), vec3(1.0, 0.86, 0.68), fract(sh * 37.0));
      float starMask = smoothstep(0.02, 0.28, h);
      // milky band
      float bandCoord = d.y - d.x * 0.42 - d.z * 0.16;
      float band = exp(-pow(bandCoord / 0.16, 2.0));
      float dust = fbm(vec2(d.x * 5.0 + d.z * 2.0, d.z * 6.0 - d.y * 1.5));
      col += vec3(0.25, 0.34, 0.62) * band * smoothstep(0.42, 0.78, dust) * 0.26 * uNight * starMask;
      col += starCol * star * bright * tw * uNight * starMask;
    }

    // ---- drifting cloud layers -----------------------------------------
    if (h > -0.02) {
      float hh = max(h, 0.0);
      // two strata of clouds for depth
      float cloudCol = 0.0;
      vec3 cloudTint = vec3(0.0);
      float cTot = 0.0;
      for (int layer = 0; layer < 2; layer++) {
        float sc = layer == 0 ? 1.25 : 2.3;
        float spd = layer == 0 ? 0.006 : 0.011;
        vec2 uv = d.xz / (hh + (layer == 0 ? 0.32 : 0.22));
        uv = uv * sc + vec2(uTime * spd * (layer == 0 ? 1.0 : -0.6), uTime * spd * 0.35);
        float warp = fbm(uv * 0.7 + vec2(uTime * 0.004, 3.7));
        vec2 wuv = uv + vec2(warp, warp * 0.6) * (layer == 0 ? 1.1 : 0.5);
        float n = fbm(wuv);
        float n2 = fbm(wuv * 2.3 + 5.1);
        float density = smoothstep(layer == 0 ? 0.5 : 0.56, layer == 0 ? 0.78 : 0.82, n + (n2 - 0.5) * 0.25);
        // fade clouds toward the very top and the horizon haze
        density *= smoothstep(0.02, 0.14, h) * (1.0 - smoothstep(0.62, 0.98, h) * 0.6);
        density *= (layer == 0 ? 0.78 : 0.5) * uCloudAmount;
        // shading: light from sun side + cloud thickness
        float lit = smoothstep(0.35, 0.8, n2) * 0.7 + pow(max(dot(d, uSunDir), 0.0), 2.5) * 0.55;
        vec3 cCol = mix(uCloudShade, uCloudColor, clamp(lit, 0.0, 1.0));
        // bright silver lining near sun
        cCol += uSunColor * pow(max(dot(d, uSunDir), 0.0), 10.0) * 0.4;
        cloudTint = mix(cloudTint, cCol, density / max(cTot + density, 0.0001) * 0.85);
        cTot = cTot + density * (1.0 - cTot);
      }
      col = mix(col, cloudTint, clamp(cTot, 0.0, 0.92));
    }

    // subtle dithering to prevent banding
    float dither = (hash21(gl_FragCoord.xy + 3.17) - 0.5) / 255.0;
    col += dither;

    gl_FragColor = vec4(col, 1.0);
  }
`;

/* ------------------------------------------------------------------ */
/*  Cloud sea shader (below the floating island)                       */
/* ------------------------------------------------------------------ */

const SEA_VERT = /* glsl */ `
  varying vec3 vWorld;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorld = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;
const SEA_FRAG = /* glsl */ `
  precision highp float;
  varying vec3 vWorld;
  uniform float uTime;
  uniform vec3 uLight;
  uniform vec3 uShade;
  uniform vec3 uHorizon;
  uniform float uOpacity;
  uniform float uScale;
  uniform float uCut;
  uniform float uFadeStart;
  uniform float uFadeEnd;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
               mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = rot * p * 2.03 + 7.1;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 p = vWorld.xz * uScale;
    float t = uTime * 0.028;
    vec2 drift = vec2(t, t * 0.4);
    float warp = fbm(p * 0.6 + drift * 0.6 + 2.3);
    float n = fbm(p + drift + vec2(warp, -warp) * 0.8);
    float n2 = fbm(p * 2.4 - drift * 1.3 + 8.0);
    float c = smoothstep(0.36, 0.76, n + (n2 - 0.5) * 0.34);
    vec3 col = mix(uShade, uLight, smoothstep(0.3, 0.82, n * 0.7 + n2 * 0.45 + 0.12));
    // soft underside shadow near the island
    float rad = length(vWorld.xz);
    float under = smoothstep(uCut - 2.0, uCut + 7.0, rad);
    col = mix(uShade * 0.86, col, 0.35 + 0.65 * under);
    float fade = 1.0 - smoothstep(uFadeStart, uFadeEnd, rad);
    float alpha = c * fade * uOpacity;
    // horizon blend
    col = mix(col, uHorizon, smoothstep(uFadeStart * 0.65, uFadeEnd, rad) * 0.55);
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

export function createSky(scene) {
  const uniforms = {
    uTime: { value: 0 },
    uTop: { value: new THREE.Color('#282557') },
    uMid: { value: new THREE.Color('#bb5b7c') },
    uHorizon: { value: new THREE.Color('#ffc36e') },
    uBelow: { value: new THREE.Color('#b37278') },
    uSunDir: { value: new THREE.Vector3(-0.82, 0.135, 0.43).normalize() },
    uSunColor: { value: new THREE.Color('#ffb65e') },
    uCloudColor: { value: new THREE.Color('#ffd1a5') },
    uCloudShade: { value: new THREE.Color('#784e84') },
    uNight: { value: 0.55 },
    uCloudAmount: { value: 1.0 },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: SKY_VERT,
    fragmentShader: SKY_FRAG,
    side: THREE.BackSide,
    depthTest: false,
    depthWrite: false,
    fog: false,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(240, 48, 32), mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = -1000;
  mesh.onBeforeRender = (renderer, scn, camera) => {
    mesh.position.copy(camera.position);
    mesh.updateMatrixWorld();
  };
  scene.add(mesh);

  const sky = {
    mesh,
    uniforms,
    update(time, state) {
      uniforms.uTime.value = time;
      uniforms.uTop.value.copy(state.skyTop);
      uniforms.uMid.value.copy(state.skyMid);
      uniforms.uHorizon.value.copy(state.skyHorizon);
      uniforms.uBelow.value.copy(state.skyBelow);
      uniforms.uSunDir.value.copy(state.sunDir);
      uniforms.uSunColor.value.copy(state.sunColor);
      uniforms.uCloudColor.value.copy(state.cloudColor);
      uniforms.uCloudShade.value.copy(state.cloudShade);
      uniforms.uNight.value = state.night;
    },
  };
  return sky;
}

/** Volumetric-looking sea of clouds with layered planes + drifting cloud sprites */
export function createCloudSea(scene) {
  const group = new THREE.Group();
  group.name = 'cloud-sea';

  const layers = [];
  const defs = [
    { y: -8.8, scale: 0.036, opacity: 0.8, cut: 0, fadeStart: 70, fadeEnd: 150, tintLight: 0.72, tintShade: 0.78 },
    { y: -6.4, scale: 0.052, opacity: 0.78, cut: 8, fadeStart: 56, fadeEnd: 125, tintLight: 0.93, tintShade: 0.92 },
    { y: -5.45, scale: 0.075, opacity: 0.62, cut: 11, fadeStart: 44, fadeEnd: 95, tintLight: 1.0, tintShade: 1.0 },
  ];
  for (const def of defs) {
    const uniforms = {
      uTime: { value: 0 },
      uLight: { value: new THREE.Color('#ffd1a5') },
      uShade: { value: new THREE.Color('#784e84') },
      uHorizon: { value: new THREE.Color('#ffc36e') },
      uOpacity: { value: def.opacity },
      uScale: { value: def.scale },
      uCut: { value: def.cut },
      uFadeStart: { value: def.fadeStart },
      uFadeEnd: { value: def.fadeEnd },
    };
    const mat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: SEA_VERT,
      fragmentShader: SEA_FRAG,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
    });
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(340, 340, 1, 1), mat);
    plane.rotation.x = -Math.PI / 2;
    plane.position.y = def.y;
    plane.renderOrder = -900 + layers.length;
    group.add(plane);
    layers.push({ plane, uniforms, def });
  }

  // Soft cloud puffs drifting around the underside
  const puffGroup = new THREE.Group();
  group.add(puffGroup);
  const textures = [makeCloudTexture(11), makeCloudTexture(23), makeCloudTexture(37), makeCloudTexture(53)];
  const rnd = mulberry32(4242);
  const puffs = [];
  const puffCount = 26;
  for (let i = 0; i < puffCount; i++) {
    const mat = new THREE.SpriteMaterial({
      map: textures[i % textures.length],
      transparent: true,
      depthWrite: false,
      opacity: 0.7,
      color: 0xffffff,
      fog: false,
      rotation: (rnd() - 0.5) * 0.2,
    });
    const sp = new THREE.Sprite(mat);
    // distribute around the ring, with a couple tucked near the waterfall
    const angle = (i / puffCount) * TAU + (rnd() - 0.5) * 0.25;
    const radius = 14.5 + rnd() * 11.5;
    const y = -6.8 + rnd() * 4.4;
    sp.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
    const w = 8.5 + rnd() * 7.5;
    const h = w * (0.38 + rnd() * 0.16);
    sp.scale.set(w, h, 1);
    sp.renderOrder = 2;
    mat.opacity = 0.36 + rnd() * 0.38;
    // store base data
    const data = {
      sprite: sp, angle, radius, y, speed: (0.006 + rnd() * 0.009) * (rnd() > 0.5 ? 1 : -1),
      bob: rnd() * TAU, baseOpacity: mat.opacity, w, h, isSea: rnd() > 0.62,
    };
    puffs.push(data);
    puffGroup.add(sp);
  }
  // Extra low clouds right where the waterfall dissolves
  for (let i = 0; i < 4; i++) {
    const mat = new THREE.SpriteMaterial({
      map: textures[i % textures.length], transparent: true, depthWrite: false, opacity: 0.62, fog: false,
    });
    const sp = new THREE.Sprite(mat);
    const a = 0.762 + (i - 1.5) * 0.1;
    const r = 17 + (i % 2) * 2.4;
    sp.position.set(Math.cos(a) * r, -6.1 - i * 0.35, Math.sin(a) * r);
    const w = 9 + i * 1.2;
    sp.scale.set(w, w * 0.42, 1);
    sp.renderOrder = 3;
    puffGroup.add(sp);
    puffs.push({
      sprite: sp, angle: a, radius: r, y: sp.position.y, speed: 0.004 * (i % 2 ? 1 : -1),
      bob: i * 1.7, baseOpacity: 0.55 + i * 0.03, w, h: w * 0.42, isSea: true, fixedAngle: true,
    });
  }

  return {
    group,
    layers,
    puffs,
    update(time, state) {
      for (const l of layers) {
        const u = l.uniforms;
        u.uTime.value = time;
        const d = l.def;
        u.uLight.value.copy(state.cloudColor).multiplyScalar(d.tintLight);
        u.uShade.value.copy(state.cloudShade).multiplyScalar(d.tintShade);
        u.uHorizon.value.copy(state.skyHorizon).lerp(state.fogColor, 0.35);
        u.uOpacity.value = d.opacity * state.cloudOpacity;
      }
      const lightTint = new THREE.Color();
      const shadeTint = new THREE.Color();
      for (const p of puffs) {
        if (!p.fixedAngle) {
          p.angle += p.speed * 0.016; // visual drift
          const r = p.radius + Math.sin(time * 0.08 + p.bob) * 1.2;
          p.sprite.position.set(Math.cos(p.angle) * r, p.y + Math.sin(time * 0.16 + p.bob) * 0.45, Math.sin(p.angle) * r);
        } else {
          p.sprite.position.y = p.y + Math.sin(time * 0.22 + p.bob) * 0.3;
        }
        const mixT = p.isSea ? 0.82 : 0.9;
        lightTint.copy(state.cloudColor).lerp(state.sunColor, 0.18).multiplyScalar(1.03);
        shadeTint.copy(state.cloudShade).lerp(state.fogColor, 0.25).multiplyScalar(0.95);
        p.sprite.material.color.copy(shadeTint).lerp(lightTint, p.isSea ? 0.72 : 0.6);
        p.sprite.material.opacity = p.baseOpacity * state.cloudOpacity * (0.86 + 0.14 * Math.sin(time * 0.25 + p.bob * 2.0));
        p.sprite.material.rotation = Math.sin(time * 0.04 + p.bob) * 0.07;
      }
    },
  };
}

/** Key light rig with shadows, colour-matched point lights and helper data */
export function createLights(scene) {
  const hemi = new THREE.HemisphereLight('#9784cc', '#5f4640', 0.8);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight('#ffb65e', 2.9);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -21;
  sun.shadow.camera.right = 21;
  sun.shadow.camera.top = 23;
  sun.shadow.camera.bottom = -21;
  sun.shadow.camera.near = 18;
  sun.shadow.camera.far = 115;
  sun.shadow.bias = -0.00035;
  sun.shadow.normalBias = 0.045;
  sun.shadow.radius = 3.0;
  sun.target.position.set(0, 1.5, 0);
  scene.add(sun, sun.target);

  const fill = new THREE.DirectionalLight('#ffb98f', 0.45);
  fill.position.set(26, 18, 24);
  fill.target.position.set(0, 2, 0);
  scene.add(fill, fill.target);

  // Warm local lights around the landmarks; intensity driven by lantern level
  const pointDefs = [
    { name: 'pagoda', x: -1.7, y: 9.6, z: -4.7, color: '#ffbb66', power: 30, distance: 15 },
    { name: 'garden', x: 6.4, y: 3.0, z: 7.6, color: '#ffc072', power: 20, distance: 11 },
    { name: 'hall', x: -9.2, y: 3.1, z: 9.8, color: '#ffb968', power: 22, distance: 12 },
    { name: 'bridge', x: 5.3, y: 2.8, z: 3.15, color: '#ffb25e', power: 13, distance: 8 },
    { name: 'courtyard', x: 8.7, y: 5.0, z: -1.2, color: '#ffbe74', power: 18, distance: 9 },
    { name: 'paifang', x: 1.4, y: 3.6, z: 15.6, color: '#ffb45d', power: 14, distance: 9 },
  ];
  const points = pointDefs.map((d) => {
    const l = new THREE.PointLight(d.color, 0, d.distance, 1.8);
    l.position.set(d.x, d.y, d.z);
    scene.add(l);
    return { light: l, def: d };
  });

  return {
    hemi, sun, fill, points,
    apply(state) {
      hemi.color.copy(state.hemiSky);
      hemi.groundColor.copy(state.hemiGround);
      hemi.intensity = state.hemiIntensity;
      sun.color.copy(state.sunColor);
      sun.intensity = state.sunIntensity;
      sun.position.copy(state.sunDir).multiplyScalar(62).add(sun.target.position);
      fill.color.copy(state.fillColor);
      fill.intensity = state.fillIntensity;
      for (const p of points) {
        p.light.intensity = p.def.power * Math.pow(state.lantern, 1.25) * 0.55;
        p.light.color.set(p.def.color);
      }
    },
  };
}
