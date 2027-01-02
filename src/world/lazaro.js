// Rúa de San Lázaro and Rúa da Ponte de San Lázaro, on the Camino, from panoramas of August 2026 (Mapillary). Format in terrace.js.
import { Frame } from '../engine/geometry.js';
import { H, on } from './chapels.js';
import { random, wall } from './houses.js';
import { evergreen } from './dressing.js';
import { text } from './lettering.js';
import { planTerrace, terrace } from './terrace.js';
const GREY = '#a9aaa8', PLASTER = '#bdb3a4';
const T = {
  // South side of San Lázaro, from the stone house by the traffic lights to no. 10
  1270407762: [2160.7, -666.5, 5.6, '#8f8272', { g: 2.8, G: 'W.22:1.3 D.5#5b4a3c W.8:1.1', m: 'rubble', U: ['w3:1.1'], t: 's' }],
  // Three two-storey houses under one eave: beige frames, rubble stone, grey frames
  1177326820: [2003.7, -696.1, 6.6, '#e0dfe2', { g: 3, G: 'W.36:1.1 D.8:1.15#5a3a28', U: ['w2:1'], at: [[.33, .78]], t: '#c2bda6', f: '#4f2c24', p: [1, '#c2bda6'], a: [[0, 1, 2.75, 3, '#c2bda6'], [0, 1, 6.2, 6.6, '#cfcab6'], [.9, 1, 0, 6.6, '#c2bda6']] }],
  1177326819: [2009.6, -694.5, 6.6, '#98979a', { m: 'rubble', g: 3, G: 'D.2:1.05#3f2620 W.62:1.05', U: ['w2:.95'], at: [[.17, .62]], t: '#cfcac4', f: '#4f2c24', p: [1, '#cbc5c0'], a: [[0, 1, 2.75, 3, '#cfcac4'], [0, 1, 6.15, 6.6, '#cfcac4'], [0, .05, 0, 6.6, '#cfcac4'], [.95, 1, 0, 6.6, '#cfcac4']] }],
  1177326818: [2015.65, -692.85, 6.6, '#dadde0', { g: 3, G: 'W.33:1.1 D.78:1.1#c9ccd2', U: ['w2:1'], at: [[.3, .76]], t: '#9aa1aa', f: '#e4e5e6', p: [1, '#a3aab3'], a: [[0, 1, 2.75, 3, '#9aa1aa'], [0, 1, 6.2, 6.6, '#b4b9bf']] }],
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
  420895813: [[2023.3, -690.6, 5.9, '#b9b6ad', { g: 2.9, G: 'd.25:1.1#7a6a4e d.76:1.1#7a6a4e', U: ['r2:1.1'], at: [[.25, .76]], t: '#7d6f5d', f: '#9a9183', p: [.35, '#77706a'], a: [[0, 1, 2.75, 2.95, '#8b7674']] }], [2026.7, -685.5, 5.9, '#b9b5ad', { g: 2.9 }]],
  // North side by the chapel
  1270424720: [2100.9, -687.8, 2.95, '#d5d1c8', { g: 2.9, G: 'D.14:1.1#e4e2dc D.4:.95#e4e2dc O.72:1.9', w: [[.54, .95, 2.05, '#12402c', .8]] }],
  // Upper floors that stand back behind the street fronts
  1270424723: [2101.5, -690, 5.9, '#b58f80', { g: 3.2, G: '', U: ['w3:1.1'], at: [[.2, .54, .88]], f: '#e4e2dc', a: [[0, 1, 5.7, 5.9, '#8f5f4e']] }],
  1270424719: [2094.35, -691.85, 8.4, '#dcdad3', { g: 6, G: '', U: ['w2:1.3'], at: [[.28, .76]], t: '#b9ab8c', a: [[0, 1, 8.2, 8.4, '#b98f7a']] }],
  1270424722: [2108.85, -687.9, 8.7, '#d6bd85', { g: 6.2, G: '', U: ['w2:1.3'], at: [[.35, .8]] }],
  // From the three-storey house to the house in the corner beside the garden wall
  1177231347: [2124.1, -685.25, 9.2, '#d9d5cc', { g: 3, G: 'd.12:1#e6e5e0 R.43:2.7#4a4d4e R.84:1.5#4a4d4e', U: ['w3:1.25', 'w3:1.25'], at: [[.18, .52, .86], [.18, .52, .86]], t: '#a97f6b', p: [.5, '#b48c78'], a: [[0, 1, 2.85, 3, '#a97f6b'], [0, 1, 8.75, 9.2, '#a97f6b'], [.985, 1, 0, 9.2, '#a97f6b']] }],
  1177231345: [2131.65, -684, 5.8, '#c9c6bc', { g: 2.9, G: 'W.28:1#3d5a4a D.7:1.6#6b5a45', U: ['b2:1'], at: [[.3, .72]], f: '#3d5a4a', t: 's', p: [.6, '#9a907f', 'ashlar'] }],
  1270424724: [[2144.45, -684.7, 5.9, '#d9d6ce', { clean: 1, g: 2.85, G: '', U: [], a: [[0, .06, 0, 5.9, '#8d8370', 'ashlar'], ...[.6, 1.5, 2.6, 3.7, 4.7].map((v, i) => [0, i % 2 ? .15 : .2, v, v + .38, '#8d8370', 'ashlar'])] }]],
  1117491686: [2148.35, -689.5, 5.2, '#dddcd7', { g: 2.7, G: 'd.18:1.1#b9bab6 d.54:1.1#b9bab6 W.86:.95', U: ['w2:.8'], at: [[.54, .86]], t: '#d8d6cf', a: [[.455, .625, 2.62, 3.45, '#a39a8c', 'ashlar'], [.785, .935, 2.75, 3.45, '#a39a8c', 'ashlar']] }],
  // South side beyond the garden: green joinery on granite, A Casa da Viña, the three-storey house, the hairdresser's, the grey house behind the hedge
  1177326860: [[2192.15, -656.2, 5.4, '#dddbd5', { g: 2.8, G: '', U: [] }], [2195.65, -660.6, 5.4, '#8f8272', { m: 'ashlar', g: 2.8, G: 'D.28:1#24382f W.74:1', U: ['w2:.95'], at: [[.34, .76]], f: '#1f3a2e', t: 's' }]],
  1177326865: [2203.15, -659.6, 5.2, '#b3aa9e', { g: 2.7, G: 'D.38:1.05#6b4a30 W.57:1.1 W.745:1.1', U: ['w2:.95'], at: [[.385, .745]], f: '#1f2a26', t: 's', p: [.3, '#77706a', 'rubble'], a: [[.31, .46, 2.42, 3.2, '#8f8272', 'ashlar'], [.675, .815, 2.42, 3.2, '#8f8272', 'ashlar']] }],
  1177326862: [[2211.8, -658.5, 8.9, '#cfccc5', { g: 3, G: 'D.27:1.1#dcdcd8 W.6:1.2 W.87:1', U: ['w3:1.15', 'w3:1.15'], at: [[.24, .58, .86], [.24, .58, .86]], t: 's', p: [.75, '#6f6a62', 'ashlar'], a: [[0, .06, 0, 8.9, '#8f8779', 'ashlar'], [.97, 1, 0, 8.9, '#8f8779', 'ashlar']] }], [2215.1, -654.1, 8.9, '#a3a085', { g: 3, G: '', U: [] }]],
  1177326863: [2219.7, -657.45, 5.7, '#d5d3cc', { g: 2.9, G: 'd.24:1.05 W.54:1.1 W.8:1.1', U: ['w3:1'], at: [[.2, .5, .78]], t: '#c9c4b2', p: [.6, '#cdc6ae'] }],
  1249569524: [2248.2, -644.15, 6.1, '#aca298', { g: 3, G: 'G.45:3#dfded9', U: ['w2:1.3'], at: [[.35, .5]] }],
  1270424721: [[2112.1, -685.4, 0, '#d9cba6', { g: 2.9, G: '', U: [], p: [.75, '#8b857b', 'ashlar'], a: [[.1, .55, .8, 2.2, '#dde0c8'], [.55, .78, .8, 1.5, '#dde0c8'], [0, .1, 0, 6.2, '#8a8888', 'ashlar']] }], [2108, -685.6, 6.2, '#dccfaf', { t: '#929090', f: '#e6e5e0', g: 3.2, G: 'A.24:1.6 W.68:1.15', U: ['w2:1.5'], at: [[.27, .76]], p: [.6, '#9a907f', 'ashlar'], a: [[0, 1, 3.1, 3.2, '#8f7f62'], [0, .025, 0, 6.2, '#9a907f', 'ashlar'], [.975, 1, 0, 6.2, '#8a8888', 'ashlar']] }]],
  1177231348: [2116.4, -686.7, 5.9, '#e6e6e3', { clean: 1, g: 2.8, G: 'W.15:.8 D.4:.95#dededb d.82:1.3', U: ['w3:1'], f: '#dcdcd8', t: '#9da3b0', p: [.35, '#9da3b0'], a: [[0, 1, 2.72, 2.85, '#9da3b0'], [0, 1, 5.6, 5.9, '#9da3b0']] }],
};
const P = {
  // Low houses behind the terrace of O Tangueiro
  1234993358: [[3025.8, -644.5, 4.6, '#cfc8b4', { g: 4.2, G: 'D.3:1#4a3428 W.72:1', t: 's' }], [3028.05, -640.3, 4.6, '#cfc8b4', { g: 4.2, G: 'W.5:.9' }]],
  1234993359: [[3032.8, -644.7, 3.4, '#d8d5cb', { g: 3.2, G: 'D.3:1#6b5a45 W.75:1' }], [3042.55, -644.1, 3.2, '#dddcd6', { g: 3, G: 'D.25:.9#c9c7bf W.7:1.1' }], [3045.55, -640.65, 3.2, '#dddcd6', { g: 3, G: '' }]],
  878857327: [[3014.15, -655, 6, '#d6cba8', { g: 3.4, G: 'B.225:1.8#6e332a D.335:.85#dfe0dc D.53:1#2a1d1a D.67:1#2a1d1a W.795:2', U: ['w5:.95'], at: [[.1, .205, .515, .66, .81]], f: '#5e2f26', t: '#6e332a', w: [[.16, .29, 2.25, '#5a1d22', .5], [.63, .87, 2.25, '#5a1d22', .5]], a: [[.63, .7, 2.3, 4, '#8a3a33']] }], [3022.85, -650.1, 6, '#d6cba8', { g: 3.4, G: 'D.47:1#2a1d1a', U: ['w2:.75'], at: [[.07, .43]], f: '#2f2522', w: [[.41, .53, 2.1, '#5a1d22', .7]], n: [[.72, .77, 1.9, 2.3, '#8a2f33']] }]],
  // Ponte de San Lázaro: house with a glazed terrace, shingled house, the long house with the arched gate
  1112792379: [[2901.1, -675.4, 5.6, '#dddeda', { g: 3, G: '', U: ['w1:1.3'], at: [[.3]], clean: 1 }], [2905.6, -666.3, 5.6, '#dddeda', { g: 3, G: 'B.2:1.1 D.5:1#3a3f40 B.8:1.2', U: ['0'], t: 's', y: [[0, 1, 0, 0, '#a9c4bb', .3]] }], [2910.4, -675.4, 5.6, '#dddeda', { g: 3, G: 'W.7:.8', U: ['w1:.9'], at: [[.75]] }]],
  1112792382: [[2963.9, -667.8, 5.7, '#a8693f', { g: 2.9, G: 'D.12:.95#3a3f40 B.42:1.15 B.82:1.15', gc: '#b4b3ad', U: ['w2:1.35'], at: [[.32, .74]], t: 's', a: [[0, 1, 2.85, 2.95, '#8f5a38']] }], [2959.3, -674, 5.7, '#c4594a', { g: 2.9, G: 'G.45:2.3#e2e1dc', U: ['w3:1.3'], t: '#d8d2c8' }]],
  1112792381: [2981, -668.6, 3.9, '#dedcd4', { g: 3.9, G: 'W.1:1 W.31:1 W.78:1 W.93:1', t: 's', p: [.5, '#a89a84', 'ashlar'] }],
};
const LAUREL = [[2187.4, -659.3, 1.5, 6.4], [2184.6, -658.5, 1.4, 5.8]], LEAF = [.15, .22, .065, .3];
const CHAPEL = [[2114.07, -670.13], [2091.58, -673.8]];
// Bank of the garden on the south side: 1.2 m high at the footway, level with the land behind it after 25 m
export function cutLazaro(W) { W.cuts.push({ b: [2166, -667, 2191, -632], f: (x, z, h) => { const d = (z + 661.2 + (x - 2191) * -.167) * .986, s = v => { v = Math.min(1, Math.max(0, v)); return v * v * (3 - 2 * v); }; return h + 1.2 * s((d - .2) / 2.4) * (1 - s((d - 5) / 20)) * s((2191 - x) / 2.5) * s((x - 2166) / .8); } }); }
// Irregular flagstones on both pavements east of the chapel, and in front of the house in the corner
export function lazaroSurface(line, fill) { fill([[2568, -634, 2649, -636.8, 2649, -642.2, 2568, -639.8]], 'flag'); fill([[2585, -640.6, 2649, -642.2, 2649, -647, 2585, -646]], 'asphalt'); fill([[2999, -654.2, 3005.8, -654.6, 3022.5, -655.4, 3048, -656.5, 3048, -662, 3022, -661.2, 2999, -660.2]], 'aggregate'); fill([[3022.6, -655, 3036, -655.6, 3036, -645, 3023.2, -645]], 'concrete'); fill([[2224, -656.9, 2234.7, -655.5, 2265, -650.2, 2265, -653.2, 2234.7, -658.5, 2224, -660]], 'flag'); fill([[2124, -669.4, 2166, -666, 2193, -661, 2224, -656.9, 2224, -660, 2210, -662.6, 2190, -665.7, 2166, -669.6, 2124, -674]], 'flag'); fill([[2113, -687.3, 2135.3, -683.5, 2144.3, -682.3, 2144.3, -688.3, 2152.4, -691.2, 2153, -682.5, 2178, -679, 2178, -676, 2136, -680.6, 2113, -684]], 'flag'); }
export function planRowLazaro(W) {
  for (const [x, z] of LAUREL) W.disc(x, z, .8);
  // No wall stands before the red house. Garden wall and railing of the former hospital; ivy on the bank and the clipped hedge above it on the other side
  W.barriers = W.barriers.filter(b => !(b.k === 'wall' && (Math.hypot(b.p[0] - 2128.7, b.p[1] + 683.5) < .3 || Math.hypot(b.p[0] - 2190.8, b.p[1] + 657.4) < .3)));
  W.barriers.push({ k: 'hedge', tall: 1.2, d: .4, p: [3040, -655.4, 3052, -656] }, { k: 'hedge', tall: 1.8, d: .5, p: [3039.5, -654.5, 3038.6, -648] });
  W.barriers.push({ k: 'hedge', tall: 2, d: .7, p: [2237, -653, 2264, -648.3] }, { k: 'wall', h: 2.2, p: [2152.4, -690.8, 2153.3, -683.6], m: 'rubble' }, { k: 'wall', h: .4, p: [2153.3, -683.6, 2171.5, -681.4], m: 'rubble' }, { k: 'fence', h: 1.7, p: [2153.3, -683.6, 2171.5, -681.4] }, { k: 'hedge', tall: 1.35, d: .45, p: [2189.4, -660.9, 2177.5, -662.9] }, { k: 'wall', h: .5, c: [.5, .48, .43, .5], p: [2178, -660.1, 2166.4, -662] }, { k: 'hedge', tall: 1.7, d: .45, p: [2178, -659.5, 2166.4, -661.4] });
  planTerrace(W, T); planTerrace(W, P);
  for (const b of W.buildings) { if (b.id === 1234993356) b.done = 1; if (b.id === 158258820) { const s = b.skip, t = on(CHAPEL); b.skip = (...a) => t(...a) || !!s?.(...a); } }
}
// Fruit shop beside the yellow house: name on the valance of the awning and a square sign on a post above the low roof
function fruit(B, K, W) {
  const a = [2097.5, -688.6], b = [2104.3, -687], f = Frame.wall(B, ...a, ...b, Math.min(W.ground(...a), W.ground(...b))), G = [.012, .1, .05, 0], P = [.8, .8, .77, 0];
  f.box('paint', 3.78, 1.72, .84, 6.65, 2.06, .86, G, ''); text(K, f.shift(0, 0, .863), 'FRUTAS SITA', 4.4, 1.8, .19, { w: .03, r: .025, c: P });
  K.rod(f, [4.6, 2.4, .3], [4.6, 3.35, .3], .035, 'paint', 7, G); f.box('paint', 4.2, 3.3, .25, 5, 4.15, .36, P, ''); for (const [u0, u1, v0, v1] of [[4.2, 4.32, 3.3, 4.15], [4.88, 5, 3.3, 4.15], [4.2, 5, 3.3, 3.38], [4.2, 5, 4.07, 4.15]]) f.box('paint', u0, v0, .24, u1, v1, .37, G, '');
  for (let i = 0; i < 9; i++) { const q = t => [4.6 + Math.cos(t) * .2, 3.72 + Math.sin(t) * .2, .375], s = .9 + i * .5; K.rod(f, q(s), q(s + .5), .022, 'paint', 5, [.45, .03, .03, 0]); }
}
export function rowLazaro(B, K, W, c) { fruit(B, K, W); terrace(B, K, W, c, T); chapel(B, K, W, c); vina(B, K, W); for (const [x, z, r, h] of LAUREL) evergreen(B, x, W.ground(x, z) - .2, z, r, h, LEAF); }
function vina(B, K, W) { const a = [2208, -659], b = [2198.3, -660.2], f = Frame.wall(B, ...a, ...b, Math.min(W.ground(...a), W.ground(...b))); for (const [s, u, v] of [['A CASA', 4.55, 4.35], ['DA', 5.35, 3.95], ['VIÑA', 5.65, 3.55]]) text(K, f, s, u, v, .24, { w: .03, r: .025, c: [.02, .02, .022, 0] }); }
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
