import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import './style.css';

const wrap = document.getElementById('canvas-wrap');
const scene = new THREE.Scene();
scene.background = new THREE.Color('#d8c6b9');
scene.fog = new THREE.Fog('#d8c6b9', 115, 240);
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(wrap.clientWidth, wrap.clientHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.48;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
wrap.appendChild(renderer.domElement);

const camera = new THREE.OrthographicCamera(-55, 55, 45, -45, 0.1, 500);
const homePosition = new THREE.Vector3(78, 66, 89);
camera.position.copy(homePosition);
camera.lookAt(0, 0, 0);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.075;
controls.minZoom = 0.75;
controls.maxZoom = 3.2;
controls.maxPolarAngle = Math.PI / 2.15;
controls.minPolarAngle = 0.24;
controls.target.set(0, 0, 0);
controls.mouseButtons.RIGHT = THREE.MOUSE.PAN;

const hemi = new THREE.HemisphereLight('#fff0d8', '#71878a', 2.25);
scene.add(hemi);
const sunLight = new THREE.DirectionalLight('#ffbd80', 3.3);
sunLight.position.set(-36, 55, 24);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.camera.left = -70;
sunLight.shadow.camera.right = 70;
sunLight.shadow.camera.top = 70;
sunLight.shadow.camera.bottom = -70;
sunLight.shadow.normalBias = 0.035;
sunLight.shadow.bias = -0.0002;
scene.add(sunLight);
const fill = new THREE.DirectionalLight('#b8dbe0', 1.2);
fill.position.set(28, 30, -25);
scene.add(fill);

const M = (color, opts = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.82, ...opts });
const mats = {
  road: M('#596166'), stone: M('#e4d3bb'), paleStone: M('#f6e9cf'),
  sidewalk: M('#d5c6ae'), iron: M('#233943', { metalness: .38, roughness: .49 }),
  darkIron: M('#1b313a', { metalness: .45, roughness: .43 }),
  grass: M('#849a73'), grassLight: M('#a9b98a'), soil: M('#9f816c'),
  trunk: M('#7a6450'), moss: M('#718b72', { side: THREE.DoubleSide }),
  leafA: M('#648674'), leafB: M('#7c9b79'), leafC: M('#a6ad78'),
  lamp: M('#fff0be', { emissive: '#ffc470', emissiveIntensity: 1.1 }),
  window: M('#425b65', { emissive: '#e8ac70', emissiveIntensity: .18, metalness: .1 }),
  shutter: M('#4d706b'), door: M('#394d4d'), white: M('#fff2da'),
  red: M('#ab5653'), gold: M('#d69a61', { metalness: .25 }),
};
const city = new THREE.Group(); scene.add(city);
const animated = { people: [], cars: [], trees: [], clouds: [], smoke: [], lamps: [], wheels: [], birds: [] };
let seed = 202613;
function rand(){ seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
function between(a,b){ return a+(b-a)*rand(); }
function pick(a){ return a[Math.floor(rand()*a.length)]; }
function mesh(g,m,parent=city){ const o=new THREE.Mesh(g,m); parent.add(o); o.castShadow=true; o.receiveShadow=true; return o; }
function box(w,h,d,x,y,z,m,parent=city){ const o=mesh(new THREE.BoxGeometry(w,h,d),m,parent); o.position.set(x,y,z); return o; }
function roundBox(w,h,d,r,x,y,z,m,parent=city){ const o=mesh(new RoundedBoxGeometry(w,h,d,3,r),m,parent); o.position.set(x,y,z); return o; }
function sphere(r,x,y,z,m,parent=city,segments=10){ const o=mesh(new THREE.IcosahedronGeometry(r,segments>10?1:0),m,parent); o.position.set(x,y,z); return o; }
function cyl(rt,rb,h,x,y,z,m,parent=city,n=8){ const o=mesh(new THREE.CylinderGeometry(rt,rb,h,n),m,parent); o.position.set(x,y,z); return o; }
function tube(points,r,m,parent=city,segments=24){ const c=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))); return mesh(new THREE.TubeGeometry(c,segments,r,5,false),m,parent); }
function line(a,b,r,m,parent=city){ return tube([a,b],r,m,parent,1); }
function textTexture(text,bg='#29454b',fg='#f8edd9',fontSize=49){
  const canvas=document.createElement('canvas'); canvas.width=512; canvas.height=128;
  const c=canvas.getContext('2d'); c.fillStyle=bg; c.fillRect(0,0,512,128);
  c.strokeStyle='#efc495'; c.lineWidth=5; c.strokeRect(7,7,498,114);
  c.fillStyle=fg; c.font=`600 ${fontSize}px Georgia`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(text,256,66,475);
  const t=new THREE.CanvasTexture(canvas); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=8; return t;
}
function sign(text,x,y,z,w=3,rotation=0,bg='#29454b',parent=city){
  const s=mesh(new THREE.PlaneGeometry(w,w*.25),new THREE.MeshBasicMaterial({map:textTexture(text,bg),side:THREE.DoubleSide}),parent);
  s.position.set(x,y,z); s.rotation.y=rotation; s.castShadow=false; return s;
}

// The cut edge and every layer of the city are real geometry.
const plinth=roundBox(87,4.5,67,.9,0,-2.7,0,M('#344951'));
plinth.receiveShadow=true;
roundBox(86.4,.55,66.4,.28,0,-.27,0,M('#dfcbb4'));
box(84,.1,64,0,.02,0,M('#d4b99e'));
// Tiny brass feet make the whole thing feel like a museum object.
for(const x of [-37,37]) for(const z of [-27,27]) cyl(1.1,1.35,.7,x,-5.25,z,M('#d1a272'));
sign('NEW ORLEANS · LOUISIANA',0,-2.7,33.57,13,0,'#29434b');

