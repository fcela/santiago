// Service lane of Rúa de San Lázaro between Rúa da Muíña and the Rúa da Sociedade Deportiva Compostela, from a walk of October 2026 on Mapillary: cars along the planted strip, feather grass, a telephone box, benches without backs.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { car } from './cars.js';
import { random } from './houses.js';
const lin = (h, a = .9) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; };
// Middle of the row of cars at x: 1.1 m south of the painted line
const row = x => -656.05 - (x - 2397) * .0305, CARS = [[2399.5, 'hatch', '#25282c'], [2406, 'van', '#dfe0df'], [2413.5, 'hatch', '#9c1b21'], [2419, 'tall', '#dcdddc'], [2424.8, 'saloon', '#24282d'], [2430.5, 'hatch', '#e0e1e1'], [2436.5, 'saloon', '#1f2c54'], [2442.2, 'hatch', '#e2e3e3'], [2453, 'tall', '#dddedd'], [2458.6, 'hatch', '#e2e3e3']];
const BOX = [2393.6, -653.2];
export function stripSurface(line, fill) { fill([[2396, -657.1, 2424, -658, 2460.5, -659.1, 2461, -656.9, 2424, -655.8, 2397, -654.9]], 'sett'); fill([[2397, -654.9, 2424, -655.8, 2461, -656.9, 2462, -653, 2432, -652.6, 2410, -652.6, 2398, -652.8]], 'grass'); }
// Tuft of arching blades
export function tuft(B, K, W, R, x, z, h, cols) { const f = Frame.wall(B, x, z, x + 1, z, W.ground(x, z)), n = K.fine ? 150 : 50; for (let i = 0; i < n; i++) { const a = R() * 6.28, out = h * (.25 + R() * .75), top = h * (.75 + R() * .3), d = [Math.cos(a), Math.sin(a)], s = [-d[1] * .009, d[0] * .009], c = lin(cols[R() * cols.length | 0]), b = .1 * R(); let p = [d[0] * b, 0, d[1] * b]; for (let k = 1; k <= 3; k++) { const t = k / 3, q = [d[0] * (b + out * t * t), top * (1.25 * t - .45 * t * t * t), d[1] * (b + out * t * t)], w = 1.15 - t * .8, v = 1.15 - (t - 1 / 3) * .8, Q = [f.p(p[0] - s[0] * v, p[1], p[2] - s[1] * v), f.p(p[0] + s[0] * v, p[1], p[2] + s[1] * v), f.p(q[0] + s[0] * w, q[1], q[2] + s[1] * w), f.p(q[0] - s[0] * w, q[1], q[2] - s[1] * w)], N = [d[0] * .4, .85, d[1] * .4]; B.quad('paint', ...Q, 0, 0, .05, .3, c, N); p = q; } } }
const tuftOf = tuft;
export function planStrip(W) { W.disc(...BOX, .7); for (const [x] of CARS) for (const d of [-1.3, 0, 1.3]) W.disc(x + d, row(x), .85); }
export function strip(B, K, W) {
  const R = random(2410), at = (x, z, a = 0) => Frame.wall(B, x, z, x + Math.cos(a), z - Math.sin(a), W.ground(x, z));
  for (const [x, k, c] of CARS) car(B, x, row(x), -Math.PI / 2 + (R() - .5) * .04, R, W, k, c);
  // Feather grass: arching blades with pale ends; low flowering plants between
  const tuft = (x, z, h, cols) => tuftOf(B, K, W, R, x, z, h, cols);
  for (let x = 2398.5; x < 2461; x += .8 + R() * .7) { const z = row(x) + 1.75 + R() * .9, k = Math.sin(x * .31) + R() * .8; if (k > .25) tuft(x, z, .75 + R() * .35, x > 2425 && R() < .5 ? ['#a9a86a', '#8d9a52', '#c2bb84'] : ['#b59f6c', '#a08a58', '#c7b689', '#8f8a50']); else { tuft(x, z, .32 + R() * .2, ['#4d6230', '#5d7238', '#3d5228']); const f = at(x, z); for (let i = 0; i < 9; i++) K.ball(f, (R() - .5) * .6, .28 + R() * .18, (R() - .5) * .6, .03, 5, 1, lin(R() < .6 ? '#e4e2da' : '#8a5f92')); } }
  { // Telephone box: open steel frame with a red side panel
    const f = at(...BOX, -.5), G = lin('#7d8183', 0), RED = lin('#a5201f', 0); for (const [u, w] of [[-.48, -.45], [.48, -.45], [-.48, .45], [.48, .45]]) f.box('metal', u - .035, 0, w - .035, u + .035, 2.2, w + .035, G, ''); f.box('paint', -.53, 2.15, -.5, .53, 2.34, .5, RED, ''); f.box('pane', -.47, .25, -.455, .47, 2.1, -.445, [1, 1, 1, .5], ''); f.box('paint', -.5, .05, -.42, -.47, 2.12, .42, RED, ''); f.box('pane', .47, .25, -.42, .48, 2.1, .42, [1, 1, 1, .5], ''); f.box('metal', -.25, .9, -.44, .25, 1.85, -.2, G, ''); f.box('paint', -.12, 1.45, -.2, .12, 1.72, -.18, lin('#2468a8', 0), ''); f.box('paint', -.2, 1.1, -.2, -.1, 1.5, -.13, lin('#151617', 0), ''); f.box('paint', 0, 1.15, -.2, .15, 1.35, -.185, lin('#a5201f', 0), ''); }
}
