// Single buildings around the old town from street pictures of 2015 to 2026 on Mapillary: the café with the canopy at Porta da Mámoa and the block beside it,
// the long cream building of Rúa dos Xasmíns, and on Rúa de Domingo García-Sabell the apartment block
// with glazed bays and the hall clad in brown sheet; the small stone house beside the church of the Mercedarias, two blocks and a long stone
// building on Rúa de Ramón del Valle-Inclán, and a house with its walled yard on Rúa de Tras Santa Clara. Format of the table in terrace.js.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { CORNICE, scale } from './baroque.js';
import { H, on } from './chapels.js';
import { balcony, door, random, sash, surround, wall } from './houses.js';
import { planTerrace, terrace } from './terrace.js';
const lin = (h, a = .3) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; };
const GAL = '#ebebe6', WHITE = '#dfdfda', STONE = '#9d917c', BASE = '#8d8779', GREEN = '#1f4a35', DARK = '#26292b', OCHRE = '#c9ab7f', CREAM = '#dad6bd', SLAB = '#9a968f', BAY = '#a9bcbb';
// Apartment block: bays of glass from the first floor to the top every ten metres, small windows between them
const bays = (L, first = .05) => { const n = Math.max(1, Math.round(L / 10)), y = [], at = []; for (let i = 0; i < n; i++) { const a = (i + first * n) / n; y.push([a, a + 3.3 / L, 0, 5, BAY, .9]); at.push(a + 5.2 / L, a + 7.6 / L); } return { y, at: at.filter(u => u < 1 - .8 / L) }; };
const side = (x, z, L, G) => { const { y, at } = bays(L); return [x, z, 0, SLAB, { g: 4.2, m: 'fine', G, U: Array(6).fill('w'.repeat(at.length) + ':.9'), at: Array(6).fill(at), y, t: SLAB, f: '#c9cfce', p: [.6, '#7f7b74', 'fine'] }]; };
const T = {
  // Café: granite at the corners, canopy over the pavement, balcony across two windows of the second floor
  192526806: [
    [125, 400.4, 0, WHITE, { g: 4.1, G: `S.23:1.6${GREEN} D.52:1.1#3a2422 S.82:1.4${GREEN}`, U: ['w3:.95', 'wrr:.95', 'w3:.95'], at: [[.24, .55, .83], [.24, .58, .82], [.24, .55, .83]], t: 's', f: GAL, p: [1.2, BASE, 'fine'], w: [[.03, .97, 3.35, '#1f6a5c', 1.7]], a: [[0, .07, 0, 12, STONE, 'ashlar'], [.95, 1, 0, 12, STONE, 'ashlar']] }],
    [118.9, 399.1, 0, WHITE, { g: 4.1, G: 'D.35:1.1#26292b W.72:1.1#26292b', U: ['r2:.95', 'r2:.95', 'w2:.95'], t: 's', f: GAL, p: [1.2, BASE, 'fine'], a: [[.9, 1, 0, 12, STONE, 'ashlar'], [0, 1, 3.9, 4.15, STONE, 'ashlar'], [0, 1, 6.65, 6.85, STONE, 'ashlar']] }],
    [117.6, 390.7, 0, WHITE, { g: 4.1, G: `D.2:1.1#26292b S.55:1.4${GREEN} W.85:1#26292b`, U: ['r3:.95', 'r3:.95', 'w3:.95'], t: 's', f: GAL, p: [1.2, BASE, 'fine'], a: [[0, 1, 3.9, 4.15, STONE, 'ashlar']] }]],
  // White glazed bay over the shop, then an ashlar front with arched shop windows and a balcony along the first floor
  192526803: [
    [138.9, 393.5, 0, STONE, { g: 4.4, m: 'ashlar', G: 'S.12:2.4#26292b A.37:2.2#26292b A.55:2.2#1f6a5c A.73:2.2#26292b A.91:2#26292b', U: ['bbbbb:1.05', 'wbwbw:1', 'wwbww:1', 'wwwww:1'], at: Array(4).fill([.12, .37, .55, .73, .91]), t: 's', f: GAL, y: [[.02, .25, 0, 3, GAL, .7]], n: [[.03, .24, 3.5, 4.1, DARK]] }],
    [142.7, 383.5, 0, STONE, { g: 4.4, m: 'ashlar', G: 'W.3:1.2#26292b W.7:1.2#26292b', U: ['w2:1', 'w2:1', 'w2:1', 'w2:1'], t: 's', f: GAL }]],
  // Long cream building below the street, behind a low wall
  1189761930: [
    [203, -334.5, 5.3, CREAM, { g: 2.85, G: 'D.42:1#2f4742', U: ['w5:.95'], t: GAL, f: GAL, a: [[0, 1, 2.72, 2.92, '#bf9f5e']] }],
    [208.9, -348.6, 0, CREAM, { g: 2.85, G: 'D.28:1.6#2f4742 W.72:1#ebebe6', U: ['w6:.95'], t: GAL, f: GAL, a: [[0, 1, 2.72, 2.92, '#bf9f5e']] }],
    [207.2, -362.6, 0, CREAM, { g: 2.85, G: '', U: ['w2:.95'], t: GAL, f: GAL }]],
  186886755: [
    [-233.2, -226.8, 0, SLAB, { g: 4.2, m: 'fine', G: 'S.24:3#4f86a8 S.72:2.4#c9cfce', U: Array(6).fill('w2:.9'), at: Array(6).fill([.6, .85]), y: [[.1, .42, 0, 5, BAY, .9]], t: SLAB, f: '#c9cfce', n: [[.1, .4, 3.2, 4, '#e6e8e8']], p: [.6, '#7f7b74', 'fine'] }],
    [-198.1, -219.4, 0, SLAB, { g: 4.2, m: 'fine', G: 'S.3:3#4f86a8 S.75:2.4#c9cfce', U: Array(6).fill('w2:.9'), at: Array(6).fill([.6, .85]), y: [[.1, .42, 0, 5, BAY, .9]], t: SLAB, f: '#c9cfce', p: [.6, '#7f7b74', 'fine'] }],
    side(-230.2, -258.6, 62.9, 'S.06:3#c9cfce S.17:3#c9cfce D.28:1.6#26292b S.4:3#c9cfce S.52:3#c9cfce S.64:3#c9cfce D.75:1.6#26292b S.86:3#c9cfce S.95:3#4f86a8'),
    side(-220.5, -249, 49.7, 'S.07:2.6#c9cfce D.2:1.6#26292b S.35:3#c9cfce S.5:3#c9cfce D.65:1.6#26292b S.8:3#c9cfce S.93:2.6#c9cfce'),
    side(-199.5, -244.8, 49.6, 'S.07:2.6#c9cfce D.2:1.6#26292b S.35:3#c9cfce S.5:3#c9cfce D.65:1.6#26292b S.8:3#c9cfce S.93:2.6#c9cfce'),
    side(-188, -241.6, 47.3, 'S.07:2.6#c9cfce D.2:1.6#26292b S.35:3#c9cfce S.5:3#c9cfce D.65:1.6#26292b S.8:3#c9cfce S.93:2.6#c9cfce'),
    side(-201.1, -284.8, 41.3, 'S.1:3#c9cfce S.3:3#c9cfce D.5:1.6#26292b S.7:3#c9cfce S.9:3#c9cfce')],
};
// Rúa de Ramón del Valle-Inclán: stone below; above, brown stone in line with the windows and white strips between them
const strips = n => Array.from({ length: n + 1 }, (_, i) => [Math.max(0, (i - .22) / n), Math.min(1, (i + .22) / n), 3.7, 12, '#c3c5c4']), GREY = '#948b7c', bay = (x, z, n, G) => [x, z, 0, '#80735f', { g: 3.6, m: 'fine', gc: GREY, gm: 'ashlar', G, U: [`w${n}:1.1`, `w${n}:1.1`], t: 's', f: GAL, p: [.8, '#857d70', 'fine'], a: strips(n) }];
const fins = (x, z, n) => [x, z, 0, '#aaa89c', { g: .5, m: 'fine', G: '', U: Array(4).fill(`w${n}:1.5`), t: '#aaa89c', f: GAL, e: Array.from({ length: n + 1 }, (_, i) => [Math.max(0, i / n - .006), Math.min(1, i / n + .006), 0, 3, '#b9b7ab', 0, 1, 'fine', .4]) }];
Object.assign(T, {
  192511337: [bay(476, -231.2, 4, 'W.14:1.1#ebebe6 W.42:1.1#ebebe6 D.85:1.1#23302a'), bay(475.2, -222.2, 3, 'W.17:1.1#ebebe6 W.5:1.1#ebebe6 W.83:1.1#ebebe6'), bay(466.4, -224.2, 4, 'W.14:1.1#ebebe6 W.38:1.1#ebebe6 W.62:1.1#ebebe6 W.86:1.1#ebebe6')],
  192511338: [bay(468.2, -242, 4, 'D.12:1.1#23302a W.38:1.1#ebebe6 W.63:1.1#ebebe6 W.88:1.1#ebebe6'), bay(458.6, -242.3, 3, 'W.17:1.1#ebebe6 W.5:1.1#ebebe6 W.83:1.1#ebebe6')],
  192511360: [[443, -270.3, 0, '#aaa89c', { g: .5, m: 'fine', G: '', U: ['0'] }], fins(409.4, -266.6, 22), fins(409.8, -276.4, 22)],
  1190015477: [
    [430.6, -470.8, 0, '#d3cfc3', { g: 3.3, gm: 'ashlar', gc: '#8f8472', G: 'W.2:1.1#1f3d30 W.5:1.1#1f3d30 D.8:1.1#1f3d30', U: ['w3:1.05', 'w3:1.05'], t: 's', f: '#26302c' }],
    [427.7, -465, 0, '#b8ad95', { g: 3, G: 'M.82:1.6#2a5f94', U: ['0'], t: '#b8ad95' }]],
  1557635760: [439.5, -477.1, 0, '#7c786f', { g: 5, m: 'rubble', G: 'D.62:1.1#5a2f28 G.82:2.6#5a2f28', U: [], t: 's' }]
});
const SMALL = [[269.2, 334.96], [263.67, 337.92]], LOW = 1267684171, TERRACE = 260.3, GLASS = [[-134.78, -205.42], [-118.37, -202.31]];
// Slab paving round the low building with the arched door
export const ensinanzaCorner = [320, 262, 324.5, 244.5, 328.5, 245, 336.8, 252.2, 334.4, 257.6, 326, 263.5];
export const planCorners = W => { planTerrace(W, T); for (const q of W.barriers) if (q.p.some((v, i) => i % 2 === 0 && Math.hypot(v - 219.9, q.p[i + 1] + 352.4) < .5)) { q.m = 'rubble'; q.k = 'wall'; q.h = 1.1; }
  const low = W.buildings.find(b => b.id === LOW); if (low) { const was = low.skip, edge = on(SMALL); low.h = TERRACE + 3 - low.y; low.k = 'old'; low.look = { m: 's', up: 'w', f: 'k', plain: 1 }; low.fit = low.done = 1; low.skip = s => edge(s) || !!was?.(s); const [p, q] = SMALL, l = Math.hypot(q[0] - p[0], q[1] - p[1]), tx = (q[0] - p[0]) / l, tz = (q[1] - p[1]) / l; for (let u = -.9; u < l; u += .4) for (const w of [1, 2.2, 3.4]) W.disc(p[0] + tx * u - tz * w, p[1] + tz * u + tx * w, .3); } };
