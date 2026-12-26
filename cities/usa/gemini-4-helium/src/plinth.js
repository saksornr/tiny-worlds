import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { DIORAMA, shoreZ, mulberry32 } from './constants.js';

// Build the handcrafted walnut-and-brass architectural museum plinth, geological cutaway walls,
// studio gallery pedestal surface, atmospheric gradient sky dome, clouds, and stars.
export function buildPlinthAndSky(scene, tex) {
  const group = new THREE.Group();
  const W = DIORAMA.halfW * 2;
  const D = DIORAMA.halfD * 2;

  const walnutMat = new THREE.MeshStandardMaterial({
    map: tex.walnut,
    roughness: 0.42,
    metalness: 0.08,
  });
  const walnutTrimMat = new THREE.MeshStandardMaterial({
    color: 0x2a1a12,
    roughness: 0.36,
    metalness: 0.14,
  });
  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xd8b468,
    roughness: 0.28,
    metalness: 0.88,
  });

  // Main stepped walnut tabletop base
  const lowerSlab = new THREE.Mesh(
    new RoundedBoxGeometry(W + 3.2, 1.5, D + 3.2, 4, 0.28),
    walnutTrimMat
  );
  lowerSlab.position.y = DIORAMA.plinthBottomY + 0.75;
  lowerSlab.receiveShadow = true;
  lowerSlab.castShadow = true;
  group.add(lowerSlab);

  const mainFrame = new THREE.Mesh(
    new RoundedBoxGeometry(W + 1.8, 1.9, D + 1.8, 4, 0.2),
    walnutMat
  );
  mainFrame.position.y = DIORAMA.plinthBottomY + 2.25;
  mainFrame.receiveShadow = true;
  mainFrame.castShadow = true;
  group.add(mainFrame);

  // Brass inlay band wrapping around the plinth waist
  const brassBand = new THREE.Mesh(
    new RoundedBoxGeometry(W + 1.98, 0.16, D + 1.98, 2, 0.06),
    brassMat
  );
  brassBand.position.y = DIORAMA.plinthBottomY + 3.16;
  group.add(brassBand);

  // Narrow walnut gallery collar flush with the geological cutaway bottom
  const topLip = new THREE.Mesh(
    new RoundedBoxGeometry(W + 1.0, 0.55, D + 1.0, 3, 0.12),
    walnutTrimMat
  );
  topLip.position.y = DIORAMA.cutawayBottomY - 0.18;
  topLip.receiveShadow = true;
  group.add(topLip);

  // Four decorative brass corner rosettes
  const cornerGeo = new THREE.CylinderGeometry(0.42, 0.48, 0.18, 16);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const stud = new THREE.Mesh(cornerGeo, brassMat);
      stud.position.set(sx * (DIORAMA.halfW + 0.55), DIORAMA.plinthBottomY + 2.2, sz * (DIORAMA.halfD + 0.55));
      stud.rotation.x = Math.PI / 2;
      stud.rotation.z = sx * sz * Math.PI * 0.25;
      group.add(stud);
    }
  }

  // Front engraved brushed-brass museum plaque angled subtly upward for crisp readability!
  const plaqueHolder = new THREE.Group();
  plaqueHolder.position.set(0, DIORAMA.plinthBottomY + 2.22, DIORAMA.halfD + 1.02);
  plaqueHolder.rotation.x = -0.14;
  const backing = new THREE.Mesh(new THREE.BoxGeometry(17.8, 3.2, 0.22), walnutTrimMat);
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(17.3, 2.75, 0.26), brassMat);
  bezel.position.z = 0.04;
  const face = new THREE.Mesh(
    new THREE.PlaneGeometry(16.7, 2.38),
    new THREE.MeshStandardMaterial({
      map: tex.brassPlaque,
      roughness: 0.34,
      metalness: 0.72,
    })
  );
  face.position.z = 0.18;
  plaqueHolder.add(backing, bezel, face);
  group.add(plaqueHolder);

  // Subtle brass compass / fleur medallion on back side so rear orbit looks intentional too
  const backPlaque = face.clone();
  backPlaque.rotation.y = Math.PI;
  backPlaque.position.set(0, DIORAMA.plinthBottomY + 2.22, -(DIORAMA.halfD + 1.02));
  const backBezel = bezel.clone();
  backBezel.position.set(0, DIORAMA.plinthBottomY + 2.22, -(DIORAMA.halfD + 0.88));
  group.add(backBezel, backPlaque);

  // Geological cutaway walls along North, West, East (solid strata stopping cleanly at river shoreZ!)
  const strataMat = new THREE.MeshStandardMaterial({
    map: tex.strata,
    roughness: 0.94,
    metalness: 0.02,
  });

  // Back (North) wall full width
  const northH = DIORAMA.roadY - DIORAMA.cutawayBottomY + 0.12;
  const northWall = new THREE.Mesh(new THREE.BoxGeometry(W, northH, 0.4), strataMat);
  northWall.position.set(0, DIORAMA.cutawayBottomY + northH * 0.5, -DIORAMA.halfD + 0.2);
  northWall.receiveShadow = true;
  group.add(northWall);

  // West & East earth cutaway walls up to shoreZ(±halfW)
  const edgeShoreZ = shoreZ(DIORAMA.halfW);
  const landDepth = edgeShoreZ - -DIORAMA.halfD;
  for (const sx of [-1, 1]) {
    const sideWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, northH, landDepth), strataMat);
    sideWall.position.set(sx * (DIORAMA.halfW - 0.2), DIORAMA.cutawayBottomY + northH * 0.5, -DIORAMA.halfD + landDepth * 0.5);
    sideWall.receiveShadow = true;
    group.add(sideWall);

    // Subtle brass framing strip lining the top rim of earth cutaway
    const rim = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, landDepth), brassMat);
    rim.position.set(sx * (DIORAMA.halfW + 0.06), DIORAMA.cutawayBottomY + 0.08, -DIORAMA.halfD + landDepth * 0.5);
    group.add(rim);
  }

  // Dark inner base slab directly under land so there are zero cracks from low angles
  const solidCore = new THREE.Mesh(
    new THREE.BoxGeometry(W - 0.1, northH - 0.18, landDepth - 0.1),
    new THREE.MeshStandardMaterial({ color: 0x2e251e, roughness: 0.95 })
  );
  solidCore.position.set(0, DIORAMA.cutawayBottomY + (northH - 0.18) * 0.5, -DIORAMA.halfD + (landDepth - 0.1) * 0.5);
  group.add(solidCore);

  // Studio table / gallery pedestal plane softly fading out via fog & radial vignette (zero harsh horizon edge!)
  const tableMat = new THREE.MeshStandardMaterial({
    color: 0x241c1a,
    roughness: 0.92,
    metalness: 0.04,
  });
  const table = new THREE.Mesh(new THREE.CircleGeometry(210, 72), tableMat);
  table.rotation.x = -Math.PI / 2;
  table.position.y = DIORAMA.plinthBottomY - 0.04;
  table.receiveShadow = true;
  group.add(table);

  // Subtle brass table ring directly around the plinth base
  const floorRing = new THREE.Mesh(
    new THREE.RingGeometry(46.5, 47.0, 96),
    new THREE.MeshBasicMaterial({ color: 0xd4ae62, transparent: true, opacity: 0.14, side: THREE.DoubleSide })
  );
  floorRing.rotation.x = -Math.PI / 2;
  floorRing.position.y = DIORAMA.plinthBottomY - 0.01;
  group.add(floorRing);

  scene.add(group);

  // --- Procedural gradient Sky Dome shader ---
  const skyUniforms = {
    uTopColor: { value: new THREE.Color('#2d4d7c') },
    uHorizonColor: { value: new THREE.Color('#f4ae6f') },
    uBottomColor: { value: new THREE.Color('#1c181d') },
    uSunDir: { value: new THREE.Vector3(0.6, 0.25, -0.5).normalize() },
    uSunColor: { value: new THREE.Color('#ffd38a') },
    uSunGlow: { value: 0.7 },
  };
  const skyDome = new THREE.Mesh(
    new THREE.SphereGeometry(220, 40, 28),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: skyUniforms,
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 uTopColor;
        uniform vec3 uHorizonColor;
        uniform vec3 uBottomColor;
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        uniform float uSunGlow;
        varying vec3 vWorldPos;
        void main() {
          vec3 dir = normalize(vWorldPos);
          float h = dir.y;
          vec3 col = mix(uHorizonColor, uTopColor, smoothstep(-0.02, 0.58, h));
          col = mix(uBottomColor, col, smoothstep(-0.36, 0.02, h));
          float sunAmt = max(dot(dir, normalize(uSunDir)), 0.0);
          col += uSunColor * pow(sunAmt, 10.0) * 0.45 * uSunGlow;
          col += uSunColor * pow(sunAmt, 96.0) * 0.9 * uSunGlow;
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    })
  );
  scene.add(skyDome);

  // --- Twinkling Starfield (visible at twilight & night) ---
  const rng = mulberry32(2026);
  const starCount = 520;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const theta = rng() * Math.PI * 2;
    const phi = Math.acos(0.18 + rng() * 0.82); // upper hemisphere
    const r = 175 + rng() * 25;
    starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPos[i * 3 + 1] = r * Math.cos(phi);
    starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({
    color: 0xfff3d8,
    size: 1.5,
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
    sizeAttenuation: true,
  });
  const stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  // --- Drifting Stylized Diorama Clouds ---
  const cloudGroup = new THREE.Group();
  const clouds = [];
  const cloudBaseMat = new THREE.MeshBasicMaterial({
    map: tex.cloud,
    transparent: true,
    depthWrite: false,
    opacity: 0.42,
    color: 0xffe9d2,
  });
  for (let i = 0; i < 12; i++) {
    const m = cloudBaseMat.clone();
    const s = 14 + rng() * 14;
    const sprite = new THREE.Mesh(new THREE.PlaneGeometry(s * 2.1, s), m);
    const angle = (i / 12) * Math.PI * 2 + rng() * 0.4;
    const rad = 46 + rng() * 28;
    const baseY = 23 + rng() * 14;
    sprite.position.set(Math.cos(angle) * rad, baseY, Math.sin(angle) * rad * 0.72 - 8);
    cloudGroup.add(sprite);
    clouds.push({
      mesh: sprite,
      mat: m,
      speed: 0.55 + rng() * 0.65,
      baseY,
      phase: rng() * Math.PI * 2,
      baseOpacity: 0.25 + rng() * 0.25,
    });
  }
  scene.add(cloudGroup);

  function update(dt, elapsed, camera, moodState) {
    // Softly update sky & table tint
    skyUniforms.uTopColor.value.copy(moodState.skyTop);
    skyUniforms.uHorizonColor.value.copy(moodState.skyHorizon);
    skyUniforms.uBottomColor.value.copy(moodState.skyBottom);
    skyUniforms.uSunColor.value.copy(moodState.sunColor);
    skyUniforms.uSunGlow.value = moodState.sunGlow;
    skyUniforms.uSunDir.value.copy(moodState.sunDir);
    tableMat.color.copy(moodState.tableColor);
    starMat.opacity = moodState.starOpacity * (0.88 + 0.12 * Math.sin(elapsed * 2.1));

    // Gently drift clouds downstream across backdrop
    for (const c of clouds) {
      c.mesh.position.x += c.speed * dt;
      if (c.mesh.position.x > 85) c.mesh.position.x = -85;
      c.mesh.position.y = c.baseY + Math.sin(elapsed * 0.35 + c.phase) * 0.6;
      c.mesh.quaternion.copy(camera.quaternion);
      c.mat.color.copy(moodState.cloudTint);
      c.mat.opacity = c.baseOpacity * moodState.cloudOpacity;
    }
  }

  return { group, skyUniforms, update };
}
