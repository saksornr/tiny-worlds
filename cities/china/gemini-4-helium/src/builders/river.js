import * as THREE from 'three';
import {
  DIORAMA_HALF_W,
  WATER_Y,
  riverNorthZ,
  riverSouthZ,
} from '../core/terrain.js';

export function buildRiverAndFleet(textures) {
  const group = new THREE.Group();
  group.name = 'jialing-river-and-fleet';

  const emissiveMaterials = [];

  // === 1. Custom GLSL Jialing River Surface Shader ===
  const segX = 88;
  const segZ = 34;
  const geo = new THREE.BufferGeometry();
  const pos = [];
  const uv = [];
  const idx = [];

  for (let iz = 0; iz <= segZ; iz++) {
    const vz = iz / segZ;
    for (let ix = 0; ix <= segX; ix++) {
      const vx = ix / segX;
      const x = -DIORAMA_HALF_W + vx * DIORAMA_HALF_W * 2;
      const zN = riverNorthZ(x) - 0.15;
      const zS = riverSouthZ(x) + 0.15;
      const z = zN + (zS - zN) * vz;
      pos.push(x, WATER_Y, z);
      uv.push(vx, vz); // vz: 0 = north bank, 1 = south bank
    }
  }
  const cols = segX + 1;
  for (let iz = 0; iz < segZ; iz++) {
    for (let ix = 0; ix < segX; ix++) {
      const a = iz * cols + ix;
      const b = a + 1;
      const c = a + cols;
      const d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
  }
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();

  const riverUniforms = {
    uTime: { value: 0 },
    uDeepColor: { value: new THREE.Color('#0d3138') },
    uShallowColor: { value: new THREE.Color('#216164') },
    uGlintColor: { value: new THREE.Color('#ffc788') },
    uSunDir: { value: new THREE.Vector3(0.65, 0.45, 0.52).normalize() },
    uNightFactor: { value: 0.45 },
    uRainFactor: { value: 0.0 },
    uBoat1: { value: new THREE.Vector2(0, 10) },
    uBoat2: { value: new THREE.Vector2(-10, 14) },
  };

  const riverMat = new THREE.ShaderMaterial({
    uniforms: riverUniforms,
    transparent: true,
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying float vWave;
      void main() {
        vUv = uv;
        vec3 p = position;
        float w1 = sin(p.x * 0.42 + uTime * 1.15 + p.z * 0.18) * 0.055;
        float w2 = cos(p.z * 0.65 - uTime * 0.85 + p.x * 0.25) * 0.04;
        float w3 = sin((p.x + p.z) * 1.1 - uTime * 1.8) * 0.018;
        float wave = w1 + w2 + w3;
        p.y += wave;
        vWave = wave;
        vec4 wp = modelMatrix * vec4(p, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uDeepColor;
      uniform vec3 uShallowColor;
      uniform vec3 uGlintColor;
      uniform vec3 uSunDir;
      uniform float uNightFactor;
      uniform float uRainFactor;
      uniform vec2 uBoat1;
      uniform vec2 uBoat2;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying float vWave;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }

      float rippleNoise(vec2 p) {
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
        vec2 p = vWorldPos.xz;
        float flowX = p.x - uTime * 1.35;

        // Multi-octave flowing surface normal perturbation
        float n1 = rippleNoise(vec2(flowX * 0.65, p.y * 0.9));
        float n2 = rippleNoise(vec2(flowX * 1.45 - uTime * 0.4, p.y * 1.7 + 4.2));
        float n3 = rippleNoise(vec2(flowX * 2.8 + uTime * 0.6, p.y * 2.4 - 1.9));
        float surf = n1 * 0.5 + n2 * 0.32 + n3 * 0.18;

        vec3 N = normalize(vec3((n1 - n2) * 0.38, 1.0, (n2 - n3) * 0.42));
        vec3 V = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.8);

        // Depth gradient: shallower jade along banks, rich moody slate-teal/cobalt mid-channel
        float bankDist = min(vUv.y, 1.0 - vUv.y);
        float depthMix = smoothstep(0.0, 0.36, bankDist);
        vec3 col = mix(uShallowColor, uDeepColor, depthMix);

        // Luminous sky reflection bounce so night water reads as liquid cobalt mirror, never pitch black!
        vec3 skyRefl = mix(vec3(0.08, 0.16, 0.32), vec3(0.32, 0.42, 0.56), 1.0 - uNightFactor);
        col = mix(col, skyRefl, fresnel * (0.48 + 0.18 * surf));

        // Gentle specular sun/moon glint across flowing water
        vec3 H = normalize(uSunDir + V);
        float spec = pow(max(dot(N, H), 0.0), 34.0);
        col += uGlintColor * spec * (0.72 + uNightFactor * 0.25);

        // Crisp vertical shimmering city reflections (Hongyadong golden-crimson light pillars!)
        float hx = smoothstep(9.5, 1.5, abs(p.x - 1.5));
        float hz = smoothstep(0.0, 0.08, vUv.y) * smoothstep(0.86, 0.08, vUv.y);
        float fineRipple = 0.6 + 0.4 * sin(p.y * 5.2 - uTime * 2.2 + n1 * 3.8);
        float streak = 0.55 + 0.45 * sin(p.x * 2.4 + n2 * 1.4);
        float hongyaRefl = hx * hz * fineRipple * streak * (0.32 + uNightFactor * 0.92);
        col += vec3(1.0, 0.52, 0.18) * hongyaRefl * 0.62;
        col += vec3(0.95, 0.24, 0.12) * hx * hz * (1.0 - streak) * (0.18 + uNightFactor * 0.45);

        // Subtle emerald reflection from Liziba West glow
        float lx = smoothstep(4.5, 0.6, abs(p.x + 20.0));
        col += vec3(0.28, 0.85, 0.62) * lx * smoothstep(0.0, 0.1, vUv.y) * smoothstep(0.55, 0.1, vUv.y) * fineRipple * uNightFactor * 0.3;

        // Crimson Qiansimen Bridge pylon vertical reflection near X = 14.8
        float bx = smoothstep(3.6, 0.5, abs(p.x - 14.8));
        float bRefl = bx * fineRipple * (0.24 + uNightFactor * 0.55);
        col += vec3(0.96, 0.26, 0.18) * bRefl * 0.48;

        // Cruise boat local amber reflection pool & graceful V-wake foam
        float d1 = length(vec2((p.x - uBoat1.x) * 0.55, p.y - uBoat1.y));
        col += vec3(1.0, 0.72, 0.3) * smoothstep(5.8, 0.4, d1) * (0.24 + uNightFactor * 0.58) * fineRipple;
        float wakeX1 = p.x - uBoat1.x; // trails behind moving +X
        if (wakeX1 < 0.0 && wakeX1 > -8.5) {
          float spread = 0.52 + abs(wakeX1) * 0.2;
          float edgeDiff = abs(abs(p.y - uBoat1.y) - spread);
          float wakeFoam = smoothstep(0.52, 0.06, edgeDiff) * smoothstep(-8.5, -0.5, wakeX1);
          col = mix(col, vec3(0.86, 0.94, 0.95), wakeFoam * 0.48);
        }

        // Barge wake ripple (moving -X)
        float wakeX2 = p.x - uBoat2.x;
        if (wakeX2 > 0.0 && wakeX2 < 5.0) {
          float spread2 = 0.32 + wakeX2 * 0.16;
          float edgeDiff2 = abs(abs(p.y - uBoat2.y) - spread2);
          float wf2 = smoothstep(0.42, 0.04, edgeDiff2) * smoothstep(5.0, 0.3, wakeX2);
          col = mix(col, vec3(0.84, 0.92, 0.92), wf2 * 0.34);
        }

        // Dynamic expanding rain ripple rings in Misty Rain mode!
        if (uRainFactor > 0.01) {
          vec2 cell = floor(p * 1.15);
          vec2 f = fract(p * 1.15) - 0.5;
          float seed = hash(cell);
          float t = fract(uTime * 0.95 + seed);
          float d = length(f);
          float ring = smoothstep(0.055, 0.0, abs(d - t * 0.45)) * (1.0 - t);
          col += vec3(0.86, 0.93, 0.95) * ring * uRainFactor * 0.52;
        }

        // Delicate shoreline foam hugging north & south retaining walls
        float foamNoise = 0.5 + 0.5 * sin(p.x * 1.9 + uTime * 1.4 + surf * 4.0);
        float shoreFoam = smoothstep(0.04, 0.004, bankDist) * (0.45 + 0.55 * foamNoise);
        col = mix(col, vec3(0.84, 0.9, 0.91), shoreFoam * 0.45);

        float alpha = mix(0.86, 0.95, uNightFactor * 0.45 + depthMix * 0.25);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });

  const waterMesh = new THREE.Mesh(geo, riverMat);
  waterMesh.name = 'jialing-water';
  group.add(waterMesh);

  // === 2. Two-Rivers Night Cruise Ship (两江夜游) ===
  const cruise = new THREE.Group();
  cruise.name = 'two-rivers-cruise';
  const hullWhite = new THREE.MeshStandardMaterial({ color: 0xf4efe5, roughness: 0.32, metalness: 0.18 });
  const hullDark = new THREE.MeshStandardMaterial({ color: 0x202736, roughness: 0.52 });
  const cruiseGold = new THREE.MeshStandardMaterial({
    color: 0xffd268,
    emissive: 0xffa42c,
    emissiveIntensity: 1.35,
    roughness: 0.3,
    metalness: 0.55,
  });
  emissiveMaterials.push({ mat: cruiseGold, base: 1.4, kind: 'lantern' });
  const cruiseWin = new THREE.MeshStandardMaterial({
    color: 0xffebad,
    emissive: 0xffc055,
    emissiveIntensity: 1.45,
    roughness: 0.2,
  });
  emissiveMaterials.push({ mat: cruiseWin, base: 1.45, kind: 'window' });
  const cruiseRed = new THREE.MeshStandardMaterial({ color: 0xc22b1e, roughness: 0.45 });

  // Sculpted tapered luxury boat hull pointing cleanly downstream (+X) via ExtrudeGeometry!
  const hullShape = new THREE.Shape();
  hullShape.moveTo(-3.6, -1.02);
  hullShape.lineTo(2.4, -1.06);
  hullShape.quadraticCurveTo(3.9, -0.78, 4.75, 0.0);
  hullShape.quadraticCurveTo(3.9, 0.78, 2.4, 1.06);
  hullShape.lineTo(-3.6, 1.02);
  hullShape.quadraticCurveTo(-3.9, 0.0, -3.6, -1.02);

  const hullGeo = new THREE.ExtrudeGeometry(hullShape, {
    depth: 0.78,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.04,
    bevelSegments: 2,
  });
  hullGeo.rotateX(Math.PI * 0.5);
  const hullMesh = new THREE.Mesh(hullGeo, hullWhite);
  hullMesh.position.y = 0.72;
  hullMesh.castShadow = true;
  cruise.add(hullMesh);

  const wlGeo = new THREE.ExtrudeGeometry(hullShape, { depth: 0.24, bevelEnabled: false });
  wlGeo.rotateX(Math.PI * 0.5);
  const waterline = new THREE.Mesh(wlGeo, hullDark);
  waterline.scale.set(1.01, 1.0, 1.02);
  waterline.position.y = 0.16;
  cruise.add(waterline);

  // Deck 1 & Deck 2 lit luxury cabins
  const deck1 = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.72, 1.92), hullWhite);
  deck1.position.set(-0.35, 1.08, 0);
  deck1.castShadow = true;
  cruise.add(deck1);
  const deck1Win = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.38, 1.96), cruiseWin);
  deck1Win.position.set(-0.35, 1.12, 0);
  cruise.add(deck1Win);

  const deck2 = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.65, 1.62), hullWhite);
  deck2.position.set(-0.5, 1.75, 0);
  deck2.castShadow = true;
  cruise.add(deck2);
  const deck2Win = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.32, 1.66), cruiseWin);
  deck2Win.position.set(-0.5, 1.78, 0);
  cruise.add(deck2Win);

  // Iconic golden upturned traditional pavilion crown on top deck!
  const pavCrown = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.18, 1.9), cruiseRed);
  pavCrown.position.set(-0.5, 2.18, 0);
  cruise.add(pavCrown);
  const pavTrim = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.12, 2.1), cruiseGold);
  pavTrim.position.set(-0.5, 2.34, 0);
  cruise.add(pavTrim);
  const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.12, 0.9, 6), cruiseGold);
  spire.position.set(1.2, 2.45, 0);
  cruise.add(spire);

  // Glowing golden outline string along hull gunwale
  const trimBand = new THREE.Mesh(new THREE.BoxGeometry(6.95, 0.08, 2.28), cruiseGold);
  trimBand.position.set(-0.3, 0.76, 0);
  cruise.add(trimBand);
  const trimBand2 = new THREE.Mesh(new THREE.BoxGeometry(5.95, 0.07, 2.02), cruiseGold);
  trimBand2.position.set(-0.35, 1.44, 0);
  cruise.add(trimBand2);

  // Soft warm glow sprite hovering at cruise center
  const cruiseHalo = new THREE.Sprite(new THREE.SpriteMaterial({
    map: textures.glowSprite,
    color: 0xffb34d,
    transparent: true,
    opacity: 0.38,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  }));
  cruiseHalo.scale.set(7.5, 3.8, 1);
  cruiseHalo.position.set(-0.2, 1.35, 0);
  cruise.add(cruiseHalo);

  group.add(cruise);

  // === 3. Rustic Wooden River Cargo Barge / Sampan (opposite lane) ===
  const barge = new THREE.Group();
  barge.name = 'cargo-barge';
  const bargeWood = new THREE.MeshStandardMaterial({ color: 0x4b3526, roughness: 0.88 });
  const tarpMat = new THREE.MeshStandardMaterial({ color: 0x2a5a68, roughness: 0.85 });
  const bargeHull = new THREE.Mesh(new THREE.BoxGeometry(4.1, 0.56, 1.35), bargeWood);
  bargeHull.position.y = 0.16;
  bargeHull.castShadow = true;
  barge.add(bargeHull);
  const tarp = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 1.9, 8, 1, false, 0, Math.PI), tarpMat);
  tarp.rotation.set(Math.PI * 0.5, 0, Math.PI * 0.5);
  tarp.position.set(-0.35, 0.44, 0);
  tarp.castShadow = true;
  barge.add(tarp);
  const wheelhouse = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.82, 0.92), hullWhite);
  wheelhouse.position.set(1.15, 0.72, 0);
  barge.add(wheelhouse);
  const cabinLight = new THREE.Mesh(new THREE.BoxGeometry(0.89, 0.28, 0.65), cruiseWin);
  cabinLight.position.set(1.15, 0.86, 0);
  barge.add(cabinLight);
  const sternLamp = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), cruiseGold);
  sternLamp.position.set(-1.92, 0.72, 0);
  barge.add(sternLamp);
  group.add(barge);

  let cruiseX = -6.5; // Starts near center-west for glorious opening composition!
  let bargeX = 9.0;

  function update(dt, elapsed, moodState) {
    riverUniforms.uTime.value = elapsed;
    riverUniforms.uDeepColor.value.copy(moodState.riverDeep);
    riverUniforms.uShallowColor.value.copy(moodState.riverShallow);
    riverUniforms.uGlintColor.value.copy(moodState.riverGlint);
    riverUniforms.uSunDir.value.copy(moodState.sunDir);
    riverUniforms.uNightFactor.value = moodState.nightFactor;
    riverUniforms.uRainFactor.value = moodState.rainFactor;
    cruiseHalo.material.opacity = 0.14 + moodState.nightFactor * 0.36;

    // Move Two-Rivers Cruise downstream (+X), looping cleanly outside diorama bounds
    cruiseX += dt * 1.48;
    if (cruiseX > DIORAMA_HALF_W + 7.5) cruiseX = -DIORAMA_HALF_W - 7.5;
    const cz = riverNorthZ(cruiseX) + 8.6;
    const czNext = riverNorthZ(cruiseX + 0.5) + 8.6;
    cruise.position.set(cruiseX, WATER_Y + Math.sin(elapsed * 1.6) * 0.04, cz);
    cruise.rotation.y = -Math.atan2(czNext - cz, 0.5);
    cruise.rotation.x = Math.sin(elapsed * 1.1) * 0.015;
    cruise.rotation.z = Math.cos(elapsed * 1.35) * 0.015;
    riverUniforms.uBoat1.value.set(cruiseX, cz);

    // Move Barge upstream (-X)
    bargeX -= dt * 0.88;
    if (bargeX < -DIORAMA_HALF_W - 5.5) bargeX = DIORAMA_HALF_W + 5.5;
    const bz = riverNorthZ(bargeX) + 12.15;
    const bzPrev = riverNorthZ(bargeX - 0.5) + 12.15;
    barge.position.set(bargeX, WATER_Y + Math.cos(elapsed * 1.9 + 1.2) * 0.05, bz);
    barge.rotation.y = Math.PI - Math.atan2(bz - bzPrev, 0.5);
    barge.rotation.x = Math.sin(elapsed * 1.5 + 0.4) * 0.024;
    riverUniforms.uBoat2.value.set(bargeX, bz);
  }

  return { group, emissiveMaterials, update, riverUniforms };
}
