// Time of day: sun and moon, a backdrop painted like a landscape scroll
// (layered ink-wash mountains in haze), stars, shooting stars, fog and the
// image-based light that tints every glossy surface.
import * as THREE from 'three';
import { clamp, lerp, smoothstep } from './util.js';
import { U } from './materials.js';
import { WU } from './water.js';

export const SU = {
  uTop: { value: new THREE.Color() }, uHor: { value: new THREE.Color() }, uSunDir: { value: new THREE.Vector3() },
  uSunCol: { value: new THREE.Color() }, uMoonDir: { value: new THREE.Vector3() }, uNight: { value: 0 }, uTime: { value: 0 },
  uMount: { value: new THREE.Color() }, uShoot: { value: new THREE.Vector4(0, 0, 0, -10) }, uEnv: { value: 0 },
};

const skyVert = `varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position = p.xyww; }`;
const skyFrag = /* glsl */`
uniform vec3 uTop, uHor, uSunDir, uSunCol, uMoonDir, uMount; uniform float uNight, uTime, uEnv; uniform vec4 uShoot;
varying vec3 vDir;
float h11(float p){ return fract(sin(p*127.1)*43758.5453); }
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
float vn(float x){ float i=floor(x), f=fract(x); f=f*f*(3.0-2.0*f); return mix(h11(i), h11(i+1.0), f); }
float ridge(float a, float seed){
  float s = 0.0, amp = 0.5, fr = 1.0;
  for (int i=0;i<5;i++){ s += amp * vn(a*fr + seed*13.1); fr *= 2.1; amp *= 0.5; }
  return s;
}
void main(){
  vec3 d = normalize(vDir);
  float y = d.y;
  vec3 col = mix(uHor, uTop, smoothstep(-0.02, 0.55, y));
  // Warm glow around the sun, cool glow around the moon.
  float sd = max(dot(d, normalize(uSunDir)), 0.0);
  col += uSunCol * (pow(sd, 8.0) * 0.18 + pow(sd, 64.0) * 0.35) * (1.0 - uNight);
  col += uSunCol * smoothstep(0.9993, 0.9997, sd) * 3.0 * (1.0 - uNight);
  float md = max(dot(d, normalize(uMoonDir)), 0.0);
  col += vec3(0.6,0.7,1.0) * pow(md, 30.0) * 0.12 * uNight;
  float moonDisc = smoothstep(0.99955, 0.9997, md);
  // a faint craters texture on the moon
  vec2 mp = (d.xz - normalize(uMoonDir).xz) * 900.0;
  float crater = 0.85 + 0.15 * h21(floor(mp * 0.25));
  col = mix(col, vec3(1.0, 0.97, 0.88) * 1.6 * crater, moonDisc * uNight);
  // Stars.
  if (uNight > 0.01 && y > 0.0) {
    vec3 sp = d * 260.0;
    vec2 cell = floor(sp.xz + sp.y * 0.37);
    float st = h21(cell);
    float tw = 0.6 + 0.4 * sin(uTime * (1.0 + st * 3.0) + st * 40.0);
    float star = smoothstep(0.996, 1.0, st) * tw;
    vec2 f = fract(sp.xz + sp.y * 0.37) - 0.5;
    star *= smoothstep(0.35, 0.0, length(f));
    col += vec3(0.9, 0.92, 1.0) * star * 1.4 * uNight * smoothstep(0.0, 0.25, y);
    // Milky band
    float band = exp(-pow(dot(d, normalize(vec3(0.4, 0.6, -0.7))) * 4.0, 2.0));
    col += vec3(0.25, 0.28, 0.4) * band * 0.08 * uNight * (0.6 + 0.4 * h21(floor(sp.xz * 0.5)));
  }
  // Shooting star.
  if (uShoot.w > 0.0) {
    float age = uTime - uShoot.w;
    if (age > 0.0 && age < 1.2) {
      vec3 a = normalize(vec3(uShoot.x, 0.55, uShoot.y));
      vec3 dir = normalize(vec3(-uShoot.y, -0.35, uShoot.x));
      vec3 head = normalize(a + dir * age * 0.5);
      vec3 tail = normalize(a + dir * max(0.0, age * 0.5 - 0.12));
      vec3 pa = d - tail, ba = head - tail;
      float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
      float dl = length(pa - ba * h);
      col += vec3(1.0, 0.95, 0.85) * smoothstep(0.0025, 0.0, dl) * h * (1.0 - age / 1.2) * 2.5 * uNight;
    }
  }
  // Ink-wash mountain ranges on the horizon, far ones paler and lost in haze.
  if (uEnv < 0.5) {
    float a = atan(d.z, d.x);
    for (int i = 0; i < 3; i++) {
      float fi = float(i);
      float hgt = 0.02 + 0.09 * (1.0 - fi * 0.28) * ridge(a * (2.2 + fi * 1.3), fi + 1.0);
      hgt += 0.025 * pow(vn(a * 9.0 + fi * 7.0), 3.0);
      float m = smoothstep(hgt + 0.002, hgt - 0.004, y);
      float haze = smoothstep(hgt, -0.05, y);
      vec3 mc = mix(uMount, uHor, 0.82 - fi * 0.24);
      mc = mix(mc, uHor, haze * 0.55);
      col = mix(col, mc, m * (0.75 - fi * 0.08));
    }
  }
  // Below the horizon: fade to the fog colour so the desk melts away.
  col = mix(col, uHor * 0.96, smoothstep(0.0, -0.08, y));
  gl_FragColor = vec4(col, 1.0);
}`;

