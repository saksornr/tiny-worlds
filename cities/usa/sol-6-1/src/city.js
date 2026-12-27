import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { seededRandom, wrap01 } from './math.js';

const rand = seededRandom(1812);
const pick = a => a[Math.floor(rand() * a.length)];
const between = (a,b) => a + rand()*(b-a);
const Y = .86;
const palette = { ivory: '#f3e5c6', chalk: '#fff2d5', terracotta: '#af6d51', rose: '#d88d80', peach: '#e8ae85', yellow: '#e4c477', mint: '#a8c5a2', blue: '#99b5bb', lilac: '#b5a4b3', roof: '#637c75', dark: '#364f46', iron: '#344f45', glass: '#5d807d', stone: '#c4baa1', path: '#e7d6b2', leaf: '#5f8958', leafLight: '#88a56b', grass: '#a2b174', gold: '#c39d58' };
const matCache = new Map();
function material(color, opts={}) {
  const key = color + JSON.stringify(opts);
  if (!matCache.has(key)) matCache.set(key,new THREE.MeshStandardMaterial({color,roughness:.89,metalness:0,...opts}));
  return matCache.get(key);
}
const unitBox = new THREE.BoxGeometry(1,1,1);
const sphereGeo = new THREE.IcosahedronGeometry(1,1);
const cylinderGeo = new THREE.CylinderGeometry(1,1,1,8);
const temp = new THREE.Object3D();
const vertexMat = new THREE.MeshStandardMaterial({vertexColors:true,roughness:.89,flatShading:true});
class Batch {
  constructor(parent) { this.parent=parent; this.parts=new Map(); }
  add(geo,mat,pos=[0,0,0],scale=[1,1,1],rotation=[0,0,0]) {
    const m = typeof mat === 'string' ? material(mat) : mat;
    temp.position.set(...pos);temp.scale.set(...scale);temp.rotation.set(...rotation);temp.updateMatrix();
    const g=geo.clone().applyMatrix4(temp.matrix);
    if(!this.parts.has(m))this.parts.set(m,[]);this.parts.get(m).push(g);
  }
  box(x,y,z,w,h,d,c,rot=0){this.add(unitBox,c,[x,y,z],[w,h,d],[0,rot,0]);}
  sphere(x,y,z,rx,ry,rz,c){this.add(sphereGeo,c,[x,y,z],[rx,ry,rz]);}
  cylinder(x,y,z,r,h,c,r2=r){const g = new THREE.CylinderGeometry(r2,r,h,10);this.add(g,c,[x,y,z]);g.dispose();}
  beam(a,b,r,c){const va=new THREE.Vector3(...a),vb=new THREE.Vector3(...b);const delta=vb.clone().sub(va);temp.position.copy(va).add(vb).multiplyScalar(.5);temp.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.clone().normalize());temp.scale.set(r,delta.length(),r);temp.updateMatrix();const g=cylinderGeo.clone().applyMatrix4(temp.matrix);const m=material(c);if(!this.parts.has(m))this.parts.set(m,[]);this.parts.get(m).push(g);}
  finish(){
    const groups=new Map();
    for(const [mat,geos] of this.parts){
      const solid=mat.isMeshStandardMaterial&&!mat.transparent&&mat.emissive.getHex()===0;
      const target=solid?vertexMat:mat;
      if(!groups.has(target))groups.set(target,[]);
      for(const original of geos){
        original.deleteAttribute('uv');const g=original.index?original.toNonIndexed():original;
        if(solid){const colors=new Float32Array(g.attributes.position.count*3);for(let i=0;i<colors.length;i+=3){colors[i]=mat.color.r;colors[i+1]=mat.color.g;colors[i+2]=mat.color.b;}g.setAttribute('color',new THREE.BufferAttribute(colors,3));}
        groups.get(target).push(g);if(g!==original)original.dispose();
      }
    }
    for(const [mat,geos] of groups){const merged=mergeGeometries(geos);const mesh=new THREE.Mesh(merged,mat);mesh.castShadow=true;mesh.receiveShadow=true;this.parent.add(mesh);geos.forEach(g=>g.dispose());}
    this.parts.clear();
  }
}
function mesh(geo,c,parent,pos=[0,0,0],opts={}){const m=new THREE.Mesh(geo,typeof c==='string'?material(c,opts):c);m.position.set(...pos);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
function box(parent,x,y,z,w,h,d,c){const m=mesh(unitBox,c,parent,[x,y,z]);m.scale.set(w,h,d);return m;}
function roundedShape(w,d,r=2){const s=new THREE.Shape();const x=-w/2,z=-d/2;s.moveTo(x+r,z);s.lineTo(x+w-r,z);s.quadraticCurveTo(x+w,z,x+w,z+r);s.lineTo(x+w,z+d-r);s.quadraticCurveTo(x+w,z+d,x+w-r,z+d);s.lineTo(x+r,z+d);s.quadraticCurveTo(x,z+d,x,z+d-r);s.lineTo(x,z+r);s.quadraticCurveTo(x,z,x+r,z);return s;}
function slab(parent,w,d,h,y,c,r=2,z=0){const geo=new THREE.ExtrudeGeometry(roundedShape(w,d,r),{depth:h,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.22,bevelThickness:.13,curveSegments:10});geo.rotateX(-Math.PI/2);return mesh(geo,c,parent,[0,y,z]);}
function curveTube(batch,curve,r,c,steps=60){const g=new THREE.TubeGeometry(curve,steps,r,5,false);batch.add(g,c);g.dispose();}

// Every visual is built from geometry or a locally generated canvas.
function makeText(text, {bg,fg='#304c3d',size=40,font='600',serif=false,aspect=4}={}){
  const canvas=document.createElement('canvas');canvas.width=512;canvas.height=Math.round(512/aspect);const ctx=canvas.getContext('2d');
  if(bg){ctx.fillStyle=bg;ctx.fillRect(0,0,canvas.width,canvas.height);}
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=fg;ctx.font=`${font} ${size}px ${serif?'Georgia':'Arial'}`;ctx.fillText(text,256,canvas.height/2,480);
  const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;texture.minFilter=THREE.LinearFilter;
  return new THREE.MeshBasicMaterial({map:texture,transparent:!bg,side:THREE.DoubleSide,depthWrite:!!bg});
}
function sign(parent,text,x,y,z,w,h,opts={},rotation=0){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),makeText(text,opts));m.position.set(x,y,z);m.rotation.y=rotation;parent.add(m);return m;}
function roof(batch,x,y,z,w,d,h,c){const geometry=new THREE.BufferGeometry();const v=new Float32Array([
  -w/2,0,-d/2,w/2,0,-d/2,0,h,-d/2, -w/2,0,d/2,0,h,d/2,w/2,0,d/2,
  -w/2,0,-d/2,0,h,-d/2,0,h,d/2, -w/2,0,-d/2,0,h,d/2,-w/2,0,d/2,
  w/2,0,-d/2,w/2,0,d/2,0,h,d/2,w/2,0,-d/2,0,h,d/2,0,h,-d/2]);geometry.setAttribute('position',new THREE.BufferAttribute(v,3));geometry.computeVertexNormals();batch.add(geometry,c,[x,y,z]);geometry.dispose();}
function arch(batch,x,y,z,w,h,d,c){batch.box(x,y+(h-w/2)/2,z,w,h-w/2,d,c);const shape=new THREE.Shape();shape.absarc(0,0,w/2,0,Math.PI,false);shape.lineTo(-w/2,0);const g=new THREE.ExtrudeGeometry(shape,{depth:d,bevelEnabled:false,curveSegments:12});batch.add(g,c,[x,y+h-w/2,z-d/2]);g.dispose();}

