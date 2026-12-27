const paths={
  sound:'<path d="M4 10v4h4l5 4V6l-5 4H4Z"/><path d="m17 10 4 4m0-4-4 4"/>',
  on:'<path d="M3 10v4h4l5 4V6l-5 4H3Z"/><path d="M16 9a5 5 0 0 1 0 6m3-9a9 9 0 0 1 0 12"/>',
  book:'<path d="M12 6q-5-3-9-1v13q4-2 9 1 5-3 9-1V5q-4-2-9 1Zm0 0v13"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  sunset:'<path d="M3 17h18M5 20h14M7 14a5 5 0 0 1 10 0m-5-8V3m-7 7L3 8m16 2 2-2"/>',
  moon:'<path d="M19.5 15A8 8 0 0 1 9 4a8.4 8.4 0 1 0 10.5 11Z"/><path d="m17 3 .4 1.6L19 5l-1.6.4L17 7l-.4-1.6L15 5l1.6-.4Z"/>',
  chevron:'<path d="m6 9 6 6 6-6"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',
  frame:'<path d="M8 4H4v4m12-4h4v4M4 16v4h4m8 0h4v-4"/><path d="m7 11 5-3 5 3-5 3Zm0 0v5l5 3 5-3v-5m-5 3v5"/>',
  pin:'<path d="M18.5 10c0 5-6.5 11-6.5 11s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0Z"/><circle cx="12" cy="10" r="2.1"/>',
  orbit:'<ellipse cx="12" cy="12" rx="10" ry="4.4" transform="rotate(-28 12 12)"/><path d="M7 15c0 4 2 6 4 6s5-5 5-10-2-8-4-8-4 3-4.5 6"/><circle cx="12" cy="12" r="1"/>',
  x:'<path d="m6 6 12 12m0-12L6 18"/>',arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>'
};
export const svg=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[k]+'</svg>';
export const hydrate=()=>document.querySelectorAll('i[data-icon]').forEach(e=>e.innerHTML=svg(e.dataset.icon));
export const stops=[
  {name:'City overview',short:'The complete miniature',point:[0,0,0]},
  {name:'Tiger Hill Pagoda',short:'A leaning, seven-story brick pagoda',text:'Seven octagonal stories rise above Tiger Hill. Look closely at the brick tower and you can see its gentle lean.',point:[-9.13,13.59,-6.10],target:[-9.3,6.67,-5.9],yaw:.63,pitch:.31,span:16.2},
  {name:'Canal quarter',short:'Stone arches and sculling boats',text:'Sculling boats slip beneath the stone arch. Along the quay, neighbors trade produce, hang laundry, and stop for tea.',point:[-1.0,2.44,2.08],target:[-.85,1.7,1.51],yaw:1.03,pitch:.42,span:13.0},
  {name:'Moon Gate Garden',short:'A pavilion beyond a circular doorway',text:'A moon gate frames the garden path. Beyond it, a six-sided pavilion looks over a pond edged with pale scholar’s rocks.',point:[12.21,4.1,-7.64],target:[11.72,1.93,-5.33],yaw:.38,pitch:.52,span:12.0}
];
export function drawCard(c,id){
  c.width=180;c.height=124;
  const q=c.getContext('2d');q.scale(1.5,1.5);
  const palettes=[['#e6e4cc','#bdc7aa'],['#e5e6ce','#bfc6a6'],['#dbe4d8','#a5beae'],['#e7e4d2','#b8c3a5']];
  const [bg,dark]=palettes[id];q.fillStyle=bg;q.fillRect(0,0,120,83);q.lineJoin='round';q.lineCap='round';
  function shape(points,fill,stroke='#647668',w=1){q.beginPath();points.forEach(([x,y],j)=>j?q.lineTo(x,y):q.moveTo(x,y));q.closePath();q.fillStyle=fill;q.fill();if(stroke){q.lineWidth=w;q.strokeStyle=stroke;q.stroke();}}
  function line(ps,col='#768574',w=1){q.beginPath();ps.forEach(([x,y],j)=>j?q.lineTo(x,y):q.moveTo(x,y));q.lineWidth=w;q.strokeStyle=col;q.stroke();}
  function circle(x,y,r,col){q.fillStyle=col;q.beginPath();q.arc(x,y,r,0,Math.PI*2);q.fill();}
  let s=177+id;const rnd=()=>((s=s*16807%2147483647)/2147483647);
  for(let j=0;j<360;j++)circle(rnd()*120,rnd()*83,.45,'#8b97772a');
  for(let j=0;j<4;j++){const y=47+j*5;line([[0,y],[14,y-3],[30,y+1],[54,y-3],[83,y],[106,y-4],[120,y-2]],'#a1b09466',.7);}
  function roof(x,y,w,h){shape([[x-w,y+1],[x-w*.65,y-2],[x,y-h],[x+w*.65,y-2],[x+w,y],[x+w*.54,y+3],[x,y+5],[x-w*.55,y+3]],'#677d70','#5d7165',.9);}
  function pag(x,y,h){for(let j=0;j<6;j++){const w=h*(.28-.026*j),yy=y-j*h*.132;shape([[x-w*.62,yy],[x-w*.62,yy-h*.12],[x+w*.62,yy-h*.12],[x+w*.62,yy]],'#ccbb94');circle(x,yy-h*.05,w*.14,'#7e7b63');roof(x,yy-h*.108,w,h*.076);}line([[x,y-h*.91],[x,y-h*.99]],'#6a735f',1.2);}
  function home(x,y,s){shape([[x-11*s,y],[x-11*s,y-10*s],[x+2*s,y-14*s],[x+14*s,y-8*s],[x+14*s,y+1*s],[x,y+5*s]],'#e9e4c9');shape([[x-14*s,y-10*s],[x-4*s,y-19*s],[x+11*s,y-15*s],[x+17*s,y-7*s],[x+2*s,y-8*s]],'#728277');line([[x+2*s,y-6*s],[x+2*s,y+3*s]],'#a3a58e',.7);shape([[x-6*s,y-6*s],[x-2*s,y-6*s],[x-2*s,y],[x-6*s,y]],'#8c8d72',null);}
  function tree(x,y,s){line([[x,y],[x+1,y-s*10]],'#88876c',1.7);for(let k=0;k<7;k++)circle(x+(rnd()-.5)*s*11,y-(7+rnd()*9)*s,s*(2+rnd()*3),['#a7b78d','#91a581','#b1be92'][k%3]);}
  if(id===0){
    shape([[6,54],[58,36],[113,51],[61,73]],'#bcc9ac');shape([[6,54],[61,73],[113,51],[113,56],[61,78],[6,59]],'#99a78f');
    shape([[15,55],[37,53],[62,54],[86,45],[93,47],[68,60],[38,59],[22,61]],'#8bafa4',null);
    pag(43,49,38);home(65,48,.56);home(80,51,.5);home(54,61,.49);home(41,59,.5);tree(22,53,.8);tree(92,52,.78);
  }else if(id===1){
    shape([[0,71],[18,58],[36,59],[51,50],[80,53],[99,60],[120,58],[120,83],[0,83]],dark,null);
    tree(33,67,1.3);tree(90,68,1.3);pag(60,66,61);
    for(let j=0;j<9;j++)line([[52-j,68+j],[66-j,68+j]],'#95a287',.8);
  }else if(id===2){
    shape([[0,53],[28,48],[57,52],[85,42],[120,45],[120,83],[0,83]],'#a4c0b2',null);
    home(14,49,.88);home(41,47,.81);home(98,42,.7);tree(77,42,1);
    q.beginPath();q.moveTo(25,64);q.quadraticCurveTo(56,24,91,56);q.lineTo(91,62);q.lineTo(77,65);q.quadraticCurveTo(59,36,42,68);q.lineTo(25,71);q.closePath();q.fillStyle='#c6c4a8';q.fill();q.strokeStyle='#758778';q.stroke();
    for(let j=0;j<7;j++){const x=28+j*10,y=60-14*Math.sin(j/6*Math.PI)-j*.8;line([[x,y],[x,y-5]],'#788979',1.7);}
    for(let j=0;j<9;j++){const x=12+rnd()*93,y=69+rnd()*10;line([[x,y],[x+8,y-1]],'#d2dbbf',1);}
  }else{
    tree(28,62,1.65);tree(96,57,2);shape([[0,66],[45,58],[81,61],[120,54],[120,83],[0,83]],dark,null);
    for(const x of [43,55,73,80])line([[x,59],[x,37]],'#997b5a',2.2);
    shape([[35,60],[62,65],[87,59],[80,57],[60,61],[41,57]],'#d4c9a8');
    roof(61,36,28,15);line([[61,21],[61,16]],'#657567',1.4);
    shape([[27,71],[54,64],[89,69],[60,76]],'#9fb7a8',null);
  }
}
export function drawContours(){
  const c=document.querySelector('#contours'),w=c.clientWidth,h=c.clientHeight,dpr=Math.min(2,devicePixelRatio);
  c.width=w*dpr;c.height=h*dpr;const q=c.getContext('2d');q.scale(dpr,dpr);q.lineWidth=.8;q.strokeStyle='rgba(110,128,97,.15)';
  for(const [cx,cy,rx,ry] of [[-.092*w,.78*h,.16*w,.36*h],[1.04*w,.15*h,.13*w,.26*h]]){
    for(let i=0;i<11;i++){
      const size=.54+i*.092;q.beginPath();
      for(let j=0;j<=160;j++){const a=j*Math.PI/80,r=(1+.092*Math.sin(3*a+.3)+.091*Math.cos(5*a+.8)+.045*Math.sin(8*a)) * size;
        const x=cx+rx*r*Math.cos(a),y=cy+ry*r*Math.sin(a);j?q.lineTo(x,y):q.moveTo(x,y);}
      q.stroke();
    }
  }
}
let ambience;
export async function toggleSound(){
  if(!ambience){
    const ctx=new AudioContext(),master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);
    const buf=ctx.createBuffer(1,ctx.sampleRate*5,ctx.sampleRate),samples=buf.getChannelData(0);let prev=0;
    for(let j=0;j<samples.length;j++){prev=(prev+.08*(Math.random()-.5))/.999; if(Math.abs(prev)>1)prev*=.8;samples[j]=prev*.18+(Math.random()-.5)*.14;}
    const source=ctx.createBufferSource();source.buffer=buf;source.loop=true;
    const filter=ctx.createBiquadFilter();filter.type='bandpass';filter.frequency.value=1350;filter.Q.value=.55;source.connect(filter);filter.connect(master);source.start();
    ambience={ctx,master,on:false};
    function chirp(){
      if(ambience.on){
        const now=ctx.currentTime;
        for(let i=0;i<2;i++){
          const osc=ctx.createOscillator(),gain=ctx.createGain(),t=now+i*.14,f=2050+Math.random()*650;
          osc.frequency.setValueAtTime(f,t);osc.frequency.exponentialRampToValueAtTime(f*1.24,t+.05);osc.frequency.exponentialRampToValueAtTime(f*.97,t+.12);
          gain.gain.setValueAtTime(.00001,t);gain.gain.exponentialRampToValueAtTime(.028,t+.028);gain.gain.exponentialRampToValueAtTime(.00001,t+.12);
          osc.connect(gain);gain.connect(master);osc.start(t);osc.stop(t+.13);
        }
      }
      setTimeout(chirp,2900+Math.random()*5600);
    }
    setTimeout(chirp,900);
  }
  await ambience.ctx.resume();ambience.on=!ambience.on;
  ambience.master.gain.setTargetAtTime(ambience.on?.45:0,ambience.ctx.currentTime,.13);
  const button=document.querySelector('#sound');button.setAttribute('aria-pressed',ambience.on);
  button.innerHTML='<i data-icon="'+(ambience.on?'on':'sound')+'">'+svg(ambience.on?'on':'sound')+'</i><span>Sound '+(ambience.on?'on':'off')+'</span>';
}