export function buildSky() {
  const m = new THREE.ShaderMaterial({ uniforms: SU, vertexShader: skyVert, fragmentShader: skyFrag, side: THREE.BackSide, depthWrite: false, fog: false });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(800, 48, 24), m);
  mesh.frustumCulled = false; mesh.renderOrder = -10;
  return mesh;
}

// Palette keyed on sun elevation (degrees).
const KEYS = [
  { e: -20, top: [0.012, 0.018, 0.045], hor: [0.035, 0.045, 0.09], sun: [0, 0, 0], si: 0, amb: 0.22, mount: [0.02, 0.03, 0.06] },
  { e: -7, top: [0.05, 0.07, 0.17], hor: [0.2, 0.17, 0.28], sun: [0.6, 0.3, 0.3], si: 0, amb: 0.32, mount: [0.07, 0.08, 0.14] },
  { e: 0, top: [0.2, 0.26, 0.46], hor: [0.98, 0.52, 0.3], sun: [1.0, 0.42, 0.18], si: 1.3, amb: 0.5, mount: [0.25, 0.2, 0.3] },
  { e: 7, top: [0.3, 0.42, 0.66], hor: [1.0, 0.72, 0.48], sun: [1.0, 0.68, 0.4], si: 2.6, amb: 0.68, mount: [0.32, 0.34, 0.42] },
  { e: 22, top: [0.32, 0.52, 0.74], hor: [0.9, 0.84, 0.72], sun: [1.0, 0.9, 0.76], si: 3.1, amb: 0.82, mount: [0.34, 0.42, 0.46] },
  { e: 60, top: [0.3, 0.52, 0.78], hor: [0.84, 0.86, 0.82], sun: [1.0, 0.96, 0.9], si: 3.3, amb: 0.9, mount: [0.36, 0.45, 0.5] },
];
function samplePalette(e) {
  let i = 0;
  while (i < KEYS.length - 2 && e > KEYS[i + 1].e) i++;
  const a = KEYS[i], b = KEYS[i + 1];
  const t = smoothstep(a.e, b.e, e);
  const mix = (k) => a[k].map((v, j) => lerp(v, b[k][j], t));
  return { top: mix('top'), hor: mix('hor'), sun: mix('sun'), si: lerp(a.si, b.si, t), amb: lerp(a.amb, b.amb, t), mount: mix('mount') };
}

