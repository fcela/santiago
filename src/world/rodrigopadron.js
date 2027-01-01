// Avenida de Rodrigo de Padrón, a street of plum trees west of the old town: the long white house with a projecting glazed gallery along its whole upper floor and its stone
// neighbour with iron balconies, from street pictures of October 2015 on Mapillary. Format of the tables in terrace.js.
import { planTerrace, terrace } from './terrace.js';
const WHITE = '#dcdad3', GRAN = '#a0937e', GAL = '#e3e3df', GREEN = '#3c4f4a';
const S = {
  193113672: [
    [[-38.3, 278.3, 9.9, WHITE, { g: 3.5, G: `F.15:1.7${GREEN} F.38:1.7${GREEN} F.61:1.7${GREEN} F.82:1.7${GREEN}`, U: ['l4:1.15', '0'], at: [[.15, .38, .61, .82]], t: 's', k: [[0, 1, '#b5a68d']], a: [[.95, 1, 0, 9.9, GRAN, 'ashlar'], [0, 1, 3.4, 3.55, GRAN, 'ashlar']], y: [[.02, .84, 1, 1, GAL, .9]] }]],
    [[-46.6, 288.5, 0, WHITE, { g: 3.5, G: `F.055:1.5${GREEN} F.14:1.5${GREEN} D.23:1.2#2b3532 W.31:1.1 W.39:1.1 D.47:1.2#2b3532 D.58:1.2#2b3532 B.66:1.1 D.75:1.3#2b3532 W.84:1.1 D.93:1.2#2b3532`, U: ['llbblllbbll:1.05', '0'], t: 's', k: [[0, 1, '#b9b0a0']], a: [[0, .025, 0, 9.9, GRAN, 'ashlar'], [0, 1, 3.4, 3.55, GRAN, 'ashlar']], y: [[.02, .545, 1, 1, GAL, .95], [.55, .995, 1, 1, GAL, .85]], s: 1 }]],
    [[-35.6, 288.8, 0, WHITE, { g: 3.5, G: 'D.2:1.2#2b3532 W.45:1.1 D.7:1.2#2b3532', U: ['w5:1.05', 'w5:1.05'], t: 's' }]]
  ].flat(),
  1256334157: [[-50.2, 304.4, 10.6, '#9c8c70', { g: 3.3, m: 'ashlar', G: 'O.2:1.7#1f2422 D.5:1.3#2b2420 O.8:1.7#1f2422', U: ['b3:1.1', '0'], at: [[.2, .5, .8]], t: 's', y: [[.02, .98, 1, 1, GAL, .9]], n: [[.62, .98, 2.75, 3.25, '#1d1f20']] }]],
};
// Purple-leaved plums along the convent wall, and those on the slope below San Francisco
const PLUM = [[-61.5, 312.9], [-65.7, 280.8], [-60.6, 319.7], [-64, 293.7], [-63.1, 300.3], [-64.9, 287.1], [-62.3, 306.8], [-67.3, 273.1], [40.5, -263.8], [46.9, -267.5], [52, -270.7], [56.7, -275]];
export function planRodrigoPadron(W) {
  planTerrace(W, S); for (const t of W.trees) if (PLUM.some(([x, z]) => Math.hypot(t[0] - x, t[1] - z) < 1)) { t[3] = 4; t[2] = Math.min(t[2], 6); }
  W.trees = W.trees.filter(t => Math.hypot(t[0] - 51.2, t[1] + 263.6) > 1); // it stood in the retaining wall
  // The broad dark conifer with two tops at the edge of the Alameda closes the view down the avenue
  for (const t of W.trees) if (Math.hypot(t[0] + 60.2, t[1] - 356.7) < 1) { t[2] = 23; t[4] = 13; } W.trees.push([-63.4, 358.2, 21, 2, 12], [-58.2, 358.6, 18, 2, 11]);
  for (const b of W.city.bench) if (b[0] > -100 && b[0] < -25 && b[1] > 235 && b[1] < 345) b[4] = '#1f4438';
}
export const rodrigoPadron = (B, K, W, c) => terrace(B, K, W, c, S);
