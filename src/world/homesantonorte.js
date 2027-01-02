// Northern half of Rúa do Home Santo, both sides, from street pictures of April and November 2022 on Mapillary: blocks of six floors over shops and garages, two low white houses between them, planters and street trees.
// Rows in the format of terrace.js; the sides away from the street keep the generated walls.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { evergreen } from './dressing.js';
import { text } from './lettering.js';
import { planTerrace, terrace } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; };
const WHITE = '#dcdbd6', SASH = '#eceae5', RED = '#8c2f33', OCHRE = '#c2a25e', six = u => Array(6).fill(u), five = u => Array(5).fill(u), four = u => Array(4).fill(u), three = u => Array(3).fill(u);
const T = {
  // West side, from south to north
  189605701: [910.3, -483.6, 5.3, '#d8ceb0', { g: 4.5, gc: '#d8ceb0', f: '#7d8c92', G: 'M.73:2.1#a3bcc4', p: [.5, '#8d8a7c'] }],
  189605693: [915.3, -494.1, 0, '#c9c8c4', { g: 3.8, gc: '#d6caa4', f: SASH, j: .9, G: 'G.19:4#6c97ae B.44:1.1 R.53:1.15#5f6466 B.62:1.1 d.85:1.4#6a5a40', k: [[.38, .97, '#b5b2a9', .6, '#a3a097']], p: [.9, '#767a76'], U: three('w5:1.35'), at: three([.1, .29, .5, .7, .9]), y: [[.22, .38, 0, 2, SASH, .25], [.62, .78, 0, 2, SASH, .25]] }],
  189605724: [921.1, -505.8, 0, '#cfcdc6', { g: 3.9, gc: '#cdc6b0', f: '#4a4d50', j: .9, G: 'd.09:1.1#77736a D.28:1#6a665c G.72:4#8297a3', k: [[0, .17, '#b0ada5', 0, '#b0ada5']], p: [.75, '#8f928f'], U: four('w3:1.5') }],
  189605729: [925.6, -515, 0, '#a3423b', { g: 3.9, gc: '#bdb9ae', f: SASH, j: .9, G: 'D.06:.8#2b2c2e F.27:2.2#b9c9b8 d.49:1.05#dcdbd6 G.69:1.9#dedcd6', k: [[.58, 1, '#cfc8b8', 0, '#cfc8b8']], U: four('w4:1.7'), at: four([.14, .38, .62, .86]), e: [[0, .03, 0, 3, '#e0dfda', 0, 1, 'paint', .05], [.97, 1, 0, 3, '#e0dfda', 0, 1, 'paint', .05], [0, 1, 0, 3, '#e0dfda', -.03, .05, 'paint', .06]] }],
  189605687: [930.2, -524.2, 0, '#dad3c0', { g: 3.9, gc: '#cfc7b0', f: SASH, G: 'd.13:1.35#7a6a4c G.43:2.5#8fa0a8', k: [[0, .26, '#a5a39c', 0, '#a5a39c'], [.68, .97, '#dcdad4', 0, '#dcdad4']], n: [[.76, .84, 1.35, 1.75, '#1e2022']], U: four('w3:1.25') }],
  189605708: [934.3, -532.7, 0, '#dedacb', { g: 3.9, gc: '#ddd3b4', f: SASH, G: 'd.62:1.15#8b9496', n: [[.55, .69, 2.55, 3.6, '#7e8f98']], p: [1, '#a9aba8'], U: four('w3:1.25') }],
  189605728: [941, -547.7, 15, WHITE, { g: 4, gc: '#c4bfb2', f: SASH, j: .9, G: 'S.07:2.4#4a6a8c D.15:1.2#55585a S.31:4.6#33373a D.49:1.1#8a6f45 O.76:5.6', k: [[.43, .565, '#d9bd79', 0, '#d9bd79']], n: [[.2, .42, 3, 3.8, '#dcdbd2']], U: Array(4).fill('w8:1.3'), y: [[.06, .24, 0, 3, SASH, .4], [.44, .62, 0, 3, SASH, .4], [.74, .92, 0, 3, SASH, .4]], e: [[0, 1, 0, 0, '#d0a85c', -.05, .03, 'paint', .02]] }],
  189605732: [947.4, -562.7, 0, '#d2d3d2', { g: 3.9, gc: '#c6c6a8', f: SASH, j: .9, G: 'R.17:2.3#dedcd4 D.46:1.2#24382c R.78:2.8#c4c6bf', n: [[.03, .31, 2.5, 3.2, '#e2e0d8'], [.6, .96, 2.75, 3.3, '#d9d9d4']], U: six('w3:1.5') }],
  189605719: [951.6, -572.8, 0, '#cfd0cf', { g: 3.9, gc: '#a99c90', f: SASH, j: .5, G: 'W.12:1.6 D.25:1#8a8078 R.45:2.8#1f4a38 D.62:1#dcdbd6 W.77:1.9 D.93:1.1#1d2a26', k: [[.56, 1, '#c9c8c4', 0, '#c9c8c4']], U: six('w4:1.6'), at: six([.14, .38, .62, .86]), e: [[.04, .96, 0, 5, RED, 0, .3, 'paint', .06], [.245, .275, 0, 5, '#d5d6d5', 0, 1, 'paint', .09], [.485, .515, 0, 5, '#d5d6d5', 0, 1, 'paint', .09], [.725, .755, 0, 5, '#d5d6d5', 0, 1, 'paint', .09]] }],
  189605694: [955.6, -582.6, 0, WHITE, { g: 3.9, gc: '#dfdeda', f: SASH, G: 'G.38:4.7#e6e5e0 D.86:1.2#20211f', U: six('w3:1.6') }],
  189605689: [958.3, -589.4, 0, '#bfc1c0', { g: 3.9, gc: '#a5a8a8', f: SASH, G: 'R.42:3.6#6d7072 D.87:1#3a3d3f', U: six('w2:1.7'), w: [[.04, .96, 2.7, '#26362f', 1.5]] }],
  189605733: [961, -596.3, 0, '#d8d0b6', { g: 3.9, gc: '#cfc6a6', f: '#6b5a48', G: 'D.15:1#8f8a80 R.55:3#24382f D.9:1#5a4a3c', U: six('w3:1.3') }],
  // East side, from south to north
  189605699: [917.1, -472.5, 0, '#c8c6ba', { g: 3.2, f: SASH, t: '#a89a80', G: 'W.15:1 D.4:1#6e675c W.64:1 W.88:1', U: ['w4:1.1'] }],
  189605698: [928.8, -499.3, 0, '#c3cdd6', { g: 3.2, f: SASH, G: 'D.13:1#4a4d50 W.45:.8 W.66:.8 D.88:1#6b6f70', U: ['w3:.85'], p: [.5, '#8d99a5'] }],
  189605712: [934, -509.5, 0, '#dad5c6', { g: 3.3, f: SASH, G: 'W.15:.8 W.38:.8 d.62:.95#dcdbd6 W.86:1', U: ['w4:.95', 'w4:.95'], p: [.45, '#b5b0a2'] }],
  189605697: [937.9, -517.8, 0, '#cf9f84', { g: 3.9, gc: '#8c6a56', f: SASH, j: .5, G: 'S.22:2.6#4a3128 D.5:1.1#4a3128 S.79:2.6#4a3128', U: Array(5).fill('wqw:1.3,3,1.3') }],
  189605741: [920, -480.6, 6.8, '#d9d4c4', { g: 3.3, f: SASH, t: '#bba777', G: 'W.2:1.1 D.5:1#8a8078 W.8:1.1', U: ['w3:1.1'] }],
  189605731: [924.5, -490.1, 9.3, '#cfc8ba', { g: 3.6, gc: '#c2b8a4', f: SASH, j: .9, G: 'G.2:3.2#6d6f70 D.45:1.1#4a4d50 R.72:3#8d8f90', U: ['www:1.2,2.6,1.2', 'www:1.2,2.6,1.2'], y: [[.34, .66, 0, 1, SASH, .25]] }],
  189605740: [942.2, -526.8, 0, '#d8b290', { g: 3.9, gc: '#b89a7c', f: SASH, j: .6, G: 'S.2:3.2#5a5d5f D.46:1.2#4a3a30 S.75:3.6#5a5d5f', U: six('wqqw:1.3,1.9,1.9,1.3') }],
  189605713: [946.7, -535.8, 0, '#dfddd6', { g: 3.5, f: SASH, t: OCHRE, G: 'W.17:1.1 W.46:1.1 D.82:1#c9b98a', U: ['w3:1.1', 'w3:1.1'], p: [.45, '#c9b98a'] }],
  189605705: [950.6, -544.2, 0, '#d3d2ca', { g: 3.5, f: SASH, G: 'W.18:1 W.5:1 D.9:1.1#2a2f2c', U: ['w3:1', 'w3:1'] }],
  189605736: [954.3, -552.7, 0, WHITE, { g: 3.9, gc: '#d0cfc9', f: SASH, j: 1, G: 'R.3:3.2#8d8f90 D.6:1#4a4d50 S.83:1.9#3c4348', n: [[.1, .5, 2.95, 3.5, '#5f8fb0']], U: five('w3:2.3'), at: five([.2, .5, .8]), e: [[.03, .97, 0, 4, '#c9c6bd', .33, .84, 'paint', .015]] }],
  189605720: [957.7, -561, 0, '#cbbf9f', { g: 3.9, gc: '#9d9484', f: SASH, j: .9, G: 'R.28:3.4#6d6f70 D.56:1#3a3d3f R.8:2.6#55585a', n: [[.06, .5, 3, 3.6, '#d3c9ae']], U: six('wqw:.1,2.4,1.3'), at: six([.05, .6, .88]), y: [[.05, .42, 0, 5, SASH, .3]] }],
  189605704: [961, -569.1, 0, '#d9d8d3', { g: 3.9, gc: '#8f8c84', f: SASH, G: 'R.2:2.4#77797a R.5:2.4#77797a D.74:1.1#3a3d3f R.91:1.3#55585a', n: [[.66, .98, 3, 3.6, '#5f8fb0']], U: Array(4).fill('w3:1.3') }],
  189605734: [964.6, -577.8, 18.4, '#c8842c', { g: 3.9, gc: '#4a4642', f: SASH, j: .8, G: 'S.15:2.4#2b2c2e D.34:1.1#2b2c2e S.56:2.4#2b2c2e F.86:2.4#d9c98a', U: five('wwwww:1,1.6,1,1.6,1') }]
};
// Street trees and planters along the east kerb, trees along the west pavement
const TREES = [[925.9, -503.6, 5, 4], [950.4, -551.1, 5.5, 4], [961.2, -574.9, 5.5, 4], [936.4, -521.9, 5.5, 4], [951.7, -566.9, 7, 0], [959.3, -585, 5.5, 4], [943.4, -548, 5, 4], [966.1, -600.9, 5.5, 4]], BEDS = [[925.9, -503.6], [949.1, -548.6], [960.1, -572.6], [934.9, -519.2], [970.7, -597.6]];
export function planHomeSantoNorte(W) {
  planTerrace(W, T); W.trees = W.trees.filter(t => !TREES.some(q => Math.hypot(q[0] - t[0], q[1] - t[1]) < 3)); W.trees.push(...TREES.map(([x, z, h, k]) => [x, z, h, k, 1.1, 1])); for (const [x, z] of BEDS) W.disc(x, z, 1);
}
export function homeSantoNorte(B, K, W, c) {
  terrace(B, K, W, c, T); const g = lin('#3b5a2c'), concrete = lin('#8a867c', .6);
  for (const [x, z] of BEDS) { const y = W.ground(x, z), f = new Frame(B, [x, y, z], [.383, 0, -.924], [-.924, 0, -.383]); for (const s of [-.75, .63]) f.box('plaster', -1.6, -.2, s, 1.6, .5, s + .12, concrete, ''); for (const u of [-1.6, 1.48]) f.box('plaster', u, -.2, -.75, u + .12, .5, .75, concrete, ''); for (const u of [-1, 0, 1]) evergreen(B, ...f.p(u, .3, 0), .62, .85, g); }
  // Low building with a row of panes under the eaves, a poster rack and rusted braces on the metal gate
  const o = Frame.wall(B, 909, -480.3, 911.7, -486.9, Math.min(W.ground(909, -480.3), W.ground(911.7, -486.9))), rust = lin('#a8763a', .3); o.box('iron', .5, 3.1, .02, 6.5, 4.1, .05, lin('#4b4f50'), ''); for (let i = 0; i < 7; i++) o.box('glass', .55 + i * .85, 3.15, .05, 1.34 + i * .85, 4.05, .06, lin('#7d8b91'), '');
  o.box('paint', 1.5, 1, .04, 2.7, 2.7, .08, lin('#d8d6d0'), ''); for (let u = 1.4; u < 2.8; u += .16) o.box('iron', u, .85, .03, u + .05, 2.85, .04, lin('#222426'), ''); for (const d of [-1, 1]) K.rod(o, [5.15 + d * .95, 2.3, .06], [5.15 + d * .08, .1, .06], .05, 'paint', 4, rust);
  // Upper half-windows with bars over the workshop door, dark mesh over the metal gate next to number 37, red disc of the bar
  const w3 = Frame.wall(B, 911.7, -486.9, 919, -501.4, Math.min(W.ground(911.7, -486.9), W.ground(919, -501.4))), w4 = Frame.wall(B, 928, -519.8, 932.4, -528.6, Math.min(W.ground(928, -519.8), W.ground(932.4, -528.6)));
  for (const u of [7.1, 9]) { w3.box('pane', u, 2.65, .01, u + 1.6, 3.5, .03, lin('#3a4044'), ''); for (let q = u; q < u + 1.65; q += .13) w3.box('iron', q, 2.6, .06, q + .02, 3.55, .08, lin('#222426'), ''); }
  w4.box('iron', 2.7, 2.6, .01, 8.3, 3.75, .05, lin('#2a2d2e'), '');
  // Barber-striped jambs of the two garages
  const jamb = (f, u0, u1, v1, col, n) => { for (let i = 0; i < n; i++) f.box('paint', u0, i * v1 / n, 0, u1, (i + 1) * v1 / n, .03, lin(i % 2 ? col : '#dedcd6'), 'b'); };
  const a = Frame.wall(B, 936.3, -536.9, 945.7, -558.6, W.ground(941, -547.7)); for (const [u, w] of [[13.5, 1.3], [20.9, .6]]) jamb(a, u, u + w, 3.3, '#7a2a30', 11); a.box('paint', 13.5, 3.3, 0, 21.5, 3.75, .04, lin('#7a2a30'), 'b'); for (let u = 13.8; u < 21.4; u += .8) a.box('paint', u, 3.3, .04, u + .4, 3.75, .06, lin('#dedcd6'), 'b'); text(K, a.shift(0, 0, .16), 'SUPERMERCADO', 5.2, 3.45, .26, { w: .02, r: .022, c: lin('#a8352c') }); text(K, a.shift(0, 0, .17), 'MENDEZ', 5.9, 3.06, .3, { w: .025, r: .026, c: lin('#2f5f46') });
  const b = Frame.wall(B, 954.1, -578.8, 957.1, -586.4, W.ground(955.6, -582.6)); jamb(b, .25, .7, 3, '#c8402c', 9);
  // Hanging signs of the guest house
  const p = Frame.wall(B, 957.1, -586.4, 959.5, -592.4, W.ground(958.3, -589.4)), G = lin('#1f4a42'), ink = lin('#e6e0cc'); K.rod(p, [5.6, 8.1, 0], [5.6, 8.1, 1.15], .025, 'iron', 5, lin('#222')); K.rod(p, [5.6, 5.3, 0], [5.6, 5.3, 1.15], .025, 'iron', 5, lin('#222'));
  for (const q of [new Frame(B, p.p(5.62, 0, .2), p.n, p.t.map(v => -v)), new Frame(B, p.p(5.6, 0, 1.15), p.n.map(v => -v), p.t)]) { q.box('paint', .22, 5.35, 0, .72, 8.05, .04, G, 'b'); q.box('paint', -.1, 4.3, 0, 1.05, 5.2, .04, G, 'b'); [...'PENSION'].forEach((l, i) => text(K, q.shift(0, 0, .06), l, .36, 7.68 - i * .36, .24, { w: .012, r: .018, c: ink })); text(K, q.shift(0, 0, .06), 'OROÑA', .08, 4.62, .2, { w: .012, r: .017, c: ink }); }
}
