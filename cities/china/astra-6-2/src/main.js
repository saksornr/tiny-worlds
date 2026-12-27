import './style.css';
import {T,staticRoot,livingRoot,batch,lit,makeLabels} from './model.js';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {buildWorld,waterUniforms} from './landscape.js';
import {addLife,animateLife,ferryPosition} from './life.js';
import {stops,svg,hydrate,drawCard,drawContours,toggleSound} from './interface.js';

import {lanternLights} from './architecture.js';
import {bakeSkylight} from './skylight.js';

const el=id=>document.getElementById(id),stage=el('stage');
const modes=[{name:'Daylight',icon:'sun',bg:'#eeeee3',sun:'#fff1dc',sky:'#f2f5ef',ground:'#c7bdac',pos:[-17,35,13],strength:2.43,ambient:1.74},
  {name:'Golden hour',icon:'sunset',bg:'#eee0c5',sun:'#ffc28c',sky:'#ffe5c3',ground:'#c2a38b',pos:[-26,21,9],strength:2.38,ambient:1.62},
  {name:'Lantern night',icon:'moon',bg:'#434f55',sun:'#c7deff',sky:'#abc5d4',ground:'#7b7975',pos:[-18,29,-12],strength:1.04,ambient:.72}];
let renderer,scene,camera,controls,sun,hemi,shadowPlane,current=0,mode=0,pinsOn=true,motion=null,home,frameH=34,t=0,lastFrame=0;
let night=0,gold=0,following=false;
const glows=[],offset=new T.Vector3(),ferryTarget=new T.Vector3();
const v=new T.Vector3(), targetColor=new T.Color(),prefersReduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const pinNodes=[];
function setLight(id){
  mode=id;const m=modes[id],b=el('light-button');
  b.innerHTML='<i data-icon="'+m.icon+'">'+svg(m.icon)+'</i><span>'+m.name+'</span><i data-icon="chevron">'+svg('chevron')+'</i>';
  document.body.classList.toggle('night',id===2);closeLight();
  document.querySelectorAll('#light-menu button').forEach((b,i)=>{b.classList.toggle('active',id===i);b.setAttribute('aria-pressed',id===i);});
  if(renderer){sun.position.fromArray(m.pos);renderer.shadowMap.needsUpdate=true;}
}
function closeLight(){el('light-menu').hidden=true;el('light-button').setAttribute('aria-expanded','false');}
function setupUI(){
  for(const [id,stop] of stops.entries()){
    const b=document.createElement('button');b.className='view';b.setAttribute('aria-pressed',id===0);
    b.innerHTML='<canvas aria-hidden="true"></canvas><span class="view-copy"><small>VIEW 0'+(id+1)+'</small><strong>'+stop.name+'</strong></span>';
    drawCard(b.querySelector('canvas'),id);b.onclick=()=>selectView(id);el('views').append(b);
    if(!id)continue;
    const gb=document.createElement('button');gb.className='guide-stop';
    gb.innerHTML='<span class="guide-number">0'+(id+1)+'</span><span><b>'+stop.name+'</b><small>'+stop.short+'</small></span><i class="arrow" data-icon="arrow"></i>';
    gb.onclick=()=>{el('guide-dialog').close();selectView(id);};el('guide-stops').append(gb);
    const pin=document.createElement('button');pin.className='pin';pin.innerHTML='0'+(id+1)+'<span class="pin-label">'+stop.name+'</span>';pin.setAttribute('aria-label','Visit '+stop.name);
    pin.onclick=()=>selectView(id);el('pins').append(pin);pinNodes.push(pin);
  }
  for(const [i,m] of modes.entries()){
    const b=document.createElement('button');b.innerHTML='<i data-icon="'+m.icon+'"></i>'+m.name;b.onclick=()=>setLight(i);el('light-menu').append(b);
  }
  el('light-button').onclick=()=>{const open=el('light-menu').hidden;el('light-menu').hidden=!open;el('light-button').setAttribute('aria-expanded',open);};
  document.addEventListener('pointerdown',e=>{if(!e.target.closest('.light-ui'))closeLight();});
  el('guide').onclick=()=>{closeLight();el('guide-dialog').showModal();};el('guide-close').onclick=()=>el('guide-dialog').close();
  el('guide-dialog').addEventListener('click',e=>{if(e.target===el('guide-dialog')){const b=e.target.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)el('guide-dialog').close();}});
  el('sound').onclick=toggleSound;el('note-close').onclick=()=>{el('field-note').hidden=true;setFollowing(false);};
  el('follow-boat').onclick=()=>{if(following)selectView(2);else setFollowing(true);};
  document.querySelectorAll('.camera-tools button').forEach(b=>b.onclick=()=>action(b.dataset.act));
  document.addEventListener('keydown',e=>{
    if(el('guide-dialog').open)return;
    if(e.key==='Escape'){closeLight();el('field-note').hidden=true;setFollowing(false);}
    if(e.altKey||e.metaKey||e.ctrlKey)return;
    if(e.key==='+'||e.key==='=')action('in');if(e.key==='-')action('out');if(e.key.toLowerCase()==='h')action('reset');
  });
  hydrate();setLight(0);
}
function setFollowing(value){
  following=value;el('follow-boat').setAttribute('aria-pressed',value);
  el('follow-boat').innerHTML=(value?'Leave the boat view':'Follow a sculling boat')+' <i>'+svg('arrow')+'</i>';
}
function action(type){
  if(type==='reset'){selectView(0);return;}
  if(type==='pins'){pinsOn=!pinsOn;el('pins').hidden=!pinsOn;document.querySelector('[data-act=pins]').setAttribute('aria-pressed',pinsOn);return;}
  if(!camera)return;
  motion=null;camera.zoom=T.MathUtils.clamp(camera.zoom*(type==='in'?1.24:1/1.24),controls.minZoom,controls.maxZoom);camera.updateProjectionMatrix();
}
function selectView(id,instant=false){
  if(!camera)return;current=id;setFollowing(false);el('follow-boat').hidden=id!==2;stage.classList.toggle('inspecting',id!==0);
  document.querySelectorAll('.view').forEach((b,i)=>b.setAttribute('aria-pressed',i===id));
  const stop=stops[id];let goal=id?{target:new T.Vector3(...stop.target),yaw:stop.yaw,pitch:stop.pitch,zoom:frameH/stop.span}:home;
  if(id && stage.clientWidth<650)goal.zoom=Math.min(goal.zoom,frameH*stage.clientWidth/stage.clientHeight/(id===1?8:14));
  if(id){el('note-kicker').textContent='FIELD NOTE  /  0'+(id+1);el('note-name').textContent=stop.name;el('note-text').textContent=stop.text;}
  el('field-note').hidden=!id;
  const az=controls.getAzimuthalAngle(),angle=az+Math.atan2(Math.sin(goal.yaw-az),Math.cos(goal.yaw-az));
  motion={elapsed:0,duration:instant||prefersReduced?0:.97,from:controls.target.clone(),to:goal.target.clone(),pitch0:Math.PI/2-controls.getPolarAngle(),pitch1:goal.pitch,yaw0:az,yaw1:angle,z0:camera.zoom,z1:goal.zoom};
  advanceMotion(0);
}
function pose(yaw,pitch,target){
  camera.position.set(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)).multiplyScalar(55).add(target);
  controls.target.copy(target);camera.lookAt(target);
}
function advanceMotion(dt){
  if(!motion)return;const m=motion;m.elapsed+=dt;const a=m.duration?Math.min(1,m.elapsed/m.duration):1,k=a*a*(3-2*a);
  v.lerpVectors(m.from,m.to,k);pose(T.MathUtils.lerp(m.yaw0,m.yaw1,k),T.MathUtils.lerp(m.pitch0,m.pitch1,k),v);
  camera.zoom=T.MathUtils.lerp(m.z0,m.z1,k);camera.updateProjectionMatrix();if(a===1)motion=null;
}
function resize(){
  const w=stage.clientWidth,h=stage.clientHeight,aspect=w/h,small=w<740;
  renderer.setSize(w,h);drawContours();
  const yaw=.566,pitch=.495,sx=Math.sin(yaw),cx=Math.cos(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch);
  const corners=[[-10,13.7,-6.10],[13,5.4,-8],[-4,4.6,-9]];
  for(const x of [-15.4,15.4])for(const z of [-11.7,11.7])for(const y of [-1.22,1.1])corners.push([x,y,z]);
  const xs=corners.map(([x,,z])=>cx*x-sx*z),ys=corners.map(([x,y,z])=>cp*y-sp*(sx*x+cx*z));
  const bottom=Math.min(...ys),top=Math.max(...ys),width=Math.max(...xs)-Math.min(...xs);
  const spanY=top-bottom;
  frameH=Math.max(spanY/(small?.76:.90),width/aspect/(small?.91:.87));
  camera.left=-frameH*aspect/2;camera.right=-camera.left;camera.top=frameH/2;camera.bottom=-camera.top;
  const xShift=small?0:-Math.min(1.8,frameH*aspect*.028);
  const yCenter=(top+bottom)/2+ (small?frameH*.045:.19);
  home={target:new T.Vector3(cx*xShift,yCenter/cp,-sx*xShift),yaw,pitch,zoom:1};
  controls.maxZoom=Math.max(5,frameH/5.0);
  selectView(current,true);controls.update();camera.updateProjectionMatrix();
}
function softFootprint(){
  const c=document.createElement('canvas');c.width=384;c.height=384;const q=c.getContext('2d');q.filter='blur(16px)';q.fillStyle='#42544389';
  q.fillRect(48,59,292,271);const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
  const plane=new T.Mesh(new T.PlaneGeometry(38,32),new T.MeshBasicMaterial({map,transparent:true,opacity:.52,depthWrite:false}));
  plane.rotation.x=-Math.PI/2;plane.position.set(.26,-1.215,.32);scene.add(plane);
}
function lanternHalos(){
  const c=document.createElement('canvas');c.width=c.height=64;const q=c.getContext('2d'),r=q.createRadialGradient(32,32,0,32,32,32);
  r.addColorStop(0,'rgba(255,195,98,.8)');r.addColorStop(.2,'rgba(255,165,69,.40)');r.addColorStop(.52,'rgba(245,140,55,.11)');r.addColorStop(1,'rgba(221,130,40,0)');
  q.fillStyle=r;q.fillRect(0,0,64,64);
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
  const material=new T.SpriteMaterial({map,transparent:true,depthWrite:false,blending:T.AdditiveBlending});
  for(const {lamp,s} of lanternLights){
    const sprite=new T.Sprite(material);sprite.position.setFromMatrixPosition(lamp.matrixWorld);sprite.scale.set(s*8.6,s*8.6,1);
    scene.add(sprite);glows.push(sprite);
  }
  lanternLights.length=0;
}
function start(){
  scene=new T.Scene();scene.background=new T.Color(modes[0].bg);
  renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance',alpha:false});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
  renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.055;
  const canvas=renderer.domElement;canvas.setAttribute('aria-label','Orbitable model of Suzhou. Drag to rotate, scroll to zoom, and right-drag to pan.');canvas.tabIndex=0;el('scene').append(canvas);
  camera=new T.OrthographicCamera(-25,25,18,-18,.1,200);camera.position.set(23,24,36);
  controls=new OrbitControls(camera,canvas);controls.enableDamping=true;controls.dampingFactor=.105;controls.rotateSpeed=.70;controls.panSpeed=.81;controls.zoomSpeed=1.0;
  controls.minZoom=.64;controls.maxZoom=6;controls.minPolarAngle=.10;controls.maxPolarAngle=Math.PI*.458;controls.screenSpacePanning=true;
  controls.addEventListener('start',()=>{motion=null;setFollowing(false);closeLight();});
  canvas.addEventListener('keydown',e=>{const delta={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,.09],ArrowDown:[0,-.09]}[e.key];
    if(delta){e.preventDefault();motion=null;pose(controls.getAzimuthalAngle()+delta[0],T.MathUtils.clamp(Math.PI/2-controls.getPolarAngle()+delta[1],.15,1.42),controls.target);controls.update();}});
  hemi=new T.HemisphereLight(modes[0].sky,modes[0].ground,modes[0].ambient);scene.add(hemi);
  sun=new T.DirectionalLight(modes[0].sun,modes[0].strength);sun.position.fromArray(modes[0].pos);sun.castShadow=true;
  sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-24,right:24,bottom:-23,top:24,near:.5,far:82});sun.shadow.normalBias=.026;sun.shadow.bias=-.00018;sun.shadow.camera.updateProjectionMatrix();scene.add(sun);
  const bounce=new T.DirectionalLight('#e2edef',.43);bounce.position.set(16,14,-16);scene.add(bounce);
  shadowPlane=new T.Mesh(new T.PlaneGeometry(600,600),new T.ShadowMaterial({color:0x465849,opacity:.10}));shadowPlane.rotation.x=-Math.PI/2;shadowPlane.position.y=-1.23;shadowPlane.receiveShadow=true;scene.add(shadowPlane);softFootprint();
  scene.add(staticRoot,livingRoot);buildWorld(scene);addLife();livingRoot.traverse(o=>{o.castShadow=false;});batch(staticRoot);waterUniforms.heightMap.value=bakeSkylight(staticRoot);lanternHalos();makeLabels(scene);
  resize();new ResizeObserver(resize).observe(stage);
  requestAnimationFrame(render);
}
function render(now){
  const realDt=lastFrame?Math.max(0,(now-lastFrame)/1000):0,dt=Math.min(realDt,.6);
  lastFrame=now;t+=prefersReduced?dt*.22:dt;
  advanceMotion(Math.min(realDt,1));controls.update();
  const m=modes[mode],k=1-Math.exp(-realDt*4.4);
  night=T.MathUtils.lerp(night,mode===2?1:0,k);gold=T.MathUtils.lerp(gold,mode===1?1:0,k);
  scene.background.lerp(targetColor.set(m.bg),k);sun.color.lerp(targetColor.set(m.sun),k);hemi.color.lerp(targetColor.set(m.sky),k);hemi.groundColor.lerp(targetColor.set(m.ground),k);
  sun.intensity=T.MathUtils.lerp(sun.intensity,m.strength,k);hemi.intensity=T.MathUtils.lerp(hemi.intensity,m.ambient,k);
  lit.emissiveIntensity=.04+night*.80+gold*.13;
  animateLife(t,night);
  if(following && !motion){
    ferryTarget.copy(ferryPosition);ferryTarget.y=1.18;
    offset.subVectors(ferryTarget,controls.target).multiplyScalar(1-Math.exp(-realDt*2.2));
    controls.target.add(offset);camera.position.add(offset);
    camera.zoom=T.MathUtils.lerp(camera.zoom,Math.min(controls.maxZoom,frameH/(stage.clientWidth<740?13.5:9.5)),1-Math.exp(-realDt*1.7));camera.updateProjectionMatrix();
  }
  for(const g of glows)g.visible=night>.02;
  if(glows.length)glows[0].material.opacity=night*.84;
  waterUniforms.time.value=t;waterUniforms.night.value=night;waterUniforms.gold.value=gold;
  camera.updateMatrixWorld();const w=stage.clientWidth,h=stage.clientHeight;
  pinNodes.forEach((b,i)=>{
    b.hidden=!pinsOn||current!==0;if(b.hidden)return;
    v.fromArray(stops[i+1].point).project(camera);const x=(v.x+1)*w/2,y=(1-v.y)*h/2-(w<740?11:16);
    b.hidden=x<20||x>w-20||y<1||y>h-14;if(!b.hidden){b.style.left=x+'px';b.style.top=Math.max(29,y)+'px';}
  });
  el('needle').style.transform='rotate('+(-controls.getAzimuthalAngle())+'rad)';
  renderer.render(scene,camera);el('loading').hidden=true;
  requestAnimationFrame(render);
}
setupUI();
requestAnimationFrame(()=>{try{start();}catch(error){console.error(error);el('loading').textContent='The atlas needs WebGL 2. Enable browser graphics acceleration and reload.';}});
