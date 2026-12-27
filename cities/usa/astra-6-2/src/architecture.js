import {PI, choose, range} from './model.js';

const iron='#283e36', glass='#394f4d', cream='#f1d9a5', pale='#f8e6bf';
const slate=['#536b75','#718484','#787d70','#9d765e','#667a82','#8c7567','#7b8789'];
const facades=['#ce744e','#dcae6e','#d09884','#93a99a','#b18e9d','#b6b679','#d9ad83','#acbdab'];
const shutters=['#325d4e','#456652','#665445','#45616a','#55604e'];

export function fence(m,x1,z1,x2,z2,y=0,h=.86,ornate=false) {
  const length=Math.hypot(x2-x1,z2-z1), angle=Math.atan2(-(z2-z1),x2-x1);
  m.at((x1+x2)/2,y,(z1+z2)/2,angle,()=>{
    for(const ht of [.28*h,.84*h])m.box(iron,0,ht,0,length,.055,.06);
    const count=Math.max(1,Math.round(length/(ornate?.31:.44)));
    for(let i=0;i<=count;i++){
      const x=length*(i/count-.5),post=i%5===0;
      m.box(iron,x,h*.53,0,post?.083:.038,h*1.04,post?.083:.038);
      if(post||ornate)m.part('pyramid',iron,x,h*1.08,0,post?.15:.10,.14,post?.15:.10);
    }
  });
}
function gallery(m,w,y,z,depth,flowers) {
  m.box('#6c5743',0,y-.09,z-depth*.5,w+.32,.2,depth);
  m.box('#d0aa83',0,y,z,w+.35,.12,.15);
  m.box(iron,0,y+.83,z,w+.24,.08,.08);
  m.box(iron,0,y+.26,z,w+.24,.063,.055);
  const count=Math.ceil(w/.26);
  for(let k=0;k<=count;k++){
    const x=w*(k/count-.5);
    m.box(iron,x,y+.51,z,.04,.59,.035);
    if(k%2===0)m.part('torus',iron,x,y+.56,z,.24,.39,.16);
  }
  for(const side of [-1,1]) {
    m.box(iron,side*w/2,y+.83,z-depth/2,.07,.08,depth);
    for(let i=0;i<4;i++)m.box(iron,side*w/2,y+.48,z-depth*i/4,.045,.69,.045);
  }
  if(flowers)for(const xx of [-w*.32,w*.28]){
    m.box('#996046',xx,y+.63,z+.07,.8,.22,.21);
    for(let k=-1;k<=1;k++){m.ball('#426744',xx+k*.22,y+.80,z+.1,.35,.25,.29);m.ball(k%2?'#e69a82':'#b75e63',xx+k*.2,y+.9,z+.12,.12);}
  }
}
function shutterWindow(m,x,y,z,w,h,shut,arched=false) {
  m.box('#6e654e',x,y,z,w+.16,h+.17,.095);
  if(arched)m.part('arch',pale,x,y-h/2,z+.06,w+.27,h+.28,.12);
  m.window(glass,x,y,z+.102,w,h,.10);
  m.box(cream,x,y,z+.16,.052,h,.055);
  m.box(cream,x,y+.04,z+.16,w,.055,.055);
  m.box(pale,x,y-h/2-.05,z+.13,w+.22,.10,.24);
  for(const s of [-1,1]){
    m.box(shut,x+s*w*.76,y,z+.07,w*.41,h+.04,.13);
    for(const t of [-.32,-.19,-.06,.07,.20,.33])m.box('#263e35',x+s*w*.76,y+h*t,z+.143,w*.32,.034,.025);
  }
}
export function house(m,x,z,w,d,h,rot=0,opts={}) {
  const wall=opts.wall||choose(facades), shutter=opts.shutter||choose(shutters), roof=opts.roof||choose(slate);
  const floors=opts.floors||(h>3.2?2:1), bays=opts.bays||Math.max(2,Math.round(w/1.6)), front=d/2;
  m.at(x,.06,z,rot,()=>{
    m.box('#8f816a',0,.15,0,w+.20,.3,d+.23);
    m.box(wall,0,h/2+.2,0,w,h,d);
    const floorH=h/floors;
    for(let f=0;f<floors;f++)for(let j=0;j<bays;j++){
      const xx=(j+.5-bays/2)*w/bays, yy=f*floorH+floorH*.50+.2;
      if(!f && j===Math.floor(bays/2)){
        m.box(cream,xx,1.10,front+.05,.98,1.91,.13);
        m.box(shutter,xx,1.04,front+.13,.76,1.76,.13);
        m.window(glass,xx,1.40,front+.21,.53,.72,.04);
        m.box('#c19a61',xx+.23,.86,front+.24,.07,.07,.04);
      }else shutterWindow(m,xx,yy,front+.03,Math.min(.72,w/bays*.45),Math.min(1.38,floorH*.64),shutter);
    }
    for(const side of [-1,1])for(let j=0;j<2;j++)for(let f=0;f<floors;f++){
      const zz=(j-.5)*d*.46,yy=(f+.5)*floorH+.2;
      m.box(cream,side*(w/2+.014),yy,zz,.08,1.16,.72);
      m.window(glass,side*(w/2+.06),yy,zz,.05,1,.56);
      m.box(cream,side*(w/2+.10),yy,zz,.04,.054,.63);
    }
    // Service doors, shuttered rear windows, and drainpipes also reward a full orbit.
    m.at(0,0,-front,PI,()=>{
      for(let j=0;j<bays;j++){
        const xx=(j+.5-bays/2)*w/bays;
        if(floors>1)shutterWindow(m,xx,floorH*1.49+.17,.025,.64,1.1,shutter);
        if(j===0){
          m.box(cream,xx,1.0,.032,.88,1.72,.07);
          m.box(shutter,xx,.99,.078,.69,1.55,.05);
          m.window(glass,xx,1.28,.113,.47,.53,.04);
        }else {
          m.box(cream,xx,1.12,.046,.72,1.10,.08);
          m.window(glass,xx,1.12,.098,.57,.91,.04);
          m.box(shutter,xx,1.10,.125,.60,.06,.03);
        }
      }
      m.cyl('#817c68',w*.47,h*.5,.12,.09,h);
    });
    m.box(cream,0,h+.11,0,w+.36,.17,d+.33);
    m.box('#716651',0,h+.30,0,w+.50,.20,d+.45);
    const roofH=opts.low?.53:Math.min(d*.30,1.16);
    if(opts.flat){
      m.box(roof,0,h+.45,0,w+.18,.2,d+.12);
      for(const s of [-1,1]){
        m.box(wall,0,h+.57,s*d/2,w,.40,.16);
        m.box(cream,0,h+.80,s*d/2,w+.1,.08,.22);
      }
    }else{
      m.part('roof',roof,0,h+.40,0,d+.47,roofH,w+.46,0,PI/2);
      m.box('#a9a497',0,h+roofH+.40,0,w+.50,.1,.11);
      const halfDepth=(d+.47)/2, pitch=Math.atan2(roofH,halfDepth);
      const slopeLength=Math.hypot(halfDepth,roofH);
      for(const side of [-1,1]){
        // Raised sheet-metal joins and a painted fascia catch the grazing light.
        for(let j=1;j<=Math.floor(w/.57);j++)
          m.box(roof,-w/2+j*.55,h+.425+roofH/2,side*halfDepth/2,.052,.048,slopeLength,side*pitch);
        m.box(pale,0,h+.38,side*halfDepth,w+.49,.103,.10);
        m.part('roof',wall,side*(w*.5+.012),h+.399,0,d-.02,roofH*.91,.070,0,PI/2);
      }
      if(opts.dormers||w>5)for(let j=0;j<bays;j+=2) {
        const xx=(j+.5-bays/2)*w/bays;
        m.box(pale,xx,h+.76,front*.50,.70,.73,.67);
        m.window(glass,xx,h+.80,front*.50+.35,.43,.50,.05);
        m.part('roof',roof,xx,h+1.12,front*.50,.93,.37,.88);
      }
    }
    if(opts.gallery!==false){
      const by=floors>1?floorH+.10:h+.2;
      for(const px of [-1,0,1]) {
        const xx=px*(w/2-.10);
        m.cyl(iron,xx,by*.5,front+.88,.095,by);
        if(floors>1) {
          m.cyl(iron,xx,(h+by)/2,front+.88,.085,h-by);
          for(const a of [-1,1])if(Math.abs(xx+a*.29)<w/2)m.beam(iron,[xx,by-.38,front+.88],[xx+a*.41,by-.02,front+.88],.06);
        }
      }
      if(floors>1)gallery(m,w,by,front+.91,.97,true);
      const awning=opts.awning||['#677e70','#ac7451','#6c7e76','#738881'][bays%4];
      m.box(awning,0,h+.06,front+.48,w+.53,.13,1.30,.14);
      m.box(pale,0,h-.085,front+1.11,w+.48,.13,.09);
    }
    if(opts.sign)m.sign(opts.sign,0,floorH+.01,front+(opts.gallery===false?.16:1.00),Math.min(w-.3,3.6),.42,'#344c41','#ffdf99');
    if(!opts.low){
      m.box('#af7756',w*.32,h+roofH+.25,-d*.18,.43,1.18,.52);
      m.box('#d9a181',w*.32,h+roofH+.87,-d*.18,.54,.13,.62);
    }
  });
}