export function createCity(scene){
  const root=new THREE.Group();root.name='The Miniature American City — New Orleans';scene.add(root);
  const b=new Batch(root);const animated={trees:[],people:[],cars:[],trams:[],smoke:[],birds:[],flags:[],fireflies:[]};
  const windowMat=material('#eccb8d',{emissive:'#ffa846',emissiveIntensity:.12});
  const lampMat=material('#ffe3a3',{emissive:'#ffd18a',emissiveIntensity:.2});
  slab(root,76,64,1.1,-1.7,'#b9a98b',3.1,1);
  slab(root,75.9,63.9,.25,-.64,'#e6dac0',3.1,1);
  slab(root,75.3,63.3,.22,-.37,'#93ada1',2.8,1);
  slab(root,75,45.8,.82,-.2,'#bfc597',2.6,-8.5);
  slab(root,74.2,45,.13,.59,'#c6cca1',2.4,-8.5);
  // Layered cutaway edge and an understated maker's plaque.
  sign(root,'NEW ORLEANS  /  29.95° N, 90.07° W',3,-.85,33.24,20,.5,{size:27,fg:'#6a7868',aspect:23});
  const waterShape=new THREE.Shape();waterShape.moveTo(-37.5,-12.6);waterShape.bezierCurveTo(-12,-14.5,15,-11.8,37.5,-13.7);waterShape.lineTo(37.5,-29.8);waterShape.quadraticCurveTo(37.5,-32.5,34.8,-32.5);waterShape.lineTo(-34.8,-32.5);waterShape.quadraticCurveTo(-37.5,-32.5,-37.5,-29.8);waterShape.closePath();
  const waterGeo=new THREE.ShapeGeometry(waterShape,36);waterGeo.rotateX(-Math.PI/2);
  const waterMaterial=new THREE.MeshStandardMaterial({color:'#78aca0',roughness:.35,metalness:.15,transparent:true,opacity:.94,flatShading:true});
  const water=mesh(waterGeo,waterMaterial,root,[0,.54,0]);water.castShadow=false;
  // Generated shader ripples keep the river in motion without any image textures.
  waterMaterial.onBeforeCompile=shader=>{shader.uniforms.uTime={value:0};waterMaterial.userData.shader=shader;shader.vertexShader='uniform float uTime;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed.z += sin(position.x * 1.5 + uTime * .8) * .014;');shader.fragmentShader='uniform float uTime;\n'+shader.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n float ripple = sin(vViewPosition.x * 2.4 + vViewPosition.y * 5.0 + uTime) * sin(vViewPosition.x * 4.0 - uTime*.6); diffuseColor.rgb += ripple * .013;');};
  const rippleGroup=new THREE.InstancedMesh(unitBox,material('#bed3b8'),150);root.add(rippleGroup);rippleGroup.castShadow=false;rippleGroup.receiveShadow=false;
  const ripples=[];
  for(let i=0;i<150;i++){ripples.push({w:between(.2,1.4),x:between(-35,35),z:between(15.8,31.3),phase:rand()*Math.PI*2});rippleGroup.setColorAt(i,new THREE.Color(pick(['#d9e5cd','#cadbc4','#b4ccb8','#e0e5cf'])));} 
  // Continuous stone levee, grass lip, and riverfront promenade.
  b.box(0,.65,12.6,73,.7,1.5,'#adad8c');b.box(0,1.04,11.85,72,.13,1.6,'#decfb1');b.box(0,.96,13.1,72,.08,.17,'#e6d8bc');
  for(let x=-35;x<36;x+=1.8){b.box(x,1.04,12.7,.1,.23,.23,'#b3a98b');}
  for(let z of [-19,9]){b.box(0,.83,z,68,.055,4.1,'#9b9d8d');b.box(0,.85,z-2.17,68,.1,.38,'#e4d9bc');b.box(0,.85,z+2.17,68,.1,.38,'#e4d9bc');}
  for(let x of [-29,29]){b.box(x,.83,-5,4.1,.055,28,'#9b9d8d');b.box(x-2.18,.85,-5,.36,.1,28,'#e4d9bc');b.box(x+2.18,.85,-5,.36,.1,28,'#e4d9bc');}
  for(let x of [-14,14]){b.box(x,.83,-5,2.8,.055,28,'#a3a18e');b.box(x-1.55,.88,-5,.35,.13,28,'#e0d4b6');b.box(x+1.55,.88,-5,.35,.13,28,'#e0d4b6');}
  for(let x of [-20.5,20.5])b.box(x,.83,-2,14,.055,2.6,'#a5a18c');
  // Dash markings and zebra crossings, kept intentionally tiny.
  for(let x=-32;x<34;x+=3.3){if(Math.abs(x)<6)continue;b.box(x,.87,9,.9,.012,.07,'#d8ce9e');b.box(x,.87,-19,.9,.012,.07,'#d8ce9e');}
  for(let x of [-14,14])for(let z of [6.6,-16.6,-3.8,.2])for(let i=0;i<5;i++)b.box(x-.95+i*.46,.9,z,.22,.015,1.1,'#e9e0c7');
  for(let x of [-29,29])for(let z of [6,-16])for(let i=0;i<6;i++)b.box(x-1.3+i*.5,.9,z,.26,.02,1.1,'#e9dfbf');
  // Streetcar route: a true closed curve with smoothly rounded corners.
  const routePoints=[[-26,9],[0,9],[26,9],[29,6],[29,-16],[26,-19],[0,-19],[-26,-19],[-29,-16],[-29,6]].map(([x,z])=>new THREE.Vector3(x,Y+.03,z));
  const tramRoute=new THREE.CatmullRomCurve3(routePoints,true,'centripetal');
  for(let side of [-1,1]){const points=[];for(let i=0;i<=450;i++){const p=tramRoute.getPointAt(i/450),t=tramRoute.getTangentAt(i/450);p.x+=t.z*.46*side;p.z-=t.x*.46*side;p.y+=.04;points.push(p);}curveTube(b,new THREE.CatmullRomCurve3(points),.035,'#62716a',450);}
  for(let i=0;i<230;i++){const p=tramRoute.getPointAt(i/230),t=tramRoute.getTangentAt(i/230);b.box(p.x,.87,p.z,1.19,.035,.12,'#827d68',Math.atan2(t.x,t.z));}
  // Fine overhead cable and ornate green poles.
  const overhead=tramRoute.clone();overhead.points=tramRoute.points.map(p=>p.clone().setY(5.1));curveTube(b,overhead,.018,'#667b66',150);
  function lamp(x,z,rot=0){b.cylinder(x,Y+1.6,z,.055,3.2,palette.iron);b.cylinder(x,Y+.13,z,.16,.26,palette.iron);const dx=Math.cos(rot)*.35,dz=Math.sin(rot)*.35;b.beam([x,Y+3.1,z],[x+dx,Y+3.35,z+dz],.04,palette.iron);b.box(x+dx,Y+3.2,z+dz,.23,.34,.23,lampMat);b.box(x+dx,Y+3.41,z+dz,.36,.08,.35,palette.iron);b.cylinder(x+dx,Y+3.48,z+dz,.08,.13,palette.iron,0);}
  for(let x=-32;x<=32;x+=8){lamp(x,11.35);b.cylinder(x,3.02,7.1,.055,4.35,palette.iron);b.beam([x,5.1,7.1],[x,5.1,9],.025,palette.iron);}
  for(let z=-23;z<=6;z+=8){lamp(-26.6,z);lamp(26.6,z,Math.PI);}
  for(let x=-22;x<=24;x+=9)lamp(x,-16.2);
  function bench(x,z,rot=0){const group=new THREE.Group();group.position.set(x,Y,z);group.rotation.y=rot;const q=new Batch(group);for(let i=0;i<3;i++)q.box(0,.46,-.18+i*.18,1.25,.1,.13,'#9b7c53');for(let i=0;i<2;i++)q.box(0,.74+i*.18,-.32,1.25,.13,.09,'#9b7c53');for(let side of [-1,1]){q.box(side*.48,.23,0,.07,.46,.5,palette.iron);q.box(side*.48,.72,-.35,.055,.65,.055,palette.iron);}q.finish();root.add(group);}
  for(let x of [-22,-12,0,13,24])bench(x,11.9,Math.PI);
  // Curated, miniature French Quarter buildings, complete with iron galleries.
  const buildingColors=[palette.peach,palette.mint,palette.rose,palette.yellow,palette.blue,palette.lilac,palette.ivory];
  function building(x,z,w,d,h,color,opts={}){
    const front=z+d/2;
    b.box(x,Y+h/2,z,w,h,d,color);
    b.box(x,Y+.14,z,w+.14,.28,d+.12,palette.stone);
    b.box(x,Y+h+.05,z,w+.34,.18,d+.3,palette.chalk);
    b.box(x,Y+h+.2,z,w+.1,.2,d+.08,color);
    b.box(x,Y+h+.35,z,w+.25,.12,d+.2,palette.chalk);
    const roofColor=pick(['#667a70','#71847a','#947e68','#657d77']);
    if(opts.roof==='gable'){roof(b,x,Y+h+.29,z,w+.2,d+.22,1.15,roofColor);}else{b.box(x,Y+h+.435,z,w-.23,.04,d-.23,roofColor);b.box(x+w*.27,Y+h+.62,z-d*.2,.43,.7,.4,palette.terracotta);b.box(x+w*.27,Y+h+.98,z-d*.2,.58,.12,.54,palette.chalk);}
    // Horizontal plaster bands, corner quoins, and recessed shuttered windows.
    const floors=Math.max(1,Math.floor(h/1.65)),cols=Math.max(2,Math.floor(w/1.05));
    for(let floor=0;floor<floors;floor++){
      const fy=Y+1+floor*1.65;
      b.box(x,Y+.12+floor*1.65,front+.02,w,.09,.08,palette.chalk);
      for(let col=0;col<cols;col++){
        const wx=x-w/2+(col+.5)*w/cols,ww=Math.min(.53,w/cols*.58);
        b.box(wx,fy,front+.025,ww+.13,.94,.07,palette.chalk);b.box(wx,fy,front+.073,ww,.8,.05,windowMat);
        b.box(wx,fy,front+.108,.035,.8,.025,palette.ivory);b.box(wx,fy+.03,front+.11,ww,.035,.025,palette.ivory);
        const shutter=opts.shutters||pick(['#3c6b5b','#6c8c72','#6a807a','#a16a59']);
        for(let side of [-1,1]){b.box(wx+side*(ww/2+.16),fy,front+.09,.22,.89,.075,shutter);for(let sl=0;sl<5;sl++)b.box(wx+side*(ww/2+.16),fy-.3+sl*.14,front+.138,.19,.018,.025,'#3c5b4d');}
      }
    }
    for(let side of [-1,1])for(let j=0;j<Math.floor(h/.5);j++)b.box(x+side*(w/2-.06),Y+.3+j*.5,front+.045,.23,.22,.08,palette.chalk);
    if(floors>=2){
      const gy=Y+1.85;
      b.box(x,gy,front+.45,w+.1,.13,.98,'#6b7768');
      for(let px=x-w/2+.1;px<x+w/2;px+=.23){b.box(px,gy+.45,front+.91,.027,.83,.026,palette.iron);b.sphere(px,gy+.45,front+.92,.075,.12,.025,palette.iron);}
      b.box(x,gy+.88,front+.91,w+.11,.065,.06,palette.iron);b.box(x,gy+.06,front+.91,w+.1,.05,.05,palette.iron);
      for(let side of [-1,1]){b.box(x+side*(w/2-.05),Y+1.07,front+.83,.058,1.6,.058,palette.iron);b.box(x+side*(w/2-.05),gy+.45,front+.43,.035,.84,.88,palette.iron);}
      if(rand()>.35){b.box(x,gy+.18,front+.93,w*.43,.24,.22,'#ab795b');for(let i=0;i<5;i++)b.sphere(x-w*.17+i*w*.085,gy+.37,front+.94,.14,.15,.17,pick(['#547e4c','#82995e','#be8c8f']));}
    }
    if(opts.awning){const ay=Y+1.6,ac=opts.awning;for(let i=0;i<Math.floor(w/.28);i++){const ax=x-w/2+.14+i*.28;b.box(ax,ay,front+.46,.28,.07,.8,i%2?palette.chalk:ac,-0);b.box(ax,ay-.12,front+.84,.28,.25,.055,i%2?palette.chalk:ac);}}
    if(opts.name){b.box(x,Y+1.28,front+.11,w*.8,.31,.09,palette.dark);sign(root,opts.name,x,Y+1.28,front+.165,w*.72,.23,{size:33,fg:'#f3dfaf',aspect:w*3});}
    // Side windows make orbiting rewarding.
    for(let side of [-1,1])for(let j=0;j<2;j++)for(let fl=0;fl<floors;fl++){b.box(x+side*(w/2+.025),Y+1+fl*1.65,z-d*.25+j*d*.5,.055,.8,.5,palette.chalk);b.box(x+side*(w/2+.061),Y+1+fl*1.65,z-d*.25+j*d*.5,.025,.65,.36,windowMat);}
    if(rand()>.5){b.cylinder(x-w*.32,Y+.35,front+1.05,.2,.68,'#b78861');b.sphere(x-w*.32,Y+.84,front+1.05,.38,.5,.38,'#66854f');}
  }
  // Rear residential blocks.
  const rearXs=[-24,-20,-9,-5,5,9,18,22];
  rearXs.forEach((x,i)=>building(x,-24.3,3.3,4,between(3.2,5.3),buildingColors[i%7],{roof:i%3===0?'gable':'flat'}));
  // Colorful galleries on either side of the cathedral.
  for(let i=0;i<3;i++)building(-23+i*3.6,-11.8,3.3,5.3,4.7+(i%2)*1.6,buildingColors[i],{name:['VIEUX CARRÉ','ROUX & CO.','LA GALERIE'][i],shutters:'#486e5a'});
  building(-8.5,-11.1,5.3,5.9,4.65,palette.ivory,{name:'THE CABILDO',shutters:'#5f7665'});
  building(8.5,-11.1,5.3,5.9,4.65,palette.ivory,{name:'THE PRESBYTÈRE',shutters:'#5f7665'});
  for(let i=0;i<3;i++)building(17.8+i*3.55,-11.8,3.25,5.3,4.2+(i%2)*1.65,buildingColors[(i+3)%7],{name:['PETITE MAISON','ROYAL STREET','LE JARDIN'][i]});
  // Street-facing corner shops and pocket courtyards.
  building(-23.5,2.1,4.4,5.2,4.9,palette.rose,{name:'MAISON ROSE',awning:'#b16e56'});
  building(-18.5,2.1,4.6,5.2,6.3,palette.yellow,{name:'CAFÉ CRÉOLE',awning:'#5c7e63'});
  building(-9.5,2.2,5.1,5.1,4.8,palette.mint,{name:'PETIT JAZZ',awning:'#527b67'});
  building(10,2.1,4.9,5.1,4.9,palette.peach,{name:'BEIGNETS',awning:'#4d8062'});
  // Back courtyards, paving and planters.
  for(let x of [-22,-18,19,24]){b.box(x,.88,-6,2.4,.06,1.1,'#d7c5a4');}
  // Cathedral: three spires, pediment, rose windows, clock faces, and steps.
  b.box(0,Y+2.8,-11,7.4,5.6,7.8,palette.chalk);roof(b,0,Y+5.65,-11,7.65,7.9,2.05,'#7d8e82');
  b.box(0,Y+3.15,-6.95,7.6,6.3,.35,palette.chalk);
  roof(b,0,Y+5.8,-6.63,7.9,.35,1.9,palette.chalk);
  for(let x of [-3.2,3.2]){
    b.box(x,Y+4.15,-7.7,1.5,8.3,1.6,palette.ivory);
    for(let y of [Y+3,Y+5.4,Y+7.4])b.box(x,y,-7.7,1.7,.16,1.8,palette.chalk);
    b.box(x,Y+8.4,-7.7,1.75,.2,1.85,palette.chalk);
    b.cylinder(x,Y+9.72,-7.7,.95,2.6,'#516e69',0);b.beam([x,Y+11,-7.7],[x,Y+11.55,-7.7],.033,palette.gold);b.beam([x-.18,Y+11.36,-7.7],[x+.18,Y+11.36,-7.7],.03,palette.gold);
    arch(b,x,Y+6.05,-6.86,.55,1.14,.08,'#56766c');arch(b,x,Y+3.6,-6.86,.58,1.4,.09,'#6f8174');
  }
  b.box(0,Y+7.6,-8,1.95,4.5,1.7,palette.chalk);b.box(0,Y+9.84,-8,2.25,.22,2,palette.ivory);b.cylinder(0,Y+10.2,-8,1.08,.65,'#516e69',.7);b.cylinder(0,Y+11.7,-8,.8,2.5,'#516e69',0);b.beam([0,Y+12.95,-8],[0,Y+13.6,-8],.038,palette.gold);b.beam([-.22,Y+13.35,-8],[.22,Y+13.35,-8],.035,palette.gold);
  for(let x of [-2,0,2]){arch(b,x,Y+.15,-6.69,1.04,2.35,.1,palette.stone);arch(b,x,Y+.18,-6.61,.8,2.08,.1,'#4a655b');b.box(x,Y+.95,-6.54,.035,1.6,.02,palette.gold);}
  for(let x of [-2,0,2])arch(b,x,Y+3.0,-6.57,.8,1.5,.08,'#70897a');
  for(let y of [Y+2.66,Y+5.4])b.box(0,y,-6.46,7.5,.13,.18,palette.ivory);
  for(let x of [-2.9,-1.05,1.05,2.9])b.box(x,Y+2.9,-6.46,.19,5.4,.18,palette.ivory);
  for(let i=0;i<4;i++)b.box(0,Y-.02+i*.1,-5.9-i*.16,8-i*.22,.12,.5,palette.ivory);
  const clockMat=(()=>{const can=document.createElement('canvas');can.width=256;can.height=256;const c=can.getContext('2d');c.fillStyle='#f6ecd3';c.beginPath();c.arc(128,128,118,0,Math.PI*2);c.fill();c.strokeStyle='#4b6052';c.lineWidth=9;c.stroke();c.save();c.translate(128,128);for(let i=0;i<12;i++){c.rotate(Math.PI/6);c.fillStyle='#4b6052';c.fillRect(-3,-99,6,12);}c.lineWidth=7;c.beginPath();c.moveTo(0,0);c.lineTo(0,-70);c.moveTo(0,0);c.lineTo(44,24);c.stroke();c.restore();const t=new THREE.CanvasTexture(can);t.colorSpace=THREE.SRGBColorSpace;return new THREE.MeshBasicMaterial({map:t,transparent:true});})();
  const clock=new THREE.Mesh(new THREE.PlaneGeometry(1.2,1.2),clockMat);clock.position.set(0,Y+8.5,-7.13);root.add(clock);
  sign(root,'ST. LOUIS',0,Y+5.76,-6.42,2.45,.32,{size:42,fg:'#8e8b6c',serif:true,aspect:8});
  // Jackson Square's parterre garden and diagonal brick walkways.
  b.box(0,.9,1.0,12.2,.18,11.8,'#dfcaa1');b.box(0,1.01,1,10.5,.08,10.4,'#92a56c');
  for(let x of [-3.25,3.25])for(let z of [-2.1,4.1]){
    b.box(x,1.08,z,3.8,.16,3.6,'#c6b98d');b.box(x,1.19,z,3.42,.13,3.22,'#7e9b5d');
    for(let i=0;i<10;i++)b.sphere(x+between(-1.4,1.4),1.31,z+between(-1.3,1.3),.12,.09,.12,pick(['#e1c582','#dc9e83','#efe0ac','#c5bd7b']));
  }
  b.box(0,1.18,1,1.5,.08,11.9,palette.path);b.box(0,1.18,1,12.1,.08,1.4,palette.path);
  const diagLen=Math.sqrt(10.3**2+10.8**2);b.box(0,1.2,1,.8,.06,diagLen,palette.path,Math.atan2(10.3,10.8));b.box(0,1.2,1,.8,.06,diagLen,palette.path,-Math.atan2(10.3,10.8));
  b.cylinder(0,1.2,1,1.8,.12,palette.path);b.box(0,1.55,1,1.08,.7,1.1,'#b2ad8c');b.box(0,1.94,1,1.4,.12,1.4,'#d4c8a2');
  // Sculptural, rearing bronze horse and rider.
  const bronze='#526d59';b.sphere(0,2.52,1,.28,.4,.62,bronze);b.sphere(0,2.9,.51,.2,.38,.21,bronze);b.sphere(0,3.1,.35,.17,.19,.29,bronze);b.beam([-.17,2.45,1.33],[-.22,2.05,1.4],.06,bronze);b.beam([.17,2.45,1.33],[.22,2.05,1.4],.06,bronze);b.beam([-.17,2.62,.67],[-.2,2.85,.25],.05,bronze);b.beam([.17,2.62,.67],[.2,2.8,.32],.05,bronze);b.beam([0,2.6,1.5],[.1,2.25,1.8],.05,bronze);b.box(0,3.05,1,.3,.6,.3,bronze);b.sphere(0,3.46,.94,.15,.16,.15,bronze);b.box(0,3.57,.94,.43,.06,.36,bronze);b.beam([.15,3.25,.9],[.4,3.6,.64],.055,bronze);
  // Delicate iron fence around the square, with openings at the cardinal paths.
  for(let side of [-1,1]){
    for(let x=-5.8;x<=5.8;x+=.29){if(Math.abs(x)<.9)continue;for(let z of [-4.8,6.8]){b.box(x,1.5,z,.027,.88,.028,palette.iron);b.sphere(x,1.97,z,.045,.07,.045,palette.iron);}}
    for(let z=-4.7;z<6.7;z+=.29){if(Math.abs(z-1)<.85)continue;b.box(side*5.95,1.5,z,.028,.88,.027,palette.iron);}
    for(let y of [1.21,1.81]){for(let x of [-3.4,3.4])for(let z of [-4.8,6.8])b.box(x,y,z,4.9,.035,.035,palette.iron);b.box(side*5.95,y,-2.4,.035,.035,4.3,palette.iron);b.box(side*5.95,y,4.4,.035,.035,4.3,palette.iron);}
  }
  for(let x of [-5.9,5.9])for(let z of [-4.8,6.8]){b.box(x,1.45,z,.25,1.1,.25,'#a6a17b');lamp(x,z);}
  for(let x of [-4.9,4.9])for(let z of [-1.3,3.4])bench(x,z,x<0?Math.PI/2:-Math.PI/2);
  // Trees are low-poly sculpted foliage clusters on subtly animated crowns.
  const treeMats=['#658952','#7c985c','#91a66c','#52784d','#6d9259'].map(c=>material(c,{flatShading:true}));
  function tree(x,z,size=1,kind='oak'){
    if(kind==='palm'){
      const h=4.1*size;b.beam([x,Y,z],[x+.3*size,Y+h,z],.14*size,'#a79266');
      for(let i=0;i<9;i++){const a=i*Math.PI*2/9;const pts=[new THREE.Vector3(x+.3*size,Y+h,z),new THREE.Vector3(x+.3*size+Math.cos(a)*1.0*size,Y+h+.35*size,z+Math.sin(a)*1*size),new THREE.Vector3(x+.3*size+Math.cos(a)*2.05*size,Y+h-.65*size,z+Math.sin(a)*2.05*size)];const curve=new THREE.CatmullRomCurve3(pts);curveTube(b,curve,.095*size,pick(['#6d8d50','#819b5c','#547c4a']),10);for(let j=0;j<5;j++){const p=curve.getPoint(.3+j*.13);const side=.42*size*(1-j*.1);b.beam([p.x,p.y,p.z],[p.x+Math.sin(a)*side,p.y-.22*size,p.z-Math.cos(a)*side],.04*size,'#779750');b.beam([p.x,p.y,p.z],[p.x-Math.sin(a)*side,p.y-.22*size,p.z+Math.cos(a)*side],.04*size,'#779750');}}
      return;
    }
    const h=between(2.4,3.2)*size;b.cylinder(x,Y+h/2,z,.16*size,h,'#8c8160',.11*size);
    for(let k=0;k<3;k++){const a=k*2.1;b.beam([x,Y+h*.5,z],[x+Math.cos(a)*.8*size,Y+h*.95,z+Math.sin(a)*.8*size],.07*size,'#8c8160');}
    const crown=new THREE.Group();crown.position.set(x,Y+h,z);root.add(crown);
    const tb=new Batch(crown);
    for(let k=0;k<6;k++){const a=k*2.4;const rad=k===0?0:between(.5,1)*size;tb.add(sphereGeo,pick(treeMats),[Math.cos(a)*rad,between(-.1,.8)*size,Math.sin(a)*rad],[between(.8,1.3)*size,between(.8,1.2)*size,between(.8,1.3)*size],[rand(),rand(),rand()]);}
    tb.finish();animated.trees.push({group:crown,phase:rand()*6.28,amount:.018/size});
    if(size>1.0)for(let i=0;i<4;i++){const a=rand()*6.28;b.beam([x+Math.cos(a)*1.1*size,Y+h-.3,z+Math.sin(a)*1.1*size],[x+Math.cos(a)*1.15*size,Y+h-1.1,z+Math.sin(a)*1.15*size],.025,'#a8b197');}
    // Soft grounding disc made from geometry, rather than a texture.
    const disc=mesh(new THREE.CircleGeometry(1.2*size,16),new THREE.MeshBasicMaterial({color:'#5d7750',transparent:true,opacity:.11,depthWrite:false}),root,[x,Y+.015,z]);disc.rotation.x=-Math.PI/2;disc.castShadow=false;
  }
  for(let x of [-4.4,4.4])for(let z of [-3.1,5.15])tree(x,z,.85);
  for(let x of [-33,-24,-6,7,24,33])tree(x,11.2,.75,'palm');
  for(let [x,z,s] of [[-33,-25,1.3],[-32,-12,1.25],[-33,1,1.2],[-26,-27,1.1],[-14,-27,1.25],[0,-26,1.45],[13,-27,1.2],[27,-27,1.2],[33,-23,1.4],[33,-9,1.3],[33,3,1.25],[-10,-4.2,.7],[10,-4.2,.7],[-20,-6.1,.65],[22,-6,.65],[-24.5,6.2,.65],[-7,5.5,.65],[7,5.8,.65]])tree(x,z,s);
  // Riverfront park, tiny shrubs, and beds of flowers.
  for(let i=0;i<90;i++){const x=between(-34,34),z=pick([-27.2,-26.5]);b.sphere(x,Y+.18,z,.25,.25,.24,pick(['#8a9f64','#76965c','#a4af74']));}
  // A produce market with terracotta roof and mint-and-cream stalls.
  b.box(21,Y+.16,2,10.3,.3,6,'#d8c7a4');
  for(let x=16.5;x<=25.5;x+=1.8)for(let z of [0,4])b.cylinder(x,Y+1.35,z,.08,2.7,'#6d8065');
  roof(b,21,Y+2.75,2,11,5.1,1.25,'#b57854');b.box(21,Y+2.8,2,11.1,.1,5.3,'#bd8a65');
  for(let i=0;i<4;i++){
    const x=17.4+i*2.4;const ac=pick(['#6d9978','#c7a85f','#bf7e62']);
    for(let j=0;j<8;j++){b.box(x-.95+j*.27,Y+1.67,4.65,.27,.075,1.2,j%2?palette.chalk:ac);b.box(x-.95+j*.27,Y+1.52,5.24,.27,.25,.055,j%2?palette.chalk:ac);}
    b.box(x,Y+.75,4.55,2.1,.12,.9,'#a78054');for(let j=0;j<3;j++){b.box(x-.64+j*.64,Y+.89,4.55,.56,.2,.64,'#be9b65');for(let k=0;k<5;k++)b.sphere(x-.84+j*.64+rand()*.4,Y+1.06,4.35+rand()*.4,.11,.1,.11,pick(['#dcac52','#a8ab58','#c77554','#c9bc67']));}
    for(let side of [-1,1])b.box(x+side*.89,Y+.4,4.55,.08,.7,.68,'#a78054');
  }
  sign(root,'F R E N C H   M A R K E T',21,Y+3.03,4.72,6.3,.46,{size:38,fg:'#f7e2b7',aspect:12},0);
  // Cafe tables, parasols, stools, beignets and coffee cups.
  function cafeTable(x,z,umbrella=true){b.cylinder(x,Y+.6,z,.5,.1,'#eadaba');b.cylinder(x,Y+.3,z,.045,.6,palette.iron);b.cylinder(x,Y+.05,z,.25,.08,palette.iron);for(let a of [0,2.1,4.2]){const sx=x+Math.cos(a)*.8,sz=z+Math.sin(a)*.8;b.cylinder(sx,Y+.34,sz,.22,.08,palette.iron);for(let side of [-1,1])b.box(sx+side*.13,Y+.17,sz,.035,.34,.035,palette.iron);}
    if(umbrella){b.cylinder(x,Y+1.3,z,.025,2.6,'#8a8065');const g=new THREE.ConeGeometry(1.32,.55,8);mesh(g,pick(['#e3cca0','#acbd96','#d7b58c']),root,[x,Y+2.5,z]);}
    b.cylinder(x+.18,Y+.72,z,.07,.15,palette.chalk);b.cylinder(x-.17,Y+.67,z+.12,.15,.025,palette.chalk);b.sphere(x-.17,Y+.72,z+.12,.08,.045,.08,'#e0b76a');}
  for(let p of [[16,6.4],[20,6.3],[24,6.3],[-19,6.3],[-22.5,6.1],[9,6.2]])cafeTable(...p);
  // Local touches: blue street-name tiles, fire hydrants, bins, easels, shop chalkboards.
  function streetSign(x,z,text){b.cylinder(x,Y+1.18,z,.035,2.36,palette.iron);b.box(x,Y+2.15,z,1.6,.28,.06,'#4a766c');sign(root,text,x,Y+2.15,z+.037,1.45,.19,{size:31,fg:'#f0ead0',aspect:8});}
  streetSign(-15.8,-.8,'ROYAL ST.');streetSign(15.8,7,'DECATUR ST.');streetSign(-27,-17,'ST. PETER');
  for(let x of [-26,-15,15,27]){b.cylinder(x,Y+.27,10.9,.18,.52,'#ad7351');b.sphere(x,Y+.57,10.9,.2,.15,.2,'#c58b5d');b.beam([x-.25,Y+.36,10.9],[x+.25,Y+.36,10.9],.06,'#ad7351');}
  for(let [x,z] of [[-6.8,6.8],[6.7,-4.4],[-26,5],[26,-15],[17,11.2]]){b.cylinder(x,Y+.35,z,.22,.7,palette.dark);b.cylinder(x,Y+.72,z,.25,.06,'#758271');}
  for(let [x,z] of [[-6.7,3.2],[6.8,3],[-8,6]]){b.beam([x-.35,Y,z],[x,Y+1.5,z],.025,'#9c815d');b.beam([x+.35,Y,z],[x,Y+1.5,z],.025,'#9c815d');b.beam([x,Y+1.4,z],[x,Y,z-.4],.025,'#9c815d');b.box(x,Y+1.15,z+.025,.65,.55,.045,'#eee0bc');b.box(x,Y+1.16,z+.052,.49,.39,.005,'#b5c0a0');b.sphere(x-.05,Y+1.16,z+.061,.13,.13,.005,'#a78463');}
  for(let [x,z] of [[-18,5.1],[-9.4,5.8],[9.4,5.4]]){b.box(x,Y+.55,z,.52,.9,.07,'#7d775b');b.box(x,Y+.55,z+.045,.43,.76,.02,'#3c594d');sign(root,'café',x,Y+.63,z+.063,.37,.2,{size:65,fg:'#e7dfb7',serif:true,aspect:2});}
  // Clotheslines flutter between two pastel roofs.
  b.beam([-23,6.9,-11],[-17,6.9,-11],.015,palette.iron);
  for(let i=0;i<5;i++){const cloth=box(root,-22.3+i*1.07,6.55,-11,.55,.7,.025,pick(['#efdfc2','#d7aa93','#b9c5aa','#e7cb87']));animated.flags.push({mesh:cloth,phase:rand()*6.28});}
  // Tiny brass band and a street-side music stand. Instruments are geometry too.
  const bandLocations=[[-6.8,0],[-7.2,-1.2],[-6.5,-2.3],[-7.6,1.1]];
  // Boat jetty, bollards, mooring ropes, and lifesavers.
  b.box(7,.95,16.5,8,.35,1.8,'#c2ab80');b.box(7,.9,14.7,1.5,.3,2,'#c9b58e');
  for(let x=3.3;x<11;x+=.36)b.box(x,1.14,16.5,.3,.03,1.72,'#d1bd95');
  for(let x of [3.2,10.8])for(let z of [15.8,17.3]){b.cylinder(x,.5,z,.12,1.8,'#8d805f');b.cylinder(x,1.47,z,.16,.13,'#546d5a');}
  sign(root,'RIVERBOAT LANDING',7,1.55,15.55,3.2,.32,{size:36,fg:'#55664f',aspect:10});
  // One little fragment of the city's steel river crossing.
  b.box(-31,4.7,23,3.7,.35,22,'#9ba68e');b.box(-31,4.92,23,3.15,.1,22,'#9a9b86');
  for(let z of [15,27])for(let x of [-32.2,-29.8])b.box(x,2.5,z,.6,4.1,.9,'#a7ac96');
  for(let side of [-1,1]){
    const x=-31+side*1.75;
    b.beam([x,5.1,12],[x,5.1,34],.09,'#64877b');
    for(let j=0;j<6;j++){const z=12+j*3.65,peak=6.6+(1-Math.abs(j-2.5)/3)*2.3;b.beam([x,5.1,z],[x,peak,z+1.83],.085,'#64877b');b.beam([x,peak,z+1.83],[x,5.1,z+3.65],.085,'#64877b');if(j<5)b.beam([x,peak,z+1.83],[x,6.6+(1-Math.abs(j+1-2.5)/3)*2.3,z+5.48],.075,'#64877b');}
    for(let z=12;z<34;z+=3.65)b.beam([x,5.15,z],[x,6.6,z],.065,'#64877b');
  }
  for(let z=13;z<34;z+=3.65)b.beam([-32.75,6.6,z],[-29.25,6.6,z],.065,'#64877b');
  b.finish();
  // Tram body is kept separate for travel; details are merged into a few meshes.
  function makeTram(){const group=new THREE.Group();const t=new Batch(group);t.box(0,.82,0,1.22,1.12,4.4,'#315f4b');t.box(0,1.83,0,1.45,.18,4.76,'#d9c797');t.box(0,1.94,0,1.1,.09,4.2,'#6a7763');t.box(0,.59,0,1.25,.12,4.47,'#cfb06a');
    for(let side of [-1,1]){for(let i=0;i<7;i++){t.box(side*.63,1.3,-1.68+i*.56,.05,.73,.43,windowMat);t.box(side*.66,1.31,-1.68+i*.56,.035,.8,.045,'#dbc58d');}t.box(side*.64,.96,0,.03,.08,4.25,'#c4aa67');for(let zz of [-1.43,1.43]){const wheel=new THREE.CylinderGeometry(.25,.25,.14,10);t.add(wheel,palette.iron,[side*.61,.28,zz],[1,1,1],[0,0,Math.PI/2]);wheel.dispose();}}
    for(let zz of [-2.23,2.23]){t.box(0,1.31,zz,1.04,.68,.035,windowMat);t.box(0,.78,zz,1.16,.12,.04,'#d5bc7b');t.sphere(0,.63,zz*1.005,.12,.12,.04,lampMat);t.box(0,.37,zz*1.03,.9,.12,.3,'#697663');}
    t.beam([0,1.95,-.8],[0,4.2,.5],.026,palette.iron);t.box(0,4.18,.5,.45,.05,.1,palette.iron);t.finish();sign(group,'ST. CHARLES',0,1.76,2.26,1.07,.15,{size:33,fg:'#315542',bg:'#e1cca0',aspect:7});sign(group,'922',0,.91,2.27,.3,.17,{size:55,fg:'#e2c88d',aspect:2});for(let i=0;i<5;i++){const head=mesh(sphereGeo,pick(['#b7815c','#e0b38b','#835d45']),group,[pick([-.3,.3]),1.31,-1.3+i*.6]);head.scale.set(.11,.13,.11);}return group;}
  for(let offset of [.07,.56]){const tram=makeTram();root.add(tram);animated.trams.push({group:tram,progress:offset,speed:.0062});}
  function makeCar(color){const g=new THREE.Group();const q=new Batch(g);q.box(0,.46,0,.91,.4,1.85,color);q.box(0,.79,-.05,.77,.36,.98,color);q.box(0,.85,.46,.65,.23,.025,'#6a8980');q.box(0,.85,-.55,.65,.23,.025,'#6a8980');for(let side of [-1,1]){q.box(side*.39,.84,-.03,.026,.24,.77,'#6a8980');for(let z of [-.59,.59])q.sphere(side*.46,.25,z,.12,.23,.23,palette.iron);q.box(side*.28,.49,.94,.19,.12,.025,lampMat);q.box(side*.28,.49,-.94,.19,.1,.025,'#b96d4e');}q.box(0,.3,.99,.85,.1,.12,'#aeb6a3');q.finish();return g;}
  for(let i=0;i<8;i++){const car=makeCar(pick(['#ccad6c','#c17c64','#8fa698','#e6dbc1','#7f9393','#ac8c8a']));root.add(car);animated.cars.push({group:car,progress:i/8+.025,speed:i%2?.009:-.008,offset:i%2?1.35:-1.35});}
  // A handcrafted paddle steamer with decks, railings, stacks and turning red wheel.
  const boat=new THREE.Group();root.add(boat);boat.position.set(7,.63,24);
  const sb=new Batch(boat);sb.box(0,.42,0,3.6,.62,9.8,'#e7debe');sb.box(0,.12,0,3.3,.28,9.3,'#8b5550');
  // Bow sculpted as a tapered wedge.
  const bowGeo=new THREE.CylinderGeometry(1.8,1.65,.55,3);sb.add(bowGeo,'#e7debe',[0,.42,4.75],[1,1,1],[0,0,0]);bowGeo.dispose();
  sb.box(0,.82,0,3.85,.14,10,'#efe3c4');sb.box(0,1.45,-.2,2.7,1.2,7.8,'#f0e5c8');sb.box(0,2.12,-.1,3.7,.15,9.4,'#e9d8ad');sb.box(0,2.65,-.55,2.1,1.05,5.7,'#f2e6c8');sb.box(0,3.25,-.3,3,.15,7.5,'#d9c69e');sb.box(0,3.58,1.6,1.55,.7,1.6,'#efe2bf');sb.box(0,3.99,1.6,1.9,.12,1.95,'#a77959');
  for(let side of [-1,1]){
    for(let i=0;i<9;i++){const z=-3.6+i*.86;arch(sb,side*1.37,.97,z,.45,.8,.05,'#66877b');sb.box(side*1.68,1.44,z,.065,1.2,.065,'#f3e7c7');}
    for(let deck of [1,2]){const y=deck===1?2.25:3.38,xx=deck===1?1.75:1.4;for(let z=-3.8;z<=3.8;z+=.3)sb.box(side*xx,y+.21,z,.035,.48,.035,'#f7e9cb');sb.box(side*xx,y+.46,0,.06,.06,8,'#b57c5e');}
    for(let z of [-2,-.7,.6,1.9])sb.box(side*1.06,2.7,z,.035,.65,.44,windowMat);
    sb.cylinder(side*.75,3.95,-1.25,.24,2.1,'#555e50');sb.cylinder(side*.75,4.94,-1.25,.32,.18,'#b77852');sb.cylinder(side*.75,5.09,-1.25,.33,.12,'#d5bc80');
    sb.box(side*.77,3.6,1.6,.025,.38,.95,windowMat);
  }
  sb.box(0,3.6,2.41,1.1,.38,.025,windowMat);sb.beam([0,3.3,-3.5],[0,5.35,-3.5],.035,'#8b805e');sb.finish();
  sign(boat,'C R E S C E N T   Q U E E N',0,2.07,4.62,2.8,.23,{size:28,fg:'#885a41',bg:'#e9d9b4',aspect:12});
  const flag=new THREE.Group();flag.position.set(0,5.1,-3.5);boat.add(flag);box(flag,.36,0,0,.7,.4,.02,'#c17f66');for(let i=0;i<3;i++)box(flag,.36,-.15+i*.12,.015,.7,.042,.015,palette.ivory);box(flag,.13,.05,.026,.25,.22,.01,'#738c91');animated.flags.push({mesh:flag,phase:0});
  const paddle=new THREE.Group();paddle.position.set(0,.7,-4.85);boat.add(paddle);const pb=new Batch(paddle);
  for(let side of [-1,1]){const ring=new THREE.TorusGeometry(.94,.075,6,18);pb.add(ring,'#ae5f48',[side*1.08,0,0],[1,1,1],[0,Math.PI/2,0]);ring.dispose();}
  for(let i=0;i<10;i++){const a=i*Math.PI*2/10;pb.box(0,Math.sin(a)*.95,Math.cos(a)*.95,2.25,.19,.35,'#b8634a',0);for(let side of [-1,1])pb.beam([side*1.08,0,0],[side*1.08,Math.sin(a)*.96,Math.cos(a)*.96],.045,'#a45b45');}pb.finish();
  const smokeMat=new THREE.MeshBasicMaterial({color:'#dce3cf',transparent:true,opacity:.3,depthWrite:false});
  for(let side of [-1,1])for(let i=0;i<6;i++){const puff=new THREE.Mesh(sphereGeo,smokeMat.clone());boat.add(puff);animated.smoke.push({mesh:puff,side,phase:i/6});}
  const wakeGroup=new THREE.Group();root.add(wakeGroup);for(let i=0;i<5;i++){const line=box(wakeGroup,0,0,0,2+i*.45,.014,.055,'#c4d9bc');line.userData={i};line.castShadow=false;}
  // Inhabitants have articulated arms and legs; no featureless sliding tokens.
  function person(x,z,{shirt=pick(['#be7b5c','#e2c481','#789b88','#d6bca0','#98a7aa','#aa8d9e']),skin=pick(['#d8aa7c','#ba875f','#8c6245','#e0b58a']),sitting=false,musician=false,stationary=false}={}){
    const g=new THREE.Group();g.position.set(x,Y,z);root.add(g);const scale=between(.84,1.09);g.scale.setScalar(scale);
    const body=new Batch(g);body.box(0,.68,0,.24,.36,.16,shirt);body.sphere(0,.99,0,.135,.15,.125,skin);body.sphere(0,1.07,-.015,.14,.09,.125,pick(['#695541','#aa9268','#454a39','#9b8771']));
    const legs=[],arms=[];
    for(let side of [-1,1]){const leg=new THREE.Group();leg.position.set(side*.07,.5,0);g.add(leg);const lb=new Batch(leg);lb.box(0,-.19,0,.085,.38,.09,pick(['#5c7168','#7e816a','#5a6561']));lb.box(0,-.38,.025,.09,.06,.14,'#515847');lb.finish();legs.push(leg);const arm=new THREE.Group();arm.position.set(side*.16,.82,0);g.add(arm);const ab=new Batch(arm);ab.box(0,-.14,0,.075,.28,.075,shirt);ab.sphere(0,-.3,0,.05,.055,.05,skin);ab.finish();arms.push(arm);}
    if(rand()>.65){body.cylinder(0,1.11,0,.2,.045,'#d7c396');body.cylinder(0,1.18,0,.14,.12,'#d7c396',.125);}body.finish();
    if(sitting){g.position.y+=.23;legs.forEach(l=>l.rotation.x=-Math.PI/2);arms.forEach(l=>l.rotation.x=-.5);}
    if(musician){arms[0].rotation.x=-1.25;arms[1].rotation.x=-1;const instrument=new THREE.Group();g.add(instrument);const ib=new Batch(instrument);ib.beam([.1,.79,.05],[.1,.79,.42],.045,palette.gold);ib.cylinder(.1,.79,.48,.16,.08,palette.gold,.08);ib.finish();instrument.rotation.x=.0;}
    animated.people.push({group:g,legs,arms,start:new THREE.Vector3(x,Y,z),phase:rand()*Math.PI*2,range:stationary||sitting||musician?0:between(1.4,3.2),axis:rand()>.5?'x':'z',speed:between(.17,.3),sitting,musician});return g;
  }
  // Sidewalk walkers follow small neighborhood loops, with pauses at each turn.
  for(let i=0;i<20;i++)person(between(-25,25),pick([6.45,11,-16.3]),{});
  for(let i=0;i<10;i++)person(pick([-26.4,-15.9,15.9,26.4]),between(-15,3),{});
  for(let [x,z] of [[-1,3],[1.2,-.4],[.6,5.5],[-3,.8],[3,1.4],[-5.5,-.6],[4.9,3.8],[17.2,5.4],[22,5.5],[24,4.8]])person(x,z,{stationary:true});
  for(let [x,z] of bandLocations)person(x,z,{musician:true,shirt:pick(['#e8d9b6','#e3cfa2','#e6d8c2'])});
  for(let x of [-22,-12,13,24]){const p=person(x,11.82,{sitting:true});p.rotation.y=Math.PI;}
  // A painter, a flower seller, and a very small dog.
  person(6.7,2,{stationary:true,shirt:'#b9876b'});person(23,5.7,{stationary:true,shirt:'#d9bf79'});
  const dog=new THREE.Group();root.add(dog);const db=new Batch(dog);db.sphere(0,.3,0,.16,.18,.32,'#b89361');db.sphere(0,.47,.28,.16,.16,.17,'#b89361');db.sphere(0,.44,.42,.1,.08,.12,'#c9ab7b');for(let x of [-.1,.1])for(let z of [-.2,.18])db.box(x,.13,z,.06,.26,.06,'#a78658');db.beam([0,.34,-.28],[.05,.58,-.4],.035,'#a78658');db.finish();dog.position.set(-12,Y,10.7);
  // Music notes quietly float above the band's corner.
  const notes=new THREE.Group();root.add(notes);for(let i=0;i<4;i++){const note=sign(notes,i%2?'♪':'♫',-6.8,Y+1.8+i*.5,-.7,.42,.62,{size:130,fg:'#a68a4f',serif:true,aspect:1});note.userData.phase=i/4;note.material.depthWrite=false;}
  // Gulls trace broad, lazy circles over the river.
  for(let i=0;i<8;i++){const bird=new THREE.Group();const wingL=box(bird,-.22,0,0,.45,.035,.12,'#f2ecd7');const wingR=box(bird,.22,0,0,.45,.035,.12,'#f2ecd7');root.add(bird);animated.birds.push({group:bird,left:wingL,right:wingR,phase:rand()*Math.PI*2,height:between(7,13),radius:between(7,18),speed:between(.07,.13)});}
  const flyGeo=new THREE.SphereGeometry(.04,4,3),flyMat=new THREE.MeshBasicMaterial({color:'#ffe7a4',transparent:true,opacity:0});
  for(let i=0;i<35;i++){const fly=new THREE.Mesh(flyGeo,flyMat);root.add(fly);animated.fireflies.push({mesh:fly,x:between(-25,26),z:between(-12,12),phase:rand()*6.28});}
  // Scattered brick pavers and little manhole covers.
  const detail=new Batch(root);for(let i=0;i<80;i++){const x=between(-33,33),z=pick([7,11.1,-16.6,-21.4]);detail.box(x,.914,z,.3,.015,.18,'#c9c2a4');}
  for(let x of [-21,-7,21])for(let z of [-19,9]){const g=new THREE.CylinderGeometry(.25,.25,.025,12);detail.add(g,'#7d8776',[x,.9,z]);g.dispose();}
  detail.finish();
  // An orbit of geometry-built clouds, barely moving at the edge of this tabletop world.
  const clouds=new THREE.Group();scene.add(clouds);const cloudMat=material('#f2efdc',{transparent:true,opacity:.55,flatShading:true});
  for(let [x,y,z,s] of [[-39,13,-29,1.2],[29,17,-35,1.6],[42,11,3,.9]]){const cg=new THREE.Group();cg.position.set(x,y,z);for(let j=0;j<5;j++){const c=mesh(sphereGeo,cloudMat,cg,[(j-2)*1.6,.4*Math.sin(j),0]);c.scale.set(1.8*s,1.0*s,1.2*s);c.castShadow=false;}clouds.add(cg);}
  let nightAmount=0;
  function setNight(t){nightAmount=t;windowMat.emissiveIntensity=.12+t*1.8;windowMat.color.set('#c4d4bb').lerp(new THREE.Color('#f2d193'),t);lampMat.emissiveIntensity=.2+t*3;flyMat.opacity=t*.8;cloudMat.opacity=.5-t*.25;}
  function update(time,dt){
    if(waterMaterial.userData.shader)waterMaterial.userData.shader.uniforms.uTime.value=time;
    for(const t of animated.trees){t.group.rotation.z=Math.sin(time*.7+t.phase)*t.amount;t.group.rotation.x=Math.cos(time*.55+t.phase)*t.amount*.5;}
    for(const flag of animated.flags)flag.mesh.rotation.y=Math.sin(time*2+flag.phase)*.17;
    for(const tram of animated.trams){tram.progress=wrap01(tram.progress+dt*tram.speed);const p=tramRoute.getPointAt(tram.progress),t=tramRoute.getTangentAt(tram.progress);tram.group.position.copy(p);tram.group.rotation.y=Math.atan2(t.x,t.z);}
    for(const car of animated.cars){car.progress=wrap01(car.progress+dt*car.speed);const p=tramRoute.getPointAt(car.progress),t=tramRoute.getTangentAt(car.progress);p.x+=t.z*car.offset;p.z-=t.x*car.offset;car.group.position.copy(p);car.group.rotation.y=Math.atan2(t.x,t.z)+(car.speed<0?Math.PI:0);}
    for(const p of animated.people){const phase=time*p.speed+p.phase;const pos=p.start.clone();if(p.range){pos[p.axis]+=Math.sin(phase)*p.range;p.group.position.copy(pos);p.group.rotation.y=(p.axis==='x'?Math.PI/2:0)+(Math.cos(phase)<0?Math.PI:0);const stride=Math.sin(time*7+p.phase)*.5*Math.min(1,Math.abs(Math.cos(phase))*4);p.legs[0].rotation.x=stride;p.legs[1].rotation.x=-stride;p.arms[0].rotation.x=-stride*.7;p.arms[1].rotation.x=stride*.7;p.group.position.y+=Math.abs(Math.sin(time*7+p.phase))*.025;}else if(p.musician){p.group.rotation.z=Math.sin(time*2+p.phase)*.06;p.arms[0].rotation.z=Math.sin(time*3+p.phase)*.12;}else if(!p.sitting){p.group.rotation.y=Math.sin(time*.25+p.phase)*.35;p.arms[0].rotation.x=Math.sin(time+p.phase)*.1;}}
    const boatAngle=-Math.PI/2+.05*Math.sin(time*.07);boat.rotation.y=boatAngle;boat.position.x=7+Math.sin(time*.07)*12;boat.position.z=24+Math.sin(time*.14)*1.0;boat.position.y=.65+Math.sin(time*1.1)*.045;boat.rotation.z=Math.sin(time*.7)*.008;paddle.rotation.x=-time*1.9;
    for(const s of animated.smoke){const phase=(time*.17+s.phase)%1;s.mesh.position.set(s.side*.75+phase*.8,5.2+phase*3,-1.25-phase*2);s.mesh.scale.setScalar(.2+phase*.55);s.mesh.material.opacity=(1-phase)*.29;}
    wakeGroup.position.copy(boat.position);wakeGroup.position.y=.59;wakeGroup.rotation.y=boatAngle;for(const w of wakeGroup.children){const phase=(time*.4+w.userData.i/5)%1;w.position.set(0,0,-5.3-phase*3);w.scale.x=1+phase*.5;w.material.transparent=true;w.material.opacity=(1-phase)*.4;}
    ripples.forEach((r,i)=>{temp.position.set(r.x+Math.sin(time*.2+r.phase)*.35,.58,r.z);temp.scale.set(r.w*(.8+Math.sin(time*.5+r.phase)*.2),.012,.035);temp.rotation.set(0,-.12,0);temp.updateMatrix();rippleGroup.setMatrixAt(i,temp.matrix);});rippleGroup.instanceMatrix.needsUpdate=true;
    for(const bird of animated.birds){const a=time*bird.speed+bird.phase;bird.group.position.set(Math.cos(a)*bird.radius+4,bird.height+Math.sin(a*2)*.7,21+Math.sin(a)*5);bird.group.rotation.y=-a;bird.left.rotation.z=Math.sin(time*3.2+bird.phase)*.28;bird.right.rotation.z=-bird.left.rotation.z;}
    for(const fly of animated.fireflies){fly.mesh.position.set(fly.x+Math.sin(time*.6+fly.phase)*.7,1.4+Math.sin(time*.8+fly.phase)*.8,fly.z+Math.cos(time*.5+fly.phase)*.7);fly.mesh.scale.setScalar(.4+.6*Math.max(0,Math.sin(time*1.3+fly.phase)));}
    for(const n of notes.children){const phase=(time*.22+n.userData.phase)%1;n.position.y=Y+1.8+phase*2.3;n.position.x=-6.8+Math.sin(time+n.userData.phase)*.25;n.material.opacity=(1-phase)*.65;}
    clouds.position.x=Math.sin(time*.025)*1.7;dog.position.x=-12+Math.sin(time*.3)*1.5;dog.rotation.y=Math.cos(time*.3)>0?Math.PI/2:-Math.PI/2;
  }
  update(0,0);
  return {root,update,setNight,waterMaterial,counts:{residents:animated.people.length,streetcars:animated.trams.length,cars:animated.cars.length,trees:animated.trees.length},boat,tramRoute};
}
