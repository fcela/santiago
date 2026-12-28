// Rúa de Montero Ríos and the first stretch of Rúa do Doutor Teixeiro, from street pictures of 2023 to 2025 on Mapillary. Blocks are identified by their shops, whose places are on OpenStreetMap.
import { Frame } from '../engine/geometry.js';
import { planTerrace, terrace } from './terrace.js';
const GAL = '#e6e6e1', DARK = '#26292b', BRONZE = '#5b4a36', MAROON = '#4b2f2b', WHITE = '#dcdad3', CREAM = '#d3c6a8', BEIGE = '#bcae92', GREY = '#a7a49d', ROSE = '#c2a994';
const times = (n, s) => Array(n).fill(s);
// n shops of the same width in a row; `door` is the index of the one that is an entrance
const shops = (n, w, c = DARK, door = -1) => [...Array(n)].map((_, i) => `${i === door ? 'd' : 'S'}${((i + .5) / n).toFixed(3).slice(1)}:${i === door ? 1.4 : w}${c}`).join(' ');
const every = (n, w, f) => [...Array(n)].map((_, i) => f((i + .5) / n - w / 2, (i + .5) / n + w / 2, i));
const pink = n => ({ g: 4.4, gc: '#6b5a4c', U: times(7, `w${n}:1.9`), f: '#3a2d28', e: every(n, .66 / n, (a, b) => [a, b, 0, 6, '#8d9a98', .02, .2, 'fine', .28]) });
const zigzag = n => ({ g: 4.3, gc: '#4a443e', j: .6, U: times(6, `w${n}:1.3`), f: GAL, e: [...every(n, 1 / n, (a, b, i) => [a, b, 0, 5, i % 2 ? '#b98d52' : '#dedbd2', 0, .3, 'fine', .12]), ...every(n - 1, 0, (a, b, i) => [(i + 1) / n - .035, (i + 1) / n + .035, 0, 5, i % 2 ? '#dedbd2' : '#b98d52', .3, .98, 'fine', .1])] });
const lattice = n => ({ g: 4.4, gc: '#8f8778', G: shops(Math.ceil(n / 3), 3, DARK), j: .9, U: times(7, '0'), y: [[0, 1, 0, 6, '#dcdad2', .25]], e: every(n, .04 / n * 3, (a, b) => [a, b, 0, 6, '#d2cfc5', 0, 1, 'fine', .36]) });
const hotel = (n, k = 6) => ({ g: 4.2, gc: '#5a4f45', G: shops(Math.ceil(n * .7), 2.8, DARK, 1), j: .5, U: times(k, `w${n}:2`), f: '#33383a', e: [[0, 1, 0, k - 1, '#a99c81', 0, .05, 'fine', .1], ...every(n + 1, .12 / n, (a, b) => [Math.max(0, a), Math.min(1, b), 0, k - 1, '#b3a78d', 0, .26, 'fine', .2])] });
const clad = n => ({ g: 5, gc: '#8c8273', G: shops(Math.ceil(n * .8), 2.6, DARK), U: times(7, `w${n}:1.5`), f: GAL, y: every(Math.ceil(n / 2), .12, (a, b) => [a, b, 0, 6, GAL, .55]), e: every(n, 1 / n, (a, b, i) => [a, b, 0, 6, i % 2 ? '#a08f80' : '#948474', 0, .26, 'fine', .06]) });
const T = {
  // North side, from the west
  961330401: [
    [-230.9, 581.8, 0, WHITE, { g: 4.8, gc: '#8b7a62', G: shops(5, 2.8, DARK, 3), j: .5, U: times(6, 'w8:1.1'), f: '#54402f', t: '#a58e72' }],
    [-251, 564, 0, WHITE, { g: 5.2, gc: '#cdbb95', G: shops(9, 3, '#8a2a26', 4), U: times(6, 'wwbwwwwwwbwwww:1.15'), f: '#54402f', t: '#a58e72', n: [[.02, .4, 3.4, 4.1, '#a92f2b'], [.45, .62, 3.4, 4.1, '#2f63a0'], [.84, .98, 3.4, 4.1, '#2f86b5']] }]],
  961330403: [-216.7, 578.7, 0, '#9b9384', { g: 4.4, G: 'D.2:1.3#26292b R.65:3#5d6a63', U: times(6, '0'), y: [[0, 1, 0, 5, GAL, .7]] }],
  961330404: [-200.6, 573.1, 0, '#a59c8b', { g: 4.4, G: 'S.1:3.4#17181a S.27:3#17181a D.4:1.3#26292b S.55:3#8a8f90 S.72:2.6#8a8f90 R.9:3#4a4440', U: times(6, 'qqqqqqqqqq:2.1'), f: GAL, y: [[0, .36, 0, 5, GAL, .7], [.68, 1, 0, 5, GAL, .7]], n: [[.01, .36, 3.5, 4.3, '#17181a']] }],
  961330405: [-183.6, 569.5, 0, '#b4b2ac', { g: 4.3, gc: '#54504a', G: 'S.2:2.4#26292b d.5:1.2#26292b S.8:2.6#1e4a3a', U: times(6, 'w3:2.2'), f: '#55595a', j: .4, e: [[.33, .345, 0, 5, '#8b8a85', 0, 1, 'fine', .25], [.655, .67, 0, 5, '#8b8a85', 0, 1, 'fine', .25]] }],
  961330406: [[-172.7, 566.6, 0, '#a59e98', { g: 4.4, gc: '#777069', G: 'S.5:2.6#26292b', U: times(6, '0'), y: [[.2, .8, 0, 5, GAL, .5]] }], [-167.6, 565.3, 0, '#d2d0ca', { g: 4.4, gc: '#777069', G: 'S.5:2.6#26292b', U: times(6, 'w2:.5'), f: GAL, e: every(6, .03, (a, b) => [a, b, 0, 5, '#dddbd5', 0, 1, 'fine', .14]) }], [-162.6, 564, 0, '#a59e98', { g: 4.4, gc: '#777069', G: 'S.5:2.2#26292b', U: times(6, '0'), y: [[.15, .85, 0, 5, GAL, .5]] }]],
  961330407: [-154.9, 561.5, 0, '#aaa49a', { g: 4.4, gc: '#3d3a37', G: shops(4, 2.6, DARK, 2), j: .5, U: times(6, 'w5:2.1'), f: '#2f3335', e: [[0, 1, 0, 5, '#b3ada3', 0, .27, 'fine', .06]] }],
  961330408: [-141.9, 557.9, 0, '#a89e95', { g: 4.4, gc: '#6a5a50', G: 'R.24:5#8d8f8e D.55:1.4#26292b S.8:3.6#6a4e36', j: .4, U: times(6, '0wwww:1'), f: '#3a3533', y: [[.03, .32, 0, 5, '#5d4a42', .35]], n: [[.05, .44, 3.2, 4.1, '#b03a35']] }],
  961330409: [-129.2, 554.2, 0, '#b8aba0', { g: 4.4, gc: '#7d6f63', G: 'S.15:3#26292b O.45:2.4#4a4038 S.8:4#26292b', j: .4, U: times(6, 'wwwwww:1.1'), f: GAL, y: [[.02, .3, 0, 5, '#dcd9d0', .5]], e: every(4, .04, (a, b, i) => [.4 + i * .17, .45 + i * .17, 0, 5, '#a7988c', 0, .8, 'fine', .25]) }],
  961330410: [-116.4, 549.6, 0, BEIGE, { g: 4.4, gc: '#7b6a58', G: 'S.15:3#5f6a66 S.4:3#5f6a66 D.62:1.3#26292b S.84:3#26292b', U: times(6, 'w5:1.4'), f: '#4a3b34', y: [[.02, .42, 0, 5, '#6a4a42', .7]], n: [[.01, .45, 3.6, 4.3, '#4d6b5c']] }],
  961330411: [-102.7, 545.7, 0, '#937d66', { g: 4.2, gc: '#6e5b4a', G: 'S.15:2.6#26292b D.4:1.4#26292b S.62:2.6#26292b S.86:2.6#26292b', U: times(5, 'qqqq:3'), f: '#3a332c', e: [[0, 1, 0, 4, BRONZE, 0, .36, 'fine', .5]] }],
  961330412: [-90.2, 542.2, 0, '#b0ada5', { g: 4.6, gc: '#1d1f21', G: 'S.2:2.8#17181a S.5:2.4#17181a S.8:2.8#17181a', j: .3, U: times(6, 'w4:2.3'), f: '#33383a' }],
  961330413: [-77.6, 538.4, 0, '#8f8d8a', { g: 4.4, gc: '#8b8171', G: 'S.14:3.4#17181a S.42:3.4#17181a D.62:1.4#26292b S.84:3.4#26292b', U: times(6, 'w5:1.3'), f: '#55595a', e: every(5, .13, (a, b, i) => [a - .02, b + .02, 0, 5, '#b4b0a5', 0, .3, 'fine', .3]), n: [[0, 1, 3.6, 4.3, '#1b1d1f']] }],
  543985897: [[-61.5, 534.4, 0, '#cfccc2', lattice(8)], [-51.8, 530.2, 0, '#cfccc2', lattice(3)], [-54.6, 515.9, 0, '#cfccc2', lattice(11)]],
  // Dark panelled block with pale columns and deep balconies at the corner
  543985896: [
    [-41.9, 508.1, 0, '#b3a994', { g: 4.6, gc: '#1c1e20', gm: 'fine', G: shops(8, 3, '#17181a', 5), U: times(7, 'wwqwwqwwww:2.5'), f: '#6a3d30', e: [...[[0, .19], [.31, .49], [.61, 1]].map(([a, b]) => [a, b, 0, 6, MAROON, 0, .3, 'fine', .1])] }],
    [-34.9, 525, 0, '#b3a994', { g: 4.6, gc: '#1c1e20', gm: 'fine', G: 'S.5:2.6#17181a', U: times(7, 'b1:2.4'), f: GAL }],
    [-24.7, 523.8, 0, '#b3a994', { g: 4.6, gc: '#1c1e20', gm: 'fine', G: shops(5, 2.6, '#17181a', 3), U: times(7, 'bwwwb:2.4'), f: '#6a3d30', e: [[.21, .79, 0, 6, MAROON, 0, .3, 'fine', .1]] }]],
  // South side
  961330418: [-265.6, 618.6, 0, '#cbb998', { g: 4.3, gc: '#8b8171', G: shops(6, 2.3, DARK, 2), U: times(8, 'w9:1.1'), f: GAL, t: '#aca595' }],
  543985874: [-258.6, 606.7, 0, '#cfcfca', { g: 4.3, gc: '#8b8171', G: 'S.2:2.4#7a2a55 d.5:1.4#26292b S.8:2.4#26292b', U: times(8, 'w4:1.3'), f: '#4f5557' }],
  82899021: [[-243.8, 597.8, 0, ROSE, { ...pink(6), G: 'S.1:2.6#26292b S.28:2.6#26292b D.47:2.2#4a3428 S.68:2.6#26292b S.9:2.4#26292b' }], [-254.9, 601.5, 0, ROSE, { ...pink(1), G: 'S.5:2.2#26292b' }]],
  543985891: [-214.8, 589.7, 0, '#75655a', { g: 4.5, gc: '#5f5249', G: shops(10, 3, '#6f1f1f', 6), j: .6, U: times(7, 'wwqwwwqwwwqwwqw:1.5'), f: GAL, w: [[.55, .98, 3.4, '#b32f2c', 1.3]] }],
  1088295648: [[-188.9, 582.5, 0, '#cfc9bb', { ...zigzag(6), G: shops(4, 2.4, DARK, 1) }], [-179, 579.7, 0, '#cfc9bb', { ...zigzag(3), G: shops(2, 2.6) }], [-174.3, 579.9, 0, '#cfc9bb', { ...zigzag(1), G: 'd.5:1.6#26292b' }], [-172.1, 590.7, 0, '#cfc9bb', { ...zigzag(8), G: shops(6, 2.4, DARK, 2) }]],
  1126797170: [[-120.2, 563, 0, BEIGE, hotel(24)], [-158.8, 576.3, 0, BEIGE, { ...hotel(2), G: shops(2, 2.7), n: [[0, 1, 3.5, 4.3, '#4b3027']] }], [-160.3, 586.2, 0, BEIGE, { ...hotel(4), n: [[0, 1, 3.5, 4.3, '#4b3027']] }]],
  543985899: [[-69.7, 548.8, 0, '#a08f80', clad(9)], [-53.3, 546.9, 0, '#a08f80', clad(2)], [-51.6, 571.4, 0, '#a08f80', clad(14)]],
  543985901: [
    [-34.8, 558.8, 0, '#bbb8b0', { g: 4.4, gc: '#c9c3b3', G: shops(8, 3, DARK, 4), U: times(7, 'w10:2'), f: '#3b4042', e: [[0, 1, 0, 6, '#c4c1b9', 0, .26, 'fine', .08]] }],
    [-32.6, 540.8, 0, '#bbb8b0', { g: 4.4, gc: '#d0cab9', G: 'S.3:2.2#8a1f2c S.75:2.2#8a1f2c', U: times(7, 'w2:2.4'), f: '#3b4042', n: [[0, 1, 3.6, 4.4, '#d9d3c2']] }],
    [-24.9, 536.7, 0, '#9c9a95', { g: 4.4, gc: '#c9c3b3', G: shops(4, 2.4, DARK, 2), U: times(7, 'qqqq:2.5'), f: '#3b4042' }]],
  // Bank with the open loggia over the corner
  543985912: [
    [57.2, 516.7, 0, BEIGE, { g: 4.9, m: 'ashlar', G: 'S.16:1.2#2a62a8 d.5:2#26292b S.84:1.2#2a62a8', U: ['r3:1.5', 'w3:1.4', 'w3:1.4', 'w3:1.4', 'w3:1.4'], f: GAL, n: [[.04, .96, 3.7, 4.3, '#e5e6e6']] }],
    [42.8, 517.4, 0, BEIGE, { g: 4.9, m: 'ashlar', G: shops(9, 1.3, '#4a3a2c', 7), U: ['r11:1.2', 'w11:1.2', 'w11:1.2', 'w11:1.2', 'w11:1.2'], f: GAL }],
    [56, 530.8, 0, BEIGE, { g: 4.9, m: 'ashlar', G: shops(9, 1.3, '#4a3a2c', 2), U: ['r11:1.2', 'w11:1.2', 'w11:1.2', 'w11:1.2', 'w11:1.2'], f: GAL }]],
  543985916: [
    [87.1, 505.1, 0, '#a5a3a3', { g: 4.6, gm: 'ashlar', gc: '#8b7a66', G: 'S.2:2#17181a S.55:3#17181a D.88:1.2#26292b', U: times(6, 'bwb:1.7'), f: '#356456' }],
    [80.2, 508.6, 0, '#a5a3a3', { g: 4.6, gm: 'ashlar', gc: '#8b7a66', G: 'S.3:2#8fa596 S.75:2#8fa596', U: times(6, 'q2:2.9'), f: '#356456' }],
    [75.1, 517.8, 0, '#a5a3a3', { g: 4.6, gm: 'ashlar', gc: '#8b7a66', G: shops(5, 2, '#8fa596', 3), U: times(6, 'qwwq:2'), f: '#356456' }]],
};
const D = {
  // Rúa do Doutor Teixeiro, east side
  961330544: [62.5, 555.4, 0, '#cbcac6', { g: 5.6, gc: '#77746e', G: shops(5, 2.4, DARK, 2), j: .7, U: times(5, 'w6:1.7'), f: GAL, n: [[.02, .3, 3.4, 4.2, '#d9d9d6'], [.05, .27, 3.5, 4.1, '#c0322b']], e: every(6, .012, (a, b) => [a - .08, b - .08, 0, 4, '#e6e6e2', 0, 1, 'fine', .28]) }],
  961330543: [56.1, 573.8, 0, CREAM, { g: 4.3, m: 'plaster', G: 'A.08:2#3b2f28 A.22:2#3b2f28 D.36:1.6#3a2d28 A.5:2#1f3f36 A.64:2#3b2f28 D.77:1.4#3a2d28 A.9:2#3b2f28', U: times(4, 'wwbwwbwwbww:1.15'), f: '#5a4a3c', t: '#c79c74', e: [[.02, .2, 0, 3, '#d8ccb0', 0, .3, 'plaster', .3], [.4, .6, 0, 3, '#d8ccb0', 0, .3, 'plaster', .3], [.8, .98, 0, 3, '#d8ccb0', 0, .3, 'plaster', .3]] }],
  961330542: [49.8, 592.1, 0, '#d9cdb2', { g: 4.2, gm: 'ashlar', gc: BEIGE, G: 'S.17:3.6#2f7a55 D.4:1.3#4a3226 S.62:2.4#26292b S.87:2.4#26292b', U: ['b5:1.1', 'r5:1.1', 'r5:1.1', 'w5:1.1'], f: '#4a3d33', t: 's' }],
  961330541: [45.7, 603.9, 0, '#beb39d', { g: 4.2, gc: '#5f564b', G: 'S.2:2.2#17181a d.52:1.8#17181a S.83:2#17181a', U: times(6, 'b3:1.3'), f: GAL, n: [[.02, .98, 3.4, 4.1, '#1c1e20']] }],
  // West side
  961330559: [48.1, 554.5, 0, '#cfccc4', { g: 4.6, G: 'A.07:2.4#3b3a38 A.21:2.4#3b3a38 A.35:2.4#3b3a38 D.47:1.4#26292b A.6:2.4#3b3a38 A.75:2.4#3b3a38 A.9:2.4#3b3a38', U: times(4, 'qwwqwwqwwq:1.7'), f: '#54585a', e: [[0, .11, 0, 3, '#dad7cf', 0, .3, 'plaster', .7], [.3, .41, 0, 3, '#dad7cf', 0, .3, 'plaster', .7], [.6, .71, 0, 3, '#dad7cf', 0, .3, 'plaster', .7], [.89, 1, 0, 3, '#dad7cf', 0, .3, 'plaster', .7]] }],
  961330558: [42.4, 571.6, 0, '#d6ceb9', { g: 4.4, gm: 'ashlar', gc: BEIGE, G: 'S.2:2.4#17181a D.5:1.4#17181a S.8:2.4#17181a', U: times(6, 'w4:1.5'), f: GAL, e: [[0, 1, 0, 5, '#aba491', 0, .06, 'fine', .12]] }],
  961330557: [39.2, 581.2, 0, '#b6a68d', { g: 4.4, gc: '#3a2f2a', G: 'S.22:2.8#17181a D.5:1.4#26292b S.8:2.6#a32a35', U: times(7, 'w4:1.2'), f: '#7a4636', y: [[.08, .27, 0, 6, '#6e3f33', .25], [.41, .6, 0, 6, '#6e3f33', .25], [.74, .93, 0, 6, '#6e3f33', .25]] }],
  961330556: [36.3, 589.7, 0, '#b0aba0', { g: 4.4, gc: '#7b7263', G: 'S.25:2.4#26292b S.75:2.4#26292b', U: times(8, 'w2:2.8'), f: GAL }],
  961330555: [33.3, 598.7, 0, '#d3c599', { g: 4.4, G: 'S.2:2.4#c8842f D.5:1.4#26292b S.8:2.4#c8842f', U: times(5, 'qwq:2.4'), f: '#3f4243', e: [[0, .32, 0, 4, '#dccfa6', 0, .3, 'plaster', .6], [.68, 1, 0, 4, '#dccfa6', 0, .3, 'plaster', .6]] }],
  961330554: [28.3, 613.7, 0, '#9a8576', { g: 4.4, gc: '#6e6055', G: shops(6, 2.6, DARK, 3), U: times(6, 'w8:1.5'), f: GAL, e: [...every(8, .1, (a, b) => [a, b, 0, 5, '#a89283', 0, .28, 'fine', .35])] }],
};
export const planRowMontero = W => { planTerrace(W, T); planTerrace(W, D); };
const pick = (...ids) => Object.fromEntries(ids.map(i => [i, T[i]]));
const WEST = pick(961330401, 961330403, 961330404, 961330405, 961330406, 961330418, 543985874, 82899021, 543985891, 1088295648), MID = pick(961330407, 961330408, 961330409, 961330410, 961330411, 961330412, 1126797170), EAST = pick(961330413, 543985897, 543985896, 543985899, 543985901, 543985912, 543985916);
export const monteroWest = (B, K, W, c) => terrace(B, K, W, c, WEST);
export const monteroMid = (B, K, W, c) => terrace(B, K, W, c, MID);
export const monteroEast = (B, K, W, c) => { terrace(B, K, W, c, EAST); loggia(B, K, W); };
export const teixeiro = (B, K, W, c) => terrace(B, K, W, c, D);
// Open gallery with slender columns and a clock above the corner of the bank
function loggia(B, K, W) {
  const b = W.buildings.find(b => b.id === 543985912); if (!b) return; const e = b.terrace[0].e, f = Frame.wall(B, ...e[0], ...e[1], b.y + b.h), L = f.length, D = 6, c = K.c, dark = [.03, .03, .035, 0];
  f.box('ashlar', 0, 0, -D, L, .5, 0, c, ''); f.box('ashlar', -.2, 3.7, -D - .2, L + .2, 4.7, .2, c, ''); f.mould('trim', [[.2, 4.5], [.45, 4.7], [.45, 4.85], [.2, 4.85]], -.2, L + .2, 0, c, true, 0); f.box('fine', .1, .5, -D + .1, L - .1, 3.7, -2, dark, ''); f.box('roof', -.2, 4.7, -D - .2, L + .2, 4.95, .2, [.62, .33, .24, 0], '');
  for (const u of [0, L - .55]) f.box('ashlar', u, .5, -.55, u + .55, 3.7, 0, c, ''); for (let i = 1; i < 6; i++) f.lathe('trim', [[.2, .5], [.16, .7], [.14, 3.4], [.22, 3.7]], L * i / 6, 0, -.28, 10, c);
  for (const u of [.02, L - .55]) for (const w of [-1.6, -3]) f.box('ashlar', u, .5, w - .3, u + .5, 3.7, w, c, '');
  
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; K.rod(f, [L / 2 + Math.sin(a) * .62, 2.1 + Math.cos(a) * .62, -1.9], [L / 2 + Math.sin(a) * .8, 2.1 + Math.cos(a) * .8, -1.9], .03, 'metal', 4, [.8, .78, .7, 0]); }
  for (const [a, r] of [[1, .5], [4.6, .7]]) K.rod(f, [L / 2, 2.1, -1.88], [L / 2 + Math.sin(a) * r, 2.1 + Math.cos(a) * r, -1.88], .035, 'metal', 4, [.8, .78, .7, 0]);
}
