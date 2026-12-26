import * as THREE from 'three';
import { seededRandom, sign, standard } from './model.js';
import { landHeight } from './terrain.js';

export function populate(world, city) {
  const random = seededRandom(6025);
  const actorRoot = new THREE.Group();
  const geometries = {
    box: new THREE.BoxGeometry(1, 1, 1),
    ball: new THREE.SphereGeometry(0.5, 10, 7),
    cone: new THREE.ConeGeometry(0.5, 1, 12),
    cylinder: new THREE.CylinderGeometry(0.5, 0.5, 1, 12),
  };
  const materials = new Map();
  const batches = new Map();
  const actors = [];
  world.add(actorRoot);

  function actor(parent = actorRoot) {
    const node = new THREE.Group();
    parent.add(node);
    return node;
  }

  function part(parent, type, paint, x, y, z, w, h, d, shadow = true) {
    if (!materials.has(paint)) materials.set(paint, paint.isMaterial ? paint : standard(paint));
    const mat = materials.get(paint);
    const key = type + ':' + mat.id + ':' + shadow;
    if (!batches.has(key)) batches.set(key, { geo: geometries[type], mat, nodes: [], shadow });
    const node = new THREE.Object3D();
    node.position.set(x,y,z);
    node.scale.set(w,h,d);
    parent.add(node);
    batches.get(key).nodes.push(node);
    return node;
  }

  const box = (parent, paint, x, y, z, w, h, d, shadow) => part(parent,'box',paint,x,y,z,w,h,d,shadow);
  const ball = (parent, paint, x, y, z, w, h, d, shadow) => part(parent,'ball',paint,x,y,z,w,h,d,shadow);

  function van(color, size = 1) {
    const node = actor();
    node.scale.setScalar(size);
    box(node, '#536063', 0, 0.29, 0, 0.88, 0.31, 1.71);
    box(node, color, 0, 0.46, 0.05, 0.90, 0.32, 1.64);
    box(node, '#3e565e', 0, 0.68, -0.07, 0.76, 0.34, 0.92);
    box(node, color, 0, 0.87, -0.12, 0.75, 0.10, 0.81);
    for (const side of [-1,1]) {
      box(node, city.bulbs, side * 0.29, 0.45, 0.885, 0.16, 0.10, 0.048, false);
      box(node, '#b84c44', side * 0.28, 0.46, -0.805, 0.15, 0.10, 0.048, false);
      for (const z of [-0.50, 0.52]) {
        const wheel = part(node,'cylinder','#3c4544',side * 0.44,0.20,z,0.35,0.135,0.35);
        wheel.rotation.z = Math.PI / 2;
      }
    }
    return node;
  }

  function cableCar() {
    const node = actor();
    const red = '#a64132';
    const butter = '#ebce8f';
    box(node, '#3c4c49', 0, 0.36, 0, 1.16, 0.19, 2.89);
    box(node, red, 0, 0.60, 0, 1.03, 0.48, 2.70);
    box(node, '#796c54', 0, 1.61, 0, 1.22, 0.19, 2.83);
    ball(node, '#e5d3a7', 0, 1.71, 0, 1.15, 0.21, 2.75);
    box(node, '#5c665b', 0, 1.04, 0, 0.99, 0.58, 1.02);
    for (const side of [-1,1]) {
      box(node, butter, side * 0.53, 0.86, 0, 0.073, 0.13, 2.70);
      for (const along of [-1.23,-0.81,-0.39,0.02,0.42,0.83,1.23]) {
        box(node, butter, side * 0.515, 1.20, along, 0.084, 0.69, 0.085);
      }
      for (const z of [-0.67, 0.67]) {
        const wheel = part(node,'cylinder','#424e49',side * 0.48,0.23,z,0.37,0.14,0.37);
        wheel.rotation.z = Math.PI / 2;
      }
      const plate = sign('POWELL & HYDE', 1.62, 0.20, { background: '#a64132', foreground: '#fff2c9', size: 78 });
      plate.rotation.y = side * Math.PI / 2;
      plate.position.set(side * 0.586, 0.65, 0);
      node.add(plate);
      box(node, city.bulbs, 0, 0.78, side * 1.38, 0.21, 0.14, 0.07, false);
      box(node, butter, 0, 0.39, side * 1.44, 1.14, 0.10, 0.36);
    }
    return node;
  }

  function roundedLoop(points, radius = 1.45) {
    const path = new THREE.CurvePath();
    const corners = points.map((point, index) => {
      const point3 = new THREE.Vector3(point[0], 0, point[1]);
      const previous = points[(index + points.length - 1) % points.length];
      const next = points[(index + 1) % points.length];
      const toward = ([x,z]) => new THREE.Vector3(x,0,z).sub(point3).normalize().multiplyScalar(radius).add(point3);
      return [toward(previous), point3, toward(next)];
    });
    corners.forEach(([a,b,c], index) => {
      path.add(new THREE.QuadraticBezierCurve3(a,b,c));
      path.add(new THREE.LineCurve3(c,corners[(index + 1) % corners.length][0]));
    });
    return path;
  }

  function faceDirection(node, dx, dz, dy = 0) {
    node.rotation.set(-Math.atan2(dy, Math.hypot(dx,dz)), Math.atan2(dx, dz), 0, 'YXZ');
  }

  const traffic = [
    [roundedLoop([[-37.15,5.65],[-10.7,5.65],[-10.7,16.35],[-37.15,16.35]]), '#e5b654', 0.08],
    [roundedLoop([[18.65,17.65],[30.4,17.65],[30.4,29.38],[18.65,29.38]]), '#8fafb4', 0.23],
    [roundedLoop([[-23.37,17.65],[4.35,17.65],[4.35,29.34],[-23.37,29.34]]), '#e5d6ad', 0.63],
    [roundedLoop([[-9.34,-7.37],[4.34,-7.37],[4.34,4.35],[-9.34,4.35]]), '#be6353', 0.75],
    [roundedLoop([[18.65,5.65],[30.36,5.65],[30.36,16.32],[18.65,16.32]]), '#e7c07c', 0.18],
    [roundedLoop([[31.67,5.65],[40.37,5.65],[41.58,16.34],[31.67,16.34]]), '#9db0a7', 0.84],
  ];
  for (const [path,color,offset] of traffic) {
    const node = van(color);
    const length = path.getLength();
    actors.push(time => {
      const at = (offset + time * 2.3 / length) % 1;
      const p = path.getPointAt(at);
      const q = path.getPointAt((at + 0.008) % 1);
      const y = landHeight(p.x,p.z);
      node.position.set(p.x,y + 0.17,p.z);
      faceDirection(node,q.x - p.x,q.z - p.z,landHeight(q.x,q.z) - y);
    });
  }

  function shuttle(duration, phase) {
    const p = ((phase % duration) / duration) * 2;
    const distance = p > 1 ? 2 - p : p;
    const eased = distance < 0.09 ? distance * distance / 0.18 + 0.045
      : distance > 0.91 ? 0.955 - (1 - distance) ** 2 / 0.18 : distance;
    return THREE.MathUtils.clamp((eased - 0.045) / 0.91,0,1);
  }

  for (const [x, phase] of [[4.46,0], [5.55,23]]) {
    const node = cableCar();
    actors.push(time => {
      const z = -7.9 + 44.0 * shuttle(49,time + phase + 6);
      node.position.set(x,landHeight(x,z) + 0.19,z);
      faceDirection(node,0,1,landHeight(x,z + 0.5) - landHeight(x,z - 0.5));
    });
  }
  const crossCar = cableCar();
  actors.push(time => {
    const z = 5.57;
    const x = -36.3 + 39.7 * shuttle(51,time + 31);
    crossCar.position.set(x,landHeight(x,z) + 0.19,z);
    faceDirection(crossCar,1,0,landHeight(x + 0.5,z) - landHeight(x - 0.5,z));
  });

  const { bridge } = city;
  for (const [lane, offset, color] of [[0.95,0.28,'#d9b773'],[-0.95,0.41,'#e7d3ac'],[0.95,0.84,'#8caaab'],[-0.95,0.73,'#a35c49']]) {
    const node = van(color, 0.85);
    const direction = Math.sign(lane);
    actors.push(time => {
      const p = ((offset + time * 0.048) % 1);
      const z = direction > 0 ? p * bridge.length : (1 - p) * bridge.length;
      const [x,y,zWorld] = bridge.local(lane,bridge.deck + 0.22,z);
      const [qx,,qz] = bridge.local(lane,bridge.deck,z + direction);
      node.visible = z > 0.75 && z < bridge.length - 0.75;
      node.position.set(x,y,zWorld);
      faceDirection(node,qx - x,qz - zWorld);
    });
  }

  function person(shirt, skin, size) {
    const node = actor();
    node.scale.setScalar(size);
    const body = actor(node);
    const trousers = pick(['#465b5d','#657263','#746659','#575967']);
    const arms = [];
    const legs = [];
    box(body, shirt, 0, 0.54, 0, 0.24, 0.32, 0.16);
    ball(body, skin, 0, 0.79, 0, 0.19, 0.20, 0.19);
    ball(body, '#4e4743', 0, 0.855, -0.018, 0.19, 0.086, 0.17);
    for (const side of [-1, 1]) {
      const arm = actor(body);
      arm.position.set(side * 0.156,0.663,0);
      box(arm, shirt, 0,-0.105,0,0.086,0.21,0.10);
      ball(arm, skin, 0,-0.232,0,0.085,0.087,0.088);
      arms.push(arm);
      const leg = actor(node);
      leg.position.set(side * 0.064,0.40,0);
      box(leg,trousers,0,-0.17,0,0.102,0.34,0.112);
      box(leg,'#454c49',0,-0.35,0.027,0.115,0.085,0.17);
      legs.push(leg);
    }
    return { node, body, arms, legs };
  }

  function pick(values) {
    return values[Math.floor(random() * values.length)];
  }

  const coats = ['#a95146','#e7ad62','#7a9694','#a2a56d','#d17d6b','#dbcfaa','#548697'];
  const skins = ['#d3a680','#b37d5c','#805a48','#e5b889'];
  const walks = [
    [[-21.7,31.0],[2.8,31.0],[2.8,34.3],[-21.7,34.3]],
    [[-21.9,19.0],[-21.9,28.15],[-35.9,28.15],[-35.9,19.0]],
    [[7.0,18.95],[16.0,18.95],[16.0,28.0],[7.0,28.0]],
    [[19.85,6.85],[29.05,6.85],[29.05,15.15],[19.85,15.15]],
    [[37.0,15.1],[39.0,15.1],[40.7,28.6],[37.0,28.6]],
    [[-48.9,9.5],[-48.9,34.5],[-51.1,34.1],[-51.0,10.5]],
  ];
  for (const [group, points] of walks.entries()) {
    const path = roundedLoop(points, 0.48);
    for (let i = 0; i < (group === 0 || group === 4 ? 6 : 4); i++) {
      const { node, body, arms, legs } = person(pick(coats),pick(skins),0.94 + random() * 0.20);
      const pace = 0.66 + random() * 0.37;
      const offset = random();
      const direction = i % 2 ? 1 : -1;
      const length = path.getLength();
      actors.push(time => {
        const distance = (1 + ((offset + time * pace * direction / length) % 1)) % 1;
        const p = path.getPointAt(distance);
        const q = path.getPointAt((1 + distance + 0.006 * direction) % 1);
        node.position.set(p.x,landHeight(p.x,p.z) + 0.15,p.z);
        faceDirection(node,q.x - p.x,q.z - p.z);
        const step = time * 8.5 * pace + offset * 17;
        body.position.y = Math.abs(Math.sin(step)) * 0.035;
        for (let j = 0; j < 2; j++) {
          legs[j].rotation.x = Math.sin(step + j * Math.PI) * 0.51;
          arms[j].rotation.x = -legs[j].rotation.x * 0.74;
        }
      });
    }
  }
  for (const [x,z,angle] of [[-19.5,32.56,0],[-12.3,32.53,0],[-3.8,32.57,0],[38.98,6.75,2],[38.58,8.42,-1.1],[39.39,8.63,1.8],[38.7,12.05,-2],[17.7,-6.4,1.1]]) {
    const { node, body, arms, legs } = person(pick(coats),pick(skins),1.02);
    const sitting = z > 32;
    node.position.set(x,landHeight(x,z) + (sitting ? 0.18 : 0.10),z);
    node.rotation.y = angle;
    if (sitting) {
      body.position.y = -0.095;
      for (const leg of legs) {
        leg.position.y = 0.22;
        leg.position.z = 0.105;
        leg.rotation.x = -0.72;
      }
    }
    actors.push(time => {
      body.rotation.y = Math.sin(time * 1.35 + x) * 0.10;
      arms[0].rotation.x = 0.16 + Math.sin(time * 2.1 + x) * (sitting ? 0.15 : 0.47);
    });
  }

  // A small dog makes the same round of the park as the walkers.
  const dog = actor();
  ball(dog,'#b78054',0,0.24,0,0.22,0.25,0.52);
  ball(dog,'#9f6d4d',0,0.34,0.26,0.20,0.20,0.22);
  ball(dog,'#f0dab7',0,0.305,0.345,0.16,0.125,0.16);
  const tail = part(dog,'cylinder','#a87952',0,0.30,-0.32,0.085,0.24,0.09);
  tail.rotation.x = -0.78;
  const paws = [];
  for (const side of [-1,1]) for (const z of [-0.145,0.145]) {
    paws.push(box(dog,'#c79a70',side * 0.067,0.12,z,0.065,0.22,0.077));
  }
  actors.push(time => {
    const x = -8.5 + Math.sin(time * 0.28) * 2.1;
    const z = 34.96 + Math.cos(time * 0.28) * 0.38;
    dog.position.set(x,landHeight(x,z) + 0.13,z);
    faceDirection(dog,Math.cos(time * 0.28) * 2.1,-Math.sin(time * 0.28) * 0.38);
    tail.rotation.z = Math.sin(time * 15) * 0.41;
    paws.forEach((paw,i) => { paw.rotation.x = Math.sin(time * 13 + i * Math.PI * 0.58) * 0.44; });
  });

  const wakeMat = new THREE.MeshBasicMaterial({ color: '#d7e9cb', opacity: 0.68, transparent: true, depthWrite: false });
  function wake(node, size) {
    const positions = [];
    for (const side of [-1,1]) {
      for (let i = 0; i < 5; i++) {
        const z = -0.28 * size - i * size * 0.46;
        const x = side * (size * 0.2 + i * size * 0.24);
        positions.push(x,z,x + side * 0.38 * size,z - size * 0.48,
          x + side * 0.15 * size,z - size * 0.42);
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions.flatMap((n,i) => i % 2 ? [0.027,n] : [n]),3));
    const object = new THREE.Mesh(geometry,wakeMat);
    object.material.side = THREE.DoubleSide;
    node.add(object);
  }

  const ferryPath = new THREE.CatmullRomCurve3([
    [53,-8],[54.8,11.7],[56.4,19.4],[58.2,12.5],[55,-17],[39,-31],[24,-35],[22,-23],[36,-19],
  ].map(([x,z]) => new THREE.Vector3(x,0,z)), true);

  function ferry() {
    const node = actor();
    const ship = actor(node);
    const navy = '#3f5960';
    const white = '#e8e2c5';
    ball(ship,navy,0,0.21,0.07,1.53,0.49,4.15);
    box(ship,white,0,0.47,-0.05,1.34,0.40,2.8);
    ball(ship,white,0,0.46,1.04,1.29,0.36,1.55);
    box(ship,'#c4a46d',0,0.68,-0.08,1.43,0.105,2.68);
    box(ship,white,0,0.97,-0.05,1.16,0.52,1.96);
    box(ship,navy,0,1.27,-0.07,1.30,0.09,2.05);
    box(ship,white,0,1.41,-0.12,0.76,0.21,0.86);
    box(ship,'#ba6649',0,1.65,-0.37,0.32,0.35,0.31);
    box(ship,navy,0,1.84,-0.37,0.35,0.06,0.34);
    box(ship,city.bulbs,0,0.97,0.95,0.35,0.16,0.07,false);
    for (const side of [-1,1]) {
      for (let i = -0.72; i < 0.92; i += 0.34) box(ship,city.glass,side * 0.589,1.02,i,0.047,0.25,0.22,false);
    }
    wake(node,1.48);
    return { node, ship };
  }

  const harborFerry = ferry();
  actors.push(time => {
    const at = (0.41 + time * 0.0091) % 1;
    const p = ferryPath.getPointAt(at);
    const q = ferryPath.getPointAt((at + 0.006) % 1);
    harborFerry.node.position.set(p.x,0.04,p.z);
    harborFerry.ship.rotation.z = Math.sin(time * 1.35) * 0.028;
    harborFerry.ship.position.y = Math.sin(time * 1.65) * 0.06;
    faceDirection(harborFerry.node,q.x - p.x,q.z - p.z);
  });

  for (const [index, [cx,cz,rx,rz]] of [[-16,-26,7.2,5.0],[25,-24,6.1,4.7],[-28,-38,6.2,3.0]].entries()) {
    const node = actor();
    wake(node,0.62);
    const boat = actor(node);
    ball(boat,'#f4e3b5',0,0.17,0,0.61,0.30,1.78);
    box(boat,'#965c46',0,0.306,-0.06,0.39,0.09,0.94);
    part(boat,'cylinder','#877865',0,0.93,0.07,0.058,1.35,0.058);
    const sail = new THREE.BufferGeometry();
    sail.setAttribute('position',new THREE.Float32BufferAttribute([
      0.01,1.63,0.02, 0.38,0.43,-0.61, 0.01,0.43,0.03,
      -0.015,1.42,0.11, -0.33,0.5,0.62, -0.015,0.48,0.10,
    ],3));
    sail.computeVertexNormals();
    const sailMesh = new THREE.Mesh(sail,new THREE.MeshStandardMaterial({ color: index === 1 ? '#e2a480' : '#f3e5bd', side: THREE.DoubleSide, roughness: 1 }));
    boat.add(sailMesh);
    actors.push(time => {
      const at = time * 0.088 + index * 2.1;
      node.position.set(cx + rx * Math.sin(at),0.028,cz + rz * Math.cos(at));
      boat.rotation.z = Math.sin(time * 1.32 + index) * 0.077 - 0.12;
      faceDirection(node,rx * Math.cos(at),-rz * Math.sin(at));
    });
  }

  for (let i = 0; i < 9; i++) {
    const node = actor();
    ball(node,'#f8ecd4',0,0,0,0.22,0.15,0.46,false);
    const wings = [];
    for (const side of [-1,1]) {
      const pivot = actor(node);
      const wing = ball(pivot,'#f8ecd4',side * 0.29,0,-0.018,0.69,0.06,0.24,false);
      wing.rotation.y = side * 0.15;
      ball(pivot,'#6e7775',side * 0.59,0,-0.06,0.18,0.052,0.127,false);
      wings.push(pivot);
    }
    actors.push(time => {
      const at = time * (0.28 + i * 0.004) + i * 2.4;
      const x = -16 + (10 + i * 2.5) * Math.sin(at);
      const z = -21 + (7.5 + i * 0.58) * Math.cos(at);
      node.position.set(x,7.2 + 0.44 * i + Math.sin(at * 2) * 1.5,z);
      faceDirection(node,Math.cos(at) * (10 + i * 2.5),-Math.sin(at) * (7.5 + i * 0.58));
      const glide = 0.30 + 0.68 * Math.max(0,Math.sin(at * 2 + i));
      const flap = Math.sin(time * 9 + i * 1.2) * 0.70 * glide;
      wings[0].rotation.z = flap;
      wings[1].rotation.z = -flap;
    });
  }

  const mistMaterial = new THREE.ShaderMaterial({
    uniforms: { time: { value: 0 }, haze: { value: new THREE.Color('#d7dacf') }, opacity: { value: 0.19 } },
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: 'varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `
      varying vec2 v;
      uniform float time;
      uniform vec3 haze;
      uniform float opacity;
      void main(){
        vec2 p=(v-.5)*2.;
        float billow=.78+.12*sin(p.x*9.+time*.4)+.1*cos(p.x*17.-time*.26);
        float a=(1.-smoothstep(.01,1.,length(vec2(p.x,p.y*(1.1+billow)))))*billow*opacity;
        gl_FragColor=vec4(haze,a);
        #include <colorspace_fragment>
      }
    `,
  });
  for (let i = 0; i < 5; i++) {
    const cloud = new THREE.Mesh(new THREE.PlaneGeometry(9.5 + i * 1.1,1.65 + i * 0.40),mistMaterial);
    cloud.rotation.y = 0.6;
    cloud.renderOrder = 1;
    world.add(cloud);
    actors.push(time => {
      cloud.position.set(-45 + i * 6.05 + Math.sin(time * 0.11 + i) * 2.2,2.1 + i * 0.39,-31.3 - i * 2.45);
    });
  }

  const zero = new THREE.Matrix4().makeScale(0,0,0);
  for (const batch of batches.values()) {
    batch.mesh = new THREE.InstancedMesh(batch.geo,batch.mat,batch.nodes.length);
    batch.mesh.castShadow = batch.shadow;
    batch.mesh.receiveShadow = true;
    batch.mesh.frustumCulled = false;
    batch.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    world.add(batch.mesh);
  }
  function update(time) {
    for (const animate of actors) animate(time);
    for (const [i,palm] of city.foliage.entries()) {
      palm.rotation.x = Math.sin(time * 1.08 + i) * 0.055;
      palm.rotation.z = Math.sin(time * 1.2 + i * 1.3) * 0.052;
    }
    mistMaterial.uniforms.time.value = time;
    actorRoot.updateMatrixWorld(true);
    for (const { mesh, nodes } of batches.values()) {
      nodes.forEach((node,index) => {
        let visible = true;
        for (let parent = node; parent && parent !== actorRoot; parent = parent.parent) visible &&= parent.visible;
        mesh.setMatrixAt(index, visible ? node.matrixWorld : zero);
      });
      mesh.instanceMatrix.needsUpdate = true;
    }
  }
  return { update, mistMaterial };
}
