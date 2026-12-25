// Giant everyday things on the scholar's desk, for scale: a celadon teacup
// still steaming, a brush on its mountain rest, an ink stone and a sheet of
// rice paper with a Tang poem and a red seal.
import * as THREE from 'three';
import { GeoBag, mat, canvasTexture, TAU } from './util.js';
import { TABLE_Y } from './terrain.js';
import { MAT } from './materials.js';

export function buildDeskProps() {
  const group = new THREE.Group();
  const bag = new GeoBag();
  const glossy = new GeoBag();
  // --- Teacup on a saucer.
  const cx = 46, cz = 10;
  const cupPts = [[0, 0], [2.4, 0], [2.6, 0.3], [3.3, 1.2], [4.4, 3.6], [5.0, 5.6], [5.15, 5.8], [4.9, 5.8], [4.7, 5.5], [4.15, 3.7], [3.1, 1.6], [0, 1.5]].map(([x, y]) => new THREE.Vector2(x, y));
  glossy.add(new THREE.LatheGeometry(cupPts, 48), 0x8fb5a2, { matrix: mat(cx, TABLE_Y + 0.6, cz) });
  const saucer = [[0, 0], [4.5, 0], [6.8, 0.4], [7.3, 0.75], [7.0, 0.8], [4.5, 0.55], [0, 0.6]].map(([x, y]) => new THREE.Vector2(x, y));
  glossy.add(new THREE.LatheGeometry(saucer, 48), 0x8fb5a2, { matrix: mat(cx, TABLE_Y, cz) });
  const tea = new THREE.CircleGeometry(4.55, 40).rotateX(-Math.PI / 2);
  const teaMesh = new THREE.Mesh(tea, new THREE.MeshStandardMaterial({ color: 0x6a3a12, roughness: 0.08, metalness: 0 }));
  teaMesh.position.set(cx, TABLE_Y + 0.6 + 4.6, cz);
  group.add(teaMesh);
  // A floating tea leaf.
  bag.add(new THREE.SphereGeometry(0.6, 8, 4).scale(1, 0.08, 0.4), 0x3a5a1a, { matrix: mat(cx + 1.2, TABLE_Y + 0.6 + 4.63, cz - 0.6, 0, 0.7, 0) });

  // --- Brush rest shaped like five mountain peaks, with a brush.
  const bx = -44, bz = 2;
  const rest = new THREE.Shape();
  rest.moveTo(-6, 0);
  const peaks = [[-4.8, 2.2], [-3.4, 1.2], [-1.8, 3.4], [0, 1.4], [1.8, 4.2], [3.4, 1.3], [4.8, 2.6], [6, 0]];
  let px = -6;
  for (const [x, y] of peaks) { rest.quadraticCurveTo((px + x) / 2, y + 0.6, x, y); px = x; }
  rest.lineTo(-6, 0);
  const restG = new THREE.ExtrudeGeometry(rest, { depth: 1.6, bevelEnabled: true, bevelSize: 0.2, bevelThickness: 0.2, bevelSegments: 2, curveSegments: 6 });
  restG.translate(0, 0, -0.8);
  bag.add(restG, 0x2e3a36, { matrix: mat(bx, TABLE_Y, bz, 0, 0.35, 0) });
  // Brush: bamboo handle, brass ferrule, ink-black tip resting in the valleys.
  const brush = new THREE.Group();
  const bb = new GeoBag();
  bb.add(new THREE.CylinderGeometry(0.42, 0.48, 18, 12).rotateZ(Math.PI / 2), 0xc79a5a);
  for (let k = -3; k <= 3; k++) bb.add(new THREE.CylinderGeometry(0.5, 0.5, 0.25, 12).rotateZ(Math.PI / 2), 0xa8783e, { matrix: mat(k * 2.6, 0, 0) });
  bb.add(new THREE.CylinderGeometry(0.55, 0.55, 1.2, 12).rotateZ(Math.PI / 2), 0x8a6a2a, { matrix: mat(9.4, 0, 0) });
  bb.add(new THREE.ConeGeometry(0.55, 3.2, 14).rotateZ(-Math.PI / 2), 0x151515, { matrix: mat(11.6, 0, 0) });
  bb.add(new THREE.TorusGeometry(0.4, 0.08, 6, 12), 0x8a2a1a, { matrix: mat(-9.2, 0, 0, 0, Math.PI / 2, 0) });
  const bm = new THREE.Mesh(bb.build(), MAT.glossy); bm.castShadow = true; bm.receiveShadow = true;
  brush.add(bm);
  brush.position.set(bx - 1, TABLE_Y + 3.0, bz + 0.2); brush.rotation.set(0, 0.35, -0.07);
  group.add(brush);

  // --- Ink stone with a pool of ink.
  const ix = -40, iz = -12;
  bag.add(new THREE.BoxGeometry(9, 1.4, 6).translate(0, 0.7, 0), 0x24262a, { matrix: mat(ix, TABLE_Y, iz, 0, -0.25, 0) });
  const ink = new THREE.Mesh(new THREE.CircleGeometry(1.9, 32).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.05 }));
  ink.position.set(ix - 1.8 * Math.cos(-0.25), TABLE_Y + 1.41, iz + 1.8 * Math.sin(-0.25) * -1);
  group.add(ink);
  bag.add(new THREE.BoxGeometry(1.0, 1.3, 3.2).translate(0, 0.65, 0), 0x101010, { matrix: mat(ix + 2.2, TABLE_Y + 1.4, iz - 0.2, 0, -0.25, 0.25) });

  // --- Rice paper with a poem and seal.
  const paperTex = canvasTexture(768, 1024, drawPoem);
  const paper = new THREE.Mesh(new THREE.PlaneGeometry(17, 22.6).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: paperTex, roughness: 0.9 }));
  paper.position.set(-46, TABLE_Y + 0.03, 22); paper.rotation.y = 0.22;
  paper.receiveShadow = true;
  group.add(paper);
  if (document.fonts?.load) document.fonts.load('40px "Ma Shan Zheng"', '春眠不觉晓').then(() => { drawPoem(paperTex.image.getContext('2d'), 768, 1024); paperTex.needsUpdate = true; }).catch(() => {});
  // A red seal block standing beside it.
  bag.add(new THREE.BoxGeometry(2.2, 3.6, 2.2).translate(0, 1.8, 0), 0x9a2618, { matrix: mat(-35.5, TABLE_Y, 25, 0, 0.5, 0) });
  bag.add(new THREE.SphereGeometry(1.1, 12, 8).scale(1, 0.7, 1), 0x9a2618, { matrix: mat(-35.5, TABLE_Y + 3.6, 25) });

  const m1 = new THREE.Mesh(bag.build(), MAT.world); m1.castShadow = true; m1.receiveShadow = true;
  const m2 = new THREE.Mesh(glossy.build(), MAT.glossy); m2.castShadow = true; m2.receiveShadow = true;
  group.add(m1, m2);
  return { group, steamSrc: new THREE.Vector3(cx, TABLE_Y + 5.6, cz), teaMesh };
}

