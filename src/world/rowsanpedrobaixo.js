// Lower half of Rúa de San Pedro, from the square at its foot to Travesa de San Pedro: ground floors and corrected floors above, from a drive of 11 May 2016 and a walk
// of 9 November 2017 on Mapillary. Only houses that could be read and placed with certainty are here. Rows as in groundfloor.js.
import { drawGroundFloors, groundFloors } from './groundfloor.js';
import { planTerrace } from './terrace.js';
const WHITE = '#e9e8e3', BLACK = '#1d2022', GREEN = '#1f3f34', BROWN = '#4a3226', STONE = '#a29379', W = '#e4e2da';
const white = { m: 'p', l: W, p: W };
const F = groundFloors([
  // North side, from west to east
  [97404822, 512.5, -130.3, 3.8, 3, `D.27:1${GREEN} S.72:1.2${GREEN}`],
  [97405041, 517.3, -127.4, 7.5, 3, `R.12:1.4#cfcfca S.38:1.3#8a8d86 D.62:1.05${BROWN} D.86:1.35#7a4a26`, { ...white, U: ['b3:1', 'b3:1'] }],
  [97404833, 522.4, -124.2, 4.5, 3, `D.28:1.15${BLACK} d.73:1.15${WHITE}`],
  [97405039, 525.9, -122.1, 3.5, 2.9, `D.27:.9#2b343c D.74:.9#2b343c`, { c: '#b09a76', f: '#4f5f6c' }],
  [97404924, 530.4, -119.4, 7, 2.9, `W.16:.95#5d7488 D.48:1.15#4f6f8c D.83:.95#6a6e6c`, { m: 'p', p: '#dfe6e8', l: '#dfe6e8', U: ['wbw:.95'], f: '#4f6f8c' }],
  [97405023, 535.1, -116.6, 4, 2.9, `R.29:1.4#d0d1cc d.74:1.05${WHITE}`, { ...white, U: ['w2:1', 'r2:.95'], base: [.9, '#8b8577'] }],
  [97404940, 538.9, -114.4, 4.7, 3, `O.29:1.45 O.73:1.45`, { m: 'p', p: W, U: ['w2:1.05', 'r2:1.05', '0'], y: [[.02, .98, 2, 2, WHITE, .5]], w: [[.02, .98, 2.55, '#c39d80', .95]] }],
  [97405011, 544.8, -110.9, 9, 3, `D.13:1.15${GREEN} S.37:1.7#2f4038 D.62:1.15${BROWN}`, { m: 'p', p: W, U: ['b3:1.05', '0', '0'], y: [[.02, .98, 1, 2, WHITE, .7]] }],
  // Corner of Travesa de San Pedro and the first houses above it
  [97404760, 605.6, -80.3, 9.7, 3, `W.24:1.15${WHITE} d.52:1.1#a8443c D.82:1.1#8a8d8c`, { ...white, U: ['w3:1', 'r3:1'], B: [1], base: [.95, '#b7b2a4'], a: [[0, .06, 0, 9.4, STONE, 'ashlar']] }],
  [97225180, 620.4, -80.9, 6.8, 3, `S.3:1.45#8a9ab0 D.76:1.05#2a2f36`, { ...white, U: ['w2:1.05', 'w2:1.05'], base: [.85, '#8f9cb5'] }],
  [97225218, 626, -82, 4.5, 2.9, `D.27:1.2#3a2a28 D.74:1.2#3a2a28`, { ...white, U: ['w2:1', 'w2:1'], w: [[.03, .97, 2.5, '#6b2430', .7]], base: [.8, '#8f9cb5'] }],
  // South side, from west to east; openings from east to west
  [1272093957, 485.8, -133.5, 7, 3, `d.2:1.1${WHITE} d.5:1.2${WHITE} d.81:1.2${WHITE}`, { ...white, n: [[.03, .25, 2.75, 3.15, '#e8ecef']] }],
  [97405002, 493.3, -130.4, 9.2, 2.8, `D.3:1.1#34463a D.7:1.1#34463a`, { m: 's', c: '#94846a', k: 'rubble', base: [.9, '#7d7a72'] }],
  [97404801, 499.4, -127.6, 4.2, 3.1, `D.22:1.05${BROWN} S.68:1.7#3a2119`, { m: 'p', p: '#ded8c6', l: '#ded8c6' }],
  [539822350, 502.7, -125.4, 3.8, 3.1, `R.42:1.3#4a4c4c`, { m: 'p', p: '#ded8c6', l: '#ded8c6', n: [[.2, .62, 2.55, 3.05, '#8c979c']] }],
  [97404852, 508.9, -121.9, 10.3, 3.2, `D.38:1.1${BLACK} D.6:1.1${BLACK} D.83:1.1${BLACK}`, { m: 's', U: ['r3:1', '0', '0'], at: [[.12, .36, .73]], y: [[.52, .65, 0, 0, WHITE, .45], [.82, .97, 0, 0, WHITE, .45], [.02, .98, 1, 2, WHITE, .75]], arch: [[.38, .55, 2.3], [.6, .55, 2.3], [.83, .55, 2.3]] }],
  [1235861331, 521.8, -114.4, 5.9, 3, `D.2:1.05${GREEN} S.64:2.1${GREEN}`],
  [97405029, 527.1, -111.3, 6.5, 3, `D.28:1.6${GREEN} D.72:1.5${GREEN}`, { l: W }],
  [1235861334, 532.2, -108.2, 5.4, 3, `D.26:1.1${BLACK} D.72:1.15${GREEN}`],
  [97404899, 536.9, -105.4, 5.5, 3, `D.4:1.6#26302c`, { l: '#c8cbbe', p: '#c8cbbe' }],
  [97405090, 541.9, -102.5, 6, 3, `D.2:1${BROWN} R.64:2#8a8468`],
  [97404877, 547.4, -99.2, 6.8, 3, `D.26:1.05${BROWN} D.73:1.1${BROWN}`, { l: W }],
  [97404951, 563.6, -89.8, 5.9, 3, `D.17:1#3a3a36 S.48:1.6#3b3428 R.81:1.15#6f7470`],
  [1235861328, 567.6, -87.7, 3.2, 3, `D.27:.95${BLACK} S.73:1${BLACK}`],
  [97405017, 586.6, -77.9, 6.5, 3.1, `G.3:2.7#33473f D.67:.95${BLACK} D.88:.95${BLACK}`],
], STONE);
export const planSanPedroBaixo = W => planTerrace(W, F.T);
export const sanPedroBaixo = (B, K, W, c) => drawGroundFloors(B, K, W, c, F);
