import './style.css';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { createWorld, places } from './world.js';

const $ = id => document.getElementById(id);
const host = $('scene');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
} catch (error) {
  $('loading').innerHTML = '<div class="loading-mark">sf.</div><div>This little city needs WebGL.</div><p style="max-width:300px;line-height:1.8;text-align:center;letter-spacing:0">Enable hardware acceleration in your browser, then reload to explore San Francisco.</p>';
  throw error;
}
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.13;
renderer.setClearColor(0xe9e8df, 0);
host.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.OrthographicCamera(-80, 80, 60, -60, .1, 650);
const homeTarget = new THREE.Vector3(-2, 3, -1);
const homeOffset = new THREE.Vector3(107, 106, 142);
camera.position.copy(homeTarget).add(homeOffset);
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.copy(homeTarget);
controls.enableDamping = true;
controls.dampingFactor = .065;
controls.minPolarAngle = .12;
controls.maxPolarAngle = Math.PI * .475;
controls.minZoom = .65;
controls.maxZoom = 5;
controls.zoomSpeed = .8;
controls.rotateSpeed = .55;
controls.panSpeed = .7;
controls.enablePan = true;
controls.screenSpacePanning = false;
controls.update();
const ambient = new THREE.HemisphereLight(0xfff5de, 0x7b9d91, 2.3);
scene.add(ambient);
const sun = new THREE.DirectionalLight(0xffdfae, 3.1);
sun.position.set(-45, 85, 42);
sun.castShadow = true;
sun.shadow.mapSize.set(2048,2048);
sun.shadow.camera.left = -88;sun.shadow.camera.right = 88;
sun.shadow.camera.top = 85;sun.shadow.camera.bottom = -80;
sun.shadow.camera.near=1;sun.shadow.camera.far=250;
sun.shadow.normalBias=.15;sun.shadow.bias=-.00015;
sun.shadow.radius=3;
scene.add(sun);
const fill=new THREE.DirectionalLight(0xc8e3de,.55);
fill.position.set(70,30,-60);scene.add(fill);
const groundMat=new THREE.MeshStandardMaterial({color:0xe9e8df,roughness:1});
const ground=new THREE.Mesh(new THREE.PlaneGeometry(1800,1800),groundMat);
ground.rotation.x=-Math.PI/2;ground.position.y=-6.25;ground.receiveShadow=true;scene.add(ground);
// A soft contact shadow gives the ocean slab the weight of a tabletop miniature.
const shadowCanvas=document.createElement('canvas');shadowCanvas.width=128;shadowCanvas.height=128;
const shadowCtx=shadowCanvas.getContext('2d');const gradient=shadowCtx.createRadialGradient(64,64,12,64,64,64);gradient.addColorStop(0,'rgba(35,60,48,.3)');gradient.addColorStop(.6,'rgba(35,60,48,.2)');gradient.addColorStop(1,'rgba(35,60,48,0)');shadowCtx.fillStyle=gradient;shadowCtx.fillRect(0,0,128,128);
const shadow=new THREE.Mesh(new THREE.PlaneGeometry(155,135),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(shadowCanvas),transparent:true,depthWrite:false}));shadow.rotation.x=-Math.PI/2;shadow.position.set(2,-6.22,2);scene.add(shadow);

