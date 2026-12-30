import * as THREE from 'three';
import { rand, shoreZ, TIER_HEIGHTS, TIER_OFFSETS, addBox, addCyl, addSphere } from './utils.js';

// -----------------------------------------------------------------------------
// Animated Jialing River water (procedural shader)
// -----------------------------------------------------------------------------
const WATER_VERT = /* glsl */`
uniform float uTime;
varying vec3 vWorld;
varying vec2 vUv;
void main() {
  vUv = uv;
  vec3 p = position;
  vec4 wp = modelMatrix * vec4(p, 1.0);
  float w = sin(wp.x * 0.55 + uTime * 1.15) * 0.045
          + sin(wp.z * 0.72 - uTime * 0.85 + wp.x * 0.22) * 0.035
          + sin((wp.x + wp.z) * 1.4 + uTime * 2.1) * 0.015;
  wp.y += w;
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const WATER_FRAG = /* glsl */`
uniform float uTime, uNight, uFogDensity, uSunGlow;
uniform vec3 uFogColor, uSunColor, uSunDir;
varying vec3 vWorld;
varying vec2 vUv;

float shoreZ(float x) {
  float z = 11.4 + 2.2 * sin(x * 0.075 + 0.4) + 1.05 * sin(x * 0.19);
  if (x > 23.0) z -= pow((x - 23.0) / 23.0, 1.35) * 16.0;
  if (x < -34.0) z -= pow((-34.0 - x) / 12.0, 1.5) * 4.0;
  return z;
}

float wave(vec2 p, float t) {
  float a = sin(p.x * 2.3 + t * 1.7) * cos(p.y * 1.1 - t * 0.9);
  float b = sin(p.y * 3.1 - t * 1.35 + p.x * 0.7);
  float c = sin((p.x * 1.6 - p.y * 2.2) * 1.7 + t * 2.3);
  return (a * 0.42 + b * 0.34 + c * 0.24);
}

