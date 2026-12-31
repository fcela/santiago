// Rúa de Bonaval between the garden of San Domingos and the cross: nos. 2 to 20 on the south side and the houses opposite, from a drive of September 2024 on Mapillary. Rows as in groundfloor.js.
import { drawGroundFloors, groundFloors } from './groundfloor.js';
import { planTerrace } from './terrace.js';
const WHITE = '#e9e8e3', BLACK = '#1d2022', GREEN = '#1f5a45', DARK = '#23383c', BROWN = '#5a3a2a', ORANGE = '#8c6240', STONE = '#9a8c74', GREY = '#a8a59c', W = '#e2e0d8', CREAM = '#e3ddcd', WARM = '#9c7f68';
const white = { m: 'p', l: W, p: W };
const F = groundFloors([
  // South side, from west to east: hotel, 2, 4, 6, 8, 10, 12, 14, 16, 18
  [96960031, 580.1, -139.2, 17.5, 2.7, `W.42:.8${BLACK} D.62:1.1${BLACK} W.8:.9${BLACK} D.93:1.05${BLACK}`, { m: 'p', l: CREAM, p: CREAM, h: 5.6, U: ['www:.95'], at: [[.45, .68, .9]], f: '#3c4144' }],
  [96960036, 593.2, -140.2, 8.6, 2.6, `W.2:.6${BLACK} D.48:.95${BLACK} D.82:1.05${BLACK}`, { m: 'p', l: CREAM, p: CREAM, h: 7.6, apron: 1, U: ['w1:1', 'w1:1'], at: [[.48], [.48]], f: '#3c4144' }],
  [96960036, 598.3, -134, 13.4, 2.6, '', { m: 'p', l: CREAM, p: CREAM, U: [] }],
  [97230296, 605.4, -141.3, 6, 2.8, `W.3:1.05${BLACK} D.74:1.15${BLACK}`, { m: 'p', l: CREAM, p: CREAM, c: GREY, h: 6.2, U: ['r2:1.05'], f: '#4a4f50', base: [.7, '#a9a79f'] }],
  [1235590400, 611.1, -141.8, 5.5, 2.8, `D.25:1.05${BROWN} W.72:.6${WHITE}`, { ...white, U: ['w1:.9'], at: [[.27]] }],
  [97230278, 617.4, -142.4, 7.1, 2.8, `W.2:.75${WHITE} W.5:1.05${BROWN} D.82:1.2${DARK}`, { ...white, U: ['w2:1'], base: [.6, '#a49c8e'] }],
  [97230326, 624.4, -143, 7.1, 3, `D.2:1.05${BROWN} D.5:1.1${BLACK} D.8:1.1${BROWN}`, { m: 'p', l: W, p: W, c: WARM, U: ['rbr:1.05', '0'], y: [[.02, .98, 1, 1, WHITE, .75]], f: '#28472f' }],
  [97230262, 631.3, -143.7, 6.7, 2.8, `W.08:.4${BLACK} W.27:.6${BLACK} D.54:1${WHITE} D.82:1.05${WHITE}`, { ...white, U: ['www:.5,.55,1'], at: [[.12, .3, .8]], apron: 1 }],
  [97230298, 638.1, -144.3, 6.8, 2.8, `W.14:.55${BLACK} W.34:.6${BLACK} D.6:1.05#b9bdb8 D.85:1.05#b9bdb8`, { m: 'p', l: '#bdb5a6', p: '#cbc4b6', U: ['w3:.85'], f: '#5a4a40', base: [.7, '#6f675c'] }],
  [97230335, 644.7, -144.9, 6.5, 2.9, `G.3:2${WHITE} D.75:1.15${BLACK}`, { m: 's', c: '#a59a86', U: ['r2:1'] }],
  [97230320, 651.8, -145.7, 7.7, 2.7, `D.32:1.1${BLACK}`, { ...white, U: [] }],
  [97230312, 658, -146.6, 4.8, 2.7, `B.5:1.2${BLACK}`, { ...white, U: [] }],
  [97230312, 660.7, -141.5, 11.2, 2.7, `W.3:1.3${BLACK} W.75:1.5${BLACK}`, { ...white, U: ['w1:1.2'], at: [[.3]], f: '#2b3336' }],
  // North side, from east to west
  [96960050, 621.7, -148.5, 8.1, 3.1, `D.14:1.05${BLACK} S.5:2.3${WHITE} D.85:1.2${WHITE}`, { m: 'p', k: 'rubble', p: '#cfccc4', U: ['w3:1.15', 'w3:1.05'] }],
  [96960050, 624.4, -154.9, 12.6, 5.4, '', { m: 'p', k: 'rubble', p: '#cfccc4', U: [] }],
  [96960042, 614.5, -148.2, 6.3, 2.7, `D.45:1.1${WHITE} W.84:.95${WHITE}`, { ...white, c: '#b3a88f', U: ['r2:.95'], at: [[.45, .84]], base: [.7, '#b3a88f'] }],
  [96960094, 608.1, -147.9, 6.7, 2.7, `W.2:.9${WHITE} D.55:1${WHITE} W.86:.6${WHITE}`, { ...white, apron: 1, U: ['ww:1,.7'], at: [[.52, .86]], base: [.75, '#7d8ea6'] }],
  [96960039, 601, -147.5, 7.5, 2.9, `D.16:1.15${BLACK} W.48:1.1${BROWN} D.82:1.15${BLACK}`, { m: 'p', l: '#776f63', p: '#807a70', U: ['b2:1.05', 'w2:1'] }],
  [96960058, 595.4, -147.1, 3.8, 2.9, `D.5:1.3#8fa9ae`, { m: 's', k: 'rubble', U: ['w1:1', 'w1:1'] }],
  [96960087, 590.2, -146.9, 6.6, 2.9, `D.2:1.05${BLACK} D.67:2${DARK}`, { m: 'p', l: '#d3d1ca', p: '#d3d1ca', c: GREY, U: ['w2:1', 'w2:1'] }],
  [96960098, 583.2, -146.7, 7.4, 3, `D.42:1.25${GREEN} L.82:1${GREEN}`, { ...white, U: ['r2:1.05', 'r2:1.05'], at: [[.42, .82], [.42, .82]], base: [.8, '#a2957f'] }],
  [96959995, 574.9, -146.4, 9.3, 2.8, `W.2:.9${ORANGE} D.48:1.05${ORANGE} W.74:.8${ORANGE}`, { m: 's', k: 'rubble', U: ['w3:.95'] }],
  [96960029, 562.7, -149, 7.3, 2.8, `D.26:1.15${GREEN} D.72:1.05${GREEN}`, { ...white, apron: 1, U: ['w2:1'] }],
  [96960068, 556.1, -150.9, 6.5, 2.9, `D.3:1.5${GREEN} D.77:1.2${BLACK}`, { m: 'p', l: '#867b6e', p: '#7f7468', c: '#8d8271', U: ['b2:1'] }],
  [96960065, 549.3, -152, 7.1, 3, `W.2:1.1${WHITE} D.52:1.1${BLACK} D.83:1.1${BLACK}`, { m: 'p', l: '#b9c0c6', p: W, h: 11.8, U: ['r3:1', '0', '0'], B: [0], y: [[.02, .98, 1, 2, WHITE, .7]] }]
], STONE);
export const planRowBonaval = W => planTerrace(W, F.T);
export const rowBonaval = (B, K, W, c) => drawGroundFloors(B, K, W, c, F);
