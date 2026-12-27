import {group,box,cyl,oval,rod,panel,slab,inscription,rand,pick,TAU} from './model.js';
const timber='#49372e', stone='#c3c1ad', darkStone='#999f92';
const roofPalette=['#414b4e','#465052','#515858','#485252','#424d50'];
export const lanternLights=[];
export function lantern(p,x,y,z,s=.21){
  rod(p,[x,y+s*.96,z],[x,y+s*1.8,z],.013,'#503a29');
  const lamp=oval(p,x,y,z,s,s*.96,s,'#c75737','ball',true);lanternLights.push({lamp,s});
  for(const d of [-1,1])cyl(p,x,y+d*s*.81,z,s*.62,s*.62,s*.18,'#674b32');
  cyl(p,x,y-s*1.28,z,s*.09,s*.14,s*.4,'#d89542',5);
}
export function gableRoof(p,w,d,base,rise,color=pick(roofPalette)){
  const hw=w/2,hd=d/2;
  function height(x,t){return base+rise*Math.pow(1-t,1.42)+.16*Math.pow(Math.abs(x)/hw,5)*(.3+.7*t);}
  for(const sign of [-1,1]){
    const v=[],ids=[];const nx=10,nt=5;
    for(let i=0;i<=nx;i++)for(let j=0;j<=nt;j++){
      const x=(i/nx-.5)*w,t=j/nt;v.push(x,height(x,t),sign*hd*t);
      if(i<nx&&j<nt){let a=i*(nt+1)+j,b=a+nt+1;ids.push(a,a+1,b,b,a+1,b+1);}
    }
    panel(p,v,ids,color);
    const tiles=Math.ceil(w/.175);
    const ribs=[],indices=[];
    for(let k=0;k<=tiles;k++){
      const x=-hw+w*k/tiles, offset=ribs.length/3;
      for(let j=0;j<=nt;j++){
        const t=j/nt,z=sign*hd*t,y=height(x,t);
        ribs.push(x-.032,y+.009,z,x,y+.046,z,x+.032,y+.009,z);
        if(j<nt){const a=offset+j*3;indices.push(a,a+3,a+1,a+1,a+3,a+4,a+1,a+4,a+2,a+2,a+4,a+5);}
      }
    }
    panel(p,ribs,indices,'#687171');
    for(let i=0;i<10;i++){
      const a=-hw+w*i/10,b=-hw+w*(i+1)/10;
      rod(p,[a,height(a,1)-.025,sign*hd],[b,height(b,1)-.025,sign*hd],.058,'#525a58');
    }
    for(const x of [-hw,hw]){
      for(let j=0;j<5;j++)rod(p,[x,height(x,j/5),sign*hd*j/5],[x,height(x,(j+1)/5),sign*hd*(j+1)/5],.047,'#68716e');
    }
  }
  rod(p,[-hw,base+rise+.055,0],[hw,base+rise+.055,0],.082,'#707975',8);
  for(const x of [-hw,hw]) rod(p,[x,base+rise+.06,0],[x*1.016,base+rise+.17,0],.055,'#727975');
}
export function lattice(p,x,y,z,w,h){
  box(p,x,y,z,w+.12,h+.12,.06,timber);
  box(p,x,y,z+.04,w,h,.035,'#a48e67',true);
  for(let i=1;i<4;i++)box(p,x-w*.5+i*w/4,y,z+.075,.028,h,.025,timber);
  for(const t of [-.29,.2,.37])box(p,x,y+t*h,z+.075,w,.031,.025,timber);
  box(p,x,y-h*.56,z+.07,w+.18,.075,.15,'#7c7362');
}
export function house(p,x,y,z,w,d,h,ang=0,options={}){
  const g=group(p,x,y,z);g.rotation.y=ang;
  const wall=pick(['#e8e2cb','#eee9d8','#dbd8c8','#f0e8d4','#e2dfd0']),roof=pick(roofPalette);
  box(g,0,.12,0,w+.15,.24,d+.13,darkStone);
  box(g,0,h*.5+.12,0,w,h,d,wall);box(g,0,.32,0,w+.03,.17,d+.03,'#a2a497');
  const base=h+.1,rise=d*.31;
  gableRoof(g,w+.5,d+.64,base,rise,roof);
  for(const sign of [-1,1]){
    const xx=sign*w/2;
    panel(g,[xx,base,-d/2,xx,base,d/2,xx,base+rise,0],[0,1,2],wall);
    if(options.gable!==false){
      // Stepped firewalls end in tiny slate coping tiles.
      for(let i=-2;i<=2;i++){
        const depth=d/5,top=base+.36+(2-Math.abs(i))*(rise*.42);
        box(g,xx,base+(top-base)/2-.08,i*depth,.135,top-base+.16,depth+.04,wall);
        box(g,xx,top,i*depth,.25,.088,depth+.1,'#59625f');
      }
    }
    const end=group(g,xx+sign*.013,h*.54,0);end.rotation.y=sign*Math.PI/2;
    lattice(end,0,0,0,Math.min(.65,d*.32),h*.36);
  }
  const front=d/2+.025;
  box(g,0,.73,front,.61,1.36,.07,timber);box(g,0,.78,front+.04,.46,1.22,.04,'#816448');
  box(g,0,.75,front+.067,.025,1.19,.02,timber);oval(g,.09,.76,front+.1,.035,.035,.024,'#d0a361');
  const ww=Math.min(.7,w*.19);
  for(const sign of [-1,1]){lattice(g,sign*w*.318,Math.min(1.04,h*.59),front,ww,Math.min(.7,h*.45));}
  if(h>2.6){
    box(g,0,h*.6,0,w+.11,.1,d+.12,'#776a56');
    for(const dx of [-.33,0,.33])lattice(g,w*dx,h*.8,front,ww,.55);
  }
  if(options.shop){
    const canopy=box(g,0,1.53,front+.31,w*.86,.065,.76,options.awning||'#a77b49');canopy.rotation.x=.16;
    for(const sign of [-1,1])rod(g,[sign*w*.39,.12,front+.61],[sign*w*.39,1.5,front+.61],.036,timber);
    box(g,0,1.79,front+.06,w*.55,.31,.09,timber);
    inscription(g,options.shop,0,1.79,front+.115,w*.54,.28);
    lantern(g,w*.41,1.4,front+.6,.14);
  }
  return g;
}
export function radialRoof(p,n,r,base,rise,c){
  const v=[],idx=[],ribs=[],ri=[];
  for(let s=0;s<n;s++){
    const a=s*TAU/n+Math.PI/n,b=(s+1)*TAU/n+Math.PI/n,offset=v.length/3;
    function pt(u,t){
      const ex=Math.sin(a)*(1-u)+Math.sin(b)*u,ez=Math.cos(a)*(1-u)+Math.cos(b)*u;
      const rad=r*(.20+.80*t),lift=r*.135*Math.pow(Math.abs(u*2-1),2.5)*Math.pow(t,1.3);
      return [ex*rad,base+rise*Math.pow(1-t,1.65)+lift,ez*rad];
    }
    const nu=8,nt=5;
    for(let i=0;i<=nu;i++)for(let j=0;j<=nt;j++){
      v.push(...pt(i/nu,j/nt));
      if(i<nu&&j<nt){let a=offset+i*(nt+1)+j,b=a+nt+1;idx.push(a,a+1,b,b,a+1,b+1);}
    }
    for(let i=0;i<=nu;i++){
      const u=i/nu,k=ribs.length/3;
      for(let j=0;j<=nt;j++){
        const q=pt(u,j/nt),a=pt(u-.012,j/nt),b=pt(u+.012,j/nt);
        ribs.push(a[0],a[1]+.012,a[2],q[0],q[1]+.036,q[2],b[0],b[1]+.012,b[2]);
        if(j<nt){const h=k+j*3;ri.push(h,h+3,h+1,h+1,h+3,h+4,h+1,h+4,h+2,h+2,h+4,h+5);}
      }
      if(i<nu){const a=pt(u,1),b=pt((i+1)/nu,1);rod(p,a,b,.04,'#55605b',5);}
    }
    const tip=pt(0,1);
    rod(p,[tip[0]*.96,tip[1]-.03,tip[2]*.96],[tip[0]*1.035,tip[1]+r*.095,tip[2]*1.035],.053,'#69736c',6,.02);
  }
  panel(p,v,idx,c);panel(p,ribs,ri,'#68726d');
}
export function pagoda(p,x,y,z){
  const g=group(p,x,y,z);g.rotation.z=-.038;g.scale.y=.89;
  let base=.25;
  cyl(g,0,.12,0,2.04,2.14,.24,'#c3bca3',8).rotation.y=Math.PI/8;
  for(let tier=0;tier<7;tier++){
    const r=1.59-tier*.113,h=1.64-tier*.081,side=r*Math.cos(Math.PI/8);
    const body=cyl(g,0,base+h/2,0,r*.965,r,h,pick(['#b6a580','#c1b08b','#beab88']),8);
    body.rotation.y=Math.PI/8;
    for(let s=0;s<8;s++){
      const a=s*TAU/8,face=group(g,Math.sin(a)*side,base,Math.cos(a)*side);face.rotation.y=a;
      const ww=r*.4,wh=h*.56;
      box(face,0,h*.46,.018,ww+.115,wh+.06,.07,'#967f5f');
      oval(face,0,h*.46+wh*.5,.062,ww*.59,ww*.50,.042,'#967f5f');
      box(face,0,h*.46,.07,ww*.78,wh,.05,'#49473b');
      oval(face,0,h*.46+wh*.49,.08,ww*.39,ww*.36,.044,'#49473b');
      box(face,0,h*.19,.09,ww+.11,.09,.15,'#c9ba96');
      if((s+tier)%3===0){
        box(face,0,h*.43,.104,ww*.36,wh*.63,.018,'#635c45',true);
        box(face,0,h*.43,.119,.025,wh*.65,.014,'#594e3a');
      }
      for(const f of [-1,1]){
        box(face,f*r*.31,h*.52,.01,.09,h*.9,.10,'#a68e6c');
        box(face,f*r*.28,h*.88,.095,.12,.12,.14,'#aa9775');
      }
    }
    cyl(g,0,base+h-.15,0,r*1.014,r*.987,.15,'#aa9b7c',8).rotation.y=Math.PI/8;
    radialRoof(g,8,r*1.23,base+h-.08,.51-tier*.03,'#505d56');
    base+=h+.15;
  }
  cyl(g,0,base+.22,0,.10,.25,.55,'#5d6454',8);
  for(let i=0;i<3;i++)oval(g,0,base+.49+i*.17,0,.16-i*.023,.085,.16-i*.023,'#99885d');
  rod(g,[0,base+.48,0],[0,base+1.04,0],.044,'#625b41',7,.007);
}
export function pavilion(p,x,y,z,r=1.5){
  const g=group(p,x,y,z);
  cyl(g,0,.12,0,r,r*1.12,.24,stone,6);
  for(let s=0;s<6;s++){
    const a=s*TAU/6+Math.PI/6;const px=Math.sin(a)*r*.78,pz=Math.cos(a)*r*.78;
    cyl(g,px,1.10,pz,.074,.085,1.88,'#88503b',8);
    const b=a+TAU/6,px2=Math.sin(b)*r*.78,pz2=Math.cos(b)*r*.78;
    if(s!==0&&s!==3) for(const h of [.42,.67])rod(g,[px,h,pz],[px2,h,pz2],.048,'#855437');
  }
  radialRoof(g,6,r*1.30,2.03,1.03,'#4e6056');
  cyl(g,0,3.11,0,.05,.14,.26,'#62664c',8);oval(g,0,3.26,0,.083,.11,.083,'#867954');
  lantern(g,0,1.77,0,.18);return g;
}
export function bridge(p,x,z,length,width,turn=0){
  const g=group(p,x,0,z);g.rotation.y=turn;
  const span=length/2,opening=span*.80,peak=1.69+length*.035;
  const top=t=>.78+(peak-.78)*(1-Math.pow(Math.abs(t)/span,1.65));
  const bottom=t=>Math.abs(t)<opening?-.08+(peak-.44)*Math.sqrt(Math.max(0,1-Math.pow(t/opening,2))):-.10;
  const v=[],ids=[];const segments=34;
  for(let j=0;j<=segments;j++){
    const t=(j/segments*2-1)*span;
    v.push(-width/2,bottom(t),t,-width/2,top(t),t,width/2,top(t),t,width/2,bottom(t),t);
    if(j<segments)for(let f=0;f<4;f++){const a=j*4+f,b=j*4+(f+1)%4;ids.push(a,b,a+4,b,b+4,a+4);}
  }
  panel(g,v,ids,'#a6a99d');
  for(const side of [-1,1]){
    const front=side*(width/2+.014);
    for(let j=0;j<19;j++){
      let a=Math.PI*j/19+.008,b=Math.PI*(j+1)/19-.008;
      function arch(t,outer){return [front,-.08+(peak-.44+(outer?.22:0))*Math.sin(t),(opening+(outer?.21:0))*Math.cos(t)];}
      panel(g,[...arch(a,false),...arch(b,false),...arch(b,true),...arch(a,true)],[0,1,2,0,2,3],pick(['#c4c4b0','#d4d0b9','#bdbfad']));
    }
    const xp=side*(width/2-.07),num=10;
    for(let j=0;j<=num;j++){
      const t=(j/num*2-1)*span,h=top(t);
      box(g,xp,h+.22,t,.14,.45,.15,'#bebfae');
      box(g,xp,h+.46,t,.19,.08,.20,'#d2cfb8');
      if(j<num){
        const t2=t+length/num,h2=top(t2);
        for(const offset of [.16,.37])rod(g,[xp,h+offset,t],[xp,h2+offset,t2],.057,'#c5c5b1',6);
      }
    }
  }
  for(let j=0;j<28;j++){
    const t=(j/28*2-1)*span+.5*length/28;box(g,0,top(t)+.008,t,width-.12,.055,length/28*.96,pick(['#c5c6b4','#cccab5','#bebfaf']));
  }
}
export function moonWall(p,x,y,z,w=4.2){
  const g=group(p,x,y,z),r=.66,cy=.72,h=1.68;
  for(const d of [-1,1])box(g,d*(w/4+r/2),h/2,0,w/2-r,h,.22,'#e8e5d1');
  for(let i=0;i<22;i++){
    const x1=-r+2*r*i/22,x2=x1+2*r/22;
    const ys=x=>Math.sqrt(Math.max(0,r*r-x*x));
    for(const sign of [-1,1]){
      const y1=cy+sign*ys(x1),y2=cy+sign*ys(x2),edge=sign===1?h:0;
      for(const zz of [-.11,.11])panel(g,[x1,edge,zz,x1,y1,zz,x2,y2,zz,x2,edge,zz],[0,1,2,0,2,3],'#e8e5d1');
      panel(g,[x1,y1,-.11,x1,y1,.11,x2,y2,.11,x2,y2,-.11],[0,1,2,0,2,3],'#929888');
      rod(g,[x1,y1,.12],[x2,y2,.12],.05,'#858d81');
    }
  }
  box(g,0,h+.03,0,w+.16,.13,.38,'#606c63');
}