const world=createWorld(scene);
const moods={
  day:{sky:0xe6ece6,ground:0xe3e8dd,ambient:0xf0f7ec,ambientPower:2.6,sun:0xfff3dc,power:2.9,fill:.65,night:0,exposure:1.12,text:'A clear little morning by the bay',icon:'☀'},
  golden:{sky:0xe9e8df,ground:0xe9e8df,ambient:0xfff5de,ambientPower:2.3,sun:0xffdfae,power:3.1,fill:.55,night:0,exposure:1.13,text:'The golden kind of afternoon',icon:'☀'},
  night:{sky:0x202f42,ground:0x202f42,ambient:0x9eb9dc,ambientPower:1.15,sun:0x9cc6ec,power:1.0,fill:.5,night:1,exposure:.94,text:'The city is putting on its lights',icon:'☾'}
};
let mood='golden',night=0,cityTime=0,paused=reducedMotion,fog=true,selected=null,flight=null,tour=false,tourIndex=0,tourElapsed=0,lastFrame=performance.now(),frameCount=0,fps=0,fpsTime=0;
let frameRequest=0,disposed=false;
const colorScratch=new THREE.Color();
const initialZoom=()=>window.innerWidth<=760?1.02:1;
function resize(){const w=host.clientWidth,h=host.clientHeight;renderer.setSize(w,h);const panel=window.innerWidth<=760?0:window.innerWidth<=1100?160:205;const aspect=w/h,vertical=Math.max(114,160/((w-panel)/h)),shift=panel*.5*vertical/h;camera.left=-vertical*aspect/2-shift;camera.right=vertical*aspect/2-shift;camera.top=vertical/2;camera.bottom=-vertical/2;camera.updateProjectionMatrix();}
window.addEventListener('resize',resize);resize();camera.zoom=initialZoom();camera.updateProjectionMatrix();

