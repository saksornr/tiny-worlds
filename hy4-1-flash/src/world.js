import * as THREE from 'three';
import { WATER_Y, TRAY, groundHeight } from './terrain.js';
import { fbm, clamp, lerp, smoothstep, setShadow, glowTexture, makeCanvas, canvasTexture } from './utils.js';
import { groundTexture, woodTexture, stoneTexture, nameplateTexture } from './textures.js';

export const WORLD_BOUNDS = { halfX: 12.2, halfZ: 10.2 };

/** Encode terrain height into a DataTexture for water depth & shoreline foam. */
function makeHeightTexture(nx = 192, nz = 160) {
  const data = new Uint8Array(nx * nz * 4);
  for (let j = 0; j < nz; j++) {
    for (let i = 0; i < nx; i++) {
      const x = (i / (nx - 1) * 2 - 1) * TRAY.halfX;
      const z = (j / (nz - 1) * 2 - 1) * TRAY.halfZ;
      const h = groundHeight(x, z);
      const e = Math.round(clamp((h + 3) / 6, 0, 1) * 255);
      const k = (j * nx + i) * 4;
      data[k] = data[k + 1] = data[k + 2] = e;
      data[k + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(data, nx, nz, THREE.RGBAFormat);
  tex.minFilter = tex.magFilter = THREE.LinearFilter;
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

export function buildTerrain() {
  const nx = 180, nz = 150;
  const positions = [], uvs = [], colors = [], indices = [];
  const c = new THREE.Color();
  const sand = new THREE.Color(0xb9aa8b);
  const mossDark = new THREE.Color(0x4c6b47);
  const mossLight = new THREE.Color(0x829a63);
  const rock = new THREE.Color(0x8a8a7e);
  const bed = new THREE.Color(0x3b4d47);

  for (let j = 0; j <= nz; j++) {
    const z = (j / nz * 2 - 1) * TRAY.halfZ;
    for (let i = 0; i <= nx; i++) {
      const x = (i / nx * 2 - 1) * TRAY.halfX;
      const h = groundHeight(x, z);
      positions.push(x, h, z);
      uvs.push(i / nx, j / nz);

      const n = fbm(x * 0.75 + 11, z * 0.75 + 4, 3);
      const hL = groundHeight(x - 0.15, z), hR = groundHeight(x + 0.15, z);
      const hD = groundHeight(x, z - 0.15), hU = groundHeight(x, z + 0.15);
      const slope = Math.hypot(hR - hL, hU - hD) / 0.3;

      if (h < -0.05) {
        c.copy(bed).lerp(sand, smoothstep(-0.55, -0.02, h) * 0.45);
        c.multiplyScalar(0.85 + n * 0.3);
      } else if (h < 0.16) {
        c.copy(sand).lerp(mossDark, smoothstep(0.02, 0.18, h));
        c.multiplyScalar(0.92 + n * 0.18);
      } else {
        c.copy(mossDark).lerp(mossLight, clamp(n * 1.25 - 0.1, 0, 1));
        c.lerp(rock, smoothstep(0.45, 1.35, slope) * 0.72);
        c.multiplyScalar(0.88 + 0.24 * smoothstep(0.1, 1.5, h));
      }
      colors.push(c.r, c.g, c.b);
    }
  }
  const stride = nx + 1;
  for (let j = 0; j < nz; j++) {
    for (let i = 0; i < nx; i++) {
      const a = j * stride + i, b = a + stride;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();

  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    map: groundTexture(),
    roughness: 0.96,
    metalness: 0.0,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  mesh.castShadow = true;
  return mesh;
}

export function buildWater() {
  const heightMap = makeHeightTexture();
  const geo = new THREE.PlaneGeometry(TRAY.halfX * 2, TRAY.halfZ * 2, 1, 1);
  geo.rotateX(-Math.PI / 2);

  const uniforms = {
    uTime: { value: 0 },
    uHeightMap: { value: heightMap },
    uBounds: { value: new THREE.Vector2(TRAY.halfX, TRAY.halfZ) },
    uWaterY: { value: WATER_Y },
    uShallow: { value: new THREE.Color(0x63b4a3) },
    uDeep: { value: new THREE.Color(0x1b5764) },
    uSkyTop: { value: new THREE.Color(0x7fa6c4) },
    uSkyHorizon: { value: new THREE.Color(0xf2c59b) },
    uSunDir: { value: new THREE.Vector3(0.5, 0.4, 0.7).normalize() },
    uSunColor: { value: new THREE.Color(0xffd29a) },
    uNight: { value: 0 },
    uLanternGlow: { value: 0.4 },
  };

  const mat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    vertexShader: /* glsl */`
      varying vec3 vWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */`
      uniform float uTime, uWaterY, uNight, uLanternGlow;
      uniform vec2 uBounds;
      uniform sampler2D uHeightMap;
      uniform vec3 uShallow, uDeep, uSkyTop, uSkyHorizon, uSunDir, uSunColor;
      varying vec3 vWorld;

      void main() {
        vec2 uv = vec2((vWorld.x / uBounds.x) * 0.5 + 0.5, (vWorld.z / uBounds.y) * 0.5 + 0.5);
        float bed = texture2D(uHeightMap, uv).r * 6.0 - 3.0;
        float depth = clamp(uWaterY - bed, 0.0, 2.6);
        if (depth < -0.005) discard;

        vec2 p = vWorld.xz;
        float t = uTime;
        float a = sin(p.x * 3.1 + t * 1.25) * 0.55 + sin(p.y * 2.7 - t * 1.05) * 0.45;
        float b = sin((p.x * 0.8 + p.y * 1.1) * 4.4 + t * 1.65) * 0.22;
        float dx = cos(p.x * 3.1 + t * 1.25) * 3.1 * 0.55
                 + cos((p.x * 0.8 + p.y * 1.1) * 4.4 + t * 1.65) * 4.4 * 0.8 * 0.22;
        float dz = -cos(p.y * 2.7 - t * 1.05) * 2.7 * 0.45
                 + cos((p.x * 0.8 + p.y * 1.1) * 4.4 + t * 1.65) * 4.4 * 1.1 * 0.22;
        vec3 N = normalize(vec3(-dx * 0.014, 1.0, -dz * 0.014));
        vec3 V = normalize(cameraPosition - vWorld);
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.2);

        float dMix = smoothstep(0.03, 1.35, depth);
        vec3 col = mix(uShallow, uDeep, dMix);
        // fine caustic wavelets near the shore only
        float caust = pow(max(0.0, sin(p.x * 9.0 + t * 1.4 + b * 4.0) * sin(p.y * 8.2 - t * 1.1)), 8.0);
        col += vec3(0.42, 0.58, 0.50) * caust * (1.0 - dMix) * 0.14 * (1.0 - uNight * 0.75);
        // silky ripple streaks
        float ripple = pow(max(0.0, sin((p.x * 1.4 - p.y * 2.1) * 5.0 + t * 1.2)), 14.0);
        col += vec3(0.18, 0.26, 0.25) * ripple * 0.16;
        // sky reflection
        vec3 skyRefl = mix(uSkyHorizon, uSkyTop, clamp(N.y * 0.6 + 0.2, 0.0, 1.0));
        col = mix(col, skyRefl, fresnel * 0.58);
        // sun / moon glint
        vec3 H = normalize(uSunDir + V);
        float spec = pow(max(dot(N, H), 0.0), 110.0);
        col += uSunColor * spec * 1.05;
        // gentle lantern shimmer on water at dusk/night
        float lanternShimmer = pow(max(0.0, sin(p.x * 6.5 + t * 2.1) * sin(p.y * 5.8 - t * 1.7)), 8.0);
        col += vec3(1.0, 0.55, 0.22) * lanternShimmer * uLanternGlow * 0.22;
        // delicate shoreline foam
        float foam = (1.0 - smoothstep(0.01, 0.085, depth)) * smoothstep(-0.01, 0.015, depth);
        col = mix(col, vec3(0.86, 0.93, 0.86), foam * 0.34);
        // wave crest subtle highlight
        col += vec3(0.10, 0.14, 0.13) * (a + b) * 0.10;

        float alpha = mix(0.40, 0.74, dMix) + fresnel * 0.16;
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.92));
      }
    `,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = WATER_Y;
  mesh.renderOrder = 3;
  return { mesh, uniforms };
}

export function buildTray() {
  const group = new THREE.Group();
  const wood = new THREE.MeshStandardMaterial({
    map: woodTexture('#4a2a1e', '#2b1710'),
    roughness: 0.62,
    metalness: 0.05,
  });
  const rimWood = new THREE.MeshStandardMaterial({
    map: woodTexture('#5c3624', '#341c13'),
    roughness: 0.55,
    metalness: 0.08,
  });
  const brass = new THREE.MeshStandardMaterial({ color: 0xc49b52, roughness: 0.35, metalness: 0.78 });

  const hx = TRAY.halfX + 0.55, hz = TRAY.halfZ + 0.55;
  // Tray floor / body
  const body = new THREE.Mesh(new THREE.BoxGeometry(hx * 2, 1.0, hz * 2), wood);
  body.position.y = -0.92;
  setShadow(body);
  group.add(body);

  // Four raised rim rails (beveled with extra trim)
  const railH = 0.42, railW = 0.44;
  const north = new THREE.Mesh(new THREE.BoxGeometry(hx * 2, railH, railW), rimWood);
  north.position.set(0, -0.22, -hz + railW / 2);
  const south = north.clone(); south.position.z = hz - railW / 2;
  const west = new THREE.Mesh(new THREE.BoxGeometry(railW, railH, hz * 2 - railW * 2), rimWood);
  west.position.set(-hx + railW / 2, -0.22, 0);
  const east = west.clone(); east.position.x = hx - railW / 2;
  [north, south, west, east].forEach(m => { setShadow(m); group.add(m); });

  // Gold inlay line along top of rim
  const trimMat = brass;
  const tN = new THREE.Mesh(new THREE.BoxGeometry(hx * 2 - 0.1, 0.03, 0.035), trimMat);
  tN.position.set(0, -0.005, -hz + railW / 2);
  const tS = tN.clone(); tS.position.z = hz - railW / 2;
  const tW = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.03, hz * 2 - railW), trimMat);
  tW.position.set(-hx + railW / 2, -0.005, 0);
  const tE = tW.clone(); tE.position.x = hx - railW / 2;
  group.add(tN, tS, tW, tE);

  // Corner brass brackets
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const c = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.48, 0.55), brass);
    c.position.set(sx * (hx - 0.28), -0.2, sz * (hz - 0.28));
    setShadow(c);
    group.add(c);
    const stud = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), brass);
    stud.position.set(sx * (hx - 0.28), 0.05, sz * (hz - 0.28));
    group.add(stud);
  }

  // Carved feet
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.6, 0.42, 8), wood);
    foot.position.set(sx * (hx - 1.1), -1.62, sz * (hz - 1.0));
    setShadow(foot);
    group.add(foot);
  }

  // Front nameplate
  const plate = new THREE.Mesh(
    new THREE.PlaneGeometry(8.4, 1.05),
    new THREE.MeshStandardMaterial({ map: nameplateTexture(), roughness: 0.45, metalness: 0.25 })
  );
  plate.position.set(0, -0.85, hz + 0.012);
  group.add(plate);
  const plateFrame = new THREE.Mesh(new THREE.BoxGeometry(8.7, 1.25, 0.04), brass);
  plateFrame.position.set(0, -0.85, hz - 0.01);
  group.add(plateFrame);

  // Dark table surface beneath the whole diorama for grounding
  const table = new THREE.Mesh(
    new THREE.CylinderGeometry(34, 34, 0.2, 64),
    new THREE.MeshStandardMaterial({ color: 0x1b1716, roughness: 0.86 })
  );
  table.position.y = -1.92;
  table.receiveShadow = true;
  group.add(table);

  return group;
}

export function buildSky() {
  const uniforms = {
    uTop: { value: new THREE.Color(0x4b6d9a) },
    uHorizon: { value: new THREE.Color(0xf0bb8d) },
    uBottom: { value: new THREE.Color(0x2a2430) },
    uStars: { value: 0 },
    uTime: { value: 0 },
    uMoon: { value: new THREE.Vector3(0.45, 0.6, -0.6).normalize() },
  };
  const geo = new THREE.SphereGeometry(110, 32, 24);
  const mat = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.BackSide,
    depthWrite: false,
    vertexShader: /* glsl */`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */`
      uniform vec3 uTop, uHorizon, uBottom, uMoon;
      uniform float uStars, uTime;
      varying vec3 vDir;
      float hash(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
      void main() {
        float y = vDir.y;
        vec3 col = y > 0.0
          ? mix(uHorizon, uTop, pow(clamp(y, 0.0, 1.0), 0.55))
          : mix(uHorizon, uBottom, pow(clamp(-y, 0.0, 1.0), 0.6));
        if (uStars > 0.01 && y > -0.05) {
          vec3 cell = floor(vDir * 260.0);
          float h = hash(cell);
          if (h > 0.9965) {
            float tw = 0.65 + 0.35 * sin(uTime * 2.0 + h * 100.0);
            col += vec3(0.95, 0.96, 1.0) * uStars * tw * smoothstep(-0.05, 0.2, y);
          }
        }
        // soft moon halo
        float m = max(dot(normalize(vDir), normalize(uMoon)), 0.0);
        col += vec3(0.65, 0.72, 0.9) * pow(m, 220.0) * uStars * 0.8;
        col += vec3(0.3, 0.35, 0.5) * pow(m, 12.0) * uStars * 0.12;
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.renderOrder = -10;
  return { mesh, uniforms };
}

/** Soft billowing clouds drifting around the diorama. */
export function buildClouds() {
  const group = new THREE.Group();
  const tex = glowTexture();
  const puffs = [];
  const rnd = (n) => ((Math.sin(n * 127.1 + 311.7) * 43758.5453) % 1 + 1) % 1;
  for (let i = 0; i < 16; i++) {
    const cloud = new THREE.Group();
    const nPuffs = 4 + Math.floor(rnd(i * 3 + 1) * 4);
    for (let j = 0; j < nPuffs; j++) {
      const s = 2.6 + rnd(i * 17 + j * 7) * 3.4;
      const mat = new THREE.SpriteMaterial({
        map: tex,
        color: 0xffe8d0,
        transparent: true,
        opacity: 0.13 + rnd(i + j * 5) * 0.08,
        depthWrite: false,
      });
      const sp = new THREE.Sprite(mat);
      sp.position.set((j - nPuffs / 2) * 1.7, (rnd(i * 9 + j) - 0.5) * 0.8, (rnd(i * 11 + j) - 0.5) * 1.2);
      sp.scale.set(s * 1.4, s * 0.62, 1);
      sp.userData.baseOpacity = mat.opacity;
      cloud.add(sp);
    }
    const angle = (i / 16) * Math.PI * 2 + rnd(i * 5) * 0.3;
    const radius = 16 + rnd(i * 13) * 11;
    cloud.position.set(Math.cos(angle) * radius, 1.5 + rnd(i * 19) * 6.5, Math.sin(angle) * radius);
    cloud.userData = { speed: 0.08 + rnd(i * 23) * 0.12, baseAngle: angle, radius, baseY: cloud.position.y };
    group.add(cloud);
    puffs.push(cloud);
  }
  return { group, clouds: puffs };
}

/** Low-lying mist ribbons floating around the tray base. */
export function buildMist() {
  const group = new THREE.Group();
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 10, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,250,242,0.5)');
  g.addColorStop(0.5, 'rgba(230,235,240,0.18)');
  g.addColorStop(1, 'rgba(230,235,240,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = canvasTexture(c);
  const sprites = [];
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2;
    const r = 11 + (i % 4) * 1.5;
    const mat = new THREE.SpriteMaterial({
      map: tex, color: 0xe6edf0, transparent: true, opacity: 0.2,
      depthWrite: false,
    });
    const sp = new THREE.Sprite(mat);
    sp.position.set(Math.cos(a) * r, -0.55 + (i % 3) * 0.25, Math.sin(a) * r * 0.85);
    sp.scale.set(7 + (i % 3) * 2, 2.6, 1);
    sp.userData = { angle: a, radius: r, phase: i * 0.7, baseOpacity: 0.2 };
    sprites.push(sp);
    group.add(sp);
  }
  return { group, sprites };
}

/** Stone stepping paths following the landscape. */
export function buildPaths() {
  const group = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({
    map: stoneTexture('#c8c2b3', '#8d877b'),
    roughness: 0.92,
  });
  const darkStone = new THREE.MeshStandardMaterial({ color: 0x9b978c, roughness: 0.94 });

  // Path spline definitions (x, z) along hills & bridges
  const paths = [
    // Main hall -> north ridge -> pagoda
    [[-5.4, -2.6], [-4.4, -2.0], [-2.4, -2.6], [-0.2, -3.6], [2.2, -3.4], [4.0, -2.8], [5.2, -2.7]],
    // Main hall -> west zigzag bridge approach
    [[-5.4, -2.6], [-6.0, -1.6], [-5.7, -1.1]],
    // Pagoda -> east arched bridge approach
    [[5.2, -2.7], [4.9, -2.1], [4.6, -1.9]],
    // East bridge -> tea pavilion
    [[4.6, 2.2], [5.1, 2.9], [5.8, 3.6], [6.3, 3.9]],
    // Tea pavilion -> south ridge -> moon gate court
    [[6.3, 3.9], [4.2, 5.2], [1.8, 5.8], [-1.2, 5.6], [-4.2, 5.2], [-5.5, 4.2]],
    // Moon gate -> west zigzag bridge approach
    [[-5.5, 4.2], [-5.7, 3.6]],
    // Main hall -> garden west path
    [[-5.4, -2.6], [-8.2, -3.2], [-9.4, -5.2], [-8.5, -7.0]],
  ];

  const allPaths = [];
  const pebbleGeo = new THREE.CylinderGeometry(0.19, 0.21, 0.055, 7);
  for (const pts of paths) {
    const curve = new THREE.CatmullRomCurve3(pts.map(([x, z]) => new THREE.Vector3(x, 0, z)));
    allPaths.push(curve);
    const len = curve.getLength();
    const n = Math.max(4, Math.floor(len / 0.34));
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const p = curve.getPointAt(t);
      const tan = curve.getTangentAt(t);
      const h = groundHeight(p.x, p.z);
      if (h < WATER_Y + 0.05) continue;
      const stone = new THREE.Mesh(pebbleGeo, i % 5 === 0 ? darkStone : stoneMat);
      const s = 0.85 + ((Math.sin(i * 12.7 + p.x * 3) + 1) * 0.5) * 0.4;
      stone.scale.set(s, 1, s * 0.82);
      stone.position.set(p.x + (i % 2 ? 0.07 : -0.07), h + 0.01, p.z);
      stone.rotation.y = Math.atan2(tan.x, tan.z) + (i % 3 - 1) * 0.1;
      stone.receiveShadow = true;
      group.add(stone);
    }
  }
  return { group, paths: allPaths };
}
