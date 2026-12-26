import * as THREE from 'three';
// Hand-rolled finishing: tilt-shift lens, bloom, filmic grade.
const VS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`;
const pass = (fs, u) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: `varying vec2 vUv;\n${fs}`, uniforms: u, depthTest: false, depthWrite: false });
const T = () => ({ value: null });

export class Post {
  constructor(renderer, camera) {
    this.r = renderer; this.cam = camera;
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false;
    this.scene = new THREE.Scene(); this.scene.add(this.quad); this.ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.samples = 4;
    const half = { type: THREE.HalfFloatType, depthBuffer: false };
    this.half = new THREE.WebGLRenderTarget(2, 2, half); this.blur = new THREE.WebGLRenderTarget(2, 2, half); this.blur2 = new THREE.WebGLRenderTarget(2, 2, half);
    this.mips = Array.from({ length: 6 }, () => new THREE.WebGLRenderTarget(2, 2, half));
    this.focus = 60; this.lens = 1; this.dof = true;

    const COC = `uniform float uNear, uFar, uFocus, uLens; uniform sampler2D tDepth;
      float viewZ(vec2 uv){ float d = texture2D(tDepth, uv).x; return uNear * uFar / (uFar - d * (uFar - uNear)); }
      float coc(float z){ float c = (z - uFocus) / max(z, .1); float dead = .12; c = sign(c) * max(abs(c) - dead, 0.); return clamp(c * uLens * 2.3, -1., 1.); }`;
    this.lensU = { uNear: T(), uFar: T(), uFocus: T(), uLens: T(), tDepth: T() };
    this.down = pass(`uniform sampler2D tA; uniform vec2 uPx; ${COC}
      void main(){ vec3 c = vec3(0.); float w = 0.;
        for (int i = 0; i < 4; i++) { vec2 o = (vec2(i & 1, i >> 1) - .5) * uPx; vec3 s = min(texture2D(tA, vUv + o).rgb, vec3(24.)); float k = 1. / (1. + max(s.r, max(s.g, s.b)) * .25); c += s * k; w += k; }
        gl_FragColor = vec4(c / w, coc(viewZ(vUv))); }`, { tA: T(), uPx: { value: new THREE.Vector2() }, ...this.lensU });
    this.bokeh = pass(`uniform sampler2D tA; uniform vec2 uPx; uniform float uR;
      void main(){ vec4 c0 = texture2D(tA, vUv); vec3 acc = c0.rgb; float tot = 1.; float r0 = abs(c0.a) * uR;
        float ang = 0.;
        for (int i = 1; i < 34; i++) { ang += 2.39996; float rr = sqrt(float(i) / 33.) * uR; vec2 o = vec2(cos(ang), sin(ang)) * rr;
          vec4 s = texture2D(tA, vUv + o * uPx); float sr = abs(s.a) * uR;
          if (s.a > c0.a) sr = min(sr, r0 * 1.6 + .5);          // background never bleeds over the subject
          float k = smoothstep(rr - 1.2, rr + 1.2, max(sr, .0)); k *= 1. + min(3., max(s.r, max(s.g, s.b))) * .35;
          acc += s.rgb * k; tot += k; }
        gl_FragColor = vec4(acc / tot, c0.a); }`, { tA: T(), uPx: { value: new THREE.Vector2() }, uR: { value: 12 } });
    this.soften = pass(`uniform sampler2D tA; uniform vec2 uPx; void main(){ vec4 c = texture2D(tA, vUv) * .25; float a = c.a * 4.;
        c += (texture2D(tA, vUv + uPx) + texture2D(tA, vUv - uPx) + texture2D(tA, vUv + uPx * vec2(1., -1.)) + texture2D(tA, vUv + uPx * vec2(-1., 1.))) * .125;
        c += (texture2D(tA, vUv + uPx * vec2(1.4, 0.)) + texture2D(tA, vUv - uPx * vec2(1.4, 0.)) + texture2D(tA, vUv + uPx * vec2(0., 1.4)) + texture2D(tA, vUv - uPx * vec2(0., 1.4))) * .0625; gl_FragColor = vec4(c.rgb, a); }`, { tA: T(), uPx: { value: new THREE.Vector2() } });
    this.bright = pass(`uniform sampler2D tA; uniform float uTh; void main(){ vec3 c = texture2D(tA, vUv).rgb; float l = max(c.r, max(c.g, c.b)); c *= smoothstep(uTh, uTh + 1.1, l); gl_FragColor = vec4(min(c, vec3(9.)), 1.); }`, { tA: T(), uTh: { value: 0.95 } });
    this.bdown = pass(`uniform sampler2D tA; uniform vec2 uPx; void main(){ vec3 c = texture2D(tA, vUv).rgb * 4.; c += texture2D(tA, vUv + uPx).rgb + texture2D(tA, vUv - uPx).rgb + texture2D(tA, vUv + uPx * vec2(1., -1.)).rgb + texture2D(tA, vUv - uPx * vec2(1., -1.)).rgb; gl_FragColor = vec4(c / 8., 1.); }`, { tA: T(), uPx: { value: new THREE.Vector2() } });
    this.bup = pass(`uniform sampler2D tA; uniform vec2 uPx; void main(){ vec3 c = vec3(0.); c += texture2D(tA, vUv + uPx * vec2(-1., 0.)).rgb + texture2D(tA, vUv + uPx * vec2(1., 0.)).rgb + texture2D(tA, vUv + uPx * vec2(0., -1.)).rgb + texture2D(tA, vUv + uPx * vec2(0., 1.)).rgb;
        c += 2. * (texture2D(tA, vUv + uPx * .5).rgb + texture2D(tA, vUv - uPx * .5).rgb + texture2D(tA, vUv + uPx * vec2(.5, -.5)).rgb + texture2D(tA, vUv + uPx * vec2(-.5, .5)).rgb); gl_FragColor = vec4(c / 12., 1.); }`, { tA: T(), uPx: { value: new THREE.Vector2() } });
    this.bup.blending = THREE.AdditiveBlending; this.bup.transparent = true;
    this.final = pass(`uniform sampler2D tA, tBlur, tBloom; uniform float uExp, uBloom, uT, uDof, uVig, uNightK; ${COC}
      vec3 aces(vec3 v){ v = mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777) * v; vec3 a = v*(v+.0245786)-.000090537, b = v*(.983729*v+.4329510)+.238081; v = a/b;
        return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602) * v, 0., 1.); }
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
      void main(){
        vec3 c = texture2D(tA, vUv).rgb;
        if (uDof > .5) { vec4 b = texture2D(tBlur, vUv); float k = smoothstep(.04, .26, max(abs(coc(viewZ(vUv))), abs(b.a) * .9)); c = mix(c, b.rgb, k); }
        c += texture2D(tBloom, vUv).rgb * uBloom;
        c *= uExp * 1.62;
        c = aces(c);
        float l = dot(c, vec3(.2126,.7152,.0722));
        c = max(mix(vec3(l), c, 1.12), 0.);                                      // a little extra pigment
        c = mix(c, c * vec3(.94, .99, 1.07), (1. - smoothstep(0., .45, l)) * .55); // cool shadows
        c = mix(c, c * vec3(1.035, 1.005, .95), smoothstep(.4, 1., l) * .6);
        vec2 q = vUv - .5; c *= 1. - dot(q, q) * uVig;
        c = mix(c * 12.92, 1.055 * pow(max(c, 1e-5), vec3(1./2.4)) - .055, step(.0031308, c));
        c += (h(gl_FragCoord.xy + fract(uT) * 61.) - .5) * .016;
        gl_FragColor = vec4(c, 1.); }`, { tA: T(), tBlur: T(), tBloom: T(), uExp: { value: 1 }, uBloom: { value: .5 }, uT: { value: 0 }, uDof: { value: 1 }, uVig: { value: .55 }, uNightK: { value: 0 }, ...this.lensU });
  }
  resize(w, h) {
    this.w = w; this.h = h;
    if (this.main) { this.main.dispose(); this.main.depthTexture?.dispose(); }
    this.main = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: this.samples });
    this.main.depthTexture = new THREE.DepthTexture(w, h, THREE.UnsignedIntType);
    const a = Math.max(2, w >> 1), b = Math.max(2, h >> 1);
    this.half.setSize(a, b); this.blur.setSize(a, b); this.blur2.setSize(a, b);
    let x = a, y = b; for (const m of this.mips) { x = Math.max(2, x >> 1); y = Math.max(2, y >> 1); m.setSize(x, y); }
  }
  draw(m, rt) { this.quad.material = m; this.r.setRenderTarget(rt); this.r.render(this.scene, this.ortho); }
  render(scene, exposure, night, time) {
    const { r, cam } = this, L = this.lensU;
    r.setRenderTarget(this.main); r.clear(); r.render(scene, cam);
    const auto = r.autoClear; r.autoClear = false;
    L.uNear.value = cam.near; L.uFar.value = cam.far; L.uFocus.value = this.focus; L.uLens.value = this.lens; L.tDepth.value = this.main.depthTexture;
    this.down.uniforms.tA.value = this.main.texture; this.down.uniforms.uPx.value.set(1 / this.w, 1 / this.h); this.draw(this.down, this.half);
    const hp = new THREE.Vector2(1 / this.half.width, 1 / this.half.height);
    if (this.dof) {
      this.bokeh.uniforms.tA.value = this.half.texture; this.bokeh.uniforms.uPx.value.copy(hp); this.bokeh.uniforms.uR.value = Math.max(4, this.h / 88); this.draw(this.bokeh, this.blur);
      this.soften.uniforms.tA.value = this.blur.texture; this.soften.uniforms.uPx.value.copy(hp); this.draw(this.soften, this.blur2);
    }
    this.bright.uniforms.tA.value = this.half.texture; this.bright.uniforms.uTh.value = 1.05 - night * .45; this.draw(this.bright, this.mips[0]);
    for (let i = 1; i < 6; i++) { const s = this.mips[i - 1]; this.bdown.uniforms.tA.value = s.texture; this.bdown.uniforms.uPx.value.set(1 / s.width, 1 / s.height); this.draw(this.bdown, this.mips[i]); }
    for (let i = 5; i > 0; i--) { const s = this.mips[i]; this.bup.uniforms.tA.value = s.texture; this.bup.uniforms.uPx.value.set(1 / s.width, 1 / s.height); this.draw(this.bup, this.mips[i - 1]); }
    const f = this.final.uniforms;
    f.tA.value = this.main.texture; f.tBlur.value = this.blur2.texture; f.tBloom.value = this.mips[0].texture; f.uDof.value = this.dof ? 1 : 0;
    f.uExp.value = exposure; f.uBloom.value = .10 + night * .13; f.uT.value = time; f.uVig.value = .5 + night * .25; this.draw(this.final, null);
    r.autoClear = auto;
  }
}
