// Rúa do Xeneral Pardiñas, the lower half of Rúa do Doutor Teixeiro and the west side of Praza de Galicia, from street pictures of 2024 and 2025 on Mapillary.
import { planTerrace, terrace } from './terrace.js';
const GAL = '#e6e6e1', DARK = '#26292b', BEIGE = '#c3b698';
const times = (n, s) => Array(n).fill(s);
const shops = (n, w, c = DARK, door = -1) => [...Array(n)].map((_, i) => `${i === door ? 'd' : 'S'}${((i + .5) / n).toFixed(3).slice(1)}:${i === door ? 1.4 : w}${c}`).join(' ');
const every = (n, w, f) => [...Array(n)].map((_, i) => f((i + .5) / n - w / 2, (i + .5) / n + w / 2, i));
const lines = (n, i1, c, out = .25, w = .012) => [...Array(n + 1)].map((_, i) => [Math.max(0, i / n - w / 2), Math.min(1, i / n + w / 2), 0, i1, c, 0, 1, 'fine', out]);
const S = {
  // Praza de Galicia: hotel in pale panels with dark windows out of line, then the corner block in beige stone
  544336835: [79.1, 465.7, 0, '#d3cec3', { g: 4.6, gc: '#bdb5a6', G: 'O.12:2.6#1b1d1f S.42:4.4#2a2d2f d.7:1.8#2a2d2f S.9:2#2a2d2f', U: ['wwww:1.5', 'wwww:1.5', 'wwww:1.5', 'wwww:1.5', 'wwww:1.5', 'wwww:1.5'], at: [[.1, .38, .62, .9], [.14, .42, .68, .88], [.1, .34, .62, .86], [.16, .4, .66, .9], [.1, .38, .6, .86], [.14, .42, .66, .9]], f: '#2a2d2f', n: [[.3, .98, 3.7, 4.2, '#8d8a84']], e: [[.2, .3, 0, 5, '#8f8f8d', .3, .82, 'fine', .02], [.74, .82, 0, 5, '#8f8f8d', .3, .82, 'fine', .02]] }],
  1127575009: [
    [79.5, 479, 0, '#a89a83', { g: 4.6, gc: '#3a352f', G: shops(3, 3, '#17181a'), j: 1, U: times(7, 'w4:1.8'), f: '#4a433c', e: [[0, 1, 0, 6, '#8c7e6a', 0, .1, 'fine', .08]] }],
    [72.8, 491.6, 0, '#a89a83', { g: 4.6, gc: '#3a352f', G: shops(5, 3, '#17181a', 2), j: 1, U: times(7, 'w7:1.8'), f: '#4a433c', e: [[0, 1, 0, 6, '#8c7e6a', 0, .1, 'fine', .08]] }]],
  // Old corner house of the square, cream stone with pilasters
  544336841: [111, 498.3, 0, '#bfb193', { g: 5, m: 'ashlar', G: 'S.12:2.2#4a4438 S.32:2.2#4a4438 D.5:1.6#4a3a2c S.68:2.2#4a4438 S.88:2.2#4a4438', U: ['r5:1.5', 'w5:1.6', 'w5:1.6', 'w5:1.6'], f: GAL, t: 's', e: every(6, .03, (a, b, i) => [i / 5 * .97, i / 5 * .97 + .03, 0, 3, '#a8987a', 0, .94, 'ashlar', .14]) }],
  // Rúa do Doutor Teixeiro, east side
  543985915: [70.2, 532.3, 0, '#a89d8c', { g: 6.6, gc: '#ddd9cd', G: shops(4, 2.8, '#17181a', 1), U: ['w6:1.5', 'w6:1.5', 'w6:1.5'], f: GAL, t: '#7d6f60', a: [[.06, .2, 4.2, 6, '#17181a'], [.3, .44, 4.2, 6, '#17181a'], [.56, .7, 4.2, 6, '#17181a'], [.8, .94, 4.2, 6, '#17181a']] }],
  543985914: [66.4, 543.9, 0, '#8d8378', { g: 4.2, gc: '#2d2a28', G: 'S.25:3#17181a S.72:3#17181a', U: times(6, '0'), y: [[.03, .97, 0, 5, '#6a3b36', .7]], w: [[.05, .95, 2.9, '#23262a', 1]] }],
  961330540: [42.1, 614.3, 0, '#b5ada0', { g: 4.4, gc: '#a69b88', G: 'O.13:2#3a362f D.32:1.4#26292b S.72:5#c9a77a', j: .5, U: times(6, 'qq0:2.6'), at: times(6, [.22, .62]), f: '#3b4042', n: [[.55, .95, 3.4, 4.1, '#d8cdb8']], e: [[.4, .44, 0, 5, '#1f2c3d', 0, 1, 'fine', .5], [.82, .94, 0, 5, '#6f9fd0', .1, .9, 'glass', .45], [.8, .82, 0, 5, '#1f2c3d', 0, 1, 'fine', .5], [.94, .96, 0, 5, '#1f2c3d', 0, 1, 'fine', .5]] }],
  961330539: [39.3, 622.4, 0, '#c99f82', { g: 4.4, gc: '#3c3029', G: 'S.35:2.6#17181a D.84:.9#26292b', U: times(5, 'w2:1.4'), f: GAL, t: '#b58a6e' }],
  961330538: [35.9, 632, 0, '#d6d0c2', { g: 4.4, gc: '#4a4038', G: shops(5, 2.4, '#5a3a68', 2), U: times(4, '0'), y: [[.01, .99, 0, 3, GAL, .7]] }],
  961330537: [[30.2, 648.5, 0, '#cfccc4', { g: 4.4, gc: '#55514b', G: shops(6, 2.5, '#2f5a4a', 3), j: .5, U: times(6, 'w6:2.2'), f: GAL }], [29.4, 660, 0, '#cfccc4', { g: 4.4, gc: '#55514b', G: 'S.5:3#2f5a4a', j: .5, U: times(6, 'w2:2.2'), f: GAL }]],
  // West side: slate panels with white windows over the supermarket, then dark concrete with long windows
  961330553: [22.1, 632.4, 0, '#8d9093', { g: 4.4, gc: '#a8752c', G: shops(6, 2.5, '#4a3320', 2), j: .4, U: times(6, 'w8:1.2'), f: '#f0f0ed', n: [[.08, .3, 3.5, 4.2, '#c0456e'], [.4, .95, 3.4, 4.1, '#5b3a18']], e: [[0, 1, 0, 5, '#85888b', 0, .025, 'fine', .02]] }],
  961330552: [[16, 650.6, 0, '#77736b', { g: 4.6, gc: '#5e5850', G: shops(6, 2.6, '#7a2430', 2), j: .5, U: times(7, 'w6:2.6'), f: '#2f3335' }], [11.2, 661.5, 0, '#77736b', { g: 4.6, gc: '#5e5850', G: 'S.5:2.4#2f7a62', j: .5, U: times(7, 'w1:2.6'), f: '#2f3335' }], [2.3, 663.4, 0, '#77736b', { g: 4.6, gc: '#5e5850', G: shops(4, 2.6, DARK, 2), j: .5, U: times(7, 'w4:2.6'), f: '#2f3335' }]],
  // Across Rúa da República de El Salvador
  961330499: [[-2.8, 678.7, 0, '#a89f7f', { g: 4.6, m: 'plaster', gm: 'ashlar', gc: BEIGE, G: shops(4, 2, DARK, 2), U: times(6, 'w4:1.4'), f: '#f0f0ed', t: '#cfc6aa' }], [4.8, 679.6, 0, '#a89f7f', { g: 4.6, gm: 'ashlar', gc: BEIGE, G: 'd.5:1.6#26292b', U: times(6, 'w1:1.5'), f: '#f0f0ed', t: '#cfc6aa' }], [3.1, 689.4, 0, '#d0c7ab', { g: 4.6, gm: 'ashlar', gc: BEIGE, G: shops(6, 2, DARK, 3), U: times(6, 'w6:1.4'), f: '#f0f0ed', t: '#b3a98c' }]],
  961330511: [[35.7, 676.5, 0, '#cbbd9a', { g: 4.6, gm: 'ashlar', gc: BEIGE, G: shops(7, 2.2, DARK, 3), U: times(7, 'bwbwbwb:1.5'), f: GAL }], [22.4, 678, 0, '#cbbd9a', { g: 4.6, gm: 'ashlar', gc: BEIGE, G: 'S.5:2.2#26292b', U: times(7, 'b1:1.7'), f: GAL }], [16.7, 692.5, 0, '#b8623a', { g: 4.6, gm: 'ashlar', gc: BEIGE, G: shops(8, 2.4, DARK, 4), U: times(7, 'qwqwqwqwq:1.9'), f: GAL, e: [[0, 1, 0, 6, '#d2c4a2', 0, .07, 'fine', .12]] }]],
  // Rúa do Xeneral Pardiñas, west side
  544327801: [[-73.8, 455, 0, '#c4b89e', { g: 4.4, gm: 'ashlar', gc: BEIGE, G: shops(7, 2.3, DARK, 3), U: times(5, 'wqwwqwwq:1.7'), f: GAL, n: [[.07, .2, 3.35, 3.9, '#2f7a4a'], [.5, .63, 3.35, 3.9, '#a9c98a'], [.72, .95, 3.35, 3.9, '#23262a']] }], [-91.7, 447.9, 0, '#c4b89e', { g: 4.4, gm: 'ashlar', gc: BEIGE, G: shops(7, 2.3, DARK, 3), U: times(5, 'bwbwwbwb:1.7'), f: GAL }]],
  961330387: [-66.1, 475.9, 0, '#b9b196', { g: 4.6, gm: 'fine', gc: '#5f6263', G: shops(5, 2.7, '#1f2a33', 2), j: 1, U: times(6, 'w8:1.4'), f: '#7f8a86', e: lines(8, 5, '#cfc7ae', .35, .03) }],
  961330388: [-61.3, 494.5, 0, '#a69a8c', { g: 4.6, gc: '#b5a68b', G: 'S.1:2.6#4a2420 D.26:1.8#4a2420 S.45:2.8#2f7d74 S.65:2.8#2f7d74 S.87:2.6#26292b', j: .4, U: times(7, 'wwqwwq:2.1'), f: '#7a4632', n: [[.36, .76, 3.5, 4.2, '#31545c']] }],
  // East side: white lattice with deep balconies between
  544336873: [-51.7, 477.8, 0, '#d3d0c7', { g: 4.6, gc: '#b9ac94', G: shops(8, 2.8, DARK, 4), j: .8, U: times(6, 'wwwwqwwwwwqwwww:1.6'), f: '#dfe3e4', e: [...every(15, .1 / 15, (a, b) => [a - .033, b - .033, 0, 5, '#e6e4dd', 0, 1, 'fine', .14]), [0, .265, 0, 5, '#dddbd3', 0, .3, 'fine', .08], [.335, .665, 0, 5, '#dddbd3', 0, .3, 'fine', .08], [.735, 1, 0, 5, '#dddbd3', 0, .3, 'fine', .08]] }],
  961330482: [-52.9, 637.5, 0, '#c2b596', { g: 5, gm: 'ashlar', gc: BEIGE, G: shops(7, 2.4, '#17181a', 4), U: times(7, 'wwqwwqww:1.9'), f: GAL, n: [[.02, .26, 3.7, 4.4, '#1d1f21'], [.4, .56, 3.7, 4.4, '#23262a']] }],
  961330547: [-36.8, 620.7, 0, '#a08f92', { g: 5, gc: '#4a4544', G: shops(11, 2.5, DARK, 5), U: times(6, 'w12:2.3'), f: '#c5d0d6', n: [[.05, .3, 3.7, 4.4, '#8a2f2a'], [.6, .85, 3.7, 4.4, '#2a5480']], e: lines(12, 5, '#a89a9c', .35, .014) }],
  961330549: [-37.5, 644.5, 0, '#b1a798', { g: 5, gc: '#6a6259', G: shops(4, 2.6, DARK, 2), U: times(7, 'w4:1.9'), f: GAL }],
};
export const planRowPardinas = W => planTerrace(W, S);
export const rowPardinas = (B, K, W, c) => terrace(B, K, W, c, S);
