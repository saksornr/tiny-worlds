import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Every visual element is procedural. Distances are the miniature's own units.
const PI = Math.PI;
let seed = 2026;
const random = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const choose = list => list[Math.floor(random() * list.length)];
const clamp = THREE.MathUtils.clamp;
export const heightAt = (x, z) => 1.65 + 8.3 * Math.exp(-((x + 22) ** 2 / 190 + (z - 3) ** 2 / 195)) + 6.2 * Math.exp(-((x + 8) ** 2 / 85 + (z + 15) ** 2 / 70)) + 1.7 * Math.exp(-((x + 27) ** 2 / 200 + (z - 24) ** 2 / 80));

export const places = [
  { id:'bridge', name:'Golden Gate Bridge', short:'Golden Gate', category:'THE CITY’S FRONT DOOR', point:[-18,8,-33], camera:[70,52,92], zoom:1.65, description:'International orange, blue-green water, and a little ribbon of traffic. The city’s most famous welcome is even sweeter at this scale.', note:'Look closely · the cars cross the whole span', label:[-17,24,-33] },
  { id:'painted', name:'The Painted Ladies', short:'Painted Ladies', category:'A ROW OF VERY GOOD NEIGHBORS', point:[-25,5,25], camera:[42,36,66], zoom:2.35, description:'Pastel walls, pointed gables, and bay windows catching the sun. Across the street, a tiny picnic has the best view in the neighborhood.', note:'Look closely · someone brought a picnic', label:[-24,11,25] },
  { id:'lombard', name:'Lombard Street', short:'Lombard Street', category:'TAKE THE LONG WAY DOWN', point:[-21,7,11], camera:[48,54,68], zoom:2.3, description:'A wonderfully unnecessary number of turns. A little red car winds between flower beds while the rest of the city gets on with its day.', note:'Look closely · follow the red convertible' },
  { id:'chinatown', name:'Chinatown', short:'Chinatown', category:'A LITTLE RED, A LITTLE GOLD', point:[2,5,12], camera:[50,43,72], zoom:2.4, description:'Vermilion lanterns float over a narrow street. Tiled rooftops, little shopfronts, and a guardian gate make a world within this tiny world.', note:'Try after dark · the lanterns come alive' },
  { id:'waterfront', name:'The Embarcadero', short:'The waterfront', category:'MEET ME BY THE WATER', point:[29,4,5], camera:[70,45,78], zoom:1.9, description:'The Ferry Building keeps time beside a busy blue bay. Ferries come and go, sailboats lean into the breeze, and sea lions do absolutely nothing.', note:'Look closely · sleepy residents on the docks', label:[30,15,8] },
  { id:'skyline', name:'A skyline with character', short:'The skyline', category:'LITTLE CITY, BIG AMBITIONS', point:[13,10,-5], camera:[65,42,85], zoom:1.8, description:'A sharp pyramid, a rounded glass tower, and a hilltop lookout. Familiar silhouettes, lovingly compressed into a pocket-sized city.', note:'Try after dark · a thousand warm windows', label:[13,30,-7] },
];

