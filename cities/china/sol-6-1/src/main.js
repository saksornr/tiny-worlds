import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { createCity } from './city.js';
import { chineseSVG } from './lettering.js';
import './style.css';

const host=document.querySelector('#world');
document.querySelector('.brand-icon').innerHTML=chineseSVG('山');
document.querySelector('.chinese-title').innerHTML=chineseSVG('重庆',{vertical:true});
document.querySelector('.loading-glyph').innerHTML=chineseSVG('山');
let renderer;
try { renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'}); }
catch(error){document.querySelector('#loading').innerHTML='<div class="loading-glyph">山</div><span>This little world needs WebGL.</span><p>Please enable hardware acceleration and reload.</p>';throw error;}
renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.8));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.2;
host.appendChild(renderer.domElement);
renderer.domElement.setAttribute('aria-label','Chongqing miniature. Drag to orbit, scroll to zoom, or choose a numbered landmark.');
renderer.domElement.setAttribute('tabindex','0');
const scene=new THREE.Scene();scene.background=new THREE.Color('#e6e5d8');scene.fog=new THREE.Fog('#e6e5d8',100,220);
const camera=new THREE.OrthographicCamera(-40,40,27,-27,.1,320);
const home={position:new THREE.Vector3(48,38,55),target:new THREE.Vector3(0,3,-.5),zoom:.92};
camera.zoom=home.zoom;
camera.position.copy(home.position);
const controls=new OrbitControls(camera,renderer.domElement);
controls.target.copy(home.target);controls.enableDamping=true;controls.dampingFactor=.065;controls.minZoom=.7;controls.maxZoom=4.5;controls.maxPolarAngle=Math.PI*.468;controls.minPolarAngle=.16;controls.enablePan=true;controls.screenSpacePanning=true;controls.rotateSpeed=.65;controls.zoomSpeed=.8;
const ambient=new THREE.HemisphereLight('#fff0ca','#7b987f',2.65);scene.add(ambient);
const sun=new THREE.DirectionalLight('#ffe2ae',3.8);sun.position.set(-25,43,25);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-44;sun.shadow.camera.right=44;sun.shadow.camera.top=42;sun.shadow.camera.bottom=-42;sun.shadow.camera.near=1;sun.shadow.camera.far=115;sun.shadow.normalBias=.07;sun.shadow.bias=-.0002;sun.shadow.radius=3;sun.target.position.set(0,0,0);scene.add(sun,sun.target);
const fill=new THREE.DirectionalLight('#d7ece0',1.1);fill.position.set(30,15,-25);scene.add(fill);
const groundMaterial=new THREE.ShadowMaterial({color:'#435b48',opacity:.17});
const ground=new THREE.Mesh(new THREE.PlaneGeometry(1000,1000),groundMaterial);ground.rotation.x=-Math.PI/2;ground.position.y=-2.68;ground.receiveShadow=true;scene.add(ground);
const city=createCity(scene);
document.querySelector('#population-count').textContent=`${city.population} little lives`;

