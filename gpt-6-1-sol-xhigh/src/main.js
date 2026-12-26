import './style.css';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Every visible object is generated here. No models, images, fonts, or remote APIs.
const TAU = Math.PI * 2;
let seed = 481;
const random = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const range = (a, b) => a + random() * (b - a);
const pick = a => a[Math.floor(random() * a.length)];
const V = (x=0,y=0,z=0) => new THREE.Vector3(x,y,z);
const scene = new THREE.Scene();
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.18;
renderer.domElement.setAttribute('aria-label','A living miniature Chinese garden. Drag to orbit, scroll to zoom, click the water to feed koi.');
renderer.domElement.setAttribute('tabindex','0');
document.querySelector('#world').appendChild(renderer.domElement);
const camera = new THREE.OrthographicCamera(-22,22,15,-15,.1,180);
camera.position.set(28,27,35);
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0,1.3,0);
controls.enableDamping = true;
controls.dampingFactor = .06;
controls.minPolarAngle = .25;
controls.maxPolarAngle = Math.PI * .465;
controls.minZoom = .65;
controls.maxZoom = 3.6;
controls.enablePan = true;
controls.panSpeed = .6;
controls.rotateSpeed = .55;
controls.zoomSpeed = .7;
controls.update();
const staticWorld = new THREE.Group(); scene.add(staticWorld);
const animated = new THREE.Group(); scene.add(animated);
const materials = {};
const material = (name, color, opts={}) => materials[name] = new THREE.MeshStandardMaterial({ color, roughness:.83, ...opts });
const m = {
  earth:material('earth',0x6e7951), moss:material('moss',0x8b9e68), moss2:material('moss2',0x92a775), moss3:material('moss3',0x7d9864),
  base:material('base',0x2f5350), baseDark:material('baseDark',0x244340), rim:material('rim',0xb1a078,{metalness:.35,roughness:.6}),
  stone:material('stone',0xc7c6a5), stoneLight:material('stoneLight',0xe1dcc1), stoneDark:material('stoneDark',0x919981), rock:material('rock',0x929e8d), rockDark:material('rockDark',0x737f72),
  wood:material('wood',0x994b38), woodDark:material('woodDark',0x644536), woodLight:material('woodLight',0xb98850), cream:material('cream',0xe5d8ae),
  roof:material('roof',0x275d58,{roughness:.68}), tile:material('tile',0x3b7467), roofEdge:material('roofEdge',0xb4a46c,{metalness:.2}),
  red:material('red',0xbc5841), gold:material('gold',0xd0a358,{metalness:.35,roughness:.5}),
  bark:material('bark',0x705142), leaf:material('leaf',0x4b7852), leaf2:material('leaf2',0x679258), leaf3:material('leaf3',0x7ba268),
  pink:material('pink',0xe7a3a1), pink2:material('pink2',0xf5c1b0), pink3:material('pink3',0xcf878a),
  bamboo:material('bamboo',0x799755), bambooNode:material('bambooNode',0xb5b179), white:material('white',0xf7e5c6),
  lantern:material('lantern',0xe69155,{emissive:0xf48e35,emissiveIntensity:.3,roughness:.7}),
  lanternRed:material('lanternRed',0xbc4e33,{emissive:0xf87e30,emissiveIntensity:.2}),
  skin:material('skin',0xdcae82), hair:material('hair',0x343d34), robeBlue:material('robeBlue',0x527e84), robeRose:material('robeRose',0xb56c5f), robeIvory:material('robeIvory',0xd2c79a), robeGreen:material('robeGreen',0x647c52),
  koiOrange:material('koiOrange',0xf6a350), koiWhite:material('koiWhite',0xf9e3b9), koiRed:material('koiRed',0xd87043), lily:material('lily',0x547d55), lotus:material('lotus',0xf3b1a6),
};
const boxGeo = new THREE.BoxGeometry(1,1,1);
const sphereGeo = new THREE.IcosahedronGeometry(1,1);
const sphereFine = new THREE.SphereGeometry(1,12,8);
function mesh(geo, mat, parent=staticWorld, x=0,y=0,z=0, sx=1,sy=1,sz=1) {
 const o = new THREE.Mesh(geo,mat); o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;
}
function box(x,y,z,w,h,d,mat,parent=staticWorld){return mesh(boxGeo,mat,parent,x,y,z,w,h,d);}
function ball(x,y,z,s,mat,parent=staticWorld,sx=1,sy=1,sz=1){return mesh(sphereGeo,mat,parent,x,y,z,s*sx,s*sy,s*sz);}
function cyl(x,y,z,rt,rb,h,mat,parent=staticWorld,n=12){return mesh(new THREE.CylinderGeometry(rt,rb,h,n),mat,parent,x,y,z);}
function beam(a,b,r,mat,parent=staticWorld,r2=r,n=8){const d=b.clone().sub(a);const o=mesh(new THREE.CylinderGeometry(r2,r,d.length(),n),mat,parent);o.position.copy(a).add(b).multiplyScalar(.5);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o;}
function line(points,r,mat,parent=staticWorld){return mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),Math.max(points.length*3,12),r,5,false),mat,parent);}
function ring(x,y,z,r,t,mat,parent=staticWorld){const o=mesh(new THREE.TorusGeometry(r,t,6,80),mat,parent,x,y,z);o.rotation.x=Math.PI/2;return o;}
function group(x,y,z,parent=staticWorld){const g=new THREE.Group();g.position.set(x,y,z);parent.add(g);return g;}

const hemi = new THREE.HemisphereLight(0xfff1d9,0x75876b,2.15); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffd49b,3.8);sun.position.set(-13,25,12);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:1,far:70});sun.shadow.normalBias=.035;sun.shadow.bias=-.0002;sun.shadow.radius=3;scene.add(sun);
const fill = new THREE.DirectionalLight(0xd7eee1,1.1);fill.position.set(15,12,-13);scene.add(fill);
scene.background=new THREE.Color(0xeee9df);
scene.fog=new THREE.Fog(0xeee9df,60,120);
const floorMat=new THREE.MeshStandardMaterial({color:0xeee9df,roughness:1});
const floor=mesh(new THREE.PlaneGeometry(300,300),floorMat,scene,0,-2.25,0);floor.rotation.x=-Math.PI/2;floor.castShadow=false;

// A deep, rounded display plinth with two fine brass inlays.
cyl(0,-.95,0,14.05,13.8,1.6,m.base,staticWorld,128);
cyl(0,-1.76,0,13.82,13.65,.16,m.baseDark,staticWorld,128);
cyl(0,-.14,0,14.08,14.08,.13,m.rim,staticWorld,128);
cyl(0,-.035,0,13.95,13.95,.12,m.baseDark,staticWorld,128);
ring(0,-1.57,0,13.87,.035,m.rim);
ring(0,-.59,0,14.015,.024,m.rim);
// Small repeated incised marks make the side read as a crafted object.
for(let i=0;i<96;i++){const a=i/96*TAU;const o=box(Math.sin(a)*14.02,-.92,Math.cos(a)*14.02,.035,.13,.013,m.rim);o.rotation.y=a;}

