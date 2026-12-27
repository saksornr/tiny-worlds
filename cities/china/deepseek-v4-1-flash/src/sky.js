import * as THREE from 'three';
import { makeCanvas, makeTexture, makePuffTexture, mulberry32, TAU } from './utils.js';
import { WORLD } from './config.js';

const SKY_VERT = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const SKY_FRAG = /* glsl */ `
precision highp float;
uniform vec3 uTop, uMid, uHorizon, uBottom;
uniform vec3 uSunDir, uSunColor, uMoonDir, uMoonColor;
uniform float uSunGlow, uSunSize, uMoonIntensity, uStars, uCloudOpacity, uCloudWarmth;
uniform vec3 uCloudColor;
uniform float uTime;
varying vec3 vDir;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i), b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0)), d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(11.3, 7.1);
    a *= 0.5;
  }
  return v;
}
vec3 starLayer(vec3 d, float scale, float density, float t, float size) {
  vec2 uv = vec2(atan(d.z, d.x) * 1.4, d.y * 2.2) * scale;
  vec2 cell = floor(uv);
  vec2 f = fract(uv) - 0.5;
  float rnd = hash21(cell);
  float on = step(1.0 - density, rnd);
  vec2 off = (vec2(hash21(cell + 1.7), hash21(cell + 5.3)) - 0.5) * 0.7;
  float dd = length(f - off);
  float star = smoothstep(size, 0.0, dd) * on;
  float tw = 0.55 + 0.45 * sin(t * (1.2 + rnd * 2.0) + rnd * 40.0);
  float temp = hash21(cell + 9.1);
  vec3 col = mix(vec3(0.72, 0.84, 1.0), vec3(1.0, 0.86, 0.68), temp);
  return col * star * tw * 2.0;
}

void main() {
  vec3 d = normalize(vDir);
  float y = d.y;
  vec3 col = uHorizon;
  col = mix(col, uMid, smoothstep(0.0, 0.24, y));
  col = mix(col, uTop, smoothstep(0.16, 0.82, y));
  col = mix(col, uBottom, smoothstep(0.0, -0.2, y));
  col = mix(col, uBottom * vec3(0.5, 0.45, 0.68), smoothstep(-0.2, -0.72, y));

  // sun glow & disc
  vec3 sDir = normalize(uSunDir);
  float sd = max(dot(d, sDir), 0.0);
  float sunBroad = pow(sd, 5.0) * 0.32 + pow(sd, 36.0) * 0.5;
  float sunDisc = smoothstep(0.9992, 0.99972, sd) * max(uSunSize, 0.0);
  col += uSunColor * (sunBroad * uSunGlow + sunDisc * 2.6);
  vec2 dAz = normalize(vec2(d.x, d.z) + 1e-5);
  vec2 sAz = normalize(vec2(sDir.x, sDir.z) + 1e-5);
  float az = max(dot(dAz, sAz), 0.0);
  col += uSunColor * pow(az, 5.0) * exp(-abs(y) * 5.0) * 0.32 * uSunGlow;

  // stars
  if (uStars > 0.001 && y > -0.02) {
    vec3 st = starLayer(d, 22.0, 0.14, uTime, 0.11)
            + starLayer(d, 46.0, 0.10, uTime * 1.3, 0.17) * 0.7
            + starLayer(d, 92.0, 0.06, uTime * 0.8, 0.22) * 0.4;
    col += st * uStars * smoothstep(-0.02, 0.16, y);
  }

  // moon
  vec3 mDir = normalize(uMoonDir);
  float md = max(dot(d, mDir), 0.0);
  float moonDisc = smoothstep(0.99955, 0.99982, md);
  vec3 moonCol = uMoonColor;
  if (moonDisc > 0.001) {
    vec2 muv = d.xy * 14.0 + d.z * 5.0;
    float maria = fbm(muv * 2.6 + 2.0);
    moonCol *= 0.78 + 0.36 * smoothstep(0.34, 0.7, maria);
  }
  float moonHalo = pow(md, 260.0) * 0.6 + pow(md, 26.0) * 0.12 + pow(md, 4.0) * 0.05;
  col += uMoonColor * (moonDisc * 2.6 + moonHalo) * uMoonIntensity;

  // clouds
  float cloudFade = smoothstep(-0.02, 0.16, y) * (1.0 - smoothstep(0.5, 0.92, y));
  vec2 cp = d.xz / (y + 0.32) * 1.15;
  float drift = uTime * 0.011;
  float n = fbm(cp * 1.35 + vec2(drift, drift * 0.35));
  n += 0.5 * fbm(cp * 3.0 + vec2(-drift * 0.6, 0.0) + 4.7);
  n /= 1.5;
  float cloud = smoothstep(0.5, 0.74, n + 0.12) * cloudFade;
  vec3 cCol = uCloudColor;
  float sunSide = pow(max(dot(dAz, sAz), 0.0), 2.0);
  cCol = mix(cCol, uSunColor * 0.85 + uCloudColor * 0.35, uCloudWarmth * (0.2 + 0.65 * sunSide));
  col = mix(col, cCol, clamp(cloud * uCloudOpacity * 1.25, 0.0, 0.9));
  col += uMoonColor * cloud * uMoonIntensity * pow(md, 8.0) * 0.5;
  col += uSunColor * cloud * uSunGlow * pow(sd, 10.0) * 0.35;

  gl_FragColor = vec4(col, 1.0);
}
`;

