import * as THREE from 'three';
import { seededRandom, sign, standard, tube } from './model.js';
import { between, islandHeight, landHeight, marinHeight, strip } from './terrain.js';

const roadbed = '#646b67';
const sidewalk = '#d5c5a6';
const marking = '#f1e0b0';
const roofDark = '#4d5555';
const ivory = '#f3deaf';
const bark = '#71563f';
const parkGreens = ['#516f50', '#648252', '#769158', '#869c60', '#a0aa67'];
const houseColors = ['#d79073', '#dbaf7c', '#adc3a8', '#e8c58f', '#8faeae', '#d3a9a4', '#e1c9a3', '#c2aa90'];
const pick = (palette, random) => palette[Math.floor(random() * palette.length)];

export const landmarks = [
  { id: 'bridge', name: 'Golden Gate Bridge', district: 'Golden Gate Strait', marker: [-44.2, 20.8, -31.7], view: [-44, 6, -24], zoom: 2.02, fact: 'International Orange stretches across the strait. Look for the twin towers, the curved cables, and the tiny traffic moving beneath them.' },
  { id: 'painted', name: 'Painted Ladies', district: 'Alamo Square', marker: [-9.8, 11.5, 24.5], view: [-10, 3, 24], zoom: 2.32, fact: 'Pastel Victorian houses line Steiner Street. Their bay windows and gingerbread trim face a lawn with a view of downtown.' },
  { id: 'coit', name: 'Coit Tower', district: 'Telegraph Hill', marker: [15, 16.25, -7], view: [14, 6, -5], zoom: 2.30, fact: 'The fluted tower rises above Telegraph Hill, where steep stairways and little gardens descend toward the waterfront.' },
  { id: 'ferry', name: 'Ferry Building', district: 'The Embarcadero', marker: [42.2, 13.3, 10], view: [40, 3, 10], zoom: 2.18, fact: 'A clock tower marks the meeting of Market Street and the bay. Ferries round the piers while people pass the waterfront stalls.' },
  { id: 'island', name: 'Alcatraz Island', district: 'San Francisco Bay', marker: [12.1, 8.1, -33], view: [12, 3, -33], zoom: 2.42, fact: 'The Rock sits out in the bay. Look for the lighthouse, the pale cellhouse, and the little landing below the bluff.' },
];

