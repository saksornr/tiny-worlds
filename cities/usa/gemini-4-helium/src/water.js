import * as THREE from 'three';
import { DIORAMA, shoreZ, riverPathZ, mulberry32 } from './constants.js';

// Build the Mississippi River cutaway volume, custom GLSL animated water shader,
// underwater sandbar/pilings/anchor/rocks, blinking harbor buoy, and bobbing wooden skiff!
export function buildMississippiRiver(scene) {
  const rng = mulberry32(8802);
  const group = new THREE.Group();
  const halfW = DIORAMA.halfW;
  const maxZ = DIORAMA.halfD;
  const waterY = DIORAMA.waterY;
  const bedY = DIORAMA.riverbedY;

  // --- Riverbed contoured floor ---
  const segX = 64;
  const segZ = 22;
  const bedGeo = new THREE.BufferGeometry();
  const bedPos = [];
  const bedUV = [];
  const bedCol = [];
  const bedIdx = [];
  const colShallow = new THREE.Color('#6f5b41');
  const colDeep = new THREE.Color('#272b24');
  const tmpCol = new THREE.Color();

  for (let iz = 0; iz <= segZ; iz++) {
    const vz = iz / segZ;
    for (let ix = 0; ix <= segX; ix++) {
      const vx = ix / segX;
      const x = -halfW + vx * halfW * 2;
      const z0 = shoreZ(x) - 0.6;
      const z = z0 + vz * (maxZ - z0);
      // Slope down steeply from riprap bank into deep navigation channel
      const depthFactor = Math.min(1, Math.pow(vz, 0.55) * 1.15);
      const sandbar = Math.sin(x * 0.21 + vz * 2.2) * 0.14 + Math.cos(x * 0.09 - vz * 1.5) * 0.1;
      const y = THREE.MathUtils.lerp(waterY + 0.12, bedY, depthFactor) + sandbar * (0.2 + 0.8 * vz);
      bedPos.push(x, y, z);
      bedUV.push(vx * 6, vz * 2);
      tmpCol.lerpColors(colShallow, colDeep, depthFactor);
      bedCol.push(tmpCol.r, tmpCol.g, tmpCol.b);
    }
  }
  for (let iz = 0; iz < segZ; iz++) {
    for (let ix = 0; ix < segX; ix++) {
      const a = iz * (segX + 1) + ix;
      const b = a + 1;
      const c = a + (segX + 1);
      const d = c + 1;
      bedIdx.push(a, c, b, b, c, d);
    }
  }
  bedGeo.setAttribute('position', new THREE.Float32BufferAttribute(bedPos, 3));
  bedGeo.setAttribute('uv', new THREE.Float32BufferAttribute(bedUV, 2));
  bedGeo.setAttribute('color', new THREE.Float32BufferAttribute(bedCol, 3));
  bedGeo.setIndex(bedIdx);
  bedGeo.computeVertexNormals();
  const bedMesh = new THREE.Mesh(
    bedGeo,
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.96, metalness: 0.02 })
  );
  bedMesh.receiveShadow = true;
  group.add(bedMesh);

  // --- Underwater riprap stones, timber pilings & submerged anchor visible through cutaway ---
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x625a4e, roughness: 0.92 });
  const rockGeo = new THREE.DodecahedronGeometry(0.45, 0);
  for (let i = 0; i < 65; i++) {
    const x = -halfW + 1 + rng() * (halfW * 2 - 2);
    const sz = shoreZ(x);
    const z = sz + rng() * 3.4;
    const r = new THREE.Mesh(rockGeo, rockMat);
    const s = 0.5 + rng() * 1.1;
    r.scale.set(s * (0.9 + rng() * 0.5), s * (0.45 + rng() * 0.4), s);
    r.position.set(x, waterY - 0.15 - (z - sz) * 0.45 + (rng() - 0.5) * 0.15, z);
    r.rotation.set(rng() * 3, rng() * 3, rng() * 3);
    group.add(r);
  }

  // Timber mooring piling clusters along levee edge & pier
  const pileMat = new THREE.MeshStandardMaterial({ color: 0x453526, roughness: 0.95 });
  const pileCapMat = new THREE.MeshStandardMaterial({ color: 0x6b5641, roughness: 0.85 });
  const ropeMat = new THREE.MeshStandardMaterial({ color: 0xb99d6e, roughness: 0.9 });
  const dolphinClusters = [-22, -16.5, -1.5, 6.2, 13.5, 21.5];
  for (const cx of dolphinClusters) {
    const cz = shoreZ(cx) + 1.55;
    for (let k = 0; k < 3; k++) {
      const a = (k / 3) * Math.PI * 2 + cx * 0.1;
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 3.0, 8), pileMat);
      p.position.set(cx + Math.cos(a) * 0.22, waterY - 0.65, cz + Math.sin(a) * 0.22);
      p.rotation.z = Math.cos(a) * 0.06;
      p.rotation.x = Math.sin(a) * 0.06;
      p.castShadow = true;
      group.add(p);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.08, 8), pileCapMat);
      cap.position.set(cx + Math.cos(a) * 0.22, waterY + 0.86, cz + Math.sin(a) * 0.22);
      group.add(cap);
    }
    const lash = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.045, 6, 16), ropeMat);
    lash.rotation.x = Math.PI / 2;
    lash.position.set(cx, waterY + 0.56, cz);
    group.add(lash);
  }

  // Cute hidden underwater brass anchor resting on the sandy riverbed near the front cutaway!
  const anchor = new THREE.Group();
  const ancMat = new THREE.MeshStandardMaterial({ color: 0x3b423c, roughness: 0.65, metalness: 0.6 });
  anchor.add(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.0, 8), ancMat));
  const stock = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.6, 8), ancMat);
  stock.position.y = 0.38;
  stock.rotation.z = Math.PI / 2;
  const fluke = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.055, 6, 16, Math.PI), ancMat);
  fluke.position.y = -0.22;
  fluke.rotation.z = Math.PI;
  anchor.add(stock, fluke);
  anchor.position.set(10.5, bedY + 0.45, maxZ - 2.6);
  anchor.rotation.set(0.95, 0.4, 0.5);
  group.add(anchor);

  // --- Custom GLSL Animated Mississippi River Surface ---
  const waterGeo = new THREE.BufferGeometry();
  const wPos = [];
  const wUV = [];
  const wShore = []; // distance from north shore (0 at shoreline, 1 at far edge)
  const wIdx = [];
  for (let iz = 0; iz <= segZ; iz++) {
    const vz = iz / segZ;
    for (let ix = 0; ix <= segX; ix++) {
      const vx = ix / segX;
      const x = -halfW + vx * halfW * 2;
      const z0 = shoreZ(x) - 0.12;
      const z = z0 + vz * (maxZ - z0);
      wPos.push(x, waterY, z);
      wUV.push(x, z);
      wShore.push(vz);
    }
  }
  for (let iz = 0; iz < segZ; iz++) {
    for (let ix = 0; ix < segX; ix++) {
      const a = iz * (segX + 1) + ix;
      const b = a + 1;
      const c = a + (segX + 1);
      const d = c + 1;
      wIdx.push(a, c, b, b, c, d);
    }
  }
  waterGeo.setAttribute('position', new THREE.Float32BufferAttribute(wPos, 3));
  waterGeo.setAttribute('uv', new THREE.Float32BufferAttribute(wUV, 2));
  waterGeo.setAttribute('aShore', new THREE.Float32BufferAttribute(wShore, 1));
  waterGeo.setIndex(wIdx);
  waterGeo.computeVertexNormals();

  const waterUniforms = {
    uTime: { value: 0 },
    uShallowColor: { value: new THREE.Color('#4d6b5b') },
    uDeepColor: { value: new THREE.Color('#1f3b3c') },
    uSkyColor: { value: new THREE.Color('#f0ae72') },
    uSunDir: { value: new THREE.Vector3(0.55, 0.3, -0.5).normalize() },
    uSunColor: { value: new THREE.Color('#ffd38a') },
    uNightGlow: { value: 0.35 },
    uBoatX: { value: -4.0 },
    uBoatZ: { value: riverPathZ(-4.0) },
  };

  const waterMat = new THREE.ShaderMaterial({
    transparent: true,
    uniforms: waterUniforms,
    vertexShader: `
      attribute float aShore;
      uniform float uTime;
      varying vec3 vWorldPos;
      varying float vShore;
      varying vec2 vXZ;
      varying float vWaveH;
      void main() {
        vec3 p = position;
        float w1 = sin(p.x * 0.65 - uTime * 1.45 + p.z * 0.9) * 0.045;
        float w2 = cos(p.x * 1.25 - uTime * 2.1 - p.z * 1.35) * 0.025;
        float w3 = sin((p.x + p.z) * 2.1 - uTime * 2.8) * 0.012;
        float h = (w1 + w2 + w3) * (0.45 + 0.55 * aShore);
        p.y += h;
        vec4 wp = modelMatrix * vec4(p, 1.0);
        vWorldPos = wp.xyz;
        vShore = aShore;
        vXZ = p.xz;
        vWaveH = h;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uShallowColor;
      uniform vec3 uDeepColor;
      uniform vec3 uSkyColor;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform float uNightGlow;
      uniform float uBoatX;
      uniform float uBoatZ;
      varying vec3 vWorldPos;
      varying float vShore;
      varying vec2 vXZ;
      varying float vWaveH;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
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

      void main() {
        // Compute animated normal for crisp ripples
        vec2 uvFlow = vec2(vXZ.x * 0.45 - uTime * 0.48, vXZ.y * 0.55);
        float n1 = noise(uvFlow * 2.2);
        float n2 = noise(uvFlow * 4.7 + vec2(-uTime * 0.32, 3.7));
        float nx = (n1 - 0.5) * 0.14 + (n2 - 0.5) * 0.09 + cos(vXZ.x * 0.65 - uTime * 1.45) * 0.06;
        float nz = (n2 - 0.5) * 0.14 + sin(vXZ.y * 1.15 - uTime * 1.9) * 0.06;
        vec3 N = normalize(vec3(nx, 1.0, nz));
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uSunDir);

        // Fresnel
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.2);
        vec3 waterCol = mix(uShallowColor, uDeepColor, smoothstep(0.04, 0.65, vShore));
        // Subtle current sediment ribbons flowing downstream
        float ribbon = smoothstep(0.45, 0.85, noise(vec2(vXZ.x * 0.18 - uTime * 0.25, vXZ.y * 0.72)));
        waterCol += vec3(0.05, 0.04, 0.015) * ribbon;

        // Sky reflection
        waterCol = mix(waterCol, uSkyColor, fresnel * 0.62);

        // Sun / Moon specular shimmer
        vec3 H = normalize(L + V);
        float spec = pow(max(dot(N, H), 0.0), 96.0);
        float softSpec = pow(max(dot(N, H), 0.0), 18.0);
        waterCol += uSunColor * (spec * 1.35 + softSpec * 0.22);

        // Warm reflections of riverfront street lamps & French Quarter glow!
        float bankBand = exp(-vShore * 4.2);
        float lampGlitter = pow(max(0.0, sin(vXZ.x * 0.85 + nx * 12.0)), 6.0);
        waterCol += vec3(1.0, 0.66, 0.28) * bankBand * (0.16 + 0.34 * lampGlitter) * uNightGlow;

        // Steamboat Natchez trailing V-wake foam & warm deck reflection
        float dx = vXZ.x - uBoatX;
        float dz = vXZ.y - uBoatZ;
        if (dx < 5.5 && dx > -16.0) {
          float distBack = max(0.0, 4.8 - dx);
          float wakeHalfW = 1.0 + distBack * 0.28;
          float wakeEdge = abs(abs(dz) - wakeHalfW);
          float wakeLine = smoothstep(0.62, 0.0, wakeEdge) * smoothstep(16.0, 0.0, distBack);
          float churn = smoothstep(1.3, 0.0, abs(dz)) * smoothstep(6.2, 0.0, max(0.0, -dx - 4.0)) * (0.5 + 0.5 * n2);
          float wakeAmt = clamp(wakeLine * 0.55 + churn * 0.55, 0.0, 0.85);
          waterCol = mix(waterCol, vec3(0.92, 0.94, 0.92), wakeAmt * 0.58);
        }
        // Boat warm glow pooling on water
        float boatDist = length(vec2((dx) * 0.45, dz));
        waterCol += vec3(1.0, 0.72, 0.36) * exp(-boatDist * 0.42) * 0.32 * uNightGlow;

        // Lacy shoreline foam lapping the levee riprap
        float foamWave = sin(vXZ.x * 1.6 - uTime * 1.8) * 0.015;
        float foam = smoothstep(0.075 + foamWave, 0.008, vShore) * (0.55 + 0.45 * n2);
        waterCol = mix(waterCol, vec3(0.92, 0.9, 0.84), foam * 0.52);

        float alpha = mix(0.62, 0.86, smoothstep(0.0, 0.22, vShore));
        alpha = clamp(alpha + foam * 0.22 + spec * 0.3, 0.55, 0.95);
        gl_FragColor = vec4(waterCol, alpha);
      }
    `,
  });
  const waterMesh = new THREE.Mesh(waterGeo, waterMat);
  waterMesh.renderOrder = 2;
  group.add(waterMesh);

  // --- Glossy translucent resin cutaway walls (front + left/right river ends) ---
  const resinMat = new THREE.MeshPhysicalMaterial({
    color: 0x2c5a5a,
    roughness: 0.08,
    metalness: 0.02,
    transmission: 0.0,
    transparent: true,
    opacity: 0.44,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const frontWallGeo = new THREE.BufferGeometry();
  const fwPos = [];
  const fwIdx = [];
  for (let ix = 0; ix <= segX; ix++) {
    const x = -halfW + (ix / segX) * halfW * 2;
    fwPos.push(x, DIORAMA.cutawayBottomY, maxZ);
    fwPos.push(x, waterY, maxZ);
  }
  for (let ix = 0; ix < segX; ix++) {
    const a = ix * 2;
    fwIdx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
  }
  frontWallGeo.setAttribute('position', new THREE.Float32BufferAttribute(fwPos, 3));
  frontWallGeo.setIndex(fwIdx);
  frontWallGeo.computeVertexNormals();
  const frontResin = new THREE.Mesh(frontWallGeo, resinMat);
  frontResin.renderOrder = 3;
  group.add(frontResin);

  // Subtle glossy meniscus line along front resin top
  const meniscus = new THREE.Mesh(
    new THREE.BoxGeometry(halfW * 2, 0.06, 0.08),
    new THREE.MeshBasicMaterial({ color: 0xc9e4dc, transparent: true, opacity: 0.55 })
  );
  meniscus.position.set(0, waterY - 0.01, maxZ - 0.02);
  group.add(meniscus);

  // Left & right water cutaway side caps
  for (const sx of [-1, 1]) {
    const xEdge = sx * halfW;
    const zStart = shoreZ(xEdge);
    const sideDepth = maxZ - zStart;
    const capH = waterY - DIORAMA.cutawayBottomY;
    const sideCap = new THREE.Mesh(new THREE.PlaneGeometry(sideDepth, capH), resinMat);
    sideCap.position.set(xEdge, DIORAMA.cutawayBottomY + capH * 0.5, zStart + sideDepth * 0.5);
    sideCap.rotation.y = sx > 0 ? Math.PI / 2 : -Math.PI / 2;
    sideCap.renderOrder = 3;
    group.add(sideCap);
  }

  // --- Rocking red Mississippi channel beacon buoy ---
  const buoy = new THREE.Group();
  const buoyBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.48, 0.36, 12),
    new THREE.MeshStandardMaterial({ color: 0xb62e2e, roughness: 0.45, metalness: 0.25 })
  );
  buoyBase.position.y = 0.1;
  const buoyCage = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.36, 0.95, 6, 1, true),
    new THREE.MeshStandardMaterial({ color: 0xd93c34, wireframe: true })
  );
  buoyCage.position.y = 0.72;
  const buoyCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.16, 0.14, 8),
    new THREE.MeshStandardMaterial({ color: 0x26292e, roughness: 0.5 })
  );
  buoyCap.position.y = 1.24;
  const buoyLightMat = new THREE.MeshBasicMaterial({ color: 0xff5a4a });
  const buoyLight = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), buoyLightMat);
  buoyLight.position.y = 1.38;
  buoy.add(buoyBase, buoyCage, buoyCap, buoyLight);
  buoy.position.set(17.5, waterY, maxZ - 2.3);
  group.add(buoy);

  // --- Charming bobbing wooden river skiff moored by the Moonwalk pier ---
  const skiff = new THREE.Group();
  const hullShape = new THREE.Shape();
  hullShape.moveTo(-1.15, 0);
  hullShape.quadraticCurveTo(-0.55, 0.42, 0.85, 0.38);
  hullShape.lineTo(1.05, 0.0);
  hullShape.lineTo(0.85, -0.38);
  hullShape.quadraticCurveTo(-0.55, -0.42, -1.15, 0);
  const hullGeo = new THREE.ExtrudeGeometry(hullShape, { depth: 0.34, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.03, bevelSegments: 2 });
  hullGeo.rotateX(Math.PI / 2);
  const skiffHull = new THREE.Mesh(
    hullGeo,
    new THREE.MeshStandardMaterial({ color: 0xede6d5, roughness: 0.65 })
  );
  skiffHull.position.y = 0.18;
  skiffHull.castShadow = true;
  const skiffTrim = new THREE.Mesh(
    new THREE.BoxGeometry(1.7, 0.07, 0.66),
    new THREE.MeshStandardMaterial({ color: 0x265f50, roughness: 0.55 })
  );
  skiffTrim.position.y = 0.14;
  const oar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.025, 0.025, 1.35, 6),
    new THREE.MeshStandardMaterial({ color: 0x9b6d3f, roughness: 0.7 })
  );
  oar.rotation.z = Math.PI / 2;
  oar.rotation.y = 0.25;
  oar.position.set(-0.05, 0.21, 0.18);
  // Warm lantern hanging off skiff bow
  const bowPost = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.45, 5), pileMat);
  bowPost.position.set(0.82, 0.38, 0);
  const bowLantern = new THREE.Mesh(
    new THREE.SphereGeometry(0.06, 8, 6),
    new THREE.MeshBasicMaterial({ color: 0xffd27a })
  );
  bowLantern.position.set(0.82, 0.62, 0);
  skiff.add(skiffHull, skiffTrim, oar, bowPost, bowLantern);
  skiff.position.set(-5.6, waterY + 0.02, shoreZ(-5.6) + 2.55);
  skiff.rotation.y = 0.28;
  group.add(skiff);

  scene.add(group);

  function update(elapsed, boatPos, moodState) {
    waterUniforms.uTime.value = elapsed;
    waterUniforms.uShallowColor.value.copy(moodState.waterShallow);
    waterUniforms.uDeepColor.value.copy(moodState.waterDeep);
    waterUniforms.uSkyColor.value.copy(moodState.skyHorizon);
    waterUniforms.uSunColor.value.copy(moodState.sunColor);
    waterUniforms.uSunDir.value.copy(moodState.sunDir);
    waterUniforms.uNightGlow.value = moodState.lampIntensity;
    if (boatPos) {
      waterUniforms.uBoatX.value = boatPos.x;
      waterUniforms.uBoatZ.value = boatPos.z;
    }

    resinMat.color.copy(moodState.waterDeep);

    // Buoy gentle rocking + blinking navigation beacon
    buoy.position.y = waterY + Math.sin(elapsed * 1.9 + 0.8) * 0.06;
    buoy.rotation.z = Math.sin(elapsed * 1.45) * 0.09;
    buoy.rotation.x = Math.cos(elapsed * 1.2) * 0.07;
    const pulse = Math.sin(elapsed * 3.8) > 0.35 ? 1 : 0.15;
    buoyLightMat.color.setRGB(1.0 * pulse, 0.22 * pulse, 0.15 * pulse);

    // Skiff bobbing gently
    skiff.position.y = waterY + 0.02 + Math.sin(elapsed * 1.65) * 0.045;
    skiff.rotation.z = Math.sin(elapsed * 1.35 + 1.0) * 0.045;
    skiff.rotation.x = Math.cos(elapsed * 1.1) * 0.03;
  }

  return { group, waterUniforms, update };
}
