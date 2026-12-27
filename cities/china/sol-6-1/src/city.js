import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { paintSign } from './lettering.js';

// A small, deliberately compressed portrait. All geometry and lettering is made here.
export function createCity(scene) {
  let seed = 408;
  const random = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const between = (a, b) => a + random() * (b - a);
  const root = new THREE.Group();
  scene.add(root);
  const batches = new Map(), shapes = new Map(), materials = new Map();
  const matrix = new THREE.Matrix4(), quaternion = new THREE.Quaternion(), scale = new THREE.Vector3(), position = new THREE.Vector3();
  const geometry = { box: new THREE.BoxGeometry(1, 1, 1), sphere: new THREE.IcosahedronGeometry(1, 1), cylinder: new THREE.CylinderGeometry(1, 1, 1, 8), cone: new THREE.ConeGeometry(1, 1, 7) };
  const windows = [], trees = [], people = [], cars = [], boats = [], trains = [], lanterns = [], cableCars = [], dynamicBatches = new Map();
  const c = {
    stone: '#b2ae88', stoneDark: '#888d6c', sidewalk: '#d0c5a1', lightStone: '#ded2ad', road: '#758075', roadEdge: '#afb095',
    wood: '#824f34', woodLight: '#aa7042', roof: '#3f625b', roofEdge: '#719184', tile: '#cc8c59', plaster: '#ead8ac',
    yellow: '#e6b35b', red: '#ba5039', bridge: '#bd4d36', jade: '#70a499', dark: '#304943', glass: '#709f9e',
    leaf: '#6e8f59', leafLight: '#9aaa68', leafDark: '#4c7554', bark: '#817151', cream: '#e7dab8', metal: '#63756a', glow: '#f3c569'
  };
  function mat(color, emission = 0, roughness = .85) {
    const key = `${color}-${emission}-${roughness}`;
    if (!materials.has(key)) {
      const m = new THREE.MeshStandardMaterial({ color, roughness, metalness: roughness < .6 ? .23 : 0, emissive: emission ? color : 0, emissiveIntensity: emission });
      materials.set(key, m);
      if (emission) windows.push({ material: m, base: emission });
    }
    return materials.get(key);
  }
  function add(type, x, y, z, sx, sy, sz, color, rotation = 0, emission = 0) {
    const material = mat(color, emission);
    const key = `${type}-${material.uuid}`;
    if (!batches.has(key)) batches.set(key, { geometry: geometry[type], material, items: [] });
    position.set(x, y, z); quaternion.setFromAxisAngle(THREE.Object3D.DEFAULT_UP, rotation); scale.set(sx, sy, sz);
    matrix.compose(position, quaternion, scale); batches.get(key).items.push(matrix.clone());
  }
  const box = (x,y,z,w,h,d,color,r=0,e=0) => add('box',x,y,z,w,h,d,color,r,e);
  const ball = (x,y,z,s,color) => add('sphere',x,y,z,s,s,s,color);
  const cyl = (x,y,z,r,h,color) => add('cylinder',x,y,z,r,h,r,color);
  function custom(g, color) {
    const material = mat(color), key = material.uuid;
    if (!shapes.has(key)) shapes.set(key, { material, geometries: [] });
    shapes.get(key).geometries.push(g.index ? g.toNonIndexed() : g);
  }
  function beam(a, b, radius, color, parent = null) {
    const dir = new THREE.Vector3().subVectors(b, a);
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, dir.length(), 6), mat(color));
    mesh.position.copy(a).add(b).multiplyScalar(.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    if (parent) parent.add(mesh);
    else { mesh.updateMatrix(); custom(mesh.geometry.clone().applyMatrix4(mesh.matrix), color); }
    return mesh;
  }
  function slab(points, bottom, height, color, bevel = 0) {
    const shape = new THREE.Shape();
    points.forEach(([x,z],i) => i ? shape.lineTo(x,-z) : shape.moveTo(x,-z)); shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape,{ depth:height, bevelEnabled:bevel>0, bevelSegments:2, steps:1, bevelSize:bevel, bevelThickness:bevel, curveSegments:6 });
    geo.rotateX(-Math.PI/2); geo.translate(0,bottom,0); custom(geo,color);
  }
  function roundedShape(w,d,r) {
    const s = new THREE.Shape();
    s.moveTo(-w/2+r,-d/2);s.lineTo(w/2-r,-d/2);s.quadraticCurveTo(w/2,-d/2,w/2,-d/2+r);s.lineTo(w/2,d/2-r);s.quadraticCurveTo(w/2,d/2,w/2-r,d/2);s.lineTo(-w/2+r,d/2);s.quadraticCurveTo(-w/2,d/2,-w/2,d/2-r);s.lineTo(-w/2,-d/2+r);s.quadraticCurveTo(-w/2,-d/2,-w/2+r,-d/2);return s;
  }
  function roundedSlab(w,d,y,h,color,r=.9) {
    const geo = new THREE.ExtrudeGeometry(roundedShape(w,d,r), {depth:h,bevelEnabled:true,bevelSegments:3,bevelSize:.22,bevelThickness:.22,steps:1,curveSegments:8});
    geo.rotateX(-Math.PI/2);geo.translate(0,y,0);custom(geo,color);
  }

  // The whole city is a little object, down to the visible layers of its riverbed.
  roundedSlab(57,43,-2.2,1.7,'#9baf99',2.1);
  roundedSlab(57.15,43.1,-2.3,.35,'#c9b98c',2.1);
  roundedSlab(57,43,-.92,.64,'#6caa9b',2.1);
  const waterMaterial = new THREE.ShaderMaterial({
    uniforms:{time:{value:0},night:{value:0},waterA:{value:new THREE.Color('#74aa9c')},waterB:{value:new THREE.Color('#9ac1a6')}},
    vertexShader:`varying vec3 vPosition;void main(){vec4 world=modelMatrix*vec4(position,1.);vPosition=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}`,
    fragmentShader:`varying vec3 vPosition;uniform float time;uniform float night;uniform vec3 waterA;uniform vec3 waterB;
    void main(){vec2 p=vPosition.xz;float rip=sin(p.x*2.7+p.y*4.4+time*.65)*sin(p.y*2.1-time*.48);float fine=sin(p.x*8.+p.y*15.+time)*.5+.5;float band=pow(max(0.,sin(p.y*6.+p.x*.9+time*.35)),24.);float variation=sin(p.x*.18+p.y*.23)*.5+.5;vec3 color=mix(waterA,waterB,variation*.42+rip*.018);color+=vec3(.26,.22,.1)*band*.05*pow(fine,6.)*(.3+.7*variation);float shine=exp(-pow((p.x-7.+p.y*.38)*.15,2.))*.05; color+=vec3(1.,.75,.36)*shine;float reflection=exp(-abs(p.y-4.)*.22)*exp(-pow((p.x+5.)*.12,2.))*pow(max(0.,sin(p.y*14.+p.x*4.+time*.6)),16.);color+=vec3(.55,.26,.06)*reflection*night*.45;gl_FragColor=vec4(color,1.);#include <tonemapping_fragment> #include <colorspace_fragment>}`.replace('#include <tonemapping_fragment> #include <colorspace_fragment>', '\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n')
  });
  const waterGeometry = new THREE.ShapeGeometry(roundedShape(56.7,42.7,1.9), 20);waterGeometry.rotateX(-Math.PI/2);
  const water = new THREE.Mesh(waterGeometry,waterMaterial);water.position.y=.055;root.add(water);

  const land = [[-26,-19],[25,-19],[25,-9],[23,-5],[23,-1],[19,3],[12,5],[7,4.5],[1,3.8],[-6,3.8],[-15,4.4],[-23,2.8],[-26,-1]];
  slab(land,.1,1.3,c.stone,.17);
  const waterfront = [[-25.7,-.3],[-22.8,2.3],[-14.8,3.9],[-6,3.3],[1,3.3],[7,4],[12,4.5],[18.8,2.5],[22.4,-1.3],[22.4,-2.2],[18.4,1.7],[11.8,3.8],[7,3.3],[1,2.6],[-6,2.6],[-14.8,3.2],[-22.5,1.6],[-25,-1]];
  slab(waterfront,1.42,.1,c.sidewalk);
  // Hills, terraced retaining walls and the oldest lanes.
  slab([[-25,-18],[-13,-18],[-12,-11],[-15,-6],[-24,-5]],1.4,2.4,'#8f9b76',.25);
  slab([[-24,-17],[-15,-17],[-15,-11],[-19,-8],[-24,-9]],3.9,1.3,'#a6aa7c',.16);
  slab([[-25,-4],[-17,-5],[-14,-1],[-16,2],[-24,1]],1.4,1.5,c.stoneDark,.15);
  for(let i=0;i<17;i++)box(-24.7+i*.7,2.6,1.8,.6,.2,.65,c.lightStone);
  for(let i=0;i<24;i++)box(-13+i*1.23,1.25,3.86+Math.sin(i*.23)*.16,.8,.18,.2,c.lightStone);
  for(let i=0;i<15;i++)box(-24.65,1.9,-1.7-i*.9,.12,.7,.05,'#7e8b6c');
  // Roads have their own curbs, markings and crossings.
  box(-3,1.47,-5.45,43,.07,2.3,c.roadEdge);box(-3,1.53,-5.45,43,.065,1.85,c.road);
  box(11.8,1.47,-11,2.3,.07,11,c.roadEdge);box(11.8,1.53,-11,1.85,.07,11,c.road);
  box(-4.5,1.47,-15.2,34.2,.07,2,c.roadEdge);box(-4.5,1.53,-15.2,34.2,.08,1.6,c.road);
  for(let i=0;i<42;i++)box(-23.2+i,1.575,-5.45,.42,.012,.055,'#e5dab0');
  for(let i=0;i<10;i++)box(11.8,1.575,-6-i,.055,.012,.4,'#e5dab0');
  for(let x of [-15,1,11.8])for(let i=0;i<7;i++)box(x-.65+i*.21,1.58,-5.4,.1,.018,1.4,'#dbd2b0');
  for(let i=0;i<34;i++)box(-21+i,1.57,-15.2,.35,.012,.045,'#cfc6a0');

  function roof(x,y,z,w,d,h,color=c.roof,rotation=0) {
    // Four sloping surfaces, lifted corners, a glazed ridge and tiny end ornaments.
    const vertices = new Float32Array([
      -w/2,0,-d/2, w/2,0,-d/2, w*.27,h,0, -w/2,0,-d/2,w*.27,h,0,-w*.27,h,0,
      -w/2,0,d/2,-w*.27,h,0,w*.27,h,0, -w/2,0,d/2,w*.27,h,0,w/2,0,d/2,
      -w/2,0,-d/2,-w*.27,h,0,-w/2,0,d/2, w/2,0,-d/2,w/2,0,d/2,w*.27,h,0
    ]);
    for(let i=0;i<vertices.length;i+=9)for(let axis=0;axis<3;axis++){const swap=vertices[i+3+axis];vertices[i+3+axis]=vertices[i+6+axis];vertices[i+6+axis]=swap;}
    const geo = new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(vertices,3));geo.computeVertexNormals();geo.rotateY(rotation);geo.translate(x,y,z);custom(geo,color);
    const offset=(xx,zz)=>[x+xx*Math.cos(rotation)+zz*Math.sin(rotation),z-xx*Math.sin(rotation)+zz*Math.cos(rotation)];
    for(let side of [-1,1]){let p=offset(0,side*d/2);box(p[0],y,p[1],w,.11,.13,c.roofEdge,rotation);p=offset(side*w*.25,0);ball(p[0],y+h+.05,p[1],.095,c.roofEdge);}
    box(x,y+h+.03,z,w*.56,.12,.14,c.roofEdge,rotation);
    for(let i=0;i<Math.floor(w/.27);i++) {
      const xx=-w/2+.12+i*.27;
      const a=offset(xx,-d/2), b=offset(xx*.55,0), a2=offset(xx,d/2);
      beam(new THREE.Vector3(a[0],y+.025,a[1]),new THREE.Vector3(b[0],y+h+.025,b[1]),.021,color==='#b2774d'?'#d39c67':'#64857a');
      beam(new THREE.Vector3(a2[0],y+.025,a2[1]),new THREE.Vector3(b[0],y+h+.025,b[1]),.021,color==='#b2774d'?'#d39c67':'#64857a');
    }
  }
  function textSign(text,x,y,z,w,h,color='#dfb05a',background='#7c4c34',rotation=0) {
    const canvas=document.createElement('canvas');canvas.width=512;canvas.height=128;const ctx=canvas.getContext('2d');
    ctx.fillStyle=background;ctx.fillRect(0,0,512,128);ctx.strokeStyle=color;ctx.lineWidth=5;ctx.strokeRect(7,7,498,114);paintSign(ctx,text,512,128,color);
    const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;
    const m=new THREE.MeshStandardMaterial({map:texture,roughness:.85,emissive:'#e3ad53',emissiveMap:texture,emissiveIntensity:.16});
    windows.push({material:m,base:.16});
    const sign=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);sign.position.set(x,y,z);sign.rotation.y=rotation;root.add(sign);return sign;
  }
  function lantern(x,y,z,size=.15) {
    cyl(x,y+.22,z,.014,.35,c.wood);add('sphere',x,y,z,size,size*1.2,size,'#e8a24c',0,.4);cyl(x,y-.2,z,.016,.16,'#b05b36');
    lanterns.push({x,y,z});
  }
  function traditionalBuilding(x,z,w,d,levels,base=1.45) {
    const floor=.94;
    box(x,base+levels*floor/2,z,w,levels*floor,d,c.wood);
    for(let level=0;level<levels;level++){
      const y=base+level*floor;
      box(x,y+.45,z+d/2+.025,w-.16,.62,.045,c.plaster);
      box(x,y+.45,z+d/2+.062,w-.25,.43,.04,c.glow,0,.23);
      for(let k=0;k<Math.floor(w/.32);k++)box(x-w/2+.17+k*.32,y+.45,z+d/2+.1,.055,.64,.065,c.wood);
      box(x-w/2-.02,y+.46,z,.06,.5,d-.2,c.glow,0,.2);
      for(let k=0;k<Math.floor(d/.4);k++)box(x-w/2-.06,y+.46,z-d/2+.2+k*.4,.07,.62,.065,c.wood);
      box(x,y+.08,z+d/2+.12,w+.18,.13,.28,c.woodLight);
      box(x,y+.87,z+d/2+.18,w+.35,.1,.45,c.woodLight);
      if(level>0){box(x,y+.28,z+d/2+.29,w+.25,.055,.04,c.wood);for(let p=0;p<w/.27;p++)box(x-w/2+p*.27,y+.17,z+d/2+.29,.035,.26,.035,c.wood);}
      if(level===levels-1 || (levels>3&&level===1))roof(x,y+.96,z,w+.55,d+.6,.6);
    }
    for(let side of [-1,1]){box(x+side*(w/2-.12),base+levels*floor/2,z+d/2+.1,.14,levels*floor,.14,c.woodLight);lantern(x+side*(w/2-.26),base+.65,z+d/2+.45,.13);}
  }

  // Hongya Cave: not a cave at all, but a glowing village stacked above a cliff.
  box(-5.4,2.05,1.3,18.6,1.3,3.8,c.stoneDark);
  for(let i=0;i<35;i++){const x=-14.5+i*.54;box(x,1.95,3.22,.14,1.4,.16,c.wood);box(x,3.06,3.23,.22,.15,.28,c.woodLight);}
  for(let row=0;row<3;row++){
    const zz=2.15-row*1.65,base=2.2+row*1.55;
    for(let i=0;i<7;i++){
      const x=-13.1+i*2.57+(row===1?.27:0),levels=2+(i%3===1?1:0);
      traditionalBuilding(x,zz,2.25,1.95,levels,base);
    }
  }
  traditionalBuilding(-4.5,-1.4,3.6,2.8,4,4.9);
  roof(-4.5,9.65,-1.4,4.5,3.5,.85);
  textSign('洪 崖 洞',-4.5,8.8,.055,2.45,.57);
  for(let i=0;i<18;i++)lantern(-14+i*.97,3.27,3.55,.115);
  // Two public staircases weave down through the timber terraces.
  for(let s=0;s<19;s++){
    const y=1.45+s*.19,z=3.1-s*.28;
    box(-15.1,y,z,1.05,.19,.33,c.sidewalk);
    for(let side of [-1,1])box(-15.1+side*.55,y+.37,z,.04,.55,.05,c.wood);
  }
  for(let s=0;s<13;s++)box(4.8,1.5+s*.19,2.9-s*.27,1,.19,.35,c.lightStone);
  // Waterfall tucked into the cliff: one of Hongya's little surprises.
  const falls=new THREE.Mesh(new THREE.PlaneGeometry(.38,2.3),new THREE.MeshStandardMaterial({color:'#b9e0cb',transparent:true,opacity:.72,emissive:'#b9e0cb',emissiveIntensity:.08,side:THREE.DoubleSide}));falls.position.set(-16.15,2.15,2.5);root.add(falls);
  const fallLines=[];for(let i=0;i<6;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.025,.35,.02),mat('#dcead1',.12));m.position.set(-16.3+i*.06,1+i*.36,2.53);root.add(m);fallLines.push(m);}

  function tower(x,z,w,d,h,color=c.cream,base=1.46,style=0) {
    box(x,base+h/2,z,w,h,d,color);
    box(x,base+h+.07,z,w+.08,.14,d+.08,c.lightStone);
    box(x,base+h+.26,z,w*.6,.28,d*.6,c.stone);
    const floors=Math.floor(h/.55), cols=Math.max(2,Math.floor(w/.43));
    for(let f=0;f<floors;f++){
      const y=base+.45+f*.55;
      if(style===1){box(x,y,z+d/2+.015,w-.15,.28,.025,c.glass);box(x-w/2-.015,y,z,.025,.28,d-.13,c.glass);}
      else {
        for(let col=0;col<cols;col++){
          const xx=x-w/2+.26+col*((w-.5)/Math.max(1,cols-1));
          box(xx,y,z+d/2+.018,.21,.29,.035,random()>.76?'#eaca87':c.glass,0,random()>.7?.3:0);
        }
        for(let col=0;col<Math.floor(d/.5);col++)box(x-w/2-.018,y,z-d/2+.3+col*.5,.03,.28,.22,c.glass);
      }
      if(f%5===0&&style===0)box(x,y+.24,z+d/2+.065,w+.1,.055,.14,c.lightStone);
    }
    if(h<7){box(x+w*.2,base+h+.38,z,.35,.3,.42,'#8e9e8a');cyl(x-w*.2,base+h+.45,z+.2,.19,.55,'#a2b1a0');}
    if(h>10){cyl(x,base+h+.8,z,.025,1.2,c.metal);ball(x,base+h+1.4,z,.055,'#db9c60');}
  }
  // A dense but carefully stepped silhouette: the city grows up behind the old town.
  const buildings=[
    [-12,-11,2.4,2.5,6.5,0],[-8.9,-11,2.1,2.6,8,0],[-5.9,-10.8,2.3,2.2,12,1],[-2.4,-12,2.7,2.5,16.5,1],
    [1.4,-11.8,2.8,2.6,12,0],[5.1,-11,2.3,2.6,10,1],[8.1,-11.4,2.1,2.5,7.2,0],
    [-10.8,-17,2.2,2.1,8,0],[-7.7,-17.3,2.2,2,10.6,0],[-4.4,-17,2.6,2,11.5,1],[0,-17.4,2.6,2.1,13.3,0],
    [3.7,-17.5,2.6,2.2,10.2,1],[7.4,-17.5,2,2.2,8.3,0],[-12.2,-7.7,2.4,1.5,4.5,0],[-8.7,-7.6,2.2,1.6,4.4,0],
    [6.8,-2.2,2.4,2.2,4.8,0],[10.3,-1.1,2.1,2.2,3.3,0],[14.2,-2,2,2.3,5,0]
  ];
  buildings.forEach(([x,z,w,d,h,s],i)=>tower(x,z,w,d,h,['#d6c9a2','#c1c7ae','#e2d2af','#94b2a7'][i%4],1.46,s));
  // Monument to liberation, in the small square between the high-rises.
  cyl(2.5,1.65,-7.9,.95,.27,c.sidewalk);cyl(2.5,1.9,-7.9,.54,.4,c.lightStone);cyl(2.5,3.7,-7.9,.3,3.3,'#ded6b9');cyl(2.5,5.4,-7.9,.43,.24,c.lightStone);cyl(2.5,5.8,-7.9,.32,.55,c.cream);add('cone',2.5,6.27,-7.9,.44,.45,.44,c.roof);ball(2.5,6.55,-7.9,.09,c.yellow);
  const clock=new THREE.Mesh(new THREE.CircleGeometry(.2,20),mat('#f7edcc'));clock.position.set(2.5,5.87,-7.567);root.add(clock);box(2.5,5.91,-7.55,.018,.17,.018,c.dark);box(2.55,5.86,-7.55,.12,.015,.018,c.dark);
  // Raffles City's eight slender towers and the horizontal sky conservatory.
  const rafflesX=[15.15,17.35,19.55,21.75];
  for(let row=0;row<2;row++)for(let i=0;i<4;i++){
    const x=rafflesX[i],z=-11.5+row*4.0,h=10.7+(i===1||i===2?1.2:0);
    box(x,1.5+h/2,z,1.35,h,1.75,'#91b3ad');
    box(x,1.5+h/2,z+.91,.92,h-.2,.04,'#b1c6b3');
    for(let k=0;k<6;k++)box(x-.57+k*.23,1.5+h/2,z+.955,.035,h,.05,'#d7d4b6');
    for(let k=0;k<4;k++)box(x-.705,1.5+h/2,z-.6+k*.4,.025,h,.03,'#d0d5bc');
    for(let floor=0;floor<24;floor++)box(x,1.7+floor*(h/24),z+.98,1.21,.035,.025,'#c5d1b6');
    roof(x,1.5+h,z,1.46,1.9,.25,'#7caaa0');
  }
  box(18.45,12.23,-7.5,8.9,1.12,1.96,'#adc8b8');
  for(let i=0;i<37;i++)box(14.14+i*.24,12.23,-6.49,.04,1.08,.05,'#e0d9b8');
  box(18.45,12.9,-7.5,8.9,.16,1.96,'#739d85');
  for(let i=0;i<13;i++)ball(14.5+i*.66,13.04,-7.5,.16,c.leaf);

  // Small hillside homes, rooftop gardens, bamboo poles, and water tanks.
  for(let row=0;row<3;row++)for(let col=0;col<4;col++){
    const x=-23+col*2.35,z=-16.6+row*2.75,base=row<2?5.2:3.95;
    if(col===3&&row===2)continue;
    traditionalBuilding(x,z,1.85,1.8,1+(col+row)%2,base);
    if(row===1&&col<3){beam(new THREE.Vector3(x+.8,base+2.2,z+.8),new THREE.Vector3(x+3.1,base+2.2,z+.8),.016,c.dark);for(let j=0;j<4;j++)box(x+1.1+j*.35,base+1.95,z+.8,.24,.4,.02,['#d0b886','#a4b9b1','#a7694d','#e3d4ad'][j]);}
  }
  textSign('山 城 巷',-18.9,5.1,-5.4,1.7,.49);
  // A little temple in the bamboo garden.
  box(-24,5.35,-11.8,2.5,.28,2.7,c.lightStone);traditionalBuilding(-24,-11.8,1.8,1.8,1,5.5);roof(-24,7.2,-11.8,2.8,2.5,.7);
  // Liziba station: an apartment block really does have a train through its belly.
  tower(-20.2,-3.7,5.5,2.35,6.1,'#d9c8a1',2.8,0);
  box(-20.2,4.7,-2.42,5.65,1.13,.12,c.dark);box(-20.2,4.1,-2.24,5.9,.22,.55,c.lightStone);box(-20.2,5.3,-2.24,5.9,.23,.55,c.lightStone);
  textSign('李 子 坝 站',-20.2,5.4,-2.12,2.35,.34,'#f4e6bc','#507d71');

  // Chaotianmen's sweeping red steel arch, with a real deck and truss structure.
  const bx=20.1,bridgeStart=-2.4,bridgeEnd=20.4,deckY=5.1,span=bridgeEnd-bridgeStart;
  box(bx,deckY,9,2.1,.38,span+1,c.stone);box(bx,deckY+.22,9,1.72,.08,span+1,c.road);
  for(let side of [-1,1]){
    box(bx+side*1.02,deckY+.45,9,.07,.38,span+1,c.bridge);
    for(let i=0;i<37;i++)box(bx+side*1.02,deckY+.32,bridgeStart+i*span/36,.04,.5,.04,c.bridge);
    const points=[];for(let i=0;i<=48;i++){const t=i/48;points.push(new THREE.Vector3(bx+side*1.18,deckY+.2+6.7*Math.sin(Math.PI*t),bridgeStart+span*t));}
    custom(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),64,.17,7,false),c.bridge);
    for(let i=1;i<15;i++){const t=i/15,z=bridgeStart+span*t;beam(new THREE.Vector3(bx+side*1.18,deckY+.2,z),new THREE.Vector3(bx+side*1.18,deckY+.2+6.7*Math.sin(Math.PI*t),z),.042,c.bridge);}
  }
  for(let t of [.15,.32,.5,.68,.85]){const z=bridgeStart+span*t,y=deckY+.2+6.7*Math.sin(Math.PI*t);beam(new THREE.Vector3(bx-1.18,y,z),new THREE.Vector3(bx+1.18,y,z),.095,c.bridge);}
  for(let z of [-1,17.5]){box(bx,2.45,z,1.3,4.8,.9,c.stone);box(bx,.35,z,2,.5,1.8,c.stoneDark);}
  for(let i=0;i<25;i++)box(bx,5.37,bridgeStart+i*.94,.045,.012,.38,c.cream);
  // The far-bank pocket garden anchors the bridge instead of leaving a road in mid-air.
  slab([[16.2,18.2],[24.5,18.2],[25.3,20.3],[24.4,21],[16.2,21]],.15,1,'#9ca57b',.15);
  box(20.1,3.1,19.9,2.1,3.7,2.2,c.stone);box(20.1,5.13,19.9,2.1,.28,2.2,c.road);

  // Tree canopies are faceted, hand-built clumps, never billboard textures.
  function tree(x,y,z,s=1,variant=0) {
    cyl(x,y+s*.55,z,.085*s,1.1*s,c.bark);
    const color=[c.leaf,c.leafLight,c.leafDark][variant%3];
    for(let i=0;i<3;i++)ball(x+Math.sin(i*2.3)*.34*s,y+1.2*s+i*.12*s,z+Math.cos(i*2.3)*.3*s,.65*s,color);
    ball(x,y+1.7*s,z,.49*s,variant%2?c.leafLight:c.leaf);
    if(trees.length<20&&s>.65){const leaf=new THREE.Mesh(geometry.sphere,mat(c.leafLight));leaf.scale.setScalar(.28*s);leaf.position.set(x+.22*s,y+1.92*s,z);root.add(leaf);trees.push({mesh:leaf,base:leaf.position.x,phase:random()*6});}
  }
  for(let i=0;i<24;i++){const x=-24+i*1.74;if(x>16)break;tree(x,1.55,-3.93,between(.55,.8),i);}
  for(let i=0;i<17;i++)tree(-12+i*2,1.5,-18.4,between(.6,.9),i);
  for(let i=0;i<14;i++)tree(-25.1,5.2,-17+i*.66,between(.65,.95),i);
  for(let i=0;i<8;i++)tree(-18+i*.7,5.25,-18,between(.7,1.1),i);
  for(let i=0;i<9;i++)tree(-23.5+i*.8,2.95,.65,.5,i);
  for(let i=0;i<8;i++)tree(7.2+i*1.25,1.5,2.8,.55,i);
  for(let i=0;i<6;i++)tree(23.4,1.45,-17+i*2.35,.7,i);
  for(let i=0;i<7;i++)tree(16.9+i*1.13,1.3,20.15,.58,i);
  // Planters, benches, parked bicycles, shop awnings, and pavement cafes.
  for(let i=0;i<13;i++){
    const x=-14+i*2.3;box(x,1.65,3.66,.65,.27,.4,c.stoneDark);ball(x,1.88,3.66,.27,c.leaf);
    if(i%2===0){box(x+.8,1.79,3.62,.65,.12,.28,c.woodLight);box(x+.8,2.02,3.49,.65,.3,.05,c.wood);for(let s of [-1,1])box(x+.8+s*.22,1.57,3.62,.055,.36,.18,c.metal);}
  }
  for(let i=0;i<8;i++){
    const x=-11+i*2.7;box(x,1.9,-3.6,1.35,.65,.65,c.woodLight);box(x,2.5,-3.6,1.65,.12,1.05,i%2?c.red:c.jade);
    for(let j=0;j<5;j++)box(x-.65+j*.32,2.51,-3.6,.15,.14,1.07,c.cream);
    for(let s of [-1,1])box(x+s*.65,2.1,-3.2,.045,.75,.045,c.wood);
    if(i%3===0)textSign('重 庆 小 面',x,2.13,-3.23,1.05,.27,'#f2df9c','#a24e35');
  }
  textSign('老 火 锅',-10.5,3.4,3.21,1.4,.42,'#f8d88a','#aa4d32');
  textSign('茶 · 慢 慢 来',.1,4.0,3.23,1.55,.37,'#e1d3a2','#436c58');
  for(let i=0;i<5;i++){
    const x=6.2+i*1.8,z=.7;
    cyl(x,1.85,z,.28,.12,c.woodLight);cyl(x,1.65,z,.04,.4,c.wood);
    for(let k=0;k<3;k++){const a=k*Math.PI*2/3;cyl(x+Math.cos(a)*.53,1.67,z+Math.sin(a)*.53,.14,.28,c.woodLight);}
    if(i%2===0){cyl(x,2.55,z,.025,1.4,c.wood);add('cone',x,3.25,z,.84,.32,.84,i%4?c.jade:c.yellow);}
    // Tiny teacups, a board for mahjong, and four pale tiles.
    box(x,1.95,z,.37,.05,.35,'#6d986f');for(let t=0;t<4;t++)box(x-.12+t*.08,2,z+.12,.05,.07,.035,c.cream);
  }
  function lamp(x,y,z) {cyl(x,y+1.05,z,.027,2.1,c.metal);box(x,y+2.1,z+.13,.07,.08,.32,c.metal);ball(x,y+2.04,z+.27,.11,'#f5d28e');box(x,y+2.05,z+.25,.2,.045,.18,c.glow,0,.75);}
  for(let i=0;i<14;i++)lamp(-23+i*3.3,1.55,-4.16);
  for(let i=0;i<12;i++)lamp(-17+i*3.2,1.5,3.75);
  for(let i=0;i<5;i++)lamp(18.7,5.3,1+i*3.6);
  // A little riverside pier and a row of moored red fishing boats.
  box(-13.5,.38,6.4,4,.26,.85,c.woodLight);box(-14.6,.55,5.3,.7,.14,2.1,c.woodLight);
  for(let i=0;i<9;i++)box(-15.3+i*.45,.52,6.4,.028,.014,.84,c.wood);
  for(let x of [-15.2,-11.8]){cyl(x,.18,6.4,.075,.9,c.wood);ball(x,.68,6.4,.09,c.cream);}

  function registerDynamic(mesh,type) {
    const key=`${type}-${mesh.material.uuid}`;
    if(!dynamicBatches.has(key))dynamicBatches.set(key,{geometry:geometry[type],material:mesh.material,sources:[]});
    dynamicBatches.get(key).sources.push(mesh);mesh.visible=false;return mesh;
  }
  function dynamicBox(group,x,y,z,w,h,d,color,emission=0) {
    const m=new THREE.Mesh(geometry.box,mat(color,emission));m.position.set(x,y,z);m.scale.set(w,h,d);group.add(m);return registerDynamic(m,'box');
  }
  function dynamicBall(group,x,y,z,s,color) {const m=new THREE.Mesh(geometry.sphere,mat(color));m.position.set(x,y,z);m.scale.setScalar(s);group.add(m);return registerDynamic(m,'sphere');}
  // Pedestrians have swinging arms, separate legs, and little everyday destinations.
  const clothes=['#bd6849','#d5b15f','#477c75','#7c8c98','#d9d1ad','#647852','#b58d82'];
  function person(x,y,z,index,walking=true) {
    const g=new THREE.Group();g.position.set(x,y,z);const shirt=clothes[index%clothes.length];
    dynamicBall(g,0,.61,0,.105,'#d6b08a');dynamicBox(g,0,.4,0,.19,.27,.13,shirt);
    const left=dynamicBox(g,-.06,.17,0,.065,.23,.075,c.dark),right=dynamicBox(g,.06,.17,0,.065,.23,.075,c.dark);
    const armL=dynamicBox(g,-.125,.4,0,.055,.24,.06,shirt),armR=dynamicBox(g,.125,.4,0,.055,.24,.06,shirt);
    if(index%8===0){dynamicBall(g,0,.69,0,.12,'#ac935f');dynamicBox(g,0,.66,0,.3,.04,.25,'#ac935f');}
    if(index%7===0)dynamicBox(g,.17,.31,0,.1,.12,.1,c.yellow);
    if(index===6){dynamicBox(g,0,.31,-.13,.28,.3,.18,c.woodLight);beam(new THREE.Vector3(-.35,.63,0),new THREE.Vector3(.35,.63,0),.025,c.wood,g);}
    const angle=random()*Math.PI*2;g.rotation.y=angle;root.add(g);people.push({group:g,left,right,armL,armR,x,y,z,angle,phase:random()*8,walking,speed:between(.25,.52),range:between(.6,2.1)});
  }
  for(let i=0;i<35;i++)person(-21+random()*37,1.55,-3.45+random()*.47,i);
  for(let i=0;i<23;i++)person(-13+random()*27,1.55,3.43+random()*.32,i+35,i%4!==0);
  for(let i=0;i<8;i++)person(-23+random()*8,5.25,-9-random()*7,i+58,i%3!==0);
  for(let i=0;i<6;i++)person(6+i*1.55,1.55,.8,i+66,false);
  function car(color,t,bridge=false) {
    const g=new THREE.Group();dynamicBox(g,0,.23,0,.48,.25,.9,color);dynamicBox(g,0,.42,-.02,.39,.23,.45,color);dynamicBox(g,0,.43,.23,.32,.13,.035,c.dark);dynamicBox(g,0,.43,-.27,.32,.13,.035,c.dark);
    for(let x of [-.245,.245])for(let z of [-.28,.28])dynamicBall(g,x,.13,z,.11,'#394b44');
    for(let x of [-.17,.17])dynamicBox(g,x,.24,.46,.09,.07,.025,'#f8db9a',.4);
    root.add(g);cars.push({group:g,t,speed:between(.018,.033),bridge});
  }
  for(let i=0;i<12;i++)car(['#d6b54e','#d6b54e','#e8ddbd','#6c9c90','#a9553f'][i%5],i/12);
  for(let i=0;i<6;i++)car(['#e1c56d','#f1e4be','#85aaa3'][i%3],i/6,true);
  // A yellow city bus, complete with the tiny dark strip of passengers' windows.
  const bus=new THREE.Group();dynamicBox(bus,0,.44,0,.6,.65,1.75,'#d8b65c');dynamicBox(bus,0,.61,0,.62,.3,1.45,c.dark);dynamicBox(bus,0,.82,0,.62,.09,1.76,c.cream);for(let z of [-.6,-.3,0,.3,.6])dynamicBox(bus,.318,.61,z,.02,.33,.04,c.yellow);for(let z of [-.55,.55])for(let x of [-.3,.3])dynamicBall(bus,x,.14,z,.14,c.dark);root.add(bus);cars.push({group:bus,t:.44,speed:.013,bridge:false});
  const roadCurve=new THREE.CatmullRomCurve3([new THREE.Vector3(-22,1.61,-5.65),new THREE.Vector3(10.7,1.61,-5.65),new THREE.Vector3(11.8,1.61,-7),new THREE.Vector3(11.8,1.61,-14),new THREE.Vector3(10.5,1.61,-15.2),new THREE.Vector3(-21,1.61,-15.2),new THREE.Vector3(-22.3,1.61,-14),new THREE.Vector3(-22.3,1.61,-7)],true,'catmullrom',.12);

  // The elevated monorail makes an actual closed journey through Liziba.
  const railCurve=new THREE.CatmullRomCurve3([
    new THREE.Vector3(-26,4.52,-2.1),new THREE.Vector3(-20,4.52,-2.1),new THREE.Vector3(-14,4.52,-3),new THREE.Vector3(-9,4.52,-6.7),new THREE.Vector3(1,4.52,-6.7),new THREE.Vector3(8.3,4.52,-8.3),new THREE.Vector3(8.5,4.52,-13.8),new THREE.Vector3(-3,4.52,-14),new THREE.Vector3(-13,4.52,-14),new THREE.Vector3(-25,4.52,-8)
  ],true,'catmullrom',.32);
  custom(new THREE.TubeGeometry(railCurve,220,.16,5,true),'#b7b5a0');
  for(let i=0;i<32;i++){const p=railCurve.getPointAt(i/32);if(p.x<-15&&p.z<-8)continue;const bottom=1.5;cyl(p.x,(p.y+bottom)/2,p.z,.105,p.y-bottom,c.stone);box(p.x,p.y-.2,p.z,.52,.17,.6,c.lightStone);}
  for(let trainIndex=0;trainIndex<2;trainIndex++)for(let i=0;i<4;i++){
    const g=new THREE.Group();dynamicBox(g,0,.31,0,.66,.51,1.16,'#e5e0c6');dynamicBox(g,0,.47,0,.68,.22,.99,'#4c8582');dynamicBox(g,0,.63,0,.65,.11,1.17,c.cream);dynamicBox(g,0,.2,0,.68,.1,1.16,c.jade);for(let z of [-.3,0,.3]){dynamicBox(g,.35,.47,z,.018,.23,.035,c.cream);dynamicBox(g,-.35,.47,z,.018,.23,.035,c.cream);}root.add(g);trains.push({group:g,offset:trainIndex*.5-i*.016});
  }

  function boat(x,z,size,color,offset=0,moored=false) {
    const g=new THREE.Group();g.position.set(x,.19,z);g.scale.setScalar(size);
    const hullShape=new THREE.Shape();hullShape.moveTo(-.5,-1.15);hullShape.lineTo(.5,-1.15);hullShape.lineTo(.5,.65);hullShape.lineTo(0,1.5);hullShape.lineTo(-.5,.65);hullShape.closePath();
    const hullGeo=new THREE.ExtrudeGeometry(hullShape,{depth:.27,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,bevelSegments:1,steps:1});hullGeo.rotateX(-Math.PI/2);hullGeo.rotateY(Math.PI);const hull=new THREE.Mesh(hullGeo,mat(color));hull.position.y=.015;g.add(hull);
    dynamicBox(g,0,.26,0,1,.2,2.3,c.cream);dynamicBox(g,0,.58,-.25,.72,.52,1.26,'#e4d4a7');dynamicBox(g,0,.73,-.25,.75,.25,1.03,c.glass);dynamicBox(g,0,.9,-.25,.85,.1,1.4,c.cream);dynamicBox(g,0,1.02,-.5,.1,.2,.13,c.red);
    for(let s of [-1,1])for(let zz of [-.58,-.25,.08])dynamicBox(g,s*.39,.72,zz,.04,.28,.05,c.cream);
    dynamicBox(g,0,.6,-.9,.05,1,.05,c.metal);dynamicBox(g,.13,.97,-.9,.25,.17,.025,c.red);
    const wakes=[];for(let k=0;k<3;k++){
      const shape=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-.4-k*.15,.055,-1.25-k*.4),new THREE.Vector3(0,.055,-1.5-k*.4),new THREE.Vector3(.4+k*.15,.055,-1.25-k*.4)]);
      const wake=new THREE.Line(shape,new THREE.LineBasicMaterial({color:'#d0e1bd',transparent:true,opacity:.5-k*.1}));g.add(wake);wakes.push(wake);
    }
    root.add(g);boats.push({group:g,x,z,offset,moored,wakes});return g;
  }
  boat(-7,12,1.1,'#b2673c',0);boat(5,17,.85,'#4e827d',.55);boat(-14,7.6,.48,'#a85b40',.3,true);boat(-12.7,7.6,.43,'#785a40',.7,true);
  // A flat coal barge on the Yangtze, a different silhouette from the ferry.
  const barge=new THREE.Group();dynamicBox(barge,0,.17,0,1.1,.3,3.8,'#4f7064');dynamicBox(barge,0,.38,0,.85,.22,2.5,'#b9aa83');for(let i=0;i<8;i++)dynamicBall(barge,between(-.3,.3),.55,between(-1,1),between(.15,.28),'#697565');dynamicBox(barge,0,.7,-1.6,.75,.8,.6,c.cream);dynamicBox(barge,0,.9,-1.93,.55,.23,.025,c.glass);root.add(barge);boats.push({group:barge,x:4,z:9,offset:.7,moored:false,wakes:[]});

  // Yangtze cableway: two tiny red cabins pass one another over the water.
  const cableA=new THREE.Vector3(-22.3,8.2,2.4),cableB=new THREE.Vector3(-3.4,8.2,19);
  function cablePoint(t,lane=0){return new THREE.Vector3().lerpVectors(cableA,cableB,t).add(new THREE.Vector3(lane, -1.4*Math.sin(Math.PI*t),0));}
  for(let side of [-.22,.22]){const pts=[];for(let i=0;i<=36;i++)pts.push(cablePoint(i/36,side));custom(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),60,.025,5,false),c.dark);}
  for(let p of [cableA,cableB]){
    if(p===cableB){slab([[-5.4,17.3],[-1.4,17.3],[-1.4,20.6],[-5.4,20.6]],.1,.8,c.stoneDark,.1);}
    const bottom=p===cableA?2.8:.9;
    for(let side of [-.7,.7])box(p.x+side,(p.y+bottom)/2,p.z,.16,p.y-bottom,.19,c.woodLight);
    box(p.x,p.y+.15,p.z,2.05,.35,1.65,c.cream);roof(p.x,p.y+.43,p.z,2.4,1.95,.55,c.roof);
    box(p.x,p.y-1.4,p.z,1.8,.1,1.55,c.woodLight);
  }
  for(let i=0;i<2;i++){
    const g=new THREE.Group();dynamicBox(g,0,-.53,0,.72,.77,.75,c.red);dynamicBox(g,0,-.39,0,.74,.3,.77,'#93b6aa');dynamicBox(g,0,-.16,0,.85,.12,.85,c.cream);dynamicBox(g,0,.04,0,.04,.4,.04,c.dark);
    for(let s of [-1,1]){dynamicBox(g,s*.375,-.39,0,.03,.33,.05,c.red);dynamicBox(g,0,-.39,s*.395,.05,.33,.03,c.red);}root.add(g);cableCars.push(g);
  }
  // Tiny bamboo grove, a panda tucked beside the temple, and a cat on a roof.
  for(let i=0;i<20;i++){
    const x=-25.7+random()*.7,z=-14+random()*4; cyl(x,6.1,z,.035,1.8,'#7e9354');for(let j=0;j<3;j++)add('sphere',x+Math.sin(j*2)*.15,6.3+j*.3,z,.23,.08,.14,'#789556');
  }
  ball(-23.9,5.56,-10.1,.25,'#e8e1ca');ball(-23.9,5.86,-10.06,.19,'#e8e1ca');for(let s of [-1,1]){ball(-23.9+s*.14,6.01,-10.06,.075,c.dark);ball(-23.9+s*.19,5.4,-9.99,.095,c.dark);ball(-23.9+s*.09,5.89,-9.9,.055,c.dark);}
  ball(-8.7,7.08,-.15,.12,'#c59756');ball(-8.7,7.24,-.1,.09,'#c59756');add('cone',-8.75,7.34,-.1,.035,.1,.035,'#c59756');add('cone',-8.65,7.34,-.1,.035,.1,.035,'#c59756');
  // A title set into the front of the display's edge, like a museum model.
  textSign('重 庆  ·  C H O N G Q I N G',-2,-1.32,21.74,8.4,.44,'#e9e2bd','#6f8f7d');
  // Quiet river glints and ripples around the piers.
  for(let i=0;i<150;i++){
    const x=between(-27,27),z=between(6,20.6);if(Math.abs(x-20)<1.6)continue;
    box(x,.074,z,between(.07,.4),.008,.018,'#b7d0af');
  }
  for(let i=0;i<14;i++){const x=between(-25,25),z=between(7,20);const geo=new THREE.RingGeometry(.22,.235,28);geo.rotateX(-Math.PI/2);geo.translate(x,.078,z);custom(geo,'#a6c8a9');}
  // Little swifts circle the city at different heights.
  const birds=[];for(let i=0;i<7;i++){
    const group=new THREE.Group();const m=new THREE.LineBasicMaterial({color:'#63755f'});const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-.18,0,0),new THREE.Vector3(-.08,.08,0),new THREE.Vector3(0,0,0),new THREE.Vector3(.08,.08,0),new THREE.Vector3(.18,0,0)]),m);group.add(line);root.add(group);birds.push({group,line,phase:random()*6.28,r:between(9,17),height:between(13,18)});
  }
  // A handful of glowing dust particles becomes fireflies after sunset.
  const dustPositions=new Float32Array(90*3);for(let i=0;i<90;i++){dustPositions[i*3]=between(-25,24);dustPositions[i*3+1]=between(1.7,7);dustPositions[i*3+2]=between(-5,18);}
  const dustGeo=new THREE.BufferGeometry();dustGeo.setAttribute('position',new THREE.BufferAttribute(dustPositions,3));
  const dustMat=new THREE.PointsMaterial({color:'#ffe4a3',size:.065,transparent:true,opacity:0,depthWrite:false});const dust=new THREE.Points(dustGeo,dustMat);root.add(dust);

  // Combine thousands of little parts into a few GPU-friendly batches.
  for(const {geometry:g,material,items} of batches.values()){
    const mesh=new THREE.InstancedMesh(g,material,items.length);items.forEach((m,i)=>mesh.setMatrixAt(i,m));mesh.castShadow=true;mesh.receiveShadow=true;mesh.computeBoundingSphere();root.add(mesh);
  }
  for(const {material,geometries} of shapes.values()){
    const compatible=geometries.map(g=>{if(g.attributes.uv)g.deleteAttribute('uv');return g;});
    const merged=mergeGeometries(compatible,false);if(merged){const mesh=new THREE.Mesh(merged,material);mesh.castShadow=true;mesh.receiveShadow=true;root.add(mesh);}
  }
  for(const batch of dynamicBatches.values()){
    batch.mesh=new THREE.InstancedMesh(batch.geometry,batch.material,batch.sources.length);batch.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);batch.mesh.frustumCulled=false;batch.mesh.receiveShadow=true;root.add(batch.mesh);
  }
  // Warm pools at the old town and the cableway, switched on with the blue hour.
  const warmLights=[];for(let x of [-12,-4,3]){const l=new THREE.PointLight('#ffc66d',0,11,2);l.position.set(x,4.5,4);scene.add(l);warmLights.push(l);}
  const landmarks=[
    {id:'hongya',chinese:'洪崖洞',name:'Hongya Cave',label:'The glowing old town',category:'RIVERSIDE STORIES',description:'Eleven real-world levels of timber houses cling to the riverbank. Here, lantern-lit balconies, noodle stalls, and a hidden waterfall make a whole world on a hillside.',detail:'Follow the lanterns',anchor:new THREE.Vector3(-5,10.8,0),target:new THREE.Vector3(-5,4.7,1),camera:new THREE.Vector3(15,18,31),zoom:1.7},
    {id:'liziba',chinese:'李子坝',name:'A train through home',label:'Liziba monorail',category:'EVERYDAY IMPOSSIBILITIES',description:'In Chongqing, the next train might arrive inside an apartment building. Watch the little green monorail disappear through Liziba, then wind its way back around the city.',detail:'Wait for the green train',anchor:new THREE.Vector3(-20.2,9.6,-2.1),target:new THREE.Vector3(-19,5,-3),camera:new THREE.Vector3(-1,15,20),zoom:1.85},
    {id:'bridge',chinese:'朝天门大桥',name:'A ribbon across the river',label:'Chaotianmen Bridge',category:'BETWEEN TWO BANKS',description:'Red steel, jade water, and a steady stream of tiny yellow taxis. This miniature arch is a playful tribute to Chaotianmen Bridge, framing the old town against the new skyline.',detail:'Count the yellow taxis',anchor:new THREE.Vector3(20.1,12.7,9),target:new THREE.Vector3(18,5,7),camera:new THREE.Vector3(39,22,34),zoom:1.5},
    {id:'raffles',chinese:'朝天门',name:'Where the rivers meet',label:'Chaotianmen skyline',category:'A CITY LOOKING FORWARD',description:'At the meeting of the Yangtze and Jialing rivers, Raffles City raises a garden into the sky. Eight slender towers and a horizontal conservatory form a new gateway to Chongqing.',detail:'A garden in the sky',anchor:new THREE.Vector3(18.5,14,-7.5),target:new THREE.Vector3(17,7,-9),camera:new THREE.Vector3(37,23,19),zoom:1.75},
    {id:'cable',chinese:'长江索道',name:'The slow way across',label:'Yangtze cableway',category:'SMALL MOMENTS',description:'A red cabin floats above the river. Let the city hurry below while you take the gentle way across. Look closely: another cabin is already on its way home.',detail:'A little ride above it all',anchor:new THREE.Vector3(-11,8.7,12.3),target:new THREE.Vector3(-12,4,11),camera:new THREE.Vector3(11,18,36),zoom:1.65}
  ];
  const tangent=new THREE.Vector3(), direction=new THREE.Vector3();
  function update(time,delta,night) {
    waterMaterial.uniforms.time.value=time;
    waterMaterial.uniforms.night.value=night;
    for(const item of windows)item.material.emissiveIntensity=item.base*(.45+night*4.4);
    for(const l of warmLights)l.intensity=night*9;
    dustMat.opacity=night*.6;
    const dp=dustGeo.attributes.position;for(let i=0;i<90;i++){dp.array[i*3+1]+=Math.sin(time*.5+i)*delta*.025;}dp.needsUpdate=true;
    for(const t of trees)t.mesh.position.x=t.base+Math.sin(time*.8+t.phase)*.045;
    for(const f of fallLines)f.position.y=.9+((time*1.3+fallLines.indexOf(f)*.4)%2.4);
    falls.material.opacity=.65+Math.sin(time*3)*.08;
    for(const p of people){
      if(p.walking){const walk=Math.sin(time*p.speed*.6+p.phase);p.group.position.x=p.x+walk*p.range;p.group.rotation.y=walk>Math.sin((time-.1)*p.speed*.6+p.phase)?Math.PI/2:-Math.PI/2;const stride=Math.sin(time*6+p.phase)*.4;p.left.rotation.x=stride;p.right.rotation.x=-stride;p.armL.rotation.x=-stride*.6;p.armR.rotation.x=stride*.6;p.group.position.y=p.y+Math.abs(Math.sin(time*6+p.phase))*.018;}
      else{p.armR.rotation.x=Math.sin(time*.7+p.phase)*.3;p.group.rotation.y=p.angle+Math.sin(time*.3+p.phase)*.1;}
    }
    for(const car of cars){
      const t=(time*car.speed*.12+car.t)%1;
      if(car.bridge){const u=t*2,d=u<1?1:-1;car.group.position.set(bx+d*.42,deckY+.29,bridgeStart+(u<1?u:2-u)*span);car.group.rotation.y=d>0?0:Math.PI;}
      else {car.group.position.copy(roadCurve.getPointAt(t));tangent.copy(roadCurve.getTangentAt(t));car.group.rotation.y=Math.atan2(tangent.x,tangent.z);}
    }
    for(const train of trains){const t=((time*.009+train.offset)%1+1)%1;train.group.position.copy(railCurve.getPointAt(t));tangent.copy(railCurve.getTangentAt(t));train.group.rotation.y=Math.atan2(tangent.x,tangent.z);}
    for(const boat of boats){
      if(!boat.moored){const t=(time*.009+boat.offset)%1;boat.group.position.set(-24+t*46,.21+Math.sin(time*1.2+boat.offset)*.035,boat.z+Math.sin(t*Math.PI*2)*.7);boat.group.rotation.y=Math.PI/2;}
      else {boat.group.position.y=.21+Math.sin(time*1.5+boat.offset*6)*.025;boat.group.rotation.z=Math.sin(time+boat.offset)*.035;}
      for(let i=0;i<boat.wakes.length;i++)boat.wakes[i].material.opacity=.22+Math.sin(time*2+i)*.12;
    }
    for(let i=0;i<cableCars.length;i++){
      const t=(Math.sin(time*.075+(i?Math.PI:0))+1)/2;const g=cableCars[i];g.position.copy(cablePoint(t,i?.22:-.22));direction.subVectors(cableB,cableA);g.rotation.y=Math.atan2(direction.x,direction.z);g.rotation.z=Math.sin(time*1.2+i)*.025;
    }
    for(const b of birds){const a=time*.075+b.phase;b.group.position.set(Math.cos(a)*b.r,b.height+Math.sin(a*2)*.6,Math.sin(a)*b.r*.5-5);b.group.rotation.y=-a;b.line.scale.y=.65+Math.sin(time*4+b.phase)*.35;}
    root.updateMatrixWorld(true);
    for(const batch of dynamicBatches.values()){batch.sources.forEach((source,i)=>batch.mesh.setMatrixAt(i,source.matrixWorld));batch.mesh.instanceMatrix.needsUpdate=true;}
  }
  return {root,landmarks,update,waterMaterial,population:people.length,stats:{staticParts:[...batches.values()].reduce((sum,b)=>sum+b.items.length,0),people:people.length,vehicles:cars.length+boats.length+trains.length+cableCars.length},setWater(a,b){waterMaterial.uniforms.waterA.value.set(a);waterMaterial.uniforms.waterB.value.set(b);}};
}
