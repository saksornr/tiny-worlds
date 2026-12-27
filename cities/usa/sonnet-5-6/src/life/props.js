import * as THREE from 'three';
import { kit } from './kit.js';
import { canvasTexture } from '../core/textures.js';
import { GROUND } from '../world/layout.js';
import { clamp } from '../core/util.js';

/* ---------------- the lumberjack show ---------------- */
function lumberjack(shirt) {
  const g = new THREE.Group();
  const body = kit((b) => {
    b.box(0, 0.7, 0, 0.56, 0.68, 0.34, shirt);
    for (const y of [0.85, 1.1]) b.box(0, y, 0, 0.58, 0.07, 0.36, '#2a1a18');
    b.ball(0, 1.62, 0, 0.23, '#e8bd95', 1);
    b.ball(0, 1.52, 0.11, 0.17, '#6a3f22', 0);
    b.dome(0, 1.72, 0, 0.25, '#2b3336', 0.8);
  });
  const limb = (x, y, w, len, color, boot) => {
    const l = kit((b) => {
      b.box(0, -len, 0, w, len, w, color);
      if (boot) b.box(0, -len - 0.14, 0.06, w + 0.06, 0.16, 0.32, boot);
    });
    l.position.set(x, y, 0);
    g.add(l);
    return l;
  };
  g.add(body);
  g.userData = {
    legs: [limb(-0.15, 0.74, 0.2, 0.6, '#35465a', '#5a3b25'), limb(0.15, 0.74, 0.2, 0.6, '#35465a', '#5a3b25')],
    arms: [limb(-0.36, 1.32, 0.15, 0.62, shirt), limb(0.36, 1.32, 0.15, 0.62, shirt)],
  };
  return g;
}

export class LumberjackShow {
  constructor(arena, fx) {
    this.fx = fx;
    this.group = new THREE.Group();
    const { x, z } = arena;
    this.cx = x - 3;
    this.cz = z + 1;
    this.log = kit((b) => {
      b.cyl(0, -2.7, 0, 0.55, 0.55, 5.4, '#8a5a38', 10);
      b.cyl(0, -2.76, 0, 0.44, 0.44, 5.52, '#d9b384', 10);
      for (let i = 0; i < 14; i++) {
        const a = i * 2.4;
        b.cube(Math.cos(a) * 0.55, -2.3 + i * 0.34, Math.sin(a) * 0.55, 0.09, 0.4, 0.09, '#6b442a', -a);
      }
    });
    this.log.rotation.z = Math.PI / 2;
    this.spin = new THREE.Group();
    this.spin.add(this.log);
    this.spin.position.set(this.cx, GROUND + 0.75, this.cz);
    this.group.add(this.spin);
    this.rollers = [-1.45, 1.45].map((dx, i) => {
      const j = lumberjack(i ? '#2f6f9e' : '#c0392b');
      j.position.set(this.cx + dx, GROUND + 1.42, this.cz);
      j.rotation.y = i ? -Math.PI / 2 : Math.PI / 2;
      this.group.add(j);
      return { o: j, fall: -1, x: this.cx + dx };
    });
    this.climbers = [x + 3.4, x + 5.8].map((px, i) => {
      const j = lumberjack(i ? '#3c7a52' : '#d99b25');
      j.position.set(px, GROUND, z - 0.05);
      j.rotation.y = Math.PI;
      this.group.add(j);
      return { o: j, ph: i * 2.3, sp: i ? 0.115 : 0.135 };
    });
    this.nextFall = 9;
    this.target = this.spin;
  }

