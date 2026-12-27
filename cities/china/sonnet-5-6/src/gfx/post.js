// Our "lens": depth-aware tilt-shift that makes the city read as a miniature, soft bloom for
// lanterns, then a filmic grade.
import * as THREE from 'three';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';

const VERT = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
const mat = (frag, uniforms) => new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: frag, uniforms, depthTest: false, depthWrite: false });

const COC = /* glsl */ `
uniform sampler2D tDepth; uniform float uNear, uFar, uFocus, uAmount;
float viewZ(vec2 uv){ float d = texture2D(tDepth, uv).x; return (uNear*uFar) / (uFar - d*(uFar-uNear)); }
float coc(vec2 uv){
  float z = viewZ(uv);
  float depth = clamp((abs(z - uFocus) - uFocus*0.14) / (uFocus*0.75), 0.0, 1.0);
  float band = smoothstep(0.2, 0.52, abs(uv.y - 0.47));
  return clamp(max(depth*0.85, band*0.9), 0.0, 1.0) * uAmount;
}`;

export class Post {
  constructor(renderer) {
    this.r = renderer;
    const rt = (w, h, o = {}) => new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false, ...o });
    this.scene = rt(4, 4, { depthBuffer: true, samples: 4 });
    this.scene.depthTexture = new THREE.DepthTexture(4, 4);
    this.a = rt(4, 4);
    this.b = rt(4, 4);
    this.mips = Array.from({ length: 5 }, () => rt(4, 4));
    this.quad = new FullScreenQuad();

    this.dof = mat(
      `uniform sampler2D tColor; uniform vec2 uDir; varying vec2 vUv;
       ${COC}
       void main(){
         float c = coc(vUv);
         vec3 sum = texture2D(tColor, vUv).rgb; float wsum = 1.0;
         if (c > 0.02) {
           for (int i = -6; i <= 6; i++) {
             if (i == 0) continue;
             float fi = float(i)/6.0;
             vec2 uv = vUv + uDir * fi * c;
             float sc = coc(uv);
             // sharp things must not smear into the blur around them
             float w = exp(-fi*fi*2.2) * clamp(sc / max(c, 0.001), 0.08, 1.0);
             sum += texture2D(tColor, uv).rgb * w; wsum += w;
           }
         }
         gl_FragColor = vec4(sum/wsum, 1.0);
       }`,
      { tColor: { value: null }, tDepth: { value: null }, uDir: { value: new THREE.Vector2() }, uNear: { value: 1 }, uFar: { value: 1000 }, uFocus: { value: 100 }, uAmount: { value: 1 } },
    );
    this.down = mat(
      `uniform sampler2D tColor; uniform vec2 uTexel; uniform float uThreshold; varying vec2 vUv;
       vec3 pick(vec2 o){ vec3 c = texture2D(tColor, vUv + o*uTexel).rgb;
         if (uThreshold > 0.0) { float l = max(c.r, max(c.g, c.b)); c *= smoothstep(uThreshold, uThreshold*2.2, l); c = min(c, vec3(14.0)); }
         return c; }
       void main(){ vec3 s = pick(vec2(0.0))*4.0 + pick(vec2(-1.0,-1.0)) + pick(vec2(1.0,-1.0)) + pick(vec2(-1.0,1.0)) + pick(vec2(1.0,1.0));
         gl_FragColor = vec4(s/8.0, 1.0); }`,
      { tColor: { value: null }, uTexel: { value: new THREE.Vector2() }, uThreshold: { value: 0 } },
    );
    this.up = mat(
      `uniform sampler2D tColor; uniform vec2 uTexel; varying vec2 vUv;
       void main(){ vec3 s = vec3(0.0);
         for (int x=-1;x<=1;x++) for (int y=-1;y<=1;y++) { float w = (x==0?2.0:1.0)*(y==0?2.0:1.0); s += texture2D(tColor, vUv + vec2(x,y)*uTexel).rgb*w; }
         gl_FragColor = vec4(s/16.0, 1.0); }`,
      { tColor: { value: null }, uTexel: { value: new THREE.Vector2() } },
    );
    this.up.blending = THREE.AdditiveBlending;
    this.up.transparent = true;
    this.final = mat(
      `uniform sampler2D tColor, tBloom; uniform float uBloom, uExposure, uSat, uTime; uniform vec3 uTint; varying vec2 vUv;
       vec3 aces(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14), 0.0, 1.0); }
       void main(){
         vec3 c = texture2D(tColor, vUv).rgb + texture2D(tBloom, vUv).rgb * uBloom;
         c *= uExposure;
         // filmic shoulder, but keep mid-tones close to the painted colours
         vec3 m = aces(c*0.86);
         float l = dot(m, vec3(0.2126,0.7152,0.0722));
         m = mix(vec3(l), m, uSat) * uTint;
         m = clamp(m, 0.0, 1.0);
         vec3 s = mix(m*12.92, 1.055*pow(m, vec3(1.0/2.4)) - 0.055, step(0.0031308, m));
         vec2 q = vUv - 0.5;
         s *= 1.0 - dot(q,q)*0.42;
         s += (fract(sin(dot(vUv*1000.0 + uTime, vec2(12.9898,78.233)))*43758.5453) - 0.5) / 255.0 * 1.6;
         gl_FragColor = vec4(s, 1.0);
       }`,
      { tColor: { value: null }, tBloom: { value: null }, uBloom: { value: 0.5 }, uExposure: { value: 1 }, uSat: { value: 1.1 }, uTime: { value: 0 }, uTint: { value: new THREE.Color(1, 1, 1) } },
    );
  }

  setSize(w, h) {
    this.w = w;
    this.h = h;
    this.scene.setSize(w, h);
    this.a.setSize(w, h);
    this.b.setSize(w, h);
    let mw = w, mh = h;
    for (const m of this.mips) {
      mw = Math.max(2, mw >> 1);
      mh = Math.max(2, mh >> 1);
      m.setSize(mw, mh);
    }
  }

  pass(material, target, clear = true) {
    this.quad.material = material;
    this.r.setRenderTarget(target);
    if (clear) this.r.clear();
    this.quad.render(this.r);
  }

  render(scene, camera, { focus, tilt, bloom, exposure, saturation, time, tint }) {
    const r = this.r;
    r.setRenderTarget(this.scene);
    r.clear();
    r.render(scene, camera);

    let color = this.scene.texture;
    if (tilt > 0.01) {
      const u = this.dof.uniforms;
      u.tDepth.value = this.scene.depthTexture;
      u.uNear.value = camera.near;
      u.uFar.value = camera.far;
      u.uFocus.value = focus;
      u.uAmount.value = tilt;
      const px = 0.0095; // blur radius as a fraction of screen height
      u.tColor.value = color;
      u.uDir.value.set((px * this.h) / this.w, 0);
      this.pass(this.dof, this.a);
      u.tColor.value = this.a.texture;
      u.uDir.value.set(0, px);
      this.pass(this.dof, this.b);
      color = this.b.texture;
    }

    // bloom pyramid
    let src = this.scene.texture, sw = this.w, sh = this.h;
    this.mips.forEach((m, i) => {
      this.down.uniforms.tColor.value = src;
      this.down.uniforms.uTexel.value.set(1 / sw, 1 / sh);
      this.down.uniforms.uThreshold.value = i === 0 ? 1.05 : 0;
      this.pass(this.down, m);
      src = m.texture;
      sw = m.width;
      sh = m.height;
    });
    for (let i = this.mips.length - 1; i > 0; i--) {
      const s = this.mips[i];
      this.up.uniforms.tColor.value = s.texture;
      this.up.uniforms.uTexel.value.set(1 / s.width, 1 / s.height);
      r.autoClear = false;
      this.pass(this.up, this.mips[i - 1], false);
      r.autoClear = true;
    }

    const f = this.final.uniforms;
    f.tColor.value = color;
    f.tBloom.value = this.mips[0].texture;
    f.uBloom.value = bloom;
    f.uExposure.value = exposure;
    f.uSat.value = saturation;
    f.uTime.value = time % 10;
    f.uTint.value.copy(tint);
    this.pass(this.final, null);
  }
}
