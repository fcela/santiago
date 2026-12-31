// Lower Rúa das Trompas, from street pictures of November 2017 on Mapillary: the north side from the hotel's white houses down to no. 19, and in the convent wall opposite
// the iron gate, a small door, the green metal gate and the lanterns; concrete roadway, slab pavement, handrail along the kerb. Format of the table in terrace.js.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { lantern } from './palaces.js';
import { planTerrace, terrace } from './terrace.js';
const lin = (h, a = .3) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; };
const GAL = '#ebebe6', WHITE = '#dfe0dd', GRANITE = '#a8a294', BASE = '#8d8779', MOULD = '#75726a', DARK = '#26292b';
const T = {
  485422540: [444.4, 184.4, 0, WHITE, { g: 3.3, G: 'D.12:1.1#2b2a28 W.38:1#26292b D.64:1.1#3a2c25 W.87:1#26292b', U: ['w4:1', 'w4:1'], t: 's', f: '#4f7288', p: [.7, BASE, 'fine'] }],
  485422538: [455.6, 187.8, 0, '#e2e3e1', { g: 3.2, G: 'D.16:1.2#3a2c25 W.42:1.1#26292b W.64:1.1#26292b d.88:1.2#e4e4e0', U: ['w4:1.05', 'w4:1.05'], t: 's', f: GAL, p: [.5, BASE, 'fine'] }],
  204417118: [465.1, 190.6, 0, '#d3d7d8', { g: 3.2, G: 'D.2:1.1#26292b W.52:1#26292b D.82:1.1#26292b', U: ['w3:1', 'w3:1'], t: 's', f: GAL }],
  // Cream house, nos. 13 and 15: four openings below, three tall windows on small stone ledges above
  485422539: [472.8, 192.9, 6.7, '#cfcbbd', { g: 3.2, G: 'D.15:1.1#4a3a2c W.42:.75#4a3a2c D.63:.95#1f4a3a B.86:.85#26292b', U: ['r3:.95'], t: 's', f: '#d3d3ce' }],
  // Granite house with the garage
  485422541: [481.1, 195.4, 7.3, GRANITE, { g: 3.4, m: 'fine', G: 'D.12:1#3a2c25 W.3:1#26292b G.68:3#33261f', U: ['r4:1'], t: 's', f: DARK }],
  // Long low building: stained old plaster, one metal door near its upper end
  485422542: [494.6, 199.5, 5, MOULD, { g: 5, G: 'M.12:1.7#4a5560', U: [], t: '#75726a', p: [.9, '#5a5751', 'plaster'] }],
  485422543: [506.9, 203.1, 6.9, GRANITE, { g: 3.4, m: 'fine', G: 'D.14:.95#e6e6e2 B.68:1.3#ebebe6', U: ['w2:1.1'], t: 's', f: GAL }],
  485422544: [
    [513.7, 205.2, 6.9, '#b9b5a8', { g: 3.4, m: 'fine', G: 'D.2:.95#3a2c25 W.65:1.2#26292b', U: ['r2:1.05'], t: 's', f: DARK }],
    [518.8, 201.1, 0, '#b9b5a8', { g: 3.4, m: 'fine', gm: 'fine', G: '', U: ['0'] }]]
};
const WALL = [[385.55, 173.23], [434.45, 187.25], [514.05, 211.31]], HOUSES = [[395.11, 169.62], [427.26, 179.26], [444.4, 184.4], [513.7, 205.2]], OUT = [-.287, .958], KERB = HOUSES.map(p => [p[0] + OUT[0] * 1.9, p[1] + OUT[1] * 1.9]);
// Roadway beside the wall and pavement beside the houses, as rings for the ground
export const trompasRoad = [...KERB, ...WALL.slice().reverse()].flat(), trompasPavement = [...HOUSES, ...KERB.slice().reverse()].flat();
const RAILS = [[471, 485], [499, 511]], kerb = x => { const [a, b] = KERB.slice(2), t = (x - a[0]) / (b[0] - a[0]); return [x, a[1] + (b[1] - a[1]) * t]; };
export function planRowTrompas(W) { planTerrace(W, T); // The height survey has crowns that hang over the street; their trunks are moved into the garden behind the wall
  for (const t of W.trees) { const i = t[0] < WALL[1][0] ? 0 : 1, [a, b] = [WALL[i], WALL[i + 1]], d = t[1] - a[1] - (b[1] - a[1]) * (t[0] - a[0]) / (b[0] - a[0]); if (t[0] > WALL[0][0] + 2 && t[0] < WALL[2][0] && d > -5.5 && d < 2) t[1] += 2.2 - d; }
  for (const [a, b] of RAILS) for (let x = a; x <= b; x += .5) W.disc(...kerb(x), .12); }
