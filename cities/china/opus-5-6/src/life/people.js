// The townsfolk. One small jointed figure, posed entirely in the vertex shader, drawn as instanced crowds.
import * as THREE from 'three';
import { Builder, K } from '../core/builder.js';
import { patch, U } from '../core/materials.js';
import { TAU, lerp } from '../core/util.js';

export const ANIM = { IDLE: 0, WALK: 1, SIT: 2, YINGGE: 3, ROW: 4, POUND: 5, PICK: 6, TAICHI: 7, OPERA: 8, FISH: 9, CLAP: 10, RIDE: 11, PEDAL: 12, SWEEP: 13, DRINK: 14, POUR: 15, PHOTO: 16, DRUM: 17, PRAY: 18, NET: 19, KITE: 20 };
// colour slots resolved per instance
const S = { FIX: 0, SKIN: 1, SHIRT: 2, PANTS: 3, HAIR: 4 };
const P = { TORSO: 0, HEAD: 1, THL: 2, SHL: 3, THR: 4, SHR: 5, UAL: 6, FAL: 7, UAR: 8, FAR: 9, ROOT: 10 };

const RIG = /* glsl */ `
attribute vec4 aExt; attribute vec4 iA; attribute vec3 iShirt; attribute vec3 iPants; attribute vec3 iSkin; attribute vec3 iHair;
vec3 rgx(vec3 p,float py,float pz,float a){float c=cos(a),s=sin(a);p.y-=py;p.z-=pz;return vec3(p.x,p.y*c+p.z*s+py,-p.y*s+p.z*c+pz);}
vec3 rgz(vec3 p,float px,float py,float a){float c=cos(a),s=sin(a);p.x-=px;p.y-=py;return vec3(p.x*c-p.y*s+px,p.x*s+p.y*c+py,p.z);}
vec3 rgy(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c);}
// returns position for w=1 and direction for w=0
vec3 pose(vec3 p,float w){
  float ty=iA.x,t=uTime*iA.z+iA.y*6.2831,part=aExt.x;
  float hl=0.,hr=0.,kl=0.,kr=0.,al=0.,ar=0.,el=.15,er=.15,rl=.1,rr=.1,lean=0.,yaw=0.,hy=0.,hp=0.,dy=0.,roll=0.;
  float s=sin(t),c=cos(t);
  if(ty<.5){ lean=.02*sin(t*.7); yaw=.12*sin(t*.31); hy=.5*sin(t*.43+iA.y*9.); al=.06*s; ar=-.06*s; float g=smoothstep(.55,.9,sin(t*.21+iA.y*17.)); ar+=g*1.1; er+=g*(1.1+.25*sin(t*2.)); }
  else if(ty<1.5){ float k=t*1.; hl=.62*sin(k); hr=-hl; kl=-.75*max(0.,-cos(k)); kr=-.75*max(0.,cos(k)); al=-.5*sin(k); ar=.5*sin(k); el=er=.35; dy=.022*abs(cos(k)); lean=-.05; yaw=.05*sin(k); }
  else if(ty<2.5||ty>13.5&&ty<15.5){ hl=hr=1.5; kl=kr=-1.45; dy=-.2; al=ar=.55; el=er=.8; hy=.5*sin(t*.37+iA.y*20.); lean=.04*sin(t*.5);
    if(ty>13.5&&ty<14.5){ float g=smoothstep(.2,.75,sin(t*.55)); ar=mix(.6,1.15,g); er=mix(.7,1.95,g); hp=g*.18; }
    if(ty>14.5){ ar=1.15+.12*sin(t*1.4); er=.55; rr=.1+.28*sin(t*1.4); al=.95; lean=-.18; hp=-.2; } }
  else if(ty<3.5){ // Yingge: deep stance, stamping kicks, sticks crossing overhead and at the waist
    float b=t; float q=floor(mod(b/3.14159,4.)); float hit=pow(abs(sin(b)),3.);
    hl=.45+.55*max(0.,s); hr=.45+.55*max(0.,-s); kl=-.75-.5*max(0.,s); kr=-.75-.5*max(0.,-s); dy=-.075+.09*abs(c);
    if(q<1.5){ al=2.35+.35*hit; ar=2.35+.35*hit; el=er=.5; rl=rr=.55-.75*hit; }
    else if(q<2.5){ al=1.2+.9*s; ar=1.2-.9*s; el=er=.7; rl=rr=.5; yaw=.5*s; }
    else { al=ar=.85; el=er=.8; rl=rr=.75-.85*hit; lean=-.22; }
    yaw+=.32*sin(b*.5); hy=.3*s; }
  else if(ty<4.5){ hl=hr=1.35; kl=kr=-1.1; dy=-.24; lean=-.32-.42*s; al=ar=1.15+.55*s; el=er=.45-.35*s; }
  else if(ty<5.5){ float a=pow(max(0.,s),1.5),b=pow(max(0.,-s),1.5); al=.55+1.5*a; ar=.55+1.5*b; el=er=.9; lean=-.16; hp=-.25; hl=.1; hr=-.1; dy=-.012*(a+b); }
  else if(ty<6.5){ lean=-.42; al=1.35+.3*s; ar=1.35-.3*s; el=.5+.35*c; er=.5-.35*c; hp=-.2; yaw=.25*sin(t*.2); }
  else if(ty<7.5){ float k=t*.35; hl=.35+.2*sin(k); hr=.05-.2*sin(k); kl=-.6; kr=-.35; dy=-.06+.015*sin(k*2.); al=1.35+.45*sin(k); ar=1.25+.5*sin(k+2.); el=.45+.35*sin(k+1.); er=.45+.35*cos(k); rl=.4+.4*sin(k*.7); rr=.4+.4*cos(k*.7); yaw=.7*sin(k*.5); }
  else if(ty<8.5){ float k=t*.6; al=1.5+.9*sin(k); ar=1.5+.9*sin(k+1.9); rl=.5+.6*sin(k*.8+1.); rr=.5+.6*cos(k*.8); el=er=.3+.3*sin(k*1.7); yaw=.9*sin(k*.45); lean=.08*sin(k); dy=.01*abs(sin(k*2.)); hy=.4*sin(k*.9); hl=.16*sin(k*2.); hr=-hl; }
  else if(ty<9.5){ hl=hr=1.5; kl=kr=-1.3; dy=-.2; al=ar=.95+.05*sin(t*.4); el=er=.35; hp=-.12; }
  else if(ty<10.5){ float a=.5+.5*sin(t*5.); al=ar=1.15; el=er=1.05; rl=rr=-.32*a+.12; dy=.02*abs(sin(t*2.5)); hy=.2*sin(t*.5); }
  else if(ty<11.5){ hl=hr=1.35; kl=kr=-1.25; dy=-.2; al=ar=1.05; el=er=.35; lean=-.06; }
  else if(ty<12.5){ hl=1.05+.42*s; hr=1.05-.42*s; kl=-1.1-.38*c; kr=-1.1+.38*c; dy=-.08; al=ar=1.0; el=er=.3; lean=-.2; }
  else if(ty<13.5){ yaw=.5*s; al=.75; ar=.95; el=.7; er=.5; rl=-.2; rr=.1; lean=-.16; }
  else if(ty<16.5){ al=ar=1.35+.05*s; el=er=.75; rl=rr=-.1; hp=.04; yaw=.3*sin(t*.2); lean=.03; }
  else if(ty<17.5){ al=.9+.55*max(0.,s); ar=.9+.55*max(0.,-s); el=er=.75; lean=-.08; dy=.015*abs(s); hp=.05; }
  else if(ty<18.5){ float g=smoothstep(-.2,.7,sin(t*.5)); lean=-.75*g; al=ar=1.2; el=er=1.0; rl=rr=-.25; hp=-.15*g; }
  else if(ty<19.5){ float g=sin(t*.45); al=ar=1.1+.7*g; el=er=.35; lean=-.12+.16*g; rl=rr=.25; yaw=.3*sin(t*.22); }
  else { ar=2.2+.25*s; er=.25; al=.4; hp=.45; lean=.08; }
  if(part>1.5&&part<3.5){ if(part>2.5)p=rgx(p,.25*w,0.,kl); p=rgx(p,.46*w,0.,hl); }
  else if(part>3.5&&part<5.5){ if(part>4.5)p=rgx(p,.25*w,0.,kr); p=rgx(p,.46*w,0.,hr); }
  else if(part<9.5){
    if(part>5.5&&part<7.5){ if(part>6.5)p=rgx(p,.61*w,0.,el); p=rgx(p,.775*w,0.,al); p=rgz(p,.15*w,.775*w,rl); }
    else if(part>7.5){ if(part>8.5)p=rgx(p,.61*w,0.,er); p=rgx(p,.775*w,0.,ar); p=rgz(p,-.15*w,.775*w,-rr); }
    else if(part>.5){ p=rgy(p,hy); p=rgx(p,.84*w,0.,hp); }
    p=rgx(p,.46*w,0.,lean);
  }
  p=rgy(p,yaw);
  p.y+=dy*w; return p;
}`;

