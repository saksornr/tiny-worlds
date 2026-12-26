import * as THREE from 'three';
import { WeatherId } from './config';
import { clamp, lerp, smoothstep } from './terrainData';

export interface SkyAndLightingState {
  sunDir: THREE.Vector3;
  skyHorizonColor: THREE.Color;
  sunColor: THREE.Color;
  nightFactor: number;
}

export interface SkyAndLightingHandle {
  group: THREE.Group;
  update: (timeOfDay: number, elapsed: number, weather: WeatherId) => SkyAndLightingState;
}

interface PaletteStop {
  hour: number;
  zenith: THREE.Color;
  horizon: THREE.Color;
  fog: THREE.Color;
  sun: THREE.Color;
  sunIntensity: number;
  hemiSky: THREE.Color;
  hemiGround: THREE.Color;
  hemiIntensity: number;
}

const STOPS: PaletteStop[] = [
  {
    hour: 0.0,
    zenith: new THREE.Color('#070b16'),
    horizon: new THREE.Color('#192238'),
    fog: new THREE.Color('#141c2e'),
    sun: new THREE.Color('#7aa2d8'),
    sunIntensity: 0.48,
    hemiSky: new THREE.Color('#273a5e'),
    hemiGround: new THREE.Color('#2a1e18'),
    hemiIntensity: 0.58,
  },
  {
    hour: 5.5,
    zenith: new THREE.Color('#1b2645'),
    horizon: new THREE.Color('#b87872'),
    fog: new THREE.Color('#8e6e72'),
    sun: new THREE.Color('#ffb07a'),
    sunIntensity: 0.95,
    hemiSky: new THREE.Color('#8492b5'),
    hemiGround: new THREE.Color('#4a3832'),
    hemiIntensity: 0.72,
  },
  {
    hour: 7.2,
    zenith: new THREE.Color('#4d7ba6'),
    horizon: new THREE.Color('#e8c7ab'),
    fog: new THREE.Color('#c8c4be'),
    sun: new THREE.Color('#ffe0b8'),
    sunIntensity: 1.85,
    hemiSky: new THREE.Color('#bfd6e8'),
    hemiGround: new THREE.Color('#5a544a'),
    hemiIntensity: 0.88,
  },
  {
    hour: 13.0,
    zenith: new THREE.Color('#3b73a8'),
    horizon: new THREE.Color('#c4dae6'),
    fog: new THREE.Color('#b6ccd6'),
    sun: new THREE.Color('#fff5e0'),
    sunIntensity: 2.35,
    hemiSky: new THREE.Color('#d4e8f5'),
    hemiGround: new THREE.Color('#5d6152'),
    hemiIntensity: 0.98,
  },
  {
    hour: 17.6,
    zenith: new THREE.Color('#2e4773'),
    horizon: new THREE.Color('#e89964'),
    fog: new THREE.Color('#b8876d'),
    sun: new THREE.Color('#ffad5c'),
    sunIntensity: 1.9,
    hemiSky: new THREE.Color('#d8a688'),
    hemiGround: new THREE.Color('#4d3c34'),
    hemiIntensity: 0.82,
  },
  {
    hour: 19.1,
    zenith: new THREE.Color('#131b34'),
    horizon: new THREE.Color('#7a4b52'),
    fog: new THREE.Color('#3d3145'),
    sun: new THREE.Color('#ff8a4c'),
    sunIntensity: 0.88,
    hemiSky: new THREE.Color('#555b82'),
    hemiGround: new THREE.Color('#36251e'),
    hemiIntensity: 0.68,
  },
  {
    hour: 21.2,
    zenith: new THREE.Color('#080d1b'),
    horizon: new THREE.Color('#1d243b'),
    fog: new THREE.Color('#151c2e'),
    sun: new THREE.Color('#88aee0'),
    sunIntensity: 0.52,
    hemiSky: new THREE.Color('#2c3e62'),
    hemiGround: new THREE.Color('#2e2018'),
    hemiIntensity: 0.6,
  },
  {
    hour: 24.0,
    zenith: new THREE.Color('#070b16'),
    horizon: new THREE.Color('#192238'),
    fog: new THREE.Color('#141c2e'),
    sun: new THREE.Color('#7aa2d8'),
    sunIntensity: 0.48,
    hemiSky: new THREE.Color('#273a5e'),
    hemiGround: new THREE.Color('#2a1e18'),
    hemiIntensity: 0.58,
  },
];

