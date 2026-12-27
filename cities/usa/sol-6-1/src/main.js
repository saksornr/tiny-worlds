import './style.css';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { createCity } from './city.js';
import { LANDMARKS, smoothstep, mix } from './math.js';

const $ = selector => document.querySelector(selector);
let toastTimer;
const world = $('#world');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
} catch (error) {
  $('#loading').classList.add('loaded');$('#webgl-error').hidden=false;
  throw error;
}
renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.12;
renderer.outputColorSpace=THREE.SRGBColorSpace;
world.appendChild(renderer.domElement);
renderer.domElement.setAttribute('aria-hidden','true');
const scene = new THREE.Scene();
scene.background=new THREE.Color('#e8ede4');
scene.fog=new THREE.Fog('#e8ede4',155,290);
const camera=new THREE.OrthographicCamera(-70,70,45,-45,.1,400);
const controls=new OrbitControls(camera,renderer.domElement);
controls.enableDamping=true;controls.dampingFactor=.065;
controls.minDistance=25;controls.maxDistance=200;
controls.minZoom=.55;controls.maxZoom=3.7;
controls.minPolarAngle=.22;controls.maxPolarAngle=Math.PI*.465;
controls.rotateSpeed=.55;controls.zoomSpeed=.85;controls.panSpeed=.7;
controls.autoRotateSpeed=.35;
controls.mouseButtons={LEFT:THREE.MOUSE.ROTATE,MIDDLE:THREE.MOUSE.DOLLY,RIGHT:THREE.MOUSE.PAN};
controls.touches={ONE:THREE.TOUCH.ROTATE,TWO:THREE.TOUCH.DOLLY_PAN};
const hemi=new THREE.HemisphereLight('#fff4d9','#9caa8e',2.05);scene.add(hemi);
const sun=new THREE.DirectionalLight('#ffe0ac',3.2);sun.position.set(-38,66,24);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-62,right:62,top:60,bottom:-60,near:1,far:170});sun.shadow.bias=-.0003;sun.shadow.normalBias=.045;sun.shadow.radius=3;scene.add(sun);
const fill=new THREE.DirectionalLight('#cfebe3',.8);fill.position.set(40,20,-40);scene.add(fill);
const bounce=new THREE.DirectionalLight('#e9c4a3',.3);bounce.position.set(0,10,45);scene.add(bounce);
const floor=new THREE.Mesh(new THREE.PlaneGeometry(2000,2000),new THREE.MeshStandardMaterial({color:'#e8ede4',roughness:1}));floor.rotation.x=-Math.PI/2;floor.position.y=-2.05;floor.receiveShadow=true;scene.add(floor);
const city=createCity(scene);
const composer=new EffectComposer(renderer);
composer.renderTarget1.samples=4;composer.renderTarget2.samples=4;
composer.addPass(new RenderPass(scene,camera));
const bloom=new UnrealBloomPass(new THREE.Vector2(innerWidth/2,innerHeight/2),.12,.4,1.9);composer.addPass(bloom);composer.addPass(new OutputPass());
renderer.info.autoReset=false;
function draw(){renderer.info.reset();composer.render();}

let initialSize=80;
const overviewTarget=new THREE.Vector3();
const overviewOffset=new THREE.Vector3(76,88,110).normalize().multiplyScalar(130);
let tourActive=false,tourIndex=0,tourDeadline=0,tourTimer=null;
let cameraFlight=null;let paused=reducedMotion;let simulationTime=0;let elapsed=0;
const discovered=new Set();
const projected=new THREE.Vector3();
const landmarks=[];
let currentLandmark=null;
const pinLayer=$('#location-labels');
const makePin=(landmark,index)=>{
  const button=document.createElement('button');button.className='landmark-pin';button.dataset.landmark=landmark.id;
  button.setAttribute('aria-label',`Explore ${landmark.name}`);button.innerHTML=`<span class="pin-dot">${index+1}</span><span>${index===0?'St. Louis Cathedral':index===2?'French Quarter':index===3?'French Market':index===4?'The Mississippi':landmark.name}</span>`;
  pinLayer.appendChild(button);button.addEventListener('click',()=>{stopTour();selectLandmark(index);});
  const entry=document.createElement('button');entry.innerHTML=`<span>0${index+1}</span>${landmark.name}<span>↗</span>`;entry.addEventListener('click',()=>{stopTour();selectLandmark(index);toggleMenu(false);});$('#landmark-list').appendChild(entry);
  landmarks.push({button,data:landmark,position:new THREE.Vector3(...landmark.position),entry});
};
LANDMARKS.forEach(makePin);

