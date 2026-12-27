import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

/* Tilt-shift: the photographic trick that makes a real place look like a toy. */
const TiltShader = {
  uniforms: {
    tDiffuse: { value: null }, uStep: { value: new THREE.Vector2() }, uFocus: { value: 0.5 },
    uBand: { value: 0.2 }, uAmount: { value: 1 }, uFinal: { value: 0 },
  },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse; uniform vec2 uStep; uniform float uFocus, uBand, uAmount, uFinal;
    varying vec2 vUv;
    void main(){
      float d = abs(vUv.y - uFocus);
      float k = smoothstep(uBand, uBand + 0.34, d) * uAmount;
      vec3 col = texture2D(tDiffuse, vUv).rgb;
      if (k > 0.01) {
        col *= 0.2;
        float w[4]; w[0]=0.175; w[1]=0.125; w[2]=0.065; w[3]=0.035;
        for (int i = 1; i <= 4; i++) {
          vec2 o = uStep * float(i) * k;
          col += (texture2D(tDiffuse, vUv + o).rgb + texture2D(tDiffuse, vUv - o).rgb) * w[i-1];
        }
      }
      if (uFinal > 0.5) {
        float l = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(vec3(l), col, 1.12);                       // a touch of hand-paint saturation
        vec2 q = vUv - 0.5;
        col *= 1.0 - dot(q, q) * 0.42;                       // vignette
      }
      gl_FragColor = vec4(col, 1.0);
    }`,
};

export class Post {
  constructor(renderer, scene, camera) {
    this.renderer = renderer;
    const size = renderer.getDrawingBufferSize(new THREE.Vector2());
    const target = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: 4 });
    this.composer = new EffectComposer(renderer, target);
    this.composer.addPass(new RenderPass(scene, camera));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(size.x / 2, size.y / 2), 0.4, 0.55, 0.92);
    this.composer.addPass(this.bloom);
    this.tiltH = new ShaderPass(TiltShader);
    this.tiltV = new ShaderPass(TiltShader);
    this.tiltV.uniforms.uFinal.value = 1;
    this.composer.addPass(this.tiltH);
    this.composer.addPass(this.tiltV);
    this.composer.addPass(new OutputPass());
    this.tilt = true;
  }
  setSize(w, h, pr) {
    this.composer.setPixelRatio(pr);
    this.composer.setSize(w, h);
    const px = 1.7;
    this.tiltH.uniforms.uStep.value.set(px / w, 0);
    this.tiltV.uniforms.uStep.value.set(0, px / h);
  }
  render(env, focusY, zoomFactor) {
    this.bloom.strength = 0.12 + env.glow * 0.5;
    this.bloom.threshold = 1.25 - env.glow * 0.35;
    for (const p of [this.tiltH, this.tiltV]) {
      p.uniforms.uFocus.value = focusY;
      p.uniforms.uAmount.value = this.tilt ? 1.6 * zoomFactor : 0;
      p.uniforms.uBand.value = 0.17;
    }
    this.composer.render();
  }
}
