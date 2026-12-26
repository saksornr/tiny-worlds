export const skyVertex = /* glsl */ `
varying vec3 vWorld;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`;

export const skyFragment = /* glsl */ `
uniform vec3 uTop;
uniform vec3 uHorizon;
uniform vec3 uBottom;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uNight;
uniform float uTime;
varying vec3 vWorld;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

void main() {
  vec3 dir = normalize(vWorld);
  float h = dir.y;
  vec3 col = mix(uHorizon, uTop, smoothstep(0.0, 0.72, h));
  col = mix(uBottom, col, smoothstep(-0.18, 0.08, h));

  float sun = pow(max(dot(dir, normalize(uSunDir)), 0.0), 280.0);
  float glow = pow(max(dot(dir, normalize(uSunDir)), 0.0), 8.0);
  col += uSunColor * sun * 1.8;
  col += uSunColor * glow * 0.28;

  float stars = step(0.993, hash(floor(dir.xz * 180.0 + dir.y * 90.0)));
  col += vec3(stars) * uNight * smoothstep(0.05, 0.4, h) * (0.55 + 0.45 * sin(uTime * 2.0 + dir.x * 20.0));

  gl_FragColor = vec4(col, 1.0);
}
`;

export const waterVertex = /* glsl */ `
uniform float uTime;
varying vec3 vWorld;
varying vec3 vN;
varying float vWave;

void main() {
  vec3 p = position;
  float w1 = sin(p.x * 0.55 + uTime * 1.15) * 0.045;
  float w2 = cos(p.z * 0.72 - uTime * 0.92) * 0.038;
  float w3 = sin((p.x + p.z) * 1.15 + uTime * 1.6) * 0.018;
  p.y += w1 + w2 + w3;
  vWave = w1 + w2;
  vec4 world = modelMatrix * vec4(p, 1.0);
  vWorld = world.xyz;
  vN = normalize(mat3(modelMatrix) * vec3(-0.55 * cos(p.x * 0.55 + uTime * 1.15) * 0.045, 1.0, 0.72 * sin(p.z * 0.72 - uTime * 0.92) * 0.038));
  gl_Position = projectionMatrix * viewMatrix * world;
}
`;

export const waterFragment = /* glsl */ `
uniform float uTime;
uniform float uNight;
uniform vec3 uSunDir;
uniform vec3 uDeep;
uniform vec3 uShallow;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform vec3 uSunColor;
varying vec3 vWorld;
varying vec3 vN;
varying float vWave;

void main() {
  vec3 n = normalize(vN);
  vec3 view = normalize(cameraPosition - vWorld);
  float fres = pow(1.0 - max(dot(view, n), 0.0), 2.6);
  float flow = 0.5 + 0.5 * sin(vWorld.x * 0.35 + vWorld.z * 0.22 + uTime * 0.4);
  float riverMix = smoothstep(-2.1, 2.1, vWorld.z);
  vec3 yangtze = mix(vec3(0.58, 0.34, 0.06), vec3(0.86, 0.58, 0.14), 0.42 + flow * 0.26);
  vec3 jialing = mix(vec3(0.01, 0.52, 0.4), vec3(0.06, 0.88, 0.64), 0.38 + flow * 0.26);
  yangtze = mix(yangtze, uDeep, 0.06 + uNight * 0.42);
  jialing = mix(jialing, uShallow, 0.06 + uNight * 0.36);
  vec3 river = mix(yangtze, jialing, riverMix);
  vec3 col = mix(river, mix(river, uShallow, 0.28), 0.06 + flow * 0.08 + vWave * 0.7);
  col = mix(col, mix(vec3(0.72, 0.8, 0.86), uFogColor, 0.35), fres * 0.24);
  float confluence = exp(-((vWorld.x - 16.8) * (vWorld.x - 16.8) + vWorld.z * vWorld.z) / 16.0);
  col += vec3(0.38, 0.24, 0.05) * confluence * (0.75 + flow * 0.35);
  float seam = exp(-vWorld.z * vWorld.z / 0.85) * smoothstep(8.5, 20.5, vWorld.x);
  col = mix(col, mix(yangtze, jialing, 0.5 + 0.3 * sin(uTime * 0.6 + vWorld.x * 0.7)), seam * 0.88);

  vec3 halfv = normalize(view + normalize(uSunDir));
  float spec = pow(max(dot(n, halfv), 0.0), 90.0);
  col += uSunColor * spec * (0.85 - uNight * 0.35);

  float sparkle = step(0.985, fract(sin(dot(floor(vWorld.xz * 10.0 + uTime), vec2(12.9, 78.2))) * 43758.5));
  col += sparkle * 0.08 * (1.0 - uNight * 0.4);

  col += uNight * vec3(0.22, 0.1, 0.04) * (0.35 + 0.65 * fres);
  col += uNight * vec3(0.05, 0.12, 0.18) * flow;

  float dist = length(cameraPosition - vWorld);
  float fogF = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
  col = mix(col, uFogColor, clamp(fogF, 0.0, 1.0));
  gl_FragColor = vec4(col, 0.94);
}
`;

export function attachWindowShader(material, uniforms) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uNight = uniforms.uNight;
    shader.uniforms.uTime = uniforms.uTime;
    shader.uniforms.uWindowWarm = uniforms.uWindowWarm;
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
         varying vec3 vLocalPos;
         varying vec3 vLocalN;`,
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         vLocalPos = position;
         vLocalN = normal;`,
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
         uniform float uNight;
         uniform float uTime;
         uniform vec3 uWindowWarm;
         varying vec3 vLocalPos;
         varying vec3 vLocalN;
         float hash21(vec2 p) {
           return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
         }`,
      )
      .replace(
        '#include <dithering_fragment>',
        `#include <dithering_fragment>
         vec3 n = abs(normalize(vLocalN));
         vec2 face = n.y > 0.55 ? vLocalPos.xz : (n.x > 0.55 ? vLocalPos.zy : vLocalPos.xy);
         vec2 grid = vec2(face.x * 4.6, face.y * 3.8);
         vec2 cell = floor(grid);
         vec2 f = fract(grid);
         float pane = step(0.22, f.x) * step(f.x, 0.78) * step(0.24, f.y) * step(f.y, 0.76);
         float wall = 1.0 - pane;
         float id = hash21(cell + floor(vLocalPos.zx * 0.37));
         float lit = step(0.38, id);
         float flicker = 0.85 + 0.15 * sin(uTime * (1.4 + id * 3.0) + id * 12.0);
         vec3 glass = mix(vec3(0.18, 0.24, 0.3), uWindowWarm, lit * flicker);
         vec3 dayGlass = mix(vec3(0.35, 0.46, 0.55), vec3(0.55, 0.62, 0.68), id);
         vec3 winCol = mix(dayGlass, glass, clamp(uNight, 0.0, 1.0));
         if (n.y < 0.55) {
           gl_FragColor.rgb = mix(gl_FragColor.rgb, winCol, pane * 0.92);
           gl_FragColor.rgb += uWindowWarm * pane * lit * uNight * 0.55 * flicker;
           gl_FragColor.rgb *= mix(1.0, 0.92, wall * 0.15);
         }`,
      );
  };
  material.customProgramCacheKey = () => 'chongqing-windows';
}