function drawPoem(g, w, h) {
  // Rice paper with soft fibres.
  g.fillStyle = '#efe6d2'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 1400; i++) {
    g.strokeStyle = `rgba(170,150,110,${Math.random() * 0.08})`; g.lineWidth = Math.random() * 1.2;
    const x = Math.random() * w, y = Math.random() * h, a = Math.random() * TAU, l = 4 + Math.random() * 18;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
  }
  // 孟浩然《春晓》, written in vertical columns right to left.
  const cols = ['春眠不觉晓', '处处闻啼鸟', '夜来风雨声', '花落知多少'];
  const font = '"Ma Shan Zheng","STKaiti","KaiTi","Kaiti SC","Noto Serif CJK SC",serif';
  g.fillStyle = '#1b1a18'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `112px ${font}`;
  cols.forEach((c, ci) => { [...c].forEach((ch, k) => g.fillText(ch, w - 150 - ci * 150, 150 + k * 140)); });
  g.font = `44px ${font}`;
  g.fillText('孟浩然', 120, 760);
  // Red seal: 南北阁
  g.fillStyle = '#b3261e'; g.fillRect(70, 820, 110, 150);
  g.fillStyle = '#efe6d2'; g.font = `44px ${font}`;
  ['南', '北', '阁'].forEach((ch, k) => g.fillText(ch, 125, 852 + k * 44));
}
