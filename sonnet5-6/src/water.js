// Water surface: flow-mapped ripples, depth-tinted jade colour, sky fresnel,
// sun and lantern glints, shoreline foam and expanding ripple rings.
import * as THREE from 'three';
import { TRAY, POOL, WATERFALL } from './layout.js';
import { getH } from './terrain.js';

const MAX_RIPPLES = 32;
export const WU = {
  uTime: { value: 0 },
  uTerrain: { value: null },
  uBounds: { value: new THREE.Vector4(-TRAY.rx, -TRAY.rz, TRAY.rx * 2, TRAY.rz * 2) },
  uSunDir: { value: new THREE.Vector3(0, 1, 0) },
  uSunCol: { value: new THREE.Color(1, 1, 1) },
  uAmb: { value: new THREE.Color(0.5, 0.5, 0.5) },
  uSkyTop: { value: new THREE.Color(0.3, 0.5, 0.7) },
  uSkyHor: { value: new THREE.Color(0.8, 0.8, 0.7) },
  uMoonDir: { value: new THREE.Vector3(0, 1, 0) },
  uNight: { value: 0 },
  uRipples: { value: Array.from({ length: MAX_RIPPLES }, () => new THREE.Vector4(0, 0, -100, 0)) },
  uLightPos: { value: Array.from({ length: 6 }, () => new THREE.Vector3()) },
  uLightCol: { value: Array.from({ length: 6 }, () => new THREE.Color(0, 0, 0)) },
  uFall: { value: new THREE.Vector3(WATERFALL.bottom[0], WATERFALL.bottom[1], 1.6) },
};

const vert = /* glsl */`
varying vec3 vWorld;
#include <common>
#include <fog_pars_vertex>
void main(){
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vec4 mvPosition = viewMatrix * wp;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`;