function cross(m,x,base,z,size) {
  m.box('#725735',x,base+size*.50,z,.083,size,.08);
  m.box('#80643b',x,base+size*.66,z,size*.61,.08,.09);
}
function cathedral(m) {
  const ivory='#efe4c8', white='#fff1cf', shadow='#c1b89e',roof='#536a6b';
  m.at(0,.08,-11.05,0,()=>{
    const f=3.3;
    m.box(shadow,0,.25,0,9.6,.48,7.6);
    m.box(ivory,0,2.72,0,9.2,5.24,7.2);
    m.part('roof',roof,0,5.32,-.20,8.4,2.44,7.4);
    m.part('roof',white,0,5.01,f+.24,6,2.38,.49);
    for(const s of [-1,1])for(let j=0;j<3;j++){
      m.at(s*4.62,0,-2.5+j*2.1,s*PI/2,()=>{
        m.part('arch','#c7bda4',0,.82,0,1.14,2.88,.12);
        m.part('arch',glass,0,1.02,.12,.86,2.47,.14);
        m.box(cream,0,2.04,.22,.078,1.98,.06);
      });
    }
    for(const xx of [-1.74,0,1.74]){
      m.part('arch',shadow,xx,.32,f+.47,1.64,2.9,.35);
      m.part('arch',white,xx,.32,f+.67,1.50,2.74,.22);
      m.part('arch','#48574b',xx,.32,f+.79,1.08,2.36,.12);
      m.box('#91704e',xx,.99,f+.88,.84,1.40,.09);
      m.box('#c0a474',xx,.99,f+.94,.05,1.32,.035);
    }
    for(const xx of [-2.63,-.87,.87,2.63]){
      m.box(white,xx,1.9,f+.78,.29,3.20,.35);
      m.box(shadow,xx,3.46,f+.78,.47,.15,.45);
    }
    m.box(white,0,3.65,f+.67,5.8,.32,.68);
    for(const x of [-1.75,1.75]){
      m.part('arch',shadow,x,4.06,f+.47,.88,1.23,.14);
      m.part('arch',glass,x,4.18,f+.56,.63,.98,.13);
    }
    for(const s of [-1,1]){
      const x=s*3.78,z=f-.03;
      m.box(ivory,x,3.44,z,1.95,6.55,2.1);
      for(const off of [-.85,.85])m.box(white,x+off,3.4,z+1.04,.18,6.3,.24);
      m.box(shadow,x,5.20,z,2.12,.19,2.29);
      m.part('arch',glass,x,5.55,z+1.07,.75,1.01,.10);
      for(let j=0;j<5;j++)m.box('#a8ac96',x,5.67+j*.13,z+1.15,.64,.035,.045);
      m.box(white,x,6.75,z,2.28,.25,2.40);
      m.part('taper',roof,x,7.18,z,2.42,.72,2.50);
      m.part('oct',ivory,x,7.80,z,1.21,.65,1.21);
      m.part('cone',roof,x,9.65,z,1.67,3.25,1.67);
      m.ball('#b8a46e',x,11.25,z,.18);cross(m,x,11.26,z,.56);
    }
    const z=2.57;
    m.box(ivory,0,7.28,z,2.49,4.79,2.43);
    m.box(white,0,6.26,z,2.79,.22,2.72);
    for(const q of [0,1,-1,2]) {
      m.at(0,0,z,q*PI/2,()=>{
        m.part('arch','#a89c82',0,6.70,1.24,1.34,2.2,.14);
        m.part('arch','#46564c',0,6.88,1.33,1.09,1.86,.12);
        for(let i=0;i<6;i++)m.box('#a3a18a',0,7.02+i*.20,1.43,1.02,.065,.05);
        m.box(white,0,7.59,1.47,.09,1.56,.10);
      });
    }
    m.box(white,0,9.30,z,2.95,.28,2.84);
    m.box(ivory,0,10.08,z,2.52,1.47,2.50);
    for(let a=0;a<4;a++)m.at(0,0,z,a*PI/2,()=>{
      m.part('round','#776950',0,10.12,1.28,1.13,.10,1.13,PI/2);
      m.part('round','#f8ebc9',0,10.12,1.35,.93,.06,.93,PI/2);
      m.beam('#394942',[0,10.12,1.41],[-.22,10.34,1.41],.056);
      m.beam('#394942',[0,10.12,1.41],[.29,10.22,1.41],.050);
    });
    m.box(white,0,10.93,z,2.87,.21,2.82);
    m.part('taper',roof,0,11.53,z,3.01,1.04,2.99);
    m.part('oct',ivory,0,12.34,z,1.66,.69,1.66);
    m.part('cone',roof,0,14.48,z,2.07,3.75,2.07);
    m.ball('#c4a468',0,16.36,z,.24);cross(m,0,16.46,z,.84);
    for(let i=0;i<3;i++)m.box('#d4c6a9',0,.09+i*.12,f+1.59-i*.30,9.60,.16,.93);
  });
}

