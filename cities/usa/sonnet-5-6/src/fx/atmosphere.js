import * as THREE from 'three';
import { shared, groundMat, staticMat } from '../core/materials.js';
import { clamp, lerp, smooth, damp, makeRand } from '../core/util.js';

/*
 * The city's own light. Each keyframe is an hour of a Southeast Alaska summer
 * day; weather then flattens and silvers it.
 */
const NIGHT = {
  top: '#060d1f', horizon: '#1a2b4a', sun: '#9ab4ff', sunI: 0.55, hemiSky: '#849ad8', hemiGround: '#333b54', hemiI: 1.08,
  glow: 1, stars: 1, aurora: 1, exposure: 1.2, deep: '#07182a', shallow: '#16405a', az: 0.9, el: 0.75, cloud: '#35445f', mist: 0.2,
};
const KEYS = [
  [0, NIGHT],
  [4.6, NIGHT],
  [6.6, { top: '#6f86b0', horizon: '#eeb9a6', sun: '#ffc2a0', sunI: 1.5, hemiSky: '#c3c6de', hemiGround: '#55584c', hemiI: 0.95,
    glow: 0.35, stars: 0, aurora: 0, exposure: 1.02, deep: '#1d4356', shallow: '#59908f', az: 1.25, el: 0.22, cloud: '#f4d4cc', mist: 0.7 }],
  [9.5, { top: '#6fa3d0', horizon: '#cfe1e6', sun: '#fff1dc', sunI: 2.5, hemiSky: '#cfe2f2', hemiGround: '#5e6148', hemiI: 0.95,
    glow: 0, stars: 0, aurora: 0, exposure: 1, deep: '#15495c', shallow: '#3f9490', az: 0.75, el: 0.72, cloud: '#ffffff', mist: 0.42 }],
  [13, { top: '#4f94cf', horizon: '#c6dfe8', sun: '#fff8ec', sunI: 2.8, hemiSky: '#d4e8f8', hemiGround: '#626447', hemiI: 0.92,
    glow: 0, stars: 0, aurora: 0, exposure: 0.98, deep: '#134a60', shallow: '#3c9995', az: 0.15, el: 0.95, cloud: '#ffffff', mist: 0.3 }],
  [17.5, { top: '#5e8fc4', horizon: '#d9dccd', sun: '#ffe2b4', sunI: 2.7, hemiSky: '#cbdcf0', hemiGround: '#665e4c', hemiI: 1.02,
    glow: 0, stars: 0, aurora: 0, exposure: 1, deep: '#14465a', shallow: '#418c87', az: -0.7, el: 0.55, cloud: '#fff6e8', mist: 0.32 }],
  [19.8, { top: '#5c7fb6', horizon: '#f6bd90', sun: '#ffb266', sunI: 3.0, hemiSky: '#bccaf0', hemiGround: '#6b5a50', hemiI: 1.28,
    glow: 0.3, stars: 0, aurora: 0, exposure: 1.08, deep: '#17455a', shallow: '#4c908b', az: -0.95, el: 0.33, cloud: '#ffd8b8', mist: 0.4 }],
  [21.2, { top: '#1d2b58', horizon: '#8f6f99', sun: '#c990c0', sunI: 0.95, hemiSky: '#93a2dc', hemiGround: '#40394c', hemiI: 1.1,
    glow: 0.9, stars: 0.35, aurora: 0.1, exposure: 1.08, deep: '#10253f', shallow: '#2c5573', az: -1.2, el: 0.16, cloud: '#8c779f', mist: 0.4 }],
  [22.8, NIGHT],
  [24, NIGHT],
];

export const WEATHER = {
  clear: { rain: 0, overcast: 0 },
  drizzle: { rain: 0.38, overcast: 0.62 },
  downpour: { rain: 1, overcast: 1 },
};

const COLOR_KEYS = ['top', 'horizon', 'sun', 'hemiSky', 'hemiGround', 'deep', 'shallow', 'cloud'];
const NUM_KEYS = ['sunI', 'hemiI', 'glow', 'stars', 'aurora', 'exposure', 'az', 'el', 'mist'];

