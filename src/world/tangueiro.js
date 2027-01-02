// Restaurant at Rúa da Ponte de San Lázaro 10, on the Camino, from a photograph in a business directory and panoramas of August 2026: red base, painted names on the street front and the east gable, hanging sign, flower boxes of the terrace.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { hedge } from './dressing.js';
import { text } from './lettering.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, RED = lin('#7a3632'), NAME = lin('#b83a2c'), DARK = lin('#22262b'), PALE = lin('#d9d6ce'), LEAF = lin('#8a9c66', .3);
const RING = [[3006.2, -645.6], [3005.8, -654.6], [3022.5, -655.4], [3023.2, -644.8]];
export function planTangueiro(W) {
  const b = W.buildings.find(b => b.id === 878857327), up = 1.9 / .44; b.roof = { v: [3005.8, -654.6, 0, 3022.5, -655.4, 0, 3023.1, -642.8, 0, 3009.6, -642.1, 0, 3022.8, -649.6, up, 3006, -649, up], p: [[0, 1, 4, 5], [2, 3, 5, 4]] }; for (const [x, z] of [[3025.6, -655.9], [3028.2, -655.9], [3030.8, -655.9]]) W.disc(x, z, .9);
}
export function tangueiro(B, K, W, c) {
  K.c = c; const side = (i, j) => { const f = Frame.wall(B, ...RING[j], ...RING[i], Math.min(W.ground(...RING[i]), W.ground(...RING[j]))); return [f, f.length]; };
  for (const [i, j] of [[0, 1], [1, 2], [2, 3]]) { const [f, L] = side(i, j); f.box('plaster', -.03, -1, 0, L + .03, .62, .035, RED, ''); }
  // The name painted on the street front and on the east gable, with a second line in black, and round lamps on rods below the eave
  for (const [p, q, r] of [[[3022.5, -655.4], [3023.1, -642.8], [3022.8, -649.6]], [[3009.6, -642.1], [3005.8, -654.6], [3006, -649]]]) { const b = W.buildings.find(b => b.id === 878857327), y = b.y + b.h, P = [[q[0], y, q[1]], [p[0], y, p[1]], [r[0], y + 1.85, r[1]]].map(v => v); const w = Math.hypot(p[0] - q[0], p[1] - q[1]), o = [(p[1] - q[1]) / -w, 0, (p[0] - q[0]) / w]; if (o[0] * (r[0] - 3014) < 0) o.forEach((v, i) => o[i] = -v); for (const T of [P, [P[1], P[0], P[2]]]) B.poly('plaster', T, [[w, y], [0, y], [w / 2, y + 1.85]], lin('#d6cba8', .4), o); }
  const e = side(1, 2)[0], f = side(2, 3)[0], BIG = { w: .015, r: .075, c: NAME, gap: .16 }; text(K, e, 'O TANGUEIRO', 3.3, 3.12, .7, BIG); text(K, f, 'O TANGUEIRO', 3.1, 2.95, .66, BIG); text(K, f, 'A FEIRA DO PULPO', 3, 4.15, .36, { w: .012, r: .014, c: DARK, slant: .25 }); text(K, f, 'O TANGUEIRO', 3.6, 5.5, .34, { ...BIG, r: .03 });
  for (const u of [5.1, 7.3, 10.1, 12.2]) { K.rod(e, [u, 5.85, .12], [u, 5, .3], .012, 'iron', 5, DARK); e.lathe('iron', [[.17, 0], [.16, .05], [.06, .14], [.02, .2]], u, 4.82, .3, 10, DARK); }
  for (const x of [3025.6, 3028.2, 3030.8]) { const z = -655.9, q = new Frame(B, [x, W.ground(x, z), z], [1, 0, 0], [0, 0, 1]); q.box('trim', -1, 0, -.22, 1, .42, .22, PALE, ''); hedge(q, .9, .2, .78, .16, LEAF, [1, 1]); hedge(q.shift(-.9, 0, 0), .9, .2, .7, .16, LEAF, [1, 1]); }
  const g = side(1, 2)[0]; g.box('iron', .3, 5.15, 0, .36, 5.21, 1.7, DARK, ''); g.box('paint', .28, 3.7, .35, .38, 5.12, 1.65, DARK, ''); for (const v of [4.7, 4.4, 4.1]) for (const s of [.27, .385]) g.box('paint', s, v, .6, s + .01, v + .12, 1.4, PALE, '');
}
