import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import './style.css';

const scene = new THREE.Scene();
scene.background = new THREE.Color('#e7e9dc');
scene.fog = new THREE.Fog('#e7e9dc', 45, 100);
const camera = new THREE.PerspectiveCamera(innerWidth < 600 ? 65 : 35, innerWidth / innerHeight, .1, 200);
camera.position.set(29, 25, 35);
const renderer = new THREE.WebGLRenderer({antialias:true, alpha:false});
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
document.querySelector('#scene').appendChild(renderer.domElement);
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 2, 0);
controls.enableDamping = true;
controls.dampingFactor = .055;
controls.minDistance = 17; controls.maxDistance = 65;
controls.maxPolarAngle = Math.PI / 2.07;
controls.minPolarAngle = .25;
controls.zoomSpeed = .75;
controls.update();

const hemi = new THREE.HemisphereLight(0xfff3d8, 0x789786, 2.1); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffd7a6, 3.1); sun.position.set(-15, 29, 14); sun.castShadow = true;
sun.shadow.mapSize.set(2048,2048); Object.assign(sun.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:80}); sun.shadow.bias=-.00035; scene.add(sun);
const fill = new THREE.DirectionalLight(0xd1e6e3, .9); fill.position.set(15,12,-15); scene.add(fill);
const world = new THREE.Group(); scene.add(world);
let seed=3417; function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296} function pick(a){return a[Math.floor(rand()*a.length)]}
const materials = new Map();
function mat(color, opts={}) {const key=color+JSON.stringify(opts); if(!materials.has(key)) materials.set(key,new THREE.MeshStandardMaterial({color,roughness:.9,...opts}));return materials.get(key)}
const M={cream:mat('#ecdbb7'), pale:mat('#d7c5a6'), dark:mat('#384e46'), roof:mat('#484f47'), wood:mat('#795446'), terra:mat('#b75f45'), red:mat('#ad4030'), coral:mat('#cd7253'), yellow:mat('#e0ad66'), green:mat('#698b69'), tree:mat('#668c6c'), water:mat('#6fa9a1',{roughness:.35,metalness:.08}), road:mat('#72796c'), line:mat('#e8dfc4'), window:mat('#536f69',{roughness:.4}), glow:mat('#ffcb75',{emissive:'#dc8537',emissiveIntensity:.4}), glass:mat('#b2cfbf',{roughness:.3}), ink:mat('#34473e')};
function box(parent,x,y,z,w,h,d,material,cast=true){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=true;parent.add(o);return o}
function cyl(parent,x,y,z,rt,rb,h,material,segments=8){let o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,segments),material);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
function sphere(parent,x,y,z,r,material,scale=[1,1,1]){let o=new THREE.Mesh(new THREE.IcosahedronGeometry(r,1),material);o.position.set(x,y,z);o.scale.set(...scale);o.castShadow=true;parent.add(o);return o}
function beam(parent,a,b,r,material,segments=6){const v1=new THREE.Vector3(...a),v2=new THREE.Vector3(...b),diff=v2.clone().sub(v1);const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,diff.length(),segments),material);o.position.copy(v1.add(v2).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),diff.normalize());o.castShadow=true;parent.add(o);return o}
function labelTexture(text,bg,fg='#fff0cc'){let c=document.createElement('canvas');c.width=512;c.height=128;let ctx=c.getContext('2d');ctx.fillStyle=bg;ctx.fillRect(0,0,512,128);ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 66px serif';ctx.fillText(text,256,68);let t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
function sign(parent,text,x,y,z,w,h,bg='#a74732',rot=0){let m=new THREE.MeshBasicMaterial({map:labelTexture(text,bg),side:THREE.DoubleSide});let p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);p.position.set(x,y,z);p.rotation.y=rot;parent.add(p);return p}
// A beveled, cut-out slice of earth floating on a display plinth.
box(world,0,-.98,0,25,.65,19,mat('#506c5a'));
box(world,0,-.58,0,24.6,.35,18.6,mat('#d1bb92'));
box(world,0,-.38,0,24.3,.1,18.3,mat('#8ca083'));
box(world,0,-.30,4.65,24,.08,8.8,M.water,false);
// Layered terrain: Chongqing is a city of hills, retaining walls, and stairways.
box(world,0,.0,-3.95,24,.6,10.25,mat('#9cad87'));
box(world,0,.65,-5.55,24,.72,7.05,mat('#b1b897'));
box(world,0,1.28,-7.65,24,.55,2.85,mat('#bbc19c'));
box(world,0,.25,1.04,24,.45,.32,mat('#b99976'));
box(world,0,.35,.79,24,.15,.3,M.pale);
for(let x=-11.5;x<12;x+=.75) box(world,x,.47,.97,.035,.22,.1,mat('#f1e1bd'),false);
// Waterfront and hill roads
box(world,0,.34,-.15,24,.08,1.65,M.road);
for(let x=-11.5;x<12;x+=1.15) box(world,x,.39,-.12,.55,.015,.035,M.line,false);
box(world,0,1.05,-4.7,24,.08,1.15,M.road);
for(let x=-11.5;x<12;x+=1.1) box(world,x,1.1,-4.7,.52,.015,.03,M.line,false);
// Retaining walls and steps
for(let x=-11.8;x<12;x+=1.2){box(world,x,.77,-3.7,1.12,.62,.08,mat(pick(['#a99c7c','#b8a688','#b1a487'])),false)}
function stairs(x,z,count=8){for(let i=0;i<count;i++)box(world,x,.39+i*.095,z-i*.22,1.1,.12,.25,mat(i%2?'#d8c8a6':'#c7b596'))}
stairs(-8.1,-1.1);stairs(3.8,-1.1);stairs(9.7,-5.2,6);
// Trees, shrubs, and little roadside lamps.
const trees=[];
function tree(x,y,z,s=1){let g=new THREE.Group();g.position.set(x,y,z);world.add(g);cyl(g,0,.38*s,0,.055*s,.075*s,.76*s,M.wood,7);let crown=new THREE.Group();crown.position.y=.83*s;g.add(crown);sphere(crown,0,0,0,.37*s,mat(pick(['#658d69','#789c72','#8aa477','#5f8464'])),[1,.95,1]);sphere(crown,.25*s,.02*s,.03*s,.26*s,M.tree);sphere(crown,-.19*s,.12*s,.02*s,.28*s,mat('#83a77a'));trees.push({crown,phase:rand()*6});}
for(let x=-11.5;x<12;x+=1.7){if(Math.abs(x-3.8)>.9&&Math.abs(x+8.1)>.9)tree(x,.39,.5,.65+rand()*.2)}
for(let i=0;i<32;i++){let x=-11.6+rand()*23,z=-8.9+rand()*1.2;tree(x,1.55,z,.65+rand()*.35)}
function lamp(x,y,z){cyl(world,x,y+.42,z,.025,.035,.84,M.dark,6);box(world,x,y+.86,z,.15,.12,.15,M.glow);box(world,x,y+.95,z,.2,.045,.2,M.dark)}
for(let x=-10;x<12;x+=3)lamp(x,.4,.66);
// Architecture helpers.
function roof(parent,x,y,z,w,d,color=M.roof){box(parent,x,y,z,w+.25,.16,d+.25,color);for(let i=-1;i<=1;i+=2){let e=box(parent,x,y+.08,z+i*(d/2+.1),w+.38,.07,.07,color);e.rotation.z=i*.015} }
function windows(parent,x,y,z,w,h,d,cols,rows,lit=.3){for(let r=0;r<rows;r++){for(let c=0;c<cols;c++){let wx=x-w/2+(c+.5)*w/cols, wy=y-h/2+(r+.5)*h/rows;box(parent,wx,wy,z+d/2+.016,Math.min(.23,w/cols*.56),Math.min(.27,h/rows*.55),.035,rand()<lit?M.glow:M.window,false);if(rand()<.18)box(parent,wx,wy-.18,z+d/2+.04,.28,.035,.09,M.cream,false)}}}
function block(x,z,w,d,h,base,color){let g=new THREE.Group();g.position.set(x,base,z);world.add(g);box(g,0,h/2,0,w,h,d,mat(color));roof(g,0,h+.07,0,w,d);windows(g,0,h/2,0,w,h,d,Math.max(2,Math.floor(w/.45)),Math.max(2,Math.floor(h/.53)),.34);for(let i=-1;i<=1;i+=2)box(g,i*(w/2-.07),h/2,d/2+.03,.1,h,.08,mat('#d2c3a5'));if(rand()<.6){box(g,0,h+.21,0,w*.45,.17,d*.5,M.pale);cyl(g,w*.22,h+.36,0,.13,.13,.25,M.dark)}return g}
// Dense, warm mountain neighborhoods with many individual silhouettes.
const colors=['#dfc5a0','#d0b18e','#e9d7b5','#c69b7c','#d8c5a9','#e4cbaa'];
const blocks=[[-10.5,-2.35,2.1,1.5,2.7],[-6.5,-2.4,2.15,1.65,3.4],[-3.8,-2.45,2.2,1.55,2.7],[-1.1,-2.5,2.1,1.55,3.7],[1.65,-2.4,2.1,1.5,2.7],[6.3,-2.4,2.6,1.6,2.9],[9.6,-2.4,2.1,1.5,3.5],[-10.4,-6.2,2.4,1.8,4.2],[-7.5,-6.4,2.2,1.7,3.8],[-4.7,-6.2,2.5,1.8,4.7],[-1.4,-6.2,2.6,1.7,4.3],[2,-6.25,2.4,1.7,5.2],[5,-6.35,2.35,1.8,4.1],[8,-6.25,2.5,1.8,5.3],[10.8,-6.3,1.8,1.7,3.8]];
blocks.forEach((b,i)=>block(...b, i<7?.42:1.1,colors[i%colors.length]));
// Air conditioning units, rooftop water tanks and laundry lines give the towers a lived-in character.
for(let i=0;i<23;i++){let b=pick(blocks), x=b[0]+(rand()-.5)*b[2]*.7, y=(b[4]*(.2+rand()*.65))+(b[1]>-4?.42:1.1);box(world,x,y,b[1]+b[3]/2+.08,.32,.22,.13,M.cream);cyl(world,x,y,b[1]+b[3]/2+.16,.055,.055,.02,M.dark,8).rotation.x=Math.PI/2}
for(let i=0;i<5;i++){let x=-10+i*3.5;beam(world,[x,3.5,-1.47],[x+1.1,3.5,-1.47],.012,M.wood);for(let j=0;j<3;j++)box(world,x+.18+j*.3,3.35,-1.47,.2,.25,.025,mat(pick(['#e8e5d1','#d8816c','#9cb4ab'])))}
// Hongyadong: timber-framed, stacked stilt houses glowing above the river.
const hong=new THREE.Group();hong.position.set(-5.4,.4,1.05);world.add(hong);
for(let x=-2.4;x<=2.4;x+=.6)beam(hong,[x,-.35,0],[x,1.05,0],.055,M.wood);
for(let level=0;level<3;level++){
 let y=.75+level*.63, w=5.5-level*.45;
 box(hong,0,y,0,w,.62,.75,mat(level===1?'#d69a60':'#e3b477'));
 for(let x=-w/2+.18;x<w/2;x+=.44){box(hong,x,y,.39,.28,.37,.025,M.glow,false);box(hong,x,y,.42,.035,.49,.035,M.wood,false)}
 box(hong,0,y-.32,.44,w+.2,.09,.2,M.wood);roof(hong,0,y+.37,0,w+.1,.9,M.roof);
 for(let x=-w/2;x<=w/2;x+=.7)box(hong,x,y+.05,.47,.035,.58,.035,M.wood);
}
sign(hong,'HONG YA DONG',0,2.74,.56,1.1,.27,'#9e4231');
for(let x=-2.4;x<2.5;x+=.55){sphere(hong,x,.63,.55,.09,M.red,[1,1.3,1]);beam(hong,[x,.72,.55],[x,.85,.55],.01,M.wood)}
// Jiefangbei's distinctive pale clock tower.
let tower=new THREE.Group();tower.position.set(5.9,1.1,-6.1);world.add(tower);box(tower,0,2.95,0,.8,5.9,.8,mat('#e7ddc4'));box(tower,0,5.95,0,1.05,.24,1.05,M.cream);box(tower,0,6.4,0,.58,.75,.58,mat('#e0d3b9'));box(tower,0,6.84,0,.85,.13,.85,M.cream);cyl(tower,0,7.18,0,.025,.035,.6,M.dark,8);for(let yy of [4.9,5.5]){let clock=new THREE.Mesh(new THREE.CircleGeometry(.23,20),mat('#faf1d9'));clock.position.set(0,yy,.411);tower.add(clock);beam(tower,[0,yy,.43],[.1,yy+.06,.43],.012,M.dark);beam(tower,[0,yy,.43],[0,yy+.14,.43],.012,M.dark)}
// Elevated monorail, threading between the hillside buildings.
for(let x=-11;x<=11;x+=2.4){box(world,x,1.5,-.93,.22,2.25,.24,mat('#b8b8a6'));box(world,x,2.63,-.93,.8,.18,.55,mat('#a4aa9a'))}
box(world,0,2.75,-.93,24.1,.22,.4,mat('#b6b9a8'));box(world,0,2.9,-.93,24.1,.1,.2,M.dark);
let train=new THREE.Group();world.add(train);for(let k=0;k<3;k++){let x=k*1.14;box(train,x,3.32,-.93,1.08,.64,.59,mat('#f3e8d3'));box(train,x,3.16,-.625,1.02,.13,.025,M.red);box(train,x,3.4,-.62,.9,.23,.025,M.window);for(let j=-1;j<=1;j++)box(train,x+j*.28,3.4,-.6,.025,.25,.02,M.cream);roof(train,x,3.68,-.93,.98,.5,mat('#dedfd0'))}
// A red through-arch bridge crossing the Yangtze.
const bridge=new THREE.Group();bridge.position.set(7.5,0,0);world.add(bridge);
box(bridge,0,.62,4.55,2.15,.25,8.5,mat('#857d6a'));box(bridge,0,.77,4.55,1.65,.06,8.5,M.road);
for(let z=.55;z<8.6;z+=.75)box(bridge,0,.81,z,.045,.015,.36,M.line,false);
for(let side of [-1,1]){let x=side*1.06;beam(bridge,[x,.85,.45],[x,.85,8.65],.055,M.red);let points=[];for(let i=0;i<=20;i++){let z=.45+i*8.2/20,y=.87+2.9*Math.sin(Math.PI*i/20);points.push([x,y,z]);if(i>0)beam(bridge,points[i-1],points[i],.09,M.red);if(i%2===0)beam(bridge,[x,.85,z],[x,y,z],.028,M.red)}for(let z of [.55,8.55])box(bridge,x,.4,z,.32,1.1,.45,M.pale)}
for(let i=2;i<19;i+=4){let z=.45+i*8.2/20,y=.87+2.9*Math.sin(Math.PI*i/20);beam(bridge,[-1.06,y,z],[1.06,y,z],.045,M.red)}
// Cable car stretched above the river; the moving cabin is a Chongqing icon.
beam(world,[-11,5.6,2],[10,5.6,7.6],.018,M.dark);beam(world,[-11,5.75,1.8],[10,5.75,7.4],.014,M.dark);
for(let p of [[-10,2.27],[9,7.33]]){box(world,p[0],2.85,p[1],.18,5.6,.18,M.dark);box(world,p[0],5.55,p[1],.95,.14,.55,M.dark)}
let cable=new THREE.Group();world.add(cable);beam(cable,[0,0,0],[0,-.45,0],.025,M.dark);box(cable,0,-.78,0,.83,.63,.55,M.red);box(cable,0,-.72,.287,.64,.31,.025,M.glass);box(cable,0,-.72,-.287,.64,.31,.025,M.glass);box(cable,0,-1.12,0,.88,.08,.6,M.dark);box(cable,0,-.43,0,.9,.1,.63,M.dark);sign(cable,'YANGTZE',0,-.98,.307,.55,.11,'#b04332');
// Water texture is geometry, not an image; small glints drift with the current.
const ripples=[];for(let i=0;i<100;i++){let x=-11.6+rand()*23,z=1.5+rand()*7.1;if(x>6.3&&x<8.7)continue;let r=box(world,x,-.235,z,.2+rand()*.65,.015,.025,mat(pick(['#a8cdc0','#cae0cf','#8abcb0'])),false);ripples.push({mesh:r,speed:.04+rand()*.1,base:x})}
// Boats with cabins and wake.
function boat(x,z,color){let g=new THREE.Group();g.position.set(x,0,z);world.add(g);let hull=box(g,0,-.02,0,1.55,.27,.52,mat(color));let bow=new THREE.Mesh(new THREE.ConeGeometry(.3,.6,4),mat(color));bow.rotation.z=-Math.PI/2;bow.rotation.y=Math.PI/4;bow.position.set(.93,-.02,0);g.add(bow);box(g,-.1,.25,0,.8,.35,.42,M.cream);box(g,-.1,.44,0,.9,.07,.5,M.dark);box(g,-.05,.27,.22,.53,.17,.02,M.window);beam(g,[-.5,.47,0],[-.5,.85,0],.025,M.dark);return g}
let ferry=boat(-4,4.6,'#ba6748'), ferry2=boat(3,7.4,'#527f79');ferry2.scale.setScalar(.7);
// Road vehicles.
function car(color,scale=1){let g=new THREE.Group();box(g,0,.15,0,.8,.22,.4,mat(color));box(g,-.05,.32,0,.45,.18,.35,mat(color));box(g,-.05,.34,.18,.3,.11,.015,M.window);for(let x of [-.26,.26])for(let z of [-.21,.21]){let wheel=cyl(g,x,.09,z,.09,.09,.05,M.dark,10);wheel.rotation.x=Math.PI/2}g.scale.setScalar(scale);world.add(g);return g}
const cars=[car('#e3b64e',.8),car('#f1e4cc',.7),car('#c4583e',.75),car('#e4b34e',.65)];
// Little articulated people walk the embankment and upper streets.
const people=[];function person(x,y,z){let g=new THREE.Group();g.position.set(x,y,z);world.add(g);let outfit=mat(pick(['#d37258','#dfb85e','#648d83','#e3dbbf','#536c62']));sphere(g,0,.42,0,.095,mat('#e4b999'));box(g,0,.26,0,.14,.22,.1,outfit);let l=box(g,-.045,.1,0,.045,.18,.055,M.dark),r=box(g,.045,.1,0,.045,.18,.055,M.dark);let a=box(g,-.11,.26,0,.04,.18,.045,outfit),b=box(g,.11,.26,0,.04,.18,.045,outfit);g.scale.setScalar(.7);people.push({g,l,r,a,b,base:x,phase:rand()*6,speed:.3+rand()*.2,dir:rand()<.5?-1:1});return g}
for(let i=0;i<22;i++)person(-11+rand()*22,.42,rand()<.5?.55:-.65);
for(let i=0;i<8;i++)person(-11+rand()*22,1.13,-4.15);
// Street details: market umbrellas, planters, benches, signs.
for(let i=0;i<7;i++){let x=-10+i*3.1;let z=-1.1;beam(world,[x,.4,z],[x,1.06,z],.025,M.wood);let shade=new THREE.Mesh(new THREE.ConeGeometry(.42,.19,8),mat(i%2?'#e1c38b':'#c66a4e'));shade.position.set(x,1.11,z);world.add(shade);box(world,x,.66,z,.54,.12,.38,M.wood)}
for(let x of [-9,-1,5,11]){box(world,x,.52,.64,.6,.1,.22,M.wood);box(world,x-.23,.44,.64,.04,.16,.2,M.dark);box(world,x+.23,.44,.64,.04,.16,.2,M.dark)}
sign(world,'CHONGQING',-10.6,1.05,.89,.72,.3,'#a84632');
// Clouds hover above the miniature like cut-paper sculpture.
const clouds=[];function cloud(x,y,z,s){let g=new THREE.Group();g.position.set(x,y,z);world.add(g);for(let i=0;i<4;i++)sphere(g,(i-1.5)*.5,rand()*.1,0,.4,mat('#f4efe0'),[1.2,.55,.65]);g.scale.setScalar(s);clouds.push({g,base:x,phase:rand()*6})}cloud(-8,10,-8,1);cloud(2,11,-10,.8);cloud(11,9.5,-8,.65);
// Small plinth inscription.
sign(world,'CHONGQING · MOUNTAIN CITY',0,-.94,9.52,4.2,.32,'#506c5a');
const labelLayer=document.querySelector('#labels');
const markers=[{text:'HONGYADONG',pos:new THREE.Vector3(-5.4,4.1,1.2)},{text:'THE YANGTZE',pos:new THREE.Vector3(-3,.1,7.3)},{text:'JIEFANGBEI',pos:new THREE.Vector3(5.9,9,-6.1)},{text:'LIGHT RAIL',pos:new THREE.Vector3(1,4,-.9)}];
markers.forEach(m=>{m.el=document.createElement('div');m.el.className='map-label';m.el.textContent=m.text;labelLayer.appendChild(m.el)});
const notes=[
 {title:'Where rivers meet',copy:'Built into the hills above the Yangtze, Chongqing is a city of improbable layers.',target:[0,2,0]},
 {title:'A house on the hill',copy:'Hongyadong’s timber balconies stack above the waterfront, glowing after the sun goes down.',target:[-5,2.3,.5]},
 {title:'A train through town',copy:'The mountain city’s famous light rail winds through the urban landscape, high above the street.',target:[1,3,-2]}
];let noteIndex=0, desiredTarget=null;
function showNote(i){noteIndex=(i+notes.length)%notes.length;let n=notes[noteIndex];document.querySelector('#card-title').textContent=n.title;document.querySelector('#card-copy').textContent=n.copy;document.querySelector('#card-index').textContent=`0${noteIndex+1} — 03`;document.querySelector('.card-top span:last-child').textContent=`0${noteIndex+1} / 03`;desiredTarget=new THREE.Vector3(...n.target)}
document.querySelector('#next').addEventListener('click',()=>showNote(noteIndex+1));document.querySelector('#prev').addEventListener('click',()=>showNote(noteIndex-1));
controls.addEventListener('start',()=>{desiredTarget=null});
const initialPosition=new THREE.Vector3(29,25,35),initialTarget=new THREE.Vector3(0,2,0);
document.querySelector('#reset').addEventListener('click',()=>{camera.position.copy(initialPosition);controls.target.copy(initialTarget);desiredTarget=null;controls.update()});
let isNight=false, nightMix=0;
document.querySelector('#mood').addEventListener('click',()=>{isNight=!isNight;document.querySelector('.mood-icon').textContent=isNight?'☾':'☼';document.querySelector('.mood-label').textContent=isNight?'BLUE HOUR':'GOLDEN HOUR';document.querySelector('#mood').setAttribute('aria-label',isNight?'Switch to golden hour lighting':'Switch to night lighting')});
const dayBg=new THREE.Color('#e7e9dc'),nightBg=new THREE.Color('#889b99');
const clock=new THREE.Clock();let loaded=false;
function animate(){requestAnimationFrame(animate);let t=clock.getElapsedTime(),dt=Math.min(clock.getDelta(),.05); // elapsed time drives the miniature's independent loops
 nightMix+=((isNight?1:0)-nightMix)*.025;scene.background.copy(dayBg).lerp(nightBg,nightMix);scene.fog.color.copy(scene.background);hemi.intensity=2.1-nightMix*.85;sun.intensity=3.1-nightMix*2;sun.color.set('#ffd7a6').lerp(new THREE.Color('#b4cbda'),nightMix);M.glow.emissiveIntensity=.4+nightMix*1.3;
 train.position.x=((t*1.15+15)%31)-15;
 let cableT=(Math.sin(t*.16)+1)/2;cable.position.set(-10+19*cableT,5.6,2.27+5.06*cableT);
 ferry.position.x=((t*.55+5)%26)-13;ferry.position.y=Math.sin(t*1.7)*.035;ferry.rotation.z=Math.sin(t*1.2)*.015;
 ferry2.position.x=13-((t*.38+2)%26);ferry2.rotation.y=Math.PI;ferry2.position.y=Math.sin(t*1.4+1)*.025;
 cars.forEach((c,i)=>{let q=(t*(i%2?.8:1.05)+i*6)%27-13;c.position.set(i%2?q:-q,.4,i%2?-.43:.12);c.rotation.y=i%2?0:Math.PI});
 people.forEach(p=>{let walk=t*p.speed*p.dir+p.phase;p.g.position.x=p.base+Math.sin(walk*.3)*1.1;p.g.rotation.y=Math.cos(walk*.3)*p.dir>0?0:Math.PI;p.l.rotation.z=Math.sin(walk*5)*.6;p.r.rotation.z=-p.l.rotation.z;p.a.rotation.z=-p.l.rotation.z*.5;p.b.rotation.z=p.l.rotation.z*.5});
 trees.forEach(o=>{o.crown.rotation.z=Math.sin(t*.8+o.phase)*.025});clouds.forEach(o=>o.g.position.x=o.base+Math.sin(t*.12+o.phase)*.45);
 ripples.forEach(o=>{o.mesh.position.x=((o.base+11.6+t*o.speed)%23.2)-11.6;o.mesh.scale.x=.75+Math.sin(t*1.4+o.base)*.25});
 if(desiredTarget){let delta=desiredTarget.clone().sub(controls.target).multiplyScalar(.045);controls.target.add(delta);camera.position.add(delta);if(delta.length()<.002)desiredTarget=null}
 controls.update();renderer.render(scene,camera);
 markers.forEach(m=>{let p=m.pos.clone().project(camera);m.el.style.left=`${(p.x*.5+.5)*innerWidth}px`;m.el.style.top=`${(-p.y*.5+.5)*innerHeight}px`;m.el.style.display=p.z<1?'block':'none'});
 if(!loaded){loaded=true;document.querySelector('#loading').classList.add('done')}
}
animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.fov=innerWidth < 600 ? 65 : 35;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