// Procedural water: physically colored, softly animated contour ripples.
const waterUniforms={time:{value:0},deep:{value:new THREE.Color(0x4f9791)},light:{value:new THREE.Color(0x8ab7a1)},night:{value:0}};
const waterMat=new THREE.ShaderMaterial({uniforms:waterUniforms,transparent:true,opacity:.95,vertexShader:`varying vec3 vWorld; void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`varying vec3 vWorld;uniform float time;uniform vec3 deep;uniform vec3 light;uniform float night;void main(){vec2 p=vWorld.xz;float a=sin(p.x*2.2+p.y*1.8+time*.7);float b=sin(p.x*3.8-p.y*2.5-time*.5);float c=sin(p.x*.75+p.y*1.3-time*.32);float ripple=pow(max(0.,a*b),12.)*.15;float wave=c*.12+.48;vec3 col=mix(deep,light,wave)+ripple*(1.-night*.65);float glint=pow(max(0.,sin(p.x*17.+p.y*13.+sin(p.y*4.+time)*.5)),55.)*.018;gl_FragColor=vec4(col+glint,1.);#include <tonemapping_fragment> #include <colorspace_fragment>}`});
// Shader includes need their own lines.
waterMat.fragmentShader=waterMat.fragmentShader.replace(/#include/g,'\n#include').replace(/>([ }])/g,'>\n$1');
const water=mesh(new THREE.CircleGeometry(13.9,128),waterMat,scene,0,.065,0);water.rotation.x=-Math.PI/2;water.castShadow=false;

const lands = [];
function makeLand(points,mat=m.moss){
 const shape = new THREE.Shape();points.forEach(([x,z],i)=>i?shape.lineTo(x,-z):shape.moveTo(x,-z));shape.closePath();
 const geo=new THREE.ExtrudeGeometry(shape,{depth:.48,bevelEnabled:true,bevelThickness:.12,bevelSize:.15,bevelSegments:2,curveSegments:1});geo.rotateX(-Math.PI/2);
 mesh(geo,mat);lands.push(points);
 // Uneven garden edging, each stone follows the bank.
 for(let j=0;j<points.length;j++){const a=points[j],b=points[(j+1)%points.length];const len=Math.hypot(b[0]-a[0],b[1]-a[1]);const count=Math.ceil(len/.48);for(let i=0;i<count;i++){const t=(i+.5)/count;const o=box(a[0]+(b[0]-a[0])*t,.4+range(-.015,.015),a[1]+(b[1]-a[1])*t,.43,.24,.31,pick([m.stone,m.stoneDark,m.stoneLight]));o.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0]);o.rotation.z=range(-.04,.04);}}
}
makeLand([[-5.6,-11.5],[-.5,-13],[4.7,-11.7],[7.2,-9.8],[7,-6.8],[5.4,-4.8],[5.7,-1.6],[3.8,1.5],[.1,2.4],[-3.7,1.2],[-4.8,-2.5],[-4.4,-5],[-7.7,-7.4]],m.moss);
makeLand([[-11.8,-5.8],[-9.5,-6.5],[-6.8,-4.5],[-6.2,-.5],[-7.3,2.2],[-6,4],[-8,6.2],[-11.3,4.9],[-13,1.8],[-13.2,-2.2]],m.moss2);
makeLand([[9.2,-8.9],[11.4,-7],[12.5,-4.6],[13.15,-1],[12.8,3.1],[10.6,5.8],[7.6,4.5],[6.5,1.2],[7.9,-2.5],[8,-6.2]],m.moss3);
makeLand([[-5.2,5],[-2.7,4.6],[.1,5.4],[3.8,4.8],[6.1,6.6],[7.1,9.8],[3.8,12.2],[.4,13.2],[-4.1,12.1],[-7.1,9.7],[-7.2,7.4]],m.moss2);

function path(points,width=1){
 const cv=new THREE.CatmullRomCurve3(points.map(([x,z])=>V(x,.65,z)));const length=cv.getLength();const n=Math.floor(length/.46);
 for(let i=0;i<n;i++){const t=(i+.5)/n,p=cv.getPointAt(t),tan=cv.getTangentAt(t);const o=box(p.x,.605,p.z,width*range(.92,1.03),.12,length/n*.9,pick([m.stone,m.stoneLight,m.stone]));o.rotation.y=Math.atan2(tan.x,tan.z);for(let j=0;j<2;j++){const dx=(j?1:-1)*(width/2+.08);box(p.x+tan.z*dx,.62,p.z-tan.x*dx,.1,.13,.12,m.stoneDark);}}
 return cv;
}
const mainPath=path([[-3,-5],[-2,-1],[0,.4],[3,-1],[3,-4],[1,-7],[-2,-8],[-3,-5]],.8);
const leftPath=path([[-9,-4],[-10,-1],[-9,2],[-8.4,4.6]],.85);
const rightPath=path([[9,-6],[10,-3],[10,0],[10,3],[8.6,3.6]],.9);
const frontPath=path([[-5.5,8],[-3,6.7],[0,7],[3,7.5],[4.7,9.5],[2,11],[-1.5,11],[-4.5,10],[-5.5,8]],.8);

// Sweeping Chinese roof, generated as four tiled parametric patches.
function roof(w,d,y,rise,parent){
 const at=(side,s,t)=>{let x,z; if(side<2){x=s*(w*.2*(1-t)+w*.5*t);z=(side===0?1:-1)*d*.5*t;}else{x=(side===2?1:-1)*(w*.2*(1-t)+w*.5*t);z=s*d*.5*t;}return V(x,y+rise*(1-t)**2+.12+Math.abs(s)**5*t**7*.42,z);};
 for(let side=0;side<4;side++){
  const p=[],idx=[],nu=24,nv=12;
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const v=at(side,i/nu*2-1,j/nv);p.push(v.x,v.y,v.z);}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+nu+1;idx.push(a,b,a+1,b,b+1,a+1);}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(p,3));geo.setIndex(idx);geo.computeVertexNormals();
  const rm=mesh(geo,m.roof,parent);rm.material.side=THREE.DoubleSide;
  for(let i=0;i<=nu;i++){const pts=[];for(let j=0;j<=8;j++){const p=at(side,i/nu*2-1,j/8);p.y+=.025;pts.push(p);}line(pts,.025,m.tile,parent);}
  line(Array.from({length:25},(_,i)=>at(side,i/24*2-1,1)),.065,m.roofEdge,parent);
  for(const s of [-1,1])line(Array.from({length:13},(_,i)=>at(side,s,i/12).add(V(0,.06,0))),.055,m.roofEdge,parent);
 }
 beam(V(-w*.22,y+rise+.15,0),V(w*.22,y+rise+.15,0),.075,m.roofEdge,parent);
 for(const side of [-1,1]){line([V(side*w*.18,y+rise+.15,0),V(side*w*.28,y+rise+.2,0),V(side*w*.3,y+rise+.45,0)],.07,m.roofEdge,parent);ball(side*w*.29,y+rise+.37,0,.1,m.gold,parent);}
}
const lanterns=[], lanternLights=[];
function lantern(x,y,z,parent=staticWorld,small=false){
 const s=small?.7:1,g=group(x,y,z,parent);
 cyl(0,.04*s,0,.19*s,.19*s,.04*s,m.gold,g);
 mesh(sphereFine,m.lanternRed,g,0,-.16*s,0,.24*s,.28*s,.24*s);
 for(let i=0;i<8;i++){let a=i/8*TAU;line([V(Math.sin(a)*.08*s,.07*s,Math.cos(a)*.08*s),V(Math.sin(a)*.235*s,-.16*s,Math.cos(a)*.235*s),V(Math.sin(a)*.09*s,-.41*s,Math.cos(a)*.09*s)],.009*s,m.gold,g);}
 cyl(0,-.42*s,0,.14*s,.14*s,.04*s,m.gold,g);
 beam(V(0,-.44*s,0),V(0,-.66*s,0),.014*s,m.gold,g);
 ball(0,-.67*s,0,.035*s,m.red,g);
 lanterns.push({x,y,z}); return g;
}
function pavilion(x,z,{w=4,d=4,levels=1,rot=0,base=.7}={}){
 const g=group(x,base,z);g.rotation.y=rot;
 box(0,-.14,0,w+.65,.28,d+.65,m.stone,g);box(0,.03,0,w+.35,.09,d+.35,m.stoneLight,g);
 // Stair approach and tiled floor.
 for(let i=0;i<3;i++)box(0,-.36+i*.105,d*.5+.7-i*.24,1.5,.15,.45,m.stone,g);
 for(let ix=-1;ix<=1;ix++)for(let iz=-1;iz<=1;iz++)box(ix*w*.28,.095,iz*d*.28,w*.267,.035,d*.267,m.cream,g);
 for(let level=0;level<levels;level++){
  const lw=w*(1-level*.22),ld=d*(1-level*.22),y=level*2.5,h=level===0?2.35:1.95;
  if(level>0){box(0,y-.15,0,lw+.32,.22,ld+.32,m.woodDark,g);box(0,y,0,lw+.55,.08,ld+.55,m.cream,g);}
  for(let ix of [-1,1])for(let iz of [-1,1]){
   const px=ix*(lw/2-.2),pz=iz*(ld/2-.2);cyl(px,y+h*.5,pz,.105,.13,h,m.wood,g);cyl(px,y+.12,pz,.17,.19,.2,m.stoneLight,g);box(px,y+h-.13,pz,.3,.15,.3,m.gold,g);
   for(let k=0;k<2;k++){const sign=k?1:-1;beam(V(px,y+h-.13,pz),V(px+sign*.37,y+h-.48,pz),.045,m.wood,g);}
   lantern(px,y+h-.27,pz+.12,g,true);
  }
  for(let side of [-1,1]){
   box(0,y+h,side*(ld/2-.2),lw,.16,.16,m.woodDark,g);box(side*(lw/2-.2),y+h,0,.16,.16,ld,m.woodDark,g);
   for(let j=0;j<2;j++){const ry=y+.5+j*.34;box(0,ry,-ld/2+.2,lw-.3,.07,.07,m.wood,g);for(let sx of [-1,1])box(sx*(lw/2-.2),ry,0,.07,.07,ld-.3,m.wood,g);}
   for(let i=0;i<9;i++){const xx=(i/8-.5)*(lw-.4);box(xx,y+.52,-ld/2+.2,.045,.64,.045,m.wood,g);}
  }
  // Small carved lattice at each top edge.
  for(let i=0;i<9;i++){const xx=(i/8-.5)*(lw-.45);box(xx,y+h-.25,ld/2-.2,.04,.33,.045,m.gold,g);}
  roof(lw+1.65,ld+1.65,y+h+.02,level===levels-1?1.25:1.0,g);
 }
 const roofY=(levels-1)*2.5+(levels===1?2.35:1.95)+1.45;
 cyl(0,roofY+.12,0,.1,.16,.24,m.gold,g);ball(0,roofY+.32,0,.13,m.gold,g);
 return g;
}
const central=pavilion(0,-5.5,{w:4.4,d:4.2,levels:3,rot:0});
const teaHouse=pavilion(-9,0,{w:3.2,d:3.2,rot:.07,base:.75});
const eastern=pavilion(10,1.25,{w:2.55,d:2.55,rot:-.12});
// A little open reading desk inside the main pavilion.
box(0,1.25,-5.5,1.4,.12,.7,m.woodDark);for(const x of [-.5,.5])for(const z of [-5.7,-5.3])box(x,.95,z,.09,.6,.09,m.woodDark);
box(0,1.33,-5.4,.6,.02,.35,m.white);

