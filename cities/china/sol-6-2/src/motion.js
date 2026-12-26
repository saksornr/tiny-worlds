import { T, vec, between, pick, solid, across, palette as p, headlight, warmGlass } from './kit.js';
import { bridgePath, promenade, railPath, ferryPaths } from './terrain.js';

function attachment(scene) {
  const group = new T.Group();
  scene.add(group);
  return group;
}

function face(group, path, t, reverse = false) {
  const tangent = path.getTangentAt(t);
  group.rotation.y = -Math.atan2(tangent.z,tangent.x) + (reverse ? Math.PI : 0);
}

function rubberWheel(kit, x, y, z, radius, depth, parent) {
  kit.beam(vec(x,y,z-depth/2),vec(x,y,z+depth/2),radius,'#2c3430',parent);
  kit.beam(vec(x,y,z-depth*.54),vec(x,y,z+depth*.54),radius*.48,'#aba595',parent);
}

function roadVehicle(scene,kit,tint,bus = false) {
  const group = attachment(scene);
  const length = bus ? 1.89 : 1.08;
  const width = bus ? .58 : .48;
  kit.box(0,.21,0,length,.26,width,tint,group);
  if (bus) {
    kit.box(.026,.48,0,length-.11,.44,width-.018,'#efe3bc',group);
    kit.box(.93,.49,0,.025,.28,.49,'#658483',group);
    for (const z of [-width/2,width/2]) {
      for(let i=0;i<5;i++) kit.box(-.69+i*.336,.49,z,.278,.23,.028,'#526e6c',group);
      kit.box(.41,.39,z,.11,.43,.031,'#cdbfa3',group);
      kit.box(0,.35,z,length,.07,.028,tint,group);
    }
  } else {
    kit.box(-.075,.405,0,.604,.21,width*.83,'#668280',group);
    kit.box(-.095,.521,0,.50,.065,width*.90,tint,group);
    kit.box(-.077,.42,0,.058,.22,width*.886,tint,group);
    kit.box(.21,.37,0,.047,.095,width*.81,tint,group);
    if (tint === '#e5ac43') kit.box(-.092,.576,0,.20,.059,.155,'#f2d26e',group);
  }
  for (const x of [-length*.31,length*.32]) for (const z of [-width*.47,width*.47]) rubberWheel(kit,x,.122,z,bus ? .127 : .104,.104,group);
  for (const z of [-width*.28,width*.28]) {
    kit.box(length*.503,.23,z,.034,.068,.111,headlight,group);
    kit.box(-length*.504,.232,z,.033,.069,.098,'#ca5337',group);
  }
  return group;
}

function trainCar(scene,kit,index) {
  const group = attachment(scene);
  kit.box(0,.30,0,1.71,.49,.62,'#e7e8d3',group);
  kit.box(0,.625,0,1.68,.26,.57,'#ebe8d5',group);
  kit.box(0,.76,0,1.55,.085,.50,'#c3c8b5',group);
  kit.box(0,.128,0,1.63,.08,.663,'#638c52',group);
  kit.box(0,.226,0,1.72,.083,.645,'#45815e',group);
  if(index === 0 || index === 3) {
    const end = index === 0 ? 1 : -1;
    kit.box(end*.85,.41,0,.19,.53,.57,'#e3e6d1',group);
    kit.box(end*.953,.54,0,.034,.215,.45,'#4b6a66',group);
    for(const z of [-.18,.18]) kit.box(end*.951,.30,z,.04,.065,.10,headlight,group);
  }
  for(const z of [-.322,.322]) {
    for(let i=0;i<5;i++) kit.box(-.651+i*.319,.485,z,.242,.22,.027,i===2 ? '#b9bfac' : '#537a70',group);
    kit.box(0,.42,z,.045,.42,.042,'#9fae98',group);
  }
  return group;
}

