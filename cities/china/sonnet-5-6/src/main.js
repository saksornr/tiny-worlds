import * as THREE from 'three';
import { clamp, lerp, smooth, rng } from './util/rng.js';
import { SignAtlas, paintGlow, shoreTexture } from './util/textures.js';
import { makeMaterials, U } from './gfx/materials.js';
import { Sky, sampleTime, lightDirection } from './gfx/sky.js';
import { makeWater } from './gfx/water.js';
import { Post } from './gfx/post.js';
import { buildGround, buildSides, buildPlinthAndTable, buildTableThings } from './world/terrain.js';
import { buildCity } from './world/city.js';
import { waterSDF, WATER_Y } from './world/layout.js';
import { Crowd, walkers } from './actors/people.js';
import { Traffic, Boats } from './actors/vehicles.js';
import { Fauna } from './actors/fauna.js';
import { Smoke, Petals, Clouds, Rain, Ripples, Fireflies, Fireworks, SkyLanterns, Flashes, Puppets, SteamDragon, Points } from './actors/effects.js';
import { Sound } from './audio/sound.js';
import { Director } from './ui/camera.js';
import { UI, clockText } from './ui/ui.js';

const params = new URLSearchParams(location.search);
const frame = () => new Promise((r) => requestAnimationFrame(() => r()));

