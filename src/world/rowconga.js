// Rúa da Conga: the wall of the garden of San Paio de Antealtares and the white building above Praza da Fonte Sequelo, and Rúa de Fonseca, south side from Rúa do Franco to Rúa da Raíña, from panoramas of 15 October 2026 on Mapillary. Rows as in groundfloor.js.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { twig } from './dressing.js';
import { drawGroundFloors, groundFloors } from './groundfloor.js';
import { random } from './houses.js';
import { planTerrace } from './terrace.js';
const WHITE = '#e9e8e3', W = '#e6e3db', CREAM = '#e4dccd', STONE = '#9c917d', MAROON = '#4a211d', G = (p, q) => [.02, .98, p, q, WHITE, .6];
const F = groundFloors([
  // White building between the two arms of the street, above the square
  [539989571, 234.2, 73.9, 19.9, 2.9, 'W.12:.85 D.3:1.35#23322c W.47:1.15 W.73:1.1', { m: 'p', p: WHITE, l: WHITE, U: ['w4:.95'], at: [[.14, .31, .49, .74]], f: '#39434a', a: [[.975, 1, 0, 8.6, STONE, 'ashlar']] }],
  [539989571, 235.7, 88.2, 17.9, 2.2, '', { m: 'p', p: WHITE, l: WHITE, U: ['w4:.95,.95,.95,.5', 'w3:.95'], at: [[.22, .55, .76, .9], [.24, .56, .86]], apron: 1, f: '#39434a', a: [[0, .02, 0, 8.6, STONE, 'ashlar'], [0, 1, 1.95, 2.15, STONE, 'ashlar']] }],
  // Rúa de Fonseca, from Rúa do Franco to Rúa da Raíña
  [193117469, 43, 88.9, 2.7, 3.6, 'O.5:1.15', { p: CREAM, U: ['b1:1.1'], f: '#25552f' }],
  [193117469, 49.5, 87.2, 11.2, 3.6, 'O.36:1.2 S.6:2.2#c9a13f S.85:1.2#c9a13f', { p: CREAM, U: ['r3:1.1'], at: [[.37, .61, .84]], f: '#25552f' }],
  [193117497, 59.8, 86, 9.5, 3.1, 'S.2:1.55#1f3a2c O.53:1.2 R.85:1.2#b3203f', { p: CREAM, l: CREAM, base: [.75, STONE, 'ashlar'], U: ['r3:1.1', 'w3:1'], at: [[.2, .53, .85], [.2, .53, .85]] }],
  [193117499, 70.7, 84.7, 12.5, 3.1, 'O.24:1.35 O.53:1.3 S.85:1.35#33373a', { p: CREAM, l: CREAM, base: [.75, STONE, 'ashlar'], U: ['r3:1.1', 'w3:1'], at: [[.24, .53, .83], [.24, .53, .83]], a: [[0, .06, 0, 11, STONE, 'ashlar']] }],
  [193319772, 85.3, 82.5, 3.4, 2.9, '', { m: 'p', p: W, l: W, U: ['w1:1', 'w1:.9'], at: [[.32], [.32]], apron: 1, a: [[.1, .62, .9, 2.4, '#c4c1b8', 'plaster']] }],
  [193319772, 82.6, 85.1, 5.8, 2.9, 'D.3:1.5#8f2320', { m: 'p', p: W, l: W, U: ['w1:1', 'w1:.9'], at: [[.42], [.42]], apron: 1 }],
], STONE);
// The garden of the monastery lies high above the street behind a rendered wall with a level top; its height comes from two of the panoramas (11 m at the corner, 14 m at the monastery)
const LINE = [[194.89, 70.13], [225.86, 75.14], [233.73, 65.82]], TOP = 275.6, lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; };
F.T[206761] = [184.6, 68.6, 0, '#9d9078', { g: 15, m: 'ashlar', G: '', U: ['w5:1.1', 'w5:1.1'], t: 's' }];
export function planRowConga(W) {
  planTerrace(W, F.T); W.barriers = W.barriers.filter(b => !(b.k === 'wall' && Math.hypot(b.p[0] - LINE[0][0], b.p[1] - LINE[0][1]) < .1));
  W.trees = W.trees.filter(([x, z]) => !(x > 198 && x < 234 && z > 62 && z < 76)); // weeds on the wall in the height survey; no tree shows above it in the panoramas
  for (let i = 1; i < 3; i++) { const [a, b] = [LINE[i - 1], LINE[i]], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1])); for (let k = 0; k <= n; k++) W.disc(a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n, .5); }
}
export function rowConga(B, K, W, c) {
  drawGroundFloors(B, K, W, c, F); const R = random(206761), MOSS = ['#56652f', '#6d7038', '#8a8048'].map(h => lin(h));
  for (let i = 1; i < 3; i++) { const [a, b] = [LINE[i - 1], LINE[i]], f = Frame.wall(B, ...a, ...b, 0), L = f.length, N = Math.ceil(L / 2), at = u => { const p = f.p(u, 0, .6); return W.ground(p[0], p[2]); }, back = Frame.wall(B, ...b, ...a, 0).shift(0, 0, .7);
    // Rough dark foot that follows the slope, smoother render above it
    for (let k = 0; k < N; k++) { const u = L * k / N, v = L * (k + 1) / N, y = at(u), z = at(v), low = lin('#77756f'), high = lin('#a3a19a'); B.quad('plaster', f.p(u, y - 1, .05), f.p(v, z - 1, .05), f.p(v, z + 2.3, .05), f.p(u, y + 2.3, .05), u, 0, v, 3.3, low, f.n); B.quad('plaster', f.p(u, y + 2.3, .05), f.p(v, z + 2.3, .05), f.p(v, z + 2.3, 0), f.p(u, y + 2.3, 0), u, 0, v, .05, low, [0, 1, 0]); B.quad('plaster', f.p(u, y + 2.3, 0), f.p(v, z + 2.3, 0), f.p(v, TOP, 0), f.p(u, TOP, 0), u, y + 2.3 - 260, v, TOP - 260, high, f.n); }
    back.box('plaster', 0, 262, -.02, L, TOP, 0, lin('#a3a19a'), ''); f.box('trim', -.05, TOP, -.75, L + .05, TOP + .16, .1, c, '');
    // Weeds along the coping
    if (K.fine !== false) for (let u = .3; u < L; u += .22 + R() * .5) { const h = .08 + R() * .28, m = MOSS[Math.floor(R() * 3)], w = -.1 - R() * .4; K.c = m; for (let q = 0; q < 3; q++) K.rod(f, [u + q * .05, TOP + .15, w], [u + q * .05 + (R() - .5) * .16, TOP + .15 + h * (.7 + R() * .5), w + (R() - .5) * .12], .012, 'paint', 3); } K.c = c; }
  { // Ferns in the joints of the monastery wall, bundle of pipes, one-way sign, and the two containers at the foot of the garden wall
    const a = [174.4, 67.05], b = LINE[0], f = Frame.wall(B, ...a, ...b, W.ground(...b)), L = f.length, G = ['#4c6b34', '#5d7a3c', '#6b7a45'].map(h => lin(h, .4)); for (let i = 0; i < 46; i++) { const u = (1 - Math.pow(R(), 1.5)) * L, v = 1.2 + R() * 8, r = .1 + R() * .2, n = K.fine !== false ? 16 : 6; for (let k = 0; k < n; k++) twig(B, f.p(u + (R() - .5) * r * 2, v + (R() - .6) * r * 2, .05 + R() * r), f.t, [0, 1, 0], f.n, G[k % 3], R, .07 + R() * .07); }
    for (let k = 0; k < 4; k++) K.rod(f, [L - 1.4 + k * .07, 0, .06], [L - 1.4 + k * .07, 7.5 + k * .3, .06], .025, 'paint', 5, lin(k % 2 ? '#8d9294' : '#54585a')); f.box('paint', L - 1.55, 7.4, 0, L - 1, 8.1, .2, lin('#85898a'), '');
    const sign = f.shift(L - 9.5, 0, .5), y = W.ground(sign.p(0, 0)[0], sign.p(0, 0)[2]) - f.o[1]; K.rod(sign, [0, y, 0], [0, y + 2.75, 0], .03, 'paint', 6, lin('#9a9d9e')); K.rod(sign, [0, y + 2.45, .03], [0, y + 2.45, .05], .29, 'paint', 20, lin('#e6e8ea')); K.rod(sign, [0, y + 2.45, .04], [0, y + 2.45, .056], .265, 'paint', 20, lin('#1f4f9c')); sign.box('paint', -.15, y + 2.42, .05, .07, y + 2.48, .062, lin('#eceeef'), ''); B.poly('paint', [[.18, y + 2.45], [.05, y + 2.55], [.05, y + 2.35]].map(p => sign.p(...p, .061)), [[0, 0], [1, 0], [1, 1]], lin('#eceeef'), f.n);
    for (const [u, lid] of [[7.2, '#8b8f90'], [8.5, '#d9b92c']]) { const w = Frame.wall(B, ...LINE[0], ...LINE[1], 0), p = w.p(w.length - u, 0, .75), q = new Frame(B, [p[0], W.ground(p[0], p[2]), p[2]], w.t, w.n), body = lin('#9b9d9b'); q.box('paint', -.52, .22, -.42, .52, 1.02, .42, body, ''); q.box('paint', -.58, 1.02, -.48, .58, 1.12, .48, lin(lid), ''); q.box('paint', -.55, 1.12, -.4, .55, 1.2, .3, lin(lid), ''); for (const s of [-1, 1]) for (const t of [-1, 1]) { K.rod(q, [s * .42 - .03, .1, t * .32], [s * .42 + .03, .1, t * .32], .1, 'paint', 10, lin('#242526')); } W.disc(p[0], p[2], .6); } }
}