function limb(b, part, slot, col, x, y0, y1, r0, r1) { b.setExt(part, slot, 0, 0).s(col, 0); b.cyl(r1, r0, y0 - y1, 5, x, y1, 0, 'yY'); }

const ACC = {
  hair(b) { b.setExt(P.HEAD, S.HAIR, 0, 0).s('#fff'); b.push(); b.rot(-0.32, 0, 0); b.m.multiply(new THREE.Matrix4().makeTranslation(0, 0, 0)); b.pop(); b.lathe([[0.128, 0.93], [0.13, 0.985], [0.1, 1.05], [0.05, 1.078], [0.005, 1.085]], 8, 0, 0, -0.012); b.box(0.2, 0.12, 0.05, 0, 0.86, -0.1, ''); },
  long(b) { ACC.hair(b); b.box(0.2, 0.24, 0.06, 0, 0.72, -0.105, ''); },
  bun(b) { ACC.hair(b); b.sphere(0.055, 6, 0, 1.06, -0.09); },
  straw(b) { b.setExt(P.HEAD, S.FIX, 0, 0).s('#d9bd7c', K.FABRIC); b.cyl(0.27, 0.01, 0.17, 10, 0, 0.99, 0, 'y'); },
  cap(b, c = '#c8371f') { ACC.hair(b); b.setExt(P.HEAD, S.SHIRT, 0, 0).s('#ddd'); b.lathe([[0.135, 0.985], [0.125, 1.05], [0.06, 1.09], [0.005, 1.095]], 8); b.box(0.16, 0.02, 0.13, 0, 0.985, 0.15, ''); },
  helmet(b) { b.setExt(P.HEAD, S.SHIRT, 0, 0).s('#eee'); b.lathe([[0.14, 0.92], [0.152, 0.98], [0.12, 1.07], [0.06, 1.105], [0.005, 1.11]], 9); },
  skirt(b) { b.setExt(P.TORSO, S.PANTS, 0, 0).s('#fff'); b.cyl(0.19, 0.105, 0.3, 9, 0, 0.22, 0, ''); b.cyl(0.18, 0.1, 0.3, 9, 0, 0.22, 0, ''); },
  robe(b) { b.setExt(P.TORSO, S.SHIRT, 0, 0).s('#fff'); b.cyl(0.18, 0.12, 0.42, 9, 0, 0.07, 0, ''); },
  apron(b) { b.setExt(P.TORSO, S.FIX, 0, 0).s('#e9e2d2', K.FABRIC); b.box(0.2, 0.4, 0.02, 0, 0.32, 0.105, ''); },
  basket(b) { b.setExt(P.TORSO, S.FIX, 0, 0).s('#b98a4a', K.FABRIC); b.cyl(0.09, 0.14, 0.24, 8, 0, 0.5, -0.2, 'y'); b.s('#6f9a3f', K.EARTH); b.disc(0.12, 8, 0, 0.72, -0.2, 1); },
  bag(b) { b.setExt(P.FAL, S.FIX, 0, 0).s('#d8502e', K.FABRIC); b.box(0.03, 0.15, 0.13, 0.15, 0.27, 0, ''); },
  phone(b) { b.setExt(P.FAR, S.FIX, 0, 0).s('#20262a', K.GLAZE); b.box(0.1, 0.02, 0.07, -0.08, 0.4, 0, ''); },
  cup(b) { b.setExt(P.FAR, S.FIX, 0, 0).s('#f3efe4', K.GLAZE); b.cyl(0.02, 0.036, 0.04, 6, -0.15, 0.4, 0.03, 'yY'); },
  sticks(b) { for (const [p, x] of [[P.FAL, 0.15], [P.FAR, -0.15]]) { b.setExt(p, S.FIX, 0, 0).s('#e0b04a', K.WOOD); b.beam([x, 0.43, -0.12], [x, 0.43, 0.26], 0.034, 0.034); b.s('#c8371f'); b.beam([x, 0.43, 0.14], [x, 0.43, 0.25], 0.04, 0.04); } },
  yingge(b) { b.setExt(P.HEAD, S.PANTS, 0, 0).s('#fff'); b.lathe([[0.135, 0.98], [0.15, 1.04], [0.1, 1.12], [0.005, 1.14]], 9); b.setExt(P.HEAD, S.FIX, 0, 0).s('#e0b04a', K.GOLD); b.cyl(0.14, 0.14, 0.03, 9, 0, 0.985, 0, ''); for (const x of [-0.1, 0, 0.1]) { b.s('#e2321c', K.PLAIN); b.sphere(0.036, 5, x, 1.13 + (x ? 0 : 0.05), 0.08); } b.s('#15120f'); b.box(0.15, 0.06, 0.04, 0, 0.84, 0.095, ''); b.box(0.15, 0.018, 0.02, 0, 0.965, 0.112, ''); b.setExt(P.TORSO, S.FIX, 0, 0).s('#e0b04a', K.GOLD); b.cyl(0.128, 0.128, 0.05, 8, 0, 0.48, 0, ''); b.setExt(P.TORSO, S.PANTS, 0, 0).s('#fff'); b.box(0.3, 0.07, 0.17, 0, 0.75, 0, ''); b.setExt(P.TORSO, S.PANTS, 0, 0); b.quad([-0.07, 0.24, 0.1], [0.07, 0.24, 0.1], [0.08, 0.48, 0.115], [-0.08, 0.48, 0.115]); },
  opera(b) { b.setExt(P.HEAD, S.FIX, 0, 0).s('#e0b04a', K.GOLD); b.lathe([[0.135, 0.97], [0.16, 1.03], [0.1, 1.08], [0.12, 1.13], [0.01, 1.2]], 9); for (let i = 0; i < 7; i++) { const a = -1.2 + i * 0.4; b.s(i % 2 ? '#3fb0c8' : '#e2553c', K.GLAZE); b.sphere(0.032, 5, Math.sin(a) * 0.17, 1.02 + Math.cos(a) * 0.12, 0.06); } for (const sx of [-1, 1]) { b.s('#c23a66'); b.tube([[sx * 0.1, 1.12, -0.03], [sx * 0.26, 1.42, -0.12], [sx * 0.44, 1.38, -0.3]], 0.012, 3); } for (const [p, x] of [[P.FAL, 0.15], [P.FAR, -0.15]]) { b.setExt(p, S.FIX, 0, 0).s('#f6f1e6', K.FABRIC); b.cyl(0.075, 0.045, 0.34, 6, x, 0.14, 0, ''); b.cyl(0.07, 0.04, 0.34, 6, x, 0.14, 0, ''); } },
  broom(b) { b.setExt(P.FAR, S.FIX, 0, 0).s('#a5764a', K.WOOD); b.beam([-0.1, 0.62, 0.02], [0.1, -0.12, 0.2], 0.022, 0.022); b.s('#c9ab6a', K.FABRIC); b.cyl(0.09, 0.02, 0.2, 6, 0.12, -0.28, 0.22); },
  rod(b) { b.setExt(P.FAR, S.FIX, 0, 0).s('#7a5a34', K.WOOD); b.tube([[-0.14, 0.5, -0.1], [-0.13, 0.35, 0.8], [-0.12, 0.42, 1.7]], (t) => 0.018 * (1 - t * 0.7), 4); b.s('#ddd'); b.tube([[-0.12, 0.42, 1.7], [-0.12, -0.6, 1.72]], 0.004, 3, false); },
  pole(b) { b.setExt(P.TORSO, S.FIX, 0, 0).s('#a5764a', K.WOOD); b.tube([[-0.02, 0.79, -0.78], [-0.04, 0.85, 0], [-0.02, 0.79, 0.78]], 0.018, 4); for (const z of [-0.72, 0.72]) { b.s('#8a7a5a'); for (const x of [-0.08, 0.08]) b.beam([-0.02, 0.8, z], [x, 0.36, z], 0.006, 0.006); b.s('#c69a55', K.FABRIC); b.cyl(0.11, 0.16, 0.16, 8, 0, 0.2, z, 'y'); b.s(z > 0 ? '#e2892e' : '#8fb04a', K.EARTH); b.sphere(0.13, 6, 0, 0.36, z, 0.55); } },
  staff(b) { b.setExt(P.FAR, S.FIX, 0, 0).s('#5f9a3f', K.EARTH); b.tube([[-0.15, 0.42, 0.05], [-0.22, 0.55, 0.32], [-0.08, 0.6, 0.5], [-0.2, 0.72, 0.66], [-0.1, 0.78, 0.8]], (t) => 0.04 * (1 - t * 0.6), 5); },
  oar(b) { b.setExt(P.FAR, S.FIX, 0, 0).s('#d9b45a', K.WOOD); b.beam([-0.05, 0.75, 0.15], [-0.42, 0.02, 0.3], 0.028, 0.028); b.s('#c8371f'); b.box(0.035, 0.3, 0.13, -0.46, -0.24, 0.32, ''); },
  net(b) { },
};
export const LOOKS = {
  man: ['hair'], woman: ['long', 'skirt'], girl: ['bun', 'skirt'], capman: ['cap'], bagger: ['long', 'bag'], elder: ['hair', 'cup'], server: ['bun', 'apron'], cook: ['cap', 'apron'], farmer: ['straw'], picker: ['straw', 'basket'], hawker: ['straw', 'pole'],
  rider: ['helmet'], yingge: ['yingge', 'sticks'], lead: ['yingge', 'staff'], opera: ['opera', 'robe'], monk: ['robe'], sweeper: ['robe', 'broom'], photo: ['hair', 'phone'], rower: ['cap', 'oar'], angler: ['straw', 'rod'], drummer: ['yingge'], hanfu: ['bun', 'robe'],
};

