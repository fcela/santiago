// Restaurant at Rúa da Ponte de San Lázaro 10, on the Camino, from a photograph in a business directory: red base, painted name on the west gable and hanging sign.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, RED = lin('#a5432f'), NAME = lin('#b83a2c'), DARK = lin('#22262b'), PALE = lin('#d9d6ce');
const RING = [[3006.2, -645.6], [3005.8, -654.6], [3022.5, -655.4], [3023.2, -644.8]];
export function tangueiro(B, K, W, c) {
  K.c = c; const side = (i, j) => { const f = Frame.wall(B, ...RING[j], ...RING[i], Math.min(W.ground(...RING[i]), W.ground(...RING[j]))); return [f, f.length]; };
  for (const [i, j] of [[0, 1], [1, 2], [2, 3]]) { const [f, L] = side(i, j); f.box('plaster', -.03, -1, 0, L + .03, .62, .035, RED, ''); }
  // The name in block letters: each letter from strokes in a box .55 wide and .7 high
  const [f] = side(0, 1), V = [0, 0, .24, 1], E = [.76, 0, 1, 1], T = [0, .8, 1, 1], M = [0, .4, 1, .6], Q = [0, 0, 1, .2], A = { O: [V, E, T, Q], T: [T, [.38, 0, .62, 1]], A: [V, E, T, M], N: [V, E, [.2, .55, .55, .9], [.45, .15, .8, .5]], G: [V, T, Q, [.76, 0, 1, .5], [.5, .4, 1, .55]], U: [V, E, Q], E: [V, T, M, Q], I: [[.38, 0, .62, 1]], R: [V, T, M, [.76, .5, 1, 1], [.6, 0, .9, .45]] };
  let u = 1.9; for (const l of 'O TANGUEIRO') { if (l === ' ') { u += .3; continue; } const w = l === 'I' ? .3 : .47; for (const [a, b, d, e] of A[l]) f.box('paint', u + (l === 'I' ? a - .3 : a) * w, 2.55 + b * .6, .02, u + (l === 'I' ? d - .1 : d) * w, 2.55 + e * .6, .05, NAME, ''); u += w + .1; }
  const g = side(1, 2)[0]; g.box('iron', .3, 5.15, 0, .36, 5.21, 1.7, DARK, ''); g.box('paint', .28, 3.7, .35, .38, 5.12, 1.65, DARK, ''); for (const v of [4.7, 4.4, 4.1]) for (const s of [.27, .385]) g.box('paint', s, v, .6, s + .01, v + .12, 1.4, PALE, '');
}