export function buildCity(root, model) {
  const random = seededRandom(78);
  const glass = standard('#3d5c62', { emissive: '#e9a04f', emissiveIntensity: 0.08 });
  const brightGlass = standard('#667c78', { emissive: '#ffd080', emissiveIntensity: 0.22 });
  const bulbs = standard('#ffe3aa', { emissive: '#ffad60', emissiveIntensity: 0.52 });
  const foliage = [];
  const routes = [[-38, -10, 39], [-24, -13, 39], [-10, -14, 39], [5, -11, 39], [18, -11, 39], [31, -8, 39]];
  const cross = [[-8, -48, 35], [5, -50, 41], [17, -51, 44], [30, -51, 44], [39, -42, 40]];

  function street(x1, z1, x2, z2, wide = 2.65) {
    const points = between(x1, z1, x2, z2);
    strip(model, points, wide + 1.05, sidewalk, landHeight, 0.106);
    strip(model, points, wide, roadbed, landHeight, 0.151);
    const length = Math.hypot(x2 - x1, z2 - z1);
    for (let i = 2; i < length - 2; i += 3.4) {
      const tx = distance => x1 + (x2-x1) * distance / length;
      const tz = distance => z1 + (z2-z1) * distance / length;
      if (routes.some(([axis]) => z1 === z2 && Math.abs(axis - tx(i)) < 2.05) ||
          cross.some(([axis]) => x1 === x2 && Math.abs(axis - tz(i)) < 2.05)) continue;
      strip(model, between(tx(i), tz(i), tx(i + 0.9), tz(i + 0.9)), 0.075, marking, landHeight, 0.19);
    }
  }

  for (const [x, start, end] of routes) street(x, start, x, end, x === 5 ? 2.9 : 2.46);
  for (const [z, start, end] of cross) street(start, z, end, z, z === 17 ? 3.2 : 2.55);
  street(40, -2, 44, 30, 2.9);
  street(-52, -6, -45, 5, 2.5);

  for (const z of [-8, 5, 17, 30]) {
    for (const x of [-24, -10, 5, 18, 31]) {
      for (let stripe = -1; stripe <= 1; stripe += 0.48) {
        strip(model, between(x + stripe, z + 1.55, x + stripe, z + 2.05), 0.16, '#e8dcc1', landHeight, 0.19);
      }
    }
  }
  for (const offset of [-0.72,-0.37,0.37,0.72]) {
    strip(model, between(5 + offset, -10, 5 + offset, 38), 0.075, '#abb2a3', landHeight, 0.21);
  }
  for (const offset of [-0.72,-0.37,0.37,0.72]) {
    strip(model, between(-38, 5 + offset, 5, 5 + offset), 0.075, '#a7aea1', landHeight, 0.215);
  }

  function tree(x, z, size = 1, elevation = landHeight, variant = 'broad') {
    const y = elevation(x,z);
    const color = pick(parkGreens, random);
    const lighter = pick(parkGreens.slice(2), random);
    model.stamp('cylinder', bark, x, y + size * 0.76, z, size * 0.15, size * 1.55, size * 0.16);
    if (variant === 'cypress') {
      model.stamp('ball', color, x + 0.09 * size, y + 1.98 * size, z, size * 0.86, size * 2.65, size * 0.89, 0, 0, -0.10);
      model.stamp('ball', lighter, x + 0.27 * size, y + 2.67 * size, z + 0.08, size * 0.62, size * 1.65, size * 0.63, 0, 0, -0.16);
      return;
    }
    if (variant === 'pine') {
      for (let tier = 0; tier < 3; tier++) {
        model.stamp('cone', tier % 2 ? lighter : color, x, y + size * (1.53 + tier * 0.53), z, size * (1.46 - tier * 0.28), size * 1.50, size * (1.44 - tier * 0.28), 0, tier, 0);
      }
      return;
    }
    if (variant === 'palm') {
      const crown = new THREE.Group();
      crown.position.set(x, y + size * 1.68, z);
      const material = model.mat('#5c8258');
      const geometry = new THREE.SphereGeometry(0.5, 9, 5);
      for (let i = 0; i < 7; i++) {
        const phase = i * Math.PI * 2 / 7;
        const leaf = new THREE.Mesh(geometry, material);
        leaf.position.set(Math.sin(phase) * size * 0.40, 0.07 * size, Math.cos(phase) * size * 0.40);
        leaf.rotation.set(0.31, phase, 0, 'YXZ');
        leaf.scale.set(size * 0.28, size * 0.12, size * 1.23);
        leaf.castShadow = true;
        crown.add(leaf);
      }
      root.add(crown);
      foliage.push(crown);
      return;
    }
    model.stamp('ball', color, x, y + size * 1.61, z, size * 1.38, size * 1.25, size * 1.25);
    model.stamp('ball', lighter, x - size * 0.31, y + size * 1.90, z - size * 0.18, size, size * 1.04, size * 0.96, 0, x, 0);
    model.stamp('ball', color, x + size * 0.37, y + size * 1.69, z + size * 0.10, size * 0.90, size * 0.94, size * 0.81);
  }

  function bench(x, z, angle = 0, elevation = landHeight) {
    const y = elevation(x, z);
    for (const side of [-1, 1]) {
      model.stamp('box', '#4a574b', x + Math.cos(angle) * side * 0.34, y + 0.15, z - Math.sin(angle) * side * 0.34, 0.075, 0.30, 0.35, 0, angle);
    }
    model.stamp('box', '#b37c53', x, y + 0.32, z, 0.99, 0.08, 0.37, 0, angle);
    model.stamp('box', '#b37c53', x - 0.16 * Math.sin(angle), y + 0.53, z - 0.16 * Math.cos(angle), 0.99, 0.17, 0.064, 0, angle);
  }

  function lamp(x, z, elevation = landHeight, size = 1) {
    const y = elevation(x, z);
    model.stamp('cylinder', '#39494a', x, y + 0.14 * size, z, 0.26 * size, 0.28 * size, 0.26 * size);
    model.stamp('cylinder', '#39494a', x, y + 0.75 * size, z, 0.11 * size, 1.5 * size, 0.11 * size);
    model.stamp('ball', bulbs, x, y + 1.57 * size, z, 0.30 * size, 0.32 * size, 0.30 * size, 0, 0, 0, false);
    model.stamp('cone', '#39494a', x, y + 1.76 * size, z, 0.33 * size, 0.15 * size, 0.33 * size);
  }

  function victorian(x, z, width, depth, height, color, lady = false, turn = false) {
    const y = landHeight(x, z);
    const face = turn ? -1 : 1;
    const front = z + face * depth / 2;
    const trim = lady ? '#fae7c6' : '#e8dace';
    const bay = turn ? -0.52 : 0.52;
    model.stamp('box', '#a1957e', x, y + 0.08, z, width + 0.13, 0.68, depth + 0.12);
    model.stamp('box', color, x, y + height / 2, z, width, height, depth);
    model.stamp('box', roofDark, x, y + height + 0.08, z, width + 0.19, 0.17, depth + 0.22);
    model.stamp('gable', roofDark, x, y + height + 0.65, z, width + 0.18, 1.13, depth + 0.23);
    model.stamp('gable', trim, x, y + height + 0.51, front + face * 0.12, width + 0.10, 0.91, 0.11);
    model.stamp('gable', color, x, y + height + 0.44, front + face * 0.187, width * 0.69, 0.69, 0.075);
    model.stamp('box', '#896a5a', x - width * 0.27, y + height + 0.68, z - 0.55, 0.38, 1.00, 0.43);
    model.stamp('box', trim, x, y + height + 0.43, front + face * 0.24, 0.41, 0.39, 0.06);
    model.stamp('box', glass, x, y + height + 0.43, front + face * 0.28, 0.28, 0.27, 0.045, 0, 0, 0, false);
    model.stamp('box', color, x + bay, y + height * 0.54, front + face * 0.18, width * 0.42, height * 0.76, 0.48);
    for (const floor of [0.33, 0.64, 0.86]) {
      const wy = y + height * floor;
      model.stamp('box', trim, x, wy - 0.31, front + face * 0.027, width + 0.06, 0.08, 0.12);
      model.stamp('box', trim, x + bay, wy - 0.29, front + face * 0.39, width * 0.49, 0.10, 0.17);
      for (const offset of [-0.22, 0.22]) {
        model.stamp('box', trim, x + bay + offset, wy, front + face * 0.416, 0.39, 0.58, 0.08);
        model.stamp('box', pick([glass, brightGlass, glass], random), x + bay + offset, wy, front + face * 0.47, 0.26, 0.43, 0.045, 0, 0, 0, false);
      }
      if (floor > 0.33) {
        model.stamp('box', trim, x - bay * 1.34, wy, front + face * 0.035, 0.54, 0.65, 0.08);
        model.stamp('box', brightGlass, x - bay * 1.34, wy + 0.01, front + face * 0.085, 0.37, 0.48, 0.035, 0, 0, 0, false);
      }
    }
    for (const side of [-1, 1]) {
      model.stamp('box', trim, x + side * width * 0.47, y + height * 0.52, front + face * 0.036, 0.105, height * 0.96, 0.10);
      for (const floor of [0.39,0.70]) {
        for (const end of [-1,1]) {
          const wz = z + end * depth * 0.23;
          model.stamp('box', trim, x + side * (width / 2 + 0.016), y + height * floor, wz, 0.049, 0.58, 0.44, 0, 0, 0, false);
          model.stamp('box', glass, x + side * (width / 2 + 0.048), y + height * floor, wz, 0.028, 0.43, 0.30, 0, 0, 0, false);
        }
      }
    }
    model.stamp('box', '#4b5d56', x - bay * 1.32, y + 0.78, front + face * 0.035, 0.58, 1.13, 0.09);
    model.stamp('box', trim, x - bay * 1.32, y + 1.36, front + face * 0.13, 0.77, 0.13, 0.26);
    for (let step = 0; step < 3; step++) {
      model.stamp('box', '#beaa91', x - bay * 1.32, y + 0.095 + step * 0.07, front + face * (0.54 - step * 0.15), 0.78, 0.15 + step * 0.15, 0.33);
    }
    if (lady) {
      model.stamp('box', '#f0e0c0', x, y + 0.63, front + face * 0.48, width * 0.88, 0.09, 0.09);
      for (let p = -0.39; p < 0.43; p += 0.13) {
        model.stamp('box', '#f0e0c0', x + p * width, y + 0.41, front + face * 0.48, 0.045, 0.42, 0.045);
      }
    }
  }

  function building(x, z, width, depth, height, color, tower = false) {
    const y = landHeight(x, z);
    model.stamp('box', '#a79e87', x, y + 0.13, z, width + 0.13, 0.72, depth + 0.13);
    model.stamp('box', color, x, y + height / 2, z, width, height, depth);
    model.stamp('box', tower ? '#a7a398' : '#807b72', x, y + height + 0.09, z, width + 0.18, 0.18, depth + 0.18);
    model.stamp('box', color, x + 0.22, y + height + 0.33, z - 0.32, width * 0.48, 0.46, depth * 0.45);
    for (let floor = 0.80; floor < height - 0.42; floor += tower ? 0.93 : 1.08) {
      const windowY = y + floor;
      for (const side of [-1, 1]) {
        for (let wx = -width / 2 + 0.48; wx <= width / 2 - 0.33; wx += 0.73) {
          model.stamp('box', random() < 0.38 ? brightGlass : glass,
            x + wx, windowY, z + side * (depth / 2 + 0.014), 0.42, 0.54, 0.045, 0, 0, 0, false);
        }
        for (let wz = -depth / 2 + 0.45; wz <= depth / 2 - 0.35; wz += 0.74) {
          model.stamp('box', random() < 0.34 ? brightGlass : glass,
            x + side * (width / 2 + 0.014), windowY, z + wz, 0.045, 0.53, 0.39, 0, 0, 0, false);
        }
      }
      if (tower) {
        model.stamp('box', color, x, windowY - 0.38, z, width + 0.08, 0.12, depth + 0.08, 0, 0, 0, false);
      }
    }
    if (!tower) {
      const stripe = pick(['#aa594e', '#628071', '#52788a', '#bc7c50'], random);
      model.stamp('box', stripe, x, y + 1.04, z + depth / 2 + 0.28, width * 0.84, 0.12, 0.66, -0.14);
      for (let i = -width * 0.37; i < width * 0.38; i += 0.34) {
        model.stamp('box', ivory, x + i, y + 1.065, z + depth / 2 + 0.30, 0.13, 0.12, 0.60, -0.14);
      }
    }
  }

  // The avenues alternate between tightly spaced row houses, small yards, and corner shops.
  for (const z of [-3.9, 0.95, 9.6, 13.2, 22, 25.8, 34.6]) {
    for (const x of [-34, -30.5, -27, -20.4, -16.7, -13, -6.3, -2.4, 1.4, 8.8, 12.1, 15.3, 21.7, 25.3, 28.5, 34.8, 38.0]) {
      if ((z >= 21 && z <= 35 && x >= -21 && x <= 4) ||
          (x >= 12 && x <= 16 && z < 2) || (x >= 21 && x <= 29 && z >= 8 && z < 17) ||
          (x >= 34 && z < 1) || (x >= 37 && z > 29) || random() < 0.11) continue;
      if (random() < 0.14) {
        tree(x, z, 0.68 + random() * 0.24);
      } else if (x > 20 || random() > 0.72) {
        const height = x > 20 && z < 26 ? 4.1 + random() * 4.1 : 2.4 + random() * 1.1;
        building(x, z, 2.55 + random() * 0.34, 2.55 + random() * 0.32, height, pick(houseColors, random));
      } else {
        victorian(x, z, 2.42 + random() * 0.34, 2.55 + random() * 0.2, 2.85 + random() * 1.50, pick(houseColors, random), false, [-3.9, 9.6, 22].includes(z));
      }
    }
  }

  const paintedColors = ['#84a9a6', '#d4a374', '#99aeb5', '#dd9d96', '#dfbe87', '#a2b797', '#c88b75'];
  paintedColors.forEach((color, i) => {
    victorian(-20.2 + i * 3.11 + (i > 2 ? 1.35 : 0), 25.75, 2.64, 3.32, 4.45 + (i % 3) * 0.22, color, true);
  });

  for (const x of [-22,-5.8,-1.7,2.7]) {
    tree(x, 27.8, 0.76, landHeight, 'cypress');
  }
  for (const x of [-20.5, -16.5, -12.5, -8.2, -4, 0.4]) {
    tree(x, 37, 0.79 + random() * 0.43);
  }
  for (const x of [-19.5,-12.3,-3.8]) bench(x, 32.55, Math.PI);
  strip(model, between(-22, 33.5, 2.2, 33.5), 0.62, '#d4be92', landHeight, 0.10);
  strip(model, between(-13.1, 33.5, -13.1, 38.5), 0.58, '#d4be92', landHeight, 0.10);
  for (const [x,z,color] of [[-17.2,35.35,'#c7866b'], [-7.24,36.15,'#e2c78e'], [-5.85,35.57,'#8da7a2']]) {
    const y = landHeight(x,z);
    model.stamp('box', color, x, y + 0.085, z, 1.08, 0.035, 0.78, 0, -0.13, 0, false);
    for (let i = -0.29; i <= 0.3; i += 0.29) {
      model.stamp('box', '#e7dabe', x + i, y + 0.107, z, 0.045, 0.018, 0.76, 0, -0.13, 0, false);
    }
    model.stamp('box', '#ae865b', x - 0.23, y + 0.18, z + 0.21, 0.23, 0.18, 0.18);
  }
  for (let i = 0; i < 44; i++) {
    const x = -22.1 + random() * 25.8;
    const z = 37.95 + random() * 0.45;
    model.stamp('ball', pick(['#e5b26b','#d69273','#eee0b9'],random), x, landHeight(x,z) + 0.14, z, 0.17, 0.23, 0.20, 0, 0, 0, false);
  }
  const squareSign = sign('ALAMO SQUARE', 3.05, 0.56, { size: 53 });
  squareSign.position.set(-15.4, landHeight(-15.4, 32.2) + 0.77, 32.2);
  root.add(squareSign);
  for (const x of [-16.65, -14.16]) model.stamp('cylinder', bark, x, squareSign.position.y - 0.38, 32.19, 0.075, 0.78, 0.075);

  // Presidio, with groves, paths, low buildings, and a trail leading toward the bridge.
  for (let i = 0; i < 88; i++) {
    const x = -54.7 + random() * 14.3;
    const z = -5.6 + random() * 43;
    if (cross.some(([streetZ]) => Math.abs(streetZ - z) < 1.9) ||
        (z < 4 && x < -50.8 + z * 0.16 && x > -55.5) ||
        (z < 4 && Math.abs(x - (-52 + (z + 6) * 7 / 11)) < 1.8) ||
        (z < 1 && x > -52 && x < -47) ||
        (z > 10 && z < 28 && x < -47 && x > -52)) continue;
    tree(x, z, 0.74 + random() * 0.63, landHeight, pick(['broad', 'pine', 'cypress'], random));
  }
  strip(model, between(-49, 7, -49, 36), 0.77, '#d2be91', landHeight);
  strip(model, between(-54, 30, -42, 24), 0.54, '#d2be91', landHeight);
  building(-43.7, 11.2, 4.1, 3.5, 2.3, '#d9bd8d');
  building(-43.7, 23.3, 4.0, 3.5, 2.55, '#cb9d7f');
  for (const [x, z] of [[-50, 12], [-50, 22], [-49, 34], [-33.2, -11.2], [-26, -13]]) bench(x, z, Math.PI / 2);
  for (const z of [-6, 2, 8, 14, 19.4, 27.7, 32.8, 37.2]) {
    for (const x of [-36.15, -22.25, -8.15, 6.95, 19.85, 32.85]) {
      if (random() < 0.64) lamp(x, z, landHeight, 0.80);
      else tree(x, z, 0.61 + random() * 0.19);
    }
  }

  // Downtown silhouettes and the Transamerica Pyramid.
  building(22.25, 10.25, 4.1, 4.1, 10.5, '#879c9b', true);
  building(28.25, 12.1, 4.5, 4.7, 12.9, '#a1a3a0', true);
  building(34.7, 22.6, 4.2, 3.6, 9.8, '#91a3a1', true);
  building(27.8, 21.4, 3.2, 3.4, 8.7, '#bdad90', true);
  const px = 25.7;
  const pz = 8.15;
  const py = landHeight(px,pz);
  model.stamp('box', '#ded2b8', px, py + 1.25, pz, 4.25, 2.5, 4.25);
  model.stamp('box', '#eae0c7', px, py + 2.57, pz, 4.5, 0.30, 4.52);
  const pyramid = new THREE.CylinderGeometry(0.16, 3.07, 15.9, 4, 1, false, Math.PI / 4);
  model.mesh(pyramid, '#e9dfc7').position.set(px, py + 10.65, pz);
  for (let i = 0; i < 15; i++) {
    const width = 4.25 - i * 0.272;
    for (const side of [-1, 1]) {
      for (const along of [-0.25, 0, 0.25]) {
        model.stamp('box', glass, px + width * along, py + 3.32 + i, pz + side * width / 2, width * 0.145, 0.18, 0.10, 0, 0, 0, false);
        model.stamp('box', glass, px + side * width / 2, py + 3.32 + i, pz + width * along, 0.10, 0.18, width * 0.145, 0, 0, 0, false);
      }
    }
  }
  model.stamp('box', '#ebe0c4', px - 0.33, py + 10.3, pz + 1.45, 0.45, 4.5, 0.44);
  model.stamp('cylinder', '#f9e5bb', px, py + 19.1, pz, 0.11, 1.2, 0.11);

  // Coit Tower and the Telegraph Hill stair garden.
  const tx = 15;
  const tz = -7;
  const ty = landHeight(tx, tz);
  for (let i = 0; i < 12; i++) {
    const stepX = 20.05 - i * 0.42;
    const stepZ = -6.0 + 0.17 * Math.sin(i * 0.29);
    model.stamp('box', '#d0b68d', stepX, landHeight(stepX, stepZ) + 0.10, stepZ, 0.48, 0.22, 1.23);
  }
  model.stamp('cylinder', '#bfb6a1', tx, ty + 0.28, tz, 4.05, 0.77, 3.52);
  model.stamp('cylinder', '#d6c9ad', tx, ty + 1.15, tz, 2.55, 1.5, 2.45);
  const coitShaft = new THREE.CylinderGeometry(0.98, 1.17, 8.1, 20);
  model.mesh(coitShaft, '#e8d9bb').position.set(tx, ty + 5.25, tz);
  for (let ring = 0; ring < 12; ring++) {
    const a = ring * Math.PI / 6;
    model.stamp('cylinder', '#e9dabb', tx + Math.cos(a) * 1.01, ty + 5.44, tz + Math.sin(a) * 1.01, 0.15, 7.0, 0.15);
    model.stamp('box', glass, tx + Math.cos(a) * 1.11, ty + 9.07, tz + Math.sin(a) * 1.11, 0.24, 0.68, 0.10, 0, Math.PI / 2 - a, 0, false);
  }
  model.stamp('cylinder', '#f1e1c3', tx, ty + 8.64, tz, 2.32, 0.23, 2.32);
  model.stamp('cylinder', '#efdfc0', tx, ty + 9.54, tz, 2.45, 0.25, 2.45);
  model.stamp('cylinder', '#dfcfad', tx, ty + 9.77, tz, 2.25, 0.28, 2.25);
  for (const [x, z] of [[12,-5], [12.4,-9.2], [17.8,-5], [16.8,-10], [18.6,-8.5], [8.6,-8], [10.4,-10.7]]) tree(x,z,0.89,landHeight,'cypress');

  // The Ferry Building's arcaded facade faces Market Street.
  const fx = 42.2;
  const fz = 10;
  const fy = 1.77;
  model.stamp('box', '#c9b58d', fx, fy - 0.45, fz, 7.4, 0.85, 14.1);
  model.stamp('box', '#d7c6a0', fx, fy + 1.15, fz, 4.7, 2.6, 12.2);
  model.stamp('gable', '#9b806e', fx, fy + 2.82, fz, 4.95, 0.76, 12.45);
  for (let i = -5.25; i <= 5.25; i += 1.05) {
    for (const side of [-1,1]) {
      model.stamp('box', glass, fx + side * 2.36, fy + 0.78, fz + i, 0.10, 1.12, 0.57, 0, 0, 0, false);
      model.stamp('ball', brightGlass, fx + side * 2.37, fy + 1.33, fz + i, 0.10, 0.58, 0.57, 0, 0, 0, false);
      model.stamp('box', '#ede0bc', fx + side * 2.42, fy + 1.6, fz + i + 0.49, 0.17, 2.16, 0.11);
    }
  }
  model.stamp('box', '#ede1c0', fx, fy + 4.28, fz, 2.18, 5.1, 2.18);
  model.stamp('box', '#dfcca6', fx, fy + 6.8, fz, 2.52, 0.36, 2.52);
  model.stamp('box', '#d9cbaa', fx, fy + 7.68, fz, 1.92, 1.40, 1.92);
  model.stamp('cone', '#a68672', fx, fy + 8.75, fz, 2.12, 1.3, 2.12, 0, Math.PI / 4);
  model.stamp('cylinder', '#d7aa63', fx, fy + 9.54, fz, 0.095, 0.65, 0.095);
  function clock(x, y, z, rotation) {
    const face = new THREE.Group();
    face.rotation.y = rotation;
    face.position.set(x, y, z);
    const disc = new THREE.Mesh(new THREE.CircleGeometry(0.66, 32), model.mat('#4f6059'));
    face.add(disc);
    const center = new THREE.Mesh(new THREE.CircleGeometry(0.57, 32), model.mat('#f7e8c2'));
    center.position.z = 0.01;
    face.add(center);
    for (const [angle, length] of [[-0.7, 0.34], [1.26, 0.45]]) {
      const hand = new THREE.Mesh(new THREE.BoxGeometry(0.048, length, 0.045), model.mat('#435550'));
      hand.rotation.z = angle;
      hand.position.set(-Math.sin(angle) * length / 2, Math.cos(angle) * length / 2, 0.035);
      face.add(hand);
    }
    root.add(face);
  }
  clock(fx, fy + 5.95, fz + 1.105, 0);
  clock(fx + 1.105, fy + 5.95, fz, Math.PI / 2);
  clock(fx - 1.105, fy + 5.95, fz, -Math.PI / 2);
  clock(fx, fy + 5.95, fz - 1.105, Math.PI);

  const ferrySign = sign('FERRY BUILDING', 4.18, 0.46, { background: '#daccab', foreground: '#344e4c', size: 69 });
  ferrySign.rotation.y = Math.PI / 2;
  ferrySign.position.set(fx + 2.43, fy + 2.13, fz);
  root.add(ferrySign);

  function pier(x, z, length, width, shed) {
    model.stamp('box', '#a98b69', x, 0.53, z, length, 0.46, width);
    for (let i = -length / 2 + 0.3; i < length / 2; i += 0.57) {
      model.stamp('box', '#927a5e', x + i, 0.775, z, 0.044, 0.025, width, 0, 0, 0, false);
    }
    for (const end of [-1, 1]) {
      for (let i = -length / 2 + 0.23; i < length / 2; i += 1.56) {
        model.stamp('cylinder', '#6f6151', x + i, 0.40, z + end * (width / 2 - 0.19), 0.18, 1.16, 0.18);
      }
    }
    if (shed) {
      model.stamp('box', '#b9ad8f', x - 0.35, 1.57, z, length * 0.58, 1.63, width * 0.73);
      model.stamp('gable', '#748180', x - 0.35, 2.65, z, width * 0.84, 0.75, length * 0.67, 0, Math.PI / 2);
      for (let i = -length * 0.23; i < length * 0.23; i += 0.91) {
        for (const side of [-1,1]) model.stamp('box', glass, x + i, 1.8, z + side * width * 0.37, 0.40, 0.49, 0.06, 0, 0, 0, false);
      }
    }
  }
  pier(49.0, 8.3, 10.3, 4.25, false);
  pier(49.7, 19.25, 11.1, 4.45, true);
  pier(48.5, 24.6, 8.7, 2.3, false);
  pier(43.5, -1.75, 10.4, 3.9, true);
  pier(27.8, -13.2, 7.65, 2.08, false);
  pier(21.6, -15.7, 7.1, 2.25, false);
  model.stamp('box', '#af9274', 50.9, 0.22, 26.6, 3.05, 0.17, 1.35);
  model.stamp('box', '#9e8668', 52.2, 0.24, 28.25, 3.05, 0.17, 1.18);
  for (const [x,z] of [[50.1,26.65], [51.65,26.55], [51.48,28.22], [52.52,28.38], [53.27,28.22]]) {
    model.stamp('ball', '#766151', x, 0.45, z, 0.77, 0.27, 0.36, 0, random(), -0.16);
    model.stamp('ball', '#836c54', x + 0.32, 0.56, z, 0.28, 0.26, 0.24, 0, random(), -0.25);
    model.stamp('ball', '#675547', x - 0.20, 0.38, z + 0.15, 0.32, 0.10, 0.20);
  }
  for (const z of [1.2, 3.3, 16.8, 20.8, 24, 27]) {
    const x = 39.7 + z * 0.10;
    tree(x, z, 1.08, landHeight, 'palm');
    lamp(x + 1, z + 0.4);
    if (z > 16) bench(x - 0.6, z + 0.68, -Math.PI / 2);
  }

  const wharf = sign('PIER 39', 2.0, 0.45, { background: '#ad6248', foreground: '#fff0cc', size: 65, border: true });
  wharf.position.set(47.25, 1.87, 25.79);
  root.add(wharf);
  for (const side of [-1,1]) model.stamp('box', '#765e4c', 47.25 + side * 0.9, 1.31, 25.72, 0.11, 1.1, 0.11);
  for (const [x,z,color] of [[35.7,13.9,'#c0644f'],[36.98,14.22,'#dbad62'],[38.75,14.82,'#ba755c']]) {
    const y = landHeight(x,z);
    model.stamp('cylinder', '#756759', x, y + 0.58, z, 0.065, 1.12, 0.065);
    model.stamp('cone', color, x, y + 1.24, z, 1.02, 0.34, 1.02);
    model.stamp('cylinder', '#d6bc92', x, y + 0.45, z, 0.59, 0.085, 0.59);
  }

  function waterfrontStall(x, z, color) {
    const y = landHeight(x, z);
    model.stamp('box', '#b9a27f', x, y + 0.39, z, 1.25, 0.73, 0.61);
    model.stamp('box', '#ede3be', x, y + 0.79, z, 1.44, 0.11, 0.78);
    model.stamp('gable', color, x, y + 1.61, z - 0.13, 1.57, 0.34, 1.08);
    for (const side of [-1,1]) model.stamp('box', '#807261', x + side * 0.62, y + 1.04, z - 0.4, 0.07, 1.1, 0.08);
    for (let i = -0.48; i < 0.57; i += 0.23) model.stamp('ball', pick(['#e79357','#d9ad5f','#9fac66'], random), x + i, y + 0.93, z, 0.20, 0.23, 0.26);
  }
  waterfrontStall(38.0, 6.6, '#b76556');
  waterfrontStall(38.2, 8.4, '#8da394');
  waterfrontStall(38.35, 11.25, '#c59f61');

  function acBuilding(x, z, width, depth, height) {
    const y = islandHeight(x,z);
    model.stamp('box', '#c6b899', x, y + height / 2, z, width, height, depth);
    model.stamp('box', '#8a8572', x, y + height, z, width + 0.15, 0.16, depth + 0.15);
    for (let i = -width / 2 + 0.4; i < width / 2 - 0.1; i += 0.56) {
      model.stamp('box', glass, x + i, y + height * 0.65, z + depth / 2 + 0.02, 0.28, 0.49, 0.06, 0, 0, 0, false);
    }
  }
  acBuilding(11.6, -33.1, 6.7, 3.3, 2.0);
  acBuilding(12.2, -34.7, 5.0, 1.6, 2.47);
  acBuilding(16.2, -31, 1.9, 1.8, 1.23);
  pier(18.5, -32.35, 3.75, 1.31, false);
  const ly = islandHeight(8.15,-32.65);
  model.mesh(new THREE.CylinderGeometry(0.33, 0.51, 3.38, 10), ivory).position.set(8.15, ly + 1.69, -32.65);
  model.stamp('cylinder', bulbs, 8.15, ly + 3.61, -32.65, 0.57, 0.47, 0.57);
  model.stamp('cone', '#5d6561', 8.15, ly + 4.00, -32.65, 0.81, 0.43, 0.81);
  for (const [x,z] of [[6.3,-31.6],[8,-29.4],[10.1,-29.4],[12.8,-29.4],[16.9,-33.8],[16.0,-35.5]]) tree(x,z,0.62,islandHeight,'cypress');
  for (let i = 0; i < 19; i++) {
    const x = -57 + random() * 17.3;
    const z = -45 + random() * 3.4;
    if (x > -45 && z > -44.2) continue;
    tree(x,z,0.74 + random() * 0.3,marinHeight,'pine');
  }

  const bridge = buildBridge(root, model, bulbs);
  return { glass, brightGlass, bulbs, foliage, bridge };
}

