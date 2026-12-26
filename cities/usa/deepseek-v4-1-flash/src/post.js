import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

// Tilt-shift miniature blur + colour grade. Runs in linear HDR before OutputPass.
const TiltShiftGradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uResolution: { value: new THREE.Vector2(1, 1) },
    uFocus: { value: 0.52 },
    uBand: { value: 0.16 },
    uBlur: { value: 2.4 },
    uVignette: { value: 0.45 },
    uSaturation: { value: 1.16 },
    uContrast: { value: 1.04 },
    uWarmth: { value: 0.2 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform vec2 uResolution;
    uniform float uFocus, uBand, uBlur, uVignette, uSaturation, uContrast, uWarmth;
    varying vec2 vUv;

    void main() {
      // ── tilt-shift: blur grows with vertical distance from a focus line ──
      float d = abs(vUv.y - uFocus) + 0.09 * abs(vUv.x - 0.5);
      float b = smoothstep(uBand, uBand + 0.36, d);
      b = pow(b, 1.55);
      float r = b * uBlur;                       // blur radius in buffer pixels
      vec2 texel = 1.0 / uResolution;

      vec4 col = vec4(0.0);
      if (r < 0.05) {
        col = texture2D(tDiffuse, vUv);
      } else {
        float wsum = 0.0;
        for (int j = -2; j <= 2; j++) {
          for (int i = -1; i <= 1; i++) {
            vec2 off = vec2(float(i) * r * 0.72, float(j) * r * 1.22) * texel;
            float w = exp(-(float(i) * float(i) * 0.34 + float(j) * float(j) * 0.22));
            col += texture2D(tDiffuse, vUv + off) * w;
            wsum += w;
          }
        }
        col /= wsum;
      }

      col.rgb = max(col.rgb, vec3(0.0));
      // ── colour grade ──
      col.rgb *= vec3(1.0 + uWarmth * 0.075, 1.0 + uWarmth * 0.024, 1.0 - uWarmth * 0.082);
      float lum = dot(col.rgb, vec3(0.2126, 0.7152, 0.0722));
      col.rgb = mix(vec3(lum), col.rgb, uSaturation);
      col.rgb = (col.rgb - 0.18) * uContrast + 0.18;
      // ── vignette ──
      vec2 q = (vUv - 0.5) * vec2(1.06, 1.0);
      float vig = 1.0 - uVignette * smoothstep(0.26, 0.80, length(q));
      col.rgb *= vig;
      gl_FragColor = vec4(max(col.rgb, vec3(0.0)), col.a);
    }
  `,
};

/**
 * Create the post-processing chain: Render(MSAA HDR) → Bloom → TiltShift+Grade → Output(ACES + sRGB).
 */
export function createPost(renderer, scene, camera) {
  const size = renderer.getDrawingBufferSize(new THREE.Vector2());
  const pr = renderer.getPixelRatio();
  const rt = new THREE.WebGLRenderTarget(Math.max(2, size.x), Math.max(2, size.y), {
    type: THREE.HalfFloatType,
    samples: 4,
    depthBuffer: true,
  });
  const composer = new EffectComposer(renderer, rt);
  composer.setPixelRatio(pr);
  composer.setSize(size.x / pr, size.y / pr);

  const renderPass = new RenderPass(scene, camera);
  composer.addPass(renderPass);

  const bloomPass = new UnrealBloomPass(new THREE.Vector2(size.x / pr, size.y / pr), 0.55, 0.62, 0.64);
  composer.addPass(bloomPass);

  const tiltPass = new ShaderPass(TiltShiftGradeShader);
  tiltPass.uniforms.uResolution.value.set(size.x, size.y);
  composer.addPass(tiltPass);

  const outputPass = new OutputPass();
  composer.addPass(outputPass);

  let pixelRatio = pr;

  function setSize(w, h, newPr) {
    if (newPr) { pixelRatio = newPr; composer.setPixelRatio(newPr); }
    composer.setSize(w, h);
    bloomPass.resolution.set(w, h);
    tiltPass.uniforms.uResolution.value.set(Math.round(w * pixelRatio), Math.round(h * pixelRatio));
    bloomPass.setSize(Math.round(w * pixelRatio), Math.round(h * pixelRatio));
  }

  function applyMood(mood, mpr = pixelRatio) {
    bloomPass.strength = mood.bloom;
    bloomPass.threshold = mood.bloomThreshold;
    bloomPass.radius = 0.62;
    const u = tiltPass.uniforms;
    u.uFocus.value = mood.grade.focus;
    u.uBand.value = mood.grade.band;
    u.uBlur.value = mood.grade.blur * mpr;
    u.uVignette.value = mood.grade.vignette;
    u.uSaturation.value = mood.grade.saturation;
    u.uContrast.value = mood.grade.contrast;
    u.uWarmth.value = mood.grade.warmth;
  }

  return {
    composer, bloomPass, tiltPass, renderPass, outputPass, setSize, applyMood,
    get pixelRatio() { return pixelRatio; },
    render() { composer.render(); },
  };
}
