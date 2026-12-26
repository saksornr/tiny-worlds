// One shared "handcrafted" material. All surface detail (tiles, brick, lattice, lanterns) is generated in the shader.
import * as THREE from 'three';

export const U = {
  uTime: { value: 0 },
  uNight: { value: 0 },
  uShow: { value: 0 },
  uWet: { value: 0 },
  uGrow: { value: 0 },
  uWind: { value: 1 },
  uMist: { value: 0 },
  uMistCol: { value: new THREE.Color(1, 1, 1) },
  uLampMap: { value: null },
  uLampExt: { value: new THREE.Vector4(-116, -86, 232, 172) },
  uLampGain: { value: 1 },
};

export const GLSL_COMMON = /* glsl */ `
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm2(vec2 p){return vn(p)*.55+vn(p*2.1+7.3)*.3+vn(p*4.3+1.7)*.15;}
vec3 hsv(float h,float s,float v){vec3 k=abs(fract(h+vec3(0.,2./3.,1./3.))*6.-3.)-1.;return v*mix(vec3(1),clamp(k,0.,1.),s);}
// Colours for the evening light show that runs along the bridge.
vec3 showCol(vec2 p,float t){float w=sin(p.x*.11-t*1.7)*.5+.5;vec3 gold=vec3(1.,.62,.22);
  vec3 c=hsv(fract(.55+.35*sin(t*.23)+p.x*.004-t*.05),.72,1.);return mix(gold,c,smoothstep(.15,.85,w));}
`;

const growChunk = /* glsl */ `
  {
    vec4 gw = modelMatrix * vec4(transformed, 1.0);
    #ifdef USE_INSTANCING
      gw = modelMatrix * instanceMatrix * vec4(transformed, 1.0);
      vec3 gc = (modelMatrix * instanceMatrix * vec4(0.,0.,0.,1.)).xyz;
    #else
      vec3 gc = gw.xyz;
    #endif
    float gd = length(gc.xz * vec2(.72, 1.)) / 84.;
    float g = clamp(uGrow * 1.9 - gd * .9, 0., 1.);
    float ge = 1. + 2.2 * pow(g - 1., 3.) + 1.2 * pow(g - 1., 2.);
    #ifdef USE_INSTANCING
      transformed *= max(ge, 0.001);
    #else
      #ifdef GROW_Y
        transformed.y = mix(min(transformed.y, .8), transformed.y, ge);
      #endif
    #endif
  }
`;

