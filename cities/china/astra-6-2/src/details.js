import {group,box,cyl,oval,rod,panel,rand,pick} from './model.js';
import {lantern,lattice} from './architecture.js';
const wood='#674a35',rail='#885d40';
export function teaBalcony(g,w,d,h){
  const z=d/2+.18,floor=h*.57;
  box(g,0,floor,z,w+.16,.15,.97,wood);
  for(let i=0;i<7;i++){
    const x=(i/6-.5)*(w-.08);
    box(g,x,floor-.14,z+.13,.12,.18,.78,rail);
    box(g,x,floor+.27,z+.43,.055,.51,.055,wood);
  }
  for(const dy of [.13,.44])box(g,0,floor+dy,z+.43,w+.05,.055,.075,wood);
  for(const x of [-w*.46,w*.46]){
    cyl(g,x,(h+.08)*.5,z+.43,.055,.075,h+.08,'#76563c',8);
    for(const dy of [.14,.44])box(g,x,floor+dy,z+.13,.06,.06,.61,wood);
  }
  for(let i=0;i<4;i++){
    const xx=(i-1.5)*w*.23;box(g,xx,h*.82,d/2+.08,w*.17,h*.30,.04,'#645242');
    lattice(g,xx,h*.82,d/2+.1,w*.13,h*.25);
  }
  const roof=group(g,0,h+.04,z+.01);
  for(let j=0;j<16;j++){
    const piece=box(roof,(j/15-.5)*w,0,0,w/15-.004,.075,.99,pick(['#596362','#626a65','#5c6866']));piece.rotation.x=.15;
  }
  for(const x of [-w*.48,w*.48])lantern(g,x,h-.29,z+.52,.168);
}
function jar(p,x,y,z,s,shade){
  cyl(p,x,y+s*.19,z,s*.23,s*.15,s*.38,shade,10);cyl(p,x,y+s*.43,z,s*.13,s*.23,s*.13,shade,10);
  cyl(p,x,y+s*.52,z,s*.14,s*.13,s*.065,shade,10);cyl(p,x,y+s*.555,z,s*.108,s*.11,.012,'#564e3e',10);
}
export function domestic(g,w,d,h,index){
  const z=d/2;
  if(index%4===0||index===15){
    for(const f of [-1,1]){
      box(g,f*.379,.87,z+.093,.098,.95,.017,'#a44735');
      for(let k=0;k<7;k++)box(g,f*.379,.55+k*.11,z+.105,.046,.019,.006,'#d7b57d');
    }
    box(g,0,1.44,z+.085,.78,.11,.018,'#aa4c37');
  }
  if(index%4===2){
    const end=group(g,w/2+.08,0,d*.12);end.rotation.y=Math.PI/2;
    for(const f of [-1,1]){
      const shutter=box(end,f*.50,h*.54,.04,.22,h*.38,.056,'#839287');shutter.rotation.y=f*.15;
      for(const dy of [-.12,.12])box(end,f*.50,h*.54+dy,.072,.20,.035,.02,'#626f68');
    }
  }
  if(index%3!==1){jar(g,w*.41,.02,z+.32,.75,pick(['#817153','#788d80','#976d4f']));jar(g,w*.41-.27,.02,z+.36,.48,'#9b7658');}
  if(index%5===0){
    const side=group(g,-w/2-.04,0,0);side.rotation.y=-Math.PI/2;
    rod(side,[-.51,.07,.26],[-.51,h*.79,0],.038,wood);rod(side,[-.14,.07,.26],[-.14,h*.79,0],.038,wood);
    for(let j=0;j<6;j++){const t=(j+.69)/7;rod(side,[-.51,.07+t*(h*.79-.07),.26*(1-t)],[-.14,.07+t*(h*.79-.07),.26*(1-t)],.026,wood);}
  }
}
export function clothCanopy(parent,x,y,z,angle=0){
  const g=group(parent,x,y,z);g.rotation.y=angle;
  for(const dx of [-.98,.98])for(const dz of [-.55,.55])rod(g,[dx,0,dz],[dx,1.63,dz],.038,'#916d44');
  for(let i=0;i<7;i++){
    const xx=-1.07+i*.31,shade=i%2?'#d6bc91':'#97725a';
    panel(g,[xx,1.69,-.65,xx+.30,1.69,-.65,xx+.30,1.86,0,xx,1.86,0,xx+.30,1.63,.68,xx,1.63,.68],[0,1,2,0,2,3,3,2,4,3,4,5],shade);
    box(g,xx+.15,1.56,.68,.30,.16,.035,shade);
  }
}
export function wisteria(p,x,y,z,length=3){
  const g=group(p,x,y,z),w=length/2,d=.67,h=1.62;
  for(const xx of [-w,w])for(const zz of [-d,d]){
    box(g,xx,h/2,zz,.10,h,.105,'#7d6b49');
    rod(g,[xx-.08,.03,zz],[xx+.08,h*.64,zz-.08],.050,'#796a4c');
    rod(g,[xx+.08,h*.64,zz-.08],[xx+.02,h+.13,zz],.044,'#786849');
  }
  for(const zz of [-d,d])box(g,0,h,zz,length+.38,.11,.12,'#8b7756');
  for(let j=0;j<9;j++)box(g,-w-.1+(length+.2)*j/8,h+.09,0,.07,.08,1.76,'#927c57');
  for(let j=0;j<64;j++){
    const xx=rand(-w-.14,w+.14),zz=rand(-d-.13,d+.13);
    oval(g,xx,h+rand(.12,.26),zz,rand(.12,.25),.10,rand(.12,.22),pick(['#718a5e','#7e9869','#a2a774']),'rock');
    if(j%2===0){
      const fall=rand(.18,.45),shade=pick(['#ac97b4','#ba9cb9','#bea9c7','#a28aa9']);
      for(let k=0;k<3;k++)oval(g,xx,h+.09-k*fall/3,zz,(.09-.018*k),fall*.32,(.09-.019*k),shade,'rock');
    }
  }
  box(g,0,.38,.26,length*.58,.1,.37,'#8e7152');
  for(const f of [-1,1])box(g,f*length*.23,.18,.26,.12,.36,.26,'#897b61');
}
export function banners(p,x,y,z,angle=0){
  const g=group(p,x,y,z);g.rotation.y=angle;
  rod(g,[0,0,0],[0,2.29,0],.038,'#7a6c4f');rod(g,[-.09,2.27,0],[.65,2.27,0],.03,'#8c7854');
  const vv=[],ii=[];
  for(let j=0;j<=8;j++){
    const yy=2.21-j*.121,zz=.065*Math.sin(j*.63)+.035*j;
    vv.push(.08,yy,zz,.58,yy-.025,zz+.035);if(j<8){const k=j*2;ii.push(k,k+1,k+2,k+1,k+3,k+2);}
  }
  panel(g,vv,ii,'#506d73');
  for(let j=0;j<4;j++)for(const f of [0,1,2]){const yy=2.11-j*.19,zz=.065*Math.sin((2.21-yy)/.121*.63)+.035*(2.21-yy)/.121+.03;
    oval(g,.17+f*.154,yy,zz,.035,.045,.013,'#c1cab5','rock');}
}
export function gardenFence(p,x,y,z,length,angle=0){
  const g=group(p,x,y,z);g.rotation.y=angle;
  for(let j=0;j<=Math.ceil(length/.20);j++){const xx=j/Math.ceil(length/.2)*length-length/2;cyl(g,xx,.27,0,.025,.035,.53+Math.sin(j*2)*.045,'#afa17a',6);}
  for(const yy of [.17,.4])box(g,0,yy,0,length,.046,.08,'#968867');
}
