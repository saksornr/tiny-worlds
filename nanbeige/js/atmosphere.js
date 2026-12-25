import * as THREE from 'three';
import {createCloud} from './procedural.js';

/* -------------------------------------------------------------------------
   Sky, clouds, stars, drifting particles & fireflies
------------------------------------------------------------------------- */

export function createSky(scene) {
  const uniforms = {
    uTopColor: { value: new THREE.Color(0x5b9bb0) },
    uHorizonColor: { value: new THREE.Color(0xf3c98e) },
    uSunColor: { value: new THREE.Color(0xffd89a) },
    uNight: { value: 0 },
    uBreeze: { value: 0 }
  };

  const skyGeometry = new THREE.SphereGeometry(220, 36, 24);
  const skyMaterial = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.BackSide,
    depthWrite: false,
    vertexShader: /* glsl */ `
      varying vec3 vWorldPosition;
      void main() {
        vec4 worldPosition = modelMatrix * vec4(position, 1.0);
        vWorldPosition = worldPosition.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPosition;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uTopColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uSunColor;
      uniform float uNight;
      uniform float uBreeze;
      varying vec3 vWorldPosition;

      void main() {
        vec3 dir = normalize(vWorldPosition);
        float h = clamp(dir.y * 1.25, -1.0, 1.0);
        vec3 color = mix(uHorizonColor, uTopColor, smoothstep(-0.15, 0.95, h));

        // gentle sun / moon glow
        float sunDot = max(dot(dir, normalize(vec3(0.45, 0.58, 0.25))), 0.0);
        color += uSunColor * pow(sunDot, 22.0) * (0.16 * (1.0 - uNight * 0.8) + 0.03);
        color += vec3(0.28, 0.36, 0.48) * pow(sunDot, 3.0) * uNight * 0.12;

        color = mix(color, uSunColor * 0.10, 0.12);

        // night-sky deepening
        color = mix(color, vec3(0.015, 0.035, 0.075), uNight * 0.88);

        // subtle atmospheric haze
        float haze = smoothstep(-0.2, 0.65, dir.y);
        color = mix(color * 0.72, color * 1.18, haze);

        gl_FragColor = vec4(color, 1.0);
      }
    `
  });

  const sky = new THREE.Mesh(skyGeometry, skyMaterial);
  sky.frustumCulled = false;
  sky.renderOrder = -100;
  scene.add(sky);

  const stars = createStarField(scene, uniforms.uNight.value);
  return { update(dt, breeze, time, mood) {
    uniforms.uNight.value = mood;
    uniforms.uBreeze.value = breeze;
    stars.update(dt, time);
  }, sky, stars };
}

function createStarField(scene, baseOpacity) {
  const count = 420;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const phases = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(THREE.MathUtils.randFloat(0.1, 1.0));
    const radius = 190;
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.cos(phi) * 0.8;
    positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    const tint = Math.random() > 0.72 ? 1.0 : 0.75;
    colors[i * 3] = 0.65 + Math.random() * 0.35;
    colors[i * 3 + 1] = 0.75 + Math.random() * 0.2;
    colors[i * 3 + 2] = 1.0;
    phases[i] = Math.random() * Math.PI * 2;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const mat = new THREE.PointsMaterial({
    size: 0.55,
    vertexColors: true,
    transparent: true,
    opacity: baseOpacity,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true
  });
  const stars = new THREE.Points(geo, mat);
  stars.frustumCulled = false;
  scene.add(stars);

  let lastTime = 0;
  function update(dt, time) {
    mat.opacity = baseOpacity * (0.72 + Math.sin(time * 1.3) * 0.12);
    mat.size = 0.45 + Math.sin(time * 0.8) * 0.08;
    stars.rotation.y += dt * 0.004;
  }
  return { stars, update };
}

export function createCloudSystem(scene) {
  const clouds = [];
  const cloudMat = new THREE.MeshStandardMaterial({ color: 0xe7efe4, roughness: 1, transparent: true, opacity: 0.55 });

  for (let i = 0; i < 7; i++) {
    // createCloud is defined later in the file but is a module-level export;
    // pull it in here to satisfy the closure contract used by createCloudSystem.
    const cloud = createCloud();
    cloud.material = cloudMat;
    cloud.group.scale.setScalar(1.0 + Math.random() * 0.55);
    cloud.group.position.set((Math.random() - 0.5) * 110, 18 + Math.random() * 34, -55 - Math.random() * 95);
    scene.add(cloud.group);
    clouds.push(cloud);
  }

  return {
    update(dt, breeze, time) {
      clouds.forEach((cloud, index) => {
        cloud.group.position.x += (0.035 + Math.random() * 0.04) * dt;
        cloud.group.position.y += Math.sin(time * 0.06 + index * 1.7) * dt * 0.03;
        cloud.group.rotation.y += dt * (0.006 + breeze * 0.004);
        cloud.material.opacity = 0.35 + Math.sin(time * 0.1 + index) * 0.12;
      });
    },
    clouds
  };
}

