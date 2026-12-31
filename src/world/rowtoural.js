// Lower ends of Rúa do Franco and Rúa do Vilar, the short street between them and the lane further up, from street pictures of 2015, 2017 and 2026 on Mapillary. Format of the tables in terrace.js.
import { planTerrace, terrace } from './terrace.js';
const WHITE = '#dddbd3', STONE = '#958b79', GREY = '#8f8a7f', GOLD = '#a2947a', GRAN = '#a39a8a', GREEN = '#23392f', GAL = '#e6e5e0', DARK = '#2b2622', IRON = '#2b2f2e', PALE = '#b5a890';
const under = (at, w, v0, v1, c = GRAN) => at.map(u => [u - w / 2, u + w / 2, v0, v1, c, 'ashlar']), two = { at: [[.27, 1.75], [.73, 1.75]], d: 2.3, c: GOLD };
const V = {
  // Rúa do Vilar, west side, from the corner before the lane down to the bracketed porch
  193319757: [[39.5, 310.4, 0, STONE, { g: 3.7, m: 'ashlar', G: 'D.7:1.2#33302c', P: { at: [[.68, 2.5]], d: 2.3, c: GOLD }, U: ['b2:1.05', 'b2:1.05'], t: 's' }], [39, 307.3, 0, WHITE, { g: 3.7, gm: 'ashlar', gc: STONE, G: 'A.5:2.5#2b2622', U: ['r1:1.35', 'r1:1.35'], t: 's', a: [[0, .2, 0, 10.4, STONE, 'ashlar']] }], [15.5, 300.6, 0, '#d3d1ca', { g: 3, G: 'O.2:1.2 S.5:.9#c98a9a O.8:1.25', U: ['r2:1.1', 'r2:1.1'], at: [[.2, .8], [.2, .8]], t: 's', s: 1, a: [[.93, 1, 0, 10.4, STONE, 'ashlar']] }]],
  193319727: [[37.1, 314.6, 0, GOLD, { g: 3.6, m: 'ashlar', G: 'S.3:1.5#2f4256 D.76:1#33302c', P: two, U: ['r2:1.15', 'w2:1.1'], t: 's' }], [13.9, 305.2, 0, '#d3d1ca', { g: 2.8, gm: 'ashlar', gc: STONE, G: 'D.5:1.15#17301f', U: ['w1:1.05', 'w1:1'], t: 's', s: 1 }]],
  1254370110: [34.4, 318.5, 0, GOLD, { g: 3.5, m: 'ashlar', G: 'S.28:1.5#33302c D.75:1#33302c', P: two, U: ['wbw:.95', 'wrw:.9'], t: 's' }],
  1254370111: [31.1, 321.9, 0, GOLD, { g: 3.5, m: 'ashlar', G: 'D.27:1.4#22305a D.74:1.4#22305a', P: two, U: ['w2:1.2', 'w2:1.2'], t: 's', a: [...under([.25, .75], .32, 3.75, 4.4, '#bdb3a0'), ...under([.25, .75], .32, 6.85, 7.4, '#bdb3a0')] }],
  193319752: [[27.2, 324.6, 0, GOLD, { g: 3.5, m: 'ashlar', G: 'S.27:1.5#33302c S.74:1.6#4a3226', P: two, U: ['r2:1.15', 'w2:1.1'], t: 's' }], [10.2, 315.9, 0, '#a99b84', { g: 2.8, G: 'O.28:1.15 S.73:1.05#d9d8d3', U: ['w2:.85', 'w2:.9'], t: 's', s: 1, n: [[.1, .46, 2.55, 2.85, '#b98a3c']] }]],
  193319759: [[23, 327.1, 0, STONE, { g: 3.5, m: 'ashlar', G: 'S.3:1.5#d9d8d3 S.72:1.8#33302c', P: { at: [[.27, 1.6], [.72, 2]], d: 2.3, s: 2.75, flat: 1, c: '#cfcdc6' }, U: ['w2:1', 'w2:1'], t: 's' }], [8.9, 319.4, 0, STONE, { g: 2.7, m: 'ashlar', G: 'S.25:.95#e6e5e0 O.7:1.1', U: ['w2:.9', 'w1:1.1'], t: 's', s: 1 }]],
  193319761: [[16.5, 328, 0, WHITE, { g: 3.3, G: 'S.42:2.1#d9d8d3 D.86:.8#33302c', U: ['w1:1.1', 'w1:1'], at: [[.75], [.75]], f: '#8a6a34', p: [.6, STONE, 'ashlar'] }], [7.4, 323, 0, WHITE, { g: 3, m: 'plaster', gm: 'ashlar', gc: GOLD, G: 'M.27:1.3#1f5a3c O.74:1.1', U: ['w2:1', 'w2:.85'], t: 's', s: 1, a: [[0, 1, 3, 5.6, GOLD, 'ashlar']], n: [[.08, .46, 2.55, 2.95, '#d9d5c8']] }]],
  193319758: [11, 331.5, 0, WHITE, { g: 3.3, gm: 'rubble', gc: '#847e73', G: 'M.1:1.25#2b2f2e D.55:.95#2b2f2e S.81:1.9#23392f', U: ['w4:.95', 'w4:.95'], at: [[.1, .36, .63, .87], [.1, .36, .63, .87]], f: GREEN, a: [[.47, .5, 0, 3.3, GRAN, 'ashlar'], [.62, .68, 0, 3.3, GRAN, 'ashlar'], [.95, 1, 0, 3.3, GRAN, 'ashlar']], w: [[.67, .97, 2.65, '#1f5a44', .9]] }],
  // South side of the short street, from Vilar to the corner with Franco
  193321797: [16.8, 334, 0, STONE, { g: 3.5, m: 'ashlar', G: 'S.22:1.7#1f4a36 D.74:1.15#2b2622', U: ['r2:1.2', 'r2:1.1'], t: 's' }],
  193321785: [11.8, 335.7, 0, WHITE, { g: 3.3, gm: 'ashlar', gc: PALE, G: 'D.24:1#e2e1dc S.68:1.6#aeb8b6', U: ['w3:.95', 'w3:.95'], j: .45 }],
  193321798: [[7.6, 337.1, 0, GREY, { g: 3.5, m: 'ashlar', G: 'D.3:1.6#4a2320 S.8:.95#2f8a4a', U: ['r2:1.05', 'r2:1.05'], t: 's', f: IRON }], [3.5, 339, 0, GREY, { g: 3.5, m: 'ashlar', G: 'S.45:2.5#2f8a4a', U: ['b1:1.3', 'b1:1.3'], t: 's', f: IRON }], [.1, 341.9, 0, GREY, { g: 3.5, m: 'ashlar', G: 'd.3:1.5#e6e5e0 S.75:1.1#2f8a4a', U: ['r2:1.05', 'r2:1.05'], t: 's', f: IRON }]],
  193321775: [-2, 345.6, 0, GREY, { g: 3.4, m: 'ashlar', G: 'S.3:1.7#d9d8d3 D.77:1.05#2b2f2e', U: ['r2:1.1', 'b1:1.1'], t: 's', f: '#2f5a4a', w: [[.02, .98, 2.75, '#dcdad4', 1.2]] }],
  193321799: [-5.3, 352.5, 0, WHITE, { g: 3.1, gm: 'ashlar', gc: GRAN, G: 'D.13:1.1#23392f d.36:1.1 W.62:1.1 d.86:1.1', U: ['r4:1.1', 'r4:1.1', 'b4:1.1'], t: 's', a: [[0, .07, 3.1, 12, GRAN, 'ashlar'], [.94, 1, 3.1, 12, GRAN, 'ashlar'], [0, 1, 5.95, 6.15, GRAN, 'ashlar']] }],
};
const F = {
  // Rúa do Franco, west side from the north
  193115435: [6.3, 313.9, 0, STONE, { g: 3.5, m: 'ashlar', G: 'D.27:1.05#5a2420 D.73:1.15#17251f', gm: 'plaster', gc: WHITE, U: ['r2:1.05', 'b2:1', '0'], t: 's', s: 1, y: [[.02, .98, 2, 2, GAL, .6]] }],
  193115436: [4.6, 317.8, 0, STONE, { g: 3.5, m: 'ashlar', G: 'D.25:1.05#17251f S.7:1.5#17251f', U: ['w2:.95', 'w2:.85'], t: 's', s: 1 }],
  193115457: [.9, 326.6, 0, GOLD, { g: 3.4, m: 'ashlar', G: 'R.09:1.9#1f4a36 W.24:.7 R.38:1.4#1f4a36 S.56:1.7#22262a D.72:1.05#33302c S.88:1.7#22262a', U: ['r5:1.2', 'w5:1.1', 'w5:.95'], t: 's' }],
  193115452: [-3.6, 335.9, 0, '#cbcccc', { g: 3, G: 'D.2:1.5#e2e1dc S.68:3#e2e1dc', U: ['r3:1.15', 'r3:1.15'], t: '#e4e4e2', w: [[0, .33, 2.45, '#dcd5c8', 1.1], [.36, 1, 2.6, '#e2e3dd', .7]] }],
  193115434: [-6.3, 340.4, 0, '#c9cccf', { g: 3.1, G: 'D.2:1#33302c S.5:1.1#22362c S.82:1.2#22362c', U: ['r2:1', 'r2:1'], t: '#e4e4e2', f: '#8ba0ad', w: [[.02, .98, 2.6, '#dcd5c8', 1.4]] }],
  193115454: [-9, 344.8, 0, '#e2e2de', { g: 3.1, G: 'D.2:1.1#33302c W.52:1.1 d.82:1.1#e2e1dc', U: ['r3:.95', 'r3:.95'], t: '#8b8e90', w: [[.02, .98, 2.6, '#e6e5e0', 1.5]] }],
  193115456: [-12.4, 350.2, 0, GOLD, { g: 3.4, m: 'ashlar', G: 'S.18:1.3#c04a80 S.5:1.3#c04a80 d.82:1.2', U: ['w3:1.2', '0'], t: 's', y: [[0, 1, 1, 1, GAL, .6]] }],
};
export const planRowToural = W => { planTerrace(W, V); planTerrace(W, F); };
export const rowToural = (B, K, W, c) => terrace(B, K, W, c, V), rowFrancoEnd = (B, K, W, c) => terrace(B, K, W, c, F);