const frag = /* glsl */`
uniform float uTime; uniform sampler2D uTerrain; uniform vec4 uBounds;
uniform vec3 uSunDir; uniform vec3 uSunCol; uniform vec3 uAmb; uniform vec3 uSkyTop; uniform vec3 uSkyHor;
uniform vec3 uMoonDir; uniform float uNight;
uniform vec4 uRipples[${MAX_RIPPLES}];
uniform vec3 uLightPos[6]; uniform vec3 uLightCol[6];
uniform vec3 uFall;
varying vec3 vWorld;
#include <common>
#include <fog_pars_fragment>

float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.0-2.0*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),u.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),u.x), u.y); }

vec2 waveGrad(vec2 p, float t){
  vec2 g = vec2(0.0);
  vec2 d; float f, a, ph;
  d = vec2(0.86, 0.5);  f = 2.1; a = 0.030; ph = dot(d,p)*f + t*1.3; g += d*f*a*cos(ph);
  d = vec2(-0.6, 0.8);  f = 3.3; a = 0.020; ph = dot(d,p)*f + t*1.9; g += d*f*a*cos(ph);
  d = vec2(0.2, -0.98); f = 5.1; a = 0.012; ph = dot(d,p)*f + t*2.6; g += d*f*a*cos(ph);
  d = vec2(-0.95,-0.3); f = 7.7; a = 0.008; ph = dot(d,p)*f + t*3.4; g += d*f*a*cos(ph);
  d = vec2(0.7, 0.71);  f = 12.3; a = 0.005; ph = dot(d,p)*f + t*4.6; g += d*f*a*cos(ph);
  // noise detail
  float e = 0.06;
  vec2 q = p*2.4 + vec2(t*0.25, -t*0.18);
  float n0 = vnoise(q);
  g += vec2(vnoise(q + vec2(e,0.0)) - n0, vnoise(q + vec2(0.0,e)) - n0) / e * 0.018;
  return g;
}

vec3 skyCol(vec3 r){
  float k = smoothstep(-0.05, 0.6, r.y);
  return mix(uSkyHor, uSkyTop, k);
}

void main(){
  vec2 p = vWorld.xz;
  vec2 uv = (p - uBounds.xy) / uBounds.zw;
  vec4 tex = texture2D(uTerrain, uv);
  float ground = tex.r * 3.0 - 1.5;
  float depth = max(0.0, vWorld.y - ground);
  vec2 flow = tex.gb * 2.0 - 1.0;
  float flowSpd = length(flow);

  float t = uTime;
  float ph0 = fract(t * 0.32), ph1 = fract(t * 0.32 + 0.5);
  vec2 g0 = waveGrad(p - flow * ph0 * 2.2, t);
  vec2 g1 = waveGrad(p - flow * ph1 * 2.2 + vec2(0.37, 0.71), t);
  float w0 = 1.0 - abs(2.0 * ph0 - 1.0);
  vec2 grad = mix(g1, g0, w0) * (1.0 + flowSpd * 1.6) * mix(0.35, 1.0, smoothstep(0.0, 0.25, depth));

  float ringFoam = 0.0;
  for (int i = 0; i < ${MAX_RIPPLES}; i++) {
    vec4 r = uRipples[i];
    if (r.w <= 0.0) continue;
    float age = t - r.z;
    if (age < 0.0 || age > 3.6) continue;
    vec2 dv = p - r.xy;
    float dist = length(dv) + 1e-4;
    float x = dist - age * 1.05;
    float env = exp(-x * x * 7.0) * exp(-age * 0.9) * r.w;
    grad += (dv / dist) * cos(x * 15.0) * env * 0.5;
    ringFoam += env * smoothstep(0.1, 0.0, abs(x)) * 0.35;
  }

  vec3 n = normalize(vec3(-grad.x, 1.0, -grad.y));
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 R = reflect(-V, n);
  float ndv = max(dot(n, V), 0.0);
  float fres = 0.025 + 0.975 * pow(1.0 - ndv, 5.0);

  vec3 shallow = vec3(0.22, 0.46, 0.38), deep = vec3(0.03, 0.15, 0.15);
  vec3 body = mix(shallow, deep, 1.0 - exp(-depth * 2.0));
  vec3 L = normalize(uSunDir);
  body *= uAmb * 1.1 + uSunCol * max(dot(n, L), 0.0) * 0.35;

  vec3 refl = skyCol(R);
  vec3 col = mix(body, refl, fres * 0.9);

  // Sun / moon glints (they bloom).
  float sp = max(dot(R, L), 0.0);
  col += uSunCol * (pow(sp, 600.0) * 9.0 + pow(sp, 60.0) * 0.25);
  float mp = max(dot(R, normalize(uMoonDir)), 0.0);
  col += vec3(0.75, 0.82, 1.0) * uNight * (pow(mp, 900.0) * 4.0 + pow(mp, 90.0) * 0.12);
  // Lantern reflections at night.
  if (uNight > 0.01) {
    for (int i = 0; i < 6; i++) {
      vec3 ld = uLightPos[i] - vWorld;
      float dl = length(ld); ld /= dl;
      float s = max(dot(R, ld), 0.0);
      col += uLightCol[i] * (pow(s, 70.0) * 2.4 + pow(s, 8.0) * 0.05) / (1.0 + dl * dl * 0.03) * uNight;
    }
  }

  // Foam: shorelines, fast water, the waterfall plunge pool, ripple rings.
  float shore = smoothstep(0.1, 0.0, depth) * (0.55 + 0.45 * vnoise(p * 6.0 + t * 0.6));
  float streak = smoothstep(0.55, 0.85, vnoise((p - flow * t * 1.4) * vec2(3.0, 3.0))) * smoothstep(0.45, 0.9, flowSpd) * 0.5;
  float fd = length(p - uFall.xy);
  float plunge = smoothstep(uFall.z, 0.0, fd) * (0.55 + 0.45 * vnoise(p * 5.0 - t * 2.0));
  float foam = clamp(shore * 0.7 + streak + plunge + ringFoam, 0.0, 1.0);
  vec3 foamCol = vec3(0.92, 0.95, 0.93) * (uAmb * 1.2 + uSunCol * 0.6);
  col = mix(col, foamCol, foam * 0.85);

  float alpha = clamp(0.28 + depth * 1.5, 0.0, 0.94);
  alpha = max(alpha, fres * 0.85);
  alpha = max(alpha, foam);
  alpha *= smoothstep(-0.02, 0.02, depth);
  gl_FragColor = vec4(col, alpha);
  #include <fog_fragment>
}`;

