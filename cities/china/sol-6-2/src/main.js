import '@fontsource/dm-sans/latin-400.css';
import '@fontsource/dm-sans/latin-600.css';
import '@fontsource/dm-sans/latin-700.css';
import '@fontsource/instrument-serif/latin-400.css';
import './style.css';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { T, vec, createKit, glow } from './kit.js';
import { buildTerrain, buildRail, buildBridge } from './terrain.js';
import { buildArchitecture } from './architecture.js';
import { populate } from './motion.js';

const landmarks = [
  {
    name:'Hongyadong', chinese:'洪崖洞', pin:vec(-2.7,13.0,10.8), target:vec(-3.8,6.4,8.6),
    description:'Timber balconies and sweeping eaves stack up the cliff. At dusk, the lanterns come on above the noodle shops and hotpot stalls.',
  },
  {
    name:'Liziba Station', chinese:'李子坝站', pin:vec(-29.6,16.8,6.0), target:vec(-27.8,8.8,4.0),
    description:'Line 2 passes through the middle of a residential high-rise. Watch for the green-striped monorail emerging from the station.',
  },
  {
    name:'Qiansimen Bridge', chinese:'千厮门大桥', pin:vec(12.4,19.6,24.0), target:vec(11.6,8.4,22.1),
    description:'A fan of cables descends from the red tower to the deck over the Jialing River. Taxis cross above the ferries.',
  },
  {
    name:'Chaotianmen', chinese:'朝天门', pin:vec(30.7,28.1,3.0), target:vec(26.3,12.0,1.6),
    description:'The towers of Raffles City rise where the Jialing meets the Yangtze. Their long skybridge echoes the deck of a ship.',
  },
];
const lightModes = {
  day: { sky:'#fff2d5', ground:'#779c94', ambient:1.82, sun:'#fff0d3', strength:3.13, position:vec(-38,64,46), rim:.26, warmth:.32, exposure:1.03, shadow:.075 },
  dusk: { sky:'#ffdbad', ground:'#8f86a2', ambient:1.46, sun:'#ffb26d', strength:3.80, position:vec(-62,27,30), rim:.44, warmth:.90, exposure:1.00, shadow:.13 },
  night: { sky:'#a0bbff', ground:'#767498', ambient:.75, sun:'#a9caff', strength:1.30, position:vec(-23,48,4), rim:.59, warmth:1.48, exposure:1.12, shadow:.12 },
};

const stage = document.querySelector('#stage');
const canvasLayer = document.querySelector('#canvas-layer');
const loading = document.querySelector('#loading');
const detail = document.querySelector('#landmark-detail');
const markerLayer = document.querySelector('#markers');
const landmarkList = document.querySelector('#landmark-list');
const about = document.querySelector('#about-dialog');
const motionButton = document.querySelector('[data-action="motion"]');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let paused = reducedMotion.matches;
let selected = null;

const number = (index) => String(index + 1).padStart(2,'0');
const arrow = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M5 15 15 5M6 5h9v9"/></svg>';
const entries = landmarks.map((landmark,index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'landmark-button';
  button.setAttribute('aria-pressed','false');
  button.innerHTML = `<span class="landmark-number" aria-hidden="true">${number(index)}</span><span><strong>${landmark.name}</strong><small lang="zh-Hans">${landmark.chinese}</small></span>${arrow}`;
  landmarkList.append(button);

  const marker = document.createElement('button');
  marker.type = 'button';
  marker.title = landmark.name;
  marker.className = 'marker';
  marker.innerText = number(index);
  marker.hidden = true;
  marker.setAttribute('aria-label',landmark.name);
  marker.setAttribute('aria-pressed','false');
  markerLayer.append(marker);
  return { ...landmark, button, marker };
});

document.querySelector('#about-open').addEventListener('click',()=>about.showModal());
document.querySelector('#about-close').addEventListener('click',()=>about.close());
about.addEventListener('click',(event)=>{
  if (event.target !== about) return;
  const rect = about.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) about.close();
});