// Clouds are small faceted sculptures, just as handmade as the city below them.
const clouds=[];
const cloudMaterial=new THREE.MeshStandardMaterial({color:'#f5f0db',roughness:1,transparent:true,opacity:.86,depthWrite:false});
for(const [x,y,z,s] of [[-27,14,-14,1.15],[-11,21,-21,.8],[26,18,-18,.7]]){
  const g=new THREE.Group();g.position.set(x,y,z);for(let i=0;i<5;i++){
    const m=new THREE.Mesh(new THREE.IcosahedronGeometry(1,2),cloudMaterial);m.position.set((i-2)*.65,Math.sin(i*1.3)*.18,Math.cos(i)*.18);m.scale.set(.95,.48,.5);g.add(m);
  }g.scale.setScalar(s);scene.add(g);clouds.push({group:g,x,phase:x*.2});
}
const moods={
  day:{background:'#e0e7df',ground:'#e0e7df',sky:'#eef6e1',bottom:'#819c85',sun:'#fff3ce',sunIntensity:3.3,ambient:2.8,fill:1.1,exposure:1.2,waterA:'#71aaa3',waterB:'#a3c4ad',night:0,time:'10:16',weather:'A FRESH RIVER BREEZE',caption:'The hills wake up. The river keeps its own time.'},
  golden:{background:'#e6e5d8',ground:'#e6e5d8',sky:'#fff0ca',bottom:'#7b987f',sun:'#ffe2ae',sunIntensity:3.8,ambient:2.65,fill:1.1,exposure:1.2,waterA:'#74aa9c',waterB:'#9ac1a6',night:.12,time:'17:42',weather:'A LITTLE GOLDEN HAZE',caption:'Where the streets climb, and the river slows.'},
  night:{background:'#273f4d',ground:'#273f4d',sky:'#9bb4c9',bottom:'#304c51',sun:'#bac8e0',sunIntensity:1.05,ambient:1.3,fill:.75,exposure:1.02,waterA:'#295b61',waterB:'#466f70',night:1,time:'19:28',weather:'TEN THOUSAND LITTLE LIGHTS',caption:'A thousand windows. A river full of borrowed stars.'}
};
let mood='golden',nightAmount=.12,paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
let selected=-1,touring=false,tourTime=0,tourIndex=0,cameraTween=null,toastTimer,simulationTime=10;
const markerElements=city.landmarks.map((landmark,index)=>{
  const b=document.createElement('button');b.className='landmark-marker';b.setAttribute('aria-label',`Explore ${landmark.name}`);b.innerHTML=`<span class="pin-circle">0${index+1}</span><span class="pin-text">${landmark.label}</span>`;
  b.addEventListener('click',()=>{stopTour();selectLandmark(index);});document.querySelector('#markers').appendChild(b);return b;
});
function notify(message){clearTimeout(toastTimer);const t=document.querySelector('#toast');t.textContent=message;t.classList.add('show');toastTimer=setTimeout(()=>t.classList.remove('show'),2800);}
function transitionCamera(position,target,zoom,duration=2200){cameraTween={from:camera.position.clone(),to:position.clone(),fromTarget:controls.target.clone(),toTarget:target.clone(),fromZoom:camera.zoom,toZoom:zoom,start:performance.now(),duration};}
function selectLandmark(index){
  selected=index;document.body.classList.add('exploring');const landmark=city.landmarks[index];const card=document.querySelector('#landmark-card');card.hidden=false;
  document.querySelector('#card-number').textContent=`0${index+1} / ${landmark.category}`;
  document.querySelector('#card-chinese').innerHTML=chineseSVG(landmark.chinese);document.querySelector('#card-title').textContent=landmark.name;document.querySelector('#card-description').textContent=landmark.description;document.querySelector('#card-detail').textContent=landmark.detail;
  markerElements.forEach((m,i)=>{m.classList.toggle('selected',i===index);m.setAttribute('aria-pressed',String(i===index));});
  document.querySelector('.city-caption').classList.add('card-open');
  transitionCamera(landmark.camera,landmark.target,innerWidth<650?landmark.zoom*1.35:landmark.zoom);
}
function closeCard(){selected=-1;document.body.classList.remove('exploring');document.querySelector('#landmark-card').hidden=true;document.querySelector('.city-caption').classList.remove('card-open');markerElements.forEach(m=>{m.classList.remove('selected');m.setAttribute('aria-pressed','false');});}
function resetCamera(){stopTour();closeCard();transitionCamera(home.position,home.target,home.zoom);}
function stopTour(){touring=false;document.querySelector('#tour-label').textContent='Take a little tour';document.querySelector('#tour-button').setAttribute('aria-pressed','false');document.querySelector('#tour-icon').innerHTML='<path d="m7 4 9 6-9 6Z"/>';}
function setMood(name){
  mood=name;document.body.classList.toggle('night',name==='night');
  document.querySelectorAll('.mood-button').forEach(b=>{b.classList.toggle('active',b.dataset.mood===name);b.setAttribute('aria-pressed',String(b.dataset.mood===name));});
  const m=moods[name];document.querySelector('#clock-time').textContent=m.time;document.querySelector('#weather-label').textContent=m.weather;document.querySelector('#scene-caption').textContent=m.caption;
}
document.querySelectorAll('.mood-button').forEach(b=>b.addEventListener('click',()=>setMood(b.dataset.mood)));
document.querySelector('#reset-button').addEventListener('click',()=>{resetCamera();notify('Back to our little mountain city');});
document.querySelector('#brand').addEventListener('click',event=>{event.preventDefault();resetCamera();});
document.querySelector('#card-close').addEventListener('click',()=>{stopTour();closeCard();transitionCamera(home.position,home.target,home.zoom);});
document.querySelector('#next-landmark').addEventListener('click',()=>{if(touring){tourIndex=(selected+1)%city.landmarks.length;tourTime=0;}selectLandmark((selected+1)%city.landmarks.length);});
document.querySelector('#tour-button').addEventListener('click',()=>{
  if(touring){stopTour();notify('Take your time. There’s a lot to see.');return;}
  touring=true;tourTime=0;tourIndex=0;selectLandmark(0);document.querySelector('#tour-label').textContent='Wandering the city…';document.querySelector('#tour-button').setAttribute('aria-pressed','true');document.querySelector('#tour-icon').innerHTML='<path d="M6 4h3v12H6zM12 4h3v12h-3z"/>';
});
const pauseButton=document.querySelector('#pause-button');
function updatePause(){pauseButton.setAttribute('aria-pressed',String(paused));pauseButton.setAttribute('aria-label',paused?'Resume city animation':'Pause city animation');pauseButton.innerHTML=paused?'<svg viewBox="0 0 24 24"><path d="m9 5 11 7-11 7Z"/></svg>':'<svg viewBox="0 0 24 24"><path d="M9 6v12M15 6v12"/></svg>';}
pauseButton.addEventListener('click',()=>{paused=!paused;updatePause();notify(paused?'A little moment, held still.':'The city is on the move again.');});updatePause();
const dialog=document.querySelector('#about-dialog');document.querySelector('#about-button').addEventListener('click',()=>dialog.showModal());document.querySelector('#about-close').addEventListener('click',()=>dialog.close());document.querySelector('#about-explore').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',event=>{if(event.target===dialog){const bounds=dialog.getBoundingClientRect();if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)dialog.close();}});
controls.addEventListener('start',()=>{cameraTween=null;if(touring){stopTour();notify('Your city. Your way.');}});
renderer.domElement.addEventListener('keydown',event=>{
  if(event.key==='Home'){resetCamera();event.preventDefault();}
  if(event.key==='Escape'){closeCard();stopTour();}
  if(event.key==='+'||event.key==='='){camera.zoom=Math.min(controls.maxZoom,camera.zoom*1.15);camera.updateProjectionMatrix();event.preventDefault();}
  if(event.key==='-'){camera.zoom=Math.max(controls.minZoom,camera.zoom/1.15);camera.updateProjectionMatrix();event.preventDefault();}
  if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key)){
    const offset=camera.position.clone().sub(controls.target),spherical=new THREE.Spherical().setFromVector3(offset);
    if(event.key==='ArrowLeft')spherical.theta+=.12;if(event.key==='ArrowRight')spherical.theta-=.12;if(event.key==='ArrowUp')spherical.phi=Math.max(.2,spherical.phi-.1);if(event.key==='ArrowDown')spherical.phi=Math.min(controls.maxPolarAngle,spherical.phi+.1);
    camera.position.copy(controls.target).add(offset.setFromSpherical(spherical));cameraTween=null;stopTour();event.preventDefault();
  }
});
function resize(){
  const aspect=innerWidth/innerHeight;const viewHeight=innerWidth<650?69/aspect:Math.max(50,72/aspect);
  camera.left=-viewHeight*aspect/2;camera.right=viewHeight*aspect/2;camera.top=viewHeight/2;camera.bottom=-viewHeight/2;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);
}
window.addEventListener('resize',resize);resize();controls.update();
// Pause the render loop's expensive work while the browser tab is hidden.
let previousTime=performance.now(),frame=0;
const color=new THREE.Color(),projected=new THREE.Vector3();
function animate(now){
  requestAnimationFrame(animate);const elapsed=Math.min((now-previousTime)/1000,.5),delta=Math.min(elapsed,.1);previousTime=now;if(document.hidden)return;
  if(!paused)simulationTime+=delta;
  const m=moods[mood],blend=1-Math.exp(-elapsed*2);
  scene.background.lerp(color.set(m.background),blend);scene.fog.color.copy(scene.background);ambient.color.lerp(color.set(m.sky),blend);ambient.groundColor.lerp(color.set(m.bottom),blend);sun.color.lerp(color.set(m.sun),blend);
  ambient.intensity=THREE.MathUtils.lerp(ambient.intensity,m.ambient,blend);sun.intensity=THREE.MathUtils.lerp(sun.intensity,m.sunIntensity,blend);fill.intensity=THREE.MathUtils.lerp(fill.intensity,m.fill,blend);renderer.toneMappingExposure=THREE.MathUtils.lerp(renderer.toneMappingExposure,m.exposure,blend);nightAmount=THREE.MathUtils.lerp(nightAmount,m.night,blend);cloudMaterial.opacity=THREE.MathUtils.lerp(cloudMaterial.opacity,mood==='night'?.22:.86,blend);
  city.waterMaterial.uniforms.waterA.value.lerp(color.set(m.waterA),blend);city.waterMaterial.uniforms.waterB.value.lerp(color.set(m.waterB),blend);
  if(cameraTween){
    const t=Math.min(1,(now-cameraTween.start)/cameraTween.duration),ease=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
    camera.position.lerpVectors(cameraTween.from,cameraTween.to,ease);controls.target.lerpVectors(cameraTween.fromTarget,cameraTween.toTarget,ease);camera.zoom=THREE.MathUtils.lerp(cameraTween.fromZoom,cameraTween.toZoom,ease);camera.updateProjectionMatrix();if(t===1)cameraTween=null;
  }
  controls.update();
  if(touring&&!paused){tourTime+=delta;if(tourTime>10){tourTime=0;tourIndex++;if(tourIndex>=city.landmarks.length){resetCamera();notify('A whole little world. Yours to explore.');}else selectLandmark(tourIndex);}}
  city.update(simulationTime,paused?0:delta,nightAmount);
  for(const cloud of clouds)cloud.group.position.x=cloud.x+Math.sin(simulationTime*.055+cloud.phase)*1.2;
  if(frame++%2===0){
    city.landmarks.forEach((landmark,i)=>{
      projected.copy(landmark.anchor).project(camera);const x=(projected.x*.5+.5)*innerWidth,y=(-projected.y*.5+.5)*innerHeight;const visible=projected.z>-1&&projected.z<1&&x>25&&x<innerWidth-25&&y>75&&y<innerHeight-110;
      const el=markerElements[i];el.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`;el.style.opacity=visible?'1':'0';el.style.pointerEvents=visible?'auto':'none';el.tabIndex=visible?0:-1;
    });
  }
  renderer.render(scene,camera);
  renderer.shadowMap.autoUpdate=false;
}
requestAnimationFrame(animate);
requestAnimationFrame(()=>{document.querySelector('#loading').classList.add('done');});
// A small inspection surface for local functional checks, without exposing app internals in the UI.
window.__littleCity={get ready(){return renderer.info.render.calls>0;},get mood(){return mood;},get nightAmount(){return nightAmount;},get paused(){return paused;},get selected(){return selected;},get touring(){return touring;},get simulationTime(){return simulationTime;},get camera(){return {position:camera.position.toArray(),zoom:camera.zoom,target:controls.target.toArray()};},get stats(){return {...city.stats,drawCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles};},landmarks:city.landmarks.map(l=>l.id)};
