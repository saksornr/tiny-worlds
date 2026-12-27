export function seededRandom(seed = 1812) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}
export function smoothstep(t) { return t * t * (3 - 2 * t); }
export function mix(a, b, t) { return a + (b - a) * t; }
export function wrap01(t) { return ((t % 1) + 1) % 1; }
export const LANDMARKS = [
  { id: 'cathedral', name: 'St. Louis Cathedral', kicker: 'THE HEART OF THE QUARTER', position: [0, 12.8, -11], target: [0, 3, -10], distance: 40, description: 'Three storybook spires rise over the rooftops. Look a little closer: there are clock faces, shuttered windows, and a quiet courtyard tucked behind the cathedral.' },
  { id: 'square', name: 'Jackson Square', kicker: 'A LITTLE ROOM TO DAYDREAM', position: [0, 3.7, 1.7], target: [0, 1.2, 1.4], distance: 32, description: 'Follow the garden paths to the equestrian statue. Tiny neighbors linger under the oaks, an artist sets up an easel, and a brass band turns the corner.' },
  { id: 'quarter', name: 'The French Quarter', kicker: 'PASTELS, PORCHES & POSSIBILITIES', position: [-17.5, 6.7, -7], target: [-17, 2, -7], distance: 33, description: 'Peach, pistachio, and faded rose. These little Creole townhouses wear their iron balconies proudly. Find the hanging plants, striped awnings, and the laundry dancing in the breeze.' },
  { id: 'market', name: 'A little French Market', kicker: 'SOMETHING GOOD AROUND THE CORNER', position: [20, 5.6, 2.7], target: [19, 1.3, 3], distance: 33, description: 'A pocket-sized market of striped canopies, flower buckets, and colorful produce. Grab a seat by the café, then watch the green streetcar make its unhurried rounds.' },
  { id: 'river', name: 'Along the Mississippi', kicker: 'LIFE AT RIVER SPEED', position: [6, 5, 23], target: [5, 1, 22], distance: 40, description: 'A red paddlewheel turns, chimney smoke curls, and the river catches the last light. Stay a while: even the smallest voyage deserves a grand riverboat.' }
];