export class Atmosphere {
  constructor(scene, renderer) {
    this.scene = scene;
    this.renderer = renderer;
    this.hour = 19.4;
    this.weather = 'clear';
    this.rain = 0;
    this.overcast = 0;
    this.rainbow = 0;
    this.sinceRain = 999;
    this.state = {};
    for (const k of COLOR_KEYS) this.state[k] = new THREE.Color();
    this.env = { horizon: this.state.horizon, cloud: this.state.cloud, rain: 0, glow: 0, light: 1, night: 0, dusk: 0, wind: 0.6, overcast: 0, mist: 0.4 };
    this.ca = new THREE.Color();
    this.cb = new THREE.Color();
    this.sunDir = new THREE.Vector3();

    this.sun = new THREE.DirectionalLight('#ffffff', 2);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(4096, 4096);
    const c = this.sun.shadow.camera;
    c.left = -150; c.right = 150; c.top = 120; c.bottom = -120; c.near = 40; c.far = 520;
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.6;
    this.hemi = new THREE.HemisphereLight('#ffffff', '#444444', 1);
    scene.add(this.sun, this.sun.target, this.hemi);
    scene.fog = new THREE.FogExp2('#c6dfe8', 0.001);

    this.buildDome();
    this.buildAurora();
    this.buildRainbow();
    this.buildMoon();
  }