function cabildo(m,x){
  const w=6.05,d=5.38,h=4.20;
  m.at(x,0,-11.33,0,()=>{
    m.box('#d9bb88',0,h/2,0,w,h,d);
    m.box('#c7ab83',0,.2,0,w+.3,.38,d+.25);
    for(let i=-2;i<=2;i++){
      m.part('arch','#6f6751',i*1.14,.32,d/2+.04,.88,1.78,.13);
      m.part('arch','#45574e',i*1.14,.39,d/2+.13,.65,1.49,.09);
      shutterWindow(m,i*1.15,3.14,d/2+.08,.52,1.16,'#567362',true);
    }
    m.box(pale,0,2.26,0,w+.21,.17,d+.24);
    m.box(pale,0,h+.04,0,w+.36,.23,d+.34);
    m.part('taper','#667779',0,4.98,0,w+.40,1.78,d+.38);
    m.box('#82908a',0,5.89,0,w*.69,.15,d*.7);
    for(const xx of [-1.74,0,1.74]){
      m.box(cream,xx,4.97,d*.43,.68,.86,.71);
      m.window(glass,xx,4.98,d*.43+.38,.46,.61,.05);
      m.part('roof','#75837e',xx,5.39,d*.43,.93,.32,.88);
    }
    m.part('oct',cream,0,6.17,0,1.40,.74,1.4);
    m.part('sphere','#657875',0,6.66,0,1.62,1.0,1.62);
    m.cyl('#bdac82',0,7.15,0,.11,.42);
  });
}
export function makeBuildings(m){
  cathedral(m);cabildo(m,-7.95);cabildo(m,7.95);
  // The long gallery fronts face the square from its two sides.
  for(const s of [-1,1]){
    for(let j=0;j<2;j++) house(m,s*14.37,-4.1+j*5.25,5.16,4.25,4.34,-s*PI/2,{
      wall:j%2?'#d18d71':'#c98367',shutter:'#315d4a',roof:'#637b79',dormers:true,bays:4,awning:'#748376'
    });
  }
  const names=['TOULOUSE','CAFÉ ROSE','ROYAL ANTIQUES','TABAC','BOULANGERIE','ÉPICERIE','FLEURISTE'];
  // Rear streets carry a mixture of townhouses, Creole cottages and small hotels.
  for(let i=0;i<11;i++){
    const x=(i-5)*5.52;
    house(m,x,-18.39,range(4.48,5.08),range(3.48,4.10),(i===1||i===8?6.25:range(3.35,5.15)),0,{
      floors:i===1||i===8?3:2,flat:i%4===0,dormers:i%3===1,roof:slate[(i*3+1)%slate.length],sign:i%3===0?names[i%names.length]:undefined
    });
  }
  for(const s of [-1,1]) {
    for(let i=0;i<3;i++){
      const x=s*(15.42+i*5.78);
      house(m,x,-10.67,range(4.58,5.25),range(3.76,4.59),range(3.60,5.37),0,{
        flat:i===1,wall:facades[(i+(s>0?4:0))%facades.length],sign:names[(i+(s>0?3:0))%names.length]
      });
    }
    house(m,s*20.31,-3.4,4.23,3.88,3.86,s*PI/2,{wall:s>0?'#d7a565':'#92a797',bays:3});
    house(m,s*26.42,-4.12,5.45,3.85,s>0?3.55:4.38,0,{shutter:'#4e6852',sign:s>0?'CAFÉ DU MONDE':'CHARTRES'});
  }
  house(m,-26.55,1.58,5.66,3.40,3.17,0,{wall:'#bf9a83',awning:'#638773',bays:4,sign:'RIVER EXCHANGE'});
  house(m,-20.1,1.65,4.07,3.18,3.29,0,{wall:'#d4b572',flat:true,sign:'CAFÉ'});
}
