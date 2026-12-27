import * as THREE from "three";

export function createVehicles(scene) {
  const list = [];

  const streetcar = buildStreetcar();
  streetcar.userData.path = "streetcar";
  streetcar.userData.t = 0;
  scene.add(streetcar);
  list.push(streetcar);

  const carColors = [0xc0392b, 0x2980b9, 0xf39c12, 0xecf0f1, 0x16a085];
  const carRoutes = [
    { axis: "z", x: 12, zMin: -80, zMax: 80, speed: 0.12 },
    { axis: "x", z: 35, xMin: -70, xMax: 70, speed: -0.1 },
    { axis: "z", x: -25, zMin: 60, zMax: -60, speed: 0.08 },
  ];

  carRoutes.forEach((route, i) => {
    const car = buildCar(carColors[i % carColors.length]);
    car.userData.path = "car";
    car.userData.route = route;
    car.userData.t = i * 0.33;
    scene.add(car);
    list.push(car);
  });

  return list;
}

function buildStreetcar() {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0x006b3f,
    metalness: 0.3,
    roughness: 0.5,
  });
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(7, 2.8, 2.4),
    bodyMat
  );
  body.position.y = 1.8;
  g.add(body);
  const roof = new THREE.Mesh(
    new THREE.BoxGeometry(7.2, 0.3, 2.6),
    new THREE.MeshStandardMaterial({ color: 0x004d2e })
  );
  roof.position.y = 3.2;
  g.add(roof);
  const trim = new THREE.Mesh(
    new THREE.BoxGeometry(7.3, 0.15, 2.7),
    new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.7 })
  );
  trim.position.y = 2.5;
  g.add(trim);

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x88ccff,
    transparent: true,
    opacity: 0.7,
    roughness: 0.05,
  });
  for (let i = -2; i <= 2; i++) {
    const win = new THREE.Mesh(
      new THREE.PlaneGeometry(1.1, 1.4),
      glassMat
    );
    win.position.set(i * 1.35, 2.2, 1.22);
    g.add(win);
  }

  const lightMat = new THREE.MeshStandardMaterial({
    color: 0xffffcc,
    emissive: 0xffaa00,
    emissiveIntensity: 2,
  });
  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.25, 8, 8),
    lightMat
  );
  head.position.set(0, 2, 3.5);
  g.add(head);

  g.position.set(-10, 0, -80);
  return g;
}

function buildCar(color) {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({
    color,
    metalness: 0.5,
    roughness: 0.35,
  });
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(2.2, 0.9, 4.2),
    bodyMat
  );
  body.position.y = 0.65;
  g.add(body);
  const cabin = new THREE.Mesh(
    new THREE.BoxGeometry(1.8, 0.7, 2),
    bodyMat
  );
  cabin.position.set(0, 1.35, -0.2);
  g.add(cabin);
  const wheelMat = new THREE.MeshStandardMaterial({
    color: 0x111111,
    roughness: 0.9,
  });
  for (const [wx, wz] of [
    [-0.9, 1.3],
    [0.9, 1.3],
    [-0.9, -1.3],
    [0.9, -1.3],
  ]) {
    const wheel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.35, 0.35, 0.25, 12),
      wheelMat
    );
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(wx, 0.35, wz);
    wheel.userData.isWheel = true;
    g.add(wheel);
  }
  return g;
}

export function updateVehicles(vehicles, dt) {
  for (const v of vehicles) {
    if (v.userData.path === "streetcar") {
      v.userData.t += dt * 0.045;
      const z = THREE.MathUtils.lerp(-90, 90, (Math.sin(v.userData.t) + 1) / 2);
      v.position.z = z;
      v.position.x = -10;
    } else if (v.userData.path === "car") {
      const r = v.userData.route;
      v.userData.t += dt * r.speed;
      const phase = (Math.sin(v.userData.t) + 1) / 2;
      if (r.axis === "z") {
        v.position.x = r.x;
        v.position.z = THREE.MathUtils.lerp(r.zMin, r.zMax, phase);
        v.rotation.y = r.speed > 0 ? 0 : Math.PI;
      } else {
        v.position.z = r.z;
        v.position.x = THREE.MathUtils.lerp(r.xMin, r.xMax, phase);
        v.rotation.y = r.speed > 0 ? Math.PI / 2 : -Math.PI / 2;
      }
      v.children.forEach((c) => {
        if (c.userData.isWheel) c.rotation.x += dt * 8 * Math.sign(r.speed);
      });
    }
  }
}