import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import './ui/style.css';
import { Builder } from './core/builder.js';
import { shared, staticMat, groundMat, glassMat, lampMat } from './core/materials.js';
import { SignAtlas } from './core/textures.js';
import { clamp, smooth, makeRand } from './core/util.js';
import { reserve, heightAt } from './world/layout.js';
import { buildTerrain, buildSkirt, buildTable } from './world/terrain.js';
import { buildTown } from './world/town.js';
import { buildNature } from './world/nature.js';
import { Water, buildCreek } from './world/water.js';
import { People } from './life/people.js';
import { Traffic, Aircraft, Vessels, Tram } from './life/vehicles.js';
import { Wildlife } from './life/wildlife.js';
import { LumberjackShow, Flags, RainGauge } from './life/props.js';
import { Effects } from './fx/effects.js';
import { Atmosphere } from './fx/atmosphere.js';
import { Post } from './fx/post.js';
import { UI, VIEWS } from './ui/ui.js';
import { Soundscape } from './ui/audio.js';

const params = new URLSearchParams(location.search);
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));

class App {
  async init() {
    const canvas = document.querySelector('#scene');
    const renderer = (this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.NeutralToneMapping;
    this.pixelRatio = Math.min(window.devicePixelRatio || 1, 1.75);

    const scene = (this.scene = new THREE.Scene());
    const camera = (this.camera = new THREE.PerspectiveCamera(34, 1, 1, 2600));
    const controls = (this.controls = new OrbitControls(camera, canvas));
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.minDistance = 9;
    controls.maxDistance = 460;
    controls.maxPolarAngle = Math.PI * 0.53;
    controls.screenSpacePanning = false;
    controls.zoomToCursor = true;
    controls.autoRotateSpeed = 0.35;
    await nextFrame();

    /* ---------- the static world ---------- */
    const ctx = {
      solid: new Builder(), glass: new Builder(1), lamp: new Builder(1), ground: new Builder(),
      signs: new SignAtlas(2048),
      rand: makeRand(1903),
      chimneys: [], pools: [], seats: [], sitters: [], extraTrees: [],
    };
    ctx.push = (x, y, z, ry, s) => {
      for (const b of [ctx.solid, ctx.glass, ctx.lamp]) b.push(x, y, z, ry, s);
    };
    ctx.pop = () => {
      for (const b of [ctx.solid, ctx.glass, ctx.lamp]) b.pop();
    };
    buildTown(ctx);
    reserve(-23, -54, 7, 6); // a clearing somebody keeps to themselves
    reserve(50, -36, 17, 23); // keep the view to the falls open
    ctx.extraTrees.push([-24.6, heightAt(-24.6, -53.6), -53.6, 1.15], [-28, heightAt(-28, -55), -55, 1.0]);

    this.signMesh = ctx.signs.build();
    scene.add(
      ctx.solid.mesh(staticMat),
      ctx.ground.mesh(groundMat),
      ctx.glass.mesh(glassMat, false, true),
      ctx.lamp.mesh(lampMat, false, false),
      this.signMesh,
      buildTerrain(),
      buildSkirt(),
    );
    const table = buildTable();
    scene.add(table, buildNature(ctx));
    this.creek = buildCreek();
    scene.add(this.creek);
    await nextFrame();

    /* ---------- the living parts ---------- */
    this.water = new Water(renderer, scene);
    this.effects = new Effects(ctx, table.userData.mug);
    this.people = new People(ctx, this.effects);
    this.traffic = new Traffic(this.people);
    this.aircraft = new Aircraft();
    this.vessels = new Vessels();
    this.tram = new Tram(ctx.tram);
    this.wildlife = new Wildlife(this.effects);
    this.show = new LumberjackShow(ctx.arena, this.effects);
    this.flags = new Flags();
    this.gauge = new RainGauge(ctx.gauge);
    scene.add(this.effects.group, this.people.group, this.traffic.group, this.aircraft.group, this.vessels.group,
      this.tram.group, this.wildlife.group, this.show.group, this.flags.group, this.gauge.group);
    this.atmosphere = new Atmosphere(scene, renderer);
    // open on the city's best trick: golden light just after a shower
    this.atmosphere.sinceRain = 0;
    this.effects.puddleUniforms.uWet.value = 1;
    this.water.hidden.push(this.wildlife.underwater, this.atmosphere.rainbowMesh, ...this.effects.notReflected);

    this.post = new Post(renderer, scene, camera);
    this.sound = new Soundscape();
    this.showLabels = false;
    this.dayCycle = false;
    this.touring = false;
    this.riding = null;
    this.flight = null;
    this.currentView = 'overview';
    this.paused = false;
    this.time = 0;
    this.ui = new UI(this);
    this.setupHunt();
    this.setupInput(canvas);

    this.resize();
    addEventListener('resize', () => this.resize());
    const hour = Number(params.get('hour'));
    if (params.has('hour') && Number.isFinite(hour)) this.atmosphere.hour = clamp(hour, 0, 23.99);
    if (params.get('weather')) this.setWeather(params.get('weather'));
    this.flyTo(params.get('view') || 'overview', 0);
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!params.has('view') && !params.has('still') && !calm) this.intro();
    this.ui.sync();

    // warm the simulation up so nothing starts frozen in a heap
    for (let i = 0; i < 90; i++) this.step(1 / 15, true);
    this.clockPrev = performance.now();
    renderer.setAnimationLoop((now) => this.frame(now));
    requestAnimationFrame(() => {
      const l = document.querySelector('#loading');
      l.classList.add('done');
      setTimeout(() => l.remove(), 1000);
    });
  }