  buildDome() {
    this.skyUniforms = {
      uTop: { value: new THREE.Color() }, uHorizon: { value: new THREE.Color() }, uSunColor: { value: new THREE.Color() },
      uSunDir: { value: this.sunDir }, uStars: { value: 0 }, uSun: { value: 1 }, uTime: shared.uTime,
    };
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(900, 40, 24), new THREE.ShaderMaterial({
      uniforms: this.skyUniforms,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      vertexShader: /* glsl */ `
        varying vec3 vDir;
        void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uTop, uHorizon, uSunColor, uSunDir;
        uniform float uStars, uSun, uTime;
        varying vec3 vDir;
        float hash(vec3 p){ return fract(sin(dot(p, vec3(127.1,311.7,74.7))) * 43758.5453); }
        void main(){
          vec3 d = normalize(vDir);
          vec3 col = mix(uHorizon, uTop, pow(clamp(d.y, 0.0, 1.0), 0.55));
          // below the horizon is the dim room the model sits in
          col = mix(col, uHorizon * 0.46, smoothstep(0.02, -0.5, d.y));
          float s = max(dot(d, uSunDir), 0.0);
          col += uSunColor * (pow(s, 900.0) * 3.0 + pow(s, 12.0) * 0.22) * uSun;
          if (uStars > 0.01) {
            vec3 cell = floor(d * 260.0);
            float h = hash(cell);
            float tw = 0.6 + 0.4 * sin(uTime * 2.0 + h * 80.0);
            float dist = length(fract(d * 260.0) - 0.5);
            col += vec3(step(0.9965, h) * smoothstep(0.5, 0.1, dist) * tw * uStars * 1.4) * smoothstep(-0.55, -0.1, d.y);
          }
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }));
    this.dome.renderOrder = -10;
    this.dome.frustumCulled = false;
    this.scene.add(this.dome);
  }

  /** Curtains of northern lights hung above the mountains. */
  buildAurora() {
    this.auroraUniforms = { uTime: shared.uTime, uAlpha: { value: 0 } };
    const group = new THREE.Group();
    [[-76, 50, 0, 26], [-92, 58, 2.4, 34], [-60, 58, 4.8, 18]].forEach(([z, y, ph, h]) => {
      const geo = new THREE.PlaneGeometry(230, h, 120, 1);
      const p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i);
        p.setZ(i, Math.sin(x * 0.045 + ph) * 9 + Math.sin(x * 0.11 + ph * 2) * 3);
        p.setY(i, p.getY(i) + Math.sin(x * 0.03 + ph) * 5);
      }
      const mesh = new THREE.Mesh(geo, new THREE.ShaderMaterial({
        uniforms: { ...this.auroraUniforms, uPhase: { value: ph } },
        transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
        vertexShader: /* glsl */ `
          uniform float uTime, uPhase; varying vec2 vUv;
          void main(){
            vUv = uv;
            vec3 p = position;
            p.z += sin(p.x*0.06 + uTime*0.35 + uPhase) * 3.0;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
          }`,
        fragmentShader: /* glsl */ `
          uniform float uTime, uAlpha, uPhase; varying vec2 vUv;
          float hash(float n){ return fract(sin(n)*43758.5453); }
          float noise(float x){ float i=floor(x), f=fract(x); return mix(hash(i), hash(i+1.0), f*f*(3.0-2.0*f)); }
          void main(){
            float x = vUv.x * 230.0;
            float rays = noise(x*0.55 + uTime*0.7 + uPhase*9.0)*0.6 + noise(x*0.16 - uTime*0.25)*0.7;
            float base = 0.12 + noise(x*0.05 + uTime*0.12 + uPhase)*0.22;
            // clamp: multisampling can push uv past 1.0, and pow() of a negative is NaN
            float v = smoothstep(base - 0.06, base + 0.05, vUv.y) * pow(clamp(1.0 - vUv.y, 0.0, 1.0), 1.7);
            float ends = smoothstep(0.0, 0.16, vUv.x) * smoothstep(1.0, 0.84, vUv.x);
            vec3 col = mix(vec3(0.1, 1.0, 0.55), vec3(0.55, 0.25, 0.95), smoothstep(0.2, 0.85, vUv.y));
            gl_FragColor = vec4(col, v * rays * ends * uAlpha * 0.95);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`,
      }));
      mesh.position.set(0, y, z);
      group.add(mesh);
    });
    this.aurora = group;
    this.scene.add(group);
  }

  buildRainbow() {
    this.rainbowUniforms = { uAlpha: { value: 0 } };
    const geo = new THREE.RingGeometry(78, 90, 128, 1, 0, Math.PI);
    this.rainbowMesh = new THREE.Mesh(geo, new THREE.ShaderMaterial({
      uniforms: this.rainbowUniforms,
      transparent: true, depthWrite: false, side: THREE.DoubleSide,
      vertexShader: /* glsl */ `
        varying vec3 vP;
        void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */ `
        uniform float uAlpha; varying vec3 vP;
        vec3 hsv(float h){ return clamp(abs(mod(h*6.0 + vec3(0.0,4.0,2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0); }
        void main(){
          float r = (length(vP.xy) - 78.0) / 12.0;
          vec3 col = mix(vec3(1.0), hsv(0.78 * (1.0 - r)), 0.82);
          float band = smoothstep(0.0, 0.25, r) * smoothstep(1.0, 0.75, r);
          float foot = smoothstep(0.0, 22.0, vP.y);
          gl_FragColor = vec4(col, band * foot * uAlpha * 0.34);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }));
    this.rainbowMesh.position.set(8, -4, -46);
    this.rainbowMesh.renderOrder = 9;
    this.scene.add(this.rainbowMesh);
  }

  buildMoon() {
    const moon = new THREE.Group();
    const rand = makeRand(12);
    const mat = new THREE.MeshBasicMaterial({ color: '#fff4d6', fog: false });
    moon.add(new THREE.Mesh(new THREE.IcosahedronGeometry(5.4, 3), mat));
    const crater = new THREE.MeshBasicMaterial({ color: '#ddd0ae', fog: false });
    for (let i = 0; i < 9; i++) {
      const dir = new THREE.Vector3(rand.range(-0.8, 0.8), rand.range(-0.8, 0.8), 1).normalize();
      const c = new THREE.Mesh(new THREE.CircleGeometry(rand.range(0.5, 1.4), 12), crater);
      c.position.copy(dir).multiplyScalar(5.45);
      c.lookAt(dir.multiplyScalar(20));
      moon.add(c);
    }
    moon.position.set(-78, 66, -82);
    this.moon = moon;
    this.scene.add(moon);
  }

  sample(hour) {
    let i = 0;
    while (i < KEYS.length - 2 && KEYS[i + 1][0] <= hour) i++;
    const [h0, a] = KEYS[i], [h1, b] = KEYS[i + 1];
    const t = smooth(0, 1, clamp((hour - h0) / (h1 - h0)));
    const s = this.state;
    for (const k of COLOR_KEYS) s[k].copy(this.ca.set(a[k])).lerp(this.cb.set(b[k]), t);
    for (const k of NUM_KEYS) s[k] = lerp(a[k], b[k], t);
    return s;
  }

  setWeather(w) {
    this.weather = w;
  }

  grey(color, k, lift = 1) {
    const l = (color.r * 0.3 + color.g * 0.55 + color.b * 0.15) * lift;
    color.r = lerp(color.r, l * 0.93, k);
    color.g = lerp(color.g, l * 1.0, k);
    color.b = lerp(color.b, l * 1.06, k);
    return color;
  }

  update(dt, water, creekTint) {
    const w = WEATHER[this.weather];
    this.rain = damp(this.rain, w.rain, 0.8, dt);
    if (this.rain < 0.004 && w.rain === 0) this.rain = 0;
    this.overcast = damp(this.overcast, w.overcast, 0.7, dt);
    const o = this.overcast;
    const s = this.sample(this.hour);
    const night = s.stars;

    this.grey(s.top, o * 0.8, 0.95);
    this.grey(s.horizon, o * 0.75, 0.92);
    this.grey(s.hemiSky, o * 0.55);
    this.grey(s.cloud, o * 0.7, 0.78);
    this.grey(s.shallow, o * 0.4);
    this.grey(s.deep, o * 0.3);
    s.sunI *= 1 - o * 0.72;
    s.hemiI *= 1 + o * 0.3;

    const day = 1 - night;
    const cosEl = Math.cos(s.el);
    this.sunDir.set(Math.sin(s.az) * cosEl, Math.sin(s.el), Math.cos(s.az) * cosEl).normalize();
    this.sun.position.copy(this.sunDir).multiplyScalar(260);
    this.sun.color.copy(s.sun);
    this.sun.intensity = s.sunI;
    this.sun.shadow.radius = 1 + o * 4;
    this.hemi.color.copy(s.hemiSky);
    this.hemi.groundColor.copy(s.hemiGround);
    this.hemi.intensity = s.hemiI;
    this.scene.fog.color.copy(s.horizon).multiplyScalar(0.92);
    this.scene.fog.density = 0.0009 + o * 0.0011 + this.rain * 0.0005;
    this.renderer.toneMappingExposure = s.exposure;

    const u = this.skyUniforms;
    u.uTop.value.copy(s.top);
    u.uHorizon.value.copy(s.horizon);
    u.uSunColor.value.copy(s.sun);
    u.uStars.value = s.stars * (1 - o);
    u.uSun.value = (1 - o) * day;

    // lamps come on early when it pours
    const glow = clamp(s.glow + o * 0.3);
    shared.uGlow.value = glow;
    shared.uRain.value = this.rain;
    shared.uWind.value = 0.55 + o * 0.5 + this.rain * 0.5;
    groundMat.roughness = lerp(0.94, 0.38, clamp(this.rain * 1.8));
    groundMat.color.setScalar(1 - this.rain * 0.2);
    staticMat.roughness = lerp(0.86, 0.62, this.rain);

    const wu = water.uniforms;
    wu.uDeep.value.copy(s.deep);
    wu.uShallow.value.copy(s.shallow);
    wu.uSky.value.copy(s.horizon).lerp(s.top, 0.35);
    wu.uSunDir.value.copy(this.sunDir);
    wu.uSunColor.value.copy(s.sun).multiplyScalar((1 - o) * clamp(s.sunI / 2.5, 0, 1.2));
    wu.uFogColor.value.copy(this.scene.fog.color);
    wu.uFogDensity.value = this.scene.fog.density;

    this.auroraUniforms.uAlpha.value = s.aurora * (1 - o * 0.9);
    this.aurora.visible = this.auroraUniforms.uAlpha.value > 0.01;
    this.moon.visible = night > 0.3 && o < 0.8;
    this.moon.scale.setScalar(smooth(0.3, 1, night) * (1 - o * 0.6) + 0.001);

    // a rainbow whenever rain and a visible sun coincide, and after a shower passes
    this.sinceRain = this.rain > 0.12 ? 0 : this.sinceRain + dt;
    const sunUp = day * clamp(s.sunI / 0.6) * smooth(20.6, 19.9, this.hour) * smooth(5.6, 7, this.hour);
    let want = 0;
    if (this.weather === 'clear' && this.sinceRain < 45) want = 1;
    else if (this.weather === 'drizzle') want = 0.75;
    this.rainbow = damp(this.rainbow, want * sunUp, 0.6, dt);
    this.rainbowUniforms.uAlpha.value = this.rainbow;
    this.rainbowMesh.visible = this.rainbow > 0.01;

    const light = clamp((s.hemiI * 0.42 + s.sunI * 0.22) * (1 - night * 0.55), 0.12, 1);
    creekTint.setScalar(0.25 + light * 0.75);
    const e = this.env;
    e.rain = this.rain;
    e.glow = glow;
    e.light = light;
    e.night = night;
    e.dusk = smooth(19, 21, this.hour) * (1 - smooth(22, 23.5, this.hour));
    e.wind = shared.uWind.value;
    e.overcast = o;
    e.mist = clamp(s.mist + o * 0.38);
    return e;
  }
}
