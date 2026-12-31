// Upper Rúa do Medio, both sides, from the drive of 11 September 2024 on Mapillary described in travesasanpedro.js. The houses were matched to the map by their order, widths and eaves,
// and by the step in the south side where the blue house stands out past its neighbour. Rows as in groundfloor.js.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { drawGroundFloors, groundFloors } from './groundfloor.js';
import { planTerrace } from './terrace.js';
const WHITE = '#e9e8e3', W = '#e4e2da', CREAM = '#ddd4c6', GRAN = 'ashlar', STONE = '#a08d72', GREEN = '#1f3f34', BROWN = '#4a3830', DARK = '#26292b', GREY = '#868a90', LILAC = '#7f88a6', BLUE = '#2e4557';
const white = { m: 'p', l: W, p: W }, cream = { m: 'p', l: CREAM, p: CREAM }, foot = { base: [.6, STONE, GRAN] };
const F = groundFloors([
  // South side from west to east; openings from east to west
  [97230247, 659.5, -120.4, 5.3, 2.7, `D.25:1.05${BROWN} D.72:1.05${BROWN}`, { m: 's', c: '#8a7a61', k: GRAN, U: ['w2:1', 'w2:1'], f: '#4a453c' }],
  [97230258, 667.5, -123.5, 11.7, 2.8, `B.2:1.15 D.52:1.15${DARK} W.84:1`, { ...white, U: ['w3:1.1', 'w3:1'], at: [[.2, .52, .84], [.2, .52, .84]], apron: 1, ...foot }],
  [97230323, 676.9, -126.7, 8.3, 2.7, `R.18:1.1#dcdcd6 G.54:1.7#d8d6d0 D.85:.85#d8d4cc`, { ...white, U: ['w3:1', '0'], at: [[.18, .54, .85], []], y: [[.02, .98, 1, 1, WHITE, .4]], apron: 1, ...foot }],
  [97230309, 684.9, -128.8, 8, 2.8, `G.24:2.4#1f3530 D.6:1.05${GREEN} D.87:1.05#2c5a40`, { m: 'p', p: W, k: GRAN, U: ['bww:1.2,1,.95', 'bww:1.2,1,.95'], at: [[.24, .6, .87], [.24, .6, .87]] }],
  [97230334, 690.9, -130.4, 4.6, 2.7, `V.28:1#8e523a D.75:1#6f7f8c`, { ...white, h: 5.2, U: ['w2:.9'], f: '#6b625a' }],
  [97230343, 696, -131.9, 6, 2.8, `D.24:1.2${DARK} B.7:1.1`, { ...white, U: ['w2:1.05', 'w2:1'], at: [[.27, .7], [.27, .7]], apron: 1 }],
  [97230246, 701.1, -133.8, 4.8, 2.6, `D.3:1${BROWN} D.76:1${BROWN}`, { ...white, U: ['w2:.75'], f: '#3f5f70', apron: 1 }],
  [97230331, 705.7, -135.8, 5.2, 2.8, `B.24:1.1 W.5:.35 B.76:1`, { ...white, h: 6, U: ['w2:1.1'], f: '#2c3f4a', apron: 1, base: [.8, '#8d979c'] }],
  [97230318, 710.9, -138, 6.1, 2.8, `G.38:2.1#2a3a3e D.84:.95${DARK}`, { m: 'p', l: '#d6c9b6', p: CREAM, U: ['w2:.95'], at: [[.35, .78]], f: '#7d6f62' }],
  [97230313, 718, -141, 9.4, 2.7, `W.15:1.15 D.42:1.1${DARK} D.64:.95${BROWN} D.88:1${DARK}`, { ...cream, U: ['w2:1.05', 'b1:1'], at: [[.36, .72], [.84]], f: '#43464a', apron: 1, ...foot }],
  [97230316, 724.5, -143, 4.3, 2.8, `L.33:1.35 d.76:.95#dfe3e2`, { m: 'p', l: '#dfe5e8', p: '#dfe5e8', h: 6.3, U: ['w2:1'], at: [[.33, .76]], apron: 1, ...foot }],
  [97230340, 729.5, -144, 5.9, 2.8, `D.26:1.15${DARK} L.76:1.05`, { m: 's', c: '#9a8a74', k: GRAN, U: ['r2:1.05'], at: [[.26, .76]], base: [1, '#8a7a66', 'rubble'] }],
  [97230270, 733.9, -145.4, 3.5, 2.8, `D.24:1${BLUE} L.78:.8`, { m: 'p', l: LILAC, p: LILAC, U: ['r2:.85'], at: [[.24, .78]], t: '#7680a0', f: BLUE, base: [.85, '#6f7794'], a: [[.42, .6, .95, 2.6, '#ebe2d2'], [.42, .6, 3.05, 5.4, '#ebe2d2']] }],
  [97230291, 738.3, -146.1, 4.9, 2.6, `W.42:.75 D.85:1#6b4a30`, { ...white, U: ['w1:.85'], at: [[.42]], f: '#5a2a26', apron: 1 }],
  [97230328, 743.7, -149, 7.4, 2.7, `W.14:1.1 D.46:1.1${DARK} W.8:1`, { ...white, U: ['w3:1.05'], at: [[.14, .46, .8]], apron: 1, ...foot }],
  [97230314, 750.6, -153.1, 8.6, 2.8, `B.16:1.25 B.52:1.15 D.85:1#dcdcd8`, { ...white, U: ['r3:1.1'], at: [[.16, .52, .85]], t: GREY, base: [.95, '#9297a0'], a: [[.32, .35, 0, 6, GREY], [.98, 1, 0, 6, GREY]] }],
  [96960044, 757.9, -157.7, 8.7, 2.9, `W.14:1 d.48:1.15#2b3138 W.8:1`, { ...white, U: ['w3:.95'], at: [[.14, .48, .8]], base: [.7, '#c2c3b8'] }],
  // North side from west to east; openings from west to east
  [97230324, 672.7, -137.9, 7.3, 2.8, `W.2:1.05 D.5:1${BROWN} W.8:1.05`, { ...white, U: ['w2:1.05'], at: [[.28, .74]], t: '#c9c7c1' }],
  [97230336, 680.1, -139.5, 7.8, 3, `W.22:2 D.5:1.1#8a7a70 W.79:2.2`, { ...white, U: ['w2:2.3', 'w2:2.3'], at: [[.26, .74], [.26, .74]], t: '#e2e2dd', a: [[.03, .97, 3.1, 4, '#948c83'], [.03, .97, 6.15, 7.05, '#948c83']] }],
  [97230342, 687, -141.1, 6.4, 3, `D.3:.95#d8d8d2 W.72:.8`, { m: 'p', l: '#dcdad4', p: '#dcdad4', U: ['w2:.6', 'w2:.6'], f: '#8a5a48', t: '#dcdad4' }],
  [97230249, 693.1, -142.6, 6.1, 3, `W.13:.45 W.42:1 D.78:1.2${DARK}`, { m: 'p', l: '#dfdacd', p: '#dfdacd', U: ['w2:1.05', 'w2:1.05'], at: [[.38, .78], [.38, .78]], f: '#4d5054', apron: 1 }],
  [97230319, 699.6, -144.2, 7.3, 3, `W.1:.4 W.36:1.1 D.76:1.2${BROWN}`, { ...white, U: ['w2:1.05', 'bw:1.1'], at: [[.34, .74], [.34, .74]], f: '#33505a', apron: 1 }],
  [97230332, 705.9, -145.6, 5.7, 2.8, `d.28:1${WHITE} D.74:1.1${BROWN}`, { ...white, U: ['w2:1', '0'], y: [[.04, .96, 1, 1, WHITE, .45]], apron: 1 }],
  [97230259, 712, -147, 6.8, 2.6, `W.16:.7 W.44:.85 W.84:.8`, { ...white, U: ['w3:.95', 'w3:.95'], at: [[.16, .44, .84], [.16, .44, .84]], apron: 1 }],
  [97230266, 718.7, -148.6, 6.9, 2.7, `W.22:.4 B.58:1.05 D.87:1.3#2e4a38`, { ...white, U: ['w2:1.05'], at: [[.34, .62]], apron: 1, base: [.8, '#c4c7c5'] }],
  [97230321, 726.4, -150.4, 9.1, 2.8, `D.08:1.05#e6e6e2 B.32:1.1 G.63:2.2#d9d8cc`, { ...white, U: ['br:1.15,1'], at: [[.3, .72]], f: '#4a3d35' }],
  [97230257, 734.2, -152.3, 6.9, 2.8, `W.16:.4 W.52:1 D.83:1.2#e2e2dd`, { ...white, U: ['w2:1.05'], at: [[.34, .64]], apron: 1 }],
  [97230264, 741.4, -154.2, 8.1, 2.8, `W.36:.85 D.76:1.25${BROWN}`, { m: 'p', l: '#dad8d1', p: '#dad8d1', U: ['w2:1'], at: [[.3, .72]], apron: 1, base: [1.1, '#8f9499'] }],
  // End house on the north side: plain gable towards the small square
  [97230264, 744, -160.9, 11.4, 2.8, ``, { m: 'p', l: '#dad8d1', p: '#dad8d1', t: '#cfcdc7', U: ['w2:.95', 'w3:.8'], at: [[.32, .62], [.3, .5, .66]], base: [1.1, '#8f9499'] }],
], STONE);
export const planMedio = W => planTerrace(W, F.T);
export function rowMedio(B, K, W, c) {
  drawGroundFloors(B, K, W, c, F);
  // Side of the blue house that shows past its neighbour, in the same paint
  const b = W.buildings.find(b => b.id === 97230270), [p, q] = b.terrace[0].e, y = Math.min(W.ground(...p), W.ground(...q)), k = new THREE.Color(LILAC); Frame.wall(B, ...p, ...q, y).box('plaster', -.05, -.3, -3.2, .02, b.y + b.h - y - .05, .02, [k.r, k.g, k.b, 0], '');
}