// Canopy of the café: dark slab with a thin edge, hung from the wall
function cafe(B, K, W, c) {
  const f = Frame.wall(B, 120, 402.9, 130.1, 397.9, W.ground(125, 401.5)); f.box('metal', .2, 4.02, 0, f.length - .1, 4.2, 1.9, lin('#23211f'), ''); for (const u of [.24, .55, .83]) f.box('glass', u * f.length - .6, 3.96, 1.05, u * f.length + .6, 4.02, 1.2, [1, .75, .4, 1], '');
}
// Single-storey house beside the church of the Mercedarias, on the terrace above the street: door on the left, one window
function small(B, K, W, c) {
  const f = Frame.wall(B, ...SMALL[0], ...SMALL[1], TERRACE).shift(0, 0, .03), L = f.length, R = random(LOW), way = H(L * .3, .05, 1, 2.05), look = H(L * .7, .85, .95, 1.35), leaf = lin('#2f4a40'); K.c = c;
  wall(f, 'ashlar', 0, L, -3, 3, [way, look], c, { depth: .3 }); door(f, way, leaf, R); sash(f, look, leaf, R, { rows: 3 }); surround(f, way, c, .16, .03, false); surround(f, look, c, .16, .03); f.box('trim', 0, 2.88, 0, L, 3, .22, c);
  // Ground in front of it, held by a rubble wall, with the steps up from the pavement beside the terrace of the church
  const moss = lin('#77776a', .5), D = 3.7, u0 = 2.15, low = Math.min(...[0, .5, 1].map(t => { const p = f.p(L * t, 0, D + .2); return W.ground(p[0], p[2]); })) - TERRACE - .3, foot = (() => { const p = f.p(1.2, 0, D + .4); return W.ground(p[0], p[2]) - TERRACE; })(), n = Math.max(3, Math.round(-foot / .19));
  f.box('rubble', u0, low, 0, L - .1, .02, D, moss, ''); f.box('slabs', u0, .02, .05, L - .1, .05, D - .4, c, ''); f.box('rubble', u0, 0, D - .4, L - .1, .42, D, moss, ''); f.box('trim', u0 - .04, .42, D - .45, L - .06, .52, D + .05, moss, ''); f.box('slabs', -1.2, low, 0, u0, .04, D - n * .32, c, '');
  for (let i = 0; i < n; i++) f.box('trim', -1.2, low, D - (i + 1) * .32, u0, foot * (n - i - 1) / n, D - i * .32, c, '');
}
const some = ids => Object.fromEntries(ids.map(i => [i, T[i]])), group = (ids, more) => { const t = some(ids); return (B, K, W, c) => { terrace(B, K, W, c, t); more?.(B, K, W, c); }; };
// The parts by place: each is built around its own point and hidden far away from it
export const cornerParts = [[group([192526806, 192526803], cafe), 128, 398, STONE], [group([1189761930]), 206, -345, STONE], [group([186886755]), -210, -245, SLAB], [group([], small), 267, 338, '#968c7a'], [group([192511337, 192511338, 192511360]), 462, -240, GREY], [group([1190015477, 1557635760]), 436, -470, STONE]];
