// Rúa do Franco from the college of Fonseca to Porta Faxeira, odd numbers on the east side and even ones on the west, from panoramas of 15 October 2026 on Mapillary. Rows as in groundfloor.js.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { drawGroundFloors, groundFloors } from './groundfloor.js';
import { wall } from './houses.js';
import { text } from './lettering.js';
import { planTerrace } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; };
const WHITE = '#e9e8e3', W = '#e4e2da', GREEN = '#1f4632', DEEP = '#17301f', DARK = '#1d2321', STONE = '#9a8f7c', GOLD = '#a2947a', G = (p, q) => [.02, .98, p, q, WHITE, .6];
const F = groundFloors([
  // East side, from north to south: numbers 3 to 21
  [193319755, 46.1, 148.3, 12.5, 3.6, `S.14:1.2${GREEN} S.45:1.6${GREEN} D.8:1.15${GREEN}`, { p: '#e3ddd3', l: '#e3ddd3', base: [1, '#a3927b'], U: ['r3:1.1', 'b3:1.1', 'b3:1.1'], at: Array(3).fill([.14, .45, .78]) }],
  [1234133318, 45.2, 165.2, 5.3, 3.1, `D.29:1.5${GREEN} O.72:1.5`, { p: W, l: W, U: ['w2:.95', 'r2:1.05'], arch: [[.29, .8, 1.95], [.72, .8, 1.95]] }],
  [193319773, 44.3, 169.3, 3.1, 2.8, 'S.36:1.2#4a2e22 O.8:.85', { U: ['w2:.85', 'r2:.85'], B: [1], f: '#6a4030' }],
  [193319735, 43.2, 172.9, 4.4, 3.2, `d.28:1.15${GREEN} d.73:1.15${GREEN}`],
  [193319733, 42, 176.8, 3.8, 2.8, 'd.28:1.1#d9d7cf S.72:1.2#d9d7cf', { p: W, l: W, base: [.45, GREEN], U: ['w2:.9', 'w2:.85'], f: '#25402f' }],
  [193319749, 41.1, 180.8, 4.3, 3.1, 'O.42:1.3', { p: W, l: W, U: ['w1:.9', 'w1:.9'], at: [[.42], [.42]], n: [[.2, .64, 2.66, 3.02, '#d6d3c8']], a: [[.93, 1, 0, 8.2, STONE, 'ashlar']] }],
  [193319749, 46.4, 183.8, 11.5, 3.1, 'S.22:1.1 D.42:.95 O.6:1 O.87:.95', { m: 'p', p: '#dbdad4', l: '#dbdad4', U: ['w3:1', 'w3:1'], at: Array(2).fill([.22, .57, .87]), a: [[0, .035, 0, 8.2, STONE, 'ashlar'], ...[.22, .57, .87].flatMap(u => [[u - .045, u + .045, 3.15, 3.75, STONE, 'ashlar'], [u - .045, u + .045, 5.65, 6.35, STONE, 'ashlar']])] }],
  [193319769, 38.2, 197.7, 10.2, 3.6, `S.2:1.7${WHITE} S.53:1.7${WHITE} d.85:1.6${WHITE}`, { U: ['b3:1.15', '0'], at: [[.2, .53, .85]], y: [[.1, .98, 1, 1, WHITE, .6]], a: [[0, .085, 0, 12, STONE, 'ashlar']] }],
  [193319769, 44.2, 193.4, 10.6, 3.6, `d.16:1.1${WHITE} d.5:1.2${WHITE} S.86:1.7${WHITE}`, { m: 'p', p: W, U: ['b3:1.15', '0'], at: [[.16, .5, .86]], y: [[.02, .915, 1, 1, WHITE, .6]], a: [[.93, 1, 0, 12, STONE, 'ashlar']] }],
  [193319763, 36.7, 205.3, 5.1, 2.9, 'S.17:.95#8a4a24 O.48:1.05 O.8:1.2', { m: 's', c: GOLD, U: ['wrw:.8', 'w3:.8'], f: '#5c2f28' }],
  [193319770, 36.1, 210.1, 4.6, 3, 'S.42:1.15#dfe4e2 O.82:.95', { U: ['wrw:.8', 'r3:.8', 'r3:.8'], B: [1] }],
  [193319737, 35.9, 214.9, 5, 3, `S.3:1.05#2f5a78 D.73:1.05${DARK}`, { U: ['r2:.95', '0', '0'], y: [G(1, 2)] }],
  [193319740, 35.3, 219.9, 5, 3, `D.25:1.05${GREEN} S.7:1.4${GREEN}`, { m: 's', U: ['r2:1.05', '0', '0'], y: [G(1, 2)] }],
  // Numbers 23 to 45, after the small square
  [543787926, 33.1, 238, 11.7, 3.4, `S.1:.85${W} O.29:1.1 S.49:.75${W} O.8:1.5`, { m: 'p', p: '#e6e1d6', l: '#e6e1d6', base: [1.05, '#23382e'], U: ['w3:.9,.75,2.9'], at: [[.15, .49, .8]], a: [[.585, .63, 0, 7.8, STONE, 'ashlar']] }],
  [193321776, 30.7, 247, 6.9, 3.4, `O.27:1.35 O.76:1.35`, { m: 'p', p: W, l: W, base: [.75, STONE, 'ashlar'], U: ['r2:1.1', 'b2:1.1'], n: [[.03, .97, 3.05, 3.5, '#2c3440']] }],
  [193321796, 26.6, 262.4, 9.6, 3.2, `S.33:1.2${DARK} D.62:1.25${DARK} S.85:1.15${DARK}`, { m: 'p', p: '#c7c6c1', l: '#c7c6c1', U: ['r3:1', 'r3:1', 'w3:1'], at: Array(3).fill([.33, .62, .85]) }],
  [1254370120, 24.9, 269.5, 4.7, 3.6, 'd.17:.95#8d8a80 d.52:1.15#8d8a80 W.86:.85', { m: 'p', p: W, l: W, base: [.35, '#8b857a'], U: [], h: 3.8 }],
  [1254370118, 23.8, 273.9, 4.3, 3.1, 'S.3:1.5#c79a3c O.77:1.1', { m: 'p', p: W, U: ['r2:.95', 'r2:.95'] }],
  [193321787, 22.6, 278.5, 5.3, 3, `D.27:1.15${GREEN} V.76:1.2${GREEN}`, { m: 's', U: ['r2:.95', 'r2:.95', 'r2:.95'] }],
  [1254370116, 21.7, 282.1, 2.1, 2.7, 'O.5:1.15', { m: 's', k: 'rubble', U: ['w1:.7'] }],
  [1254370114, 20.5, 286.4, 6.8, 3.1, `O.43:1.3 S.77:1.35#d9a85a`, { m: 'p', p: W, l: W, base: [.7, STONE, 'ashlar'], U: ['w2:.9'], at: [[.38, .72]], a: [[.94, 1, 0, 5.6, STONE, 'ashlar']], n: [[.32, .54, 2.62, 2.9, '#23251d']] }],
  [193319736, 17.7, 294.1, 7, 3.3, `B.2:.6${DARK} D.5:1.4${DARK} V.85:1.25${DEEP}`, { m: 's', U: ['w3:.95', 'w3:.95'], n: [[.36, .62, 2.6, 3.1, '#1c1a19']] }],
  // Numbers 49 and 51; the others up to the fork are in rowtoural.js
  [1254370113, 12.9, 308.3, 3.4, 2.8, `d.5:1.45${DARK}`, { m: 'p', p: W, U: ['r1:1.15', 'w1:1', 'w1:1'] }],
  [1254370112, 11.7, 312, 4.4, 3, `S.27:1.3${WHITE} S.74:1.3${WHITE}`, { m: 's', c: GOLD, U: ['r2:1.15', 'r2:1', 'r2:1'], B: [1, 2] }],
  // West side, from north to south: numbers 8 to 24
  [193115451, 32.4, 209.9, 8.7, 3.4, `S.17:1.5${DARK} S.5:1.5${DARK} d.83:1.35${GREEN}`, { m: 'p', p: W, l: W, base: [.75, STONE, 'ashlar'], U: ['b3:1.2', 'w3:1.1'] }],
  [193115447, 31.5, 217.5, 6.5, 3, `O.17:1.2 V.5:1.4${GREEN} D.83:1.2${DEEP}`, { U: ['w2:.95', 'r2:1', 'w2:.95'], B: [1] }],
  [193115441, 30.9, 223.5, 5.6, 3, `S.24:1.1${DARK} O.68:1.3`, { U: ['r2:1.05', 'b2:1.05'] }],
  [193115439, 30.4, 228.5, 4.4, 3, `D.22:1${DEEP} S.68:1.6#cfcdc4`, { U: ['r2:1', 'wb:.8,1'] }],
  [1234142950, 29.9, 233.6, 5.9, 2.9, 'D.17:1.05#1d4a3c S.5:1.5#1d4a3c D.83:1.05#1d4a3c', { m: 's', c: GOLD, U: ['r3:.95', 'w3:.9'], n: [[.04, .32, 2.55, 2.8, '#2a6a58']] }],
  [193115442, 29.3, 238.7, 4.4, 2.8, 'O.36:1.05 O.78:1.15', { U: ['r2:1.05', 'w2:.75'], f: '#2c4048' }],
  [193115461, 27.8, 244.8, 8.2, 2.9, `D.36:1.15#1d3a30 S.62:1.4${DARK} D.87:1.15${DARK}`, { U: ['r3:1.05', 'r3:1', 'w3:1'], at: Array(3).fill([.36, .62, .87]) }],
  [193115428, 25.8, 252.3, 7.2, 2.9, `D.2:1.5#6a2c1c S.53:1.6${DARK} d.86:1.1${GREEN}`, { U: ['r3:1.05', 'wbw:1'], at: Array(2).fill([.2, .53, .86]) }],
  [1234142956, 24.3, 258.1, 4.9, 2.9, `D.27:1.15${GREEN} O.74:1.15`, { U: ['r2:1.05', 'r2:1', 'r2:1'], B: [2] }],
  // Numbers 26 to 44
  [193115437, 23, 262.4, 4, 2.8, `d.32:1.1${WHITE} S.84:.9${DARK}`, { m: 's', U: ['w2:.9', 'w2:.9'] }],
  [193115446, 21.9, 265.9, 3.3, 2.8, 'O.2:.7 R.66:1.2#2a5a3c', { m: 's', U: ['w1:1', 'w1:1', 'w1:1'] }],
  [193115459, 20.7, 269.6, 4.5, 2.9, `D.24:1.1${GREEN} D.7:1.4#24507e`, { m: 'p', p: W, l: W, U: ['r2:1.05', 'r2:1'] }],
  [1254353095, 19.4, 274.2, 5, 2.9, `S.3:1.45#3a2a1c D.68:1.15${DEEP}`, { m: 's', U: ['wrw:.85', 'wrw:.8'] }],
  [1254353094, 18, 279.2, 5.4, 3, `D.25:1.15#1f5a34 D.75:1.2${DEEP}`, { m: 's', c: GOLD, U: ['wrw:.9', 'wrw:.85', 'wrw:.85'] }],
  [193115449, 15.7, 287.3, 11.5, 3.7, `R.13:1.6${DARK} R.37:1.6${DARK} S.63:1.5#1f5a40 D.88:1.45${DEEP}`, { m: 'p', p: W, k: 'rubble', U: ['b4:1.2', 'b4:1.15', 'w4:1.1'], at: Array(3).fill([.13, .37, .63, .88]), a: [[.485, .515, 3.7, 15, STONE, 'ashlar']] }],
  [1254353092, 13.2, 295.4, 5.5, 3, `V.17:1.1${DEEP} D.5:1.15${DEEP} D.83:1.15${DEEP}`, { m: 'p', p: '#d8d8d4', l: '#d8d8d4', t: '#6f7680', base: [.4, '#6f7680'], U: ['r3:1', 'r3:.95'] }],
  [1254353090, 11.1, 301.3, 7.1, 2.7, `V.23:1.4#4a221c O.54:1.2 B.82:.5${DARK}`, { m: 'p', p: W, k: 'rubble', U: ['w2:1.05', 'w2:.9'], at: Array(2).fill([.27, .68]), f: '#25402f' }],
  [1254353088, 8.6, 308.2, 7.6, 3.4, `D.15:1.1${DEEP} S.5:2.4${DEEP} D.85:1.2${DEEP}`, { m: 'p', p: '#c4baa6', U: ['r3:1.1', 'w3:1.15', 'w3:1.1', 'w3:1.1'], at: Array(4).fill([.15, .5, .85]) }],
], STONE);
// Terrace of the restaurant Dakar in the small square: two white parasols with its name, white tables and chairs. The number of tables is approximate.
const SHADES = [[44.7, 186.5], [45.1, 190.3]], TABLES = [[43.4, 185.7], [45.9, 186], [43.2, 188.1], [45.6, 188.3], [48, 187.1], [44.2, 190.3]], CREAM = lin('#e6e2d8'), CHAIR = lin('#dcdad2'), INK = lin('#1e1d1c'), POLE = lin('#24262a');
function dakar(B, K, W) {
  const A = [.153, .988], at = (x, z) => new Frame(B, [x, W.ground(x, z), z], [-A[0], 0, A[1]], [-A[1], 0, -A[0]]); // u runs south along the street, w towards it
  for (const [x, z] of SHADES) { const f = at(x, z), R = 1.85, E = 2.45, T = 3.35, V = .32, P = [[-R, R], [R, R], [R, -R], [-R, -R]]; f.lathe('paint', [[.3, 0], [.3, .1], [.035, .12], [.032, T], [0, T + .06]], 0, 0, 0, 10, POLE);
    P.forEach((p, i) => { const q = P[(i + 1) % 4], a = f.p(p[0], E, p[1]), b = f.p(q[0], E, q[1]), t = f.p(0, T, 0), a1 = f.p(p[0], E - V, p[1]), b1 = f.p(q[0], E - V, q[1]); for (const l of [[a, b, t], [b, a, t]]) B.poly('paint', l, [[0, 0], [1, 0], [.5, 1]], CREAM); B.quad('paint', a1, b1, b, a, 0, 0, 1, 1, CREAM); B.quad('paint', b1, a1, a, b, 0, 0, 1, 1, CREAM); K.rod(f, [0, T - .04, 0], [p[0] * .98, E - .03, p[1] * .98], .012, 'metal', 4, POLE); });
    const g = f.shift(0, 0, R); text(K, g, 'RESTAURANTE', -1.45, E - .22, .13, { c: INK, r: .009 }); text(K, g, 'DAKAR', .05, E - .24, .19, { c: INK, r: .015 }); W.disc(x, z, .3); }
  TABLES.forEach(([x, z], i) => { const f = at(x, z); f.lathe('paint', [[.22, .02], [.2, .05], [.03, .07], [.03, .71]], 0, 0, 0, 8, CHAIR); f.box('paint', -.38, .71, -.38, .38, .74, .38, CHAIR, ''); f.box('paint', -.15, .741, -.1, .06, .745, .2, lin('#c9b78e'), 'b'); W.disc(x, z, .4);
    for (const [u, w] of i % 3 ? [[0, .72], [0, -.72]] : [[0, .72], [0, -.72], [.74, 0]]) { const m = Math.hypot(u, w), n = [u / m, w / m], g = [-n[1], n[0]], q = (a, v, b) => [u + g[0] * a + n[0] * b, v, w + g[1] * a + n[1] * b]; f.lathe('paint', [[0, .43], [.23, .43], [.24, .46], [0, .47]], u, 0, w, 10, CHAIR); for (const a of [-.16, .16]) for (const b of [-.14, .16]) K.rod(f, q(a * 1.2, 0, b * 1.2), q(a, .44, b), .014, 'paint', 5, CHAIR);
      for (let k = 0; k < 7; k++) { const h = t => { const e = (t - 3.5) / 3.5 * 1.45; return [Math.sin(e) * .27, Math.cos(e) * .25]; }, [a, b] = h(k), [c, d] = h(k + 1), T = t => .8 - Math.abs(t - 3.5) * .035, l = [q(a, .47, b * .9), q(c, .47, d * .9), q(c, T(k + 1), d * 1.1), q(a, T(k), b * 1.1)].map(p => f.p(...p)); B.quad('paint', ...l, 0, 0, 1, 1, CHAIR); B.quad('paint', l[1], l[0], l[3], l[2], 0, 0, 1, 1, CHAIR); } const p = f.p(u, 0, w); W.disc(p[0], p[2], .22); } });
}
const YARD = [[29.8, 250.4], [27.8, 257.9]];
export function planRowFranco(W) { planTerrace(W, F.T); for (let i = 0; i <= 8; i++) W.disc(YARD[0][0] + (YARD[1][0] - YARD[0][0]) * i / 8, YARD[0][1] + (YARD[1][1] - YARD[0][1]) * i / 8, .6); }
export function rowFranco(B, K, W, c) {
  drawGroundFloors(B, K, W, c, F); dakar(B, K, W);
  { const b = W.buildings.find(b => b.id === 193319749), [p, q] = b.terrace[0].e, f = Frame.wall(B, ...p, ...q, Math.min(W.ground(...p), W.ground(...q))), L = f.length; text(K, f, 'TORQUES', L * .42 - .72, 2.93, .24, { c: lin('#5d5a53'), w: .1 }); }
  // Wall of the restaurant yards at number 29: a wide low arch and a narrower one, stone coping
  { const y = Math.min(...YARD.map(p => W.ground(...p))), f = Frame.wall(B, ...YARD[0], ...YARD[1], y), L = f.length, holes = [{ u: 1.2, v: .1, w: 3, h: 2.55, arch: .55 }, { u: 5.35, v: .1, w: 1.45, h: 2.5, arch: .6 }]; wall(f, 'rubble', 0, L, -1, 3.5, holes, c, { depth: .4 });
    f.box('trim', -.02, 3.5, -.42, L + .02, 3.64, .05, c, ''); for (const h of holes) { f.rect('paint', h.u, h.v, h.u + h.w, h.v + h.h, -.4, lin(h.w > 2 ? '#241c15' : '#4a3a26')); for (let i = 0; i < 12; i++) { const m = h.u + h.w / 2, r = h.w / 2 + .1, s = h.v + h.h - h.arch, q = j => [m - Math.cos(Math.PI * j / 12) * r, s + Math.sin(Math.PI * j / 12) * (h.arch + .1), .01]; K.rod(f, q(i), q(i + 1), .045, 'trim', 5); } } }
  // Stone balcony with turned balusters over the shop at number 44
  { const b = W.buildings.find(b => b.id === 1254353088), [p, r] = b.terrace[0].e, y = Math.min(W.ground(...p), W.ground(...r)), f = Frame.wall(B, ...p, ...r, y), L = f.length, v = 3.45 + Math.abs(W.ground(...p) - W.ground(...r)), a = L * .5 - 1.35, e = L * .5 + 1.35;
    f.box('trim', 0, v - .32, 0, L, v - .1, .16, c, ''); f.box('trim', a, v - .1, 0, e, v + .06, .75, c, ''); for (const u of [a + .15, e - .4]) f.box('trim', u, v - .6, 0, u + .25, v - .1, .5, c, ''); f.box('trim', a, v + .92, .55, e, v + 1.06, .75, c, ''); for (const u of [a, e - .2]) f.box('trim', u, v, .53, u + .2, v + 1.06, .77, c, '');
    for (let u = a + .36; u < e - .3; u += .235) f.lathe('trim', [[.06, v + .06], [.045, v + .16], [.085, v + .34], [.04, v + .66], [.06, v + .92]], u, 0, .65, 8, c); }
}
