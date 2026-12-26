import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import './style.css';

const canvas=document.querySelector('#world');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false});
renderer.setPixelRatio(Math.min(devicePixelRatio,2)); renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace; renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.12;
const scene=new THREE.Scene(); scene.background=new THREE.Color('#e7e8da'); scene.fog=new THREE.Fog('#e7e8da',25,50);
const camera=new THREE.PerspectiveCamera(innerWidth/innerHeight<.8?64:35,innerWidth/innerHeight,.1,100); const initialScale=innerWidth/innerHeight<.8?1.25:1; camera.position.set(13*initialScale,11*initialScale,16*initialScale);
const controls=new OrbitControls(camera,canvas); controls.target.set(-.9,.7,0); controls.enableDamping=true; controls.dampingFactor=.055; controls.minDistance=9; controls.maxDistance=36; controls.maxPolarAngle=Math.PI/2.05; controls.minPolarAngle=.35; controls.update();
const hemi=new THREE.HemisphereLight('#fff4dc','#8da997',2.05); scene.add(hemi);
const sun=new THREE.DirectionalLight('#fff3d6',3.1); sun.position.set(-7,15,9); sun.castShadow=true; sun.shadow.mapSize.set(2048,2048); sun.shadow.camera.left=-12;sun.shadow.camera.right=12;sun.shadow.camera.top=12;sun.shadow.camera.bottom=-12;sun.shadow.normalBias=.04; scene.add(sun);
const fill=new THREE.DirectionalLight('#c7e5dd',.7);fill.position.set(10,6,-8);scene.add(fill);
const mat=(c,extra={})=>new THREE.MeshStandardMaterial({color:c,roughness:.85,...extra});
const M={grass:mat('#9cad79'),grass2:mat('#b6c48a'),edge:mat('#a6ac80'),earth:mat('#827964'),dark:mat('#435d52'),wood:mat('#713b2c'),wood2:mat('#a65a3d'),gold:mat('#d0ad69',{metalness:.25}),cream:mat('#e5d8b9'),roof:mat('#465c55'),roofEdge:mat('#334b44'),stone:mat('#bcbba5'),rock:mat('#a4aa9a'),water:mat('#79b7ad',{roughness:.3,metalness:.08}),red:mat('#b64d3b'),pink:mat('#e5a9a3'),leaf:mat('#6f916c'),leaf2:mat('#91ab7b'),leaf3:mat('#b4bd87'),lantern:mat('#efb76d',{emissive:'#d67832',emissiveIntensity:.3}),white:mat('#f3ecdc')};
const world=new THREE.Group();scene.add(world);
function mesh(g,m,parent=world){const o=new THREE.Mesh(g,m);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
function box(w,h,d,m,x=0,y=0,z=0,parent=world){const o=mesh(new THREE.BoxGeometry(w,h,d),m,parent);o.position.set(x,y,z);return o}
function cyl(rt,rb,h,m,x=0,y=0,z=0,parent=world,seg=12){const o=mesh(new THREE.CylinderGeometry(rt,rb,h,seg),m,parent);o.position.set(x,y,z);return o}
function sphere(r,m,x,y,z,parent=world,scale=[1,1,1],detail=1){const o=mesh(new THREE.IcosahedronGeometry(r,detail),m,parent);o.position.set(x,y,z);o.scale.set(...scale);return o}
function beam(a,b,r,m,parent=world,seg=8){const v=new THREE.Vector3().subVectors(b,a);const o=cyl(r,r,v.length(),m,0,0,0,parent,seg);o.position.copy(a).add(b).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());return o}
function curveTube(points,r,m,parent=world){return mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))),32,r,6,false),m,parent)}
let seed=34;function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}function between(a,b){return a+(b-a)*rand()}
// The layered, hand-cut plinth.
cyl(7.05,7.18,.36,M.earth,0,-.33,0,world,64);cyl(7.05,7.05,.1,M.gold,0,-.14,0,world,64);cyl(7,7.05,.22,M.edge,0,-.03,0,world,64);cyl(6.97,6.97,.075,M.grass,0,.11,0,world,64);
// A dark wooden foot and a thin gilt line give the diorama a collected-object quality.
cyl(7.18,7.12,.12,M.wood,0,-.57,0,world,64);cyl(7.13,7.13,.035,M.gold,0,-.49,0,world,64);
for(let i=0;i<48;i++){let a=i*Math.PI*2/48;cyl(.025,.025,.045,M.gold,7.04*Math.cos(a),-.07,7.04*Math.sin(a),world,6)}
// Pond with an organic outline.
const pondShape=new THREE.Shape();const outline=[];for(let i=0;i<=40;i++){let a=i/40*Math.PI*2;let rr=1+.055*Math.sin(a*3)+.03*Math.cos(a*5);outline.push(new THREE.Vector2(.35+4.35*Math.cos(a)*rr,.3+1.55*Math.sin(a)*rr))}pondShape.moveTo(outline[0].x,outline[0].y);for(let i=1;i<outline.length;i++)pondShape.lineTo(outline[i].x,outline[i].y);
let pond=mesh(new THREE.ShapeGeometry(pondShape),M.water);pond.rotation.x=-Math.PI/2;pond.position.y=.158;pond.receiveShadow=true;
for(let i=0;i<95;i++){const a=i/95*Math.PI*2;const rr=1+.055*Math.sin(a*3)+.03*Math.cos(a*5);const x=.35+4.4*Math.cos(a)*rr,z=.3-1.6*Math.sin(a)*rr;let s=sphere(between(.08,.19),i%3?M.stone:M.rock,x,.18,z,world,[1,.42,.8],0);s.rotation.y=rand()*4}
// Water rings and reeds.
const ripples=[];for(let i=0;i<14;i++){let x=between(-3.6,4),z=between(-.7,1.3);const ring=mesh(new THREE.RingGeometry(.09,.103,32),mat('#d1e6d6',{transparent:true,opacity:.5,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.set(x,.176,z);ripples.push({ring,phase:rand()*8})}
function reed(x,z){let g=new THREE.Group();g.position.set(x,.18,z);world.add(g);for(let j=0;j<5;j++){let xx=between(-.13,.13),zz=between(-.1,.1),h=between(.27,.6);beam(new THREE.Vector3(xx,0,zz),new THREE.Vector3(xx*1.5,h,zz*1.5),.012,M.leaf,g,5);if(j%2)cyl(.035,.035,.12,M.wood,xx*1.5,h,zz*1.5,g,6)}}
[[-3.8,-.5],[-3.3,1.2],[3.7,-.4],[3.4,1.6],[-2.5,-1.2],[4.25,.8]].forEach(p=>reed(...p));
// Roofs: an individually curved tiled surface, with lifted corners and ridge ornaments.
function roof(parent,w,d,y,color=M.roof){const group=new THREE.Group();group.position.y=y;parent.add(group);const n=16,verts=[],idx=[];for(let side=0;side<4;side++){let pts=[];for(let j=0;j<=n;j++){let t=j/n;for(let i=0;i<=n;i++){let u=i/n*2-1;let x,z;if(side===0){x=u*w/2*t;z=-d/2*t}else if(side===1){x=u*w/2*t;z=d/2*t}else if(side===2){x=-w/2*t;z=u*d/2*t}else{x=w/2*t;z=u*d/2*t}let yy=.75*(1-t)+.20*Math.pow(Math.abs(u),3)*Math.pow(t,3)-.10*Math.sin(t*Math.PI);pts.push([x,yy,z]);verts.push(x,yy,z)} }let base=side*(n+1)*(n+1);for(let j=0;j<n;j++)for(let i=0;i<n;i++){let k=base+j*(n+1)+i;idx.push(k,k+1,k+n+1,k+1,k+n+2,k+n+1)}
// Fine raised tile seams follow the slope.
for(let i=1;i<n;i+=2){let ps=[];for(let j=2;j<=n;j+=2)ps.push(pts[j*(n+1)+i].map((v,k)=>v+(k===1?.012:0)));curveTube(ps,.009,M.roofEdge,group)}
}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));geo.setIndex(idx);geo.computeVertexNormals();mesh(geo,color,group).material.side=THREE.DoubleSide;
for(let side of [-1,1]){curveTube([[-w/2,.2,side*d/2],[-w*.28,.03,side*d/2],[0,0,side*d/2],[w*.28,.03,side*d/2],[w/2,.2,side*d/2]],.045,M.roofEdge,group);curveTube([[side*w/2,.2,-d/2],[side*w/2,.03,-d*.25],[side*w/2,0,0],[side*w/2,.03,d*.25],[side*w/2,.2,d/2]],.045,M.roofEdge,group)}
sphere(.09,M.gold,0,.8,0,group,[1,1.4,1],0);return group}
function lantern(x,y,z,parent=world,scale=1){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(scale);parent.add(g);beam(new THREE.Vector3(0,.22,0),new THREE.Vector3(0,.1,0),.012,M.wood,g);let body=sphere(.14,M.lantern,0,0,0,g,[.82,1.18,.82],2);cyl(.085,.085,.025,M.wood,0,.14,0,g);cyl(.07,.07,.025,M.wood,0,-.14,0,g);beam(new THREE.Vector3(0,-.15,0),new THREE.Vector3(0,-.25,0),.01,M.red,g);return body}
function pavilion(x,z,s=1,rot=0){let g=new THREE.Group();g.position.set(x,.16,z);g.rotation.y=rot;g.scale.setScalar(s);world.add(g);
box(2.7,.19,2.3,M.stone,0,.1,0,g);box(2.48,.12,2.08,M.cream,0,.25,0,g);box(2.25,.10,1.9,M.wood,0,.34,0,g);
for(let xx of [-.94,.94])for(let zz of [-.75,.75]){cyl(.065,.075,1.55,M.wood,xx,1.15,zz,g);cyl(.105,.105,.06,M.gold,xx,.42,zz,g);cyl(.105,.105,.06,M.gold,xx,1.88,zz,g)}
for(let zz of [-.75,.75]){box(2,.12,.12,M.wood,0,1.84,zz,g);box(2,.06,.08,M.gold,0,1.73,zz,g);for(let xx of [-.65,-.33,0,.33,.65])box(.035,.42,.035,M.wood,xx,.66,zz,g);box(1.9,.055,.06,M.wood,0,.89,zz,g)}
for(let xx of [-.94,.94]){box(.12,.12,1.6,M.wood,xx,1.84,0,g);box(.06,.055,1.45,M.wood,xx,.89,0,g)}
roof(g,3.05,2.7,1.9);box(1.65,.12,1.35,M.wood,0,2.55,0,g);for(let xx of [-.58,.58])for(let zz of [-.45,.45])cyl(.045,.05,.45,M.wood,xx,2.8,zz,g);roof(g,2.15,1.85,3.02);lantern(-.7,1.52,.77,g,.75);lantern(.7,1.52,.77,g,.75);
// Low table and teacups visible through the open pavilion.
box(.7,.07,.45,M.wood2,0,.65,0,g);for(let xx of [-.27,.27])for(let zz of [-.15,.15])box(.04,.27,.04,M.wood,xx,.5,zz,g);cyl(.055,.04,.08,M.cream,-.15,.72,0,g,8);cyl(.055,.04,.08,M.cream,.15,.72,0,g,8);return g}
pavilion(-2.65,-2.65,1.08,-.1);pavilion(3.45,2.65,.68,.22);
// Stepping stone paths and garden paving.
function stepping(points){for(let i=0;i<points.length-1;i++){let a=new THREE.Vector3(...points[i]),b=new THREE.Vector3(...points[i+1]);let len=a.distanceTo(b),n=Math.ceil(len/.38);for(let j=0;j<n;j++){let p=a.clone().lerp(b,j/n);let o=box(.29,.035,.25,M.stone,p.x,.19,p.z);o.rotation.y=between(-.35,.35)}}}
stepping([[-2.5,0,-1.4],[-1.6,0,-1.15],[-.3,0,-1.3],[.6,0,-1.4]]);stepping([[.6,0,1.9],[1.45,0,2.25],[2.3,0,2.35],[3.2,0,2.1]]);stepping([[-4.5,0,-2.8],[-4.9,0,-1.8],[-4.6,0,-.6]]);
// Moon bridge crossing the pond, with individual steps and continuous rails.
const bridge=new THREE.Group();bridge.position.set(.55,.18,.28);world.add(bridge);const bridgeY=z=>.18+.72*Math.max(0,1-(z/1.83)**2);for(let i=0;i<25;i++){let z=-1.75+i*3.5/24;let plank=box(1.08,.09,.155,M.wood2,0,bridgeY(z),z,bridge);plank.rotation.x=Math.atan(-1.44*z/(1.83*1.83));}
for(let side of [-1,1]){let rail=[];for(let i=0;i<=16;i++){let z=-1.8+i*3.6/16;rail.push([side*.57,bridgeY(z)+.42,z]);if(i%4===0)beam(new THREE.Vector3(side*.57,bridgeY(z),z),new THREE.Vector3(side*.57,bridgeY(z)+.44,z),.035,M.wood,bridge)}curveTube(rail,.035,M.wood,bridge);let lower=rail.map(([x,y,z])=>[x,y-.23,z]);curveTube(lower,.018,M.gold,bridge)}
// Sculpted bonsai pines, blossom trees, and loose ground cover.
const swayers=[];
function tree(x,z,scale=1,blossom=false){let g=new THREE.Group();g.position.set(x,.16,z);g.scale.setScalar(scale);world.add(g);let trunk=[[0,0,0],[.05,.5,0],[-.1,1.05,.05],[.1,1.55,.03]];curveTube(trunk,.095,M.wood,g);let tops=[[-.55,1.25,.05],[.48,1.55,.1],[-.18,1.9,-.05],[.35,1.95,-.2]];tops.forEach((p,i)=>{beam(new THREE.Vector3(0,.65+i*.16,0),new THREE.Vector3(...p),.035,M.wood,g);let foliage=new THREE.Group();foliage.position.set(...p);g.add(foliage);for(let k=0;k<5;k++)sphere(between(.22,.37),blossom?(k%3?M.pink:M.white):[M.leaf,M.leaf2,M.leaf3][k%3],between(-.24,.24),between(-.03,.12),between(-.2,.2),foliage,[1.15,.63,1],1);swayers.push({g:foliage,phase:rand()*6})});return g}
tree(-5.15,-3.2,1.1);tree(-5.25,1.95,.95,true);tree(-3.7,3.9,1.05);tree(2,-4.55,.9,true);tree(5.2,-2.35,1.05);tree(5.45,3.2,.85,true);tree(-.3,5.1,.75);tree(3.3,4.75,.75);
function bamboo(x,z){let g=new THREE.Group();g.position.set(x,.16,z);world.add(g);for(let i=0;i<7;i++){let xx=between(-.22,.22),zz=between(-.22,.22),h=between(1.1,2.1);cyl(.025,.035,h,M.leaf,xx,h/2,zz,g,7);for(let y=.25;y<h;y+=.3)cyl(.037,.037,.025,M.dark,xx,y,zz,g,7);for(let j=0;j<4;j++){let a=rand()*6.28,y=between(.65,h);let leaf=sphere(.19,M.leaf2,xx+Math.cos(a)*.14,y,zz+Math.sin(a)*.14,g,[1.3,.12,.32],0);leaf.rotation.y=-a;leaf.rotation.z=.3}}swayers.push({g,phase:rand()*6})}
bamboo(-5.85,.1);bamboo(5.75,.3);bamboo(1.1,-5.45);bamboo(-2.2,5.6);
for(let i=0;i<90;i++){let a=rand()*6.28,r=between(4.5,6.7),x=Math.cos(a)*r,z=Math.sin(a)*r;if((x<-1&&z<-1)||(x>2&&z>1))continue;let m=i%3?M.leaf2:M.grass2;sphere(between(.08,.21),m,x,.2,z,world,[1,.45,1],0)}
// Rock garden, stone lanterns, and flowering plants.
function rock(x,z,s=1){let o=sphere(s,M.rock,x,.18+s*.38,z,world,[1,.7,.8],0);o.rotation.set(rand(),rand(),rand());sphere(s*.5,M.grass2,x-s*.55,.2,z+s*.3,world,[1,.2,.8],0)}
[[-4.5,3.1,.48],[-4.1,3.5,.3],[4.7,-4,.48],[4.2,-4.2,.28],[-.2,-5.5,.3],[5.8,1.5,.3]].forEach(p=>rock(...p));
function stoneLantern(x,z){let g=new THREE.Group();g.position.set(x,.18,z);world.add(g);box(.36,.08,.36,M.stone,0,.04,0,g);cyl(.09,.13,.45,M.stone,0,.3,0,g,8);box(.31,.25,.31,M.cream,0,.63,0,g);box(.34,.04,.34,M.stone,0,.77,0,g);let r=mesh(new THREE.ConeGeometry(.31,.18,4),M.stone,g);r.rotation.y=Math.PI/4;r.position.y=.87;sphere(.045,M.stone,0,1,0,g)}
stoneLantern(-1.15,-1.55);stoneLantern(1.75,2.25);stoneLantern(-4.35,-1.5);stoneLantern(4.65,1.4);
for(let i=0;i<35;i++){let a=rand()*6.28,r=between(5,6.5),x=Math.cos(a)*r,z=Math.sin(a)*r;let stem=between(.08,.2);beam(new THREE.Vector3(x,.18,z),new THREE.Vector3(x,.18+stem,z),.009,M.leaf);sphere(.045,i%2?M.pink:M.cream,x,.18+stem,z,world,[1,.5,1],0)}
// Small boats travel on looping paths. Each has a boatman and a warm lantern.
const boats=[];function boat(phase,scale=1){let g=new THREE.Group();world.add(g);g.scale.setScalar(scale);let hull=mesh(new THREE.SphereGeometry(.5,16,8,0,Math.PI*2,0,Math.PI/2),M.wood,g);hull.scale.set(1.35,.38,.5);hull.rotation.z=Math.PI;hull.position.y=.24;box(.75,.035,.31,M.wood2,0,.25,0,g);for(let i=-2;i<=2;i++)box(.02,.04,.3,M.gold,i*.12,.28,0,g);beam(new THREE.Vector3(-.15,.3,0),new THREE.Vector3(-.15,.92,0),.025,M.wood,g);let canopy=mesh(new THREE.CylinderGeometry(.35,.35,.65,12,1,true,0,Math.PI),M.cream,g);canopy.rotation.z=Math.PI/2;canopy.position.set(-.18,.75,0);let head=sphere(.09,M.cream,.36,.55,0,g,[1,1,1],1);cyl(.14,.04,.08,M.wood2,.36,.67,0,g,10);lantern(-.48,.54,0,g,.45);boats.push({g,phase})}
boat(0,.82);boat(Math.PI, .65);
// Tiny inhabitants stroll, wave and meet along the paths.
const people=[];function person(x,z,robe,phase,range=0){let g=new THREE.Group();g.position.set(x,.2,z);world.add(g);let body=cyl(.085,.13,.32,robe,0,.3,0,g,8);sphere(.085,M.cream,0,.55,0,g,[1,1,1],1);cyl(.12,.035,.07,M.dark,0,.65,0,g,10);let arm1=beam(new THREE.Vector3(-.07,.4,0),new THREE.Vector3(-.16,.23,0),.025,robe,g);let arm2=beam(new THREE.Vector3(.07,.4,0),new THREE.Vector3(.16,.23,0),.025,robe,g);let l1=box(.05,.15,.06,M.dark,-.05,.08,0,g),l2=box(.05,.15,.06,M.dark,.05,.08,0,g);people.push({g,x,z,phase,range,l1,l2,arm1,arm2})}
const robes=[mat('#b55848'),mat('#d4bd83'),mat('#668d84'),mat('#d9a7a1'),mat('#6a7583')];person(-1.7,-1.35,robes[0],0,.35);person(1.6,2.15,robes[2],2,.4);person(-4.7,-1.9,robes[1],1,.25);person(3.1,2.05,robes[3],3,.15);person(-3.1,3.8,robes[4],4,.3);person(.55,-1.7,robes[1],5,.12);
// Koi, lotus leaves, and petals animate just above the water surface.
const fish=[];for(let i=0;i<7;i++){let g=new THREE.Group();world.add(g);sphere(.12,i%2?M.white:M.red,0,0,0,g,[1.4,.25,.48],1);let tail=mesh(new THREE.ConeGeometry(.07,.17,3),i%2?M.red:M.white,g);tail.rotation.z=-Math.PI/2;tail.position.x=-.18;fish.push({g,phase:i*1.7,x:between(-3.2,3.2),z:between(-.65,1.1)})}
for(let i=0;i<13;i++){let x=between(-3.4,3.8),z=between(-.8,1.3);if(Math.abs(x-.55)<.7)continue;let leaf=cyl(.12,.12,.01,M.leaf,x,.19,z,world,12);if(i%3===0){sphere(.075,M.pink,x,.22,z,world,[1,.55,1],1)}}
const petals=[];for(let i=0;i<32;i++){let p=mesh(new THREE.SphereGeometry(.035,6,4),i%2?M.pink:M.cream);p.scale.set(1,.35,.65);petals.push({p,x:between(-6,6),z:between(-5,5),y:between(.5,4),phase:rand()*6})}
// Ground plane catches the soft shadow of the miniature.
const ground=mesh(new THREE.PlaneGeometry(200,200),mat('#e7e8da'));ground.rotation.x=-Math.PI/2;ground.position.y=-.66;ground.receiveShadow=true;ground.castShadow=false;
const moods={day:{bg:'#e7e8da',sun:'#fff3d6',int:3.1,hemi:2.05,exp:1.12},golden:{bg:'#e8d8c1',sun:'#ffbb79',int:3.2,hemi:1.5,exp:1.05},night:{bg:'#263d41',sun:'#9fbfc7',int:1.15,hemi:.65,exp:.95}};let mood='day';function setMood(name){mood=name;let m=moods[name];scene.background.set(m.bg);scene.fog.color.set(m.bg);ground.material.color.set(m.bg);sun.color.set(m.sun);sun.intensity=m.int;hemi.intensity=m.hemi;renderer.toneMappingExposure=m.exp;M.lantern.emissiveIntensity=name==='night'?1.8:.3;document.querySelectorAll('[data-mood]').forEach(b=>b.classList.toggle('active',b.dataset.mood===name))}document.querySelectorAll('[data-mood]').forEach(b=>b.addEventListener('click',()=>setMood(b.dataset.mood)));
document.querySelector('#reset').addEventListener('click',()=>{const s=innerWidth/innerHeight<.8?1.25:1;camera.position.set(13*s,11*s,16*s);controls.target.set(-.9,.7,0);controls.update()});
// Gentle synthesized ambience, created only after an explicit click.
let audioCtx,oscillators=[];document.querySelector('#sound').addEventListener('click',async e=>{if(!audioCtx){audioCtx=new AudioContext();let master=audioCtx.createGain();master.gain.value=.025;master.connect(audioCtx.destination);[130.81,196,261.63].forEach((f,i)=>{let o=audioCtx.createOscillator(),gain=audioCtx.createGain();o.type='sine';o.frequency.value=f;gain.gain.value=i===1?.17:.09;o.connect(gain);gain.connect(master);o.start();oscillators.push(o)});await audioCtx.resume()}else if(audioCtx.state==='running')await audioCtx.suspend();else await audioCtx.resume();e.currentTarget.querySelector('span').textContent=audioCtx.state==='running'?'SOUND ON':'SOUND OFF'});
function resize(){camera.aspect=innerWidth/innerHeight;camera.fov=camera.aspect<.8?64:35;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)}addEventListener('resize',resize);
const clock=new THREE.Clock();function animate(){let t=clock.getElapsedTime();controls.update();boats.forEach(({g,phase},i)=>{let a=t*(i?.11:.085)+phase;g.position.set(.35+3.25*Math.cos(a),.17+Math.sin(t*2+phase)*.018,.3+1.02*Math.sin(a));g.rotation.y=-Math.atan2(1.02*Math.cos(a),-3.25*Math.sin(a));g.rotation.z=Math.sin(t*1.7+phase)*.025});people.forEach(p=>{let walk=Math.sin(t*.75+p.phase);p.g.position.x=p.x+walk*p.range;p.g.rotation.y=walk>0?Math.PI/2:-Math.PI/2;p.l1.rotation.z=Math.sin(t*5+p.phase)*.35;p.l2.rotation.z=-p.l1.rotation.z;p.g.position.y=.2+Math.abs(Math.sin(t*5+p.phase))*.015});swayers.forEach(({g,phase})=>g.rotation.z=Math.sin(t*.8+phase)*.035);ripples.forEach(({ring,phase})=>{let q=(t*.28+phase)%2;ring.scale.setScalar(.7+q);ring.material.opacity=.32*(1-q/2)});fish.forEach(({g,phase,x,z})=>{g.position.set(x+Math.sin(t*.35+phase)*.35,.192,z+Math.cos(t*.35+phase)*.15);g.rotation.y=-t*.35-phase});petals.forEach(({p,x,y,z,phase})=>{p.position.set(x+Math.sin(t*.25+phase)*.45, .3+(y+t*.15)%3.8,z+Math.cos(t*.2+phase)*.25);p.rotation.set(t*.5+phase,phase,t*.4)});renderer.render(scene,camera);requestAnimationFrame(animate)}animate();document.querySelector('#loading').classList.add('hide');