// Arched bridges built from individual stone treads and sculpted railings.
const bridges=[];
function bridge(x,z,length,angle,width=1.4){
 const g=group(x,0,z);g.rotation.y=angle;const arch=t=>.6+Math.sin(t*Math.PI)*.9;
 const count=24;for(let i=0;i<count;i++){const t=(i+.5)/count,zz=(t-.5)*length;const o=box(0,arch(t),zz,width,.18,length/count*1.07,m.stoneLight,g);o.rotation.x=-Math.atan(Math.cos(t*Math.PI)*.9*Math.PI/length);}
 for(const side of [-1,1]){
  for(let i=0;i<=8;i++){const t=i/8,y=arch(t),zz=(t-.5)*length;cyl(side*width*.52,y+.38,zz,.055,.07,.65,m.wood,g);ball(side*width*.52,y+.74,zz,.085,m.gold,g);}
  for(const h of [.26,.66])line(Array.from({length:25},(_,i)=>V(side*width*.52,arch(i/24)+h,(i/24-.5)*length)),.045,m.wood,g);
  line(Array.from({length:25},(_,i)=>V(side*width*.52,arch(i/24)-.1,(i/24-.5)*length)),.065,m.stoneDark,g);
 }
 bridges.push(g);return g;
}
bridge(-5.4,.1,4.5,Math.PI/2,1.35);
bridge(5.7,.65,4.5,Math.PI/2,1.3);
bridge(2.5,3.6,4.9,-.15,1.3);
bridge(-7.0,5.2,3.3,-.5,1.2);

// Bonsai silhouettes: twisting trunks, sculptural clouds of leaves.
const trees=[];
function tree(x,z,s=1,blossom=false,rot=0){
 const g=group(x,.62,z), crown=group(0,0,0,animated);crown.position.copy(g.position);g.rotation.y=rot;crown.rotation.y=rot;
 const trunk=[V(0,0,0),V(.15*s,.75*s,0),V(-.12*s,1.45*s,.06*s),V(.22*s,2.15*s,.05*s)];
 for(let i=0;i<3;i++)beam(trunk[i],trunk[i+1],(.16-i*.034)*s,m.bark,g,(.12-i*.03)*s);
 const branches=[[-.9,1.6,.1],[.95,1.85,.1],[-.35,2.55,.1],[.4,2.7,-.3],[.4,1.7,.85],[-.5,2.1,-.75]];
 for(let i=0;i<branches.length;i++){
  const [a,b,c]=branches[i],end=V(a*s,b*s,c*s);beam(trunk[Math.min(2,i%3+1)],end,.065*s,m.bark,g,.025*s);
  for(let j=0;j<6;j++){const rad=s*(blossom?.42:.51);ball(end.x+range(-.4,.4)*s,end.y+range(-.06,.27)*s,end.z+range(-.35,.35)*s,rad*range(.7,1.1),blossom?pick([m.pink,m.pink2,m.pink3]):pick([m.leaf,m.leaf2,m.leaf3]),crown,1,blossom?.8:.57,1);}
 }
 // Exposed miniature roots.
 for(let i=0;i<5;i++){const a=i/5*TAU;beam(V(0,.12*s,0),V(Math.cos(a)*.43*s,.02,Math.sin(a)*.43*s),.06*s,m.bark,g,.015*s);}
 trees.push({crown,rot,phase:range(0,TAU),s,blossom,x,z});
}
tree(-3.8,8.8,1.25,true,-.2);tree(3.1,10.5,.92,true,.8);tree(-10.8,-3.2,1.05,true,.6);tree(4.3,-8.3,.92,true,.9);
tree(-4.2,-9.8,1.17,false,.2);tree(3.4,-10.9,1.05,false,.6);tree(11.2,-3.3,.87,false,1.2);tree(-10.5,3.8,.8,false,.7);tree(5.3,7.8,.6,false,.8);
tree(-1.6,-10.6,.7,false,1.1);tree(-11.2,1.7,.56,false,.7);

