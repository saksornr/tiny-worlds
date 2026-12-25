// One physically based material is taught four extra tricks and shared by almost
// everything: hand-painted grain, settling snow, lantern light and cloud shade.
import * as THREE from 'three';
import { clamp } from './util.js';
import { R } from '../world/layout.js';

export const U = {
  uTime: { value: 0 }, uSnow: { value: 0 }, uLamp: { value: 0 }, uWind: { value: 1 }, uShade: { value: 0.3 },
  uGlowMap: { value: null }, uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uSunCol: { value: new THREE.Color() },
  uLeafA: { value: [] }, uLeafB: { value: [] }, uLeafN: { value: [] },
};

export const NOISE = /* glsl */`
float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float n3(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
`;
export const LAMPLIGHT = /* glsl */`
uniform sampler2D uGlowMap; uniform float uLamp;
vec3 lampLight(vec3 p){
  vec4 g = texture2D(uGlowMap, p.xz/${(R * 2.4).toFixed(2)}+.5);
  float h = exp(-max(0.,abs(p.y-g.g*8.)-.7)*.62);
  return vec3(1.,.5,.19)*g.r*g.r*h*uLamp*2.6;
}`;

// opts: vertex (GLSL run on `transformed` before instancing), colour (GLSL run on diffuseColor),
// head (shared declarations), std (MeshStandardMaterial parameters), noSnow
export function craft(opts = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 1, ...opts.std });
  if (opts.steady) m.defines = { ...m.defines, STEADY: 1 };
  const plain = opts.plain; // geometry without aMat
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U, opts.uniforms || {});
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      ${plain ? '' : 'attribute vec4 aMat;'} varying vec4 vMat; varying vec3 vWP; varying vec3 vWN; uniform float uTime, uWind;
      ${opts.head || ''}`)
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>\n${opts.normal || ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vMat = ${plain ? `vec4(${plain})` : 'aMat'};
        #if defined(USE_INSTANCING) && !defined(STEADY)
          vMat.w = fract(sin(dot(instanceMatrix[3].xz, vec2(12.9898,78.233)))*43758.5453);
        #endif
        ${opts.vertex || ''}`)
      .replace('#include <worldpos_vertex>', `#include <worldpos_vertex>
        { vec4 w = vec4(transformed,1.);
        #ifdef USE_INSTANCING
          w = instanceMatrix*w;
        #endif
        vWP = (modelMatrix*w).xyz; vWN = inverseTransformDirection(transformedNormal, viewMatrix); }`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec4 vMat; varying vec3 vWP; varying vec3 vWN; uniform float uTime, uSnow, uShade; uniform vec3 uSunCol, uSunDir;
      ${NOISE}${LAMPLIGHT}${opts.fragHead || ''}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float grain = n3(vWP*2.6)*.6 + n3(vWP*11.)*.4;
        diffuseColor.rgb *= .86 + .28*grain;
        ${opts.colour || ''}
        float snow = 0.;
        ${opts.noSnow ? '' : `snow = smoothstep(.38,.72, normalize(vWN).y + (grain-.5)*.55) * uSnow * smoothstep(-.02,.12,vWP.y);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86,.9,.97), snow);`}`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = roughness*mix(vMat.x,.9,snow);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = metalness*vMat.y*(1.-snow);')
      .replace('#include <emissivemap_fragment>', `
        float litAt = vMat.w*.72;
        float lit = smoothstep(litAt, litAt+.26, uLamp)*(.93+.07*sin(uTime*(5.+vMat.w*4.)+vMat.w*60.));
        totalEmissiveRadiance += mix(diffuseColor.rgb, vec3(1.,.42,.12), .32)*vMat.z*lit;
        ${opts.emissive || ''}`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
        float veil = 1.-uShade*smoothstep(.48,.72, n3(vec3(vWP.xz*.09+uTime*.022, uTime*.012)));
        reflectedLight.directDiffuse *= veil;
        reflectedLight.indirectDiffuse += lampLight(vWP)*material.diffuseColor*(.75+.25*normalize(vWN).y);
        ${opts.lit || ''}`);
    if (opts.softNormal) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;');
  };
  m.customProgramCacheKey = () => (opts.key || 'craft') + (opts.steady ? '-steady' : '');
  return m;
}

