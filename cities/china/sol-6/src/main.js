import '@fontsource/noto-sans-sc/chinese-simplified-400.css';
import '@fontsource/noto-sans-sc/chinese-simplified-700.css';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import './style.css';

const mount = document.getElementById('scene');
const loading = document.getElementById('loading');
const toast = document.getElementById('toast');
const mobile = matchMedia('(max-width: 760px)');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(43, 1, 0.1, 280);
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.8));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.25;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
mount.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.055;
controls.minDistance = 13;
controls.maxDistance = 68;
controls.maxPolarAngle = Math.PI * 0.485;
controls.minPolarAngle = 0.26;
controls.enablePan = true;
controls.panSpeed = 0.65;
controls.target.set(0, 1.1, 0);
camera.position.set(23, 18.5, 24);
controls.update();

let seed = 281106;
function rand() { seed = (1664525 * seed + 1013904223) >>> 0; return seed / 4294967296; }
function range(a, b) { return a + (b - a) * rand(); }
function pick(a) { return a[Math.floor(rand() * a.length)]; }
function material(color, roughness = 0.8, metalness = 0.0, extra = {}) { return new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra }); }
const M = {
  base: material(0x172938), baseSide: material(0x102131), rim: material(0xb38a62, .4, .6),
  earth: material(0x5b5148), soil: material(0x665c4e), land: material(0x8f8b71), grass: material(0x5b725f), grassLight: material(0x849474),
  road: material(0x454d50), roadEdge: material(0xabb0a1), dash: material(0xeadbb5, .9), pavement: material(0xb9ad90),
  rail: material(0xd6d3c6, .35, .5), railDark: material(0x555b5f, .5, .4),
  timber: material(0x754936), timberLight: material(0xad7046), roof: material(0x3e4145), roofWarm: material(0x614638),
  lantern: material(0xffb958, .5, .1, { emissive: 0xff8c38, emissiveIntensity: 1.9 }),
  foliage: [material(0x456855), material(0x5d7b62), material(0x718b6a), material(0x3c5b50)],
  trunk: material(0x554b41),
  white: material(0xe3ddd0), cream: material(0xd3c5a8), bronze: material(0xa2724f),
  glass: material(0x7dabb4, .25, .6), glassDark: material(0x385b6b, .25, .5),
  red: material(0xb95343), taxi: material(0xe1ad59), bus: material(0xd8e5dc),
};
const unit = new THREE.BoxGeometry(1, 1, 1);
const sphere = new THREE.SphereGeometry(1, 8, 6);
const cylinder = new THREE.CylinderGeometry(1, 1, 1, 8);
const root = new THREE.Group(); scene.add(root);
const animated = { trees: [], walkers: [], cars: [], boats: [], clouds: [], particles: [], metro: [], glow: [] };
const winLit = [], winDark = [];
const landmark = {
  overview: { target: new THREE.Vector3(0, 1.2, 0), camera: new THREE.Vector3(23, 18.5, 24) },
  hongya: { target: new THREE.Vector3(2.3, 2.4, 3.0), camera: new THREE.Vector3(11.8, 9.1, 14.6) },
  liziba: { target: new THREE.Vector3(-7.25, 2.2, 0.1), camera: new THREE.Vector3(-12, 8.4, 10.5) },
  chaotianmen: { target: new THREE.Vector3(8.7, 2.2, 0.2), camera: new THREE.Vector3(18.4, 9.5, 11.4) },
  jiefangbei: { target: new THREE.Vector3(-1.25, 1.6, -1), camera: new THREE.Vector3(6.0, 7.7, 8.8) }
};
const labels = {
  hongya: new THREE.Vector3(2.3, 4.5, 3.8),
  liziba: new THREE.Vector3(-7.25, 5.1, 0.1),
  chaotianmen: new THREE.Vector3(8.9, 6.3, .25),
  jiefangbei: new THREE.Vector3(-1.25, 3.75, -1.2)
};
const labelElements = [...document.querySelectorAll('.scene-label')];
let targetNight = 0, night = 0, focusTween = null, time = 0;

function cube(parent, x, y, z, w, h, d, mat, shadows = true) {
  const mesh = new THREE.Mesh(unit, mat);
  mesh.position.set(x, y, z); mesh.scale.set(w, h, d);
  mesh.castShadow = shadows; mesh.receiveShadow = true;
  parent.add(mesh); return mesh;
}
function ball(parent, x, y, z, r, mat, sx = 1, sy = 1, sz = 1) {
  const mesh = new THREE.Mesh(sphere, mat);
  mesh.position.set(x, y, z); mesh.scale.set(r*sx, r*sy, r*sz);
  mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh); return mesh;
}
function pole(parent, x, y, z, r, h, mat, sides = 8) {
  const geo = sides === 8 ? cylinder : new THREE.CylinderGeometry(1, 1, 1, sides);
  const mesh = new THREE.Mesh(geo, mat); mesh.position.set(x,y,z); mesh.scale.set(r,h,r);
  mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh); return mesh;
}
function lineTube(parent, points, radius, mat, segments = 40) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
  const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, segments, radius, 6, false), mat);
  mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh); return mesh;
}
function polygon(parent, points, baseY, depth, topMat, sideMat, bevel = 0) {
  const shape = new THREE.Shape();
  points.forEach(([x,z],i)=>i ? shape.lineTo(x,-z) : shape.moveTo(x,-z));
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, steps: 1, curveSegments: 8, material: 0, extrudeMaterial: 1 });
  geo.rotateX(-Math.PI/2);
  const mesh = new THREE.Mesh(geo, [topMat, sideMat]);
  mesh.position.y = baseY; mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh);
  return mesh;
}
function roundedShape(w,h,r) {
  const s = new THREE.Shape(); const x=-w/2,y=-h/2;
  s.moveTo(x+r,y); s.lineTo(x+w-r,y); s.quadraticCurveTo(x+w,y,x+w,y+r);
  s.lineTo(x+w,y+h-r); s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
  s.lineTo(x+r,y+h); s.quadraticCurveTo(x,y+h,x,y+h-r);
  s.lineTo(x,y+r); s.quadraticCurveTo(x,y,x+r,y); return s;
}
function createText(text, x, y, z, width, height, bg = '#473e39', fg = '#f7d397', rotation = 0) {
  const canvas = document.createElement('canvas'); canvas.width = 512; canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = bg; ctx.fillRect(0,0,512,128);
  ctx.strokeStyle = 'rgba(255,220,160,.55)'; ctx.lineWidth = 5; ctx.strokeRect(8,8,496,112);
  ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = text.length > 5 ? '700 48px \"Noto Sans SC\", sans-serif' : '700 66px \"Noto Sans SC\", sans-serif';
  ctx.fillText(text,256,65);
  const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace;
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width,height), new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide, transparent: false }));
  mesh.position.set(x,y,z); mesh.rotation.y = rotation; root.add(mesh); return mesh;
}

