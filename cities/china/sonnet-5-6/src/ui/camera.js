// Camera director: free orbit, smooth flights to landmarks, a guided tour and ride-alongs.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { smooth, clamp } from '../util/rng.js';
import { HW, HD } from '../world/layout.js';

export const HOME = { pos: [-88, 116, 176], target: [0, -7, 1] };

export class Director {
  constructor(camera, dom) {
    this.camera = camera;
    const c = (this.controls = new OrbitControls(camera, dom));
    c.enableDamping = true;
    c.dampingFactor = 0.07;
    c.minDistance = 6;
    c.maxDistance = 700;
    c.maxPolarAngle = Math.PI * 0.475;
    c.screenSpacePanning = false;
    c.zoomToCursor = true;
    c.rotateSpeed = 0.7;
    c.target.fromArray(HOME.target);
    camera.position.fromArray(HOME.pos);
    this.flight = null;
    this.mode = 'orbit';
    this.onMode = null;
    this.keys = new Set();
    this.idle = 0;
    dom.addEventListener('pointerdown', () => this.userTook());
    dom.addEventListener('wheel', () => this.userTook(), { passive: true });
    window.addEventListener('keydown', (e) => {
      if (e.target instanceof HTMLInputElement) return; // the time slider keeps its own arrow keys
      if (/^(Arrow|Key[WASDQE]$)/.test(e.code) && !e.metaKey && !e.ctrlKey) {
        this.keys.add(e.code);
        this.userTook();
        if (e.code.startsWith('Arrow')) e.preventDefault();
      }
    });
    window.addEventListener('keyup', (e) => this.keys.delete(e.code));
    window.addEventListener('blur', () => this.keys.clear());
  }

  userTook() {
    this.idle = 0;
    if (this.flight) this.flight = null;
    if (this.mode !== 'orbit') this.setMode('orbit');
  }

  setMode(mode, data) {
    this.mode = mode;
    this.data = data;
    this.flight = null;
    this.controls.enabled = true;
    this.tourIndex = -1;
    this.tourWait = 0;
    this.followInit = false;
    this.controls.minDistance = mode === 'ride' || mode === 'egret' ? 0.1 : 6;
    this.onMode?.(mode);
  }

  fly(pos, target, dur = 2.2) {
    this.flight = {
      t: 0,
      dur,
      p0: this.camera.position.clone(),
      t0: this.controls.target.clone(),
      p1: new THREE.Vector3(...pos),
      t1: new THREE.Vector3(...target),
    };
  }

  home(dur = 2) {
    this.setMode('orbit');
    const aspect = this.camera.aspect;
    let pos = HOME.pos;
    if (aspect < 1) {
      // tall (phone) screens: look down more steeply from further off so the whole board fits
      const d = 305 / aspect;
      pos = [-0.3 * d, 0.72 * d, 0.63 * d].map((v, i) => HOME.target[i] + v);
    } else if (aspect < 1.25) pos = HOME.pos.map((v, i) => HOME.target[i] + (v - HOME.target[i]) * (1.25 / aspect));
    this.fly(pos, HOME.target, dur);
  }

  update(dt, t, ctx) {
    const c = this.controls;
    if (this.mode === 'tour') this.tour(dt, ctx);
    if (this.mode === 'ride' || this.mode === 'egret') {
      this.follow(dt, ctx);
      return;
    }
    if (this.flight) {
      const f = this.flight;
      f.t += dt / f.dur;
      const k = smooth(0, 1, f.t);
      this.camera.position.lerpVectors(f.p0, f.p1, k);
      c.target.lerpVectors(f.t0, f.t1, k);
      // rise a little mid-flight so we clear the rooftops
      this.camera.position.y += Math.sin(Math.PI * clamp(f.t, 0, 1)) * Math.min(18, f.p0.distanceTo(f.p1) * 0.12);
      if (f.t >= 1) this.flight = null;
    } else if (this.keys.size) {
      const fwd = new THREE.Vector3().subVectors(c.target, this.camera.position);
      fwd.y = 0;
      fwd.normalize();
      const right = new THREE.Vector3(-fwd.z, 0, fwd.x);
      const speed = dt * this.camera.position.distanceTo(c.target) * 0.55;
      const move = new THREE.Vector3();
      const k = this.keys;
      if (k.has('KeyW') || k.has('ArrowUp')) move.add(fwd);
      if (k.has('KeyS') || k.has('ArrowDown')) move.sub(fwd);
      if (k.has('KeyD') || k.has('ArrowRight')) move.add(right);
      if (k.has('KeyA') || k.has('ArrowLeft')) move.sub(right);
      move.multiplyScalar(speed);
      c.target.add(move);
      this.camera.position.add(move);
      if (k.has('KeyQ') || k.has('KeyE')) {
        const off = this.camera.position.clone().sub(c.target);
        off.applyAxisAngle(new THREE.Vector3(0, 1, 0), (k.has('KeyQ') ? -1 : 1) * dt * 0.9);
        this.camera.position.copy(c.target).add(off);
      }
    }
    // keep the focus point on the board
    c.target.x = clamp(c.target.x, -HW - 40, HW + 40);
    c.target.z = clamp(c.target.z, -HD - 30, HD + 40);
    c.target.y = clamp(c.target.y, -10, 40);
    c.update(dt);
    if (this.camera.position.y < -7) this.camera.position.y = -7;
  }

  tour(dt, ctx) {
    const stops = ctx.landmarks;
    if (!this.flight) {
      this.tourWait -= dt;
      if (this.tourWait <= 0) {
        this.tourIndex = (this.tourIndex + 1) % stops.length;
        const s = stops[this.tourIndex];
        this.fly(s.view[0], s.view[1], 4.2);
        this.tourWait = 6;
        ctx.onStop(s);
      } else {
        // gentle drift around the subject while we linger
        const c = this.controls;
        const off = this.camera.position.clone().sub(c.target);
        off.applyAxisAngle(new THREE.Vector3(0, 1, 0), dt * 0.055);
        this.camera.position.copy(c.target).add(off);
      }
    }
  }

  follow(dt, ctx) {
    const c = this.controls;
    let eye, look;
    if (this.mode === 'ride') {
      const m = ctx.bus.model;
      const s = Math.sin(m.rotation.y), k = Math.cos(m.rotation.y);
      eye = new THREE.Vector3(m.position.x - s * 8, 9.8, m.position.z - k * 8);
      look = new THREE.Vector3(m.position.x + s * 5, 1, m.position.z + k * 5);
    } else {
      const m = ctx.egret.m;
      const s = Math.sin(m.rotation.y), k = Math.cos(m.rotation.y);
      eye = new THREE.Vector3(m.position.x - s * 6, m.position.y + 2.4, m.position.z - k * 6);
      const inward = new THREE.Vector3(ctx.egret.cx - m.position.x, 0, ctx.egret.cz - m.position.z).normalize();
      look = new THREE.Vector3(m.position.x + s * 7, m.position.y - 4, m.position.z + k * 7).addScaledVector(inward, 2.5);
    }
    const a = this.followInit ? 1 - Math.exp(-dt * 3.2) : 0.04;
    this.camera.position.lerp(eye, a);
    c.target.lerp(look, this.followInit ? 1 - Math.exp(-dt * 6) : 0.08);
    if (this.camera.position.distanceTo(eye) < 3) this.followInit = true;
    this.camera.lookAt(c.target);
  }
}
