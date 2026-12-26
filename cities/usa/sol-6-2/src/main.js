import '@fontsource-variable/dm-sans';
import '@fontsource/instrument-serif';
import './style.css';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { buildCity, landmarks } from './city.js';
import { makeModel } from './model.js';
import { populate } from './motion.js';
import { buildTerrain } from './terrain.js';

const byId = id => document.getElementById(id);
const exhibit = byId('exhibit');
const viewport = byId('viewport');
const canvas = byId('city');
const dialog = byId('help-dialog');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

byId('help-open').addEventListener('click', () => dialog.showModal());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });

const moods = {
  day: {
    sun: '#fff0d0', sky: '#e2f0f6', ground: '#a8a68a', sunPower: 2.45, ambient: 1.91,
    sunPosition: [-32, 92, 59], deep: '#267d92', shallow: '#6abbc0', shine: '#c2e6d6',
    haze: '#e4efed', mist: 0.36, window: 0.035, goldWindow: 0.105, bulbs: 0.26,
  },
  gold: {
    sun: '#ffd19a', sky: '#e4edf3', ground: '#a8a293', sunPower: 2.70, ambient: 1.76,
    sunPosition: [-63, 58, 52], deep: '#267e8e', shallow: '#61adab', shine: '#c5debd',
    haze: '#f0e0c5', mist: 0.27, window: 0.075, goldWindow: 0.24, bulbs: 0.48,
  },
  night: {
    sun: '#a1b4ff', sky: '#aabedb', ground: '#636579', sunPower: 0.85, ambient: 0.83,
    sunPosition: [42, 80, -23], deep: '#142e51', shallow: '#356683', shine: '#82afc0',
    haze: '#a6b7cd', mist: 0.22, window: 0.45, goldWindow: 1.70, bulbs: 2.14,
  },
};
for (const mood of Object.values(moods)) {
  for (const key of ['sun','sky','ground','deep','shallow','shine','haze']) mood[key] = new THREE.Color(mood[key]);
  mood.sunPosition = new THREE.Vector3(...mood.sunPosition);
}