// A small museum-style base, with the two rivers visible on both sides of the peninsula.
function createBase() {
  const shape = roundedShape(32.4, 23.2, 1.15);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 1.05, bevelEnabled: true, bevelThickness: .12, bevelSize: .12, bevelSegments: 3, curveSegments: 8, material: 0, extrudeMaterial: 1 });
  geo.rotateX(-Math.PI/2);
  const slab = new THREE.Mesh(geo,[M.base,M.baseSide]); slab.position.y=-1.23; slab.castShadow=true; slab.receiveShadow=true; root.add(slab);
  const border = roundedShape(32.3,23.1,1.1).getPoints(80).map(p=>[p.x,-.055,-p.y]);
  lineTube(root,border,.018,M.rim,120);
  const waterMat = new THREE.ShaderMaterial({
    uniforms: { uTime:{ value:0 }, uNight:{ value:0 } },
    vertexShader:`varying vec2 vUv; varying vec3 vWorld; void main(){vUv=uv; vec4 wp=modelMatrix*vec4(position,1.);vWorld=wp.xyz;gl_Position=projectionMatrix*viewMatrix*wp;}`,
    fragmentShader:`uniform float uTime; uniform float uNight; varying vec2 vUv; varying vec3 vWorld;
    void main(){float wave=sin(vWorld.x*3.4+uTime*.65+sin(vWorld.z*1.3))*sin(vWorld.z*5.0-uTime*.83);
    float longWave=sin(vWorld.z*1.8+vWorld.x*.9-uTime*.45);
    float sheen=smoothstep(.67,.97,wave*.3+longWave*.24+.52);
    vec3 dusk=mix(vec3(.085,.285,.33),vec3(.19,.40,.44),vUv.y);
    vec3 dark=mix(vec3(.025,.09,.14),vec3(.07,.19,.23),vUv.y);
    vec3 col=mix(dusk,dark,uNight)+sheen*mix(vec3(.18,.22,.19),vec3(.28,.19,.11),uNight);
    col+=.018*sin(vWorld.x*12.+vWorld.z*3.+uTime)*sin(vWorld.z*9.-uTime*.8);
    gl_FragColor=vec4(col,1.);}`
  });
  const water = new THREE.Mesh(new THREE.PlaneGeometry(31.7,22.45,1,1),waterMat);
  water.rotation.x=-Math.PI/2; water.position.y=.015; water.receiveShadow=true; root.add(water);
  animated.waterMat=waterMat;
  const peninsula=[[-12.7,-5.2],[-12.6,2.0],[-10.2,2.7],[-6.5,3.15],[-3.3,3.4],[.2,3.75],[3.4,3.4],[6.2,2.9],[8.7,1.95],[11.5,.2],[9.0,-2.1],[6.3,-3.45],[2.0,-4.6],[-2.5,-5.3],[-7.8,-5.85]];
  polygon(root,peninsula,.04,.52,M.land,M.earth,.06);
  polygon(root,[[-15.5,7.4],[-12.0,7.2],[-8.3,7.65],[-4.0,7.1],[.2,6.9],[5.6,6.4],[10.2,6.6],[15.5,7.1],[15.5,10.8],[-15.5,10.8]],.02,.42,M.grass,M.soil,.06);
  polygon(root,[[-15.3,-9.15],[-8.2,-9.4],[-3.2,-9.6],[3.8,-9.7],[9.9,-9.4],[15.3,-9.15],[15.3,-10.8],[-15.3,-10.8]],.02,.32,M.grass,M.soil,.03);
  // Terraced mountain parks at the western end.
  polygon(root,[[-12.6,-4.7],[-12.5,1.65],[-10.3,2.2],[-8.4,1.5],[-9.1,-1.2],[-8.6,-3.7],[-10.0,-5.1]],.56,.40,M.grass,M.soil,.05);
  polygon(root,[[-12.0,-4.1],[-11.9,.75],[-10.8,1.3],[-9.8,.8],[-10.1,-2.0],[-9.8,-3.7]],.96,.34,M.grassLight,M.soil,.04);
  polygon(root,[[-11.6,-3.0],[-11.5,-.35],[-10.9,.4],[-10.3,-.1],[-10.5,-2.3]],1.30,.25,M.grass,M.soil,.02);
  // A small brass title on the front lip of the diorama.
  createText('重  庆  ·  CHONGQING',0,-.68,11.74,5.2,.48,'#172938','#dcb789');
}

function roadRibbon(curve, width, y, mat, samples=90) {
  const vertices=[], normals=[], indices=[];
  for(let i=0;i<=samples;i++){
    const t=i/samples,p=curve.getPoint(t), d=curve.getTangent(t).normalize(), nx=-d.z,nz=d.x;
    vertices.push(p.x+nx*width/2,y,p.z+nz*width/2,p.x-nx*width/2,y,p.z-nz*width/2);
    normals.push(0,1,0,0,1,0);
    if(i<samples){let k=i*2;indices.push(k,k+2,k+1,k+1,k+2,k+3);}
  }
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));geo.setAttribute('normal',new THREE.Float32BufferAttribute(normals,3));geo.setIndex(indices);
  const mesh=new THREE.Mesh(geo,mat);mesh.receiveShadow=true;root.add(mesh);return mesh;
}
function path(points,y=0) { return new THREE.CatmullRomCurve3(points.map(([x,z])=>new THREE.Vector3(x,y,z))); }
function road(points,width=.55,markers=true) {
  const c=path(points);roadRibbon(c,width,.577,M.road);
  roadRibbon(c,width+.14,.569,M.roadEdge);
  // Road itself is lifted a little over the edge strip.
  roadRibbon(c,width,.581,M.road);
  if(markers){for(let t=.035;t<.97;t+=.065){const a=c.getPoint(t),b=c.getPoint(Math.min(t+.026,1));lineTube(root,[[a.x,.585,a.z],[b.x,.585,b.z]],.012,M.dash,2);}}
  return c;
}
function createRoads() {
  const upper=road([[-11.5,1.45],[-8.5,1.1],[-5.4,1.3],[-2,1.65],[1.1,2.08],[4.7,1.92],[7.6,.92],[10.0,.05]],.64);
  const lower=road([[-11,-3.5],[-8.3,-3.4],[-5,-3.08],[-1.9,-2.5],[1.3,-2.3],[4.6,-2.15],[7.8,-1.55],[9.7,-.4]],.69);
  road([[-5.7,1.22],[-4.9,-.4],[-4.3,-2.95]],.48,false);
  road([[2.3,2.04],[2.8,.35],[2.2,-2.2]],.47,false);
  road([[-9.2,-3.2],[-9.0,-1.0],[-8.4,1.1]],.46,false);
  animated.roads={upper,lower};
  // Narrow steps, an inevitable part of Chongqing's layered walking routes.
  for(let i=0;i<11;i++) cube(root,-10.0+i*.13,1.00-i*.039,-2.75+i*.20,.67,.055,.19,M.cream);
  for(let i=0;i<8;i++) cube(root,4.3+i*.10,.75-i*.028,2.9+i*.16,.72,.045,.15,M.pavement);
  // Plaza in the old commercial center.
  cube(root,-1.35,.585,-.65,3.25,.045,2.13,M.pavement);
  for(let x=-2.7;x<.1;x+=.42) for(let z=-1.57;z<.35;z+=.42) cube(root,x,.611,z,.018,.008,.38,M.cream,false);
}

