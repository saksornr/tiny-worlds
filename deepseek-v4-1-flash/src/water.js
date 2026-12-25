import * as THREE from 'three';
import { WATER_LEVEL, WORLD_RADIUS, OUTLET_ANGLE, PLACES, waterSDF } from './layout.js';
import { clamp, smoothstep, TAU } from './utils.js';
import { makeCloudTexture } from './textures.js';

/** Bake the water SDF into a texture for shoreline foam / depth colouring */
export function createWaterMask(size = 256, extent = 17.6) {
  const data = new Uint8Array(size * size * 4);
  for (let iy = 0; iy < size; iy++) {
    const z = -extent + ((iy + 0.5) / size) * extent * 2;
    for (let ix = 0; ix < size; ix++) {
      const x = -extent + ((ix + 0.5) / size) * extent * 2;
      const s = waterSDF(x, z);
      const depth = clamp(s / 1.65, 0, 1);
      const shore = s > 0 ? 1 - smoothstep(0, 0.62, s) : 0;
      const i = (iy * size + ix) * 4;
      data[i] = Math.round(depth * 255);
      data[i + 1] = Math.round(shore * 255);
      data[i + 2] = Math.round(clamp((s + 1.0) / 2.0, 0, 1) * 255);
      data[i + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.colorSpace = THREE.NoColorSpace;
  tex.needsUpdate = true;
  return { texture: tex, extent, size };
}

const WATER_VERT = /* glsl */ `
  varying vec3 vWorld;
  varying vec2 vUv;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorld = wp.xyz;
    vUv = uv;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const WATER_FRAG = /* glsl */ `
  precision highp float;
  varying vec3 vWorld;
  uniform float uTime;
  uniform sampler2D uWaterMap;
  uniform float uExtent;
  uniform vec3 uDeep;
  uniform vec3 uShallow;
  uniform vec3 uSky;
  uniform vec3 uFoamColor;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform float uSpec;
  uniform float uNight;
  uniform vec3 uAmbient;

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
  float waveH(vec2 p, float t) {
    // wind-driven chop: gentle directional swells + organic noise ripples
    float warp = sin(p.y * 0.45 + t * 0.21) * 0.7 + sin((p.x + p.y) * 0.32 - t * 0.13) * 0.5;
    vec2 q = p + vec2(warp * 0.42, -warp * 0.33);
    float h = 0.0;
    h += 0.105 * sin(q.x * 1.28 + q.y * 0.34 + t * 0.92 + sin(q.y * 0.74 + t * 0.3) * 1.15);
    h += 0.075 * sin(q.y * 1.58 - q.x * 0.3 - t * 0.76 + sin(q.x * 0.86 - t * 0.24) * 1.05);
    h += 0.055 * (noise(p * 1.65 + vec2(t * 0.21, -t * 0.15)) - 0.5);
    h += 0.032 * (noise(p * 3.3 + vec2(-t * 0.31, t * 0.25)) - 0.5);
    h += 0.018 * (noise(p * 6.2 + vec2(t * 0.44, t * 0.36)) - 0.5);
    return h;
  }

  void main() {
    vec2 p = vWorld.xz;
    float t = uTime;
    vec2 muv = p / (2.0 * uExtent) + 0.5;
    vec4 wm = texture2D(uWaterMap, muv);
    float depth = wm.r;
    float shore = wm.g;
    float signedField = wm.b * 2.0 - 1.0;
    if (signedField < -0.04) discard;

    // Analytic ripple normal
    float eps = 0.12;
    float h0 = waveH(p, t);
    float hx = waveH(p + vec2(eps, 0.0), t);
    float hz = waveH(p + vec2(0.0, eps), t);
    vec3 N = normalize(vec3(-(hx - h0) / eps * 0.52, 1.0, -(hz - h0) / eps * 0.52));

    vec3 V = normalize(cameraPosition - vWorld);
    vec3 R = reflect(-V, N);
    vec3 L = normalize(uSunDir);
    float ndv = max(dot(N, V), 0.0);
    float fres = pow(1.0 - ndv, 3.2);

    // Water body colour
    vec3 base = mix(uShallow, uDeep, smoothstep(0.0, 0.78, depth));
    // Sky reflection (stronger at grazing angles)
    float cloudHint = smoothstep(0.42, 0.85, noise(p * 0.32 + vec2(t * 0.025, 0.0)));
    vec3 skyRef = mix(uSky, uAmbient, 0.24 + 0.2 * cloudHint);
    vec3 col = mix(base, skyRef, 0.06 + 0.34 * fres);

    // Faux caustic shimmer on the shallows (sparse, warped)
    float cw = sin(p.x * 1.45 + p.y * 1.05 + t * 0.8 + sin(p.y * 1.55 - t * 0.55) * 1.7);
    cw = smoothstep(0.84, 0.99, 0.5 + 0.5 * cw) * smoothstep(0.35, 0.8, noise(p * 1.05 + vec2(t * 0.04, 0.0)));
    col += mix(uShallow, uFoamColor, 0.55) * cw * 0.075 * (1.0 - smoothstep(0.0, 0.8, depth));

    // Sun glitter
    float sdot = max(dot(R, L), 0.0);
    float spec = pow(sdot, 220.0) * 2.6 + pow(sdot, 46.0) * 0.34 + pow(sdot, 9.0) * 0.035;
    col += uSunColor * spec * uSpec;

    // Shoreline foam, gently breathing
    float foamNoise = 0.5 + 0.5 * sin(p.x * 3.1 + p.y * 2.6 + t * 1.5 + sin(p.y * 2.2 - t)) * sin(p.x * 2.3 - p.y * 3.4 - t * 1.2);
    float foamBand = smoothstep(0.32, 0.94, shore) * (0.45 + 0.55 * foamNoise);
    // second ring just offshore
    float ring = smoothstep(0.46, 0.54, abs(shore - (0.6 + 0.035 * sin(t * 1.3 + p.x * 0.7))));
    foamBand = max(foamBand, ring * 0.28 * smoothstep(0.35, 0.75, foamNoise));
    foamBand *= smoothstep(0.0, 0.035, depth);
    col = mix(col, uFoamColor, clamp(foamBand, 0.0, 1.0) * 0.6);

    // soft highlight along wave crests
    float crest = smoothstep(0.7, 0.98, 0.5 + 0.5 * h0) * 0.028;
    col += skyRef * crest;

    float alpha = mix(0.64, 0.86, smoothstep(0.0, 0.85, depth));
    alpha = max(alpha, foamBand * 0.82);
    // subtle edge blur
    alpha *= smoothstep(-0.04, 0.0, signedField);
    gl_FragColor = vec4(col, alpha);
  }
`;

export function createWater(scene) {
  const mask = createWaterMask(256, 17.6);
  const uniforms = {
    uTime: { value: 0 },
    uWaterMap: { value: mask.texture },
    uExtent: { value: mask.extent },
    uDeep: { value: new THREE.Color('#1a3b55') },
    uShallow: { value: new THREE.Color('#4f9a91') },
    uSky: { value: new THREE.Color('#ffc38b') },
    uFoamColor: { value: new THREE.Color('#fff0dd') },
    uSunDir: { value: new THREE.Vector3(-0.8, 0.2, 0.4) },
    uSunColor: { value: new THREE.Color('#ffb65e') },
    uSpec: { value: 1.3 },
    uNight: { value: 0.5 },
    uAmbient: { value: new THREE.Color('#b06f8f') },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: WATER_VERT,
    fragmentShader: WATER_FRAG,
    transparent: true,
    depthWrite: false,
    side: THREE.FrontSide,
  });
  const geo = new THREE.CircleGeometry(WORLD_RADIUS + 0.04, 128);
  geo.rotateX(-Math.PI / 2);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = WATER_LEVEL;
  mesh.renderOrder = 4;
  mesh.name = 'water';
  mesh.userData.isWater = true;
  mesh.receiveShadow = false;
  scene.add(mesh);

  return {
    mesh,
    uniforms,
    mask,
    update(time, state) {
      uniforms.uTime.value = time;
      uniforms.uDeep.value.copy(state.waterDeep);
      uniforms.uShallow.value.copy(state.waterShallow);
      uniforms.uSky.value.copy(state.waterSky);
      uniforms.uSunDir.value.copy(state.sunDir);
      uniforms.uSunColor.value.copy(state.sunColor);
      uniforms.uSpec.value = state.waterSpec;
      uniforms.uNight.value = state.night;
      uniforms.uAmbient.value.copy(state.skyMid);
    },
  };
}

/* ------------------------------------------------------------------ */
/*  Waterfall spilling off the floating island                         */
/* ------------------------------------------------------------------ */

const FALL_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const FALL_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec3 uDeep;
  uniform vec3 uLight;
  uniform vec3 uWarm;
  uniform float uNight;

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
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = p * 2.07 + vec2(3.1, 7.7);
      a *= 0.5;
    }
    return v;
  }
  float sdSegment(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a, ba = b - a;
    float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
    return length(pa - ba * h);
  }

  void main() {
    float x = vUv.x;
    float v = vUv.y;
    float t = uTime;
    // Streaks flowing rapidly downward
    float flow = v * 7.5 - t * 1.9;
    float wobble = sin(v * 12.0 - t * 2.2 + x * 9.0) * 0.035;
    vec2 uv = vec2(x + wobble, flow);
    float streak = fbm(vec2(uv.x * 16.0, uv.y * 1.35));
    float fine = fbm(vec2(uv.x * 44.0, uv.y * 3.6 + 4.0));
    float ribbon = smoothstep(0.2, 0.62, streak * 0.7 + fine * 0.45);
    // Side curtain shape: width narrows with falling, ragged edges like torn silk
    float edgeNoise = (noise(vec2(v * 9.0, t * 0.35)) - 0.5) * 0.07;
    float halfW = mix(0.46, 0.31, smoothstep(0.0, 0.8, v)) + edgeNoise;
    float edge = smoothstep(halfW, halfW - 0.1, abs(x - 0.5));
    // Lip splash at the top and mist fade at the bottom
    float lip = smoothstep(0.075, 0.0, v) * 0.3;
    float topFade = smoothstep(0.0, 0.025, v);
    float bottomFade = 1.0 - smoothstep(0.68, 0.99, v);
    float alpha = edge * topFade * bottomFade;
    alpha *= 0.5 + 0.5 * ribbon;
    alpha = max(alpha, lip * edge * 0.8);
    // water sheet core
    vec3 col = mix(uDeep, uLight, clamp(ribbon * 0.95 + lip, 0.0, 1.0));
    col = mix(col, uWarm, 0.18 + 0.1 * uNight);
    // bright leading threads
    col += uLight * smoothstep(0.66, 0.9, fine) * 0.35;
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

export function createWaterfall(scene) {
  const group = new THREE.Group();
  group.name = 'waterfall';
  const out = new THREE.Vector2(Math.cos(OUTLET_ANGLE), Math.sin(OUTLET_ANGLE));
  const cross = new THREE.Vector2(-out.y, out.x);
  const startR = WORLD_RADIUS - 0.08;
  const start = new THREE.Vector3(out.x * startR, WATER_LEVEL, out.y * startR);

  // Ribbon grid
  const NT = 34, NU = 10;
  const positions = new Float32Array((NT + 1) * (NU + 1) * 3);
  const uvs = new Float32Array((NT + 1) * (NU + 1) * 2);
  const indices = [];
  for (let j = 0; j <= NT; j++) {
    const t = j / NT;
    const outDist = 0.06 + 2.15 * Math.pow(t, 1.32);
    const y = WATER_LEVEL - 0.02 - 7.5 * Math.pow(t, 1.26);
    const width = 2.35 * (1.0 - 0.3 * t + 0.05 * Math.sin(t * 8.0));
    for (let i = 0; i <= NU; i++) {
      const u = i / NU;
      const lateral = (u - 0.5) * width;
      const idx = j * (NU + 1) + i;
      positions[idx * 3] = start.x + out.x * outDist + cross.x * lateral;
      positions[idx * 3 + 1] = y + Math.sin(u * Math.PI) * -0.06 * t;
      positions[idx * 3 + 2] = start.z + out.y * outDist + cross.y * lateral;
      uvs[idx * 2] = u;
      uvs[idx * 2 + 1] = t;
    }
  }
  for (let j = 0; j < NT; j++) {
    for (let i = 0; i < NU; i++) {
      const a = j * (NU + 1) + i;
      const b = a + 1;
      const c = a + (NU + 1);
      const d = c + 1;
      indices.push(a, b, c, b, d, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();

  const uniforms = {
    uTime: { value: 0 },
    uDeep: { value: new THREE.Color('#275a6e') },
    uLight: { value: new THREE.Color('#eaf8f4') },
    uWarm: { value: new THREE.Color('#ffd3a2') },
    uNight: { value: 0.5 },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: FALL_VERT,
    fragmentShader: FALL_FRAG,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const ribbon = new THREE.Mesh(geo, mat);
  ribbon.renderOrder = 7;
  group.add(ribbon);

  // Falling sparkles / droplets (tiny additive points)
  const dropCount = 70;
  const dropGeo = new THREE.BufferGeometry();
  const dropPos = new Float32Array(dropCount * 3);
  const dropSeed = new Float32Array(dropCount);
  const dropLife = new Float32Array(dropCount);
  for (let i = 0; i < dropCount; i++) {
    dropSeed[i] = Math.random();
    dropLife[i] = Math.random();
  }
  dropGeo.setAttribute('position', new THREE.BufferAttribute(dropPos, 3));
  dropGeo.setAttribute('aSeed', new THREE.BufferAttribute(dropSeed, 1));
  dropGeo.setAttribute('aLife', new THREE.BufferAttribute(dropLife, 1));
  const dropMat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uColor: { value: new THREE.Color('#fff2db') }, uSize: { value: 1 } },
    vertexShader: /* glsl */ `
      attribute float aSeed;
      attribute float aLife;
      uniform float uTime;
      uniform float uSize;
      varying float vA;
      void main() {
        float life = fract(aLife + uTime * (0.16 + aSeed * 0.12));
        float theta = fract(aSeed * 3.73 + 0.12) * 6.2831853;
        float rad = 0.2 + life * (1.0 + aSeed * 1.8);
        vec3 wp = position;
        wp.x += cos(theta) * rad;
        wp.z += sin(theta) * rad * 0.8;
        wp.y += -life * 1.8 + 0.5 * life * life;
        vA = sin(life * 3.14159);
        vec4 mv = viewMatrix * vec4(wp, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = (2.0 + 7.0 * aSeed) * uSize * (120.0 / max(-mv.z, 1.0)) ;
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      uniform vec3 uColor;
      varying float vA;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c);
        float a = smoothstep(0.5, 0.0, d) * vA;
        if (a < 0.02) discard;
        gl_FragColor = vec4(uColor, a * 0.75);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const drops = new THREE.Points(dropGeo, dropMat);
  drops.frustumCulled = false;
  const dropGroup = new THREE.Group();
  // base points sit around the foot of the fall
  const footX = start.x + out.x * 2.3;
  const footZ = start.z + out.y * 2.3;
  const basePos = new Float32Array(dropCount * 3);
  for (let i = 0; i < dropCount; i++) {
    basePos[i * 3] = footX + (Math.random() - 0.5) * 2.5;
    basePos[i * 3 + 1] = -6.4 + Math.random() * 0.9;
    basePos[i * 3 + 2] = footZ + (Math.random() - 0.5) * 2.2;
  }
  dropGeo.setAttribute('position', new THREE.BufferAttribute(basePos, 3));
  dropGroup.add(drops);
  group.add(dropGroup);

  // Soft mist sprites hovering where the water dissolves into cloud
  const mistSprites = [];
  const mistTex = makeCloudTexture(88);
  for (let i = 0; i < 6; i++) {
    const m = new THREE.SpriteMaterial({ map: mistTex, transparent: true, depthWrite: false, opacity: 0.5, color: 0xffffff });
    const sp = new THREE.Sprite(m);
    sp.position.set(footX + (i - 2.5) * 0.6, -6.0 - i * 0.25, footZ + (i % 2 ? 0.3 : -0.3));
    sp.scale.setScalar(4 + (i % 3));
    sp.renderOrder = 8;
    group.add(sp);
    mistSprites.push({ sprite: sp, phase: i * 1.3, baseY: sp.position.y, baseScale: sp.scale.x });
  }

  scene.add(group);

  return {
    group,
    ribbon,
    update(time, state, camera) {
      uniforms.uTime.value = time;
      uniforms.uNight.value = state.night;
      uniforms.uDeep.value.copy(state.waterDeep).lerp(new THREE.Color('#5a9aa2'), 0.4);
      uniforms.uLight.value.set('#eefaf6').lerp(state.sunColor, 0.12);
      uniforms.uWarm.value.copy(state.sunColor);
      dropMat.uniforms.uTime.value = time;
      dropMat.uniforms.uColor.value.copy(state.sunColor).lerp(new THREE.Color('#ffffff'), 0.55);
      for (const m of mistSprites) {
        const life = (time * 0.12 + m.phase) % 1;
        m.sprite.position.y = m.baseY + life * 1.6;
        const s = m.baseScale * (1.0 + life * 0.55);
        m.sprite.scale.set(s, s * 0.55, 1);
        m.sprite.material.opacity = (0.3 + 0.35 * Math.sin(life * Math.PI)) * state.cloudOpacity;
        m.sprite.material.color.copy(state.cloudColor).lerp(state.sunColor, 0.2);
      }
    },
  };
}