function makeFloorTexture() {
  const { canvas, ctx, w, h } = makeCanvas(1024, 1024);
  const g = ctx.createRadialGradient(w / 2, h / 2, 40, w / 2, h / 2, w / 2);
  g.addColorStop(0, '#383b52');
  g.addColorStop(0.28, '#26293e');
  g.addColorStop(0.6, '#151726');
  g.addColorStop(1, '#090a12');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // fine grain
  const rng = mulberry32(7);
  for (let i = 0; i < 14000; i++) {
    const x = rng() * w, y = rng() * h;
    const a = rng() * 0.045;
    ctx.fillStyle = rng() > 0.5 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a * 1.4})`;
    ctx.fillRect(x, y, 1 + rng() * 1.5, 1 + rng() * 1.5);
  }
  // very faint concentric rings, like a lacquer table inlay
  for (let i = 0; i < 9; i++) {
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, (w * 0.5) * (0.36 + i * 0.068), 0, TAU);
    ctx.strokeStyle = `rgba(214, 183, 130, ${0.035 - i * 0.0025})`;
    ctx.lineWidth = 2 + (i % 3);
    ctx.stroke();
  }
  // faint gold dust near inner ring
  for (let i = 0; i < 700; i++) {
    const r = w * (0.3 + rng() * 0.14);
    const a = rng() * TAU;
    ctx.fillStyle = `rgba(240, 200, 130, ${0.02 + rng() * 0.05})`;
    ctx.fillRect(w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r, 1.5, 1.5);
  }
  return makeTexture(canvas, { aniso: 8 });
}

export class SkySystem {
  constructor(ctx) {
    this.ctx = ctx;
    const { scene } = ctx;

    this.uniforms = {
      uTop: { value: new THREE.Color('#232f6b') },
      uMid: { value: new THREE.Color('#77497c') },
      uHorizon: { value: new THREE.Color('#ffa45e') },
      uBottom: { value: new THREE.Color('#b8614f') },
      uSunDir: { value: new THREE.Vector3(-0.84, 0.055, 0.34).normalize() },
      uSunColor: { value: new THREE.Color('#ffb066') },
      uMoonDir: { value: new THREE.Vector3(0.34, 0.5, -0.5).normalize() },
      uMoonColor: { value: new THREE.Color('#e4ecff') },
      uSunGlow: { value: 1 },
      uSunSize: { value: 1 },
      uMoonIntensity: { value: 0 },
      uStars: { value: 0.1 },
      uCloudOpacity: { value: 0.7 },
      uCloudWarmth: { value: 0.6 },
      uCloudColor: { value: new THREE.Color('#ffb489') },
      uTime: { value: 0 },
    };

    const skyMat = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      vertexShader: SKY_VERT,
      fragmentShader: SKY_FRAG,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
    });
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(170, 48, 32), skyMat);
    this.dome.frustumCulled = false;
    this.dome.renderOrder = -10;
    scene.add(this.dome);

    // ---- lights -----------------------------------------------------
    this.hemiLight = new THREE.HemisphereLight('#f0a57c', '#3c3049', 1.0);
    scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight('#ffb26c', 2.6);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    this.sunLight.shadow.camera.left = -15.5;
    this.sunLight.shadow.camera.right = 15.5;
    this.sunLight.shadow.camera.top = 15.5;
    this.sunLight.shadow.camera.bottom = -15.5;
    this.sunLight.shadow.camera.near = 2;
    this.sunLight.shadow.camera.far = 85;
    this.sunLight.shadow.bias = -0.0004;
    this.sunLight.shadow.normalBias = 0.035;
    this.sunLight.target.position.set(0, 1.2, 0);
    scene.add(this.sunLight, this.sunLight.target);

    // ---- studio table / floor --------------------------------------
    const floorTex = makeFloorTexture();
    floorTex.wrapS = floorTex.wrapT = THREE.ClampToEdgeWrapping;
    const floorMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      roughness: 0.46,
      metalness: 0.32,
      envMapIntensity: 0.65,
    });
    this.floor = new THREE.Mesh(new THREE.CircleGeometry(62, 72), floorMat);
    this.floor.rotation.x = -Math.PI / 2;
    this.floor.position.y = WORLD.tableY;
    this.floor.receiveShadow = true;
    scene.add(this.floor);

    // ---- drifting cloud puffs around the diorama --------------------
    this.cloudGroup = new THREE.Group();
    this.cloudGroup.renderOrder = -5;
    const puffTex = makePuffTexture(256, 21);
    const rng = mulberry32(99);
    this.cloudMats = [];
    this.clouds = [];
    for (let i = 0; i < 16; i++) {
      const mat = new THREE.SpriteMaterial({
        map: puffTex,
        transparent: true,
        opacity: 0.35,
        depthWrite: false,
        fog: false,
        color: new THREE.Color('#ffb489'),
      });
      const s = new THREE.Sprite(mat);
      const a = (i / 16) * TAU + rng() * 0.5;
      const r = 17 + rng() * 17;
      const scale = 10 + rng() * 13;
      s.position.set(Math.cos(a) * r, 11 + rng() * 9, Math.sin(a) * r);
      s.scale.set(scale * 1.75, scale * 0.72, 1);
      s.userData = { angle: a, r, speed: 0.008 + rng() * 0.012, bob: rng() * TAU, baseY: s.position.y };
      this.cloudMats.push(mat);
      this.clouds.push(s);
      this.cloudGroup.add(s);
    }
    scene.add(this.cloudGroup);

    // faint dust motes floating in the studio air
    const dustCount = 140;
    const dustPos = new Float32Array(dustCount * 3);
    const dustSeed = new Float32Array(dustCount);
    for (let i = 0; i < dustCount; i++) {
      const a = rng() * TAU;
      const r = 6 + rng() * 24;
      dustPos[i * 3] = Math.cos(a) * r;
      dustPos[i * 3 + 1] = 1 + rng() * 18;
      dustPos[i * 3 + 2] = Math.sin(a) * r;
      dustSeed[i] = rng() * 100;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    dustGeo.setAttribute('aSeed', new THREE.BufferAttribute(dustSeed, 1));
    this.dustUniforms = {
      uTime: { value: 0 },
      uOpacity: { value: 0.5 },
      uColor: { value: new THREE.Color('#ffd9a8') },
      uPixelRatio: { value: ctx.renderer.getPixelRatio() },
    };
    const dustMat = new THREE.ShaderMaterial({
      uniforms: this.dustUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */ `
        attribute float aSeed;
        uniform float uTime;
        uniform float uPixelRatio;
        varying float vTw;
        void main() {
          vec3 p = position;
          p.x += sin(uTime * 0.18 + aSeed) * 1.2;
          p.y += sin(uTime * 0.25 + aSeed * 2.0) * 0.6;
          p.z += cos(uTime * 0.15 + aSeed * 1.3) * 1.2;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = (2.0 + 3.0 * fract(aSeed * 0.37)) * uPixelRatio * (18.0 / -mv.z);
          vTw = 0.45 + 0.55 * sin(uTime * 0.9 + aSeed * 3.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor;
        uniform float uOpacity;
        varying float vTw;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float a = smoothstep(0.5, 0.0, d);
          gl_FragColor = vec4(uColor * 1.6, a * a * uOpacity * vTw);
        }
      `,
    });
    this.dust = new THREE.Points(dustGeo, dustMat);
    this.dust.frustumCulled = false;
    scene.add(this.dust);
  }

  updateMood(mood) {
    const c = mood.c;
    const n = mood.n;
    const u = this.uniforms;
    u.uTop.value.copy(c.skyTop);
    u.uMid.value.copy(c.skyMid);
    u.uHorizon.value.copy(c.skyHorizon);
    u.uBottom.value.copy(c.skyBottom);
    u.uSunDir.value.copy(mood.skySunDir);
    u.uSunColor.value.copy(c.skySunColor);
    u.uMoonDir.value.copy(mood.moonDir);
    u.uMoonColor.value.copy(c.moonColor);
    u.uSunGlow.value = n.skySunGlow;
    u.uSunSize.value = n.skySunSize;
    u.uMoonIntensity.value = n.moonIntensity;
    u.uStars.value = n.stars;
    u.uCloudOpacity.value = n.cloudOpacity;
    u.uCloudWarmth.value = n.cloudWarmth;
    u.uCloudColor.value.copy(c.cloudColor);

    this.hemiLight.color.copy(c.hemiSky);
    this.hemiLight.groundColor.copy(c.hemiGround);
    this.hemiLight.intensity = n.hemiIntensity;

    // cloud sprites take on cloud color with a touch of horizon
    for (const m of this.cloudMats) {
      m.color.copy(c.cloudColor);
      m.opacity = 0.16 + n.cloudOpacity * 0.36;
    }
    this.dustUniforms.uColor.value.copy(c.lightColor).lerp(c.skyHorizon, 0.4);
    this.dustUniforms.uOpacity.value = 0.22 + 0.35 * n.night + 0.35 * n.mist * (1 - n.night);
  }

  update(dt, t, mood) {
    this.uniforms.uTime.value = t;
    this.dustUniforms.uTime.value = t;
    this.dustUniforms.uPixelRatio.value = this.ctx.renderer.getPixelRatio();
    // clouds orbit slowly
    for (const s of this.clouds) {
      const d = s.userData;
      d.angle += d.speed * dt;
      s.position.x = Math.cos(d.angle) * d.r;
      s.position.z = Math.sin(d.angle) * d.r;
      s.position.y = d.baseY + Math.sin(t * 0.12 + d.bob) * 0.6;
    }
  }
}
