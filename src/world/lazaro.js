// Rúa de San Lázaro and Rúa da Ponte de San Lázaro, on the Camino, from panoramas of August 2026 (Mapillary). Format in terrace.js.
import { Frame } from '../engine/geometry.js';
import { H, on } from './chapels.js';
import { random, wall } from './houses.js';
import { planTerrace, terrace } from './terrace.js';
const GREY = '#a9aaa8', PLASTER = '#bdb3a4';
const T = {
  // South side of San Lázaro, from the stone house by the traffic lights to no. 10
  1270407762: [2160.7, -666.5, 5.6, '#8f8272', { g: 2.8, G: 'W.22:1.3 D.5#5b4a3c W.8:1.1', m: 'rubble', U: ['w3:1.1'], t: 's' }],
  1177326827: [2150.4, -667.6, 5.4, '#c3a294', { g: 2.75, G: 'M.2:1.9#24382f D.62:1#24382f W.86:.9', U: ['w3:1.05'], at: [[.2, .6, .87]], t: 's' }],
  1270407760: [2140.2, -667.6, 5.6, '#b98873', { g: 2.75, G: 'D.13:1#1f2526 B.42:1.1 B.65:1.1 D.88:1#1f2526', U: ['r3:1'], at: [[.18, .55, .86]], t: 's', p: [.2, '#8f7a6c'], a: [[.72, .78, 1.3, 2, '#b9ab62']] }],
  1177326825: [2129.6, -668.7, 5.5, '#dfe0e2', { g: 2.8, G: 'W.2 D.5:1.1#e6e6e4 W.8', U: ['w3:1'], t: GREY, p: [.35, GREY], a: [[0, 1, 2.72, 2.9, GREY]] }],
  1177326830: [2097, -649.5, 3.4, '#c9955f', { g: 3.3, G: 'O.3:2 D.62#7a3b2a W.85', t: 's' }],
  1177326831: [2091, -654, 5.6, '#cfcdc4', { g: 2.8, G: 'D.25#5a4336 W.7', U: ['w2'], t: GREY }],
  1270407754: [2084.5, -659.5, 5.8, '#b3b1a8', { g: 2.8, G: 'G.3:2.6#dcdcd6 d.62:1.1 W.86:.9', U: ['w2:.85'], at: [[.25, .75]] }],
  1270407750: [2078.3, -665.3, 6.1, '#c6bfac', { g: 2.9, G: 'W.18:.95 d.5:1.05 W.82:.95', U: ['w3:.95'], t: 's', f: '#d9d6cc' }],
  1270407749: [2072.7, -669.9, 6.8, PLASTER, { g: 3.1, G: 'D.18:.95#1f4034 G.63:2.8#1c2f28', U: ['r2:.95'], at: [[.2, .62]], f: '#1f4034', p: [.9, '#a39a8c'] }],
  1270407748: [2067.4, -673.7, 7, PLASTER, { g: 3.1, G: 'D.2:1.1#e4e3de W.56:1.1 W.85:.9', U: ['r3:1.1'], p: [.9, '#a39a8c'], a: [[.1, .93, 2.55, 3.1, '#8d867c']] }],
  1177326836: [2061.4, -677.8, 5.1, '#a99c8b', { g: 2.8, G: 'D.12#6b3f2a D.62#3a2c24 W.85:.8', U: ['w2:.9'], f: '#6b3f2a', a: [[.02, .98, 2.5, 2.85, '#222426'], [0, 1, 4.85, 5.1, '#8b5047']] }],
  1270407740: [2048.4, -680.7, 9.4, '#b58b58', { g: 3.3, G: 'S.13:2.2#2b2522 D.33:1.1#8e9290 O.6:1.3 O.74:1.1 D.9:1.1#2b2522', gc: '#6d4634', U: ['w4:1.05', 'w4:1.05'], at: [[.12, .32, .68, .88], [.12, .32, .68, .88]], t: '#7a4b38', a: [[.02, .4, 2.75, 3.25, '#26282b']] }],
  1177326839: [2039.5, -682.8, 2.9, '#dfdfdb', { g: 2.9, G: 'D.24:1#dcdcd8 W.72:1.15', t: 's', p: [.3, GREY] }],
  1177326840: [[2033.4, -684.3, 9.2, '#dfe0e0', { g: 3.4, G: 'S.25:1.4 S.72:1.7', gm: 'slabs', gc: '#6f7274', U: ['w1:1.3', 'r1:1.3'], at: [[.6], [.6]], f: '#33383a' }], [2029, -679.3, 9.2, '#dfe0e0', { g: 3.4, G: 'D.25:1.1#6f7274 D.6:1.1#6f7274', gm: 'slabs', gc: '#6f7274', U: ['r3:.8', 'w3:.7'], f: '#8fb3b5' }]],
  420895813: [[2023.3, -690.6, 5.9, '#a39c98', { g: 2.9, G: 'd.25:1.1#7a6a4e d.76:1.1#7a6a4e', U: ['r2:1.1'], at: [[.25, .76]], t: '#7d6f5d', f: '#9a9183', p: [.35, '#77706a'], a: [[0, 1, 2.75, 2.95, '#8b7674']] }], [2026.7, -685.5, 5.9, '#b9b5ad', { g: 2.9 }]],
  // North side by the chapel
  1270424718: [2093.9, -689.4, 6.2, '#dcdcd6', { g: 2.9, G: 'G.24:2.5 G.62:2.5 D.9:.8#c9c8c2', U: ['w2:1.15'], t: 's' }],
  1270424720: [2100.9, -687.8, 6, '#cfa592', { g: 2.8, G: 'G.25:2.2 O.72:2.6', U: ['w1:1.1'], at: [[.55]], f: '#e4e2dc', a: [[.45, .98, 2.05, 2.7, '#1d5a40'], [0, 1, 2.7, 2.95, '#b8573a']] }],
  1270424721: [2108, -685.6, 6.2, '#d6bd85', { g: 3.2, G: 'A.3:2.9 W.8:1.2', U: ['w2:1.5'], at: [[.27, .76]], p: [.6, '#9a907f', 'ashlar'], a: [[0, 1, 3.1, 3.2, '#8f7f62'], [0, .025, 0, 6.2, '#9a907f', 'ashlar'], [.975, 1, 0, 6.2, '#9a907f', 'ashlar']] }],
  1177231348: [2116.4, -686.7, 5.9, '#dfdfdc', { g: 2.8, G: 'W.15:.8 D.4:.95#dededb d.82:1.3', U: ['w3:1'], f: '#6d7274', t: GREY, p: [.35, GREY], a: [[0, 1, 2.72, 2.85, GREY]] }],
};
const P = {
  // Ponte de San Lázaro: house with a glazed terrace, shingled house, the long house with the arched gate
  1112792379: [[2905.6, -666.3, 5.6, '#dddeda', { g: 3, G: 'B.2:1.1 D.5:1#3a3f40 B.8:1.2', U: ['0'], t: 's', y: [[0, 1, 0, 0, '#a9c4bb', .3]] }], [2910.4, -675.4, 5.6, '#dddeda', { g: 3, G: 'W.7:.8', U: ['w1:.9'], at: [[.75]] }]],
  1112792382: [[2963.9, -667.8, 5.7, '#a8693f', { g: 2.9, G: 'D.12:.95#3a3f40 B.42:1.15 B.82:1.15', gc: '#b4b3ad', U: ['w2:1.35'], at: [[.32, .74]], t: 's', a: [[0, 1, 2.85, 2.95, '#8f5a38']] }], [2959.3, -674, 5.7, '#c4594a', { g: 2.9, G: 'G.45:2.3#e2e1dc', U: ['w3:1.3'], t: '#d8d2c8' }]],
  1112792381: [2981, -668.6, 3.9, '#dedcd4', { g: 3.9, G: 'W.1:1 W.31:1 W.78:1 W.93:1', t: 's', p: [.5, '#a89a84', 'ashlar'] }],
};
const CHAPEL = [[2114.07, -670.13], [2091.58, -673.8]];
export function planRowLazaro(W) {
  planTerrace(W, T); planTerrace(W, P);
  for (const b of W.buildings) { if (b.id === 1234993356) b.done = 1; if (b.id === 158258820) { const s = b.skip, t = on(CHAPEL); b.skip = (...a) => t(...a) || !!s?.(...a); } }
}
export function rowLazaro(B, K, W, c) { terrace(B, K, W, c, T); chapel(B, K, W, c); }
export function rowPonte(B, K, W, c) { terrace(B, K, W, c, P); gate(B, K, W, c); }
// Street wall of the chapel of San Lázaro: four round-headed windows between three buttresses, a side door with its name plate, a notice board, and the lower sacristy at the east end.
function chapel(B, K, W, c) {
  const y = Math.min(...CHAPEL.map(p => W.ground(...p))), top = W.buildings.find(b => b.id === 158258820), f = Frame.wall(B, ...CHAPEL[0], ...CHAPEL[1], y), L = f.length, X = d => L - d, R = random(158), E = top.y + top.h - y, GREEN = [.012, .03, .02, 0], TIN = [.03, .032, .035, 0];
  const lights = [2.2, 6.6, 11.2, 15.8].map(d => ({ ...H(X(d), E - 2.3, .8, 1.7), arch: .4 })), doors = [{ ...H(X(6.6), .05, 1.35, 2.35), arch: .2 }, { ...H(X(19.6), .05, 1.1, 2.25), arch: .18 }], grille = { ...H(X(21.6), 2.55, .75, 1.3), arch: .37 };
  wall(f, 'ashlar', 0, L, -1, E, [...lights, ...doors, grille], c, { depth: .4 });
  for (const h of [...lights, grille]) { f.rect('glass', h.u, h.v, h.u + h.w, h.v + h.h, -.3, [1, 1, 1, R()]); for (const q of [.33, .66]) f.box('iron', h.u + h.w * q - .012, h.v, -.29, h.u + h.w * q + .012, h.v + h.h, -.26, TIN, ''); for (let v = h.v + .3; v < h.v + h.h; v += .32) f.box('iron', h.u, v, -.29, h.u + h.w, v + .022, -.26, TIN, ''); f.box('trim', h.u - .14, h.v - .2, 0, h.u + h.w + .14, h.v, .1, c, ''); }
  for (const h of doors) { f.rect('paint', h.u, h.v, h.u + h.w, h.v + h.h, -.3, GREEN); for (let u = h.u + .16; u < h.u + h.w - .05; u += .17) f.box('paint', u, h.v, -.3, u + .012, h.v + h.h - .05, -.285, TIN, ''); }
  f.box('fine', X(6.6) - .55, 2.52, 0, X(6.6) + .55, 2.76, .05, [.62, .58, .5, 0], '');
  for (const d of [4.4, 8.9, 13.5]) { f.box('ashlar', X(d) - .42, -1, 0, X(d) + .42, 1.1, .62, c, ''); f.box('ashlar', X(d) - .4, 1.1, 0, X(d) + .4, E - 1.15, .42, c, ''); const q = (u, v, w) => f.p(X(d) + u, v, w); B.quad('trim', q(-.4, E - 1.15, .42), q(.4, E - 1.15, .42), q(.4, E - .8, 0), q(-.4, E - .8, 0), 0, 0, .8, .5, c, f.n); }
  for (let u = .5; u < L; u += 1.5) f.box('trim', u, E - .28, 0, u + .2, E - .08, .22, c, ''); f.box('iron', X(18) - .04, 0, .02, X(18) + .04, E - .1, .1, TIN, '');
  for (const s of [-.5, .5]) f.box('wood', X(2.4) + s - .04, 0, .5, X(2.4) + s + .04, 2, .58, [.12, .07, .04, 0], ''); f.box('wood', X(2.4) - .5, 1.15, .5, X(2.4) + .5, 2, .56, [.12, .07, .04, 0], ''); f.box('paint', X(2.4) - .4, 1.22, .55, X(2.4) + .4, 1.92, .575, [.6, .56, .42, 0], '');
}
// Granite gate of the long house: arch between pilasters, cornice and a block with a carved shield above the eave.
function gate(B, K, W, c) {
  const a = [2972.3, -668.4], b = [2989.6, -668.8], y = Math.min(W.ground(...a), W.ground(...b)), f = Frame.wall(B, ...a, ...b, y), u = f.length * .55; K.c = c;
  for (const s of [-1, 1]) { f.box('ashlar', u + s * 1.25 - .32, 0, 0, u + s * 1.25 + .32, 4.1, .28, c, ''); f.box('trim', u + s * 1.25 - .4, 3.85, 0, u + s * 1.25 + .4, 4.1, .36, c, ''); }
  wall(f.shift(0, 0, .2), 'ashlar', u - .93, u + .93, 0, 4.1, [{ u: u - .85, v: .02, w: 1.7, h: 3.45, arch: .85 }], c, { depth: .18 }); f.box('iron', u - .93, .05, .02, u + .93, 3.2, .04, [.03, .035, .04, 0], ''); for (let x = -.85; x < .9; x += .17) f.box('iron', u + x - .012, .1, .04, u + x + .012, 2.5 + Math.sqrt(Math.max(0, .85 - x * x)) * .75, .08, [.3, .31, .3, 0], '');
  f.box('trim', u - 1.85, 4.1, -.2, u + 1.85, 4.3, .5, c, ''); f.box('trim', u - 1.65, 4.3, -.15, u + 1.65, 4.42, .4, c, ''); f.box('ashlar', u - .62, 4.42, -.35, u + .62, 5.75, .3, c, ''); f.box('trim', u - .72, 5.75, -.42, u + .72, 5.87, .38, c, ''); K.relief(f, u - .4, 4.6, u + .4, 5.6, .3, 5);
}
