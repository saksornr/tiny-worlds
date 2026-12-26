import * as THREE from 'three';
import { W, D } from './layout.js';

// Uniforms shared by every shader in the box.
export const G = {
  uTime: { value: 0 },
  uNight: { value: 0 },          // 0 day .. 1 full night; windows wake along this ramp
  uLate: { value: 0 },           // small hours: most windows go dark again
  uSnow: { value: 0 },
  uLeaf: { value: 1 },           // 1 full autumn canopy .. 0 bare
  uMist: { value: 0 },
  uMistColor: { value: new THREE.Color(0xdfe6ea) },
  uField: { value: null },       // R,G blurred scene height (contact shade) · B ground height
  uLamps: { value: null },       // top-down map of lamplight
  uWind: { value: 1 },
  uCam: { value: new THREE.Vector3() },
  uBridge: { value: new THREE.Color(0.35, 0.55, 1) },
};

export const NOISE = /* glsl */`
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
float fbm2(vec2 p){ return .5*vnoise(p) + .25*vnoise(p*2.03+7.1) + .125*vnoise(p*4.1+3.7) + .0625*vnoise(p*8.3); }
`;
/** Low fog that clings to the lake and creeps up the avenues. */
export const MIST = /* glsl */`
uniform float uMist; uniform vec3 uMistColor;
vec3 applyMist(vec3 col, vec3 w, vec3 cam, float t){
  if (uMist < .004) return col;
  vec3 d = normalize(cam - w);
  float lake = smoothstep(-30., 30., w.x + w.z * .25);
  float n = fbm2(w.xz * .055 + vec2(-t * .05, t * .018)) + .35 * fbm2(w.xz * .16 - vec2(t * .09, 0.));
  float top = mix(2.6, 6.2, lake) * (.35 + n * 1.3);
  float depth = max(0., top - max(w.y, -.2)) / max(d.y, .42);
  float edge = smoothstep(75., 66., abs(w.x)) * smoothstep(55., 47., abs(w.z));
  float a = 1. - exp(-depth * .13 * uMist * (.45 + n * 1.25));
  return mix(col, uMistColor * (.90 + .16 * n), a * .90 * edge);
}`;

const VERT_PARS = /* glsl */`
attribute vec4 aGlow; attribute vec4 aMat;
varying vec4 vGlow; varying vec4 vMat; varying vec3 vW;
uniform float uTime; uniform float uWind; uniform float uLeaf;
`;
const FRAG_PARS = /* glsl */`
varying vec4 vGlow; varying vec4 vMat; varying vec3 vW;
uniform float uTime, uNight, uLate, uSnow; uniform sampler2D uField, uLamps; uniform vec3 uCam;
${NOISE}${MIST}`;

/**
 * Teach a MeshStandardMaterial our per-vertex paint, lamplight, contact shade,
 * snow and mist. opts: {snow: 0..1, vpars, vert, frag, terrain, glowK}
 */
