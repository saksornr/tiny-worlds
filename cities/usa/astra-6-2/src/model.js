import * as T from 'three';

export const PI = Math.PI;
export const TAU = PI * 2;
let seed = 825109;
export function random() {
  seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
  return seed / 4294967296;
}
export function range(a, b) { return a + random() * (b - a); }
export function choose(items) { return items[Math.floor(random() * items.length)]; }
const vector = new T.Vector3(), quaternion = new T.Quaternion(), euler = new T.Euler();
const unitY = new T.Vector3(0, 1, 0);
const scale = new T.Vector3(), tempMatrix = new T.Matrix4();
function transform(x, y, z, w, h, d, rx = 0, ry = 0, rz = 0) {
  quaternion.setFromEuler(euler.set(rx, ry, rz, 'YXZ'));
  return new T.Matrix4().compose(vector.set(x, y, z), quaternion, scale.set(w, h, d));
}
function triangularPrism() {
  const shape = new T.Shape();
  shape.moveTo(-.5, 0); shape.lineTo(.5, 0); shape.lineTo(0, 1); shape.closePath();
  const geo = new T.ExtrudeGeometry(shape, {depth:1,bevelEnabled:false});
  geo.translate(0,0,-.5);
  return geo;
}
function archShape() {
  const shape = new T.Shape();
  shape.moveTo(-.5,0); shape.lineTo(.5,0); shape.lineTo(.5,.70);
  shape.absellipse(0,.70,.5,.30,0,PI,false,0); shape.closePath();
  return new T.ExtrudeGeometry(shape,{depth:1,bevelEnabled:false,curveSegments:8}).translate(0,0,-.5);
}
const geos = {
  box:new T.BoxGeometry(1,1,1), cyl:new T.CylinderGeometry(.5,.5,1,12),
  round:new T.CylinderGeometry(.5,.5,1,32), oct:new T.CylinderGeometry(.5,.5,1,8),
  cone:new T.ConeGeometry(.5,1,8), pyramid:new T.ConeGeometry(.7071,1,4).rotateY(PI/4),
  taper:new T.CylinderGeometry(.32,.50,1,4).rotateY(PI/4).scale(1.414,1,1.414),
  ball:new T.IcosahedronGeometry(.5,1), tuft:new T.IcosahedronGeometry(.5,0),
  sphere:new T.SphereGeometry(.5,12,8), roof:triangularPrism(), arch:archShape(),
  torus:new T.TorusGeometry(.43,.07,4,16),
  ring:new T.TorusGeometry(.477,.023,5,24)
};
const matte = new T.MeshStandardMaterial({color:0xffffff,roughness:.92,flatShading:true});
const lit = new T.MeshBasicMaterial({color:0xffffff});
export class Model {
  constructor(scene) {
    this.scene=scene; this.bins=new Map(); this.anchor=null; this.space=new T.Matrix4();
    this.motion=new T.Group(); scene.add(this.motion); this.updaters=[];
    this.glowTiles=[]; this.labels=new Map(); this.lanterns=[];
  }
  at(x,y,z,angle,fn) {
    const old=this.space;
    this.space=old.clone().multiply(transform(x,y,z,1,1,1,0,angle,0));
    fn(); this.space=old;
  }
  node(parent=this.motion) { const n=new T.Object3D(); parent.add(n); return n; }
  bind(node,fn) {
    const old=this.anchor, space=this.space;
    this.anchor=node; this.space=new T.Matrix4(); fn(); this.anchor=old; this.space=space;
  }
  part(kind,color,x,y,z,w,h,d,rx=0,ry=0,rz=0,glow=false) {
    this.add(kind,color,transform(x,y,z,w,h,d,rx,ry,rz),glow);
  }
  add(kind,color,local,glow=false) {
    const key=kind+(this.anchor?' moving':'')+(glow?' glow':'');
    if(!this.bins.has(key)) this.bins.set(key,{geo:geos[kind],glow,parts:[]});
    this.bins.get(key).parts.push({color,node:this.anchor,m:this.space.clone().multiply(local)});
  }
  box(c,x,y,z,w,h,d,rx=0,ry=0,rz=0) {this.part('box',c,x,y,z,w,h,d,rx,ry,rz);}
  cyl(c,x,y,z,w,h,d=w) {this.part('cyl',c,x,y,z,w,h,d);}
  ball(c,x,y,z,w,h=w,d=w) {this.part('ball',c,x,y,z,w,h,d);}
  beam(c,a,b,width,depth=width,round=false) {
    const dir=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]);
    const length=dir.length();
    quaternion.setFromUnitVectors(unitY,dir.normalize());
    const m=new T.Matrix4().compose(vector.set((a[0]+b[0])*.5,(a[1]+b[1])*.5,(a[2]+b[2])*.5),quaternion,scale.set(width,length,depth));
    this.add(round?'cyl':'box',c,m);
  }
  window(c,x,y,z,w,h,d) {this.part('box',c,x,y,z,w,h,d,0,0,0,true);}
  sign(text,x,y,z,w,h,background,ink,angle=0) {
    const key=[text,background,ink,w/h].join('|');
    if(!this.labels.has(key)) {
      const canvas=document.createElement('canvas'); canvas.width=512;canvas.height=Math.max(48,Math.round(512*h/w));
      const ctx=canvas.getContext('2d'),height=canvas.height;
      ctx.fillStyle=background;ctx.fillRect(0,0,512,height);
      ctx.strokeStyle=ink;ctx.lineWidth=2;ctx.strokeRect(5,5,502,height-10);
      ctx.font='bold '+Math.round(height*.64)+'px Georgia';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=ink;
      ctx.fillText(text,256,height*.53,486);
      const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4;
      this.labels.set(key,new T.MeshStandardMaterial({map:texture,roughness:.95}));
    }
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),this.labels.get(key));
    mesh.matrix.copy(this.space).multiply(transform(x,y,z,1,1,1,0,angle));mesh.matrix.decompose(mesh.position,mesh.quaternion,mesh.scale);
    (this.anchor||this.scene).add(mesh);
  }
  finish() {
    this.motion.updateMatrixWorld(true);
    if(this.lanterns.length){
      const canvas=document.createElement('canvas');canvas.width=canvas.height=64;
      const c=canvas.getContext('2d'),g=c.createRadialGradient(32,32,0,32,32,32);
      g.addColorStop(0,'rgba(255,238,184,.94)');g.addColorStop(.17,'rgba(255,215,136,.69)');
      g.addColorStop(.42,'rgba(255,181,94,.23)');g.addColorStop(1,'rgba(255,171,81,0)');
      c.fillStyle=g;c.fillRect(0,0,64,64);
      const material=new T.SpriteMaterial({map:new T.CanvasTexture(canvas),transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false});
      this.halos=new T.Group();
      for(const [x,y,z] of this.lanterns){const s=new T.Sprite(material);s.position.set(x,y,z);s.scale.set(1.22,1.22,1);this.halos.add(s);}
      this.scene.add(this.halos);this.halos.visible=false;
    }
    const color=new T.Color();
    for(const {geo,glow,parts} of this.bins.values()) {
      const mesh=new T.InstancedMesh(geo,glow?lit:matte,parts.length);
      mesh.castShadow=!glow;mesh.receiveShadow=!glow;
      for(let i=0;i<parts.length;i++){
        const p=parts[i];
        mesh.setMatrixAt(i,p.node?tempMatrix.multiplyMatrices(p.node.matrixWorld,p.m):p.m);
        mesh.setColorAt(i,color.set(p.color));
      }
      if(parts[0].node){
        mesh.frustumCulled=false;
        mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
        this.updaters.push({mesh,parts});
      }
      if(glow) this.glowTiles.push({mesh,parts});
      this.scene.add(mesh);
    }
  }
  update() {
    this.motion.updateMatrixWorld(true);
    for(const {mesh,parts} of this.updaters) {
      for(let i=0;i<parts.length;i++) mesh.setMatrixAt(i,tempMatrix.multiplyMatrices(parts[i].node.matrixWorld,parts[i].m));
      mesh.instanceMatrix.needsUpdate=true;
    }
  }
  changeWindows(night) {
    if(this.halos)this.halos.visible=night;
    const c=new T.Color();
    for(const {mesh,parts} of this.glowTiles) {
      for(let i=0;i<parts.length;i++){
        c.set(night && i%7!==0 ? ['#ffc06e','#ffd99c','#f1a15e'][i%3]:parts[i].color);
        mesh.setColorAt(i,c);
      }
      mesh.instanceColor.needsUpdate=true;
    }
  }
}
