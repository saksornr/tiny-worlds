import { T, vec, between, pick, textPanel, palette as p, warmGlass, windowGlass, lanternLight, headlight } from './kit.js';
import { bench, lamp, tree } from './terrain.js';

const eave = '#263b39';
const tile = '#4a605b';
const railing = '#89563e';

function roof(kit, x, y, z, width, depth, rise = .78, trim = eave) {
  const nx = 14, nz = 12;
  const profile = (u, v) => y + rise * (1 - Math.pow(Math.abs(v), .55)) +
    .26 * Math.pow(Math.abs(u), 7) * (.47 + .53 * Math.abs(v)) +
    .13 * Math.pow(Math.abs(v), 11);
  const vertices = [], indices = [];
  for (let i = 0; i <= nx; i++) {
    const u = 2 * i / nx - 1;
    for (let j = 0; j <= nz; j++) {
      const v = 2 * j / nz - 1;
      vertices.push(x + u * width / 2, profile(u,v) + (i % 2 ? .025 : 0), z + v * depth / 2);
      if (i < nx && j < nz) {
        const a = i * (nz + 1) + j, b = a + nz + 1;
        indices.push(a,a+1,b,b,a+1,b+1);
      }
    }
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  kit.mesh(geometry,tile);
  for (const v of [-1,0,1]) {
    let last;
    for (let j = 0; j <= 10; j++) {
      const u = j / 5 - 1;
      const point = vec(x + u * width/2,profile(u,v) + .02,z + v * depth/2);
      if (last) kit.beam(last,point,v === 0 ? .071 : .048,trim);
      last = point;
    }
  }
  for (const u of [-1,1]) {
    let last;
    for (let j = 0; j <= 10; j++) {
      const v = j / 5 - 1;
      const point = vec(x + u * width/2, profile(u,v) + .035, z + v * depth/2);
      if (last) kit.beam(last,point,.054,trim);
      last = point;
    }
  }
  for (let k = 1; k < nx; k += 2) {
    const u = 2 * k / nx - 1;
    for (const side of [-1,1]) {
      const rows = [0,.16,.35,.62,.83,1];
      for (let j = 1; j < rows.length; j++) {
        const a = rows[j-1] * side, b = rows[j] * side;
        kit.beam(vec(x+u*width/2,profile(u,a)+.038,z+a*depth/2),vec(x+u*width/2,profile(u,b)+.038,z+b*depth/2),.019,'#52655e');
      }
    }
  }
}

function lantern(kit, x, y, z, size = .13) {
  kit.beam(vec(x,y,z),vec(x,y-.12,z),.012,p.wood);
  kit.ball(x,y-.16,z,size,size*1.07,size,lanternLight);
  kit.cylinder(x,y-.275,z,size*.33,.055,p.brass);
  kit.cylinder(x,y-.31,z,size*.12,.063,p.red);
}

function balcony(kit, x, y, z, width, depth) {
  kit.box(x,y+.014,z,width,.11,depth,p.wood);
  const front = z + depth / 2;
  for (const height of [.19,.38]) kit.box(x,y+height,front,width,.045,.045,railing);
  const count = Math.ceil(width / .32);
  for (let i = 0; i <= count; i++) kit.box(x-width/2+i*width/count,y+.235,front,.044,.36,.052,p.wood);
}

function inn(kit, { x, y, z, width, depth, height, sign, awning, awnings, rise }) {
  const face = z + depth/2;
  kit.box(x,y+height/2,z,width,height,depth,pick(['#9c6443','#9f674b','#bd8654','#ac6f48']));
  kit.box(x,y+.1,face,width+.09,.20,.11,p.wood);
  kit.box(x,y+height-.09,face,width+.16,.15,.17,p.wood);
  const count = Math.floor(width / .64);
  for (let i = 0; i <= count; i++) {
    const wx = x - width/2 + .11 + i*(width-.22)/count;
    kit.box(wx,y+height*.5,face+.045,.105,height,.15,p.wood);
    if (i === 0 || i === count) {
      kit.box(wx,y+height*.49,z-depth/2,.13,height,.13,p.wood);
      kit.box(wx,y+height*.48,face-.44,.12,height*.92,.11,p.wood);
    }
    if (i === count) continue;
    const pane = wx + (width-.22)/count/2;
    const lit = i % 3 !== 1 ? warmGlass : windowGlass;
    kit.box(pane,y+height*.53,face+.023,.42,height*.47,.065,lit);
    kit.box(pane,y+height*.53,face+.077,.028,height*.47,.032,p.wood);
    kit.box(pane,y+height*.54,face+.078,.42,.042,.038,p.wood);
    kit.box(pane,y+height*.28,face+.085,.49,.095,.102,p.brass);
  }
  for (const side of [-1,1]) {
    for (const dz of [-.61, .02, .61]) {
      kit.box(x+side*(width/2+.022),y+height*.55,z+dz,.055,.64,.36,windowGlass);
      kit.box(x+side*(width/2+.053),y+height*.55,z+dz,.043,.68,.042,p.wood);
    }
  }
  balcony(kit,x,y+.06,face+.29,width+.34,.63);
  roof(kit,x,y+height+.075,z,width+.65,depth+.76,rise);
  lantern(kit,x-width*.36,y+height-.04,face+.21);
  lantern(kit,x+width*.36,y+height-.04,face+.21);
  if (sign) {
    kit.box(x,y+height+.007,face+.101,width*.66,.31,.097,p.wood);
    textPanel(kit,sign,width*.65,.285,{x,y:y+height+.011,z:face+.155,font:'Noto Serif SC',color:'#f5d48b',background:'#593528',glowStrength:.54});
  }
  if (awning) {
    const canopy = new T.Group();
    canopy.position.set(x,y+.94,face+.45);
    canopy.rotation.x=.24;
    awnings.add(canopy);
    for (let i = 0; i < 8; i++) {
      kit.box((i-3.5)*width/9,0,0,width/9,.047,.65,i % 2 ? '#e5c377' : awning,canopy);
    }
  }
}

function hongyadong(scene,kit) {
  const awnings = new T.Group();
  scene.add(awnings);
  const tiers = [
    { y:1.77, z:10.13, count:8, left:-15.3, width:2.62, depth:2.35, height:2.12 },
    { y:4.13, z:8.01, count:8, left:-14.6, width:2.66, depth:2.39, height:2.05 },
    { y:6.49, z:5.99, count:7, left:-13.2, width:2.80, depth:2.58, height:2.18 },
    { y:8.96, z:3.96, count:5, left:-10.85, width:3.04, depth:2.55, height:2.02 },
  ];
  for (const [level,tier] of tiers.entries()) {
    const totalWidth = tier.count*(tier.width+.10);
    kit.box(tier.left+(totalWidth-tier.width)/2,tier.y-.16,tier.z+.49,totalWidth,.30,tier.depth+1.0,'#ad8f70');
    for (let i = 0; i < tier.count; i++) {
      const x = tier.left+i*(tier.width+.1);
      const z = tier.z + .13 * Math.cos(i * 1.3);
      const width = tier.width - (i%3===1 ? .15 : 0);
      const height = tier.height + .11 * Math.sin(i*2+level);
      const sign = level === 0 ? ({ 0:'山城', 2:'重庆小面',4:'火锅',6:'茶馆' })[i]
        : level === 2 && i === 4 ? '洪崖洞' : null;
      const awning = level === 0 && i % 2 === 0 ? pick(['#a14c3d','#496d5c','#b66546']) : null;
      inn(kit,{x,y:tier.y,z,width,depth:tier.depth,height,sign,awning,awnings,rise:.58+(i%4)*.062});
      if (level > 0) {
        for (const dx of [-width*.44,width*.44]) {
          kit.box(x+dx,tier.y-1.15,z+.94,.103,2.19,.14,p.wood);
          kit.beam(vec(x+dx,tier.y-.36,z+tier.depth/2),vec(x+dx,tier.y-1.24,z+.53),.043,railing);
        }
      }
    }
  }

  kit.box(-2.15,10.9,1.87,3.12,2.65,2.8,'#b57e55');
  inn(kit,{x:-2.15,y:11.81,z:1.87,width:3.24,depth:2.77,height:1.69,sign:'洪崖洞',rise:1.03});
  roof(kit,-2.15,12.24,1.87,4.0,3.48,.53);
  kit.cylinder(-2.15,14.88,1.87,.068,.62,p.brass);
  for (const x of [-16.9,6.0]) {
    kit.box(x,4.68,7.5,.48,5.8,.58,'#a8865e');
    for (let i = 0; i < 12; i++) kit.box(x,2.08+i*.44,7.81,.51,.07,.10,'#c7a77b');
  }
}

function block(kit, x, y, z, w, d, floors, options = {}) {
  const step = options.step ?? .78;
  const height = floors * step;
  const tone = options.tone ?? pick(['#c3b39b','#e5cdb0','#d4c3a5','#b8bbaa','#ccc6b5']);
  const trim = options.trim ?? pick(['#aea894','#e5d0ae','#ad987c','#9caa9d']);
  kit.box(x,y+height/2,z,w,height,d,tone);
  kit.box(x,y+.16,z,w+.24,.32,d+.22,trim);
  kit.box(x,y+height+.08,z,w+.28,.16,d+.28,trim);
  for (const side of [-1,1]) {
    const nx = Math.ceil(w / .78);
    const nz = Math.ceil(d / .83);
    for (let floor = 0; floor < floors; floor++) {
      const wy = y + (floor+.54)*step;
      for (let i = 0; i < nx; i++) {
        const wx = x-w/2+(i+.5)*w/nx;
        const wz = z+side*(d/2+.023);
        const glass = between(0,1) < .22 ? windowGlass : pick(['#667c78','#788b87','#5c6e68','#8e917c']);
        kit.box(wx,wy,wz,w/nx*.60,step*.46,.041,glass);
        if (options.balconies && i % 2 === 0) {
          kit.box(wx,wy-step*.24,wz+side*.12,w/nx*.71,.071,.26,trim);
          if (floor%3===1) kit.box(wx+.14,wy-.11,wz+side*.12,.13,.13,.16,'#e1dbbf');
        }
      }
      for (let i = 0; i < nz; i++) {
        const wz = z-d/2+(i+.5)*d/nz;
        const wx = x+side*(w/2+.024);
        kit.box(wx,wy,wz,.038,step*.44,d/nz*.53,i%4===0 ? windowGlass :'#718683');
      }
      if (floor % 3 === 2) kit.box(x,wy+.38,z,w+.08,.047,d+.09,trim);
    }
    kit.box(x+side*(w/2-.07),y+height/2,z+d/2+.018,.14,height,.084,trim);
    kit.box(x,y+height+.21,z+side*d/2,w+.16,.18,.09,tone);
    kit.box(x+side*w/2,y+height+.21,z,.09,.18,d+.14,tone);
  }
  kit.box(x+.18*w,y+height+.41,z-.19*d,w*.38,.65,d*.36,trim);
  if (!options.quiet) {
    kit.box(x-w*.18,y+height+.25,z+d*.14,.47,.30,.42,'#858b78');
    kit.cylinder(x+w*.27,y+height+.81,z-d*.22,.038,1.04,'#726f60');
  }
}

function liziba(kit) {
  const x = -28.15, z = 4.0, w = 5.5, d = 5.12;
  const tone = '#e3c5a4', trim = '#b68765';
  block(kit,x,3.36,z,w,d,5,{ tone:'#cfaa88',trim,step:.75,balconies:true,quiet:true });
  for (const side of [-1,1]) {
    kit.box(x,8.13,z+side*2.02,w,2.27,1.06,'#c6aa8c');
    kit.box(x,8.25,z+side*2.57,w+.13,1.44,.12,'#aa8d75');
    for (let i=0;i<7;i++) kit.box(x-2.28+i*.76,8.35,z+side*2.66,.63,.70,.065,i%3===0 ? warmGlass : '#597d79');
    kit.box(x,8.94,z+side*2.62,w+.31,.18,.26,'#a87857');
    kit.box(x,7.72,z+side*2.63,w+.07,.12,.16,p.cream);
    for (const entrance of [-1,1]) kit.box(x+entrance*(w/2-.11),8.15,z+side*1.26,.24,2.11,.31,p.cream);
  }
  block(kit,x,9.21,z,w,d,8,{ tone,trim,step:.76,balconies:true });
  kit.box(x,15.25,z,w+.22,.30,d+.15,'#c79872');
  textPanel(kit,'李子坝站',2.62,.44,{x,y:8.85,z:z+2.78,font:'Noto Serif SC',background:'#38564d',color:'#f4eacf',glowStrength:.48});
  kit.box(x,7.19,z,w, .31, 2.4,'#b6aea1');
  kit.box(x,9.08,z,w,.25,2.62,'#d0ab88');
}

function glassTower(kit, x, y, z, width, depth, height, lean, accent, crown = false) {
  const floors = Math.round(height/.68);
  for (let i=0; i<floors; i++) {
    const progress = (i+.5)/floors;
    const shift = lean * progress * progress;
    const band = height/floors;
    const wy = y+(i+.5)*band;
    const w = width*(1-.13*progress);
    const tint = ['#597b80','#63898b','#719295','#729597','#54777b'][i%5];
    kit.box(x+shift,wy,z,w,band,depth,tint);
    kit.box(x+shift,wy-band*.37,z,w+.08,.072,depth+.06,accent);
    for (const side of [-1,1]) {
      kit.box(x+shift+side*w*.476,wy,z,w*.061,band,depth+.11,accent);
      for (let rib=1; rib<=5; rib++) {
        const px = x+shift-w*.5+rib*w/6;
        kit.box(px,wy,z+side*(depth/2+.033),.053,band,.054,accent);
        if ((i*7+rib*3) % 19 === 3) kit.box(px+w/12,wy,z+side*(depth/2+.056),w*.115,band*.61,.04,windowGlass);
      }
    }
    for (const side of [-1,1]) {
      kit.box(x+shift+side*(w/2+.014),wy,z-depth*.20,.06,band,.055,accent);
      kit.box(x+shift+side*(w/2+.014),wy,z+depth*.20,.06,band,.055,accent);
    }
  }
  kit.box(x+lean,y+height+.10,z,width*.90,.21,depth+.12,accent);
  if (crown) {
    kit.box(x+lean,y+height+.31,z, width*.62,.42,depth*.65,'#adc4ba');
    kit.cylinder(x+lean+.24,y+height+.72,z,.060,1.1,p.white);
  }
}

function raffles(scene,kit,movingTrees) {
  kit.box(25.4,1.99,2.20,17.6,.61,8.4,'#d3c5a5');
  kit.box(25.4,2.46,2.20,16.6,.52,7.9,'#b9bda6');
  kit.box(25.4,2.68,2.20,16.3,.11,7.78,'#9da77e');
  for (const x of [18.7,23.3,27.9,32.5]) glassTower(kit,x,2.60,1.18,3.02,4.00,17.37,(x-25)*.076,'#c8d9c9');
  glassTower(kit,23.0,2.6,-3.4,3.76,3.39,24.2,1.08,'#bcd2c7',true);
  glassTower(kit,29.0,2.6,-1.90,3.86,3.39,25.0,1.49,'#c5d9cd',true);
  const vessel = [
    [16.23,1.13], [17.6,-.60], [29.0,-.68], [33.6,-.46],[35.47,.26],
    [36.4,1.18],[35.1,2.18],[32.7,2.74],[18.7,2.76],[17.2,2.22],
  ];
  for (let i=0;i<vessel.length;i++) {
    const [ax,az] = vessel[i], [bx,bz] = vessel[(i+1)%vessel.length];
    kit.beam(vec(ax,20.2,az),vec(bx,20.2,bz),.24,'#e7dfba');
    kit.beam(vec(ax,21.18,az),vec(bx,21.18,bz),.16,'#dbe6cb');
    for(let j=0;j<Math.ceil(Math.hypot(bx-ax,bz-az)/.59);j++){
      const count=Math.ceil(Math.hypot(bx-ax,bz-az)/.59);
      const x=T.MathUtils.lerp(ax,bx,j/count), z=T.MathUtils.lerp(az,bz,j/count);
      kit.box(x,20.69,z,.073,.95,.073,'#d3e0ca');
    }
  }
  kit.box(26.26,20.16,1.04,18.1,.39,2.94,'#d1d9c0');
  kit.box(26.29,20.64,1.04,17.2,.94,2.74,'#7a9c96');
  kit.box(26.28,21.19,1.06,18.18,.16,3.15,'#bdc7ac');
  for(let i=0;i<13;i++){
    const x=18.7+i*1.26;
    kit.box(x,20.73,2.51,.73,.61,.033,i%3===0 ? warmGlass : '#91aca2');
    kit.box(x,21.28,1.48,.65,.11,.72,'#8f9c6b');
    if(i%2===0) tree(scene,kit,x,21.33,1.52,.28,movingTrees,false);
  }
  for (let i=0;i<12;i++) {
    const x=18.7+i*1.24;
    kit.box(x,2.29,6.19,.85,.56,.06,i%3===0 ? windowGlass : '#5d736a');
  }
}

function streetFood(kit, x, y, z, shade) {
  kit.box(x,y+.46,z,.76,.85,.54,'#b98759');
  kit.box(x,y+.91,z,.92,.09,.64,p.cream);
  for(const offset of [-.29,.29]) {
    kit.cylinder(x+offset,y+1.12,z-.19,.024,.42,p.wood);
    kit.cylinder(x+offset,y+.22,z+.29,.11,.19,p.ink);
  }
  kit.leaf(x,y+1.34,z,.66,.16,.48,shade);
  kit.cylinder(x-.20,y+.98,z+.08,.088,.09,'#79786e');
  kit.cylinder(x+.06,y+.98,z+.08,.07,.09,'#d39760');
  for(const offset of [-.36,.32]) kit.cylinder(x+offset,y+.16,z+.92,.14,.31,'#ab533d');
}

function riversideShelter(kit,x,y,z) {
  kit.box(x,y+.1,z,2.85,.2,2.2,'#d0b58b');
  kit.box(x,y+.24,z,2.61,.10,1.95,'#c5aa82');
  for (const dx of [-1.04,1.04]) {
    for (const dz of [-.73,.73]) {
      kit.cylinder(x+dx,y+1.0,z+dz,.09,1.50,'#975841');
      kit.cylinder(x+dx,y+.34,z+dz,.14,.20,'#ad9476');
      lantern(kit,x+dx,y+1.67,z+dz+.13,.085);
    }
  }
  roof(kit,x,y+1.75,z,3.11,2.22,.64);
  bench(kit,x,y+.31,z-.54);
}

export function buildArchitecture(scene,kit,movingTrees) {
  const buildings = [
    [-43.0,5.21,-9.5,4.03,4.54,8],[-37.5,5.21,-10.0,3.59,4.75,13, '#d0cab7'],
    [-32,5.21,-8.9,4.28,4.28,15,'#d2b3a0'],[-26.7,5.21,-8.2,3.1,3.76,10],
    [-21.7,5.21,-8.0,3.7,3.4,13,'#b2b8a7'],[-15.8,5.21,-8.9,4.8,3.2,14,'#d1c6a9'],
    [-10.4,5.21,-7.1,3.1,3.4,16,'#c5c5b8'],[-5.6,5.21,-6.8,3.17,3.2,11,'#d4b89b'],
    [0.0,5.21,-5.6,3.69,3.7,9,'#b0b5a5'],[5.24,5.21,-4.35,4.26,4.3,13,'#c4bc9e'],
    [11.0,3.62,-3.8,4.1,3.24,9,'#bdc5b3'], [12,3.64,.33,2.8,2.6,5],
    [-43,5.21,-3.0,4.13,3.8,6],[-37.5,5.21,-1.7,4.9,4.1,8,'#cdb490'],
    [-30.3,5.21,-2.7,3.1,3.1,5],[-23.4,5.21,-1.45,3.1,3.65,7,'#d1c2a4'],
    [-18.7,5.21,-1.6,3.5,3.25,8,'#d4b899'],[-40.0,3.62,8.7,4.1,3.2,3,'#c4a480'],
    [-34.9,3.62,9.2,3.24,3.0,4,'#dfc59a'],[-33.5,3.63,2.38,2.9,1.95,2],
    [-22.8,3.62,7.45,2.8,2.12,3,'#e3bc7f'],[-18.7,3.62,5.4,2.8,2.83,4],
    [-44,2.45,-29.3,2.6,2.2,4],[-39.4,2.45,-30.0,3.3,2.6,7],[-32.2,2.45,-29.0,2.5,2.5,7],
    [-26.5,2.45,-29.4,3.5,2.9,6],[-20.8,2.45,-30.3,3.16,2.34,8],[-6.4,2.45,-30.2,3.2,2.62,6],
    [.3,2.45,-30.0,3.49,2.7,8],[6.2,2.45,-30.5,4.4,2.9,6],[20,2.45,-30.6,3.4,2.8,5],
    [27,2.45,-29.9,3.2,2.86,7],[38,2.45,-29.9,3.45,2.8,5],[42.6,2.45,-30.5,3.04,2.66,6],
  ];
  for(const [x,y,z,w,d,floors,tone] of buildings) block(kit,x,y,z,w,d,floors,{tone,balconies:z>-17,quiet:z < -25});
  hongyadong(scene,kit);
  liziba(kit);
  raffles(scene,kit,movingTrees);
  riversideShelter(kit,-21.7,2.21,34.32);
  riversideShelter(kit,27.75,1.90,33.82);
  for(const [x,z,shade] of [[-19.9,11.2,'#ae4c39'],[-20.7,11.8,'#667e56'],[12.85,8.25,'#c59052'],[23.3,10.22,'#ad553c'],[2.7,33.1,'#b7523b']]) {
    streetFood(kit,x,z>30 ? 2.16 : 1.78,z,shade);
  }
  for (const [x,z] of [[-33,13.9],[-21,13.1],[21,7.2],[31.6,5.4],[-13,33.2],[-7,32.8]]) bench(kit,x,z>30 ? 2.21 : 1.73,z);
  for (const [x,z] of [[-45.0,12],[-20.3,12.6],[30.4,8.15],[-33.2,33.9]]) lamp(kit,x,z>30 ? 2.21 : 1.73,z,1.48,headlight);
}
