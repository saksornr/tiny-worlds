import * as THREE from 'three';
import {
  WORLD_SIZE,
  WATER_LEVEL,
  LANDMARKS,
  getTerrainHeight,
  getWaterSDF,
} from './terrainMath';
import { ProceduralTextures } from './textures';

const MAX_RIPPLES = 12;

export interface WaterSystem {
  group: THREE.Group;
  waterMesh: THREE.Mesh;
  addRipple: (x: number, z: number, strength?: number) => void;
  update: (
    time: number,
    dt: number,
    env: {
      sunDir: THREE.Vector3;
      sunColor: THREE.Color;
      skyColor: THREE.Color;
      nightFactor: number;
      rainIntensity: number;
    }
  ) => void;
}

const waterVertexShader = /* glsl */ `
  attribute float aDepth;
  uniform float uTime;
  varying vec3 vWorldPos;
  varying float vDepth;
  varying vec2 vUv;

  void main() {
    vDepth = aDepth;
    vUv = uv;
    vec3 pos = position;
    float mask = smoothstep(0.0, 0.35, aDepth);
    // Organic non-grid gentle capillary swells
    float wave =
      sin(pos.x * 1.15 + pos.z * 0.72 + uTime * 1.35) * 0.011 +
      cos(pos.z * 1.48 - pos.x * 0.65 - uTime * 1.05) * 0.009 +
      sin((pos.x * 0.85 - pos.z * 1.35) * 2.1 + uTime * 1.9) * 0.005;
    pos.y += wave * mask;

    vec4 wp = modelMatrix * vec4(pos, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const waterFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uSkyColor;
  uniform float uNightFactor;
  uniform vec4 uRipples[${MAX_RIPPLES}]; // x, z, startTime, strength
  uniform vec2 uWaterfallPool;

  varying vec3 vWorldPos;
  varying float vDepth;
  varying vec2 vUv;

  // Rotated 2D gradient-like value noise (zero grid axis artifacts!)
  const mat2 ROT = mat2(0.80, -0.60, 0.60, 0.80);

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float waveHeight(vec2 p, float t) {
    vec2 p1 = ROT * (p * 1.25) + vec2(t * 0.28, t * 0.16);
    vec2 p2 = ROT * (ROT * (p * 2.55)) + vec2(-t * 0.34, t * 0.26);
    vec2 p3 = ROT * (p * 4.8) + vec2(t * 0.42, -t * 0.38);
    float w = 0.0;
    w += vnoise(p1) * 0.52;
    w += vnoise(p2) * 0.31;
    w += vnoise(p3) * 0.17;
    return w;
  }

  void main() {
    if (vDepth < -0.15) discard;

    vec2 p = vWorldPos.xz;
    float eps = 0.075;
    float hC = waveHeight(p, uTime);
    float hX = waveHeight(p + vec2(eps, 0.0), uTime);
    float hZ = waveHeight(p + vec2(0.0, eps), uTime);

    // Accumulate interactive click, boat wake, and raindrop expanding rings
    float rippleRing = 0.0;
    vec2 rippleGrad = vec2(0.0);
    for (int i = 0; i < ${MAX_RIPPLES}; i++) {
      vec4 rp = uRipples[i];
      if (rp.w > 0.001) {
        float age = uTime - rp.z;
        if (age > 0.0 && age < 4.5) {
          vec2 dv = p - rp.xy;
          float dist = length(dv);
          float radius = age * 1.75;
          float band = exp(-pow((dist - radius) * 2.5, 2.0));
          float fade = (1.0 - age / 4.5) * rp.w;
          float osc = sin((dist - radius) * 13.5);
          rippleRing += band * fade * (0.45 + 0.55 * osc);
          if (dist > 0.001) {
            rippleGrad += (dv / dist) * band * osc * fade * 0.45;
          }
        }
      }
    }

    vec3 normal = normalize(vec3(
      (hC - hX) * 1.65 + rippleGrad.x,
      1.0,
      (hC - hZ) * 1.65 + rippleGrad.y
    ));

    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float ndv = max(dot(viewDir, normal), 0.0);
    float fresnel = pow(1.0 - ndv, 3.4);

    // Lush translucent jade-emerald canal water palette
    vec3 shallowDay = vec3(0.22, 0.58, 0.50);
    vec3 deepDay = vec3(0.06, 0.27, 0.29);
    vec3 shallowNight = vec3(0.05, 0.17, 0.24);
    vec3 deepNight = vec3(0.02, 0.07, 0.14);

    vec3 shallowCol = mix(shallowDay, shallowNight, uNightFactor);
    vec3 deepCol = mix(deepDay, deepNight, uNightFactor);

    float depthBlend = smoothstep(0.05, 1.15, vDepth);
    vec3 baseCol = mix(shallowCol, deepCol, depthBlend);

    // Delicate organic sunlit caustics shimmer in shallow banks (rotated noise!)
    float c1 = vnoise(ROT * p * 2.6 + vec2(uTime * 0.35, -uTime * 0.22));
    float c2 = vnoise(ROT * ROT * p * 3.9 + vec2(-uTime * 0.28, uTime * 0.31));
    float caustics = smoothstep(0.42, 0.85, c1 * c2 * 2.0);
    baseCol += vec3(0.14, 0.26, 0.20) * caustics * (1.0 - depthBlend * 0.65) * (1.0 - uNightFactor * 0.8);

    // Smooth sky reflection via Fresnel
    vec3 col = mix(baseCol, uSkyColor * 0.88, clamp(fresnel * 0.62 + 0.06, 0.0, 0.78));

    // Crisp sun / moon specular glints on organic ripple facets
    vec3 halfVec = normalize(normalize(uSunDir) + viewDir);
    float spec = pow(max(dot(normal, halfVec), 0.0), 110.0);
    float broadSpec = pow(max(dot(normal, halfVec), 0.0), 22.0);
    col += uSunColor * (spec * 1.45 + broadSpec * 0.20);

    // Smooth organic warm golden reflections from pavilions, bridges & lotus islet lanterns!
    float glowProximity =
      exp(-length(p - vec2(-0.5, -0.7)) * 0.34) * 0.9 +
      exp(-length(p - vec2(1.4, 4.35)) * 0.28) * 1.15 +
      exp(-length(p - vec2(0.0, -4.5)) * 0.24) * 0.85 +
      exp(-length(p - vec2(9.2, 4.85)) * 0.42) * 0.85 +
      exp(-length(p - vec2(-1.2, 9.65)) * 0.38) * 0.75;
    // Organic ripple-modulated golden shimmer (uses waveHeight instead of grid sin*cos!)
    float lanternShimmer = smoothstep(0.32, 0.78, hC);
    col += vec3(1.0, 0.54, 0.18) * glowProximity * (0.45 + 0.85 * lanternShimmer) * (0.06 + uNightFactor * 0.56);

    // Soft organic shoreline foam & waterfall plunge pool froth
    float foamNoise = vnoise(ROT * p * 4.5 + uTime * 0.45);
    float shoreFoam = smoothstep(0.18, 0.01, vDepth) * smoothstep(0.32, 0.78, foamNoise);
    float wfDist = length(p - uWaterfallPool);
    float wfFoam = exp(-wfDist * 1.15) * (0.55 + 0.45 * sin(wfDist * 10.5 - uTime * 4.8));
    float foamTotal = clamp(shoreFoam * 0.36 + wfFoam * 0.85 + rippleRing * 0.45, 0.0, 1.0);
    vec3 foamCol = mix(vec3(0.92, 0.97, 0.96), vec3(0.48, 0.58, 0.70), uNightFactor * 0.75);
    col = mix(col, foamCol, foamTotal * 0.72);

    // Crystal-jade translucency so swimming Koi & river pebbles clearly show through!
    float alpha = clamp(0.52 + depthBlend * 0.24 + fresnel * 0.16 + foamTotal * 0.24, 0.42, 0.92);
    gl_FragColor = vec4(col, alpha);
  }
`;

const waterfallVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const waterfallFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uNightFactor;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  void main() {
    vec2 uv = vUv;
    float s1 = noise(vec2(uv.x * 11.0, uv.y * 5.0 + uTime * 3.8));
    float s2 = noise(vec2(uv.x * 22.0 + 3.0, uv.y * 9.0 + uTime * 6.2));
    float streak = smoothstep(0.25, 0.85, s1 * 0.65 + s2 * 0.55);

    float edgeMask = smoothstep(0.0, 0.22, uv.x) * smoothstep(1.0, 0.78, uv.x);
    float topFade = smoothstep(1.0, 0.84, uv.y);
    float botFoam = smoothstep(0.24, 0.0, uv.y);

    vec3 waterCol = mix(vec3(0.66, 0.88, 0.86), vec3(0.28, 0.44, 0.58), uNightFactor * 0.74);
    vec3 foamCol = mix(vec3(0.96, 0.99, 1.0), vec3(0.62, 0.74, 0.88), uNightFactor * 0.65);

    vec3 col = mix(waterCol, foamCol, clamp(streak * 0.85 + botFoam * 0.7, 0.0, 1.0));
    float alpha = edgeMask * (0.48 + streak * 0.42 + botFoam * 0.22) * (0.35 + 0.65 * topFade);
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.92));
  }