function adjustFrustum(){
  const aspect=innerWidth/innerHeight;
  initialSize=innerWidth<760?105/aspect:Math.max(80,132/aspect);
  camera.left=-initialSize*aspect/2;camera.right=initialSize*aspect/2;camera.top=initialSize/2;camera.bottom=-initialSize/2;camera.updateProjectionMatrix();
  if(innerWidth<760){overviewTarget.set(-12.4,16,-18);}else{overviewTarget.set(-13,0,7.5);}
}
function flyTo(target,zoom=1,duration=1.6,offset=null){
  const direction=offset?offset.clone():camera.position.clone().sub(controls.target).normalize().multiplyScalar(130);
  if(!offset){direction.y=Math.max(direction.y,57);direction.normalize().multiplyScalar(130);}
  cameraFlight={start:elapsed,duration:reducedMotion?.01:duration,fromPos:camera.position.clone(),toPos:target.clone().add(direction),fromTarget:controls.target.clone(),toTarget:target.clone(),fromZoom:camera.zoom,toZoom:zoom};
}
function overview(animate=true){
  currentLandmark=null;document.body.classList.remove('exploring');$('#landmark-card').hidden=true;landmarks.forEach(p=>p.button.classList.remove('active'));
  adjustFrustum();
  if(animate)flyTo(overviewTarget,1,1.7,overviewOffset);else{controls.target.copy(overviewTarget);camera.position.copy(overviewTarget).add(overviewOffset);camera.zoom=1;camera.updateProjectionMatrix();controls.update();}
}
adjustFrustum();overview(false);
function selectLandmark(index){
  const data=LANDMARKS[index];currentLandmark=index;document.body.classList.add('exploring');discovered.add(data.id);
  $('#card-kicker').textContent=data.kicker;$('#card-title').textContent=data.name;$('#card-description').textContent=data.description;$('#card-index').textContent=`LITTLE DISCOVERY 0${index+1} / 05`;$('#landmark-card').hidden=false;
  $('#discovery-count').textContent=`${discovered.size} / 5`;
  landmarks.forEach((pin,i)=>{pin.button.classList.toggle('active',index===i);pin.button.classList.toggle('discovered',discovered.has(pin.data.id));pin.button.querySelector('.pin-dot').textContent=discovered.has(pin.data.id)?'✓':`${i+1}`;});
  const focus=new THREE.Vector3(...data.target);
  // Preserve space for the story card, and pull in without losing neighborhood context.
  if(innerWidth>760){focus.x-=5;focus.z+=2;}
  const targetZoom=innerWidth<760?1.55:Math.min(1.9,80/data.distance*.82);
  flyTo(focus,targetZoom,1.8,new THREE.Vector3(65,78,100).normalize().multiplyScalar(130));
  if(discovered.size===5)toast('All five little discoveries. You know your way around.');
}
function stopTour(){
  tourActive=false;clearTimeout(tourTimer);$('#tour').innerHTML='<span class="button-orbit">↗</span> Take a little tour <span class="button-arrow">→</span>';$('#tour').setAttribute('aria-pressed','false');
}
function nextTourStop(){
  if(!tourActive)return;
  if(tourIndex>=LANDMARKS.length){stopTour();overview();toast('Thanks for wandering. There’s always a little more to find.');return;}
  selectLandmark(tourIndex++);tourDeadline=elapsed+10;
}
$('#tour').addEventListener('click',()=>{
  if(tourActive){stopTour();return;}
  tourActive=true;tourIndex=0;$('#tour').innerHTML='<span class="button-orbit">◷</span> Wandering the city <span class="button-arrow">×</span>';$('#tour').setAttribute('aria-pressed','true');nextTourStop();
});
$('#close-card').addEventListener('click',()=>{stopTour();overview();});
$('#next-landmark').addEventListener('click',()=>{const next=((currentLandmark??-1)+1)%LANDMARKS.length;if(tourActive){tourIndex=next+1;tourDeadline=elapsed+10;}selectLandmark(next);});
function toggleMenu(force){const open=typeof force==='boolean'?force:$('#landmark-menu').hidden;$('#landmark-menu').hidden=!open;$('#landmarks-toggle').setAttribute('aria-expanded',String(open));}
$('#landmarks-toggle').addEventListener('click',()=>toggleMenu());
$('#reset').addEventListener('click',()=>{stopTour();controls.autoRotate=false;$('#auto-rotate').setAttribute('aria-pressed','false');$('#auto-rotate').setAttribute('aria-label','Enable slow orbit');overview();});
$('#auto-rotate').addEventListener('click',()=>{controls.autoRotate=!controls.autoRotate;$('#auto-rotate').setAttribute('aria-pressed',String(controls.autoRotate));$('#auto-rotate').setAttribute('aria-label',controls.autoRotate?'Disable slow orbit':'Enable slow orbit');toast(controls.autoRotate?'A slow turn around the city.':'A little stillness.');});
function togglePause(){paused=!paused;$('#pause').setAttribute('aria-pressed',String(paused));$('#pause').setAttribute('aria-label',paused?'Resume city life':'Pause city life');$('#pause').setAttribute('title',paused?'Resume city life':'Pause city life');$('#pause').innerHTML=paused?'<svg viewBox="0 0 24 24"><path d="M8 5l10 7-10 7z"/></svg>':'<svg viewBox="0 0 24 24"><path d="M9 5v14M15 5v14"/></svg>';toast(paused?'A little moment, held still.':'Life goes on in the Big Easy.');}
$('#pause').addEventListener('click',togglePause);
if(paused){paused=false;togglePause();}
controls.addEventListener('start',()=>{cameraFlight=null;stopTour();toggleMenu(false);});
controls.addEventListener('end',()=>{});

