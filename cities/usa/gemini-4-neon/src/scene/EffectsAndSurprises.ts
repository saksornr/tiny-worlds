import * as THREE from 'three';
import { UpdateContext } from '../types';
import { textures } from './ProceduralTextures';

interface SteamPuff {
  sprite: THREE.Sprite;
  vel: THREE.Vector3;
  age: number;
  maxAge: number;
  baseScale: number;
}

interface MusicNoteParticle {
  sprite: THREE.Sprite;
  vel: THREE.Vector3;
  age: number;
  maxAge: number;
  phase: number;
}

interface FireflyParticle {
  sprite: THREE.Sprite;
  anchor: THREE.Vector3;
  radius: number;
  speed: number;
  phase: number;
}

interface DoveAgent {
  group: THREE.Group;
  leftWing: THREE.Mesh;
  rightWing: THREE.Mesh;
  vel: THREE.Vector3;
  age: number;
  maxAge: number;
  phase: number;
}

interface BurstPiece {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  spin: THREE.Vector3;
  age: number;
  maxAge: number;
}

export class EffectsAndSurprises {
  readonly group = new THREE.Group();

  private steamPuffs: SteamPuff[] = [];
  private steamSpawnTimer = 0;
  private cafeSteamTimer = 0;

  private musicNotes: MusicNoteParticle[] = [];
  private noteTimer = 0;

  private fireflies: FireflyParticle[] = [];

  // Bayou Sunshower rain streaks
  private rainLines!: THREE.LineSegments;
  private rainMat!: THREE.LineBasicMaterial;
  private rainVelocities: Float32Array = new Float32Array(0);

  // Interactive burst entities (doves, confetti, Mardi Gras beads)
  private doves: DoveAgent[] = [];
  private burstPieces: BurstPiece[] = [];

  private glowTex = textures.getSoftGlow();
  private noteTexA = textures.getMusicNote('♪');
  private noteTexB = textures.getMusicNote('♫');

  constructor(scene: THREE.Scene) {
    this.buildFireflies();
    this.buildRainSystem();
    scene.add(this.group);
  }

  private buildFireflies(): void {
    // 80 enchanting Louisiana fireflies / golden sunlit dust motes hovering around Jackson Square, Oaks & Levee
    const zones: { cx: number; cz: number; rx: number; rz: number; count: number }[] = [
      { cx: 0, cz: 2.5, rx: 8.5, rz: 4.5, count: 34 }, // Jackson Square & Live Oaks
      { cx: 0, cz: -4.2, rx: 10.0, rz: 2.8, count: 14 }, // Cathedral Plaza
      { cx: -16, cz: 14.0, rx: 10.0, rz: 2.5, count: 16 }, // West Levee Park
      { cx: 0, cz: -15.6, rx: 18.0, rz: 2.4, count: 16 }, // Royal Street
    ];

    let idx = 0;
    for (const z of zones) {
      for (let i = 0; i < z.count; i++) {
        const mat = new THREE.SpriteMaterial({
          map: this.glowTex,
          color: '#ffe47a',
          transparent: true,
          opacity: 0.4,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        const sp = new THREE.Sprite(mat);
        const ax = z.cx + (Math.random() - 0.5) * 2 * z.rx;
        const az = z.cz + (Math.random() - 0.5) * 2 * z.rz;
        const ay = 0.9 + Math.random() * 3.1;
        sp.position.set(ax, ay, az);
        sp.scale.setScalar(0.24);
        this.group.add(sp);

        this.fireflies.push({
          sprite: sp,
          anchor: new THREE.Vector3(ax, ay, az),
          radius: 0.45 + Math.random() * 0.9,
          speed: 0.45 + Math.random() * 0.65,
          phase: idx * 1.13 + Math.random() * Math.PI * 2,
        });
        idx++;
      }
    }
  }

  private buildRainSystem(): void {
    const count = 680;
    const positions = new Float32Array(count * 2 * 3);
    this.rainVelocities = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 64;
      const y = Math.random() * 24;
      const z = (Math.random() - 0.5) * 54;
      const len = 0.65 + Math.random() * 0.45;
      const slant = 0.14;

      const base = i * 6;
      positions[base] = x;
      positions[base + 1] = y;
      positions[base + 2] = z;
      positions[base + 3] = x + slant;
      positions[base + 4] = y - len;
      positions[base + 5] = z + slant * 0.4;

      this.rainVelocities[i] = 17 + Math.random() * 7;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.rainMat = new THREE.LineBasicMaterial({
      color: '#c6dbf0',
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
    });
    this.rainLines = new THREE.LineSegments(geo, this.rainMat);
    this.rainLines.visible = false;
    this.group.add(this.rainLines);
  }

  private spawnSteamPuff(pos: THREE.Vector3, scale = 0.45, lift = 1.15, opacity = 0.55): void {
    if (this.steamPuffs.length > 90) return;
    const mat = new THREE.SpriteMaterial({
      map: this.glowTex,
      color: '#f5efe6',
      transparent: true,
      opacity,
      depthWrite: false,
    });
    const sp = new THREE.Sprite(mat);
    sp.position.copy(pos);
    sp.scale.setScalar(scale);
    this.group.add(sp);

    this.steamPuffs.push({
      sprite: sp,
      vel: new THREE.Vector3(-0.35 + (Math.random() - 0.5) * 0.25, lift, (Math.random() - 0.5) * 0.22),
      age: 0,
      maxAge: 2.2 + Math.random() * 1.1,
      baseScale: scale,
    });
  }

  spawnMusicNote(origin: THREE.Vector3): void {
    if (this.musicNotes.length > 35) return;
    const mat = new THREE.SpriteMaterial({
      map: Math.random() > 0.5 ? this.noteTexA : this.noteTexB,
      color: '#ffe896',
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
    });
    const sp = new THREE.Sprite(mat);
    sp.position.copy(origin).add(new THREE.Vector3((Math.random() - 0.5) * 0.7, 0.75, (Math.random() - 0.5) * 0.7));
    sp.scale.setScalar(0.38);
    this.group.add(sp);

    this.musicNotes.push({
      sprite: sp,
      vel: new THREE.Vector3((Math.random() - 0.5) * 0.35, 0.85 + Math.random() * 0.35, (Math.random() - 0.5) * 0.35),
      age: 0,
      maxAge: 2.3 + Math.random() * 0.7,
      phase: Math.random() * Math.PI * 2,
    });
  }

  // === INTERACTIVE SURPRISE TRIGGERS ===

  triggerSteamWhistleBurst(stackPositions: THREE.Vector3[]): void {
    for (const pos of stackPositions) {
      for (let i = 0; i < 6; i++) {
        const p = pos.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.2, i * 0.14, (Math.random() - 0.5) * 0.2));
        this.spawnSteamPuff(p, 0.65 + i * 0.08, 1.9 + i * 0.22, 0.78);
      }
    }
  }

