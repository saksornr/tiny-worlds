// One "world" material is shared by almost every mesh in the diorama.
// Extra vertex attributes drive wind sway (vegetation, banners) and glow
// (lanterns, windows), and anything below the waterline gets caustics.
import * as THREE from 'three';

export const U = {
  uTime: { value: 0 },
  uWind: { value: 1 },
  uGlow: { value: 0 },
  uSunCol: { value: new THREE.Color(1, 0.9, 0.7) },
  uCaustic: { value: 1 },
};

const CAUSTIC = /* glsl */`
float causticPattern(vec2 p, float t){
  vec2 q = p + vec2(sin(p.y*1.7 + t), cos(p.x*1.3 - t*0.8))*0.6;
  float a = sin(q.x*2.9) * sin(q.y*3.1);
  vec2 r = p*1.6 + vec2(cos(p.y*2.3 - t*1.1), sin(p.x*1.9 + t*0.9))*0.5;
  float b = sin(r.x*2.2+1.0) * sin(r.y*2.6+2.0);
  return pow(clamp(1.0 - abs(a+b)*0.9, 0.0, 1.0), 6.0);
}`;

export function worldMaterial({ roughness = 0.85, metalness = 0, terrain = false, flat = false, side = THREE.FrontSide, key = '' } = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness, metalness, flatShading: flat, side });
  if (terrain) m.defines = { TERRAIN: 1 };
  m.onBeforeCompile = (sh) => {
    for (const k in U) sh.uniforms[k] = U[k];
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>
        attribute float sway; attribute float glow;
        uniform float uTime; uniform float uWind;
        varying float vGlow; varying float vSway; varying vec3 vWorldP;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vGlow = glow; vSway = sway;
        #ifndef TERRAIN
        if (sway > 0.0) {
          vec4 wp0 = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            wp0 = instanceMatrix * wp0;
          #endif
          wp0 = modelMatrix * wp0;
          float ph = wp0.x * 0.35 + wp0.z * 0.27;
          float s = sway * uWind;
          transformed.x += s * (sin(uTime * 1.3 + ph) * 0.6 + sin(uTime * 2.9 + ph * 1.7 + wp0.y) * 0.22);
          transformed.z += s * (cos(uTime * 1.1 + ph * 1.3) * 0.45);
        }
        #endif`)
      .replace('#include <project_vertex>', `#include <project_vertex>
        {
          vec4 wp1 = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            wp1 = instanceMatrix * wp1;
          #endif
          vWorldP = (modelMatrix * wp1).xyz;
        }`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        uniform float uTime; uniform float uGlow; uniform vec3 uSunCol; uniform float uCaustic;
        varying float vGlow; varying float vSway; varying vec3 vWorldP;
        ${CAUSTIC}`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        #ifdef TERRAIN
          roughnessFactor = mix(roughnessFactor, 0.28, vSway);
        #endif`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        if (vGlow > 0.0) {
          float fl = 0.9 + 0.1 * sin(uTime * 9.0 + vWorldP.x * 4.0 + vWorldP.z * 3.0) * sin(uTime * 5.3 + vWorldP.y * 7.0);
          totalEmissiveRadiance += vColor.rgb * vGlow * uGlow * fl;
        }`)
      .replace('#include <opaque_fragment>', `
        if (vWorldP.y < -0.02) {
          float depth = -vWorldP.y;
          float c = causticPattern(vWorldP.xz * 1.6, uTime * 0.7);
          outgoingLight += diffuseColor.rgb * uSunCol * c * uCaustic * 0.9 * exp(-depth * 1.2);
          outgoingLight *= mix(vec3(1.0), vec3(0.45, 0.72, 0.72), clamp(depth * 1.6, 0.0, 0.85));
        }
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'world' + (terrain ? 't' : '') + (flat ? 'f' : '') + key;
  return m;
}

export const MAT = {};
export function initMaterials() {
  MAT.world = worldMaterial({ roughness: 0.82 });
  MAT.worldDS = worldMaterial({ roughness: 0.8, side: THREE.DoubleSide, key: 'ds' });
  MAT.glossy = worldMaterial({ roughness: 0.32, key: 'g' });
  MAT.glaze = worldMaterial({ roughness: 0.4, side: THREE.DoubleSide, key: 'gz' });
  MAT.terrain = worldMaterial({ roughness: 0.95, terrain: true });
  return MAT;
}
