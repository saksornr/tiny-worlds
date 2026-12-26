import * as THREE from 'three';
import { UpdateContext } from '../types';

export class WaterSystem {
  readonly group = new THREE.Group();
  private surfaceMat: THREE.ShaderMaterial;
  private cutawayMat: THREE.ShaderMaterial;

  // River spans X: [-30, +30], Z: [18.6, 25.6]
  static readonly RIVER_Z_MIN = 18.6;
  static readonly RIVER_Z_MAX = 25.6;
  static readonly WATER_Y = -0.52;
  static readonly BED_Y = -2.18;

  constructor(scene: THREE.Scene) {
    const width = 60.0;
    const depth = WaterSystem.RIVER_Z_MAX - WaterSystem.RIVER_Z_MIN;
    const centerZ = (WaterSystem.RIVER_Z_MIN + WaterSystem.RIVER_Z_MAX) * 0.5;

    // 1. Sculpted sandy-silt Mississippi riverbed
    const bedGeo = new THREE.PlaneGeometry(width, depth, 40, 12);
    bedGeo.rotateX(-Math.PI / 2);
    const pos = bedGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      // Slightly shallower near the wooden wharf edge (negative local z)
      const bankSlope = Math.max(0, 1 - (z + depth * 0.5) / 1.8) * 0.85;
      const undulation = Math.sin(x * 0.35) * Math.cos(z * 0.9) * 0.1;
      pos.setY(i, bankSlope + undulation);
    }
    bedGeo.computeVertexNormals();
    const bedMat = new THREE.MeshStandardMaterial({
      color: '#463d30',
      roughness: 0.95,
      metalness: 0.0,
    });
    const bed = new THREE.Mesh(bedGeo, bedMat);
    bed.position.set(0, WaterSystem.BED_Y, centerZ);
    bed.receiveShadow = true;
    this.group.add(bed);

    // 2. Animated Custom GLSL Water Surface
    const surfGeo = new THREE.PlaneGeometry(width, depth, 140, 28);
    surfGeo.rotateX(-Math.PI / 2);

