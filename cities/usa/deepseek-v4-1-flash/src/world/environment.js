import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { LAND, zEdge, STREETS, BLOCK, MOODS } from '../core/config.js';
import {
  Builder, makeCanvas, canvasTexture, signTexture, roundedRectShape, LoopPath,
  ribbonGeometry, Rng,
} from '../core/utils.js';
import { cobbleTexture, flagstoneTexture, grassTexture, tableTexture, gravelTexture, uvScalePlane } from '../core/textures.js';

// ───────────────────────────────── Sky dome ─────────────────────────────────

const skyVert = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const skyFrag = /* glsl */ `
precision highp float;
varying vec3 vDir;
uniform vec3 uZenith, uMid, uHorizon, uGlow, uSunDir, uSunColor, uMoonDir, uCloudLight, uCloudDark;
uniform float uTime, uStars, uMoon, uClouds, uSunGlow;

float hash21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise2(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i), b = hash21(i + vec2(1.0, 0.0)), c = hash21(i + vec2(0.0, 1.0)), d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  v += a * noise2(p); p = p * 2.03 + vec2(13.1, 7.7); a *= 0.5;
  v += a * noise2(p); p = p * 2.01 + vec2(3.7, 11.3); a *= 0.5;
  v += a * noise2(p); p = p * 1.99 + vec2(17.3, 2.9); a *= 0.5;
  v += a * noise2(p);
  return v;
}
float hash31(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }

void main() {
  vec3 d = normalize(vDir);
  float y = d.y;

  vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.26, y));
  col = mix(col, uZenith, smoothstep(0.16, 0.72, y));
  col += uGlow * exp(-abs(y - 0.015) * 7.5) * 0.5;
  col = mix(col, uZenith * 0.3, smoothstep(0.0, -0.3, y));

  // sun disc + broad glow
  float s = max(dot(d, normalize(uSunDir)), 0.0);
  col += uSunColor * (pow(s, 320.0) * 7.0 + pow(s, 24.0) * 0.42 + pow(s, 4.0) * 0.12) * uSunGlow;

  // moon
  float m = max(dot(d, normalize(uMoonDir)), 0.0);
  float disk = smoothstep(0.99955, 0.99978, m);
  float mare = 0.8 + 0.2 * noise2(d.xz * 90.0 + 3.0);
  col += vec3(0.86, 0.91, 1.0) * (disk * mare * 2.6 + pow(m, 900.0) * 0.5 + pow(m, 40.0) * 0.1) * uMoon * smoothstep(-0.01, 0.06, y);

  // stars
  if (uStars > 0.001 && y > -0.02) {
    vec3 sp = d * 160.0;
    vec3 cell = floor(sp);
    float h = hash31(cell);
    if (h > 0.981) {
      vec3 jitter = vec3(hash31(cell + 1.7), hash31(cell + 3.1), hash31(cell + 5.3)) - 0.5;
      float r = length(fract(sp) - 0.5 - jitter * 0.55);
      float tw = 0.55 + 0.45 * sin(uTime * (1.6 + h * 26.0) + h * 140.0);
      float star = smoothstep(0.1, 0.0, r) * tw;
      vec3 tint = mix(vec3(1.0, 0.83, 0.68), vec3(0.72, 0.84, 1.0), hash31(cell + 9.0));
      col += tint * star * uStars * smoothstep(-0.02, 0.24, y) * (1.2 + 2.4 * fract(h * 57.0));
    }
  }

  // drifting cloud bands
  if (uClouds > 0.001 && y > 0.0) {
    vec2 cp = d.xz / (y + 0.4);
    cp = cp * 0.85 + vec2(uTime * 0.008, uTime * 0.003);
    float f = fbm(cp * 1.3);
    float band = smoothstep(0.015, 0.2, y) * smoothstep(1.0, 0.3, y);
    float cloud = smoothstep(0.5, 0.82, f + 0.08 * fbm(cp * 3.1 + 4.0)) * band * uClouds;
    float lit = clamp(0.25 + 0.75 * f + 0.35 * max(dot(d, normalize(uSunDir)), 0.0), 0.0, 1.0);
    vec3 cc = mix(uCloudDark, uCloudLight, lit);
    col = mix(col, cc, cloud * 0.72);
  }

  // subtle dither to avoid banding
  float n = hash21(gl_FragCoord.xy * 0.7) - 0.5;
  col += n * 0.012;
  gl_FragColor = vec4(max(col, 0.0), 1.0);
}`;

