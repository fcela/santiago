// Rúa de Xelmírez from Rúa Nova to Preguntoiro: ground floors and corrected floors above of fifteen houses, from panoramas of 15 October 2026 on Mapillary. Rows as in groundfloor.js.
import { drawGroundFloors, groundFloors } from './groundfloor.js';
import { planTerrace } from './terrace.js';
const WHITE = '#e9e8e3', GREEN = '#1c3a2c', DARK = '#1d2321', STONE = '#9c917d', W = '#e4e2da', G = (p, q) => [.02, .98, p, q, WHITE, .6];
const F = groundFloors([
  // North side, from west to east
  [193141438, 188.1, 94.9, 6.4, 3.1, `S.3:1.4${DARK} O.73:1.1`, { U: ['w3:1', 'r3:1', '0', '0'], y: [G(2, 3)] }],
  [193141462, 195.3, 96.5, 8.3, 3.4, 'S.2:1.7#4a2a62 S.55:1.7#4a2a62 D.88:1.25#8a5a30', { m: 'p', p: W, U: ['b3:1.05', '0', '0'], y: [G(1, 2)] }],
  [193141436, 202.6, 98.1, 6.6, 3.4, `S.19:1.45#24352c D.52:1.2${GREEN} S.83:1.4${DARK}`, { m: 'p', p: W, U: ['b3:1', '0', '0'], y: [G(1, 2)] }],
  [193141456, 207.6, 99.3, 3.8, 3.3, 'D.28:1.15#cfcdc6 d.76:1.1#cfcdc6', { m: 'p', p: W, l: W, U: ['r2:.9', 'r2:.9', 'w2:.85'] }],
  [193141452, 211.4, 99.8, 3.8, 3.2, 'D.28:1.1#2a241f D.77:1.05#2a241f', { m: 'p', p: W, l: W, U: ['r2:1', 'r2:1'], B: [1], f: '#26352e' }],
  // South side, from east to west
  [1234297609, 235.3, 104.3, 4.7, 3.4, `D.28:1.3#d9d6cd D.73:1.25${GREEN}`],
  [539989575, 230.9, 104.2, 4.1, 3.4, 'D.27:1.25#c9c8c2 D.75:1.25#c9c8c2', { m: 'p', p: W, U: ['b2:1', '0'], y: [G(1, 1)] }],
  [193316558, 226.6, 104.2, 4.4, 3.3, 'd.3:1.25#dcd9cf S.77:1.35#2c3a36', { U: ['b2:1', '0'], y: [G(1, 1)] }],
  [193316499, 221, 103.9, 6.9, 3.3, `D.19:1.8${GREEN} R.52:1.2#d2d0c8 S.82:1.5${WHITE}`, { U: ['r3:1.1', '0', '0'], y: [G(1, 2)] }],
  [193316496, 213.6, 103.6, 7.9, 3.2, `S.17:1.3#d8d6cc S.47:1.4#2b3a33 R.82:1.4#1d1f22`, { U: ['r4:1', '0', '0'], y: [G(1, 2)] }],
  [193316546, 208, 103, 3.4, 3.2, 'S.27:1.15#3a2a20 D.75:1.1#3a1c1a', { U: ['r2:.95', '0', '0'], y: [G(1, 2)], n: [[.04, .52, 2.62, 2.88, '#b9c2c4']] }],
  [193316540, 205, 102.4, 2.8, 3.2, 'D.5:1.35#16241f', { l: W, U: ['r1:1.1', '0', '0'], y: [G(1, 2)] }],
  [193316521, 201.9, 102, 3.4, 3.2, 'D.45:1.5#5a2f1c', { l: W, U: ['r1:1.1', '0', '0'], y: [G(1, 2)] }],
  [193316543, 195.7, 100.6, 9.3, 3.2, '', { apron: 1, m: 'p', p: W, l: W, U: ['w2:1', 'w2:1', 'w2:1'], a: [[.94, 1, 0, 12.4, STONE, 'ashlar']] }],
  [193334551, 162.6, 94.3, 18.4, 4.1, [.09, .25, .41, .58, .74, .9].map(p => `d${String(p).slice(1)}:1.2${WHITE}`).join(' '), { m: 'p', p: '#cfc8b8', l: '#cbc3b2', U: ['b6:1.1'] }],
], STONE);
export const planRowXelmirez = W => planTerrace(W, F.T);
export const rowXelmirez = (B, K, W, c) => drawGroundFloors(B, K, W, c, F);
