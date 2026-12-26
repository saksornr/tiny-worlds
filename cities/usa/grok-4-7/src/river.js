import * as THREE from 'three';

export function createRiver(width, depth) {
  const geo = new THREE.PlaneGeometry(width, depth, 80, 28);
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    uniforms: {
      uTime: { value: 0 },
      uDeep: { value: new THREE.Color(0x3a5848) },
      uShallow: { value: new THREE.Color(0x6d8a68) },
      uSunDir: { value: new THREE.Vector3(0.4, 0.7, 0.3).normalize() },
      uSunColor: { value: new THREE.Color(0xffd7a0) },
      uNight: { value: 0 },
      uGolden: { value: 1 },
    },
    vertexShader: `
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vWorld;
      varying float vWave;
      void main() {
        vUv = uv;
        vec3 pos = position;
        float w = sin(pos.x * 0.22 + uTime * 0.65) * 0.07
                + cos(pos.y * 0.38 + uTime * 0.9) * 0.045
                + sin((pos.x * 0.5 + pos.y) * 0.16 + uTime * 0.35) * 0.03;
        pos.z += w;
        vWave = w;
        vec4 world = modelMatrix * vec4(pos, 1.0);
        vWorld = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,
    fragmentShader: `
      uniform vec3 uDeep;
      uniform vec3 uShallow;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform float uTime;
      uniform float uNight;
      uniform float uGolden;
      varying vec2 vUv;
      varying vec3 vWorld;
      varying float vWave;
      void main() {
        vec3 n = normalize(vec3(
          sin(vWorld.x * 0.55 + uTime * 0.8) * 0.18,
          1.0,
          cos(vWorld.z * 0.48 + uTime * 0.7) * 0.18
        ));
        float fres = pow(1.0 - max(n.y, 0.0), 1.6);
        vec3 col = mix(uDeep, uShallow, 0.32 + vWave * 2.4 + fres * 0.28);
        float flow = sin(vUv.x * 40.0 + uTime * 1.4) * 0.03;
        col += flow;
        vec3 viewDir = normalize(cameraPosition - vWorld);
        float spec = pow(max(dot(reflect(-normalize(uSunDir), n), viewDir), 0.0), 42.0);
        col += uSunColor * spec * (0.7 - uNight * 0.45) * (0.55 + uGolden * 0.45);
        col = mix(col, col * vec3(1.08, 0.92, 0.72), uGolden * 0.35);
        col *= mix(1.15, 0.38, uNight);
        gl_FragColor = vec4(col, 0.94);
      }
    `,
  });

  const water = new THREE.Mesh(geo, mat);
  water.rotation.x = -Math.PI / 2;
  water.receiveShadow = true;
  water.userData.waterMat = mat;
  return water;
}

export function updateRiver(water, t, night, golden, sunDir, sunColor) {
  const u = water.userData.waterMat.uniforms;
  u.uTime.value = t;
  u.uNight.value = night;
  u.uGolden.value = golden;
  u.uSunDir.value.copy(sunDir);
  u.uSunColor.value.copy(sunColor);
}