function bamboo(x,z,count=9){
 for(let i=0;i<count;i++){
  const px=x+range(-.7,.7),pz=z+range(-.65,.65),h=range(2.2,4.1);beam(V(px,.6,pz),V(px+range(-.2,.2),h+.6,pz),.045,m.bamboo);
  for(let j=1;j<6;j++){const y=.6+h*j/6;cyl(px,y,pz,.054,.054,.035,m.bambooNode);if(j>2){const side=j%2?1:-1;for(let k=0;k<3;k++){const end=V(px+side*range(.35,.7),y+range(.2,.6),pz+range(-.35,.35));beam(V(px,y,pz),end,.012,m.bamboo);const leaf=ball(end.x,end.y,end.z,.23,m.leaf2,staticWorld,.3,.12,1.5);leaf.rotation.y=range(-2,2);leaf.rotation.z=side*-.4;}}}
 }
}
bamboo(9,-6.6,15);bamboo(-6.1,-8.2,9);bamboo(11.7,-.9,8);
function rock(x,z,s=1,parent=staticWorld){const o=ball(x,.65+s*.45,z,s,m.rock,parent,.7,1.1,.6);o.rotation.set(range(-.3,.3),range(0,TAU),range(-.3,.3));for(let i=0;i<2;i++)ball(x+range(-.5,.5)*s,.63+s*.12,z+range(-.4,.4)*s,s*.4,m.rockDark,parent,1,.5,1);}
for(const [x,z,s] of [[-3.2,-2.1,.9],[-4,-1.4,.5],[5.2,-6.6,1.1],[5.3,-7.6,.6],[7.5,-2.5,.7],[-7.7,-3.3,.6],[-1.2,9.6,.6],[-.5,10,.4],[-5.7,10.2,.65],[10.2,4.3,.55]])rock(x,z,s);
// A raked Zen garden set in a pale stone tray.
const zen=group(3.5,.66,-.3);box(0,0,0,2.6,.12,2.1,m.stoneDark,zen);box(0,.08,0,2.42,.08,1.92,m.cream,zen);
for(let j=0;j<12;j++){const pts=[];for(let i=0;i<20;i++)pts.push(V((i/19-.5)*2.25,.14,(j/11-.5)*1.7+Math.sin(i/19*TAU)*.045));line(pts,.008,m.stoneDark,zen);}
ball(-.5,.45,-.25,.4,m.rock,zen,.8,1.2,.6);ball(.4,.34,.3,.35,m.rockDark,zen,.9,.8,.7);

// Circular moon gate, a bell, scroll walls, and a tiny tea gathering.
const gate=group(-3.3,.65,-6.7);gate.rotation.y=.2;
const tor=mesh(new THREE.TorusGeometry(.86,.18,8,48),m.cream,gate,0,1.12,0);box(-1.4,.89,0,.7,1.8,.3,m.cream,gate);box(1.4,.89,0,.7,1.8,.3,m.cream,gate);box(-1.3,1.84,0,1.1,.13,.45,m.roof,gate);box(1.3,1.84,0,1.1,.13,.45,m.roof,gate);box(0,.05,0,2.4,.1,.62,m.stone,gate);
const bell=group(3.5,.7,-7.5);for(const x of [-.5,.5])cyl(x,1,0,.07,.08,2,m.wood,bell);box(0,2.03,0,1.25,.11,.16,m.woodDark,bell);cyl(0,1.52,0,.18,.27,.4,m.gold,bell);ball(0,1.8,0,.1,m.gold,bell);beam(V(0,1.3,0),V(0,.6,0),.015,m.woodLight,bell);
// Stools, cups and a teapot under the blossom canopy.
cyl(-2,1.03,8,.65,.65,.12,m.woodDark);cyl(-2,.81,8,.16,.25,.4,m.woodDark);
for(let i=0;i<4;i++){const a=i/4*TAU,x=-2+Math.cos(a)*1.05,z=8+Math.sin(a)*1.05;cyl(x,.8,z,.24,.27,.25,m.woodLight);cyl(-2+Math.cos(a)*.36,1.12,8+Math.sin(a)*.36,.06,.045,.12,m.cream);}
ball(-2,1.18,8,.14,m.roof);beam(V(-1.95,1.2,8),V(-1.77,1.24,8),.035,m.roof);
// Tea-house side dock, planks and mooring posts.
for(let i=0;i<16;i++)box(-8.6+i*.13,.45,2.9, .115,.14,1.7,m.woodLight);
for(const x of [-8.7,-6.6])for(const z of [2.2,3.6]){cyl(x,.3,z,.085,.1,1,m.woodDark);ring(x,.69,z,.095,.025,m.cream);}

function gardenLantern(x,z,h=1.7){
 cyl(x,.68,z,.24,.29,.18,m.stoneDark);cyl(x,.8+h*.4,z,.065,.085,h*.8,m.woodDark);beam(V(x,.8+h*.8,z),V(x+.36,.8+h*.8,z),.045,m.woodDark);lantern(x+.32,.72+h*.8,z);
}
for(const [x,z] of [[-6.7,1.2],[-4.2,.8],[5,1.8],[7.2,1.8],[1.8,5.7],[3.8,5.6],[-6.1,7.1],[.6,11.6],[9.1,-3],[11.2,3.9],[-9.8,-4.7],[-2.3,-9]])gardenLantern(x,z);
// Soft practical lighting is kept to six lights for broad device support.
for(const [x,z] of [[0,-4],[-9,0],[10,1],[-3,9],[2.5,4],[9,-4]]){const l=new THREE.PointLight(0xffad55,0,8,2);l.position.set(x,2,z);scene.add(l);lanternLights.push(l);}
// Strings of festive paper lanterns across the eastern lane.
for(let i=0;i<2;i++){
 const z=-3+i*2.1;beam(V(8.8,.65,z),V(8.8,3,z),.04,m.woodDark);beam(V(11.4,.65,z),V(11.4,3,z),.04,m.woodDark);line([V(8.8,3,z),V(10.1,2.72,z),V(11.4,3,z)],.015,m.woodDark);
 for(let j=0;j<4;j++)lantern(9.15+j*.62,2.88-Math.sin((j+1)/5*Math.PI)*.15,z,staticWorld,true);
}

// Small flower beds and meadow tufts, all deterministic and placed on dry land.
function inside(x,z,poly){let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c;}return c;}
for(let i=0;i<420;i++){
 const x=range(-12.5,12.5),z=range(-12.5,12.5);if(!lands.some(p=>inside(x,z,p)))continue;
 // Keep architecture and paths free of tall meadow plants.
 const nearBuilding=(Math.abs(x)<3.1&&Math.abs(z+5.5)<3.1)||(Math.abs(x+9)<2.2&&Math.abs(z)<2.2)||(Math.abs(x-10)<2&&Math.abs(z-1.2)<2);
 if(nearBuilding)continue;
 if(random()>.5){for(let j=0;j<3;j++){const a=j/3*TAU;beam(V(x,.64,z),V(x+Math.cos(a)*.1,.64+range(.12,.27),z+Math.sin(a)*.1),.012,m.leaf2);}}
 else {ball(x,.71,z,.07,pick([m.cream,m.pink2,m.pink,m.gold]),staticWorld,1,.65,1);ball(x+.1,.68,z+.04,.05,m.leaf);}
}
// Lily pads and folded lotus blossoms at quiet water edges.
const lilies=[];
for(let i=0;i<35;i++){
 const x=range(-6,6),z=range(1.6,5.1);if(lands.some(p=>inside(x,z,p))||Math.abs(x-2.5)<.9)continue;
 const r=range(.13,.31),g=group(x,.12,z,animated);const pad=cyl(0,0,0,r,r,.025,m.lily,g,14);pad.rotation.z=range(-.05,.05);
 if(i%3===0){for(let j=0;j<7;j++){const a=j/7*TAU,p=ball(Math.sin(a)*.1,.09,Math.cos(a)*.1,.105,m.lotus,g,.5,1,.6);p.rotation.z=Math.sin(a)*.5;p.rotation.x=Math.cos(a)*.5;}ball(0,.12,0,.06,m.gold,g);}
 lilies.push({g,phase:range(0,TAU)});
}