function ferry(scene,kit,large) {
  const group = attachment(scene);
  const hull = [[-1.72,-.56],[-1.91,-.39],[-1.91,.39],[-1.68,.57],[.97,.57],[1.66,.35],[1.94,0],[1.66,-.35],[.97,-.57]];
  solid(group,hull,-.12,.22,'#7e4b3c','#e8dbc0',.045);
  kit.box(-.11,.42,0,2.68,.37,.92,'#f0e0b9',group);
  kit.box(-.22,.66,0,2.58,.15,1.04,large ? '#bc6548' : '#638575',group);
  for(const z of [-.466,.466]) {
    for(let i=0;i<8;i++) kit.box(-1.24+i*.312,.48,z,.243,.214,.042,warmGlass,group);
    kit.box(-.11,.294,z,2.62,.07,.05,'#b47759',group);
  }
  kit.box(1.13,.59,0,.21,.19,.61,'#62837a',group);
  if(large) {
    kit.box(-.48,.81,0,1.18,.24,.71,'#e7d9b2',group);
    kit.box(-.48,.94,0,1.29,.07,.79,'#ac6045',group);
    for(const z of [-.36,.36]) for(let i=0;i<4;i++) kit.box(-.88+i*.25,.84,z,.18,.12,.028,'#6a8680',group);
  }
  kit.cylinder(.42,large ? .97 : .84,0,.034,.5,'#eac99a',group);
  kit.box(.29,large ? 1.16 : 1.02,0,.22,.13,.018,p.red,group);
  if(!large) group.scale.setScalar(.74);

  const canvas = document.createElement('canvas');
  canvas.width = 192; canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const fade = ctx.createLinearGradient(0,0,192,0);
  fade.addColorStop(0,'rgba(226,249,230,0)');
  fade.addColorStop(.34,'rgba(226,249,230,.35)');
  fade.addColorStop(1,'rgba(236,253,230,.67)');
  ctx.strokeStyle = fade;
  for (let i=0;i<3;i++) {
    ctx.lineWidth = 2.6-i*.65;
    ctx.beginPath();
    ctx.moveTo(4+i*14,7+i*13);
    ctx.bezierCurveTo(67,14+i*11,139,53-i*4,191,52+i*3);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(4+i*14,121-i*13);
    ctx.bezierCurveTo(67,114-i*11,139,77+i*4,191,76-i*3);
    ctx.stroke();
  }
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  const wake = new T.Mesh(new T.PlaneGeometry(5.4,2.62),new T.MeshBasicMaterial({
    map:texture,transparent:true,depthWrite:false,opacity:.82,polygonOffset:true,polygonOffsetFactor:-1,
  }));
  wake.rotation.x = -Math.PI/2;
  wake.position.set(-3.76,-.023,0);
  group.add(wake);
  return group;
}

function person(scene,kit,shirt,seated = false) {
  const group = attachment(scene);
  const skin = pick(['#d99567','#edb789','#f0c198','#b97a59']);
  const hair = pick(['#292d29','#45382d','#372e27']);
  const pants = pick(['#414e49','#4a5960','#655346','#5e5b4e']);
  const bodyY = seated ? .52 : .65;
  kit.box(0,bodyY,0,.207,.29,.264,shirt,group);
  kit.ball(0,bodyY+.247,0,.117,.136,.117,skin,group);
  kit.ball(-.029,bodyY+.300,0,.111,.077,.118,hair,group);
  if (between(0,1) < .24) {
    kit.box(-.091,bodyY-.012,0,.112,.25,.221,'#a48356',group);
    kit.box(-.165,bodyY+.08,0,.102,.12,.19,'#ac895a',group);
  }
  const legs = [], arms = [];
  for (const direction of [-1,1]) {
    const leg = new T.Group();
    group.add(leg);
    leg.position.set(0,seated ? .394 : .466,direction*.067);
    kit.box(0,-.171,0,.107,.343,.108,pants,leg);
    kit.box(.038,-.385,0,.171,.085,.115,'#463c32',leg);
    if(seated) leg.rotation.z = Math.PI*.44;
    legs.push(leg);
    const arm = new T.Group();
    group.add(arm);
    arm.position.set(0,bodyY+.08,direction*.162);
    kit.box(0,-.073,0,.091,.173,.09,shirt,arm);
    kit.ball(0,-.188,0,.047,.075,.045,skin,arm);
    arms.push(arm);
  }
  return {group,legs,arms,seated};
}

