// Rúa de Alfredo Brañas, and the last fronts of Rúa do Hórreo and Praza de Galicia, from street pictures of 2016 to 2024 on Mapillary.
import { planTerrace, terrace } from './terrace.js';
const GAL = '#ebebe6', DARK = '#26292b', CREAM = '#d8ccae', OCHRE = '#c6a06a';
const times = (n, s) => Array(n).fill(s);
const T = {
  // East side of Alfredo Brañas: the hotel, then cream slabs with recessed balconies
  961330381: [-158.6, 603, 0, '#cdb793', { g: 4.6, gc: '#b9a684', G: 'S.15:3#26292b d.4:2#5a4630 S.62:3#26292b S.86:3#26292b', j: .8, U: times(6, 'w7:1.9'), f: DARK, e: [[0, 1, 0, 5, '#bba57f', 0, .28, 'plaster', .05]], n: [[.02, .3, 3.4, 4.3, '#2b2622'], [.72, .98, 3.3, 3.9, '#2b2622']] }],
  961330475: [-156.9, 621.1, 0, CREAM, { g: 4.4, gc: '#c9b48c', G: 'S.12:2.6#26292b S.3:2.4#26292b D.46:1.2#6d5a42 S.62:2.4#26292b S.84:3#26292b', U: times(5, 'w6:1.6'), f: GAL, w: [[.58, .98, 2.8, '#7a2f26', 1.2]], n: [[.04, .36, 3.4, 4, '#3a3a38']] }],
  961330476: [-155.3, 637.6, 0, CREAM, { g: 4.4, gc: '#bdb49e', G: 'S.12:2.8#26292b S.32:2.6#26292b D.48:1.2#26292b S.64:2.4#d9dcd9 S.86:3#d9dcd9', U: times(5, 'wwqwww:1.7'), f: '#8b8f90', n: [[.72, .99, 3.3, 4, '#e3e5e2'], [.4, .56, 3.4, 4, '#3f8a4a']] }],
  961330477: [
    [-153.4, 657, 0, '#d2c8b2', { g: 4, gc: '#b8a98c', G: 'O.08:2.8#3a3733 S.24:2.4#8a7a4a S.38:2.4#8a7a4a S.52:2.4#8a7a4a D.64:1.2#5a4a3c S.77:2.6#26292b S.92:2.4#26292b', U: ['w8:2.3', ...times(5, 'w8:1.6')], f: GAL, n: [[.18, .58, 3.1, 3.8, '#2f4f96'], [.68, .98, 3.1, 3.9, '#5a3026']], e: [[0, 1, 0, 0, '#a89a80', 0, .24, 'plaster', .05]] }],
    [-150.9, 669.1, 0, '#d2c8b2', { g: 4, gc: '#b8a98c', G: 'S.5:2.6#26292b', U: times(6, 'w1:1.7'), f: GAL }], [-144.2, 670, 0, '#d2c8b2', { g: 4, gc: '#b8a98c', G: 'S.25:3#26292b S.72:3.4#26292b', U: times(6, 'w4:1.6'), f: GAL, n: [[.05, .45, 3.1, 3.8, '#e0762a']] }]],
  961330470: [
    [-150.5, 693.7, 0, '#cfc0a2', { g: 4.4, G: 'S.15:2.6#26292b S.4:2.6#26292b D.6:1.3#26292b S.82:3#26292b', U: times(6, 'w4:1.5'), f: GAL, t: '#b7a789' }],
    [-146.1, 683.6, 0, '#cfc0a2', { g: 4.4, G: 'S.5:2.4#3f7a4a', U: times(6, 'w1:1.7'), f: GAL, t: '#b7a789', n: [[.05, .95, 3.4, 4, '#3f8a4a']] }]],
  // West side: cream and ochre bands, then grey concrete with vertical strips
  961330384: [-170.2, 610.2, 0, CREAM, { g: 4.4, gc: '#6a5f52', G: 'S.12:2.6#26292b R.3:2.6#8f9294 D.45:1.2#26292b S.64:3#26292b S.86:2.8#2f6f78', j: .6, U: times(6, 'w6:1.9'), f: GAL, e: [[0, 1, 0, 5, OCHRE, 0, .28, 'plaster', .05]], n: [[.02, .24, 3.3, 4.1, '#1f2122'], [.76, .98, 3.4, 4, '#d9dcd9']] }],
  961330383: [-168.2, 630, 0, '#dedacf', { g: 4.6, gc: '#2c2b2a', G: 'O.14:4#1f2021 O.4:3.4#1f2021 D.56:1.2#5a4a3c S.74:3#26292b S.91:2.4#26292b', j: .8, U: times(6, 'w5:2.9'), f: '#c9ced0', e: [[0, 1, 0, 5, OCHRE, 0, .08, 'plaster', .05], [0, 1, 0, 5, OCHRE, .92, 1, 'plaster', .05]], n: [[.28, .52, 3.4, 4.1, '#e3e1dc'], [.66, .98, 3.4, 4.1, '#1f2122']] }],
  961330382: [
    [-165.9, 654.1, 0, '#bfb5a3', { g: 4.2, gc: '#a39a88', G: 'S.08:3#26292b S.22:3#26292b S.36:3#26292b D.47:1.3#26292b S.6:3#26292b S.75:3#26292b S.91:3#26292b', U: times(7, 'wwqwwwqww:1.7'), f: GAL, e: [.115, .225, .335, .445, .555, .665, .775, .885].map(u => [u - .012, u + .012, 0, 6, '#8f867a', 0, 1, 'plaster', .1]), w: [[.02, .4, 2.8, '#ded6c4', 2]], n: [[.68, .9, 3.2, 3.9, '#d9d2c2']] }],
    [-165.8, 669.5, 0, '#bfb5a3', { g: 4.2, gc: '#a39a88', G: 'S.5:2.6#26292b', U: times(7, 'w1:1.7'), f: GAL }],
    [-181.7, 671.3, 0, '#bfb5a3', { g: 4.2, gc: '#a39a88', G: 'S.08:3#26292b S.22:3#26292b S.36:3#26292b D.48:1.3#26292b S.62:3#26292b S.76:3#26292b S.91:3#26292b', U: times(7, 'wwqwwwqww:1.7'), f: GAL, e: [.115, .225, .335, .445, .555, .665, .775, .885].map(u => [u - .012, u + .012, 0, 6, '#8f867a', 0, 1, 'plaster', .1]) }]],
  961330450: [
    [-162.3, 692.7, 0, '#c4c2ba', { g: 4.4, G: 'S.25:2.8#26292b S.72:3#26292b', U: times(6, 'w3:1.7'), f: GAL, e: [[0, 1, 0, 5, '#cfab5e', 0, .27, 'plaster', .05]] }], [-164.1, 686.7, 0, '#c4c2ba', { g: 4.4, G: 'S.5:2.4#26292b', U: times(6, 'w1:1.8'), f: GAL, e: [[0, 1, 0, 5, '#cfab5e', 0, .27, 'plaster', .05]] }],
    [-169.2, 685.6, 0, '#c4c2ba', { g: 4.4, G: 'S.3:2.6#26292b S.75:2.4#26292b', U: times(6, 'w2:1.8'), f: GAL, e: [[0, 1, 0, 5, '#cfab5e', 0, .27, 'plaster', .05]] }]],
  // Rúa do Hórreo, west side above República de El Salvador
  961330535: [82.3, 652.9, 0, '#c4b189', { g: 4.4, gm: 'ashlar', gc: '#a99a7c', G: 'S.25:2.4#2f8f8c S.72:2.6#2f8f8c', j: .5, U: times(3, 'b2:1.3'), t: 's', f: GAL, n: [[.05, .95, 3.4, 4.1, '#d9e6e4']] }],
  961330534: [84.6, 645.9, 0, '#6a6155', { g: 4.4, gc: '#4a443d', G: 'S.3:2.8#b9bcbc D.75:1.3#26292b', j: .4, U: times(5, '0'), y: [[.04, .33, 0, 4, '#3f6b57', .5], [.36, .64, 0, 4, '#3f6b57', .5], [.67, .96, 0, 4, '#3f6b57', .5]], n: [[.05, .6, 3.4, 4, '#1f2122']] }],
  961330533: [86.5, 640.2, 0, '#c9c0ab', { g: 3.9, gm: 'ashlar', gc: '#a2977f', G: 'S.35:2#26292b D.8:1#26292b', U: ['b2:1.1', 'b2:1.1', '0'], t: 's', f: GAL, y: [[.02, .98, 2, 2, GAL, .6]] }],
  961330532: [88, 635.8, 0, '#c9c0ab', { g: 3.9, gm: 'ashlar', gc: '#a2977f', G: 'S.35:2#26292b D.8:1#26292b', U: ['b2:1.1', '0'], t: 's', f: GAL, y: [[.02, .98, 1, 1, GAL, .6]] }],
  961330530: [89.5, 631.2, 0, '#d6cfbb', { g: 4.2, gc: '#8f8778', G: 'S.3:2#26292b D.76:1.1#26292b', U: times(5, 'q2:1.7'), f: GAL, e: [[0, .06, 0, 4, '#bdb39c', 0, 1, 'fine', .3], [.94, 1, 0, 4, '#bdb39c', 0, 1, 'fine', .3]] }],
  961330525: [108, 576.8, 0, '#c2b08a', { g: 4, gm: 'ashlar', gc: '#9d917c', G: 'D.2:1.1#5a2f2a S.55:2#26292b D.88:1#26292b', U: ['b3:1.1', 'b3:1.1', '0'], t: 's', f: GAL, y: [[.02, .98, 2, 2, GAL, .5]], w: [[.3, .8, 2.9, '#2f8f68', .8]] }],
  // East side: red brick with white glazed bays, and the old stone house beside it
  1106514142: [
    [100.9, 646.3, 0, '#9c4637', { g: 4.4, gc: '#a08f76', G: 'S.5:2.2#2f7fae', j: .7, U: times(6, '0'), y: [[.06, .94, 0, 5, GAL, .3]], n: [[.02, .98, 3.3, 4, '#e3e5e2']] }],
    [102.1, 643.3, 0, '#9c4637', { g: 4.4, gc: '#a08f76', G: 'D.5:1.2#26292b', j: .7, U: times(6, 'q1:2'), f: GAL }], [99.8, 649.3, 0, '#9c4637', { g: 4.4, gc: '#a08f76', G: 'S.5:2.2#2f7fae', j: .7, U: times(6, 'w1:1.7'), f: GAL, n: [[.02, .98, 3.3, 4, '#e3e5e2']] }]],
  1106514143: [98.9, 655.5, 0, '#a2977f', { g: 4, m: 'ashlar', G: 'S.15:1.8#26292b D.4:1.1#4a3a2c S.62:1.8#26292b S.87:1.6#26292b', U: ['b4:1.1', 'b4:1.1', '0'], t: 's', f: GAL, y: [[.02, .98, 2, 2, GAL, .6]] }],
  // Praza de Galicia: low bar with a sheet-metal wall over it, and the lilac-grey corner with round balconies
  544336840: [
    [95.1, 502.9, 0, '#c9ccc9', { g: 4.2, gc: '#3a3f42', G: 'S.25:2.4#26292b d.72:2.6#5f8f98', U: ['0'], n: [[.02, .5, 3.3, 4, '#1f2122']], e: every(26, (a, b) => [a, a + .012, 0, 0, '#b3b7b5', 0, 1, 'metal', .04]) }],
    [125.8, 508.3, 0, '#d2c6a8', { g: 4, gm: 'ashlar', gc: '#a2947a', G: 'S.3:2.2#26292b D.78:1.1#5a3a2c', U: times(5, 'b2:1.2'), t: 's', f: GAL, n: [[.05, .55, 3.2, 3.8, '#1f2122']] }]],
  1127575008: [60.5, 499.9, 0, '#a39ea0', { g: 4.4, gc: '#5f5a55', G: 'S.2:3#26292b d.5:1.5#26292b S.8:3#26292b', j: .9, U: times(5, 'wqqw:2.2'), f: GAL, t: '#8f8a8c', w: [[.05, .95, 2.9, '#4a4038', 1.3]] }],
};
function every(n, f) { return [...Array(n)].map((_, i) => f(i / n, (i + 1) / n)); }
export const planRowBranas = W => planTerrace(W, T);
// Two groups, because a part is drawn only within a fixed distance of its middle
const west = Object.fromEntries(Object.entries(T).filter(([, v]) => (Array.isArray(v[0]) ? v[0][0] : v[0]) < 0)), east = Object.fromEntries(Object.entries(T).filter(([k]) => !(k in west)));
export const rowBranas = (B, K, W, c) => terrace(B, K, W, c, west);
export const rowHorreoEnd = (B, K, W, c) => terrace(B, K, W, c, east);
