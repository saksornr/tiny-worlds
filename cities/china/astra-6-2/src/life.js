import {T,group,box,oval,cyl,rod,panel,batch,livingRoot as root,staticRoot,TAU,rand,pick} from './model.js';
import {at,north,south} from './landscape.js';
const coats=['#a95b44','#738c85','#647b8c','#b59a69','#656f60','#b68076','#698f91'];
const feet=[];let shadows;
const ink='#484b48',skin='#c39876',hair='#423e36';
function person(parent,style='walk',size=1,coat=pick(coats)){
  const body=group(parent);body.scale.setScalar(size);
  const upper=group(body);oval(upper,0,.46,0,.112,.188,.09,coat,'soft');
  oval(upper,0,.707,0,.092,.114,.086,skin);oval(upper,0,.764,-.018,.097,.069,.089,hair);
  if(style==='row'||rand()<.14){cyl(upper,0,.818,0,.025,.178,.11,'#c1a36b',12);}
  else if(rand()<.4)oval(upper,0,.758,-.084,.054,.055,.05,hair);
  const limbs=[];
  for(const f of [-1,1]){
    const leg=group(body,f*.049,.334,0),arm=group(body,f*.109,.55,0);
    if(style==='sit'){
      rod(leg,[0,0,0],[0,-.04,.145],.044,ink);rod(leg,[0,-.04,.145],[0,-.22,.15],.036,ink);
      oval(leg,0,-.22,.18,.047,.032,.074,'#514b3e');
    }else{
      rod(leg,[0,0,0],[0,-.275,0],.043,ink,7,.033);
      oval(leg,0,-.29,.028,.045,.039,.075,'#514b3e');
    }
    const forward=style==='row'?.175:style==='sit'?.095:.033;
    rod(arm,[0,0,0],[f*.018,-.16,forward*.5],.044,coat,6,.032);
    rod(arm,[f*.018,-.16,forward*.5],[f*.02,-.22,forward],.028,skin);
    batch(leg);batch(arm);limbs.push({leg,arm,f});
  }
  batch(upper);if(style==='walk'||style==='stand')feet.push(body);return {body,limbs};
}
function boatHull(g,length,width,canopy){
  const v=[],idx=[],segments=16;
  for(let j=0;j<=segments;j++){
    const t=j/segments*2-1,x=t*length/2,beam=width*.5*(.033+.967*Math.pow(Math.max(0,1-t*t),.59)),lip=.24+.175*Math.pow(Math.abs(t),3);
    v.push(x,lip,-beam,x,.10,-beam*.8,x,.025,-beam*.37,x,.025,beam*.37,x,.10,beam*.8,x,lip,beam);
    for(let f=0;f<5&&j<segments;f++){const a=j*6+f;idx.push(a,a+6,a+1,a+1,a+6,a+7);}
    if(j<segments){
      const t2=(j+1)/segments*2-1,b2=width*.5*(.033+.967*Math.pow(Math.max(0,1-t2*t2),.59)),h2=.24+.175*Math.pow(Math.abs(t2),3);
      for(const side of [-1,1])rod(g,[x,lip,side*beam],[t2*length/2,h2,side*b2],.026,'#a58557',5);
    }
    if(j>1&&j<segments-1)box(g,x,.17,0,length/segments*.96,.055,beam*1.74,'#a4845c');
  }
  panel(g,v,idx,'#574634');
  if(canopy){
    const x1=-length*.08,x2=length*.23,r=width*.48;
    const cv=[],ci=[];
    for(let k=0;k<=12;k++){
      const a=Math.PI*k/12,y=.45+Math.sin(a)*r*.98,z=Math.cos(a)*r;
      cv.push(x1,y,z,x2,y,z);
      if(k<12){const i=2*k;ci.push(i,i+1,i+2,i+1,i+3,i+2);}
    }
    panel(g,cv,ci,canopy);
    for(const xx of [x1,x1+(x2-x1)*.5,x2]){
      for(let k=0;k<10;k++){
        const a=Math.PI*k/10,b=Math.PI*(k+1)/10;
        rod(g,[xx,.45+Math.sin(a)*r,r*Math.cos(a)],[xx,.45+Math.sin(b)*r,r*Math.cos(b)],.023,'#b79b6c');
      }
      for(const zz of [-r,r])rod(g,[xx,.2,zz],[xx,.45,zz],.026,'#826a48');
    }
  }
}
const boats=[],people=[],birds=[],fireflies=[];
let cycle;
export const ferryPosition=new T.Vector3();
function addBoat(offset,which=0,canopy='#737f75',docked=false){
  const g=group(root),shell=group(g),l=which===1?2.07:2.83,w=which===1?.66:.84;
  boatHull(shell,l,w,canopy);
  for(const x of [-l*.32,l*.29])box(shell,x,.30,0,.135,.076,w*.8,'#967450');
  if(!canopy){for(let k=0;k<3;k++){const xx=-.13+k*.31;cyl(shell,xx,.29,.01,.13,.11,.22,'#b49255',10);}}
  batch(shell);
  const rower=person(g,'row',.83,pick(coats));rower.body.position.set(-l*.32,.20,0);rower.body.rotation.y=Math.PI*.5;
  const oar=group(g,-l*.34,.56,w*.32);
  rod(oar,[-.18,.07,-.17],[.61,-.41,.54],.026,'#8c714a',7);
  const paddle=oval(oar,.55,-.37,.49,.13,.035,.06,'#ac8551');paddle.rotation.y=-.65;batch(oar);
  if(which===0){
    const passenger=person(g,'sit',.80,'#a36a56');passenger.body.position.set(l*.275,.25,-.03);passenger.body.rotation.y=-Math.PI/2;
  }
  const wake=group(root);
  if(!docked){
    const strip=(side,back)=>{
      const vertices=[],indices=[];
      for(let i=0;i<=12;i++){
        const u=i/12,x=l*.41-u*(back?l*1.10:l*.63),z=side*(w*(.20+.49*Math.sin(u*1.68))+(back?.11:0)*u);
        const thickness=.023*Math.sin(u*Math.PI);
        vertices.push(x,.003,z-thickness,x,.003,z+thickness);
        if(i<12){const j=i*2;indices.push(j,j+1,j+2,j+1,j+3,j+2);}
      }
      panel(wake,vertices,indices,back?'#9ab7a7':'#aec8b9');
    };
    for(const side of [-1,1]){strip(side,false);strip(side,true);}batch(wake);
  }
  boats.push({g,rower,oar,offset,which,docked,wake});
}
function walker(x1,z1,x2,z2,phase,speed=.27){
  const h=person(root,'walk',rand(.82,1.02));people.push({h,x1,z1,x2,z2,phase,speed,len:Math.hypot(x2-x1,z2-z1)});
}
function freightTricycle(){
  const g=group(root),frame=group(g),wheels=[];
  for(const [x,z,r] of [[.54,0,.225],[-.39,-.24,.21],[-.39,.24,.21]]){
    const wheel=group(g,x,r,z);const tire=new T.TorusGeometry(r,.026,5,16);
    const rim=new T.Mesh(tire);rim.userData.tint='#50534b';wheel.add(rim);
    for(let i=0;i<8;i++){const a=i*Math.PI/4;rod(wheel,[0,0,0],[Math.sin(a)*r,Math.cos(a)*r,0],.009,'#acafa2',4);}
    batch(wheel);wheels.push(wheel);
  }
  const border='#58746c';
  for(const [a,b] of [[[.54,.23,0],[.46,.69,0]],[[.47,.60,0],[0,.30,0]],[[0,.30,0],[-.18,.59,0]],[[-.18,.59,0],[.47,.60,0]],[[-.39,.22,0],[0,.30,0]]])rod(frame,a,b,.025,border);
  box(frame,-.56,.39,0,.68,.09,.55,'#9f7751');
  for(const f of [-1,1])box(frame,-.56,.49,f*.26,.67,.17,.044,'#a78159');
  for(const f of [-1,1])box(frame,-.56+f*.32,.49,0,.044,.17,.51,'#93704d');
  for(let i=0;i<5;i++)oval(frame,-.72+(i%3)*.16,.55+Math.floor(i/3)*.06,i%2?.09:-.08,.12,.13,.12,'#b8a078','soft');
  box(frame,-.12,.59,0,.18,.055,.15,'#655543');rod(frame,[.45,.70,-.15],[.45,.70,.15],.021,'#7d8070');
  batch(frame);const rider=person(g,'sit',.81,'#6d858f');rider.body.position.set(-.10,.31,0);rider.body.rotation.y=Math.PI/2;
  for(const limb of rider.limbs)limb.arm.rotation.x=-.67;
  cycle={g,wheels,rider};
}
function footShadows(){
  const geo=new T.PlaneGeometry(.53,.32);geo.rotateX(-Math.PI/2);
  const mat=new T.ShaderMaterial({vertexShader:`
    varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}
  `,fragmentShader:`
    varying vec2 vUv;void main(){float a=(1.-smoothstep(.05,.5,length(vUv-.5)))*.28;gl_FragColor=vec4(.25,.24,.18,a);}
  `,transparent:true,depthWrite:false});
  shadows=new T.InstancedMesh(geo,mat,feet.length);shadows.frustumCulled=false;root.add(shadows);
}
const contact=new T.Matrix4();
export function addLife(){
  freightTricycle();
  addBoat(.17);addBoat(.59,0,'#a6906b');addBoat(.88,0,null);addBoat(.33,1,'#6e7772');addBoat(0,2,null,true);
  [[-13.4,5.20,-10.4,5.68,.13],[-9.15,5.42,-3.8,5.27,.77],[1.3,4.57,6.5,4.01,.61],[10.1,4.38,13.5,4.83,.11],
    [-12.3,-.98,-7.4,-.42,.16],[-6.4,-.45,-2.4,-.8,.68],[.97,-1.15,4.9,-1.58,.27],
    [5.95,-5.68,5.95,-9.38,.6],[9.69,-5.67,9.69,-8.52,.15],[-.48,7.14,-.48,10.74,.74],
    [-12.03,8.42,-5.85,8.43,.75],[3.8,7.71,9.9,7.72,.48],[-3.38,-6.59,.85,-6.59,.43],
    [-.49,-1.21,-.49,5.16,.46]].forEach(a=>walker(...a));
  for(const [x,z,angle] of [[-5.5,-.18,Math.PI],[2.27,-1.02,Math.PI],[11.83,-7.26,.7],[-3.77,5.33,2.2],[9.22,4.33,2.2]]){
    const h=person(root,'stand',.92);h.body.position.set(x,.77,z);h.body.rotation.y=angle;
  }
  for(const [x,z] of [[-2.03,9.0],[13.18,-5.32],[-11.1,-1.08]]){
    const bench=group(staticRoot,x,.76,z);box(bench,0,.29,0,.9,.09,.3,'#9b8669');
    for(const f of [-1,1])box(bench,f*.33,.145,0,.09,.29,.22,'#83755d');
    const h=person(root,'sit',.93);h.body.position.set(x,.82,z);
  }
  for(let j=0;j<5;j++){
    const g=group(root);const wings=[];
    oval(g,0,0,0,.09,.064,.19,'#e8e4cd');rod(g,[0,.012,.12],[0,-.006,.247],.033,'#bd9969',5,.005);
    const torso=g.children.slice();const center=group(g);torso.forEach(o=>center.add(o));batch(center);
    for(const f of [-1,1]){
      const w=group(g);panel(w,[0,.03,.09,f*.25,.06,.11,f*.47,.046,-.035,f*.24,.02,-.116,0,.03,-.11],[0,1,3,1,2,3,0,3,4],'#e8e6d5');batch(w);wings.push(w);
    }
    birds.push({g,wings});
  }
  for(let j=0;j<34;j++){
    const base=[rand(-14,14),rand(1.1,2.8),rand(-10,10)],g=group(root);
    oval(g,0,0,0,.028,.028,.028,'#ffe4a2','rock',true);batch(g);fireflies.push({g,base,phase:rand(0,TAU)});
  }
}
export function animateLife(t,night){
  if(!shadows)footShadows();
  for(const b of boats){
    const a=t*(b.which===1?.050:.032)+b.offset*TAU;
    if(b.docked){b.g.position.set(-11.74,.105,at(north,-11.74)+.53);b.g.rotation.y=-.07;}
    else if(b.which===1){
      const z=-6.2+3.89*Math.cos(a),x=7.9+.43*Math.sin(a);
      b.g.position.set(x,.115,z);b.g.rotation.y=-Math.atan2(-3.89*Math.sin(a),.43*Math.cos(a));
    }else{
      const x=12.86*Math.cos(a),mid=(at(north,x)+at(south,x))*.5,z=mid+Math.sin(a)*.92;
      const ax=-12.86*Math.sin(a),slope=((at(north,x+.02)+at(south,x+.02))*.5-mid)/.02;
      b.g.position.set(x,.117,z);b.g.rotation.y=-Math.atan2(slope*ax+.92*Math.cos(a),ax);
    }
    b.wake.position.set(b.g.position.x,.095,b.g.position.z);b.wake.rotation.y=b.g.rotation.y;
    if(b===boats[0])ferryPosition.copy(b.g.position);
    const row=Math.sin(t*1.75+b.offset*TAU);
    b.g.rotation.z=Math.sin(t*1.4+b.offset)*.009;b.g.rotation.x=row*.018;
    b.oar.rotation.y=.41*row;b.oar.rotation.z=.105*Math.cos(t*1.75+b.offset*TAU);
    b.rower.body.rotation.z=.055*row;b.rower.limbs.forEach(l=>l.arm.rotation.x=row*.21-.33);
  }
  const route=t*.115+.45;
  cycle.g.position.set(6.9+Math.cos(route)*4.53,.799,7.77+.20*Math.sin(route));
  cycle.g.rotation.y=-Math.atan2(.20*Math.cos(route),-4.53*Math.sin(route));
  cycle.wheels.forEach(w=>w.rotation.z=-t*2.25);
  cycle.rider.limbs.forEach(({leg,f})=>leg.rotation.x=f*.30*Math.sin(t*3.2));
  for(const a of people){
    const u=(t*a.speed/a.len+a.phase*2)%2,dir=u<1?1:-1,k=u<1?u:2-u;
    const x=a.x1+(a.x2-a.x1)*k,z=a.z1+(a.z2-a.z1)*k;
    let y=.79;
    if(a.x1===-.49){
      const center=(at(north,-.5)+at(south,-.5))/2,span=(at(south,-.5)-at(north,-.5)+1.48)/2;
      y=Math.max(y,.845+(1.69+span*2*.035-.78)*(1-Math.pow(Math.abs(z-center)/span,1.65)));
    }
    const gait=Math.sin(t*4.8+a.phase*8);
    a.h.body.position.set(x,y+Math.abs(gait)*.017,z);
    a.h.body.rotation.y=Math.atan2((a.x2-a.x1)*dir,(a.z2-a.z1)*dir);
    a.h.limbs.forEach(({leg,arm,f})=>{leg.rotation.x=gait*.43*f;arm.rotation.x=-gait*.29*f;});
  }
  feet.forEach((foot,i)=>{
    contact.makeTranslation(foot.position.x+.025,foot.position.y+.024,foot.position.z+.014);
    shadows.setMatrixAt(i,contact);
  });
  shadows.instanceMatrix.needsUpdate=true;
  birds.forEach((b,i)=>{
    const a=t*.067+i*.105+1.7,x=Math.cos(a)*9+i*.30,z=Math.sin(a)*4-3;
    b.g.position.set(x,7.9+Math.sin(a*2+i*.45)*.58+i*.15,z);
    b.g.rotation.y=Math.atan2(-9*Math.sin(a),4*Math.cos(a));const flap=Math.sin(t*4.3+i*1.3)*.40+.10;
    b.wings[0].rotation.z=-flap;b.wings[1].rotation.z=flap;
  });
  fireflies.forEach(({g,base,phase})=>{
    g.visible=night>.15 && Math.sin(t*1.15+phase)>.02;if(!g.visible)return;
    g.position.set(base[0]+.25*Math.sin(t*.52+phase),base[1]+.25*Math.cos(t*.67+phase),base[2]+.31*Math.sin(t*.41+phase));
  });
}