/**
 * Manages Chongqing's atmospheric sky dome shader, shadows, sun/moon lighting,
 * warm urban ambient fill, and misty mountain fog across the full 24h cycle.
 */
export function buildSkyAndLighting(scene: THREE.Scene): SkyAndLightingHandle {
  const group = new THREE.Group();
  group.name = 'SkyAndLighting';

  const skyUniforms = {
    uZenith: { value: new THREE.Color('#1d2d52') },
    uHorizon: { value: new THREE.Color('#d98c5f') },
    uSunDir: { value: new THREE.Vector3(0.7, 0.25, -0.5).normalize() },
    uSunColor: { value: new THREE.Color('#ffaa55') },
    uNightFactor: { value: 0.5 },
    uTime: { value: 0 },
  };

  const skyMat = new THREE.ShaderMaterial({
    uniforms: skyUniforms,
    side: THREE.BackSide,
    depthWrite: false,
    vertexShader: /* glsl */ `
      varying vec3 vWorldDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uZenith;
      uniform vec3 uHorizon;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform float uNightFactor;
      uniform float uTime;
      varying vec3 vWorldDir;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      void main() {
        vec3 d = normalize(vWorldDir);
        float h = clamp(d.y, 0.0, 1.0);
        float lowerFade = smoothstep(-0.22, 0.02, d.y);

        // Smooth atmospheric gradient
        vec3 col = mix(uHorizon, uZenith, pow(h, 0.58));
        // Subtle darker gallery backdrop underneath the diorama horizon
        vec3 belowCol = uZenith * 0.62;
        col = mix(belowCol, col, lowerFade);

        // Warm glowing sun / twilight halo disc
        float sunDot = max(dot(d, normalize(uSunDir)), 0.0);
        float sunGlow = pow(sunDot, 14.0) * 0.45 * (1.0 - uNightFactor * 0.65);
        float sunDisc = smoothstep(0.9965, 0.999, sunDot) * (1.0 - uNightFactor * 0.72);
        col += uSunColor * (sunGlow + sunDisc * 1.4);

        // Subtle Chongqing city horizon amber warmth at night
        float cityGlow = exp(-abs(d.y) * 9.0) * uNightFactor * 0.22;
        col += vec3(0.95, 0.48, 0.22) * cityGlow;

        // Delicate twinkling stars at night above the misty horizon
        if (uNightFactor > 0.25 && d.y > 0.08) {
          vec2 starGrid = floor(d.xz / max(d.y + 0.15, 0.25) * 48.0);
          float rnd = hash(starGrid);
          if (rnd > 0.992) {
            float twinkle = 0.55 + 0.45 * sin(uTime * 2.5 + rnd * 120.0);
            col += vec3(0.92, 0.95, 1.0) * twinkle * smoothstep(0.25, 0.85, uNightFactor) * smoothstep(0.08, 0.35, d.y) * 0.85;
          }
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });

  const skyDome = new THREE.Mesh(new THREE.SphereGeometry(185, 32, 20), skyMat);
  group.add(skyDome);

  // Main Sun / Moon Shadow-Casting Directional Light
  const dirLight = new THREE.DirectionalLight('#ffd6a6', 1.8);
  dirLight.castShadow = true;
  dirLight.shadow.mapSize.set(2048, 2048);
  dirLight.shadow.camera.left = -33;
  dirLight.shadow.camera.right = 33;
  dirLight.shadow.camera.top = 28;
  dirLight.shadow.camera.bottom = -28;
  dirLight.shadow.camera.near = 6;
  dirLight.shadow.camera.far = 105;
  dirLight.shadow.bias = -0.0005;
  dirLight.shadow.normalBias = 0.035;
  group.add(dirLight);
  group.add(dirLight.target);

  // Soft Hemisphere Ambient Light
  const hemiLight = new THREE.HemisphereLight('#bfd6e8', '#4a3d34', 0.8);
  group.add(hemiLight);

  // Subtle warm museum gallery rim light from the front-west so the mahogany plinth & cliffs always read crisply
  const rimLight = new THREE.DirectionalLight('#ffe4c4', 0.34);
  rimLight.position.set(-24, 16, 26);
  group.add(rimLight);

  // Scene Fog (FogExp2 for natural misty Chongqing depth)
  const fog = new THREE.FogExp2('#3d3145', 0.0055);
  scene.fog = fog;

  const zenithOut = new THREE.Color();
  const horizonOut = new THREE.Color();
  const fogOut = new THREE.Color();
  const sunColOut = new THREE.Color();
  const hemiSkyOut = new THREE.Color();
  const hemiGndOut = new THREE.Color();
  const sunDir = new THREE.Vector3();

  return {
    group,
    update(timeOfDay, elapsed, weather) {
      const h = ((timeOfDay % 24) + 24) % 24;

      // Find surrounding palette stops
      let s0 = STOPS[0];
      let s1 = STOPS[STOPS.length - 1];
      for (let i = 0; i < STOPS.length - 1; i++) {
        if (h >= STOPS[i].hour && h <= STOPS[i + 1].hour) {
          s0 = STOPS[i];
          s1 = STOPS[i + 1];
          break;
        }
      }
      const span = Math.max(0.0001, s1.hour - s0.hour);
      const t = smoothstep(0, 1, (h - s0.hour) / span);

      zenithOut.copy(s0.zenith).lerp(s1.zenith, t);
      horizonOut.copy(s0.horizon).lerp(s1.horizon, t);
      fogOut.copy(s0.fog).lerp(s1.fog, t);
      sunColOut.copy(s0.sun).lerp(s1.sun, t);
      hemiSkyOut.copy(s0.hemiSky).lerp(s1.hemiSky, t);
      hemiGndOut.copy(s0.hemiGround).lerp(s1.hemiGround, t);

      let sunIntensity = lerp(s0.sunIntensity, s1.sunIntensity, t);
      let hemiIntensity = lerp(s0.hemiIntensity, s1.hemiIntensity, t);

      // Compute continuous nightFactor (0 = bright day, 1 = deep night, ~0.58 at Golden Dusk 18:40!)
      const duskRamp = smoothstep(17.2, 20.1, h);
      const dawnRamp = 1 - smoothstep(5.2, 7.6, h);
      const nightFactor = clamp(Math.max(duskRamp, dawnRamp), 0, 1);

      // Weather atmospheric shifts
      let fogDensity = 0.0046 + nightFactor * 0.0014;
      if (weather === 'mist') {
        fogDensity = 0.0086;
        sunIntensity *= 0.82;
        horizonOut.lerp(new THREE.Color('#c8ced6'), 0.25 * (1 - nightFactor * 0.65));
        fogOut.lerp(new THREE.Color('#9ea9b5'), 0.28 * (1 - nightFactor * 0.6));
      } else if (weather === 'rain') {
        fogDensity = 0.0076;
        sunIntensity *= 0.68;
        zenithOut.multiplyScalar(0.75);
        horizonOut.multiplyScalar(0.8);
        fogOut.multiplyScalar(0.78);
      }

      // Compute graceful sun / moon arc across the Chongqing sky
      const isNightArc = h < 5.4 || h > 19.6;
      if (!isNightArc) {
        const dayT = (h - 5.4) / (19.6 - 5.4); // 0 sunrise East -> 1 sunset West
        const elev = Math.sin(dayT * Math.PI) * 0.88 + 0.14;
        const azim = lerp(-0.35, Math.PI + 0.35, dayT);
        sunDir.set(Math.cos(azim), elev, Math.sin(azim) * 0.72 - 0.35).normalize();
      } else {
        // Gentle cool moonlit rim from north-east so night roofs & cliffs still sculpt cleanly
        sunDir.set(0.42, 0.65, -0.58).normalize();
      }

      dirLight.position.copy(sunDir).multiplyScalar(48);
      dirLight.color.copy(sunColOut);
      dirLight.intensity = sunIntensity;

      hemiLight.color.copy(hemiSkyOut);
      hemiLight.groundColor.copy(hemiGndOut);
      hemiLight.intensity = hemiIntensity;

      rimLight.intensity = lerp(0.28, 0.42, nightFactor);

      fog.color.copy(fogOut);
      fog.density = fogDensity;

      skyUniforms.uZenith.value.copy(zenithOut);
      skyUniforms.uHorizon.value.copy(horizonOut);
      skyUniforms.uSunDir.value.copy(sunDir);
      skyUniforms.uSunColor.value.copy(sunColOut);
      skyUniforms.uNightFactor.value = nightFactor;
      skyUniforms.uTime.value = elapsed;

      return {
        sunDir,
        skyHorizonColor: horizonOut,
        sunColor: sunColOut,
        nightFactor,
      };
    },
  };
}
