/* ------------------------------------------------------------------ */
/*  Shared helpers for the hand-built Chongqing landmarks              */
/* ------------------------------------------------------------------ */
import * as THREE from 'three';
import { makeCanvas, makeTexture, mergeAll, TAU } from './utils.js';

export function std(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.75, metalness: 0.05, ...extra });
}

/** Invisible raycast volume registered as a clickable landmark. */
export function addPick(ctx, geometry, x, y, z, landmarkId, rotY = 0) {
  const mat = new THREE.MeshBasicMaterial({ visible: false });
  const mesh = new THREE.Mesh(geometry, mat);
  mesh.position.set(x, y, z);
  mesh.rotation.y = rotY;
  mesh.userData.landmarkId = landmarkId;
  mesh.name = 'pick_' + landmarkId;
  ctx.scene.add(mesh);
  ctx.pickables.push(mesh);
  return mesh;
}

/** Warm paper-lattice window texture (drawn on canvas with code). */
export function makeLatticeTexture() {
  const S = 128;
  const { canvas, ctx } = makeCanvas(S, S);
  const g = ctx.createLinearGradient(0, 0, 0, S);
  g.addColorStop(0, '#ffe8b0');
  g.addColorStop(0.55, '#ffc56a');
  g.addColorStop(1, '#ef8a38');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  // soft inner glow per pane
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 2; j++) {
      const px = 14 + i * 36, py = 12 + j * 52;
      const pg = ctx.createRadialGradient(px + 14, py + 24, 2, px + 14, py + 24, 32);
      pg.addColorStop(0, 'rgba(255,252,230,0.95)');
      pg.addColorStop(1, 'rgba(255,190,90,0.0)');
      ctx.fillStyle = pg;
      ctx.fillRect(px - 6, py - 6, 40, 60);
    }
  }
  // timber lattice
  ctx.strokeStyle = '#3a2012';
  ctx.lineWidth = 7;
  ctx.strokeRect(3.5, 3.5, S - 7, S - 7);
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(0, S / 2); ctx.lineTo(S, S / 2);
  ctx.moveTo(S / 3, 0); ctx.lineTo(S / 3, S);
  ctx.moveTo((2 * S) / 3, 0); ctx.lineTo((2 * S) / 3, S);
  ctx.stroke();
  // tiny diamond motifs
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = 'rgba(70,36,18,0.8)';
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 4; j++) {
      const cx = 21 + (i % 3) * 36 + (j % 2) * 21, cy = 30 + j * 24;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 8); ctx.lineTo(cx + 8, cy); ctx.lineTo(cx, cy + 8); ctx.lineTo(cx - 8, cy);
      ctx.closePath();
      ctx.stroke();
    }
  }
  return makeTexture(canvas, { aniso: 4 });
}

/** Clock face for Liberation Monument (no hands — hands are real meshes). */
export function makeClockFaceTexture() {
  const S = 256;
  const { canvas, ctx } = makeCanvas(S, S);
  const c = S / 2;
  // face
  const g = ctx.createRadialGradient(c, c, 10, c, c, c);
  g.addColorStop(0, '#fffaf0');
  g.addColorStop(0.72, '#f6e7c8');
  g.addColorStop(1, '#dcbf8a');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(c, c, c - 10, 0, TAU); ctx.fill();
  // gold rim
  ctx.lineWidth = 14;
  ctx.strokeStyle = '#c89440';
  ctx.beginPath(); ctx.arc(c, c, c - 16, 0, TAU); ctx.stroke();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#7a5220';
  ctx.beginPath(); ctx.arc(c, c, c - 28, 0, TAU); ctx.stroke();
  // ticks
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * TAU;
    const major = i % 5 === 0;
    const r0 = c - 36, r1 = c - (major ? 58 : 46);
    ctx.strokeStyle = major ? '#3d2816' : 'rgba(70,46,24,0.55)';
    ctx.lineWidth = major ? 6 : 2.5;
    ctx.beginPath();
    ctx.moveTo(c + Math.sin(a) * r0, c - Math.cos(a) * r0);
    ctx.lineTo(c + Math.sin(a) * r1, c - Math.cos(a) * r1);
    ctx.stroke();
  }
  // numerals
  ctx.fillStyle = '#3a2412';
  ctx.font = '700 34px Georgia, "Noto Serif SC", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const nums = ['XII', 'III', 'VI', 'IX'];
  nums.forEach((n, i) => {
    const a = (i / 4) * TAU;
    ctx.save();
    ctx.translate(c + Math.sin(a) * (c - 88), c - Math.cos(a) * (c - 88));
    ctx.fillText(n, 0, 0);
    ctx.restore();
  });
  ctx.font = '600 20px "Noto Serif SC", serif';
  ctx.fillStyle = 'rgba(120,72,30,0.85)';
  ctx.fillText('重 庆', c, c + 70);
  const tex = makeTexture(canvas, { aniso: 8 });
  return tex;
}