  triggerCafeSteamBurst(): void {
    for (let i = 0; i < 10; i++) {
      const p = new THREE.Vector3(11.5 + Math.random() * 3.4, 1.85 + Math.random() * 0.4, 13.4 + Math.random() * 0.8);
      this.spawnSteamPuff(p, 0.42, 1.35 + Math.random() * 0.4, 0.62);
    }
  }

  releaseCathedralDoves(): void {
    const doveMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      emissive: '#fff8e8',
      emissiveIntensity: 0.25,
      roughness: 0.5,
    });
    const bodyGeo = new THREE.ConeGeometry(0.06, 0.28, 5);
    bodyGeo.rotateX(Math.PI / 2);
    const wingGeo = new THREE.BoxGeometry(0.28, 0.02, 0.11);
    wingGeo.translate(0.14, 0, 0);

    for (let i = 0; i < 12; i++) {
      const g = new THREE.Group();
      const body = new THREE.Mesh(bodyGeo, doveMat);
      g.add(body);
      const lw = new THREE.Mesh(wingGeo, doveMat);
      lw.scale.x = -1;
      g.add(lw);
      const rw = new THREE.Mesh(wingGeo, doveMat);
      g.add(rw);

      const angle = (i / 12) * Math.PI * 2;
      g.position.set(
        (Math.random() - 0.5) * 3.5,
        7.8 + Math.random() * 2.5,
        -6.6 + (Math.random() - 0.5) * 1.4
      );
      this.group.add(g);

      this.doves.push({
        group: g,
        leftWing: lw,
        rightWing: rw,
        vel: new THREE.Vector3(Math.cos(angle) * 2.2, 0.85 + Math.random() * 0.9, Math.sin(angle) * 2.2 + 1.8),
        age: 0,
        maxAge: 6.5 + Math.random() * 1.5,
        phase: i * 0.7,
      });
    }
  }

  tossMardiGrasBeads(origin: THREE.Vector3): void {
    // Festive purple, gold & emerald Mardi Gras bead rings arcing down from balconies!
    const colors = ['#9a38db', '#f5c838', '#22b35d'];
    const beadGeo = new THREE.TorusGeometry(0.13, 0.028, 5, 10);

    for (let i = 0; i < 18; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: colors[i % 3],
        roughness: 0.22,
        metalness: 0.65,
        emissive: colors[i % 3],
        emissiveIntensity: 0.2,
      });
      const mesh = new THREE.Mesh(beadGeo, mat);
      mesh.position.copy(origin).add(new THREE.Vector3((Math.random() - 0.5) * 3.2, 0, (Math.random() - 0.5) * 0.8));
      this.group.add(mesh);

      this.burstPieces.push({
        mesh,
        vel: new THREE.Vector3((Math.random() - 0.5) * 2.4, 1.5 + Math.random() * 1.8, (Math.random() - 0.5) * 2.4),
        spin: new THREE.Vector3(Math.random() * 8, Math.random() * 8, Math.random() * 8),
        age: 0,
        maxAge: 2.6 + Math.random() * 0.8,
      });
    }
  }

  burstSecondLineConfetti(origin: THREE.Vector3): void {
    const colors = ['#9a38db', '#f5c838', '#22b35d', '#ff597b', '#fff5dc'];
    const confGeo = new THREE.BoxGeometry(0.11, 0.02, 0.11);

    for (let i = 0; i < 32; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: colors[i % colors.length] });
      const mesh = new THREE.Mesh(confGeo, mat);
      mesh.position.copy(origin).add(new THREE.Vector3((Math.random() - 0.5) * 1.5, 0.7, (Math.random() - 0.5) * 1.0));
      this.group.add(mesh);

      this.burstPieces.push({
        mesh,
        vel: new THREE.Vector3((Math.random() - 0.5) * 3.2, 2.2 + Math.random() * 2.6, (Math.random() - 0.5) * 2.8),
        spin: new THREE.Vector3(Math.random() * 10, Math.random() * 10, Math.random() * 10),
        age: 0,
        maxAge: 2.4 + Math.random() * 0.9,
      });
    }

    for (let n = 0; n < 7; n++) {
      this.spawnMusicNote(origin);
    }
  }

  update(ctx: UpdateContext, stackPositions: THREE.Vector3[], secondLineCenter: THREE.Vector3): void {
    // 1. Continuous Steamboat Natchez steam plumes from twin black stacks!
    this.steamSpawnTimer += ctx.dt;
    if (this.steamSpawnTimer > 0.22 && Math.abs(ctx.steamboatX) < 26.0) {
      this.steamSpawnTimer = 0;
      for (const sp of stackPositions) {
        this.spawnSteamPuff(sp, 0.36, 1.05, 0.44);
      }
    }

    // Subtle warm aroma wisps rising from Café du Monde beignet stand
    this.cafeSteamTimer += ctx.dt;
    if (this.cafeSteamTimer > 0.65) {
      this.cafeSteamTimer = 0;
      this.spawnSteamPuff(
        new THREE.Vector3(12.2 + Math.random() * 2.0, 2.35, 13.5),
        0.24,
        0.65,
        0.2
      );
    }

    // Update steam puffs
    for (let i = this.steamPuffs.length - 1; i >= 0; i--) {
      const p = this.steamPuffs[i];
      p.age += ctx.dt;
      if (p.age >= p.maxAge) {
        this.group.remove(p.sprite);
        (p.sprite.material as THREE.SpriteMaterial).dispose();
        this.steamPuffs.splice(i, 1);
        continue;
      }
      const t = p.age / p.maxAge;
      p.sprite.position.addScaledVector(p.vel, ctx.dt);
      p.vel.x -= 0.08 * ctx.dt; // gentle river breeze drift
      const s = p.baseScale * (1 + t * 2.8);
      p.sprite.scale.setScalar(s);
      const mat = p.sprite.material as THREE.SpriteMaterial;
      mat.opacity = Math.sin(t * Math.PI) * 0.42 * (1 - ctx.nightFactor * 0.35);
    }

    // 2. Gentle periodic musical notes from the Second Line Brass Band & Cathedral Jazz Trio!
    this.noteTimer += ctx.dt;
    if (this.noteTimer > 1.15) {
      this.noteTimer = 0;
      this.spawnMusicNote(secondLineCenter);
      if (Math.random() > 0.45) {
        this.spawnMusicNote(new THREE.Vector3(0, 0.2, -4.45));
      }
    }

    for (let i = this.musicNotes.length - 1; i >= 0; i--) {
      const n = this.musicNotes[i];
      n.age += ctx.dt;
      if (n.age >= n.maxAge) {
        this.group.remove(n.sprite);
        (n.sprite.material as THREE.SpriteMaterial).dispose();
        this.musicNotes.splice(i, 1);
        continue;
      }
      const t = n.age / n.maxAge;
      n.sprite.position.addScaledVector(n.vel, ctx.dt);
      n.sprite.position.x += Math.sin(ctx.time * 4.0 + n.phase) * 0.25 * ctx.dt;
      (n.sprite.material as THREE.SpriteMaterial).opacity = Math.sin(t * Math.PI) * 0.85;
      n.sprite.scale.setScalar(0.32 + t * 0.14);
    }

    // 3. Fireflies (bright golden twinkle at Jazz Night, subtle warm pollen dust at Golden Hour!)
    const fireflyVis = THREE.MathUtils.clamp(ctx.goldenFactor * 0.35 + ctx.nightFactor * 1.0, 0.0, 1.0) * (1 - ctx.rainFactor * 0.7);
    for (const f of this.fireflies) {
      f.sprite.visible = fireflyVis > 0.04;
      if (!f.sprite.visible) continue;
      const a = ctx.time * f.speed + f.phase;
      f.sprite.position.set(
        f.anchor.x + Math.cos(a) * f.radius,
        f.anchor.y + Math.sin(a * 1.6) * 0.36,
        f.anchor.z + Math.sin(a * 0.85) * f.radius
      );
      const pulse = 0.4 + 0.6 * Math.pow(0.5 + 0.5 * Math.sin(ctx.time * 2.6 + f.phase * 2.0), 2.0);
      const mat = f.sprite.material as THREE.SpriteMaterial;
      mat.opacity = fireflyVis * pulse * 0.92;
      f.sprite.scale.setScalar((0.18 + ctx.nightFactor * 0.16) * (0.75 + 0.5 * pulse));
    }

    // 4. Bayou Sunshower Rain Streaks
    this.rainLines.visible = ctx.rainFactor > 0.02;
    if (this.rainLines.visible) {
      this.rainMat.opacity = ctx.rainFactor * 0.44;
      const posAttr = this.rainLines.geometry.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      const count = this.rainVelocities.length;

      for (let i = 0; i < count; i++) {
        const base = i * 6;
        const drop = this.rainVelocities[i] * ctx.dt;
        const driftX = drop * 0.12;
        arr[base] += driftX;
        arr[base + 1] -= drop;
        arr[base + 3] += driftX;
        arr[base + 4] -= drop;

        if (arr[base + 1] < 0.0) {
          const rx = (Math.random() - 0.5) * 64;
          const ry = 20 + Math.random() * 8;
          const rz = (Math.random() - 0.5) * 54;
          const len = 0.65 + Math.random() * 0.45;
          arr[base] = rx;
          arr[base + 1] = ry;
          arr[base + 2] = rz;
          arr[base + 3] = rx + 0.14;
          arr[base + 4] = ry - len;
          arr[base + 5] = rz + 0.05;
        }
      }
      posAttr.needsUpdate = true;
    }

    // 5. Fluttering Cathedral Doves
    for (let i = this.doves.length - 1; i >= 0; i--) {
      const d = this.doves[i];
      d.age += ctx.dt;
      if (d.age >= d.maxAge) {
        this.group.remove(d.group);
        this.doves.splice(i, 1);
        continue;
      }
      // Graceful spiral ascent over Jackson Square
      const turn = ctx.dt * 0.85;
      const vx = d.vel.x * Math.cos(turn) - d.vel.z * Math.sin(turn);
      const vz = d.vel.x * Math.sin(turn) + d.vel.z * Math.cos(turn);
      d.vel.x = vx;
      d.vel.z = vz;
      d.group.position.addScaledVector(d.vel, ctx.dt);
      d.group.rotation.y = Math.atan2(d.vel.x, d.vel.z);

      const flap = Math.sin(ctx.time * 16.0 + d.phase) * 0.72;
      d.leftWing.rotation.z = -flap;
      d.rightWing.rotation.z = flap;

      const fade = d.age > d.maxAge - 1.2 ? Math.max(0.01, (d.maxAge - d.age) / 1.2) : 1.0;
      d.group.scale.setScalar(fade);
    }

    // 6. Confetti & Tossed Mardi Gras Beads physics
    for (let i = this.burstPieces.length - 1; i >= 0; i--) {
      const b = this.burstPieces[i];
      b.age += ctx.dt;
      if (b.age >= b.maxAge) {
        this.group.remove(b.mesh);
        (b.mesh.material as THREE.Material).dispose();
        this.burstPieces.splice(i, 1);
        continue;
      }
      b.vel.y -= 5.8 * ctx.dt;
      b.mesh.position.addScaledVector(b.vel, ctx.dt);
      if (b.mesh.position.y < 0.2) {
        b.mesh.position.y = 0.2;
        b.vel.y *= -0.35;
        b.vel.x *= 0.65;
        b.vel.z *= 0.65;
      }
      b.mesh.rotation.x += b.spin.x * ctx.dt;
      b.mesh.rotation.y += b.spin.y * ctx.dt;
      b.mesh.rotation.z += b.spin.z * ctx.dt;

      const fade = b.age > b.maxAge - 0.6 ? Math.max(0.01, (b.maxAge - b.age) / 0.6) : 1.0;
      b.mesh.scale.setScalar(fade);
    }
  }
}
