// Rúa Nova from Rúa de Xelmírez down to Santa María Salomé, and the houses opposite the church, opening by opening from street pictures of 2015 on Mapillary:
// shops, doors, the front of Salón Teatro with its green boards, signs and flower pots. The arcades of the street are in arches.js. Format of the tables in terrace.js.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { evergreen } from './dressing.js';
import { railing, random } from './houses.js';
import { text } from './lettering.js';
import { lantern } from './palaces.js';
import { sign, tables } from './ruaraina.js';
import { planTerrace, rowsOf, terrace } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; };
const STONE = '#968c7a', WARM = '#a29478', WHITE = '#dddbd3', GREEN = '#1f3a2e', BLACK = '#1d2022', FRAME = '#e9e8e3', PINE = '#2b4740', IRON = lin('#1f2122');
const stone = (x, z, h, g, G, U, o = {}) => [x, z, h, o.c || STONE, { g, m: 'ashlar', G, U, t: 's', s: 1, f: FRAME, ...o }];
const T = {
  // West side from the north
  193334535: stone(183.3, 103.4, 0, 4.1, `S.17:1.9${GREEN} D.5:1.2${BLACK} S.82:1.3${GREEN}`, ['b3:1.1', 'r3:1.05'], { a: [[.66, .8, 8.2, 12, WHITE, 'plaster'], [.87, .99, 8.2, 12, WHITE, 'plaster']] }),
  193334575: [181.3, 112.2, 12.2, WHITE, { g: 3.4, m: 'plaster', gm: 'ashlar', gc: STONE, G: `S.22:1.7${GREEN} D.52:1.05${GREEN} S.82:1.2${GREEN}`, U: ['wrw:1,.95,1', 'wrw:1,.95,1', 'wrw:1,.95,1'], at: [[.2, .52, .84], [.2, .52, .84], [.2, .52, .84]], t: 's', s: 1, f: PINE }],
  193334534: stone(167.9, 171.8, 0, 4.2, `B.1:1.9${FRAME} B.3:1.9${FRAME} D.5:1.4${BLACK} B.7:1.9${FRAME} B.9:1.9${FRAME}`, ['wwbww:1.1', 'w5:1.1', 'w5:1.1', 'w5:1'], { c: WARM }),
  193334557: stone(165, 183.5, 0, 3.9, `S.28:1.7${BLACK} D.75:1.2${BLACK}`, ['b2:1.1', 'b2:1.1']),
  1256124433: [163.1, 190.8, 0, WHITE, { g: 4, m: 'plaster', gm: 'ashlar', gc: WARM, G: `D.17:1.2${GREEN} Y.5:2${FRAME} Y.84:1.15${FRAME}`, U: ['b3:1.1', 'b3:1.1', 'b3:1.05'], t: 's', s: 1 }],
  193334511: stone(156.9, 213.3, 0, 3.7, `D.1:1.15${BLACK} Y.33:1.5${BLACK} Y.61:1.9${BLACK} D.87:1.1${GREEN}`, ['bbbr:1.05', 'w4:1.05'], { at: [[.1, .33, .61, .87], [.1, .33, .61, .87]] }),
  193334563: stone(154, 221.6, 0, 3.9, `Y.18:1.3${FRAME} D.5:1.3${BLACK} Y.82:1.3${FRAME}`, ['rbr:1.1', 'w3:1.1']),
  7725790: stone(150.3, 231.6, 0, 4, `M.4:1.7${GREEN} D.72:1.15${BLACK} W.9:1`, ['rbbr:1.1', 'w4:1.05']),
  193334538: [145.8, 243.3, 0, '#d9d3c2', { g: 4.2, m: 'plaster', gm: 'ashlar', gc: '#a89880', G: `O.3:1.4${BLACK} O.66:1.6${BLACK}`, U: ['r4:1.1', 'w4:1.05'], t: 's', s: 1 }],
  // The corner house opposite the church porch: long balconies on two sides, and a white front on two arches beside it
  193334546: [
    [143.3, 258.2, 0, WHITE, { g: 4, m: 'plaster', gm: 'ashlar', gc: STONE, G: 'D.25:1.1#1d1c1a O.6:1.2', P: { at: [[.24, 2], [.61, 2.1]], s: 2.5 }, U: ['w2:1.15', 'w2:1.15'], at: [[.24, .6], [.24, .6]], t: 's', a: [[.8, 1, 4, 14.3, STONE, 'ashlar']] }],
    stone(142.3, 251.5, 0, 4, `D.35:1.2${BLACK} S.75:1.4${BLACK}`, ['r1:1.1', 'r1:1.1']), stone(143, 254.5, 0, 4, 'O.5:2', ['r1:1.1', 'r1:1.1'])],
  193334544: stone(136.9, 272.8, 0, 3.9, `B.09:.95${BLACK} G.28:2.1${GREEN} B.48:.95${BLACK} O.71:1.45 O.89:1.45`, ['bbrr:1.1,1.1,.95,.95', 'bbrr:1.1,1.1,.95,.95', 'wwrr:1.1,1.1,.95,.95'], { at: [[.15, .42, .71, .89], [.15, .42, .71, .89], [.15, .42, .71, .89]], a: [[.59, .665, 3.9, 15, WHITE, 'plaster'], [.755, .845, 3.9, 15, WHITE, 'plaster'], [.935, 1, 3.9, 15, WHITE, 'plaster']] }),
  // End walls of the arcaded houses, where the passage comes out: a plain white gable over an arch, and two flat openings on corbels
  539870325: [163.8, 194.6, 0, '#cfcdc6', { g: 3.9, m: 'plaster', gm: 'ashlar', gc: STONE, G: 'H.66:1.85', U: ['0', '0'], t: 's' }],
  539870326: stone(159.7, 209.8, 0, 3.8, 'X.36:1.35', ['r1:1.1', 'r1:1.1'], { at: [[.36], [.36]] }),
  193316551: [170.6, 223.8, 0, '#d2d0c8', { g: 4, m: 'plaster', G: 'H.145:2.2 D.42:1.1#33291f D.7:1.1#33291f', U: ['w4:1.1', 'b4:1.05', 'w4:1'], at: [[.17, .4, .63, .86], [.17, .4, .63, .86], [.17, .4, .63, .86]], t: 's', s: 1, f: FRAME, a: [[0, .06, 0, 13.7, STONE, 'ashlar']] }],
  1256124430: stone(171.1, 164, 0, 4.4, 'X.5:1.45', ['r1:1.05', 'r1:1.05'], { c: WARM, f: '#1f5a46' }),
  193334573: stone(133.5, 280.6, 0, 4, `Y.24:1.25${BLACK} Y.69:2${BLACK}`, ['r2:1.1', 'r2:1.05', 'w2:1'], { at: [[.24, .69], [.24, .69], [.24, .69]] }),
  1234150317: stone(106.6, 323.3, 0, 4.9, `D.24:1.1${BLACK} S.72:1.2${FRAME}`, [], { c: '#85796a' }),
  // East side from the north: numbers 1 to 7, the white house on granite piers, the three arches under a gallery
  193316543: stone(189.9, 103.5, 0, 3.5, `S.18:1.4${BLACK} S.52:1.3${BLACK} M.84:1.1${BLACK}`, ['w3:1.15', 'w3:1.15', 'w3:1.05']),
  193316563: stone(188.5, 110.6, 0, 3.6, `S.2:1.2#4a1f1c D.47:.95${GREEN} S.79:1.9${GREEN}`, ['w4:1', 'w4:1', 'w4:.95', 'w4:.95']),
  193316504: stone(189.2, 117.8, 0, 3.5, `D.13:.8${GREEN} S.39:1.2${GREEN} D.72:1.35${GREEN}`, ['w3:1.05', 'b3:1.05', 'b3:1.05'], { w: [[.27, .52, 2.75, '#e6e5df', .5]] }),
  193316484: stone(188.2, 124.3, 0, 3.2, `O.3:1.6${GREEN} W.82:.85${GREEN}`, ['w2:1.1', 'b2:1.1', 'b2:1.1', 'w2:1'], { f: '#3f7a5c' }),
  1234159848: [151.7, 249.2, 0, WHITE, { g: 2.85, m: 'plaster', gm: 'ashlar', gc: STONE, G: 'D.25:1#33291f O.7:1.1', P: { at: [[.19, 1.85], [.5, 1.85], [.81, 1.85]], flat: 1, s: 2.25 }, U: ['w3:.9'], t: 's', f: '#56635c' }],
  384866441: [149.1, 257.7, 0, WHITE, { g: 2.9, m: 'plaster', gm: 'ashlar', gc: STONE, G: 'D.15:1#33291f O.5:1.2 D.85:1#33291f', P: { at: [[.14, 1.85], [.38, 1.85], [.62, 1.85], [.86, 1.85]], flat: 1, s: 2.3 }, U: ['w5:.85'], at: [[.1, .33, .52, .68, .9]], t: 's', f: '#56635c' }],
  539870346: [145.4, 266.9, 0, WHITE, { g: 4.4, m: 'plaster', gm: 'ashlar', gc: WARM, G: 'D.17:1.1#33291f S.5:1.7#33291f D.83:1.1#33291f', P: { at: [[.17, 2.35], [.5, 2.35], [.83, 2.35]], s: 2.7 }, U: ['r3:1.15', '0'], y: [[.01, .99, 1, 1, FRAME, .5]], t: 's', f: FRAME }],
  539870340: stone(131.9, 294, 0, 3.9, 'D.5:1.1#33291f', ['b2:1.05', 'w2:1'], { P: { at: [[.5, 2.7]] } }),
  539870337: stone(129.4, 298.6, 0, 3.9, 'D.27:1#33291f S.7:1.5#33291f', ['r2:1.1', 'b2:1.05', 'w2:1'], { c: WARM, P: { at: [[.27, 1.95], [.73, 1.95]] } }),
};
const TABLES = [[174.3, 172.6], [173.4, 175.6], [152.6, 228.4], [153.7, 225.2], [146.3, 249.6], [145.2, 252.2], [131.8, 283.2]];
const OUT = { 539870325: 1, 539870326: 0, 1256124430: 0, 193316551: 1 }; // end of the arcade (0 left, 1 right) that opens into the street
export const planRuaNovaAlta = W => { planTerrace(W, T); for (const b of W.buildings) if (b.id in OUT) b.pass = b.through = OUT[b.id]; for (const [x, z] of TABLES) W.disc(x, z, .45); };
export function ruaNovaAlta(B, K, W, c) {
  terrace(B, K, W, c, T); K.c = c;
  const at = (id, i = 0) => { const b = W.buildings.find(b => b.id === id), { e } = rowsOf(b, T)[i], y = Math.min(W.ground(...e[0]), W.ground(...e[1])), f = Frame.wall(B, ...e[0], ...e[1], y); return [f, f.length, u => { const p = f.p(u, 0, .5); return W.ground(p[0], p[2]) - y; }, b.y + b.h - y, Math.max(W.ground(...e[0]), W.ground(...e[1])) - y]; };
  const flowers = (f, u0, u1, v, w, hue, seed) => { const R = random(seed); for (let u = u0; u < u1; u += .16) { f.box('leaf' in B ? 'leaf' : 'paint', u, v - .05 - R() * .12, w - .08, u + .15, v + .12 + R() * .12, w + .1, lin('#3f5a34'), ''); if (R() < .6) f.box('paint', u + R() * .08, v + .08, w + .1, u + .07 + R() * .08, v + .18, w + .13, lin(hue), ''); } };
  // Salón Teatro: balcony over the whole front on corbels, with flowers, two green boards, the ticket window and the name plate
  { const [f, L, g, , d] = at(193334538), v = d + 4.2, u0 = .2 * L, u1 = .93 * L; f.box('trim', u0, v - .18, 0, u1, v + .02, .95, c, ''); railing(f, u0 + .05, u1 - .05, v + .02, .02, .9, 1, IRON, .13);
    for (let i = 0; i < 6; i++) { const u = u0 + .35 + (u1 - u0 - .7) * i / 5; f.box('trim', u - .12, v - .42, 0, u + .12, v - .18, .8, c, ''); f.box('trim', u - .1, v - .68, 0, u + .1, v - .42, .45, c, ''); } flowers(f, u0 + .1, u0 + (u1 - u0) * .72, v + 1, .92, '#c2452f', 21);
    for (const [p, w, h] of [[.1, .75, 2.3], [.9, .95, 2.75]]) { const u = p * L, y = g(u) + .75, G = lin('#17402f'); f.box('paint', u - w / 2, y + .3, 0, u + w / 2, y + h, .09, G, ''); f.box('paint', u - w / 2 - .06, y + h, 0, u + w / 2 + .06, y + h + .08, .13, G, ''); B.poly('paint', Array.from({ length: 11 }, (_, i) => { const a = Math.PI * (1 + i / 10); return f.p(u + Math.cos(a) * w * .36, y + .3 + Math.sin(a) * .3, .09); }), Array.from({ length: 11 }, () => [0, 0]), G, f.n); f.rect('pane', u - w * .36, y + .5, u + w * .36, y + h - .35, .095, [1, 1, 1, 0]); text(K, f, 'SALON TEATRO', u - w * .42, y + h - .22, w * .095, { w: .1, r: .006, c: lin('#d9c36a') }); }
    const u = .47 * L, y = g(u); f.rect('paint', u - .27, y + 1, u + .27, y + 1.6, .012, lin('#173b2c')); f.box('trim', u - .33, y + .92, 0, u + .33, y + 1, .07, c, ''); f.box('metal', u - .27, y + 1.75, 0, u + .27, y + 2.95, .03, lin('#c9c9c4'), ''); }
  // Corner house: balconies round the corner on two floors
  { const [n, N, , H, d] = at(193334546, 2), [e, E] = at(193334546, 0), S = (H - d - 4) / 2; for (const i of [0, 1]) { const v = d + 4 + i * S; n.box('trim', 0, v - .16, 0, N, v, .8, c, ''); railing(n, .03, N + .75, v, .02, .75, 1, IRON, .13); const y = v + n.o[1] - e.o[1], a = E * .8; e.box('trim', a, y - .16, 0, E + .8, y, .8, c, ''); railing(e, a, E + .75, y, .02, .75, 1, IRON, .13); for (const u of [.4, N - .4]) n.box('trim', u - .13, v - .45, 0, u + .13, v - .16, .6, c, ''); } }
  // Two arched shutters with the name of the shop
  { const [f, L, g] = at(193334573); for (const [p, w, s] of [[.24, 1.25, .2], [.69, 2, .3]]) { const u = p * L, y = g(u); f.rect('paint', u - w / 2, y + .05, u + w / 2, y + 2.4, -.3, lin('#15181a')); for (let q = u - w / 2 + .06; q < u + w / 2; q += .12) f.box('iron', q, y + .05, -.29, q + .03, y + 2.4, -.26, IRON, ''); f.box('paint', u - w / 2, y + 2.45, -.3, u + w / 2, y + 2.95, -.27, lin('#d8d7d2'), ''); text(K, f, 'OSLO', u - 1.5 * s, y + 2.56, s, { w: -.25, r: s * .11, c: lin('#17191a') }); } }
  // Hanging signs, and the lamp of the house with five arches
  { const [f, L] = at(193316504); sign(K, f, .96 * L, 3.3, .95, .7, '#1c2420', [['RESTAURANTE', .08, .68, .088], ['BAR', .22, .25, .2]]); }
  const arcade = id => { const s = W.buildings.find(b => b.id === id).arch; return s && Frame.wall(B, s.ax, s.az, s.bx, s.bz, Math.max(W.ground(s.ax, s.az), W.ground(s.bx, s.bz))); };
  for (const [id, draw] of [[1256124430, (f, L) => lantern(f, K, .5, 4.5)], [193334566, (f, L) => sign(K, f, .25, 4.1, 1, .75, '#1f2124', [['ZAMO', .1, .56, .2], ['TAMAY', .1, .24, .17]])], [193316497, (f, L) => sign(K, f, L - .35, 3.4, .5, 1.6, '#17191a', [['GAI', .1, .7, .15], ['FE', .1, .5, .15], ['ROS', .1, .3, .15]])], [193316557, (f, L) => sign(K, f, .3, 3.3, 1, .6, '#1f2421', [['RETABLO', .1, .55, .13], ['CAFE', .25, .18, .13]])]]) { const f = arcade(id); if (f) draw(f, f.length); }
  // Pots: the orange tree by the wool shop, box plants by the dress shop, flowers by the jeweller
  for (const [id, p, w, r, h, col, leaf] of [[1256124433, .7, .55, .22, .5, '#a5573a', '#47643a'], [193334511, .19, .6, .24, .42, '#dcdbd6', '#3c5a2e'], [193334511, .46, .6, .24, .42, '#dcdbd6', '#3c5a2e'], [193334535, .36, .55, .24, .4, '#6b4a34', '#4d6a3a']]) { const [f, L, g] = at(id), u = p * L, y = g(u); f.lathe('plaster', [[r * .7, 0], [r, h * .9], [r * 1.08, h * .9], [r * 1.08, h], [r * .85, h], [0, h - .04]], u, y, w, 12, lin(col)); const q = f.p(u, y + h, w); evergreen(B, q[0], q[1], q[2], r * 1.3, h * 1.2, lin(leaf)); }
  tables(B, K, TABLES.map(([x, z], i) => [x, W.ground(x, z), z, -.25 + (i % 3) * .06]), lin('#4a3222', .1), lin('#8a6a44', .1));
}
