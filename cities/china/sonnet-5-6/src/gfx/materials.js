// MeshStandardMaterials with a few extra tricks injected: wind, baked night light-pools,
// drifting cloud shadows, procedural brick / granite coursing and self-lit windows & lanterns.
import * as THREE from 'three';
import { HW, HD } from '../world/layout.js';

export const U = {
  uTime: { value: 0 },
  uNight: { value: 0 },
  uGlow: { value: null },
  uGlowRect: { value: new THREE.Vector4(-HW, -HD, HW * 2, HD * 2) },
  uCloud: { value: 0.25 },
  uWind: { value: 1 },
  uWet: { value: 0 },
};

const NOISE = /* glsl */ `
float mqHash(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float mqNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(mqHash(i), mqHash(i+vec2(1,0)), f.x), mix(mqHash(i+vec2(0,1)), mqHash(i+vec2(1,1)), f.x), f.y); }
`;

export function patch(mat, opt = {}) {
  const { wind = false, mode = 'none', map = null, pool = true } = opt;
  mat.userData.key = `mq|${wind}|${mode}|${map}|${pool}`;
  mat.customProgramCacheKey = () => mat.userData.key;
  mat.onBeforeCompile = (sh) => {
    for (const k in U) sh.uniforms[k] = U[k];
    sh.vertexShader = sh.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        ${wind || mode === 'window' || mode === 'lantern' ? 'attribute vec2 aExtra; varying vec2 vExtra;' : ''}
        uniform float uTime; uniform float uWind;
        varying vec3 vWPos; varying vec3 vWNrm;`,
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        ${wind || mode === 'window' || mode === 'lantern' ? 'vExtra = aExtra;' : ''}
        ${
          wind
            ? `{ float ph = position.x*0.21 + position.z*0.17;
          transformed.x += (sin(uTime*1.6+ph) + 0.45*sin(uTime*3.3+ph*2.0+position.y)) * aExtra.x * uWind;
          transformed.z += cos(uTime*1.25+ph*1.3) * aExtra.x * 0.6 * uWind; }`
            : ''
        }
        { vec4 wp = vec4(transformed, 1.0); vec3 on = objectNormal;
          #ifdef USE_INSTANCING
            wp = instanceMatrix * wp; on = mat3(instanceMatrix) * on;
          #endif
          vWPos = (modelMatrix * wp).xyz; vWNrm = normalize(mat3(modelMatrix) * on); }`,
      );

    let frag = sh.fragmentShader.replace(
      '#include <common>',
      `#include <common>
      uniform float uTime, uNight, uCloud, uWet; uniform sampler2D uGlow; uniform vec4 uGlowRect;
      varying vec3 vWPos; varying vec3 vWNrm;
      ${wind || mode === 'window' || mode === 'lantern' ? 'varying vec2 vExtra;' : ''}
      ${NOISE}`,
    );

    if (mode === 'brick' || mode === 'stone') {
      const [bw, bh, m] = mode === 'brick' ? ['0.46', '0.17', 'vec3(0.62,0.52,0.42)'] : ['0.95', '0.42', 'vec3(0.23,0.21,0.18)'];
      frag = frag.replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        { vec3 an = abs(vWNrm);
          if (an.y < 0.6) {
            vec2 bp = an.x > an.z ? vec2(vWPos.z, vWPos.y) : vec2(vWPos.x, vWPos.y);
            float row = floor(bp.y / ${bh});
            float bx = bp.x / ${bw} + mod(row, 2.0) * 0.5;
            vec2 f = vec2(fract(bx), fract(bp.y / ${bh}));
            float fade = 1.0 - smoothstep(0.03, 0.11, fwidth(bp.y));
            float h = mqHash(vec2(floor(bx), row));
            diffuseColor.rgb *= mix(1.0, 0.82 + 0.36*h, fade*0.9 + 0.1);
            float mort = max(1.0 - smoothstep(0.02, 0.09, f.x), 1.0 - smoothstep(0.06, 0.2, f.y));
            diffuseColor.rgb = mix(diffuseColor.rgb, ${m}, mort * fade * 0.6);
          }
          diffuseColor.rgb *= 0.86 + 0.28 * mqNoise(vWPos.xz * 1.7 + vWPos.y * 2.3);
        }`,
      );
    }
    if (mode === 'tile') {
      frag = frag.replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        diffuseColor.rgb *= 0.82 + 0.36 * mqNoise(vWPos.xz * 3.1 + vWPos.y * 4.0);`,
      );
    }

    let emissive = '';
    if (mode === 'window')
      emissive = `
        float lit = step(vExtra.y, uNight * 0.86);
        vec3 wc = mix(vec3(1.0,0.55,0.2), vec3(1.0,0.78,0.45), fract(vExtra.y*7.31));
        if (vExtra.y > 0.93) wc = vec3(0.55,0.72,1.0);
        totalEmissiveRadiance += wc * lit * uNight * (1.5 + 0.9*fract(vExtra.y*13.7));`;
    if (mode === 'lantern')
      emissive = `
        float fl = 0.9 + 0.1*sin(uTime*7.0 + vExtra.y*40.0);
        totalEmissiveRadiance += diffuseColor.rgb * (0.06 + uNight * 2.6) * fl;`;
    if (mode === 'sign') emissive = `totalEmissiveRadiance += diffuseColor.rgb * (uNight * 0.85);`;
    if (mode === 'flood')
      emissive = `totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0,0.66,0.34) * uNight * (0.62 - 0.4*smoothstep(0.0, 26.0, vWPos.y)) * (0.55 + 0.45*clamp(1.0 - vWNrm.y, 0.0, 1.0));`;
    if (mode === 'glow') emissive = `totalEmissiveRadiance += diffuseColor.rgb * (0.4 + uNight * 2.2);`;
    if (emissive) frag = frag.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n{${emissive}\n}`);

    frag = frag.replace(
      '#include <opaque_fragment>',
      `{
        float cl = smoothstep(0.5, 0.72, mqNoise(vWPos.xz*0.035 + vec2(uTime*0.03, uTime*0.012)) * 0.7 + mqNoise(vWPos.xz*0.09 + uTime*0.05) * 0.3);
        outgoingLight *= 1.0 - cl * uCloud * (1.0 - uNight);
        ${
          pool
            ? `vec2 guv = vec2((vWPos.x - uGlowRect.x)/uGlowRect.z, 1.0 - (vWPos.z - uGlowRect.y)/uGlowRect.w);
        vec3 pl = texture2D(uGlow, guv).rgb;
        float hf = 1.0 - smoothstep(1.0, 8.5, vWPos.y);
        outgoingLight += pl * (diffuseColor.rgb * 0.9 + 0.06) * uNight * (0.12 + hf) * 2.3;`
            : ''
        }
        outgoingLight += uWet * 0.05 * smoothstep(0.7, 1.0, vWNrm.y) * vec3(0.6,0.7,0.85) * mqNoise(vWPos.xz*0.6 + 3.0);
      }
      #include <opaque_fragment>`,
    );
    sh.fragmentShader = frag;
  };
  return mat;
}

