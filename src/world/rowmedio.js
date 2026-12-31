// Upper Rúa do Medio and Rúa do Rosario behind it, both sides, from two drives of 9 and 11 September 2024 on Mapillary, the second described in travesasanpedro.js. The houses were matched to the map by their order, widths and eaves,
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
  [97230324, 672.7, -137.9, 7.3, 2.8, `W.2:1.05 D.5:1${BROWN} W.8:1.05`, { h: 5.6, ...white, U: ['w2:1.05'], at: [[.28, .74]], t: '#c9c7c1' }],
  [97230336, 680.1, -139.5, 7.8, 3, `W.22:2 D.5:1.1#8a7a70 W.79:2.2`, { h: 8.4, ...white, U: ['w2:2.3', 'w2:2.3'], at: [[.26, .74], [.26, .74]], t: '#e2e2dd', a: [[.03, .97, 3.1, 4, '#948c83'], [.03, .97, 6.15, 7.05, '#948c83']] }],
  [97230342, 687, -141.1, 6.4, 3, `D.3:.95#d8d8d2 W.72:.8`, { h: 8.4, m: 'p', l: '#dcdad4', p: '#dcdad4', U: ['w2:.6', 'w2:.6'], f: '#8a5a48', t: '#dcdad4' }],
  [97230249, 693.1, -142.6, 6.1, 3, `W.13:.45 W.42:1 D.78:1.2${DARK}`, { h: 8.4, m: 'p', l: '#dfdacd', p: '#dfdacd', U: ['w2:1.05', 'w2:1.05'], at: [[.38, .78], [.38, .78]], f: '#4d5054', apron: 1 }],
  [97230319, 699.6, -144.2, 7.3, 3, `W.1:.4 W.36:1.1 D.76:1.2${BROWN}`, { h: 8.6, ...white, U: ['w2:1.05', 'bw:1.1'], at: [[.34, .74], [.34, .74]], f: '#33505a', apron: 1 }],
  [97230332, 705.9, -145.6, 5.7, 2.8, `d.28:1${WHITE} D.74:1.1${BROWN}`, { ...white, U: ['w2:1', '0'], y: [[.04, .96, 1, 1, WHITE, .45]], apron: 1 }],
  [97230259, 712, -147, 6.8, 2.6, `W.16:.7 W.44:.85 W.84:.8`, { ...white, U: ['w3:.95', 'w3:.95'], at: [[.16, .44, .84], [.16, .44, .84]], apron: 1 }],
  [97230266, 718.7, -148.6, 6.9, 2.7, `W.22:.4 B.58:1.05 D.87:1.3#2e4a38`, { h: 5.6, ...white, U: ['w2:1.05'], at: [[.34, .62]], apron: 1, base: [.8, '#c4c7c5'] }],
  [97230321, 726.4, -150.4, 9.1, 2.8, `D.08:1.05#e6e6e2 B.32:1.1 G.63:2.2#d9d8cc`, { h: 5.7, ...white, U: ['br:1.15,1'], at: [[.3, .72]], f: '#4a3d35' }],
  [97230257, 734.2, -152.3, 6.9, 2.8, `W.16:.4 W.52:1 D.83:1.2#e2e2dd`, { ...white, U: ['w2:1.05'], at: [[.34, .64]], apron: 1 }],
  [97230264, 741.4, -154.2, 8.1, 2.8, `W.36:.85 D.76:1.25${BROWN}`, { m: 'p', l: '#dad8d1', p: '#dad8d1', U: ['w2:1'], at: [[.3, .72]], apron: 1, base: [1.1, '#8f9499'] }],
  // End house on the north side: plain gable towards the small square
  [97230264, 744, -160.9, 11.4, 2.8, ``, { m: 'p', l: '#dad8d1', p: '#dad8d1', t: '#cfcdc7', U: ['w2:.95', 'w3:.8'], at: [[.32, .62], [.3, .5, .66]], base: [1.1, '#8f9499'] }],
  // Rúa do Rosario, the street above: the other fronts of the same row, from west to east; openings from east to west. Its houses have one storey less here, as the street lies two metres higher
  [97230324, 670.2, -149.4, 7.1, 3, `B.25:1.05 D.55:1#6b5a48 B.82:.9`, { m: 's', k: 'rubble', c: '#8a7a60', U: [], f: '#33302b' }],
  [97230336, 677.4, -151, 7.6, 3, `B.2:1.15 B.52:1 D.84:.95#dcdcd8`, { ...white, c: '#a79d8f', U: ['w3:1.05'], at: [[.2, .52, .84]], apron: 1, base: [.8, '#a0968a', GRAN] }],
  [97230342, 684.2, -152.4, 6.2, 3, `D.18:1${WHITE} B.55:.75 B.85:.7`, { ...white, c: '#a79d8f', U: ['w2:1.05'], at: [[.32, .78]], f: '#7a4034', base: [.8, '#a0968a', 'rubble'] }],
  [97230249, 690.2, -153.7, 6.2, 3, `D.3:1.05#26332f D.72:1.05#26332f`, { m: 'p', l: '#e6e0d4', p: '#e6e0d4', U: ['w2:.95'], at: [[.3, .72]], f: '#6b6259', apron: 1 }],
  [97230319, 696.8, -155.3, 7.3, 3, `D.2:1.2#2b2d2e W.52:1.1 W.76:.95`, { ...white, U: ['wwww:.8,1.05,.95,.35'], at: [[.18, .52, .76, .94]], f: '#2b3236', apron: 1 }],
  [97230332, 703.1, -156.9, 5.7, 2.9, `W.2:.95 D.52:.95${WHITE} W.83:.85`, { ...white, U: ['wr:1,1'], at: [[.24, .76]] }],
  [97230259, 709.3, -158.3, 7.2, 2.9, `W.15:1.05 D.5:1.15#1f2e38 W.83:1`, { m: 'p', l: '#e4d9d3', p: '#e4d9d3', t: '#8c959c', U: ['w3:1.05'], at: [[.16, .52, .84]], base: [.75, '#8c959c'] }],
  [97230266, 715.9, -159.9, 6.4, 3, `B.28:1.05 D.58:1.05#1b2a45 B.86:.75`, { ...white, U: [], base: [.55, '#a3a8ab'] }],
  [97230321, 723.5, -161.8, 9.3, 3, `B.2:.95 D.5:1${WHITE} B.78:.8`, { ...white, U: [] }],
  [97230257, 731.5, -163.7, 7, 2.8, `W.22:1 D.52:1${WHITE} d.82:1.1${WHITE}`, { m: 's', l: W, c: '#94856c', k: GRAN, U: ['r2:1.05'], at: [[.35, .74]] }],
  [97230264, 738.8, -165.5, 8, 2.9, `W.25:1.4 W.6:.9 D.87:1#4a4038`, { m: 'p', l: '#e2dad0', p: '#e2dad0', t: '#d9c4a4', U: ['w2:1.15,1'], at: [[.32, .84]] }],
  // Rúa do Rosario, north side from west to east; openings from west to east
  [97230297, 671, -155.9, 9.4, 2.6, `W.12:.9 V.36:.9#5a2a22 D.6:1.05#33302b D.86:1#33302b`, { m: 's', k: 'rubble', c: '#7f786c', U: ['w3:.9'], at: [[.14, .42, .76]], f: '#5a5248' }],
  [97230269, 678.9, -157.8, 6.9, 2.9, `B.2:1.1 B.55:1.5 D.88:1.05#4a4640`, { m: 'p', l: '#b0a69c', p: '#d9d8d3', t: '#b0a69c', h: 8.3, U: ['0', '0'], y: [[.02, .98, 0, 0, WHITE, .5], [.02, .98, 1, 1, WHITE, .5]] }],
  [97230317, 697.5, -168.1, 4.4, 2.8, `D.3:1#5a4a3c W.72:.95`, { ...white, U: ['w2:1'], apron: 1 }],
  [97230301, 701.5, -169, 3.9, 2.8, `D.3:1#5a4a3c W.72:.95`, { m: 'p', l: '#b5a88f', p: '#cdc8bd', U: ['0'], y: [[.05, .95, 0, 0, WHITE, .6]] }],
  [97230281, 706.8, -165.5, 4.3, 2.8, `W.3:.9 D.72:1#4a4038`, { ...white, U: ['w2:1.15'], f: '#2b3033', apron: 1 }],
  [97230339, 713.3, -167.3, 9.2, 2.8, `D.13:1#6b5a48 D.41:1.1#e0e0dc R.77:2.8#dcdcd8`, { ...white, c: '#a08f72', U: ['w3:1.1'], at: [[.14, .46, .8]], a: [[0, 1, 2.8, 3.05, '#a08f72', GRAN]], base: [.6, '#a08f72', GRAN] }],
  [97230255, 720.4, -169.3, 5.6, 2.8, `D.24:1.1#b8b09c G.7:2.5#e6e6e3`, { m: 'p', l: '#b3a68d', p: W, k: GRAN, U: ['0'], y: [[.03, .97, 0, 0, WHITE, .5]] }],
  [97230280, 725.8, -170.7, 5.6, 2.8, `D.27:1.05#2d4a38 V.72:1#9a8a5c`, { m: 'p', l: '#cbc8bf', p: '#cbc8bf', t: '#bdbab1', U: ['r2:1.05'], at: [[.28, .74]], f: '#8b8d88', base: [1, '#a5a199'] }],
  [97230306, 731.5, -172.3, 6.1, 3, `D.16:.95#5c6468 G.63:2.2#384f4a`, { m: 'p', l: '#b4b4af', p: '#bcbcb7', t: '#a9a9a4', U: ['w2:1.6,1', 'w2:1.6,1'], at: [[.66, .22], [.66, .22]], f: '#6d7274' }],
  [97230311, 737.5, -173.9, 6.5, 3, `G.33:2.7#5e352c D.83:1.15#39424a`, { m: 'p', l: '#b4b4af', p: '#bcbcb7', t: '#a9a9a4', U: ['w2:1.9,1.5', 'w2:1.9,1.5'], at: [[.32, .78], [.32, .78]], f: '#6d7274' }],
  [97230252, 743.6, -175.6, 6.1, 3, `D.16:1#3c463c W.46:1 D.77:1.1#2f4f4c`, { ...white, U: ['w2:.95', 'w2:.95'], at: [[.18, .7], [.18, .7]], f: '#2f4a48', base: [.7, STONE, GRAN], a: [[.92, 1, 0, 9.6, STONE, GRAN], [0, .92, 2.95, 3.15, STONE, GRAN]] }],
], STONE);
// Garden walls on the north side of Rúa do Rosario: a white one, and a granite one with a red gate
const WHITEWALL = [695.4, -167.1], STONEWALLS = [[699.7, -168.1], [702.9, -164.6]], GATE = [[701, -164.1], [702.9, -164.6]], lin = h => { const k = new THREE.Color(h); return [k.r, k.g, k.b, .2]; };
export function planMedio(W) {
  planTerrace(W, F.T); const is = (q, p) => Math.hypot(q.p[0] - p[0], q.p[1] - p[1]) < .15;
  for (const q of W.barriers) if (is(q, WHITEWALL)) { q.h = 1.9; q.c = lin('#dedcd5'); } else if (STONEWALLS.some(p => is(q, p))) { q.h = 1.95; q.c = lin('#a39a88'); }
  for (let t = 0; t <= 1; t += .2) W.disc(GATE[0][0] + (GATE[1][0] - GATE[0][0]) * t, GATE[0][1] + (GATE[1][1] - GATE[0][1]) * t, .3);
}
export function rowMedio(B, K, W, c) {
  drawGroundFloors(B, K, W, c, F);
  { const y = Math.min(...GATE.map(p => W.ground(...p))), f = Frame.wall(B, ...GATE[0], ...GATE[1], y), m = f.length / 2; f.box('paint', .02, .05, -.06, f.length - .02, 1.95, .02, lin('#74333a'), ''); for (const u of [m - .55, m, m + .55]) f.box('paint', u - .02, .1, .02, u + .02, 1.9, .035, lin('#6f2a30'), ''); }
  // The two broad chimneys that stand out above the roofs of the row
  for (const [id, share, deep, w, d, h, mat, col] of [[97230321, .3, 3.2, 2.1, 1.5, 4.7, 'rubble', '#8d7c60'], [97230332, .55, 4, 1.5, 1.1, 4.6, 'plaster', '#c9aa62']]) {
    const b = W.buildings.find(b => b.id === id), r = b.terrace.find(r => r.e[0][0] > r.e[1][0]).e, f = Frame.wall(B, ...r[0], ...r[1], b.y + b.h), u = f.length * share;
    f.box(mat, u - w / 2, -.5, -deep - d, u + w / 2, h, -deep, lin(col), ''); f.box('slabs', u - w / 2 - .14, h, -deep - d - .14, u + w / 2 + .14, h + .08, -deep + .14, lin('#5d5348'), '');
  }
  // Side of the blue house that shows past its neighbour, in the same paint
  const b = W.buildings.find(b => b.id === 97230270), [p, q] = b.terrace[0].e, y = Math.min(W.ground(...p), W.ground(...q)), k = new THREE.Color(LILAC); Frame.wall(B, ...p, ...q, y).box('plaster', -.05, -.3, -3.2, .02, b.y + b.h - y - .05, .02, [k.r, k.g, k.b, 0], '');
}