export class TimeOfDay {
  constructor(renderer, scene, sun, skyMesh) {
    this.renderer = renderer; this.scene = scene; this.sun = sun; this.sky = skyMesh;
    this.hours = 16.8; this.night = 0; this.sunElev = 0;
    this.pmrem = new THREE.PMREMGenerator(renderer);
    this.envScene = new THREE.Scene();
    const envSky = new THREE.Mesh(new THREE.SphereGeometry(100, 32, 16), new THREE.ShaderMaterial({
      uniforms: { ...SU, uEnv: { value: 1 } }, vertexShader: skyVert, fragmentShader: skyFrag, side: THREE.BackSide, depthWrite: false,
    }));
    this.envScene.add(envSky);
    this.envRT = null; this.lastEnvHours = -99; this.lastEnvAt = -99;
    this.sunDir = new THREE.Vector3(); this.moonDir = new THREE.Vector3();
    this.fogColor = new THREE.Color();
    this.exposure = 1;
  }
  set(hours, now = 0, force = false) {
    this.hours = ((hours % 24) + 24) % 24;
    const h = this.hours;
    // Sun: rises in the east (+x), noon high in the south (+z), sets in the west.
    const dayAng = ((h - 6) / 12) * Math.PI; // 0 at sunrise, PI at sunset
    const elev = Math.sin(dayAng) * 58; // degrees
    const az = dayAng;
    const er = THREE.MathUtils.degToRad(elev);
    this.sunDir.set(Math.cos(az) * Math.cos(er), Math.sin(er), Math.sin(az) * Math.cos(er) * 0.55 + 0.35).normalize();
    // Moon: opposite, a bit higher.
    const mAng = dayAng + Math.PI;
    const mel = THREE.MathUtils.degToRad(Math.sin(mAng) * 50);
    this.moonDir.set(Math.cos(mAng) * Math.cos(mel), Math.max(0.15, Math.sin(mel)), Math.sin(mAng) * Math.cos(mel) * 0.5 - 0.45).normalize();
    this.sunElev = elev;
    const pal = samplePalette(elev);
    this.night = smoothstep(3, -9, elev);
    SU.uTop.value.setRGB(...pal.top); SU.uHor.value.setRGB(...pal.hor); SU.uMount.value.setRGB(...pal.mount);
    SU.uSunDir.value.copy(this.sunDir); SU.uMoonDir.value.copy(this.moonDir);
    SU.uSunCol.value.setRGB(...pal.sun).multiplyScalar(Math.max(0.6, pal.si * 0.5));
    SU.uNight.value = this.night;
    // Directional light: sun by day, moon by night.
    const sunK = smoothstep(-3, 4, elev), moonK = smoothstep(-2, -10, elev);
    const L = this.sun;
    if (sunK > 0.001) {
      const d = this.sunDir.clone(); if (d.y < 0.08) { d.y = 0.08; d.normalize(); }
      L.position.copy(d).multiplyScalar(70);
      L.color.setRGB(...pal.sun);
      L.intensity = pal.si * sunK;
    } else {
      L.position.copy(this.moonDir).multiplyScalar(70);
      L.color.setRGB(0.55, 0.66, 1.0);
      L.intensity = 0.7 * moonK;
    }
    L.target.position.set(0, 0, 0);
    // Material and water uniforms.
    U.uSunCol.value.copy(L.color).multiplyScalar(L.intensity * 0.45);
    U.uGlow.value = this.night * 2.8 + smoothstep(8, -2, elev) * 0.5;
    U.uCaustic.value = sunK;
    WU.uSunDir.value.copy(L.position).normalize();
    WU.uSunCol.value.copy(L.color).multiplyScalar(L.intensity * 0.35);
    WU.uSkyTop.value.setRGB(...pal.top); WU.uSkyHor.value.setRGB(...pal.hor);
    WU.uAmb.value.setRGB(...pal.hor).lerp(new THREE.Color(...pal.top), 0.5).multiplyScalar(pal.amb * 0.9);
    WU.uMoonDir.value.copy(this.moonDir); WU.uNight.value = this.night;
    // Fog matches the horizon so the desk dissolves into the painting.
    this.fogColor.setRGB(...pal.hor).multiplyScalar(0.96);
    if (this.scene.fog) this.scene.fog.color.copy(this.fogColor);
    this.scene.environmentIntensity = pal.amb * 0.95;
    this.exposure = lerp(1.0, 1.45, this.night);
    // Refresh the environment map occasionally.
    if (force || (Math.abs(this.hours - this.lastEnvHours) > 0.2 && now - this.lastEnvAt > 1.2)) {
      this.lastEnvHours = this.hours; this.lastEnvAt = now;
      const rt = this.pmrem.fromScene(this.envScene, 0.02);
      if (this.envRT) this.envRT.dispose();
      this.envRT = rt; this.scene.environment = rt.texture;
    }
  }
  // 十二时辰 — the twelve traditional double-hours.
  shichen() {
    const names = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
    const en = ['Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig'];
    const i = Math.floor(((this.hours + 1) % 24) / 2);
    return { zh: names[i] + '时', en: en[i] };
  }
}
export { clamp };
