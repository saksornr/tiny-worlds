import './style.css';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { T, vec, mix, clamp, finishBatches, glowMaterial } from './craft.js';
import { makeGarden } from './garden.js';
import { populate } from './life.js';

const $ = (selector) => document.querySelector(selector);
const app = $('.app');
const stage = $('#scene');
const dialog = $('#guide-dialog');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
$('#open-guide').addEventListener('click', () => dialog.showModal());
dialog.addEventListener('click', (event) => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});

const landmarks = [
  {
    id: 'pavilion', title: 'Cloud Pavilion', pin: [-7.45, 7.30, -4.72], target: [-7.45, 2.73, -4.0],
    distance: 20.4, view: [0.48, 0.50, 1],
    description: 'Below its sweeping jade eaves, two neighbors pause to talk. Look for the tiny brackets stacked above the lacquered columns.'
  },
  {
    id: 'koi', title: 'Koi Garden', pin: [-7.05, 0.60, 6.68], target: [-6.8, 0.30, 4.73],
    distance: 19.1, view: [0.36, 0.91, 1],
    description: 'Lotus flowers share the shallows with koi and a family of ducks. Scatter food and watch the fish change course.'
  },
  {
    id: 'bridge', title: 'Moon Bridge', pin: [-0.74, 2.44, -1.01], target: [-0.54, 1.04, -0.65],
    distance: 18.9, view: [0.37, 0.64, 1],
    description: 'A footpath arches above the canal. Wait here a moment and you may see a boat pass under the red railings.'
  },
  {
    id: 'tea', title: 'Tea Landing', pin: [8.0, 3.98, 5.40], target: [7.50, 1.11, 5.91],
    distance: 18.4, view: [0.42, 0.57, 1],
    description: 'Tea is poured under the little roof while a neighbor watches from the mooring. The open boat carries a basket of fruit.'
  },
  {
    id: 'pagoda', title: 'Jade Pagoda', pin: [8.52, 7.28, -5.54], target: [8.55, 2.78, -5.25],
    distance: 20.5, view: [0.55, 0.53, 1],
    description: 'Three tiled roofs rise above bamboo and raked gravel. Come back by moonlight to see fireflies drift through the plum trees.'
  }
];

const moods = {
  day: {
    sun: 0xffe2b4, sunStrength: 2.55, sky: 0xf9e7c8, ground: 0x607758, ambient: 1.57, fill: 0xe6f5dc, fillStrength: 0.62,
    shallow: 0x69a692, deep: 0x347d77, bounce: 0xd1e1ba, glint: 0xc9eedd, water: 1.12,
    glow: 0.19, lantern: 0.0, night: 0, sunPosition: [-18, 29, 18]
  },
  gold: {
    sun: 0xffbb7e, sunStrength: 3.12, sky: 0xf8c694, ground: 0x6b6750, ambient: 1.26, fill: 0xb2bd9d, fillStrength: 0.53,
    shallow: 0x7eae8d, deep: 0x3c7773, bounce: 0xebc084, glint: 0xffdeb1, water: 1.04,
    glow: 0.69, lantern: 1.06, night: 0.22, sunPosition: [-23, 15, 17]
  },
  moon: {
    sun: 0xb8ceff, sunStrength: 1.27, sky: 0x9bb7e1, ground: 0x666b80, ambient: 0.79, fill: 0x91c1e8, fillStrength: 0.45,
    shallow: 0x4a8b9d, deep: 0x285571, bounce: 0x85aeca, glint: 0xb8e0ed, water: 0.78,
    glow: 1.63, lantern: 4.0, night: 1, sunPosition: [12, 30, -14]
  }
};

function button(container, className, label, id) {
  const node = document.createElement('button');
  node.className = className;
  node.type = 'button';
  node.textContent = label;
  node.dataset.place = id;
  node.setAttribute('aria-pressed', 'false');
  container.append(node);
  return node;
}

