// Rúa da Conga: the wall of the garden of San Paio de Antealtares and the south side from the lane to Praza da Fonte Sequelo, and Rúa de Fonseca, south side from Rúa do Franco to Rúa da Raíña, from panoramas of 15 October 2026 on Mapillary. Rows as in groundfloor.js.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { drawGroundFloors, groundFloors } from './groundfloor.js';
import { random } from './houses.js';
import { planTerrace } from './terrace.js';
const WHITE = '#e9e8e3', W = '#e6e3db', CREAM = '#e4dccd', STONE = '#9c917d', MAROON = '#4a211d', G = (p, q) => [.02, .98, p, q, WHITE, .6];
const F = groundFloors([
  // Rúa da Conga, from the lane up to the square
  [193141453, 193.6, 74.8, 9.4, 3.2, `D.2:1.15${MAROON} D.5:1.15${MAROON} V.8:1.15${MAROON}`, { m: 'p', p: W, l: W, base: [.75, STONE, 'ashlar'], U: ['r3:1.05', '0'], y: [G(1, 1)], a: [[.95, 1, 0, 7, STONE, 'ashlar']] }],
  [193141459, 200.6, 76, 4.8, 3.2, `O.3:1.05 W.6:.95 W.87:.85`, { m: 'p', p: W, U: ['r2:.9', '0', '0'], at: [[.42, .75]], y: [G(1, 2)] }],
  [193141454, 206.2, 77.4, 6.9, 3.1, `D.2:1.15${MAROON} S.5:1.15#2c3b36 D.8:1.15${MAROON}`, { m: 'p', p: '#c9c8c3', U: ['r3:.95', '0', '0', '0'], y: [G(1, 3)] }],
  [193141461, 211.3, 79, 3.7, 3.1, `D.28:1#3e2a1c D.73:1${MAROON}`, { U: ['r2:.95', 'r2:.9', '0', '0'], B: [1], y: [G(2, 3)] }],
  [193141442, 217.3, 81.5, 9.2, 3.7, `d.18:1.15${MAROON} D.5:1.2${MAROON} D.82:1.2${MAROON}`, { m: 'p', p: W, l: W, base: [1.3, STONE, 'ashlar'], U: ['b3:1.15', 'b3:1.05', 'w3:.95'], a: [[0, 1, 3.55, 3.95, STONE, 'ashlar']] }],
  [193141442, 224.8, 84.8, 7.2, 3.7, `d.17:1.15${MAROON} d.5:1.2${MAROON} S.83:1.35${MAROON}`, { m: 'p', p: W, U: ['b3:1.15', 'b3:1.05', 'w3:.95'], a: [[0, 1, 3.55, 3.95, STONE, 'ashlar']] }],
  [193141442, 227.6, 92.1, 7.9, 3.6, `S.2:1.1${MAROON} S.48:1.1${MAROON} d.8:1.6${MAROON}`, { m: 'p', p: W, l: W, base: [.6, STONE, 'ashlar'], U: ['b2:1.3', '0', '0'], y: [G(1, 2)] }],
  [193141442, 216.3, 100.3, 6.3, 3.6, `R.3:1.4#33473c S.72:1.3${MAROON}`, { m: 'p', p: W, U: ['r2:1.15', 'r2:1.05', 'w2:.95'], a: [[0, 1, 3.45, 3.85, STONE, 'ashlar']] }],
  [193141442, 220.3, 97.3, 5.2, 3.6, 'W.5:1', { m: 'p', p: W, U: ['r2:1.15', 'r2:1.05', 'w2:.95'], a: [[0, 1, 3.45, 3.85, STONE, 'ashlar']] }],
  [193141442, 223.7, 95.4, 6.6, 3.3, 'D.28:1.15#1f3a2e W.72:1.05', { m: 'p', p: W, U: ['r2:1.15', 'r2:1.1', 'w2:1', 'w2:.9'], a: [[0, 1, 3.2, 3.5, STONE, 'ashlar']] }],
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
}