function makeFigure(acc) {
  const b = new Builder(1800).withExt();
  const w = '#ffffff';
  // legs
  for (const [th, sh, x] of [[P.THL, P.SHL, 0.068], [P.THR, P.SHR, -0.068]]) { limb(b, th, S.PANTS, w, x, 0.47, 0.25, 0.062, 0.05); limb(b, sh, S.PANTS, w, x, 0.255, 0.05, 0.05, 0.038); b.setExt(sh, S.FIX, 0, 0).s('#3a2f2a'); b.box(0.07, 0.05, 0.13, x, 0, 0.025, ''); }
  // torso
  b.setExt(P.TORSO, S.SHIRT, 0, 0).s(w); b.push(); b.m.scale(new THREE.Vector3(1, 1, 0.68)); b._upd(); b.lathe([[0.01, 0.43], [0.115, 0.44], [0.12, 0.55], [0.138, 0.68], [0.142, 0.75], [0.1, 0.81], [0.045, 0.83]], 8); b.pop();
  // head with neck and a dot of nose so that they face somewhere
  b.setExt(P.HEAD, S.SKIN, 0, 0).s(w); b.cyl(0.042, 0.042, 0.06, 6, 0, 0.8, 0, ''); b.sphere(0.12, 8, 0, 0.945, 0, 1.03, 6); b.box(0.022, 0.03, 0.03, 0, 0.925, 0.115, ''); b.setExt(P.HEAD, S.FIX, 0, 0).s('#1d1614'); for (const x of [-0.042, 0.042]) b.box(0.016, 0.024, 0.01, x, 0.955, 0.111, '');
  for (const [ua, fa, x] of [[P.UAL, P.FAL, 0.155], [P.UAR, P.FAR, -0.155]]) { limb(b, ua, S.SHIRT, w, x, 0.785, 0.6, 0.044, 0.036); limb(b, fa, S.SKIN, w, x, 0.615, 0.45, 0.034, 0.028); b.setExt(fa, S.SKIN, 0, 0).s(w); b.sphere(0.034, 5, x, 0.43, 0); }
  for (const a of acc) ACC[a](b);
  return b.geometry();
}

