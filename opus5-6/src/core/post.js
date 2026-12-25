// The lens: contact shadow in the crevices, a shallow macro focus that makes
// everything read as small, bloom from the lanterns, and a warm film finish.
import * as THREE from 'three';

const VS = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }';
const DEPTH = `uniform sampler2D tDepth; uniform vec2 uNF; float lin(vec2 uv){ float d=texture2D(tDepth,uv).r; return uNF.x*uNF.y/(uNF.y-(uNF.y-uNF.x)*d); }
uniform float uFocus,uBlur; float coc(float z){ if(z>uNF.y*.6) return .3*min(1.,uBlur*2.); float c=(z-uFocus)/z*2.7*uBlur; c*=c<0.?.62:1.; return sign(c)*clamp(abs(c)-.07,0.,1.); }`;

export class Lens {
  constructor(renderer, opts) {
    this.r = renderer; this.o = { ao: true, samples: 4, aoTaps: 12, dofTaps: 26, ...opts };
    const T = THREE.HalfFloatType, mk = (o = {}) => new THREE.WebGLRenderTarget(4, 4, { type: T, depthBuffer: false, magFilter: THREE.LinearFilter, minFilter: THREE.LinearFilter, ...o });
    this.main = mk({ depthBuffer: true, samples: this.o.samples }); this.main.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType);
    this.aoA = mk({ type: THREE.UnsignedByteType }); this.aoB = mk({ type: THREE.UnsignedByteType }); this.half = mk(); this.soft = mk(); this.down = [0, 1, 2, 3, 4].map(() => mk()); this.up = [0, 1, 2, 3].map(() => mk());
    this.u = { tDepth: { value: this.main.depthTexture }, uNF: { value: new THREE.Vector2(0.3, 400) }, uFocus: { value: 50 }, uBlur: { value: 1 }, uTan: { value: new THREE.Vector2() }, uOff: { value: 0 }, uPx: { value: new THREE.Vector2() }, uTime: { value: 0 } };
    const mat = (fs, u = {}) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: 'varying vec2 vUv;\n' + fs, uniforms: { ...this.u, ...u }, depthTest: false, depthWrite: false });
    this.mAO = mat(`${DEPTH} uniform vec2 uTan,uPx; uniform float uOff; vec3 vp(vec2 uv){ float z=lin(uv); return vec3((uv*2.-1.+vec2(0.,uOff))*uTan*z,-z); }
      void main(){ vec3 p=vp(vUv); if(-p.z>uNF.y*.6){ gl_FragColor=vec4(1.); return; }
        vec3 r=vp(vUv+vec2(uPx.x,0.))-p, l=p-vp(vUv-vec2(uPx.x,0.)), t=vp(vUv+vec2(0.,uPx.y))-p, b=p-vp(vUv-vec2(0.,uPx.y));
        vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l, abs(t.z)<abs(b.z)?t:b)); float ang=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831; float occ=0.;
        for(int i=0;i<${this.o.aoTaps};i++){ float f=(float(i)+.5)/${this.o.aoTaps}.; float R = (i%2==0)?.5:1.9; float a=ang+float(i)*2.39996; vec2 o=vec2(cos(a),sin(a))*f*min(R/(-p.z)/uTan, vec2(.12))*.5;
          vec3 q=vp(vUv+o)-p; float d=length(q)+1e-4; occ += max(0.,dot(n,q)/d-.12)*(1.-smoothstep(R*.4,R,d)); }
        gl_FragColor=vec4(clamp(1.-occ/${this.o.aoTaps}.*2.5,0.,1.)); }`);
    this.mBlur = mat(`${DEPTH} uniform sampler2D tA; uniform vec2 uPx; void main(){ float z=lin(vUv), s=0., w=0.; for(int x=-2;x<=1;x++) for(int y=-2;y<=1;y++){ vec2 uv=vUv+(vec2(float(x),float(y))+.5)*uPx; float k=exp(-abs(lin(uv)-z)/z*60.)+1e-4; s+=texture2D(tA,uv).r*k; w+=k; } gl_FragColor=vec4(s/w); }`, { tA: { value: this.aoA.texture } });
    this.mHalf = mat(`${DEPTH} uniform sampler2D tC,tA; uniform float uAO; void main(){ vec3 c=texture2D(tC,vUv).rgb; float l=dot(c,vec3(.3,.6,.1)); c*=mix(1.,texture2D(tA,vUv).r,uAO*(1.-smoothstep(1.2,3.,l))); gl_FragColor=vec4(min(c,vec3(24.)),coc(lin(vUv))); }`, { tC: { value: this.main.texture }, tA: { value: this.aoB.texture }, uAO: { value: 1 } });
    this.mDof = mat(`uniform sampler2D tH; uniform vec2 uPx; uniform float uRad; void main(){ vec4 c=texture2D(tH,vUv); vec3 s=c.rgb; float w=1., near=max(0.,-c.a), ang=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831;
        for(int i=0;i<${this.o.dofTaps};i++){ float f=sqrt((float(i)+.5)/${this.o.dofTaps}.), a=ang+float(i)*2.39996; vec4 q=texture2D(tH,vUv+vec2(cos(a),sin(a))*f*uRad*uPx); float reach=q.a>0.?min(q.a,max(abs(c.a),.0)+.02):-q.a; float k=smoothstep(f-.18,f+.1,reach); k*=1.+min(3.,dot(q.rgb,vec3(.33)))*.6; s+=q.rgb*k; w+=k; near=max(near,-q.a*step(f,-q.a+.1)*.8); }
        gl_FragColor=vec4(s/w,max(abs(c.a),near)); }`, { tH: { value: this.half.texture }, uRad: { value: 10 } });
    this.mDown = mat(`uniform sampler2D tS; uniform vec2 uPx; uniform float uFirst; void main(){ vec3 c=texture2D(tS,vUv).rgb*4.; vec2 o=uPx*.5; c+=texture2D(tS,vUv+o).rgb+texture2D(tS,vUv-o).rgb+texture2D(tS,vUv+vec2(o.x,-o.y)).rgb+texture2D(tS,vUv+vec2(-o.x,o.y)).rgb; c/=8.; if(uFirst>.5){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(.95,2.3,l); } gl_FragColor=vec4(c,1.); }`, { tS: { value: null }, uFirst: { value: 0 } });
    this.mUp = mat(`uniform sampler2D tS,tB; uniform vec2 uPx; uniform float uGain; void main(){ vec3 c=vec3(0.); vec2 o=uPx; c+=texture2D(tS,vUv+vec2(-o.x*2.,0.)).rgb+texture2D(tS,vUv+vec2(o.x*2.,0.)).rgb+texture2D(tS,vUv+vec2(0.,o.y*2.)).rgb+texture2D(tS,vUv+vec2(0.,-o.y*2.)).rgb; c+=2.*(texture2D(tS,vUv+o).rgb+texture2D(tS,vUv-o).rgb+texture2D(tS,vUv+vec2(o.x,-o.y)).rgb+texture2D(tS,vUv+vec2(-o.x,o.y)).rgb); gl_FragColor=vec4(c/12.*uGain+texture2D(tB,vUv).rgb,1.); }`, { tS: { value: null }, tB: { value: null }, uGain: { value: 0.85 } });
    this.mOut = mat(`${DEPTH} uniform sampler2D tC,tA,tD,tG; uniform float uAO,uExp,uBloom,uTime,uFade,uNight,uAspect; uniform vec3 uTint;
      vec3 aces(vec3 v){ v=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*v; vec3 a=v*(v+.0245786)-.000090537, b=v*(.983729*v+.4329510)+.238081; return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.); }
      float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
      void main(){ vec3 c=texture2D(tC,vUv).rgb; float l=dot(c,vec3(.3,.6,.1)); c*=mix(1.,texture2D(tA,vUv).r,uAO*(1.-smoothstep(1.2,3.,l))); vec4 d=texture2D(tD,vUv); float k=max(smoothstep(.02,.24,abs(coc(lin(vUv)))),smoothstep(.05,.3,d.a)); c=mix(c,d.rgb,k);
        c+=texture2D(tG,vUv).rgb*uBloom; vec2 q=(vUv-.5)*vec2(min(1.15,uAspect),1.05); float vg=dot(q,q); c*=1.-vg*(.42+.3*uNight); c*=uTint*uExp*1.42; c=aces(c);
        float g=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(g),c,1.13); c=mix(c,c*c*(3.-2.*c),.16); c+=vec3(.012,.008,.016)*(1.-g);
        c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c)); c+=(h(gl_FragCoord.xy+fract(uTime)*61.)-.5)*.018; c=mix(vec3(.93,.89,.80),c,uFade); gl_FragColor=vec4(c,1.); }`,
      { tC: { value: this.main.texture }, tA: { value: this.aoB.texture }, tD: { value: this.soft.texture }, tG: { value: this.up[0].texture }, uAO: { value: 1 }, uExp: { value: 1 }, uBloom: { value: 0.5 }, uFade: { value: 1 }, uNight: { value: 0 }, uAspect: { value: 1 }, uTint: { value: new THREE.Color(1, 1, 1) } });
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.mOut); this.quad.frustumCulled = false; this.scene = new THREE.Scene(); this.scene.add(this.quad); this.cam = new THREE.Camera();
    this.white = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); this.white.needsUpdate = true;
  }
  size(w, h) {
    w = Math.max(16, w | 0); h = Math.max(16, h | 0); if (this.w === w && this.h === h) return; this.w = w; this.h = h; const s = (t, k) => t.setSize(Math.max(2, Math.ceil(w / k)), Math.max(2, Math.ceil(h / k)));
    this.main.setSize(w, h); for (const t of [this.aoA, this.aoB, this.half, this.soft]) s(t, 2); this.down.forEach((t, i) => s(t, 4 << i)); this.up.forEach((t, i) => s(t, 4 << i));
  }
  pass(m, target, w, h) { this.quad.material = m; this.u.uPx.value.set(1 / w, 1 / h); this.r.setRenderTarget(target); this.r.render(this.scene, this.cam); }
  render(scene, camera, focus, time) {
    const r = this.r, t = Math.tan((camera.fov * Math.PI) / 360), u = this.u; u.uNF.value.set(camera.near, camera.far); u.uFocus.value = focus; u.uTan.value.set(t * camera.aspect, t); u.uOff.value = camera.projectionMatrix.elements[9]; u.uTime.value = time; this.mOut.uniforms.uAspect.value = Math.min(1.15, camera.aspect);
    r.setRenderTarget(this.main); r.setClearColor(0, 1); r.clear(); r.render(scene, camera);
    const auto = r.shadowMap.autoUpdate, W = this.half.width, H = this.half.height; r.shadowMap.autoUpdate = false;
    if (this.o.ao) { this.pass(this.mAO, this.aoA, W, H); this.pass(this.mBlur, this.aoB, W, H); }
    const k = this.o.ao ? 1 : 0; this.mHalf.uniforms.uAO.value = this.mOut.uniforms.uAO.value = k;
    this.pass(this.mHalf, this.half, W, H); this.mDof.uniforms.uRad.value = this.h * 0.0085; this.pass(this.mDof, this.soft, W, H);
    let src = this.half; this.down.forEach((d, i) => { this.mDown.uniforms.tS.value = src.texture; this.mDown.uniforms.uFirst.value = i ? 0 : 1; this.pass(this.mDown, d, src.width, src.height); src = d; });
    for (let i = 3; i >= 0; i--) { this.mUp.uniforms.tS.value = src.texture; this.mUp.uniforms.tB.value = this.down[i].texture; this.pass(this.mUp, this.up[i], src.width, src.height); src = this.up[i]; }
    this.pass(this.mOut, null, this.w, this.h); r.shadowMap.autoUpdate = auto;
  }
}
