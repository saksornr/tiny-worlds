import './style.css';
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {createCity} from './city.js';
import {emissiveMaterials, batchAnimated, setLightweightMaterials} from './geometry.js';

const $=s=>document.querySelector(s);
const app=$('#app'),host=$('#scene');
let renderer;
try {
  renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'});
} catch(error) {
  $('#loading').hidden=true;$('#scene-error').hidden=false;
  throw error;
}
const gl=renderer.getContext(),gpuExtension=gl.getExtension('WEBGL_debug_renderer_info');
const gpuName=gpuExtension?gl.getParameter(gpuExtension.UNMASKED_RENDERER_WEBGL):'';
const softwareGraphics=/swiftshader|llvmpipe|softpipe|software/i.test(gpuName);
setLightweightMaterials(softwareGraphics);
renderer.setPixelRatio(Math.min(window.devicePixelRatio,softwareGraphics?1:1.8));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.16;
renderer.outputColorSpace=THREE.SRGBColorSpace;
host.appendChild(renderer.domElement);
renderer.domElement.setAttribute('aria-label','Handcrafted miniature Chongqing with a moving monorail, cable cars, river boats, taxis, and pedestrians');
renderer.domElement.setAttribute('tabindex','0');
const scene=new THREE.Scene();scene.background=new THREE.Color(0xf0ece3);scene.fog=new THREE.Fog(0xf0ece3,190,360);
const camera=new THREE.OrthographicCamera(-70,70,55,-55,.1,700);
camera.position.set(106,92,116);
const controls=new OrbitControls(camera,renderer.domElement);
controls.target.set(0,9,0);controls.enableDamping=true;controls.dampingFactor=.07;controls.minZoom=.62;controls.maxZoom=3.9;
controls.minPolarAngle=Math.PI*.12;controls.maxPolarAngle=Math.PI*.445;controls.maxTargetRadius=65;
controls.autoRotateSpeed=.35;controls.zoomSpeed=.8;controls.panSpeed=.65;controls.screenSpacePanning=true;
controls.touches.ONE=THREE.TOUCH.ROTATE;controls.touches.TWO=THREE.TOUCH.DOLLY_PAN;
const ambient=new THREE.AmbientLight(0xffedce,.7);scene.add(ambient);
const hemisphere=new THREE.HemisphereLight(0xe3efe6,0xb29a71,2);scene.add(hemisphere);
const sun=new THREE.DirectionalLight(0xffd49a,3.4);sun.position.set(-45,88,55);sun.castShadow=true;sun.shadow.mapSize.set(softwareGraphics?1024:2048,softwareGraphics?1024:2048);
Object.assign(sun.shadow.camera,{left:-82,right:82,top:80,bottom:-80,near:1,far:240});sun.shadow.normalBias=.08;sun.shadow.bias=-.00015;sun.shadow.radius=3;scene.add(sun);scene.add(sun.target);
const fill=new THREE.DirectionalLight(0xc4e1d7,.65);fill.position.set(70,30,-50);scene.add(fill);
const groundMaterial=new THREE.ShadowMaterial({color:0x566047,opacity:.19});
const ground=new THREE.Mesh(new THREE.PlaneGeometry(2000,2000),groundMaterial);ground.rotation.x=-Math.PI/2;ground.position.y=-7.1;ground.receiveShadow=true;scene.add(ground);
// A generated soft contact shadow anchors the handcrafted block to its tabletop.
const shadowCanvas=document.createElement('canvas');shadowCanvas.width=128;shadowCanvas.height=128;
const shadowCtx=shadowCanvas.getContext('2d'),gradient=shadowCtx.createRadialGradient(64,64,10,64,64,64);gradient.addColorStop(0,'rgba(39,54,33,.25)');gradient.addColorStop(.65,'rgba(39,54,33,.13)');gradient.addColorStop(1,'rgba(39,54,33,0)');shadowCtx.fillStyle=gradient;shadowCtx.fillRect(0,0,128,128);
const contactShadow=new THREE.Mesh(new THREE.PlaneGeometry(150,125),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(shadowCanvas),transparent:true,depthWrite:false}));contactShadow.rotation.x=-Math.PI/2;contactShadow.position.y=-7.02;scene.add(contactShadow);
await document.fonts.load('500 24px "Miniature Chinese"');
const city=createCity(scene);
const updateAnimationBatches=batchAnimated(city.motion,scene);
// Only a few pooled lights are needed; all windows share adjustable emissive materials.
const nightLights=[];
for(const [x,y,z,color,power,range] of [[-26,9,17,0xffa33e,95,23],[-11,12,15,0xffb348,130,28],[0,8,13,0xff9f3f,85,20],[26,11,1,0xff8460,70,25],[42,8,20,0xffbe70,55,17],[-8,39,-25,0xc8e9bd,65,25]]){
  const light=new THREE.PointLight(color,0,range,1.5);light.position.set(x,y,z);scene.add(light);nightLights.push({light,power});
}
let width=0,height=0;
function resize() {
  const rect=host.getBoundingClientRect();width=rect.width;height=rect.height;
  const aspect=width/height;const view=window.innerWidth<700?Math.max(110,144/aspect):101;
  camera.left=-view*aspect/2;camera.right=view*aspect/2;camera.top=view/2;camera.bottom=-view/2;camera.updateProjectionMatrix();renderer.setSize(width,height);
}
new ResizeObserver(resize).observe(host);resize();
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let worldPaused=reducedMotion,worldTime=0,nightAmount=0,targetNight=0,selected=-1,labelsVisible=true;
let tween=null,toastTimeout;
const home={position:new THREE.Vector3(106,92,116),target:new THREE.Vector3(0,9,0),zoom:1};
function toast(message){$('#toast').textContent=message;$('#toast').classList.add('show');clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>$('#toast').classList.remove('show'),2600);}
function flyTo(position,target,zoom=1){tween={start:performance.now(),duration:reducedMotion?0:1550,fromPos:camera.position.clone(),fromTarget:controls.target.clone(),fromZoom:camera.zoom,toPos:position,toTarget:target,toZoom:zoom};controls.autoRotate=false;$('#rotate-view').setAttribute('aria-pressed','false');}
function resetView(){closeLandmark();flyTo(home.position.clone(),home.target.clone(),home.zoom);}
function closeLandmark(){selected=-1;$('#landmark-card').hidden=true;app.classList.remove('has-selection');document.querySelectorAll('.landmark-label').forEach(l=>l.classList.remove('active'));}
function selectLandmark(index){
  selected=(index+city.landmarks.length)%city.landmarks.length;const item=city.landmarks[selected];
  $('#card-number').textContent=`${String(selected+1).padStart(2,'0')} / 05`;$('#card-title').textContent=item.name;$('#card-chinese').textContent=item.chinese;$('#card-description').textContent=item.description;$('#card-detail').textContent=item.detail;
  $('#landmark-card').hidden=false;app.classList.add('has-selection');
  document.querySelectorAll('.landmark-label').forEach((l,i)=>l.classList.toggle('active',i===selected));
  const target=new THREE.Vector3(...item.target);const offset=new THREE.Vector3(...item.camera);flyTo(target.clone().add(offset),target,item.zoom);
}
const projected=new THREE.Vector3();
const labelButtons=city.landmarks.map((item,i)=>{
  const button=document.createElement('button');button.className='landmark-label';button.innerHTML=`<span class="label-dot">${i+1}</span><span>${item.name}</span><span class="label-arrow">↗</span>`;
  button.setAttribute('aria-label',`Explore ${item.name}`);button.addEventListener('click',()=>selectLandmark(i));$('#landmark-labels').appendChild(button);return button;
});
function updateLabels(){
  const hostRect=host.getBoundingClientRect();
  city.landmarks.forEach((item,i)=>{
    const el=labelButtons[i];projected.set(...item.position).project(camera);
    const x=(projected.x*.5+.5)*width+hostRect.left,y=(-projected.y*.5+.5)*height+hostRect.top;
    const mobile=window.innerWidth<700;
    let visible=labelsVisible&&projected.z>-1&&projected.z<1&&x>Math.max(mobile?12:330,hostRect.left+12)&&x<window.innerWidth-65&&y>165&&y<window.innerHeight-155;
    if(mobile)visible=visible&&(i===0||i===2)&&y>310;
    if(selected!==-1)visible=visible&&i===selected;
    el.style.left=`${x}px`;el.style.top=`${y}px`;el.style.opacity=visible?'1':'0';el.style.pointerEvents=visible?'auto':'none';el.tabIndex=visible?0:-1;
  });
}
$('#tour-button').addEventListener('click',()=>selectLandmark(0));
$('#prev-landmark').addEventListener('click',()=>selectLandmark(selected-1));$('#next-landmark').addEventListener('click',()=>selectLandmark(selected+1));
$('#close-card').addEventListener('click',resetView);$('#reset-view').addEventListener('click',resetView);
$('#brand-home').addEventListener('click',e=>{e.preventDefault();resetView();});
$('#zoom-in').addEventListener('click',()=>{tween=null;camera.zoom=Math.min(controls.maxZoom,camera.zoom*1.2);camera.updateProjectionMatrix();});
$('#zoom-out').addEventListener('click',()=>{tween=null;camera.zoom=Math.max(controls.minZoom,camera.zoom/1.2);camera.updateProjectionMatrix();});
$('#rotate-view').addEventListener('click',()=>{tween=null;controls.autoRotate=!controls.autoRotate;$('#rotate-view').setAttribute('aria-pressed',String(controls.autoRotate));$('#rotate-view').setAttribute('aria-label',controls.autoRotate?'Stop slow camera rotation':'Enable slow camera rotation');});
$('#toggle-labels').addEventListener('click',()=>{labelsVisible=!labelsVisible;$('#toggle-labels').setAttribute('aria-pressed',String(labelsVisible));$('#toggle-labels').setAttribute('aria-label',labelsVisible?'Hide landmark labels':'Show landmark labels');});
function updatePauseUI(){app.classList.toggle('paused',worldPaused);$('#pause-icon').textContent=worldPaused?'▷':'Ⅱ';$('#world-status-text').textContent=worldPaused?'A moment, held still':targetNight?'The city is glowing':'The city is awake';$('#pause-world').setAttribute('aria-pressed',String(worldPaused));$('#pause-world').setAttribute('aria-label',worldPaused?'Resume city animation':'Pause city animation');}
$('#pause-world').addEventListener('click',()=>{worldPaused=!worldPaused;updatePauseUI();});updatePauseUI();
function setMood(mood){targetNight=mood==='night'?1:0;app.classList.toggle('night',!!targetNight);document.querySelectorAll('[data-mood]').forEach(b=>{b.classList.toggle('active',b.dataset.mood===mood);b.setAttribute('aria-pressed',String(b.dataset.mood===mood));});$('#time-label').textContent=targetNight?'20:16':'18:42';$('#mood-label').textContent=targetNight?'A thousand little lights':'The golden hour';$('#weather-icon').textContent=targetNight?'☾':'☀';updatePauseUI();}
for(const b of document.querySelectorAll('[data-mood]'))b.addEventListener('click',()=>setMood(b.dataset.mood));
const dialog=$('#about-dialog');$('#about-button').addEventListener('click',()=>dialog.showModal());$('#close-about').addEventListener('click',()=>dialog.close());$('#back-to-world').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
controls.addEventListener('start',()=>{tween=null;});
renderer.domElement.addEventListener('keydown',e=>{
  if(e.key==='Home'){resetView();e.preventDefault();}
  if(e.key==='+'||e.key==='='){$('#zoom-in').click();e.preventDefault();}
  if(e.key==='-'){$('#zoom-out').click();e.preventDefault();}
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    const offset=camera.position.clone().sub(controls.target),angle=e.key==='ArrowLeft'?-.15:.15;offset.applyAxisAngle(new THREE.Vector3(0,1,0),angle);camera.position.copy(controls.target).add(offset);tween=null;e.preventDefault();
  }
  if(e.key==='ArrowUp'||e.key==='ArrowDown'){controls.target.y+=e.key==='ArrowUp'?1.5:-1.5;tween=null;e.preventDefault();}
  if(e.code==='Space'){$('#pause-world').click();e.preventDefault();}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dialog.open&&selected!==-1)resetView();});