export function cityMaterial(opts = {}) {
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0, side: opts.side ?? THREE.DoubleSide, envMapIntensity: opts.env ?? 1 });
  mat.onBeforeCompile = (sh) => {
    for (const k of ['uTime', 'uNight', 'uLate', 'uSnow', 'uField', 'uLamps', 'uMist', 'uMistColor', 'uWind', 'uCam', 'uLeaf', 'uBridge']) sh.uniforms[k] = G[k];
    Object.assign(sh.uniforms, opts.uniforms || {});
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>\n${VERT_PARS}\n${opts.vpars || ''}`)
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>\n${opts.vnormal || ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${opts.vert || ''}`)
      .replace('#include <project_vertex>', `#include <project_vertex>
        vec4 wp_ = vec4(transformed, 1.);
        #ifdef USE_INSTANCING
          wp_ = instanceMatrix * wp_;
        #endif
        vW = (modelMatrix * wp_).xyz; vGlow = aGlow; vMat = aMat; ${opts.vpost || ''}`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>\n${FRAG_PARS}\n${opts.fpars || ''}`)
      .replace('#include <emissivemap_fragment>', /* glsl */`
        #include <emissivemap_fragment>
        vec3 wN = inverseTransformDirection(normal, viewMatrix);
        vec2 mUv = vW.xz / vec2(${W}., ${D}.) + .5;
        vec4 fld = texture2D(uField, mUv);
        roughnessFactor = vMat.x; metalnessFactor = vMat.y;
        ${opts.terrain ? `
          float g1 = vnoise(vW.xz * 2.2), g2 = vnoise(vW.xz * 9.), g3 = vnoise(vW.xz * 24.);
          diffuseColor.rgb *= .74 + .22 * g1 + .18 * g2 + .14 * g3;` : ''}
        ${opts.masonry ? `
        { // painted card and scribed brick, resolved only when you lean in
          vec2 q = abs(wN.x) > abs(wN.z) ? vec2(vW.z, vW.y) : vec2(vW.x, vW.y); float wall = step(abs(wN.y), .5);
          float g1 = vnoise(q * vec2(1.1, .5) + 3.), g2 = vnoise(q * vec2(6., 2.2));
          diffuseColor.rgb *= mix(.93 + .12 * vnoise(vW.xz * 2.3), .86 + .16 * g1 + .10 * g2, wall);
          if (vMat.w > .3 && vMat.w < .7 && wall > .5) {
            vec2 b = q / vec2(.17, .062); b.x += .5 * mod(floor(b.y), 2.); float fw = max(fwidth(b.y), fwidth(b.x)); float vis = smoothstep(.75, .22, fw);
            vec2 f = fract(b); float mortar = 1. - smoothstep(.0, .16, f.y) * smoothstep(.0, .06, f.x); float tone = h21(floor(b));
            diffuseColor.rgb *= mix(1., (.80 + .36 * tone), vis); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.25 + .035, mortar * vis * .7);
          }
        }` : ''}
        ${opts.frag || ''}
        {
          float sn = uSnow * ${(opts.snow ?? 1).toFixed(2)} * (1. - vMat.z) * smoothstep(.42, .74, wN.y + (vnoise(vW.xz * 3.1 + vW.y) - .5) * .34);
          sn = vMat.z > .05 && vMat.z < .95 ? min(1., sn * (.5 + 1.5 * vnoise(vW.xz * 1.3) * vnoise(vW.xz * 4.7) * 2.)) : sn;
          vec3 snowC = vec3(.66, .73, .84) * (.94 + .1 * vnoise(vW.xz * .8 + 4.)); snowC += step(.985, h21(floor(vW.xz * 34.) + floor(uCam.xz * 2.))) * .35;
          diffuseColor.rgb = mix(diffuseColor.rgb, snowC, sn);
          roughnessFactor = mix(roughnessFactor, .92, sn); metalnessFactor *= 1. - sn;
        }
        {
          vec3 lamp = texture2D(uLamps, mUv).rgb; lamp *= lamp;
          float above = vW.y - max(fld.b, .1);
          float k = uNight * smoothstep(5., .0, above) * (.7 + .3 * abs(wN.y));
          totalEmissiveRadiance += (diffuseColor.rgb * .92 + .02) * lamp * k * 2.6;
        }
        {
          float t = vGlow.a;
          if (t > .001) {
            float on = smoothstep(t, t + .05, uNight * 1.03);
            on *= mix(1., step(.5, fract(t * 61.7 + .13)), uLate * step(.12, t) * step(t, .93));
            ${opts.masonry ? `if (t > .19) { vec2 rq = abs(wN.x) > abs(wN.z) ? vW.zy : vW.xy; float near = smoothstep(46., 16., distance(uCam, vW)); on *= mix(.8, .34 + .62 * vnoise(rq * vec2(5.5, 7.) + t * 40.) + .28 * vnoise(rq * vec2(19., 3.)), near); }` : ''}
            totalEmissiveRadiance += vGlow.rgb * vGlow.rgb * on * ${(opts.glowK ?? 2.1).toFixed(2)};
          }
        }`)
      .replace('#include <aomap_fragment>', /* glsl */`
        {
          float ao = (1. - clamp((fld.r - vW.y) * .34, 0., .46)) * (1. - clamp((fld.g - vW.y) * .085, 0., .34));
          reflectedLight.indirectDiffuse *= ao; reflectedLight.indirectSpecular *= ao * ao;
          reflectedLight.directDiffuse *= mix(1., ao, .3);
        }`)
      .replace('#include <opaque_fragment>', `
        outgoingLight = applyMist(outgoingLight, vW, uCam, uTime);
        ${opts.fend || ''}
        #include <opaque_fragment>`);
  };
  mat.customProgramCacheKey = () => opts.key || JSON.stringify([opts.snow, opts.terrain, opts.frag, opts.vert, opts.glowK, opts.fend, opts.vpost, opts.vnormal, opts.masonry]);
  return mat;
}

/** Depth material that repeats a vertex deformation, so shadows move with the thing. */
export function depthFor(vpars, vert) {
  const m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide });
  m.onBeforeCompile = (sh) => {
    for (const k of ['uTime', 'uWind', 'uLeaf']) sh.uniforms[k] = G[k];
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>\nuniform float uTime; uniform float uWind; uniform float uLeaf;\n${vpars}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${vert}`);
  };
  m.customProgramCacheKey = () => 'depth' + vert;
  return m;
}
