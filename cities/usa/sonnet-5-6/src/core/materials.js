import * as THREE from 'three';

/** Uniforms shared by every custom material in the scene. */
export const shared = {
  uTime: { value: 0 },
  uGlow: { value: 0 },      // 0 = day, 1 = windows fully lit
  uWind: { value: 0.6 },
  uRain: { value: 0 },
};

export const staticMat = new THREE.MeshStandardMaterial({
  vertexColors: true, roughness: 0.86, metalness: 0, flatShading: true,
});

/** Ground and streets get their own material so rain can make them glisten. */
export const groundMat = new THREE.MeshStandardMaterial({
  vertexColors: true, roughness: 0.92, metalness: 0, flatShading: true,
});

export const vehicleMat = new THREE.MeshStandardMaterial({
  vertexColors: true, roughness: 0.55, metalness: 0.08, flatShading: true,
});

export const doubleMat = new THREE.MeshStandardMaterial({
  vertexColors: true, roughness: 0.8, flatShading: true, side: THREE.DoubleSide,
});

function addGlow(material, color, strength, dayStrength = 0) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uGlow = shared.uGlow;
    shader.uniforms.uTime = shared.uTime;
    shader.uniforms.uGlowColor = { value: new THREE.Color(color) };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aLit;\nvarying float vLit;\nvarying vec3 vGlowPos;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvLit = aLit;\nvGlowPos = position;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uGlow;\nuniform float uTime;\nuniform vec3 uGlowColor;\nvarying float vLit;\nvarying vec3 vGlowPos;')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        {
          float on = step(0.01, vLit) * smoothstep(vLit * 0.6 - 0.15, vLit * 0.6 + 0.2, uGlow);
          float flick = 0.94 + 0.06 * sin(uTime * 2.3 + vLit * 57.0 + vGlowPos.x * 0.7);
          vec3 tint = mix(uGlowColor, uGlowColor * vec3(1.0, 0.82, 0.62), fract(vLit * 7.31));
          totalEmissiveRadiance += tint * on * flick * ${strength.toFixed(2)};
          totalEmissiveRadiance += diffuseColor.rgb * ${dayStrength.toFixed(2)};
        }`);
  };
  material.customProgramCacheKey = () => `glow-${color}-${strength}-${dayStrength}`;
  return material;
}

/** Window panes: dark glass by day, warm light after dusk. aLit = 0 never lights. */
export const glassMat = addGlow(
  new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.18, metalness: 0.25, flatShading: true }),
  '#ffb45a', 2.1
);

/** Bulbs, lanterns, headlights. */
export const lampMat = addGlow(
  new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, flatShading: true }),
  '#ffd28a', 3.6, 0.08
);

export function swayMaterial(params, amount = 1) {
  const m = new THREE.MeshLambertMaterial(params);
  m.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = shared.uTime;
    shader.uniforms.uWind = shared.uWind;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uTime;\nuniform float uWind;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        {
          #ifdef USE_INSTANCING
            vec3 org = instanceMatrix[3].xyz;
          #else
            vec3 org = modelMatrix[3].xyz;
          #endif
          float h = max(position.y, 0.0);
          float gust = sin(uTime * 0.6 + org.x * 0.05) * 0.5 + 0.8;
          float s = sin(uTime * 1.9 + org.x * 0.31 + org.z * 0.23) * uWind * gust * h * h * ${(0.012 * amount).toFixed(4)};
          transformed.x += s;
          transformed.z += s * 0.55;
        }`);
  };
  m.customProgramCacheKey = () => `sway-${amount}`;
  return m;
}