function createExhibit() {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  } catch (error) {
    byId('webgl-error').hidden = false;
    console.error('WebGL initialization failed', error);
    return;
  }
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const world = new THREE.Group();
  scene.add(world);
  const sky = new THREE.HemisphereLight();
  const sun = new THREE.DirectionalLight();
  sun.castShadow = true;
  sun.shadow.camera.left = -87;
  sun.shadow.camera.right = 87;
  sun.shadow.camera.top = 72;
  sun.shadow.camera.bottom = -72;
  sun.shadow.camera.near = 5;
  sun.shadow.camera.far = 225;
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.00017;
  sun.shadow.normalBias = 0.18;
  scene.add(sky, sun, sun.target);

  const model = makeModel(world);
  const terrain = buildTerrain(world, model);
  const city = buildCity(world, model);
  model.finish();
  const motion = populate(world, city);
  motion.update(0);

  const camera = new THREE.OrthographicCamera(-100,100,60,-60,0.2,480);
  const orbit = new OrbitControls(camera, canvas);
  const overview = new THREE.Vector3(-1.5,1.0,-0.2);
  const homeOffset = new THREE.Vector3(0.67,0.85,1.19).normalize().multiplyScalar(188);
  const touch = matchMedia('(max-width: 720px)');
  orbit.target.copy(overview);
  camera.position.copy(overview).add(homeOffset);
  orbit.enableDamping = !reduceMotion.matches;
  orbit.dampingFactor = 0.11;
  orbit.minZoom = 0.58;
  orbit.maxZoom = 3.70;
  orbit.minPolarAngle = 0.29;
  orbit.maxPolarAngle = Math.PI * 0.475;
  orbit.rotateSpeed = 0.67;
  orbit.zoomSpeed = 0.86;
  orbit.update();

  let width = 1;
  let height = 1;
  let flight = null;
  let selection = null;
  let paused = reduceMotion.matches;
  let mood = moods.gold;
  let time = 0;
  let previous = performance.now();
  let drawRequested = true;
  let motionDirty = true;
  const projected = new THREE.Vector3();
  const panel = byId('landmark-panel');
  const pause = byId('pause');

  const entries = landmarks.map(landmark => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'place';
    button.setAttribute('aria-pressed','false');
    const name = document.createElement('span');
    name.textContent = landmark.name;
    const arrow = document.createElement('span');
    arrow.setAttribute('aria-hidden','true');
    arrow.textContent = '↗';
    button.append(name,arrow);
    byId('landmark-list').append(button);

    const pin = document.createElement('button');
    pin.type = 'button';
    pin.className = 'pin';
    pin.setAttribute('aria-label',landmark.name);
    pin.setAttribute('aria-pressed','false');
    byId('pins').append(pin);
    for (const control of [button,pin]) control.addEventListener('click', () => select(landmark));
    return { landmark, button, pin, point: new THREE.Vector3(...landmark.marker) };
  });

  function resize() {
    width = viewport.clientWidth;
    height = viewport.clientHeight;
    const gutter = touch.matches ? 0 : THREE.MathUtils.clamp(width * 0.188, 185, 302);
    const scale = Math.min((width - gutter) / (touch.matches ? 163 : 165),(height - 103) / 94);
    camera.left = -width / (2 * scale);
    camera.right = -camera.left;
    camera.top = height / (2 * scale);
    camera.bottom = -camera.top;
    camera.setViewOffset(width,height,-gutter * 0.49,touch.matches ? -height * 0.054 : -height * 0.008,width,height);
    renderer.setPixelRatio(Math.min(devicePixelRatio,touch.matches ? 1.55 : 1.65));
    renderer.setSize(width,height,false);
    drawRequested = true;
  }
  new ResizeObserver(resize).observe(viewport);
  resize();

  function usePause(value) {
    paused = value;
    pause.setAttribute('aria-pressed', String(value));
    pause.setAttribute('aria-label', value ? 'Resume movement' : 'Pause movement');
    pause.title = value ? 'Resume movement' : 'Pause movement';
    byId('pause-symbol').setAttribute('d',value ? 'M9 6l9 6-9 6V6Z' : 'M9 6v12m6-12v12');
  }
  usePause(paused);
  pause.addEventListener('click', () => usePause(!paused));
  reduceMotion.addEventListener('change', event => {
    orbit.enableDamping = !event.matches && !flight;
    if (event.matches) usePause(true);
  });

  function fly(target, zoom, offset = camera.position.clone().sub(orbit.target)) {
    if (orbit.enableDamping) {
      // Clear pending mouse momentum so it cannot shift a programmatic landing.
      const position = camera.position.clone();
      const center = orbit.target.clone();
      orbit.enableDamping = false;
      orbit.update();
      camera.position.copy(position);
      orbit.target.copy(center);
      orbit.update();
    }
    flight = {
      start: performance.now(),
      from: orbit.target.clone(),
      to: target.clone(),
      fromOffset: camera.position.clone().sub(orbit.target),
      toOffset: offset.clone(),
      fromZoom: camera.zoom,
      toZoom: THREE.MathUtils.clamp(zoom,orbit.minZoom,orbit.maxZoom),
    };
    drawRequested = true;
  }

  function select(landmark) {
    selection = landmark;
    panel.hidden = !landmark;
    if (landmark) {
      byId('landmark-title').textContent = landmark.name;
      byId('landmark-district').textContent = landmark.district;
      byId('landmark-description').textContent = landmark.fact;
      const zoom = landmark.zoom * (touch.matches ? 1.28 : 1);
      const offset = landmark.id === 'bridge'
        ? new THREE.Vector3(0.75,0.66,1.0).normalize().multiplyScalar(188)
        : homeOffset;
      fly(new THREE.Vector3(...landmark.view), zoom, offset);
    }
    for (const { landmark: entry, button, pin } of entries) {
      const active = entry === selection;
      for (const control of [button,pin]) {
        control.classList.toggle('selected',active);
        control.setAttribute('aria-pressed',String(active));
      }
    }
  }

  byId('landmark-close').addEventListener('click', () => {
    const button = entries.find(entry => entry.landmark === selection)?.button;
    select(null);
    button?.focus();
  });
  byId('reset').addEventListener('click', () => {
    select(null);
    fly(overview,1,homeOffset);
  });

  function nudgeZoom(factor) {
    fly(orbit.target,(flight?.toZoom ?? camera.zoom) * factor);
  }
  byId('zoom-in').addEventListener('click', () => nudgeZoom(1.24));
  byId('zoom-out').addEventListener('click', () => nudgeZoom(1 / 1.24));
  orbit.addEventListener('start', () => {
    flight = null;
    orbit.enableDamping = !reduceMotion.matches;
  });
  orbit.addEventListener('change', () => { drawRequested = true; });
  canvas.addEventListener('keydown', event => {
    const keys = { ArrowLeft: [0.15,0], ArrowRight: [-0.15,0], ArrowUp: [0,-0.105], ArrowDown: [0,0.105] };
    if (keys[event.key]) {
      const [theta,phi] = keys[event.key];
      const spherical = new THREE.Spherical().setFromVector3(camera.position.clone().sub(orbit.target));
      spherical.theta += theta;
      spherical.phi = THREE.MathUtils.clamp(spherical.phi + phi, orbit.minPolarAngle, orbit.maxPolarAngle);
      fly(orbit.target,camera.zoom,new THREE.Vector3().setFromSpherical(spherical));
    } else if (['+','='].includes(event.key)) nudgeZoom(1.23);
    else if (['-','_'].includes(event.key)) nudgeZoom(1 / 1.23);
    else if (event.key === 'Home') byId('reset').click();
    else if (event.key === 'Escape' && selection) select(null);
    else return;
    event.preventDefault();
  });

  function light(progress) {
    sky.color.lerp(mood.sky,progress);
    sky.groundColor.lerp(mood.ground,progress);
    sky.intensity = THREE.MathUtils.lerp(sky.intensity,mood.ambient,progress);
    sun.color.lerp(mood.sun,progress);
    sun.position.lerp(mood.sunPosition,progress);
    sun.intensity = THREE.MathUtils.lerp(sun.intensity,mood.sunPower,progress);
    for (const tint of ['deep','shallow','shine']) terrain.water.uniforms[tint].value.lerp(mood[tint],progress);
    motion.mistMaterial.uniforms.haze.value.lerp(mood.haze,progress);
    motion.mistMaterial.uniforms.opacity.value = THREE.MathUtils.lerp(motion.mistMaterial.uniforms.opacity.value,mood.mist,progress);
    city.glass.emissiveIntensity = THREE.MathUtils.lerp(city.glass.emissiveIntensity,mood.window,progress);
    city.brightGlass.emissiveIntensity = THREE.MathUtils.lerp(city.brightGlass.emissiveIntensity,mood.goldWindow,progress);
    city.bulbs.emissiveIntensity = THREE.MathUtils.lerp(city.bulbs.emissiveIntensity,mood.bulbs,progress);
    terrain.water.uniforms.lamps.value = THREE.MathUtils.lerp(terrain.water.uniforms.lamps.value,mood === moods.night ? 1 : 0,progress);
    terrain.surf.opacity = THREE.MathUtils.lerp(terrain.surf.opacity,mood === moods.night ? 0.23 : 0.46,progress);
  }

  const moodButtons = Array.from(document.querySelectorAll('[data-mood]'));
  for (const button of moodButtons) {
    button.addEventListener('click', () => {
      mood = moods[button.dataset.mood];
      exhibit.dataset.mood = button.dataset.mood;
      for (const item of moodButtons) item.setAttribute('aria-pressed',String(item === button));
      drawRequested = true;
    });
  }
  light(1);

  function positionPins() {
    for (const { pin, point } of entries) {
      projected.copy(point).project(camera);
      const x = (projected.x + 1) * width / 2;
      const y = (1 - projected.y) * height / 2;
      const underGuide = touch.matches ? y < 218 : x < 282 && y < Math.min(610,height * 0.80);
      const visible = x > 12 && x < width - 18 && y > 15 && y < height - 57 && !underGuide;
      pin.classList.toggle('offscreen',!visible);
      pin.tabIndex = visible ? 0 : -1;
      if (visible) pin.style.transform = 'translate(' + (x - 9.5).toFixed(2) + 'px,' + (y - 9.5).toFixed(2) + 'px)';
    }
  }

  function frame(now) {
    requestAnimationFrame(frame);
    const elapsed = Math.min((now - previous) / 1000, 0.08);
    previous = now;
    if (flight) {
      const t = reduceMotion.matches ? 1 : Math.min((now - flight.start) / 670,1);
      const eased = t * t * (3 - 2 * t);
      orbit.target.lerpVectors(flight.from,flight.to,eased);
      camera.position.lerpVectors(flight.fromOffset,flight.toOffset,eased).add(orbit.target);
      camera.zoom = THREE.MathUtils.lerp(flight.fromZoom,flight.toZoom,eased);
      camera.updateProjectionMatrix();
      drawRequested = true;
      if (t === 1) {
        flight = null;
        orbit.enableDamping = !reduceMotion.matches;
      }
    }
    orbit.update();

    if (!paused) {
      time += elapsed;
      motion.update(time);
      terrain.water.uniforms.time.value = time;
      motionDirty = true;
    }
    if (Math.abs(sky.intensity - mood.ambient) > 0.0004) {
      light(reduceMotion.matches ? 1 : 1 - Math.exp(-elapsed * 6));
      motionDirty = true;
    }
    if (drawRequested || motionDirty) {
      renderer.render(scene,camera);
      if (drawRequested) {
        positionPins();
        const veil = THREE.MathUtils.smoothstep(camera.zoom,1.04,1.45)
          + Math.min(0.8,orbit.target.distanceTo(overview) * 0.063);
        exhibit.style.setProperty('--guide-veil',Math.min(1,veil).toFixed(2));
      }
      drawRequested = false;
      motionDirty = false;
    }
  }
  requestAnimationFrame(frame);
}

createExhibit();