// Applies the shared vertex and fragment hooks to a standard or depth material.
export function patch(mat, { vertPars = '', vert = '', fragPars = '', color = '', emissive = '', bump = '', grow = false, lamps = true, uniforms = {}, key = '', normalVert = '' } = {}) {
  const isDepth = mat.isMeshDepthMaterial;
  if (grow) mat.defines = { ...(mat.defines || {}), GROW_Y: 1 };
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U, uniforms);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>
uniform float uTime,uNight,uGrow,uWind,uWet,uShow;
${isDepth ? '' : 'varying vec3 vWp;'}
${vertPars}`)
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>\n${normalVert}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${vert}\n${growChunk}`)
      .replace('#include <project_vertex>', `#include <project_vertex>
${isDepth ? '' : `
  vec4 wpq = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    wpq = instanceMatrix * wpq;
  #endif
  vWp = (modelMatrix * wpq).xyz;`}`);
    if (isDepth) return;
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
uniform float uTime,uNight,uWet,uShow,uMist,uLampGain;
uniform vec3 uMistCol;
uniform sampler2D uLampMap;
uniform vec4 uLampExt;
varying vec3 vWp;
float gRough=-1.,gMetal=-1.,gBump=0.;
${GLSL_COMMON}
${fragPars}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n${color}`)
      .replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>
  if(gRough>=0.)roughnessFactor=gRough;
  if(gMetal>=0.)metalnessFactor=gMetal;
  float wetUp=0.;`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
  vec3 nGeo=normal;
  #ifdef HAS_BUMP
  {
    vec2 dH=vec2(dFdx(gBump),dFdy(gBump));
    vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);
    vec3 R1=cross(sy,normal),R2=cross(normal,sx);
    float det=dot(sx,R1);
    vec3 gr=sign(det)*(dH.x*R1+dH.y*R2);
    normal=normalize(abs(det)*normal-gr);
  }
  #endif
  vec3 wN=normalize((vec4(nGeo,0.)*viewMatrix).xyz);
  wetUp=uWet*smoothstep(.2,.9,wN.y);
  diffuseColor.rgb*=1.-.42*wetUp;
  roughnessFactor=mix(roughnessFactor,.16,wetUp*.8);`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n${emissive}`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
  ${lamps ? `{
    // Hundreds of lanterns and lamps are splatted into one overhead light map, sampled here.
    vec2 luv=(vWp.xz-uLampExt.xy)/uLampExt.zw;
    vec4 lm=texture2D(uLampMap,luv);
    float hgt=vWp.y-lm.a;
    float lf=exp(-max(hgt-1.5,0.)*.3)*smoothstep(-6.,-1.,hgt)*(.62+.38*(1.-abs(wN.y-.15)));
    vec3 lamp=lm.rgb*lf*uNight*uLampGain;
    // Bridge light show spills onto stone, boats and people.
    float bz=exp(-vWp.z*vWp.z*.02)*smoothstep(-34.,-28.,vWp.x)*smoothstep(76.,70.,vWp.x)*exp(-max(vWp.y-3.,0.)*.16);
    lamp+=showCol(vWp.xz,uTime)*bz*uShow*.9;
    reflectedLight.indirectDiffuse+=lamp*diffuseColor.rgb*(1.-metalnessFactor);
    reflectedLight.indirectSpecular+=lamp*mix(vec3(.04),diffuseColor.rgb,metalnessFactor)*(1.-roughnessFactor);
  }` : ''}`)
      .replace('#include <opaque_fragment>', `
  {
    float mh=exp(-max(vWp.y-.5,0.)*.17)*uMist;
    float mf=clamp(mh*(.45+.75*fbm2(vWp.xz*.045+vec2(uTime*.035,uTime*.012))),0.,.74);
    mf*=smoothstep(1.1,.84,length(vWp.xz/vec2(112.,82.)));
    outgoingLight=mix(outgoingLight,uMistCol,mf);
  }
  #include <opaque_fragment>`);
  };
  mat.customProgramCacheKey = () => key + (isDepth ? 'D' : 'S') + (grow ? 'g' : '') + (lamps ? 'l' : '');
  return mat;
}

// ---------------------------------------------------------------------------
const cityVertPars = /* glsl */ `
attribute vec4 aCol; attribute vec2 aUv; attribute vec2 aKR;
varying vec3 vC; varying vec2 vU; varying vec2 vKR;`;
const cityVert = /* glsl */ `vC=pow(aCol.rgb,vec3(2.2)); vU=aUv; vKR=aKR;`;