void main() {
  float sz = shoreZ(vWorld.x);
  float dist = vWorld.z - sz;
  if (dist < -0.02) discard;

  vec2 p = vWorld.xz;
  float t = uTime;
  float h1 = wave(p, t);
  float h2 = wave(p * 2.1 + vec2(4.7, -2.3), t * 1.35);
  vec3 N = normalize(vec3(
    (wave(p + vec2(0.12, 0.0), t) - h1) * 2.2 + (wave(p * 2.1 + vec2(4.82, -2.3), t * 1.35) - h2) * 1.4,
    1.0,
    (wave(p + vec2(0.0, 0.12), t) - h1) * 2.2 + (wave(p * 2.1 + vec2(4.7, -2.18), t * 1.35) - h2) * 1.4
  ));

  vec3 V = normalize(cameraPosition - vWorld);
  float fres = pow(1.0 - max(dot(N, V), 0.0), 3.0);
  vec3 deep = mix(vec3(0.055, 0.115, 0.165), vec3(0.03, 0.06, 0.11), uNight);
  vec3 skyCol = mix(vec3(0.45, 0.62, 0.78), vec3(0.10, 0.16, 0.30), uNight);
  vec3 col = mix(deep, skyCol, clamp(fres * 0.85 + 0.08, 0.0, 1.0));

  // sun / moon glint
  vec3 L = normalize(uSunDir);
  vec3 H = normalize(L + V);
  float spec = pow(max(dot(N, H), 0.0), 90.0);
  col += uSunColor * spec * (0.9 + uSunGlow * 0.6);
  float shimmer = pow(max(0.0, sin(p.x * 2.2 + h1 * 3.0 + t * 1.4) * sin(p.y * 1.6 - t * 1.1)), 6.0);
  col += uSunColor * shimmer * 0.10 * (1.0 - uNight * 0.4);

  // City light reflections shimmering off the shoreline (Hongyadong gold + neon)
  float shoreBand = exp(-dist * 0.20);
  float wobble = sin(t * 1.8 + p.y * 1.3) * 0.35 + h1 * 0.5;
  float streak = pow(max(0.0, sin(p.x * 1.85 + wobble * 2.0)), 5.0);
  float hongya = smoothstep(-10.0, -3.0, p.x) * (1.0 - smoothstep(15.0, 24.0, p.x));
  col += vec3(1.0, 0.52, 0.16) * hongya * shoreBand * (0.28 + streak * 1.15) * uNight * 1.35;
  // Bridge lights reflected around z ~ 23
  float bridgeBand = exp(-abs(p.y - 23.0) * 0.42);
  float bStreak = pow(max(0.0, sin(p.x * 0.9 + wobble * 3.0)), 8.0);
  col += mix(vec3(1.0, 0.72, 0.34), vec3(0.35, 0.8, 1.0), step(0.5, fract(p.x * 0.07)))
         * bridgeBand * (0.12 + bStreak * 0.5) * uNight * 0.9;
  // General neon shimmer
  col += vec3(0.9, 0.35, 0.55) * streak * shoreBand * uNight * 0.12;

  // gentle foam along stone quay
  float foam = smoothstep(0.75, 0.0, dist) * (0.45 + 0.55 * abs(h1));
  col = mix(col, vec3(0.65, 0.72, 0.76), foam * 0.42);

  // distance fog
  float d = length(cameraPosition - vWorld);
  float fogF = 1.0 - exp(-uFogDensity * uFogDensity * d * d);
  col = mix(col, uFogColor, clamp(fogF, 0.0, 1.0));

  gl_FragColor = vec4(col, 1.0);
}
`;

export function createWater(ctx) {
  const uniforms = {
    uTime: { value: 0 },
    uNight: { value: 0.92 },
    uFogColor: { value: new THREE.Color('#3c4160') },
    uFogDensity: { value: 0.0098 },
    uSunColor: { value: new THREE.Color('#ff9b60') },
    uSunDir: { value: new THREE.Vector3(-0.6, 0.18, -0.6).normalize() },
    uSunGlow: { value: 0.9 },
  };
  ctx.waterUniforms = uniforms;
  const geo = new THREE.PlaneGeometry(92, 52, 130, 74);
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, 0.85, 8); // z in [-18, 34]
  const mesh = new THREE.Mesh(geo, new THREE.ShaderMaterial({
    vertexShader: WATER_VERT, fragmentShader: WATER_FRAG, uniforms, side: THREE.DoubleSide,
  }));
  mesh.receiveShadow = false;
  mesh.userData.dynamic = true;
  ctx.scene.add(mesh);
  return mesh;
}

// -----------------------------------------------------------------------------
// Ribbon strip following the shoreline
// -----------------------------------------------------------------------------
function makeRibbon(x0, x1, offset, halfWidth, y, material, steps = 90) {
  const pos = [], uv = [], idx = [];
  for (let i = 0; i <= steps; i++) {
    const x = x0 + (x1 - x0) * i / steps;
    const z = shoreZ(x) - offset;
    pos.push(x, y, z - halfWidth, x, y, z + halfWidth);
    uv.push(i / steps * 10, 0, i / steps * 10, 1);
    if (i < steps) {
      const a = i * 2;
      idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, material);
  m.receiveShadow = true;
  return m;
}

function makeQuayWall(x0, x1, offset, yTop, yBot, material, steps = 90) {
  const pos = [], uv = [], idx = [];
  for (let i = 0; i <= steps; i++) {
    const x = x0 + (x1 - x0) * i / steps;
    const z = shoreZ(x) - offset;
    pos.push(x, yBot, z, x, yTop, z);
    uv.push(i / steps * 18, 0, i / steps * 18, 1);
    if (i < steps) {
      const a = i * 2;
      idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, material);
  m.receiveShadow = true; m.castShadow = true;
  return m;
}

function tierFrontZ(x, k) {
  const off = TIER_OFFSETS[k];
  // Organic, non-parallel cliff edges so the mountain reads as rugged rock, not a ziggurat
  const wobble = Math.sin(x * 0.13 + k * 1.7) * 0.62 + Math.sin(x * 0.31 + k * 2.3) * 0.28
               + Math.sin(x * 0.83 + k) * 0.12;
  return shoreZ(x) - off + wobble;
}

function tierShape(k) {
  const s = new THREE.Shape();
  for (let x = -46; x <= 46; x += 1.5) {
    const z = tierFrontZ(x, k);
    if (x === -46) s.moveTo(x, -z); else s.lineTo(x, -z);
  }
  s.lineTo(46, 34); s.lineTo(-46, 34); s.closePath();
  return s;
}

function makeStairFlight(parent, M, x0, z0, y0, x1, z1, y1, width = 1.6, withLanterns = true) {
  const steps = Math.max(6, Math.ceil(Math.abs(y1 - y0) / 0.28));
  const dx = (x1 - x0) / steps, dz = (z1 - z0) / steps, dy = (y1 - y0) / steps;
  const stepD = Math.hypot(dx, dz) * 1.25;
  const yaw = Math.atan2(dx, dz);
  for (let i = 0; i < steps; i++) {
    const sx = x0 + dx * (i + 0.5), sz = z0 + dz * (i + 0.5), sy = y0 + dy * (i + 0.5);
    addBox(parent, width, Math.abs(dy) + 0.12, stepD, M.steps, sx, sy, sz, { rot: [0, yaw, 0], cast: false });
  }
  // side stone parapets
  const len = Math.hypot(x1 - x0, z1 - z0);
  const pitch = Math.atan2(y1 - y0, len);
  for (const side of [-1, 1]) {
    const ox = Math.cos(yaw) * side * (width * 0.5 + 0.12);
    const oz = -Math.sin(yaw) * side * (width * 0.5 + 0.12);
    const rail = addBox(parent, 0.22, 0.42, len, M.retaining,
      (x0 + x1) / 2 + ox, (y0 + y1) / 2 + 0.36, (z0 + z1) / 2 + oz,
      { rot: [-pitch, yaw, 0] });
    rail.castShadow = false;
  }
  if (withLanterns) {
    for (let i = 1; i <= 3; i++) {
      const t = i / 4;
      const lx = x0 + (x1 - x0) * t + width * 0.6;
      const lz = z0 + (z1 - z0) * t;
      const ly = y0 + (y1 - y0) * t;
      addCyl(parent, 0.035, 0.045, 1.2, M.iron, lx, ly + 0.6, lz, 6, { cast: false });
      addSphere(parent, 0.15, M.lantern, lx, ly + 1.25, lz, 8);
    }
  }
}

export function createTerrain(ctx) {
  const { scene, M } = ctx;
  const group = new THREE.Group();
  scene.add(group);
  ctx.terrainGroup = group;

  // Soft ground shadow / stage disc under the floating diorama
  const stage = new THREE.Mesh(
    new THREE.CircleGeometry(78, 64),
    new THREE.MeshBasicMaterial({ color: '#050912', transparent: true, opacity: 0.55, depthWrite: false })
  );
  stage.rotation.x = -Math.PI / 2;
  stage.position.y = -3.15;
  group.add(stage);

  // Carved display plinth
  addBox(group, 92.8, 3.0, 68.8, M.plinth, 0, -1.5, 0, { cast: true });
  addBox(group, 93.3, 0.16, 69.3, M.plinthEdge, 0, -0.05, 0, { cast: false });
  addBox(group, 93.6, 0.14, 69.6, M.brass, 0, -2.86, 0, { cast: false });
  // Brass corner studs
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    addBox(group, 0.6, 2.4, 0.6, M.brass, sx * 46.0, -1.5, sz * 34.0, { cast: false });
  }
  // Nameplate on the front of the plinth
  addBox(group, 14.4, 2.5, 0.16, M.brass, 0, -1.5, 34.46, { cast: false });
  const plaque = new THREE.Mesh(new THREE.PlaneGeometry(13.8, 2.25), M.plaque);
  plaque.position.set(0, -1.5, 34.56);
  group.add(plaque);

  // River bed
  addBox(group, 91.5, 0.22, 67.5, M.riverBed, 0, 0.07, 0, { cast: false });

  // Six stepped mountain terraces (the vertical 8D city)
  for (let k = 0; k < TIER_HEIGHTS.length; k++) {
    const shape = tierShape(k);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: TIER_HEIGHTS[k], bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 1, curveSegments: 2,
    });
    geo.rotateX(-Math.PI / 2);
    const topMat = k === 0 ? M.terraceWarm : (k % 2 ? M.terrace : M.pavement);
    const sideMat = k < 2 ? M.cliffDark : M.retaining;
    const mesh = new THREE.Mesh(geo, [topMat, sideMat]);
    mesh.castShadow = true; mesh.receiveShadow = true;
    group.add(mesh);

    // Rugged rock strata & vertical buttresses along the cliff front
    const low = k === 0 ? 0.4 : TIER_HEIGHTS[k - 1];
    const tierH = TIER_HEIGHTS[k] - low;
    const bands = Math.max(1, Math.floor(tierH / 1.8));
    for (let b = 0; b < bands; b++) {
      const y = low + (b + 0.5) * tierH / bands;
      const segs = 22;
      for (let i = 0; i < segs; i++) {
        if (rand() < 0.68) continue;
        const x0 = -45 + i * 90 / segs, x1 = x0 + 90 / segs;
        const xm = (x0 + x1) / 2;
        const z = tierFrontZ(xm, k);
        const dx = x1 - x0, dz = tierFrontZ(x1, k) - tierFrontZ(x0, k);
        const len = Math.hypot(dx, dz) * rand(0.7, 1.2);
        const rot = -Math.atan2(dz, dx);
        addBox(group, len, rand(0.1, 0.24), rand(0.16, 0.36),
          b % 2 ? M.cliffDark : M.cliff, xm, y, z + 0.07, { rot: [0, rot, 0], cast: false });
      }
    }
    for (let i = 0; i < 18; i++) {
      const x = -44 + i * 5.0 + rand(-1.4, 1.4);
      const z = tierFrontZ(x, k) + 0.14;
      const rot = -Math.atan2(tierFrontZ(x + 1, k) - tierFrontZ(x - 1, k), 2);
      addBox(group, rand(0.45, 1.2), tierH * rand(0.7, 1.0), rand(0.25, 0.65),
        rand() > 0.5 ? M.cliff : M.cliffDark, x, low + tierH / 2, z, { rot: [0, rot, 0], cast: false });
    }
    // Cliffside lanterns & small glowing niches carved into the retaining walls
    if (k >= 1) {
      for (let i = 0; i < 12; i++) {
        const x = -40 + i * 7.0 + rand(-1, 1);
        if (x > -8 && x < 17 && k <= 2) continue; // keep Hongyadong face clear
        const z = tierFrontZ(x, k) + 0.3;
        const y = low + rand(0.8, tierH - 0.6);
        const rot = -Math.atan2(tierFrontZ(x + 1, k) - tierFrontZ(x - 1, k), 2);
        addBox(group, 0.95, 1.1, 0.14, M.darkMetal, x, y, z, { rot: [0, rot, 0], cast: false });
        addBox(group, 0.65, 0.72, 0.08, rand() > 0.4 ? M.windowWarm : M.windowAmber,
          x, y, z + 0.08, { rot: [0, rot, 0], cast: false });
        addSphere(group, 0.13, M.lantern, x + 0.7, y + 0.55, z + 0.35, 6);
      }
    }
  }

  // Quay wall, promenade & Binjiang road
  group.add(makeQuayWall(-45, 42, 0.15, 2.6, 0.25, M.retaining));
  group.add(makeRibbon(-45, 42, 1.0, 1.0, 2.64, M.terraceWarm));
  group.add(makeRibbon(-44, 40, 0.75, 0.55, 2.70, M.asphalt));
  // riverfront stone parapet & lamps
  let lampIdx = 0;
  for (let x = -43; x <= 40; x += 2.2) {
    const z = shoreZ(x) - 0.28;
    addBox(group, 2.25, 0.52, 0.24, M.retaining, x, 2.88, z, { rot: [0, -Math.atan2(shoreZ(x + 1) - shoreZ(x - 1), 2), 0], cast: false });
    if (lampIdx++ % 3 === 0) {
      addCyl(group, 0.055, 0.075, 2.3, M.iron, x, 3.85, shoreZ(x) - 1.1, 6, { cast: false });
      addSphere(group, 0.19, M.lampGlow, x, 5.05, shoreZ(x) - 1.1, 8);
    }
  }
  // flood water marks on quay
  addBox(group, 90, 0.09, 0.06, M.cliffDark, 0, 1.55, 14, { cast: false });

  // Middle & upper terrace roads
  group.add(makeRibbon(-42, 27, 6.4, 1.15, TIER_HEIGHTS[2] + 0.07, M.asphaltDark, 70));
  group.add(makeRibbon(-42, 20, 18.2, 1.15, TIER_HEIGHTS[4] + 0.07, M.asphaltDark, 60));
  // lane dashes
  for (let x = -40; x < 25; x += 3.4) {
    const z2 = shoreZ(x) - 6.4, z4 = shoreZ(x) - 18.2;
    const rot2 = -Math.atan2(shoreZ(x + 0.6) - shoreZ(x - 0.6), 1.2);
    addBox(group, 1.4, 0.02, 0.09, M.roadLine, x, TIER_HEIGHTS[2] + 0.09, z2, { rot: [0, rot2, 0], cast: false });
    if (x < 18) addBox(group, 1.4, 0.02, 0.09, M.roadLine, x, TIER_HEIGHTS[4] + 0.09, z4, { rot: [0, rot2, 0], cast: false });
  }

  // Scenic staircases connecting every level (Shibati + neighborhood steps)
  const addTierStairs = (x, k, width = 1.5, lanterns = true, dx = 0) => {
    const zEdge = shoreZ(x) - TIER_OFFSETS[k + 1];
    makeStairFlight(group, M, x, zEdge + 0.9, TIER_HEIGHTS[k] + 0.06,
      x + dx, zEdge - 1.2, TIER_HEIGHTS[k + 1] + 0.06, width, lanterns);
  };
  for (let k = 0; k < 5; k++) addTierStairs(-11 + Math.sin(k * 1.3) * 1.2, k, 1.7, true, 1.2); // Shibati
  addTierStairs(-30, 0, 1.3, false); addTierStairs(-30, 2, 1.3, false);
  addTierStairs(19, 0, 1.4, true); addTierStairs(14, 1, 1.4, false); addTierStairs(14, 2, 1.4, true);
  addTierStairs(-2, 3, 1.4, true); addTierStairs(22, 4, 1.3, false);

  // River rocks, boulders & mossy ledges
  const rockGeo = new THREE.DodecahedronGeometry(1, 0);
  const rockMats = [M.cliff, M.cliffDark, M.retaining];
  for (let i = 0; i < 130; i++) {
    const x = rand(-44, 44);
    const nearShore = rand() < 0.65;
    const z = nearShore ? shoreZ(x) + rand(-0.5, 2.4) : shoreZ(x) - rand(1, 22);
    const y = nearShore ? rand(0.5, 1.5) : rand(2.4, 16.5);
    const m = new THREE.Mesh(rockGeo, rockMats[i % 3]);
    const sc = rand(0.35, 1.5);
    m.scale.set(sc * rand(0.8, 1.5), sc * rand(0.5, 1.0), sc * rand(0.8, 1.3));
    m.position.set(x, y, z);
    m.rotation.set(rand(0, 3), rand(0, 3), rand(0, 3));
    m.castShadow = true; m.receiveShadow = true;
    group.add(m);
  }
  // mossy patches on cliff faces
  for (let i = 0; i < 70; i++) {
    const x = rand(-42, 40);
    const k = Math.floor(rand(0, 5));
    const z = shoreZ(x) - TIER_OFFSETS[k] + 0.18;
    const y = rand(k === 0 ? 0.6 : TIER_HEIGHTS[k - 1], TIER_HEIGHTS[k]);
    addSphere(group, rand(0.3, 0.9), rand() > 0.5 ? M.leaf1 : M.leaf3, x, y, z, 6)
      .scale.set(1.4, 0.5, 0.5);
  }
  return group;
}