export function buildWater(terrainTex) {
  WU.uTerrain.value = terrainTex;
  const g = new THREE.CircleGeometry(1, 160);
  g.rotateX(-Math.PI / 2);
  g.scale(TRAY.rx - 0.05, 1, TRAY.rz - 0.05);
  const m = new THREE.ShaderMaterial({
    uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {}]),
    vertexShader: vert, fragmentShader: frag,
    transparent: true, depthWrite: true, fog: true,
  });
  Object.assign(m.uniforms, WU);
  const mesh = new THREE.Mesh(g, m);
  mesh.position.y = 0;
  mesh.renderOrder = 2;
  mesh.name = 'water';
  return mesh;
}

let ripIdx = 0;
export function addRipple(x, z, strength = 1, time = WU.uTime.value) {
  WU.uRipples.value[ripIdx].set(x, z, time, strength);
  ripIdx = (ripIdx + 1) % MAX_RIPPLES;
}

// ---------- waterfall ----------
export function buildWaterfall() {
  const x = WATERFALL.top[0];
  const zEnd = POOL.z - POOL.r * 0.55;
  // Walk back up the cliff until we reach the lip.
  const samples = [];
  let z = zEnd;
  while (z > -21) {
    const h = getH(x, z);
    samples.push([z, h]);
    if (h > 7.2) break;
    z -= 0.12;
  }
  samples.reverse();
  const pos = [], uv = [], idx = [];
  let acc = 0;
  const W = WATERFALL.width;
  for (let i = 0; i < samples.length; i++) {
    const [sz, sh] = samples[i];
    if (i > 0) acc += Math.hypot(sz - samples[i - 1][0], sh - samples[i - 1][1]);
    const y = Math.max(sh, 0.02) + 0.14 + (i === samples.length - 1 ? -0.1 : 0);
    const w = W * (0.75 + 0.35 * (i / samples.length));
    pos.push(x - w / 2, y, sz + 0.12, x + w / 2, y, sz + 0.12);
    uv.push(0, acc, 1, acc);
    if (i > 0) { const a = (i - 1) * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  const m = new THREE.ShaderMaterial({
    uniforms: { uTime: WU.uTime, uAmb: WU.uAmb, uSunCol: WU.uSunCol, uLen: { value: acc } },
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `uniform float uTime; uniform vec3 uAmb; uniform vec3 uSunCol; uniform float uLen; varying vec2 vUv;
      float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
      float vn(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.0-2.0*f);
        return mix(mix(h21(i),h21(i+vec2(1,0)),u.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),u.x), u.y); }
      void main(){
        float s = vn(vec2(vUv.x * 9.0, vUv.y * 1.4 - uTime * 3.2)) * 0.6 + vn(vec2(vUv.x * 23.0, vUv.y * 3.0 - uTime * 4.5)) * 0.4;
        float edge = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);
        float bottom = smoothstep(uLen, uLen - 1.2, vUv.y);
        float a = (0.45 + 0.5 * smoothstep(0.35, 0.8, s)) * edge;
        vec3 c = mix(vec3(0.55, 0.75, 0.75), vec3(0.95, 0.98, 0.97), smoothstep(0.4, 0.85, s) + (1.0 - bottom));
        c *= uAmb * 1.3 + uSunCol * 0.55;
        gl_FragColor = vec4(c, a * mix(1.0, 0.85, 1.0 - bottom));
      }`,
  });
  const mesh = new THREE.Mesh(g, m);
  mesh.renderOrder = 3;
  mesh.name = 'waterfall';
  return mesh;
}