function buildBridge(root, model, bulbs) {
  const dx = 9;
  const dz = -36;
  const length = Math.hypot(dx,dz);
  const x0 = -51;
  const z0 = -7;
  const deck = 4.75;
  const towerHeight = 17.3;
  const width = 4.55;
  const red = '#b84d32';
  const lightRed = '#db6b46';
  const shadowRed = '#8b3c2b';
  const angle = Math.atan2(dx, dz);
  const local = (x,y,z) => [x0 + x * Math.cos(angle) + z * Math.sin(angle), y, z0 - x * Math.sin(angle) + z * Math.cos(angle)];
  const stamp = (shape, color, x, y, z, w, h, d, rx = 0) => model.stamp(shape, color, ...local(x,y,z), w,h,d,rx,angle);
  const beam = (a,b,w,c,shape) => model.beam(local(...a), local(...b), w,c,shape);
  stamp('box', shadowRed, 0, deck - 0.29, length / 2, width + 0.27, 0.69, length + 0.28);
  stamp('box', '#62645b', 0, deck + 0.12, length / 2, width - 0.43, 0.20, length);
  stamp('box', '#dfbf8b', 0, deck + 0.231, length / 2, 0.09, 0.027, length);
  for (const side of [-1,1]) {
    stamp('box', lightRed, side * width / 2, deck + 0.52, length / 2, 0.12, 0.15, length + 0.12);
    stamp('box', red, side * width / 2, deck + 0.93, length / 2, 0.09, 0.09, length + 0.12);
    for (let z = 0.5; z < length; z += 0.92) {
      stamp('box', red, side * width / 2, deck + 0.65, z, 0.08, 0.59, 0.08);
      if (z < length - 0.8) {
        beam([side * 2.17,deck - 0.61,z],[side * 2.17,deck + 0.01,z + 0.84],0.076,lightRed);
      }
    }
  }
  const towers = [8.75, length - 8.75];
  for (const z of towers) {
    for (const side of [-1,1]) {
      const x = side * 2.13;
      stamp('box', '#b9a686', x, 0.43, z, 1.36, 1.32, 2.15);
      stamp('box', red, x, towerHeight / 2 + 0.39, z, 0.79, towerHeight, 1.21);
      stamp('box', lightRed, x + side * 0.41, towerHeight / 2 + 0.4, z, 0.14, towerHeight + 0.06, 1.30);
      stamp('box', lightRed, x, towerHeight + 0.51, z, 1.04, 0.46, 1.50);
      stamp('ball', bulbs, x, towerHeight + 0.80, z + 0.12, 0.14, 0.14, 0.14);
    }
    for (const y of [3.55,7.91,10.65,13.68,16.14]) {
      stamp('box', red, 0, y, z, 4.5, 0.63, 0.9);
      stamp('box', lightRed, 0, y + 0.27, z, 4.45, 0.14, 1.04);
      for (const side of [-1,1]) {
        beam([side * 1.96,y - 0.77,z],[side * 1.24,y + 0.02,z],0.22,red);
      }
    }
  }
  function cableY(z) {
    if (z < towers[0]) return 5.63 + (towerHeight - 5.63) * (z / towers[0]) ** 1.52;
    if (z > towers[1]) return 5.63 + (towerHeight - 5.63) * ((length - z) / towers[0]) ** 1.52;
    const t = (z - towers[0]) / (towers[1] - towers[0]);
    return 6.47 + (towerHeight - 6.47) * (2 * t - 1) ** 2;
  }
  for (const side of [-1,1]) {
    const x = side * 2.14;
    for (const [a,b] of [[0,towers[0]], towers, [towers[1],length]]) {
      const points = Array.from({ length: 19 }, (_, i) => {
        const z = THREE.MathUtils.lerp(a,b,i / 18);
        return local(x,cableY(z),z);
      });
      model.mesh(tube(points, 0.12, 38), lightRed);
    }
    for (let z = 1.05; z < length - 0.5; z += 1.02) {
      beam([x,deck + 0.75,z],[x,cableY(z),z],0.058,red,'cylinder');
    }
    for (const z of [0.38,length - 0.38]) {
      stamp('box', '#bbaa87', side * 2.14, deck - 0.12, z, 1.14, 2.8, 1.18);
    }
  }
  for (let z = 2.2; z < length - 1; z += 2.82) {
    for (const x of [-2.32,2.32]) {
      stamp('box', red, x, deck + 0.93, z, 0.071, 0.84, 0.071);
      stamp('ball', bulbs, x - Math.sign(x) * 0.10, deck + 1.35, z, 0.15, 0.12, 0.16);
    }
  }

  // Raised approaches carry the bridge deck down to the roads on both headlands.
  function approach(start, end, elevation) {
    const [ax,,az] = local(0,0,start);
    const [bx,,bz] = local(0,0,end);
    const points = between(ax,az,bx,bz,0.48);
    const incline = (x,z) => {
      const progress = THREE.MathUtils.clamp(((x - ax) * dx + (z - az) * dz) / (length * (end - start)),0,1);
      return THREE.MathUtils.lerp(deck + 0.22,elevation(x,z) + 0.20,progress);
    };
    strip(model,points,width + 0.06,'#b4a183',incline,-0.015);
    strip(model,points,width - 0.42,roadbed,incline,0.003);
    strip(model,points,0.081,'#dfbf8b',incline,0.026);
    for (const side of [-1,1]) {
      const [sx,,sz] = local(side * width * 0.5,0,start);
      const [ex,,ez] = local(side * width * 0.5,0,end);
      beam([side * width * 0.5,incline(sx,sz) - 0.19,start],[side * width * 0.5,incline(ex,ez) - 0.19,end],0.45,'#b4a183');
    }
    for (let t = 0.19; t < 0.9; t += 0.22) {
      const z = THREE.MathUtils.lerp(start,end,t);
      const [x, ,worldZ] = local(0,0,z);
      const y = incline(x,worldZ);
      const floor = elevation(x,worldZ) - 0.15;
      const h = Math.max(0.12,y - floor - 0.16);
      stamp('box','#afa183',0,floor + h * 0.5,z,3.28,h,0.66);
    }
  }
  approach(0,-9,landHeight);
  approach(length,length + 3.9,marinHeight);
  const [approachX,,approachZ] = local(0,0,-9);
  const roadLink = new THREE.SplineCurve([
    new THREE.Vector2(approachX,approachZ), new THREE.Vector2(-52.7,3.55), new THREE.Vector2(-48,5.0),
  ]).getPoints(16).map(point => [point.x,point.y]);
  strip(model,roadLink,3.9,sidewalk,landHeight,0.12);
  strip(model,roadLink,3.18,roadbed,landHeight,0.19);

  for (const z of [0.7,length - 0.75]) {
    stamp('box', '#8b8c70', 0, 1.54, z, 4.75, 3.2, 1.4);
  }
  const label = sign('GOLDEN GATE', 3.25, 0.43, { background: '#963b2c', foreground: '#ffebc6', size: 57 });
  label.position.set(...local(0, deck + 2.97, towers[0] + 0.49));
  label.rotation.y = angle;
  root.add(label);
  return { local, deck, length };
}