  /* ---------- camera ---------- */
  viewFor(id) {
    const v = VIEWS.find((x) => x.id === id) ?? VIEWS[0];
    const target = new THREE.Vector3(...v.target);
    const pos = new THREE.Vector3(...v.pos);
    // step back on tall screens so the whole subject still fits
    const aspect = innerWidth / innerHeight;
    if (aspect < 1.5) pos.sub(target).multiplyScalar(Math.min(2.6, Math.pow(1.5 / aspect, v.id === 'overview' ? 0.85 : 0.5))).add(target);
    return { v, pos, target };
  }

  flyTo(id, seconds = 2.1) {
    const { v, pos, target } = this.viewFor(id);
    this.riding = null;
    this.currentView = v.id;
    this.controls.autoRotate = false;
    if (seconds === 0) {
      this.camera.position.copy(pos);
      this.controls.target.copy(target);
      this.flight = null;
      this.controls.update();
    } else {
      this.flight = { t: 0, dur: seconds, p0: this.camera.position.clone(), t0: this.controls.target.clone(), p1: pos, t1: target };
    }
    this.ui?.sync();
  }

  intro() {
    const { pos, target } = this.viewFor('overview');
    this.camera.position.set(-150, 230, 300);
    this.controls.target.set(0, 0, -10);
    this.flight = { t: -0.3, dur: 5, p0: this.camera.position.clone(), t0: this.controls.target.clone(), p1: pos, t1: target };
  }

  ride(id) {
    this.riding = this.riding === id ? null : id;
    this.flight = null;
    this.touring = false;
    this.currentView = null;
    if (!this.riding) this.flyTo('overview');
    this.ui.sync();
  }

  updateCamera(dt) {
    const { camera, controls } = this;
    if (this.riding) {
      const obj = this.riding === 'plane' ? this.aircraft.flights[0].obj : this.traffic.cars.find((c) => c.name === 'bus').obj;
      const fwd = new THREE.Vector3(0, 0, 1).applyQuaternion(obj.quaternion);
      fwd.y *= 0.3;
      fwd.normalize();
      const back = this.riding === 'plane' ? 17 : 11, up = this.riding === 'plane' ? 6 : 6.5;
      const want = obj.position.clone().addScaledVector(fwd, -back).add(new THREE.Vector3(0, up, 0));
      if (this.riding === 'plane') want.y = Math.max(want.y, heightAt(clamp(want.x, -109, 109), clamp(want.z, -89, 89)) + 7);
      else {
        // duck into the tunnel behind the bus instead of burrowing through the rock
        const inTunnel = (p) => p.x > -84 && p.x < -56 && Math.abs(p.z - 13.5) < 4;
        if (inTunnel(obj.position) || inTunnel(want)) {
          want.copy(obj.position).addScaledVector(fwd, -7).setY(5.6);
        }
      }
      const k = 1 - Math.exp(-dt * 3);
      camera.position.lerp(want, k);
      controls.target.lerp(obj.position.clone().addScaledVector(fwd, 3).add(new THREE.Vector3(0, 1.2, 0)), 1 - Math.exp(-dt * 8));
      camera.lookAt(controls.target);
      return;
    }
    if (this.flight) {
      const f = this.flight;
      f.t += dt;
      const k = smooth(0, 1, clamp(f.t / f.dur));
      camera.position.lerpVectors(f.p0, f.p1, k);
      // arc a little so we don't skim through rooftops
      camera.position.y += Math.sin(k * Math.PI) * Math.min(26, f.p0.distanceTo(f.p1) * 0.14);
      controls.target.lerpVectors(f.t0, f.t1, k);
      if (f.t >= f.dur) this.flight = null;
    }
    controls.update(dt);
    const t = controls.target;
    t.x = clamp(t.x, -130, 130);
    t.y = clamp(t.y, -14, 45);
    t.z = clamp(t.z, -100, 110);
    // never sink into the terrain
    const p = camera.position;
    if (Math.abs(p.x) < 110 && Math.abs(p.z) < 90) {
      const floor = Math.max(heightAt(p.x, p.z), 0) + 2.5;
      if (p.y < floor) p.y = floor;
    } else if (p.y < -18) p.y = -18;
    camera.lookAt(t);
  }