function addWindow(x,y,z,sx,sy,sz,lit) { (lit?winLit:winDark).push([x,y,z,sx,sy,sz]); }
function building(x,z,w,d,h,style=0,ground=.56) {
  const palettes=[
    [0xb5a48d,0xcbbd9e,0xa89b88,0xbba990],
    [0x9a7866,0xa88b77,0x8e7063,0xb09b86],
    [0x6d8791,0x9baaa9,0x7e979c,0xc7c4b5]
  ];
  const facade=material(pick(palettes[style]),.8,style===2?.18:0);
  cube(root,x,ground+h/2,z,w,h,d,facade);
  const trim=style===2?M.glassDark:M.cream;
  cube(root,x,ground+h+.035,z,w+.09,.085,d+.08,style===2?M.railDark:M.roof);
  if(style===0){
    for(const xx of [x-w/2+.07,x+w/2-.07]) cube(root,xx,ground+h/2,z,.055,h,d+.04,trim);
    if(h>2 && rand()<.5) cube(root,x,ground+h+.17,z,.22,.25,.22,M.railDark);
  } else if(style===1){
    for(let f=1;f<h/.48;f++) cube(root,x,ground+f*.48,z+d/2+.055,w+.11,.055,.11,M.timber);
    cube(root,x,ground+h+.11,z,w+.27,.17,d+.28,M.roofWarm);
  } else {
    for(const xx of [x-w*.32,x+w*.32]) cube(root,xx,ground+h/2,z+d/2+.035,.025,h,.035,M.rail);
    if(rand()<.5) pole(root,x,ground+h+.22,z,.025,.38,M.railDark);
  }
  const floors=Math.max(2,Math.floor(h/.36));
  const columns=Math.max(2,Math.floor(w/.29));
  const sideColumns=Math.max(1,Math.floor(d/.31));
  for(let r=0;r<floors;r++){
    const yy=ground+.23+r*(h-.38)/Math.max(floors-1,1);
    for(let c=0;c<columns;c++){
      const xx=x-w/2+(c+.5)*w/columns;
      addWindow(xx,yy,z+d/2+.013,.135,.16,.021,rand()<.47);
      if(rand()<.5)addWindow(xx,yy,z-d/2-.013,.135,.16,.021,rand()<.35);
    }
    for(let c=0;c<sideColumns;c++){
      const zz=z-d/2+(c+.5)*d/sideColumns;
      addWindow(x+w/2+.013,yy,zz,.021,.16,.13,rand()<.42);
      if(rand()<.5)addWindow(x-w/2-.013,yy,zz,.021,.16,.13,rand()<.32);
    }
  }
  if(rand()<.18){
    const awning=pick([M.red,M.taxi,M.glassDark]);
    cube(root,x,ground+.33,z+d/2+.20,w*.75,.055,.35,awning);
  }
}
function distanceToCurve(curve,x,z){let min=999;for(let i=0;i<=30;i++){const p=curve.getPoint(i/30);min=Math.min(min,Math.hypot(p.x-x,p.z-z));}return min;}
function createNeighborhoods() {
  const upper=animated.roads.upper, lower=animated.roads.lower;
  for(let x=-9.15;x<=6.1;x+=1.68){
    for(let z=-4.45;z<=2.65;z+=1.42){
      const xx=x+range(-.17,.17),zz=z+range(-.13,.13);
      if(distanceToCurve(upper,xx,zz)<.76||distanceToCurve(lower,xx,zz)<.78) continue;
      if(xx>-3.25&&xx<.75&&zz>-1.8&&zz<.55)continue;
      if(xx>-.2&&xx<5.5&&zz>2.0)continue;
      if(xx<-5.75&&xx>-8.75&&zz>-.95&&zz<1.15)continue;
      if(xx>5.0&&zz>-.5)continue;
      if(rand()<.17)continue;
      const style=xx>2.5?2:rand()<.35?1:0;
      const h=style===2?range(2.3,4.1):range(1.15,3.3);
      building(xx,zz,range(.85,1.22),range(.72,1.08),h,style);
    }
  }
  // Taller riverfront skyline and older homes climbing the far bank.
  [[5.7,-1.25,1.2,1.05,4.4],[6.6,-.6,.9,.9,3.4],[5.7,.35,1.0,.9,3.25],[-4.6,-4.0,1.1,.9,3.6]].forEach(b=>building(...b,2));
  for(let i=0;i<28;i++){
    const x=range(-13.8,13.6),z=range(8.1,10.15);
    if(x>4.4&&x<6.3)continue;
    if(rand()<.25)continue;
    building(x,z,range(.55,.9),range(.5,.8),range(.7,2.25),rand()<.7?1:0,.44);
  }
  for(let i=0;i<8;i++){
    const x=-13.5+i*3.5+range(-.5,.5);
    building(x,-10.05,range(.6,.95),.55,range(.7,1.55),1,.34);
  }
  // Small shop signs add the city's everyday scale.
  createText('重庆小面',-3.92,1.19,2.22,.83,.25,'#9c4634','#ffdd9e');
  createText('老火锅',-5.58,1.13,-4.01,.83,.25,'#672e2e','#ffda86');
  createText('山城茶馆',.41,1.25,-3.95,1.0,.27,'#3c5e54','#ffe1a4');
}
function flushWindows(){
  const dummy=new THREE.Object3D();
  for(const [data,lit] of [[winLit,true],[winDark,false]]){
    const mat=lit?material(0xffe3a4,.2,.12,{emissive:0xffa34b,emissiveIntensity:1.25}):material(0x627b83,.35,.2,{emissive:0x23414c,emissiveIntensity:.14});
    const mesh=new THREE.InstancedMesh(unit,mat,data.length);mesh.frustumCulled=false;
    data.forEach(([x,y,z,sx,sy,sz],i)=>{dummy.position.set(x,y,z);dummy.scale.set(sx,sy,sz);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);});
    mesh.instanceMatrix.needsUpdate=true;root.add(mesh);
    if(lit)animated.litWindows=mat;
  }
}

