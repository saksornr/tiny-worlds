import * as THREE from 'three';
import { HX, HZ, H, W, D } from './layout.js';
// Bakes a top-down height map of everything that stands still. Shaders compare a
// point's height with the blurred height around it: cheap, convincing contact shade
// for the whole city from a single texture read.
export function bakeField(renderer, scene, meshes) {
  const w = 1024, h = Math.round((1024 * D) / W), opt = { type: THREE.HalfFloatType, magFilter: THREE.LinearFilter, minFilter: THREE.LinearFilter };
  const raw = new THREE.WebGLRenderTarget(w, h, opt);
  const mat = new THREE.ShaderMaterial({ side: THREE.DoubleSide, vertexShader: `varying float vH; void main(){ vec4 p = vec4(position, 1.);
    #ifdef USE_INSTANCING
      p = instanceMatrix * p;
    #endif
    p = modelMatrix * p; vH = p.y; gl_Position = vec4(p.x / ${HX.toFixed(1)}, p.z / ${HZ.toFixed(1)}, -p.y / 60., 1.); }`, fragmentShader: 'varying float vH; void main(){ gl_FragColor = vec4(vH, 0., 0., 1.); }' });
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); cam.layers.set(5); meshes.forEach((m) => m.layers.enable(5));
  const bg = scene.background, col = renderer.getClearColor(new THREE.Color()), al = renderer.getClearAlpha(); const auto = renderer.shadowMap.autoUpdate; renderer.shadowMap.autoUpdate = false;
  scene.overrideMaterial = mat; renderer.setClearColor(0x000000, 0); renderer.setRenderTarget(raw); renderer.clear(); renderer.render(scene, cam); scene.overrideMaterial = null; meshes.forEach((m) => m.layers.disable(5)); scene.background = bg; renderer.shadowMap.autoUpdate = auto;
  const gw = 768, gh = Math.round((768 * D) / W), d = new Uint16Array(gw * gh * 4); for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) { const k = (j * gw + i) * 4, v = H(-HX + ((i + 0.5) / gw) * W, -HZ + ((j + 0.5) / gh) * D); d[k] = THREE.DataUtils.toHalfFloat(v); d[k + 3] = THREE.DataUtils.toHalfFloat(1); }
  const gt = new THREE.DataTexture(d, gw, gh, THREE.RGBAFormat, THREE.HalfFloatType); gt.magFilter = gt.minFilter = THREE.LinearFilter; gt.needsUpdate = true;
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); quad.frustumCulled = false; const sc = new THREE.Scene(); sc.add(quad); const oc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const vs = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }', run = (fs, u, rt) => { quad.material = new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader: 'varying vec2 vUv;' + fs, uniforms: u, depthTest: false, depthWrite: false }); renderer.setRenderTarget(rt); renderer.render(sc, oc); quad.material.dispose(); };
  const blur = `uniform sampler2D tA; uniform vec2 uD; void main(){ float s = 0., w = 0.; for (int i = -8; i <= 8; i++) { float k = exp(-float(i * i) / 26.); s += texture2D(tA, vUv + uD * float(i)).r * k; w += k; } gl_FragColor = vec4(s / w, 0., 0., 1.); }`;
  const a = new THREE.WebGLRenderTarget(w, h, opt), b = new THREE.WebGLRenderTarget(w, h, opt), c = new THREE.WebGLRenderTarget(512, h >> 1, opt), e = new THREE.WebGLRenderTarget(512, h >> 1, opt), out = new THREE.WebGLRenderTarget(w, h, opt), V = (x, y) => ({ value: new THREE.Vector2(x, y) });
  run(blur, { tA: { value: raw.texture }, uD: V(0.10 / W, 0) }, a); run(blur, { tA: { value: a.texture }, uD: V(0, 0.10 / D) }, b);
  run(blur, { tA: { value: b.texture }, uD: V(0.5 / W, 0) }, c); run(blur, { tA: { value: c.texture }, uD: V(0, 0.5 / D) }, e);
  run('uniform sampler2D tS, tL, tG; void main(){ gl_FragColor = vec4(texture2D(tS, vUv).r, texture2D(tL, vUv).r, texture2D(tG, vUv).r, 1.); }', { tS: { value: b.texture }, tL: { value: e.texture }, tG: { value: gt } }, out);
  renderer.setRenderTarget(null); renderer.setClearColor(col, al); for (const t of [raw, a, b, c, e, gt]) t.dispose();
  return out.texture;
}
