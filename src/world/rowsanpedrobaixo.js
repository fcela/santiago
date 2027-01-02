// Lower half of Rúa de San Pedro, from the square at its foot to Travesa de San Pedro: ground floors and corrected floors above, from a drive of 11 May 2016 and a walk
// of 9 November 2017 on Mapillary. The names of the shops are left out. Rows as in groundfloor.js.
import { drawGroundFloors, groundFloors } from './groundfloor.js';
import { Frame } from '../engine/geometry.js';
import { balcony } from './houses.js';
import { sign } from './ruaraina.js';
import { planTerrace } from './terrace.js';
const GRAN = 'ashlar', WHITE = '#e9e8e3', BLACK = '#1d2022', GREEN = '#1f3f34', BROWN = '#4a3226', STONE = '#a29379', W = '#e4e2da';
const white = { m: 'p', l: W, p: W };
const F = groundFloors([
  // North side, from west to east
  [97405013, 501.5, -136.7, 14, 3.2, `D.29:1.25#2c2f2c D.55:1.15${GREEN} R.815:1.2#a9aca8`, { m: 's', c: '#a08f74', U: ['l3:1.2', 'l3:1.15'], at: [[.29, .55, .815], [.29, .55, .815]], f: WHITE }],
  [97404890, 509.3, -132.3, 3.9, 3, `D.3:1.25${GREEN} S.75:1.15${GREEN}`, { m: 's', c: '#a08f74', U: ['w2:1', 'w2:1'], f: '#2c6148' }],
  [97404822, 512.5, -130.3, 3.8, 3, `D.27:1${GREEN} S.72:1.2${GREEN}`],
  [97405041, 517.3, -127.4, 7.5, 3, `R.12:1.4#cfcfca S.38:1.3#8a8d86 D.62:1.05${BROWN} D.86:1.35#7a4a26`, { ...white, U: ['b3:1', 'b3:1'] }],
  [97404833, 522.4, -124.2, 4.5, 3, `D.28:1.15${BLACK} d.73:1.15${WHITE}`],
  [97405039, 525.9, -122.1, 3.5, 2.9, `D.27:.9#2b343c D.74:.9#2b343c`, { c: '#b09a76', f: '#4f5f6c' }],
  [97404924, 530.4, -119.4, 7, 2.9, `W.16:.95#5d7488 D.48:1.15#4f6f8c D.83:.95#6a6e6c`, { m: 'p', p: '#dfe6e8', l: '#dfe6e8', U: ['wbw:.95'], f: '#4f6f8c' }],
  [97405023, 535.1, -116.6, 4, 2.9, `R.29:1.4#d0d1cc d.74:1.05${WHITE}`, { ...white, U: ['w2:1', 'r2:.95'], base: [.9, '#8b8577'] }],
  [97404940, 538.9, -114.4, 4.7, 3, `O.29:1.45 O.73:1.45`, { m: 'p', p: W, U: ['w2:1.05', 'r2:1.05', '0'], y: [[.02, .98, 2, 2, WHITE, .5]], w: [[.02, .98, 2.55, '#c39d80', .95]] }],
  [97405011, 544.8, -110.9, 9, 3, `D.13:1.15${GREEN} S.37:1.7#2f4038 D.62:1.15${BROWN}`, { m: 'p', p: W, U: ['b3:1.05', '0', '0'], y: [[.02, .98, 1, 2, WHITE, .7]] }],
  [97404999, 550.3, -107, 4.4, 2.9, `B.3:1.2 O.75:1`, { ...white, t: '#7f8286', U: ['r2:1.05', 'r2:1.05'], f: WHITE }],
  [97404964, 553.5, -105, 3.3, 2.9, `O.27:1 D.74:1${BROWN}`, { m: 's', c: '#978669', U: ['r2:.95', 'r2:.95'], f: WHITE }],
  [97404888, 556.3, -103.3, 3.1, 2.9, `D.28:.85${BLACK} D.74:.85${BLACK}`, { ...white, k: GRAN, U: ['b3:.6', 'r3:.6'], B: [0] }],
  [97404813, 559.9, -101.2, 5.2, 2.9, `D.3:1.1${BROWN} W.75:.8`, { m: 'p', l: '#a39c8e', p: '#a39c8e', U: ['r2:1.15', 'b2:1.1'], B: [1], f: WHITE }],
  [97404996, 564.5, -98.7, 5.4, 2.9, `W.2:.45 D.52:1.35#6a3d22 W.84:.45`, { m: 's', c: '#83796a', U: ['b1:1.3', 'b1:1.3'], B: [0, 1], at: [[.62], [.62]], f: WHITE }],
  [97404779, 569.3, -96.2, 5.5, 2.9, `D.25:1.05#1f3a38 W.7:1.15#2f5a44`, { ...white, h: 11.3, U: ['b2:1.05', 'b2:1.05', '0'], B: [0, 1], f: '#2b2d2e', y: [[.02, .98, 2, 2, '#5d6266', .45]], base: [.6, STONE, GRAN] }],
  [97404989, 573.7, -94, 4.3, 3.1, `D.27:1${WHITE} D.74:1#26352f`, { ...white, U: ['r2:.95', 'r2:.95'], arch: [[.27, .5, 2.35], [.74, .5, 2.35]] }],
  [97405079, 577.5, -92.1, 4.3, 2.9, `d.2:.9${WHITE} D.52:.95#7a2428 D.82:.9${BROWN}`, { m: 's', c: '#958770', U: ['w3:.8', 'wbw:.8'], f: WHITE }],
  // The three houses above these, up to no. 41, also face Rúa do Medio and are in travesasanpedro.js; 97404791 is out of sight in the pictures
  // South side, from west to east; openings from east to west
  [1272093957, 485.8, -133.5, 7, 3, `d.2:1.1${WHITE} d.5:1.2${WHITE} d.81:1.2${WHITE}`, white],
  [97405002, 493.3, -130.4, 9.2, 2.8, `D.3:1.1#34463a D.7:1.1#34463a`, { m: 's', c: '#827c6f', k: 'rubble', base: [.9, '#7d7a72'] }],
  [97404801, 499.4, -127.6, 4.2, 3.1, `D.22:1.05${BROWN} S.68:1.7#3a2119`, { m: 'p', p: '#ded8c6', l: '#ded8c6' }],
  [539822350, 502.7, -125.4, 3.8, 3.1, `R.42:1.3#4a4c4c`, { m: 'p', p: '#ded8c6', l: '#ded8c6', n: [[.2, .62, 2.55, 3.05, '#8c979c']] }],
  [97404852, 508.9, -121.9, 10.3, 3.2, `D.38:1.1${BLACK} D.6:1.1${BLACK} D.83:1.1${BLACK}`, { m: 's', U: ['r3:1', '0', '0'], at: [[.12, .36, .73]], y: [[.52, .65, 0, 0, WHITE, .45], [.82, .97, 0, 0, WHITE, .45], [.02, .98, 1, 2, WHITE, .75]], arch: [[.38, .55, 2.3], [.6, .55, 2.3], [.83, .55, 2.3]] }],
  [97404840, 516.3, -117.7, 6.9, 3, `D.4:1.1${BLACK} D.82:1.5#4a4238`, { m: 's', c: '#8f826c', U: ['r3:1.05', '0'], f: WHITE, y: [[.02, .98, 1, 1, WHITE, .6]], n: [[.58, .65, 1.2, 2.1, '#2a2724']] }],
  [1235861331, 521.8, -114.4, 5.9, 3, `D.2:1.05${GREEN} S.64:2.1${GREEN}`],
  [97405029, 527.1, -111.3, 6.5, 3, `D.28:1.6${GREEN} D.72:1.5${GREEN}`, { l: W }],
  [1235861334, 532.2, -108.2, 5.4, 3, `D.26:1.1${BLACK} D.72:1.15${GREEN}`],
  [97404899, 536.9, -105.4, 5.5, 3, `D.4:1.6#26302c`, { l: '#c8cbbe', p: '#c8cbbe' }],
  [97405090, 541.9, -102.5, 6, 3, `D.2:1${BROWN} R.64:2#8a8468`],
  [97404877, 547.4, -99.2, 6.8, 3, `D.26:1.05${BROWN} D.73:1.1${BROWN}`, { l: W }],
  [97404910, 553.1, -95.9, 6.4, 3.1, `D.2:1.7#1f2122 S.66:1.9#1f2122`, { m: 's', c: '#8c7f69', U: ['b2:1.15', 'r2:1.1'], B: [0], f: WHITE }],
  [97404973, 558.4, -92.7, 5.9, 3, `D.2:1${GREEN} D.52:1${GREEN} D.8:1.25#1f4236`, { ...white, U: ['r3:1', 'r3:1'], f: WHITE, base: [.6, STONE, GRAN] }],
  [97404951, 563.6, -89.8, 5.9, 3, `D.17:1#26332e S.72:1.5#3b3428`, { m: 's', c: '#83786a', U: ['b3:1', '0', '0'], B: [0], y: [[.02, .98, 1, 2, WHITE, .6]] }],
  [1235861328, 567.6, -87.7, 3.2, 3, `D.29:1.3#1f2723 d.8:.75${WHITE}`, { m: 's', c: '#a38f6e', U: ['b1:1.2', 'b1:1.1'], f: WHITE }],
  [1235861325, 570.5, -85.3, 4.3, 3, `D.12:.8${GREEN} D.35:.85${GREEN} G.75:1.95#1f3f30`, { m: 'p', l: '#a59f95', p: '#a59f95', U: ['r1:1.05', 'w2:1'], at: [[.72], [.27, .72]], f: WHITE, y: [[.04, .42, 0, 0, WHITE, .4]] }],
  [1235861324, 575.1, -82.9, 5.9, 2.9, `D.13:.95#1f4a34 S.46:2.1${BLACK} S.84:1.25#7a3a34`, { m: 's', c: '#a5957a', U: ['w3:1', '0'], f: WHITE, y: [[.02, .98, 1, 1, WHITE, .6]] }],
  [97404959, 580.8, -80.7, 6.4, 3, `D.17:1.1#23302c D.5:1#23302c D.82:1.1#23302c`, { m: 's', c: '#9a8a70', U: ['b3:1.05', 'w3:1'], B: [0], f: WHITE }],
  [97405017, 586.6, -77.9, 6.5, 3.1, `G.2:2.1#bdbebb D.48:.8${BLACK} D.64:.8${BLACK} S.87:1.45#23272a`, { m: 'p', l: '#bdbab2', p: '#bdbab2', t: '#aaa79f', U: ['w4:.95', '0', '0'], f: WHITE, y: [[.02, .98, 1, 2, WHITE, .75]] }],
  [97404770, 595.6, -74.2, 12.9, 3, `W.09:1.05 D.26:1.05${BLACK} W.43:1.05 W.6:1.05 D.77:1.05${BROWN} W.92:1.05`, { ...white, U: ['r6:1.05', 'w6:1'], f: WHITE, base: [.7, STONE, GRAN], a: [[0, 1, 2.85, 3.05, STONE, GRAN]] }],
  [97404968, 604.2, -71.3, 5.3, 3, `D.18:1#2b2b28 W.5:1.4 R.84:1.15#b4b6b2`, { ...white, U: ['r3:1.05', '0'], f: WHITE, y: [[.02, .98, 1, 1, WHITE, .6]], base: [.7, STONE, GRAN] }],
], STONE);
// Side of the corner house on the garden: white, with one long balcony near the corner. Its northern half is hidden by a tree in the pictures
const SIDE = [[502.6, -152.9], [495.3, -140.1]];
F.T[97405013].push([498.95, -146.5, 0, W, { g: 3.2, G: `D.44:1.1${BLACK} W.2:.9 W.71:.75`, U: ['lwl:1.15', 'w3:1.1'], at: [[.44, .2, .8], [.2, .44, .8]], t: 's', f: WHITE, a: [[.975, 1, 0, 12, STONE, GRAN]] }]);
export const planSanPedroBaixo = W => planTerrace(W, F.T);
export const sanPedroBaixo = (B, K, W, c) => {
  drawGroundFloors(B, K, W, c, F); const y = Math.min(...SIDE.map(p => W.ground(...p))), f = Frame.wall(B, ...SIDE[0], ...SIDE[1], y), up = Math.max(...SIDE.map(p => W.ground(...p))) - y; balcony(f, f.length * .61, f.length * .97, up + 3.3, c, .7);
  const d = Frame.wall(B, 489, -132.2, 482.6, -134.8, W.ground(488.4, -132.9)); sign(K, d, .75, 2.95, .95, .55, '#eceeee', [['PAZOS COUTO', .08, .2, .1]], '#5c6468'); // dental practice, 2017
};