function createHongyadong(){
  const group=new THREE.Group();root.add(group);
  const cx=2.2;
  // Stilt legs descend to the Jialing; stacked decks step back up the cliff.
  for(let x=.25;x<4.35;x+=.61){
    pole(group,x,.54,4.20,.055,1.03,M.timber);
    cube(group,x,.53,4.20,.13,.1,.97,M.timberLight);
  }
  for(let level=0;level<8;level++){
    const y=.65+level*.425;
    const width=4.20-level*.175;
    const front=4.33-level*.115;
    const z=front-.43;
    const left=cx-width/2,right=cx+width/2;
    cube(group,cx,y+.20,z,width,.38,.85,level%2?M.timber:M.timberLight);
    cube(group,cx,y+.012,front+.14,width+.22,.065,1.18,M.cream);
    cube(group,cx,y+.43,z,width+.34,.09,1.04,M.roofWarm);
    cube(group,cx,y+.50,front+.12,width+.44,.045,.27,M.roof);
    for(let x=left+.23;x<right;x+=.46){
      cube(group,x,y+.23,front+.055,.038,.33,.055,M.timber);
      addWindow(x+.18,y+.23,front+.058,.16,.24,.025,rand()<.82);
      if(level<6) ball(group,x,y+.05,front+.18,.046,M.lantern,1,1.15,1);
    }
    cube(group,cx,y+.25,front+.30,width+.20,.026,.032,M.timberLight);
    cube(group,cx,y+.13,front+.30,width+.20,.026,.032,M.timberLight);
    for(let x=left;x<=right;x+=.34) cube(group,x,y+.18,front+.31,.022,.22,.022,M.timberLight);
    // Upturned roof corners make a recognisable layered silhouette.
    for(const x of [left-.14,right+.14]){
      const tip=ball(group,x,y+.57,front+.1,.075,M.roofWarm,1.15,.35,1.0);
      tip.rotation.z=x<cx?.45:-.45;
    }
  }
  // The upper roof, market terrace and a ribbon of warm lanterns.
  cube(group,cx,4.13,3.44,3.23,.16,1.29,M.roof);
  cube(group,cx,4.25,3.46,2.80,.1,1.10,M.roofWarm);
  for(let i=0;i<16;i++){
    const x=.1+i*.27;
    ball(group,x,4.13+Math.sin(i*.6)*.04,4.1,.07,M.lantern,1,.95,1);
  }
  createText('洪 崖 洞',cx,2.46,4.46,1.31,.35,'#6e3030','#ffe6a8');
  createText('千 厮 门',.12,1.68,4.42,.76,.22,'#503b30','#ffcb7b');
  const lights=[];
  for(const [x,y,z] of [[.8,1.6,4.5],[3.5,2.5,4.1],[2.2,3.8,3.7]]){
    const light=new THREE.PointLight(0xff9e51,3.5,5,2);light.position.set(x,y,z);root.add(light);lights.push(light);
  }
  animated.glow.push(...lights);
}

const metroCurve=new THREE.CatmullRomCurve3([
  new THREE.Vector3(-15.5,3.16,2.55),new THREE.Vector3(-12.2,3.16,1.96),
  new THREE.Vector3(-9.7,3.16,1.07),new THREE.Vector3(-7.25,3.16,.16),
  new THREE.Vector3(-4.55,3.16,-.76),new THREE.Vector3(-1.6,3.16,-1.48),
  new THREE.Vector3(1.7,3.16,-2.38),new THREE.Vector3(4.65,3.16,-2.68)
]);
function createLiziba(){
  const x=-7.25,z=.16;
  cube(root,x,1.64,z,2.39,2.16,2.06,material(0xb1a38f));
  cube(root,x,4.25,z,2.47,1.18,2.12,material(0xb1a38f));
  cube(root,x,4.91,z,2.62,.16,2.22,M.roof);
  // The gap for the train is deliberately visible through the apartment block.
  cube(root,x-1.05,3.19,z,.26,.94,2.06,M.cream);
  cube(root,x+1.05,3.19,z,.26,.94,2.06,M.cream);
  cube(root,x,3.68,z-1.04,2.2,.09,.09,M.railDark);
  cube(root,x,3.68,z+1.04,2.2,.09,.09,M.railDark);
  for(let floor=0;floor<5;floor++){
    const yy=.85+floor*.37;
    for(let col=0;col<6;col++) addWindow(x-1.02+col*.4,yy,z+1.04,.22,.22,.025,rand()<.57);
  }
  for(let col=0;col<6;col++){
    addWindow(x-1.02+col*.4,4.22,z+1.07,.22,.26,.025,rand()<.66);
    addWindow(x-1.02+col*.4,4.58,z+1.07,.22,.22,.025,rand()<.72);
  }
  createText('李子坝',x,3.79,z+1.09,1.18,.20,'#364954','#f1d1a1');
  createText('2号线  LINE 2',x,2.02,z+1.08,1.05,.20,'#bfb4a2','#31444a');
  const track1=[],track2=[];
  for(let i=0;i<=85;i++){
    const t=i/85,p=metroCurve.getPoint(t),d=metroCurve.getTangent(t).normalize();
    const nx=-d.z,nz=d.x;
    track1.push([p.x+nx*.21,3.18,p.z+nz*.21]);
    track2.push([p.x-nx*.21,3.18,p.z-nz*.21]);
  }
  lineTube(root,track1,.038,M.rail,115);lineTube(root,track2,.038,M.rail,115);
  lineTube(root,metroCurve.getPoints(90).map(p=>[p.x,3.05,p.z]),.13,M.railDark,110);
  for(let i=0;i<=70;i++){
    const t=i/70,p=metroCurve.getPoint(t),d=metroCurve.getTangent(t).normalize();
    const tie=cube(root,p.x,3.14,p.z,.49,.035,.09,M.railDark,false);tie.rotation.y=Math.atan2(d.x,d.z);
  }
  for(let i=4;i<76;i+=7){
    const p=metroCurve.getPoint(i/80);
    if(Math.hypot(p.x-x,p.z-z)<1.5 || p.x<-12.4 || p.x>4.3)continue;
    pole(root,p.x,1.83,p.z,.078,2.55,M.cream);
    cube(root,p.x,3.02,p.z,.6,.11,.28,M.railDark);
  }
  for(let j=0;j<3;j++){
    const train=new THREE.Group();root.add(train);
    const body=M.bus, stripe=M.red;
    cube(train,0,.23,0,.51,.37,1.04,body);
    cube(train,0,.52,0,.46,.06,.96,M.railDark);
    cube(train,-.259,.24,0,.02,.11,.82,stripe,false);
    cube(train,.259,.24,0,.02,.11,.82,stripe,false);
    for(const side of [-1,1]) for(let k=-1;k<=1;k++){
      cube(train,side*.261,.33,k*.27,.018,.15,.19,M.glassDark,false);
    }
    cube(train,0,.31,-.529,.36,.17,.016,M.glassDark,false);
    cube(train,0,.31,.529,.36,.17,.016,M.glassDark,false);
    cube(train,0,-.02,0,.26,.09,.72,M.railDark);
    animated.metro.push({group:train,index:j});
  }
}

