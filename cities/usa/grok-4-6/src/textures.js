import * as THREE from 'three';

function canvas(size, draw) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  draw(ctx, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

function n2(x, y) {
  const s = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  return s - Math.floor(s);
}

export function createTextures() {
  const stucco = canvas(256, (g, s) => {
    g.fillStyle = '#efe6d2';
    g.fillRect(0, 0, s, s);
    for (let i = 0; i < 9000; i++) {
      const x = Math.random() * s;
      const y = Math.random() * s;
      const v = 220 + Math.random() * 30;
      g.fillStyle = `rgba(${v},${v - 8},${v - 24},${0.08 + Math.random() * 0.12})`;
      g.fillRect(x, y, 2, 2);
    }
  });

  const brick = canvas(256, (g, s) => {
    g.fillStyle = '#5c2a24';
    g.fillRect(0, 0, s, s);
    const bw = 28;
    const bh = 12;
    for (let y = 0, row = 0; y < s; y += bh + 3, row++) {
      const off = row % 2 ? bw / 2 : 0;
      for (let x = -bw; x < s; x += bw + 3) {
        const r = 130 + n2(x, y) * 50;
        const gg = 48 + n2(x + 3, y) * 28;
        const b = 42 + n2(x, y + 2) * 18;
        g.fillStyle = `rgb(${r | 0},${gg | 0},${b | 0})`;
        g.fillRect(x + off, y, bw, bh);
      }
    }
  });
  brick.repeat.set(2, 2);

  const cobble = canvas(256, (g, s) => {
    g.fillStyle = '#6d6458';
    g.fillRect(0, 0, s, s);
    for (let y = 0, row = 0; y < s; y += 18, row++) {
      const off = row % 2 ? 12 : 0;
      for (let x = -10; x < s; x += 24) {
        const shade = 96 + n2(x, y) * 50;
        g.fillStyle = `rgb(${shade | 0},${(shade - 8) | 0},${(shade - 18) | 0})`;
        g.beginPath();
        g.ellipse(x + off + 10, y + 8, 10, 7, 0, 0, Math.PI * 2);
        g.fill();
      }
    }
  });
  cobble.repeat.set(8, 8);

  const wood = canvas(256, (g, s) => {
    g.fillStyle = '#3a2416';
    g.fillRect(0, 0, s, s);
    for (let y = 0; y < s; y += 18) {
      const tone = 72 + n2(2, y) * 28;
      g.fillStyle = `rgb(${tone + 30 | 0},${tone | 0},${tone - 20 | 0})`;
      g.fillRect(0, y, s, 16);
      g.strokeStyle = 'rgba(20,10,4,0.35)';
      g.beginPath();
      g.moveTo(0, y + 16);
      g.lineTo(s, y + 16);
      g.stroke();
      g.strokeStyle = 'rgba(90,50,20,0.15)';
      g.beginPath();
      g.moveTo(0, y + 4);
      for (let x = 0; x < s; x += 8) {
        g.lineTo(x, y + 4 + Math.sin(x * 0.2 + y) * 2);
      }
      g.stroke();
    }
  });
  wood.repeat.set(3, 1);

  const grass = canvas(256, (g, s) => {
    g.fillStyle = '#2f4a28';
    g.fillRect(0, 0, s, s);
    for (let i = 0; i < 7000; i++) {
      const x = Math.random() * s;
      const y = Math.random() * s;
      g.strokeStyle = `rgba(${40 + Math.random() * 40},${90 + Math.random() * 70},${40 + Math.random() * 20},0.7)`;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + (Math.random() - 0.5) * 3, y - 4 - Math.random() * 5);
      g.stroke();
    }
  });
  grass.repeat.set(6, 6);

  const ironLace = canvas(256, (g, s) => {
    g.clearRect(0, 0, s, s);
    g.strokeStyle = '#fff';
    g.fillStyle = '#fff';
    g.lineWidth = 5;
    g.strokeRect(6, 6, s - 12, s - 12);
    for (let x = 28; x < s; x += 42) {
      g.beginPath();
      g.moveTo(x, 8);
      g.lineTo(x, s - 8);
      g.stroke();
    }
    g.beginPath();
    g.moveTo(8, s * 0.55);
    g.lineTo(s - 8, s * 0.55);
    g.stroke();
    for (let x = 28; x < s - 10; x += 42) {
      g.beginPath();
      g.arc(x, s * 0.38, 11, 0, Math.PI * 2);
      g.stroke();
      g.beginPath();
      g.moveTo(x, s * 0.62);
      g.lineTo(x - 8, s * 0.78);
      g.lineTo(x, s * 0.7);
      g.lineTo(x + 8, s * 0.78);
      g.closePath();
      g.fill();
    }
  });
  ironLace.colorSpace = THREE.NoColorSpace;

  const clock = canvas(256, (g, s) => {
    g.fillStyle = '#f3ead8';
    g.beginPath();
    g.arc(s / 2, s / 2, 118, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#2a2218';
    g.lineWidth = 8;
    g.stroke();
    g.fillStyle = '#2a2218';
    g.font = '28px Palatino, serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    const romans = [
      [s / 2, 38, 'XII'],
      [s - 40, s / 2, 'III'],
      [s / 2, s - 38, 'VI'],
      [40, s / 2, 'IX']
    ];
    romans.forEach(([x, y, t]) => g.fillText(t, x, y));
    g.strokeStyle = '#2a2218';
    g.lineWidth = 6;
    g.beginPath();
    g.moveTo(s / 2, s / 2);
    g.lineTo(s / 2 + 4, 70);
    g.stroke();
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(s / 2, s / 2);
    g.lineTo(s / 2 + 50, s / 2 + 18);
    g.stroke();
    g.fillStyle = '#7a1c2b';
    g.beginPath();
    g.arc(s / 2, s / 2, 6, 0, Math.PI * 2);
    g.fill();
  });
  clock.wrapS = clock.wrapT = THREE.ClampToEdgeWrapping;

  const plaque = canvas(512, (g, s) => {
    g.fillStyle = '#2b2114';
    g.fillRect(0, 0, s, s);
    const grd = g.createLinearGradient(0, 0, s, s);
    grd.addColorStop(0, '#8a6a32');
    grd.addColorStop(0.5, '#e6c56a');
    grd.addColorStop(1, '#8a6a32');
    g.strokeStyle = grd;
    g.lineWidth = 14;
    g.strokeRect(22, 22, s - 44, s - 44);
    g.fillStyle = '#e6c56a';
    g.textAlign = 'center';
    g.font = 'bold 52px Palatino, serif';
    g.fillText('NEW ORLEANS', s / 2, 180);
    g.font = 'italic 32px Palatino, serif';
    g.fillText('The Crescent City', s / 2, 240);
    g.font = '22px Palatino, serif';
    g.fillStyle = '#c9a24a';
    g.fillText('A HANDCRAFTED MINIATURE', s / 2, 310);
    g.fillText('FRENCH QUARTER', s / 2, 350);
  });
  plaque.wrapS = plaque.wrapT = THREE.ClampToEdgeWrapping;

  const awning = canvas(64, (g, s) => {
    const stripe = 8;
    for (let x = 0; x < s; x += stripe) {
      g.fillStyle = x % 16 === 0 ? '#1f6b3a' : '#f3f0e4';
      g.fillRect(x, 0, stripe, s);
    }
  });
  awning.repeat.set(8, 1);

  const awningRed = canvas(64, (g, s) => {
    const stripe = 8;
    for (let x = 0; x < s; x += stripe) {
      g.fillStyle = x % 16 === 0 ? '#8b1e2d' : '#f3f0e4';
      g.fillRect(x, 0, stripe, s);
    }
  });
  awningRed.repeat.set(6, 1);

  const jazz = canvas(256, (g, s) => {
    g.fillStyle = '#140c08';
    g.fillRect(0, 0, s, s);
    g.fillStyle = '#e6c56a';
    g.font = 'bold 42px Palatino, serif';
    g.textAlign = 'center';
    g.fillText('LIVE', s / 2, 90);
    g.fillStyle = '#f0c014';
    g.font = 'bold 56px Palatino, serif';
    g.fillText('JAZZ', s / 2, 150);
    g.fillStyle = '#9b59c7';
    g.font = '20px Palatino, serif';
    g.fillText('NIGHTLY', s / 2, 190);
  });
  jazz.wrapS = jazz.wrapT = THREE.ClampToEdgeWrapping;

  const cafeSign = canvas(256, (g, s) => {
    g.fillStyle = '#1f6b3a';
    g.fillRect(0, 0, s, s);
    g.strokeStyle = '#f3f0e4';
    g.lineWidth = 8;
    g.strokeRect(10, 10, s - 20, s - 20);
    g.fillStyle = '#f3f0e4';
    g.textAlign = 'center';
    g.font = 'bold 28px Palatino, serif';
    g.fillText('CAFÉ DU MONDE', s / 2, 110);
    g.font = 'italic 20px Palatino, serif';
    g.fillText('Café au Lait & Beignets', s / 2, 155);
  });
  cafeSign.wrapS = cafeSign.wrapT = THREE.ClampToEdgeWrapping;

  const streetGreen = (name) =>
    canvas(256, (g, s) => {
      g.fillStyle = '#1d4d32';
      g.fillRect(0, 0, s, s);
      g.strokeStyle = '#f4ead6';
      g.lineWidth = 8;
      g.strokeRect(10, 70, s - 20, 116);
      g.fillStyle = '#f4ead6';
      g.textAlign = 'center';
      g.font = 'bold 32px Palatino, serif';
      g.fillText(name, s / 2, 140);
    });

  const paintingA = canvas(128, (g, s) => {
    g.fillStyle = '#f0e4c8';
    g.fillRect(0, 0, s, s);
    g.fillStyle = '#d4655a';
    g.fillRect(10, 40, s - 20, 30);
    g.fillStyle = '#3d7a7a';
    g.fillRect(0, 70, s, 40);
    g.fillStyle = '#f0c014';
    g.beginPath();
    g.arc(90, 28, 16, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#efe6d0';
    g.fillRect(48, 52, 18, 40);
    g.fillStyle = '#2a2218';
    g.fillRect(54, 36, 8, 16);
  });

  const paintingB = canvas(128, (g, s) => {
    g.fillStyle = '#9ec9ff';
    g.fillRect(0, 0, s, s);
    g.fillStyle = '#6b7a4e';
    g.fillRect(0, 70, s, 58);
    g.fillStyle = '#f3ead8';
    g.fillRect(20, 40, 30, 50);
    g.fillStyle = '#a6453d';
    g.fillRect(70, 50, 24, 40);
    g.fillStyle = '#c9a24a';
    g.beginPath();
    g.moveTo(0, 78);
    g.lineTo(s, 50);
    g.lineTo(s, 80);
    g.closePath();
    g.fill();
  });

  const glow = canvas(64, (g, s) => {
    const grd = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    grd.addColorStop(0, 'rgba(255,240,180,1)');
    grd.addColorStop(0.35, 'rgba(255,190,80,0.55)');
    grd.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, s, s);
  });
  glow.wrapS = glow.wrapT = THREE.ClampToEdgeWrapping;

  const leaf = canvas(64, (g, s) => {
    const grd = g.createRadialGradient(s / 2, s / 2, 4, s / 2, s / 2, s / 2);
    grd.addColorStop(0, '#8fbf5a');
    grd.addColorStop(0.5, '#3d6b32');
    grd.addColorStop(1, '#1c3318');
    g.fillStyle = grd;
    g.fillRect(0, 0, s, s);
  });

  const moss = canvas(64, (g, s) => {
    g.clearRect(0, 0, s, s);
    for (let i = 0; i < 80; i++) {
      g.fillStyle = `rgba(${120 + Math.random() * 40},${130 + Math.random() * 30},${80},0.55)`;
      g.fillRect(Math.random() * s, Math.random() * s, 3, 10 + Math.random() * 20);
    }
  });

  const water = canvas(256, (g, s) => {
    g.fillStyle = '#5c6844';
    g.fillRect(0, 0, s, s);
    for (let y = 0; y < s; y += 7) {
      g.strokeStyle = `rgba(210,190,120,${0.08 + (y % 14) * 0.004})`;
      g.beginPath();
      g.moveTo(0, y);
      for (let x = 0; x <= s; x += 8) {
        g.lineTo(x, y + Math.sin((x + y) * 0.12) * 3);
      }
      g.stroke();
    }
  });
  water.repeat.set(10, 4);

  const motto = canvas(512, (g, s) => {
    g.fillStyle = '#5c2d91';
    g.fillRect(0, 0, s, s);
    g.fillStyle = '#f0c014';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = 'bold 28px Palatino, serif';
    g.fillText('LAISSEZ LES BONS TEMPS ROULER', s / 2, s / 2);
  });
  motto.wrapS = motto.wrapT = THREE.ClampToEdgeWrapping;

  const fleur = canvas(128, (g, s) => {
    g.clearRect(0, 0, s, s);
    g.fillStyle = '#e6c56a';
    g.translate(s / 2, s / 2);
    g.beginPath();
    g.moveTo(0, -40);
    g.bezierCurveTo(18, -30, 22, -8, 8, 0);
    g.bezierCurveTo(28, 8, 16, 28, 0, 18);
    g.bezierCurveTo(-16, 28, -28, 8, -8, 0);
    g.bezierCurveTo(-22, -8, -18, -30, 0, -40);
    g.fill();
    g.fillRect(-4, 16, 8, 22);
  });

  return {
    stucco,
    brick,
    cobble,
    wood,
    grass,
    ironLace,
    clock,
    plaque,
    awning,
    awningRed,
    jazz,
    cafeSign,
    street: {
      royal: streetGreen('ROYAL ST'),
      bourbon: streetGreen('BOURBON ST'),
      chartres: streetGreen('CHARTRES'),
      decatur: streetGreen('DECATUR'),
      canal: streetGreen('CANAL ST'),
      stann: streetGreen('ST ANN')
    },
    paintingA,
    paintingB,
    glow,
    leaf,
    moss,
    water,
    fleur,
    motto
  };
}

export function makeStreetcarSign(text) {
  return canvas(256, (g, s) => {
    g.fillStyle = '#1a1a16';
    g.fillRect(0, 0, s, s);
    g.fillStyle = '#f4ead6';
    g.font = 'bold 42px Palatino, serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(text, s / 2, s / 2);
  });
}
