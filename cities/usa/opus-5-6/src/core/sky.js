import * as THREE from 'three';
import { G, NOISE } from './materials.js';
import { lerp, smooth, clamp } from './rng.js';

// hour, sun colour, sun power, sky top, horizon, hemisphere sky, hemisphere ground, hemi power, exposure
const C = (h) => new THREE.Color(h);
const KEYS = [
  [0.0, 0x8aa8e6, 0.95, 0x05091a, 0x16254a, 0x466199, 0x1a2134, 0.72, 1.16],
  [4.6, 0x8aa8e6, 0.80, 0x070d22, 0x1c2c4c, 0x4a669d, 0x1b2234, 0.72, 1.14],
  [5.9, 0xff9a70, 0.05, 0x24365f, 0xc98a86, 0x6c7fb0, 0x3a2f38, 0.80, 1.08],
  [6.7, 0xffa261, 1.90, 0x4f74a8, 0xf6b48d, 0x9aa9cc, 0x5c4a44, 0.85, 1.02],
  [8.3, 0xffd9ae, 3.10, 0x5c92c4, 0xd9dfe0, 0xb3cbe6, 0x6b6558, 0.95, 0.98],
  [12.5, 0xfff3df, 3.60, 0x4b8ac6, 0xc4dcea, 0xb9d5f2, 0x756f60, 1.05, 0.94],
  [16.0, 0xffe3b6, 3.50, 0x4f8bc2, 0xdcdcd2, 0xb4cce6, 0x776a58, 0.98, 0.96],
  [17.6, 0xffc07a, 3.30, 0x5380b2, 0xf3cfa0, 0xa9b9d6, 0x7d624c, 0.86, 1.00],
  [18.6, 0xff8d4a, 2.40, 0x46619b, 0xff9f6a, 0x8f95c0, 0x73503f, 0.78, 1.05],
  [19.2, 0xff6a3c, 0.55, 0x2c4179, 0xe0715c, 0x6c78b0, 0x4a3442, 0.74, 1.10],
  [19.9, 0x8fa6e0, 0.10, 0x142250, 0x6b5480, 0x4a62a4, 0x272338, 0.66, 1.14],
  [21.0, 0x8aa8e6, 0.85, 0x070e26, 0x1d2c52, 0x46619c, 0x1a2135, 0.72, 1.16],
  [24.0, 0x8aa8e6, 0.95, 0x05091a, 0x16254a, 0x466199, 0x1a2134, 0.72, 1.16],
].map((k) => ({ h: k[0], sun: C(k[1]), sp: k[2], top: C(k[3]), hor: C(k[4]), hs: C(k[5]), hg: C(k[6]), hp: k[7], ex: k[8] }));

const SUNRISE = 6.2, SUNSET = 19.3;

export const SKY_GLSL = /* glsl */`
uniform vec3 uTop, uHor, uSunCol, uSunDir; uniform float uStars, uSunVis;
vec3 skyColor(vec3 d){
  float y = d.y;
  vec3 c = mix(uHor, uTop, smoothstep(-.02, .55, y));
  c = mix(c, uHor * .55, smoothstep(.0, -.35, y));
  float s = max(dot(d, uSunDir), 0.);
  c += uSunCol * (pow(s, 5.) * .16 + pow(s, 48.) * .32) * uSunVis;
  return c;
}`;