export function createSky() {
  const uniforms = {
    uTime: { value: 0 },
    uZenith: { value: new THREE.Color() }, uMid: { value: new THREE.Color() }, uHorizon: { value: new THREE.Color() },
    uGlow: { value: new THREE.Color() }, uSunDir: { value: new THREE.Vector3(0, 0.3, 1) },
    uSunColor: { value: new THREE.Color('#ffd9a0') }, uMoonDir: { value: new THREE.Vector3(0.4, 0.5, 0.6) },
    uCloudLight: { value: new THREE.Color() }, uCloudDark: { value: new THREE.Color() },
    uStars: { value: 0 }, uMoon: { value: 0.2 }, uClouds: { value: 0.5 }, uSunGlow: { value: 1 },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms, vertexShader: skyVert, fragmentShader: skyFrag,
    side: THREE.BackSide, depthWrite: false, fog: false,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(190, 48, 32), mat);
  mesh.name = 'sky';
  mesh.renderOrder = -10;
  mesh.frustumCulled = false;
  return { mesh, uniforms };
}

export function updateSky(uniforms, mood, sunDir, time, sunGlow = 1) {
  const s = mood.sky;
  uniforms.uZenith.value.copy(s.zenith);
  uniforms.uMid.value.copy(s.mid);
  uniforms.uHorizon.value.copy(s.horizon);
  uniforms.uGlow.value.copy(s.glow);
  uniforms.uCloudLight.value.copy(s.cloudLight);
  uniforms.uCloudDark.value.copy(s.cloudDark);
  uniforms.uSunDir.value.copy(sunDir);
  uniforms.uStars.value = s.stars;
  uniforms.uMoon.value = s.moon;
  uniforms.uClouds.value = s.clouds;
  uniforms.uTime.value = time;
  uniforms.uSunGlow.value = sunGlow;
  uniforms.uSunColor.value.copy(mood.sun.color).lerp(new THREE.Color('#fff4dc'), 0.35);
  uniforms.uMoonDir.value.set(0.52, 0.46, 0.72).normalize();
}

// ───────────────────────────────── River water ─────────────────────────────────

const waterVert = /* glsl */ `
uniform float uTime;
varying vec3 vWorld;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  wp.y += (sin(wp.x * 1.15 + uTime * 0.85) + sin(wp.z * 1.55 - uTime * 0.65)) * 0.014;
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

const waterFrag = /* glsl */ `
precision highp float;
uniform float uTime, uGlint, uShoreGlow, uHasRiver;
uniform vec3 uDeep, uMid, uShallow, uSkyLow, uSkyHigh, uSunColor, uFoam, uGlowColor, uSunDir;
uniform vec2 uPondCenter;
varying vec3 vWorld;

