import * as THREE from 'three';
import { A, B, height } from './layout.js';
import { U, GLSL_COMMON } from '../core/materials.js';

export class River {
  constructor(renderer, scene) {
    this.renderer = renderer;
    this.scene = scene;
    this.y = 0;
    this.enabled = true;
    // Depth and foam, baked once
    const W = 448, H = 328, data = new Uint8Array(W * H * 4);
    this.W = W; this.H = H; this.data = data;
    for (let j = 0; j < H; j++)
      for (let i = 0; i < W; i++) {
        const x = -A + ((i + 0.5) / W) * 2 * A, z = -B + ((j + 0.5) / H) * 2 * B, y = height(x, z), o = (j * W + i) * 4;
        data[o] = Math.max(0, Math.min(255, ((y + 3) / 4) * 255));
        data[o + 3] = 255;
      }
    this.map = new THREE.DataTexture(data, W, H, THREE.RGBAFormat);
    this.map.minFilter = this.map.magFilter = THREE.LinearFilter;
    this.map.needsUpdate = true;
    this.rt = new THREE.WebGLRenderTarget(1024, 640, { type: THREE.HalfFloatType, samples: 0, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
    this.vcam = new THREE.PerspectiveCamera();
    this.vcam.layers.set(1);
    this.tm = new THREE.Matrix4();
    const mat = (this.mat = new THREE.ShaderMaterial({
      uniforms: {
        ...U, tRefl: { value: this.rt.texture }, tMap: { value: this.map }, uTM: { value: this.tm }, uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uSunCol: { value: new THREE.Color() },
        uDeep: { value: new THREE.Color('#1c5a50') }, uShallow: { value: new THREE.Color('#86ab7c') }, uAmb: { value: new THREE.Color(1, 1, 1) }, uSky: { value: new THREE.Color(0.6, 0.7, 0.8) }, uRain: { value: 0 }, uHasRefl: { value: 1 },
      },
      vertexShader: /* glsl */ `varying vec3 vWp; varying vec4 vR; uniform mat4 uTM;
        void main(){vec4 w=modelMatrix*vec4(position,1.);vWp=w.xyz;vR=uTM*w;gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader: /* glsl */ `precision highp float;
        varying vec3 vWp; varying vec4 vR;
        uniform sampler2D tRefl,tMap,uLampMap; uniform vec4 uLampExt; uniform float uTime,uNight,uShow,uMist,uRain,uHasRefl,uGrow,uLampGain; uniform vec3 uSunDir,uSunCol,uDeep,uShallow,uAmb,uSky,uMistCol;
        ${GLSL_COMMON}
        vec2 rip(vec2 p,float t){ // gradient of a few drifting noise layers
          float e=.08; vec2 g=vec2(0.);
          for(int i=0;i<3;i++){float s=exp2(float(i))*.42;vec2 q=p*s*vec2(1.25,.8)+vec2(float(i)*3.1+.05*t,-t*(.42+.14*float(i)));
            float a=vn(q),b=vn(q+vec2(e*s*2.,0.)),c=vn(q+vec2(0.,e*s*2.)); g+=vec2(b-a,c-a)/(e*2.)*(.36/s*.42);} return g;}
        void main(){
          vec2 muv=(vWp.xz+vec2(${A}.,${B}.))/vec2(${2 * A}.,${2 * B}.);
          vec4 mp=texture2D(tMap,muv); float bed=mp.r*4.-3., depth=clamp(-bed,0.,3.);
          vec2 g=rip(vWp.xz,uTime);
          // raindrops
          if(uRain>.01){vec2 c=vWp.xz*1.1;for(int k=0;k<2;k++){vec2 id=floor(c),f=fract(c)-.5;float r=h21(id+float(k)*31.);float t=fract(uTime*1.1+r*7.);vec2 o=(vec2(h21(id+3.),h21(id+9.))-.5)*.5;float d=length(f-o);float w=sin((d-t*.5)*38.)*smoothstep(.09,0.,abs(d-t*.5))*(1.-t);g+=normalize(f-o+1e-4)*w*uRain*.8;c=c*1.27+5.3;}}
          vec3 V=normalize(cameraPosition-vWp); float dist=length(cameraPosition-vWp);
          float calm=mix(1.,.45,smoothstep(60.,240.,dist));
          vec3 N=normalize(vec3(-g.x*.16*calm,1.,-g.y*.16*calm));
          float ndv=max(dot(N,V),0.02), F=.035+.965*pow(1.-ndv,5.); F=mix(F,1.,.12);
          vec2 ruv=vR.xy/vR.w+N.xz*vec2(.16,.4)*.34; float sm=mix(.0045,.009,uNight)*clamp(130./dist,.5,2.2); vec3 rs=vec3(0.); float rw=0., jt=(h21(gl_FragCoord.xy)-.5)*.7;
          for(int i=-4;i<=4;i++){float fi=float(i),w=exp(-fi*fi*.09);vec2 q=ruv+vec2(0.,(fi+jt)*sm); rs+=min(textureLod(tRefl,clamp(q,.002,.998),1.+uNight).rgb,vec3(5.))*w;rw+=w;}
          vec3 refl=mix(uSky,rs/rw,uHasRefl);
          vec3 body=mix(uShallow,uDeep,smoothstep(.1,2.1,depth)); body*=.88+.24*fbm2(vWp.xz*.16+vec2(0.,-uTime*.16));
          vec3 L=uSunDir; float dif=max(dot(N,L),0.);
          vec3 col=body*(uAmb+uSunCol*dif*.32);
          col=mix(col,refl,clamp(F*1.25+.1*uNight,0.,1.));
          vec3 Hh=normalize(L+V); float sp=pow(max(dot(normalize(vec3(-g.x*.34,1.,-g.y*.34)),Hh),0.),420.); col+=uSunCol*sp*2.6*(1.-uNight*.6);
          float sh=max(dot(normalize(vec3(-g.x*.22,1.,-g.y*.22)),Hh),0.); col+=uSunCol*(pow(sh,46.)*.1+pow(sh,9.)*.028)*(1.-uNight*.7);
          // foam at the banks and around the piers
          float fo=max(smoothstep(.62,.0,depth),mp.g); float fn=fbm2(vWp.xz*2.1+vec2(0.,-uTime*.55)); fn=fn*.55+.45*vn(vWp.xz*8.+vec2(uTime*.2,-uTime*1.3)); float foam=smoothstep(.62,1.02,fo*.62+fn*.6);
          col=mix(col,(uAmb+uSunCol*.6)*vec3(.92,.95,.9),foam*.62);
          vec4 lm=texture2D(uLampMap,(vWp.xz-uLampExt.xy)/uLampExt.zw+N.xz*.03);
          col+=lm.rgb*uNight*uLampGain*(.05+.16*F);
          float bz=exp(-vWp.z*vWp.z*.012)*smoothstep(-32.,-24.,vWp.x)*smoothstep(74.,66.,vWp.x); col+=showCol(vWp.xz,uTime)*bz*uShow*(.035+.3*F);
          float mf=clamp(uMist*(.5+.8*fbm2(vWp.xz*.045+vec2(uTime*.035,uTime*.012))),0.,.74); col=mix(col,uMistCol,mf*.85*smoothstep(1.1,.84,length(vWp.xz/vec2(112.,82.))));
          gl_FragColor=vec4(col,1.);
        }`,
    }));
    const g = new THREE.CircleGeometry(1, 128);
    g.rotateX(-Math.PI / 2);
    g.scale(A * 0.9985, 1, B * 0.9985);
    this.mesh = new THREE.Mesh(g, mat);
    this.mesh.position.y = this.y;
    this.mesh.renderOrder = 1;
    scene.add(this.mesh);
  }
  // Paint white water into the foam channel
  stampFoam(x, z, r, k = 1) {
    const { W, H, data } = this, px = ((x + A) / (2 * A)) * W, pz = ((z + B) / (2 * B)) * H, R = (r / (2 * A)) * W;
    for (let j = Math.floor(pz - R); j <= pz + R; j++)
      for (let i = Math.floor(px - R); i <= px + R; i++) {
        if (i < 0 || j < 0 || i >= W || j >= H) continue;
        const d = Math.hypot(i + 0.5 - px, j + 0.5 - pz) / R, o = (j * W + i) * 4 + 1;
        data[o] = Math.max(data[o], Math.max(0, 1 - d) * 255 * k);
      }
    this.map.needsUpdate = true;
  }
  updateReflection(camera, hidden = []) {
    this.mat.uniforms.uHasRefl.value = this.enabled ? 1 : 0;
    if (!this.enabled) return;
    const { vcam, renderer, scene } = this;
    const n = new THREE.Vector3(0, 1, 0), p = new THREE.Vector3(0, this.y, 0);
    const cw = new THREE.Vector3().setFromMatrixPosition(camera.matrixWorld);
    if (cw.y < 0.2) return;
    const view = p.clone().sub(cw).reflect(n).negate().add(p);
    const rot = new THREE.Matrix4().extractRotation(camera.matrixWorld);
    const look = new THREE.Vector3(0, 0, -1).applyMatrix4(rot).add(cw);
    const target = p.clone().sub(look).reflect(n).negate().add(p);
    vcam.position.copy(view);
    vcam.up.set(0, 1, 0).applyMatrix4(rot).reflect(n);
    vcam.lookAt(target);
    vcam.near = camera.near; vcam.far = camera.far;
    vcam.updateMatrixWorld();
    vcam.projectionMatrix.copy(camera.projectionMatrix);
    this.tm.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
    this.tm.multiply(vcam.projectionMatrix).multiply(vcam.matrixWorldInverse);
    // Oblique near plane so nothing below the surface shows up in the mirror
    const plane = new THREE.Plane().setFromNormalAndCoplanarPoint(n, new THREE.Vector3(0, this.y - 0.05, 0)).applyMatrix4(vcam.matrixWorldInverse);
    const cp = new THREE.Vector4(plane.normal.x, plane.normal.y, plane.normal.z, plane.constant), pm = vcam.projectionMatrix, e = pm.elements;
    const q = new THREE.Vector4((Math.sign(cp.x) + e[8]) / e[0], (Math.sign(cp.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]);
    cp.multiplyScalar(2 / cp.dot(q));
    e[2] = cp.x; e[6] = cp.y; e[10] = cp.z + 1; e[14] = cp.w;
    vcam.projectionMatrixInverse.copy(pm).invert();
    this.mesh.visible = false;
    for (const h of hidden) h.visible = false;
    const auto = renderer.shadowMap.autoUpdate, rt0 = renderer.getRenderTarget();
    renderer.shadowMap.autoUpdate = false;
    renderer.setRenderTarget(this.rt);
    renderer.clear();
    renderer.render(scene, vcam);
    renderer.shadowMap.autoUpdate = auto;
    renderer.setRenderTarget(rt0);
    this.mesh.visible = true;
    for (const h of hidden) h.visible = true;
  }
}