export { KEYS };
export class Sky {
  constructor(scene, renderer) {
    this.scene = scene; this.renderer = renderer;
    this.hour = 17.3; this.keys = KEYS;
    this.u = {
      uTop: { value: new THREE.Color() }, uHor: { value: new THREE.Color() }, uSunCol: { value: new THREE.Color() },
      uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uStars: { value: 0 }, uSunVis: { value: 1 }, uTime: G.uTime, uEnv: { value: 0 },
    };
    const mat = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, uniforms: this.u,
      vertexShader: `varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * vec4(mat3(modelViewMatrix) * position, 1.); gl_Position.z = gl_Position.w * .99999; }`,
      fragmentShader: /* glsl */`varying vec3 vD; uniform float uTime, uEnv; ${NOISE} ${SKY_GLSL}
      void main(){
        vec3 d = normalize(vD);
        vec3 c = skyColor(d);
        if (uEnv < .5) {
          if (d.y > -.05 && uStars > .01) {
            vec2 p = vec2(atan(d.z, d.x) * 46., d.y * 62.); vec2 id = floor(p); float r = h21(id);
            float tw = .6 + .4 * sin(uTime * (1. + r * 3.) + r * 40.);
            float s = smoothstep(.10, .0, length(fract(p) - .5 - (vec2(h21(id + 3.), h21(id + 9.)) - .5) * .7)) * step(.86, r);
            c += vec3(.8, .88, 1.) * s * tw * uStars * smoothstep(-.02, .2, d.y);
          }
          float disc = smoothstep(.99935, .9996, dot(d, uSunDir));
          c += uSunCol * disc * 5. * uSunVis;
        }
        gl_FragColor = vec4(c, 1.);
      }`,
    });
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(400, 48, 32), mat);
    this.dome.renderOrder = -10; this.dome.frustumCulled = false;
    scene.add(this.dome);

    this.sun = new THREE.DirectionalLight(0xffffff, 3);
    this.sun.castShadow = true;
    const sc = this.sun.shadow;
    sc.mapSize.set(4096, 4096); sc.bias = -0.00035; sc.normalBias = 0.035; sc.radius = 1.6;
    scene.add(this.sun, this.sun.target);
    this.hemi = new THREE.HemisphereLight(0xffffff, 0x888888, 1);
    scene.add(this.hemi);

    this.envScene = new THREE.Scene();
    this.envDome = new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), mat);
    this.envScene.add(this.envDome);
    this.pmrem = new THREE.PMREMGenerator(renderer);
    this.envHour = -99;
    this.exposure = 1;
    this.moonlight = 0;
    this.apply(true);
  }
  setShadowSize(n) { const s = this.sun.shadow; if (s.mapSize.x !== n) { s.mapSize.set(n, n); if (s.map) { s.map.dispose(); s.map = null; } } }

  apply(force = false) {
    const h = ((this.hour % 24) + 24) % 24;
    let i = 0; while (i < KEYS.length - 2 && KEYS[i + 1].h <= h) i++;
    const a = KEYS[i], b = KEYS[i + 1], t = (h - a.h) / (b.h - a.h);
    const u = this.u;
    u.uTop.value.lerpColors(a.top, b.top, t); u.uHor.value.lerpColors(a.hor, b.hor, t);
    this.sun.color.lerpColors(a.sun, b.sun, t); this.sun.intensity = lerp(a.sp, b.sp, t);
    this.hemi.color.lerpColors(a.hs, b.hs, t); this.hemi.groundColor.lerpColors(a.hg, b.hg, t);
    this.hemi.intensity = lerp(a.hp, b.hp, t);
    this.exposure = lerp(a.ex, b.ex, t);

    // The sun rises over the lake (front right) and sets behind the hill (back left).
    const day = h > SUNRISE - 0.4 && h < SUNSET + 0.35;
    const dir = u.uSunDir.value;
    if (day) {
      const k = clamp((h - SUNRISE) / (SUNSET - SUNRISE));
      const az = lerp(0.62, 3.62, k);                       // angle from +x toward +z
      const el = Math.sin(k * Math.PI) * 0.86 + 0.13;
      dir.set(Math.cos(az) * Math.cos(el), Math.sin(el), Math.sin(az) * Math.cos(el)).normalize();
    } else {
      const k = h > 12 ? (h - SUNSET) / 11 : (h + 24 - SUNSET) / 11;
      const az = lerp(0.35, 2.5, k), el = 0.55 + 0.35 * Math.sin(k * Math.PI);
      dir.set(Math.cos(az) * Math.cos(el), Math.sin(el), Math.sin(az) * Math.cos(el)).normalize();
    }
    u.uSunCol.value.copy(this.sun.color);
    u.uSunVis.value = day ? smooth(0, 1.2, this.sun.intensity) : 0.5 * smooth(20.2, 22, h > 12 ? h : h + 24);
    this.sun.position.copy(dir).multiplyScalar(130); this.fitShadow(dir);
    const night = h > 12 ? smooth(18.5, 20.4, h) : 1 - smooth(5.2, 6.9, h);
    G.uNight.value = night;
    G.uLate.value = h > 12 ? smooth(22.6, 24, h) : 1 - smooth(4.4, 5.6, h);
    u.uStars.value = smooth(0.7, 1, night);
    this.night = night;
    if (force || Math.abs(h - this.envHour) > 0.12) {
      this.envHour = h;
      u.uEnv.value = 1;
      const old = this.env;
      this.env = this.pmrem.fromScene(this.envScene, 0.02, 1, 100);
      u.uEnv.value = 0;
      this.scene.environment = this.env.texture;
      this.scene.environmentIntensity = 0.42;
      if (old) old.dispose();
    }
  }
  fitShadow(dir) {
    // Tight orthographic fit around the board, clouds included.
    const cam = this.sun.shadow.camera;
    const f = dir.clone().negate(), r = new THREE.Vector3().crossVectors(f, new THREE.Vector3(0, 1, 0)).normalize(), u = new THREE.Vector3().crossVectors(r, f);
    let rx = 0, uy0 = 1e9, uy1 = -1e9, d0 = 1e9, d1 = -1e9;
    for (const x of [-76, 76]) for (const z of [-56, 56]) for (const y of [-9, 24]) {
      const p = new THREE.Vector3(x, y, z);
      rx = Math.max(rx, Math.abs(p.dot(r))); const v = p.dot(u); uy0 = Math.min(uy0, v); uy1 = Math.max(uy1, v);
      const w = p.dot(f); d0 = Math.min(d0, w); d1 = Math.max(d1, w);
    }
    cam.left = -rx; cam.right = rx; cam.bottom = uy0; cam.top = uy1; cam.near = 130 + d0 - 25; cam.far = 130 + d1 + 5;
    cam.updateProjectionMatrix();
  }
}
