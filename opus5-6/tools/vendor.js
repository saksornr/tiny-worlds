// Copies the exact three.js files the page needs out of node_modules, so the
// project runs from any static server with no install step.
import { mkdirSync, copyFileSync } from 'node:fs';
const from = 'node_modules/three/', to = 'vendor/three/';
mkdirSync(to, { recursive: true });
for (const [a, b] of [
  ['build/three.module.min.js', 'three.module.min.js'],
  ['build/three.core.min.js', 'three.core.min.js'],
  ['examples/jsm/controls/OrbitControls.js', 'OrbitControls.js'],
  ['LICENSE', 'LICENSE'],
]) copyFileSync(from + a, to + b);
console.log('three.js vendored into', to);
