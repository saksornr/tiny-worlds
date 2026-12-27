import * as THREE from 'three';

function fakeCtx() {
  const grad = { addColorStop() {} };
  return {
    fillRect() {},
    clearRect() {},
    fillText() {},
    strokeRect() {},
    beginPath() {},
    moveTo() {},
    lineTo() {},
    stroke() {},
    fill() {},
    arc() {},
    ellipse() {},
    closePath() {},
    createLinearGradient: () => grad,
    createRadialGradient: () => grad,
    translate() {},
    bezierCurveTo() {},
    fillStyle: '',
    strokeStyle: '',
    font: '',
    lineWidth: 1,
    textAlign: '',
    textBaseline: '',
    canvas: { width: 64, height: 64 }
  };
}

class FakeCanvas {
  constructor() {
    this.width = 64;
    this.height = 64;
    this.style = {};
  }
  getContext() {
    return fakeCtx();
  }
}

globalThis.document = {
  createElement(tag) {
    if (tag === 'canvas') return new FakeCanvas();
    return {
      style: {},
      innerHTML: '',
      className: '',
      appendChild() {},
      setAttribute() {},
      removeAttribute() {}
    };
  }
};
globalThis.window = globalThis;
globalThis.HTMLCanvasElement = FakeCanvas;
globalThis.Image = class Image {};
globalThis.requestAnimationFrame = (cb) => setTimeout(() => cb(0), 0);

const { buildWorld, applyTimeOfDay, updateWorld } = await import('../src/world.js');

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xf3b36a, 30, 95);
const world = buildWorld(scene);
const names = [0, 0.18, 0.4, 0.55, 0.74, 0.86, 0.96].map((tod) =>
  applyTimeOfDay(world, scene, tod, { strength: 0, radius: 0 })
);
for (let i = 0; i < 30; i++) updateWorld(world, i * 0.2, 0.016);
const name = names[4];

const counts = { meshes: 0, groups: 0, lights: 0, points: 0 };
scene.traverse((o) => {
  if (o.isMesh) counts.meshes++;
  if (o.isGroup) counts.groups++;
  if (o.isLight) counts.lights++;
  if (o.isPoints) counts.points++;
});

const people = world.life.people.length;
const vehicles = world.life.vehicles.length;

if (people < 20) throw new Error(`too few people: ${people}`);
if (vehicles < 3) throw new Error(`missing vehicles: ${vehicles}`);
if (counts.meshes < 400) throw new Error(`scene too sparse: ${counts.meshes} meshes`);
if (!String(name).includes('Golden')) throw new Error(`bad tod name: ${name}`);

console.log(
  JSON.stringify(
    {
      ok: true,
      timeOfDay: name,
      people,
      vehicles,
      animals: world.life.animals.length,
      lamps: world.lamps.length,
      fans: world.fans.length,
      ...counts
    },
    null,
    2
  )
);
