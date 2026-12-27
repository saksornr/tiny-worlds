import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import './style.css';

const canvas = document.querySelector('#scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;
const scene = new THREE.Scene();
scene.background = new THREE.Color('#e8dfcd');
scene.fog = new THREE.Fog('#e8dfcd', 110, 190);
const camera = new THREE.PerspectiveCamera(innerWidth < 700 ? 50 : 35, innerWidth / innerHeight, .1, 200);
let compactView = innerWidth < 700;
function homeCamera() { camera.position.set(...(compactView ? [47, 40, 55] : [29, 25, 34])); }
homeCamera();
const controls = new OrbitControls(camera, canvas);
controls.target.set(0, 1, 0);
controls.enableDamping = true;
controls.dampingFactor = .055;
controls.minDistance = 16; controls.maxDistance = 100;
controls.maxPolarAngle = Math.PI / 2.08;
controls.update();
const hemi = new THREE.HemisphereLight('#fff6dc', '#6a8069', 2.15); scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffddb0', 3.25); sun.position.set(-18, 30, 18); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, {left:-28,right:28,top:28,bottom:-28,near:1,far:80}); sun.shadow.bias = -.0004; sun.shadow.normalBias = .025; scene.add(sun);
const fill = new THREE.DirectionalLight('#b2ded3', .8); fill.position.set(20, 12, -20); scene.add(fill);
const world = new THREE.Group(); scene.add(world);
const mats = {};
function mat(color, extras={}) { const key = color + JSON.stringify(extras); return mats[key] ||= new THREE.MeshStandardMaterial({color, roughness:.86, ...extras}); }
function box(x,y,z,w,h,d,color,parent=world, extra={}) { const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(color,extra)); o.position.set(x,y,z); o.castShadow=true; o.receiveShadow=true; parent.add(o); return o; }
function cylinder(x,y,z,r1,r2,h,color,parent=world,segments=12) { const o=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,segments),mat(color)); o.position.set(x,y,z); o.castShadow=true;o.receiveShadow=true;parent.add(o);return o; }
function sphere(x,y,z,r,color,parent=world,scale=[1,1,1]) { const o=new THREE.Mesh(new THREE.SphereGeometry(r,10,7),mat(color));o.position.set(x,y,z);o.scale.set(...scale);o.castShadow=true;parent.add(o);return o; }
function roof(x,y,z,w,d,h,color,parent=world){ const shape = new THREE.Shape();shape.moveTo(-w/2,0);shape.lineTo(0,h);shape.lineTo(w/2,0);shape.closePath();const geo=new THREE.ExtrudeGeometry(shape,{depth:d,bevelEnabled:false});const mesh=new THREE.Mesh(geo,mat(color));mesh.position.set(x,y,z-d/2);mesh.castShadow=true;parent.add(mesh);return mesh; }
function label(text,x,y,z,w,h,opts={}) { const c=document.createElement('canvas'); c.width=512;c.height=128;const ctx=c.getContext('2d');ctx.fillStyle=opts.bg || '#f5e8ca';ctx.fillRect(0,0,512,128);ctx.strokeStyle=opts.border || '#8e704d';ctx.lineWidth=5;ctx.strokeRect(5,5,502,118);ctx.fillStyle=opts.color || '#405345';ctx.font=`bold ${opts.size || 50}px Georgia`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,256,66);const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;const m=new THREE.MeshBasicMaterial({map:tex,side:THREE.DoubleSide});const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);o.position.set(x,y,z);world.add(o);return o; }
function line(points,color='#f5e9d5',radius=.025,parent=world){const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));const m=new THREE.Mesh(new THREE.TubeGeometry(curve,Math.max(4,points.length*3),radius,5,false),mat(color));parent.add(m);return m;}
// Thick, softly colored presentation plinth.
box(0,-.65,0,31,1.3,23,'#b96d4e');box(0,.02,0,30.8,.12,22.8,'#e5caa5');
box(0,-.83,0,31.2,.25,23.2,'#815b48');
// Lawn, city streets and the Mississippi.
box(0,.1,-2.3,30.5,.12,17.2,'#c4c9a2');
box(0,.17,2.9,30.4,.10,2.35,'#777c70');
box(0,.17,-4.15,30.4,.10,1.6,'#8c9080');
for(const x of [-6,6]) box(x,.17,-2.4,1.4,.1,16.9,'#858a7c');
for(let x=-14;x<15;x+=2) box(x,.235,2.9,1,.02,.035,'#e9d9ac');
// Sidewalks and promenade.
for (const z of [1.52,4.3]) box(0,.25,z,30.4,.18,.48,'#d6c8aa');
box(0,.17,8.2,30.4,.12,6.3,'#5f9f9c',world,{roughness:.3,metalness:.13});
box(0,.25,4.95,30.4,.2,1.05,'#d4bea0');
box(0,.32,5.6,30.4,.23,.25,'#a98f74');
for(let x=-14.8;x<15;x+=.65) box(x,.37,5.05,.02,.02,.9,'#ae9f87');
for(let x=-14;x<15;x+=2.4){for(let z=6.3;z<11;z+=1.1){const dash=box(x+(z%2)*.35,.25,z,.7,.025,.035,'#b4d1bb');dash.rotation.y=.08;}}
// Quay wall details.
for(let x=-14.5;x<15;x+=2){box(x,.49,5.56,.09,.55,.09,'#667568');box(x,.72,5.56,1.95,.06,.06,'#667568');}
// Sidewalk seams
for(let x=-15;x<15;x+=1.1){box(x,.35,1.52,.025,.015,.44,'#b9ac95');box(x,.35,4.3,.025,.015,.44,'#b9ac95');}
// Jackson Square garden, paths and iron fence.
box(0,.3,-.3,9.5,.24,3.5,'#9cae7d');box(0,.44,-.3,.85,.035,3.45,'#d8c5a3');box(0,.44,-.3,9.4,.035,.65,'#d8c5a3');
for(let x=-4.7;x<=4.7;x+=.4){if(Math.abs(x)<.65)continue;for(const z of [-2.03,1.42])box(x,.72,z,.035,.57,.035,'#465b4a');}
for(const z of [-2.03,1.42]){box(0,.95,z,9.4,.05,.05,'#465b4a');}
for(const x of [-4.7,4.7]){for(let z=-2;z<1.5;z+=.4)box(x,.72,z,.035,.57,.035,'#465b4a');box(x,.95,-.3,.05,.05,3.5,'#465b4a');}
// Monument in the square.
cylinder(0,.52,-.3,.83,.9,.2,'#d4c3a4');box(0,.88,-.3,.65,.7,.65,'#c4b294');box(0,1.3,-.3,.48,.15,.48,'#e3d4b4');
// Tiny horse and rider silhouette.
box(0,1.57,-.3,.56,.21,.22,'#647b65');sphere(.32,1.66,-.3,.13,'#647b65');for(const x of [-.17,.18])for(const z of [-.38,-.22])box(x,1.4,z,.04,.28,.04,'#647b65');box(-.02,1.82,-.3,.13,.35,.13,'#647b65');sphere(-.02,2.04,-.3,.09,'#647b65');
// Cathedral of St Louis; front faces the square.
const cathedral = new THREE.Group(); cathedral.position.set(0,0,-6.4);world.add(cathedral);
box(0,1.9,0,5.8,3.6,2.8,'#f2e4c7',cathedral);box(0,3.9,0,5.9,.3,2.95,'#d8c6a6',cathedral);roof(0,4.05,0,5.9,2.9,1.05,'#ad7964',cathedral);
box(0,3.05,1.43,2.05,5.9,.3,'#f6ead2',cathedral);roof(0,6,1.44,2.15,.45,1.1,'#e6d9bf',cathedral);
for(const x of [-2.35,2.35]){box(x,3.05,1.35,1.25,5.9,.55,'#f5e8d0',cathedral);box(x,6.05,1.35,1.35,.18,.65,'#d9c9ac',cathedral);const spire=new THREE.Mesh(new THREE.ConeGeometry(.77,1.65,4),mat('#6c7770'));spire.rotation.y=Math.PI/4;spire.position.set(x,6.92,1.35);spire.castShadow=true;cathedral.add(spire);box(x,7.85,1.35,.06,.55,.06,'#b49c73',cathedral);box(x,8.02,1.35,.3,.05,.06,'#b49c73',cathedral);}
for(const x of [-2.35,0,2.35]){box(x,1.17,1.62,.62,1.7,.05,'#6c6c5a',cathedral);sphere(x,2.02,1.63,.31,'#6c6c5a',cathedral,[1,1,.12]);box(x,3.27,1.63,.45,.85,.05,'#7c988f',cathedral);sphere(x,3.69,1.63,.22,'#7c988f',cathedral,[1,1,.15]);}
for(let x=-2.8;x<=2.8;x+=.7)box(x,4.28,1.52,.08,.35,.15,'#d4c2a3',cathedral);
box(0,.23,-4.35,6.5,.16,1.4,'#dbc8aa');
const landmarks=[];
function landmark(object,title,text){object.userData.landmark={title,text};landmarks.push(object);}
landmark(cathedral,'St. Louis Cathedral','Three spires watch over Jackson Square, just as they have for generations of New Orleanians.');
// French Quarter buildings: shutters, tall windows, lacy balconies and dormers.
const buildingColors=['#e5b98f','#edd9b7','#cf9177','#d9c799','#b5c9ad','#e9c5a6','#e4d4bb'];
function building(x,z,w,d,h,color,balcony=true){const g=new THREE.Group();g.position.set(x,0,z);world.add(g);box(0,h/2+.3,0,w,h,d,color,g);box(0,h+.35,0,w+.16,.18,d+.16,'#eee1ca',g);roof(0,h+.45,0,w+.15,d+.12,.65,'#986c5d',g);
 const front=d/2+.035;const count=Math.max(2,Math.floor(w/1));for(let i=0;i<count;i++){const wx=-w/2+(i+.5)*w/count; for(let level=0;level<2;level++){const yy=1.05+level*(h*.48);box(wx,yy,front,.5,.9,.04,'#f0e2c9',g);box(wx,yy,front+.03,.34,.72,.04,'#526b60',g);box(wx-.27,yy,front+.055,.12,.82,.04,'#678676',g);box(wx+.27,yy,front+.055,.12,.82,.04,'#678676',g);box(wx,yy,front+.06,.03,.7,.02,'#e8d9bc',g);}}
 if(balcony){const by=h*.55;box(0,by,front+.38,w+.15,.13,.78,'#756d58',g);for(let i=0;i<=Math.ceil(w/.25);i++){let xx=-w/2+i*w/Math.ceil(w/.25);box(xx,by+.37,front+.73,.035,.7,.035,'#3f584d',g);}box(0,by+.73,front+.73,w+.12,.05,.05,'#3f584d',g);for(const xx of [-w/2,w/2])box(xx,by+.65,front+.37,.05,1.2,.05,'#43594b',g);}
 box(0,.8,front+.07,.57,1.2,.08,'#5e6f5e',g);box(0,.25,front+.22,.85,.16,.4,'#d3c3a4',g);
 return g;}
