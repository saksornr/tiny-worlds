import './style.css';
import { DioramaEngine } from './scene/DioramaEngine';
import { HudController } from './ui/HudController';

function bootstrap(): void {
  const canvasContainer = document.getElementById('canvas-container');
  const hudRoot = document.getElementById('hud-root');

  if (!canvasContainer || !hudRoot) {
    throw new Error('Missing #canvas-container or #hud-root mount elements.');
  }

  try {
    const engine = new DioramaEngine(canvasContainer);
    new HudController(hudRoot, engine);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    canvasContainer.innerHTML = `
      <div style="display:flex;height:100%;align-items:center;justify-content:center;padding:24px;color:#f8f1e3;text-align:center;">
        <div>
          <h2 style="font-family:Georgia,serif;margin-bottom:8px;">WebGL Unavailable</h2>
          <p style="opacity:0.78;font-size:14px;">Could not initialize the 3D New Orleans miniature: ${msg}</p>
        </div>
      </div>
    `;
  }
}

bootstrap();