function createChaotianmen(){
  // Raffles City's four sail-like towers and the horizontal Crystal above them.
  const towers=[
    [7.35,-.32,5.05],[8.36,-1.05,5.45],[9.08,.63,5.12],[9.89,-.25,4.8]
  ];
  for(const [x,z,h] of towers){
    cube(root,x,.56+h/2,z,.69,h,.76,M.white);
    cube(root,x+.255,.56+h/2,z+.22,.075,h*.93,.12,M.glass);
    cube(root,x-.255,.56+h/2,z+.22,.075,h*.91,.12,M.glass);
    cube(root,x,.56+h+.06,z,.75,.1,.82,M.rail);
    for(let y=.92;y<.56+h-.3;y+=.31){
      addWindow(x,y,z+.39,.52,.13,.022,rand()<.54);
      cube(root,x,y+.11,z+.395,.64,.012,.025,M.rail,false);
    }
  }
  const skybridge=new THREE.Group();root.add(skybridge);
  cube(skybridge,8.62,4.78,-.18,3.78,.46,1.18,M.white);
  cube(skybridge,8.62,4.77,.43,3.43,.30,.04,M.glass);
  cube(skybridge,8.62,5.03,-.18,3.31,.075,1.08,M.rail);
  for(let x=7.05;x<10.22;x+=.31) cube(skybridge,x,4.77,.47,.024,.27,.035,M.white,false);
  for(const x of [6.9,10.37]) ball(skybridge,x,4.77,-.18,.35,M.white,.48,.75,1.6);
  // Twin-river lookout at the tip of the peninsula.
  cube(root,10.86,.64,.04,.88,.11,1.36,M.pavement);
  pole(root,10.86,.91,.05,.06,.52,M.railDark);
  ball(root,10.86,1.21,.05,.1,M.lantern);
  for(let i=0;i<5;i++){
    const a=i/4*Math.PI-Math.PI/2;
    const xx=11.12+Math.cos(a)*.55, zz=.05+Math.sin(a)*.68;
    pole(root,xx,.82,zz,.018,.35,M.rail);
  }
}
function createJiefangbei(){
  const x=-1.32,z=-.64;
  cube(root,x,.72,z,1.03,.21,1.03,M.cream);
  cube(root,x,.96,z,.74,.28,.74,M.white);
  cube(root,x,1.9,z,.45,1.68,.45,M.cream);
  cube(root,x,2.8,z,.60,.19,.60,M.white);
  cube(root,x,3.14,z,.38,.55,.38,M.cream);
  cube(root,x,3.48,z,.49,.10,.49,M.white);
  pole(root,x,3.67,z,.025,.28,M.bronze);
  ball(root,x,3.83,z,.065,M.bronze);
  for(const [dx,dz,rot] of [[0,.234,0],[0,-.234,Math.PI],[.234,0,Math.PI/2],[-.234,0,-Math.PI/2]]){
    const clock=new THREE.Mesh(new THREE.CircleGeometry(.14,24),material(0xf7e8c2,.3));
    clock.position.set(x+dx,3.13,z+dz);clock.rotation.y=rot;root.add(clock);
    const hand=new THREE.Mesh(new THREE.CircleGeometry(.015,12),M.bronze);hand.position.copy(clock.position).add(new THREE.Vector3(dx*.06,0,dz*.06));hand.rotation.y=rot;root.add(hand);
  }
  for(let i=0;i<4;i++){
    const a=i*Math.PI/2;
    const xx=x+Math.sin(a)*1.08,zz=z+Math.cos(a)*.79;
    pole(root,xx,.79,zz,.028,.35,M.railDark);
    ball(root,xx,.98,zz,.065,M.lantern);
  }
}
function createBridge(){
  const x=5.17,z1=3.02,z2=7.48,deckY=1.17;
  cube(root,x,deckY,z1+(z2-z1)/2,.83,.18,z2-z1+.55,M.road);
  cube(root,x-.47,deckY+.15,(z1+z2)/2,.06,.32,z2-z1+.6,M.red);
  cube(root,x+.47,deckY+.15,(z1+z2)/2,.06,.32,z2-z1+.6,M.red);
  for(let z=z1+.2;z<z2;z+=.51) cube(root,x,deckY+.1,z,.024,.012,.22,M.dash,false);
  for(const z of [3.85,6.65]){
    for(const dx of [-.52,.52]){
      cube(root,x+dx,1.92,z,.12,1.58,.14,M.red);
      ball(root,x+dx,2.75,z,.10,M.taxi);
    }
    cube(root,x,2.64,z,1.20,.10,.14,M.red);
  }
  for(const dx of [-.55,.55]){
    const pts=[];
    for(let i=0;i<=30;i++){
      const t=i/30,z=z1+t*(z2-z1);
      pts.push([x+dx,1.42+1.2*Math.sin(t*Math.PI),z]);
    }
    lineTube(root,pts,.038,M.red,75);
    for(let i=2;i<29;i+=3){
      const t=i/30,z=z1+t*(z2-z1),high=1.42+1.2*Math.sin(t*Math.PI);
      lineTube(root,[[x+dx,deckY+.22,z],[x+dx,high,z]],.013,M.taxi,2);
    }
  }
  for(const z of [3.15,7.32]){
    for(const xx of [x-.33,x+.33])pole(root,xx,.64,z,.09,1.04,M.soil);
  }
}