export function createWorld(scene) {
  const root = new THREE.Group();
  scene.add(root);
  const mats = {};
  const palette = {
    land:'#a4b783', grass:'#88a56c', grassLight:'#b2bd85', grassDark:'#638c63', hedge:'#537b54', tree:'#608759', treeLight:'#829e63', treeDark:'#466d50', trunk:'#806349',
    stone:'#c8c7aa', sand:'#e1d3ae', sidewalk:'#ded9c4', curb:'#c8c5b0', road:'#727a70', roadLight:'#92988a', line:'#e9d7a0',
    cream:'#efe2bc', white:'#f3ecd4', trim:'#faf0d7', roof:'#667066', darkRoof:'#425853', redRoof:'#b96f50',
    peach:'#dfa884', yellow:'#e6ca89', mint:'#a8bbae', sage:'#8eaa94', blue:'#94b0ba', lavender:'#b3a8bc', pink:'#d4a9a3',
    dark:'#344e49', glass:'#577d7e', glassLight:'#8aa5a0', steel:'#9fae9f', brick:'#ba8065', red:'#cc5940', bridge:'#d95d3e', bridgeLight:'#eb8053',
    gold:'#cba259', navy:'#3f6976', teal:'#459d99', orange:'#e29650', boat:'#f4ecd2', waterSide:'#5b9790', black:'#374742', skin:'#deac7b', skinDark:'#a57153',
    bloom:'#dc8c91', bloomYellow:'#eccc83', seaLion:'#755c41', denim:'#577784', shirt:'#d16d4f', cloth:'#efe1bd'
  };
  for (const [name,color] of Object.entries(palette)) mats[name] = new THREE.MeshStandardMaterial({ color, roughness:.85, metalness:0 });
  mats.window = new THREE.MeshStandardMaterial({color:'#d8d9af',emissive:'#ffc779',emissiveIntensity:.13,roughness:.4});
  mats.lantern = new THREE.MeshStandardMaterial({color:'#ee7650',emissive:'#ff7747',emissiveIntensity:.22});
  mats.bulb = new THREE.MeshStandardMaterial({color:'#fff1c4',emissive:'#ffd89b',emissiveIntensity:.45});
  const geo = {
    box:new THREE.BoxGeometry(1,1,1), sphere:new THREE.IcosahedronGeometry(.5,1), round:new THREE.SphereGeometry(.5,10,8),
    cylinder:new THREE.CylinderGeometry(.5,.5,1,10), cone:new THREE.ConeGeometry(.5,1,8), pyramid:new THREE.ConeGeometry(.7071,1,4),
  };
  geo.pyramid.rotateY(PI/4);
  const roof = new THREE.BufferGeometry();
  roof.setAttribute('position',new THREE.Float32BufferAttribute([-.5,0,.5,.5,0,.5,0,1,.5, -.5,0,-.5,0,1,-.5,.5,0,-.5, -.5,0,-.5,-.5,0,.5,0,1,.5, -.5,0,-.5,0,1,.5,0,1,-.5, .5,0,.5,.5,0,-.5,0,1,-.5, .5,0,.5,0,1,-.5,0,1,.5],3));
  roof.computeVertexNormals();geo.roof=roof;
  const batches = new Map();
  const dummy = new THREE.Object3D();
  function add(type, mat, x,y,z,sx,sy,sz,ry=0,rx=0,rz=0) {
    const key=type+'|'+mat;
    if(!batches.has(key))batches.set(key,{type,mat,matrices:[]});
    dummy.position.set(x,y,z);dummy.rotation.set(rx,ry,rz);dummy.scale.set(sx,sy,sz);dummy.updateMatrix();
    batches.get(key).matrices.push(dummy.matrix.clone());
  }
  const box=(x,y,z,w,h,d,m,ry=0)=>add('box',m,x,y,z,w,h,d,ry);
  const ball=(x,y,z,w,h,d,m)=>add('sphere',m,x,y,z,w,h,d);
  function rod(a,b,r,m){const va=new THREE.Vector3(...a),vb=new THREE.Vector3(...b),mid=va.clone().add(vb).multiplyScalar(.5);dummy.position.copy(mid);dummy.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),vb.sub(va).normalize());dummy.scale.set(r*2,new THREE.Vector3(...a).distanceTo(new THREE.Vector3(...b)),r*2);dummy.updateMatrix();const key='cylinder|'+m;if(!batches.has(key))batches.set(key,{type:'cylinder',mat:m,matrices:[]});batches.get(key).matrices.push(dummy.matrix.clone());}
  function mesh(geometry,material,parent=root){const obj=new THREE.Mesh(geometry,material);obj.castShadow=true;obj.receiveShadow=true;parent.add(obj);return obj;}
  function roundRect(w,d,r){let s=new THREE.Shape();s.moveTo(-w/2+r,-d/2);s.lineTo(w/2-r,-d/2);s.quadraticCurveTo(w/2,-d/2,w/2,-d/2+r);s.lineTo(w/2,d/2-r);s.quadraticCurveTo(w/2,d/2,w/2-r,d/2);s.lineTo(-w/2+r,d/2);s.quadraticCurveTo(-w/2,d/2,-w/2,d/2-r);s.lineTo(-w/2,-d/2+r);s.quadraticCurveTo(-w/2,-d/2,-w/2+r,-d/2);return s;}
  const baseGeo=new THREE.ExtrudeGeometry(roundRect(110,102,7),{depth:4.9,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.65,bevelThickness:.5,curveSegments:12});
  baseGeo.rotateX(-PI/2);baseGeo.translate(0,-5.7,0);
  mesh(baseGeo,mats.waterSide);
  const waterGeo=new THREE.PlaneGeometry(110,102,85,85);waterGeo.rotateX(-PI/2);
  const waterUniforms={uTime:{value:0},uNight:{value:0}};
  const waterMat=new THREE.MeshStandardMaterial({color:'#368f91',roughness:.62,metalness:.05});
  waterMat.onBeforeCompile=shader=>{
    shader.uniforms.uTime=waterUniforms.uTime;
    shader.vertexShader='uniform float uTime; varying vec3 vWaterPos;\n'+shader.vertexShader;
    shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.y+=sin(position.x*.34+position.z*.28+uTime*.8)*.055+cos(position.z*.65-uTime*.6)*.035;vWaterPos=transformed;');
    shader.fragmentShader='uniform float uTime; varying vec3 vWaterPos;\n'+shader.fragmentShader;
    shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nvec2 q=abs(vWaterPos.xz)-vec2(48.,44.);if(length(max(q,0.))+min(max(q.x,q.y),0.)>7.)discard;float ripple=sin(vWaterPos.x*.5+vWaterPos.z*.7+uTime*.7)*sin(vWaterPos.x*.7-vWaterPos.z*.5-uTime*.4);diffuseColor.rgb+=smoothstep(.82,1.,ripple)*.025;');
  };
  const water=mesh(waterGeo,waterMat);water.position.y=.06;water.castShadow=false;
  // An irregular shore and a continuously sampled, gently sculpted terrain.
  const outline=[[-47,38],[-47,-12],[-41,-20],[-32,-18],[-22,-22],[-12,-20],[-4,-24],[9,-22],[22,-17],[28,-9],[30,3],[29,16],[26,25],[16,33],[-1,39],[-24,42]];
  const contour=outline.map(([x,z])=>new THREE.Vector2(x,z));
  const triangles=THREE.ShapeUtils.triangulateShape(contour,[]), pos=[],colors=[];
  const landColor=new THREE.Color(palette.land);
  function terrainVertex(p){pos.push(p.x,heightAt(p.x,p.y),p.y);let c=landColor.clone().multiplyScalar(.97+random()*.065);colors.push(c.r,c.g,c.b);}
  for(const tri of triangles){let a=contour[tri[0]],b=contour[tri[1]],c=contour[tri[2]],n=Math.ceil(Math.max(a.distanceTo(b),b.distanceTo(c),c.distanceTo(a))/1.8);const v=(i,j)=>a.clone().add(b.clone().sub(a).multiplyScalar(i/n)).add(c.clone().sub(a).multiplyScalar(j/n));for(let i=0;i<n;i++)for(let j=0;j<n-i;j++){terrainVertex(v(i,j));terrainVertex(v(i,j+1));terrainVertex(v(i+1,j));if(i+j<n-1){terrainVertex(v(i+1,j));terrainVertex(v(i,j+1));terrainVertex(v(i+1,j+1));}}}
  const terrainGeo=new THREE.BufferGeometry();terrainGeo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));terrainGeo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));terrainGeo.computeVertexNormals();
  const terrain=mesh(terrainGeo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,side:THREE.DoubleSide}));
  for(let i=0;i<outline.length;i++){const a=outline[i],b=outline[(i+1)%outline.length],len=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(len/.95);for(let j=0;j<n;j++){let t=(j+.5)/n,x=THREE.MathUtils.lerp(a[0],b[0],t),z=THREE.MathUtils.lerp(a[1],b[1],t),h=heightAt(x,z);box(x,h/2-.18,z,len/n+.1,h+.5,.9,'stone',-Math.atan2(b[1]-a[1],b[0]-a[0]));if(i>=7&&i<=10)box(x,h+.1,z,len/n+.1,.24,1.45,'sidewalk',-Math.atan2(b[1]-a[1],b[0]-a[0]));}}
  // Tiny broken highlights give the open water scale without a texture.
  const ripplePositions=[];
  function onLand(x,z){let inside=false;for(let i=0,j=outline.length-1;i<outline.length;j=i++){const a=outline[i],b=outline[j];if(((a[1]>z)!==(b[1]>z))&&(x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0]))inside=!inside;}return inside;}
  for(let i=0;i<330;i++){const x=-51+random()*102,z=-47+random()*94;if(onLand(x,z))continue;const len=.45+random()*1.5;ripplePositions.push(x,.22,z,x+len*.5,.22,z+.1,x+len*.5,.22,z+.1,x+len,.22,z);}
  const rippleGeometry=new THREE.BufferGeometry();rippleGeometry.setAttribute('position',new THREE.Float32BufferAttribute(ripplePositions,3));
  root.add(new THREE.LineSegments(rippleGeometry,new THREE.LineBasicMaterial({color:'#d2ede0',transparent:true,opacity:.28})));
  function ribbon(points,width,mat,elevation=.14,offset=0){let p=[],idx=[];for(let i=0;i<points.length;i++){let prev=points[Math.max(0,i-1)],next=points[Math.min(points.length-1,i+1)],dx=next[0]-prev[0],dz=next[1]-prev[1],l=Math.hypot(dx,dz)||1;for(const side of [-1,1]){let x=points[i][0]+(-dz/l)*(side*width/2+offset),z=points[i][1]+dx/l*(side*width/2+offset);p.push(x,heightAt(x,z)+elevation,z);}if(i<points.length-1){let k=i*2;idx.push(k,k+1,k+2,k+1,k+3,k+2);}}let g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(idx);g.computeVertexNormals();const m=mesh(g,mats[mat]);m.castShadow=false;return m;}
  function straight(x1,z1,x2,z2,width=3,sidewalk=true){let len=Math.hypot(x2-x1,z2-z1),n=Math.ceil(len*2),pts=[];for(let i=0;i<=n;i++)pts.push([x1+(x2-x1)*i/n,z1+(z2-z1)*i/n]);ribbon(pts,width,'road');if(sidewalk){let cut=Math.ceil(3/len*n);let trimmed=pts.slice(cut,-cut||undefined);if(trimmed.length>1){ribbon(trimmed,.65,'sidewalk',.23,width/2+.32);ribbon(trimmed,.65,'sidewalk',.23,-width/2-.32);}}return pts;}
  const gridX=[-37,-21,-5,11,26],gridZ=[-12,4,19,34];
  for(const x of gridX){let zs=x===26?[-12,4,19]:gridZ;for(let j=0;j<zs.length-1;j++)if(!(x===-21&&j===1))straight(x,zs[j],x,zs[j+1]);}
  for(const z of gridZ){let xs=z===34?gridX.slice(0,4):gridX;for(let j=0;j<xs.length-1;j++)straight(xs[j],z,xs[j+1],z);}
  // Painted center lines and crosswalks follow the hilly surface.
  for(const x of gridX)for(let z=-10;z<33;z+=2.5){if(x===26&&z>18||x===-21&&z>3&&z<20||gridZ.some(v=>Math.abs(v-z)<2.3))continue;ribbon([[x-.12,z],[x-.12,z+.9]],.055,'line',.165);ribbon([[x+.12,z],[x+.12,z+.9]],.055,'line',.165);}
  for(const z of gridZ)for(let x=-35;x<25;x+=2.7){if(z===34&&x>11||gridX.some(v=>Math.abs(v-x)<2.3))continue;ribbon([[x,z],[x+1,z]],.075,'line',.165);}
  for(const x of gridX)for(const z of gridZ){if(x===26&&z===34)continue;for(let i=-2;i<=2;i++){ribbon([[x+i*.42-.14,z-2],[x+i*.42+.14,z-2]],.8,'trim',.17);ribbon([[x-2,z+i*.42-.14],[x-2,z+i*.42+.14]],.8,'trim',.17);}}
  function tree(x,z,size=1,y=heightAt(x,z)) {add('cylinder','trunk',x,y+.9*size,z,.26*size,1.8*size,.26*size);ball(x,y+2.35*size,z,2.1*size,2.8*size,2.1*size,choose(['tree','treeLight','treeDark']));ball(x+.55*size,y+2*size,z+.1,1.45*size,1.6*size,1.4*size,'tree');}
  function cypress(x,z,size=1){let y=heightAt(x,z);add('cylinder','trunk',x,y+1.3*size,z,.2,2.6*size,.2);ball(x,y+2.3*size,z,1.3*size,4*size,1.2*size,'treeDark');}
  function planter(x,z,w=1.5,d=.9){let y=heightAt(x,z);box(x,y+.25,z,w,.45,d,'cream');for(let i=0;i<4;i++)ball(x+(random()-.5)*w*.8,y+.6,z+(random()-.5)*d,.5,.5,.5,choose(['hedge','bloom','bloomYellow']));}
  function bench(x,z,ry=0){let y=heightAt(x,z)+.1;box(x,y+.48,z,1.4,.13,.5,'gold',ry);box(x+Math.sin(ry)*.2,y+.8,z+Math.cos(ry)*.2,1.4,.6,.12,'gold',ry);for(let s of [-1,1])box(x+Math.cos(ry)*.48*s,y+.23,z-Math.sin(ry)*.48*s,.1,.5,.38,'dark',ry);}
  const lights=[];
  function lamp(x,z){let y=heightAt(x,z);add('cylinder','dark',x,y+1.55,z,.11,3.1,.11);add('cylinder','dark',x,y+.2,z,.26,.4,.26);box(x,y+3.05,z,.45,.12,.45,'dark');add('round','bulb',x,y+3.32,z,.42,.5,.42);add('pyramid','dark',x,y+3.64,z,.6,.24,.6);lights.push([x,y+3.3,z]);}
  for(const x of [-39.1,-7.1,13.1])for(let z=-9;z<32;z+=9)lamp(x,z);
  for(let z=-6;z<24;z+=5.5){tree(27.9,z,.58);lamp(29,z);}
  function foundation(x,z,w,d){const h=heightAt(x,z);box(x,h-.2,z,w+.28,.55,d+.28,'stone');return h;}
  function house(x,z,w=3.4,h=5,d=4.5,color='peach',ornate=false){let y=foundation(x,z,w,d);box(x,y+h/2,z,w,h,d,color);box(x,y+h-.15,z,w+.2,.28,d+.15,'trim');box(x,y+.35,z,w+.12,.5,d+.12,'cream');add('roof','roof',x,y+h,z,w+.35,ornate?1.75:1.1,d+.35);box(x+w*.3,y+h+.6,z-1,.4,1.5,.5,'brick');const floors=Math.max(1,Math.floor(h/1.7));for(let f=0;f<floors;f++){let wy=y+1.4+f*1.65;for(let s of [-1,1]){box(x+s*w*.24,wy,z+d/2+.03,.69,1.1,.1,'trim');box(x+s*w*.24,wy,z+d/2+.095,.49,.85,.06,'glass');box(x+s*w*.24,wy,z+d/2+.14,.045,.85,.04,'cream');box(x+s*w*.24,wy,z+d/2+.14,.5,.05,.04,'cream');}for(let s of [-1,1])for(let k of [-1,1]){box(x+s*(w/2+.035),wy,z+k*d*.24,.08,.9,.63,'trim');box(x+s*(w/2+.08),wy,z+k*d*.24,.04,.7,.43,'glass');}}
    if(ornate){let by=y+2.5;box(x,by,z+d/2+.3,w*.52,3.4,.8,'trim');box(x,by,z+d/2+.74,w*.4,2.95,.1,color);for(let f=0;f<2;f++){box(x,by-.8+f*1.6,z+d/2+.81,w*.29,1.05,.05,'glass');box(x,by-.8+f*1.6,z+d/2+.85,.055,1.05,.04,'trim');}add('roof','trim',x,y+h+.15,z+d/2-.2,w*.65,1.4,1.1);add('round','glass',x,y+h+.65,z+d/2+.36,.42,.42,.09);box(x,y+h+.1,z+d/2+.5,w*.8,.15,1,'trim');}
    box(x-w*.28,y+.72,z+d/2+.09,.58,1.4,.12,'dark');box(x-w*.28,y+.18,z+d/2+.52,.95,.35,.8,'stone');box(x-w*.28,y+.06,z+d/2+.85,1.1,.16,.6,'sidewalk');
    if(ornate){for(let s of [-1,1])rod([x-w*.28+s*.48,y+.4,z+d/2+.9],[x-w*.28+s*.48,y+1,z+d/2+.15],.035,'trim');planter(x+w*.36,z+d/2+.8,.7,.6);}
    return y+h;
  }
  // Residential blocks: a mix of Victorian houses and flat-roofed corner shops.
  const homeColors=['peach','mint','yellow','sage','blue','pink','lavender','cream'];
  for(let x of [-42,-33,-28,-15,-10])for(let z of [-7,-1,9,16]){if(x>-34&&x<-9&&z>5)continue;if(x===-10&&z<-1)continue;house(x,z,3.2+random()*.5,3.7+random()*2.8,4.3,choose(homeColors),random()>.65);}
  for(let x of [-41,-35,-30,-25,-20,-15,-10]){if(x>-36&&x<-9)house(x,25,3.65,5.5+(x+35)*.025,5.2,homeColors[Math.floor((x+35)/5)%homeColors.length],true);else house(x,25,3.6,4.8,4.6,'mint');}
  // A sunlit park facing the painted Victorian row.
  ribbon([[-34,30],[-9,30]],4.5,'grassLight',.16);ribbon([[-35,32],[-8,32]],.55,'sand',.18);
  for(let x of [-34,-27,-18,-10]){tree(x,31,.6);bench(x+1.5,31.7,PI);}
  box(-23,heightAt(-23,30)+.22,30,2.3,.05,1.7,'red',.2);box(-23,heightAt(-23,30)+.28,30,1.9,.04,1.35,'cloth',.2);ball(-22.5,heightAt(-23,30)+.45,30,.35,.3,.35,'orange');
  for(const [x,z,color] of [[-27.5,31.8,'red'],[-16.5,31.8,'blue'],[-24,30.4,'cream']]){const y=heightAt(x,z);box(x,y+.9,z,.36,.55,.3,color);ball(x,y+1.35,z,.34,.35,.34,'skin');box(x,y+.48,z-.25,.4,.14,.65,'denim');for(let side of [-1,1])box(x+side*.12,y+.28,z-.54,.13,.45,.14,'denim');}
  {const x=-19,z=30,y=heightAt(x,z);ball(x,y+.35,z,.75,.35,.3,'gold');ball(x+.34,y+.59,z,.3,.36,.3,'gold');for(let side of [-1,1])for(let end of [-1,1])box(x+end*.25,y+.15,z+side*.1,.1,.3,.1,'gold');rod([x-.32,y+.4,z],[x-.58,y+.7,z],.06,'gold');}
  // Steep switchbacks, hedges, and individual flowers.
  const crooked=[];for(let i=0;i<=150;i++){let t=i/150;crooked.push([-21+2.7*Math.sin(t*PI*6)*Math.sin(t*PI),4+15*t]);}
  ribbon(crooked,2,'road',.17);ribbon(crooked,.25,'trim',.24,1.15);ribbon(crooked,.25,'trim',.24,-1.15);
  for(let z=5.5;z<19;z+=1.25)for(let s of [-1,1]){let x=-21+s*(3.4+random()*.7);ball(x,heightAt(x,z)+.45,z,.85,.75,.85,'hedge');ball(x+.2,heightAt(x,z)+.85,z,.38,.25,.35,choose(['bloom','bloomYellow','red']));}
  for(let z of [8,14]){house(-28,z,3,4,4,'cream',true);house(-14,z,3,4.5,4,'peach',true);}
  for(let z=5;z<20;z+=2.7){cypress(-31,z,.7);cypress(-11,z,.65);}
  // A cable-car track: two rails, a center slot, and little street-side stops.
  const railPts=[];for(let z=-12;z<=34;z+=.4)railPts.push([-5,z]);for(const off of [-.52,.52])ribbon(railPts,.07,'steel',.19,off);ribbon(railPts,.045,'dark',.19);
  function sign(text,x,y,z,w,h,color='#3d6458',ry=0){const canvas=document.createElement('canvas');canvas.width=512;canvas.height=Math.max(64,Math.round(512*h/w));const ctx=canvas.getContext('2d');ctx.fillStyle=color;ctx.fillRect(0,0,canvas.width,canvas.height);ctx.strokeStyle='#eee5c8';ctx.lineWidth=4;ctx.strokeRect(10,10,canvas.width-20,canvas.height-20);ctx.fillStyle='#fff1d6';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`500 ${Math.floor(canvas.height*.43)}px Georgia`;ctx.fillText(text,256,canvas.height*.52,470);const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;const m=new THREE.MeshBasicMaterial({map:texture,side:THREE.DoubleSide});const obj=mesh(new THREE.PlaneGeometry(w,h),m);obj.position.set(x,y,z);obj.rotation.y=ry;obj.castShadow=false;return obj;}
  for(let z of [-9,22,32]){let x=-7,y=heightAt(x,z);add('cylinder','dark',x,y+1,z,.08,2,.08);sign('CABLE CAR',x,y+2,z,.95,.38);}
  // Chinatown, with traditional curved-looking tiered eaves and hanging lanterns.
  function pagodaRoof(x,y,z,w,d){for(let i=0;i<3;i++){box(x,y+i*.22,z,w-i*.5,.15,d-i*.5,'treeDark');for(let s of [-1,1])box(x+s*(w/2-i*.25),y+i*.22+.12,z,.2,.16,d-i*.5,'treeDark');}box(x,y+.7,z,w-.9,.2,.2,'gold');}
  for(let x of [-1,6.6])for(let z of [8.2,13.2]){let y=heightAt(x,z),h=4.7+random();box(x,y+h/2,z,4.2,h,4.1,choose(['cream','peach','brick']));pagodaRoof(x,y+h,z,5.1,5.1);for(let f=0;f<3;f++)for(let k=-1;k<=1;k++){box(x+k*1.05,y+.95+f*1.5,z+2.08,.65,.95,.08,'dark');box(x+k*1.05,y+1+f*1.5,z+2.14,.46,.7,.06,'window');}box(x,y+1.75,z+2.3,4.5,.2,.8,'red');sign(x<0?'GOLDEN DRAGON':'TEA & GOOD FORTUNE',x,y+1.75,z+2.73,3.5,.45,'#a94d3c');}
  straight(2.9,5,2.9,18,2.3,false);
  for(let z of [7,10.5,14]){let y=heightAt(3,z)+4.2;rod([-.9,y,z],[6.5,y,z],.025,'dark');for(let x=.3;x<6;x+=1.3){add('round','lantern',x,y-.35-Math.sin(x)*.12,z,.43,.56,.43);add('cylinder','gold',x,y-.68,z,.055,.17,.055);}}
  {let x=3,z=17.3,y=heightAt(x,z);for(let s of [-1,1]){box(x+s*2,y+1.8,z,.4,3.6,.45,'red');box(x+s*2,y+.2,z,.8,.4,.8,'stone');ball(x+s*2.7,y+.5,z+.7,.7,.9,.8,'stone');}box(x,y+3.1,z,4.6,.65,.6,'red');pagodaRoof(x,y+3.7,z,5.4,1.8);sign('CHINATOWN',x,y+3.13,z+.33,2.1,.42,'#345447');}
  // Downtown: articulated facades instead of generic unbroken blocks.
  function tower(x,z,w,d,h,color='cream',style=0){let y=foundation(x,z,w,d);box(x,y+h/2,z,w,h,d,color);box(x,y+h+.12,z,w+.2,.25,d+.2,'trim');for(let f=0;f<Math.floor(h/1.25);f++){let yy=y+.8+f*1.25;for(let i=0;i<Math.floor(w/.95);i++){let xx=x-w/2+.55+i*.95;box(xx,yy,z+d/2+.025,.47,.73,.07,random()>.25?'window':'glass');box(xx,yy,z-d/2-.025,.47,.73,.07,'glass');}for(let i=0;i<Math.floor(d/.95);i++){let zz=z-d/2+.55+i*.95;box(x+w/2+.03,yy,zz,.07,.73,.47,random()>.3?'window':'glass');box(x-w/2-.03,yy,zz,.07,.73,.47,'glass');}}box(x,y+h+.5,z,w*.5,.8,d*.5,'roof');if(style){box(x,y+h+1,z,w*.65,1.4,d*.65,color);box(x,y+h+2,z,w*.4,.8,d*.4,'trim');}return y;}
  tower(4,-7,4.5,5,13,'cream',1);tower(4,-.8,4.8,3.2,8,'brick');tower(10,-.5,4.7,3.7,11,'cream',1);tower(20,1,4.5,4.7,14,'sage');tower(19,9,4.9,5.2,8.2,'peach');tower(13,10,3.4,5,6.3,'cream');tower(21,-13,4.4,4,10,'cream');tower(5,-16,4,4,7,'brick');
  // The Transamerica Pyramid: tapering shaft, horizontal courses, and its spire.
  {let x=12,z=-8,y=foundation(x,z,5.3,5.3),h=22;add('pyramid','cream',x,y+h/2,z,5.7,h,5.7);for(let j=1;j<30;j++){let yy=j*h/31,s=5.7*(1-yy/h);box(x,y+yy,z,s,.10,s,'stone');}for(let s of [-1,1])box(x+s*2,y+6,z,.7,9,.95,'cream');rod([x,y+h,z],[x,y+h+3,z],.06,'trim');box(x,y+.5,z,6.1,.7,6.1,'cream');}
  // Salesforce-inspired rounded glass silhouette and bright vertical mullions.
  {let x=20,z=-6,y=heightAt(x,z),h=25;const shape=new THREE.CylinderGeometry(2.3,2.7,h,20);mesh(shape,mats.glassLight).position.set(x,y+h/2,z);const top=mesh(new THREE.SphereGeometry(2.3,20,12,0,PI*2,0,PI/2),mats.glassLight);top.position.set(x,y+h,z);top.scale.y=1.5;for(let f=1;f<31;f++){let radius=2.7-.4*f/31;const ring=mesh(new THREE.TorusGeometry(radius,.045,3,24),mats.steel);ring.rotation.x=PI/2;ring.position.set(x,y+f*h/31,z);}for(let i=0;i<14;i++){let a=i/14*PI*2;rod([x+Math.sin(a)*2.7,y,z+Math.cos(a)*2.7],[x+Math.sin(a)*2.3,y+h,z+Math.cos(a)*2.3],.035,'cream');}add('round','window',x,y+h+.15,z,3.7,2.7,3.7);}
  // Coit Tower sits in a grove on its own hill.
  {let x=-8,z=-16,y=heightAt(x,z);add('cylinder','sidewalk',x,y+.1,z,7,.3,7);add('cylinder','cream',x,y+4,z,2.4,8,2.4);add('cylinder','trim',x,y+7.8,z,2.8,.45,2.8);add('cylinder','cream',x,y+8.5,z,2.75,1.1,2.75);add('cylinder','trim',x,y+9.15,z,2.95,.25,2.95);for(let i=0;i<10;i++){let a=i/10*PI*2;box(x+Math.sin(a)*1.38,y+8.6,z+Math.cos(a)*1.38,.38,.7,.12,'dark',a);}for(let i=0;i<9;i++){let a=i/9*PI*2;tree(x+Math.cos(a)*4.5,z+Math.sin(a)*4,.7);}}
  // Waterfront paths, piers, clocks, ferry berths, and sea lions.
  function pier(x,z,w,d){box(x,.85,z,w,.6,d,'gold');for(let xx=x-w/2+1;xx<x+w/2;xx+=2)for(let zz=z-d/2+.4;zz<=z+d/2;zz+=d-.8){add('cylinder','dark',xx,.1,zz,.35,2,.35);add('cylinder','cream',xx,1.35,zz,.22,.45,.22);}for(let xx=x-w/2;xx<x+w/2;xx+=.65)box(xx,1.17,z,.035,.015,d,'brick');}
  pier(35.8,-8,18,5);pier(35.5,8,17,7);pier(35,19,15,4);pier(43,-1,5,3);
  for(let x of [31,35,39]){box(x,2.2,-8,3,2.2,3.5,'cream');add('roof','redRoof',x,3.3,-8,3.3,1,3.8);box(x,2,-6.2,2.3,1,.05,'glass');sign('PIER 39',x,3.1,-6.05,2.5,.5,'#4a766b');}
  {let x=28.5,z=8,y=heightAt(x,z);box(x,y+1.65,z,4.8,3.3,14.4,'cream');add('roof','roof',x,y+3.3,z,5.2,1.3,14.8);for(let i=-5;i<=5;i+=2){box(x+2.43,y+1.5,z+i,.08,1.9,1.1,'dark');box(x+2.49,y+1.8,z+i,.06,1.2,.75,'window');}box(x,y+5.1,z,2.3,10.2,2.3,'cream');box(x,y+7.4,z,2.7,.35,2.7,'trim');box(x,y+9.8,z,2.8,.3,2.8,'trim');add('pyramid','roof',x,y+10.8,z,3.1,1.6,3.1);rod([x,y+11.5,z],[x,y+12.5,z],.035,'gold');for(let side=0;side<4;side++){const a=side*PI/2;const cg=new THREE.CircleGeometry(.7,24);const clock=mesh(cg,mats.white);clock.position.set(x+Math.sin(a)*1.17,y+8.7,z+Math.cos(a)*1.17);clock.rotation.y=a;for(let j=0;j<12;j++){let an=j/12*PI*2;let cx=Math.sin(an)*.54,cy=Math.cos(an)*.54;box(x+Math.sin(a)*1.19+Math.cos(a)*cx,y+8.7+cy,z+Math.cos(a)*1.19-Math.sin(a)*cx,.055,.085,.04,'dark',a);}rod([x+Math.sin(a)*1.2,y+8.7,z+Math.cos(a)*1.2],[x+Math.sin(a)*1.2+Math.cos(a)*.32,y+8.85,z+Math.cos(a)*1.2-Math.sin(a)*.32],.035,'dark');rod([x+Math.sin(a)*1.2,y+8.7,z+Math.cos(a)*1.2],[x+Math.sin(a)*1.2,y+9.15,z+Math.cos(a)*1.2],.03,'dark');}sign('FERRY BUILDING',x+2.47,y+3.1,z,5.8,.45,'#6c7869',PI/2);}
  const seaLions=[];for(let i=0;i<7;i++){let x=41.4+(i%3)*1.15,z=-1.6+Math.floor(i/3)*.75;ball(x,1.5,z,1.05,.45,.47,'seaLion');ball(x+.4,1.7,z,.36,.4,.35,'seaLion');add('sphere','seaLion',x-.42,1.43,z,.55,.12,.5);seaLions.push([x,z]);}
  // Distant Alcatraz: a little island, a lighthouse, and a weathered water tower.
  {let x=31,z=-33;add('sphere','stone',x,.6,z,15,2.3,8);add('sphere','grass',x,1.25,z,12,1.1,6.8);box(x,3,z,7.5,3,3.5,'cream');box(x,4.6,z,7.7,.2,3.7,'roof');for(let i=-3;i<=3;i++)for(let f=0;f<2;f++)box(x+i,2.5+f*1.3,z+1.78,.35,.65,.05,'dark');add('cylinder','white',x+4.5,3.5,z,1.1,5,1.1);add('cylinder','dark',x+4.5,6.1,z,1.5,.7,1.5);add('cone','roof',x+4.5,6.7,z,1.8,.5,1.8);for(let a of [-1,1])for(let b of [-1,1])rod([x-4+a*.7,1.6,z+b*.7],[x-4+a*.65,5.1,z+b*.65],.06,'dark');add('cylinder','cream',x-4,5.5,z,2,1.5,2);add('cone','roof',x-4,6.5,z,2.3,.7,2.3);sign('ALCATRAZ',x,4.05,z+1.81,3.8,.5,'#9d9477');}
  // The Golden Gate, including suspenders, lateral bracing, and anchor blocks.
  {let z=-34;for(let x of [-47,7]){add('sphere','stone',x,.7,z,10,3,11);add('sphere','grassDark',x,1.6,z,8,2,9);tree(x,z-2,.7,1.9);}box(-20,5.8,z,56,.6,3.6,'bridge');box(-20,6.14,z,56,.08,2.8,'road');for(let s of [-1,1]){box(-20,6.52,z+s*1.75,56,.23,.13,'bridgeLight');box(-20,5.3,z+s*1.7,56,.25,.18,'bridge');}for(let x=-47;x<=7;x+=2){box(x,6.2,z,.85,.035,.05,'line');for(let s of [-1,1])box(x,6.5,z+s*1.75,.09,.9,.1,'bridge');}
    for(let x of [-34,-6]){for(let s of [-1,1]){box(x,11.2,z+s*1.75,.85,22.4,.85,'bridge');box(x,1,z+s*1.75,1.8,2.5,1.8,'stone');box(x,22.6,z+s*1.75,1.03,.4,1.03,'bridgeLight');}for(let y of [8.3,13.2,18.2,21.5])box(x,y,z,.8,.65,4.1,'bridge');for(let y of [9,14,19]){rod([x,y,z-1.45],[x,y+2,z+1.45],.08,'bridgeLight');rod([x,y,z+1.45],[x,y+2,z-1.45],.08,'bridgeLight');}}
    const cableY=x=>x< -34?6.8+(x+48)/14*15.6:x>-6?22.4-(x+6)/14*15.6:8.3+14.1*((x+20)/14)**2;
    for(let s of [-1,1]){const pts=[];for(let x=-48;x<=8;x+=.4)pts.push(new THREE.Vector3(x,cableY(x),z+s*1.75));mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),140,.095,5,false),mats.bridgeLight);for(let x=-46;x<=6;x+=1.5)rod([x,6.6,z+s*1.75],[x,cableY(x),z+s*1.75],.035,'bridge');}}
  // A green western edge, neighborhood pocket parks, and the little things.
  for(let i=0;i<32;i++){let x=-43+random()*4,z=-15+random()*51;tree(x,z,.6+random()*.5);}
  for(let x of [-33,-17,-1,15])for(let z of [-15,2,21,36]){if(x>0&&z===36||x===15&&z===-15)continue;tree(x,z,.65+random()*.25);}
  for(let x of [-34,-30,-26,-17,-13,-9])tree(x,37,.5+random()*.3);
  for(let i=0;i<12;i++){let x=-2+random()*10,z=23+random()*7;tree(x,z,.6+random()*.35);}
  ribbon([[-3,25],[3,26],[8,30]],.9,'sand',.18);bench(3,24);bench(7,28,.7);
  for(let x of [-34,-16,8,23])for(let z of [2,21]){if(x===23&&z===21)continue;planter(x,z);add('cylinder','dark',x+.9,heightAt(x,z)+.45,z,.4,.85,.4);}
  // Basketball, cafe umbrellas, a rooftop garden, and a tiny dog park.
  {let x=-32,z=-14,y=heightAt(x,z);box(x,y+.1,z,7,.15,4,'redRoof');box(x,y+.19,z,6.5,.03,3.6,'sage');const ring=mesh(new THREE.RingGeometry(.8,.84,30),mats.trim);ring.rotation.x=-PI/2;ring.position.set(x,y+.22,z);for(let s of [-1,1]){add('cylinder','dark',x+s*2.7,y+1.2,z,.07,2.4,.07);box(x+s*2.7,y+2.4,z,.12,.7,1.05,'white');} }
  function umbrella(x,z,color){let y=heightAt(x,z);add('cylinder','cream',x,y+1.3,z,.07,2.6,.07);add('cone',color,x,y+2.6,z,2.6,.7,2.6);add('cylinder','cream',x,y+.85,z,1.3,.12,1.3);for(let a=0;a<4;a++){let ang=a*PI/2;box(x+Math.cos(ang)*.85,y+.5,z+Math.sin(ang)*.85,.4,.1,.4,'white');}}
  umbrella(17,16,'orange');umbrella(21,16,'cream');umbrella(23,-17,'red');
  for(let x=1;x<7;x+=1.4){box(x,heightAt(4,-7)+13.8,-7,.8,.5,.8,'cream');ball(x,heightAt(4,-7)+14.3,-7,.8,.7,.8,'hedge');}
  // An inset maker's plaque on the deep, beveled sea edge.
  sign('SAN FRANCISCO  /  01',2,-2.2,51.72,17,1.8,'#4f827c');
  // Flush the static primitive batches into instanced meshes.
  for(const {type,mat,matrices} of batches.values()){const batch=new THREE.InstancedMesh(geo[type],mats[mat]||mats.trim,matrices.length);matrices.forEach((m,i)=>batch.setMatrixAt(i,m));batch.castShadow=true;batch.receiveShadow=true;batch.computeBoundingSphere();root.add(batch);}
  // Bake the hundreds of road strokes and architectural pieces into a few draws.
  const mergeBuckets=new Map();
  for(const obj of [...root.children]){
    if(!obj.isMesh||obj.isInstancedMesh||obj.material.map||obj.material.isShaderMaterial)continue;
    const key=obj.material.uuid+'|'+obj.castShadow+'|'+obj.receiveShadow;
    if(!mergeBuckets.has(key))mergeBuckets.set(key,[]);
    mergeBuckets.get(key).push(obj);
  }
  for(const objects of mergeBuckets.values()){
    if(objects.length<2)continue;
    const geometries=objects.map(obj=>{obj.updateMatrix();let g=obj.geometry.clone();if(g.index)g=g.toNonIndexed();g.applyMatrix4(obj.matrix);g.deleteAttribute('uv');return g;});
    const combined=mergeGeometries(geometries);
    const combinedMesh=new THREE.Mesh(combined,objects[0].material);
    combinedMesh.castShadow=objects[0].castShadow;combinedMesh.receiveShadow=objects[0].receiveShadow;
    objects.forEach(obj=>root.remove(obj));root.add(combinedMesh);geometries.forEach(g=>g.dispose());
  }
  const animated = new THREE.Group();root.add(animated);
  function dynamicBox(group,x,y,z,w,h,d,mat){let obj=mesh(geo.box,mats[mat],group);obj.position.set(x,y,z);obj.scale.set(w,h,d);return obj;}
  function dynamicShape(group,type,x,y,z,w,h,d,mat){let obj=mesh(geo[type],mats[mat],group);obj.position.set(x,y,z);obj.scale.set(w,h,d);return obj;}
  function makeCar(color='red',cable=false){let g=new THREE.Group();animated.add(g);if(cable){dynamicBox(g,0,.5,0,1.25,.55,2.8,'red');dynamicBox(g,0,1.05,0,1.15,.65,2.5,'cream');dynamicBox(g,0,1.35,0,1.3,.17,2.7,'gold');dynamicBox(g,0,1.65,0,1.5,.2,3,'darkRoof');for(let s of [-1,1])for(let z of [-.8,0,.8]){dynamicBox(g,s*.6,1.12,z,.07,.7,.07,'gold');dynamicBox(g,s*.61,1.12,z+.25,.035,.45,.37,'glass');}dynamicBox(g,0,.6,1.5,.8,.12,.3,'dark');dynamicShape(g,'round',0,.75,1.43,.2,.2,.1,'bulb');}else{dynamicBox(g,0,.36,0,1,.45,1.9,color);dynamicBox(g,0,.68,-.12,.88,.35,1,'glass');dynamicBox(g,0,.87,-.14,.95,.08,1.08,color);dynamicBox(g,0,.36,1,.8,.12,.1,'cream');dynamicBox(g,0,.6,.42,.86,.05,.07,'cream');for(let s of [-1,1])dynamicBox(g,s*.32,.44,.97,.2,.16,.05,'bulb');}for(let s of [-1,1])for(let z of [-.65,.65]){let wheel=dynamicShape(g,'cylinder',s*(cable?.65:.52),.22,z,.35,.16,.35,'dark');wheel.rotation.z=PI/2;}return g;}
  const vehicles=[];
  function vehicle(curve,color,speed,phase=0,cable=false,bridge=false){const car=makeCar(color,cable);vehicles.push({car,curve,speed,phase,bridge,cable,length:curve.getLength()});return car;}
  function path(points,closed=true){return new THREE.CatmullRomCurve3(points.map(([x,z])=>new THREE.Vector3(x,0,z)),closed,'catmullrom',.1);}
  const downtownRoute=path([[-4.3,-11.3],[10.2,-11.3],[10.3,3.1],[25.2,3.2],[25.2,18.2],[10.3,18.2],[-4.3,18.3],[-4.3,3.2]]);
  for(let i=0;i<7;i++)vehicle(downtownRoute,choose(['red','yellow','cream','blue','teal']),2.3+i*.12,i/7);
  const westRoute=path([[-36.3,-11.2],[-21.8,-11.2],[-21.8,3.2],[-36.3,3.2],[-36.3,18.2],[-36.3,33.2],[-5.8,33.2],[-5.8,18.2],[-5.8,4.8],[-36.3,4.8]]);
  for(let i=0;i<4;i++)vehicle(westRoute,choose(['red','cream','mint','yellow']),2.2,i/4);
  const crookedCurve=path(crooked,false);vehicle(crookedCurve,'red',1.05,0);
  for(let i=0;i<5;i++){const p=path(i%2?[[-47,-33.3],[7,-33.3]]:[[7,-34.7],[-47,-34.7]],false);vehicle(p,choose(['cream','blue','yellow','red']),4.5,i*.2,false,true);}
  const cables=[{car:makeCar('red',true),phase:0},{car:makeCar('red',true),phase:.5}];
  // Ferries and sailboats bob independently while following spacious bay routes.
  function makeBoat(sail=false){const g=new THREE.Group();animated.add(g);dynamicShape(g,'sphere',0,.25,0,sail?1.2:2.6,.85,sail?3.4:5.5,sail?'cream':'navy');dynamicBox(g,0,.55,0,sail?.85:2.15,.3,sail?2.5:4.4,'boat');if(sail){dynamicShape(g,'cylinder',0,2.9,0,.07,5,.07,'cream');const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.Float32BufferAttribute([0,.9,.05,0,5.2,.05,0,1,2.1,0,1,-.12,0,4.8,-.12,0,1,-1.5],3));sg.computeVertexNormals();const sm=new THREE.MeshStandardMaterial({color:'#fff0ce',roughness:1,side:THREE.DoubleSide});mesh(sg,sm,g);}else{dynamicBox(g,0,1.1,-.2,1.8,.85,3.4,'cream');dynamicBox(g,0,1.6,-.3,1.9,.12,3.6,'boat');dynamicBox(g,0,1.15,1.54,1.5,.42,.04,'glass');for(let s of [-1,1])for(let z=-1.5;z<1.5;z+=.6)dynamicBox(g,s*.92,1.1,z,.04,.4,.38,'glass');dynamicBox(g,0,1.95,-.5,.4,.6,.55,'red');}
    const wakeMat=new THREE.ShaderMaterial({transparent:true,side:THREE.DoubleSide,depthWrite:false,vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 vUv;void main(){float width=(1.-vUv.y)*.5;float edge=abs(vUv.x-.5);float shape=1.-smoothstep(width-.1,width,edge);float fade=sin(vUv.y*3.14159);gl_FragColor=vec4(.86,.96,.87,shape*fade*.20);}'});const wg=new THREE.PlaneGeometry(sail?1.8:3.4,sail?4:7);const wake=mesh(wg,wakeMat,g);wake.rotation.x=-PI/2;wake.position.set(0,-.1,sail?-3.1:-5);wake.castShadow=false;return g;}
  const boats=[];
  boats.push({boat:makeBoat(),path:path([[44,22],[48,10],[46,-8],[44,-19],[40,-22],[37,-17],[37,3],[41,19]]),speed:1.5,phase:.1,sail:false});
  boats.push({boat:makeBoat(true),path:path([[20,-43],[42,-42],[48,-26],[20,-27],[14,-28]]),speed:1.2,phase:.2,sail:true});
  boats.push({boat:makeBoat(true),path:path([[34,32],[46,35],[48,21],[37,24]]),speed:1,phase:.6,sail:true});
  boats.push({boat:makeBoat(true),path:path([[-40,-43],[-15,-44],[3,-42],[-12,-27],[-30,-27]]),speed:1.1,phase:.7,sail:true});
  // Animated inhabitants are instanced by body part to keep the city inexpensive.
  const citizens=[];
  const pedestrianPaths=[path([[-39,-10],[-39,20],[-39,32],[-7,32],[-7,21]],false),path([[-3,-10],[-3,2],[9,2],[9,17],[-3,17],[-3,6]],true),path([[24,-10],[24,2],[24,18],[13,21],[8,21]],false),path([[-34,29],[-10,29],[-10,32],[-34,32]]),path([[30,-6],[38,-6],[41,-8],[30,-10]],true),path([[1.6,6],[1.6,16],[4.5,16],[4.5,6]])];
  for(let i=0;i<64;i++){const p=pedestrianPaths[i%pedestrianPaths.length];citizens.push({path:p,phase:random(),speed:.42+random()*.28,color:new THREE.Color(choose(['#d97b58','#e6c681','#668e98','#f4e5c6','#a6b590','#bf8190','#677275'])),skin:new THREE.Color(choose(['#dfac7c','#a87152','#f2cfa2'])),scale:.75+random()*.3,still:i>54});}
  const peopleParts={};const partDefs={body:[geo.box,64],head:[geo.round,64],hair:[geo.round,64],leg:[geo.box,128],arm:[geo.box,128]};
  for(const [name,[g,count]] of Object.entries(partDefs)){let material=new THREE.MeshStandardMaterial({color:name==='leg'?'#405a62':name==='hair'?'#574b3d':'#ffffff',roughness:1});const inst=new THREE.InstancedMesh(g,material,count);inst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);inst.castShadow=true;inst.frustumCulled=false;animated.add(inst);peopleParts[name]=inst;}
  citizens.forEach((p,i)=>{peopleParts.body.setColorAt(i,p.color);peopleParts.head.setColorAt(i,p.skin);peopleParts.arm.setColorAt(i*2,p.color);peopleParts.arm.setColorAt(i*2+1,p.color);});
  function part(inst,i,x,y,z,sx,sy,sz,angle=0,rx=0){dummy.position.set(x,y,z);dummy.rotation.set(rx,angle,0);dummy.scale.set(sx,sy,sz);dummy.updateMatrix();inst.setMatrixAt(i,dummy.matrix);}
  // Soft, slow-moving bay fog stays out over the water.
  const clouds=[];const cloudMat=new THREE.MeshStandardMaterial({color:'#f4f2e5',transparent:true,opacity:.34,roughness:1,depthWrite:false});
  for(let i=0;i<5;i++){let g=new THREE.Group();for(let j=0;j<5;j++){let c=mesh(geo.round,cloudMat,g);c.position.set((j-2)*2.5,Math.sin(j)*.5,Math.cos(j)*1.5);c.scale.set(6,1.5+random(),3.5);c.castShadow=false;c.receiveShadow=false;}g.position.set(-46+i*20,11+i%2*2,-41-(i%2)*4);root.add(g);clouds.push({group:g,x:g.position.x,z:g.position.z});}
  const birds=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),mats.cream,24);birds.frustumCulled=false;animated.add(birds);
  const buoyGroup=new THREE.Group();root.add(buoyGroup);for(let i=0;i<6;i++){let x=35+i*2.2,z=28-i*8;dynamicShape(buoyGroup,'cone',x,.55,z,.45,.9,.45,i%2?'red':'cream');}
  const nightLights=[];for(const [x,y,z,color] of [[3,8,12,0xffa266],[28,9,8,0xffcf8a],[-20,9,-34,0xffad80]]){let l=new THREE.PointLight(color,0,16,2);l.position.set(x,y,z);scene.add(l);nightLights.push(l);}
  let nightAmount=0,fogVisible=true;
  // Moving vehicles share primitive instances as well as geometry and materials.
  // Their invisible construction groups remain the animation rigs.
  const movingBuckets=new Map(),movingBatches=[];
  animated.traverse(obj=>{if(!obj.isMesh)return;obj.castShadow=false;if(obj.isInstancedMesh)return;const key=obj.geometry.uuid+'|'+obj.material.uuid;if(!movingBuckets.has(key))movingBuckets.set(key,[]);movingBuckets.get(key).push(obj);});
  for(const objects of movingBuckets.values()){
    if(objects.length<2)continue;
    const batch=new THREE.InstancedMesh(objects[0].geometry,objects[0].material,objects.length);
    batch.instanceMatrix.setUsage(THREE.DynamicDrawUsage);batch.frustumCulled=false;batch.receiveShadow=true;
    objects.forEach(obj=>obj.visible=false);animated.add(batch);movingBatches.push({objects,batch});
  }
  const v=new THREE.Vector3(),tangent=new THREE.Vector3();
  function update(time,dt,night){nightAmount=night;waterUniforms.uTime.value=time;waterUniforms.uNight.value=night;cloudMat.opacity=THREE.MathUtils.lerp(.31,.1,night);mats.window.emissiveIntensity=.13+night*2.1;mats.lantern.emissiveIntensity=.22+night*2.7;mats.bulb.emissiveIntensity=.4+night*3;nightLights.forEach(l=>l.intensity=night*24);
    for(const vehicle of vehicles){let {car,curve,speed,phase,bridge}=vehicle;let u=(time*speed/vehicle.length+phase)%1;curve.getPointAt(u,v);curve.getTangentAt(u,tangent);car.position.set(v.x,bridge?6.22:heightAt(v.x,v.z)+.22,v.z);car.rotation.set(0,Math.atan2(tangent.x,tangent.z),0);if(!bridge){let h1=heightAt(v.x+tangent.x*.5,v.z+tangent.z*.5),h0=heightAt(v.x-tangent.x*.5,v.z-tangent.z*.5);car.rotation.x=-Math.atan2(h1-h0,1);}}
    for(const cable of cables){let cycle=(time/55+cable.phase)%1,forward=cycle<.5,t=forward?cycle*2:2-cycle*2,z=-10+t*42,x=-5+(forward?.55:-.55),y=heightAt(x,z);cable.car.position.set(x,y+.22,z);cable.car.rotation.set(-Math.atan2(heightAt(x,z+.3)-heightAt(x,z-.3),.6)*(forward?1:-1),forward?0:PI,0);}
    for(const b of boats){let u=(time*b.speed/b.path.getLength()+b.phase)%1;b.path.getPointAt(u,v);b.path.getTangentAt(u,tangent);b.boat.position.set(v.x,.4+Math.sin(time*1.5+b.phase*6)*.09,v.z);b.boat.rotation.set(Math.sin(time+b.phase)*.015,Math.atan2(tangent.x,tangent.z),b.sail?Math.sin(time*.6+b.phase)*.06:.012*Math.sin(time));}
    citizens.forEach((p,i)=>{let u=(p.phase+(p.still?0:time*p.speed/p.path.getLength()))%1;p.path.getPointAt(u,v);p.path.getTangentAt(u,tangent);let angle=Math.atan2(tangent.x,tangent.z),scale=p.scale,x=v.x,z=v.z,y=(i%pedestrianPaths.length===4?1.18:heightAt(x,z)+.26),swing=p.still?0:Math.sin(time*6+p.phase*30)*.5;part(peopleParts.body,i,x,y+.67*scale,z,.33*scale,.45*scale,.22*scale,angle);part(peopleParts.head,i,x,y+1.02*scale,z,.28*scale,.31*scale,.28*scale);part(peopleParts.hair,i,x,y+1.14*scale,z-.01,.29*scale,.15*scale,.29*scale);for(let side of [-1,1]){let idx=i*2+(side===1?1:0),dx=Math.cos(angle)*side,dz=-Math.sin(angle)*side;part(peopleParts.leg,idx,x+dx*.09*scale,y+.25*scale,z+dz*.09*scale,.11*scale,.45*scale,.12*scale,angle,swing*side);part(peopleParts.arm,idx,x+dx*.23*scale,y+.64*scale,z+dz*.23*scale,.1*scale,.42*scale,.1*scale,angle,-swing*side);}});
    Object.values(peopleParts).forEach(inst=>inst.instanceMatrix.needsUpdate=true);
    clouds.forEach((c,i)=>{c.group.visible=fogVisible;c.group.position.x=c.x+Math.sin(time*.025+i)*7;c.group.position.z=c.z+Math.cos(time*.04+i)*2;});
    for(let i=0;i<12;i++){let a=time*.06+i*.9,x=28+Math.cos(a+i)*15,z=-10+Math.sin(a*.7+i)*24,y=15+Math.sin(a+i)*3,flap=Math.sin(time*3.5+i)*.4;for(let s of [-1,1]){dummy.position.set(x+s*.28,y+flap*.15,z);dummy.rotation.set(0,-a,s*flap);dummy.scale.set(.6,.055,.13);dummy.updateMatrix();birds.setMatrixAt(i*2+(s>0?1:0),dummy.matrix);}}birds.instanceMatrix.needsUpdate=true;
    animated.updateMatrixWorld(true);
    for(const {objects,batch} of movingBatches){objects.forEach((obj,i)=>batch.setMatrixAt(i,obj.matrixWorld));batch.instanceMatrix.needsUpdate=true;}
  }
  update(0,0,0);
  return {root,update,setFog(value){fogVisible=value;},stats:{citizens:citizens.length,vehicles:vehicles.length+2,boats:boats.length},materials:mats};
}