export const CITY_COLOR = /* glsl */ `
  int k=int(vKR.x+.5); float rd=vKR.y;
  vec3 base=vC; vec3 emi=vec3(0.);
  gRough=.82; gMetal=0.;
  vec2 fw=fwidth(vU)+1e-5;
  float mott=fbm2(vWp.xz*.7+vWp.y*.9);
  if(k==1){ // roof tile: rows of half-round tiles
    float a=vU.x/.36, fa=1.-smoothstep(.28,.75,fw.x/.36);
    float rib=abs(sin(a*3.14159)); float row=fract(vU.y/.3);
    float id=h21(vec2(floor(a),floor(vU.y/.3)));
    base*=mix(1.,(.5+.62*rib)*(.86+.14*smoothstep(0.,.35,row)),fa*.85);
    base*=.86+.28*mix(.5,id,fa);
    base=mix(base,base*vec3(.82,.95,.74),smoothstep(.55,.8,mott)*.55);
    gBump=(rib*.075-row*.02)*fa; gRough=.7;
  } else if(k==2){ // brick or ashlar
    vec2 q=vU/vec2(.62,.27); q.x+=.5*mod(floor(q.y),2.);
    vec2 e=abs(fract(q)-.5); float fa=1.-smoothstep(.3,.8,fw.y/.27);
    float mort=smoothstep(.5,.42,e.x)*smoothstep(.5,.38,e.y);
    base*=mix(1.,.8+.32*h21(floor(q)),fa*.9); base=mix(base,mix(base*.66,base,mort),fa);
    base*=.82+.32*mott; gBump=mort*.03*fa; gRough=.92;
  } else if(k==3){ // limewashed plaster with rain streaks
    float st=vn(vec2(vU.x*2.3+rd*31.,vU.y*.35)); 
    base*=.9+.16*mott; base=mix(base,base*vec3(.72,.7,.64),smoothstep(.55,.95,st)*.35);
    base=mix(base*vec3(.7,.68,.6),base,smoothstep(-.1,.55,vU.y+.25*st)); gRough=.95;
  } else if(k==4){ // lacquered timber
    float g=vn(vec2(vU.x*9.,vU.y*1.1)+rd*17.); base*=.82+.3*g; gRough=.5;
  } else if(k==5||k==16){ // lattice window or screen, uv 0..1 per pane (vU scaled by pane counts)
    vec2 q=fract(vU); vec2 e=min(q,1.-q); vec2 fq=fw*1.2;
    float lat=min(e.x,e.y); 
    float fr=1.-smoothstep(.07,.07+max(fq.x,fq.y),lat);
    float mul=0.; if(k==16){ vec2 d=abs(fract(q*3.)-.5); mul=(1.-smoothstep(.1,.1+max(fq.x,fq.y)*3.,min(d.x,d.y)))*(1.-smoothstep(.12,.3,max(fw.x,fw.y))); }
    else { mul=1.-smoothstep(.035,.035+fq.x,abs(q.x-.5)); mul=max(mul,1.-smoothstep(.03,.03+fq.y,abs(q.y-.62))); }
    float bar=max(fr,mul);
    float on=step(.3,h11(rd*91.7+floor(vU.x)*3.1));
    float lit=smoothstep(rd*.45,rd*.45+.25,uNight)*on;
    vec3 warm=mix(vec3(1.,.55,.2),vec3(1.,.78,.45),h11(rd*13.+floor(vU.x)));
    vec3 glass=mix(vec3(.055,.07,.08),vec3(.16,.19,.2),q.y);
    base=mix(glass,vC,bar); gRough=mix(.18,.6,bar);
    emi=warm*lit*(1.-bar*.9)*(1.1+.5*(1.-abs(q.y-.4)));
  } else if(k==6){ // granite paving
    vec2 q=vU/vec2(1.3,.65); q.x+=.5*mod(floor(q.y),2.); vec2 e=abs(fract(q)-.5);
    float fa=1.-smoothstep(.25,.7,fw.y/.65);
    float j=smoothstep(.5,.455,e.x)*smoothstep(.5,.42,e.y);
    base*=mix(1.,.86+.26*h21(floor(q)+7.),fa); base*=mix(1.,mix(.68,1.,j),fa); base*=.86+.24*mott; gBump=j*.02*fa; gRough=.86;
  } else if(k==7){ gMetal=.92; gRough=.34; base*=.75+.5*vn(vU*9.); emi=base*uNight*.12;
  } else if(k==8){ // paper lantern
    float f=clamp(dot(normalize(vNormal),normalize(vViewPosition)),0.,1.);
    float ribs=.82+.18*cos(vU.x*40.);
    emi=base*(.1+uNight*(1.1+2.2*f*f))*ribs; gRough=.6;
  } else if(k==9){ // soil, grass, moss
    float n1=fbm2(vWp.xz*1.7), n2=vn(vWp.xz*7.); base*=.68+.42*n1+.22*n2; gBump=n2*.05; gRough=.98;
  } else if(k==10){ // light strips
    float tw=.8+.2*sin(uTime*3.+vWp.x*2.); vec3 c=mix(vec3(1.,.6,.22),showCol(vWp.xz,uTime),uShow);
    base=vec3(.25,.19,.12); emi=c*uNight*(1.5+1.6*uShow)*tw;
  } else if(k==11){ // qianci: cut-porcelain mosaic on ridges
    vec2 q=vU*7.; float fa=1.-smoothstep(.3,.9,max(fw.x,fw.y)*7.); float h=h21(floor(q)+rd*50.);
    vec3 m=h<.24?vec3(.05,.32,.36):h<.44?vec3(.62,.1,.07):h<.6?vec3(.8,.5,.09):h<.78?vec3(.07,.3,.12):vec3(.75,.7,.58);
    base=mix(base,mix(vec3(.3,.3,.22),m,.35+.65*fa),.85); gRough=.28;
  } else if(k==12){ // open lattice railing
    vec2 q=vU*vec2(2.6,2.6); vec2 e=abs(fract(q)-.5); float d=min(e.x,e.y); float ed=min(vU.y,1.);
    float fa=smoothstep(.35,.8,max(fw.x,fw.y)*2.6);
    if(d>.13&&fa<.5&&vU.y>.08&&vU.y<rd-.08)discard; gRough=.6; base*=mix(1.,.72,fa);
  } else if(k==13){ // open shopfront: shelves of goods
    vec2 q=vU; vec2 c=floor(q*vec2(7.,4.)); vec2 f=fract(q*vec2(7.,4.)); float h=h21(c+floor(rd*97.));
    vec3 g=hsv(fract(h*.35+rd*.5+.95),.55,.55+.35*h11(h*9.)); float item=step(.18,f.x)*step(f.x,.86)*step(f.y,.35+.5*h);
    vec3 wall=mix(vec3(.2,.13,.08),vec3(.34,.24,.14),q.y); base=mix(wall,g,item*step(.12,q.y));
    base*=.55; emi=base*mix(vec3(1.),vec3(1.,.8,.5),.6)*(.18+uNight*5.5)*step(.08,1.-abs(rd-.5)*.4);
  } else if(k==14){ gRough=.13; base*=.97+.05*mott;
  } else if(k==15){ float wv=.5+.5*sin(vU.x*60.); base*=.92+.1*wv; gRough=.95;
  } else if(k==17){ // unglazed red clay
    float g=vn(vU*vec2(1.,14.)); base*=.93+.1*g; gRough=.42;
  } else if(k==18){ // rock
    float n1=fbm2(vWp.xz*1.3+vWp.y*1.7), n2=vn(vec2(vWp.y*3.+vWp.x*.6,vWp.z*.6)*1.6); base*=.6+.5*n1+.25*n2; gBump=(n1+n2*.6)*.18; gRough=.95;
  } else if(k==19){ // louvred shutter
    float l=fract(vU.y/.16); float fa=1.-smoothstep(.3,.8,fw.y/.16); base*=mix(.85,.62+.45*l,fa); gBump=l*.02*fa; gRough=.6;
  } else if(k==20){ emi=base*uNight*3.4; gRough=.4;
  } else if(k==21){ base*=.85+.3*vn(vWp.xz*3.)*.6+.1*mott; gRough=.93;
  } else if(k==22){ // land: rd runs from paving (-1) through soil (0) to rock (1), so one mesh can blend all three
    float rk=smoothstep(.15,.75,rd), pv=smoothstep(-.35,-.65,rd);
    float n1=fbm2(vWp.xz*1.7), n2=vn(vWp.xz*7.); vec3 so=base*(.68+.42*n1+.22*n2); float bs=n2*.05;
    float r1=0., r2=0.; if(rk>.01){r1=(fbm2(vWp.xz*1.1)+fbm2(vWp.xy*1.1+3.7)+fbm2(vWp.zy*1.1+8.1))/3.; r1=clamp((r1-.5)*2.1+.5,0.,1.); r2=vn(vec2(vWp.y*2.6+r1*2.,dot(vWp.xz,vec2(.35))));} vec3 ro=base*(.6+.5*r1+.25*r2); float br=(r1+r2*.6)*.18;
    vec2 q=vU/vec2(1.3,.65); q.x+=.5*mod(floor(q.y),2.); vec2 e=abs(fract(q)-.5); float fa=1.-smoothstep(.25,.7,fw.y/.65);
    float j=smoothstep(.5,.455,e.x)*smoothstep(.5,.42,e.y); vec3 pa=base*mix(1.,(.86+.26*h21(floor(q)+7.))*mix(.68,1.,j),fa)*(.86+.24*mott);
    base=mix(mix(so,ro,rk),pa,pv); gBump=mix(mix(bs,br,rk),j*.02*fa,pv); gRough=.94;
  } else { base*=.93+.13*mott; }
  diffuseColor.rgb=base;
`;