function updateMotionControl() {
  const label = paused ? 'Resume animation' : 'Pause animation';
  motionButton.setAttribute('aria-pressed',String(paused));
  motionButton.setAttribute('aria-label',label);
  motionButton.title = label;
}

function buildExperience() {
  const scene = new T.Scene();
  const renderer = new T.WebGLRenderer({antialias:true,powerPreference:'high-performance',alpha:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.8));
  renderer.setClearColor(0x000000,0);
  renderer.outputColorSpace=T.SRGBColorSpace;
  renderer.toneMapping=T.ACESFilmicToneMapping;
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFShadowMap;
  renderer.domElement.setAttribute('aria-hidden','true');
  canvasLayer.append(renderer.domElement);

  const camera = new T.OrthographicCamera(-60,60,34,-34,.1,420);
  const homeTarget = vec(0,3.55,.6);
  const homeOffset = vec(46,78,112);
  camera.position.copy(homeTarget).add(homeOffset);
  const controls = new OrbitControls(camera,renderer.domElement);
  controls.target.copy(homeTarget);
  controls.enableDamping=!reducedMotion.matches;
  controls.dampingFactor=.079;
  controls.rotateSpeed=.58;
  controls.panSpeed=.69;
  controls.zoomSpeed=.79;
  controls.minZoom=.54;
  controls.maxZoom=4.55;
  controls.minPolarAngle=.24;
  controls.maxPolarAngle=1.39;
  controls.zoomToCursor=true;
  controls.listenToKeyEvents(stage);
  controls.update();

  const hemi = new T.HemisphereLight('#fff2d5','#779c94',2);
  const sun = new T.DirectionalLight('#fff0d3',3.25);
  sun.castShadow=true;
  sun.shadow.camera.left=-66;
  sun.shadow.camera.right=66;
  sun.shadow.camera.top=64;
  sun.shadow.camera.bottom=-52;
  sun.shadow.camera.near=1;
  sun.shadow.camera.far=164;
  sun.shadow.mapSize.set(2048,2048);
  sun.shadow.normalBias=.09;
  sun.shadow.bias=-.0002;
  sun.shadow.intensity=.79;
  const fill = new T.DirectionalLight('#c0daff',.22);
  fill.position.set(38,22,-48);
  scene.add(hemi,sun,sun.target,fill);
  const shadowFloor = new T.Mesh(new T.PlaneGeometry(340,340),new T.ShadowMaterial({opacity:.16}));
  shadowFloor.rotation.x=-Math.PI/2;
  shadowFloor.position.y=-3.41;
  shadowFloor.receiveShadow=true;
  scene.add(shadowFloor);

  const contactCanvas=document.createElement('canvas');
  contactCanvas.width=128;
  contactCanvas.height=128;
  const contactContext=contactCanvas.getContext('2d');
  const soft=contactContext.createRadialGradient(64,64,25,64,64,64);
  soft.addColorStop(0,'rgba(39,48,36,.46)');
  soft.addColorStop(.50,'rgba(39,48,36,.26)');
  soft.addColorStop(1,'rgba(39,48,36,0)');
  contactContext.fillStyle=soft;
  contactContext.fillRect(0,0,128,128);
  const contactMap=new T.CanvasTexture(contactCanvas);
  contactMap.colorSpace=T.SRGBColorSpace;
  const contact = new T.Mesh(new T.PlaneGeometry(153,120),new T.MeshBasicMaterial({map:contactMap,transparent:true,depthWrite:false,opacity:.82}));
  contact.rotation.x=-Math.PI/2;
  contact.position.set(1,-3.39,3);
  scene.add(contact);

  const kit = createKit(scene);
  const { waterClock,movingTrees } = buildTerrain(scene,kit);
  buildArchitecture(scene,kit,movingTrees);
  buildBridge(kit);
  buildRail(kit);
  const move=populate(scene,kit,movingTrees,waterClock);
  kit.flush();

  let width=1,height=1, flight=null, worldTime=0, dirty=true;
  let lastFrame=performance.now();
  let mode=lightModes.day;
  let lightTransition=0;
  const compass=document.querySelector('#compass-needle');
  const screenPoint=new T.Vector3();
  const sunTarget=new T.Color();
  const skyTarget=new T.Color();
  const groundTarget=new T.Color();
  const lerp=T.MathUtils.lerp;
  const ease=(x)=>1-Math.pow(1-x,3);

  function resize() {
    width=canvasLayer.clientWidth;
    height=canvasLayer.clientHeight;
    if(!width || !height) return;
    const ratio=width/height;
    const span=Math.max(70,(width < 590 ? 122 : 116)/ratio);
    camera.left=-span*ratio/2;
    camera.right=span*ratio/2;
    camera.top=span/2;
    camera.bottom=-span/2;
    camera.updateProjectionMatrix();
    renderer.setSize(width,height,false);
    dirty=true;
  }
  new ResizeObserver(resize).observe(canvasLayer);
  resize();
  controls.addEventListener('start',()=>{ flight=null; });
  controls.addEventListener('change',()=>{ dirty=true; });

  function transition(target,offset,zoom) {
    const position=target.clone().add(offset);
    const damping=controls.enableDamping;
    controls.enableDamping=false;
    controls.update();
    controls.enableDamping=damping;
    if(reducedMotion.matches) {
      flight=null;
      controls.target.copy(target);
      camera.position.copy(position);
      camera.zoom=zoom;
      camera.updateProjectionMatrix();
      controls.update();
      dirty=true;
      return;
    }
    flight={
      start:performance.now(), target, position, zoom,
      fromTarget:controls.target.clone(), fromPosition:camera.position.clone(), fromZoom:camera.zoom,
    };
  }

  function select(index) {
    selected=index;
    for(const [id,{ button,marker }] of entries.entries()) {
      button.setAttribute('aria-pressed',String(index===id));
      marker.setAttribute('aria-pressed',String(index===id));
    }
    detail.hidden = index === null;
    if(index===null) return;
    const { name,chinese,description,target }=entries[index];
    document.querySelector('#detail-chinese').textContent=chinese;
    document.querySelector('#detail-title').textContent=name;
    document.querySelector('#detail-description').textContent=description;
    const offsets=[vec(23,33,104),vec(-36,33,103),vec(46,51,101),vec(53,41,99)];
    transition(target,offsets[index],width<590?2.21:1.89);
  }

  function action(value) {
    if(value==='motion') {
      paused=!paused;
      updateMotionControl();
    } else if(value==='reset') {
      select(null);
      transition(homeTarget.clone(),homeOffset,1);
    } else {
      const offset=camera.position.clone().sub(controls.target);
      const amount=value==='zoom-in'?1.23:1/1.23;
      const zoom=T.MathUtils.clamp((flight?.zoom ?? camera.zoom)*amount,controls.minZoom,controls.maxZoom);
      transition(controls.target.clone(),offset,zoom);
    }
  }

  for(const [index,{button,marker}] of entries.entries()) {
    button.addEventListener('click',()=>select(index));
    marker.addEventListener('click',()=>select(index));
  }
  document.querySelector('#close-detail').addEventListener('click',()=>{
    const previous=selected;
    select(null);
    if(previous!==null) entries[previous].button.focus({preventScroll:true});
  });
  stage.addEventListener('keydown',(event)=>{
    if(event.key==='Escape' && selected!==null){ select(null); return; }
    if(event.target!==stage) return;
    const commands={'+':'zoom-in','=':'zoom-in','-':'zoom-out',Home:'reset'};
    if(commands[event.key]) {
      event.preventDefault();
      action(commands[event.key]);
    }
  });
  document.querySelectorAll('[data-action]').forEach(button=>button.addEventListener('click',()=>action(button.dataset.action)));
  document.querySelectorAll('button[data-light]').forEach(button=>button.addEventListener('click',()=>{
    stage.dataset.light=button.dataset.light;
    mode=lightModes[button.dataset.light];
    lightTransition=1;
    document.querySelectorAll('button[data-light]').forEach(control=>control.setAttribute('aria-pressed',String(control===button)));
  }));
  reducedMotion.addEventListener('change',(event)=>{
    controls.enableDamping=!event.matches;
    if(event.matches) paused=true;
    updateMotionControl();
  });
  updateMotionControl();

  function stageLight(amount) {
    hemi.color.lerp(skyTarget.set(mode.sky),amount);
    hemi.groundColor.lerp(groundTarget.set(mode.ground),amount);
    hemi.intensity=lerp(hemi.intensity,mode.ambient,amount);
    sun.color.lerp(sunTarget.set(mode.sun),amount);
    sun.intensity=lerp(sun.intensity,mode.strength,amount);
    sun.position.lerp(mode.position,amount);
    fill.intensity=lerp(fill.intensity,mode.rim,amount);
    shadowFloor.material.opacity=lerp(shadowFloor.material.opacity,mode.shadow,amount);
    renderer.toneMappingExposure=lerp(renderer.toneMappingExposure,mode.exposure,amount);
  }
  let warmth=mode.warmth;
  stageLight(1);
  glow(warmth);
  move(worldTime);
  kit.updateMovingInstances();
  loading.hidden=true;

  function render(now) {
    const delta=Math.min((now-lastFrame)/1000,.15);
    lastFrame=now;
    if(!paused){
      worldTime+=delta;
      move(worldTime);
      kit.updateMovingInstances();
      dirty=true;
    }
    controls.update();
    if(flight){
      const progress=Math.min((now-flight.start)/780,1);
      const mix=ease(Math.max(0,progress));
      controls.target.lerpVectors(flight.fromTarget,flight.target,mix);
      camera.position.lerpVectors(flight.fromPosition,flight.position,mix);
      camera.zoom=T.MathUtils.lerp(flight.fromZoom,flight.zoom,mix);
      camera.updateProjectionMatrix();
      controls.update();
      dirty=true;
      if(progress===1) flight=null;
    }
    if(lightTransition>0){
      const amount=reducedMotion.matches?1:Math.min(delta*5.9,1);
      stageLight(amount);
      warmth=T.MathUtils.lerp(warmth,mode.warmth,amount);
      glow(warmth);
      lightTransition-=reducedMotion.matches?1:delta;
      dirty=true;
    }
    if(!dirty) return;
    dirty=false;
    camera.updateMatrixWorld();
    compass.style.transform=`rotate(${controls.getAzimuthalAngle()}rad)`;
    for(const { pin,marker } of entries){
      screenPoint.copy(pin).project(camera);
      const x=(screenPoint.x*.5+.5)*width;
      const y=(-screenPoint.y*.5+.5)*height;
      marker.hidden=x<20 || x>width-20 || y<16 || y>height-30 || screenPoint.z>1 || screenPoint.z < -1;
      marker.style.transform=`translate3d(${x-13.5}px,${y-27}px,0)`;
    }
    renderer.render(scene,camera);
  }
  renderer.setAnimationLoop(render);
}

async function start() {
  try {
    await Promise.all([
      document.fonts.load('600 24px "Noto Serif SC"','渝重庆山城小面火锅茶馆洪崖洞李子坝站朝天门千厮大桥'),
      document.fonts.load('700 20px "DM Sans"'),
    ]);
    buildExperience();
  } catch(error) {
    console.error(error);
    loading.textContent='The diorama needs a browser with WebGL 2 enabled.';
    document.querySelectorAll('.landmark-button, [data-action], button[data-light]').forEach(button=>{ button.disabled=true; });
  }
}

start();