const moods={
  day:{background:'#e6ede3',floor:'#e6ede3',sky:'#f8f4dc',ground:'#a0b195',sun:'#fff1cb',sunPower:3.35,ambient:2.1,fill:'#d0e8e8',fillPower:.7,sunPosition:[-30,75,40],exposure:1.06,night:0,bloom:.08,time:'3:15 PM',label:'AFTERNOON',note:'A café table, a sunny square, and nowhere to hurry.'},
  golden:{background:'#e8ede4',floor:'#e8ede4',sky:'#fff1d5',ground:'#9eab88',sun:'#ffddaa',sunPower:3.15,ambient:2.05,fill:'#d2e9e0',fillPower:.8,sunPosition:[-38,60,22],exposure:1.12,night:0,bloom:.12,time:'6:24 PM',label:'GOLDEN HOUR',note:'Slow down. The streetcar will be along soon.'},
  night:{background:'#344d51',floor:'#344d51',sky:'#bacada',ground:'#73837c',sun:'#b9cbe0',sunPower:1.5,ambient:1.1,fill:'#f3b883',fillPower:1.0,sunPosition:[-30,45,-25],exposure:.95,night:1,bloom:.55,time:'8:12 PM',label:'BLUE HOUR',note:'Lanterns on. Windows glowing. The evening is just beginning.'}
};
let moodName='golden',moodTransition=null;
function setMood(name,instant=false){
  const mood=moods[name];if(!mood)return;moodName=name;
  const before={bg:scene.background.clone(),floor:floor.material.color.clone(),sky:hemi.color.clone(),ground:hemi.groundColor.clone(),sun:sun.color.clone(),fill:fill.color.clone(),sunPower:sun.intensity,ambient:hemi.intensity,fillPower:fill.intensity,sunPosition:sun.position.clone(),exposure:renderer.toneMappingExposure,bloom:bloom.strength,night:cityNight};
  moodTransition={start:elapsed,duration:instant?.001:2.2,before,to:mood};
  document.querySelectorAll('[data-mood]').forEach(button=>{const selected=button.dataset.mood===name;button.classList.toggle('selected',selected);button.setAttribute('aria-pressed',String(selected));const label={day:'Afternoon',golden:'Golden hour',night:'Blue hour'}[button.dataset.mood];let span=button.querySelector('span');if(selected){if(!span){span=document.createElement('span');button.appendChild(span);}span.textContent=label;}else span?.remove();});
  $('#time-label').textContent=mood.time;$('#mood-label').textContent=mood.label;$('#field-note-text').textContent=mood.note;
  document.documentElement.style.setProperty('--ink',name==='night'?'#e3e6d0':'#2b4238');
  document.body.classList.toggle('night',name==='night');
}
let cityNight=0;setMood('golden',true);
document.querySelectorAll('[data-mood]').forEach(button=>button.addEventListener('click',()=>setMood(button.dataset.mood)));
function updateMood(){
  if(!moodTransition)return;const {start,duration,before,to}=moodTransition,t=smoothstep(Math.min(1,(elapsed-start)/duration));
  scene.background.copy(before.bg).lerp(new THREE.Color(to.background),t);scene.fog.color.copy(scene.background);
  floor.material.color.copy(before.floor).lerp(new THREE.Color(to.floor),t);hemi.color.copy(before.sky).lerp(new THREE.Color(to.sky),t);hemi.groundColor.copy(before.ground).lerp(new THREE.Color(to.ground),t);
  sun.color.copy(before.sun).lerp(new THREE.Color(to.sun),t);fill.color.copy(before.fill).lerp(new THREE.Color(to.fill),t);
  sun.intensity=mix(before.sunPower,to.sunPower,t);hemi.intensity=mix(before.ambient,to.ambient,t);fill.intensity=mix(before.fillPower,to.fillPower,t);
  sun.position.copy(before.sunPosition).lerp(new THREE.Vector3(...to.sunPosition),t);
  renderer.toneMappingExposure=mix(before.exposure,to.exposure,t);bloom.strength=mix(before.bloom,to.bloom,t);cityNight=mix(before.night,to.night,t);city.setNight(cityNight);
  if(t===1)moodTransition=null;
}
$('#info-toggle').addEventListener('click',()=>$('#about-dialog').showModal());
$('#close-about').addEventListener('click',()=>$('#about-dialog').close());
$('#about-dialog').addEventListener('click',event=>{if(event.target===$('#about-dialog')){const rect=event.target.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)event.target.close();}});
function toast(message){$('#toast').textContent=message;$('#toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),4000);}
$('#screenshot').addEventListener('click',()=>{
  draw();
  try{
    const canvas=document.createElement('canvas');canvas.width=renderer.domElement.width;canvas.height=renderer.domElement.height;const ctx=canvas.getContext('2d');ctx.drawImage(renderer.domElement,0,0);
    const ratio=canvas.width/innerWidth;ctx.fillStyle=moodName==='night'?'#f4e3be':'#304b3c';ctx.textAlign='left';ctx.font=`${38*ratio}px Georgia`;ctx.fillText('Little Big Easy.',36*ratio,55*ratio);ctx.font=`${9*ratio}px Arial`;ctx.fillText('NEW ORLEANS, LOUISIANA  /  A MINIATURE AMERICAN CITY',38*ratio,76*ratio);ctx.textAlign='right';ctx.font=`${9*ratio}px Arial`;ctx.fillText('A LITTLE SOUL. A LITTLE MAGIC.',canvas.width-35*ratio,canvas.height-25*ratio);
    canvas.toBlob(blob=>{if(!blob){toast('Couldn’t save this postcard. Try again.');return;}const a=document.createElement('a');const url=URL.createObjectURL(blob);a.download=`little-big-easy-${moodName}.png`;a.href=url;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);toast('A little New Orleans, saved for you.');},'image/png');
  }catch(error){console.warn('Postcard export:',error);toast('Couldn’t save this postcard. Try again.');}
});
document.addEventListener('keydown',event=>{
  const isInput=event.target instanceof HTMLElement&&/INPUT|TEXTAREA|SELECT|BUTTON|A/.test(event.target.tagName);
  if($('#about-dialog').open)return;
  if(event.key==='Escape'){stopTour();toggleMenu(false);if(document.body.classList.contains('exploring'))overview();return;}
  if(isInput)return;
  if(event.code==='Space'){event.preventDefault();togglePause();}
  if(event.key.toLowerCase()==='r'){stopTour();overview();}
});
window.addEventListener('resize',()=>{const wasOverview=currentLandmark===null;adjustFrustum();renderer.setSize(innerWidth,innerHeight);composer.setSize(innerWidth,innerHeight);needsRender=true;if(wasOverview&&!cameraFlight){controls.target.copy(overviewTarget);camera.position.copy(overviewTarget).add(overviewOffset);camera.zoom=1;camera.updateProjectionMatrix();}});
renderer.domElement.addEventListener('webglcontextlost',event=>{event.preventDefault();toast('The little city is resting. Reload to bring it back.');});
function updatePins(){
  const cardOpen=!$('#landmark-card').hidden;
  for(const pin of landmarks){
    projected.copy(pin.position).project(camera);
    const x=(projected.x*.5+.5)*innerWidth,y=(-projected.y*.5+.5)*innerHeight;
    pin.button.style.left=`${x.toFixed(1)}px`;pin.button.style.top=`${y.toFixed(1)}px`;
    const behind=projected.z>1||projected.z< -1;
    const introOverlap=!document.body.classList.contains('exploring')&&(innerWidth>760?x<innerWidth*.27&&y<innerHeight*.73:x<230&&y<340);
    const cardOverlap=cardOpen&&(innerWidth>760?x>innerWidth-330&&y>innerHeight*.2&&y<innerHeight*.65:y>innerHeight-390&&y<innerHeight-110);
    const hidden=behind||x<25||x>innerWidth-25||y<95||y>innerHeight-135||introOverlap||cardOverlap;
    pin.button.style.opacity=hidden?'0':cardOpen&&currentLandmark!==LANDMARKS.indexOf(pin.data)?'.6':'1';pin.button.style.pointerEvents=hidden?'none':'auto';pin.button.tabIndex=hidden?-1:0;
  }
  const angle=Math.atan2(camera.position.x-controls.target.x,camera.position.z-controls.target.z);
  $('#compass-needle').style.transform=`rotate(${-angle*180/Math.PI}deg)`;
}
let needsRender=true;
controls.addEventListener('change',()=>{needsRender=true;});
let lastTime=performance.now(),frameCount=0,performanceTotal=0;
let ready=false;
function animate(now){
  requestAnimationFrame(animate);
  const rawDt=(now-lastTime)/1000,dt=Math.min(rawDt,.05);lastTime=now;elapsed+=Math.min(rawDt,1);
  if(!document.hidden){
    const moving=!paused||cameraFlight||moodTransition||controls.autoRotate||!ready;
    if(!paused){simulationTime+=dt;city.update(simulationTime,dt);}
    updateMood();
    if(cameraFlight){const f=cameraFlight;const t=smoothstep(Math.min(1,(elapsed-f.start)/f.duration));camera.position.lerpVectors(f.fromPos,f.toPos,t);controls.target.lerpVectors(f.fromTarget,f.toTarget,t);camera.zoom=mix(f.fromZoom,f.toZoom,t);camera.updateProjectionMatrix();if(t===1)cameraFlight=null;}
    controls.update();if(moving||needsRender){updatePins();draw();needsRender=false;}
    if(tourActive&&elapsed>=tourDeadline)nextTourStop();
    if(!ready&&frameCount>3){ready=true;$('#loading').classList.add('loaded');window.dispatchEvent(new Event('city-ready'));}
    if(frameCount>10&&frameCount<100){performanceTotal+=rawDt;if(frameCount===99&&performanceTotal/89>.043){const ratio=Math.max(.8,Math.min(devicePixelRatio,1.2));renderer.setPixelRatio(ratio);renderer.setSize(innerWidth,innerHeight);composer.setPixelRatio(ratio);composer.setSize(innerWidth,innerHeight);}}
    frameCount++;
  }
}
requestAnimationFrame(animate);
// A compact read-only diagnostics surface supports browser verification.
window.__CITY__={
  get ready(){return ready;},get mood(){return moodName;},get paused(){return paused;},get time(){return simulationTime;},get tourActive(){return tourActive;},get orbiting(){return controls.autoRotate;},get transitioning(){return !!moodTransition;},get discoveries(){return [...discovered];},get counts(){return city.counts;},
  get camera(){return {position:camera.position.toArray(),target:controls.target.toArray(),zoom:camera.zoom};},
  get boat(){return {position:city.boat.position.toArray(),rotation:city.boat.rotation.y};},
  get renderer(){return {calls:renderer.info.render.calls,triangles:renderer.info.render.triangles,geometries:renderer.info.memory.geometries,textures:renderer.info.memory.textures};},
  get viewport(){return {width:innerWidth,height:innerHeight,pixelRatio:renderer.getPixelRatio()};}
};
