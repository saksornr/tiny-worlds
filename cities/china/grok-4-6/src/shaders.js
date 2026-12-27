export const skyVert = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    vDir = normalize(position);
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`;

export const skyFrag = /* glsl */ `
  precision highp float;
  varying vec3 vDir;
  uniform vec3 uZenith;
  uniform vec3 uHorizon;
  uniform vec3 uNadir;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform float uSunSize;
  uniform float uNight;
  uniform float uTime;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  void main() {
    vec3 n = normalize(vDir);
    float h = n.y * 0.5 + 0.5;
    vec3 col = mix(uNadir, uHorizon, smoothstep(0.42, 0.58, h));
    col = mix(col, uZenith, smoothstep(0.55, 0.95, h));

    float sun = pow(max(dot(n, normalize(uSunDir)), 0.0), mix(80.0, 400.0, uSunSize));
    col += uSunColor * sun * (1.2 - uNight * 0.7);
    float glow = pow(max(dot(n, normalize(uSunDir)), 0.0), 6.0);
    col += uSunColor * glow * 0.18;

    if (uNight > 0.15 && n.y > 0.08) {
      vec2 sp = n.xz / max(n.y, 0.12) * 18.0;
      float s = step(0.995, hash(floor(sp)));
      float tw = 0.55 + 0.45 * sin(uTime * 2.0 + hash(floor(sp)) * 40.0);
      col += vec3(0.85, 0.9, 1.0) * s * tw * uNight;
    }

    gl_FragColor = vec4(col, 1.0);
  }
`;

export const waterVert = /* glsl */ `
  uniform float uTime;
  varying vec3 vWorld;
  varying vec3 vN;
  varying vec2 vUv;

  float wave(vec2 p, float t) {
    float w = sin(p.x * 1.15 + t * 0.85) * 0.045;
    w += sin(p.y * 1.7 + t * 1.05) * 0.03;
    w += sin((p.x + p.y) * 0.55 + t * 0.42) * 0.05;
    w += sin(p.x * 3.4 - p.y * 1.2 + t * 1.6) * 0.012;
    return w;
  }

  void main() {
    vUv = uv;
    vec3 p = position;
    p.y += wave(p.xz, uTime);
    float e = 0.18;
    float dx = wave(p.xz + vec2(e, 0.0), uTime) - wave(p.xz - vec2(e, 0.0), uTime);
    float dz = wave(p.xz + vec2(0.0, e), uTime) - wave(p.xz - vec2(0.0, e), uTime);
    vec3 tng = normalize(vec3(1.0, dx / (e * 2.0), 0.0));
    vec3 btg = normalize(vec3(0.0, dz / (e * 2.0), 1.0));
    vN = normalize(cross(btg, tng));
    vec4 w = modelMatrix * vec4(p, 1.0);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`;

export const waterFrag = /* glsl */ `
  precision highp float;
  varying vec3 vWorld;
  varying vec3 vN;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec3 uDeep;
  uniform vec3 uShallow;
  uniform vec3 uFoam;
  uniform vec3 uSky;
  uniform vec3 uLightDir;
  uniform vec3 uLanterns[16];
  uniform float uLanternCount;
  uniform float uBank;
  uniform vec3 uCam;

  void main() {
    vec3 n = normalize(vN);
    vec3 view = normalize(uCam - vWorld);
    float fres = pow(1.0 - max(dot(view, n), 0.0), 3.2);
    float bank = smoothstep(uBank - 0.55, uBank, abs(vWorld.z));
    vec3 col = mix(uDeep, uShallow, fres * 0.65 + 0.15);
    col = mix(col, uSky, fres * 0.45);

    vec3 halfV = normalize(normalize(uLightDir) + view);
    float spec = pow(max(dot(n, halfV), 0.0), 60.0);
    col += vec3(1.0, 0.92, 0.75) * spec * 0.55;

    for (int i = 0; i < 16; i++) {
      if (float(i) >= uLanternCount) break;
      vec3 lpos = uLanterns[i];
      vec3 toL = lpos - vWorld;
      float dist = length(toL);
      vec3 ldir = toL / max(dist, 0.001);
      vec3 hv = normalize(ldir + view);
      float sp = pow(max(dot(n, hv), 0.0), 48.0);
      float att = 1.0 / (1.0 + dist * dist * 0.045);
      col += vec3(1.0, 0.55, 0.22) * sp * att * 1.8;
      col += vec3(1.0, 0.4, 0.15) * att * 0.04;
    }

    float foam = bank * (0.45 + 0.55 * sin(vWorld.x * 6.0 + uTime * 1.4));
    foam *= 0.35 + 0.65 * sin(vWorld.z * 18.0 + vWorld.x * 4.0);
    col = mix(col, uFoam, clamp(foam * 0.55, 0.0, 0.55));

    float spark = sin(vWorld.x * 14.0 + uTime * 3.0) * sin(vWorld.z * 11.0 - uTime * 2.2);
    col += vec3(0.9, 0.95, 1.0) * step(0.92, spark) * 0.12 * (1.0 - bank);

    gl_FragColor = vec4(col, 0.9);
  }
`;

export const willowVert = /* glsl */ `
  uniform float uTime;
  uniform float uPhase;
  varying vec3 vColor;
  void main() {
    vColor = color;
    vec3 p = position;
    float t = uTime * 0.7 + uPhase;
    float h = clamp((p.y + 0.2) * 0.55, 0.0, 1.0);
    p.x += sin(t + p.y * 2.4) * 0.12 * h;
    p.z += cos(t * 0.8 + p.x) * 0.08 * h;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

export const willowFrag = /* glsl */ `
  varying vec3 vColor;
  void main() {
    gl_FragColor = vec4(vColor, 1.0);
  }
`;
