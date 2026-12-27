import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { WORLD } from './config.js';

const WATER_VERT = /* glsl */ `
uniform mat4 textureMatrix;
varying vec4 vUv;
varying vec3 vWorldPos;
varying vec3 vLocalPos;

void main() {
  vUv = textureMatrix * vec4(position, 1.0);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vLocalPos = position;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const WATER_FRAG = /* glsl */ `
precision highp float;
uniform sampler2D tDiffuse;
uniform float uTime;
uniform vec3 uDeep;
uniform vec3 uShallow;
uniform float uReflect;
uniform float uSpec;
uniform vec3 uLightDir;
uniform vec3 uLightColor;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform float uNight;
uniform float uMist;
varying vec4 vUv;
varying vec3 vWorldPos;
varying vec3 vLocalPos;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i), b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0)), d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

void main() {
  vec2 p = vWorldPos.xz;
  float t = uTime;

  // layered procedural ripples
  vec2 k1 = vec2(2.2, 1.0), k2 = vec2(-1.6, 2.7), k3 = vec2(4.6, -3.3), k4 = vec2(-6.8, -4.2), k5 = vec2(9.5, 6.2);
  float a1 = 0.55, a2 = 0.42, a3 = 0.28, a4 = 0.18, a5 = 0.12;
  float w1 = sin(dot(p, k1) + t * 1.15);
  float w2 = sin(dot(p, k2) + t * 1.55 + 1.7);
  float w3 = sin(dot(p, k3) - t * 2.05 + 0.4);
  float w4 = sin(dot(p, k4) + t * 2.7 + 2.2);
  float w5 = sin(dot(p, k5) - t * 3.3 + 1.1);
  vec2 grad = k1 * (a1 * cos(dot(p, k1) + t * 1.15))
            + k2 * (a2 * cos(dot(p, k2) + t * 1.55 + 1.7))
            + k3 * (a3 * cos(dot(p, k3) - t * 2.05 + 0.4))
            + k4 * (a4 * cos(dot(p, k4) + t * 2.7 + 2.2))
            + k5 * (a5 * cos(dot(p, k5) - t * 3.3 + 1.1));
  float waveH = (a1 * w1 + a2 * w2 + a3 * w3 + a4 * w4 + a5 * w5);

  // fine noise ripples for sparkle
  vec2 np = p * 1.7 + vec2(t * 0.22, -t * 0.16);
  float n0 = vnoise(np), nx = vnoise(np + vec2(0.16, 0.0)), nz = vnoise(np + vec2(0.0, 0.16));
  grad += vec2(nx - n0, nz - n0) * 1.6;

  vec3 viewDir = normalize(cameraPosition - vWorldPos);

  // distorted planar reflection — kept gentle so towers read as wavering columns
  vec2 uv = vUv.xy / vUv.w;
  vec2 dist = vec2(grad.x * 0.0034, grad.y * 0.005);
  dist *= 0.6 + 0.4 * smoothstep(0.0, 0.9, uv.y);
  vec2 uvR = uv + dist;
  // soft taps smear bright windows into long shimmering reflections
  vec3 refl = texture2D(tDiffuse, uvR).rgb * 0.36;
  refl += texture2D(tDiffuse, uvR + vec2(0.0, 0.007)).rgb * 0.2;
  refl += texture2D(tDiffuse, uvR - vec2(0.0, 0.007)).rgb * 0.2;
  refl += texture2D(tDiffuse, uvR + vec2(0.004, 0.002)).rgb * 0.12;
  refl += texture2D(tDiffuse, uvR - vec2(0.004, 0.002)).rgb * 0.12;

  float fres = pow(1.0 - clamp(viewDir.y, 0.0, 1.0), 2.0);
  float reflectAmt = clamp(mix(0.24, 0.9, fres) * uReflect, 0.0, 0.95);

  vec3 base = mix(uDeep, uShallow, clamp(0.3 + 0.2 * waveH + 0.3 * fres, 0.0, 1.0));
  // caustic-like shimmer in the body of the water
  float caust = pow(clamp(0.5 + 0.5 * sin(p.x * 3.1 + sin(p.y * 2.3 + t * 0.9) * 1.6 + t * 0.6) * sin(p.y * 2.8 + t * 0.7), 0.0, 1.0), 6.0);
  base += uShallow * caust * 0.22;

  vec3 col = mix(base, refl, reflectAmt);

  // specular glints from sun / moon
  vec3 n = normalize(vec3(-grad.x * 0.16, 1.0, -grad.y * 0.16));
  vec3 hv = normalize(normalize(uLightDir) + viewDir);
  float nh = max(dot(n, hv), 0.0);
  float spec = pow(nh, 340.0) * 7.0 + pow(nh, 48.0) * 0.45 + pow(nh, 9.0) * 0.06;
  col += uLightColor * spec * uSpec;

  // tiny drifting foam sparkles
  float fleck = smoothstep(0.86, 1.0, vnoise(p * 5.0 + vec2(t * 0.4, t * 0.22))) * smoothstep(0.55, 1.0, waveH);
  col += vec3(0.75, 0.85, 0.9) * fleck * (0.06 + 0.22 * uNight);

  // fog
  float depth = length(cameraPosition - vWorldPos);
  float fogF = 1.0 - exp(-uFogDensity * uFogDensity * depth * depth);
  col = mix(col, uFogColor, clamp(fogF, 0.0, 1.0));

  gl_FragColor = vec4(col, 1.0);
}
`;

export class WaterSystem {
  constructor(ctx) {
    this.ctx = ctx;
    const size = Math.min(1280, Math.max(768, Math.round(window.innerWidth * Math.min(window.devicePixelRatio || 1, 2) * 0.6)));
    const geo = new THREE.CircleGeometry(WORLD.waterRadius, 128);
    geo.rotateX(-Math.PI / 2);
    this.water = new Reflector(geo, {
      clipBias: 0.003,
      textureWidth: size,
      textureHeight: size,
      multisample: 0,
      shader: {
        name: 'ChongqingWater',
        uniforms: {
          color: { value: new THREE.Color(0x000000) },
          tDiffuse: { value: null },
          textureMatrix: { value: null },
          uTime: { value: 0 },
          uDeep: { value: new THREE.Color('#2c3c64') },
          uShallow: { value: new THREE.Color('#9c6c74') },
          uReflect: { value: 0.93 },
          uSpec: { value: 1.0 },
          uLightDir: { value: new THREE.Vector3(-0.76, 0.24, 0.44) },
          uLightColor: { value: new THREE.Color('#ffb26c') },
          uFogColor: { value: new THREE.Color('#e9a07b') },
          uFogDensity: { value: 0.0062 },
          uNight: { value: 0.6 },
          uMist: { value: 0.3 },
        },
        vertexShader: WATER_VERT,
        fragmentShader: WATER_FRAG,
      },
    });
    this.water.position.y = WORLD.waterY;
    this.water.name = 'water';
    // make sure reflection is always considered facing up
    this.water.forceUpdate = false;
    ctx.scene.add(this.water);
    this.uniforms = this.water.material.uniforms;
  }

  updateMood(mood) {
    const u = this.uniforms;
    const n = mood.n;
    const c = mood.c;
    u.uDeep.value.copy(c.waterDeep);
    u.uShallow.value.copy(c.waterShallow);
    u.uReflect.value = n.waterReflect;
    u.uSpec.value = n.waterSpec;
    u.uLightDir.value.copy(mood.sunDir).normalize();
    u.uLightColor.value.copy(c.lightColor).lerp(c.skyHorizon, 0.35);
    u.uFogColor.value.copy(c.fogColor);
    u.uFogDensity.value = n.fogDensity;
    u.uNight.value = n.night;
    u.uMist.value = n.mist;
  }

  update(t) {
    this.uniforms.uTime.value = t;
  }
}