// Tiny inhabitants have articulated arms, legs, hats, and everyday routines.
const people=[];
function person(parent=animated,robe=pick([m.robeBlue,m.robeRose,m.robeIvory,m.robeGreen]),hat=false){
 const g=group(0,0,0,parent),body=group(0,.36,0,g);
 cyl(0,0,0,.12,.18,.4,robe,body,8);box(0,-.04,.005,.255,.045,.25,m.woodDark,body);
 mesh(sphereFine,m.skin,g,0,.71,0,.115,.13,.11);ball(0,.8,-.025,.105,m.hair,g,1,.55,1);
 ball(0,.85,-.05,.055,m.hair,g);box(0,.73,.105,.04,.022,.02,m.hair,g);
 const arms=[];for(const side of [-1,1]){const arm=group(side*.16,.51,0,g);cyl(0,-.12,0,.06,.055,.27,robe,arm,8);ball(0,-.26,0,.045,m.skin,arm);arms.push(arm);}
 const legs=[];for(const side of [-1,1]){const leg=group(side*.075,.23,0,g);cyl(0,-.095,0,.044,.042,.2,m.woodDark,leg,6);box(0,-.195,.035,.09,.075,.17,m.hair,leg);legs.push(leg);}
 if(hat)cyl(0,.87,0,0,.22,.15,m.woodLight,g,12);
 return {g,body,arms,legs,phase:range(0,TAU)};
}
function walker(curve,speed,offset,robe,hat=false){const p=person(animated,robe,hat);people.push({...p,curve,speed,offset,kind:'walk'});return p;}
walker(mainPath,.025,.02,m.robeBlue);walker(mainPath,.021,.47,m.robeRose);walker(mainPath,.018,.72,m.robeIvory,true);
walker(leftPath,.023,.3,m.robeGreen,true);walker(leftPath,.018,.8,m.robeIvory);
walker(rightPath,.025,.15,m.robeRose);walker(rightPath,.022,.7,m.robeBlue,true);
walker(frontPath,.022,.1,m.robeBlue);walker(frontPath,.017,.54,m.robeRose);walker(frontPath,.02,.78,m.robeIvory,true);
// A resident carries two baskets on a shoulder pole.
const carrier=walker(rightPath,.017,.52,m.robeGreen,true);
beam(V(-.43,.58,0),V(.43,.58,0),.016,m.woodLight,carrier.g);
for(const x of [-.4,.4]){beam(V(x,.58,0),V(x,.31,0),.01,m.cream,carrier.g);cyl(x,.23,0,.13,.1,.16,m.woodLight,carrier.g,8);ball(x,.32,0,.105,m.leaf2,carrier.g,1,.5,1);}
// Seated tea drinkers, a fisher, and a person practising a slow morning form.
for(let i=0;i<2;i++){const p=person(animated,i?m.robeRose:m.robeIvory);p.g.position.set(-2+(i?1:-1)*1.05,.61,8);p.g.rotation.y=i?-Math.PI/2:Math.PI/2;p.legs.forEach(a=>a.rotation.x=-1);p.arms[0].rotation.x=-.8;people.push({...p,kind:'tea',offset:i});}
const fisher=person(animated,m.robeBlue,true);fisher.g.position.set(-7.05,.5,3.35);fisher.g.rotation.y=.25;fisher.arms[0].rotation.x=-1.0;
line([V(-.17,.5,.05),V(-.2,1.25,.9),V(-.2,1.32,1.65)],.012,m.bamboo,fisher.g);beam(V(-.2,1.32,1.65),V(-.2,-.26,1.8),.003,m.cream,fisher.g);people.push({...fisher,kind:'fish'});
const taiChi=person(animated,m.robeRose);taiChi.g.position.set(-4.6,.66,6.6);people.push({...taiChi,kind:'form'});
const reader=person(animated,m.robeIvory);reader.g.position.set(.2,.82,-4.6);reader.g.rotation.y=Math.PI;box(0,.5,.22,.27,.025,.2,m.white,reader.g);people.push({...reader,kind:'read'});

const boatRoute=new THREE.CatmullRomCurve3([
 [-5.5,-3],[-5.6,0],[-5.8,2.8],[-3,3.4],[0,3.6],[4.2,3.5],[6.2,4.2],[6.4,1.5],[6.5,-2.8],[7.4,-5.2],[7.7,-8],[8,-10.1],[5.3,-12.4],[0,-13.5],[-5.2,-12.6],[-8.2,-10],[-8.5,-7.5],[-6.1,-5.5]
].map(([x,z])=>V(x,.2,z)),true,'catmullrom',.18);
const boats=[];
function makeBoat(offset,speed,canopy=true){
 const g=group(0,0,0,animated);g.scale.setScalar(.83);
 const shape=new THREE.Shape();shape.moveTo(0,-1.6);shape.bezierCurveTo(-.67,-1.2,-.64,.8,0,1.55);shape.bezierCurveTo(.64,.8,.67,-1.2,0,-1.6);
 const geo=new THREE.ExtrudeGeometry(shape,{depth:.26,bevelEnabled:true,bevelSize:.06,bevelThickness:.07,bevelSegments:1,steps:1});geo.rotateX(-Math.PI/2);mesh(geo,m.woodDark,g);
 for(let i=0;i<12;i++){let z=(i/11-.5)*2.55,w=.82*Math.sqrt(Math.max(0,1-(z/1.5)**2));box(0,.3,z,w,.065,.18,m.woodLight,g);}
 for(const side of [-1,1])line([V(0,.38,-1.6),V(side*.48,.4,-.8),V(side*.48,.4,.6),V(0,.42,1.55)],.045,m.gold,g);
 if(canopy){
  const pos=[],idx=[];for(let j=0;j<=1;j++)for(let i=0;i<=16;i++){const a=i/16*Math.PI;pos.push(Math.cos(a)*.6,.97+Math.sin(a)*.49,(j-.5)*1.55);}
  for(let i=0;i<16;i++)idx.push(i,i+17,i+1,i+1,i+17,i+18);
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();mesh(geo,m.cream,g).material.side=THREE.DoubleSide;
  for(const z of [-.76,.76]){for(const x of [-.57,.57])beam(V(x,.33,z),V(x,.99,z),.026,m.woodDark,g);line(Array.from({length:17},(_,i)=>V(Math.cos(i/16*Math.PI)*.61,.97+Math.sin(i/16*Math.PI)*.5,z)),.035,m.woodDark,g);}
  for(let i=0;i<7;i++)line(Array.from({length:17},(_,j)=>V(Math.cos(j/16*Math.PI)*.605,.97+Math.sin(j/16*Math.PI)*.5,(i/6-.5)*1.5)),.012,m.woodLight,g);
  lantern(0,1.0,.85,g,true);
 }
 const rower=person(g,m.robeBlue,true);rower.g.position.set(0,.31,-1.05);rower.g.scale.setScalar(.78);rower.g.rotation.y=Math.PI;
 const paddle=group(.38,.8,-1.02,g);beam(V(0,.3,0),V(.25,-.75,-.35),.022,m.woodLight,paddle);box(.25,-.77,-.35,.14,.38,.055,m.woodLight,paddle);
 boats.push({g,offset,speed,paddle,rower});
 return g;
}
makeBoat(.04,.009,true);makeBoat(.54,.0085,true);makeBoat(.77,.007,false);