export function rowTrompas(B, K, W, c) {
  terrace(B, K, W, c, T); const IRON = lin('#1d2021'), CONCRETE = lin('#9a978f', .6), GREEN = lin('#1d3a33'), PAINT = lin('#c9cac6'); K.c = IRON;
  // A stretch of the convent wall around x, seen from the street; its frame stands on the ground there
  const at = (x, w) => { const i = x < WALL[1][0] ? 0 : 1, [a, b] = [WALL[i], WALL[i + 1]], z = v => a[1] + (b[1] - a[1]) * (v - a[0]) / (b[0] - a[0]), k = w / 2 * .958, y = Math.max(W.ground(x - k + .3, z(x - k) - .9), W.ground(x + k + .3, z(x + k) - .9)); return Frame.wall(B, x + k, z(x + k), x - k, z(x - k), y).shift(0, 0, .3); };
  const frame = (f, w, h, j = .28) => { f.box('plaster', -j, -1.2, -.1, 0, h + j, .07, CONCRETE, ''); f.box('plaster', w, -1.2, -.1, w + j, h + j, .07, CONCRETE, ''); f.box('plaster', 0, h, -.1, w, h + j, .07, CONCRETE, ''); f.box('plaster', 0, -1.2, -.1, w, .03, .07, CONCRETE, ''); };
  // Iron gate in two parts with a post between them
  { const w = 3.6, h = 2.9, f = at(442.6, w); frame(f, w, h); f.rect('plaster', 0, 0, w, h, .02, lin('#4b4a40', .7)); f.box('plaster', 1.55, 0, 0, 1.8, h, .08, CONCRETE, '');
    for (const [a, b] of [[0, 1.55], [1.8, w]]) { f.box('metal', a, .02, .03, b, .75, .06, GREEN, ''); for (const v of [.75, 2.1, 2.45, h - .05]) f.box('metal', a, v, .03, b, v + .05, .06, GREEN, ''); for (let u = a + .06; u < b; u += .12) K.rod(f, [u, .7, .05], [u, h, .05], .011, 'iron', 4); for (let u = a + .14; u < b - .08; u += .2) K.rod(f, [u - .06, 2.2, .055], [u + .06, 2.42, .055], .009, 'iron', 4); }
    lantern(f, K, 1.7, h + .35); }
  { const w = .95, h = 2, f = at(424.5, w); frame(f, w, h, .18); f.box('metal', 0, .03, 0, w, h, .03, lin('#2a2b29'), ''); }
  { const w = 2.6, h = 2.75, f = at(489.5, w); frame(f, w, h); f.box('metal', 0, .03, 0, w, h, .02, lin('#1c3f35'), ''); f.box('metal', w / 2 - .02, .03, .02, w / 2 + .02, h, .03, IRON, ''); }
  for (const x of [484, 420]) lantern(at(x, 1), K, .5, 3.3);
  // Zebra crossing uphill of the gate, three bars along the slope
  for (const o of [.75, 1.6, 2.45]) { const x = 438.6 + OUT[0] * o, z = kerb(438.6)[1] + OUT[1] * o; for (let i = 0; i < 5; i++) { const X = x + (i - 2) * .5, Z = z + (i - 2) * .15, y = W.ground(X, Z), d = W.ground(X + .25, Z + .075) - y, q = (u, v) => [X + u * .958 + v * OUT[0], y + (u / .25) * d + .012, Z + u * .287 + v * OUT[1]]; B.quad('paint', q(-.26, .24), q(.26, .24), q(.26, -.24), q(-.26, -.24), 0, 0, .5, .5, PAINT, [0, 1, 0]); } }
  // Handrail on the kerb: two bars, posts with a bent foot
  for (const [a, b] of RAILS) { const n = Math.round((b - a) / 1.45), P = Array.from({ length: n + 1 }, (_, i) => { const [x, z] = kerb(a + (b - a) * i / n); return [x, W.ground(x, z), z]; }), f = new Frame(B, [0, 0, 0], [1, 0, 0], [0, 0, 1]), r = (p, q, k) => K.rod(f, p, q, k, 'iron', 6);
    P.forEach((p, i) => { r([p[0], p[1] - .1, p[2]], [p[0], p[1] + .92, p[2]], .022); r([p[0], p[1] + .16, p[2]], [p[0] - OUT[0] * .2, p[1] + .02, p[2] - OUT[1] * .2], .014); K.ball(f, p[0], p[1] + .93, p[2], .034, 6); if (i) for (const v of [.48, .9]) r([P[i - 1][0], P[i - 1][1] + v, P[i - 1][2]], [p[0], p[1] + v, p[2]], .017); }); }
  // Whitewash over the stains of the long building
  const f = Frame.wall(B, 485.6, 196.8, 503.6, 202.2, W.ground(494.6, 200.5)), wash = lin('#969893', .7), g = u => { const p = f.p(u, 0, 1); return W.ground(p[0], p[2]) - W.ground(494.6, 200.5); };
  for (const [a, b, lo, hi] of [[8, 18.2, 1, 2.9], [4.1, 5.6, 1.1, 2.5], [.4, 1.1, .8, 2.4]]) { const n = Math.round((b - a) * 5), P = []; for (let i = 0; i <= n; i++) { const u = a + (b - a) * i / n; P.push([u, g(u) + lo + .12 * Math.sin(i * 1.1) + .05 * Math.sin(i * 2.9)]); } for (let i = n; i >= 0; i--) { const u = a + (b - a) * i / n; P.push([u, g(u) + hi + .2 * Math.sin(i * .8 + a) + .06 * Math.sin(i * 2.3)]); } for (let i = 0; i < n; i++) { const q = [P[i], P[i + 1], P[2 * n - i], P[2 * n + 1 - i]]; B.poly('plaster', q.map(([u, v]) => f.p(u, v, .012)), q, wash, f.n); } }
  K.c = c;
}