const cityFragPars = /* glsl */ `varying vec3 vC; varying vec2 vU; varying vec2 vKR;`;

export function cityMaterial({ grow = true } = {}) {
  const m = new THREE.MeshStandardMaterial({ roughness: 0.8, metalness: 0 });
  m.defines = { HAS_BUMP: 1 };
  return patch(m, { vertPars: cityVertPars, vert: cityVert, fragPars: cityFragPars, color: CITY_COLOR, emissive: 'totalEmissiveRadiance+=emi;', grow, key: 'city' });
}
export function cityDepth({ grow = true } = {}) {
  return patch(new THREE.MeshDepthMaterial(), { grow, key: 'cityd' });
}

let _city, _cityD, _mov;
export const MAT = {
  get city() { return (_city ??= cityMaterial({ grow: true })); },
  get cityDepth() { return (_cityD ??= cityDepth({ grow: true })); },
  // For props that travel (boats, carts): same look, no rise-from-the-tray animation.
  get moving() { return (_mov ??= cityMaterial({ grow: false })); },
};

// Turn a Builder into a static mesh.
export function cityMesh(b, { cast = true, receive = true, reflect = false, moving = false } = {}) {
  const mesh = new THREE.Mesh(b.geometry(), moving ? MAT.moving : MAT.city);
  mesh.castShadow = cast;
  mesh.receiveShadow = receive;
  if (cast && !moving) mesh.customDepthMaterial = MAT.cityDepth;
  if (reflect) mesh.layers.enable(1);
  if (!moving) mesh.matrixAutoUpdate = false;
  return mesh;
}

