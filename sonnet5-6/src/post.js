// Post-processing tuned for a "macro photo of a miniature": depth-of-field
// focused on whatever you orbit around, soft bloom on lanterns and glints,
// filmic tone mapping, a warm grade, vignette and a whisper of grain.
import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';

const quadVert = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

function dofFrag(taps) {
  return /* glsl */`
  uniform sampler2D tColor, tDepth; uniform vec2 uRes; uniform float uNear, uFar, uFocus, uAperture, uMaxBlur;
  varying vec2 vUv;
  float linZ(float d){ float z = d * 2.0 - 1.0; return (2.0 * uNear * uFar) / (uFar + uNear - z * (uFar - uNear)); }
  float coc(float z){ return clamp(abs(z - uFocus) / z * uAperture, 0.0, 1.0) * uMaxBlur; }
  void main(){
    float z0 = linZ(texture2D(tDepth, vUv).r);
    float c0 = coc(z0);
    vec3 base = texture2D(tColor, vUv).rgb;
    if (c0 < 0.6) { gl_FragColor = vec4(base, 1.0); return; }
    vec3 sum = base; float wsum = 1.0;
    for (int i = 0; i < ${taps}; i++) {
      float fi = float(i) + 0.5;
      float r = sqrt(fi / float(${taps}));
      float a = fi * 2.39996323;
      vec2 off = vec2(cos(a), sin(a)) * r * c0 / uRes;
      float zs = linZ(texture2D(tDepth, vUv + off).r);
      float cs = coc(zs);
      // Sharp things behind us must not bleed into our blur.
      float w = zs > z0 ? clamp(cs / c0, 0.0, 1.0) : 1.0;
      sum += texture2D(tColor, vUv + off).rgb * w; wsum += w;
    }
    gl_FragColor = vec4(sum / wsum, 1.0);
  }`;
}

const finalFrag = /* glsl */`
uniform sampler2D tColor; uniform float uExposure, uTime, uNight, uVig; uniform vec2 uRes;
varying vec2 vUv;
vec3 aces(vec3 x){ const float a=2.51, b=0.03, c=2.43, d=0.59, e=0.14; return clamp((x*(a*x+b))/(x*(c*x+d)+e), 0.0, 1.0); }
vec3 toSRGB(vec3 c){ return mix(c * 12.92, 1.055 * pow(c, vec3(1.0/2.4)) - 0.055, step(0.0031308, c)); }
float h21(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main(){
  vec3 c = texture2D(tColor, vUv).rgb * uExposure;
  // Gentle split-tone: warm highlights, cool-jade shadows; bluer at night.
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = mix(c, c * vec3(0.92, 1.0, 1.04), smoothstep(0.25, 0.0, l) * 0.35);
  c *= mix(vec3(1.03, 1.0, 0.95), vec3(0.92, 0.97, 1.08), uNight);
  c = aces(c);
  // Slight saturation lift.
  float g = dot(c, vec3(0.299, 0.587, 0.114));
  c = mix(vec3(g), c, 1.08);
  vec2 q = vUv - 0.5;
  q.x *= uRes.x / uRes.y;
  float v = smoothstep(1.05, 0.25, length(q) * uVig);
  c *= mix(0.62, 1.0, v);
  c = toSRGB(c);
  c += (h21(vUv * uRes + fract(uTime) * 91.0) - 0.5) * 0.018;
  gl_FragColor = vec4(c, 1.0);
}`;

export class Post {
  constructor(renderer, { msaa = 4, taps = 20, bloom = true } = {}) {
    this.renderer = renderer;
    this.w = 1; this.h = 1;
    this.sceneRT = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: msaa, depthTexture: new THREE.DepthTexture(1, 1) });
    this.sceneRT.depthTexture.type = THREE.UnsignedIntType;
    this.dofRT = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, depthBuffer: false });
    this.dofMat = new THREE.ShaderMaterial({
      uniforms: { tColor: { value: null }, tDepth: { value: null }, uRes: { value: new THREE.Vector2() }, uNear: { value: 0.1 }, uFar: { value: 1000 }, uFocus: { value: 50 }, uAperture: { value: 2.2 }, uMaxBlur: { value: 8 } },
      vertexShader: quadVert, fragmentShader: dofFrag(taps), depthTest: false, depthWrite: false,
    });
    this.finalMat = new THREE.ShaderMaterial({
      uniforms: { tColor: { value: null }, uExposure: { value: 1 }, uTime: { value: 0 }, uNight: { value: 0 }, uRes: { value: new THREE.Vector2() }, uVig: { value: 1 } },
      vertexShader: quadVert, fragmentShader: finalFrag, depthTest: false, depthWrite: false,
    });
    this.quad = new FullScreenQuad(this.dofMat);
    this.bloomOn = bloom;
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.5, 0.5, 1.0);
    this.dofOn = true;
  }
  setSize(w, h) {
    this.w = w; this.h = h;
    this.sceneRT.setSize(w, h); this.dofRT.setSize(w, h);
    this.dofMat.uniforms.uRes.value.set(w, h);
    this.finalMat.uniforms.uRes.value.set(w, h);
    this.dofMat.uniforms.uMaxBlur.value = Math.max(3, h * 0.0085);
    this.bloom.setSize(Math.max(64, Math.round(w / 2)), Math.max(64, Math.round(h / 2)));
  }
  render(scene, camera, { focus, exposure, time, night, aperture }) {
    const r = this.renderer;
    r.setRenderTarget(this.sceneRT);
    r.clear();
    r.render(scene, camera);
    let src = this.sceneRT;
    if (this.dofOn) {
      const u = this.dofMat.uniforms;
      u.tColor.value = this.sceneRT.texture; u.tDepth.value = this.sceneRT.depthTexture;
      u.uNear.value = camera.near; u.uFar.value = camera.far; u.uFocus.value = focus; u.uAperture.value = aperture;
      this.quad.material = this.dofMat;
      r.setRenderTarget(this.dofRT);
      this.quad.render(r);
      src = this.dofRT;
    }
    if (this.bloomOn) {
      // By day only sun glints bloom; at night every lantern glows.
      this.bloom.threshold = 2.6 + (0.95 - 2.6) * night;
      this.bloom.strength = 0.32 + 0.26 * night;
      this.bloom.render(r, null, src, 0, false);
    }
    const f = this.finalMat.uniforms;
    f.tColor.value = src.texture; f.uExposure.value = exposure; f.uTime.value = time; f.uNight.value = night;
    this.quad.material = this.finalMat;
    r.setRenderTarget(null);
    this.quad.render(r);
  }
}
