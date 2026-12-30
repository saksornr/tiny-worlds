import * as THREE from 'three';
import { rand, lerp, clamp, smoothstep, shoreZ } from './utils.js';

const KEYS = [
  { h: 0,    zen: '#060c1c', mid: '#101a35', hor: '#1d2a46', fog: '#17233a', fd: 0.0095, sun: '#7c9bd0', si: 0.38, hemiSky: '#3b5180', hemiGnd: '#242430', hi: 0.72, night: 1.0, cloud: '#26324e', warm: 0.15 },
  { h: 5.4,  zen: '#101c38', mid: '#2e3455', hor: '#66546c', fog: '#4a4257', fd: 0.011,  sun: '#df8f80', si: 0.55, hemiSky: '#4b547a', hemiGnd: '#23202c', hi: 0.62, night: 0.78, cloud: '#494760', warm: 0.55 },
  { h: 6.8,  zen: '#4c729b', mid: '#9fa8ba', hor: '#f2bb93', fog: '#d4b6a4', fd: 0.0125, sun: '#ffbe8a', si: 1.55, hemiSky: '#b9c8df', hemiGnd: '#6a5a50', hi: 0.95, night: 0.16, cloud: '#e2c6ad', warm: 1.0 },
  { h: 10,   zen: '#4b88c6', mid: '#98c1e0', hor: '#d6e5ef', fog: '#bfd3e0', fd: 0.0062, sun: '#fff1d8', si: 2.25, hemiSky: '#cfe3f5', hemiGnd: '#7a7568', hi: 1.15, night: 0.0,  cloud: '#f0f3f6', warm: 0.2 },
  { h: 14,   zen: '#3d7cbd', mid: '#90bfdf', hor: '#d7e7f1', fog: '#c3d7e6', fd: 0.0052, sun: '#fff8ea', si: 2.4,  hemiSky: '#d4e7f7', hemiGnd: '#827b6d', hi: 1.2,  night: 0.0,  cloud: '#f5f7fa', warm: 0.15 },
  { h: 17.2, zen: '#2f5286', mid: '#9c6a72', hor: '#e7a06a', fog: '#c69476', fd: 0.0072, sun: '#ffaa5e', si: 2.05, hemiSky: '#e5b993', hemiGnd: '#6d5446', hi: 0.95, night: 0.35, cloud: '#e8b49a', warm: 1.15 },
  { h: 18.8, zen: '#0a1430', mid: '#1d2852', hor: '#5c527c', fog: '#2a3354', fd: 0.0084, sun: '#ff9b60', si: 0.95, hemiSky: '#7c94c8', hemiGnd: '#4a3e4a', hi: 1.25, night: 0.92, cloud: '#9aa2c6', warm: 0.75 },
  { h: 20.5, zen: '#070e22', mid: '#141d3a', hor: '#26314f', fog: '#1b2742', fd: 0.0102, sun: '#7f9bd0', si: 0.4,  hemiSky: '#4a6398', hemiGnd: '#2c2c3a', hi: 0.85, night: 1.0, cloud: '#5b6890', warm: 0.2 },
  { h: 24,   zen: '#060c1c', mid: '#101a35', hor: '#1d2a46', fog: '#17233a', fd: 0.0095, sun: '#7c9bd0', si: 0.38, hemiSky: '#2b3c63', hemiGnd: '#171a26', hi: 0.48, night: 1.0, cloud: '#26324e', warm: 0.15 },
];

const cA = new THREE.Color(), cB = new THREE.Color();
function interpColor(a, b, t) {
  return cA.set(a).lerp(cB.set(b), t).clone();
}
export function samplePalette(hour) {
  let i = 0;
  while (i < KEYS.length - 2 && hour > KEYS[i + 1].h) i++;
  const k0 = KEYS[i], k1 = KEYS[i + 1];
  const t = smoothstep(k0.h, k1.h, hour);
  const out = { night: lerp(k0.night, k1.night, t), fd: lerp(k0.fd, k1.fd, t), si: lerp(k0.si, k1.si, t), hi: lerp(k0.hi, k1.hi, t), warm: lerp(k0.warm, k1.warm, t) };
  for (const key of ['zen', 'mid', 'hor', 'fog', 'sun', 'hemiSky', 'hemiGnd', 'cloud']) {
    out[key] = interpColor(k0[key], k1[key], t);
  }
  return out;
}

const SKY_VERT = /* glsl */`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;
const SKY_FRAG = /* glsl */`
uniform vec3 uZenith, uMid, uHorizon, uSunColor, uSunDir;
uniform float uSunGlow, uNight;
varying vec3 vDir;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