float hash21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise2(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i), b = hash21(i + vec2(1.0, 0.0)), c = hash21(i + vec2(0.0, 1.0)), d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float waves(vec2 p, float t) {
  float h = 0.0;
  h += sin(p.x * 1.65 + p.y * 0.85 + t * 1.05) * 0.33;
  h += sin(p.x * -0.75 + p.y * 2.25 + t * 1.45) * 0.21;
  h += sin(p.x * 3.1 + p.y * -2.15 + t * 2.05) * 0.09;
  h += sin(p.x * 0.35 + p.y * 0.5 - t * 0.55) * 0.28;
  h += (noise2(p * 1.9 + vec2(t * 0.2, -t * 0.15)) - 0.5) * 0.45;
  return h;
}
float zEdgeOf(float x) {
  float t = clamp(1.0 - (x / 17.0) * (x / 17.0), 0.0, 1.0);
  return 1.4 + 5.8 * sqrt(t);
}
float rectDist(vec2 p, vec2 c, vec2 halfSize) {
  vec2 q = abs(p - c) - halfSize;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
}
void main() {
  vec2 p = vWorld.xz;
  float e = 0.055;
  float h0 = waves(p, uTime);
  float hx = waves(p + vec2(e, 0.0), uTime);
  float hz = waves(p + vec2(0.0, e), uTime);
  vec3 n = normalize(vec3((h0 - hx) * 1.3, 0.09, (h0 - hz) * 1.3));
  vec3 viewDir = normalize(cameraPosition - vWorld);
  vec3 r = reflect(-viewDir, n);
  float ndv = max(dot(n, viewDir), 0.0);
  float fres = 0.025 + 0.9 * pow(1.0 - ndv, 3.4);

  float ry = smoothstep(-0.02, 0.62, r.y);
  vec3 sky = mix(uSkyLow, uSkyHigh, ry);
  vec3 sd = normalize(uSunDir);
  float sdot = max(dot(r, sd), 0.0);
  float glint = pow(sdot, 420.0) * 3.4 + pow(sdot, 72.0) * 0.24 + pow(sdot, 12.0) * 0.05;

  float depthMix = smoothstep(-0.55, 0.75, h0 * 0.75 + (noise2(p * 0.33 + uTime * 0.03) - 0.5) * 0.8);
  vec3 body = mix(uDeep, uMid, depthMix * 0.75);

  float shoreDist = 3.0;
  float mask = 0.0;
  if (uHasRiver > 0.5) {
    if (abs(p.x) < 13.6) { shoreDist = p.y - zEdgeOf(p.x); mask = 1.0; }
  } else {
    shoreDist = -rectDist(p, uPondCenter, vec2(0.98, 1.48));
    mask = 1.0;
  }
  float shallow = exp(-max(shoreDist, 0.0) * (uHasRiver > 0.5 ? 1.05 : 2.6));
  body = mix(body, uShallow, shallow * 0.62);

  vec3 col = mix(body, sky, clamp(fres, 0.0, 0.92));
  col += uSunColor * glint * uGlint * (0.3 + 0.7 * fres);

  // shimmering specular flecks
  float fleckSeed = hash21(floor(p * vec2(7.0, 9.0)) + floor(uTime * 1.6));
  float fleck = step(0.991, fleckSeed) * pow(sdot, 10.0) * 1.8;
  col += uSunColor * fleck * uGlint;

  if (mask > 0.5) {
    float wob = 0.09 * sin(p.x * 3.1 + uTime * 1.35) + 0.05 * sin(p.x * 6.7 - uTime * 1.9);
    if (uHasRiver < 0.5) wob = 0.05 * sin(p.y * 5.0 + uTime * 1.2);
    float foam = smoothstep(0.22, 0.0, shoreDist + wob) * step(-0.25, shoreDist);
    float foam2 = smoothstep(0.045, 0.0, abs(shoreDist - 0.4 - wob * 1.7)) * 0.32;
    col = mix(col, uFoam, clamp(foam * 0.62 + foam2 * 0.4, 0.0, 0.8) * (uHasRiver > 0.5 ? 1.0 : 0.6));
    // warm reflected glow of the city near the bank
    float gn = exp(-max(shoreDist, 0.0) * 0.4) * (0.35 + 0.65 * noise2(p * 1.5 + vec2(0.0, uTime * 0.12)));
    col += uGlowColor * gn * uShoreGlow * (uHasRiver > 0.5 ? 0.55 : 0.3);
  }

  // far water melts into horizon haze
  col = mix(col, uSkyLow, smoothstep(15.0, 34.0, length(p)) * 0.4);
  gl_FragColor = vec4(max(col, 0.0), 1.0);
}`;

export function createWaterMaterial(hasRiver) {
  return new THREE.ShaderMaterial({
    vertexShader: waterVert,
    fragmentShader: waterFrag,
    uniforms: {
      uTime: { value: 0 },
      uGlint: { value: 2.2 }, uShoreGlow: { value: 0.5 }, uHasRiver: { value: hasRiver ? 1 : 0 },
      uDeep: { value: new THREE.Color() }, uMid: { value: new THREE.Color() }, uShallow: { value: new THREE.Color() },
      uSkyLow: { value: new THREE.Color() }, uSkyHigh: { value: new THREE.Color() }, uSunColor: { value: new THREE.Color() },
      uFoam: { value: new THREE.Color() }, uGlowColor: { value: new THREE.Color('#ffb066') },
      uSunDir: { value: new THREE.Vector3(0, 0.3, 1) },
      uPondCenter: { value: new THREE.Vector2(-12.22, -7.42) },
    },
    side: THREE.DoubleSide,
  });
}

export function updateWater(uniforms, mood, sunDir, time, shoreGlow) {
  const w = mood.water;
  uniforms.uTime.value = time;
  uniforms.uDeep.value.copy(w.deep);
  uniforms.uMid.value.copy(w.mid);
  uniforms.uShallow.value.copy(w.shallow);
  uniforms.uSkyLow.value.copy(w.skyLow);
  uniforms.uSkyHigh.value.copy(w.skyHigh);
  uniforms.uSunColor.value.copy(w.sun);
  uniforms.uFoam.value.copy(w.foam);
  uniforms.uSunDir.value.copy(sunDir);
  uniforms.uGlint.value = w.glint;
  uniforms.uShoreGlow.value = shoreGlow;
}

// ───────────────────────────────── Base, table, land, streets ─────────────────────────────────

function leveeTexture() {
  const { canvas, ctx } = makeCanvas(512, 256);
  const rng = new Rng(31);
  ctx.fillStyle = '#5d4f45';
  ctx.fillRect(0, 0, 512, 256);
  const rows = 4, rowH = 256 / rows;
  for (let r = 0; r < rows; r++) {
    let x = r % 2 ? -40 : 0;
    while (x < 512) {
      const w = rng.range(52, 92);
      const b = rng.range(88, 132);
      ctx.fillStyle = `rgb(${b + 12},${b + 2},${b - 10})`;
      ctx.beginPath(); ctx.roundRect(x + 2, r * rowH + 2, w - 4, rowH - 4, 4); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,0.12)';
      ctx.fillRect(x + 3, r * rowH + rowH - 12, w - 6, 8);
      x += w;
    }
  }
  return canvasTexture(canvas, { repeat: [1, 1] });
}

export function createBase(world) {
  const { scene, mats, builder: b } = world;
  const out = {};

  // ── Walnut table & brass rim ──
  const tableTex = tableTexture();
  const tableMat = new THREE.MeshPhysicalMaterial({
    map: tableTex, roughness: 0.5, metalness: 0.04, clearcoat: 0.55, clearcoatRoughness: 0.38, color: 0xfff1dc,
  });
  const table = new THREE.Mesh(new THREE.CylinderGeometry(LAND.tableR, LAND.tableR - 0.5, 0.32, 96), tableMat);
  table.position.y = LAND.tableTop - 0.16;
  table.receiveShadow = true;
  table.name = 'table';
  scene.add(table);

  const rimMat = new THREE.MeshStandardMaterial({ color: '#b58c4f', metalness: 0.85, roughness: 0.38 });
  const rim = new THREE.Mesh(new THREE.TorusGeometry(LAND.tableR - 0.05, 0.11, 10, 140), rimMat);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = LAND.tableTop - 0.12;
  scene.add(rim);
  // decorative inlay ring on the table, just outside the water
  const inlay = new THREE.Mesh(new THREE.TorusGeometry(LAND.waterR + 0.22, 0.035, 6, 140), rimMat);
  inlay.rotation.x = Math.PI / 2;
  inlay.position.y = LAND.tableTop + 0.012;
  scene.add(inlay);

  const underMat = new THREE.MeshStandardMaterial({ color: '#2c1a13', roughness: 0.6, metalness: 0.08 });
  const apron = new THREE.Mesh(new THREE.CylinderGeometry(LAND.tableR - 0.55, LAND.tableR - 1.5, 0.9, 64), underMat);
  apron.position.y = LAND.tableTop - 0.75;
  scene.add(apron);
  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 4.6, 7.6, 40), underMat);
  pedestal.position.y = LAND.tableTop - 1.1 - 3.8;
  scene.add(pedestal);

  // Engraved brass plaque on the front rim
  const plaqueTex = signTexture('', {
    w: 1024, h: 128, radius: 10, bgGradient: ['#d9b06a', '#966c34'], border: '#f6e0a8', borderWidth: 4,
    lines: [
      { text: 'NEW ORLEANS  ·  THE CRESCENT CITY', font: '700 50px Georgia, "Times New Roman", serif', color: '#2a190c', dy: -12, spacing: 5 },
      { text: 'FOUNDED 1718   ·   LOUISIANA   ·   A MINIATURE KEEPSAKE', font: '600 20px "Helvetica Neue", Arial, sans-serif', color: '#3a2614', dy: 34, spacing: 4 },
    ],
  });
  const plaque = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 0.8), new THREE.MeshBasicMaterial({ map: plaqueTex, toneMapped: true }));
  plaque.rotation.x = -Math.PI / 2;
  plaque.position.set(0, LAND.tableTop + 0.022, LAND.tableR - 0.58);
  scene.add(plaque);

  // ── Land slab with a bayou pond cut-out ──
  const landShape = new THREE.Shape();
  const edgePts = [];
  for (let i = 0; i <= 80; i++) {
    const x = -LAND.x + (2 * LAND.x) * (i / 80);
    edgePts.push([x, zEdge(x)]);
  }
  // shape space: (x, -z)
  landShape.moveTo(edgePts[0][0], -edgePts[0][1]);
  for (let i = 1; i < edgePts.length; i++) landShape.lineTo(edgePts[i][0], -edgePts[i][1]);
  landShape.lineTo(LAND.x, -(-10.25));
  landShape.quadraticCurveTo(LAND.x, -(-LAND.zBack), LAND.x - 0.25, -LAND.zBack);
  landShape.lineTo(-LAND.x + 0.25, -LAND.zBack);
  landShape.quadraticCurveTo(-LAND.x, -LAND.zBack, -LAND.x, -(-10.25));
  landShape.closePath();

  // bayou hole
  const holeShape = roundedRectShape(-13.2, -11.24, -8.9, -5.94, 0.4);
  const holePath = new THREE.Path(holeShape.getPoints(10));
  landShape.holes.push(holePath);

  const slabGeo = new THREE.ExtrudeGeometry(landShape, { depth: 1.45, bevelEnabled: false, curveSegments: 14 });
  slabGeo.rotateX(-Math.PI / 2);
  slabGeo.translate(0, -1.45, 0);
  const grassTop = grassTexture();
  grassTop.repeat.set(0.24, 0.24);
  const topMat = new THREE.MeshStandardMaterial({ map: grassTop, roughness: 0.95, metalness: 0, color: 0xc9d6b4 });
  const levTex = leveeTexture();
  levTex.repeat.set(0.3, 0.7);
  const sideMat = new THREE.MeshStandardMaterial({ map: levTex, roughness: 0.92, metalness: 0.02, color: 0xc9b8a4 });
  const slab = new THREE.Mesh(slabGeo, [topMat, sideMat]);
  slab.receiveShadow = true;
  slab.castShadow = false;
  slab.name = 'land-slab';
  scene.add(slab);

  // ── River water: crescent ribbon between land edge and the outer circle ──
  const waterShape = new THREE.Shape();
  const rW = LAND.waterR;
  const thB = Math.atan2(zEdge(LAND.x), LAND.x);
  const thA = Math.atan2(zEdge(-LAND.x), -LAND.x);
  waterShape.moveTo(-LAND.x, -zEdge(-LAND.x));
  for (let i = 1; i <= 70; i++) {
    const x = -LAND.x + (2 * LAND.x) * (i / 70);
    waterShape.lineTo(x, -zEdge(x));
  }
  waterShape.lineTo(rW * Math.cos(thB), -rW * Math.sin(thB));
  for (let i = 1; i <= 64; i++) {
    const th = thB + (thA - thB) * (i / 64);
    waterShape.lineTo(rW * Math.cos(th), -rW * Math.sin(th));
  }
  waterShape.closePath();
  const riverGeo = new THREE.ShapeGeometry(waterShape, 24);
  riverGeo.rotateX(-Math.PI / 2);
  const riverMat = createWaterMaterial(true);
  const river = new THREE.Mesh(riverGeo, riverMat);
  river.position.y = LAND.waterY;
  river.name = 'river';
  river.receiveShadow = false;
  scene.add(river);
  out.river = river;
  out.riverMat = riverMat;

  // Bayou pond water (sits inside the land hole)
  const pondMat = createWaterMaterial(false);
  const pondGeo = new THREE.PlaneGeometry(2.3, 3.2);
  pondGeo.rotateX(-Math.PI / 2);
  const pond = new THREE.Mesh(pondGeo, pondMat);
  pond.position.set(-12.22, LAND.waterY + 0.06, -7.42);
  pond.name = 'bayou';
  scene.add(pond);
  out.pondMat = pondMat;

  // ── Streets (cobblestone) ──
  const cobble = cobbleTexture();
  const cobbleMat = new THREE.MeshStandardMaterial({ map: cobble, roughness: 0.93, metalness: 0.02, color: 0xd9cdbd });
  const streetGeos = [];
  const addStreet = (x0, x1, z0, z1) => {
    const w = x1 - x0, d = z1 - z0;
    const g = uvScalePlane(w, d, null, 1.75);
    g.translate((x0 + x1) / 2, 0.016, (z0 + z1) / 2);
    streetGeos.push(g);
  };
  addStreet(-13.45, 13.45, STREETS.decatur.z0, STREETS.decatur.z1);
  addStreet(-13.5, 13.5, STREETS.chartres.z0, STREETS.chartres.z1);
  addStreet(-13.5, 13.5, STREETS.royal.z0, STREETS.royal.z1);
  addStreet(-13.5, 13.5, STREETS.bourbon.z0, STREETS.bourbon.z1);
  addStreet(-13.5, 13.5, STREETS.esplanade.z0, STREETS.esplanade.z1);
  for (const cx of STREETS.crossX) {
    addStreet(cx - STREETS.crossW / 2, cx + STREETS.crossW / 2, -10.08, 4.9);
  }
  // tiny back lane patch on the left side behind the bayou
  addStreet(-13.5, -11.0, -10.05, -9.15);
  const streets = new THREE.Mesh(mergeGeometries(streetGeos, false), cobbleMat);
  streets.receiveShadow = true;
  streets.name = 'streets';
  scene.add(streets);

  // ── Flagstone promenade along the river ──
  const flagTex = flagstoneTexture();
  const flagMat = new THREE.MeshStandardMaterial({ map: flagTex, roughness: 0.9, metalness: 0.03, color: 0xe0d2bd });
  const promShape = new THREE.Shape();
  promShape.moveTo(-13.55, -4.9);
  promShape.lineTo(13.55, -4.9);
  for (let i = 60; i >= 0; i--) {
    const x = -13.55 + (2 * 13.55) * (i / 60);
    promShape.lineTo(x, -Math.max(4.9, zEdge(x)));
  }
  promShape.closePath();
  const promGeo = new THREE.ShapeGeometry(promShape, 12);
  // scale shape UVs from world units to texture tiles
  {
    const uv = promGeo.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 0.55, uv.getY(i) * 0.55);
  }
  promGeo.rotateX(-Math.PI / 2);
  const prom = new THREE.Mesh(promGeo, flagMat);
  prom.position.y = 0.028;
  prom.receiveShadow = true;
  prom.name = 'promenade';
  scene.add(prom);

  // green levee lip at the very front edge (thin hedge-like grass strip)
  const strip = new THREE.Mesh(uvScalePlane(27.2, 0.5, null, 3), new THREE.MeshStandardMaterial({ map: grassTexture(), roughness: 0.95, color: 0xa9c194 }));
  strip.position.set(0, 0.03, -10.27);
  strip.receiveShadow = true;
  scene.add(strip);

  // ── Raised block pads (sidewalks) ──
  const padColor = ['#b9ae9c', '#b3a793', '#bdb19c', '#ada391', '#c0b39d'];
  let pi = 0;
  const pad = (x0, x1, z0, z1) => {
    b.box('matte', padColor[pi++ % padColor.length], x1 - x0, 0.09, z1 - z0, (x0 + x1) / 2, 0.035, (z0 + z1) / 2);
  };
  pad(BLOCK.superX[0], BLOCK.superX[1], BLOCK.bandA[0], BLOCK.bandA[1]);
  for (const [z0, z1] of [BLOCK.bandB, BLOCK.bandC, BLOCK.bandD]) pad(BLOCK.superX[0], BLOCK.superX[1], z0, z1);
  for (const [x0, x1] of [BLOCK.midLeftX, BLOCK.midRightX]) {
    pad(x0, x1, BLOCK.bandA[0], BLOCK.bandA[1]);
    pad(x0, x1, BLOCK.bandB[0], BLOCK.bandB[1]);
    pad(x0, x1, BLOCK.bandC[0], BLOCK.bandC[1]);
    pad(x0, x1, BLOCK.bandD[0], BLOCK.bandD[1]);
  }
  // outer strips
  pad(BLOCK.outerLeftX[0], BLOCK.outerLeftX[1], BLOCK.bandA[0], BLOCK.bandA[1]);
  pad(BLOCK.outerLeftX[0], BLOCK.outerLeftX[1], BLOCK.outerMid[0], BLOCK.outerMid[1]);
  pad(BLOCK.outerRightX[0], BLOCK.outerRightX[1], BLOCK.bandA[0], BLOCK.bandA[1]);
  pad(BLOCK.outerRightX[0], BLOCK.outerRightX[1], BLOCK.outerMid[0], BLOCK.outerMid[1]);
  pad(BLOCK.outerRightX[0], BLOCK.outerRightX[1], BLOCK.outerBack[0], BLOCK.outerBack[1]);
  // small pad under the bayou boardwalk left-back corner? bayou hole occupies outerLeft back, no pad.

  // shared ground-cover materials & queues
  const grassTex2 = grassTexture();
  const gravelTex = gravelTexture();
  const brickTex = (() => {
    const { canvas, ctx } = makeCanvas(256, 256);
    const r = new Rng(77);
    ctx.fillStyle = '#b9a48c'; ctx.fillRect(0, 0, 256, 256);
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 5; col++) {
        const off = row % 2 ? 25 : 0;
        const b = r.range(-18, 18);
        ctx.fillStyle = `rgb(${166 + b},${92 + b * 0.6},${68 + b * 0.5})`;
        ctx.beginPath(); ctx.roundRect(col * 52 + off - 26, row * 32 + 2, 48, 28, 4); ctx.fill();
      }
    }
    return canvasTexture(canvas);
  })();
  world.groundMats = {
    grass: new THREE.MeshStandardMaterial({ map: grassTex2, roughness: 0.96, metalness: 0, color: 0xdfe8c6 }),
    gravel: new THREE.MeshStandardMaterial({ map: gravelTex, roughness: 0.95, metalness: 0, color: 0xe8dcc6 }),
    brick: new THREE.MeshStandardMaterial({ map: brickTex, roughness: 0.9, metalness: 0.02, color: 0xe0c4ac }),
  };
  world.groundQuads = { grass: [], gravel: [], brick: [] };

  // ── Streetcar tracks loop ──
  const loopPts = roundedRectLoop(0, -2.61, 10.4, 6.99, 1.75, 18);
  const trackPath = new LoopPath(loopPts, true);
  out.trackPath = trackPath;

  const cpts = trackPath.resample(0.3); // dense center points
  const railCurves = [makeOffsetCurve(cpts, 0.245), makeOffsetCurve(cpts, -0.245)];
  const railMat = new THREE.MeshStandardMaterial({ color: '#8d8780', metalness: 0.92, roughness: 0.32 });
  for (const curve of railCurves) {
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 460, 0.024, 5, true), railMat);
    tube.position.y = 0.05;
    tube.receiveShadow = true;
    scene.add(tube);
  }
  const bedGeo = ribbonGeometry(trackPath.resample(0.35), 0.68, 0.036, true);
  const bed = new THREE.Mesh(bedGeo, new THREE.MeshStandardMaterial({ color: '#6d6156', roughness: 0.95 }));
  bed.receiveShadow = true; bed.position.y = 0.004;
  scene.add(bed);

  // overhead trolley wire + poles
  const wirePts = trackPath.resample(1.2).map((p) => new THREE.Vector3(p.x, 1.74, p.z));
  const wireCurve = new THREE.CatmullRomCurve3(wirePts, true, 'catmullrom', 0.1);
  const wireMesh = new THREE.Mesh(new THREE.TubeGeometry(wireCurve, 320, 0.013, 4, true), new THREE.MeshStandardMaterial({ color: '#26221f', metalness: 0.7, roughness: 0.5 }));
  scene.add(wireMesh);
  out.wireY = 1.74;

  // poles holding the wire
  const poleMat = new THREE.MeshStandardMaterial({ color: '#28352f', metalness: 0.55, roughness: 0.55 });
  const poleGeo = new THREE.CylinderGeometry(0.035, 0.05, 1.95, 8);
  const armGeo = new THREE.BoxGeometry(0.04, 0.04, 0.9);
  const polePositions = [];
  for (const z of [-8.4, -6.0, -3.6, -1.2, 1.2, 3.3]) { polePositions.push([10.93, z]); polePositions.push([-10.93, z]); }
  for (const x of [-8.2, -5.0, -1.8, 1.4, 4.6, 7.8]) polePositions.push([x, 4.86]);
  for (const [px, pz] of polePositions) {
    const p = new THREE.Mesh(poleGeo, poleMat);
    p.position.set(px, 0.08 + 0.975, pz);
    p.castShadow = true;
    scene.add(p);
    // little arm reaching toward the wire
    const arm = new THREE.Mesh(armGeo, poleMat);
    if (Math.abs(px) > 10) {
      arm.rotation.x = Math.PI / 2;
      arm.scale.z = Math.max(0.35, Math.abs(px) - 10.4 + 0.42) / 0.9;
      arm.position.set(px - Math.sign(px) * arm.scale.z * 0.45, 1.86, pz);
    } else {
      arm.rotation.y = Math.PI / 2;
      arm.scale.z = Math.max(0.35, Math.abs(pz - 4.38) + 0.42) / 0.9;
      arm.position.set(px, 1.86, pz - Math.sign(pz - 4.38) * arm.scale.z * 0.45);
    }
    scene.add(arm);
  }

  return out;
}

/** Queue a flat ground quad (grass, gravel, brick…) to be merged later. */
export function addGroundQuad(world, key, cx, cz, w, d, y, ry = 0, tile = 2) {
  const g = new THREE.PlaneGeometry(w, d);
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) * w) / tile, (uv.getY(i) * d) / tile);
  g.rotateX(-Math.PI / 2);
  if (ry) g.rotateY(ry);
  g.translate(cx, y, cz);
  world.groundQuads[key].push(g);
}

/** Merge all queued ground quads into one mesh per material. */
export function finalizeGround(world) {
  for (const key of Object.keys(world.groundQuads)) {
    const arr = world.groundQuads[key];
    if (!arr.length) continue;
    const merged = mergeGeometries(arr, false);
    const mesh = new THREE.Mesh(merged, world.groundMats[key]);
    mesh.receiveShadow = true;
    mesh.name = 'ground:' + key;
    world.scene.add(mesh);
  }
  world.groundQuads = { grass: [], gravel: [], brick: [] };
}

/** Points around a rounded rectangle in the XZ plane. */
export function roundedRectLoop(cx, cz, halfW, halfD, r, seg = 14) {
  const pts = [];
  const xR = cx + halfW, xL = cx - halfW, zF = cz + halfD, zB = cz - halfD;
  // front edge (left -> right)
  pts.push([xL + r, zF], [xR - r, zF]);
  // front-right arc: center (xR-r, zF-r), angle pi/2 -> 0
  for (let i = 1; i <= seg; i++) { const a = Math.PI / 2 - (Math.PI / 2) * (i / seg); pts.push([xR - r + Math.cos(a) * r, zF - r + Math.sin(a) * r]); }
  // right edge down
  pts.push([xR, zB + r]);
  // back-right arc: center (xR-r, zB+r), 0 -> -pi/2
  for (let i = 1; i <= seg; i++) { const a = -(Math.PI / 2) * (i / seg); pts.push([xR - r + Math.cos(a) * r, zB + r + Math.sin(a) * r]); }
  // back edge right -> left
  pts.push([xL + r, zB]);
  // back-left arc: -pi/2 -> -pi
  for (let i = 1; i <= seg; i++) { const a = -Math.PI / 2 - (Math.PI / 2) * (i / seg); pts.push([xL + r + Math.cos(a) * r, zB + r + Math.sin(a) * r]); }
  // left edge up
  pts.push([xL, zF - r]);
  // front-left arc: pi -> pi/2
  for (let i = 1; i <= seg; i++) { const a = Math.PI - (Math.PI / 2) * (i / seg); pts.push([xL + r + Math.cos(a) * r, zF - r + Math.sin(a) * r]); }
  return pts;
}

/** Build a closed offset curve parallel to a centre polyline. */
export function makeOffsetCurve(pts, offset, y = 0) {
  const out = [];
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const a = pts[(i - 1 + n) % n], c = pts[(i + 1) % n];
    const dx = c.x - a.x, dz = c.z - a.z;
    const len = Math.hypot(dx, dz) || 1;
    const sx = -dz / len, sz = dx / len;
    out.push(new THREE.Vector3(pts[i].x + sx * offset, y, pts[i].z + sz * offset));
  }
  return new THREE.CatmullRomCurve3(out, true, 'catmullrom', 0.2);
}
