// Ground floors of single houses between the streets that have files of their own, opening by opening from street pictures of 2015 to 2026 on Mapillary:
// Vía Sacra 1, Praza de Cervantes, and Rúa da Fonte Sequelo. Rows as in groundfloor.js.
import { drawGroundFloors, groundFloors } from './groundfloor.js';
import { planTerrace } from './terrace.js';
const STONE = '#948a77', DARK = '#1e2123', GREEN = '#1c3a2e', BLUE = '#2b3d4e', WHITE = '#dddcd6';
const ROWS = [
  [193133679, 187.3, -58.4, 7.3, 4, `D.17:.95#5f3026 D.47:1.4${BLUE} W.85:1.15${BLUE}`],
  [193133645, 235, -56, 4.5, 4, `M.17:1${DARK} D.66:1.8#211d1a`],
  [1234297611, 241.5, 103.2, 8.1, 3.5, `D.13:1.05${DARK} S.47:2.3#2a1a1a D.88:1.1${GREEN}`, { l: WHITE, p: WHITE, base: [.75, STONE, 'ashlar'], U: ['r3:1.1', 'r3:1.1', '0'], y: [[.02, .98, 2, 2, '#e9e8e3', .5]] }],
  [539989573, 247.8, 101.4, 5.1, 3.5, `D.2:1.1${GREEN} B.52:.6${DARK} D.83:1.1${GREEN}`, { p: '#b5b2aa' }],
  [193316549, 252.7, 100.9, 4.8, 3.5, `D.28:1${DARK} S.72:1.3${DARK}`],
  [193316566, 260.6, 101.4, 11.1, 3.6, `S.15:1.5${DARK} D.4:1.1${DARK} D.62:1.4${DARK} S.86:1.6${DARK}`],
];
const F = groundFloors(ROWS, STONE);
export const planCasasSoltas = W => planTerrace(W, F.T);
export function casasSoltas(B, K, W, c) {
  drawGroundFloors(B, K, W, c, F);
}
