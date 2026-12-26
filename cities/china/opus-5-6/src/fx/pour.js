// "Guan Gong patrols the city": the pot rises, circles the three cups so each gets the same strength,
// then "Han Xin musters the troops", the last drops shared out one by one. The steam rolls over the rooftops.
import * as THREE from 'three';
import { TABLE_Y } from '../world/table.js';
import { clamp, ease, lerp, smooth, TAU } from '../core/util.js';

export class TeaPour {
  constructor(W, snd) {
    this.W = W; this.snd = snd; this.t = -1; this.mist = 0;
    const g = new THREE.CylinderGeometry(0.42, 0.62, 1, 12, 10, true).translate(0, -0.5, 0);
    this.stream = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: '#b8601c', roughness: 0.08, emissive: '#5a2408', emissiveIntensity: 0.5 })); this.stream.visible = false; W.scene.add(this.stream);
    this.home = W.table.potHome.clone(); this.ry0 = -0.6; this.lv = [1, 1, 1]; this.y0 = W.table.cups.map((c) => c.tea.position.y);
  }
  start() { if (this.t >= 0) return false; this.t = 0; this.snd.gong(330, 0.1, 2); return true; }
  update(dt, time) {
    const T = this.W.table, pot = T.pot, cups = T.cups;
    this.mist *= Math.exp(-dt * 0.045);
    if (this.t < 0) return;
    this.t += dt; const t = this.t, D = { lift: 3.2, pour: 9.5, drip: 13, back: 16.8 };
    const spout = new THREE.Vector3(30.8, 26.2, 0);
    const c0 = new THREE.Vector3((cups[0].x + cups[1].x + cups[2].x) / 3, 0, (cups[0].z + cups[1].z + cups[2].z) / 3);
    // target of the spout
    let k = 0; const tip = new THREE.Vector3(); let tilt = 0, hover = 27, flow = 0;
    if (t < D.lift) k = ease(t / D.lift); else if (t < D.drip) k = 1; else k = 1 - ease(clamp((t - D.drip) / (D.back - D.drip)));
    const ang = Math.max(0, t - D.lift) * 2.35;
    if (t < D.pour) { tip.set(c0.x + Math.sin(ang) * 14, 0, c0.z + Math.cos(ang) * 13); tilt = smooth(D.lift - 0.7, D.lift + 0.2, t) * 0.62; flow = smooth(D.lift + 0.1, D.lift + 0.5, t) * (1 - smooth(D.pour - 0.4, D.pour, t)); }
    else { const i = Math.min(2, Math.floor(((t - D.pour) / (D.drip - D.pour)) * 3)), c = cups[i]; tip.set(c.x, 0, c.z); this.last ??= tip.clone(); this.last.lerp(tip, 1 - Math.exp(-dt * 7)); tip.copy(this.last); tilt = 0.95 * (1 - smooth(D.drip - 0.2, D.drip + 0.7, t)); flow = t < D.drip ? Math.pow(Math.max(0, Math.sin((t - D.pour) * 16)), 3) * 0.35 : 0; }
    const ry = lerp(this.ry0, -0.75, k), q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0, 'YXZ')).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, -tilt)));
    const off = spout.clone().applyQuaternion(q), over = tip.clone().setY(TABLE_Y + hover).sub(off);
    pot.position.lerpVectors(this.home, over, k); pot.position.y += Math.sin(k * Math.PI) * 26 + (k < 1 && k > 0 ? 12 * Math.sin(k * Math.PI) : 0); pot.quaternion.copy(q);
    const end = pot.position.clone().add(off);
    this.stream.visible = flow > 0.02; if (this.stream.visible) { const y1 = this.y0[0] + 0.1; this.stream.position.copy(end); const w = 0.35 + flow * 0.75; this.stream.scale.set(w * (1 + 0.1 * Math.sin(time * 31)), end.y - y1, w * (1 + 0.1 * Math.cos(time * 27))); }
    this.snd.pour(flow);
    cups.forEach((c, i) => { const d = Math.hypot(end.x - c.x, end.z - c.z); if (t < D.lift * 0.6) this.lv[i] = lerp(this.lv[i], 0.25, dt * 2); if (flow > 0.05 && d < 13) this.lv[i] = Math.min(1, this.lv[i] + dt * 0.62 * flow); if (t > D.drip) this.lv[i] = lerp(this.lv[i], 1, dt); c.tea.position.y = this.y0[i] - (1 - this.lv[i]) * 5.4; c.tea.scale.setScalar(1 - (1 - this.lv[i]) * 0.3); c.tea.scale.y = 1; });
    if (flow > 0.1) this.mist = Math.min(0.42, this.mist + dt * 0.085);
    if (t > D.back) { this.t = -1; this.last = null; pot.position.copy(this.home); pot.rotation.set(0, this.ry0, 0); this.stream.visible = false; this.snd.pour(0); this.done?.(); }
  }
}
