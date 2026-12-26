// HDR pipeline: MSAA scene -> ambient occlusion -> bloom -> macro-lens depth of field -> filmic grade.
import * as THREE from 'three';

const VS = /* glsl */ `out vec2 vUv; void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`;
const mk = (fs, uniforms, extra = {}) =>
  new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VS, fragmentShader: `precision highp float;in vec2 vUv;layout(location=0) out vec4 o;\n${fs}`, uniforms, depthTest: false, depthWrite: false, toneMapped: false, ...extra });

const DEPTH = /* glsl */ `
uniform sampler2D tDepth; uniform vec2 uNF; uniform vec2 uTan;
float lin(float d){float z=d*2.-1.;return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-z*(uNF.y-uNF.x));}
vec3 vpos(vec2 uv){float z=lin(texture(tDepth,uv).r);return vec3((uv*2.-1.)*uTan*z,-z);}
`;

export class Post {
  constructor(renderer) {
    this.r = renderer;
    this.scene = new THREE.Scene();
    this.cam = new THREE.Camera();
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
    this.tri = new THREE.Mesh(g);
    this.tri.frustumCulled = false;
    this.scene.add(this.tri);
    this.opt = { ao: true, dof: true, bloom: true, samples: 4 };
    this.focus = 150;
    this.aperture = 1;
    const nf = (this.uNF = { value: new THREE.Vector2(1, 900) }), tan = (this.uTan = { value: new THREE.Vector2(1, 1) });
    const T = () => ({ value: null }), px = () => ({ value: new THREE.Vector2() });

    this.mAO = mk(`${DEPTH} uniform vec2 px; uniform float uR;
      float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
      void main(){
        float d0=texture(tDepth,vUv).r; if(d0>=.99999){o=vec4(1.,0.,0.,1.);return;}
        vec3 p=vpos(vUv);
        vec3 l=vpos(vUv-vec2(px.x,0)),r=vpos(vUv+vec2(px.x,0)),b=vpos(vUv-vec2(0,px.y)),t=vpos(vUv+vec2(0,px.y));
        vec3 dx=abs(l.z-p.z)<abs(r.z-p.z)?p-l:r-p, dy=abs(b.z-p.z)<abs(t.z-p.z)?p-b:t-p;
        vec3 n=normalize(cross(dx,dy));
        float a0=ign(gl_FragCoord.xy)*6.2831, occ=0.; float pr=uR/(-p.z*uTan.y)*.5;
        pr=clamp(pr,px.y*2.,.12);
        for(int i=0;i<12;i++){
          float fi=(float(i)+.5)/12.; float a=a0+float(i)*2.39996; float rr=pr*sqrt(fi);
          vec2 uv=vUv+vec2(cos(a)*px.x/px.y,sin(a))*rr; vec3 q=vpos(uv)-p; float dd=dot(q,q);
          float v=dot(q,n)/sqrt(dd+1e-4); occ+=max(v-.09,0.)*smoothstep(uR*uR*2.2,0.,dd);
        }
        occ=clamp(1.-occ/12.*2.35,0.,1.);
        o=vec4(occ,-p.z/uNF.y,0.,1.);
      }`, { tDepth: T(), uNF: nf, uTan: tan, px: px(), uR: { value: 2.4 } });
    this.mAOBlur = mk(`uniform sampler2D tA; uniform vec2 dir;
      void main(){vec4 c=texture(tA,vUv);float s=c.r,w=1.;for(int i=-3;i<=3;i++){if(i==0)continue;vec2 q=texture(tA,vUv+dir*float(i)).rg;
        float k=exp(-abs(q.g-c.g)*900.)*exp(-float(i*i)*.12);s+=q.r*k;w+=k;}o=vec4(s/w,c.g,0.,1.);}`, { tA: T(), dir: px() });
    this.mDown = mk(`uniform sampler2D tA; uniform vec2 px; uniform float uT;
      void main(){vec3 c=vec3(0.);vec2 h=px;
        c+=texture(tA,vUv).rgb*4.;c+=texture(tA,vUv+h*vec2(-1,-1)).rgb;c+=texture(tA,vUv+h*vec2(1,-1)).rgb;c+=texture(tA,vUv+h*vec2(-1,1)).rgb;c+=texture(tA,vUv+h*vec2(1,1)).rgb;
        c/=8.; if(uT>0.){c=min(c,vec3(14.));float l=max(c.r,max(c.g,c.b));c*=smoothstep(uT*.6,uT*1.6,l);}
        o=vec4(c,1.);}`, { tA: T(), px: px(), uT: { value: 0 } });
    this.mUp = mk(`uniform sampler2D tA; uniform vec2 px; uniform float uK;
      void main(){vec3 c=vec3(0.);for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){float w=(2.-abs(float(i)))*(2.-abs(float(j)));c+=texture(tA,vUv+px*vec2(i,j)*1.2).rgb*w;}o=vec4(c/16.*uK,1.);}`,
      { tA: T(), px: px(), uK: { value: 0.8 } }, { blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, transparent: true });
    this.mDof = mk(`${DEPTH} uniform sampler2D tA; uniform vec2 px; uniform float uF,uAp;
      float coc(float z){return clamp((z-uF)/z*uAp,-1.,1.);}
      void main(){
        float z=lin(texture(tDepth,vUv).r),c0=coc(z),R=abs(c0);
        vec3 s=texture(tA,vUv).rgb; float w=1.; float near=0.;
        for(int i=0;i<30;i++){float fi=(float(i)+.5)/30.;float a=float(i)*2.39996;float rr=sqrt(fi);vec2 d=vec2(cos(a),sin(a))*rr;
          vec2 uv=vUv+d*px*7.;float zz=lin(texture(tDepth,uv).r),cc=coc(zz);
          float k=smoothstep(rr-.12,rr+.12,cc>0.&&zz>z?min(abs(cc),R+.05):abs(cc));
          vec3 cl=min(texture(tA,uv).rgb,vec3(9.)); s+=cl*k;w+=k; if(cc<0.)near+=k;}
        o=vec4(s/w,max(R,near/30.*1.4));
      }`, { tDepth: T(), uNF: nf, uTan: tan, tA: T(), px: px(), uF: { value: 100 }, uAp: { value: 1 } });
    this.mFinal = mk(`uniform sampler2D tA,tAO,tB,tD; uniform vec2 px; uniform float uExp,uBloom,uTime,uAO,uDof,uNightK,uVig,uFade; uniform vec3 uTint;
      vec3 agx(vec3 v){
        const mat3 I=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);
        v=I*v; v=clamp(log2(max(v,1e-10)),-12.47393,4.026069); v=(v+12.47393)/(4.026069+12.47393);
        vec3 x2=v*v,x4=x2*x2; v=15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232;
        // "Punchy" look, a little warmer in the highlights
        float l=dot(v,vec3(.2126,.7152,.0722)); v=pow(max(v,0.),vec3(1.24)); v=l+(v-l)*1.36;
        const mat3 O=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);
        v=O*v; return pow(max(v,0.),vec3(2.2));}
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){
        vec3 c=max(texture(tA,vUv).rgb,vec3(0.)); float ao=mix(1.,texture(tAO,vUv).r,uAO);
        if(uDof>0.){vec4 d=texture(tD,vUv);c=mix(c,d.rgb,smoothstep(.06,.3,d.a)*uDof);ao=mix(ao,1.,smoothstep(.2,.8,d.a)*.5);}
        float lum=dot(c,vec3(.3,.6,.1));
        c*=mix(mix(vec3(.62,.58,.66),vec3(1.),ao)*ao,vec3(1.),ao*ao*.0+smoothstep(1.2,3.,lum));
        c+=texture(tB,vUv).rgb*uBloom;
        vec2 q=vUv-.5; float vg=1.-uVig*smoothstep(.25,.95,length(q*vec2(1.05,1.15))*1.25); c*=vg;
        c*=uExp*uTint; c=agx(c);
        c=mix(1.055*pow(max(c,0.),vec3(1./2.4))-.055,12.92*c,vec3(lessThan(c,vec3(.0031308))));
        c+=(h(vUv*917.+fract(uTime))-.5)*.016;
        o=vec4(c*uFade,1.);
      }`, { tA: T(), tAO: T(), tB: T(), tD: T(), px: px(), uExp: { value: 1 }, uBloom: { value: 0.09 }, uTime: { value: 0 }, uAO: { value: 1 }, uDof: { value: 1 }, uNightK: { value: 0 }, uVig: { value: 0.5 }, uFade: { value: 1 }, uTint: { value: new THREE.Color(1, 1, 1) } });
  }
  setSize(w, h) {
    this.dispose();
    this.w = w; this.h = h;
    const H = THREE.HalfFloatType, o = { type: H, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
    const dt = new THREE.DepthTexture(w, h, THREE.UnsignedIntType);
    this.rt = new THREE.WebGLRenderTarget(w, h, { type: H, samples: this.opt.samples, depthTexture: dt });
    const hw = Math.max(1, w >> 1), hh = Math.max(1, h >> 1);
    this.ao1 = new THREE.WebGLRenderTarget(hw, hh, o); this.ao2 = new THREE.WebGLRenderTarget(hw, hh, o);
    this.dof = new THREE.WebGLRenderTarget(hw, hh, o);
    this.bl = [];
    for (let i = 0, a = hw, b = hh; i < 6 && a > 8 && b > 8; i++, a >>= 1, b >>= 1) this.bl.push(new THREE.WebGLRenderTarget(a, b, o));
  }
  dispose() { for (const t of [this.rt, this.ao1, this.ao2, this.dof, ...(this.bl || [])]) t?.dispose(); this.rt?.depthTexture?.dispose(); }
  pass(mat, target, clear = true) {
    this.tri.material = mat;
    this.r.setRenderTarget(target);
    this.r.autoClear = clear;
    this.r.render(this.scene, this.cam);
  }
  render(scene, camera, time) {
    const { r, rt, opt } = this;
    this.uNF.value.set(camera.near, camera.far);
    const t = Math.tan((camera.fov * Math.PI) / 360) / camera.zoom;
    this.uTan.value.set(t * camera.aspect, t);
    r.autoClear = true;
    r.setRenderTarget(rt);
    r.render(scene, camera);
    const auto = r.shadowMap.autoUpdate;
    r.shadowMap.autoUpdate = false;
    const F = this.mFinal.uniforms;
    if (opt.ao) {
      const a = this.mAO.uniforms;
      a.tDepth.value = rt.depthTexture; a.px.value.set(1 / this.ao1.width, 1 / this.ao1.height);
      this.pass(this.mAO, this.ao1);
      const b = this.mAOBlur.uniforms;
      b.tA.value = this.ao1.texture; b.dir.value.set(1 / this.ao1.width, 0); this.pass(this.mAOBlur, this.ao2);
      b.tA.value = this.ao2.texture; b.dir.value.set(0, 1 / this.ao1.height); this.pass(this.mAOBlur, this.ao1);
    }
    F.uAO.value = opt.ao ? 1 : 0;
    if (opt.dof) {
      const d = this.mDof.uniforms;
      d.tDepth.value = rt.depthTexture; d.tA.value = rt.texture; d.px.value.set(1 / this.dof.width, 1 / this.dof.height);
      d.uF.value = this.focus; d.uAp.value = this.aperture;
      this.pass(this.mDof, this.dof);
    }
    F.uDof.value = opt.dof ? 1 : 0;
    const D = this.mDown.uniforms, Up = this.mUp.uniforms;
    let src = rt.texture, sw = this.w, sh = this.h;
    this.bl.forEach((b, i) => { D.tA.value = src; D.px.value.set(1 / sw, 1 / sh); D.uT.value = i === 0 ? 1.05 : 0; this.pass(this.mDown, b); src = b.texture; sw = b.width; sh = b.height; });
    for (let i = this.bl.length - 1; i > 0; i--) { Up.tA.value = this.bl[i].texture; Up.px.value.set(1 / this.bl[i].width, 1 / this.bl[i].height); this.pass(this.mUp, this.bl[i - 1], false); }
    F.tA.value = rt.texture; F.tAO.value = this.ao1.texture; F.tB.value = this.bl[0].texture; F.tD.value = this.dof.texture; F.uTime.value = time;
    this.pass(this.mFinal, null);
    r.shadowMap.autoUpdate = auto;
    r.autoClear = true;
  }
}
