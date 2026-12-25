export const waterVertexShader = /* glsl */ `
uniform float uTime;
varying vec2 vUv;
varying vec3 vWorldPos;
varying float vWave;

void main() {
  vUv = uv;
  vec3 pos = position;
  float wave1 = sin(pos.x * 2.2 + uTime * 1.4) * 0.04;
  float wave2 = cos(pos.z * 1.8 + uTime * 1.1) * 0.035;
  float wave3 = sin((pos.x + pos.z) * 3.5 + uTime * 2.0) * 0.02;
  pos.y += wave1 + wave2 + wave3;
  vWave = wave1 + wave2;
  vec4 worldPos = modelMatrix * vec4(pos, 1.0);
  vWorldPos = worldPos.xyz;
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`;

export const waterFragmentShader = /* glsl */ `
uniform float uTime;
uniform vec3 uDeep;
uniform vec3 uShallow;
uniform vec3 uSunDir;
uniform float uNight;

varying vec2 vUv;
varying vec3 vWorldPos;
varying float vWave;

void main() {
  vec2 rip = vUv * 12.0;
  float r = sin(rip.x + uTime * 0.8) * cos(rip.y - uTime * 0.6);
  float sparkle = pow(max(0.0, r), 3.0) * (1.0 - uNight * 0.7);

  float depth = smoothstep(-2.0, 3.5, vWave + length(vUv - 0.5) * 0.3);
  vec3 col = mix(uDeep, uShallow, depth);

  vec3 n = normalize(vec3(
    sin(vWorldPos.x * 4.0 + uTime),
    1.0,
    cos(vWorldPos.z * 4.0 - uTime)
  ));
  float spec = pow(max(dot(n, normalize(uSunDir)), 0.0), 48.0) * (0.35 + sparkle * 0.5);
  col += vec3(1.0, 0.95, 0.85) * spec * (1.0 - uNight * 0.5);

  float foam = smoothstep(0.02, 0.0, abs(vWave)) * 0.15;
  col = mix(col, vec3(0.9, 0.95, 1.0), foam);

  gl_FragColor = vec4(col, 0.88);
}
`;