// Ground floors of single houses between the streets that have files of their own, opening by opening from street pictures of 2015 to 2026 on Mapillary:
// Vía Sacra 1 and the house with the lantern behind San Paio, the corner shop of San Miguel dos Agros and its neighbour, Praza de Cervantes, and Rúa da Fonte Sequelo. Rows as in groundfloor.js.
import { Frame } from '../engine/geometry.js';
import { drawGroundFloors, groundFloors } from './groundfloor.js';
import { lantern } from './palaces.js';
import { planTerrace, rowsOf } from './terrace.js';
const STONE = '#948a77', DARK = '#1e2123', GREEN = '#1c3a2e', BLUE = '#2b3d4e', WHITE = '#dddcd6';
const ROWS = [
  [193133679, 187.3, -58.4, 7.3, 4, `D.17:.95#5f3026 D.47:1.4${BLUE} W.85:1.15${BLUE}`],
  [541432351, 177.9, -41.8, 10.2, 3.2, `B.25:.8${DARK} B.55:.8${DARK} D.85:1.1${DARK}`],
  [193316536, 249.8, -161.5, 7.2, 3.6, `S.37:1.8#22302c D.86:1.15${GREEN}`], [193316536, 253.3, -158.5, 5.5, 3.6, 'M.24:1.15#8b9296 S.7:1.3#22302c'],
  [193316510, 242.6, -162, 7.2, 3.6, 'R.27:1.35#3a4046 R.71:2.3#3a4046'],
  [193133645, 235, -56, 4.5, 4, `M.17:1${DARK} D.66:1.8#211d1a`],
  [1234297611, 241.5, 103.2, 8.1, 3.5, `D.13:1.05${DARK} S.47:2.3#2a1a1a D.88:1.1${GREEN}`, { l: WHITE, p: WHITE, base: [.75, STONE, 'ashlar'], U: ['r3:1.1', 'r3:1.1', '0'], y: [[.02, .98, 2, 2, '#e9e8e3', .5]] }],
  [539989573, 247.8, 101.4, 5.1, 3.5, `D.2:1.1${GREEN} B.52:.6${DARK} D.83:1.1${GREEN}`, { p: '#b5b2aa' }],
  [193316549, 252.7, 100.9, 4.8, 3.5, `D.28:1${DARK} S.72:1.3${DARK}`],
  [193316566, 260.6, 101.4, 11.1, 3.6, `S.15:1.5${DARK} D.4:1.1${DARK} D.62:1.4${DARK} S.86:1.6${DARK}`],
];
const F = groundFloors(ROWS, STONE);
export const planCasasSoltas = W => planTerrace(W, F.T);
export function casasSoltas(B, K, W, c) {
  drawGroundFloors(B, K, W, c, F); const b = W.buildings.find(b => b.id === 541432351), { e } = rowsOf(b, F.T)[0], f = Frame.wall(B, ...e[0], ...e[1], Math.max(W.ground(...e[0]), W.ground(...e[1]))); lantern(f, K, f.length * .7, 3.2);
}
