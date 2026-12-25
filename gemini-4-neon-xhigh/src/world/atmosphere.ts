import * as THREE from 'three';
import { BOAT_CURVE, WATER_LEVEL, clamp, smoothstep } from './terrainMath';
import { ProceduralTextures } from './textures';

export type WeatherMode = 'petals' | 'clear' | 'rain';

export interface AtmosphereEnv {
  sunDir: THREE.Vector3;
  sunColor: THREE.Color;
  skyColor: THREE.Color;
  nightFactor: number;
  rainIntensity: number;
}

export interface AtmosphereSystem {
  group: THREE.Group;
  setTimeOfDay: (hours: number, instant?: boolean) => void;
  setWeather: (mode: WeatherMode) => void;
  spawnSkyLantern: (origin?: THREE.Vector3) => void;
  spawnWaterLantern: (startProgress?: number) => void;
  update: (time: number, dt: number) => AtmosphereEnv;
}

const skyVertexShader = /* glsl */ `
  varying vec3 vWorldDir;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const skyFragmentShader = /* glsl */ `
  uniform vec3 uTopColor;
  uniform vec3 uHorizonColor;
  uniform vec3 uBottomColor;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform float uNightFactor;
  uniform float uTime;

  varying vec3 vWorldDir;

  float hash3(vec3 p) {
    p = fract(p * vec3(443.8975, 397.2973, 491.1871));
    p += dot(p.zxy, p.yxz + 19.19);
    return fract(p.x * p.y * p.z);
  }

  void main() {
    vec3 dir = normalize(vWorldDir);
    float y = dir.y;

    vec3 col;
    if (y >= 0.0) {
      float t = pow(y, 0.55);
      col = mix(uHorizonColor, uTopColor, t);
    } else {
      float t = pow(clamp(-y, 0.0, 1.0), 0.6);
      col = mix(uHorizonColor, uBottomColor, t);
    }

    // Glowing Sun or Harvest Moon disc + warm atmospheric halo
    float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
    float disc = smoothstep(0.9965, 0.9988, sunDot);
    float halo = pow(sunDot, 12.0) * 0.42 + pow(sunDot, 90.0) * 0.65;
    vec3 celestialCol = mix(uSunColor, vec3(0.95, 0.94, 0.85), uNightFactor);
    col += celestialCol * (halo * (1.0 - uNightFactor * 0.45) + disc * 1.45);

    // Subtle twinkling stars high in the night sky
    if (uNightFactor > 0.15 && y > 0.05) {
      vec3 grid = floor(dir * 190.0);
      float r = hash3(grid);
      if (r > 0.9955) {
        float twinkle = 0.55 + 0.45 * sin(uTime * 2.8 + r * 200.0);
        col += vec3(0.92, 0.95, 1.0) * twinkle * smoothstep(0.15, 0.75, uNightFactor) * smoothstep(0.05, 0.3, y);
      }
    }

    gl_FragColor = vec4(col, 1.0);
  }