// ---------------------------------------------------------------------------
// Instanced material for vehicles: per-instance paint colour, spinning wheels, headlights.
export function vehicleMaterial() {
  const m = new THREE.MeshStandardMaterial({ roughness: 0.5 });
  m.defines = { HAS_BUMP: 1 };
  return patch(m, {
    vertPars: cityVertPars + `attribute vec4 aExt; attribute vec3 iCol; attribute float iRoll;`,
    normalVert: `if(aExt.x>0.5){float wa=iRoll/aExt.w;float c=cos(wa),s=sin(wa);objectNormal.yz=mat2(c,s,-s,c)*objectNormal.yz;}`,
    vert: cityVert + `if(aExt.x>.5){float wa=iRoll/aExt.w;float c=cos(wa),s=sin(wa);vec2 q=transformed.yz-aExt.yz;transformed.yz=mat2(c,s,-s,c)*q+aExt.yz;}
      if(aExt.x<-.5)vC=mix(vC,vC*iCol,1.);`,
    fragPars: cityFragPars, color: CITY_COLOR, emissive: 'totalEmissiveRadiance+=emi;', key: 'veh',
  });
}

// Overhead light map ---------------------------------------------------------
export class LampMap {
  constructor(groundY) {
    this.w = 464; this.h = 344;
    this.data = new Float32Array(this.w * this.h * 4);
    this.groundY = groundY;
    this.ext = U.uLampExt.value;
  }
  add(x, z, r = 5, color = [1, 0.6, 0.28], power = 1) {
    const { w, h, ext } = this, sx = w / ext.z, sz = h / ext.w;
    const cx = (x - ext.x) * sx, cz = (z - ext.y) * sz, R = r * 1.9 * sx;
    for (let j = Math.max(0, Math.floor(cz - R)); j <= Math.min(h - 1, cz + R); j++)
      for (let i = Math.max(0, Math.floor(cx - R)); i <= Math.min(w - 1, cx + R); i++) {
        const d2 = ((i - cx) ** 2 + (j - cz) ** 2) / (sx * sx * r * r);
        const f = Math.exp(-d2 * 1.8) * power, o = (j * w + i) * 4;
        this.data[o] += color[0] * f; this.data[o + 1] += color[1] * f; this.data[o + 2] += color[2] * f;
      }
  }
  build() {
    const { w, h, ext } = this, half = new Uint16Array(w * h * 4), toH = THREE.DataUtils.toHalfFloat;
    for (let j = 0; j < h; j++)
      for (let i = 0; i < w; i++) {
        const o = (j * w + i) * 4;
        // Soft knee so overlapping lanterns do not blow out.
        for (let c = 0; c < 3; c++) { const v = this.data[o + c]; half[o + c] = toH(v / (1 + v * 0.28)); }
        half[o + 3] = toH(this.groundY(ext.x + ((i + 0.5) / w) * ext.z, ext.y + ((j + 0.5) / h) * ext.w));
      }
    const t = new THREE.DataTexture(half, w, h, THREE.RGBAFormat, THREE.HalfFloatType);
    t.minFilter = t.magFilter = THREE.LinearFilter;
    t.needsUpdate = true;
    U.uLampMap.value = t;
    return t;
  }
}
