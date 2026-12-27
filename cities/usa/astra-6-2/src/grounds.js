import * as T from 'three';
import {PI, TAU, range, choose, random} from './model.js';
import {fence} from './architecture.js';

const iron='#34483c';
const lawn='#8d9b57';
const bank=[[-32,11.45],[-26,11.00],[-16,10.1],[-5,9.31],[6,9.42],[17,9.88],[27,10.65],[32,11.37]];
function slab(scene,points,top,depth,color,bevel=.0) {
  const path=new T.Shape();
  points.forEach(([x,z],i)=>i?path.lineTo(x,-z):path.moveTo(x,-z));
  path.closePath();
  const geo=new T.ExtrudeGeometry(path,{depth,bevelEnabled:bevel>0,bevelSegments:1,steps:1,bevelSize:bevel,bevelThickness:bevel});
  geo.rotateX(-PI/2);geo.translate(0,top-depth,0);
  const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({color,flatShading:true,roughness:.95}));
  mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh);return mesh;
}
function chamfer(x,z,r) {
  return [[-x+r,-z],[x-r,-z],[x,-z+r],[x,z-r],[x-r,z],[-x+r,z],[-x,z-r],[-x,-z+r]];
}
let waterUniforms;
function water(scene,m) {
  const lip=[...bank,[32,27.15],[30.75,28.4],[-30.75,28.4],[-32,27.15]];
  slab(scene,lip,-.46,1.32,'#386b64',.045);
  const shape=new T.Shape();
  lip.forEach(([x,z],i)=>i?shape.lineTo(x,-z):shape.moveTo(x,-z));shape.closePath();
  const geo=new T.ShapeGeometry(shape).rotateX(-PI/2);
  const uniforms={
    time:{value:0}, base:{value:new T.Color('#4a8b82')},light:{value:new T.Color('#94ba9b')},
    dark:{value:new T.Color('#376e66')},night:{value:0}
  };
  const surface=new T.Mesh(geo,new T.ShaderMaterial({uniforms,vertexShader:`
    varying vec2 v;
    void main(){v=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}
  `,fragmentShader:`
    varying vec2 v;
    uniform float time,night;uniform vec3 base,light,dark;
    float hash(vec2 p){return fract(sin(dot(p,vec2(19.61,73.14)))*43758.5453);}
    float noise(vec2 p){vec2 ip=floor(p);vec2 f=fract(p);f=f*f*(3.0-2.0*f);
      return mix(mix(hash(ip),hash(ip+vec2(1,0)),f.x),mix(hash(ip+vec2(0,1)),hash(ip+1.0),f.x),f.y);}
    void main(){
      vec2 p=v+vec2(time*.16,0.);
      float ripple=noise(p*vec2(.19,1.9));
      float broad=noise(p*vec2(.052,.21))*.55+.18;
      float wave=sin(v.y*6.8+noise(p*vec2(.2,1.8))*6.5+time*.65);
      float glint=smoothstep(.90,.999,wave)*smoothstep(.51,.81,ripple);
      vec3 col=mix(dark,base,broad+.25*ripple);
      col=mix(col,light,glint*.48+.062*ripple);
      gl_FragColor=vec4(col,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
  `}));
  surface.position.y=-.410;scene.add(surface);waterUniforms=uniforms;
  const shadows=new T.Mesh(geo,new T.ShadowMaterial({opacity:.30,depthWrite:false}));
  shadows.position.y=-.402;shadows.receiveShadow=true;scene.add(shadows);
  for(let i=0;i<140;i++){
    const x=range(-31,31),z=range(11.7,27.6),l=range(.23,1.53);
    m.box(choose(['#76a198','#689b91','#96b6a0']),x,-.397,z,l,.012,range(.028,.056),0,range(-.12,.12));
  }
}
export function updateWater(t){if(waterUniforms)waterUniforms.time.value=t;}
export function shadeWater(mood) {
  const cols=mood==='night'?['#23525b','#79a09b','#163b42']:mood==='sunset'?['#73988a','#e4b18a','#416f68']:['#719b8c','#ccd0a8','#416f67'];
  ['base','light','dark'].forEach((v,i)=>waterUniforms[v].value.set(cols[i]));
}
export function bench(m,x,z,angle=0){
  m.at(x,.03,z,angle,()=>{
    for(const xx of [-.52,.52]){m.box(iron,xx,.20,0,.10,.38,.55);m.box(iron,xx,.54,-.21,.08,.70,.09);}
    for(let j=0;j<3;j++)m.box('#b9955c',0,.43,-.17+j*.17,1.42,.09,.14);
    for(let j=0;j<2;j++)m.box('#aa834e',0,.67+j*.17,-.23,1.43,.12,.09);
  });
}
function lamp(m,x,z,double=false) {
  m.cyl('#495043',x,.16,z,.32,.33);m.cyl(iron,x,1.10,z,.11,1.9);
  m.cyl('#6c684a',x,1.8,z,.16,.085);
  if(double)m.box(iron,x,1.99,z,.83,.08,.10);
  for(const s of double?[-.39,.39]:[0]){
    m.part('taper',iron,x+s,2.11,z,.17,.31,.17);
    m.window('#ffe2a2',x+s,2.31,z,.23,.35,.23);
    m.part('pyramid',iron,x+s,2.59,z,.40,.26,.40);
    m.lanterns.push([x+s,2.32,z]);
    m.cyl(iron,x+s,2.75,z,.046,.13);
  }
}
const greens=['#668450','#78935e','#839958','#73894d','#91a067','#758b59','#677e54'];
function tree(m,x,z,s=1,oak=false) {
  const base=choose(greens),bark=choose(['#766144','#66583d','#827054']);
  m.cyl(bark,x,1.14*s,z,.30*s,2.28*s);
  m.part('cone',bark,x,.30*s,z,.62*s,.6*s,.62*s);
  for(let j=0;j<5;j++){
    const a=j*TAU/5+range(-.4,.4),r=range(.47,.97)*s*(oak?1.3:1),bx=x+Math.cos(a)*r,bz=z+Math.sin(a)*r;
    const yy=range(2.34,3.0)*s;
    m.beam(bark,[x,1.15*s,z],[bx,yy,bz],.16*s,.16*s,true);
    m.ball(j%2?base:choose(greens),bx,yy+.29*s,bz,range(1.51,2.23)*s,range(1.19,1.85)*s,range(1.65,2.2)*s);
    if(oak)for(let k=0;k<2;k++){
      const mx=bx+range(-.49,.49)*s,mz=bz+range(-.44,.44)*s;
      m.part('tuft','#9b9f79',mx,yy-.55*s,mz,.17*s,range(.44,.97)*s,.20*s);
    }
  }
  m.ball(base,x,3.27*s,z,2.1*s,1.62*s,2*s);
}
function palm(m,x,z,h) {
  m.beam('#867455',[x,0,z],[x+.15,h,z],.20,.19,true);
  for(let j=0;j<9;j++){
    const a=j*TAU/9+range(-.22,.22),dx=Math.sin(a),dz=Math.cos(a),r=range(1.25,1.68);
    m.beam('#57764a',[x+.15,h,z],[x+.15+dx*r*.58,h+.32,z+dz*r*.58],.09,.09);
    for(let k=1;k<=6;k++){
      const t=k/6,px=x+.15+dx*r*t,pz=z+dz*r*t,py=h+Math.sin(t*PI)*.30-t*t*.25;
      m.part('tuft',k%2?'#718b4e':'#567443',px,py,pz,.34*(1-t*.8),.16,r*.47,.12+t*.38,a);
    }
  }
}
function statue(m) {
  const c='#566d5f',dark='#485c50';
  m.part('round','#c3b495',0,.12,-.40,3.4,.22,3.4);
  m.box('#a8997a',0,.37,-.40,1.91,.32,1.22);
  m.part('taper','#b7a886',0,1.12,-.40,1.73,1.20,1.04);
  m.box('#d3c6a5',0,1.79,-.40,1.90,.23,1.18);
  m.at(0,1.9,-.4,.40,()=>{
    m.ball(c,0,.78,0,1.25,.50,.43);
    m.beam(c,[.36,.80,0],[.54,1.37,0],.31,.30);
    m.ball(c,.65,1.34,0,.42,.28,.24);
    for(const zz of [-.1,.1])m.part('cone',dark,.55,1.54,zz,.10,.21,.08);
    for(const zz of [-.16,.16]){
      m.beam(dark,[-.43,.69,zz],[-.66,.04,zz],.11);
      m.beam(c,[.32,.69,zz],[.57,.62+zz,zz],.13);
      m.beam(dark,[.57,.62+zz,zz],[.42,.34+zz,zz],.105);
    }
    m.beam(dark,[-.47,.86,0],[-.71,.42,0],.17);
    m.ball(dark,-.74,.36,0,.21,.47,.15);
    m.ball(c,-.01,1.25,0,.26,.53,.27);
    m.ball(c,.015,1.62,0,.22);
    m.cyl(dark,.015,1.72,0,.32,.055);
    m.beam(c,[.05,1.39,.09],[.31,1.58,.16],.09);
    m.beam(c,[-.03,1.1,.13],[-.08,.77,.22],.13);
  });
}
function park(scene,m){
  m.box('#d1bb92',0,.075,-.44,20.42,.15,10.66);
  // Four distinct lawns let the diagonals and central walk read from above.
  const beds=[
    [[-9.49,-4.96],[-1.13,-4.96],[-1.13,-2.02],[-2.08,-1.59]],
    [[1.13,-4.96],[9.49,-4.96],[2.08,-1.59],[1.13,-2.02]],
    [[-9.51,4.04],[-2.11,.81],[-1.1,1.28],[-1.1,4.04]],
    [[1.1,4.04],[1.1,1.28],[2.11,.81],[9.51,4.04]],
    [[-9.47,-3.99],[-2.65,-.78],[-2.65,-.14],[-9.47,3.03]],
    [[9.47,-3.99],[9.47,3.03],[2.65,-.14],[2.65,-.78]]
  ];
  for(const bed of beds) slab(scene,bed,.245,.1,lawn,.06);
  for(const s of [-1,1]){
    for(const z of [-5.72,4.82]){
      fence(m,s*.95,z,s*10.18,z,.17,.83,true);
      m.box('#cab897',s*10.18,.31,z,.40,.55,.40);
      m.box('#d8c5a4',s*.96,.39,z,.38,.66,.38);
    }
    fence(m,s*10.19,-5.72,s*10.19,4.82,.17,.83,true);
    tree(m,s*7.88,-3.46,1.05,true);tree(m,s*8.00,2.43,.93,true);
    for(const z of [-4.23,3.36]) {
      for(let i=0;i<5;i++)m.ball('#6a874e',s*(2.52+i*.49),.44,z,.73,.41,.53);
      for(let i=0;i<8;i++)m.ball(choose(['#da9b75','#d9b376','#c27b74']),s*(2.46+i*.30),.62,z,.16,.14,.16);
    }
    bench(m,s*3.75,-1.62,s*.36);bench(m,s*3.75,.55,PI-s*.36);
    lamp(m,s*1.62,4.68);lamp(m,s*1.62,-5.61);
  }
  statue(m);
}
function umbrella(m,x,z,colors,r=1.0){
  m.cyl('#8a7455',x,.85,z,.075,1.7);
  for(let i=0;i<8;i++){
    const a=i*PI/4,b=(i+1)*PI/4;
    const pts=[x,2.07,z,x+Math.cos(b)*r,1.61,z+Math.sin(b)*r,x+Math.cos(a)*r,1.61,z+Math.sin(a)*r];
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.computeVertexNormals();
    const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({color:colors[i%2],side:T.DoubleSide,roughness:.9}));
    mesh.castShadow=true;m.scene.add(mesh);
  }
  m.part('round','#b89766',x,.64,z,.8,.12,.8);
  for(let i=0;i<3;i++){const a=i*TAU/3;m.cyl('#78654c',x+.69*Math.cos(a),.24,z+.69*Math.sin(a),.38,.40);}
}
function market(m){
  for(let j=0;j<3;j++){
    const x=20.2+j*3.70,z=2.25;
    m.box('#aa8054',x,.64,z,2.66,1.02,1.43);
    m.box('#d6b27a',x,1.19,z,2.87,.12,1.63);
    for(const sx of [-1,1])for(const sz of [-1,1])m.box('#877055',x+sx*1.27,1.48,z+sz*.65,.083,2.75,.083);
    for(let k=0;k<8;k++){
      const c=k%2?'#eee0bc':['#578274','#bf795e','#bc9b48'][j];
      m.part('roof',c,x+(k-3.5)*.395,2.57,z,1.98,.46,.399,0,PI/2);
      m.box(c,x+(k-3.5)*.395,2.47,z+1.0,.398,.27,.09);
    }
    for(let k=-1;k<=1;k++){
      m.box('#957044',x+k*.74,1.30,z+.36,.62,.20,.48);
      for(let l=0;l<5;l++)m.ball(['#d78842','#acbd66','#bc6050'][(j+k+4)%3],x+k*.74+range(-.22,.22),1.45,z+.36+range(-.12,.12),.17);
    }
  }
  m.sign('FRENCH MARKET',25.76,2.37,3.34,2.91,.40,'#365246','#ffe2a9');
  umbrella(m,24.12,-.62,['#577e65','#e8dcb5'],.94);umbrella(m,28.46,-.50,['#4e7562','#e3d6ad'],.96);
}
export function makeGround(scene,m) {
  const base=chamfer(32,25.70,1.25).map(([x,z])=>[x,z+2.70]);
  slab(scene,base,-1.80,.40,'#544c3d',.17);
  slab(scene,base,-1.74,.105,'#b39c6a',.10);
  const land=[[-30.75,-23],[30.75,-23],[32,-21.75],...bank.slice().reverse(),[-32,-21.75]];
  slab(scene,land,.0,1.72,'#b58d65',.05);
  slab(scene,land,.04,.18,'#c1ab83',.04);
  water(scene,m);
  m.box('#b9aa8c',0,.065,-16.0,63.4,.045,12.3);
  const road='#92958a',edge='#e0cfa9';
  for(const [z,width] of [[-15.18,1.68],[-7.15,1.70],[5.96,1.72]]){
    m.box(edge,0,.080,z,63.71,.055,width+.28);
    m.box(road,0,.116,z,63.70,.035,width);
  }
  for(const x of [-23.45,-11.05,11.05,23.45]){m.box(edge,x,.086,-4.40,1.54,.05,20.1);m.box(road,x,.121,-4.40,1.32,.038,20.1);}
  for(const x of [-11.05,11.05,-23.45,23.45])for(const z of [-7.15,5.96])for(let j=-2;j<=2;j++)
    m.box('#d6cfb5',x+j*.27,.154,z+(z>0?-.60:.60),.13,.020,.50);
  park(scene,m);market(m);
  // The waterfront track and timber promenade follow the levee.
  for(const zz of [7.57,8.13])m.box('#686c60',0,.178,zz,63.28,.075,.074);
  for(let x=-31.45;x<=31.5;x+=.52)m.box('#a9916e',x,.124,7.85,.145,.076,.92);
  for(const x of [-31,-20,-9,2,13,24,31]){
    m.cyl(iron,x,1.97,8.52,.108,3.89);
    m.box(iron,x,3.89,8.06,.07,.07,1.07);
    if(x!==31){const end=Math.min(x+11,31);m.beam('#626859',[x,3.93,7.7],[(x+end)*.5,3.74,7.7],.035);m.beam('#626859',[(x+end)*.5,3.74,7.7],[end,3.93,7.7],.035);}
  }
  for(let i=0;i<bank.length-1;i++){
    const a=bank[i],b=bank[i+1];
    m.beam('#d6bc91',[a[0],.11,a[1]],[b[0],.11,b[1]],.23,.26);
    const n=Math.round((b[0]-a[0])/.86);
    for(let j=0;j<n;j++){const f=j/n;m.box('#967c5e',a[0]*(1-f)+b[0]*f,-.20,a[1]*(1-f)+b[1]*f+.01,.041,.47,.06);}
  }
  const dockX=12.3,dz=10.93,dl=13.5;
  for(let i=0;i<48;i++)m.box(i%3?'#a88c68':'#b39772',dockX+(i/47-.5)*dl,.045,dz,.276,.17,2.58);
  m.box('#7c684e',dockX,-.07,dz+1.30,dl+.37,.24,.15);
  for(let i=0;i<7;i++){
    const x=dockX+(i/6-.5)*dl;
    m.cyl('#77674e',x,-.09,dz+1.24,.24,1.22);
    m.cyl('#c6b48d',x,.53,dz+1.24,.26,.08);
  }
  for(const x of [-27,-19,-9,2,22,30]){bench(m,x,8.97,PI);lamp(m,x+1.57,8.98,true);}
  for(const s of [-1,1])for(const z of [-12.50,-4.4,1.4])lamp(m,s*11.95,z);
  for(const [x,z,s,oak] of [[-30.6,3.4,.84,true],[-30.7,-12,1,true],[30.64,-8.1,.91,true],[17.65,2.4,.81,false],[30,-15,.92,false],[-2,-21.50,.86,false],[12.6,-21.2,.99,true],[-15.4,-21.2,.99,false],[-25.3,-21.3,.82,false],[22.9,-21,.83,true],[-30.1,-20,.94,false],[-17.15,-3.18,.67,false],[17.1,-4.5,.72,false]]){
    tree(m,x,z,s,oak);
  }
  for(const [x,z,h] of [[-25.5,4.70,3.28],[-17,4.57,3.20],[18,4.69,3.45],[29.7,4.84,3.28]])palm(m,x,z,h);
  for(const x of [-28.5,-15.3,16.2,26.6]){
    m.box('#7d8c75',x,.51,4.92,.49,.97,.48);m.box('#4a6559',x,1.01,4.92,.54,.085,.53);
  }
  for(let j=0;j<3;j++){
    const x=-20+j*2.62,z=8.94;
    m.box('#6c5942',x,.60,z,.85,1.09,.55);
    m.sign(['JACKSON SQ.','RIVERFRONT','TOULOUSE'][j],x,.70,z+.29,.80,.40,'#375344','#fae1aa');
  }
  // The tiny brass label is attached directly to the model's front edge.
  m.box('#7f714f',0,-1.13,28.44,7.3,.81,.095);
  m.sign('V I E U X   C A R R É',0,-1.12,28.497,7.10,.65,'#736c51','#fbe3a6');
}