    this.surfaceMat = new THREE.ShaderMaterial({
      transparent: true,
      uniforms: {
        uTime: { value: 0 },
        uNightFactor: { value: 0.3 },
        uMorningFactor: { value: 0.0 },
        uRainFactor: { value: 0.0 },
        uSunDir: { value: new THREE.Vector3(-0.6, 0.3, -0.5).normalize() },
        uSteamboatX: { value: 0 },
        uTugX: { value: 12 },
      },
      vertexShader: /* glsl */ `
        uniform float uTime;
        uniform float uRainFactor;
        varying vec3 vWorldPos;
        varying vec2 vUv;
        varying float vWaveH;

        void main() {
          vUv = uv;
          vec3 p = position;
          vec4 worldPos = modelMatrix * vec4(p, 1.0);

          // Flowing downstream waves along +X
          float w1 = sin(worldPos.x * 0.55 - uTime * 1.45 + worldPos.z * 0.35) * 0.042;
          float w2 = cos(worldPos.x * 1.15 - uTime * 2.1 - worldPos.z * 0.85) * 0.022;
          float w3 = sin(worldPos.z * 2.4 + uTime * 1.8 + worldPos.x * 0.25) * 0.014;
          float h = (w1 + w2 + w3) * (1.0 + uRainFactor * 0.45);
          p.y += h;
          vWaveH = h;

          vec4 finalWorld = modelMatrix * vec4(p, 1.0);
          vWorldPos = finalWorld.xyz;
          gl_Position = projectionMatrix * viewMatrix * finalWorld;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform float uNightFactor;
        uniform float uMorningFactor;
        uniform float uRainFactor;
        uniform vec3 uSunDir;
        uniform float uSteamboatX;
        uniform float uTugX;

        varying vec3 vWorldPos;
        varying vec2 vUv;
        varying float vWaveH;

        float hash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }

        void main() {
          vec2 wp = vWorldPos.xz;

          // Analytic perturbed normal for crisp river shimmer
          float nx = cos(wp.x * 0.55 - uTime * 1.45 + wp.y * 0.35) * 0.14
                   - sin(wp.x * 1.8 - uTime * 2.9 + wp.y * 1.3) * 0.075
                   + cos(wp.x * 3.4 - uTime * 3.8 - wp.y * 2.2) * 0.04;
          float nz = sin(wp.y * 2.1 + uTime * 1.7 + wp.x * 0.4) * 0.11
                   + cos(wp.x * 1.5 - uTime * 2.5 - wp.y * 2.4) * 0.065;
          vec3 N = normalize(vec3(-nx, 1.0, -nz));
          vec3 V = normalize(cameraPosition - vWorldPos);
          vec3 L = normalize(uSunDir);

          // Authentic luminous emerald-teal-amber Mississippi River palette per mood
          vec3 deepMorning = vec3(0.08, 0.25, 0.30);
          vec3 shallowMorning = vec3(0.18, 0.39, 0.38);

          vec3 deepGolden = vec3(0.08, 0.17, 0.24);
          vec3 shallowGolden = vec3(0.24, 0.26, 0.22);

          vec3 deepNight = vec3(0.02, 0.05, 0.12);
          vec3 shallowNight = vec3(0.06, 0.10, 0.19);

          float goldenW = max(0.0, 1.0 - uMorningFactor - uNightFactor);
          vec3 deepCol = deepMorning * uMorningFactor + deepGolden * goldenW + deepNight * uNightFactor;
          vec3 shallowCol = shallowMorning * uMorningFactor + shallowGolden * goldenW + shallowNight * uNightFactor;

          float shoreGrad = smoothstep(0.0, 0.36, vUv.y);
          vec3 baseCol = mix(shallowCol, deepCol, shoreGrad);

          // Animated dark-to-light river current bands & subtle caustic texture
          float currentWave = 0.5 + 0.5 * sin(wp.x * 1.35 - uTime * 2.2 + sin(wp.y * 1.9 + uTime * 0.7) * 1.4);
          baseCol *= 0.86 + currentWave * 0.28;

          // Balanced Fresnel sky reflection so river keeps rich translucent jewel depth
          float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.6);
          vec3 skyRefMorning = vec3(0.56, 0.76, 0.88);
          vec3 skyRefGolden = vec3(0.92, 0.58, 0.34);
          vec3 skyRefNight = vec3(0.12, 0.18, 0.35);
          vec3 skyRef = skyRefMorning * uMorningFactor + skyRefGolden * goldenW + skyRefNight * uNightFactor;
          vec3 col = mix(baseCol, skyRef, clamp(fresnel * 0.52 + 0.05, 0.0, 0.62));

          // Sun/moon specular sparkle path
          vec3 H = normalize(L + V);
          float spec = pow(max(dot(N, H), 0.0), 85.0) * 1.35 + pow(max(dot(N, H), 0.0), 16.0) * 0.22;
          vec3 specCol = mix(vec3(1.0, 0.86, 0.56), vec3(0.68, 0.82, 1.0), uNightFactor);
          col += specCol * spec * (1.0 - uRainFactor * 0.55);

          // Warm reflections of riverfront & steamboat lights at golden hour / night
          float lightGlow = smoothstep(0.12, 0.95, uNightFactor + goldenW * 0.52);
          float boatDist = length(vec2((wp.x - uSteamboatX) * 0.16, (wp.y - 21.7) * 0.52));
          float boatReflect = exp(-boatDist * boatDist * 1.3) * (0.55 + 0.45 * sin(wp.x * 5.2 - uTime * 4.5));
          col += vec3(1.0, 0.68, 0.26) * boatReflect * lightGlow * 0.68;

          // Shore lanterns warm shimmer along Moonwalk wharf
          float wharfGlow = exp(-pow((wp.y - 18.7) * 0.65, 2.0)) * (0.5 + 0.5 * sin(wp.x * 0.95));
          col += vec3(1.0, 0.64, 0.24) * wharfGlow * lightGlow * 0.42;

          // Steamboat Natchez paddlewheel foam & V-wake (steamboat sails +X, stern is behind at uSteamboatX - 4.8)
          float sternDx = (uSteamboatX - 4.5) - wp.x;
          float boatDz = abs(wp.y - 21.65);
          float wakeMask = 0.0;
          if (sternDx > -1.2 && sternDx < 13.0) {
            float spread = 0.62 + max(0.0, sternDx) * 0.16;
            float inWake = exp(-pow(boatDz / spread, 2.0)) * smoothstep(13.0, 0.0, sternDx) * smoothstep(-1.2, 0.4, sternDx);
            float churn = 0.58 + 0.42 * sin(wp.x * 4.8 + uTime * 7.8 + sin(wp.y * 5.5));
            wakeMask += inWake * churn * 0.85;
          }

          // Tugboat small wake (sails -X at Z=24.0, stern is at uTugX + 3.2)
          float tugDx = wp.x - (uTugX + 2.6);
          float tugDz = abs(wp.y - 24.0);
          if (tugDx > -0.5 && tugDx < 7.0) {
            float spread = 0.35 + max(0.0, tugDx) * 0.12;
            float inTug = exp(-pow(tugDz / spread, 2.0)) * smoothstep(7.0, 0.0, tugDx) * smoothstep(-0.5, 0.3, tugDx);
            wakeMask += inTug * 0.45;
          }

          // Gentle wharf edge foam
          float edgeFoam = smoothstep(0.075, 0.0, vUv.y) * (0.55 + 0.45 * sin(wp.x * 2.2 - uTime * 2.1));
          float totalFoam = clamp(wakeMask + edgeFoam * 0.45, 0.0, 0.9);
          vec3 foamCol = mix(vec3(0.96, 0.94, 0.88), vec3(0.55, 0.62, 0.75), uNightFactor * 0.7);
          col = mix(col, foamCol, totalFoam);

          // Expanding raindrop concentric ripples during Bayou Sunshower
          if (uRainFactor > 0.02) {
            vec2 cell = floor(wp * 1.45);
            vec2 local = fract(wp * 1.45) - 0.5;
            float rnd = hash21(cell);
            float t = fract(uTime * 1.35 + rnd * 5.0);
            float dist = length(local);
            float ring = smoothstep(0.035, 0.0, abs(dist - t * 0.45)) * (1.0 - t);
            col += vec3(0.75, 0.82, 0.9) * ring * uRainFactor * 0.38;
          }

          // Subtle wave crest sheen
          col += vec3(0.06, 0.05, 0.03) * smoothstep(0.02, 0.07, vWaveH);

          gl_FragColor = vec4(col, 0.84);
        }
      `,
    });