`;

function createWaterfallRibbon(
  points: THREE.Vector3[],
  widthTop: number,
  widthBottom: number
): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(points);
  const segsY = 24;
  const segsX = 6;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let iy = 0; iy <= segsY; iy++) {
    const v = 1 - iy / segsY;
    const pt = curve.getPoint(iy / segsY);
    const tang = curve.getTangent(iy / segsY).normalize();
    const right = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), tang);
    if (right.lengthSq() < 1e-4) right.set(1, 0, 0);
    right.normalize();
    const halfW = THREE.MathUtils.lerp(widthTop, widthBottom, iy / segsY) * 0.5;

    for (let ix = 0; ix <= segsX; ix++) {
      const u = ix / segsX;
      const offset = (u - 0.5) * 2 * halfW;
      const archBulge = Math.sin(u * Math.PI) * 0.12;
      const p = pt
        .clone()
        .addScaledVector(right, offset)
        .add(new THREE.Vector3(0, 0, archBulge));
      positions.push(p.x, p.y, p.z);
      uvs.push(u, v);
    }
  }

  const stride = segsX + 1;
  for (let iy = 0; iy < segsY; iy++) {
    for (let ix = 0; ix < segsX; ix++) {
      const a = iy * stride + ix;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

export function buildWaterSystem(textures: ProceduralTextures): WaterSystem {
  const group = new THREE.Group();
  group.name = 'WaterSystem';

  const segs = 144;
  const waterGeom = new THREE.PlaneGeometry(WORLD_SIZE - 0.04, WORLD_SIZE - 0.04, segs, segs);
  waterGeom.rotateX(-Math.PI / 2);

  const pos = waterGeom.attributes.position as THREE.BufferAttribute;
  const depths = new Float32Array(pos.count);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const h = getTerrainHeight(x, z);
    depths[i] = WATER_LEVEL - h;
  }
  waterGeom.setAttribute('aDepth', new THREE.BufferAttribute(depths, 1));

  const ripples: THREE.Vector4[] = [];
  for (let i = 0; i < MAX_RIPPLES; i++) {
    ripples.push(new THREE.Vector4(0, 0, -99, 0));
  }
  let rippleCursor = 0;
  let currentTime = 0;

  const waterMat = new THREE.ShaderMaterial({
    vertexShader: waterVertexShader,
    fragmentShader: waterFragmentShader,
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uSunDir: { value: new THREE.Vector3(0.6, 0.5, 0.5) },
      uSunColor: { value: new THREE.Color('#ffd394') },
      uSkyColor: { value: new THREE.Color('#7ca3b5') },
      uNightFactor: { value: 0 },
      uRipples: { value: ripples },
      uWaterfallPool: {
        value: new THREE.Vector2(LANDMARKS.waterfallPool.x, LANDMARKS.waterfallPool.z - 0.6),
      },
    },
  });

  const waterMesh = new THREE.Mesh(waterGeom, waterMat);
  waterMesh.name = 'JadeWaterSurface';
  waterMesh.position.y = WATER_LEVEL;
  waterMesh.renderOrder = 2;
  group.add(waterMesh);

  // Submerged smooth river pebbles
  const pebbleGeom = new THREE.DodecahedronGeometry(0.18, 1);
  pebbleGeom.scale(1.2, 0.55, 1.0);
  const pebbleMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    roughness: 0.72,
    metalness: 0.05,
  });

  const pebblePositions: { x: number; y: number; z: number; s: number; rot: number; col: THREE.Color }[] = [];
  let seed = 42;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  const pebblePalette = ['#6e6b62', '#505952', '#827866', '#465252', '#908876'];

  for (let i = 0; i < 650; i++) {
    const x = (rand() * 2 - 1) * 13.2;
    const z = (rand() * 2 - 1) * 13.2;
    if (getWaterSDF(x, z) < -0.15) {
      const y = getTerrainHeight(x, z) + 0.03;
      pebblePositions.push({
        x,
        y,
        z,
        s: 0.5 + rand() * 1.15,
        rot: rand() * Math.PI * 2,
        col: new THREE.Color(pebblePalette[Math.floor(rand() * pebblePalette.length)]),
      });
    }
  }

  const pebbleInst = new THREE.InstancedMesh(pebbleGeom, pebbleMat, pebblePositions.length);
  const dummy = new THREE.Object3D();
  pebblePositions.forEach((p, idx) => {
    dummy.position.set(p.x, p.y, p.z);
    dummy.rotation.set(rand() * 0.4, p.rot, rand() * 0.4);
    dummy.scale.setScalar(p.s);
    dummy.updateMatrix();
    pebbleInst.setMatrixAt(idx, dummy.matrix);
    pebbleInst.setColorAt(idx, p.col);
  });
  pebbleInst.receiveShadow = true;
  group.add(pebbleInst);

  // Two-stage Mountain Waterfall cascading cleanly from rocky cliff cleft into plunge pool
  const waterfallMat = new THREE.ShaderMaterial({
    vertexShader: waterfallVertexShader,
    fragmentShader: waterfallFragmentShader,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uNightFactor: { value: 0 },
    },
  });

  const upperRibbon = createWaterfallRibbon(
    [
      new THREE.Vector3(-7.45, 3.62, -7.85),
      new THREE.Vector3(-7.28, 3.25, -7.08),
      new THREE.Vector3(-7.15, 2.35, -6.55),
      new THREE.Vector3(-7.08, 1.85, -6.15),
    ],
    0.78,
    1.12
  );
  const upperMesh = new THREE.Mesh(upperRibbon, waterfallMat);
  upperMesh.renderOrder = 3;
  group.add(upperMesh);

  const lowerRibbon = createWaterfallRibbon(
    [
      new THREE.Vector3(-7.05, 1.92, -6.12),
      new THREE.Vector3(-6.98, 1.48, -5.52),
      new THREE.Vector3(-6.92, 0.72, -5.05),
      new THREE.Vector3(-6.88, -0.08, -4.8),
    ],
    1.05,
    1.55
  );
  const lowerMesh = new THREE.Mesh(lowerRibbon, waterfallMat);
  lowerMesh.renderOrder = 3;
  group.add(lowerMesh);

  const sideRibbon = createWaterfallRibbon(
    [
      new THREE.Vector3(-7.95, 3.35, -7.35),
      new THREE.Vector3(-7.75, 2.1, -6.2),
      new THREE.Vector3(-7.58, -0.08, -5.15),
    ],
    0.26,
    0.45
  );
  const sideMesh = new THREE.Mesh(sideRibbon, waterfallMat);
  sideMesh.renderOrder = 3;
  group.add(sideMesh);

  // Rising mist sprites at the waterfall plunge pool
  const mistSprites: { sprite: THREE.Sprite; phase: number; baseX: number; baseZ: number }[] = [];
  for (let i = 0; i < 8; i++) {
    const mat = new THREE.SpriteMaterial({
      map: textures.mistSprite,
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
    });
    const sp = new THREE.Sprite(mat);
    const bx = -6.9 + (rand() - 0.5) * 1.4;
    const bz = -4.85 + (rand() - 0.5) * 0.9;
    sp.position.set(bx, 0.35, bz);
    sp.scale.set(1.5, 1.5, 1);
    group.add(sp);
    mistSprites.push({ sprite: sp, phase: i / 8, baseX: bx, baseZ: bz });
  }

  let rainTimer = 0;

  const addRipple = (x: number, z: number, strength = 0.85) => {
    ripples[rippleCursor].set(x, z, currentTime, strength);
    rippleCursor = (rippleCursor + 1) % MAX_RIPPLES;
  };

  return {
    group,
    waterMesh,
    addRipple,
    update(time, dt, env) {
      currentTime = time;
      waterMat.uniforms.uTime.value = time;
      waterMat.uniforms.uSunDir.value.copy(env.sunDir);
      waterMat.uniforms.uSunColor.value.copy(env.sunColor);
      waterMat.uniforms.uSkyColor.value.copy(env.skyColor);
      waterMat.uniforms.uNightFactor.value = env.nightFactor;

      waterfallMat.uniforms.uTime.value = time;
      waterfallMat.uniforms.uNightFactor.value = env.nightFactor;

      for (const m of mistSprites) {
        const life = (time * 0.32 + m.phase) % 1;
        m.sprite.position.set(
          m.baseX + Math.sin(time * 0.9 + m.phase * 6.28) * 0.25,
          0.18 + life * 1.45,
          m.baseZ + life * 0.55
        );
        const s = 1.0 + life * 1.65;
        m.sprite.scale.set(s, s * 0.82, 1);
        (m.sprite.material as THREE.SpriteMaterial).opacity =
          Math.sin(life * Math.PI) * (0.34 - env.nightFactor * 0.14);
      }

      if (env.rainIntensity > 0.05) {
        rainTimer += dt * env.rainIntensity * 7.5;
        while (rainTimer >= 1) {
          rainTimer -= 1;
          for (let tries = 0; tries < 6; tries++) {
            const rx = (Math.random() * 2 - 1) * 12.2;
            const rz = (Math.random() * 2 - 1) * 12.2;
            if (getWaterSDF(rx, rz) < -0.25) {
              addRipple(rx, rz, 0.38);
              break;
            }
          }
        }
      }
    },
  };
}