// Koi school beneath the surface. Clicking the water draws them toward food.
const koi=[];let food=null;let feedCount=0;
for(let i=0;i<14;i++){
 const g=group(0,.11,0,animated),mat=i%3===0?m.koiWhite:m.koiOrange;
 mesh(sphereFine,mat,g,0,0,0,.085,.048,.24);ball(0,.025,.08,.085,i%2?m.koiRed:m.koiWhite,g,.7,.3,.9);
 const tail=group(0,0,-.22,g);const tg=new THREE.BufferGeometry();tg.setAttribute('position',new THREE.Float32BufferAttribute([0,0,0,-.11,0,-.13,.11,0,-.13],3));tg.computeVertexNormals();const tailMat=mat.clone();tailMat.side=THREE.DoubleSide;mesh(tg,tailMat,tail);
 for(const side of [-1,1]){const fin=ball(side*.08,0,-.02,.08,mat,g,.9,.1,.45);fin.rotation.y=side*.4;}
 koi.push({g,tail,phase:range(0,TAU),radius:range(1,2.7),speed:range(.19,.3)});
}
const rippleMat=new THREE.MeshBasicMaterial({color:0xd1dfbe,transparent:true,opacity:.38,depthWrite:false,side:THREE.DoubleSide});
const ripples=[];
function ripple(x,z,big=false){const o=mesh(new THREE.RingGeometry(.96,1,48),rippleMat.clone(),animated,x,.105,z);o.rotation.x=-Math.PI/2;o.castShadow=false;ripples.push({o,age:0,big});}

// Wind-borne petals and little lights after dark.
const petalGeo=new THREE.BufferGeometry();const petalPositions=new Float32Array(85*3);const petalOrigins=[];
for(let i=0;i<85;i++){const x=range(-12,12),y=range(1,8),z=range(-10,12);petalPositions.set([x,y,z],i*3);petalOrigins.push({x,y,z,speed:range(.12,.32),phase:range(0,TAU)});}
petalGeo.setAttribute('position',new THREE.BufferAttribute(petalPositions,3));
const petalMat=new THREE.PointsMaterial({color:0xf2c6b1,size:.055,transparent:true,opacity:.8,sizeAttenuation:true});const petals=new THREE.Points(petalGeo,petalMat);scene.add(petals);
const fireflyGeo=new THREE.BufferGeometry();const fireflyPositions=new Float32Array(60*3);const fireflies=[];
for(let i=0;i<60;i++)fireflies.push({x:range(-11,11),y:range(.8,3.4),z:range(-7,11),phase:range(0,TAU)});
fireflyGeo.setAttribute('position',new THREE.BufferAttribute(fireflyPositions,3));const fireflyMat=new THREE.PointsMaterial({color:0xfce39d,size:.065,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false});scene.add(new THREE.Points(fireflyGeo,fireflyMat));
// Paper-cut clouds, kept small and behind the garden.
const clouds=[];const cloudMat=material('cloud',0xf8f3e6,{transparent:true,opacity:.55,roughness:1});
for(let i=0;i<5;i++){const g=group(range(-16,16),range(8,10),range(-15,-9),animated);for(let j=0;j<5;j++)ball((j-2)*.6,Math.sin(j)*.15,0,range(.5,.8),cloudMat,g,1.2,.35,.6);clouds.push({g,x:g.position.x,phase:range(0,TAU)});}
// A crane, quietly standing by the water.
const crane=group(-.8,.64,5.6);beam(V(0,0,0),V(0,.55,0),.014,m.woodDark,crane);beam(V(.1,0,.02),V(.07,.55,0),.014,m.woodDark,crane);ball(0,.63,0,.15,m.white,crane,.8,1.3,1.4);line([V(0,.7,.04),V(.02,.94,.08),V(.06,1.05,.18)],.034,m.white,crane);ball(.06,1.05,.18,.065,m.white,crane);beam(V(.06,1.05,.22),V(.06,1.03,.43),.018,m.gold,crane,.003);ball(.06,1.1,.17,.032,m.red,crane);

// Collapse rigid animated assemblies while retaining their articulated joints.
function compact(root, preserve=[]) {
 root.updateWorldMatrix(true,true);
 const inverse=root.matrixWorld.clone().invert(), groups=new Map();
 root.traverse(o=>{
  if(!o.isMesh)return;
  for(let parent=o;parent&&parent!==root;parent=parent.parent)if(preserve.includes(parent))return;
  let geo=o.geometry.clone();geo.applyMatrix4(inverse.clone().multiply(o.matrixWorld));
  if(geo.index)geo=geo.toNonIndexed();
  for(const a of Object.keys(geo.attributes))if(!['position','normal','uv'].includes(a))geo.deleteAttribute(a);
  if(!geo.attributes.uv)geo.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(geo.attributes.position.count*2),2));
  if(!groups.has(o.material))groups.set(o.material,[]);groups.get(o.material).push(geo);
 });
 for(const child of [...root.children])if(!preserve.includes(child))root.remove(child);
 for(const [mat,geos] of groups){mesh(mergeGeometries(geos,false),mat,root);geos.forEach(g=>g.dispose());}
}
for(const t of trees)compact(t.crown);
for(const b of boats)compact(b.g,[b.rower.g,b.paddle]);
for(const p of people)compact(p.g,[p.body,...p.arms,...p.legs]);
for(const c of clouds)compact(c.g);
for(const l of lilies)compact(l.g);

// Combine the static scene by material. This keeps thousands of handmade details fast.
function bakeStatic(){
 staticWorld.updateMatrixWorld(true);const batches=new Map();
 staticWorld.traverse(o=>{if(!o.isMesh)return;let geo=o.geometry.clone();geo.applyMatrix4(o.matrixWorld);if(geo.index)geo=geo.toNonIndexed();for(const name of Object.keys(geo.attributes))if(!['position','normal','uv'].includes(name))geo.deleteAttribute(name);if(!geo.attributes.uv)geo.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(geo.attributes.position.count*2),2));if(!batches.has(o.material))batches.set(o.material,[]);batches.get(o.material).push(geo);});
 scene.remove(staticWorld);
 for(const [mat,geos] of batches){const combined=mergeGeometries(geos,false);if(combined){const o=mesh(combined,mat,scene);o.name='Baked garden · '+mat.name;}geos.forEach(g=>g.dispose());}
 // Source geometries are shared, so dispose each one only once after baking.
 const used=new Set();staticWorld.traverse(o=>{if(o.isMesh)used.add(o.geometry);});
 // Shared unit geometries still serve animated residents and boats.
 for(const geo of used)if(geo!==boxGeo&&geo!==sphereGeo&&geo!==sphereFine)geo.dispose();
}
bakeStatic();