function shoreZ(x){ return 16.5 + 1.25*Math.sin(x*.072+.55) + .45*Math.sin(x*.21); }
const waterVerts=[], waterUV=[], waterIndices=[];
for(let i=0;i<=56;i++){
  const x=-42+i*1.5, z=shoreZ(x);
  waterVerts.push(x,.12,z, x,.12,32); waterUV.push(i/56,0,i/56,1);
  if(i<56){const k=i*2; waterIndices.push(k,k+1,k+2,k+1,k+3,k+2);}
}
const waterGeo=new THREE.BufferGeometry();
waterGeo.setAttribute('position',new THREE.Float32BufferAttribute(waterVerts,3));
waterGeo.setAttribute('uv',new THREE.Float32BufferAttribute(waterUV,2)); waterGeo.setIndex(waterIndices);
waterGeo.computeVertexNormals();
const waterMaterial=new THREE.ShaderMaterial({
  uniforms:{uTime:{value:0},uNight:{value:0}},side:THREE.DoubleSide,
  vertexShader:`varying vec2 vUv; varying vec3 vPos; void main(){vUv=uv;vPos=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
  fragmentShader:`uniform float uTime; uniform float uNight; varying vec2 vUv; varying vec3 vPos;
    void main(){float w=sin(vPos.x*.75+vPos.z*.47+uTime*.82)*.5+.5;float w2=sin(vPos.x*1.8-vPos.z*.37-uTime*1.15)*.5+.5;
    float glint=pow(max(0.,sin(vPos.x*.58+vPos.z*.9+uTime*.67)),16.)*.26;
    vec3 day=mix(vec3(.12,.42,.48),vec3(.29,.59,.58),w*.46+w2*.13)+vec3(.52,.31,.18)*glint;
    vec3 night=mix(vec3(.05,.15,.26),vec3(.14,.31,.41),w*.38)+vec3(.24,.25,.19)*glint;
    gl_FragColor=vec4(mix(day,night,uNight),1.0);}`
});
const water=mesh(waterGeo,waterMaterial); water.receiveShadow=false; water.castShadow=false;
const shorePoints=[]; for(let x=-42;x<=42;x+=2)shorePoints.push([x,.3,shoreZ(x)]);
tube(shorePoints,.52,M('#d5c4ac'),city,90);
tube(shorePoints.map(p=>[p[0],.28,p[2]+.45]),.09,M('#f6e6c4'),city,90);
for(let k=0;k<32;k++){
  const x=between(-40,40), z=between(18,30), len=between(.5,2.4);
  const g=new THREE.Group();g.position.set(x,.17,z);
  line([-len/2,0,0],[len/2,0,0],.017,M('#b1ddce',{transparent:true,opacity:.5}),g);
  city.add(g); animated.wheels.push({kind:'ripple',obj:g,phase:between(0,6.28)});
}

// French Quarter street grid, edge seams, tracks and crossings.
function road(x,z,w,d){box(w,.075,d,x,.095,z,mats.road);}
for(const x of [-29,-10,8,29]) road(x,-8,4.45,48);
for(const z of [-9,9]) road(0,z,84,4.5);
road(0,-27,84,3.8); road(0,13,84,3.2);
for(const x of [-29,-10,8,29]){
  for(let z=-30;z<=14;z+=3.6) box(.055,.012,1.7,x,.145,z,M('#eee2c6'));
  for(const z of [-9,9])for(let k=-2;k<=2;k++)box(.32,.014,1.2,x+k*.7,.15,z+3.1,M('#f3e7d3'));
}
for(const z of [-9,9]) for(let x=-40;x<41;x+=4.5)box(1.9,.015,.06,x,.148,z,M('#eee2c6'));
for(const zz of [8.05,9.95]){
  box(84,.04,.095,0,.185,zz,M('#c9a67b',{metalness:.55}));
  for(let x=-41;x<42;x+=1.5)box(.25,.018,2.05,x,.158,9,mats.darkIron);
}
for(const x of [-36,-19,-1,18,36]){
  // Drain covers and the slight messiness of an old working street.
  box(.65,.012,.4,x,.15,-11.38,mats.darkIron);
}

const palette=['#dba78c','#d7c594','#bbceb9','#b4cbd0','#d7a0a0','#e4bf9c','#a9bea1','#d6b2a6'];
function townHouse(x,z,w,d,h,color,shop=false){
  const root=new THREE.Group(); root.position.set(x,0,z); city.add(root);
  const wall=M(color), trim=M('#f5e7d0'), roof=M(pick(['#745d5b','#66716c','#77645b']));
  box(w,h,d,0,h/2+.18,0,wall,root);
  box(w+.25,.19,d+.3,0,h+.26,0,trim,root);
  box(w+.15,.28,d+.1,0,h+.43,0,roof,root);
  box(w+.25,.21,d+.3,0,.25,0,trim,root);
  const front=d/2+.014, floors=h>6?2:1;
  const count=w>4.2?3:2;
  for(let f=0;f<floors;f++){
    const yy=2.35+f*2.35;
    for(let j=0;j<count;j++){
      const xx=(j-(count-1)/2)*((w-.85)/count);
      box(.69,1.12,.065,xx,yy,front,mats.window,root);
      box(.82,.08,.1,xx,yy+.61,front+.04,trim,root);
      box(.82,.075,.13,xx,yy-.59,front+.05,trim,root);
      box(.12,1.2,.085,xx-.45,yy,front+.05,mats.shutter,root);
      box(.12,1.2,.085,xx+.45,yy,front+.05,mats.shutter,root);
      box(.035,.9,.08,xx,yy,front+.07,trim,root);
    }
  }
  if(h>5.8){
    const by=3.48,bz=front+.67;
    box(w+.18,.12,1.38,0,by-.08,bz-.32,mats.darkIron,root);
    for(let xx=-w/2;xx<=w/2+.01;xx+=.38){
      line([xx,by,bz],[xx,by+.72,bz],.022,mats.iron,root);
      if(Math.round((xx+w/2)/.38)%2===0){
        const curl=mesh(new THREE.TorusGeometry(.12,.016,4,8,Math.PI*1.4),mats.iron,root);
        curl.position.set(xx,by+.38,bz);curl.rotation.z=.3;
      }
    }
    line([-w/2,by+.75,bz],[w/2,by+.75,bz],.035,mats.iron,root);
    for(const xx of [-w/2,w/2])line([xx,by,bz],[xx,by+.78,bz],.06,mats.iron,root);
  }
  box(.76,1.42,.08,0,.97,front+.025,shop?M('#467275'):mats.door,root);
  sphere(.055,.28,1,front+.1,mats.gold,root);
  if(shop){
    box(w*.87,.23,.8,0,1.65,front+.42,M(pick(['#b35a55','#557b78','#e0b379','#80966e'])),root);
    sign(pick(['CAFÉ DU COIN','MAISON BLEUE','JAZZ & JOY','PRALINES','FLEUR DE LIS']),x,1.95,z+front+.11,w*.68,0,'#35545b');
  }
  // Cast-iron wall brackets and little plants distinguish the individual façades.
  for(const xx of [-w*.38,w*.38]){
    box(.35,.18,.27,xx,.34,front+.26,M('#a27665'),root);
    sphere(.24,xx,.57,front+.25,pick([mats.leafA,mats.leafB,mats.leafC]),root);
  }
  if(rand()>.6){
    cyl(.16,.18,.38,-w*.27,h+.68,0,M('#8d7467'),root);
  }
  return root;
}
function blockRow(minX,maxX,z,shopChance=.25){
  const usable=maxX-minX-.6; let x=minX+.35;
  while(x<maxX-2.1){
    const w=Math.min(between(2.6,4.4),maxX-x-.35);
    const h=between(5.1,7.5), d=between(5.6,7.1);
    townHouse(x+w/2,z,w,d,h,pick(palette),rand()<shopChance);
    x+=w+.12;
  }
}
for(const [a,b] of [[-41,-31.2],[-26.7,-12.2],[-7.8,5.8],[31.2,41]])blockRow(a,b,-17.5,.31);
for(const [a,b] of [[-41,-31.2],[-26.7,-12.2],[-7.8,5.8],[31.2,41]])blockRow(a,b,.1,.49);
// Rear-row rooflines extend the miniature beyond the main streets.
for(let x=-40;x<5;x+=5.8) townHouse(x,-29.6,4.7,4.2,between(3.4,5),pick(palette));
for(let x=31;x<41;x+=4.7)townHouse(x,-29.3,4.2,4,between(3.6,5.5),pick(palette));

// Saint Louis Cathedral, its three spires and the quiet courtyard behind Jackson Square.
const cathedral=new THREE.Group(); cathedral.position.set(18,0,-19);city.add(cathedral);
const ivory=M('#eadcc7'), ivoryLight=M('#fff3dc'), slate=M('#738087'), archDark=M('#5b6871');
box(13,7.6,7.6,0,4,0,ivory,cathedral);
box(13.7,.34,8.2,0,7.9,0,ivoryLight,cathedral);
box(12.8,1.1,.65,0,8.55,3.65,ivory,cathedral);
// Triangular pediment in the silhouette.
const ped=new THREE.Shape();ped.moveTo(-4.3,0);ped.lineTo(0,2.1);ped.lineTo(4.3,0);ped.closePath();
const pg=new THREE.ExtrudeGeometry(ped,{depth:.65,bevelEnabled:false});
const pm=mesh(pg,ivoryLight,cathedral);pm.position.set(0,7.6,3.35);
for(const xx of [-5.5,0,5.5]){
  const central=xx===0;
  const tw=central?3.2:2.7;
  box(tw,central?6.1:5.3,3,xx,central?10.9:10.5,3.2,ivoryLight,cathedral);
  box(tw+.35,.28,3.3,xx,central?14.1:13.25,3.2,ivory,cathedral);
  const roof=mesh(new THREE.ConeGeometry(central?2.22:1.89,central?4.8:4.1,4),slate,cathedral);
  roof.position.set(xx,central?16.65:15.42,3.2);roof.rotation.y=Math.PI/4;
  sphere(.22,xx,central?19.16:17.55,3.2,mats.gold,cathedral);
  for(const y of central?[10.6,12.4]:[10.6]){
    box(.55,.95,.06,xx,y,4.74,archDark,cathedral);
    box(.72,.08,.08,xx,y+.52,4.79,ivory,cathedral);
  }
}
for(const xx of [-3.55,0,3.55]){
  box(1.45,3.6,.12,xx,2.05,3.88,archDark,cathedral);
  const top=mesh(new THREE.TorusGeometry(.74,.17,6,20,Math.PI),ivoryLight,cathedral);
  top.position.set(xx,3.85,3.96);top.rotation.z=0;
  line([xx-.94,.28,3.95],[xx-.94,3.85,3.95],.13,ivoryLight,cathedral);
  line([xx+.94,.28,3.95],[xx+.94,3.85,3.95],.13,ivoryLight,cathedral);
}
const rose=mesh(new THREE.TorusGeometry(.86,.13,8,24),ivoryLight,cathedral);
rose.position.set(0,6.45,3.98);rose.castShadow=false;
sphere(.57,0,6.45,3.94,M('#92adb2'),cathedral);
for(let k=0;k<8;k++){const a=k*Math.PI/4;line([0,6.45,4.01],[.73*Math.cos(a),6.45+.73*Math.sin(a),4.01],.035,ivoryLight,cathedral);}

// Jackson Square: paths, fenced gardens, the equestrian statue and oak shade.
const sq={x:18,z:0};
box(17,.17,14,sq.x,.21,sq.z,mats.grass);
box(1.3,.02,14,sq.x,.32,sq.z,mats.paleStone);
box(17,.02,1.3,sq.x,.33,sq.z,mats.paleStone);
for(const [x,z] of [[13,-3.2],[23,-3.2],[13,3.2],[23,3.2]]){
  const bed=mesh(new THREE.CylinderGeometry(1.8,1.8,.09,12),mats.grassLight); bed.position.set(x,.34,z);
  for(let k=0;k<9;k++){const a=k*2.4,rr=.9*Math.sqrt(rand());sphere(.11,x+Math.cos(a)*rr,.46,z+Math.sin(a)*rr,pick([mats.red,mats.gold,mats.white]));}
}
function fenceEdge(a,b,n){
  line([a[0],.38,a[1]],[b[0],.38,b[1]],.038,mats.iron);
  line([a[0],1.28,a[1]],[b[0],1.28,b[1]],.04,mats.iron);
  for(let i=0;i<=n;i++){
    const t=i/n,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;
    line([x,.35,z],[x,1.42,z],.027,mats.iron);
    sphere(.056,x,1.47,z,mats.gold);
  }
}
fenceEdge([9.5,-7],[26.5,-7],36);fenceEdge([9.5,-7],[9.5,7],29);fenceEdge([26.5,-7],[26.5,7],29);
fenceEdge([9.5,7],[16.5,7],15);fenceEdge([19.5,7],[26.5,7],15);
for(const x of [16.4,19.6])cyl(.13,.18,2.4,x,1.5,7,mats.iron);
// Monument pedestal and intentionally tiny horse silhouette.
box(2.3,.52,2.3,18,.62,0,mats.stone);box(1.6,1.1,1.6,18,1.36,0,mats.paleStone);
const bronze=M('#706b55',{metalness:.3});
roundBox(1.8,.66,.6,.14,18,2.18,0,bronze);
sphere(.34,18.86,2.44,0,bronze);
for(const x of [17.32,18.55])for(const z of [-.21,.21])line([x,1.8,z],[x-.12,1.5,z],.09,bronze);
cyl(.12,.18,.85,17.55,2.84,0,bronze);
sphere(.2,17.55,3.32,0,bronze);

// Oaks with low, spreading canopies and strands of Spanish moss.
function oak(x,z,s=1){
  const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);city.add(g);
  cyl(.23,.36,3.9,0,2.08,0,mats.trunk,g,9);
  for(const [dx,dz,dy] of [[-1.1,0,4.1],[1.2,.35,4.25],[0,-1.1,4.35],[-.6,1.05,4.05]]){
    line([0,3.2,0],[dx,dy,dz],.16,mats.trunk,g);
    for(let j=0;j<3;j++)sphere(between(.85,1.2),dx+between(-.65,.65),dy+between(-.3,.5),dz+between(-.6,.6),pick([mats.leafA,mats.leafB,mats.leafC]),g);
  }
  for(let k=0;k<9;k++){
    const a=k*2.399,rr=between(.8,2.4),mx=Math.cos(a)*rr,mz=Math.sin(a)*rr;
    const strand=tube([[mx,4.18,mz],[mx+.12,3.65,mz+.1],[mx-.09,3.1-between(0,.6),mz+.14]],.026,mats.moss,g,6);
    strand.castShadow=false;
  }
  animated.trees.push({obj:g,phase:between(0,6.28),base:g.rotation.z});return g;
}
for(const [x,z,s] of [[11,-5,1],[25,-5,.95],[11,5,.94],[25,5,1.07],[-34,5,.9],[-23,5,.85],[-4,5,.8],[35,5,.95],[-34,-24,.77],[-20,-24,.88],[-2,-24,.8],[36,-24,.83]])oak(x,z,s);
function shrub(x,z,r=.45){sphere(r,x,.4,z,pick([mats.leafA,mats.leafB,mats.leafC]));}
for(let i=0;i<40;i++){
  const x=between(10.4,25.6),z=between(-6,6);
  if(Math.abs(x-18)>1.2&&Math.abs(z)>1.1)shrub(x,z,between(.13,.32));
}

function lamp(x,z){
  const g=new THREE.Group();g.position.set(x,0,z);city.add(g);
  cyl(.085,.17,3.3,0,1.75,0,mats.iron,g);
  cyl(.23,.1,.29,0,3.52,0,mats.iron,g);
  const bulb=sphere(.28,0,3.8,0,mats.lamp,g);bulb.castShadow=false;
  const top=mesh(new THREE.ConeGeometry(.42,.37,4),mats.iron,g);top.position.y=4.16;top.rotation.y=Math.PI/4;
  animated.lamps.push(bulb);
}
for(const x of [-39,-33,-25,-17,-4,3,12,24,33,39]){
  lamp(x,6.3);if(x!==12&&x!==24)lamp(x,-12);
}
for(const z of [-22,1])for(const x of [-31.5,-7.5,31.5])lamp(x,z);
function bench(x,z,rot=0){
  const g=new THREE.Group();g.position.set(x,.35,z);g.rotation.y=rot;city.add(g);
  box(1.35,.14,.48,0,.48,0,M('#8d6755'),g);
  box(1.35,.48,.12,0,.79,-.24,M('#8d6755'),g);
  for(const xx of [-.53,.53]){box(.07,.45,.45,xx,.23,0,mats.iron,g);box(.07,.49,.1,xx,.62,-.24,mats.iron,g);}
}
for(const [x,z,r] of [[12.1,0,Math.PI/2],[23.9,0,-Math.PI/2],[17,-5,0],[19,5,Math.PI]])bench(x,z,r);

// Small sidewalks have café life, iron planters and hand-lettered signs.
for(const [x,z] of [[-24,5],[-20,5],[-2,5],[3,5],[35,5]]){
  const umbrella=M(pick(['#f4d9b2','#bd6661','#e2bd79','#6f9997']));
  cyl(.055,.055,2.15,x,1.36,z,mats.iron);
  const canopy=mesh(new THREE.ConeGeometry(1.18,.55,8),umbrella);canopy.position.set(x,2.58,z);
  cyl(.53,.53,.08,x,.78,z,mats.stone);cyl(.055,.07,.65,x,.5,z,mats.iron);
  for(const a of [0,Math.PI/2,Math.PI,Math.PI*1.5]){
    const cx=x+Math.cos(a)*1,cz=z+Math.sin(a)*1;
    box(.37,.1,.39,cx,.45,cz,M('#8f715f'));
    cyl(.04,.045,.35,cx,.23,cz,mats.iron);
  }
}
function streetSign(x,z,top,bottom){
  cyl(.05,.075,3.5,x,1.9,z,mats.iron);
  sign(top,x,3.39,z,2.2,0,'#2b5d61');
  sign(bottom,x,3.05,z,1.95,Math.PI/2,'#2b5d61');
}
streetSign(-27,6.1,'ROYAL ST','ST PETER'); streetSign(-8,6.1,'BOURBON ST','ST LOUIS');
streetSign(30.9,-6.5,'DECATUR ST','ST ANN');
// A balcony band where locals would look down toward the street.
for(const x of [-36,-22,-3,35]){
  const banner=sign(pick(['LIVE JAZZ','BEIGNETS','FRENCH QUARTER','OPEN LATE']),x,4.55,3.75,2.1,0,'#865547');
  banner.castShadow=false;
}

// The red Canal Streetcar: wheels, brass trim, windows and overhead pole.
const streetcar=new THREE.Group();city.add(streetcar);
const streetRed=M('#a94949'),streetCream=M('#efddb3'),streetDark=M('#23383e');
roundBox(6.7,2.25,1.85,.17,0,1.69,0,streetRed,streetcar);
box(6.55,.28,1.96,0,2.92,0,streetCream,streetcar);
roundBox(7,.24,2.15,.1,0,3.08,0,streetRed,streetcar);
box(6.3,.1,1.94,0,.52,0,streetDark,streetcar);
for(const side of [-1,1]){
  for(let j=-2;j<=2;j++){
    box(.77,.86,.045,j*1.03,2.04,side*.95,M('#9fc0c3',{metalness:.12,roughness:.24}),streetcar);
    box(.04,.9,.09,j*1.03-.41,2.04,side*1.0,streetCream,streetcar);
  }
  box(6.45,.07,.1,0,1.43,side*1.03,mats.gold,streetcar);
  for(const xx of [-2.25,2.25]){
    const wheel=mesh(new THREE.CylinderGeometry(.33,.33,.13,12),streetDark,streetcar);
    wheel.rotation.x=Math.PI/2;wheel.position.set(xx,.51,side*.83);animated.wheels.push({kind:'wheel',obj:wheel});
  }
}
for(const xx of [-3.35,3.35]){
  box(.1,1.3,1.48,xx,1.95,0,streetCream,streetcar);
  sphere(.16,xx*1.017,1.2,0,mats.lamp,streetcar);
}
line([-.65,3.18,0],[.45,4.05,0],.055,streetDark,streetcar);
line([.45,4.05,0],[1.35,3.2,0],.055,streetDark,streetcar);
sign('CANAL',0,2.85,1.04,1.35,0,'#86434a',streetcar);

function makeCar(color){
  const g=new THREE.Group();city.add(g);
  roundBox(2.75,.58,1.26,.22,0,.63,0,M(color),g);
  roundBox(1.52,.58,1.12,.17,-.13,1.04,0,M(color),g);
  box(.59,.35,.04,-.36,1.08,.58,M('#7cabb0',{metalness:.18,roughness:.2}),g);
  box(.59,.35,.04,-.36,1.08,-.58,M('#7cabb0',{metalness:.18,roughness:.2}),g);
  for(const xx of [-.84,.86])for(const zz of [-.59,.59]){
    const wh=mesh(new THREE.CylinderGeometry(.25,.25,.12,10),mats.darkIron,g);
    wh.rotation.x=Math.PI/2;wh.position.set(xx,.35,zz);
  }
  for(const xx of [-1.37,1.37])for(const zz of [-.42,.42])sphere(.08,xx,.66,zz,xx>0?mats.lamp:mats.red,g);
  return g;
}
function route(pts){return new THREE.CatmullRomCurve3(pts.map(([x,z])=>new THREE.Vector3(x,0,z)),true,'catmullrom',.22);}
const routes=[
  route([[-37,-9],[-29,-9],[-29,-25],[-10,-25],[-10,-9],[-37,-9]]),
  route([[-10,-9],[8,-9],[8,9],[-10,9]]),
  route([[29,-9],[38,-9],[38,9],[29,9]]),
  route([[-29,-27],[8,-27],[8,-9],[-29,-9]])
];
['#eac9a6','#648681','#c77760','#8aa8a0','#d7aa70','#786b81'].forEach((c,i)=>{
  const g=makeCar(c);animated.cars.push({obj:g,route:routes[i%routes.length],t:i*.191,speed:between(.018,.031)});
});

// A miniature paddle steamer moving slowly with the Mississippi.
const boat=new THREE.Group();boat.position.set(10,.2,24.1);city.add(boat);
const hullShape=new THREE.Shape();
hullShape.moveTo(-7,-1.05);hullShape.lineTo(5.4,-1.05);hullShape.lineTo(7.25,-.2);hullShape.lineTo(5.5,.9);hullShape.lineTo(-6.6,.9);hullShape.closePath();
const hullGeom=new THREE.ExtrudeGeometry(hullShape,{depth:2.7,bevelEnabled:true,bevelSize:.2,bevelThickness:.2,bevelSegments:1});
const hull=mesh(hullGeom,M('#e9dfc8'),boat);hull.rotation.x=Math.PI/2;hull.position.set(0,1.3,1.3);
box(12.4,.23,3.8,-.4,1.5,0,M('#a44f4b'),boat);
box(10.7,.19,3.35,-.7,3.22,0,mats.white,boat);
box(8.2,1.65,2.7,-.85,2.4,0,mats.white,boat);
box(9.7,.15,3,-.7,4.37,0,M('#a44f4b'),boat);
box(6.6,.97,2.2,-1.5,3.79,0,mats.white,boat);
box(2.5,1.08,1.6,-3.5,4.95,0,mats.white,boat);
for(const side of [-1,1]){
  for(let x=-4.2;x<3.8;x+=1.2){
    box(.58,.61,.035,x,2.45,side*1.38,mats.window,boat);
    box(.54,.5,.035,x,3.76,side*1.12,mats.window,boat);
  }
  for(let x=-6.1;x<5.4;x+=.72)line([x,4.44,side*1.49],[x,5.06,side*1.49],.026,mats.iron,boat);
  line([-6.1,5.06,side*1.49],[5.4,5.06,side*1.49],.036,mats.iron,boat);
}
for(const x of [-1.8,1.45]){
  cyl(.42,.52,2.15,x,5.48,0,M('#ad514b'),boat);
  cyl(.5,.45,.3,x,6.69,0,mats.darkIron,boat);
  for(let k=0;k<4;k++){
    const puff=sphere(.23+k*.05,x,7.2+k*.55,0,M('#eee6dd',{transparent:true,opacity:.49}),boat);
    puff.castShadow=false;animated.smoke.push({obj:puff,x,y:7.2+k*.55,z:0,phase:between(0,6.28)});
  }
}
const paddle=new THREE.Group();paddle.position.set(-4.1,1.55,2.1);boat.add(paddle);
for(let k=0;k<10;k++){
  const a=k*Math.PI/5;
  const slat=box(.24,.16,1.1,Math.cos(a)*1.08,Math.sin(a)*1.08,0,M('#ad514b'),paddle);
  slat.rotation.z=a;
  line([0,0,0],[Math.cos(a)*1.08,Math.sin(a)*1.08,0],.04,mats.gold,paddle);
}
const ring=mesh(new THREE.TorusGeometry(1.13,.07,6,40),mats.gold,paddle);ring.position.z=.56;
box(1.85,.8,.22,-4.1,1.75,2.78,M('#e4d1aa'),boat);
sign('QUEEN OF THE DELTA',-1.1,1.47,2.03,4.25,0,'#a65450',boat);
// Dock, piles, rope and a few crates are visible beside the steamer.
box(12,.22,2,-16,.34,17.9,M('#a48265'));
for(let x=-21.2;x<-10;x+=2.5)for(const z of [17.1,18.8])cyl(.16,.2,2.4,x,.8,z,M('#735a48'));
for(const [x,z] of [[-19,18],[-17.8,18],[-14.2,17.6]])box(.7,.55,.72,x,.75,z,M('#b3946d'));

// Humans: walkers actually take steps, diners sit and a musician holds a horn.
const skin=[M('#c89473'),M('#e2b188'),M('#a9785a'),M('#b78969')];
const clothes=[M('#bf665e'),M('#6f9991'),M('#e5c08b'),M('#4b6776'),M('#b5858c'),M('#657f65')];
function person(x,z,kind='walk',color=null){
  const g=new THREE.Group();g.position.set(x,.19,z);city.add(g);
  const shirt=color||pick(clothes),face=pick(skin),pants=pick([mats.darkIron,M('#746c66'),M('#a78a72')]);
  cyl(.26,.22,.69,0,1.02,0,shirt,g,7);
  sphere(.22,0,1.56,0,face,g);
  const hair=mesh(new THREE.SphereGeometry(.22,8,5,0,Math.PI*2,0,Math.PI*.52),pick([mats.darkIron,M('#5d493f'),M('#8a684f')]),g);hair.position.y=1.65;
  const leftLeg=new THREE.Group(),rightLeg=new THREE.Group();
  for(const [leg,xx] of [[leftLeg,-.12],[rightLeg,.12]]){
    leg.position.set(xx,.7,0);g.add(leg);cyl(.075,.07,.65,0,-.31,0,pants,leg,6);
    box(.13,.08,.22,0,-.65,.06,mats.darkIron,leg);
  }
  const arms=[];
  for(const xx of [-.3,.3]){
    const a=new THREE.Group();a.position.set(xx,1.28,0);g.add(a);
    cyl(.065,.06,.53,0,-.28,0,shirt,a,6);arms.push(a);
  }
  if(kind==='sit'){
    leftLeg.rotation.x=-1.3;rightLeg.rotation.x=-1.3;g.position.y=-.24;
  }
  if(kind==='music'){
    arms[0].rotation.x=-1.1;arms[1].rotation.x=-1;
    cyl(.04,.09,.5,.28,1.15,.4,mats.gold,g,7).rotation.x=Math.PI/2;
    sphere(.12,.27,1.16,.72,mats.gold,g);
  }
  animated.people.push({obj:g,leftLeg,rightLeg,arms,kind,phase:between(0,6.28),baseX:x,baseZ:z,speed:between(.32,.7),dir:pick([-1,1])});
  return g;
}
for(const [x,z] of [[-39,4.2],[-36,4.2],[-25,4.2],[-20,4.2],[-17,4.2],[-7,4.2],[-4,4.2],[1,4.2],[5,4.2],[33,4.2],[37,4.2],[-37,-11.5],[-23,-11.5],[-16,-11.5],[-5,-11.5],[2,-11.5],[33,-11.5],[38,-11.5],[12,-2.4],[24,2.2],[16,4.4],[20,-4.7]])person(x,z,'walk');
for(const [x,z] of [[-24,6],[-20,6],[-2,6],[3,6],[35,6],[16.9,5],[19.2,5],[12.3,0],[23.7,0]])person(x,z,'sit');
person(-20.5,3.5,'music',M('#f0ca7a'));
person(-19.7,3.7,'sit');person(-21.4,3.5,'sit');
for(let k=0;k<8;k++)person(-20+between(-2,2),-2+between(-1.8,1.8),'walk');
// A tiny dog follows a walker by the river.
const dog=new THREE.Group();dog.position.set(-5,.18,13.7);city.add(dog);
roundBox(.52,.28,.23,.09,0,.25,0,M('#a2785c'),dog);
sphere(.16,.33,.34,0,M('#a2785c'),dog);
for(const x of [-.18,.18])for(const z of [-.08,.08])cyl(.035,.035,.25,x,.08,z,M('#a2785c'),dog,5);
line([-.26,.34,0],[-.47,.55,.08],.035,M('#a2785c'),dog);

// Overhead wire, birds, clouds and flecks of warm air give the scene its scale.
line([-42,4.58,9],[42,4.58,9],.012,M('#697b7b'));
for(const x of [-39,-18,5,25,40]){
  cyl(.04,.06,4.7,x,2.4,11.8,mats.iron);
  line([x,4.65,11.8],[x,4.58,9],.025,mats.iron);
}
for(let i=0;i<5;i++){
  const g=new THREE.Group();g.position.set(between(-30,36),between(19,28),between(-29,-19));scene.add(g);
  for(let j=0;j<4;j++){
    const p=sphere(between(1.8,3.1),j*2.2,between(-.4,.4),between(-.7,.7),M('#ffeddd',{transparent:true,opacity:.72}),g);
    p.castShadow=false;
  }
  animated.clouds.push({obj:g,x:g.position.x,speed:between(.05,.12)});
}
for(let k=0;k<8;k++){
  const g=new THREE.Group();scene.add(g);
  const wing=M('#4e6872');
  line([-.38,0,0],[0,.12,0],.035,wing,g);line([0,.12,0],[.38,0,0],.035,wing,g);
  g.position.set(between(-28,30),between(12,24),between(-30,-10));
  animated.birds.push({obj:g,baseY:g.position.y,phase:between(0,6.28),speed:between(.5,1)});
}
const stars=[];
for(let k=0;k<60;k++){
  const m=new THREE.MeshBasicMaterial({color:'#fff4cd',transparent:true,opacity:0,depthWrite:false});
  const s=mesh(new THREE.SphereGeometry(between(.025,.07),5,4),m,scene);
  s.position.set(between(-70,70),between(17,52),between(-90,-42));s.castShadow=false;stars.push(s);
}

const places=[
  {id:'square',name:'Jackson Square',tag:'THE HEART OF THE QUARTER',copy:'Oaks and ironwork frame Saint Louis Cathedral. A brass band seems to be just around the corner.',pos:new THREE.Vector3(18,3.5,0),label:new THREE.Vector3(18,10.5,-1.5)},
  {id:'quarter',name:'The French Quarter',tag:'BALCONIES & BACKSTREETS',copy:'Pastel façades, wrought iron galleries, café tables and the soft green drape of Spanish moss.',pos:new THREE.Vector3(-18,2,-14),label:new THREE.Vector3(-20,8,-14)},
  {id:'streetcar',name:'Canal Streetcar',tag:'A LITTLE RED LANDMARK',copy:'Watch the red streetcar roll under its overhead wire, crossing the old street grid one block at a time.',pos:new THREE.Vector3(-17,1,9),label:new THREE.Vector3(-17,6,9)},
  {id:'river',name:'Mississippi River',tag:'THE CITY’S MOVING EDGE',copy:'A paddle steamer noses along the water while the broad river turns the sky into ripples of copper.',pos:new THREE.Vector3(10,2,23),label:new THREE.Vector3(10,8,23)}
];
const placesEl=document.getElementById('places'),hotspotLayer=document.getElementById('hotspot-layer');
let selected=null,fly=null,tourIndex=0;
for(let i=0;i<places.length;i++){
  const p=places[i];
  const row=document.createElement('button');row.className='place';row.innerHTML=`<span class="place-index">0${i+1}</span><span class="place-name">${p.name}</span><span class="place-arrow">↗</span>`;
  row.addEventListener('click',()=>selectPlace(p));placesEl.appendChild(row);p.row=row;
  const h=document.createElement('button');h.className='hotspot';h.innerHTML=`<span class="star">✦</span>${p.name}`;
  h.addEventListener('click',()=>selectPlace(p));hotspotLayer.appendChild(h);p.hotspot=h;
}
function selectPlace(p){
  selected=p;for(const q of places)q.row.classList.toggle('active',q===p);
  document.getElementById('detail-kicker').textContent=p.tag;
  document.getElementById('detail-title').textContent=p.name;
  document.getElementById('detail-copy').textContent=p.copy;
  document.getElementById('detail-card').classList.add('visible');
  const delta=camera.position.clone().sub(controls.target).multiplyScalar(.61);
  fly={startPos:camera.position.clone(),startTarget:controls.target.clone(),endPos:p.pos.clone().add(delta),endTarget:p.pos.clone(),start:performance.now(),duration:1450};
}
function reset(){selected=null;for(const q of places)q.row.classList.remove('active');document.getElementById('detail-card').classList.remove('visible');fly={startPos:camera.position.clone(),startTarget:controls.target.clone(),endPos:homePosition.clone(),endTarget:new THREE.Vector3(),start:performance.now(),duration:1450};camera.zoom=1;camera.updateProjectionMatrix();}
document.getElementById('reset-button').addEventListener('click',reset);
document.getElementById('close-detail').addEventListener('click',()=>document.getElementById('detail-card').classList.remove('visible'));
document.getElementById('tour-button').addEventListener('click',()=>{selectPlace(places[tourIndex%places.length]);tourIndex++;});
controls.addEventListener('start',()=>{fly=null;});

const moodPresets={
  golden:{bg:'#d8c6b9',sun:'#ffbd80',hemi:'#fff0d8',fill:'#b8dbe0',sunPower:3.3,hemiPower:2.25,fillPower:1.2,exposure:1.48,night:0,window:.18,stars:0,label:'GOLDEN HOUR'},
  dusk:{bg:'#9babb9',sun:'#efa47a',hemi:'#c1d4e3',fill:'#8eaadb',sunPower:1.8,hemiPower:1.45,fillPower:.95,exposure:1.26,night:.55,window:.8,stars:.15,label:'BLUE HOUR'},
  night:{bg:'#34475d',sun:'#9bb4db',hemi:'#809db8',fill:'#769dcd',sunPower:.45,hemiPower:.75,fillPower:.55,exposure:1.25,night:1,window:1.95,stars:.92,label:'AFTER DARK'}
};
let mood='golden';
for(const b of document.querySelectorAll('[data-mood]'))b.addEventListener('click',()=>{
  mood=b.dataset.mood;document.getElementById('time-label').textContent=moodPresets[mood].label;
  document.querySelectorAll('[data-mood]').forEach(x=>x.classList.toggle('active',x===b));
});

function resize(){
  const w=wrap.clientWidth,h=wrap.clientHeight,aspect=w/h;
  const size=Math.max(84,101/aspect);
  camera.left=-size*aspect/2;camera.right=size*aspect/2;camera.top=size/2;camera.bottom=-size/2;
  camera.updateProjectionMatrix();renderer.setSize(w,h);
}
window.addEventListener('resize',resize);resize();
const clock=new THREE.Clock();const tmp=new THREE.Vector3();
function updateHotspots(){
  for(const p of places){
    tmp.copy(p.label).project(camera);
    const x=(tmp.x*.5+.5)*wrap.clientWidth,y=(-tmp.y*.5+.5)*wrap.clientHeight;
    p.hotspot.style.left=`${x}px`;p.hotspot.style.top=`${y}px`;
    p.hotspot.style.opacity=tmp.z>1||x<40||x>wrap.clientWidth-40||y<70||y>wrap.clientHeight-30?0:1;
    p.hotspot.style.pointerEvents=p.hotspot.style.opacity==='0'?'none':'auto';
  }
}
function animate(){
  requestAnimationFrame(animate);
  const dt=Math.min(clock.getDelta(),.05),t=clock.elapsedTime;
  waterMaterial.uniforms.uTime.value=t;
  const target=moodPresets[mood],k=.035;
  scene.background.lerp(new THREE.Color(target.bg),k);scene.fog.color.copy(scene.background);
  sunLight.color.lerp(new THREE.Color(target.sun),k);hemi.color.lerp(new THREE.Color(target.hemi),k);fill.color.lerp(new THREE.Color(target.fill),k);
  sunLight.intensity=THREE.MathUtils.lerp(sunLight.intensity,target.sunPower,k);
  hemi.intensity=THREE.MathUtils.lerp(hemi.intensity,target.hemiPower,k);
  fill.intensity=THREE.MathUtils.lerp(fill.intensity,target.fillPower,k);
  renderer.toneMappingExposure=THREE.MathUtils.lerp(renderer.toneMappingExposure,target.exposure,k);
  waterMaterial.uniforms.uNight.value=THREE.MathUtils.lerp(waterMaterial.uniforms.uNight.value,target.night,k);
  mats.window.emissiveIntensity=THREE.MathUtils.lerp(mats.window.emissiveIntensity,target.window,k);
  mats.lamp.emissiveIntensity=THREE.MathUtils.lerp(mats.lamp.emissiveIntensity,mood==='night'?3.6:mood==='dusk'?2.1:1.1,k);
  for(const s of stars)s.material.opacity=THREE.MathUtils.lerp(s.material.opacity,target.stars,k);
  streetcar.position.set(Math.sin(t*.18)*32,.0,9);
  streetcar.rotation.y=Math.cos(t*.18)<0?Math.PI:0;
  for(const c of animated.cars){
    c.t=(c.t+dt*c.speed)%1;
    const p=c.route.getPointAt(c.t),v=c.route.getTangentAt(c.t);
    c.obj.position.set(p.x,0,p.z);c.obj.rotation.y=Math.atan2(-v.z,v.x);
  }
  boat.position.x=10+Math.sin(t*.12)*2.1;
  boat.rotation.y=Math.sin(t*.18)*.035;
  paddle.rotation.z-=dt*1.8;
  for(const p of animated.people){
    if(p.kind==='walk'){
      const step=t*5*p.speed+p.phase;
      p.leftLeg.rotation.x=Math.sin(step)*.42;p.rightLeg.rotation.x=-Math.sin(step)*.42;
      p.arms[0].rotation.x=-Math.sin(step)*.27;p.arms[1].rotation.x=Math.sin(step)*.27;
      p.obj.position.x=p.baseX+Math.sin(t*p.speed*.2+p.phase)*.75;
      p.obj.rotation.y=Math.cos(t*p.speed*.2+p.phase)>0?Math.PI/2:-Math.PI/2;
    }
  }
  dog.position.x=-5+Math.sin(t*.21)*.9;dog.rotation.z=Math.sin(t*5)*.04;
  for(const tr of animated.trees)tr.obj.rotation.z=tr.base+Math.sin(t*.5+tr.phase)*.018;
  for(const cl of animated.clouds)cl.obj.position.x=cl.x+Math.sin(t*cl.speed)*5;
  for(const b of animated.birds){b.obj.position.x+=dt*b.speed*.28;if(b.obj.position.x>45)b.obj.position.x=-45;b.obj.position.y=b.baseY+Math.sin(t*2+b.phase)*.13;b.obj.rotation.z=Math.sin(t*5+b.phase)*.18;}
  for(const s of animated.smoke){s.obj.position.y=s.y+(t*.45+s.phase)%2.1;s.obj.position.x=s.x+Math.sin(t*.55+s.phase)*.3;s.obj.material.opacity=Math.max(.05,.48-(s.obj.position.y-s.y)*.17);}
  for(const w of animated.wheels){if(w.kind==='wheel')w.obj.rotation.y+=dt*3;else w.obj.position.x=Math.sin(t*.5+w.phase)*.6;}
  if(fly){const p=Math.min(1,(performance.now()-fly.start)/fly.duration),e=1-Math.pow(1-p,3);camera.position.lerpVectors(fly.startPos,fly.endPos,e);controls.target.lerpVectors(fly.startTarget,fly.endTarget,e);if(p>=1)fly=null;}
  controls.update();updateHotspots();renderer.render(scene,camera);
}
animate();
setTimeout(()=>document.getElementById('loading').classList.add('hidden'),650);
