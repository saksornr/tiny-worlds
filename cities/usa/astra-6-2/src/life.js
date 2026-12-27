import * as T from 'three';
import {PI,TAU,choose,range,random} from './model.js';

const white='#f4e8ca',red='#b44934', coal='#3d4642', brass='#c69b53';
function deckRails(m,y,w,d,offset=0,ink=white){
  for(const s of [-1,1]){
    m.box(ink,offset,y+.37,s*d/2,w,.085,.075);
    m.box(ink,offset,y+.05,s*d/2,w,.052,.058);
    const count=Math.round(w/.34);
    for(let j=0;j<=count;j++)m.box(ink,offset+w*(j/count-.5),y+.21,s*d/2,.047,.41,.047);
    m.box(ink,offset+s*w/2,y+.37,0,.073,.085,d);
    for(let j=0;j<=7;j++)m.box(ink,offset+s*w/2,y+.21,d*(j/7-.5),.047,.41,.047);
  }
}
function hull(node,len,width){
  const outline=[[-.48,-.36],[-.42,-.50],[.28,-.50],[.44,-.33],[.53,0],[.44,.33],[.28,.50],[-.42,.50],[-.48,.36]];
  const bands=[[-.12,.77,'#98513b'],[.18,.93,'#a85942'],[.64,1,'#35463f']];
  for(let i=0;i<bands.length;i++){
    const [y,s,c]=bands[i],last=i===0?[-.28,.66]:bands[i-1];
    const verts=[];
    for(let j=0;j<outline.length;j++){
      const a=outline[j],b=outline[(j+1)%outline.length];
      const p=[a[0]*len*s,y,a[1]*width*s],q=[b[0]*len*s,y,b[1]*width*s];
      const r=[b[0]*len*last[1],last[0],b[1]*width*last[1]],v=[a[0]*len*last[1],last[0],a[1]*width*last[1]];
      verts.push(...p,...q,...v,...v,...q,...r);
      if(i===bands.length-1)verts.push(...q,...p,0,y,0);
    }
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.computeVertexNormals();
    const mesh=new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:.85,side:T.DoubleSide}));mesh.castShadow=true;mesh.receiveShadow=true;node.add(mesh);
  }
}
function boat(m) {
  const node=m.node();node.scale.setScalar(1.18);hull(node,11.6,3.32);
  m.bind(node,()=>{
    m.box('#a8835a',-.18,.69,0,9.78,.18,3.34);
    m.box(white,-.30,1.22,0,8.0,1.0,2.28);
    for(const side of [-1,1]){
      for(let j=0;j<12;j++) m.window('#52736a',-3.88+j*.62,1.35,side*1.17,.43,.54,.045);
      for(let j=0;j<12;j++)m.cyl(white,-4.63+j*.83,1.32,side*1.61,.086,1.26);
      for(let j=0;j<4;j++)m.part('torus',red,-4.05+j*2.53,1.38,side*1.65,.45,.45,.42);
    }
    m.box(white,-.08,1.97,0,10.22,.22,3.61);m.box(red,-.08,1.92,0,10.25,.065,3.65);
    m.box(white,-.45,2.50,0,6.96,.98,2.18);
    for(const s of [-1,1]){
      for(let j=0;j<11;j++){
        m.window('#4e706a',-3.53+j*.61,2.56,s*1.11,.43,.56,.05);
        m.cyl(white,-4.73+j*.90,2.53,s*1.70,.076,1.02);
        m.box(red,-4.70+j*.90,2.94,s*1.70,.72,.12,.10);
      }
      m.sign('N A T C H E Z',.40,1.76,s*1.81,2.85,.43,'#f4e6c6','#8e4231',s<0?PI:0);
    }
    deckRails(m,2.1,9.97,3.48,-.12);
    m.box(white,-.1,3.08,0,9.85,.19,3.52);m.box(red,-.1,3.03,0,9.86,.061,3.58);
    m.box('#c5a787',-.1,3.19,0,9.67,.07,3.41);
    deckRails(m,3.23,9.58,3.35,-.1);
    m.box(white,-.80,3.62,0,2.72,.82,1.53);
    m.box(white,.95,3.97,0,1.56,1.47,1.4);
    m.box('#83735a',.95,4.77,0,1.84,.17,1.71);
    for(const s of [-1,1])for(let j=0;j<3;j++)m.window('#52736a',.44+.50*j,4.24,s*.721,.39,.55,.045);
    for(const zz of [-.42,0,.42])m.window('#52736a',1.75,4.24,zz,.042,.56,.32);
    for(const zz of [-.89,.89]){
      m.cyl('#55594e',2.61,3.93,zz,.48,1.46);
      m.cyl(coal,2.61,5.50,zz,.40,2.67);
      m.cyl(brass,2.61,6.50,zz,.46,.13);
      m.cyl('#212e2c',2.61,6.84,zz,.62,.24);
      for(let j=0;j<8;j++){
        const a=TAU*j/8;
        m.part('cone',coal,2.61+.24*Math.cos(a),7.01,zz+.24*Math.sin(a),.105,.29,.105);
      }
      m.beam('#766e53',[2.61,5.97,zz],[-1.36,3.32,1.54*Math.sign(zz)],.035);
      m.beam('#766e53',[2.61,5.97,zz],[4.49,3.32,1.45*Math.sign(zz)],.037);
    }
    m.beam(brass,[2.61,6.15,-.83],[2.61,6.15,.83],.10);
    for(const zz of [-1.38,1.38]){
      m.beam(white,[-5.84,.80,zz],[-3.70,2.92,zz],.16);
      m.beam(red,[-5.84,.79,zz],[-3.70,.81,zz],.15);
    }
    m.cyl('#8b7757',4.72,3.80,0,.073,1.82);
    for(let j=0;j<5;j++)m.box(j%2?'#f8dfb5':'#b3503d',4.37,4.65-j*.073,0,.69,.071,.035);
    m.box('#556679',4.53,4.60,.03,.32,.16,.04);
  });
  const wheel=m.node(node);wheel.position.set(-5.40,.81,0);
  m.bind(wheel,()=>{
    for(const z of [-1.17,0,1.17]){
      m.part('ring',red,0,0,z,2.31,2.31,1.45);
      for(let j=0;j<10;j++){
        const a=j*TAU/10;m.beam(red,[0,0,z],[Math.cos(a)*1.07,Math.sin(a)*1.07,z],.095);
      }
    }
    for(let j=0;j<10;j++){const a=j*TAU/10;m.box('#ad4936',Math.cos(a)*1.02,Math.sin(a)*1.02,0,.34,.10,2.85,0,0,a+PI/2);}
    m.part('cyl','#69533c',0,0,0,.27,2.94,.27,PI/2);
  });
  const passengers=[
    [-3.81,1.16,-.63],[-3.12,1.31,.88],[-2.74,-1.18,2.5],[-.82,1.37,.47],[3.88,.95,1.36],[3.64,-.82,-1.54]
  ].map(([x,z,angle])=>person(m,{x,z,angle,task:'chat',parent:node,y:3.25}));
  const cloud=document.createElement('canvas');cloud.width=cloud.height=64;
  const brush=cloud.getContext('2d'),g=brush.createRadialGradient(32,32,0,32,32,31);
  g.addColorStop(0,'rgba(255,255,255,.90)');g.addColorStop(.38,'rgba(255,255,255,.66)');g.addColorStop(1,'rgba(255,255,255,0)');
  brush.fillStyle=g;brush.fillRect(0,0,64,64);
  const vapour=new T.CanvasTexture(cloud),smoke=[];
  for(let i=0;i<12;i++){
    const puff=new T.Sprite(new T.SpriteMaterial({map:vapour,color:'#dedcc7',transparent:true,depthWrite:false,opacity:.38}));
    node.add(puff);smoke.push(puff);
  }
  const wakes=[];
  for(let j=0;j<3;j++){const wake=m.node(node);m.bind(wake,()=>{
    for(const s of [-1,1])m.beam('#b3c7ad',[-.66,.0,s*.36],[.65,0,s*.05],.045,.11);
  });wakes.push(wake);}
  let whistleAt=-10;
  const steam=m.node(node);
  m.bind(steam,()=>{m.ball('#ede6cd',0,0,0,.72,.91,.70);m.ball('#e4e0cb',-.28,.36,0,.58,.65,.59);});
  m.bind(node,()=>{m.cyl(brass,1.58,4.95,-.42,.15,.43);m.part('cone',brass,1.58,5.17,-.42,.25,.18,.25,PI);});
  return {node,whistle(t){whistleAt=t;},move(t){
    // Two straight navigable reaches joined by wide, continuous half turns.
    const length=44, radius=2.0, loop=2*length+TAU*radius;
    let p=(t*.51+length*.37)%loop, x,z,heading;
    if(p<length){x=-length/2+p;z=21.53;heading=0;}
    else if((p-=length)<PI*radius){const a=p/radius;x=length/2+radius*Math.sin(a);z=21.53-radius*(1-Math.cos(a));heading=a;}
    else if((p-=PI*radius)<length){x=length/2-p;z=21.53-radius*2;heading=PI;}
    else{const a=(p-length)/radius;x=-length/2-radius*Math.sin(a);z=21.53-radius*(1+Math.cos(a));heading=PI+a;}
    node.position.set(x,-.43+Math.sin(t*1.4)*.027,z);node.rotation.set(Math.sin(t*1.1)*.007,heading,Math.sin(t)*.005);
    wheel.rotation.z=t*1.24;
    const progress=(t-whistleAt)/2;
    const pulse=progress>=0&&progress<1?Math.sin(progress*PI):0;
    steam.position.set(1.58-progress*pulse*.63,5.22+progress*pulse*1.85,-.42);
    steam.scale.setScalar(pulse*1.28);
    passengers.forEach(animate=>animate(t));
    smoke.forEach((n,i)=>{const phase=(t*.29+(i%6)/6+Math.floor(i/6)*.11)%1;
      n.position.set(2.61-phase*(1.23+phase*1.50),7.09+phase*2.12,(i<6?-.89:.89)+Math.sin(phase*6+i)*.10);
      n.scale.setScalar(.41+phase*1.55);
      n.material.opacity=Math.sin(phase*PI)*(.54-phase*.29);
    });
    wakes.forEach((n,i)=>{const a=(t*.34+i/3)%1;n.position.set(-5.75-2.8*a,.045,0);n.scale.set(1.5,1,(.7+a*1.9)*Math.sin(a*PI));if(Math.abs(Math.sin(heading))>.12)n.scale.setScalar(0);});
  }};
}
function mooredSkiff(m){
  const n=m.node();
  hull(n,3.55,1.16);
  m.bind(n,()=>{
    m.box('#a98a5e',-.08,.65,0,2.65,.07,1.04);
    for(const z of [-.55,.55]){
      m.box('#738e80',-.11,.72,z,2.74,.22,.11);
      m.box('#cfbc8c',-.11,.845,z,2.76,.07,.12);
    }
    for(const x of [-.89,.22])m.box('#c8ac7e',x,.78,0,.32,.10,1.05);
    m.box('#99764e',-.3,.84,.19,1.73,.075,.08,0,-.22);
    m.box('#b89969',.66,.84,.40,.54,.07,.18,0,-.22);
    m.box('#81968d',.93,.80,-.12,.46,.31,.43);
    m.cyl('#a69366',-.65,.87,-.27,.28,.37);
  });
  m.cyl('#867254',-11.3,-.04,10.44,.26,1.15);
  m.beam('#a69267',[-11.3,.48,10.44],[-9.48,.37,12.38],.044);
  m.cyl('#8c785b',-5.47,-.03,10.24,.22,.99);
  m.beam('#a69267',[-5.47,.42,10.24],[-6.36,.28,12.65],.041);
  return t=>{n.position.set(-7.93,-.46+Math.sin(t*1.21)*.025,12.40);n.rotation.set(.01*Math.sin(t*.93),-.12+Math.sin(t*.39)*.009,.012*Math.cos(t));};
}
function streetcar(m){
  const n=m.node(),green='#3e634d',gold='#dabd76';
  m.bind(n,()=>{
    m.box('#414c40',0,.38,0,4.54,.37,1.20);
    for(const x of [-1.54,1.54])for(const z of [-.59,.59])m.part('cyl','#39453e',x,.28,z,.45,.14,.45,PI/2);
    m.box(green,0,.85,0,4.82,.78,1.48);m.box(gold,0,1.16,0,4.83,.095,1.52);
    m.box('#d8c297',0,1.65,0,4.66,.92,1.38);
    for(const s of [-1,1]){
      for(let j=0;j<8;j++){m.window('#465f59',-1.96+j*.56,1.67,s*.716,.44,.66,.05);m.box('#b39366',-1.96+j*.56,1.44,s*.746,.43,.04,.045);}
      for(const z of [-.39,0,.39])m.window('#526b61',s*2.36,1.66,z,.05,.65,.30);
      m.part('sphere','#ffdc8b',s*2.43,.90,0,.105,.21,.21);
      m.sign('Nº  972',0,.88,s*.753,.87,.28,'#395b46','#efd088',s<0?PI:0);
    }
    m.box('#806748',0,2.13,0,5.14,.19,1.73);
    m.box('#b79b6b',0,2.32,0,3.72,.23,1.14);
    m.box('#806b50',0,2.48,0,4.02,.11,1.28);
    m.beam('#4d5345',[.70,2.48,0],[-1.64,3.64,0],.070);
    m.sign('RIVERFRONT',2.421,1.98,0,.98,.24,'#38483e','#f4d194',PI/2);
  });
  return {node:n,move(t){
    const p=(t+19)%116;
    const move=a=>{const u=Math.min(1,Math.max(0,a));return u*u*(3-2*u);};
    n.position.set(p<58?-28+56*move((p-3)/50):28-56*move((p-61)/50),.15,7.85);
  }};
}
function car(m,z,start,color,direction=1) {
  const n=m.node();
  m.bind(n,()=>{
    m.box('#55594b',0,.21,0,2.15,.19,.86);
    m.box(color,0,.45,0,2.34,.36,.95);
    m.box(color,-.17,.75,0,1.26,.40,.84);
    for(const s of [-1,1]){
      for(const x of [-.76,.74])m.part('cyl','#40463c',x,.25,s*.47,.41,.12,.41,PI/2);
      for(const x of [-.47,.12])m.window('#566c67',x,.76,s*.435,.45,.27,.045);
      m.box('#d6be93',s*1.14,.59,0,.066,.14,.81);
    }
    m.box('#d1c8a7',-.17,1.01,0,1.40,.14,.94);
  });
  return t=>{const a=(t*.045+start)%TAU;n.position.set(Math.sin(a)*28,.14,z+Math.cos(a)*.37*direction);n.rotation.y=Math.cos(a)>0?0:PI;};
}
const clothes=['#c86d52','#d5a956','#527d78','#f2dfaa','#926581','#9bb9a2','#6d85a0','#ae665d','#d69a77'];
const skins=['#825e47','#ba8560','#8b654a','#c79b73','#715441','#d4ae8b'];
function person(m,{x,z,angle=0,walk=0,axis='x',task='walk',speed=1,parent=m.motion,y}) {
  const n=m.node(parent),skin=choose(skins),shirt=choose(clothes),trouser=choose(['#626a6c','#675742','#525f50','#7b695c']);
  const baseline=y??(task==='sit'?.12:.18),phase=range(0,TAU),s=range(.88,1.12);
  n.position.set(x,baseline,z);n.scale.setScalar(s);n.rotation.y=angle;
  m.bind(n,()=>{
    m.part('taper',shirt,0,.58,0,.34,.41,.22);
    m.ball(skin,0,.90,.015,.25,.28,.24);
    m.ball('#5e4d3f',0,.987,-.012,.26,.13,.23);
    if(random()<.40||task==='horn'){
      const hat=choose(['#e5c693','#ae9971','#65594b']);
      m.part('cyl',hat,0,1.013,0,.39,.046,.34);m.part('cyl',hat,0,1.074,0,.25,.13,.24);
    }
    if(task==='horn'){
      m.beam(brass,[.035,.87,.15],[.10,.88,.60],.063);
      m.part('cone',brass,.10,.88,.57,.28,.22,.28,-PI/2);
      m.part('round','#a28042',.10,.88,.696,.19,.018,.19,PI/2);
    }
    if(task==='tuba'){m.part('torus',brass,-.05,.61,.13,.56,.63,.50);m.beam(brass,[-.23,.61,.16],[-.25,1.17,.13],.10);m.part('cone',brass,-.26,1.2,.13,.39,.31,.39,PI);}
    if(task==='painter'){m.part('sphere','#b29366',-.25,.55,.20,.28,.07,.31);}
  });
  const legs=[],arms=[];
  for(const sign of [-1,1]){
    const leg=m.node(n);leg.position.set(sign*.082,.43,0);
    m.bind(leg,()=>{m.box(trouser,0,-.17,0,.121,.36,.14);m.ball('#4c4a3f',0,-.35,.05,.14,.10,.23);});
    if(task==='sit'){leg.rotation.x=-1.02;}
    legs.push(leg);
    const arm=m.node(n);arm.position.set(sign*.185,.72,0);
    m.bind(arm,()=>{m.box(shirt,0,-.076,0,.113,.18,.13);m.beam(skin,[0,-.15,0],[0,-.29,.06],.087);m.ball(skin,0,-.30,.065,.10);});
    arms.push(arm);
  }
  return t=>{
    if(walk>0){
      // Walk each segment in both directions, easing to a stop to turn.
      const u=t*speed*.105+phase,delta=Math.sin(u)*walk,velocity=Math.cos(u),gait=Math.sin(t*5.0*speed+phase)*Math.min(1,Math.abs(velocity)*4);
      n.position.set(x+(axis==='x'?delta:0),baseline+Math.abs(gait)*.036,z+(axis==='z'?delta:0));
      const turn=Math.tanh(velocity*9);
      n.rotation.y=angle+(axis==='x'?turn*PI/2:(1-turn)*PI/2);
      legs[0].rotation.x=gait*.57;legs[1].rotation.x=-gait*.57;arms[0].rotation.x=-gait*.45;arms[1].rotation.x=gait*.45;
    }else{
      const v=Math.sin(t*1.55+phase);
      n.rotation.z=v*.019;
      if(task==='horn'||task==='tuba'){arms[0].rotation.x=-1.35+v*.04;arms[1].rotation.x=-1.15-v*.045;}
      else if(task==='painter'){arms[1].rotation.x=-1.35+v*.33;arms[0].rotation.x=-.53;}
      else {arms[0].rotation.x=-.24+.14*v;arms[1].rotation.x=-.24-v*.13;}
    }
  };
}
function artists(m,actors){
  for(let j=0;j<3;j++){
    const x=-6.8+j*2.30,z=5.15;
    m.beam('#977448',[x-.31,.16,z],[x+.04,1.42,z-.15],.07);
    m.beam('#977448',[x+.32,.16,z],[x-.02,1.42,z-.15],.07);
    m.beam('#977448',[x,1.29,z-.10],[x,.14,z-.59],.07);
    m.box('#9b7850',x,.93,z+.017,.69,.75,.10,-.12);
    m.box('#efc991',x,.93,z+.079,.58,.62,.06,-.12);
    m.box(['#8aa297','#8c9ab0','#d3a181'][j],x,.98,z+.122,.49,.36,.02,-.12);
    m.part('roof','#657d6b',x,.78,z+.14,.48,.17,.018);
    actors.push(person(m,{x:x+.16,z:z+.79,angle:PI,task:'painter'}));
  }
  for(let j=0;j<3;j++)actors.push(person(m,{x:1.34+j*.78,z:3.97-Math.sin(j)*.27,angle:-.30+j*.18,task:j===2?'tuba':'horn'}));
}
function birds(m){
  const flock=[];
  for(let j=0;j<6;j++) {
    const n=m.node(),wings=[];
    m.bind(n,()=>{m.ball('#e4dfc3',0,0,0,.18,.14,.49);m.part('cone','#bc9c66',0,0,.27,.092,.13,.092,PI/2);});
    for(const s of [-1,1]){
      const wing=m.node(n);wings.push(wing);
      m.bind(wing,()=>{m.part('tuft','#e6e1c8',s*.28,.02,-.01,.61,.12,.28);m.part('tuft','#77847a',s*.56,.015,-.085,.24,.062,.19,0,s*.43);});
    }
    flock.push({n,wings});
  }
  return t=>flock.forEach(({n,wings},i)=>{
    const a=t*.070+i*.12;
    n.position.set(Math.sin(a)*16-7+i*.89,5.15+i*.39+Math.sin(a*2+i)*.46,12.3+Math.cos(a)*4.8+i*.5);
    n.rotation.y=Math.atan2(Math.cos(a)*16,-Math.sin(a)*4.8);
    const flap=Math.sin(t*4.7+i*1.8)*.49;
    wings[0].rotation.z=flap;wings[1].rotation.z=-flap;
  });
}
export function makeLife(m){
  const steamer=boat(m),trolley=streetcar(m), actors=[steamer.move,trolley.move,mooredSkiff(m),car(m,-7.12,.8,'#b97558'),car(m,-15.20,2.9,'#8ca794'),birds(m)];
  artists(m,actors);
  for(let i=0;i<22;i++){
    const side=i%2?1:-1, row=i%4;
    actors.push(person(m,{x:row<2?range(-25,25):side*11.84,z:row<2?(row===0?6.97:8.76):range(-5.48,2.9),walk:range(.65,3.21),axis:row<2?'x':'z',speed:range(.68,1.19)}));
  }
  for(const [x,z,axis,len] of [[0,1.45,'z',2.36],[.46,-3.31,'z',1.40],[-3,-5.25,'x',2.64],[5.6,4.35,'x',2.4],[-7.1,-6.21,'x',2.80],[8.60,-6.48,'x',1.84],[25.2,3.56,'x',3.38],[20.1,3.64,'x',1.26],[13.54,11.4,'x',2.64],[18.7,-6.65,'x',2.42],[-19,-6.0,'x',2.66]]){
    actors.push(person(m,{x,z,walk:len,axis,speed:range(.72,1.13)}));
  }
  for(const [x,z,a] of [[-1.67,3.72,1.19],[-1.22,3.05,.80],[3.9,3.29,-.89],[5.76,11.04,-.41],[9.8,11.67,.44],[26.1,3.64,PI],[23.81,3.96,PI],[-18.71,3.83,-.72],[-6.39,5.82,-.6],[25.37,-1.26,1.67],[-15.30,8.71,-1.08],[16.77,11.61,-.70]]){
    actors.push(person(m,{x,z,angle:a,task:'chat'}));
  }
  for(const [x,z,a] of [[-3.8,-1.62,-.36],[3.70,.55,PI-.36],[-18.91,8.96,PI],[21.75,8.96,PI]])actors.push(person(m,{x,z,angle:a,task:'sit'}));
  return {steamer:steamer.node,trolley:trolley.node,whistle:steamer.whistle,update(t){actors.forEach(fn=>fn(t));m.update();}};
}
