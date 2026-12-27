import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { mulberry32 } from "./rng.js";
import { buildCity } from "./city.js";
import { buildEnvironment, updateEnvironment } from "./environment.js";
import { createVehicles, updateVehicles } from "./vehicles.js";
import { createPedestrians, updatePedestrians } from "./pedestrians.js";
import { addDelightfulDetails, updateDetails } from "./details.js";

const canvas = document.getElementById("canvas");
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  powerPreference: "high-performance",
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xffc98a);
scene.fog = new THREE.FogExp2(0xf5c99a, 0.0045);

const camera = new THREE.PerspectiveCamera(
  48,
  window.innerWidth / window.innerHeight,
  0.5,
  400
);
camera.position.set(55, 38, 65);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.maxPolarAngle = Math.PI / 2.1;
controls.minDistance = 15;
controls.maxDistance = 140;
controls.target.set(0, 4, 0);
controls.update();

const hemi = new THREE.HemisphereLight(0xfff0d0, 0x3d5c3a, 0.55);
scene.add(hemi);

const sun = new THREE.DirectionalLight(0xffaa55, 1.35);
sun.position.set(-40, 55, 30);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.near = 10;
sun.shadow.camera.far = 200;
sun.shadow.camera.left = -80;
sun.shadow.camera.right = 80;
sun.shadow.camera.top = 80;
sun.shadow.camera.bottom = -80;
sun.shadow.bias = -0.0005;
scene.add(sun);

const fill = new THREE.DirectionalLight(0x8899ff, 0.25);
fill.position.set(30, 20, -40);
scene.add(fill);

const rng = mulberry32(504);
buildCity(scene, rng);
buildEnvironment(scene);
const vehicles = createVehicles(scene);
const pedestrians = createPedestrians(scene, 52);
addDelightfulDetails(scene);

const clock = new THREE.Clock();

function onResize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
}
window.addEventListener("resize", onResize);

function animate() {
  const dt = Math.min(clock.getDelta(), 0.05);
  const time = clock.elapsedTime;

  const sunAngle = 0.35 + Math.sin(time * 0.02) * 0.05;
  sun.position.x = Math.cos(sunAngle) * -60;
  sun.position.y = 35 + Math.sin(sunAngle) * 25;
  sun.intensity = 1.1 + Math.sin(time * 0.02) * 0.15;

  scene.background.lerpColors(
    new THREE.Color(0xffc98a),
    new THREE.Color(0xff9a5c),
    (Math.sin(time * 0.02) + 1) * 0.25
  );
  scene.fog.color.copy(scene.background);

  updateVehicles(vehicles, dt);
  updatePedestrians(pedestrians, dt, time);
  updateEnvironment(scene, time, dt);
  updateDetails(scene, dt, time);

  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

animate();