function tree(x,z,size=1,ground=.56,kind=0){
  const g=new THREE.Group();g.position.set(x,ground,z);root.add(g);
  pole(g,0,.31*size,0,.055*size,.62*size,M.trunk);
  if(kind===1){
    const cone=new THREE.Mesh(new THREE.ConeGeometry(.35*size,.88*size,7),pick(M.foliage));
    cone.position.y=.84*size;cone.castShadow=true;g.add(cone);
    const crown=new THREE.Mesh(new THREE.ConeGeometry(.27*size,.61*size,7),pick(M.foliage));
    crown.position.y=1.16*size;crown.castShadow=true;g.add(crown);
  }else{
    ball(g,-.16*size,.8*size,0,.32*size,pick(M.foliage),1.1,.75,.9);
    ball(g,.16*size,.9*size,.08*size,.31*size,pick(M.foliage),1,.83,1);
    ball(g,0,1.12*size,-.12*size,.30*size,pick(M.foliage),1,.85,.95);
  }
  animated.trees.push({group:g,phase:range(0,6.28),size});
}
function lamp(x,z,y=.56,orient=1){
  const g=new THREE.Group();g.position.set(x,y,z);root.add(g);
  pole(g,0,.54,0,.026,1.08,M.railDark);
  cube(g,.09*orient,1.06,0,.23,.025,.025,M.railDark);
  ball(g,.20*orient,.98,0,.09,M.lantern,.75,1.1,.75);
  cube(g,.20*orient,1.1,0,.18,.025,.18,M.roof);
}
function bench(x,z,rotation=0){
  const g=new THREE.Group();g.position.set(x,.58,z);g.rotation.y=rotation;root.add(g);
  cube(g,0,.22,0,.53,.055,.18,M.timberLight);
  cube(g,0,.38,-.085,.53,.27,.04,M.timberLight);
  for(const xx of [-.2,.2])cube(g,xx,.11,0,.035,.21,.16,M.railDark);
}
function umbrella(x,z,color){
  const g=new THREE.Group();g.position.set(x,.57,z);root.add(g);
  pole(g,0,.53,0,.026,1.05,M.cream);
  const canopy=new THREE.Mesh(new THREE.ConeGeometry(.46,.25,8),color);
  canopy.rotation.y=Math.PI/8;canopy.position.y=1.13;canopy.castShadow=true;g.add(canopy);
  for(let i=0;i<4;i++){
    const a=i*Math.PI/2;const xx=Math.cos(a)*.42,zz=Math.sin(a)*.42;
    pole(g,xx,.17,zz,.025,.27,M.timber);
    ball(g,xx,.33,zz,.075,M.timberLight,1,.4,1);
  }
  cube(g,0,.31,0,.39,.055,.39,M.timber);
  return g;
}
function marketStall(x,z,color,sign){
  const g=new THREE.Group();g.position.set(x,.56,z);root.add(g);
  cube(g,0,.27,0,.77,.42,.48,M.timber);
  cube(g,0,.51,.24,.82,.045,.14,M.timberLight);
  for(const xx of [-.35,.35])pole(g,xx,.79,0,.018,.83,M.railDark);
  cube(g,0,1.17,0,.92,.055,.71,color);
  for(let i=0;i<5;i++)ball(g,-.28+i*.14,.54,.17,.045,pick([M.red,M.taxi,M.grass]),1,.7,1);
  if(sign)createText(sign,x,1.14,z+.37,.53,.16,'#7a3c31','#ffdb9b');
}
function createStreetLife(){
  // Hill park and pocket gardens.
  for(let i=0;i<27;i++)tree(range(-12.25,-9.05),range(-4.75,1.85),range(.48,.96),range(.85,1.5),rand()<.27?1:0);
  for(let i=0;i<28;i++){
    const x=range(-14.5,14.4),z=range(7.5,10.4);
    if(x>4.1&&x<6.2)continue;
    tree(x,z,range(.45,.95),.44,rand()<.3?1:0);
  }
  for(let i=0;i<13;i++)tree(range(-14.5,14.2),range(-10.55,-9.65),range(.45,.8),.34,rand()<.5?1:0);
  for(const [x,z] of [[-5.1,.52],[-3.3,1.9],[-.45,2.1],[4.6,1.4],[6.5,1.3],[-6.2,-3.9],[-3.2,-4.3],[1.7,-3.0],[4.0,-3.2]])tree(x,z,range(.42,.65));
  for(let x=-11.1;x<7;x+=2.55){
    const p=animated.roads.upper.getPoint((x+11.1)/18.1);
    lamp(p.x,p.z+.49);
  }
  for(let x=-9;x<8;x+=2.85){
    const p=animated.roads.lower.getPoint((x+11)/20.7);
    lamp(p.x,p.z-.53);
  }
  for(const [x,z,r] of [[-2.9,.2,.4],[-.05,.18,-.6],[-2.75,-1.55,2.7],[.05,-1.55,3.2],[4.38,3.0,1.6],[-10.28,-4.35,0]])bench(x,z,r);
  umbrella(-3.55,-.42,M.red);umbrella(.24,-1.78,M.taxi);
  umbrella(3.8,2.60,M.glassDark);
  marketStall(-3.67,-1.72,M.red,'小面');
  marketStall(.47,.85,M.taxi,'糖画');
  marketStall(4.24,2.65,M.red,'火锅');
  // Planters and sidewalk lanterns at the older riverfront.
  for(let i=0;i<9;i++){
    const x=-.2+i*.58;
    pole(root,x,.75,2.67,.11,.34,M.timber);
    ball(root,x,.97,2.67,.13,pick(M.foliage),1,.6,1);
  }
  for(let i=0;i<11;i++){
    const x=.15+i*.41;
    ball(root,x,1.32+Math.sin(i*.5)*.06,3.22,.064,M.lantern,1,1.05,1);
  }
  // Street sign blades are legible from close orbit views.
  for(const [x,z,text] of [[-4.7,1.8,'临江门'],[-8.8,-2.0,'鹅岭'],[6.7,-2.5,'朝天门']]){
    pole(root,x,.98,z,.025,.85,M.railDark);
    createText(text,x,1.35,z+.03,.63,.18,'#27515c','#e9eee4');
  }
}

function person(x,z,ground,coat,route=null,phase=0,action='walk'){
  const g=new THREE.Group();g.position.set(x,ground,z);root.add(g);
  const skin=material(pick([0xd9ae8e,0xc28c6f,0xe5b99b,0xa87660]));
  const trousers=material(pick([0x303b49,0x414b4e,0x5b524f]));
  const torso=new THREE.Mesh(new THREE.CylinderGeometry(.075,.067,.18,7),coat);torso.position.y=.265;torso.castShadow=true;g.add(torso);
  ball(g,0,.43,0,.071,skin);
  ball(g,0,.488,-.01,.07,M.railDark,1,.37,1);
  const arms=[],legs=[];
  for(const s of [-1,1]){
    const arm=new THREE.Group();arm.position.set(s*.082,.337,0);g.add(arm);
    cube(arm,s*.02,-.07,0,.044,.15,.048,coat);
    ball(arm,s*.02,-.146,0,.029,skin);
    arms.push(arm);
    const leg=new THREE.Group();leg.position.set(s*.035,.18,0);g.add(leg);
    cube(leg,0,-.07,0,.044,.14,.052,trousers);
    cube(leg,0,-.148,.018,.052,.036,.084,M.railDark);
    legs.push(leg);
  }
  animated.walkers.push({g,arms,legs,route,phase,speed:range(.017,.037),action,x,z,ground});
}
function createPeople(){
  const coats=[material(0xa84c3e),material(0x5b7385),material(0xc59e64),material(0x5a7164),material(0x8c6b74),material(0xe8d0ae)];
  const plaza=new THREE.CatmullRomCurve3([
    new THREE.Vector3(-2.6,.62,.14),new THREE.Vector3(-2.5,.62,-1.45),new THREE.Vector3(-.25,.62,-1.40),new THREE.Vector3(-.25,.62,.08)
  ],true);
  const riverwalk=new THREE.CatmullRomCurve3([
    new THREE.Vector3(-.3,.6,2.82),new THREE.Vector3(1.2,.6,2.90),new THREE.Vector3(3.7,.6,2.75),new THREE.Vector3(4.4,.6,2.55),new THREE.Vector3(2.2,.6,2.42)
  ],true);
  const hillWalk=new THREE.CatmullRomCurve3([
    new THREE.Vector3(-11.6,1.36,-2.9),new THREE.Vector3(-11.3,1.36,-1.4),new THREE.Vector3(-10.65,1.36,-.8),new THREE.Vector3(-10.1,1.36,-2.45)
  ],true);
  for(let i=0;i<20;i++)person(0,0,.61,pick(coats),plaza,i/20);
  for(let i=0;i<14;i++)person(0,0,.61,pick(coats),riverwalk,i/14);
  for(let i=0;i<7;i++)person(0,0,1.36,pick(coats),hillWalk,i/7);
  for(let i=0;i<10;i++){
    const x=range(.30,3.9),level=Math.floor(range(0,6));
    const y=.65+level*.425+.05,z=4.46-level*.115;
    person(x,z,y,pick(coats),null,range(0,6.28),i%4===0?'wave':'idle');
  }
  for(const [x,z] of [[-3.60,-.37],[.29,-1.69],[4.01,2.62],[-2.78,.1],[.04,.2]])person(x,z,.62,pick(coats),null,range(0,6.28),'idle');
  for(let i=0;i<7;i++)person(range(-12.8,13),range(8.1,9.8),.45,pick(coats),null,range(0,6.28),'idle');
}