const moods={
 day:{bg:0xe7eee3,sun:0xfff3d8,sunIntensity:3.7,hemi:2.5,fill:1.2,water:0x508e89,waterLight:0x92b5a0,floor:0xe7eee3,exposure:1.12,night:0},
 golden:{bg:0xeee9df,sun:0xffd49b,sunIntensity:3.8,hemi:2.15,fill:1.1,water:0x4f9791,waterLight:0x8ab7a1,floor:0xeee9df,exposure:1.18,night:0},
 night:{bg:0x182e35,sun:0xa4c4d4,sunIntensity:1.05,hemi:.95,fill:.65,water:0x183f4a,waterLight:0x366566,floor:0x182e35,exposure:1.05,night:1}
};
let moodName='golden',moodTarget=moods.golden,nightness=0,paused=false,time=0,lastStamp=0,transition=null,touring=false,tourTime=0,tourIndex=0,currentPlace=null,toastTimer;
const home={target:V(0,1.3,0),offset:V(28,27,35),zoom:1};
const places={
 pavilion:{number:'01',title:'The Pavilion of Quiet Hours',sub:'Three roofs. A thousand unhurried moments.',target:V(0,3.4,-5.5),zoom:2.05,offset:V(22,18,30)},
 pond:{number:'02',title:'The koi pond',sub:'Click the water. A little company will come.',target:V(-.5,.4,3.5),zoom:2.25,offset:V(15,23,28)},
 tea:{number:'03',title:'The riverside tea house',sub:'A warm cup, a passing boat, nowhere to rush.',target:V(-8.5,1.3,.2),zoom:2.3,offset:V(24,18,27)},
 blossom:{number:'04',title:'The blossom garden',sub:'Even the smallest spring is worth celebrating.',target:V(-2,1.6,8.3),zoom:2.2,offset:V(20,21,30)}
};
function showToast(text){const el=document.querySelector('#toast');el.textContent=text;el.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('visible'),4200);}
function setMood(name){moodName=name;moodTarget=moods[name];document.body.classList.toggle('night',name==='night');document.querySelectorAll('[data-mood]').forEach(b=>{b.classList.toggle('active',b.dataset.mood===name);b.setAttribute('aria-pressed',b.dataset.mood===name);});if(name==='night')showToast('The lanterns are lit. The fireflies have come out.');}
function stopTour(){touring=false;document.querySelector('#tour').classList.remove('active');document.querySelector('#tour').setAttribute('aria-pressed','false');document.querySelector('#tour span').textContent='Take a tour';}
function flyTo(place,announce=true){
 const p=place?places[place]:home;currentPlace=place;
 transition={fromTarget:controls.target.clone(),fromPos:camera.position.clone(),fromZoom:camera.zoom,toTarget:p.target.clone(),toPos:p.target.clone().add(p.offset),toZoom:p.zoom,start:performance.now(),duration:1900};
 controls.autoRotate=false;
 document.querySelector('#chapter-number').textContent=place?p.number:'01';document.querySelector('#chapter-title').textContent=place?p.title:'The whole little world';document.querySelector('#chapter-sub').textContent=place?p.sub:'A garden between south and north';
 document.querySelectorAll('[data-place]').forEach(b=>b.classList.toggle('active',b.dataset.place===place));
 if(announce&&place)showToast(p.sub);
}
document.querySelectorAll('[data-mood]').forEach(b=>b.addEventListener('click',()=>setMood(b.dataset.mood)));
document.querySelectorAll('[data-place]').forEach(b=>b.addEventListener('click',()=>{stopTour();flyTo(b.dataset.place);}));
document.querySelector('#explore').addEventListener('click',()=>{stopTour();flyTo('pavilion');});
document.querySelector('#reset').addEventListener('click',()=>{stopTour();flyTo(null);showToast('A small world. A slower moment.');});
function togglePause(){paused=!paused;const b=document.querySelector('#pause');b.setAttribute('aria-pressed',String(paused));b.setAttribute('aria-label',paused?'Resume animation':'Pause animation');b.title=paused?'Resume garden animation':'Pause garden animation';b.innerHTML=paused?'<svg viewBox="0 0 24 24"><path d="m8 5 11 7-11 7Z"/></svg>':'<svg viewBox="0 0 24 24"><path d="M9 5v14M15 5v14"/></svg>';showToast(paused?'A moment, held still.':'And the little world carries on.');}
document.querySelector('#pause').addEventListener('click',togglePause);
document.querySelector('#tour').addEventListener('click',()=>{if(touring){stopTour();return;}touring=true;tourTime=0;tourIndex=0;const b=document.querySelector('#tour');b.classList.add('active');b.setAttribute('aria-pressed','true');b.querySelector('span').textContent='End the tour';flyTo('pavilion');});
const dialog=document.querySelector('#help-dialog');document.querySelector('#help-button').addEventListener('click',()=>dialog.showModal());document.querySelector('#close-help').addEventListener('click',()=>dialog.close());document.querySelector('#help-done').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
window.addEventListener('keydown',e=>{if(e.target.matches('input,textarea,button')||dialog.open)return;if(e.code==='Space'){e.preventDefault();togglePause();}if(e.key.toLowerCase()==='h'){stopTour();flyTo(null);}});
controls.addEventListener('start',()=>{transition=null;stopTour();});
const navigationBound=new THREE.Vector3();
controls.addEventListener('change',()=>{navigationBound.copy(controls.target);controls.target.x=THREE.MathUtils.clamp(controls.target.x,-14,14);controls.target.z=THREE.MathUtils.clamp(controls.target.z,-14,14);controls.target.y=THREE.MathUtils.clamp(controls.target.y,-1,8);camera.position.add(controls.target.clone().sub(navigationBound));});

// Clickable landmarks have simple invisible hit boxes, separate from the baked art.
const hitboxes=[];const hitMat=new THREE.MeshBasicMaterial({visible:false});
for(const [name,p] of Object.entries(places)){const size=name==='pavilion'?V(5.4,8.5,5):name==='tea'?V(4.5,4.4,4.5):name==='blossom'?V(4,3,4):V(4,.1,1.8);const o=mesh(new THREE.BoxGeometry(size.x,size.y,size.z),hitMat,scene,p.target.x,name==='pavilion'?4.8:p.target.y+1,p.target.z);o.name='Landmark: '+name;o.userData.place=name;hitboxes.push(o);}
const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2(),pointerDown=new THREE.Vector2();
let hovered=null;
function updatePointer(e){const r=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);raycaster.setFromCamera(pointer,camera);}
renderer.domElement.addEventListener('pointerdown',e=>pointerDown.set(e.clientX,e.clientY));
renderer.domElement.addEventListener('pointermove',e=>{if(e.buttons)return;updatePointer(e);const hits=raycaster.intersectObjects(hitboxes);hovered=hits[0]?.object.userData.place??null;renderer.domElement.style.cursor=hovered?'pointer':'grab';});
renderer.domElement.addEventListener('pointerleave',()=>{hovered=null;});
renderer.domElement.addEventListener('pointerup',e=>{
 if(e.button!==0||pointerDown.distanceTo(V(e.clientX,e.clientY,0))>5)return;
 updatePointer(e);const h=raycaster.intersectObjects(hitboxes)[0];
 if(h&&h.object.userData.place!=='pond'){stopTour();flyTo(h.object.userData.place);return;}
 const hit=raycaster.intersectObject(water)[0];if(hit){const p=hit.point;if(!lands.some(poly=>inside(p.x,p.z,poly))&&Math.hypot(p.x,p.z)<13.5){food={x:p.x,z:p.z,until:time+13};feedCount++;ripple(p.x,p.z,true);showToast(pick(['A little kindness makes ripples.','The koi heard you. Here they come.','A tiny feast, a very happy pond.']));}}
});
function resize(){const w=innerWidth,h=innerHeight,mobile=w<700;const vertical=mobile?36/Math.max(.42,w/h):29;camera.left=-vertical*w/h/2;camera.right=vertical*w/h/2;camera.top=vertical/2;camera.bottom=-vertical/2;camera.setViewOffset(w,h,mobile?0:-w*.095,mobile?-h*.08:-h*.015,w,h);camera.updateProjectionMatrix();renderer.setSize(w,h);renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));}
window.addEventListener('resize',resize);resize();

