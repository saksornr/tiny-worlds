import * as THREE from 'three';
import { DIORAMA } from './config';
import { getLandSignedDistance, getRiverConfluenceMix, getTerrainHeight } from './terrainData';

export interface WaterSystemHandle {
  group: THREE.Group;
  update: (
    time: number,
    sunDir: THREE.Vector3,
    skyColor: THREE.Color,
    sunColor: THREE.Color,
    nightFactor: number,
    rainIntensity: number
  ) => void;
}

/**
 * Custom GLSL Two-River Confluence Water System:
 * - Jialing River (North): Deep translucent jade-emerald (#177c72)
 * - Yangtze River (South): Warm silt-rich golden amber-ochre (#9a7443)
 * - Chaotianmen Prow (East): Animated turbulent Yuanyang "Hotpot" mixing plume!
 * - Shoreline foam, dynamic sunset & city neon shimmer reflections, rain ripples
 * - Clear resin-like translucent cutaway walls around the 4 diorama slab edges!
 */
export function buildWaterSystem(): WaterSystemHandle {
  const group = new THREE.Group();
  group.name = 'TwoRiversConfluence';

  const segX = 160;
  const segZ = 128;
  const geo = new THREE.PlaneGeometry(DIORAMA.WIDTH, DIORAMA.DEPTH, segX, segZ);
  geo.rotateX(-Math.PI / 2);

  const pos = geo.attributes.position as THREE.BufferAttribute;
  const riverMixArr = new Float32Array(pos.count);
  const shoreDistArr = new Float32Array(pos.count);

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    riverMixArr[i] = getRiverConfluenceMix(x, z);
    // Negative land dist = open water distance; store positive open water distance
    const ld = getLandSignedDistance(x, z).dist;
    shoreDistArr[i] = Math.max(0, -ld);
  }

  geo.setAttribute('aRiverMix', new THREE.BufferAttribute(riverMixArr, 1));
  geo.setAttribute('aShoreDist', new THREE.BufferAttribute(shoreDistArr, 1));

  const uniforms = {
    uTime: { value: 0 },
    uSunDir: { value: new THREE.Vector3(0.6, 0.5, -0.4).normalize() },
    uSkyColor: { value: new THREE.Color('#6aa2c8') },
    uSunColor: { value: new THREE.Color('#ffbe78') },
    uNightFactor: { value: 0.4 },
    uRain: { value: 0.0 },
  };

  const waterMat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    side: THREE.FrontSide,
    vertexShader: /* glsl */ `
      attribute float aRiverMix;
      attribute float aShoreDist;
      uniform float uTime;
      varying vec3 vWorldPos;
      varying float vRiverMix;
      varying float vShoreDist;
      varying float vWaveH;

      void main() {
        vRiverMix = aRiverMix;
        vShoreDist = aShoreDist;

        vec3 p = position;
        // Flowing river current from West (-X) to East (+X)
        float w1 = sin(p.x * 0.65 - uTime * 1.45 + p.z * 0.35) * 0.045;
        float w2 = cos(p.x * 1.15 - uTime * 2.1 - p.z * 0.85) * 0.025;
        float w3 = sin((p.x + p.z) * 1.9 - uTime * 2.8) * 0.012;
        float wave = (w1 + w2 + w3) * smoothstep(0.0, 1.2, aShoreDist);
        p.y += wave;
        vWaveH = wave;

        vec4 wp = modelMatrix * vec4(p, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uSkyColor;
      uniform vec3 uSunColor;
      uniform float uNightFactor;
      uniform float uRain;

      varying vec3 vWorldPos;
      varying float vRiverMix;
      varying float vShoreDist;
      varying float vWaveH;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      void main() {
        vec2 xz = vWorldPos.xz;
        // Flow coordinates moving steadily eastward
        vec2 flowUV = vec2(xz.x * 0.24 - uTime * 0.22, xz.y * 0.28);
        float n1 = noise(flowUV * 2.5);
        float n2 = noise(flowUV * 5.4 + vec2(3.1, -uTime * 0.18));
        float swirl = (n1 * 0.65 + n2 * 0.35 - 0.5);

        // Iconic Yuanyang "Hotpot" swirling river confluence plume downstream of Chaotianmen!
        float confluenceBoost = smoothstep(14.5, 22.0, xz.x);
        float mixVal = clamp(vRiverMix + swirl * (0.14 + confluenceBoost * 0.42), 0.0, 1.0);

        // Distinct deep jewel-like Jialing Jade-Emerald vs Yangtze Warm Bronze-Amber palette
        vec3 jialingDay = vec3(0.045, 0.285, 0.305);
        vec3 yangtzeDay = vec3(0.325, 0.235, 0.135);
        vec3 jialingNight = vec3(0.022, 0.115, 0.155);
        vec3 yangtzeNight = vec3(0.115, 0.082, 0.052);

        vec3 jialingCol = mix(jialingDay, jialingNight, uNightFactor * 0.82);
        vec3 yangtzeCol = mix(yangtzeDay, yangtzeNight, uNightFactor * 0.82);
        vec3 baseWater = mix(jialingCol, yangtzeCol, mixVal);

        // Animated jade-and-amber Yuanyang "Hotpot" swirling eddies right off Chaotianmen prow!
        float vortexStreak = smoothstep(0.28, 0.72, noise(vec2(xz.x * 0.52 - uTime * 0.45, xz.y * 0.85 + swirl * 2.8)));
        vec3 eddyTint = mix(vec3(0.08, 0.26, 0.24), vec3(0.34, 0.24, 0.12), vortexStreak);
        baseWater = mix(baseWater, eddyTint, confluenceBoost * 0.42 * (1.0 - uNightFactor * 0.5));

        // Crisp liquid surface micro-ripples
        float waveHighlight = smoothstep(0.02, 0.065, vWaveH + (n2 - 0.5) * 0.04);
        baseWater += vec3(0.06, 0.075, 0.08) * waveHighlight * (1.0 - uNightFactor * 0.5);

        // Perturbed ripple normal
        float nx = cos(xz.x * 1.4 - uTime * 2.2 + n1 * 3.0) * 0.16 + (n2 - 0.5) * 0.18;
        float nz = sin(xz.y * 1.7 + uTime * 1.6 + n2 * 3.0) * 0.16 + (n1 - 0.5) * 0.18;

        // Organic randomized raindrop concentric ripple rings when rain is active
        float rainRings = 0.0;
        if (uRain > 0.01) {
          vec2 uvR = xz * 0.95;
          vec2 cell = floor(uvR);
          float h1 = hash(cell);
          float h2 = hash(cell + 17.3);
          vec2 center = vec2(0.2 + h1 * 0.6, 0.2 + h2 * 0.6);
          vec2 f = fract(uvR) - center;
          float phase = fract(uTime * (0.85 + h1 * 0.5) + h2 * 3.1);
          float d = length(f);
          float ring = smoothstep(0.045, 0.0, abs(d - phase * 0.38)) * (1.0 - phase) * step(0.42, h1);
          rainRings = ring * uRain;
          nx += ring * f.x * 1.1 * uRain;
          nz += ring * f.y * 1.1 * uRain;
        }

        vec3 N = normalize(vec3(nx, 1.0, nz));
        vec3 V = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 4.2);

        // Sky & sun specular reflection (kept crisp & balanced so water stays jewel-deep!)
        vec3 R = reflect(-V, N);
        float sunSpec = pow(max(dot(R, normalize(uSunDir)), 0.0), 82.0) * (1.0 - uNightFactor * 0.45);

        vec3 skyRefl = uSkyColor * mix(0.45, 0.25, uNightFactor);
        vec3 col = mix(baseWater, skyRefl, clamp(fresnel * 0.48, 0.0, 0.46));
        col += uSunColor * sunSpec * 1.55;

        // Shimmering Hongyadong golden reflection on the Jialing River at dusk/night!
        float hongyaDistX = abs(xz.x - 2.6);
        float hongyaDistZ = smoothstep(-5.2, -13.5, xz.y) * smoothstep(-14.8, -11.0, xz.y);
        float hongyaMask = exp(-hongyaDistX * hongyaDistX * 0.055) * smoothstep(-4.8, -6.5, xz.y) * smoothstep(-15.5, -10.0, xz.y);
        float shimmer = pow(0.5 + 0.5 * sin(xz.y * 6.5 - uTime * 3.8 + n2 * 5.0), 3.0);
        col += vec3(1.0, 0.62, 0.20) * hongyaMask * (0.28 + 0.72 * shimmer) * uNightFactor * 0.95;

        // Raffles City silver-gold shimmering reflection near Chaotianmen prow
        float rafflesDist = length(xz - vec2(17.8, 0.0));
        float rafflesMask = exp(-rafflesDist * rafflesDist * 0.035);
        col += vec3(0.68, 0.82, 1.0) * rafflesMask * (0.2 + 0.5 * shimmer) * uNightFactor * 0.55;

        // Qiansimen bridge warm terracotta reflection
        float bridgeMask = exp(-pow(xz.x - 8.6, 2.0) * 0.45) * smoothstep(-15.0, -13.0, xz.y) * smoothstep(-5.5, -7.2, xz.y);
        col += vec3(0.95, 0.46, 0.22) * bridgeMask * (0.25 + 0.55 * shimmer) * uNightFactor * 0.5;

        // Delicate shoreline foam & lapping water line
        float foamEdge = (1.0 - smoothstep(0.0, 0.65, vShoreDist)) * (0.55 + 0.45 * sin(uTime * 2.4 + n1 * 8.0));
        col = mix(col, vec3(0.88, 0.93, 0.94), clamp(foamEdge * 0.58 + rainRings * 0.35, 0.0, 0.72));

        float alpha = mix(0.86, 0.95, clamp(vShoreDist * 0.5, 0.0, 1.0));
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });

  const waterSurface = new THREE.Mesh(geo, waterMat);
  waterSurface.position.y = DIORAMA.WATER_Y;
  waterSurface.renderOrder = 2;
  group.add(waterSurface);

  // Translucent museum-resin river cross-section walls along the 4 edges where water meets slab boundary!
  const resinSides = buildResinWaterEdges();
  group.add(resinSides);

  return {
    group,
    update(time, sunDir, skyColor, sunColor, nightFactor, rainIntensity) {
      uniforms.uTime.value = time;
      uniforms.uSunDir.value.copy(sunDir).normalize();
      uniforms.uSkyColor.value.copy(skyColor);
      uniforms.uSunColor.value.copy(sunColor);
      uniforms.uNightFactor.value = nightFactor;
      uniforms.uRain.value = rainIntensity;
    },
  };
}

function buildResinWaterEdges(): THREE.Group {
  const edgeGroup = new THREE.Group();
  const baseY = DIORAMA.RIVERBED_Y - 0.02;
  const topY = DIORAMA.WATER_Y - 0.01;

  const resinMat = new THREE.MeshPhysicalMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.62,
    roughness: 0.12,
    metalness: 0.05,
    transmission: 0.15,
    side: THREE.DoubleSide,
  });

  const cJade = new THREE.Color('#136b64');
  const cAmber = new THREE.Color('#805d32');
  const tmp = new THREE.Color();

  const makeEdge = (samples: number, getPt: (t: number) => [number, number], flip: boolean) => {
    const positions: number[] = [];
    const colors: number[] = [];
    const indices: number[] = [];

    for (let i = 0; i <= samples; i++) {
      const t = i / samples;
      const [x, z] = getPt(t);
      const terrainY = getTerrainHeight(x, z);
      const yBot = Math.min(topY, Math.max(baseY, terrainY));
      const yTop = topY;

      const mix = getRiverConfluenceMix(x, z);
      tmp.copy(cJade).lerp(cAmber, mix);

      positions.push(x, yTop, z);
      colors.push(tmp.r * 1.05, tmp.g * 1.05, tmp.b * 1.05);

      positions.push(x, yBot, z);
      colors.push(tmp.r * 0.55, tmp.g * 0.55, tmp.b * 0.55);

      if (i < samples) {
        const a = i * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        if (flip) {
          indices.push(a, c, b, b, c, d);
        } else {
          indices.push(a, b, c, b, d, c);
        }
      }
    }

    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    g.setIndex(indices);
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, resinMat);
    m.renderOrder = 3;
    return m;
  };

  // All 4 perimeter water cutaways
  edgeGroup.add(makeEdge(120, (t) => [-DIORAMA.HALF_W + t * DIORAMA.WIDTH, DIORAMA.HALF_D + 0.02], false));
  edgeGroup.add(makeEdge(120, (t) => [-DIORAMA.HALF_W + t * DIORAMA.WIDTH, -DIORAMA.HALF_D - 0.02], true));
  edgeGroup.add(makeEdge(96, (t) => [-DIORAMA.HALF_W - 0.02, -DIORAMA.HALF_D + t * DIORAMA.DEPTH], false));
  edgeGroup.add(makeEdge(96, (t) => [DIORAMA.HALF_W + 0.02, -DIORAMA.HALF_D + t * DIORAMA.DEPTH], true));

  return edgeGroup;
}