function car(color,curve,offset,speed,direction=1,bus=false){
  const g=new THREE.Group();root.add(g);
  const len=bus?.95:.62,w=bus?.35:.32;
  cube(g,0,.15,0,w,.22,len,color);
  cube(g,0,bus?.28:.29,0,w*.83,bus?.20:.15,len*.55,bus?color:M.glassDark);
  cube(g,0,.19,-len*.5-.008,w*.78,.08,.018,M.glassDark,false);
  cube(g,0,.19,len*.5+.008,w*.78,.08,.018,M.red,false);
  for(const s of [-1,1])for(const e of [-1,1]){
    const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.075,.075,.035,10),M.railDark);
    wheel.rotation.z=Math.PI/2;wheel.position.set(s*w*.51,.045,e*len*.28);g.add(wheel);
  }
  if(color===M.taxi){cube(g,0,.40,0,.13,.065,.17,M.white);}
  if(bus){for(const zz of [-.28,0,.28])for(const s of [-1,1])cube(g,s*w*.52,.29,zz,.012,.10,.15,M.glassDark,false);}
  animated.cars.push({g,curve,offset,speed,direction});
}
function boat(x,z,route,offset,speed,color=M.red){
  const g=new THREE.Group();root.add(g);
  cube(g,0,.095,0,.59,.19,1.24,M.white);
  cube(g,0,.13,0,.62,.10,1.10,color);
  cube(g,0,.28,-.05,.42,.25,.63,M.cream);
  cube(g,0,.42,-.05,.48,.05,.72,M.roof);
  for(const s of [-1,1])for(let i=0;i<3;i++)cube(g,s*.221,.29,-.25+i*.2,.016,.10,.13,M.glassDark,false);
  pole(g,0,.59,-.30,.012,.38,M.railDark);
  cube(g,.1,.75,-.3,.18,.10,.012,M.red,false);
  for(const s of [-1,1]){
    lineTube(g,[[s*.28,.02,.42],[s*.38,.01,.9],[s*.33,.01,1.28]],.012,M.white,12);
  }
  animated.boats.push({g,route,offset,speed,x,z});
}
function createTraffic(){
  for(let i=0;i<10;i++)car(pick([M.taxi,M.red,M.bus,M.white]),i%2?animated.roads.upper:animated.roads.lower,i/10,range(.025,.045),i%3===0?-1:1,i===4||i===8);
  const north=path([[-15.7,5.25],[-8.5,5.58],[-1.1,5.42],[5.4,5.25],[14.5,4.30]],.12);
  const south=path([[-14.0,-7.52],[-7.5,-7.40],[1.8,-7.18],[10.5,-6.08],[15.3,-4.84]],.12);
  boat(0,0,north,.12,.013,M.red);
  boat(0,0,north,.64,.010,M.taxi);
  boat(0,0,south,.43,.012,M.glassDark);
  // An extra local bus crosses Qiansimen Bridge.
  const bridgeRoute=new THREE.CatmullRomCurve3([new THREE.Vector3(5.17,1.32,3.05),new THREE.Vector3(5.17,1.32,7.40)]);
  car(M.bus,bridgeRoute,.45,.014,1,true);
}
function createAtmosphere(){
  const sky=new THREE.Mesh(new THREE.SphereGeometry(115,32,16),new THREE.ShaderMaterial({
    side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{uNight:{value:0}},
    vertexShader:`varying vec3 vDir; void main(){vDir=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`uniform float uNight;varying vec3 vDir;void main(){float h=clamp(vDir.y*.75+.52,0.,1.);vec3 dusk=mix(vec3(.80,.59,.48),vec3(.14,.28,.42),smoothstep(.16,.94,h));vec3 dark=mix(vec3(.14,.21,.31),vec3(.035,.07,.15),smoothstep(.10,.95,h));gl_FragColor=vec4(mix(dusk,dark,uNight),1.);}`
  }));scene.add(sky);animated.sky=sky;
  scene.fog=new THREE.FogExp2(0x70808a,.013);
  const hemi=new THREE.HemisphereLight(0xf8dbb2,0x365061,2.15);scene.add(hemi);animated.hemi=hemi;
  const sun=new THREE.DirectionalLight(0xffd5a1,2.9);sun.position.set(-13,22,11);sun.castShadow=true;
  sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-20;sun.shadow.camera.right=20;sun.shadow.camera.top=19;sun.shadow.camera.bottom=-19;
  sun.shadow.camera.near=.5;sun.shadow.camera.far=65;sun.shadow.bias=-.0002;sun.shadow.normalBias=.015;scene.add(sun);animated.sun=sun;
  const fill=new THREE.DirectionalLight(0x82b6c6,.5);fill.position.set(10,9,-12);scene.add(fill);animated.fill=fill;
  const cloudMat=new THREE.MeshBasicMaterial({color:0xf8f2e5,transparent:true,opacity:.16,depthWrite:false});
  for(let i=0;i<10;i++){
    const g=new THREE.Group();g.position.set(range(-28,28),range(8.5,13),range(-29,-8));
    const scale=range(.8,2.0);
    for(let j=0;j<4;j++)ball(g,j*scale*.54,range(-.1,.2),range(-.3,.3),scale*.55,cloudMat,1.8,.34,.95).castShadow=false;
    scene.add(g);animated.clouds.push({g,speed:range(.04,.1)});
  }
  const count=115,positions=new Float32Array(count*3),vel=[];
  for(let i=0;i<count;i++){
    positions[i*3]=range(-12.5,12.5);positions[i*3+1]=range(.45,5.7);positions[i*3+2]=range(-7.8,7.4);
    vel.push(range(.003,.018));
  }
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(positions,3));
  const points=new THREE.Points(geo,new THREE.PointsMaterial({color:0xffd4a0,size:.055,transparent:true,opacity:.58,depthWrite:false}));
  root.add(points);animated.particles={points,vel};
}

function showToast(message){
  toast.textContent=message;toast.classList.add('show');
  clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>toast.classList.remove('show'),2600);
}
function focus(place,announce=true){
  const destination=landmark[place]||landmark.overview;
  const cameraTo=destination.camera.clone();const targetTo=destination.target.clone();
  if(place==='overview'&&mobile.matches)cameraTo.set(25,27,29);
  focusTween={cameraFrom:camera.position.clone(),targetFrom:controls.target.clone(),cameraTo,targetTo,t:0,duration:1.48};
  for(const b of document.querySelectorAll('.location-button'))b.classList.toggle('active',b.dataset.focus===place);
  if(announce&&place!=='overview')showToast({hongya:'Lanterns glow along the cliff at Hongyadong',liziba:'The Line 2 monorail runs through Liziba',chaotianmen:'The Yangtze and Jialing meet at Chaotianmen',jiefangbei:'The Liberation Monument marks the old center'}[place]);
}
function resize(){
  const w=mount.clientWidth,h=mount.clientHeight;
  renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
  if(mobile.matches)camera.setViewOffset(w,h,0,-h*.12,w,h);
  else camera.setViewOffset(w,h,-w*.11,0,w,h);
}
window.addEventListener('resize',resize);
window.addEventListener('pointerdown',e=>{if(e.target===renderer.domElement)focusTween=null;});
for(const b of document.querySelectorAll('[data-focus]'))b.addEventListener('click',()=>focus(b.dataset.focus));
for(const el of labelElements)el.addEventListener('click',()=>focus(el.dataset.place));
document.getElementById('explore-button').addEventListener('click',()=>focus('hongya'));
document.getElementById('reset-button').addEventListener('click',()=>focus('overview',false));
document.getElementById('mood-button').addEventListener('click',()=>{
  targetNight=1-targetNight;
  const button=document.getElementById('mood-button');
  document.getElementById('mood-icon').textContent=targetNight?'☀':'☾';
  document.getElementById('mood-text').textContent=targetNight?'DUSK':'NIGHT';
  document.getElementById('clock').textContent=targetNight?'21:16 CST':'18:42 CST';
  button.setAttribute('aria-label',targetNight?'Switch to dusk':'Switch to night');
  showToast(targetNight?'A thousand windows wake up across the hills':'The last warm light returns to the river');
});
function updateLabels(){
  const w=mount.clientWidth,h=mount.clientHeight;
  for(const el of labelElements){
    const pos=labels[el.dataset.place].clone().project(camera);
    const x=(pos.x*.5+.5)*w,y=(-pos.y*.5+.5)*h;
    const visible=pos.z<1&&x>10&&x<w-10&&y>65&&y<h-65;
    el.classList.toggle('visible',visible);
    if(visible){el.style.left=`${x}px`;el.style.top=`${y}px`;}
  }
}
function tick(dt){
  time+=dt;
  night+=(targetNight-night)*Math.min(1,dt*1.45);
  animated.waterMat.uniforms.uTime.value=time;
  animated.waterMat.uniforms.uNight.value=night;
  animated.sky.material.uniforms.uNight.value=night;
  animated.hemi.intensity=2.15-night*1.45;
  animated.sun.intensity=2.9-night*2.70;
  animated.fill.intensity=.5+night*.20;
  animated.litWindows.emissiveIntensity=1.15+night*3.5;
  M.lantern.emissiveIntensity=1.9+night*2.1;
  for(const light of animated.glow)light.intensity=3.5+night*7.0;
  renderer.toneMappingExposure=1.25-night*.28;
  scene.fog.color.copy(new THREE.Color(0x70808a)).lerp(new THREE.Color(0x293d52),night);
  for(const item of animated.trees)item.group.rotation.z=Math.sin(time*.75+item.phase)*.025*item.size;
  for(const item of animated.walkers){
    const {g,arms,legs,route,phase,speed,action}=item;
    let moving=false;
    if(route){
      const u=(phase+time*speed)%1,p=route.getPointAt(u),t=route.getTangentAt(u);
      g.position.copy(p);g.rotation.y=Math.atan2(t.x,t.z);moving=true;
    }else{
      g.position.set(item.x,item.ground+Math.sin(time*2+phase)*.008,item.z);
      g.rotation.y=phase;
    }
    const stride=moving?Math.sin(time*9+phase*13)*.48:0;
    legs[0].rotation.x=stride;legs[1].rotation.x=-stride;
    arms[0].rotation.x=-stride*.6;arms[1].rotation.x=stride*.6;
    if(action==='wave')arms[0].rotation.z=-.9+Math.sin(time*4+phase)*.25;
  }
  for(const item of animated.cars){
    let u=(item.offset+time*item.speed)%1;if(item.direction<0)u=1-u;
    const p=item.curve.getPointAt(u),t=item.curve.getTangentAt(u);
    item.g.position.set(p.x,p.y>.1?p.y:.60,p.z);
    item.g.rotation.y=Math.atan2(t.x,t.z)+(item.direction<0?Math.PI:0);
  }
  const metroBase=.50+.45*Math.sin(time*.20);
  const metroDirection=Math.cos(time*.20)>0?1:-1;
  for(const item of animated.metro){
    const u=THREE.MathUtils.clamp(metroBase-metroDirection*item.index*.027,.01,.99);
    const p=metroCurve.getPointAt(u),t=metroCurve.getTangentAt(u);
    item.group.position.set(p.x,p.y+.035,p.z);
    item.group.rotation.y=Math.atan2(t.x,t.z)+(metroDirection<0?Math.PI:0);
  }
  for(const item of animated.boats){
    const u=(item.offset+time*item.speed)%1,p=item.route.getPointAt(u),t=item.route.getTangentAt(u);
    item.g.position.set(p.x,p.y+Math.sin(time*2+item.offset*12)*.016,p.z);
    item.g.rotation.y=Math.atan2(t.x,t.z);
    item.g.rotation.z=Math.sin(time*1.5+item.offset*9)*.015;
  }
  for(const c of animated.clouds){c.g.position.x+=c.speed*dt;if(c.g.position.x>31)c.g.position.x=-31;}
  const arr=animated.particles.points.geometry.attributes.position;
  for(let i=0;i<arr.count;i++){
    let y=arr.getY(i)+animated.particles.vel[i]*dt;
    if(y>6.2)y=.45;
    arr.setY(i,y);
    arr.setX(i,arr.getX(i)+Math.sin(time*.4+i)*.0015*dt);
  }
  arr.needsUpdate=true;
  if(focusTween){
    focusTween.t=Math.min(1,focusTween.t+dt/focusTween.duration);
    const t=focusTween.t, ease=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
    camera.position.copy(focusTween.cameraFrom).lerp(focusTween.cameraTo,ease);
    controls.target.copy(focusTween.targetFrom).lerp(focusTween.targetTo,ease);
    if(t>=1)focusTween=null;
  }
  controls.update();
  updateLabels();
  renderer.render(scene,camera);
}
function init(){
  createAtmosphere();
  createBase();
  createRoads();
  createNeighborhoods();
  createHongyadong();
  createLiziba();
  createChaotianmen();
  createJiefangbei();
  createBridge();
  createStreetLife();
  createPeople();
  createTraffic();
  flushWindows();
  resize();
  if(mobile.matches)camera.position.set(25,27,29);
  controls.update();
  let previous=performance.now();
  function animate(now){requestAnimationFrame(animate);const dt=Math.max(0,Math.min((now-previous)/1000,.2));previous=now;tick(dt);}
  requestAnimationFrame(animate);
  setTimeout(()=>loading.classList.add('hide'),350);
}
document.fonts.load('700 66px \"Noto Sans SC\"', '重庆洪崖洞李子坝朝天门解放碑小面火锅糖画千厮门鹅岭临江门山城茶馆').then(init, init);