async function boot() {
  const loading = document.getElementById('loading');
  const step = async (text) => {
    loading.querySelector('em').textContent = text;
    await frame();
    await frame();
  };
  await step('Firing bricks and glazing tiles…');
  try {
    await document.fonts.ready;
  } catch {
    /* system fonts only */
  }

  const canvas = document.getElementById('scene');
  // browsers can take the GPU away (sleep, driver reset, low memory): say so, and let three.js restore
  const lost = document.getElementById('lost');
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    lost.hidden = false;
  });
  canvas.addEventListener('webglcontextrestored', () => (lost.hidden = true));
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  let pixelRatio = Math.min(window.devicePixelRatio || 1, 1.6);
  renderer.setPixelRatio(pixelRatio);
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  // the city stands still, so shadows are refreshed every other frame rather than every frame
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  let shadowEvery = 2;
  let frameNo = 0;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog('#e8cfae', 300, 900);
  const camera = new THREE.PerspectiveCamera(30, window.innerWidth / window.innerHeight, 0.8, 2600);

  const signs = new SignAtlas(2048, 4096);
  const materials = makeMaterials(signs.texture);

  await step('Raising the twin pagodas…');
  const city = buildCity(materials, signs);
  const info = city.info;
  scene.add(city.group);

  await step('Carving the river and Mount Qingyuan…');
  const ground = buildGround();
  scene.add(ground);
  const sides = buildSides(materials);
  scene.add(sides);
  scene.add(buildPlinthAndTable(materials));
  const things = buildTableThings(materials);
  scene.add(things);

  U.uGlow.value = paintGlow(info.lights);
  const sky = new Sky(scene);
  const water = makeWater(scene, shoreTexture(), { size: window.innerWidth > 900 ? 1024 : 512 });

  await step('Waking up the neighbours…');
  const people = new Crowd(scene, info.folk, { extraWalkers: walkers() });
  // moving things share one matte material each, to keep draw calls low
  const M = materials;
  const movers = { ...M, gloss: M.matte, metal: M.matte, tile: M.matte, brick: M.matte, stone: M.matte };
  const traffic = new Traffic(scene, movers, signs);
  const boats = new Boats(scene, movers, signs);
  const fauna = new Fauna(scene, movers, info);

  // small or flat things are left out of the river's reflection (the mirror camera only sees layer 0)
  camera.layers.enable(1);
  const noReflect = (o) => o.traverse((c) => c.layers.set(1));
  [ground, sides, things, people.group].forEach(noReflect);

  const sound = new Sound();
  const ripples = new Ripples(scene);
  const smoke = new Smoke(scene, [
    ...info.smoke,
    { x: things.userData.teaSteam.x, y: things.userData.teaSteam.y, z: things.userData.teaSteam.z, rate: 0.9, size: 9, rise: 3.4, life: 6 },
  ]);
  const petals = new Petals(scene, info.petals);
  const clouds = new Clouds(scene);
  const rain = new Rain(scene);
  const fireflies = new Fireflies(scene);
  const fireworks = new Fireworks(scene, sound);
  const lanternsSky = new SkyLanterns(scene);
  const flashes = new Flashes(scene);
  const puppets = new Puppets(scene, materials, info.puppets.pos, info.puppets.ry);
  const dragon = new SteamDragon(scene, things.userData.teaSteam);
  const motes = new Points(70, { additive: true });
  scene.add(motes.mesh);

  // the lotus blossoms grow out of the mulberry after dusk
  const bloom = info.mulberryBloom;
  const mc = info.mulberry;
  bloom.traverse((o) => {
    if (o.isMesh) o.geometry.translate(-mc.x, -mc.y, -mc.z);
  });
  bloom.position.copy(mc);
  scene.add(bloom);

  /* ---------------------------------------------------------------- light */
  const sun = new THREE.DirectionalLight('#ffffff', 2);
  sun.castShadow = true;
  const shadowSize = Math.min(4096, renderer.capabilities.maxTextureSize);
  sun.shadow.mapSize.set(shadowSize, shadowSize);
  Object.assign(sun.shadow.camera, { left: -158, right: 158, top: 130, bottom: -130, near: 20, far: 520 });
  sun.shadow.bias = -0.00025;
  sun.shadow.normalBias = 0.12;
  scene.add(sun, sun.target);
  const hemi = new THREE.HemisphereLight('#cfd8f4', '#8a6c50', 1);
  scene.add(hemi);
  const fill = new THREE.DirectionalLight('#8fa2ff', 0.2);
  fill.position.set(60, 50, -40);
  scene.add(fill);

  /* ---------------------------------------------------------------- state */
  const state = {
    hour: params.has('t') ? parseFloat(params.get('t')) : 17.25,
    targetHour: null,
    auto: false,
    weather: params.get('weather') || 'clear',
    festival: false,
    tilt: params.get('tilt') !== '0',
    mist: 0,
    rain: 0,
    night: 0,
  };
  const director = new Director(camera, renderer.domElement);
  const post = new Post(renderer);
  const size = new THREE.Vector2();
  const resize = () => {
    const w = window.innerWidth, h = window.innerHeight;
    camera.aspect = w / h;
    camera.fov = w / h < 0.8 ? 40 : 30;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(w, h, false);
    renderer.getDrawingBufferSize(size);
    post.setSize(size.x, size.y);
    const k = size.y / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2));
    for (const p of [smoke.pts, fireflies.pts, fireworks.pts, dragon.pts, motes]) p.mat.uniforms.uScale.value = k;
  };
  window.addEventListener('resize', resize);
  resize();

  /* ------------------------------------------------------------------- ui */
  const ui = new UI({
    landmarks: info.landmarks,
    onPreset: (h) => {
      state.targetHour = h;
      state.auto = false;
      ui.setToggle('auto', false);
    },
    onTime: (h) => {
      state.hour = h;
      state.targetHour = null;
      state.auto = false;
      ui.setToggle('auto', false);
    },
    onToggle: async (name) => toggle(name),
    onMode: (mode) => {
      if (mode === director.mode) mode = 'orbit';
      if (mode === 'orbit') director.home();
      else {
        director.setMode(mode);
        ui.hideCard();
        if (mode === 'ride') ui.toast('Riding the <b lang="zh">古城小白</b>, the old town’s little white bus. Drag to get off.');
        if (mode === 'egret') ui.toast('Flying with an egret over the river. Drag to let it go.');
      }
    },
    onLandmark: (l) => {
      director.setMode('orbit');
      director.fly(l.view[0], l.view[1]);
      ui.showCard(l);
    },
    onHome: () => {
      ui.hideCard();
      director.home();
    },
  });
  director.onMode = (m) => ui.setMode(m);

  async function toggle(name) {
    switch (name) {
      case 'sound':
        return sound.toggle();
      case 'labels':
        return (ui.labelsOn = !ui.labelsOn);
      case 'tilt':
        return (state.tilt = !state.tilt);
      case 'auto':
        state.targetHour = null;
        return (state.auto = !state.auto);
      case 'weather': {
        const next = { clear: 'mist', mist: 'rain', rain: 'clear' }[state.weather];
        state.weather = next;
        return next;
      }
      case 'festival': {
        setFestival(!state.festival);
        return state.festival;
      }
      default:
        return false;
    }
  }
  function setFestival(on) {
    state.festival = on;
    boats.setFestival(on);
    ui.setToggle('festival', on);
    if (on) {
      if (state.hour > 6 && state.hour < 18.8) state.targetHour = 19.6;
      sound.gong();
      ui.discover('festival');
      ui.toast('<b lang="zh">元宵节</b> Lantern Festival: fireworks, sky lanterns and dragon boats on the Jin River!', 4800);
    }
  }
  if (params.get('festival')) setFestival(true);
  ui.setToggle('weather', state.weather);
  ui.setToggle('tilt', state.tilt);
  ui.setToggle('labels', true);
  if (params.get('labels') === '0') ui.setToggle('labels', (ui.labelsOn = false));

  /* ------------------------------------------------------------- clicking */
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let down = null;
  let speaker = null;
  const speakerPos = new THREE.Vector3();
  canvas.addEventListener('pointerdown', (e) => (down = { x: e.clientX, y: e.clientY, t: performance.now() }));
  canvas.addEventListener('pointerup', (e) => {
    if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6 || performance.now() - down.t > 500 || e.button !== 0) return;
    ndc.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    click();
  });
  const hitSphere = (x, y, z, r) => {
    const s = new THREE.Sphere(new THREE.Vector3(x, y, z), r);
    return ray.ray.intersectSphere(s, new THREE.Vector3())?.distanceTo(ray.ray.origin) ?? Infinity;
  };
  function click() {
    const hits = [];
    const add = (d, fn) => d < Infinity && hits.push([d, fn]);
    // people: a generous sphere around each, they are very small
    for (const p of people.people) {
      const d = hitSphere(p.x, (p.cy ?? p.y) + 0.7, p.z, 0.65);
      add(d, () => {
        const r = people.poke(p.i);
        speaker = r.person;
        ui.bubble(r.phrase);
        ui.discover('hello');
        if (p.behavior === 'dance') ui.discover('dance');
        sound.blip(520 + rng() * 400);
      });
    }
    fauna.cats.forEach((c, i) =>
      add(hitSphere(c.g.position.x, c.g.position.y + 0.25, c.g.position.z, 0.8), () => {
        fauna.pokeCat(i);
        sound.meow();
        ui.discover('cat');
        ui.toast('<b lang="zh">喵～</b> The cat was in the middle of something important.');
      }),
    );
    for (const x of [-11.4, -48.6])
      for (let y = 4; y <= 24; y += 4)
        add(hitSphere(x, y, -18.5, 4.2 - y * 0.08), () => {
          sound.bell(x < -30 ? 0.9 : 1);
          fauna.scatter();
          ui.discover('bells');
          ui.toast('<b lang="zh">风铎</b> The eave bells ring, and the pigeons take off.' + (sound.on ? '' : ' (Turn sound on to hear them.)'));
          for (let i = 0; i < 40; i++) ripples.spawn(x + rng.range(-1, 1), 0.2 + rng() * 0.05, -18.5 + rng.range(-1, 1), rng.range(1, 3));
        });
    const tea = things.userData.tea;
    add(hitSphere(tea.x, -5, tea.z, 14), () => {
      if (dragon.start()) {
        sound.gong();
        ui.discover('dragon');
        ui.toast('<b lang="zh">茶龙</b> The tea steam remembers it used to be a dragon.', 4200);
      }
    });
    add(hitSphere(info.puppets.pos.x, info.puppets.pos.y + 0.5, info.puppets.pos.z, 2.6), () => {
      ui.discover('show');
      sound.gong();
    });
    add(hitSphere(20, 6, 0, 3), () => {
      sound.bell(0.45);
      ui.toast(`<b lang="zh">钟楼</b> The clock tower says ${clockText(state.hour)}.`);
    });
    for (const s of smoke.emitters.entries()) {
      const [i, e] = s;
      if (e.size < 0.8 || e.size > 3) continue;
      add(hitSphere(e.x, e.y - 0.6, e.z, 1.4), () => {
        smoke.boost[i] = 5;
        sound.blip(330);
        ui.toast('A pinch of sandalwood. <b lang="zh">平安</b> — may you be safe.');
      });
    }
    add(hitSphere(mc.x, mc.y, mc.z, 2.6), () => {
      if (state.night > 0.6) ui.discover('lotus');
      else ui.toast('The old mulberry is waiting for nightfall.');
    });
    if (hits.length) {
      hits.sort((a, b) => a[0] - b[0]);
      hits[0][1]();
      return;
    }
    // otherwise: toss a pebble in the river
    const t = (WATER_Y - ray.ray.origin.y) / ray.ray.direction.y;
    if (t > 0) {
      const p = ray.ray.at(t, new THREE.Vector3());
      if (waterSDF(p.x, p.z) < -0.3 && Math.abs(p.x) < 90 && Math.abs(p.z) < 70) {
        for (let i = 0; i < 5; i++) ripples.spawn(p.x + rng.range(-0.4, 0.4), WATER_Y + 0.02, p.z + rng.range(-0.4, 0.4), 0.5 + i * 0.3);
        sound.blip(240);
      }
    }
  }

  /* ----------------------------------------------------------------- intro */
  if (params.has('cam')) {
    const v = params.get('cam').split(',').map(Number);
    camera.position.set(v[0], v[1], v[2]);
    director.controls.target.set(v[3], v[4], v[5]);
  } else if (params.has('view')) {
    const l = info.landmarks.find((q) => q.id === params.get('view'));
    if (l) {
      camera.position.fromArray(l.view[0]);
      director.controls.target.fromArray(l.view[1]);
    }
  } else if (!params.has('nointro')) {
    camera.position.set(-20, 250, 300);
    director.home(4.5);
  } else {
    director.home(0.001);
  }

  /* ------------------------------------------------------------------ loop */
  const dir = new THREE.Vector3();
  const tint = new THREE.Color();
  const white = new THREE.Color('#ffffff');
  const grey = new THREE.Color('#8b94a6');
  const timer = new THREE.Timer();
  timer.connect(document);
  let t = 0;
  let slow = 0;
  let frames = 0;
  const ctx = {
    landmarks: info.landmarks,
    bus: traffic.buses[0],
    egret: fauna.egrets[fauna.egrets.length - 1], // the high flier that circles the whole city
    onStop: (l) => ui.showCard(l),
  };

  // if frames stay slow, give up a little fidelity at a time
  function degrade() {
    if (pixelRatio > 1) pixelRatio = Math.max(1, pixelRatio - 0.3);
    else if (!water.userData.cheap) water.userData.setCheap();
    else if (shadowEvery < 6) shadowEvery = 6;
    else if (pixelRatio > 0.75) pixelRatio = 0.75;
    else return;
    resize();
  }

  function tick(now) {
    if (++frameNo % shadowEvery === 0) renderer.shadowMap.needsUpdate = true;
    timer.update(now);
    const raw = timer.getDelta();
    const dt = Math.min(0.05, raw);
    t += dt;
    U.uTime.value = t;

    // ---- time of day & weather
    if (state.targetHour !== null) {
      let d = state.targetHour - state.hour;
      if (d < -0.02) d += 24;
      const stepH = Math.min(d, dt * Math.max(1.2, d * 1.4));
      state.hour = (state.hour + stepH) % 24;
      if (d < 0.02) {
        state.hour = state.targetHour % 24;
        state.targetHour = null;
      }
    } else if (state.auto) state.hour = (state.hour + dt / 5) % 24;
    state.mist = clamp(state.mist + (state.weather === 'mist' ? dt : -dt) * 0.6, 0, 1);
    state.rain = clamp(state.rain + (state.weather === 'rain' ? dt : -dt) * 0.6, 0, 1);

    const s = sampleTime(state.hour);
    const night = (state.night = s.night);
    const overcast = Math.max(state.rain, state.mist * 0.45);
    const light = 1 - night;
    U.uNight.value = Math.min(1, night + state.rain * 0.18);
    U.uCloud.value = 0.3 * (1 - overcast);
    U.uWet.value = state.rain;
    U.uWind.value = 1 + state.rain * 1.2;

    lightDirection(state.hour, dir);
    sun.position.copy(dir).multiplyScalar(260);
    // fade through zero while the key light swaps from sun to moon
    const h = state.hour;
    const swap = smooth(0, 0.45, Math.min(Math.abs(h - 5.6), Math.abs(h - 19.1)));
    sun.color.copy(s.sunColor).lerp(white, state.mist * 0.3);
    sun.intensity = s.sunInt * swap * (1 - overcast * 0.68);
    hemi.color.copy(s.hemiSky).lerp(grey, overcast * 0.6);
    hemi.groundColor.copy(s.hemiGround);
    hemi.intensity = s.hemiInt * (1 + overcast * 0.35);
    fill.intensity = 0.18 + night * 0.22;

    const fogColor = s.fog.clone().lerp(grey.clone().multiplyScalar(lerp(1, 0.18, night)), overcast * 0.75);
    scene.fog.color.copy(fogColor);
    const camDist = camera.position.distanceTo(director.controls.target);
    const clearNear = camDist + 130, clearFar = camDist + 760;
    scene.fog.near = lerp(lerp(clearNear, camDist * 0.5, state.mist), camDist * 0.75, state.rain);
    scene.fog.far = lerp(lerp(clearFar, camDist + 150, state.mist), camDist + 330, state.rain);

    sky.mesh.position.copy(camera.position);
    sky.u.uTop.value.copy(s.top).lerp(grey.clone().multiplyScalar(lerp(0.8, 0.1, night)), overcast * 0.8);
    sky.u.uHor.value.copy(s.horizon).lerp(fogColor, overcast * 0.85);
    sky.u.uSunDir.value.copy(dir);
    sky.u.uSunCol.value.copy(s.sunColor).multiplyScalar(1 - overcast * 0.85);
    sky.u.uNight.value = night * (1 - overcast);
    sky.u.uTime.value = t;
    sky.u.uCloudy.value = 0.55 + state.rain * 0.4;

    const wu = water.material.uniforms;
    wu.uSunDir.value.copy(dir);
    wu.uSunColor.value.copy(s.sunColor).multiplyScalar(swap * (night > 0.5 ? 0.45 : 1));
    wu.uDeep.value.set('#12505e').lerp(new THREE.Color('#07172a'), night);
    wu.uShallow.value.set('#3f9488').lerp(new THREE.Color('#163048'), night);
    wu.uRain.value = state.rain;
    wu.uSky.value.copy(sky.u.uTop.value).lerp(sky.u.uHor.value, 0.2).multiplyScalar(0.6); // stands in for the reflection on slow machines
    sides.userData.glass.color.set('#3d93a3').lerp(new THREE.Color('#10303e'), night);

    clouds.mat.uniforms.uColor.value.copy(s.sunColor).lerp(white, 0.55).multiplyScalar(lerp(1.05, 0.22, night)).lerp(grey, overcast * 0.5);
    clouds.mat.uniforms.uShade.value.copy(s.hemiSky).multiplyScalar(lerp(0.85, 0.22, night)).lerp(grey, overcast * 0.6);
    clouds.mat.uniforms.uSun.value.copy(dir);
    clouds.mat.uniforms.uOpacity.value = 0.5 + state.mist * 0.2 + state.rain * 0.3;

    info.clock.hands.forEach((c) => {
      c.h.rotation.z = -((state.hour % 12) / 12) * Math.PI * 2;
      c.m.rotation.z = -(state.hour % 1) * Math.PI * 2;
    });
    info.clock.material.emissiveIntensity = night * 0.8;

    // ---- life
    traffic.update(t, dt, night);
    boats.update(t, dt, ripples);
    people.update(t, dt, camera.position);
    for (const p of people.flashes) {
      const h2 = p.scale;
      flashes.fire(p.x + Math.sin(p.heading) * 0.42 * h2, p.cy + 0.98 * h2, p.z + Math.cos(p.heading) * 0.42 * h2);
    }
    fauna.update(t, dt, night, ripples, U.uWind.value);
    puppets.update(t);
    smoke.update(t, dt, light);
    petals.update(t, dt, U.uWind.value);
    clouds.update(t, dt);
    rain.update(t, dt, state.weather === 'rain', ripples);
    ripples.update(dt, light);
    fireflies.update(t, night * (1 - state.rain));
    fireworks.update(t, dt, state.festival);
    lanternsSky.update(t, dt, state.festival);
    flashes.update(dt);
    dragon.update(t, dt, light);

    const open = smooth(0.55, 0.95, night);
    bloom.visible = open > 0.01;
    bloom.scale.setScalar(0.2 + 0.8 * open);
    motes.mesh.visible = open > 0.3;
    if (motes.mesh.visible) {
      for (let i = 0; i < 70; i++) {
        const u = (t * 0.07 + i * 0.137) % 1;
        const a = i * 2.4 + t * 0.2;
        const r = 1.2 + (i % 7) * 0.4;
        motes.set(i, mc.x + Math.cos(a) * r, mc.y - 2 + u * 5, mc.z + Math.sin(a) * r, 0.22, 2.4, 2.2, 2.0, Math.sin(u * Math.PI) * open);
      }
      motes.commit();
    }

    sound.night = night;
    sound.rain = state.rain;

    director.update(dt, t, ctx);

    // ---- discoveries you stumble upon
    const tg = director.controls.target;
    if (camDist < 45) {
      if (Math.hypot(tg.x - info.puppets.pos.x, tg.z - info.puppets.pos.z) < 8) ui.discover('show');
      if (Math.hypot(tg.x + 9.4, tg.z - 26) < 8) ui.discover('dance');
    }
    if (night > 0.75 && camDist < 70 && Math.hypot(tg.x - mc.x, tg.z - mc.z) < 14) ui.discover('lotus');

    ui.setTime(state.hour);
    if (speaker && speaker.wave <= 0) speaker = null;
    ui.update(camera, speaker ? people.headPos(speaker, speakerPos) : null);

    tint.setRGB(1, 1, 1).lerp(new THREE.Color(0.9, 0.95, 1.08), night * 0.5 + overcast * 0.4);
    const close = smooth(20, 150, camDist);
    post.render(scene, camera, {
      focus: director.mode === 'orbit' || director.mode === 'tour' ? camDist : camera.position.distanceTo(tg),
      tilt: state.tilt ? (director.mode === 'ride' || director.mode === 'egret' ? 0.35 : 0.35 + 0.65 * close) : 0,
      bloom: lerp(0.28, 0.75, night) + state.rain * 0.1,
      exposure: s.exposure,
      saturation: s.saturation - overcast * 0.22,
      time: t,
      tint,
    });

    // ---- keep it smooth on modest machines
    frames++;
    if (frames > 60 && raw < 0.5) {
      slow = slow * 0.98 + (raw > 0.034 ? 0.02 : 0);
      if (slow > 0.7 && !params.has('hq')) {
        degrade();
        slow = 0;
        frames = 0;
      }
    }
    if (frames === 3) {
      loading.classList.add('done');
      document.body.classList.add('ready');
      window.__ready = true;
    }
    renderer.info.autoReset = false;
    window.__stats = { calls: renderer.info.render.calls, triangles: renderer.info.render.triangles };
    renderer.info.reset();
  }

  window.__city = { scene, camera, director, state, renderer, info, people, traffic, boats, fauna, dragon, setFestival, toggle, ui };
  renderer.setAnimationLoop(tick);
}

boot().catch((err) => {
  console.error(err);
  const el = document.getElementById('loading');
  el.classList.remove('done');
  el.querySelector('em').textContent = 'The city could not be built: ' + err.message;
});
