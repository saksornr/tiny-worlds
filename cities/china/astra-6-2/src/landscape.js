import {T,staticRoot as p, group,box,cyl,oval,rod,panel,slab,inscription,rand,pick,TAU} from './model.js';
import {house,pagoda,pavilion,bridge,moonWall,lantern} from './architecture.js';
import {teaBalcony,domestic,clothCanopy,wisteria,banners,gardenFence} from './details.js';
export const north=[[-15,-.85],[-12,-.4],[-8,.16],[-4,-.13],[0,-.62],[4,-.95],[8,-1.26],[12,-.83],[15,-.73]];
export const south=[[-15,3.64],[-12,4.46],[-8,4.99],[-4,4.76],[0,4.18],[4,3.78],[8,3.58],[12,3.96],[15,4.45]];
export function at(line,x){
  const i=line.findIndex(pt=>pt[0]>=x);if(i<1)return i===0?line[0][1]:line.at(-1)[1];
  const [a,b]=[line[i-1],line[i]];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]);
}
const land=.74;
const greens=['#759562','#789861','#8caa6a','#698b58','#9aab6a','#5d855c'];
const bushes=['#899d60','#a5af6e','#7b955f','#6f925f'];
export function bush(parent,x,y,z,s=.5,colors=bushes){
  for(let j=0;j<4;j++){
    const a=j*2.4,r=j?rand(.15,.39)*s:0;
    const o=oval(parent,x+Math.cos(a)*r,y+s*rand(.17,.36),z+Math.sin(a)*r,s*rand(.46,.68),s*rand(.39,.65),s*rand(.48,.68),pick(colors),'soft');
    o.rotation.y=rand(0,6);
  }
}
function rock(parent,x,y,z,s,color='#9caa95'){
  const o=oval(parent,x,y,z,s*rand(.66,1.1),s*rand(.55,.95),s*rand(.6,1.05),color,'rock');
  o.rotation.set(rand(-.25,.25),rand(0,6),rand(-.3,.3));return o;
}
export function tree(parent,x,y,z,size=1,style='elm'){
  const g=group(parent,x,y,z);g.scale.setScalar(size);
  const bloom=style==='blossom',willow=style==='willow',pine=style==='pine';
  const colors=bloom?['#d6aaa1','#e3bdb2','#edd2c1','#e9c4b7']:willow?['#8fAB63','#a6b96e','#91a95f','#b6bc71']:pine?['#628467','#547963','#74906b']:greens;
  const trunk=willow?'#82785c':'#70674f',sx=rand(-.18,.18),sz=rand(-.12,.12),h=pine?2.84:2.25;
  rod(g,[0,0,0],[sx*.3,h*.45,sz],.13,trunk,7,.09);
  rod(g,[sx*.3,h*.45,sz],[sx,h,sz*2],.1,trunk,7,.04);
  for(let i=0;i<(pine?7:8);i++){
    const a=i*2.4+rand(-.25,.25),rr=i===0?.15:rand(.47,1.08)*(pine?.76:1),ht=i===0?h+.25:rand(h*.62,h*1.02);
    const bx=sx+Math.cos(a)*rr,bz=sz+Math.sin(a)*rr;
    rod(g,[sx*.4,ht*.55,sz],[bx*.55,ht-.32,bz*.55],.065,trunk,6,.045);
    rod(g,[bx*.55,ht-.32,bz*.55],[bx,ht+.04,bz],.049,trunk,6,.024);
    const cr=rand(.54,.79)*(willow?.91:1);
    for(let j=0;j<3;j++){
      const ca=j*2.2,dx=Math.cos(ca)*cr*.38,dz=Math.sin(ca)*cr*.38;
      const o=oval(g,bx+dx,ht+j*.055,bz+dz,cr*rand(.74,1),cr*(pine?.44:rand(.62,.9)),cr*rand(.72,1),pick(colors),'soft');
      o.rotation.y=rand(0,TAU);
    }
    // Small clusters break the skyline of each crown, catching flecks of sunlight.
    for(let j=0;j<7;j++){
      const theta=j*2.399+a,reach=cr*rand(.74,1.12),rx=rand(.15,.29);
      const xx=bx+Math.cos(theta)*reach,zz=bz+Math.sin(theta)*reach;
      const o=oval(g,xx,ht+rand(-.13,.32),zz,rx*1.18,rx*(pine?.55:.95),rx,pick(colors),'rock');
      o.rotation.set(rand(-.23,.23),theta,.12);
    }
    if(willow) for(let k=0;k<10;k++){
      const a2=k*.96+rand(-.2,.2),xx=bx+Math.cos(a2)*cr*.78,zz=bz+Math.sin(a2)*cr*.78;
      const len=rand(.42,1.08);
      const sway=rand(-.14,.14),bend=Math.cos(a2)*.14,stem='#7b965c';
      rod(g,[xx,ht,zz],[xx+bend,ht-len*.54,zz+.09],.013,stem,5);
      rod(g,[xx+bend,ht-len*.54,zz+.09],[xx+bend+sway,ht-len,zz+.13],.010,stem,4);
      for(let m=0;m<6;m++){
        const f=m/6;const o=oval(g,xx+bend*Math.sin(f*2.1)+sway*f,ht-len*f,zz+.13*f,.035,.105-f*.04,.037,pick(colors),'leaf');o.rotation.y=a2;
        o.rotation.z=m%2?.38:-.41;
      }
    }
  }
}
function rimRect(w,d,c){return [[-w+c,-d],[w-c,-d],[w,-d+c],[w,d-c],[w-c,d],[-w+c,d],[-w,d-c],[-w,-d+c]];}
function edging(line,dir=1){
  for(let i=1;i<line.length;i++){
    const [a,b]=[line[i-1],line[i]],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);
    const g=group(p,(a[0]+b[0])/2,0,(a[1]+b[1])/2);g.rotation.y=-Math.atan2(dz,dx);
    box(g,0,.43,0,len+.03,.55,.19,'#9a9e8f');
    const blocks=Math.ceil(len/.49);
    for(let j=0;j<blocks;j++){
      const x=(j+.5)*len/blocks-len/2;
      box(g,x,.68,0,len/blocks-.02,.18,.28,pick(['#c4c0a8','#b8b6a2','#c9c4ae']));
      if(j%2===0)box(g,x+.1,.36,.099*dir,len/blocks*1.6,.013,.01,'#808e81');
    }
  }
}
function path(parent,x,z,w,d,y=.751,angle=0){
  const g=group(parent,x,y,z);g.rotation.y=angle;
  box(g,0,.004,0,w,.025,d,'#c9c6ae');
  const cols=Math.max(1,Math.round(w/.75)),rows=Math.max(1,Math.round(d/.49));
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
    const s=w/cols,t=d/rows;
    box(g,-w/2+s*(i+.5),.024,-d/2+t*(j+.5),s-.026,.026,t-.022,pick(['#d7d1ba','#c9c7b2','#d1cdb7','#d4d0bc']));
  }
}
function hill(){
  const g=group(p,-9.4,land,-6.02),n=31,rings=[[5.35,4.36,0],[4.7,3.8,.61],[4.0,3.24,1.14],[3.35,2.72,1.79],[2.63,2.2,2.02]];
  const jitter=Array.from({length:n},()=>rand(.91,1.08));
  for(let ring=0;ring<rings.length-1;ring++){
    const v=[],ix=[];
    for(let j=0;j<n;j++){
      const a=j*TAU/n;
      for(const k of [ring,ring+1]){
        const [rx,rz,y]=rings[k];v.push(Math.cos(a)*rx*jitter[j],y+Math.sin(a*3)*.07,Math.sin(a)*rz*jitter[j]);
      }
      const a1=j*2,b=((j+1)%n)*2;ix.push(a1,b,a1+1,b,b+1,a1+1);
    }
    panel(g,v,ix,['#96a079','#9ba880','#9da77f','#acb48b'][ring]);
  }
  const outline=jitter.map((s,i)=>[Math.cos(i*TAU/n)*2.63*s,Math.sin(i*TAU/n)*2.2*s]);slab(g,outline,1.88,2.05,'#adb48c');
  for(let j=0;j<100;j++){
    const a=rand(-Math.PI,Math.PI),r=rand(.64,.98);
    if(Math.sin(a)>.72 && Math.cos(a)>.04 && Math.cos(a)<.42)continue;
    const xx=4.9*r*Math.cos(a),zz=4*r*Math.sin(a),ht=(1-r)*4+.13;
    if(j%4===0)rock(g,xx,ht,zz,rand(.48,.9),pick(['#b5b6a0','#969d8b','#c4bfaa']));
    else bush(g,xx,ht,zz,rand(.44,.83));
  }
  for(let j=0;j<16;j++){
    const t=j/15,x=.98+t*.43,z=4.04-t*2.12;
    box(g,x,t*2.03+.06,z,1.12,.15,.37,pick(['#c2c1ac','#b9bbaa']));
  }
  pagoda(g,-.17,2.07,-.08);
  [[-3.66,-1.3,.65,1.15],[-2.85,2.35,.72,1.0],[2.85,-2.4,.65,1.0],[3.6,.1,.8,1.06],[-3.85,.67,.65,.88],[1.0,-3.08,.65,.9]].forEach(([x,z,y,s])=>tree(g,x,y,z,s,'pine'));
}
function landing(x,line,dir){
  const z=at(line,x),g=group(p,x,0,z);
  for(let j=0;j<5;j++)box(g,0,land-j*.135-.04,dir*(j*.23+.1),1.53,.14,.31,'#bab9a3');
  for(const xx of [-.87,.87]){cyl(g,xx,.44,dir*1.11,.055,.065,.91,'#817557',8);}
}
function planter(x,z,s=1){
  cyl(p,x,land+.20*s,z,.27*s,.19*s,.4*s,'#aa8464',9);
  bush(p,x,land+.33*s,z,.52*s);
}
function rack(x,z){
  for(const dx of [-.85,.85])cyl(p,x+dx,1.5,z,.034,.041,1.55,'#9d8d66',6);
  rod(p,[x-.94,2.25,z],[x+.94,2.25,z],.026,'#807d65');
  for(let j=0;j<4;j++){const o=box(p,x-.67+j*.44,1.98,z,.31,.55,.045,pick(['#869e9a','#d1af8b','#e2d3b7','#b7a695']));o.rotation.z=rand(-.08,.08);}
}
function stall(x,z){
  const g=group(p,x,land,z);
  box(g,0,.56,0,1.38,.16,.62,'#916c46');
  for(const xx of [-.55,.55])for(const zz of [-.23,.23])box(g,xx,.27,zz,.075,.55,.075,'#745a3e');
  for(let i=0;i<3;i++){
    box(g,i*.42-.42,.68,0,.37,.12,.45,'#a98350');
    for(let j=0;j<10;j++)oval(g,i*.42-.42+rand(-.13,.13),.79,rand(-.16,.16),.069,.073,.067,['#d9983e','#ad6644','#85934c'][i],'rock');
  }
}
export const waterUniforms={time:{value:0},night:{value:0},gold:{value:0},heightMap:{value:null}};
function water(scene){
  const geo=new T.PlaneGeometry(30,22.8);geo.rotateX(-Math.PI/2);
  const mat=new T.ShaderMaterial({uniforms:waterUniforms,vertexShader:`
    varying vec3 vWorld;
    void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}
  `,fragmentShader:`
    varying vec3 vWorld;uniform float time,night,gold; uniform sampler2D heightMap;
    float hash(vec2 p){return fract(sin(dot(p,vec2(71.3,137.5)))*4375.67);}
    float noise(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
    void main(){vec2 p=vWorld.xz;float t=time*.2;
      float deep=noise(p*.24)+.23*noise(p*1.7);
      vec3 col=mix(vec3(.205,.444,.412),vec3(.405,.652,.585),deep*.85);
      vec2 reflectionShift=vec2(.17,.88)*(1.+.18*sin(p.y*19.+t*2.)+.10*sin(p.x*9.+t)); 
      vec2 uv=(p+vec2(16.,12.))/vec2(32.,24.);
      float shade=0.;
      for(int i=1;i<=5;i++){float d=float(i)*.37;
        float roof=texture2D(heightMap,uv-reflectionShift*d/vec2(32.,24.)).r*(255./13.5)-1.5;
        shade+=smoothstep(d*.65,d*2.+.20,roof)*.15;
      }
      col=mix(col,vec3(.20,.385,.351),shade*.66);
      float curl=noise(p*vec2(.82,2.7)+vec2(t*.30,0.));
      float rip=sin(p.y*31.+curl*5.+sin(p.x*2.+t)*.7+t*2.);
      float glint=smoothstep(.90,1.,rip)*smoothstep(.58,.83,noise(p*vec2(1.15,9.)+vec2(-t*.25,t*.12)));
      col+=glint*vec3(.22,.24,.20);col=mix(col,col*vec3(1.12,.88,.70),gold);
      col=mix(col,col*vec3(.40,.48,.67),night);
      float lamps=0.;vec2 drift=vec2(curl*.24,0.);
      lamps+=exp(-length((p-vec2(-5.68,-.06)+drift)*vec2(2.5,1.16)));
      lamps+=exp(-length((p-vec2(1.86,-.48)+drift)*vec2(2.8,1.05)));
      lamps+=exp(-length((p-vec2(8.72,3.26)+drift)*vec2(2.6,1.05)));
      lamps+=exp(-length((p-vec2(-.14,-.28)+drift)*vec2(2.6,1.05)));
      col+=night*vec3(.77,.36,.09)*lamps*(.18+.82*smoothstep(-.12,.79,rip));
      gl_FragColor=vec4(col,1.);}
  `});
  const surface=new T.Mesh(geo,mat);surface.position.y=.075;scene.add(surface);
  // A translucent shadow receiver preserves the illustrated water surface.
  const sh=new T.Mesh(geo,new T.ShadowMaterial({color:0x23443a,opacity:.20}));sh.position.y=.081;sh.receiveShadow=true;scene.add(sh);
}
function gardens(){
  path(p,12.1,-5.2,.9,10.4);
  for(const [x,z,s] of [[14,-9.8,1.02],[10.05,-9.2,.84],[14.2,-3.4,.9]])tree(p,x,land,z,s,'pine');
  pavilion(p,12.23,land,-7.66,1.52);
  moonWall(p,12.05,land,-2.79,5.65);
  const pond=[];for(let j=0;j<24;j++){const a=j*TAU/24,r=1+.11*Math.sin(a*3);pond.push([10.82+1.25*r*Math.cos(a),-5.09+1.55*r*Math.sin(a)]);}
  slab(p,pond,land+.015,land+.037,'#76a797');
  for(let j=0;j<26;j++){
    const a=j*TAU/26,r=1.02+.11*Math.sin(a*3);
    rock(p,10.82+1.25*r*Math.cos(a),land+.1,-5.09+1.55*r*Math.sin(a),rand(.16,.31));
  }
  for(let i=0;i<15;i++){const a=rand(0,TAU),r=rand(.12,.78);cyl(p,10.82+Math.cos(a)*r,land+.05,-5.09+Math.sin(a)*r,.098,.097,.02,'#728f66',9);}
  for(const [x,z,s] of [[13.5,-5.45,.73],[14.25,-6.6,.54],[13.4,-9.5,.82],[9.69,-6.8,.44]]){rock(p,x,land+.29,z,s);bush(p,x+.38,land,z+.4,.7);}
  for(const [x,z] of [[10.1,-2.15],[13.65,-1.76],[10,-10.8]])bush(p,x,land,z,.8);
}
export function buildWorld(scene){
  const rim=rimRect(15.27,11.62,.48);
  slab(p,rim,-1.12,-.74,'#677f75',.095);slab(p,rim,-.78,-.63,'#a0ae94',.025);
  slab(p,rim,-.65,-.23,'#b7b296',.065);slab(p,rimRect(15.08,11.47,.22),-.26,.056,'#77a79a',.025);
  const plate=group(p,6.63,-.46,11.69);
  box(plate,0,0,0,2.17,.36,.042,'#928365');
  inscription(plate,'蘇州',0,.002,.025,1.92,.30,'#9e9072','#e9debd');
  for(const x of [-.99,.99])oval(plate,x,0,.034,.025,.025,.016,'#e3d1a4');
  water(scene);
  const left=north.filter(([x])=>x<6.62);left.push([6.62,at(north,6.62)]);
  const right=[[9.12,at(north,9.12)],...north.filter(([x])=>x>9.12)];
  const blocks=[[...left,[6.62,-11.4],[-14.73,-11.4],[-15,-11.1]],[...right,[15,-11.12],[14.72,-11.4],[9.12,-11.4]],
    [...south,[15,11.13],[14.72,11.4],[-14.72,11.4],[-15,11.13]]];
  for(const block of blocks){slab(p,block,.03,.63,'#afae97');slab(p,block,.61,land,'#b6bd96');}
  edging(left);edging(right);edging(south,-1);
  edging([[6.62,-11.38],[6.62,at(north,6.62)]]);edging([[9.12,-11.38],[9.12,at(north,9.12)]]);
  // Narrow flagstone quays connect the stone landings, shops and bridges.
  for(const [line,dir] of [[left,-1],[right,-1],[south,1]]){
    for(let i=1;i<line.length;i++){const [a,b]=[line[i-1],line[i]],dx=b[0]-a[0],dz=b[1]-a[1];
      path(p,(a[0]+b[0])/2,(a[1]+b[1])/2+dir*.52,Math.hypot(dx,dz)+.08,.91,land,-Math.atan2(dz,dx));}
  }
  path(p,5.99,-6.3,.84,9.82);path(p,9.67,-6.3,.86,9.82);
  path(p,-.5,7.91,1.42,6.82);path(p,-.5,-4.43,1.37,6.65);path(p,.8,-6.58,10.7,1.05);
  path(p,-7.8,8.45,13.5,.9);path(p,7.2,7.69,13.25,.96);
  hill();gardens();
  const houses=[
    [-12.65,-1.96,3.18,1.84,1.75,-.11,'茶館'],[-8.94,-1.48,3.14,1.74,1.87,-.09],[-5.57,-2.12,2.58,2.1,2.61,.05,'絲綢'],
    [-2.91,-2.46,2.16,2.08,1.86,.03],[1.73,-2.99,2.87,1.77,2.75,.05,'麵館'],[4.53,-3.27,2.22,2.33,1.85,-.025],
    [-3.27,-5.22,2.86,1.79,2.04,Math.PI],[2.15,-5.56,2.86,1.82,1.7,Math.PI],[4.83,-6.47,2.57,1.55,2.34,Math.PI/2],
    [-3.28,-8.87,2.86,2.24,2.48,.05],[-.55,-9.05,2.2,2.53,1.86,0],[2.49,-9.26,3.22,2.52,2.12,-.03],
    [-12.66,6.73,3.07,2.06,1.54,Math.PI-.13],[-9.22,7.18,2.9,2.0,1.88,Math.PI-.09,'米行'],
    [-5.85,7.11,2.87,1.93,1.76,Math.PI+.04],[-13.05,9.93,2.65,1.65,1.74,0],[-9.87,10.1,2.92,1.58,1.42,0],
    [2.13,5.89,2.77,1.82,1.82,Math.PI+.07,'糕團'],[5.24,5.82,2.88,1.8,1.64,Math.PI+.05],[8.54,5.74,2.67,1.8,2.14,Math.PI-.05],
    [11.61,6.23,2.51,1.85,1.54,Math.PI-.10],[4.53,9.52,3.29,2.24,1.58,.04],[8.13,9.64,2.64,2.19,1.87,.03]
  ];
  houses.forEach(([x,z,w,d,h,a,shop],i)=>{
    const g=house(p,x,land,z,w,d,h,a,{shop,awning:i%2?'#ad8056':'#849890',gable:i%4!==0});
    domestic(g,w,d,h,i);if(i===2||i===4||i===9)teaBalcony(g,w,d,h);
  });
  wisteria(p,-5.58,land,10.27,2.63);wisteria(p,12.72,land,10.23,2.53);
  banners(p,-6.83,land,-.49);banners(p,3.47,land,-1.91,-.25);banners(p,8.86,land,7.81,1.2);
  clothCanopy(p,-9.86,land,8.52,.03);gardenFence(p,12.38,land,10.89,4.59);gardenFence(p,-4.42,land,10.99,3.70);
  gardenFence(p,14.62,land,-6.71,7.48,Math.PI/2);
  const mid=(at(north,-.5)+at(south,-.5))/2;
  bridge(p,-.5,mid,at(south,-.5)-at(north,-.5)+1.48,1.39);
  bridge(p,7.87,-7.0,3.75,1.03,Math.PI/2);
  landing(-10.3,north,1);landing(8.9,south,-1);landing(2.78,north,1);
  [[-14,1,-6.2,1.03,'elm'],[-14,1,-9.5,1,'pine'],[-5.3,.74,-9.79,.94,'blossom'],[5.53,.74,-10.22,.82,'elm'],
    [-13.92,.74,4.76,.96,'willow'],[-2.94,.74,6.71,.91,'willow'],[-6.2,.74,9.8,.81,'blossom'],[-3.86,.74,9.88,1.1,'elm'],
    [1.65,.74,9.78,.85,'blossom'],[11.35,.74,9.53,1.11,'elm'],[13.74,.74,7.52,1.0,'blossom'],[13.91,.74,5.02,1.02,'willow'],
    [5.16,.74,-1.73,.80,'willow'],[13.9,.74,-1.68,.86,'willow'],[-5.2,.74,-5.35,.76,'elm']].forEach(([x,y,z,s,k])=>tree(p,x,y,z,s,k));
  for(const [x,z] of [[-13,5.2],[-11.2,5.75],[-5.4,5.83],[2.3,4.59],[9.78,4.41],[-6.0,-.6],[1.46,-1.52],[5.83,-4.83],[-2.09,-1.05]])planter(x,z,.78);
  for(const [x,z] of [[-2.5,10.45],[-7.5,9.74],[10.6,10.52],[12.9,10.25],[14.25,9.33],[4.46,-10.81]])bush(p,x,land,z,1);
  rack(-7.92,8.9);rack(3.27,8.05);stall(-5.72,-.69);stall(1.96,-1.67);
  for(const [x,z] of [[-.5,5.49],[-.5,-1.79],[9.82,-7.21],[-10,.07],[7.75,4.30],[11.8,-1.42]]){
    cyl(p,x+.7,1.72,z,.04,.055,1.94,'#615844',7);
    rod(p,[x+.68,2.66,z],[x+.26,2.66,z],.04,'#635a46');lantern(p,x+.35,2.37,z,.17);
  }
  // Water plants gather in the quiet corners along the embankment.
  for(const [xx,zz] of [[-12,at(north,-12)+.46],[12.5,at(south,12.5)-.49],[8.81,-9.71],[10.4,at(north,10.4)+.35]]){
    for(let j=0;j<17;j++){const x=xx+rand(-.74,.74),z=zz+rand(-.23,.23),r=rand(.07,.15);
      cyl(p,x,.107+j*.0006,z,r,r,.022,pick(['#839c6d','#98ac79','#738f65']),9);
      if(j%8===0)oval(p,x,.17,z,.074,.065,.074,'#dda8a1');
    }
  }
  for(const x of [-12,-5,5,12])for(const line of [north,south]){
    const dir=line===north?1:-1,z=at(line,x)+dir*.24;
    cyl(p,x,.39,z,.061,.08,.71,'#857c63',8);
    cyl(p,x,.67,z,.08,.08,.066,'#a9987b',8);
  }
}