// A small discovery rewards those who visit the miniature's tea table.
let pointerStart=null;const raycaster=new THREE.Raycaster();
renderer.domElement.addEventListener('pointerdown',e=>{pointerStart={x:e.clientX,y:e.clientY};});
renderer.domElement.addEventListener('pointerup',e=>{
  if(!pointerStart||Math.hypot(e.clientX-pointerStart.x,e.clientY-pointerStart.y)>5)return;
  const rect=host.getBoundingClientRect();const mouse=new THREE.Vector2((e.clientX-rect.left)/rect.width*2-1,-(e.clientY-rect.top)/rect.height*2+1);raycaster.setFromCamera(mouse,camera);
  const pot=new THREE.Vector3(-11,3,17.1);if(raycaster.ray.distanceToPoint(pot)<1.4){toast('The hotpot is bubbling. There’s always room for one more.');}
});
const paperDay=new THREE.Color(0xf0ece3),paperNight=new THREE.Color(0x1e2c32),waterDay=new THREE.Color(0x6caaa1),waterNight=new THREE.Color(0x315f62);
const sunDay=new THREE.Color(0xffd49a),sunNight=new THREE.Color(0xa5bfdb),hemiDay=new THREE.Color(0xe3efe6),hemiNight=new THREE.Color(0x8bb7c9);
const clock=new THREE.Clock();let frames=0,elapsed=0,lastFps=0,ready=false;
function animate(){
  requestAnimationFrame(animate);const realDt=clock.getDelta();const dt=Math.min(realDt,.15);elapsed+=realDt;
  if(!document.hidden&&!worldPaused)worldTime+=dt;
  if(!document.hidden){city.update(worldTime,nightAmount);updateAnimationBatches();}
  nightAmount=THREE.MathUtils.damp(nightAmount,targetNight,2.3,Math.min(realDt,1));
  scene.background.copy(paperDay).lerp(paperNight,nightAmount);scene.fog.color.copy(scene.background);app.style.backgroundColor=scene.background.getStyle();
  ambient.intensity=THREE.MathUtils.lerp(.7,.45,nightAmount);hemisphere.intensity=THREE.MathUtils.lerp(2,.95,nightAmount);hemisphere.color.copy(hemiDay).lerp(hemiNight,nightAmount);
  sun.intensity=THREE.MathUtils.lerp(3.4,1.1,nightAmount);sun.color.copy(sunDay).lerp(sunNight,nightAmount);fill.intensity=THREE.MathUtils.lerp(.65,.5,nightAmount);
  renderer.toneMappingExposure=THREE.MathUtils.lerp(1.16,1.05,nightAmount);city.waterMaterial.color.copy(waterDay).lerp(waterNight,nightAmount);
  for(const material of emissiveMaterials)material.emissiveIntensity=material.userData.baseEmission*(1+nightAmount*2.8);
  for(const {light,power} of nightLights)light.intensity=power*nightAmount;
  if(tween){const t=Math.min(1,(performance.now()-tween.start)/tween.duration)||1;const e=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;camera.position.lerpVectors(tween.fromPos,tween.toPos,e);controls.target.lerpVectors(tween.fromTarget,tween.toTarget,e);camera.zoom=THREE.MathUtils.lerp(tween.fromZoom,tween.toZoom,e);camera.updateProjectionMatrix();if(t===1)tween=null;}
  controls.update();updateLabels();renderer.render(scene,camera);frames++;
  if(elapsed>=1){lastFps=Math.round(frames/elapsed);frames=0;elapsed=0;}
  if(!ready){ready=true;$('#loading').style.opacity='0';setTimeout(()=>$('#loading').hidden=true,850);window.__MINIATURE_READY__=true;}
}
animate();
// Read-only diagnostics allow local smoke tests to check the real 3D state.
window.__miniature={
  getState:()=>({softwareGraphics,fontLoaded:document.fonts.check('500 24px "Miniature Chinese"'),ready,paused:worldPaused,time:worldTime,mood:targetNight?'night':'golden',nightAmount,selected,labelsVisible,zoom:camera.zoom,autoRotate:controls.autoRotate,counts:city.counts,drawCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles,fps:lastFps,canvas:{width,height},camera:camera.position.toArray()}),
};
renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();toast('The graphics context was interrupted. Reload to return to the city.');});
