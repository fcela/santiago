// Street furniture of the modern roads, drawn from street pictures of 2026 (Mapillary): green traffic lights with an arched arm, signs on steel posts, and raised medians with a kerb.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; };
export const GREEN = lin('#1d3a2c'), STEEL = lin('#7d8385'), BLACK = lin('#121416'), BLUE = lin('#1c4f9c'), WHITE = lin('#e9eae8'), RED = lin('#b3201f');
// Frame at [x, z] whose front looks in the direction (a, b)
export const facing = (B, W, [x, z], a, b) => { const l = Math.hypot(a, b); return new Frame(B, [x, W.ground(x, z) - .05, z], [b / l, 0, -a / l], [a / l, 0, b / l]); };
const fine = K => K.fine !== false;
export function bar(K, f, a, b, w, c, r = .03) { K.rod(f, [...a, w], [...b, w], r, 'paint', 5, c); }
export function post(K, f, h) { K.rod(f, [0, 0, 0], [0, h, 0], .035, 'metal', 8, STEEL); return f; }
export function disc(K, f, v, r, col, rim = WHITE) { const n = fine(K) ? 24 : 10; K.rod(f, [0, v, .05], [0, v, .075], r, 'paint', n, rim); K.rod(f, [0, v, .05], [0, v, .08], r * (rim === WHITE ? .95 : .8), 'paint', n, col); }
// Three lamps one above the other; lit: 0 red, 1 amber, 2 green
export function head(K, f, u, v, w, s, lit) { f.box('paint', u - .15 * s, v, w - .1, u + .15 * s, v + .85 * s, w + .08, BLACK, ''); [['#3c0f0c', '#ff3a28'], ['#3a2c0c', '#ffb52a'], ['#0f2b1b', '#3dffa8']].forEach((h, i) => { const y = v + (.7 - i * .27) * s; K.ball(f, u, y, w + .06, .095 * s, 9, 1, lin(h[i === lit ? 1 : 0])); f.box('paint', u - .11 * s, y + .09 * s, w + .07, u + .11 * s, y + .11 * s, w + .22, BLACK, ''); }); }
// Post with an arm of the given length over the road, to the left of someone who looks at the lights
export function arched(K, f, lit, reach = 4.1) { const n = fine(K) ? 12 : 6; K.rod(f, [0, 0, 0], [0, 3.6, 0], .1, 'paint', n, GREEN); let a = [0, 3.6, 0]; for (let i = 1; i <= 10; i++) { const t = i / 10 * Math.PI / 2, b = [-2.2 * (1 - Math.cos(t)), 3.6 + 2.2 * Math.sin(t), 0]; K.rod(f, a, b, .07, 'paint', n, GREEN); a = b; } K.rod(f, a, [-reach + .2, 5.86, 0], .05, 'paint', n, GREEN); head(K, f, -reach, 5.35, .02, 1.15, lit); head(K, f, 0, 2.35, .16, 1, lit); head(K, f, -.02, 1.3, .14, .5, lit); }
// Blue disc with a white arrow pointing down to the right
export function passRight(K, f) { post(K, f, 2.9); disc(K, f, 2.6, .32, BLUE); bar(K, f, [-.14, 2.74], [.13, 2.47], .08, WHITE); bar(K, f, [.15, 2.45], [-.05, 2.45], .08, WHITE); bar(K, f, [.15, 2.45], [.15, 2.65], .08, WHITE); }
// Blue disc with three white arrows in a circle
export function roundabout(K, f) { post(K, f, 2.5); disc(K, f, 2.2, .33, BLUE); const q = (a, r) => [Math.cos(a) * r, 2.2 + Math.sin(a) * r]; for (let k = 0; k < 3; k++) { const s = k * Math.PI * 2 / 3 + .5; for (let i = 0; i < 5; i++) bar(K, f, q(s + i * .28, .2), q(s + (i + 1) * .28, .2), .08, WHITE, .024); for (const r of [.13, .27]) bar(K, f, q(s + 1.1, r), q(s + 1.55, .2), .08, WHITE, .018); } }
// Blue square with a pedestrian in a white triangle
export function crossing(K, f) { const B = f.B; post(K, f, 2.6); f.box('paint', -.34, 2.05, .04, .34, 2.72, .06, WHITE, ''); f.box('paint', -.32, 2.07, .05, .32, 2.7, .066, BLUE, ''); const T = [[-.26, 2.15, .07], [.26, 2.15, .07], [0, 2.64, .07]]; B.poly('paint', T.map(q => f.p(...q)), T.map(q => [q[0], q[1]]), WHITE, f.n); K.ball(f, 0, 2.5, .07, .03, 6, 1, BLACK); for (const [a, b] of [[[0, 2.46], [0, 2.34]], [[0, 2.35], [-.07, 2.23]], [[0, 2.35], [.07, 2.23]], [[0, 2.43], [-.07, 2.36]], [[0, 2.43], [.07, 2.36]]]) bar(K, f, a, b, .075, BLACK, .014); for (let i = -2; i <= 2; i++) bar(K, f, [i * .08, 2.17], [i * .07, 2.22], .075, BLACK, .012); }
// Raised strip between the lanes: pairs of points [north side, south side], from west to east
export function median(B, W, M, mat, c, h = .15) {
  const y = (p, e) => [p[0], W.ground(...p) + e, p[1]], K = lin('#77746c'); for (let i = 1; i < M.length; i++) { const [a, b] = [M[i - 1], M[i]], n = Math.ceil(Math.hypot(b[0][0] - a[0][0], b[0][1] - a[0][1]) / 2.5), L = Math.hypot(b[0][0] - a[0][0], b[0][1] - a[0][1]), d = [(b[0][0] - a[0][0]) / L, (b[0][1] - a[0][1]) / L]; for (let j = 0; j < n; j++) { const g = (s, t) => [a[s][0] + (b[s][0] - a[s][0]) * t, a[s][1] + (b[s][1] - a[s][1]) * t], [p, q, r, s] = [g(0, j / n), g(0, (j + 1) / n), g(1, (j + 1) / n), g(1, j / n)], u0 = L * j / n, u1 = L * (j + 1) / n, wide = Math.hypot(p[0] - s[0], p[1] - s[1]); B.poly(mat, [y(s, h), y(r, h), y(q, h), y(p, h)], [[u0, 0], [u1, 0], [u1, wide], [u0, wide]], c, [0, 1, 0]); B.poly('plaster', [y(s, -.1), y(r, -.1), y(r, h), y(s, h)], [[u0, 0], [u1, 0], [u1, .2], [u0, .2]], K, [-d[1], 0, d[0]]); B.poly('plaster', [y(q, -.1), y(p, -.1), y(p, h), y(q, h)], [[u1, 0], [u0, 0], [u0, .2], [u1, .2]], K, [d[1], 0, -d[0]]); } }
  const [p, q] = M[0], e = M.at(-1), x = [M[1][0][0] - p[0], M[1][0][1] - p[1]], l = Math.hypot(...x); for (const [a, b, s] of [[p, q, -1], [e[1], e[0], 1]]) B.poly('plaster', [y(a, -.1), y(b, -.1), y(b, h), y(a, h)], [[0, 0], [1, 0], [1, .2], [0, .2]], K, [s * x[0] / l, 0, s * x[1] / l]);
}
