// Rúa da Caldeirería, its lower end between Rúa de Tras Salomé and Rúa do Cardeal Payá, from a walk through the street in July 2024 on Mapillary, and its upper end
// at the fork with Rúa do Castro and the corner of Praza da Universidade, from street pictures of 2015 and 2017: shops, doors, gates and signs one by one. Rows as in groundfloor.js.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { drawGroundFloors, groundFloors } from './groundfloor.js';
import { text } from './lettering.js';
import { sign } from './ruaraina.js';
import { planTerrace, rowsOf } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; };
const STONE = '#94866f', DARK = '#1b1d1e', GREEN = '#1a3a2b', WHITE = '#e4e3dd', BLUE = '#26415c', BROWN = '#3a2a20', LIME = '#deddd6', OLIVE = '#a89f74';
const ROWS = [
  // West side: the white house with three shops, the granite house of no. 60, the bank
  [192521889, 208.9, 249.9, 16.5, 3.35, `M.22:1.6${DARK} S.53:1.7${DARK} R.83:1.5#23364f`, { m: 'p', p: LIME, l: LIME, base: [.75, OLIVE, 'rubble'], U: ['r3:1.2', 'b3:1.1'], at: [[.22, .53, .83], [.22, .53, .83]], a: [[0, 1, 3.3, 3.5, OLIVE, 'plaster']] }],
  [193142233, 203.7, 259.8, 5.9, 3.3, `d.34:2${WHITE} d.83:.95${WHITE}`, { m: 's', U: ['w2:1.05', 'w2:1', '0'], at: [[.34, .82], [.34, .82], []], y: [[.02, .98, 2, 2, '#e9e8e3', .6]] }],
  [193316495, 215.8, 232.5, 13.2, 4.3, `S.17:1.5${WHITE} S.39:1.5${WHITE} S.61:1.5${WHITE} S.83:1.5${WHITE}`, { h: 14.4, U: ['b4:1.15', 'b4:1.15'], at: [[.17, .39, .61, .83], [.17, .39, .61, .83]], base: [1, STONE, 'ashlar'] }],
  // East side: no. 47 with its poster case, Blu Café and the hotel, no. 51, La Princesa
  [1234175489, 214.4, 245.8, 4.3, 3.2, `D.2:1.05${GREEN} S.68:1.5#23352c`, { m: 's' }],
  [1234175490, 211.4, 251.8, 9.2, 3.2, `S.11:1.6#8a4a35 D.28:.95#8a7250 M.45:1.4${DARK} D.76:1.25${GREEN}`, { m: 's' }],
  [539870335, 207.5, 259.2, 4.4, 3.2, `S.46:1.9${DARK}`, { m: 's', U: ['w1:1.2', 'w2:1', 'w2:1'], at: [[.46], [.25, .75], [.25, .75]] }],
  [1234175492, 205.5, 263.1, 4.3, 3.2, `S.25:1.45${WHITE} F.8:1.3${DARK}`, { m: 's', U: ['w2:1', 'w2:1', 'w2:1'] }],
  // The fork with Rúa do Castro
  [193310676, 276.7, 102.8, 6, 3.7, `S.3:1.6${DARK} D.78:1.25${WHITE}`], [193310683, 278.2, 107.3, 3.5, 3.5, `S.5:2${DARK}`],
  [193142231, 267.3, 108.2, 5.8, 3.2, 'L.66:1.15#22382f', { U: ['w2:1', 'w2:1', 'w2:1'] }], [193142231, 271.2, 105.9, 7.2, 3.2, `S.2:1.2${BROWN} D.52:1.1${BROWN} S.83:1.2${BROWN}`, { U: ['b3:1', 'b3:1', 'w3:1'], at: [[.2, .52, .83], [.2, .52, .83], [.2, .52, .83]], B: [0] }],
  [193316566, 265.6, 104.3, 5.4, 3.6, `D.17:.9${DARK} S.55:1.5#1c4a33`],
  // Praza da Universidade: the corner house with Café-Bar Cañahueca and its neighbours
  [539829991, 253.3, 175.8, 7.4, 3.2, `S.3:1.5${GREEN} D.72:1.1${GREEN}`, { h: 7, p: LIME, l: LIME, f: '#23282a', base: [.5, '#8f9499', 'plaster'], U: ['r2:1.1'], at: [[.3, .72]], B: [0], a: [[0, .14, 0, 7, STONE, 'ashlar'], [.86, 1, 0, 7, STONE, 'ashlar']] }],
  [539829991, 256.2, 180.2, 6.7, 3.2, `L.33:1.1${DARK} D.77:1.15${GREEN}`, { p: LIME, l: LIME, f: '#23282a', base: [.5, '#8f9499', 'plaster'], U: ['bw:1.1'], at: [[.35, .75]], a: [[.9, 1, 0, 7, STONE, 'ashlar']] }],
  [539829992, 255, 185.8, 4.7, 3.2, `B.24:.75${DARK} D.74:1${BLUE}`, { m: 'p', p: LIME, l: LIME }], [539829990, 253.8, 191.4, 6.7, 3.3, `L.14:1${BROWN} L.38:1${BROWN} D.62:1${BROWN} L.86:1${BROWN}`],
];
const F = groundFloors(ROWS, STONE);
export const planCaldeireriaBaixa = W => planTerrace(W, F.T);
export function caldeireriaBaixa(B, K, W, c) {
  drawGroundFloors(B, K, W, c, F);
  const at = (id, i = 0) => { const { e } = rowsOf(W.buildings.find(b => b.id === id), F.T)[i], f = Frame.wall(B, ...e[0], ...e[1], Math.min(W.ground(...e[0]), W.ground(...e[1]))); return [f, u => { const p = f.p(u, 0, .5); return W.ground(p[0], p[2]) - f.o[1]; }]; };
  const plate = (f, u0, v0, u1, v1, col, words, ink) => { f.box('paint', u0, v0, 0, u1, v1, .07, lin(col), ''); for (const [s, u, v, h] of words) text(K, f, s, u, v, h, { c: lin(ink), w: .08, r: h * .07 }); };
  { const [f, g] = at(1234175490), L = f.length; sign(K, f, L * .2, g(L * .2) + 3.3, .8, 1, '#2690a5', [['BLU', .2, .5, .24], ['CAFE', .42, .24, .11]], WHITE); sign(K, f, L * .76, g(L * .76) + 3.3, .9, .5, DARK, [['HOTEL', .1, .32, .2]], WHITE); plate(f, L * .36 - .35, g(L * .36) + 1.6, L * .36 + .35, g(L * .36) + 2.3, WHITE, [['BLU', L * .36 - .25, g(L * .36) + 1.95, .2]], '#3aa59a');
    f.box('paint', L * .12 - .78, g(0) + .5, -.1, L * .12 + .78, g(0) + 2.6, -.06, lin('#c9b89c'), ''); for (let i = 0, u = L * .12 - .78; u < L * .12 + .74; i++) { const w = .03 + .05 * Math.abs(Math.sin(i * 7.3)); f.box('paint', u, g(0) + .5, -.06, Math.min(u + w, L * .12 + .78), g(0) + 2.6, -.055, lin(['#a3402c', '#d9cdb4', '#8a8a4a', '#b8653a', '#6e2e26'][i % 5]), ''); u += w; } }
  { const [f, g] = at(1234175489), L = f.length, m = L * .68; for (let i = 0; i < 15; i++) { const u = m - .66 + (i % 5) * .26, v = g(m) + .62 + Math.floor(i / 5) * .6; f.box('paint', u, v, -.1, u + .24, v + .36 + .18 * Math.abs(Math.sin(i * 3.1)), -.07, lin(['#3f8fae', '#d8cf5a', '#b8453a', '#d9d6cc', '#5a3f7a', '#3a7a5a', '#d08a3a'][i % 7]), ''); } text(K, f, '47', L * .2 - .1, g(0) + 2.75, .16, { c: lin('#2a2a2a'), w: .012 }); }
  { const [f, g] = at(1234175492), L = f.length; sign(K, f, L * .6, g(L * .6) + 3.4, 1.3, .32, '#7fa3a8', [['LA PRINCESA', .08, .3, .14]], '#22343a'); text(K, f, '51', -2.4, g(0) + 2.85, .15, { c: lin('#2a2a2a'), w: .012 }); K.rod(f, [.06, 0, .1], [.06, 11, .1], .05, 'iron', 7, lin('#77797a')); }
  { const [f, g] = at(193142233), L = f.length; plate(f, L * .34 - 1, g(L * .34) + 2.72, L * .34 + 1, g(L * .34) + 3.2, WHITE, [['VERBELICIOUS', L * .34 - .92, g(L * .34) + 2.92, .2]], '#1f5240'); text(K, f, '60', L * .83 - .1, g(L) + 2.75, .14, { c: lin('#2a2a2a'), w: .012 }); }
  { const [f, g] = at(193310676), L = f.length; plate(f, L * .3 - .8, g(L * .3) + 2.75, L * .3 + .8, g(L * .3) + 3.3, '#2a86ae', [['DROGUERIA', L * .3 - .7, g(L * .3) + 3.1, .1], ['5 RUAS', L * .3 - .2, g(L * .3) + 2.82, .2]], WHITE); }
  { const [f, g] = at(539829991), L = f.length, u = L * .72, v = g(u) + 3, q = at(539829991, 1); for (const [h, m, y] of [[f, u, v], [q[0], q[0].length * .77, q[1](q[0].length * .77) + 2.95]]) { B.quad('paint', h.p(m - .85, y - .35, .85), h.p(m + .85, y - .35, .85), h.p(m + .85, y, .03), h.p(m - .85, y, .03), 0, 0, 1.7, .9, lin('#d9d6ca')); B.quad('paint', h.p(m + .85, y - .36, .85), h.p(m - .85, y - .36, .85), h.p(m - .85, y - .01, .03), h.p(m + .85, y - .01, .03), 0, 0, 1.7, .9, lin('#b9b6aa')); h.box('paint', m - .85, y - .62, .84, m + .85, y - .34, .86, lin('#d9d6ca'), ''); text(K, h, 'CAÑAHUECA', m - .68, y - .55, .15, { c: lin('#2a2c2e'), w: .87 }); } }
  // Painted metal gate across the lane beside no. 51
  { const a = [209.45, 256.2], b = [208.5, 257.55], y = Math.min(W.ground(...a), W.ground(...b)), f = Frame.wall(B, ...a, ...b, y); f.box('paint', 0, -.3, -.1, f.length, 2.9, -.04, lin('#5c6164'), ''); for (let u = .1; u < f.length; u += .12) f.box('paint', u, .05, -.04, u + .05, 2.85, -.02, lin('#4b5053'), ''); f.box('iron', f.length / 2 - .02, 0, -.04, f.length / 2 + .02, 2.9, 0, lin(DARK), ''); W.disc((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, .7); }
  // Rounded corner pier of the bank
  { const [f] = at(193316495); f.lathe('ashlar', [[.95, -1], [.95, 1], [.86, 1.1], [.86, 4.1], [1, 4.25], [1, 4.45], [.86, 4.5], [.86, 13.9], [1, 14.1], [1, 14.4], [0, 14.4]], .35, 0, -.45, 18, c); }
}