`;

interface SkyLanternItem {
  mesh: THREE.Group;
  age: number;
  maxAge: number;
  driftX: number;
  driftZ: number;
  riseSpeed: number;
  phase: number;
}

interface WaterLanternItem {
  mesh: THREE.Group;
  progress: number;
  speed: number;
  age: number;
  maxAge: number;
  lateralOffset: number;
  phase: number;
}

export function buildAtmosphere(
  scene: THREE.Scene,
  textures: ProceduralTextures,
  blossomOrigins: THREE.Vector3[]
): AtmosphereSystem {
  const group = new THREE.Group();
  group.name = 'AtmosphereSystem';

  // ------------------------------------------------------------
  // 1. Atmospheric Sky & Studio Gradient Dome
  // ------------------------------------------------------------
  const skyMat = new THREE.ShaderMaterial({
    vertexShader: skyVertexShader,
    fragmentShader: skyFragmentShader,
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTopColor: { value: new THREE.Color('#2d4368') },
      uHorizonColor: { value: new THREE.Color('#e8a674') },
      uBottomColor: { value: new THREE.Color('#1d1f26') },
      uSunDir: { value: new THREE.Vector3(0.7, 0.35, -0.5) },
      uSunColor: { value: new THREE.Color('#ffbe6b') },
      uNightFactor: { value: 0.25 },
      uTime: { value: 0 },
    },
  });
  const skyDome = new THREE.Mesh(new THREE.SphereGeometry(115, 32, 20), skyMat);
  group.add(skyDome);

  // Subtle scene fog tuned softly for depth
  const fog = new THREE.FogExp2('#c8a88c', 0.0075);
  scene.fog = fog;

  // ------------------------------------------------------------
  // 2. Dynamic Celestial & Studio Lighting Rig
  // ------------------------------------------------------------
  const keyLight = new THREE.DirectionalLight('#ffd090', 2.4);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.camera.near = 2;
  keyLight.shadow.camera.far = 75;
  keyLight.shadow.camera.left = -20;
  keyLight.shadow.camera.right = 20;
  keyLight.shadow.camera.top = 20;
  keyLight.shadow.camera.bottom = -20;
  keyLight.shadow.bias = -0.0005;
  keyLight.shadow.normalBias = 0.032;
  group.add(keyLight);

  const hemiLight = new THREE.HemisphereLight('#c4d8f2', '#4c463d', 0.9);
  group.add(hemiLight);

  const rimLight = new THREE.DirectionalLight('#7ea8d6', 0.65);
  rimLight.position.set(-18, 12, -16);
  group.add(rimLight);

  // ------------------------------------------------------------
  // 3. Delicate High-Altitude Auspicious Clouds (远山祥云)
  // ------------------------------------------------------------
  const cloudMat = new THREE.MeshStandardMaterial({
    color: '#fff6eb',
    roughness: 0.95,
    metalness: 0.0,
    transparent: true,
    opacity: 0.56,
  });

  const clouds: { obj: THREE.Group; radius: number; angle: number; speed: number; y: number }[] = [];
  // Gracefully distributed in the upper sky ring well clear of the foreground diorama view
  const cloudAngles = [-2.55, -1.95, -1.35, -0.75, -0.15, 2.75];
  cloudAngles.forEach((ang, c) => {
    const cg = new THREE.Group();
    const puffs = 5;
    for (let p = 0; p < puffs; p++) {
      const rx = (p - 2) * 0.65;
      const rad = 0.52 - Math.abs(p - 2) * 0.1;
      const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(rad, 1), cloudMat);
      puff.scale.set(1.65, 0.3, 0.85);
      puff.position.set(rx, Math.cos((p - 2) * 0.8) * 0.08, (p % 2 === 0 ? 1 : -1) * 0.14);
      cg.add(puff);
    }
    const radius = 24.5 + (c % 3) * 3.8;
    const y = 13.8 + (c % 3) * 1.9;
    cg.scale.setScalar(0.85 + (c % 3) * 0.22);
    group.add(cg);
    clouds.push({ obj: cg, radius, angle: ang, speed: 0.018 + (c % 2) * 0.008, y });
  });

  // ------------------------------------------------------------
  // 4. Drifting Blossom Petals (落英缤纷)
  // ------------------------------------------------------------
  const petalCount = 110;
  const petalPositions = new Float32Array(petalCount * 3);
  const petalVel = new Float32Array(petalCount * 3);
  const petalPhases = new Float32Array(petalCount);

  const resetPetal = (i: number, randomY = false) => {
    const src =
      blossomOrigins.length > 0 && Math.random() < 0.75
        ? blossomOrigins[Math.floor(Math.random() * blossomOrigins.length)]
        : new THREE.Vector3((Math.random() - 0.5) * 24, 5.5, (Math.random() - 0.5) * 24);
    petalPositions[i * 3] = src.x + (Math.random() - 0.5) * 3.8;
    petalPositions[i * 3 + 1] = randomY ? 0.5 + Math.random() * 6.5 : src.y + Math.random() * 2.2;
    petalPositions[i * 3 + 2] = src.z + (Math.random() - 0.5) * 3.8;
    petalVel[i * 3] = 0.25 + Math.random() * 0.35;
    petalVel[i * 3 + 1] = -(0.32 + Math.random() * 0.28);
    petalVel[i * 3 + 2] = (Math.random() - 0.5) * 0.35;
    petalPhases[i] = Math.random() * 6.28;
  };
  for (let i = 0; i < petalCount; i++) resetPetal(i, true);

  const petalGeom = new THREE.BufferGeometry();
  petalGeom.setAttribute('position', new THREE.BufferAttribute(petalPositions, 3));
  const petalMat = new THREE.PointsMaterial({
    map: textures.petalSprite,
    size: 0.26,
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
  });
  const petalPoints = new THREE.Points(petalGeom, petalMat);
  group.add(petalPoints);

  // ------------------------------------------------------------
  // 5. Twinkling Dusk & Night Fireflies (萤火虫)
  // ------------------------------------------------------------
  const fireflyCount = 68;
  const ffPositions = new Float32Array(fireflyCount * 3);
  const ffBase = new Float32Array(fireflyCount * 3);
  const ffPhase = new Float32Array(fireflyCount);

  for (let i = 0; i < fireflyCount; i++) {
    const fx = (Math.random() - 0.5) * 23;
    const fz = (Math.random() - 0.5) * 23;
    const fy = 0.55 + Math.random() * 3.2;
    ffBase[i * 3] = fx;
    ffBase[i * 3 + 1] = fy;
    ffBase[i * 3 + 2] = fz;
    ffPositions[i * 3] = fx;
    ffPositions[i * 3 + 1] = fy;
    ffPositions[i * 3 + 2] = fz;
    ffPhase[i] = Math.random() * 6.28;
  }

  const ffGeom = new THREE.BufferGeometry();
  ffGeom.setAttribute('position', new THREE.BufferAttribute(ffPositions, 3));
  const ffMat = new THREE.PointsMaterial({
    map: textures.glowSprite,
    color: '#ffe278',
    size: 0.34,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const fireflies = new THREE.Points(ffGeom, ffMat);
  group.add(fireflies);

  // ------------------------------------------------------------
  // 6. Misty Jiangnan Rain Streaks (烟雨江南)
  // ------------------------------------------------------------
  const rainCount = 420;
  const rainPos = new Float32Array(rainCount * 6);
  const rainSeeds = new Float32Array(rainCount * 3);
  for (let i = 0; i < rainCount; i++) {
    rainSeeds[i * 3] = (Math.random() - 0.5) * 29;
    rainSeeds[i * 3 + 1] = Math.random() * 14;
    rainSeeds[i * 3 + 2] = (Math.random() - 0.5) * 29;
  }
  const rainGeom = new THREE.BufferGeometry();
  rainGeom.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
  const rainMat = new THREE.LineBasicMaterial({
    color: '#d4e4f0',
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const rainLines = new THREE.LineSegments(rainGeom, rainMat);
  group.add(rainLines);

  // ------------------------------------------------------------
  // 7. Magical Sky Lanterns (孔明灯) & Floating Water Lotus Lanterns (河灯)
  // ------------------------------------------------------------
  const skyLanterns: SkyLanternItem[] = [];
  const waterLanterns: WaterLanternItem[] = [];

  const skyLanternShellMat = new THREE.MeshStandardMaterial({
    color: '#ff963c',
    emissive: '#ff7020',
    emissiveIntensity: 2.1,
    roughness: 0.45,
    transparent: true,
    opacity: 0.94,
    side: THREE.DoubleSide,
  });

  const waterLanternPetalMat = new THREE.MeshStandardMaterial({
    color: '#ff9ab8',
    emissive: '#ff7840',
    emissiveIntensity: 1.5,
    roughness: 0.45,
    side: THREE.DoubleSide,
  });

  const waterLanternFlameMat = new THREE.MeshBasicMaterial({
    color: '#fff2ba',
  });

  const spawnSkyLantern = (origin?: THREE.Vector3) => {
    const lg = new THREE.Group();
    const shell = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.11, 0.34, 8, 1, false),
      skyLanternShellMat
    );
    lg.add(shell);

    const halo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: textures.glowSprite,
        color: '#ffb454',
        transparent: true,
        opacity: 0.78,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    halo.scale.set(1.05, 1.05, 1);
    halo.position.y = -0.05;
    lg.add(halo);

    const start = origin
      ? origin.clone()
      : new THREE.Vector3(
          (Math.random() - 0.5) * 14,
          1.4 + Math.random() * 1.4,
          (Math.random() - 0.5) * 14
        );
    lg.position.copy(start);
    group.add(lg);

    skyLanterns.push({
      mesh: lg,
      age: 0,
      maxAge: 18 + Math.random() * 8,
      driftX: (Math.random() - 0.3) * 0.32,
      driftZ: (Math.random() - 0.5) * 0.28,
      riseSpeed: 0.62 + Math.random() * 0.34,
      phase: Math.random() * 6.28,
    });

    // Keep pool tidy
    if (skyLanterns.length > 26) {
      const oldest = skyLanterns.shift()!;
      group.remove(oldest.mesh);
    }
  };

  const spawnWaterLantern = (startProgress?: number) => {
    const wg = new THREE.Group();
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.14, 0.04, 8),
      new THREE.MeshStandardMaterial({ color: '#3b6e44', roughness: 0.7 })
    );
    wg.add(base);

    const pGeom = new THREE.ConeGeometry(0.055, 0.14, 4);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const p = new THREE.Mesh(pGeom, waterLanternPetalMat);
      p.position.set(Math.cos(a) * 0.09, 0.06, Math.sin(a) * 0.09);
      p.rotation.y = -a;
      p.rotation.z = -0.52;
      wg.add(p);
    }

    const flame = new THREE.Mesh(new THREE.SphereGeometry(0.045, 7, 6), waterLanternFlameMat);
    flame.position.y = 0.09;
    wg.add(flame);

    const halo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: textures.glowSprite,
        color: '#ffb464',
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    halo.scale.set(0.68, 0.68, 1);
    halo.position.y = 0.11;
    wg.add(halo);

    const prog = startProgress ?? Math.random();
    const pt = BOAT_CURVE.getPointAt(prog);
    wg.position.set(pt.x, WATER_LEVEL + 0.03, pt.z);
    group.add(wg);

    waterLanterns.push({
      mesh: wg,
      progress: prog,
      speed: 0.0085 + Math.random() * 0.003,
      age: 0,
      maxAge: 65,
      lateralOffset: (Math.random() - 0.5) * 1.15,
      phase: Math.random() * 6.28,
    });

    if (waterLanterns.length > 20) {
      const oldest = waterLanterns.shift()!;
      group.remove(oldest.mesh);
    }
  };

  // Seed 4 warm Kongming Sky Lanterns already aloft gently drifting when transitioning to Night
  // plus 5 initial floating Water Lotus Lanterns along the Jade Canal
  for (let i = 0; i < 5; i++) {
    spawnWaterLantern(i / 5 + 0.1);
  }

  // ------------------------------------------------------------
  // 8. State & Smooth 24-Hour Lighting Interpolation
  // ------------------------------------------------------------
  let targetHours = 17.2; // Default: Golden Hour Sunset!
  let currentHours = 17.2;
  let weatherMode: WeatherMode = 'petals';
  let currentRain = 0;
  let autoSkyLanternTimer = 0;

  interface MoodKeyframe {
    hour: number;
    top: THREE.Color;
    horizon: THREE.Color;
    bottom: THREE.Color;
    sunColor: THREE.Color;
    keyIntensity: number;
    hemiSky: THREE.Color;
    hemiGround: THREE.Color;
    hemiIntensity: number;
    fogColor: THREE.Color;
    fogDensity: number;
    cloudTint: THREE.Color;
  }

  const keyframes: MoodKeyframe[] = [
    {
      hour: 0.0, // Midnight Lantern Night
      top: new THREE.Color('#091124'),
      horizon: new THREE.Color('#182844'),
      bottom: new THREE.Color('#0b1018'),
      sunColor: new THREE.Color('#9cbef0'),
      keyIntensity: 0.85,
      hemiSky: new THREE.Color('#344e78'),
      hemiGround: new THREE.Color('#1a1c24'),
      hemiIntensity: 0.45,
      fogColor: new THREE.Color('#131e33'),
      fogDensity: 0.0095,
      cloudTint: new THREE.Color('#475c7a'),
    },
    {
      hour: 6.2, // Misty Celadon-Rose Dawn
      top: new THREE.Color('#4e7296'),
      horizon: new THREE.Color('#f0c2a8'),
      bottom: new THREE.Color('#27313b'),
      sunColor: new THREE.Color('#ffcca2'),
      keyIntensity: 1.9,
      hemiSky: new THREE.Color('#d2e2ee'),
      hemiGround: new THREE.Color('#5a544a'),
      hemiIntensity: 0.92,
      fogColor: new THREE.Color('#d8c4b8'),
      fogDensity: 0.009,
      cloudTint: new THREE.Color('#fae2d2'),
    },
    {
      hour: 12.5, // Crisp Sunlit Jade Noon
      top: new THREE.Color('#4d85b8'),
      horizon: new THREE.Color('#cfe4ea'),
      bottom: new THREE.Color('#38464c'),
      sunColor: new THREE.Color('#fff5e0'),
      keyIntensity: 2.75,
      hemiSky: new THREE.Color('#d8eef8'),
      hemiGround: new THREE.Color('#5d6552'),
      hemiIntensity: 1.05,
      fogColor: new THREE.Color('#c8dce0'),
      fogDensity: 0.0055,
      cloudTint: new THREE.Color('#ffffff'),
    },
    {
      hour: 17.3, // Rich Golden Hour Sunset (Hero Mood!)
      top: new THREE.Color('#2d4266'),
      horizon: new THREE.Color('#e89e64'),
      bottom: new THREE.Color('#1f2129'),
      sunColor: new THREE.Color('#ffbe6e'),
      keyIntensity: 2.55,
      hemiSky: new THREE.Color('#f2c092'),
      hemiGround: new THREE.Color('#4b3c34'),
      hemiIntensity: 0.86,
      fogColor: new THREE.Color('#c9956e'),
      fogDensity: 0.0072,
      cloudTint: new THREE.Color('#ffd9b0'),
    },
    {
      hour: 21.5, // Deep Lantern Moonlit Night
      top: new THREE.Color('#060c1c'),
      horizon: new THREE.Color('#132240'),
      bottom: new THREE.Color('#080d16'),
      sunColor: new THREE.Color('#9ec4f8'),
      keyIntensity: 0.78,
      hemiSky: new THREE.Color('#304b78'),
      hemiGround: new THREE.Color('#141720'),
      hemiIntensity: 0.42,
      fogColor: new THREE.Color('#101b30'),
      fogDensity: 0.0085,
      cloudTint: new THREE.Color('#3e5578'),
    },
    {
      hour: 24.0, // Wrap back to Midnight
      top: new THREE.Color('#091124'),
      horizon: new THREE.Color('#182844'),
      bottom: new THREE.Color('#0b1018'),
      sunColor: new THREE.Color('#9cbef0'),
      keyIntensity: 0.85,
      hemiSky: new THREE.Color('#344e78'),
      hemiGround: new THREE.Color('#1a1c24'),
      hemiIntensity: 0.45,
      fogColor: new THREE.Color('#131e33'),
      fogDensity: 0.0095,
      cloudTint: new THREE.Color('#475c7a'),
    },
  ];

  const envTop = new THREE.Color();
  const envHorizon = new THREE.Color();
  const envBottom = new THREE.Color();
  const envSunColor = new THREE.Color();
  const envHemiSky = new THREE.Color();
  const envHemiGround = new THREE.Color();
  const envFog = new THREE.Color();
  const envCloud = new THREE.Color();
  const sunDir = new THREE.Vector3();
  const tmpPt = new THREE.Vector3();
  const tmpTan = new THREE.Vector3();

  return {
    group,
    setTimeOfDay(hours, instant = false) {
      targetHours = ((hours % 24) + 24) % 24;
      if (instant) currentHours = targetHours;
    },
    setWeather(mode) {
      weatherMode = mode;
    },
    spawnSkyLantern,
    spawnWaterLantern,
    update(time, dt) {
      // Smoothly interpolate hours (taking shortest wrap-around path)
      let diff = targetHours - currentHours;
      if (diff > 12) diff -= 24;
      if (diff < -12) diff += 24;
      currentHours = ((currentHours + diff * Math.min(1, dt * 3.5)) % 24 + 24) % 24;

      // Locate surrounding lighting keyframes
      let k0 = keyframes[0];
      let k1 = keyframes[1];
      for (let i = 0; i < keyframes.length - 1; i++) {
        if (currentHours >= keyframes[i].hour && currentHours <= keyframes[i + 1].hour) {
          k0 = keyframes[i];
          k1 = keyframes[i + 1];
          break;
        }
      }
      const span = Math.max(0.001, k1.hour - k0.hour);
      const t = smoothstep(0, 1, (currentHours - k0.hour) / span);

      envTop.copy(k0.top).lerp(k1.top, t);
      envHorizon.copy(k0.horizon).lerp(k1.horizon, t);
      envBottom.copy(k0.bottom).lerp(k1.bottom, t);
      envSunColor.copy(k0.sunColor).lerp(k1.sunColor, t);
      envHemiSky.copy(k0.hemiSky).lerp(k1.hemiSky, t);
      envHemiGround.copy(k0.hemiGround).lerp(k1.hemiGround, t);
      envFog.copy(k0.fogColor).lerp(k1.fogColor, t);
      envCloud.copy(k0.cloudTint).lerp(k1.cloudTint, t);

      // Compute nightFactor (0 = bright noon, ~0.48 = golden hour, 1 = deep night)
      const dayElevation = Math.sin(((currentHours - 6.0) / 12.0) * Math.PI);
      const nightFactor = clamp(1 - smoothstep(-0.18, 0.58, dayElevation), 0, 1);

      // Smooth rain transition
      const targetRain = weatherMode === 'rain' ? 1 : 0;
      currentRain += (targetRain - currentRain) * Math.min(1, dt * 2.5);

      // Rain cools and mists the atmosphere slightly (烟雨江南 feel!)
      if (currentRain > 0.01) {
        const mistyGrey = new THREE.Color('#697c88').lerp(new THREE.Color('#1b2738'), nightFactor);
        envTop.lerp(mistyGrey, currentRain * 0.52);
        envHorizon.lerp(mistyGrey, currentRain * 0.45);
        envFog.lerp(mistyGrey, currentRain * 0.55);
      }

      // Compute celestial Sun/Moon light position so shadows remain sculptural and clear
      if (nightFactor < 0.72) {
        // Sun arc across southern/eastern-western sky
        const sunAz = ((currentHours - 6.0) / 12.0) * Math.PI; // 0 East -> PI West
        const elev = Math.max(0.26, Math.sin(clamp(sunAz, 0, Math.PI)) * 1.15);
        sunDir.set(Math.cos(sunAz) * 1.15, elev, 0.65).normalize();
      } else {
        // Harvest Moon high in the northwestern/northern sky casting silver shadows
        sunDir.set(-0.55, 0.88, 0.55).normalize();
      }

      keyLight.position.copy(sunDir).multiplyScalar(28);
      keyLight.color.copy(envSunColor);
      keyLight.intensity =
        THREE.MathUtils.lerp(k0.keyIntensity, k1.keyIntensity, t) * (1 - currentRain * 0.35);

      hemiLight.color.copy(envHemiSky);
      hemiLight.groundColor.copy(envHemiGround);
      hemiLight.intensity = THREE.MathUtils.lerp(k0.hemiIntensity, k1.hemiIntensity, t);

      rimLight.color.copy(envHorizon);
      rimLight.intensity = 0.45 + (1 - nightFactor) * 0.35;

      skyMat.uniforms.uTopColor.value.copy(envTop);
      skyMat.uniforms.uHorizonColor.value.copy(envHorizon);
      skyMat.uniforms.uBottomColor.value.copy(envBottom);
      skyMat.uniforms.uSunDir.value.copy(sunDir);
      skyMat.uniforms.uSunColor.value.copy(envSunColor);
      skyMat.uniforms.uNightFactor.value = nightFactor;
      skyMat.uniforms.uTime.value = time;

      fog.color.copy(envFog);
      fog.density = THREE.MathUtils.lerp(k0.fogDensity, k1.fogDensity, t) + currentRain * 0.0055;
      cloudMat.color.copy(envCloud);

      // Update drifting Auspicious Clouds
      for (const c of clouds) {
        c.angle += c.speed * dt;
        c.obj.position.set(
          Math.cos(c.angle) * c.radius,
          c.y + Math.sin(time * 0.45 + c.angle * 2) * 0.32,
          Math.sin(c.angle) * c.radius
        );
        c.obj.lookAt(0, c.y, 0);
      }

      // Update Blossom Petals
      const petalOpacityTarget = weatherMode === 'petals' ? 0.88 : weatherMode === 'clear' ? 0.22 : 0.0;
      petalMat.opacity += (petalOpacityTarget - petalMat.opacity) * Math.min(1, dt * 3.0);
      if (petalMat.opacity > 0.02) {
        const pArr = petalGeom.attributes.position.array as Float32Array;
        for (let i = 0; i < petalCount; i++) {
          const ph = petalPhases[i];
          pArr[i * 3] += (petalVel[i * 3] + Math.sin(time * 1.4 + ph) * 0.32) * dt;
          pArr[i * 3 + 1] += petalVel[i * 3 + 1] * dt;
          pArr[i * 3 + 2] += (petalVel[i * 3 + 2] + Math.cos(time * 1.1 + ph) * 0.25) * dt;
          if (pArr[i * 3 + 1] < 0.05 || Math.abs(pArr[i * 3]) > 15 || Math.abs(pArr[i * 3 + 2]) > 15) {
            resetPetal(i, false);
          }
        }
        petalGeom.attributes.position.needsUpdate = true;
      }

      // Update Twinkling Fireflies (alive at golden hour & night!)
      const ffTarget = smoothstep(0.28, 0.78, nightFactor) * (1 - currentRain * 0.75);
      ffMat.opacity = ffTarget * (0.72 + 0.28 * Math.sin(time * 3.2));
      if (ffMat.opacity > 0.02) {
        const arr = ffGeom.attributes.position.array as Float32Array;
        for (let i = 0; i < fireflyCount; i++) {
          const ph = ffPhase[i];
          arr[i * 3] = ffBase[i * 3] + Math.sin(time * 0.85 + ph) * 0.65;
          arr[i * 3 + 1] = ffBase[i * 3 + 1] + Math.sin(time * 1.4 + ph * 1.7) * 0.38;
          arr[i * 3 + 2] = ffBase[i * 3 + 2] + Math.cos(time * 0.78 + ph * 1.3) * 0.65;
        }
        ffGeom.attributes.position.needsUpdate = true;
      }

      // Update Misty Jiangnan Rain
      rainMat.opacity = currentRain * 0.42;
      if (currentRain > 0.02) {
        const rArr = rainGeom.attributes.position.array as Float32Array;
        for (let i = 0; i < rainCount; i++) {
          rainSeeds[i * 3 + 1] -= dt * 13.5;
          rainSeeds[i * 3] += dt * 1.4;
          if (rainSeeds[i * 3 + 1] < 0) {
            rainSeeds[i * 3] = (Math.random() - 0.5) * 29;
            rainSeeds[i * 3 + 1] = 12 + Math.random() * 4;
            rainSeeds[i * 3 + 2] = (Math.random() - 0.5) * 29;
          }
          const rx = rainSeeds[i * 3];
          const ry = rainSeeds[i * 3 + 1];
          const rz = rainSeeds[i * 3 + 2];
          rArr[i * 6] = rx;
          rArr[i * 6 + 1] = ry;
          rArr[i * 6 + 2] = rz;
          rArr[i * 6 + 3] = rx - 0.08;
          rArr[i * 6 + 4] = ry + 0.68;
          rArr[i * 6 + 5] = rz - 0.04;
        }
        rainGeom.attributes.position.needsUpdate = true;
      }

      // Automatic gentle Sky Lantern releases during Lantern Night!
      if (nightFactor > 0.65 && currentRain < 0.4) {
        autoSkyLanternTimer += dt;
        if (autoSkyLanternTimer > 3.6 && skyLanterns.length < 10) {
          autoSkyLanternTimer = 0;
          spawnSkyLantern();
        }
      }

      // Animate rising Kongming Sky Lanterns
      for (let i = skyLanterns.length - 1; i >= 0; i--) {
        const sl = skyLanterns[i];
        sl.age += dt;
        sl.mesh.position.x += (sl.driftX + Math.sin(time * 0.75 + sl.phase) * 0.14) * dt;
        sl.mesh.position.y += sl.riseSpeed * dt;
        sl.mesh.position.z += (sl.driftZ + Math.cos(time * 0.68 + sl.phase) * 0.14) * dt;
        sl.mesh.rotation.z = Math.sin(time * 1.4 + sl.phase) * 0.08;
        sl.mesh.rotation.y += dt * 0.25;

        const fadeOut = sl.age > sl.maxAge - 3 ? Math.max(0, (sl.maxAge - sl.age) / 3) : 1;
        sl.mesh.scale.setScalar(Math.min(1, sl.age * 1.8) * fadeOut);
        if (sl.age >= sl.maxAge) {
          group.remove(sl.mesh);
          skyLanterns.splice(i, 1);
        }
      }

      // Animate Floating Water Lotus Lanterns along the Jade Canal
      waterLanternPetalMat.emissiveIntensity = THREE.MathUtils.lerp(0.45, 2.1, nightFactor);
      for (let i = waterLanterns.length - 1; i >= 0; i--) {
        const wl = waterLanterns[i];
        wl.age += dt;
        wl.progress = (wl.progress + wl.speed * dt) % 1;
        BOAT_CURVE.getPointAt(wl.progress, tmpPt);
        BOAT_CURVE.getTangentAt(wl.progress, tmpTan);
        const perpX = -tmpTan.z;
        const perpZ = tmpTan.x;

        wl.mesh.position.set(
          tmpPt.x + perpX * wl.lateralOffset,
          WATER_LEVEL + 0.035 + Math.sin(time * 2.2 + wl.phase) * 0.015,
          tmpPt.z + perpZ * wl.lateralOffset
        );
        wl.mesh.rotation.y += dt * 0.32;
      }

      return {
        sunDir: sunDir.clone(),
        sunColor: envSunColor.clone(),
        skyColor: envHorizon.clone().lerp(envTop, 0.35),
        nightFactor,
        rainIntensity: currentRain,
      };
    },
  };
}