void main() {
  vec3 d = normalize(vDir);
  float h = clamp(d.y, -0.15, 1.0);
  vec3 col = mix(uHorizon, uMid, smoothstep(-0.01, 0.14, h));
  col = mix(col, uZenith, smoothstep(0.10, 0.55, h));
  // warm glow band around sunset direction
  vec3 sd = normalize(uSunDir);
  float sunDot = max(dot(d, sd), 0.0);
  float horizonMask = exp(-abs(d.y - 0.03) * 9.0);
  col += uSunColor * pow(sunDot, 5.0) * horizonMask * uSunGlow * 0.38;
  col += uSunColor * pow(sunDot, 90.0) * uSunGlow * 0.6;
  col += uSunColor * pow(sunDot, 900.0) * uSunGlow * 2.5;
  // subtle moon disc at night
  float moonDot = max(dot(d, normalize(vec3(-sd.x, abs(sd.y) + 0.4, -sd.z))), 0.0);
  col += vec3(0.75, 0.83, 1.0) * pow(moonDot, 1200.0) * uNight * 1.5;
  col += vec3(0.3, 0.4, 0.65) * pow(moonDot, 60.0) * uNight * 0.16;
  // stars
  if (uNight > 0.15 && h > 0.02) {
    vec2 uv = vec2(atan(d.z, d.x) * 12.0, asin(clamp(d.y, -1.0, 1.0)) * 24.0);
    vec2 g = floor(uv * 6.0);
    float r = hash(g);
    if (r > 0.988) {
      vec2 f = fract(uv * 6.0) - 0.5;
      float s = smoothstep(0.14, 0.0, length(f));
      float twinkle = 0.65 + 0.35 * sin(hash(g + 7.0) * 60.0 + uNight * 40.0);
      col += vec3(0.85, 0.92, 1.0) * s * twinkle * smoothstep(0.15, 0.85, uNight) * smoothstep(0.02, 0.3, h) * 0.75;
    }
  }
  gl_FragColor = vec4(col, 1.0);
}
`;

export function createAtmosphere(ctx) {
  const { scene, M } = ctx;

  // Sky dome
  const skyUniforms = {
    uZenith: { value: new THREE.Color('#0d1936') },
    uMid: { value: new THREE.Color('#333457') },
    uHorizon: { value: new THREE.Color('#a25f58') },
    uSunColor: { value: new THREE.Color('#ff9b60') },
    uSunDir: { value: new THREE.Vector3(-0.6, 0.18, -0.6).normalize() },
    uSunGlow: { value: 1 },
    uNight: { value: 0.92 },
  };
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(360, 32, 20),
    new THREE.ShaderMaterial({ vertexShader: SKY_VERT, fragmentShader: SKY_FRAG, uniforms: skyUniforms, side: THREE.BackSide, depthWrite: false, fog: false })
  );
  sky.renderOrder = -100;
  sky.userData.dynamic = true;
  scene.add(sky);
  scene.fog = new THREE.FogExp2('#3c4160', 0.0098);

  // Lighting
  const hemi = new THREE.HemisphereLight('#4d5d8a', '#2a2430', 0.72);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight('#ff9b60', 1.4);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -62; sun.shadow.camera.right = 62;
  sun.shadow.camera.top = 62; sun.shadow.camera.bottom = -62;
  sun.shadow.camera.near = 10; sun.shadow.camera.far = 190;
  sun.shadow.bias = -0.00045;
  sun.shadow.normalBias = 0.035;
  scene.add(sun);
  scene.add(sun.target);
  sun.target.position.set(0, 6, 0);

  const fill = new THREE.DirectionalLight('#7fa6df', 0.48);
  fill.position.set(45, 36, 60);
  scene.add(fill);

  // Warm grazing light from the riverfront, lifting the cliffside facades at dusk
  const riverGlow = new THREE.DirectionalLight('#ffb574', 0.4);
  riverGlow.position.set(-8, 14, 85);
  scene.add(riverGlow);

  // Hero accent lights (warm city glow reflected onto river & facades)
  const glowLights = [];
  const addGlow = (color, intensity, distance, x, y, z) => {
    const l = new THREE.PointLight(color, intensity, distance, 1.7);
    l.position.set(x, y, z);
    l.userData.base = intensity;
    scene.add(l);
    glowLights.push(l);
    return l;
  };
  addGlow('#ffab55', 1.8, 32, 4, 10, 13);     // Hongyadong warmth
  addGlow('#ff9645', 1.25, 26, -3, 6, 14);    // lower stilt lanes
  addGlow('#ffd08a', 1.2, 24, 6, 19, -19);    // Jiefangbei plaza
  addGlow('#ff8c46', 0.95, 20, 18, 9, 4);     // hotpot street
  addGlow('#ffcf8a', 1.0, 22, -21, 16, 1);    // Liziba tower
  addGlow('#5bc6ff', 0.65, 24, 0, 8, 23);     // bridge cool accent

  // Clouds: drifting soft puffs
  const cloudGroup = new THREE.Group();
  cloudGroup.name = 'clouds';
  cloudGroup.userData.dynamic = true;
  scene.add(cloudGroup);
  const clouds = [];
  const cloudMat = new THREE.SpriteMaterial({
    map: M.softDisc.map, transparent: true, depthWrite: false, opacity: 0.13,
    color: '#9aa2c6', blending: THREE.AdditiveBlending, fog: false,
  });
  for (let i = 0; i < 12; i++) {
    const g = new THREE.Group();
    g.position.set(rand(-120, 120), rand(54, 74), rand(-105, 105));
    const puffs = 3 + Math.floor(rand(0, 4));
    for (let p = 0; p < puffs; p++) {
      const s = new THREE.Sprite(cloudMat);
      s.position.set(rand(-8, 8), rand(-1.6, 1.6), rand(-4, 4));
      const sc = rand(14, 28);
      s.scale.set(sc * 1.8, sc * 0.65, 1);
      g.add(s);
    }
    cloudGroup.add(g);
    clouds.push({ g, speed: rand(0.18, 0.5) });
  }

  // River mist sprites & floating fog ribbons
  const mistGroup = new THREE.Group();
  mistGroup.userData.dynamic = true;
  scene.add(mistGroup);
  const mistSprites = [];
  for (let i = 0; i < 52; i++) {
    const x = rand(-44, 44);
    const z = shoreZ(x) + rand(1.5, 21);
    const s = new THREE.Sprite(M.mist.clone());
    const sc = rand(8, 20);
    s.scale.set(sc * 2.1, sc * 0.48, 1);
    s.position.set(x, rand(1.4, 5.5), z);
    s.material.opacity = rand(0.07, 0.19);
    mistGroup.add(s);
    mistSprites.push({ s, speed: rand(0.25, 0.8), baseOpacity: s.material.opacity, phase: rand(0, 6.28) });
  }
  // cliff mist ribbons
  for (let i = 0; i < 14; i++) {
    const x = rand(-40, 38);
    const s = new THREE.Sprite(M.mist.clone());
    s.scale.set(rand(12, 22), rand(2.5, 5), 1);
    s.position.set(x, rand(7, 15), shoreZ(x) - rand(2, 9));
    s.material.opacity = rand(0.05, 0.13);
    mistGroup.add(s);
    mistSprites.push({ s, speed: rand(0.12, 0.35), baseOpacity: s.material.opacity, phase: rand(0, 6.28) });
  }

  // Sky lanterns (天灯) — released from the riverfront at night
  const lanternGroup = new THREE.Group();
  lanternGroup.userData.dynamic = true;
  scene.add(lanternGroup);
  const lanterns = [];
  const lanternBodyGeo = new THREE.CylinderGeometry(0.28, 0.2, 0.62, 8);
  const lanternMat = M.lanternGold;
  const flameMat = new THREE.SpriteMaterial({ map: M.softDisc.map, color: '#ffd27a', transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false });
  for (let i = 0; i < 26; i++) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(lanternBodyGeo, lanternMat);
    g.add(body);
    const flame = new THREE.Sprite(flameMat);
    flame.position.y = -0.2; flame.scale.set(1.2, 1.2, 1);
    g.add(flame);
    lanternGroup.add(g);
    lanterns.push({
      g, x: rand(-34, 28), y: rand(-5, 42), z: shoreZ(rand(-34, 28)) + rand(2, 10),
      vy: rand(0.55, 1.1), phase: rand(0, 6.28), drift: rand(-0.16, 0.16),
    });
  }

  let mistEnabled = true, lanternsEnabled = true;
  const state = { hour: 18.8, palette: null };

  function setHour(hour) {
    state.hour = ((hour % 24) + 24) % 24;
    const p = samplePalette(state.hour);
    state.palette = p;
    skyUniforms.uZenith.value.copy(p.zen);
    skyUniforms.uMid.value.copy(p.mid);
    skyUniforms.uHorizon.value.copy(p.hor);
    skyUniforms.uSunColor.value.copy(p.sun);
    skyUniforms.uNight.value = p.night;

    // Sun/moon arc
    const a = (state.hour - 6) / 12 * Math.PI;
    const elev = Math.sin(a);
    const isDay = elev > -0.08;
    const sx = Math.cos(a) * 95;
    const sy = Math.max(8, elev * 82 + 8);
    const sz = -52 + Math.sin(a * 0.5) * 28;
    const dir = new THREE.Vector3(isDay ? sx : -sx * 0.7, isDay ? sy : 48, isDay ? sz : -sz).normalize();
    skyUniforms.uSunDir.value.copy(dir);
    skyUniforms.uSunGlow.value = clamp(p.warm, 0.12, 1.4);
    sun.position.copy(dir).multiplyScalar(115);
    sun.position.y = Math.max(14, sun.position.y);
    sun.color.copy(isDay ? p.sun : new THREE.Color('#8ba8dc'));
    sun.intensity = p.si;
    hemi.color.copy(p.hemiSky);
    hemi.groundColor.copy(p.hemiGnd);
    hemi.intensity = p.hi;
    fill.intensity = lerp(0.42, 0.62, 1 - p.night);
    fill.color.copy(p.hemiSky);
    riverGlow.intensity = lerp(0.12, 0.62, p.night);
    cloudMat.color.copy(p.cloud);
    scene.fog.color.copy(p.fog);
    scene.fog.density = p.fd * (mistEnabled ? 1.0 : 0.62);
    ctx.waterUniforms.uFogColor.value.copy(p.fog);
    ctx.waterUniforms.uFogDensity.value = scene.fog.density;
    ctx.waterUniforms.uNight.value = p.night;
    ctx.waterUniforms.uSunColor.value.copy(p.sun);
    ctx.waterUniforms.uSunDir.value.copy(dir);

    // Glow materials
    for (const m of ctx.glowMats) {
      m.emissiveIntensity = lerp(m.userData.glowDay, m.userData.glowNight, p.night);
    }
    for (const l of glowLights) {
      l.intensity = l.userData.base * (0.06 + p.night * 0.94);
    }
    ctx.baseExposure = lerp(1.08, 0.98, p.night);
    ctx.renderer.toneMappingExposure = ctx.baseExposure;
    if (ctx.bloomPass) {
      ctx.bloomBaseStrength = lerp(0.20, 0.68, p.night);
      ctx.bloomPass.strength = ctx.bloomBaseStrength;
      ctx.bloomPass.threshold = lerp(0.95, 0.76, p.night);
      ctx.bloomPass.radius = 0.6;
    }
    lanternGroup.visible = lanternsEnabled && p.night > 0.42;
    return p;
  }

  const hongyaCenter = new THREE.Vector3(5, 10, 10);
  function update(dt, t) {
    // Adaptive exposure: close-up landmark views keep their lantern detail crisp
    if (ctx.bloomPass && ctx.baseExposure) {
      const d = ctx.camera.position.distanceTo(hongyaCenter);
      const close = 1 - smoothstep(16, 46, d);
      ctx.bloomPass.strength = ctx.bloomBaseStrength * (1 - close * 0.48);
      ctx.renderer.toneMappingExposure = ctx.baseExposure * (1 - close * 0.16);
    }
    // clouds drift
    for (const c of clouds) {
      c.g.position.x += c.speed * dt;
      if (c.g.position.x > 130) c.g.position.x = -130;
    }
    // mist drift
    for (const m of mistSprites) {
      m.s.position.x += m.speed * dt;
      if (m.s.position.x > 49) m.s.position.x = -49;
      m.s.material.opacity = m.baseOpacity * (0.75 + 0.25 * Math.sin(t * 0.5 + m.phase));
      m.s.visible = mistEnabled;
    }
    // sky lanterns rise and wobble
    const visible = lanternsEnabled && state.palette.night > 0.42;
    lanternGroup.visible = visible;
    if (visible) {
      for (const l of lanterns) {
        l.y += l.vy * dt;
        l.x += (l.drift + Math.sin(t * 0.7 + l.phase) * 0.12) * dt;
        if (l.y > 54) {
          l.y = 2.6;
          l.z = shoreZ(rand(-34, 28)) + rand(2, 10);
          l.x = rand(-34, 28);
        }
        l.g.position.set(l.x, l.y, l.z);
        l.g.rotation.z = Math.sin(t * 1.1 + l.phase) * 0.12;
      }
    }
  }

  return {
    setHour, update, state,
    setMist(v) { mistEnabled = v; setHour(state.hour); },
    setLanterns(v) { lanternsEnabled = v; lanternGroup.visible = v && state.palette.night > 0.42; },
    isMist() { return mistEnabled; },
    isLanterns() { return lanternsEnabled; },
  };
}