const col = new THREE.Color();
const lin = (c) => { col.set(c); return [col.r, col.g, col.b]; };
export const SHIRTS = ['#e8e2d4', '#c94f3a', '#3f6f8c', '#e0a93c', '#5f8a5a', '#d98a8f', '#7a6aa0', '#2f3f52', '#f0d9a8', '#4fa09a', '#b85a7a', '#8d5a3a', '#d7d2c8', '#e57a3c'];
export const TROUSERS = ['#2b3040', '#4a4038', '#6b665c', '#1f2a36', '#8a7a60', '#3a4a3a', '#53606e', '#2a2422'];
const SKINS = ['#e9bd97', '#dca981', '#cf9a72', '#f0c8a6', '#c08a62'];

export class People {
  constructor(scene, rnd) {
    this.scene = scene; this.r = rnd; this.g = {}; this.all = [];
    const common = { vertPars: `attribute vec4 aCol; attribute vec2 aKR; attribute vec2 aUv; varying vec3 vC; varying vec2 vU; varying vec2 vKR;` + RIG,
      normalVert: 'objectNormal=pose(objectNormal,0.);',
      vert: `transformed=pose(transformed,1.); vC=pow(aCol.rgb,vec3(2.2)); vU=aUv; vKR=aKR; {float s=aExt.y; vC*=s<.5?vec3(1.):s<1.5?iSkin:s<2.5?iShirt:s<3.5?iPants:iHair;}` };
    this.mat = patch(new THREE.MeshStandardMaterial({ roughness: 0.85, side: THREE.DoubleSide }), { key: 'ppl', ...common, fragPars: 'varying vec3 vC; varying vec2 vU; varying vec2 vKR;',
      color: 'diffuseColor.rgb=vC; gRough=vKR.x>13.5&&vKR.x<14.5?.2:.85; if(vKR.x>6.5&&vKR.x<7.5){gMetal=.8;gRough=.35;}', emissive: 'totalEmissiveRadiance+=vC*.05*uNight;' });
    this.depth = patch(new THREE.MeshDepthMaterial(), { key: 'ppld', ...common, normalVert: '' });
    this.m = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.up = new THREE.Vector3(0, 1, 0); this.p = new THREE.Vector3(); this.s = new THREE.Vector3();
  }
  add(look, anim, x, y, z, ry = 0, o = {}) {
    const r = this.r, G = (this.g[look] ??= []);
    const h = { look, i: G.length, x, y, z, ry, s: (o.s ?? 1) * r.range(0.94, 1.06), anim, ph: o.phase ?? r(), sp: o.speed ?? r.range(0.85, 1.15), shirt: o.shirt || r.pick(SHIRTS), pants: o.pants || r.pick(TROUSERS), skin: o.skin || r.pick(SKINS), hair: o.hair || (r() < 0.16 ? '#b9b4ac' : r.pick(['#17120f', '#231a16', '#1a1514'])), parent: o.parent || null, name: o.name, out: o.out ?? true, dirty: true };
    G.push(h); this.all.push(h); return h;
  }
  build() {
    this.mesh = {};
    for (const [look, list] of Object.entries(this.g)) {
      const g = makeFigure(LOOKS[look]), n = list.length, im = new THREE.InstancedMesh(g, this.mat, n);
      const at = (k, s, f) => { const a = new Float32Array(n * s); list.forEach((h, i) => a.set(f(h), i * s)); const b = new THREE.InstancedBufferAttribute(a, s); g.setAttribute(k, b); return b; };
      im.userData.iA = at('iA', 4, (h) => [h.anim, h.ph, h.sp, h.i]); at('iShirt', 3, (h) => lin(h.shirt)); at('iPants', 3, (h) => lin(h.pants)); at('iSkin', 3, (h) => lin(h.skin)); at('iHair', 3, (h) => lin(h.hair));
      im.customDepthMaterial = this.depth; im.castShadow = im.receiveShadow = true; im.frustumCulled = false; im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      this.mesh[look] = im; this.scene.add(im);
      list.forEach((h) => { this.place(h); });
    }
    // umbrellas, opened when it rains
    const u = new Builder(600), cols = ['#c8371f', '#e0a93c', '#3f6f8c', '#5f8a5a', '#d98a8f'];
    u.s('#ffffff', K.FABRIC); u.cyl(0.42, 0.03, 0.17, 10, 0, 1.24, 0, 'y'); u.s('#5a4030'); u.cyl(0.012, 0.012, 0.72, 4, 0, 0.66, 0); u.cyl(0.02, 0.005, 0.07, 5, 0, 1.4, 0);
    const out = this.all.filter((h) => h.out); const ug = u.geometry();
    this.umb = new THREE.InstancedMesh(ug, patch(new THREE.MeshStandardMaterial({ roughness: 0.6, side: THREE.DoubleSide }), { key: 'umb', vertPars: 'attribute vec4 aCol; varying vec3 vC;', vert: 'vC=pow(aCol.rgb,vec3(2.2));', fragPars: 'varying vec3 vC;', color: 'diffuseColor.rgb*=vC;' }), out.length);
    out.forEach((h, i) => { this.umb.setColorAt(i, col.set(cols[i % 5])); }); this.umbOf = out; this.umb.visible = false; this.umb.castShadow = true; this.umb.frustumCulled = false; this.scene.add(this.umb);
    this.umbK = 0;
  }
  place(h) {
    const im = this.mesh[h.look]; this.q.setFromAxisAngle(this.up, h.ry); this.m.compose(this.p.set(h.x, h.y, h.z), this.q, this.s.set(h.s, h.s, h.s));
    if (h.parent) this.m.premultiply(h.parent.matrixWorld);
    im.setMatrixAt(h.i, this.m); im.instanceMatrix.needsUpdate = true;
  }
  setAnim(h, a, sp) { if (h.anim === a && (sp == null || sp === h.sp)) return; h.anim = a; if (sp != null) h.sp = sp; const b = this.mesh[h.look].userData.iA; b.array[h.i * 4] = a; b.array[h.i * 4 + 2] = h.sp; b.needsUpdate = true; }
  worldPos(h, out) { out.set(h.x, h.y, h.z); if (h.parent) out.applyMatrix4(h.parent.matrixWorld); return out; }
  updateUmbrellas(rain, dt) {
    this.umbK += ((rain > 0.25 ? 1 : 0) - this.umbK) * Math.min(1, dt * 1.6); this.umb.visible = this.umbK > 0.02; if (!this.umb.visible) return;
    this.umbOf.forEach((h, i) => { const k = Math.max(0.001, Math.min(1, this.umbK * 2.2 - (h.ph * 1.2))); this.q.setFromAxisAngle(this.up, h.ry); this.m.compose(this.p.set(h.x, h.y - (h.anim === 2 || h.anim === 14 || h.anim === 15 ? 0.2 : 0), h.z), this.q, this.s.set(h.s * k, h.s * lerp(0.75, 1, k) * (k < 0.01 ? 0.001 : 1), h.s * k)); if (h.parent) this.m.premultiply(h.parent.matrixWorld); this.umb.setMatrixAt(i, this.m); });
    this.umb.instanceMatrix.needsUpdate = true;
  }
}