// Foliage kinds share one palette table, so a change of season is one uniform change.
export const KIND = { pine: 0, blossom: 1, green: 2, maple: 3, bamboo: 4, grass: 5, flower: 6, lotus: 7, bloom: 8 };
const KINDS = 9;
const leafHead = `attribute vec4 aLeaf; attribute vec3 aPad; uniform vec3 uLeafA[${KINDS}], uLeafB[${KINDS}]; uniform float uLeafN[${KINDS}];`;
const leafMove = `
  int kd = int(aLeaf.x+.5);
  float keep = smoothstep(aLeaf.y-.06, aLeaf.y+.02, uLeafN[kd]);
  transformed *= keep;
`;
const leafWind = `
  { vec3 o = instanceMatrix[3].xyz; float k = aLeaf.w*uWind;
    vec3 off = vec3(sin(uTime*1.1+o.x*.35+o.z*.2)+.4*sin(uTime*2.7+o.x*1.9+aLeaf.y*6.), .35*sin(uTime*1.9+o.z*1.7+aLeaf.y*9.), .6*sin(uTime*.9+o.z*.4)+.3*sin(uTime*2.3+o.z*2.1));
    vec3 flutter = vec3(0., sin(uTime*4.+aLeaf.y*40.)*.12, 0.)*length(transformed.xz);
    transformed += (off*k*.11 + flutter*k) * mat3(instanceMatrix) / max(1e-4, dot(instanceMatrix[0].xyz,instanceMatrix[0].xyz)); }
`;
export function leafMaterial() {
  return craft({
    key: 'leaf', plain: '.78,0.,0.,0.', softNormal: true, std: { side: THREE.DoubleSide },
    head: leafHead + 'varying vec3 vPad;',
    normal: 'objectNormal = aPad * mat3(instanceMatrix) ;',
    vertex: leafMove + leafWind + `vColor.rgb = mix(uLeafA[kd], uLeafB[kd], clamp(aLeaf.y*.75+aLeaf.z*.4-.1,0.,1.)) * mix(.42,1.12,aLeaf.z) * (color.rgb);`,
    colour: 'float back = 0.;',
    lit: `{ vec3 vd = normalize(cameraPosition - vWP); float thr = pow(max(0., dot(-vd, uSunDir)), 3.);
           reflectedLight.directDiffuse += material.diffuseColor*uSunCol*(.10+.55*thr)*veil*.5; }`,
  });
}
export function leafDepth() {
  const m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nuniform float uTime,uWind;${leafHead}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${leafMove}${leafWind}`);
  };
  return m;
}

// Lantern light is painted from above into a small map: red is brightness, green the height of the flame.
export function paintGlow(lamps) {
  const N = 256, W = R * 2.4, a = new Float32Array(N * N), hgt = new Float32Array(N * N);
  for (const { x, y, z, i = 1, r = 2.2 } of lamps) {
    const cx = (x / W + 0.5) * N, cz = (z / W + 0.5) * N, rr = (r / W) * N;
    for (let j = Math.max(0, Math.floor(cz - rr)); j < Math.min(N, cz + rr); j++)
      for (let k = Math.max(0, Math.floor(cx - rr)); k < Math.min(N, cx + rr); k++) {
        const d = Math.hypot(k + 0.5 - cx, j + 0.5 - cz) / rr; if (d >= 1) continue;
        const f = i * (1 - d) * (1 - d) * (1 + 1.2 * (1 - d)); a[j * N + k] += f; hgt[j * N + k] += f * y;
      }
  }
  const px = new Uint8Array(N * N * 4);
  for (let k = 0; k < N * N; k++) {
    px[k * 4] = 255 * clamp(1 - Math.exp(-a[k] * 0.85));
    px[k * 4 + 1] = a[k] > 0 ? 255 * clamp(hgt[k] / a[k] / 8) : 40; px[k * 4 + 3] = 255;
  }
  const t = new THREE.DataTexture(px, N, N); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
  U.uGlowMap.value = t; return t;
}