  update(t, dt) {
    this.log.rotation.y += dt * (3 + Math.sin(t * 0.7) * 2.4);
    this.nextFall -= dt;
    if (this.nextFall < 0) {
      const r = this.rollers[Math.random() < 0.5 ? 0 : 1];
      r.fall = 0;
      this.nextFall = 11 + Math.random() * 9;
    }
    this.rollers.forEach((r, i) => {
      const { legs, arms } = r.o.userData;
      if (r.fall >= 0) {
        r.fall += dt;
        const k = Math.min(1, r.fall / 0.7);
        if (r.fall < 2.4) {
          r.o.position.set(r.x, GROUND + 1.42 - k * k * 2.2, this.cz + k * 1.5);
          r.o.rotation.x = k * 1.3;
          arms[0].rotation.z = -2.6;
          arms[1].rotation.z = 2.6;
          if (r.fall - dt < 0.55 && r.fall >= 0.55) this.fx.splash(r.x, GROUND + 0.8, this.cz + 1.4, 0.7, 26);
        } else {
          r.fall = -1;
        }
        return;
      }
      r.o.position.set(r.x, GROUND + 1.42 + Math.abs(Math.sin(t * 9 + i)) * 0.06, this.cz);
      r.o.rotation.x = 0;
      legs[0].rotation.x = Math.sin(t * 11 + i) * 0.55;
      legs[1].rotation.x = -legs[0].rotation.x;
      arms[0].rotation.z = -1.25 + Math.sin(t * 3 + i * 2) * 0.5;
      arms[1].rotation.z = 1.25 + Math.sin(t * 3 + i * 2) * 0.5;
    });
    for (const c of this.climbers) {
      const k = (t * c.sp + c.ph) % 1;
      // race up, pause at the top, slide down
      const h = k < 0.6 ? k / 0.6 : k < 0.75 ? 1 : 1 - (k - 0.75) / 0.25;
      c.o.position.y = GROUND + h * 9.3;
      const { legs, arms } = c.o.userData;
      const grab = k < 0.6 ? Math.sin(t * 13) : 0;
      arms[0].rotation.x = -2.5 + grab * 0.35;
      arms[1].rotation.x = -2.5 - grab * 0.35;
      legs[0].rotation.x = -0.6 + grab * 0.4;
      legs[1].rotation.x = -0.6 - grab * 0.4;
      if (k >= 0.6 && k < 0.75) {
        arms[1].rotation.x = 0;
        arms[1].rotation.z = 2.6 + Math.sin(t * 8) * 0.3;
      } else arms[1].rotation.z = 0;
    }
  }
}

/* ---------------- flags snapping in the wind ---------------- */
function alaskaFlag() {
  return canvasTexture(256, 180, (g) => {
    g.fillStyle = '#0f2b63';
    g.fillRect(0, 0, 256, 180);
    g.fillStyle = '#ffce33';
    const star = (x, y, r) => {
      g.beginPath();
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2 - Math.PI / 2;
        const rr = i % 2 ? r * 0.45 : r;
        g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
      }
      g.closePath();
      g.fill();
    };
    // the Big Dipper pointing to the North Star
    for (const [x, y] of [[40, 140], [72, 122], [100, 116], [130, 100], [138, 66], [182, 74], [190, 108]]) star(x, y, 10);
    star(214, 30, 17);
  });
}

export class Flags {
  constructor() {
    this.group = new THREE.Group();
    const tex = alaskaFlag();
    const mat = new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.8 });
    this.flags = [[-18.2, 2.16, 19.4, 7], [8.4, 2.16, 19.4, 6], [20.4, 12.5, -43, 5], [-59, 2.1, 29.8, 6]].map(([x, y, z, h], i) => {
      const pole = kit((b) => {
        b.cyl(0, 0, 0, 0.07, 0.11, h, '#e8e8e4', 6);
        b.ball(0, h + 0.1, 0, 0.14, '#e8c468', 1);
      });
      pole.position.set(x, y, z);
      const geo = new THREE.PlaneGeometry(2.3, 1.55, 12, 4);
      geo.translate(1.15, 0, 0);
      const flag = new THREE.Mesh(geo, mat);
      flag.position.set(0, h - 0.85, 0);
      flag.castShadow = true;
      pole.add(flag);
      this.group.add(pole);
      return { geo, base: geo.attributes.position.array.slice(), ph: i * 1.7 };
    });
  }
  update(t, wind) {
    for (const f of this.flags) {
      const p = f.geo.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const x = f.base[i * 3], y = f.base[i * 3 + 1];
        const k = x / 2.3;
        p.setZ(i, Math.sin(x * 2.6 - t * (4 + wind * 4) + f.ph) * 0.26 * k);
        p.setY(i, y - k * k * clamp(0.5 - wind * 0.5, 0, 0.5) + Math.sin(x * 2 - t * 5 + f.ph) * 0.05 * k);
      }
      p.needsUpdate = true;
      f.geo.computeVertexNormals();
    }
  }
}

/* ---------------- the rain gauge's red marker ---------------- */
export class RainGauge {
  constructor(spec) {
    this.spec = spec;
    this.feet = 11.2;
    this.group = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: '#e2362a', emissive: '#e2362a', emissiveIntensity: 0.35, roughness: 0.4 });
    this.bar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1, 0.08), mat);
    this.marker = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.55, 3), mat);
    this.marker.rotation.z = Math.PI / 2;
    this.group.add(this.bar, this.marker);
    this.target = this.marker;
    this.update(0, 0);
  }
  update(dt, rain) {
    this.feet = Math.min(16.9, this.feet + dt * rain * 0.022);
    const h = this.feet * this.spec.perFoot;
    this.bar.scale.y = h;
    this.bar.position.set(this.spec.x, this.spec.y0 + h / 2, this.spec.z);
    this.marker.position.set(this.spec.x + 0.38, this.spec.y0 + h, this.spec.z);
  }
}