const std = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, ...o });

export function makeMaterials(signTexture) {
  const M = {
    matte: patch(std({ roughness: 0.92, metalness: 0 })),
    brick: patch(std({ roughness: 0.9 }), { mode: 'brick' }),
    stone: patch(std({ roughness: 0.93 }), { mode: 'stone' }),
    tile: patch(std({ roughness: 0.66 }), { mode: 'tile' }),
    gloss: patch(std({ roughness: 0.3, metalness: 0.05 })),
    metal: patch(std({ roughness: 0.38, metalness: 0.75 })),
    foliage: patch(std({ roughness: 0.88, side: THREE.DoubleSide }), { wind: true }),
    cloth: patch(std({ roughness: 0.95, side: THREE.DoubleSide }), { wind: true }),
    lantern: patch(std({ roughness: 0.6 }), { wind: true, mode: 'lantern' }),
    window: patch(std({ roughness: 0.25, metalness: 0.2 }), { mode: 'window' }),
    flood: patch(std({ roughness: 0.9 }), { mode: 'flood' }),
    glow: patch(std({ roughness: 0.5 }), { mode: 'glow' }),
    sign: patch(new THREE.MeshStandardMaterial({ map: signTexture, roughness: 0.7, side: THREE.DoubleSide }), { mode: 'sign' }),
  };
  return M;
}
