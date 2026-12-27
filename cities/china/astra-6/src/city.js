import * as THREE from 'three';
import {palette as C, mat, box, sphere, cylinder, cone, beam, roof, polygon, roundedSlab, textSign, optimizeStatic, random, ring} from './geometry.js';

export function createCity(scene) {
  const land = new THREE.Group();scene.add(land);
  const motion = new THREE.Group();scene.add(motion);
  const rng=random(4231), trees=[], lanterns=[], people=[], vehicles=[], boats=[], cableCars=[], birds=[];
  const warmWindow=mat(0xf6c575,.35), lightWindow=mat(0xe9cb8e,.2), darkWindow=mat(0x63827c), amber=mat(0xf7a044,.7);
  const lampGlow=mat(0xffd98a,1.1);
  const waterMaterial=new THREE.MeshStandardMaterial({color:C.water,roughness:.48,metalness:.13});
  const landmarks=[
    {name:'Hongya Cave',chinese:'洪崖洞',position:[-14,21,8],target:[-16,10,5],camera:[42,44,65],zoom:1.55,description:'A little cascade of wooden houses, tiled roofs, and golden lanterns. Follow the stairs down to the riverside and look for a hotpot table tucked into the lane.',detail:'LOOK CLOSER · A thousand warm windows'},
    {name:'Liziba monorail',chinese:'李子坝',position:[-31,26,-5],target:[-27,16,-5],camera:[32,34,56],zoom:2,description:'Only in a mountain city: a train glides straight through an apartment building. Wait a moment and watch the tiny red-and-cream carriages disappear inside.',detail:'LOOK CLOSER · The train passes through'},
    {name:'River crossing',chinese:'千厮门',position:[27,23,1],target:[26,9,1],camera:[51,34,59],zoom:1.8,description:'A vermilion bridge stitches the two riverbanks together. Tiny yellow taxis make the crossing while boats trace slow paths through the jade-green water below.',detail:'LOOK CLOSER · Chongqing’s yellow taxis'},
    {name:'The Crystal',chinese:'来福士',position:[-4,44,-23],target:[-5,26,-22],camera:[46,41,61],zoom:1.7,description:'Four towers reach up from the hillside, joined by a sky-high glass conservatory. In this small world, rooftop trees get the best view of the two rivers.',detail:'LOOK CLOSER · A garden above the city'},
    {name:'Yangtze cableway',chinese:'长江索道',position:[33,27,22],target:[18,19,16],camera:[54,34,63],zoom:1.6,description:'A little red cabin floats above the river, following a cable from one hillside to the other. Slow down with it. There is no hurry in a world this small.',detail:'LOOK CLOSER · A red cabin in the sky'},
  ];

  // A solid, softly bevelled miniature plinth, with a visible earthen cross-section.
  roundedSlab(land,104,78,-6.5,5.6,5,0x7b8067);
  roundedSlab(land,104.4,78.4,-6.6,.7,5.1,0x525e50);
  roundedSlab(land,104,78,-1.1,.9,5,0xb4bea0);
  roundedSlab(land,103.6,77.6,-.15,.2,4.9,waterMaterial);
  // Stratified cuts make the island feel carved from a piece of the city.
  for(let i=0;i<42;i++) {
    const x=-47+i*2.3;box(land,x,-3.7+(rng()-.5)*1.2,38.7,.6+rng()*1.4,.14,.1,0x9c9e7c);
  }
  const mainShape=[[-46,-32],[8,-32],[12,-25],[12,-17],[9,-10],[12,-4],[9,5],[3,11],[-8,15],[-22,14],[-31,17],[-44,13],[-48,4],[-48,-22]];
  polygon(land,mainShape,0,4.9,C.rock,.15);
  polygon(land,mainShape,4.9,.28,0xc5c3a0,.08);
  const upper=[[-45,-31],[-6,-31],[-5,-12],[-10,-4],[-27,-2],[-43,0],[-47,-9]];
  polygon(land,upper,5,5.2,0xa6a285,.12);
  polygon(land,upper,10.2,.2,0xcac7a6,.1);
  const rightShape=[[39,-31],[48,-29],[49,-15],[49,27],[44,31],[36,28],[34,19],[37,7],[36,-6],[33,-19]];
  polygon(land,rightShape,0,3,0xa5a287,.2);polygon(land,rightShape,3,.22,0xc9c6a6,.12);
  // Tiny stone blocks and climbing vegetation on the riverside retaining wall.
  for(let i=0;i<105;i++) {
    const x=-42+rng()*43,z=14.5-Math.max(0,x+9)*.22,y=.5+rng()*3.7;
    box(land,x,y,z,1+rng()*1.6,.15,.2, rng()>.5?0xb7b399:0x8f9478);
  }
  for(let i=0;i<35;i++){const x=-46+rng()*6,z=-27+rng()*34;sphere(land,x,2+rng()*6,z,.7+rng(),C.darkLeaves,1,.5,.8);}

  function tree(x,y,z,size=1,blossom=false,dynamic=false) {
    const parent=dynamic?motion:land, group=new THREE.Group();group.position.set(x,y,z);parent.add(group);
    cylinder(group,0,1.4*size,0,.16*size,2.8*size,C.wood);
    beam(group,[0,1.5*size,0],[.65*size,2.3*size,.15*size],.13*size,C.wood);
    const color=blossom?0xdba88c:[C.leaves,C.paleLeaves,C.darkLeaves][Math.floor(rng()*3)];
    sphere(group,0,3*size,0,1.5*size,color,1,1.1,.9);
    sphere(group,-.8*size,2.6*size,.35*size,.95*size,color);
    sphere(group,.8*size,2.8*size,-.2*size,1.05*size,blossom?0xe7bca0:C.paleLeaves);
    if(dynamic)trees.push({group,phase:rng()*6});return group;
  }
  function planter(x,y,z,w=1.5) {box(land,x,y+.28,z,w,.55,w,0xaea68a);sphere(land,x,y+.75,z,w*.5,C.leaves,1,.5,1);}
  function railing(x,y,z,w) {
    beam(land,[x-w/2,y+.8,z],[x+w/2,y+.8,z],.09,C.darkWood);
    beam(land,[x-w/2,y+.3,z],[x+w/2,y+.3,z],.07,C.darkWood);
    for(let p=-w/2;p<=w/2;p+=.6)box(land,x+p,y+.4,z,.075,.85,.075,C.wood);
  }
  function lantern(x,y,z,size=.35) {
    cylinder(land,x,y+.42,z,.035,.55,C.wood);
    const l=sphere(land,x,y,z,size,amber,1,.95,1);lanterns.push(l);
    cylinder(land,x,y+.3,z,size*.5,.09,C.red);cylinder(land,x,y-.3,z,size*.5,.09,C.red);
    box(land,x,y-.53,z,.035,.28,.035,0xd98936);
  }
  function streetlight(x,y,z) {
    cylinder(land,x,y+2.3,z,.06,4.6,C.metal);
    beam(land,[x,y+4.6,z],[x+.7,y+4.6,z],.08,C.metal);
    box(land,x+.7,y+4.48,z,.5,.18,.4,lampGlow);
    cylinder(land,x,y+.18,z,.17,.35,C.metal);
  }
  function bench(x,y,z,rot=0) {
    const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=rot;land.add(g);
    for(let i=0;i<3;i++)box(g,0,.65,(i-1)*.18,1.5,.12,.14,C.wood);
    for(const side of [-1,1]){box(g,side*.55,.3,0,.12,.6,.45,C.metal);box(g,side*.55,1,.35,.08,.7,.08,C.metal);}
    box(g,0,1.1,.35,1.5,.35,.1,0x947252);
  }
  function traditionalHouse(x,y,z,w=6,d=5,floors=2,variant=0) {
    const fh=2.35,height=floors*fh,g=new THREE.Group();g.position.set(x,y,z);land.add(g);
    box(g,0,height/2,0,w,height,d,[C.ochre,C.plaster,C.peach,C.brick][variant%4]);
    for(let f=0;f<floors;f++) {
      const fy=f*fh;
      box(g,0,fy+.12,0,w+.15,.22,d+.15,C.wood);
      box(g,0,fy+fh-.15,d/2+.05,w,.25,.15,C.darkWood);
      for(let i=0;i<Math.floor(w/1.2);i++){
        const wx=-w/2+.7+i*1.22;
        box(g,wx,fy+1.25,d/2+.08,.85,1.2,.08,rng()>.25?warmWindow:darkWindow);
        box(g,wx,fy+1.25,d/2+.14,.055,1.27,.07,C.wood);
        box(g,wx,fy+1.25,d/2+.16,.9,.055,.07,C.wood);
      }
      for(const side of [-1,1]){
        box(g,side*w/2,fy+fh/2,d/2+.12,.16,fh,.18,C.darkWood);
        for(let zz=-d/2+.9;zz<d/2;zz+=1.35){box(g,side*(w/2+.035),fy+1.2,zz,.08,1.15,.8,rng()>.35?lightWindow:darkWindow);box(g,side*(w/2+.09),fy+1.2,zz,.08,1.2,.05,C.wood);}
      }
      // Accessible open wooden galleries on every storey.
      if(f>0) {
        box(g,0,fy,d/2+.48,w+.5,.18,1.05,C.wood);
        railing(x,y+fy,z+d/2+.95,w+.2);
        roof(g,0,fy+fh-.26,d/2+.4,w+.65,1.65,.36,C.roof);
      }
    }
    for(const side of [-1,1])box(g,side*(w/2-.15),height/2,0,.16,height,d+.12,C.wood);
    roof(g,0,height,0,w+1.1,d+1.35,1.15+variant*.12);
    if(variant%2===0)roof(g,0,height+.85,-.2,w*.64,d*.7,.95);
    for(let i=0;i<Math.floor(w/1.6);i++)lantern(x-w/2+.75+i*1.65,y+height-.55,z+d/2+.7,.26);
    box(g,0,.95,d/2+.15,.8,1.8,.12,C.darkWood);
    if(variant===1)textSign(g,'重庆火锅',0,2.05,d/2+.23,2.8,.65,{background:'#813829',color:'#f5d98e'});
    if(variant===2)textSign(g,'山城茶馆',0,2.05,d/2+.23,2.8,.65,{background:'#455e4d',color:'#e6d29c'});
    return g;
  }
  function modernBuilding(x,y,z,w,d,h,style=0) {
    const g=new THREE.Group();g.position.set(x,y,z);land.add(g);
    const colors=[0xc3c8af,0xc8bba0,0x9daea0,0xd5cdb4,0xb8ac91];
    box(g,0,h/2,0,w,h,d,colors[style%colors.length]);
    box(g,0,h+.16,0,w+.35,.32,d+.35,0xe0d6b8);
    const floors=Math.floor((h-1)/2.2),cols=Math.max(2,Math.floor(w/1.4));
    for(let f=0;f<floors;f++) {
      const yy=1.4+f*2.2;
      for(let j=0;j<cols;j++) {
        const xx=-w/2+(j+.5)*w/cols;
        const color=rng()>.8?lightWindow:darkWindow;
        box(g,xx,yy,d/2+.025,w/cols*.57,1.25,.06,color);
        box(g,xx,yy,-d/2-.025,w/cols*.57,1.25,.06,color);
        if(style===1&&f%2===0){box(g,xx+.45,yy-.45,d/2+.23,.35,.3,.35,0xc4c5af);}
      }
      const sideCols=Math.max(2,Math.floor(d/1.5));
      for(let j=0;j<sideCols;j++) for(const side of [-1,1]) box(g,side*(w/2+.025),yy,-d/2+(j+.5)*d/sideCols,.06,1.25,d/sideCols*.55,rng()>.85?lightWindow:darkWindow);
      if(style===2)box(g,0,yy-.85,d/2+.07,w,.12,.1,0x80998b);
    }
    for(const side of [-1,1])box(g,side*(w/2-.15),h/2,d/2+.05,.23,h,.13,0xe0d6b8);
    box(g,-w*.2,h+.45,0,w*.38,.6,d*.4,0x859185);box(g,w*.25,h+.55,-d*.2,w*.23,.8,d*.3,0xaaa993);
    for(let i=0;i<3;i++)box(g,-w*.3+i*.45,h+.82,.1,.2,.08,d*.33,C.metal);
    if(h>20) {cylinder(g,w*.2,h+2.1,0,.05,3,C.metal);sphere(g,w*.2,h+3.6,0,.10,mat(C.red,.7));}
    return g;
  }
  function stairs(x,y,z,w,count,rise=.3,run=.45,rot=0) {
    const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=rot;land.add(g);
    for(let i=0;i<count;i++)box(g,0,i*rise/2,i*run,w,(i+1)*rise,run+.03,0xb5ad91);
    for(const side of [-1,1]){beam(g,[side*(w/2+.08),1,0],[side*(w/2+.08),count*rise+1,(count-1)*run],.06,C.metal);for(let i=0;i<count;i+=3)box(g,side*(w/2+.08),i*rise+.5,i*run,.065,1,.065,C.metal);}
  }

  // Hongya: stacked timber galleries against the cliff, with distinct front and rear rooflines.
  box(land,-17,5.6,6,40,3,13,0xa39373);
  box(land,-16,9.2,0,35,4,8,0xae9b79);
  box(land,-16,13,-5,31,3,7,0xaea386);
  for(let i=0;i<6;i++)traditionalHouse(-34+i*6.45,3.7,10.5,5.65,5.1,2+(i===3?1:0),i%4);
  for(let i=0;i<5;i++)traditionalHouse(-30+i*6.6,8,3.7,5.9,4.8,2,i%4);
  for(let i=0;i<4;i++)traditionalHouse(-27+i*7.4,12.5,-2.6,6.4,4.3,i===2?3:2,(i+2)%4);
  textSign(land,'洪崖洞',-13,16.7,7.1,4.2,1.1,{background:'#a3492f',color:'#ffe4ac'});
  // Overhanging timber supports, warm little shopfronts, and an embankment promenade.
  box(land,-19,1.05,17.25,49,1.5,3.2,0xc9c1a0);
  box(land,-19,1.84,17.25,49,.1,3.25,0xe0d2b0);
  for(let x=-42;x<6;x+=1.8){box(land,x,2.25,18.65,.12,.85,.12,C.stone);box(land,x+.85,2.56,18.65,1.7,.12,.12,C.stone);}
  for(let x=-35;x<3;x+=2.7){box(land,x,2.5,12.8,.22,3.4,.25,C.darkWood);beam(land,[x,2,12.8],[x+.9,4.6,12.8],.16,C.wood);}
  for(let x=-38;x<4;x+=7){streetlight(x,1.9,16.1);planter(x+2.5,1.9,16,1.1);}
  stairs(-40,1.9,17.5,2.3,13,.3,.4,Math.PI);
  stairs(3,1.9,16,1.8,14,.31,.43,Math.PI);
  stairs(-37.5,5,8.8,2.2,16,.33,.45,Math.PI);
  for(let i=0;i<8;i++)box(land,-37.5,5.3+i*.62,-.2-i*.9,2.3,.24,1,0xc5bc9b);
  tree(-42,5.2,9,.95,false,true);tree(-44,5.2,-2,1.2);tree(-35,10.5,-9,1.3,false,true);
  tree(-5,5.3,11,.7);tree(8,5.3,5,.9);tree(-1,5.2,-8,.8);tree(-33,8,3,.65);
  bench(-31,1.9,17.2);bench(-19,1.9,17.2);bench(-5,1.9,17.2);

  // Busy hillside streets and the residential district, with roof gardens and a basketball court.
  box(land,-21,10.47,-16,47,.13,5.1,C.road);
  box(land,-42,7.6,-14,4.1,.16,27,C.road);
  for(let x=-43;x<3;x+=3.8)box(land,x,10.55,-16,1.8,.03,.12,C.roadLine);
  for(let z=-28;z<-2;z+=3.5)box(land,-42,7.71,z,.13,.03,1.7,C.roadLine);
  for(let i=0;i<6;i++)box(land,-31.5+i*.55,10.57,-16,.25,.03,3.4,0xe6debf);
  const buildings=[[-39,10.4,-25,6,7,13,1],[-30.7,10.4,-25,6.5,8,17,0],[-37,10.4,-8,7,5,11,1],[-24,10.4,-10.3,5,4.5,13,3],[-17,10.4,-10.5,5,4,17,2],[-10,10.4,-11,5.5,4.4,19,1],[4.5,5.2,-11,5.3,6,15,2],[-44,10.4,-20,2,3,7,1]];
  buildings.forEach(args=>modernBuilding(...args));
  // Raffles-inspired towers and their elevated conservatory.
  for(let i=0;i<4;i++) {
    const x=-19+i*7.3,h=[27,32,32,27][i];
    const g=modernBuilding(x,5.2,-26,4.9,6,h,2);
    for(let dx=-1.8;dx<2.1;dx+=.8)box(g,dx,h/2,3.12,.13,h,.15,0xe1d6bb);
    box(g,0,h/2,0,5.05,h,.18,0x98aa95);
  }
  box(land,-8.05,36.3,-26,29,1.4,6.3,0xb8c5a4);
  box(land,-8.05,37.4,-26,29,1.2,5.6,0x91b6a7);
  for(let i=0;i<31;i++)box(land,-22.7+i*.97,37.5,-26,.1,1.5,5.85,0xe2d6ad);
  box(land,-8.05,38.25,-26,29.2,.22,5.9,0xc9cfb0);
  for(let i=0;i<7;i++){tree(-20.5+i*4,38.4,-26,.35);box(land,-20.5+i*4,38.3,-26,1.3,.25,1.2,0xaea581);}
  tree(-27,10.5,-20,.7);tree(-33.5,10.5,-19.5,.75);tree(-43,10.5,-30,.8);
  textSign(land,'山城',-37,18,-5.44,1,2.7,{vertical:true,background:'#9e4733',color:'#f7d8aa'});
  // Liziba building: an actual open railway passage, with apartments above and beside it.
  const liziba=new THREE.Group();liziba.position.set(-31,10.4,-6);land.add(liziba);
  for(const xx of [-4.7,4.7])box(liziba,xx,6.4,0,2,12.8,5.6,0xc8c3a3);
  box(liziba,0,3.1,0,8,6.2,5.6,0xc8c3a3);
  box(liziba,0,12.6,0,11.5,4.5,5.6,0xd0cbb0);
  box(liziba,0,10.35,0,11.8,.3,5.9,0xe0d4ac);
  box(liziba,0,15,0,11.8,.35,5.9,0xe0d4ac);
  for(let row of [1.4,3.8,5.2,11.5,13.5])for(let xx=-4.7;xx<5.5;xx+=1.6)box(liziba,xx,row,2.84,1,1.15,.08,rng()>.7?warmWindow:darkWindow);
  for(let xx=-4.9;xx<5.3;xx+=1.3)box(liziba,xx,13.5,-2.85,.85,1.1,.08,darkWindow);
  textSign(liziba,'李子坝站',0,10,2.99,3.2,.65,{background:'#326b68',color:'#e9dbb5'});
  box(liziba,-3,15.5,-1,2,1,1.5,0x99a18d);tree(-27.5,25.7,-6,.42);

  // A gently curved elevated monorail loop goes through the opening, never through a wall.
  const railCurve=new THREE.CatmullRomCurve3([
    new THREE.Vector3(-47,18,-6),new THREE.Vector3(-38,18,-6),new THREE.Vector3(-27,18,-6),new THREE.Vector3(-16,18,-6),new THREE.Vector3(-7,18,-10),new THREE.Vector3(-5,18,-17),new THREE.Vector3(-13,18,-19),new THREE.Vector3(-28,18,-19),new THREE.Vector3(-43,18,-19),new THREE.Vector3(-48,18,-14)
  ],true,'catmullrom',.25);
  const railPoints=railCurve.getPoints(150);
  for(let i=0;i<railPoints.length-1;i++) {
    const a=railPoints[i],b=railPoints[i+1];beam(land,a.toArray(),b.toArray(),.68,0xc7c7af,1.65);
    const tangent=b.clone().sub(a).normalize(),side=new THREE.Vector3(-tangent.z,0,tangent.x);
    for(const off of [-.52,.52]){const aa=a.clone().addScaledVector(side,off),bb=b.clone().addScaledVector(side,off);aa.y+=.4;bb.y+=.4;beam(land,aa.toArray(),bb.toArray(),.07,0x666f65);}
  }
  for(let u=0;u<1;u+=.075){const pos=railCurve.getPointAt(u);if(pos.x>-36&&pos.x<-25&&pos.z>-9)continue;const ground=pos.x<-44?5.3:10.5;cylinder(land,pos.x,(18+ground)/2,pos.z,.33,18-ground,0xa9aa91);box(land,pos.x,17.5,pos.z,2.7,.45,2.2,0xb7bba3);}
  const train=[];
  for(let i=0;i<3;i++) {
    const carriage=new THREE.Group();motion.add(carriage);
    box(carriage,0,.9,0,1.9,1.65,4.2,0xe9deba);box(carriage,0,.45,0,1.95,.45,4.25,C.red);
    box(carriage,0,1.78,0,1.85,.18,4.1,0xc7c8af);
    for(const side of [-1,1])for(let k=0;k<4;k++)box(carriage,side*.98,1.2,-1.4+k*.93,.04,.64,.62,0x486b69);
    box(carriage,0,1.13,2.12,1.52,.7,.045,0x365d5d);box(carriage,0,.55,2.15,1.3,.13,.05,lightWindow);
    box(carriage,0,.13,0,1.25,.25,3.55,C.metal);train.push(carriage);
  }

  // A small roof court and washing lines give the skyline everyday life.
  box(land,-39,24,-25,4.7,.12,5.6,0x8b9c75);
  for(const z of [-27.55,-22.45])box(land,-39,24.08,z,4.5,.025,.06,0xe0d6b6);
  for(const x of [-41.2,-36.8])box(land,x,24.08,-25,.06,.025,5.1,0xe0d6b6);
  ring(land,-39,24.1,-25,.65,0xd7cda9);
  beam(land,[-40,25,-22.6],[-40,26.8,-22.6],.06,C.metal);box(land,-40,26.5,-22.55,.8,.6,.06,0xd5d4bd);
  for(let i=0;i<5;i++){box(land,-33+i*.65,28.7,-22.9,.45,.7,.06,[0xe6dbbc,0xa6604d,0x91aaa2][i%3]);}
  beam(land,[-33.5,29.15,-22.9],[-29.5,29.15,-22.9],.035,C.wood);

  // The vermilion river bridge: two pylons, suspension cables, hangers, and a two-way road.
  const bridgeZ=-1.5,bridgeY=8.2;
  box(land,26,bridgeY,bridgeZ,42,.65,5.6,0xb6b4a0);
  box(land,26,bridgeY+.36,bridgeZ,42,.1,4.2,0x7b8176);
  for(const side of [-1,1]){
    box(land,26,bridgeY+.26,bridgeZ+side*2.64,42,.22,.5,C.red);
    box(land,26,bridgeY+1,bridgeZ+side*2.72,42,.12,.11,C.red);
    for(let x=5;x<47;x+=1.2)box(land,x,bridgeY+.65,bridgeZ+side*2.72,.09,.9,.09,C.red);
  }
  for(let x=8;x<46;x+=3)box(land,x,bridgeY+.42,bridgeZ,1.5,.035,.12,0xe1d6b7);
  for(const x of [16,37]) {
    for(const side of [-1,1]) {
      box(land,x,9.5,bridgeZ+side*3,1.3,19,1.1,C.red);
      box(land,x,19.3,bridgeZ+side*3,1.65,.5,1.4,C.coral);
      box(land,x,1,bridgeZ+side*3,2,2,2,0xc1bca0);
    }
    box(land,x,18.3,bridgeZ,1.2,1,7.1,C.red);
    box(land,x,13.2,bridgeZ,1,.65,7,C.red);
    beam(land,[x,13,bridgeZ-3],[x,18,bridgeZ+3],.3,C.red);
    beam(land,[x,13,bridgeZ+3],[x,18,bridgeZ-3],.3,C.red);
  }
  for(const side of [-1,1]) {
    const points=[];
    for(let x=5;x<=47;x+=.5) {
      let y;if(x<16)y=9+(x-5)/11*10;else if(x>37)y=19-(x-37)/10*10;else y=11+8*Math.pow((x-26.5)/10.5,2);
      points.push([x,y,bridgeZ+side*2.9]);
      if(Math.abs(x-Math.round(x))<.01&&x>6&&x<46)beam(land,[x,8.9,bridgeZ+side*2.7],[x,y,bridgeZ+side*2.9],.055,0xb34e35);
    }
    for(let i=0;i<points.length-1;i++)beam(land,points[i],points[i+1],.14,C.red);
  }
  // Descending ramps connect the bridge to both banks.
  for(const side of [-1,1]){
    const a=side===-1?[4,8.2,bridgeZ]:[47,8.2,bridgeZ];const b=side===-1?[-2,5.3,bridgeZ]:[49,3.4,10];
    beam(land,a,b,4.2,C.road,.3);
  }
  // Right-bank park, riverside promenade, tea pavilion, and dense green hillside.
  box(land,43,3.35,12,5.2,.15,27,0xc5c6a5);
  modernBuilding(43,3.2,-22,6,6,12,1);modernBuilding(43,3.2,-13,5,6,18,0);
  traditionalHouse(44,3.2,24,6,5.3,1,2);
  for(let i=0;i<10;i++){const z=-29+i*5.7;tree(47.1,3.3,z,.65+rng()*.35,i===8);}
  for(let i=0;i<6;i++){tree(38.2+(i%2)*.8,3.3,5+i*4,.7,false,i%3===0);}
  for(let z=6;z<28;z+=6){bench(43.5,3.3,z,Math.PI/2);streetlight(44.6,3.3,z+2);}
  stairs(36.5,.4,24.5,2,9,.32,.43,-Math.PI/2);
  // Riverside steps, a little dock, mooring bollards, and a paper parasol tea garden.
  box(land,37,.4,27.5,6,.5,3,0x947453);
  for(let x=34.4;x<40;x+=.5)box(land,x,.69,27.5,.045,.03,3,0x695f45);
  for(const x of [34.5,39.5])cylinder(land,x,.95,27.8,.12,.7,C.metal);
  const parasols=[];
  function parasol(x,y,z,color) {
    cylinder(land,x,y+1.3,z,.045,2.6,C.wood);cone(land,x,y+2.5,z,1.35,.6,color);cylinder(land,x,y+.9,z,.65,.12,C.wood);
    for(let i=0;i<4;i++){const a=i*Math.PI/2;box(land,x+Math.sin(a),y+.4,z+Math.cos(a),.45,.8,.45,C.wood);}parasols.push([x,y,z]);
  }
  parasol(41,3.3,18,0xcc7c54);parasol(44.5,3.3,18,0xe5c58a);parasol(-11,1.9,17.1,0xb45e3c);
  // A tiny steaming hotpot, complete with red broth and stools.
  cylinder(land,-11,2.9,17.1,.28,.14,C.metal);cylinder(land,-11,2.99,17.1,.23,.04,0xb54a2d);
  for(let i=0;i<7;i++)sphere(land,-11+(rng()-.5)*.32,3.04,17.1+(rng()-.5)*.3,.04,0xdabd67);
  textSign(land,'江边茶铺',44,6,26.8,3,.7,{background:'#50745a',color:'#eadbb5'});

  // Two suspended red cable cars traverse the river on sagging parallel cables.
  const cableA=new THREE.Vector3(-3,27,-5),cableB=new THREE.Vector3(40.5,23,22);
  function cablePoint(t,side=0) {return cableA.clone().lerp(cableB,t).add(new THREE.Vector3(side, -3.5*Math.sin(Math.PI*t),0));}
  for(const point of [cableA,cableB]) {
    const ground=point.x<0?10:3.2;
    for(const off of [-1.1,1.1])beam(land,[point.x+off,ground,point.z],[point.x+off*.5,point.y+.5,point.z],.23,C.metal);
    box(land,point.x,point.y+.6,point.z,4,.3,1.2,C.metal);
    box(land,point.x,ground+.8,point.z,4.2,1.6,3.5,0xc5bd99);roof(land,point.x,ground+1.6,point.z,4.8,4,1);
  }
  for(const side of [-.7,.7])for(let i=0;i<64;i++)beam(land,cablePoint(i/64,side).toArray(),cablePoint((i+1)/64,side).toArray(),.045,C.darkWood);
  for(let i=0;i<2;i++) {
    const g=new THREE.Group();motion.add(g);
    beam(g,[0,0,0],[0,-1.5,0],.08,C.metal);
    box(g,0,-2.2,0,1.9,1.7,2.25,C.red);box(g,0,-1.35,0,2.1,.2,2.4,0xe0c8a4);
    box(g,0,-1.9,1.14,1.55,.65,.06,0x8db5aa);box(g,0,-1.9,-1.14,1.55,.65,.06,0x8db5aa);
    for(const side of [-1,1]){box(g,side*.97,-1.9,0,.04,.65,1.85,0x8db5aa);box(g,side*1,-1.9,0,.05,.72,.08,C.red);}
    box(g,0,-2.6,1.14,.9,.14,.05,0xf4d3a0);cableCars.push(g);
  }

  function car(color=0xe4b64d,bus=false) {
    const g=new THREE.Group();motion.add(g);const len=bus?3.6:2.2;
    box(g,0,.55,0,len,.64,1.15,color);box(g,-.05,1,0,len*.61,.6,1.04,bus?color:0xe6d3a1);
    for(const side of [-1,1]){box(g,-.04,1.08,side*.533,len*.5,.35,.04,0x497372);for(const xx of [-len*.3,len*.3]){const wheel=cylinder(g,xx,.28,side*.6,.28,.13,0x3f4941);wheel.rotation.x=Math.PI/2;}}
    box(g,len*.34,.72,0,.05,.32,.88,0x789c94);for(const zz of [-.36,.36])box(g,len*.51,.58,zz,.06,.13,.22,lightWindow);
    if(!bus)box(g,-.05,1.38,0,.35,.15,.3,0xf1e4b7);return g;
  }
  for(let i=0;i<7;i++){const g=car([0xe5ba4c,0xe6be4f,0xdfd9bd,0xa45d49,0x71958b,0xe0bd4b,0xd4c9ad][i],i===4);vehicles.push({g,offset:i/7,speed:.023+(i%3)*.004,route:'bridge',dir:i%2?1:-1});}
  for(let i=0;i<4;i++){const g=car(i%2?0xdcb54e:0xc5d2b5,i===2);vehicles.push({g,offset:i/4,speed:.018,route:'hill',dir:i%2?1:-1});}

  function person(x,y,z,{color=0xb77855,kind='walk',path=null,phase=0,scale=1}={}) {
    const g=new THREE.Group();motion.add(g);g.position.set(x,y,z);g.scale.setScalar(scale);
    const body=box(g,0,.72,0,.32,.48,.22,color);sphere(g,0,1.13,0,.17,0xdab48a,1,1.05,1);sphere(g,0,1.25,-.035,.16,0x51473b,1,.55,1);
    const limbs=[];
    for(const side of [-1,1]) {
      const leg=new THREE.Group();leg.position.set(side*.1,.49,0);g.add(leg);box(leg,0,-.22,0,.1,.42,.13,0x465550);box(leg,0,-.44,.045,.13,.08,.22,0x3b4740);limbs.push(leg);
      const arm=new THREE.Group();arm.position.set(side*.22,.92,0);g.add(arm);box(arm,0,-.19,0,.1,.37,.12,color);sphere(arm,0,-.4,0,.07,0xdab48a);limbs.push(arm);
    }
    if(kind==='sit'){limbs[0].rotation.x=-1.4;limbs[2].rotation.x=-1.4;g.position.y-=.35;}
    if(kind==='camera'){box(g,0,1.03,.24,.22,.16,.15,C.darkWood);limbs[1].rotation.x=-1.3;limbs[3].rotation.x=-1.3;}
    if(kind==='umbrella'){cylinder(g,.3,1.35,0,.025,1.1,C.wood);cone(g,.3,1.9,0,.62,.3,0xbd7650);}
    people.push({g,limbs,kind,path,base:new THREE.Vector3(x,y,z),phase,speed:.35+rng()*.28});return g;
  }
  const clothes=[0xb36f50,0xd9cfac,0x789b8e,0x506b71,0xd3ae57,0x6f7558,0xd39a8c,0x839ba5];
  for(let i=0;i<22;i++)person(-40+i*2,1.92,17+(i%3)*.38,{color:clothes[i%8],phase:rng()*10,path:[[-40,1.92,17+(i%3)*.35],[3,1.92,17+(i%3)*.35]],scale:.85+rng()*.2});
  for(let i=0;i<12;i++)person(42+(i%3)*.55,3.45,5+i*1.7,{color:clothes[(i+2)%8],phase:rng()*10,path:[[42+(i%3)*.55,3.45,5],[42+(i%3)*.55,3.45,26]],scale:.9});
  for(let i=0;i<8;i++)person(-39+i*4,10.58,-13,{color:clothes[i%8],phase:rng()*10,path:[[-39,10.58,-13],[-4,10.58,-13]],scale:.9});
  person(-19,2.55,17.35,{kind:'sit',color:0xd8ae63});person(-5,2.55,17.35,{kind:'sit',color:0x8aada0});
  person(-25,1.92,18.1,{kind:'camera',color:0xc88660});person(-11.9,2.25,17.1,{kind:'sit',color:0xbec2a3});
  person(-10.2,2.25,17.1,{kind:'sit',color:0xb77e55});person(44,3.45,12,{kind:'umbrella',color:0xe3cc99});
  for(let i=0;i<5;i++)person(-30+i*5.4,8,7,{kind:i%2?'camera':'idle',color:clothes[i]});
  // Cats on a warm roof, a little bicycle, and red street pennants.
  sphere(land,-27,19,1.5,.25,0xd6aa6a,1.4,.8,.7);sphere(land,-26.7,19.15,1.5,.17,0xd6aa6a);cone(land,-26.75,19.32,1.45,.08,.17,0xd6aa6a);cone(land,-26.75,19.32,1.58,.08,.17,0xd6aa6a);
  beam(land,[-27.25,19.05,1.5],[-27.65,19.15,1.5],.08,0xd6aa6a);
  const bicycle=new THREE.Group();bicycle.position.set(-34,2.3,16.2);land.add(bicycle);
  for(const x of [-.5,.5]){const wheel=ring(bicycle,x,0,0,.34,C.darkWood);wheel.rotation.x=0;}
  beam(bicycle,[-.5,0,0],[0,.5,0],.05,C.red);beam(bicycle,[0,.5,0],[.5,0,0],.05,C.red);beam(bicycle,[-.5,0,0],[.2,0,0],.05,C.red);beam(bicycle,[.2,0,0],[0,.5,0],.05,C.red);
  for(let x=-33;x<-4;x+=4.8){beam(land,[x,13,7],[x+4.8,13,7],.025,C.wood);lantern(x+2.4,12.5,7,.27);}

  // River traffic: a warm-windowed pleasure boat, a ferry, and a slow cargo barge.
  function boat(type=0) {
    const g=new THREE.Group();motion.add(g);
    const hull=[[-1.5,-3],[-1.8,1.8],[0,3.6],[1.8,1.8],[1.5,-3]];
    const h=polygon(g,hull,.1,.7,type===2?0x5a6e62:0xebe0be,.15);
    box(g,0,.92,-.3,2.8,.24,5.1,C.wood);
    if(type===0) {
      box(g,0,1.7,-.5,2.4,1.4,4.2,0xe5c78f);
      for(const side of [-1,1])for(let z=-1.9;z<1.5;z+=.8)box(g,side*1.22,1.75,z,.05,.8,.55,warmWindow);
      roof(g,0,2.45,-.5,3.1,4.9,.85,C.red);
      for(let z=-2;z<2;z+=.7)for(const side of [-1,1])sphere(g,side*1.65,1.02,z,.09,lampGlow);
      cylinder(g,0,3.4,-1.5,.06,1.7,C.wood);box(g,.35,4,-1.5,.65,.4,.04,C.red);
    }else if(type===1){box(g,0,1.6,-.6,2.4,1.2,3.6,0xc9d8c5);box(g,0,2.25,-.6,2.7,.17,3.8,0x607c6c);box(g,0,1.7,1.23,2,.65,.06,0x5b8480);box(g,0,2.6,-1.5,.6,.55,.7,C.red);}
    else{for(let i=0;i<3;i++)box(g,0,1.2,-1.3+i*1.3,2.6,.75,1.1,[0xab7051,0xc6b57b,0x547d6e][i]);box(g,0,1.5,-2.1,1.7,1.3,1.1,0xe1d5af);}
    const wake=new THREE.Group();g.add(wake);
    for(let i=0;i<5;i++){const r=ring(wake,0,.05,-3.3-i*.65,1+i*.23,mat(0xd4e3c5,0,true,.45-i*.06));r.scale.y=.45;r.scale.x=.8+i*.05;}
    return g;
  }
  const boatRoutes=[
    new THREE.CatmullRomCurve3([new THREE.Vector3(-40,.1,27),new THREE.Vector3(-5,.1,29),new THREE.Vector3(25,.1,25),new THREE.Vector3(25,.1,15),new THREE.Vector3(-5,.1,22)],true),
    new THREE.CatmullRomCurve3([new THREE.Vector3(20,.1,30),new THREE.Vector3(26,.1,3),new THREE.Vector3(23,.1,-25),new THREE.Vector3(18,.1,-22),new THREE.Vector3(19,.1,10)],true),
    new THREE.CatmullRomCurve3([new THREE.Vector3(-40,.1,33),new THREE.Vector3(-2,.1,34),new THREE.Vector3(30,.1,31),new THREE.Vector3(12,.1,25),new THREE.Vector3(-28,.1,25)],true)
  ];
  for(let i=0;i<3;i++)boats.push({g:boat(i),curve:boatRoutes[i],speed:.008-i*.0015,offset:i*.28});
  // Hundreds of small dashes suggest rippling water without an image texture.
  const ripples=[];const rippleMat=mat(0xb1cfb6,0,true,.43);
  for(let i=0;i<240;i++){
    const x=-49+rng()*98,z=-35+rng()*70;
    if((x<14&&z<20)||(x>33&&z<31))continue;
    const r=box(motion,x,.16+rng()*.04,z,.25+rng()*1.3,.018,.035,rippleMat);r.rotation.y=-.12;r.castShadow=false; ripples.push({mesh:r,phase:rng()*6,baseX:x});
  }
  // Small wisps of steam above the hotpot, and gulls circling the river.
  const steam=[];const steamMat=mat(0xf6edd7,0,true,.34);
  for(let i=0;i<5;i++){const m=sphere(motion,-11,3.3+i*.25,17.1,.1,steamMat);m.castShadow=false;steam.push(m);}
  for(let i=0;i<7;i++){
    const g=new THREE.Group();motion.add(g);const left=beam(g,[0,0,0],[-.5,.15,.1],.055,0xf1e5c9),right=beam(g,[0,0,0],[.5,.15,.1],.055,0xf1e5c9);birds.push({g,left,right,phase:i*1.4});
  }
  // Two distant, low, stylised river rocks and small reed patches.
  for(let i=0;i<9;i++){sphere(land,32+rng()*3,.2,31+rng()*4,.45+rng()*.5,0x8eaa8f,1,.65,1);}
  for(let i=0;i<20;i++){const x=34+rng()*3,z=28+rng()*3;beam(land,[x,0,z],[x+.2,.6+rng()*.6,z],.04,0x8d9c65);}
  textSign(land,'重庆 · CHONGQING',-9,-3.4,39.17,14,1.5,{background:'#7b8067',color:'#e9dbc0'});
  // A maker's seal is embedded in the corner of the miniature base.
  box(land,43,-2.7,39.1,2.4,2.4,.18,C.red);textSign(land,'山城',43,-2.7,39.21,1.7,1.7,{background:'#af432e',color:'#eedbb3'});
  optimizeStatic(land);

  let last=0;
  function update(time,night=0) {
    last=time;
    for(const tree of trees)tree.group.rotation.z=Math.sin(time*.7+tree.phase)*.018;
    train.forEach((g,i)=>{const t=(time*.022-i*.029+2)%1,p=railCurve.getPointAt(t),tan=railCurve.getTangentAt(t);g.position.copy(p);g.position.y+=.48;g.rotation.y=Math.atan2(tan.x,tan.z);});
    for(let i=0;i<cableCars.length;i++){const t=(Math.sin(time*.052+i*Math.PI)+1)*.5,g=cableCars[i];g.position.copy(cablePoint(t,i===0?-.7:.7));g.rotation.y=Math.atan2(cableB.x-cableA.x,cableB.z-cableA.z);g.rotation.z=Math.sin(time*1.4+i)*.015;}
    for(const v of vehicles){const t=(time*v.speed+v.offset)%1;if(v.route==='bridge'){const x=v.dir>0?6+t*39:45-t*39;v.g.position.set(x,8.65,bridgeZ+v.dir*.95);v.g.rotation.y=v.dir>0?0:Math.PI;}else{const x=v.dir>0?-43+t*45:2-t*45;v.g.position.set(x,10.58,-16+v.dir*1.05);v.g.rotation.y=v.dir>0?0:Math.PI;}}
    for(const p of people){
      if(p.path){const length=new THREE.Vector3(...p.path[0]).distanceTo(new THREE.Vector3(...p.path[1]));const t=(time*p.speed/length+p.phase)%2;const u=t<1?t:2-t;const start=new THREE.Vector3(...p.path[0]),end=new THREE.Vector3(...p.path[1]);p.g.position.copy(start.lerp(end,u));const dx=p.path[1][0]-p.path[0][0],dz=p.path[1][2]-p.path[0][2];p.g.rotation.y=Math.atan2(dx,dz)+(t<1?0:Math.PI);p.g.position.y+=Math.abs(Math.sin(time*5+p.phase))*.025;p.limbs[0].rotation.x=Math.sin(time*5+p.phase)*.45;p.limbs[2].rotation.x=-Math.sin(time*5+p.phase)*.45;p.limbs[1].rotation.x=-Math.sin(time*5+p.phase)*.35;p.limbs[3].rotation.x=Math.sin(time*5+p.phase)*.35;}
      else if(p.kind==='idle')p.g.rotation.y=Math.sin(time*.45+p.phase)*.2;
    }
    for(const b of boats){const t=(time*b.speed+b.offset)%1,p=b.curve.getPointAt(t),tan=b.curve.getTangentAt(t);b.g.position.copy(p);b.g.position.y+=Math.sin(time*1.5+b.offset*7)*.07;b.g.rotation.y=Math.atan2(tan.x,tan.z);b.g.rotation.z=Math.sin(time+b.offset*7)*.012;}
    for(const r of ripples){r.mesh.scale.x=(.6+Math.sin(time*.65+r.phase)*.25);r.mesh.position.x=r.baseX+Math.sin(time*.2+r.phase)*.35;}
    steam.forEach((m,i)=>{const t=(time*.35+i*.2)%1;m.position.set(-11+Math.sin(t*5+i)*.1,3.1+t*1.6,17.1);m.scale.setScalar(.05+t*.13);});
    for(const b of birds){const t=time*.095+b.phase;b.g.position.set(14+Math.sin(t)*17,29+Math.sin(t*1.5)*3,14+Math.cos(t)*11);b.g.rotation.y=-t;b.g.scale.y=.7+Math.sin(time*5+b.phase)*.5;}
  }
  update(0);
  return {land,motion,landmarks,update,waterMaterial,counts:{people:people.length,vehicles:vehicles.length,boats:boats.length,train:train.length},getTime:()=>last};
}