const labelNodes=[];
for(const [index,p] of places.entries()){
  const button=document.createElement('button');button.className='place-button';button.dataset.place=p.id;button.innerHTML=`<span class="number">0${index+1}</span><span>${p.short}</span><span class="place-arrow">↗</span>`;button.addEventListener('click',()=>{stopTour();focusPlace(p);});$('places').appendChild(button);
  if(p.label){const element=document.createElement('div');element.className='map-label';element.textContent=p.short.toUpperCase();$('labels').appendChild(element);labelNodes.push({element,position:new THREE.Vector3(...p.label),id:p.id});}
}
function toast(text){$('toast').textContent=text;$('toast').classList.add('show');clearTimeout(toast.timeout);toast.timeout=setTimeout(()=>$('toast').classList.remove('show'),2300);}
function flyTo(target,offset,zoom,duration=1600){flight={fromPosition:camera.position.clone(),fromTarget:controls.target.clone(),fromZoom:camera.zoom,toPosition:target.clone().add(offset),toTarget:target.clone(),toZoom:zoom,start:performance.now(),duration:reducedMotion?0:duration};controls.enabled=false;}
function focusPlace(p){selected=p.id;document.body.classList.add('has-selection');const index=places.indexOf(p);document.querySelectorAll('.place-button').forEach(b=>b.classList.toggle('active',b.dataset.place===p.id));$('place-category').textContent=p.category;$('place-number').textContent=`0${index+1}`;$('place-title').textContent=p.name;$('place-description').textContent=p.description;$('place-note').textContent=p.note;$('postcard').hidden=false;flyTo(new THREE.Vector3(...p.point),new THREE.Vector3(...p.camera),p.zoom*(window.innerWidth<=760?1.1:1));}
function closeCard(){selected=null;document.body.classList.remove('has-selection');$('postcard').hidden=true;document.querySelectorAll('.place-button').forEach(b=>b.classList.remove('active'));}
function resetView(){stopTour();closeCard();flyTo(homeTarget,homeOffset,initialZoom());}
function stopTour(){tour=false;$('tour').classList.remove('touring');$('tour-label').textContent='Take the scenic route';$('tour-progress').hidden=true;}
function startTour(){tour=true;tourIndex=0;tourElapsed=0;$('tour').classList.add('touring');$('tour-label').textContent='End the scenic route';$('tour-progress').hidden=false;focusPlace(places[0]);toast('Six little stops. Enjoy the ride.');}
$('tour').addEventListener('click',()=>tour?stopTour():startTour());
$('reset').addEventListener('click',()=>{resetView();toast('Back to the whole little city');});
$('back-city').addEventListener('click',resetView);
$('close-card').addEventListener('click',()=>{stopTour();closeCard();});
controls.addEventListener('start',()=>{stopTour();flight=null;controls.enabled=true;});
// Camera transitions are interruptible; a new gesture immediately belongs to the visitor.
renderer.domElement.addEventListener('pointerdown',()=>{if(flight){flight=null;controls.enabled=true;}stopTour();},true);
renderer.domElement.addEventListener('wheel',()=>{flight=null;controls.enabled=true;stopTour();},{passive:true,capture:true});
function pauseCity(value){paused=value;$('pause').setAttribute('aria-pressed',String(paused));$('pause').setAttribute('aria-label',paused?'Resume city life':'Pause city life');$('pause').title=paused?'Resume city life':'Pause city life';$('pause-icon').innerHTML=paused?'<path d="m8 5 11 7-11 7Z" fill="currentColor" stroke="none"/>':'<path d="M9 6v12M15 6v12" stroke-width="2.5"/>';$('pause').style.color=paused?'var(--accent)':'';}
$('pause').addEventListener('click',()=>{pauseCity(!paused);toast(paused?'A little moment of stillness':'The city is on the move');});pauseCity(paused);
function setMood(value){mood=value;document.body.classList.toggle('night',value==='night');document.querySelectorAll('[data-mood]').forEach(b=>{const active=b.dataset.mood===value;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});$('weather-text').textContent=moods[value].text;document.querySelector('.weather-sun').textContent=moods[value].icon;}
document.querySelectorAll('[data-mood]').forEach(button=>button.addEventListener('click',()=>setMood(button.dataset.mood)));
$('fog').addEventListener('click',()=>{fog=!fog;world.setFog(fog);$('fog').setAttribute('aria-pressed',String(fog));toast(fog?'A little Pacific fog rolls in':'Clear skies over the bay');});
$('help-open').addEventListener('click',()=>$('help').showModal());$('help-close').addEventListener('click',()=>$('help').close());$('help').addEventListener('click',e=>{if(e.target===$('help')){const r=$('help').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('help').close();}});
window.addEventListener('keydown',e=>{if($('help').open||e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA')return;if((e.key===' '||e.code==='Space')&&e.target.tagName!=='BUTTON'){e.preventDefault();pauseCity(!paused);}if(e.key.toLowerCase()==='r')resetView();if(e.key==='Escape'){stopTour();closeCard();}if(e.key==='+'||e.key==='='||e.key==='-'){flight=null;controls.enabled=true;camera.zoom=THREE.MathUtils.clamp(camera.zoom*(e.key==='-'?.9:1.1),controls.minZoom,controls.maxZoom);camera.updateProjectionMatrix();}if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();flight=null;controls.enabled=true;const amount=2/camera.zoom;const move=new THREE.Vector3(e.key==='ArrowLeft'?-amount:e.key==='ArrowRight'?amount:0,0,e.key==='ArrowUp'?-amount:e.key==='ArrowDown'?amount:0);camera.position.add(move);controls.target.add(move);stopTour();}});
let clickStart=null;
renderer.domElement.addEventListener('pointerdown',e=>{clickStart={x:e.clientX,y:e.clientY};});
renderer.domElement.addEventListener('pointerup',e=>{if(!clickStart||Math.hypot(e.clientX-clickStart.x,e.clientY-clickStart.y)>4||e.button!==0)return;const bounds=host.getBoundingClientRect();let closest=null,distance=38;for(const p of places){const screen=new THREE.Vector3(...p.point).project(camera);const x=bounds.left+(screen.x*.5+.5)*bounds.width,y=bounds.top+(-screen.y*.5+.5)*bounds.height,d=Math.hypot(x-e.clientX,y-e.clientY);if(d<distance){distance=d;closest=p;}}if(closest){stopTour();focusPlace(closest);}clickStart=null;});
function renderLabels(){const bounds=host.getBoundingClientRect();for(const l of labelNodes){const p=l.position.clone().project(camera);const x=bounds.left+(p.x*.5+.5)*bounds.width,y=bounds.top+(-p.y*.5+.5)*bounds.height;const clear=x>(window.innerWidth<=760?30:285)&&x<window.innerWidth-85&&y>170&&y<window.innerHeight-175;const visible=!selected&&camera.zoom<1.5&&clear&&p.z<1;l.element.classList.toggle('visible',visible);l.element.style.left=x+'px';l.element.style.top=y+'px';}}
const targetBackground=new THREE.Color(moods.golden.sky);
function frame(now){if(disposed)return;frameRequest=requestAnimationFrame(frame);const elapsed=Math.min((now-lastFrame)/1000,1),dt=Math.min(elapsed,.12);lastFrame=now;if(!paused)cityTime+=dt;
  if(flight){let t=flight.duration===0?1:Math.min((now-flight.start)/flight.duration,1),ease=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;camera.position.lerpVectors(flight.fromPosition,flight.toPosition,ease);controls.target.lerpVectors(flight.fromTarget,flight.toTarget,ease);camera.zoom=THREE.MathUtils.lerp(flight.fromZoom,flight.toZoom,ease);camera.updateProjectionMatrix();if(t===1){flight=null;controls.enabled=true;}}
  controls.update();
  // Keep panning within the little tabletop instead of losing the world.
  if(controls.target.length()>95){const correction=controls.target.clone().clampLength(0,95).sub(controls.target);controls.target.add(correction);camera.position.add(correction);}
  if(tour){tourElapsed+=elapsed;$('tour-progress-text').textContent=`0${tourIndex+1} / 06`;$('tour-progress-bar').style.width=`${Math.min(tourElapsed/9*100,100)}%`;if(tourElapsed>9){tourElapsed=0;tourIndex++;if(tourIndex>=places.length){resetView();toast('A whole city, and a thousand little stories.');}else focusPlace(places[tourIndex]);}}
  const m=moods[mood],blend=1-Math.exp(-elapsed*2.2);night=THREE.MathUtils.lerp(night,m.night,blend);ambient.color.lerp(colorScratch.setHex(m.ambient),blend);ambient.intensity=THREE.MathUtils.lerp(ambient.intensity,m.ambientPower,blend);sun.color.lerp(colorScratch.setHex(m.sun),blend);sun.intensity=THREE.MathUtils.lerp(sun.intensity,m.power,blend);fill.intensity=THREE.MathUtils.lerp(fill.intensity,m.fill,blend);groundMat.color.lerp(colorScratch.setHex(m.ground),blend);targetBackground.lerp(colorScratch.setHex(m.sky),blend);scene.background=targetBackground;renderer.toneMappingExposure=THREE.MathUtils.lerp(renderer.toneMappingExposure,m.exposure,blend);
  world.update(cityTime,dt,night);renderLabels();$('compass-needle').style.transform=`rotate(${-THREE.MathUtils.radToDeg(controls.getAzimuthalAngle())}deg)`;renderer.render(scene,camera);frameCount++;fpsTime+=elapsed;if(fpsTime>1){fps=Math.round(frameCount/fpsTime);frameCount=0;fpsTime=0;}
}
renderer.render(scene,camera);requestAnimationFrame(()=>{$('loading').classList.add('done');setTimeout(()=>$('loading').remove(),900);frame(performance.now());});
document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frameRequest);}else{lastFrame=performance.now();cancelAnimationFrame(frameRequest);frameRequest=requestAnimationFrame(frame);}});
renderer.domElement.addEventListener('webglcontextlost',event=>{event.preventDefault();cancelAnimationFrame(frameRequest);toast('The view is resting. Reload to bring the city back.');});
// Read-only diagnostics make it possible to verify animation and rendering in a real browser.
window.__CITY__={get state(){return {ready:!document.getElementById('loading'),mood,night,paused,fog,selected,tour,tourIndex,cityTime,zoom:camera.zoom,camera:camera.position.toArray(),target:controls.target.toArray(),drawCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles,fps,...world.stats};},focus:id=>{const p=places.find(p=>p.id===id);if(p)focusPlace(p);},reset:resetView};
if(import.meta.hot)import.meta.hot.dispose(()=>{disposed=true;cancelAnimationFrame(frameRequest);controls.dispose();renderer.dispose();});
