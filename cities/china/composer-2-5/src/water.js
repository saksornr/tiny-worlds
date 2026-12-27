import * as THREE from 'three';

const waterVertex = `
  varying vec2 vUv;
  varying vec3 vWorldPos;
  uniform float uTime;
  void main() {
    vUv = uv;
    vec3 pos = position;
    float wave = sin(pos.x * 0.4 + uTime * 1.2) * 0.08
               + sin(pos.z * 0.35 + uTime * 0.9) * 0.06;
    pos.y += wave;
    vWorldPos = (modelMatrix * vec4(pos, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const waterFragment = `
  varying vec2 vUv;
  varying vec3 vWorldPos;
  uniform float uTime;
  uniform vec3 uDeep;
  uniform vec3 uShallow;
  void main() {
    float ripples = sin(vWorldPos.x * 0.8 + uTime * 2.0) * 0.5 + 0.5;
    ripples *= sin(vWorldPos.z * 0.7 - uTime * 1.5) * 0.5 + 0.5;
    vec3 col = mix(uDeep, uShallow, ripples * 0.35 + vUv.y * 0.25 + 0.35);
    float spec = pow(max(0.0, sin(vWorldPos.x * 1.2 + uTime) * sin(vWorldPos.z * 0.9 - uTime * 0.7)), 3.0);
    col += vec3(0.85, 0.95, 0.9) * spec * 0.15;
    gl_FragColor = vec4(col, 0.88);
  }
`;

export function createRiver(width, length) {
  const geo = new THREE.PlaneGeometry(width, length, 64, 128);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uDeep: { value: new THREE.Color(0x1a4a5c) },
      uShallow: { value: new THREE.Color(0x3d8a9e) },
    },
    vertexShader: waterVertex,
    fragmentShader: waterFragment,
    transparent: true,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  return { mesh, mat };
}