  /* ---------- modes ---------- */
  setWeather(w) {
    if (!['clear', 'drizzle', 'downpour'].includes(w)) return;
    this.atmosphere.setWeather(w);
    this.ui.sync();
  }
  setMood(hour) {
    this.setDayCycle(false);
    this.atmosphere.hour = hour;
  }
  setDayCycle(v) {
    this.dayCycle = v;
    this.ui?.sync();
  }
  setTour(v) {
    this.touring = v;
    this.tourT = 0;
    this.tourI = 0;
    if (!v) this.controls.autoRotate = false;
    this.ui?.sync();
  }
  updateTour(dt) {
    this.tourT -= dt;
    if (this.tourT > 0) return;
    const stops = [
      ['creek', 19.4, 'clear'], ['arch', 12.8, 'drizzle'], ['falls', 12.8, 'clear'], ['harbor', 19.6, 'clear'],
      ['cruise', 21.2, 'clear'], ['tunnel', 6.6, 'clear'], ['east', 12.8, 'clear'], ['below', 12.8, 'clear'], ['overview', 23.4, 'clear'],
    ];
    const [view, hour, weather] = stops[this.tourI++ % stops.length];
    this.atmosphere.hour = hour;
    this.atmosphere.setWeather(weather);
    this.flyTo(view, 3);
    this.controls.autoRotate = view !== 'below';
    this.tourT = 11;
    this.ui.sync();
  }