function tram(scene,kit) {
  const a = vec(-40.8,20.4,-11.9);
  const b = vec(-13.8,11.4,-29.4);
  const cablePoint = (t,side) => a.clone().lerp(b,t).add(vec(side*.48,-1.52*Math.sin(t*Math.PI),side*.68));
  for(const side of [-1,1]){
    for(let i=0;i<36;i++) kit.beam(cablePoint(i/36,side),cablePoint((i+1)/36,side),.031,'#454e45');
  }
  for(const point of [a,b]){
    const base=point===a?5.2:2.45;
    kit.box(point.x,base+.46,point.z,2.18,.91,2.47,'#b7ac95');
    for(const side of [-1,1]){
      kit.beam(vec(point.x+side*.66,base,point.z+side*.88),vec(point.x+side*.46,point.y+.36,point.z+side*.68),.14,p.red);
    }
    kit.beam(vec(point.x-1.02,point.y+.38,point.z-.91),vec(point.x+1.02,point.y+.38,point.z+.91),.11,p.red);
    for(let y=base+1;y<point.y;y+=1.42) kit.beam(vec(point.x-.56,y,point.z-.59),vec(point.x+.56,y+.94,point.z+.61),.055,'#a35942');
  }
  const gondolas=[];
  for(const side of [-1,1]){
    const group=attachment(scene);
    group.rotation.y=.55;
    kit.beam(vec(0,0,0),vec(0,-.88,0),.037,p.ink,group);
    kit.box(0,-.94,0,1.21,.10,.76,'#eacd9d',group);
    kit.box(0,-1.26,0,1.22,.57,.77,p.vermilion,group);
    kit.box(0,-1.27,0,1.23,.28,.785,'#537b79',group);
    kit.box(0,-1.30,0,1.247,.289,.64,'#688b87',group);
    for(const x of [-.40,0,.40]) kit.box(x,-1.26,0,.041,.32,.795,'#e4c49d',group);
    kit.box(0,-1.59,0,1.12,.095,.70,p.red,group);
    gondolas.push({ group,side });
  }
  return {cablePoint,gondolas};
}

const fract = (value) => value - Math.floor(value);
const pingPong = (value) => .5 - .5 * Math.cos(Math.PI * 2 * value);
const edgeEase = (t) => T.MathUtils.smoothstep(t,0,.041) * T.MathUtils.smoothstep(1-t,0,.041);