/* -------------------------------------------------------------------------
   Particle systems: pollen, falling petals & night fireflies
------------------------------------------------------------------------- */

function createParticleField(scene, {
  count,
  baseRadius,
  colors,
  sizeRange,
  speedRange,
  phaseRange,
  nightFactor = 0,
  driftX = 18,
  driftY = 8,
  driftZ = 16
}) {
  // Scene reference: world.js assigns `window.__sceneRef` before creating
  // atmosphere so particle fields attach to the correct scene graph.

  const positions = new Float32Array(count * 3);
  const colorsAttr = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const rad = Math.sqrt(Math.random()) * baseRadius;
    positions[i * 3] = Math.cos(angle) * rad;
    positions[i * 3 + 1] = (Math.random() - 0.35) * 10;
    positions[i * 3 + 2] = Math.sin(angle) * rad;

    colorsAttr[i * 3] = colors[i % colors.length][0];
    colorsAttr[i * 3 + 1] = colors[i % colors.length][1];
    colorsAttr[i * 3 + 2] = colors[i % colors.length][2];
    sizes[i] = sizeRange[0] + Math.random() * (sizeRange[1] - sizeRange[0]);
    phases[i] = Math.random() * phaseRange;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('aColor', new THREE.BufferAttribute(colorsAttr, 3));
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

  const material = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uBreeze: { value: 0 },
      uNight: { value: nightFactor },
      uPixelRatio: { value: 1 }
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      attribute vec3 aPosition;
      attribute vec3 aColor;
      attribute float aSize;
      attribute float aPhase;
      uniform float uTime;
      uniform float uBreeze;
      uniform float uNight;
      uniform float uPixelRatio;

      varying vec3 vColor;
      varying float vAlpha;

      void main() {
        vec3 p = aPosition;
        p.x += sin(uTime * 0.13 + aPhase) * ${driftX.toFixed(2)} * (0.35 + uNight * 0.8);
        p.y += sin(uTime * 0.27 + aPhase * 1.7) * ${driftY.toFixed(2)};
        p.z += cos(uTime * 0.11 + aPhase * 0.8) * ${driftZ.toFixed(2)};

        vec3 dir = normalize(vec3(p.x, p.y, p.z));
        float twinkle = 0.55 + 0.45 * sin(uTime * 2.3 + aPhase * 5.0);
        float alpha = (0.28 + twinkle * 0.72) * (0.45 + uNight * 0.95);
        vColor = aColor;
        vAlpha = alpha;

        gl_PointSize = aSize * (uPixelRatio * (80.0 / max(length(dir * vec3(80.0)), 0.001)));
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vec2 uv = gl_PointCoord - 0.5;
        float dist = length(uv);
        float alpha = smoothstep(0.5, 0.05, dist);
        gl_FragColor = vec4(vColor * vAlpha * (1.0 + vAlpha * 0.7), alpha);
      }
    `
  });

  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  scene.add(points);

  return { points, material, update(dt, breeze, time) {
    material.uniforms.uTime.value = time;
    material.uniforms.uBreeze.value = breeze;
    material.uniforms.uNight.value = nightFactor;
  }};
}

export function createAtmosphere(scene) {
  const result = {};
  result.sky = createSky(scene);
  result.clouds = createCloudSystem(scene);

  // warm drifting pollen / floating dust
  result.pollen = createParticleField(scene, {
    count: 170,
    baseRadius: 22,
    colors: [[0xffe6b0, 0xffe6b0, 0xbf9b62], [0xfff0c8, 0xfff0c8, 0xd9b879]],
    sizeRange: [0.035, 0.11],
    speedRange: Math.PI * 2,
    phaseRange: Math.PI * 2,
    driftX: 20,
    driftY: 8,
    driftZ: 14
  });

  // falling plum petals
  result.petals = createParticleField(scene, {
    count: 110,
    baseRadius: 20,
    colors: [[0xffb3c9, 0xd86f85, 0xfff0d8], [0xf28fae, 0xd95f7d, 0xffd8d0]],
    sizeRange: [0.028, 0.075],
    speedRange: Math.PI * 2,
    phaseRange: Math.PI * 2,
    driftX: 14,
    driftY: 34,
    driftZ: 12,
    nightFactor: 0.12
  });

  // fireflies at night
  result.fireflies = createParticleField(scene, {
    count: 85,
    baseRadius: 19,
    colors: [[0xffd26b, 0x7dffb0, 0x54ffa3], [0xffc06a, 0xffb15f, 0xff9a4a]],
    sizeRange: [0.035, 0.16],
    speedRange: Math.PI * 2,
    phaseRange: Math.PI * 2,
    driftX: 16,
    driftY: 7,
    driftZ: 12,
    nightFactor: 1
  });

  return result;
}

export { createParticleField };