  snapshot() {
    this.render();
    this.renderer.domElement.toBlob((blob) => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'ketchikan-miniature.png';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    });
  }

  /* ---------- the field journal ---------- */
  setupHunt() {
    const w = this.wildlife;
    const at = (obj, dy = 0) => () => obj.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, dy, 0));
    const fixed = (x, y, z) => () => new THREE.Vector3(x, y, z);
    this.items = [
      { id: 'bear', name: 'A black bear fishing', hint: 'Where the creek comes tumbling down.', fact: 'Southeast Alaska’s black bears fatten up on the summer salmon run.', pos: at(w.targets.bear, 1.2), r: 2.4, view: 'falls' },
      { id: 'whale', name: 'A breaching humpback', hint: 'Watch the channel. Look for the blow first.', fact: 'Humpbacks spend the summer feeding in the Inside Passage.', pos: at(w.targets.whale), r: 6, visible: () => w.whale.visible, view: 'overview' },
      { id: 'eagle', name: 'A bald eagle', hint: 'Circling high, or perched on a light.', fact: 'In Ketchikan bald eagles are about as common as pigeons elsewhere.', pos: at(w.targets.eagle), others: [...w.eagles, ...w.perched.map((o) => ({ o }))].map((e) => e.o), r: 2.6, view: 'harbor' },
      { id: 'gauge', name: 'The rain gauge', hint: 'Keeps score of the “liquid sunshine”.', fact: 'Ketchikan averages around 12 feet of precipitation a year. The gauge climbs when it pours.', pos: fixed(-10.6, 6, 19), r: 2.6, view: 'arch' },
      { id: 'fiddle', name: 'The street fiddler', hint: 'Follow the applause near the arch.', fact: 'Turn Sound on and lean in to hear the reel.', pos: fixed(-14.6, 3.2, 17.2), r: 1.3, view: 'arch' },
      { id: 'logs', name: 'Log-rolling lumberjacks', hint: 'Out east, on a very wet stage.', fact: 'Sooner or later one of them goes in the drink.', pos: fixed(76, 4, -7), r: 3.6, view: 'east' },
      { id: 'duck', name: 'A runaway rubber duck', hint: 'Adrift among the fishing boats.', fact: 'Nobody has claimed it. The harbormaster has stopped asking.', pos: at(w.targets.duck, 0.4), r: 1.3, view: 'harbor' },
      { id: 'octopus', name: 'A giant Pacific octopus', hint: 'Peek through the side of the block, under the channel.', fact: 'The largest octopus species lives in these cold waters.', pos: at(w.targets.octopus, 0.8), r: 3.2, view: 'below' },
      { id: 'crab', name: 'A king crab', hint: 'Scuttling along the bottom of the sea.', fact: 'Alaskan king crabs can measure well over a metre leg to leg.', pos: at(w.targets.crab, 1), others: w.crabs.map((c) => c.o), r: 2.6, view: 'below' },
      { id: 'squatch', name: '…something in the woods', hint: 'Between the spruces above town. Bolder at dusk.', fact: 'You saw nothing. Neither did we.', pos: at(w.targets.sasquatch, 2), r: 2.2, view: 'overview' },
    ];
    this.found = 0;
    this.ui.buildJournal(this.items, (it) => {
      if (it.done) this.flyTo(it.view);
      else this.ui.toast(it.name, it.hint);
    });
  }

  discover(it) {
    if (it.done) {
      this.ui.toast(it.name, it.fact);
      return;
    }
    it.done = true;
    this.found++;
    this.ui.markFound(it, this.found, this.items.length);
    this.sound.chime();
    const p = it.pos();
    for (let i = 0; i < 40; i++) {
      const a = (i / 40) * Math.PI * 2;
      this.effects.sparks.emit(p.x, p.y + 0.5, p.z, Math.cos(a) * 4, 2 + Math.random() * 3, Math.sin(a) * 4,
        { life: 1.1, size: 0.7, color: i % 2 ? '#ffd56b' : '#ff8f70', gravity: 6, drag: 1 });
    }
    if (this.found === this.items.length) {
      this.atmosphere.hour = 23.2;
      this.atmosphere.setWeather('clear');
      this.setDayCycle(false);
      this.flyTo('overview', 3);
      this.effects.celebrate(22);
      this.ui.toast('You know this town now', 'Fireworks over Tongass Narrows — just like the Fourth of July.', 9);
      this.ui.sync();
    } else {
      this.ui.toast(it.name, it.fact);
    }
  }

  pick(clientX, clientY) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    const ndc = new THREE.Vector2(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
    const ray = (this.raycaster ??= new THREE.Raycaster());
    ray.setFromCamera(ndc, this.camera);
    const { origin, direction } = ray.ray;
    // forgiving on small screens: tolerance grows with distance
    const tol = (2 * Math.tan((this.camera.fov * Math.PI) / 360) * 11) / rect.height;
    let best = null, bestScore = 1;
    const test = (p, r) => {
      const along = p.clone().sub(origin).dot(direction);
      if (along < 0) return Infinity;
      return ray.ray.distanceToPoint(p) / (r + along * tol);
    };
    for (const it of this.items) {
      if (it.visible && !it.visible()) continue;
      const spots = it.others ? it.others.map((o) => o.getWorldPosition(new THREE.Vector3())) : [it.pos()];
      for (const p of spots) {
        const s = test(p, it.r);
        if (s < bestScore) {
          best = it;
          bestScore = s;
        }
      }
    }
    if (best) return this.discover(best);

    // hail a floatplane or the bus and hop aboard
    const bus = this.traffic.cars.find((c) => c.name === 'bus').obj;
    for (const f of this.aircraft.flights) {
      if (test(f.obj.position.clone().setY(f.obj.position.y + 1.2), 3.2) < 1) return this.ride('plane');
    }
    if (test(bus.position.clone().setY(bus.position.y + 1.2), 2.4) < 1) return this.ride('bus');

    // the ship answers when hailed
    if (ray.ray.intersectsBox(new THREE.Box3(new THREE.Vector3(-102, 0, 32), new THREE.Vector3(-58, 15, 42)))) {
      this.sound.horn();
      this.ui.toast('HOOOONK', this.sound.on ? 'The Northern Aurora says hello.' : 'Turn Sound on to hear the Northern Aurora’s horn.', 3);
      for (let i = 0; i < 30; i++) {
        this.effects.smoke.emit(-89 + Math.random() * 2, 14.5, 37 + Math.random() * 2, -1 + Math.random(), 3 + Math.random() * 2, 0,
          { life: 3, size: 1.4, color: '#dfe3e6', gravity: 0, grow: 1.2, alpha: 0.6 });
      }
      return;
    }
    // otherwise, skip a stone
    if (direction.y < -0.02) {
      const k = -origin.y / direction.y;
      const p = origin.clone().addScaledVector(direction, k);
      if (k > 0 && Math.abs(p.x) < 110 && p.z < 90 && p.z > -10 && heightAt(p.x, p.z) < -0.4) {
        this.effects.splash(p.x, 0.2, p.z, 0.9, 24);
        // a stone in the right place brings up the whale
        const [wx, wz] = this.wildlife.whaleSpots[this.wildlife.whaleSpot];
        if (Math.hypot(p.x - wx, p.z - wz) < 16) this.wildlife.breach();
        for (let i = 0; i < 14; i++) this.effects.wakes.add(p.x + Math.cos(i * 0.45) * 0.8, p.z + Math.sin(i * 0.45) * 0.8, 0.9);
        this.sound.plop();
      }
    }
  }

  /** Double-click: lean in toward whatever is under the pointer. */
  focusAt(clientX, clientY) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    const ndc = new THREE.Vector2(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
    const ray = (this.raycaster ??= new THREE.Raycaster());
    ray.setFromCamera(ndc, this.camera);
    const { origin, direction } = ray.ray;
    const p = new THREE.Vector3();
    for (let d = 1; d < 900; d += 0.8) {
      p.copy(origin).addScaledVector(direction, d);
      if (Math.abs(p.x) > 110 || Math.abs(p.z) > 90) continue;
      if (p.y <= Math.max(heightAt(p.x, p.z), 0) + 0.3) {
        const offset = this.camera.position.clone().sub(this.controls.target);
        offset.setLength(clamp(offset.length() * 0.5, 22, 110));
        this.riding = null;
        this.currentView = null;
        this.flight = { t: 0, dur: 1.2, p0: this.camera.position.clone(), t0: this.controls.target.clone(), p1: p.clone().add(offset), t1: p.clone() };
        this.ui.sync();
        return;
      }
    }
  }

  setupInput(canvas) {
    let down = null;
    canvas.addEventListener('pointerdown', (e) => {
      down = { x: e.clientX, y: e.clientY, t: performance.now() };
    });
    canvas.addEventListener('pointerup', (e) => {
      if (down && e.button === 0 && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 6 && performance.now() - down.t < 600) {
        this.pick(e.clientX, e.clientY);
      }
      down = null;
    });
    canvas.addEventListener('dblclick', (e) => this.focusAt(e.clientX, e.clientY));
    // any hands-on camera move takes over from tours and rides
    this.controls.addEventListener('start', () => {
      this.flight = null;
      if (this.riding || this.touring) {
        this.riding = null;
        this.setTour(false);
      }
      this.currentView = null;
      this.ui.sync();
    });
    canvas.addEventListener('wheel', () => {
      this.flight = null;
    }, { passive: true });
    addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.target.tagName === 'INPUT') return;
      const k = e.key.toLowerCase();
      const n = Number(k);
      if (n >= 1 && n <= VIEWS.length) {
        this.setTour(false);
        this.flyTo(VIEWS[n - 1].id);
      } else if (k === 'r') {
        const order = ['clear', 'drizzle', 'downpour'];
        this.setWeather(order[(order.indexOf(this.atmosphere.weather) + 1) % 3]);
      } else if (k === 'n') {
        const moods = [6.6, 12.8, 19.4, 21.2, 23.4];
        this.setMood(moods[(moods.findIndex((h) => Math.abs(h - this.atmosphere.hour) < 0.7) + 1) % moods.length]);
      } else if (k === 'f') this.ride('plane');
      else if (k === 't') this.post.tilt = !this.post.tilt;
      else if (k === 'l') this.showLabels = !this.showLabels;
      else if (k === 'h') this.ui.setBare(!this.ui.bare);
      else if (k === ' ' && e.target.tagName !== 'BUTTON') {
        this.paused = !this.paused;
        e.preventDefault();
      } else return;
      this.ui.sync();
    });
    canvas.addEventListener('webglcontextlost', (e) => e.preventDefault());
  }

  resize() {
    const w = innerWidth, h = innerHeight;
    this.renderer.setPixelRatio(this.pixelRatio);
    this.renderer.setSize(w, h);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.post.setSize(w, h, this.pixelRatio);
    this.water.setSize(w * this.pixelRatio, h * this.pixelRatio);
    this.effects.setViewport(h * this.pixelRatio, this.camera.fov);
  }

  /* ---------- the loop ---------- */
  step(dt, warm = false) {
    this.time += dt;
    const t = this.time;
    shared.uTime.value = t;
    if (this.dayCycle) this.atmosphere.hour = (this.atmosphere.hour + dt * (24 / 150)) % 24;
    const env = this.atmosphere.update(dt, this.water, this.creek.userData.tint);
    this.people.update(t, dt, env);
    this.traffic.update(t, dt);
    this.aircraft.update(t, dt, this.effects);
    this.vessels.update(t, dt, this.effects);
    this.tram.update(t, dt);
    this.wildlife.update(t, dt, env);
    this.show.update(t, dt);
    this.flags.update(t, env.wind);
    this.gauge.update(dt, env.rain);
    this.creek.userData.update(dt, env.light);
    this.effects.update(t, dt, env);
    this.signMesh.material.emissiveIntensity = env.glow * 0.34;
    if (!warm) this.sound.update(dt, env, this.loudness());
    this.env = env;
  }

  loudness() {
    const cam = this.camera.position;
    const plane = this.aircraft.flights.reduce((best, f) => {
      const v = clamp(1 - cam.distanceTo(f.pos) / 110) * clamp(f.rpm / 20);
      return v > best.v ? { v, rpm: f.rpm } : best;
    }, { v: 0, rpm: 0 });
    const f = this.people.fiddler;
    const fiddler = clamp(1 - (cam.distanceTo(this.tmpF ?? (this.tmpF = new THREE.Vector3(f.x, f.y, f.z))) - 14) / 70);
    return { plane: plane.v, rpm: plane.rpm, fiddler };
  }

  frame(now) {
    const dt = Math.min(0.05, Math.max(0, (now - this.clockPrev) / 1000));
    this.clockPrev = now;
    if (!this.paused) {
      if (this.touring) this.updateTour(dt);
      this.step(dt);
    }
    this.updateCamera(dt);
    this.ui.update(this.camera, innerWidth, innerHeight);
    this.render();
    this.adapt(dt);
    this.frames = (this.frames ?? 0) + 1;
  }

  render() {
    const { camera, controls } = this;
    camera.updateMatrixWorld();
    this.water.renderReflection(camera);
    const f = (this.focusTmp ??= new THREE.Vector3()).copy(controls.target).project(camera);
    const dist = camera.position.distanceTo(controls.target);
    const zoom = this.currentView === 'below' ? 0.25 : clamp(dist / 130, 0.45, 1);
    this.post.render(this.env, clamp(f.y * 0.5 + 0.5, 0.25, 0.75), zoom);
  }

  /** Shed the expensive extras on slower machines. */
  adapt(dt) {
    if (params.get('quality') === 'high' || document.hidden) return;
    this.perf ??= { t: 0, n: 0, level: 0, wait: 6 };
    const p = this.perf;
    if (p.wait > 0) {
      p.wait -= dt;
      return;
    }
    p.t += dt;
    p.n++;
    if (p.t < 3) return;
    const fps = p.n / p.t;
    p.t = p.n = 0;
    if (fps < 34 && p.level < 3) {
      p.level++;
      if (p.level === 1) this.pixelRatio = Math.min(this.pixelRatio, 1.1);
      if (p.level === 2) {
        this.atmosphere.sun.shadow.mapSize.set(2048, 2048);
        this.atmosphere.sun.shadow.map?.dispose();
        this.atmosphere.sun.shadow.map = null;
        this.pixelRatio = 1;
      }
      if (p.level === 3) {
        this.water.enabled = false;
        this.water.uniforms.uReflect.value = 0;
      }
      this.resize();
      p.wait = 2;
    }
  }
}

const app = new App();
window.miniature = app;
app.init().catch((err) => {
  console.error(err);
  const l = document.querySelector('#loading');
  if (l) l.innerHTML = '<div class="error"><p class="big">The miniature could not be set up</p><p></p></div>';
  const p = l?.querySelector('p:last-child');
  if (p) p.textContent = `This experience needs a browser with WebGL 2. (${err.message})`;
});