export function populate(scene,kit,movingTrees,waterClock) {
  const roadTraffic = [];
  const colors=['#e5ac43','#e6e0cd','#ad603f','#497c72','#d99e48','#b7b9a2'];
  for(const [path,total,period] of [[promenade,12,53],[bridgePath,5,23]]) {
    for(let i=0;i<total;i++){
      const group=roadVehicle(scene,kit,colors[i%colors.length],i%7===3);
      roadTraffic.push({path,period,group,phase:(i+.36)/total,reverse:i%2===1});
    }
  }
  const train = Array.from({length:4},(_,index)=>trainCar(scene,kit,index));
  const ferries = [
    { group:ferry(scene,kit,true), path:ferryPaths[0], phase:.84, period:106, size:1 },
    { group:ferry(scene,kit,false), path:ferryPaths[0], phase:.16, period:113, size:.75, reverse:true },
    { group:ferry(scene,kit,true), path:ferryPaths[1], phase:.39, period:120, size:.88 },
  ];
  const cable = tram(scene,kit);
  const people=[];
  const shirts=['#b74736','#e2cc9f','#546f77','#c8964d','#586e53','#ac6649','#efe0ba','#77968b'];
  const walk = (x,y,z,index,distance) => {
    const avatar=person(scene,kit,pick(shirts));
    people.push({...avatar,x,y,z,distance,phase:between(0,6.28),pace:between(.32,.64),angle:Math.PI*(index%2)});
  };
  for(let i=0;i<22;i++){
    const t=(i+.6)/23;
    const q=across(promenade,t,1.37,-.14);
    if(q.x<6.1 || q.x>9.8) walk(q.x,q.y,q.z,i,between(.27,1.03));
  }
  for(let i=0;i<8;i++) walk(-13.0+i*2.50,4.25,9.71,i,between(.19,.6));
  for(let i=0;i<5;i++) walk(-10.1+i*3.02,6.58,7.57,i,between(.21,.71));
  for(const [i,[x,y,z]] of [[-33,2.17,34.32],[-25,2.17,34.5],[-13,2.17,34],[-6,2.17,33.8],[3.6,2.19,32.8],[23.5,1.85,34.3],[34,1.85,34.0]].entries()) walk(x,y,z,i,.77);
  for(const [x,y,z] of [[-25.17,2.35,34.71],[-12.92,2.35,34.58],[23.27,2.23,10.96]]) {
    const seated=person(scene,kit,pick(shirts),true);
    people.push({...seated,x,y,z,distance:0,phase:between(0,6.28),pace:.41,angle:-Math.PI/2});
  }

  const buoys=[];
  for(const [x,z] of [[-32.4,21.0],[-24,20.61],[1.8,19.5],[18.6,15.11],[21.1,14.1],[36.1,11.1],[-16.0,-20.98]]) {
    const group=attachment(scene);
    kit.cylinder(0,.035,0,.16,.13,'#b25740',group);
    kit.ball(0,.11,0,.115,.126,.115,'#d68a5c',group);
    kit.cylinder(0,.23,0,.038,.19,'#f2dfae',group);
    buoys.push({group,x,z,phase:between(0,6.28)});
  }

  function tick(time) {
    waterClock.value=time;
    movingTrees.forEach(({ parent,phase }) => {
      parent.rotation.x=.025*Math.sin(time*.84+phase);
      parent.rotation.z=.035*Math.sin(time*.56+phase);
    });
    for(const {path,period,group,phase,reverse} of roadTraffic){
      const progress=fract(time/period+phase);
      const t=reverse?1-progress:progress;
      const side=(reverse?-1:1)*(path===bridgePath?.66:.48);
      group.position.copy(across(path,t,side,.034));
      group.scale.setScalar(edgeEase(t)*.97);
      face(group,path,t,reverse);
    }
    const trainDistance = railPath.getLength();
    const interval = (time + 11.5) / 52;
    const lead = .09 + .83 * pingPong(interval);
    for(const [index,group] of train.entries()){
      const t=T.MathUtils.clamp(lead-index*1.87/trainDistance,.003,.997);
      group.position.copy(railPath.getPointAt(t));
      group.position.y += .027;
      face(group,railPath,t);
      group.scale.setScalar(edgeEase(t));
    }
    for(const { group,path,phase,period,size,reverse } of ferries){
      const progress=fract(time/period+phase);
      const t=reverse?1-progress:progress;
      group.position.copy(across(path,t,reverse?.94:0));
      group.position.y+=.024*Math.sin(time*1.6+phase*18);
      group.scale.setScalar(edgeEase(t) * size);
      face(group,path,t,reverse);
      group.rotation.x=.035*Math.sin(time*1.49+phase*5);
    }
    const ride=pingPong(time/45+.29);
    for(const {group,side} of cable.gondolas){
      group.position.copy(cable.cablePoint(side===1?ride:1-ride,side));
      group.rotation.z=.042*Math.sin(time*1.3+side);
      group.rotation.x=.043*Math.sin(time*.91+side);
    }
    for(const {group,legs,arms,x,y,z,phase,pace,distance,angle,seated} of people){
      const stride=time*pace+phase;
      const swing=Math.sin(time*6.9+phase);
      group.position.set(x+Math.sin(stride)*distance,y+(seated?0:Math.abs(swing)*.033),z+.09*Math.cos(stride));
      group.rotation.y=seated?angle:Math.cos(stride)>0?0:Math.PI;
      for(let i=0;i<2;i++){
        if(!seated) legs[i].rotation.z=swing*.51*(i===0?1:-1);
        arms[i].rotation.z=seated?.92+.16*Math.sin(time*1.41+phase+i):swing*.40*(i===0?-1:1);
      }
    }
    for(const {group,x,z,phase} of buoys){
      group.position.set(x,.16+.035*Math.sin(time*1.57+phase),z);
      group.rotation.x=.093*Math.sin(time*1.18+phase);
    }
  }

  return tick;
}
