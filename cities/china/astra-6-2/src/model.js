// Shared modeling tools. The individual clay, timber and stone pieces are batched
// after construction so the renderer can draw an entire neighborhood at once.
import * as T from 'three';
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
export { T };
export const staticRoot = new T.Group();
export const livingRoot = new T.Group();
export const TAU = Math.PI * 2;
let seed = 429187;
export function rand(a = 0, b = 1) {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return a + (b-a) * seed/4294967296;
}
export const pick = array => array[Math.floor(rand(0,array.length))];
const primitive = {
  box: new T.BoxGeometry(),
  ball: new T.SphereGeometry(1, 10, 7),
  rock: new T.IcosahedronGeometry(1, 0),
  soft: new T.IcosahedronGeometry(1, 1)
};
// Subdivided foliage shares the same normal on either side of each edge.
// Indexing those vertices keeps the canopy inexpensive on integrated GPUs.
primitive.soft.deleteAttribute('uv');
primitive.soft=mergeVertices(primitive.soft);
primitive.leaf=geom([0,-1,0,1,.10,0,0,1,0,-1,.10,0,0,.15,.49],[0,1,4,1,2,4,2,3,4,3,0,4]);
const cylinders = new Map();
const matte = new T.MeshStandardMaterial({vertexColors:true,roughness:.94,side:T.DoubleSide});
export const lit = new T.MeshStandardMaterial({vertexColors:true,roughness:.8,emissive:0xffb242,emissiveIntensity:0,side:T.DoubleSide});
const draft = new T.MeshBasicMaterial();
export function group(parent = staticRoot, x=0,y=0,z=0) {
  const o = new T.Group(); o.position.set(x,y,z); parent.add(o); return o;
}
export function piece(p,geo,color,x=0,y=0,z=0,sx=1,sy=1,sz=1,glow=false){
  const o=new T.Mesh(geo,draft); o.position.set(x,y,z);o.scale.set(sx,sy,sz);
  o.userData.tint=color; o.userData.glow=glow; p.add(o); return o;
}
export function box(p,x,y,z,w,h,d,c,glow=false){return piece(p,primitive.box,c,x,y,z,w,h,d,glow);}
export function oval(p,x,y,z,rx,ry,rz,c,style='ball',glow=false){return piece(p,primitive[style],c,x,y,z,rx,ry,rz,glow);}
export function cyl(p,x,y,z,rTop,rBottom,h,c,n=10,glow=false){
  const ratio=rTop/(rBottom||1), key=n+':'+ratio.toFixed(3);
  if(!cylinders.has(key))cylinders.set(key,new T.CylinderGeometry(ratio,1,1,n));
  return piece(p,cylinders.get(key),c,x,y,z,rBottom,h,rBottom,glow);
}
const up=new T.Vector3(0,1,0);
export function rod(p,a,b,r,c,n=6,r2=r){
  const delta=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]);
  const o=cyl(p,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,r2,r,delta.length(),c,n);
  o.quaternion.setFromUnitVectors(up,delta.normalize());return o;
}
export function geom(vertices,indices){
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  g.setIndex(indices);g.computeVertexNormals();return g;
}
export function panel(p,vertices,indices,c){return piece(p,geom(vertices,indices),c);}
export function slab(p,outline,y0,y1,c,bevel=0){
  const s=new T.Shape();outline.forEach(([x,z],i)=>i?s.lineTo(x,-z):s.moveTo(x,-z));s.closePath();
  const depth=y1-y0-2*bevel;
  const geo=new T.ExtrudeGeometry(s,{depth:Math.max(.001,depth),steps:1,bevelEnabled:bevel>0,bevelThickness:bevel,bevelSize:bevel,bevelSegments:2});
  geo.rotateX(-Math.PI/2);return piece(p,geo,c,0,y0+bevel,0);
}
export function batch(root) {
  root.updateWorldMatrix(true,true);
  const inverse=root.matrixWorld.clone().invert(), m=new T.Matrix4(), n=new T.Matrix3(), v=new T.Vector3(), color=new T.Color();
  const bins=new Map();
  root.traverse(o=>{
    if(!o.isMesh || o.userData.tint===undefined) return;
    const mat=o.userData.glow?lit:matte;
    if(!bins.has(mat))bins.set(mat,{p:[],n:[],c:[],i:[]});
    const b=bins.get(mat),g=o.geometry,pos=g.attributes.position,normal=g.attributes.normal,offset=b.p.length/3;
    m.multiplyMatrices(inverse,o.matrixWorld);n.getNormalMatrix(m);color.set(o.userData.tint);
    for(let j=0;j<pos.count;j++){
      v.fromBufferAttribute(pos,j).applyMatrix4(m); b.p.push(v.x,v.y,v.z);
      v.fromBufferAttribute(normal,j).applyMatrix3(n).normalize();b.n.push(v.x,v.y,v.z);
      b.c.push(color.r,color.g,color.b);
    }
    if(g.index){for(let j=0;j<g.index.count;j++)b.i.push(offset+g.index.getX(j));}
    else {for(let j=0;j<pos.count;j++)b.i.push(offset+j);}
  });
  root.clear();
  for(const [material,b] of bins){
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(b.p,3));
    geo.setAttribute('normal',new T.Float32BufferAttribute(b.n,3));geo.setAttribute('color',new T.Float32BufferAttribute(b.c,3));
    geo.setIndex(b.i);geo.computeBoundingSphere();
    const result=new T.Mesh(geo,material); result.castShadow=result.receiveShadow=true;root.add(result);
  }
  return root;
}
export const labels=[];
export function inscription(parent,word,x,y,z,w,h,back='#604437',ink='#fbe4af',rotation=0){
  labels.push({parent,word,x,y,z,w,h,back,ink,rotation});
}
export async function makeLabels(scene){
  await document.fonts.load('500 50px "Atlas Han"',labels.map(l=>l.word).join(''));
  const cache=new Map();
  for(const l of labels){
    // The parent transforms were saved before batching removed the individual pieces.
    const k=[l.word,l.back,l.ink].join('|');
    if(!cache.has(k)){
      const canvas=document.createElement('canvas');canvas.width=256;canvas.height=96;
      const c=canvas.getContext('2d');c.fillStyle=l.back;c.fillRect(0,0,256,96);c.strokeStyle=l.ink;c.lineWidth=3;c.strokeRect(5,5,246,86);
      c.fillStyle=l.ink;c.font='500 66px "Atlas Han",serif';c.textAlign='center';c.textBaseline='middle';c.fillText(l.word,128,49,225);
      const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
      cache.set(k,new T.MeshBasicMaterial({map:tex}));
    }
    const o=new T.Mesh(new T.PlaneGeometry(l.w,l.h),cache.get(k));o.position.set(l.x,l.y,l.z);o.rotation.y=l.rotation;o.updateMatrix();
    o.applyMatrix4(l.parent.matrixWorld);scene.add(o);
  }
  labels.length=0;
}