let bi=0;for(const side of [-1,1]){for(let i=0;i<3;i++){const x=side*(7.55+i*2.75);const b=building(x,-7.7,2.45,3.2,3.0+(i%2)*.5,buildingColors[bi++%buildingColors.length]);landmark(b,'French Quarter','Creole townhouses, colorful shutters, and cast-iron balconies line the old streets of the Vieux Carré.');}for(let i=0;i<3;i++){const x=side*(7.5+i*2.75);building(x,-1.3,2.45,3.0,2.7+(i%2)*.45,buildingColors[bi++%buildingColors.length]);}}
// Small storefront awnings on the front row.
for(const x of [-13,-10.25,-7.5,7.5,10.25,13]){for(let j=0;j<6;j++){const a=box(x-1.05+j*.35,1.9,.38,.35,.06,.8,j%2?'#f0ddbf':'#b96c54');a.rotation.x=-.16;}}
label('CAFÉ DU COIN',-10.25,2.05,.24,1.65,.28,{size:45});
label('FLEURS',10.25,2.05,.24,1.3,.28,{size:50});
// Trees with clustered canopies.
const trees=[];
function tree(x,z,s=1){const g=new THREE.Group();g.position.set(x,0,z);world.add(g);cylinder(0,.85*s,0,.13*s,.22*s,1.7*s,'#75664e',g,8);for(const [dx,dy,dz,r,c] of [[0,2,0,.75,'#688b69'],[-.5,1.8,0,.57,'#739875'],[.45,1.95,.05,.6,'#7c9d76'],[0,2.3,.1,.58,'#91a77c']])sphere(dx*s,dy*s,dz*s,r*s,c,g,[1,.8,1]);trees.push(g);return g;}
for(const [x,z,s] of [[-3.6,-1.1,.7],[3.6,-1.1,.7],[-3.6,.6,.65],[3.6,.6,.65],[-5,-9.8,1],[5,-9.8,1],[-14.2,-4.6,.75],[14.2,-4.6,.8],[-12,4.85,.55],[12,4.85,.55]])tree(x,z,s);
// Flower beds and the details of the square.
for(const x of [-2.5,2.5])for(const z of [-1.15,.6]){box(x,.48,z,1.1,.08,.45,'#768c68');for(let j=0;j<8;j++)sphere(x-.48+j*.14,.55,z+(j%2)*.14,.055,j%3?'#f3c9a3':'#d98d7a');}
function bench(x,z,rot=0){const g=new THREE.Group();g.position.set(x,.35,z);g.rotation.y=rot;world.add(g);box(0,.25,0,.75,.08,.27,'#856d54',g);box(0,.46,-.13,.75,.38,.06,'#9b8060',g);for(const xx of [-.28,.28])box(xx,.13,0,.05,.26,.05,'#4b6255',g);}
for(const x of [-2,2]){bench(x,-1.45);bench(x,1.05,Math.PI);}
function lamp(x,z){cylinder(x,1,z,.045,.065,1.7,'#465c50');box(x,1.95,z,.25,.34,.25,'#dfc892',world,{emissive:'#e4aa59',emissiveIntensity:.22});box(x,2.15,z,.32,.06,.32,'#465c50');const cap=new THREE.Mesh(new THREE.ConeGeometry(.23,.2,4),mat('#465c50'));cap.position.set(x,2.28,z);cap.rotation.y=Math.PI/4;world.add(cap);}
for(const x of [-14,-9,-5,5,9,14])for(const z of [1.7,4.42])lamp(x,z);
// Streetcar tracks, overhead wires and a moving St. Charles-style car.
for(const z of [2.55,3.25])box(0,.245,z,30.4,.025,.055,'#c3b8a3');
for(let x=-15;x<15;x+=.55)box(x,.235,2.9,.1,.025,1,'#726b5b');
for(const x of [-13,-7,0,7,13]){cylinder(x,2.3,3.9,.04,.06,4,'#536459');box(x,4.12,2.95,.05,.05,2,'#536459');}
line([[-15,4.1,2.9],[15,4.1,2.9]],'#65766a',.018);
const tram=new THREE.Group();world.add(tram);box(0,.8,0,3.25,.85,1.1,'#426b53',tram);box(0,1.35,0,3.1,.4,1.04,'#e6d7ad',tram);box(0,1.62,0,3.3,.18,1.16,'#485e4d',tram);box(0,.48,0,3.35,.15,1.15,'#343e37',tram);for(const x of [-1.3,-.66,0,.66,1.3]){box(x,1.18,.56,.48,.48,.025,'#a7cbc0',tram);box(x,1.18,-.56,.48,.48,.025,'#a7cbc0',tram);}for(const x of [-1.05,1.05])for(const z of [-.58,.58]){const wheel=cylinder(x,.46,z,.22,.22,.12,'#343d35',tram);wheel.rotation.x=Math.PI/2;}box(0,1.85,0,.07,.55,.07,'#465c50',tram);box(0,2.15,0,1.2,.05,.05,'#465c50',tram);
landmark(tram,'The streetcar','The green streetcar is a beloved New Orleans icon. Listen closely and you can almost hear its bell.');
// Paddle steamer, slowly gliding along the river.
const boat=new THREE.Group();world.add(boat);const hull=box(0,.5,0,4.2,.5,1.35,'#f2e5ca',boat);box(0,.76,0,3.55,.14,1.2,'#b65f4b',boat);box(-.1,1.25,0,2.55,.85,1,'#f4e8d0',boat);box(-.1,1.72,0,2.8,.12,1.2,'#ba6b51',boat);box(-.35,2.08,0,1.65,.65,.85,'#f3e8d0',boat);box(-.35,2.45,0,1.85,.1,1,'#b86c50',boat);for(const x of [-.8,-.3,.2,.7])for(const z of [-.51,.51])box(x,1.3,z,.3,.38,.025,'#739b92',boat);for(const z of [-.3,.3]){cylinder(-.85,2.8,z,.12,.13,1,'#4c5148',boat);cylinder(-.85,3.34,z,.16,.12,.12,'#4c5148',boat);}const paddle=cylinder(1.8,.66,0,.56,.56,1.3,'#b85747',boat);paddle.rotation.x=Math.PI/2;for(let a=0;a<8;a++){const spoke=box(1.8,.66,0,.06,1.1,1.35,'#e0ad86',boat);spoke.rotation.z=a*Math.PI/4;}
landmark(boat,'The Mississippi','The great river bends past the city, carrying boats and stories through the heart of New Orleans.');
// People, each with a walking gait.
const people=[];const clothing=['#c87259','#e5bc72','#486f65','#d0d9bf','#8c7790','#e7a88c','#527e88'];
function person(x,z,scale=.55){const g=new THREE.Group();world.add(g);g.position.set(x,0,z);g.scale.setScalar(scale);const shirt=clothing[people.length%clothing.length];box(0,.95,0,.3,.5,.19,shirt,g);sphere(0,1.35,0,.16,people.length%3?'#c99875':'#805d4a',g);const legs=[];for(const xx of [-.09,.09]){const leg=box(xx,.43,0,.105,.55,.12,'#4b5d53',g);legs.push(leg);}const arms=[];for(const xx of [-.21,.21])arms.push(box(xx,.96,0,.09,.42,.1,shirt,g));people.push({g,legs,arms,x,z,phase:people.length*1.7,speed:.15+people.length%3*.035});return g;}
for(const [x,z] of [[-4,4.7],[-2,4.7],[2,4.7],[7,4.7],[11,4.7],[-9,1.25],[-7,1.25],[7,1.25],[10,1.25],[-1,.7],[1,-1.1],[-3,-.3],[3,.1],[-12,-4.5],[12,-4.5]])person(x,z);
// A tiny brass band, an umbrella and market tables.
for(let i=0;i<3;i++){const p=person(-7.8+i*.5,4.8,.55);p.rotation.y=Math.PI/2;}
cylinder(-7.3,1.18,5.05,.11,.2,.3,'#e7b45f');
function umbrella(x,z){cylinder(x,.8,z,.035,.035,1.5,'#806b54');const cap=new THREE.Mesh(new THREE.ConeGeometry(.65,.36,8),mat('#e8c88d'));cap.position.set(x,1.55,z);cap.rotation.y=Math.PI/8;world.add(cap);box(x,.68,z,.65,.08,.55,'#9b8063');}umbrella(8.4,4.85);umbrella(10,4.85);
// Clouds and little drifting flecks catch the light.
const clouds=[];for(const [x,y,z,s] of [[-10,10,-10,1.4],[5,11,-12,1.2],[16,9,-7,.9]]){const g=new THREE.Group();g.position.set(x,y,z);world.add(g);for(const [dx,dy,r] of [[0,0,.7],[-.6,-.1,.5],[.6,-.1,.55],[.15,.25,.55]])sphere(dx,dy,0,r,'#fff7e8',g,[1,.65,.6]);g.scale.setScalar(s);clouds.push(g);}
const flecks=[];for(let i=0;i<24;i++){const p=sphere((Math.random()-.5)*29,1+Math.random()*7,(Math.random()-.5)*18,.025,'#fff7d9');flecks.push({p,phase:Math.random()*10});}
// A little title plaque on the front of the plinth.
const plaque=label('NEW ORLEANS',0,-.5,11.64,3.8,.42,{bg:'#f2dfb8',color:'#795a49',border:'#ad8c68',size:48});
const raycaster=new THREE.Raycaster(), pointer=new THREE.Vector2();let down=null;
canvas.addEventListener('pointerdown',e=>down={x:e.clientX,y:e.clientY});
canvas.addEventListener('pointerup',e=>{if(!down||Math.hypot(e.clientX-down.x,e.clientY-down.y)>5)return;pointer.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);raycaster.setFromCamera(pointer,camera);const hits=raycaster.intersectObjects(landmarks,true);if(hits.length){let obj=hits[0].object;while(obj&&!obj.userData.landmark)obj=obj.parent;if(obj){document.querySelector('#cardTitle').textContent=obj.userData.landmark.title;document.querySelector('#cardText').textContent=obj.userData.landmark.text;document.querySelector('#locationCard').classList.add('visible');}}});
document.querySelector('#closeCard').onclick=()=>document.querySelector('#locationCard').classList.remove('visible');
document.querySelector('#infoButton').onclick=()=>{document.querySelector('#cardTitle').textContent='A little city, alive';document.querySelector('#cardText').textContent='Welcome to New Orleans. Explore the French Quarter, follow the streetcar, and click the cathedral, streetcar, or riverboat to discover more.';document.querySelector('#locationCard').classList.toggle('visible');};
document.querySelector('#dismissHint').onclick=()=>document.querySelector('#hint').classList.add('hidden');
document.querySelector('#reset').onclick=()=>{homeCamera();controls.target.set(0,1,0);controls.update();};
let paused=false, night=false;document.querySelector('#motion').onclick=(e)=>{paused=!paused;e.currentTarget.innerHTML=paused?'▶':'Ⅱ';e.currentTarget.title=paused?'Resume animation':'Pause animation';e.currentTarget.setAttribute('aria-label',e.currentTarget.title);};
document.querySelector('#lighting').onclick=()=>{night=!night;document.body.classList.toggle('night',night);scene.background.set(night?'#a6b9ae':'#e8dfcd');scene.fog.color.copy(scene.background);hemi.intensity=night?1.05:2.15;sun.intensity=night?1.0:3.25;sun.color.set(night?'#aabbd0':'#ffddb0');fill.intensity=night?.45:.8;document.querySelector('#timeLabel').textContent=night?'BLUE HOUR':'GOLDEN HOUR';};
window.addEventListener('resize',()=>{const nextCompact=innerWidth<700;if(nextCompact!==compactView){compactView=nextCompact;homeCamera();controls.target.set(0,1,0);}camera.fov=compactView?50:35;camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,2));});
const clock=new THREE.Clock();let t=0;function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.05);if(!paused)t+=dt;controls.update();
tram.position.set(((t*.85+12)%36)-18,0,2.9);boat.position.set(15-((t*.36+5)%37),0,8.15);boat.rotation.y=Math.PI;boat.position.y=Math.sin(t*1.4)*.035;
people.forEach((p,i)=>{const walk=Math.sin(t*4+p.phase);p.g.position.x=p.x+Math.sin(t*p.speed+p.phase)*.5;p.g.rotation.y=Math.cos(t*p.speed+p.phase)>0?Math.PI/2:-Math.PI/2;p.legs[0].rotation.x=walk*.5;p.legs[1].rotation.x=-walk*.5;p.arms[0].rotation.x=-walk*.35;p.arms[1].rotation.x=walk*.35;p.g.position.y=Math.abs(walk)*.025;});
trees.forEach((tree,i)=>tree.rotation.z=Math.sin(t*.7+i)*.018);clouds.forEach((c,i)=>{c.position.x=((t*(.12+i*.03)+i*12+25)%55)-27;});flecks.forEach(({p,phase})=>{p.position.y=2+Math.sin(t*.5+phase)*1.3;p.position.x+=Math.sin(t*.2+phase)*.002;});renderer.render(scene,camera);}
animate();document.querySelector('#loading').classList.add('done');
