import './styles.css';
import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {Model,PI} from './model.js';
import {makeBuildings} from './architecture.js';
import {makeGround,updateWater,shadeWater} from './grounds.js';
import {makeLife} from './life.js';
import {brand,icon,illustration} from './graphics.js';
import {playSignal} from './signals.js';

const $=id=>document.getElementById(id);
const places=[
  {name:'Jackson Square',type:'Garden',copy:'Follow the diagonal paths to the bronze horseman. Beyond the iron fence, painters set up their easels while a brass trio gathers under the live oaks.',target:[0,1,-.4],pin:[-.3,3.55,.65],zoom:2.35,yaw:.40,elev:.63},
  {name:'St. Louis Cathedral',type:'Architecture',copy:'Three slate spires rise behind the square. Look for the clock above the arched doors, with the Cabildo and Presbytère standing on either side.',target:[0,6,-9.0],pin:[.1,17.43,-8.6],zoom:2.03,yaw:.27,elev:.42},
  {name:'Steamboat Natchez',type:'River life',copy:'Follow the steamer along the Mississippi. Its red sternwheel dips into the current beneath two black stacks and three decks of white railings.',target:[0,2,0],pin:[-3.2,3.95,0],mobile:'steamer',zoom:2.50,yaw:.38,elev:.41},
  {name:'Riverfront Streetcar',type:'Transit',copy:'A green streetcar glides along the levee, its trolley pole brushing the wire. At each end of the track it pauses, then heads back along the river.',target:[0,1.8,0],pin:[.23,3.05,0],mobile:'trolley',zoom:2.92,yaw:-.41,elev:.39}
];
const number=i=>String(i+1).padStart(2,'0');
$('brand-mark').innerHTML=brand;
document.querySelectorAll('[data-icon]').forEach(n=>n.innerHTML=icon(n.dataset.icon));
const skies=[['day','sun','Daylight'],['sunset','sunset','Golden hour'],['night','moon','Night']];
const moods=document.querySelector('.moods');
skies.forEach(([m,s,label])=>{
  const b=document.createElement('button');b.dataset.mood=m;b.innerHTML=icon(s,16)+'<span>'+label+'</span>';
  b.title=label;b.setAttribute('aria-label',label);b.setAttribute('aria-pressed',String(m==='day'));moods.append(b);
});
function cardInner(i){
  return illustration(i)+'<span class="card-text"><span class="card-type">'+number(i)+' / '+places[i].type+'</span><span class="card-name">'+places[i].name+'</span></span><span class="card-arrow">'+icon('upRight',15)+'</span>';
}
places.forEach((p,i)=>{
  const b=document.createElement('button');b.className='card';b.innerHTML=cardInner(i);
  b.setAttribute('aria-label','Explore '+p.name);b.setAttribute('aria-pressed','false');$('cards').append(b);
  const g=document.createElement('button');g.className='guide-stop';g.innerHTML=cardInner(i);g.setAttribute('aria-label','Visit '+p.name);$('guide-stops').append(g);
  const pin=document.createElement('button');pin.className='marker';pin.innerHTML=number(i)+'<span>'+p.name+'</span>';pin.setAttribute('aria-label','Focus on '+p.name);$('markers').append(pin);
});
const guide=$('guide');
$('guide-open').onclick=()=>guide.showModal();
$('guide-close').onclick=()=>guide.close();
guide.addEventListener('click',e=>{if(e.target===guide){const r=guide.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)guide.close();}});

