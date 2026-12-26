/* ------------------------------------------------------------------ */
/*  Landmark aggregator — every hand-built set-piece of the city       */
/* ------------------------------------------------------------------ */
import { createHongya } from './landmark-hongya.js';
import { createLiziba } from './landmark-liziba.js';
import { createRaffles, createMonument, createNanshan, createTeahouse, createStiltHouses } from './landmark-core.js';
import { createCableway, createBridges } from './landmark-river.js';

export function createLandmarks(ctx) {
  const systems = [
    createHongya(ctx),
    createLiziba(ctx),
    createRaffles(ctx),
    createMonument(ctx),
    createNanshan(ctx),
    createTeahouse(ctx),
    createStiltHouses(ctx),
    createCableway(ctx),
    createBridges(ctx),
  ];

  return {
    systems,
    update(t, dt) {
      for (const s of systems) {
        if (s && typeof s.update === 'function') s.update(t, dt);
      }
    },
  };
}