function openGarden() {
  const renderer = new T.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.10;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.domElement.setAttribute('aria-label', 'Three-dimensional garden. Arrow keys orbit, Shift and arrow keys pan, plus and minus zoom.');
  renderer.domElement.tabIndex = 0;
  stage.prepend(renderer.domElement);

  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(38, 1, 0.17, 260);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.085;
  controls.rotateSpeed = 0.62;
  controls.panSpeed = 0.75;
  controls.zoomSpeed = 0.78;
  controls.minPolarAngle = 0.15;
  controls.maxPolarAngle = 1.44;
  controls.minDistance = 8.5;
  controls.maxDistance = 147;
  controls.minTargetRadius = 0;
  controls.maxTargetRadius = 23;
  controls.cursor.set(0,1,0);

  const shadowFloor = new T.Mesh(new T.PlaneGeometry(180, 180), new T.ShadowMaterial({opacity: 0.13}));
  shadowFloor.rotation.x = -Math.PI / 2;
  shadowFloor.position.y = -1.65;
  shadowFloor.receiveShadow = true;
  scene.add(shadowFloor);
  const contactShadow = new T.Mesh(
    new T.PlaneGeometry(49, 39),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader: [
        'varying vec2 place;',
        'void main(){ place=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }'
      ].join('\n'),
      fragmentShader: [
        'varying vec2 place;',
        'void main(){',
        '  vec2 q=abs(place)-vec2(14.55,10.25);',
        '  float distance=length(max(q,0.0))+min(max(q.x,q.y),0.0)-1.6;',
        '  float shadow=exp(-max(0.0,distance)*max(0.0,distance)*0.30);',
        '  gl_FragColor=vec4(0.019,0.025,0.018,shadow*0.37);',
        '}'
      ].join('\n')
    })
  );
  contactShadow.position.set(0.46, -1.64, -0.1);
  contactShadow.rotation.x = -Math.PI / 2;
  scene.add(contactShadow);

  const ambient = new T.HemisphereLight();
  const sun = new T.DirectionalLight();
  sun.castShadow = true;
  sun.shadow.mapSize.set(1536, 1536);
  sun.shadow.camera.left = -28;
  sun.shadow.camera.right = 28;
  sun.shadow.camera.top = 23;
  sun.shadow.camera.bottom = -23;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 86;
  sun.shadow.normalBias = 0.035;
  sun.shadow.bias = -0.0002;
  sun.shadow.autoUpdate = false;
  sun.shadow.needsUpdate = true;
  const fill = new T.DirectionalLight();
  fill.position.set(18, 11, -18);
  scene.add(ambient, sun, sun.target, fill);

  const lamps = [
    [-7.43, 2.80, -3.2, 1.4], [8.25, 2.31, -3.49, 0.8], [7.95, 1.82, 6.42, 0.98],
    [-4.16, 1.54, -0.48, 0.37], [-10.65, 1.43, 2.06, 0.40], [4.39, 1.48, 6.03, 0.31]
  ].map(([x,y,z,factor]) => {
    const light = new T.PointLight(0xffa15a, 0, 4.7, 2);
    light.position.set(x,y,z);
    scene.add(light);
    return {light, factor};
  });

  const garden = makeGarden(scene);
  finishBatches(scene);
  const life = populate(scene, garden);
  const water = garden.waterUniforms;

  const placeButtons = landmarks.map((landmark) => ({
    landmark,
    position: vec(...landmark.pin),
    marker: button($('#markers'), 'marker', landmark.title, landmark.id),
    link: button($('#places'), 'place-link', landmark.title, landmark.id)
  }));

  let selected = null;
  let labels = true;
  let width = 0, height = 0;
  let homePosition = vec(27, 31, 41);
  const homeTarget = vec(0, 1.25, 0);
  const homeDirection = vec(0.47, 0.59, 0.77).normalize();
  let cameraMove;
  let initialized = false;
  let displayMood = 'day';
  let toneProgress = 1;
  let currentTone = { ...moods.day };
  let fromTone = { ...moods.day };
  const color = new T.Color(), nextColor = new T.Color();
  const colorKeys = ['sun','sky','ground','fill','shallow','deep','bounce','glint'];
  const numberKeys = ['sunStrength','ambient','fillStrength','water','glow','lantern','night'];
  const projection = vec();
  const markersArea = $('#markers');
  const intro = $('.intro');

  function resize() {
    const previousWidth = width;
    const previousHeight = height;
    const oldDistance = homePosition.distanceTo(homeTarget);
    width = stage.clientWidth;
    height = stage.clientHeight;
    if (!width || !height) return;
    const mobile = width <= 760;
    const horizontalShift = mobile ? 0 : Math.min(211, width * 0.119);
    const verticalShift = mobile ? Math.min(103, height * 0.154) : -50;
    const availableWidth = width - (mobile ? 24 : horizontalShift * 2 + 35);
    const availableHeight = mobile ? height - 254 : height * 0.91;
    const angle = 2 * Math.tan(T.MathUtils.degToRad(camera.fov / 2));
    const distance = Math.max((mobile ? 41.6 : 47.7) * height / (angle * availableWidth), 28.8 * height / (angle * availableHeight));
    homePosition = homeDirection.clone().multiplyScalar(distance).add(homeTarget);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.45 : 1.55));
    renderer.setSize(width, height, false);
    camera.setViewOffset(width, height, -horizontalShift, -verticalShift, width, height);
    if (!initialized) {
      camera.position.copy(homePosition);
      controls.target.copy(homeTarget);
      controls.update();
      initialized = true;
    } else if (Math.abs(previousWidth - width) > 2 || Math.abs(previousHeight - height) > 2) {
      if (selected) {
        visit(selected, false);
      } else {
        camera.position.sub(controls.target).multiplyScalar(distance / oldDistance).add(controls.target);
        controls.update();
      }
    }
  }

  function cameraTo(position, focus, duration = 0.84, now = performance.now()) {
    if (reduced || duration === 0) {
      camera.position.copy(position);
      controls.target.copy(focus);
      controls.update();
      cameraMove = null;
      return;
    }
    cameraMove = {initial: camera.position.clone(), center: controls.target.clone(), position, focus, start: now, duration};
  }

  function visit(landmark, animate = true) {
    selected = landmark;
    app.dataset.view = landmark ? 'detail' : 'overview';
    $('#place-card').hidden = !landmark;
    for (const item of placeButtons) {
      const active = item.landmark === landmark;
      for (const node of [item.marker, item.link]) node.setAttribute('aria-pressed', String(active));
    }
    if (landmark) {
      $('#place-title').textContent = landmark.title;
      $('#place-description').textContent = landmark.description;
      const target = vec(...landmark.target);
      const scale = width > 760 ? Math.max(1, 920 / width) : clamp(height / width * 1.1, 1.12, 2.18);
      const position = vec(...landmark.view).normalize().multiplyScalar(landmark.distance * scale).add(target);
      cameraTo(position, target, animate ? 0.92 : 0);
    } else {
      cameraTo(homePosition, homeTarget, animate ? 0.86 : 0);
    }
  }

  function zoom(amount) {
    const offset = camera.position.clone().sub(controls.target);
    offset.setLength(clamp(offset.length() * amount, controls.minDistance, controls.maxDistance));
    cameraTo(controls.target.clone().add(offset), controls.target.clone(), 0.25);
  }

  function projectMarkers() {
    markersArea.hidden = !labels;
    if (!labels) return;
    const mobile = width <= 760;
    const introBounds = intro.getBoundingClientRect();
    const stageBounds = stage.getBoundingClientRect();
    const edge = mobile ? 7 : 18;
    const occupied = [];
    for (const {landmark, position, marker} of placeButtons) {
      if (selected && landmark !== selected) {
        marker.hidden = true;
        continue;
      }
      projection.copy(position).project(camera);
      const x = (projection.x * 0.5 + 0.5) * width;
      const y = (-projection.y * 0.5 + 0.5) * height - 8;
      const half = (mobile ? 34 : 45);
      const covered = x - half < introBounds.right - stageBounds.left && x + half > introBounds.left - stageBounds.left &&
        y < introBounds.bottom - stageBounds.top + 10 && y > introBounds.top - stageBounds.top;
      const overlaps = occupied.some(([ox, oy]) => Math.abs(ox - x) < half * 1.94 && Math.abs(oy - y) < 27);
      marker.hidden = covered || overlaps || x < edge + half || x > width - edge - half || y < 33 || y > height - 30 || projection.z > 1;
      if (marker.hidden) continue;
      occupied.push([x,y]);
      marker.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
    }
  }

  function lightScene() {
    const to = moods[displayMood];
    const t = T.MathUtils.smoothstep(toneProgress, 0, 1);
    for (const key of colorKeys) {
      color.setHex(fromTone[key]).lerp(nextColor.setHex(to[key]), t);
      currentTone[key] = color.getHex();
    }
    for (const key of numberKeys) currentTone[key] = mix(fromTone[key], to[key], t);
    currentTone.sunPosition = to.sunPosition.map((coordinate, index) => mix(fromTone.sunPosition[index], coordinate, t));
    ambient.color.setHex(currentTone.sky);
    ambient.groundColor.setHex(currentTone.ground);
    ambient.intensity = currentTone.ambient;
    sun.color.setHex(currentTone.sun);
    sun.intensity = currentTone.sunStrength;
    sun.position.set(...currentTone.sunPosition);
    fill.color.setHex(currentTone.fill);
    fill.intensity = currentTone.fillStrength;
    for (const key of ['shallow','deep','bounce','glint']) water[key].value.setHex(currentTone[key]);
    water.luminosity.value = currentTone.water;
    glowMaterial.emissiveIntensity = currentTone.glow;
    for (const {light,factor} of lamps) light.intensity = currentTone.lantern * factor;
  }

  let elapsed = 0;
  let fedAt = -100;
  const feedButton = $('#feed');
  const feedLabel = feedButton.querySelector('span:last-child');
  function feedKoi() {
    if (elapsed - fedAt < 2.5) return;
    fedAt = elapsed;
    life.feed(elapsed);
    visit(landmarks.find((landmark) => landmark.id === 'koi'));
    feedLabel.textContent = 'Koi are gathering';
    $('#feed-status').textContent = 'Food scattered. The koi are gathering.';
    feedButton.disabled = true;
  }

  for (const item of placeButtons) {
    for (const node of [item.marker, item.link]) node.addEventListener('click', () => visit(selected === item.landmark ? null : item.landmark));
  }
  $('#zoom-in').addEventListener('click', () => zoom(0.79));
  $('#zoom-out').addEventListener('click', () => zoom(1.27));
  $('#reset-view').addEventListener('click', () => visit(null));
  $('#close-place').addEventListener('click', () => {
    visit(null);
    $('#reset-view').focus();
  });
  $('#labels-toggle').addEventListener('click', (event) => {
    labels = !labels;
    event.currentTarget.setAttribute('aria-pressed', String(labels));
  });
  feedButton.addEventListener('click', feedKoi);
  for (const node of document.querySelectorAll('[data-light]')) {
    node.setAttribute('aria-label', node.title);
    node.addEventListener('click', () => {
      if (displayMood === node.dataset.light) return;
      fromTone = { ...currentTone };
      toneProgress = reduced ? 1 : 0;
      displayMood = node.dataset.light;
      app.dataset.mood = displayMood;
      for (const selector of document.querySelectorAll('[data-light]')) {
        selector.setAttribute('aria-pressed', String(selector === node));
      }
      lightScene();
      sun.shadow.needsUpdate = true;
    });
  }

  renderer.domElement.addEventListener('keydown', (event) => {
    const directions = {ArrowLeft: [-1,0], ArrowRight: [1,0], ArrowUp: [0,-1], ArrowDown: [0,1]};
    if (event.key === '+' || event.key === '=') zoom(0.81);
    else if (event.key === '-') zoom(1.24);
    else if (event.key in directions) {
      const [x,y] = directions[event.key];
      cameraMove = null;
      if (event.shiftKey) {
        const right = vec().setFromMatrixColumn(camera.matrix, 0);
        const up = vec().setFromMatrixColumn(camera.matrix, 1);
        const step = camera.position.distanceTo(controls.target) * 0.026;
        const translation = right.multiplyScalar(x * step).addScaledVector(up, -y * step);
        controls.target.add(translation);
        camera.position.add(translation);
      } else {
        const spherical = new T.Spherical().setFromVector3(camera.position.clone().sub(controls.target));
        spherical.theta -= x * 0.115;
        spherical.phi = clamp(spherical.phi + y * 0.092, controls.minPolarAngle, controls.maxPolarAngle);
        camera.position.setFromSpherical(spherical).add(controls.target);
      }
      controls.update();
    } else return;
    event.preventDefault();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !dialog.open && !event.defaultPrevented) visit(null);
  });
  controls.addEventListener('start', () => { cameraMove = null; });
  new ResizeObserver(resize).observe(stage);
  resize();
  lightScene();

  const loading = $('#loading');
  let previous = performance.now();
  let lastShadow = -1;
  renderer.setAnimationLoop((now) => {
    const dt = clamp((now - previous) / 1000, 0, 0.18);
    previous = now;
    elapsed += dt * (reduced ? 0.64 : 1);
    if (toneProgress < 1) {
      toneProgress = Math.min(1, toneProgress + dt * 1.36);
      lightScene();
      if (elapsed - lastShadow > 0.16 || toneProgress === 1) {
        sun.shadow.needsUpdate = true;
        lastShadow = elapsed;
      }
    }
    if (cameraMove) {
      const t = clamp((now - cameraMove.start) / (cameraMove.duration * 1000), 0, 1);
      const ease = t * t * (3 - 2 * t);
      camera.position.lerpVectors(cameraMove.initial, cameraMove.position, ease);
      controls.target.lerpVectors(cameraMove.center, cameraMove.focus, ease);
      if (t === 1) cameraMove = null;
    }
    controls.update();
    water.time.value = elapsed;
    life.update(elapsed, currentTone.night, renderer.getPixelRatio());
    if (feedButton.disabled && elapsed - fedAt > 3.7) {
      feedLabel.textContent = 'Feed the koi';
      feedButton.disabled = false;
    }
    renderer.render(scene, camera);
    projectMarkers();
    if (!loading.hidden) loading.hidden = true;
  });

  renderer.domElement.addEventListener('webglcontextlost', () => {
    loading.hidden = false;
    loading.textContent = 'The 3D view was interrupted. Reload the page to reopen the garden.';
    loading.classList.add('error');
    renderer.setAnimationLoop(null);
  });
}

try {
  openGarden();
} catch (error) {
  console.error(error);
  $('#loading').textContent = 'The garden needs a browser with WebGL 2 and hardware acceleration enabled.';
  $('#loading').classList.add('error');
  for (const button of document.querySelectorAll('[data-light], .view-tools button, #feed, #labels-toggle')) button.disabled = true;
}