const label=document.querySelector('#landmark-label'),projected=V();
let rippleTick=0,frame=0;
function animate(stamp){
 requestAnimationFrame(animate);
 const elapsed=Math.min((stamp-lastStamp)/1000||0,.5),dt=Math.min(elapsed,.08);lastStamp=stamp;if(!paused)time+=dt;
 const blend=1-Math.exp(-elapsed*2.3);
 scene.background.lerp(new THREE.Color(moodTarget.bg),blend);scene.fog.color.copy(scene.background);floorMat.color.lerp(new THREE.Color(moodTarget.floor),blend);
 sun.color.lerp(new THREE.Color(moodTarget.sun),blend);sun.intensity=THREE.MathUtils.lerp(sun.intensity,moodTarget.sunIntensity,blend);hemi.intensity=THREE.MathUtils.lerp(hemi.intensity,moodTarget.hemi,blend);fill.intensity=THREE.MathUtils.lerp(fill.intensity,moodTarget.fill,blend);renderer.toneMappingExposure=THREE.MathUtils.lerp(renderer.toneMappingExposure,moodTarget.exposure,blend);
 nightness=THREE.MathUtils.lerp(nightness,moodTarget.night,blend);waterUniforms.night.value=nightness;waterUniforms.deep.value.lerp(new THREE.Color(moodTarget.water),blend);waterUniforms.light.value.lerp(new THREE.Color(moodTarget.waterLight),blend);waterUniforms.time.value=time;
 m.lanternRed.emissiveIntensity=.2+nightness*2.5;m.lantern.emissiveIntensity=.3+nightness*2;lanternLights.forEach(l=>l.intensity=nightness*8);fireflyMat.opacity=nightness*.9;cloudMat.opacity=.55-nightness*.32;
 if(transition){const t=Math.min(1,(stamp-transition.start)/transition.duration),s=t*t*(3-2*t);controls.target.lerpVectors(transition.fromTarget,transition.toTarget,s);camera.position.lerpVectors(transition.fromPos,transition.toPos,s);camera.zoom=THREE.MathUtils.lerp(transition.fromZoom,transition.toZoom,s);camera.updateProjectionMatrix();if(t===1)transition=null;}
 if(touring&&!paused){tourTime+=dt;if(tourTime>8){tourTime=0;tourIndex++;if(tourIndex>4){stopTour();flyTo(null);}else flyTo([null,'pond','tea','blossom',null][tourIndex],false);}if(!transition){const rel=camera.position.clone().sub(controls.target);rel.applyAxisAngle(V(0,1,0),dt*.025);camera.position.copy(controls.target).add(rel);}}
 controls.update();
 document.body.classList.toggle('focused',camera.zoom>1.28);
 for(const t of trees){t.crown.rotation.z=Math.sin(time*.65+t.phase)*.013;t.crown.rotation.y=t.rot+Math.sin(time*.31+t.phase)*.012;}
 for(const l of lilies)l.g.position.y=.12+Math.sin(time*.8+l.phase)*.018;
 for(const p of people){
  if(p.kind==='walk'){let t=(time*p.speed+p.offset)%2;if(t>1)t=2-t;const pos=p.curve.getPointAt(t),tan=p.curve.getTangentAt(t);p.g.position.copy(pos);p.g.position.y+=Math.sin(time*6+p.phase)*.012;p.g.rotation.y=Math.atan2(tan.x,tan.z)+(((time*p.speed+p.offset)%2)>1?Math.PI:0);p.legs.forEach((l,i)=>l.rotation.x=Math.sin(time*5.5+p.phase+i*Math.PI)*.4);p.arms.forEach((a,i)=>a.rotation.x=Math.sin(time*5.5+p.phase-i*Math.PI)*.3);}
  else if(p.kind==='tea'){p.arms[0].rotation.x=-.8-Math.sin(time*.7+p.offset)*.4;p.g.rotation.z=Math.sin(time*.5+p.phase)*.012;}
  else if(p.kind==='form'){p.arms[0].rotation.z=.7+Math.sin(time*.6)*.6;p.arms[1].rotation.z=-.7-Math.cos(time*.6)*.6;p.arms[0].rotation.x=Math.sin(time*.6)*.5;p.body.rotation.y=Math.sin(time*.6)*.15;}
  else if(p.kind==='fish')p.arms[0].rotation.x=-1+Math.sin(time*.8)*.08;
  else if(p.kind==='read')p.g.rotation.x=Math.sin(time*.6)*.02;
 }
 for(const b of boats){const t=(time*b.speed+b.offset)%1,pos=boatRoute.getPointAt(t),tan=boatRoute.getTangentAt(t);b.g.position.copy(pos);b.g.position.y=.17+Math.sin(time*1.4+b.offset*10)*.025;b.g.rotation.y=Math.atan2(tan.x,tan.z);b.g.rotation.z=Math.sin(time*1.1+b.offset)*.015;b.paddle.rotation.z=Math.sin(time*1.7)*.35;b.paddle.rotation.y=Math.cos(time*1.7)*.3;b.rower.arms[0].rotation.x=-.6+Math.sin(time*1.7)*.3;}
 if(food&&time>food.until)food=null;
 for(const k of koi){
  const a=time*k.speed+k.phase,cx=food?food.x:-.9,cz=food?food.z:3.5,r=food?.5:k.radius;const tx=cx+Math.sin(a)*r,tz=cz+Math.cos(a)*r*.48;
  if(frame===0)k.g.position.set(tx,.11,tz);
  const old=k.g.position.clone();const ease=paused?0:1-Math.exp(-dt*.9);k.g.position.x=THREE.MathUtils.lerp(k.g.position.x,tx,ease);k.g.position.z=THREE.MathUtils.lerp(k.g.position.z,tz,ease);
  if(old.distanceToSquared(k.g.position)>.00000001)k.g.rotation.y=Math.atan2(k.g.position.x-old.x,k.g.position.z-old.z);
  k.tail.rotation.y=Math.sin(time*7+k.phase)*.5;
 }
 if(!paused){rippleTick+=dt;if(rippleTick>1.3){rippleTick=0;const b=boats[Math.floor(time)%boats.length];ripple(b.g.position.x,b.g.position.z);if(food)ripple(food.x,food.z);}}
 for(let i=ripples.length-1;i>=0;i--){const r=ripples[i];if(!paused)r.age+=dt;const s=.15+r.age*(r.big?.65:.25);r.o.scale.setScalar(s);r.o.material.opacity=Math.max(0,.3-r.age*.085);if(r.age>3.5){scene.remove(r.o);animated.remove(r.o);r.o.geometry.dispose();r.o.material.dispose();ripples.splice(i,1);}}
 for(let i=0;i<petalOrigins.length;i++){const p=petalOrigins[i];petalPositions[i*3]=p.x+Math.sin(time*.14+p.phase)*1.3;petalPositions[i*3+1]=((p.y-time*p.speed)%8+8)%8+.5;petalPositions[i*3+2]=p.z+Math.cos(time*.2+p.phase)*.6;}petalGeo.attributes.position.needsUpdate=true;
 for(let i=0;i<fireflies.length;i++){const f=fireflies[i];fireflyPositions[i*3]=f.x+Math.sin(time*.6+f.phase)*.45;fireflyPositions[i*3+1]=f.y+Math.sin(time*.8+f.phase)*.35;fireflyPositions[i*3+2]=f.z+Math.cos(time*.5+f.phase)*.45;}fireflyGeo.attributes.position.needsUpdate=true;
 for(const c of clouds)c.g.position.x=c.x+Math.sin(time*.045+c.phase)*2;
 if(hovered&&!transition){const p=places[hovered];projected.copy(p.target).add(V(0,hovered==='pavilion'?5:2.5,0)).project(camera);label.hidden=false;label.style.left=`${(projected.x*.5+.5)*innerWidth}px`;label.style.top=`${(-projected.y*.5+.5)*innerHeight}px`;document.querySelector('#landmark-name').textContent=p.title;}else label.hidden=true;
 renderer.render(scene,camera);frame++;
}
if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)togglePause();
renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();showToast('The garden is resting. Refresh to return to it.');});
requestAnimationFrame(animate);
// A small, read-only diagnostic surface for local validation and curious visitors.
window.__garden={get state(){return{ready:true,mood:moodName,paused,time,boats:boats.map(b=>({x:b.g.position.x,z:b.g.position.z})),people:people.length,koi:koi.length,feeds:feedCount,place:currentPlace,touring,drawCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles,zoom:camera.zoom,webgl:renderer.capabilities.isWebGL2};},camera,scene,renderer};
setTimeout(()=>{document.querySelector('#loading').classList.add('loaded');setTimeout(()=>document.querySelector('#loading').remove(),1000);},650);
