import * as THREE from 'three';
import {
  BASIN_RADIUS,
  LANDMARKS,
  WATER_LEVEL,
  getTerrainHeight,
  getWaterSDF,
} from '../worldLayout';
import type { WorldMaterials } from '../materials';
import type { MoodConfig } from '../moods';

export interface RippleEvent {
  x: number;
  z: number;
  time: number;
  strength: number;
}

export interface WaterSystem {
  group: THREE.Group;
  waterMesh: THREE.Mesh;
  addRipple(x: number, z: number, elapsed: number, strength?: number): void;
  setBoatState(index: number, x: number, z: number, dirX: number, dirZ: number): void;
  applyMood(mood: MoodConfig, lanternIntensity: number): void;
  update(elapsed: number, dt: number): void;
}

/**
 * Generates a 256×256 RGBA DataTexture baked from worldLayout SDF & riverbed height
 * so the GLSL water shader renders pixel-exact depth absorption, shoreline foam, and waterfall churn!
 */
function bakeWaterFieldTexture(): THREE.DataTexture {
  const size = 256;
  const data = new Uint8Array(size * size * 4);
  const span = BASIN_RADIUS * 2;

  for (let iy = 0; iy < size; iy++) {
    const vz = (iy / (size - 1) - 0.5) * span;
    for (let ix = 0; ix < size; ix++) {
      const vx = (ix / (size - 1) - 0.5) * span;
      const sdf = getWaterSDF(vx, vz);
      const bedH = getTerrainHeight(vx, vz);

      // R: normalized depth (0 = shore, 1 = deep)
      const depth = Math.max(0, Math.min(1, -bedH / 1.2));
      // G: normalized shoreline closeness (1 right at edge, 0 deep)
      const shore = Math.max(0, Math.min(1, 1 + sdf / 0.85));
      // B: waterfall plunge pool churn zone
      const wfDist = Math.hypot(vx - LANDMARKS.waterfallPool.x, vz - LANDMARKS.waterfallPool.z);
      const churn = Math.max(0, Math.min(1, 1 - wfDist / 2.6));

      const idx = (iy * size + ix) * 4;
      data[idx] = Math.round(depth * 255);
      data[idx + 1] = Math.round(shore * 255);
      data[idx + 2] = Math.round(churn * 255);
      data[idx + 3] = 255;
    }
  }

  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

export function buildWaterSystem(mats: WorldMaterials): WaterSystem {
  const group = new THREE.Group();
  group.name = 'WaterSystem';

  const waterFieldTex = bakeWaterFieldTexture();

  const ripples: THREE.Vector4[] = Array.from({ length: 8 }, () => new THREE.Vector4(0, 0, -99, 0));
  const boats: THREE.Vector4[] = Array.from({ length: 3 }, () => new THREE.Vector4(0, 0, 1, 0));
  let rippleCursor = 0;

  // Main lantern reflection beacons (North Pav, South Pav, Moon Bridge, East Bridge)
  const glowBeacons = [
    new THREE.Vector3(LANDMARKS.northPavilion.x, -4.1, 1.0),
    new THREE.Vector3(LANDMARKS.southPavilion.x, 3.0, 1.1),
    new THREE.Vector3(LANDMARKS.moonBridge.x, 0.0, 0.85),
    new THREE.Vector3(LANDMARKS.eastArchBridge.z, 6.2, 0.72), // stored as (x,z) swapped carefully below
  ];
  glowBeacons[3].set(6.25, 6.0, 0.72);

  const uniforms = {
    uTime: { value: 0 },
    uFieldTex: { value: waterFieldTex },
    uBasinRadius: { value: BASIN_RADIUS },
    uShallowColor: { value: new THREE.Color('#3d7d74') },
    uDeepColor: { value: new THREE.Color('#153540') },
    uSunSpecColor: { value: new THREE.Color('#ffd48a') },
    uFoamColor: { value: new THREE.Color('#f2dfcc') },
    uSkyHorizon: { value: new THREE.Color('#e99c62') },
    uSunDir: { value: new THREE.Vector3(-0.7, 0.35, 0.45).normalize() },
    uLanternGlow: { value: 1.5 },
    uRipples: { value: ripples },
    uBoats: { value: boats },
  };

  const waterMat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    vertexShader: /* glsl */ `
      varying vec3 vWorldPos;
      uniform float uTime;
      void main() {
        vec3 p = position;
        vec4 wp = modelMatrix * vec4(p, 1.0);
        // Subtle living vertical undulation
        float w = sin(wp.x * 1.45 + uTime * 1.35) * 0.012
                + cos(wp.z * 1.85 - uTime * 1.12) * 0.011
                + sin((wp.x + wp.z) * 2.2 + uTime * 1.9) * 0.006;
        wp.y += w;
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      varying vec3 vWorldPos;

      uniform float uTime;
      uniform sampler2D uFieldTex;
      uniform float uBasinRadius;
      uniform vec3 uShallowColor;
      uniform vec3 uDeepColor;
      uniform vec3 uSunSpecColor;
      uniform vec3 uFoamColor;
      uniform vec3 uSkyHorizon;
      uniform vec3 uSunDir;
      uniform float uLanternGlow;
      uniform vec4 uRipples[8];
      uniform vec4 uBoats[3];

      // Compact procedural hash/noise for shimmering ripples & caustics
      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }
      float causticPattern(vec2 uv, float t) {
        float c1 = noise(uv * 2.4 + vec2(t * 0.25, -t * 0.19));
        float c2 = noise(uv * 3.1 - vec2(t * 0.22, t * 0.27));
        float ridge = 1.0 - abs(c1 - c2) * 2.6;
        return pow(clamp(ridge, 0.0, 1.0), 3.4);
      }

      void main() {
        vec2 uv = (vWorldPos.xz / (uBasinRadius * 2.0)) + 0.5;
        if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) discard;

        vec4 field = texture2D(uFieldTex, uv);
        float depth = field.r;
        float shore = field.g;
        float churn = field.b;

        // Animated multi-layer wave normal
        vec2 p = vWorldPos.xz;
        float n1 = noise(p * 1.65 + vec2(uTime * 0.28, uTime * 0.14));
        float n2 = noise(p * 2.9 - vec2(uTime * 0.24, -uTime * 0.31));
        float n3 = noise(p * 1.65 + vec2(0.08, 0.0) + vec2(uTime * 0.28, uTime * 0.14));
        float n4 = noise(p * 1.65 + vec2(0.0, 0.08) + vec2(uTime * 0.28, uTime * 0.14));

        // Perturb normal with interactive ripples & boat wakes
        vec2 rippleSlope = vec2(0.0);
        float rippleFoam = 0.0;
        for (int i = 0; i < 8; i++) {
          vec4 rip = uRipples[i];
          float age = uTime - rip.z;
          if (age > 0.0 && age < 4.2 && rip.w > 0.01) {
            vec2 dv = p - rip.xy;
            float dist = length(dv) + 0.0001;
            float waveRadius = age * 1.45;
            float ring = exp(-pow((dist - waveRadius) * 2.8, 2.0));
            float env = exp(-age * 0.85) * rip.w;
            float osc = sin((dist - waveRadius) * 14.0);
            rippleSlope += (dv / dist) * osc * ring * env * 0.6;
            rippleFoam += ring * env * 0.55;
          }
        }

        // Boat V-wake trails behind the 3 moving vessels
        float boatWake = 0.0;
        for (int b = 0; b < 3; b++) {
          vec4 bt = uBoats[b];
          vec2 dir = normalize(bt.zw + vec2(0.0001, 0.0));
          vec2 perp = vec2(-dir.y, dir.x);
          vec2 rel = p - bt.xy;
          float back = -dot(rel, dir);
          float side = abs(dot(rel, perp));
          if (back > -0.35 && back < 2.9) {
            float spread = 0.2 + back * 0.34;
            float arm = exp(-pow((side - spread) * 5.2, 2.0)) * smoothstep(2.9, 0.1, back);
            float core = exp(-side * side * 9.0) * smoothstep(2.2, 0.0, back) * smoothstep(-0.35, 0.15, back);
            boatWake += (arm * 0.65 + core * 0.35);
          }
        }

        vec3 normal = normalize(vec3((n1 - n3) * 1.35 + rippleSlope.x, 1.0, (n2 - n4) * 1.35 + rippleSlope.y));
        vec3 viewDir = normalize(cameraPosition - vWorldPos);

        // Fresnel reflectance
        float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), 3.4);
        fresnel = clamp(fresnel, 0.06, 0.78);

        // Depth-based water tint
        vec3 waterCol = mix(uShallowColor, uDeepColor, smoothstep(0.06, 0.85, depth));

        // Subtle shimmering caustics over shallow riverbed & koi
        float caust = causticPattern(p * 0.95, uTime) * (1.0 - depth * 0.55);
        waterCol += mix(uShallowColor, vec3(0.95, 0.98, 0.92), 0.55) * caust * 0.26;

        // Soft sky horizon reflection
        vec3 skyRefl = mix(uSkyHorizon, uSunSpecColor, 0.28);
        waterCol = mix(waterCol, skyRefl, fresnel * 0.52);

        // Sun / Moon specular glints
        vec3 halfVec = normalize(uSunDir + viewDir);
        float specTight = pow(max(dot(normal, halfVec), 0.0), 96.0);
        float specSoft = pow(max(dot(normal, halfVec), 0.0), 18.0);
        waterCol += uSunSpecColor * (specTight * 1.25 + specSoft * 0.22);

        // Warm shimmering lantern reflections reflected onto the water surface!
        float lanternRefl = 0.0;
        vec2 l0 = vec2(0.3, -2.6); // North Pav reflection
        vec2 l1 = vec2(0.3, 2.3);  // South Pav reflection
        vec2 l2 = vec2(-0.9, 0.0); // Moon bridge reflection
        vec2 l3 = vec2(6.25, 6.0); // East bridge reflection
        lanternRefl += exp(-dot(p - l0, p - l0) / 5.5) * 0.45;
        lanternRefl += exp(-dot(p - l1, p - l1) / 3.8) * 0.52;
        lanternRefl += exp(-dot(p - l2, p - l2) / 3.2) * 0.35;
        lanternRefl += exp(-dot(p - l3, p - l3) / 3.0) * 0.28;
        // Boat lantern reflection glow
        for (int b = 0; b < 3; b++) {
          vec2 d = p - uBoats[b].xy;
          lanternRefl += exp(-dot(d, d) / 1.45) * 0.72;
        }
        float shimmer = 0.75 + 0.25 * sin(p.x * 5.0 + uTime * 3.1) * cos(p.y * 4.5 - uTime * 2.4);
        waterCol += vec3(1.0, 0.62, 0.26) * lanternRefl * uLanternGlow * 0.28 * shimmer;

        // Shoreline gentle lapping foam
        float foamWave = sin(shore * 20.0 - uTime * 2.2 + n1 * 4.0) * 0.5 + 0.5;
        float shoreFoam = smoothstep(0.76, 0.96, shore) * (0.45 + foamWave * 0.55);

        // Waterfall churn foam rings
        float wfRing = sin(churn * 16.0 - uTime * 5.2 + n2 * 3.0) * 0.5 + 0.5;
        float wfFoam = smoothstep(0.18, 0.88, churn) * (0.55 + wfRing * 0.45);

        float totalFoam = clamp(shoreFoam * 0.62 + wfFoam * 0.78 + rippleFoam * 0.85 + boatWake * 0.55, 0.0, 1.0);
        waterCol = mix(waterCol, uFoamColor, totalFoam * 0.72);

        // Alpha: translucent in shallows so submerged koi & pebbles shine through!
        float alpha = mix(0.62, 0.84, smoothstep(0.05, 0.78, depth));
        alpha = max(alpha, totalFoam * 0.86);
        alpha = max(alpha, fresnel * 0.75);

        gl_FragColor = vec4(waterCol, clamp(alpha, 0.52, 0.94));
      }
    `,
  });

  const waterGeo = new THREE.CircleGeometry(BASIN_RADIUS - 0.12, 96);
  waterGeo.rotateX(-Math.PI / 2);
  const waterMesh = new THREE.Mesh(waterGeo, waterMat);
  waterMesh.position.y = WATER_LEVEL;
  waterMesh.renderOrder = 2;
  waterMesh.name = 'CanalWater';
  group.add(waterMesh);

  // --- Animated Stepped Waterfall Ribbon ---
  const wfUniforms = {
    uTime: { value: 0 },
    uTint: { value: new THREE.Color('#eef7f5') },
  };
  const wfMat = new THREE.ShaderMaterial({
    uniforms: wfUniforms,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec2 vUv;
      uniform float uTime;
      uniform vec3 uTint;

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
        float s1 = noise(vec2(vUv.x * 10.0, vUv.y * 4.5 + uTime * 2.6));
        float s2 = noise(vec2(vUv.x * 18.0 + 3.1, vUv.y * 7.5 + uTime * 3.8));
        float streaks = smoothstep(0.28, 0.82, s1 * 0.65 + s2 * 0.35);
        float sideFade = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);
        float tipFoam = smoothstep(0.28, 0.0, vUv.y) * 0.55 + smoothstep(0.84, 1.0, vUv.y) * 0.35;
        vec3 col = mix(vec3(0.45, 0.72, 0.74), uTint, clamp(streaks * 0.85 + tipFoam, 0.0, 1.0));
        float alpha = sideFade * clamp(0.48 + streaks * 0.45 + tipFoam, 0.0, 0.92);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });

  // Curved cascading chute from mountain spring down into plunge pool
  const wfCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-6.4, 4.35, -5.6),
    new THREE.Vector3(-6.05, 3.6, -4.95),
    new THREE.Vector3(-5.8, 2.35, -4.25),
    new THREE.Vector3(-5.45, 1.15, -3.55),
    new THREE.Vector3(-5.25, 0.06, -2.75),
  ]);
  const wfPts = wfCurve.getPoints(32);
  const wfVerts: number[] = [];
  const wfUvs: number[] = [];
  const wfIndices: number[] = [];
  const up = new THREE.Vector3(0, 1, 0);

  for (let i = 0; i < wfPts.length; i++) {
    const t = i / (wfPts.length - 1);
    const pt = wfPts[i];
    const tangent = wfCurve.getTangent(t).normalize();
    const right = new THREE.Vector3().crossVectors(tangent, up).normalize();
    const halfW = 0.46 + t * 0.36 + Math.sin(t * Math.PI * 2) * 0.06;

    const pL = pt.clone().addScaledVector(right, -halfW);
    const pR = pt.clone().addScaledVector(right, halfW);
    wfVerts.push(pL.x, pL.y, pL.z, pR.x, pR.y, pR.z);
    wfUvs.push(0, 1 - t, 1, 1 - t);

    if (i < wfPts.length - 1) {
      const a = i * 2;
      wfIndices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const wfGeo = new THREE.BufferGeometry();
  wfGeo.setAttribute('position', new THREE.Float32BufferAttribute(wfVerts, 3));
  wfGeo.setAttribute('uv', new THREE.Float32BufferAttribute(wfUvs, 2));
  wfGeo.setIndex(wfIndices);
  wfGeo.computeVertexNormals();
  const wfMesh = new THREE.Mesh(wfGeo, wfMat);
  wfMesh.renderOrder = 3;
  group.add(wfMesh);

  // Soft rising mist sprites at the waterfall plunge pool
  const mistSprites: Array<{ sprite: THREE.Sprite; phase: number; basePos: THREE.Vector3 }> = [];
  for (let i = 0; i < 8; i++) {
    const mat = new THREE.SpriteMaterial({
      map: mats.mistSpriteTex,
      color: '#eaf3f0',
      transparent: true,
      opacity: 0.25,
      depthWrite: false,
    });
    const sp = new THREE.Sprite(mat);
    const basePos = new THREE.Vector3(
      LANDMARKS.waterfallPool.x + (Math.random() - 0.5) * 1.6,
      0.32 + Math.random() * 0.35,
      LANDMARKS.waterfallPool.z - 0.25 + (Math.random() - 0.5) * 1.2
    );
    sp.position.copy(basePos);
    const s = 1.2 + Math.random() * 1.0;
    sp.scale.set(s, s * 0.72, 1);
    group.add(sp);
    mistSprites.push({ sprite: sp, phase: Math.random() * Math.PI * 2, basePos });
  }

  // --- Charming Turning Wooden Waterwheel (水车) beside lower waterfall ---
  const wheelPivot = new THREE.Group();
  wheelPivot.position.set(LANDMARKS.waterwheel.x, LANDMARKS.waterwheel.y + 0.58, LANDMARKS.waterwheel.z);
  wheelPivot.rotation.y = 0.52;

  const rimGeo = new THREE.TorusGeometry(0.88, 0.06, 8, 24);
  const rimA = new THREE.Mesh(rimGeo, mats.darkWood);
  rimA.position.z = -0.22;
  const rimB = new THREE.Mesh(rimGeo, mats.darkWood);
  rimB.position.z = 0.22;
  rimA.castShadow = true;
  rimB.castShadow = true;
  wheelPivot.add(rimA, rimB);

  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.85, 10), mats.darkWood);
  hub.rotation.x = Math.PI / 2;
  wheelPivot.add(hub);

  const spokeGeo = new THREE.BoxGeometry(0.07, 1.72, 0.06);
  const paddleGeo = new THREE.BoxGeometry(0.28, 0.04, 0.52);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    if (i < 5) {
      const spA = new THREE.Mesh(spokeGeo, mats.darkWood);
      spA.position.z = -0.22;
      spA.rotation.z = a;
      const spB = new THREE.Mesh(spokeGeo, mats.darkWood);
      spB.position.z = 0.22;
      spB.rotation.z = a;
      wheelPivot.add(spA, spB);
    }
    const pad = new THREE.Mesh(paddleGeo, mats.warmWoodDeck);
    pad.position.set(Math.cos(a) * 0.88, Math.sin(a) * 0.88, 0);
    pad.rotation.z = a;
    pad.castShadow = true;
    wheelPivot.add(pad);
  }
  group.add(wheelPivot);

  // Wooden A-frame trestle supporting the waterwheel axle
  const trestle = new THREE.Group();
  trestle.position.set(LANDMARKS.waterwheel.x, LANDMARKS.waterwheel.y, LANDMARKS.waterwheel.z);
  trestle.rotation.y = 0.52;
  for (const sideZ of [-0.4, 0.4]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.25, 0.12), mats.darkWood);
    post.position.set(0, 0.05, sideZ);
    post.castShadow = true;
    trestle.add(post);
  }
  // Tiny mossy water chute feeding top of wheel
  const flume = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.12, 0.36), mats.darkWood);
  flume.position.set(-0.65, 1.28, 0);
  flume.rotation.z = -0.18;
  trestle.add(flume);
  group.add(trestle);

  // Automatic gentle drip ripples beneath the waterfall & waterwheel
  let autoRippleTimer = 0;

  return {
    group,
    waterMesh,
    addRipple(x: number, z: number, elapsed: number, strength = 1.0): void {
      ripples[rippleCursor].set(x, z, elapsed, strength);
      rippleCursor = (rippleCursor + 1) % ripples.length;
    },
    setBoatState(index: number, x: number, z: number, dirX: number, dirZ: number): void {
      if (index >= 0 && index < 3) {
        boats[index].set(x, z, dirX, dirZ);
      }
    },
    applyMood(mood: MoodConfig, lanternIntensity: number): void {
      uniforms.uShallowColor.value.set(mood.waterShallow);
      uniforms.uDeepColor.value.set(mood.waterDeep);
      uniforms.uSunSpecColor.value.set(mood.waterSunSpec);
      uniforms.uFoamColor.value.set(mood.waterFoam);
      uniforms.uSkyHorizon.value.set(mood.skyHorizon);
      uniforms.uSunDir.value.set(mood.sunPos[0], mood.sunPos[1], mood.sunPos[2]).normalize();
      uniforms.uLanternGlow.value = lanternIntensity;
      wfUniforms.uTint.value.set(mood.waterFoam);
    },
    update(elapsed: number, dt: number): void {
      uniforms.uTime.value = elapsed;
      wfUniforms.uTime.value = elapsed;
      wheelPivot.rotation.z -= dt * 0.68;

      autoRippleTimer += dt;
      if (autoRippleTimer > 1.35) {
        autoRippleTimer = 0;
        this.addRipple(
          LANDMARKS.waterfallPool.x + (Math.random() - 0.5) * 0.5,
          LANDMARKS.waterfallPool.z + (Math.random() - 0.5) * 0.4,
          elapsed,
          0.65
        );
      }

      for (let i = 0; i < mistSprites.length; i++) {
        const m = mistSprites[i];
        const cycle = (elapsed * 0.28 + m.phase) % (Math.PI * 2);
        const norm = cycle / (Math.PI * 2);
        m.sprite.position.y = m.basePos.y + norm * 1.15;
        m.sprite.position.x = m.basePos.x + Math.sin(elapsed * 0.6 + m.phase) * 0.25;
        const mat = m.sprite.material as THREE.SpriteMaterial;
        mat.opacity = Math.sin(norm * Math.PI) * 0.26;
      }
    },
  };
}