    const surface = new THREE.Mesh(surfGeo, this.surfaceMat);
    surface.position.set(0, WaterSystem.WATER_Y, centerZ);
    this.group.add(surface);

    // 3. Translucent Resin/Glass Diorama Cutaway Side Faces (front +Z, left -X, right +X)
    const wallH = WaterSystem.WATER_Y - WaterSystem.BED_Y;
    this.cutawayMat = new THREE.ShaderMaterial({
      transparent: true,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uNightFactor: { value: 0.3 },
        uMorningFactor: { value: 0.0 },
        uRainFactor: { value: 0.0 },
      },
      vertexShader: /* glsl */ `
        uniform float uTime;
        uniform float uRainFactor;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec3 p = position;
          vec4 wp = modelMatrix * vec4(p, 1.0);
          if (uv.y > 0.5) {
            float w1 = sin(wp.x * 0.55 - uTime * 1.45 + wp.z * 0.35) * 0.042;
            float w2 = cos(wp.x * 1.15 - uTime * 2.1 - wp.z * 0.85) * 0.022;
            p.y += (w1 + w2) * (1.0 + uRainFactor * 0.45);
          }
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uNightFactor;
        uniform float uMorningFactor;
        varying vec2 vUv;
        void main() {
          float goldenW = max(0.0, 1.0 - uMorningFactor - uNightFactor);
          vec3 topCol = vec3(0.24, 0.46, 0.48) * uMorningFactor
                      + vec3(0.32, 0.38, 0.34) * goldenW
                      + vec3(0.08, 0.14, 0.24) * uNightFactor;
          vec3 botCol = vec3(0.11, 0.20, 0.21) * uMorningFactor
                      + vec3(0.14, 0.16, 0.15) * goldenW
                      + vec3(0.02, 0.04, 0.09) * uNightFactor;

          vec3 col = mix(botCol, topCol, vUv.y);
          // Bright crisp water meniscus line along the very top edge
          float meniscus = smoothstep(0.92, 1.0, vUv.y);
          col += vec3(0.45, 0.48, 0.44) * meniscus * (1.0 - uNightFactor * 0.55);

          gl_FragColor = vec4(col, 0.66);
        }
      `,
    });

    const frontWallGeo = new THREE.PlaneGeometry(width, wallH, 120, 1);
    const frontWall = new THREE.Mesh(frontWallGeo, this.cutawayMat);
    frontWall.position.set(0, WaterSystem.BED_Y + wallH * 0.5, WaterSystem.RIVER_Z_MAX);
    this.group.add(frontWall);

    const sideWallGeo = new THREE.PlaneGeometry(depth, wallH, 24, 1);
    const leftWall = new THREE.Mesh(sideWallGeo, this.cutawayMat);
    leftWall.rotation.y = -Math.PI / 2;
    leftWall.position.set(-width * 0.5, WaterSystem.BED_Y + wallH * 0.5, centerZ);
    this.group.add(leftWall);

    const rightWall = new THREE.Mesh(sideWallGeo, this.cutawayMat);
    rightWall.rotation.y = Math.PI / 2;
    rightWall.position.set(width * 0.5, WaterSystem.BED_Y + wallH * 0.5, centerZ);
    this.group.add(rightWall);

    scene.add(this.group);
  }

  update(ctx: UpdateContext): void {
    this.surfaceMat.uniforms.uTime.value = ctx.time;
    this.surfaceMat.uniforms.uNightFactor.value = ctx.nightFactor;
    this.surfaceMat.uniforms.uMorningFactor.value = ctx.morningFactor;
    this.surfaceMat.uniforms.uRainFactor.value = ctx.rainFactor;
    this.surfaceMat.uniforms.uSunDir.value.copy(ctx.sunDirection);
    this.surfaceMat.uniforms.uSteamboatX.value = ctx.steamboatX;
    this.surfaceMat.uniforms.uTugX.value = ctx.tugX;

    this.cutawayMat.uniforms.uTime.value = ctx.time;
    this.cutawayMat.uniforms.uNightFactor.value = ctx.nightFactor;
    this.cutawayMat.uniforms.uMorningFactor.value = ctx.morningFactor;
    this.cutawayMat.uniforms.uRainFactor.value = ctx.rainFactor;
  }
}
