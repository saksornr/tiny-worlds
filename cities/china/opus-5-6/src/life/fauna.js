// Egrets, swifts, courtyard cats, strolling dogs, kites, and the two river legends: Han Yu's crocodile and the lost iron ox.
import * as THREE from 'three';
import { Builder, K, cityMesh, patch, U } from '../world/deps.js';
import { ox } from '../world/bridge.js';
import { CITY, height, ISLET, WALL_X, WALL_H } from '../world/layout.js';
import { mulberry, TAU, lerp, smooth, clamp, ease } from '../core/util.js';

export function buildFauna(W, T) {
  const r = mulberry(404), F = {};
  // --- birds -------------------------------------------------------------------------
  const b = new Builder(400).withExt();
  b.setExt(0, 0, 0, 0).s('#f7f4ea'); b.push(); b.m.scale(new THREE.Vector3(0.7, 0.7, 1)); b._upd(); b.sphere(0.16, 7, 0, 0, 0, 1); b.pop(); b.tube([[0, 0.02, 0.12], [0, 0.1, 0.3], [0, 0.06, 0.42]], (t) => 0.05 * (1 - t * 0.5), 5); b.s('#e0a93c'); b.tube([[0, 0.06, 0.42], [0, 0.04, 0.62]], 0.012, 4); b.s('#2a2522'); b.tube([[0, -0.03, -0.12], [0, -0.02, -0.52]], 0.014, 4); b.s('#f7f4ea');
  for (const s of [-1, 1]) { b.setExt(s, 0, 0, 0); for (const f of [true, false]) b.grid((u, v) => [s * (0.06 + u * 0.72), 0.03 - u * u * 0.03, lerp(0.13 - u * 0.1, -0.16 - u * 0.04 + u * u * 0.1, v)], 5, 1, { flip: f }); }
  const N = 34, g = b.geometry(), ph = new Float32Array(N); for (let i = 0; i < N; i++) ph[i] = r();
  g.setAttribute('iPh', new THREE.InstancedBufferAttribute(ph, 1));
  const vp = 'attribute vec4 aCol; attribute vec4 aExt; attribute float iPh; varying vec3 vC;', vt = 'vC=pow(aCol.rgb,vec3(2.2)); if(abs(aExt.x)>.5){float x=abs(transformed.x); float gl=smoothstep(-.2,.5,sin(uTime*.5+iPh*30.)); float a=sin(uTime*(5.+iPh*2.)+iPh*20.)*mix(.75,.12,gl); transformed.y+=x*a+max(0.,x-.4)*a*.7; transformed.x*=1.-.18*abs(a);}';
  const birds = new THREE.InstancedMesh(g, patch(new THREE.MeshStandardMaterial({ roughness: 0.8, side: THREE.DoubleSide }), { key: 'bird', vertPars: vp, vert: vt, fragPars: 'varying vec3 vC;', color: 'diffuseColor.rgb=vC;' }), N);
  birds.customDepthMaterial = patch(new THREE.MeshDepthMaterial(), { key: 'birdd', vertPars: vp, vert: vt }); birds.castShadow = true; birds.frustumCulled = false; birds.layers.enable(1); W.scene.add(birds);
  const flocks = [{ cx: 24, cz: 38, R: 20, y: 9, n: 13, v: 0.17 }, { cx: 10, cz: -20, R: 26, y: 15, n: 12, v: -0.13 }, { cx: -34, cz: 6, R: 30, y: 24, n: 9, v: 0.12 }], bl = [];
  flocks.forEach((f) => { for (let i = 0; i < f.n; i++) bl.push({ f, a: -i * 0.09 - r() * 0.05, dr: (i % 2 ? 1 : -1) * (i * 0.33) + r(), dy: r() * 2.4, ph: r() * 9 }); });
  // --- dogs and cats --------------------------------------------------------------------
  const d = new Builder(500).withExt(); d.setExt(0, 0, 0, 0).s('#ffffff'); d.box(0.13, 0.13, 0.32, 0, 0.17, 0, ''); d.box(0.12, 0.12, 0.13, 0, 0.27, 0.2, ''); d.box(0.06, 0.05, 0.08, 0, 0.28, 0.3, ''); for (const s of [-1, 1]) d.box(0.03, 0.07, 0.03, s * 0.045, 0.38, 0.19, ''); d.setExt(3, 0, 0, 0); d.beam([0, 0.27, -0.15], [0, 0.42, -0.26], 0.03, 0.03); [[-0.045, 0.11, 1], [0.045, 0.11, 2], [-0.045, -0.12, 2], [0.045, -0.12, 1]].forEach(([x, z, p]) => { d.setExt(p, 0, 0, 0); d.box(0.035, 0.18, 0.035, x, 0, z, ''); }); d.setExt(0, 0, 0, 0).s('#15120f'); d.box(0.03, 0.02, 0.01, 0, 0.31, 0.342, '');
  const DN = 26, dg = d.geometry(), dc = new Float32Array(DN * 3), dm = new Float32Array(DN), col = new THREE.Color(), pets = [];
  for (let i = 0; i < DN; i++) { col.set(r.pick(['#c08a4a', '#e8dcc0', '#3a322c', '#d8a86a', '#8a6a4a', '#f0ece2', '#6b675e'])); dc.set([col.r, col.g, col.b], i * 3); const walking = i < 11; dm[i] = walking ? 1 : 0; pets.push(walking ? { w: T.walkers[(i * 23 + 7) % T.walkers.length], s: 1 } : { s: 0.8 }); }
  // cats doze on the wall, roofs, jetties and by the fish stalls
  const nap = [[WALL_X + 1.1, CITY + WALL_H + 0.45, -20], [WALL_X + 1.6, CITY + WALL_H + 0.9, 27.3], [-30.1, CITY + 0.38, -7.2], [-30.0, CITY + 0.38, 32.6], [-33.6, CITY + 0.03, 23.2], [-55.6, CITY + 0.05, 9.2], [-96.6, CITY + 0.8, -0.4], [-88.4, CITY + 0.8, 11.2], [-68.9, CITY + 0.1, 24.6], [-62.9, CITY + 0.1, -34.2], [-69.0, CITY + 0.1, -16.8], [86.6, 9.5, -16.8], [73.4, 2.05, 6.6], [ISLET.x - 1.5, 1.7, ISLET.z + 6], [-46.6, CITY + 0.02, 29.2]];
  pets.filter((p) => !p.w).forEach((p, i) => { const n = nap[i % nap.length]; p.x = n[0]; p.y = n[1]; p.z = n[2]; p.ry = r() * TAU; });
  dg.setAttribute('iCol', new THREE.InstancedBufferAttribute(dc, 3)); dg.setAttribute('iMv', new THREE.InstancedBufferAttribute(dm, 1));
  const dv = 'attribute vec4 aCol; attribute vec4 aExt; attribute vec3 iCol; attribute float iMv; varying vec3 vC;', dt0 = 'vC=pow(aCol.rgb,vec3(2.2))*iCol; {float e=aExt.x; float w=sin(uTime*11.+iCol.r*20.)*iMv; if(e>.5&&e<2.5){float a=w*(e<1.5?1.:-1.)*.6; transformed.z+=(.18-transformed.y)*a; } if(e>2.5)transformed.x+=(transformed.y-.27)*sin(uTime*(iMv>.5?14.:2.)+iCol.g*9.)*.7; if(iMv<.5&&e>.5&&e<2.5)transformed.y=max(transformed.y,.09); if(iMv<.5)transformed.y-=.08; }';
  const petMesh = new THREE.InstancedMesh(dg, patch(new THREE.MeshStandardMaterial({ roughness: 0.9 }), { key: 'pet', vertPars: dv, vert: dt0, fragPars: 'varying vec3 vC;', color: 'diffuseColor.rgb=vC;' }), DN); petMesh.castShadow = true; petMesh.frustumCulled = false; petMesh.customDepthMaterial = patch(new THREE.MeshDepthMaterial(), { key: 'petd', vertPars: dv, vert: dt0 }); W.scene.add(petMesh);

  // --- kites: swallow, fish and moon ------------------------------------------------------
  F.kites = T.kites.map((k, i) => {
    const kb = new Builder(300), c = ['#c8371f', '#2f6b8c', '#e0a93c'][i]; kb.s(c, K.FABRIC);
    const S = [[[0, 0.5], [0.95, 0.75], [1.5, 0.35], [0.7, 0.18], [0.2, -0.1], [0.5, -1.1], [0, -0.45], [-0.5, -1.1], [-0.2, -0.1], [-0.7, 0.18], [-1.5, 0.35], [-0.95, 0.75]], [[0, 1.1], [0.55, 0.5], [0.45, -0.3], [0.14, -0.8], [0.6, -1.4], [0, -1.1], [-0.6, -1.4], [-0.14, -0.8], [-0.45, -0.3], [-0.55, 0.5]], Array.from({ length: 14 }, (_, q) => [Math.cos((q / 14) * TAU) * 0.8, Math.sin((q / 14) * TAU) * 0.8])][i];
    kb.extrude(S, 0.03); kb.s('#f6f1e6', K.FABRIC); for (const s of [-1, 1]) { kb.box(0.18, 0.18, 0.05, s * 0.22, 0.28, 0, ''); } kb.s('#1a1614'); for (const s of [-1, 1]) kb.box(0.08, 0.08, 0.06, s * 0.22, 0.33, 0, '');
    kb.s('#e0a93c', K.FABRIC); for (const f of [true, false]) kb.grid((u, v) => [(v - 0.5) * 0.12 + Math.sin(u * 9) * 0.16 * u, -0.6 - u * 2.6, Math.cos(u * 7) * 0.14 * u], 14, 1, { flip: f });
    const m = cityMesh(kb, { moving: true, reflect: true }); W.scene.add(m);
    const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(13 * 3), 3)); const ln = new THREE.Line(lg, new THREE.LineBasicMaterial({ color: '#e8e0d0', transparent: true, opacity: 0.45 })); ln.frustumCulled = false; W.scene.add(ln);
    return { ...k, m, ln };
  });

  // --- the lost ox, half buried on the islet's downstream tip ------------------------------
  const ob = new Builder(1500); ox(ob, 0.82, '#4a4238'); F.ox = new THREE.Group(); const om = cityMesh(ob, { moving: true, reflect: true }); F.ox.add(om); W.scene.add(F.ox); W.pick(om, 'ox');
  F.oxLost = new THREE.Vector3(ISLET.x + 0.6, -0.12, ISLET.z + ISLET.rz * 0.98); F.oxState = 'lost'; F.oxT = 0; F.ox.position.copy(F.oxLost); F.ox.rotation.set(0.28, 0.7, 0.32);
  // --- Han Yu's crocodile ---------------------------------------------------------------------
  const cb = new Builder(2500); cb.s('#4f5a36', K.ROCK); cb.tube([[0, 0.02, 1.5], [0, 0.06, 1.05], [0, 0.1, 0.5], [0, 0.1, -0.4], [0, 0.05, -1.1], [0, 0.02, -1.9], [0, 0, -2.6]], (t) => (t < 0.18 ? 0.13 + t * 0.9 : t < 0.55 ? 0.3 : 0.3 * (1 - (t - 0.55) / 0.5)), 8); cb.box(0.26, 0.1, 0.8, 0, 0.02, 1.75, ''); cb.box(0.2, 0.08, 0.3, 0, 0.1, 2.05, ''); for (const s of [-1, 1]) { cb.sphere(0.09, 7, s * 0.13, 0.27, 1.25); cb.s('#e8c23c', K.LAMP); cb.sphere(0.045, 6, s * 0.17, 0.3, 1.29); cb.s('#4f5a36', K.ROCK); } for (let i = 0; i < 11; i++) for (const s of [-1, 1]) { const z = 0.7 - i * 0.28; cb.tri([s * 0.09, 0.3 - i * 0.02, z + 0.1], [s * 0.09, 0.3 - i * 0.02, z - 0.1], [s * 0.1, 0.44 - i * 0.02, z - 0.02]); cb.tri([s * 0.09, 0.3 - i * 0.02, z - 0.1], [s * 0.09, 0.3 - i * 0.02, z + 0.1], [s * 0.1, 0.44 - i * 0.02, z - 0.02]); } cb.s('#efe8d0'); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) cb.box(0.02, 0.05, 0.02, s * 0.13, 0.0, 1.45 + i * 0.12, '');
  F.croc = new THREE.Group(); const cm = cityMesh(cb, { moving: true, reflect: true }); F.croc.add(cm); W.scene.add(F.croc);
  // the letter itself, unrolled in front of his nose
  const lb = new Builder(400); lb.s('#f4ead0', K.FABRIC); for (const q of [1, -1]) lb.quad(...(q > 0 ? [[-0.95, 0, 0], [0.95, 0, 0], [0.95, 1.0, 0], [-0.95, 1.0, 0]] : [[0.95, 0, -0.01], [-0.95, 0, -0.01], [-0.95, 1.0, -0.01], [0.95, 1.0, -0.01]])); lb.s('#7a2a1c', K.WOOD); for (const s of [-1, 1]) lb.cyl(0.05, 0.05, 1.2, 8, s * 0.98, -0.1, 0); lb.s('#1d1512'); for (let i = 0; i < 9; i++) for (let j = 0; j < 7 - (i === 8 ? 4 : 0); j++) lb.box(0.05 + r() * 0.05, 0.06, 0.012, 0.74 - i * 0.175, 0.82 - j * 0.115, 0.008, ''); lb.s('#b5281a'); lb.box(0.16, 0.16, 0.014, -0.72, 0.12, 0.01, '');
  F.letter = cityMesh(lb, { moving: true }); F.letter.visible = false; W.scene.add(F.letter); W.pick(cm, 'croc'); F.crocState = 'lurk'; F.crocT = 0; F.crocP = { x: 38, z: -18 };

  const M = new THREE.Matrix4(), Qn = new THREE.Quaternion(), E = new THREE.Euler(0, 0, 0, 'YXZ'), p = new THREE.Vector3(), s3 = new THREE.Vector3();
  F.update = (t, dt, S) => {
    const day = 1 - S.night * 0.85; bl.forEach((o, i) => { const f = o.f, a = t * f.v + o.a, dirn = Math.sign(f.v), R = f.R + o.dr + 3 * Math.sin(t * 0.07 + f.cx), x = f.cx + Math.cos(a * (1)) * R, z = f.cz + Math.sin(a) * R * 0.72, y = f.y + o.dy + Math.sin(t * 0.3 + o.ph) * 0.8; E.set(0, Math.atan2(-Math.sin(a) * R * dirn, Math.cos(a) * R * 0.72 * dirn), -0.25 * dirn); Qn.setFromEuler(E); M.compose(p.set(x, y, z), Qn, s3.setScalar(day < 0.3 ? 0.001 : 1.15)); birds.setMatrixAt(i, M); }); birds.instanceMatrix.needsUpdate = true;
    pets.forEach((o, i) => { if (o.w) { const h = o.w.h, off = 0.55; o.x = h.x + Math.cos(h.ry) * off + Math.sin(h.ry) * 0.3; o.z = h.z - Math.sin(h.ry) * off + Math.cos(h.ry) * 0.3; o.y = h.y; o.ry = h.ry + Math.sin(t * 0.9 + i) * 0.3; } Qn.setFromAxisAngle(p.set(0, 1, 0), o.ry); M.compose(p.set(o.x, o.y, o.z), Qn, s3.setScalar(o.s)); petMesh.setMatrixAt(i, M); }); petMesh.instanceMatrix.needsUpdate = true;
    F.kites.forEach((k, i) => { const h = k.h, sw = Math.sin(t * 0.5 + i * 2), x = k.x + 9 + sw * 2.2, y = CITY + 13 + i * 1.6 + Math.sin(t * 0.8 + i) * 1.2, z = k.z + 4 + Math.cos(t * 0.37 + i) * 3; k.m.position.set(x, y, z); k.m.rotation.set(-0.55 + 0.1 * Math.sin(t * 1.7), -0.9 + sw * 0.25, 0.3 * Math.sin(t * 0.9 + i)); k.m.visible = k.ln.visible = S.rain < 0.3; h.ry = Math.atan2(x - k.x, z - k.z); T.P.place(h); const a = k.ln.geometry.attributes.position, sx = k.x + Math.sin(h.ry) * 0.2, sy = h.y + 0.75, sz = k.z + Math.cos(h.ry) * 0.2; for (let q = 0; q <= 12; q++) { const u = q / 12; a.setXYZ(q, lerp(sx, x, u), lerp(sy, y, u) - Math.sin(u * Math.PI) * 1.3, lerp(sz, z, u)); } a.needsUpdate = true; });
    // ox
    if (F.oxState === 'lost') { F.ox.position.y = F.oxLost.y + Math.sin(t * 0.7) * 0.02; }
    else if (F.oxState === 'fly') { F.oxT += dt / 5.2; const k = clamp(F.oxT), e = ease(k); F.ox.position.lerpVectors(F.oxLost, W.oxHome, e); F.ox.position.y = lerp(F.oxLost.y, W.oxHome.y, e) + Math.sin(k * Math.PI) * 13; F.ox.rotation.set(lerp(0.28, 0, e) - Math.sin(k * TAU) * 0.35, lerp(0.7, 0.15 + TAU * 2, e), lerp(0.32, 0, e)); if (k >= 1) { F.oxState = 'home'; F.onOxHome?.(); } }
    else { const q = Math.max(0, 1 - F.oxT) ; F.ox.position.copy(W.oxHome); F.ox.rotation.set(0, 0.15, 0); }
    // crocodile: only eyes and back show, until somebody reads him the letter
    const c = F.crocP; if (F.crocState === 'lurk') { const a = t * 0.09; c.x = 38 + Math.sin(a) * 8; c.z = -20 + Math.sin(a * 2.0) * 5; const hx = Math.cos(a) * 8 * 0.09, hz = Math.cos(a * 2) * 10 * 0.09; c.ry = Math.atan2(hx, hz); c.y = -0.16 + 0.1 * Math.sin(t * 0.4) - (Math.sin(t * 0.11) > 0.86 ? 0.5 : 0); }
    else if (F.crocState === 'read') { F.crocT += dt; c.y = lerp(c.y, 0.02, dt * 2); if (F.crocT > 5.5) { F.crocState = 'flee'; F.crocT = 0; F.crocV = 0; } }
    else if (F.crocState === 'flee') { F.crocT += dt; F.crocV = Math.min(7.5, F.crocV + dt * 3.4); const tx = c.z < -9 ? 13.5 : c.z < 12 ? 13.5 : 10, tz = c.z < -9 ? -8 : c.z < 12 ? 14 : 90, d0 = Math.atan2(tx - c.x, tz - c.z); let dd = d0 - c.ry; dd = Math.atan2(Math.sin(dd), Math.cos(dd)); c.ry += dd * Math.min(1, dt * 3) + Math.sin(t * 12) * 0.03; c.x += Math.sin(c.ry) * F.crocV * dt; c.z += Math.cos(c.ry) * F.crocV * dt; c.y = -0.06; if (c.z > 74) { F.crocState = 'gone'; F.crocT = 0; } }
    else { F.crocT += dt; c.y = -6; if (F.crocT > 90) F.crocState = 'lurk'; }
    { const k = F.crocState === 'read' ? smooth(0, 0.7, F.crocT) * smooth(5.5, 4.9, F.crocT) : 0; F.letter.visible = k > 0.01; if (F.letter.visible) { const d = 3.1; F.letter.position.set(c.x + Math.sin(c.ry) * d, 0.35 + 0.3 * k + Math.sin(t * 1.6) * 0.05, c.z + Math.cos(c.ry) * d); F.letter.rotation.set(0, c.ry - 1.85, 0); F.letter.scale.set(Math.max(0.02, k) * 1.15, 1.15, 1.15); } }
    F.croc.position.set(c.x, c.y, c.z); F.croc.rotation.set(0, c.ry, F.crocState === 'flee' ? Math.sin(t * 12) * 0.1 : 0);
  };
  return F;
}