function start(){
  const exhibit=$('exhibit'),canvas=$('world'),reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));
  renderer.setClearColor(0x000000,0);renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
  renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.02;
  const scene=new T.Scene(),camera=new T.OrthographicCamera(-50,50,30,-30,.1,340);
  const controls=new OrbitControls(camera,canvas);controls.enableDamping=true;controls.dampingFactor=.13;
  controls.minPolarAngle=.19;controls.maxPolarAngle=PI*.465;controls.minZoom=.67;controls.maxZoom=6.4;
  controls.rotateSpeed=.59;controls.zoomSpeed=.87;controls.panSpeed=.76;
  const sky=new T.HemisphereLight('#fff1d5','#9b9173',1.64);scene.add(sky);
  const sun=new T.DirectionalLight('#ffebc9',2.68);sun.position.set(-30,53,33);sun.castShadow=true;
  sun.shadow.mapSize.set(3072,3072);Object.assign(sun.shadow.camera,{left:-42,right:42,top:37,bottom:-38,near:1,far:142});
  sun.shadow.normalBias=.035;sun.shadow.bias=-.00012;sun.shadow.radius=2;scene.add(sun);
  const fill=new T.DirectionalLight('#b9dbd9',.60);fill.position.set(26,17,-37);scene.add(fill);
  const ground=new T.Mesh(new T.PlaneGeometry(260,260),new T.ShadowMaterial({opacity:.22}));
  ground.rotation.x=-PI/2;ground.position.y=-2.48;ground.receiveShadow=true;scene.add(ground);
  const contactCanvas=document.createElement('canvas');contactCanvas.width=contactCanvas.height=128;
  const ctx=contactCanvas.getContext('2d'),gradient=ctx.createRadialGradient(64,64,22,64,64,64);
  gradient.addColorStop(0,'rgba(10,24,16,.51)');gradient.addColorStop(.66,'rgba(10,24,16,.34)');gradient.addColorStop(1,'rgba(10,24,16,0)');
  ctx.fillStyle=gradient;ctx.fillRect(0,0,128,128);
  const blob=new T.Mesh(new T.PlaneGeometry(101,77),new T.MeshBasicMaterial({map:new T.CanvasTexture(contactCanvas),transparent:true,depthWrite:false}));
  blob.position.set(0,-2.47,1);blob.rotation.x=-PI/2;scene.add(blob);
  const uplights=[-3.5,3.5].map(x=>{
    const lamp=new T.SpotLight('#ffc185',0,20,PI*.20,.80,1.25);
    lamp.position.set(x,.62,-5.5);lamp.target.position.set(x*.47,6.6,-8.0);
    scene.add(lamp,lamp.target);return lamp;
  });
  const model=new Model(scene);makeGround(scene,model);makeBuildings(model);const life=makeLife(model);model.finish();life.update(0);
  const mainTarget=new T.Vector3(0,1,1.25),mainYaw=.54,mainElev=.55;
  const dims={w:1,h:1},v3=new T.Vector3(),projection=new T.Vector3(),tmp=new T.Vector3(),spherical=new T.Spherical();
  const markers=[...$('markers').children],cards=[...$('cards').children];
  let chosen=-1,flight=null,tracking=false,trackedLast=new T.Vector3(),paused=reduced,t=0,previous=performance.now(),activeMood='day';
  let dirty=true;
  controls.addEventListener('change',()=>{dirty=true;});
  function positionCamera(yaw,elev,target,zoom){
    camera.position.setFromSphericalCoords(100,PI/2-elev,yaw).add(target);controls.target.copy(target);
    camera.zoom=zoom;camera.updateProjectionMatrix();camera.lookAt(target);controls.update();
  }
  function resize(){
    dims.w=exhibit.clientWidth;dims.h=exhibit.clientHeight;const a=dims.w/dims.h;
    const mobile=dims.w<761;
    const w=Math.max(mobile?82:90, (mobile?48.5:53.5)*a);
    const h=w/a,px=mobile?.515:.548,py=mobile?.545:.535;
    dirty=true;
    camera.left=-w*px;camera.right=w*(1-px);camera.top=h*py;camera.bottom=-h*(1-py);
    camera.updateProjectionMatrix();renderer.setSize(dims.w,dims.h,false);
  }
  resize();positionCamera(mainYaw,mainElev,mainTarget,1);
  const observer=new ResizeObserver(resize);observer.observe(exhibit);
  function anchor(i,key,out){
    const p=places[i];out.fromArray(p[key]);if(p.mobile)out.applyMatrix4(life[p.mobile].matrixWorld);return out;
  }
  function updatePins() {
    const mobile=dims.w<761;
    for(let i=0;i<markers.length;i++){
      anchor(i,'pin',projection).project(camera);
      const x=(projection.x*.5+.5)*dims.w,y=(-projection.y*.5+.5)*dims.h-(mobile?7:10);
      markers[i].hidden=x<15||x>dims.w-15||y<15||y>dims.h-38||(chosen!==-1&&i!==chosen);
      markers[i].style.transform='translate('+Math.round(x)+'px,'+Math.round(y)+'px) translate(-50%,-100%)';
    }
    $('needle').setAttribute('transform','rotate('+(-controls.getAzimuthalAngle()*180/PI)+' 20 20)');
  }
  function setMood(value) {
    const themes={
      day:{hemi:'#fff1d5',ground:'#9b9173',ambient:1.64,sun:'#ffebc9',intensity:2.68,position:[-30,53,33],fill:'#b9dbd9',rim:.60,exposure:1.02},
      sunset:{hemi:'#ffdeb8',ground:'#9c7f70',ambient:1.18,sun:'#ffb26f',intensity:3.75,position:[-46,25,24],fill:'#c5a6c4',rim:.68,exposure:1.01},
      night:{hemi:'#abbfdb',ground:'#637077',ambient:.67,sun:'#bfd8f7',intensity:1.10,position:[-27,41,-26],fill:'#9cc9c1',rim:.40,exposure:.81}
    };
    const v=themes[value];dirty=true;activeMood=value;exhibit.dataset.mood=value;
    sky.color.set(v.hemi);sky.groundColor.set(v.ground);sky.intensity=v.ambient;
    sun.color.set(v.sun);sun.intensity=v.intensity;sun.position.fromArray(v.position);
    fill.color.set(v.fill);fill.intensity=v.rim;renderer.toneMappingExposure=v.exposure;
    uplights.forEach(l=>l.intensity=value==='night'?26:value==='sunset'?4:0);
    model.changeWindows(value==='night');shadeWater(value);
    renderer.shadowMap.needsUpdate=true;
    moods.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mood===value)));
  }
  moods.querySelectorAll('button').forEach(b=>b.onclick=()=>setMood(b.dataset.mood));setMood(activeMood);
  function toggleTime(change=true){
    dirty=true;if(change)paused=!paused;
    $('pause-icon').innerHTML=icon(paused?'play':'pause',14);$('pause-label').textContent=paused?'Play':'Pause';
    $('pause').setAttribute('aria-pressed',String(paused));$('pause').setAttribute('title',paused?'Resume city life':'Pause city life');
  }
  toggleTime(false);$('pause').onclick=()=>toggleTime();
  $('pins').onclick=()=>{const hide=!$('markers').hidden;$('markers').hidden=hide;$('pins').setAttribute('aria-pressed',String(!hide));};
  function select(i){
    chosen=i;tracking=false;dirty=true;exhibit.dataset.focused=String(i>=0);controls.update();
    const home=i<0,p=places[i];
    cards.forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)));
    markers.forEach((b,k)=>b.setAttribute('aria-current',String(i===k)));
    $('place-note').hidden=home;
    $('signal').hidden=home||!p.mobile;
    if(!home&&p.mobile){$('signal-label').textContent=p.mobile==='trolley'?'Ring the bell':'Blow the whistle';$('signal').disabled=false;}
    if(!home){$('note-number').textContent=number(i)+' / '+p.type;$('note-title').textContent=p.name;$('note-copy').textContent=p.copy;}
    guide.close();
    spherical.setFromVector3(tmp.subVectors(camera.position,controls.target));
    flight={start:performance.now(),duration:reduced?0:930,from:controls.target.clone(),yaw:spherical.theta,elev:PI/2-spherical.phi,zoom:camera.zoom,
      toYaw:home?mainYaw:p.yaw,toElev:home?mainElev:p.elev,toZoom:home?1:(dims.w<761?p.zoom*.87:p.zoom)};
    const delta=flight.toYaw-flight.yaw;flight.toYaw=flight.yaw+Math.atan2(Math.sin(delta),Math.cos(delta));
  }
  let signalTimer;
  $('signal').onclick=()=>{
    const mobile=places[chosen]?.mobile;if(!mobile)return;
    playSignal(mobile).catch(()=>{});
    if(mobile==='steamer'){
      if(!paused)life.whistle(t);
    }
    $('signal').disabled=true;$('signal-label').textContent=mobile==='steamer'?'Whistling…':'Ringing…';
    clearTimeout(signalTimer);
    signalTimer=setTimeout(()=>{
      $('signal').disabled=false;
      if(chosen>=0&&places[chosen].mobile)$('signal-label').textContent=places[chosen].mobile==='steamer'?'Blow the whistle':'Ring the bell';
    },1400);
  };
  function moveFlight(now){
    if(flight){
      const f=flight,amount=f.duration?Math.min(1,(now-f.start)/f.duration):1,u=amount*amount*(3-2*amount);
      const dest=chosen<0?mainTarget:anchor(chosen,'target',v3);
      tmp.lerpVectors(f.from,dest,u);
      positionCamera(T.MathUtils.lerp(f.yaw,f.toYaw,u),T.MathUtils.lerp(f.elev,f.toElev,u),tmp,T.MathUtils.lerp(f.zoom,f.toZoom,u));
      if(amount===1){flight=null;if(chosen>=0&&places[chosen].mobile){tracking=true;anchor(chosen,'target',trackedLast);}}
    }else if(tracking&&chosen>=0){
      anchor(chosen,'target',v3);tmp.subVectors(v3,trackedLast);controls.target.add(tmp);camera.position.add(tmp);trackedLast.copy(v3);
    }
  }
  function interrupt(){flight=null;tracking=false;}
  controls.addEventListener('start',interrupt);
  controls.addEventListener('end',()=>{controls.target.x=T.MathUtils.clamp(controls.target.x,-38,38);controls.target.z=T.MathUtils.clamp(controls.target.z,-27,27);controls.target.y=T.MathUtils.clamp(controls.target.y,-2,19);});
  cards.forEach((b,i)=>b.onclick=()=>select(i));markers.forEach((b,i)=>b.onclick=()=>select(i));
  [...$('guide-stops').children].forEach((b,i)=>b.onclick=()=>select(i));
  $('reset').onclick=$('note-close').onclick=()=>select(-1);
  function zoom(scale){flight=null;dirty=true;camera.zoom=T.MathUtils.clamp(camera.zoom*scale,controls.minZoom,controls.maxZoom);camera.updateProjectionMatrix();}
  $('zoom-in').onclick=()=>zoom(1.27);$('zoom-out').onclick=()=>zoom(1/1.27);
  canvas.addEventListener('keydown',e=>{
    if(e.key==='Home'){e.preventDefault();select(-1);return;}
    if(['+','=','-','_'].includes(e.key)){e.preventDefault();zoom(e.key==='+'||e.key==='='?1.20:1/1.20);return;}
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
    e.preventDefault();interrupt();spherical.setFromVector3(tmp.subVectors(camera.position,controls.target));
    if(e.key==='ArrowLeft')spherical.theta-=.10;if(e.key==='ArrowRight')spherical.theta+=.10;
    if(e.key==='ArrowUp')spherical.phi-=.08;if(e.key==='ArrowDown')spherical.phi+=.08;
    spherical.phi=T.MathUtils.clamp(spherical.phi,controls.minPolarAngle,controls.maxPolarAngle);
    camera.position.setFromSpherical(spherical).add(controls.target);controls.update();
  });
  let lastShadow=-1000;
  function tick(now){
    const dt=Math.min(.08,(now-previous)*.001);previous=now;
    if(!paused){
      t+=dt;life.update(t);updateWater(t);
      if(now-lastShadow>=90){renderer.shadowMap.needsUpdate=true;lastShadow=now;}
    }
    moveFlight(now);controls.update();
    if(dirty||!paused||flight){
      camera.updateMatrixWorld();updatePins();renderer.render(scene,camera);
      $('load-state').hidden=true;dirty=false;
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
try{start();}catch(error){
  console.error(error);$('load-state').textContent='The miniature needs WebGL. Enable hardware acceleration in your browser and reload to enter the city.';
}
