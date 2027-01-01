// Rúa do Preguntoiro from Praza de Cervantes to the lane of San Paio, and the corner with Ruela de Altamira: ground floors opening by opening from street pictures
// of 2015 and 2017 on Mapillary, upper floors from the 1997 elevations in fronts.js. Format of the rows in groundfloor.js.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { drawGroundFloors, groundFloors } from './groundfloor.js';
import { random } from './houses.js';
import { text } from './lettering.js';
import { sign } from './ruaraina.js';
import { planTerrace, rowsOf } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; };
const STONE = '#948a77', DARK = '#202325', GREEN = '#1c3a2e', WINE = '#3a1a17', PALE = '#dfe2de', WOOD = '#6a3a20';
const ROWS = [
  // East side from the north: the bank with boarded windows, the shoe shop, pilasters, the two arches of the green shop, the sweet shop
  [1235070726, 260.7, -38.5, 8.3, 3.7, `D.12:1${DARK} S.44:1.3${PALE} D.8:1.5${DARK}`],
  [193150699, 262.1, -33.1, 2.9, 3.7, `S.5:1.9${PALE}`],
  [193150704, 263.4, -28.4, 6.7, 3.8, `S.17:1.2${DARK} O.45:1.3 S.75:2.1${DARK}`, { a: [[.04, .96, 3.3, 3.72, '#1b1c1d', 'paint']] }],
  [193150703, 265.3, -20.8, 8.9, 3.7, `D.12:1.1${DARK} S.37:1.2${DARK} D.62:1.1${DARK} S.87:1.2${DARK}`, { a: [[0, .03, 0, 3.6, '#a1967f', 'ashlar'], [.23, .26, 0, 3.6, '#a1967f', 'ashlar'], [.48, .51, 0, 3.6, '#a1967f', 'ashlar'], [.73, .76, 0, 3.6, '#a1967f', 'ashlar']] }],
  [193150722, 266.8, -15, 3.1, 3.6, `M.5:1.3${DARK}`],
  [193150698, 267.8, -10.9, 5.4, 3.7, `D.25:1${WINE} S.69:1.7#5a2f24`],
  [193150711, 269.2, -5.5, 5.6, 3.7, `D.17:.95${DARK} S.48:1.1${PALE} O.82:1.2`],
  [193150715, 270.6, -.1, 5.4, 3.8, `Y.32:1.7${GREEN} Y.82:1.35${GREEN}`],
  [193150717, 271.7, 3.9, 2.9, 3.6, `D.5:1.5${GREEN}`],
  [193150702, 274.6, 10.6, 5.8, 3.6, `D.2:1.15${GREEN} R.68:2.1${GREEN}`],
  // West side from the south
  [193133667, 270.2, 16.7, 4.7, 3.8, `D.17:.95${DARK} Y.64:1.9${DARK}`],
  [193133665, 270.2, 12.6, 3.6, 3.7, `S.3:1.25${PALE} D.77:1${WOOD}`],
  [193133692, 267.8, 7.9, 6.5, 3.7, `S.22:1.2${DARK} D.5:1.1#4a1f1c S.82:1.6#1d3a4a`, { n: [[.69, .95, 2.9, 3.35, '#1f5f86']] }],
  [193133681, 266.4, 2.5, 4.5, 3.6, `D.3:1${DARK} S.72:1.2${DARK}`],
  [193133661, 265.1, -2.1, 5.1, 3.6, `S.25:1.2${WINE} D.68:1.3${WINE}`],
  [193133633, 262.9, -13.1, 5.9, 3.7, `D.17:1${DARK} S.6:2.4#5f7a6c`],
  [1256351398, 261.3, -18.7, 5.8, 3.6, `S.3:1.6${PALE} D.75:1.2${PALE}`],
  [193133630, 259.6, -24.2, 5.7, 4, `M.14:1.05${DARK} S.5:2.1${DARK} D.87:1.1${DARK}`, { c: '#a39a88' }],
  [193133677, 256.4, -33, 12.9, 3.7, `D.08:1.1${DARK} S.25:1.2${DARK} D.42:1.1${DARK} S.59:1.2${DARK} D.74:1${DARK} Y.9:1.6#1f2a25`],
  // The house in the fork of Altamira and Caldeirería, and the long side of the house opposite
  [193310672, 274.7, 97.4, 5.6, 3.7, `Y.18:1.35${PALE} Y.5:1.5#a89a70 Y.82:1.35${PALE}`],
  [193310672, 277.8, 94.9, 7.7, 3.7, `Y.26:1.6${GREEN} Y.74:1.6${GREEN}`], [193310672, 285.2, 96.4, 7.3, 3.7, `Y.26:1.6${GREEN} Y.74:1.6${GREEN}`], [193310672, 291.5, 98.6, 6.1, 3.7, `D.28:1.2${GREEN} S.7:1.6${GREEN}`],
  [193150705, 274.1, 88, 8.3, 3.8, `S.25:1.6${DARK} D.72:1.2${DARK}`],
  [193150705, 286.7, 94.5, 25.8, 3.8, `S.07:1.5${DARK} S.18:1.6${DARK} M.28:1.3${DARK} D.4:1.1${DARK} S.52:1.3${DARK} D.64:1.1${DARK} S.77:1.3${DARK} D.9:1.1${DARK}`, { n: [[.14, .22, 2.85, 3.5, '#8c2b22']] }],
];
const F = groundFloors(ROWS, STONE);
export const planPreguntoiroNorte = W => planTerrace(W, F.T);
export function preguntoiroNorte(B, K, W, c) {
  drawGroundFloors(B, K, W, c, F); K.c = c; const R = random(63);
  const at = (id, i = 0) => { const b = W.buildings.find(b => b.id === id), { e } = rowsOf(b, F.T)[i], y = Math.min(W.ground(...e[0]), W.ground(...e[1])), f = Frame.wall(B, ...e[0], ...e[1], y); return [f, f.length, u => { const p = f.p(u, 0, .5); return W.ground(p[0], p[2]) - y; }]; };
  { const [f, L, g] = at(193133677), u = L * .97; sign(K, f, u, g(u) + 3, 1.05, .7, '#1b1e1d', [['AGARIMO', .1, .56, .16], ['CAFE PUB', .16, .16, .12]]); }
  { const [f, L, g] = at(193133661), u = L * .95; sign(K, f, u, g(u) + 2.9, .5, 1.9, '#5a1f22', [['CHO', .12, .74, .17], ['CO', .25, .52, .17], ['LA', .25, .3, .17], ['TE', .25, .08, .17]]); }
  { const [f, L, g] = at(1256351398), u = L * .5, v = g(u) + 3.3; f.box('iron', u - .015, v + .68, 0, u + .015, v + .71, 1.15, lin('#1f2122'), ''); for (const s of [-1, 1]) { const q = f.shift(u + s * .03, v + .33, .68).turn(s * Math.PI / 2), P = Array.from({ length: 24 }, (_, i) => { const a = i / 24 * Math.PI * 2; return [Math.cos(a) * .44, Math.sin(a) * .32]; }); B.poly('paint', P.map(([x, y]) => q.p(x, y, 0)), P, lin('#1c1d1e'), q.n); for (let i = 0; i < 24; i++) { const a = P[i], b = P[(i + 1) % 24]; K.rod(q, [a[0] * .88, a[1] * .86, .008], [b[0] * .88, b[1] * .86, .008], .008, 'paint', 4, lin('#d8d6cc')); } } }
  // Sweet shop: white board with one coloured letter under the other
  { const [f, L, g] = at(193150702), u = L * .385, v = g(u) + .55; f.box('paint', u - .17, v, 0, u + .17, v + 2.5, .04, lin('#ecebe6'), ''); [...'GOLOSINAS'].forEach((s, i) => text(K, f, s, u - .075, v + 2.5 - (i + 1) * .27, .2, { w: .05, r: .022, c: lin(['#7b3f98', '#2f6db5', '#2a9d8f', '#4c9f3a', '#d9a520', '#e07b28', '#c63d3d', '#8c3fa0', '#7b3f98'][i]) })); }
  // Shoe shop: letters on iron arms over the door
  { const [f, L, g] = at(193150704), v = g(L * .5) + 3.9; for (let i = 0; i < 5; i++) { const u = L * (.12 + .19 * i); K.rod(f, [u, v + .5, 0], [u, v, 1], .018, 'iron', 5); } f.box('iron', L * .1, v - .02, .98, L * .9, v + .02, 1.02, lin('#3a3f42'), ''); text(K, f, 'CALZADOS', L * .14, v + .03, .42, { w: 1.02, r: .035, c: lin('#c9b26a') }); }
  // Flower baskets on the pier of the green shop
  { const [f, L, g] = at(193150715); for (const [p, y] of [[.53, 2.25], [.64, 2.5]]) { const u = L * p, v = g(u) + y; f.lathe('wood', [[0, 0], [.1, 0], [.15, .24], [.12, .24], [0, .2]], u, v, .18, 8, lin('#5d5a52')); for (let i = 0; i < 16; i++) { const a = R() * 6.28, r = R() * .2; f.box('paint', u + Math.cos(a) * r - .03, v + .22 + R() * .14, .18 + Math.sin(a) * r * .8, u + Math.cos(a) * r + .03, v + .28 + R() * .14, .24 + Math.sin(a) * r * .8, lin(i % 4 ? '#47703a' : '#c8467f'), ''); } } }
}
