import * as THREE from 'three';

export const palette = {
  ivory: 0xe7d4ac, plaster: 0xd8b88b, peach: 0xd6a17d, ochre: 0xc18a55,
  brick: 0xb26b4b, wood: 0x694f3d, darkWood: 0x473f33,
  roof: 0x455b56, roofLight: 0x668071, roofEdge: 0x344a44,
  red: 0xaf432e, coral: 0xd76643, lantern: 0xf4a148,
  road: 0x7d8175, roadLine: 0xd8c9a3, pavement: 0xcac5aa,
  stone: 0x9c9c7f, rock: 0x9e9478, soil: 0x8e775a,
  leaves: 0x57785b, paleLeaves: 0x779168, darkLeaves: 0x3f6354,
  water: 0x6caaa1, metal: 0x5b6961, glass: 0x698f8c,
};
export function random(seed = 1297) { return () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }; }
const materials = new Map();
let lightweight=false;
export function setLightweightMaterials(value){lightweight=value;}
export const emissiveMaterials = [];
export function mat(color, emissive = 0, transparent = false, opacity = 1) {
  const key = `${color}-${emissive}-${transparent}-${opacity}`;
  if (!materials.has(key)) {
    const options={color,emissive:emissive?color:0,emissiveIntensity:emissive,transparent,opacity};
    const m=lightweight?new THREE.MeshLambertMaterial(options):new THREE.MeshStandardMaterial({...options,roughness:.85,metalness:0});
    if(emissive) {m.userData.baseEmission=emissive; emissiveMaterials.push(m);}
    materials.set(key,m);
  }
  return materials.get(key);
}
const cubeGeo = new THREE.BoxGeometry(1,1,1);
const sphereGeo = new THREE.IcosahedronGeometry(1,1);
const cylinderGeo = new THREE.CylinderGeometry(1,1,1,8);
const coneGeo = new THREE.ConeGeometry(1,1,8);
const ringGeo = new THREE.TorusGeometry(1,.08,4,24);
export function mesh(parent, geometry, material, x=0,y=0,z=0, sx=1,sy=1,sz=1) {
  const m = new THREE.Mesh(geometry, material?.isMaterial ? material : mat(material));
  m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;
}
export function box(p,x,y,z,w,h,d,c,rotation=0) {const m=mesh(p,cubeGeo,c,x,y,z,w,h,d);m.rotation.y=rotation;return m;}
export function sphere(p,x,y,z,r,c,sx=1,sy=1,sz=1) {return mesh(p,sphereGeo,c,x,y,z,r*sx,r*sy,r*sz);}
export function cylinder(p,x,y,z,r,h,c) {return mesh(p,cylinderGeo,c,x,y,z,r,h,r);}
export function cone(p,x,y,z,r,h,c) {return mesh(p,coneGeo,c,x,y,z,r,h,r);}
export function ring(p,x,y,z,r,c) {const m=mesh(p,ringGeo,c,x,y,z,r,r,r);m.rotation.x=-Math.PI/2;return m;}
export function beam(p,a,b,width,color,depth=width) {
  const start = new THREE.Vector3(...a), end=new THREE.Vector3(...b),delta=end.clone().sub(start);
  const m=box(p,...start.clone().add(end).multiplyScalar(.5).toArray(),width,delta.length(),depth,color);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());return m;
}
export function pathLine(p,points,color,width=.08) {
  for(let i=0;i<points.length-1;i++) beam(p,points[i],points[i+1],width,color);
}
const roofCache=new Map();
export function roof(p,x,y,z,w,d,h=1.5,color=palette.roof) {
  const key=`${w},${d},${h}`;
  if(!roofCache.has(key)) {
    const vertices=[];
    function triangle(a,b,c){vertices.push(...a,...b,...c);}
    const ridgeA=[-w*.33,h,0],ridgeB=[w*.33,h,0];
    const layers=[{y:0,w:w*.5,d:d*.5},{y:.3,w:w*.42,d:d*.40}];
    const a=[-layers[0].w,.18,-layers[0].d],b=[layers[0].w,.18,-layers[0].d],c=[layers[0].w,.18,layers[0].d],e=[-layers[0].w,.18,layers[0].d];
    const a2=[-layers[1].w,.3,-layers[1].d],b2=[layers[1].w,.3,-layers[1].d],c2=[layers[1].w,.3,layers[1].d],e2=[-layers[1].w,.3,layers[1].d];
    const outer=[a,b,c,e],inner=[a2,b2,c2,e2];
    for(let i=0;i<4;i++){let j=(i+1)%4;triangle(outer[i],outer[j],inner[j]);triangle(outer[i],inner[j],inner[i]);}
    triangle(a2,b2,ridgeB);triangle(a2,ridgeB,ridgeA);triangle(b2,c2,ridgeB);triangle(c2,e2,ridgeA);triangle(c2,ridgeA,ridgeB);triangle(e2,a2,ridgeA);
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));g.computeVertexNormals();roofCache.set(key,g);
  }
  const material=mat(color);material.side=THREE.DoubleSide;
  mesh(p,roofCache.get(key),material,x,y,z);
  beam(p,[x-w*.33,y+h+.04,z],[x+w*.33,y+h+.04,z],.16,palette.roofEdge);
  for(const side of [-1,1]) {
    beam(p,[x-w*.5,y+.16,z+side*d*.5],[x+w*.5,y+.16,z+side*d*.5],.14,palette.roofEdge);
    // The subtly lifted corner tips give the roofs their familiar silhouette.
    for(const end of [-1,1]) beam(p,[x+end*w*.40,y+.2,z+side*d*.5],[x+end*w*.53,y+.49,z+side*d*.52],.13,palette.roofEdge);
    const tiles=Math.floor(w/.45);
    for(let i=1;i<tiles;i++) {
      const xx=x-w*.42+i*(w*.84/tiles);
      beam(p,[xx,y+.34,z+side*d*.4],[xx,y+h*.93,z+side*.12],.045,palette.roofLight);
    }
  }
}
export function polygon(p, points, bottom, height, color, bevel=0) {
  const shape=new THREE.Shape();points.forEach(([x,z],i)=>i?shape.lineTo(x,-z):shape.moveTo(x,-z));shape.closePath();
  const g=new THREE.ExtrudeGeometry(shape,{depth:height,bevelEnabled:bevel>0,bevelSegments:1,steps:1,bevelSize:bevel,bevelThickness:bevel});g.rotateX(-Math.PI/2);
  return mesh(p,g,color,0,bottom,0);
}
export function roundedSlab(p,w,d,bottom,height,radius,color) {
  const points=[];
  for(const [cx,cz,start] of [[w/2-radius,d/2-radius,0],[-w/2+radius,d/2-radius,90],[-w/2+radius,-d/2+radius,180],[w/2-radius,-d/2+radius,270]]) {
    for(let i=0;i<=5;i++){const t=(start+i*18)*Math.PI/180;points.push([cx+Math.cos(t)*radius,cz+Math.sin(t)*radius]);}
  }
  return polygon(p,points,bottom,height,color,.12);
}
export function textSign(p,text,x,y,z,w,h,{background='#663e2f',color='#efd5a1',fontSize=80,rotation=0,vertical=false}={}) {
  const canvas=document.createElement('canvas');canvas.width=vertical?160:Math.max(256,text.length*100);canvas.height=vertical?text.length*100:160;
  const ctx=canvas.getContext('2d');ctx.fillStyle=background;ctx.fillRect(0,0,canvas.width,canvas.height);ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`bold ${fontSize}px "Miniature Chinese", "Noto Serif CJK SC", "Songti SC", "Microsoft YaHei", sans-serif`;
  if(vertical) Array.from(text).forEach((ch,i)=>ctx.fillText(ch,canvas.width/2,50+i*100));else ctx.fillText(text,canvas.width/2,canvas.height/2);
  const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=4;
  const material=new THREE.MeshStandardMaterial({map:texture,roughness:1,emissive:color,emissiveMap:texture,emissiveIntensity:.15});
  emissiveMaterials.push(material);material.userData.baseEmission=.15;
  const m=mesh(p,new THREE.PlaneGeometry(w,h),material,x,y,z);m.rotation.y=rotation;return m;
}
export function optimizeStatic(group) {
  group.updateMatrixWorld(true);
  const batches=new Map();const originals=[];
  group.traverse(obj=>{if(obj.isMesh&&!obj.userData.keep){const key=`${obj.geometry.uuid}:${obj.material.uuid}`;if(!batches.has(key))batches.set(key,[]);batches.get(key).push(obj);}});
  for(const meshes of batches.values()) {
    if(meshes.length<3)continue;
    const instanced=new THREE.InstancedMesh(meshes[0].geometry,meshes[0].material,meshes.length);instanced.castShadow=true;instanced.receiveShadow=true;
    meshes.forEach((obj,i)=>{instanced.setMatrixAt(i,obj.matrixWorld);originals.push(obj);});instanced.instanceMatrix.needsUpdate=true;instanced.computeBoundingSphere();group.add(instanced);
  }
  for(const obj of originals)obj.removeFromParent();
}

// Preserve independently animated transforms while drawing the crowd in a few GPU batches.
export function batchAnimated(root, scene) {
  const sources=[];root.updateMatrixWorld(true);
  root.traverse(obj=>{if(obj.isMesh)sources.push(obj);});
  const groups=new Map();
  for(const obj of sources){const key=`${obj.geometry.uuid}:${obj.material.uuid}:${obj.castShadow}`;if(!groups.has(key))groups.set(key,[]);groups.get(key).push(obj);obj.visible=false;}
  const batches=[];
  for(const objects of groups.values()){
    const batch=new THREE.InstancedMesh(objects[0].geometry,objects[0].material,objects.length);
    batch.instanceMatrix.setUsage(THREE.DynamicDrawUsage);batch.castShadow=objects[0].castShadow;batch.receiveShadow=true;batch.frustumCulled=false;scene.add(batch);batches.push({batch,objects});
  }
  return ()=>{root.updateMatrixWorld(true);for(const {batch,objects} of batches){for(let i=0;i<objects.length;i++)batch.setMatrixAt(i,objects[i].matrixWorld);batch.instanceMatrix.needsUpdate=true;}};
}
