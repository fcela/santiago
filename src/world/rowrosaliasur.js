// Avenida de Rosalía de Castro, middle stretch: no. 43 with its two rounded bays and the blocks beside it on the south-east side; the long block on concrete arches and three old
// houses on the north-west side. From drives of 2015 to 2026 on Mapillary, and frontal pictures of February 2019 for the shops. Format of the table in terrace.js.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { gallery, railing, random, sash } from './houses.js';
import { planTerrace, terrace, walkway } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, times = (n, s) => Array(n).fill(s);
const WHITE = '#e9e8e4', DARK = '#26292b', STONE = '#9c917f', CEMENT = '#b3a99d', BLUE = '#27304f', NAVY = '#2c4480';
// The block on arches: three fronts of four arches each, from south-west to north-east
const NORTH = 431047180, ARCHES = [.125, .375, .625, .875].map(p => [p, 1.88]), FRONTS = [[[-485.34, 653.67], [-477.96, 645.01]], [[-477.96, 645.01], [-470.74, 637.18]], [[-470.74, 637.18], [-463.08, 629.59]]];
const bays = [[.02, .2], [.3, .4], [.55, .73], [.82, .98]].map(([a, b], i) => [a, b, 0, 3, WHITE, i % 2 ? .12 : .4]);
const block = (open, G, o = {}) => ({ g: 4.7, gm: 'fine', gc: '#7d766b', G, P: { at: ARCHES, d: 3.2, s: 2.75, c: '#cfc8ba', open }, U: times(4, '0'), y: bays, n: [[0, 1, 4.3, 4.62, BLUE]], ...o });
const T = {
  [NORTH]: [
    [-481.6, 649.3, 0, CEMENT, block([0, 2], `D.12:1.2${DARK} S.4:2.2${DARK} S.75:2.4${DARK}`)],
    [-474.4, 641.1, 0, CEMENT, block([2, 2], `S.15:2.3${DARK} S.42:2.3${DARK} S.7:2.3${DARK}`)],
    [-466.9, 633.4, 0, CEMENT, block([2, 1], `S.15:2.3${DARK} S.42:2.3${DARK} D.75:1.3${DARK}`)],
    [-470.6, 620.9, 0, CEMENT, { g: 4.7, G: 'H.07:2 W.4:1.3 W.7:1.3', U: times(4, 'rwwwr:1.9,.9,1.3,.9,1.6'), at: times(4, [.07, .27, .42, .6, .85]), f: WHITE }]],
  431047178: [-488.1, 657, 0, STONE, { g: 4, m: 'ashlar', G: `d.17:.85${DARK} S.47:2${DARK} D.8:1.15#22332b`, U: ['r2:1.05', '0', '0'], y: [[.02, .98, 1, 2, WHITE, .7]], t: 's', f: '#33302c' }],
  431047177: [-493.3, 663.1, 11.4, '#8f887c', { g: 4.1, G: `D.12:1.1#4a3f36 S.45:1.9${DARK} D.84:1.2#3c342d`, U: ['0b:1.1', '0r:1.1'], y: [[.06, .52, 0, 1, '#a9a69c', .65]], t: 's', f: '#d9d8d1' }],
  431047179: [-497.4, 667.9, 0, '#b8a79a', { g: 4, G: `D.2:1#3a2f2a S.62:2${DARK}`, U: ['0', '0'], y: [[.03, .97, 0, 1, WHITE, .75]], n: [[.3, .95, 3, 3.5, '#3c4d6b']], t: 's' }],
  // White and grey marble bands with ribbon windows over a front of black tiles
  429533451: [-461.4, 645.2, 0, '#cbccca', { g: 4.6, gm: 'fine', gc: '#1f2123', G: 'd.1:1.3#b9bbbb S.64:4.6#17191a', j: .8, U: times(6, 'w4:2'), f: '#6d4c3a', e: [[0, 1, 0, 5, '#d3d4d2', 0, .3, 'fine', .06]], a: [[.02, .98, 3.55, 3.95, '#8a6f58', 'plaster']], n: [[.3, .75, 4.75, 5.35, '#3a3f45']] }],
  // Cream plaster with bays in dark green frames; the shop has a white surround
  429533448: [-467.3, 651.3, 0, '#cdbd9f', { g: 4.4, gm: 'ashlar', gc: '#8d8374', G: `D.09:.9${DARK} S.45:2.9${DARK} D.86:1.05#1f4a35`, U: times(6, 'w1:1.5'), at: times(6, [.5]), y: [[.02, .32, 0, 5, '#33423f', .7], [.68, .98, 0, 5, '#33423f', .7]], a: [[.14, .23, 0, 3, WHITE, 'plaster'], [.67, .74, 0, 3, WHITE, 'plaster'], [0, .02, 0, 3, WHITE, 'plaster']], n: [[.01, .75, 2.95, 4, WHITE]], f: '#5b5148' }],
  429533457: [-472.9, 657.6, 0, '#cdae87', { g: 4.5, gm: 'ashlar', gc: '#5f574d', G: `d.12:1.3#56624f R.33:1.6#6f7470 R.72:3.6#6f7470`, j: .7, U: times(6, 'w3:1.75'), f: WHITE, e: [[.08, .92, 0, 5, '#bfa07b', .24, .3, 'plaster', .12]], n: [[.24, .52, 2.9, 3.6, NAVY], [.55, .92, 2.9, 3.6, NAVY]] }],
  429533452: [-478.9, 664.6, 0, '#b9aa9b', { g: 4.6, gm: 'ashlar', gc: '#5a554e', G: `S.2:2.6${DARK} S.55:2.4${DARK} D.88:1.1${DARK}`, j: .6, U: times(6, 'bw:1.2,1.3'), at: times(6, [.55, .83]), y: [[.04, .36, 0, 5, WHITE, .3]], f: WHITE, w: [[.4, .75, 2.75, '#5d6468', 1.1]] }],
  // Brown concrete: a wide window, a deep balcony and a narrow window on each floor
  429533454: [-486.6, 673.3, 0, '#8d8378', { g: 4.6, gm: 'ashlar', gc: '#95897a', G: `D.07:1.2${DARK} S.4:2.7${DARK} D.66:1.1#4a3a30 R.86:2${DARK}`, j: .9, U: times(5, 'wqw:2.6,5,1.4'), at: times(5, [.17, .58, .9]), f: '#3a3f40', e: [[0, 1, 0, 4, '#786d63', -.14, .1, 'plaster', .16]], n: [[.28, .54, 3, 3.75, '#a02d2e']] }],
  429533450: [-494.8, 682.9, 0, '#d7a75c', { g: 4.4, gm: 'fine', gc: '#77716a', G: 'R.14:2.2#6c7072 R.42:2.2#6c7072 D.64:1.2#26292b S.86:2#26292b', j: .8, U: times(7, 'w5:1.25'), at: times(7, [.1, .25, .48, .74, .9]), f: WHITE, n: [[.08, .3, 4.5, 5, '#4a3a30']] }],
};
// No. 43: ground, two floors behind two rounded bays, and a balustrade; [middle, half width, how far it stands out]
const TWO = 1088453970, LEFT = [-447.24, 632.27], RIGHT = [-458.24, 641.74], BAYS = [[2.75, 2.05], [11.65, 2.1]], OUT = .75, LOW = 4.2, FLOOR = 3.1;
export function planRowRosaliaSur(W) {
  planTerrace(W, T); walkway(W, FRONTS.map(([a, b]) => [a, b, ARCHES]), 3.2);
  const b = W.buildings.find(b => b.id === TWO), L = Math.hypot(RIGHT[0] - LEFT[0], RIGHT[1] - LEFT[1]), near = (x, z) => { const dx = x - LEFT[0], dz = z - LEFT[1], tx = (RIGHT[0] - LEFT[0]) / L, tz = (RIGHT[1] - LEFT[1]) / L, u = dx * tx + dz * tz; return u > -.3 && u < L + .3 && Math.abs(dx * -tz + dz * tx) < 1; };
  b.full = b.y + b.h; b.h = W.ground(...LEFT) + LOW + 2 * FLOOR - b.y; b.roof = null; b.fit = b.done = 1; b.tint = { c: '#dddcd6', m: 'plaster' }; b.skip = s => near(s.ax, s.az) && near(s.bx, s.bz);
}
export function rowRosaliaSur(B, K, W, c) {
  terrace(B, K, W, c, T);
  const b = W.buildings.find(b => b.id === TWO), y = W.ground(...LEFT), f = Frame.wall(B, ...LEFT, ...RIGHT, y), L = f.length, R = random(TWO), wall = lin('#e3e2dc'), base = lin('#b9b8b4'), paint = lin(WHITE), top = LOW + 2 * FLOOR, iron = lin('#26292b');
  f.rect('plaster', 0, -2.6, L, top, 0, wall); f.box('plaster', 0, -2.6, 0, L, .75, .03, base, 'tf');
  // Shops, the door with a moulded head, and the notice board
  for (const [u0, u1, v0, v1, m] of [[.7, 1.65, .05, 2.6, 'glass'], [1.75, 4.7, .3, 2.6, 'display'], [9.7, 10.8, .05, 2.7, 'glass'], [10.9, 13.5, .15, 2.7, 'display']]) { f.box('paint', u0 - .1, v0 - .05, .03, u1 + .1, v1 + .1, .07, lin('#8c9092'), ''); f.rect(m, u0, v0, u1, v1, .08, m === 'glass' ? [.1, .12, .13, .9] : [1, 1, 1, R()]); }
  f.box('plaster', .6, 2.75, .02, 4.8, 3.4, .1, lin('#dfe3ea'), ''); f.box('plaster', 9.5, 2.85, .02, 13.7, 3.75, .1, lin('#b99f80'), '');
  f.box('trim', 6.35, 0, 0, 6.55, 3, .1, base, ''); f.box('trim', 7.85, 0, 0, 8.05, 3, .1, base, ''); f.box('trim', 6.2, 3, 0, 8.2, 3.2, .24, base, ''); f.box('paint', 6.55, .1, 0, 7.85, 2.35, .04, lin('#aeb0a8'), ''); f.rect('glass', 6.6, 2.42, 7.8, 2.95, .05, [.5, .55, .6, .6]); for (const u of [6.65, 7.25]) for (const v of [.25, .95, 1.65]) f.box('paint', u, v, .04, u + .5, v + .58, .06, lin('#9fa199'), '');
  f.box('paint', 5.35, 1.25, .03, 5.95, 2.15, .09, paint, ''); f.rect('paint', 5.41, 1.31, 5.89, 2.09, .095, lin('#a88e6c'));
  // Bays with rounded corners: a solid belt under each row of windows
  for (const [m, h] of BAYS) { const r = .42, u0 = m - h, u1 = m + h, solid = (v0, v1, k) => { f.box('plaster', u0 + r, v0, 0, u1 - r, v1, OUT, k, ''); f.box('plaster', u0, v0, 0, u1, v1, OUT - r, k, ''); for (const u of [u0 + r, u1 - r]) f.lathe('plaster', [[0, v0], [r, v0], [r, v1], [0, v1]], u, 0, OUT - r, 16, k); };
    for (let i = 0; i < 2; i++) { const v = LOW + i * FLOOR; solid(v, v + .85, wall); solid(v + 2.55, v + FLOOR, wall); f.box('plaster', u0 + .1, v + .85, 0, u1 - .1, v + 2.55, OUT - r - .1, wall, ''); for (const u of [u0 + r, u1 - r]) f.lathe('plaster', [[r - .02, v + .8], [r - .02, v + 2.6]], u, 0, OUT - r, 16, wall); const g = f.shift(0, 0, OUT), n = 3, w = (u1 - u0 - 2 * r) / n; f.box('plaster', u0 + r, v + .85, 0, u1 - r, v + 2.55, OUT - .22, wall, ''); for (let k = 0; k < n; k++) sash(g, { u: u0 + r + k * w + .05, v: v + .85, w: w - .1, h: 1.7 }, paint, R, { rows: 3, back: .12 }); for (let k = 0; k <= n; k++) f.box('plaster', u0 + r + k * w - .05, v + .85, OUT - .22, u0 + r + k * w + .05, v + 2.55, OUT, wall, ''); }
    f.box('trim', u0 - .06, top - .02, 0, u1 + .06, top + .16, OUT + .1, wall, ''); f.box('trim', u0 + .3, LOW - .16, 0, u1 - .3, LOW, OUT - .25, wall, ''); }
  // Between the bays: a window with a small balcony on each floor
  for (let i = 0; i < 2; i++) { const v = LOW + i * FLOOR, m = 7.2; f.box('paint', m - .75, v + .1, 0, m + .75, v + 2.5, .03, paint, ''); for (const k of [-1, 1]) f.rect('glass', m + k * .35 - .28, v + .75, m + k * .35 + .28, v + 2.4, .04, [.35, .4, .45, .7]); f.box('trim', m - 1.1, v - .06, 0, m + 1.1, v + .08, .45, wall, ''); railing(f, m - 1.05, m + 1.05, v + .08, .02, .4, .9, iron, .13); }
  // Balustrade, the terrace behind it, and the upper storeys set back from the street
  f.box('slabs', 0, top - .12, -9, L, top + .02, .05, c, 't'); f.box('trim', 0, top + .9, -.12, L, top + 1.05, .12, wall, ''); for (let u = .2; u < L; u += .32) f.lathe('trim', [[.07, .02], [.04, .2], [.08, .45], [.04, .75], [.07, .9]], u, top, 0, 6, wall); for (const u of [.15, 4.8, 9.6, L - .15]) f.box('trim', u - .16, top, -.16, u + .16, top + 1.15, .16, wall, '');
  const H = b.full - y; if (H - top > 2.4) { f.box('plaster', .05, top, -9.5, L - .05, H, -4, lin('#c9c6be'), ''); f.box('roof', -.1, H, -9.7, L + .1, H + .14, -3.7, lin('#9c5a42'), ''); for (let v = top + .3; v + 2.3 < H; v += 3) for (let i = 0; i < 4; i++) { const u = L * (i + .5) / 4; f.box('paint', u - .8, v + .5, -4, u + .8, v + 2.1, -3.96, paint, ''); f.rect('glass', u - .7, v + .6, u + .7, v + 2, -3.95, [.35, .4, .45, .7]); } }
}
